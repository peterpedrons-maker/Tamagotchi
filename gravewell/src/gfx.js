// Visual de PS1: baixa resolução, vértices "tremidos", pontilhado, sangue e rostos.
import * as THREE from 'three';import {Ar} from './ar.js';
export {THREE};
/* snap: grade grossa dos personagens; snapM: grade fina do cenário, para peças encostadas não brigarem */
export const U={ref:{value:null},refM:{value:new THREE.Matrix4()},refK:{value:0},cubo:{value:null},snap:{value:new THREE.Vector2(160,120)},snapM:{value:new THREE.Vector2(160,120)},time:{value:0}};
/* luz pintada nos vértices (rico.js). bk = cor + número da sala; quem não tem, recebe a luz do lugar onde Helena está */
const BV='attribute vec4 bk;uniform float uSala[24];uniform vec3 uPers;varying vec3 vBk;\n',BC='vBk=bk.w>.999?uPers:bk.rgb*bk.rgb*4.*uSala[int(bk.w*255.+.5)];',LF='#include <lights_fragment_end>',bku=s=>{s.uniforms.uSala=U.sala;s.uniforms.uPers=U.pers};
export const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
export const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
export const pick=a=>a[Math.random()*a.length|0];

/* quadradinho nítido com a borda suavizada na largura de um ponto da tela */
const NIT='vec2 nit(vec2 u,sampler2D t){vec2 z=vec2(textureSize(t,0)),q=u*z,w=max(fwidth(q),vec2(1e-4)),s=floor(q+.5);return(s+clamp((q-s)/w,-.5,.5))/z;}\n';
/* encaixa os vértices numa grade grosseira e pinta sangue no corpo dos personagens */
/* sombra dos personagens (sombra.js), ligada depois que o módulo carrega */const SB={u:'',un:()=>{}};export const ligaSombra=(u,un)=>{SB.u=u;SB.un=un};
const SBF='{vec3 sbn=normalize(cross(dFdx(vWs),dFdy(vWs)));float sbq=sbTudo(vWs,sbn);vec4 sbg=sbG(vWs,sbn);reflectedLight.indirectDiffuse=(reflectedLight.indirectDiffuse*(1.+1.5*sbg.w)+diffuseColor.rgb*sbg.rgb)*sbq;reflectedLight.directDiffuse*=sbq;reflectedLight.directSpecular*=sbq;}';
export function ps1(m,o={}){m.onBeforeCompile=s=>{s.uniforms.uSnap=o.blood||o.pele||o.pix||o.viva?U.snap:U.snapM;const bl=s.fragmentShader.includes(LF),cen=bl&&!(o.blood||o.pele||o.pix||o.viva);if(o.nit)s.fragmentShader=NIT+s.fragmentShader.replace('#include <map_fragment>','vec4 sampledDiffuseColor=textureGrad(map,nit(vMapUv,map),dFdx(vMapUv),dFdy(vMapUv));diffuseColor*=sampledDiffuseColor;');if(bl){bku(s);s.fragmentShader='varying vec3 vBk;\n'+s.fragmentShader.replace(LF,LF+'\nreflectedLight.indirectDiffuse+=vBk*diffuseColor.rgb;'+(cen?SBF:''));if(cen){SB.un(s);s.fragmentShader='varying vec3 vWs;\n'+SB.u+s.fragmentShader}}if(o.blood)s.uniforms.uBlood=o.blood;
  s.vertexShader=(bl?BV:'')+(cen?'varying vec3 vWs;\n':'')+'uniform vec2 uSnap;\n'+(o.blood?'varying vec3 vBP;\n':'')+s.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.blood?'vBP=position;':''))
   .replace('#include <project_vertex>','#include <project_vertex>\n'+(cen?'vWs=(modelMatrix*vec4(transformed,1.)).xyz;':'')+(bl?BC:'')+'if(gl_Position.w>0.){vec2 q=gl_Position.xy/gl_Position.w;gl_Position.xy=floor(q*uSnap+.5)/uSnap*gl_Position.w;}');
  if(o.blood)s.fragmentShader=`uniform float uBlood;varying vec3 vBP;
   float h3(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
   float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
   `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float bn=n3(vBP*7.)*.6+n3(vBP*19.)*.4;float drip=n3(vec3(vBP.x*26.,vBP.y*2.5,vBP.z*26.));bn=bn*.7+drip*.3;
   float bm=smoothstep(1.06-uBlood*.46,1.12-uBlood*.46,bn+.28);diffuseColor.rgb*=.8+.4*n3(vBP*13.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.003,.005)*(.55+bn),bm*.95);`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec3 q=vBP*vec3(24.,7.,24.);float a0=n3(q),a1=n3(vBP*70.);normal=normalize(normal+vec3(n3(q+vec3(.4,0.,0.))-a0,n3(q+vec3(0.,.4,0.))-a0,n3(q+vec3(0.,0.,.4))-a0)*${o.pele?'.22':'1.5'});${o.pele?'float b1=n3(vBP*9.);diffuseColor.rgb*=.95+.1*a1;diffuseColor.rgb*=mix(vec3(1.06,.9,.86),vec3(1.),smoothstep(.25,.6,b1));':'diffuseColor.rgb*=.86+.28*a1;diffuseColor.rgb*=mix(.62,1.,smoothstep(.0,.45,a0));'}}`)};
 if(o.pix){const f0=m.onBeforeCompile;m.onBeforeCompile=s=>{f0(s);s.fragmentShader=s.fragmentShader.replace('varying vec3 vBP;','varying vec3 vBP;\n#define vBP vPx\nvec3 vPx;').replace('varying vec3 vBP;\n#define','varying vec3 vBQ;\n#define').replace('#include <color_fragment>',`vPx=(floor(vBQ*${/Skin|Pele/.test(o.pix)?'130.':'96.'})+.5)/${/Skin|Pele/.test(o.pix)?'130.':'96.'};\n#include <color_fragment>`).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{'+PINT[o.pix]+'}');s.vertexShader=s.vertexShader.replace('varying vec3 vBP','varying vec3 vBQ').replace('vBP=position','vBQ=position')}}
 m.customProgramCacheKey=()=>'ps1'+(o.nit?'n':'')+(o.blood||o.pele||o.pix||o.viva?'':'c')+(o.blood?'b':'')+(o.pele?'p':'')+(o.pix||'');return m}
/* textura pintada à mão, em quadradinhos, como nos personagens de PS1. vBP = ponto do corpo em repouso (m) */
const PINT={
 Skin:`vec3 q=vec3(abs(vBP.x),vBP.yz);float ol=smoothstep(.03,.012,distance(q,vec3(.046,1.69,.15)));diffuseColor.rgb*=mix(vec3(1.),vec3(.7,.56,.54),ol);
  float bo=smoothstep(.034,.01,distance(q,vec3(.06,1.648,.135)));diffuseColor.rgb*=mix(vec3(1.),vec3(1.1,.8,.74),bo);
  float na=smoothstep(.016,.006,abs(vBP.x))*smoothstep(1.632,1.638,vBP.y)*smoothstep(1.655,1.645,vBP.y)*step(.15,vBP.z);diffuseColor.rgb*=1.-na*.28;
  float quei=smoothstep(1.6,1.55,vBP.y)*step(1.5,vBP.y);diffuseColor.rgb*=1.-quei*.26;float jo=smoothstep(.07,.02,abs(vBP.y-.47))*step(.02,vBP.z)*step(vBP.y,.8);diffuseColor.rgb*=1.-jo*(.18+.3*n3(vBP*60.));
  float su=smoothstep(.55,.72,n3(vBP*vec3(16.,11.,16.)));diffuseColor.rgb*=1.-su*.3*step(vBP.y,1.5);`,
 MPele:`vec3 q=vec3(abs(vBP.x),vBP.yz);float ol=smoothstep(.03,.012,distance(q,vec3(.046,1.69,.15)));diffuseColor.rgb*=mix(vec3(1.),vec3(.7,.56,.54),ol);
  float bo=smoothstep(.034,.01,distance(q,vec3(.06,1.648,.135)));diffuseColor.rgb*=mix(vec3(1.),vec3(1.1,.8,.74),bo);
  float na=smoothstep(.016,.006,abs(vBP.x))*smoothstep(1.632,1.638,vBP.y)*smoothstep(1.655,1.645,vBP.y)*step(.15,vBP.z);diffuseColor.rgb*=1.-na*.28;
  float quei=smoothstep(1.6,1.55,vBP.y)*step(1.5,vBP.y);diffuseColor.rgb*=1.-quei*.26;float jo=smoothstep(.07,.02,abs(vBP.y-.47))*step(.02,vBP.z)*step(vBP.y,.8);diffuseColor.rgb*=1.-jo*(.18+.3*n3(vBP*60.));
  float su=smoothstep(.55,.72,n3(vBP*vec3(16.,11.,16.)));diffuseColor.rgb*=1.-su*.3*step(vBP.y,1.5);{float me=smoothstep(-.006,.012,vBP.x)*step(1.45,vBP.y);vec3 ce=vec3(.93,.84,.62)*(.86+.2*n3(vBP*30.));diffuseColor.rgb=mix(diffuseColor.rgb,ce*.8,me*.72);float ra=abs(vBP.x-.004+.012*sin(vBP.y*70.)+.006*sin(vBP.y*173.));diffuseColor.rgb*=1.-smoothstep(.006,.001,ra)*step(1.5,vBP.y)*step(0.,vBP.z)*.75;float go=smoothstep(.62,.7,n3(vBP*vec3(60.,9.,60.)))*me;diffuseColor.rgb*=1.+go*.25;float ju=smoothstep(.012,.004,abs(vBP.y-1.5-.01*sin(vBP.x*60.)));diffuseColor.rgb*=1.-ju*.5;}`,
 Red:`float an=atan(vBP.x,vBP.z-.02);float me=n3(vec3(an*15.,vBP.y*5.+vBP.z*4.,3.)),fi=h3(floor(vec3(an*34.,vBP.y*9.,vBP.z*9.)));diffuseColor.rgb*=.42+1.15*me+.4*(fi-.5);
  float br=smoothstep(.022,.0,abs(vBP.y-1.775+.02*sin(an*9.)));diffuseColor.rgb+=vec3(.1,.052,.026)*br*fi;`,
 LimeGreen:`float an=atan(vBP.x,vBP.z-.06);float sa=step(vBP.y,1.13);float pr=sin(an*13.+n3(vBP*9.)*2.6);diffuseColor.rgb*=1.+sa*pr*.26*smoothstep(1.13,.95,vBP.y);
  float co=step(1.118,vBP.y)*step(vBP.y,1.132);diffuseColor.rgb*=1.-co*.45;float ba=step(vBP.y,.692);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+.02,ba*step(.68,vBP.y));
  vec3 ce=floor(vBQ*96.);float te=mod(ce.x+ce.y+ce.z,2.);diffuseColor.rgb*=.93+.14*te;float ve=step(0.,vBP.x)*step(vBP.x,.008)*step(1.16,vBP.y)*step(.1,vBP.z);diffuseColor.rgb*=1.-ve*.35;
  float bt=ve*step(.5,fract(vBP.y*21.))*step(fract(vBP.y*21.),.78);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.5,.4),bt);float su=smoothstep(.56,.75,n3(vBP*vec3(12.,8.,12.)));diffuseColor.rgb*=1.-su*.42;`,
 Brown:'',
 /* Tomé: rosto encovado e barba; pijama listrado encardido; cabelo que ninguém corta */
 TPele:`vec3 q=vec3(abs(vBP.x),vBP.yz);float su=smoothstep(.5,.72,n3(vBP*vec3(16.,11.,16.)));diffuseColor.rgb*=1.-su*.35;float bb=smoothstep(1.645,1.625,vBP.y+q.x*-.35+.02)*step(1.54,vBP.y)*step(.03,vBP.z);bb=max(bb,smoothstep(.062,.085,q.x)*step(1.56,vBP.y)*step(vBP.y,1.66)*step(0.,vBP.z));bb*=.55+.45*n3(vBP*vec3(90.,30.,90.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.06,.045),clamp(bb*1.1,0.,.92));float ol=smoothstep(.034,.012,distance(q,vec3(.046,1.69,.15)));diffuseColor.rgb*=mix(vec3(1.),vec3(.5,.4,.4),ol);float ma=smoothstep(.03,.01,distance(q,vec3(.075,1.645,.11)));diffuseColor.rgb*=1.-ma*.38;`,
 Pij:`float ls=step(.5,fract((vBP.x+vBP.z*.35)*19.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.17,.2),ls*.62);float su=smoothstep(.42,.72,n3(vBP*vec3(9.,6.,9.)));diffuseColor.rgb*=1.-su*.55;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.09,.045),smoothstep(.5,.75,n3(vBP*vec3(5.,4.,5.)+4.))*.5);vec3 ce=floor(vBQ*96.);diffuseColor.rgb*=.92+.16*mod(ce.x+ce.y+ce.z,2.);`,
 TCab:`float me=n3(vec3(vBP.x*70.,vBP.y*9.,vBP.z*30.));diffuseColor.rgb*=.4+1.2*me;`,Pano:`diffuseColor.rgb*=.6+.6*n3(vBP*40.);`,Gold:`diffuseColor.rgb*=.75+.5*h3(floor(vBP*96.));`};

/* superfície do cenário: relevo e brilho da textura, quina chanfrada e gasta, sujeira em volta do rodapé.
   ab = posição na face em metros + tamanho da face (zero quando não é caixa) */
let NZ;const nz=()=>NZ??=(()=>{const n=128,d=new Uint8Array(n*n*4),o=[];for(let c=4;c<=64;c*=2)o.push([c,Float32Array.from({length:c*c},Math.random)]);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0,a=.5;for(const[c,g]of o){const u=x/n*c,w=y/n*c,i=u|0,j=w|0,s=t=>t*t*(3-2*t),f=s(u-i),q=s(w-j),G=(p,r)=>g[(r%c)*c+p%c];v+=a*((G(i,j)*(1-f)+G(i+1,j)*f)*(1-q)+(G(i,j+1)*(1-f)+G(i+1,j+1)*f)*q);a*=.55}const k=(y*n+x)*4;d[k]=d[k+1]=d[k+2]=Math.min(255,v*235);d[k+3]=255}const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
const TXS=new Set();
export function surf(map,nrm,o={}){const m=new THREE.MeshPhongMaterial({map,normalMap:nrm,vertexColors:true,shininess:o.sh||30,specular:new THREE.Color(o.sp??.35,o.sp??.35,(o.sp??.35)*.95)});m.normalScale.setScalar(o.ns??1);/* a borda do quadradinho é suavizada no programa (nit), por isso filtro linear */for(const q of[map,nrm])if((q.image?.width||0)>1){q.magFilter=THREE.LinearFilter;q.minFilter=THREE.LinearMipmapLinearFilter;q.anisotropy=2;q.needsUpdate=true;TXS.add(q)}
 m.onBeforeCompile=s=>{s.uniforms.uSnap=U.snapM;s.uniforms.uRef=U.ref;s.uniforms.uRefM=U.refM;s.uniforms.uRefK=U.refK;s.uniforms.uRf={value:o.rf||0};s.uniforms.uNz={value:nz()};bku(s);SB.un(s);
  s.vertexShader=BV+'uniform vec2 uSnap;attribute vec4 ab;varying vec4 vAb;varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','vAb=ab;vW=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>\n'+BC+'if(gl_Position.w>0.){vec2 q=gl_Position.xy/gl_Position.w;gl_Position.xy=floor(q*uSnap+.5)/uSnap*gl_Position.w;}');
  s.fragmentShader='uniform sampler2D uNz,uRef;uniform mat4 uRefM;uniform float uRefK,uRf;varying vec3 vBk;varying vec4 vAb;varying vec3 vW;\n'+SB.u+NIT+s.fragmentShader.replace('#include <map_fragment>','vec2 uvN=nit(vMapUv,map);vec4 sampledDiffuseColor=textureGrad(map,uvN,dFdx(vMapUv),dFdy(vMapUv));diffuseColor*=sampledDiffuseColor;').replace(LF,LF+'\nreflectedLight.indirectDiffuse+=vBk*diffuseColor.rgb*clamp(1.+(mN.y+mN.x)*.75,.25,1.9);'+SBF.replaceAll('vWs','vW')).replace('#include <normal_fragment_maps>',`
   vec3 nm=textureGrad(normalMap,nit(vNormalMapUv,normalMap),dFdx(vNormalMapUv),dFdy(vNormalMapUv)).xyz;float glo=nm.z;vec3 mN=vec3((nm.xy*2.-1.)*normalScale,0.);mN.z=sqrt(max(.12,1.-dot(mN.xy,mN.xy)));
   float g1=texture2D(uNz,vec2(vW.x+vW.z,vW.y*.8)*.21+vW.xz*.07).r,g2=texture2D(uNz,vec2(vW.x-vW.z,vW.y)*.9).r;
   if(vAb.z>0.){vec2 bw=max(min(vec2(.02),vAb.zw*.3),fwidth(vAb.xy)*1.1);vec2 a=smoothstep(bw,vec2(0.),vAb.xy),b=smoothstep(bw,vec2(0.),vAb.zw-vAb.xy);mN.xy+=(b-a)*.85;float e=max(max(a.x,b.x),max(a.y,b.y));diffuseColor.rgb*=1.+e*(g2*1.35-.12)*min(1.,min(vAb.z,vAb.w)*14.);}
   normal=normalize(tbn*normalize(mN));
   float suj=smoothstep(.52,.85,g1*.62+g2*.3+.26*smoothstep(.55,0.,vW.y));diffuseColor.rgb*=mix(1.08,.5,suj)*mix(vec3(1.),vec3(1.03,.97,.86),g1);
   specularStrength=glo*glo*(1.-.75*suj);`).replace('#include <opaque_fragment>',`
   /* piso: reflete a sala; na sujeira some, na poça fica nítido */
   if(uRefK*uRf>0.&&vW.y<.03&&vW.y>-.01&&normalize(cross(dFdx(vW),dFdy(vW))).y>.9){vec3 vd=normalize(cameraPosition-vW);float fr=.07+.93*pow(1.-clamp(vd.y,0.,1.),2.4),poca=smoothstep(.5,.68,g1*.7+g2*.3)*clamp(uRefK-1.,0.,1.);vec4 pr=uRefM*vec4(vW,1.);vec2 ru=pr.xy/pr.w+mN.xy*.03*(1.-poca*.85);vec3 rc=texture2D(uRef,ru).rgb*.5+(texture2D(uRef,ru+vec2(0.,.012)).rgb+texture2D(uRef,ru-vec2(0.,.012)).rgb)*.25;float ks=min(1.,uRf*min(uRefK,2.)*fr*mix(glo*(1.-.7*suj),1.35,poca));outgoingLight=outgoingLight*(1.-.55*ks-.25*poca)+rc*ks;}
#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>'surf';return m}

/* reduz uma textura carregada para poucos pixels, bem marcados: n = lado em pixels; cor = realça e corta em menos tons */
export function pixela(t,n,cor){const im=t.image,W=n,H=Math.max(1,Math.round(n*im.height/im.width)),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';let s=im,w=im.width,h=im.height;/* de metade em metade, para não serrilhar */while(w/2>=W*1.01){const q=document.createElement('canvas');q.width=w=w>>1;q.height=h=h>>1;const k=q.getContext('2d');k.imageSmoothingQuality='high';k.drawImage(s,0,0,w,h);s=q}g.drawImage(s,0,0,W,H);
 if(cor){const d=g.getImageData(0,0,W,H),a=d.data;let m=0;for(let i=0;i<a.length;i+=4)m+=a[i]+a[i+1]+a[i+2];m/=a.length*.75;for(let i=0;i<a.length;i+=4){const x=(i>>2)%W,y=(i>>2)/W|0,o=((x+y)%2?.5:-.5)*5;for(let j=0;j<3;j++)a[i+j]=Math.round((m+(a[i+j]-m)*1.16+o)/9)*9}g.putImageData(d,0,0)}
 t.image=c;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;t.anisotropy=1;t.needsUpdate=true;return t}
export function canvasTex(w,h,fn,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.minFilter=o.mip?THREE.NearestMipmapLinearFilter:THREE.LinearFilter;t.generateMipmaps=!!o.mip;if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}

/* ---------- tela ---------- */
export class Screen{
 constructor(canvas){const r=this.r=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'default'});r.debug.checkShaderErrors=false;r.setPixelRatio(1);r.shadowMap.enabled=true;r.shadowMap.type=THREE.BasicShadowMap;r.autoClear=true;
  this.rt=new THREE.WebGLRenderTarget(16,16,{magFilter:THREE.NearestFilter,minFilter:THREE.NearestFilter,type:THREE.HalfFloatType});
  this.ar=new Ar(r,this.rt);this.u={t:{value:this.rt.texture},b:{value:this.ar.b[0].texture},bk:{value:1},somb:{value:new THREE.Color(1,1,1)},luz:{value:new THREE.Color(1,1,1)},res:{value:new THREE.Vector2()},time:U.time,panic:{value:0},hurt:{value:0},flash:{value:0},red:{value:0},fade:{value:0},bright:{value:1},grain:{value:1},treva:{value:0},cega:{value:0},foco:{value:new THREE.Vector2()}};
  this.pm=new THREE.ShaderMaterial({uniforms:this.u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D t,b;uniform vec3 somb,luz;uniform float bk;uniform vec2 res;uniform float time,panic,hurt,flash,red,fade,bright,grain,treva,cega;uniform vec2 foco;varying vec2 v;
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   float bayer(vec2 p){vec2 a=mod(floor(p),4.);float x=a.x,y=a.y;float m=mod(x,2.)*2.+mod(y,2.)*3.-mod(x,2.)*mod(y,2.)*4.;float n=floor(x/2.)*2.+floor(y/2.)*3.-floor(x/2.)*floor(y/2.)*4.;return (m*4.+n)/16.;}
   vec3 g(vec3 c){c=max(c,0.);c=c/(1.+c*.35)*1.2;return mix(12.92*c,1.055*pow(c,vec3(.41666))-.055,step(.0031308,c));}
   void main(){vec2 uv=v,c=v-.5;float p=panic*panic;
    /* sem visão periférica: longe do centro a imagem borra, perde a cor e escurece */float rr=length((c-foco)*vec2(1.12,1.24))*2.,ca=.0009+cega*smoothstep(.3,1.2,rr)*.014;vec3 col=vec3(texture2D(t,uv+c*ca*2.).r,texture2D(t,uv).g,texture2D(t,uv-c*ca*2.).b);
    col+=texture2D(b,uv).rgb*bk;col=g(col*bright);float l=dot(col,vec3(.3,.59,.11));col*=mix(somb,luz,smoothstep(.04,.62,l));col=mix(vec3(l),col,mix(1.05,.8,p));
    /* breu: o que já é escuro fecha de vez, o que a luz toca continua */col*=mix(1.,.26+.74*smoothstep(.05,.46,l),treva);float vg=dot(c,c);col*=1.-vg*(.75+p*.55+treva*.5);
    {float d=clamp(cega*1.32*(.72+.4*rr),0.,1.);l=dot(col,vec3(.3,.59,.11));col=mix(col,vec3(l)*mix(1.,1.06,d),d);float R=mix(2.05,.16,min(1.,cega));col*=1.-min(cega*1.9,.97+max(0.,cega-1.))*smoothstep(R*.42,R*1.08,rr);}
    col=mix(col,vec3(l*.9+.12,.0,.01),clamp(red,0.,1.)*.8);
    float edge=smoothstep(.22,.75,length(c*vec2(1.1,1.))*1.35);col=mix(col,vec3(.3,0.,.01)*(l+.5),edge*hurt*.75*(1.-.88*min(1.,cega*1.6)));
    vec2 px=floor(v*res);col+=(h(px+fract(time)*91.)-.5)*(.036+p*.02)*grain;
    col+=(bayer(px)-.5)/34.;col=floor(col*39.+.5)/39.;col+=flash;col*=1.-fade;gl_FragColor=vec4(col,1.);}`});
  this.ps=new THREE.Scene();const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.pm);q.frustumCulled=false;this.ps.add(q);this.pc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.h=320;this.nv=0;this.nq=0;r.shadowMap.autoUpdate=false;this.size()}
 /* peso do desenho: 0 normal, 1 econômico, 2 leve. Não troca os programas de vídeo, só o tamanho e a frequência das sombras */
 peso(n){if((this.nv>0)!==(n>0))for(const q of TXS){/* no modo leve, filtro barato */q.anisotropy=n?1:2;q.minFilter=n?THREE.LinearMipmapNearestFilter:THREE.LinearMipmapLinearFilter;q.needsUpdate=true}this.nv=n;this.h=[320,270,240][n];this.size()}
 /* compila no formato em que o jogo desenha de verdade; devolve promessa que não trava a página */
 prepara(scene,cam,alvo){const r=this.r,o=r.getRenderTarget();r.setRenderTarget(this.rt);const p=r.compileAsync(scene,cam,alvo);r.setRenderTarget(o);return p}
 size(){const W=innerWidth,H=innerHeight,h=Math.min(this.h,H),w=Math.round(h*W/H);this.w=w;this.hh=h;const k=Math.min(1,(this.nv?w*2:1920)/W);this.r.setSize(Math.round(W*k),Math.round(H*k),false);this.rt.setSize(w,h);this.ar.size(w,h);this.u.res.value.set(w,h);U.snap.value.set(w/2.3,h/2.3);U.snapM.value.set(w,h);this.aspect=W/H}
 render(scene,cam,over,L){this.antes?.(scene,cam);cam.aspect=this.aspect;cam.updateProjectionMatrix();this.r.shadowMap.needsUpdate=this.nq++%[1,2,3][this.nv]===0;this.r.setRenderTarget(this.rt);this.r.render(scene,cam);if(over?.on){const r=this.r;r.autoClear=false;r.clearDepth();r.shadowMap.needsUpdate=true;r.render(over.scene,over.cam);r.autoClear=true}const ov=over?.on,nv=this.nv;if(nv<2){this.u.t.value=this.ar.faz(cam,ov?null:L,{passos:nv?6:12});this.u.bk.value=.55}else{this.u.t.value=this.rt.texture;this.u.bk.value=0}this.r.setRenderTarget(null);this.r.render(this.ps,this.pc)}}

