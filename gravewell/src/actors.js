// Helena, o Enfermeiro Anselmo e os corpos.
import {PL} from './habito.js';import {cruza,ladoDe} from './portas.js';import {addFace} from './face.js';
import {THREE,ps1,clamp,lerp,rnd,pick} from './gfx.js';import {cabeca,veste,mkNurse,mkBaroness,mkGrita,mkBarao,mkMulher} from './monstros.js';export {mkNurse,mkBaroness,mkGrita,mkBarao};
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import * as SK from 'three/addons/utils/SkeletonUtils.js';
import {A} from './audio.js';import {poeCorpo} from './corpos.js';import {M as Mus} from './music.js';import {POINTS,ROOMS} from './world.js';
const lib={};export async function loadModels(){const L=new GLTFLoader();await Promise.all([loadAnim(),loadMov(),...['helena','enfermeiro'].map(async n=>{lib[n]=await L.loadAsync('mdl/'+n+'.glb');lib[n].scene.traverse(o=>{if(o.isMesh){o.geometry.userData.n0=o.geometry.attributes.normal.clone();lisa(o.geometry,/Hair|Red/.test(o.material.name)?.55:.2)}})})])}
/* normais suaves entre faces vizinhas; quinas fortes (dobra maior que o limite) continuam vivas */
function lisa(g,lim){const p=g.attributes.position,I=g.index,n=I?I.count:p.count,at=i=>I?I.getX(i):i,F=[],K=new Map(),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();const key=i=>Math.round(p.getX(i)*4e3)+','+Math.round(p.getY(i)*4e3)+','+Math.round(p.getZ(i)*4e3);
 for(let i=0;i<n;i+=3){const v=[at(i),at(i+1),at(i+2)];a.fromBufferAttribute(p,v[0]);b.fromBufferAttribute(p,v[1]).sub(a);c.fromBufferAttribute(p,v[2]).sub(a);const N=b.clone().cross(c),A=N.length();if(A<1e-12)continue;F.push({n:N.multiplyScalar(1/A),A});for(const q of v){const k=key(q);(K.get(k)||K.set(k,[]).get(k)).push(F.length-1)}}
 const o=g.attributes.normal,v=new THREE.Vector3();for(let i=0;i<p.count;i++){const L=K.get(key(i));if(!L)continue;v.fromBufferAttribute(o,i).normalize();c.set(0,0,0);for(const f of L)if(F[f].n.dot(v)>lim)c.addScaledVector(F[f].n,F[f].A);if(c.lengthSq()>1e-14){c.normalize();o.setXYZ(i,c.x,c.y,c.z)}}o.needsUpdate=true}
