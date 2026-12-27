/* SAGAIR · SONIDO: música propia por mapa, voces de los personajes y efectos grabados.
   Se apoya en Au (index.html): si un archivo no ha llegado todavía, suena la versión sintetizada de siempre. */
(function(){'use strict';
window.SONIDO=K=>{const{Au,OPT,G,MI,ME}=K,V=1,PACK='son/pack.bin?v=2',TR={menu:36.9231,lucha:35.2941,asalto:37.5,zombi:41.7391,gol:38.4,plaza:38.4},PAD=.25,
  FILES=[PACK,...Object.keys(TR).map(n=>'son/m-'+n+'.mp3?v='+V)],MAPM=['asalto','lucha','asalto','plaza','asalto','lucha','zombi','gol','lucha','gol','lucha','asalto','zombi'],SUELO=[0,0,1,1,2,2,0,0,1,2,1,0,1][MI]||0;
 let idx=null,dat=null,mg=null,vg=null,cur=null,want='',busy=false,vT=0,vN=0,gT=2,last=-1,hid=false;const B=new Map,raw=new Map;
 const get=u=>fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}),dec=b=>new Promise((ok,no)=>{const p=Au.c.decodeAudioData(b,ok,no);p&&p.catch&&p.catch(no)}),rn=n=>Math.random()*n|0;
 const pk=get(PACK).then(b=>{const n=new DataView(b).getUint32(0,true);idx=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));dat=b.slice(4+n)}).catch(()=>{});
 // Efectos: se decodifican todos al tocar la pantalla; las voces, solo la que hace falta
 function buf(n){const o=B.get(n);if(o)return o.b;if(!idx||!idx[n]||!Au.c)return null;const q={b:null,w:[]};B.set(n,q);const[a,l]=idx[n];dec(dat.slice(a,a+l)).then(b=>{q.b=b;q.w.forEach(f=>f(b));q.w=null}).catch(()=>{});return null}
 const want_=(n,f)=>{const b=buf(n);if(b)f(b);else{const q=B.get(n);q&&q.w&&q.w.push(f)}};
 // Tope de sonidos a la vez y separación mínima entre dos iguales: si no, en un 4 contra 4 se amontonan y suena a ruido
 let vivos=0,ruido=0;const ult={},SEP={g:.05,s:.09,z:.12,r:.07,ex:.12,h:.05,j:.1,w:.1,l:.1};
 function play(n,v=1,pan=0,rate=1,out,mio){const b=buf(n);if(!b)return false;const c=Au.c,t=c.currentTime,k=n[0]=='e'?'ex':n[0];if(!out&&!mio){const sp=SEP[k];if(sp&&t-(ult[k]||-9)<sp)return true;if(vivos>13||v<.02)return true;ult[k]=t}
  const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);if(out)g.connect(out);else Au.out(g,pan);vivos++;s.onended=()=>{vivos--;s.disconnect();g.disconnect()};s.start();return true}
 Au.viv=()=>vivos;
 function ready(){const c=Au.c;if(!c||mg)return;mg=c.createGain();mg.gain.value=0;mg.connect(Au.m);vg=c.createGain();vg.connect(Au.m);pk.then(()=>{if(idx)for(const n in idx)if(n[0]!='v'&&(MI==6||n[0]!='z'||n[1]!='o'))buf(n)})}
 // Un efecto pregrabado o, si aún no está, el de antes
 const old={},wrap=(k,f)=>{old[k]=Au[k];Au[k]=function(...a){if(!this.c||!this.on)return;if(!f(...a))old[k].apply(this,a)}},j=(q=.06)=>1+(Math.random()-.5)*2*q;
 wrap('shot',(me,ds=0,p=0,w=0)=>{const f=me?1:1/(1+ds*.11);if(!me&&ds<26&&ds>3&&Math.random()<.28)play('zp'+rn(2),.5,-p,j(.15));return play('g'+w+(w==3?rn(2):rn(3)),(me?.42:.55*f)*[1,.8,1.15,1.2,.95][w],p,j(.035)*(me?1:1-.12*Math.min(1,ds/40)),null,me)});
 wrap('boom',ds=>play('ex'+rn(2),.85/(1+ds*.06),0,j(.08)));
 wrap('hit',h=>play(h?'hd':'ht',h?.5:.42));wrap('hurt',()=>play('hu',.6,0,j(.1)));wrap('kill',me=>play(me?'ki':'de',.55));
 wrap('rel',()=>play('rl',.55));wrap('who',()=>play('wh',.6,0,j()));wrap('step',()=>play('s'+SUELO+rn(4),SUELO==2?.4:.26,(Math.random()-.5)*.2,j(.08)));wrap('land',()=>play('la',.5,0,j()));
 wrap('jet',d=>play('jt',d?.6:.75,0,d?1.3:1));wrap('pad',()=>play('pd',.5));wrap('ui',()=>play('ui',.3));wrap('cell',()=>play(G.state=='menu'?'mo':'ce',.45));
 Au.pub=()=>play('pu',.9);Au.rico=(d,p)=>play('ri'+rn(3),.35/(1+d*.12),p,j(.1));
 // Voces: una a la vez, y la música baja mientras hablan
 function voz(si,k,pan=0,f=1){if(!Au.c||!Au.on||!(si>=0)||!OPT.voz)return;const t=Au.c.currentTime;if(t<vT)return;const n='v'+String(si).padStart(2,'0')+k,id=++vN;vT=t+.4;want_(n,b=>{if(id!==vN||!vg)return;vT=Au.c.currentTime+b.duration;play(n,1.25*f*OPT.voz/100,pan,1,vg);for(const q of B.keys())if(q[0]=='v'&&q!==n&&B.size>66){B.delete(q);break}})}
 const SON={FILES,V,play,voz,TR,dbg:()=>({cur:cur&&cur.n,want,g:mg&&mg.gain.value,B:B.size,idx:!!idx}),
  pick(i){if(i!==last&&G.state=='menu'){last=i;vT=0;voz(i,'a')}},
  kill(){if(Math.random()<.55)voz(ME.si,'b')},die(by){if(by&&by!==ME&&by.si>=0)voz(by.si,'b',0,.9)},
  tick(dt){if(!Au.c)return;ready();const st=G.state,g=st=='menu'||st=='over'?'menu':st=='load'?want:MAPM[MI]||'asalto';if(g&&g!==want){want=g;cambia()}
   const t=Au.c.currentTime,hab=t<vT-.35;let v=hid?0:(OPT.mus==null?50:OPT.mus)/100*(want=='menu'?.66:want=='zombi'?.62:.5)*(st=='pause'?.4:1)*(hab?.45:1);if(!cur||cur.n!==want)v=0;mg.gain.setTargetAtTime(v,t,hab||!v?.1:.5);
   if(st!==this.st){if(st=='count'&&G.round<2&&this.st!='pause')setTimeout(()=>voz(ME.si,'a'),500);if(st=='over')play(G.w[0]>G.w[1]?'wi':'lo',.6);this.st=st}
   if(MI==6&&st=='play'&&(gT-=dt)<0){gT=.7+Math.random()*1.6;let z=null,d=15;for(const a of K.ACT)if(a.zo&&a.dead<=0){const q=a.p.distanceTo(ME.p)*(.6+Math.random()*.8);if(q<d){d=q;z=a}}if(z){const an=Math.atan2(z.p.x-ME.p.x,z.p.z-ME.p.z)-ME.yaw;play('zo'+rn(4),.7/(1+d*.12),-Math.sin(an)*.8,j(.14))}}}};
 // Bucle exacto: el archivo lleva un trozo repetido a cada lado para que el corte no se oiga. Solo una pista en memoria
 async function cambia(){if(busy)return;busy=true;try{while(want&&(!cur||cur.n!==want)&&OPT.mus!==0){const n=want;if(cur){mg.gain.setTargetAtTime(0,Au.c.currentTime,.12);await new Promise(r=>setTimeout(r,450));try{cur.s.stop()}catch(e){}cur.s.disconnect();cur=null}
   if(!raw.has(n))raw.set(n,await get('son/m-'+n+'.mp3?v='+V));const b=await dec(raw.get(n).slice(0));if(n!==want)continue;const s=Au.c.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=PAD;s.loopEnd=Math.min(PAD+TR[n],b.duration);s.connect(mg);s.start(0,PAD);cur={n,s}}}catch(e){}busy=false}
 SON.mus=()=>{if(OPT.mus&&(!cur||cur.n!==want))cambia()};
 document.addEventListener('visibilitychange',()=>{hid=document.hidden;if(mg&&hid)mg.gain.setTargetAtTime(0,Au.c.currentTime,.05)});
 if(window.caches)caches.open('pj-v2').then(c=>c.delete(new URL('son/pack.bin?v=1',location.href).href)).catch(()=>{});
 return SON}})();
