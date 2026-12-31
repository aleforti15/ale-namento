const C='ale-2',F=['./','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// rete per prima, cosi' gli aggiornamenti arrivano da soli; senza campo dopo 2,5 secondi usa la copia salvata
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),k=e.request.mode=='navigate'?'./':e.request;
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});net.catch(()=>{});
  const old=await c.match(k);if(!old)return net;
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(r,2500,old))])})())});