/* em que instante da animação cada pé pousa (medido na própria animação) */
const pouso=c=>c._ps??=['L','R'].map(s=>{const t=c.tracks.find(q=>q.name==='Foot'+s+'.position');if(!t)return null;const v=t.values,n=t.times.length;let mn=9,mx=-9;for(let i=0;i<n;i++){mn=Math.min(mn,v[i*3+1]);mx=Math.max(mx,v[i*3+1])}const L=mn+(mx-mn)*.18;for(let i=0;i<n;i++)if(v[((i+n-1)%n)*3+1]>L&&v[i*3+1]<=L)return t.times[i]/c.duration;return 0});
/* devolve verdadeiro quando um pé acaba de tocar o chão */
const pisou=a=>{if(a.mv)return pisouMov(a);const q=a.cur;if(!q)return false;const c=q.getClip();if(!/Walk|Run/.test(c.name))return false;const p=(q.time/c.duration)%1,o=a._pp??p;a._pp=p;return pouso(c).some(x=>x!==null&&(o<=p?x>o&&x<=p:x>o||x<=p))};
const aang=(a,b)=>{let d=(b-a)%6.28318;if(d>3.14159)d-=6.28318;if(d<-3.14159)d+=6.28318;return d};
import {comMov,loadMov,pisouMov} from './mov.js';import {comLanterna} from './lanterna.js';import {comCorpo,loadAnim} from './corpo.js';
/* corpos que saíram de cena: devolve os esqueletos e malhas próprias deles à placa de vídeo */
const vivos=new Set();export const solta=()=>{for(const a of[...vivos]){let r=a.g;while(r.parent)r=r.parent;if(r.isScene)continue;vivos.delete(a);a.m.traverse(o=>{if(o.isSkinnedMesh){o.skeleton.dispose();if(a.o?.ps1)o.geometry.dispose()}});a.mix.stopAllAction()}};
import {truqueEnf,truqueBar,truqueCir} from './golpes.js';
export class Actor{
 constructor(kind,o={}){const src=lib[kind];const s=this.m=SK.clone(src.scene);this.g=new THREE.Group();this.g.add(s);s.scale.setScalar(o.scale||1);this.blood={value:o.blood??0};this.bones={};s.traverse(b=>{if(b.isBone)this.bones[b.name.replace(/[._]/g,'')]=b;if(b.isMesh){b.castShadow=true;b.frustumCulled=false;const n=b.material.name;const L={map:b.material.map||null,color:o.colors?.[n]??o.tint??b.material.color},v=o.veste?.[n];b.material=ps1(v?new THREE.MeshPhongMaterial({...L,shininess:16,specular:new THREE.Color(.14,.14,.14)}):new THREE.MeshLambertMaterial(L),{blood:this.blood,pele:!o.ps1&&n==='Skin',pix:o.ps1&&(o.pinta?o.pinta[n]:n)});b.material.userData.n=n;if(o.ps1){/* faces retas, sem alisar */const g=b.geometry,k=g.clone();k.setAttribute('normal',g.userData.n0);b.geometry=k}if(v)veste(b.material,...v)}});
  this.mix=new THREE.AnimationMixer(s);this.a={};for(const c of src.animations){const a=this.mix.clipAction(c);this.a[c.name.split('|').pop()]=a}
  if(o.corpo)poeCorpo(this,o.corpo,o.mat());if(o.head){const h=this.bones.Head;this.head=cabeca(o.head);this.g.add(this.head);if(!o.segue)h.scale.setScalar(.001);this.hs=o.hs||1}this.o=o;this.cur=null;vivos.add(this)}
 anim(n,f=.18,rate=1,once){const a=this.a[n];if(!a)return;a.timeScale=rate;if(this.cur===a&&!once)return;a.reset();a.enabled=true;a.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat);a.clampWhenFinished=!!once;a.fadeIn(f).play();if(this.cur&&this.cur!==a)this.cur.fadeOut(f);this.cur=a}
 update(dt){this.pre?.();if(this.sq)for(const[b,q]of this.sq)b.quaternion.copy(q);this.antes?.();this.mix.update(dt);this.encaixa?.();if(this.lean){const B=this.bones;this.sq=[B.Torso,B.UpperArmL,B.UpperArmR,B.LowerArmL,B.LowerArmR].map(b=>[b,b.quaternion.clone()]);this.bones.Torso.rotateX(this.lean)}this.post?.(dt);this.planta?.();this.balanca?.(dt);if(this.o.segue)this.cabecaPresa();else if(this.head){this.g.updateMatrixWorld(true);const n=this.bones.Neck||this.bones.Head,v=new THREE.Vector3(),q=new THREE.Quaternion(),q2=new THREE.Quaternion();this.bones.Head.getWorldPosition(v);this.g.worldToLocal(v);this.head.position.copy(v);this.head.position.y+=(this.o.hdy??.1)*this.hs;this.head.position.z+=.02;this.head.scale.setScalar(this.hs*1.08);this.head.rotation.set(this.hx||0,this.hy||0,this.hz||0,'YXZ')}}
 /* a cabeça e o véu giram juntos, pela base do pescoço */cabecaPresa(){const s=this.o.scale||1,h=this.head,b=this.bones.Head,v=this._v??=new THREE.Vector3(),q=this._q??=new THREE.Quaternion();this.g.updateMatrixWorld(true);h.rotation.set(this.hx||0,this.hy||0,this.hz||0,'YXZ');b.getWorldPosition(v);this.g.worldToLocal(v);h.position.fromArray(this.o.segue).multiplyScalar(s).applyQuaternion(h.quaternion).add(v);h.scale.setScalar(s);this.g.getWorldQuaternion(q).multiply(h.quaternion);b.quaternion.copy(b.parent.getWorldQuaternion(this._p??=new THREE.Quaternion()).invert().multiply(q));b.updateMatrixWorld(true)}
}
export const mkHelena=()=>comCorpo(comLanterna(new Actor('helena',{scale:.9,ps1:1,colors:{LimeGreen:'#2f5f86',Red:'#4a2917',Gold:'#c9a44a',Brown:'#5a3320'}})));
export const mkWoman=()=>mkMulher({blood:.4});
export const mkPatient=()=>new Actor('enfermeiro',{scale:.97,blood:.74,head:'enf2',hs:1.2,tint:'#9ea595',colors:{Skin:'#8f8771',Tie:'#9ea595'}});
/* Tomé: o menino que sobrou. Trinta anos, vinte e dois deles trancado */
export const mkTome=()=>barbudo(new Actor('enfermeiro',{scale:.93,ps1:1,blood:.18,pinta:{Skin:'TPele',Suit:'Pij',Tie:'Pij',White:'Pij',Hair:'TCab',Eyebrows:'Gold',Eye:'Brown',DarkBrown:'Pano',Grey:'Pano',Black:'Pano'},colors:{Skin:'#b89a80',Suit:'#8b9290',Tie:'#8b9290',White:'#a9aca2',Hair:'#4a4238',Eyebrows:'#3a332b',DarkBrown:'#8a6d58',Grey:'#8a6d58',Black:'#8a6d58',Eye:'#1c1612'}}));
/* barba e cabelo que ninguém corta há anos: mechas presas ao osso da cabeça */
function barbudo(a){const rm=[];let sk;a.m.traverse(o=>{if(!o.isMesh)return;const n=o.material.userData.n;if(/Pistol|^Cube204/.test(o.name)||/Pistol/.test(o.parent?.name||'')||n==='Eye')rm.push(o);if(n==='Skin')sk=o});for(const o of rm)o.removeFromParent();
 addFace(a,'t');const H=a.bones.Head,p=[],ix=[],tufo=(x,y,z,dx,dy,dz,w,ax,az)=>{const i=p.length/3;p.push(x-w*ax,y,z-w*az,x+w*ax,y,z+w*az,x+dx*.55-w*.8*ax,y+dy*.55,z+dz*.6-w*.8*az,x+dx*.55+w*.8*ax,y+dy*.55,z+dz*.6+w*.8*az,x+dx,y+dy,z+dz);ix.push(i,i+2,i+1,i+1,i+2,i+3,i+2,i+4,i+3)};
 for(let r=0;r<3;r++)for(let k=-5;k<=5;k++){const t=k/5,c=Math.cos(t*1.35),s=Math.sin(t*1.35);tufo(s*(.078-r*.008),1.605-r*.03+Math.abs(t)*.055,.045+c*(.098-r*.012),s*.012+rnd(-.006,.006),-rnd(.045,.075)*(1.1-Math.abs(t)*.45),.004+c*.012,.013,c,-s)}
 for(const s of[-1,1])for(let k=0;k<6;k++){const t=k/5;tufo(s*(.1+.006*Math.sin(t*3)),1.72,.075-t*.12,s*rnd(.004,.016),-rnd(.13,.2)-(t>.4?.05:0),-.008-t*.02,.012,.1,1)}for(let k=0;k<7;k++)tufo(-.08+k*.027,1.68+(k&1)*.01,-.078,rnd(-.02,.02),-rnd(.11,.22),-.012,.014,1,0);
 for(const[x,l]of[[-.055,.075],[-.02,.05],[.035,.085],[.062,.07]])tufo(x,1.79,.155,x*.12,-l,.018,.011,1,0);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const q=new THREE.Mesh(g,ps1(new THREE.MeshLambertMaterial({color:'#4a4036',side:2}),{blood:{value:0},pix:'TCab'})),bi=sk.skeleton.bones.indexOf(H);q.matrixAutoUpdate=false;q.matrix.copy(sk.skeleton.boneInverses[bi]).multiply(sk.bindMatrix);q.frustumCulled=false;q.castShadow=true;H.add(q);return a}
