"use strict";

const RELEASE = "1.27.6";
const APP_SHELL = [
    "./footstep-clips/carpet-variation-01.mp3",
    "./footstep-clips/carpet-variation-02.mp3",
    "./footstep-clips/carpet-variation-03.mp3",
    "./footstep-clips/carpet-variation-04.mp3",
    "./footstep-clips/carpet-variation-05.mp3",
    "./footstep-clips/carpet-variation-06.mp3",
    "./footstep-clips/concrete-variation-07.mp3",
    "./footstep-clips/concrete-variation-08.mp3",
    "./footstep-clips/concrete-variation-09.mp3",
    "./footstep-clips/concrete-variation-10.mp3",
    "./footstep-clips/grass-variation-11.mp3",
    "./footstep-clips/grass-variation-12.mp3",
    "./footstep-clips/grass-variation-13.mp3",
    "./footstep-clips/grass-variation-14.mp3",
    "./footstep-clips/grass-variation-15.mp3",
    "./footstep-clips/metal-variation-16.mp3",
    "./footstep-clips/metal-variation-17.mp3",
    "./footstep-clips/metal-variation-18.mp3",
    "./footstep-clips/metal-variation-19.mp3",
    "./footstep-clips/metal-variation-20.mp3",
    "./footstep-clips/metal-variation-21.mp3",
    "./footstep-clips/metal-variation-22.mp3",
    "./footstep-clips/wood-variation-23.mp3",
    "./footstep-clips/wood-variation-24.mp3",
    "./footstep-clips/wood-variation-25.mp3",
    "./footstep-clips/wood-variation-26.mp3",
    "./footstep-clips/gravel-variation-27.mp3",
    "./footstep-clips/gravel-variation-28.mp3",
    "./footstep-clips/gravel-variation-29.mp3",
    "./footstep-clips/gravel-variation-30.mp3",
    "./footstep-clips/gravel-variation-31.mp3",
    "./footstep-clips/gravel-variation-32.mp3",
    "./footstep-clips/gravel-variation-33.mp3",
    "./footstep-clips/gravel-variation-34.mp3",
    "./footstep-clips/gravel-variation-35.mp3",
    "./footstep-clips/carpet-step.mp3",
    "./footstep-clips/concrete-step.mp3",
    "./footstep-clips/grass-step.mp3",
    "./footstep-clips/gravel-step.mp3",
    "./footstep-clips/metal-step.mp3",
    "./footstep-clips/wood-step.mp3",
    './Index.html',
    './footstep-profile.js',
    './footsteps.js',
    './manifest.webmanifest',
    './TOS_Cheat_Sheet_QB.png',
    './Veilwatch_Field_Reference.png',
    './cheat-sheet-viewer.html',
    './cheat-sheet-actions.js',
    '../affixer-matrix/response-audio.js',
    "../affixer-matrix/response-clips/response-036.mp3",
    "../affixer-matrix/response-clips/response-037.mp3",
    "../affixer-matrix/response-clips/response-038.mp3",
    "../affixer-matrix/response-clips/response-039.mp3",
    "../affixer-matrix/response-clips/response-040.mp3",
    "../affixer-matrix/response-clips/response-041.mp3",
    "../affixer-matrix/response-clips/response-042.mp3",
    "../affixer-matrix/response-clips/response-043.mp3",
    "../affixer-matrix/response-clips/response-044.mp3",
    "../affixer-matrix/response-clips/response-045.mp3",
    "../affixer-matrix/response-clips/response-046.mp3",
    "../affixer-matrix/response-clips/response-047.mp3",
    "../affixer-matrix/response-clips/response-048.mp3",
    "../affixer-matrix/response-clips/response-049.mp3",
    "../affixer-matrix/response-clips/response-050.mp3",
    "../affixer-matrix/response-clips/response-051.mp3",
    "../affixer-matrix/response-clips/response-052.mp3",
    "../affixer-matrix/response-clips/response-053.mp3",
    "../affixer-matrix/response-clips/response-054.mp3",
    "../affixer-matrix/response-clips/response-055.mp3",
    "../affixer-matrix/response-clips/response-056.mp3",
    "../affixer-matrix/response-clips/response-057.mp3",
    "../affixer-matrix/response-clips/response-058.mp3",
    "../affixer-matrix/response-clips/response-059.mp3",
    "../affixer-matrix/response-clips/response-060.mp3",
    "../affixer-matrix/response-clips/response-061.mp3",
    "../affixer-matrix/response-clips/response-062.mp3",
    "../affixer-matrix/response-clips/response-063.mp3",
    "../affixer-matrix/response-clips/response-064.mp3",
    "../affixer-matrix/response-clips/response-065.mp3",
    "../affixer-matrix/response-clips/response-066.mp3",
    "../affixer-matrix/response-clips/response-067.mp3",
    "../affixer-matrix/response-clips/response-068.mp3",
    "../affixer-matrix/response-clips/response-069.mp3",
    "../affixer-matrix/response-clips/response-070.mp3",
    "../affixer-matrix/response-clips/response-071.mp3",
    "../affixer-matrix/response-clips/response-072.mp3",
    "../affixer-matrix/response-clips/response-073.mp3",
    "../affixer-matrix/response-clips/response-074.mp3",
    "../affixer-matrix/response-clips/response-075.mp3",
    "../affixer-matrix/response-clips/response-005.mp3",
    "../affixer-matrix/response-clips/response-006.mp3",
    "../affixer-matrix/response-clips/response-007.mp3",
    "../affixer-matrix/response-clips/response-008.mp3",
    "../affixer-matrix/response-clips/response-009.mp3",
    "../affixer-matrix/response-clips/response-010.mp3",
    "../affixer-matrix/response-clips/response-011.mp3",
    "../affixer-matrix/response-clips/response-076.mp3",
    "../affixer-matrix/response-clips/response-077.mp3",
    "../affixer-matrix/response-clips/response-078.mp3",
    "../affixer-matrix/response-clips/response-079.mp3",
    "../affixer-matrix/response-clips/response-080.mp3",
    "../affixer-matrix/response-clips/response-081.mp3",
    "../affixer-matrix/response-clips/response-082.mp3",
    "../affixer-matrix/response-clips/response-083.mp3",
    "../affixer-matrix/response-clips/response-084.mp3",
    "../affixer-matrix/response-clips/response-085.mp3",
    "../affixer-matrix/response-clips/response-086.mp3",
    "../affixer-matrix/response-clips/response-087.mp3",
    "../affixer-matrix/response-clips/response-088.mp3",
    "../affixer-matrix/response-clips/response-089.mp3",
    "../affixer-matrix/response-clips/response-090.mp3",
    "../affixer-matrix/response-clips/response-091.mp3",
    "../affixer-matrix/response-clips/response-092.mp3",
    "../affixer-matrix/response-clips/response-093.mp3",
    "../affixer-matrix/response-clips/response-094.mp3",
    "../affixer-matrix/response-clips/response-095.mp3",
    "../affixer-matrix/response-clips/response-096.mp3",
    "../affixer-matrix/response-clips/response-097.mp3",
    "../affixer-matrix/response-clips/response-098.mp3",
    "../affixer-matrix/response-clips/response-099.mp3",
    "../affixer-matrix/response-clips/response-100.mp3",
    "../affixer-matrix/response-clips/response-101.mp3",
    "../affixer-matrix/response-clips/response-102.mp3",
    "../affixer-matrix/response-clips/response-103.mp3",
    "../affixer-matrix/response-clips/response-104.mp3",
    "../affixer-matrix/response-clips/response-105.mp3",
    "../affixer-matrix/response-clips/response-106.mp3",
    "../affixer-matrix/response-clips/response-107.mp3",
    "../affixer-matrix/response-clips/response-108.mp3",
    "../affixer-matrix/response-clips/response-109.mp3",
    "../affixer-matrix/response-clips/response-110.mp3",
    "../affixer-matrix/response-clips/response-111.mp3",
    "../affixer-matrix/response-clips/response-112.mp3",
    "../affixer-matrix/response-clips/response-113.mp3",
    "../affixer-matrix/response-clips/response-114.mp3",
    "../affixer-matrix/response-clips/response-115.mp3",
    "../affixer-matrix/response-clips/response-116.mp3",
    "../affixer-matrix/response-clips/response-117.mp3",
    "../affixer-matrix/response-clips/response-118.mp3",
    "../affixer-matrix/response-clips/response-119.mp3",
    "../affixer-matrix/response-clips/response-120.mp3",
    "../affixer-matrix/response-clips/response-121.mp3",
    "../affixer-matrix/response-clips/response-122.mp3",
    "../affixer-matrix/response-clips/response-123.mp3",
    "../affixer-matrix/response-clips/response-124.mp3",
    "../affixer-matrix/response-clips/response-125.mp3",
    "../affixer-matrix/response-clips/response-126.mp3",
    "../affixer-matrix/response-clips/response-127.mp3",
    "../affixer-matrix/response-clips/response-128.mp3",
    "../affixer-matrix/response-clips/response-129.mp3",
    "../affixer-matrix/response-clips/response-130.mp3",
    "../affixer-matrix/response-clips/response-131.mp3",
    "../affixer-matrix/response-clips/response-132.mp3",
    "../affixer-matrix/response-clips/response-133.mp3",
    "../affixer-matrix/response-clips/response-134.mp3",
    "../affixer-matrix/response-clips/response-135.mp3",
    "../affixer-matrix/response-clips/response-136.mp3",
    "../affixer-matrix/response-clips/response-137.mp3",
    "../affixer-matrix/response-clips/response-138.mp3",
    "../affixer-matrix/response-clips/response-139.mp3",
    "../affixer-matrix/response-clips/response-140.mp3",
    "../affixer-matrix/response-clips/response-141.mp3",
    "../affixer-matrix/response-clips/response-142.mp3",
    "../affixer-matrix/response-clips/response-143.mp3",
    "../affixer-matrix/response-clips/response-144.mp3",
    "../affixer-matrix/response-clips/response-145.mp3",
    "../affixer-matrix/response-clips/response-146.mp3",
    './icons/paranormal-tracker-192.png',
    './icons/paranormal-tracker-512.png',
    './icons/apple-touch-icon.png'
];
const ENTRY_ROUTES = [
    ["./", "./Index.html"],
    ["./Index.html", "./Index.html"],
    ["./cheat-sheet-viewer.html", "./cheat-sheet-viewer.html"]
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
    if (url.origin !== SCOPE.origin || (!url.pathname.startsWith(SCOPE.pathname) && !SHELL_URLS.has(url.href))) return;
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
