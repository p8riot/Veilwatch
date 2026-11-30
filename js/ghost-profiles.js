/* [DATA-01] Ordinary game-profile snapshot. Independent of the tracker rule tables.
 * Native profile strings and evidence references, audited in R01/R03A.
 * Development-only until publication review; no raw asset payloads or secret data.
 * Do not turn display categories into measured speeds or change deduction rules here.
 */
(() => {
    "use strict";
    const records = [
    {
        "id": "ghost-ataphoi",
        "name": "Ataphoi",
        "evidence": [
            "Audio",
            "EMF",
            "Ghost Orb"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium*"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "High"
            }
        ],
        "behaviors": [
            "After being sprayed, its line-of-sight speed will be increased in subsequent hunts",
            "Cannot manifest in full-form outside of a hunt",
            "Cannot turn on or off lights"
        ]
    },
    {
        "id": "ghost-banshee",
        "name": "Banshee",
        "evidence": [
            "Audio",
            "Radiation",
            "EMF"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": "Audio",
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Screams may be heard through audio equipment and radios"
        ]
    },
    {
        "id": "ghost-bhoot",
        "name": "Bhoot",
        "evidence": [
            "Freezing",
            "Radiation",
            "Writing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": "Freezing",
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Long"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Drops temperature in the room it's currently in moments before a hunt",
            "Freezing temperatures can sometimes be present on interacted objects"
        ]
    },
    {
        "id": "ghost-demon",
        "name": "Demon",
        "evidence": [
            "Writing",
            "UV",
            "Radiation"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Very Slow"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Short*"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "High*"
            }
        ],
        "behaviors": [
            "Holy water stops the ghost from hunting for 2 minutes after being sprayed",
            "Hot temperatures can sometimes be present on interacted objects",
            "Can hunt as early as 77 BPM (average team heart rate)",
            "Can randomly lock doors and at a much higher frequency"
        ]
    },
    {
        "id": "ghost-doppelganger",
        "name": "Doppelganger",
        "evidence": [
            "Ghost Orb",
            "Writing",
            "UV"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Near"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Returns to its favorite location before starting a hunt"
        ]
    },
    {
        "id": "ghost-hupia",
        "name": "Hupia",
        "evidence": [
            "EMF",
            "Ghost Orb",
            "Writing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Near"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "None*"
            }
        ],
        "behaviors": [
            "Holy water is ineffective",
            "Can hunt as early as 77 BPM (average team heart rate)",
            "Cannot extinguish candles",
            "Cannot deactivate FLX-PODs"
        ]
    },
    {
        "id": "ghost-iblis",
        "name": "Iblis",
        "evidence": [
            "Audio",
            "Freezing",
            "Writing"
        ],
        "evidenceBasis": "shared-default-plus-player-ui",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Can shapeshift appearance during hunts"
        ]
    },
    {
        "id": "ghost-marid",
        "name": "Marid",
        "evidence": [
            "Ghost Orb",
            "Radiation",
            "UV"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Can leave diminishing evidence behind",
            "Can light candles"
        ]
    },
    {
        "id": "ghost-nasnas",
        "name": "Nasnas",
        "evidence": [
            "Audio",
            "Ghost Orb",
            "Freezing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Very Slow*"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Can dramatically increase its line-of-sight speed to close the distance of its target",
            "Cannot turn on lights",
            "Cannot deactivate FLX-PODs"
        ]
    },
    {
        "id": "ghost-phantom",
        "name": "Phantom",
        "evidence": [
            "UV",
            "Ghost Orb",
            "Audio"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": "UV",
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Cannot manifest in full-form outside of a hunt",
            "Cannot turn on radios",
            "Cannot deactivate FLX-PODs",
            "Cannot extinguish candles"
        ]
    },
    {
        "id": "ghost-poltergeist",
        "name": "Poltergeist",
        "evidence": [
            "EMF",
            "Radiation",
            "Writing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": "EMF",
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Frequently throws objects"
        ]
    },
    {
        "id": "ghost-puca",
        "name": "Puca",
        "evidence": [
            "EMF",
            "Ghost Orb",
            "Freezing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Dynamic*",
                "legacyClassification": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Dynamic*",
                "legacyClassification": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Dynamic*",
                "legacyClassification": "Low"
            }
        ],
        "behaviors": [
            "Imitates hunt behaviors of other ghost types",
            "Cannot extinguish candles"
        ]
    },
    {
        "id": "ghost-revenant",
        "name": "Revenant",
        "evidence": [
            "EMF",
            "UV",
            "Writing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Reduces a targeted player's stamina by half for the remainder of the contract"
        ]
    },
    {
        "id": "ghost-shura",
        "name": "Shura",
        "evidence": [
            "Writing",
            "Ghost Orb",
            "Freezing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": "Writing",
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Fast"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Short"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Harder to lose line-of-sight"
        ]
    },
    {
        "id": "ghost-skia",
        "name": "Skia",
        "evidence": [
            "Audio",
            "EMF",
            "UV"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": "Audio",
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Fast"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Fast*"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Long"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Greatly reduced hunt line-of-sight speed when close to it's targeted player",
            "Player may hear cries when near death",
            "Less aggresive phrases may be heard through audio equipment",
            "Cannot deactivate FLX-PODs",
            "Cannot extinguish candles"
        ]
    },
    {
        "id": "ghost-sluagh",
        "name": "Sluagh",
        "evidence": [
            "Ghost Orb",
            "EMF",
            "UV"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": "Ghost Orb",
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Fast"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Can produce multiple ghost orbs",
            "Can light candles",
            "Cannot turn off lights",
            "Cannot deactivate FLX-PODs"
        ]
    },
    {
        "id": "ghost-strigoi",
        "name": "Strigoi",
        "evidence": [
            "Freezing",
            "UV",
            "Writing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Increases anxiety rate of players in the same room as it",
            "Cannot manifest in full-form outside of a hunt",
            "Cannot turn off radios",
            "Can light candles",
            "Cannot extinguish candles"
        ]
    },
    {
        "id": "ghost-tantalus",
        "name": "Tantalus",
        "evidence": [
            "EMF",
            "Freezing",
            "UV"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Cannot move doors towards the closed position",
            "Cannot slam doors (excludes hiding and location entrance doors when a hunt starts)",
            "Cannot lock doors (excludes hiding and location entrance doors when a hunt starts)",
            "Cannot deactivate FLX-PODs"
        ]
    },
    {
        "id": "ghost-tariaksuq",
        "name": "Tariaksuq",
        "evidence": [
            "EMF",
            "Audio",
            "Freezing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow*"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Slow*"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium*"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low*"
            }
        ],
        "behaviors": [
            "Holy water stops the ghost from hunting for 90 seconds after being sprayed",
            "Faster hunting speeds in the dark",
            "Can extinguish multiple candles in proximity at once",
            "Cannot manifest in full-form outside of a hunt",
            "Cannot turn on lights"
        ]
    },
    {
        "id": "ghost-echo",
        "name": "Echo",
        "evidence": [
            "Ghost Orb",
            "Freezing",
            "UV"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Cannot interact with the main electrical breaker switch",
            "Cannot turn on or off lights",
            "Cannot turn on or off radios",
            "Cannot deactivate FLX-PODs",
            "Cannot extinguish candles"
        ]
    },
    {
        "id": "ghost-forgotten",
        "name": "Forgotten",
        "evidence": [
            "Ghost Orb",
            "Radiation",
            "Writing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "Low"
            }
        ],
        "behaviors": [
            "Cannot manifest in full-form outside of a hunt",
            "Cannot deactivate FLX-PODs"
        ]
    },
    {
        "id": "ghost-wewe-gombel",
        "name": "Wewe Gombel",
        "evidence": [
            "EMF",
            "Radiation",
            "Freezing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Fast"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Short"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "High"
            }
        ],
        "behaviors": [
            "Cannot interact with the main electrical breaker switch",
            "Cannot turn on lights"
        ]
    },
    {
        "id": "ghost-wiederganger",
        "name": "Wiederganger",
        "evidence": [
            "Audio",
            "Ghost Orb",
            "Writing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Short"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "High"
            }
        ],
        "behaviors": [
            "Targeted player during hunt has increased stamina",
            "Being near the ghost while hunting will increase anxiety rate dramatically",
            "Can hunt as early as 77 BPM (average team heart rate)"
        ]
    },
    {
        "id": "ghost-wisp",
        "name": "Wisp",
        "evidence": [
            "Ghost Orb",
            "Radiation",
            "Freezing"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Slow*",
                "legacyClassification": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Slow*",
                "legacyClassification": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium*"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "High*"
            }
        ],
        "behaviors": [
            "Holy water stops the ghost from hunting for 2 minutes after being sprayed",
            "Faster hunting speeds in the light",
            "Cannot turn on or off any breakers",
            "Cannot turn off lights",
            "Can light candles",
            "Cannot extinguish candles"
        ]
    },
    {
        "id": "ghost-wraith",
        "name": "Wraith",
        "evidence": [
            "Audio",
            "Freezing",
            "UV"
        ],
        "evidenceBasis": "direct-native-reference",
        "forced": null,
        "stats": [
            {
                "label": "Hunt Base Speed",
                "value": "Medium"
            },
            {
                "label": "Hunt Line-of-Sight Speed",
                "value": "Fast"
            },
            {
                "label": "Hunt Line-of-Sight Range",
                "value": "Far"
            },
            {
                "label": "Hunt Cooldown",
                "value": "Medium"
            },
            {
                "label": "Holy Water Effectiveness",
                "value": "High"
            }
        ],
        "behaviors": [
            "No visible feet during hunts",
            "No footstep sounds during hunts",
            "Targets only one player during hunts",
            "Reduced line-of-sight speed for the remainder of the hunt after sprayed with holy water",
            "Easier to lose line-of-sight"
        ]
    }
];
    for (const record of records) {
        record.stats.forEach(Object.freeze);
        Object.freeze(record.stats);
        Object.freeze(record.evidence);
        Object.freeze(record.behaviors);
        Object.freeze(record);
    }
    const byName = new Map(records.map(record => [record.name, record]));
    window.veilwatchGhostProfiles = Object.freeze({
        schemaVersion: 1,
        snapshotId: "native-profile-audit-r01-r03a",
        sourceLabel: "Native game profile audit (R01; Iblis UI corroboration R03A)",
        records: Object.freeze(records),
        get: name => byName.get(name) || null
    });
})();
