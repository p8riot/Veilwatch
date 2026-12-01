"use strict";

const RELEASE = "1.26.12";
const APP_SHELL = [
    './evidence-art/uv-native-t-bloody-handprint-01-bc.png',
    './evidence-art/uv-native-t-bloody-handprint-03-bc.png',
    './evidence-art/uv-native-t-bloody-handprint-04-bc.png',
    './evidence-art/uv-native-t-uvstain-1-01.png',
    './evidence-art/uv-native-t-uvstain-1-02.png',
    './evidence-art/uv-native-t-uvstain-1-03.png',
    './evidence-art/uv-native-t-uvstain-2-01.png',
    './evidence-art/uv-native-t-uvstain-2-02.png',
    './evidence-art/uv-native-t-uvstain-2-03.png',

    "./sound-clips/equipment-sound-01.mp3",
    "./sound-clips/equipment-sound-02.mp3",
    "./sound-clips/equipment-sound-03.mp3",
    "./sound-clips/equipment-sound-04.mp3",
    "./sound-clips/equipment-sound-05.mp3",
    "./sound-clips/equipment-sound-06.mp3",
    "./sound-clips/equipment-sound-07.mp3",
    "./sound-clips/equipment-sound-08.mp3",
    "./sound-clips/equipment-sound-09.mp3",
    "./sound-clips/equipment-sound-10.mp3",
    "./sound-clips/equipment-sound-11.mp3",
    "./sound-clips/equipment-sound-12.mp3",
    "./sound-clips/equipment-sound-13.mp3",
    "./sound-clips/equipment-sound-14.mp3",
    "./sound-clips/equipment-sound-15.mp3",
    "./sound-clips/equipment-sound-16.mp3",
    "./sound-clips/equipment-sound-17.mp3",
    "./sound-clips/equipment-sound-18.mp3",
    "./sound-clips/equipment-sound-19.mp3",
    "./sound-clips/equipment-sound-20.mp3",
    "./sound-clips/equipment-sound-21.mp3",
    "./sound-clips/equipment-sound-22.mp3",
    "./sound-clips/equipment-sound-23.mp3",
    "./sound-clips/equipment-sound-24.mp3",
    "./sound-clips/equipment-sound-25.mp3",
    "./sound-clips/equipment-sound-26.mp3",
    "./sound-clips/equipment-sound-27.mp3",
    "./sound-clips/equipment-sound-28.mp3",
    "./sound-clips/equipment-sound-29.mp3",
    "./sound-clips/equipment-sound-30.mp3",
    "./sound-clips/equipment-sound-31.mp3",
    "./sound-clips/equipment-sound-32.mp3",
    "./sound-clips/equipment-sound-33.mp3",
    "./sound-clips/equipment-sound-34.mp3",
    "./sound-clips/equipment-sound-35.mp3",
    "./sound-clips/equipment-sound-36.mp3",

    "./sound-clips/sound-01.mp3",
    "./sound-clips/sound-02.mp3",
    "./sound-clips/sound-03.mp3",
    "./sound-clips/sound-04.mp3",
    "./sound-clips/sound-05.mp3",
    "./sound-clips/sound-06.mp3",
    "./sound-clips/sound-07.mp3",
    "./sound-clips/sound-08.mp3",
    "./sound-clips/sound-09.mp3",
    "./sound-clips/sound-10.mp3",
    "./sound-clips/sound-11.mp3",
    "./sound-clips/sound-12.mp3",
    "./sound-clips/sound-13.mp3",
    "./sound-clips/sound-14.mp3",
    "./sound-clips/sound-15.mp3",
    "./sound-clips/sound-16.mp3",
    "./sound-clips/sound-17.mp3",
    "./sound-clips/sound-18.mp3",
    "./sound-clips/sound-19.mp3",
    "./sound-clips/sound-20.mp3",
    "./sound-clips/sound-21.mp3",
    "./sound-clips/sound-22.mp3",

    "./response-clips/response-036.mp3",
    "./response-clips/response-037.mp3",
    "./response-clips/response-038.mp3",
    "./response-clips/response-039.mp3",
    "./response-clips/response-040.mp3",
    "./response-clips/response-041.mp3",
    "./response-clips/response-042.mp3",
    "./response-clips/response-043.mp3",
    "./response-clips/response-044.mp3",
    "./response-clips/response-045.mp3",
    "./response-clips/response-046.mp3",
    "./response-clips/response-047.mp3",
    "./response-clips/response-048.mp3",
    "./response-clips/response-049.mp3",
    "./response-clips/response-050.mp3",
    "./response-clips/response-051.mp3",
    "./response-clips/response-052.mp3",
    "./response-clips/response-053.mp3",
    "./response-clips/response-054.mp3",
    "./response-clips/response-055.mp3",
    "./response-clips/response-056.mp3",
    "./response-clips/response-057.mp3",
    "./response-clips/response-058.mp3",
    "./response-clips/response-059.mp3",
    "./response-clips/response-060.mp3",
    "./response-clips/response-061.mp3",
    "./response-clips/response-062.mp3",
    "./response-clips/response-063.mp3",
    "./response-clips/response-064.mp3",
    "./response-clips/response-065.mp3",
    "./response-clips/response-066.mp3",
    "./response-clips/response-067.mp3",
    "./response-clips/response-068.mp3",
    "./response-clips/response-069.mp3",
    "./response-clips/response-070.mp3",
    "./response-clips/response-071.mp3",
    "./response-clips/response-072.mp3",
    "./response-clips/response-073.mp3",
    "./response-clips/response-074.mp3",
    "./response-clips/response-075.mp3",
    "./response-clips/response-076.mp3",
    "./response-clips/response-077.mp3",
    "./response-clips/response-078.mp3",
    "./response-clips/response-079.mp3",
    "./response-clips/response-080.mp3",
    "./response-clips/response-081.mp3",
    "./response-clips/response-082.mp3",
    "./response-clips/response-083.mp3",
    "./response-clips/response-084.mp3",
    "./response-clips/response-085.mp3",
    "./response-clips/response-086.mp3",
    "./response-clips/response-087.mp3",
    "./response-clips/response-088.mp3",
    "./response-clips/response-089.mp3",
    "./response-clips/response-090.mp3",
    "./response-clips/response-091.mp3",
    "./response-clips/response-092.mp3",
    "./response-clips/response-093.mp3",
    "./response-clips/response-094.mp3",
    "./response-clips/response-095.mp3",
    "./response-clips/response-096.mp3",
    "./response-clips/response-097.mp3",
    "./response-clips/response-098.mp3",
    "./response-clips/response-099.mp3",
    "./response-clips/response-100.mp3",
    "./response-clips/response-101.mp3",
    "./response-clips/response-102.mp3",
    "./response-clips/response-103.mp3",
    "./response-clips/response-104.mp3",
    "./response-clips/response-105.mp3",
    "./response-clips/response-106.mp3",
    "./response-clips/response-107.mp3",
    "./response-clips/response-108.mp3",
    "./response-clips/response-109.mp3",
    "./response-clips/response-110.mp3",
    "./response-clips/response-111.mp3",
    "./response-clips/response-112.mp3",
    "./response-clips/response-113.mp3",
    "./response-clips/response-114.mp3",
    "./response-clips/response-115.mp3",
    "./response-clips/response-116.mp3",
    "./response-clips/response-117.mp3",
    "./response-clips/response-118.mp3",
    "./response-clips/response-119.mp3",
    "./response-clips/response-120.mp3",
    "./response-clips/response-121.mp3",
    "./response-clips/response-122.mp3",
    "./response-clips/response-123.mp3",
    "./response-clips/response-131.mp3",
    "./response-clips/response-132.mp3",
    "./response-clips/response-133.mp3",
    "./response-clips/response-134.mp3",
    "./response-clips/response-135.mp3",
    "./response-clips/response-136.mp3",
    "./response-clips/response-137.mp3",
    "./response-clips/response-138.mp3",
    "./response-clips/response-139.mp3",
    "./response-clips/response-140.mp3",
    "./response-clips/response-141.mp3",
    "./response-clips/response-142.mp3",
    "./response-clips/response-143.mp3",
    "./response-clips/response-144.mp3",
    "./response-clips/response-001.mp3",
    "./response-clips/response-002.mp3",
    "./response-clips/response-003.mp3",
    "./response-clips/response-004.mp3",
    "./response-clips/response-005.mp3",
    "./response-clips/response-006.mp3",
    "./response-clips/response-007.mp3",
    "./response-clips/response-008.mp3",
    "./response-clips/response-009.mp3",
    "./response-clips/response-010.mp3",
    "./response-clips/response-011.mp3",
    "./response-clips/response-012.mp3",
    "./response-clips/response-013.mp3",
    "./response-clips/response-014.mp3",
    "./response-clips/response-015.mp3",
    "./response-clips/response-016.mp3",
    "./response-clips/response-017.mp3",
    "./response-clips/response-018.mp3",
    "./response-clips/response-019.mp3",
    "./response-clips/response-020.mp3",
    "./response-clips/response-021.mp3",
    "./response-clips/response-022.mp3",
    "./response-clips/response-023.mp3",
    "./response-clips/response-024.mp3",
    "./response-clips/response-025.mp3",
    "./response-clips/response-026.mp3",
    "./response-clips/response-027.mp3",
    "./response-clips/response-028.mp3",
    "./response-clips/response-029.mp3",
    "./response-clips/response-030.mp3",
    "./response-clips/response-145.mp3",
    "./response-clips/response-146.mp3",
    "./response-clips/response-124.mp3",
    "./response-clips/response-125.mp3",
    "./response-clips/response-126.mp3",
    "./response-clips/response-127.mp3",
    "./response-clips/response-128.mp3",
    "./response-clips/response-129.mp3",
    "./response-clips/response-130.mp3",
    "./response-clips/response-031.mp3",
    "./response-clips/response-032.mp3",
    "./response-clips/response-033.mp3",
    "./response-clips/response-034.mp3",
    "./response-clips/response-035.mp3",
    './GOlvl1.png',
    './GOlvl123.gif',
    './GOlvl2.png',
    './GOlvl3.1.png',
    './GOlvl3.2.png',
    './GOlvl3listo.png',











    './Writing_1.1.webp',
    './Writing_1.2.webp',
    './Writing_1.webp',
    './Writing_2.2.webp',
    './Writing_2.3.webp',
    './Writing_2.4.webp',
    './Writing_2.webp',
    './Writing_3.1.webp',
    './Writing_3.webp',
    './cleanse.html',
    './evidence-guide.js',
    './evidence-art/orb-1.png',
    './evidence-art/orb-2.png',
    './evidence-art/orb-3.png',
    './evidence-art/writing-1-1.png',
    './evidence-art/writing-1-2.png',
    './evidence-art/writing-1-3.png',
    './evidence-art/writing-1-4.png',
    './evidence-art/writing-2-1.png',
    './evidence-art/writing-2-2.png',
    './evidence-art/writing-2-3.png',
    './evidence-art/writing-2-4.png',
    './evidence-art/writing-3-1.png',
    './evidence-art/writing-3-2.png',
    './evidence-art/writing-3-3.png',
    './evidence-art/writing-3-4.png',
    './response-audio.js',
    './icons/app-192.png',
    './icons/app-512.png',
    './icons/apple-touch-icon.png',
    './manifest.webmanifest'
];
const ENTRY_ROUTES = [
    ["./", "./cleanse.html"],
    ["./cleanse.html", "./cleanse.html"]
];