/* ---------- Helena ---------- */
export class Player{
 constructor(G){this.G=G;this.act=addFace(mkHelena());G.scene.add(this.act.g);this.p={x:4,z:2};this.h=0;this.hp=3;this.st=1;this.panic=0;this.state='livre';this.step=0;this.light=true;this.noise=0;this.breath=1;this.v=0;this.idle=0;this.act.corpo.passo=()=>this.pisa()}
 /* o som nasce do pé que pousa na animação */pisa(){const G=this.G,run=this.v>1.95,snk=this.snk,K=this.act.corpo;if(this.state!=='livre')return;K.lado=!K.lado;A.play('step'+(Math.random()*5|0),{v:run?.75:snk?.1:this.tired?.42:.34,rate:(run?1.06:.97)*(K.lado?1:.95),x:this.p.x,z:this.p.z,r:30});if(this.tired&&K.lado&&!run)A.arrasto?.(.22,{x:this.p.x,z:this.p.z,r:14,v:.12,f:1500,q:1.4});G.steps?.(this)}
 put(x,z,h){this.p.x=x;this.p.z=z;if(h!==undefined)this.h=h;this.sync()}
 sync(){this.act.g.position.set(this.p.x,this.y||0,this.p.z);this.act.g.rotation.y=this.h}
 get ctl(){return this.state==='livre'&&!this.porta}
 /* a coragem segura a subida; com medo alto, a calma demora mais */addPanic(v){if(v>0)v*=this.G.medo.freio;else v*=[1,.7,.4,.4][this.G.medo.nv];this.panic=clamp(this.panic+v,0,1)}
 update(dt){const G=this.G,I=G.input,W=G.W;this.noise=0;let mv=0,run=false,snk=false,dir=0;
  if(this.porta&&this.state!=='livre')this.porta=null;if(this.porta)G.naPorta(dt);
  else if(this.state==='livre'){let m=I.mag,a=I.ang;
   run=I.run&&m>.3;snk=I.sneak||(I.stick&&m<.45);
   if(m>.12){mv=1;dir=a;if(this.st<=0)this.tired=true;const nv=G.medo.nv,q=G.time;
    /* fôlego: cheia corre solta, abaixo de um terço ofega, no zero se arrasta */let sp=this.tired?(snk?.75:1.15):run?(this.st<.35?2.55:2.85):snk?.82:1.36;if(this.por>0){/* empurrar a porta segura o passo */this.por-=dt;sp=Math.min(sp,run?1.5:.8)}if(this.hp===1)sp*=.95;if(this.tired)run=false;
    /* medo alto: as pernas não obedecem direito */if(nv>1){a+=Math.sin(q*1.9)*Math.sin(q*.83+1)*(run?.34:.16)*(nv-1);sp*=1+Math.sin(q*3.1)*.05*(nv-1)}
    if(this.sed>0){this.sed-=dt;sp*=.74;run=run&&sp>1.5}if(this.trop>0){this.trop-=dt;sp=Math.min(sp,.7)}/* peso: demora a pegar o ritmo e faz a curva por dentro */const df=aang(this.h,a),vr=Math.abs(df);/* meia-volta: freia, gira e arranca de novo */if(vr>1.1)sp*=lerp(1,.42,clamp((vr-1.1)/1.2,0,1));this.v=lerp(this.v,sp,1-Math.exp(-dt*(sp>this.v?3.6:vr>1.1?9:6)));const gm=(this.v>1.9?6.2:8.5)*dt;this.h+=clamp(df*(1-Math.exp(-dt*(this.v>1.9?6.5:8.5))),-gm,gm)}
   else this.v=lerp(this.v,0,1-Math.exp(-dt*7.5))}
  else this.v=0;
  if(run&&mv&&this.state==='livre')this.st=Math.max(0,this.st-dt/15);else this.st=Math.min(1,this.st+dt/(this.state==='escondida'?5.5:this.v<.2?6.5:9.5)/(this.hp===1?1.3:1));if(this.st<=0)this.tired=true;if(this.st>.4)this.tired=false;
  if(this.tired&&!this.tl){this.tl=1;if(!G.F.tutF2){G.F.tutF2=1;G.say('Não... consigo... respirar.',2.6)}}if(!this.tired)this.tl=0;
  A.ofega(this.state==='cena'||G.dead||this.hold?0:this.tired?1:clamp((.55-this.st)/.45,0,.85));
  /* o corpo acompanha: curvada, ombros subindo */this.cs=lerp(this.cs||0,this.tired?1:Math.max(this.sed>0?.6:0,clamp((.4-this.st)/.4,0,.55)),1-Math.exp(-dt*3));this.act.cansa=this.cs;
  if(this.v>.05&&this.state==='livre'){const ox=this.p.x,oz=this.p.z;this.p.x+=Math.sin(this.h)*this.v*dt;this.p.z+=Math.cos(this.h)*this.v*dt;W.push(this.p,.31);const md=Math.hypot(this.p.x-ox,this.p.z-oz);if(md<this.v*dt*.3)this.stuck=(this.stuck||0)+dt;else this.stuck=0;
   this.step+=md;this.md=md/Math.max(dt,.001);const stride=run?1.1:snk?.62:.72;if(this.step>stride){this.step=0;this.noise=run?(this.tired?8:10):snk?0:3.2;
    /* apavorada e correndo, tropeça */if(run&&G.medo.nv>1&&!(this.trop>0)&&Math.random()<[0,0,.05,.13][G.medo.nv]*(this.st<.35?1.6:1)){this.trop=.55;this.noise=9;this.act.tropeca();A.play('hit6',{v:.35,rate:1.3});A.play('hurt1',{v:.35,rate:1.25});if(!G.F.tutT){G.F.tutT=1;G.say('Minhas pernas não obedecem...',2.4)}}}}
  this.snk=snk;if(this.state==='livre'||this.state==='entrando'||this.state==='saindo')this.corpo(dt,snk)
  /* pânico: perto dele sobe, longe dele desce */const N=G.nurse;let d=99;if(N.on){d=Math.hypot(N.p.x-this.p.x,N.p.z-this.p.z);const see=d<13&&W.los(N.p.x,N.p.z,this.p.x,this.p.z);this.addPanic(dt*(N.state==='caca'?(see?.05:.028):see?.075:d<6?.03:-.014))}else this.addPanic(-dt*.03);if(this.state==='escondida'&&d>5)this.addPanic(-dt*.03);this.panic=clamp(this.panic,0,1);this.nd=d;
  this.sync();if(!G.cine?.on)this.act.face.tick(dt);this.act.blood.value=lerp(this.act.blood.value,[.8,.62,.4,this.G.stain||0][this.hp],dt*2);this.act.update(dt)}
 /* o que o corpo mostra: ritmo, medo, ferida, para onde ela olha */
 corpo(dt,snk){const G=this.G,N=G.nurse,K=this.act.corpo,W=G.W;const real=this.state==='entrando'||this.state==='saindo'?this.vz||0:this.porta?this.md||0:this.v>.05?Math.min(this.v,Math.max(this.md||0,this.v*.45)):0;K.vira=lerp(K.vira,aang(this.hv??this.h,this.h)/Math.max(dt,.004),1-Math.exp(-dt*10));this.hv=this.h;K.medo=clamp(this.panic*1.05+(N.on&&this.nd<7?.25:0),0,1);K.fere=this.hp===1?1:this.hp===2?.35:0;K.cansa=this.cs||0;
  /* correndo dele, espia por cima do ombro; parada, olha o que dá para usar ou o que a assusta */let o=null;if(N.on&&this.nd<16){const v=(this.ve=(this.ve||0)+dt);if(this.v>1.8&&N.state==='caca'){if(v%3.4<.75)o={x:N.p.x,y:1.6,z:N.p.z,tras:1}}else if(this.nd<11&&W.los(N.p.x,N.p.z,this.p.x,this.p.z))o={x:N.p.x,y:1.6,z:N.p.z}}
  if(!o&&G.tg&&this.v<1.2){const t=G.tg,d=t.door||t.hide||t;o={x:d.x,y:t.door?1.05:t.hide?1:t.y??1,z:d.z}}K.olha=o;this.act.loco(real,snk,dt)}
 /* esbarrou num móvel: o corpo cede para o lado contrário e o passo falha */
 esbarra(nx,nz,f){if(this.esT>this.G.time-.7)return;this.esT=this.G.time;const c=Math.cos(this.h),s=Math.sin(this.h),lado=nx*c-nz*s,fr=nx*s+nz*c;this.act.esbarra(lado,fr,f);this.trop=Math.max(this.trop||0,.16+f*.26);this.v*=.45;if(f>.6)A.play('hurt1',{v:.16+f*.1,rate:1.35})}
 /* alcança com a mão; o que está baixo faz ela se curvar */
 usa(x,y,z){const a=this.act;this.h=Math.hypot(x-this.p.x,z-this.p.z)>.15?Math.atan2(x-this.p.x,z-this.p.z):this.h;if(y<.72)a.gesto('ajoelha',{d:.95,i:1.2,r:.8,e:.3,s:.35});a.alcanca(x,clamp(y,.15,1.75),z,y<.72?.9:.65)}
}

