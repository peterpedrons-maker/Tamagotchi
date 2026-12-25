// As mãos da Helena: cada gesto é uma sequência de pontos por onde a mão passa (aproxima, pega, puxa, olha, guarda),
// ligados por uma curva contínua. O corpo vai junto: dá um passo, vira, se inclina ou se ajoelha. A ação só acontece quando a mão chega.
import {THREE,ps1,clamp,lerp} from './gfx.js';import {A} from './audio.js';/* o desenho dos itens chega depois, para não criar um círculo de importações */let mini=()=>new THREE.Group();export const usaMini=f=>{mini=f};
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),S=t=>t*t*(3-2*t),B0=V(),B1=V(),D0=V(),D1=V();
/* direções da mão no espaço do corpo: [dedos, polegar] (z frente, x esquerda) */
export const DIR={reto:[[-.12,-.1,1],[-1,.1,0]],mesa:[[-.1,-.62,.8],[-1,0,0]],cabo:[[-.35,.05,.95],[-.8,.55,-.3]],lado:[[-.25,0,.97],[0,1,.1]],folha:[[-.75,.25,.6],[.1,1,.1]],palma:[[-.7,.15,.7],[.45,.75,.35]],bolso:[[.05,-1,-.1],[-.2,-.1,1]],alto:[[-.1,.85,.5],[-1,.05,0]],empurra:[[-.1,.93,.3],[-1,.1,0]],ouvido:[[-.45,.75,.45],[-.4,.1,-.9]],boca:[[-.8,.35,.15],[.1,.7,-.6]],braco:[[-.95,-.15,.25],[-.1,.35,.95]]};
/* pontos do corpo por onde a mão passa */
const QUADRIL=[.24,.93,.17],PEITO=[.045,1.16,.29],ROSTO=[.05,1.24,.31],BOLSO=[.2,.84,.03],BOCA=[.035,1.33,.15],OUVIDO=[.14,1.36,.045];
/* tangente que nunca passa do ponto: parada nos extremos, corrida no meio */
const tan=(K,i,f)=>{if(i<=0||i>=K.length-1||K[i].z)return 0;const a=K[i-1],b=K[i],c=K[i+1],x=(f(b)-f(a))/(b.t-a.t),y=(f(c)-f(b))/(c.t-b.t);return x*y<=0?(x+y)*.12:2*x*y/(x+y)};
const cur=(K,i,u,h,f)=>{const a=f(K[i]),b=f(K[i+1]),q=u*u,c=q*u;return a*(2*c-3*q+1)+h*tan(K,i,f)*(c-2*q+u)+b*(3*q-2*c)+h*tan(K,i+1,f)*(c-q)};
/* sequência em andamento, mão esquerda. K: [{t, p mundo (Vector3 ou função) ou [x,y,z] do corpo, w força, m punho, d direção, q força da direção, z para ali}] */
export class Gesto{
 constructor(a,K,o={}){this.a=a;this.K=K;this.t=0;this.o=o;this.s={p:V(),w:0,m:.2,f:V(0,0,1),u:V(-1,0,0),q:0}}
 passo(dt){const o=this.o,K=this.K;if(o.para!==undefined&&this.t>=o.para&&o.segura?.())this.t=o.para;else this.t+=dt;const g=this.a.g;for(const k of K){const c=k.c??=V(),p=typeof k.p==='function'?k.p():k.p;if(Array.isArray(p)){c.set(...p);if(!k.fx){c.y+=this.dy||0;c.z+=this.dz||0}}else g.worldToLocal(c.copy(p))}
  const n=K.length,t=Math.min(this.t,K[n-1].t),s=this.s;let i=0;while(i<n-2&&t>=K[i+1].t)i++;const h=K[i+1].t-K[i].t,u=h>0?(t-K[i].t)/h:1;const v=f=>cur(K,i,u,h,f);s.p.set(v(k=>k.c.x),v(k=>k.c.y),v(k=>k.c.z));s.w=clamp(v(k=>k.w??1),0,1);s.m=clamp(v(k=>k.m??.25),0,1);s.q=clamp(v(k=>k.d?k.q??.85:0),0,1);
  const a=DIR[K[i].d||K[i+1].d||'reto'],b=DIR[K[i+1].d||K[i].d||'reto'],e=S(u);s.f.set(lerp(a[0][0],b[0][0],e),lerp(a[0][1],b[0][1],e),lerp(a[0][2],b[0][2],e)).normalize();s.u.set(lerp(a[1][0],b[1][0],e),lerp(a[1][1],b[1][1],e),lerp(a[1][2],b[1][2],e)).normalize();
  o.treme?.(this.t,s);if(o.rol){const r=o.rol(this.t);if(r)s.u.applyAxisAngle(s.f,r)}return this.t<K[n-1].t}
 /* larga tudo e volta ao corpo, sem salto */
 solta(d=.34){const s=this.s,p=s.p.toArray();this.K=[{t:0,p,fx:1,w:s.w,m:s.m,d:null},{t:d*.45,p:[lerp(p[0],.2,.4),lerp(p[1],.95,.3)+.02,lerp(p[2],.2,.4)],w:s.w*.75,m:.25},{t:d,p:QUADRIL,w:0,m:.2}];this.t=0;this.o={ol:null};return this}
}
/* ---------- o que ela segura ---------- */
const TAM={alavanca:.27,bisturi:.16,chapa_p:.24,pacto:.21,nota:.2,mapa:.24,forma:.2,mascara:.2,cavalinho:.15,livro:.24,fone:.2,grampo:.07,ata:.1};
export function naMao(a,k){tira(a);if(!k)return;const g=mini(k),e=(TAM[k]||(k.startsWith('chave')?.12:.115))/1;g.scale.setScalar(e);a.g.add(g);a.item={g,k}}
export const tira=a=>{if(a.item){a.item.g.removeFromParent();a.item.g.traverse(o=>o.geometry?.dispose());a.item=null}};
const M0=new THREE.Matrix4();
/* depois do braço pronto: o objeto acompanha a palma */
export function poeItem(a,s,W){const it=a.item;if(!it)return;W.getWorldPosition(B0);a.g.worldToLocal(B0);D0.copy(s.f);D1.crossVectors(s.f,s.u).normalize();/* D1: para onde a palma olha */const k=it.k,papel=/^(nota|mapa|pacto|livro|chapa_p)$/.test(k);B0.addScaledVector(D0,papel?.11:.085).addScaledVector(D1,papel?.02:.035);it.g.position.copy(B0);
 if(papel){/* virado para o rosto */it.g.rotation.set(-.35,Math.PI+.12,0);it.g.position.x-=.055;it.g.position.y+=.05}else{/* cabo atravessado na mão, ponta para o lado do polegar */const X=B1.crossVectors(s.u,D1).normalize().clone();M0.makeBasis(X,s.u.clone().addScaledVector(D1,-s.u.dot(D1)).normalize(),D1);it.g.quaternion.setFromRotationMatrix(M0)}}
