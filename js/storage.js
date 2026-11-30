(() => {
    "use strict";

    // ============================================================================
    // [JS-STORAGE-01] NAMESPACE + SERIALIZATION
    // ============================================================================

    const config = window.tosAllInOneConfig;
    const prefix = `${config.storageNamespace}:`;

    const legacyTrackerIds = Object.freeze({
        paranormalTracker: String.fromCharCode(112, 109, 115),
        affixerMatrix: String.fromCharCode(97, 115, 115)
    });

    function fullKey(key) {
        return `${prefix}${key}`;
    }

    // Recovery entries are raw strings, not live tracker state. Keep the original
    // storage key in the archive name and use a numbered slot for distinct values.
    const recoveryPrefix = fullKey("legacy-recovery:");
    const pendingMigrationKeys = new Set();

    function recoverySlots(oldKey) {
        const base = `${recoveryPrefix}${encodeURIComponent(oldKey)}:`;
        const keys = [];
        for (let index = 0; index < window.localStorage.length; index += 1) {
            const key = window.localStorage.key(index);
            if (key && key.startsWith(base)) keys.push(key);
        }
        return { base, keys };
    }

    function migrateRawKey(oldKey, newKey) {
        try {
            const oldValue = window.localStorage.getItem(oldKey);
            if (oldValue === null) return;
            const current = window.localStorage.getItem(newKey);
            const { base, keys } = recoverySlots(oldKey);
            // A prior copy may have succeeded while deletion failed. Never
            // resurrect an archived value into an intentionally cleared session.
            if (keys.some((key) => window.localStorage.getItem(key) === oldValue)) {
                window.localStorage.removeItem(oldKey);
                return;
            }
            if (current === null) {
                window.localStorage.setItem(newKey, oldValue);
                if (window.localStorage.getItem(newKey) !== oldValue) throw Error("Migration copy could not be verified");
            } else if (current !== oldValue) {
                let slot = 1;
                while (window.localStorage.getItem(`${base}${slot}`) !== null) slot += 1;
                const key = `${base}${slot}`;
                window.localStorage.setItem(key, oldValue);
                if (window.localStorage.getItem(key) !== oldValue) throw Error("Recovery copy could not be verified");
            }
            window.localStorage.removeItem(oldKey);
        } catch (_) {
            // Never delete the source when a copy or verification fails.
            pendingMigrationKeys.add(oldKey);
        }
    }

    function getLegacyRecovery() {
        try {
            const records = [];
            for (let index = 0; index < window.localStorage.length; index += 1) {
                const key = window.localStorage.key(index);
                if (!key || !key.startsWith(recoveryPrefix)) continue;
                const suffix = key.slice(recoveryPrefix.length);
                const split = suffix.lastIndexOf(":");
                if (split < 0 || !/^\d+$/.test(suffix.slice(split + 1))) continue;
                const raw = window.localStorage.getItem(key);
                if (raw !== null) records.push({
                    originalKey: decodeURIComponent(suffix.slice(0, split)),
                    slot: Number(suffix.slice(split + 1)),
                    raw
                });
            }
            for (const originalKey of pendingMigrationKeys) {
                const raw = window.localStorage.getItem(originalKey);
                if (raw !== null) records.push({ originalKey, raw, pendingMigration: true });
            }
            return { ok: true, records };
        } catch (error) {
            return { ok: false, error, records: [] };
        }
    }

    // The import transaction uses exact stored bytes, not normalized defaults.
    // Schema 2 adds four explicitly allowed investigation keys.
    const investigationStorageKeys = Object.freeze([
        "tracker:paranormal-tracker:state", "notes:investigation:paranormal-tracker",
        "tracker:affixer-matrix:state", "notes:investigation:affixer-matrix"
    ]);
    function captureBackupStorage(includeSettings, includeInvestigations = false) {
        try {
            const keys = includeSettings ? ["settings", "notes:persistent"] : ["notes:persistent"];
            if (includeInvestigations) keys.push(...investigationStorageKeys);
            return { ok: true, records: keys.map((key) => ({ key, raw: window.localStorage.getItem(fullKey(key)) })) };
        } catch (error) {
            return { ok: false, error };
        }
    }

    function normalizeStartupRouteId(route) {
        if (route === legacyTrackerIds.paranormalTracker) return "paranormal-tracker";
        if (route === legacyTrackerIds.affixerMatrix) return "affixer-matrix";
        return route;
    }

    function migrateLegacyTrackerIdentity() {
        const legacyIdentify = legacyTrackerIds.paranormalTracker;
        const legacyCleanse = legacyTrackerIds.affixerMatrix;

        migrateRawKey(fullKey(`tracker:${legacyIdentify}:state`), fullKey("tracker:paranormal-tracker:state"));
        migrateRawKey(fullKey(`tracker:${legacyCleanse}:state`), fullKey("tracker:affixer-matrix:state"));
        migrateRawKey(fullKey(`notes:investigation:${legacyIdentify}`), fullKey("notes:investigation:paranormal-tracker"));
        migrateRawKey(fullKey(`notes:investigation:${legacyCleanse}`), fullKey("notes:investigation:affixer-matrix"));

        [
            [`${legacyIdentify}-theme`, "paranormal-tracker-theme"],
            [`${legacyIdentify}-reference-collapsed`, "paranormal-tracker-reference-collapsed"],
            [`${legacyIdentify}-ref-mode`, "paranormal-tracker-ref-mode"],
            [`${legacyIdentify}-ref-tab`, "paranormal-tracker-ref-tab"],
            [`${legacyCleanse}-profiler-theme`, "affixer-matrix-theme"],
            [`${legacyCleanse}-fieldnotes-mode`, "affixer-matrix-fieldnotes-mode"],
            [`${legacyCleanse}-fieldnotes-tab`, "affixer-matrix-fieldnotes-tab"]
        ].forEach(([oldKey, newKey]) => migrateRawKey(oldKey, newKey));

        try {
            const sectionPrefix = `${legacyCleanse}-section-`;
            const keys = [];
            for (let index = 0; index < window.localStorage.length; index += 1) {
                const key = window.localStorage.key(index);
                if (key && key.startsWith(sectionPrefix)) keys.push(key);
            }
            keys.forEach((oldKey) => {
                const suffix = oldKey.slice(sectionPrefix.length);
                migrateRawKey(oldKey, `affixer-matrix-section-${suffix}`);
            });
        } catch (_) {
            // Dynamic preference migration is best-effort.
        }

        try {
            const settingsKey = fullKey("settings");
            const raw = window.localStorage.getItem(settingsKey);
            if (raw !== null) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === "object") {
                    const normalizedRoute = normalizeStartupRouteId(parsed.startupRoute);
                    if (normalizedRoute !== parsed.startupRoute || parsed.schemaVersion !== config.settingsSchema) {
                        window.localStorage.setItem(settingsKey, JSON.stringify({
                            ...parsed,
                            schemaVersion: config.settingsSchema,
                            startupRoute: normalizedRoute
                        }));
                    }
                }
            }
        } catch (_) {
            // Invalid/blocked settings are handled by the normal settings fallback.
        }
    }

    migrateLegacyTrackerIdentity();

    // Exact bytes for optimistic concurrency checks. A denied read is not an empty record.
    function readRaw(key) {
        try {
            return { ok: true, raw: window.localStorage.getItem(fullKey(key)) };
        } catch (error) {
            return { ok: false, error };
        }
    }

    function readJson(key, fallback) {
        try {
            const raw = window.localStorage.getItem(fullKey(key));
            if (raw === null) {
                return fallback;
            }

            const parsed = JSON.parse(raw);
            return parsed && typeof parsed === "object" ? parsed : fallback;
        } catch (error) {
            console.warn("TOS storage read failed:", key, error);
            return fallback;
        }
    }

    function writeJson(key, value) {
        try {
            window.localStorage.setItem(fullKey(key), JSON.stringify(value));
            return { ok: true };
        } catch (error) {
            console.warn("TOS storage write failed:", key, error);
            return { ok: false, error };
        }
    }

    function remove(key) {
        try {
            window.localStorage.removeItem(fullKey(key));
            return { ok: true };
        } catch (error) {
            return { ok: false, error };
        }
    }


    // Best-effort exact-value writes; localStorage has no atomic compare-and-swap.
    function writeChecked(key, nextRaw, expected) {
        const current = readRaw(key);
        if (!expected?.ok || !current.ok) return { ok: false, reason: "storage-read-failed" };
        if (current.raw !== expected.raw) return { ok: false, reason: "storage-conflict" };
        try {
            if (nextRaw === null) window.localStorage.removeItem(fullKey(key));
            else window.localStorage.setItem(fullKey(key), nextRaw);
        } catch (error) { return { ok: false, reason: "storage-write-failed", error }; }
        const after = readRaw(key);
        return after.ok && after.raw === nextRaw ? { ok: true, raw: nextRaw } : { ok: false, reason: "storage-verification-failed", attempted: true };
    }

    // Roll back only records this operation attempted, and only if their bytes
    // still match its intended write. Never restore over an intervening value.
    function applyChanges(changes, verify = null) {
        const attempted = [];
        function fail(key, reason) {
            const failed = [];
            for (const change of attempted.slice().reverse()) {
                const current = readRaw(change.key);
                if (current.ok && current.raw === change.raw) continue;
                if (!current.ok || current.raw !== change.nextRaw ||
                    !writeChecked(change.key, change.raw, { ok: true, raw: change.nextRaw }).ok) failed.push(change.key);
            }
            return { ok: false, key, reason, rollback: { ok: !failed.length, failed } };
        }
        for (const change of changes) {
            const current = readRaw(change.key);
            if (!current.ok || current.raw !== change.raw) return fail(change.key, current.ok ? "storage-conflict" : "storage-read-failed");
        }
        for (const change of changes) {
            const result = writeChecked(change.key, change.nextRaw, { ok: true, raw: change.raw });
            if (result.ok || result.attempted) attempted.push(change);
            if (!result.ok) return fail(change.key, result.reason);
        }
        for (const change of changes) {
            const current = readRaw(change.key);
            if (!current.ok || current.raw !== change.nextRaw) return fail(change.key, "storage-verification-failed");
        }
        if (verify && !verify()) return fail(null, "namespace-changed-during-reset");
        return { ok: true };
    }

    function captureNamespace() {
        try {
            const records = [];
            for (let index = 0; index < window.localStorage.length; index += 1) {
                const key = window.localStorage.key(index);
                if (key?.startsWith(prefix)) {
                    const raw = window.localStorage.getItem(key);
                    if (raw === null) return { ok: false };
                    records.push({ key: key.slice(prefix.length), raw });
                }
            }
            return { ok: true, records };
        } catch (error) { return { ok: false, error }; }
    }

    function clearNamespace(snapshot = captureNamespace()) {
        const current = captureNamespace();
        if (!snapshot.ok || !current.ok) return { ok: false, reason: "storage-read-failed" };
        const before = new Map(snapshot.records.map(x => [x.key, x.raw]));
        if (current.records.length !== before.size || current.records.some(x => before.get(x.key) !== x.raw)) return { ok: false, reason: "storage-conflict" };
        const result = applyChanges(snapshot.records.map(record => ({ ...record, nextRaw: null })), () => {
            const after = captureNamespace();
            return after.ok && !after.records.length;
        });
        if (!result.ok) return result;
        return { ok: true, removed: snapshot.records.length };
    }

    // ============================================================================
    // [JS-STORAGE-02] SETTINGS CONTRACT
    // ============================================================================

    const defaultSettings = Object.freeze({
        schemaVersion: config.settingsSchema,
        startupRoute: "home",
        theme: "midnight",
        reducedMotion: false,
        largerText: false
    });

    function normalizeSettings(input) {
        const source = input && typeof input === "object" ? input : {};
        const requestedStartupRoute = normalizeStartupRouteId(source.startupRoute);
        const startupRoute = config.startupRoutes.includes(requestedStartupRoute)
            ? requestedStartupRoute
            : defaultSettings.startupRoute;
        const allowedThemes = [
            "midnight",
            "blue-hour",
            "ash",
            "blood-moon",
            "violet-veil",
            "ectoplasm",
            "candlelight",
            "forest-haunt",
            "sepia",
            "neon-occult",
            "ghost-light",
            "moonlit-rose",
            "storm-signal",
            "graveyard-moss",
            "ember-glow",
            "arcane-gold",
            "high-contrast"
        ];
        const theme = allowedThemes.includes(source.theme)
            ? source.theme
            : defaultSettings.theme;

        return {
            schemaVersion: config.settingsSchema,
            startupRoute,
            theme,
            reducedMotion: Boolean(source.reducedMotion),
            largerText: Boolean(source.largerText)
        };
    }

    function getSettings() {
        return normalizeSettings(readJson("settings", defaultSettings));
    }

    function saveSettings(nextSettings, expected = readRaw("settings")) {
        const normalized = normalizeSettings(nextSettings);
        return writeChecked("settings", JSON.stringify(normalized), expected);
    }

    function resetSettings(expected = readRaw("settings")) {
        const result = saveSettings(defaultSettings, expected);
        return {
            ...result,
            value: { ...defaultSettings }
        };
    }

    // ============================================================================
    // [JS-STORAGE-03] PUBLIC API
    // ============================================================================

    window.tosStorage = Object.freeze({
        getSettings,
        normalizeSettings,
        writeChecked,
        applyChanges,
        captureNamespace,
        saveSettings,
        resetSettings,
        readRaw,
        readJson,
        writeJson,
        remove,
        clearNamespace,
        getLegacyRecovery,
        captureBackupStorage
    });
})();
