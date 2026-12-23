// Helena, o Enfermeiro Anselmo e os corpos.
import {THREE,ps1,makeHead,clamp,lerp,rnd,pick,U} from './gfx.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import * as SK from 'three/addons/utils/SkeletonUtils.js';
import {A} from './audio.js';import {POINTS,ROOMS} from './world.js';
const lib={};export async function loadModels(){const L=new GLTFLoader();await Promise.all(['helena','enfermeiro'].map(async n=>{lib[n]=await L.loadAsync('mdl/'+n+'.glb')}))}
const aang=(a,b)=>{let d=(b-a)%6.28318;if(d>3.14159)d-=6.28318;if(d<-3.14159)d+=6.28318;return d};
export class Actor{
 constructor(kind,o={}){const src=lib[kind];const s=this.m=SK.clone(src.scene);this.g=new THREE.Group();this.g.add(s);s.scale.setScalar(o.scale||1);this.blood={value:o.blood??0};this.bones={};s.traverse(b=>{if(b.isBone)this.bones[b.name.replace(/[._]/g,'')]=b;if(b.isMesh){b.castShadow=true;b.frustumCulled=false;const n=b.material.name;b.material=ps1(new THREE.MeshLambertMaterial({map:b.material.map||null,color:o.colors?.[n]??o.tint??b.material.color}),{blood:this.blood})}});
  this.mix=new THREE.AnimationMixer(s);this.a={};for(const c of src.animations){const a=this.mix.clipAction(c);this.a[c.name.split('|').pop()]=a}
  if(o.head){const h=this.bones.Head;this.head=makeHead(o.head);this.g.add(this.head);h.scale.setScalar(.001);this.hs=o.hs||1}this.o=o;this.cur=null}
 anim(n,f=.18,rate=1,once){const a=this.a[n];if(!a)return;a.timeScale=rate;if(this.cur===a&&!once)return;a.reset();a.enabled=true;a.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat);a.clampWhenFinished=!!once;a.fadeIn(f).play();if(this.cur&&this.cur!==a)this.cur.fadeOut(f);this.cur=a}
 update(dt){if(this.sq)for(const[b,q]of this.sq)b.quaternion.copy(q);this.mix.update(dt);if(this.lean){this.sq=[[this.bones.Torso,this.bones.Torso.quaternion.clone()]];this.bones.Torso.rotateX(this.lean)}this.post?.(dt);if(this.head){this.g.updateMatrixWorld(true);const n=this.bones.Neck||this.bones.Head,v=new THREE.Vector3(),q=new THREE.Quaternion(),q2=new THREE.Quaternion();this.bones.Head.getWorldPosition(v);this.g.worldToLocal(v);this.head.position.copy(v);this.head.position.y+=.115*this.hs;this.head.position.z+=.025;this.head.scale.setScalar(this.hs*1.08);this.head.rotation.set(this.hx||0,this.hy||0,this.hz||0)}}
}
export const mkHelena=()=>new Actor('helena',{scale:.9,colors:{LimeGreen:'#d8c48e',Red:'#4a2917',Gold:'#b59a55',Brown:'#5a3320'}});
export const mkWoman=()=>{const a=new Actor('helena',{scale:.98,blood:.62,head:'mul',hs:1.12,colors:{LimeGreen:'#b9bcae',Red:'#0b090a',Gold:'#6d6f66',Brown:'#0b090a',Skin:'#a5a99c'}});return a};
export const mkPatient=()=>new Actor('enfermeiro',{scale:.97,blood:.74,head:'pac',hs:1.12,tint:'#9ea595',colors:{Skin:'#8f8771',Tie:'#9ea595'}});
export const mkNurse=()=>{const c={};const a=new Actor('enfermeiro',{scale:1.17,blood:.66,head:'enf',hs:1.3,tint:'#c9c6b4',colors:{Skin:'#8d8068',Black:'#c4c1ae',White:'#d2cfbd',Suit:'#c4c1ae',Tie:'#5c0508',Hair:'#c4c1ae'}});
 a.post=()=>{for(const s of['L','R']){a.bones['LowerArm'+s]?.scale.set(1,1.28,1);a.bones['UpperArm'+s]?.scale.set(1.12,1.12,1.12)}};a.lean=.16;
 /* molho de chaves e bisturi */const k=new THREE.Group();for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.02,.13,.008),ps1(new THREE.MeshLambertMaterial({color:i%2?'#a18a4a':'#7f8078'})));m.position.set((i-2)*.012,-.07,0);m.rotation.z=(i-2)*.22;k.add(m)}k.position.set(.17,1.02,.1);a.g.add(k);a.keys=k;
 const w=a.bones.WristR;if(w){const b=new THREE.Mesh(new THREE.BoxGeometry(.012,.3,.035),ps1(new THREE.MeshLambertMaterial({color:'#b7bdb8',emissive:'#222'})));b.position.set(0,.2,.03);w.add(b)}return a};

