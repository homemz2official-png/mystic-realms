// Mystic Realms - rede primeiro: sempre busca a versão nova; sem internet usa a cópia guardada
const V='mr-host-v1',F=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;const u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/a/')||q.headers.has('range'))return;
e.respondWith(fetch(q,{cache:'no-cache'}).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(q,c))}return n}).catch(()=>caches.match(q).then(r=>r||caches.match('./index.html'))))});