/* ritmo de todos os perseguidores: na mesma proporção dela, que segue só um pouco mais rápida */const RIT=.7;
/* ---------- O Enfermeiro ---------- */
const HUM=1.15;
export class Nurse{
 make(){return mkNurse()}
 truque(dt,s,d){return truqueEnf(this,dt,s,d)}
 constructor(G){this.G=G;this.act=this.make();G.root.add(this.act.g);const L=this.act.light;this.lt={room:null,x:0,y:1.2,z:0,color:new THREE.Color(L.c),i:L.i,d:L.d,fl:.15,on:false,k:1,foe:1};G.W.lights.push(this.lt);this.act.g.visible=false;this.p={x:0,z:0};this.h=0;this.on=false;this.state='fora';this.t=60;this.see=0;this.path=null;this.step=0;this.mem={};this.sp=0;this.hi=0;this.ht=2;this.lost=0}
 dist(){const p=this.G.pl.p;return Math.hypot(p.x-this.p.x,p.z-this.p.z)}
 /* aparece longe, fora da tela */
 spawn(far=12,at){const P=this.G.pl.p;let b=at;if(!b){const c=Object.entries(POINTS).filter(([r])=>r!==this.G.room&&!this.G.W.vis.has(r)&&this.reach(POINTS[r])).map(([r,q])=>q);const ok=c.filter(q=>Math.hypot(q[0]-P.x,q[1]-P.z)>far);b=pick(ok.length?ok:c.length?c:[POINTS.ce])}this.p.x=b[0];this.p.z=b[1];this.on=true;this.act.g.visible=true;this.state='ronda';this.t=rnd(45,75)+this.G.heat*8;this.path=null;this.see=0;this.act.anim('Walk',0)}
 reach(q){const l=this.G.pl.p;return !!this.G.W.path(q[0],q[1],l.x,l.z)}
 leave(){if(this.on)this.G.saiuHab?.();this.on=false;this.aH=null;this.pas=null;this.fl=this.sus=this.cD=null;this.cos=0;this.saw=false;this.escuro=this.alto=this.mir=0;this.ga=null;if(this.act)this.act.gancho=null;this.act.g.visible=false;this.state='fora';this.t=Math.max(20,rnd(38,64)-this.G.heat*4);this.see=0}
 go(x,z){this.goal=[x,z];this.path=this.G.W.path(this.p.x,this.p.z,x,z);this.pi=1;return !!this.path}
 hear(x,z,r){if(!this.on||this.state==='caca'||this.state==='agarra'||this.state==='tonto'||this.state==='cena')return;const d=Math.hypot(x-this.p.x,z-this.p.z);const wall=this.G.W.los(this.p.x,this.p.z,x,z)?1:.72;if(d<r*wall*this.G.hearK){if(this.state!=='investiga')A.play(pick(['growl1','growl3']),{x:this.p.x,z:this.p.z,v:.8,rate:.62,r:18});this.state='investiga';this.t=12;this.go(x+rnd(-.6,.6),z+rnd(-.6,.6))}}
 chase(){if(this.state==='caca')return;this.wind=this.state==='tonto'?0:1.05;this.state='caca';this.lost=0;this.rp=0;this.ct=0;this.G.onChase();A.play(pick(['growl2','growl1']),{x:this.p.x,z:this.p.z,v:1.2,rate:.55,r:24});A.play('hit6',{v:.7})}
 move(dt,sp){const W=this.G.W;sp*=RIT;this.sp=lerp(this.sp,sp,1-Math.exp(-dt*3.6));if(!this.path||this.pi>=this.path.length)return false;
  /* atalho: segue reto até o ponto mais longe que der */while(this.pi<this.path.length-1&&W.walkable(this.p.x,this.p.z,...this.path[this.pi+1]))this.pi++;const q=this.path[this.pi],dx=q[0]-this.p.x,dz=q[1]-this.p.z,d=Math.hypot(dx,dz);if(d<.22){this.pi++;return this.pi<this.path.length}this.h+=aang(this.h,Math.atan2(dx,dz))*(1-Math.exp(-dt*7));
  for(const D of W.doors){const e=Math.hypot(D.x-this.p.x,D.z-this.p.z);if(e<1.25&&!D.locked&&D.want<.5&&cruza(D,this.p,this.path,this.pi)){const c=this.state==='caca';this.G.openDoor(D,this.p,c);if(D.chv>0){D.chv=D.trc=0;A.play('key2',{x:D.x,z:D.z,v:.8})}this.act.faz(c?'soca':'abre',c?{r:1.5,i:.12,d:.6}:{r:1.5,i:.25,d:1});this.wait=c?.95:.55}/* atravessou: bate a porta atrás de si */const l=ladoDe(D,this.p.x,this.p.z);if(e<.8&&D.want>.5){if(this.pas!==D){this.pas=D;this.pl0=e>.3?l:-ladoDe(D,q[0],q[1])}}else if(this.pas===D&&e>.98){this.pas=null;if(l!==this.pl0&&this.on){if(this.state!=='caca'){if(!this.G.naFolha(D,this.G.pl.p.x,this.G.pl.p.z,.4))this.G.closeDoor(D,2.4)}else if(this.aoPassar(D)){this.wait=.5;this.act.faz('abre',{r:1.9,i:.3,d:.5})}}}}
  if(this.wait>0){this.wait-=dt;this.sp*=.6}const s=Math.min(this.sp*dt,d);this.p.x+=dx/d*s;this.p.z+=dz/d*s;this.step+=s;if(pisou(this.act)){this.step=0;this.pes(sp>2.5,{x:this.p.x,z:this.p.z,r:sp>2.5?24:19,occ:W.roomAt(this.p.x,this.p.z)===this.G.room?0:900});if(this.G.heat>1&&Math.random()<.4)this.G.footprint(this.p.x,this.p.z,this.h)}return true}
/* na caçada, bate e tranca a porta por onde passou */aoPassar(D){return this.G.trancaAtras(D)||this.G.bateAtras(D)}
 /* bota pesada, perna de ferro que arrasta, chaves */
 pes(run,o){const k=this.pk=!this.pk;A.play('hstep'+(5+(Math.random()*3|0)),{...o,v:run?1.9:1.45,rate:k?.74:.62});if(k){A.play('metal2',{...o,v:run?.5:.34,rate:1.5,dur:.3});if(!run)A.arrasto(.42,{...o,v:.55,f:1900,q:2.4,delay:.22})}A.play('jingle',{...o,v:.5,rate:rnd(.95,1.2)})}
 canSee(){const P=this.G.pl;if(P.state==='escondida')return 0;const d=this.dist(),W=this.G.W;const R=(P.light?12.5:8.5)*(this.G.seeK);if(d>R)return 0;const a=Math.abs(aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z)));if(a>(this.state==='caca'?1.5:1)&&d>1.5)return 0;if(!W.los(this.p.x,this.p.z,P.p.x,P.p.z))return 0;return clamp(1.25-d/R,.25,1)}
 /* ela está entrando num esconderijo: o que ele percebe dali? (corr = com pressa) */
 percebe(h,corr){const P=this.G.pl,p=P.p,x=p.x,z=p.z,v=P.v,st=P.state;if(!this.on||['agarra','tonto','cena','lamento'].includes(this.state))return 0;p.x=h.out[0];p.z=h.out[1];P.v=Math.max(v,corr?1.8:1);P.state='livre';const s=this.canSee();p.x=x;p.z=z;P.v=v;P.state=st;return s}
 /* viu, sentiu ou farejou ela entrar: vai direto naquele esconderijo e abre */
 flagra(h){this.fl=h;this.flA=0;this.rp=0;this.see=1;this.saw=true;this.sus=null;this.sq=null;this.escuro=0;this.last=[...h.out];if(this.state!=='caca'){this.state='ronda';this.chase();this.wind=.45}this.lost=0}
 /* viu só um pedaço: vem conferir, começando por ali */
 desconfia(h){if(this.state==='procura'||this.state==='tocaia')return;this.sus=h;this.state='investiga';this.t=12;this.go(...h.out);A.play('growl3',{x:this.p.x,z:this.p.z,v:.9,rate:.62,r:20})}
 vaiNela(dt){const G=this.G,P=G.pl,h=this.fl;this.lost=0;if(P.state!=='escondida'||P.hide!==h){/* ela saiu antes: a caçada continua de onde ela saiu */this.fl=null;this.saw=false;this.last=[P.p.x,P.p.z];this.rp=0;return}
  if(this.wind>0){this.wind-=dt;this.sp=0;this.h+=aang(this.h,Math.atan2(h.x-this.p.x,h.z-this.p.z))*Math.min(1,dt*7);return}
  if(!this.flA){if((this.rp-=dt)<=0){this.rp=.6;if(!this.go(...h.out)){this.fl=null;this.lost=9;return}}const go=this.move(dt,G.chaseV);if(!go||Math.hypot(h.out[0]-this.p.x,h.out[1]-this.p.z)<.3)this.flA=.001;return}
  /* chegou: um instante parado na frente, e abre */const o=this.flA;this.flA+=dt;this.sp=0;this.h+=aang(this.h,Math.atan2(h.x-this.p.x,h.z-this.p.z))*Math.min(1,dt*9);if(o<.5&&this.flA>=.5){this.act.faz('abre',{r:1.5,i:.35,d:.95});G.revista(h);A.play('creak2',{x:h.x,z:h.z,v:.8,rate:1.2})}if(this.flA>1.05){this.fl=null;this.saw=false;A.play('dopen2',{x:h.x,z:h.z,v:1,rate:.9});G.pulled(h)}}
 update(dt){const G=this.G,P=G.pl,W=G.W;if(this.state==='cena'){this.act.update(dt);this.sync();return}
  if(!this.on){if(G.active&&P.state!=='cena'){this.t-=dt;if(this.t<=0)this.spawn()}return}
  this.t-=dt;const s=this.canSee(),d=this.dist();if(this.state!=='agarra'&&this.state!=='tonto'&&this.truque(dt,s,d)){this.pose(dt);this.sync();this.act.update(dt);return}
  if(P.noise)this.hear(P.p.x,P.p.z,P.noise);
  switch(this.state){
   case'ronda':{if(this.volta>0&&(this.volta-=dt)<=0&&P.state==='escondida'){this.vt=1;this.state='procura';this.t=rnd(3,5);this.sr=P.hide.room;this.sq=[{fake:1,out:P.hide.out}];this.si=0;this.sg=0;this.rv=0;break}if(!this.path||this.pi>=this.path.length){this.pw=(this.pw??0)-dt;this.sp=0;if(this.pw<0){this.pw=rnd(1,2.6);if(G.planoHab(this))break;/* ronda inteligente: tende a passar perto dela */const c=Object.entries(POINTS).filter(([,q])=>this.reach(q)).map(([r,q])=>[Math.hypot(q[0]-P.p.x,q[1]-P.p.z)+rnd(0,16-G.heat*1.5),q]).sort((a,b)=>a[0]-b[0]);const q=pick(c.slice(0,3))?.[1];if(q)this.go(q[0]+rnd(-.5,.5),q[1]+rnd(-.5,.5))}}else this.move(dt,1.45);
     this.ht-=dt;if(this.ht<=0){this.ht=HUM;const n=G.S.hino;const i=this.hi++%(n.length+3);if(i<n.length)A.hum(n[i],{x:this.p.x,z:this.p.z,r:15})}
     if(this.t<=0&&!W.vis.has(W.roomAt(this.p.x,this.p.z))&&d>9)this.leave();break}
   case'arma':{G.armaTick(this,dt);break}
   case'investiga':{const go=this.move(dt,2.1);if(!go){this.state='procura';this.t=rnd(6,9);this.sq=null;this.sr=W.roomAt(this.p.x,this.p.z)}break}
   case'procura':{/* vasculha a sala; esconderijo repetido ele abre */if(!this.sq){const r=this.sr,L=this.last||[this.p.x,this.p.z],pt=h=>Math.hypot(h.out[0]-L[0],h.out[1]-L[1]);/* começa pelo mais perto de onde a perdeu *//* e pelo que ela costuma usar */const hs=W.hides.filter(h=>h.room===r&&!h.arm).sort((a,b)=>pt(a)-pt(b)-(G.sabe(a)-G.sabe(b))*2.5);this.sq=[];const mine=P.state==='escondida'&&P.hide;for(const h of hs){let c=G.chanceHab(h,clamp(1-pt(h)/5,0,1),h===this.sus);if(h===mine&&this.saw)c=1;if(Math.random()<c)h===mine&&this.saw?this.sq.unshift(h):this.sq.push(h)}this.sus=null;if(!this.sq.length&&hs.length)this.sq.push({fake:1,out:pick(hs).out});this.si=0;this.sg=0;this.rv=0}
     const h=this.sq[this.si];if(!h){if(this.t<=0){this.state='ronda';this.t=Math.min(this.t,0)+rnd(14,26);this.path=null;this.saw=false;/* finge que foi: às vezes volta, na ponta do pé, para o meio da sala */this.volta=P.state==='escondida'&&!this.vt&&Math.random()<G.chanceVolta()?rnd(6,11):0;this.vt=0}else{this.sp=0;this.h+=Math.sin(G.time*1.7)*dt*1.4}break}
     if(!this.sg){this.sg=1;this.go(...h.out)}if(!this.move(dt,this.saw?2.4:1.5)){this.sg+=dt;this.sp=0;if(!h.fake&&this.sg>1.95&&!this.rv){this.rv=1;this.act.faz('abre',{r:1.3,i:.35,d:1.1});G.revista(h);A.play('creak2',{x:h.x,z:h.z,v:.7});if(!G.F.habB&&!this.si&&P.state==='escondida'&&P.hide!==h&&h.room===G.room&&(G.hab().t[h.type]||0)>=1.1&&h.type===G.favorito()){G.F.habB=1;G.say(`${G.cap===2?'Ela':'Ele'} abre primeiro ${PL[h.type]}. É onde eu sempre me escondo.`,4)}}if(h.x!==undefined)this.h+=aang(this.h,Math.atan2(h.x-this.p.x,h.z-this.p.z))*dt*5;if(this.sg>(h.fake?2.2:2.6)){if(!h.fake){A.play('dopen2',{x:h.x,z:h.z,v:1,rate:.9});if(P.state==='escondida'&&P.hide===h){this.saw=false;G.pulled(h);return}}this.si++;this.sg=0;this.rv=0;this.t=Math.max(this.t,1.5)}}break}
   case'caca':{if(this.fl){this.vaiNela(dt);break}this.ct=(this.ct||0)+dt;if(s>0){this.lost=0;this.last=[P.p.x,P.p.z];this.lh=P.h}else this.lost+=dt;this.rp-=dt;if(this.rp<=0){this.rp=.22;let q=this.last;if(this.lost<1.1)q=[P.p.x,P.p.z];if(P.state==='escondida')q=this.last;if(q)this.go(...q)}
     if(this.wind>0){/* ele para, inclina a cabeça e só então corre */this.wind-=dt;this.sp=0;this.h+=aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z))*dt*6;break}/* depois de 14 s de caçada ele também cansa por um tempo */const can=this.ct%19>14?.86:1;const go=this.move(dt,G.chaseV*can);if(P.state!=='escondida'&&P.state!=='agarrada'&&P.state!=='cena'&&d<.82&&W.los(this.p.x,this.p.z,P.p.x,P.p.z)){G.grab();return}
     if((!go&&this.lost>1.2)||this.lost>7){this.state='procura';this.t=rnd(8,12);this.sr=this.palpite();this.sq=null;G.onLost()}break}
   case'tonto':{this.sp=0;if(this.t<=0)this.chase();break}
   case'agarra':break}
  if(this.state!=='caca'&&this.state!=='tonto'&&this.state!=='agarra'){if(s>0){this.see+=dt*s*2.1;if(this.see>.15&&this.state==='ronda'){this.h+=aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z))*dt*3}if(this.see>=1||d<(this.tc||1.3)){this.see=1;this.last=[P.p.x,P.p.z];this.chase()}}else this.see=Math.max(0,this.see-dt*.5)}
  /* escondida: se ele estiver colado e ela respirar, ele percebe */if(P.state==='escondida'&&this.state!=='caca'&&this.state!=='agarra'){if(d<2.6&&!P.hold){this.ear=(this.ear||0)+dt*(.3+P.panic*.32);if(this.ear>1&&this.state!=='agarra'){this.ear=0;this.state='procura';this.sq=[P.hide];this.si=0;this.sg=0;this.rv=0;this.t=6;this.saw=true;A.play('growl3',{x:this.p.x,z:this.p.z,v:1,rate:.6})}}else this.ear=Math.max(0,(this.ear||0)-dt*.4)}
  this.pose(dt);this.sync();this.act.update(dt)}
 /* em que sala ela deve ter entrado: a do esconderijo, se ele vinha logo atrás; senão, a que ficava no rumo da corrida dela */
 palpite(){const W=this.G.W,P=this.G.pl;if(this.saw&&P.state==='escondida'&&P.hide)return P.hide.room;const L=this.last;if(L&&this.lh!==undefined)for(const k of[1.8,1]){const x=L[0]+Math.sin(this.lh)*k,z=L[1]+Math.cos(this.lh)*k,r=W.roomAt(x,z);if(r&&W.walkable(L[0],L[1],x,z)&&W.hides.some(h=>h.room===r))return r}const r=W.roomAt(this.p.x,this.p.z);return this.G.salaHab(r,L)||r}
 /* o corpo novo: o clipe anda, a camada dele faz o resto */
 modo(){const s=this.state,a=this.act;a.modo=s==='lamento'?'urro':s==='caca'?(this.wind>0?'urro':'caca'):s==='agarra'?'agarra':s==='procura'||s==='investiga'?'procura':s==='fareja'?'fareja':'ronda';a.v=this.sp;a.alvo=s==='caca'||s==='agarra'||this.see>.12?this.G.pl.p:null}
 pose(){this.modo();const a=this.act;if(this.state==='tonto')a.anim('HitRecieve_2',.1,.6);else if(this.state==='agarra')a.anim('Idle_Neutral',.12,1);else if(this.sp>2.2){a.rit=this.sp/3.7;a.anim('Run',.15,a.rit)}else if(this.sp>.2){a.rit=this.sp/1.75;a.anim('Walk',.25,a.rit)}else a.anim('Idle_Neutral',.3,.8)}
 sync(){this.act.g.position.set(this.p.x,this.y||0,this.p.z);this.act.g.rotation.y=this.h;const r=this.G.W.roomAt(this.p.x,this.p.z);const L=this.lt;L.x=this.p.x+Math.sin(this.h)*.65;L.z=this.p.z+Math.cos(this.h)*.65;L.y=this.act.light.y||.95;L.room=r;L.on=(this.on||this.state==='cena')&&!this.escuro;if(this.act.fogo)this.act.fogo.visible=!this.escuro;this.act.g.visible=this.on||this.state==='cena'?(!r||this.G.W.vis.has(r)):false}
}

