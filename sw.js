/* Modo sin internet. Con conexión se usa siempre la última versión; sin ella, la copia guardada.
   Si cambias three.min.js, peerjs.min.js o los iconos, sube el número de CACHE. */
// Los personajes (pj/) van en su propia caja, que no se borra al actualizar: se guardan al usarlos o en segundo plano
const PJC='pj-v2',CACHE='pier40-v23',FILES=['./','three.min.js','peerjs.min.js','skins.js?v=4','personajes.js?v=2','skins.webp?v=6','maps.webp?v=3','maps9.webp?v=1','maps6.webp?v=1','mapas.js?v=6','cielo.js?v=1','moto.js?v=4','zombis.js?v=4','modos.js?v=5','amigos.js?v=12','plaza.js?v=10','descargar.js?v=1','servidores.js?v=2','jets.js?v=2','vehiculos.js?v=1','extras.webp?v=2','octagono.js?v=2','misiones.js?v=2','maps10.webp?v=1','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('pier40-')&&n!==CACHE||n.startsWith('pj-')&&n!==PJC)).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);const net=fetch(r).then(x=>{if(x.ok)c.put('./',x.clone());return x});net.catch(()=>{});
  const old=await c.match('./');if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),4000))])})());return}
 if(r.url.includes('/pj/')){e.respondWith((async()=>{const c=await caches.open(PJC),o=await c.match(r);if(o)return o;const x=await fetch(r);if(x.ok){const k=x.clone();e.waitUntil(c.put(r,k).catch(()=>{}))}return x})());return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
