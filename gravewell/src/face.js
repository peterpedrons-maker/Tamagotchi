// Rosto de Helena: olhos e boca pintados em pixel sobre a própria pele, como nos rostos de PS1. Piscam, olham e falam.
import {THREE,ps1,lerp,clamp,rnd} from './gfx.js';
const TX=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return{t,c:c.getContext('2d'),w,h,k:''}};
/* pinta um quadradinho com transparência */
const px=(c,x,y,cor,a=1)=>{c.globalAlpha=a;c.fillStyle=cor;c.fillRect(Math.round(x),Math.round(y),1,1)};
/* um olho visto de frente; o canto de dentro fica em x=0. gx,gy olhar · ab abertura 0..1.3 · f fecha 0..1 */
function olho(T,gx,gy,ab,f){const{c,w,h}=T,W=w-6,x0=3,cy=h*.53;c.clearRect(0,0,w,h);const top=x=>{const t=(x-x0)/W;return Math.pow(Math.sin(Math.PI*Math.pow(clamp(t,0,1),.86)),.72)*(6.1*ab)*(1-f)-f*1.6*Math.sin(Math.PI*clamp(t,0,1))+t*.9},bot=x=>{const t=(x-x0)/W;return Math.pow(Math.sin(Math.PI*Math.pow(clamp(t,0,1),1.12)),.8)*3.5-t*.9};
 const ix=x0+W*.49+gx*5.2,iy=cy-1.1-gy*2.6,R=4.7;
 for(let x=x0;x<=x0+W;x++){const a=cy-top(x),b=cy+bot(x),t=(x-x0)/W,A=Math.round(a),B=Math.round(b);
  if(f<.85)for(let y=A;y<=B;y++){const d=Math.hypot(x+.0-ix,(y-iy)*1.02);let q=t<.1?'#b98a78':y<=A+2?'#a99e90':t>.86||t<.2?'#bfb4a4':'#ddd5c6';if(d<R)q=d>R-1.15?'#1c2a24':d<2?'#070605':y<iy-1?'#34503f':'#6f9276';px(c,x,y,q)}
  /* cílios de cima, dobra da pálpebra, linha de baixo */const l=t>.12?2:1;for(let i=0;i<l;i++)px(c,x,A-1-i,'#1d0f0a',i?.8:1);if(t>.55&&f<.5)px(c,x,A-3,'#1d0f0a',.55*(t-.45)*2);
  if(t>.08&&t<.95){px(c,x,A-5+f*2,'#6b3f2c',.5*(1-f*.4));px(c,x,A-4+f*2,'#8a5a42',.22)}px(c,x,B+(f<.85?1:2),'#5a3426',f<.85?.62:.3);px(c,x,B+3,'#7a5040',.2)}
 px(c,x0+W+1,cy-top(x0+W)-1,'#1d0f0a',.9);px(c,x0+W+2,cy-top(x0+W)-2,'#1d0f0a',.6);px(c,x0-1,cy+1,'#6b3b30',.7);
 if(f<.5){const gxx=ix+1.4,gyy=iy-1.9;px(c,gxx,gyy,'#fff');px(c,gxx+1,gyy,'#fff',.75);px(c,gxx,gyy+1,'#fff',.5)}
 c.globalAlpha=1;T.t.needsUpdate=true}
/* boca: op 0..1 abre */
function boca(T,op,tr){const{c,w,h}=T,W=w-8,x0=4,cy=h*.42,ab=op*7.2;c.clearRect(0,0,w,h);for(let x=x0;x<=x0+W;x++){const t=(x-x0)/W,s=Math.sin(Math.PI*t),arc=Math.pow(s,.6),cup=Math.exp(-Math.pow((t-.5)*9,2))*1.1,mid=cy+(1-s)*(.6+tr*1.4),u=mid-arc*2.7+cup-op*.6,m0=mid,m1=mid+ab*arc,d=m1+arc*3.3;
  for(let y=Math.round(u);y<=Math.round(d);y++){const ins=ab>.8&&y>=Math.round(m0)&&y<Math.round(m1);px(c,x,y,ins?(y<m0+1.6&&t>.2&&t<.8?'#cfc4b0':'#260a0a'):y<m0?'#8e4438':y>d-1?'#a85a4c':'#b9695a')}
  if(ab<=.8)px(c,x,mid,'#4c1c18',.95);px(c,x,d+1,'#7a4a3a',.4)}
 px(c,x0-1,cy+.8+tr,'#5a2c24',.7);px(c,x0+W+1,cy+.8+tr,'#5a2c24',.7);c.globalAlpha=1;T.t.needsUpdate=true}
