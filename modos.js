/* SAGAIR · MODOS DE JUEGO (todos los mapas de combate)
   Quien lleva el reloj (el móvil que juega solo o el anfitrión) decide todo y manda el estado a los demás.
   Equipos «absolutos»: 0 sale por +z y 1 por −z; abs(a) traduce, porque cada móvil se ve a sí mismo como equipo 0. */
window.MODOS={L:[
 {i:'⚔️',n:'DUELO',d:'Elimina a los rivales. Gana quien llegue antes a las bajas.'},
 {i:'💣',n:'BOMBA',d:'Un equipo la planta en A o B y el otro la desactiva. Solo una vida por ronda.',t:100},
 {i:'🚩',n:'DOMINIO',d:'Captura las zonas A, B y C y consérvalas: cada una da puntos.',g:90,t:150},
 {i:'👑',n:'REY DE LA COLINA',d:'Una zona que cambia de sitio. Quédate dentro tú solo para sumar.',g:40,t:150},
 {i:'🦙',n:'ROBA LA LLAMA',d:'Coge la llama de oro rival y llévala a tu base. Gana quien robe 3.',g:3,t:180}],
run(K){const{THREE,G,I,OPT,ME,$,NET,EQP,Au,Un,walk,ci,cx,cz,NG,PADS,CARS,supportY,freeCell,pick,ring,burst,puff,light,boomFx,say,tip,feed,cam,cf,scene,hud,sT,sS,LX,MUD}=K,TAU=Math.PI*2,L=MODOS.L;
const FUSE=30,PLANT=3,DEF=5,ZR=[0,1.9,2.6,3,1.9],BLUE=[.15,.6,1],RED=[1,.34,.08],WHT=[.8,.8,.75],GOLD=[1,.72,.16];
const cl=(v,a,b)=>v<a?a:v>b?b:v,nu=(v,a,b)=>typeof v=='number'&&isFinite(v)?cl(v,a,b):0,r2=v=>Math.round(v*100)/100;
const my=()=>EQP.on?ME.at:NET.on&&!NET.host?1:0,abs=a=>a.tm?1-my():my(),id=a=>K.EQN>1?a.slot:abs(a),act=i=>i<0?null:K.EQN>1?K.ACT[i]:K.ACT.find(a=>abs(a)===i),alive=t=>K.ACT.filter(a=>a.dead<=0&&abs(a)===t),side=t=>t?-1:1;
/* ── Sitios: el hueco abierto y alcanzable más cercano al punto pedido ── */
const ST=window.MAPAS&&MAPAS[K.MI]&&MAPAS[K.MI].st||[[0,17.6],[2.4,-14]];let RE=null,FL=null;const SP={};
// Metros andando desde la salida de cada equipo: sirve para que las zonas queden igual de lejos de los dos
function field(x,z){const D=new Float32Array(NG*NG).fill(1e6),s=freeCell(x,z);D[s]=0;let q=[s];while(q.length){const w=[];for(const n of q){const X=n%NG,Y=n/NG|0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const a=X+i,b=Y+j,m=b*NG+a;if((!i&&!j)||a<0||b<0||a>=NG||b>=NG||!walk[m]||(i&&j&&(!walk[Y*NG+a]||!walk[b*NG+X])))continue;const c=D[n]+(i&&j?.707:.5);if(c<D[m]-.01){D[m]=c;w.push(m)}}}q=w}return D}
function spot(x,z,r,bal,wz=1){const k=[x,z,r,bal].join();if(SP[k])return SP[k];if(K.MI==12&&!x&&!z)return SP[k]=[0,0,0];if(!RE){FL=ST.map(q=>field(q[0],q[1]));RE=FL[0].map(v=>v<1e5?1:0)}
 let b=null,bs=-1e9;for(let n=0;n<NG*NG;n+=1){if(!RE[n])continue;const X=cx(n),Z=cz(n),d=Math.hypot(X-x,(Z-z)*wz);if(d>13||-d*.5<bs-9)continue;let f=0,c=0;for(let a=0;a<24;a++){const q=r*(a%3+1)/3,t=a*TAU/8+a%3*.4;c++;if(RE[ci(X+Math.cos(t)*q,Z+Math.sin(t)*q)])f++}
  let s=f/c*16-d*.6-(bal===undefined?0:Math.abs(FL[1][n]-FL[0][n]-bal)*.45);for(const p of PADS)if(Math.hypot(p.x-X,p.z-Z)<r+1)s-=6;for(const q of CARS)if(Math.hypot(q.x-X,q.z-Z)<r+1.6)s-=5;for(const m of MUD)if(Math.hypot(m[0]-X,m[1]-Z)<m[2])s-=1.5;if(s>bs){bs=s;b=[X,Z]}}
 b=b||[x,z];return SP[k]=[b[0],b[1],K.MI==12?0:supportY(b[0],b[1],1.2).y]}
const X1=K.MI==11?20:K.MI==12?13:Math.min(11,LX-3.5);
const SZ=K.MI==11?[15,18]:K.MI==12?[16,20]:[7,11],sites=t=>[spot(-X1,side(t)*SZ[0],1.9,side(t)*SZ[1]),spot(X1,side(t)*SZ[0],1.9,side(t)*SZ[1])],zones=()=>[spot(-X1,3,2.6,3),spot(0,0,2.6,0),spot(X1,-3,2.6,-3)],hills=()=>[spot(0,0,3,0),spot(-X1+1,5,3,4),spot(X1-1,-5,3,-4),spot(X1-1,5,3,4),spot(-X1+1,-5,3,-4)];
// Bases de «Roba la llama» de cada mapa: medidas con partidas de bots para que ninguna tenga ventaja
const BSS=[[0,13,2,-12],[6,12,-6,-14],[8,9,-12,-7],0,[5,10,-6,-10],[-2,10,2,-8],0,[-1,9,1,-9],[2,13,-2,-13],0,0,[0,21,0,-20],[-13,13,13,-13]],bases=()=>{const b=window.BT||BSS[K.MI],B=[spot(b[0],b[1],1.9),spot(b[2],b[3],1.9)];return M.sw()?[B[1],B[0]]:B};
const snap=p=>{const c=freeCell(cl(p.x,-LX,LX),cl(p.z,-Math.max(19,LX),Math.max(19,LX)));return c<0?[p.x,p.z]:[cx(c),cz(c)]};
/* ── Estado ── */
let S=null,pv=null,Z=[],acc=0,bT=0,spec=null;
const M={m:0,nx:0,
 list:L,name:()=>L[M.m].n,goalN:()=>L[M.m].g,WN:()=>M.m==1?3:2,time:d=>L[M.m].t||d,
 begin(){hud.classList.toggle('mdm',(OPT.gm|0)>0||M.nx>0);M.m=(EQP.on&&!EQP.host)||(NET.on&&!NET.host)?M.nx:cl(OPT.gm|0,0,4)},
 att:()=>(G.round+1)%2,
 round(){spec=null;hide();if(!M.m){S=null;return}const m=M.m;S={ph:0,t:m==3?25:0,car:-1,b:[0,0],pr:0,sc:[0,0],z:[0,0,0],ow:[-1,-1,-1],h:0,f:[0,1].map(()=>({s:0,c:-1,x:0,z:0,t:0})),why:0,k:0,who:-1};
  Z=m==1?sites(1-M.att()):m==2?zones():m==3?hills():bases();
  if(m==1){const A=K.ACT.filter(a=>abs(a)===M.att()).sort((p,q)=>(q===ME||q.hum?1:0)-(p===ME||p.hum?1:0));S.car=id(A[0]);S.k=G.round*7%2}
  pv=null;acc=0;
  const at=my()===M.att();tip(m==1?at?(S.car===id(ME)?'💣 LLEVAS LA BOMBA: quédate en el círculo A o B para plantarla':'💣 ATACAS: protege a quien lleva la bomba'):'🛡️ DEFIENDES: que no planten en A ni en B. Si la plantan, ¡desactívala!':m==2?'🚩 Entra en las zonas A, B y C para capturarlas':m==3?'👑 Entra en la corona y no dejes entrar a nadie':'🦙 Roba la llama rival y tráela a tu base',7.5)},
 stop(){M.m=0;S=null;spec=null;hide()},
 resp:()=>M.m!=1,sw:()=>M.m>1&&G.round%2==0, // en la segunda ronda se cambia de lado
 sb:(a,s)=>M.m==4?(s[1]*side(abs(a))*(M.sw()?-1:1)>0?14:0):0,
 slow:a=>S&&M.m==4&&S.f.some(f=>f.s==1&&f.c===id(a))?.88:1,
 eye(){if(M.m!=1||ME.dead<2.2||G.state=='over')return null;if(!spec||spec.dead>0)spec=K.ACT.find(a=>!a.tm&&a!==ME&&a.dead<=0)||null;return spec},
 win(t,why){if(G.state!='play')return;S.why=why;const k=S.sc.map(Math.floor);if(M.m==1){k[0]=k[1]=0}if(k[t]<=k[1-t])k[t]=k[1-t]+1;G.k=my()?[k[1],k[0]]:k;send();K.endRound()},
 timeUp(){if(M.m==1){if(S.ph)boomB();else M.win(1-M.att(),3);return}const[a,b]=S.sc;if(a!=b)M.win(a>b?0:1,0);else{G.sudden=true;NET.on?NET.send({t:'u'}):0;EQP.on&&EQP.ev({k:'u'});say('MUERTE SÚBITA',2)}},
 tick(dt){if(!S)return;if(G.state=='play'&&K.lead()){sim(dt);acc+=dt;if(acc>.14){acc=0;send()}}events();view(dt)},
 load(s){if(!S||!s||s.m!==M.m||s.n!==G.round||!Array.isArray(s.b)||!Array.isArray(s.z)||!Array.isArray(s.f)||!Array.isArray(s.o)||!Array.isArray(s.sc))return;Object.assign(S,{ph:nu(s.ph,0,2)|0,t:nu(s.t,0,999),car:nu(s.c,-1,7)|0,b:[nu(s.b[0],-40,40),nu(s.b[1],-40,40)],pr:nu(s.pr,0,1),who:nu(s.w,-1,9)|0,why:nu(s.y,0,9)|0,h:nu(s.h,0,4)|0,sc:[nu(s.sc[0],0,99),nu(s.sc[1],0,99)],z:[0,1,2].map(i=>nu(s.z[i],-1,1)),ow:[0,1,2].map(i=>nu(s.o[i],-1,1)|0),f:[0,1].map(i=>{const q=Array.isArray(s.f[i])?s.f[i]:[];return{s:nu(q[0],0,2)|0,c:nu(q[1],-1,7)|0,x:nu(q[2],-40,40),z:nu(q[3],-40,40),t:nu(q[4],0,99)}})});if(M.m!=1&&G.state=='play')score()},
 goal,radar,hudT:()=>M.m==1&&G.state=='play'?[alive(my()).length,alive(1-my()).length]:null,
 get S(){return S},get Z(){return Z},abs,id};
const score=()=>{const k=S.sc.map(v=>Math.floor(v+1e-6));G.k=my()?[k[1],k[0]]:k};
function send(){const s={m:M.m,n:G.round,ph:S.ph,t:r2(S.t),c:S.car,b:S.b.map(r2),pr:r2(S.pr),w:S.who,y:S.why,h:S.h,sc:S.sc.map(r2),z:S.z.map(r2),o:S.ow,f:S.f.map(f=>[f.s,f.c,r2(f.x),r2(f.z),r2(f.t)])};const o={t:'M',s};if(NET.on&&NET.host)NET.send(o);if(EQP.on&&EQP.host)EQP.all(o)}
const near=(a,p,r)=>a.dead<=0&&Math.hypot(a.p.x-p[0],a.p.z-p[1])<r&&a.p.y<(p[2]||0)+2.3;
function boomB(){const[x,z]=S.b;S.ph=2;for(const a of K.ACT)if(!a.rem&&a.dead<=0&&Math.hypot(a.p.x-x,a.p.z-z)<7){const by=K.ACT.find(q=>abs(q)===M.att()&&q.tm!==a.tm);if(by){a.inv=0;K.hurt(a,300,by,false)}}M.win(M.att(),1)}
function sim(dt){const m=M.m;
 if(m==1){const A=M.att(),D=1-A,aA=alive(A),aD=alive(D);S.who=-1;
  if(!S.ph){const c=act(S.car);if(S.car>=0&&(!c||c.dead>0)){S.b=snap(c?c.p:{x:S.b[0],z:S.b[1]});S.car=-1;S.pr=0}
   if(S.car<0){const g=aA.find(a=>near(a,S.b,1.3));if(g)S.car=id(g)}
   else{S.b=[c.p.x,c.p.z];const k=Z.findIndex(z=>near(c,z,ZR[1]));if(k>=0){S.who=S.car;S.pr+=dt/PLANT;if(S.pr>=1){S.ph=1;S.pr=0;S.b=snap(c.p);S.h=k;S.car=-1;S.who=-1;G.time=FUSE}}else S.pr=Math.max(0,S.pr-dt*1.5)}
   if(!S.ph){if(!aA.length)return M.win(D,4);if(!aD.length)return M.win(A,4)}}
  else{const g=aD.find(a=>near(a,S.b,1.7));if(g){S.who=id(g);S.pr+=dt/DEF;if(S.pr>=1)return M.win(D,2)}else S.pr=Math.max(0,S.pr-dt*.5);if(!aD.length)return M.win(A,4)}return}
 const g=M.goalN();
 if(m==2){Z.forEach((z,i)=>{const n=[0,1].map(t=>alive(t).filter(a=>near(a,z,ZR[2])).length);if((n[0]>0)!=(n[1]>0)){const d=n[0]?1:-1,q=1+.5*(Math.max(n[0],n[1])-1);S.z[i]=cl(S.z[i]+d*dt*.36*Math.min(q,2),-1,1);if(S.z[i]>=1)S.ow[i]=0;else if(S.z[i]<=-1)S.ow[i]=1;else if(S.ow[i]>=0&&(S.ow[i]?S.z[i]>=0:S.z[i]<=0))S.ow[i]=-1}else if(!n[0])S.z[i]=S.ow[i]<0?S.z[i]*(1-dt*.6):S.ow[i]?Math.max(-1,S.z[i]-dt*.3):Math.min(1,S.z[i]+dt*.3);if(S.ow[i]>=0)S.sc[S.ow[i]]+=dt})}
 else if(m==3){S.t-=dt;if(S.t<=0){S.t=25;S.h=(S.h+1)%Z.length}const n=[0,1].map(t=>alive(t).filter(a=>near(a,Z[S.h],ZR[3])).length);S.ow[0]=n[0]&&n[1]?2:n[0]?0:n[1]?1:-1;if(S.ow[0]==0||S.ow[0]==1)S.sc[S.ow[0]]+=dt;if(S.ow[0]==2)S.ow[0]=-1,S.who=9;else S.who=-1}
 else if(m==4){for(const t of[0,1]){const f=S.f[t],o=1-t,h=Z[t];if(f.s==1){const c=act(f.c);if(!c||c.dead>0){const q=snap(c?c.p:{x:f.x,z:f.z});Object.assign(f,{s:2,c:-1,x:q[0],z:q[1],t:14})}else{f.x=c.p.x;f.z=c.p.z;if(near(c,Z[o],ZR[4]+.2)){f.s=0;f.c=-1;S.sc[o]++;S.k=o}}}
   else{const p=f.s?[f.x,f.z]:h,e=alive(o).find(a=>near(a,p,1.35)&&a.inv<=0);if(e&&!S.f.some(q=>q.s==1&&q.c===id(e))){f.s=1;f.c=id(e);continue}if(f.s==2){f.t-=dt;if(f.t<=0||alive(t).some(a=>near(a,p,1.35)))f.s=0}}}}
 score();for(const t of[0,1])if(S.sc[t]>=g||(G.sudden&&S.sc[t]>S.sc[1-t]))return M.win(t,0)}
/* ── Avisos: se sacan comparando con el instante anterior, igual en todos los móviles ── */
const T2=(a,b,t)=>t===my()?a:b;
function events(){const c={ph:S.ph,car:S.car,why:S.why,h:S.h,ow:S.ow.join(),o:S.ow.slice(),f:S.f.map(f=>f.s),sc:S.sc.slice()};const p=pv;pv=c;if(!p)return;const m=M.m;
 if(m==1){const at=my()===M.att();if(c.ph==1&&!p.ph){say('¡BOMBA PLANTADA!',2);tip(at?'💣 Protégela hasta que explote':'✂️ Quédate junto a la bomba para desactivarla',6);Au.beep(1);bT=0}
  if(c.car!==p.car&&!c.ph){if(c.car<0){if(at)feed('💣 La bomba ha caído')}else if(at&&p.car<0){const a=act(c.car);if(a===ME){tip('💣 LLEVAS LA BOMBA: plántala en A o en B',5);Au.cell()}else if(a)feed('💣 La lleva '+a.nm)}}
  if(c.why&&!p.why){const w={1:'💥 La bomba ha explotado',2:'✂️ ¡Bomba desactivada!',3:'⏱️ Se acabó el tiempo sin plantar',4:'Equipo eliminado'}[c.why];if(w)tip(w,3.6);if(c.why==1){const[x,z]=S.b;for(let i=0;i<4;i++)boomFx(x+Math.cos(i*1.6)*i*.8,0,z+Math.sin(i*1.6)*i*.8);for(let i=0;i<5;i++)ring(x,.2+i*.4,z,6+i*2.2,.7+i*.16,[1,.55,.15]);light(x,2,z,[1,.6,.2],14)}else if(c.why==2){Au.kill(true);burst(S.b[0],.5,S.b[1],30,BLUE,4,.8,.06,2)}}}
 if(m==2&&c.ow!==p.ow)for(let i=0;i<3;i++)if(c.o[i]!==p.o[i]){if(c.o[i]>=0){const mine=c.o[i]===my();say(T2('ZONA ','PERDÉIS LA ',c.o[i])+'ABC'[i]+(mine?' CAPTURADA':''),1.3);mine?Au.cell():Au.beep();const z=Z[i],q=mine?BLUE:RED;for(let k=0;k<3;k++)ring(z[0],z[2]+.1+k*.5,z[1],3.4+k,.6+k*.15,q);burst(z[0],z[2]+.6,z[1],26,q,4,.8,.07,2)}}
 if(m==3&&c.h!==p.h){say('👑 LA CORONA SE MUEVE',1.6);Au.beep(1)}
 if(m==4)for(const t of[0,1]){if(c.f[t]!==p.f[t]){const mine=t===my();if(c.f[t]==1){const a=act(S.f[t].c);say(mine?'¡OS ROBAN LA LLAMA!':a===ME?'¡LA TIENES! A CASA':'¡TENEMOS SU LLAMA!',1.6);mine?Au.beep(1):Au.cell()}else if(c.f[t]==2)feed(mine?'🦙 Vuestra llama está en el suelo: tócala':'🦙 La llama rival ha caído');else if(p.f[t]&&c.sc[1-t]===p.sc[1-t])feed(mine?'🦙 Vuestra llama ha vuelto a casa':'🦙 La llama rival ha vuelto')}
  if(c.sc[t]>p.sc[t]){say(t===my()?'¡LLAMA ROBADA! +1':'PUNTO RIVAL',1.8);if(t===my())Au.kill(true);const b=Z[t];for(let i=0;i<3;i++)burst(b[0],b[2]+1,b[1],24,GOLD,5,1.1,.08,3)}}}
/* ── Inteligencia de los bots: adónde ir. [x, z, imprescindible] ── */
const rnd=(p,r)=>pick(8,p[0],p[1],r,()=>Math.random())||[p[0],p[1]],dd=(a,p)=>Math.hypot(a.p.x-p[0],a.p.z-p[1]);
const first=(t,p)=>alive(t).filter(a=>!a.rem&&a!==ME).sort((a,b)=>dd(a,p)-dd(b,p))[0];
function goal(a){if(!S||G.state!='play')return null;const m=M.m,t=abs(a),i=K.EQN>1?a.slot>>1:0;
 if(m==1){const A=M.att();if(S.ph)return t===A?rnd(S.b,5).concat(false):first(t,S.b)===a?[S.b[0],S.b[1],true]:rnd(S.b,4).concat(false);
  if(t===A){const c=act(S.car);let k=S.k;if(c&&(c===ME||c.rem))k=dd(c,Z[0])<dd(c,Z[1])?0:1;if(c===a)return[Z[k][0],Z[k][1],dd(a,Z[k])<7];if(S.car<0&&first(t,S.b)===a)return[S.b[0],S.b[1],true];return rnd(Z[k],5).concat(false)}
  const k=(i+(K.EQN<3?G.tt/14|0:0))%2;return S.pr>.05&&S.who>=0?rnd(S.b,3).concat(false):rnd(Z[k],5).concat(false)}
 if(m==2){let b=null,bs=-1e9;Z.forEach((z,k)=>{const o=S.ow[k];const cr=alive(t).filter(q=>q!==a&&dd(q,z)<4).length,s=(o===t?(S.z[k]*(t?-1:1)<.95?1:-7):4)-dd(a,z)*.22-cr*3.2+((i+k)%3?0:1.5);if(s>bs){bs=s;b=z}});return rnd(b,1.8).concat(false)}
 if(m==3)return rnd(Z[S.h],i%4==3?6:2.1).concat(false);
 const en=S.f[1-t],ow=S.f[t];if(en.s==1&&en.c===id(a))return[Z[t][0],Z[t][1],true];if(ow.s==2&&first(t,[ow.x,ow.z])===a)return[ow.x,ow.z,true];const hunt=ow.s==1&&(i%2==0||en.s==1||K.EQN==1);if(hunt){const c=act(ow.c);if(c)return rnd([(c.p.x*2+Z[1-t][0])/3,(c.p.z*2+Z[1-t][1])/3],2).concat(false)}
 if(K.EQN>1&&i%2==1&&en.s!=1)return rnd(Z[t],6).concat(false);if(en.s==1){const c=act(en.c);return c?rnd([c.p.x,c.p.z],3).concat(false):null}const p=en.s?[en.x,en.z]:Z[1-t];return[p[0],p[1],dd(a,p)<6]}
/* ── Lo que se ve ── */
const GR=new THREE.Group;scene.add(GR);const lam=(c,e=0)=>new THREE.MeshStandardMaterial({color:new THREE.Color(...c),roughness:.4,metalness:.2,emissive:new THREE.Color(...c),emissiveIntensity:e});
const vs='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const zm=[0,1,2].map(()=>{const u={c:{value:new THREE.Color(1,1,1)},t:{value:0},p:{value:0}},g=new THREE.Group,A=(ge,fs)=>{const q=new THREE.Mesh(ge,new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'uniform vec3 c;uniform float t,p;varying vec2 vU;'+fs,transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));q.frustumCulled=false;q.renderOrder=3;g.add(q);return q};
 const d=A(new THREE.PlaneGeometry(2,2),'void main(){vec2 q=vU*2.-1.;float r=length(q),a=atan(q.x,q.y)/6.2832+.5;if(r>1.)discard;float e=smoothstep(.90,.93,r),b=smoothstep(.78,.80,r)*(1.-smoothstep(.86,.88,r))*step(a,p),s=.5+.5*sin(r*26.-t*3.);gl_FragColor=vec4(c*(e*1.1+b*1.3+.16+s*.07),1.);}');d.rotation.x=-Math.PI/2;
 const w=A(new THREE.CylinderGeometry(1,1,1,40,1,true),'void main(){float s=.75+.25*sin(vU.x*75.4+t*2.);gl_FragColor=vec4(c*pow(1.-vU.y,2.2)*.55*s,1.);}');w.position.y=.5;g.u=u;g.w=w;GR.add(g);return g});
