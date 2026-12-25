// Movimento dos perseguidores: captura de gente andando, correndo, tateando e mancando, misturada pela velocidade real.
// A passada avança pelo chão percorrido, então o pé não patina. Por cima vêm peso, curva, arranque e os gestos.
import {THREE,clamp,lerp,rnd} from './gfx.js';import {Camada} from './monstros.js';
let CL=null;const S=t=>t*t*(3-2*t),BAIXO=/^(Body|Hips|UpperLeg|LowerLeg|Foot)/;
/* lê mon/mov.bin: mesmo formato de mdl/anim.bin. Cada gesto ganha também a versão só do tronco para cima */
export async function loadMov(){const b=await fetch('mon/mov.bin').then(r=>r.arrayBuffer()),n=new DataView(b).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));CL={};let o=4+n;const nb=H.bones.length;
 for(const c of H.clips){const nq=c.N*nb*4,Q=new Int16Array(b.slice(o,o+nq*2));o+=nq*2;const P=new Float32Array(b.slice(o,o+c.N*36));o+=c.N*36;const t=Float32Array.from({length:c.N},(_,i)=>i/(c.N-1)*c.d),tr=[];
  H.bones.forEach((k,j)=>{const v=new Float32Array(c.N*4);for(let f=0;f<c.N;f++)for(let i=0;i<4;i++)v[f*4+i]=Q[(f*nb+j)*4+i]/32767;tr.push(new THREE.QuaternionKeyframeTrack(k+'.quaternion',t,v))});
  ['Body','FootL','FootR'].forEach((k,j)=>{const v=new Float32Array(c.N*3);for(let f=0;f<c.N;f++)for(let i=0;i<3;i++)v[f*3+i]=P[f*9+j*3+i];tr.push(new THREE.VectorKeyframeTrack(k+'.position',t,v))});
  c.esq=c.pes.filter(p=>!p[1]).map(p=>p[0]);c.dir=c.pes.filter(p=>p[1]).map(p=>p[0]);
  /* quanto da passada já foi quando o pé direito pousa: quem manca pousa fora do meio */if(c.esq.length){const a=c.esq[0],z=c.esq[1]??a+1;c.meio=c.dir.length?clamp((((c.dir.find(x=>x>a)??c.dir[0]+1)-a))/(z-a),.25,.75):.5}
  CL[c.n]=Object.assign(new THREE.AnimationClip(c.n,c.d,tr),{info:c});if(!c.v&&/^[eh]_/.test(c.n))CL[c.n+'_up']=Object.assign(new THREE.AnimationClip(c.n+'_up',c.d,tr.filter(q=>!BAIXO.test(q.name))),{info:c})}}
/* instante do clipe para a passada p (número inteiro = pé esquerdo no chão) */
export const noTempo=(c,p)=>{const E=c.esq,n=E.length,k=((Math.floor(p)%n)+n)%n,f=p-Math.floor(p),a=E[k],b=k+1<n?E[k+1]:E[0]+1;return((a+(b-a)*f)%1)*c.d};
const TIPO={
 ans:{r:'e_',anda:'ans_ronda',meio:'ans_manca',corre:'ans_caca',para:'ans_parada',busca:'ans_procura',v1:1.5,v2:2.5,manca:.2},
 bao:{r:'e_',anda:'bao_ronda',meio:'bao_ronda',corre:'bao_caca',para:'bao_parada',busca:'bao_parada',olha:'bao_procura',v1:1.7,v2:2.6},
 bar:{r:'h_',anda:'bar_ronda',meio:'bar_caca',corre:'bar_caca',para:'bar_parada',busca:'bar_parada',calma:'bar_calma',v1:1.5,v2:2.4},
 mul:{r:'h_',anda:'mul_corre',meio:'mul_corre',corre:'mul_corre',para:'mul_parada',busca:'mul_parada',v1:1,v2:2}};
