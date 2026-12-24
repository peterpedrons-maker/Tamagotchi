// Câmera de filme: cada sala tem planos fixos, escolhidos por quanto do chão enxergam. A câmera quase não anda, só acompanha
// devagar com o olhar; no corredor ela corre num trilho, e na caçada fica à frente, para mostrar quem vem atrás.
import {THREE,clamp,lerp} from './gfx.js';import {ROOMS,ZONES} from './world.js';
const dif=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
/* a linha da câmera até ela, em 3D: móvel baixo não tapa */
/* varal estendido tapa a lente mesmo sem ser sólido; e cantos onde algo pendurado fica na frente */const TAPA={1:[{x0:10,x1:16,z0:24.9,z1:25.1,h:2.15}]},RUIM={2:[[23.4,.4]],3:[[10.4,20.4]]};
const livre=(W,p,x,z,y=1.2)=>{const dx=x-p[0],dz=z-p[2];for(const c of W.tapa?[...W.tapa,...W.col]:W.col){if(c.off)continue;let a=0,b=1,ok=1;for(const[o,d,l,h]of[[p[0],dx,c.x0,c.x1],[p[2],dz,c.z0,c.z1]]){if(Math.abs(d)<1e-6){if(o<l||o>h){ok=0;break}continue}let s=(l-o)/d,t=(h-o)/d;if(s>t)[s,t]=[t,s];a=Math.max(a,s);b=Math.min(b,t);if(a>b){ok=0;break}}if(ok&&Math.min(lerp(p[1],y,a),lerp(p[1],y,b))<(c.h??3))return false}return true};
export class Filme{
 constructor(G){this.G=G;this.T=new THREE.Vector3();this.P=new THREE.Vector3()}
 monta(W){this.W=W;W.tapa=TAPA[this.G.cap];const ru=RUIM[this.G.cap]||[];this.S={};this.s=null;for(const id in W.salas){const R=ROOMS[id];if(!R?.r)continue;const[x0,z0,x1,z1]=R.r,w=x1-x0,d=z1-z0,H=R.h||3;
   if(Math.max(w,d)/Math.min(w,d)>=2.3&&Math.min(w,d)<=3.6){this.S[id]=[-1,1].map(l=>({tr:1,l,x:w>d,a:w>d?x0:z0,b:w>d?x1:z1,c:w>d?(z0+z1)/2:(x0+x1)/2,m:Math.min(w,d)/2,y:Math.min(2.35,H-.45)}));continue}
   const pt=[];for(let z=z0+.25;z<z1;z+=.5)for(let x=x0+.25;x<x1;x+=.5)if(W.walkable(x,z,x,z))pt.push([x,z]);
   const y=Math.min(H-.4,3.3),q=.38,mx=(x0+x1)/2,mz=(z0+z1)/2,C=[];for(const k of ZONES)if(k[0]===id&&k[5][0]>x0+.2&&k[5][0]<x1-.2&&k[5][2]>z0+.2&&k[5][2]<z1-.2)C.push([k[5],.05]);for(const[a,b]of[[x0+q,z0+q],[x1-q,z0+q],[x0+q,z1-q],[x1-q,z1-q]])C.push([[a,y,b],0]);if(w>7)C.push([[mx,y,z0+q],-.05],[[mx,y,z1-q],-.05]);if(d>7)C.push([[x0+q,y,mz],-.05],[[x1-q,y,mz],-.05]);
   /* câmera dentro de armário ou atrás de coluna não serve */const V=C.filter(([p])=>!ru.some(q=>Math.hypot(p[0]-q[0],p[2]-q[1])<.7)&&!W.col.some(c=>!c.off&&p[0]>c.x0-.12&&p[0]<c.x1+.12&&p[2]>c.z0-.12&&p[2]<c.z1+.12&&(c.h??3)>p[1]-.25)).map(([p,b])=>({p,b,v:pt.map(([x,z])=>{const e=Math.hypot(x-p[0],z-p[2]);return e>1.5&&e<13&&livre(W,p,x,z)?(e>2.2?1:.6):0})}));
   const L=[],falta=pt.map(()=>1);while(L.length<4&&V.length){let m=null,ms=0;for(const c of V){if(L.includes(c))continue;let s=0;for(let i=0;i<pt.length;i++)s+=c.v[i]*falta[i];s=s/pt.length+(L.length?0:c.b);if(s>ms){ms=s;m=c}}if(!m||ms<(L.length?.035:0))break;L.push(m);m.v.forEach((v,i)=>{if(v)falta[i]=0})}
   this.S[id]=L.map(c=>({p:c.p}));this.S[id].cob=1-falta.reduce((a,b)=>a+b,0)/Math.max(1,pt.length)}}
 corta(){this.s=null}
 lugar(s,P){if(!s.tr)return s.p;const D=3.9,a=s.x?P.x:P.z,k=clamp(a+s.l*D,s.a+.35,s.b-.35),c=s.c-Math.sign((s.x?P.z:P.x)-s.c||1)*s.m*.42;return s.x?[k,s.y,c]:[c,s.y,k]}
 /* nota do plano: ve ela? distância boa? */
 nota(s,P){const p=this.lugar(s,P),d=Math.hypot(p[0]-P.x,p[2]-P.z);let n=livre(this.W,p,P.x,P.z)?5:0;n-=d<2.1?(2.1-d)*3:0;n-=Math.max(0,d-7)*.25;if(s.tr){const G=this.G,N=G.nurse,h=G.pl.h,f=s.x?Math.sin(h):Math.cos(h);n+=(N.on&&N.state==='caca'?f*s.l:-f*s.l)*.9}return n}
 livre(p,x,z,y){return livre(this.W,p,x,z,y)}
 tick(dt){const G=this.G,c=G.cam,P=G.pl.p,r=this.W.roomAt(P.x,P.z)||G.room;let L=this.S[r];if(!L?.length){L=this.S[G.room];if(!L?.length)return false}
  this.tc=(this.tc||0)+dt;let cut=!this.s||G.fReset;if(!cut&&this.r!==r){/* na soleira espera ela entrar de vez */this.so=(this.so||0)+dt;const ve=q=>livre(this.W,this.lugar(q,P),P.x,P.z);if(this.so>.8||(this.so>.12&&(L.some(ve)||!ve(this.s))))cut=true}else this.so=0;
  if(!cut&&this.tc>.9){this.ch=(this.ch||0)-dt;if(this.ch<=0){this.ch=.12;const n=this.nota(this.s,P);let m=n;for(const q of this.S[this.r])m=Math.max(m,this.nota(q,P));this.ru=m>n+(n<2?.8:2.6)?(this.ru||0)+.12:0;if(this.ru>=.36)cut=true}}
  if(cut){G.fReset=0;this.r=r;this.ru=0;this.so=0;this.tc=0;let b=null,m=-99;for(const s of L){/* corte que inverte a tela confunde o controle: só quando não há outro jeito */const q=this.lugar(s,P),n=this.nota(s,P)-(G.camYaw!==undefined&&G.input.held&&Math.abs(dif(G.camYaw,Math.atan2(P.x-q[0],P.z-q[2])))>1.9?1.9:0);if(n>m){m=n;b=s}}const novo=b!==this.s;this.s=b;if(novo||this.pr!==r){this.pr=r;const p=this.lugar(b,P);this.P.set(...p);this.T.set(P.x,1.02,P.z);this.c0=1}}
  const s=this.s,p=this.lugar(s,P),mv=G.pl.v||0;
  /* mão de operador: o quadro chega sempre um pouco atrasado */const k=1-Math.exp(-dt*(s.tr?1.5:.9)),kt=1-Math.exp(-dt*2.1);let qx=p[0],qz=p[2];if(!s.tr){const d=Math.hypot(P.x-qx,P.z-qz),e=clamp((d-4)*.16,0,.8);qx+=(P.x-qx)/d*e;qz+=(P.z-qz)/d*e}
  this.P.x=lerp(this.P.x,qx,k);this.P.z=lerp(this.P.z,qz,k);this.P.y=p[1];this.T.x=lerp(this.T.x,P.x+Math.sin(G.pl.h)*.35*Math.min(1,mv),kt);this.T.z=lerp(this.T.z,P.z+Math.cos(G.pl.h)*.35*Math.min(1,mv),kt);
  /* nunca deixa ela sair do quadro */const dx=this.T.x-P.x,dz=this.T.z-P.z,e=Math.hypot(dx,dz);if(e>1.5){this.T.x=P.x+dx/e*1.5;this.T.z=P.z+dz/e*1.5}
  const d=Math.hypot(this.T.x-this.P.x,this.T.z-this.P.z),fv=clamp(2*Math.atan(2.55/Math.max(1.2,d))*57.3,34,s.tr?54:56)*(G.sc.aspect<1.4?1.18:1);this.fv=this.c0?fv:lerp(this.fv??fv,fv,1-Math.exp(-dt*.9));
  c.position.copy(this.P);c.fov=this.fv;c.lookAt(this.T.x,this.T.y+.1,this.T.z);const y=Math.atan2(this.T.x-this.P.x,this.T.z-this.P.z);
  /* no corte, a direção que o dedo segura continua valendo; soltou ou mudou, vale a câmera nova */if(this.c0){G.input.corte?.(dif(y,G.camYaw??y));this.c0=0}G.camYaw=y;return true}
}