/* gira a mão: dedos para f, polegar para u (direções no corpo) */
export const QA=(a,L,gira)=>{const F=V(),U=V(),F2=V(),U2=V(),X=V(),qa=new THREE.Quaternion(),qg=new THREE.Quaternion(),I=new THREE.Quaternion(),M1=new THREE.Matrix4(),M2=new THREE.Matrix4();return(s,f,u,k)=>{if(k<.01)return;const N=a.bones,W=L.b('Wrist'+s),m=N['Middle2'+s],i=N['Index2'+s],p=N['Pinky2'+s];if(!W||!m||!i||!p)return;a.g.getWorldQuaternion(qg);W.getWorldPosition(X);m.getWorldPosition(F).sub(X).normalize();i.getWorldPosition(U);p.getWorldPosition(X);U.sub(X);U.addScaledVector(F,-U.dot(F)).normalize();F2.copy(f).applyQuaternion(qg).normalize();U2.copy(u).applyQuaternion(qg);U2.addScaledVector(F2,-U2.dot(F2)).normalize();
 /* o punho não quebra: no máximo 65 graus do antebraço */N['LowerArm'+s].getWorldPosition(B0);W.getWorldPosition(X);B0.subVectors(X,B0).normalize();const an=B0.angleTo(F2);if(an>1.13){F2.lerpVectors(F2,B0,(an-1.13)/an).normalize();U2.addScaledVector(F2,-U2.dot(F2)).normalize()}
 M1.makeBasis(F,U,X.crossVectors(F,U));const X2=V().crossVectors(F2,U2);M2.makeBasis(F2,U2,X2);gira(W,qa.setFromRotationMatrix(M2.multiply(M1.transpose())).slerp(I,1-k))}};
