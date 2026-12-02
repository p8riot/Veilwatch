(() => {
    "use strict";

    // ============================================================================
    // [JS-TRACKER-01] TRACKER DEFINITIONS
    // Paranormal Tracker and Affixer Matrix remain independent game-mode applications. The host owns
    // mounting, shared navigation, and persistence transport only.
    // ============================================================================

    const storage = window.tosStorage;

    const trackerDefinitions = Object.freeze({
        "paranormal-tracker": Object.freeze({
            title: "Paranormal Tracker",
            version: "2.3.1",
            src: "./trackers/paranormal-tracker/Index.html",
            storageKey: "tracker:paranormal-tracker:state"
        }),
        "affixer-matrix": Object.freeze({
            title: "Affixer Matrix",
            version: "1.4.1",
            src: "./trackers/affixer-matrix/cleanse.html",
            storageKey: "tracker:affixer-matrix:state"
        })
    });

    const runtimes = new Map();
    let activeTracker = null;
    let parkingRoot = null;
    let recoverySequence = 0;
    let recoveryPending = null;
    let recoveryLease = null;
    let topology = 0;

    function topologyChanged() {
        topology += 1;
        recoveryLease = null;
        if (recoveryPending) recoveryPending.finish(false);
    }

    // A hosted tracker owns only the exact storage value it last loaded or wrote.
    // This is optimistic conflict detection, not an atomic multi-tab transaction.
    function notifyConflict(runtime) {
        window.dispatchEvent(new CustomEvent("tos:tracker-conflict", {
            detail: { tracker: runtime.key }
        }));
    }

    function markConflict(runtime, reason) {
        if (!runtime.conflict) {
            runtime.conflict = reason;
            topologyChanged();
            notifyConflict(runtime);
        }
        return false;
    }

    function checkCurrent(runtime) {
        if (runtime.conflict) return false;
        const current = storage.readRaw(runtime.definition.storageKey);
        if (!current.ok) return markConflict(runtime, "storage-unreadable");
        if (current.raw !== runtime.expectedRaw) return markConflict(runtime, "saved-state-changed");
        return true;
    }

    function captureDraft(runtime, state) {
        if (!state || typeof state !== "object" || Array.isArray(state)) return;
        // Keep the first conflicting snapshot as well as the latest, so a later
        // reset inside the frame cannot erase all recovery evidence.
        const first = !runtime.firstDraft;
        if (first) runtime.firstDraft = state;
        runtime.latestDraft = state;
        if (first) notifyConflict(runtime);
    }

    function saveState(runtime, state) {
        if (!checkCurrent(runtime)) {
            captureDraft(runtime, state);
            return false;
        }
        const result = storage.writeJson(runtime.definition.storageKey, state);
        const expected = JSON.stringify(state);
        const readback = storage.readRaw(runtime.definition.storageKey);
        if (!result.ok || !readback.ok || readback.raw !== expected) {
            markConflict(runtime, "storage-write-unverified");
            captureDraft(runtime, state);
            return false;
        }
        runtime.expectedRaw = expected;
        runtime.lastSaved = state;
        return true;
    }

    function hasConflict() {
        for (const runtime of runtimes.values()) {
            if (runtime.conflict || (runtime.ready && !checkCurrent(runtime))) return true;
        }
        return false;
    }

    function getConflicts() {
        return [...runtimes.values()].filter(runtime => runtime.conflict).map(runtime => ({
            tracker: runtime.key,
            title: runtime.definition.title,
            reason: runtime.conflict,
            hasDraft: Boolean(runtime.firstDraft || runtime.lastSaved)
        }));
    }

    function conflictDraft(key) {
        const runtime = runtimes.get(key);
        if (!runtime?.conflict || !(runtime.firstDraft || runtime.lastSaved)) return null;
        return {
            format: "veilwatch-conflicting-tracker-draft",
            recoveryFormatVersion: 1,
            tracker: key,
            reason: runtime.conflict,
            createdAt: new Date().toISOString(),
            lastSavedInThisTab: runtime.lastSaved || null,
            firstConflictingDraft: runtime.firstDraft || null,
            latestConflictingDraft: runtime.latestDraft || null
        };
    }

    // Observe changes promptly; compare again before every write even when the
    // storage event has not arrived. A conflict stays latched until page reload.
    window.addEventListener("storage", event => {
        if (event.storageArea && event.storageArea !== window.localStorage) return;
        for (const runtime of runtimes.values()) {
            if (!runtime.ready || runtime.conflict) continue;
            const fullKey = `${window.tosAllInOneConfig.storageNamespace}:${runtime.definition.storageKey}`;
            if (event.key === null || event.key === fullKey) checkCurrent(runtime);
        }
    });

    window.addEventListener("tos:notes-changed", event => {
        const detail = event.detail;
        const runtime = runtimes.get(detail?.tracker);
        if (runtime && !runtime.conflict && ["investigation-save", "investigation-clear"].includes(detail.type)) runtime.noteExpected = { ok: true, raw: detail.raw };
    });

    window.addEventListener("beforeunload", event => {
        if (!getConflicts().length) return;
        event.preventDefault();
        event.returnValue = "";
    });

    function prepareRecovery() {
        if (activeTracker || recoveryPending || hasConflict()) return Promise.resolve({ ok: false });
        recoveryLease = null;
        const expected = new Set(runtimes.values());
        if ([...expected].some(runtime => !runtime.ready)) return Promise.resolve({ ok: false });
        const id = `recovery-${++recoverySequence}`;
        const startTopology = topology;
        return new Promise(resolve => {
            const finish = ok => {
                if (recoveryPending?.id !== id) return;
                window.clearTimeout(recoveryPending.timer);
                recoveryPending = null;
                const valid = ok && !activeTracker && topology === startTopology;
                recoveryLease = valid ? { id, topology } : null;
                resolve({ ok: valid, lease: recoveryLease });
            };
            recoveryPending = { id, expected, finish, timer: window.setTimeout(() => finish(false), 3000) };
            if (!expected.size) return finish(true);
            for (const runtime of expected) {
                if (!post(runtime, { type: "tos:request-state", tracker: runtime.key, requestId: id })) return finish(false);
            }
        });
    }

    function consumeRecoveryLease(lease) {
        const valid = !!lease && lease === recoveryLease && !activeTracker && topology === lease.topology && !hasConflict();
        recoveryLease = null;
        return valid;
    }

    function retireRecoveryFrames() {
        const previous = [...runtimes.values()];
        runtimes.clear();
        activeTracker = null;
        topologyChanged();
        for (const runtime of previous) runtime.iframe.remove();
    }

    function ensureParkingRoot() {
        if (parkingRoot) return parkingRoot;
        parkingRoot = document.createElement("div");
        parkingRoot.id = "trackerParking";
        parkingRoot.className = "tracker-parking";
        parkingRoot.hidden = true;
        parkingRoot.setAttribute("aria-hidden", "true");
        document.body.appendChild(parkingRoot);
        return parkingRoot;
    }

    function createRuntime(key) {
        const definition = trackerDefinitions[key];
        if (!definition) return null;

        const iframe = document.createElement("iframe");
        iframe.className = "protected-tracker-frame";
        iframe.title = `${definition.title} ${definition.version}`;
        iframe.src = definition.src;
        iframe.setAttribute("allow", "microphone");
        iframe.setAttribute("loading", "eager");

        const runtime = {
            key,
            definition,
            iframe,
            loaded: false,
            ready: false,
            expectedRaw: null,
            conflict: null,
            lastSaved: null,
            firstDraft: null,
            latestDraft: null
        };

        iframe.addEventListener("load", () => {
            runtime.loaded = true;
        });

        topologyChanged();
        runtimes.set(key, runtime);
        return runtime;
    }

    function getRuntime(key) {
        return runtimes.get(key) || createRuntime(key);
    }

    function post(runtime, payload) {
        if (!runtime?.iframe?.contentWindow) return false;
        try {
            runtime.iframe.contentWindow.postMessage(payload, "*");
            return true;
        } catch (error) {
            console.warn(`${runtime.definition.title} bridge post failed:`, error);
            return false;
        }
    }

    function sendRestore(runtime) {
        let saved;
        if (runtime.conflict || (runtime.ready && !checkCurrent(runtime))) {
            // A frame can be reloaded during reparenting. Restore its local draft,
            // not the other tab's saved state; writes remain blocked.
            saved = runtime.latestDraft || runtime.firstDraft || runtime.lastSaved;
        } else {
            const current = storage.readRaw(runtime.definition.storageKey);
            if (!current.ok) return markConflict(runtime, "storage-unreadable");
            try {
                saved = current.raw === null ? null : JSON.parse(current.raw);
                if (current.raw !== null && (!saved || typeof saved !== "object" || Array.isArray(saved))) throw Error("Invalid stored state");
            } catch (_) {
                return markConflict(runtime, "stored-state-invalid");
            }
            runtime.expectedRaw = current.raw;
            runtime.lastSaved = saved;
            if (!runtime.ready) runtime.noteExpected = storage.readRaw(`notes:investigation:${runtime.key}`);
        }
        return post(runtime, {
            type: "tos:restore-state",
            tracker: runtime.key,
            componentVersion: runtime.definition.version,
            state: saved
        });
    }

    function requestState(runtime) {
        return post(runtime, {
            type: "tos:request-state",
            tracker: runtime.key
        });
    }

    function clearSavedState(runtime) {
        if (!checkCurrent(runtime)) return false;
        const noteKey = `notes:investigation:${runtime.key}`;
        const currentNote = storage.readRaw(noteKey);
        if (!runtime.noteExpected?.ok || !currentNote.ok || currentNote.raw !== runtime.noteExpected.raw) return markConflict(runtime, "saved-note-changed");
        const result = storage.applyChanges([
            { key: runtime.definition.storageKey, raw: runtime.expectedRaw, nextRaw: null },
            { key: noteKey, raw: currentNote.raw, nextRaw: null }
        ]);
        if (!result.ok) return markConflict(runtime, "storage-reset-unverified");
        runtime.expectedRaw = null;
        runtime.noteExpected = { ok: true, raw: null };
        window.dispatchEvent(new CustomEvent("tos:tracker-reset", {
            detail: { tracker: runtime.key }
        }));
        return true;
    }

    function runtimeForSource(source) {
        for (const runtime of runtimes.values()) {
            if (runtime.iframe.contentWindow === source) return runtime;
        }
        return null;
    }

    // ============================================================================
    // [JS-TRACKER-02] CROSS-DOCUMENT MESSAGE BRIDGE
    // postMessage is deliberately used instead of direct iframe DOM/eval access so
    // the app also works when index.html is opened directly from file://.
    // ============================================================================

    window.addEventListener("message", (event) => {
        const runtime = runtimeForSource(event.source);
        if (!runtime) return;

        const message = event.data;
        if (!message || typeof message !== "object" || message.tracker !== runtime.key) return;

        switch (message.type) {
            case "tos:tracker-ready":
                topologyChanged();
                runtime.ready = sendRestore(runtime);
                break;

            case "tos:tracker-state":
                if (!runtime.ready) break;
                {
                    const correlated = !!recoveryPending && recoveryPending.id === message.requestId && recoveryPending.expected.has(runtime);
                    const valid = message.state && typeof message.state === "object" && !Array.isArray(message.state) &&
                        (!correlated || window.tosBackup.validTrackerState(runtime.key, message.state));
                    const saved = valid && saveState(runtime, message.state);
                    if (correlated && recoveryPending) {
                        if (!saved) recoveryPending.finish(false);
                        else {
                            recoveryPending.expected.delete(runtime);
                            if (!recoveryPending.expected.size) recoveryPending.finish(true);
                        }
                    }
                }
                break;

            case "tos:tracker-reset":
                topologyChanged();
                if (runtime.ready) clearSavedState(runtime);
                break;

            case "tos:navigate":
                if (typeof message.route === "string") {
                    window.dispatchEvent(new CustomEvent("tos:tracker-navigate", {
                        detail: {
                            tracker: runtime.key,
                            route: message.route,
                            action: typeof message.action === "string" ? message.action : null,
                            mapName: typeof message.mapName === "string" ? message.mapName : null,
                            ghostName: runtime.key === "paranormal-tracker" && typeof message.ghostName === "string" ? message.ghostName : null
                        }
                    }));
                }
                break;

            case "tos:tracker-interaction":
                window.dispatchEvent(new CustomEvent("tos:tracker-interaction", {
                    detail: { tracker: runtime.key }
                }));
                break;

            default:
                break;
        }
    });

    // ============================================================================
    // [JS-TRACKER-03] MOUNTING + PARKING
    // ============================================================================

    function mount(key, mountPoint) {
        const runtime = getRuntime(key);
        if (!runtime || !mountPoint) return false;

        topologyChanged();
        parkActiveTracker(key);
        mountPoint.replaceChildren(runtime.iframe);
        activeTracker = key;

        return true;
    }

    function parkActiveTracker(exceptKey = null) {
        const parking = ensureParkingRoot();

        for (const [key, runtime] of runtimes) {
            if (key === exceptKey) continue;
            if (runtime.iframe.isConnected && runtime.iframe.parentElement !== parking) {
                if (key === "paranormal-tracker") {
                    // Stop local audio before the frame is hidden or reparented.
                    try { runtime.iframe.contentWindow?.veilwatchFootsteps?.stop(); } catch {}
                    try { runtime.iframe.contentWindow?.veilwatchResponseAudio?.stop(); } catch {}
                    post(runtime, { type: "tos:pause-footsteps", tracker: key });
                }
                requestState(runtime);
                if (key === "affixer-matrix") {
                    try { runtime.iframe.contentWindow?.veilwatchResponseAudio?.stop(); } catch {}
                    post(runtime, { type: "tos:pause-response-audio", tracker: key });
                }
                parking.appendChild(runtime.iframe);
            }
        }

        if (activeTracker && activeTracker !== exceptKey) activeTracker = null;
    }

    function beforeRouteChange(nextRoute) {
        if (!activeTracker || nextRoute === activeTracker) return;
        const runtime = runtimes.get(activeTracker);
        if (runtime) requestState(runtime);
        parkActiveTracker(null);
    }

    // ============================================================================
    // [JS-TRACKER-04] RESET + PAGE LIFECYCLE
    // ============================================================================

    function resetHostedTracker(key) {
        const runtime = runtimes.get(key);
        if (runtime && (!runtime.ready || !checkCurrent(runtime))) return false;
        if (runtime?.loaded) {
            post(runtime, { type: "tos:reset-tracker", tracker: key });
        }

        const definition = trackerDefinitions[key];
        if (runtime) {
            clearSavedState(runtime);
        } else if (definition) {
            const noteKey = `notes:investigation:${key}`;
            const state = storage.readRaw(definition.storageKey);
            const note = storage.readRaw(noteKey);
            if (!state.ok || !note.ok || !storage.applyChanges([
                { key: definition.storageKey, raw: state.raw, nextRaw: null },
                { key: noteKey, raw: note.raw, nextRaw: null }
            ]).ok) return false;
            window.dispatchEvent(new CustomEvent("tos:tracker-reset", {
                detail: { tracker: key }
            }));
        }
    }

    function resetAllHostedTrackers() {
        resetHostedTracker("paranormal-tracker");
        resetHostedTracker("affixer-matrix");
        return { ok: true };
    }

    window.addEventListener("pagehide", () => {
        for (const runtime of runtimes.values()) requestState(runtime);
    });

    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState !== "hidden") return;
        for (const runtime of runtimes.values()) requestState(runtime);
    });

    window.tosTrackerHost = Object.freeze({
        mount,
        beforeRouteChange,
        parkActiveTracker,
        persistActive() {
            if (!activeTracker) return { ok: false, skipped: true };
            const runtime = runtimes.get(activeTracker);
            return { ok: requestState(runtime) };
        },
        resetAllHostedTrackers,
        prepareRecovery,
        consumeRecoveryLease,
        retireRecoveryFrames,
        hasConflict,
        getConflicts,
        conflictDraft
    });
})();
