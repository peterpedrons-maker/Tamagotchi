// O medo mente. Quanto mais medo, menos o que Helena vê e ouve é confiável:
//  1 inquieta  : passos e sussurros que não existem, a lanterna falha
//  2 apavorada : vultos com a forma do perseguidor. Não têm luz e a música deles desafina. Fugir alimenta; encarar com a lanterna desfaz.
//  3 terror    : o coração bate tão alto que o perseguidor ouve. Só passa respirando no compasso.
import {THREE,clamp,lerp,rnd,pick} from './gfx.js';import {A} from './audio.js';import {mkNurse,mkBaroness,mkBarao} from './monstros.js';
const $=q=>document.querySelector(q),dif=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
export const NOMES=['','Inquieta','Apavorada','Terror'];
const MENT={1:['Não abra','Ele está aqui dentro','Mãe?','Leito 13 é seu','Volte para a cama'],2:['Não abra','Ela está do outro lado','Filha?','Sente-se à mesa','Fique bem quieta'],3:['Não abra','Lave as mãos','Mamãe?','Ele sente o cheiro','Fique para o parto']};
export class Medo{
 constructor(G){this.G=G;this.zera()}
 zera(){this.tira();this.nv=0;this.cd=6;this.ru=5;this.falso=0;this.enc=0;this.tT=0;this.hit=0;this.lb=0;this.mt=null;this.apaga=0;this.beat=0;this.ui(0)}
 get cor(){return this.G.F.cor||0}
 /* coragem: cada vulto encarado deixa o medo subir mais devagar */
 get freio(){return 1-Math.min(5,this.cor)*.07}
 monta(){const c=this.G.cap;if(this.V&&this.vc===c)return this.V;if(this.V)this.V.g.removeFromParent();const a=c===2?mkBaroness():c===3?mkBarao():mkNurse();this.vc=c;this.mats=new Set();a.g.traverse(o=>{if(!o.isMesh&&!o.isLineSegments&&!o.isSprite)return;o.castShadow=false;const cl=m=>{const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;return c};o.material=Array.isArray(o.material)?o.material.map(cl):cl(o.material);for(const m of[].concat(o.material)){m.transparent=true;m.depthWrite=true;if(m.color&&!m.map)m.color.multiplyScalar(.55);if(m.emissive){m.emissive.set('#232c38');m.emissiveIntensity=.55;m.emissiveMap=null}this.mats.add(m)}});if(a.lan)a.lan.visible=false;for(const f of a.head?.flames||[])f.visible=false;a.g.visible=false;this.G.scene.add(a.g);return this.V=a}
 tira(){if(this.V)this.V.g.visible=false;this.v=null;this.enc=0}
 /* um ponto à vista dela, fora de móvel, de preferência no quadro da câmera */
 lugar(){const G=this.G,P=G.pl.p,W=G.W,cy=G.camYaw??G.pl.h;const c=G.cam.position,q=this.q??=new THREE.Vector3();let b=null,bs=-99;for(let k=0;k<70;k++){const a=(k<20?cy+rnd(-.85,.85):rnd(6.283)),d=k%3?rnd(4,8.5):rnd(2.8,4.4),x=P.x+Math.sin(a)*d,z=P.z+Math.cos(a)*d,r=W.roomAt(x,z);if(!r||!W.vis.has(r)||!W.los(x,z,P.x,P.z)||!W.walkable(x,z,P.x,P.z))continue;/* o que conta é aparecer inteiro na imagem, sem a Helena na frente */q.set(x,1.3,z).project(G.cam);const vis=q.z<1&&Math.abs(q.x)<.86&&Math.abs(q.y)<.9,s=d*.15+(vis?5-Math.abs(q.x)*1.2+(W.los(x,z,c.x,c.z)?2:0):-Math.abs(dif(cy,a)))+(r===G.room?1:0);if(s>bs){bs=s;b=[x,z]}}return b}
 nasce(at){const G=this.G,q=at||this.lugar();if(!q)return false;const a=this.monta(),P=G.pl.p;this.v={x:q[0],z:q[1],t:0,op:0,lost:0,w:this.G.F.tutV?1.3:4.2};this.enc=0;a.g.visible=true;a.g.position.set(q[0],0,q[1]);a.g.rotation.y=Math.atan2(P.x-q[0],P.z-q[1]);a.anim(G.cap!==2?'Walk':'Idle_Neutral',0,.6);A.play('ghost',{x:q[0],z:q[1],v:1,rate:.62,r:22});if(!G.F.tutV){G.F.tutV=1;G.say(G.cap===1?'Sem lampião... e a música está desafinada. Não é ele. ENCARE com a lanterna!':'As velas dela estão apagadas. Não é ela. ENCARE com a lanterna!',6)}return true}
 desfaz(){const G=this.G,P=G.pl;this.v.fim=.7;P.panic=Math.max(0,P.panic-.34);const n=this.cor;if(n<5)G.F.cor=n+1;G.ui.toast(n<5?`Coragem ${n+1} de 5`:'Coragem 5 de 5','Você encarou o medo','lanterna');A.play('ghost',{x:this.v.x,z:this.v.z,v:.9,rate:1.5});A.play('breath',{v:.35,dry:1,dur:2.2});this.cd=rnd(34,52);this.falso=0}
 pega(){const G=this.G;this.tira();G.face(G.C.face,.4,'hit4','corre');G.pl.addPanic(.24);G.pl.noise=Math.max(G.pl.noise,9);A.play('hurt1',{v:.7});G.after(.5,()=>G.say('Não tinha ninguém. Mas eu gritei.',2.6));this.cd=rnd(18,28)}
 /* tecla/botão de respirar no compasso */
 respira(){if(this.nv<3)return false;const f=this.fase();if(f<.24||f>.82){this.hit++;this.pul=1;A.play('breath',{v:.5,dry:1,dur:1,rate:1.15});if(this.hit>=4){this.G.pl.panic=.5;this.G.say('Respira. Só respira.',2.2);this.nv=2;this.tT=0;this.hit=0;this.cd=Math.max(this.cd,14);this.ui(2)}}else{this.hit=Math.max(0,this.hit-1);this.pul=-1;A.play('tired',{v:.35,dry:1,rate:1.4,dur:.6})}return true}
 fase(){return this.beat%1}
 /* rótulos que mentem por um instante */
 rotulo(t){return this.mt&&t?this.mt:t}
 update(dt){const G=this.G,P=G.pl,N=G.nurse,W=G.W;if(G.dead||G.ended||P.state==='cena'){this.falso=0;if(this.v)this.tira();this.ui(0);return}
  const p=P.panic;let nv=this.nv;while(nv<3&&p>=[.3,.56,.985][nv])nv++;while(nv>0&&p<[.24,.48,.7][nv-1])nv--;
  if(nv===3&&this.nv<3){this.tT=0;this.hit=0;this.hb=0;this.beat=.5;A.play('scream1',{v:.75});P.noise=12;if(this.v)this.tira();G.say(`${G.cap===2?'Ela':'Ele'} ouve o meu coração! ${G.input.touch?'Toque no pulmão':'Aperte Q'} no compasso das batidas.`,5)}
  if(nv!==this.nv){this.nv=nv;this.ui(nv)}
  const caca=N.on&&(N.state==='caca'||N.state==='agarra'||N.state==='tonto'),perto=N.on&&N.dist()<9;
  /* escuro sem lanterna também assusta, até certo ponto */if(P.state==='livre'&&!P.light&&P.panic<.6)P.addPanic(dt*.011);
  this.pul=(this.pul||0)*Math.exp(-dt*5);
  if(nv===3){this.tT+=dt;const b0=this.beat|0;this.beat+=dt*1.12;if((this.beat|0)!==b0)A.play('heart',{v:1,rate:1.35,dry:1,dur:.5});this.hb-=dt;if(this.hb<0){this.hb=2.4;if(N.on)N.hear(P.p.x,P.p.z,34);else if(G.active)N.t=Math.min(N.t,5)}P.panic=Math.max(P.panic,.9);if(this.tT>15){P.panic=.62;this.nv=2;this.ui(2)}}
  /* mentiras pequenas */
  this.apaga=Math.max(0,this.apaga-dt);this.mtT=(this.mtT||0)-dt;if(this.mtT<0)this.mt=null;
  if(nv>0&&!caca){this.ru-=dt;if(this.ru<0){this.ru=rnd(7,15)/nv**.5;const a=P.h+Math.PI+rnd(-.9,.9),x=P.p.x+Math.sin(a)*4,z=P.p.z+Math.cos(a)*4,k=Math.random();
    if(k<.38){/* passos atrás dela */for(let i=0;i<4;i++)G.after(i*.56,()=>G.cap!==2?A.play('hstep'+(5+i%3),{x:lerp(x,P.p.x,i*.16),z:lerp(z,P.p.z,i*.16),v:.8,rate:.66,r:14}):A.box([4,2,3,7][i],{x,z,v:.8,r:14,det:.94}))}
    else if(k<.6)A.play('ghost',{x,z,v:.55,rate:rnd(.7,1.2),r:14});else if(k<.72)A.play(pick(['creak1','creakwood','metal2']),{x,z,v:.7,r:15});else if(k<.86&&P.light){this.apaga=rnd(.25,.7);A.play('switch',{v:.25,rate:.6})}else if(nv>1){this.mt=pick(MENT[G.cap]||MENT[1]);this.mtT=1.5}}}
  /* vultos */
  if(!this.v){this.falso=Math.max(0,this.falso-dt*.35);if(nv>=2&&nv<3&&!caca&&!perto&&P.state==='livre'&&!(G.freezeT>0)&&!G.ui.open){this.cd-=dt;/* a música falsa chega antes do vulto */if(this.cd<3.2)this.falso=Math.min(.75,this.falso+dt*.6);if(this.cd<0&&!this.nasce())this.cd=1.2}}
  else this.vulto(dt,caca,perto)}
 vulto(dt,caca,perto){const G=this.G,P=G.pl,W=G.W,v=this.v,a=this.V;v.t+=dt;if(v.fim!==undefined){v.fim-=dt;v.op=Math.max(0,v.fim/.7)*.8;a.g.scale.set(1+(.7-v.fim)*.5,1-(.7-v.fim)*.35,1+(.7-v.fim)*.5);if(v.fim<=0){a.g.scale.setScalar(1);this.tira()}this.pinta(a,v,dt);return}
  if(caca||perto||P.state==='escondida'||P.state==='agarrada'){/* o de verdade chegou: a mentira some */this.tira();this.falso=0;this.cd=rnd(16,26);return}
  const dx=P.p.x-v.x,dz=P.p.z-v.z,d=Math.hypot(dx,dz),los=W.los(v.x,v.z,P.p.x,P.p.z);this.falso=clamp(1.15-d/11,.35,.9);
  const olha=los&&Math.abs(dif(P.h,Math.atan2(-dx,-dz)))<.5&&P.v<2.4;const cv=olha&&d<10?(P.light&&!this.apaga?1/1.7:1/4):-.55;this.enc=clamp(this.enc+cv*dt,0,1);
  if(this.enc>=1){this.desfaz();return}
  if(los){v.lost=0;if(P.panic<.9)P.addPanic(dt*(olha?.006:.03))}else if((v.lost+=dt)>3.5){this.tira();P.addPanic(.05);this.cd=rnd(11,17);if(!G.F.tutF){G.F.tutF=1;G.say('Fugir não resolve. Ele vai voltar.',3)}return}
  if(v.t>v.w&&d>.1){const s=(olha?.55:1.75)*dt;const nx=v.x+dx/d*s,nz=v.z+dz/d*s;if(W.walkable(v.x,v.z,nx,nz)||d<1.4){v.x=nx;v.z=nz}else if(v.t>14){this.tira();this.cd=rnd(12,20);return}}
  if(d<.72&&v.t>1){this.pega();return}
  v.op=lerp(v.op,.94-this.enc*.38,1-Math.exp(-dt*3));a.g.rotation.y=Math.atan2(dx,dz);a.modo='ronda';a.v=v.t>v.w?(olha?.55:1.75):0;a.alvo=P.p;a.rit=v.t>v.w?(olha?.35:1):.25;a.anim(G.cap!==2?'Walk':'Idle_Neutral',.2,a.rit);this.pinta(a,v,dt)}
 pinta(a,v,dt){const t=this.G.time,j=this.enc>.05?this.enc:0;a.g.position.set(v.x+Math.sin(t*47)*.05*j,0,v.z+Math.cos(t*41)*.05*j);const o=v.op*(Math.sin(t*23)+Math.sin(t*7.3)>1.55?.35:1);for(const m of this.mats)m.opacity=o;const r=this.G.W.roomAt(v.x,v.z);a.g.visible=!r||this.G.W.vis.has(r);a.update(dt)}
 /* marcador na tela: anel que fecha ao encarar, ou compasso da respiração */
 ui(n){document.body.dataset.medo=n;const e=$('#medoN');if(e)e.textContent=NOMES[n]||''}
 hud(cam){const G=this.G,E=this.el??=$('#encara'),on=!!this.v&&this.v.fim===undefined&&G.playing&&!G.ui.open&&!G.dead;let vis=false;if(on){const q=(this.q??=new THREE.Vector3()).set(this.v.x,1.75,this.v.z).applyMatrix4(cam.matrixWorldInverse),tras=q.z>-.1,lx=q.x;q.applyMatrix4(cam.projectionMatrix);let x=q.x,y=q.y;/* fora do quadro: o aviso encosta na borda do lado em que ele está */const fora=tras||Math.abs(x)>.95||Math.abs(y)>.95;if(fora){x=tras?(lx<0?-.8:.8):clamp(x,-.8,.8);y=.42}vis=true;E.classList.toggle('fora',fora);E.classList.toggle('esq',fora&&x<0);{E.style.transform=`translate(${((x+1)*50).toFixed(2)}vw,${((1-y)*50).toFixed(2)}vh)`;E.lastElementChild.lastElementChild.style.strokeDashoffset=100-this.enc*100}}E.classList.toggle('on',vis);
  const B=this.bl??=$('#calma'),t=this.nv===3&&G.playing&&!G.ui.open&&!G.dead;B.classList.toggle('on',t);if(t){const f=this.fase(),k=f<.12?1-f*2:lerp(0,1,f);B.style.setProperty('--r',(1.75-.75*k).toFixed(3));B.classList.toggle('ja',f<.24||f>.82);B.classList.toggle('erro',this.pul<-.2);if(this.hU!==this.hit){this.hU=this.hit;[...B.querySelectorAll('i')].forEach((e,i)=>e.classList.toggle('ok',i<this.hit))}}}
}
