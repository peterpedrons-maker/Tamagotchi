// Pés no chão: a sola nunca flutua nem atravessa o piso, e enquanto está apoiada fica presa no mesmo ponto do mundo.
// A perna se dobra para alcançar o pé (duas juntas), então joelho e tornozelo acompanham.
import {THREE,clamp,lerp} from './gfx.js';
const V=()=>new THREE.Vector3(),A=V(),B=V(),K=V(),T=V(),X=V(),Y=V(),E=V(),P=V(),H=V(),q0=new THREE.Quaternion(),q1=new THREE.Quaternion(),pw=new THREE.Quaternion(),S=t=>t*t*(3-2*t);
const gira=(b,q)=>{b.parent.getWorldQuaternion(pw);b.getWorldQuaternion(q1);b.quaternion.copy(pw.invert().multiply(q.multiply(q1)));b.updateMatrixWorld(true)};
export function comPes(a,camada){const N=a.bones,inv={};a.m.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.bones.forEach((b,i)=>{inv[b.name.replace(/[._]/g,'')]??=o.skeleton.boneInverses[i]})});
 const L={};for(const s of'LR'){const x=V().setFromMatrixPosition(inv['Foot'+s].clone().invert()).x,f=(m,...p)=>V().set(...p).applyMatrix4(inv[m+s]);L[s]={cal:f('Foot',x,0,.005),pon:f('Foot',x,0,.2),bola:f('Foot',x,0,.13),tor:f('Foot',x,.085,.045),can:f('LowerLeg',x,.085,.045),preso:false,px:0,pz:0,ox:0,oz:0,sol:1,p0:V()}}
 const M={off:0,jan:[],body0:V(),ativo:false};a.pesV=L;
 return{volta(){if(!M.ativo)return;N.Body.position.copy(M.body0);for(const s of'LR')N['Foot'+s].position.copy(L[s].p0);M.ativo=false},
 passo(dt,v,solto){M.body0.copy(N.Body.position);for(const s of'LR')L[s].p0.copy(N['Foot'+s].position);M.ativo=true;if(solto){for(const s of'LR')L[s].preso=false;M.jan.length=0;return}
  a.g.updateMatrixWorld(true);const y0=a.g.getWorldPosition(P).y;let mn=9;for(const s of'LR'){const l=L[s],m=N['Foot'+s].matrixWorld;l.lo=Math.min(A.copy(l.cal).applyMatrix4(m).y,B.copy(l.pon).applyMatrix4(m).y)-y0;mn=Math.min(mn,l.lo)}
  /* o ponto mais baixo da passada é o chão */M.t=(M.t||0)+dt;M.jan.push([M.t,mn]);const J=v>.3?.55:.12;while(M.jan.length>1&&M.t-M.jan[0][0]>J)M.jan.shift();let b=9;for(const j of M.jan)b=Math.min(b,j[1]);M.off=lerp(M.off,clamp(b,-.14,.14),1-Math.exp(-dt*(M.off?12:99)));
  /* correndo há um instante no ar, mas baixo: o que passar disso o corpo desce */const ar=Math.max(0,mn-M.off-.03);M.ar=lerp(M.ar||0,ar,1-Math.exp(-dt*30));const off=M.off+M.ar;
  const nb=N.Body;nb.getWorldPosition(A);A.y-=off;nb.position.copy(nb.parent.worldToLocal(A));nb.updateMatrixWorld(true);
  for(const s of'LR'){const l=L[s],F=N['Foot'+s],U=N['UpperLeg'+s],G=N['LowerLeg'+s],m=F.matrixWorld;F.getWorldPosition(P);
   /* se o pé não é filho do quadril, desce junto */const des=l.lo-off-(Math.min(A.copy(l.cal).applyMatrix4(m).y,B.copy(l.pon).applyMatrix4(m).y)-y0);T.copy(l.tor).applyMatrix4(m);T.y+=des;H.copy(l.bola).applyMatrix4(m);const hb=H.y+des-y0,lo=l.lo-off;
   /* prende e solta */if(l.preso){l.ox=l.px-H.x;l.oz=l.pz-H.z;const d=Math.hypot(l.ox,l.oz);if(hb>.05||d>(v>.3?.2:.09)){l.preso=false;l.sol=0;l.sx=l.ox;l.sz=l.oz}}
   else{l.sol=Math.min(1,l.sol+dt/.16);const k=1-S(l.sol);l.ox=(l.sx||0)*k;l.oz=(l.sz||0)*k;if(hb<.03&&l.sol>=1){l.preso=true;l.px=H.x;l.pz=H.z}}
   T.x+=l.ox;T.z+=l.oz;if(!l.preso&&l.sol<1&&v<.3)T.y+=Math.sin(l.sol*3.14)*.035;if(lo<0)T.y-=lo;
   U.getWorldPosition(A);G.getWorldPosition(K);E.copy(l.can).applyMatrix4(G.matrixWorld);const p=A.distanceTo(K),c=K.distanceTo(E);X.subVectors(T,A);const D=X.length(),dd=clamp(D,.1,(p+c)*.9985);X.multiplyScalar(1/D);/* sem alcance, o pé vem até a perna */T.copy(A).addScaledVector(X,dd);
   Y.subVectors(K,A);Y.addScaledVector(X,-Y.dot(X));if(Y.lengthSq()<1e-5)Y.set(0,0,1).applyQuaternion(a.g.getWorldQuaternion(q0)).addScaledVector(X,-X.z);Y.normalize();const co=clamp((p*p+dd*dd-c*c)/(2*p*dd),-1,1);B.copy(A).addScaledVector(X,p*co).addScaledVector(Y,p*Math.sqrt(1-co*co));
   camada.b('UpperLeg'+s);camada.b('LowerLeg'+s);const fq=F.getWorldQuaternion(new THREE.Quaternion());P.copy(l.tor).applyMatrix4(m);const fx=F.getWorldPosition(V()).sub(P).add(T);
   gira(U,q0.setFromUnitVectors(K.sub(A).normalize(),B.sub(A).normalize()));G.getWorldPosition(K);E.copy(l.can).applyMatrix4(G.matrixWorld);gira(G,q0.setFromUnitVectors(E.sub(K).normalize(),Y.subVectors(T,K).normalize()));
   F.position.copy(F.parent.worldToLocal(fx));F.updateMatrixWorld(true)}}}}
