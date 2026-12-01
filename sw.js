// Service worker : fonctionne hors-ligne après la première visite. Change le numéro de version à chaque mise à jour.
const CACHE='konnect-congo-v1';
const FILES=["./", "index.html", "manifest.json", "style.css", "app.js", "database.js", "navigation.js", "logo.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>r.mode==='navigate'?caches.match('index.html'):undefined)))});
