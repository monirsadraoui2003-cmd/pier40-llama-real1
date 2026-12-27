/* Modo sin internet. Con conexión se usa siempre la última versión; sin ella, la copia guardada.
   Si cambias three.min.js, peerjs.min.js o los iconos, sube el número de CACHE. */
const CACHE='pier40-v14',FILES=['./','three.min.js','peerjs.min.js','skins.js?v=3','skins.webp?v=4','maps.webp?v=3','maps9.webp?v=1','maps6.webp?v=1','mapas.js?v=4','cielo.js?v=1','moto.js?v=1','zombis.js?v=1','modos.js?v=4','amigos.js?v=6','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pier40-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);const net=fetch(r).then(x=>{if(x.ok)c.put('./',x.clone());return x});net.catch(()=>{});
  const old=await c.match('./');if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),4000))])})());return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