const box=(g,w,h,d,x,y,z,m,ry=0,rx=0)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.castShadow=true;g.add(q);return q};
const bomb=new THREE.Group;{const dk=lam([.05,.05,.06]),rd=lam([.55,.05,.03]),yl=lam([.7,.42,.03]);box(bomb,.46,.12,.34,0,.06,0,dk);for(let i=0;i<3;i++){const q=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.42,12),rd);q.rotation.z=Math.PI/2;q.position.set(0,.18,(i-1)*.12);q.castShadow=true;bomb.add(q)}box(bomb,.05,.16,.38,-.13,.18,0,yl);box(bomb,.05,.16,.38,.13,.18,0,yl);box(bomb,.2,.06,.16,0,.28,0,dk);bomb.l=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),new THREE.MeshBasicMaterial({color:0xff2a10}));bomb.l.position.set(0,.34,0);bomb.add(bomb.l);GR.add(bomb)}
const lla=[0,1].map(()=>{const g=new THREE.Group,o=new THREE.Group,m=new THREE.MeshStandardMaterial({color:new THREE.Color(.75,.42,.07),roughness:.25,metalness:.75,emissive:new THREE.Color(.5,.24,.02),emissiveIntensity:.35}),k=lam([.03,.02,.02]);for(const[x,z]of[[-.09,-.16],[.09,-.16],[-.09,.16],[.09,.16]])box(o,.08,.26,.08,x,.13,z,m);box(o,.28,.24,.46,0,.36,0,m);box(o,.13,.42,.13,0,.62,-.2,m,0,-.12);box(o,.17,.16,.26,0,.86,-.27,m);box(o,.05,.13,.04,-.06,.99,-.2,m);box(o,.05,.13,.04,.06,.99,-.2,m);box(o,.02,.03,.03,-.09,.88,-.33,k);box(o,.02,.03,.03,.09,.88,-.33,k);g.bl=lam([.1,.5,1],.5);box(o,.30,.06,.30,0,.49,.02,g.bl);box(o,.1,.1,.1,0,.44,.26,m);g.add(o);g.o=o;GR.add(g);return g});
const ped=[0,1].map(()=>{const g=new THREE.Group,q=new THREE.Mesh(new THREE.CylinderGeometry(.42,.55,.35,20),lam([.12,.12,.14]));q.position.y=.17;q.castShadow=q.receiveShadow=true;g.add(q);const r=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.05,20),g.c=lam([1,1,1],.8));r.position.y=.36;g.add(r);GR.add(g);return g});
/* Marcadores sobre la pantalla */
const st=document.createElement('style');st.textContent='#hud.mdm #msg{font-size:calc(32px*var(--s));top:27%}.obm{position:absolute;left:0;top:0;width:calc(34px*var(--s));height:calc(34px*var(--s));border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:calc(16px*var(--s));color:#fff;pointer-events:none;opacity:0;background:conic-gradient(var(--q) var(--p),rgba(255,255,255,.22) 0);will-change:transform}.obm>span{width:82%;height:82%;border-radius:50%;display:grid;place-items:center;background:rgba(16,11,10,.82)}.obm>small{position:absolute;top:100%;font-size:calc(10px*var(--s));text-shadow:0 1px 3px #000;white-space:nowrap}#mdp{position:absolute;left:50%;bottom:calc(var(--b) + 128px*var(--s));transform:translateX(-50%);width:calc(210px*var(--s));text-align:center;font-weight:900;font-size:calc(14px*var(--s));text-shadow:0 1px 5px #000;opacity:0;pointer-events:none}#mdp i{display:block;height:calc(9px*var(--s));border-radius:9px;background:rgba(16,11,10,.7);border:1px solid rgba(255,255,255,.5);overflow:hidden;margin-top:4px}#mdp u{display:block;height:100%;width:0;background:var(--cy)}#mds{position:absolute;left:50%;top:calc(var(--t) + 66px*var(--s));transform:translateX(-50%);font-weight:800;font-size:calc(12px*var(--s));padding:calc(3px*var(--s)) calc(11px*var(--s));border-radius:9px;background:rgba(22,15,12,.55);white-space:nowrap;opacity:0;pointer-events:none}';document.head.appendChild(st);
const mk=[0,1,2,3,4].map(()=>{const e=document.createElement('div');e.className='obm';e.innerHTML='<span></span><small></small>';hud.insertBefore(e,hud.firstChild);return e}),P=document.createElement('div'),Q=document.createElement('div');P.id='mdp';P.innerHTML='<span></span><i><u></u></i>';Q.id='mds';hud.append(P,Q);
const v=new THREE.Vector3,hx=c=>'rgb('+c.map(q=>Math.round(Math.pow(cl(q,0,1),.45)*255)).join()+')',set=(e,k,x)=>{if(e['_'+k]!==x){e['_'+k]=x;return true}};
function mark(n,x,y,z,ic,col,p){const e=mk[n],W=K.W,H=K.H,o=cam.position,sz=22*Math.min(W/844,H/390);v.set(x,y,z);const f=(x-o.x)*cf.x+(y-o.y)*cf.y+(z-o.z)*cf.z;v.project(cam);let sx=v.x,sy=-v.y;if(f<.2){sx=-sx;sy=1.6;if(Math.abs(sx)<.4)sx=sx<0?-1.2:1.2}
 let X=(sx*.5+.5)*W,Y=(sy*.5+.5)*H;X=cl(X,W*.17,W*.71);Y=cl(Y,H*.27,H*.56);e.style.transform='translate('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px) translate(-50%,-50%)';if(set(e,'i',ic))e.firstChild.textContent=ic;if(set(e,'c',col.join()))e.style.setProperty('--q',hx(col));const q=Math.round(cl(p,0,1)*50)*2+'%';if(set(e,'p',q))e.style.setProperty('--p',q);const d=Math.round(Math.hypot(x-ME.p.x,z-ME.p.z))+' m';if(set(e,'d',d))e.lastChild.textContent=d;if(set(e,'o',1))e.style.opacity=.92}