/* ---------- Helena ---------- */
export class Player{
 constructor(G){this.G=G;this.act=mkHelena();G.scene.add(this.act.g);this.p={x:4,z:2};this.h=0;this.hp=3;this.st=1;this.panic=0;this.state='livre';this.step=0;this.light=true;this.noise=0;this.breath=1;this.v=0;this.idle=0}
 put(x,z,h){this.p.x=x;this.p.z=z;if(h!==undefined)this.h=h;this.sync()}
 sync(){this.act.g.position.set(this.p.x,this.y||0,this.p.z);this.act.g.rotation.y=this.h}
 get ctl(){return this.state==='livre'}
 addPanic(v){this.panic=clamp(this.panic+v,0,1)}
 update(dt){const G=this.G,I=G.input,W=G.W;this.noise=0;let mv=0,run=false,snk=false,dir=0;
  if(this.state==='livre'||this.state==='panico'){let m=I.mag,a=I.ang;if(this.state==='panico'){this.pt-=dt;/* corre sem controle: só dá para puxar um pouco */if(this.pa===undefined||(this.pr-=dt)<0||this.stuck>.25){this.pr=rnd(.5,1.1);this.pa=(this.stuck>.25?this.pa+rnd(1.6,3.2):this.h+rnd(-.9,.9));this.stuck=0}a=m>.2?this.pa+aang(this.pa,a)*.45:this.pa;m=1;run=true;if(this.pt<=0){this.state='livre';this.panic=.55;this.pa=undefined;G.ui.sub('')}}
   else{run=I.run&&m>.3;snk=I.sneak||(I.stick&&m<.45);}
   if(m>.12){mv=1;dir=a;const tired=this.st<=0||this.tired;if(this.st<=0)this.tired=true;let sp=run?(tired?2.8:3.85):snk?1.05:1.85;if(this.hp===1)sp*=.92;if(this.state==='panico')sp=3.9;this.v=lerp(this.v,sp,1-Math.exp(-dt*9));this.h+=aang(this.h,a)*(1-Math.exp(-dt*11))}
   else this.v=lerp(this.v,0,1-Math.exp(-dt*12))}
  else this.v=0;
  if(run&&mv&&this.state==='livre')this.st=Math.max(0,this.st-dt/9);else this.st=Math.min(1,this.st+dt/(this.hp===1?9:6.5));if(this.st>.45)this.tired=false;
  if(this.tired&&!this.tl){this.tl=1;A.play('tired',{v:.6,dry:1,flat:1,rate:1.15})}if(!this.tired)this.tl=0;
  if(this.v>.05&&(this.state==='livre'||this.state==='panico')){const ox=this.p.x,oz=this.p.z;this.p.x+=Math.sin(this.h)*this.v*dt;this.p.z+=Math.cos(this.h)*this.v*dt;W.push(this.p,.27);const md=Math.hypot(this.p.x-ox,this.p.z-oz);if(md<this.v*dt*.3)this.stuck=(this.stuck||0)+dt;else this.stuck=0;
   this.step+=md;const stride=run?1.15:snk?.62:.78;if(this.step>stride){this.step=0;A.play('step'+(Math.random()*5|0),{v:run?.75:snk?.1:.32,rate:run?1.08:.98,x:this.p.x,z:this.p.z,r:30});this.noise=run?(this.tired?8:10):snk?0:3.2;if(G.steps)G.steps(this)}}
  if(this.state==='livre'||this.state==='panico'){const sp=this.v;if(sp>2.3)this.act.anim('Run',.15,sp/3.6);else if(sp>.25)this.act.anim('Walk',.2,sp/1.45*(snk?1.1:1));else this.act.anim('Idle_Neutral',.25,1+this.panic*1.5)}
  /* pânico: perto dele sobe, longe dele desce */const N=G.nurse;let d=99;if(N.on){d=Math.hypot(N.p.x-this.p.x,N.p.z-this.p.z);const see=d<13&&W.los(N.p.x,N.p.z,this.p.x,this.p.z);if(N.state==='caca')this.panic+=dt*(see?.05:.028);else if(see)this.panic+=dt*.075;else if(d<6)this.panic+=dt*.03;else this.panic-=dt*.014}else this.panic-=dt*.03;if(this.state==='escondida'&&d>5)this.panic-=dt*.03;this.panic=clamp(this.panic,0,1);this.nd=d;
  if(this.panic>=.985&&this.state==='livre'){this.state='panico';this.pt=4.2;this.pa=undefined;A.play('scream1',{v:.8});this.noise=14;G.ui.sub('PÂNICO! Helena perdeu o controle.');A.play('breath',{v:.7,dry:1})}
  this.sync();this.act.blood.value=lerp(this.act.blood.value,[.8,.62,.4,this.G.stain||0][this.hp],dt*2);this.act.update(dt)}
}

