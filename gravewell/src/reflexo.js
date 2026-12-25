// Reflexos: espelhos que mostram a sala de verdade, piso polido ou molhado, e vidros que refletem o ambiente.
// Para não pesar, há no máximo um desenho extra por quadro, na metade da resolução, e só no nível de imagem normal.
import {THREE,U,clamp} from './gfx.js';
const V=THREE.Vector3,n=new V(),r=new V(),c=new V(),v=new V(),t=new V(),up=new V(),q=new THREE.Quaternion(),rm=new THREE.Matrix4(),PV=new THREE.Matrix4(),pl=new THREE.Plane(),p4=new THREE.Vector4(),q4=new THREE.Vector4();
const BIAS=new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
/* quanto cada sala brilha no chão: água no piso reflete mais */
const MOLHO={1:{hid:2.6,cir:1.3,recep:1.25},2:{salao:1.7,gal:1.4,cost:1.2,poco:2,crip:1.6,vit:1.4,esp:1.5},3:{lav:2.6,ca:1.8,inc:1.6,bio:1.3,fri:1.8,cb:1.5}};
let MAT=null;
const mat=()=>MAT??=new THREE.ShaderMaterial({uniforms:{t:{value:null},m:{value:new THREE.Matrix4()},on:{value:0},cubo:U.cubo,uSnap:U.snapM},vertexShader:`uniform mat4 m;uniform vec2 uSnap;varying vec4 P;varying vec3 W;varying vec3 N;varying vec2 u;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;N=normalize(mat3(modelMatrix)*normal);u=uv;P=m*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform sampler2D t;uniform samplerCube cubo;uniform float on;varying vec4 P;varying vec3 W;varying vec3 N;varying vec2 u;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float s(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 k=(floor(W.xy*110.)+floor(W.zz*110.))/110.;float a=s(k*9.),b=s(k*31.+7.);vec2 e=min(u,1.-u);
  /* prata velha: ondula de leve, come nas bordas, tem poeira */vec2 on2=(vec2(s(k*6.),s(k*6.+31.))-.5)*.0028;vec3 R=reflect(normalize(W-cameraPosition),N);vec3 c=on>.5?texture2D(t,P.xy/P.w+on2).rgb:textureCube(cubo,R).rgb;
  float ferr=smoothstep(.11,.0,min(e.x*.8,e.y)-a*.075+.012);float man=smoothstep(.66,.8,a*.7+b*.3);c*=vec3(.88,.95,.92);c=mix(c,vec3(.02,.017,.012)+c*.12,max(ferr,man*.55));c+=vec3(.002,.0025,.0025)*(.5+b);
  gl_FragColor=vec4(c,1.);}`});
