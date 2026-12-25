// As mãos dos perseguidores: trinco, folha da porta, tampa, lençol, cortina, corrente. A mão vai até o ponto de verdade,
// o corpo se inclina e se abaixa para alcançar, e só então a coisa se mexe. No Barão, quem trabalha são os braços de aço.
import {THREE,clamp,lerp} from './gfx.js';import {A} from './audio.js';import {Camada} from './monstros.js';import {QA} from './maos.js';import {ROT} from './gestos.js';import {ladoDe} from './portas.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),S=t=>t*t*(3-2*t),P0=V(),P1=V(),P2=V(),T=V(),X=V(),Y=V(),E=V(),q0=new THREE.Quaternion(),q1=new THREE.Quaternion(),pw=new THREE.Quaternion();
const gira=(b,q)=>{b.parent.getWorldQuaternion(pw);b.getWorldQuaternion(q1);b.quaternion.copy(pw.invert().multiply(q.multiply(q1)));b.updateMatrixWorld(true)};
const aang=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
/* ---------- no corpo ---------- */
export function comGarras(a,tipo){const B=a.bones,L=new Camada(a),pre=a.pre,post=a.post,orienta=QA(a,L,gira),K={};for(const s of'LR')K[s]={k:0,on:0,e:.3,s:.35,m:.6,c:V(),p:null,d:null};let le=0;
 /* p: função que devolve o ponto no mundo · e: tempo até chegar · m: punho · d: [dedos, polegar] no espaço do corpo */
 const pega=(s,p,o={})=>{const h=K[s];h.p=p;h.on=1;h.e=o.e??.3;h.m=o.m??.6;h.d=o.d||null;h.pul=o.pulso?1:0},larga=(s,d=.38)=>{K[s].on=0;K[s].s=d};
 a.aco=[null,null,null,null];const aco=tipo==='bao';
 /* mão de trabalho: carne ou aço */a.garra=(s,p,o={})=>{if(aco&&!o.carne)a.aco[s==='L'?1:0]={p,e:o.e??.3,k:0};else pega(s,p,o)};
 a.soltaMaos=(d=.38)=>{larga('L',d);larga('R',d);a.aco.fill(null);a.fita=null};a.zeraMaos=()=>{a.soltaMaos();K.L.k=K.R.k=0};a.maos=K;
 a.pre=()=>{L.volta();pre?.()};
 a.post=dt=>{post(dt);const t=L.t+=dt;let vivo=0;for(const s of'LR'){const h=K[s];h.k=clamp(h.k+dt*(h.on?1/h.e:-1/h.s),0,1);h.w=S(h.k);if(h.w>0)vivo=1}
  a.g.updateMatrixWorld(true);if(!le)le=B.UpperArmL.getWorldPosition(P0).distanceTo(B.LowerArmL.getWorldPosition(P1))+P1.distanceTo(B.WristL.getWorldPosition(P2));
  let inc=0,tw=0,bx=0;for(const s of'LR'){const h=K[s],sg=s==='L'?1:-1;if(h.w<=0)continue;if(h.on&&h.p){a.g.worldToLocal(T.copy(h.p()));if(h.novo!==h.p&&h.k<.02)h.c.copy(T);else h.c.lerp(T,1-Math.exp(-dt*24));if(h.k>=.02||h.c.distanceTo(T)<.01)h.novo=h.p}
   a.g.worldToLocal(B['UpperArm'+s].getWorldPosition(P0));X.subVectors(h.c,P0);const ov=clamp(X.length()-le*1.02,0,.8),lo=clamp((P0.y-h.c.y-.5)/.85,0,1);if(X.z>-.1){inc=Math.max(inc,(ov*.95+lo*.55)*h.w);tw-=sg*(.12+ov*.8)*h.w}else tw+=clamp(Math.atan2(X.x,X.z)*.5,-1.15,1.15)*h.w;bx=Math.max(bx,lo*h.w)}
  /* os braços de aço alcançam sozinhos, mas o corpo dele se curva para ver */if(a.fita){const f=a.fita();a.g.worldToLocal(T.copy(f));inc=Math.max(inc,clamp((1.25-T.y)*.42,0,.5))}
  if(a.mv)a.mv.abx=bx*.85;const i=L.s('inc',clamp(inc,0,1.1),9,dt),w=L.s('tw',clamp(tw,-1.15,1.15),9,dt);if(Math.abs(i)+Math.abs(w)>.004){L.r('Abdomen',i*.5,w*.4,0);L.r('Torso',i*.5,w*.6,0);a.g.updateMatrixWorld(true)}
  if(vivo)for(const s of'LR'){const h=K[s];if(h.w<=0)continue;const U=L.b('UpperArm'+s),F=L.b('LowerArm'+s),W=B['Wrist'+s];L.b('Wrist'+s);U.getWorldPosition(P0);F.getWorldPosition(P1);W.getWorldPosition(P2);const l=P0.distanceTo(P1),m=P1.distanceTo(P2);a.g.localToWorld(T.copy(h.c));/* quem chega é a palma, não o punho */X.subVectors(T,P0).normalize();T.addScaledVector(X,-.1);T.lerpVectors(P2,T,h.w);X.subVectors(T,P0);const d=clamp(X.length(),.1,(l+m)*.985);X.normalize();T.copy(P0).addScaledVector(X,d);const c=clamp((l*l+d*d-m*m)/(2*l*d),-1,1);Y.set(s==='L'?.75:-.75,-.75,-.3).applyQuaternion(a.g.getWorldQuaternion(q0));Y.addScaledVector(X,-Y.dot(X)).normalize();E.subVectors(P1,P0);E.addScaledVector(X,-E.dot(X));if(E.lengthSq()>1e-6)Y.lerp(E.normalize(),1-h.w).normalize();E.copy(P0).addScaledVector(X,l*c).addScaledVector(Y,l*Math.sqrt(1-c*c));
   gira(U,q0.setFromUnitVectors(P1.sub(P0).normalize(),E.sub(P0).normalize()));F.getWorldPosition(P1);W.getWorldPosition(P2);gira(F,q0.setFromUnitVectors(P2.sub(P1).normalize(),Y.subVectors(T,P1).normalize()));if(h.d&&!(tipo==='ans'&&s==='R'))orienta(s,P0.set(...h.d[0]),P1.set(...h.d[1]),h.w);if(!(tipo==='ans'&&s==='R'))L.mao(s,h.m*h.w)}
  /* o lampião vai para o gancho do cinto quando a mão é usada */if(a.lan){const c=L.s('cin',K.L.on||K.L.k>.5?1:0,9,dt);if(K.L.w>0||c>.01){a.g.updateMatrixWorld(true);B.Hips?.getWorldPosition(T);a.g.worldToLocal(T);T.x+=.3;T.y+=.04;T.z+=.1;a.lan.position.lerp(T,c)}}
  /* para onde ela olha enquanto trabalha */{const f=a.fita;let hx=0,hy=0;if(f){B.Head.getWorldPosition(P0);a.g.worldToLocal(P0);a.g.worldToLocal(T.copy(f()));X.subVectors(T,P0);hy=clamp(Math.atan2(X.x,Math.max(.05,X.z)),-1.1,1.1);hx=clamp(-Math.atan2(X.y,Math.hypot(X.x,X.z)),-.6,.85)}const k=L.s('fk',f?1:0,7,dt),x=L.s('fx',hx,9,dt),y=L.s('fy',hy,9,dt);if(k>.01){a.hx=lerp(a.hx||0,x,k);a.hy=lerp(a.hy||0,y,k)}}};
 return a}
