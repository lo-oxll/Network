// الشبكة أولاً حتى تصل التحديثات، والمخزن عند انقطاع الإنترنت
const C='netlab-v2',F=['./','index.html','css/style.css','manifest.webmanifest',...['map','data','quiz','ftth','path','extra','labs'].map(n=>`js/${n}.js`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