/* ---------- sequências ---------- */
const P3=p=>V(p.x,p.y,p.z),acima=(p,y,g,r)=>()=>{/* ponto antes do contato: um palmo para cima e para o lado dela */B1.copy(g.position).sub(p).setY(0).normalize();return D1.copy(p).addScaledVector(B1,r).setY(p.y+y)};
/* guarda: traz ao peito, olha, leva ao bolso */
export const guarda=(t,ini)=>[...ini,{t:t+.34,p:PEITO,m:.62,d:'palma'},{t:t+.8,p:[PEITO[0]+.012,PEITO[1]+.012,PEITO[2]-.012],m:.6,d:'palma'},{t:t+1.2,p:BOLSO,m:.7,d:'bolso',z:1},{t:t+1.34,p:[BOLSO[0],BOLSO[1]-.03,BOLSO[2]],m:.35,d:'bolso',w:.9},{t:t+1.66,p:QUADRIL,w:0,m:.2}];
const LER=/^(?!Quadro)(Livro|Regra|Ficha|Último|Bilhete|Carta|Cartão|Prontuário|Diário|Receita|Prancheta|Papel|Hinário|Registro|Caderno|Etiqueta|Instruções|Desenho)/;
export const tipoMao=o=>{const i=o.id,l=o.label||'',y=o.y??1;if(/^(r_|telefone$)/.test(i)&&!/^r_.*(voz)/.test(i))return'fone';if(/^pia/.test(i))return o.suja?'lava':'toca';if(i==='sino')return'corda';if(/^(Livro|Diário|Hinário|Caderno|Prontuário)/.test(l)&&y<1.35)return'folheia';if(LER.test(l)&&y<1.35)return'papel';if(LER.test(l)||/^(Quadro|Planta|Placas|Lápides|Marcas|Aviso|Regra|Etiqueta|Tabuleta|Os quatro)/.test(l))return'parede';if(/gaveta|Fichários|Armário|Caixa de|Cofre/i.test(l))return'gaveta';return'toca'};
/* devolve {K, tc instante do contato, ta instante da ação, livre quando ela pode andar, o opções} */
export function sequencia(tp,p,a,pr,seg){const g=a.g,v=pr?.56:1,hi=p.y>1.38,d=hi?'alto':p.y<.95?'mesa':'reto',tc=(p.y<.62?.62:.46)*v,ini=[{t:0,p:QUADRIL,w:0,m:.2},{t:tc*.58,p:acima(p,hi?-.04:.1,g,.17),w:.85,m:.06,d,q:.6}],T=t=>tc+t*v,fim=t=>[{t:T(t),p:acima(p,.05,g,.2),w:.72,m:.2,d,q:.5},{t:T(t+.32),p:QUADRIL,w:0,m:.2}];
 const toque={t:tc,p,m:.3,d,z:1},ap={t:T(.12),p,m:.72,d,z:1};
 if(tp==='papel')return{tc,item:[T(.1),'nota'],ta:pr?T(.16):T(.56),livre:pr?T(.2):T(.62),K:[...ini,{...toque,m:.15},{...ap,m:.55},{t:T(.5),p:ROSTO,m:.5,d:'folha'},{t:T(.62),p:ROSTO,m:.5,d:'folha',z:1},{t:T(1.05),p,m:.5,d,z:1},...fim(1.25)],larga:T(1.06)};
 if(tp==='folheia')return{tc,ta:T(.5),livre:T(.55),K:[...ini,{...toque,m:.1},{t:T(.14),p:()=>g.localToWorld(g.worldToLocal(B0.copy(p)).add(D0.set(-.1,.015,0))),m:.12,d:'mesa'},{t:T(.32),p:()=>g.localToWorld(g.worldToLocal(B0.copy(p)).add(D0.set(-.01,.1,0))),m:.35,d:'mesa'},{t:T(.5),p:()=>g.localToWorld(g.worldToLocal(B0.copy(p)).add(D0.set(.11,.02,0))),m:.12,d:'mesa',z:1},...fim(.72)],som:[T(.2),'page']};
 if(tp==='parede')return{tc,ta:T(.2),livre:T(.24),K:[...ini,{...toque,m:.08},{t:T(.24),p:()=>B0.copy(p).setY(p.y-.07),m:.1,d,z:1},...fim(.46)]};
 if(tp==='gaveta'){const pux=n=>()=>{B1.copy(g.position).sub(p).setY(0).normalize();return D1.copy(p).addScaledVector(B1,n)};return{tc,ta:T(.42),livre:T(.5),puxa:[T(.12),T(.42)],K:[...ini,{...toque,m:.25,d:'cabo'},{...ap,d:'cabo'},{t:T(.42),p:pux(.17),m:.72,d:'cabo',z:1},...fim(.6)],o:{para:T(.42),segura:seg}}}
 if(tp==='fone')return{tc,item:[T(.1),'fone'],ta:pr?T(.2):T(.6),livre:pr?T(.24):T(.66),larga:T(1.5),K:[...ini,{...toque,m:.2,d:'lado'},{...ap,d:'lado'},{t:T(.5),p:OUVIDO,m:.75,d:'ouvido'},{t:T(1),p:OUVIDO,m:.75,d:'ouvido',z:1},{t:T(1.46),p,m:.7,d:'lado',z:1},...fim(1.62)]};
 if(tp==='corda'){const b=n=>()=>B0.copy(p).setY(p.y+n);return{tc,ta:T(.42),livre:T(.9),K:[...ini,{t:tc,p:b(.2),m:.3,d:'alto',z:1},{t:T(.14),p:b(.2),m:.9,d:'alto',z:1},{t:T(.42),p:b(-.38),m:.9,d:'lado',z:1},{t:T(.62),p:b(.12),m:.85,d:'alto',z:1},{t:T(.9),p:b(-.34),m:.9,d:'lado',z:1},...fim(1.05)],pesa:[T(.14),T(.9)]}}
 if(tp==='lava')return{tc,ta:tc,livre:tc,K:[...ini,{t:tc,p:[.02,.98,.36],m:.3,d:'mesa',z:1},{t:T(2.2),p:[.02,.98,.36],m:.3,d:'mesa',z:1},{t:T(2.4),p:[.12,1.02,.3],m:.05,d:'mesa'},{t:T(2.75),p:QUADRIL,w:0,m:.2}],o:{treme:(t,s)=>{if(t>tc&&t<T(2.2)){const q=t*9.5;s.p.x+=Math.sin(q)*.045;s.p.z+=Math.cos(q)*.03;s.p.y+=Math.sin(q*.5)*.018;s.m=.3+.25*Math.sin(q)}else if(t>T(2.2)&&t<T(2.55))s.p.y+=Math.sin(t*42)*.02}}};
 return{tc,ta:T(.1),livre:T(.2),K:[...ini,toque,{...ap,m:.5},{t:T(.34),p,m:.4,d,z:1},...fim(.52)],o:{para:T(.2),segura:seg}}}
