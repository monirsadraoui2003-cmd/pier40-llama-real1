/* Modo sin internet. Con conexión se usa siempre la última versión; sin ella, la copia guardada.
   Si cambias three.min.js, peerjs.min.js o los iconos, sube el número de CACHE. */
// Los personajes (pj/) y los sonidos (son/) van en su propia caja, que no se borra al actualizar: se guardan al usarlos o en segundo plano
const PJC='pj-v2',CACHE='pier40-v35',FILES=['./','three.min.js','peerjs.min.js','skins.js?v=5','personajes.js?v=3','portada.webp?v=1','skins.webp?v=7','maps.webp?v=4','maps9.webp?v=2','maps6.webp?v=2','mapas.js?v=7','cielo.js?v=2','moto.js?v=6','zombis.js?v=6','modos.js?v=8','amigos.js?v=19','plaza.js?v=13','descargar.js?v=3','sonido.js?v=4','servidores.js?v=7','jets.js?v=3','vehiculos.js?v=2','extras.webp?v=2','octagono.js?v=4','misiones.js?v=4','maps10.webp?v=2','carcel.js?v=1','maps11.webp?v=1','barcos.js?v=1','maps12.webp?v=1','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('pier40-')&&n!==CACHE||n.startsWith('pj-')&&n!==PJC)).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);const net=fetch(r).then(x=>{if(x.ok)c.put('./',x.clone());return x});net.catch(()=>{});
  const old=await c.match('./');if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),4000))])})());return}
 if(r.url.includes('/pj/')||r.url.includes('/son/')){e.respondWith((async()=>{const c=await caches.open(PJC),o=await c.match(r);if(o)return o;const x=await fetch(r);if(x.ok){const k=x.clone();e.waitUntil(c.put(r,k).catch(()=>{}))}return x})());return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
