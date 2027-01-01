/* DINEX service worker: lets the site install as an app and open offline.
   Pages are fetched fresh when online, so every new deploy shows up right away. */
const V="dinex-v12",ROOT=self.registration.scope,
SHELL=[ROOT,ROOT+"manifest.json",ROOT+"icon-192.png",ROOT+"icon-512.png",ROOT+"apple-touch-icon.png"];
/* a missing file no longer blocks installation: each item is cached on its own */
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==location.origin||u.pathname.startsWith("/s/")||u.pathname==="/share"||u.pathname.startsWith("/api/")||u.pathname==="/pwa.js")return;           // live news (BBC, CNN, Reuters, Bangladesh sources), forms and analytics go straight to the network
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>x.ok&&h.put(r,c));return x}).catch(()=>caches.match(r).then(h=>h||caches.match(ROOT))));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x})))});