/* a mão trabalha num ponto por um tempo: grampo, fios, corrente, lâmpada */
export const trabalha=(a,p,T,f=.012,h=17,d='reto')=>{const g=a.g,c=Math.min(.36,T*.3),e=Math.max(c+.05,T-.05);a.mexe([{t:0,p:QUADRIL,w:0,m:.2},{t:c*.6,p:acima(p,.07,g,.15),w:.85,m:.12,d,q:.6},{t:c,p,m:.6,d,z:1},{t:e,p,m:.65,d,z:1},{t:e+.16,p:acima(p,.04,g,.18),w:.7,m:.25,d,q:.4},{t:e+.42,p:QUADRIL,w:0,m:.2}],{treme:(t,s)=>{if(t>c&&t<e){const q=Math.min(1,(t-c)*8,(e-t)*8);s.p.x+=Math.sin(t*h)*f*q;s.p.y+=Math.sin(t*h*.63+1)*f*.8*q;s.m+=Math.sin(t*h*.8)*.14*q}},perto:1})};
/* remédios: a atadura dá voltas no antebraço direito; o calmante vai à boca */
export function cuida(a,k){if(k==='atadura'){naMao(a,'ata');const volta=(t,r)=>()=>{/* braço direito já com a lanterna, do quadro anterior */const R=a.brD;a.g.localToWorld(B0.copy(R.e));a.g.localToWorld(D1.copy(R.w));const q=t*8.4;D0.subVectors(D1,B0);B0.addScaledVector(D0,clamp(.35+t*.22,0,.8));D0.normalize();B1.set(0,1,0).addScaledVector(D0,-D0.y).normalize();const L=V().crossVectors(D0,B1);return B0.addScaledVector(B1,(r?.045:0)+Math.cos(q)*r).addScaledVector(L,Math.sin(q)*r).addScaledVector(D1.set(1,0,0).transformDirection(a.g.matrixWorld),r?.115:0)};let T=0;const f=()=>volta(T,.05)();
  a.mexe([{t:0,p:QUADRIL,w:0,m:.2},{t:.22,p:BOLSO,w:.9,m:.5,d:'bolso'},{t:.55,p:f,m:.6,d:'braco'},{t:2,p:f,m:.6,d:'braco'},{t:2.25,p:PEITO,m:.5,d:'palma'},{t:2.6,p:QUADRIL,w:0,m:.2}],{treme:t=>{T=clamp(t-.5,0,1.6);if(t>2.05)tira(a)},braco:[.3,2.1],ol:()=>volta(.8,0)(),livre:1})}
 else{naMao(a,k);a.mexe([{t:0,p:QUADRIL,w:0,m:.2},{t:.24,p:BOLSO,w:.9,m:.6,d:'bolso'},{t:.62,p:PEITO,m:.65,d:'palma'},{t:.95,p:BOCA,m:.65,d:'boca'},{t:1.5,p:[BOCA[0],BOCA[1]+.025,BOCA[2]],m:.65,d:'boca',z:1},{t:1.9,p:PEITO,m:.6,d:'palma'},{t:2.25,p:BOLSO,m:.6,d:'bolso',z:1},{t:2.55,p:QUADRIL,w:0,m:.2}],{bebe:[.8,1.7],treme:t=>{if(t>2.2)tira(a)},livre:1})}}
