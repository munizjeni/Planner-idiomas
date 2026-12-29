const C='planner-v10',A=['./','index.html','banco.js','extras.js','pratica.js','manifest.webmanifest','icon.png','cormorant-garamond-700.woff2','caveat-500.woff2','patrick-hand-400.woff2','dm-sans-400.woff2','dm-sans-700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
