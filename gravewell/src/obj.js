// Móveis e objetos de fotogrametria/escultura (Poly Haven, CC0), já reduzidos e num atlas só.
import {THREE,surf,pixela} from './gfx.js';
export const O={};
export async function carregaObj(M){const L=new THREE.TextureLoader(),T=async(n,c)=>{const t=await L.loadAsync('obj/'+n+'.webp');t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=2;if(c)t.colorSpace=THREE.SRGBColorSpace;return t};
 const[b,a,n]=await Promise.all([fetch('obj/obj.bin').then(r=>r.arrayBuffer()),T('obj',1),T('obj_n')]),l=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,l))),o=4+l;
 for(const k in h){const e=h[k];O[k]={p:Float32Array.from(new Int16Array(b,o+e.p,e.v*3),v=>v/32767*e.k),n:Float32Array.from(new Int8Array(b,o+e.n,e.v*3),v=>v/127),u:Float32Array.from(new Uint16Array(b,o+e.u,e.v*2),v=>v/65535),i:new Uint16Array(b,o+e.i,e.c),b:e.b}}
 pixela(a,512,1);pixela(n,512);M.obj=surf(a,n,{sp:.36,sh:30,ns:.65})}
const E=new THREE.Euler(),Q=new THREE.Matrix4(),V=new THREE.Vector3(),N=new THREE.Vector3(),C=new THREE.Color();
/* soma o objeto ao lote; s = escala (número ou [x,y,z]); r = giro [x,y,z] */
export function poe(b,M,nome,x,y,z,s=1,col='#fff',r){const o=O[nome];if(!o)throw Error('sem objeto '+nome);const[sx,sy,sz]=Array.isArray(s)?s:[s,s,s];C.set(col);Q.makeRotationFromEuler(E.set(...(r||[0,0,0])));const k=b.p.length/3,n=o.p.length/3;
 for(let i=0;i<n;i++){const j=i*3;V.set(o.p[j]*sx,o.p[j+1]*sy,o.p[j+2]*sz).applyMatrix4(Q);V.x+=x;V.y+=y;V.z+=z;V.applyMatrix4(M);b.p.push(V.x,V.y,V.z);N.set(o.n[j]/sx,o.n[j+1]/sy,o.n[j+2]/sz).normalize().transformDirection(Q).transformDirection(M);b.n.push(N.x,N.y,N.z);b.u.push(o.u[i*2],o.u[i*2+1]);b.c.push(C.r,C.g,C.b);b.a.push(0,0,0,0)}
 for(const v of o.i)b.i.push(k+v)}