/* ---------- no jogo ---------- */
export function installMaos(C){Object.assign(C.prototype,{
 /* começa a mexer em algo: passo, giro, mão; a ação acontece no contato */
 toca(o,auto){const P=this.pl,a=P.act,y=clamp(o.y??1,.12,1.78),p=V(o.x,y,o.z),tp=tipoMao({...o,suja:(this.sangue||0)>=.05}),pr=this.cacando()||this.nurse.on&&P.nd<5;/* o ponto fica no meio do móvel: a mão para na frente dele */const g=this.ag={o,auto,tp,pr,t:0,p,f:0};const dx=P.p.x-o.x,dz=P.p.z-o.z,d=Math.hypot(dx,dz)||1,r=Math.min(.16,Math.max(0,d-.45));p.x+=dx/d*r;p.z+=dz/d*r;g.d0=d;
  const q=g.q=sequencia(tp,p,a,pr,()=>this.ui.open&&!this.ended);a.mexe(q.K,{...q.o,puxa:q.puxa,pesa:q.pesa,ol:()=>p,perto:tp==='parede'||tp==='papel'?.6:0});if(y<.62)a.ajoelha(q.tc);this.freeze(.06)},
 agTick(dt){const g=this.ag;if(!g)return;const P=this.pl,a=P.act,q=g.q;P.md=0;if(P.state!=='livre'||this.dead||this.cut||!a.gs){this.ag=null;a.larga();return}g.t+=dt;
  /* vira de frente e chega perto, no passo dela */const x=g.o.x-P.p.x,z=g.o.z-P.p.z,d=Math.hypot(x,z);if(g.f<1&&d>.12){let e=Math.atan2(x,z)-P.h;e=Math.atan2(Math.sin(e),Math.cos(e));P.h+=e*(1-Math.exp(-dt*(g.pr?15:9.5)));const falta=d-(g.p.y<.62?.55:.5);if(falta>.02&&g.t<q.tc+.12&&Math.abs(e)<1){const s=Math.min(falta,dt*(g.pr?1.7:1.15)),ox=P.p.x,oz=P.p.z;P.p.x+=x/d*s;P.p.z+=z/d*s;this.W.push(P.p,.31);P.md=Math.hypot(P.p.x-ox,P.p.z-oz)/dt}}
  if(q.item&&g.t>=q.item[0]&&!g.it){g.it=1;naMao(a,q.item[1])}if(q.som&&g.t>=q.som[0]&&!g.sm){g.sm=1;A.play(q.som[1],{v:.45,dry:1})}
  if(g.f<1){this.freezeT=Math.max(this.freezeT||0,dt*1.6);if(g.t>=q.ta){g.f=1;const o=g.o;o.done=1;this.ui.auto=g.auto||null;this.C.act[o.id]?.(this);this.ui.auto=null;if(this.ag!==g)return}}
  /* agachada, só sai andando depois de se levantar */if(g.f===1&&!this.ui.open){if(a.corpo.um?.seg)a.levanta();if(g.t<q.livre+(g.p.y<.62?.72:0))this.freezeT=Math.max(this.freezeT||0,dt*1.6);else g.f=2}
  if(q.larga&&g.t>=q.larga&&a.item?.k===q.item[1])tira(a)},
 /* recebeu um item: mostra na mão e guarda */
 recebe(k){const a=this.pl.act,s=this.pl.state;if(s!=='livre'||this.cine.on)return;const G=a.gs,t0=G&&G.s.w>.5;if(a.item&&this.rcT>this.time-.6)return;this.rcT=this.time;naMao(a,k);const p=t0?G.s.p.toArray():[.1,1,.42];a.mexe(guarda(t0?.12:.3,[{t:0,p:t0?p:QUADRIL,fx:t0,w:t0?G.s.w:0,m:t0?G.s.m:.3,d:'mesa'},{t:t0?.12:.3,p,fx:t0,m:.65,d:'mesa'}]),{ol:'item',some:t0?1.4:1.6,mira:1})}
})}