const GES={HitRecieve_2:'tonto',HitRecieve:'golpeado',Interact:'abre'},q0=new THREE.Quaternion(),q1=new THREE.Quaternion(),e0=new THREE.Euler();
export function comMov(a,tipo){const T=TIPO[tipo],B=a.bones,esc=a.o.scale||1,nomes=[...new Set([T.anda,T.meio,T.corre,T.para,T.busca,T.olha,T.calma].filter(Boolean))],AC={},w={};a.a={};
 for(const n of nomes){const q=AC[n]=a.mix.clipAction(CL[n]);q.setLoop(THREE.LoopRepeat);q.timeScale=0;q.play();q.setEffectiveWeight(w[n]=n===T.para?1:0);if(!CL[n].info.v)q.time=rnd(CL[n].duration*.9)}
 /* postura de atordoado: quase de joelhos */const baixo=a.mix.clipAction(CL[T.r+'abaixa']);baixo.timeScale=0;baixo.play();baixo.setEffectiveWeight(0);
 const M=a.mv={ph:rnd(1),v:0,um:null,pisou:false,req:'Idle',rq:1,gi:0,ac:0,tc:rnd(5,12),calmo:0,w,bx:0};let y0=null,vA=0;
 /* o jogo continua pedindo andar, correr e parar; aqui isso vira velocidade */a.anim=(n,f,rate=1)=>{if(GES[n]){if(M.req!==n)a.faz(GES[n],{todo:1,e:.06,s:.35});M.req=n;return}M.req=/Walk|Run/.test(n)?n:'Idle';M.rq=rate;a.cur=AC[T.para]};a.cur=AC[T.para];
 /* gesto de uma vez só. todo: corpo inteiro; senão, só do tronco para cima, e as pernas continuam andando */
 a.faz=(g,{d,r=1,i=0,e=.12,s=.25,todo}={})=>{const n=T.r+g+(todo?'':'_up'),c=CL[n];if(!c)return;if(M.um)M.um.a.stop();const q=a.mix.clipAction(c);q.reset();q.timeScale=0;q.play();M.um={a:q,t:0,r,i,e,s,d:d??(c.duration-i)/r}};
 const antes=a.antes;a.antes=()=>{antes?.();const dt=Math.min(.05,a._dt||0),md=a.modo,yw=a.g.rotation.y,anda=M.req==='Walk'||M.req==='Run',v=anda?(a.v>.05?a.v:M.rq*(M.req==='Run'?3.4:1.5)):0;
  if(dt>0){const g=clamp(Math.atan2(Math.sin(yw-(y0??yw)),Math.cos(yw-(y0??yw)))/dt,-5,5);M.gi=lerp(M.gi,g,1-Math.exp(-dt*7));M.ac=lerp(M.ac,clamp((v-vA)/dt,-7,7),1-Math.exp(-dt*5));vA=v}y0=yw;M.v=lerp(M.v,v,1-Math.exp(-dt*10));
  if((M.tc-=dt)<0){M.calmo=M.calmo?0:1;M.tc=rnd(6,14)}
  /* virar no lugar também troca os pés */const vira=clamp((Math.abs(M.gi)-.5)/1.6,0,1)*.75,mv=Math.max(clamp(M.v/.5,0,1),vira),c2=clamp((M.v-T.v1)/(T.v2-T.v1),0,1),c1=clamp(M.v/T.v1,0,1),alvo={};for(const n of nomes)alvo[n]=0;
  const bu=md==='procura'||md==='fareja',passeio=bu&&T.olha?T.olha:T.calma&&M.calmo&&md==='ronda'?T.calma:T.anda;alvo[bu?T.busca:T.para]+=1-mv;
  if(T.meio===T.corre||T.meio===T.anda){alvo[passeio]+=mv*(1-c2);alvo[T.corre]+=mv*c2}else{const m=clamp((M.v-T.v1*.85)/.45,0,1)*(1-c2);alvo[T.meio]+=mv*m;alvo[T.corre]+=mv*c2;alvo[passeio]+=mv*(1-m-c2)}
  const k=dt?1-Math.exp(-dt*7):1;let so=0,st=0,me=0;for(const n of nomes){w[n]=lerp(w[n],alvo[n],k);const i=CL[n].info;if(i.v){so+=w[n];st+=w[n]*i.v*i.d/i.esq.length*esc;me+=w[n]*i.meio}}
  const an=M.ph;if(so>.02){const an2=Math.max(M.v,vira*.7);if(an2>.04)M.ph+=dt*clamp(an2/(st/so),0,2.4)*(1+(T.manca||0)*Math.sin(M.ph*6.283+.6))}
  for(const n of nomes){const q=AC[n],i=CL[n].info;q.setEffectiveWeight(w[n]<.003?0:w[n]);if(i.v)q.time=noTempo(i,M.ph);else q.time=(q.time+dt*(md==='caca'?1.7:1))%i.d}
  if(so>.02&&M.v>.3){const m=me/so,p=Math.floor(an),z=Math.floor(M.ph),x=an-p,y=M.ph-z;M.lado=z!==p?0:x<m&&y>=m?1:-1;if(M.lado>=0)M.pisou=true}else M.pisou=false;
  M.bx=lerp(M.bx,M.req==='HitRecieve_2'&&M.v<.1?1:M.abx||0,1-Math.exp(-dt*(M.req==='HitRecieve_2'?4:3)));baixo.time=(baixo.time+dt)%baixo.getClip().duration;const pb=S(clamp(M.bx,0,1))*.7;baixo.setEffectiveWeight(pb<.01?0:pb/(1.001-pb));
  /* na tela, o gesto pesa u; no misturador, isso é u/(1-u) */const um=M.um;if(um){um.t+=dt;const u=S(clamp(um.t/um.e,0,1))*S(clamp((um.d-um.t)/um.s,0,1));um.a.time=Math.min(um.a.getClip().duration-.01,um.i+um.t*um.r);um.a.setEffectiveWeight(u/(1.02-u));if(um.t>=um.d){um.a.stop();M.um=null}}
  a.fase=M.ph*6.2832;a.anda=so>.3&&M.v>.12;a.gesto1=M.um?1:0};
 const up=a.update.bind(a);a.update=dt=>{a._dt=dt;up(dt)};
 /* peso do corpo: inclina na arrancada, tomba para dentro da curva, e a cabeça herda o balanço da captura */
 const L=new Camada(a),pre=a.pre,post=a.post,rep=new THREE.Quaternion();{a.g.updateMatrixWorld(true);const h=a.pele?.skeleton,i=h?h.bones.indexOf(B.Head):-1;if(i>=0){new THREE.Matrix4().copy(h.boneInverses[i]).invert().decompose(new THREE.Vector3(),rep,new THREE.Vector3())}rep.invert()}
 a.pre=()=>{L.volta();pre?.()};a.post=dt=>{const ta=L.s('ta',clamp(-M.gi*.05*clamp(M.v/2,.25,1.4),-.2,.2),6,dt),ac=L.s('ac',clamp(M.ac*.03,-.18,.16),7,dt);L.r('Abdomen',ac*.6,0,ta*.7);L.r('Torso',ac*.5,clamp(M.gi*.05,-.2,.2),ta*.5);
  /* o quanto a cabeça gira na captura */a.g.updateMatrixWorld(true);a.g.getWorldQuaternion(q0).invert().multiply(B.Head.getWorldQuaternion(q1)).multiply(rep);e0.setFromQuaternion(q0,'YXZ');const hx=clamp(e0.x,-.7,.7),hy=clamp(e0.y,-.8,.8),hz=clamp(e0.z,-.5,.5);post?.(dt);const k=a.alvo?.35:.6;a.hx=(a.hx||0)+hx*k*.7;a.hy=(a.hy||0)+hy*k;a.hz=(a.hz||0)+hz*k};
 a._dt=0;return a}
/* o pé tocou o chão neste quadro? */
export const pisouMov=a=>{const p=a.mv.pisou;a.mv.pisou=false;return p};
