// Cortinas e tapeçarias dos esconderijos: pano de verdade, preso por argolas que correm no trilho. Escorrega pelo corpo de quem passa,
// a mão puxa a beirada, e ele junta em pregas de um lado e depois volta sozinho. E o monte de lençóis do carrinho, que afunda e se fecha por cima dela.
import {THREE,clamp} from './gfx.js';import {contato} from './lencol.js';
const DT=1/60,V=new THREE.Vector3();
export class Cortinado{
 /* lado: -1 = junta para a esquerda, 1 = para a direita; prega = largura de cada prega; frente = até onde o pano pode ir para trás */
 constructor({g,room,lado,topo,w,abrigo,resto=.3,fundo=-.6}){Object.assign(this,{g,room,lado,w,abrigo,resto,fundo});this.k=this.kv=0;this.ts=-9;this.mao=null;this.raio=w/2+1;
  let y0=9e9;this.M=[];g.traverse(m=>{if(m.isMesh){const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)y0=Math.min(y0,p.getY(i))}});this.y0=y0;this.y1=topo;this.h=topo-y0;
  const nx=this.nx=Math.max(8,Math.round(w/.062)),ny=this.ny=13,n1=this.n1=nx+1,c=n1*(ny+1);this.dx=w/nx;this.dy=this.h/ny;this.p=new Float32Array(c*3);this.q=new Float32Array(c*3);this.r=new Float32Array(c*3);this.N=new Float32Array(c*3);this.on=false;this.par=0;
  /* linha 0 = trilho */for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)this.r.set([-w/2+i*this.dx,topo-j*this.dy,0],(j*n1+i)*3);this.p.set(this.r);this.q.set(this.r);
  g.traverse(m=>{if(!m.isMesh)return;const G=m.geometry,P=G.attributes.position,Q=G.attributes.normal,n=P.count,I=new Uint16Array(n),F=new Float32Array(n*4);for(let i=0;i<n;i++){const u=clamp((P.getX(i)+w/2)/this.dx,0,nx-1e-4),v=clamp((topo-P.getY(i))/this.dy,0,ny-1e-4),a=u|0,b=v|0;I[i]=b*n1+a;F[i*4]=u-a;F[i*4+1]=v-b;F[i*4+2]=P.getZ(i);/* argolas passam acima do trilho */F[i*4+3]=Math.max(0,P.getY(i)-topo)}G.computeBoundingSphere();G.boundingSphere.radius+=.8;this.M.push({P,Q,I,F,p0:P.array.slice(),n0:Q.array.slice()})})}
 zera(){this.p.set(this.r);this.q.set(this.r);this.on=false;this.mao=null;this.k=this.kv=0;for(const m of this.M){m.P.array.set(m.p0);m.Q.array.set(m.n0);m.P.needsUpdate=m.Q.needsUpdate=true}}
 acorda(){this.on=true;this.par=0}
 abre(k){if(k!==this.k){this.k=k;this.acorda()}}
 loc(v,o){return this.g.worldToLocal(o.copy(v))}
 /* a mão segura a beirada solta na altura em que está */
 pega(v){if(!v){this.mao=null;return}const o=this.loc(v,V),m=this.mao??={k:0};m.x=o.x;m.y=o.y;m.z=o.z;m.j=clamp(Math.round((this.y1-o.y)/this.dy),1,this.ny);this.acorda()}
 sopra(k){const{q,n1,ny}=this;for(let j=1;j<=ny;j++)for(let i=0;i<n1;i++)q[(j*n1+i)*3+2]-=k*.012*(j/ny)*(.6+.4*Math.sin(i*.9+k*7));this.acorda()}
 passo(cs){const{p,q,nx,ny,n1,dx,dy,w}=this,c=n1*(ny+1),s=this.lado,Y=.012-this.g.position.y;let mv=0;
  /* argolas: correm no trilho atrás da mão */const kv=clamp(this.k-this.kv,-DT*3.2,DT*3.2);this.kv+=kv;const e=1-this.kv*(1-this.resto),fx=s*w/2;for(let i=0;i<=nx;i++){const x=-w/2+i*dx;p[i*3]=q[i*3]=fx+(x-fx)*e}
  for(let k=n1*3;k<c*3;k+=3){for(let a=0;a<3;a++){const v=(p[k+a]-q[k+a])*.975;q[k+a]=p[k+a];p[k+a]+=v}p[k+1]-=9.8*DT*DT}
  const m=this.mao;if(m)m.k=Math.min(1,m.k+DT*8);const B=s<0?nx:0;
  const une=(a,b,lo,hi,sf)=>{const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],d=Math.sqrt(x*x+y*y+z*z)||1e-6,E=d>hi?d-hi:d<lo?(d-lo)*sf:0;if(!E)return;const fa=a<n1*3?0:1,fb=b<n1*3?0:1,W=E/d/((fa+fb)||1);if(fa){p[a]+=x*W;p[a+1]+=y*W;p[a+2]+=z*W}if(fb){p[b]-=x*W;p[b+1]-=y*W;p[b+2]-=z*W}};
  for(let it=0;it<6;it++){
   for(let j=1;j<=ny;j++)for(let i=0;i<=nx;i++){const k=(j*n1+i)*3;une(k-n1*3,k,dy*.8,dy*1.004,.5);if(i<nx){/* o pano junta como as argolas */une(k,k+3,dx*e*.8,dx*Math.min(1.45,e+.4),.35);if(it<2)une(k-n1*3,k+3,dy*.7,Math.hypot(dx*1.2,dy),.3)}if(j>1)une(k-n1*6,k,dy*1.5,dy*2.01,.15)}
   if(m)for(let r=-3;r<=3;r++){const j=m.j+r;if(j<1||j>ny)continue;const f=m.k*Math.exp(-r*r*.45)*.9;for(let u=0;u<2;u++){const k=(j*n1+B+s*u)*3,o=s*u*dx*.25,g=f*(u?.4:1);p[k]+=(m.x+o-p[k])*g;p[k+2]+=(m.z-p[k+2])*g;if(!r)p[k+1]+=(m.y-p[k+1])*g*.5}}
   for(let k=n1*3;k<c*3;k+=3){for(const b of cs)contato(p,q,k,b,it===5);if(p[k+1]<Y)p[k+1]=Y;/* fica entre os montantes */const X=w/2+.02;if(s*p[k]>X)p[k]=s*X;if(p[k+2]<this.fundo)p[k+2]=this.fundo}}
  for(let k=n1*3;k<c*3;k++)mv=Math.max(mv,Math.abs(p[k]-q[k]));if(mv<.0006&&!m&&!cs.length&&Math.abs(this.k-this.kv)<.001){if((this.par+=DT)>.5&&this.kv<.001){this.on=false;this.volta=1}}else this.par=0;this.sujo=1}
 pinta(){if(this.volta){this.volta=0;/* parou: assenta de vez, sem estalo */}if(!this.sujo)return;this.sujo=0;const{p,N,nx,ny,n1,dx}=this;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=(j*n1+i)*3,a=i<nx?k+3:k,b=i?k-3:k,c=j<ny?k+n1*3:k,d=j?k-n1*3:k,ux=p[a]-p[b],uy=p[a+1]-p[b+1],uz=p[a+2]-p[b+2],vx=p[d]-p[c],vy=p[d+1]-p[c+1],vz=p[d+2]-p[c+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.hypot(x,y,z)||1;N[k]=x/l;N[k+1]=y/l;N[k+2]=z/l}
  for(const{P,Q,I,F,n0}of this.M){const o=P.array,O=Q.array;for(let v=0,e=I.length;v<e;v++){const a=I[v]*3,b=a+3,c=a+n1*3,d=c+3,f=F[v*4],g=F[v*4+1],A=(1-f)*(1-g),B=f*(1-g),C=(1-f)*g,D=f*g,q=v*3;let tx=(p[b]-p[a])*(1-g)+(p[d]-p[c])*g,ty=(p[b+1]-p[a+1])*(1-g)+(p[d+1]-p[c+1])*g,tz=(p[b+2]-p[a+2])*(1-g)+(p[d+2]-p[c+2])*g;const tl=Math.hypot(tx,ty,tz)||1e-5,r=tl/dx,/* pregas mais fundas onde o pano junta, rasas onde estica */am=clamp(1.75-r*.75,.25,1.65);tx/=tl;ty/=tl;tz/=tl;
    const X=N[a]*A+N[b]*B+N[c]*C+N[d]*D,Y=N[a+1]*A+N[b+1]*B+N[c+1]*C+N[d+1]*D,Z=N[a+2]*A+N[b+2]*B+N[c+2]*C+N[d+2]*D,z=F[v*4+2]*am;o[q]=p[a]*A+p[b]*B+p[c]*C+p[d]*D+X*z;o[q+1]=p[a+1]*A+p[b+1]*B+p[c+1]*C+p[d+1]*D+Y*z+F[v*4+3];o[q+2]=p[a+2]*A+p[b+2]*B+p[c+2]*C+p[d+2]*D+Z*z;
    /* normal: a da prega, no referencial do pano dobrado */const nx0=n0[q]*am/Math.max(.2,r),ny0=n0[q+1],nz0=n0[q+2],wx=Y*tz-Z*ty,wy=Z*tx-X*tz,wz=X*ty-Y*tx,h=nx0*tx+ny0*wx+nz0*X,i=nx0*ty+ny0*wy+nz0*Y,j=nx0*tz+ny0*wz+nz0*Z,l=1/(Math.hypot(h,i,j)||1);O[q]=h*l;O[q+1]=i*l;O[q+2]=j*l}P.needsUpdate=Q.needsUpdate=true}}
}
/* monte: trouxas soltas que cedem ao corpo e voltam para o lugar, por cima dela */
export class Monte{
 constructor({g,room,L,abrigo,hx,hz,y0,y1}){Object.assign(this,{g,room,abrigo,hx,hz,y0,y1});this.raio=1.1;this.on=false;this.par=0;this.k=0;this.L=L.map(l=>({...l,p:[...l.c],v:[0,0,0]}));this.M=[];g.traverse(m=>{if(m.isMesh){const P=m.geometry.attributes.position;m.geometry.computeBoundingSphere();m.geometry.boundingSphere.radius+=.4;/* tamanho real de cada trouxa, para nenhuma varar a lona */for(const l of this.L){let x=0,z=0;for(let i=l.i0;i<l.i1;i+=3){x=Math.max(x,Math.abs(P.array[i]-l.c[0]));z=Math.max(z,Math.abs(P.array[i+2]-l.c[2]))}l.sx=Math.min(1,(hx-.02)/x);l.sz=Math.min(1,(hz-.01)/z);l.hx=Math.max(0,hx-x*l.sx);l.hz=Math.max(0,hz-z*l.sz)}this.M.push({P,p0:P.array.slice()})}})}
 zera(){for(const l of this.L){l.f=0;l.p=[...l.c];l.v=[0,0,0]}this.on=false;this.k=0;this.sujo=1;this.pinta()}
 acorda(){this.on=true;this.par=0}abre(k){if(k!==this.k){this.k=k;this.acorda()}}pega(){}sopra(){}
 loc(v,o){return this.g.worldToLocal(o.copy(v))}
 passo(cs){let mv=0;for(const l of this.L){const{p,v,c,r}=l,q=[...p];/* k = alguém revira por fora */const al=[c[0]+Math.sign(c[0]||1)*this.k*.16,c[1]+this.k*(.16+.1*Math.sin(c[0]*19)),c[2]+this.k*.05];for(let a=0;a<3;a++){v[a]=(v[a]+(al[a]-p[a])*46*DT)*.86;p[a]+=v[a]*DT}for(const b of cs)contato(p,null,0,[b[0],b[1],b[2],b[3],b[4],b[5],b[6]+r*.62],0);p[1]=clamp(p[1],this.y0,this.y1);/* abaixo da borda, a trouxa fica espremida dentro da lona */const f=l.f=clamp((c[1]-.002-p[1])/.012,0,1),X=Math.max(l.hx,Math.abs(c[0])),Z=Math.max(l.hz,Math.abs(c[2])),lx=X+(l.hx-X)*f,lz=Z+(l.hz-Z)*f;p[0]=clamp(p[0],-lx,lx);p[2]=clamp(p[2],-lz,lz);for(let a=0;a<3;a++){const d=p[a]-q[a];v[a]=clamp(d/DT,-2,2);mv=Math.max(mv,Math.abs(d))}}if(mv<.0004&&!cs.length&&!this.k){if((this.par+=DT)>.4)this.on=false}else this.par=0;this.sujo=1}
 pinta(){if(!this.sujo)return;this.sujo=0;for(const{P,p0}of this.M){const o=P.array;for(const l of this.L){const x=l.p[0]-l.c[0],y=l.p[1]-l.c[1],z=l.p[2]-l.c[2];const a=1+(l.sx-1)*(l.f||0),b=1+(l.sz-1)*(l.f||0);for(let i=l.i0;i<l.i1;i+=3){o[i]=l.c[0]+(p0[i]-l.c[0])*a+x;o[i+1]=p0[i+1]+y;o[i+2]=l.c[2]+(p0[i+2]-l.c[2])*b+z}}P.needsUpdate=true}}
}