/* ---------- portas ---------- */
const pt=(D,u,n)=>D.o==='h'?[D.x+u,D.z+n]:[D.x+n,D.z+u];
const face=(D,p)=>{D.g.updateMatrixWorld();X.set(p.x,0,p.z);D.g.worldToLocal(X);return Math.sign(X.z)||1};
const naFolha=(D,la,r,y,f=.04)=>{const v=V();return()=>{D.g.updateMatrixWorld();return D.g.localToWorld(v.set(r??D.mr,y??D.my,la*f))}};
/* de que lado do corpo está o ponto */
const lateral=(N,x,z)=>(x-N.p.x)*Math.cos(N.h)-(z-N.p.z)*Math.sin(N.h)>0?'L':'R';
const TRINCO=[[-.2,-.1,.97],[-.7,.6,-.2]],PALMA=[[-.1,.95,.3],[-.9,.1,.1]],PALMR=[[.1,.95,.3],[.9,.1,.1]],TRINCR=[[.2,-.1,.97],[.7,.6,-.2]],dT=s=>s==='L'?TRINCO:TRINCR,dP=s=>s==='L'?PALMA:PALMR;
/* começa a abrir: c = na caçada (arromba com o corpo); senão, pega o trinco */
export function abreN(N,D,c){const l=ladoDe(D,N.p.x,N.p.z);N.act.soltaMaos(.2);N.fe=null;N.po={D,c,t:0,f:0,l,pu:l===-D.dir,la:face(D,N.p)};if(c)N.act.faz('soca',{r:1.5,i:.12,d:.6})}
export function naPortaN(N,dt){const o=N.po,D=o.D,G=N.G,p=N.p,a=N.act,c=o.c;/* a caçada começou no meio: ele se apressa */if(!c&&N.state==='caca'&&!o.pr)o.pr=1;const t=o.t+=dt*(o.pr?1.9:1),to=c?.24:.62;
 const alvo=D.open>.45?pt(D,0,-o.l*1.2):D.mao;N.h+=aang(N.h,Math.atan2(alvo[0]-p.x,alvo[1]-p.z))*(1-Math.exp(-dt*(c?13:7)));let v=0;
 if(o.f===0){const q=pt(D,-D.s*(o.pu?.3:.12),o.l*(o.pu?.86:c?.74:.68)),x=q[0]-p.x,z=q[1]-p.z,d=Math.hypot(x,z),s=Math.min(d,dt*(c?2.5:1.25));if(d>.01){p.x+=x/d*s;p.z+=z/d*s;v=s/dt}
  if(!o.m&&t>(c?.03:.14)){o.m=1;if(c&&!o.pu){/* as duas palmas na folha; Anselmo entra com o ombro e a palma */a.garra('L',naFolha(D,o.la,.62,1.42),{e:.17,m:.05,d:dP('L')});if(!a.saw)a.garra('R',naFolha(D,o.la,.86,1.36),{e:.17,m:.05,d:dP('R')})}else{const s=a.saw?'L':lateral(N,...D.mao);o.s=s;a.garra(s,naFolha(D,o.la,null,null,.06),{e:c?.17:.4,m:.75,d:dT(s)})}}
  if(!c&&t>.45)D.tw=Math.min(1,(D.tw||0)+dt*6);
  if(t>=to){if(D.locked){N.po=null;a.soltaMaos();return}o.f=1;if(D.want<.5)G.openDoor(D,p,c)}}
 else{/* puxando: sai do arco da folha */if(o.pu&&D.open<.85){const h=pt(D,D.s*.635,0),x=p.x-h[0],z=p.z-h[1],r=Math.hypot(x,z)||1,f=1.27+.3-r;if(f>0){const s=Math.min(f,dt*(c?3.4:1.8));p.x+=x/r*s;p.z+=z/r*s;v=s/dt;G.W.push(p,.3)}}
  if(!o.sl&&t>to+(c?.24:.52)){o.sl=1;a.soltaMaos(c?.26:.42)}}
 N.sp=lerp(N.sp,v,1-Math.exp(-dt*14));if(t>(c?.95:1.22)){if(!o.sl)a.soltaMaos(.3);N.po=null}}
