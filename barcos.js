/* SAGAIR · mapa 12, «La Tormenta»: cuatro barcos en alta mar, unidos por puentes y cuerdas.
   Las cubiertas están a la altura 0 (el suelo de siempre) y el mar 3,5 m por debajo. Cada barco se mueve entero: h(x,z) es la altura de su cubierta.
   El reloj del mapa cuenta desde que empieza la ronda: así las andanadas y los hundimientos coinciden en todos los móviles. Solo se descarga si juegas en él. */
(()=>{const PI=Math.PI,TAU=PI*2,SEA=-3.5,SW=SEA-1.05,HD=-2.5,CX=13,CZ=22,L2=18;
MAPAS[12]={floats:[],pads:[],vents:[],hoops:[],ice:[],st:[[-13,10],[13,-10]],
 cells:[{x:0,y:1.2,z:0},{x:-13,y:3.9,z:24},{x:13,y:3.9,z:27},{x:-13,y:3.9,z:-27},{x:13,y:3.9,z:-24},{x:0,y:1.2,z:16},{x:0,y:1.2,z:-16}],
 spawns:[[-13,10],[13,-10],[-13,36],[13,-36],[13,34],[-13,-34],[13,9],[-13,-9],[-9,30],[9,-30]],
 tips:[[1,'⛈️ Cuatro barcos y una tormenta. Entra en ellos: dentro hay CAÑONES escondidos'],[8,'💣 Junto a un cañón: apunta con la cámara y pulsa el botón'],[15,'🪢 Las cuerdas con aro brillante te llevan de un barco a otro'],[22,'🌊 Si caes al agua, pulsa 🚤 MI BARCO antes de ahogarte'],[36,'👻 Los fantasmas solo asustan: no hacen daño']],
 signs:[['#0b1c33','#ffb060','POLAR','EXPEDICIÓN'],['#2a1408','#ffd9a0','GOLETA','LA LLAMA'],['#06121e','#7fe9ff','SAGAIR','YATES'],['#7a1512','#ffe9d6','¡PELIGRO!','PÓLVORA']],
 sky:'(mix(c*vec3(.10,.135,.17),vec3(.022,.032,.046),.45+.25*smoothstep(.0,.6,d.y)))'};
MAPAS.mas=MAPAS.mas||{};MAPAS.mas[12]=K=>{const{rr,mul,mix3,T,MM,clamp,lerp,rbox,lathe,cyl,tube,plate,ball,quadG,gridGeo,scene,sun,hemi,S,Z,M,MAP,PLATS,drawAll,signUV,tex,waterMat,Un,DY,Batch,cv}=K,
 WH=[.86,.88,.90],DK=[.035,.04,.05],GR=[.34,.37,.41],WD=[.50,.31,.17],WD2=[.30,.17,.09],TK=[.62,.42,.25],NAV=[.025,.06,.15],ORG=[.92,.27,.04],IR=[.09,.095,.11],BR=[.72,.50,.18],CY=[.12,.85,1],WA=[1,.62,.28],GL=[.03,.06,.09],hl={r:.35,m:.6},gl={r:.08,m:.5};
 const sst=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
 const wave=(x,z,t)=>.21*Math.sin(x*.21+t*1.1)+.16*Math.sin(z*.27-t*.9)+.10*Math.sin((x+z)*.5+t*1.7);
 /* ═══ Los cuatro cascos: w = media manga de la cubierta, u = la del casco por debajo ═══ */
 const punta=(m,p,z0)=>z=>z<z0?lerp(p,m,sst((z+18)/9)):m*Math.sqrt(Math.max(0,1-Math.pow((z-z0)/(18.01-z0),2.2)));
 const F=[
  {n:'TRIMARÁN SOLAR',x:-CX,z:CZ,s:1,w:punta(6.2,5.8,7),un:3.3,ha:[0,1.5,6],ho:[-12,11],rl:.95},
  {n:'GOLETA',x:CX,z:CZ,s:1,w:punta(5,4.6,3),ha:[0,-6,-1.5],ho:[-13.5,10.5],rl:.95,wo:1},
  {n:'EXPEDICIÓN POLAR',x:-CX,z:-CZ,s:-1,w:punta(6,5.8,6),ha:[-3.6,-7.5,-3],ho:[-13.5,12],rl:1.05},
  {n:'CATAMARÁN HIDROALA',x:CX,z:-CZ,s:-1,w:punta(6.4,6.1,8),un:3.3,ha:[0,1.5,6],ho:[-12,11],rl:.95}];
 F.forEach((q,i)=>{q.i=i;q.u=q.un?z=>Math.min(q.w(z)*.9,q.un*(z>4?Math.sqrt(Math.max(0,1-Math.pow((z-4)/14.2,2))):1)):q.w;q.inn=-Math.sign(q.x)*q.s;q.off=0;q.th=0;q.ph=0;q.cols=[];q.pl=[];q.hit=0;q.sk=-99;q.k=0;q.b={};q.gun=[]});
 const lc=(q,x,z)=>[q.s*(x-q.x),q.s*(z-q.z)],wc=(q,x,z)=>[q.x+q.s*x,q.z+q.s*z],hh=(q,x,z)=>q.off-q.th*z+q.ph*x,en=(q,x,z)=>Math.abs(z)<L2&&Math.abs(x)<=q.w(z);
 // Puentes: de barco a barco (de goma y madera) y de la balsa central a cada popa. Van del punto a al b
 const BP=[];const pun=(a,b,ax,az,bx,bz,w,sg)=>{const l=Math.hypot(bx-ax,bz-az);BP.push({a,b,ax,az,bx,bz,l,dx:(bx-ax)/l,dz:(bz-az)/l,w,sg,h:0})};
 pun(F[0],F[1],-7.6,16,8.6,16,1.1,.55);pun(F[2],F[3],-7.6,-16,7.4,-16,1.1,.55);for(const q of F){const sx=Math.sign(q.x),sz=Math.sign(q.z);pun(null,q,sx*2.6,sz*4.9,sx*9.3,sz*4.9,1,.0)}
 const RA=[3.8,5.8],ph=(p,x,z)=>{const ex=x-p.ax,ez=z-p.az,u=ex*p.dx+ez*p.dz,v=ez*p.dx-ex*p.dz;if(u<0||u>p.l||Math.abs(v)>p.w)return null;return pH(p,u)},end=(q,x,z)=>{if(!q)return 0;const[a,b]=lc(q,x,z);return hh(q,a,b)},pH=(p,u)=>lerp(p.ha,p.hb,u/p.l)-p.sg*Math.sin(u/p.l*PI)+.03;
 const pU=()=>{for(const p of BP){p.ha=end(p.a,p.ax,p.az);p.hb=end(p.b,p.bx,p.bz)}};pU();
 const enH=(q,x,z)=>Math.abs(x-q.ha[0])<.75&&z>q.ha[1]&&z<q.ha[2],ramp=(q,z)=>{const k=clamp((z-q.ha[1])/(q.ha[2]-q.ha[1]-.7),0,1);return HD*k};
 let NOW=0;
 const suelo=(x,z,Y)=>{let y=SW+wave(x,z,NOW)*.6;if(Math.abs(x)<RA[0]&&Math.abs(z)<RA[1]&&Y>-.12)return Math.max(y,0);
  for(const q of F){const[a,b]=lc(q,x,z);if(Math.abs(b)>=L2||Math.abs(a)>7)continue;if(!en(q,a,b))continue;const h=hh(q,a,b);if(enH(q,a,b)){y=Math.max(y,h+ramp(q,b));y=h+ramp(q,b);break}if(Y>=h-.14){y=Math.max(y,h);break}if(Math.abs(a)<q.u(b)-.25&&b>q.ho[0]-.2&&b<q.ho[1]+.2)y=h+HD;break}
  for(const p of BP){const h=ph(p,x,z);if(h!==null&&Y>=h-.16&&h>y)y=h}return y};
 // Rayos: cubiertas, bodegas, balsa y mar
 const rayo=(ox,oy,oz,dx,dy,dz,max)=>{let T0=max,N=0;const pr=(t,ny)=>{if(t>.01&&t<T0){T0=t;N=ny}};
  for(const q of F){const[a,b]=lc(q,ox,oz),da=dx*q.s,db=dz*q.s;for(const o of[0,HD]){const h0=hh(q,a,b)+o,v=dy+q.th*db-q.ph*da;if(Math.abs(v)<1e-6)continue;const t=(h0-oy)/v;if(t<=.01||t>=T0)continue;const X=a+da*t,Q=b+db*t;if(!en(q,X,Q)||(o?Math.abs(X)>q.u(Q):enH(q,X,Q)))continue;pr(t,v<0?1:-1)}}
  if(dy<0){const t=-oy/dy;if(Math.abs(ox+dx*t)<RA[0]&&Math.abs(oz+dz*t)<RA[1])pr(t,1);for(const p of BP){const m=(p.ha+p.hb)/2-p.sg*.6,q=(m-oy)/dy;if(q>.01&&q<T0&&ph(p,ox+dx*q,oz+dz*q)!==null)pr(q,1)}pr((SEA-oy)/dy,1)}
  return T0<max?[T0,N]:null};
 K.hook(suelo,rayo);DY.cy=SEA+.75;
 DY.nw=(x,z)=>{if(Math.abs(x)<RA[0]-.35&&Math.abs(z)<RA[1]-.35)return true;for(const p of BP){const ex=x-p.ax,ez=z-p.az,u=ex*p.dx+ez*p.dz,v=ez*p.dx-ex*p.dz;if(u>-.2&&u<p.l+.2&&Math.abs(v)<p.w-.3)return true}
  for(const q of F){const[a,b]=lc(q,x,z);if(Math.abs(b)<L2-.4&&Math.abs(a)<q.w(b)-.4&&!(Math.abs(a-q.ha[0])<1.1&&b>q.ha[1]-.4&&b<q.ha[2]+.4))return true}return false};

 /* ═══ Piezas ═══ */
 const names=Object.keys(M).filter(n=>S[n]);let Q=null;
 const B=n=>Q.b[n]||(Q.b[n]=new Batch),A=(g,m,c,o={r:.6})=>B(o.k||'solid').add(g,m,c,{...o,k:0}),
 col=(x,z,w,d,y0,y1,ry=0,o={})=>{const[X,Y]=wc(Q,x,z),c=K.addCol(X,Y,w,d,y0,y1,ry,{kind:'panel',...o});c.b0=y0;c.b1=y1;c.lx=x;c.lz=z;Q.cols.push(c);return c},
 box=(x,z,w,d,y0,y1,c,o={},p={})=>{A(rbox(w,y1-y0,d,Math.min(.06,w/3,d/3,(y1-y0)/3)),T(x,(y0+y1)/2,z),c,o);return col(x,z,w,d,y0,y1,0,p)},
 techo=(x,z,w,d,y)=>{col(x,z,w,d,y-.16,y,0,{ow:1});const p={x:Q.x+Q.s*x,z:Q.z+Q.s*z,hx:w/2-.5,hz:d/2-.5,y,y0:y,q:Q,lx:x,lz:z};PLATS.push(p);Q.pl.push(p)},
 luz=(x,y,z,c=WA,s=2.4)=>{(Q.pt=Q.pt||[]).push([x,y,z,c[0],c[1],c[2],s])},
 lamp=(x,y,z,c=WA)=>{A(rbox(.2,.24,.2,.04),T(x,y,z),c,{e:2.6});A(rbox(.26,.05,.26,.02),T(x,y+.14,z),DK);luz(x,y,z,c)},
 caja=(x,z,s,y=0,c=WD,r=0)=>{const m=T(x,y+s/2,z,r);A(rbox(s,s,s,.03),m,c,{k:'wood',r:.8});for(const a of[-1,1])for(const b of[-1,1]){A(rbox(.12*s,s*1.02,.12*s,.02),MM(m,T(a*s*.46,0,b*s*.46)),mul(c,.6),{r:.7});A(rbox(s*1.02,.12*s,.12*s,.02),MM(m,T(0,a*s*.46,b*s*.46)),mul(c,.6),{r:.7})}col(x,z,s,s,y,y+s,r)},
 barril=(x,z,y=0,c=WD2)=>{A(lathe([[.0001,0],[.30,0],[.38,.45],[.30,.92],[.0001,.92]],14),T(x,y,z),c,{k:'wood',r:.7});for(const h of[.14,.72])A(lathe([[.355,h],[.355,h+.07]],14),T(x,y,z),IR,hl);const[X,Y]=wc(Q,x,z),q=K.addCyl(X,Y,.36,y,y+.92,{kind:'panel'});q.b0=y;q.b1=y+.92;q.lx=x;q.lz=z;Q.cols.push(q)},
 barand=(x0,z0,x1,z1,y=0,h=.95)=>{const l=Math.hypot(x1-x0,z1-z0),a=Math.atan2(x1-x0,z1-z0),m=T((x0+x1)/2,y,(z0+z1)/2,a);A(cyl(.03,.03,l,6),MM(m,T(0,h,0,0,PI/2)),[.75,.78,.82],hl);A(cyl(.018,.018,l,5),MM(m,T(0,h*.5,0,0,PI/2)),[.75,.78,.82],hl);const n=Math.max(1,Math.round(l/1.5));for(let i=0;i<=n;i++)A(cyl(.028,.028,h,6),MM(m,T(0,h/2,-l/2+i*l/n)),[.75,.78,.82],hl);col((x0+x1)/2,(z0+z1)/2,.1,l,y,y+h,a,{nb:1,noTop:1})},
 escal=(x,z,w,H,d,c)=>{const n=Math.ceil(H/.34),p=.44;for(let i=0;i<n;i++){const y=H*(i+1)/n,Zz=z+d*i*p;A(rbox(w,y,p+.02,.02),T(x,y/2,Zz),i%2?c:mul(c,.88),{r:.6});A(rbox(w,.03,.05,.01),T(x,y+.005,Zz-d*.18),WA,{e:.5});col(x,Zz,w,p,0,y)}},
 // Cabina con puertas: lados = [lado, desde, hasta] de cada hueco
 cabina=(x0,x1,z0,z1,H,c,win,do_,o={})=>{const wall=(ax,a0,a1,f,s)=>{const D=do_.filter(d=>d[0]==s).map(d=>[d[1],d[2]]).sort((p,q)=>p[0]-q[0]);let a=a0;const put=(p,q,y0,y1)=>{if(q-p<.05)return;const m=(p+q)/2,l=q-p;ax?(A(rbox(.2,y1-y0,l,.03),T(f,(y0+y1)/2,m),c,o),col(f,m,.2,l,y0,y1)):(A(rbox(l,y1-y0,.2,.03),T(m,(y0+y1)/2,f),c,o),col(m,f,l,.2,y0,y1));if(y0==0&&l>1.4){const n=Math.floor(l/1.5);for(let i=0;i<n;i++){const e=p+(i+.5)*l/n;for(const u of[-1,1])A(ax?rbox(.03,.8,l/n-.4,.05):rbox(l/n-.4,.8,.03,.05),ax?T(f+u*.105,1.62,e):T(e,1.62,f+u*.105),u*(ax?f-(x0+x1)/2:f-(z0+z1)/2)>0?win:mul(win,.6),win===GL?gl:{e:.9})}}};
   for(const[p,q]of D){put(a,p,0,H);put(p,q,2.15,H);a=q}put(a,a1,0,H)};
  wall(1,z0,z1,x0,0);wall(1,z0,z1,x1,1);wall(0,x0,x1,z0,2);wall(0,x0,x1,z1,3)},
 // Quad suelto
 qd=(n,a,b,c,d,co,o)=>B(n).add(gridGeo([[a,b],[d,c]]),null,co,o);

 const SG=[];for(let i=0;i<=24;i++)SG.push(-18+i*1.5);
 const casco=(q,pinta,deck,dk,rail,inn)=>{Q=q;const P=q.ports=[[q.inn,q.un?17:14],[q.inn,6],[-q.inn,10]],esP=(sd,i)=>P.some(p=>p[0]==sd&&p[1]==i),prf=y=>y>-1?1:1-.05*(-y-1)*(-y-1)*.4;
  const ys=[0,-.7,-1.9,-3.2,-4.6,-6];
  for(const sd of[-1,1]){
   for(let j=0;j<5;j++){let run=[];const fl=()=>{if(run.length>1)B('cloth').add(gridGeo(run,{flip:sd<0}),null,pinta(0,(ys[j]+ys[j+1])/2,j),{r:q.wo?.6:.22,m:.05});run=[]};for(let i=0;i<=24;i++){const u=q.u(SG[i]);run.push([[sd*u*prf(ys[j]),ys[j]-(q.un?.35:0)*(j?0:1),SG[i]],[sd*u*prf(ys[j+1]),ys[j+1],SG[i]]]);if(j==1&&i<24&&esP(sd,i)){fl();run.push([[sd*q.u(SG[i+1]),ys[1],SG[i+1]],[sd*q.u(SG[i+1])*prf(ys[2]),ys[2],SG[i+1]]]);i++;continue}}fl()}
   for(let i=0;i<24;i++){const z0=SG[i],z1=SG[i+1],zm=(z0+z1)/2,a0=q.w(z0),a1=q.w(z1),u0=q.u(z0),u1=q.u(z1),an=Math.atan2(sd*(a1-a0),1.5),l=Math.hypot(a1-a0,1.5),ua=Math.atan2(sd*(u1-u0),1.5),ul=Math.hypot(u1-u0,1.5),um=(u0+u1)/2-.15;
    // choque del casco (con tronera, partido en dos)
    if(um>.2)if(esP(sd,i)){col(sd*um,zm,.3,ul+.1,-6,-1.9,ua);col(sd*um,zm,.3,ul+.1,-.7,-.16,ua,{noTop:1});for(const e of[z0,z1])A(rbox(.34,1.3,.12,.02),T(sd*(e==z0?u0:u1)-sd*.1,-1.3,e),q.wo?BR:ORG,{r:.4,m:.3});for(const y of[-.68,-1.92])A(rbox(.34,.1,1.5,.02),T(sd*(um+.05),y,zm,ua),q.wo?BR:ORG,{r:.4,m:.3})}else col(sd*um,zm,.3,ul+.1,-6,-.16,ua,{noTop:1});
    // forro de la bodega
    if(zm>q.ho[0]&&zm<q.ho[1]&&!esP(sd,i)){qd('cloth',[sd*(u0-.14),-.12,z0],[sd*(u1-.14),-.12,z1],[sd*(u1*prf(HD)-.16),HD,z1],[sd*(u0*prf(HD)-.16),HD,z0],inn,{r:.7})}
    if(!(i%2)&&zm>q.ho[0]&&zm<q.ho[1])A(rbox(.12,2.4,.14,.02),T(sd*(u0*prf(HD)-.2),HD/2,z0),mul(inn,.55),{r:.6});
    // borda, con huecos en los puentes
    const g=sd==q.inn&&(zm<-15.9||zm>-7.6&&zm<-4.4);if(!g&&a0>.4){const m=T(sd*(a0+a1)/2,0,zm,an);if(q.wo||q.i==2){A(rbox(.16,q.rl,l+.04,.03),MM(m,T(-sd*.08,q.rl/2,0)),rail,{r:.55,...(q.wo?{k:'wood'}:{})});A(rbox(.3,.08,l+.06,.03),MM(m,T(-sd*.08,q.rl+.02,0)),q.wo?TK:ORG,{r:.5})}else{A(rbox(.04,.34,l,.01),MM(m,T(-sd*.08,.19,0)),WH,{r:.25});for(const h of[.52,.72])A(cyl(.012,.012,l+.04,5),MM(m,T(-sd*.08,h,0,0,PI/2)),[.8,.83,.87],hl);A(cyl(.026,.026,q.rl,6),MM(m,T(-sd*.08,q.rl/2,-l/2)),[.8,.83,.87],hl);A(cyl(.035,.035,l+.04,8),MM(m,T(-sd*.08,q.rl,0,0,PI/2)),[.8,.83,.87],hl)}col(sd*((a0+a1)/2-.08),zm,.18,l+.05,-.1,q.rl,an,q.wo||q.i==2?{}:{nb:1,noTop:1})}
    // canto y vuelos de la cubierta
    qd('cloth',[sd*(a0+.05),.02,z0],[sd*(a1+.05),.02,z1],[sd*(a1+.05),-.42,z1],[sd*(a0+.05),-.42,z0],q.wo?TK:q.i==2?ORG:DK,{r:.4});if(q.un)qd('cloth',[sd*a0,-.42,z0],[sd*a1,-.42,z1],[sd*u1,-.5,z1],[sd*u0,-.5,z0],mul(WH,.5),{r:.5})}}
  // cubierta con la escotilla recortada, techo y suelo de la bodega
  const uvd={r:.72,uv:(u,v,x,y,z)=>[z*.22,x*.36]};for(let i=0;i<24;i++){const z0=SG[i],z1=SG[i+1],a0=q.w(z0),a1=q.w(z1),h=q.ha,cut=z0>=h[1]-.01&&z1<=h[2]+.01,s=cut?[[-1,h[0]-.75],[h[0]+.75,1]]:[[-1,1]];for(const[p,r]of s){const x=(e,a)=>Math.abs(e)==1&&(e==p&&p==-1||e==r&&r==1)?e*a:e;qd('wood',[x(p,a0),0,z0],[x(p,a1),0,z1],[x(r,a1),0,z1],[x(r,a0),0,z0],deck,uvd);if(z0>=q.ho[0]-.01&&z1<=q.ho[1]+.01)qd('wood',[x(r,a0*.99),-.14,z0],[x(r,a1*.99),-.14,z1],[x(p,a1*.99),-.14,z1],[x(p,a0*.99),-.14,z0],mul(inn,.7),uvd)}
   if(z0>=q.ho[0]-.01&&z1<=q.ho[1]+.01)qd('wood',[.1-q.u(z0)*prf(HD),HD,z0],[.1-q.u(z1)*prf(HD),HD,z1],[q.u(z1)*prf(HD)-.1,HD,z1],[q.u(z0)*prf(HD)-.1,HD,z0],dk,uvd)}
  for(const z of q.ho){const u=q.u(z);A(rbox(u*prf(HD)*2-.1,2.4,.2,.02),T(0,HD/2-.06,z),inn,{r:.7});col(0,z,u*2,.24,HD-.2,-.14,0,{noTop:1})}
  // popa
  {const w=q.w(-18),u=q.u(-18);A(rbox(u*2,q.un?4.9:5.6,.2,.03),T(0,q.un?-3.2:-2.86,-17.95),pinta(0,-.2,0),{r:.4});col(0,-17.9,u*2,.3,-6,-.16,0,{noTop:1});A(rbox(w*2,.44,.16,.03),T(0,-.2,-17.98),q.wo?TK:q.i==2?ORG:DK,{r:.4});if(q.wo||q.i==2)box(0,-17.9,w*2,.18,0,q.rl,rail,{r:.55,...(q.wo?{k:'wood'}:{})});else barand(-w,-17.9,w,-17.9)}
  // escotilla: rampa, laterales y brocal
  {const[x,z0,z1]=q.ha,n=9,D=(z1-z0-.7);for(let i=0;i<n;i++){const k=(i+.5)/n;A(rbox(1.44,.08,D/n+.05,.02),T(x,HD*k-.02,z0+D*k),i%2?TK:mul(TK,.8),{k:'wood',r:.7});A(rbox(1.44,.03,.04,.01),T(x,HD*k+.04,z0+D*k-D/n/2),WA,{e:.7})}for(const s of[-1,1]){col(x+s*.8,(z0+z1)/2+.3,.1,z1-z0-.6,HD,-.16,0,{noTop:1,nb:1});A(rbox(.08,.18,z1-z0,.02),T(x+s*.78,-.08,(z0+z1)/2),WA,{r:.5});barand(x+s*.85,z0,x+s*.85,z1)}barand(x-.85,z1+.05,x+.85,z1+.05);lamp(x+.95,1.1,z1+.1);lamp(x-.95,1.1,z1+.1)}
  for(let z=q.ho[0]+2.2;z<q.ho[1]-1;z+=4.4)lamp(q.inn*-.0,-.34,z===0?.1:z,q.un?[.7,.9,1]:WA);
  // bocas de fuego de adorno: las de las andanadas
  for(const sd of[-1,1])for(const z of q.un?[-13,-9.7,-2.2]:[-12.7,-3.8,-.8,8.2]){const x=q.un?q.w(z)-.05:q.w(z)-.1,y=q.un?-.22:-1.2,m=T(sd*x,y,z,0,0,-sd*PI/2);A(cyl(.13,.17,1.1,12),m,q.un?DK:IR,hl);A(lathe([[.2,.45],[.2,.56],[.1,.56]],12),m,q.un?CY:BR,q.un?{e:1.6}:{r:.35,m:.6});if(!q.un){A(rbox(.08,.7,.8,.02),T(sd*(x+.13),y,z),q.wo?[.5,.06,.04]:ORG,{r:.6});A(rbox(.06,.5,.6,.02),T(sd*(x+.18),y,z),DK)}q.gun.push([sd*(x+.8),y,z])}
 };
 const cinta=(y0,y1)=>(a,b)=>(x,y)=>y<y1&&y>y0?a:b;

 /* ── 1 · Trimarán solar híbrido ── */
 casco(F[0],(x,y)=>y<-3.2?[.04,.09,.12]:y<-1.9?[.10,.42,.55]:WH,TK,[.36,.36,.38],WH,[.70,.72,.75]);
 {Q=F[0];for(const s of[-1,1]){const g=[];for(let i=0;i<=16;i++){const k=i/16,z=-16+k*31,r=.62*Math.pow(Math.sin(PI*clamp(k*.92+.06,0,1)),.5);g.push([s*5.5,-3.1,z,r])}const rows=g.map(([x,y,z,r])=>{const o=[];for(let j=0;j<=12;j++){const a=j/12*TAU;o.push([x+Math.cos(a)*r,y+Math.sin(a)*r*1.35,z])}return o});B('solid').add(gridGeo(rows),null,(x,y)=>y<-3.3?[.04,.09,.12]:WH,{r:.2});for(const z of[-12,-3,6])A(rbox(.3,2.3,2,.1),T(s*5.4,-1.5,z,0,0,s*.12),WH,{r:.25})}
  cabina(-3.6,3.6,-1.5,9,2.7,WH,GL,[[2,-1.1,1.1],[3,-1,1],[0,1.5,3.2],[1,4.4,6.1]],{r:.25});A(rbox(8,.2,11.6,.08),T(0,2.74,3.75),WH,{r:.25});techo(0,3.75,8,11.6,2.84);
  // paneles solares y arco
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){const m=T(-2.3+i*2.3,2.92,.2+j*2.35);if(i==1&&j==0)continue;A(rbox(2.1,.07,2.15,.02),m,[.02,.05,.14],{r:.12,m:.5});for(let k=1;k<5;k++)A(rbox(2.06,.075,.02,.004),MM(m,T(0,.004,-1.07+k*.43)),[.45,.55,.68],hl);for(let k=1;k<4;k++)A(rbox(.02,.075,2.1,.004),MM(m,T(-1.05+k*.525,.004,0)),[.45,.55,.68],hl)}
  escal(3.0,-6.0,1.2,2.84,1,WH);for(const s of[-1,1]){A(tube([[s*3.7,2.8,-1],[s*3.2,4.9,-1.4],[s*1.2,5.5,-1.5],[0,5.55,-1.5]],.13,8),T(),WH,{r:.25})}A(lathe([[.0001,.5],[.3,.42],[.42,.1],[.3,0],[.0001,0]],16),T(0,5.6,-1.5),WH,{r:.2});A(cyl(.03,.03,2.2,6),T(1,6.6,-1.5),GR);A(ball(.09),T(1,7.7,-1.5),[1,.08,.05],{e:3});luz(1,7.7,-1.5,[1,.1,.06],5);
  // jacuzzi y tumbonas de popa
  A(lathe([[1.5,0],[1.5,.62],[1.25,.66],[1.2,.4],[.0001,.4]],24),T(-3.4,0,-9.6),WH,{r:.25});A(lathe([[1.22,.5],[.0001,.5]],24),T(-3.4,0,-9.6),[.05,.55,.75],{r:.05,e:.55});{const[X,Y]=wc(Q,-3.4,-9.6),c=K.addCyl(X,Y,1.5,0,.62,{kind:'panel'});Object.assign(c,{b0:0,b1:.62,lx:-3.4,lz:-9.6});Q.cols.push(c)}luz(-3.4,.9,-9.6,[.1,.7,1],3);
  for(const z of[-13.2,-11.2]){A(rbox(.8,.3,1.7,.08),T(3.8,.2,z),WH,{r:.8});A(rbox(.8,.6,.16,.05),T(3.8,.55,z-.75,0,-.4),WH,{r:.8});col(3.8,z,.8,1.7,0,.4)}
  box(0,-13,2.6,1,0,1.05,WH,{r:.3});A(rbox(2.7,.07,1.1,.03),T(0,1.08,-13),TK,{k:'wood',r:.5});A(rbox(2.4,.06,.03,.01),T(0,.3,-13.52),CY,{e:2});box(0,12.4,2.4,1.4,0,.9,WH,{r:.3});box(-4.7,1.6,.9,3,0,.95,WH,{r:.35});box(4.7,7,.9,2.6,0,.95,WH,{r:.35});
  // salón (bodega): sofá, barra de luz y pantalla
  for(const[x,z,w,d]of[[-2.2,-6.6,1,3.4],[-2.2,8.6,1,2.6]]){A(rbox(w,.45,d,.1),T(x,HD+.24,z),[.16,.18,.24],{r:.9});A(rbox(.26,.9,d,.08),T(x+Math.sign(x)*.36,HD+.5,z),[.12,.14,.2],{r:.9});col(x,z,w,d,HD,HD+.5)}A(rbox(.08,1.1,2.2,.03),T(-2.88,-1.2,5.6),CY,{e:.7});for(const s of[-1,1])A(rbox(.05,.05,20,.01),T(s*2.8,-.3,-.8),CY,{e:1.8})}

 /* ── 2 · Goleta clásica ── */
 casco(F[1],(x,y)=>y>-.7?WD2:y>-1.9?[.40,.23,.12]:y>-3.2?[.74,.64,.45]:[.30,.05,.03],[.66,.45,.27],[.36,.22,.13],[.30,.16,.08],[.42,.26,.15]);
 {Q=F[1];const wo={k:'wood',r:.65,uv:(u,v)=>[u*2,v*4]},CR=(x,y)=>{const k=.88+.12*Math.sin(y*2.1+x);return[.90*k,.82*k,.64*k]};
  const VM=[];
  for(const[z,H]of[[-9.4,14.5],[.4,17],[9.2,14]]){A(cyl(.13,.27,H,12),T(0,H/2,z),[.45,.28,.15],wo);A(lathe([[.4,0],[.42,.5],[.3,.62]],12),T(0,0,z),IR,hl);const[X,Y]=wc(Q,0,z),c=K.addCyl(X,Y,.3,0,H,{kind:'panel'});Object.assign(c,{b0:0,b1:H,lx:0,lz:z});Q.cols.push(c);A(ball(.18),T(0,H+.1,z),BR,hl);
   for(const s of[-1,1])for(const e of[-1.5,0,1.5]){const w=Q.w(z+e)-.05;A(tube([[0,H*.78,z],[s*w,.9,z+e]],.022,4,{cap:false}),T(),[.05,.04,.035],{r:.9})}
   for(const s of[-1,1])for(let k=1;k<9;k++){const u=k/10,w=(Q.w(z)-.05)*(1-u);A(cyl(.014,.014,3*(1-u),4),T(s*w,.9+(H*.78-.9)*u,z,0,PI/2),[.10,.08,.06],{r:.9})}
   if(z<9){const F0=2.6,L=z<0?6.4:7.4,zz=z-.3;VM.push([z,H,F0,L]);A(cyl(.09,.11,L+.6,8),T(0,F0,zz-L/2,0,PI/2),[.45,.28,.15],wo);A(cyl(.07,.09,L*.75,8),T(0,H*.66+.75,zz-L*.32,0,PI/2+.42),[.45,.28,.15],wo)}else VM.push([z,H,2.6,5.6])}
  // velas hinchadas por el viento
  const vela=(P,bu)=>{const r=[];for(let i=0;i<=10;i++){const o=[],v=i/10;for(let j=0;j<=10;j++){const u=j/10,p=[0,1,2].map(e=>lerp(lerp(P[0][e],P[1][e],u),lerp(P[3][e],P[2][e],u),v));p[0]+=bu*Math.sin(u*PI)*Math.sin(Math.min(1,v*1.1)*PI*.92+.08);o.push(p)}r.push(o)}B('cloth').add(gridGeo(r),null,CR,{r:.95})};
  for(const[z,H,F0,L]of VM)vela([[0,F0+.15,z-.35],[0,F0+.15,z-.3-L],[0,H*.66+1.9,z-.3-L*.68],[0,H*.66-.3,z-.35]],1.15);
  vela([[0,1.9,17.6],[0,2.2,11.2],[0,8.5,10],[0,10.4,9.6]],.9);vela([[0,2.6,22.4],[0,2.4,17],[0,8.4,12.6],[0,11.8,9.9]],1.1);
  A(cyl(.08,.2,8.2,10),T(0,1.7,20.4,0,PI/2-.2),[.45,.28,.15],wo);A(tube([[0,2.5,24.2],[0,11.9,9.3]],.025,4,{cap:false}),T(),[.05,.04,.035]);A(tube([[0,14.2,9.2],[0,16.6,.5],[0,14.2,-9.3],[0,1.2,-17.8]],.022,4,{cap:false}),T(),[.05,.04,.035]);
  // cofa
  A(lathe([[.3,0],[1.1,.1],[1.15,.9],[1.05,.9],[1,.16],[.3,.16]],14),T(0,9.4,.4),WD2,{k:'wood',r:.7});techo(0,.4,1.9,1.9,9.55);
  // banderas y farol de popa
  A(plate([[0,0],[1.9,.12],[1.5,.5],[1.9,.95],[0,1]],.02,.004),T(0,16.2,.35,PI/2),[.05,.05,.06],{r:.9});lamp(0,2.7,-17.2);A(cyl(.05,.05,1.7,6),T(0,1.75,-17.4),IR);
  cabina(-2.5,2.5,2.2,7.8,2.4,[.44,.27,.15],WA,[[2,-.8,.8],[3,-.8,.8]],{k:'wood',r:.7});A(rbox(5.8,.16,6.4,.05),T(0,2.46,5),[.34,.20,.11],{k:'wood',r:.7});techo(0,5,5.6,6.2,2.54);escal(-1.9,-.02,1,2.54,1,[.42,.26,.15]);
  A(new K.T3.TorusGeometry(.62,.06,6,24),T(1.6,1.25,-15.2),TK,{r:.5});for(let i=0;i<4;i++)A(cyl(.03,.03,1.55,6),T(1.6,1.25,-15.2,0,0,i*PI/4),TK,{r:.5});box(1.6,-15.45,.3,.3,0,1.2,WD2,{k:'wood',r:.7});
  for(const[x,z]of[[-3.3,-12.6],[-3.9,-12],[3.4,-3.2],[-3.6,9.6],[2.2,11.6]])barril(x,z);caja(-3.3,-8,1.1,0,WD,.2);caja(3.2,-11,1.2,0,WD,-.1);caja(3.3,9.4,1,0,WD,.3);caja(-1.6,12.4,1.1,0,WD,.1);
  // santabárbara: barriles, hamacas y cofre
  for(const[x,z]of[[-3.2,2],[-3.6,2.8],[-3.1,3.4],[3.3,-11.4],[3.5,-2.5],[-3.4,-10.4]])barril(x,z,HD);caja(-3.4,-3.4,1.1,HD);caja(3.4,8.4,1,HD);A(rbox(1,.5,.6,.08),T(0,HD+.27,9.6),WD2,{k:'wood',r:.6});A(lathe([[.0001,.3],[.3,.28],[.3,0]],12,PI),T(0,HD+.5,9.6,0,0,PI/2,1),BR,{r:.3,m:.8});A(ball(.36,.14,.2,10,6),T(0,HD+.55,9.6),[1,.72,.2],{e:.7});luz(0,HD+.9,9.6,[1,.7,.2],2)}

 /* ── 3 · Navío de expedición polar ── */
 casco(F[2],(x,y)=>y>-3.2?NAV:[.42,.07,.03],[.20,.32,.27],[.28,.30,.33],NAV,[.46,.50,.53]);
 {Q=F[2];const o={r:.4},f=(x,z,w,d,y,h,c,win)=>{A(rbox(w,h,d,.08),T(x,y+h/2,z),c,o);if(win){for(const s of[-1,1]){A(rbox(.05,.7,d-.7,.04),T(x+s*w/2,y+h*.62,z),GL,gl);A(rbox(w-.6,.7,.05,.04),T(x,y+h*.62,z+s*d/2),GL,gl)}for(let i=1;i<6;i++)for(const s of[-1,1])A(rbox(.08,.74,.08,.02),T(x-w/2+i*w/6,y+h*.62,z+s*d/2),c,o)}col(x,z,w,d,y,y+h)};
  cabina(-4,4,1.5,9,2.7,ORG,GL,[[2,-.9,.9],[3,1,2.8],[0,3,4.7],[1,5.4,7.1]],o);A(rbox(8.6,.2,8,.05),T(0,2.76,5.25),WH,o);techo(0,5.25,8.6,8,2.86);barand(-4.2,1.4,-1.6,1.4,2.86);barand(4.2,1.4,1.6,1.4,2.86);escal(4.9,-1.9,1,2.86,1,GR);A(rbox(1.5,.14,1,.03),T(4.7,2.79,2.2),GR);col(4.7,2.2,1.6,1.2,2.7,2.86,0,{ow:1});
  f(0,6.4,6.4,4,2.86,2.5,ORG,1);A(rbox(8.8,.16,4.5,.05),T(0,5.44,6.4),WH,o);techo(0,6.4,8.6,4.4,5.52);f(0,5.4,2.6,2,5.52,1.6,ORG,0);
  // mástil naranja con radares
  for(const s of[-1,1]){A(cyl(.09,.13,5.4,8),T(s*.7,9.8,5.4,0,0,s*.09),ORG,o);for(let i=0;i<4;i++)A(rbox(1.5-i*.18,.08,.08,.02),T(0,7.9+i*1.2,5.4),ORG,o)}A(rbox(2.6,.12,.24,.04),T(0,10.4,5.6),WH,o);A(cyl(.03,.03,2.6,6),T(0,13.4,5.4),GR);A(ball(.1),T(0,14.7,5.4),[1,.08,.05],{e:3});luz(0,14.7,5.4,[1,.1,.06],6);
  for(const[x,z,y,r]of[[2.9,7.4,5.5,1],[-3,5.2,5.5,.62]]){A(cyl(r*.5,r*.6,.5,14),T(x,y+.25,z),WH,o);A(ball(r,r,r,20,14),T(x,y+.4+r*.9,z),WH,{r:.3})}
  // focos
  for(const s of[-1,1]){A(rbox(.4,.3,.3,.06),T(s*3.9,5.7,8.5,0,.3),DK);A(rbox(.34,.24,.04,.01),T(s*3.9,5.68,8.67,0,.3),[1,.95,.8],{e:3.4});luz(s*3.9,5.7,8.8,[1,.9,.7],6)}
  // helipuerto con helicóptero
  A(lathe([[3.1,.012],[2.9,.012]],36),T(1.6*-Q.inn,0,-12.6),WH,{r:.7});for(const[x,z,w,d]of[[-.6,0,.24,1.9],[.6,0,.24,1.9],[0,0,1.2,.24]])A(rbox(w,.02,d,.005),T(1.6*-Q.inn+x,.012,-12.6+z),WH,{r:.7});
  {const m=T(1.6*-Q.inn,.55,-12.4,.5),h=(g,t,c,e)=>A(g,MM(m,t),c,e||{r:.25});h(ball(1,.95,1.7,18,12),T(0,.75,.3),ORG);h(ball(.88,.78,.95,16,10),T(0,.86,1.15),GL,gl);h(cyl(.13,.34,3.6,10),T(0,1,-2.8,0,-PI/2),ORG);h(rbox(.09,1.3,.7,.04),T(0,1.6,-4.4),NAV);h(rbox(1.3,.06,.4,.03),T(0,1.05,-4),NAV);h(cyl(.1,.1,.5,8),T(0,1.85,.1),GR);for(let i=0;i<2;i++)h(rbox(8,.045,.26,.01),T(0,2.1,.1,i*PI/2+.3),DK);for(const s of[-1,1]){h(cyl(.05,.05,2.8,6),T(s*.8,-.48,.2,0,PI/2),GR);for(const z of[-.5,.9])h(cyl(.04,.04,.8,6),T(s*.68,-.12,z,0,0,s*.35),GR)}col(1.6*-Q.inn,-12.1,1.9,3.6,0,2.4,.5)}
  // grúas de proa y contenedores
  for(const s of[-1,1]){const x=s*3.6,z=11.2;A(cyl(.34,.42,2.6,12),T(x,1.3,z),[.95,.62,.06],o);A(rbox(.9,.7,.9,.08),T(x,2.8,z),[.95,.62,.06],o);A(rbox(.34,.4,6,.06),T(x-s*.6,4.1,z+2.4,-s*.24,-.42),[.95,.62,.06],o);A(cyl(.02,.02,2.6,4),T(x-s*1.25,3.9,z+5),IR);A(new K.T3.TorusGeometry(.16,.05,6,12),T(x-s*1.25,2.6,z+5),IR);const[X,Y]=wc(Q,x,z),c=K.addCyl(X,Y,.42,0,3,{kind:'panel'});Object.assign(c,{b0:0,b1:3,lx:x,lz:z});Q.cols.push(c)}
  for(const[x,z,c]of[[-.2,11.6,ORG],[-4.6,-.8,[.1,.35,.5]]]){A(rbox(1.6,1.3,2.4,.05),T(x,.65,z),c,{k:'ribs',r:.5});col(x,z,1.6,2.4,0,1.3)}caja(3.2,-3.6,1.1,0,GR,.1);caja(4.3,-9,1.2,0,GR,-.2);
  B('sign').add(quadG(3.4,1.5),T(0,1.7,1.38,PI),[1,1,1],{r:.5,uv:signUV(0)});
  // laboratorio
  for(const[x,z]of[[4.2,1],[4.2,6.2],[-4.3,-.6]]){A(rbox(.9,.9,2.2,.05),T(x,HD+.45,z),GR,o);A(rbox(.1,.7,1.6,.02),T(x+Math.sign(x)*.2,HD+1.35,z),[.1,.9,.6],{e:.8});col(x,z,.9,2.2,HD,HD+.95);luz(x,HD+1.4,z,[.1,.9,.6],1.6)}for(const[x,z]of[[-4,-10.6],[4,-10.8],[.4,8.4]])A(rbox(1.3,1.2,1.3,.2),T(x,HD+.6,z,.3),[.45,.75,.92],{r:.06,e:.12}),col(x,z,1.3,1.3,HD,HD+1.2,.3)}

 /* ── 4 · Catamarán hidroala de lujo ── */
 casco(F[3],(x,y)=>y<-1.9?DK:WH,[.24,.25,.28],[.10,.11,.14],WH,[.16,.17,.22]);
 {Q=F[3];for(const s of[-1,1]){const rows=[];for(let i=0;i<=16;i++){const k=i/16,z=-17.2+k*35.5,r=Math.pow(Math.max(0,1-Math.pow(k,3.2)),.55),o=[];for(const[x,y]of[[-.95,-.4],[-1,-1.7],[-.35,-3.7],[.35,-3.7],[1,-1.7],[.95,-.4]])o.push([s*(5.1-.9*k*k)+x*r,y*(y<-.5?lerp(.78,1,r):1),z]);rows.push(o)}B('cloth').add(gridGeo(rows),null,(x,y)=>y<-1.75?DK:WH,{r:.16,m:.1});for(const z of[-11,7]){A(rbox(.18,2.4,1,.05),T(s*4.6,-4.4,z,0,.12),DK,{r:.2,m:.4});A(rbox(4.6,.12,1,.05),T(s*3.4,-5.4,z),DK,{r:.2,m:.4})}A(rbox(.05,.09,26,.01),T(s*6.22,-.75,-4),CY,{e:1.6})}
  cabina(-3.7,3.7,-1.5,9,2.6,DK,GL,[[2,-1.2,1.2],[3,-1,1],[0,4.4,6.1],[1,1.5,3.2]],{r:.12,m:.4});A(rbox(8.4,.22,12,.1),T(0,2.7,3.6),WH,{r:.18});techo(0,3.6,8.4,12,2.81);for(const s of[-1,1])A(rbox(.06,.06,11.6,.01),T(s*4.2,2.62,3.6),CY,{e:2});
  escal(-3.1,-6.0,1.2,2.81,1,WH);
  // puente volante y mástil de carbono
  A(rbox(4.6,.9,.16,.05),T(0,3.3,7.2,0,-.35),GL,gl);col(0,7.2,4.6,.3,2.81,3.75);for(const x of[-1.2,1.2]){A(rbox(.7,.5,.7,.1),T(x,3.06,5.4),WH,{r:.8});A(rbox(.7,.8,.16,.06),T(x,3.4,5.05),WH,{r:.8});col(x,5.4,.7,.7,2.81,3.3)}A(rbox(.36,8,1.1,.12),T(0,6.7,2,0,-.12),DK,{r:.15,m:.5});col(0,2,.5,1.2,2.81,10);A(rbox(3.4,.1,.5,.04),T(0,8.6,1.7),DK,{r:.15,m:.5});for(const s of[-1,1])A(ball(.34,.3,.34,14,10),T(s*1.5,8.9,1.7),WH,{r:.2});A(ball(.09),T(0,10.9,1.5),[1,.08,.05],{e:3});luz(0,10.9,1.5,[1,.1,.06],5);
  // popa: sofás en U, mesa y piscina de luz
  for(const[x,z,w,d]of[[-3.9,-10.4,.9,3.6],[-2.4,-8.6,2.1,.8],[3.9,-12.4,.9,2.6]]){A(rbox(w,.44,d,.1),T(x,.24,z),WH,{r:.85});A(rbox(Math.min(w,.95),.5,d,.1),T(x+(w<1?Math.sign(x)*.3:0),.62,z+(w<1?0:.3),0,0,0,w<1?.35:1,1,w<1?1:.35),[.75,.77,.8],{r:.85});col(x,z,w,d,0,.8)}
  A(rbox(1.7,.03,3.4,.01),T(2,.03,-9.2),CY,{e:.8});luz(2,.4,-9.2,CY,3);box(0,-13.4,2.4,1,0,1.05,DK,{r:.15,m:.4});A(rbox(2.2,.05,.03,.01),T(0,.5,-13.92),CY,{e:2});box(0,12.6,2.6,1.4,0,.9,WH,{r:.25});box(4.9,7,.9,2.6,0,.95,WH,{r:.25});box(-4.9,2,.9,2.8,0,.95,WH,{r:.25});
  // discoteca (bodega)
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)A(rbox(.96,.03,.96,.01),T(-1.5+i,HD+.016,-9.6+j),[[1,.1,.55],[.1,.6,1],[.6,.1,1],[1,.6,.1]][(i+j*3)%4],{e:.45});A(ball(.3,.3,.3,12,8),T(0,-.62,-7.4),[.8,.85,.9],{r:.1,m:.9});luz(0,-1.3,-7.4,[1,.2,.7],3);A(rbox(.9,1,3,.06),T(-2.3,HD+.5,7),DK,{r:.2,m:.3});A(rbox(.05,.08,2.8,.01),T(-1.84,HD+.8,7),[1,.1,.55],{e:2});col(-2.3,7,.9,3,HD,HD+1);for(const s of[-1,1])A(rbox(.05,.05,20,.01),T(s*2.8,-.3,-.8),[1,.1,.55],{e:1.6})}

 /* ═══ Balsa central, puentes y cuerdas ═══ */
 for(let i=0;i<10;i++)S.wood.add(rbox(RA[0]*2,.16,1.12,.02),T(0,-.08,-5.22+i*1.16),mul(WD,.8+.3*((i*7)%5)/5),{r:.85,uv:(u,v,x,y,z)=>[x*.3,z*.3]});for(const x of[-3,0,3])for(const z of[-4.2,0,4.2]){S.solid.add(cyl(.6,.6,2.4,12),T(x,-1.4,z,0,0,0),[.85,.32,.06],{r:.5});S.solid.add(cyl(.62,.62,.2,12),T(x,-1.2,z),DK);S.solid.add(cyl(.12,.12,4,6),T(x,-3.5,z),IR)}
 {const bx=(x,z,s,r)=>{S.wood.add(rbox(s,s,s,.04),T(x,s/2,z,r),WD,{r:.8});K.addCol(x,z,s,s,0,s,r,{kind:'crate'})};bx(-2.4,1,1.1,.2);bx(2.4,-1,1.1,.2);for(const s of[-1,1])for(const u of[-1,1]){S.solid.add(cyl(.06,.08,3,8),T(3.6*s,1.5,5.55*u),IR);S.solid.add(rbox(.26,.3,.26,.04),T(3.6*s,3,5.55*u),WA,{e:2.8});S.pts.push([3.6*s,3,5.55*u,1,.62,.28,4])}S.solid.add(lathe([[1.5,.01],[1.35,.01]],30),T(),WA,{e:.8});for(const s of[-1,1])K.addCol(3.72*s,0,.12,7.6,0,.95,0,{kind:'panel',nb:1,noTop:1}),S.solid.add(cyl(.035,.035,7.6,6),T(3.72*s,.95,0,0,PI/2),[.35,.25,.15]),[-3.7,0,3.7].forEach(z=>S.solid.add(cyl(.05,.05,.95,6),T(3.72*s,.47,z),IR))}
 // cada puente: tablas y cuerdas que se recolocan solas cuando los barcos se mueven
 {const g=new Batch;g.add(rbox(.46,.08,2.1,.02),null,[.52,.34,.20],{r:.85});g.add(cyl(.02,.02,.95,5),T(0,.47,1.02),[.3,.22,.14],{r:.9});g.add(cyl(.02,.02,.95,5),T(0,.47,-1.02),[.3,.22,.14],{r:.9});g.add(cyl(.024,.024,.58,5),T(0,.93,1.02,0,0,PI/2),[.42,.32,.2],{r:.9});g.add(cyl(.024,.024,.58,5),T(0,.93,-1.02,0,0,PI/2),[.42,.32,.2],{r:.9});let n=0;for(const p of BP){p.n=Math.floor(p.l/.54);p.i0=n;n+=p.n}const m=new K.T3.InstancedMesh(g.geo(),M.solid,n);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;scene.add(m);DY.pm=m}
 const mt=new K.T3.Matrix4,mq=new K.T3.Quaternion,me=new K.T3.Euler,m1=new K.T3.Vector3,m2=new K.T3.Vector3(1,1,1),X1=new K.T3.Vector3(0,1,0);
 for(const p of BP)for(const s of[-1,1]){const o=p.w-.02,l=p.l-(p.a?3.2:3.4),c=(p.a?p.l/2:p.l/2-.2);const X=p.ax+p.dx*c-p.dz*o*s,Y=p.az+p.dz*c+p.dx*o*s,q=K.addCol(X,Y,l,.1,0,.95,Math.atan2(-p.dz,p.dx),{kind:'panel',nb:1,noTop:1});(p.cl=p.cl||[]).push(q)}
 const mvP=()=>{for(const p of BP){const ry=Math.atan2(-p.dz,p.dx);for(let i=0;i<p.n;i++){const u=(i+.5)/p.n*p.l,y=pH(p,u),s=(pH(p,Math.min(p.l,u+.2))-pH(p,Math.max(0,u-.2)))/.4;me.set(0,ry,Math.atan(s),'YXZ');mq.setFromEuler(me);m1.set(p.ax+p.dx*u,y-.05,p.az+p.dz*u);mt.compose(m1,mq,m2);DY.pm.setMatrixAt(p.i0+i,mt)}const y=(p.ha+p.hb)/2-p.sg*.6;for(const c of p.cl){c.y0=Math.min(p.ha,p.hb)-p.sg;c.y1=y+Math.abs(p.ha-p.hb)/2+.95}}DY.pm.instanceMatrix.needsUpdate=true};
 // cuerdas: [barco, x, z, barco, x, z] en coordenadas del barco
 const RP=[];{const R_=(a,x,z,b,X,Y)=>{RP.push({e:[{q:F[a],x,z},{q:F[b],x:X,z:Y}],p:[[0,0,0],[0,0,0]],t:0})},I=i=>F[i].inn;R_(0,I(0)*4.6,10.2,1,I(1)*3.2,10.6);R_(2,I(2)*4.4,9.8,3,I(3)*4.6,10.4);R_(0,I(0)*5,-9.4,3,I(3)*5,-9.6);R_(1,I(1)*3.7,-9.2,2,I(2)*4.9,-9.8);R_(0,-I(0)*4.8,-11.6,2,-I(2)*4.8,-10.4);R_(1,-I(1)*3.8,-10.2,3,-I(3)*4.9,-9.8);
  const g=new Batch;g.add(cyl(.03,.03,1,6),null,[.62,.50,.32],{r:.9});const G=g.geo(),pb=new Batch;pb.add(cyl(.07,.1,3.8,8),T(0,1.9,0),[.45,.28,.15],{r:.7});pb.add(lathe([[.62,.03],[.5,.03]],22),null,CY,{e:2.4});pb.add(new K.T3.TorusGeometry(.13,.035,6,14),T(0,3.7,0),BR,hl);pb.add(rbox(.2,.2,.2,.04),T(0,3.95,0),CY,{e:2});const PG=pb.geo();
  for(const r of RP){r.m=[];for(let i=0;i<8;i++){const m=new K.T3.Mesh(G,M.solid);m.frustumCulled=false;scene.add(m);r.m.push(m)}for(const e of r.e){const m=new K.T3.Mesh(PG,M.solid);m.castShadow=true;m.position.set(e.x,0,e.z);(e.q.ex=e.q.ex||[]).push(m);[e.X,e.Z]=wc(e.q,e.x,e.z)}}}
 const rop=(r,k,o)=>{const[a,b]=r.p;o[0]=lerp(a[0],b[0],k);o[1]=lerp(a[1],b[1],k)-Math.sin(k*PI)*r.l*.012;o[2]=lerp(a[2],b[2],k);return o},oa=[0,0,0],ob=[0,0,0],mvR=()=>{for(const r of RP){r.e.forEach((e,i)=>{r.p[i][0]=e.X;r.p[i][1]=hh(e.q,e.x,e.z)+3.7;r.p[i][2]=e.Z});r.l=Math.hypot(r.p[1][0]-r.p[0][0],r.p[1][1]-r.p[0][1],r.p[1][2]-r.p[0][2]);r.m.forEach((m,i)=>{rop(r,i/8,oa);rop(r,(i+1)/8,ob);m1.set(ob[0]-oa[0],ob[1]-oa[1],ob[2]-oa[2]);const l=m1.length();m.quaternion.setFromUnitVectors(X1,m1.multiplyScalar(1/l));m.position.set((oa[0]+ob[0])/2,(oa[1]+ob[1])/2,(oa[2]+ob[2])/2);m.scale.set(1,l*1.01,1)})}};

 /* ═══ Cañones que se usan: dos en la bodega y uno arriba ═══ */
 const CN=[];{const mk=al=>{const b=new Batch,c=al?DK:IR,r=al?CY:BR;b.add(lathe([[.0001,-.75],[.10,-.72],[.13,-.62],[.25,-.52],[.27,0],[.20,1.1],[.25,1.22],[.25,1.34],[.15,1.36],[.13,1.0],[.0001,1.0]],18),T(0,0,0,0,PI/2),c,{r:.28,m:.7});for(const z of[-.2,.45,1.0])b.add(lathe([[.285,-.05],[.285,.05]],18),T(0,0,z,0,PI/2),r,al?{e:1.8}:{r:.3,m:.8});return b.geo()},cu=al=>{const b=new Batch,c=al?WH:WD2;for(const s of[-1,1]){b.add(rbox(.14,.6,1.5,.04),T(s*.32,.42,-.1),c,{r:.6});for(const z of[-.6,.45]){b.add(cyl(.2,.2,.14,14),T(s*.44,.2,z,0,0,PI/2),al?DK:WD,{r:.6})}}b.add(rbox(.6,.14,1.3,.03),T(0,.3,-.1),c,{r:.6});for(let i=0;i<4;i++)b.add(ball(.13,.13,.13,10,8),T(.75+(i%2)*.27,.13+(i>2?.2:0),-.5+(i>>1)*.28),IR,hl);return b.geo()};
  const G=[mk(0),mk(1)],C=[cu(0),cu(1)];
  F.forEach((q,i)=>{const al=q.un?1:0;q.ports.forEach(([sd,k])=>{const z=SG[k]+.75;CN.push({q,x:sd*(q.u(z)-1.55),y:HD,z,sd,bo:1})});const e=[[0,8.6,2.84],[0,13.9,0],[-q.inn*3,2.2,2.86],[0,8.9,2.81]][i];CN.push({q,x:e[0],y:e[2],z:e[1],sd:q.inn})});
  CN.forEach((c,i)=>{c.i=i;const al=c.q.un?1:0,g=new K.T3.Group,b=new K.T3.Mesh(G[al],M.solid),m=new K.T3.Mesh(C[al],M.solid);b.position.y=.78;b.castShadow=m.castShadow=true;g.add(b,m);g.position.set(c.x,c.y,c.z);c.a0=c.sd>0?PI/2:-PI/2;g.rotation.y=c.a0;c.b=b;c.k=0;c.rec=0;c.ya=c.pi=0;Q=c.q;(Q.ex=Q.ex||[]).push(g);col(c.x,c.z,.9,.9,c.y,c.y+1);luz(c.x,c.y+1.5,c.z,[1,.45,.12],1.6)})}
 for(const q of F){const g=new K.T3.Group;for(const n in q.b)if(q.b[n].n){const m=new K.T3.Mesh(q.b[n].geo(),M[n]);m.castShadow=n!='sign'&&n!='glass';m.receiveShadow=true;g.add(m)}for(const m of q.ex||[])g.add(m);
  {const p=[],c=[];for(const e of q.pt||[]){p.push(e[0],e[1],e[2]);c.push(e[3]*.5,e[4]*.5,e[5]*.5,e[6])}const G=new K.T3.BufferGeometry;G.setAttribute('position',new K.T3.Float32BufferAttribute(p,3));G.setAttribute('aC',new K.T3.Float32BufferAttribute(c,4));q.pg=new K.T3.Points(G,null);q.pg.frustumCulled=false;q.pg.renderOrder=8;g.add(q.pg)}
  g.position.set(q.x,0,q.z);g.rotation.order='YXZ';g.rotation.y=q.s>0?0:PI;scene.add(g);q.g=g;q.b=null}
 DY.glow=m=>{for(const q of F)q.pg.material=m};

 /* ═══ Mar, faro, lluvia, nubes y rayos ═══ */
 const uL={value:0},uS={value:F.map(q=>new K.T3.Vector3(q.x,q.z,0))},low=K.low;
 const seaM=new K.T3.ShaderMaterial({fog:true,uniforms:{tN:waterMat.uniforms.tN,tS:Un.sky,uTime:Un.time,uL,uS,fogColor:{value:new K.T3.Color},fogDensity:{value:.005}},vertexShader:`uniform float uTime;varying vec3 vW;varying float vH;
 #include <fog_pars_vertex>
 float wv(vec2 p,float t){float h=.21*sin(p.x*.21+t*1.1)+.16*sin(p.y*.27-t*.9)+.10*sin((p.x+p.y)*.5+t*1.7);float f=smoothstep(52.,130.,length(p));return h+f*(1.9*sin(p.x*.055+t*.8)+1.5*sin(p.y*.07-t*.65+p.x*.02)+.8*sin((p.x-p.y)*.13+t*1.2));}
 void main(){vec4 w=modelMatrix*vec4(position,1.);vH=wv(w.xz,uTime);w.y+=vH;vW=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
 }`,fragmentShader:`varying vec3 vW;varying float vH;uniform sampler2D tN,tS;uniform float uTime,uL;uniform vec3 uS[4];
 #include <fog_pars_fragment>
 ${K.EQ}
 void main(){vec3 V=cameraPosition-vW;float D=length(V);V/=D;vec2 p=vW.xz;float t=uTime;vec2 a=texture2D(tN,p*.105+vec2(.034,.02)*t).xy+texture2D(tN,p.yx*.063+vec2(-.024,.03)*t).xy-1.;vec2 b=texture2D(tN,p*.017+vec2(.008,-.006)*t).xy+texture2D(tN,p.yx*.0071-vec2(.004,.005)*t).xy-1.;
 vec2 n=a*(.5/(1.+D*.02))+b*.5+vec2(.044*cos(p.x*.21+t*1.1),.043*cos(p.y*.27-t*.9));vec3 N=normalize(vec3(n.x,1.,n.y));float F_=.03+.97*pow(1.-max(dot(N,V),0.),4.6);vec3 r=reflect(-V,N);r.y=abs(r.y)+.02;r=normalize(r);vec3 s=texture2D(tS,eq(r)).rgb;s=s*s*4.;
 float cr=smoothstep(.12,.55,vH*(1.-smoothstep(60.,120.,length(p)))+vH*.13*smoothstep(60.,120.,length(p))+a.x*.35);vec3 c=mix(vec3(.010,.050,.066),vec3(.03,.17,.18),cr)*(1.+n.x);c=mix(c,s*1.1+uL*vec3(.25,.3,.42),F_);
 float fo=smoothstep(.42,.72,vH*.8+a.y*.55+b.x*.3);for(int i=0;i<4;i++){vec2 q=abs(p-uS[i].xy);float e=length(max(q-vec2(3.2,14.5),0.))-1.6;fo+=smoothstep(2.6+uS[i].z*3.,0.,e+a.x*2.4)*(.42+uS[i].z*.6);}
 c+=vec3(.52,.62,.66)*clamp(fo,0.,1.)*(.30+.55*smoothstep(-.3,.5,a.x+a.y))*mix(1.,.28,smoothstep(50.,150.,length(p)))*(.55+uL);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
 #include <fog_fragment>
 }`});
 {const g=new K.T3.PlaneGeometry(2,2,low?90:150,low?90:150),p=g.attributes.position;g.rotateX(-PI/2);for(let i=0;i<p.count;i++){const f=v=>Math.sign(v)*(Math.abs(v)*70+Math.pow(Math.abs(v),4)*650);p.setX(i,f(p.getX(i)));p.setZ(i,f(p.getZ(i)))}const m=new K.T3.Mesh(g,seaM);m.position.y=SEA;m.frustumCulled=false;scene.add(m)}
 {const x=-96,z=70;for(let i=0;i<16;i++)Z.solid.add(new K.T3.IcosahedronGeometry(1,0),T(x+rr(-9,9),-3+rr(-1,1),z+rr(-9,9),rr(0,6),0,0,rr(3,7),rr(3,6),rr(3,7)),[.07,.08,.09],{r:.95});Z.solid.add(lathe([[2.6,0],[1.7,22],[2.4,22.2],[2.4,22.8],[1.4,22.9],[1.4,25],[1.9,25.1],[.0001,27.4]],16,40),T(x,0,z),(a,y)=>y>22.8&&y<25.1?[1,.85,.5]:Math.floor(y/4.4)&1?[.5,.06,.04]:[.75,.75,.73],{r:.7});Z.pts.push([x,24,z,1,.85,.5,26]);
  const g=new K.T3.ConeGeometry(9,150,20,1,true);g.translate(0,-75,0);g.rotateZ(PI/2);const m=new K.T3.Mesh(g,new K.T3.ShaderMaterial({transparent:true,depthWrite:false,side:K.T3.DoubleSide,blending:K.T3.AdditiveBlending,toneMapped:false,vertexShader:'varying float a;varying vec3 n,e;void main(){a=1.-uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-p.xyz);a=length(position)/150.;gl_Position=projectionMatrix*p;}',fragmentShader:'varying float a;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.)*pow(max(0.,1.-a),1.6)*.30;gl_FragColor=vec4(vec3(1.,.85,.55)*f,1.);}'}));m.position.set(x,24,z);m.frustumCulled=false;m.renderOrder=7;scene.add(m);DY.fa=m}
 // peñascos en el horizonte
 for(let i=0;i<9;i++){const a=i/9*TAU+.3,r=rr(170,240),h=rr(10,34);for(let k=0;k<4;k++)Z.solid.add(new K.T3.IcosahedronGeometry(1,0),T(Math.cos(a)*r+rr(-14,14),-4,Math.sin(a)*r+rr(-14,14),rr(0,6),rr(-.2,.2),0,rr(8,17),h*rr(.5,1),rr(8,17)),[.05,.06,.075],{r:1})}
 const uR={value:0},uW={value:1};{const n=low?420:1100,p=new Float32Array(n*6),e=new Float32Array(n*2);for(let i=0;i<n;i++){const a=[Math.random()*30,Math.random()*18,Math.random()*30];p.set(a,i*6);p.set(a,i*6+3);e[i*2+1]=1}const g=new K.T3.BufferGeometry;g.setAttribute('position',new K.T3.BufferAttribute(p,3));g.setAttribute('e',new K.T3.BufferAttribute(e,1));const m=new K.T3.LineSegments(g,new K.T3.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:Un.time,uR,uW,uL},vertexShader:'attribute float e;uniform float uT,uR,uW;varying float a;void main(){vec3 B=vec3(30.,18.,30.),v=vec3(4.*uW,-23.,2.4*uW);vec3 c=cameraPosition,q=mod(position+vec3(v.x,v.y,v.z)*mod(uT,900.)-c+B*.5,B)-B*.5+c;q-=v*.028*e;vec4 p=viewMatrix*vec4(q,1.);float d=-p.z,h=length(q.xz-c.xz);a=smoothstep(.8,3.,d)*(1.-smoothstep(9.,15.,d))*smoothstep(uR*7.,uR*7.+1.5,h+.01);gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uL;varying float a;void main(){gl_FragColor=vec4(vec3(.55,.66,.78)*(1.+uL*2.),a*.42);}'}));m.frustumCulled=false;m.renderOrder=9;scene.add(m)}
 const bolt=new K.T3.Mesh(new K.T3.BufferGeometry,new K.T3.MeshBasicMaterial({color:0xcfe4ff,transparent:true,blending:K.T3.AdditiveBlending,depthWrite:false,fog:false,side:K.T3.DoubleSide}));bolt.visible=false;bolt.frustumCulled=false;bolt.renderOrder=6;scene.add(bolt);
 const rayoN=()=>{const v=[],a=Math.random()*TAU,r=110+Math.random()*90,ca=Math.cos(a),sa=Math.sin(a);const R_=(x,y,w,n,d)=>{for(let i=0;i<n;i++){const X=x+(Math.random()-.5)*13+d,Y=y-9-Math.random()*4;const P=(u,q,s)=>[ca*r-sa*(u+s),q,sa*r+ca*(u+s)];const A=P(x,y,-w),B_=P(x,y,w),C=P(X,Y,w*.85),D=P(X,Y,-w*.85);v.push(...A,...B_,...C,...A,...C,...D);if(w>.4&&Math.random()<.4)R_(X,Y,w*.4,4,(Math.random()<.5?-1:1)*6);x=X;y=Y;w*=.92}};R_(0,88,.75,9,0);bolt.geometry.dispose();bolt.geometry=new K.T3.BufferGeometry;bolt.geometry.setAttribute('position',new K.T3.Float32BufferAttribute(v,3));return[ca*r,sa*r]};
 drawAll();const SI=1.35,HI=.86;sun.intensity=SI;sun.color.setRGB(.62,.74,1);sun.position.set(-26,46,-22);hemi.intensity=HI;hemi.color.setRGB(.50,.62,.84);hemi.groundColor.setRGB(.13,.17,.20);scene.fog.color.setRGB(.085,.115,.145);scene.fog.density=.0085;

 /* ═══ Fantasmas: asustan, no hacen daño ═══ */
 const GH=[];{const r=[];for(let i=0;i<=16;i++){const v=i/16,o=[];for(let j=0;j<=26;j++){const a=j/26*TAU,R_=v<.32?.42*Math.sqrt(1-Math.pow(1-v/.32,2)):.42+.36*(v-.32)+.06*Math.sin(a*6)*v;o.push([Math.sin(a)*R_,1.0-v*2.1+(v>.9?.14*Math.sin(a*5):0),Math.cos(a)*R_])}r.push(o)}const g=gridGeo(r),vs='uniform float uT,uK;varying vec3 q,n,e;void main(){q=position;vec3 p=position;float k=smoothstep(.4,-1.1,p.y);p.x+=sin(p.y*4.+uT*4.)*.13*k;p.z+=cos(p.y*3.+uT*3.4)*.13*k-k*.35;vec4 m=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',fs='uniform float uT,uK,uO;varying vec3 q,n,e;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(e))),1.5);vec3 c=vec3(.30,.95,.85)*(.25+1.5*f);float a=(.20+.75*f)*smoothstep(-1.15,-.2,q.y);if(q.z>0.){vec2 p=vec2(abs(q.x)-.16,q.y-.52);float o=smoothstep(1.,.75,length(p/vec2(.085,.12+uK*.05)));float b=smoothstep(1.,.75,length(vec2(q.x,q.y-.17+uK*.06)/vec2(.09+uK*.08,.07+uK*.22)));float d=max(o,b);c=mix(c,vec3(.0,.03,.04),d);a=max(a,d*.95);c+=vec3(1.,.15,.05)*uK*smoothstep(.45,0.,length(p/vec2(.085,.12)));}gl_FragColor=vec4(c,a*uO);}';
  for(let i=0;i<(low?4:7);i++){const m=new K.T3.Mesh(g,new K.T3.ShaderMaterial({transparent:true,depthWrite:false,side:K.T3.DoubleSide,toneMapped:false,uniforms:{uT:Un.time,uK:{value:0},uO:{value:.8}},vertexShader:vs,fragmentShader:fs}));m.renderOrder=7;m.frustumCulled=false;m.scale.setScalar(i?1.15:1);m.visible=!!i;scene.add(m);GH.push(m)}}
 const susto={t:0,n:22};

 /* ═══ Lanchas ═══ */
 const LA=[];{const b=new Batch,r=[];for(let i=0;i<=12;i++){const k=i/12,z=1.7-k*3.4,w=.78*Math.pow(Math.sin(Math.min(1,k*1.35+.02)*PI/2),.6);r.push([[-w,.12,z],[-w*.92,-.12,z],[0,-.42+.2*(1-k),z],[w*.92,-.12,z],[w,.12,z]])}b.add(gridGeo(r),null,ORG,{r:.4});b.add(rbox(1.3,.06,2.7,.02),T(0,-.06,-.3),GR,{r:.8});for(const s of[-1,1])b.add(tube([[s*.74,.16,-1.7],[s*.8,.18,-.2],[s*.6,.2,1],[0,.24,1.75]],.15,8),T(),[.95,.95,.92],{r:.5});b.add(rbox(.4,.7,.4,.08),T(0,.25,-1.85),DK,{r:.3});b.add(rbox(.7,.35,.1,.03),T(0,.35,.75,0,-.4),GL,gl);b.add(rbox(.12,.06,.06,.01),T(-.4,.3,1.25),[1,.1,.05],{e:3});b.add(rbox(.12,.06,.06,.01),T(.4,.3,1.25),[.1,1,.3],{e:3});const g=b.geo();for(let i=0;i<8;i++){const m=new K.T3.Mesh(g,M.cloth);m.castShadow=true;m.visible=false;scene.add(m);LA.push(m)}}

 /* ═══ Balas de cañón y dianas ═══ */
 const BL=[];{const b=new Batch;b.add(ball(.3,.3,.3,12,9),null,(x,y)=>y>.05?[.05,.05,.06]:[1,.30,.04],{r:.3,e:.55});const g=b.geo(),w=new K.T3.RingGeometry(.86,1,36);w.rotateX(-PI/2);const w2=new K.T3.CircleGeometry(.86,30);w2.rotateX(-PI/2);for(let i=0;i<18;i++){const m=new K.T3.Mesh(g,M.solid),d=new K.T3.Group,q=(G,o)=>{const e=new K.T3.Mesh(G,new K.T3.MeshBasicMaterial({color:0xff1206,transparent:true,opacity:o,depthWrite:false,toneMapped:false,fog:false}));e.renderOrder=6;d.add(e)};q(w,.95);q(w2,.28);m.visible=d.visible=false;scene.add(m,d);BL.push({m,d,on:0,a:[0,0,0],v:[0,0,0]})}}
 const G_=13,fuego=o=>{const b=BL.find(q=>!q.on)||BL[0];Object.assign(b,{on:1,t:0,T:o.T,by:o.by||null,q:o.q||null,l:o.l||null,R:o.R,dm:o.dm,me:o.me});b.a=o.a;b.v=o.v;b.m.visible=true;b.d.visible=!!o.l;return b};
 const boca=(F_,x,y,z,dx,dz,g)=>{for(let i=0;i<(g?16:10);i++){const v=F_.rn(1,7);F_.puff(x+dx*F_.rn(0,.8),y+F_.rn(-.1,.3),z+dz*F_.rn(0,.8),dx*v+F_.rn(-.7,.7),F_.rn(0,1.2),dz*v+F_.rn(-.7,.7),F_.rn(.7,1.7),F_.rn(.4,.9),[.34,.35,.38],-.2,1.8,2)}for(let i=0;i<7;i++)F_.puff(x,y,z,dx*F_.rn(4,11),F_.rn(-1,1.5),dz*F_.rn(4,11),F_.rn(.12,.3),F_.rn(.35,.7),[1,.55,.12],0,3,1.4);F_.light(x,y,z,[1,.6,.2],6)},
 trueno=(F_,x,z,v)=>{const d=Math.hypot(x-F_.ME.p.x,z-F_.ME.p.z),k=v/(1+d*.05);F_.Au.n(k*.8,420,50,.7,'lowpass',.8);F_.Au.o(k*.5,110,30,.5)};
 const impacto=(b,F_)=>{b.on=0;b.m.visible=b.d.visible=false;let[x,y,z]=pos(b,b.T);if(b.l){const h=wc(b.q,b.l[0],b.l[1]);x=h[0];z=h[1];y=hh(b.q,b.l[0],b.l[1])}
  const ag=suelo(x,z,y+.6)<SEA-.2&&y<SEA+.6;if(ag){for(let i=0;i<26;i++)F_.puff(x+F_.rn(-.5,.5),SEA+.2,z+F_.rn(-.5,.5),F_.rn(-1.6,1.6),F_.rn(4,11),F_.rn(-1.6,1.6),F_.rn(.6,1.2),F_.rn(.35,.8),[.6,.72,.78],10,.6,1.6);trueno(F_,x,z,.3)}
  else{const g=b.me!==undefined;for(let i=0;i<2;i++)F_.burst(x,y+.4,z,g?26:16,[1,.45+.2*i,.1],8,.9,.10,5);F_.burst(x,y+.4,z,14,[.42,.27,.15],7,1.2,.13,9);for(let i=0;i<9;i++)F_.puff(x+F_.rn(-.6,.6),y+.4,z+F_.rn(-.6,.6),F_.rn(-1.4,1.4),F_.rn(1,3.6),F_.rn(-1.4,1.4),F_.rn(.5,1.5),F_.rn(.5,1.1),i%3?[.10,.10,.11]:[1,.35,.05],-.4,1.4,2);F_.ring(x,y+.1,z,b.R,.45,[1,.5,.15]);F_.light(x,y+1,z,[1,.5,.15],7);trueno(F_,x,z,.8);const d=Math.hypot(x-F_.ME.p.x,z-F_.ME.p.z);if(d<16)F_.G.shake=Math.max(F_.G.shake,1.8*(1-d/16))}
  if(b.q&&F_.G.state=='play'){const q=b.q;q.hu=(q.hu||0)+1;if(b.me!==undefined&&!quieto(F_)){q.hit++;if(q.hit>=4&&hun(q,NOW)<.01){q.hit=0;q.sk=NOW;aviso(F_,q)}else if(b.me)F_.feed&&F_.feed('💥 '+q.n+' tocado: '+q.hit+'/4')}}
  if(F_.G.state!='play')return;for(const a of F_.ACT){if(a.dead>0||a.rem&&!b.me)continue;const e=Math.hypot(a.p.x-x,(a.p.y+.5-y)*.8,a.p.z-z);if(e>b.R)continue;const by=b.me!==undefined?b.by:a;if(b.me===undefined?a.rem:!b.me)continue;F_.hurt(a,Math.round(b.dm*lerp(1,.35,clamp((e-.8)/(b.R-.8),0,1))),by,false);if(!a.rem&&a.dead<=0&&a.gr){const l=Math.hypot(a.p.x-x,a.p.z-z)||1;a.v.set((a.p.x-x)/l*4.5,4.6,(a.p.z-z)/l*4.5);a.gr=false;a.cr=false}}};
 const po=[0,0,0],pos=(b,t)=>{po[0]=b.a[0]+b.v[0]*t;po[1]=b.a[1]+b.v[1]*t-G_*t*t/2;po[2]=b.a[2]+b.v[2]*t;return po};

 /* ═══ Hundimientos ═══ */
 const quieto=F_=>F_.MD&&F_.MD.m>0,cur=u=>u<0?0:u<7?sst(u/7):u<24?1:u<34?1-sst((u-24)/10):0,hun=(q,t)=>Math.max(cur(t-q.sk),q.k0||0);
 const CI=82,ORD=[1,2,0,3];let t0=0,st='',ant=0,uS_=-1;
 const aviso=(F_,q)=>{F_.say('🌊 ¡SE HUNDE!',1.6);F_.tip(q.n+' se hunde: cambia de barco',2.6);for(let i=0;i<3;i++)F_.Au.o(.10,430,300,.55,'sawtooth',0,i*.7)};
 const mueve=(t,qt)=>{for(const q of F){const k=q.k,i=q.i,c=qt?.0:1;q.off=c*.12*Math.sin(t*.7+i*1.7)-4.15*k;q.th=c*.011*Math.sin(t*.55+i*2.1)+.055*k*(i%2?1:-1);q.ph=c*.010*Math.sin(t*.8+i*1.3)+.02*k*(i>1?1:-1);q.g.position.y=q.off;q.g.rotation.x=q.th;q.g.rotation.z=q.ph;for(const e of q.cols){const d=hh(q,e.lx,e.lz);e.y0=e.b0+d;e.y1=e.b1+d}for(const p of q.pl)p.y=p.y0+hh(q,p.lx,p.lz);uS.value[i].z=k>.02&&k<.98?1:k*.4}pU();mvP();mvR()};
 mueve(0);DY.sb=s=>{for(const q of F){const[a,b]=lc(q,s[0],s[1]);if(en(q,a,b)&&q.k>.05)return-60}return 0};

 /* ═══ Botón de acción: barco, subir o cañón ═══ */
 const css=document.createElement('style');css.textContent='#baB{position:absolute;left:36%;bottom:calc(var(--b,0px) + 142px*var(--s));transform:translateX(-50%);padding:calc(9px*var(--s)) calc(18px*var(--s));border:2px solid #ffb35a;border-radius:calc(14px*var(--s));background:linear-gradient(180deg,rgba(60,26,6,.92),rgba(22,9,3,.92));color:#ffe6c4;font:900 calc(16px*var(--s))/1.15 system-ui,sans-serif;letter-spacing:.03em;pointer-events:auto;z-index:6;box-shadow:0 0 18px rgba(255,140,50,.55);white-space:nowrap;touch-action:none;-webkit-user-select:none;user-select:none}#baB small{display:block;font-size:.66em;opacity:.85;text-align:center}#baB.agua{border-color:#5fe0ff;background:linear-gradient(180deg,rgba(4,48,72,.94),rgba(2,20,34,.94));color:#d8f8ff;box-shadow:0 0 22px rgba(60,200,255,.75);animation:baP .7s infinite alternate}@keyframes baP{to{transform:translateX(-50%) scale(1.07)}}#baB.off{display:none}#baW{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,40,60,0) 30%,rgba(0,50,80,.85));opacity:0;transition:opacity .25s}';document.head.appendChild(css);
 const hud=document.getElementById('hud'),bt=document.createElement('div'),vel=document.createElement('div');bt.id='baB';bt.className='off';vel.id='baW';hud.prepend(vel);hud.append(bt);let acc='',pul=0,txt='';
 bt.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();pul=1});addEventListener('keydown',e=>{if(e.code=='KeyF'&&!e.repeat&&e.target.tagName!='INPUT')pul=1});
 const pon=(k,h)=>{if(h!==txt){txt=h;bt.innerHTML=h}if(k!==acc){acc=k;bt.className=k?(k=='barco'||k=='subir'?'agua':''):'off'}};
 const costa=(x,z,R)=>{for(let r=.6;r<=R;r+=.45)for(let i=0;i<18;i++){const a=i/18*TAU,X=x+Math.cos(a)*r,Y=z+Math.sin(a)*r;if(DY.nw(X,Y)&&K.libre(X,Y)){const y=suelo(X,Y,9);if(y>SEA-1)return[X,y,Y]}}return null};
 const trepa=(a,p,F_)=>{a.bt=0;a.zp=null;a.jm=0;a.sl=0;a.mant={t:0,T:1.05,a:a.p.clone(),b:a.p.clone().set(p[0],p[1]+.02,p[2]),dx:0,dz:0};F_.Au.who()};
 const enAgua=a=>a.p.y<SEA-.55&&suelo(a.p.x,a.p.z,a.p.y+.3)<SEA-.55;
 // disparo de un jugador: se calcula entero al disparar, y así todos ven lo mismo
 const calc=(o,v,own)=>{let x=o[0],y=o[1],z=o[2],t=0;const s=.04;for(;t<3.6;t+=s){const vy=v[1]-G_*t,l=Math.hypot(v[0],vy,v[2]),h=K.ray(x,y,z,v[0]/l,vy/l,v[2]/l,l*s);if(h){const c=h.c;t+=h.t/l;x+=v[0]/l*h.t;y+=vy/l*h.t;z+=v[2]/l*h.t;let q=null;for(const e of F){const[a,b]=lc(e,x,z);if(Math.abs(b)<L2+.5&&Math.abs(a)<e.w(clamp(b,-17.9,17.9))+.6&&y>SEA+.3)q=e}return{T:Math.max(.05,t),q}}x+=v[0]*s;y+=vy*s;z+=v[2]*s}return{T:3.6,q:null}};
 const tiro=(c,F_)=>{const a=F_.ME,q=c.q,cp=Math.cos(c.pi),W=q.s>0?0:PI,ya=c.a0+c.ya+W,dx=Math.sin(ya)*cp,dz=Math.cos(ya)*cp,dy=Math.sin(c.pi),[X,Y]=wc(q,c.x,c.z),e=c.bo?q.w(c.z)-Math.abs(c.x)+.7:1.5,k=e/Math.max(.35,Math.abs(c.sd*q.s*dx)),o=[X+dx*k,hh(q,c.x,c.z)+c.y+.78+dy*k,Y+dz*k],v=[dx*31,dy*31+2.6,dz*31],r=calc(o,v,q),i=q.i;
  const m={i:F_.EQP.on?a.slot:0,c:c.i,o:o.map(n=>Math.round(n*100)/100),v:v.map(n=>Math.round(n*100)/100),T:Math.round(r.T*1000)/1000,q:r.q&&r.q!==q?r.q.i:-1};if(F_.NET.on)F_.NET.send({t:'n',...m});if(F_.EQP.on)F_.EQP.ev({k:'n',...m});DY.ca(m,a,F_,true)};
 DY.ca=(m,a,F_,mio)=>{const N=v=>typeof v=='number'&&isFinite(v)?clamp(v,-90,90):0,c=CN[m.c|0];if(!c||!Array.isArray(m.o)||!Array.isArray(m.v))return;const o=[0,1,2].map(i=>N(m.o[i])),v=[0,1,2].map(i=>N(m.v[i]));c.rec=1;c.k=3.2;const l=Math.hypot(v[0],v[2])||1;boca(F_,o[0],o[1],o[2],v[0]/l,v[2]/l,1);trueno(F_,o[0],o[2],1);fuego({a:o,v,T:clamp(N(m.T),.05,4),by:a,q:F[m.q]||null,R:4.2,dm:85,me:!!mio})};

 let gu=0,dro=0,am=0,tl=5,ld=0,lf=0,tr=null,bri=0,enc=new Set,roof=0,rz=0,prog=0;const NV=()=>{for(const q of F){q.hit=0;q.sk=-99;q.k0=0}for(const b of BL){b.on=0;b.m.visible=b.d.visible=false}};
 const p2=[0,0,0],sus=(F_)=>{susto.t=1.25;susto.n=F_.rn(26,48);F_.Au.o(.16,880,190,1,'sawtooth');F_.Au.o(.12,1320,320,1.1,'triangle');F_.Au.n(.22,2600,500,.9,'bandpass',1.4);F_.G.shake=Math.max(F_.G.shake,.9);F_.tip('👻 ¡BUUU!',1.2)};
 DY.susto=()=>{susto.n=0};
 DY.tick=(t,dt,F_)=>{NOW=t;const g=F_.G,jug=g&&g.state=='play',ME=F_.ME,qt=quieto(F_);if(g&&g.state!==st){if(g.state=='count'&&st!='pause'){t0=t;NV()}st=g.state}if(!jug&&acc)pon('',txt);
  // reloj del mapa: andanadas (14-44 s) y hundimiento (46-80 s)
  const T_=t-t0,n=Math.floor(T_/CI),u=T_-n*CI,v=ORD[((n%4)+4)%4];for(const q of F){q.k0=!qt&&q.i==v?cur(u-46):0;const k=hun(q,t);q.k=k}
  if(jug&&!qt&&uS_<46&&u>=46&&u<48)aviso(F_,F[v]);uS_=u;
  if(jug&&T_>0)for(let i=0;i<12;i++){const s=14+i*2.5;if(ant<s&&u>=s&&u-ant<1){const e=n*31+i*7,a=F[(i+n)%4],b=F[(a.i+1+Math.floor(hash(e)*2.99))%4];if(a.k>.3||b.k>.5)continue;if(!i)F_.say('💥 ¡ANDANADA!',1.4),F_.tip('Los barcos se disparan: sal de los círculos rojos',2.4);for(let j=0;j<3;j++){const lz=clamp(lerp(-13,12,hash(e+1))+(j-1)*3.4,-15,14),lx=(hash(e+2+j*5)*2-1)*(b.w(lz)-1),[X,Y]=wc(b,lx,lz);let G=null,gd=1e9;for(const w of a.gun){const[p,r]=wc(a,w[0],w[2]),d=Math.hypot(p-X,r-Y)+hash(e+w[2]+j*3)*9;if(d<gd){gd=d;G=[p,hh(a,w[0],w[2])+w[1],r]}}const T1=1.6+j*.28,y=hh(b,lx,lz);fuego({a:G,v:[(X-G[0])/T1,(y-G[1])/T1+G_*T1/2,(Y-G[2])/T1],T:T1,q:b,l:[lx,lz],R:2.7,dm:28});const l=Math.hypot(X-G[0],Y-G[2]);boca(F_,G[0],G[1],G[2],(X-G[0])/l,(Y-G[2])/l);trueno(F_,G[0],G[2],.5)}}}ant=u;
  mueve(t,qt);
  for(const b of BL)if(b.on){b.t+=dt;if(b.t>=b.T&&F_.G)impacto(b,F_);else{const p=pos(b,b.t);b.m.position.set(p[0],p[1],p[2]);F_.puff(p[0],p[1],p[2],0,.3,0,.7,.26,[.30,.30,.33],-.2,1,2);if(Math.random()<.6)F_.puff(p[0],p[1],p[2],0,0,0,.2,.34,[1,.45,.08],0,1,.6);if(b.l){const[X,Y]=wc(b.q,b.l[0],b.l[1]);b.d.position.set(X,hh(b.q,b.l[0],b.l[1])+.06,Y);b.d.scale.setScalar(b.R*(1+.06*Math.sin(b.t*22)))}}}
  // humo y chapoteo del barco que se hunde
  for(const q of F)if(q.k>.03&&q.k<.99&&Math.random()<dt*22){const z=(Math.random()*2-1)*16,s=Math.random()<.5?1:-1,[X,Y]=wc(q,s*q.w(z),z);F_.puff(X,SEA+.3,Y,F_.rn(-.6,.6),F_.rn(1.5,4),F_.rn(-.6,.6),F_.rn(.6,1.1),F_.rn(.4,.9),[.55,.66,.72],8,.6,1.7)}
  // rayos y truenos
  lf=Math.max(0,lf-dt*2.6);if((tl-=dt)<=0){tl=3.5+Math.random()*7.5;const p=rayoN();lf=1;ld=.22;if(F_.G&&g.state!='menu'){const d=.25+Math.random()*1.1;F_.Au.n(.30,240,45,1.9,'lowpass',.7,0,d);F_.Au.n(.12,900,120,.7,'lowpass',.7,0,d)}}ld-=dt;const fl=lf*(.55+.45*Math.sin(t*71));bolt.visible=ld>0;bolt.material.opacity=clamp(ld*6,0,1);uL.value=fl;sun.intensity=SI+fl*2.4;hemi.intensity=HI+fl*1.5;scene.fog.color.setRGB(.085+fl*.13,.115+fl*.16,.145+fl*.2);
  DY.fa.rotation.y=t*.42;
  // viento
  const vi=Math.max(0,Math.sin(t*.29)-.55)/.45;uW.value=1+vi*1.6;gu-=dt;if(vi>.2&&gu<=0&&g&&g.state!='menu'){gu=.7;F_.Au.n(.05*vi,520,900,1.1,'bandpass',1.6)}DY.vi=vi;am-=dt;if(am<=0&&g&&g.state!='menu'&&ME){am=.9;F_.Au.n(.028*(roof?.4:1),2400,1900,1.2,'bandpass',.4);F_.Au.n(.035,190,120,1.3,'lowpass',.6)}
  // fantasmas: rondan los barcos y los atraviesan
  const c=F_.cam;for(let i=1;i<GH.length;i++){const m=GH[i],a=t*(.13+.02*i)*(i%2?1:-1)+i*2.3,R_=10+9*Math.sin(t*.09+i*1.9),x=(i%2?-1:1)*8+Math.cos(a)*R_,z=(i%3-1)*17+Math.sin(a*1.3)*R_,y=1.7+1.3*Math.sin(t*.6+i)+(i%4==0?3:0);if(m.o){m.rotation.y=Math.atan2(x-m.o[0],z-m.o[1])}m.o=[x,z];m.position.set(x,y,z);m.material.uniforms.uO.value=.5+.3*Math.sin(t*.7+i*3);if(c){const d=Math.hypot(c.position.x-x,c.position.z-z);m.material.uniforms.uK.value=clamp(1.6-d*.25,0,1);if(d<6)m.rotation.y=Math.atan2(c.position.x-x,c.position.z-z)}}
  {const m=GH[0];if(jug&&ME.dead<=0&&!ME.bt&&!K.quiet)susto.n-=dt*(ME.p.y<-1.2&&!enAgua(ME)?2:1);if(jug&&susto.n<=0&&susto.t<=0)sus(F_);if(susto.t>0&&c){susto.t-=dt;const k=1-susto.t/1.25,d=lerp(5.4,.75,Math.pow(Math.min(1,k*1.7),2)),e=c.matrixWorld.elements;m.visible=true;m.position.set(c.position.x-e[8]*d,c.position.y-e[9]*d-.42+.05*Math.sin(t*50),c.position.z-e[10]*d);m.lookAt(c.position.x,m.position.y,c.position.z);m.material.uniforms.uK.value=1;m.material.uniforms.uO.value=k>.72?Math.max(0,1-(k-.72)*3.6):1}else m.visible=false}
  // lanchas de todos los que van en una
  if(F_.G)F_.ACT.forEach((a,i)=>{const m=LA[i];if(!m)return;const w=SEA+wave(a.p.x,a.p.z,t),on=a.dead<=0&&g.state!='menu'&&(a===ME?!!a.bt:Math.abs(a.p.y-w-.3)<.4&&suelo(a.p.x,a.p.z,a.p.y)<SEA-.5);m.visible=on;if(on){const v2=a.rem&&m.o?[a.p.x-m.o[0],a.p.z-m.o[1]]:[a.v.x*dt,a.v.z*dt],l=Math.hypot(v2[0],v2[1]);if(l>.01){let d=Math.atan2(v2[0],v2[1])-m.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));m.rotation.y+=d*Math.min(1,dt*7)}m.rotation.x=-.05-.03*Math.sin(t*2.3+i);m.rotation.z=.05*Math.sin(t*1.7+i);m.position.set(a.p.x,w+.32,a.p.z);if(l>.03&&Math.random()<dt*50)F_.puff(a.p.x-Math.sin(m.rotation.y)*1.8,w+.1,a.p.z-Math.cos(m.rotation.y)*1.8,F_.rn(-1,1),F_.rn(.8,2.2),F_.rn(-1,1),.5,.3,[.6,.72,.78],7,.8,1.6)}m.o=[a.p.x,a.p.z]});
  // cañones: retroceso
  for(const q of CN){q.k=Math.max(0,q.k-dt);q.rec=Math.max(0,q.rec-dt*1.6);q.b.position.z=-q.rec*.5;q.b.rotation.set(-q.pi,q.ya,0,'YXZ')}
  // bajo techo no llueve
  if(c&&(rz-=dt)<=0){rz=.2;const h=K.ray(c.position.x,c.position.y,c.position.z,0,1,0,7);roof=h?1:0}uR.value+=(roof-uR.value)*Math.min(1,dt*7);
  if(ME&&(!jug||ME.dead>0)){dro=0;if(ME.dead>0)ME.bt=0;vel.style.opacity=0}};

 DY.sp=a=>a.bt?1.75:a.p.y<SEA-.55&&suelo(a.p.x,a.p.z,a.p.y+.3)<SEA-.4?.55:1;
 DY.fun=(a,dt,F_)=>{const w=SEA+wave(a.p.x,a.p.z,NOW);
  // techo de la bodega
  for(const q of F){const[x,z]=lc(q,a.p.x,a.p.z);if(Math.abs(z)<L2&&Math.abs(x)<q.u(z)&&!enH(q,x,z)){const h=hh(q,x,z);if(a.p.y<h-.5&&a.p.y>h-.2-a.h){a.p.y=Math.max(h+HD,h-.2-a.h);if(a.v.y>0)a.v.y=0;if(a.jm==2)a.jm=0}break}}
  // cuerda
  a.zc=(a.zc||0)-dt;if(a.zp){const r=a.zp,V=12*Math.min(1,a.zt*2.6),q=.75/r.l;a.zs+=a.zd*V*dt/r.l;const k=clamp(a.zs,0,1);rop(r,k,p2);const ex=p2[0]-a.p.x,ey=p2[1]-2.05-a.p.y,ez=p2[2]-a.p.z,fin=a.zd>0?a.zs>1-q:a.zs<q;a.zt+=dt;if(fin||a.jm||F_.I.jump&&a.zt>.5||Math.hypot(ex,ey,ez)>2.4){a.zp=null;a.zc=1.4;if(!a.jm)a.v.y=fin?1:6.2;if(fin){a.v.x*=.3;a.v.z*=.3}}else{const sx=(r.p[1][0]-r.p[0][0])/r.l*a.zd,sz=(r.p[1][2]-r.p[0][2])/r.l*a.zd;a.v.set(sx*V+ex*8,ey*9+20*dt,sz*V+ez*8);a.gr=false;a.sup=null;a.sl=0;a.cr=false;a.glide=false;if((r.t-=dt)<=0){r.t=.16;F_.Au.n(.05,2400,1700,.16,'bandpass',3)}}}
  else if(a.zc<=0&&!a.jm&&!a.bt)for(const r of RP)for(const i of[0,1]){const e=r.e[i];if(Math.hypot(a.p.x-e.X,a.p.z-e.Z)<.7&&Math.abs(a.p.y-(r.p[i][1]-3.7))<.7&&r.e[1-i].q.k<.4&&!a.zp){a.zp=r;a.zs=i;a.zd=i?-1:1;a.zt=.01;a.yaw=Math.atan2(-(r.p[1-i][0]-r.p[i][0]),-(r.p[1-i][2]-r.p[i][2]));a.p.y+=.3;F_.Au.jet(true);F_.say('🪢 ¡AL ABORDAJE!',1);F_.tip('Salta para soltarte',1.2)}}
  // viento: empuja en el aire
  if(DY.vi>.2&&!a.gr&&!a.zp&&!roof){a.p.x+=DY.vi*1.3*dt;a.p.z+=DY.vi*.8*dt}
  // agua y lancha
  if(a.bt){if(suelo(a.p.x,a.p.z,a.p.y+.4)>SEA-.4&&a.p.y>w-.2){a.bt=0}else if(a.jm!=1&&a.p.y<=w+.34&&a.v.y<=.5){a.p.y=w+.3;a.v.y=0;a.gr=true;a.sup=null;a.cr=false}else if(a.p.y>w+4){a.bt=0}}
  const ag=!a.bt&&!a.mant&&enAgua(a);let k='',h='';
  if(ag){if(dro==0){F_.Au.n(.3,900,200,.5,'lowpass',.8);for(let i=0;i<18;i++)F_.puff(a.p.x,w+.1,a.p.z,F_.rn(-1.6,1.6),F_.rn(2,6),F_.rn(-1.6,1.6),.7,.4,[.6,.72,.78],10,.6,1.6);F_.say('🌊 ¡AL AGUA!',1.2)}dro+=dt;a.v.x*=1-Math.min(1,dt*1.2);const r=Math.ceil(10-dro);vel.style.opacity=clamp(dro/10,.15,1);if(dro>=10){dro=0;a.inv=0;F_.say('AHOGADO',1.4);F_.hurt(a,999,a,false)}else{const den=F.some(q=>{const[x,z]=lc(q,a.p.x,a.p.z);return Math.abs(z)<L2&&Math.abs(x)<q.u(z)-.2});k=den?'subir':'barco';h=(den?'🪜 SALIR A CUBIERTA':'🚤 MI BARCO')+'<small>te ahogas en '+r+' s</small>'}}
  else{dro=Math.max(0,dro-dt*4);vel.style.opacity=0;if(a.bt){prog-=dt;if(prog<=0){prog=.15;DY.cs=costa(a.p.x,a.p.z,3.6)}if(DY.cs){k='subir';h='🪜 SUBIR AL BARCO<small>o salta</small>';if(F_.I.jump&&!a.sj){pul=1}}a.sj=F_.I.jump}
   else{let c=null,d=2;for(const q of CN){const[X,Y]=wc(q.q,q.x,q.z),y=hh(q.q,q.x,q.z)+q.y,e=Math.hypot(a.p.x-X,a.p.z-Y);if(e<d&&Math.abs(a.p.y-y)<1){d=e;c=q}}if(c){if(!enc.has(c.i)){enc.add(c.i);F_.Au.cell();F_.say('💣 ¡CAÑÓN! '+enc.size+'/'+CN.length,1.5);F_.tip('Apunta con la cámara y pulsa el botón. 4 cañonazos hunden un barco',3)}const W=c.q.s>0?0:PI;let e=a.yaw+PI-c.a0-W;e=Math.atan2(Math.sin(e),Math.cos(e));c.ya+=(clamp(e,-.75,.75)-c.ya)*Math.min(1,dt*10);c.pi+=(clamp(a.pitch+.03,-.2,.62)-c.pi)*Math.min(1,dt*10);k='can';h=c.k>0?'⏳ CARGANDO…<small>'+c.k.toFixed(1)+' s</small>':'💣 ¡FUEGO!<small>apunta con la cámara</small>';DY.cc=c}}}
  if(pul){pul=0;if(k=='barco'){a.bt=1;a.p.y=w+.3;a.v.y=0;a.jm=0;dro=0;F_.Au.o(.14,90,240,.5,'sawtooth');F_.Au.cell();F_.ring(a.p.x,w+.2,a.p.z,2.4,.5,CY);F_.say('🚤 ¡TU BARCO!',1.2);F_.tip('Muévete con el joystick y acércate a un barco para subir',2.6)}
   else if(k=='subir'){const p=a.bt?DY.cs:costa(a.p.x,a.p.z,7)||[a.p.x,suelo(a.p.x,a.p.z,9),a.p.z];if(p)trepa(a,p,F_);k=''}
   else if(k=='can'){const c=DY.cc;if(c.k<=0){tiro(c,F_);F_.G.shake=Math.max(F_.G.shake,1.1)}else F_.tip('Cargando la bala…',.7)}}
  pon(k,h||txt)};
 // Los bots no se ahogan: vuelven a cubierta de un salto
 DY.bot=(a,dt,F_)=>{if(a.mant||a.dead>0)return;if(enAgua(a)){a.wt=(a.wt||0)+dt;if(a.wt>1.1){a.wt=0;const p=costa(a.p.x,a.p.z,16);if(p){a.ai.think=0;trepa(a,p,F_)}}}else a.wt=0};
 // Siluetas de los barcos en el radar
 DY.radar=x=>{for(const q of F){x.fillStyle=q.k>.05?'rgba(255,90,50,.35)':'rgba(120,190,225,.26)';x.strokeStyle='rgba(200,235,255,.65)';x.lineWidth=.25;x.beginPath();for(let i=0;i<=48;i++){const s=i<=24?1:-1,z=SG[i<=24?i:48-i],[X,Y]=wc(q,s*q.w(z),z);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath();x.fill();x.stroke()}x.fillStyle='rgba(150,110,70,.55)';x.fillRect(-RA[0],-RA[1],RA[0]*2,RA[1]*2);for(const p of BP){x.strokeStyle='rgba(190,150,100,.8)';x.lineWidth=1.4;x.beginPath();x.moveTo(p.ax,p.az);x.lineTo(p.bx,p.bz);x.stroke()}x.fillStyle='#ffb35a';for(const i of enc){const c=CN[i],[X,Y]=wc(c.q,c.x,c.z);x.beginPath();x.arc(X,Y,.6,0,TAU);x.fill()}};
 DY.dbg={now:()=>NOW,F,CN,RP,BP,BL,SEA,suelo,wc,hh,enc,costa,t0:v=>{if(v!==undefined)t0=v;return t0}};
};
})();
