// Entrar e sair de cada esconderijo, com o corpo inteiro: abrir a tampa, passar a perna, deitar, rastejar, puxar a porta por dentro.
// Cada roteiro diz, no referencial do móvel (u = para o lado, y = altura, n = para fora), onde estão quadril, mãos e pés a cada instante;
// joelhos e cotovelos se dobram sozinhos para alcançar.
import {THREE,clamp,lerp} from './gfx.js';
const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion(),S=t=>t*t*(3-2*t);
/* ---------- roteiros ---------- */
/* mão presa ao que se mexe: 'T' = ponto da tampa, porta ou pano que acompanha a abertura; o número depois escolhe o lado */
const ARCA={fet:1,T:(a,s,r=.66)=>[s,(r<.6?.55:.62)+(r-.02)*Math.sin(1.25*a),-.32+r*Math.cos(1.25*a)],
 b:[[0,0,.86,.8],[.45,0,.72,.76],[.75,0,.7,.74],[1.3,0,.83,.54],[1.75,.02,.87,.5],[2.2,.03,.9,.34],[2.7,-.02,.82,.12],[3.2,-.12,.52,-.02],[3.7,-.24,.36,-.02],[4.3,-.28,.33,-.02]],
 yaw:[[2.2,0],[2.9,-1],[3.6,-1.57]],pit:[[0,0],[.45,.85],[.75,.85],[1.3,.4],[1.75,.25],[2.2,.4],[2.7,.45],[3.2,.7],[3.7,1.15],[4.3,1.45]],c:[[0,0],[.45,.35],[1.3,.1],[2.7,.3],[3.7,.7],[4.3,.8]],
 hl:[[.12],[.45,'T',-.22],[1.35,'T',-.22],[1.6],[1.95,-.3,.66,.32],[2.6,-.3,.66,.32],[2.95]],hr:[[.12],[.45,'T',.22],[1.35,'T',.22],[1.6],[2.95],[3.2,'T',.02,.42],[4,'T',.06,.42],[4.2,.12,.42,-.06]],
 fr:[[1.35,.1,0,.8],[1.65,.12,.56,.62],[1.9,.14,.74,.36],[2.15,.14,.18,.08],[2.95,.14,.16,.08],[3.3,-.1,.16,.12],[3.7,-.42,.14,.08],[4.3,-.5,.14,.08]],fl:[[2.25,-.1,0,.8],[2.5,-.1,.52,.66],[2.75,-.1,.74,.36],[3,-.12,.16,.02],[3.4,-.3,.18,-.08],[3.7,-.46,.14,-.1],[4.3,-.5,.14,-.12]],
 ab:[[.55,0],[1.3,1],[3.25,1],[4.2,0]],s:[[.5,'creakwood',.75],[1.9,'pick',.4],[2.75,'pick',.4],[4.1,'dclose2',.55]],d:4.6,fora:1.5,some:4.2};
const CAMA={b:[[0,0,.86,.95],[.5,0,.62,.99],[.95,0,.45,1.02],[1.4,0,.38,1],[1.9,0,.15,.97],[2.5,.02,.14,.72],[3.1,.05,.14,.42],[3.7,0,.14,.16],[4.2,-.1,.14,0]],
 yaw:[[1.9,0],[2.5,-.25],[3.1,-.7],[3.7,-1.25],[4.2,-1.5]],pit:[[0,0],[.5,.5],[.95,.3],[1.4,1.2],[1.9,1.5],[4.2,1.54]],c:[[0,0],[.5,.2],[1.4,0],[1.9,-.22],[4.2,-.08]],nk:[[1,0],[1.9,-.4],[3.1,-.3],[4.2,-.1]],
 hr:[[1],[1.35,.17,.05,.6],[1.9,.18,.05,.46],[2.3,.18,.05,.44],[2.42,.24,.12,.3],[2.55,.3,.05,.16],[3.1,.3,.05,.14],[3.22,.42,.11,.12],[3.35,.55,.05,.1],[4.2,.5,.05,.12]],
 hl:[[1],[1.35,-.17,.05,.6],[1.65,-.14,.26,.48],[2.2,-.1,.28,.4],[2.45,-.05,.05,.18],[2.75,-.05,.05,.16],[2.88,.14,.11,.04],[3,.3,.05,-.08],[3.5,.3,.05,-.08],[3.75,.5,.05,-.13],[4.2,.5,.05,-.13]],
 fr:[[.45,.1,0,1],[.95,.1,0,1.42],[1.4,.1,0,1.42],[1.9,.12,-.02,1.74],[2.2,.32,-.02,1.32],[2.7,.32,-.02,1.32],[3.1,-.28,-.02,1],[3.6,-.6,-.02,.5],[4.2,-.86,-.02,.16]],
 fl:[[.55,-.1,0,1],[.95,-.1,0,1.42],[1.4,-.1,0,1.42],[1.9,-.1,-.02,1.74],[2.5,-.14,-.02,1.5],[2.8,-.38,-.02,1.05],[3.25,-.42,-.02,.86],[3.7,-.76,-.02,.3],[4.2,-.88,-.02,-.05]],
 ab:[[1.4,0],[1.7,.55],[2.6,.6],[3.7,.35],[4.1,0]],s:[[.75,'pick',.35],[1.7,'pick',.5],[2.4,'arr',.5],[3.1,'arr',.5],[3.7,'arr',.45]],d:4.3,fora:.9,some:3.9};
