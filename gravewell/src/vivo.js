// Pequenas coisas vivas: cadeira que balança sozinha e ratos que fogem da luz.
import {rnd,pick,clamp} from './gfx.js';import {A} from './audio.js';
const CAD={1:[['q13',16.72,24.15,1.35],['dorm',28.55,2.5,-1.9]],2:[['cost',6.3,7.8,-1.57]],3:[]};
const COR={1:['cn','ger','cen','ca','cb','cw','ce','arq','rou','esc','hid','dorm'],2:['cb','cw','ce','crip','poco','bib','gal','ate','salao','gv','cer'],3:['cb','cw','ce','ca','forn','esg','vest','lav','cm','lavd']};
export function vivo(W,G){const cap=W.cap,V={c:[],r:[],t:4,room:null};
 for(const[id,x,z,ry]of CAD[cap]){W.id=id;const g=W.parte(L=>L.obj('balanco',0,0,0,1,'#d8c0a4'),x,z,ry,0,0,0);W.solid(x,z,.72,.72,.95);V.c.push({g,id,t:rnd(6),a:0})}
 for(let k=0;k<2;k++){W.id=COR[cap][0];const g=W.parte(L=>L.obj('rato',0,0,0,1.75,'#b0a090'),0,0,0,0,0,0);g.visible=false;g.removeFromParent();W.scene.add(g);V.r.push({g,on:0})}
 W.vivo=dt=>{const P=G.pl.p;V.t-=dt;
  for(const c of V.c){if(!W.vis?.has(c.id))continue;c.t+=dt;const d=Math.hypot(P.x-c.g.p0.x,P.z-c.g.p0.z),q=G.pl.room===c.id||W.roomAt(P.x,P.z)===c.id;/* balança quando ela não está perto e para de repente */c.a+=((q&&d>1.9?1:d>1.9?.6:0)-c.a)*Math.min(1,dt*(d>1.9?.5:5));const s=Math.sin(c.t*2.6);c.g.rotation.x=s*.085*c.a;if(q&&c.a>.3&&c.s!==s>0){c.s=s>0;A.play('creakwood',{x:c.g.p0.x,z:c.g.p0.z,v:.16*c.a,rate:c.s?1.5:1.35})}}
  for(const r of V.r){if(!r.on)continue;r.k+=dt*r.v;const L=r.p,i=Math.floor(r.k);if(i>=L.length-1){r.on=0;r.g.visible=false;continue}const f=r.k-i,a=L[i],b=L[i+1];r.g.position.set(a[0]+(b[0]-a[0])*f,Math.abs(Math.sin(r.k*9))*.012,a[1]+(b[1]-a[1])*f);const h=Math.atan2(b[0]-a[0],b[1]-a[1])+Math.PI*0;r.g.rotation.y+=Math.atan2(Math.sin(h-r.g.rotation.y),Math.cos(h-r.g.rotation.y))*Math.min(1,dt*14)}
  if(V.t<0&&!G.cut){V.t=rnd(16,38);const id=W.roomAt(P.x,P.z);if(!id||!COR[cap].includes(id)||G.nurse.on)return;const[x0,z0,x1,z1]=W.salas[id].r;const r=V.r.find(r=>!r.on);if(!r)return;/* corre rente à parede mais próxima, para longe dela */
   const lx=x1-x0>z1-z0,s=lx?(Math.abs(P.z-z0)<Math.abs(P.z-z1)?z0+.22:z1-.22):(Math.abs(P.x-x0)<Math.abs(P.x-x1)?x0+.22:x1-.22),d=pick([-1,1]),u0=clamp((lx?P.x:P.z)+Math.sin(G.pl.h+(lx?0:1.57))*2.4,(lx?x0:z0)+.4,(lx?x1:z1)-.4),L=[];
   for(let k=0;k<14;k++){const u=u0+d*k*.5,q=s+rnd(-.05,.12)*(s>(lx?(z0+z1)/2:(x0+x1)/2)?-1:1),x=lx?u:q,z=lx?q:u;if(u<(lx?x0:z0)+.3||u>(lx?x1:z1)-.3||W.col.some(c=>!c.wall&&x>c.x0-.06&&x<c.x1+.06&&z>c.z0-.06&&z<c.z1+.06))break;L.push([x,z])}
   if(L.length<4)return;Object.assign(r,{on:1,k:0,p:L,v:rnd(4.6,6.2)});r.g.visible=true;r.g.rotation.y=Math.atan2(L[1][0]-L[0][0],L[1][1]-L[0][1]);A.play('pick',{x:L[0][0],z:L[0][1],v:.2,rate:2.6})}}}
