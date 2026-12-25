// Portas de verdade: cada uma tem a sua dobradiça e abre sempre para o mesmo lado. Helena para, leva a mão ao trinco e abre;
// se a folha vem na direção dela, dá um passo para trás. O perseguidor abre, passa e bate a porta atrás de si.
import {clamp,pick} from './gfx.js';import {A} from './audio.js';
const W2=.635,L=1.27;
/* de que lado da parede está o ponto: +1 (z ou x maior) ou -1 */
export const ladoDe=(D,x,z)=>(D.o==='h'?z>D.z:x>D.x)?1:-1;
/* ponto no referencial da porta: u ao longo da parede, n para fora dela */
const pt=(D,u,n)=>D.o==='h'?[D.x+u,D.z+n]:[D.x+n,D.z+u];
/* D.s: em que ponta fica a dobradiça (-1 início, +1 fim da parede) · D.dir: 1 abre para o lado de coordenada menor, -1 para o outro */
const ponta=(D,k,r=L)=>{const a=k*(D.max||1.72);return pt(D,D.s*W2-D.s*Math.cos(a)*r,-D.dir*Math.sin(a)*r)};
export function acertaPortas(W){const liga={};for(const D of W.doors)for(const r of[D.a,D.b])liga[r]=(liga[r]||0)+1;for(const r in W.salas)liga[r]=(liga[r]||0)+(/^c[abwe]$/.test(r)?20:0);
 for(const D of W.doors){/* abre para dentro do cômodo, encostando na parede mais próxima; móvel no caminho muda a escolha */let b=null;for(const dir of[1,-1])for(const s of[-1,1]){D.dir=dir;D.s=s;const q=pt(D,0,-dir*.5),sala=W.roomAt(...q),dentro=sala===D.a?D.a:D.b,fora=dentro===D.a?D.b:D.a;let livre=1.75,n=0;
   for(let a=.25;a<=1.75;a+=.125){let bate=0;for(const r of[.35,.6,.85,1.05,1.24]){D.max=1;const[x,z]=ponta(D,a,r);if(W.roomAt(x,z)!==sala||W.col.some(c=>!c.off&&!c.wall&&(c.h||1)>.12&&x>c.x0-.03&&x<c.x1+.03&&z>c.z0-.03&&z<c.z1+.03))bate=1}if(bate){n++;livre=Math.min(livre,a-.13)}}
   D.max=1;const f=ponta(D,1.6,.9),tapa=W.inter.some(o=>Math.hypot(o.x-f[0],o.z-f[1])<.4)?1:0,R=W.salas[sala]?.r,m=R?(D.o==='h'?(s<0?D.x-R[0]:R[2]-D.x):(s<0?D.z-R[1]:R[3]-D.z)):9,o=R?(D.o==='h'?(s>0?D.x-R[0]:R[2]-D.x):(s>0?D.z-R[1]:R[3]-D.z)):9;
   const nota=(livre<1.3?20+(1.3-livre)*10:0)+n*.4+tapa*4+(liga[dentro]>liga[fora]?6:0)+(m>o?1:0);if(!b||nota<b.nota)b={nota,dir,s,max:clamp(livre,1.15,1.72)}}
  D.dir=b.dir;D.s=b.s;D.max=b.max;D.nota=b.nota;const h=D.o==='h',g=D.g;g.position.set(...(q=>[q[0],0,q[1]])(pt(D,D.s*W2,0)));D.base=(h?0:-Math.PI/2)+(D.s>0?Math.PI:0);g.rotation.y=D.base;D.mao=pt(D,-D.s*.53,0)}}
