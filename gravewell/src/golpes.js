// Truques de cada perseguidor: a tocaia no escuro e a seringa do Anselmo, o lamento da Baronesa, o gancho e o teto do Barão.
// Todos avisam antes: som e gesto primeiro, golpe depois.
import {THREE,clamp,lerp,rnd,pick} from './gfx.js';import {A} from './audio.js';
const ang=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const vira=(N,x,z,k)=>{N.h+=ang(N.h,Math.atan2(x-N.p.x,z-N.p.z))*Math.min(1,k)};
/* ---------- Anselmo ---------- */
export function truqueEnf(N,dt,s,d){const G=N.G,P=G.pl,W=G.W;N.cSer=(N.cSer??5)-dt;N.cToc=(N.cToc??55)-dt;const o={x:N.p.x,z:N.p.z};
 if(N.state==='tocaia'){N.sp=0;N.tT-=dt;N.escuro=1;vira(N,P.p.x,P.p.z,dt*1.5);if((N.tR=(N.tR||0)-dt)<0){N.tR=rnd(2.6,3.8);A.play('growl3',{...o,v:.42,rate:.5,r:11});if(Math.random()<.4)A.play('jingle',{...o,v:.25,rate:.8,r:9})}
  const ve=P.state!=='escondida'&&(d<1.7||d<4.7&&W.los(N.p.x,N.p.z,P.p.x,P.p.z));if(ve||N.tT<0||P.noise&&d<5){N.escuro=0;A.play('switch',{...o,v:1,rate:.8});A.play('metal1',{...o,v:.6});N.cToc=rnd(70,100);N.state='ronda';N.path=null;if(ve){N.see=1;N.last=[P.p.x,P.p.z];N.chase();N.wind=.85;P.addPanic(.1)}}return true}
 N.escuro=0;
 /* chegou a um ponto da ronda que ela não vê: apaga o lampião e espera */
 if(N.state==='ronda'&&N.cToc<0&&G.heat>0&&d>6&&d<24&&N.path&&N.pi>=N.path.length&&!W.vis.has(W.roomAt(N.p.x,N.p.z))){N.cToc=30;if(Math.random()<.6){N.state='tocaia';N.tT=rnd(20,32);N.tR=1;A.play('switch',{...o,v:.7,rate:.7});if(!G.F.tutE){G.F.tutE=1;G.say('Os passos pararam. Ele apagou o lampião.',3.5)}return true}}
 if(N.state==='caca'){if(N.mir>0){/* arranca a seringa do peito e mira: dá tempo de sair da linha */N.mir-=dt;N.sp=0;N.act.lanca=clamp(1-N.mir/.85,0,1);if(N.mir>.22)vira(N,P.p.x,P.p.z,dt*8);if(N.mir<=0){N.act.lanca=0;N.act.solta=.3;N.act.faz('arremessa',{e:.03,s:.2});seringa(N);N.wait=.3}return true}
  if(N.cSer<0&&!(N.wind>0)&&s>0&&d>3.3&&d<7.6&&P.state==='livre'){N.cSer=[18,13,10][G.opt.dif]+rnd(4);N.mir=.85;A.play('glass',{...o,v:.3,rate:2.2,dur:.2});A.play('growl1',{...o,v:.8,rate:.9,dur:.5})}}
 else{N.mir=0;N.act.lanca=0}
 return false}
let SG;const modSer=()=>{if(!SG){const g=SG=new THREE.Group(),C=(a,b,h,c,z,e)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,8),new THREE.MeshBasicMaterial({color:c}));m.rotation.x=Math.PI/2;m.position.z=z;g.add(m)};C(.017,.017,.13,'#b7c84a',0);C(.024,.024,.01,'#8f8d86',-.07);C(.004,.004,.06,'#8f8d86',-.1);C(.001,.003,.09,'#d8d6cc',.11)}return SG.clone()};
function seringa(N){const G=N.G,P=G.pl,m=modSer(),h=N.h+clamp(ang(N.h,Math.atan2(P.p.x-N.p.x,P.p.z-N.p.z)),-.12,.12);m.position.set(N.p.x+Math.sin(h)*.5,1.5,N.p.z+Math.cos(h)*.5);m.rotation.y=h;G.root.add(m);(G.voa??=[]).push({m,h,t:0});A.play('pick',{x:N.p.x,z:N.p.z,v:1,rate:1.8})}
export function voando(G,dt){for(const q of[...G.voa||[]]){const W=G.W,P=G.pl,p=q.m.position,x=p.x,z=p.z;q.t+=dt;p.x+=Math.sin(q.h)*8.8*dt;p.z+=Math.cos(q.h)*8.8*dt;p.y-=dt*.35;q.m.rotation.z+=dt*20;let fim=q.t>1.6;
  if(P.state==='livre'&&Math.hypot(P.p.x-p.x,P.p.z-p.z)<.36){fim=true;P.sed=[3,3.8,4.6][G.opt.dif];P.addPanic(.06);P.act.gesto('golpe',{e:.02,s:.3,d:.5,r:.8});G.sc.u.hurt.value=.8;A.play('hurt1',{v:.7});A.play('hit3',{v:.6,rate:1.4});G.say(G.F.tutSe?'Sedativo... de novo.':'Sedativo. As pernas estão pesadas...',2.6);G.F.tutSe=1}
  else if(!W.los(x,z,p.x,p.z)||!W.roomAt(p.x,p.z)){fim=true;A.play('glass',{x,z,v:.55,rate:1.7,r:14});if(!G.F.tutSe){G.F.tutSe=1;G.say('Ele arremessa seringas. Preciso sair da linha dele.',3.2)}}
  if(fim){G.root.remove(q.m);G.voa.splice(G.voa.indexOf(q),1)}}}
