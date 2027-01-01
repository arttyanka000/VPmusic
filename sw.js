const CACHE='vp-v16';

const SHELL=[

  './',

  './index.html',

  './style.css',

  './app.js',

  './manifest.json',

  './icon-180.png',

  './icon-192.png',

  './icon-512.png',

  './icon-maskable-512.png'

];



self.addEventListener('install',event=>{

  event.waitUntil((async()=>{

    const cache=await caches.open(CACHE);

    await cache.addAll(SHELL);

    await self.skipWaiting();

  })());

});



self.addEventListener('activate',event=>{

  event.waitUntil((async()=>{

    const names=await caches.keys();

    await Promise.all(names.filter(name=>name.startsWith('vp-v')&&name!==CACHE).map(name=>caches.delete(name)));

    await self.clients.claim();

  })());

});



self.addEventListener('fetch',event=>{

  const req=event.request;

  if(req.method!=='GET')return;

  const url=new URL(req.url);

  if(url.origin!==self.location.origin)return;



  if(req.mode==='navigate'){

    event.respondWith((async()=>{

      try{

        const res=await fetch(req);

        if(res.ok){const cache=await caches.open(CACHE);await cache.put(new URL('./index.html',self.registration.scope),res.clone())}

        return res;

      }catch(e){return await caches.match(new URL('./index.html',self.registration.scope))||Response.error()}

    })());

    return;

  }



  event.respondWith((async()=>{

    const cache=await caches.open(CACHE);

    try{

      const res=await fetch(req);

      if(res.ok)await cache.put(req,res.clone());

      return res;

    }catch(e){return (await cache.match(req))||Response.error()}

  })());

});