export const giraPorta=D=>{D.g.rotation.y=D.base-(D.o==='h'?1:-1)*D.s*D.dir*D.open*D.max};
export function installPortas(C){Object.assign(C.prototype,{
 openDoor(D,p,slam){D.want=1;D.by=p===this.nurse.p?'enf':'ela';D.sp=slam?6:D.slow?.6:p===this.pl.p?(this.pl.porta?.pr?2.5:1.25):1.6;D.slow=0;const o={x:D.x,z:D.z,r:20,occ:D.a===this.room||D.b===this.room?0:1100};if(slam){this.L.bal=.16;A.play('slam2',{...o,v:1.4,r:26})}else{A.play(pick(['dopen1','dopen2']),{...o,v:.7});if(Math.random()<.4)A.play('creak2',{...o,v:.4})}},
 closeDoor(D,sp=3){D.want=0;D.sp=sp;D.bat=0;A.play(pick(['dclose1','dclose2']),{x:D.x,z:D.z,r:18,v:.7,delay:.12})},
 tryDoor(D){if(this.pl.porta)return;if(D.chv>0&&!D.locked)return this.abreTranca(D);if(D.locked){this.pl.act.alcanca(D.mao[0],1.04,D.mao[1],.6);if(D.tr&&D.tr===this.room){D.locked=false;A.play('metal2',{v:.9});this.say('Puxei o ferrolho. Dá no monta-cargas.');this.save();return}if(D.lock!=='dentro'&&this.has(D.lock)){D.locked=false;this.F.usada={...this.F.usada,[D.lock]:1};A.play('key2',{v:1});this.say('Destranquei.');this.save();return}A.play('locked',{v:.9});this.noise(3);this.say(this.fechada(D));return}this.pegaPorta(D)},
 /* Helena para diante da porta e põe a mão no trinco (abrir) ou puxa a folha (fechar) */
 pegaPorta(D){const P=this.pl,fecha=D.want>.5,l=ladoDe(D,P.p.x,P.p.z),puxa=l===-D.dir;P.porta={D,f:0,t:0,fecha,puxa,pr:!fecha&&(this.cacando()||this.input.run),l,q:pt(D,-D.s*(puxa?.52:fecha?.1:.3),l*(puxa?.82:fecha?.68:.52))};P.v=0;P.trop=0},
 naPorta(dt){const P=this.pl,o=P.porta,D=o.D,pr=o.pr;o.t+=dt;P.v=0;P.md=0;const m=o.f===2?[D.x,D.z]:D.open>.5?ponta(D,D.open,1.1):D.mao,h=Math.atan2(m[0]-P.p.x,m[1]-P.p.z);let e=h-P.h;e=Math.atan2(Math.sin(e),Math.cos(e));P.h+=e*(1-Math.exp(-dt*(pr?16:10)));
  /* puxando, ela recua para fora do arco da folha */if(o.puxa&&!o.fecha&&o.f>0){const c=pt(D,D.s*W2,0),x=P.p.x-c[0],z=P.p.z-c[1],r=Math.hypot(x,z)||1,f=L+.27-r;if(f>0){const s=Math.min(f,dt*1.7);P.p.x+=x/r*s;P.p.z+=z/r*s;P.md=s/dt;this.W.push(P.p,.29)}}
  if(o.f===0){const x=o.q[0]-P.p.x,z=o.q[1]-P.p.z,d=Math.hypot(x,z),s=Math.min(d,dt*(pr?2.3:1.35));if(d>.02){P.p.x+=x/d*s;P.p.z+=z/d*s;P.md=s/dt;this.W.push(P.p,.29)}
   if(d<.07||o.t>(o.puxa?(pr?.75:1.3):pr?.32:.6)){o.f=1;o.t=0;o.d=pr?.46:.8;P.act.alcanca(m[0],o.fecha?1.1:1.04,m[1],o.d+.25);if(!o.fecha)A.play('pick',{v:pr?.5:.3,rate:.7,dry:1})}}
  else if(o.f===1){if(o.t>o.d*.5){if(D.locked||D.chv>0){P.porta=null;return}if(o.fecha){this.closeDoor(D);P.noise=Math.max(P.noise,2)}else{this.openDoor(D,P.p,0);P.noise=Math.max(P.noise,pr?9:3)}o.f=2;o.t=0}}
  else if(o.fecha?o.t>.3:D.open>(o.puxa?.8:.55)||o.t>1){P.porta=null;if(!o.fecha)P.por=o.puxa?.12:.3}},
 /* o perseguidor passou: a porta bate atrás dele. Se ela está no caminho da folha, fica aberta */
 bateAtras(D){const P=this.pl;if(D.locked||D.want<.5||!this.active||P.state==='cena'||this.naFolha(D,P.p.x,P.p.z,.4)||P.porta?.D===D)return false;const o={x:D.x,z:D.z,r:26,occ:D.a===this.room||D.b===this.room?0:900};D.want=0;D.sp=5.5;D.bat=1;D.by='enf';A.play('slam2',{...o,v:1.25,rate:.9,delay:.14});if(!this.F.tutP&&this.room&&(D.a===this.room||D.b===this.room)){this.F.tutP=1;this.after(.6,()=>this.say('A porta... Vou ter que parar para abrir de novo.',3))}return true},
 /* o ponto está na área por onde a folha varre? */
 naFolha(D,x,z,m=.2){const[hx,hz]=pt(D,D.s*W2,0),n=(D.o==='h'?z-D.z:x-D.x)*-D.dir,u=(D.o==='h'?x-D.x:z-D.z);return n>-.32&&Math.abs(u)<1.9&&Math.hypot(x-hx,z-hz)<L+m&&(n>.32||Math.abs(u)<W2+.3)},
 doors(dt){const P=this.pl,I=this.input;for(const D of this.W.doors){if(D.open!==D.want){const s=(D.sp||3.4)*dt;D.open=D.want>D.open?Math.min(D.want,D.open+s):Math.max(D.want,D.open-s);if(D.bat&&D.open===0){D.bat=0;this.L.bal=Math.max(this.L.bal||0,.1)}}giraPorta(D);if(D.chv>0&&(D.chv-=dt)<=0)D.chv=D.fc=0;
   const n=D.o==='h'?P.p.z-D.z:P.p.x-D.x,u=D.o==='h'?P.p.x-D.x:P.p.z-D.z,an=Math.abs(n);
   /* andar contra a porta fechada: ela para e abre */if(P.ctl&&D.want<.5&&D.open<.3&&!D.locked&&!(D.chv>0)&&!(this.freezeT>0)&&I.mag>.3&&Math.abs(u)<.62&&an<(Math.sign(n)===-D.dir?.8:.5)&&-Math.sign(n)*(D.o==='h'?Math.cos(P.h):Math.sin(P.h))>.6)this.pegaPorta(D);
   /* a folha é sólida: não atravessa Helena */if(D.open>.04&&P.state==='livre'&&!(P.porta?.D===D&&P.porta.puxa&&!P.porta.fecha)&&an<1.7&&Math.abs(u)<1.9){const a=pt(D,D.s*W2,0),b=ponta(D,D.open),x=b[0]-a[0],z=b[1]-a[1],t=clamp(((P.p.x-a[0])*x+(P.p.z-a[1])*z)/(x*x+z*z),0,1),qx=P.p.x-a[0]-x*t,qz=P.p.z-a[1]-z*t,d=Math.hypot(qx,qz);if(d<.24&&d>1e-4){P.p.x+=qx/d*(.24-d);P.p.z+=qz/d*(.24-d);this.W.push(P.p,.3);P.sync();/* presa atrás da folha aberta: empurrando, a porta cede e fecha */const c=pt(D,-D.s*W2,0),k1=x*(c[1]-a[1])-z*(c[0]-a[0]),k2=x*(P.p.z-a[1])-z*(P.p.x-a[0]),N=this.nurse;if(I.mag>.3&&D.want>.5&&D.open>.9&&k1*k2<0&&-(Math.sin(I.ang)*qx+Math.cos(I.ang)*qz)/d>.35&&!(N.on&&Math.hypot(N.p.x-D.x,N.p.z-D.z)<1.1)){if((D.emp=(D.emp||0)+dt)>.28){D.emp=0;this.closeDoor(D,2)}}else D.emp=Math.max(0,(D.emp||0)-dt*2)}}
   if(D.want>.5&&D.open===1&&D.by==='enf'){const N=this.nurse,q=Math.hypot(N.p.x-D.x,N.p.z-D.z);if(q>3&&!this.naFolha(D,P.p.x,P.p.z,.5)&&N.state!=='caca')this.closeDoor(D)}}}
})}
/* o caminho dele passa por esta porta? */
export function cruza(D,p,path,i){let x=p.x,z=p.z;const h=D.o==='h';for(let k=i;k<Math.min(path.length,i+4);k++){const[a,b]=path[k],n0=h?z-D.z:x-D.x,n1=h?b-D.z:a-D.x;if(n0*n1<=0&&n0!==n1){const t=n0/(n0-n1),u=h?x+(a-x)*t-D.x:z+(b-z)*t-D.z;if(Math.abs(u)<.75)return true}x=a;z=b}return false}
