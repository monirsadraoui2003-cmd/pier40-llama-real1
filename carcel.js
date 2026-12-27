/* SAGAIR · mapa 11, «La Cárcel»: el mapa más grande. Pabellón de celdas de dos pisos, patio, duchas con jabón, torres con foco y tirolinas.
   Aquí se desliza y se salta: LO son huecos bajos que se cruzan deslizándose, ZIP tirolinas, CAM colchones que botan y JAB suelo con jabón.
   Todo es simétrico: cada pieza (x, z) tiene su gemela en (−x, −z). Solo se descarga si juegas en él. */
(()=>{const PI=Math.PI,TAU=PI*2,mir=L=>L.concat(L.map(([x,z,...r])=>[-x,-z,...r]));
MAPAS[11]={
 floats:[{t:'cont',x:0,z:25,y:4.8},{t:'cont',x:0,z:-25,y:4.8},{t:'hex',x:22.5,z:0,y:4.8},{t:'hex',x:-22.5,z:0,y:4.8}],
 pads:[[10,27.4,0,7],[-10,-27.4,1,7],[30,6.6,2,7],[-30,-6.6,3,7]],
 vents:[[24.9,28.6,8.4],[-24.9,-28.6,8.4],[24.9,-28.6,8.4],[-24.9,28.6,8.4]],hoops:[],
 cells:[{f:0},{f:1},{f:2},{f:3},{x:0,y:6.9,z:0},{x:12.2,y:6.8,z:8.5},{x:-12.2,y:6.8,z:-8.5}],
 ice:[[22.5,0,3.7],[-22.5,0,3.7]],
 spawns:mir([[0,17.6],[-2.4,14],[12.4,20.4],[30,21],[25.6,-22.6],[16,-26.4],[15.6,-4],[7.2,1]]),
 tips:[[1,'🏃 Corre hacia un hueco bajo: tu leyenda se DESLIZA sola por debajo'],[7,'Corre + AGACHARTE = deslizarte. Si saltas mientras te deslizas, llegas mucho más lejos'],[14,'El aire de las torres te sube: arriba hay TIROLINA hasta el tejado de las celdas'],[21,'🧼 En las duchas hay jabón: deslízate y saldrás disparado'],[28,'🚨 Cuando suene la alarma, que no te pille el foco: verán dónde estás']],
 signs:[['#1c2430','#ffcf5a','LA CÁRCEL','ROCA LLAMA'],['#ffb01a','#15151a','¡DESLIZA!','CORRE HACIA EL HUECO'],['#7a1512','#ffe9d6','ALTO','ZONA VIGILADA'],['#0d3a4a','#bff3ff','DUCHAS','¡CUIDADO CON EL JABÓN!']],
 sky:'c*vec3(.60,.72,.92)'
};
MAPAS.mas=MAPAS.mas||{};MAPAS.mas[11]=K=>{
 const{rr,mul,mix3,T,MM,clamp,lerp,rbox,lathe,cyl,tube,plate,ball,quadG,addCol,addCyl,gAO,scene,sun,hemi,S,Z,M,MAP,PLATS,drawPads,drawAll,signUV,tex,Un,CY,AO,DY,llama,air,Batch,cv,waterMat,Pr}=K;
 const CO=[.66,.66,.63],C2=[.50,.52,.52],TE=[.20,.36,.38],GN=[.10,.105,.12],ME=[.44,.47,.51],NA=[1,.42,.05],AM=[1,.72,.12],em={e:2},hl={r:.38,m:.55},wa=[1,.80,.50],uvw=k=>({r:.88,ao:AO,uv:(u,v,x,y,z)=>[(x+z)*k,y*k+z*k*.2]});
 const LO=DY.LO=[],ZP=DY.ZP=[],CAM=DY.CAM=[],HO=[],BR=[];
 const mesh=(b,sh)=>{const q=new THREE.Mesh(b.geo?b.geo():b,M.solid);q.castShadow=!!sh;q.receiveShadow=true;scene.add(q);return q};
 // Bloque de hormigón con choque
 const box=(x,z,w,d,y0,y1,c=CO,o={})=>{S.conc.add(rbox(w,y1-y0,d,.03),T(x,(y0+y1)/2,z),c,uvw(.32));addCol(x,z,w,d,y0,y1,0,{kind:'cont',...o});if(y0<.1)gAO(x,z,w,d,0,.4,.45)},
 plat=(x,z,w,d,y,c=C2)=>{S.conc.add(rbox(w,.16,d,.02),T(x,y-.08,z),c,uvw(.32));addCol(x,z,w,d,y-.16,y,0,{ow:1,kind:'plat'});PLATS.push({x,z,hx:w/2-.3,hz:d/2-.3,y})},
 deco=(g,m,c,o=hl)=>S.solid.add(g,m,c,o),
 // Barandilla: l de largo, v=1 va a lo largo de z
 rail=(x,z,l,v,y)=>{for(const q of[.45,.86])deco(rbox(l,.045,.045,.01),T(x,y+q,z,v?PI/2:0),AM,{r:.5});for(let i=0,n=Math.max(1,Math.round(l/1.5));i<=n;i++){const t=(i/n-.5)*(l-.05);deco(rbox(.05,.88,.05,.01),T(x+(v?0:t),y+.44,z+(v?t:0)),GN)}addCol(x,z,v?.08:l,v?l:.08,y,y+.88,0,{kind:'panel',noTop:1,nb:1})},
 // Barrotes de celda: las balas y la vista pasan entre ellos
 bars=(x,z,l,v,y,h)=>{for(let i=0,n=Math.round(l/.17);i<=n;i++){const t=(i/n-.5)*(l-.05);BR.push([x+(v?0:t),y+h/2,z+(v?t:0),h])}for(const q of[.08,h*.5,h-.06])deco(rbox(l,.07,.07,.01),T(x,y+q,z,v?PI/2:0),GN);addCol(x,z,v?.12:l,v?l:.12,y,y+h,0,{kind:'panel',noTop:1,nb:1})},
 // Franjas amarillas y negras y flecha: aquí se pasa deslizándose
 marca=(x,y,z,w,ry)=>{S.hazard.add(rbox(w,.15,.05,.01),T(x,y,z,ry),[1,1,1],{r:.5,uv:(u,v,a,b)=>[a*.9,b*.9+.3]});for(const s of[-1,1])S.hazard.add(rbox(.13,y+.07,.05,.01),T(x+Math.cos(ry)*(w/2-.03)*s,(y+.07)/2,z-Math.sin(ry)*(w/2-.03)*s),[1,1,1],{r:.5,uv:(u,v,a,b)=>[a*.9,b*.9]});for(let i=0;i<3;i++)deco(plate([[-.13,0],[0,.09],[.13,0],[.13,.05],[0,.14],[-.13,.05]],.02,.003),MM(T(x+Math.sin(ry)*.05,y+.42-i*.11,z+Math.cos(ry)*.05,ry),T(0,0,0,0,0,PI)),CY,{e:2.2})},
 // Hueco bajo: ax 0 se cruza a lo largo de x, 1 a lo largo de z
 low=(x,z,hw,hl,ax)=>LO.push({x,z,hw,hl,ax}),
 // Alcantarilla: caja de hormigón hueca que se cruza deslizándose
 alca=(x,z,l,ax,w=1.9)=>{const v=ax,a=v?w+.5:l,b=v?l:w+.5;S.conc.add(rbox(a,.52,b,.04),T(x,.92,z),CO,uvw(.32));addCol(x,z,a,b,.66,1.18,0,{kind:'crate',lo:1});for(const s of[-1,1]){const X=x+(v?s*(w/2+.125):0),Q=z+(v?0:s*(w/2+.125));S.conc.add(rbox(v?.25:l,.7,v?l:.25,.03),T(X,.33,Q),C2,uvw(.32));addCol(X,Q,v?.25:l,v?l:.25,0,1.18,0,{kind:'crate'});marca(x+(v?0:s*(l/2+.03)),.74,z+(v?s*(l/2+.03):0),w+.4,v?(s>0?0:PI):s*PI/2)}deco(rbox(v?w:l,.02,v?l:w,.005),T(x,.012,z),[.03,.035,.04],{r:.3});gAO(x,z,a,b,0,.6,.5);low(x,z,w/2,l/2,ax)},
 // Muro con un hueco bajo en medio (ax: dirección en la que se cruza)
 muroH=(x,z,L,h,ax,g=0,c=TE)=>{const w=1.9,v=ax,A=-L/2,B=L/2,p=(a,b,y0,y1,o)=>{const m=(a+b)/2,l=b-a;box(x+(v?m:0),z+(v?0:m),v?l:.34,v?.34:l,y0,y1,c,o)};p(A,g-w/2,0,h);p(g+w/2,B,0,h);p(g-w/2,g+w/2,.66,h,{lo:1});const X=x+(v?g:0),Q=z+(v?0:g);for(const s of[-1,1])marca(X+(v?0:s*.2),.74,Q+(v?s*.2:0),w+.1,v?(s>0?0:PI):s*PI/2);low(X,Q,w/2,.2,ax)},
 // Mesa de comedor: por debajo se pasa deslizándose
 mesa=(x,z,l,ax=1)=>{const v=ax;S.solid.add(rbox(v?l:1.1,.11,v?1.1:l,.03),T(x,.74,z),[.46,.50,.54],{r:.28,m:.6});for(const s of[-1,1]){deco(cyl(.05,.05,.7,8),T(x+(v?s*(l/2-.18):0),.35,z+(v?0:s*(l/2-.18))),GN);deco(cyl(.24,.26,.04,12),T(x+(v?s*(l/2-.18):0),.02,z+(v?0:s*(l/2-.18))),GN)}deco(rbox(v?l-.1:.05,.05,v?.05:l-.1,.01),T(x,.67,z),GN);for(let i=0;i<4;i++){const t=(i-1.5)*l/4.4,X=x+(v?t:.24*(i%2?1:-1)),Q=z+(v?.24*(i%2?1:-1):t);deco(rbox(.42,.025,.30,.01),T(X,.81,Q,v?0:PI/2),[NA,TE,AM][i%3],{r:.4});deco(lathe([[.0001,0],[.045,0],[.05,.10],[.04,.10],[.0001,.02]],10),T(X+.1,.82,Q),ME)}addCol(x,z,v?l:1.1,v?1.1:l,.66,.80,0,{kind:'crate',lo:1});gAO(x,z,v?l:1.1,v?1.1:l,0,.35,.4);low(x,z,(v?l:l)/2-.1,.55,ax)},
 cartel=(x,y,z,ry,w,i)=>{S.sign.add(quadG(w,w/2),T(x,y,z,ry),[1,1,1],{r:.5,uv:signUV(i)});deco(rbox(w+.16,w/2+.16,.06,.03),T(x-Math.sin(ry)*.045,y,z-Math.cos(ry)*.045,ry),GN)};

 // ── Suelo de hormigón con losas, pista de baloncesto y líneas
 {const N=2048,R=33.4,k=N/(R*2),[c,x]=cv(N),X=v=>(v+R)*k,nz=(a,b)=>Math.abs(Math.sin(a*12.9898+b*78.233)*43758.5453)%1;x.fillStyle='#6d6f6c';x.fillRect(0,0,N,N);
  for(let i=0;i<23;i++)for(let j=0;j<23;j++){const q=nz(i,j),l=92+q*24|0;x.fillStyle=`rgb(${l+2},${l+3},${l-2})`;x.fillRect(X(-R+i*3)+1.5,X(-R+j*3)+1.5,3*k-3,3*k-3)}
  for(let i=0;i<2600;i++){const q=Math.random();x.fillStyle=`rgba(${q<.6?'28,28,30':'200,198,190'},${.02+Math.random()*.06})`;x.beginPath();x.ellipse(Math.random()*N,Math.random()*N,3+Math.random()*34,2+Math.random()*20,Math.random()*3,0,TAU);x.fill()}
  x.strokeStyle='rgba(24,24,26,.5)';x.lineWidth=1.6;for(let i=0;i<70;i++){let a=Math.random()*N,b=Math.random()*N;x.beginPath();x.moveTo(a,b);for(let j=0;j<6;j++)x.lineTo(a+=(Math.random()-.5)*46,b+=(Math.random()-.5)*46);x.stroke()}
  const re=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(X(a-w/2),X(b-h/2),w*k,h*k)},li=(a,b,w,h)=>x.strokeRect(X(a-w/2),X(b-h/2),w*k,h*k),ci=(a,b,r)=>{x.beginPath();x.arc(X(a),X(b),r*k,0,TAU);x.stroke()};
  re(0,0,28,20,'rgba(58,72,70,.75)');for(let i=0;i<28;i++)for(let j=0;j<20;j++)if((i+j)%2)re(-13.5+i,-9.5+j,.97,.97,'rgba(190,196,180,.16)');
  for(const s of[-1,1]){re(0,21.6*s,17,11,s>0?'rgba(150,62,34,.85)':'rgba(30,92,104,.85)');x.strokeStyle='#e8e2cf';x.lineWidth=.09*k;li(0,21.6*s,17,11);ci(0,21.6*s,1.8);x.beginPath();x.moveTo(X(0),X(21.6*s-5.5));x.lineTo(X(0),X(21.6*s+5.5));x.stroke();for(const u of[-1,1]){li(6.7*u,21.6*s,3.6,3.8);ci(4.9*u,21.6*s,1.4)}
   re(22.5*s,0,11,9.4,'#9fb9b4');for(let i=0;i<22;i++)for(let j=0;j<19;j++)re(22.5*s-5.25+i*.5,-4.5+j*.5,.46,.46,(i+j)%7?'#c6dcd6':'#5fa7a4');
   x.strokeStyle='#e5a91c';x.lineWidth=.12*k;li(28.6*s,28.6,6,6);li(28.6*s,-28.6,6,6);x.setLineDash([.6*k,.45*k]);x.beginPath();x.moveTo(X(14.6*s),X(0));x.lineTo(X(16.6*s),X(0));x.moveTo(X(0),X(10.6*s));x.lineTo(X(0),X(16*s));x.stroke();x.setLineDash([])}
  x.font=`900 ${2.1*k}px system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(236,228,205,.55)';for(const s of[-1,1]){x.save();x.translate(X(0),X(13.4*s));x.rotate(s>0?0:PI);x.fillText(s>0?'BLOQUE A':'BLOQUE B',0,0);x.restore()}
  const m=new THREE.MeshStandardMaterial({map:tex(c,{rep:false,an:8}),roughness:.86,metalness:.02});m.envMapIntensity=.55;m.onBeforeCompile=s=>{s.uniforms.tD={value:M.conc.map||null};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position.xy;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;uniform sampler2D tD;').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=.30+.74*texture2D(tD,vG*.33).g;')};
  const g=new THREE.Mesh(new THREE.PlaneGeometry(R*2,R*2),m);g.rotation.x=-PI/2;g.receiveShadow=true;scene.add(g)}

 // ── Muralla con alambre de espino
 for(let e=0;e<4;e++){const m=T(0,0,0,e*PI/2),o=uvw(.32);S.conc.add(rbox(66,5.6,.7,.05),MM(m,T(0,2.8,32.75)),C2,o);S.conc.add(rbox(66.4,.3,1,.05),MM(m,T(0,5.7,32.75)),CO,o);S.solid.add(rbox(64,.5,.03,.01),MM(m,T(0,1.35,32.38)),TE,{r:.8});for(let i=0;i<9;i++){S.conc.add(rbox(.7,5.7,.5,.06),MM(m,T(-30+i*7.5,2.85,32.3)),CO,o);deco(rbox(.05,1,.05,.01),MM(m,T(-30+i*7.5,6.3,32.6)),GN)}
  const P=[];for(let i=0;i<=230;i++){const a=i*.92;P.push([-32+i*64/230,6.25+Math.sin(a)*.30,32.62+Math.cos(a)*.30])}deco(tube(P,.014,3,{cap:false}),m,[.62,.64,.68],{r:.3,m:.8});for(const y of[6.1,6.7])deco(rbox(64,.02,.02,.004),MM(m,T(0,y,32.62)),ME)}
 for(const[x,z,w,d]of[[0,32.7,67,.8],[0,-32.7,67,.8],[32.7,0,.8,67],[-32.7,0,.8,67]])addCol(x,z,w,d,0,9,0,{kind:'wall',noTop:1});

 for(const s of[1,-1]){const B=(x,z,...r)=>box(x*s,z*s,...r),XC=[3.15,6.25,9.35,12.45];
  // ── Bloque de celdas: dos pisos, galería y tejado
  for(const u of[1,-1]){for(let i=0;i<=4;i++)for(const y of[0,3]){const x=u*(1.6+i*3.1);B(x,8.5,.2,3,y,y+2.84,i%4?C2:TE)}
   XC.forEach((x0,i)=>{const x=u*x0,h=u>0?i==1:i==2; // celdas con túnel de fuga en la pared
    if(h){for(const q of[-1,1])B(x+q*1.225,10,.65,.32,0,2.84,CO);B(x,10,1.8,.32,.66,2.84,CO,{lo:1});marca(x*s,.74,9.8*s,1.8,s>0?PI:0);marca(x*s,.74,12.52*s,2.2,s>0?0:PI);B(x,11.35,2.3,2.3,.66,1.18,CO,{lo:1,kind:'crate'});for(const q of[-1,1])B(x+q*1.03,11.35,.25,2.3,0,1.18,C2,{kind:'crate'});low(x*s,11.17*s,.9,1.33,1);for(let j=0;j<9;j++)S.conc.add(rbox(.16+.1*(j%3),.12,.2,.04),T((x+Math.sin(j*2.4)*1.25)*s,.05,(9.2+Math.cos(j*1.7)*.4)*s,j),CO,{r:.9});S.sign.add(quadG(1.3,.65),T(x*s,1.75,9.82*s,s>0?PI:0),[1,1,1],{r:.6,uv:signUV(1)})}
    else{B(x,10,3.1,.32,0,2.84,CO);for(const y of[.42,1.35]){deco(rbox(.86,.08,1.95,.02),T((x+u*1.02)*s,y,8.82*s),GN);deco(rbox(.78,.16,1.85,.06),T((x+u*1.02)*s,y+.11,8.82*s),[.62,.60,.52],{r:.9});deco(rbox(.6,.12,.36,.05),T((x+u*1.02)*s,y+.23,9.5*s),[.85,.84,.80],{r:.9})}addCol((x+u*1.02)*s,8.82*s,.86,1.95,0,1.56,0,{kind:'crate'});deco(lathe([[.0001,0],[.16,0],[.13,.22],[.22,.40],[.17,.41],[.0001,.25]],14),T((x-u*1.05)*s,0,9.45*s),[.86,.88,.88],{r:.2});deco(rbox(.42,.34,.14,.03),T((x-u*1.05)*s,.62,9.74*s),[.86,.88,.88],{r:.2})}
    // reja con puerta abierta; arriba, lo mismo
    for(const y of[0,3]){bars((x-u*.80)*s,7*s,1.3,0,y,2.8);for(let j=0;j<7;j++)BR.push([(x-u*(.2+j*.17))*s,y+1.38,6.86*s,2.6]);for(const q of[.1,1.3,2.66])deco(rbox(1.1,.09,.05,.01),T((x-u*.72)*s,y+q,6.86*s),NA,{r:.45});deco(rbox(.05,.05,.05,.01),T((x+u*.1)*s,y+2.5,6.8*s),y?[.1,1,.3]:[1,.08,.05],{e:3})}
    B(x,10,3.1,.32,3,3.9,CO);B(x,10,3.1,.32,5.1,5.84,CO);B(x-.95,10,1.2,.32,3.9,5.1,CO);B(x+.95,10,1.2,.32,3.9,5.1,CO);for(let j=0;j<4;j++)BR.push([(x-.27+j*.18)*s,4.5,10*s,1.2]);addCol(x*s,10*s,.7,.2,3.9,5.1,0,{kind:'panel',noTop:1,nb:1});deco(rbox(.7,.5,1.9,.06),T((x+u*1.05)*s,3.27,8.8*s),[.55,.54,.50],{r:.9});addCol((x+u*1.05)*s,8.8*s,.7,1.9,3,3.52,0,{kind:'crate'});
    deco(rbox(1.2,.07,.14,.02),T(x*s,2.72,8.5*s),wa,{e:2.6});deco(rbox(1.2,.07,.14,.02),T(x*s,5.72,8.5*s),wa,{e:2.6});S.pts.push([x*s,2.6,8.5*s,1,.75,.42,3])})}
  plat(0,7.5*s,28.2,5,3);plat(0,8.5*s,28.4,3.4,6,CO);plat(0,10.85*s,3.4,1.6,3);rail(0,11.6*s,3.3,0,3);
  for(const[a,b]of[[-13.9,-.9],[.9,10.6]])rail((a+b)/2*s,5.05*s,b-a,0,3);
  for(let i=0;i<9;i++)for(const y of[2.92,5.92])deco(rbox(.10,.10,5,.02),T((-14+i*3.5)*s,y-.18,7.5*s),GN);for(let i=0;i<9;i++)deco(rbox(2.4,.03,.03,.01),T((-12.4+i*3.1)*s,2.86,4.98*s),i%2?CY:NA,{e:1.8});
  // remate del tejado: parapetos para cubrirse
  for(const x of[-10.6,-4.4,4.4,10.6])B(x,9.9,2.6,.24,6,6.8,TE,{noTop:1});
  // escalera a la galería
  for(let i=0;i<10;i++){const y=.3*(i+1),x=6.9+i*.55;S.conc.add(rbox(.6,.3,1.9,.02),T(x*s,y-.15,4.0*s),i%2?C2:CO,uvw(.32));deco(rbox(.05,.02,1.9,.005),T((x-.27)*s,y+.005,4.0*s),AM,{e:.6});addCol(x*s,4.0*s,.57,1.9,0,y,0,{kind:'cont'})}deco(rbox(6.1,.12,.10,.02),T(9.4*s,1.45,3.02*s,0,0,s*Math.atan2(3,5.5)),GN);plat(13.05*s,4.0*s,2,2,3);rail(13.05*s,3.05*s,1.9,0,3);
  // muros de los extremos con el portón
  B(14,-4.55,.34,5.1,0,6,CO);B(14,4.55,.34,5.1,0,6,CO);B(14,0,.34,4,3.4,6,TE);cartel(14.2*s,4.72,0,s*PI/2,4,0);cartel(13.8*s,4.72,0,-s*PI/2,4,2);for(let j=0;j<12;j++)BR.push([14.35*s,1.6,(2.2+j*.17)*s,3.2]);for(const y of[.2,1.6,3])deco(rbox(.07,.10,2.1,.01),T(14.35*s,y,3.15*s),NA,{r:.45});
  rail(14*s,0,3.9,1,6);
  mesa(4.7*s,-3.2*s,3.2);mesa(9.6*s,-3.0*s,3.4);mesa(6.2*s,.9*s,2.6,0);
  // pasarela alta y puentes a la garita
  plat(0,3.5*s,1.5,3.2,3);for(const q of[-1,1])rail(.78*q,3.5*s,3,1,3);
  // ── Duchas (este) y lavandería (oeste): suelo con jabón y muros con hueco
  const DX=22.5*s;for(const q of[-1,1]){muroH(DX,q*5*s,11.4,2.5,1,q*2.6*s);for(const g of[-1,1])box(DX+g*5.7,q*3.45*s,.34,3.4,0,2.5,TE);
   for(let i=0;i<4;i++){const x=DX-4.4+i*1.5+(q*s>0?0:4.3);if(s>0){deco(cyl(.035,.035,1.5,6),T(x,1.7,q*s*4.72),ME);deco(lathe([[.0001,0],[.15,.02],[.05,.09],[.0001,.1]],12),T(x,2.35,q*s*4.5),ME);S.pts.push([x,2.1,q*s*4.4,.5,.8,.9,1.2])}else{const X=x,Q=q*s*4.35;deco(rbox(.95,1.15,.8,.07),T(X,.58,Q),[.80,.82,.82],{r:.3});deco(new THREE.TorusGeometry(.27,.05,6,20),T(X,.62,Q-q*s*.42),ME);deco(ball(.24,.24,.05,12,6),T(X,.62,Q-q*s*.41),[.08,.22,.30],{r:.05,m:.4});deco(rbox(.7,.14,.03,.01),T(X,1.03,Q-q*s*.41),i%2?CY:NA,{e:1.4});addCol(X,Q,.95,.8,0,1.15,0,{kind:'crate'})}}}
  cartel(DX-s*5.9,3.1,-3.2*s,-s*PI/2,2.4,s>0?3:1);for(let i=0;i<38;i++){const a=i*2.4,r=.5+3.2*Math.sqrt(i/38);deco(ball(.10+.16*((i*7)%5)/5,.07+.05*(i%3),.12+.12*(i%2),7,5),T(DX+Math.cos(a)*r,.02,Math.sin(a)*r),[.92,.97,1],{r:.12})}
  for(const q of[-1,1]){deco(rbox(.12,2.6,.12,.02),T(DX+q*5.7,1.3,1.66),GN);deco(rbox(.12,2.6,.12,.02),T(DX+q*5.7,1.3,-1.66),GN);deco(rbox(.12,.12,3.4,.02),T(DX+q*5.7,2.6,0),AM,{r:.5})}
  // ── Patio: gradas, canastas, pesas y colchones
  for(let i=0;i<3;i++)B(0,31.4-i*.9,12,.92,0,1.02-i*.34,i%2?C2:CO,{kind:'crate'});
  for(const u of[-1,1]){const x=8.9*u;deco(cyl(.09,.11,3.4,10),T((x+u*.5)*s,1.7,21.6*s),GN);addCyl((x+u*.5)*s,21.6*s,.13,0,3.4,{kind:'post'});deco(rbox(.7,.09,.09,.02),T((x+u*.15)*s,3.3,21.6*s),GN);deco(rbox(.06,1.05,1.7,.02),T((x-u*.18)*s,3.4,21.6*s),[.9,.9,.88],{r:.3});deco(rbox(.07,.4,.55,.01),T((x-u*.19)*s,3.25,21.6*s),NA,{r:.4});deco(new THREE.TorusGeometry(.23,.02,6,20),T((x-u*.45)*s,3.02,21.6*s,0,PI/2),NA,{e:.8})
   HO.push([(x-u*.45)*s,3.02,21.6*s])}
  muroH(-6.4*s,24.4*s,5.4,2.3,1,0);muroH(6.6*s,18.2*s*1.0+0,4.6,2.3,0,0,C2);alca(-11.4*s,16.8*s,3.4,0);
  for(const[x,z]of[[-11.6,20],[-12.4,22.6],[12,16]]){const X=x*s,Q=z*s;deco(rbox(1.5,.14,.42,.05),T(X,.5,Q),[.5,.08,.06],{r:.5});for(const q of[-1,1]){deco(rbox(.07,1,.07,.01),T(X-.6,.5,Q+q*.3),GN);deco(cyl(.26,.26,.10,16),T(X-.6,1.06,Q+q*.78,0,PI/2),GN,{r:.5});deco(cyl(.20,.20,.10,16),T(X-.6,1.06,Q+q*.90,0,PI/2),NA,{r:.5})}deco(cyl(.02,.02,2,6),T(X-.6,1.06,Q,0,PI/2),ME);addCol(X-.1,Q,1.5,1,0,1.05,0,{kind:'crate'});gAO(X,Q,1.6,1.4,0,.5,.4)}
  for(const[x,z]of[[3.2,14.4],[14.6,22.4]]){const X=x*s,Q=z*s;CAM.push([X,Q]);deco(rbox(2,.34,2.2,.12),T(X,.17,Q),[.78,.76,.68],{r:.9});for(let i=0;i<3;i++)deco(rbox(2.02,.35,.10,.03),T(X,.17,Q-.7+i*.7),TE,{r:.9});for(let i=0;i<2;i++)deco(plate([[-.3,0],[0,.22],[.3,0],[.3,.12],[0,.34],[-.3,.12]],.02,.003),T(X,.35,Q-.35*s+i*.4*s,s>0?PI:0,-PI/2),CY,{e:1.7});addCol(X,Q,2,2.2,0,.34,0,{ow:1,kind:'plat'});S.pts.push([X,.6,Q,.2,.8,1,2])}
  // ── Zona de obras (esquina +x +z): contenedores para trepar y saltar
  const co=(x,z,y,c,g=0)=>{Pr.cont(S,x*s,y,z*s,0,c,g);addCol(x*s,z*s,6,2.4,y,y+2.6,0,{kind:'crate'});if(!y)gAO(x*s,z*s,6,2.4,0);PLATS.push({x:x*s,z:z*s,hx:2.6,hz:.9,y:y+2.6})};
  co(20.6,13.4,0,'#2f6f78');co(20.6,20,0,'#b8481c',2);co(22.2,20,2.6,'#3a4652',0);co(27.8,16.6,0,'#6b3340');Pr.crate(S,16.6*s,14*s,1.3,.1);Pr.crate(S,16.3*s,19.4*s,1.3,-.15);Pr.crate(S,24.6*s,16.8*s,1.4,.2);
  S.wood.add(rbox(1,.08,4.4,.01),T(19*s,2.64,16.7*s),[.8,.66,.5],{r:.8,uv:(u,v,a,b,c)=>[c*.4,a*.4]});addCol(19*s,16.7*s,1,4.4,2.5,2.68,0,{ow:1,kind:'plat'});alca(20.2*s,25.4*s,4,0);
  // ── Aparcamiento (esquina +x −z): autobús de presos y patrullas
  {const x=20*s,z=-16.5*s,m=T(x,0,z,s>0?0:PI),bl=[.93,.66,.10];deco(rbox(8.4,2.1,2.4,.16),MM(m,T(0,1.72,0)),bl,{r:.35,m:.1});deco(rbox(8.2,.22,2.2,.1),MM(m,T(0,2.84,0)),[.80,.80,.76],{r:.5});deco(rbox(8.44,.16,2.44,.03),MM(m,T(0,1.22,0)),GN);for(const q of[-1,1]){for(let i=0;i<6;i++){deco(rbox(1,.72,.04,.03),MM(m,T(-3.2+i*1.2,2.05,1.2*q)),[.05,.08,.11],{r:.1,m:.5});for(let j=0;j<5;j++)deco(rbox(.03,.74,.03,.004),MM(m,T(-3.6+i*1.2+j*.2,2.05,1.23*q)),GN)}for(const u of[-2.7,2.8]){deco(cyl(.52,.52,.3,18),MM(m,T(u,.52,1.05*q,0,PI/2)),[.02,.02,.02],{r:.85});deco(cyl(.26,.26,.32,10),MM(m,T(u,.52,1.06*q,0,PI/2)),ME)}deco(rbox(.05,.2,.4,.04),MM(m,T(4.21,1.0,.85*q)),wa,{e:2.4});deco(rbox(.05,.18,.3,.04),MM(m,T(-4.21,1.0,.9*q)),[1,.08,.04],{e:1.8});S.sign.add(quadG(1.6,.5),MM(m,T(.2,1.5,1.215*q,q>0?0:PI)),[1,1,1],{r:.5,uv:signUV(0)})}deco(rbox(.05,1,2,.05),MM(m,T(4.2,2.05,0)),[.05,.08,.11],{r:.1,m:.5});deco(rbox(1.2,.14,.3,.05),MM(m,T(3,3.0,0)),[1,.1,.06],{e:1.6});
   addCol(x,z,8.4,2.4,.66,2.95,0,{kind:'cont',lo:1});for(const q of[-1,1]){if(q>0)for(const u of[-3.17,3.17])addCol(x+u,z,2.06,2.4,0,.66,0,{kind:'panel',noTop:1});}low(x+.05*s,z,1.9,1.25,1);PLATS.push({x,z,hx:3.8,hz:.9,y:2.95});gAO(x,z,8.4,2.4,0,.7,.6);for(const q of[-1,1])marca(x+.05*s,.72,z+q*1.26,3.7,q>0?0:PI)}
  for(const[x,z,r,k]of[[27.2,-15,PI/2,0],[17.4,-21.6,.25,1]]){const X=x*s,Q=z*s,m=T(X,0,Q,r);deco(rbox(4.4,.62,1.86,.18),MM(m,T(0,.68,0)),k?[.92,.93,.94]:[.05,.10,.22],{r:.2,m:.4});deco(rbox(2.3,.58,1.62,.22),MM(m,T(-.15,1.2,0)),[.04,.06,.08],{r:.08,m:.6});deco(rbox(1.9,.10,1.5,.05),MM(m,T(-.15,1.5,0)),k?[.05,.10,.22]:[.92,.93,.94],{r:.25});deco(rbox(4.42,.16,1.88,.05),MM(m,T(0,.80,0)),AM,{r:.4});for(const q of[-1,1]){deco(rbox(.24,.14,.6,.04),MM(m,T(-.15,1.62,.34*q)),q>0?[1,.06,.04]:[.05,.25,1],{e:3});for(const u of[-1.4,1.4]){deco(cyl(.34,.34,.24,16),MM(m,T(u,.34,.86*q,0,PI/2)),[.02,.02,.02],{r:.85});deco(cyl(.19,.19,.25,8),MM(m,T(u,.34,.87*q,0,PI/2)),ME)}deco(rbox(.05,.14,.36,.03),MM(m,T(2.2,.74,.6*q)),wa,{e:2.4})}S.pts.push([X,1.7,Q,.5,.3,1,3]);addCol(X,Q,4.4,1.86,0,1,r,{kind:'crate'});addCol(X,Q,2.3,1.62,.9,1.55,r,{kind:'crate'});gAO(X,Q,4.4,1.86,r,.8,.6)}
  muroH(21.6*s,-24.6*s,8.6,2.4,1,1.2*s);muroH(16.2*s,-11.6*s*1.0,3.4,2.4,1,0,C2);alca(28.4*s,-21.4*s,3.6,1);Pr.crate(S,24.4*s,-20.6*s,1.3,.2);Pr.crate(S,13.6*s,-28.6*s,1.4,.1);Pr.crate(S,30.2*s,-10*s,1.4,0);Pr.drum(S,14.2*s,-17.6*s,'#b8481c');Pr.drum(S,14.8*s,-18*s,'#2f6f78');Pr.drum(S,30.4*s,11.6*s,'#c07a1c')
 }
 // ── Garita central con la llama presa encima
 {S.conc.add(lathe([[2.1,0],[2.1,1.05],[1.95,1.15]],16),T(),CO,{r:.85,ao:AO});deco(lathe([[1.95,1.15],[1.95,2.3]],16),T(),[.06,.16,.20],{r:.05,m:.5});deco(lathe([[2.0,2.3],[2.25,2.45],[2.25,2.84],[.0001,2.84]],16),T(),TE,{r:.6});for(let i=0;i<16;i++){const a=(i+.5)/16*TAU;deco(rbox(.07,1.2,.07,.01),T(Math.sin(a)*1.97,1.72,Math.cos(a)*1.97,a),GN)}addCyl(0,0,2.1,0,2.84,{kind:'cont'});plat(0,0,4.2,4.2,3);for(const s of[-1,1]){rail(2.05*s,0,4,1,3);for(const u of[-1,1])rail(1.45*u,2.05*s,1.2,0,3)}for(const x of[-1.75,1.75])deco(cyl(.05,.05,3,8),T(x,4.5,0),GN);
  plat(0,0,1.7,14.2,6);for(const s of[-1,1])for(const u of[-1,1])rail(.82*u,4.4*s,4.6,1,6);
  llama(T(1.5,3,1.35,PI*.75,0,0,.62),(x,y)=>Math.floor(y*5)%2?[.92,.90,.86]:[.05,.05,.06],{r:.7});addCyl(1.5,1.35,.45,3,4.9,{kind:'cont'});
  for(let i=0;i<7;i++){const x=-12+i*4;if(!x)continue;for(const y of[7.3,7.9])deco(rbox(.12,.12,17,.02),T(x,y,0),GN);for(let j=0;j<8;j++)deco(rbox(.06,.06,2.2,.01),T(x,7.6,-7.4+j*2.1,0,j%2?.28:-.28),GN);for(const s of[-1,1]){deco(rbox(.14,1.9,.14,.02),T(x,6.95,8.4*s),GN);deco(lathe([[.0001,.3],[.10,.28],[.34,0],[.30,0],[.0001,.18]],12),T(x,6.86,3.4*s),GN);deco(ball(.17,.10,.17,8,5),T(x,6.86,3.4*s),wa,{e:3.4});S.pts.push([x,6.8,3.4*s,1,.75,.42,4])}}}
 // ── Torres de vigilancia, tirolinas y focos
 const TO=[];for(const a of[1,-1])for(const b of[1,-1]){const x=28.6*a,z=28.6*b,c=T(x,0,z);for(const p of[-1,1])for(const q of[-1,1]){deco(cyl(.13,.17,7.5,8),T(x+p*1.9,3.75,z+q*1.9),GN);addCyl(x+p*1.9,z+q*1.9,.18,0,7.4,{kind:'post'})}for(const y of[2.4,4.9])for(let e=0;e<4;e++){deco(rbox(3.8,.08,.08,.01),MM(T(x,y,z,e*PI/2),T(0,0,1.9)),GN);deco(rbox(4.5,.05,.05,.01),MM(T(x,y+1.2,z,e*PI/2),T(0,0,1.9,0,0,.55*(e%2?1:-1))),GN)}
  plat(x,z,4.4,4.4,7.6,CO);rail(x+2.15*a,z,4.3,1,7.6);rail(x,z+2.15*b,4.3,0,7.6);rail(x+.9*a,z-2.15*b,2.4,0,7.6);
  for(const p of[-1,1])for(const q of[-1,1])deco(rbox(.10,2.5,.10,.02),T(x+p*2.05,8.85,z+q*2.05),GN);deco(lathe([[.0001,11.2],[1.4,10.7],[3.3,10.05],[3.3,9.92],[.0001,10.0]],4),MM(c,T(0,0,0,PI/4)),TE,{r:.6});deco(rbox(.22,.18,.22,.03),T(x,11.3,z),[1,.07,.04],{e:3});S.pts.push([x,11.3,z,1,.1,.05,6]);S.sign.add(quadG(2.4,1.2),T(x,6.7,z-2.26*b,b>0?PI:0),[1,1,1],{r:.5,uv:signUV(2)});
  const vx=24.9*a,vz=z;S.solid.add(lathe([[1.3,0],[1.2,.14],[.95,.14],[.9,.03],[.0001,.03]],20),T(vx,0,vz),ME,hl);S.solid.add(lathe([[1.08,.15],[1,.15]],24),T(vx,0,vz),AM,em);S.pts.push([vx,.4,vz,1,.7,.2,3]);
  // tirolina: de la torre al tejado de las celdas
  const A=[x-1.7*a,7.6,z-1.7*b],E=[13.2*a,6.15,8.9*b],d=[E[0]-A[0],E[1]-A[1],E[2]-A[2]],l=Math.hypot(...d);ZP.push({a:A,l,d:d.map(v=>v/l),t:0});deco(tube([[A[0],A[1]+2.15,A[2]],[(A[0]+E[0])/2,(A[1]+E[1])/2+2.02,(A[2]+E[2])/2],[E[0],E[1]+2.15,E[2]]],.028,5,{cap:false}),T(),[.75,.77,.8],{r:.3,m:.8});for(const[p,h]of[[A,2.4],[E,2.5]]){deco(cyl(.07,.09,h,8),T(p[0]-(p===E?.7*a:0),p[1]+h/2-.15,p[2]),AM,{r:.5})}deco(lathe([[.75,.02],[.62,.02]],24),T(A[0],7.61,A[2]),CY,em);S.pts.push([A[0],8.2,A[2],.2,.8,1,3]);
  TO.push({x:x-1.2*a,y:9.9,z:z-1.2*b,a,b,p:a*1.3+b*.7,tx:0,tz:0,cu:0})}
 // Barrotes (uno solo repetido: así pesa muy poco)
 {const g=new Batch;g.add(cyl(.024,.024,1,6),null,[.13,.14,.16],{r:.35,m:.7});const q=new THREE.InstancedMesh(g.geo(),M.solid,BR.length),m=new THREE.Matrix4();BR.forEach((b,i)=>{m.makeScale(1,b[3],1);m.setPosition(b[0],b[1],b[2]);q.setMatrixAt(i,m)});q.frustumCulled=false;q.castShadow=true;scene.add(q)}
 for(const[x,z]of[[14.8,10.8],[-14.8,-10.8],[14.8,-10.4],[-14.8,10.4],[31,0],[-31,0],[11.6,31],[-11.6,-31]]){deco(cyl(.07,.11,6.4,8),T(x,3.2,z),GN);addCyl(x,z,.12,0,6.4,{kind:'post'});const r=Math.atan2(-x,-z);deco(rbox(1.1,.32,.2,.04),T(x,6.45,z,r,.4),GN);deco(rbox(1,.24,.03,.01),MM(T(x,6.45,z,r,.4),T(0,0,.11)),wa,{e:3.2});S.pts.push([x,6.4,z,1,.8,.5,8])}
 // ── Isla: rocas, mar y ciudad al fondo
 Z.conc.add(rbox(68,3,68,.4),T(0,-1.56,0),C2,{r:.95});for(let i=0;i<64;i++){const a=i/64*TAU+rr(-.04,.04),e=1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),r=36.4*Math.min(e,1.3)+rr(0,6),h=rr(2.4,6);Z.solid.add(new THREE.IcosahedronGeometry(1,0),T(Math.cos(a)*r,-3.6+h*.1,Math.sin(a)*r,rr(0,6),rr(-.4,.4),0,rr(3.4,6),h,rr(3.4,6)),mix3([.17,.18,.18],[.30,.29,.27],rr(0,1)),{r:.95})}
 {const q=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),waterMat);q.rotation.x=-PI/2;q.position.y=-4.4;scene.add(q)}
 for(let i=0;i<46;i++){const a=i/46*TAU+rr(-.05,.05),r=rr(170,240),h=rr(10,46)*(Math.sin(a*2+1)*.4+.8),x=Math.cos(a)*r,z=Math.sin(a)*r,w=rr(9,17),c=mix3([.15,.19,.25],[.25,.27,.32],rr(0,1)),m=T(x,-5,z,-a);Z.solid.add(new THREE.BoxGeometry(w,h,w),MM(m,T(0,h/2,0)),c,{r:.8});for(let k=0;k<4;k++)Z.solid.add(new THREE.BoxGeometry(w+.4,.5,w*.7),MM(m,T(0,h*(.3+.16*k),0)),wa,{e:.9})}
 drawPads(S);drawAll();
 sun.intensity=2.35;sun.color.setRGB(1,.84,.66);hemi.intensity=.62;hemi.color.setRGB(.62,.76,1);hemi.groundColor.setRGB(.38,.34,.30);scene.fog.color.setRGB(.46,.54,.64);scene.fog.density=.0045;air(80,'26.,7.,26.','.3,.05,.2','.03','vec3(1.,.9,.7)','.4',1);

 // ── Focos, sirenas y helicóptero
 const cone=new THREE.CylinderGeometry(.18,1,1,20,1,true);cone.translate(0,-.5,0);const cm=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,toneMapped:false,uniforms:{c:{value:new THREE.Color(1,.92,.7)},k:{value:.5}},vertexShader:'varying float y;varying vec3 n,e;void main(){y=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;uniform float k;varying float y;varying vec3 n,e;void main(){float a=pow(abs(dot(normalize(n),normalize(e))),1.6)*(.12+.88*y*y)*.20*k;gl_FragColor=vec4(c*a,1.);}'}),
 spotG=new THREE.CircleGeometry(1,28),foco=()=>{const m=new THREE.Mesh(cone,cm()),d=new THREE.Mesh(spotG,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:m.material.uniforms,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float k;varying vec2 v;void main(){gl_FragColor=vec4(c*smoothstep(1.,.55,length(v))*.26*k,1.);}'}));m.frustumCulled=d.frustumCulled=false;m.renderOrder=6;d.rotation.x=-PI/2;d.renderOrder=4;scene.add(m,d);return{m,d}},vA=new THREE.Vector3,vB=new THREE.Vector3,UP=new THREE.Vector3(0,-1,0),
 apunta=(f,x,y,z,tx,tz,r)=>{vA.set(x,y,z);vB.set(tx-x,.03-y,tz-z);const l=vB.length();vB.multiplyScalar(1/l);f.m.position.copy(vA);f.m.quaternion.setFromUnitVectors(UP,vB);f.m.scale.set(r,l,r);f.d.position.set(tx,.035,tz);f.d.scale.set(r,r*1.15,1)};
 for(const q of TO)q.f=foco();const HE={f:foco(),t:0},heli=(()=>{const b=new Batch,c=[.06,.10,.18];b.add(ball(1.15,1.05,1.9,14,10),null,c,{r:.25,m:.4});b.add(ball(.95,.8,1,12,8),T(0,.1,1.15),[.05,.12,.16],{r:.05,m:.6});b.add(cyl(.16,.36,4.4,10),T(0,.35,-3.4,0,-PI/2),c,{r:.3});b.add(rbox(.1,1.4,.8,.04),T(0,1,-5.4),AM,{r:.4});b.add(rbox(1.5,.07,.5,.03),T(0,.5,-5.1),AM,{r:.4});for(const s of[-1,1]){b.add(cyl(.05,.05,3,6),T(.85*s,-1.35,.1,0,PI/2),GN);for(const z of[-.7,.8])b.add(cyl(.04,.04,.7,6),T(.75*s,-1.05,z,0,0,.3*s),GN)}b.add(cyl(.12,.12,.5,8),T(0,1.2,0),GN);b.add(rbox(.3,.2,.3,.05),T(0,-1.05,1.2),[1,.9,.7],{e:3});b.add(ball(.1),T(0,1.75,-5.4),[1,.06,.04],{e:3});const q=mesh(b),r=new Batch;for(let i=0;i<2;i++)r.add(rbox(9,.04,.3,.01),T(0,0,0,i*PI/2),GN);const w=mesh(r);w.position.y=1.5;q.add(w);q.w=w;return q})();
 const sir=[];for(const[x,y,z]of[[0,6.3,0],[14.3,6.25,0],[-14.3,6.25,0]]){const b=new Batch;b.add(rbox(.5,.16,.14,.04),null,[1,.05,.03],{e:4});const q=mesh(b);q.position.set(x,y+1.4*(x?0:.7),z);sir.push(q)}
 const PH=46,ON=14;let was=false,vt=0,sn=0;DY.alarma=t=>t%PH>PH-ON;
 const ve=(x,z,r,F)=>{for(const a of F.ACT)if(a.dead<=0&&a.p.y<2.6&&Math.hypot(a.p.x-x,a.p.z-z)<r){if(a===F.ME){a.hr=1.2;if(vt<=0){vt=3;F.tip('🔦 ¡El foco te ha visto! Sal de la luz',1.4);F.Au.beep&&F.Au.beep()}}else if(a.tm&&a.ai)a.ai.pulse=Math.max(a.ai.pulse||0,.5)}};
 DY.tick=(t,dt,F)=>{const al=DY.alarma(t),jug=F.G&&F.G.state=='play';vt-=dt;if(al!==was){was=al;if(al&&jug){F.say('🚨 ¡ALARMA!',1.5);F.tip('Los focos buscan a los fugados: no te quedes en la luz',2.4)}}if(al&&jug&&(sn-=dt)<=0){sn=1.3;F.Au.o(.05,520,880,.6,'triangle');F.Au.o(.04,880,520,.6,'triangle',0,.6)}
  for(const q of TO){const v=al?.62:.26,a=t*v+q.p,r=10+5*Math.sin(t*v*.7+q.p*2);q.tx=clamp(q.a*17+Math.cos(a)*r,-30,30);q.tz=clamp(q.b*18+Math.sin(a*1.3)*r*.8,-30,30);if(Math.abs(q.tz)<11&&Math.abs(q.tx)<15)q.tz=11.6*q.b;const u=q.f.m.material.uniforms;u.k.value+=((al?1.25:.5)-u.k.value)*Math.min(1,dt*3);u.c.value.setRGB(1,al?.55:.92,al?.35:.70);apunta(q.f,q.x,q.y,q.z,q.tx,q.tz,2.5);if(al&&jug)ve(q.tx,q.tz,2.5,F)}
  const a=t*.16,hx=Math.cos(a)*24,hz=Math.sin(a)*24;heli.position.set(hx,16+Math.sin(t*.9)*.5,hz);heli.rotation.set(.12,-a,0,'YXZ');heli.w.rotation.y=t*26;HE.f.m.material.uniforms.k.value=al?1:.35;apunta(HE.f,hx,14.8,hz,Math.cos(a+.22)*20,Math.sin(a+.22)*20,2.1);
  for(const q of sir){q.rotation.y=t*7;q.visible=al}};
 DY.radar=x=>{if(!was)return;x.fillStyle='rgba(255,190,70,.35)';for(const q of TO){x.beginPath();x.arc(q.tx,q.tz,2.5,0,TAU);x.fill()}};

 // ═══ DESLIZARSE Y SALTAR ═══
 // Quien corre hacia un hueco bajo se desliza solo, recto, hasta salir por el otro lado
 const desl=(a,dt,F)=>{let den=false;if(a.p.y<.3&&!a.jm&&!a.mant)for(const q of LO){const dx=a.p.x-q.x,dz=a.p.z-q.z,u=q.ax?dz:dx,v=q.ax?dx:dz,U=Math.abs(u);if(Math.abs(v)>q.hw||U>q.hl+1.6)continue;const vu=q.ax?a.v.z:a.v.x;
   if(U<q.hl+.34){den=true;if(!a.ls)a.ls=Math.abs(vu)>.6?Math.sign(vu):-Math.sign(u)||1;a.lo=1;a.ro=0;a.h=Math.min(a.h,.56)}
   else if(a.gr&&!a.lo&&-Math.sign(u)*vu>2.6&&Math.abs(v)<q.hw-.12&&a.ro<=0){if(a.sl<=0||!a.ls){if(a===F.ME){F.Au.who();F.burst(a.p.x,a.p.y+.08,a.p.z,10,[.6,.58,.5],2.6,.4,.12,2)}}a.ls=-Math.sign(u);a.lk=.3;if(U<q.hl+.7)a.h=Math.min(a.h,.6)}else continue;
   a.sl=Math.max(a.sl,.24);a.sd.set(q.ax?0:a.ls,0,q.ax?a.ls:0);a.cr=true;break}
  if(!den&&a.lo){a.lo=0;a.ls=0;a.cr=false;a.sl=Math.min(a.sl,.14)}else if(!den&&a.ls&&(a.lk-=dt)<=0){a.ls=0;if(a.sl<=0)a.cr=false}};
 DY.bot=desl;DY.sj=1;DY.fun=(a,dt,F)=>{desl(a,dt,F);
  // jabón: el deslizamiento no se acaba y va más rápido
  let j=false;if(a.p.y<.1)for(const[x,z,r]of MAP.ice)if(Math.hypot(a.p.x-x,a.p.z-z)<r)j=true;if(j&&a.cr&&a.sl<=0&&!a.ls){const v=Math.hypot(a.v.x,a.v.z);if(v>2.5){a.sl=.55;a.sd.set(a.v.x/v,0,a.v.z/v);F.Au.who()}}if(j&&a.sl>0){a.sl=Math.max(a.sl,.3);a.sq=1.5;if(Math.random()<dt*50)F.puff(a.p.x+F.rn(-.3,.3),.1,a.p.z+F.rn(-.3,.3),0,F.rn(.4,1.4),0,.8,.12,[.8,.95,1],-.3,1)}else if(a.sl<=0||a.lo)a.sq=1;
  // colchones
  if(a.gr&&!a.mant)for(const[x,z]of CAM)if(Math.abs(a.p.x-x)<1&&Math.abs(a.p.z-z)<1.1&&a.p.y>.25&&a.p.y<.5){a.v.y=11.8;a.gr=false;a.sl=0;a.cr=false;a.sup=null;F.Au.pad();F.ring(x,.4,z,1.8,.4,[.3,.85,1]);F.burst(x,.4,z,12,[.8,.78,.7],3,.5,.1,2)}
  // tirolinas
  a.zc=(a.zc||0)-dt;if(a.zp){const q=a.zp;a.zs+=13.5*dt;const px=q.a[0]+q.d[0]*a.zs,py=q.a[1]+q.d[1]*a.zs,pz=q.a[2]+q.d[2]*a.zs,ex=px-a.p.x,ey=py-a.p.y,ez=pz-a.p.z,fin=a.zs>=q.l-.4;if(fin||a.jm||F.I.jump&&a.zs>4||Math.hypot(ex,ey,ez)>1.6){a.zp=null;a.zc=1.6;if(!a.jm){a.v.y=fin?2:6.4;if(fin){a.v.x*=.25;a.v.z*=.25}}F.Au.n(.12,1800,500,.2,'bandpass',2)}
   else{a.v.set(q.d[0]*13.5+ex*8,q.d[1]*13.5+ey*8+20*dt,q.d[2]*13.5+ez*8);a.gr=false;a.sup=null;a.sl=0;a.cr=false;a.glide=false;if(Math.random()<dt*40)F.puff(a.p.x,a.p.y+2.1,a.p.z,F.rn(-1,1),F.rn(-1,.4),F.rn(-1,1),.35,.07,[1,.75,.3],4,1);if((q.t-=dt)<=0){q.t=.16;F.Au.n(.05,2400,1700,.16,'bandpass',3)}}}
  else if(a.zc<=0&&!a.jm)for(const q of ZP)if(Math.hypot(a.p.x-q.a[0],a.p.z-q.a[2])<.75&&Math.abs(a.p.y-q.a[1])<.6){a.zp=q;a.zs=0;a.yaw=Math.atan2(-q.d[0],-q.d[2]);F.Au.jet(true);F.say('¡TIROLINA!',1);F.tip('Salta para soltarte',1.4);break}};
 DY.dbg={LO,ZP,CAM,TO,desl};
};
})();