/* ---------- O Enfermeiro ---------- */
const HUM=1.15;
export class Nurse{
 constructor(G){this.G=G;this.act=mkNurse();G.scene.add(this.act.g);this.act.g.visible=false;this.p={x:0,z:0};this.h=0;this.on=false;this.state='fora';this.t=60;this.see=0;this.path=null;this.step=0;this.mem={};this.sp=0;this.hi=0;this.ht=2;this.lost=0}
 dist(){const p=this.G.pl.p;return Math.hypot(p.x-this.p.x,p.z-this.p.z)}
 /* aparece longe, fora da tela */
 spawn(far=12,at){const P=this.G.pl.p;let b=at;if(!b){const c=Object.entries(POINTS).filter(([r])=>r!==this.G.room&&!this.G.W.vis.has(r)&&this.reach(POINTS[r])).map(([r,q])=>q);const ok=c.filter(q=>Math.hypot(q[0]-P.x,q[1]-P.z)>far);b=pick(ok.length?ok:c.length?c:[POINTS.ce])}this.p.x=b[0];this.p.z=b[1];this.on=true;this.act.g.visible=true;this.state='ronda';this.t=rnd(45,75)+this.G.heat*8;this.path=null;this.see=0;this.act.anim('Walk',0)}
 reach(q){const l=this.G.pl.p;return !!this.G.W.path(q[0],q[1],l.x,l.z)}
 leave(){this.on=false;this.act.g.visible=false;this.state='fora';this.t=Math.max(20,rnd(38,64)-this.G.heat*4);this.see=0}
 go(x,z){this.goal=[x,z];this.path=this.G.W.path(this.p.x,this.p.z,x,z);this.pi=1;return !!this.path}
 hear(x,z,r){if(!this.on||this.state==='caca'||this.state==='agarra'||this.state==='tonto'||this.state==='cena')return;const d=Math.hypot(x-this.p.x,z-this.p.z);const wall=this.G.W.los(this.p.x,this.p.z,x,z)?1:.72;if(d<r*wall*this.G.hearK){if(this.state!=='investiga')A.play(pick(['growl1','growl3']),{x:this.p.x,z:this.p.z,v:.8,rate:.62,r:18});this.state='investiga';this.t=12;this.go(x+rnd(-.6,.6),z+rnd(-.6,.6))}}
 chase(){if(this.state==='caca')return;this.wind=this.state==='tonto'?0:1.05;this.state='caca';this.lost=0;this.rp=0;this.G.onChase();A.play(pick(['growl2','growl1']),{x:this.p.x,z:this.p.z,v:1.2,rate:.55,r:24});A.play('hit6',{v:.7})}
 move(dt,sp){const W=this.G.W;this.sp=lerp(this.sp,sp,1-Math.exp(-dt*6));if(!this.path||this.pi>=this.path.length)return false;
  /* atalho: segue reto até o ponto mais longe que der */while(this.pi<this.path.length-1&&W.walkable(this.p.x,this.p.z,...this.path[this.pi+1]))this.pi++;const q=this.path[this.pi],dx=q[0]-this.p.x,dz=q[1]-this.p.z,d=Math.hypot(dx,dz);if(d<.22){this.pi++;return this.pi<this.path.length}this.h+=aang(this.h,Math.atan2(dx,dz))*(1-Math.exp(-dt*7));
  for(const D of W.doors){const e=Math.hypot(D.x-this.p.x,D.z-this.p.z);if(e<1.25&&!D.locked&&D.want<.5){const c=this.state==='caca';this.G.openDoor(D,this.p,c);if(c)this.wait=.38;else this.wait=.5}else if(e>1.6&&e<2.2&&D.by==='enf'&&D.want>0&&this.state!=='caca'){this.G.closeDoor(D)}}
  if(this.wait>0){this.wait-=dt;this.sp*=.6}const s=Math.min(this.sp*dt,d);this.p.x+=dx/d*s;this.p.z+=dz/d*s;this.step+=s;if(this.step>(sp>2.5?1.25:.92)){this.step=0;const o={x:this.p.x,z:this.p.z,r:sp>2.5?22:17,occ:W.roomAt(this.p.x,this.p.z)===this.G.room?0:900};A.play('hstep'+(5+(Math.random()*3|0)),{...o,v:sp>2.5?1.5:1.05,rate:.72});A.play('jingle',{...o,v:.5,rate:rnd(.95,1.2)});if(this.G.heat>1&&Math.random()<.4)this.G.footprint(this.p.x,this.p.z,this.h)}return true}
 canSee(){const P=this.G.pl;if(P.state==='escondida')return 0;const d=this.dist(),W=this.G.W;const R=(P.light?12.5:8.5)*(this.G.seeK);if(d>R)return 0;const a=Math.abs(aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z)));if(a>(this.state==='caca'?1.5:1)&&d>1.5)return 0;if(!W.los(this.p.x,this.p.z,P.p.x,P.p.z))return 0;return clamp(1.25-d/R,.25,1)}
 update(dt){const G=this.G,P=G.pl,W=G.W;if(this.state==='cena'){this.act.update(dt);this.sync();return}
  if(!this.on){if(G.active&&P.state!=='cena'){this.t-=dt;if(this.t<=0)this.spawn()}return}
  this.t-=dt;const s=this.canSee(),d=this.dist();
  if(P.noise)this.hear(P.p.x,P.p.z,P.noise);
  switch(this.state){
   case'ronda':{if(!this.path||this.pi>=this.path.length){this.pw=(this.pw??0)-dt;this.sp=0;if(this.pw<0){this.pw=rnd(1,2.6);/* ronda inteligente: tende a passar perto dela */const c=Object.entries(POINTS).filter(([,q])=>this.reach(q)).map(([r,q])=>[Math.hypot(q[0]-P.p.x,q[1]-P.p.z)+rnd(0,16-G.heat*1.5),q]).sort((a,b)=>a[0]-b[0]);const q=pick(c.slice(0,3))?.[1];if(q)this.go(q[0]+rnd(-.5,.5),q[1]+rnd(-.5,.5))}}else this.move(dt,1.45);
     this.ht-=dt;if(this.ht<=0){this.ht=HUM;const n=G.S.hino;const i=this.hi++%(n.length+3);if(i<n.length)A.hum(n[i],{x:this.p.x,z:this.p.z,r:15})}
     if(this.t<=0&&!W.vis.has(W.roomAt(this.p.x,this.p.z))&&d>9)this.leave();break}
   case'investiga':{const go=this.move(dt,2.1);if(!go){this.state='procura';this.t=rnd(6,9);this.sq=null;this.sr=W.roomAt(this.p.x,this.p.z)}break}
   case'procura':{/* vasculha a sala; esconderijo repetido ele abre */if(!this.sq){const r=this.sr;const hs=W.hides.filter(h=>h.room===r);this.sq=[];const mine=P.state==='escondida'&&P.hide;for(const h of hs){const u=this.mem[W.hides.indexOf(h)]||0;let c=.22+u*.36+G.heat*.02;if(h===mine&&this.saw)c=1;if(Math.random()<c)this.sq.push(h)}if(!this.sq.length&&hs.length)this.sq.push({fake:1,out:pick(hs).out});this.si=0;this.sg=0}
     const h=this.sq[this.si];if(!h){if(this.t<=0){this.state='ronda';this.t=Math.min(this.t,0)+rnd(14,26);this.path=null;this.saw=false}else{this.sp=0;this.h+=Math.sin(G.time*1.7)*dt*1.4}break}
     if(!this.sg){this.sg=1;this.go(...h.out)}if(!this.move(dt,1.5)){this.sg+=dt;this.sp=0;if(h.x!==undefined)this.h+=aang(this.h,Math.atan2(h.x-this.p.x,h.z-this.p.z))*dt*5;if(this.sg>(h.fake?2.2:2.6)){if(!h.fake){A.play('dopen2',{x:h.x,z:h.z,v:1,rate:.9});if(P.state==='escondida'&&P.hide===h){this.saw=false;G.pulled(h);return}}this.si++;this.sg=0;this.t=Math.max(this.t,1.5)}}break}
   case'caca':{if(s>0){this.lost=0;this.last=[P.p.x,P.p.z];this.lh=P.h}else this.lost+=dt;this.rp-=dt;if(this.rp<=0){this.rp=.22;let q=this.last;if(this.lost<1.1)q=[P.p.x,P.p.z];if(P.state==='escondida')q=this.last;if(q)this.go(...q)}
     if(this.wind>0){/* ele para, inclina a cabeça e só então corre */this.wind-=dt;this.sp=0;this.h+=aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z))*dt*6;break}const far=d>9?.35:0;const go=this.move(dt,(G.chaseV)+far);if(P.state!=='escondida'&&P.state!=='agarrada'&&P.state!=='cena'&&d<.82&&W.los(this.p.x,this.p.z,P.p.x,P.p.z)){G.grab();return}
     if(P.state==='escondida'&&!this.saw&&this.lost<.35)this.saw=true;if((!go&&this.lost>1.2)||this.lost>7){this.state='procura';this.t=rnd(8,12);this.sr=W.roomAt(this.p.x,this.p.z);this.sq=null;G.onLost()}break}
   case'tonto':{this.sp=0;if(this.t<=0)this.chase();break}
   case'agarra':break}
  if(this.state!=='caca'&&this.state!=='tonto'&&this.state!=='agarra'){if(s>0){this.see+=dt*s*2.1;if(this.see>.15&&this.state==='ronda'){this.h+=aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z))*dt*3}if(this.see>=1||d<1.3){this.see=1;this.last=[P.p.x,P.p.z];this.chase()}}else this.see=Math.max(0,this.see-dt*.5)}
  /* escondida: se ele estiver colado e ela respirar, ele percebe */if(P.state==='escondida'&&this.state!=='caca'&&this.state!=='agarra'){if(d<2.6&&!P.hold){this.ear=(this.ear||0)+dt*(.42+P.panic*.55);if(this.ear>1&&this.state!=='agarra'){this.ear=0;this.state='procura';this.sq=[P.hide];this.si=0;this.sg=0;this.t=6;this.saw=true;A.play('growl3',{x:this.p.x,z:this.p.z,v:1,rate:.6})}}else this.ear=Math.max(0,(this.ear||0)-dt*.3)}
  if(this.state==='tonto')this.act.anim('HitRecieve_2',.1,.6);else if(this.state==='agarra')this.act.anim('Interact',.12,.7);else if(this.sp>2.4)this.act.anim('Run',.15,this.sp/3.9);else if(this.sp>.2)this.act.anim('Walk',.25,this.sp/1.75);else this.act.anim('Idle_Neutral',.3,.8);
  this.sync();this.act.update(dt)}
 sync(){this.act.g.position.set(this.p.x,this.y||0,this.p.z);this.act.g.rotation.y=this.h;const c=this.state==='caca'||this.state==='agarra';this.act.hx=.12;this.act.hz=c?Math.sin(this.G.time*31)*.13:Math.sin(this.G.time*.8)*.22+(Math.random()<.01?.5:0);const r=this.G.W.roomAt(this.p.x,this.p.z);this.act.g.visible=this.on||this.state==='cena'?(!r||this.G.W.vis.has(r)):false}
}
