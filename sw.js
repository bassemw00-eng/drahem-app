const C="drahem-v2";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))
});
self.addEventListener("push",e=>{
  let d={};
  try{d=e.data.json()}catch(x){d={title:"إشعار جديد",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"صيدليات دراهم",{
    body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",
    tag:d.tag||"drahem",renotify:true,requireInteraction:true,
    vibrate:[300,150,300,150,300],lang:"ar",dir:"rtl",
    data:{url:d.url||"./"}}))
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{
    for(const c of l){if("focus" in c)return c.focus()}
    return clients.openWindow(e.notification.data.url||"./")}))
});
