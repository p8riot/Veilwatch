(() => {
    "use strict";

    // ============================================================================
    // [JS-BACKUP-01] BACKUP FORMAT + VALIDATION
    // ============================================================================

    const config = window.tosAllInOneConfig;
    const storage = window.tosStorage;
    const notes = window.tosNotes;
    const productId = config.productId || "veilwatch";
    const legacyProductId = "the-other-side-all-in-one";
    const supportedSchema = Number(config.backupSchema) || 1;

    function nowIso() {
        return new Date().toISOString();
    }

    function backupEnvelope(type, data, schema = 1) {
        return {
            productId,
            productName: config.productName,
            backupSchemaVersion: schema,
            createdAt: nowIso(),
            appVersion: config.version,
            backupType: type,
            data
        };
    }

    function fullBackup() {
        return backupEnvelope("full", {
            settings: storage.getSettings(),
            persistentNotes: {
                schemaVersion: config.userDataSchema,
                items: notes.getPersistentNotes()
            }
        });
    }

    function notesOnlyBackup() {
        return backupEnvelope("notes-only", {
            persistentNotes: {
                schemaVersion: config.userDataSchema,
                items: notes.getPersistentNotes()
            }
        });
    }

    function isObject(value) {
        return Boolean(value) && typeof value === "object" && !Array.isArray(value);
    }

    // [JS-BACKUP-02] Schema 2 investigation validation and export.
    // Validate the existing bridge formats, not game-rule correctness.
    const trackerVersions = Object.freeze({ "paranormal-tracker": "2.3.1", "affixer-matrix": "1.4.1" });
    const evidenceNames = ["Audio", "EMF", "Freezing", "Ghost Orb", "Radiation", "UV", "Writing"];
    const ghostNames = ["Ataphoi", "Banshee", "Bhoot", "Demon", "Doppelganger", "Echo", "Forgotten", "Hupia", "Iblis", "Marid", "Nasnas", "Phantom", "Poltergeist", "Puca", "Revenant", "Shura", "Skia", "Sluagh", "Strigoi", "Tantalus", "Tariaksuq", "Wewe Gombel", "Wiederganger", "Wisp", "Wraith"];
    const behaviorMax = {"btn-breaker": 2, "btn-doors": 2, "btn-indbreakerOn": 2, "btn-indbreakerOff": 2, "btn-lightsOn": 2, "btn-lightsOff": 2, "btn-radioOn": 2, "btn-radioOff": 2, "btn-candleLight": 2, "btn-candleExtinguish": 2, "btn-holy": 3, "btn-cooldown": 3, "btn-huntthreshold": 1, "btn-losrange": 2, "btn-losspeed": 5, "btn-bspeed": 3, "btn-flx": 2, "btn-manifest": 2};
    const affixerMax = { EMF: 4, Thermal: 4, Radiation: 3, UV: 3, Audio: 3, Writing: 3, "Ghost Orb": 3 };
    const integer = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
    const finite = n => typeof n === "number" && Number.isFinite(n) && n >= 0;
    const scrollPosition = n => typeof n === "number" && Number.isFinite(n);
    const date = s => typeof s === "string" && !Number.isNaN(Date.parse(s));
    const strings = (a, max, chars = 300) => Array.isArray(a) && a.length <= max && a.every(s => typeof s === "string" && s.length <= chars);
    const namedMap = (o, allowed, check, complete = false) => isObject(o) &&
        (!complete || Object.keys(o).length === allowed.length) && Object.entries(o).every(([k, v]) => allowed.includes(k) && check(v, k));
    const names = a => strings(a, 25) && a.every(n => ghostNames.includes(n));
    function validSnapshot(s) {
        if (!isObject(s)) return false;
        const h = s.currentHuntRecord;
        return namedMap(s.evidenceStates, evidenceNames, v => integer(v, 0, 3), true) &&
            integer(s.realLimit, 0, 3) && integer(s.falseLimit, 0, 2) &&
            namedMap(s.behaviorStates, Object.keys(behaviorMax), (v, k) => integer(v, 0, behaviorMax[k]), true) &&
            names(s.eliminatedGhosts) && names(s.pinnedGhosts) && (s.selectedGhost === null || ghostNames.includes(s.selectedGhost)) &&
            typeof s.showPossibleOnly === "boolean" && strings(s.skippedBestTests, 25) &&
            s.skippedBestTests.every(id => evidenceNames.some(name => id === `evidence:${name}`) ||
                Object.keys(behaviorMax).some(key => id === `behavior:${key.slice(4)}`)) &&
            (h === null || (isObject(h) && finite(h.averageBpm) && integer(h.activePlayers, 1, 6) &&
                ["below", "early", "standard"].includes(h.category) && typeof h.ownsEarlyFilter === "boolean"));
    }
    function validTrackerState(tracker, s) {
        if (s === null) return true;
        if (!Object.hasOwn(trackerVersions, tracker) || !isObject(s) || s.schemaVersion !== 2 ||
            s.componentVersion !== trackerVersions[tracker] || !date(s.savedAt) || !isObject(s.scroll) || !scrollPosition(s.scroll.windowY)) return false;
        if (tracker === "paranormal-tracker") {
            return validSnapshot(s.investigation) && Array.isArray(s.undoStack) && s.undoStack.length <= 40 &&
                s.undoStack.every(e => isObject(e) && typeof e.label === "string" && e.label.length <= 300 && validSnapshot(e.snapshot)) &&
                strings(s.actionHistory, 40) && Array.isArray(s.heartRate) && s.heartRate.length === 6 &&
                s.heartRate.every(e => isObject(e) && typeof e.value === "string" && e.value.length <= 100 && typeof e.included === "boolean") &&
                isObject(s.timer) && finite(s.timer.seconds) && typeof s.timer.running === "boolean" && names(s.mobileExpandedGhosts) &&
                scrollPosition(s.scroll.contentTop) && scrollPosition(s.scroll.sidebarTop);
        }
        return namedMap(s.selectedEvidence, Object.keys(affixerMax), (v, k) => integer(v, 1, affixerMax[k])) &&
            strings(s.copiedCommands, 100) && ["Novice", "Intermediate", "Expert", "Master"].includes(s.difficulty) &&
            isObject(s.fieldNotes) && ["all", "tabs"].includes(s.fieldNotes.mode) && typeof s.fieldNotes.collapsed === "boolean" && s.fieldNotes.tab === "notes";
    }
    function validInvestigationNote(tracker, note) {
        return note === null || (isObject(note) && note.schemaVersion === 1 && note.tracker === tracker &&
            typeof note.body === "string" && note.body.length <= 50000 && date(note.updatedAt));
    }
    function validInvestigations(data) {
        return namedMap(data, Object.keys(trackerVersions), (entry, tracker) => isObject(entry) &&
            validTrackerState(tracker, entry.state) && validInvestigationNote(tracker, entry.note), true);
    }
    function completeBackup(lease) {
        const host = window.tosTrackerHost;
        if (host && !host.consumeRecoveryLease(lease)) return { ok: false, reason: "tracker-sync-required" };
        const snap = storage.captureBackupStorage(true, true);
        if (!snap.ok) return { ok: false, reason: "storage-read-failed" };
        try {
            const values = Object.fromEntries(snap.records.map(({ key, raw }) => {
                const value = raw === null ? null : JSON.parse(raw);
                if (raw !== null && !isObject(value)) throw Error("Invalid stored record");
                return [key, value];
            }));
            const investigations = Object.fromEntries(Object.keys(trackerVersions).map(tracker => [tracker, {
                state: values[`tracker:${tracker}:state`], note: values[`notes:investigation:${tracker}`]
            }]));
            if (!validInvestigations(investigations)) return { ok: false, reason: "invalid-saved-investigation" };
            const data = {
                settings: values.settings ?? storage.normalizeSettings(null),
                persistentNotes: values["notes:persistent"] ?? { schemaVersion: config.userDataSchema, items: [] },
                investigations
            };
            const backup = backupEnvelope("full", data, 2);
            if (!validateBackup(backup).ok) return { ok: false, reason: "invalid-stored-data" };
            if (new Blob([stringifyBackup(backup)]).size > 10 * 1024 * 1024) return { ok: false, reason: "backup-too-large" };
            if (!snapshotCurrent(snap)) return { ok: false, reason: "storage-conflict" };
            return { ok: true, backup };
        } catch (error) { return { ok: false, reason: "invalid-stored-data", error }; }
    }

    function snapshotCurrent(snapshot) {
        return snapshot.records.every(({ key, raw }) => {
            const current = storage.readRaw(key);
            return current.ok && current.raw === raw;
        });
    }

    function checkedNotesOnlyBackup() {
        const snapshot = storage.captureBackupStorage(false);
        if (!snapshot.ok) return { ok: false, reason: "storage-read-failed" };
        try {
            const raw = snapshot.records[0].raw;
            const collection = raw === null ? { schemaVersion: config.userDataSchema, items: [] } : JSON.parse(raw);
            const backup = backupEnvelope("notes-only", { persistentNotes: collection });
            if (!validateBackup(backup).ok) return { ok: false, reason: "invalid-stored-data" };
            if (new Blob([stringifyBackup(backup)]).size > 10 * 1024 * 1024) return { ok: false, reason: "backup-too-large" };
            if (!snapshotCurrent(snapshot)) return { ok: false, reason: "storage-conflict" };
            return { ok: true, backup };
        } catch (_) { return { ok: false, reason: "invalid-stored-data" }; }
    }

    function validateBackup(input) {
        const errors = [];
        const warnings = [];
        const source = isObject(input) ? input : null;

        if (!source) {
            return { ok: false, errors: ["Backup root must be a JSON object."], warnings, backup: null };
        }

        if (!new Set([productId, legacyProductId]).has(source.productId)) {
            errors.push("This backup belongs to a different product.");
        }

        const schema = Number(source.backupSchemaVersion);
        if (!Number.isInteger(schema) || schema < 1) {
            errors.push("Backup schema version is missing or invalid.");
        } else if (schema > supportedSchema) {
            errors.push(`This backup uses schema ${schema}, but this app supports up to schema ${supportedSchema}.`);
        } else if (schema < supportedSchema) {
            if (source.backupType === "full") warnings.push("Older backup: active investigations and temporary notes are not included and will remain unchanged.");
        }

        if (typeof source.createdAt !== "string" || Number.isNaN(Date.parse(source.createdAt))) {
            errors.push("Backup creation date is missing or invalid.");
        }

        if (typeof source.appVersion !== "string" || !source.appVersion.trim()) {
            errors.push("Backup app version is missing.");
        }

        if (source.backupType !== "full" && source.backupType !== "notes-only") {
            errors.push("Backup type must be full or notes-only.");
        }

        if (!isObject(source.data)) {
            errors.push("Backup data is missing or invalid.");
        }

        const noteItems = source.data?.persistentNotes?.items;
        if (!Array.isArray(noteItems)) {
            errors.push("Persistent notes data is missing or invalid.");
        } else if (noteItems.length > 5000) {
            errors.push("This backup contains too many persistent notes to import safely.");
        } else if (noteItems.some((item) => !isObject(item))) {
            errors.push("One or more persistent note records are invalid.");
        }

        if (source.backupType === "full" && !isObject(source.data?.settings)) {
            errors.push("Full backup is missing settings data.");
        }

        if (schema === 2 && (source.backupType !== "full" || !validInvestigations(source.data?.investigations))) {
            errors.push("Schema 2 requires both valid investigation records, including explicit null for absent data.");
        }
        const normalized = errors.length ? null : {
            productId: source.productId,
            productName: typeof source.productName === "string" ? source.productName : config.productName,
            backupSchemaVersion: schema,
            createdAt: source.createdAt,
            appVersion: source.appVersion,
            backupType: source.backupType,
            data: {
                ...(source.backupType === "full" ? { settings: source.data.settings } : {}),
                ...(schema === 2 ? { investigations: source.data.investigations } : {}),
                persistentNotes: {
                    schemaVersion: Number(source.data.persistentNotes?.schemaVersion) || config.userDataSchema,
                    items: noteItems
                }
            }
        };

        return { ok: errors.length === 0, errors, warnings, backup: normalized };
    }

    // ============================================================================
    // [JS-BACKUP-02] IMPORT RULES
    // Merge preserves current investigations; only schema-2 Replace restores them.
    // ============================================================================

    function importBackup(input, mode = "merge", lease = null, expectedData = null) {
        const validation = validateBackup(input);
        if (!validation.ok) {
            return { ok: false, reason: "invalid-backup", validation };
        }

        if (mode !== "merge" && mode !== "replace") {
            return { ok: false, reason: "invalid-mode", validation };
        }

        const backup = validation.backup;
        const incomingNotes = backup.data.persistentNotes.items;
        const restoreInvestigations = backup.backupSchemaVersion === 2 && mode === "replace";
        const host = window.tosTrackerHost;
        if (restoreInvestigations && host && !host.consumeRecoveryLease(lease)) return { ok: false, reason: "tracker-sync-required" };
        if (restoreInvestigations) {
            const recovery = storage.getLegacyRecovery();
            if (!recovery.ok || recovery.records.some(r => r.pendingMigration)) return { ok: false, reason: "pending-legacy-recovery" };
        }
        const snapshot = storage.captureBackupStorage(backup.backupType === "full", restoreInvestigations);
        if (!snapshot.ok) return { ok: false, reason: "storage-read-failed", validation };
        if (expectedData && (!expectedData.ok || expectedData.records.some(x => snapshot.records.find(y => y.key === x.key)?.raw !== x.raw))) return { ok: false, reason: "storage-conflict", validation };
        const expected = key => ({ ok: true, raw: snapshot.records.find(x => x.key === key).raw });
        const changes = [];
        const add = (key, nextRaw) => changes.push({ key, raw: expected(key).raw, nextRaw });
        let settingsResult = { ok: true, skipped: true };
        if (backup.backupType === "full") {
            add("settings", JSON.stringify(storage.normalizeSettings(backup.data.settings)));
            settingsResult = { ok: true };
        }
        let noteResult;
        try { noteResult = notes.preparePersistentImport(incomingNotes, mode, expected("notes:persistent")); }
        catch (error) { noteResult = { ok: false, error }; }
        if (!noteResult.ok) return { ok: false, reason: "notes-import-failed", validation, noteResult };
        add("notes:persistent", noteResult.raw);
        if (restoreInvestigations) {
            for (const [tracker, entry] of Object.entries(backup.data.investigations)) {
                add(`tracker:${tracker}:state`, entry.state === null ? null : JSON.stringify(entry.state));
                add(`notes:investigation:${tracker}`, entry.note === null ? null : JSON.stringify(entry.note));
            }
        }
        const applied = storage.applyChanges(changes);
        if (!applied.ok) {
            if (restoreInvestigations && !applied.rollback.ok) host?.retireRecoveryFrames();
            const reason = applied.key === "settings" ? "settings-import-failed" : applied.key === "notes:persistent" ? "notes-import-failed" : applied.reason === "storage-verification-failed" ? "investigation-verification-failed" : "investigation-import-failed";
            return { ok: false, reason, validation, rollback: applied.rollback, storageReason: applied.reason };
        }
        if (restoreInvestigations) host?.retireRecoveryFrames();
        notes.notifyImport(mode, noteResult);
        return {
            ok: true,
            investigationsImported: restoreInvestigations,
            mode,
            backupType: backup.backupType,
            noteResult,
            settingsImported: backup.backupType === "full",
            settingsResult,
            validation
        };
    }

    // Restore only a recognized, locally archived tracker record into an empty slot.
    // Keep the original archive intact; no automatic conflict resolution or arbitrary keys.
    function legacyCandidate(record) {
        if (!record || record.pendingMigration || !integer(record.slot, 1, Number.MAX_SAFE_INTEGER) || typeof record.raw !== "string") return null;
        const prefix = `${config.storageNamespace}:`;
        const aliases = [[String.fromCharCode(112, 109, 115), "paranormal-tracker"], [String.fromCharCode(97, 115, 115), "affixer-matrix"]];
        for (const [old, tracker] of aliases) {
            const state = record.originalKey === `${prefix}tracker:${old}:state`;
            const note = record.originalKey === `${prefix}notes:investigation:${old}`;
            if (!state && !note) continue;
            try {
                const value = JSON.parse(record.raw);
                if (!isObject(value)) return null;
                if (note && value.tracker === old) value.tracker = tracker;
                if (!(state ? validTrackerState(tracker, value) : validInvestigationNote(tracker, value))) return null;
                return { key: state ? `tracker:${tracker}:state` : `notes:investigation:${tracker}`, value,
                    label: `${tracker === "paranormal-tracker" ? "Paranormal Tracker" : "Affixer Matrix"} ${state ? "session" : "temporary note"}, archive ${record.slot}` };
            } catch (_) { return null; }
        }
        return null;
    }
    function restoreLegacyRecord(record, lease) {
        const host = window.tosTrackerHost;
        if (host && !host.consumeRecoveryLease(lease)) return { ok: false, reason: "tracker-sync-required" };
        const recovery = storage.getLegacyRecovery();
        if (!recovery.ok || recovery.records.some(r => r.pendingMigration)) return { ok: false, reason: "pending-legacy-recovery" };
        const match = recovery.records.find(r => r.originalKey === record?.originalKey && r.slot === record.slot && r.raw === record.raw);
        const candidate = legacyCandidate(match);
        if (!candidate) return { ok: false, reason: "unrecognized-or-changed-record" };
        const snap = storage.captureBackupStorage(true, true);
        if (!snap.ok) return { ok: false, reason: "storage-read-failed" };
        const target = snap.records.find(r => r.key === candidate.key);
        if (!target || target.raw !== null) return { ok: false, reason: "destination-not-empty" };
        const result = storage.applyChanges([{ ...target, nextRaw: JSON.stringify(candidate.value) }]);
        if (!result.ok) {
            if (!result.rollback.ok) host?.retireRecoveryFrames();
            return { ok: false, reason: "legacy-restore-failed", rollback: result.rollback };
        }
        host?.retireRecoveryFrames();
        return { ok: true, label: candidate.label };
    }

    // ============================================================================
    // [JS-BACKUP-03] SERIALIZATION + FILE HELPERS
    // ============================================================================

    function stringifyBackup(backup) {
        return `${JSON.stringify(backup, null, 2)}\n`;
    }

    function datedFileName(kind = "backup", date = new Date()) {
        const stamp = date.toISOString().slice(0, 10);
        const suffix = kind === "notes-only" ? "notes" : "backup";
        return `veilwatch-${suffix}-${stamp}.json`;
    }

    function downloadJson(backup, filename) {
        const blob = new Blob([stringifyBackup(backup)], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.hidden = true;
        document.body.append(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
    }

    window.tosBackup = Object.freeze({
        fullBackup,
        completeBackup,
        validTrackerState,
        validInvestigationNote,
        legacyCandidate,
        restoreLegacyRecord,
        notesOnlyBackup,
        checkedNotesOnlyBackup,
        validateBackup,
        importBackup,
        stringifyBackup,
        datedFileName,
        downloadJson
    });
})();
