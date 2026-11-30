// R05A location inventory and R03B artifact associations; no map geometry or runtime inference.
(function () {
    "use strict";
    const locations = [
    {
        "id": "ravenwood",
        "name": "12 Ravenwood Lane",
        "legacy": "12 Ravenwood Lane",
        "role": "core collection reference",
        "referenceCoverage": "Main floor (1 depicted)",
        "characterId": "clown",
        "characterName": "Gary",
        "training": false,
        "image": "./assets/locations/ravenwood.webp"
    },
    {
        "id": "cedar",
        "name": "1205 Cedar St",
        "legacy": "1205 Cedar Street",
        "role": "core collection reference",
        "referenceCoverage": "Floor 1; basement (2 depicted)",
        "characterId": "cedar",
        "characterName": "Jebediah",
        "training": false,
        "image": "./assets/locations/cedar.webp"
    },
    {
        "id": "aspen",
        "name": "317 Aspen Heights",
        "legacy": "317 Aspen Heights",
        "role": "core collection reference",
        "referenceCoverage": "Basement; floor 1; floor 2 (3 depicted)",
        "characterId": "aspen",
        "characterName": "Jennifer",
        "training": false,
        "image": "./assets/locations/aspen.webp"
    },
    {
        "id": "stone_manor",
        "name": "Stone Manor Plantation",
        "legacy": "Stone Manor Plantation",
        "role": "core collection reference",
        "referenceCoverage": "Basement; floor 1; floor 2; attic (4 depicted)",
        "characterId": "bride",
        "characterName": "Victoria",
        "training": false,
        "image": "./assets/locations/stone-manor.webp"
    },
    {
        "id": "summerhill",
        "name": "SummerHill Psychiatric Institution",
        "legacy": "Summerhill Psychiatric",
        "role": "core collection reference",
        "referenceCoverage": "One plan depicted; total floors unknown",
        "characterId": "patient",
        "characterName": "Stevie",
        "training": false,
        "image": "./assets/locations/summerhill.webp"
    },
    {
        "id": "cemetery_east",
        "name": "Abaddon Hallows East",
        "legacy": "Abaddon Hallows East",
        "role": "core collection reference",
        "referenceCoverage": "Outdoor grounds; interior/vertical sections unknown",
        "characterId": "nun",
        "characterName": "Abigail",
        "training": false,
        "image": "./assets/locations/cemetery-east.webp"
    },
    {
        "id": "orphanage",
        "name": "St. Joseph's Orphanage",
        "legacy": "St. Joseph's Orphanage",
        "role": "core collection reference",
        "referenceCoverage": "Unknown",
        "characterId": "orphan",
        "characterName": "Henry",
        "training": false,
        "image": "./assets/locations/orphanage.webp"
    },
    {
        "id": "black_meadow",
        "name": "Black Meadow Farms",
        "legacy": "Blackmeadow",
        "role": "core collection reference; Oct 6 release confirmed",
        "referenceCoverage": "Unknown",
        "characterId": "farm",
        "characterName": "Hans Trapp",
        "training": false,
        "image": "./assets/locations/black-meadow.webp"
    },
    {
        "id": "mcgavin",
        "name": "McGavin House",
        "legacy": "The McGavin House",
        "role": "core collection reference; Oct 6 release confirmed",
        "referenceCoverage": "Unknown",
        "characterId": "mcgavin",
        "characterName": "Mr. McGavin",
        "training": false,
        "image": "./assets/locations/mcgavin.webp"
    },
    {
        "id": "cemetery_partial",
        "name": "Abaddon Hallows E. (Partial)",
        "legacy": "Abaddon Hallows East (P)",
        "role": "additional native variant; selector availability not verified",
        "referenceCoverage": "Restricted grounds; interior/vertical sections unknown",
        "characterId": "nun",
        "characterName": "Abigail",
        "training": false,
        "image": "./assets/locations/cemetery-partial.webp"
    },
    {
        "id": "cemetery_west",
        "name": "Abaddon Hallows West",
        "legacy": "Abaddon Hallows West",
        "role": "additional native variant; October rotation corroborates use",
        "referenceCoverage": "Outdoor grounds; interior/vertical sections unknown",
        "characterId": "nun",
        "characterName": "Abigail",
        "training": false,
        "image": "./assets/locations/cemetery-west.webp"
    },
    {
        "id": "training",
        "name": "Training Center",
        "legacy": "Training Center",
        "role": "separate tutorial; not regular contract collection",
        "referenceCoverage": "Unknown; training module sublevels identified",
        "characterId": null,
        "characterName": null,
        "training": true
    }
];
    const artifacts = [
    {
        "id": "clown-ball",
        "name": "Juggling ball",
        "characterId": "clown",
        "characterName": "Gary",
        "locationIds": [
            "ravenwood"
        ]
    },
    {
        "id": "clown-mask",
        "name": "Venetian mask",
        "characterId": "clown",
        "characterName": "Gary",
        "locationIds": [
            "ravenwood"
        ]
    },
    {
        "id": "cedar-ammo-box",
        "name": "Ammunition box",
        "characterId": "cedar",
        "characterName": "Jebediah",
        "locationIds": [
            "cedar"
        ]
    },
    {
        "id": "cedar-bottle",
        "name": "Bottle",
        "characterId": "cedar",
        "characterName": "Jebediah",
        "locationIds": [
            "cedar"
        ]
    },
    {
        "id": "aspen-handcuffs",
        "name": "Handcuffs",
        "characterId": "aspen",
        "characterName": "Jennifer",
        "locationIds": [
            "aspen"
        ]
    },
    {
        "id": "aspen-lock",
        "name": "Lock",
        "characterId": "aspen",
        "characterName": "Jennifer",
        "locationIds": [
            "aspen"
        ]
    },
    {
        "id": "bride-diary",
        "name": "Diary",
        "characterId": "bride",
        "characterName": "Victoria",
        "locationIds": [
            "stone_manor"
        ]
    },
    {
        "id": "bride-jewelry-box",
        "name": "Jewelry box",
        "characterId": "bride",
        "characterName": "Victoria",
        "locationIds": [
            "stone_manor"
        ]
    },
    {
        "id": "patient-skull",
        "name": "Skull",
        "characterId": "patient",
        "characterName": "Stevie",
        "locationIds": [
            "summerhill"
        ]
    },
    {
        "id": "patient-hand-drill",
        "name": "Hand drill",
        "characterId": "patient",
        "characterName": "Stevie",
        "locationIds": [
            "summerhill"
        ]
    },
    {
        "id": "nun-paper-1",
        "name": "Cursed paper 1",
        "characterId": "nun",
        "characterName": "Abigail",
        "locationIds": [
            "cemetery_east",
            "cemetery_partial",
            "cemetery_west"
        ]
    },
    {
        "id": "nun-paper-2",
        "name": "Cursed paper 2",
        "characterId": "nun",
        "characterName": "Abigail",
        "locationIds": [
            "cemetery_east",
            "cemetery_partial",
            "cemetery_west"
        ]
    },
    {
        "id": "nun-paper-3",
        "name": "Cursed paper 3",
        "characterId": "nun",
        "characterName": "Abigail",
        "locationIds": [
            "cemetery_east",
            "cemetery_partial",
            "cemetery_west"
        ]
    },
    {
        "id": "orphan-bear",
        "name": "Teddy bear",
        "characterId": "orphan",
        "characterName": "Henry",
        "locationIds": [
            "orphanage"
        ]
    },
    {
        "id": "orphan-rabbit",
        "name": "Toy rabbit",
        "characterId": "orphan",
        "characterName": "Henry",
        "locationIds": [
            "orphanage"
        ]
    },
    {
        "id": "farm-effigy",
        "name": "Effigy",
        "characterId": "farm",
        "characterName": "Hans Trapp",
        "locationIds": [
            "black_meadow"
        ],
        "image": "./assets/artifacts/farm-effigy.webp"
    },
    {
        "id": "mcgavin-card",
        "name": "Playing card",
        "characterId": "mcgavin",
        "characterName": "Mr. McGavin",
        "locationIds": [
            "mcgavin"
        ]
    }
];
    function freeze(value) {
        if (value && typeof value === "object") {
            Object.values(value).forEach(freeze);
            Object.freeze(value);
        }
        return value;
    }
    function normalize(value) {
        return String(value || "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
    }
    function aliases(record) { return [record.name, record.legacy]; }
    window.veilwatchLocations = freeze({
        locations, artifacts,
        getLocation(id) { return locations.find(record => record.id === id) || null; },
        resolveLocation(name) { return locations.find(record => aliases(record).some(alias => normalize(alias) === normalize(name))) || null; },
        getArtifact(id) { return artifacts.find(record => record.id === id) || null; },
        forLocation(id) { return artifacts.filter(record => record.locationIds.includes(id)); },
        forCharacter(id) { return artifacts.filter(record => record.characterId === id); },
        noteMatches(record, note) { return note.context?.type === "location" && aliases(record).some(alias => normalize(alias) === normalize(note.context.label)); }
    });
})();
