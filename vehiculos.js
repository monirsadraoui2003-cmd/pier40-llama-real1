/* SAGAIR · VEHÍCULOS esculpidos: motos (4 modelos, 12 skins) y los del lobby (4x4, lancha, tu moto).
   Los modelos están en pj/ (m0..m3, c4, bo) y se descargan solo cuando hacen falta. a = pintura, b = detalle. */
(()=>{const X=[1,1,1];
window.VEH={
M:[{n:'COHETE',d:'La de serie: deportiva con los colores de tu equipo.',m:0,a:0,b:[.85,.88,.94],pr:0,r:0},
 {n:'CEREZA',d:'Rojo cereza y crema, recién encerada.',m:0,a:[.55,.012,.03],b:[.90,.80,.62],pr:90,r:0},
 {n:'AVISPA',d:'Amarilla y negra. Pica.',m:0,a:[.95,.52,.01],b:[.03,.03,.035],pr:130,r:1},
 {n:'LOBO NEGRO',d:'Chopper negra con llamas naranjas y mucho cromo.',m:1,a:[.022,.022,.028],b:[1,.24,.01],pr:180,r:1},
 {n:'REINA ROSA',d:'Chopper rosa chicle con llamas crema.',m:1,a:[.85,.09,.34],b:[1,.82,.62],pr:220,r:1},
 {n:'PIRATA',d:'Verde botella y oro viejo.',m:1,a:[.012,.13,.075],b:[.85,.50,.12],pr:280,r:1},
 {n:'NEÓN',d:'Carenada entera, con líneas de luz.',m:2,a:[.17,.03,.52],b:[.02,.60,.85],pr:350,r:2},
 {n:'TOKIO ROJO',d:'Roja y negra, nacida para la noche.',m:2,a:[.70,.012,.02],b:[.03,.03,.04],pr:420,r:2},
 {n:'ICEBERG',d:'Blanco hielo y azul profundo.',m:2,a:[.78,.88,.96],b:[.02,.12,.42],pr:500,r:2},
 {n:'DRAGÓN VERDE',d:'Cuernos, colmillos, escamas y cola.',m:3,a:[.03,.30,.06],b:[.80,.62,.16],pr:650,r:3},
 {n:'BESTIA DE LAVA',d:'Negra por fuera, fuego por dentro.',m:3,a:[.06,.016,.012],b:[1,.20,.01],pr:800,r:3},
 {n:'LLAMA DE ORO',d:'Oro macizo de cuernos a cola. La más cara del garaje.',m:3,a:[1,.60,.13],b:[.95,.90,.78],met:.92,ro:.2,pr:1200,r:3}],
// Lo que sale detrás de ti en el menú. x,z = dónde te sientas; h = altura; sp = agua alrededor
L:[{n:'SORPRESA',d:'Cada vez que entras sale uno distinto de los tuyos.',k:'?',pr:0,r:0,i:'🎲'},
 {n:'DEPORTIVO',d:'Tu coche de La Plaza, sentado en el capó.',k:'car',x:1.9,z:0,h:.785,pr:0,r:0,i:'🚗'},
 {n:'4X4 SAFARI',d:'Todoterreno abierto, con focos y rueda de repuesto.',k:'c4',a:[.56,.36,.15],b:[.90,.82,.62],x:2.02,z:0,h:.825,rt:-Math.PI/2,pr:0,r:0},
 {n:'LANCHA',d:'En el puerto, sentado en la borda con los pies al agua.',k:'bo',a:[.84,.88,.90],b:[.02,.30,.38],x:.95,z:.60,h:.83,sp:1,pr:0,r:0},
 {n:'TU MOTO',d:'La moto que tengas puesta en Moto Gol.',k:'mo',i:'🏍️',x:.10,z:.22,h:1.045,pr:0,r:0},
 {n:'4X4 ROJO',d:'Rojo rally con franja blanca.',k:'c4',a:[.60,.015,.02],b:[.85,.85,.85],x:2.02,z:0,h:.825,rt:-Math.PI/2,pr:180,r:1},
 {n:'4X4 NOCHE',d:'Negro con franja de oro.',k:'c4',a:[.02,.022,.028],b:[.90,.52,.10],x:2.02,z:0,h:.825,rt:-Math.PI/2,pr:350,r:2},
 {n:'YATE LIGA SAGAIR',d:'Negro y oro. El capricho del puerto.',k:'bo',a:[.02,.022,.03],b:[.95,.55,.12],x:.95,z:.60,h:.83,sp:1,pr:700,r:3}],
SC:{m:2,c:5,b:5},c:new Map,
file(o){return o.k=='c4'?'c4':o.k=='bo'?'bo':'m'+o.m},
// Pinta un modelo: devuelve {b:geometría, w:rueda} (promesa, se guarda)
get(THREE,o,team,lo){const f=VEH.file(o),k=f+'|'+(o.a||team)+'|'+o.b+'|'+team+'|'+(lo?1:0);if(!VEH.c.has(k)){const p=PJ.load(f).then(R=>{const Q=R[lo?1:0],s=VEH.SC[f[0]],G={},A=o.a||team,D=[.028,.030,.036];for(const n in Q){const q=Q[n],N=q.n,P=q.P.map(v=>v*s),C=q.C.slice(),W=q.A.slice(),B=THREE.BufferAttribute;for(let i=0;i<N;i++){const c=Math.floor(W[i*4+3]),j=i*3;if(c==1){const x=C[j],y=C[j+1],z=C[j+2];for(let e=0;e<3;e++)C[j+e]=x*A[e]+y*o.b[e]+z*D[e];if(o.met&&z<.3){W[i*4]=o.ro;W[i*4+1]=o.met}}else if(c==2)for(let e=0;e<3;e++)C[j+e]=team[e];W[i*4+3]=0}
  const g=G[n]=new THREE.BufferGeometry();g.setAttribute('position',new B(P,3));g.setAttribute('normal',new B(q.N,3));g.setAttribute('uv',new B(q.U,2));g.setAttribute('color',new B(C,3));g.setAttribute('aP',new B(W,4));g.setIndex(new B(N>65535?q.I:Uint16Array.from(q.I),1));g.computeBoundingSphere()}return G});VEH.c.set(k,p);p.catch(()=>VEH.c.delete(k))}return VEH.c.get(k)},
// Grupo listo para poner en la escena (las motos llevan dos ruedas)
mesh(THREE,mat,o,team){const g=new THREE.Group();g.rdy=VEH.get(THREE,o,team||[.05,.45,1]).then(G=>{const add=(q,x,y,z)=>{const m=new THREE.Mesh(q,mat);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.position.set(x,y,z);g.add(m);return m};add(G.b,0,0,0);if(G.w){g.f=add(G.w,0,.385,-.92);g.f.rotation.y=.18;g.r=add(G.w,0,.385,.80)}return g});g.rdy.catch(()=>{});return g}};
})();
