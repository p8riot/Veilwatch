// Read-only investigation reference. No tracker or storage mutations.
(function () {
    "use strict";
    const records = [
    {
        "id": "death",
        "name": "Death",
        "group": "Tarot cards",
        "basis": "Native card reference",
        "summary": "The Death card identity is present; its execution outcome was not decoded.",
        "detail": "No decoded outcome. Card odds, availability and art publication are unresolved."
    },
    {
        "id": "the-fool",
        "name": "The Fool",
        "group": "Tarot cards",
        "basis": "Native card reference",
        "summary": "References both Death and Star card materials; this does not establish its outcome.",
        "detail": "A community search excerpt suggests the Fool can disguise Death; the full page was inaccessible and execution is not decoded. Card odds, availability and art publication are unresolved."
    },
    {
        "id": "the-hanged-man",
        "name": "The Hanged Man",
        "group": "Tarot cards",
        "basis": "Native card reference",
        "summary": "References six named penalty actions. Selection and revival conditions are not decoded.",
        "detail": "A community search excerpt suggests revival with a penalty; the full page was inaccessible and execution is not decoded. Card odds, availability and art publication are unresolved."
    },
    {
        "id": "the-star",
        "name": "The Star",
        "group": "Tarot cards",
        "basis": "Native card reference",
        "summary": "The Star card identity is present; its execution outcome was not decoded.",
        "detail": "A community search excerpt suggests revival; the full page was inaccessible and execution is not decoded. Card odds, availability and art publication are unresolved."
    },
    {
        "id": "bad-vision",
        "name": "Bad Vision",
        "group": "Hanged Man effects",
        "basis": "Native action reference; dated developer notes",
        "summary": "Impaired vision",
        "detail": "Listed among the five contract-start random penalties in the June 16, 2026 update, as well as having a Hanged Man action reference. The two contexts are separate. Current selection, eligibility and odds remain unverified.",
        "contractStart": true,
        "durationSeconds": null
    },
    {
        "id": "butter-fingers",
        "name": "Butter Fingers",
        "group": "Hanged Man effects",
        "basis": "Native action reference; dated developer notes",
        "summary": "Dropping items",
        "detail": "Listed among the five contract-start random penalties in the June 16, 2026 update, as well as having a Hanged Man action reference. The two contexts are separate. Current selection, eligibility and odds remain unverified.",
        "contractStart": true,
        "durationSeconds": null
    },
    {
        "id": "randomly-scream",
        "name": "Randomly Scream",
        "group": "Hanged Man effects",
        "basis": "Native action reference; dated developer notes",
        "summary": "Involuntary screams",
        "detail": "Listed among the five contract-start random penalties in the June 16, 2026 update, as well as having a Hanged Man action reference. The two contexts are separate. Current selection, eligibility and odds remain unverified.",
        "contractStart": true,
        "durationSeconds": null
    },
    {
        "id": "sleepy",
        "name": "Sleepy",
        "group": "Hanged Man effects",
        "basis": "Native action reference; dated developer notes",
        "summary": "Sleepiness",
        "detail": "Listed among the five contract-start random penalties in the June 16, 2026 update, as well as having a Hanged Man action reference. The two contexts are separate. Current selection, eligibility and odds remain unverified.",
        "contractStart": true,
        "durationSeconds": null
    },
    {
        "id": "squeaky-feet",
        "name": "Squeaky Feet",
        "group": "Hanged Man effects",
        "basis": "Native action reference; dated developer notes",
        "summary": "Noisy footsteps",
        "detail": "Listed among the five contract-start random penalties in the June 16, 2026 update, as well as having a Hanged Man action reference. The two contexts are separate. Current selection, eligibility and odds remain unverified.",
        "contractStart": true,
        "durationSeconds": null
    },
    {
        "id": "no-stamina",
        "name": "No Stamina",
        "group": "Hanged Man effects",
        "basis": "Native action and localization reference",
        "summary": "The recovered localization describes no stamina for 30 seconds.",
        "detail": "Not listed among the five contract-start penalties in the June 16, 2026 update. The 30-second label is not a measured duration. Current selection, eligibility and odds remain unverified.",
        "contractStart": false,
        "durationSeconds": 30
    },
    {
        "id": "bang",
        "name": "Bang",
        "group": "Sound cue",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Available trigger requirement"
        ],
        "cooldown": {
            "seconds": 120,
            "basis": "Inherited default candidate"
        }
    },
    {
        "id": "guitar",
        "name": "Guitar",
        "group": "Sound cue",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Available trigger requirement"
        ],
        "cooldown": {
            "seconds": 120,
            "basis": "Inherited default candidate"
        }
    },
    {
        "id": "lightburst",
        "name": "Light Burst",
        "group": "Interaction",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Breaker-on requirement",
            "Available trigger requirement"
        ],
        "cooldown": {
            "seconds": 120,
            "basis": "Inherited default candidate"
        },
        "activationLimit": {
            "count": 6,
            "basis": "Explicit instance setting"
        }
    },
    {
        "id": "piano",
        "name": "Piano",
        "group": "Sound cue",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Available trigger requirement"
        ],
        "cooldown": {
            "seconds": 120,
            "basis": "Inherited default candidate"
        }
    },
    {
        "id": "rockingchair",
        "name": "Rocking Chair",
        "group": "Interaction",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Available trigger requirement"
        ],
        "cooldown": {
            "seconds": 120,
            "basis": "Inherited default candidate"
        },
        "activationLimit": {
            "count": 2,
            "basis": "Explicit instance setting"
        }
    },
    {
        "id": "showshadow",
        "name": "Shadow Manifestation",
        "group": "Manifestation",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [],
        "cooldown": {
            "seconds": 70,
            "basis": "Explicit instance setting"
        }
    },
    {
        "id": "slamdoor",
        "name": "Door Slam",
        "group": "Interaction",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Available trigger requirement"
        ],
        "cooldown": {
            "seconds": 300,
            "basis": "Explicit instance setting"
        }
    },
    {
        "id": "teleportbehindplayer",
        "name": "Appearance Behind Player",
        "group": "Manifestation",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Available target requirement"
        ],
        "cooldown": {
            "seconds": 120,
            "basis": "Inherited default candidate"
        }
    },
    {
        "id": "walkacrosshall",
        "name": "Walk Across Hall",
        "group": "Manifestation",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Available trigger requirement"
        ],
        "cooldown": {
            "seconds": 120,
            "basis": "Inherited default candidate"
        },
        "activationLimit": {
            "count": 1,
            "basis": "Inherited default candidate"
        }
    },
    {
        "id": "whisper",
        "name": "Whisper",
        "group": "Sound cue",
        "basis": "Native configured event candidate",
        "summary": "Listed in both recovered event collections; current activation is not verified.",
        "detail": "Requirement objects are not proof of execution order, actual spawn, duration, hunt safety or ghost species. Event cooldown is not hunt cooldown.",
        "requirements": [
            "Available target requirement"
        ],
        "cooldown": {
            "seconds": 120,
            "basis": "Inherited default candidate"
        }
    },
    {
        "id": "hunt-banshee",
        "name": "Banshee hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-bhoot",
        "name": "Bhoot hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Long (90 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-demon",
        "name": "Demon hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Shorter (40 seconds) or longer (2min) if sprayed",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-doppelganger",
        "name": "Doppelganger hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-iblis",
        "name": "Iblis hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-phantom",
        "name": "Phantom hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-poltergeist",
        "name": "Poltergeist hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-revenant",
        "name": "Revenant hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-shura",
        "name": "Shura hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Short (40 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-skia",
        "name": "Skia hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "High (90 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-strigoi",
        "name": "Strigoi hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-tantalus",
        "name": "Tantalus hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-tariaksuq",
        "name": "Tariaksuq hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds) if not sprayed, or longer (90 seconds) if sprayed",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-the-echo",
        "name": "The Echo hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-the-forgotten",
        "name": "The Forgotten hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-wewe-gombel",
        "name": "Wewe Gombel hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Short (40 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-wisp",
        "name": "Wisp hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds) or longer (2 minutes) if sprayed",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "hunt-wraith",
        "name": "Wraith hunt cooldown",
        "group": "Hunt cooldown notes",
        "basis": "Older player research",
        "summary": "Normal (60 seconds)",
        "detail": "Historical player observation, not a current measured rule. A post-spray prevention timer is separate from ordinary cooldown; do not add timers together or infer precedence."
    },
    {
        "id": "modifier-startingheartrate",
        "name": "Starting heart rate",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "60 BPM / 90 BPM / 120 BPM / 160 BPM",
        "detail": "These are stored choice labels, not proof of selected preset, runtime effect or current availability."
    },
    {
        "id": "modifier-anxietypillrestoration",
        "name": "Anxiety pill restoration",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "50% / 75% / 100%",
        "detail": "These are stored choice labels, not proof of selected preset, runtime effect or current availability."
    },
    {
        "id": "modifier-playerendurance",
        "name": "Player endurance",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "No Sprint / 50% / 100% / 150% / Infinite",
        "detail": "These are stored choice labels, not proof of selected preset, runtime effect or current availability."
    },
    {
        "id": "modifier-allowrespawn",
        "name": "Allow respawn",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "Disabled / Enabled",
        "detail": "These are stored choice labels, not proof of selected preset, runtime effect or current availability."
    },
    {
        "id": "modifier-playerinventorycapacity",
        "name": "Player inventory capacity",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "1 / 2 / 3 / 4",
        "detail": "These are stored choice labels, not proof of selected preset, runtime effect or current availability."
    },
    {
        "id": "modifier-respawntarotcardamount",
        "name": "Respawn Tarot card amount",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "2 / 3 / 4",
        "detail": "These are stored choice labels, not proof of selected preset, runtime effect or current availability."
    },
    {
        "id": "modifier-vitalsmonitoring",
        "name": "Vitals monitoring",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "Off / On",
        "detail": "These are stored choice labels, not proof of selected preset, runtime effect or current availability."
    },
    {
        "id": "modifier-artifactquantity",
        "name": "Number of Ethereal Artifacts",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "2 / 4 / 7 / 10",
        "detail": "These are stored choice labels, not proof of current selection or runtime effect. Identify and Cleanse settings remain separate."
    },
    {
        "id": "modifier-evidencequantity",
        "name": "Evidence Quantity",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "0 / 1 / 2 / 3",
        "detail": "These are stored choice labels, not proof of current selection or runtime effect. Identify and Cleanse settings remain separate."
    },
    {
        "id": "modifier-falseevidencequantity",
        "name": "False Evidence Quantity",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "0 / 1 / 2",
        "detail": "These are stored choice labels, not proof of current selection or runtime effect. Identify and Cleanse settings remain separate."
    },
    {
        "id": "modifier-scancharacteristicsrequired",
        "name": "Scan Characteristics Required",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "1 / 2 / 3 / 4 / 5 / 6",
        "detail": "These are stored choice labels, not proof of current selection or runtime effect. Identify and Cleanse settings remain separate."
    },
    {
        "id": "modifier-scanduration",
        "name": "Scan Duration",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "15 seconds / 22 seconds / 30 seconds",
        "detail": "These are stored choice labels, not proof of current selection or runtime effect. Identify and Cleanse settings remain separate."
    },
    {
        "id": "modifier-showscanfailreason",
        "name": "Show Scan Fail Reason",
        "group": "Custom difficulty options",
        "basis": "Recovered native option labels",
        "summary": "Disabled / Enabled",
        "detail": "These are stored choice labels, not proof of current selection or runtime effect. Identify and Cleanse settings remain separate."
    }
];
    function freeze(value) {
        if (value && typeof value === "object") {
            Object.values(value).forEach(freeze);
            Object.freeze(value);
        }
        return value;
    }
    window.veilwatchMechanics = freeze({
        records,
        get(id) { return records.find(record => record.id === id) || null; },
        forGroup(group) { return records.filter(record => record.group === group); }
    });
})();
