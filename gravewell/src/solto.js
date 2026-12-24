// Tira uma peça do bloco fixo do cenário e a deixa solta, pendurada ou de pano, para a física mexer.
import {THREE} from './gfx.js';import {Batch,ROOMS} from './world.js';
/* junta os materiais miúdos num só, para a peça custar um desenho */
export const junta=(b,k,q=['flat','dark','metalp','woodd','cloth'])=>{const o=b.m[k]??={p:[],n:[],u:[],c:[],i:[],a:[]};for(const j of q){const s=b.m[j];if(j===k||!s)continue;const n=o.p.length/3;for(const e of['p','n','u','a'])for(const v of s[e])o[e].push(v);for(const v of s.c)o.c.push(j==='dark'?v*.01:v);for(const v of s.i)o.i.push(v+n);delete b.m[j]}if(!o.p.length)delete b.m[k];return b};
/* peça de chão: mesma chamada da original; o = {tipo,m massa,som,ry 1 se o 3º argumento é o giro,uno material} */
export const avulso=(f,o)=>(W,B,...a)=>{const b=new Batch();b.W=W;const c0=W.col.length;const r=f(W,b,...a),cols=W.col.splice(c0);if(o.uno)junta(b,o.uno);const ry=o.ry?a[2]||0:0,c=Math.cos(ry),s=Math.sin(ry),L=[9e9,9e9,9e9],H=[-9e9,-9e9,-9e9];
 for(const k in b.m){const{p,n}=b.m[k];for(let i=0;i<p.length;i+=3){const X=p[i]*c-p[i+2]*s,Z=p[i]*s+p[i+2]*c,u=n[i]*c-n[i+2]*s,v=n[i]*s+n[i+2]*c;p[i]=X;p[i+2]=Z;n[i]=u;n[i+2]=v;for(let j=0;j<3;j++){L[j]=Math.min(L[j],p[i+j]);H[j]=Math.max(H[j],p[i+j])}}}
 const C=L.map((v,j)=>(v+H[j])/2),h=L.map((v,j)=>(H[j]-v)/2),cm=o.cm||0;C[1]-=cm*h[1];let zt=0,nt=0;for(const k in b.m){const p=b.m[k].p;for(let i=0;i<p.length;i+=3){for(let j=0;j<3;j++)p[i+j]-=C[j];if(p[i+1]>h[1]*.35){zt+=p[i+2];nt++}}}
 const g=new THREE.Group();b.build(W.mats,g);g.position.set(C[0]*c+C[2]*s,C[1],-C[0]*s+C[2]*c);g.rotation.y=ry;g.p0=g.position.clone();W.groups[W.id].add(g);(W.soltos??=[]).push({g,h,cy:cm*h[1],enc:nt?zt/nt:0,o,cols,room:W.id});return r};
/* peça pendurada do teto: fn desenha com as alturas normais da sala; o = {y ponta de baixo,r raio,m,som,l luz presa} */
export const pendura=(W,fn,x,z,ry,o)=>{const H=o.H??ROOMS[W.id].h,b=new Batch(),g=new THREE.Group();b.W=W;fn(b.at(0,0,ry,-H));if(o.uno)junta(b,o.uno);b.build(W.mats,g);g.position.set(x,H,z);g.p0=g.position.clone();W.groups[W.id].add(g);const p={g,room:W.id,L:Math.max(.3,H-o.y),X:0,Z:0,u:0,v:0,f:Math.random()*6,...o};(W.pend??=[]).push(p);return p};
/* pano: g é a peça já montada, com a barra presa em cima */
export const tecido=(W,g,o={})=>{(W.panos??=[]).push({g,room:W.id,...o});return g};
