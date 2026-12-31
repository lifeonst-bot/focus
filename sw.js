// 인터넷이 되면 새 버전을 받고, 안 되면 저장해 둔 앱을 엶
const C='focus-v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
  if(!old)return net;return Promise.race([net,new Promise(r=>setTimeout(()=>r(old),2500))]).catch(()=>old)}))});
