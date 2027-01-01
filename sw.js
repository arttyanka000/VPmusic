/* VP music — service worker, кэш v17 */

const CACHE='vp-v17'; /* G: версия поднята; /api/* больше не кэшируется, 206 — тоже */

/* G: только статические файлы оболочки — manifest.json и PNG-иконки пока отсутствуют
   в репозитории (см. отчёт); когда появятся, добавить их обратно в SHELL,
   иначе cache.addAll падает и worker не устанавливается */

const SHELL=[

  './',

  './index.html',

  './style.css',

  './app.js'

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

  /* G: /api/* не кэшируем — треки и так живут в IndexedDB, а ответ Vercel больше ~4.5 МБ */

  if(url.pathname.startsWith('/api/'))return;



  if(req.mode==='navigate'){

    event.respondWith((async()=>{

      try{

        const res=await fetch(req);

        if(res.status===200){const cache=await caches.open(CACHE);await cache.put(new URL('./index.html',self.registration.scope),res.clone())}

        return res;

      }catch(e){return await caches.match(new URL('./index.html',self.registration.scope))||Response.error()}

    })());

    return;

  }



  event.respondWith((async()=>{

    const cache=await caches.open(CACHE);

    try{

      const res=await fetch(req);

      if(res.status===200)await cache.put(req,res.clone());   /* не кэшируем 206 и прочие не-200 */

      return res;

    }catch(e){return (await cache.match(req))||Response.error()}

  })());

});