/* A Baronesa: cega, desliza sem passos. Percebe movimento e respiração; quem para e prende o ar some para ela. */
export class Baroness extends Nurse{
 make(){return mkBaroness()}
 aoPassar(D){return this.G.bateAtras(D)}
 truque(dt,s,d){return truqueBar(this,dt,s,d)}
 constructor(G){super(G);this.bx=0}
 leave(){super.leave();this.den=0;this.t=Math.max(14,rnd(24,42)-this.G.heat*3)}
 quiet(){const P=this.G.pl;return P.v<.2&&P.hold}
 canSee(){const G=this.G,P=G.pl,W=G.W;if(P.state==='escondida')return 0;const d=this.dist();if(this.quiet())return d<.7?1:0;if(this.calm>0&&P.v<1.8)return 0;if(P.v<.2)return d<3&&W.los(this.p.x,this.p.z,P.p.x,P.p.z)?.35:0;const R=(P.v>1.8?13:P.v>1.05?9.5:5)*G.seeK;if(d>R||!W.los(this.p.x,this.p.z,P.p.x,P.p.z))return 0;return clamp(1.2-d/R,.25,1)}
 move(dt,sp){return super.move(dt,sp*(sp>2.5?.97:.9))}
 /* pé descalço na pedra, corrente e a cauda do vestido arrastando */
 pes(run,o){A.play('step'+(Math.random()*5|0),{...o,v:run?1.5:1,rate:.6});A.arrasto(run?.5:.85,{...o,v:run?1:.75,f:620,q:.7});if(this.pk=!this.pk)A.play('jingle',{...o,v:run?.6:.32,rate:.5})}
 /* na caçada ela não atravessa sala acesa: para na entrada e as luzes morrem uma por uma, até alguém acender de novo */
 apaga(dt){const G=this.G,r=G.W.roomAt(this.p.x,this.p.z);if(this.state!=='caca'||this.fl||this.wind>0||!G.active||!r||(this.apT=(this.apT||0)-dt)>0)return;this.apT=.35;if(G.pl.state==='escondida'&&!this.saw&&r!==G.room)return;const t=G.apagaSala(r);if(t){this.wind=t;this.apT=3.2;A.play('ghost',{x:this.p.x,z:this.p.z,v:1,rate:1.35,r:22});if(G.W.vis.has(r))G.pl.addPanic(.04)}}
 update(dt){const G=this.G,P=G.pl;this.calm=Math.max(0,(this.calm||0)-dt);this.tc=this.quiet()?.75:1.3;/* passos correndo denunciam, mesmo atrás da parede */if(this.state==='caca'&&P.state==='livre'&&P.v>2.4&&this.dist()<13){this.lost=Math.min(this.lost,.6);this.last=[P.p.x,P.p.z]}if(this.on&&this.state!=='cena'){this.apaga(dt);/* caixinha de música */this.bt=(this.bt||0)-dt;if(this.bt<=0&&this.state!=='caca'){this.bt=.42;const m=[4,2,4,7,5,4,-1,3,2,3,5,4,2,-1,-1,-1];const n=m[this.bx++%m.length];if(n>=0)A.box(n,{v:.9*(1-.5*Mus.near),x:this.p.x,z:this.p.z,r:19,occ:G.W.roomAt(this.p.x,this.p.z)===G.room?0:1500})}
   const d=this.dist();if(this.state==='ronda'&&d>6)this.den=0;if(this.state==='caca'&&!(this.wind>0)&&this.quiet()&&d>1.1&&P.state==='livre'&&(this.den||0)<3){this.state='fareja';this.see=0;this.t=rnd(3.8,6.2);this.go(P.p.x,P.p.z);A.play('ghost',{x:this.p.x,z:this.p.z,v:1.1,rate:.8,r:20});if(!G.F.tutB){G.F.tutB=1;G.say('Ela me perdeu. Não se mexa.')}}
   if(this.state==='fareja'){this.t-=dt;if(d>1.45)this.move(dt,1.15);else this.sp=0;this.h+=aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z))*dt*3;const s=this.canSee();if(s>0){this.see=(this.see||0)+dt*2.4;if(this.see>.5){this.den=(this.den||0)+1;this.chase();this.wind=.55}}if(P.state==='escondida'){this.state='procura';this.sr=G.W.roomAt(this.p.x,this.p.z);this.sq=null;this.t=6}else if(this.t<=0&&this.state==='fareja'){this.state='ronda';this.t=rnd(5,10);this.see=0;this.calm=5;this.path=null;this.pw=0;const c=Object.values(POINTS).filter(q=>this.reach(q)).sort((a,b)=>Math.hypot(b[0]-P.p.x,b[1]-P.p.z)-Math.hypot(a[0]-P.p.x,a[1]-P.p.z));if(c[0])this.go(...pick(c.slice(0,4)))}this.pose(dt);this.sync();this.act.update(dt);return}}
  super.update(dt)}
 pose(){this.modo();const a=this.act;a.arms=this.state==='agarra'?1:0;if(this.sp>.2&&this.state!=='agarra'){a.rit=Math.min(2.1,this.sp/1.55);a.anim('Walk',.3,a.rit)}else a.anim('Idle_Neutral',.35,.7);a.alvo=['caca','agarra','fareja'].includes(this.state)?this.G.pl.p:null}
}

