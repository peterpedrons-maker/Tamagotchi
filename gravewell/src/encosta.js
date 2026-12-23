// Encosta de verdade: mede o móvel depois de montado e o leva até a parede atrás dele; nada entra na parede nem fica solto a um palmo dela.
const FACE=.128,PULA={glow:1,teia:1,shaft:1,dec:1},Q=Math.PI/2;
const com=(f,ry,perto)=>(W,B,...a)=>{const n={},R=W.salas[W.id];if(!R||B!==W.B)return f(W,B,...a);for(const k in B.m)n[k]=B.m[k].p.length;const c0=W.col.length,h0=W.hides.length,i0=W.inter.length,g=W.groups[W.id],g0=g?g.children.length:0;const r=f(W,B,...a);
 let x0=9e9,x1=-9e9,z0=9e9,z1=-9e9;for(const k in B.m){if(PULA[k])continue;const p=B.m[k].p;for(let i=n[k]||0;i<p.length;i+=3){if(p[i]<x0)x0=p[i];if(p[i]>x1)x1=p[i];if(p[i+2]<z0)z0=p[i+2];if(p[i+2]>z1)z1=p[i+2]}}
 if(g)for(let i=g0;i<g.children.length;i++){const m=g.children[i];m.updateMatrixWorld(true);m.traverse(q=>{if(!q.isMesh||PULA[q.userData.k])return;q.geometry.computeBoundingBox();const b=q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld);x0=Math.min(x0,b.min.x);x1=Math.max(x1,b.max.x);z0=Math.min(z0,b.min.z);z1=Math.max(z1,b.max.z)})}
 if(x0>8e9)return r;const[X0,Z0,X1,Z1]=R.r,n_=z0-Z0-FACE,s_=Z1-z1-FACE,w_=x0-X0-FACE,e_=X1-x1-FACE;let dx=0,dz=0;
 /* encosta as costas */if(ry){const t=a[2]||0,q=Math.round(t/Q);if(Math.abs(t-q*Q)<.06){const k=((q%4)+4)%4;if(k===0&&n_<perto)dz=-n_;if(k===2&&s_<perto)dz=s_;if(k===1&&w_<perto)dx=-w_;if(k===3&&e_<perto)dx=e_}}
 /* nada atravessa a parede */if(n_+dz<0)dz=-n_;else if(s_-dz<0)dz=s_;if(w_+dx<0)dx=-w_;else if(e_-dx<0)dx=e_;
 if(Math.abs(dx)<.004&&Math.abs(dz)<.004)return r;
 for(const k in B.m){const p=B.m[k].p;for(let i=n[k]||0;i<p.length;i+=3){p[i]+=dx;p[i+2]+=dz}}
 for(let i=c0;i<W.col.length;i++){const c=W.col[i];c.x0+=dx;c.x1+=dx;c.z0+=dz;c.z1+=dz}
 for(let i=h0;i<W.hides.length;i++){const h=W.hides[i];h.x+=dx;h.z+=dz;h.out[0]+=dx;h.out[1]+=dz;h.eye[0]+=dx;h.eye[2]+=dz}
 for(let i=i0;i<W.inter.length;i++){W.inter[i].x+=dx;W.inter[i].z+=dz}
 if(g)for(let i=g0;i<g.children.length;i++){const m=g.children[i];m.position.x+=dx;m.position.z+=dz;if(m.p0){m.p0.x+=dx;m.p0.z+=dz}}
 return r};
/* com frente e costas: x,z,ry · sem frente: só não entra na parede */
const RY='bed curtain wardrobe shelf filecab chair armor roupa arca banco carrinho criado maca pia maquina escada berco contencao poltrona sofa aparador busto estatua desk'.split(' '),SO='vaso mala caixas caixote barril tambor cesto cavalinho coberto piano mesinha globo livros urna roda gaiola wheelchair biombo'.split(' ');
export const encostados=O=>{const o={};for(const k of RY)if(O[k])o[k]=com(O[k],1,k==='chair'?.22:k==='desk'?.3:.5);for(const k of SO)if(O[k])o[k]=com(O[k],0,0);return o};
