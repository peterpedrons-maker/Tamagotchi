// A forma sólida de cada esconderijo, no referencial dele (u = para o lado, y = altura, n = para fora), e as contas que impedem o corpo de entrar na madeira.
import {THREE,clamp} from './gfx.js';
const M=()=>new THREE.Matrix4(),V=new THREE.Vector3(),Q=new THREE.Vector3();
/* caixa: centro u, base y, centro n, largura, altura, fundura; m = movimento da peça (tampa, porta) */
const cx=(u,y,n,w,H,d,m)=>{const T=M().makeTranslation(u,y+H/2,n);if(m)T.premultiply(m);return{T,I:T.clone().invert(),h:[w/2,H/2,d/2]}};
const gira=(px,py,pz,ex,a)=>M().makeTranslation(px,py,pz).multiply(ex==='x'?M().makeRotationX(a):M().makeRotationY(a));
const fixo=(...L)=>{const C=L.map(b=>cx(...b));return()=>C};
const FORMA={
 arca:(()=>{const F=fixo([0,.05,.29,1.3,.55,.05],[0,.05,-.29,1.3,.55,.05],[-.63,.05,0,.05,.55,.54],[.63,.05,0,.05,.55,.54],[0,0,0,1.3,.09,.62])(),n=7,q=.32;return k=>{const m=gira(0,.6,-.32,'x',-k*1.25),L=[...F];for(let i=0;i<n;i++){const a=Math.PI*(i+.5)/n,t=Math.atan2(Math.cos(a)*.2,Math.sin(a)*q);L.push(cx(0,0,0,1.32,.026,Math.PI*q/n*.95,m.clone().multiply(gira(0,Math.sin(a)*.2,q+Math.cos(a)*q,'x',t))))}return L}})(),
 armario:(()=>{const F=fixo([-.5625,.06,0,.035,2,.58],[.5625,.06,0,.035,2,.58],[0,.06,-.28,1.11,2,.02],[0,0,0,1.16,.11,.58],[0,2.04,0,1.2,.05,.6],[-.55,.08,.285,.06,2,.03],[.55,.08,.285,.06,2,.03])();return k=>[...F,...[-1,1].map(s=>cx(-s*.2625,0,0,.525,1.9,.034,gira(s*.525,.1,.302,'y',s*k*1.75)))]})(),
 roupa:fixo([0,.2,.285,1,.78,.034],[0,.2,-.285,1,.78,.034],[-.485,.2,0,.034,.78,.58],[.485,.2,0,.034,.78,.58],[0,.18,0,.96,.06,.56]),
 tumba:(()=>{const F=fixo([0,0,.415,2.05,.74,.12],[0,0,-.415,2.05,.74,.12],[-.965,0,0,.12,.74,.71],[.965,0,0,.12,.74,.71],[0,0,0,1.9,.18,.8],[0,0,0,2.21,.12,1.11])();return k=>[...F,cx(0,.74,.34-.78*k,2.15,.16,1.05)]})(),
 cortina:fixo([-.605,0,0,.05,2.1,.84],[.605,0,0,.05,2.1,.84],[0,0,-.405,1.24,2.1,.03]),
 nicho:fixo([-.8,0,.03,.26,2.5,.59],[.8,0,.03,.26,2.5,.59],[0,0,-.3,1.9,2.5,.1]),
 /* cama: o colchão e o pano das duas pontas */cama:fixo([0,.37,0,1.9,.24,.88],[-.99,0,0,.06,1,.9],[.99,0,0,.06,1,.9])};
/* caixas do móvel quando ele está aberto em k */
export const solido=(h,k)=>{const c=h.sC??={};if(c.k===undefined||Math.abs(c.k-k)>.002){c.k=k;c.L=FORMA[h.type]?.(k)||[]}return c.L};
/* quanto a bola (u,y,n,r) entra nas caixas; soma em o o caminho de volta */
export function empurra(L,x,y,z,r,o){let m=0;for(const b of L){V.set(x,y,z).applyMatrix4(b.I);const[a,c,d]=b.h;if(Math.abs(V.x)>=a+r||Math.abs(V.y)>=c+r||Math.abs(V.z)>=d+r)continue;Q.set(clamp(V.x,-a,a),clamp(V.y,-c,c),clamp(V.z,-d,d)).sub(V).negate();let l=Q.length(),p;if(l>1e-5){if(l>=r)continue;p=r-l;Q.multiplyScalar(p/l)}else{const e=[a-Math.abs(V.x),c-Math.abs(V.y),d-Math.abs(V.z)],i=e[0]<e[1]&&e[0]<e[2]?0:e[1]<e[2]?1:2;p=e[i]+r;Q.set(0,0,0).setComponent(i,Math.sign(V.getComponent(i)||1)*p)}if(p>m){m=p;if(o)o.copy(Q).transformDirection(b.T).multiplyScalar(p)}}return m}