const ARMARIO={T:(a,s,i=0)=>[s*(.525-.495*Math.cos(1.75*a)),1.04,.35-i+.495*Math.sin(1.75*a)],
 b:[[0,0,.86,.82],[.4,0,.84,.74],[.95,0,.86,.98],[1.3,0,.86,.9],[1.8,0,.92,.52],[2.3,0,.97,.1],[2.75,0,.94,.02],[3,0,.9,.18],[3.5,0,.96,-.03],[3.7,0,.96,-.05]],
 yaw:[[1.5,0],[2.35,2.2],[2.75,3.14]],pit:[[0,0],[.4,.28],[.95,.1],[1.8,.2],[2.3,.15],[2.75,.2],[3,.62],[3.5,.08]],c:[[0,0],[.4,.12],[.95,0],[2.6,0],[3,.25],[3.5,0]],
 hr:[[.12],[.4,'T',1],[.95,'T',1],[1.2],[2.7],[2.95,'T',-1,.05],[3.3,'T',-1,.13],[3.48,-.12,1.05,.14]],hl:[[.12],[.4,'T',-1],[.95,'T',-1],[1.2],[2.7],[2.95,'T',1,.05],[3.48,'T',1,.13],[3.65]],
 fl:[[.55,-.1,0,.82],[.72,-.1,.05,.95],[.9,-.1,0,1.05],[1.85,-.1,0,1.05],[2.12,-.05,.26,.5],[2.4,.1,.11,0]],fr:[[.75,.1,0,.82],[.92,.1,.05,.92],[1.1,.1,0,.98],[1.3,.1,0,.98],[1.6,.1,.24,.55],[1.85,.06,.11,.08],[2.4,.06,.11,.08],[2.6,-.03,.15,.04],[2.8,-.1,.11,0]],
 ab:[[.45,0],[1,.75],[3,.75],[3.5,0]],s:[[.42,'dopen1',.7],[1.8,'creak2',.3],[3.45,'dclose1',.5]],d:3.95,fora:1.35,some:3.45};
/* pano: cortina abre no meio; tapeçaria, por um lado */
const pano=(n0,T,uo,troca)=>{const o=(a,...ch)=>a.map(k=>k.length>3?[k[0],k[1]+(k[0]<2?uo:0),k[2],k[3]]:k),h1=[[.12],[.4,'T',0],[.95,'T',0],[1.25]],h2=[[1.9],[2.1,'T',0],[2.38,'T',0],[2.5,uo-.1,1.03,.12]];return{T,b:o([[0,0,.86,.84],[.4,0,.86,.72],[.8,-.02,.86,.66],[1.3,0,.86,.3],[1.8,0,.86,-.02],[2.2,0,.85,.03],[2.7,0,.86,-.05]]),yaw:[[.9,0],[1.7,2],[2.1,3.14]],pit:[[0,0],[.4,.18],[.9,.2],[1.8,.1],[2.2,.28],[2.7,.05]],c:[[0,0],[.4,.1],[2.7,0]],
 hr:troca?[...h1,...h2]:[...h1,[2.1],[2.38,uo-.1,1.03,.12]],hl:troca?[[.1]]:h2,fr:o([[.85,.1,0,.84],[1.05,.1,.1,.5],[1.3,.08,0,.12],[1.75,.08,0,.12],[1.9,0,.05,.06],[2.05,-.1,0,0]]),fl:o([[1.3,-.1,0,.84],[1.5,-.08,.1,.45],[1.75,.1,0,0]]),ab:[[.4,0],[.9,1],[2.1,1],[2.5,0]],s:[[.4,'pick',.6],[2.15,'pick',.5]],d:3.05,fora:.95,some:2.5}};