/* passou: a mão volta para trás, acha a folha e puxa */
export function fechaN(N,D,c){if(N.fe)return;N.fe={D,c,t:0,f:0,la:face(D,N.p)};const s=lateral(N,...pt(D,-D.s*.5,0));N.act.garra(s,naFolha(D,N.fe.la,1.12,D.my+.05,.03),{e:c?.14:.3,m:.7});N.act.gesto1=1}
/* ---------- esconderijos ---------- */
const lugar=(h,u,y,n,v)=>{const s=Math.sin(h.ry),c=Math.cos(h.ry);return v.set(h.x+u*c+n*s,y,h.z-u*s+n*c)};
/* onde ficam as mãos no móvel (u para o lado, y altura, n para fora); k = quanto está aberto. De frente para ele, a esquerda do corpo é -u */
const BUSCA={armario:(t,k,s)=>ROT.armario.T(k,s,-.03),arca:(t,k,s)=>ROT.arca.T(k,s*.22),tumba:(t,k,s)=>ROT.tumba.T(k,s*.26),
 cama:(t,k,s,h)=>s>0?[.1+(h.du||0),lerp(.3,.64,q(t)),lerp(.52,.74,q(t))]:[-.32+(h.du||0),.62,.36],cortina:(t,k,s)=>s>0?[ROT.cortina.T(k)[0],1.38,.4]:null,nicho:(t,k,s)=>s<0?[ROT.nicho.T(k)[0],1.38,.33]:null,roupa:(t,k,s)=>[s*(.2+.06*Math.sin(t*7+s)),1.02+.07*Math.sin(t*8.3+s),.06+.05*Math.sin(t*5)]};
