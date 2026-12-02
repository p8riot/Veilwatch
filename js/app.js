(() => {
    "use strict";

    // ============================================================================
    // [JS-01] CONFIGURATION + ROUTE METADATA
    // ============================================================================

    const config = window.tosAllInOneConfig;
    const storage = window.tosStorage;
    const notes = window.tosNotes;
    const trackerHost = window.tosTrackerHost;
    const knowledge = window.tosKnowledge;
    const searchApi = window.tosSearch;
    const backupApi = window.tosBackup;

    const routeMeta = {
        home: { title: "Home", nav: true },
        "paranormal-tracker": { title: "Paranormal Tracker", nav: true, protectedTracker: true },
        "affixer-matrix": { title: "Affixer Matrix", nav: true, protectedTracker: true },
        encyclopedia: { title: "Ghost Encyclopedia", nav: true },
        "field-tools": { title: "Field Tools", nav: true },
        reference: { title: "Reference", nav: true },
        search: { title: "Global Search", nav: true },
        notes: { title: "My Notes", nav: true },
        maps: { title: "Locations", nav: false },
        settings: { title: "Settings", nav: true }
    };

    // ============================================================================
    // [JS-02] ROUTING
    // ============================================================================

    const legacyRouteMap = new Map([
        [String.fromCharCode(112, 109, 115), "paranormal-tracker"],
        [String.fromCharCode(97, 115, 115), "affixer-matrix"]
    ]);

    function routeFromHash() {
        const raw = window.location.hash.replace(/^#\/?/, "").trim();
        const normalized = legacyRouteMap.get(raw) || raw;
        return config.routes.includes(normalized) ? normalized : null;
    }

    function navigate(route, { replace = false } = {}) {
        const safeRoute = config.routes.includes(route) ? route : config.defaultRoute;
        const currentRoute = document.body.dataset.route || routeFromHash();
        const leavingProtectedTracker = currentRoute === "paranormal-tracker" || currentRoute === "affixer-matrix";
        const enteringSharedArea = !["home", "paranormal-tracker", "affixer-matrix"].includes(safeRoute);

        if (leavingProtectedTracker && enteringSharedArea) {
            sharedOriginRoute = currentRoute;
        } else if (safeRoute === "home" || safeRoute === "paranormal-tracker" || safeRoute === "affixer-matrix") {
            if (safeRoute !== sharedOriginRoute) {
                sharedOriginRoute = null;
            }
        }

        const nextHash = `#/${safeRoute}`;

        if (replace) {
            window.location.replace(nextHash);
            return;
        }

        if (window.location.hash !== nextHash) {
            window.location.hash = nextHash;
        } else {
            renderRoute(safeRoute);
        }
    }

    function resolveInitialRoute() {
        const hashRoute = routeFromHash();
        if (hashRoute) {
            return hashRoute;
        }

        return storage.getSettings().startupRoute;
    }

    // ============================================================================
    // [JS-03] THEME + ACCESSIBILITY SETTINGS
    // ============================================================================

    function applySettings(settings) {
        document.documentElement.dataset.theme = settings.theme;
        document.documentElement.classList.toggle("user-reduced-motion", settings.reducedMotion);
        document.documentElement.classList.toggle("user-larger-text", settings.largerText);
    }

    function syncSettingsForm(settings) {
        const startup = document.querySelector("#startupRoute");
        const theme = document.querySelector("#themeSelect");
        const reducedMotion = document.querySelector("#reducedMotion");
        const largerText = document.querySelector("#largerText");

        if (startup) startup.value = settings.startupRoute;
        if (theme) theme.value = settings.theme;
        if (reducedMotion) reducedMotion.checked = settings.reducedMotion;
        if (largerText) largerText.checked = settings.largerText;
    }


    // ============================================================================
    // [JS-04] KNOWLEDGE UI STATE + SAFE RENDER HELPERS
    // ============================================================================

    const knowledgeUi = {
        encyclopediaQuery: "",
        encyclopediaEvidence: "",
        encyclopediaCharacteristic: "",
        selectedGhost: null,
        referenceView: null,
        characterQuery: "",
        characterLocation: "",
        equipmentQuery: "",
        equipmentGroup: "",
        equipmentEvidence: "",
        phraseQuery: "",
        phraseSource: "",
        soundQuery: "",
        soundGroup: ""
    };

    const searchUi = {
        query: "",
        filter: "all",
        results: []
    };

    let settingsCategory = "preferences";
    let pendingNoteContext = null;
    let sharedOriginRoute = null;
    let deferredInstallPrompt = null;
    let pendingFieldToolAction = null;

    const sharedMapNames = Object.freeze([
        "St. Joseph's Orphanage",
        "Abaddon Hallows West",
        "Abaddon Hallows East",
        "Abaddon Hallows East (P)",
        "Summerhill Psychiatric",
        "Stone Manor Plantation",
        "317 Aspen Heights",
        "1205 Cedar Street",
        "12 Ravenwood Lane",
        "Blackmeadow",
        "The McGavin House"
    ]);
    const fieldToolsMapState = {
        selected: new Set(sharedMapNames),
        angle: 0,
        spinning: false,
        result: ""
    };

    function escapeHtml(value) {
        return String(value ?? "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    function normalizeSearch(value) {
        return String(value || "").trim().toLowerCase();
    }

    function ghostByName(name) {
        return knowledge?.ghosts?.find((ghost) => ghost.name === name) || null;
    }

    function formatStatValue(value) {
        if (value === null || value === undefined || value === "") return "Not listed";
        return escapeHtml(value);
    }

    function matchingGhostNotes(name) {
        if (!notes) return [];
        const target = normalizeSearch(name);
        return notes.getPersistentNotes().filter((note) => {
            return note.context?.type === "ghost" && normalizeSearch(note.context?.label) === target;
        });
    }

    // ============================================================================
    // [JS-05] SCREEN TEMPLATES
    // ============================================================================

    function placeholder(title, message, badge = "Unavailable") {
        return `
            <section class="screen-card placeholder-card" aria-labelledby="screenHeading">
                <span class="eyebrow">${badge}</span>
                <h1 id="screenHeading">${title}</h1>
                <p>${message}</p>
            </section>
        `;
    }

        function renderHome() {
        return `
            <section class="home-shell" aria-labelledby="screenHeading">
                <div class="home-overlay" aria-hidden="true"></div>

                <div class="home-content">
                    <header class="home-copy">
                        <span class="eyebrow">The Other Side · Unofficial Companion App</span>
                        <h1 id="screenHeading">Veilwatch</h1>
                        <p>Identify, cleanse and investigate. Your field tools and reference library are ready.</p>
                        ${renderQuickSearch()}
                    </header>

                    <div class="featured-launcher-grid" aria-label="Featured tools">
                        ${featuredLauncherCard(
                            "paranormal-tracker",
                            "Paranormal Tracker",
                            "Identify Mode",
                            "./assets/cards/paranormal-tracker.png",
                            "Paranormal Tracker app icon",
                            "paranormal-tracker"
                        )}
                        ${featuredLauncherCard(
                            "affixer-matrix",
                            "Affixer Matrix",
                            "Cleanse Mode",
                            "./assets/cards/affixer-matrix.png",
                            "Affixer Matrix app icon",
                            "affixer-matrix"
                        )}
                        ${featuredLauncherCard(
                            "encyclopedia",
                            "Ghost Encyclopedia",
                            "Lore, stats and complete ghost information",
                            "./assets/cards/encyclopedia.png",
                            "Ghost Encyclopedia icon",
                            "encyclopedia"
                        )}
                    </div>

                    <div class="utility-launcher-grid" aria-label="More sections">
                        ${utilityLauncherCard("field-tools", "Field Tools", "Speed guide, map picker and Spirit Box", "./assets/utility/field-tools.png")}
                        ${utilityLauncherCard("reference", "Reference", "Evidence, mechanics and equipment", "./assets/utility/reference.png")}
                        ${utilityLauncherCard("search", "Global Search", "Search the entire knowledge library", "./assets/utility/search.png")}
                        ${utilityLauncherCard("notes", "My Notes", "Persistent personal notes", "./assets/utility/notes.png")}
                        ${utilityExternalLauncherCard(
                            "https://theotherside-game.fandom.com/wiki/The_Other_Side_Wiki",
                            "Wiki - by nena",
                            "Unofficial community wiki",
                            "./assets/utility/wiki.png"
                        )}
                        ${utilityLauncherCard("settings", "Settings", "Startup, appearance and data", "./assets/utility/settings.png")}
                    </div>
                </div>
            </section>
        `;
    }

    // Shared search entry; the existing search screen remains the sole result renderer.
    function renderQuickSearch() {
        return `
            <form class="quick-search" id="quickSearchForm" role="search" aria-label="Quick search">
                <label for="quickSearchInput">Search Veilwatch</label>
                <div class="quick-search-row">
                    <input id="quickSearchInput" type="search" placeholder="Ghost, evidence, equipment or note" maxlength="300" autocomplete="off" required>
                    <button class="primary-button" type="submit">Search</button>
                </div>
            </form>
        `;
    }

    function bindQuickSearch() {
        const form = document.querySelector("#quickSearchForm");
        if (!form) return;
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const query = document.querySelector("#quickSearchInput").value.trim();
            if (!query) return;
            searchUi.query = query;
            searchUi.filter = "all";
            navigate("search");
        });
    }

    function renderSharedToolbar(route) {
        return `
            <header class="shared-toolbar" aria-label="Veilwatch navigation">
                <div class="shared-toolbar-location">
                    <button type="button" class="secondary-button" data-route="home">Home</button>
                    <span aria-hidden="true">/</span>
                    <span>${escapeHtml(routeMeta[route].title)}</span>
                </div>
                ${route === "search" ? "" : renderQuickSearch()}
            </header>
        `;
    }

    function featuredLauncherCard(route, title, subtitle, imageSrc, imageAlt, variant) {
        const visual = imageSrc
            ? `<img class="featured-card__image" src="${imageSrc}" alt="${imageAlt}">`
            : `<span class="featured-card__placeholder" aria-hidden="true">ENC</span>`;

        return `
            <button class="featured-card featured-card--${variant}" type="button" data-route="${route}">
                <span class="featured-card__visual">${visual}</span>
                <span class="featured-card__copy">
                    <strong>${title}</strong>
                    <span>${subtitle}</span>
                </span>
            </button>
        `;
    }

    function utilityLauncherCard(route, title, subtitle, imageSrc) {
        return `
            <button class="utility-card" type="button" data-route="${route}">
                <span class="utility-card__icon-wrap" aria-hidden="true"><img class="utility-card__icon" src="${imageSrc}" alt=""></span>
                <span class="utility-card__copy">
                    <strong>${title}</strong>
                    <span>${subtitle}</span>
                </span>
            </button>
        `;
    }

    function utilityExternalLauncherCard(url, title, subtitle, imageSrc) {
        return `
            <a class="utility-card" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${title} in a new tab">
                <span class="utility-card__icon-wrap" aria-hidden="true"><img class="utility-card__icon" src="${imageSrc}" alt=""></span>
                <span class="utility-card__copy">
                    <strong>${title}</strong>
                    <span>${subtitle}</span>
                </span>
            </a>
        `;
    }


    function renderFieldTools() {
        const selectedCount = fieldToolsMapState.selected.size;
        const phrases = knowledge?.spiritBox?.phrases || [];
        return `
            <section class="field-tools-screen" aria-labelledby="screenHeading">
                <header class="knowledge-heading">
                    <div>
                        <span class="eyebrow">Investigation tools</span>
                        <h1 id="screenHeading">Field Tools</h1>
                        <p>Measure cadence, compare practice rhythms, pick maps and review Spirit Box phrases.</p>
                    </div>
                </header>

                ${window.veilwatchSpeedGuide?.render(knowledge) || ""}
                <div class="field-tools-grid">
                    <article class="field-tool-card field-tool-card--wide">
                        <h2>Map Picker</h2>
                        <p>Choose which locations to include, then spin for a random map.</p>
                        <div class="shared-map-wheel-wrap">
                            <canvas id="sharedMapWheel" class="shared-map-wheel" width="420" height="420" aria-label="Random map picker wheel"></canvas>
                        </div>
                        <div class="shared-map-filter-header">
                            <strong id="sharedMapSelectionCount">${selectedCount} of ${sharedMapNames.length} maps included</strong>
                            <div class="shared-map-filter-actions">
                                <button class="secondary-button" id="sharedMapAll" type="button">All</button>
                                <button class="secondary-button" id="sharedMapNone" type="button">None</button>
                            </div>
                        </div>
                        <div class="shared-map-toggle-grid" id="sharedMapToggleGrid">
                            ${sharedMapNames.map((name) => `<button class="shared-map-toggle" type="button" data-shared-map="${escapeHtml(name)}" aria-pressed="${fieldToolsMapState.selected.has(name)}">${escapeHtml(name)}</button>`).join("")}
                        </div>
                        <div class="shared-map-actions">
                            <button class="primary-button" id="sharedMapSpin" type="button">Spin Wheel</button>
                        </div>
                        <div id="sharedMapResult" class="shared-map-result" aria-live="polite">${escapeHtml(fieldToolsMapState.result)}</div>
                    </article>

                    <article class="field-tool-card">
                        <h2>Spirit Box Phrases</h2>
                        <p>Try these questions during your investigation. Not every phrase is guaranteed to trigger a response.</p>
                        <button type="button" class="secondary-button" id="fieldSpiritGuide">Open expanded Spirit Box guide</button>
                        <div class="shared-spirit-grid">
                            ${phrases.map((phrase) => `<span class="shared-spirit-phrase">${escapeHtml(phrase)}</span>`).join("")}
                        </div>
                    </article>
                </div>
            </section>
        `;
    }

    function drawSharedMapWheel() {
        const canvas = document.querySelector("#sharedMapWheel");
        if (!canvas) return;
        const context = canvas.getContext("2d");
        const maps = sharedMapNames.filter((name) => fieldToolsMapState.selected.has(name));
        const size = canvas.width;
        const center = size / 2;
        const radius = center - 8;
        context.clearRect(0, 0, size, size);

        if (!maps.length) {
            context.fillStyle = "rgba(255, 255, 255, 0.08)";
            context.beginPath();
            context.arc(center, center, radius, 0, Math.PI * 2);
            context.fill();
            context.fillStyle = "#f4f7fa";
            context.font = "600 18px system-ui";
            context.textAlign = "center";
            context.fillText("Select at least one map", center, center);
            return;
        }

        const slice = (Math.PI * 2) / maps.length;
        maps.forEach((name, index) => {
            const start = fieldToolsMapState.angle + index * slice - Math.PI / 2;
            const end = start + slice;
            context.beginPath();
            context.moveTo(center, center);
            context.arc(center, center, radius, start, end);
            context.closePath();
            context.fillStyle = index % 2 === 0 ? "#182b3a" : "#263746";
            context.fill();
            context.strokeStyle = "rgba(255, 255, 255, 0.18)";
            context.stroke();

            context.save();
            context.translate(center, center);
            context.rotate(start + slice / 2);
            context.textAlign = "right";
            context.fillStyle = "#ffffff";
            context.font = "600 13px system-ui";
            const label = name.length > 24 ? `${name.slice(0, 22)}…` : name;
            context.fillText(label, radius - 16, 5);
            context.restore();
        });
    }

    function updateSharedMapControls() {
        const count = document.querySelector("#sharedMapSelectionCount");
        const spin = document.querySelector("#sharedMapSpin");
        if (count) count.textContent = `${fieldToolsMapState.selected.size} of ${sharedMapNames.length} maps included`;
        if (spin) spin.disabled = fieldToolsMapState.spinning || fieldToolsMapState.selected.size === 0;
        document.querySelectorAll("[data-shared-map]").forEach((button) => {
            button.setAttribute("aria-pressed", String(fieldToolsMapState.selected.has(button.dataset.sharedMap)));
            button.disabled = fieldToolsMapState.spinning;
        });
        drawSharedMapWheel();
    }

    function spinSharedMapWheel() {
        if (fieldToolsMapState.spinning) return;
        const maps = sharedMapNames.filter((name) => fieldToolsMapState.selected.has(name));
        if (!maps.length) return;

        fieldToolsMapState.spinning = true;
        fieldToolsMapState.result = "";
        updateSharedMapControls();
        const result = document.querySelector("#sharedMapResult");
        if (result) result.textContent = "Spinning…";

        const tau = Math.PI * 2;
        const slice = tau / maps.length;
        const winnerIndex = Math.floor(Math.random() * maps.length);
        const winner = maps[winnerIndex];
        const startAngle = fieldToolsMapState.angle;

        // Pick the winner first, then animate the wheel so that the center of that
        // exact slice finishes under the fixed top pointer. The result text uses
        // the same preselected winner, so the visual wheel and readout cannot diverge.
        const desiredAngle = -(winnerIndex + 0.5) * slice;
        const normalizeAngle = (angle) => ((angle % tau) + tau) % tau;
        const alignmentDelta = (normalizeAngle(desiredAngle) - normalizeAngle(startAngle) + tau) % tau;
        const target = startAngle + (tau * 5) + alignmentDelta;
        const start = performance.now();
        const duration = 1800;

        function frame(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            fieldToolsMapState.angle = startAngle + (target - startAngle) * eased;
            drawSharedMapWheel();
            if (t < 1) {
                requestAnimationFrame(frame);
                return;
            }

            fieldToolsMapState.angle = target;
            fieldToolsMapState.spinning = false;
            fieldToolsMapState.result = `Destination: ${winner}`;
            if (result) result.textContent = fieldToolsMapState.result;
            updateSharedMapControls();
        }

        requestAnimationFrame(frame);
    }

    function applyPendingFieldToolAction() {
        const pending = pendingFieldToolAction;
        pendingFieldToolAction = null;
        if (!pending) return;

        if (pending.action === "spin-map") {
            spinSharedMapWheel();
            return;
        }

        if (pending.action === "show-map" && sharedMapNames.includes(pending.mapName)) {
            fieldToolsMapState.result = `Destination: ${pending.mapName}`;
            const result = document.querySelector("#sharedMapResult");
            if (result) result.textContent = fieldToolsMapState.result;
        }
    }

    function bindFieldTools() {
        window.veilwatchSpeedGuide?.bind();
        document.querySelector("#fieldSpiritGuide")?.addEventListener("click", () => {
            knowledgeUi.referenceView = "spirit-box";
            navigate("reference");
        });
        document.querySelectorAll("[data-shared-map]").forEach((button) => {
            button.addEventListener("click", () => {
                const name = button.dataset.sharedMap;
                if (fieldToolsMapState.selected.has(name)) fieldToolsMapState.selected.delete(name);
                else fieldToolsMapState.selected.add(name);
                fieldToolsMapState.result = "";
                const result = document.querySelector("#sharedMapResult");
                if (result) result.textContent = "";
                updateSharedMapControls();
            });
        });

        document.querySelector("#sharedMapAll")?.addEventListener("click", () => {
            sharedMapNames.forEach((name) => fieldToolsMapState.selected.add(name));
            updateSharedMapControls();
        });

        document.querySelector("#sharedMapNone")?.addEventListener("click", () => {
            fieldToolsMapState.selected.clear();
            fieldToolsMapState.result = "";
            const result = document.querySelector("#sharedMapResult");
            if (result) result.textContent = "Select at least one map.";
            updateSharedMapControls();
        });

        document.querySelector("#sharedMapSpin")?.addEventListener("click", spinSharedMapWheel);
        updateSharedMapControls();
        applyPendingFieldToolAction();
    }


    // [JS-04A] Encyclopedia filters operate only on reference records, never live tracker state.
    function nativeProfile(ghost) {
        return window.veilwatchGhostProfiles?.get(ghost.name) || null;
    }

    function ghostMatches(ghost) {
        const profile = nativeProfile(ghost);
        const query = normalizeSearch(knowledgeUi.encyclopediaQuery);
        const text = normalizeSearch([ghost.name, ghost.lore, ...(ghost.ev || []),
            ...(ghost.desc || []), ...(profile?.behaviors || []),
            ...(profile?.stats || []).flatMap(stat => [stat.label, stat.value]),
            ghost.forced, ...(ghost.tags || [])].filter(Boolean).join(" "));
        if (query && !query.split(/\s+/).every(token => text.includes(token))) return false;
        if (knowledgeUi.encyclopediaEvidence && !(ghost.ev || []).includes(knowledgeUi.encyclopediaEvidence)) return false;
        switch (knowledgeUi.encyclopediaCharacteristic) {
            case "forced": return Boolean(ghost.forced);
            case "conditional": return Boolean(ghost.conditionalSpeed || profile?.stats.some(stat => /\*$/.test(stat.value)));
            case "differences": return Boolean(profile?.stats.some(stat => stat.legacyClassification));
            default: return true;
        }
    }

    function renderEncyclopedia() {
        if (!knowledge?.ghosts?.length) {
            return placeholder("Ghost Encyclopedia", "Knowledge data is unavailable.", "Data unavailable");
        }
        if (knowledgeUi.selectedGhost) {
            const ghost = ghostByName(knowledgeUi.selectedGhost);
            if (ghost) return renderGhostProfile(ghost);
            knowledgeUi.selectedGhost = null;
        }
        const filtered = knowledge.ghosts.filter(ghostMatches);
        const evidenceTypes = [...new Set(knowledge.ghosts.flatMap(ghost => ghost.ev || []))].sort();
        const option = (value, label, selected) => `<option value="${escapeHtml(value)}"${value === selected ? " selected" : ""}>${escapeHtml(label)}</option>`;
        return `
            <section class="knowledge-screen encyclopedia-screen" aria-labelledby="screenHeading">
                <header class="knowledge-heading">
                    <div>
                        <span class="eyebrow">Ghost reference</span>
                        <h1 id="screenHeading">Ghost Encyclopedia</h1>
                        <p>${knowledge.ghosts.length} species. Compare game profiles and investigation tips. Filters do not change your investigation.</p>
                    </div>
                </header>
                <div class="profile-link-row"><button type="button" class="secondary-button" data-reference-view="characters">Character &amp; Appearance Guide</button></div>
                <div class="ghost-filter-panel">
                    <div><label for="encyclopediaSearch">Search ghosts</label>
                    <input id="encyclopediaSearch" type="search" value="${escapeHtml(knowledgeUi.encyclopediaQuery)}" placeholder="Name, evidence or behavior" autocomplete="off"></div>
                    <div><label for="encyclopediaEvidence">Evidence</label>
                    <select id="encyclopediaEvidence">${option("", "All evidence", knowledgeUi.encyclopediaEvidence)}${evidenceTypes.map(value => option(value, value, knowledgeUi.encyclopediaEvidence)).join("")}</select></div>
                    <div><label for="encyclopediaCharacteristic">Characteristic</label>
                    <select id="encyclopediaCharacteristic">${[["", "All characteristics"], ["forced", "Forced evidence"], ["conditional", "Conditional / starred stats"], ["differences", "Conflicting classifications"]].map(([value,label]) => option(value,label,knowledgeUi.encyclopediaCharacteristic)).join("")}</select></div>
                    <button type="button" class="secondary-button" id="clearGhostFilters">Clear filters</button>
                </div>
                <p id="encyclopediaCount" class="knowledge-count" role="status" aria-live="polite">${filtered.length} of ${knowledge.ghosts.length} shown</p>
                <div id="ghostIndex" class="ghost-index">
                    ${knowledge.ghosts.map(ghost => renderGhostIndexCard(ghost, !ghostMatches(ghost))).join("")}
                </div>
                <p id="ghostEmpty" class="knowledge-empty"${filtered.length ? " hidden" : ""}>No ghost profiles match these filters.</p>
            </section>
        `;
    }

    function renderGhostIndexCard(ghost, hidden = false) {
        const evidence = (ghost.ev || []).map((item) => `<span class="knowledge-chip">${escapeHtml(item)}</span>`).join("");
        return `
            <button class="ghost-index-card" type="button" data-ghost-name="${escapeHtml(ghost.name)}"${hidden ? " hidden" : ""}>
                <span class="ghost-index-card__top">
                    <strong>${escapeHtml(ghost.name)}</strong>
                    ${ghost.forced ? `<span class="forced-badge">Forced: ${escapeHtml(ghost.forced)}</span>` : ""}
                </span>
                <span class="ghost-index-card__evidence">${evidence}</span>
                <span class="ghost-index-card__summary">${escapeHtml((nativeProfile(ghost)?.behaviors[0] || ghost.lore || "").slice(0, 180))}</span>
                <span class="ghost-index-card__action">Open profile</span>
            </button>
        `;
    }

    function renderNativeGameProfile(ghost) {
        const profile = nativeProfile(ghost);
        if (!profile) return '<section class="profile-section"><h2>Game Profile</h2><p>See the investigation guide below.</p></section>';
        const evidenceBasis = profile.evidenceBasis === "shared-default-plus-player-ui"
            ? "Reported evidence combination; check your contract settings."
            : "Available evidence can vary with contract settings.";
        return `
            <section class="profile-section native-game-profile" aria-labelledby="nativeProfileHeading" data-profile-id="${escapeHtml(profile.id)}">
                <h2 id="nativeProfileHeading">Game Profile</h2>
                <p>Ghost characteristics may vary with game updates and contract settings.</p>
                <h3>Evidence</h3>
                <div class="profile-evidence-grid">${profile.evidence.map(item => `<button type="button" class="knowledge-chip knowledge-chip--button" data-reference-evidence="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join("")}</div>
                <p class="profile-source-note">${escapeHtml(evidenceBasis)}</p>
                ${profile.forced ? `<p><strong>Forced evidence:</strong> ${escapeHtml(profile.forced)}</p>` : '<p>No known forced evidence.</p>'}
                <h3>Characteristics</h3>
                <dl class="stat-grid">${profile.stats.map(stat => `<div><dt>${escapeHtml(stat.label)}</dt><dd>${escapeHtml(stat.value)}</dd>${stat.legacyClassification ? `<small class="profile-source-note">Alternative identification classification: ${escapeHtml(stat.legacyClassification)}. Use caution.</small>` : ""}</div>`).join("")}</dl>
                <p class="profile-source-note">An asterisk marks a special or conditional characteristic.</p>
                <h3>Behavior</h3>
                <ul class="knowledge-list">${profile.behaviors.map(note => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
            </section>
        `;
    }

    function renderGhostProfile(ghost) {
        const persistent = matchingGhostNotes(ghost.name);
        const speedConfig = knowledge.paranormalTrackerStats?.speedConfig || {};
        const gameRules = knowledge.paranormalTrackerStats?.gameRules || {};
        const starred = new Set(ghost.starred || []);
        const speedLabel = (key, value) => `${value}${starred.has(key) ? "*" : ""}`;
        const toMps = (cmps) => Number.isFinite(Number(cmps)) ? `${(Number(cmps) / 100).toFixed(2)} m/s` : null;
        const baseCmps = ghost.speedProfile?.base?.cmps ?? speedConfig.base?.[ghost.speed]?.cmps;
        const losCmps = speedConfig.los?.[ghost.losspeed]?.cmps;
        const baseDisplay = baseCmps ? `${speedLabel("speed", ghost.speed)} (${toMps(baseCmps)})` : speedLabel("speed", ghost.speed);
        const losDisplay = ghost.speedProfile?.los?.display
            ? `${speedLabel("losspeed", ghost.losspeed)} • ${ghost.speedProfile.los.display}`
            : (losCmps ? `${speedLabel("losspeed", ghost.losspeed)} (${toMps(losCmps)})` : speedLabel("losspeed", ghost.losspeed));
        const losMeters = speedConfig.losRangeMeters?.[ghost.los];
        const holySeconds = speedConfig.holySeconds?.[ghost.hw];
        const cooldownSeconds = speedConfig.cooldownSeconds?.[ghost.cooldown];
        const standardHuntBpm = gameRules.heartRate?.allGhostThreshold || 100;
        const huntBpm = Number(ghost.huntThresholdBpm) || standardHuntBpm;
        const stats = [
            ["Base Speed", baseDisplay],
            ["LOS Speed", losDisplay],
            ["LOS Range", `${speedLabel("los", ghost.los)}${Number.isFinite(Number(losMeters)) ? ` (${losMeters}m)` : ""}`],
            ["Holy Water", `${speedLabel("hw", ghost.hw)}${Number.isFinite(Number(holySeconds)) ? ` (${holySeconds}s)` : ""}`],
            ["Hunt Cooldown", `${speedLabel("cooldown", ghost.cooldown)}${Number.isFinite(Number(cooldownSeconds)) ? ` (${cooldownSeconds}s)` : ""}`],
            ["Natural Hunt Threshold", `${huntBpm} BPM${huntBpm < standardHuntBpm ? " (Early)" : " (Standard)"}`]
        ];

        const special = [];
        if (ghost.forced) special.push(`<li><strong>Forced Evidence:</strong> ${escapeHtml(ghost.forced)}</li>`);
        if (ghost.huntThresholdBpm) special.push(`<li><strong>Natural Hunt Threshold:</strong> ${escapeHtml(ghost.huntThresholdBpm)} BPM average team heart rate</li>`);
        if (ghost.huntBehaviorMimic) special.push('<li><strong>Hunt Mimic:</strong> Hunt behavior can mimic other ghosts. Check multiple clues before ruling it out.</li>');
        if (ghost.specialDiminishing) special.push(`<li><strong>Special Diminishing Rule:</strong> May provide ${escapeHtml(ghost.specialDiminishingExtra || 1)} extra behavior-generated Diminishing evidence.</li>`);

        return `
            <article class="knowledge-screen ghost-profile" aria-labelledby="screenHeading">
                <header class="profile-header">
                    <button class="knowledge-back" type="button" data-knowledge-back="encyclopedia">← Encyclopedia</button>
                    <span class="eyebrow">Ghost profile</span>
                    <h1 id="screenHeading">${escapeHtml(ghost.name)}</h1>
                    <p>Species profile and investigation guide</p>
                    <div class="profile-link-row"><button class="secondary-button" type="button" data-route="paranormal-tracker">Open Paranormal Tracker</button><button class="secondary-button" type="button" data-route="affixer-matrix">Open Affixer Matrix</button><button class="secondary-button" type="button" data-reference-view="equipment">Equipment reference</button></div>
                </header>

                ${renderNativeGameProfile(ghost)}
                ${ghost.name === "Iblis" ? `<section class="profile-section"><h2>Appearance changes</h2><p>Iblis has been observed changing appearance during hunts. Appearance alone does not identify the ghost. Exact timing and possible appearances are unknown.</p><button type="button" class="secondary-button" data-reference-view="characters">Compare character appearances</button></section>` : ""}
                <section class="profile-section practical-profile-intro" aria-labelledby="practicalProfileHeading">
                        <h2 id="practicalProfileHeading">Practical Analysis</h2>
                    <p>${escapeHtml(ghost.lore || "")}</p>
                    <p>Movement speeds and conditional behaviors are approximate. Use multiple observations to identify the ghost.</p>
                </section>
                <section class="profile-section" aria-labelledby="ghostEvidenceHeading">
                    <h2 id="ghostEvidenceHeading">Identification evidence</h2>
                    <div class="profile-evidence-grid">
                        ${(ghost.ev || []).map((item) => `<button type="button" class="knowledge-chip knowledge-chip--button" data-reference-evidence="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join("")}
                    </div>
                </section>

                <section class="profile-section" aria-labelledby="ghostStatsHeading">
                    <h2 id="ghostStatsHeading">Practical identification stats</h2>
                    <dl class="stat-grid">
                        ${stats.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${formatStatValue(value)}</dd></div>`).join("")}
                    </dl>
                </section>

                <section class="profile-section" aria-labelledby="ghostBehaviorHeading">
                    <h2 id="ghostBehaviorHeading">Practical behavior notes</h2>
                    <ul class="knowledge-list">${(ghost.desc || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                </section>

                <section class="profile-section" aria-labelledby="ghostInteractionHeading">
                    <h2 id="ghostInteractionHeading">Interaction Behaviors</h2>
                    <dl class="behavior-grid">
                        ${Object.entries(ghost.interactionBehaviors || {}).map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
                    </dl>
                </section>

                ${special.length ? `<section class="profile-section"><h2>Special Rules</h2><ul class="knowledge-list">${special.join("")}</ul></section>` : ""}

                ${ghost.realWorldLore ? `
                    <section class="profile-section">
                        <h2>Real-World Lore</h2>
                        <p class="profile-kicker">${escapeHtml(ghost.realWorldLore.origin)}</p>
                        <p>${escapeHtml(ghost.realWorldLore.summary)}</p>
                    </section>
                ` : ""}

                <section class="profile-section" aria-labelledby="ghostNotesHeading">
                    <div class="profile-section-heading">
                        <div>
                            <h2 id="ghostNotesHeading">My Notes</h2>
                            <p>Personal notes are kept separate from game and companion reference information.</p>
                        </div>
                        <button class="primary-button" type="button" data-new-context-note="ghost" data-context-label="${escapeHtml(ghost.name)}">Add Note</button>
                    </div>
                    ${persistent.length ? `<div class="context-note-list">${persistent.map((note) => `<button type="button" data-open-note="${escapeHtml(note.id)}"><strong>${escapeHtml(note.title)}</strong><span>${escapeHtml((note.body || "").replace(/\\s+/g, " ").slice(0, 150) || "No text")}</span></button>`).join("")}</div>` : '<p class="knowledge-empty">No personal notes for this ghost yet.</p>'}
                </section>
            </article>
        `;
    }

    function referenceCategoryCard(view, title, description, count = "") {
        return `
            <button type="button" class="reference-category-card" data-reference-view="${view}">
                <strong>${escapeHtml(title)}</strong>
                <span>${escapeHtml(description)}</span>
                ${count ? `<small>${escapeHtml(count)}</small>` : ""}
            </button>
        `;
    }

    function renderReference() {
        if (knowledgeUi.referenceView) return renderReferenceDetail(knowledgeUi.referenceView);

        return `
            <section class="knowledge-screen reference-screen" aria-labelledby="screenHeading">
                <header class="knowledge-heading">
                    <div>
                        <span class="eyebrow">Investigation reference</span>
                        <h1 id="screenHeading">Reference</h1>
                        <p>Browse evidence, behaviors, mechanics, locations, equipment, and special references.</p>
                    </div>
                </header>
                <div class="reference-category-grid">
                    ${referenceCategoryCard("cheat-sheet", "Cheat Sheet", "Download the illustrated ghost identification field reference.", "Field reference · PNG")}
                    ${referenceCategoryCard("evidence", "Evidence", "Identify evidence plus Affixer Matrix evidence levels.", `${knowledge.evidence.length} types`)}
                    ${referenceCategoryCard("behaviors", "Behaviors", "Paranormal Tracker behavior observations and states.", `${knowledge.behaviors.length} controls`)}
                    ${referenceCategoryCard("spirit-box", "Spirit Box", "Things to say, ghost responses and audio examples.", "37 reference phrases")}
                    ${referenceCategoryCard("sound-library", "Paranormal Sound Library", "Listen to ghost responses and compare sounds.", `${window.veilwatchAudioReference?.records.length || 0} groups`)}
                    ${referenceCategoryCard("cleansing", "Cleansing", "Affixer Matrix investigation, scanner and cleansing field notes.")}
                    ${referenceCategoryCard("equipment", "Equipment", "Browse tools, operating instructions and investigation tips.", `${window.veilwatchEquipment?.records.length || 0} profiles`)}
                    ${referenceCategoryCard("tarot", "Tarot & Respawn", "Card references, penalty effects and astral choices.", "4 cards · 6 effects")}
                    ${referenceCategoryCard("ghost-events", "Ghost Events", "Encounter cues and possible requirements.", "10 candidates")}
                    ${referenceCategoryCard("difficulty", "Difficulty", "Custom difficulty options and standard presets.", "13 modifiers")}
                    ${referenceCategoryCard("mechanics", "Mechanics", "Hunts, evidence rules, breakers, candles and more.", `${knowledge.mechanics.length} notes`)}
                    ${referenceCategoryCard("characters", "Characters & Appearances", "Location-linked character identities, appearance observations and artifacts.", "9 groups")}
                    ${referenceCategoryCard("locations", "Locations", "Location profiles, character connections and field notes.", "11 contracts · training reference")}
                    ${referenceCategoryCard("artifacts", "Ethereal Artifacts", "Associated objects and Cleanse guidance.", "17 references")}
                    ${referenceCategoryCard("special", "Special References", "Iblis shapeshifting and other ghost-specific reference material.")}
                </div>
            </section>
        `;
    }

    // Character guide: reference-only observations; never applied to tracker evidence.
    function renderCharacterIndex() {
        const api = window.veilwatchCharacters;
        if (!api) return '<p class="knowledge-empty">Character reference unavailable.</p>';
        const locations = [...new Set(api.records.flatMap(record => record.locations))];
        const matches = record => api.matches(record, knowledgeUi.characterQuery, knowledgeUi.characterLocation);
        const count = api.records.filter(matches).length;
        return `<article class="reference-article"><h2>Characters, not ghost species</h2>
            <p>Compare characters by location and appearance. Some names are unofficial; appearance alone cannot identify a ghost species.</p>
</article>
            <div class="ghost-filter-panel">
                <div><label for="characterSearch">Search characters or artifacts</label><input id="characterSearch" type="search" value="${escapeHtml(knowledgeUi.characterQuery)}" autocomplete="off"></div>
                <div><label for="characterLocation">Location</label><select id="characterLocation"><option value="">All locations</option>${locations.map(location => `<option value="${escapeHtml(location)}"${location === knowledgeUi.characterLocation ? " selected" : ""}>${escapeHtml(location)}</option>`).join("")}</select></div>
                <button type="button" class="secondary-button" id="clearCharacterFilters">Clear filters</button>
            </div>
            <p id="characterCount" class="knowledge-count" role="status" aria-live="polite">${count} of ${api.records.length} shown</p>
            <div class="reference-item-grid">${api.records.map(record => `<button type="button" class="reference-item-card character-card" data-character-card="${escapeHtml(record.id)}" data-reference-view="character:${escapeHtml(record.id)}"${matches(record) ? "" : " hidden"}>
                <strong>${escapeHtml(record.name)}</strong><span>${escapeHtml(record.locations.join(" · "))}</span><span>${record.artifacts.length} artifact references · ${record.observations ? "Appearance observations" : "Appearance observations unavailable"}</span></button>`).join("")}</div>
            <p id="characterEmpty" class="knowledge-empty"${count ? " hidden" : ""}>No characters match these filters.</p>`;
    }

    function renderCharacterProfile(record) {
        const observations = record.observations;
        return `<article class="reference-article"><button type="button" class="secondary-button" data-reference-view="characters">← All characters</button>
            <h2>Identity and location</h2><p>${record.id === "mcgavin" ? "Given name unknown." : "Character name may be unofficial."}</p>
            <div class="chip-row">${record.locations.map(location => { const target = window.veilwatchLocations?.resolveLocation(location); return target ? `<button type="button" class="secondary-button" data-reference-view="location:${escapeHtml(target.id)}">${escapeHtml(location)}</button>` : `<span class="knowledge-chip">${escapeHtml(location)}</span>`; }).join("")}</div>
            <p>Appearance may vary by contract. <button type="button" class="secondary-button" data-reference-view="locations">Location reference</button></p>
            </article>
            <article class="reference-article"><h2>Appearance observations</h2>
            ${observations ? `<h3>Reported normal appearance</h3><p>${escapeHtml(observations.normal)}</p><h3>Reported cosmetic changes</h3><ul class="knowledge-list">${observations.alternates.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul><p>Reported during Iblis hunts; exact triggers are unknown.</p>` : '<p>Appearance variations unknown.</p>'}
</article>
            <article class="reference-article"><h2>Artifact references</h2><ul class="knowledge-list">${record.artifacts.map(item => { const target = window.veilwatchLocations?.forCharacter(record.id).find(artifact => artifact.name === item); return `<li>${target ? `<button type="button" class="secondary-button" data-reference-view="artifact:${escapeHtml(target.id)}">${escapeHtml(item)}</button>` : escapeHtml(item)}</li>`; }).join("")}</ul><p>Names are descriptive; spawn positions and availability may vary.</p></article>
            ${record.id === "nun" ? renderCursedPaperArtwork() : ""}${record.id === "farm" && window.veilwatchLocations?.getArtifact("farm-effigy")?.image ? `<article class="reference-article"><h2>Effigy</h2>${renderReferenceArtwork(window.veilwatchLocations.getArtifact("farm-effigy"), "profile")}</article>` : ""}<article class="reference-article"><h2>Backstory</h2>${record.lore ? `<details><summary>Reveal backstory (spoiler)</summary><p>${escapeHtml(record.lore)}</p></details>` : '<p>Backstory unknown.</p>'}</article>
            <article class="reference-article"><h2>Related ghost guide</h2><button type="button" class="secondary-button" data-open-species="Iblis">Iblis species profile</button></article>`;
    }

    // Equipment catalog is descriptive and never modifies evidence selections.
    function renderEquipmentIndex() {
        const api = window.veilwatchEquipment;
        if (!api) return '<p class="knowledge-empty">Equipment reference unavailable.</p>';
        const matches = record => api.matches(record, knowledgeUi.equipmentQuery, knowledgeUi.equipmentGroup, knowledgeUi.equipmentEvidence);
        const count = api.records.filter(matches).length;
        const options = (values, selected) => values.map(value => `<option value="${escapeHtml(value)}"${value === selected ? " selected" : ""}>${escapeHtml(value)}</option>`).join("");
        return `<article class="reference-article"><h2>Equipment reference</h2>
            <p>Find equipment by category or evidence type.</p></article>
            <div class="ghost-filter-panel">
                <div><label for="equipmentSearch">Search equipment</label><input id="equipmentSearch" type="search" value="${escapeHtml(knowledgeUi.equipmentQuery)}" autocomplete="off" maxlength="300"></div>
                <div><label for="equipmentGroup">Category</label><select id="equipmentGroup"><option value="">All categories</option>${options(api.groups, knowledgeUi.equipmentGroup)}</select></div>
                <div><label for="equipmentEvidence">Evidence</label><select id="equipmentEvidence"><option value="">All evidence</option>${options(knowledge.evidence.map(entry => entry.name), knowledgeUi.equipmentEvidence)}</select></div>
                <button type="button" class="secondary-button" id="clearEquipmentFilters">Clear filters</button>
            </div>
            <p id="equipmentCount" class="knowledge-count" role="status" aria-live="polite">${count} of ${api.records.length} shown</p>
            <div class="reference-item-grid">${api.records.map(record => `<button type="button" class="reference-item-card equipment-card" data-equipment-card="${escapeHtml(record.id)}" data-reference-view="equipment:${escapeHtml(record.id)}"${matches(record) ? "" : " hidden"}>
                ${record.image ? `<img class="equipment-card-image" src="${escapeHtml(record.image)}" alt="" loading="lazy" decoding="async">` : ""}<strong>${escapeHtml(record.name)}</strong><span>${escapeHtml(record.group)}${record.evidence.length ? ` · ${escapeHtml(record.evidence.join(" · "))}` : ""}</span><small>${escapeHtml(record.purpose)}</small></button>`).join("")}</div>
            <p id="equipmentEmpty" class="knowledge-empty"${count ? " hidden" : ""}>No equipment matches these filters.</p>`;
    }

    function renderEvidenceExamples(type) {
        const examples = window.veilwatchEvidenceGuide?.examples(type) || [];
        if (!examples.length) return "";
        return `<article class="reference-article"><h3>${type === "UV" ? "UV marking examples" : type === "Writing" ? "Writing patterns" : "Training room examples"}</h3><p>${type === "UV" ? "These markings may look different under UV light. Do not use them alone to determine evidence strength." : type === "Writing" ? "Compare the markings themselves, rather than the full book." : "Actual lighting and motion may differ."}</p>${examples.map(group => `<section class="evidence-example-group"><h4>${escapeHtml(group.label)}</h4><div class="evidence-example-grid">${group.images.map((image, i) => `<figure><img src="./trackers/affixer-matrix/${escapeHtml(image)}" alt="${escapeHtml(group.label)}, example ${i + 1} of ${group.images.length}" loading="lazy" decoding="async"><figcaption>Example ${i + 1}</figcaption></figure>`).join("")}</div></section>`).join("")}</article>`;
    }

    function renderEquipmentProfile(record) {
        const labels = {"cleansing":"Cleansing field notes", "characters":"Character artifacts", "spirit-box":"Spirit Box reference", "mechanics":"Mechanics", "behaviors":"Behavior reference", "evidence":"All evidence"};
        const buttons = record.links.map(view => {
            const label = view.startsWith("equipment:") ? window.veilwatchEquipment.get(view.slice(10))?.name : labels[view];
            return label ? `<button type="button" class="secondary-button" data-reference-view="${escapeHtml(view)}">${escapeHtml(label)}</button>` : "";
        }).join("");
        // These recordings describe equipment sounds, not measured thresholds or model-specific behavior.
        const soundGroups = {"artifact-locator":"Artifact locator", "holy-water":"Holy Water", "flx":"FLX-POD", "analog-geiger":"Geiger Counter", "digital-geiger":"Geiger Counter", "lighter":"Lighter", "motion-sensor":"Sensor", "tripwire-sensor":"Sensor", "uv-glowstick":"UV Glowstick", "generic-flashlight":"Flashlight", "anxiety-meds":"Anxiety medication", "wireless-camera":"Camcorder", "kii-emf":"KII EMF"};
        const soundGroup = soundGroups[record.id];
        return `<article class="reference-article"><button type="button" class="secondary-button" data-reference-view="equipment">← All equipment</button>
            ${record.image ? `<img class="equipment-profile-image" src="${escapeHtml(record.image)}" alt="${escapeHtml(record.name)}" decoding="async">` : ""}
            <h2>Purpose</h2><p>${escapeHtml(record.purpose)}</p>
            ${record.priceReference || record.feeReference ? `<dl class="compact-definition-list">${record.priceReference ? `<div><dt>Price</dt><dd>${escapeHtml(record.priceReference)}</dd></div>` : ""}${record.feeReference ? `<div><dt>Rental fee</dt><dd>${escapeHtml(record.feeReference)}</dd></div>` : ""}</dl>` : ""}
            <h3>How to operate</h3><p>${escapeHtml(record.operation)}</p>
            ${record.results ? `<h3>Interpreting results</h3><p>${escapeHtml(record.results)}</p>` : ""}<h3>Limitations</h3><p>${escapeHtml(record.limits)}</p></article>
            ${soundGroup ? `<article class="reference-article"><h2>Equipment sounds</h2><div id="soundAudio" class="response-audio-panel" data-sound-group="equipment-cues" data-initial-group="${escapeHtml(soundGroup)}" data-lock-group="true"></div></article>` : record.id === "spirit-box" ? '<article class="reference-article"><h2>Equipment sounds</h2><div id="soundAudio" class="response-audio-panel" data-sound-group="spirit-noise" data-lock-group="true"></div><button type="button" class="secondary-button" data-reference-view="spirit-box">Ghost response examples</button></article>' : record.id === "emf-v" ? `<article class="reference-article"><h2>Equipment sounds</h2><p>${escapeHtml(record.audioNote)}</p></article>` : ""}
            ${record.evidence.map(type => renderEvidenceExamples(type)).join("")}
            <article class="reference-article"><h2>Related guides</h2><div class="profile-link-row">${record.evidence.map(name => `<button type="button" class="secondary-button" data-reference-evidence="${escapeHtml(name)}">${escapeHtml(name)} evidence</button>`).join("")}${buttons}<button type="button" class="secondary-button" data-new-context-note="equipment" data-context-label="${escapeHtml(record.name)}">Add equipment note</button></div>
            </article>`;
    }

    // Response playback is advisory; no automatic evidence or inferred response pairs.
    function renderSpiritBoxReference() {
        const api = window.veilwatchAudioReference;
        if (!api) return '<p class="knowledge-empty">Expanded phrase reference unavailable.</p><div class="phrase-grid">' + knowledge.spiritBox.phrases.map(phrase => `<span>${escapeHtml(phrase)}</span>`).join("") + '</div>';
        const matches = entry => api.matchPhrase(entry, knowledgeUi.phraseQuery, "");
        return `<article class="reference-article"><h2>Things to say</h2><p>Try these phrases while using the Spirit Box.</p><label for="phraseSearch">Find a phrase</label><input id="phraseSearch" type="search" value="${escapeHtml(knowledgeUi.phraseQuery)}" maxlength="300" autocomplete="off"><button type="button" class="secondary-button" id="clearPhraseFilters">Clear</button><p id="phraseCount" role="status">${api.phrases.filter(matches).length} of ${api.phrases.length} shown</p><ul class="plain-phrase-list">${api.phrases.map((entry,index) => `<li data-phrase-index="${index}"${matches(entry) ? "" : " hidden"}>${escapeHtml(entry.text)}</li>`).join("")}</ul><p id="phraseEmpty"${api.phrases.some(matches) ? " hidden" : ""}>No matching phrases.</p></article>
            <article class="reference-article response-audio-panel" id="responseAudio"></article>
            <article class="reference-article"><h2>Response strength</h2><dl class="compact-definition-list"><div><dt>Level 1 · Unintelligible</dt><dd>Nonverbal or unclear sound.</dd></div><div><dt>Level 2 · Single word</dt><dd>One spoken word.</dd></div><div><dt>Level 3 · Full phrase</dt><dd>More than one spoken word.</dd></div></dl><div class="profile-link-row"><button type="button" class="secondary-button" data-reference-evidence="Audio">Audio evidence</button><button type="button" class="secondary-button" data-reference-view="equipment:spirit-box">Spirit Box equipment</button><button type="button" class="secondary-button" data-reference-view="sound-library">More sounds</button></div></article>
            <article class="reference-article"><h2>Skia unique audio responses</h2><p>Reported responses; do not identify a ghost from a single phrase alone.</p><ul class="knowledge-list">${knowledge.spiritBox.skiaUniqueResponses.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul></article>`;
    }

    function renderSoundLibrary() {
        const api = window.veilwatchAudioReference;
        if (!api) return '<p class="knowledge-empty">Sound reference unavailable.</p>';
        const matches = entry => api.matches(entry, knowledgeUi.soundQuery, knowledgeUi.soundGroup);
        return `<article class="reference-article"><h2>Sound reference catalog</h2><p>Browse sound groups and listen to recordings for comparison.</p>
            <div class="ghost-filter-panel"><div><label for="soundSearch">Search sound groups</label><input id="soundSearch" type="search" value="${escapeHtml(knowledgeUi.soundQuery)}" maxlength="300" autocomplete="off"></div><div><label for="soundGroup">Category</label><select id="soundGroup"><option value="">All categories</option>${api.groups.map(group => `<option${group === knowledgeUi.soundGroup ? " selected" : ""}>${escapeHtml(group)}</option>`).join("")}</select></div><button type="button" class="secondary-button" id="clearSoundFilters">Clear filters</button></div>
            <p id="soundCount" class="knowledge-count" role="status">${api.records.filter(matches).length} of ${api.records.length} shown</p>
            <div class="reference-item-grid">${api.records.map(entry => `<button type="button" class="reference-item-card audio-reference-card" data-sound-card="${escapeHtml(entry.id)}" data-reference-view="sound:${escapeHtml(entry.id)}"${matches(entry) ? "" : " hidden"}><strong>${escapeHtml(entry.name)}</strong><span>${escapeHtml(entry.group)}</span></button>`).join("")}</div>
            <p id="soundEmpty" class="knowledge-empty"${api.records.some(matches) ? " hidden" : ""}>No sound groups match these filters.</p></article>`;
    }

    function renderSoundDetail(entry) {
        const labels = {"spirit-box":"Spirit Box reference", "characters":"Character guide", "equipment":"Equipment reference", "mechanics":"Mechanics reference"};
        const playable = ["default", "orphan", "mcgavin", "hans", "skia-default", "skia-orphan", "skia-mcgavin", "skia-hans", "banshee-sample", "footsteps", "heartbeat", "event-cues", "spirit-noise", "equipment-cues"].includes(entry.id);
        return `<article class="reference-article"><button type="button" class="secondary-button" data-reference-view="sound-library">← All sound groups</button><h2>${escapeHtml(entry.name)}</h2><p>${escapeHtml(entry.group)}</p>${playable ? `<div id="soundAudio" class="response-audio-panel" data-sound-group="${escapeHtml(entry.id)}"></div>${entry.id === "footsteps" ? '<p>For repeated cadence comparisons, use Footstep Audio in Paranormal Tracker Tools.</p><button type="button" class="secondary-button" data-route="paranormal-tracker">Paranormal Tracker</button>' : ""}` : '<p>Use the related guide for practical information. Playback is not available here.</p>'}<div class="profile-link-row">${entry.links.map(link => link === "speed" ? '<button type="button" class="secondary-button" data-route="field-tools">Field Tools · Cadence practice</button>' : `<button type="button" class="secondary-button" data-reference-view="${escapeHtml(link)}">${escapeHtml(labels[link])}</button>`).join("")}</div></article>`;
    }

    // Source-graded mechanics; disclosure hides encounter details for spoiler-sensitive users.
    function renderMechanicsGroups(groups) {
        const api = window.veilwatchMechanics;
        if (!api) return '<p class="knowledge-empty">Expanded mechanics reference unavailable.</p>';
        return groups.map(group => `<article class="reference-article"><h2>${escapeHtml(group)}</h2><div class="reference-item-grid">${api.forGroup(group).map(record => `<button type="button" class="reference-item-card" data-reference-view="mechanic:${escapeHtml(record.id)}"><strong>${escapeHtml(record.name)}</strong></button>`).join("")}</div></article>`).join("");
    }

    function renderMechanicRecord(record) {
        const event = ["Sound cue", "Interaction", "Manifestation"].includes(record.group);
        const parent = event ? "ghost-events" : record.group === "Custom difficulty options" ? "difficulty" : record.group === "Hunt cooldown notes" ? "mechanics" : "tarot";
        if (record.group === "Tarot cards" || record.group === "Hanged Man effects") return `<article class="reference-article"><button type="button" class="secondary-button" data-reference-view="tarot">← Back to category</button>${renderTarotCard(record)}</article>`;
        const timing = `${record.cooldown ? `<p>Event cooldown: ${record.cooldown.seconds} s (${record.cooldown.basis === "Inherited default candidate" ? "estimated" : "may vary"}).</p>` : ""}${event ? `<p>Activation limit: ${record.activationLimit ? `${record.activationLimit.count} (${record.activationLimit.basis === "Inherited default candidate" ? "estimated" : "may vary"})` : "Unknown"}.</p><p>${escapeHtml(record.requirements.join("; ") || "No additional requirement established.")}</p>` : ""}`;
        const info = event ? `${timing}<p>Exact activation conditions are unknown. Event cooldown is separate from hunt cooldown.</p>` : `<p>${escapeHtml(record.summary)}</p><p>${record.group === "Hunt cooldown notes" ? "Reported timing. Holy Water prevention is a separate timer; do not add the timers together." : "Check your selected contract settings."}</p>`;
        return `<article class="reference-article"><button type="button" class="secondary-button" data-reference-view="${parent}">← Back to category</button>${event ? `<details><summary>Show encounter details (spoilers)</summary>${info}</details><p>Do not use a cue alone to decide whether a hunt is active.</p><button type="button" class="secondary-button" data-reference-view="sound-library">Sound reference</button>` : info}</article>`;
    }

    const tarotDescriptions = Object.freeze({
        "death": "The exact outcome of drawing Death is uncertain.",
        "the-fool": "May disguise another card. Exact outcome uncertain.",
        "the-hanged-man": "May revive a player with a penalty. See the effects below.",
        "the-star": "Reported to offer revival. Exact conditions are uncertain.",
        "bad-vision": "Impaired vision.", "butter-fingers": "Dropping items.",
        "randomly-scream": "Involuntary screams.", "sleepy": "Sleepiness.",
        "squeaky-feet": "Noisy footsteps.", "no-stamina": "No stamina for 30 seconds (reported duration)."
    });
    function renderTarotCard(record) {
        const isCard = record.group === "Tarot cards";
        return `<article class="tarot-entry">${isCard ? `<img src="./assets/tarot/${escapeHtml(record.id)}.png" alt="${escapeHtml(record.name)} Tarot card" loading="lazy">` : ""}<div><h3>${escapeHtml(record.name)}</h3><p>${escapeHtml(tarotDescriptions[record.id] || record.summary)}</p></div></article>`;
    }
    function renderTarotReference() {
        const api = window.veilwatchMechanics;
        if (!api) return '<p>Tarot guide unavailable.</p>';
        return `<article class="reference-article"><h2>Tarot &amp; Respawn</h2><p>After death, astral choices depend on the contract settings. Respawn can be disabled; available card counts include 2, 3 or 4.</p><button type="button" class="secondary-button" data-reference-view="difficulty">Difficulty options</button></article><article class="reference-article"><h2>Tarot cards</h2><div class="tarot-grid">${api.forGroup("Tarot cards").map(renderTarotCard).join("")}</div></article><article class="reference-article"><h2>Hanged Man effects</h2><div class="tarot-grid">${api.forGroup("Hanged Man effects").map(renderTarotCard).join("")}</div></article>`;
    }

    // Location aliases preserve existing note contexts and search IDs; no map feature.
    function renderReferenceArtwork(record, variant = "card") {
        if (!record?.image) return "";
        // Adjacent card text already names the object; profile art has a descriptive alternative.
        const alt = variant === "card" ? "" : record.name + (record.id === "farm-effigy" ? " item icon" : " location image");
        return `<img class="reference-artwork-${variant}" src="${escapeHtml(record.image)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`;
    }

    function renderLocationIndex() {
        const api = window.veilwatchLocations;
        if (!api) return `<div class="location-reference-grid">${knowledge.locations.map(location => `<article><strong>${escapeHtml(location)}</strong></article>`).join("")}</div>`;
        return `<article class="reference-article"><h2>Location reference</h2><p>Explore contract locations and the training center. Some locations may not be available in every contract. Interactive maps are unavailable.</p><button type="button" class="secondary-button" data-reference-view="artifacts">Browse ethereal artifacts</button></article><div class="reference-item-grid">${api.locations.map(record => `<button type="button" class="reference-item-card" data-reference-view="location:${escapeHtml(record.id)}">${renderReferenceArtwork(record)}<strong>${escapeHtml(record.name)}</strong><small>${record.training ? "Training, not a regular contract" : "Contract reference"}</small><span>${escapeHtml(record.characterName || "Separate training reference")}</span></button>`).join("")}</div>`;
    }

    function renderLinkedFieldNotes(type, label, matches) {
        const notes = (window.tosNotes?.getPersistentNotes() || []).filter(matches);
        return `<article class="reference-article"><h2>My field notes</h2><button type="button" class="secondary-button" data-new-context-note="${escapeHtml(type)}" data-context-label="${escapeHtml(label)}">Add field note</button>${notes.length ? `<div class="context-note-list">${notes.map(note => `<button type="button" data-open-note="${escapeHtml(note.id)}"><strong>${escapeHtml(note.title)}</strong><span>${escapeHtml((note.body || "").slice(0, 150))}</span></button>`).join("")}</div>` : '<p class="knowledge-empty">No linked personal notes yet.</p>'}</article>`;
    }

    function renderArtifactLinks(records) {
        return records.length ? `<div class="reference-item-grid">${records.map(record => `<button type="button" class="reference-item-card" data-reference-view="artifact:${escapeHtml(record.id)}">${renderReferenceArtwork(record)}<strong>${escapeHtml(record.name)}</strong><small>${escapeHtml(record.characterName)}</small></button>`).join("")}</div>` : '<p>No contract artifact association established.</p>';
    }

    function renderLocationProfile(record) {
        const api = window.veilwatchLocations;
        return `<article class="reference-article"><button type="button" class="secondary-button" data-reference-view="locations">← All locations</button>${renderReferenceArtwork(record, "profile")}<p>${record.training ? "Training location." : "Contract location. Availability may vary."}</p><p>Interactive map unavailable.</p>${record.characterId ? `<h2>Associated character</h2><button type="button" class="secondary-button" data-reference-view="character:${escapeHtml(record.characterId)}">${escapeHtml(record.characterName)}</button><p>Location association, not a guaranteed manifestation or species.</p>` : '<p>Training is separate from ordinary contracts.</p>'}</article><article class="reference-article"><h2>Artifact references</h2>${renderArtifactLinks(api.forLocation(record.id))}<p>References do not establish spawn positions or contract requirements.</p></article><article class="reference-article"><h2>Related investigation guides</h2><div class="profile-link-row"><button type="button" class="secondary-button" data-reference-view="cleansing">Cleanse guidance</button><button type="button" class="secondary-button" data-reference-view="ghost-events">Ghost events</button><button type="button" class="secondary-button" data-reference-view="equipment">Equipment</button><button type="button" class="secondary-button" data-route="field-tools">Field Tools</button></div></article>${renderLinkedFieldNotes("location", record.legacy, note => api.noteMatches(record, note))}`;
    }

    function renderArtifactProfile(record) {
        const api = window.veilwatchLocations;
        const label = `Artifact: ${record.name}`;
        return `<article class="reference-article"><button type="button" class="secondary-button" data-reference-view="artifacts">← All artifacts</button>${renderReferenceArtwork(record, "profile")}<p>Item name is descriptive; the in-game name may differ.</p><h2>Associated character</h2><button type="button" class="secondary-button" data-reference-view="character:${escapeHtml(record.characterId)}">${escapeHtml(record.characterName)}</button><h2>Location references</h2><div class="profile-link-row">${record.locationIds.map(id => `<button type="button" class="secondary-button" data-reference-view="location:${escapeHtml(id)}">${escapeHtml(api.getLocation(id).name)}</button>`).join("")}</div><p>Exact spawn positions, quantities and availability are unknown.</p><p>Follow current contract requirements. An association does not mean the item must appear in every investigation.</p><button type="button" class="secondary-button" data-reference-view="cleansing">Cleanse guidance</button><button type="button" class="secondary-button" data-reference-view="equipment:artifact-locator">Artifact locator</button></article>${record.characterId === "nun" ? renderCursedPaperArtwork() : ""}${renderLinkedFieldNotes("reference", label, note => note.context?.type === "reference" && normalizeSearch(note.context.label) === normalizeSearch(label))}`;
    }

    function renderReferenceDetail(view) {
        let title = "Reference";
        let body = "";

        if (view.startsWith("location:")) {
            const record = window.veilwatchLocations?.getLocation(view.slice(9));
            if (!record) return renderReferenceDetail("locations");
            title = record.name;
            body = renderLocationProfile(record);
        } else if (view.startsWith("artifact:")) {
            const record = window.veilwatchLocations?.getArtifact(view.slice(9));
            if (!record) return renderReferenceDetail("artifacts");
            title = record.name;
            body = renderArtifactProfile(record);
        } else if (view.startsWith("mechanic:")) {
            const record = window.veilwatchMechanics?.get(view.slice(9));
            if (!record) return renderReferenceDetail("mechanics");
            title = record.name;
            body = renderMechanicRecord(record);
        } else if (view.startsWith("sound:")) {
            const record = window.veilwatchAudioReference?.get(view.slice(6));
            if (!record) return renderReferenceDetail("sound-library");
            title = record.name;
            body = renderSoundDetail(record);
        } else if (view.startsWith("equipment:")) {
            const record = window.veilwatchEquipment?.get(view.slice(10));
            if (!record) return renderReferenceDetail("equipment");
            title = record.name;
            body = renderEquipmentProfile(record);
        } else if (view.startsWith("character:")) {
            const record = window.veilwatchCharacters?.get(view.slice(10));
            if (!record) return renderReferenceDetail("characters");
            title = record.name;
            body = renderCharacterProfile(record);
        } else if (view.startsWith("evidence:")) {
            const name = view.slice(9);
            const entry = knowledge.evidence.find((item) => item.name === name);
            if (entry) {
                title = entry.name;
                body = renderEvidenceReference(entry);
            } else {
                knowledgeUi.referenceView = "evidence";
                return renderReferenceDetail("evidence");
            }
        } else {
            switch (view) {
                case "cheat-sheet":
                    title = "Cheat Sheet";
                    body = `<article class="reference-article field-reference-card">
                        <h2>Veilwatch Field Reference</h2>
                        <p>Ghost speeds, interactions, evidence and hunt timing, aligned with the Paranormal Tracker. Use the buttons below to download the sheet or open the readable full-size viewer.</p>
                        <div class="profile-link-row">
                            <button type="button" class="secondary-button field-reference-action" onclick="window.veilwatchCheatSheet.download(event)">Download Cheat Sheet (PNG)</button>
                            <button type="button" class="secondary-button field-reference-action" onclick="window.veilwatchCheatSheet.openViewer(event)">Open full size</button>
                            <span class="sheet-download-status" data-sheet-status role="status"></span>
                        </div>
                        <img class="field-reference-image" src="./trackers/paranormal-tracker/Veilwatch_Field_Reference.png" alt="Veilwatch illustrated ghost identification cheat sheet, including evidence assignments, ghost behaviors, speeds and hunt timing." loading="lazy" decoding="async">
                    </article>`;
                    break;
                case "evidence":
                    title = "Evidence";
                    const guideOrder = window.veilwatchEvidenceGuide.order;
                    const orderedEvidence = guideOrder.map((type) => knowledge.evidence.find((entry) => entry.cleanseName === type)).filter(Boolean);
                    body = `<div class="reference-item-grid">${orderedEvidence.map((entry) => `
                        <button type="button" class="reference-item-card" data-reference-evidence="${escapeHtml(entry.name)}">
                            ${renderEvidenceIcon(entry.cleanseName)}<strong>${escapeHtml(entry.name)}</strong>
                            <span>Identify: ${escapeHtml(window.veilwatchEvidenceGuide.get(entry.cleanseName).identify)}</span>
                            <small>Affixer Matrix: ${escapeHtml(entry.cleanseName)}</small>
                        </button>`).join("")}</div>`;
                    break;
                case "behaviors":
                    title = "Behaviors";
                    body = `<div class="reference-stack">${knowledge.behaviors.map((item) => `<article class="reference-article"><h3>${escapeHtml(item.name)}</h3><div class="chip-row">${item.states.map((state) => `<span class="knowledge-chip">${escapeHtml(state)}</span>`).join("")}</div></article>`).join("")}</div>`;
                    break;
                case "spirit-box":
                    title = "Spirit Box";
                    body = renderSpiritBoxReference();
                    break;
                case "sound-library":
                    title = "Paranormal Sound Library";
                    body = renderSoundLibrary();
                    break;
                case "cleansing":
                    title = "Cleansing";
                    body = knowledge.cleansing.fieldNotes.map((group) => `<article class="reference-article"><h3>${escapeHtml(group.title)}</h3><ul class="knowledge-list">${group.items.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul></article>`).join("");
                    break;
                case "equipment": {
                    title = "Equipment";
                    const groups = knowledge.cleansing.fieldNotes.filter((group) => /Affixer|Scan Status|System, Logic/i.test(group.title));
                    body = renderEquipmentIndex() + `<article class="reference-article"><h2>Affixer field notes</h2></article>` + groups.map((group) => `<article class="reference-article"><h3>${escapeHtml(group.title)}</h3><ul class="knowledge-list">${group.items.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul></article>`).join("");
                    break;
                }
                case "tarot":
                    title = "Tarot & Respawn";
                    body = renderTarotReference();
                    break;
                case "ghost-events":
                    title = "Ghost Events";
                    body = `<article class="reference-article"><h2>Ghost encounters</h2><p>Browse encounter types. Exact duration and activation conditions may vary. An event is not necessarily a hunt.</p></article>${renderMechanicsGroups(["Manifestation", "Interaction", "Sound cue"])}`;
                    break;
                case "difficulty":
                    title = "Difficulty";
                    body = `<article class="reference-article"><h2>Standard versus custom</h2><p>Standard difficulties include Training, Novice, Intermediate, Expert and Master. Reported real/diminishing evidence counts include 3/0, 2/1 and 1/2. Check your contract settings; zero-evidence contracts may not have forced evidence.</p><p>Browse custom difficulty options below. Changing your contract settings must be done in the game.</p></article>${renderMechanicsGroups(["Custom difficulty options"])}`;
                    break;
                case "mechanics":
                    title = "Mechanics";
                    body = `<article class="reference-article"><h2>Hunts and player status</h2><p>Ordinary hunt cooldown, Holy Water disorientation during a hunt, and prevention of a subsequent hunt are separate timers. Reported disorientation lasts 3 or 5 seconds. Reported hunt prevention is 120 seconds for Demon/Wisp and 90 seconds for Tariaksuq; exact timing may vary.</p><p>Higher heart rate increases hunt likelihood. Exact hunt probability and recovery rates are unknown. Use the timings below as estimates.</p><div class="profile-link-row"><button type="button" class="secondary-button" data-reference-view="difficulty">Difficulty</button><button type="button" class="secondary-button" data-reference-view="equipment:holy-water">Holy Water</button><button type="button" class="secondary-button" data-route="field-tools">Field Tools</button></div></article>${renderMechanicsGroups(["Hunt cooldown notes"])}<div class="reference-stack">${knowledge.mechanics.map((item) => `<article class="reference-article"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`).join("")}${knowledge.heartRateRanges.length ? `<article class="reference-article"><h3>Heart Rate Status Ranges</h3><ul class="knowledge-list">${knowledge.heartRateRanges.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul></article>` : ""}</div>`;
                    break;
                case "characters":
                    title = "Characters & Appearances";
                    body = renderCharacterIndex();
                    break;
                case "locations":
                    title = "Locations";
                    body = renderLocationIndex();
                    break;
                case "artifacts":
                    title = "Ethereal Artifacts";
                    body = `<article class="reference-article"><h2>Associated objects</h2><p>Browse objects associated with characters. Follow your current Cleanse objectives; not every item will appear in every contract.</p></article>${window.veilwatchLocations ? renderArtifactLinks(window.veilwatchLocations.artifacts) : '<p>Artifact reference unavailable.</p>'}`;
                    break;
                case "special":
                    title = "Special References";
                    body = `<article class="reference-article"><h3>Iblis Shapeshifting Information</h3><p>Reported appearance changes; exact triggers are unknown. <button type="button" class="secondary-button" data-reference-view="characters">Open character guide</button></p><ul class="knowledge-list">${knowledge.specialReferences.iblisShapeshifting.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul></article><article class="reference-article"><h3>Skia Unique Audio Responses</h3><ul class="knowledge-list">${knowledge.spiritBox.skiaUniqueResponses.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul></article>`;
                    break;
                default:
                    knowledgeUi.referenceView = null;
                    return renderReference();
            }
        }

        return `
            <section class="knowledge-screen reference-detail" aria-labelledby="screenHeading">
                <header class="profile-header">
                    <button class="knowledge-back" type="button" data-knowledge-back="reference">← Reference</button>
                    <span class="eyebrow">Reference</span>
                    <h1 id="screenHeading">${escapeHtml(title)}</h1>
                </header>
                <div class="reference-detail-body">${body}</div>
            </section>
        `;
    }

    // Reference artwork is illustrative of the evidence category or shared artifact group.
    const evidenceArtwork = Object.freeze({
        "EMF": "./assets/evidence-icons/emf.png",
        "Thermal": "./assets/evidence-icons/thermal.png",
        "Radiation": "./assets/evidence-icons/radiation.png",
        "UV": "./assets/evidence-icons/uv.png",
        "Audio": "./assets/evidence-icons/audio.png",
        "Writing": "./assets/evidence-icons/writing.png",
        "Ghost Orb": "./assets/evidence-icons/orb.png"
});
    function renderEvidenceIcon(type) {
        const src = evidenceArtwork[type];
        return typeof src === "string" ? `<img class="reference-evidence-icon" src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" width="64" height="64">` : "";
    }

    function renderCursedPaperArtwork() {
        const images = [{"src": "./assets/artifacts/illustration-1.png", "label": "Illustrated figure"}, {"src": "./assets/artifacts/illustration-2.png", "label": "Geometric markings"}, {"src": "./assets/artifacts/illustration-3.png", "label": "Written markings and illustration"}];
        return `<article class="reference-article"><h2>Cursed paper illustrations</h2><p>Compare these designs when searching for Abigail's papers. The illustrations are shared references, not a guide to which numbered paper you have found.</p><div class="evidence-example-grid">${images.map(image => `<figure><img src="${image.src}" alt="${image.label}" loading="lazy" decoding="async"><figcaption>${image.label}</figcaption></figure>`).join("")}</div></article>`;
    }

    function renderEvidenceReference(entry) {
        const guide = window.veilwatchEvidenceGuide.get(entry.cleanseName);
        const levels = entry.cleanseLevels?.length
            ? `<ol class="evidence-level-list">${entry.cleanseLevels.map((level) => `<li><strong>Level ${escapeHtml(level.level)}</strong><span>${escapeHtml(level.text)}${guide?.nativeRanges ? ` · Game display: ${escapeHtml(guide.nativeRanges[level.level - 1])}` : ""}</span></li>`).join("")}</ol>`
            : '<p class="knowledge-empty">No Affixer Matrix level data is listed for this evidence.</p>';
        return `
            <div class="reference-stack">
                <article class="reference-article">
                    <div class="reference-evidence-heading">${renderEvidenceIcon(entry.cleanseName)}<h3>Paranormal Tracker Identify Reference</h3></div>
                    <dl class="compact-definition-list">
                        <div><dt>Tracker label</dt><dd>${escapeHtml(entry.identifyLabel)}</dd></div>
                        ${guide ? `<div><dt>Identify threshold</dt><dd>${escapeHtml(guide.identify)}</dd></div>` : ""}
                        <div><dt>Diminishing allowed</dt><dd>${entry.diminishingAllowed ? "Yes" : "No"}</dd></div>
                        <div><dt>Voice aliases</dt><dd>${entry.aliases.map(escapeHtml).join(", ")}</dd></div>
                    </dl>
                </article>
                <article class="reference-article">
                    <h3>Affixer Matrix Cleanse Reference: ${escapeHtml(entry.cleanseName)}</h3>
                    ${levels}
                    ${guide ? `<p>${escapeHtml(guide.note)}</p>` : ""}
                    <button class="secondary-button" type="button" data-route="affixer-matrix">Open Affixer Matrix</button>
                </article>
                ${renderEvidenceExamples(entry.cleanseName)}
                ${entry.name === "Audio" ? `<article class="reference-article"><h3>Audio reference</h3><div class="profile-link-row"><button type="button" class="secondary-button" data-reference-view="spirit-box">Spirit Box phrases</button><button type="button" class="secondary-button" data-reference-view="sound-library">Sound library</button></div></article>` : ""}
                ${window.veilwatchEquipment ? `<article class="reference-article"><h3>Related equipment</h3><div class="profile-link-row">${window.veilwatchEquipment.forEvidence(entry.name).map(record => `<button class="secondary-button" type="button" data-reference-view="equipment:${escapeHtml(record.id)}">${escapeHtml(record.name)}</button>`).join("")}</div></article>` : ""}
            </div>
        `;
    }


        function renderProtectedTracker(route, label) {
        return `
            <section class="tracker-screen" aria-label="${label}">
                <div class="tracker-frame-mount" data-tracker-mount="${route}"></div>

                <div class="tracker-shell-controls" aria-label="Veilwatch controls">
                    <button class="tracker-shell-button" type="button" data-route="home">Home</button>
                    <details class="tracker-tools-menu">
                        <summary class="tracker-shell-button">Tools</summary>
                        <div class="tracker-tools-panel">
                            <button type="button" data-investigation-notes="${route}">Investigation Notes</button>
                            <button type="button" data-route="field-tools">Field Tools · Speed Guide</button>
                            <button type="button" data-route="notes">My Notes</button>
                            <button type="button" data-route="encyclopedia">Ghost Encyclopedia</button>
                            <button type="button" data-route="reference">Reference</button>
                            <button type="button" data-route="search">Global Search</button>
                            <button type="button" data-route="settings">Settings</button>
                        </div>
                    </details>
                </div>
            </section>
        `;
    }

        function renderSettings() {
        const settings = storage.getSettings();
        return `
            <section class="screen-card settings-screen" aria-labelledby="screenHeading">
                <span class="eyebrow">Veilwatch preferences</span>
                <h1 id="screenHeading">Settings</h1>
                <p class="settings-intro">Choose how Veilwatch starts, looks, installs, and manages your data.</p>

                <div class="settings-category-nav" role="group" aria-label="Settings categories">
                    <button type="button" data-settings-category="preferences" aria-pressed="true" aria-controls="settingsForm">Preferences</button>
                    <button type="button" data-settings-category="install" aria-pressed="false" aria-controls="settingsInstall">Install</button>
                    <button type="button" data-settings-category="data" aria-pressed="false" aria-controls="settingsBackup settingsReset">Data &amp; Recovery</button>
                    <button type="button" data-settings-category="about" aria-pressed="false" aria-controls="settingsAbout">About</button>
                </div>
                <form id="settingsForm" class="settings-form" data-settings-panel="preferences">
                    <section class="settings-section" aria-labelledby="startupSettingsHeading">
                        <div class="settings-section__heading">
                            <span class="eyebrow">Startup</span>
                            <h2 id="startupSettingsHeading">Launch Behavior</h2>
                        </div>

                        <div class="setting-group">
                            <label for="startupRoute">Open app to</label>
                            <select id="startupRoute" name="startupRoute">
                                <option value="home">Home</option>
                                <option value="paranormal-tracker">Paranormal Tracker</option>
                                <option value="affixer-matrix">Affixer Matrix</option>
                                <option value="encyclopedia">Ghost Encyclopedia</option>
                                <option value="field-tools">Field Tools</option>
                                <option value="reference">Reference</option>
                                <option value="notes">My Notes</option>
                            </select>
                        </div>
                    </section>

                    <section class="settings-section" aria-labelledby="appearanceSettingsHeading">
                        <div class="settings-section__heading">
                            <span class="eyebrow">Appearance</span>
                            <h2 id="appearanceSettingsHeading">Appearance</h2>
                        </div>

                        <div class="setting-group">
                            <label for="themeSelect">Color theme</label>
                            <select id="themeSelect" name="theme">
                                <option value="midnight">Midnight</option>
                                <option value="blue-hour">Blue Hour</option>
                                <option value="ash">Ash</option>
                                <option value="blood-moon">Blood Moon</option>
                                <option value="violet-veil">Violet Veil</option>
                                <option value="ectoplasm">Ectoplasm</option>
                                <option value="candlelight">Candlelight</option>
                                <option value="forest-haunt">Forest Haunt</option>
                                <option value="sepia">Antique Sepia</option>
                                <option value="neon-occult">Neon Occult</option>
                                <option value="ghost-light">Ghost Light</option>
                                <option value="moonlit-rose">Moonlit Rose</option>
                                <option value="storm-signal">Storm Signal</option>
                                <option value="graveyard-moss">Graveyard Moss</option>
                                <option value="ember-glow">Ember Glow</option>
                                <option value="arcane-gold">Arcane Gold</option>
                                <option value="high-contrast">High Contrast</option>
                            </select>
                        </div>

                        <label class="toggle-row">
                            <input id="reducedMotion" name="reducedMotion" type="checkbox">
                            <span>
                                <strong>Reduce motion</strong>
                                <small>Reduces decorative transitions and motion.</small>
                            </span>
                        </label>

                        <label class="toggle-row">
                            <input id="largerText" name="largerText" type="checkbox">
                            <span>
                                <strong>Larger text</strong>
                                <small>Increases text size in Veilwatch menus, reference pages, and settings.</small>
                            </span>
                        </label>

                        <div class="settings-actions">
                            <button class="primary-button" type="submit">Save Settings</button>
                            <button class="secondary-button" id="resetSettings" type="button">Reset Settings</button>
                        </div>
                        <p id="settingsStatus" class="status-message" role="status" aria-live="polite"></p>
                    </section>
                </form>

                <section class="settings-section" id="settingsInstall" data-settings-panel="install" aria-labelledby="installSettingsHeading" hidden>
                    <div class="settings-section__heading">
                        <span class="eyebrow">Install</span>
                        <h2 id="installSettingsHeading">Install Veilwatch</h2>
                        <p id="installSupportText">Install Veilwatch for faster launching, app-style navigation, and offline access when hosted from a supported web server.</p>
                    </div>

                    <div class="backup-actions">
                        <button class="primary-button" id="installAppButton" type="button">Install App</button>
                        <button class="secondary-button" id="installHelpButton" type="button">Installation Help</button>
                    </div>
                    <p id="installStatus" class="status-message" role="status" aria-live="polite"></p>

                    <div id="installHelpCard" class="backup-import-card" hidden>
                        <div id="installInstructions" class="setting-help"></div>
                    </div>
                </section>

                <section class="settings-section" id="settingsBackup" data-settings-panel="data" aria-labelledby="backupSettingsHeading" hidden>
                    <div class="settings-section__heading">
                        <span class="eyebrow">Data</span>
                        <h2 id="backupSettingsHeading">Backup & Restore</h2>
                        <p>Full backups include Veilwatch settings, My Notes, both saved tracker sessions and temporary investigation notes. They do not include footstep comparisons, which have a separate backup below. Download both backups before resetting or moving to another device. Legacy recovery exports remain separate. Close other Veilwatch tabs before restoring.</p>
                    </div>

                    <div class="backup-actions">
                        <button class="primary-button" id="exportBackup" type="button">Export Backup</button>
                        <button class="secondary-button" id="exportNotesOnly" type="button">Export Notes Only</button>
                    </div>

                    <div class="backup-import-card" aria-labelledby="footstepBackupHeading">
                        <h3 id="footstepBackupHeading">Footstep Comparisons</h3>
                        <p>Save or restore your personal speed references and playback preferences separately from investigations and notes.</p>
                        <button class="secondary-button" id="exportFootstepProfile" type="button">Download Saved Comparisons</button>
                        <label class="file-picker-label" for="restoreFootstepProfile">Restore comparison backup</label>
                        <input id="restoreFootstepProfile" type="file" accept=".json,application/json">
                        <p id="footstepBackupStatus" class="status-message" role="status" aria-live="polite"></p>
                    </div>

                    <div class="backup-import-card" id="legacyRecoveryCard" hidden>
                        <p id="legacyRecoveryStatus" class="setting-help" role="status"></p>
                        <button class="secondary-button" id="exportLegacyRecovery" type="button">Export Legacy Recovery</button>
                        <p class="setting-help">Recovery files contain original stored values. They are private and cannot be imported through the normal backup picker. Valid locally archived sessions or notes can be restored only into empty destinations; the archive is retained.</p>
                        <label for="legacyRecoveryChoice" class="file-picker-label">Restore local archive</label>
                        <select id="legacyRecoveryChoice" disabled><option value="">Select a compatible record</option></select>
                        <button class="secondary-button" id="restoreLegacyRecovery" type="button" disabled>Restore Into Empty Slot</button>
                        <p class="status-message" id="legacyRestoreStatus" role="status"></p>
                    </div>
                    <div class="backup-import-card">
                        <label class="file-picker-label" for="backupFile">Choose backup file</label>
                        <input id="backupFile" type="file" accept=".json,application/json">
                        <p id="backupValidationStatus" class="status-message" role="status" aria-live="polite">No backup selected.</p>

                        <div id="backupSummary" class="backup-summary" hidden></div>

                        <fieldset id="backupImportMode" class="backup-mode" disabled>
                            <legend>Import mode</legend>
                            <label>
                                <input type="radio" name="backupMode" value="merge" checked>
                                <span><strong>Merge</strong><small>Keep current My Notes and add the backup. Conflicting notes are kept separately. Full backups restore settings; investigations remain unchanged.</small></span>
                            </label>
                            <label>
                                <input type="radio" name="backupMode" value="replace">
                                <span><strong>Replace</strong><small>Replace current My Notes. Full backups restore settings. Backups that include investigations also replace both saved sessions and temporary notes, clearing sessions that were empty in the backup.</small></span>
                            </label>
                        </fieldset>

                        <button class="primary-button" id="importBackup" type="button" disabled>Import Backup</button>
                        <p id="backupImportStatus" class="status-message" role="status" aria-live="polite"></p>
                    </div>
                </section>

                <section class="settings-section settings-section--danger" id="settingsReset" data-settings-panel="data" aria-labelledby="dataManagementHeading" hidden>
                    <div class="settings-section__heading">
                        <span class="eyebrow">Data management</span>
                        <h2 id="dataManagementHeading">Reset & Delete</h2>
                        <p>Reset preferences and permanent notes separately.</p>
                    </div>

                    <div class="danger-action-list">
                        <div class="danger-action-row">
                            <div>
                                <strong>Delete Persistent Notes</strong>
                                <p>Deletes every item in My Notes. Tracker state and settings are not affected.</p>
                            </div>
                            <button class="danger-button" id="deletePersistentNotes" type="button">Delete My Notes</button>
                        </div>

                        <div class="danger-action-row danger-action-row--strong">
                            <div>
                                <strong>Full App Reset</strong>
                                <p>Resets Veilwatch settings, persistent notes, both investigation notes, saved Paranormal Tracker/Affixer Matrix investigation sessions, personal footstep comparisons and preferences, and archived legacy recovery records.</p>
                            </div>
                            <button class="danger-button" id="fullAppReset" type="button">Full App Reset</button>
                        </div>
                    </div>
                    <p id="dataManagementStatus" class="status-message" role="status" aria-live="polite"></p>
                </section>

                <section class="settings-section" id="settingsAbout" data-settings-panel="about" aria-labelledby="aboutSettingsHeading" hidden>
                    <div class="settings-section__heading">
                        <span class="eyebrow">About</span>
                        <h2 id="aboutSettingsHeading">Veilwatch</h2>
                    </div>
                    <dl class="settings-about-grid settings-about-grid--compact">
                        <div><dt>Version</dt><dd>${escapeHtml(config.version)}</dd></div>
                        <div><dt>Game information</dt><dd>Some values are estimates and may change with game updates.</dd></div>
                        
                        <div><dt>Privacy</dt><dd>Local settings and notes. No Veilwatch account required.</dd></div>
                    </dl>
                    <h3>What's New</h3>
                    <ul class="knowledge-list">
                        <li>Expanded the Affixer Matrix Audio Reference to include all ghost response recordings, and clarified Iblis appearance observations for all locations.</li>
                        <li>Fixed local-file Cheat Sheet downloads and audio playback; simplified special recording labels.</li>
                        <li>Centralized the Map Picker and real-world lore, simplified Affixer Matrix notes, expanded Unique Ghost Responses, and improved Cheat Sheet downloads and zoom controls.</li>
                        <li>Improved the Paranormal Tracker Expand All card layout.</li>
                        <li>Updated the downloadable Veilwatch Cheat Sheet with clearer wording and a more concise field reference.</li>
                        <li>Corrected Wisp base and line-of-sight speed to Slow, with faster movement in light.</li>
                        <li>Both investigation trackers in one companion, with candidate explanations, evidence guides and preserved investigation state.</li>
                        <li>Expanded ghost, character, equipment, location, artifact and gameplay references, with search and related entries.</li>
                        <li>Playable Spirit Box responses, grouped by ordinary evidence level and special responses, plus a wider Sound Library and authentic footstep samples.</li>
                        <li>Immediately playable speed and surface footstep comparisons, individual sound clips, optional tap-to-measure cadence, personal profiles and separate comparison backups.</li>
                        <li>Expanded practical equipment guides, missing device entries, individual equipment sound buttons, more authentic interaction sounds and selectable footstep comparison duration.</li>
                        <li>Updated UV markings, writing and orb examples in the relevant equipment guides, plus Generic Flashlight artwork and KII EMF tone examples.</li>
                        <li>Improved settings, local notes, recovery safeguards and offline support.</li>
                    </ul>
                    <h3>Reference limitations</h3>
                    <p class="setting-help">Game information may change with updates. UV markings may look different during an investigation. Ordinary Spirit Box levels follow the number of spoken words; special response pools may behave differently. Footstep playback estimates timing using 1 meter per step. Personal timing can improve comparisons. Do not identify a ghost by sound alone. Use multiple clues during investigations.</p>
                    <p class="setting-help">Equipment prices may change.</p>
                    <h3>Rights &amp; Permissions</h3>
                    <p class="setting-help">Created by <a href="https://linktr.ee/p8riot" target="_blank" rel="noopener noreferrer">p8riot</a>. Built using the p8Core App Builder.</p>
                    <p class="setting-help">An affiliate of <a href="https://www.youtube.com/@themidnightwirehq" target="_blank" rel="noopener noreferrer">The Midnight Wire HQ</a>.</p>
                    <p class="setting-help">Report app issues by tagging <strong>@p8riot</strong> in the official <a href="https://discord.gg/pXdu4szwaA" target="_blank" rel="noopener noreferrer">The Other Side Discord Server</a>.</p>
                    <p class="setting-help"><strong>Unofficial fan-made app.</strong> Veilwatch is an independent fan project and is not affiliated with, sponsored by, or endorsed by The Other Side, its developers, publishers, or rights holders. All game-related names, trademarks, artwork, and other third-party materials belong to their respective owners.</p>
                    <p class="setting-help"><strong>Rights and permissions.</strong> Original Veilwatch materials &copy; 2026 p8riot. All rights reserved. No permission is granted to copy, reproduce, modify, redistribute, republish, sell, or commercially exploit Veilwatch or its original code, design, or content without prior written permission, except as permitted by law or an applicable license.</p>
                </section>
            </section>
        `;
    }

    function renderNotes() {
        return `
            <section class="notes-screen" aria-labelledby="screenHeading">
                <header class="notes-heading">
                    <div>
                        <span class="eyebrow">Saved locally</span>
                        <h1 id="screenHeading">My Notes</h1>
                        <p>Permanent personal notes that survive Paranormal Tracker and Affixer Matrix resets.</p>
                    </div>
                    <button class="primary-button" id="newNoteButton" type="button">New Note</button>
                </header>

                <div class="notes-workspace">
                    <aside class="notes-sidebar" aria-label="Saved notes">
                        <label class="notes-search-label" for="notesSearch">Search my notes</label>
                        <input id="notesSearch" class="notes-search" type="search" placeholder="Search titles, text or context" autocomplete="off">
                        <div id="notesList" class="notes-list"></div>
                    </aside>

                    <section class="note-editor" aria-labelledby="noteEditorHeading">
                        <div class="note-editor-heading">
                            <div>
                                <span class="eyebrow">Persistent note</span>
                                <h2 id="noteEditorHeading">New Note</h2>
                            </div>
                            <span id="noteDirtyStatus" class="note-dirty-status" aria-live="polite"></span>
                        </div>

                        <form id="noteForm" class="note-form">
                            <input id="noteId" name="noteId" type="hidden">

                            <label for="noteTitle">Title</label>
                            <input id="noteTitle" name="title" type="text" maxlength="180" placeholder="Note title">

                            <div class="note-context-grid">
                                <div>
                                    <label for="noteContextType">Related to</label>
                                    <select id="noteContextType" name="contextType">
                                        <option value="general">General</option>
                                        <option value="ghost">Ghost</option>
                                        <option value="evidence">Evidence</option>
                                        <option value="location">Location</option>
                                        <option value="reference">Reference</option>
                                        <option value="mechanics">Mechanics</option>
                                        <option value="equipment">Equipment</option>
                                    </select>
                                </div>
                                <div>
                                    <label for="noteContextLabel">Related item</label>
                                    <input id="noteContextLabel" name="contextLabel" type="text" maxlength="160" placeholder="Optional name or topic">
                                </div>
                            </div>

                            <label for="noteBody">Note</label>
                            <textarea id="noteBody" name="body" rows="14" maxlength="50000" placeholder="Write your note..."></textarea>

                            <div class="note-actions">
                                <button class="primary-button" type="submit">Save Note</button>
                                <button class="secondary-button" id="deleteNoteButton" type="button" disabled>Delete Note</button>
                            </div>
                            <p id="noteStatus" class="status-message" role="status" aria-live="polite"></p>
                        </form>
                    </section>
                </div>
            </section>
        `;
    }

    function searchFilterButton(value, label) {
        const active = searchUi.filter === value;
        return `<button type="button" class="search-filter${active ? " search-filter--active" : ""}" data-search-filter="${value}" aria-pressed="${active}">${label}</button>`;
    }

    function searchResultButton(result) {
        const sourceClass = result.source === "personal"
            ? " search-result--personal"
            : (result.source === "community" ? " search-result--community" : "");
        const sourceLabel = result.source === "personal"
            ? "My Notes"
            : (result.source === "community" ? "Community Resource" : "Game & Companion Reference");
        return `
            <button type="button" class="search-result${sourceClass}" data-search-result-id="${escapeHtml(result.id)}">
                <span class="search-result__topline">
                    <strong>${escapeHtml(result.title)}</strong>
                    <span class="search-result__type">${escapeHtml(result.group)}</span>
                </span>
                ${result.subtitle ? `<span class="search-result__subtitle">${escapeHtml(result.subtitle)}</span>` : ""}
                <span class="search-result__source">${sourceLabel}</span>
            </button>
        `;
    }

    function searchResultsMarkup(results, query) {
        if (!query.trim()) {
            const counts = searchApi?.counts?.() || { official: 0, community: 0, personal: 0 };
            return `
                <div class="search-empty-state">
                    <strong>Search The Other Side</strong>
                    <p>Search ghosts, evidence, behaviors, Spirit Box material, cleansing, equipment, mechanics, locations, the community wiki, and your persistent notes.</p>
                    <span>${counts.official} reference entries${counts.community ? ` · ${counts.community} community resource` : ""}${counts.personal ? ` · ${counts.personal} personal notes available` : ""}</span>
                </div>
            `;
        }

        if (!results.length) {
            return '<p class="knowledge-empty">No results match this search and filter.</p>';
        }

        const official = results.filter((item) => item.source === "official");
        const community = results.filter((item) => item.source === "community");
        const personal = results.filter((item) => item.source === "personal");
        const sections = [];

        if (official.length) {
            const groups = new Map();
            official.forEach((item) => {
                if (!groups.has(item.group)) groups.set(item.group, []);
                groups.get(item.group).push(item);
            });

            const groupMarkup = [...groups.entries()].map(([group, items]) => `
                <section class="search-result-group" aria-label="${escapeHtml(group)}">
                    <h3>${escapeHtml(group)}</h3>
                    <div class="search-result-list">${items.map(searchResultButton).join("")}</div>
                </section>
            `).join("");

            sections.push(`
                <section class="search-source-section search-source-section--official" aria-labelledby="officialSearchHeading">
                    <div class="search-source-heading">
                        <h2 id="officialSearchHeading">Game &amp; Companion Reference</h2>
                        <span>${official.length} result${official.length === 1 ? "" : "s"}</span>
                    </div>
                    ${groupMarkup}
                </section>
            `);
        }

        if (community.length) {
            sections.push(`
                <section class="search-source-section search-source-section--community" aria-labelledby="communitySearchHeading">
                    <div class="search-source-heading">
                        <h2 id="communitySearchHeading">Community Resource</h2>
                        <span>${community.length} result${community.length === 1 ? "" : "s"}</span>
                    </div>
                    <div class="search-result-list">${community.map(searchResultButton).join("")}</div>
                </section>
            `);
        }

        if (personal.length) {
            sections.push(`
                <section class="search-source-section search-source-section--personal" aria-labelledby="personalSearchHeading">
                    <div class="search-source-heading">
                        <h2 id="personalSearchHeading">My Notes</h2>
                        <span>${personal.length} result${personal.length === 1 ? "" : "s"}</span>
                    </div>
                    <div class="search-result-list">${personal.map(searchResultButton).join("")}</div>
                </section>
            `);
        }

        return sections.join("");
    }

    function renderSearch() {
        if (!searchApi) {
            return placeholder("Global Search", "Search is unavailable in this browser session.", "Search unavailable");
        }

        searchUi.results = searchApi.query(searchUi.query, { filter: searchUi.filter });

        return `
            <section class="search-screen" aria-labelledby="screenHeading">
                <header class="knowledge-heading">
                    <div>
                        <span class="eyebrow">Search Veilwatch</span>
                        <h1 id="screenHeading">Global Search</h1>
                        <p>Search ghosts, evidence, references, locations, the community wiki, and your persistent notes.</p>
                    </div>
                </header>

                <div class="global-search-toolbar">
                    <label for="globalSearchInput">Search</label>
                    <div class="global-search-input-row">
                        <input id="globalSearchInput" type="search" value="${escapeHtml(searchUi.query)}" placeholder="Ghost, evidence, wiki, nena, mechanic, location or note..." autocomplete="off" spellcheck="false">
                        <button id="clearGlobalSearch" class="secondary-button" type="button">Clear</button>
                    </div>
                    <div class="search-filter-row" aria-label="Search filters">
                        ${searchFilterButton("all", "All")}
                        ${searchFilterButton("ghost", "Ghosts")}
                        ${searchFilterButton("evidence", "Evidence")}
                        ${searchFilterButton("reference", "Reference")}
                        ${searchFilterButton("location", "Locations")}
                        ${searchFilterButton("note", "My Notes")}
                    </div>
                    <p id="globalSearchStatus" class="search-status" role="status" aria-live="polite"></p>
                </div>

                <div id="globalSearchResults" class="global-search-results">
                    ${searchResultsMarkup(searchUi.results, searchUi.query)}
                </div>
            </section>
        `;
    }

    function renderMaps() {
        return renderReferenceDetail("locations");
    }

    function contentForRoute(route) {
        switch (route) {
            case "home":
                return renderHome();
            case "paranormal-tracker":
                return renderProtectedTracker("paranormal-tracker", "Paranormal Tracker");
            case "affixer-matrix":
                return renderProtectedTracker("affixer-matrix", "Affixer Matrix");
            case "encyclopedia":
                return renderEncyclopedia();
            case "field-tools":
                return renderFieldTools();
            case "reference":
                return renderReference();
            case "search":
                return renderSearch();
            case "notes":
                return renderNotes();
            case "maps":
                return renderMaps();
            case "settings":
                return renderSettings();
            default:
                return renderHome();
        }
    }

    // ============================================================================
    // [JS-06] RENDERING + NAVIGATION STATE
    // ============================================================================


    function injectSharedReturnControl(route, main) {
        if (!sharedOriginRoute || route === "home" || route === "paranormal-tracker" || route === "affixer-matrix") {
            return;
        }

        const label = sharedOriginRoute === "paranormal-tracker" ? "Paranormal Tracker" : "Affixer Matrix";
        const bar = document.createElement("div");
        bar.className = "shared-return-bar";
        bar.innerHTML = `
            <span>Opened from ${label}</span>
            <button type="button">Return to ${label}</button>
        `;
        const button = bar.querySelector("button");
        button.addEventListener("click", () => {
            const target = sharedOriginRoute;
            sharedOriginRoute = null;
            navigate(target);
        });
        main.prepend(bar);
    }

    // Conflict notices never replace the mounted tracker or an unsaved editor.
    function renderTrackerConflictNotice() {
        const conflicts = trackerHost?.getConflicts?.() || [];
        if (!conflicts.length) return;
        const main = document.querySelector("#appMain");
        if (!main) return;
        let notice = document.querySelector("#trackerConflictNotice");
        if (!notice) {
            notice = document.createElement("section");
            notice.id = "trackerConflictNotice";
            notice.className = "tracker-conflict-notice";
            notice.setAttribute("aria-label", "Investigation storage warning");
            const message = document.createElement("p");
            message.setAttribute("role", "alert");
            message.textContent = "Investigation saving paused. Another tab changed saved data, or storage could not be verified. Keep this tab open, export its recovery draft if available, and close other Veilwatch tabs before reloading. Recovery drafts are private and are not normal backups.";
            notice.appendChild(message);
            main.prepend(notice);
        }
        for (const conflict of conflicts) {
            const id = `conflictDraft-${conflict.tracker}`;
            let button = document.getElementById(id);
            if (!button) {
                button = document.createElement("button");
                button.id = id;
                button.type = "button";
                button.className = "secondary-button";
                button.textContent = `Export ${conflict.title} recovery draft`;
                button.addEventListener("click", () => {
                    const draft = trackerHost.conflictDraft(conflict.tracker);
                    if (draft) backupApi.downloadJson(draft, `veilwatch-recovery-draft-${conflict.tracker}-${draft.createdAt.slice(0, 10)}.json`);
                });
                notice.appendChild(button);
            }
            button.disabled = !conflict.hasDraft;
        }
    }

    function renderRoute(route) {
        window.veilwatchSpeedGuide?.stop();
        window.veilwatchResponseAudio?.stop();
        const safeRoute = config.routes.includes(route) ? route : config.defaultRoute;
        const main = document.querySelector("#appMain");
        const title = routeMeta[safeRoute]?.title || config.productName;

        if (trackerHost) {
            trackerHost.beforeRouteChange(safeRoute);
        }

        if (safeRoute === "paranormal-tracker" || safeRoute === "affixer-matrix") {
            if (sharedOriginRoute === safeRoute) {
                sharedOriginRoute = null;
            }
        }

        document.title = safeRoute === "home" ? "Veilwatch | The Other Side Companion App" : `${title} · ${config.productName}`;
        document.body.dataset.route = safeRoute;
        const protectedRoute = routeMeta[safeRoute].protectedTracker;
        main.innerHTML = (safeRoute === "home" || protectedRoute ? "" : renderSharedToolbar(safeRoute)) + contentForRoute(safeRoute);
        injectSharedReturnControl(safeRoute, main);

        document.querySelectorAll("[data-nav-route]").forEach((link) => {
            const active = link.dataset.navRoute === safeRoute;
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });

        const more = document.querySelector("#mobileMoreOpen");
        if (more) more.classList.toggle("nav-more-active", ["field-tools", "reference", "search", "notes", "settings", "maps"].includes(safeRoute));
        bindRenderedScreen(safeRoute);

        if ((safeRoute === "paranormal-tracker" || safeRoute === "affixer-matrix") && trackerHost) {
            trackerHost.mount(safeRoute, document.querySelector(`[data-tracker-mount="${safeRoute}"]`));
        }

        renderTrackerConflictNotice();
        main.focus({ preventScroll: true });
    }

    function bindRenderedScreen(route) {
        bindQuickSearch();
        document.querySelectorAll("#appMain button[data-route]").forEach((button) => {
            button.addEventListener("click", () => navigate(button.dataset.route));
        });

        document.querySelectorAll("[data-investigation-notes]").forEach((button) => {
            button.addEventListener("click", () => {
                openInvestigationNotes(button.dataset.investigationNotes, button);
            });
        });

        if (route === "field-tools") {
            bindFieldTools();
        }

        if (route === "encyclopedia" || route === "reference" || route === "maps") {
            bindKnowledgeScreen(route);
        }

        if (route === "search") {
            bindGlobalSearch();
        }

        if (route === "notes") {
            bindNotes();
        }

        if (route === "settings") {
            bindSettings();
        }
    }

    function bindKnowledgeScreen(route) {
        const search = document.querySelector("#encyclopediaSearch");
        const evidence = document.querySelector("#encyclopediaEvidence");
        const characteristic = document.querySelector("#encyclopediaCharacteristic");
        function updateGhostFilters() {
            let visible = 0;
            document.querySelectorAll("[data-ghost-name]").forEach(card => {
                const ghost = ghostByName(card.dataset.ghostName);
                const show = Boolean(ghost && ghostMatches(ghost));
                card.hidden = !show;
                if (show) visible++;
            });
            const count = document.querySelector("#encyclopediaCount");
            if (count) count.textContent = `${visible} of ${knowledge.ghosts.length} shown`;
            const empty = document.querySelector("#ghostEmpty");
            if (empty) empty.hidden = visible !== 0;
        }
        search?.addEventListener("input", () => {
            knowledgeUi.encyclopediaQuery = search.value;
            updateGhostFilters();
        });
        evidence?.addEventListener("change", () => {
            knowledgeUi.encyclopediaEvidence = evidence.value;
            updateGhostFilters();
        });
        characteristic?.addEventListener("change", () => {
            knowledgeUi.encyclopediaCharacteristic = characteristic.value;
            updateGhostFilters();
        });
        document.querySelector("#clearGhostFilters")?.addEventListener("click", () => {
            knowledgeUi.encyclopediaQuery = knowledgeUi.encyclopediaEvidence = knowledgeUi.encyclopediaCharacteristic = "";
            search.value = evidence.value = characteristic.value = "";
            updateGhostFilters();
            search.focus();
        });

        document.querySelectorAll("[data-ghost-name]").forEach((button) => {
            button.addEventListener("click", () => {
                knowledgeUi.selectedGhost = button.dataset.ghostName;
                renderRoute("encyclopedia");
            });
        });

        // Shared filter wiring for the two independent audio reference lists.
        const audioApi = window.veilwatchAudioReference;
        function bindAudioFilters(prefix, selector, records, resolve, matches, queryKey, groupKey, groupId) {
            const search = document.querySelector(`#${prefix}Search`);
            const group = document.querySelector(`#${groupId}`);
            if (!search || !group || !audioApi) return;
            function update() {
                let count = 0;
                document.querySelectorAll(selector).forEach(card => {
                    const record = resolve(card);
                    card.hidden = !record || !matches(record, knowledgeUi[queryKey], knowledgeUi[groupKey]);
                    if (!card.hidden) count++;
                });
                const status = document.querySelector(`#${prefix}Count`);
                if (status) status.textContent = `${count} of ${records.length} shown`;
                const empty = document.querySelector(`#${prefix}Empty`);
                if (empty) empty.hidden = count !== 0;
            }
            search.addEventListener("input", () => { knowledgeUi[queryKey] = search.value; update(); });
            group.addEventListener("change", () => { knowledgeUi[groupKey] = group.value; update(); });
            const clearId = `clear${prefix[0].toUpperCase()}${prefix.slice(1)}Filters`;
            document.querySelector(`#${clearId}`)?.addEventListener("click", () => {
                knowledgeUi[queryKey] = knowledgeUi[groupKey] = search.value = group.value = "";
                update();
                search.focus();
            });
        }
        if (audioApi) {
            const phraseSearch = document.querySelector("#phraseSearch");
            function updatePhrases() {
                let count = 0;
                document.querySelectorAll("[data-phrase-index]").forEach(row => {
                    const entry = audioApi.phrases[Number(row.dataset.phraseIndex)];
                    row.hidden = !entry || !audioApi.matchPhrase(entry, knowledgeUi.phraseQuery, "");
                    if (!row.hidden) count++;
                });
                const status = document.querySelector("#phraseCount"); if (status) status.textContent = `${count} of ${audioApi.phrases.length} shown`;
                const empty = document.querySelector("#phraseEmpty"); if (empty) empty.hidden = count !== 0;
            }
            phraseSearch?.addEventListener("input", () => { knowledgeUi.phraseQuery = phraseSearch.value; updatePhrases(); });
            document.querySelector("#clearPhraseFilters")?.addEventListener("click", () => { knowledgeUi.phraseQuery = ""; if (phraseSearch) phraseSearch.value = ""; updatePhrases(); phraseSearch?.focus(); });
            window.veilwatchResponseAudio?.mount(document.querySelector("#responseAudio"));
            const soundAudio = document.querySelector("#soundAudio");
            if (soundAudio) window.veilwatchResponseAudio?.mount(soundAudio, "sounds", soundAudio.dataset.soundGroup, soundAudio.dataset.initialGroup, soundAudio.dataset.lockGroup === "true");
            bindAudioFilters("sound", "[data-sound-card]", audioApi.records, card => audioApi.get(card.dataset.soundCard), audioApi.matches, "soundQuery", "soundGroup", "soundGroup");
        }

        const equipmentSearch = document.querySelector("#equipmentSearch");
        const equipmentGroup = document.querySelector("#equipmentGroup");
        const equipmentEvidence = document.querySelector("#equipmentEvidence");
        function updateEquipmentFilters() {
            const api = window.veilwatchEquipment;
            if (!api) return;
            let count = 0;
            document.querySelectorAll("[data-equipment-card]").forEach(card => {
                const record = api.get(card.dataset.equipmentCard);
                card.hidden = !record || !api.matches(record, knowledgeUi.equipmentQuery, knowledgeUi.equipmentGroup, knowledgeUi.equipmentEvidence);
                if (!card.hidden) count++;
            });
            const status = document.querySelector("#equipmentCount");
            if (status) status.textContent = `${count} of ${api.records.length} shown`;
            const empty = document.querySelector("#equipmentEmpty");
            if (empty) empty.hidden = count !== 0;
        }
        equipmentSearch?.addEventListener("input", () => {
            knowledgeUi.equipmentQuery = equipmentSearch.value;
            updateEquipmentFilters();
        });
        equipmentGroup?.addEventListener("change", () => {
            knowledgeUi.equipmentGroup = equipmentGroup.value;
            updateEquipmentFilters();
        });
        equipmentEvidence?.addEventListener("change", () => {
            knowledgeUi.equipmentEvidence = equipmentEvidence.value;
            updateEquipmentFilters();
        });
        document.querySelector("#clearEquipmentFilters")?.addEventListener("click", () => {
            knowledgeUi.equipmentQuery = knowledgeUi.equipmentGroup = knowledgeUi.equipmentEvidence = "";
            equipmentSearch.value = equipmentGroup.value = equipmentEvidence.value = "";
            updateEquipmentFilters();
            equipmentSearch.focus();
        });

        const characterSearch = document.querySelector("#characterSearch");
        const characterLocation = document.querySelector("#characterLocation");
        function updateCharacterFilters() {
            const api = window.veilwatchCharacters;
            if (!api) return;
            let count = 0;
            document.querySelectorAll("[data-character-card]").forEach(card => {
                const record = api.get(card.dataset.characterCard);
                card.hidden = !record || !api.matches(record, knowledgeUi.characterQuery, knowledgeUi.characterLocation);
                if (!card.hidden) count++;
            });
            const status = document.querySelector("#characterCount");
            if (status) status.textContent = `${count} of ${api.records.length} shown`;
            const empty = document.querySelector("#characterEmpty");
            if (empty) empty.hidden = count !== 0;
        }
        characterSearch?.addEventListener("input", () => {
            knowledgeUi.characterQuery = characterSearch.value;
            updateCharacterFilters();
        });
        characterLocation?.addEventListener("change", () => {
            knowledgeUi.characterLocation = characterLocation.value;
            updateCharacterFilters();
        });
        document.querySelector("#clearCharacterFilters")?.addEventListener("click", () => {
            knowledgeUi.characterQuery = knowledgeUi.characterLocation = "";
            characterSearch.value = characterLocation.value = "";
            updateCharacterFilters();
            characterSearch.focus();
        });
        document.querySelectorAll("[data-open-species]").forEach(button => {
            button.addEventListener("click", () => {
                if (!ghostByName(button.dataset.openSpecies)) return;
                knowledgeUi.selectedGhost = button.dataset.openSpecies;
                navigate("encyclopedia");
            });
        });

        document.querySelectorAll("[data-reference-view]").forEach((button) => {
            button.addEventListener("click", () => {
                knowledgeUi.referenceView = button.dataset.referenceView;
                navigate("reference");
            });
        });

        document.querySelectorAll("[data-reference-evidence]").forEach((button) => {
            button.addEventListener("click", () => {
                knowledgeUi.referenceView = `evidence:${button.dataset.referenceEvidence}`;
                navigate("reference");
            });
        });

        document.querySelectorAll("[data-knowledge-back]").forEach((button) => {
            button.addEventListener("click", () => {
                if (button.dataset.knowledgeBack === "encyclopedia") {
                    knowledgeUi.selectedGhost = null;
                    renderRoute("encyclopedia");
                } else {
                    knowledgeUi.referenceView = null;
                    navigate("reference");
                }
            });
        });

        document.querySelectorAll("[data-new-context-note]").forEach((button) => {
            button.addEventListener("click", () => {
                pendingNoteContext = {
                    type: button.dataset.newContextNote || "general",
                    label: button.dataset.contextLabel || ""
                };
                navigate("notes");
            });
        });

        document.querySelectorAll("[data-open-note]").forEach((button) => {
            button.addEventListener("click", () => {
                pendingNoteContext = { openNoteId: button.dataset.openNote };
                navigate("notes");
            });
        });
    }


    function bindGlobalSearch() {
        const input = document.querySelector("#globalSearchInput");
        const clearButton = document.querySelector("#clearGlobalSearch");
        const results = document.querySelector("#globalSearchResults");
        const status = document.querySelector("#globalSearchStatus");
        if (!input || !clearButton || !results || !status || !searchApi) return;

        function resultById(id) {
            return searchUi.results.find((item) => item.id === id) || null;
        }

        function openResult(result) {
            if (!result?.target) return;
            const target = result.target;

            if (target.route === "encyclopedia" && target.ghost) {
                knowledgeUi.selectedGhost = target.ghost;
                navigate("encyclopedia");
                return;
            }

            if (target.route === "reference" && target.view) {
                if (target.phrase) {
                    knowledgeUi.phraseQuery = target.phrase;
                    knowledgeUi.phraseSource = "";
                }
                knowledgeUi.referenceView = target.view;
                navigate("reference");
                return;
            }

            if (target.route === "field-tools" && target.action === "speed-guide") {
                navigate("field-tools");
                return;
            }

            if (target.route === "notes" && target.noteId) {
                pendingNoteContext = { openNoteId: target.noteId };
                navigate("notes");
                return;
            }

            if (target.url) {
                const opened = window.open(target.url, "_blank", "noopener,noreferrer");
                if (opened) opened.opener = null;
            }
        }

        function bindResultButtons() {
            results.querySelectorAll("[data-search-result-id]").forEach((button) => {
                button.addEventListener("click", () => openResult(resultById(button.dataset.searchResultId)));
            });
        }

        function refresh() {
            searchUi.query = input.value;
            searchUi.results = searchApi.query(searchUi.query, { filter: searchUi.filter });
            results.innerHTML = searchResultsMarkup(searchUi.results, searchUi.query);

            const query = searchUi.query.trim();
            status.textContent = query
                ? `${searchUi.results.length} result${searchUi.results.length === 1 ? "" : "s"}.`
                : "Enter a search term.";

            document.querySelectorAll("[data-search-filter]").forEach((button) => {
                const active = button.dataset.searchFilter === searchUi.filter;
                button.classList.toggle("search-filter--active", active);
                button.setAttribute("aria-pressed", String(active));
            });

            bindResultButtons();
        }

        input.addEventListener("input", refresh);

        clearButton.addEventListener("click", () => {
            input.value = "";
            searchUi.query = "";
            refresh();
            input.focus();
        });

        document.querySelectorAll("[data-search-filter]").forEach((button) => {
            button.addEventListener("click", () => {
                searchUi.filter = button.dataset.searchFilter || "all";
                refresh();
                input.focus();
            });
        });

        window.addEventListener("tos:notes-changed", refresh, { once: true });
        refresh();
    }


    function bindNotes() {
        const form = document.querySelector("#noteForm");
        const list = document.querySelector("#notesList");
        const search = document.querySelector("#notesSearch");
        const newButton = document.querySelector("#newNoteButton");
        const deleteButton = document.querySelector("#deleteNoteButton");
        const heading = document.querySelector("#noteEditorHeading");
        const dirtyStatus = document.querySelector("#noteDirtyStatus");
        const status = document.querySelector("#noteStatus");
        const idInput = document.querySelector("#noteId");
        const titleInput = document.querySelector("#noteTitle");
        const contextType = document.querySelector("#noteContextType");
        const contextLabel = document.querySelector("#noteContextLabel");
        const bodyInput = document.querySelector("#noteBody");
        let selectedId = null;
        let expectedNote = null;
        let dirty = false;

        function setDirty(nextDirty) {
            dirty = nextDirty;
            dirtyStatus.textContent = dirty ? "Unsaved changes" : "";
        }

        function confirmDiscard() {
            if (!dirty) return true;
            return window.confirm("Discard the unsaved changes to this note?");
        }

        function formatContext(note) {
            const type = note.context?.type || "general";
            const label = note.context?.label || "";
            const names = {
                general: "General",
                ghost: "Ghost",
                evidence: "Evidence",
                location: "Location",
                reference: "Reference",
                mechanics: "Mechanics",
                equipment: "Equipment"
            };
            return label ? `${names[type] || "General"} · ${label}` : (names[type] || "General");
        }

        function matchesSearch(note, query) {
            if (!query) return true;
            const haystack = [
                note.title,
                note.body,
                note.context?.type,
                note.context?.label
            ].join(" ").toLowerCase();
            return haystack.includes(query);
        }

        function renderList() {
            const query = search.value.trim().toLowerCase();
            const saved = notes.getPersistentNotes().filter((note) => matchesSearch(note, query));
            list.replaceChildren();

            if (!saved.length) {
                const empty = document.createElement("p");
                empty.className = "notes-empty";
                empty.textContent = query ? "No notes match this search." : "No saved notes yet.";
                list.append(empty);
                return;
            }

            saved.forEach((note) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "note-list-item";
                button.dataset.noteId = note.id;
                if (note.id === selectedId) button.setAttribute("aria-current", "true");

                const title = document.createElement("strong");
                title.textContent = note.title;
                const meta = document.createElement("span");
                meta.textContent = formatContext(note);
                const preview = document.createElement("small");
                preview.textContent = note.body.trim().replace(/\s+/g, " ").slice(0, 96) || "No text";

                button.append(title, meta, preview);
                button.addEventListener("click", () => {
                    if (!confirmDiscard()) return;
                    openSavedNote(note.id);
                });
                list.append(button);
            });
        }

        function clearEditor() {
            selectedId = null;
            expectedNote = null;
            form.reset();
            idInput.value = "";
            contextType.value = "general";
            heading.textContent = "New Note";
            deleteButton.disabled = true;
            status.textContent = "";
            setDirty(false);
            renderList();
            titleInput.focus();
        }

        function openSavedNote(id) {
            const expected = storage.readRaw("notes:persistent");
            const note = notes.getPersistentNote(id);
            if (!note) {
                clearEditor();
                return;
            }

            selectedId = note.id;
            expectedNote = expected;
            idInput.value = note.id;
            titleInput.value = note.title;
            contextType.value = note.context?.type || "general";
            contextLabel.value = note.context?.label || "";
            bodyInput.value = note.body;
            heading.textContent = note.title;
            deleteButton.disabled = false;
            status.textContent = "";
            setDirty(false);
            renderList();
        }

        form.addEventListener("input", () => setDirty(true));
        search.addEventListener("input", renderList);

        newButton.addEventListener("click", () => {
            if (confirmDiscard()) clearEditor();
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const result = notes.savePersistentNote({
                id: selectedId || undefined,
                title: titleInput.value,
                body: bodyInput.value,
                context: {
                    type: contextType.value,
                    label: contextLabel.value
                }
            }, expectedNote ?? storage.readRaw("notes:persistent"));

            if (!result.ok) {
                status.textContent = result.reason === "empty-note"
                    ? "Add a title or note text before saving."
                    : result.reason === "storage-conflict" ? "Saved notes changed elsewhere. Your draft is still here. Copy it before reopening the saved note; nothing was overwritten." : "This note could not be saved in this browser. Your draft is still here.";
                return;
            }

            expectedNote = { ok: true, raw: result.raw };
            selectedId = result.note.id;
            idInput.value = result.note.id;
            titleInput.value = result.note.title;
            heading.textContent = result.note.title;
            deleteButton.disabled = false;
            setDirty(false);
            status.textContent = "Note saved.";
            renderList();
        });

        deleteButton.addEventListener("click", () => {
            if (!selectedId) return;
            const current = notes.getPersistentNote(selectedId);
            const approved = window.confirm(`Delete "${current?.title || "this note"}"? This cannot be undone.`);
            if (!approved) return;

            const result = notes.deletePersistentNote(selectedId, expectedNote);
            if (!result.ok) {
                status.textContent = result.reason === "storage-conflict" ? "Saved notes changed elsewhere. Reopen the note before deleting it." : "This note could not be deleted.";
                return;
            }

            clearEditor();
            status.textContent = "Note deleted.";
        });

        const incoming = pendingNoteContext;
        pendingNoteContext = null;

        if (incoming?.openNoteId && notes.getPersistentNote(incoming.openNoteId)) {
            openSavedNote(incoming.openNoteId);
        } else if (incoming?.type) {
            clearEditor();
            contextType.value = incoming.type;
            contextLabel.value = incoming.label || "";
            heading.textContent = incoming.label ? `New Note · ${incoming.label}` : "New Note";
            setDirty(false);
        } else {
            const initial = notes.getPersistentNotes()[0];
            if (initial) {
                openSavedNote(initial.id);
            } else {
                clearEditor();
            }
        }
    }

    // ============================================================================
    // [JS-07] INVESTIGATION NOTES DIALOG
    // ============================================================================

    let activeInvestigationTracker = null;
    let investigationOpener = null;
    let investigationSaveTimer = 0;
    let investigationExpected = null;
    let investigationDirty = false;

    function investigationTrackerLabel(tracker) {
        return tracker === "paranormal-tracker" ? "Paranormal Tracker" : "Affixer Matrix";
    }

    function saveInvestigationDraft() {
        if (!activeInvestigationTracker || !investigationDirty) return true;
        const body = document.querySelector("#investigationNotesBody");
        const status = document.querySelector("#investigationNotesStatus");
        if (!body || !status) return false;

        const result = notes.saveInvestigationNote(activeInvestigationTracker, body.value, investigationExpected);
        if (result.ok) {
            investigationExpected = { ok: true, raw: result.raw };
            investigationDirty = false;
        }
        status.textContent = result.ok
            ? (body.value.trim() ? "Saved." : "Empty note cleared.")
            : result.reason === "storage-conflict" ? "Saved note changed elsewhere. Copy your draft before closing; no overwrite was attempted." : "Could not save this investigation note. Copy your draft before closing.";
        return result.ok;
    }

    function openInvestigationNotes(tracker, opener) {
        if (tracker !== "paranormal-tracker" && tracker !== "affixer-matrix") return;
        const dialog = document.querySelector("#investigationNotesDialog");
        const title = document.querySelector("#investigationNotesTitle");
        const help = document.querySelector("#investigationNotesHelp");
        const body = document.querySelector("#investigationNotesBody");
        const status = document.querySelector("#investigationNotesStatus");
        investigationExpected = storage.readRaw(`notes:investigation:${tracker}`);
        investigationDirty = false;
        const saved = notes.getInvestigationNote(tracker);

        activeInvestigationTracker = tracker;
        investigationOpener = opener || document.activeElement;
        title.textContent = `${investigationTrackerLabel(tracker)} Investigation Notes`;
        help.textContent = `Autosaved locally. These notes are cleared when you reset the ${investigationTrackerLabel(tracker)} investigation. My Notes are not affected.`;
        body.value = saved?.body || "";
        status.textContent = saved?.updatedAt ? "Saved investigation note loaded." : "";

        dialog.showModal();
        window.setTimeout(() => body.focus(), 0);
    }

    function bindInvestigationDialog() {
        const dialog = document.querySelector("#investigationNotesDialog");
        const body = document.querySelector("#investigationNotesBody");
        if (!dialog || !body) return;

        body.addEventListener("input", () => {
            investigationDirty = true;
            window.clearTimeout(investigationSaveTimer);
            investigationSaveTimer = window.setTimeout(saveInvestigationDraft, 250);
        });

        function confirmClose(event) {
            window.clearTimeout(investigationSaveTimer);
            if (!saveInvestigationDraft() && !window.confirm("This draft was not saved. Close and discard it? Choose Cancel to keep it open and copy your text.")) event.preventDefault();
        }
        dialog.querySelector("form").addEventListener("submit", confirmClose);
        dialog.addEventListener("cancel", confirmClose);
        dialog.addEventListener("close", () => {
            window.clearTimeout(investigationSaveTimer);
            investigationDirty = false;
            investigationExpected = null;
            activeInvestigationTracker = null;
            if (investigationOpener && typeof investigationOpener.focus === "function") {
                investigationOpener.focus();
            }
            investigationOpener = null;
        });

        window.addEventListener("tos:tracker-reset", (event) => {
            const tracker = event.detail?.tracker;
            if (!activeInvestigationTracker || tracker !== activeInvestigationTracker) return;
            window.clearTimeout(investigationSaveTimer);
            investigationDirty = false;
            investigationExpected = { ok: true, raw: null };
            body.value = "";
            const status = document.querySelector("#investigationNotesStatus");
            if (status) {
                status.textContent = `Cleared because the ${investigationTrackerLabel(tracker)} investigation was reset.`;
            }
        });
    }

        function isInstalledApp() {
        return window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone === true;
    }

    function isIosDevice() {
        return /iphone|ipad|ipod/i.test(window.navigator.userAgent || "");
    }

    function isIosSafari() {
        const ua = window.navigator.userAgent || "";
        return isIosDevice() && /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua);
    }

    function installInstructionMarkup() {
        const isFileProtocol = window.location.protocol === "file:";
        if (isInstalledApp()) {
            return `<p>Veilwatch is already installed on this device.</p>`;
        }

        if (isFileProtocol) {
            return `<p><strong>Current limitation:</strong> app installation does not work when index.html is opened directly from a file.</p><ol class="knowledge-list"><li>Host Veilwatch on HTTPS or run it from a local web server.</li><li>Open it in Chrome, Edge, or another supported browser.</li><li>Use the browser install prompt or the Install App button here.</li></ol>`;
        }

        if (isIosSafari()) {
            return `<p><strong>iPhone / iPad:</strong> Safari installs Veilwatch manually.</p><ol class="knowledge-list"><li>Open Veilwatch in Safari.</li><li>Tap <strong>Share</strong>.</li><li>Choose <strong>Add to Home Screen</strong>.</li><li>Confirm the name and tap <strong>Add</strong>.</li></ol>`;
        }

        return `<p><strong>Supported install methods:</strong></p><ol class="knowledge-list"><li><strong>Chrome / Edge desktop:</strong> use the install icon in the address bar or the Install App button here.</li><li><strong>Android Chrome / Edge:</strong> use the browser install prompt or browser menu → <strong>Install app</strong> / <strong>Add to Home screen</strong>.</li><li><strong>Other browsers:</strong> look for an install or add-to-home-screen option in the browser menu.</li></ol>`;
    }

    function refreshInstallUi() {
        const button = document.querySelector("#installAppButton");
        const instructions = document.querySelector("#installInstructions");
        const supportText = document.querySelector("#installSupportText");
        const status = document.querySelector("#installStatus");
        if (!button || !instructions || !supportText || !status) return;

        const installed = isInstalledApp();
        const fileProtocol = window.location.protocol === "file:";
        instructions.innerHTML = installInstructionMarkup();

        if (installed) {
            button.disabled = true;
            button.textContent = "Installed";
            supportText.textContent = "Veilwatch is already installed on this device.";
            if (!status.textContent) status.textContent = "App is installed.";
            return;
        }

        if (deferredInstallPrompt) {
            button.disabled = false;
            button.textContent = "Install App";
            supportText.textContent = "This browser can install Veilwatch directly.";
            return;
        }

        if (fileProtocol) {
            button.disabled = true;
            button.textContent = "Install Unavailable";
            supportText.textContent = "Installation requires HTTPS or a local web server instead of opening index.html directly.";
            return;
        }

        if (isIosSafari()) {
            button.disabled = true;
            button.textContent = "Use Safari Share Menu";
            supportText.textContent = "On iPhone and iPad, install Veilwatch from Safari using Add to Home Screen.";
            return;
        }

        button.disabled = true;
        button.textContent = "Browser Menu Install";
        supportText.textContent = "Use your browser's install or add-to-home-screen command if a direct prompt is not available.";
    }

    async function handleInstallClick() {
        const status = document.querySelector("#installStatus");
        if (!status) return;

        if (!deferredInstallPrompt) {
            refreshInstallUi();
            status.textContent = "A direct install prompt is not available right now. See Installation Help for the right method on this device.";
            return;
        }

        try {
            deferredInstallPrompt.prompt();
            const choice = await deferredInstallPrompt.userChoice;
            if (choice?.outcome === "accepted") {
                status.textContent = "Install accepted. Finish the browser prompt to add Veilwatch.";
            } else {
                status.textContent = "Install prompt dismissed.";
            }
        } catch (error) {
            status.textContent = "Install prompt failed in this browser.";
        } finally {
            deferredInstallPrompt = null;
            refreshInstallUi();
        }
    }

    function bindSettingsCategories() {
        const buttons = [...document.querySelectorAll("[data-settings-category]")];
        const panels = [...document.querySelectorAll("[data-settings-panel]")];
        function select(category) {
            if (!buttons.some((button) => button.dataset.settingsCategory === category)) return;
            settingsCategory = category;
            buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.settingsCategory === category)));
            panels.forEach((panel) => { panel.hidden = panel.dataset.settingsPanel !== category; });
        }
        buttons.forEach((button) => button.addEventListener("click", () => select(button.dataset.settingsCategory)));
        select(settingsCategory);
    }

    function bindFootstepBackup() {
        const api = window.veilwatchFootstepProfile;
        const exportButton = document.querySelector("#exportFootstepProfile");
        const input = document.querySelector("#restoreFootstepProfile");
        const status = document.querySelector("#footstepBackupStatus");
        if (!exportButton || !input || !status) return;
        if (!api || !backupApi) {
            exportButton.disabled = true;
            input.disabled = true;
            status.textContent = "Comparison backup is unavailable.";
            return;
        }
        const key = "footstep-profile";
        let generation = 0;
        const current = () => input.isConnected && document.body.dataset.route === "settings";
        exportButton.addEventListener("click", () => {
            const saved = storage.readRaw(key);
            if (!saved.ok || !api.parseProfile(saved.raw)) {
                status.textContent = "Saved comparisons could not be read. Nothing was changed.";
                return;
            }
            if (saved.raw === null) {
                status.textContent = "No saved footstep comparisons yet.";
                return;
            }
            try {
                backupApi.downloadJson(api.parseProfile(saved.raw), "Veilwatch-footstep-comparisons.json");
                status.textContent = "Comparison download requested.";
            } catch { status.textContent = "Could not download comparisons."; }
        });
        input.addEventListener("change", async () => {
            const token = ++generation;
            const file = input.files?.[0];
            input.value = "";
            if (!file || file.size > 8192) {
                status.textContent = "Choose a valid comparison backup.";
                return;
            }
            const expected = storage.readRaw(key);
            if (!expected.ok || !api.parseProfile(expected.raw)) {
                status.textContent = "Saved comparisons could not be read. Nothing was changed.";
                return;
            }
            let profile;
            try { profile = api.parseProfile(await file.text()); } catch {}
            if (token !== generation || !current()) return;
            if (!profile) {
                status.textContent = "Invalid comparison backup. Nothing was changed.";
                return;
            }
            if (!window.confirm("Replace saved footstep comparisons and playback settings? Download your current comparisons first if needed. If the tracker is open, use Reload saved comparisons in Footstep Audio after restoring.")) return;
            if (!current() || token !== generation) return;
            const result = storage.writeChecked(key, JSON.stringify(profile), expected);
            status.textContent = result.ok
                ? "Comparisons restored. If the tracker is open, use Reload saved comparisons in Footstep Audio."
                : "Restore stopped. Saved comparisons may have changed or could not be verified. Review before retrying.";
        });
    }

    function bindSettings() {
        bindSettingsCategories();
        bindFootstepBackup();
        const form = document.querySelector("#settingsForm");
        const resetButton = document.querySelector("#resetSettings");
        const status = document.querySelector("#settingsStatus");
        const exportBackupButton = document.querySelector("#exportBackup");
        const exportNotesButton = document.querySelector("#exportNotesOnly");
        const backupFile = document.querySelector("#backupFile");
        const validationStatus = document.querySelector("#backupValidationStatus");
        const summary = document.querySelector("#backupSummary");
        const importMode = document.querySelector("#backupImportMode");
        const importButton = document.querySelector("#importBackup");
        const importStatus = document.querySelector("#backupImportStatus");
        const deleteNotesButton = document.querySelector("#deletePersistentNotes");
        const fullResetButton = document.querySelector("#fullAppReset");
        const dataStatus = document.querySelector("#dataManagementStatus");
        const installButton = document.querySelector("#installAppButton");
        const installHelpButton = document.querySelector("#installHelpButton");
        const installHelpCard = document.querySelector("#installHelpCard");
        let expectedSettings = storage.readRaw("settings");
        const current = storage.getSettings();
        let pendingBackup = null;
        let recoveryBusy = false;

        syncSettingsForm(current);
        refreshInstallUi();

        const recoveryCard = document.querySelector("#legacyRecoveryCard");
        const recoveryStatus = document.querySelector("#legacyRecoveryStatus");
        const recoveryButton = document.querySelector("#exportLegacyRecovery");
        const recovery = storage.getLegacyRecovery();
        const recoveryChoice = document.querySelector("#legacyRecoveryChoice");
        const restoreLegacyButton = document.querySelector("#restoreLegacyRecovery");
        const legacyRestoreStatus = document.querySelector("#legacyRestoreStatus");
        const candidates = recovery.records.map(record => ({ record, candidate: backupApi.legacyCandidate(record) })).filter(x => x.candidate);
        if (recovery.ok && !recovery.records.some(r => r.pendingMigration) && candidates.length) {
            for (const [index, item] of candidates.entries()) {
                const option = document.createElement("option");
                option.value = String(index);
                option.textContent = item.candidate.label;
                recoveryChoice.append(option);
            }
            recoveryChoice.disabled = false;
            recoveryChoice.addEventListener("change", () => { restoreLegacyButton.disabled = recoveryChoice.value === ""; });
        }
        restoreLegacyButton.addEventListener("click", async () => {
            const selected = recoveryChoice.value;
            const item = selected === "" ? null : candidates[Number(selected)];
            if (!item || recoveryBusy || !window.confirm(`Restore ${item.candidate.label} only if its destination is empty? Close other Veilwatch tabs. The archive will be retained.`)) return;
            recoveryBusy = true;
            try {
                const sync = await trackerHost.prepareRecovery();
                if (!sync.ok || !restoreLegacyButton.isConnected || recoveryChoice.value !== selected || document.body.dataset.route !== "settings") {
                    legacyRestoreStatus.textContent = "Restore stopped: tracker synchronization or selection changed.";
                    return;
                }
                const result = backupApi.restoreLegacyRecord(item.record, sync.lease);
                legacyRestoreStatus.textContent = result.ok ? "Archive restored. Original archive retained." : result.rollback && !result.rollback.ok
                    ? "Restore failed and rollback could not be verified. Export recoverable data before retrying."
                    : `Restore stopped (${result.reason}). Existing data was not intentionally overwritten.`;
            } catch (_) { legacyRestoreStatus.textContent = "Restore could not be completed."; }
            finally { recoveryBusy = false; }
        });
        if (!recovery.ok || recovery.records.length) {
            recoveryCard.hidden = false;
            const dataCategory = document.querySelector('[data-settings-category="data"]');
            if (dataCategory) dataCategory.textContent = "Data & Recovery (review)";
            recoveryButton.disabled = !recovery.ok;
            const pendingCount = recovery.records.filter((record) => record.pendingMigration).length;
            recoveryStatus.textContent = !recovery.ok
                ? "Legacy recovery records could not be read in this browser."
                : pendingCount
                    ? `${pendingCount} legacy record(s) could not be migrated safely. Export recovery data before resetting or clearing storage.`
                    : `${recovery.records.length} conflicting legacy record(s) preserved separately. Current investigations were not overwritten.`;
        }
        recoveryButton.addEventListener("click", () => {
            const currentRecovery = storage.getLegacyRecovery();
            if (!currentRecovery.ok) {
                recoveryStatus.textContent = "Legacy recovery records could not be read.";
                return;
            }
            const createdAt = new Date().toISOString();
            backupApi.downloadJson({
                productId: config.productId,
                recoveryFormatVersion: 1,
                createdAt,
                records: currentRecovery.records
            }, `veilwatch-legacy-recovery-${createdAt.slice(0, 10)}.json`);
            recoveryStatus.textContent = "Legacy recovery file requested. Keep it private.";
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const next = {
                startupRoute: form.startupRoute.value,
                theme: form.theme.value,
                reducedMotion: form.reducedMotion.checked,
                largerText: form.largerText.checked
            };
            const result = storage.saveSettings(next, expectedSettings);

            if (!result.ok) {
                status.textContent = result.reason === "storage-conflict" ? "Settings changed elsewhere. Your form is unchanged. Reopen Settings before saving again." : "Settings could not be saved in this browser.";
                return;
            }

            expectedSettings = { ok: true, raw: result.raw };
            applySettings(storage.getSettings());
            status.textContent = "Settings saved.";
        });

        resetButton.addEventListener("click", () => {
            const approved = window.confirm("Reset Veilwatch settings to their defaults? Persistent notes and tracker data will not be affected.");
            if (!approved) return;

            const result = storage.resetSettings(expectedSettings);
            if (!result.ok) {
                status.textContent = result.reason === "storage-conflict" ? "Settings changed elsewhere. Reopen Settings before resetting." : "Settings could not be reset.";
                return;
            }
            expectedSettings = { ok: true, raw: result.raw };
            applySettings(result.value);
            syncSettingsForm(result.value);
            status.textContent = "Settings reset.";
        });

        async function exportBackup(kind) {
            if (!backupApi || recoveryBusy) return;
            recoveryBusy = true;
            try {
                if (kind === "notes-only") {
                    const result = backupApi.checkedNotesOnlyBackup();
                    if (!result.ok) { importStatus.textContent = "Notes backup could not be created. Your saved notes were not changed."; return; }
                    backupApi.downloadJson(result.backup, backupApi.datedFileName(kind));
                    importStatus.textContent = "Notes-only backup requested.";
                    return;
                }
                importStatus.textContent = "Synchronizing saved investigations…";
                const sync = await trackerHost.prepareRecovery();
                if (!sync.ok || !exportBackupButton.isConnected || document.body.dataset.route !== "settings") {
                    importStatus.textContent = "Backup stopped: tracker synchronization failed or the page changed.";
                    return;
                }
                const result = backupApi.completeBackup(sync.lease);
                if (!result.ok) {
                    importStatus.textContent = "Full backup could not be created. Existing data was retained.";
                    return;
                }
                backupApi.downloadJson(result.backup, backupApi.datedFileName(kind));
                importStatus.textContent = "Full backup requested. Keep it private.";
            } catch (_) { importStatus.textContent = "Backup could not be created."; }
            finally { recoveryBusy = false; }
        }

        installButton?.addEventListener("click", handleInstallClick);

        installHelpButton?.addEventListener("click", () => {
            if (!installHelpCard) return;
            installHelpCard.hidden = !installHelpCard.hidden;
            installHelpButton.textContent = installHelpCard.hidden ? "Installation Help" : "Hide Installation Help";
        });

        exportBackupButton.addEventListener("click", () => exportBackup("full"));
        exportNotesButton.addEventListener("click", () => exportBackup("notes-only"));

        function clearImportPreview(message = "No backup selected.") {
            pendingBackup = null;
            summary.hidden = true;
            summary.replaceChildren();
            importMode.disabled = true;
            importButton.disabled = true;
            validationStatus.textContent = message;
            importStatus.textContent = "";
        }

        function showBackupSummary(validation) {
            const backup = validation.backup;
            const noteCount = backup.data.persistentNotes.items.length;
            summary.innerHTML = `
                <dl class="backup-summary-grid">
                    <div><dt>Created</dt><dd>${escapeHtml(new Date(backup.createdAt).toLocaleString())}</dd></div>
                    <div><dt>App version</dt><dd>${escapeHtml(backup.appVersion)}</dd></div>
                    <div><dt>Backup type</dt><dd>${backup.backupSchemaVersion === 2 ? "Settings + My Notes + investigations" : backup.backupType === "full" ? "Settings + My Notes (legacy)" : "My Notes only"}</dd></div>
                    <div><dt>Persistent notes</dt><dd>${noteCount}</dd></div>
                    ${backup.backupSchemaVersion === 2 ? `<div><dt>Saved trackers</dt><dd>${Object.values(backup.data.investigations).filter(x => x.state !== null).length} of 2</dd></div><div><dt>Temporary notes</dt><dd>${Object.values(backup.data.investigations).filter(x => x.note !== null).length} of 2</dd></div>` : ""}
                </dl>
                ${validation.warnings.length ? `<p class="backup-warning">${validation.warnings.map(escapeHtml).join(" ")}</p>` : ""}
            `;
            summary.hidden = false;
            importMode.disabled = false;
            importButton.disabled = false;
            validationStatus.textContent = "Backup validated. Review the summary and choose an import mode.";
        }

        backupFile.addEventListener("change", async () => {
            const file = backupFile.files?.[0];
            if (!file) {
                clearImportPreview();
                return;
            }

            importStatus.textContent = "";
            if (file.size > 10 * 1024 * 1024) {
                clearImportPreview("Backup rejected: the selected file is larger than 10 MB.");
                return;
            }

            try {
                const text = await file.text();
                const parsed = JSON.parse(text);
                const validation = backupApi.validateBackup(parsed);
                if (!validation.ok) {
                    clearImportPreview(`Backup rejected: ${validation.errors.join(" ")}`);
                    return;
                }

                pendingBackup = validation.backup;
                showBackupSummary(validation);
            } catch (error) {
                clearImportPreview("Backup rejected: the selected file is not valid JSON.");
            }
        });

        importButton.addEventListener("click", async () => {
            if (!pendingBackup || recoveryBusy) return;
            const selectedBackup = pendingBackup;
            const mode = document.querySelector('input[name="backupMode"]:checked')?.value || "merge";
            const noteCount = pendingBackup.data.persistentNotes.items.length;
            const settingsText = pendingBackup.backupType === "full" ? " and restore its Veilwatch settings" : "";
            const prompt = mode === "replace"
                ? `Replace all current My Notes with ${noteCount} note${noteCount === 1 ? "" : "s"} from this backup${settingsText}? This cannot be undone unless you exported a backup first.`
                : `Merge ${noteCount} backed-up note${noteCount === 1 ? "" : "s"} into My Notes${settingsText}? Existing notes will not be deleted.`;

            const restoring = selectedBackup.backupSchemaVersion === 2 && mode === "replace";
            const expectedData = storage.captureBackupStorage(selectedBackup.backupType === "full");
            if (!expectedData.ok) { importStatus.textContent = "Cannot verify saved data. Import stopped."; return; }
            if (!window.confirm(prompt + (restoring ? " Both current investigations and temporary notes will be replaced or cleared. Close other app tabs before continuing." : " Current investigations will not be changed."))) return;
            let result;
            recoveryBusy = true;
            try {
                let lease = null;
                if (restoring) {
                    importStatus.textContent = "Synchronizing saved investigations…";
                    const sync = await trackerHost.prepareRecovery();
                    if (!sync.ok || selectedBackup !== pendingBackup || !importButton.isConnected || document.body.dataset.route !== "settings") {
                        importStatus.textContent = "Restore stopped: tracker synchronization failed or the selection changed.";
                        return;
                    }
                    lease = sync.lease;
                }
                result = backupApi.importBackup(selectedBackup, mode, lease, expectedData);
            } catch (_) {
                importStatus.textContent = "Restore could not be completed. Review saved data before retrying.";
                return;
            } finally { recoveryBusy = false; }
            if (!result.ok) {
                importStatus.textContent = result.rollback && !result.rollback.ok
                    ? "Import failed and storage rollback could not be verified. Settings, notes or tracker state may have changed. Do not reset; export recoverable data first."
                    : `Import stopped (${result.reason}). No completed restore was recorded.`;
                return;
            }

            if (result.settingsImported) {
                expectedSettings = storage.readRaw("settings");
                applySettings(storage.getSettings());
                syncSettingsForm(storage.getSettings());
            }

            const detail = mode === "merge"
                ? `${result.noteResult.added} added, ${result.noteResult.duplicates} duplicate${result.noteResult.duplicates === 1 ? "" : "s"} skipped${result.noteResult.conflictsPreserved ? `, ${result.noteResult.conflictsPreserved} conflict${result.noteResult.conflictsPreserved === 1 ? "" : "s"} preserved separately` : ""}.`
                : `${result.noteResult.total} persistent note${result.noteResult.total === 1 ? "" : "s"} restored.`;
            importStatus.textContent = `Import complete. ${detail} ${result.investigationsImported ? "Both investigation records restored; open a tracker to resume." : "Investigations unchanged."}`;
        });

        deleteNotesButton.addEventListener("click", () => {
            const expected = storage.readRaw("notes:persistent");
            const count = notes.getPersistentNotes().length;
            const approved = window.confirm(`Delete all ${count} persistent My Note${count === 1 ? "" : "s"}? This does not affect tracker state, investigation notes, or settings.`);
            if (!approved) return;

            const result = notes.clearPersistentNotes(expected);
            dataStatus.textContent = result.ok ? "Persistent My Notes deleted." : "Persistent notes could not be deleted.";
        });

        fullResetButton.addEventListener("click", () => {
            if (recoveryBusy) return;
            if (trackerHost?.hasConflict?.()) {
                dataStatus.textContent = "Reset blocked while an investigation recovery draft is at risk. Export it before reloading.";
                return;
            }
            const recovery = storage.getLegacyRecovery();
            if (!recovery.ok || recovery.records.some(r => r.pendingMigration)) {
                dataStatus.textContent = "Reset blocked: legacy migration is unresolved. Export recovery records and resolve the storage problem first.";
                return;
            }
            const snapshot = storage.captureNamespace();
            if (!snapshot.ok) { dataStatus.textContent = "Reset blocked: saved data could not be verified."; return; }
            const first = window.confirm("Full App Reset will delete persistent My Notes, both investigation notes, saved Paranormal Tracker/Affixer Matrix investigation sessions, personal footstep comparisons and preferences, archived legacy recovery records, and reset Veilwatch settings. Download your footstep comparisons separately first. Continue?");
            if (!first) return;

            const second = window.confirm("Final confirmation: permanently reset Veilwatch user data now?");
            if (!second) return;

            const result = storage.clearNamespace(snapshot);
            if (!result.ok) {
                if (result.rollback && !result.rollback.ok) trackerHost?.retireRecoveryFrames?.();
                dataStatus.textContent = result.rollback && !result.rollback.ok ? "Reset incomplete and rollback could not be verified. Export recoverable data before retrying." : "Full App Reset stopped. Saved data may have changed elsewhere. Review before retrying.";
                return;
            }

            trackerHost?.retireRecoveryFrames?.();
            dataStatus.textContent = "Full App Reset complete. Reloading Home...";
            window.location.hash = "#/home";
            window.setTimeout(() => window.location.reload(), 50);
        });
    }

    // ============================================================================
    // [JS-08] MOBILE MORE NAVIGATION
    // ============================================================================

    function bindMobileMoreDialog() {
        const dialog = document.querySelector("#mobileMoreDialog");
        const openButton = document.querySelector("#mobileMoreOpen");
        const closeButton = document.querySelector("#mobileMoreClose");
        if (!dialog || !openButton || !closeButton) return;

        openButton.addEventListener("click", () => {
            openButton.setAttribute("aria-expanded", "true");
            if (typeof dialog.showModal === "function") {
                dialog.showModal();
            } else {
                dialog.setAttribute("open", "");
            }
        });

        dialog.addEventListener("close", () => openButton.setAttribute("aria-expanded", "false"));

        closeButton.addEventListener("click", () => {
            openButton.setAttribute("aria-expanded", "false");
            if (typeof dialog.close === "function") {
                dialog.close();
            } else {
                dialog.removeAttribute("open");
                openButton.focus();
            }
        });

        dialog.querySelectorAll("[data-nav-route]").forEach((button) => {
            button.addEventListener("click", () => {
                openButton.setAttribute("aria-expanded", "false");
                if (typeof dialog.close === "function") {
                    dialog.close();
                } else {
                    dialog.removeAttribute("open");
                }
            });
        });

        dialog.addEventListener("click", (event) => {
            if (event.target === dialog && typeof dialog.close === "function") {
                dialog.close();
            }
        });
    }

    // ============================================================================
    // [JS-09] APP STARTUP + PWA REGISTRATION
    // ============================================================================

    function cleanupLegacyTrackerServiceWorkers() {
        if (!("serviceWorker" in navigator) || typeof navigator.serviceWorker.getRegistrations !== "function") {
            return;
        }

        const legacyIds = [
            String.fromCharCode(112, 109, 115),
            String.fromCharCode(97, 115, 115)
        ];

        // Registrations are origin-wide. Only remove exact old scopes under this
        // app directory, and only when every known worker uses its old script.
        const scopes = new Map(legacyIds.map(id => {
            const scope = new URL(`trackers/${id}/`, window.location.href).href;
            return [scope, new URL("service-worker.js", scope).href];
        }));
        return navigator.serviceWorker.getRegistrations()
            .then(registrations => Promise.allSettled(registrations.map(registration => {
                const script = scopes.get(registration.scope);
                const workers = [registration.active, registration.waiting, registration.installing].filter(Boolean);
                if (script && workers.length && workers.every(worker => worker.scriptURL === script)) return registration.unregister();
                return false;
            })))
            .catch(() => { /* Legacy cleanup is best-effort only. */ });
    }

    function registerServiceWorker() {
        window.tosAppUpdates?.start();
    }

    function start() {
        applySettings(storage.getSettings());
        bindInvestigationDialog();
        bindMobileMoreDialog();
        document.querySelector(".skip-to-content").addEventListener("click", (event) => {
            event.preventDefault();
            document.querySelector("#appMain").focus();
        });

        const closeTrackerToolsMenus = () => {
            document.querySelectorAll(".tracker-tools-menu[open]").forEach((menu) => {
                menu.removeAttribute("open");
            });
        };

        document.addEventListener("pointerdown", (event) => {
            document.querySelectorAll(".tracker-tools-menu[open]").forEach((menu) => {
                if (!menu.contains(event.target)) {
                    menu.removeAttribute("open");
                }
            });
        }, true);

        window.addEventListener("tos:tracker-interaction", closeTrackerToolsMenus);
        window.addEventListener("tos:tracker-conflict", renderTrackerConflictNotice);
        window.addEventListener("beforeunload", event => {
            if (!investigationDirty && !document.querySelector("#noteDirtyStatus")?.textContent) return;
            event.preventDefault();
            event.returnValue = "";
        });

        document.querySelectorAll("[data-nav-route]").forEach((button) => {
            button.addEventListener("click", () => navigate(button.dataset.navRoute));
        });

        window.addEventListener("beforeinstallprompt", (event) => {
            event.preventDefault();
            deferredInstallPrompt = event;
            refreshInstallUi();
        });

        window.addEventListener("appinstalled", () => {
            deferredInstallPrompt = null;
            refreshInstallUi();
        });

        window.matchMedia?.("(display-mode: standalone)")?.addEventListener?.("change", () => refreshInstallUi());

        window.addEventListener("tos:tracker-navigate", (event) => {
            const route = event.detail?.route;
            if (!config.routes.includes(route)) return;

            if (route === "encyclopedia" && event.detail?.action === "show-ghost") {
                if (event.detail?.tracker !== "paranormal-tracker") return;
                const ghost = ghostByName(event.detail?.ghostName);
                if (!ghost) return;
                knowledgeUi.selectedGhost = ghost.name;
            }

            if (route === "field-tools") {
                const action = event.detail?.action;
                if (action === "spin-map") {
                    pendingFieldToolAction = { action };
                } else if (action === "show-map" && sharedMapNames.includes(event.detail?.mapName)) {
                    pendingFieldToolAction = { action, mapName: event.detail.mapName };
                }
            }

            navigate(route);
        });

        window.addEventListener("hashchange", () => {
            renderRoute(routeFromHash() || config.defaultRoute);
        });

        const initial = resolveInitialRoute();
        if (!routeFromHash()) {
            navigate(initial, { replace: true });
        } else {
            renderRoute(initial);
        }

        cleanupLegacyTrackerServiceWorkers();
        registerServiceWorker();
    }

    start();
})();