/* O Barão: quase cego, nunca corre e nunca cansa. Segue o cheiro do sangue nas mãos de Helena. */
export class Barao extends Nurse{
 aoPassar(D){return this.G.bateAtras(D)}
 truque(dt,s,d){return truqueCir(this,dt,s,d)}
 sync(){super.sync();const a=this.act,k=this.alto||0,g=a.g;g.rotation.order='YXZ';g.rotation.x=k*1.5;a.alto=k;if(k){const q=k*1.05;g.position.x-=Math.sin(this.h)*q;g.position.z-=Math.cos(this.h)*q;g.position.y=lerp(0,(this.hT||3)-.62,k);this.lt.y=(this.hT||3)-.9}}
 make(){const a=mkBarao();a.tique=i=>{if(this.on&&Math.random()<.5)A.play(i%2?'metal1':'pick',{x:this.p.x,z:this.p.z,v:.22,rate:rnd(1.5,2.2),r:12,dur:.2})};return a}
 leave(){super.leave();this.t=Math.max(12,rnd(26,44)-this.G.heat*3)}
 cheiro(){const s=this.G.sangue||0;return s<.12?0:(4+14*s)*this.G.seeK}
 canSee(){const G=this.G,P=G.pl,W=G.W;if(P.state==='escondida')return 0;const d=this.dist();if(d>13||!W.los(this.p.x,this.p.z,P.p.x,P.p.z))return 0;const c=this.cheiro();if(c&&d<c)return clamp(1.3-d/c,.35,1);/* sem sangue: só enxerga de perto e de frente */const R=6*G.seeK,a=Math.abs(aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z)));if(d>R||(a>(this.state==='caca'?1.2:.85)&&d>1.1))return 0;return clamp(.95-d/R,.15,.8)}
 move(dt,sp){return super.move(dt,sp>2.5?[2.2,2.42,2.62][this.G.opt.dif]:sp*.92)}
 /* sapato fino sem pressa e os braços de metal tateando a parede */
 pes(run,o){if(this.alto)return;this.pk=!this.pk;A.play('hstep'+(5+(Math.random()*3|0)),{...o,v:run?1.5:1.15,rate:.94});A.play('metal1',{...o,v:run?.5:.3,rate:rnd(1.3,1.8),dur:.25,delay:.16});if(this.pk)A.play('pick',{...o,v:.4,rate:.8,delay:.3})}
 update(dt){const G=this.G,P=G.pl,W=G.W;if(this.on&&this.state!=='cena'){const d=this.dist(),s=G.sangue||0,R=this.cheiro(),st=this.state;
   /* tosse dentro da máscara */if((this.tos=(this.tos??5)-dt)<0){this.tos=rnd(6,12);if(st!=='caca')A.play('cough',{x:this.p.x,z:this.p.z,v:1,rate:.72,r:20,occ:W.roomAt(this.p.x,this.p.z)===G.room?0:1100})}
   this.act.fareja=R>0&&d<R*1.3&&st!=='caca';
   if((this.fa=(this.fa??1)-dt)<0){this.fa=1.6;if(st==='ronda'||st==='investiga'||st==='procura'){
     if(P.state==='escondida'&&P.hide&&s>.35&&d<R){/* o cheiro entrega o esconderijo */this.state='procura';this.sr=P.hide.room;this.sq=[P.hide];this.si=0;this.sg=0;this.rv=0;this.t=20;this.saw=true}
     else if(P.state==='livre'&&R&&d<R){this.state='investiga';this.t=12;this.go(P.p.x,P.p.z);if(!G.F.tutN){G.F.tutN=1;G.say('Ele está farejando. É o sangue nas minhas mãos.',4)}}}}
   /* mãos limpas: perde o rastro depressa */if(st==='caca'&&!R&&this.lost>1.7&&P.state!=='escondida')this.lost=8;
   if(st==='caca'&&R&&d<R&&P.state==='livre'){this.lost=Math.min(this.lost,.9);this.last=[P.p.x,P.p.z]}
   if(P.state==='escondida'&&s<=.35){this.saw=this.saw&&(st==='procura'||st==='caca');this.ear=Math.max(0,(this.ear||0)-dt*.12)}}
  super.update(dt)}
 pose(){this.modo();const a=this.act;if(this.state==='tonto')a.anim('HitRecieve_2',.1,.6);else if(this.sp>.2&&this.state!=='agarra'){a.rit=this.sp/1.6;a.anim('Walk',.25,a.rit)}else a.anim('Idle_Neutral',.3,.8)}
}

