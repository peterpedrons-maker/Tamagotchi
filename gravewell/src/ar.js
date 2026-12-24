// O ar da sala: sombra de contato nos cantos, facho da lanterna e das lâmpadas atravessando poeira e névoa, e o brilho que vaza das luzes.
import * as THREE from 'three';
const FS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',V4=()=>new THREE.Vector4(),V3=()=>new THREE.Vector3();
/* borda da sombra: quatro leituras espalhadas por ponto, combina com o pontilhado da imagem */
{const C=THREE.ShaderChunk,a='shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );',s=C.shadowmap_pars_fragment;const i=s.lastIndexOf(a);if(i<0)console.warn('sombra');else C.shadowmap_pars_fragment=s.slice(0,i)+`float sa=fract(sin(dot(floor(mod(gl_FragCoord.xy,8.)),vec2(12.9898,78.233)))*43758.5453)*6.2832;vec2 sd=vec2(cos(sa),sin(sa))*shadowRadius/shadowMapSize,se=vec2(-sd.y,sd.x)*.55;
 shadow=(texture2DCompare(shadowMap,shadowCoord.xy+sd,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy-sd,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+se,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy-se,shadowCoord.z))*.25;`+s.slice(i+a.length)}
const vazio=()=>{const t=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.needsUpdate=true;return t};
export class Ar{
 constructor(r,rt){this.r=r;const h={type:THREE.HalfFloatType,depthBuffer:false,magFilter:THREE.NearestFilter,minFilter:THREE.NearestFilter},l={type:THREE.HalfFloatType,depthBuffer:false};
  rt.depthTexture=new THREE.DepthTexture(16,16,THREE.UnsignedIntType);this.a=new THREE.WebGLRenderTarget(16,16,h);this.m=new THREE.WebGLRenderTarget(16,16,{...h,magFilter:THREE.LinearFilter,minFilter:THREE.LinearFilter});this.b=[0,1].map(()=>new THREE.WebGLRenderTarget(16,16,l));this.vz=vazio();
  const u=this.u={D:{value:rt.depthTexture},res:{value:new THREE.Vector2()},pi:{value:new THREE.Matrix4()},cw:{value:new THREE.Matrix4()},pj:{value:new THREE.Vector2()},ao:{value:1},passos:{value:12},time:{value:0},nev:{value:.5},pó:null,cn:{value:new THREE.Color('#5a6a80')},
   sp:{value:[V3(),V3()]},sd:{value:[V3(),V3()]},sc:{value:[V3(),V3()]},sk:{value:[V4(),V4()]},sm:{value:[new THREE.Matrix4(),new THREE.Matrix4()]},S0:{value:this.vz},S1:{value:this.vz},pp:{value:Array.from({length:5},V4)},pc:{value:Array.from({length:5},V3)}};delete u['pó'];
  this.mA=this.mat(u,`#include <packing>
   uniform sampler2D D,S0,S1;uniform vec2 res,pj;uniform mat4 pi,cw,sm[2];uniform float ao,time,nev;uniform int passos;uniform vec3 cn,sp[2],sd[2],sc[2],pc[5];uniform vec4 sk[2],pp[5];
   vec3 vp(vec2 u,float z){vec4 q=pi*vec4(vec3(u,z)*2.-1.,1.);return q.xyz/q.w;}
   vec3 at(vec2 u){return vp(u,texture2D(D,u).x);}
   float ba(vec2 p){p=mod(floor(p),4.);float a=mod(p.x,2.),b=mod(p.y,2.),c=floor(p.x/2.),d=floor(p.y/2.);return((abs(a-b)*2.+b)*4.+abs(c-d)*2.+d+.5)/16.;}
   float h3(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
   float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
   vec3 cone(int i,vec3 p){vec3 q=p-(i==0?sp[0]:sp[1]);vec4 k=i==0?sk[0]:sk[1];float d=length(q),c=dot(q/d,i==0?sd[0]:sd[1]);float f=smoothstep(k.x,k.y,c);if(f<=0.)return vec3(0.);float w=max(0.,1.-pow(d/k.z,4.));f*=w*w*pow(max(d,.6),-k.w);
    vec4 s=(i==0?sm[0]:sm[1])*vec4(p,1.);s.xyz/=s.w;if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){float z=unpackRGBAToDepth(i==0?texture2D(S0,s.xy):texture2D(S1,s.xy));f*=step(s.z-.002,z);}return(i==0?sc[0]:sc[1])*f;}
   void main(){float dz=texture2D(D,v).x;vec3 P=vp(v,dz);float b=ba(gl_FragCoord.xy),o=0.;
    if(ao>0.&&dz<1.){vec2 e=1./res;vec3 l=at(v-vec2(e.x,0)),r=at(v+vec2(e.x,0)),t=at(v+vec2(0,e.y)),g=at(v-vec2(0,e.y));vec3 dx=abs(l.z-P.z)<abs(r.z-P.z)?P-l:r-P,dy=abs(g.z-P.z)<abs(t.z-P.z)?P-g:t-P;vec3 N=normalize(cross(dx,dy));
     vec2 R=min(vec2(.5)*pj/-P.z,vec2(.16,.24));for(int i=0;i<10;i++){float f=(float(i)+.5)/10.,a=(float(i)+b)*2.4;vec2 u=v+vec2(cos(a),sin(a))*R*(f*.95+.05);vec3 q=at(u)-P;float d2=dot(q,q);o+=max(0.,dot(N,q)-.02+P.z*.002)/(d2+.03)*max(0.,1.-d2/.36);}o=clamp(1.-o*.115*ao,.22,1.);}else o=1.;
    vec3 L=vec3(0.);if(passos>0){vec3 c=cw[3].xyz,w=(cw*vec4(P,1.)).xyz-c;float T=min(length(w),13.);w/=max(length(w),.001);float n=float(passos),st=T/n;
     for(int i=0;i<12;i++){if(i>=passos)break;vec3 p=c+w*(float(i)+b)*st;float m=exp(-max(p.y,0.)*3.6)*nev;if(m>.03)m*=.35+1.3*n3(vec3(p.x*.9+time*.09,p.y*2.-time*.05,p.z*.9-time*.06));float de=.036+m*.26;
      vec3 q=cone(0,p)+cone(1,p)*.34+cn*(.12+m*.5);for(int j=0;j<5;j++){vec3 k=pp[j].xyz-p;float d=dot(k,k),x=max(0.,1.-d/(pp[j].w*pp[j].w));q+=pc[j]*x*x/(d+.3)*.15;}L+=q*de*st;}L*=.085;}
    gl_FragColor=vec4(L,o);}`);
  /* junta: média 4x4 que respeita a profundidade */
  this.mM=this.mat({A:{value:this.a.texture},C:{value:rt.texture},D:u.D,res:u.res,nf:{value:new THREE.Vector2(.04,60)}},`uniform sampler2D A,C,D;uniform vec2 res,nf;float li(float z){return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
   void main(){vec2 e=1./res;float z=li(texture2D(D,v).x),w=0.;vec4 s=vec4(0.);for(int y=-1;y<3;y++)for(int x=-1;x<3;x++){vec2 u=v+(vec2(x,y)-.0)*e;float k=max(.001,1.-abs(li(texture2D(D,u).x)-z)*4./(1.+z*.4));s+=texture2D(A,u)*k;w+=k;}s/=w;vec3 c=texture2D(C,v).rgb;float l=dot(c,vec3(.33));gl_FragColor=vec4(c*mix(s.a,1.,smoothstep(.6,1.4,l))+s.rgb,1.);}`);
  this.uB={C:{value:null},e:{value:new THREE.Vector2()},c:{value:0}};this.mB=this.mat(this.uB,`uniform sampler2D C;uniform vec2 e;uniform float c;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-4;i<5;i++){float k=exp(-float(i*i)*.11);vec3 q=texture2D(C,v+e*float(i)).rgb;if(c>0.){q+=texture2D(C,v+e*float(i)+vec2(0.,e.x*1.8)).rgb;q*=.5;float l=max(q.r,max(q.g,q.b));q*=smoothstep(c,c*2.2,l);q=min(q,vec3(3.));}s+=q*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`);
  this.s=new THREE.Scene();this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.mA);this.q.frustumCulled=false;this.s.add(this.q);this.c=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.rt=rt}
 mat(u,f){return new THREE.ShaderMaterial({uniforms:u,vertexShader:FS,fragmentShader:'varying vec2 v;\n'+f,depthTest:false,depthWrite:false})}
 size(w,h){this.a.setSize(w,h);this.m.setSize(w,h);for(const b of this.b)b.setSize(Math.max(8,w>>2),Math.max(8,h>>2));this.u.res.value.set(w,h);this.w=w;this.h=h}
 passa(m,alvo){this.q.material=m;this.r.setRenderTarget(alvo);this.r.render(this.s,this.c)}
 /* L: as luzes da sala; devolve a textura pronta */
 faz(cam,L,o={}){const u=this.u;let T=this.rt.texture;if(L){u.pi.value.copy(cam.projectionMatrixInverse);u.cw.value.copy(cam.matrixWorld);const e=cam.projectionMatrix.elements;u.pj.value.set(e[0]*.5,e[5]*.5);u.time.value+=o.dt||.016;u.nev.value=L.nevoa??.4;u.passos.value=o.passos??12;u.ao.value=1;this.mM.uniforms.nf.value.set(cam.near,cam.far);
   [L.spot,L.teto].forEach((s,i)=>{const I=s.intensity;u.sp.value[i].setFromMatrixPosition(s.matrixWorld);u.sd.value[i].setFromMatrixPosition(s.target.matrixWorld).sub(u.sp.value[i]).normalize();u.sc.value[i].set(s.color.r,s.color.g,s.color.b).multiplyScalar(I);u.sk.value[i].set(Math.cos(s.angle),Math.cos(s.angle*(1-s.penumbra)),s.distance,s.decay);u.sm.value[i].copy(s.shadow.matrix);u['S'+i].value=s.shadow.map?.texture||this.vz});
   L.p.forEach((p,i)=>{const l=p.l;u.pp.value[i].set(l.position.x,l.position.y,l.position.z,l.distance||1);u.pc.value[i].set(l.color.r,l.color.g,l.color.b).multiplyScalar(l.intensity)});
   this.passa(this.mA,this.a);this.passa(this.mM,this.m);T=this.m.texture}
  const B=this.uB,w=this.b[0].width,h=this.b[0].height;B.C.value=T;B.e.value.set(1/w,0);B.c.value=o.corte??.62;this.passa(this.mB,this.b[1]);B.c.value=0;B.C.value=this.b[1].texture;B.e.value.set(0,1/h);this.passa(this.mB,this.b[0]);return T}
}
/* poeira solta no ar: só aparece dentro do facho */
export class Po{constructor(scene,L){const n=420,p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=Math.random();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));this.L=L;this.u={t:{value:0},c:{value:V3()},p:{value:V3()},d:{value:V3()},k:{value:new THREE.Vector2(.9,.95)},i:{value:0}};
  const m=new THREE.ShaderMaterial({uniforms:this.u,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`uniform float t,i;uniform vec3 c,p,d;uniform vec2 k;varying float a;void main(){vec3 s=vec3(6.,2.8,6.),q=position*s+vec3(sin(t*.21+position.y*40.)*.3+t*.03,sin(t*.17+position.x*50.)*.2-t*.02,cos(t*.19+position.z*45.)*.3);vec3 o=vec3(c.x-3.,0.,c.z-3.);q=mod(q-o,s)+o;vec3 e=q-p;float l=length(e);a=smoothstep(k.x,k.y,dot(e/l,d))*i/(1.+l*l*.35)*(.4+.6*fract(position.x*91.));gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);gl_PointSize=1.;}`,fragmentShader:'varying float a;void main(){if(a<.02)discard;gl_FragColor=vec4(vec3(1.,.9,.7)*min(a,1.)*.5,1.);}'});
  const o=this.o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=7;scene.add(o)}
 tick(dt,x,z){const u=this.u,s=this.L.spot;u.t.value+=dt;u.p.value.copy(s.position);u.d.value.copy(s.target.position).sub(s.position).normalize();u.c.value.set(x+u.d.value.x*1.8,0,z+u.d.value.z*1.8);u.k.value.set(Math.cos(s.angle),Math.cos(s.angle*.6));u.i.value=s.intensity/34;this.o.visible=s.intensity>1}}