const ROUPA={fet:1,b:[[0,0,.86,.66],[.45,0,.76,.6],[.85,0,1.02,.5],[1.2,.05,1.14,.34],[1.7,-.02,1.12,.12],[2.2,-.08,.78,0],[2.7,-.1,.56,0],[3,-.1,.5,0]],yaw:[[.9,0],[1.7,-1.2],[2.3,-1.57]],pit:[[0,0],[.45,.4],[.85,.5],[1.2,.8],[1.7,.5],[2.2,.5],[2.7,.9],[3,1.25]],c:[[0,0],[.45,.15],[2.2,.2],[3,.6]],
 hl:[[.12],[.42,-.26,.99,.3],[1.3,-.26,.99,.3],[1.6],[2.35],[2.6,.22,1,-.08],[3,.28,.72,0]],hr:[[.12],[.42,.26,.99,.3],[1.95,.26,.99,.3],[2.4,.12,.75,.06]],
 fr:[[.6,.1,0,.66],[1,.14,.25,.68],[1.3,.2,.78,.62],[1.6,.12,1.06,.3],[2,-.2,.62,.06],[3,-.3,.44,.05]],fl:[[.6,-.1,0,.66],[1,-.1,.2,.7],[1.4,-.15,.72,.66],[1.8,-.2,1.06,.34],[2.2,-.28,.62,-.02],[3,-.32,.44,-.07]],ab:[[0,0]],s:[[.42,'metal1',.25],[.85,'pick',.5],[2.1,'pick',.6],[2.65,'arr',.4]],d:3.3,fora:.65,some:2.9};
const TUMBA={T:(a,s)=>[s,.82,.86-.78*a],b:[[0,0,.86,1.1],[.4,0,.78,1.04],[1.3,0,.8,.62],[1.7,0,.88,.56],[2.2,0,.97,.36],[2.7,-.05,.84,.18],[3.2,-.05,.5,.1],[3.8,-.05,.33,.02],[4.3,-.05,.3,0]],yaw:[[2,0],[2.7,.9],[3.2,1.57]],pit:[[0,0],[.4,.62],[1.3,.6],[1.7,.2],[2.2,.3],[2.7,.1],[3.2,-.5],[3.8,-1.3],[4.3,-1.46]],c:[[0,0],[.4,.1],[1.7,0],[3.2,.4],[4.3,.1]],
 hl:[[.12],[.4,'T',-.24],[1.32,'T',-.24],[1.6],[2.45],[2.7,.2,.76,.42],[3.15,.2,.76,.42],[3.4],[3.55,.32,.7,-.12],[4.2,.32,.7,.16],[4.3]],hr:[[.12],[.4,'T',.24],[1.32,'T',.24],[1.6],[3.4],[3.55,.42,.7,-.16],[4.15,.42,.7,.1],[4.3,.25,.5,.06]],
 fr:[[.5,.1,0,1.02],[.75,.1,.05,.84],[1,.1,0,.66],[1.7,.1,0,.66],[1.95,.1,.6,.62],[2.2,.08,.82,.4],[2.5,-.05,.2,.2],[3.2,-.4,.2,0],[3.8,-.8,.16,-.08]],fl:[[.85,-.1,0,1.02],[1.1,-.1,.05,.8],[1.38,-.1,0,.62],[2.5,-.1,0,.62],[2.75,-.15,.62,.62],[2.95,-.2,.82,.4],[3.25,-.35,.2,.2],[3.8,-.85,.16,.1]],
 ab:[[.45,0],[1.3,1],[3.55,1],[4.25,0]],s:[[.45,'creak1',.7],[2.2,'pick',.4],[3.6,'creak1',.5],[4.2,'slam1',.35]],d:4.4,fora:1.7,some:4.1};
