/* DINEX service worker: lets the site install as an app and open offline.
   Pages are fetched fresh when online, so every new deploy shows up right away. */
const V="dinex-v2",ROOT=self.registration.scope,
SHELL=[ROOT,ROOT+"manifest.json",ROOT+"icons/icon-192.png",ROOT+"icons/icon-512.png",ROOT+"icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==location.origin)return;           // live news, forms and analytics go straight to the network
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(ROOT,c));return x}).catch(()=>caches.match(ROOT)));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x})))});
