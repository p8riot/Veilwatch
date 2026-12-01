"use strict";

const RELEASE = "1.27.1";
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
    './icons/paranormal-tracker-192.png',
    './icons/paranormal-tracker-512.png',
    './icons/apple-touch-icon.png'
];
const ENTRY_ROUTES = [
    ["./", "./Index.html"],
    ["./Index.html", "./Index.html"]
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