const q=t=>S(clamp((t-.42)/.34,0,1)),BAIXO={cama:.25,arca:.45,tumba:.45,roupa:.95};
/* T: quanto tempo com as mãos no móvel · arma: [n, y] de onde ele prende a armadilha */
export function vasculha(N,h,T=1.05,arma){if(N.bu)fimBusca(N);const a=N.act,o=N.bu={h,t:0,T,arma};for(const s of['L','R']){const sg=s==='L'?-1:1,v=V();if(!arma&&!BUSCA[h.type](0,0,sg,h))continue;a.garra(s,()=>{if(arma){const t=o.t;return lugar(h,sg*(.09+.05*Math.sin(t*9+sg)),arma[1]+.05*Math.sin(t*11+sg*2),arma[0]+.05+.02*Math.sin(t*7),v)}return lugar(h,...BUSCA[h.type](o.t,h.ak||0,sg,h),v)},{e:.4,m:arma?.6:h.type==='roupa'?.35:.7})}const f=V();a.fita=()=>lugar(h,(h.type==='cama'?h.du||0:0),arma?arma[1]:BAIXO[h.type]??1.3,.05,f)}
const fimBusca=N=>{const o=N.bu;N.bu=null;if(o?.h.type==='cama'&&N.G.pl.hide!==o.h)o.h.len?.pega(null);N.act.soltaMaos(.42)};
/* ---------- por quadro ---------- */
const lz=V();
export function maosTick(G,dt){const N=G.nurse,a=N.act;if(!a?.garra)return;if(!N.on||N.state==='cena'){if(N.po||N.fe||N.bu){N.po=N.fe=N.bu=null;a.zeraMaos()}return}if(N.state==='agarra'||G.gr){N.po=N.fe=N.bu=null;return}
 if(N.po&&(N.state==='tonto'||N.alto)){N.po=null;a.soltaMaos(.2)}
 const f=N.fe;if(f){f.t+=dt;const D=f.D;if(!f.f&&f.t>(f.c?.13:.28)){f.f=1;f.ok=f.c?N.aoPassar(D):(G.naFolha(D,G.pl.p.x,G.pl.p.z,.4)?0:(G.closeDoor(D,2.4),1));if(f.ok)N.wait=f.c?.5:.35}if(f.f&&(!f.ok||f.t>(f.c?D.chv>0?.62:.4:.95))){N.fe=null;a.soltaMaos(.34)}}
 const b=N.bu;if(b){b.t+=dt;const h=b.h;if(h.type==='cama'&&!b.arma&&b.t>.36&&b.t<b.T)h.len?.pega(lugar(h,...BUSCA.cama(b.t,0,1,h),lz));if(b.t>b.T||Math.hypot(N.p.x-h.out[0],N.p.z-h.out[1])>.7)fimBusca(N)}
 /* a Baronesa aponta para cada luz, fecha a mão, e ela morre */if(N.apL){N.apT-=dt;if(N.apT<=0){N.apL=null;if(!N.po&&!N.fe&&!N.bu)a.soltaMaos(.4)}else if(a.maos.R.on)a.maos.R.m=clamp(1.1-N.apT*2.4,.05,1)}
 /* o Barão joga o fio com os dois braços de cima, um de cada vez */if(N.cos>0&&N.cD&&!N.jf){N.jf=1;const D=N.cD;for(const i of[0,1]){const v=V();a.aco[i]={e:.2,k:0,p:()=>{const h=Math.atan2(D.x-N.p.x,D.z-N.p.z),r=1.15+.55*Math.max(0,Math.sin(N.cos*15+i*3.14)),l=(i?1:-1)*.28;return v.set(N.p.x+Math.sin(h)*r+Math.cos(h)*l,1.55+.2*Math.sin(N.cos*11+i),N.p.z+Math.cos(h)*r-Math.sin(h)*l)}}}}else if(N.jf&&!(N.cos>0)){N.jf=0;a.soltaMaos()}}
/* chamado quando uma luz morre */
export function apontaLuz(N,l){if(N.po||N.bu||!N.act.garra)return;N.apL=l;N.apT=.42;const v=V();N.act.garra('R',()=>v.set(l.x,Math.max(1.5,Math.min(l.y,2.4)),l.z),{e:.18,m:.05,d:PALMR});}
