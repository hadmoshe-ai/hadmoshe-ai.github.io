const C='garden-1',A=["./", "index.html", "manifest.json", "fonts.css", "privacy.html", "icon-192.png", "icon-512.png", "assistant-hebrew-400-normal.woff2", "assistant-latin-400-normal.woff2", "assistant-hebrew-600-normal.woff2", "assistant-latin-600-normal.woff2", "assistant-hebrew-700-normal.woff2", "assistant-latin-700-normal.woff2", "secular-one-hebrew-400-normal.woff2", "secular-one-latin-400-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('garden-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// network first, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
