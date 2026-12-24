self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Network only: never cache Firebase or stale club data.
self.addEventListener('fetch',e=>{if(e.request.method==='GET' && e.request.mode==='navigate' && new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request));});