/* A que grita: não mata. Corre até Helena, berra na cara dela, leva o fôlego e some. */
export class Grita{
 constructor(G){this.G=G;const a=this.act=mkGrita();G.root.add(a.g);a.g.visible=false;this.p={x:0,z:0};this.h=0;this.on=false;this.t=80;this.step=0}
 some(){this.on=false;this.act.g.visible=false;this.t=rnd(80,130)-Math.min(30,this.G.heat*4)}
 pronta(){const G=this.G,P=G.pl,N=G.nurse;return G.active&&(G.cap>1||G.heat>1)&&P.state==='livre'&&P.p&&!G.cut&&!G.dead&&!G.ended&&!(N.on&&(N.state==='caca'||N.state==='agarra'||N.state==='tonto'||N.dist()<9))&&!G.medo.v&&!G.ui.open&&!(G.freezeT>0)}
 nasce(){const G=this.G,W=G.W,P=G.pl.p;let b=null;for(let k=0;k<60&&!b;k++){const a=rnd(6.283),d=rnd(8,14),x=P.x+Math.sin(a)*d,z=P.z+Math.cos(a)*d;if(!W.roomAt(x,z)||W.los(x,z,P.x,P.z))continue;const q=W.path(x,z,P.x,P.z);if(!q||q.length<8||q.length>60)continue;b=[x,z]}if(!b)return false;[this.p.x,this.p.z]=b;this.on=true;this.f='vem';this.t=0;this.rp=0;this.g0=1.7;this.act.g.visible=true;A.play('scream1',{x:b[0],z:b[1],v:1.5,rate:.72,r:30,occ:1300});if(!G.F.tutG){G.F.tutG=1;G.say('Tem mais alguém aqui. E está correndo.',3)}return true}
 pes(v){A.play('step'+(Math.random()*5|0),{x:this.p.x,z:this.p.z,r:24,v:1.7,rate:1.45,occ:this.G.W.roomAt(this.p.x,this.p.z)===this.G.room?0:1100})}
 anda(dt,sp){const W=this.G.W;if(!this.path||this.pi>=this.path.length)return false;while(this.pi<this.path.length-1&&W.walkable(this.p.x,this.p.z,...this.path[this.pi+1]))this.pi++;const q=this.path[this.pi],dx=q[0]-this.p.x,dz=q[1]-this.p.z,d=Math.hypot(dx,dz);if(d<.2){this.pi++;return this.pi<this.path.length}this.h+=aang(this.h,Math.atan2(dx,dz))*(1-Math.exp(-dt*11));for(const D of W.doors)if(!D.locked&&D.want<.5&&Math.hypot(D.x-this.p.x,D.z-this.p.z)<1.2&&cruza(D,this.p,this.path,this.pi)){D.chv=0;this.G.openDoor(D,this.p,1)}const s=Math.min(sp*dt,d);this.p.x+=dx/d*s;this.p.z+=dz/d*s;this.v=sp;if(pisou(this.act))this.pes();return true}
 update(dt){const G=this.G,P=G.pl,W=G.W,a=this.act;if(!this.on){if(this.pronta()&&(this.t-=dt)<=0&&!this.nasce())this.t=4;return}
  this.t+=dt;this.v=0;const N=G.nurse,d=Math.hypot(P.p.x-this.p.x,P.p.z-this.p.z);
  if(this.f==='vem'){if((this.g0-=dt)<0){if((this.rp-=dt)<0){this.rp=.3;const q=P.state==='escondida'?P.back:[P.p.x,P.p.z];this.path=W.path(this.p.x,this.p.z,...q);this.pi=1}this.anda(dt,4)}
   const cal=P.state==='escondida';if(cal&&Math.hypot(P.back[0]-this.p.x,P.back[1]-this.p.z)<.6||(!cal&&d<1.05&&P.state==='livre'&&W.los(this.p.x,this.p.z,P.p.x,P.p.z))){this.f='grita';this.t=0;this.h=Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z);A.play('scream2',{v:cal?.8:1.15,dry:1,dur:2.2,rate:1.15});if(cal)P.addPanic(.1);else{/* susto de perto: leva o fôlego e chama o outro */P.addPanic(.26);P.st=Math.min(P.st,.3);P.trop=.9;P.act.gesto('golpe',{e:.03,s:.35,d:.7,r:.5});G.face('mul',.5,'hit1','corre');P.h=Math.atan2(this.p.x-P.p.x,this.p.z-P.p.z);G.freeze(1.15);G.fReset=1;if(N.on)N.hear(P.p.x,P.p.z,40);else N.t=Math.min(N.t,rnd(9,16));if(!G.F.tutH){G.F.tutH=1;G.after(1.6,()=>G.say(G.cap===1?'O grito... ele ouviu.':G.cap===2?'O grito... ela ouviu.':'O grito... ele ouviu.',3))}}}
   else if(this.t>16||P.state==='agarrada'||(N.on&&N.state==='caca'))return this.foge()}
  else if(this.f==='grita'){this.h+=aang(this.h,Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z))*Math.min(1,dt*9);if(this.t>1.35)this.foge()}
  else if(this.f==='foge'){if(!this.anda(dt,4.5)||this.t>6||(this.t>1&&!W.vis.has(W.roomAt(this.p.x,this.p.z))))return this.some()}
  a.modo=this.f==='grita'?'grita':this.v?'corre':'para';a.v=this.v;a.alvo=this.f==='foge'?null:P.p;if(this.v)a.anim('Run',.12,this.v/3.4);else a.anim('Idle_Neutral',.1,1);a.g.position.set(this.p.x,0,this.p.z);a.g.rotation.y=this.h;const r=W.roomAt(this.p.x,this.p.z);a.g.visible=!r||W.vis.has(r);a.update(dt)}
 foge(){const G=this.G;this.f='foge';this.t=0;const c=Object.values(POINTS).map(q=>[Math.hypot(q[0]-this.p.x,q[1]-this.p.z),q]).filter(q=>q[0]>5).sort((x,y)=>x[0]-y[0]);this.path=null;for(const[,q]of c.slice(0,5)){this.path=G.W.path(this.p.x,this.p.z,...q);if(this.path)break}this.pi=1;if(!this.path)this.some()}
}
