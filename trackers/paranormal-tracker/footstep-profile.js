(() => {
    "use strict";
    const percentages = Object.freeze([50, 100, 150, 200, 250, 300]);
    const surfaces = Object.freeze(["Carpet", "Concrete", "Grass", "Gravel", "Metal", "Wood"]);
    const classes = Object.freeze({base: Object.freeze(["Slow", "Medium", "Fast"]), los: Object.freeze(["Very Slow", "Slow", "Medium", "Fast"])});
    const validBpm = bpm => Number.isFinite(bpm) && bpm >= 30 && bpm <= 300;
    const profileKey = "tos-all-in-one:footstep-profile";
    const defaultProfile = () => ({version:1, surface:"Wood", percentage:100, mode:"base", volume:25, loop:false, duration:10, refs:{}});
    const allowedRefKeys = new Set(surfaces.flatMap(surface => Object.entries(classes).flatMap(([mode,names]) => names.map(name => `${surface}:${mode}:${name}`))));
    function parseProfile(raw) {
        if (raw === null) return defaultProfile();
        if (typeof raw !== "string" || raw.length > 8192) return null;
        try {
            const p=JSON.parse(raw);
            if (!p || p.version!==1 || !surfaces.includes(p.surface) || !percentages.includes(p.percentage) || !Object.hasOwn(classes,p.mode) || !Number.isInteger(p.volume) || p.volume<0 || p.volume>100 || typeof p.loop!=="boolean" || !p.refs || typeof p.refs!=="object" || Array.isArray(p.refs)) return null;
            if (p.duration !== undefined && ![0,5,10].includes(p.duration)) return null;
            if (Object.entries(p.refs).some(([k,v])=>!allowedRefKeys.has(k)||!validBpm(v))) return null;
            return {version:1,surface:p.surface,percentage:p.percentage,mode:p.mode,volume:p.volume,loop:p.loop,duration:p.duration ?? 10,refs:Object.fromEntries(Object.entries(p.refs).sort(([a],[b])=>a.localeCompare(b)))};
        } catch { return null; }
    }
    function profileStore(storage) {
        let expected, readable=false;
        return {
            load() {
                try { expected=storage.getItem(profileKey); readable=true; const profile=parseProfile(expected); if(!profile)readable=false; return {profile,ok:readable}; }
                catch { readable=false;return {profile:null,ok:false}; }
            },
            isCurrent() {
                try { return readable && storage.getItem(profileKey) === expected; }
                catch { return false; }
            },
            save(profile) {
                const raw=JSON.stringify(profile);
                if(!parseProfile(raw))return "Invalid comparison settings.";
                if(!readable)return "Saved comparisons unavailable. Export your current comparisons before reloading.";
                try {
                    if(storage.getItem(profileKey)!==expected){readable=false;return "Comparisons changed in another tab. Export your current comparisons, then reload saved comparisons.";}
                    if(raw!==expected)storage.setItem(profileKey,raw);
                    if(storage.getItem(profileKey)!==raw){readable=false;return "Could not verify saved comparisons. Export them before reloading.";}
                    expected=raw;return "Comparisons saved on this device.";
                } catch { return "Could not save comparisons. Export them to keep a copy."; }
            }
        };
    }
    window.veilwatchFootstepProfile = Object.freeze({profileKey, percentages, surfaces, classes, validBpm, defaultProfile, parseProfile, profileStore});
})();
