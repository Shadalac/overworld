// OverWorld offline cache. Bump VERSION when you upload a new index.html.
const VERSION='overworld-v26';
const SHELL=['./','./index.html','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(url.origin!==location.origin&&!font)return;
  // App files: network first so updates arrive, cache when offline. Fonts: cache first.
  if(font){e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put(req,c));return res})));return}
  e.respondWith(fetch(req).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(req,c))}return res}).catch(()=>caches.match(req).then(r=>r||caches.match('./index.html'))));
});
