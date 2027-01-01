const CACHE="zippo-lighter-v12";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(["./", "index.html", "lighters.json", "assets-1.js", "assets-2.js", "assets-3.js", "assets-4.js", "assets-5.js", "assets-6.js", "assets-7.js", "assets-8.js", "assets-9.js", "assets-10.js", "assets-11.js", "assets-12.js", "assets-13.js", "assets-14.js", "assets-15.js", "assets-16.js", "assets-17.js", "assets-18.js", "assets-19.js", "assets-20.js", "assets-21.js", "assets-22.js", "assets-23.js", "assets-24.js", "icon180-v8.png", "icon167-v8.png", "icon152-v8.png", "icon120-v8.png", "icon512-v8.png", "assets/snd/open.mp3", "assets/snd/close.mp3", "assets/snd/light1.mp3", "assets/snd/blow.mp3", "assets/snd/zippo.mp3"].map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.pathname.endsWith(".mp3"))return; /* audio bypass */
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
    if(r.ok&&e.request.method==="GET"){const c=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,c))}
    return r;
  }).catch(()=>hit)));
});
