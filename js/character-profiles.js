(() => {
    "use strict";

    // Character identity and appearance are separate from species and deduction rules.
    // R03A player observations, native location references and R03B artifact audit.
    // Counts describe exported objects, not verified playable variants. No media or raw paths.
    const records = [
    {
        "id": "clown",
        "name": "Gary",
        "identityBasis": "Player and community label; not independently confirmed as an official name.",
        "locations": [
            "12 Ravenwood Lane"
        ],
        "appearanceObjects": 3,
        "artifacts": [
            "Juggling ball",
            "Venetian mask"
        ],
        "observations": {
            "normal": "White spotted jester hat and trousers; white face makeup and blood marks.",
            "alternates": [
                "Green hat and plaid trousers with different makeup.",
                "Beige spotted hat and trousers without makeup."
            ]
        },
        "context": "A clown model is also referenced by the Training Center; this is not a separate contract character."
    },
    {
        "id": "cedar",
        "name": "Jebediah",
        "identityBasis": "Player and community label; not independently confirmed as an official name.",
        "locations": [
            "1205 Cedar St"
        ],
        "appearanceObjects": 3,
        "artifacts": [
            "Ammunition box",
            "Bottle"
        ],
        "observations": {
            "normal": "White T-shirt and dark blue trousers; blood around mouth and cheeks.",
            "alternates": [
                "White tank top and dark trousers; blood at elbows and exposed teeth on left side.",
                "Gray striped shirt and dark trousers; blood around right eye and chest."
            ]
        }
    },
    {
        "id": "aspen",
        "name": "Jennifer",
        "identityBasis": "Player and community label; not independently confirmed as an official name.",
        "locations": [
            "317 Aspen Heights"
        ],
        "appearanceObjects": 3,
        "artifacts": [
            "Handcuffs",
            "Lock"
        ],
        "observations": {
            "normal": "Black hair and jacket, white crop top and cropped white gym trousers, black sneakers; gray face, eyes and lips.",
            "alternates": [
                "Red hair and red jacket/top, cropped pink trousers and red laces.",
                "Red hair and blue jacket/top, cropped gray trousers and blue laces."
            ]
        }
    },
    {
        "id": "bride",
        "name": "Victoria",
        "identityBasis": "Player and community label; not independently confirmed as an official name.",
        "locations": [
            "Stone Manor Plantation"
        ],
        "appearanceObjects": 3,
        "artifacts": [
            "Diary",
            "Jewelry box"
        ],
        "observations": {
            "normal": "Dark purple flower crown, black dress and black mesh fingerless gloves; visible veins at neckline.",
            "alternates": [
                "Red flower crown and hair tips; bloody mouth, black dress with red ruffles, translucent mesh gloves and red shoes.",
                "White flower crown, bloody mouth, white dress, mesh gloves and shoes."
            ]
        }
    },
    {
        "id": "patient",
        "name": "Stevie",
        "identityBasis": "Player and community label; not independently confirmed as an official name.",
        "locations": [
            "SummerHill Psychiatric Institution"
        ],
        "appearanceObjects": 3,
        "artifacts": [
            "Skull",
            "Hand drill"
        ],
        "observations": {
            "normal": "White straitjacket dress with brown leather belts.",
            "alternates": [
                "Black dress with red belts.",
                "Red dress with black belts."
            ]
        },
        "context": "The order of the community thumbnails may differ from the written descriptions."
    },
    {
        "id": "nun",
        "name": "Abigail",
        "identityBasis": "Player and community label; not independently confirmed as an official name.",
        "locations": [
            "Abaddon Hallows East",
            "Abaddon Hallows E. (Partial)",
            "Abaddon Hallows West"
        ],
        "appearanceObjects": 2,
        "artifacts": [
            "Cursed paper 1",
            "Cursed paper 2",
            "Cursed paper 3"
        ],
        "observations": {
            "normal": "Black habit and white collar.",
            "alternates": [
                "Red habit and black collar."
            ]
        },
        "context": "One alternate is described; two photo views do not establish two alternates."
    },
    {
        "id": "orphan",
        "name": "Henry",
        "identityBasis": "Player and community label; not independently confirmed as an official name.",
        "locations": [
            "St. Joseph's Orphanage"
        ],
        "appearanceObjects": 2,
        "artifacts": [
            "Teddy bear",
            "Toy rabbit"
        ],
        "observations": {
            "normal": "Dirty face, white eyes, red around eyes; light-blue plaid shirt, dark gray overalls, navy knee socks and brown shoes.",
            "alternates": [
                "Clean face, blue eyes and clean shirt; other listed clothing unchanged."
            ]
        },
        "context": "One alternate is described. A second alternate in the notes is unresolved; repeated community photo labels do not establish one."
    },
    {
        "id": "farm",
        "name": "Hans Trapp",
        "identityBasis": "Hans Trapp effigy and farm association; exact personal identity not independently established.",
        "locations": [
            "Black Meadow Farms"
        ],
        "appearanceObjects": 2,
        "artifacts": [
            "Effigy"
        ],
        "observations": null,
        "context": "The older seasonal model removal does not establish the availability of the later farm model."
    },
    {
        "id": "mcgavin",
        "name": "Mr. McGavin",
        "identityBasis": "Native location text names Mr. McGavin; given name unknown.",
        "locations": [
            "McGavin House"
        ],
        "appearanceObjects": 2,
        "artifacts": [
            "Playing card"
        ],
        "observations": null,
        "lore": "According to the location description, Mr. McGavin formerly owned the house and died there."
    }
];
    for (const record of records) {
        Object.freeze(record.locations);
        Object.freeze(record.artifacts);
        if (record.observations) {
            Object.freeze(record.observations.alternates);
            Object.freeze(record.observations);
        }
        Object.freeze(record);
    }
    const byId = new Map(records.map(record => [record.id, record]));
    function matches(record, query, location) {
        if (location && !record.locations.includes(location)) return false;
        const text = [record.name, ...record.locations, ...record.artifacts,
            record.identityBasis, record.observations?.normal,
            ...(record.observations?.alternates || [])].filter(Boolean).join(" ").toLowerCase();
        return String(query || "").trim().toLowerCase().split(/\s+/).every(token => text.includes(token));
    }
    window.veilwatchCharacters = Object.freeze({
        schemaVersion: 1,
        snapshotId: "character-audit-r03a-r03b",
        records: Object.freeze(records),
        get: id => byId.get(id) || null,
        matches
    });
})();
