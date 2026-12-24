// Corpo da Helena: mistura parada, andar, trote, corrida e agachada pela velocidade; o som do passo sai do pé que toca o chão.
// Por cima vêm olhar, medo, cansaço, ferida, tropeço e a mão que alcança portas e objetos.
import {THREE,clamp,lerp,rnd} from './gfx.js';import {Camada} from './monstros.js';
const V=()=>new THREE.Vector3(),A=V(),B=V(),C=V(),T=V(),X=V(),Y=V(),E=V(),q0=new THREE.Quaternion(),q1=new THREE.Quaternion(),pw=new THREE.Quaternion();
let CL=null,HD=null;
/* lê mdl/anim.bin: quaternions de 16 bits a 30 quadros por segundo */
export async function loadAnim(){const b=await fetch('mdl/anim.bin').then(r=>r.arrayBuffer()),n=new DataView(b).getUint32(0,true);HD=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));CL={};let o=4+n;const nb=HD.bones.length;for(const c of HD.clips){const nq=c.N*nb*4,Q=new Int16Array(b.slice(o,o+nq*2));o+=nq*2;const P=new Float32Array(b.slice(o,o+c.N*36));o+=c.N*36;const t=Float32Array.from({length:c.N},(_,i)=>i/(c.N-1)*c.d),tr=[];HD.bones.forEach((k,j)=>{const v=new Float32Array(c.N*4);for(let f=0;f<c.N;f++)for(let i=0;i<4;i++)v[f*4+i]=Q[(f*nb+j)*4+i]/32767;tr.push(new THREE.QuaternionKeyframeTrack(k+'.quaternion',t,v))});['Body','FootL','FootR'].forEach((k,j)=>{const v=new Float32Array(c.N*3);for(let f=0;f<c.N;f++)for(let i=0;i<3;i++)v[f*3+i]=P[f*9+j*3+i];tr.push(new THREE.VectorKeyframeTrack(k+'.position',t,v))});CL[c.n]=Object.assign(new THREE.AnimationClip(c.n,c.d,tr),{info:c})}}
const giraW=(b,q)=>{b.parent.getWorldQuaternion(pw);b.getWorldQuaternion(q1);b.quaternion.copy(pw.invert().multiply(q.multiply(q1)));b.updateMatrixWorld(true)};
const NM={Walk:['anda',.9],Run:['corre',1],Idle_Neutral:['parada',1],Idle:['parada',1],Interact:['usa',1.5],HitRecieve:['golpe',.9],HitRecieve_2:['golpe',.8]},LOCO=['parada','agacha','anda','trote','corre','furtiva'];
const S=t=>t*t*(3-2*t);
export function comCorpo(a){a.a={};for(const k in CL)a.a[k]=a.mix.clipAction(CL[k]);const w={},K=a.corpo={v:0,ph:0,on:false,olha:null,medo:0,fere:0,cansa:0,vira:0,alc:null,um:null,passo:null,w,snk:0};for(const k of LOCO)w[k]=0;
 const an0=a.anim.bind(a);a.anim=(n,f=.18,rate=1,once)=>{const m=NM[n]||[n,1];if(K.on){K.on=false;for(const k in a.a)a.a[k].stop();a.cur=null}an0(m[0],f,rate*m[1],once)};
 const ini=()=>{K.on=true;K.um=null;a.mix.stopAllAction();for(const k of LOCO){const q=a.a[k];q.reset();q.timeScale=0;q.setLoop(THREE.LoopRepeat);q.play();q.setEffectiveWeight(w[k]=k==='parada'?1:0)}a.cur=a.a.parada};
 /* anda: v velocidade real, snk agachada */
 a.loco=(v,snk,dt)=>{if(!K.on)ini();const k=1-Math.exp(-dt*9);K.v=v;K.snk=lerp(K.snk,snk?.52:0,1-Math.exp(-dt*7));const mv=clamp(v/.45,0,1),r=clamp((v-1.55)/.6,0,1),rr=clamp((v-2.5)/.7,0,1)*.6,g=K.snk,alvo={parada:(1-mv)*(1-g),agacha:(1-mv)*g,anda:mv*(1-r)*(1-g),trote:mv*r*(1-rr)*(1-g),corre:mv*r*rr*(1-g),furtiva:mv*g};let so=0,st=0;
  for(const n of LOCO){w[n]=lerp(w[n],alvo[n],k);const i=CL[n].info;if(i.v){so+=w[n];st+=w[n]*i.v*i.d}}
  const um=K.um;let u=0;if(um){um.t+=dt;const q=um.t/um.d;u=S(clamp(um.t/um.e,0,1))*S(clamp((um.d-um.t)/um.s,0,1));um.a.time=Math.min(um.a.getClip().duration-.01,um.i+um.t*um.r);um.a.setEffectiveWeight(u);if(q>=1){um.a.stop();K.um=null;u=0}}
  const an=K.ph;if(so>.02&&v>.05)K.ph+=dt*v/(st/so);for(const n of LOCO){const q=a.a[n],i=CL[n].info;q.setEffectiveWeight(w[n]*(1-u*(um?.pe?1:1)));if(i.v)q.time=((K.ph+i.pes[0])%1)*i.d;else q.time=(q.time+dt*(n==='parada'?1+K.medo*.9:1))%i.d}
  /* o pé esquerdo pousa na fase 0, o direito na metade */if(v>.3&&Math.floor(K.ph*2)!==Math.floor(an*2))K.passo?.(Math.floor(K.ph*2)&1)};
 /* gesto de uma vez só por cima do andar */a.gesto=(n,{d,r=1,i=0,e=.12,s=.22}={})=>{if(!K.on)ini();if(K.um)K.um.a.stop();const q=a.a[n];q.reset();q.timeScale=0;q.play();K.um={a:q,t:0,r,i,e,s,d:d??(CL[n].duration-i)/r}};
 /* a mão esquerda vai até um ponto do mundo */a.alcanca=(x,y,z,d=.6)=>{K.alc={p:V().set(x,y,z),t:0,d}};
 const L=new Camada(a),l0=a.pre,l1=a.post,BN=a.bones;a.pre=()=>{l0?.();L.volta()};let olho=0,tol=2,sus=0,qd=0;
 /* cotovelo por cinemática inversa; T no mundo */const ik=(s,k)=>{const U=L.b('UpperArm'+s),F=L.b('LowerArm'+s),W=BN['Wrist'+s];L.b('Wrist'+s);U.getWorldPosition(A);F.getWorldPosition(B);W.getWorldPosition(C);T.lerpVectors(C,T,k);const l=A.distanceTo(B),m=B.distanceTo(C);X.subVectors(T,A);const d=clamp(X.length(),.08,(l+m)*.992);X.normalize();T.copy(A).addScaledVector(X,d);const c=clamp((l*l+d*d-m*m)/(2*l*d),-1,1);Y.set(s==='L'?.5:-.5,-.7,-.6).applyQuaternion(a.g.getWorldQuaternion(q0));Y.addScaledVector(X,-Y.dot(X)).normalize();E.copy(A).addScaledVector(X,l*c).addScaledVector(Y,l*Math.sqrt(1-c*c));giraW(U,q0.setFromUnitVectors(B.sub(A).normalize(),E.clone().sub(A).normalize()));F.getWorldPosition(B);W.getWorldPosition(C);giraW(F,q0.setFromUnitVectors(C.sub(B).normalize(),T.clone().sub(B).normalize()))};
 const loc=(x,y,z)=>a.g.localToWorld(T.set(x,y,z));
 a.post=dt=>{const t=L.t+=dt,v=K.on?K.v:0,cor=clamp((v-1.75)/.9,0,1),par=1-clamp(v/.5,0,1),m=L.s('m',K.medo,2.5,dt),cs=L.s('cs',K.cansa,3,dt),fe=L.s('fe',K.fere,2,dt);
  if(K.on){const ac=L.s('ac',clamp((v-(L.d.va??v))/Math.max(dt,.004)*.02,-.16,.16),7,dt);L.d.va=v;const vi=L.s('vi',clamp(K.vira*.055,-.17,.17)*(.35+cor),6,dt);
   L.r('Abdomen',ac*.6+cor*.05,0,-vi*.8);L.r('Torso',ac*.5+m*.1*(1-cor)+cor*.04,vi*.5,-vi*.5);
   /* mancar: cai sobre a perna ferida */const f=K.ph*6.2832;if(fe>.02&&v>.1){L.r('Abdomen',fe*.07*(1+Math.sin(f)),0,fe*.1*Math.sin(f+.5));L.r('Torso',fe*.08,0,-fe*.05*Math.sin(f+.5))}
   /* respiração, ombros altos e tremor de medo */const br=Math.sin(t*(1.7+m*2.6));L.r('Torso',br*.012*(1+m)+Math.sin(t*37)*.006*m);for(const[s,k]of[['L',1],['R',-1]]){L.r('Shoulder'+s,0,0,k*(m*.12+br*.012))}
   if(sus>0){sus-=dt;const z=Math.sin(clamp(sus/.45,0,1)*3.14);L.r('Torso',-z*.22);L.r('Neck',-z*.1)}
   if(qd>0){qd-=dt;const z=Math.sin(clamp(qd/.55,0,1)*3.14);L.r('Abdomen',z*.42);L.r('Torso',z*.35,0,z*.14);L.r('Neck',-z*.3)}}
  a.g.updateMatrixWorld(true);
  /* olhar: alvo do jogo, espiada para trás ou olhadinhas */{let gx=0,gy=0,sp=6;const o=K.olha;if(o){X.set(o.x,o.y??1.5,o.z);a.g.worldToLocal(X);const an=Math.atan2(X.x,X.z);BN.Head.getWorldPosition(A);a.g.worldToLocal(A);if(Math.abs(an)<2.3||o.tras){gx=clamp(o.tras?Math.sign(an||1)*Math.min(Math.abs(an),1.75):an,-1.75,1.75);gy=clamp(Math.atan2(X.y-A.y,Math.hypot(X.x,X.z)),-.7,.5);sp=o.tras?9:5}}else if(par>.6){if((tol-=dt)<0){tol=rnd(1.4,4)/(1+m*2);olho=Math.random()<.35?0:rnd(-.75,.75)*(1+m*.35)}gx=olho;sp=3+m*7}
   const y=L.s('gy',gx,sp,dt),p=L.s('gp',gy,sp,dt);if(K.on||K.olha){L.r('Torso',0,y*.2,0);L.r('Chest',0,y*.14,0);L.r('Neck',-p*.35,y*.28,0);L.r('Head',-p*.5,y*.32,0)}if(a.face&&!a.face.cena){a.face.gaze[0]=clamp((gx-y)*1.2+y*.25,-1,1);a.face.gaze[1]=clamp((gy-p)+p*.4,-1,1);a.face.wide=lerp(a.face.wide,clamp(m*1.1-.25,0,1),1-Math.exp(-dt*4))}}
  a.g.updateMatrixWorld(true);
  /* mão esquerda: alcança; senão protege o peito (medo) ou aperta a ferida e o fôlego */const al=K.alc;if(al){al.t+=dt;const k=Math.sin(Math.min(1,al.t/al.d)*3.1416);T.copy(al.p);ik('L',S(clamp(k*1.25,0,1)));if(al.t>=al.d)K.alc=null}else if(K.on){const q=L.s('mb',Math.max(fe,cs*.9)*(1-cor*.6),4,dt),p=L.s('mp',clamp(m*1.5-.55,0,1)*(1-cor)*(1-q),4,dt);if(q>.02){loc(.055,.99+Math.sin(t*5)*.006,.17);ik('L',q*.95);L.mao('L',.5*q)}else if(p>.02){loc(.02,1.2+Math.sin(t*31)*.003*m,.19);ik('L',p*.95);L.mao('L',.75*p)}}
  /* a lanterna desce junto com o corpo */if(a.lamp){BN.UpperArmR.getWorldPosition(A);a.g.worldToLocal(A);a.lamp.lift=Math.min(0,A.y-1.27)*.95}l1?.(dt)};
 a.assusta=()=>{sus=.45};a.tropeca=()=>{qd=.55};return a}