/* ---------- Baronesa ---------- */
let AN;const anel=()=>{if(!AN){const n=64,p=[],c=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*6.2832,s=Math.sin(a),k=Math.cos(a);for(const[r,v,y]of[[.86,0,.03],[1,1,.03],[1,.0,.9]]){p.push(s*r,y,k*r);c.push(v*.8,v*.9,v)}if(i<n)for(let j=0;j<2;j++){const b=i*3+j;ix.push(b,b+1,b+3,b+1,b+4,b+3)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);AN=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));AN.frustumCulled=false}return AN};
export function truqueBar(N,dt,s,d){const G=N.G,P=G.pl,W=G.W,o={x:N.p.x,z:N.p.z};N.cLa=(N.cLa??16)-dt;
 if(N.state==='lamento'){N.sp=0;N.tL+=dt;const T=1.7,m=anel();if(N.tL<T){vira(N,P.p.x,P.p.z,dt*1.2);return true}
  if(!N.grt){N.grt=1;N.rL=0;A.play('scream2',{...o,v:1.25,rate:.52,r:34});A.play('ghost',{...o,v:1.2,rate:.6,r:30});G.L.bal=.12;m.position.set(o.x,0,o.z);G.root.add(m)}
  const r0=N.rL;N.rL+=dt*6.2;m.scale.set(N.rL,1,N.rL);m.material.opacity=.55*(1-N.rL/13);
  /* a onda passou por ela: quem está parada some para a Baronesa */if(r0<d&&N.rL>=d&&P.state==='livre'){if(P.v>.22){m.removeFromParent();N.see=1;N.last=[P.p.x,P.p.z];N.den=0;N.state='ronda';N.chase();N.wind=.5;return true}N.calm=5;if(!G.F.tutL2){G.F.tutL2=1;G.say('Passou por mim. Ela não sentiu nada.',3)}}
  if(N.rL>13){m.removeFromParent();N.state='ronda';N.cLa=rnd(20,32);N.path=null;N.pw=0}return true}
 if((N.state==='ronda'||N.state==='investiga')&&N.cLa<0&&d>2.4&&d<10.5&&P.state==='livre'&&W.vis.has(W.roomAt(N.p.x,N.p.z))&&W.los(N.p.x,N.p.z,P.p.x,P.p.z)){N.state='lamento';N.tL=0;N.grt=0;N.cLa=30;N.see=0;A.play('ghost',{...o,v:.9,rate:1.5,r:26});A.hum(4,{...o,r:24,v:1.4});G.say(G.F.tutLa?'O lamento. Parada!':'Ela vai gritar. Quando o grito passar, NÃO SE MEXA.',G.F.tutLa?1.6:3.4);G.F.tutLa=1;return true}
 return false}