/* retalho que segue a pele do rosto (na pose de modelagem), com a pintura por cima da cor da pele */
const G0={};function retalhos(sk,kd='h'){if(G0[kd])return G0[kd];const m=new THREE.Mesh(sk.geometry,new THREE.MeshBasicMaterial({side:2})),rc=new THREE.Raycaster(),mk=(x0,x1,y0,y1,nx,ny,off)=>{const p=[],u=[],ix=[],o=new THREE.Vector3(),d=new THREE.Vector3(0,0,-1);let lz=.15;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=lerp(x0,x1,i/nx),y=lerp(y0,y1,j/ny);rc.set(o.set(x,y,.5),d);const h=rc.intersectObject(m)[0];if(h)lz=h.point.z;p.push(x,y,lz+off);u.push(i/nx,j/ny);if(i<nx&&j<ny){const k=j*(nx+1)+i;ix.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g};
 return G0[kd]={o:mk(.0215,.0725,1.669,1.7075,7,5,.0016),b:mk(-.031,.031,1.587,1.6275,8,5,.0016)}}
export function addFace(a,kd){const sks=[];a.g.traverse(o=>{if(o.isSkinnedMesh)sks.push(o)});const H=a.bones.Head,nm=o=>o.material.name||o.material.userData.n,sk=sks.find(o=>nm(o)==='Skin'&&(o.geometry.computeBoundingBox(),o.geometry.boundingBox.min.y>1.5)),br=sks.find(o=>nm(o)==='Brown');
 /* tira os quadradinhos marrons que vinham no lugar dos olhos; as sobrancelhas ficam */
 if(br){const g=br.geometry=br.geometry.clone(),p=g.attributes.position,I=g.index.array,o=[];for(let i=0;i<I.length;i+=3)if(Math.min(p.getY(I[i]),p.getY(I[i+1]),p.getY(I[i+2]))>1.6965)o.push(I[i],I[i+1],I[i+2]);/* o topo do quadradinho encosta na sobrancelha: sai pela ligação */const olhoV=new Set();for(let i=0;i<p.count;i++)if(p.getY(i)<1.69){olhoV.add([p.getX(i),p.getZ(i)].map(v=>v.toFixed(3)).join())}g.setIndex(o.filter((_,i)=>{const k=i-i%3;return![0,1,2].every(q=>olhoV.has([p.getX(o[k+q]),p.getZ(o[k+q])].map(v=>v.toFixed(3)).join()))}))}
 const R=retalhos(sk,kd),bi=sk.skeleton.bones.indexOf(H),mt=T=>{const m=ps1(new THREE.MeshLambertMaterial({color:sk.material.color,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{blood:a.blood,pix:kd==='t'?'TPele':'Skin'}),f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.uniforms.uPin={value:T.t};s.vertexShader=s.vertexShader.replace('void main() {','varying vec2 vPu;void main() {vPu=uv;');s.fragmentShader=s.fragmentShader.replace('void main() {','uniform sampler2D uPin;varying vec2 vPu;void main() {').replace('#include <lights_lambert_fragment>','{vec4 pn=texture2D(uPin,vPu);diffuseColor.rgb=mix(diffuseColor.rgb,pn.rgb/max(pn.a,.01)*pn.a+diffuseColor.rgb*(1.-pn.a),step(.01,pn.a));totalEmissiveRadiance+=pn.rgb*pn.a*.035;}\n#include <lights_lambert_fragment>')};const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'rosto';return m};
 const put=(g,T,sx)=>{const q=new THREE.Mesh(g,mt(T));q.matrixAutoUpdate=false;q.matrix.copy(sk.skeleton.boneInverses[bi]).multiply(sk.bindMatrix);if(sx<0){q.matrix.scale(new THREE.Vector3(-1,1,1))}q.frustumCulled=false;q.receiveShadow=false;H.add(q);return q};
 const E=[1,-1].map(s=>{const T=TX(34,26);put(R.o,T,s);return{T,s}}),B=TX(42,28);put(R.b,B,1);
 let bl=rnd(1,3),b=0,op=0,t=0,gx=0,gy=0,wd=0,sac=0,sx=0,sy=0;
 /* o rosto obedece a: talk (falando), gaze [x,y], wide (susto 0..1), shut (olhos fechados), tr (tristeza) */
 a.face={talk:0,gaze:[0,0],wide:0,shut:0,tr:.35,tick(dt){t+=dt;bl-=dt;if(bl<0){bl=Math.random()<.18?.28:rnd(1.8,4.6);b=1}b=Math.max(0,b-dt*6);const cl=Math.max(this.shut,Math.sin(Math.min(1,b)*3.14159));
  /* o olhar anda aos saltinhos, como olho de verdade */if((sac-=dt)<0){sac=rnd(.35,1.5)*(1-this.wide*.6);sx=rnd(-.09,.09)*(1+this.wide);sy=rnd(-.07,.07)}const k=1-Math.exp(-dt*24);gx=lerp(gx,this.gaze[0]+sx,k);gy=lerp(gy,this.gaze[1]+sy,k);wd=lerp(wd,this.wide,1-Math.exp(-dt*10));
  const q=(v,n)=>Math.round(v*n)/n,X=q(gx,5),Y=q(gy,4),A=q(.9+wd*.32+Math.min(0,Y)*.22,8),F=q(cl,3);for(const e of E){const k=X+','+Y+','+A+','+F;if(e.T.k!==k){e.T.k=k;olho(e.T,clamp(X*e.s,-1,1),clamp(Y,-1,1),A,F)}}
  const w=this.talk?Math.max(0,Math.sin(t*19)*.5+Math.sin(t*11.3+1)*.45+.12):this.wide*.34;op=lerp(op,w,1-Math.exp(-dt*22));const O=q(clamp(op,0,1),7),K=O+'';if(B.k!==K){B.k=K;boca(B,O,this.tr)}}};a.face.tick(.001);return a}
