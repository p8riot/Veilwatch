(() => {
    "use strict";

    // [JS-D06A] Equipment operating reference, separate from shop and deduction rules.
    // Player-facing descriptions; research and provenance are retained outside the site.
    const records = [
    {
        "id": "emf-v",
        "name": "EMF-V Generic EMF Detector",
        "group": "Evidence",
        "evidence": [
            "EMF"
        ],
        "aliases": [
            "EMF V",
            "visual EMF detector"
        ],
        "purpose": "Find electromagnetic readings left by ghost interactions.",
        "operation": "Switch on the detector and check objects recently moved or touched, including doors, switches, appliances and thrown items.",
        "limits": "The FLX-POD can produce a misleading reading nearby. A reading above 20 mG despite the active pod is reported as genuine EMF evidence.",
        "links": [
            "equipment:kii-emf"
        ],
        "image": "./assets/equipment/emf-v.png",
        "results": "For Identify, look for 20 mG or higher. Recheck qualifying readings before marking EMF as Real; they may be diminishing.",
        "priceReference": "$34.99",
        "audioNote": "Visual detection only; this model has no audible EMF feedback."
    },
    {
        "id": "kii-emf",
        "name": "KII EMF Detector",
        "group": "Evidence",
        "evidence": [
            "EMF"
        ],
        "aliases": [
            "K2 EMF",
            "KII",
            "digital EMF"
        ],
        "links": [
            "equipment:emf-v"
        ],
        "image": "./assets/equipment/kii-emf.png",
        "purpose": "Locate electromagnetic readings with visual and audible feedback.",
        "operation": "Power on the KII and approach objects recently touched, switched on or moved by the ghost.",
        "results": "Read the displayed mG value and listen for its feedback. For Identify, look for 20 mG or higher; recheck qualifying readings before marking EMF as Real.",
        "limits": "Nearby FLX-POD activity can cause misleading EMF readings; this interference is separate from diminishing evidence. A reading above 20 mG despite the powered pod is reported as genuine EMF evidence.",
        "priceReference": "$69.99",
        "audioNote": "Recreated EMF tones for comparison."
    },
    {
        "id": "spirit-box",
        "name": "SB7 Spirit Box",
        "group": "Evidence",
        "evidence": [
            "Audio"
        ],
        "aliases": [
            "SB7",
            "radio",
            "spirit box"
        ],
        "purpose": "Request spoken or nonverbal responses from a ghost.",
        "operation": "Turn on the SB7, speak in English through in-game voice or use Speak-EZ. Try within range of the ghost; room lights can remain on.",
        "limits": "Ordinary static is not evidence. In the same room the Spirit Box takes priority over the Infrasound Receiver. A response requires Audio evidence and sufficient range.",
        "links": [
            "spirit-box"
        ],
        "image": "./assets/equipment/spirit-box.png",
        "results": "Listen for a nonverbal sound, one word or multiple words and compare it with the Audio evidence guide. Dead teammates may also be heard.",
        "priceReference": "$49.99"
    },
    {
        "id": "analog-geiger",
        "name": "Analog Geiger Counter",
        "group": "Evidence",
        "evidence": [
            "Radiation"
        ],
        "aliases": [
            "CPM",
            "needle",
            "geiger"
        ],
        "purpose": "Check for radiation after ghost activity using an analog meter.",
        "operation": "Bring the meter close to objects recently interacted with, such as moved furniture, doors, switches and appliances. Use the built-in light to read the needle.",
        "limits": "The maximum printed scale is not the evidence threshold; do not count a reading merely because the instrument makes a sound.",
        "links": [],
        "image": "./assets/equipment/analog-geiger.png",
        "results": "Read the CPM scale (0–2,000). For Identify, look for above 1,000 CPM; lower readings alone do not confirm Radiation. Recheck qualifying readings for diminishing evidence.",
        "priceReference": "$49.99"
    },
    {
        "id": "digital-geiger",
        "name": "SG-2000 Geiger Counter",
        "group": "Evidence",
        "evidence": [
            "Radiation"
        ],
        "aliases": [
            "SG-2000",
            "digital geiger",
            "CPM"
        ],
        "purpose": "Measure radiation at suspected ghost interaction sites.",
        "operation": "Approach the affected object and read the digital display. Recheck interactions such as touched doors and switched-on electronics.",
        "limits": "The exact detection range is unknown. A sound alone does not confirm Radiation evidence.",
        "links": [],
        "image": "./assets/equipment/digital-geiger.png",
        "results": "For Identify, look for above 1,000 CPM. A lower reading does not guarantee that Radiation will qualify later. Recheck qualifying readings for diminishing evidence.",
        "priceReference": "$79.99"
    },
    {
        "id": "digital-thermo",
        "name": "DPT-1000X Home Digital Thermometer",
        "group": "Evidence",
        "evidence": [
            "Freezing"
        ],
        "aliases": [
            "DPT-1000X",
            "temperature",
            "thermal"
        ],
        "purpose": "Track room temperature, including the lowest temperature recorded.",
        "operation": "Leave the thermometer in a room or stay nearby for several seconds to watch the readings. Read it through a powered CCTV feed if it is visible there.",
        "limits": "The ghost can cool other rooms too, so freezing alone does not prove the favorite room. CCTV monitoring requires power and camera coverage.",
        "links": [],
        "image": "./assets/equipment/digital-thermo.png",
        "results": "A reading below 0°C (32°F) is freezing evidence. Check the minimum reading as well as the current value.",
        "priceReference": "$34.99",
        "audioNote": "No audio available."
    },
    {
        "id": "laser-thermo",
        "name": "GT-13X Laser Thermometer",
        "group": "Evidence",
        "evidence": [
            "Freezing"
        ],
        "aliases": [
            "GT-13X",
            "temperature",
            "thermal"
        ],
        "purpose": "Check immediate temperature changes and locate hot or cold areas.",
        "operation": "Aim the GT-13X where you want a live reading and compare several locations.",
        "limits": "It shows the current reading, not a remote history. Freezing does not necessarily mark the favorite room.",
        "links": [],
        "image": "./assets/equipment/laser-thermo.png",
        "results": "Below 0°C (32°F) qualifies as freezing evidence; compare changes over time and across rooms.",
        "priceReference": "$69.99",
        "audioNote": "No audio available."
    },
    {
        "id": "remote-thermo",
        "name": "R2 Remote Temperature Sensor",
        "group": "Evidence",
        "evidence": [
            "Freezing"
        ],
        "aliases": [
            "R2",
            "remote thermometer",
            "thermal"
        ],
        "purpose": "Monitor temperature in a room without remaining beside the sensor.",
        "operation": "Place the sensor in the room and monitor its readings remotely, including from outside the investigation area.",
        "limits": "Delayed readings are not live measurements. Freezing is not proof of the favorite room.",
        "links": [],
        "image": "./assets/equipment/remote-thermo.png",
        "results": "Below 0°C (32°F) indicates freezing evidence. Strong signal gives updates in about five seconds; very weak signal can take nearly twenty.",
        "priceReference": "$89.99",
        "audioNote": "No audio available."
    },
    {
        "id": "blank-book",
        "name": "Blank Book",
        "group": "Evidence",
        "evidence": [
            "Writing"
        ],
        "aliases": [
            "writing book",
            "page"
        ],
        "purpose": "Give the ghost a place to leave written evidence.",
        "operation": "Place the book where the ghost is active. After an interaction, record the result, then pick up and place the book again to make it available for reuse.",
        "limits": "An unused book does not prove Writing is absent. Record the result before resetting it.",
        "links": [],
        "image": "./assets/equipment/blank-book.png",
        "results": "Hostile or threatening messages qualify as Identify Writing; scribbles and symbols are lower-strength forms used in Cleanse or diminishing observations. Check the Writing guide.",
        "priceReference": "$49.99",
        "audioNote": "No audio available."
    },
    {
        "id": "easel",
        "name": "Drawing Easel",
        "group": "Evidence",
        "evidence": [
            "Writing"
        ],
        "aliases": [
            "easel",
            "drawing",
            "sheets"
        ],
        "purpose": "Provide a drawing surface for Writing evidence.",
        "operation": "Place the easel in an active area. After the ghost uses its pages, record the result and pick up and place it again.",
        "limits": "Carrying it prevents access to the phone and inventory. Four sheets do not guarantee four interactions.",
        "links": [],
        "image": "./assets/equipment/easel.png",
        "results": "Look for drawings, marks or messages on its four sheets. Hostile or threatening messages qualify as Identify Writing; lower-strength forms are not full-strength Identify evidence.",
        "priceReference": "$149.99",
        "audioNote": "No audio available."
    },
    {
        "id": "uv-flashlight",
        "name": "UV Flashlight",
        "group": "Evidence",
        "evidence": [
            "UV"
        ],
        "aliases": [
            "ultraviolet",
            "UV light",
            "UV-13X LED Flashlight"
        ],
        "purpose": "Reveal ultraviolet traces left by ghost interactions.",
        "operation": "Shine the UV-13X over recently touched doors, switches, floors beneath moved chairs and other interaction sites.",
        "limits": "Door slams or locks do not leave UV according to the equipment guide. Switching inventory turns the flashlight off. The appearance of traces can vary under UV lighting.",
        "links": [],
        "image": "./assets/equipment/uv-flashlight.png",
        "results": "Look for glowing deposits or handprints; compare the UV evidence guide.",
        "priceReference": "$54.99",
        "audioNote": "No audio available."
    },
    {
        "id": "uv-glowstick",
        "name": "UV Glowstick",
        "group": "Evidence",
        "evidence": [
            "UV"
        ],
        "aliases": [
            "ultraviolet",
            "glow stick"
        ],
        "purpose": "Expose ultraviolet traces with a portable disposable light.",
        "operation": "Crack the glowstick, then use its light near recent ghost interactions.",
        "limits": "It is consumed once cracked and will not return in the equipment box. Door slams or locks are not reliable UV interactions; the appearance of traces can vary under UV lighting.",
        "links": [],
        "image": "./assets/equipment/uv-glowstick.png",
        "results": "Check doors, switches and nearby surfaces for fluorescent residues or prints.",
        "priceReference": "$14.99",
        "audioNote": "Crack and shake sounds are available."
    },
    {
        "id": "infrasound",
        "name": "Infrasound Receiver",
        "group": "Evidence",
        "evidence": [
            "Audio"
        ],
        "aliases": [
            "receiver",
            "recording",
            "sound"
        ],
        "purpose": "Collect Audio evidence passively in the ghost’s favorite room.",
        "operation": "Place the receiver in that room. Check it periodically, then left-click to hear a captured recording.",
        "limits": "It stores one sample at a time, but can collect additional samples after playback. Carrying the receiver blocks phone and inventory access; it cannot capture evidence from other rooms.",
        "links": [],
        "image": "./assets/equipment/infrasound.png",
        "results": "A flashing yellow light and a captured-audio prompt indicate a stored sample.",
        "priceReference": "$149.99",
        "audioNote": "Captured ghost responses are covered in the Audio evidence guide. A receiver-specific indicator recording is not available."
    },
    {
        "id": "loaner",
        "name": "Loaner Package (Evidence Essentials)",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "loan a tool",
            "rental",
            "loaner box"
        ],
        "purpose": "Borrow starter equipment for an investigation without paying up front.",
        "operation": "At HQ, open Shop > Spectral Tech > Loaner Packages and acquire a package for the next contract. It includes a UV Glowstick, EMF-V, DPT-1000X, Blank Book, SB7, Analog Geiger Counter and a bottle of anxiety medication. Use fixed CCTV for orbs.",
        "limits": "The package is temporary and must be acquired again for each contract. It counts as used when removed from the equipment crate.",
        "links": [
            "equipment:uv-glowstick",
            "equipment:emf-v",
            "equipment:digital-thermo",
            "equipment:blank-book",
            "equipment:spirit-box",
            "equipment:analog-geiger",
            "equipment:anxiety-meds",
            "equipment:cctv"
        ],
        "image": "./assets/equipment/loaner.png",
        "results": "The fee is 12% of contract earnings per used package, up to 60% for five packages.",
        "priceReference": "Free",
        "feeReference": "12% per used package",
        "audioNote": "No audio available."
    },
    {
        "id": "storage-container",
        "name": "Small Storage Container",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "inventory",
            "storage box"
        ],
        "purpose": "Transport additional gear in fewer trips from the vehicle.",
        "operation": "Pack compatible equipment and carry the container to the investigation area. Drop it using the Drop key before accessing your phone or inventory.",
        "limits": "Carrying the container blocks the phone and inventory; it does not detect evidence.",
        "links": [],
        "image": "./assets/equipment/storage-container.png",
        "results": "Use it to stage equipment near the investigation without occupying all four ordinary inventory slots.",
        "priceReference": "$99.99",
        "audioNote": "No audio available."
    },
    {
        "id": "tripod",
        "name": "Large Tripod",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "camera stand",
            "quarter inch"
        ],
        "purpose": "Hold a wireless camera steady and reduce unwanted movement.",
        "operation": "Place the tripod with F, using the direction arrow to aim the camera; mount one Wireless Camcorder.",
        "limits": "Holding the tripod blocks phone and inventory access. Drop it before using them; the tripod itself does not detect evidence.",
        "links": [
            "equipment:wireless-camera"
        ],
        "image": "./assets/equipment/tripod.png",
        "results": "Check the camera feed after placement and use infrared for ghost orbs.",
        "priceReference": "$49.99",
        "audioNote": "No audio available."
    },
    {
        "id": "cross",
        "name": "Sanctified Cross",
        "group": "Protection",
        "evidence": [],
        "aliases": [
            "crucifix",
            "anxiety"
        ],
        "purpose": "Help confirm the ghost’s favorite room and slow anxiety gain.",
        "operation": "Carry or stay near an unflipped cross. Place it in a suspected favorite room and watch for a ghost flipping it.",
        "limits": "Does not protect against hunts. Desecrating it in the favorite room can deliberately provoke a hunt.",
        "links": [],
        "image": "./assets/equipment/cross.png",
        "results": "A flipped cross can fulfill an optional contract objective and is a useful room clue.",
        "priceReference": "$49.99",
        "audioNote": "No audio available."
    },
    {
        "id": "artifact-locator",
        "name": "Ethereal Artifact Locator",
        "group": "Cleanse",
        "evidence": [],
        "aliases": [
            "EAL",
            "E.A.L.",
            "buzz stick",
            "relic"
        ],
        "purpose": "Locate character relics during Cleanse investigations.",
        "operation": "Move through the investigation area with the locator and watch its light as you approach suspected relics.",
        "limits": "Cleanse only; exact detection range remains unknown.",
        "links": [
            "cleansing",
            "characters"
        ],
        "image": "./assets/equipment/artifact-locator.png",
        "results": "A brighter signal indicates closer proximity to an artifact; use the associated Cleanse guides."
    },
    {
        "id": "holy-water",
        "name": "Holy Water Sprayer",
        "group": "Protection",
        "evidence": [],
        "aliases": [
            "holy water",
            "mist",
            "hunt"
        ],
        "purpose": "Disorient an approaching ghost to gain time during a hunt.",
        "operation": "Hold the sprayer, face the ghost at close enough range and right-click.",
        "limits": "Both charges spent means the item is consumed. A successful spray disorients most ghosts for 3 or 5 seconds, Hupia for 0 seconds, and Puca for a variable duration. Demon/Wisp prevent another hunt for 120 seconds; Tariaksuq for 90 seconds. Wraith slows for the rest of the hunt; Ataphoi gains LOS speed in later hunts. These effects are separate from ordinary cooldown.",
        "links": [
            "mechanics"
        ],
        "image": "./assets/equipment/holy-water.png",
        "results": "The mist can disrupt the ghost; the sprayer has two uses. One used charge refills at HQ.",
        "priceReference": "$49.99"
    },
    {
        "id": "obsidian",
        "name": "Obsidian Shield",
        "group": "Protection",
        "evidence": [],
        "aliases": [
            "protection candle",
            "black candle"
        ],
        "purpose": "Create a small area of invisibility during ordinary hunts.",
        "operation": "Place the shield on the ground, check the displayed area, then light it with the lighter using left-click. Hover over the shield itself to confirm the target.",
        "limits": "It does not protect during desecrated hunts. Avoid elevated or uneven surfaces; it cannot be picked up or extinguished while lit. Not guaranteed protection outside its conditions.",
        "links": [],
        "image": "./assets/equipment/obsidian.png",
        "results": "Reported protection lasts 90 seconds within roughly 2 m.",
        "priceReference": "$89.99",
        "audioNote": "No audio available."
    },
    {
        "id": "flx",
        "name": "FLX-POD",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "FLX Pod",
            "activity"
        ],
        "purpose": "Track nearby ghost movement and observe FLX-POD behavior.",
        "operation": "Place and power the pod in an area of activity. Watch the five lights and listen for the interaction cue.",
        "limits": "Powered pods cause misleading EMF readings and increase sanity drain by 30% within range. Use the EMF guide to distinguish genuine readings; the pod does not supply identifying evidence alone.",
        "links": [
            "behaviors"
        ],
        "image": "./assets/equipment/flx.png",
        "results": "More lit indicators signal a closer ghost. A full interaction is reported when all five lights flash, a jingle plays and the pod shuts off; nearby activity may then increase.",
        "priceReference": "$49.99"
    },
    {
        "id": "wireless-camera",
        "name": "Wireless Camcorder",
        "group": "Evidence",
        "evidence": [
            "Ghost Orb"
        ],
        "aliases": [
            "wireless cam",
            "camera",
            "IR",
            "orb"
        ],
        "purpose": "Monitor areas outside fixed CCTV coverage and look for ghost orbs.",
        "operation": "Left-click to power the camcorder on. Place it with F or mount it on a Large Tripod; rotate it by hand. View the feed in Phantom Detect or CCTV.",
        "limits": "Orbs are only visible in infrared. The camera cannot zoom and must be rotated manually.",
        "links": [
            "equipment:tripod",
            "equipment:cctv"
        ],
        "image": "./assets/equipment/wireless-camera.png",
        "results": "Use infrared mode to see orbs; normal color mode has a flashlight.",
        "priceReference": "$79.99",
        "audioNote": "Camcorder switch recording is available."
    },
    {
        "id": "cctv",
        "name": "CCTV Camera System",
        "group": "Evidence",
        "evidence": [
            "Ghost Orb"
        ],
        "aliases": [
            "CCTV",
            "closed circuit television",
            "fixed cameras"
        ],
        "links": [
            "equipment:wireless-camera"
        ],
        "purpose": "Use fixed cameras to monitor the site and look for ghost orbs.",
        "operation": "With the breaker on, open the camera computer in the tent or vehicle. Select a feed, adjust its angle or zoom and use infrared mode.",
        "results": "Look for ghost orbs in infrared and use the feeds to monitor activity.",
        "limits": "Fixed camera coverage varies by map. The breaker must be on. Normal color mode does not show orbs.",
        "audioNote": "No audio available."
    },
    {
        "id": "affixer",
        "name": "Affixer",
        "group": "Cleanse",
        "evidence": [],
        "aliases": [
            "affixer matrix",
            "scan",
            "add",
            "remove"
        ],
        "purpose": "Record Cleanse characteristics and scan using the game device.",
        "operation": "Use the Affixer commands and scan-status guide. Record the highest observed characteristic for each type.",
        "limits": "Required characteristics depend on the contract. Exact battery cost and scan range are unknown.",
        "links": [
            "cleansing",
            "evidence"
        ],
        "results": "Follow the scan-status and characteristic guide rather than guessing a required value.",
        "audioNote": "No audio available."
    },
    {
        "id": "anxiety-meds",
        "name": "PhantomCalm XR Anxiety Medication",
        "group": "Protection",
        "evidence": [],
        "aliases": [
            "Anxiety Medication",
            "PhantomCalm",
            "pills"
        ],
        "purpose": "Reduce accumulated anxiety and help manage hunt risk.",
        "operation": "Take a pill when anxiety or heart rate rises; discard the empty bottle when finished.",
        "limits": "Absolute restoration depends on difficulty and settings. The Hanged Man effect that caps sanity at 25% prevents this reduction. Consumable; empty bottles still occupy inventory.",
        "links": [
            "mechanics"
        ],
        "image": "./assets/equipment/anxiety-meds.png",
        "results": "Relative effectiveness: pills 1–3 are 100%, fourth 75%, fifth 50%, sixth and later 25%.",
        "priceReference": "$49.99",
        "audioNote": "Bottle opening and pill sounds are available."
    },
    {
        "id": "headlamp",
        "name": "LED Headlamp",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "head gear",
            "head light",
            "headlamp"
        ],
        "purpose": "Light the investigation area without occupying a hand slot.",
        "operation": "Equip it in the head slot and use the Toggle control to switch it on or off.",
        "limits": "It must be switched off manually; it is not an evidence detector.",
        "links": [],
        "image": "./assets/equipment/headlamp.png",
        "results": "Provides light while you handle other equipment.",
        "priceReference": "$29.99",
        "audioNote": "No audio available."
    },
    {
        "id": "generic-flashlight",
        "name": "Generic Flashlight",
        "group": "Support",
        "evidence": [],
        "aliases": [
                "standard flashlight",
                "torch"
        ],
        "links": [
                "equipment:headlamp"
        ],
        "purpose": "Provide ordinary visible light while exploring.",
        "operation": "Equip the flashlight in one inventory slot and switch it on when needed.",
        "results": "Use light for navigation and observations involving light-sensitive ghost speeds.",
        "limits": "Switching inventory items turns it off automatically. It is not a UV evidence light.",
        "priceReference": "$9.99",
        "audioNote": "Flashlight switch off.",
        "image": "./assets/equipment/generic-flashlight.png"
},
    {
        "id": "lighter",
        "name": "Lighter",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "ignition",
            "flame"
        ],
        "purpose": "Ignite candles and Obsidian Shields.",
        "operation": "Activate the lighter and use it on the target candle or shield.",
        "limits": "The lighter does not run out of fuel. The item being lit may be consumed.",
        "links": [
            "equipment:candle",
            "equipment:obsidian"
        ],
        "image": "./assets/equipment/lighter.png",
        "results": "A lit candle can help observe behavior; a lit shield provides conditional hunt protection.",
        "priceReference": "$9.99"
    },
    {
        "id": "motion-sensor",
        "name": "Sentinel M4 Motion Sensor",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "M4 Motion Sensor",
            "motion detector",
            "Phantom Detect"
        ],
        "purpose": "Monitor movement around a placed sensor.",
        "operation": "Place and power the Sentinel M4 in the desired area. Watch its live detections in Phantom Detect.",
        "limits": "Investigators also trigger it. Detections are not enough to identify a ghost species.",
        "links": [
            "equipment:tripwire-sensor"
        ],
        "image": "./assets/equipment/motion-sensor.png",
        "results": "Detection coverage is 15 ft; the sensor counts movement within range.",
        "priceReference": "$74.99"
    },
    {
        "id": "tripwire-sensor",
        "name": "LT-7P Trip Wire Sensor",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "Tacticool LT-7P",
            "laser tripwire",
            "Phantom Detect"
        ],
        "purpose": "Monitor movement crossing a laser line.",
        "operation": "Place and power the LT-7P across a path. Watch the device or its Phantom Detect feed.",
        "limits": "Investigators and thrown objects can trigger it. Wraiths reportedly do not trigger the line below knee height; use other evidence as well.",
        "links": [
            "equipment:motion-sensor"
        ],
        "image": "./assets/equipment/tripwire-sensor.png",
        "results": "The 7 ft line triggers immediately on movement and illuminates the area for two seconds.",
        "priceReference": "$49.99"
    },
    {
        "id": "candle",
        "name": "Old Candle",
        "group": "Support",
        "evidence": [],
        "aliases": [
            "candle",
            "candlestick",
            "flame"
        ],
        "purpose": "Observe ghost behavior around a flame.",
        "operation": "Place an Old Candle and light it with a lighter. Watch for the flame being put out.",
        "limits": "A flame going out is not by itself sufficient for identification. Lit candles are consumable; map candles cannot be taken back to HQ.",
        "links": [
            "equipment:lighter",
            "mechanics"
        ],
        "image": "./assets/equipment/candle.png",
        "results": "Compare flame interactions with the behavior guide. Some maps contain candles already available to use.",
        "priceReference": "$14.99",
        "audioNote": "No audio available."
    }
];
    const groups = Object.freeze(["Evidence", "Protection", "Cleanse", "Support"]);
    const freeze = record => {
        for (const value of Object.values(record)) {
            if (value && typeof value === "object") Object.freeze(value);
        }
        return Object.freeze(record);
    };
    const items = Object.freeze(records.map(freeze));
    const normalize = value => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const matches = (record, query = "", group = "", evidence = "") => {
        if (group && record.group !== group) return false;
        if (evidence && !record.evidence.includes(evidence)) return false;
        const text = normalize([record.name, record.group, ...record.aliases, ...record.evidence,
            record.purpose, record.operation, record.limits].join(" "));
        return normalize(query).split(" ").every(term => text.includes(term));
    };
    window.veilwatchEquipment = Object.freeze({
        records: items, groups, matches,
        get: id => items.find(record => record.id === id) || null,
        forEvidence: name => items.filter(record => record.evidence.includes(name))
    });
})();
