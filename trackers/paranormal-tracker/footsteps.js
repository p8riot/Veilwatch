(() => {
    "use strict";
    // App-ready footstep clips with optional exact-match WAV imports.
    const samples = [
    {
        "name": "Footstep_Carpet_Walking_1_01.wav",
        "sha256": "5962c5b587293d1846b1d443fce1dcc9680bd77ad108c47e612d13654525e250",
        "surface": "Carpet",
        "layer": "step"
    },
    {
        "name": "Footstep_Concrete_Walking_2_02.wav",
        "sha256": "f5c2b2831b4a2b19e4e724b57242045b8d2f3f591d86a6a49b90f66890a7a3b6",
        "surface": "Concrete",
        "layer": "step"
    },
    {
        "name": "Footstep_Grass_01.wav",
        "sha256": "58e239eb36d942f7266ebadca1dd350ced4904096ddae3af29a029842760104e",
        "surface": "Grass",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_01.wav",
        "sha256": "f625a624b785e458605ad7e37cafaecf770ead2fd89cbb2664b1afdcb0a7fa98",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Metal_Walking_3_03.wav",
        "sha256": "4da5956dde0f613378ef8313e3e88c55c7b8fa34b861053ff6eddb424c17f0f1",
        "surface": "Metal",
        "layer": "step"
    },
    {
        "name": "Footstep_Wood_01.wav",
        "sha256": "58a18280bbc96597f7862a7ddb7e3960d7ca75e25f8e78a5fd6892489ccfbff3",
        "surface": "Wood",
        "layer": "step"
    },
    {
        "name": "Footstep_Wood_Creak_01.wav",
        "sha256": "f64bbdeb7277f3f3cb06a67b1ae850a5ab87277db19a9fb9059e07fb11dbec5b",
        "surface": "Wood",
        "layer": "creak"
    },
    {
        "name": "Footstep_Carpet_Walking_1_07.wav",
        "sha256": "dab3ebf5846388064a792d0ef6ed24e225e66bf0568997b3e6ba10e63983d27e",
        "surface": "Carpet",
        "layer": "step"
    },
    {
        "name": "Footstep_Carpet_Walking_1_06.wav",
        "sha256": "f8cc6a766790afdc5723bce9bae62da995191a0332385a81b9d6e8d7d1409e2c",
        "surface": "Carpet",
        "layer": "step"
    },
    {
        "name": "Footstep_Carpet_Walking_1_05.wav",
        "sha256": "ea58b279a4b8f2a9343baba788196d1a95fdd2d5b650d15566e1d1728c22bcba",
        "surface": "Carpet",
        "layer": "step"
    },
    {
        "name": "Footstep_Carpet_Walking_1_04.wav",
        "sha256": "363780a302920f829cb09b12bbed05a99d111450e4636e72fb1a4e94d5fa6ec5",
        "surface": "Carpet",
        "layer": "step"
    },
    {
        "name": "Footstep_Carpet_Walking_1_03.wav",
        "sha256": "e86494e119365855dad89b9ebc6e0f6b2ddee600758aa9ad5428b559f9a7881c",
        "surface": "Carpet",
        "layer": "step"
    },
    {
        "name": "Footstep_Carpet_Walking_1_02.wav",
        "sha256": "f3d306322855bf81dd39fdf7549562a2888fbf35f93b15d1c881cf76c1569bb4",
        "surface": "Carpet",
        "layer": "step"
    },
    {
        "name": "Footstep_Concrete_Walking_2_06.wav",
        "sha256": "d3e3da346c39c99411a0159be5885ea4cb7837cc992a92efbcbfaf190bdb79f7",
        "surface": "Concrete",
        "layer": "step"
    },
    {
        "name": "Footstep_Concrete_Walking_2_05.wav",
        "sha256": "1d14379c88621b7e7d4841f633f11f4f80014edbdd5f7938f7cf12ecdbac230e",
        "surface": "Concrete",
        "layer": "step"
    },
    {
        "name": "Footstep_Concrete_Walking_2_04.wav",
        "sha256": "a155f57e51f0b45659cbc15e2a3cf4720257267a58c8be45ee1231ca67966007",
        "surface": "Concrete",
        "layer": "step"
    },
    {
        "name": "Footstep_Concrete_Walking_2_03.wav",
        "sha256": "f3e523cd93963e39e013e81159925ee7a9e32f3213db9b208b954c9ebb71ee68",
        "surface": "Concrete",
        "layer": "step"
    },
    {
        "name": "Footstep_Grass_02.wav",
        "sha256": "cdf68e1e18c1fc1c8fe3b9633d16e895080f2520912b4eae48311d596180438e",
        "surface": "Grass",
        "layer": "step"
    },
    {
        "name": "Footstep_Grass_03.wav",
        "sha256": "3b3c2776520d21028465bdcc31dd4e1a3c061c59343cd4cbe5463909466bf7d6",
        "surface": "Grass",
        "layer": "step"
    },
    {
        "name": "Footstep_Grass_04.wav",
        "sha256": "33f18bacd9c9a1c22d06f9fa882daf4c9417acf40e891899f50c38dbfd0e91e5",
        "surface": "Grass",
        "layer": "step"
    },
    {
        "name": "Footstep_Grass_05.wav",
        "sha256": "9641902cc918c255b256a0b78e5034986980a6cb0eb6bd77e2b9ac2bfb7feb4a",
        "surface": "Grass",
        "layer": "step"
    },
    {
        "name": "Footstep_Grass_06.wav",
        "sha256": "37379dd9413387a68554ec046e39585db960ac9919b46c1624e64ab1f48371b3",
        "surface": "Grass",
        "layer": "step"
    },
    {
        "name": "Footstep_Metal_Walking_3_04.wav",
        "sha256": "64271195779ed8eabe3c805929b61dde00d4460d305d2e81770ac842975255da",
        "surface": "Metal",
        "layer": "step"
    },
    {
        "name": "Footstep_Metal_Walking_3_05.wav",
        "sha256": "946e98c50c729115605eb57d071ce62c90410df7719321293098f3daddddd586",
        "surface": "Metal",
        "layer": "step"
    },
    {
        "name": "Footstep_Metal_Walking_3_06.wav",
        "sha256": "858eb87f2e0f8ee189bde58fb3269d0ff4cc37bffc8df278fff8817c57a7d926",
        "surface": "Metal",
        "layer": "step"
    },
    {
        "name": "Footstep_Metal_Walking_3_07.wav",
        "sha256": "a4d9ce6520e6a94467f35e9f9e25ab4e37f05263fc01ae32ce22e2979f916653",
        "surface": "Metal",
        "layer": "step"
    },
    {
        "name": "Footstep_Metal_Walking_3_08.wav",
        "sha256": "237363b1e9c6436f5b2ab035766f2471f639940e4de6a9c508d7a0181406e259",
        "surface": "Metal",
        "layer": "step"
    },
    {
        "name": "Footstep_Metal_Walking_3_09.wav",
        "sha256": "3ab825fe21e8465fe4c8e042b127e5de84a7634ceb542df412e3e989b1c61ed4",
        "surface": "Metal",
        "layer": "step"
    },
    {
        "name": "Footstep_Metal_Walking_3_10.wav",
        "sha256": "f0a8c16ceeba0443495475348700b78c659bdb8a84faf934e04afc74a46728f6",
        "surface": "Metal",
        "layer": "step"
    },
    {
        "name": "Footstep_Wood_02.wav",
        "sha256": "5c4a870d0dd7d579a0d7c561ef5064e2945891bacae613e0dfd0e3db3a82b703",
        "surface": "Wood",
        "layer": "step"
    },
    {
        "name": "Footstep_Wood_03.wav",
        "sha256": "6dc7672ffd437ab47d79b5aadaadce693ebaa6979d29395938c26da09cf63ce9",
        "surface": "Wood",
        "layer": "step"
    },
    {
        "name": "Footstep_Wood_04.wav",
        "sha256": "1fd1a01a94acdf4765b33a793bba94270bd6180de6b2b470af1a3ea0471b6e64",
        "surface": "Wood",
        "layer": "step"
    },
    {
        "name": "Footstep_Wood_05.wav",
        "sha256": "40e4e86b5097c19b425fb47ae9bd7cdac8dee24d59cc930d56efee06150d3d59",
        "surface": "Wood",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_03.wav",
        "sha256": "6c8edf6ae485ed54b3e8180447888e081c7fe5de763de1dec85f9410a9c4d943",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_05.wav",
        "sha256": "ce067ba1abc775ed59d0cdfc650629beb0a3dc30530ec84534e0ea86284cdf15",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_07.wav",
        "sha256": "ef63a71d1534271864a1ed486311fa1d6507b21aad4d2f03c7ae8366176609bc",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_09.wav",
        "sha256": "2f782f2822fbb53e6cf9a669dc90a1943ade3725f7aa67a9676948f0025f7072",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_10.wav",
        "sha256": "f76dadcf47ae43bdee5c8656c7b1bc86fb89fcff3514c5ccd1046de717c8ad9d",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_02.wav",
        "sha256": "5c3941a1210871a5e629deb280911532bfe9980916145793935ffc8b843a6c1f",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_04.wav",
        "sha256": "531ea6e3102493087dd671e43199d42ac5f011e61e6c482f3f983f1cf0b38838",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_06.wav",
        "sha256": "29e29d9760f97a14e034606c1a21e826a064fb1ca3eab64868956300313709eb",
        "surface": "Gravel",
        "layer": "step"
    },
    {
        "name": "Footstep_Gravel_Walking_2_08.wav",
        "sha256": "40f4c85aadaf9794c4ea010648202dbcfb7bb146196a5d61907c7a8c4182f263",
        "surface": "Gravel",
        "layer": "step"
    }
];
    const bundled = Object.freeze({
    "5962c5b587293d1846b1d443fce1dcc9680bd77ad108c47e612d13654525e250": "footstep-clips/carpet-step.mp3",
    "f5c2b2831b4a2b19e4e724b57242045b8d2f3f591d86a6a49b90f66890a7a3b6": "footstep-clips/concrete-step.mp3",
    "58e239eb36d942f7266ebadca1dd350ced4904096ddae3af29a029842760104e": "footstep-clips/grass-step.mp3",
    "f625a624b785e458605ad7e37cafaecf770ead2fd89cbb2664b1afdcb0a7fa98": "footstep-clips/gravel-step.mp3",
    "4da5956dde0f613378ef8313e3e88c55c7b8fa34b861053ff6eddb424c17f0f1": "footstep-clips/metal-step.mp3",
    "58a18280bbc96597f7862a7ddb7e3960d7ca75e25f8e78a5fd6892489ccfbff3": "footstep-clips/wood-step.mp3",
    "dab3ebf5846388064a792d0ef6ed24e225e66bf0568997b3e6ba10e63983d27e": "footstep-clips/carpet-variation-01.mp3",
    "f8cc6a766790afdc5723bce9bae62da995191a0332385a81b9d6e8d7d1409e2c": "footstep-clips/carpet-variation-02.mp3",
    "ea58b279a4b8f2a9343baba788196d1a95fdd2d5b650d15566e1d1728c22bcba": "footstep-clips/carpet-variation-03.mp3",
    "363780a302920f829cb09b12bbed05a99d111450e4636e72fb1a4e94d5fa6ec5": "footstep-clips/carpet-variation-04.mp3",
    "e86494e119365855dad89b9ebc6e0f6b2ddee600758aa9ad5428b559f9a7881c": "footstep-clips/carpet-variation-05.mp3",
    "f3d306322855bf81dd39fdf7549562a2888fbf35f93b15d1c881cf76c1569bb4": "footstep-clips/carpet-variation-06.mp3",
    "d3e3da346c39c99411a0159be5885ea4cb7837cc992a92efbcbfaf190bdb79f7": "footstep-clips/concrete-variation-07.mp3",
    "1d14379c88621b7e7d4841f633f11f4f80014edbdd5f7938f7cf12ecdbac230e": "footstep-clips/concrete-variation-08.mp3",
    "a155f57e51f0b45659cbc15e2a3cf4720257267a58c8be45ee1231ca67966007": "footstep-clips/concrete-variation-09.mp3",
    "f3e523cd93963e39e013e81159925ee7a9e32f3213db9b208b954c9ebb71ee68": "footstep-clips/concrete-variation-10.mp3",
    "cdf68e1e18c1fc1c8fe3b9633d16e895080f2520912b4eae48311d596180438e": "footstep-clips/grass-variation-11.mp3",
    "3b3c2776520d21028465bdcc31dd4e1a3c061c59343cd4cbe5463909466bf7d6": "footstep-clips/grass-variation-12.mp3",
    "33f18bacd9c9a1c22d06f9fa882daf4c9417acf40e891899f50c38dbfd0e91e5": "footstep-clips/grass-variation-13.mp3",
    "9641902cc918c255b256a0b78e5034986980a6cb0eb6bd77e2b9ac2bfb7feb4a": "footstep-clips/grass-variation-14.mp3",
    "37379dd9413387a68554ec046e39585db960ac9919b46c1624e64ab1f48371b3": "footstep-clips/grass-variation-15.mp3",
    "64271195779ed8eabe3c805929b61dde00d4460d305d2e81770ac842975255da": "footstep-clips/metal-variation-16.mp3",
    "946e98c50c729115605eb57d071ce62c90410df7719321293098f3daddddd586": "footstep-clips/metal-variation-17.mp3",
    "858eb87f2e0f8ee189bde58fb3269d0ff4cc37bffc8df278fff8817c57a7d926": "footstep-clips/metal-variation-18.mp3",
    "a4d9ce6520e6a94467f35e9f9e25ab4e37f05263fc01ae32ce22e2979f916653": "footstep-clips/metal-variation-19.mp3",
    "237363b1e9c6436f5b2ab035766f2471f639940e4de6a9c508d7a0181406e259": "footstep-clips/metal-variation-20.mp3",
    "3ab825fe21e8465fe4c8e042b127e5de84a7634ceb542df412e3e989b1c61ed4": "footstep-clips/metal-variation-21.mp3",
    "f0a8c16ceeba0443495475348700b78c659bdb8a84faf934e04afc74a46728f6": "footstep-clips/metal-variation-22.mp3",
    "5c4a870d0dd7d579a0d7c561ef5064e2945891bacae613e0dfd0e3db3a82b703": "footstep-clips/wood-variation-23.mp3",
    "6dc7672ffd437ab47d79b5aadaadce693ebaa6979d29395938c26da09cf63ce9": "footstep-clips/wood-variation-24.mp3",
    "1fd1a01a94acdf4765b33a793bba94270bd6180de6b2b470af1a3ea0471b6e64": "footstep-clips/wood-variation-25.mp3",
    "40e4e86b5097c19b425fb47ae9bd7cdac8dee24d59cc930d56efee06150d3d59": "footstep-clips/wood-variation-26.mp3",
    "6c8edf6ae485ed54b3e8180447888e081c7fe5de763de1dec85f9410a9c4d943": "footstep-clips/gravel-variation-27.mp3",
    "ce067ba1abc775ed59d0cdfc650629beb0a3dc30530ec84534e0ea86284cdf15": "footstep-clips/gravel-variation-28.mp3",
    "ef63a71d1534271864a1ed486311fa1d6507b21aad4d2f03c7ae8366176609bc": "footstep-clips/gravel-variation-29.mp3",
    "2f782f2822fbb53e6cf9a669dc90a1943ade3725f7aa67a9676948f0025f7072": "footstep-clips/gravel-variation-30.mp3",
    "f76dadcf47ae43bdee5c8656c7b1bc86fb89fcff3514c5ccd1046de717c8ad9d": "footstep-clips/gravel-variation-31.mp3",
    "5c3941a1210871a5e629deb280911532bfe9980916145793935ffc8b843a6c1f": "footstep-clips/gravel-variation-32.mp3",
    "531ea6e3102493087dd671e43199d42ac5f011e61e6c482f3f983f1cf0b38838": "footstep-clips/gravel-variation-33.mp3",
    "29e29d9760f97a14e034606c1a21e826a064fb1ca3eab64868956300313709eb": "footstep-clips/gravel-variation-34.mp3",
    "40f4c85aadaf9794c4ea010648202dbcfb7bb146196a5d61907c7a8c4182f263": "footstep-clips/gravel-variation-35.mp3"
});
    const base = document.currentScript?.src;
    const {profileKey, percentages, surfaces, classes, validBpm, defaultProfile, parseProfile, profileStore} = window.veilwatchFootstepProfile;
    const referenceSpeeds = {base: {Slow: 2.42, Medium: 2.60, Fast: 3.10}, los: {"Very Slow": 2.00, Slow: 2.42, Medium: 2.70, Fast: 3.10}};
    // One shared cadence lookup by movement speed, independent of surface or ghost.
    // Legacy references stay in the v1 profile; conflicting values are never silently chosen.
    function speedFor(mode, name) { return referenceSpeeds[mode]?.[name] ?? null; }
    function referencesAtSpeed(refs, speed) {
        return [...refs].filter(([key, bpm]) => {
            const [surface, mode, name] = key.split(":");
            return surfaces.includes(surface) && speedFor(mode, name) === speed && validBpm(bpm);
        });
    }
    function sharedReference(refs, speed) {
        const values = [...new Set(referencesAtSpeed(refs, speed).map(([, bpm]) => bpm))];
        return {bpm: values.length === 1 ? values[0] : null, conflict: values.length > 1};
    }
    function previewForSpeed(refs, mode, name, percentage) {
        const baseSpeed = speedFor(mode, name);
        if (baseSpeed === null || !percentages.includes(percentage)) return {bpm:null, conflict:false};
        const speed = Number((baseSpeed * percentage / 100).toFixed(6));
        const exact = sharedReference(refs, speed);
        if (exact.conflict || exact.bpm !== null) return {...exact, speed, estimated:false};
        // Proportional practice only: not a measured game conversion. Select a single
        // nearest non-conflicting anchor by effective speed, not by class or floor.
        const anchors = [...new Set(Object.values(referenceSpeeds).flatMap(Object.values))]
            .map(value => ({speed:value, ...sharedReference(refs,value)}))
            .filter(value => value.bpm !== null)
            .sort((a,b) => Math.abs(a.speed-speed)-Math.abs(b.speed-speed) || a.speed-b.speed);
        if (!anchors.length) return {bpm:null, conflict:false, speed};
        const anchor=anchors[0], bpm=anchor.bpm*speed/anchor.speed;
        return {bpm:bpm>=15 && bpm<=900 ? bpm : null, conflict:false, speed, estimated:true, anchorSpeed:anchor.speed};
    }
    // Native cm/s for the existing tracker speed categories and conditional speeds.
    const comparisonSpeeds = Object.freeze([200, 235, 242, 260, 270, 310, 500]);
    const comparisonLabels = Object.freeze({
        200: "Very Slow",
        235: "Slow (conditional)",
        242: "Slow",
        260: "Medium (base)",
        270: "Medium (LOS)",
        310: "Fast",
        500: "Burst"
    });
    const practiceStepCm = 100; // Explicit illustrative assumption, NOT game data.
    function readyPreview(refs, cmps, percentage) {
        if (!comparisonSpeeds.includes(cmps) || !percentages.includes(percentage)) return null;
        const effectiveCmps = cmps * percentage / 100;
        const exact = sharedReference(refs, effectiveCmps / 100);
        if (exact.bpm !== null) return {effectiveCmps,bpm:exact.bpm,kind:"personal"};
        const anchors = [...new Set(Object.values(referenceSpeeds).flatMap(Object.values))]
            .map(speed => ({cmps:Math.round(speed*100), ...sharedReference(refs,speed)}))
            .filter(x => x.bpm !== null)
            .sort((a,b) => Math.abs(a.cmps-effectiveCmps)-Math.abs(b.cmps-effectiveCmps) || a.cmps-b.cmps);
        if (!exact.conflict && anchors.length) {
            const bpm = anchors[0].bpm * effectiveCmps / anchors[0].cmps;
            if (bpm >= 15 && bpm <= 900) return {effectiveCmps,bpm,kind:"personal estimate"};
        }
        return {effectiveCmps,bpm:60*effectiveCmps/practiceStepCm,kind:"practice estimate",conflict:exact.conflict};
    }
    function previewDescription(preview) {
        if (preview.kind === "personal") return "Saved personal timing";
        if (preview.kind === "personal estimate") return "Proportional personal estimate; not verified game timing";
        return "Practice estimate (100 cm per step; not verified game timing)" + (preview.conflict ? "; conflicting saved values not used" : "");
    }
    function writeSharedReference(refs, key, speed, bpm, confirmChange) {
        const existing=referencesAtSpeed(refs,speed);
        if (existing.some(([,value])=>value!==bpm) && !confirmChange()) return false;
        for (const [oldKey] of existing) refs.delete(oldKey);
        if (bpm!==null) refs.set(key,bpm);
        return true;
    }
    function adjustedBpm(bpm, percentage) {
        return validBpm(bpm) && percentages.includes(percentage) ? bpm * percentage / 100 : null;
    }
    function median(values) {
        const sorted = [...values].sort((a,b) => a-b), mid = Math.floor(sorted.length/2);
        return sorted.length % 2 ? sorted[mid] : (sorted[mid-1]+sorted[mid])/2;
    }
    function measure(taps) {
        const intervals = taps.slice(1).map((t,i) => t-taps[i]);
        if (!intervals.length) return null;
        const ms = median(intervals);
        return {bpm: 60000/ms, intervals: intervals.length, irregular: Math.max(...intervals)-Math.min(...intervals)>ms*0.2};
    }
    // Independent steady segments are required; no default gameplay cadence is inferred.
    function calibrationSummary(segments) {
        if (!Array.isArray(segments) || segments.length !== 3) return null;
        const measured = segments.map(taps => {
            if (!Array.isArray(taps) || taps.length < 11 || taps.length > 61 || !taps.every(Number.isFinite)) return null;
            if (taps.slice(1).some((t,i) => t-taps[i]<150 || t-taps[i]>3000)) return null;
            const result = measure(taps);
            return result && validBpm(result.bpm) && !result.irregular ? result.bpm : null;
        });
        if (measured.some(bpm => bpm===null)) return null;
        const bpm=median(measured), spread=(Math.max(...measured)-Math.min(...measured))/bpm;
        return {bpm, spread, consistent:spread<=0.10};
    }
    function addTap(taps, now) {
        if (!Number.isFinite(now) || taps.length >= 61) return "Sample full or clock unavailable. Reset or undo.";
        const gap = now-taps[taps.length-1];
        if (taps.length && (gap<150 || gap>3000)) return gap<150 ? "Tap too close; ignored." : "Gap over 3 seconds. Reset for a new sample.";
        taps.push(now); return "Tap recorded.";
    }
    async function verifyFile(file, crypto) {
        if (!file || file.size > 4*1024*1024 || !crypto?.subtle) return null;
        const bytes = await file.arrayBuffer();
        const digest = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), b => b.toString(16).padStart(2,"0")).join("");
        const record = samples.find(s => s.sha256 === digest);
        return record ? {record, bytes} : null;
    }
    // Native sample playback rate stays at 1; only the inter-step interval changes.
    function createPlayer(env, report) {
        let generation = 0, active = null;
        function stop(message = "Stopped.") {
            generation++;
            const run = active; active = null;
            if (run) {
                if (run.timer !== null) env.clearInterval(run.timer);
                for (const voice of run.voices) { try { voice.stop(); } catch {} }
                try { run.gain.gain.value = 0; } catch {}
                try { Promise.resolve(run.context.close()).catch(()=>{}); } catch {}
            }
            report(message);
        }
        async function play(files, bpm, volume, loop, single = false, timingLabel = "personal speed preview", duration = 0) {
            stop();
            if (!files.length || (!single && (!Number.isFinite(bpm) || bpm<15 || bpm>900)) || !Number.isFinite(volume) || volume<0 || volume>1) { report("Choose a surface and enter a valid reference BPM."); return; }
            const Audio = env.AudioContext || env.webkitAudioContext;
            if (!Audio) { report("Web Audio unavailable."); return; }
            const token = generation;
            let context;
            try {
                context = new Audio();
                const gain = context.createGain(); gain.gain.value = volume; gain.connect(context.destination);
                const run = {context,gain,voices:new Set(),timer:null,next:0,index:0,finish:null,tailEnd:0}; active=run;
                report("Loading footsteps…");
                await context.resume();
                if (active !== run || token !== generation) return;
                const buffers = await Promise.all(files.map(async f => {
                    let bytes = f.bytes;
                    if (!bytes) {
                        const response = await env.fetch(new URL(f.path, base));
                        if (!response.ok) throw Error("Footstep unavailable");
                        bytes = await response.arrayBuffer();
                    }
                    if (active !== run || token !== generation) return null;
                    return context.decodeAudioData(bytes.slice(0));
                }));
                if (active !== run || token !== generation) return;
                if (context.state !== "running") throw Error("Audio interrupted");
                run.next = context.currentTime + 0.05;
                const deadline = !single && [5,10].includes(duration) ? run.next + duration : null;
                if (deadline !== null) gain.gain.setValueAtTime?.(0, deadline);
                const tick = () => {
                    if (active !== run || token !== generation) return;
                    try {
                        if (context.state !== "running") { stop("Audio interrupted. Press Play to resume."); return; }
                        const now = context.currentTime;
                        if (deadline !== null && now >= deadline) { stop("Playback complete."); return; }
                        if (run.finish !== null) { if (now >= run.finish) stop("Playback complete."); return; }
                        if (run.next < now) run.next=now+0.025;
                        while (run.next<=now+0.10 && (deadline === null || run.next < deadline)) {
                            const voice=context.createBufferSource(), buffer=buffers[run.index%buffers.length];
                            voice.buffer=buffer; voice.playbackRate.value=1; voice.connect(gain); run.voices.add(voice);
                            voice.onended=()=>{run.voices.delete(voice);voice.disconnect();};
                            voice.start(run.next); run.index++;
                            run.tailEnd=Math.max(run.tailEnd,run.next+buffer.duration);
                            if (single || (!loop && run.index>=8)) { run.finish=run.tailEnd; break; }
                            run.next+=60/bpm;
                        }
                    } catch { stop("Audio interrupted. Press Play to restart."); }
                };
                report(single ? "Playing footstep sample." : `Playing ${timingLabel} at ${bpm.toFixed(1)} BPM.`);
                tick(); if (active===run) run.timer=env.setInterval(tick,25);
            } catch {
                if (token===generation) { const owned=active?.context===context; stop("Could not play footsteps."); if (!owned && context) try { await context.close(); } catch {} }
            }
        }
        return {play,stop};
    }
    // Personal references are independent of the active investigation and never used as deduction rules.
    function compareCadence(taps, references, percentage) {
        if (!Array.isArray(taps) || taps.length<11 || taps.length>61 || !taps.every(Number.isFinite) || taps.slice(1).some((v,i)=>v-taps[i]<150||v-taps[i]>3000)) return [];
        const m=measure(taps);
        if (!m || m.irregular || !Number.isFinite(m.bpm) || m.bpm<=0) return [];
        return references.flatMap(({name,bpm})=>{
            const adjusted=adjustedBpm(bpm,percentage);
            return adjusted===null?[]:[{name,bpm:adjusted,difference:Math.abs(adjusted-m.bpm)/m.bpm*100}];
        }).sort((a,b)=>a.difference-b.difference);
    }
    const state={surface:"Wood",percentage:100,mode:"base",refs:new Map(),loaded:new Map(),taps:[],tapContext:null,segments:new Map(),target:null,volume:25,loop:false,duration:10};
    const $=id=>document.getElementById(id);
    let store;
    try { store=profileStore(window.localStorage); } catch { store=profileStore(null); }
    const currentProfile=()=>({version:1,surface:state.surface,percentage:state.percentage,mode:state.mode,volume:state.volume,loop:state.loop,duration:state.duration,refs:Object.fromEntries([...state.refs].sort(([a],[b])=>a.localeCompare(b)))});
    const profileStatus=message=>{$("footProfileStatus").textContent=message;};
    function saveProfile(){profileStatus(store.save(currentProfile()));}
    function replaceProfile(profile){
        const message=store.save(profile);profileStatus(message);
        if(message!=="Comparisons saved on this device.")return false;
        stop();useProfile(profile);refresh();showMeasure();return true;
    }
    function useProfile(profile){
        state.surface=profile.surface;state.percentage=profile.percentage;state.mode=profile.mode;state.volume=profile.volume;state.loop=profile.loop;state.duration=profile.duration ?? 10;state.refs=new Map(Object.entries(profile.refs));
        state.taps=[];state.tapContext=null;state.segments.clear();state.target=null;
        $("footSurface").value=state.surface;$("footPercent").value=String(state.percentage);$("footMode").value=state.mode;$("footVolume").value=String(state.volume);$("footLoop").checked=state.loop;$("footDuration").value=String(state.duration);
    }
    function loadProfile(){
        const result=store.load();
        if(result.ok){useProfile(result.profile);profileStatus("Personal comparisons ready.");}
        else profileStatus("Saved comparisons unavailable. Existing data has not been changed.");
        return result.ok;
    }
    function refreshComparison(){
        const container=$("footComparison");container.replaceChildren();
        if(state.tapContext!==context())return;
        const measured=measure(state.taps);
        if (!measured || measured.irregular || measured.intervals<10) return;
        const matches=classes[state.mode].map(name=>({name,...previewForSpeed(state.refs,state.mode,name,state.percentage)}))
            .filter(item=>item.bpm!==null).map(item=>({...item,difference:Math.abs(item.bpm-measured.bpm)/measured.bpm*100}))
            .sort((a,b)=>a.difference-b.difference);
        for(const item of matches){const li=document.createElement("li");li.textContent=`${item.name}: ${item.bpm.toFixed(1)} BPM · ${item.difference.toFixed(1)}% difference${item.estimated?" · proportional practice estimate":" · shared personal reference"}`;container.append(li);}
    }
    const report=message=>{if ($("footPlayback")) $("footPlayback").textContent=message;};
    const player=createPlayer(window,report);
    let importGeneration=0;
    const sampleCursor=new Map();
    const stop=()=>player.stop();
    const key=name=>`${state.surface}:${state.mode}:${name}`;
    const context=()=>`${state.surface}:${state.mode}:${state.percentage}:${state.target}`;
    function segmentEligible() {
        const m=measure(state.taps);
        return state.percentage===100 && classes[state.mode].includes(state.target) && state.tapContext===context() && m && m.intervals>=10 && validBpm(m.bpm) && !m.irregular;
    }
    function refreshCalibration() {
        const select=$("footCalibrationClass");
        if(!classes[state.mode].includes(state.target)) state.target=classes[state.mode][0];
        select.replaceChildren();
        for(const name of classes[state.mode]) { const option=document.createElement("option");option.value=name;option.textContent=name;select.append(option); }
        select.value=state.target;
        const segments=state.segments.get(key(state.target))||[], summary=calibrationSummary(segments);
        $("footCapture").disabled=!segmentEligible() || segments.length>=3;
        $("footApply").disabled=state.percentage!==100 || !summary?.consistent;
        $("footClearSegments").disabled=!segments.length;
        let message=`${segments.length} of 3 steady samples for ${state.target} · ${state.surface} · ${state.mode==="los"?"line of sight":"base speed"}.`;
        if(state.percentage!==100) message+=" Use 100% contract speed to collect or apply samples.";
        else if(state.taps.length && state.tapContext!==context()) message+=" Reset taps after changing the comparison settings.";
        if(summary) message+=summary.consistent?` Median ${summary.bpm.toFixed(1)} BPM. Ready to use.`:" Samples differ by more than 10%. Clear samples and try again.";
        $("footCalibrationStatus").textContent=message;
    }
    function selectedSamples() {
        return samples.filter(record => record.surface === state.surface && record.layer === "step")
            .map(record => state.loaded.get(record.sha256) || (bundled[record.sha256] ? {record, path:bundled[record.sha256]} : null)).filter(Boolean);
    }
    function playSpeed(cmps) {
        const preview = readyPreview(state.refs, cmps, state.percentage);
        if (!preview) return;
        player.play(selectedSamples(), preview.bpm, state.volume/100, true, false,
            `${comparisonLabels[cmps]} · ${(preview.effectiveCmps/100).toFixed(2)} m/s ${preview.kind}`, state.duration);
    }
    function refreshReadyComparison() {
        const container = $("footReadySpeeds"); container.replaceChildren();
        for (const cmps of comparisonSpeeds) {
            const preview = readyPreview(state.refs,cmps,state.percentage);
            const row = document.createElement("div"); row.className="foot-ready-row";
            const button = document.createElement("button"); button.type="button";
            button.textContent=`▶ ${comparisonLabels[cmps]} · ${(preview.effectiveCmps/100).toFixed(2)} m/s`;
            button.disabled=!selectedSamples().length;
            button.addEventListener("click",()=>playSpeed(cmps));
            const description = document.createElement("span");
            description.textContent=`${preview.bpm.toFixed(1)} BPM · ${previewDescription(preview)}`;
            if (state.percentage!==100) description.textContent+=` · ${(cmps/100).toFixed(2)} m/s at 100% (label refers to 100% speed)`;
            row.append(button,description); container.append(row);
        }
        const clips = $("footBuiltInClips"); clips.replaceChildren();
        for (const record of samples.filter(record=>record.surface===state.surface && bundled[record.sha256])) {
            const button = document.createElement("button"); button.type="button";
            const number = clips.children.length + 1;
            button.textContent=record.layer==="creak"?"▶ Wood creak":`▶ ${state.surface} step ${number}`;
            button.addEventListener("click",()=>player.play([{record,path:bundled[record.sha256]}],null,state.volume/100,false,true));
            clips.append(button);
        }
    }
    function refresh() {
        refreshReadyComparison();
        const selected=selectedSamples();
        $("footLoaded").textContent=`${selected.length} footstep variations for ${state.surface}.`;
        $("footSample").disabled=!selected.length;
        const container=$("footClasses"); container.replaceChildren();
        for (const name of classes[state.mode]) {
            const row=document.createElement("div"); row.className="foot-row";
            const label=document.createElement("label"), input=document.createElement("input"), button=document.createElement("button"), detail=document.createElement("span");
            label.textContent=`${name}: shared 100% BPM`; input.type="number"; input.min="30"; input.max="300"; input.step="0.1"; input.placeholder="Uncalibrated";
            input.value=sharedReference(state.refs,speedFor(state.mode,name)).bpm??""; label.append(input);
            button.type="button"; button.textContent=`Play ${name}`;
            const sync=()=>{
                const preview=previewForSpeed(state.refs,state.mode,name,state.percentage);
                button.disabled=!selectedSamples().length || preview.bpm===null;
                detail.textContent=preview.conflict ? "Conflicting saved BPMs for this speed. Enter one shared value to resolve." : preview.bpm===null ? "Enter a measured BPM for any speed to enable previews." : `${preview.bpm.toFixed(1)} BPM · ${preview.speed.toFixed(2)} m/s estimate · ${preview.estimated?"proportional practice, not verified game timing":"shared personal reference"}`;
            };
            input.addEventListener("input",()=>{stop();button.disabled=true;});
            input.addEventListener("change",()=>{
                const n=input.valueAsNumber;
                const speed=speedFor(state.mode,name);
                if(!validBpm(n) && !(input.value==="" && !input.validity?.badInput)) {input.value=sharedReference(state.refs,speed).bpm??"";profileStatus("Enter a BPM between 30 and 300.");sync();return;}
                if(!writeSharedReference(state.refs,key(name),speed,validBpm(n)?n:null,()=>window.confirm("Replace or remove saved BPM references for this speed across all surfaces and movement modes?"))) {refresh();return;}
                saveProfile();refresh();
            });
            button.addEventListener("click",()=>{const {bpm}=previewForSpeed(state.refs,state.mode,name,state.percentage); if(bpm!==null) player.play(selectedSamples(),bpm,state.volume/100,state.loop);});
            const speed=document.createElement("span"); speed.textContent=`Existing movement estimate: ${referenceSpeeds[state.mode][name].toFixed(2)} m/s at 100% (not a cadence).`;
            row.append(label,button,detail,speed); container.append(row); sync();
        }
        refreshCalibration();refreshComparison();
    }
    function showMeasure(message="") {
        const m=measure(state.taps); $("footTapStatus").textContent=message || `${state.taps.length} taps.`;
        $("footTapResult").textContent=m ? `${m.bpm.toFixed(1)} BPM · ${state.taps.length} taps · ${m.intervals} intervals${m.intervals<10?" · short sample":""}${m.irregular?" · irregular timing":""}` : "Tap twice to measure.";
        $("footUndo").disabled=$("footReset").disabled=!state.taps.length;
        refreshCalibration();refreshComparison();
    }
    function open(mode="base", section="audio") {
        stop(); const previousMode=state.mode; const nextMode=mode==="los"?"los":"base"; if(nextMode!==state.mode)state.tapContext=null; state.mode=nextMode; $("footMode").value=state.mode; if(nextMode!==previousMode)saveProfile();
        refresh(); showMeasure();
        if (!store.isCurrent()) profileStatus("Saved comparisons changed or are unavailable. Download your current comparisons before reloading saved comparisons.");
        const dialog=$("footDialog"); if (!dialog.open) dialog.showModal();
        if(section==="tap") $("footAdvanced").open=true;
        (section==="tap"?$("footTap"):$("footSurface")).focus();
    }
    function close() { stop(); if ($("footDialog")?.open) $("footDialog").close(); }
    function bind() {
        if (!$("footDialog")) return;
        for (const id of ["footOpen","footBaseShortcut","footLosShortcut","footTapOpen"]) $(id).addEventListener("click",()=>open(id==="footLosShortcut"?"los":id==="footBaseShortcut"?"base":state.mode,id==="footTapOpen"?"tap":"audio"));
        document.addEventListener("click",event=>{
            const button=event.target?.closest?.("[data-foot-speed]");
            if(!button) return;
            const cmps=Number(button.dataset.footSpeed);
            if(!comparisonSpeeds.includes(cmps))return;
            event.preventDefault(); event.stopPropagation();
            open(button.dataset.footMode || state.mode); playSpeed(cmps);
        },true);
        $("footClose").addEventListener("click",close);
        $("footDialog").addEventListener("close",stop); $("footDialog").addEventListener("cancel",stop);
        for (const [id,prop,coerce] of [["footSurface","surface",String],["footPercent","percentage",Number],["footMode","mode",String]]) $(id).addEventListener("change",()=>{stop();const value=coerce($(id).value);if(value!==state[prop])state.tapContext=null;state[prop]=value;saveProfile();refresh();});
        $("footFiles").addEventListener("change",async()=>{
            stop(); const token=++importGeneration; const files=Array.from($("footFiles").files||[]).slice(0,20); $("footFiles").value="";
            let accepted=0,rejected=0;
            for(const file of files){let verified=null;try{verified=await verifyFile(file,window.crypto);}catch{} if(token!==importGeneration)return;if(verified){state.loaded.set(verified.record.sha256,verified);accepted++;}else rejected++;}
            refresh(); report(`Added ${accepted} sample(s); ${rejected} file(s) not recognized.`);
        });
        $("footClear").addEventListener("click",()=>{++importGeneration;stop();state.loaded.clear();refresh();});
        $("footSample").addEventListener("click",()=>{
            const choices=selectedSamples(); if(!choices.length)return;
            const index=sampleCursor.get(state.surface)||0;
            sampleCursor.set(state.surface,(index+1)%choices.length);
            player.play([choices[index%choices.length]],null,state.volume/100,false,true);
        });
        $("footStop").addEventListener("click",stop);
        $("footDuration").addEventListener("change",()=>{stop();const value=Number($("footDuration").value);if([0,5,10].includes(value)){state.duration=value;saveProfile();}});
        $("footVolume").addEventListener("input",()=>{stop();state.volume=Number($("footVolume").value);});
        $("footVolume").addEventListener("change",saveProfile);
        $("footLoop").addEventListener("change",()=>{stop();state.loop=$("footLoop").checked;saveProfile();});
        $("footTap").addEventListener("keydown",e=>{if(e.repeat&&["Enter"," "].includes(e.key))e.preventDefault();});
        $("footTap").addEventListener("click",()=>{
            stop();
            if(!state.taps.length) state.tapContext=context();
            showMeasure(addTap(state.taps,performance.now()));
        });
        $("footUndo").addEventListener("click",()=>{state.taps.pop();showMeasure("Last tap removed.");});
        $("footReset").addEventListener("click",()=>{state.taps.length=0;state.tapContext=null;showMeasure("Reset.");});
        $("footCalibrationClass").addEventListener("change",()=>{const target=$("footCalibrationClass").value;if(target!==state.target)state.tapContext=null;state.target=target;refreshCalibration();refreshComparison();});
        $("footCapture").addEventListener("click",()=>{
            if(!segmentEligible())return;
            const k=key(state.target), segments=state.segments.get(k)||[];
            if(segments.length>=3)return;
            state.segments.set(k,[...segments,[...state.taps]]);
            state.taps.length=0;state.tapContext=null;showMeasure("Sample saved. Start a new segment.");
        });
        $("footClearSegments").addEventListener("click",()=>{state.segments.delete(key(state.target));refreshCalibration();});
        $("footApply").addEventListener("click",()=>{
            const summary=calibrationSummary(state.segments.get(key(state.target)));
            if(state.percentage!==100 || !summary?.consistent)return;
            stop();if(!writeSharedReference(state.refs,key(state.target),speedFor(state.mode,state.target),Number(summary.bpm.toFixed(1)),()=>window.confirm("Replace saved BPM references for this speed across all surfaces and movement modes?")))return;
            saveProfile();refresh();
            showMeasure("Personal comparison applied. Play the matching speed to listen.");
        });
        $("footProfileExport").addEventListener("click",()=>{
            try {const url=URL.createObjectURL(new Blob([JSON.stringify(currentProfile(),null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="Veilwatch-footstep-comparisons.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
            catch {profileStatus("Could not download comparisons.");}
        });
        let importToken=0;
        $("footProfileImport").addEventListener("change",async()=>{
            const token=++importToken,file=$("footProfileImport").files?.[0];$("footProfileImport").value="";
            if(!file||file.size>8192)return profileStatus("Choose a valid comparison backup.");
            let profile;try{profile=parseProfile(await file.text());}catch{} if(token!==importToken)return;
            if(!profile)return profileStatus("Invalid comparison backup. Nothing changed.");
            if(!window.confirm("Replace your current footstep comparisons and playback settings?"))return;
            replaceProfile(profile);
        });
        $("footProfileReload").addEventListener("click",()=>{
            if(!window.confirm("Reload saved comparisons? Unsaved comparisons and taps will be lost."))return;
            ++importToken;stop();if(loadProfile()){refresh();showMeasure();}
        });
        $("footProfileReset").addEventListener("click",()=>{
            if(!window.confirm("Reset all personal footstep comparisons and playback settings?"))return;
            ++importToken;replaceProfile(defaultProfile());
        });
        loadProfile();refresh();showMeasure();
    }
    window.addEventListener("pagehide",close);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
    window.addEventListener("message",event=>{if(event.source===window.parent && event.data?.type==="tos:pause-footsteps" && event.data.tracker==="paranormal-tracker")close();});
    window.veilwatchFootsteps=Object.freeze({stop:close,comparisonSpeeds,readyPreview,speedFor,sharedReference,previewForSpeed,writeSharedReference,adjustedBpm,measure,calibrationSummary,compareCadence,parseProfile,profileStore,defaultProfile,profileKey,addTap,verifyFile,createPlayer,samples,percentages,classes,bundled});
    bind();
})();
