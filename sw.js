// The shell is stable across game versions. Game files are staged separately.
const storage='floorball-shell-177312c2fd321d27'
const base=new URL('./',self.location.href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(storage)
 await cache.add(new Request(new URL('index.html',base),{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('floorball-shell-')&&key!==storage)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.mode!=='navigate'||url.origin!==base.origin||![base.pathname,base.pathname+'index.html'].includes(url.pathname))return
 e.respondWith(caches.open(storage).then(c=>c.match(new URL('index.html',base))).then(r=>r||fetch(e.request)).catch(()=>fetch(e.request)))
})