// Only this registration's known shell URLs may enter its cache. Older unscoped
// caches are deliberately left alone: another application may still own them.
const SCOPE = new URL(self.registration.scope);
const CACHE_PREFIX = `vw-scope:${encodeURIComponent(SCOPE.href)}:`;
const CACHE_NAME = `${CACHE_PREFIX}${RELEASE}`;
const SHELL_URLS = new Set(APP_SHELL.map(path => new URL(path, SCOPE).href));
const ENTRY_URLS = new Map(ENTRY_ROUTES.map(([route, entry]) => [new URL(route, SCOPE).pathname, new URL(entry, SCOPE).href]));

self.addEventListener("install", event => {
    event.waitUntil(caches.open(CACHE_NAME)
        .then(cache => cache.addAll(APP_SHELL))
        .then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
    event.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map(key => caches.delete(key))))
        .then(() => self.clients.claim()));
});

async function networkResponse(request, key, cache) {
    const response = await fetch(request);
    // HTTP error pages and redirects must never replace known-good offline content.
    if (response && response.ok && response.type === "basic" && !response.redirected) {
        try { await cache.put(key, response.clone()); }
        catch (error) { console.warn("Veilwatch offline cache write failed", error); }
    }
    return response;
}

async function respond(request, key, networkFirst) {
    let cache;
    try { cache = await caches.open(CACHE_NAME); }
    catch (error) { return fetch(request); }
    if (!networkFirst) {
        const cached = await cache.match(key);
        if (cached) return cached;
    }
    try { return await networkResponse(request, key, cache); }
    catch (error) {
        const cached = await cache.match(key);
        if (cached) return cached;
        throw error;
    }
}

self.addEventListener("fetch", event => {
    const request = event.request;
    // Update checks with no-store must reach the network, not report stale versions.
    if (request.method !== "GET" || request.cache === "no-store") return;
    const url = new URL(request.url);
    if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
    // Ignore unknown URLs and queries on assets; never cache a private/foreign path.
    let key;
    if (request.mode === "navigate") {
        key = ENTRY_URLS.get(url.pathname);
        if (!key || url.search) return;
    } else {
        if (url.search || !SHELL_URLS.has(url.href)) return;
        key = url.href;
    }
    const networkFirst = request.mode === "navigate" || /\.(?:js|css|webmanifest)$/.test(url.pathname);
    event.respondWith(respond(request, key, networkFirst));
});
