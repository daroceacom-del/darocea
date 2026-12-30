/* Dar Ocea: always the newest version online, last opened version offline. Stores the app only, never the data. */
const C="darocea-app";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add("lib/html2canvas-pro-2.8.1.min.js")).catch(()=>{}));});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  /* the PDF library: its name carries its version, so one copy is kept */
  if(u.origin===location.origin&&u.pathname.includes("/lib/")){
    e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(u.pathname);if(h)return h;
      const r=await fetch(e.request);if(r.ok)c.put(u.pathname,r.clone());return r;})());
    return;
  }
  if(e.request.mode!=="navigate")return;
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const r=await fetch(e.request,{cache:"no-cache"});if(r.ok)c.put("app",r.clone());return r;}
    catch(x){return (await c.match("app"))||Response.error();}
  })());
});
