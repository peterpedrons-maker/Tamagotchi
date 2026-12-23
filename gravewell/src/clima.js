// O tempo lá fora e o prédio por dentro: relâmpago nas janelas, chuva que se ouve mais perto do vidro, goteiras, lâmpadas que balançam, névoa por sala.
import {rnd,pick,clamp,lerp} from './gfx.js';import {A} from './audio.js';import {rain,thunder} from './cine.js';
/* névoa rente ao chão, por sala */
const NEV={1:{_:.3,esc:.9,cap:.55,cir:.45,rou:.4,cw:.45},2:{_:.42,crip:1.1,poco:1,jard:1.5,cb:.6,cw:.6,torre:.5,salao:.35,bib:.2},3:{_:.38,esg:1.3,fri:1.2,forn:.5,cora:.8,ca:.6,cb:.6,cw:.6,ce:.6,gab:.18,qua:.25}};
/* tom de cada capítulo: sombras · luzes */
const TOM={1:[[.9,1.02,1.06],[1.05,1.01,.93]],2:[[.98,.95,1.12],[1.07,1,.9]],3:[[1.07,.95,.99],[1.04,1.01,.95]]};
const GOT={1:['esc','cir','rou','cw'],2:['crip','poco','cb','cw','jard'],3:['esg','fri','lav','cw','ca','cora']};
export class Clima{
 constructor(G){this.G=G;this.t=rnd(14,24);this.g=rnd(2,5);this.f=[];this.n=.3;this.o=0;this.cv=-1}
 cap(n){const u=this.G.sc.u,[s,l]=TOM[n];u.somb.value.setRGB(...s);u.luz.value.setRGB(...l);this.f=[];this.t=rnd(14,24);this.got=null}
 raio(k=1){/* dois ou três clarões curtos e o apagar */const f=this.G.opt.fx?k:k*.3;this.f=[[0,.07,f],[.13,.05,f*.35],[.21,.34,f*.9]];this.ft=0}
 tick(d,jogo){const G=this.G,L=G.L,W=G.W,cap=G.cap,P=G.pl.p;let r=0;if(this.f.length){this.ft+=d;for(const[a,b,k]of this.f)if(this.ft>=a&&this.ft<a+b)r=Math.max(r,k*(1-(this.ft-a)/b*.7));if(this.ft>1)this.f=[]}L.raio=r;
  const N=NEV[cap];this.n=lerp(this.n,N[G.room]??N._,1-Math.exp(-d*1.6));L.nevoa=this.n;
  /* no terceiro andar o prédio respira: a luz de fundo sobe e desce junto */if(cap===3)L.a0=1.5+Math.sin(G.time*1.15)*.16;
  if(!jogo){if(this.cv>0){this.cv=0;rain.off()}return}
  /* janela mais perto manda no som da chuva */let q=99;for(const l of W.lights)if(l.moon&&W.vis?.has(l.room))q=Math.min(q,Math.hypot(l.x-P.x,l.z-P.z)+(l.room===G.room?0:3));const v=cap===3?0:q<14?.05+.2*clamp(1-q/11,0,1):cap===1?.035:0,es=G.pl.state==='escondida';if(Math.abs(v-this.cv)>.012||es!==this.es){this.cv=v;this.es=es;v?rain.on(v*(es?.5:1),es?500:q<14?1500+1700*clamp(1-q/8,0,1):600):rain.off()}
  if(v&&(this.t-=d)<0){this.t=rnd(20,46);const k=rnd(.55,1);if(q<14)this.raio(k);const dl=rnd(.35,2.2);thunder((q<14?.42:.2)*k,dl);G.after(dl,()=>{L.bal=Math.max(L.bal||0,.05)})}
  /* goteira: sempre no mesmo canto de cada sala, dá para se orientar por ela */if((this.g-=d)<0){this.g=rnd(1.1,3.2);const c=GOT[cap].filter(r=>W.vis?.has(r));if(c.length){const id=c.includes(G.room)?G.room:pick(c),R=W.salas[id].r;const x=lerp(R[0],R[2],.22),z=lerp(R[1],R[3],.8);A.play('splash',{x,z,v:.13,rate:rnd(2.3,2.9),r:13,dur:.3,occ:id===G.room?0:1300})}}}
}