/* ---------- Barão ---------- */
const altura=(N)=>{const G=N.G,W=G.W,r=W.roomAt(N.p.x,N.p.z);let h=r?W.salas[r].h:3;for(const D of W.doors)if(Math.hypot(D.x-N.p.x,D.z-N.p.z)<1.5)h=Math.min(h,2.2);return Math.min(h,4.2)};
export function truqueCir(N,dt,s,d){const G=N.G,P=G.pl,W=G.W,o={x:N.p.x,z:N.p.z},a=N.act;N.cGa=(N.cGa??4)-dt;N.cTe=(N.cTe??35)-dt;const oculto=!W.vis.has(W.roomAt(N.p.x,N.p.z));
 /* pelo teto: só sobe e só desce por vontade própria onde ela não vê */
 N.hT=lerp(N.hT??3,altura(N),1-Math.exp(-dt*5));
 if(N.cai>0){N.cai-=dt;N.sp=0;N.alto=clamp(N.cai/.42,0,1)**.6;if(N.cai<=0){N.alto=0;N.cTe=rnd(50,80);G.L.bal=.16;A.play('slam1',{...o,v:1.4,rate:.8,r:26});A.play('metal2',{...o,v:1,rate:.8});P.addPanic(.12);N.see=1;N.last=[P.p.x,P.p.z];N.chase();N.wind=.9}return true}
 if(N.alto){N.alto=Math.min(1,N.alto+dt*3);if((N.tq=(N.tq||0)-dt)<0){N.tq=rnd(.24,.5);A.play(pick(['metal1','pick']),{...o,v:.55,rate:rnd(1.2,1.9),r:15,dur:.2,occ:oculto?900:0});if(!oculto&&Math.random()<.2)A.play('splash',{...o,v:.2,rate:2.6,dur:.2})}
  if(P.state==='livre'&&d<2.3&&W.los(N.p.x,N.p.z,P.p.x,P.p.z)){N.cai=.42;N.path=null;A.play('growl1',{...o,v:1.1,rate:.7});return true}
  if(N.state==='caca'){N.cai=.42;return true}
  if(!oculto&&!G.F.tutT2&&d<9){G.F.tutT2=1;G.say('O som vem de cima... Não passe embaixo dele.',3.6)}
  if((N.tA-=dt)<0&&oculto){N.alto=0;N.cTe=rnd(50,80)}}
 else if(N.state==='ronda'&&N.cTe<0&&oculto&&G.heat>0&&d>7){N.cTe=20;if(Math.random()<.65){N.alto=.05;N.tA=rnd(26,40)}}
 /* na caçada, costura a saída que ela ia usar: avisa parando e abrindo os braços */
 N.cFi=(N.cFi??3)-dt;if(N.cos>0){N.cos-=dt;N.sp=0;if(N.cos<=0&&N.cD){G.costura(N.cD,G.room);N.cD=null}else if(N.cD)vira(N,N.cD.x,N.cD.z,dt*7);return true}
 if(N.state==='caca'&&!N.fl&&!(N.wind>0)&&!N.alto&&!N.ga&&N.cFi<0&&P.state==='livre'&&G.active&&d>2.6&&d<11&&W.vis.has(W.roomAt(N.p.x,N.p.z))){const D=G.saida();N.cFi=D?[13,10.5,8.5][G.opt.dif]+rnd(3):1.2;if(D){N.cD=D;N.cos=.75;A.play('mach',{...o,v:.9,rate:2,dur:.6});A.play('metal1',{...o,v:.8,rate:1.4});return true}}
 /* gancho: recua o braço, trava a mira e estoca */
 if(N.ga){N.ga.t+=dt;const g=N.ga;N.sp=0;if(g.t<.55)vira(N,P.p.x,P.p.z,dt*7);else if(!g.f&&g.t>=.74){g.f=1;const an=Math.abs(ang(N.h,Math.atan2(P.p.x-N.p.x,P.p.z-N.p.z))),ok=P.state==='livre'&&d<2.95&&an<.3&&W.los(N.p.x,N.p.z,P.p.x,P.p.z);A.play('metal2',{...o,v:1.2,rate:1.3});if(ok){g.ok=1;G.suja(.35);P.trop=.75;P.v=0;P.addPanic(.12);P.act.gesto('golpe',{e:.02,s:.3,d:.6,r:.7});G.sc.u.hurt.value=1;A.play('gore1',{v:.9});A.play('hurt1',{v:.7});const k=Math.min(.55,d-1);if(k>0){P.p.x-=Math.sin(N.h)*k;P.p.z-=Math.cos(N.h)*k;W.push(P.p,.31)}if(!G.F.tutGa){G.F.tutGa=1;G.say('Os braços dele alcançam longe. Tenho que sair de lado!',3.2)}}else{A.play('hit4',{...o,v:.9,rate:.7})}}
  a.gancho=g;if(g.t>(g.ok?1.35:1.9)){N.ga=a.gancho=null}return true}
 if(N.state==='caca'&&!(N.wind>0)&&!N.alto&&N.cGa<0&&s>0&&d>1.15&&d<2.7&&P.state==='livre'&&Math.abs(ang(N.h,Math.atan2(P.p.x-N.p.x,P.p.z-N.p.z)))<.6){N.cGa=[11,8.5,6.5][G.opt.dif]+rnd(2);N.ga={t:0,x:P.p.x,z:P.p.z};A.play('mach',{...o,v:.8,rate:1.7,dur:.6});return true}
 return false}