/* ---------- sangue: um atlas 4x4 com respingos, poças, arrastos, mãos e escorridos ---------- */
const BL=(a=1)=>`rgba(${70+rnd(45)|0},${rnd(7)|0},${4+rnd(8)|0},${a})`;
function blob(g,x,y,r){g.beginPath();const n=14;for(let i=0;i<=n;i++){const a=i/n*6.283,q=r*rnd(.72,1.15);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()}
export const DEC={splat:[0,1,2,3],pool:[4,5],smear:[6,7],hand:[8,9],drip:[10,11],foot:[12],mould:[13,14],drops:[15]};
export function bloodAtlas(){return canvasTex(1024,1024,(g)=>{const S=256;for(let i=0;i<16;i++){g.save();g.beginPath();g.rect(i%4*S,(i>>2)*S,S,S);g.clip();g.translate(i%4*S+128,(i>>2)*S+128);
  if(i<4){for(let k=0;k<9;k++){g.fillStyle=BL(.9);blob(g,rnd(-26,26),rnd(-26,26),rnd(14,34))}for(let k=0;k<70;k++){const a=rnd(6.283),d=rnd(40,122);g.fillStyle=BL(.9);g.save();g.rotate(a);g.fillRect(d,-1.5,rnd(3,d*.14),rnd(2,5));g.restore();blob(g,Math.cos(a)*d,Math.sin(a)*d,rnd(1.5,5.5))}}
  else if(i<6){for(let k=0;k<16;k++){g.fillStyle=k<8?'rgba(52,2,4,.95)':BL(.8);blob(g,rnd(-46,46),rnd(-40,40),rnd(36,62))}g.fillStyle='rgba(150,30,30,.35)';blob(g,-20,-24,16)}
  else if(i<8){for(let k=0;k<60;k++){g.fillStyle=BL(rnd(.15,.55));g.fillRect(rnd(-122,-60),rnd(-34,30),rnd(90,200),rnd(2,7))}for(let k=0;k<6;k++){g.fillStyle=BL(.9);blob(g,rnd(-110,-80),rnd(-20,20),rnd(12,24))}}
  else if(i<10){for(const s of i===8?[0]:[-1,1]){g.save();g.translate(s*56,rnd(-20,10));g.rotate(rnd(-.4,.4));g.scale(s||1,1);g.fillStyle=BL(.92);blob(g,0,24,25);for(let f=0;f<4;f++){g.save();g.rotate((f-1.5)*.24);for(let k=0;k<7;k++)blob(g,0,-8-k*8,6.5);g.restore()}g.save();g.rotate(-1.05);for(let k=0;k<5;k++)blob(g,0,-16-k*7,6.5);g.restore();for(let k=0;k<5;k++){g.fillStyle=BL(.7);g.fillRect(rnd(-20,16),30,rnd(2,5),rnd(20,80))}g.restore()}}
  else if(i<12){for(let k=0;k<17;k++){const x=rnd(-112,112),h=rnd(40,225);g.fillStyle=BL(.88);g.fillRect(x,-128,rnd(4,12),h);blob(g,x+3,-128+h,rnd(4,8))}for(let k=0;k<12;k++){g.fillStyle=BL(.95);blob(g,rnd(-110,110),-122,rnd(12,26))}}
  else if(i===12){for(const s of[-1,1]){g.save();g.translate(s*42,s*42);g.fillStyle=BL(.8);blob(g,0,-22,19);blob(g,0,2,14);blob(g,0,30,14);for(let t=0;t<5;t++)blob(g,-15+t*7.5,-48+Math.abs(t-1.2)*3,4.5);g.restore()}}
  else if(i<15){/* bolor: várias manchas soltas, ralas nas bordas */const C=[];for(let k=0;k<9;k++)C.push([rnd(-70,70),rnd(-70,70),rnd(14,40)]);for(let k=0;k<420;k++){const q=pick(C),a=rnd(6.283),d=q[2]*Math.sqrt(rnd()),x=q[0]+Math.cos(a)*d,y=q[1]+Math.sin(a)*d;g.fillStyle=`rgba(${rnd(22,52)|0},${rnd(26,46)|0},${rnd(14,28)|0},${rnd(.03,.11)})`;blob(g,x,y,rnd(2,13))}for(let k=0;k<130;k++){const q=pick(C);g.fillStyle='rgba(18,20,12,.3)';blob(g,q[0]+rnd(-1,1)*q[2]*1.3,q[1]+rnd(-1,1)*q[2]*1.3,rnd(.8,2.6))}}
  else for(let k=0;k<34;k++){g.fillStyle=BL(.9);blob(g,rnd(-110,110),rnd(-110,110),rnd(2,9))}
  g.restore()}molha(g)})}
/* tinta chapada vira líquido: borda ondulada, miolo escuro e grosso, orla seca, brilho nas beiradas */
function molha(g){const N=1024,I=g.getImageData(0,0,N,N),s=I.data,A=new Float32Array(N*N),B=new Float32Array(N*N),o=g.createImageData(N,N),d=o.data;
 const w=(x,y)=>[Math.sin(y*.11+Math.sin(x*.05)*2)*2.2+Math.sin(y*.31+x*.13)*1.1,Math.sin(x*.1+Math.sin(y*.06)*2)*2.2+Math.sin(x*.29-y*.17)*1.1];const at=(x,y)=>{const cx=x>>8,cy=y>>8,[a,b]=w(x,y);return(clamp(y+b,cy*256,cy*256+255)|0)*N+(clamp(x+a,cx*256,cx*256+255)|0)};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)A[y*N+x]=s[at(x,y)*4+3]/255;
 /* espessura = desfoque dentro de cada célula */const R=7,T=new Float32Array(N*N);B.set(A);for(let q=0;q<2;q++){for(let y=0;y<N;y++)for(let c=0;c<4;c++){let v=0;const o=y*N+c*256;for(let x=-R;x<256;x++){if(x+R<256)v+=B[o+x+R];if(x-R-1>=0)v-=B[o+x-R-1];if(x>=0)T[o+x]=v/(2*R+1)}}for(let x=0;x<N;x++)for(let c=0;c<4;c++){let v=0;const o=c*256*N+x;for(let y=-R;y<256;y++){if(y+R<256)v+=T[o+(y+R)*N];if(y-R-1>=0)v-=T[o+(y-R-1)*N];if(y>=0)B[o+y*N]=v/(2*R+1)}}}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,j=i*4,c=(y>>8)*4+(x>>8);if(c===13||c===14){for(let k=0;k<4;k++)d[j+k]=s[j+k];continue}const a=A[i];if(a<.02)continue;const t=B[i],dx=(B[i+(x<N-1?1:0)]-B[i-(x?1:0)]),dy=(B[i+(y<N-1?N:0)]-B[i-(y?N:0)]);const orla=clamp((.62-t)*3,0,1)*clamp((t-.12)*6,0,1),br=Math.pow(clamp((dx+dy)*7,0,1),3)*clamp(t*1.6-.5,0,1),n=Math.sin(x*.07+Math.sin(y*.09)*1.7)*.5+.5;const m=clamp(t*1.25,0,1);let r=lerp(132,60,m)+n*10,G=lerp(14,3,m),b=lerp(12,5,m);r*=1-orla*.45;G*=1-orla*.3;d[j]=r+br*150;d[j+1]=G+br*96;d[j+2]=b+br*88;d[j+3]=Math.min(255,a*255*lerp(.72,.98,m))}
 g.putImageData(o,0,0)}

