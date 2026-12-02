/* Evidence Guide: descriptive reference, never an input to tracker rules. */
(function () {
    "use strict";
    const order = Object.freeze(["EMF", "Thermal", "Radiation", "UV", "Audio", "Writing", "Ghost Orb"]);
    const records = {
        EMF: {
            identify: "20 mG or higher",
            note: "Lower EMF readings can be useful in Cleanse but do not meet the Identify threshold. A qualifying reading may still be diminishing; recheck its strength before marking it Real. Passive EMF was removed as Identify evidence in the August 15, 2026 update."
        },
        Thermal: {
            identify: "Below 0°C / 32°F",
            note: "Identify requires a reading below freezing, not merely close to freezing. For example, 0.01°C is not yet Freezing evidence. Freezing cannot be diminishing. Cleanse also uses whole-degree Fahrenheit ranges. Exact boundaries may vary.",
            nativeRanges: Object.freeze(["33–40°F", "15–32°F", "8–14°F", "-5–7°F"])
        },
        Radiation: {
            identify: "Above 1,000 CPM",
            note: "Lower CPM readings may be useful in Cleanse but do not meet the Identify threshold. A reading of 500 CPM does not establish that the value will exceed 1,000 CPM. A qualifying reading may still be diminishing; recheck its strength before marking it Real. A detector's display range is not an evidence threshold. Exact background readings and threshold boundaries may vary."
        },
        UV: {
            identify: "Recognizable hand, foot or other imprints",
            note: "UV markings may look different under UV light; do not use these examples alone to determine evidence strength."
        },
        Audio: {
            identify: "Complete, understandable phrases",
            note: "Do not treat an isolated word or indistinct noise as a complete Identify phrase. These lower response levels are retained for Cleanse. Listen to the Audio Reference to compare sounds, words and phrases."
        },
        Writing: {
            identify: "Hostile or threatening messages",
            note: "Separate scribbles and symbols from hostile messages. Older images may differ from the current game.",
            historicalImages: true
        },
        "Ghost Orb": {
            identify: "Bright core with a complete outer ring",
            note: "Compare mist, a weak orb with a hollow or unstable core, and the fully formed bright core. A ring alone is insufficient for Identify. Older images may differ from the current game.",
            historicalImages: true
        }
    };
    // Authentic game writing patterns and training-room orb images. Paths are relative to the Affixer folder.
    const visualExamples = {
        "UV": [
            {
                "label": "Stain examples A",
                "images": [
                    "evidence-art/uv-native-t-uvstain-1-01.png",
                    "evidence-art/uv-native-t-uvstain-1-02.png",
                    "evidence-art/uv-native-t-uvstain-1-03.png"
                ]
            },
            {
                "label": "Stain examples B",
                "images": [
                    "evidence-art/uv-native-t-uvstain-2-01.png",
                    "evidence-art/uv-native-t-uvstain-2-02.png",
                    "evidence-art/uv-native-t-uvstain-2-03.png"
                ]
            },
            {
                "label": "Handprint examples",
                "images": [
                    "evidence-art/uv-native-t-bloody-handprint-01-bc.png",
                    "evidence-art/uv-native-t-bloody-handprint-03-bc.png",
                    "evidence-art/uv-native-t-bloody-handprint-04-bc.png"
                ]
            }
        ],
        "Writing": [
            {
                "label": "Level 1: Scribbles",
                "images": [
                    "evidence-art/writing-1-1.png",
                    "evidence-art/writing-1-2.png",
                    "evidence-art/writing-1-3.png",
                    "evidence-art/writing-1-4.png"
                ]
            },
            {
                "label": "Level 2: Symbols",
                "images": [
                    "evidence-art/writing-2-1.png",
                    "evidence-art/writing-2-2.png",
                    "evidence-art/writing-2-3.png",
                    "evidence-art/writing-2-4.png"
                ]
            },
            {
                "label": "Level 3: Hostile messages",
                "images": [
                    "evidence-art/writing-3-1.png",
                    "evidence-art/writing-3-2.png",
                    "evidence-art/writing-3-3.png",
                    "evidence-art/writing-3-4.png"
                ]
            }
        ],
        "Ghost Orb": [
            {
                "label": "Level 1: Mist",
                "images": [
                    "evidence-art/orb-1.png"
                ]
            },
            {
                "label": "Level 2: Weak Orb",
                "images": [
                    "evidence-art/orb-2.png"
                ]
            },
            {
                "label": "Level 3: Strong Orb",
                "images": [
                    "evidence-art/orb-3.png"
                ]
            }
        ]
    };
    for (const groups of Object.values(visualExamples)) {
        for (const group of groups) { Object.freeze(group.images); Object.freeze(group); }
        Object.freeze(groups);
    }
    Object.freeze(visualExamples);
    Object.values(records).forEach(Object.freeze);
    Object.freeze(records);
    window.veilwatchEvidenceGuide = Object.freeze({
        order,
        get(type) { return Object.prototype.hasOwnProperty.call(records, type) ? records[type] : null; },
        examples(type) { return Object.prototype.hasOwnProperty.call(visualExamples, type) ? visualExamples[type] : Object.freeze([]); },
        source: "Native phone Identifier descriptions and Evidence Guide order; R04B display audit; companion Cleanse levels. Runtime boundaries unverified."
    });
})();