export const ROT={arca:ARCA,cama:CAMA,armario:ARMARIO,cortina:pano(.37,a=>[-.04+.434*a,1.18,.41],0,0),nicho:pano(.28,a=>[-.66+.606*a,1.2,.33],-.34,1),roupa:ROUPA,tumba:TUMBA};
/* ---------- leitura ---------- */
/* curva suave que não passa do ponto: passa por todas as marcas sem parar em cada uma */
const seg=(K,t)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;return i};
const val=(K,t,j)=>{const n=K.length;if(n===1||t<=K[0][0])return K[0][j];if(t>=K[n-1][0])return K[n-1][j];const i=seg(K,t),a=K[i],b=K[i+1],h=b[0]-a[0],d=(b[j]-a[j])/h,m=k=>{if(k<=0||k>=n-1)return 0;const x=(K[k][j]-K[k-1][j])/(K[k][0]-K[k-1][0]),y=(K[k+1][j]-K[k][j])/(K[k+1][0]-K[k][0]);return x*y<=0?0:2*x*y/(x+y)},m0=m(i),m1=m(i+1),u=(t-a[0])/h,q=u*u,c=q*u;return a[j]*(2*c-3*q+1)+h*m0*(c-2*q+u)+b[j]*(3*q-2*c)+h*m1*(c-q)};
const val0=(K,t)=>K?val(K,t,1):0;
/* mão: [ponto, peso]; marca sem ponto = mão solta */
const mao=(R,K,t,ab,o)=>{o.k=0;const n=K.length;if(!n)return;const P=k=>k.length<2?null:k[1]==='T'?R.T(ab,k[2],k[3]):[k[1],k[2],k[3]];if(t<=K[0][0]){const p=P(K[0]);if(p){o.p.set(...p);o.k=1}return}const i=seg(K,t),a=P(K[i]),b=P(K[Math.min(n-1,i+1)]),u=S(clamp((t-K[i][0])/((K[i+1]?.[0]??t+1)-K[i][0]),0,1));if(a&&b){for(const[j,x]of[[0,'x'],[1,'y'],[2,'z']])o.p[x]=a[j]===b[j]||K[i][1]==='T'||K[i+1][1]==='T'?lerp(a[j],b[j],u):val(K.filter(k=>k.length>3&&k[1]!=='T'),t,j+1);o.k=1}else if(a||b){o.p.set(...(a||b));o.k=a?1-u:u}};
/* preenche P (pose) no instante t do roteiro R, para o esconderijo h; w = peso da pose */
export function leia(R,t,h,P,w=1){P.w=w;P.ab=clamp(val0(R.ab,t),0,1);const s=Math.sin(h.ry),c=Math.cos(h.ry),m=v=>v.set(h.x+v.x*c+v.z*s,v.y,h.z-v.x*s+v.z*c);
 P.b.set(val(R.b,t,1),val(R.b,t,2),val(R.b,t,3));m(P.b);P.yaw=h.ry+Math.PI+val0(R.yaw,t);P.pit=val0(R.pit,t);P.c=val0(R.c,t);P.nk=val0(R.nk,t);P.fet=R.fet||0;for(const k of['fl','fr']){P[k].set(val(R[k],t,1),val(R[k],t,2),val(R[k],t,3));m(P[k])}for(const k of['hl','hr']){mao(R,R[k],t,P.ab,P[k]);m(P[k].p)}return P}
