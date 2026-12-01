(() => {
    "use strict";

    // [SPEED-01] Descriptive cadence only. No speed inference or tracker writes.
    const MIN_BPM = 30;
    const MAX_BPM = 300;
    const MAX_TAPS = 61;
    const median = values => {
        const sorted = [...values].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    };
    function summarize(taps) {
        const intervals = taps.slice(1).map((time, i) => time - taps[i]);
        if (!intervals.length) return null;
        const middle = median(intervals);
        return {
            count: intervals.length,
            bpm: 60000 / middle,
            medianMs: middle,
            madMs: median(intervals.map(value => Math.abs(value - middle))),
            minMs: Math.min(...intervals),
            maxMs: Math.max(...intervals),
            irregular: Math.max(...intervals) - Math.min(...intervals) > middle * 0.2
        };
    }
    function addTap(taps, time) {
        if (!Number.isFinite(time)) return { accepted: false, message: "Clock unavailable." };
        if (taps.length >= MAX_TAPS) return { accepted: false, message: "Sample full. Undo or reset before continuing." };
        if (taps.length) {
            const interval = time - taps[taps.length - 1];
            if (interval < 150) return { accepted: false, message: "Tap too close to the previous tap. No interval added." };
            if (interval > 3000) return { accepted: false, message: "Gap longer than 3 seconds. Reset to start a new sample." };
        }
        taps.push(time);
        return { accepted: true, message: "Tap recorded." };
    }
    function validRate(value) {
        return typeof value === "number" && Number.isFinite(value) && value >= MIN_BPM && value <= MAX_BPM;
    }
    function beatAt(mode, index, a, b) {
        return mode === "compare" ? (index % 8 < 4 ? a : b) : mode === "b" ? b : a;
    }

    // [SPEED-02] One audio context and one scheduling stream per playback session.
    // A and B use the same neutral oscillator, not extracted game audio.
    function createPlayer(env, report) {
        let generation = 0;
        let active = null;
        function stop(message = "Stopped.") {
            generation++;
            const run = active;
            active = null;
            if (run) {
                if (run.timer !== null) env.clearInterval(run.timer);
                run.voices.forEach(voice => { try { voice.stop(); } catch {} });
                try { run.master.gain.value = 0; } catch {}
                try { Promise.resolve(run.context.close()).catch(() => {}); } catch {}
            }
            report(message, false);
        }
        async function play({ mode, a, b, volume, loop }) {
            stop();
            const token = generation;
            if (!["a", "b", "compare"].includes(mode) || !validRate(a) || !validRate(b) || !Number.isFinite(volume) || volume < 0 || volume > 1) {
                report("Enter rates from 30 to 300 BPM and a valid volume.", false);
                return;
            }
            const Audio = env.AudioContext || env.webkitAudioContext;
            if (!Audio) { report("Web Audio unavailable. Tap measurement still works.", false); return; }
            let context;
            try {
                context = new Audio();
                const master = context.createGain();
                master.gain.value = volume * 0.16;
                master.connect(context.destination);
                const run = { context, master, voices: new Set(), timer: null, index: 0, next: 0, finish: null };
                active = run;
                report("Starting practice audio…", true);
                await context.resume();
                if (token !== generation || active !== run) return;
                if (context.state !== "running") throw new Error("Audio not running");
                run.next = context.currentTime + 0.05;
                const schedule = () => {
                    if (token !== generation || active !== run) return;
                    try {
                        if (context.state !== "running") { stop("Audio interrupted. Press Play to restart."); return; }
                        const now = context.currentTime;
                        if (run.finish !== null) {
                            if (now >= run.finish) stop("Practice sequence complete.");
                            return;
                        }
                        // Skip overdue beats rather than burst-playing after throttling.
                        if (run.next < now) run.next = now + 0.025;
                        while (run.next <= now + 0.10) {
                            const oscillator = context.createOscillator();
                            const envelope = context.createGain();
                            oscillator.type = "sine";
                            oscillator.frequency.value = 700;
                            oscillator.connect(envelope);
                            envelope.connect(master);
                            envelope.gain.setValueAtTime(0, run.next);
                            envelope.gain.linearRampToValueAtTime(1, run.next + 0.004);
                            envelope.gain.exponentialRampToValueAtTime(0.001, run.next + 0.035);
                            run.voices.add(oscillator);
                            oscillator.onended = () => { run.voices.delete(oscillator); oscillator.disconnect(); envelope.disconnect(); };
                            oscillator.start(run.next);
                            oscillator.stop(run.next + 0.04);
                            const interval = 60 / beatAt(mode, run.index, a, b);
                            run.index++;
                            run.next += interval;
                            if (!loop && run.index >= 8) { run.finish = run.next; break; }
                        }
                    } catch { stop("Audio interrupted. Press Play to restart."); }
                };
                report(mode === "compare" ? "Playing four A beats, then four B beats." : `Playing rhythm ${mode.toUpperCase()}.`, true);
                schedule();
                if (active === run) run.timer = env.setInterval(schedule, 25);
            } catch {
                if (token === generation) {
                    const owned = active?.context === context;
                    stop("Could not start audio. Tap measurement still works.");
                    if (!owned && context && context.state !== "closed") { try { await context.close(); } catch {} }
                } else if (context && context.state !== "closed") { try { await context.close(); } catch {} }
            }
        }
        function setVolume(value) {
            if (active && Number.isFinite(value) && value >= 0 && value <= 1) active.master.gain.value = value * 0.16;
        }
        return { play, stop, setVolume };
    }

    // [SPEED-03] Field Tools view and ephemeral practice state.
    const state = { taps: [], a: 100, b: 130, volume: 25, loop: false, muted: false };
    const $ = id => document.getElementById(id);
    const report = (message, playing) => {
        if ($("speedPlaybackStatus")) $("speedPlaybackStatus").textContent = message;
        if ($("speedStop")) $("speedStop").disabled = !playing;
    };
    const player = createPlayer(window, report);
    function stop() { player.stop(); }
    function render(knowledge) {
        const config = knowledge?.paranormalTrackerStats?.speedConfig;
        const rows = mode => Object.entries(config?.[mode] || {}).map(([label, data]) =>
            `<tr><th scope="row">${label}</th><td>${(data.cmps / 100).toFixed(2)} m/s</td></tr>`).join("");
        return `<article class="field-tool-card speed-guide" id="speedGuide" aria-labelledby="speedGuideTitle">
            <h2 id="speedGuideTitle">Ghost Speed Audio Guide</h2>
            <p><strong>Practice rhythms only.</strong> These neutral clicks are not game footsteps. Tap cadence does not establish movement speed or eliminate ghosts.</p>
            <div class="speed-guide-grid">
                <section aria-labelledby="speedTapHeading">
                    <h3 id="speedTapHeading">Measure cadence</h3>
                    <p>Tap once per audible step, using the same hand or key. Aim for at least 10 steady intervals; avoid overlapping sounds and hunt transitions.</p>
                    <button class="primary-button speed-tap" id="speedTap" type="button">Tap a step</button>
                    <div class="speed-actions"><button class="secondary-button" id="speedUndo" type="button">Undo tap</button><button class="secondary-button" id="speedReset" type="button">Reset taps</button></div>
                    <p id="speedTapStatus" role="status" aria-live="polite"></p>
                    <output id="speedTapResult" class="speed-result" aria-live="polite"></output>
                    <p class="speed-small">Consistency measures how much your tap intervals vary. Short or irregular samples may be unreliable.</p>
                </section>
                <section aria-labelledby="speedPracticeHeading">
                    <h3 id="speedPracticeHeading">Compare practice rhythms</h3>
                    <p>Choose independent rates. These rhythms are not ghost speed presets.</p>
                    <div class="speed-rates"><label for="speedRateA">Rhythm A (BPM)<input id="speedRateA" type="number" min="30" max="300" step="0.1" value="${state.a}"></label><label for="speedRateB">Rhythm B (BPM)<input id="speedRateB" type="number" min="30" max="300" step="0.1" value="${state.b}"></label></div>
                    <div class="speed-actions"><button class="secondary-button" id="speedUseA" type="button">Use measured BPM in A</button><button class="secondary-button" id="speedUseB" type="button">Use measured BPM in B</button></div>
                    <p id="speedComparison"></p>
                    <div class="speed-actions"><button class="primary-button" id="speedPlayA" type="button">Play A</button><button class="primary-button" id="speedPlayB" type="button">Play B</button><button class="primary-button" id="speedCompare" type="button">Play A then B</button><button class="secondary-button" id="speedStop" type="button" disabled>Stop</button></div>
                    <label for="speedVolume">Volume <output id="speedVolumeValue">${state.volume}%</output></label>
                    <input id="speedVolume" type="range" min="0" max="100" value="${state.volume}">
                    <div class="speed-actions"><label><input id="speedMute" type="checkbox" ${state.muted ? "checked" : ""}> Mute</label><label><input id="speedLoop" type="checkbox" ${state.loop ? "checked" : ""}> Loop sequence</label></div>
                    <p id="speedPlaybackStatus" role="status" aria-live="polite">Ready. Audio plays only after you press Play.</p>
                </section>
            </div>
            <h3>Estimated movement speeds</h3>
            <p>LOS means line of sight. Actual speeds may vary with difficulty and ghost behavior.</p>
            <div class="speed-guide-grid">
                <table><caption>Base speed</caption><thead><tr><th scope="col">Class</th><th scope="col">Reference</th></tr></thead><tbody>${rows("base")}</tbody></table>
                <table><caption>LOS speed</caption><thead><tr><th scope="col">Class</th><th scope="col">Reference</th></tr></thead><tbody>${rows("los")}</tbody></table>
            </div>
            <p class="speed-small">Earlier player notes disagree on fast base and slow LOS values. Puca can mimic hunt traits; Wisp is normally Slow and moves faster in light; Iblis appearance changes need separate cadence testing. Wraith silence does not mean zero movement speed.</p>
            <p>For surface sounds and custom speed comparisons, open Footstep Audio in the Paranormal Tracker. Practice rhythms never eliminate ghosts.</p>
        </article>`;
    }
    function bind() {
        if (!$("speedGuide")) return;
        const rate = id => $(id).valueAsNumber;
        const showTap = message => {
            const result = summarize(state.taps);
            $("speedTapStatus").textContent = message || `${state.taps.length} taps.`;
            $("speedTapResult").textContent = !result ? "Tap twice to measure an interval." :
                `${result.bpm.toFixed(1)} BPM · ${result.count} interval(s) · median ${result.medianMs.toFixed(0)} ms · MAD ${result.madMs.toFixed(0)} ms · range ${result.minMs.toFixed(0)}–${result.maxMs.toFixed(0)} ms. ${result.count < 10 ? "Short sample. " : ""}${result.irregular ? "Irregular timing." : ""}`;
            $("speedUndo").disabled = !state.taps.length;
            $("speedReset").disabled = !state.taps.length;
            $("speedUseA").disabled = $("speedUseB").disabled = !result || result.count < 4 || !validRate(result.bpm);
        };
        const showRates = () => {
            const a = rate("speedRateA"), b = rate("speedRateB");
            const valid = validRate(a) && validRate(b);
            if (valid) { state.a = a; state.b = b; }
            for (const id of ["speedPlayA", "speedPlayB", "speedCompare"]) $(id).disabled = !valid;
            $("speedComparison").textContent = valid ? `A: ${(60000 / a).toFixed(0)} ms per beat · B: ${(60000 / b).toFixed(0)} ms per beat · difference: ${Math.abs(a - b).toFixed(1)} BPM.` : "Enter both rates from 30 to 300 BPM.";
        };
        const on = (id, event, handler) => $(id).addEventListener(event, handler);
        on("speedTap", "keydown", event => { if (event.repeat && ["Enter", " "].includes(event.key)) event.preventDefault(); });
        on("speedTap", "click", () => showTap(addTap(state.taps, performance.now()).message));
        on("speedUndo", "click", () => { state.taps.pop(); showTap("Last tap removed."); });
        on("speedReset", "click", () => { state.taps.length = 0; showTap("Sample reset."); });
        for (const [button, field] of [["speedUseA", "speedRateA"], ["speedUseB", "speedRateB"]]) {
            on(button, "click", () => {
                const result = summarize(state.taps);
                if (!result || result.count < 4 || !validRate(result.bpm)) return;
                stop(); $(field).value = result.bpm.toFixed(1); showRates();
            });
            on(field, "input", () => { stop(); showRates(); });
        }
        for (const [button, mode] of [["speedPlayA", "a"], ["speedPlayB", "b"], ["speedCompare", "compare"]]) {
            on(button, "click", () => player.play({ mode, a: rate("speedRateA"), b: rate("speedRateB"), volume: state.muted ? 0 : state.volume / 100, loop: state.loop }));
        }
        on("speedStop", "click", stop);
        on("speedVolume", "input", () => { state.volume = rate("speedVolume"); $("speedVolumeValue").textContent = `${state.volume}%`; player.setVolume(state.muted ? 0 : state.volume / 100); });
        on("speedMute", "change", () => { state.muted = $("speedMute").checked; player.setVolume(state.muted ? 0 : state.volume / 100); });
        on("speedLoop", "change", () => { state.loop = $("speedLoop").checked; stop(); });
        showTap(); showRates();
    }
    window.addEventListener("pagehide", stop);
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    window.veilwatchSpeedGuide = Object.freeze({ render, bind, stop, summarize, addTap, validRate, beatAt, createPlayer });
})();
