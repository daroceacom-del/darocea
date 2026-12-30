/* Dar Ocea: always the newest version online, last opened version offline. Stores the app only, never the data. */
const C="darocea-app";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode!=="navigate")return;
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const r=await fetch(e.request,{cache:"no-cache"});if(r.ok)c.put("app",r.clone());return r;}
    catch(x){return (await c.match("app"))||Response.error();}
  })());
});