function hide(){GR.visible=false;for(const e of mk)if(set(e,'o',0))e.style.opacity=0;if(set(P,'o',0))P.style.opacity=0;if(set(Q,'o',0))Q.style.opacity=0}
const tc=t=>t<0||t>1?WHT:t===my()?BLUE:RED;
function bar(tx,p,col){const on=!!tx;if(set(P,'o',on))P.style.opacity=on?1:0;if(!on)return;if(set(P,'t',tx))P.firstChild.textContent=tx;P.lastChild.firstChild.style.width=(p*100).toFixed(0)+'%';if(set(P,'c',col.join()))P.lastChild.firstChild.style.background=hx(col)}
function stat(tx){if(set(Q,'t',tx))Q.textContent=tx;if(set(Q,'o',1))Q.style.opacity=1}
const carry=(g,a,h)=>{g.position.set(a.p.x+Math.sin(a.yaw)*.30,a.p.y+h*a.h/1.5,a.p.z+Math.cos(a.yaw)*.30);g.rotation.set(0,a.yaw,0)};
function view(dt){const m=M.m,t=Un.time.value,hz=G.state=='over';GR.visible=!hz;if(hz){hide();return}const us=new Set;let n=0;
 const mkr=(...a)=>{if(n<5){us.add(n);mark(n++,...a)}},zone=(k,z,r,col,p)=>{const g=zm[k];g.visible=true;g.position.set(z[0],z[2]+.05,z[1]);g.scale.set(r,1,r);g.w.scale.y=m==3?4:2.4;g.w.position.y=g.w.scale.y/2;g.u.c.value.setRGB(col[0]*.8,col[1]*.8,col[2]*.8);g.u.t.value=t;g.u.p.value=p};
 for(const g of zm)g.visible=false;bomb.visible=lla[0].visible=lla[1].visible=ped[0].visible=ped[1].visible=false;
 if(m==1){const at=my()===M.att(),c=act(S.car);if(!S.ph)Z.forEach((z,i)=>{zone(i,z,ZR[1],at?BLUE:RED,S.who>=0&&near(c||ME,z,ZR[1])?S.pr:0);mkr(z[0],z[2]+1.9,z[1],'AB'[i],at?BLUE:RED,1)});
  if(S.ph<2&&S.why!=2){bomb.visible=true;if(S.car>=0&&c)carry(bomb,c,.62),bomb.rotation.x=0;else{bomb.position.set(S.b[0],supportY(S.b[0],S.b[1],1.2).y+.01,S.b[1]);bomb.rotation.set(0,.5,0)}}
  if(!S.ph&&at&&c!==ME)mkr(S.b[0],1.9,S.b[1],'💣',GOLD,1);
  if(S.ph==1&&!S.why){mkr(S.b[0],1.3,S.b[1],'💣',at?BLUE:RED,G.time/FUSE);bT-=dt;const on=bT<.09;bomb.l.scale.setScalar(on?2.2:1);bomb.l.material.color.setRGB(on?1:.3,on?.2:.03,.02);if(bT<=0&&G.state=='play'){bT=cl(G.time/FUSE*1.1,.13,1);const d=Math.hypot(S.b[0]-ME.p.x,S.b[1]-ME.p.z);Au.o(.16/(1+d*.07),1500,1450,.07,'square');light(S.b[0],.6,S.b[1],[1,.1,.05],1.6);ring(S.b[0],.08,S.b[1],1.7,.3,[1,.2,.06])}}
  const w=act(S.who),sp=M.eye();bar(w&&(w===ME||(!w.tm&&S.pr>.02))&&G.state=='play'?(w===ME?'':w.nm+': ')+(S.ph?'✂️ DESACTIVANDO…':'💣 PLANTANDO…'):S.ph&&w?'¡LA ESTÁN DESACTIVANDO!':'',S.pr,S.ph&&w&&w.tm?RED:BLUE);
  stat(sp?'👁️ ELIMINADO · VES A '+sp.nm:S.ph?at?'💣 PLANTADA: PROTÉGELA':'💣 PLANTADA: ¡DESACTÍVALA!':at?c===ME?'💣 TIENES LA BOMBA · PLANTA EN A O B':'⚔️ ATACAS':'🛡️ DEFIENDES A Y B')}
 else if(m==2){Z.forEach((z,i)=>{const o=S.ow[i],q=S.z[i],w=Math.abs(q)<.02?-1:q>0?0:1;zone(i,z,ZR[2],o<0?Math.abs(q)>.05?tc(w).map((c,k)=>(c+WHT[k])/2):WHT:tc(o),Math.abs(q));mkr(z[0],z[2]+2.2,z[1],'ABC'[i],tc(o<0?w:o),o<0?Math.abs(q):Math.abs(q))});
  const k=Z.findIndex(z=>near(ME,z,ZR[2]));let tx='',p=0;if(k>=0&&G.state=='play'){const s=S.z[k]*(my()?-1:1),en=alive(1-my()).some(a=>near(a,Z[k],ZR[2]));p=Math.max(0,s);tx=en?'¡ZONA DISPUTADA!':S.ow[k]===my()&&s>=.99?'':'🚩 CAPTURANDO '+'ABC'[k]+'…'}bar(tx,p,BLUE);
  const mn=S.ow.filter(o=>o===my()).length,th=S.ow.filter(o=>o===1-my()).length;stat('ZONAS  '+mn+' · '+th+'   (cada una da 1 punto por segundo)')}
 else if(m==3){const z=Z[S.h],o=S.ow[0],col=S.who==9?GOLD:tc(o);zone(0,z,ZR[3],col,S.t/25);mkr(z[0],z[2]+2.6,z[1],'👑',col,S.t/25);bar('',0,BLUE);const nx=Z[(S.h+1)%Z.length];if(S.t<6)mkr(nx[0],nx[2]+2,nx[1],'➜',WHT,1-S.t/6);stat(S.who==9?'👑 ¡DISPUTADA! Nadie suma':o<0?'👑 LIBRE: ¡ENTRA!':o===my()?'👑 SUMANDO…':'👑 SUMA EL RIVAL: ¡ÉCHALO!')}
 else if(m==4){for(const k of[0,1]){const f=S.f[k],h=Z[k],g=lla[k],col=tc(k);zone(k,h,ZR[4],col,1);ped[k].visible=true;ped[k].position.set(h[0],h[2],h[1]);ped[k].c.color.setRGB(...col);ped[k].c.emissive.setRGB(...col);g.bl.color.setRGB(...col);g.bl.emissive.setRGB(...col);g.visible=true;const c=f.s==1&&act(f.c);g.o.position.y=0;if(c){carry(g,c,.78);g.scale.setScalar(.6)}else{g.scale.setScalar(1);g.rotation.set(0,t*1.2,0);f.s==2?g.position.set(f.x,supportY(f.x,f.z,1.2).y+.12+Math.sin(t*3)*.06,f.z):g.position.set(h[0],h[2]+.42+Math.sin(t*2)*.04,h[1])}
   if(f.s==1||f.s==2||k!==my()){const p=g.position;if(c!==ME)mkr(p.x,p.y+1.5,p.z,'🦙',col,f.s==2?f.t/14:1)}}
  const me=S.f[1-my()],cm=me.s==1&&act(me.c)===ME,b=Z[my()];if(me.s==1)mkr(b[0],b[2]+2,b[1],'🏠',BLUE,1);bar('',0,BLUE);stat(cm?'🦙 ¡LLÉVALA A TU BASE!':S.f[my()].s==1?'🚨 ¡RECUPERA VUESTRA LLAMA!':me.s==1?'🛡️ PROTEGE A QUIEN LLEVA LA LLAMA':'🦙 ROBA LA LLAMA NARANJA')}
 for(let i=0;i<5;i++)if(!us.has(i)&&set(mk[i],'o',0))mk[i].style.opacity=0}
function radar(x){if(!S)return;const m=M.m,at=my()===M.att(),d=(px,pz,r,c,tx)=>{x.fillStyle=c;x.beginPath();x.arc(px,pz,r,0,TAU);x.fill();if(tx){x.save();x.translate(px,pz);x.rotate(-ME.yaw);x.fillStyle='#fff';x.font='900 3px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(tx,0,.15);x.restore()}},h=(c,a)=>hx(c).replace('rgb','rgba').replace(')',','+a+')');
 if(m==1){if(!S.ph)Z.forEach((z,i)=>d(z[0],z[1],1.9,h(at?BLUE:RED,.6),'AB'[i]));if(S.ph==1||(at&&S.car<0))d(S.b[0],S.b[1],1.2,'#ffd23a')}
 else if(m==2)Z.forEach((z,i)=>d(z[0],z[1],2.6,h(tc(S.ow[i]),.6),'ABC'[i]));else if(m==3)d(Z[S.h][0],Z[S.h][1],3,h(tc(S.ow[0]),.65));
 else for(const k of[0,1]){d(Z[k][0],Z[k][1],1.9,h(tc(k),.5));const f=S.f[k];if(f.s)d(f.x,f.z,1.1,'#ffd23a')}}
hide();return M}};
