(() => {
    "use strict";

    // Read-only reference metadata, not an audio manifest or recognizer grammar.
    // Exact source identities remain outside the working site until publication review.
    const phrases = [
    {
        "text": "HELLO",
        "basis": "Both sources"
    },
    {
        "text": "BE SEEN",
        "basis": "Both sources"
    },
    {
        "text": "HEAR US",
        "basis": "Both sources"
    },
    {
        "text": "MANIFEST",
        "basis": "Both sources"
    },
    {
        "text": "TALK NOW",
        "basis": "Both sources"
    },
    {
        "text": "KNOCK ONCE",
        "basis": "Both sources"
    },
    {
        "text": "MAKE NOISE",
        "basis": "Both sources"
    },
    {
        "text": "TOUCH THIS",
        "basis": "Both sources"
    },
    {
        "text": "WE SEE YOU",
        "basis": "Both sources"
    },
    {
        "text": "ARE YOU OLD",
        "basis": "Legacy companion"
    },
    {
        "text": "SPEAK TO US",
        "basis": "Legacy companion"
    },
    {
        "text": "WHO'S THERE",
        "basis": "Both sources"
    },
    {
        "text": "ARE YOU HERE",
        "basis": "Legacy companion"
    },
    {
        "text": "CAN YOU TALK",
        "basis": "Legacy companion"
    },
    {
        "text": "DO SOMETHING",
        "basis": "Legacy companion"
    },
    {
        "text": "MAKE A SOUND",
        "basis": "Both sources"
    },
    {
        "text": "ARE YOU ANGRY",
        "basis": "Both sources"
    },
    {
        "text": "ARE YOU CLOSE",
        "basis": "Legacy companion"
    },
    {
        "text": "ARE YOU YOUNG",
        "basis": "Legacy companion"
    },
    {
        "text": "SHOW STRENGTH",
        "basis": "Both sources"
    },
    {
        "text": "WHERE ARE YOU",
        "basis": "Both sources"
    },
    {
        "text": "SHALL WE LEAVE",
        "basis": "Legacy companion"
    },
    {
        "text": "GIVE US A SIGN",
        "basis": "Legacy companion"
    },
    {
        "text": "HOW DID YOU DIE",
        "basis": "Both sources"
    },
    {
        "text": "HOW OLD ARE YOU",
        "basis": "Both sources"
    },
    {
        "text": "REVEAL YOURSELF",
        "basis": "Both sources"
    },
    {
        "text": "SHOULD WE LEAVE",
        "basis": "Legacy companion"
    },
    {
        "text": "ARE YOU FRIENDLY",
        "basis": "Both sources"
    },
    {
        "text": "WHAT DO YOU WANT",
        "basis": "Legacy companion"
    },
    {
        "text": "WHY ARE YOU HERE",
        "basis": "Legacy companion"
    },
    {
        "text": "IS THIS YOUR HOME",
        "basis": "Legacy companion"
    },
    {
        "text": "DO YOU WANT US HERE",
        "basis": "Legacy companion"
    },
    {
        "text": "IS THERE ANYONE HERE",
        "basis": "Legacy companion"
    },
    {
        "text": "IS THERE A GHOST HERE",
        "basis": "Legacy companion"
    },
    {
        "text": "WHAT IS YOUR LOCATION",
        "basis": "Legacy companion"
    },
    {
        "text": "DO YOU WANT TO HURT US",
        "basis": "Legacy companion"
    },
    {
        "text": "FOLLOW US",
        "basis": "Native pool only"
    }
];
    const records = [
    {
        "id": "default",
        "name": "Default Spirit Box",
        "group": "Spirit Box pools",
        "count": 35,
        "basis": "Recovered native pool membership",
        "detail": "Three native arrays match the ordinary sound, single-word and multi-word categories. Actual selection during a contract may vary.",
        "links": [
            "spirit-box"
        ]
    },
    {
        "id": "orphan",
        "name": "Orphan appearance pool",
        "group": "Spirit Box pools",
        "count": 40,
        "basis": "Recovered native pool membership",
        "detail": "Three native arrays match the ordinary sound, single-word and multi-word categories. Actual selection during a contract may vary.",
        "links": [
            "spirit-box",
            "characters"
        ]
    },
    {
        "id": "mcgavin",
        "name": "McGavin appearance pool",
        "group": "Spirit Box pools",
        "count": 22,
        "basis": "Recovered native pool membership",
        "detail": "Three native arrays match the ordinary sound, single-word and multi-word categories. Actual selection during a contract may vary.",
        "links": [
            "spirit-box",
            "characters"
        ]
    },
    {
        "id": "hans",
        "name": "Hans appearance pool",
        "group": "Spirit Box pools",
        "count": 33,
        "basis": "Recovered native pool membership",
        "detail": "Three native arrays match the ordinary sound, single-word and multi-word categories. Actual selection during a contract may vary.",
        "links": [
            "spirit-box",
            "characters"
        ]
    },
    {
        "id": "skia-default",
        "name": "Skia default response pool",
        "group": "Special responses",
        "count": 7,
        "basis": "Recovered native pool membership",
        "detail": "Three repeated arrays have identical membership; this does not prove three different response strengths or selection probabilities.",
        "links": [
            "spirit-box"
        ]
    },
    {
        "id": "skia-orphan",
        "name": "Skia orphan appearance pool",
        "group": "Special responses",
        "count": 7,
        "basis": "Recovered native pool membership",
        "detail": "Three repeated arrays have identical membership; this does not prove three different response strengths or selection probabilities.",
        "links": [
            "spirit-box",
            "characters"
        ]
    },
    {
        "id": "skia-mcgavin",
        "name": "Skia McGavin appearance pool",
        "group": "Special responses",
        "count": 4,
        "basis": "Recovered native pool membership",
        "detail": "Three repeated arrays have identical membership; this does not prove three different response strengths or selection probabilities.",
        "links": [
            "spirit-box",
            "characters"
        ]
    },
    {
        "id": "skia-hans",
        "name": "Skia Hans appearance pool",
        "group": "Special responses",
        "count": 3,
        "basis": "Recovered native pool membership",
        "detail": "Three repeated arrays have identical membership; this does not prove three different response strengths or selection probabilities.",
        "links": [
            "spirit-box",
            "characters"
        ]
    },
    {
        "id": "banshee-sample",
        "name": "Banshee scream pool",
        "group": "Special responses",
        "count": 2,
        "basis": "Recovered native pool membership",
        "detail": "Three repeated arrays have identical membership; this does not prove three different response strengths or selection probabilities.",
        "links": [
            "spirit-box"
        ]
    },
    {
        "id": "footsteps",
        "name": "Footstep sound references",
        "group": "Footsteps",
        "count": 66,
        "basis": "Private inventory category reference; gameplay mapping unverified",
        "detail": "Includes ghost and environmental surface sounds. Asset count is not a calibrated cadence or distinct ghost-speed count.",
        "links": [
            "speed"
        ]
    },
    {
        "id": "heartbeat",
        "name": "Heartbeat sound references",
        "group": "Hunt cues",
        "count": 2,
        "basis": "Private inventory category reference; gameplay mapping unverified",
        "detail": "Recorded heartbeat assets; current hunt trigger and timing are not verified.",
        "links": [
            "mechanics"
        ]
    },
    {
        "id": "event-cues",
        "name": "Event sound candidates",
        "group": "Events",
        "count": 19,
        "basis": "Private inventory category reference; gameplay mapping unverified",
        "detail": "Environmental and scare cue candidates; no confirmed event-to-clip mapping implied.",
        "links": [
            "mechanics"
        ]
    },
    {
        "id": "equipment-cues",
        "name": "Equipment sounds",
        "group": "Equipment",
        "count": 36,
        "basis": "Private inventory category reference; gameplay mapping unverified",
        "detail": "Equipment sounds include switches, alarms and locator cues; exact activation and current behavior need verification.",
        "links": [
            "equipment"
        ]
    },
    {
        "id": "spirit-noise",
        "name": "Spirit Box background noise",
        "group": "Equipment",
        "count": 1,
        "basis": "Private inventory category reference; gameplay mapping unverified",
        "detail": "Background noise is not by itself a confirmed complete phrase or Identify evidence.",
        "links": [
            "spirit-box",
            "equipment"
        ]
    }
];
    const normalize = value => String(value ?? "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
    const matchesText = (text, query) => normalize(query).split(" ").every(term => normalize(text).includes(term));
    const freeze = entry => {
        if (entry.links) Object.freeze(entry.links);
        return Object.freeze(entry);
    };
    const items = Object.freeze(records.map(freeze));
    const questions = Object.freeze(phrases.map(freeze));
    window.veilwatchAudioReference = Object.freeze({
        phrases: questions,
        records: items,
        groups: Object.freeze([...new Set(items.map(entry => entry.group))]),
        phraseSources: Object.freeze(["Both sources", "Legacy companion", "Native pool only"]),
        matchPhrase: (entry, query = "", source = "") => (!source || entry.basis === source) && matchesText(entry.text, query),
        matches: (entry, query = "", group = "") => (!group || entry.group === group) && matchesText([entry.name, entry.group, entry.basis, entry.detail].join(" "), query),
        get: id => items.find(entry => entry.id === id) || null
    });
})();