/* espelho de parede: x,z no plano do vidro; ry = para onde ele olha; y = base */
export function espelho(W,x,z,ry,w,h,y){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat());m.position.set(x,y+h/2,z);m.rotation.y=ry;m.frustumCulled=true;const E={m,room:W.id,x,y:y+h/2,z,n:new V(Math.sin(ry),0,Math.cos(ry)),R:Math.hypot(w,h)/2,w,h};E.pk=W.id+Math.round(E.n.x)+Math.round(E.n.z)+(x*E.n.x+z*E.n.z).toFixed(1);m.onBeforeRender=()=>{const u=mat().uniforms,q=E.q;u.on.value=q?1:0;if(q){u.t.value=q.rt.texture;u.m.value=q.M}mat().uniformsNeedUpdate=true};W.groups[W.id].add(m);(W.espelhos??=[]).push(E);return E}
export class Reflexo{
 constructor(G){this.G=G;const rt=()=>new THREE.WebGLRenderTarget(16,16,{type:THREE.HalfFloatType,magFilter:THREE.LinearFilter,minFilter:THREE.LinearFilter});this.a=rt();this.b=rt();this.vc=new THREE.PerspectiveCamera();this.vc.matrixAutoUpdate=true;this.k=0;this.nq=0;this.q=[{rt:this.a,M:new THREE.Matrix4(),k:''},{rt:rt(),M:new THREE.Matrix4(),k:''}];
  const cb=()=>new THREE.WebGLCubeRenderTarget(48,{type:THREE.HalfFloatType,generateMipmaps:false});this.cb=[cb(),cb()];this.cc=new THREE.CubeCamera(.08,14,this.cb[0]);this.f=-1;this.sg='';this.preto=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);this.preto.needsUpdate=true;U.ref.value=this.preto;U.cubo.value=this.cb[1].texture;mat().uniforms.t.value=this.a.texture}
 liga(M){for(const k of['vidro'])if(M[k]){M[k].envMap=this.cb[1].texture;M[k].combine=THREE.AddOperation;M[k].reflectivity=.75;this.mv=M[k]}}
 /* câmera do outro lado do plano */
 vira(cam,alt){const k=this.vc;c.setFromMatrixPosition(cam.matrixWorld);v.subVectors(r,c);if(v.dot(n)>-.02)return false;v.reflect(n).negate().add(r);rm.extractRotation(cam.matrixWorld);t.set(0,0,-1).applyMatrix4(rm).add(c);t.subVectors(r,t).reflect(n).negate().add(r);k.position.copy(v);k.up.set(0,1,0).applyMatrix4(rm).reflect(n);k.lookAt(t);k.near=cam.near;k.far=alt?12:16;k.updateMatrixWorld();k.projectionMatrix.copy(cam.projectionMatrix);
  this.M??=new THREE.Matrix4();this.M.copy(BIAS).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse);
  /* corta o que está atrás do plano */pl.setFromNormalAndCoplanarPoint(n,r).applyMatrix4(k.matrixWorldInverse);p4.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const P=k.projectionMatrix,E=P.elements;q4.set((Math.sign(p4.x)+E[8])/E[0],(Math.sign(p4.y)+E[9])/E[5],-1,(1+E[10])/E[14]);p4.multiplyScalar(2/p4.dot(q4));E[2]=p4.x;E[6]=p4.y;E[10]=p4.z+1-.002;E[14]=p4.w;k.projectionMatrixInverse.copy(P).invert();return true}
 desenha(R,rt){const S=this.G.sc.r,o=S.getRenderTarget(),a=U.ref.value,s=S.shadowMap.autoUpdate;U.ref.value=this.preto;S.shadowMap.autoUpdate=false;S.setRenderTarget(rt);S.clear();S.render(R,this.vc);S.setRenderTarget(o);S.shadowMap.autoUpdate=s;U.ref.value=a}
 /* chamado antes de cada quadro da cena do jogo */
 antes(scene,cam){const G=this.G,S=G.sc,W=G.W;if(!W||scene!==G.scene){U.refK.value=0;return}this.nq++;const w=S.w>>1,h=S.hh>>1;if(this.a.width!==w||this.a.height!==h){this.a.setSize(w,h);this.b.setSize(w,h);this.q[1].rt.setSize(w,h)}
  /* no máximo um desenho extra a cada dois quadros; a cada quatro se a placa estiver apertada */const passo=(G.freio?.lat||16)>24?4:2,vez=this.nq%passo===0,ch=/^(tile_bw|tile_blue|tacos)$/.test(W.salas[G.room]?.f)||MOLHO[G.cap]?.[G.room];if(!vez&&this.nq%4===1)this.cubo(scene,W);if(S.nv||G.dead){for(const E of W.espelhos||[])E.q=null;for(const q of this.q)q.k='';U.refK.value=0;return}
  cam.aspect=S.aspect;cam.updateProjectionMatrix();cam.updateMatrixWorld();PV.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);c.setFromMatrixPosition(cam.matrixWorld);
  /* quanto cada parede espelhada ocupa na tela; ficam as duas maiores */const T=new Map();for(const E of W.espelhos||[]){E.q=null;if(!W.vis?.has(E.room))continue;v.set(E.x,E.y,E.z);const d=v.distanceTo(c);if(d>9)continue;const fr=-(v.sub(c).dot(E.n))/d;if(fr<.06)continue;
   let x0=9,x1=-9,y0=9,y1=-9;for(let k=0;k<4;k++){const a=(k&1?1:-1)*E.w/2,b=(k&2?1:-1)*E.h/2;q4.set(E.x+E.n.z*a,E.y+b,E.z-E.n.x*a,1).applyMatrix4(PV);const w=Math.max(q4.w,.05),X=clamp(q4.x/w,-1,1),Y=clamp(q4.y/w,-1,1);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
   const s=(x1-x0)*(y1-y0);if(s<.004)continue;const o=T.get(E.pk);if(o){o.s+=s;o.l.push(E)}else T.set(E.pk,{s,l:[E],k:E.pk})}
  const top=[...T.values()].sort((a,b)=>b.s-a.s).slice(0,2);
  for(const q of this.q){q.o=top.find(o=>o.k===q.k)||null;if(!q.o)q.k=''}
  let novo=null;for(const o of top)if(!this.q.some(q=>q.o===o)){const q=this.q.find(q=>!q.o);q.o=o;q.k=o.k;q.novo=1}
  for(const q of this.q)if(q.o&&q.novo){novo=q;break}
  const at=this.q.filter(q=>q.o),nv=this.nq/passo|0,q=novo||(vez&&at.length&&(!ch||nv%2===0)?at[(ch?nv>>1:nv)%at.length]:null);
  if(q){const b=q.o.l[0];n.copy(b.n);r.set(b.x,b.y,b.z);if(this.vira(cam)){const g=[];for(const id in W.groups)if(id!==b.room&&W.groups[id].visible){g.push(id);W.groups[id].visible=false}for(const E of W.espelhos)E.m.visible=false;this.desenha(scene,q.rt);for(const id of g)W.groups[id].visible=true;for(const E of W.espelhos)E.m.visible=true;q.M.copy(this.M);q.novo=0}}
  else if(vez&&ch){n.set(0,1,0);r.set(0,0,0);if(this.vira(cam,1)){const g=[];for(const id in W.groups)if(id!==G.room&&W.groups[id].visible){g.push(id);W.groups[id].visible=false}this.desenha(scene,this.b);for(const id of g)W.groups[id].visible=true;this.sala=G.room;U.refM.value.copy(this.M);U.ref.value=this.b.texture;}}
  for(const q of at)if(!q.novo)for(const E of q.o.l)E.q=q;
  U.refK.value=ch&&this.sala===G.room?(MOLHO[G.cap]?.[G.room]||1):0}
 /* retrato do ambiente em volta, uma face por quadro, quando a sala ou as luzes mudam */
 cubo(scene,W){const G=this.G,sg=G.cap+G.room+W.lights.filter(l=>l.room===G.room&&l.on&&!l.mt).length;if(this.f<0){if(sg===this.sg||!G.room)return;this.sg=sg;this.f=0;const R=W.salas[G.room].r;this.cc.position.set(clamp(G.pl.p.x,R[0]+1,R[2]-1),1.5,clamp(G.pl.p.z,R[1]+1,R[3]-1));this.cc.coordinateSystem=G.sc.r.coordinateSystem;this.cc.updateCoordinateSystem();this.cc.updateMatrixWorld(true)}
  const S=G.sc.r,o=S.getRenderTarget(),s=S.shadowMap.autoUpdate,L=[G.pl.act.g,G.nurse.act?.g].filter(Boolean),vv=L.map(g=>g.visible);for(const g of L)g.visible=false;S.shadowMap.autoUpdate=false;S.setRenderTarget(this.cb[0],this.f);S.clear();S.render(scene,this.cc.children[this.f]);S.setRenderTarget(o);S.shadowMap.autoUpdate=s;L.forEach((g,i)=>g.visible=vv[i]);
  if(++this.f>5){this.f=-1;this.cb.reverse();U.cubo.value=this.cb[1].texture;if(this.mv)this.mv.envMap=this.cb[1].texture}}
}