export const novaPose=()=>({w:0,b:V(),yaw:0,pit:0,c:0,nk:0,ab:0,fl:V(),fr:V(),hl:{p:V(),k:0},hr:{p:V(),k:0}});
/* ---------- corpo ---------- */
const A=V(),B=V(),K=V(),E=V(),T=V(),X=V(),Y=V(),F0=V(),UP=V(),SD=V(),q0=Q(),q1=Q(),q2=Q(),q3=Q(),pw=Q(),EIXO=new THREE.Vector3(1,0,0),BX=new THREE.Vector3(0,-1,0);
const gira=(b,q)=>{b.parent.getWorldQuaternion(pw);b.getWorldQuaternion(q1);b.quaternion.copy(pw.invert().multiply(q.multiply(q1)));b.updateMatrixWorld(true)};
/* duas juntas: U e G giram para o ponto fim() chegar em T, com a dobra apontando para Y */
const dobra=(U,G,fim,k)=>{U.getWorldPosition(A);G.getWorldPosition(K);fim(E);T.lerpVectors(E,T,k);const p=A.distanceTo(K),c=K.distanceTo(E);X.subVectors(T,A);const D=X.length(),d=clamp(D,Math.abs(p-c)+.03,(p+c)*.997);X.multiplyScalar(1/Math.max(D,1e-4));T.copy(A).addScaledVector(X,d);Y.addScaledVector(X,-Y.dot(X));if(Y.lengthSq()<1e-6)Y.set(0,1,0).addScaledVector(X,-X.y);Y.normalize();const o=clamp((p*p+d*d-c*c)/(2*p*d),-1,1);B.copy(A).addScaledVector(X,p*o).addScaledVector(Y,p*Math.sqrt(1-o*o));gira(U,q0.setFromUnitVectors(K.sub(A).normalize(),B.clone().sub(A).normalize()));G.getWorldPosition(K);fim(E);gira(G,q0.setFromUnitVectors(E.sub(K).normalize(),B.copy(T).sub(K).normalize()))};
export function aplicaPose(a,L,P){const N=a.bones,w=P.w,g=a.g;g.updateMatrixWorld(true);const pes={};for(const s of'LR')pes[s]=N['Foot'+s].getWorldQuaternion(Q());
 /* quadril */const b=L.b('Body');b.getWorldPosition(A);A.lerp(P.b,w);b.position.copy(b.parent.worldToLocal(A));b.updateMatrixWorld(true);g.getWorldQuaternion(q2);q3.setFromAxisAngle(EIXO,P.pit*w);q0.copy(q2).multiply(q3).multiply(q2.clone().invert());const qb=q0.clone().multiply(q2);gira(b,q0);
 const c=P.c*w;L.r('Abdomen',c*.4);L.r('Torso',c*.4);L.r('Chest',c*.2);L.r('Neck',P.nk*w*.6);L.r('Head',P.nk*w*.5);g.updateMatrixWorld(true);
 F0.set(0,0,1).applyQuaternion(qb);UP.set(0,1,0).applyQuaternion(qb);SD.set(1,0,0).applyQuaternion(qb);const de=clamp(P.pit*w/1.5,0,1);
 for(const s of'LR'){const sg=s==='L'?1:-1,l=a.pesV[s],U=L.b('UpperLeg'+s),G=L.b('LowerLeg'+s),F=L.b('Foot'+s);T.copy(P[s==='L'?'fl':'fr']);T.y+=.085;/* encolhida, o joelho vai para o peito; de bruços, abre para o lado */const f=P.fet*de;Y.copy(F0).multiplyScalar((1-.5*de)*(1-f)).addScaledVector(UP,.75*de+f).addScaledVector(SD,sg*(.12+.55*de*de)*(1-f));dobra(U,G,o=>o.copy(l.can).applyMatrix4(G.matrixWorld),w);
  /* o pé fica plano no chão e acompanha a canela quando a perna deita */G.getWorldPosition(K);E.copy(l.can).applyMatrix4(G.matrixWorld);X.subVectors(E,K).normalize();const an=Math.acos(clamp(-X.y,-1,1));q0.identity().slerp(q3.setFromUnitVectors(BX,X),S(clamp((an-.75)/.6,0,1))*w).multiply(pes[s]);F.parent.getWorldQuaternion(pw);F.quaternion.copy(pw.invert().multiply(q0));F.updateMatrixWorld(true);A.copy(l.tor).applyMatrix4(F.matrixWorld);F.getWorldPosition(B).add(E).sub(A);if(w<1){/* começo: sai de onde o pé está */}F.position.copy(F.parent.worldToLocal(B));F.updateMatrixWorld(true)}
 q0.copy(qb).multiply(q3.setFromAxisAngle(EIXO,c*.7));F0.set(0,0,1).applyQuaternion(q0);UP.set(0,1,0).applyQuaternion(q0);SD.set(1,0,0).applyQuaternion(q0);
 for(const s of'LR'){const h=P[s==='L'?'hl':'hr'],k=h.k*w;if(k<.01)continue;const sg=s==='L'?1:-1;T.copy(h.p);Y.copy(SD).multiplyScalar(sg*(.6+.6*de)).addScaledVector(UP,-.6*(1-de)).addScaledVector(F0,-.5);const W=N['Wrist'+s];L.b('Wrist'+s);dobra(L.b('UpperArm'+s),L.b('LowerArm'+s),o=>W.getWorldPosition(o),k)}
}
