// Protege o computador: limita os quadros, não deixa a placa de vídeo acumular fila e baixa o peso sozinho quando algo vai mal.
// nível 0 = normal, 1 = econômico, 2 = leve. muda(n) aplica o nível; fim(txt) avisa que a placa de vídeo parou.
class Freio{
 constructor(r,{chave,muda,parou,fixo=0}){this.r=r;this.gl=r.getContext();this.ch=chave;this.muda=muda;this.fila=[];this.nx=0;this.nv=0;this.fixo=fixo;this.ruim=0;this.bom=0;this.lat=16;this.lento=false;this.morto=false;const L=localStorage;
  /* sem aceleração de vídeo o navegador desenha pelo processador e pode travar tudo */
  let n='';try{const e=this.gl.getExtension('WEBGL_debug_renderer_info');n=String(e?this.gl.getParameter(e.UNMASKED_RENDERER_WEBGL):this.gl.getParameter(this.gl.RENDERER))}catch(e){}this.nome=n;this.soft=/swiftshader|llvmpipe|software|basic render|softpipe/i.test(n);
  /* a última partida acabou sem fechar a página (aba caiu, computador travou): volta no modo leve */
  try{this.caiu=!!L.getItem(chave+'_viva')||!!L.getItem(chave+'_caiu');if(this.caiu){L.setItem(chave+'_caiu','1')}}catch(e){}
  const viva=v=>{try{v?L.setItem(chave+'_viva','1'):L.removeItem(chave+'_viva')}catch(e){}};this.viva=viva;
  addEventListener('pagehide',()=>viva(0));document.addEventListener('visibilitychange',()=>viva(this.on&&!document.hidden));
  r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();this.morto=true;viva(0);try{L.setItem(chave+'_caiu','1')}catch(e){}parou?.()});
  this.nivel(this.soft||this.caiu?2:0)}
 /* começou a partida: a partir daqui, sumir sem fechar conta como queda */
 joga(){this.on=true;this.viva(!document.hidden)}
 nivel(n,f){if(f!==undefined)this.fixo=f;this.nv=Math.max(n,this.fixo);this.ruim=0;this.muda?.(this.nv)}
 /* este quadro deve ser desenhado? */
 pode(t,calmo){if(this.morto)return false;const max=this.soft?24:this.nv>1?30:calmo||!document.hasFocus()?30:60,p=1000/max;if(t<this.nx-2)return false;
  const g=this.gl;while(this.fila.length){const q=this.fila[0],s=g.clientWaitSync(q.s,0,0);if(s===g.TIMEOUT_EXPIRED&&t-q.t<3000)break;g.deleteSync(q.s);this.fila.shift();this.mede(t-q.t)}
  if(this.fila.length>1)return false;this.nx=Math.max(this.nx+p,t-p);return true}
 depois(t){const g=this.gl,s=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);if(s){this.fila.push({s,t});g.flush()}}
 /* demora entre pedir e a placa terminar */
 mede(ms){this.lat+=(ms-this.lat)*.08;if(this.lat>70)this.ruim+=ms;else this.ruim=Math.max(0,this.ruim-ms*2);if(this.ruim>4000&&this.nv<2)this.nivel(this.nv+1)}
}
'use strict';
/* ================= núcleo ================= */
const TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const damp=(k,dt)=>1-Math.exp(-k*dt);
const angDiff=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
let _seed=1;const srand=s=>{_seed=s|0};
const rnd=(a=0,b=1)=>{_seed=(_seed+0x6D2B79F5)|0;let t=Math.imul(_seed^(_seed>>>15),1|_seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return a+(b-a)*(((t^(t>>>14))>>>0)/4294967296)};
const R=(a=0,b=1)=>a+(b-a)*Math.random();
const pick=a=>a[Math.random()*a.length|0];
function hash2(x,y){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
 return lerp(lerp(hash2(xi,yi),hash2(xi+1,yi),u),lerp(hash2(xi,yi+1),hash2(xi+1,yi+1),u),v)*2-1}
function fbm(x,y,o=4){let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*vnoise(x*f+i*17.3,y*f-i*9.1);f*=2.03;a*=.5}return s}

const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const BOX=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
const CYL=(rt,rb,h,s=8)=>new THREE.CylinderGeometry(rt,rb,h,s);
const CONE=(r,h,s=6)=>new THREE.ConeGeometry(r,h,s);
const ICO=(r,d=0)=>new THREE.IcosahedronGeometry(r,d);
const DOD=r=>new THREE.DodecahedronGeometry(r,0);
const SPH=(r,w=8,h=6)=>new THREE.SphereGeometry(r,w,h);
const TOR=(r,t,rs=5,ts=10)=>new THREE.TorusGeometry(r,t,rs,ts);
const _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_v=new THREE.Vector3(),_v2=new THREE.Vector3(),_s=new THREE.Vector3(),_c=new THREE.Color();

/* peça colorida: geometria transformada, sem índice, com cor por vértice */
function P(geo,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){
 const g=geo.index?geo.toNonIndexed():geo.clone();
 _m4.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(sx,sy,sz));g.applyMatrix4(_m4);
 const c=new THREE.Color(col),n=g.attributes.position.count,a=new Float32Array(n*3);
 for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}
 g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
/* junta peças numa geometria só (flat shading) */
function M(parts){let n=0;for(const g of parts)n+=g.attributes.position.count;
 const pos=new Float32Array(n*3),col=new Float32Array(n*3);let o=0;
 for(const g of parts){pos.set(g.attributes.position.array,o*3);col.set(g.attributes.color.array,o*3);o+=g.attributes.position.count}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('color',new THREE.BufferAttribute(col,3));
 G.computeVertexNormals();G.computeBoundingSphere();return G}
function triGeo(pts){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pts),3));return g}

const MAT={
 vc:new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}),
 vcd:new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide}),
 glow:new THREE.MeshBasicMaterial({vertexColors:true}),
 flash:new THREE.MeshBasicMaterial({color:0xffffff}),
 hit:new THREE.MeshBasicMaterial({color:0xff8a70}),
 ice:new THREE.MeshLambertMaterial({color:0xbfeaff,emissive:0x2a5a7a,flatShading:true}),
 white:new THREE.MeshLambertMaterial({color:0xffffff}),
 vci:new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}),
};
/* uniformes de ambiente: tempo, vento, sombras de nuvem */
const ENVU={uTime:{value:0},uWind:{value:.4},uCloud:{value:0},uLit:{value:1},uCloudOff:{value:new THREE.Vector2()},
 /* luzes do trem calculadas no shader (baratas): 6 pontos (lampiões) e 2 cones (farol e holofote) */
 uPL:{value:Array.from({length:6},()=>new THREE.Vector4())},uCL:{value:[new THREE.Vector4(),new THREE.Vector4()]},uCD:{value:[new THREE.Vector4(0,0,1,1),new THREE.Vector4(0,0,1,1)]},uTLk:{value:0}};
const GLSL_TL=`uniform vec4 uPL[6];uniform vec4 uCL[2];uniform vec4 uCD[2];uniform float uTLk;
vec3 trainLight(vec3 p,vec3 n){float a=0.;
 for(int i=0;i<6;i++){vec4 L=uPL[i];if(L.w<.01)continue;vec3 d=L.xyz-p;float l=length(d);float f=clamp(1.-l/L.w,0.,1.);a+=f*f*(.35+.65*max(dot(n,d/max(l,.001)),0.));}
 float b=0.;for(int i=0;i<2;i++){vec4 C=uCL[i];if(C.w<.01)continue;vec3 d=p-C.xyz;float l=length(d);vec3 dn=d/max(l,.001);float c=dot(dn,uCD[i].xyz);
  float f=smoothstep(uCD[i].w,mix(uCD[i].w,1.,.3),c)*clamp(1.-l/C.w,0.,1.);f*=f*(2.-f);b+=f*(.4+.6*max(dot(n,-dn),0.))*(i==0?1.:1.25);}
 return vec3(1.,.8,.52)*a*1.3+vec3(1.,.93,.8)*b*1.7;}`;
const GLSL_N=`float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),f.x),mix(hsh(i+vec2(0.,1.)),hsh(i+vec2(1.,1.)),f.x),f.y);}
float cloudSh(vec2 p){p=p*.016+uCloudOff;float n=vn2(p)*.6+vn2(p*2.13+7.1)*.3+vn2(p*4.7-3.3)*.1;return smoothstep(.47,.7,n);}`;
/* textura pintada à mão, sem imagens: madeira com veios e tábuas, metal escovado, pintura com manchas */
const GLSL_TEX=`{vec3 dc=diffuseColor.rgb;float mx=max(max(dc.r,dc.g),dc.b),mn=min(min(dc.r,dc.g),dc.b),st=(mx-mn)/max(mx,.001);vec3 lp=vLPos;
 float wood=smoothstep(.22,.4,st)*step(dc.b,dc.g)*step(dc.g,dc.r)*(1.-smoothstep(.62,.8,mx))*smoothstep(.06,.14,mx);
 float met=1.-smoothstep(.1,.22,st);
 float mot=vn2(lp.xz*2.1+lp.y*1.3)*.6+vn2(lp.xz*7.3-lp.y*4.1)*.4;
 float gr=vn2(vec2(lp.x*1.6+lp.z*.3,(lp.y+lp.z*.4)*26.))*.65+vn2(vec2(lp.x*.5,lp.y*60.))*.35;
 float pl=smoothstep(.9,.97,fract((lp.y+lp.z*.15)*3.1));
 float br=vn2(vec2(lp.x*34.+lp.z*34.,lp.y*2.5));
 float f=mix(mix(.94+mot*.11,.93+br*.11,met),(.84+gr*.24)*(1.-pl*.28),wood);
 gl_FragColor.rgb*=f;}`;
const SWAY=k=>`{vec4 ip=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
ip=instanceMatrix*ip;
#endif
float hh=max(0.,position.y);float ph=ip.x*.13+ip.z*.11;float sw=(sin(uTime*1.6+ph)*.65+sin(uTime*2.9+ph*1.7)*.3)*uWind;
float kk=${k===2?'hh*.9':'hh*hh*.035'};transformed.x+=sw*kk;transformed.z+=sw*kk*.6;}`;
function patchMat(m,o={}){m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,ENVU);
 sh.vertexShader='uniform float uTime;uniform float uWind;varying vec3 vWPos;varying vec3 vLPos;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
${o.sway?SWAY(o.sway):''}
{vec4 wp=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;
#endif
vWPos=(modelMatrix*wp).xyz;vLPos=position;}`);
 sh.fragmentShader='uniform float uTime;uniform float uCloud;uniform float uLit;uniform vec2 uCloudOff;varying vec3 vWPos;varying vec3 vLPos;\n'+GLSL_N+'\n'+GLSL_TL+'\n'+sh.fragmentShader.replace('#include <output_fragment>',`#include <output_fragment>
${o.notex?'':GLSL_TEX}
gl_FragColor.rgb*=1.-uCloud*cloudSh(vWPos.xz);
if(uTLk>.001)gl_FragColor.rgb+=diffuseColor.rgb*trainLight(vWPos,inverseTransformDirection(normal,viewMatrix))*uTLk;${o.rim?`
gl_FragColor.rgb+=vec3(1.,.95,.86)*pow(1.-clamp(normal.z,0.,1.),2.4)*.32*uLit;`:''}${o.foe?`
{float fr=smoothstep(.25,.95,1.-clamp(abs(normal.z),0.,1.));vec3 c0=gl_FragColor.rgb;float l0=dot(c0,vec3(.299,.587,.114));c0=mix(vec3(l0),c0,1.25)*1.14;gl_FragColor.rgb=c0+vec3(1.,.4,.18)*fr*.62+vec3(.04,.012,0.);}`:''}`)};
 m.customProgramCacheKey=()=>'env'+JSON.stringify(o);return m}
function swayDepth(k){const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,ENVU);
 sh.vertexShader='uniform float uTime;uniform float uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+SWAY(k))};m.customProgramCacheKey=()=>'swd'+k;return m}
MAT.ch=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});
MAT.veg=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});
MAT.grass=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide});
patchMat(MAT.vc);patchMat(MAT.vcd);patchMat(MAT.vci);patchMat(MAT.white);patchMat(MAT.ch,{rim:1});patchMat(MAT.veg,{sway:1});patchMat(MAT.grass,{sway:2});
const DEPTH={veg:swayDepth(1),grass:swayDepth(2)};
for(const k in MAT)MAT[k].userData.keep=1;
function mesh(geo,mat=MAT.ch,cast=true,recv=false){const m=new THREE.Mesh(geo,mat);m.castShadow=cast;m.receiveShadow=recv;m.userData.mat=mat;return m}
const $=id=>document.getElementById(id);
/* ================= mundo: biomas, trilho, terreno, cenário, estações ================= */
const W={st:[],names:[],chunks:[],cells:[],stationObjs:[],root:null,world:null,wi:-1};
let TN,TL,TDS,TX,TZ,TY,TAX,TAZ,TCU;
const TS=2.3,RAILY=.38*TS,WATERY=-2.35;
const CAMH=[-Math.SQRT1_2,Math.SQRT1_2];   // direção horizontal (alvo → câmera)
const hex=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const terr=(h,step)=>{const f=h/step,fl=Math.floor(f);return(fl+sstep(.3,.7,f-fl))*step};

const TC={gF:hex('#3e7a34'),gP1:hex('#86cc58'),gP2:hex('#62ad45'),gP3:hex('#a4d566'),sand:hex('#e8d59a'),wet:hex('#bfae78'),rockP:hex('#a7a093'),
 cFloor:hex('#e6ad6c'),cFloor2:hex('#d99a5e'),cBands:['#d97b4b','#c3603c','#eba96d','#b9503a','#de8b56'].map(hex),
 mFloor:hex('#6a6188'),mFloor2:hex('#776d97'),mWall:['#4e4670','#453e64','#5a5180'].map(hex),mVein:hex('#4fd0f0'),
 sn1:hex('#f1f7fb'),sn2:hex('#dce9f3'),snB:hex('#c9def0'),snR:hex('#8593a6'),snBed:hex('#a9c9dc'),
 swG1:hex('#5a7440'),swG2:hex('#46603a'),swMoss:hex('#6f8f4a'),swMud:hex('#5a4a34'),swBed:hex('#2e3a2a'),
 la1:hex('#584848'),la2:hex('#6a5654'),laR:hex('#3a3234'),laHot:hex('#a2401e'),laVein:hex('#ff7a2a')};
const BIOMES={
 prairie:{h:(n,n2,d,wf)=>n*6.5*sstep(6,30,d)+n2*1.1,minH:-3.6,grav:hex('#a7957a'),sleeper:'#7a5436',
  col:(h,bed,sl,n2,hr)=>{let c=mix3(TC.gP2,TC.gP1,n2*.5+.5);if(hr>.8)c=mix3(c,TC.gP3,.6);c=mix3(c,TC.rockP,sstep(.6,1.1,sl));c=mix3(c,TC.sand,sstep(-1.3,-1.9,h));return h<WATERY?TC.wet:c},
  light:{fog:'#9fd3ec',sky:'#d0ecff',gnd:'#5d7a44',hi:.56,sun:'#fff0d6',si:.72},deco:{oak:.07,pine:.07,birch:.04,autumn:.02,bush:.1,berry:.03,rock:.05,mossrock:.04,tgrass:.24,flowers1:.07,flowers2:.06,flowers3:.05,stump:.015,mush:.02,fern:.03}},
 canyon:{h:(n,n2,d,wf)=>terr(n*2+n2*.8+Math.min(Math.max(0,d-15)*.8*(.75+.35*n),20)*wf,2.4),minH:-1.6,grav:hex('#c49a6c'),sleeper:'#7a5436',
  col:(h,bed,sl,n2,hr)=>(h-bed>1.1||sl>.5)?TC.cBands[((Math.floor((h+60)/2.4))%5+5)%5]:mix3(TC.cFloor,TC.cFloor2,hr),
  light:{fog:'#f0be86',sky:'#ffe1b8',gnd:'#8a4f33',hi:.56,sun:'#ffd8a6',si:.78},deco:{cactus:.12,barrel:.08,boulder:.15,dead:.08,shrub:.16,crock:.24,dgrass:.15,spire:.02},amb:'dust'},
 mine:{h:(n,n2,d,wf)=>n2*.7+Math.min(Math.max(0,d-11)*1.15,19)*wf+n*2*sstep(11,20,d)+Math.abs(n2)*3*sstep(12,22,d),minH:-1.6,grav:hex('#7d7494'),sleeper:'#5a4636',
  col:(h,bed,sl,n2,hr)=>h-bed>1?((n2>.45&&hr>.55&&sl>.5)?TC.mVein:TC.mWall[((Math.floor((h+60)/2))%3+3)%3]):mix3(TC.mFloor,TC.mFloor2,hr),
  light:{fog:'#352d58',sky:'#a8a2f0',gnd:'#3a3050',hi:.78,sun:'#d4ceff',si:.42},deco:{crystal:.3,stalag:.36,mrock:.34},frames:1,amb:'motes'},
 snow:{h:(n,n2,d,wf)=>n*7.5*sstep(6,28,d)+n2*1.3+Math.min(Math.max(0,d-26)*.4,10)*wf,minH:-3.4,grav:hex('#9aa3ad'),sleeper:'#6b5040',
  col:(h,bed,sl,n2,hr)=>{let c=mix3(TC.sn2,TC.sn1,n2*.5+.5);if(hr>.86)c=mix3(c,TC.snB,.7);c=mix3(c,TC.snR,sstep(.7,1.2,sl));return h<WATERY?TC.snBed:c},
  light:{fog:'#cfe2f0',sky:'#eef6ff',gnd:'#8a9bb0',hi:.5,sun:'#ffffff',si:.55},deco:{spine:.26,bigspine:.06,srock:.13,ice:.09,sbush:.22,sdead:.1,snowman:.012},amb:'snow'},
 lava:{h:(n,n2,d,wf)=>n*6.5*sstep(6,26,d)+n2*1.2-1.3*sstep(9,20,d)+Math.min(Math.max(0,d-24)*.5,12)*wf,minH:-3.6,grav:hex('#5a4e4c'),sleeper:'#3e3230',
  col:(h,bed,sl,n2,hr)=>{let c=mix3(TC.la1,TC.la2,hr);c=mix3(c,TC.laR,sstep(.8,1.3,sl));c=mix3(c,TC.laHot,sstep(-1.1,-2.1,h));if(n2>.5&&hr>.72)c=TC.laVein;return c},
  light:{fog:'#5a3028',sky:'#ffc09a',gnd:'#4a2a2a',hi:.7,sun:'#ffd0a8',si:.66},deco:{basalt:.25,obsid:.22,vent:.1,char:.15,lrock:.28},amb:'embers'},
 swamp:{h:(n,n2,d,wf)=>n*3.4*sstep(6,26,d)+n2*.9-2.3*sstep(7,14,d)*(.65+.35*n2)+Math.min(Math.max(0,d-30)*.3,7)*wf,minH:-3.2,grav:hex('#6a6a58'),sleeper:'#4a3a2a',
  col:(h,bed,sl,n2,hr)=>{let c=mix3(TC.swG2,TC.swG1,n2*.5+.5);if(hr>.75)c=mix3(c,TC.swMoss,.55);c=mix3(c,TC.swMud,sstep(-1.4,-2.1,h));return h<WATERY?TC.swBed:c},
  light:{fog:'#55665a',sky:'#9aaa98',gnd:'#2a3428',hi:.52,sun:'#d8e4c8',si:.5},deco:{pine2:.1,dead:.13,mossrock:.08,mush:.08,fern:.13,stump:.05,log:.06,tgrass:.17,reeds:.14,bush:.05},amb:'motes'}
};
const BKEYS=Object.keys(BIOMES);
const WORLDS=[
 {name:'Vale Dourado',sub:'Pradarias, lagoas e colinas',seed:90713,twist:.42,bio:['prairie','prairie','prairie','prairie','canyon'],end:'canyon',liquid:'water',col:'#6cc04a',col2:'#2f8a4a',
  names:['Mina Velha','Vale do Trevo','Lagoa Azul','Moinho Alto','Pedra Rubra','Posto Poeira'],stK:'tunnel',finK:'town',feat:[{k:'lake',a:1,f0:.3,f1:.85},{k:'viaduct',a:2,f0:.3,f1:.62},{k:'lake',a:3,f0:.15,f1:.6},{k:'tunnel',a:4,f0:.35,f1:.55}],boss:'king',unlockT:['gat','can','fla'],unlockK:['dyn','rep'],music:0},
 {name:'Desfiladeiro Rubro',sub:'Cânions, pontes e minas antigas',seed:5521,twist:.55,bio:['canyon','canyon','canyon','canyon','mine'],end:'mine',liquid:'water',col:'#e0874e',col2:'#9a4a2a',
  names:['Posto Poeira','Arco do Sol','Garganta Seca','Mesa Partida','Boca da Mina','Galeria Funda'],stK:'town',finK:'tunnel',feat:[{k:'lake',a:0,f0:.35,f1:.8},{k:'tunnel',a:1,f0:.4,f1:.62},{k:'gorge',a:2,f0:.42,f1:.6},{k:'viaduct',a:3,f0:.3,f1:.6}],boss:'sgolem',unlockT:['tes','bal'],unlockK:['ovr'],music:1},
 {name:'Picos Gelados',sub:'Neve, lagos congelados e lobos',seed:3307,twist:.48,bio:['mine','snow','snow','snow','snow'],end:'snow',liquid:'ice',col:'#7fc2e8',col2:'#3a6f9a',
  names:['Galeria Funda','Saída do Túnel','Lago Branco','Passo do Vento','Pinheiral','Vila Nevada'],stK:'tunnel',finK:'town',feat:[{k:'tunnel',a:1,f0:.35,f1:.6},{k:'viaduct',a:2,f0:.3,f1:.62},{k:'gorge',a:3,f0:.4,f1:.58},{k:'tunnel',a:4,f0:.4,f1:.58}],boss:'yeti',unlockT:['gel'],unlockK:['frz'],music:2},
 {name:'Coração da Montanha',sub:'Grutas de cristal e rios de lava',seed:7741,twist:.5,bio:['snow','mine','mine','lava','lava'],end:'lava',liquid:'lava',col:'#ff7a3a',col2:'#6a2a3a',
  names:['Vila Nevada','Galeria Azul','Veio de Cristal','Ponte de Basalto','Lago de Fogo','Forja Antiga'],stK:'town',finK:'town',feat:[{k:'tunnel',a:1,f0:.3,f1:.55},{k:'gorge',a:2,f0:.72,f1:.9},{k:'viaduct',a:3,f0:.3,f1:.62},{k:'tunnel',a:4,f0:.3,f1:.5}],boss:'golem',unlockT:['mor'],unlockK:['air'],music:3},
 {name:'Pântano Assombrado',sub:'Névoa, brejos e fantasmas',seed:6113,twist:.5,bio:['mine','swamp','swamp','swamp','swamp'],end:'swamp',liquid:'swamp',col:'#7ad04a',col2:'#2a4a2a',
  names:['Forja Antiga','Saída Sombria','Charco Negro','Ilha dos Sapos','Clareira Morta','Casa da Bruxa'],stK:'town',finK:'town',feat:[{k:'lake',a:1,f0:.3,f1:.8},{k:'tunnel',a:2,f0:.35,f1:.55},{k:'lake',a:3,f0:.2,f1:.65},{k:'viaduct',a:4,f0:.3,f1:.6}],boss:'witch',unlockT:[],unlockK:['flr'],music:4},
];

const TRKN=100;
function genTrack(wd){
 srand(wd.seed);const ctrl=[];let x=-40,z=0,a=0,da=0;
 for(let i=0;i<TRKN;i++){ctrl.push(new THREE.Vector3(x,0,z));da=da*.55+rnd(-wd.twist,wd.twist);a=clamp(a+da,-1.05,1.05)*.88;x+=Math.cos(a)*31;z+=Math.sin(a)*31}
 const cv=new THREE.CatmullRomCurve3(ctrl,false,'centripetal');cv.arcLengthDivisions=8000;
 TL=cv.getLength()-20;TN=Math.ceil(TL/.5);TDS=TL/TN;const pts=cv.getSpacedPoints(Math.ceil((TL+20)/TDS));
 TX=new Float32Array(TN+1);TZ=new Float32Array(TN+1);TY=new Float32Array(TN+1);TAX=new Float32Array(TN+1);TAZ=new Float32Array(TN+1);TCU=new Float32Array(TN+1);
 for(let i=0;i<=TN;i++){TX[i]=pts[i].x;TZ[i]=pts[i].z;const s=i*TDS;TY[i]=1.4+2.7*fbm(s/170+3.7+wd.seed%7,1.3,3)}
 for(let i=0;i<=TN;i++){const a=Math.max(0,i-6),b=Math.min(TN,i+6);let dx=TX[b]-TX[a],dz=TZ[b]-TZ[a];const l=Math.hypot(dx,dz)||1;TAX[i]=dx/l;TAZ[i]=dz/l}
 for(let i=0;i<=TN;i++){const a=Math.max(0,i-8),b=Math.min(TN,i+8);const cr=TAX[a]*TAZ[b]-TAZ[a]*TAX[b];TCU[i]=Math.asin(clamp(cr,-1,1))/((b-a)*TDS||1)}
 const s0=15,sE=TL-34,wts=[1,1.08,1.16,1.24,1.4],sum=wts.reduce((a,b)=>a+b);let acc=s0;W.st=[s0];
 for(const w of wts){acc+=(sE-s0)*w/sum;W.st.push(acc)}
 W.names=wd.names;
 W.feat=(wd.feat||[]).map(f=>{const A=W.st[f.a],B=W.st[f.a+1];return{...f,s0:A+(B-A)*f.f0,s1:A+(B-A)*f.f1}});
 /* ponte: o trilho sobe sobre o desfiladeiro */
 for(const f of W.feat)if(f.k==='gorge')for(let i=0;i<=TN;i++){const s=i*TDS;TY[i]+=4.2*sstep(f.s0-34,f.s0-6,s)*(1-sstep(f.s1+6,f.s1+34,s))}
 /* viaduto: o trilho sobe sobre arcos de pedra acima da água */
 for(const f of W.feat)if(f.k==='viaduct')for(let i=0;i<=TN;i++){const s=i*TDS;TY[i]=lerp(TY[i],Math.max(TY[i],WATERY+6.5),sstep(f.s0-40,f.s0-8,s)*(1-sstep(f.s1+8,f.s1+40,s)))}}
function featE(s,k,m0,m1){let w=0;for(const f of W.feat)if(f.k===k)w=Math.max(w,sstep(f.s0-m0,f.s0+m1,s)*(1-sstep(f.s1-m1,f.s1+m0,s)));return w}
function featW(s,k){let w=0;for(const f of W.feat)if(f.k===k)w=Math.max(w,sstep(f.s0-(k==='lake'?22:3),f.s0+(k==='lake'?12:4),s)*(1-sstep(f.s1-(k==='lake'?12:4),f.s1+(k==='lake'?22:3),s)));return w}
function blockedAt(x,z){const h=heightAt(x,z);if(h<WATERY+.35)return true;if(W.feat&&W.feat.some(f=>f.k==='gorge')){const i=nearIdx(x,z,-1);if(featW(i*TDS,'gorge')>.15&&h<TY[i]-2.2)return true}if(W.feat&&W.feat.some(f=>f.k==='tunnel')){const i=nearIdx(x,z,-1);if(featE(i*TDS,'tunnel',4,0)>.2&&h>TY[i]+1.5)return true}return false}
function inFeat(s,k,m=0){for(const f of W.feat)if(f.k===k&&s>f.s0-m&&s<f.s1+m)return f;return null}
/* ---------- desvio do atalho perigoso: o trilho se divide e volta a se juntar adiante ---------- */
/* temas dos desvios: cada um passa por um lugar bem diferente do trilho principal */
const DETT={prairie:{n:'Mata Escura',tint:'#22401d',tk:.5,dark:.4,deco:{pine:.26,pine2:.26,dead:.06,mossrock:.08,mush:.1,fern:.12,stump:.06,log:.06}},
 canyon:{n:'Vale dos Ossos',tint:'#5a281a',tk:.42,dark:.15,deco:{dead:.24,spire:.14,boulder:.18,crock:.18,char:.1,cactus:.06,dgrass:.1}},
 mine:{n:'Veio de Cristal',tint:'#2a1f55',tk:.45,dark:.25,deco:{crystal:.5,stalag:.28,mrock:.22}},
 snow:{n:'Floresta de Gelo',tint:'#a9c8e8',tk:.4,dark:.2,deco:{ice:.34,spine:.24,bigspine:.12,sdead:.16,srock:.14}},
 lava:{n:'Trilha da Brasa',tint:'#1c0d0b',tk:.5,dark:.3,deco:{basalt:.24,obsid:.24,vent:.2,char:.2,lrock:.12}},
 swamp:{n:'Brejo Profundo',tint:'#141f10',tk:.55,dark:.45,deco:{dead:.22,pine2:.18,mush:.14,fern:.14,log:.1,reeds:.12,mossrock:.1}}};
function genDetours(){W.det=[];W.dOn=null;
 for(let n=1;n<W.st.length;n++){W.det[n]=null;const a=W.st[n-1]+140,b=W.st[n]-40;
  let segs=[[a,b]];for(const f of W.feat)if(f.k==='gorge'||f.k==='tunnel'||f.k==='viaduct'){const g0=f.s0-42,g1=f.s1+42;segs=segs.flatMap(([p,q])=>q<=g0||p>=g1?[[p,q]]:[[p,Math.min(q,g0)],[Math.max(p,g1),q]].filter(([x,y])=>y-x>0))}
  segs.sort((u,v)=>(v[1]-v[0])-(u[1]-u[0]));const sg=segs[0];if(!sg||sg[1]-sg[0]<120)continue;
  const L=Math.min(sg[1]-sg[0],240),mid=(sg[0]+sg[1])/2,A=mid-L/2,B=mid+L/2;
  const lake=W.feat.some(f=>f.k==='lake'&&f.s1+60>A&&f.s0-60<B);
  const pm=tpos(mid,{}),camS=((-pm.tz)*CAMH[0]+pm.tx*CAMH[1])>0?1:-1;
  let dd=null;
  for(const D of[100,86,72,60]){for(const sd of lake?[-camS]:[camS,-camS]){for(let tr=0;tr<3&&!dd;tr++){const q=mkDet(n,A,B,L,sd,D,tr);if(q)dd=q}if(dd)break}if(dd)break}
  if(dd){const bk=bmain(bioAt(mid));dd.th=DETT[bk]||DETT.prairie;dd.bk=bk}
  W.det[n]=dd}}
/* desvio = curva própria que sai do trilho, se afasta bastante e volta adiante; null se não couber */
function mkDet(n,A,B,L,side,D,tr){srand(W.world.seed*31+n*7+tr*101);
  const pA=tpos(A,{}),pB=tpos(B,{});let cx=pB.x-pA.x,cz=pB.z-pA.z;const cl=Math.hypot(cx,cz)||1;cx/=cl;cz/=cl;const nx=-cz*side,nz=cx*side;
  const ctrl=[];const on=(s,o)=>{const p=tpos(s,{});ctrl.push(new THREE.Vector3(p.x-p.tz*o*side,0,p.z+p.tx*o*side))};
  on(A-6,0);on(A,0);on(A+9,.6);on(A+L*.13,D*.16);
  const K=5;for(let k=1;k<K;k++){const u=.18+.64*k/K,w=Math.sin(Math.PI*clamp((u-.1)/.8,0,1)),bx=pA.x+(pB.x-pA.x)*u,bz=pA.z+(pB.z-pA.z)*u,j=rnd(-.12,.12)*D,f=D*(.75+.25*w)+rnd(-.08,.08)*D;
   ctrl.push(new THREE.Vector3(bx+nx*f+cx*j,0,bz+nz*f+cz*j))}
  on(B-L*.13,D*.16);on(B-9,.6);on(B,0);on(B+6,0);
  const cv=new THREE.CatmullRomCurve3(ctrl,false,'centripetal');cv.arcLengthDivisions=3000;
  /* recorta só o trecho entre A e B (os pontos extras servem para a tangente) */
  const tot=cv.getLength(),pts=cv.getSpacedPoints(Math.ceil(tot/.5));
  const iA=pts.reduce((bi,p,i)=>Math.hypot(p.x-pA.x,p.z-pA.z)<Math.hypot(pts[bi].x-pA.x,pts[bi].z-pA.z)?i:bi,0);
  let iB=pts.length-1;{let bd=1e9;for(let i=iA+10;i<pts.length;i++){const d=Math.hypot(pts[i].x-pB.x,pts[i].z-pB.z);if(d<bd){bd=d;iB=i}}}
  const seg=pts.slice(iA,iB+1);seg[0]=new THREE.Vector3(pA.x,0,pA.z);seg[seg.length-1]=new THREE.Vector3(pB.x,0,pB.z);
  const cum=[0];for(let i=1;i<seg.length;i++)cum.push(cum[i-1]+Math.hypot(seg[i].x-seg[i-1].x,seg[i].z-seg[i-1].z));const Ld=cum[cum.length-1];
  if(Ld<L*1.25)return null;
  const N=Math.ceil(L/TDS),X=new Float32Array(N+1),Z=new Float32Array(N+1),Y=new Float32Array(N+1),O=new Float32Array(N+1),AX=new Float32Array(N+1),AZ=new Float32Array(N+1);
  let r=0;for(let j=0;j<=N;j++){const l=Ld*j/N;while(r<seg.length-2&&cum[r+1]<l)r++;const t=clamp((l-cum[r])/((cum[r+1]-cum[r])||1),0,1);X[j]=seg[r].x+(seg[r+1].x-seg[r].x)*t;Z[j]=seg[r].z+(seg[r+1].z-seg[r].z)*t}
  /* validação: longe do trilho principal no meio, sem cruzar nenhum outro trecho */
  for(let j=0;j<=N;j++){const u=j/N;nearIdx(X[j],Z[j],-1);const sN=_nidx*TDS,dm=_nd;O[j]=Math.min(dm,60);
   if(u>.3&&u<.7&&dm<D*.62)return null;
   if((sN<A-12||sN>B+12)&&dm<34)return null;
   if(u>.06&&u<.94&&dm<3.2)return null;
   if(X[j]<-90)return null}
  /* curvas não podem ser fechadas demais */
  for(let j=0;j<=N;j++){const i0=Math.max(0,j-6),i1=Math.min(N,j+6);const dx=X[i1]-X[i0],dz=Z[i1]-Z[i0],l=Math.hypot(dx,dz)||1;AX[j]=dx/l;AZ[j]=dz/l}
  for(let j=8;j<=N-8;j+=4){const c=AX[j-8]*AX[j+8]+AZ[j-8]*AZ[j+8];if(c<.35)return null}
  const yA=pA.y,yB=pB.y;for(let j=0;j<=N;j++){const u=j/N;Y[j]=yA+(yB-yA)*u+Math.sin(Math.PI*u)*(1.2*fbm(X[j]*.01+n,Z[j]*.01,2))}
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let j=0;j<=N;j++){x0=Math.min(x0,X[j]);x1=Math.max(x1,X[j]);z0=Math.min(z0,Z[j]);z1=Math.max(z1,Z[j])}
  return{n,A,B,L,N,k:Ld/L,X,Z,Y,O,AX,AZ,side,D,bb:[x0,x1,z0,z1]}}
/* posição no trilho a "dist" metros atrás de s, medida ao longo do caminho que o trem faz (desvio incluso) */
function sBack(s,dist){const d=W.dOn;if(!d)return s-dist;const sig=x=>x<=d.A?x:x>=d.B?x+(d.L*d.k-d.L):d.A+(x-d.A)*d.k;
 const g=sig(s)-dist,Ld=d.L*d.k;return g<=d.A?g:g>=d.A+Ld?g-(Ld-d.L):d.A+(g-d.A)/d.k}
function dpos(d,s,o){const f=clamp((s-d.A)/d.L,0,1)*d.N,i=Math.min(f|0,d.N-1),t=f-i;
 o.x=d.X[i]+(d.X[i+1]-d.X[i])*t;o.z=d.Z[i]+(d.Z[i+1]-d.Z[i])*t;o.y=d.Y[i]+(d.Y[i+1]-d.Y[i])*t;
 let tx=d.AX[i]+(d.AX[i+1]-d.AX[i])*t,tz=d.AZ[i]+(d.AZ[i+1]-d.AZ[i])*t;const l=Math.hypot(tx,tz)||1;o.tx=tx/l;o.tz=tz/l;o.cu=0;o.i=Math.min(TN,s/TDS|0);return o}
let _dd=1e9,_dy=0,_dj=0,_dk=null;
function detDist(x,z,M=14){_dd=1e9;_dk=null;if(!W.det)return _dd;for(const d of W.det){if(!d)continue;const b=d.bb;if(x<b[0]-M||x>b[1]+M||z<b[2]-M||z>b[3]+M)continue;
  let bj=0,best=1e18;for(let j=0;j<=d.N;j+=4){const dx=x-d.X[j],dz=z-d.Z[j],q=dx*dx+dz*dz;if(q<best){best=q;bj=j}}
  for(let j=Math.max(0,bj-4);j<=Math.min(d.N,bj+4);j++){const dx=x-d.X[j],dz=z-d.Z[j],q=dx*dx+dz*dz;if(q<best){best=q;bj=j}}
  const dd=Math.sqrt(best);if(dd<_dd){_dd=dd;_dy=d.Y[bj];_dj=bj;_dk=d}}return _dd}
function buildDetours(root){const rust=hex('#8a6a58'),rustT=hex('#c9b8a8');
 for(const d of W.det){if(!d)continue;const pf=(s,o)=>dpos(d,s,o);
  const bal=ribbon(d.A,d.B,1,[[-2.2*TS,-.52],[-1.55*TS,-.005],[1.55*TS,-.005],[2.2*TS,-.52]],(s,k,r)=>{const g=bmix(bioAt(s),B=>B.grav),j=.8+hash2(r,k)*.16;return[g[0]*j*.92,g[1]*j*.9,g[2]*j*.88]},pf);
  const bm=new THREE.Mesh(bal,MAT.vc);bm.receiveShadow=true;root.add(bm);
  for(const c of[-.72*TS,.72*TS]){const rg=ribbon(d.A,d.B,1,[[c-.1,.22],[c-.1,RAILY-.01],[c+.1,RAILY-.01],[c+.1,.22]],(s,k)=>k===1?rustT:rust,pf);const rm=new THREE.Mesh(rg,MAT.vc);rm.castShadow=true;rm.receiveShadow=true;root.add(rm)}
  const ss=[];for(let s=d.A+.4;s<d.B;s+=1.25*TS){const j=Math.round((s-d.A)/d.L*d.N);if(d.O[j]>1.6)ss.push(s)}
  const im=new THREE.InstancedMesh(DECO.sleeper,MAT.white,ss.length);const q={};
  ss.forEach((s,k)=>{const p=dpos(d,s,q);_m4.compose(_v.set(p.x,p.y+.1*TS,p.z),_q.setFromAxisAngle(_v2.set(0,1,0),Math.atan2(p.tx,p.tz)+R(-.12,.12)),_s.set(R(.92,1.02),1,1));im.setMatrixAt(k,_m4);
   _c.set(BIOMES[bmain(bioAt(s))].sleeper).multiplyScalar(R(.6,.9));im.setColorAt(k,_c)});im.receiveShadow=true;root.add(im);
  /* placa de caveira e alavanca de troca na bifurcação */
  for(const [s,fin] of[[d.A,0],[d.B,1]]){const p=tpos(s+(fin?6:-6),{}),l=d.side*-4.4,x=p.x-p.tz*l,z=p.z+p.tx*l,ry=Math.atan2(-p.tz,p.tx);
   const g=new THREE.Group();g.position.set(x,heightAt(x,z)-.05,z);g.rotation.y=ry;root.add(g);
   g.add(mesh(M([P(BOX(.26,2.6,.26),'#5a3e2a',0,1.3,0),P(BOX(.5,.3,.5),'#3a3a40',0,.15,0),P(CYL(.42,.42,.1,14),'#d63a2a',0,2.45,0,Math.PI/2,0,0),P(CYL(.3,.3,.12,14),'#fff3dc',0,2.45,0,Math.PI/2,0,0),
    P(BOX(.12,.9,.12),'#2a2a30',.28,.6,0,0,0,-.45),P(SPH?SPH(.12,6,4):BOX(.2,.2,.2),'#d63a2a',.62,1.02,0)])));
   if(!fin){const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.95),new THREE.MeshBasicMaterial({map:textTex('☠ ATALHO',512,180,'#8a1e16','#fff3dc'),side:THREE.DoubleSide}));
    sg.position.set(0,3.4,0);sg.rotation.y=Math.PI/2;g.add(sg);g.add(mesh(M([P(BOX(.18,1.3,.18),'#5a3e2a',0,2.9,0)])))}}}}
const _tp={x:0,y:0,z:0,tx:1,tz:0,cu:0,i:0};
function tpos(s,o=_tp){const dv=W.dOn;if(dv&&s>dv.A&&s<dv.B)return dpos(dv,s,o);s=clamp(s,0,TL-1e-3);const f=s/TDS,i=Math.min(f|0,TN-1),t=f-i;
 o.x=TX[i]+(TX[i+1]-TX[i])*t;o.z=TZ[i]+(TZ[i+1]-TZ[i])*t;o.y=TY[i]+(TY[i+1]-TY[i])*t;
 let tx=TAX[i]+(TAX[i+1]-TAX[i])*t,tz=TAZ[i]+(TAZ[i+1]-TAZ[i])*t;const l=Math.hypot(tx,tz)||1;o.tx=tx/l;o.tz=tz/l;o.cu=TCU[i];o.i=i;return o}
const _bw={};
function bioAt(s){for(const k of BKEYS)_bw[k]=0;const st=W.st,B=W.world.bio;let k=0;while(k<B.length-1&&s>st[k+1])k++;
 const cur=B[k],prev=k>0?B[k-1]:cur,t=sstep(st[k]+4,st[k]+75,s);_bw[prev]+=1-t;_bw[cur]+=t;
 const end=W.world.end;if(end&&end!==cur){const t3=sstep(st[B.length]-95,st[B.length]-35,s);if(t3>0){for(const q of BKEYS)_bw[q]*=1-t3;_bw[end]+=t3}}
 return _bw}
function bnum(b,fn){let v=0;for(const k of BKEYS){const w=b[k];if(w>1e-4)v+=fn(BIOMES[k])*w}return v}
function bmix(b,fn){let r=0,g=0,bl=0;for(const k of BKEYS){const w=b[k];if(w<1e-4)continue;const c=fn(BIOMES[k]);r+=c[0]*w;g+=c[1]*w;bl+=c[2]*w}return[r,g,bl]}
function bpick(b){let r=rnd();for(const k of BKEYS){r-=b[k];if(r<=0)return k}return W.world.bio[0]}
function bmain(b){let best=W.world.bio[0],bw=0;for(const q of BKEYS)if(b[q]>bw){bw=b[q];best=q}return best}

let _nd=0,_nlat=0,_nidx=0;
function nearIdx(x,z,hint=-1,chk=0){
 let bi=-1,best=1e18;
 if(hint>=0){const a=Math.max(0,hint-48),b=Math.min(TN,hint+48);
  for(let i=a;i<=b;i+=2){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<best){best=d;bi=i}}
  if((bi<=a+1&&a>0)||(bi>=b-1&&b<TN))bi=-1;
  /* trilho que volta perto de si mesmo: confere se outro trecho está mais perto */
  if(chk&&bi>=0&&best>=1600){let b2=-1,d2=best;for(let i=0;i<=TN;i+=24){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<d2){d2=d;b2=i}}if(b2>=0){const a2=Math.max(0,b2-24),c2=Math.min(TN,b2+24);for(let i=a2;i<=c2;i+=2){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<d2){d2=d;b2=i}}bi=b2;best=d2}}
  else if(chk&&bi>=0&&best<1600){let b2=-1,d2=best;for(let i=0;i<=TN;i+=8){if(i>=a&&i<=b)continue;const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<d2){d2=d;b2=i}}if(b2>=0){bi=b2;best=d2}}}
 if(bi<0){best=1e18;for(let i=0;i<=TN;i+=8){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<best){best=d;bi=i}}}
 const a=Math.max(0,bi-8),b=Math.min(TN,bi+8);for(let i=a;i<=b;i++){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<best){best=d;bi=i}}
 _nd=Math.sqrt(best);_nidx=bi;_nlat=(x-TX[bi])*(-TAZ[bi])+(z-TZ[bi])*TAX[bi];return bi}

/* ---------- terreno ---------- */
let GX0,GZ0,GW,GH,HG;const GS=3.5;
function heightAt(x,z){const fx=(x-GX0)/GS,fz=(z-GZ0)/GS;const i=clamp(Math.floor(fx),0,GW-2),j=clamp(Math.floor(fz),0,GH-2);
 const tx=clamp(fx-i,0,1),tz=clamp(fz-j,0,1),k=j*GW+i;return lerp(lerp(HG[k],HG[k+1],tx),lerp(HG[k+GW],HG[k+GW+1],tx),tz)}
function liqPatch(m,frag){m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,ENVU);
 sh.vertexShader='varying vec3 vWPos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWPos=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader='uniform float uTime;uniform float uCloud;uniform float uLit;uniform vec2 uCloudOff;varying vec3 vWPos;\n'+GLSL_N+'\n'+sh.fragmentShader.replace('#include <output_fragment>','#include <output_fragment>\n{vec2 p=vWPos.xz;float t=uTime;'+frag+'}')};
 m.customProgramCacheKey=()=>'liq'+frag.length;return m}
const LIQ={water:()=>liqPatch(new THREE.MeshPhongMaterial({color:0x4fb6e0,shininess:90,specular:0xbfefff,transparent:true,opacity:.84}),
  `float a=vn2(p*.22+vec2(t*.12,t*.07)),b=vn2(p*.5+vec2(-t*.15,t*.1));float w=a*.6+b*.4;float ln=smoothstep(.04,0.,abs(w-.55))+smoothstep(.03,0.,abs(w-.36))*.6;
  float sp=pow(vn2(p*1.6+vec2(t*.4,-t*.3)),14.)*3.;gl_FragColor.rgb+=vec3(.78,.94,1.)*(ln*.2+sp*.55)*uLit;gl_FragColor.rgb*=1.-uCloud*cloudSh(p)*.8;`),
 ice:()=>liqPatch(new THREE.MeshPhongMaterial({color:0xd8f2ff,shininess:140,specular:0xffffff,transparent:true,opacity:.93}),
  `float w=vn2(p*.3)*.6+vn2(p*.9)*.4;float ln=smoothstep(.025,0.,abs(w-.5));float sp=pow(vn2(p*2.3),18.)*2.;gl_FragColor.rgb+=vec3(1.)*(ln*.25+sp*.4)*uLit;gl_FragColor.rgb*=1.-uCloud*cloudSh(p)*.7;`),
 swamp:()=>liqPatch(new THREE.MeshPhongMaterial({color:0x3c5632,shininess:60,specular:0x9ab890,transparent:true,opacity:.92}),
  `float a=vn2(p*.15+vec2(t*.04,t*.03)),b=vn2(p*.6-vec2(t*.05,0.));float sc=smoothstep(.55,.72,a*.7+b*.3);gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.33,.43,.2),sc*.65);
  float sp=pow(vn2(p*1.4+vec2(t*.2,-t*.15)),16.)*2.;gl_FragColor.rgb+=vec3(.7,.85,.6)*sp*.35*uLit;gl_FragColor.rgb*=1.-uCloud*cloudSh(p)*.8;`),
 lava:()=>liqPatch(new THREE.MeshBasicMaterial({color:0xff6a1a}),
  `float n=vn2(p*.09+vec2(t*.03,t*.02))*.55+vn2(p*.27-vec2(t*.05,-t*.04))*.3+vn2(p*.8+t*.1)*.15;
  vec3 col=mix(vec3(1.,.9,.45),vec3(1.,.42,.08),smoothstep(.33,.52,n));col=mix(col,vec3(.24,.07,.05),smoothstep(.6,.72,n));col*=.88+.2*sin(t*1.7+n*12.);gl_FragColor.rgb=col;`)};
const AON=[[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,1],[1,-1],[-1,-1],[3,0],[-3,0],[0,3],[0,-3]];
function buildTerrain(root){
 let minX=1e9,maxX=-1e9,minZ=1e9,maxZ=-1e9;for(let i=0;i<=TN;i+=4){minX=Math.min(minX,TX[i]);maxX=Math.max(maxX,TX[i]);minZ=Math.min(minZ,TZ[i]);maxZ=Math.max(maxZ,TZ[i])}
 for(const d of W.det||[])if(d){minX=Math.min(minX,d.bb[0]);maxX=Math.max(maxX,d.bb[1]);minZ=Math.min(minZ,d.bb[2]);maxZ=Math.max(maxZ,d.bb[3])}
 const MG=100;GX0=minX-MG;GZ0=minZ-MG;GW=Math.ceil((maxX-minX+2*MG)/GS)+1;GH=Math.ceil((maxZ-minZ+2*MG)/GS)+1;
 const N=GW*GH;HG=new Float32Array(N);const TK=new Float32Array(N),TH=new Array(N);const DG=new Float32Array(N),BG=new Float32Array(N),NG=new Float32Array(N),IG=new Int32Array(N);
 const so=W.world.seed%97;_fso=so;let hint=-1,_pd=0;
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i,x=GX0+i*GS,z=GZ0+j*GS;let bi=nearIdx(x,z,hint,1);if(i>0&&_nd>_pd+GS+.5)bi=nearIdx(x,z,-1);_pd=_nd;hint=bi;
  let d=_nd,si=bi,cs=d>.01?((x-TX[bi])*CAMH[0]+(z-TZ[bi])*CAMH[1])/d:0,onD=0,dTk=0;
  /* perto de um desvio, o terreno se comporta como se o desvio fosse o trilho */
  const dD=detDist(x,z,100);if(_dk&&dD<d){const q=_dk,j=_dj;onD=1;cs=dD>.01?((x-q.X[j])*CAMH[0]+(z-q.Z[j])*CAMH[1])/dD:0;si=Math.round((q.A+j/q.N*q.L)/TDS);d=dD;dTk=q.th?q.th.tk*(1-sstep(26,48,dD))*sstep(.04,.2,j/q.N)*(1-sstep(.8,.96,j/q.N)):0}
  const b=bioAt(si*TDS);IG[k]=si;DG[k]=d;TK[k]=dTk;TH[k]=onD&&_dk.th?_dk.th:null;
  const wf=lerp(1,.3,sstep(-.15,.45,cs));
  const n=fbm(x*.018+so,z*.018,4),n2=fbm(x*.07+31,z*.07-17+so,2);NG[k]=n2;
  let h=bnum(b,B=>B.h(n,n2,d,wf));h=Math.max(h,bnum(b,B=>B.minH));
  if(W.world.liquid==='lava'&&b.snow>.01)h=Math.max(h,lerp(h,WATERY+.5,b.snow));
  const s0=si*TDS,wl=onD?0:featW(s0,'lake');if(wl>0){const lk=wl*sstep(.1,.45,cs)*sstep(4,8.5,d)*(1-sstep(55,75,d));if(lk>0)h=lerp(h,WATERY-1.6+n2*.5+n*.4,lk)}
  let bed=onD?_dy-.32:TY[bi]-.32;h=lerp(bed,h,sstep(3.2,11,d));
  if(b.mine>.01)h=Math.max(h,lerp(h,WATERY+.45,b.mine));
  const g=featW(s0+n2*4,'gorge');if(g>0){const fl=WATERY-1.4+n2*.4,wall=sstep(0,1,g);h=lerp(h,Math.max(fl,h-14),wall);if(g>.98&&d<3.2)h=fl}
  if(!onD){const vf=featE(s0,'viaduct',12,8);if(vf>0)h=lerp(h,WATERY-2.6+n2*.6+n*1.2,vf*(1-sstep(78,98,d)));
   const tf=featE(s0,'tunnel',7,1);if(tf>0){const mh=TY[bi]+(12+n*6+n2*2)*lerp(1,.16,sstep(-.1,.4,cs));h=Math.max(h,lerp(h,mh,tf*sstep(4.4,9.5,d)*(1-sstep(34,52,d))))}}
  HG[k]=h;BG[k]=bed}
 const VC=new Float32Array(N*3);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i,h=HG[k],d=DG[k],b=bioAt(IG[k]*TDS),n2=NG[k],bed=BG[k];
  const sl=Math.max(Math.abs(HG[Math.min(k+1,N-1)]-HG[Math.max(k-1,0)]),Math.abs(HG[Math.min(k+GW,N-1)]-HG[Math.max(k-GW,0)]))/(2*GS);
  const hr=hash2(i,j);let c=bmix(b,B=>B.col(h,bed,sl,n2,hr));
  {let av=0;for(const[di,dj]of AON){av+=HG[clamp(j+dj,0,GH-1)*GW+clamp(i+di,0,GW-1)]}av/=AON.length;const ao=1-clamp((av-h)*.09,0,.32);c=[c[0]*ao,c[1]*ao,c[2]*ao]}if(b.prairie>.05&&h>WATERY+.2){const fx=GX0+i*GS,fz=GZ0+j*GS;c=mix3(c,TC.gF,sstep(.04,.34,forestN(fx,fz))*.5*b.prairie)}if(TK[k]>0&&TH[k])c=mix3(c,TH[k].tc||(TH[k].tc=hex(TH[k].tint)),TK[k]);c=mix3(bmix(b,B=>B.grav),c,sstep(3.2,5.5,d));VC[k*3]=c[0];VC[k*3+1]=c[1];VC[k*3+2]=c[2]}
 const CW=24;
 for(let c0=0;c0<GW-1;c0+=CW){const pos=[],col=[];
  for(let j=0;j<GH-1;j++)for(let i=c0;i<Math.min(c0+CW,GW-1);i++){const k=j*GW+i;
   if(Math.min(DG[k],DG[k+1],DG[k+GW],DG[k+GW+1])>96)continue;
   const v=(ii,jj)=>[GX0+ii*GS,HG[jj*GW+ii],GZ0+jj*GS];
   const A=v(i,j),B=v(i+1,j),C=v(i,j+1),D=v(i+1,j+1),ka=k,kb=k+1,kc=k+GW,kd=k+GW+1;
   const tris=((i+j)&1)?[[A,C,B,ka,kc,kb],[B,C,D,kb,kc,kd]]:[[A,C,D,ka,kc,kd],[A,D,B,ka,kd,kb]];
   for(const t of tris){pos.push(...t[0],...t[1],...t[2]);const jit=.94+hash2(i*3+t[3],j*7)*.1;
    const r=(VC[t[3]*3]+VC[t[4]*3]+VC[t[5]*3])/3*jit,g=(VC[t[3]*3+1]+VC[t[4]*3+1]+VC[t[5]*3+1])/3*jit,bb=(VC[t[3]*3+2]+VC[t[4]*3+2]+VC[t[5]*3+2])/3*jit;
    col.push(r,g,bb,r,g,bb,r,g,bb)}}
  if(!pos.length)continue;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  g.computeVertexNormals();g.computeBoundingSphere();const m=new THREE.Mesh(g,MAT.vc);m.receiveShadow=true;root.add(m)}
 const wg=new THREE.PlaneGeometry(GW*GS,GH*GS,1,1);wg.rotateX(-Math.PI/2);
 const water=new THREE.Mesh(wg,LIQ[W.world.liquid]());water.position.set(GX0+GW*GS/2,WATERY,GZ0+GH*GS/2);water.receiveShadow=W.world.liquid!=='lava';root.add(water);W.water=water}

/* ---------- trilho ---------- */
function ribbon(sA,sB,step,prof,colFn,pf=tpos){
 const rings=[];for(let s=sA;s<=sB+1e-6;s+=step){const p=pf(s,{});const nx=-p.tz,nz=p.tx;rings.push({s,pts:prof.map(([l,dy])=>[p.x+nx*l,p.y+dy,p.z+nz*l])})}
 const pos=[],col=[];
 for(let r=0;r<rings.length-1;r++){const A=rings[r].pts,B=rings[r+1].pts;
  for(let k=0;k<prof.length-1;k++){const c=colFn(rings[r].s,k,r);const q=[A[k],B[k],A[k+1],A[k+1],B[k],B[k+1]];
   for(const v of q){pos.push(v[0],v[1],v[2]);col.push(c[0],c[1],c[2])}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();return g}
const CHUNK=150;
function buildTrack(root){
 const nC=Math.ceil(TL/CHUNK);for(let c=0;c<nC;c++){const g=new THREE.Group();root.add(g);W.chunks.push({g,sA:c*CHUNK,sB:Math.min(TL,(c+1)*CHUNK)})}
 const steel=hex('#8b929c'),steelT=hex('#e3e8ee');
 for(const ch of W.chunks){const sA=ch.sA,sB=Math.min(TL-.01,ch.sB);
  const bal=ribbon(sA,sB,1,[[-2.3*TS,-.5],[-1.6*TS,.02],[1.6*TS,.02],[2.3*TS,-.5]],(s,k,r)=>{const g=bmix(bioAt(s),B=>B.grav),j=.86+hash2(r,k)*.16;return[g[0]*j,g[1]*j,g[2]*j]});
  const bm=new THREE.Mesh(bal,MAT.vc);bm.receiveShadow=true;ch.g.add(bm);
  for(const c of[-.72*TS,.72*TS]){const rg=ribbon(sA,sB,1,[[c-.1,.22],[c-.1,RAILY],[c+.1,RAILY],[c+.1,.22]],(s,k)=>k===1?steelT:steel);const rm=new THREE.Mesh(rg,MAT.vc);rm.castShadow=true;rm.receiveShadow=true;ch.g.add(rm)}
  const n=Math.floor((sB-sA)/(1.1*TS));const im=new THREE.InstancedMesh(DECO.sleeper,MAT.white,n);
  for(let k=0;k<n;k++){const s=sA+k*1.1*TS+.3,p=tpos(s,{});_m4.compose(_v.set(p.x,p.y+.11*TS,p.z),_q.setFromAxisAngle(_v2.set(0,1,0),Math.atan2(p.tx,p.tz)+R(-.04,.04)),_s.set(1,1,1));
   im.setMatrixAt(k,_m4);_c.set(BIOMES[bmain(bioAt(s))].sleeper).multiplyScalar(R(.8,1.08));im.setColorAt(k,_c)}
  im.receiveShadow=true;im.frustumCulled=false;ch.g.add(im)}}

/* ---------- pontes sobre os desfiladeiros ---------- */
function buildBridges(root){const hot=W.world.liquid==='lava',snowy=bmain(bioAt(0))==='snow'||W.world.liquid==='ice';
 const wd=hot?['#3e3438','#4a4044','#2c2628']:snowy?['#5e4634','#6e5440','#4a382a']:['#8a5a34','#9a6a40','#6e4628'];
 for(const f of W.feat){if(f.k!=='gorge')continue;const parts=[],step=3,mt=new THREE.Matrix4(),rq=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0);
  for(let s=f.s0-14;s<=f.s1+14;s+=step){const p=tpos(s,{}),top=p.y-.42;let gr=1e9;for(const l of[-2.4,0,2.4])gr=Math.min(gr,heightAt(p.x-p.tz*l,p.z+p.tx*l));
   const H=top-Math.min(gr,WATERY-.6)+.4;if(top-gr<.9)continue;const L=[];
   if(hot){L.push(P(BOX(4.2,H,2.2),wd[0],0,-H/2,0),P(BOX(4.8,.6,2.6),wd[1],0,-.3,0),P(BOX(4.6,.5,2.4),'#ff7a2a',0,-H+.6,0));
    for(const x of[-2.5,2.5])L.push(P(BOX(.4,1.1,.4),wd[1],x,.5,0),P(BOX(.25,.25,step),wd[2],x,.95,step/2));
    L.push(P(BOX(5.2,.5,step),wd[2],0,-.25,step/2))}
   else{for(const x of[-1.3,1.3])L.push(P(BOX(.42,H,.42),wd[0],x,-H/2,0));for(const x of[-2.6,2.6])L.push(P(BOX(.38,H,.38),wd[2],x*(1+.04*H/2.6)*.5+x*.5,-H/2,0,0,0,-Math.sign(x)*.04));
    L.push(P(BOX(6.2,.42,.7),wd[1],0,-.22,0));if(snowy)L.push(P(BOX(6.2,.12,.72),'#f4f9fc',0,.02,0));
    for(let y=2.6;y<H-.6;y+=2.6){const w=5.6+y*.08;L.push(P(BOX(w,.24,.3),wd[1],0,-y,0));
     const dy=2.6,a=Math.atan2(dy,2.6);for(const sx of[-1,1])L.push(P(BOX(.16,Math.hypot(dy,2.6),.16),wd[2],sx*1.3,-y+dy/2,.22,0,0,sx*a),P(BOX(.16,Math.hypot(dy,2.6),.16),wd[2],sx*1.3,-y+dy/2,-.22,0,0,-sx*a))}
    for(const x of[-1.5,1.5])L.push(P(BOX(.36,.46,step+.2),wd[0],x,-.42,step/2));
    for(const x of[-2.45,2.45])L.push(P(BOX(.16,1.3,.16),wd[1],x,.45,0),P(BOX(.12,.12,step),wd[1],x,1.05,step/2),P(BOX(.1,.1,step),wd[1],x,.6,step/2));
    L.push(P(BOX(5.3,.12,step),wd[1],0,-.1,step/2))}
   rq.setFromAxisAngle(up,Math.atan2(p.tx,p.tz));mt.compose(new THREE.Vector3(p.x,top,p.z),rq,new THREE.Vector3(1,1,1));for(const g of L){g.applyMatrix4(mt);parts.push(g)}}
  if(parts.length){const m=mesh(M(parts),MAT.vc,true,true);root.add(m)}}}

/* ---------- cenário ---------- */
const DECO={};
function sh(g,lo=.66,hi=1.1){g.computeBoundingBox();const bb=g.boundingBox,y0=bb.min.y,y1=bb.max.y,p=g.attributes.position,c=g.attributes.color;
 for(let i=0;i<p.count;i++){const k=lerp(lo,hi,clamp((p.getY(i)-y0)/((y1-y0)||1),0,1));c.setXYZ(i,c.getX(i)*k,c.getY(i)*k,c.getZ(i)*k)}return g}
const PS=(...a)=>sh(P(...a));
function oakGeo(cols){return M([P(CYL(.2,.32,1.6,6),'#6b4a2e',0,.8,0),P(CYL(.08,.12,.9,4),'#6b4a2e',.35,1.5,.1,0,0,-.7),P(CYL(.08,.12,.8,4),'#6b4a2e',-.3,1.55,-.1,0,0,.8),
 PS(ICO(1.15,1),cols[0],0,2.45,0),PS(ICO(.85,0),cols[1],.75,2.3,.3),PS(ICO(.8,0),cols[2],-.7,2.2,-.25),PS(ICO(.75,0),cols[3],.1,3.05,.15),PS(ICO(.6,0),cols[4],-.2,2.6,.75)])}
function bladeGeo(cols,n,h0,h1){const pp=[];for(let k=0;k<n;k++){const a=rnd(0,TAU),r=rnd(0,.22),h=rnd(h0,h1);pp.push(P(CONE(rnd(.05,.08),h,3),cols[k%cols.length],Math.cos(a)*r,h/2,Math.sin(a)*r,rnd(-.25,.25),rnd(0,TAU),rnd(-.25,.25)))}return M(pp)}
function flowerGeo(cols){const pp=[];for(let k=0;k<7;k++){const a=rnd(0,TAU),r=rnd(.05,.45),h=rnd(.25,.45),x=Math.cos(a)*r,z=Math.sin(a)*r;
 pp.push(P(CYL(.02,.025,h,3),'#3f8a3a',x,h/2,z),P(ICO(.08,0),cols[k%cols.length],x,h+.03,z,0,0,0,1.2,.7,1.2),P(ICO(.035,0),'#ffd23f',x,h+.07,z))}
 pp.push(P(CONE(.08,.3,3),'#4f9a38',.1,.15,.1),P(CONE(.08,.26,3),'#5aa53f',-.15,.13,-.05));return M(pp)}
function decoGeos(){if(DECO.pine)return;srand(4242);
 DECO.sleeper=BOX(2.5*TS,.18*TS,.42*TS);{const g=new THREE.PlaneGeometry(2.4,2.4);g.rotateX(-Math.PI/2);DECO.aoblob=g;g.userData.keep=1}
 DECO.pine=M([P(CYL(.16,.26,1.3,5),'#5e4128',0,.65,0),PS(CONE(1.35,1.7,7),'#2a7a44',0,1.75,0),PS(CONE(1.08,1.5,7),'#33894d',0,2.55,0),PS(CONE(.78,1.3,7),'#3d9a58',0,3.3,0),PS(CONE(.45,1,7),'#4aab63',0,3.95,0)]);
 DECO.pine2=M([P(CYL(.14,.22,1.6,5),'#5a3e26',0,.8,0),PS(CONE(1.05,1.6,7),'#23663c',0,1.9,0),PS(CONE(.88,1.5,7),'#2a7344',0,2.7,0),PS(CONE(.7,1.4,7),'#30804b',0,3.45,0),PS(CONE(.5,1.2,7),'#378c52',0,4.15,0),PS(CONE(.3,.9,7),'#3f9a5b',0,4.75,0)]);
 DECO.oak=oakGeo(['#4f9e3c','#5cae45','#468f36','#62b84a','#55a640']);
 DECO.autumn=oakGeo(['#e8862e','#d9632a','#f0a53a','#e8b33e','#c94a22']);
 DECO.birch=M([P(CYL(.11,.15,2.6,6),'#eeeae0',0,1.3,0),P(CYL(.125,.125,.07,6),'#2b2b2b',0,.75,0),P(CYL(.12,.12,.05,6),'#2b2b2b',0,1.45,0),P(CYL(.115,.115,.07,6),'#2b2b2b',0,2.1,0),
  PS(ICO(.72,0),'#a6cf4f',0,2.9,0),PS(ICO(.55,0),'#b8da5c',.45,2.6,.2),PS(ICO(.5,0),'#94c244',-.4,2.55,-.15),PS(ICO(.45,0),'#bfe065',0,3.42,.1)]);
 DECO.tree=DECO.oak;
 DECO.bush=M([PS(ICO(.62,0),'#4a9a3c',0,.42,0,0,0,0,1.15,.8,1),PS(ICO(.45,0),'#5eb04a',.48,.36,.2,0,0,0,1,.85,1),PS(ICO(.4,0),'#3f8a34',-.42,.32,-.15)]);
 DECO.berry=M([PS(ICO(.6,0),'#3f8f3a',0,.42,0,0,0,0,1.15,.8,1),PS(ICO(.42,0),'#4f9e3c',.44,.34,.2),...[0,1,2,3,4,5].map(k=>P(ICO(.07,0),'#e2343a',Math.cos(k)*.55,.45+(k%3)*.12,Math.sin(k)*.45))]);
 DECO.fern=M([...[0,1,2,3,4,5,6].map(k=>{const a=k/7*TAU;return P(CONE(.13,.95,3),k%2?'#3f8f3a':'#4fa043',Math.cos(a)*.3,.32,Math.sin(a)*.3,Math.sin(a)*1.05,0,-Math.cos(a)*1.05,1,1,.35)})]);
 DECO.mush=M([P(CYL(.06,.08,.32,6),'#f1ead8',0,.16,0),PS(new THREE.SphereGeometry(.24,8,4,0,TAU,0,Math.PI/2),'#d8402f',0,.3,0,0,0,0,1,.7,1),P(BOX(.05,.03,.05),'#ffffff',.1,.44,.05),P(BOX(.05,.03,.05),'#ffffff',-.08,.42,.1),P(BOX(.05,.03,.05),'#ffffff',0,.46,-.1),
  P(CYL(.04,.05,.2,6),'#f1ead8',.3,.1,.15),PS(new THREE.SphereGeometry(.15,8,4,0,TAU,0,Math.PI/2),'#e8622f',.3,.19,.15,0,0,0,1,.7,1)]);
 DECO.stump=M([PS(CYL(.32,.4,.5,7),'#6b4a2e',0,.25,0),P(CYL(.3,.3,.04,7),'#d9b98a',0,.51,0),P(CYL(.05,.08,.35,4),'#6b4a2e',.38,.1,0,0,0,-1.2),P(CYL(.05,.08,.3,4),'#6b4a2e',-.3,.1,.2,0,0,1.1)]);
 DECO.log=M([P(CYL(.26,.26,2.6,7),'#6b4a2e',0,.26,0,0,0,Math.PI/2),P(CYL(.24,.24,.03,7),'#d9b98a',1.31,.26,0,0,0,Math.PI/2),P(CYL(.24,.24,.03,7),'#d9b98a',-1.31,.26,0,0,0,Math.PI/2),PS(BOX(1.3,.09,.34),'#5aa040',.2,.5,0),P(ICO(.12,0),'#d8402f',-.6,.55,.12)]);
 DECO.rock=M([PS(DOD(.8),'#9e9a92',0,.35,0,.3,.5,0,1.2,.7,1),PS(DOD(.45),'#b4afa5',.7,.2,.3)]);
 DECO.mrock=M([PS(DOD(.9),'#5a5276',0,.4,0,.2,.4,0,1.2,.75,1),PS(DOD(.5),'#675e8a',.7,.25,.3)]);
 DECO.mossrock=M([PS(DOD(.95),'#8d897f',0,.42,0,.3,.5,0,1.25,.75,1.05),P(DOD(.8),'#5fa346',0,.72,0,.3,.5,0,1.1,.28,.95),PS(DOD(.4),'#a19c92',.8,.2,.35)]);
 DECO.flower=M([P(CYL(.03,.03,.35,3),'#3f8a3a',0,.17,0),P(ICO(.11,0),'#ffffff',0,.38,0)]);
 DECO.flowers1=flowerGeo(['#ffffff','#fff3a0','#ffffff']);DECO.flowers2=flowerGeo(['#ff8fb3','#c79bff','#ff6f9a']);DECO.flowers3=flowerGeo(['#ff9a5c','#ffe066','#ff5a5a']);
 DECO.grass=M([P(CONE(.12,.55,3),'#5aa53f',0,.27,0),P(CONE(.1,.45,3),'#6fbf4c',.12,.22,.05,0,0,-.3),P(CONE(.1,.45,3),'#4f9a38',-.1,.22,-.05,0,0,.3)]);
 DECO.tgrass=bladeGeo(['#5aa53f','#6fbf4c','#4f9a38','#7cc957'],8,.45,1.0);
 DECO.dgrass=bladeGeo(['#c9ad5e','#b59a52','#d9c070','#a88a48'],7,.35,.8);
 DECO.reeds=M([...[0,1,2,3,4,5].map(k=>{const a=k*1.7,r=.1+(k%3)*.12,h=1.1+(k%4)*.25;return[P(CYL(.025,.03,h,3),'#5a8a3a',Math.cos(a)*r,h/2,Math.sin(a)*r),P(CYL(.06,.06,.28,5),'#6b4a2e',Math.cos(a)*r,h-.05,Math.sin(a)*r)]}).flat(),P(CONE(.1,.7,3),'#6f9f45',.2,.35,-.1,0,0,.3),P(CONE(.1,.6,3),'#6f9f45',-.2,.3,.1,0,0,-.3)]);
 DECO.lily=M([P(CYL(.42,.42,.03,9),'#4f9a3c',0,0,0),P(CYL(.3,.3,.03,8),'#5aa846',.6,0,.3),P(ICO(.1,0),'#ffb3d0',0,.08,0),P(ICO(.05,0),'#ffe066',0,.13,0)]);
 DECO.cactus=M([PS(CYL(.28,.32,2.4,6),'#4f9a4a',0,1.2,0),P(CYL(.18,.2,.9,6),'#4f9a4a',.5,1.35,0),P(CYL(.18,.18,.7,6),'#4f9a4a',.5,1.95,0),P(CYL(.17,.17,.6,6),'#5aa853',-.48,1.1,0),P(CYL(.17,.17,.7,6),'#5aa853',-.48,1.6,0),P(ICO(.3,0),'#ff6f91',0,2.45,0)]);
 DECO.barrel=M([PS(ICO(.45,1),'#4f9a4a',0,.38,0,0,0,0,1,1.15,1),P(ICO(.12,0),'#ffcf4a',0,.88,0),PS(ICO(.3,1),'#5aa853',.55,.25,.2,0,0,0,1,1.1,1),P(ICO(.08,0),'#ff6f91',.55,.6,.2)]);
 DECO.spire=M([PS(CYL(.9,1.3,2.4,6),'#c3603c',0,1.2,0),PS(CYL(.7,.9,2,6),'#d97b4b',.1,3.3,0),PS(CYL(.5,.7,1.6,6),'#eba96d',0,5,.05),P(CYL(.8,.5,.4,6),'#b9503a',0,6,.05)]);
 DECO.boulder=M([PS(DOD(1.3),'#c77a4c',0,.7,0,.2,0,.3,1.1,.8,1),PS(DOD(.7),'#d98d5a',1.1,.35,.4)]);
 DECO.dead=M([P(CYL(.12,.22,2,4),'#8a6a4f',0,1,0,0,0,.08),P(CYL(.06,.1,1.1,4),'#8a6a4f',.35,1.6,0,0,0,-.8),P(CYL(.05,.08,.9,4),'#8a6a4f',-.3,1.8,0,0,0,.9)]);
 DECO.shrub=M([PS(ICO(.45,0),'#b59a52',0,.3,0,0,0,0,1,.6,1),PS(ICO(.35,0),'#c9ad5e',.35,.25,.1,0,0,0,1,.6,1)]);
 DECO.crock=M([PS(DOD(.8),'#d9946a',0,.35,0,.3,.5,0,1.2,.7,1),PS(DOD(.45),'#e8a87c',.7,.2,.3)]);
 DECO.stalag=M([PS(CONE(.6,2.6,5),'#6e6590',0,1.3,0),PS(CONE(.35,1.5,5),'#7b71a0',.6,.75,.3)]);
 DECO.crystal=M([P(CYL(0,.28,1.8,5),'#7ff0ff',0,.9,0,0,0,.1),P(CYL(0,.2,1.2,5),'#b38cff',.35,.6,.1,0,0,-.4),P(CYL(0,.22,1.4,5),'#7ff0ff',-.3,.7,-.15,.3,0,.35),P(DOD(.45),'#463f62',0,.12,0,0,0,0,1.2,.4,1.2)]);
 DECO.frame=M([P(BOX(.32,4.2,.32),'#7a5232',0,2.1,2.75),P(BOX(.32,4.2,.32),'#7a5232',0,2.1,-2.75),P(BOX(.4,.36,6.2),'#8a5f38',0,4.25,0),P(BOX(.25,.25,1.2),'#6b4a2e',0,3.8,2.2,.8,0,0),P(BOX(.25,.25,1.2),'#6b4a2e',0,3.8,-2.2,-.8,0,0)]);
 DECO.lantern=M([P(BOX(.28,.36,.28),'#ffd76a',0,0,0)]);
 DECO.spine=M([P(CYL(.18,.26,1.2,5),'#5a4032',0,.6,0),PS(CONE(1.25,1.6,7),'#2d6e4e',0,1.7,0),PS(CONE(1.0,1.4,7),'#347a58',0,2.5,0),PS(CONE(.7,1.2,7),'#3c8662',0,3.25,0),
  P(CONE(1.1,.5,7),'#f4f9fc',0,2.25,0),P(CONE(.85,.45,7),'#f4f9fc',0,3.0,0),P(CONE(.5,.55,7),'#ffffff',0,3.75,0)]);
 DECO.bigspine=M([P(CYL(.2,.3,1.5,5),'#5a4032',0,.75,0),PS(CONE(1.6,1.9,8),'#285f45',0,2,0),P(CONE(1.45,.55,8),'#f4f9fc',0,2.6,0),PS(CONE(1.3,1.7,8),'#2e6c4f',0,3,0),P(CONE(1.15,.5,8),'#f4f9fc',0,3.55,0),
  PS(CONE(.95,1.5,8),'#357a58',0,3.95,0),P(CONE(.8,.45,8),'#f4f9fc',0,4.45,0),PS(CONE(.55,1.2,8),'#3c8662',0,4.85,0),P(CONE(.4,.5,8),'#ffffff',0,5.3,0)]);
 DECO.srock=M([PS(DOD(.85),'#8a97a8',0,.35,0,.3,.5,0,1.2,.7,1),P(DOD(.7),'#f4f9fc',0,.62,0,.3,.5,0,1.05,.3,.9),PS(DOD(.45),'#9aa7b8',.7,.2,.3)]);
 DECO.ice=M([P(CYL(0,.3,2.0,4),'#bfeaff',0,1,0,0,0,.12),P(CYL(0,.22,1.3,4),'#9fdcff',.35,.65,.1,0,0,-.4),P(CYL(0,.2,1.1,4),'#dff6ff',-.3,.55,-.15,.3,0,.4)]);
 DECO.sbush=M([PS(ICO(.6,0),'#eef5fa',0,.3,0,0,0,0,1.2,.55,1),P(CYL(.02,.03,.6,3),'#6b5040',.15,.6,0,0,0,.3),P(CYL(.02,.03,.5,3),'#6b5040',-.15,.55,.1,0,0,-.4)]);
 DECO.sdead=M([P(CYL(.12,.22,2,4),'#6b5848',0,1,0,0,0,.08),P(CYL(.06,.1,1.1,4),'#6b5848',.35,1.6,0,0,0,-.8),P(CYL(.05,.08,.9,4),'#6b5848',-.3,1.8,0,0,0,.9),P(BOX(.5,.1,.25),'#f4f9fc',.4,2,0,0,0,-.8)]);
 DECO.snowman=M([P(ICO(.55,1),'#f4f9fc',0,.5,0),P(ICO(.4,1),'#f4f9fc',0,1.2,0),P(ICO(.28,1),'#f4f9fc',0,1.75,0),P(CONE(.06,.35,5),'#ff8a3a',0,1.75,.38,Math.PI/2,0,0),
  P(BOX(.06,.06,.04),'#2b2e35',.1,1.83,.25),P(BOX(.06,.06,.04),'#2b2e35',-.1,1.83,.25),P(CYL(.22,.22,.3,8),'#2b2e35',0,2.08,0),P(TOR(.32,.07),'#d9483b',0,1.48,0,Math.PI/2)]);
 DECO.basalt=M([PS(CYL(.35,.35,2.2,6),'#3a3436',0,1.1,0),PS(CYL(.32,.32,1.5,6),'#453e40',.6,.75,.1),PS(CYL(.3,.3,2.8,6),'#332e30',-.3,1.4,.5),PS(CYL(.33,.33,1.1,6),'#4a4244',.25,.55,-.55)]);
 DECO.obsid=M([PS(DOD(.8),'#2a2032',0,.45,0,.2,.5,0,1,1.2,.8),PS(DOD(.45),'#3a2c48',.6,.25,.3)]);
 DECO.vent=M([P(ICO(.5,0),'#ff8a2a',0,.1,0,0,0,0,1.2,.35,1.2),P(ICO(.25,0),'#ffd04a',0,.2,0)]);
 DECO.char=M([P(CYL(.14,.24,2.2,4),'#1f1a1a',0,1.1,0,0,0,.08),P(CYL(.06,.1,1.1,4),'#1f1a1a',.35,1.7,0,0,0,-.8),P(CYL(.05,.08,.9,4),'#1f1a1a',-.3,1.9,0,0,0,.9)]);
 DECO.lrock=M([PS(DOD(.85),'#4a4244',0,.35,0,.3,.5,0,1.2,.7,1),PS(DOD(.45),'#5a5052',.7,.2,.3)]);
 if(AS.ok)kDeco();treeDeco();
 for(const k in DECO)DECO[k].userData.keep=1}
const V1={cast:1,sway:1},V2={sway:2};
MAT.ao=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
 const m=new THREE.MeshBasicMaterial({color:0x000000,map:new THREE.CanvasTexture(c),transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.userData.keep=1;return m})();
const DECODEF={aoblob:{ao:1},pine:V1,pine2:V1,oak:V1,autumn:V1,birch:V1,tree:V1,bush:{sway:1},berry:{sway:1},fern:V2,mush:{},stump:{cast:1},log:{cast:1},rock:{cast:1},mossrock:{cast:1},flower:V2,flowers1:V2,flowers2:V2,flowers3:V2,
 grass:V2,tgrass:V2,dgrass:V2,reeds:V2,lily:{},cactus:{cast:1},barrel:{cast:1},spire:{cast:1},boulder:{cast:1},dead:{cast:1},shrub:{sway:1},crock:{cast:1},stalag:{cast:1},mrock:{cast:1},crystal:{glow:1,cast:1},frame:{cast:1},lantern:{glow:1},
 spine:V1,bigspine:V1,srock:{cast:1},ice:{cast:1},sbush:{},sdead:{cast:1},snowman:{cast:1},basalt:{cast:1},obsid:{cast:1},vent:{glow:1},char:{cast:1},lrock:{cast:1}};
let _fso=0;
const forestN=(x,z)=>fbm(x*.021+_fso*1.7,z*.021-_fso,3);
const TALL={pine:1,pine2:1,oak:1,autumn:1,birch:1,tree:1,spine:1,bigspine:1,cactus:1,spire:1,dead:1,sdead:1,char:1,basalt:1};
const CELL=40;
function buildDecor(){
 srand(W.world.seed+4242);_fso=W.world.seed%97;const cellMap=new Map();
 const add=(t,x,y,z,ry,sc,col)=>{t=vary(t);const ci=Math.floor(x/CELL),cj=Math.floor(z/CELL),key=ci*10000+cj;let c=cellMap.get(key);if(!c){c={x:(ci+.5)*CELL,z:(cj+.5)*CELL,lists:{}};cellMap.set(key,c)}(c.lists[t]=c.lists[t]||[]).push([x,y,z,ry,sc,col]);
  /* sombra de contato (oclusão) no pé das árvores */
  if(TALL[t])(c.lists.aoblob=c.lists.aoblob||[]).push([x,y+.1,z,rnd(0,TAU),sc*(/pin|spi|cactus|spire|dea|basalt/.test(t)?1.05:1.45),'#000'])};
 for(const ch of W.chunks){
  let stb=false;const okAt=(s,u,x,z,p,tall)=>{stb=false;for(const st of W.st)if(Math.abs(s-st+6)<17&&Math.abs(u)<17){stb=true;return false}
   nearIdx(x,z,p.i);if(_nd<(tall?9.8:6.6))return false;if(_nd<16&&featE(_nidx*TDS,'tunnel',8,0)>0)return false;{const dD=detDist(x,z,20);if(dD<(tall?8.2:5.6))return false;if(tall&&_dk&&dD<17){const cs=((x-_dk.X[_dj])*CAMH[0]+(z-_dk.Z[_dj])*CAMH[1])/(dD||1);if(cs>.2)return false}}
   if(tall){const cs=((x-TX[_nidx])*CAMH[0]+(z-TZ[_nidx])*CAMH[1])/(_nd||1);if(cs>.2&&_nd<17)return false}return true};
  /* espalhados */
  const tries=(ch.sB-ch.sA)*150/12|0;
  for(let k=0;k<tries;k++){const s=rnd(ch.sA,ch.sB),side=rnd()<.5?-1:1,u=side*rnd(5,78);const p=tpos(s,{});const x=p.x-p.tz*u,z=p.z+p.tx*u;
   const bk=bpick(bioAt(s)),B=BIOMES[bk];let r=rnd(),t=null;for(const q in B.deco){r-=B.deco[q];if(r<=0){t=q;break}}if(!t)continue;
   if(!okAt(s,u,x,z,p,TALL[t])){if(!stb&&TALL[t]&&_nd>5.6&&(bk==='prairie'||bk==='snow'))t=bk==='snow'?'sbush':'bush';else continue}
   const h=heightAt(x,z);
   if(h<WATERY+.25&&bk!=='mine'){if(W.world.noLily&&bk==='prairie')continue;if((bk==='prairie'||bk==='swamp')&&h<WATERY-.5&&rnd()<(bk==='swamp'?.7:.5))add('lily',x,WATERY+.03,z,rnd(0,TAU),rnd(.7,1.2),null);else if((bk==='prairie'||bk==='swamp')&&h>WATERY-.35&&rnd()<.6)add('reeds',x,h-.05,z,rnd(0,TAU),rnd(.8,1.2),null);continue}
   if(bk==='canyon'&&t!=='boulder'){const sl=Math.abs(heightAt(x+1,z)-heightAt(x-1,z))+Math.abs(heightAt(x,z+1)-heightAt(x,z-1));if(sl>1.6)continue}
   add(t,x,h-.05,z,rnd(0,TAU),TALL[t]?rnd(.8,1.3):rnd(.75,1.3),null)}
  /* florestas */
  for(let s=ch.sA+1;s<ch.sB;s+=2.7){const b=bioAt(s),pr=b.prairie,sn=b.snow;if(pr+sn<.3)continue;const p=tpos(s,{});
   for(let u0=9;u0<74;u0+=2.8)for(const side of[-1,1]){const u=side*(u0+rnd(-1,1)),ss=s+rnd(-1,1);const x=p.x-p.tz*u,z=p.z+p.tx*u;const fn=forestN(x,z);
    const dens=sstep(-.02,.26,fn);if(dens<=0||rnd()>dens*.95)continue;
    const snow=rnd()<sn/(pr+sn);let t;
    if(rnd()<.22){t=snow?pick(['sbush','srock','sbush']):pick(['fern','fern','bush','berry','mush','stump','log','tgrass','mossrock'])}
    else if(snow)t=rnd()<.25?'bigspine':'spine';
    else{const zone=fbm(x*.05+11,z*.05-7,2);t=zone>.12?(rnd()<.5?'pine2':'pine'):pick(['oak','oak','oak','birch','birch','autumn','pine'])}
    const tall=!!TALL[t];if(!okAt(ss,u,x,z,p,tall))continue;const h=heightAt(x,z);if(h<WATERY+.3)continue;
    const sl=Math.abs(heightAt(x+1.2,z)-heightAt(x-1.2,z))+Math.abs(heightAt(x,z+1.2)-heightAt(x,z-1.2));if(sl>2.2)continue;
    add(t,x,h-.08,z,rnd(0,TAU),tall?rnd(.85,1.35)*(1+dens*.15):rnd(.8,1.25),null)}}
  /* capim e flores perto do trilho */
  for(let s=ch.sA;s<ch.sB;s+=1.15){const b=bioAt(s),pr=b.prairie,ca=b.canyon;if(pr<.3&&ca<.3)continue;const p=tpos(s,{});
   for(let k=0;k<5;k++){const side=rnd()<.5?-1:1,u=side*rnd(3.6,34);const x=p.x-p.tz*u,z=p.z+p.tx*u;const dn=fbm(x*.08-3,z*.08+5,2);if(dn<-.15||rnd()>.8)continue;
    nearIdx(x,z,p.i);if(_nd<4.4||detDist(x,z,6)<4.4)continue;let near=false;for(const st of W.st)if(Math.abs(s-st+6)<12&&Math.abs(u)<7)near=true;if(near)continue;
    const h=heightAt(x,z);if(h<WATERY+.2)continue;const t=pr>ca?(dn>.28&&rnd()<.35?pick(['flowers1','flowers2','flowers3']):'tgrass'):'dgrass';add(t,x,h-.04,z,rnd(0,TAU),rnd(.75,1.25),null)}}
  for(let s=Math.ceil(ch.sA/11)*11;s<ch.sB;s+=11){if(bioAt(s).mine<.6)continue;let nearSt=W.det.some(d=>d&&s>d.A-6&&s<d.B+6);for(const st of W.st)if(Math.abs(s-st+6)<14)nearSt=true;if(nearSt)continue;const p=tpos(s,{});
   const ry=Math.atan2(-p.tz,p.tx);add('frame',p.x,p.y-.3,p.z,ry,1,null);add('lantern',p.x+(-p.tz)*2.2,p.y+3.3,p.z+p.tx*2.2,ry,1,null);const hs=halo(2.6);hs.position.set(p.x+(-p.tz)*2.2,p.y+3.3,p.z+p.tx*2.2);W.root.add(hs)}
  }
  /* cenário próprio de cada desvio */
 for(const d of W.det){if(!d||!d.th)continue;const T=d.th,q={};
  for(let s2=d.A+8;s2<d.B-8;s2+=1.1){const p=dpos(d,s2,q),uu=(s2-d.A)/d.L,fade=sstep(.05,.2,uu)*(1-sstep(.8,.95,uu));
   for(let k=0;k<4;k++){const side=rnd()<.5?-1:1,u=side*rnd(4.5,44);const x=p.x-p.tz*u,z=p.z+p.tx*u;if(rnd()>fade*(1-Math.abs(u)/60))continue;
    let r=rnd(),t=null;for(const kk in T.deco){r-=T.deco[kk];if(r<=0){t=kk;break}}if(!t)continue;const tall=!!TALL[t];
    const dD=detDist(x,z,20);if(dD<(tall?6.5:4))continue;if(tall&&dD<17){const cs=((x-d.X[_dj])*CAMH[0]+(z-d.Z[_dj])*CAMH[1])/(dD||1);if(cs>.2)continue}
    nearIdx(x,z,-1);if(_nd<12)continue;const h=heightAt(x,z);if(h<WATERY+.25)continue;
    add(t,x,h-.06,z,rnd(0,TAU),tall?rnd(.9,1.45):rnd(.8,1.35),null)}}}
 W.cells=[];for(const c of cellMap.values()){const g=new THREE.Group();W.root.add(g);W.cells.push({g,x:c.x,z:c.z});const lists=c.lists;
  for(const t in lists){const L=lists[t],d=DECODEF[t]||{};const mat=d.ao?MAT.ao:d.glow?MAT.glow:d.tree?MAT.tree:d.sway===2?MAT.grass:d.sway?MAT.veg:MAT.vci;const im=new THREE.InstancedMesh(DECO[t],mat,L.length);
   L.forEach((e,k)=>{_m4.compose(_v.set(e[0],e[1],e[2]),_q.setFromAxisAngle(_v2.set(0,1,0),e[3]),_s.set(e[4],e[4],e[4]));im.setMatrixAt(k,_m4);
    if(e[5])_c.set(e[5]);else _c.setRGB(1,1,1).multiplyScalar(d.glow?1:rnd(.84,1.12));im.setColorAt(k,_c)});
   if(d.sway&&d.cast)im.customDepthMaterial=DEPTH.veg;
   im.castShadow=!!d.cast&&POST.q>0;im.userData.cast=!!d.cast;im.receiveShadow=!d.glow;im.frustumCulled=false;g.add(im)}}}

/* ---------- estações ---------- */
function textTex(txt,w=512,h=128,bg='#7a4a2a',fg='#fff3d6'){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 x.fillStyle='#4a2a16';x.fillRect(0,0,w,h);x.fillStyle=bg;x.fillRect(8,8,w-16,h-16);
 x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<5;i++)x.fillRect(8,8+i*(h-16)/5,w-16,2);
 let fs=Math.round(h*.46);x.font=`${fs}px "Lilita One", "Arial Black", sans-serif`;while(x.measureText(txt).width>w-40&&fs>20){fs-=2;x.font=`${fs}px "Lilita One", "Arial Black", sans-serif`}
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(0,0,0,.35)';x.fillText(txt,w/2+3,h/2+5);x.fillStyle=fg;x.fillText(txt,w/2,h/2+2);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const H2B=Math.PI/2;
function gearAt(p,x,y,z,r,col){p.push(P(CYL(r,r,.05,16),col,x,y,z,H2B,0,0),P(CYL(r*.4,r*.4,.08,10),'#2b2e35',x,y,z,H2B,0,0));for(let k=0;k<10;k++){const a=k/10*TAU;p.push(P(BOX(.08,.07,.05),col,x+Math.cos(a)*(r+.03),y+Math.sin(a)*(r+.03),z,0,0,a))}}
function stationSide(s){const p=tpos(s,{});const nx=-p.tz,nz=p.tx;return(nx*CAMH[0]+nz*CAMH[1])>0?-1:1}
function buildStations(root){
 const wd=W.world,snowy=wd.liquid==='ice',hot=wd.liquid==='lava';
 W.st.forEach((s,i)=>{const p=tpos(s-6*TS,{});const g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=Math.atan2(-p.tz,p.tx);g.scale.setScalar(TS);root.add(g);
  const sd=stationSide(s-6*TS),Z=v=>v*sd;const fin=i===W.st.length-1,start=i===0;
  const tun=(start&&wd.stK!=='town')||(fin&&wd.finK==='tunnel'),isTown=(fin&&wd.finK!=='tunnel')||(start&&wd.stK==='town'),TX0=start?1:-1;
  /* cada estação tem um estilo: galpão de madeira, prédio de tijolos, gare de ferro e vidro ou guarita com caixa d'água */
  const ST=['shed','brick','iron','booth'],sty=start?'shed':fin?(isTown?'brick':'iron'):ST[(i*7+W.wi*3+1)%4];
  const stone=sty==='brick'||sty==='iron',plat=hot?'#5a5052':stone?'#a8a296':'#8a6a4f';
  const parts=[P(BOX(17,.9,3.6),plat,0,.45,Z(3.75)),P(BOX(17,.08,.25),'#ffd23f',0,.92,Z(2.1)),P(BOX(17.2,.2,3.8),stone?'#7a746a':'#6b4a2e',0,.06,Z(3.75))];
  if(!stone)for(let k=0;k<24;k++)parts.push(P(BOX(.03,.02,3.3),'#5a3a22',-8.2+k*.71,.91,Z(3.9)));
  else for(let k=0;k<12;k++)parts.push(P(BOX(.03,.02,3.3),'#8a8478',-8.2+k*1.42,.91,Z(3.9)));
  const post=hot?'#3e3230':'#7a5232',roofCol=['#d24b3c','#2f7fb8','#e0962f','#5a9f4a','#7b5cc4','#d24b3c'][i%6],win=[];
  let signY=3.25,signZ=5.25;
  const bench=x=>parts.push(P(BOX(1.4,.08,.42),'#8a5a34',x,1.35,Z(4.9)),P(BOX(1.4,.36,.06),'#8a5a34',x,1.62,Z(5.12)),P(BOX(.06,.45,.4),'#2b2e35',x-.6,1.12,Z(4.9)),P(BOX(.06,.45,.4),'#2b2e35',x+.6,1.12,Z(4.9)));
  const lampPost=x=>parts.push(P(CYL(.06,.09,2.6,8),'#2b2e35',x,2.2,Z(2.6)),P(CYL(.14,.14,.12,8),'#2b2e35',x,.96,Z(2.6)),P(BOX(.5,.05,.05),'#2b2e35',x,3.45,Z(2.6)));
  const barrels=(x,z)=>parts.push(P(CYL(.38,.38,.9,10),'#9a5a32',x,1.35,Z(z)),P(TOR(.38,.03,4,14),'#3a3f48',x,1.6,Z(z),H2B),P(CYL(.4,.4,.08,10),'#4a4f58',x,1.82,Z(z)),P(CYL(.38,.38,.9,10),'#8a4a2a',x+.8,1.35,Z(z-.3)));
  const crates=(x,n)=>{for(let k=0;k<n;k++){const xx=x+k*1.2;parts.push(P(BOX(.8,.7,.8),'#b07a45',xx,1.25,Z(4.6)),P(BOX(.82,.06,.82),'#7a5232',xx,1.62,Z(4.6)),P(BOX(.84,.06,.06),'#7a5232',xx,1.25,Z(4.6)-Z(.4)));if(k%2===0)parts.push(P(BOX(.6,.5,.6),'#c08a55',xx+.1,1.95,Z(4.6),0,.3,0))}};
  const sack=(x,z)=>parts.push(P(SPH(.3,8,6),'#c9b48a',x,1.12,Z(z),0,0,0,1,.75,1),P(SPH(.26,8,6),'#b8a27a',x+.45,1.1,Z(z+.2),0,0,0,1,.7,1));
  if(sty==='shed'){
   for(const x of[-7,-2.3,2.3,7])parts.push(P(BOX(.28,3.2,.28),post,x,2.5,Z(5.1)),P(BOX(.24,3.2,.24),post,x,2.5,Z(2.6)),P(BOX(.9,.12,.12),post,x,3.7,Z(2.85),0,0,0),P(BOX(.12,.12,.9),post,x,3.7,Z(4.85),Z(.6)));
   parts.push(P(BOX(17.6,.22,3.6),roofCol,0,4.15,Z(3.85),Z(.12),0,0),P(BOX(17.8,.12,.3),'#fff1d6',0,3.98,Z(2.05)));
   for(let k=0;k<22;k++)parts.push(P(BOX(.05,.06,3.62),'#3a2a20',-8.4+k*.8,4.27,Z(3.85),Z(.12),0,0));
   if(snowy)parts.push(P(BOX(17.4,.16,3.3),'#f4f9fc',0,4.32,Z(3.85),Z(.12),0,0));
   crates(-6.5,4);barrels(5.6,4.7);bench(1.2)}
  else if(sty==='brick'){const bc=hot?'#4a3a38':pick(['#a4563c','#9a4a34','#b0644a']),zf=6.2,D=3.4,Hh=3.8,Lw=11;
   parts.push(P(BOX(Lw,Hh,D),bc,0,.9+Hh/2,Z(zf+D/2)),P(BOX(Lw+.2,.25,D+.2),'#d8cfbf',0,.95,Z(zf+D/2)),P(BOX(Lw+.25,.22,D+.25),'#d8cfbf',0,.9+Hh,Z(zf+D/2)));
   for(let y=1.3;y<.9+Hh;y+=.32)parts.push(P(BOX(Lw+.01,.03,.02),'#d8b8a0',0,y,Z(zf-.005)));
   for(const x of[-4,-2,2,4]){parts.push(P(BOX(.95,1.5,.08),'#d8cfbf',x,2.55,Z(zf-.03)),P(CYL(.48,.48,.08,12,1),'#d8cfbf',x,3.3,Z(zf-.03),H2B,0,0));win.push(P(BOX(.75,1.3,.06),'#fff',x,2.5,Z(zf-.07)),P(CYL(.38,.38,.06,12),'#fff',x,3.2,Z(zf-.07),H2B,0,0))}
   parts.push(P(BOX(1.3,2.3,.1),'#5a3a22',0,2.05,Z(zf-.04)),P(BOX(1.5,.2,.14),'#d8cfbf',0,3.25,Z(zf-.06)),P(CYL(.06,.06,.08,6),'#f0b93a',.4,2.0,Z(zf-.1),H2B,0,0));
   /* telhado de duas águas, frontão com relógio e chaminé */
   const ry=.9+Hh,rc=hot?'#2a2228':snowy?'#e8f0f6':roofCol;
   parts.push(P(BOX(Lw+.8,.18,D*.62),rc,0,ry+.62,Z(zf+D*.27),Z(.62),0,0),P(BOX(Lw+.8,.18,D*.62),rc,0,ry+.62,Z(zf+D*.73),Z(-.62),0,0),P(BOX(Lw+.6,.2,.2),'#5a3a22',0,ry+1.22,Z(zf+D/2)));
   parts.push(P(BOX(2.6,1.5,.3),bc,0,ry+.55,Z(zf-.1)),P(CONE(1.6,.9,4),rc,0,ry+1.55,Z(zf-.1),0,Math.PI/4,0,1,1,.25),P(CYL(.55,.55,.1,18),'#f6efe2',0,ry+.6,Z(zf-.28),H2B,0,0),P(TOR(.55,.06,4,18),'#f0b93a',0,ry+.6,Z(zf-.3)),P(BOX(.05,.4,.04),'#2b2e35',0,ry+.75,Z(zf-.36)),P(BOX(.3,.05,.04),'#2b2e35',.12,ry+.6,Z(zf-.36)));
   parts.push(P(BOX(.7,1.6,.7),bc,3.6,ry+1.2,Z(zf+D*.7)),P(BOX(.85,.15,.85),'#d8cfbf',3.6,ry+2.0,Z(zf+D*.7)));
   /* marquise sobre a plataforma */
   parts.push(P(BOX(Lw,.14,3.2),rc,0,3.85,Z(4.4),Z(.1),0,0));for(const x of[-5,-1.7,1.7,5])parts.push(P(CYL(.07,.07,2.9,8),'#2b2e35',x,2.4,Z(2.95)),P(BOX(.06,.06,1.2),'#2b2e35',x,3.55,Z(3.5),Z(-.5)));
   signY=3.5;signZ=6.05;bench(-6.6);bench(6.4);sack(-3,5.3);lampPost(-8.2);lampPost(8.2)}
  else if(sty==='iron'){const ir=hot?'#2a2428':'#3b4c5a',gl='#9fc6d8';
   /* gare de ferro e vidro com arcos treliçados */
   for(const x of[-7.5,-3.75,0,3.75,7.5]){parts.push(P(CYL(.09,.12,3.4,8),ir,x,2.6,Z(2.5)),P(CYL(.09,.12,3.4,8),ir,x,2.6,Z(5.3)),P(CYL(.2,.2,.3,8),'#f0b93a',x,1.05,Z(2.5)),P(CYL(.2,.2,.3,8),'#f0b93a',x,1.05,Z(5.3)));
    for(let k=0;k<=8;k++){const a=k/8*Math.PI,zz=3.9-Math.cos(a)*1.4,yy=4.3+Math.sin(a)*1.1;parts.push(P(BOX(.08,.08,.6),ir,x,yy,Z(zz),Z(-Math.cos(a)*.9+0),0,0))}
    gearAt(parts,x,3.9,Z(2.48),.26,'#f0b93a')}
   for(let k=0;k<8;k++){const a=(k+.5)/8*Math.PI,zz=3.9-Math.cos(a)*1.4,yy=4.3+Math.sin(a)*1.1;parts.push(P(BOX(15.2,.05,.62),k%2?gl:'#b8d8e6',0,yy+.04,Z(zz),Z(-Math.cos(a)*.9),0,0))}
   parts.push(P(BOX(15.4,.14,.14),ir,0,4.3,Z(2.5)),P(BOX(15.4,.14,.14),ir,0,4.3,Z(5.3)));
   /* tanque de pressão com manômetro e tubos de cobre */
   parts.push(P(CYL(.9,.9,2.6,16),'#6a7480',-10.2,1.9,Z(5),0,0,H2B),P(SPH(.9,16,10),'#6a7480',-11.5,1.9,Z(5)),P(SPH(.9,16,10),'#6a7480',-8.9,1.9,Z(5)),P(CYL(.25,.25,.1,14),'#f6efe2',-10.2,2.4,Z(5)-Z(.88),H2B,0,0),P(TOR(.25,.04,4,14),'#f0b93a',-10.2,2.4,Z(5)-Z(.9)));
   for(const x of[-11,-9.4])parts.push(P(BOX(.3,1.1,1.4),'#2b2e35',x,1.0,Z(5)));parts.push(P(CYL(.07,.07,3.2,8),'#b8643a',-8.3,2.4,Z(5.6),0,0,H2B),P(CYL(.07,.07,1.8,8),'#b8643a',-6.7,1.6,Z(5.6)));
   signY=3.6;signZ=5.32;bench(-2);bench(2);crates(4.5,2);lampPost(-8.2);lampPost(8.2)}
  else{/* guarita de bilhetes, semáforo e caixa d'água grande */
   const wd2=hot?'#4a3a34':pick(['#c9a46a','#8aa0a8','#b88a5a']);
   parts.push(P(BOX(2.6,2.4,2.4),wd2,-3.5,2.1,Z(4.6)),P(BOX(3.1,.16,2.9),roofCol,-3.5,3.45,Z(4.6)),P(CONE(2.1,.9,4),roofCol,-3.5,3.95,Z(4.6),0,Math.PI/4,0,1,1,.85),P(BOX(1.2,.7,.1),'#5a3a22',-3.5,2.3,Z(3.38)),P(BOX(1.3,.08,.3),'#5a3a22',-3.5,1.9,Z(3.3)));
   for(let k=0;k<8;k++)parts.push(P(BOX(.04,2.3,.02),'#7a5232',-4.7+k*.34,2.1,Z(3.39)));
   win.push(P(BOX(1.05,.55,.06),'#fff',-3.5,2.32,Z(3.36)));
   /* semáforo ferroviário */
   parts.push(P(CYL(.07,.09,4.6,8),'#2b2e35',5.5,3.2,Z(2.4)),P(BOX(1.2,.18,.06),'#c43c32',6.05,5.0,Z(2.4),0,0,.5),P(BOX(.25,.18,.07),'#f6efe2',6.4,5.17,Z(2.4),0,0,.5),P(CYL(.12,.12,.08,10),'#2b2e35',5.5,4.95,Z(2.32),H2B,0,0));
   for(let y=1.2;y<4.6;y+=.35)parts.push(P(BOX(.3,.03,.03),'#2b2e35',5.5,y,Z(2.5)));
   bench(0);bench(2.2);sack(-6.5,4.8);barrels(-1.5,5.2);lampPost(-8.2);lampPost(8.2);signY=4.2;signZ=5.85}
  if(!fin){parts.push(P(BOX(.25,4.6,.25),'#6b4a2e',-10,2.3,Z(5.2)),P(BOX(.25,4.6,.25),'#6b4a2e',-11.4,2.3,Z(5.2)),P(BOX(.25,4.6,.25),'#6b4a2e',-10,2.3,Z(6.6)),P(BOX(.25,4.6,.25),'#6b4a2e',-11.4,2.3,Z(6.6)),
   P(CYL(1.1,1.1,1.6,10),'#8a5a34',-10.7,5.3,Z(5.9)),P(CONE(1.25,.8,10),snowy?'#f4f9fc':'#4a4f58',-10.7,6.5,Z(5.9)),P(CYL(1.13,1.13,.12,10),'#3a3f48',-10.7,4.8,Z(5.9)),P(CYL(1.13,1.13,.08,10),'#3a3f48',-10.7,5.7,Z(5.9)),
   P(BOX(.12,.12,1.6),'#3a3f48',-10.7,4.6,Z(5.9)-Z(1.4),Z(.3),0,0),P(CYL(.09,.09,1.4,6),'#3a3f48',-10.7,4.0,Z(4.4)))}
  g.add(mesh(M(parts),MAT.vc,true,true));if(win.length)g.add(new THREE.Mesh(M(win),WINM));
  const lamps=[];for(const x of[-8.2,8.2])lamps.push(P(BOX(.36,.42,.36),'#ffe08a',x,3.5,Z(2.6)));g.add(mesh(M(lamps),MAT.glow,false));for(const x of[-8.2,8.2]){const h=halo(3);h.position.set(x,3.5,Z(2.6));g.add(h)}
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.15),new THREE.MeshBasicMaterial({map:textTex(W.names[i])}));
  sign.position.set(sty==='booth'?-3.5:0,signY,Z(signZ));if(sty==='booth')sign.scale.setScalar(.6);sign.rotation.y=sd>0?Math.PI:0;g.add(sign);W.stationObjs.push({g,i});
  if(isTown){const town=[],win=[];for(let k=0;k<5;k++){const x=-12+k*6+rnd(-1,1),z=Z(10+rnd(0,6));const w=rnd(3.5,4.5);
    town.push(P(BOX(w,2.6,3.2),hot?pick(['#4a4244','#5a5052']):pick(['#f3e3c3','#e8d2b0','#f6efe2']),x,1.3,z),P(CYL(0,w*.75,1.6,4),snowy?'#f4f9fc':hot?'#2a2228':pick(['#c2453a','#2f7fb8','#5a9f4a']),x,3.4,z,0,Math.PI/4,0,1,1,.8),P(BOX(.8,1.3,.1),'#7a5232',x,.65,z-Z(1.62)));for(const wx of[-.3,.3])win.push(P(BOX(.62,.56,.08),'#ffffff',x+wx*w,1.55,z-Z(1.62)))}
   if(fin)town.push(P(BOX(.5,1,2.4),'#c2453a',13.5,.5,0),P(BOX(.6,.3,2.6),'#3a3f48',13.5,1.05,0));g.add(mesh(M(town),MAT.vc,true,true));g.add(new THREE.Mesh(M(win),WINM));
   const ban=[];for(let k=0;k<14;k++)ban.push(P(CONE(.25,.5,3),pick(['#ff5a4a','#ffd23f','#4fb6e0','#7cd05a']),-8+k*1.15,3.75,Z(2.15),Math.PI,0,0));
   if(hot)for(let k=0;k<5;k++)ban.push(P(BOX(.6,.5,.06),'#ffb84a',-12+k*6,1.6,Z(10)-Z(1.62)));g.add(mesh(M(ban),MAT.glow,false))}
  if(tun){const mt=[],rc=snowy?['#8593a6','#97a4b6','#7a879a']:hot?['#3a3436','#4a4244','#2f2a2c']:['#8d877c','#9b9488','#7f796f'];
   const X=v=>v*TX0;for(let k=0;k<8;k++){const zz=rnd(-6,6);mt.push(P(DOD(rnd(2,3.2)),pick(rc),X(-15.5+rnd(-2.5,1)-Math.max(0,-zz*sd)*.4),rnd(-.5,1),zz*(zz*sd<0?.6:1)));if(snowy)mt.push(P(DOD(rnd(1.4,2)),'#f4f9fc',X(-15.5+rnd(-2,1)),rnd(1.6,2.6),zz*.6))}
   mt.push(P(BOX(1,4.6,4.4),'#1a1520',X(-12.4),2,0),P(BOX(.5,4.8,.5),'#7a5232',X(-11.8),2.4,2.3),P(BOX(.5,4.8,.5),'#7a5232',X(-11.8),2.4,-2.3),P(BOX(.6,.6,5.4),'#8a5f38',X(-11.8),4.8,0));
   g.add(mesh(M(mt),MAT.vc,true,true))}})}


/* ---------- viaduto de arcos de pedra sobre rio/mar, com barcos e farol ---------- */
function trkP(p,l,dy=0){return[p.x-p.tz*l,p.y+dy,p.z+p.tx*l]}
function buildViaducts(root){const hot=W.world.liquid==='lava',snowy=W.world.liquid==='ice';
 const st=hot?['#4a4044','#3e3438','#2c2628']:snowy?['#9aa4b0','#8a94a2','#b8c4d0']:['#b5a58a','#a3937a','#c8b89c'];W.via=[];
 for(const f of W.feat){if(f.k!=='viaduct')continue;const parts=[],A=f.s0-30,B=f.s1+30,step=7;
  for(let s=A;s<=B;s+=step){const p=tpos(s,{}),ry=Math.atan2(-p.tz,p.tx);let gr=1e9;for(const l of[-2.6,0,2.6])gr=Math.min(gr,heightAt(...trkP(p,l).filter((v,i)=>i!==1)));
   const top=p.y-.5,base=Math.min(gr,WATERY-2.2)-.4,H=top-base;if(H<1.6)continue;const [x,,z]=trkP(p,0);
   /* pilar com quebra-mar e capitel */
   parts.push(P(BOX(2.2,H,6.4),st[0],x,base+H/2,z,0,ry,0),P(BOX(2.6,.5,6.8),st[2],x,top-1.7,z,0,ry,0),P(BOX(2.8,1.4,7.2),st[1],x,Math.max(base,WATERY-1.6)+.7,z,0,ry,0));
   for(const sd of[-1,1]){const q=trkP(p,sd*3.9);parts.push(P(CONE(1.5,2.4,4),st[1],q[0],WATERY+.6,q[2],0,ry+Math.PI/4,0,1,1,.7))}
   /* arco até o próximo pilar */
   const q2=tpos(s+step/2,{}),ry2=Math.atan2(-q2.tz,q2.tx);const [mx,,mz]=trkP(q2,0);const ar=(step-2.2)/2,ah=Math.max(.1,H-ar-1.9);
   if(s+step<=B){for(let k=0;k<=8;k++){const a=k/8*Math.PI,ox=Math.cos(a)*ar,oy=Math.sin(a)*ar;
     parts.push(P(BOX(.8,.55,6.2),k%2?st[2]:st[0],mx+Math.cos(ry2)*ox,q2.y-.5-1.9-ar+oy+ .0,mz-Math.sin(ry2)*ox,0,ry2,0))}
    parts.push(P(BOX(step,1.4,6.4),st[1],mx,q2.y-.5-.7,mz,0,ry2,0));
    for(const sd of[-1,1]){const w=trkP(q2,sd*3.05);parts.push(P(BOX(step,.7,.4),st[2],w[0],q2.y-.15,w[2],0,ry2,0));}
    if(((s-A)/step|0)%3===1)for(const sd of[-1,1]){const w=trkP(q2,sd*3.05);parts.push(P(CYL(.07,.09,2.2,6),'#2b2e35',w[0],q2.y+1.0,w[2]),P(BOX(.3,.36,.3),'#2b2e35',w[0],q2.y+2.2,w[2]));W.via.push([w[0],q2.y+2.15,w[2]])}}}
  /* barcos, boias e um farol no meio da água */
  srand(W.world.seed+Math.round(f.s0));const mid=tpos((f.s0+f.s1)/2,{});
  for(let k=0;k<5;k++){const s=lerp(f.s0+10,f.s1-10,rnd()),q=tpos(s,{}),l=(rnd()<.5?-1:1)*rnd(18,60),[x,,z]=trkP(q,l),h=heightAt(x,z);if(h>WATERY-1)continue;const ry=rnd(0,TAU);
   if(hot){parts.push(P(DOD(rnd(1,2)),'#2c2628',x,WATERY+.2,z,rnd(0,3),rnd(0,3),0,1,.5,1));continue}
   parts.push(P(BOX(3.2,.7,1.3),'#8a5a34',x,WATERY+.25,z,0,ry,0),P(BOX(3.4,.12,1.4),'#c8a46a',x,WATERY+.62,z,0,ry,0),P(CONE(.65,1,4),'#8a5a34',x+Math.cos(ry)*1.9,WATERY+.25,z-Math.sin(ry)*1.9,0,ry+Math.PI/4,-Math.PI/2,1,1,.7),
    P(CYL(.06,.06,3,6),'#6b4a2e',x,WATERY+2,z),P(BOX(.05,2.2,1.6),pick(['#f6efe2','#e8d2b0','#d24b3c']),x+Math.cos(ry)*.1,WATERY+2.1,z-Math.sin(ry)*.1,0,ry+Math.PI/2,0))}
  {const l=(stationSide(f.s0)>0?-1:1)*46,[x,,z]=trkP(mid,l);if(heightAt(x,z)<WATERY){const rc=hot?'#2c2628':'#8d877c';
   parts.push(P(DOD(4),rc,x,WATERY-.5,z,0,0,0,1,.5,1),P(DOD(2.6),rc,x+2.5,WATERY,z+1.5,0,0,0,1,.4,1),P(CYL(1.2,1.6,7,12),'#f6efe2',x,WATERY+4.6,z));
   for(let k=0;k<3;k++)parts.push(P(CYL(1.25+.13*(2-k)*.4,1.3+.13*(2-k)*.4,.9,12),'#c43c32',x,WATERY+2+k*2.2,z));
   parts.push(P(CYL(1.3,1.3,.25,12),'#2b2e35',x,WATERY+8.2,z),P(CYL(.8,.8,1.1,10),'#2b2e35',x,WATERY+8.9,z),P(CONE(1.1,1,10),'#c43c32',x,WATERY+9.9,z));
   const lp=mesh(M([P(CYL(.62,.62,.8,10),'#ffe9a0',x,WATERY+8.9,z)]),MAT.glow,false);root.add(lp);const h=halo(9);h.position.set(x,WATERY+8.9,z);root.add(h)}}
  const m=mesh(M(parts),MAT.vc,true,true);root.add(m)}
 if(W.via.length){const L=W.via.map(([x,y,z])=>P(BOX(.26,.3,.26),'#ffe08a',x,y,z));root.add(mesh(M(L),MAT.glow,false));for(const [x,y,z] of W.via){const h=halo(2.6);h.position.set(x,y,z);root.add(h)}}}
/* ---------- túnel na montanha: portais de pedra, escoras de madeira e teto que some quando o trem entra ---------- */
function buildTunnels(root){const hot=W.world.liquid==='lava',snowy=W.world.liquid==='ice';W.tun=[];
 const rc=hot?['#3a3436','#4a4244','#2f2a2c']:snowy?['#8593a6','#97a4b6','#7a879a']:['#8d877c','#9b9488','#7f796f'];
 for(const f of W.feat){if(f.k!=='tunnel')continue;const parts=[],lam=[];
  /* portais nas duas bocas */
  for(const [s,dir] of[[f.s0,1],[f.s1,-1]]){const p=tpos(s,{}),ry=Math.atan2(-p.tz,p.tx);const [x,,z]=trkP(p,0),y=p.y;
   for(const sd of[-1,1]){const q=trkP(p,sd*5.2);parts.push(P(BOX(1.6,8.5,3.2),rc[0],q[0],y+3.6,q[2],0,ry,0),P(BOX(1.9,.6,3.6),rc[2],q[0],y+.1,q[2],0,ry,0))}
   const R0=4.2;for(let k=0;k<=10;k++){const a=k/10*Math.PI,q=trkP(p,Math.cos(a)*R0);parts.push(P(BOX(1.7,.9,1.25),k===5?'#c8b89c':k%2?rc[1]:rc[2],q[0],y+4.2+Math.sin(a)*R0,q[2],0,ry,0))}
   parts.push(P(BOX(1.4,3.2,14),rc[0],x,y+10.2,z,0,ry,0),P(BOX(1.6,.5,14.6),rc[2],x,y+8.75,z,0,ry,0));
   parts.push(P(BOX(.2,1.1,2.4),'#5a3a22',x-Math.cos(ry)*dir*.82,y+9.7,z+Math.sin(ry)*dir*.82,0,ry,0));
   for(const sd of[-1,1]){const q=trkP(p,sd*4.6);lam.push([q[0]-Math.cos(ry)*dir*.9,y+5.6,q[2]+Math.sin(ry)*dir*.9])}}
  /* escoras de madeira e lampiões lá dentro */
  for(let s=f.s0+4;s<f.s1-2;s+=6){const p=tpos(s,{}),ry=Math.atan2(-p.tz,p.tx);for(const sd of[-1,1]){const q=trkP(p,sd*4.3);parts.push(P(BOX(.5,7,.5),'#6b4a2e',q[0],p.y+3.5,q[2],0,ry,0))}
   const [x,,z]=trkP(p,0);parts.push(P(BOX(.5,.6,9.2),'#5a3a22',x,p.y+7.1,z,0,ry,0));if(((s-f.s0)/6|0)%2===0){const q=trkP(p,3.9);lam.push([q[0],p.y+5.2,q[2]])}}
  root.add(mesh(M(parts),MAT.vc,true,true));
  if(lam.length){root.add(mesh(M(lam.map(([x,y,z])=>P(BOX(.3,.4,.3),'#ffd27a',x,y,z))),MAT.glow,false));for(const [x,y,z] of lam){const h=halo(3.2);h.position.set(x,y,z);root.add(h)}}
  /* teto de rocha (arco) — some quando o trem está lá dentro */
  const prof=[];for(let k=0;k<=12;k++){const a=k/12*Math.PI;prof.push([Math.cos(a)*7.4,7.6+Math.sin(a)*4.2-(k===0||k===12?6:0)])}
  const g=ribbon(f.s0+.5,f.s1-.5,1.5,prof,(s,k,r)=>{const c=hex(rc[(k+r)%3]),j=.85+hash2(k,r)*.2;return[c[0]*j,c[1]*j,c[2]*j]});
  const mat=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,transparent:true,opacity:1,side:THREE.DoubleSide});patchMat(mat);
  const roof=new THREE.Mesh(g,mat);roof.castShadow=true;roof.receiveShadow=true;root.add(roof);W.tun.push({f,roof,op:1})}}
function tunUpd(dt){G.tunK=G.tunK||0;let inT=0;const fs=G.state==='play'||G.state==='station'?G.s:(G.focusS||0);
 for(const t of W.tun||[]){const f=t.f,L=G.state==='play'||G.state==='station'?trainLen():0,ins=fs>f.s0-6&&fs-L<f.s1+6,deep=fs>f.s0+2&&fs-L*.5<f.s1-2;if(deep)inT=1;
  t.op=lerp(t.op,ins?.1:1,Math.min(1,dt*3));t.roof.material.opacity=t.op;t.roof.material.depthWrite=t.op>.9;t.roof.castShadow=t.op>.5}
 G.tunK=lerp(G.tunK,inT,Math.min(1,dt*1.6))}
/* ---------- montar / desmontar um mundo ---------- */
function disposeWorld(){if(!W.root)return;W.root.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)o.geometry.dispose();if(o.isInstancedMesh&&o.dispose)o.dispose();
 if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(m.map)m.map.dispose();if(!m.userData.keep)m.dispose()}}});
 scene.remove(W.root);W.root=null;W.chunks=[];W.cells=[];W.stationObjs=[];W.tun=[];W.via=[]}
async function buildWorld(wi,prog=async()=>{},wd=null){
 disposeWorld();W.wi=wi;W.world=wd||WORLDS[wi];W.key=wd?wd.key:wi;W.root=new THREE.Group();scene.add(W.root);
 await prog(10);genTrack(W.world);genDetours();await prog(20);buildTerrain(W.root);await prog(60);decoGeos();buildTrack(W.root);buildBridges(W.root);buildViaducts(W.root);buildTunnels(W.root);buildDetours(W.root);await prog(72);buildDecor();await prog(86);buildStations(W.root);await prog(94)}
/* ================= modelos: carrinho, torres, inimigos, eventos ================= */
const IRON='#3b4049',IRON2='#4c525c',BRASS='#f0b93a',WOOD='#9a6438',WOODD='#6b4a2e';
function mkSlot(g,x,y,z){const o=new THREE.Object3D();o.position.set(x,y,z);g.add(o);return{anchor:o,tur:null}}

/* ---------- torres ---------- */
const TTYPES={
 gat:{name:'Metralhadora',cost:80,desc:'Barata e certeira: boa contra voadores e bichos pequenos, mas pouco dano por tiro.',
  lv:[{range:13,dmg:4,rate:6},{range:14.5,dmg:6,rate:7},{range:16,dmg:8,rate:8}]},
 can:{name:'Canhão',cost:160,desc:'Explode em área. Não acerta inimigos voando.',
  lv:[{range:16,dmg:38,rate:.65,splash:3},{range:18,dmg:62,rate:.75,splash:3.4},{range:20,dmg:96,rate:.85,splash:3.9}]},
 fla:{name:'Lança-chamas',cost:140,desc:'Curto alcance, queima tudo num cone.',
  lv:[{range:7,dmg:32,rate:0,burn:6},{range:8,dmg:52,rate:0,burn:9},{range:9,dmg:80,rate:0,burn:13}]},
 tes:{name:'Bobina Tesla',cost:190,desc:'Raio que salta entre vários inimigos e os atordoa.',
  lv:[{range:11,dmg:16,rate:1.1,chain:3},{range:12.5,dmg:26,rate:1.3,chain:4},{range:14,dmg:40,rate:1.5,chain:6}]},
 bal:{name:'Balista',cost:150,desc:'Virote perfurante que atravessa uma fila inteira de inimigos.',
  lv:[{range:18,dmg:45,rate:.55,pierce:3},{range:20,dmg:75,rate:.65,pierce:4},{range:22,dmg:115,rate:.75,pierce:6}]},
 gel:{name:'Congelador',cost:130,desc:'Névoa gelada em volta do carrinho. Deixa todo mundo lento.',
  lv:[{range:9,dmg:6,rate:2,slow:.35},{range:10,dmg:10,rate:2,slow:.45},{range:11,dmg:15,rate:2,slow:.55}]},
 mor:{name:'Morteiro',cost:200,desc:'Tiro em arco de muito longe. Arrasa grupos, mas não acerta quem voa nem quem está colado.',
  lv:[{range:26,min:7,dmg:70,rate:.32,splash:4},{range:29,min:7,dmg:110,rate:.38,splash:4.5},{range:32,min:7,dmg:170,rate:.45,splash:5}]},
};
const discM=()=>(1-.04*PU('disc'))*modV('disc'),tCost=t=>Math.round(TTYPES[t].cost*discM()),upCost=(t,l)=>Math.round(TTYPES[t].cost*(l===1?.95:1.7)*discM());
function buildTurret(type,lvl){const spv=lvl>3?lvl-3:0;lvl=Math.min(lvl,3);
 const g=new THREE.Group(),head=new THREE.Group();g.add(head);
 const base=[P(CYL(.45,.52,.24,10),IRON,0,.12,0),P(CYL(.48,.48,.06,10),BRASS,0,.25,0)];
 for(let k=0;k<lvl;k++)base.push(P(BOX(.1,.1,.1),'#ffe066',-.1+k*.14,.18,.5));
 g.add(mesh(M(base)));
 const T={g,head,type,muz:new THREE.Object3D(),spin:null,orb:null};
 const sc=1+(lvl-1)*.12;head.scale.setScalar(sc);
 if(type==='gat'){head.add(mesh(M([P(BOX(.62,.42,.56),'#6f8a3c',0,.48,0),P(BOX(.3,.3,.32),'#4d5d2a',-.05,.44,-.42),P(BOX(.64,.08,.58),'#4d5d2a',0,.7,0),P(BOX(.2,.16,.2),lvl>2?BRASS:'#4d5d2a',-.15,.78,0)])));
  const sp=new THREE.Group();sp.position.set(.36,.48,0);head.add(sp);const n=[3,4,6][lvl-1],bp=[];
  for(let k=0;k<n;k++){const a=k/n*TAU;bp.push(P(CYL(.05,.05,.85,5),'#2b2e35',.42,Math.cos(a)*.11,Math.sin(a)*.11,0,0,Math.PI/2))}
  bp.push(P(CYL(.16,.16,.07,8),BRASS,.8,0,0,0,0,Math.PI/2),P(CYL(.16,.16,.07,8),IRON,.15,0,0,0,0,Math.PI/2));sp.add(mesh(M(bp)));T.spin=sp;T.muz.position.set(1.3,.48,0)}
 if(type==='can'){const L=1+.15*(lvl-1);head.add(mesh(M([P(DOD(.36),'#4a505c',0,.52,0,0,0,0,1.1,.9,1),P(CYL(.13,.17,L,10),'#353a43',.2+L/2,.56,0,0,0,Math.PI/2),P(CYL(.2,.2,.12,10),BRASS,.2+L,.56,0,0,0,Math.PI/2),
   P(CYL(.2,.2,.1,10),lvl>1?BRASS:IRON2,.32,.56,0,0,0,Math.PI/2),P(BOX(.3,.2,.6),IRON2,-.25,.42,0)])));T.muz.position.set(.3+L,.56,0)}
 if(type==='tes'){const rp=[P(CYL(.12,.17,.75,8),'#c47a3a',0,.62,0)];for(let k=0;k<2+lvl;k++)rp.push(P(TOR(.22-k*.02,.05),BRASS,0,.36+k*.2,0,Math.PI/2));
  for(let k=0;k<lvl+1;k++){const a=k/(lvl+1)*TAU;rp.push(P(CYL(.03,.03,.5,4),IRON2,Math.cos(a)*.3,.55,Math.sin(a)*.3,Math.sin(a)*.3,0,-Math.cos(a)*.3))}
  head.add(mesh(M(rp)));const orb=mesh(M([P(ICO(.2,1),'#8ff8ff',0,0,0)]),MAT.glow,false);orb.position.set(0,1.1,0);head.add(orb);T.orb=orb;T.muz.position.set(0,1.1,0)}
 if(type==='fla'){head.add(mesh(M([P(BOX(.5,.3,.5),'#c8423a',0,.45,0),P(CYL(.15,.15,.6,8),'#e0a43a',-.15,.62,.22,0,0,Math.PI/2),P(CYL(.15,.15,.6,8),'#e0a43a',-.15,.62,-.22,0,0,Math.PI/2),
   P(CYL(.07,.11,.75,8),'#2b2e35',.5,.5,0,0,0,Math.PI/2),P(CYL(.12,.12,.08,8),BRASS,.86,.5,0,0,0,Math.PI/2)])));
  const pil=mesh(M([P(ICO(.07,0),'#ffa53a',0,0,0)]),MAT.glow,false);pil.position.set(.95,.5,0);head.add(pil);T.pilot=pil;T.muz.position.set(.95,.5,0)}
 if(type==='bal'){const bw=lvl>2?BRASS:'#5a3a22';head.add(mesh(M([P(BOX(1.2,.16,.2),'#8a5a34',.15,.55,0),P(BOX(.34,.3,.42),'#6b4a2e',-.3,.48,0),
   P(BOX(.09,.1,.72),bw,.62,.58,.32,0,-.55,0),P(BOX(.09,.1,.72),bw,.62,.58,-.32,0,.55,0),
   P(BOX(.03,.03,.82),'#efe6d2',.26,.6,.28,0,.95,0),P(BOX(.03,.03,.82),'#efe6d2',.26,.6,-.28,0,-.95,0),
   P(CYL(.035,.035,1.0,4),IRON,.25,.68,0,0,0,Math.PI/2),P(CONE(.07,.2,4),'#c8ccd2',.84,.68,0,0,0,-Math.PI/2),
   ...(lvl>1?[P(BOX(.06,.2,.24),BRASS,-.05,.55,0)]:[])])));T.muz.position.set(.9,.68,0)}
 if(type==='gel'){head.add(mesh(M([P(CYL(.3,.36,.55,10),'#4fa6d6',0,.55,0),P(CYL(.33,.33,.07,10),'#e8f6ff',0,.8,0),P(CYL(.33,.33,.07,10),'#e8f6ff',0,.4,0),
   P(CYL(.06,.08,.35,6),IRON2,.3,.7,0,0,0,-1),P(CYL(.06,.08,.35,6),IRON2,-.15,.7,.26,.85,0,.5),P(CYL(.06,.08,.35,6),IRON2,-.15,.7,-.26,-.85,0,.5)])));
  const orb=mesh(M([P(ICO(.2,0),'#d8f6ff',0,0,0),P(CYL(0,.08,.3,4),'#bff0ff',0,.2,0)]),MAT.glow,false);orb.position.set(0,1.05,0);head.add(orb);T.orb=orb;T.muz.position.set(0,.9,0)}
 if(type==='mor'){const L=.75+.1*(lvl-1);head.add(mesh(M([P(SPH(.42,10,6),'#5a6a4a',0,.42,0,0,0,0,1,.7,1),P(CYL(.17,.21,L,10),'#3a4a2a',.22,.75,0,0,0,-.75),
   P(CYL(.24,.24,.1,10),lvl>1?BRASS:IRON2,.22+Math.sin(.75)*L*.5,.75+Math.cos(.75)*L*.5,0,0,0,-.75),P(BOX(.3,.16,.7),IRON2,-.1,.32,0)])));
  T.muz.position.set(.22+Math.sin(.75)*L*.55,.75+Math.cos(.75)*L*.55,0)}
 turDetail(T,type,lvl,head,g);
 if(spv)specDress(T,type,spv,head,g);head.add(T.muz);return T}


/* ---------- acabamento das torres: rebites, coroa dentada, chapas, latão e cobre ---------- */
const TD_C={};
function tdRiv(p,n,r,y,col='#22252a'){for(let i=0;i<n;i++){const a=i/n*TAU;p.push(P(BOX(.045,.045,.045),col,Math.cos(a)*r,y,Math.sin(a)*r))}}
function tdGear(p,x,y,z,r,col,ax){/* ax: 'x' gira em torno de x (face lateral) */const rx=ax==='z'?Math.PI/2:0,rz=ax==='x'?Math.PI/2:0;p.push(P(CYL(r,r,.04,14),col,x,y,z,rx,0,rz),P(CYL(r*.4,r*.4,.06,8),'#2b2e35',x,y,z,rx,0,rz));
 for(let k=0;k<8;k++){const a=k/8*TAU,c=Math.cos(a)*(r+.025),sn=Math.sin(a)*(r+.025);if(ax==='z')p.push(P(BOX(.05,.05,.045),col,x+c,y+sn,z,0,0,a));else p.push(P(BOX(.045,.05,.05),col,x,y+sn,z+c,a,0,0))}}
function turDetail(T,type,lvl,head,g){const key=type+lvl;
 if(!TD_C[key]){const b=[],h=[],CU='#b8643a';
  /* base: coroa dentada de latão, rebites, sapatas e mangueira */
  for(let k=0;k<16;k++){const a=k/16*TAU;b.push(P(BOX(.08,.07,.09),BRASS,Math.cos(a)*.53,.27,Math.sin(a)*.53,0,-a,0))}
  tdRiv(b,12,.5,.1);for(let k=0;k<4;k++){const a=k/4*TAU+.4;b.push(P(BOX(.2,.08,.14),'#2b2e35',Math.cos(a)*.5,.04,Math.sin(a)*.5,0,-a,0))}
  b.push(P(TOR(.47,.025,4,20),'#2b2e35',0,.19,0,Math.PI/2,0,0));
  /* cabeça: garfo de suporte e placa de mira em todas */
  h.push(P(BOX(.08,.28,.08),'#3b4049',0,.36,.3),P(BOX(.08,.28,.08),'#3b4049',0,.36,-.3),P(CYL(.06,.06,.7,8),BRASS,0,.42,0,Math.PI/2,0,0));
  if(type==='gat'){/* caixa de munição com fita de balas, escudo rebitado e cintas nos canos */
   h.push(P(BOX(.34,.3,.26),'#4d5d2a',-.08,.5,.42),P(BOX(.36,.04,.28),BRASS,-.08,.66,.42),P(BOX(.08,.08,.06),BRASS,-.08,.54,.56));
   for(let k=0;k<6;k++)h.push(P(CYL(.025,.025,.1,5),'#f0b93a',.06+k*.05,.58-k*.02,.28-k*.03,0,0,Math.PI/2));
   h.push(P(BOX(.06,.5,.72),'#5a6a38',.3,.5,0,0,0,-.15));tdRiv2(h,.3,.5,.33);
   for(const x of[.62,.92])h.push(P(CYL(.17,.17,.05,10),'#3b4049',x,.48,0,0,0,Math.PI/2));h.push(P(BOX(.14,.12,.06),'#2b2e35',-.1,.82,0),P(BOX(.04,.12,.04),'#2b2e35',.2,.78,0))}
  if(type==='can'){/* cintas de reforço no cano, munhões, molas de recuo e alça de mira */const L=1+.15*(lvl-1);
   for(let k=1;k<=3;k++)h.push(P(CYL(.17-k*.008,.17-k*.008,.06,12),BRASS,.2+L*k/4,.56,0,0,0,Math.PI/2));
   for(const z of[-.27,.27])h.push(P(CYL(.09,.09,.1,10),BRASS,0,.52,z,Math.PI/2,0,0),P(CYL(.05,.05,.55,8),'#9aa0a8',.25,.4,z*.8,0,0,Math.PI/2));
   tdGear(h,-.05,.6,.34,.12,BRASS,'z');h.push(P(BOX(.04,.12,.04),'#2b2e35',.5,.72,0),P(BOX(.25,.14,.5),'#353a43',-.38,.7,0))}
  if(type==='tes'){/* isoladores de porcelana, gabinete com mostrador e cabos de cobre */
   for(let k=0;k<3;k++)h.push(P(CYL(.2-k*.02,.2-k*.02,.04,12),'#f2ece0',0,.98+k*.06,0));
   h.push(P(BOX(.4,.3,.4),'#3b4049',0,.24,0),P(CYL(.09,.09,.03,12),'#f6efe2',0,.3,.21,Math.PI/2,0,0),P(TOR(.09,.015,3,12),BRASS,0,.3,.22));
   for(let k=0;k<3;k++){const a=k/3*TAU;h.push(P(CYL(.025,.025,.6,5),CU,Math.cos(a)*.24,.5,Math.sin(a)*.24,Math.sin(a)*.25,0,-Math.cos(a)*.25))}}
  if(type==='fla'){/* cintas e válvulas nos tanques, manômetro, mangueira e guarda do bico */
   for(const z of[.22,-.22]){for(const x of[-.35,.05])h.push(P(CYL(.16,.16,.04,10),BRASS,x,.62,z,0,0,Math.PI/2));h.push(P(CYL(.04,.04,.1,6),'#2b2e35',-.47,.68,z,0,0,Math.PI/2),P(TOR(.06,.015,3,10),'#c43c32',-.53,.68,z,0,Math.PI/2,0))}
   h.push(P(CYL(.08,.08,.04,12),'#f6efe2',-.15,.83,0),P(TOR(.08,.015,3,12),BRASS,-.15,.85,0,Math.PI/2,0,0),P(TOR(.18,.035,5,10),CU,.25,.6,0,Math.PI/2,0,0),P(TOR(.13,.02,4,12),'#2b2e35',.9,.5,0,0,Math.PI/2,0))}
  if(type==='bal'){/* tambor de corda com manivela, parafusos e roldanas */
   h.push(P(CYL(.12,.12,.36,10),'#a88a5a',-.35,.72,0,Math.PI/2,0,0),P(TOR(.12,.03,4,10),'#c9b48a',-.35,.72,.08,0,0,0),P(TOR(.12,.03,4,10),'#c9b48a',-.35,.72,-.08,0,0,0));
   tdGear(h,-.35,.72,.23,.13,BRASS,'z');h.push(P(BOX(.04,.2,.04),'#2b2e35',-.35,.84,.27),P(BOX(.12,.04,.04),'#2b2e35',-.3,.94,.27));
   for(const x of[-.2,.1,.4])h.push(P(BOX(.05,.05,.24),BRASS,x,.62,0))}
  if(type==='gel'){/* tanques com gelo, volante de válvula, canos de cobre congelados */
   h.push(P(TOR(.32,.04,4,16),'#e8f6ff',0,.62,0,Math.PI/2,0,0),P(TOR(.1,.02,3,12),'#c43c32',.25,.95,0,0,0,0),P(CYL(.02,.02,.2,4),'#2b2e35',.25,.88,0));
   for(let k=0;k<5;k++){const a=k/5*TAU;h.push(P(CONE(.05,.18,4),'#e8f6ff',Math.cos(a)*.34,.3,Math.sin(a)*.34,Math.PI,0,0))}
   h.push(P(CYL(.03,.03,.5,6),CU,-.3,.55,-.2,0,0,.3))}
  if(type==='mor'){/* chapa-base rebitada, cintas no tubo, granadas ao lado */
   h.push(P(CYL(.5,.5,.06,12),'#3a4a2a',0,.18,0));tdRiv(h,10,.44,.22,BRASS);
   for(let k=0;k<3;k++){const a=k*.9+2.4;h.push(P(CYL(.08,.08,.22,8),'#5a6a4a',Math.cos(a)*.38,.33,Math.sin(a)*.38),P(CONE(.08,.12,8),BRASS,Math.cos(a)*.38,.5,Math.sin(a)*.38))}}
  TD_C[key]={b:M(b),h:M(h)};TD_C[key].b.userData.keep=TD_C[key].h.userData.keep=1}
 g.add(mesh(TD_C[key].b));head.add(mesh(TD_C[key].h))}
function tdRiv2(p,x,y,z){for(const yy of[-.18,0,.18])for(const zz of[-.28,.28])p.push(P(BOX(.04,.04,.04),'#22252a',x+.04,y+yy,zz))}
/* ---------- inimigos ---------- */
const EG={};
const dk=(c,k)=>{const q=new THREE.Color(c).multiplyScalar(k);return'#'+q.getHexString()};
const FACE=skin=>[P(BOX(.13,.12,.05),'#fffbea',.105,.05,.262),P(BOX(.13,.12,.05),'#fffbea',-.105,.05,.262),P(BOX(.06,.075,.03),'#1d140e',.085,.04,.29),P(BOX(.06,.075,.03),'#1d140e',-.085,.04,.29),
 P(BOX(.15,.045,.05),dk(skin,.45),.11,.135,.27,0,0,-.38),P(BOX(.15,.045,.05),dk(skin,.45),-.11,.135,.27,0,0,.38),P(BOX(.17,.05,.04),'#4a1c16',0,-.12,.255),P(BOX(.035,.045,.03),'#fffbea',.045,-.1,.27),P(BOX(.035,.045,.03),'#fffbea',-.045,-.1,.27)];
function gob(skin,cloth,pants,extra={}){return{
 leg:M([P(BOX(.2,.44,.22),pants,0,-.22,0),P(BOX(.24,.12,.32),'#2e241b',0,-.46,.05)]),
 body:M([P(BOX(.56,.5,.42),cloth,0,0,0),P(BOX(.6,.1,.46),'#4a3020',0,-.2,0),...(extra.body||[])]),
 head:M([P(ICO(.31,0),skin,0,0,0),P(CONE(.1,.38,4),skin,.32,.06,0,0,0,-1.45),P(CONE(.1,.38,4),skin,-.32,.06,0,0,0,1.45),
  ...FACE(skin),P(CONE(.06,.16,4),skin,0,-.03,.33,Math.PI/2,0,0),...(extra.head||[])]),
 arm:M([P(BOX(.15,.42,.15),skin,0,-.2,0)]),
 armR:M([P(BOX(.15,.42,.15),skin,0,-.2,0),...(extra.hand||[P(BOX(.06,.06,.5),'#aab1b8',0,-.42,.2),P(BOX(.12,.04,.04),'#6b4a2e',0,-.42,-.02)])]),
 d:{hip:.5,lx:.13,by:.28,hy:.78,sx:.37,sy:.48}}}
function bruteSet(skin,dark,cloth,extra={}){return{leg:M([P(BOX(.42,.8,.46),extra.pants||'#5a4632',0,-.4,0),P(BOX(.48,.18,.6),'#2e241b',0,-.84,.08)]),
 body:M([P(BOX(1.3,1.1,.9),skin,0,0,0),P(BOX(1.1,.5,.95),cloth,0,-.48,0),P(BOX(1.36,.14,.96),'#4a3020',0,-.25,0),P(BOX(.5,.5,.2),extra.chest||'#c9b69a',0,.1,.42),...(extra.body||[])]),
 head:M([P(BOX(.62,.56,.58),skin,0,0,0),P(BOX(.64,.14,.6),extra.hair||'#5a4a3a',0,.25,0),P(BOX(.14,.12,.05),'#fffbea',.15,.05,.29),P(BOX(.14,.12,.05),'#fffbea',-.15,.05,.29),P(BOX(.07,.08,.03),extra.eye||'#d8402f',.13,.04,.315),P(BOX(.07,.08,.03),extra.eye||'#d8402f',-.13,.04,.315),
  P(BOX(.2,.06,.06),dk(skin,.4),.15,.15,.3,0,0,-.3),P(BOX(.2,.06,.06),dk(skin,.4),-.15,.15,.3,0,0,.3),P(BOX(.3,.07,.04),'#4a1c16',0,-.14,.295),
  P(CONE(.06,.22,4),'#fff1d6',.18,-.22,.3,Math.PI,0,0),P(CONE(.06,.22,4),'#fff1d6',-.18,-.22,.3,Math.PI,0,0),...(extra.head||[])]),
 arm:M([P(BOX(.34,.9,.36),skin,0,-.42,0),P(BOX(.4,.3,.4),dark,0,-.95,0)]),
 armR:M([P(BOX(.34,.9,.36),skin,0,-.42,0),P(BOX(.4,.3,.4),dark,0,-.95,0),...(extra.weapon??[P(CYL(.13,.26,1.5,6),'#7a5232',0,-1.0,.6,Math.PI/2+.3,0,0),P(ICO(.16,0),'#c9c2b5',.12,-.95,1.25)])]),
 d:{hip:.88,lx:.3,by:.62,hy:1.38,sx:.84,sy:.98}}}
function golemSet(c1,c2,c3){return{leg:M([P(BOX(.9,1.5,.95),c1,0,-.75,0),P(BOX(1.05,.35,1.15),c2,0,-1.45,.1)]),
 body:M([P(BOX(2.5,1.9,1.6),c3,0,0,0),P(BOX(1.6,.7,1.3),c2,0,-1.1,0),P(BOX(2.6,.3,1.7),c2,0,.7,0)]),
 head:M([P(BOX(1.0,.85,.95),c3,0,0,0),P(BOX(1.1,.25,1.0),c2,0,.35,0)]),
 arm:M([P(BOX(.75,1.7,.8),c1,0,-.8,0),P(BOX(1.1,1.0,1.1),c2,0,-1.95,0)]),
 d:{hip:1.6,lx:.6,by:1.05,hy:2.4,sx:1.75,sy:1.65}}}
function quadSet(c1,c2,c3,eye,o){return{
 body:M([P(BOX(o.w,o.bh,o.len),c1,0,0,0),P(BOX(o.w*1.04,o.bh*.6,o.len*.45),c2,0,o.bh*.25,o.len*.28),...(o.body||[])]),
 head:M([P(BOX(o.w*.75,o.bh*.75,o.hl),c1,0,0,0),P(BOX(o.w*.42,o.bh*.38,o.hl*.7),c2,0,-o.bh*.12,o.hl*.65),P(BOX(.07,.05,.03),eye,o.w*.2,o.bh*.12,o.hl*.5),P(BOX(.07,.05,.03),eye,-o.w*.2,o.bh*.12,o.hl*.5),...(o.head||[])]),
 leg:M([P(BOX(.14,o.h,.14),c3,0,-o.h/2,0)]),
 tail:M([P(BOX(.12,.12,o.tl),c1,0,0,-o.tl/2),...(o.tail||[])]),
 d:{h:o.h,lx:o.w*.36,fz:o.len*.36,bz:-o.len*.36,hz:o.len*.5+o.hl*.3,hy:o.bh*.4,tz:-o.len*.5}}}
function keepAll(o){if(!o)return;if(o.isBufferGeometry){o.userData.keep=1;return}if(typeof o==='object')for(const k in o)if(k!=='d')keepAll(o[k])}
function enemyGeos(){
 EG.goblin=gob('#7cc34a','#8a5a3a','#4a3a2a');
 EG.bomber=gob('#86c94f','#c8423a','#3a3530',{body:[P(CYL(.32,.32,.62,8),'#8a5a34',0,.05,-.42,Math.PI/2),P(CYL(.34,.34,.06,8),'#3a3f48',0,.05,-.25,Math.PI/2),P(CYL(.34,.34,.06,8),'#3a3f48',0,.05,-.6,Math.PI/2),P(CYL(.02,.02,.3,4),'#2b2e35',0,.42,-.42)],
  head:[P(BOX(.66,.12,.5),'#c8423a',0,.2,0)],hand:[]});
 EG.thrower=gob('#93c95a','#3f6fae','#3a3a4a',{head:[P(CONE(.38,.5,6),'#3f6fae',0,.32,-.04)],hand:[P(DOD(.14),'#9a948a',0,-.45,.05)]});
 EG.shield=gob('#79b84a','#7d8794','#3a3a4a',{head:[P(CYL(.33,.36,.24,8),'#9aa3ad',0,.16,0),P(BOX(.08,.24,.12),'#c43c32',0,.36,0)],body:[P(BOX(.6,.12,.46),'#5a626e',0,.2,0)],
  hand:[P(CYL(.04,.04,.55,5),'#6b4a2e',0,-.42,.15,Math.PI/2),P(ICO(.12,0),'#8a929c',0,-.42,.45)]});
 EG.shieldPlate=M([P(BOX(.1,.78,.62),'#a7b0ba',0,0,0),P(BOX(.12,.6,.12),'#c43c32',.02,0,0),P(BOX(.12,.12,.44),'#c43c32',.02,0,0),P(BOX(.12,.82,.06),'#6a727c',0,0,.33),P(BOX(.12,.82,.06),'#6a727c',0,0,-.33)]);
 EG.brute=bruteSet('#a8957d','#8f7d66','#8a5a3a');
 EG.king=bruteSet('#7cc34a','#5a9a35','#7b3fa0',{chest:'#ffd04a',hair:'#3a2a1a',eye:'#ffe14d',pants:'#4a2a5a',body:[P(BOX(1.4,.5,.2),'#c43c32',0,.3,-.5)],
  weapon:[P(CYL(.08,.08,1.6,6),BRASS,0,-1.0,.6,Math.PI/2+.3,0,0),P(ICO(.22,0),'#d9483b',.0,-.9,1.35)]});
 EG.crown=M([P(CYL(.36,.34,.2,8),BRASS,0,0,0),...[0,1,2,3,4].map(k=>{const a=k/5*TAU;return P(CONE(.07,.24,4),BRASS,Math.cos(a)*.3,.2,Math.sin(a)*.3)}),P(ICO(.07,0),'#d9483b',0,.02,.35)]);
 EG.yeti=bruteSet('#eef4f8','#c9dceb','#d8e6f0',{chest:'#9fc4dc',hair:'#ffffff',eye:'#3a8fd6',pants:'#c9dceb',head:[P(CONE(.1,.4,5),'#9aa7b8',.32,.35,0,0,0,-.6),P(CONE(.1,.4,5),'#9aa7b8',-.32,.35,0,0,0,.6),P(BOX(.4,.2,.1),'#7fb0d0',0,-.1,.3)],
  weapon:[P(CONE(.07,.25,4),'#ffffff',.1,-1.15,.15,Math.PI,0,0),P(CONE(.07,.25,4),'#ffffff',-.1,-1.15,.15,Math.PI,0,0)]});
 EG.golem=golemSet('#878c96','#6f747e','#8d929c');
 EG.sgolem=golemSet('#d9a066','#b9824a','#e6b27a');
 EG.golemGlow=M([P(CYL(0,.3,1.6,5),'#7ff0ff',.6,1.2,-.6,-.4,0,.3),P(CYL(0,.35,2,5),'#b38cff',-.4,1.3,-.7,-.5,0,-.2),P(CYL(0,.25,1.3,5),'#7ff0ff',-1,1,-.5,-.3,0,-.6),P(CYL(0,.25,1.2,5),'#7ff0ff',1.1,.95,-.4,-.2,0,.7)]);
 EG.golemEyes=M([P(BOX(.2,.14,.06),'#7ff6ff',.22,.05,.49),P(BOX(.2,.14,.06),'#7ff6ff',-.22,.05,.49)]);
 EG.sgolemEyes=M([P(BOX(.22,.14,.06),'#ffb84a',.22,.05,.49),P(BOX(.22,.14,.06),'#ffb84a',-.22,.05,.49),P(BOX(.9,.08,.06),'#ff8a3a',0,-.62,.81)]);
 EG.mech={leg:M([P(BOX(.24,.6,.26),'#3a6fb5',0,-.3,0),P(BOX(.28,.14,.36),'#3a2a20',0,-.62,.05)]),
  body:M([P(BOX(.62,.7,.42),'#3a6fb5',0,0,0),P(BOX(.64,.25,.44),'#f0f0ea',0,.25,0)]),
  head:M([P(BOX(.4,.42,.4),'#f0c39a',0,0,0),P(CYL(.28,.3,.18,8),'#f2c230',0,.26,0),P(BOX(.62,.04,.62),'#f2c230',0,.2,0),P(BOX(.06,.06,.04),'#2b2e35',.1,.04,.21),P(BOX(.06,.06,.04),'#2b2e35',-.1,.04,.21),P(BOX(.3,.1,.05),'#7a4a2a',0,-.12,.21)]),
  arm:M([P(BOX(.17,.55,.17),'#3a6fb5',0,-.25,0),P(BOX(.15,.12,.15),'#f0c39a',0,-.56,0)]),d:{hip:.68,lx:.15,by:.38,hy:1.0,sx:.42,sy:.62}};
 EG.wolf=quadSet('#8a8f99','#b5bac2','#6f747e','#ffd04a',{w:.5,bh:.45,len:1.1,hl:.42,h:.5,tl:.55,head:[P(CONE(.08,.2,4),'#6f747e',.12,.26,-.05),P(CONE(.08,.2,4),'#6f747e',-.12,.26,-.05),P(BOX(.1,.07,.05),'#2b2e35',0,-.04,.5)]});
 EG.salam=quadSet('#e0602a','#ffb84a','#b8442a','#fff1a0',{w:.48,bh:.3,len:1.2,hl:.45,h:.32,tl:1,body:[P(BOX(.14,.08,.14),'#ffd04a',.12,.17,.2),P(BOX(.14,.08,.14),'#ffd04a',-.1,.17,-.2),P(BOX(.12,.08,.12),'#ffd04a',0,.17,-.45)],
  tail:[P(BOX(.08,.08,.5),'#ffb84a',0,0,-1.2)]});
 EG.batBody=M([P(ICO(.3,0),'#6a4c9c',0,0,0,0,0,0,1,.9,1.1),P(CONE(.09,.25,3),'#6a4c9c',.14,.3,0),P(CONE(.09,.25,3),'#6a4c9c',-.14,.3,0),P(BOX(.08,.08,.05),'#ff4a4a',.1,.06,.27),P(BOX(.08,.08,.05),'#ff4a4a',-.1,.06,.27),P(CONE(.03,.1,3),'#ffffff',.05,-.08,.26,Math.PI,0,0),P(CONE(.03,.1,3),'#ffffff',-.05,-.08,.26,Math.PI,0,0)]);
 EG.wingL=M([P(triGeo([0,0,.12,-.95,.05,.25,-.75,0,-.25,0,0,.12,-.75,0,-.25,0,0,-.15]),'#4a3478')]);
 EG.wingR=M([P(triGeo([0,0,.12,.75,0,-.25,.95,.05,.25,0,0,.12,0,0,-.15,.75,0,-.25]),'#4a3478')]);
 EG.mole=M([P(ICO(.55,0),'#7a5238',0,.5,0,0,0,0,1,.82,1.3),P(ICO(.12,0),'#ff8fa8',0,.55,.72),P(BOX(.07,.07,.05),'#1a1418',.16,.68,.6),P(BOX(.07,.07,.05),'#1a1418',-.16,.68,.6),P(BOX(.06,.08,.04),'#fffbea',.04,.4,.74),P(BOX(.06,.08,.04),'#fffbea',-.04,.4,.74),P(ICO(.3,0),'#8d6447',0,.45,-.3,0,0,0,1,.8,1)]);
 EG.claw=M([P(BOX(.26,.12,.3),'#e8d8c0',0,0,0),P(BOX(.06,.06,.18),'#f5ecdc',.08,0,.2),P(BOX(.06,.06,.18),'#f5ecdc',-.08,0,.2)]);
 EG.mound=M([P(ICO(.7,0),'#8a6a4a',0,0,0,0,0,0,1.1,.4,1.3),P(DOD(.25),'#6b5038',.4,.15,.3),P(DOD(.2),'#9a7a58',-.35,.12,-.2)]);
 EG.rock=M([P(DOD(.22),'#9a948a')]);
 EG.bould={crystal:M([P(DOD(.75),'#8d929c'),P(CYL(0,.2,.7,5),'#7ff0ff',.3,.5,0,0,0,-.5)]),sand:M([P(DOD(.8),'#d9a066'),P(DOD(.4),'#b9824a',.4,.3,.2)]),
  snow:M([P(ICO(.75,1),'#f4f9fc'),P(DOD(.3),'#c9dceb',.4,.4,.2)]),barrel:M([P(CYL(.45,.45,.9,8),'#9a6438'),P(CYL(.47,.47,.1,8),'#3a3f48',0,.3,0),P(CYL(.47,.47,.1,8),'#3a3f48',0,-.3,0)])};
 EG.dyn=M([P(CYL(.09,.09,.55,6),'#d8402f',0,0,0,0,0,Math.PI/2),P(CYL(.095,.095,.08,6),'#f1e6c8',.15,0,0,0,0,Math.PI/2),P(CYL(.02,.02,.2,3),'#2b2e35',.32,.04,0,0,0,1.2)]);
 EG.shell=M([P(ICO(.24,1),'#2e3138'),P(CYL(.245,.245,.07,12),BRASS,0,0,0),P(CYL(.05,.05,.12,6),'#6b4a2e',0,.26,0),P(ICO(.05,0),'#ffcf4a',0,.33,0)]);
 EG.mshell=M([P(CYL(.2,.2,.42,8),'#3d4a2c',0,0,0,1.5707963,0,0),P(CONE(.2,.34,8),'#4a5a34',0,0,.38,1.5707963,0,0),P(CYL(.215,.215,.08,8),BRASS,0,0,.12,1.5707963,0,0),P(CYL(.215,.215,.05,8),BRASS,0,0,-.1,1.5707963,0,0),P(ICO(.06,0),'#d8b04a',0,0,.56),
  P(CYL(.09,.12,.18,6),'#2e3326',0,0,-.3,1.5707963,0,0),P(BOX(.5,.03,.16),'#5a6a40',0,0,-.38),P(BOX(.03,.5,.16),'#5a6a40',0,0,-.38)]);
 EG.bolt=M([P(CYL(.04,.04,1.1,4),'#6b4a2e',0,0,0,0,0,Math.PI/2),P(CONE(.08,.24,4),'#d8dce2',.62,0,0,0,0,-Math.PI/2),P(BOX(.2,.02,.16),'#e8e2d6',-.5,0,0),P(BOX(.2,.16,.02),'#e8e2d6',-.5,0,0)]);
 EG.bomb=M([P(SPH(.32,8,6),'#2b2e35',0,0,0,0,0,0,1,1.3,1),P(BOX(.06,.36,.36),'#4a4f58',0,.45,0),P(BOX(.36,.36,.06),'#4a4f58',0,.45,0),P(CYL(.12,.12,.06,6),'#c43c32',0,-.2,0)]);
 /* eventos */
 EG.chest=M([P(BOX(.95,.55,.62),'#9a6438',0,.28,0),P(BOX(.99,.08,.66),BRASS,0,.08,0),P(BOX(.12,.56,.66),BRASS,-.3,.28,0),P(BOX(.12,.56,.66),BRASS,.3,.28,0)]);
 EG.chestLid=M([P(BOX(.97,.24,.64),'#8a5a34',0,.12,.32),P(BOX(.12,.26,.68),BRASS,-.3,.12,.32),P(BOX(.12,.26,.68),BRASS,.3,.12,.32),P(BOX(.14,.16,.06),BRASS,0,0,.66)]);
 EG.chestGold=M([P(ICO(.12,0),'#ffd03a',-.2,.58,.05),P(ICO(.12,0),'#ffd03a',.15,.6,-.1),P(ICO(.1,0),'#ffe86a',0,.62,.12),P(ICO(.11,0),'#ffd03a',.25,.57,.15)]);
 EG.balloon=M([P(SPH(1.3,10,8),'#e8463a',0,0,0,0,0,0,1,1.12,1),P(CYL(1.33,1.33,.42,10),'#ffd23f',0,.1,0),P(CYL(.5,.25,.4,8),'#c8382c',0,-1.45,0),
  P(BOX(.03,1.3,.03),'#6b4a2e',.35,-2.0,.35),P(BOX(.03,1.3,.03),'#6b4a2e',-.35,-2.0,.35),P(BOX(.03,1.3,.03),'#6b4a2e',.35,-2.0,-.35),P(BOX(.03,1.3,.03),'#6b4a2e',-.35,-2.0,-.35),
  P(BOX(.75,.5,.75),'#9a6438',0,-2.8,0),P(BOX(.79,.08,.79),'#6b4a2e',0,-2.56,0),P(BOX(.5,.3,.5),'#c98a3a',0,-2.45,0)]);
 EG.crate=M([P(BOX(.8,.7,.8),'#c98a3a',0,0,0),P(BOX(.84,.1,.84),'#7a5232',0,.3,0),P(BOX(.84,.1,.84),'#7a5232',0,-.3,0),P(BOX(.3,.1,.84),'#e84a3a',0,.0,0),P(BOX(.84,.1,.3),'#e84a3a',0,.0,0)]);
 EG.chute=M([P(new THREE.SphereGeometry(1,8,4,0,TAU,0,Math.PI/2),'#f4f0e6',0,1.6,0,0,0,0,1,.55,1),P(BOX(.02,1.3,.02),'#6b4a2e',.55,.9,0,0,0,.35),P(BOX(.02,1.3,.02),'#6b4a2e',-.55,.9,0,0,0,-.35)]);
 const rp={prairie:['#9e9a92','#b4afa5','#8a857c'],canyon:['#c77a4c','#d98d5a','#b9693e'],mine:['#5a5276','#675e8a','#4e4670'],snow:['#f4f9fc','#dfe9f2','#8593a6'],lava:['#3a3436','#4a4244','#2f2a2c'],swamp:['#5a5a48','#6a6a54','#4a4a3c']};
 for(const k in rp){const c=rp[k],pp=[];srand(77);for(let i=0;i<9;i++){const a=i/9*TAU;pp.push(P(DOD(rnd(.7,1.1)),c[i%3],Math.cos(a)*rnd(.4,1.2),rnd(.3,.9),Math.sin(a)*rnd(.6,1.6)))}pp.push(P(DOD(1.3),c[0],0,1.1,0,.3,.2,0,1,.8,1.2));if(k==='lava')pp.push(P(DOD(.35),'#ff7a2a',.5,1.6,.4));EG['rocks_'+k]=M(pp)}
 foeGeos();keepAll(EG);skPrewarm()}
function rig(set){const root=new THREE.Group(),meshes=[],d=set.d;
 const add=(geo,par,x,y,z,mat=MAT.ch)=>{const m=mesh(geo,mat);m.position.set(x,y,z);par.add(m);meshes.push(m);return m};
 const body=new THREE.Group();body.position.y=d.hip;root.add(body);
 const r={root,body,meshes,d,add};
 r.legL=add(set.leg,root,-d.lx,d.hip,0);r.legR=add(set.leg,root,d.lx,d.hip,0);
 r.torso=add(set.body,body,0,d.by,0);r.head=add(set.head,body,0,d.hy,0);
 r.armL=add(set.arm,body,-d.sx,d.sy,0);r.armR=add(set.armR||set.arm,body,d.sx,d.sy,0);return r}
function quad(set){const root=new THREE.Group(),meshes=[],d=set.d;const body=new THREE.Group();body.position.y=d.h;root.add(body);
 const add=(geo,par,x,y,z)=>{const m=mesh(geo);m.position.set(x,y,z);par.add(m);meshes.push(m);return m};
 const r={root,body,meshes,d,quad:1};r.torso=add(set.body,body,0,0,0);r.head=add(set.head,body,0,d.hy,d.hz);r.tail=add(set.tail,body,0,d.hy*.5,d.tz);
 r.legs=[[-1,d.fz],[1,d.fz],[-1,d.bz],[1,d.bz]].map(([sx,z])=>add(set.leg,root,sx*d.lx,d.h,z));return r}
function buildEnemyModel(type){
 const gk=ETYPES[type]&&ETYPES[type].glk||type;if(AS.chars[gk]){const m=glModel(type);if(type==='mole'){m.mound=mesh(EG.mound,MAT.vc,true);m.root.add(m.mound)}return m}
 if(CHARS[type]){const m=skModel(type);if(type==='mole'){m.mound=mesh(EG.mound,MAT.vc,true);m.root.add(m.mound)}return m}
 const fm=foeModel(type)||foe2Model(type);if(fm)return fm;
 if(type==='bat'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const meshes=[];
  const b=mesh(EG.batBody),wl=mesh(EG.wingL,MAT.vcd),wr=mesh(EG.wingR,MAT.vcd);wl.position.x=-.22;wr.position.x=.22;body.add(b,wl,wr);meshes.push(b,wl,wr);return{root,body,meshes,wingL:wl,wingR:wr}}
 if(type==='mole'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const b=mesh(EG.mole),cl=mesh(EG.claw),cr=mesh(EG.claw);cl.position.set(-.35,.25,.55);cr.position.set(.35,.25,.55);body.add(b,cl,cr);
  const mound=mesh(EG.mound,MAT.vc,true);root.add(mound);return{root,body,meshes:[b,cl,cr],clawL:cl,clawR:cr,mound}}
 if(type==='balloon'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const b=mesh(EG.balloon);body.add(b);return{root,body,meshes:[b]}}
 if(type==='rocks'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const b=mesh(EG['rocks_'+bmain(bioAt(G.s))],MAT.vc,true,true);body.add(b);return{root,body,meshes:[b]}}
 if(type==='wolf'||type==='salam')return quad(EG[type]);
 const r=rig(EG[type]);
 if(type==='bomber'){const f=r.add(M([P(ICO(.09,0),'#ffcf4a',0,0,0)]),r.torso,0,.6,-.42,MAT.glow);r.fuse=f}
 if(type==='shield'){const s=r.add(EG.shieldPlate,r.armL,-.12,-.32,.22);s.rotation.y=-.25}
 if(type==='king')r.add(EG.crown,r.head,0,.42,0);
 if(type==='shaman')r.orb=r.add(EG.shOrb,r.armR,0,.36,.12,MAT.glow);
 if(type==='golem'){r.add(EG.golemGlow,r.torso,0,0,0,MAT.glow);r.add(EG.golemEyes,r.head,0,0,0,MAT.glow)}
 if(type==='sgolem')r.add(EG.sgolemEyes,r.head,0,0,0,MAT.glow);
 return r}
/* ================= trem detalhado: locomotiva e vagões ================= */
const H2=Math.PI/2,DARK='#2a2d33',DARK2='#33373f',STEEL='#c9ced6';
const _trG={};const HSPH=(r,w,h)=>new THREE.SphereGeometry(r,w,h,0,TAU,0,Math.PI/2);
/* eixo com duas rodas raiadas (eixo z); ph = defasagem do pino do lado esquerdo */
function axleGeo(r,z,col,o={}){const k=r+'|'+z+'|'+col+'|'+(o.pin||0)+'|'+(o.n||0);if(_trG[k])return _trG[k];
 const n=o.n||(r>.35?12:8),parts=[P(CYL(.045,.045,z*2,6),DARK,0,0,0,H2)];
 for(const s of[1,-1]){const zc=s*z,pa=s>0?0:H2;
  parts.push(P(TOR(r*.9,r*.1,5,22),DARK,0,0,zc),P(CYL(r*1.07,r*1.07,.03,22),'#45494f',0,0,zc-s*.065,H2),
   P(TOR(r*.76,r*.045,4,20),col,0,0,zc),P(CYL(r*.2,r*.2,.15,10),BRASS,0,0,zc,H2),P(CYL(r*.09,r*.09,.19,6),'#e8e0c8',0,0,zc+s*.01,H2));
  for(let i=0;i<n;i++){const a=i/n*TAU;parts.push(P(BOX(r*.62,.045,.05),col,Math.cos(a)*r*.48,Math.sin(a)*r*.48,zc,0,0,a))}
  if(o.pin){const ca=pa+Math.PI;parts.push(P(BOX(r*.55,r*.36,.08),col,Math.cos(ca)*r*.5,Math.sin(ca)*r*.5,zc,0,0,ca+H2),
   P(CYL(.05,.05,.12,8),STEEL,Math.cos(pa)*o.pin,Math.sin(pa)*o.pin,zc+s*.07,H2))}}
 const g=M(parts);g.userData.keep=1;return _trG[k]=g}
function wheelGeo(){return axleGeo(.3,.66,'#b83a30')}
function addAxle(g,wheels,x,r,z,col,o={}){const w=mesh(axleGeo(r,z,col,o));w.position.set(x,r,0);w.userData.r=r;g.add(w);wheels.push(w);return w}
/* rebites: fileira de cabecinhas */
function rivets(parts,n,x0,x1,y,z,col,s=.035){for(let i=0;i<n;i++)parts.push(P(BOX(s,s,s*.6),col,lerp(x0,x1,n>1?i/(n-1):.5),y,z))}
function ringRivets(parts,n,x,y,r,col){for(let i=0;i<n;i++){const a=i/n*TAU;parts.push(P(BOX(.035,.035,.035),col,x,y+Math.sin(a)*r,Math.cos(a)*r))}}
const FIREM=()=>new THREE.MeshBasicMaterial({color:0xff8a2a});

/* ---------- relevo extra: engrenagens, tubos de cobre, lanternas, ferramentas ---------- */
const CL0=1.12,COPPER='#b8643a',COPPER2='#d98a52';
function gearEmblem(p,x,y,z,r,col,face){/* face: 'z' (lado do vagão) ou 'x' (frente) */const n=10,rx=face==='z'?H2:0,rz=face==='x'?H2:0;
 p.push(P(CYL(r,r,.04,18),col,x,y,z,rx,0,rz),P(CYL(r*.38,r*.38,.07,12),DARK,x,y,z,rx,0,rz),P(CYL(r*.62,r*.62,.05,14),DARK2,x,y,z,rx,0,rz),P(CYL(r*.5,r*.5,.06,14),col,x,y,z,rx,0,rz));
 for(let i=0;i<n;i++){const a=i/n*TAU,c=Math.cos(a)*(r+.025),sn=Math.sin(a)*(r+.025);
  if(face==='z')p.push(P(BOX(.06,.05,.04),col,x+c,y+sn,z,0,0,a));else p.push(P(BOX(.04,.05,.06),col,x,y+sn,z+c,a,0,0))}
 for(let i=0;i<4;i++){const a=i/4*TAU+.4;if(face==='z')p.push(P(BOX(r*.9,.03,.05),DARK,x,y,z,0,0,a));}}
function locoExtra(p,cB,cT,cC,cC2,cR,cM){const BY=1.38,BR=.55,CX=-1.07,FY=.95,RY=2.18;
 for(const s of[1,-1]){const z=s*(BR+.07);
  /* tubos de cobre ao longo da caldeira, com flanges */
  p.push(P(CYL(.032,.032,1.9,8),COPPER,.45,BY-.22,z,0,0,H2),P(CYL(.025,.025,1.6,8),COPPER2,.5,BY-.36,z*.98,0,0,H2));
  for(const x of[-.35,.3,.95])p.push(P(CYL(.05,.05,.04,8),cM,x,BY-.22,z,0,0,H2));
  p.push(P(CYL(.03,.03,.5,8),COPPER,1.32,BY-.48,z,0,0,0),P(SPH(.05,8,6),cM,1.32,BY-.22,z));
  /* barra de reversão (cabine → rodas) */
  p.push(P(BOX(1.5,.035,.035),STEEL,.15,1.02,s*.9),P(BOX(.05,.12,.05),DARK,-.55,1.0,s*.9),P(BOX(.05,.12,.05),DARK,.88,1.0,s*.9));
  /* engrenagem de latão na cabine (marca do trem) */
  gearEmblem(p,CX+.06,FY+.33,s*.8,.15,cM,'z');
  /* molduras das janelas e chapa ondulada no teto */
  p.push(P(BOX(.44,.05,.03),cM,CX-CL0/2+.32,FY+1.14,s*.8),P(BOX(.44,.05,.03),cM,CX-CL0/2+.32,FY+.66,s*.8),P(BOX(.04,.5,.03),cM,CX-CL0/2+.1,FY+.9,s*.8),P(BOX(.04,.5,.03),cM,CX-CL0/2+.54,FY+.9,s*.8));
  /* lanternas de classificação na frente */
  p.push(P(BOX(.14,.18,.14),DARK,1.72,1.06,s*.66),P(BOX(.17,.03,.17),cM,1.72,1.16,s*.66),P(CYL(.02,.02,.08,6),DARK,1.72,1.21,s*.66));
  /* degraus dianteiros e corrimão vertical */
  p.push(P(BOX(.2,.03,.16),DARK,1.95,.34,s*.62),P(BOX(.03,.5,.03),cM,1.98,.62,s*.74))}
 for(let x=-1.55;x<=-.55;x+=.14)p.push(P(BOX(.05,.03,1.82),cR,x,RY+.11,0));
 /* caixa de ferramentas, lata de óleo e pá no estribo */
 p.push(P(BOX(.4,.2,.22),'#7a2a20',1.05,1.06,.72),P(BOX(.42,.03,.24),cM,1.05,1.17,.72),P(BOX(.1,.03,.03),DARK,1.05,1.19,.72));
 p.push(P(CYL(.06,.07,.16,8),'#9a8a3a',.25,1.04,.72),P(CYL(.012,.02,.14,5),'#9a8a3a',.31,1.12,.72,0,0,-.9));
 p.push(P(CYL(.02,.02,.7,5),'#8a5a34',-1.62,1.45,-.7,0,0,.25),P(BOX(.16,.2,.03),'#4a4f58',-1.71,1.08,-.7,0,0,.25));
 /* lanterna no teto da cabine e placa numerada na porta da caixa de fumaça */
 p.push(P(BOX(.14,.16,.14),DARK,CX-.42,RY+.24,.5),P(BOX(.18,.03,.18),cM,CX-.42,RY+.33,.5),P(CYL(.03,.03,.06,6),DARK,CX-.42,RY+.37,.5));
 gearEmblem(p,1.89,BY+.15,0,.12,cM,'x');
 /* gerador do farol e apito duplo */
 p.push(P(CYL(.08,.08,.2,10),DARK2,1.62,BY+.66,.32,0,0,H2),P(CYL(.09,.09,.03,10),cM,1.72,BY+.66,.32,0,0,H2),P(CYL(.03,.03,.24,6),COPPER,1.62,BY+.48,.32));}
function wagonExtra(p,cT,cM){const L=3.16,Wd=1.36,y0=.82,y1=1.78,h=y1-y0;
 for(const s of[1,-1]){const z=s*(Wd/2+.06);
  /* cruzes de ferro nos painéis das pontas */
  for(const xc of[-1.125,1.125]){const a=Math.atan2(h-.1,.72);p.push(P(BOX(Math.hypot(.72,h-.1),.05,.025),'#3b4049',xc,(y0+y1)/2,z,0,0,a),P(BOX(Math.hypot(.72,h-.1),.05,.025),'#3b4049',xc,(y0+y1)/2,z,0,0,-a));
   p.push(P(BOX(.08,.08,.035),'#22252a',xc,(y0+y1)/2,z+s*.01))}
  /* engrenagem e plaqueta no centro */
  gearEmblem(p,-.375,(y0+y1)/2+.05,s*(Wd/2+.075),.17,cM,'z');
  p.push(P(BOX(.46,.22,.03),cM,.375,(y0+y1)/2+.05,s*(Wd/2+.07)),P(BOX(.4,.16,.035),'#5a3a22',.375,(y0+y1)/2+.05,s*(Wd/2+.075)));
  for(const dx of[-.18,.18])p.push(P(BOX(.03,.03,.04),'#22252a',.375+dx,(y0+y1)/2+.12,s*(Wd/2+.085)));
  /* cantoneiras */
  for(const sx of[1,-1])for(const y of[y0+.1,y1-.1])p.push(P(BOX(.2,.2,.03),'#3b4049',sx*(L/2-.08),y,s*(Wd/2+.07)));
  /* tubo de freio de cobre sob a caixa */
  p.push(P(CYL(.025,.025,L,6),COPPER,0,.78,s*.5,0,0,H2))}
 /* pá e lampião pendurados na ponta */
 p.push(P(CYL(.02,.02,.8,5),'#8a5a34',L/2+.07,1.3,.15,0,0,.12),P(BOX(.03,.22,.18),'#4a4f58',L/2+.1,.86,.17,0,0,.12));
 /* sacos de carga e corda */
 p.push(P(SPH(.17,8,6),'#c9b48a',-1.42,y1+.12,.42,0,0,0,1,.7,1),P(SPH(.15,8,6),'#b8a27a',-1.42,y1+.1,-.4,0,0,0,1,.7,1),P(TOR(.14,.04,5,12),'#a88a5a',1.42,y1+.08,.4,H2,0,0));}
function buildLoco(){
 const g=new THREE.Group(),wheels=[],[cB,cT,cC,cC2,cR,cM]=skinC(),p=[];
 const BY=1.38,BR=.55;
 /* chassi, estrados e para-choques */
 p.push(P(BOX(3.5,.22,1.06),DARK,0,.66,0),P(BOX(3.3,.12,.08),cT,0,.74,.55),P(BOX(3.3,.12,.08),cT,0,.74,-.55));
 for(const s of[1,-1]){p.push(P(BOX(2.5,.05,.26),DARK2,.4,.93,s*.72),P(BOX(2.5,.1,.03),cT,.4,.87,s*.86),P(BOX(2.5,.025,.03),cM,.4,.95,s*.86));
  for(const x of[-.7,.1,.9,1.55])p.push(P(BOX(.05,.12,.05),DARK,x,.82,s*.78))}
 p.push(P(BOX(.12,.32,1.7),cT,1.8,.66,0),P(BOX(.13,.05,1.72),cM,1.8,.84,0));
 for(const s of[1,-1])p.push(P(CYL(.09,.09,.16,10),DARK,1.92,.66,s*.55,0,0,H2),P(CYL(.13,.13,.04,10),STEEL,2.01,.66,s*.55,0,0,H2));
 /* limpa-trilhos */
 for(let i=0;i<9;i++){const z=lerp(-.68,.68,i/8),d=Math.abs(z);p.push(P(BOX(.06,.5,.06),i%2?cT:DARK2,2.04+(.68-d)*.25,.38,z,0,0,.6))}
 p.push(P(BOX(.08,.06,1.5),DARK,1.9,.58,0),P(BOX(.06,.06,.5),DARK,2.22,.18,0));
 /* cilindros a vapor, sala de válvulas e guias da cruzeta */
 for(const s of[1,-1]){const z=s*.84;
  p.push(P(CYL(.2,.2,.5,14),DARK2,1.6,.42,z,0,0,H2),P(CYL(.215,.215,.05,14),cM,1.37,.42,z,0,0,H2),P(CYL(.215,.215,.05,14),cM,1.83,.42,z,0,0,H2),
   P(BOX(.44,.18,.24),cB,1.6,.69,z*.98),P(BOX(.46,.03,.26),cM,1.6,.79,z*.98),P(BOX(.62,.03,.03),STEEL,1.05,.5,z+s*.02),P(BOX(.62,.03,.03),STEEL,1.05,.34,z+s*.02),
   P(CYL(.035,.035,.22,6),cM,1.86,.26,z,0,0,.5));
  }
 /* caldeira com cintas e rebites */
 p.push(P(CYL(BR,BR,1.92,20),cB,.44,BY,0,0,0,H2));
 for(const x of[-.42,.2,.8,1.36]){p.push(P(CYL(BR+.018,BR+.018,.06,20),cM,x,BY,0,0,0,H2));ringRivets(p,14,x+.05,BY,BR+.01,DARK2)}
 for(const s of[1,-1]){p.push(P(CYL(.025,.025,1.95,6),cM,.48,BY+.12,s*(BR+.08),0,0,H2));for(const x of[-.3,.48,1.25])p.push(P(BOX(.03,.12,.03),cM,x,BY+.1,s*(BR+.04)));
  p.push(P(CYL(.035,.035,1.7,6),'#8a5a34',.5,1.0,s*.47,0,0,H2),P(CYL(.04,.04,.5,6),cM,-.1,1.1,s*.52,0,0,.4))}
 /* bomba de ar e tubulação */
 p.push(P(CYL(.12,.12,.42,10),DARK2,.9,1.14,-.66),P(CYL(.13,.13,.05,10),cM,.9,1.36,-.66),P(CYL(.13,.13,.05,10),cM,.9,.94,-.66),P(CYL(.03,.03,.5,6),cM,1.15,1.12,-.6,0,0,H2));
 /* caixa de fumaça, porta e berço */
 p.push(P(CYL(.58,.58,.44,20),DARK2,1.6,BY,0,0,0,H2),P(BOX(.5,.44,.95),DARK2,1.56,.98,0),P(CYL(.6,.6,.04,20),DARK,1.39,BY,0,0,0,H2));
 ringRivets(p,16,1.78,BY,.55,'#4a4f58');
 p.push(P(CYL(.48,.48,.05,20),'#3b4049',1.84,BY,0,0,0,H2),P(TOR(.48,.025,4,22),cM,1.86,BY,0,0,H2,0),P(CYL(.08,.08,.1,10),cM,1.88,BY,0,0,0,H2),
  P(BOX(.03,.04,.62),STEEL,1.88,BY,0),P(BOX(.03,.62,.04),STEEL,1.88,BY,0,0,0,0),P(BOX(.04,.06,.3),cM,1.87,BY+.3,.18),P(BOX(.04,.06,.3),cM,1.87,BY-.3,.18),
  P(CYL(.15,.15,.03,16),cT,1.89,BY-.18,0,0,0,H2),P(TOR(.15,.015,3,16),cM,1.9,BY-.18,0,0,H2,0));
 /* chaminé com coroa */
 p.push(P(CYL(.22,.26,.14,14),DARK,1.48,BY+.6,0),P(CYL(.16,.2,.5,14),DARK2,1.48,BY+.9,0),P(CYL(.3,.16,.2,14),DARK2,1.48,BY+1.24,0),P(CYL(.31,.31,.05,14),cM,1.48,BY+1.35,0),
  P(CYL(.22,.22,.02,14),'#16181c',1.48,BY+1.38,0));
 /* farol */
 p.push(P(BOX(.26,.26,.28),DARK,1.9,BY+.72,0),P(CYL(.12,.12,.05,14),cM,2.04,BY+.72,0,0,0,H2),P(BOX(.32,.04,.34),cM,1.9,BY+.87,0),P(CYL(.04,.06,.1,8),DARK,1.9,BY+.94,0),
  P(BOX(.14,.1,.1),DARK,1.86,BY+.57,0));
 /* domos: vapor (latão) e areia, sino, apito e válvulas */
 p.push(P(CYL(.25,.3,.26,16),cM,.66,BY+.58,0),P(HSPH(.25,16,8),cM,.66,BY+.71,0,0,0,0,1,.8,1),P(CYL(.04,.04,.06,8),'#e8e0c8',.66,BY+.92,0),
  P(CYL(.2,.24,.2,14),cB,-.02,BY+.56,0),P(HSPH(.2,14,7),cB,-.02,BY+.66,0,0,0,0,1,.75,1),P(CYL(.06,.06,.06,10),cM,-.02,BY+.82,0),
  P(BOX(.04,.3,.04),cM,1.08,BY+.68,.17),P(BOX(.04,.3,.04),cM,1.08,BY+.68,-.17),P(BOX(.05,.04,.4),cM,1.08,BY+.84,0),P(BOX(.2,.1,.3),cB,1.08,BY+.55,0),
  P(CYL(.035,.05,.2,8),cM,-.4,BY+.62,.12),P(CYL(.07,.035,.07,8),cM,-.4,BY+.75,.12),P(CYL(.04,.04,.16,8),cM,-.32,BY+.6,-.14),P(CYL(.04,.04,.16,8),cM,-.42,BY+.6,-.14));
 for(const s of[1,-1])for(const x of[-.02])p.push(P(CYL(.025,.025,.62,6),cM,x+s*.05,BY+.2,s*.34,s*.55,0,0));
 /* cabine */
 const CX=-1.07,CL=1.12,FY=.95,RY=2.18;
 p.push(P(BOX(CL+.04,.1,1.56),cC2,CX,FY,0),P(BOX(.08,RY-FY,1.52),cC,CX+CL/2,(RY+FY)/2,0));
 for(const s of[1,-1]){const z=s*.76;
  p.push(P(BOX(CL,.6,.06),cC,CX,FY+.3,z),P(BOX(CL+.02,.07,.09),cC2,CX,FY+.62,z),P(BOX(CL,.16,.06),cC,CX,RY-.1,z),
   P(BOX(.13,.5,.06),cC,CX+CL/2-.065,FY+.9,z),P(BOX(.1,.5,.06),cC,CX-.08,FY+.9,z),P(BOX(.14,.5,.06),cC,CX-CL/2+.07,FY+.9,z),
   P(BOX(.4,.04,.08),cC2,CX-.33,FY+.66,z),P(BOX(.42,.03,.02),'#d8d2c4',CX-.33,FY+.72,z+s*.03),P(BOX(.3,.16,.02),cM,CX+.06,FY+.32,z+s*.035),P(BOX(.2,.06,.025),cC2,CX+.06,FY+.32,z+s*.045));
  rivets(p,7,CX-CL/2+.08,CX+CL/2-.08,FY+.08,z+s*.035,cC2,.03);rivets(p,7,CX-CL/2+.08,CX+CL/2-.08,FY+.54,z+s*.035,cC2,.03);
  p.push(P(BOX(.06,.5,.04),cM,CX-CL/2-.02,FY+.25,s*.82),P(BOX(.26,.04,.22),DARK,CX-CL/2-.03,.62,s*.72),P(BOX(.26,.04,.22),DARK,CX-CL/2-.03,.4,s*.72))}
 /* teto arqueado com respiro e calhas */
 p.push(P(BOX(CL+.32,.08,.9),cR,CX,RY+.06,0),P(BOX(CL+.32,.08,.42),cR,CX,RY-.02,.62,.3,0,0),P(BOX(CL+.32,.08,.42),cR,CX,RY-.02,-.62,-.3,0,0),
  P(BOX(CL+.34,.04,.06),cC2,CX,RY-.1,.84),P(BOX(CL+.34,.04,.06),cC2,CX,RY-.1,-.84),P(CYL(.06,.06,.12,8),DARK,CX-.5,RY+.14,-.25));
 /* parede de trás, carvoeira e engate */
 p.push(P(BOX(.08,RY-FY,1.52),cC,CX-CL/2,(RY+FY)/2,0),P(BOX(.32,.56,1.46),cC2,-1.79,1.2,0),P(BOX(.34,.05,1.48),cM,-1.79,1.49,0));
 for(const [x,z,r] of[[-1.79,.3,.16],[-1.75,-.25,.18],[-1.83,0,.2],[-1.8,.52,.12],[-1.76,-.5,.13]])p.push(P(DOD(r),'#1c1d22',x,1.54,z));
 p.push(P(BOX(.12,.3,1.6),cT,-1.9,.66,0),P(BOX(.2,.1,.12),DARK,-2.0,.66,0),P(BOX(.06,.16,.16),DARK,-2.08,.66,0));
 /* interior: frente da fornalha, alavancas e maquinista */
 p.push(P(BOX(.12,.7,.8),DARK,CX+CL/2-.1,FY+.42,0),P(BOX(.04,.05,.36),cM,CX+CL/2-.17,FY+.66,0),P(CYL(.05,.05,.04,10),'#e8e8e8',CX+CL/2-.16,FY+.9,.22,0,0,H2),
  P(BOX(.04,.4,.04),cM,CX+.36,FY+.4,-.22,0,0,.4),P(SPH(.04,6,4),'#c43c32',CX+.28,FY+.58,-.22));
 locoExtra(p,cB,cT,cC,cC2,cR,cM);
 const body=mesh(M(p),MAT.ch,true,true);g.add(body);
 /* vidros (mudam de cor à noite), fogo da fornalha e lente do farol */
 const gl=[];for(const s of[1,-1]){gl.push(P(BOX(.36,.42,.02),'#fff',CX-CL/2+.32,FY+.9,s*.76),P(CYL(.12,.12,.1,12),'#fff',CX+CL/2,FY+.95,s*.42,0,0,H2))}
 g.add(new THREE.Mesh(M(gl),WINM));
 const fire=new THREE.Mesh(M([P(BOX(.03,.2,.3),'#fff',CX+CL/2-.165,FY+.36,0),P(BOX(.03,.08,.36),'#fff',CX+CL/2-.165,FY+.22,0)]),FIREM());g.add(fire);
 const lens=mesh(M([P(CYL(.1,.1,.04,14),'#fff6c0',0,0,0,0,0,H2)]),MAT.glow,false);lens.position.set(2.06,BY+.72,0);g.add(lens);
 /* sino (balança na partida) */
 const bell=new THREE.Group();bell.position.set(1.08,BY+.82,0);g.add(bell);
 bell.add(mesh(M([P(CYL(.06,.13,.16,12),cM,0,-.12,0),P(CYL(.13,.13,.02,12),'#c8901a',0,-.2,0),P(SPH(.03,6,4),DARK,0,-.22,0)])));
 /* rodas: guia, motrizes (com pinos) e traseira */
 addAxle(g,wheels,1.45,.24,.56,cT);addAxle(g,wheels,-1.5,.27,.66,cT);
 const RP=.2,D1=.5,D2=-.47,DR=.43;const dA=addAxle(g,wheels,D1,DR,.72,cT,{pin:RP});addAxle(g,wheels,D2,DR,.72,cT,{pin:RP});
 /* bielas: acoplamento, principal e haste do pistão, uma por lado */
 const rodM=new THREE.MeshLambertMaterial({color:0xd4d8de,flatShading:true});const side=[];
 for(const s of[1,-1]){const z=s*.84;
  const cpl=mesh(M([P(BOX(D1-D2+.14,.07,.04),STEEL,0,0,0),P(CYL(.06,.06,.06,8),STEEL,(D1-D2)/2,0,0,H2),P(CYL(.06,.06,.06,8),STEEL,-(D1-D2)/2,0,0,H2)]),rodM);cpl.position.z=z+s*.02;g.add(cpl);
  const mn=mesh(M([P(BOX(1,.08,.04),'#e2e5ea',.5,0,0),P(CYL(.065,.065,.07,8),STEEL,0,0,0,H2),P(BOX(.1,.12,.06),STEEL,1,0,0)]),rodM);mn.position.z=z+s*.06;g.add(mn);
  const ch=mesh(M([P(BOX(.14,.12,.1),'#9aa1aa',0,0,0),P(CYL(.025,.025,.5,6),STEEL,.3,0,0,0,0,H2)]),rodM);ch.position.z=z+s*.02;g.add(ch);
  side.push({s,cpl,mn,ch})}
 const LR=.62,CYY=.42;let bellA=0,bellV=0,lastV=0,t=0,rev=0;
 function anim(dist,dt){t+=dt;const th=-dist/DR;
  for(const S of side){const ph=th+(S.s>0?0:H2),px=Math.cos(ph)*RP,py=Math.sin(ph)*RP;
   S.cpl.position.set((D1+D2)/2+px,DR+py,S.cpl.position.z);
   const ax=D1+px,ay=DR+py,dy=CYY-ay,cx=ax+Math.sqrt(Math.max(.01,LR*LR-dy*dy));
   S.mn.position.set(ax,ay,S.mn.position.z);S.mn.rotation.z=Math.atan2(dy,cx-ax);S.mn.scale.x=Math.hypot(cx-ax,dy);
   S.ch.position.set(cx,CYY,S.ch.position.z)}
  const v=G.v||0,rv=Math.floor(-th/Math.PI);if(rv!==rev){rev=rv;if(v>.2&&v<9&&G.state==='play'&&Math.random()<.85){const o=cyl[rv&1];o.getWorldPosition(_v);const c=G.cars[0];
   SSM.emit(_v.x,_v.y,_v.z,(c?c.nx:0)*(rv&1?-1:1)*R(.6,1.4)+R(-.3,.3),R(.2,.7),(c?c.nz:0)*(rv&1?-1:1)*R(.6,1.4)+R(-.3,.3),R(.5,.8),R(.25,.35),R(.9,1.3),'#f4f2ee',.55,{drag:2.2,grav:-.6,fin:.1})}}
if(v>.4&&lastV<=.4)bellV+=3.2;lastV=v;bellV+=(-bellA*40-bellV*1.6)*dt;bellA+=bellV*dt;bell.rotation.x=bellA*.5;
  const f=.75+.25*Math.sin(t*13)*Math.sin(t*7.3+1);fire.material.color.setRGB(1,.45+.2*f,.12*f)}
 const slots=[mkSlot(g,CX,RY+.1,0)];
 const chim=new THREE.Object3D();chim.position.set(1.48,BY+1.4,0);g.add(chim);
 const cyl=[new THREE.Object3D(),new THREE.Object3D()];cyl[0].position.set(1.9,.3,.84);cyl[1].position.set(1.9,.3,-.84);g.add(...cyl);
 const cyl0=cyl;anim(0,0);
 return{g,body,wheels,slots,len:3.8,half:1.95,chim,lamp:lens,anim,cyl,dA}}
function buildWagon(){
 const g=new THREE.Group(),wheels=[],[,cT,,,,cM]=skinC(),p=[];
 const PL=['#9a6438','#a46d3f','#8e5c33','#a06a3c'];
 /* estrutura e truques */
 p.push(P(BOX(3.3,.2,1.0),DARK,0,.66,0),P(BOX(3.3,.1,.06),cT,0,.66,.53),P(BOX(3.3,.1,.06),cT,0,.66,-.53));
 for(const x of[-1.04,1.04]){p.push(P(BOX(.3,.14,1.1),DARK2,x,.56,0));
  for(const s of[1,-1]){const z=s*.74;p.push(P(BOX(1.0,.1,.06),DARK,x,.38,z),P(BOX(.56,.06,.06),DARK,x,.5,z),P(BOX(.06,.26,.07),DARK,x-.33,.4,z,0,0,.5),P(BOX(.06,.26,.07),DARK,x+.33,.4,z,0,0,-.5));
   for(const dx of[-.36,.36])p.push(P(BOX(.15,.14,.1),'#4a4f58',x+dx,.3,z+s*.01),P(BOX(.08,.03,.11),cM,x+dx,.38,z+s*.01));
   for(let i=0;i<3;i++)p.push(P(CYL(.05,.05,.03,8),'#b8bcc4',x,.43+i*.04,z))}}
 /* para-choques, engates */
 for(const sx of[1,-1]){p.push(P(BOX(.1,.28,1.38),cT,sx*1.68,.68,0),P(BOX(.2,.08,.1),DARK,sx*1.82,.66,0));
  for(const s of[1,-1])p.push(P(CYL(.07,.07,.12,8),DARK,sx*1.78,.7,s*.5,0,0,H2),P(CYL(.1,.1,.03,10),STEEL,sx*1.85,.7,s*.5,0,0,H2))}
 /* caixa de madeira: tábuas, montantes de ferro e rebites */
 const L=3.16,Wd=1.36,y0=.82,y1=1.78,nP=5,ph=(y1-y0)/nP;
 p.push(P(BOX(L,.08,Wd),'#6b4a2e',0,y0-.02,0));
 for(let i=0;i<nP;i++){const y=y0+ph*(i+.5),c=PL[i%4];
  for(const s of[1,-1])p.push(P(BOX(L,ph-.025,.07),c,0,y,s*Wd/2));
  for(const sx of[1,-1])p.push(P(BOX(.07,ph-.025,Wd),PL[(i+1)%4],sx*L/2,y,0))}
 for(const s of[1,-1]){for(const x of[-1.5,-.75,0,.75,1.5]){p.push(P(BOX(.08,y1-y0+.06,.05),'#3b4049',x,(y0+y1)/2,s*(Wd/2+.04)));
   for(let i=0;i<4;i++)p.push(P(BOX(.03,.03,.03),'#22252a',x,lerp(y0+.12,y1-.12,i/3),s*(Wd/2+.07)))}
  p.push(P(BOX(L+.06,.07,.1),'#3b4049',0,y0+.04,s*(Wd/2+.03)),P(BOX(L+.1,.08,.12),'#5a3a22',0,y1+.02,s*(Wd/2)))}
 for(const sx of[1,-1]){p.push(P(BOX(.12,.08,Wd+.1),'#5a3a22',sx*L/2,y1+.02,0));for(const s of[1,-1])p.push(P(BOX(.1,y1-y0+.1,.1),'#3b4049',sx*L/2,(y0+y1)/2,s*Wd/2))}
 /* minério e ouro dentro */
 for(const [x,z,r] of[[-1.42,.25,.28],[-1.38,-.3,.26],[0,.24,.3],[0,-.26,.3],[1.42,.05,.28],[-.8,0,.5],[.8,0,.5]])p.push(P(DOD(r),pick(['#7d6a55','#6f5d4a','#86725c']),x,y1-(Math.abs(x)>.5&&Math.abs(x)<1?.3:.12),z,R(0,3),R(0,3),0,1,.7,1));
 for(let i=0;i<22;i++){const x=pick([R(-.26,.26),R(-.26,.26),R(1.32,1.5),R(-1.5,-1.32)]);p.push(P(ICO(R(.09,.16),0),pick(['#ffd03a','#f0b93a','#ffe27a']),x,y1+R(.04,.16),R(-.55,.55),R(0,3),R(0,3),0))}
 for(let i=0;i<5;i++)p.push(P(CYL(.12,.12,.03,10),'#ffc531',R(-.2,.2),y1+.2+i*.035,R(-.3,.3),R(-.3,.3),0,R(-.3,.3)));
 /* plataformas giratórias das torres */
 for(const x of[-.8,.8]){p.push(P(BOX(.95,.07,Wd+.08),'#6b4a2e',x,y1+.08,0),P(CYL(.5,.5,.06,16),'#4a4f58',x,y1+.14,0),P(TOR(.5,.03,4,20),cM,x,y1+.17,0,H2,0,0));
  for(let i=0;i<8;i++){const a=i/8*TAU;p.push(P(BOX(.04,.04,.04),'#22252a',x+Math.cos(a)*.42,y1+.18,Math.sin(a)*.42))}}
 /* freio de mão e escadinha */
 p.push(P(CYL(.025,.025,.6,6),DARK,-L/2-.05,y1+.05,.45),P(TOR(.13,.02,4,14),cM,-L/2-.05,y1+.36,.45,H2,0,0),P(BOX(.02,.02,.26),DARK,-L/2-.05,y1+.36,.45));
 for(let i=0;i<4;i++)p.push(P(BOX(.03,.03,.3),'#4a4f58',L/2+.05,y0+.12+i*.22,-.4));
 wagonExtra(p,cT,cM);
 const body=mesh(M(p),MAT.ch,true,true);g.add(body);
 for(const x of[-1.4,-.68,.68,1.4])addAxle(g,wheels,x,.3,.66,cT);
 const tail=new THREE.Group();tail.position.set(-L/2-.1,y1-.18,.5);tail.visible=false;g.add(tail);
 tail.add(mesh(M([P(BOX(.16,.22,.16),DARK,0,0,0),P(BOX(.2,.03,.2),cM,0,.13,0),P(TOR(.06,.015,3,8),DARK,0,.2,0),P(BOX(.06,.06,.2),DARK,.1,-.05,0)])));
 const tl=mesh(M([P(CYL(.06,.06,.03,10),'#ff3a2a',-.09,0,0,0,0,H2)]),MAT.glow,false);tail.add(tl);const th=halo(1.6,HALOR);th.position.set(-.3,0,0);tail.add(th);
 const slots=[mkSlot(g,.8,y1+.18,0),mkSlot(g,-.8,y1+.18,0)];
 return{g,body,wheels,slots,len:3.8,half:1.72,tail}}
/* ================= modelos importados (Kenney, Quaternius — CC0) ================= */
const AS={props:{},chars:{},ok:false,geo:{}};
/* h: altura-alvo; ry: giro para olhar para +Z; lift: altura do voo/nado; spd: velocidade da animação de corrida */
const CHD={
 goblin:{h:1.75,spd:1.15},bat:{h:1.05,lift:0},drake:{h:1.9},bomber:{h:1.05,spd:1.2,ry:-Math.PI/2},wolf:{h:1.35,spd:1.9,ry:-Math.PI/2},
 thrower:{h:1.45},shield:{h:1.25},salam:{h:1.45},mole:{h:1.6},brute:{h:2.55,spd:.8},shaman:{h:1.45},
 vulture:{h:1.3},spider:{h:.8,spd:1.6},king:{h:2.3,spd:.8},sgolem:{h:3.6,spd:.7},yeti:{h:2.4,spd:.8},golem:{h:3.2},
 piranha:{h:.75,len:1.3},shark:{h:1.2,len:3.2}};
function _gl(u){return new Promise((res,rej)=>new window.GLTFLoader().load(u,res,undefined,rej))}
async function loadAssets(prog){
 if(typeof window.GLTFLoader!=='function')return;
 const keys=Object.keys(CHD);let n=0;const tot=keys.length+1;const step=()=>prog&&prog(++n/tot);
 const jobs=[_gl('models/props.glb').then(g=>{let r=g.scene;while(r.children.length===1&&!r.children[0].isMesh)r=r.children[0];for(const c of r.children)AS.props[c.name]=c;step()}).catch(e=>console.warn('props',e))];
 for(const k of keys)jobs.push(_gl('models/e_'+k+'.glb').then(g=>{AS.chars[k]=prepChar(k,g);step()}).catch(e=>{console.warn('modelo',k,e);step()}));
 await Promise.all(jobs);AS.ok=!!AS.props['tree_default']}

/* ---------- geometria estática: peças assadas com cor por vértice ---------- */
const _am=new THREE.Matrix4(),_am2=new THREE.Matrix4();
/* devolve uma geometria só (sem índice, posição+cor) com escala s e giro ry; recol(r,g,b,y) pode trocar a cor */
function ageo(name,o={}){const g=AS.props[name];if(!g)return null;const s=o.s||1,ry=o.ry||0;g.updateMatrixWorld(true);
 _am.compose(_v.set(0,0,0),_q.setFromEuler(_e.set(0,ry,0)),_s.set(s,s,s));if(o.y)_am.premultiply(_am2.makeTranslation(0,o.y,0));
 const parts=[];g.traverse(m=>{if(!m.isMesh)return;if(o.only&&!o.only(m.name))return;if(o.skip&&o.skip(m.name))return;
  const src=m.geometry,pa=src.attributes.position,ca=src.attributes.color,idx=src.index,cnt=idx?idx.count:pa.count;
  const pos=new Float32Array(cnt*3),col=new Float32Array(cnt*3);_am2.copy(g.matrixWorld).invert().multiply(m.matrixWorld).premultiply(_am);
  for(let i=0;i<cnt;i++){const k=idx?idx.getX(i):i;_v.fromBufferAttribute(pa,k).applyMatrix4(_am2);pos[i*3]=_v.x;pos[i*3+1]=_v.y;pos[i*3+2]=_v.z;
   let r=ca?ca.getX(k):1,gg=ca?ca.getY(k):1,b=ca?ca.getZ(k):1;if(o.recol){const c=o.recol(r,gg,b,_v.y,m.name);r=c[0];gg=c[1];b=c[2]}col[i*3]=r;col[i*3+1]=gg;col[i*3+2]=b}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('color',new THREE.BufferAttribute(col,3));parts.push(G)});
 if(!parts.length)return null;const G=M(parts);if(o.snow)snowCap(G,o.snow);return G}
/* neve no topo: faces viradas para cima ficam brancas */
function snowCap(G,k=1){const p=G.attributes.position,c=G.attributes.color,n=G.attributes.normal;G.computeBoundingBox();const y0=G.boundingBox.min.y,y1=G.boundingBox.max.y;
 for(let i=0;i<p.count;i+=3){const ny=(n.getY(i)+n.getY(i+1)+n.getY(i+2))/3,hy=(p.getY(i)-y0)/((y1-y0)||1);if(ny>.55-.25*k&&hy>.12){const w=Math.min(1,(ny-.3)*2.2)*k;
  for(let q=i;q<i+3;q++)c.setXYZ(q,lerp(c.getX(q),.95,w),lerp(c.getY(q),.97,w),lerp(c.getZ(q),1,w))}}return G}
const hsl0={h:0,s:0,l:0};
/* tinge cores claras/escuras mantendo o desenho do modelo */
const tintTo=(hex,keepL=1)=>{const t=new THREE.Color(hex);return(r,g,b)=>{_c.setRGB(r,g,b).getHSL(hsl0);const L=hsl0.l;_c.copy(t).getHSL(hsl0);_c.setHSL(hsl0.h,hsl0.s,keepL?clamp(hsl0.l*(L/.5),0,1):hsl0.l);return[_c.r,_c.g,_c.b]}};

/* ---------- trem Kenney ---------- */
const KSC=1.42;
function _paintMap(sk,wag){const P=new THREE.Color(sk[0]),P2=new THREE.Color(sk[2]),T=new THREE.Color(sk[5]);
 return(r,g,b,y,nm)=>{_c.setRGB(r,g,b).getHSL(hsl0);const {h,s,l}=hsl0;
  if(s>.32&&l>.18&&l<.85){/* pintura do modelo → cor da pintura (amarelos viram o friso) */const base=(h>.07&&h<.18)?T:P;base.getHSL(hsl0);_c.setHSL(hsl0.h,hsl0.s,clamp(hsl0.l*(l/.48),0,.92));return[_c.r,_c.g,_c.b]}
  if(wag&&s<.32&&l>.4&&l<.62){/* chapas laterais do vagão → madeira escura pintada */_c.set(sk[4]).getHSL(hsl0);_c.setHSL(hsl0.h,Math.min(.55,hsl0.s),clamp(.3*(l/.5),0,.6));return[_c.r,_c.g,_c.b]}
  if(s<.32){/* cinzas lilases do kit → ferro neutro */const L=l*.92;return[L*1.02,L*.99,L*.96]}
  return[r,g,b]}}
function kCar(name,recol){const g=AS.props[name];const out={wheels:[],cargo:null};const ry=Math.PI/2;
 out.body=ageo(name,{s:KSC,ry,skip:n=>/^wheel|^cargo/.test(n),recol});
 g.updateMatrixWorld(true);
 for(const m of g.children){const nm=m.name;if(!/^wheel/.test(nm))continue;
  const geo=ageo(name,{s:KSC,ry,only:n=>n===nm,recol});_v.copy(m.position).multiplyScalar(KSC).applyAxisAngle(_v2.set(0,1,0),ry);geo.translate(-_v.x,-_v.y,-_v.z);
  geo.computeBoundingBox();const r=(geo.boundingBox.max.y-geo.boundingBox.min.y)/2;out.wheels.push({geo,p:_v.clone(),r})}
 const cg=g.children.find(c=>/^cargo/.test(c.name));if(cg)out.cargo=ageo(name,{s:KSC,ry,only:n=>n===cg.name});
 out.body.computeBoundingBox();out.bb=out.body.boundingBox.clone();return out}
/* altura do topo da malha perto de (x,z) */
function topAt(geo,x,z,r=.25){const p=geo.attributes.position;let y=-1e9;for(let i=0;i<p.count;i++){if(Math.abs(p.getX(i)-x)<r&&Math.abs(p.getZ(i)-z)<r)y=Math.max(y,p.getY(i))}
 /* telhado liso sem vértices perto do ponto: procura o triângulo que cobre (x,z) */
 const ix=geo.index,n=ix?ix.count:p.count,vi=k=>ix?ix.getX(k):k;
 for(let k=0;k+2<n;k+=3){const a=vi(k),b=vi(k+1),c=vi(k+2),ax=p.getX(a),az=p.getZ(a),bx=p.getX(b),bz=p.getZ(b),cx=p.getX(c),cz=p.getZ(c);
  const d=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(Math.abs(d)<1e-9)continue;const l1=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/d,l2=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/d,l3=1-l1-l2;
  if(l1>=-1e-4&&l2>=-1e-4&&l3>=-1e-4)y=Math.max(y,l1*p.getY(a)+l2*p.getY(b)+l3*p.getY(c))}
 return y>-1e8?y:1.6}

/* ---------- detalhes extras do trem (limpa-trilhos, sino, bielas, ferragens) ---------- */
const KBR='#c8901a',KI='#2b2e35',KI2='#3a3f48';
function locoDetGeo(K){if(K.det)return K.det;const PI=Math.PI,L=[],F=K.front;
 /* limpa-trilhos */
 L.push(P(BOX(.12,.12,1.3),'#8a2a22',F+.02,.5,0),P(BOX(.08,.07,1.1),KI,F+.42,.07,0));
 for(let z=-.5;z<=.51;z+=.2)L.push(P(BOX(.52,.05,.05),KI2,F+.22,.28,z,0,0,-.78));
 L.push(P(BOX(.1,.08,1.3),KBR,F+.02,.58,0));
 /* cilindros dos pistões */
 for(const z of[-.74,.74])L.push(P(CYL(.16,.16,.5,12),KI2,F-.45,.42,z,0,0,PI/2),P(CYL(.18,.18,.05,12),KBR,F-.2,.42,z,0,0,PI/2),P(CYL(.18,.18,.05,12),KBR,F-.7,.42,z,0,0,PI/2),P(BOX(.36,.05,.05),'#9aa0a8',F-.95,.42,z));
 /* domo, sino e apito */
 L.push(P(CYL(.16,.2,.2,12),KBR,.72,2.04,0),P(SPH(.16,12,8),KBR,.72,2.14,0,0,0,0,1,.6,1));
 L.push(P(BOX(.05,.2,.05),KI,.38,2.04,-.12),P(BOX(.05,.2,.05),KI,.38,2.04,.12),P(BOX(.05,.05,.3),KI,.38,2.15,0),P(CYL(.06,.13,.15,10),KBR,.38,2.03,0));
 /* corrimãos ao longo da caldeira */
 for(const z of[-.66,.66]){L.push(P(BOX(1.2,.03,.03),KBR,.88,1.62,z));for(const x of[.35,.88,1.42])L.push(P(BOX(.03,.1,.03),KBR,x,1.57,z))}
 /* faixas de latão na caldeira */
 for(const x of[.42,1.0,1.38])L.push(P(BOX(.05,.04,1.2),KBR,x,1.96,0));
 /* caixa do farol */
 L.push(P(BOX(.26,.3,.34),KI2,F-.08,K.lampY,0),P(BOX(.3,.05,.38),KBR,F-.08,K.lampY+.17,0));
 /* engate traseiro e degraus da cabine */
 L.push(P(BOX(.26,.12,.14),KI,-1.97,.42,0),P(CYL(.05,.05,.1,8),KBR,-2.08,.42,0,0,0,PI/2));
 for(const z of[-.86,.86])L.push(P(BOX(.3,.04,.16),KI,-1.55,.42,z),P(BOX(.3,.04,.16),KI,-1.55,.18,z),P(BOX(.03,.5,.03),KBR,-1.88,1.2,z*.97),P(BOX(.03,.5,.03),KBR,-.14,1.2,z*.97));
 /* molas sobre as rodas */
 for(const z of[-.66,.66])for(const x of[-.98,-.13])L.push(P(BOX(.42,.06,.08),KI,x,.86,z),P(BOX(.3,.05,.08),KI,x,.8,z));
 return K.det=M(L)}
function crewGeo(){if(crewGeo.g)return crewGeo.g;const L=[];
 L.push(P(BOX(.26,.3,.2),'#3d5a8a',0,0,0),P(SPH(.11,10,8),'#e8b48a',0,.25,0),P(CYL(.12,.12,.06,10),'#2b2e35',0,.36,0),P(CYL(.08,.11,.07,10),'#2b2e35',0,.4,0),P(BOX(.24,.04,.05),'#d24b3c',0,.14,.0));
 return crewGeo.g=M(L)}
function wagonDetGeo(K){if(K.det)return K.det;const PI=Math.PI,L=[],x0=K.bb.min.x,x1=K.bb.max.x,zs=K.bb.max.z,yt=K.top;
 for(const z of[-zs-.015,zs+.015]){for(const x of[-1.25,-.42,.42,1.25]){L.push(P(BOX(.07,yt-.62,.02),KI,x,(yt+.62)/2,z));for(const y of[.8,1.2,1.6])L.push(P(BOX(.04,.04,.03),KBR,x,y,z))}
  L.push(P(BOX(x1-x0-.3,.05,.025),KBR,0,yt-.06,z),P(BOX(x1-x0-.3,.05,.025),KI,0,.66,z));
  for(const x of[-.85,.85])L.push(P(BOX(.5,.06,.07),KI,x,.6,z*.8),P(BOX(.36,.05,.07),KI,x,.54,z*.8),P(BOX(.06,.2,.07),KI2,x-.27,.52,z*.8),P(BOX(.06,.2,.07),KI2,x+.27,.52,z*.8))}
 /* engates nas duas pontas */
 for(const [x,sg] of[[x0,-1],[x1,1]])L.push(P(BOX(.22,.12,.14),KI,x+sg*.06,.42,0),P(CYL(.05,.05,.1,8),KBR,x+sg*.17,.42,0,0,0,PI/2));
 /* roda de freio e escada */
 L.push(P(CYL(.025,.025,.5,6),KI,x1+.04,1.4,-.45),P(TOR(.12,.02,4,14),KBR,x1+.06,1.62,-.45,0,PI/2,0));
 for(const z of[.42,.72])L.push(P(BOX(.03,1.0,.03),KI,x0-.03,1.2,z));for(let y=.85;y<1.7;y+=.2)L.push(P(BOX(.03,.03,.3),KI,x0-.03,y,.57));
 return K.det=M(L)}
function rodSet(g,K){/* bielas animadas: ligam as rodas motrizes e o pistão */
 const dr=K.wheels.filter(w=>w.r>.3).sort((a,b)=>a.p.x-b.p.x);if(dr.length<2)return null;const xa=dr[0].p.x,xb=dr[dr.length-1].p.x,yc=dr[0].p.y,F=K.front;
 const cg=M([P(BOX(xb-xa+.16,.06,.04),'#9aa0a8',0,0,0)]),mg=M([P(BOX(1,.07,.04),'#b8bec6',.5,0,0),P(CYL(.05,.05,.06,8),KBR,0,0,0,Math.PI/2,0,0)]);
 const S=[];for(const sd of[-1,1]){const c=mesh(cg),m=mesh(mg);c.castShadow=m.castShadow=false;g.add(c,m);S.push({c,m,sd})}
 const rc=.17,xh=F-.95;
 return th=>{for(const s of S){const a=th+(s.sd>0?Math.PI/2:0),dx=Math.cos(a)*rc,dy=Math.sin(a)*rc,z=s.sd*.8;
  s.c.position.set((xa+xb)/2+dx,yc+dy,z);const px=xb+dx,py=yc+dy,ddx=xh-px,ddy=.42-py;s.m.position.set(px,py,z+s.sd*.04);s.m.rotation.z=Math.atan2(ddy,ddx);s.m.scale.x=Math.hypot(ddx,ddy)}}}

const _kc={};
function kLoco(){const sk=skinC(),key='L'+sk.join();
 if(!_kc[key]){const v=SKINS.findIndex(s=>s.c[0]===sk[0]);const nm=['train-locomotive-b','train-locomotive-a','train-locomotive-c'][Math.max(0,v)%3];_kc[key]=kCar(nm,_paintMap(sk));const K=_kc[key];
  const bb=K.bb;K.front=bb.max.x;K.chimX=bb.max.x*.55;K.chimY=topAt(K.body,K.chimX,0,.35);K.roofX=bb.min.x*.55;K.roofY=topAt(K.body,K.roofX,0,.3);K.lampY=1.25}
 const K=_kc[key],g=new THREE.Group(),wheels=[];const body=mesh(K.body,MAT.ch,true,true);g.add(body);
 for(const w of K.wheels){const m=mesh(w.geo);m.position.copy(w.p);m.userData.r=w.r;g.add(m);wheels.push(m)}
 /* farol, chaminé e pistões (pontos de efeito) */
 const lens=mesh(M([P(CYL(.17,.17,.06,12),'#fff4c8',0,0,0,0,0,Math.PI/2)]),MAT.glow,false);lens.position.set(K.front+.02,K.lampY,0);g.add(lens);
 const chim=new THREE.Object3D();chim.position.set(K.chimX,K.chimY+.15,0);g.add(chim);
 const cyl=[new THREE.Object3D(),new THREE.Object3D()];cyl[0].position.set(K.front-.4,.35,.75);cyl[1].position.set(K.front-.4,.35,-.75);g.add(...cyl);
 /* maquinista na cabine */
 const slots=[mkSlot(g,K.roofX,K.roofY+.04,0)];
 g.add(mesh(locoDetGeo(K),MAT.ch,true,false));const rods=rodSet(g,K);
 for(const z of[-.8,.8]){const cr=mesh(crewGeo(),MAT.ch,true,false);cr.position.set(-1.0,1.42,z);cr.rotation.x=z>0?-.25:.25;g.add(cr)}
 const plat=mesh(M([P(CYL(.5,.55,.08,16),'#3b3f46',0,0,0),P(TOR(.5,.03,4,20),'#c8901a',0,.04,0,Math.PI/2,0,0)]));plat.position.set(K.roofX,K.roofY+.02,0);g.add(plat);
 let t=0,rev=0;function anim(dist,dt){t+=dt;if(rods)rods(wheels[0].rotation.z);const v=G.v||0,rv=Math.floor(dist/1.35);if(rv!==rev){rev=rv;if(v>.2&&v<9&&G.state==='play'&&Math.random()<.85){const o=cyl[rv&1];o.getWorldPosition(_v);const c=G.cars[0];
   SSM.emit(_v.x,_v.y,_v.z,(c?c.nx:0)*(rv&1?-1:1)*R(.6,1.4)+R(-.3,.3),R(.2,.7),(c?c.nz:0)*(rv&1?-1:1)*R(.6,1.4)+R(-.3,.3),R(.5,.8),R(.25,.35),R(.9,1.3),'#f4f2ee',.55,{drag:2.2,grav:-.6,fin:.1})}}}
 return{g,body,wheels,slots,len:3.8,half:1.95,chim,lamp:lens,anim,cyl,dA:wheels[0]}}
function kWagon(){const sk=skinC(),key='W'+sk.join();
 if(!_kc[key]){const K=_kc[key]=kCar('train-carriage-box',_paintMap(sk,1));K.top=K.bb.max.y;
  /* carga de ouro (o monte de terra do kit, pintado de ouro) */
  K.gold=ageo('train-carriage-dirt',{s:KSC*.92,ry:Math.PI/2,only:n=>/^cargo/.test(n),recol:(r,g,b)=>{_c.setRGB(r,g,b).getHSL(hsl0);const l=hsl0.l;return[clamp(1.05*l*1.9,0,1),clamp(.78*l*1.9,0,1),clamp(.2*l*1.9,0,1)]}})}
 const K=_kc[key],g=new THREE.Group(),wheels=[];const body=mesh(K.body,MAT.ch,true,true);g.add(body);
 for(const w of K.wheels){const m=mesh(w.geo);m.position.copy(w.p);m.userData.r=w.r;g.add(m);wheels.push(m)}
 const y1=K.top;if(K.gold){const gm=mesh(K.gold);gm.position.y=-.42;gm.scale.set(1,1.15,1);g.add(gm)}
 const deck=[];for(const x of[-1.05,1.05]){deck.push(P(BOX(1.05,.08,1.58),'#6b4a2e',x,y1+.02,0));for(let i=0;i<5;i++)deck.push(P(BOX(1.05,.02,.03),'#4a321e',x,y1+.065,-.64+i*.32));
  deck.push(P(CYL(.5,.5,.06,16),'#3b3f46',x,y1+.09,0),P(TOR(.5,.03,4,20),'#c8901a',x,y1+.12,0,Math.PI/2,0,0))}
 g.add(mesh(M(deck),MAT.ch,true,true));
 const tail=new THREE.Group();tail.position.set(K.bb.min.x-.05,y1-.35,.5);tail.visible=false;g.add(tail);
 tail.add(mesh(M([P(BOX(.16,.22,.16),'#2b2e35',0,0,0),P(BOX(.2,.03,.2),sk[5],0,.13,0)])));
 const tl=mesh(M([P(CYL(.06,.06,.03,10),'#ff3a2a',-.09,0,0,0,0,Math.PI/2)]),MAT.glow,false);tail.add(tl);const th=halo(1.6,HALOR);th.position.set(-.3,0,0);tail.add(th);
 g.add(mesh(wagonDetGeo(K),MAT.ch,true,false));
 const slots=[mkSlot(g,1.05,y1+.13,0),mkSlot(g,-1.05,y1+.13,0)];
 return{g,body,wheels,slots,len:3.8,half:1.9,tail}}

/* ---------- personagens animados ---------- */
function prepChar(k,gltf){const sc=gltf.scene,d=CHD[k];sc.rotation.order='ZYX';sc.rotation.set(d.rx||0,d.ry||0,d.rz||0);if(d.yaw)sc.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),d.yaw));sc.updateMatrixWorld(true);
 const mats=new Map();sc.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;const ms=[].concat(o.material).map(m=>{if(mats.has(m))return mats.get(m);
   const tc=d.tint&&(d.tint[m.name]||d.tint['*']),nm=d.nomap?null:m.map||null;const n=new THREE.MeshLambertMaterial({color:tc?new THREE.Color(tc):m.color.clone(),map:nm,flatShading:!nm});if(n.map){n.map.encoding=THREE.LinearEncoding;n.map.anisotropy=2}patchMat(n,{rim:1});n.userData.keep=1;mats.set(m,n);return n});
  o.material=ms.length>1?ms:ms[0];o.castShadow=true});
 /* caixa real da pose de repouso (vértices já deformados pelos ossos) */
 const bx=new THREE.Box3(),pv=new THREE.Vector3();sc.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,st=Math.max(1,p.count/600|0);
  if(o.isSkinnedMesh){o.skeleton.update();for(let i=0;i<p.count;i+=st){pv.fromBufferAttribute(p,i);o.boneTransform(i,pv);bx.expandByPoint(pv.applyMatrix4(o.matrixWorld))}}
  else for(let i=0;i<p.count;i+=st){pv.fromBufferAttribute(p,i);bx.expandByPoint(pv.applyMatrix4(o.matrixWorld))}});
 const sz=bx.getSize(new THREE.Vector3());let s=d.h/(sz.y||1);if(d.len)s=d.len/Math.max(sz.x,sz.y,sz.z);
 const clips={};for(const a of gltf.animations)clips[a.name]=a;
 return{scene:sc,s,y0:-bx.min.y*s,cx:-(bx.min.x+bx.max.x)/2*s,cz:-(bx.min.z+bx.max.z)/2*s,clips,d}}
/* peças extras presas aos ossos (seguem a animação): dão silhueta própria aos chefes */
const _ba={q:null,y:null};
function cylAB(a,b,r0,r1,col,sides=6){const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length();d.normalize();
 const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d),e=new THREE.Euler().setFromQuaternion(q);
 return P(CYL(r1,r0,L,sides),col,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,e.x,e.y,e.z)}
function chain(pts,r0,r1,col,sides=6){const out=[],n=pts.length-1;for(let i=0;i<n;i++)out.push(cylAB(pts[i],pts[i+1],r0+(r1-r0)*i/n,r0+(r1-r0)*(i+1)/n,col,sides));return out}
function tri2(pts,col){/* leque de triângulos dos dois lados (membrana) */const g=new THREE.BufferGeometry(),a=[];const c=pts[0];
 for(let i=1;i<pts.length-1;i++){a.push(...c,...pts[i],...pts[i+1],...c,...pts[i+1],...pts[i])}g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.computeVertexNormals();return P(g,col)}
function boneAttach(inst,bname,obj,pos){inst.updateMatrixWorld(true);let bone=null;inst.traverse(o=>{if(o.isBone&&o.name===bname&&!bone)bone=o});
 const par=bone||inst;obj.position.set(pos[0],pos[1],pos[2]);obj.updateMatrix();
 const inv=new THREE.Matrix4().copy(par.matrixWorld).invert(),mw=new THREE.Matrix4().multiplyMatrices(inv,obj.matrix);
 mw.decompose(obj.position,obj.quaternion,obj.scale);par.add(obj);return obj}
function bossParts(type,inst,meshes,C){const add=(geo,bone,pos,mat)=>{const o=mesh(geo,mat||MAT.ch);boneAttach(inst,bone,o,pos);meshes.push(o);return o};
 if(type==='king'){/* Cervo Rei: galhada larga de marfim + orelhas */
  const ant=sx=>{const c='#efe2c0',k=[];k.push(...chain([[0,0,0],[sx*.32,.5,-.04],[sx*.6,1.0,-.14],[sx*.62,1.5,-.22]],.1,.045,c));
   k.push(cylAB([sx*.06,.18,.02],[sx*.12,.5,.42],.07,.035,c),cylAB([sx*.32,.5,-.04],[sx*.08,.98,.14],.07,.035,c),cylAB([sx*.6,1.0,-.14],[sx*1.0,1.32,-.08],.06,.03,c),
    cylAB([sx*.6,1.0,-.14],[sx*.38,1.42,0],.055,.03,c),cylAB([sx*.62,1.5,-.22],[sx*.9,1.78,-.3],.045,.025,c),P(ICO(.12,0),'#cdb88e',0,.02,0));return M(k)};
  for(const sx of[1,-1]){add(ant(sx),'Head3',[sx*.42,C.d.h*.84,0]);add(M([P(CONE(.2,.62,5),'#9a6638',0,0,0,0,0,-sx*1.25,1,1,.45),P(CONE(.12,.42,5),'#e8b48a',0,-.02,.04,0,0,-sx*1.25,1,1,.4)]),'Head2',[sx*.86,C.d.h*.7,.05])}}
 if(type==='yeti'){/* Yeti Ancião: chifres de carneiro, juba de pelo e espinhos de gelo nas costas */
  for(const sx of[1,-1]){const h=chain([[0,0,0],[sx*.28,.3,-.02],[sx*.55,.36,-.26],[sx*.66,.12,-.48],[sx*.6,-.2,-.42],[sx*.48,-.32,-.18],[sx*.5,-.24,.06]],.16,.06,'#d8ccb0',7);
   add(M(h),'Head3',[sx*.62,C.d.h*.83,.08])}
  const fur=[];for(const[n,r,y,L,tl,o]of[[22,1.0,.5,.62,.95,0],[18,.98,1.05,.5,.7,.5],[14,.9,1.6,.42,.55,.25]])for(let i=0;i<n;i++){const a=(i+o)/n*TAU,yy=y+.08*Math.sin(i*2.7);if(Math.cos(a)>.42)continue;fur.push(P(CONE(.27,L*.8*(.85+.3*((i*7)%5)/4),5),i%3?'#f4f8fc':'#d6e4f0',Math.sin(a)*r,yy,Math.cos(a)*r,0,a-Math.PI/2,-(Math.PI/2+tl)))}
  add(M(fur),'Body',[0,0,0]);
  const ice=[];for(let i=0;i<5;i++){const y=.75+i*.32,z=-.98+Math.abs(i-2)*.08;ice.push(P(CONE(.15,.65+.2*(i%2),5),'#bfeaff',(i%2?.18:-.18),y,z,-1.1,0,0))}add(M(ice),'Head2',[0,0,0])}
 if(type==='kraken'){/* Senhor das Marés: tentáculos em volta da base e chapéu de capitão */
  for(let i=0;i<8;i++){const a=i/8*TAU+.2,ca=Math.cos(a),sa=Math.sin(a),r0=.95,pts=[[0,0,0],[sa*.5,-.1,ca*.5],[sa*1.0,-.25,ca*1.0],[sa*1.35,-.1,ca*1.35],[sa*1.5,.2,ca*1.5]];
   const g=chain(pts,.26,.07,i%2?'#3f7a6a':'#356a5c',6);for(let k=1;k<4;k++)g.push(P(ICO(.07,0),'#bfe8d0',pts[k][0],pts[k][1]-.16,pts[k][2]));add(M(g),'Body',[sa*r0,.35,ca*r0])}
  add(M([P(CYL(.95,1.05,.32,3),'#1e1a22',0,0,0,0,Math.PI/6,0),P(CYL(.55,.7,.5,10),'#1e1a22',0,.3,0),P(CYL(1.0,1.08,.07,3),'#e0b84a',0,.17,0,0,Math.PI/6,0),P(ICO(.16,0),'#f4f0e6',0,.36,.62,0,0,0,1,1,.4)]),'Head3',[0,C.d.h*.9,0])}
 if(type==='colossus'){/* Colosso a Vapor: caldeira nas costas, chaminé, ombreiras de latão e fornalha acesa */
  add(M([P(CYL(.36,.36,.8,10),'#4a4446',0,.75,-.55),P(CYL(.38,.38,.06,10),'#d9a24a',0,1.02,-.55),P(CYL(.38,.38,.06,10),'#d9a24a',0,.5,-.55),P(CYL(.08,.1,.8,8),'#2a2426',.16,1.45,-.62),P(CYL(.12,.08,.1,8),'#d9a24a',.16,1.88,-.62),P(CYL(.06,.08,.6,8),'#2a2426',-.16,1.35,-.62),
   P(CYL(.04,.04,.6,6),'#b8823a',-.2,.95,-.32,.6,0,0),P(BOX(.5,.16,.5),'#b8823a',.58,.98,0,0,0,-.4),P(BOX(.5,.16,.5),'#b8823a',-.58,.98,0,0,0,.4),P(BOX(.75,.5,.08),'#4a4446',0,.4,.6),P(BOX(.3,.2,.04),'#ff8a2a',0,.4,.65),
   ...[0,1,2,3,4].map(k=>P(ICO(.035,0),'#e8c060',.55+(k-2)*.06,1.06,(k%2)*.1-.05,0,0,-.4)),P(BOX(.22,.18,.04),'#ff8a2a',0,.62,-.86)]),'Body',[0,0,0]);
  add(M([P(BOX(.3,.06,.05),'#2a2426',0,0,0),P(CYL(.03,.03,.05,6),'#d9a24a',.15,0,0,Math.PI/2)]),'Head3',[0,C.d.h*.78,.42])}
 if(type==='robo'){/* Autômato: chave de corda nas costas, antena e rebites */
  add(M([P(CYL(.05,.05,.45,6),'#b8823a',0,0,-.22,Math.PI/2),P(BOX(.36,.2,.05),'#d9a24a',0,.12,-.46),P(BOX(.36,.2,.05),'#d9a24a',0,-.12,-.46),P(ICO(.07,0),'#d9a24a',0,0,-.46)]),'Body',[0,C.d.h*.45,-.55]);
  add(M([P(CYL(.02,.02,.4,4),'#3a3234',0,.2,0),P(ICO(.07,0),'#ff5a3a',0,.42,0)]),'Head3',[.22,C.d.h*.92,0]);
  add(M([0,1,2,3,4,5].map(k=>P(ICO(.035,0),'#d9a24a',Math.sin(k/6*TAU)*.62,0,Math.cos(k/6*TAU)*.62))),'Body',[0,C.d.h*.3,0])}
 if(type==='bear'){/* Urso de Caldeira: caldeira e chaminé nas costas, placa de ferro no peito */
  add(M([P(CYL(.42,.42,.9,10),'#4a4446',0,0,0),P(CYL(.44,.44,.07,10),'#d9a24a',0,.3,0),P(CYL(.44,.44,.07,10),'#d9a24a',0,-.3,0),P(CYL(.1,.13,.8,8),'#2a2426',.2,.75,0),P(CYL(.15,.1,.1,8),'#d9a24a',.2,1.15,0),P(BOX(.22,.16,.05),'#ff8a2a',0,-.1,.43)]),'Body',[0,C.d.h*.5,-.78]);
  add(M([P(BOX(.9,.5,.08),'#5a5250',0,0,0),...[0,1,2,3].map(k=>P(ICO(.04,0),'#d9a24a',(k%2?.35:-.35),(k<2?.18:-.18),.05))]),'Body',[0,C.d.h*.32,.8])}
 if(type==='wyrm'){/* Dragão do Crepúsculo: chifres longos e cristais de âmbar pelas costas */
  for(const sx of[1,-1])add(M(chain([[0,0,0],[sx*.08,.16,-.1],[sx*.14,.26,-.3],[sx*.12,.3,-.5]],.07,.015,'#2a1a30',6)),'Head',[sx*.12,1.62,.32]);
  const cr=[];for(let i=0;i<6;i++){const t=i/5,y=1.02-t*.25,z=-.02-t*.8;cr.push(P(CYL(0,.12-.03*t,.6-.18*t,5),i%2?'#ffc25a':'#ff9a4a',0,y,z,-.5,0,0))}add(M(cr),'Body',[0,0,0])}
 if(type==='golem'){/* Dragão de Magma: asas de membrana grandes, chifres, crista e cauda com ponta */
  for(const sx of[1,-1]){const R=[0,0,0],k=1.4,F=[[sx*1.5*k,1.7*k,-.55*k],[sx*2.5*k,1.05*k,-.8*k],[sx*2.7*k,.05*k,-.7*k],[sx*1.8*k,-.55*k,-.45*k]];
   const g=[tri2([[sx*.1,-.1,-.02],[0,.45,-.05],...F,[sx*.25,-.55,-.08]],'#8e2414')];for(const f of F)g.push(cylAB(R,f,.14,.05,'#3a1a10'));g.push(cylAB(R,[0,.5,-.05],.14,.1,'#3a1a10'));
   for(const f of F)g.push(P(CONE(.1,.4,4),'#e8d2a8',f[0]+sx*.08,f[1]+.1,f[2],0,0,-sx*.6));
   add(M(g),'Wing2'+(sx>0?'L':'R'),[sx*1.0,1.6,-.15])}
  for(const sx of[1,-1])add(M(chain([[0,0,0],[sx*.25,.45,-.22],[sx*.38,.8,-.68],[sx*.3,.95,-1.15]],.22,.04,'#2b1a12',6)),'Head3',[sx*.5,C.d.h*.83,.35]);
  const sp=[];for(let i=0;i<6;i++){const t=i/5,y=2.55-t*1.75,z=-.95-Math.sin(t*Math.PI)*.25;sp.push(P(CONE(.22-t*.05,.75-t*.2,4),i%2?'#ff7a1a':'#3a1a10',0,y,z,-1.2-t*.3,0,0))}add(M(sp),'Body',[0,0,0]);
  const tl=chain([[0,.55,-1.0],[0,.4,-1.7],[.25,.3,-2.35],[.65,.32,-2.8],[1.1,.45,-3.0]],.38,.09,'#5a2414',7);tl.push(P(CONE(.32,.55,4),'#ff7a1a',1.35,.5,-3.05,0,0,-Math.PI/2,1,1,.35));
  add(M(tl),'Body',[0,0,0])}}
function glModel(type){const C=AS.chars[ETYPES[type]&&ETYPES[type].glk||type],root=new THREE.Group(),body=new THREE.Group();root.rotation.order='YXZ';root.add(body);
 const inst=window.SkeletonUtils.clone(C.scene);inst.scale.setScalar(C.s);inst.position.set(C.cx,C.y0,C.cz);body.add(inst);
 const meshes=[];inst.traverse(o=>{if(o.isMesh){o.userData.mat=o.material;meshes.push(o)}});
 const mixer=new THREE.AnimationMixer(inst),acts={};for(const n in C.clips){acts[n]=mixer.clipAction(C.clips[n]);if(n==='die'||n==='att'||n==='hit'||n==='spawn'){acts[n].setLoop(THREE.LoopOnce);acts[n].clampWhenFinished=true}}
 const gl={mixer,acts,cur:null,lock:0,C};const m={root,body,meshes,gl,cfg:{kind:'gl'},mk:{}};
 const top=new THREE.Object3D();top.position.y=C.d.h*.95;body.add(top);
 if(type==='bomber'){const f=mesh(M([P(CYL(.03,.03,.3,5),'#3a2a1e',0,.15,0),P(ICO(.09,0),'#ffcf4a',0,.32,0)]),MAT.glow,false);f.position.y=C.d.h*.88;body.add(f);m.mk.fuse=f}
 if(type==='shaman'){const o=mesh(M([P(ICO(.14,1),'#7dff9a')]),MAT.glow,false);o.position.set(0,C.d.h*1.05,0);body.add(o);m.mk.orb=o}
 if(type==='king'){const cr=mesh(EG.crown||M([P(CYL(.3,.26,.22,8),'#ffc531')]));cr.position.y=C.d.h*1.0;cr.scale.setScalar(1.3);body.add(cr)}
 if(type==='witch'){foe2Geos();const h=mesh(EG2.hat);h.position.set(0,C.d.h*.86,.02);h.scale.setScalar(1.05);body.add(h)}
 if(['king','yeti','golem','kraken','colossus','wyrm','robo','bear'].includes(type))bossParts(type,inst,meshes,C);
 glPlay(m,acts.idle?'idle':'run',0);return m}
function glPlay(m,n,fade=.18,ts=1){const gl=m.gl,a=gl.acts[n];if(!a)return false;a.timeScale=ts;if(gl.cur===n)return true;const prev=gl.acts[gl.cur];
 a.reset().setEffectiveWeight(1).play();if(prev&&fade>0)prev.crossFadeTo(a,fade,false);else if(prev)prev.stop();gl.cur=n;return true}
function glAnim(e,dt){const m=e.m,gl=m.gl,d=e.d,A=gl.acts,C=gl.C;m.body.rotation.set(0,0,0);m.body.position.y=0;
 if(e.state==='dying'){if(gl.cur!=='die'){if(!glPlay(m,'die',.1)){if(gl.acts[gl.cur])gl.acts[gl.cur].timeScale=0}}gl.mixer.update(dt);return}
 if(e.frz>0||e.stun>0){gl.mixer.update(0);return}
 if(e.swing>.97&&e._sw!==e.atkN){e._sw=e.atkN;if(A.att){glPlay(m,'att',.08,1.25);gl.lock=Math.min(.9,A.att.getClip().duration/1.25)}}
 if(e.hurtT>.15&&A.hit&&gl.lock<=0&&!d.boss&&Math.random()<.35){glPlay(m,'hit',.05,1.6);gl.lock=Math.min(.35,A.hit.getClip().duration/1.6)}
 gl.lock-=dt;
 const mov=skMoving(e)||e.state==='run'||e.state==='burrow';
 if(gl.lock<=0){const sp=d.spd||4,ts=(C.d.spd||1)*clamp(sp/5,.6,1.8)*(1-e.slow*.6);
  if(mov||!A.idle)glPlay(m,'run',.2,mov?ts:.5);else glPlay(m,'idle',.25)}
 /* sem animação de ataque: dá um bote com o corpo */
 if(!A.att&&e.swing>0){const k=Math.sin(Math.min(1,(1-e.swing)*2)*Math.PI);m.body.rotation.x=.45*k;m.body.position.y=.25*k}
 if(d.fly||d.swim){m.body.position.y+=Math.sin(G.clock*3+e.ph)*.08}
 gl.mixer.update(dt)}
function glPose(m,t=.35){const gl=m.gl;const n=gl.acts.att?'att':gl.acts.run?'run':gl.cur;glPlay(m,n,0);const a=gl.acts[n];if(a)gl.mixer.update(a.getClip().duration*t)}

/* ---------- cenário com modelos do Nature Kit ---------- */
const VAR={};
function kDeco(){
 const def=(k,base,name,s,o={})=>{const g=ageo(name,{s,...o});if(!g)return;g.userData.keep=1;DECO[k]=g;DECODEF[k]=DECODEF[base]||{cast:1};if(TALL[base])TALL[k]=1;(VAR[base]=VAR[base]||[]).push(k)};
 const dark=(hex,k=1)=>tintTo(hex,k);
 /* pradaria */
 def('oak','oak','tree_oak',3.1);def('oakB','oak','tree_default',3.3);def('oakC','oak','tree_detailed',3.1);def('oakD','oak','tree_fat',2.9);def('oakE','oak','tree_default_dark',3.4);
 def('pine','pine','tree_pineRoundA',3.5);def('pineB','pine','tree_pineDefaultA',3.4);def('pineC','pine','tree_pineRoundC',3.6);
 def('pine2','pine2','tree_pineTallA_detailed',3.8);def('pine2B','pine2','tree_pineTallB_detailed',3.8);def('pine2C','pine2','tree_pineRoundE',3.8);
 def('birch','birch','tree_thin',3.3);def('birchB','birch','tree_tall',3.1);def('birchC','birch','tree_simple',3.3);
 def('autumn','autumn','tree_oak_fall',3.1);def('autumnB','autumn','tree_default_fall',3.3);def('autumnC','autumn','tree_detailed_fall',3.1);def('autumnD','autumn','tree_fat_fall',2.9);
 def('bush','bush','plant_bushLarge',2.3);def('bushB','bush','plant_bushDetailed',2.4);def('bushC','bush','plant_bush',2.6);
 def('mush','mush','mushroom_redGroup',2.6);def('mushB','mush','mushroom_tanGroup',2.6);
 def('stump','stump','stump_roundDetailed',2.2);def('stumpB','stump','stump_oldTall',2.2);
 def('log','log','log_large',2.4);def('logB','log','log_stackLarge',2.2);
 for(const [k,n] of[['rock','stone_largeA'],['rockB','stone_largeB'],['rockC','stone_largeD'],['rockD','stone_largeF']])def(k,'rock',n,2.1);
 def('mossrock','mossrock','stone_largeC',2.3,{recol:(r,g,b,y)=>y>.6?[.42,.66,.3]:[r,g,b]});def('mossrockB','mossrock','stone_largeE',2.3,{recol:(r,g,b,y)=>y>.55?[.42,.66,.3]:[r,g,b]});
 def('tgrass','tgrass','grass_large',2.6);def('tgrassB','tgrass','grass',2.8);
 /* cânion */
 def('cactus','cactus','cactus_tall',3.6);def('cactusB','cactus','cactus_short',3.6);
 const sand=(r,g,b,y)=>{_c.setRGB(r,g,b).getHSL(hsl0);if(hsl0.h>.15&&hsl0.h<.45&&hsl0.s>.25)return[.86,.6,.38];return[r,g,b]};
 for(const [k,n] of[['boulder','rock_largeA'],['boulderB','rock_largeB'],['boulderC','rock_largeD'],['boulderD','rock_largeE']])def(k,'boulder',n,2.5,{recol:sand});
 def('crock','crock','rock_smallA',3,{recol:sand});def('crockB','crock','rock_smallC',3,{recol:sand});
 for(const [k,n] of[['spire','rock_tallA'],['spireB','rock_tallB'],['spireC','rock_tallE'],['spireD','rock_tallH']])def(k,'spire',n,6.5,{recol:sand});
 /* neve */
 def('spine','spine','tree_pineRoundA',3.5,{snow:1});def('spineB','spine','tree_pineDefaultB',3.4,{snow:1});def('spineC','spine','tree_pineRoundD',3.6,{snow:1});
 def('bigspine','bigspine','tree_pineTallA_detailed',4.6,{snow:1});def('bigspineB','bigspine','tree_pineTallC_detailed',4.6,{snow:1});
 def('srock','srock','stone_largeB',2.2,{snow:1});def('srockB','srock','stone_largeF',2.2,{snow:1});
 /* mina e lava */
 const purple=tintTo('#6a5f90'),basalt=tintTo('#3e3638');
 def('mrock','mrock','stone_largeA',2.2,{recol:purple});def('mrockB','mrock','stone_largeD',2.2,{recol:purple});
 def('basalt','basalt','stone_tallA',3.2,{recol:basalt});def('basaltB','basalt','stone_tallC',3.4,{recol:basalt});def('basaltC','basalt','stone_tallG',3.2,{recol:basalt});
 def('lrock','lrock','stone_largeE',2.1,{recol:tintTo('#4a4244')});def('lrockB','lrock','stone_largeB',2.1,{recol:tintTo('#4a4244')});
 /* extras perto das estações */
 def('tent','tent','tent_detailedOpen',3);def('corn','corn','crops_cornStageD',2.6);def('wheat','wheat','crops_wheatStageB',2.8);def('fence','fence','fence_simple',2.6);def('camp','camp','campfire_logs',2.6);
 for(const k of['tent','camp','fence'])DECODEF[k]={cast:1};DECODEF.corn=DECODEF.wheat={sway:2}}
const vary=t=>{const v=VAR[t];return v&&v.length>1?v[Math.random()*v.length|0]:t};
/* caixa da pose atual de um modelo com ossos */
function glBox(root){root.updateMatrixWorld(true);const bx=new THREE.Box3(),pv=new THREE.Vector3();
 root.traverse(o=>{if(!o.isMesh||!o.visible)return;const p=o.geometry.attributes.position,st=Math.max(1,p.count/500|0);if(o.isSkinnedMesh)o.skeleton.update();
  for(let i=0;i<p.count;i+=st){pv.fromBufferAttribute(p,i);if(o.isSkinnedMesh)o.boneTransform(i,pv);bx.expandByPoint(pv.applyMatrix4(o.matrixWorld))}});return bx}
/* ================= árvores vivas: tronco, galhos e copas em tufos ================= */
MAT.tree=new THREE.MeshLambertMaterial({vertexColors:true});patchMat(MAT.tree,{sway:1,leaf:1});
const TB={};
function tbNew(){return{p:[],n:[],c:[]}}
const _ta=new THREE.Vector3(),_tb=new THREE.Vector3(),_tc=new THREE.Vector3(),_tq=new THREE.Quaternion(),_tu=new THREE.Vector3(0,1,0);
const cHex=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]},cMix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],cMul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
/* galho: tronco de cone de p0 até p1 */
function tbCyl(B,p0,p1,r0,r1,sides,c0,c1){_ta.subVectors(p1,p0);const L=_ta.length();_ta.normalize();_tq.setFromUnitVectors(_tu,_ta);
 const ring=(y,r)=>{const out=[];for(let i=0;i<sides;i++){const a=i/sides*Math.PI*2;const v=new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r).applyQuaternion(_tq).add(p0);const nn=new THREE.Vector3(Math.cos(a),.15,Math.sin(a)).applyQuaternion(_tq).normalize();out.push([v,nn])}return out};
 const A=ring(0,r0),Bn=ring(L,r1);
 for(let i=0;i<sides;i++){const j=(i+1)%sides,q=[[A[i],c0],[Bn[i],c1],[A[j],c0],[A[j],c0],[Bn[i],c1],[Bn[j],c1]];
  for(const[[v,nn],c]of q){B.p.push(v.x,v.y,v.z);B.n.push(nn.x,nn.y,nn.z);const k=.92+rnd()*.12;B.c.push(c[0]*k,c[1]*k,c[2]*k)}}}
/* tufo de folhas: icosaedro irregular com normais arredondadas */
const ICO1=(()=>{const g=new THREE.IcosahedronGeometry(1,1).toNonIndexed();return g.attributes.position.array})();
const ICO0=(()=>{const g=new THREE.IcosahedronGeometry(1,0).toNonIndexed();return g.attributes.position.array})();
function tbBlob(B,c,r,sx,sy,sz,cc,pal,o={}){const src=o.lo?ICO0:ICO1,jit=o.jit??.22,lit=o.lit??0,snow=o.snow||0;const ph=rnd()*10;
 for(let i=0;i<src.length;i+=3){let x=src[i],y=src[i+1],z=src[i+2];const d=1+Math.sin(x*3.1+ph)*Math.sin(y*2.7+ph*1.3)*Math.sin(z*2.9-ph)*jit+ (hash3(x,y,z,ph)-.5)*jit*.6;
  const vx=c.x+x*r*sx*d,vy=c.y+y*r*sy*d,vz=c.z+z*r*sz*d;B.p.push(vx,vy,vz);
  _tb.set(vx-cc.x,(vy-cc.y)*1.15,vz-cc.z).normalize();_tc.set(x,y,z).normalize();_tb.lerp(_tc,.45).normalize();B.n.push(_tb.x,_tb.y,_tb.z);
  const up=_tb.y*.5+.5,h=clamp((vy-o.y0)/(o.h||1),0,1);let col=up<.45?cMix(pal[0],pal[1],up/.45):cMix(pal[1],pal[2],(up-.45)/.55);col=cMix(col,pal[2],h*.25+lit);
  if(snow&&_tb.y>.35)col=cMix(col,[.95,.97,1],clamp((_tb.y-.35)*2.4,0,1)*snow);
  const k=.94+rnd()*.1;B.c.push(col[0]*k,col[1]*k,col[2]*k)}}
function hash3(x,y,z,s){const v=Math.sin(x*12.99+y*78.23+z*37.71+s)*43758.55;return v-Math.floor(v)}
/* agulhas do pinheiro: pirâmide achatada que cai para fora */
function tbNeedle(B,base,dir,L,w,pal,snow,cc){const tip=base.clone().addScaledVector(dir,L);tip.y-=L*.32;
 const side=new THREE.Vector3(-dir.z,0,dir.x).normalize(),up=new THREE.Vector3(0,1,0);
 const P=[base.clone().addScaledVector(side,w).addScaledVector(up,w*.15),base.clone().addScaledVector(side,-w).addScaledVector(up,w*.15),base.clone().addScaledVector(up,w*.55),base.clone().addScaledVector(up,-w*.35)];
 const mid=base.clone().addScaledVector(dir,L*.45);mid.y-=L*.08;const M2=[mid.clone().addScaledVector(side,w*1.1),mid.clone().addScaledVector(side,-w*1.1),mid.clone().addScaledVector(up,w*.45),mid.clone().addScaledVector(up,-w*.3)];
 const faces=[[0,2],[2,1],[1,3],[3,0]];
 const put=(v,t)=>{B.p.push(v.x,v.y,v.z);_tb.set(v.x-cc.x,(v.y-cc.y)*.6+.55,v.z-cc.z).normalize();B.n.push(_tb.x,_tb.y,_tb.z);
  let col=cMix(pal[0],pal[2],t*.85);if(_tb.y>.5)col=cMix(col,pal[2],.25);if(snow&&v.y>=mid.y-.02&&_tb.y>.45)col=cMix(col,[.94,.97,1],snow*(t>.2?.9:.5));const k=.93+rnd()*.12;B.c.push(col[0]*k,col[1]*k,col[2]*k)};
 for(const[a,b]of faces){put(P[a],0);put(M2[a],.5);put(P[b],0);put(P[b],0);put(M2[a],.5);put(M2[b],.5);put(M2[a],.5);put(tip,1);put(M2[b],.5)}}
function tbGeo(B){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(B.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(B.c,3));g.computeBoundingSphere();g.computeBoundingBox();g.userData.keep=1;return g}
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
/* folhosa: tronco que se divide em galhos com tufos nas pontas */
function makeBroad(o){const B=tbNew(),bark=cHex(o.bark),bark2=cMul(bark,1.25),pal=o.pal.map(cHex);const H=o.h*R(.9,1.1);const tops=[];
 let p=V(0,0,0),dir=V(R(-.08,.08),1,R(-.08,.08)).normalize(),r=o.r;const segs=3;
 for(let i=0;i<segs;i++){const L=H/segs*R(.85,1.1),q=p.clone().addScaledVector(dir,L);tbCyl(B,p,q,r,r*.82,6,i?bark:cMul(bark,.85),bark);p=q;r*=.82;dir.x+=R(-.15,.15);dir.z+=R(-.15,.15);dir.normalize()}
 const nL=o.limbs+(rnd()*2|0),a0=rnd()*6.28;
 for(let k=0;k<nL;k++){const a=a0+k/nL*6.28+R(-.4,.4),el=R(.35,.75);const d=V(Math.cos(a)*Math.cos(el),Math.sin(el)+.25,Math.sin(a)*Math.cos(el)).normalize();
  const base=p.clone().addScaledVector(V(0,-1,0),R(0,H*.25)),L=o.limb*R(.75,1.15),e=base.clone().addScaledVector(d,L);tbCyl(B,base,e,r*.7,r*.35,5,bark,bark2);
  const d2=d.clone();d2.y+=.4;d2.x+=R(-.4,.4);d2.z+=R(-.4,.4);d2.normalize();const e2=e.clone().addScaledVector(d2,L*.55);tbCyl(B,e,e2,r*.35,r*.18,4,bark2,bark2);
  tops.push(e2);if(rnd()<.7){const d3=d.clone();d3.y-=.1;d3.x+=R(-.6,.6);d3.z+=R(-.6,.6);d3.normalize();const e3=e.clone().addScaledVector(d3,L*.45);tbCyl(B,e,e3,r*.25,r*.12,4,bark2,bark2);tops.push(e3)}}
 tops.push(p.clone().addScaledVector(dir,o.limb*.5));
 const cc=V(0,0,0);for(const t of tops)cc.add(t);cc.divideScalar(tops.length);cc.y-=o.crown*.2;
 const y0=Math.min(...tops.map(t=>t.y))-o.crown,hh=o.crown*2.6;
 for(const t of tops){const n=o.blobs;for(let j=0;j<n;j++){const c=t.clone().add(V(R(-.35,.35),R(-.1,.3),R(-.35,.35)).multiplyScalar(o.crown));tbBlob(B,c,o.crown*R(.55,.8),R(1,1.25),R(.75,.95),R(1,1.25),cc,pal,{y0,h:hh,snow:o.snow,lo:j>0})}}
 return tbGeo(B)}
/* pinheiro em camadas de galhos */
function makePine(o){const B=tbNew(),bark=cHex(o.bark),pal=o.pal.map(cHex),H=o.h*R(.9,1.12);
 tbCyl(B,V(0,0,0),V(R(-.05,.05),H,R(-.05,.05)),o.r,o.r*.25,6,cMul(bark,.85),bark);const cc=V(0,H*.5,0);
 const tiers=o.tiers,a0=rnd()*6.28;
 for(let i=0;i<tiers;i++){const f=i/(tiers-1),y=H*(o.y0+(1-o.y0)*.93*f),L=o.w*(1-f*.82)*R(.9,1.08)+.18,nb=Math.max(4,Math.round(o.nb*(1-f*.45)));
  for(let k=0;k<nb;k++){const a=a0+i*.7+k/nb*6.28+R(-.25,.25);const d=V(Math.cos(a),R(.05,.2),Math.sin(a)).normalize();tbNeedle(B,V(d.x*.06,y,d.z*.06),d,L,L*.32+.08,pal,o.snow,cc)}}
 tbNeedle(B,V(0,H*.99,0),V(0,1,0),H*.12,.14,pal,o.snow,cc);
 return tbGeo(B)}
/* árvore seca: galhos retorcidos */
function makeDead(o){const B=tbNew(),bark=cHex(o.bark),bark2=cMul(bark,1.2);
 const grow=(p,d,L,r,depth)=>{const q=p.clone().addScaledVector(d,L);tbCyl(B,p,q,r,r*.7,depth>1?5:4,bark,bark2);if(depth<=0||r<.03)return;
  const n=depth>1?2+(rnd()*2|0):2;for(let k=0;k<n;k++){const d2=d.clone().add(V(R(-.8,.8),R(-.1,.5),R(-.8,.8))).normalize();grow(q,d2,L*R(.55,.75),r*.65,depth-1)}};
 grow(V(0,0,0),V(R(-.1,.1),1,R(-.1,.1)).normalize(),o.h*.45,o.r,3);if(o.snow){}return tbGeo(B)}
/* gera as variações e substitui as árvores do cenário */
function treeDeco(){srand(777);const add=(k,base,g)=>{DECO[k]=g;DECODEF[k]={cast:1,sway:1,tree:1};TALL[k]=1;(TB[base]=TB[base]||[]).push(k)};
 const greens=[['#2f5a2a','#4f8a35','#93c552'],['#2a5230','#44823a','#86c35a'],['#35602c','#5a9a3a','#a6d05a']];
 for(let i=0;i<4;i++)add('t_oak'+i,'oak',makeBroad({h:2.1,r:.26,limbs:3,limb:1.25,crown:1.05,blobs:2,bark:'#6b4a32',pal:greens[i%3]}));
 for(let i=0;i<3;i++)add('t_aut'+i,'autumn',makeBroad({h:2,r:.24,limbs:3,limb:1.2,crown:1,blobs:2,bark:'#5e4230',pal:[['#8a3a1e','#d8642a','#f5b04a'],['#8a5a1a','#e0962f','#ffd25a'],['#7a2a22','#c8442e','#f08a4a']][i]}));
 for(let i=0;i<3;i++)add('t_bir'+i,'birch',makeBroad({h:3,r:.15,limbs:3,limb:.85,crown:.72,blobs:2,bark:'#e8e2d4',pal:['#4a7a2a','#7ab040','#c4e070']}));
 for(let i=0;i<4;i++)add('t_pin'+i,'pine',makePine({h:5.2,r:.2,tiers:7,nb:7,w:1.5,y0:.16,bark:'#5a3e2a',pal:['#1f4a2e','#2e6a3a','#5f9a4a']}));
 for(let i=0;i<3;i++)add('t_pit'+i,'pine2',makePine({h:6.8,r:.22,tiers:9,nb:7,w:1.35,y0:.18,bark:'#5a3e2a',pal:['#1c4430','#2a6040','#5a9050']}));
 for(let i=0;i<4;i++)add('t_spi'+i,'spine',makePine({h:5,r:.2,tiers:7,nb:7,w:1.45,y0:.16,bark:'#4e3a2c',pal:['#1d3e32','#2a5a44','#4a7a5a'],snow:1}));
 for(let i=0;i<3;i++)add('t_bsp'+i,'bigspine',makePine({h:7.2,r:.25,tiers:10,nb:8,w:1.7,y0:.16,bark:'#4e3a2c',pal:['#1d3e32','#2a5a44','#4a7a5a'],snow:1}));
 for(let i=0;i<3;i++)add('t_dea'+i,'dead',makeDead({h:3.4,r:.2,bark:'#6a5444'}));
 for(let i=0;i<3;i++)add('t_sde'+i,'sdead',makeDead({h:3.2,r:.18,bark:'#5a4a40'}));
 for(const b in TB)VAR[b]=TB[b];
 /* bétula: listras escuras no tronco */
 for(const k of TB.birch){const g=DECO[k],c=g.attributes.color,p=g.attributes.position;for(let i=0;i<c.count;i++){const r=c.getX(i);if(r>.8&&Math.sin(p.getY(i)*9.3+p.getX(i)*4)>.82){c.setXYZ(i,.18,.17,.16)}}}}
/* ================= efeitos: partículas, raios, explosões, números, som ================= */
class Parts{
 constructor(scene,max,geo,mat){this.max=max;this.p=[];this.mesh=new THREE.InstancedMesh(geo,mat,max);this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  this.mesh.frustumCulled=false;this.mesh.count=0;this.mesh.setColorAt(0,_c.set(1,1,1));scene.add(this.mesh)}
 emit(x,y,z,vx,vy,vz,life,s0,s1,col,o={}){if(this.p.length>=this.max)this.p.shift();const c=typeof col==='string'?new THREE.Color(col):col;
  const q={x,y,z,vx,vy,vz,t:0,life,s0,s1,r:c.r,g:c.g,b:c.b,grav:o.grav??0,drag:o.drag??1.5,rx:R(0,TAU),ry:R(0,TAU),rs:o.spin??R(-6,6),home:o.home||null,val:o.val||0,floor:o.floor};this.p.push(q);return q}
 update(dt){const m=this.mesh;let n=0;
  for(let i=this.p.length-1;i>=0;i--){const q=this.p[i];q.t+=dt;
   if(q.home){const h=q.home();const dx=h.x-q.x,dy=h.y-q.y,dz=h.z-q.z,d=Math.hypot(dx,dy,dz);const pull=q.t>.35;
    if(pull){const sp=10+q.t*30;q.vx=lerp(q.vx,dx/d*sp,damp(8,dt));q.vy=lerp(q.vy,dy/d*sp,damp(8,dt));q.vz=lerp(q.vz,dz/d*sp,damp(8,dt));if(d<.8){collectCoin(q.val);this.p.splice(i,1);continue}}
    else q.vy-=22*dt}
   else{q.vy-=q.grav*dt;const k=Math.exp(-q.drag*dt);q.vx*=k;q.vy*=k;q.vz*=k}
   q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.floor!==undefined&&q.y<q.floor){q.y=q.floor;q.vy*=-.3;q.vx*=.6;q.vz*=.6}
   q.rx+=q.rs*dt;q.ry+=q.rs*.7*dt;if(q.t>=q.life&&!q.home){this.p.splice(i,1);continue}}
  for(const q of this.p){const f=Math.min(1,q.t/q.life),s=q.home?q.s0:lerp(q.s0,q.s1,f);if(s<=.001)continue;
   _m4.compose(_v.set(q.x,q.y,q.z),_q.setFromEuler(_e.set(q.rx,q.ry,0)),_s.set(s,s,s));m.setMatrixAt(n,_m4);_c.setRGB(q.r,q.g,q.b);m.setColorAt(n,_c);n++}
  m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
}
/* feixes: rastros de bala e raios (caixas esticadas) */
const _beamX=new THREE.Vector3(1,0,0);
class Beams{
 constructor(scene,max,add){this.max=max;this.b=[];this.mesh=new THREE.InstancedMesh(BOX(1,1,1),add?new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}):new THREE.MeshBasicMaterial({color:0xffffff}),max);this.mesh.frustumCulled=false;this.mesh.count=0;this.mesh.setColorAt(0,_c.set(1,1,1));scene.add(this.mesh)}
 add(a,b,th,life,col){const d=_v.subVectors(b,a),len=d.length();if(len<.01)return;let e;if(this.b.length>=this.max)e=this.b.shift();else e=(this.fr||(this.fr=[])).pop()||{p:new THREE.Vector3(),q:new THREE.Quaternion(),c:new THREE.Color()};
  d.multiplyScalar(1/len);e.q.setFromUnitVectors(_beamX,d);e.p.copy(a).add(b).multiplyScalar(.5);e.len=len;e.th=th;e.t=0;e.life=life;e.c.set(col);this.b.push(e)}
 update(dt){let n=0;for(let i=this.b.length-1;i>=0;i--){const e=this.b[i];e.t+=dt;if(e.t>=e.life){this.b.splice(i,1);(this.fr||(this.fr=[])).push(e)}}
  for(const e of this.b){const k=1-e.t/e.life;_m4.compose(e.p,e.q,_s.set(e.len,e.th*k,e.th*k));this.mesh.setMatrixAt(n,_m4);this.mesh.setColorAt(n,e.c);n++}
  this.mesh.count=n;this.mesh.instanceMatrix.needsUpdate=true;if(this.mesh.instanceColor)this.mesh.instanceColor.needsUpdate=true}
}
/* projéteis visíveis: traçantes que viajam até o alvo (núcleo claro + brilho aditivo) */
let BMG=null;const TRC=[];
function glowBeam(a,b,th,life,core,glow){BM.add(a,b,th,life,core);if(BMG)BMG.add(a,b,th*3.2,life*1.2,glow||core)}
function tracer(a,b,o={}){if(TRC.length>160)TRC.shift();TRC.push({a:a.clone(),b:b.clone(),t:0,T:o.T||Math.min(.12,Math.max(.035,a.distanceTo(b)/110)),w:o.w||.08,c:o.c||'#fff2b0',g:o.g||'#ff9a30',len:o.len||.5,hit:o.hit})}
const _tq1=new THREE.Vector3(),_tq2=new THREE.Vector3();
function tracerUpd(dt){for(let i=TRC.length-1;i>=0;i--){const r=TRC[i];r.t+=dt;const f=Math.min(1,r.t/r.T),f0=Math.max(0,f-r.len);
  _tq1.copy(r.a).lerp(r.b,f0);_tq2.copy(r.a).lerp(r.b,f);glowBeam(_tq1,_tq2,r.w,.03,r.c,r.g);
  if(f>=1){TRC.splice(i,1);if(r.hit)r.hit(r.b)}}}
function tracerClear(){TRC.length=0}
/* bolas de explosão e anéis de choque */
const FX={balls:[],rings:[]};
function fxInit(scene){
 const bg=ICO(1,1);for(let i=0;i<14;i++){const m=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color:0xffc04a,transparent:true,opacity:0,depthWrite:false}));m.visible=false;scene.add(m);FX.balls.push({m,t:1,life:1,r:1})}
 const rg=new THREE.RingGeometry(.85,1,40);rg.rotateX(-Math.PI/2);for(let i=0;i<10;i++){const m=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;scene.add(m);FX.rings.push({m,t:1,life:1,r:1})}
}
function fxBall(x,y,z,r,col,life=.32){const b=FX.balls.find(b=>b.t>=b.life)||FX.balls[0];b.m.position.set(x,y,z);b.m.material.color.set(col);b.t=0;b.life=life;b.r=r;b.m.visible=true}
function fxRing(x,y,z,r,col,life=.45){const b=FX.rings.find(b=>b.t>=b.life)||FX.rings[0];b.m.position.set(x,y+.15,z);b.m.material.color.set(col);b.t=0;b.life=life;b.r=r;b.m.visible=true}
function fxUpdate(dt){
 for(const b of FX.balls){if(b.t>=b.life){b.m.visible=false;continue}b.t+=dt;const f=b.t/b.life;b.m.scale.setScalar(b.r*(.35+.75*Math.sqrt(f)));b.m.material.opacity=.95*(1-f)*(1-f)}
 for(const b of FX.rings){if(b.t>=b.life){b.m.visible=false;continue}b.t+=dt;const f=b.t/b.life;b.m.scale.setScalar(b.r*(.2+.9*f));b.m.material.opacity=.8*(1-f)}
}
let PF,PL,PC,BM;  // partículas brilhantes, partículas com luz, moedas, feixes
function explosion(x,y,z,r,big){dayFlash(x,y,z,big);if(XAD){fxBoom(x,y,z,r,big);fxBall(x,y+.5,z,r*.5,'#ffd070',big?.3:.22);fxRing(x,y,z,r*1.15,'#ffe2a0',.4);if(y-heightAt(x,z)<1.6)scorch(x,z,r*.85);for(let i=0;i<(big?10:6);i++){const a=R(0,TAU),sp=R(3,7);PL.emit(x,y+.3,z,Math.cos(a)*sp,R(4,8),Math.sin(a)*sp,R(.6,1),R(.14,.24),.05,pick(['#6b5038','#8a6a4a','#4a3a2a']),{grav:22,drag:.6,floor:y})}return}if(SFI){softFire(x,y+.4,z,big?9:5,r*.55,big);softSmoke(x,y+.5,z,big?9:5,r*.6,'#5e5650',.7,big?2.2:1.6);if(y-heightAt(x,z)<1.6)scorch(x,z,r*.85)}
 fxBall(x,y+.4,z,r*.75,'#ffcf5a',big?.42:.3);fxBall(x,y+.6,z,r*.45,'#fff6d0',.16);fxRing(x,y,z,r*1.15,'#ffe2a0',.4);
 const n=big?26:14;for(let i=0;i<n;i++){const a=R(0,TAU),sp=R(3,9)*r/3;PF.emit(x,y+.5,z,Math.cos(a)*sp,R(3,9),Math.sin(a)*sp,R(.25,.5),R(.18,.32),0,pick(['#ffd04a','#ff8a3a','#fff1a0']),{grav:14,drag:2})}
 for(let i=0;i<(big?5:3);i++){const a=R(0,TAU),sp=R(1,3.5);PL.emit(x+R(-.5,.5),y+.6,z+R(-.5,.5),Math.cos(a)*sp,R(1.5,4),Math.sin(a)*sp,R(.7,1.3),R(.45,.8)*r/3,R(.9,1.4)*r/3,pick(['#5a5450','#77706a','#8a837c']),{grav:-1.5,drag:2.2})}
 for(let i=0;i<(big?10:5);i++){const a=R(0,TAU),sp=R(3,7);PL.emit(x,y+.3,z,Math.cos(a)*sp,R(4,8),Math.sin(a)*sp,R(.6,1),R(.14,.24),.05,pick(['#6b5038','#8a6a4a','#4a3a2a']),{grav:22,drag:.6,floor:y})}
}
function dust(x,y,z,n,col='#c9b08a',sp=2){for(let i=0;i<n;i++){const a=R(0,TAU),s=R(.4,1)*sp;PL.emit(x,y+.2,z,Math.cos(a)*s,R(.5,2),Math.sin(a)*s,R(.4,.8),R(.25,.45),R(.5,.8),col,{grav:-.5,drag:3})}}
function sparks(x,y,z,n,col='#ffe08a'){for(let i=0;i<n;i++){const a=R(0,TAU),s=R(2,6);PF.emit(x,y,z,Math.cos(a)*s,R(1,5),Math.sin(a)*s,R(.12,.28),R(.07,.12),0,col,{grav:18,drag:1})}}

/* números de dano (HTML) */
const NUMS=[];
function numsInit(){const host=$('nums');for(let i=0;i<48;i++){const d=document.createElement('div');d.className='num';host.appendChild(d);NUMS.push({d,t:1,life:1,x:0,y:0,z:0})}}
function popNum(x,y,z,txt,cls){const n=NUMS.find(n=>n.t>=n.life)||NUMS[0];n.t=0;n.life=.85;n.x=x+R(-.3,.3);n.y=y;n.z=z+R(-.3,.3);n.d.textContent=txt;n.d.className='num '+(cls||'');n.d.style.opacity=1}
function numsUpdate(dt,cam,w,h){for(const n of NUMS){if(n.t>=n.life){if(n.d.style.opacity!=='0')n.d.style.opacity=0;continue}n.t+=dt;const f=n.t/n.life;
 _v.set(n.x,n.y+f*1.6,n.z).project(cam);const sx=(_v.x*.5+.5)*w,sy=(-_v.y*.5+.5)*h;n.d.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-50%) scale(${f<.15?.6+f/.15*.5:1.1-f*.2})`;n.d.style.opacity=f>.7?(1-f)/.3:1}}

/* ================= partículas suaves (fumaça e fogo), marcas no chão, bichos ================= */
function radTex(stops,n=64){const cv=document.createElement('canvas');cv.width=cv.height=n;const x=cv.getContext('2d'),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);
 for(const[o,c]of stops)g.addColorStop(o,c);x.fillStyle=g;x.fillRect(0,0,n,n);const t=new THREE.CanvasTexture(cv);t.userData.keep=1;return t}
/* nuvens de pontos com textura redonda e borda macia; tamanho em unidades do mundo (câmera ortográfica) */
class SoftP{
 constructor(scene,max,tex,additive){this.max=max;this.p=[];const g=new THREE.BufferGeometry();
  this.pos=new Float32Array(max*3);this.col=new Float32Array(max*3);this.sz=new Float32Array(max);this.al=new Float32Array(max);
  g.setAttribute('position',new THREE.BufferAttribute(this.pos,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('color',new THREE.BufferAttribute(this.col,3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('size',new THREE.BufferAttribute(this.sz,1).setUsage(THREE.DynamicDrawUsage));g.setAttribute('alpha',new THREE.BufferAttribute(this.al,1).setUsage(THREE.DynamicDrawUsage));
  this.mat=new THREE.ShaderMaterial({uniforms:{map:{value:tex},uH:{value:800},uRc:{value:additive?.8:1.6}},transparent:true,depthWrite:false,extensions:{fragDepth:true},blending:additive?THREE.AdditiveBlending:THREE.NormalBlending,
   vertexShader:'attribute float size;attribute float alpha;attribute vec3 color;varying vec3 vC;varying float vA,vZ0,vZd;uniform float uH,uRc;void main(){vC=color;vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;float rad=min(size*.45,uRc);vec4 cf=projectionMatrix*vec4(mv.xyz+vec3(0.,0.,rad),1.);vZ0=gl_Position.z/gl_Position.w;vZd=vZ0-cf.z/cf.w;gl_PointSize=size*projectionMatrix[1][1]*uH*.5;}',
   fragmentShader:'uniform sampler2D map;varying vec3 vC;varying float vA,vZ0,vZd;void main(){{vec2 q0=gl_PointCoord-.5;float h=sqrt(max(0.,1.-dot(q0,q0)*4.));gl_FragDepthEXT=(vZ0-vZd*h)*.5+.5;}vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC*t.rgb,t.a*vA);if(gl_FragColor.a<.004)discard;}'});
  this.pts=new THREE.Points(g,this.mat);this.pts.frustumCulled=false;this.pts.renderOrder=3;g.setDrawRange(0,0);scene.add(this.pts);this.g=g}
 emit(x,y,z,vx,vy,vz,life,s0,s1,col,a0=1,o={}){if(this.p.length>=this.max)this.p.shift();const c=typeof col==='string'?_c.set(col):col;
  this.p.push({x,y,z,vx,vy,vz,t:0,life,s0,s1,r:c.r,g:c.g,b:c.b,a0,grav:o.grav??0,drag:o.drag??1.5,fin:o.fin??.15,c2:o.c2?new THREE.Color(o.c2):null})}
 update(dt){let n=0;const P=this.pos,C=this.col,S=this.sz,A=this.al;
  for(let i=this.p.length-1;i>=0;i--){const q=this.p[i];q.t+=dt;if(q.t>=q.life){this.p.splice(i,1);continue}q.vy-=q.grav*dt;const k=Math.exp(-q.drag*dt);q.vx*=k;q.vy*=k;q.vz*=k;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt}
  for(const q of this.p){const f=q.t/q.life;P[n*3]=q.x;P[n*3+1]=q.y;P[n*3+2]=q.z;let r=q.r,g=q.g,b=q.b;if(q.c2){r=lerp(r,q.c2.r,f);g=lerp(g,q.c2.g,f);b=lerp(b,q.c2.b,f)}
   C[n*3]=r;C[n*3+1]=g;C[n*3+2]=b;S[n]=lerp(q.s0,q.s1,Math.sqrt(f));A[n]=q.a0*Math.min(1,f/q.fin)*(1-f)*(1-f*.4);n++}
  this.g.setDrawRange(0,n);for(const k of['position','color','size','alpha'])this.g.attributes[k].needsUpdate=true;this.mat.uniforms.uH.value=renderer.domElement.height}}
let SFI,SSM;
/* marcas de queimado no chão */
const SCORCH=[];
function softInit(scene){
 SFI=new SoftP(scene,500,radTex([[0,'rgba(255,255,255,1)'],[.25,'rgba(255,240,200,.85)'],[.6,'rgba(255,160,60,.25)'],[1,'rgba(255,120,40,0)']]),true);
 SSM=new SoftP(scene,700,radTex([[0,'rgba(255,255,255,.9)'],[.45,'rgba(255,255,255,.55)'],[.8,'rgba(255,255,255,.12)'],[1,'rgba(255,255,255,0)']]),false);
 const st=radTex([[0,'rgba(20,14,10,.95)'],[.5,'rgba(30,20,14,.6)'],[.8,'rgba(40,28,18,.2)'],[1,'rgba(40,28,18,0)']],128),sg=new THREE.CircleGeometry(1,20);sg.rotateX(-Math.PI/2);
 for(let i=0;i<26;i++){const m=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({map:st,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,opacity:0}));m.visible=false;m.renderOrder=1;scene.add(m);SCORCH.push({m,t:99})}
 crittersInit(scene)}
function scorch(x,z,r){if(G.bio&&bmain(bioAt(G.focusS||0))==='snow'&&Math.random()<.3)return;const s=SCORCH.reduce((a,b)=>b.t>a.t?b:a);s.t=0;s.m.visible=true;s.m.position.set(x,heightAt(x,z)+.07,z);s.m.rotation.y=R(0,TAU);s.m.scale.setScalar(r*R(.75,1));s.m.material.opacity=.7}
function softUpdate(dt){SFI.update(dt);SSM.update(dt);for(const s of SCORCH){if(!s.m.visible)continue;s.t+=dt;if(s.t>9){s.m.material.opacity=Math.max(0,.7*(1-(s.t-9)/4));if(s.t>13)s.m.visible=false}}
 crittersUpdate(dt)}
function scorchClear(){for(const s of SCORCH){s.m.visible=false;s.t=99}}
/* fogo e fumaça macios */
function softFire(x,y,z,n,r,big){for(let i=0;i<n;i++){const a=R(0,TAU),sp=R(1,4)*r/3;SFI.emit(x+R(-.3,.3)*r,y+R(0,.4)*r,z+R(-.3,.3)*r,Math.cos(a)*sp,R(1.5,4),Math.sin(a)*sp,R(.3,.6)*(big?1.3:1),R(.8,1.4)*r,R(1.6,2.6)*r,pick(['#ffd88a','#ffb050','#ff8a3a']),.9,{drag:3,c2:'#ff4a1a',fin:.08})}}
function softSmoke(x,y,z,n,r,col='#6a625c',a0=.75,up=2){for(let i=0;i<n;i++){const a=R(0,TAU),sp=R(.5,2.2)*r/3;SSM.emit(x+R(-.4,.4)*r,y+R(0,.5)*r,z+R(-.4,.4)*r,Math.cos(a)*sp,R(.6,1.4)*up,Math.sin(a)*sp,R(1.2,2.4),R(.8,1.3)*r,R(2,3.2)*r,col,a0,{drag:1.4,grav:-.4,fin:.12})}}

/* ---------- bichos: pássaros em bando e borboletas ---------- */
const CRIT={birds:[],bfl:[],mB:null,mB2:null,mF:null,mF2:null,flocks:[]};
function crittersInit(scene){
 const bird=(up)=>{const y=up?.28:-.18;return M([P(triGeo([0,0,.18,-.75,y,-.05,0,0,-.18]),'#3a3430'),P(triGeo([0,0,.18,0,0,-.18,.75,y,-.05]),'#3a3430'),P(BOX(.12,.1,.45),'#2a2420',0,0,0)])};
 const bfly=(open)=>{const a=open?0:.9,c=Math.cos(a),s=Math.sin(a);return M([P(triGeo([0,0,.12,-.3*c,.3*s,.18,-.26*c,.26*s,-.16]),'#ffffff'),P(triGeo([0,0,.12,.26*c,.26*s,-.16,.3*c,.3*s,.18]),'#ffffff'),P(BOX(.04,.04,.24),'#2a2420',0,0,0)])};
 const mk=(geo,n)=>{const m=new THREE.InstancedMesh(geo,MAT.vcd,n);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.frustumCulled=false;m.count=n;m.castShadow=true;scene.add(m);return m};
 CRIT.mB=mk(bird(1),24);CRIT.mB2=mk(bird(0),24);CRIT.mF=mk(bfly(1),26);CRIT.mF2=mk(bfly(0),26);CRIT.mF.castShadow=CRIT.mF2.castShadow=false;
 const cols=['#ffd04a','#ff8a5a','#9ad8ff','#ffffff','#e88ae0','#ff6a4a'];for(let i=0;i<26;i++){_c.set(cols[i%cols.length]);CRIT.mF.setColorAt(i,_c);CRIT.mF2.setColorAt(i,_c);CRIT.bfl.push({x:0,y:-99,z:0,vx:0,vz:0,ph:R(0,TAU),t:R(0,3)})}
 for(let i=0;i<24;i++)CRIT.birds.push({f:Math.floor(i/8),ox:0,oz:0,oy:0,ph:R(0,TAU)})}
function crittersUpdate(dt){if(!G.bio||!CRIT.mB)return;const f=G.focus,b=bioAt(G.focusS||0),bm=bmain(b),wet=ENV.cur&&(ENV.cur.rain>.2||ENV.cur.snow>.2),dark=bm==='mine'||bm==='lava';
 const hide=(m,i)=>{_m4.makeScale(0,0,0);m.setMatrixAt(i,_m4)};
 /* bandos: 3 grupos em V atravessando o céu */
 while(CRIT.flocks.length<3)CRIT.flocks.push({t:99,x:0,z:0,dx:1,dz:0,y:16});
 CRIT.flocks.forEach((F,fi)=>{F.t+=dt;if(F.t>F.dur||!F.dur){if(dark||Math.random()>dt*.4&&F.dur){F.on=false}else{const a=R(0,TAU);F.dx=Math.cos(a);F.dz=Math.sin(a);F.x=f.x-F.dx*60+R(-20,20);F.z=f.z-F.dz*60+R(-20,20);F.y=R(12,18);F.t=0;F.dur=R(14,20);F.on=true;F.sp=R(6,8.5)}}
  if(F.on){F.x+=F.dx*F.sp*dt;F.z+=F.dz*F.sp*dt}});
 const yaw=new THREE.Euler();for(let i=0;i<24;i++){const bd=CRIT.birds[i],F=CRIT.flocks[bd.f],k=i%8;if(!F.on||bm==='lava'){hide(CRIT.mB,i);hide(CRIT.mB2,i);continue}
  const row=Math.ceil(k/2),side=k%2?-1:1,bx=F.x-F.dx*row*1.6+(-F.dz)*side*row*1.3,bz=F.z-F.dz*row*1.6+F.dx*side*row*1.3,by=F.y+Math.sin(G.clock*1.3+i)*.4;bd.ph+=dt*(9+k*.3);
  const up=Math.sin(bd.ph)>0,s=bm==='snow'?.9:1;_m4.compose(_v.set(bx,by,bz),_q.setFromEuler(yaw.set(0,Math.atan2(F.dx,F.dz),Math.sin(G.clock+i)*.15)),_s.set(s,s,s));
  (up?CRIT.mB:CRIT.mB2).setMatrixAt(i,_m4);hide(up?CRIT.mB2:CRIT.mB,i)}
 CRIT.mB.instanceMatrix.needsUpdate=CRIT.mB2.instanceMatrix.needsUpdate=true;
 /* borboletas perto do carrinho, só com tempo bom no campo */
 const okF=bm==='prairie'&&!wet&&b.prairie>.6;
 for(let i=0;i<26;i++){const q=CRIT.bfl[i];if(!okF){hide(CRIT.mF,i);hide(CRIT.mF2,i);q.y=-99;continue}
  if(q.y<-50||Math.hypot(q.x-f.x,q.z-f.z)>30){const a=R(0,TAU),r=R(8,26);q.x=f.x+Math.cos(a)*r;q.z=f.z+Math.sin(a)*r;const h=heightAt(q.x,q.z);if(h<WATERY+.2){q.y=-99;hide(CRIT.mF,i);hide(CRIT.mF2,i);continue}q.y=h+R(.6,1.6)}
  q.t+=dt;if(q.t>1.2){q.t=0;const a=R(0,TAU);q.vx=Math.cos(a)*1.6;q.vz=Math.sin(a)*1.6}q.x+=q.vx*dt;q.z+=q.vz*dt;const gh=heightAt(q.x,q.z);q.y=lerp(q.y,gh+.9+Math.sin(G.clock*2+i)*.5,damp(2,dt));q.ph+=dt*22;
  const op=Math.sin(q.ph)>0;_m4.compose(_v.set(q.x,q.y,q.z),_q.setFromEuler(yaw.set(0,Math.atan2(q.vx,q.vz),0)),_s.set(1,1,1));(op?CRIT.mF:CRIT.mF2).setMatrixAt(i,_m4);hide(op?CRIT.mF2:CRIT.mF,i)}
 CRIT.mF.instanceMatrix.needsUpdate=CRIT.mF2.instanceMatrix.needsUpdate=true}
/* ================= efeitos especiais com texturas (Kenney Particle Pack e Smoke Particles, CC0) =================
   duas nuvens de sprites com atlas 8x4: ADD (brilhos somados: clarões, faíscas, estrelas, raios, anéis)
   e ALPHA (fumaça branca, bolas de fogo, fumaça preta, clarões amarelos, terra). Cada partícula escolhe
   uma célula do atlas, gira, cresce e muda de cor ao longo da vida. Faíscas rápidas viram riscos de luz. */
const XA={MZ:[0,1,2,3,4],FLARE:5,LIGHT:6,LIGHT2:7,ARC:[8,9,10,11],STAR:[12,13,14,15],WISP:[16,17,18,19],FIRE:[20,21],RUNE:22,CROSS:23,RING:24,GLOW:25,TWIRL:[26,27],TRACE:28,SLASH:29,STARI:30,PLUS:31};
const XB={PUFF:[0,1,2,3,4,5,6,7],EXPL:[8,9,10,11,12,13,14,15],BLACK:[16,17,18,19,20,21,22,23],FLASH:[24,25,26,27],DIRT:[28,29,30],SMK:31};
class AtlasP{
 constructor(scene,max,url,additive,ro){this.max=max;this.p=[];const g=new THREE.BufferGeometry();
  this.pos=new Float32Array(max*3);this.col=new Float32Array(max*3);this.sz=new Float32Array(max);this.al=new Float32Array(max);this.ce=new Float32Array(max);this.ro=new Float32Array(max);
  const A=(k,a,n)=>g.setAttribute(k,new THREE.BufferAttribute(a,n).setUsage(THREE.DynamicDrawUsage));A('position',this.pos,3);A('color',this.col,3);A('size',this.sz,1);A('alpha',this.al,1);A('cell',this.ce,1);A('rot',this.ro,1);
  const tex=new THREE.TextureLoader().load(url);tex.userData.keep=1;tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.anisotropy=1;
  this.mat=new THREE.ShaderMaterial({uniforms:{map:{value:tex},uH:{value:800},uRc:{value:additive?.8:1.6}},transparent:true,depthWrite:false,extensions:{fragDepth:true},blending:additive?THREE.AdditiveBlending:THREE.NormalBlending,
   vertexShader:'attribute float size;attribute float alpha;attribute float cell;attribute float rot;attribute vec3 color;varying vec3 vC;varying float vA,vCe,vR,vZ0,vZd;uniform float uH,uRc;void main(){vC=color;vA=alpha;vCe=cell;vR=rot;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;float rad=min(size*.45,uRc);vec4 cf=projectionMatrix*vec4(mv.xyz+vec3(0.,0.,rad),1.);vZ0=gl_Position.z/gl_Position.w;vZd=vZ0-cf.z/cf.w;gl_PointSize=min(size*projectionMatrix[1][1]*uH*.5,1024.);}',
   fragmentShader:'uniform sampler2D map;varying vec3 vC;varying float vA,vCe,vR,vZ0,vZd;void main(){{vec2 q0=gl_PointCoord-.5;float h=sqrt(max(0.,1.-dot(q0,q0)*4.));gl_FragDepthEXT=(vZ0-vZd*h)*.5+.5;}vec2 p=gl_PointCoord-.5;float c=cos(vR),s=sin(vR);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y)+.5;if(p.x<.01||p.x>.99||p.y<.01||p.y>.99)discard;float cx=mod(vCe,8.),cy=floor(vCe/8.);vec4 t=texture2D(map,vec2((cx+p.x)/8.,1.-(cy+p.y)/4.));gl_FragColor=vec4(vC*t.rgb,t.a*vA);if(gl_FragColor.a<.004)discard;}'});
  this.pts=new THREE.Points(g,this.mat);this.pts.frustumCulled=false;this.pts.renderOrder=ro||3;g.setDrawRange(0,0);scene.add(this.pts);this.g=g}
 /* o: {v:[vx,vy,vz], life, s0, s1, col, c2, a, cell, rot, spin, grav, drag, fin, sz(curva: 0=raiz,1=linear,2=rápido)} */
 emit(x,y,z,o){if(this.p.length>=this.max)this.p.shift();const c=_c.set(o.col||'#ffffff');const v=o.v||[0,0,0];const cell=Array.isArray(o.cell)?pick(o.cell):(o.cell||0);
  this.p.push({x,y,z,vx:v[0],vy:v[1],vz:v[2],t:-(o.delay||0),life:o.life||.5,s0:(o.s0??.5)*FXS,s1:(o.s1??o.s0??.5)*FXS,r:c.r,g:c.g,b:c.b,a0:o.a??1,cell,rot:o.rot??R(0,TAU),spin:o.spin??0,grav:o.grav??0,drag:o.drag??1.5,fin:o.fin??.08,c2:o.c2?new THREE.Color(o.c2):null,sz:o.sz??0,fo:o.fo??1})}
 update(dt){let n=0;const P=this.pos,C=this.col,S=this.sz,A=this.al,E=this.ce,O=this.ro;
  for(let i=this.p.length-1;i>=0;i--){const q=this.p[i];q.t+=dt;if(q.t<0)continue;if(q.t>=q.life){this.p.splice(i,1);continue}q.vy-=q.grav*dt;const k=Math.exp(-q.drag*dt);q.vx*=k;q.vy*=k;q.vz*=k;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.rot+=q.spin*dt}
  for(const q of this.p){if(q.t<0)continue;const f=q.t/q.life;P[n*3]=q.x;P[n*3+1]=q.y;P[n*3+2]=q.z;let r=q.r,g=q.g,b=q.b;if(q.c2){r=lerp(r,q.c2.r,f);g=lerp(g,q.c2.g,f);b=lerp(b,q.c2.b,f)}
   C[n*3]=r;C[n*3+1]=g;C[n*3+2]=b;const fs=q.sz===1?f:q.sz===2?1-(1-f)*(1-f)*(1-f):Math.sqrt(f);S[n]=lerp(q.s0,q.s1,fs);A[n]=q.a0*Math.min(1,f/q.fin)*Math.pow(1-f,q.fo);E[n]=q.cell;O[n]=q.rot;n++}
  this.g.setDrawRange(0,n);for(const k of['position','color','size','alpha','cell','rot'])this.g.attributes[k].needsUpdate=true;this.mat.uniforms.uH.value=renderer.domElement.height}
 clear(){this.p.length=0;this.g.setDrawRange(0,0)}}
/* faíscas que viram riscos de luz (desenhadas como feixes a cada quadro) */
class Streaks{constructor(max){this.max=max;this.p=[]}
 emit(x,y,z,vx,vy,vz,life,w,c,g,o={}){if(this.p.length>=this.max)this.p.shift();this.p.push({x,y,z,vx,vy,vz,t:0,life,w,c,g,grav:o.grav??14,drag:o.drag??2.2,k:o.k??.05})}
 update(dt){for(let i=this.p.length-1;i>=0;i--){const q=this.p[i];q.t+=dt;if(q.t>=q.life){this.p.splice(i,1);continue}q.vy-=q.grav*dt;const k=Math.exp(-q.drag*dt);q.vx*=k;q.vy*=k;q.vz*=k;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;
   const f=1-q.t/q.life;_tq1.set(q.x,q.y,q.z);_tq2.set(q.x-q.vx*q.k,q.y-q.vy*q.k,q.z-q.vz*q.k);glowBeam(_tq2,_tq1,q.w*1.5*(.35+.65*f),.03,q.c,q.g)}}
 clear(){this.p.length=0}}
let XAD=null,XAL=null,XST=null;const FXS=1.7;
function fx2Init(scene){XAD=new AtlasP(scene,700,'fx/vfx_add.webp',true,5);XAL=new AtlasP(scene,500,'fx/vfx_alpha.webp',false,4);XST=new Streaks(160)}
function fx2Update(dt){if(!XAD)return;XAD.update(dt);XAL.update(dt);XST.update(dt)}
function fx2Clear(){if(!XAD)return;XAD.clear();XAL.clear();XST.clear()}
/* ângulo na tela de uma direção no mundo (para virar clarões de disparo e riscos) */
const _sa=new THREE.Vector3(),_sb=new THREE.Vector3();
function scrAng(p,d){_sa.copy(p).project(camera);_sb.copy(p).add(d).project(camera);return Math.atan2((_sb.y-_sa.y)*innerHeight,(_sb.x-_sa.x)*innerWidth)}
/* clarão de disparo virado para onde o cano aponta (a textura aponta para cima) */
function mzFlash(p,d,size,col,c2,life){const a=scrAng(p,d)-Math.PI/2;XAD.emit(p.x+d.x*size*.32,p.y+d.y*size*.32,p.z+d.z*size*.32,{cell:XA.MZ,life:life||.07,s0:size*.75,s1:size*1.1,col,c2,rot:-a,fin:.01,fo:1.5})}
function burstStreaks(x,y,z,n,sp,c,g,o={}){for(let i=0;i<n;i++){const a=R(0,TAU),s=R(.5,1)*sp,u=o.up??R(.3,1.1);XST.emit(x,y,z,Math.cos(a)*s,u*s,Math.sin(a)*s,R(.18,.4)*(o.lf||1),o.w||.06,c,g,o)}}
function coneStreaks(p,d,n,sp,spread,c,g,o={}){for(let i=0;i<n;i++){const s=R(.6,1)*sp;XST.emit(p.x,p.y,p.z,(d.x+R(-spread,spread))*s,(d.y+R(-spread*.5,spread))*s,(d.z+R(-spread,spread))*s,R(.1,.25),o.w||.05,c,g,o)}}

/* ---------- disparos ---------- */
const _fd=new THREE.Vector3();
function fxShot(kind,p,tg,o={}){if(!XAD)return;const d=_fd.copy(tg).sub(p);const L=d.length()||1;d.multiplyScalar(1/L);
 if(kind==='gat'){const air=o.air;mzFlash(p,d,R(1.1,1.5),air?'#bfe4ff':'#ffd88a',air?'#3a7aff':'#ff7a1a',.06);
  XAD.emit(p.x,p.y,p.z,{cell:XA.LIGHT,life:.07,s0:1.4,s1:1.8,col:air?'#9fd0ff':'#ffb050',a:.7,fin:.01});
  if(Math.random()<.5)coneStreaks(p,d,2,14,.25,'#fff2b0','#ff9a2a',{grav:6,lf:.6});
  if(Math.random()<.25)XAL.emit(p.x,p.y,p.z,{cell:XB.PUFF,life:.6,s0:.3,s1:1,col:'#d8d2c8',a:.35,v:[d.x*1.2,.8,d.z*1.2],drag:2.5,spin:R(-1,1)})}
 else if(kind==='can'||kind==='mor'){const big=kind==='can'?1:.8;mzFlash(p,d,(kind==='mor'?2.6:3.2)*(o.big?1.3:1),'#fff0b0','#ff6a10',.1);
  XAD.emit(p.x,p.y,p.z,{cell:XA.LIGHT,life:.12,s0:2.6*big,s1:3.6*big,col:'#ffb048',a:.9,fin:.01});
  XAD.emit(p.x,p.y,p.z,{cell:XA.FLARE,life:.14,s0:4*big,s1:5*big,col:'#fff0c0',a:.9,fin:.01,rot:0});
  XAD.emit(p.x,p.y,p.z,{cell:XA.RING,life:.28,s0:.6,s1:3.8*big,col:'#fff0d0',a:.55,fin:.01,sz:2});
  for(let i=0;i<7;i++){const s=R(1.5,4.5);XAL.emit(p.x+d.x*.4,p.y+d.y*.4,p.z+d.z*.4,{cell:XB.PUFF,life:R(.9,1.5),s0:R(.5,.9),s1:R(1.8,2.8)*big,col:'#efe9df',c2:'#a8a19a',a:.7,v:[d.x*s+R(-1,1),d.y*s+R(.3,1.4),d.z*s+R(-1,1)],drag:3,grav:-.6,spin:R(-.8,.8),fin:.03,sz:2})}
  coneStreaks(p,d,6,16,.35,'#fff1b0','#ff8a2a',{grav:10});
  for(let i=0;i<3;i++)XAL.emit(p.x,p.y,p.z,{cell:XB.FLASH,life:.16,s0:.8,s1:1.8*big,col:'#ffffff',a:.9,v:[d.x*4,d.y*4+.5,d.z*4],drag:6,fin:.01})}
 else if(kind==='bal'){XAD.emit(p.x,p.y,p.z,{cell:XA.TWIRL,life:.22,s0:.6,s1:1.8,col:'#fff6dc',a:.7,rot:-scrAng(p,d),fin:.01,sz:2});
  for(let i=0;i<3;i++)XAL.emit(p.x,p.y,p.z,{cell:XB.PUFF,life:.5,s0:.3,s1:.9,col:'#f2ead8',a:.4,v:[d.x*3+R(-.5,.5),R(.2,.8),d.z*3+R(-.5,.5)],drag:4,spin:R(-1,1)})}
 else if(kind==='tes'){XAD.emit(p.x,p.y,p.z,{cell:XA.ARC,life:.16,s0:1.6,s1:2.4,col:'#bff6ff',c2:'#3a8aff',a:1,fin:.01});XAD.emit(p.x,p.y,p.z,{cell:XA.LIGHT,life:.18,s0:2,s1:2.6,col:'#6ad8ff',a:.8,fin:.01});
  XAD.emit(tg.x,tg.y,tg.z,{cell:XA.ARC,life:.2,s0:1.4,s1:2.2,col:'#dffbff',c2:'#5a9aff',a:1,fin:.01});XAD.emit(tg.x,tg.y,tg.z,{cell:XA.STAR,life:.16,s0:1.8,s1:.6,col:'#ffffff',a:1,fin:.01,rot:0,sz:1});
  burstStreaks(tg.x,tg.y,tg.z,4,7,'#ffffff','#5ad0ff',{grav:4,lf:.6,w:.04})}
 else if(kind==='gel'){XAD.emit(tg.x,tg.y,tg.z,{cell:XA.STAR,life:.3,s0:1.6,s1:.4,col:'#ffffff',c2:'#7fd8ff',a:1,fin:.01,rot:R(0,1),spin:3,sz:1});
  for(let i=0;i<5;i++)XAD.emit(tg.x,tg.y,tg.z,{cell:XA.STARI,life:R(.4,.7),s0:.35,s1:.1,col:'#dff6ff',a:.9,v:[R(-3,3),R(1,4),R(-3,3)],grav:6,drag:1.5,spin:R(-6,6),sz:1})}}
/* chama do lança-chamas: línguas de fogo texturizadas */
function fxFlame(p,vx,vy,vz,blue){if(!XAD)return;XAD.emit(p.x,p.y,p.z,{cell:XA.WISP,life:R(.35,.55),s0:.6,s1:R(2.2,3),col:blue?'#bfe6ff':'#ffe08a',c2:blue?'#1a4aff':'#ff3a10',a:.85,v:[vx,vy,vz],drag:2.6,grav:-2.5,spin:R(-3,3),fin:.05});
 if(Math.random()<.35)XAL.emit(p.x+vx*.05,p.y,p.z+vz*.05,{cell:XB.EXPL,life:R(.4,.6),s0:.4,s1:R(1.4,2),col:blue?'#8fc0ff':'#ffffff',a:.8,v:[vx*.85,vy+.6,vz*.85],drag:2.8,grav:-2,spin:R(-2,2),fin:.06})}
/* acerto de projétil */
function fxHit(x,y,z,kind){if(!XAD)return;
 if(kind==='gat'){XAD.emit(x,y,z,{cell:XA.STAR,life:.09,s0:.9,s1:.3,col:'#fff2b0',a:1,fin:.01,rot:R(0,1),sz:1});if(Math.random()<.6)burstStreaks(x,y,z,2,6,'#fff2b0','#ff9a2a',{lf:.5,w:.04})}
 else if(kind==='bal'){XAD.emit(x,y,z,{cell:XA.SLASH,life:.18,s0:1.6,s1:1.2,col:'#fff6dc',a:.9,fin:.01});burstStreaks(x,y,z,4,6,'#fff1c0','#ffb040',{lf:.6,w:.05})}}
/* explosão em camadas: clarão, bola de fogo, fumaça escura, faíscas e terra */
function fxBoom(x,y,z,r,big){if(!XAD)return;const k=r/3;
 XAD.emit(x,y+.5,z,{cell:XA.LIGHT,life:.18,s0:r*1.6,s1:r*2.4,col:'#ffe0a0',a:1,fin:.01});
 XAD.emit(x,y+.5,z,{cell:XA.FLARE,life:.2,s0:r*2.4,s1:r*3,col:'#fff4d0',a:.9,fin:.01,rot:0});
 XAD.emit(x,y+.3,z,{cell:XA.RING,life:.35,s0:r*.4,s1:r*2.6,col:'#fff0c8',a:.6,fin:.01,sz:2});
 const nf=big?9:6;for(let i=0;i<nf;i++){const a=R(0,TAU),s=R(1,4)*k;XAL.emit(x+R(-.4,.4)*k,y+R(.3,1)*k,z+R(-.4,.4)*k,{cell:XB.EXPL,life:R(.45,.75),s0:R(.8,1.3)*k,s1:R(2.2,3.2)*k,col:'#ffffff',c2:'#ffc8a0',a:1,v:[Math.cos(a)*s,R(1.5,4)*k,Math.sin(a)*s],drag:3.2,grav:-1,spin:R(-1.2,1.2),fin:.02,sz:2})}
 for(let i=0;i<(big?5:3);i++){const a=R(0,TAU),s=R(1,3)*k;XAD.emit(x,y+R(.4,1)*k,z,{cell:i%2?XA.FIRE:XA.GLOW,life:R(.25,.4),s0:R(.8,1.2)*k,s1:R(2,2.8)*k,col:'#ffd080',c2:'#ff4a10',a:.9,v:[Math.cos(a)*s,R(1,3)*k,Math.sin(a)*s],drag:3,spin:R(-2,2),fin:.02,sz:2})}
 for(let i=0;i<(big?7:4);i++){const a=R(0,TAU),s=R(.5,2)*k;XAL.emit(x+R(-.6,.6)*k,y+R(.6,1.4)*k,z+R(-.6,.6)*k,{cell:XB.BLACK,delay:R(.08,.22),life:R(1.3,2.2),s0:R(1,1.6)*k,s1:R(3,4.2)*k,col:'#ffffff',c2:'#8a8480',a:.75,v:[Math.cos(a)*s,R(1.5,3)*k,Math.sin(a)*s],drag:2,grav:-.8,spin:R(-.6,.6),fin:.15})}
 for(let i=0;i<(big?3:2);i++)XAL.emit(x,y+.3,z,{cell:XB.DIRT,life:R(.5,.8),s0:r*.5,s1:r*1.4,col:'#7a5a3c',a:.85,v:[R(-1,1),R(3,5),R(-1,1)],grav:9,drag:1.5,spin:R(-2,2),fin:.02});
 burstStreaks(x,y+.5,z,big?14:8,R(9,13)*Math.sqrt(k),'#fff4c0','#ff8a2a',{grav:16,w:.07})}

/* ---------- melhorias, construção e conserto ---------- */
function fxUpgrade(x,y,z,col='#ffd04a',big){if(!XAD)return;const s=big?1.4:1;
 XAD.emit(x,y,z,{cell:XA.FLARE,life:.35,s0:6*s,s1:3*s,col:'#fff6d8',a:1,fin:.01,rot:0});
 XAD.emit(x,y+.3,z,{cell:XA.RUNE,life:1,s0:1.5*s,s1:4.8*s,col,a:1,fin:.04,spin:2.5,sz:2,fo:.6});XAD.emit(x,y+.3,z,{cell:XA.RUNE,life:1,s0:1.5*s,s1:4.8*s,col:'#ffffff',a:.5,fin:.04,spin:-2,sz:2,fo:.6});
 XAD.emit(x,y+.3,z,{cell:XA.RING,life:.6,s0:.5,s1:5*s,col,a:.8,fin:.01,sz:2});
 /* coluna de luz */
 _tq1.set(x,y-1,z);_tq2.set(x,y+6*s,z);glowBeam(_tq1,_tq2,.55*s,.5,'#fffbe8',col);for(let i=0;i<6;i++)XAD.emit(x,y-.5+i*.9*s,z,{cell:XA.GLOW,delay:i*.04,life:.5,s0:1.6*s,s1:.6,col,a:.7,fin:.05,sz:1});
 /* estrelas subindo em espiral */
 for(let i=0;i<(big?22:14);i++){const a=i/(big?22:14)*TAU,r=R(.6,1.4)*s;XAD.emit(x+Math.cos(a)*r,y-.6+R(0,.6),z+Math.sin(a)*r,{cell:i%3?XA.STARI:XA.STAR,delay:R(0,.25),life:R(.7,1.2),s0:R(.35,.6)*s,s1:.05,col:i%2?'#ffffff':col,a:1,v:[-Math.sin(a)*2,R(3,6),Math.cos(a)*2],drag:1.2,spin:R(-4,4),fin:.05,sz:1})}
 burstStreaks(x,y,z,big?16:10,9,'#fff6c8',col,{grav:8,up:R(.8,1.4),w:.06})}
function fxBuild(x,y,z){if(!XAD)return;
 for(let i=0;i<10;i++){const a=i/10*TAU;XAL.emit(x+Math.cos(a)*.8,y-.6,z+Math.sin(a)*.8,{cell:XB.PUFF,life:R(.6,1),s0:.6,s1:R(1.6,2.4),col:'#e8dcc4',c2:'#b8a88a',a:.7,v:[Math.cos(a)*4,R(.3,1.2),Math.sin(a)*4],drag:3.5,spin:R(-1,1),sz:2})}
 XAD.emit(x,y,z,{cell:XA.LIGHT,life:.25,s0:3,s1:4.5,col:'#ffd890',a:.9,fin:.01});XAD.emit(x,y,z,{cell:XA.CROSS,life:.4,s0:3.4,s1:1,col:'#fff0c0',a:1,fin:.01,rot:0,spin:2,sz:1});
 burstStreaks(x,y,z,12,10,'#fff4c0','#ffa030',{grav:14,w:.06})}
function fxHeal(x,y,z){if(!XAD)return;XAD.emit(x,y,z,{cell:XA.LIGHT,life:.5,s0:3,s1:5,col:'#8aff9a',a:.7,fin:.05});
 for(let i=0;i<9;i++)XAD.emit(x+R(-1.6,1.6),y+R(-.5,.8),z+R(-1.6,1.6),{cell:i%3?XA.STARI:XA.PLUS,delay:R(0,.4),life:R(.8,1.3),s0:R(.45,.8),s1:.2,col:i%3?'#d8ffd0':'#6aff7a',a:1,v:[0,R(2,3.5),0],drag:.8,rot:0,fin:.1,sz:1});
 XAD.emit(x,y-.8,z,{cell:XA.RING,life:.6,s0:.5,s1:5,col:'#9aff9a',a:.6,fin:.01,sz:2})}
/* inimigo derrotado: estalo de luz e fumacinha */
function fxDeath(x,y,z,sc){if(!XAD)return;XAD.emit(x,y,z,{cell:XA.STAR,life:.18,s0:1.8*sc,s1:.4,col:'#fff0d0',a:.9,fin:.01,rot:R(0,1),sz:1});
 for(let i=0;i<4;i++)XAL.emit(x+R(-.3,.3),y+R(-.2,.3),z+R(-.3,.3),{cell:XB.PUFF,life:R(.5,.8),s0:.4*sc,s1:R(1.2,1.7)*sc,col:'#efe8dc',c2:'#b0a89c',a:.65,v:[R(-1.5,1.5),R(.8,2),R(-1.5,1.5)],drag:3,spin:R(-1,1),sz:2})}
/* ================= clima e ambiente: chuva, neve, cinzas, pólen, raios, vento ================= */
const WX={clear:{petal:.45,cloud:.3,wind:.35},cloudy:{petal:.5,cloud:.42,wind:.55,dark:.12},rain:{rain:.6,cloud:.14,wind:.62,dark:.34,fog:.45},
 storm:{rain:1,cloud:.1,wind:.95,dark:.52,fog:.6,storm:1},dusty:{dust:1,wind:.9,cloud:.14,dark:.06,fog:.35},snow:{snow:.55,wind:.4,cloud:.12,dark:.1,fog:.25},
 blizzard:{snow:1,wind:1,dark:.2,fog:.75},mist:{fog:.66,dark:.24,wind:.15,cloud:.1},bog:{rain:.45,fog:.72,dark:.38,wind:.35,cloud:.12},cave:{wind:.06},ash:{ash:1,ember:1,wind:.3,cloud:.16,dark:.04,fog:.1}};
const WXK=['rain','snow','ash','ember','petal','dust','cloud','wind','dark','fog','storm'];
const WXNAME={clear:'Céu limpo',cloudy:'Nublado',rain:'Chuva',storm:'Tempestade',dusty:'Ventania',snow:'Neve',blizzard:'Nevasca',cave:'Subterrâneo',ash:'Chuva de cinzas',mist:'Névoa',bog:'Garoa no brejo'};
const WXP={prairie:{clear:.42,cloudy:.25,rain:.21,storm:.12},canyon:{clear:.55,dusty:.45},snow:{snow:.5,blizzard:.25,clear:.25},mine:{cave:1},lava:{ash:1},swamp:{mist:.6,bog:.4}};
const ENV={type:'clear',cur:{},tgt:{},flash:0,boltT:6,chug:0,wdir:new THREE.Vector2(.8,.45).normalize(),sys:{},tumble:[],t:0};
for(const k of WXK){ENV.cur[k]=0;ENV.tgt[k]=0}
function envSet(type,instant){ENV.type=type;const w=WX[type];for(const k of WXK){ENV.tgt[k]=w[k]||0;if(instant)ENV.cur[k]=ENV.tgt[k]}const a=R(-.6,.6)+(Math.random()<.5?0:Math.PI);ENV.wdir.set(Math.cos(a+Math.PI/4),Math.sin(a+Math.PI/4))}
function envPick(seg,instant){const B=W.world.bio,bk=B[clamp(seg,0,B.length-1)];const P=WXP[bk]||{clear:1};let r=Math.random(),t='clear';for(const k in P){r-=P[k];if(r<=0){t=k;break}}envSet(t,instant);return t}

/* partículas na GPU: posições fixas no mundo, "dobradas" numa caixa que segue a câmera */
function rainSys(n){const g=new THREE.BufferGeometry(),pos=new Float32Array(n*6),e=new Float32Array(n*2),rr=new Float32Array(n*2);
 for(let i=0;i<n;i++){const x=Math.random(),y=Math.random(),z=Math.random(),r=Math.random();for(let k=0;k<2;k++){pos.set([x,y,z],(i*2+k)*3);e[i*2+k]=k;rr[i*2+k]=r}}
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aEnd',new THREE.BufferAttribute(e,1));g.setAttribute('aR',new THREE.BufferAttribute(rr,1));
 const m=new THREE.ShaderMaterial({uniforms:{uTime:ENVU.uTime,uC:{value:new THREE.Vector3()},uBox:{value:new THREE.Vector3(72,34,72)},uVel:{value:new THREE.Vector3(3,-30,2)},uLen:{value:1.3},uA:{value:0},uCol:{value:new THREE.Color('#d6e6f5')}},
  vertexShader:`attribute float aEnd;attribute float aR;uniform float uTime;uniform vec3 uC,uBox,uVel;uniform float uLen;varying float vE;
  void main(){vec3 v=uVel*(.85+aR*.3);vec3 p=position*uBox+v*uTime;p=mod(p-uC+uBox*.5,uBox)+uC-uBox*.5;p-=normalize(v)*uLen*aEnd;vE=aEnd;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform float uA;uniform vec3 uCol;varying float vE;void main(){gl_FragColor=vec4(uCol,uA*(1.-vE*.8));}`,transparent:true,depthWrite:false});
 const L=new THREE.LineSegments(g,m);L.frustumCulled=false;L.userData.n=n;L.renderOrder=3;return L}
function flakeSys(n,o){const g=new THREE.BufferGeometry(),pos=new Float32Array(n*3),rr=new Float32Array(n),col=new Float32Array(n*3);
 for(let i=0;i<n;i++){pos[i*3]=Math.random();pos[i*3+1]=Math.random();pos[i*3+2]=Math.random();rr[i]=Math.random();const c=new THREE.Color(o.cols?pick(o.cols):'#ffffff');col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aR',new THREE.BufferAttribute(rr,1));g.setAttribute('aCol',new THREE.BufferAttribute(col,3));
 const m=new THREE.ShaderMaterial({uniforms:{uTime:ENVU.uTime,uC:{value:new THREE.Vector3()},uBox:{value:new THREE.Vector3(...(o.box||[66,30,66]))},uVel:{value:new THREE.Vector3()},uSway:{value:o.sway},uSize:{value:o.size},uA:{value:0},uPx:{value:1}},
  vertexShader:`attribute float aR;attribute vec3 aCol;uniform float uTime,uSway,uSize,uPx;uniform vec3 uC,uBox,uVel;varying vec3 vC;
  void main(){vec3 p=position*uBox+uVel*uTime*(.7+aR*.6);p.x+=sin(uTime*1.3+aR*40.)*uSway;p.z+=cos(uTime*1.1+aR*25.)*uSway;p.y+=sin(uTime*.9+aR*17.)*uSway*.4;p=mod(p-uC+uBox*.5,uBox)+uC-uBox*.5;
  vC=aCol;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=uSize*(.55+aR*.9)*uPx;}`,
  fragmentShader:`uniform float uA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vC,uA*smoothstep(.5,.12,d));}`,
  transparent:true,depthWrite:false,blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending});
 const p=new THREE.Points(g,m);p.frustumCulled=false;p.userData.n=n;p.renderOrder=3;return p}
let TUMB_G=null;
function envInit(scene){const S=ENV.sys;
 S.rain=rainSys(2800);S.snow=flakeSys(2400,{size:5.5,sway:.7});S.ash=flakeSys(1400,{size:3.6,sway:.5,cols:['#5a4e4c','#6e6260','#8a7e7a']});
 S.ember=flakeSys(420,{size:3.4,sway:.9,add:1,cols:['#ff8a3a','#ffb84a','#ff5a2a']});S.petal=flakeSys(520,{size:4.2,sway:1.1,box:[60,16,60],cols:['#fff6c8','#ffffff','#ffd3e6','#fff1a0']});
 S.dust=flakeSys(2200,{size:4.6,sway:.5,box:[66,14,66],cols:['#e8c08a','#d9a86a','#f0d2a0']});
 for(const k in S)scene.add(S[k]);
 TUMB_G=M([P(ICO(.55,1),'#a8834f'),P(ICO(.38,0),'#8a6a3a',0,0,0,.5,.5,0)]);
 const f=document.createElement('div');f.id='flash';($('vig')||$('c')).after(f);ENV.flashEl=f}
function lightning(){const f=G.focus,x=f.x+R(-22,22),z=f.z+R(-18,18),y0=heightAt(x,z);let a=V3(x+R(-6,6),y0+42,z+R(-6,6));
 for(let k=1;k<=11;k++){const t=k/11,b=V3(lerp(a.x,x,.3)+R(-1.6,1.6)*(1-t),lerp(y0+42,y0,t),lerp(a.z,z,.3)+R(-1.6,1.6)*(1-t));BM.add(a,b,.55*(1-t*.4),.32,'#f2f6ff');
  if(k===4||k===7){let c=b.clone();for(let j=0;j<3;j++){const d=V3(c.x+R(-2.5,2.5),c.y-R(2,4),c.z+R(-2.5,2.5));BM.add(c,d,.22,.22,'#e6eeff');c=d}}a=b}
 fxRing(x,y0,z,4,'#eef4ff',.4);sparks(x,y0+.4,z,14,'#eef4ff');ENV.flash=1;const dl=R(.15,1.1);setTimeout(()=>sfx('thunder',0,x,z),dl*1000)}
const _wc=new THREE.Color();
function envUpdate(dt){ENV.t+=dt;ENVU.uTime.value=ENV.t;const c=ENV.cur,T=ENV.tgt,k=damp(.4,dt);for(const q of WXK)c[q]+=(T[q]-c[q])*k;
 const b=G.bio||{},under=b.mine||0,open=1-under,f=G.focus,S=ENV.sys;
 /* vento e nuvens */
 const gust=.8+.25*Math.sin(ENV.t*.37)+.15*Math.sin(ENV.t*1.13+1);ENVU.uWind.value=(.12+c.wind*.95)*gust*(1-under*.9);
 ENVU.uCloud.value=c.cloud*open*(1-DAY.night*.85);ENVU.uCloudOff.value.addScaledVector(ENV.wdir,-dt*.016*(1.2+c.wind*5));
 /* luz e neblina */
 const dark=c.dark*open;sun.intensity*=1-dark*.72;hemi.intensity*=1-dark*.28;
 _wc.set(ENV.type==='dusty'?'#d9a46a':(ENV.type==='snow'||ENV.type==='blizzard')?'#e6eef7':'#8794a2');_wc.lerp(SKY.nFog,DAY.night*.85);const fk=c.fog*open;scene.fog.color.lerp(_wc,fk*.55);scene.background.copy(scene.fog.color);
 scene.fog.near=lerp(128,92,fk);scene.fog.far=lerp(215,172,fk);
 if(ENV.flash>0){ENV.flash=Math.max(0,ENV.flash-dt*3.2);const fl=ENV.flash*(ENV.flash>.6||ENV.flash<.3?1:.35);hemi.intensity+=fl*1.5;sun.intensity+=fl*.7;ENV.flashEl.style.opacity=(fl*.4).toFixed(3)}
 else if(ENV.flashEl.style.opacity!=='0')ENV.flashEl.style.opacity='0';
 if(c.storm>.5&&open>.5&&G.state!=='title'){ENV.boltT-=dt;if(ENV.boltT<=0){ENV.boltT=R(5,12);lightning()}}
 /* partículas */
 const px=renderer.getPixelRatio(),wd=ENV.wdir,ws=c.wind;
 const setS=(sys,a,vx,vy,vz,cy,frac)=>{const u=sys.material.uniforms;u.uA.value=a;sys.visible=a>.01;if(!sys.visible)return;u.uC.value.set(f.x,f.y+cy,f.z);u.uVel.value.set(vx,vy,vz);if(u.uPx)u.uPx.value=px;
  sys.geometry.setDrawRange(0,Math.ceil(sys.userData.n*clamp(frac,0,1))*(sys.isLineSegments?2:1))};
 setS(S.rain,.34*Math.min(1,c.rain*1.6)*open,wd.x*(4+ws*9),-30,wd.y*(4+ws*9),9,c.rain);
 setS(S.snow,.9*Math.min(1,c.snow*1.5)*open,wd.x*(1+ws*11),-3.2-ws*2,wd.y*(1+ws*11),8,c.snow);
 setS(S.ash,.8*c.ash*(b.lava||0),wd.x*1.2,-1.1,wd.y*1.2,8,c.ash);setS(S.ember,.9*c.ember*(b.lava||0),wd.x*.8,1.6,wd.y*.8,4,c.ember);
 setS(S.petal,.75*c.petal*(b.prairie||0),wd.x*(.8+ws*2.5),-.15,wd.y*(.8+ws*2.5),3,1);setS(S.dust,.85*c.dust*(b.canyon||0),wd.x*14,-.4,wd.y*14,3,c.dust);
 /* respingos de chuva */
 let n=dt*75*c.rain*open;while(Math.random()<n){n--;const x=f.x+R(-24,24),z=f.z+R(-20,20),y=heightAt(x,z);PF.emit(x,Math.max(y,WATERY)+.05,z,R(-.6,.6),R(1,2),R(-.6,.6),R(.12,.22),R(.06,.1),0,'#e8f2ff',{grav:14,drag:1})}
 /* folhas e riscos de vento */
 n=dt*7*ws*(b.prairie||0)*(c.rain>.3?1.6:1);while(Math.random()<n){n--;const x=f.x-wd.x*22+R(-20,20),z=f.z-wd.y*22+R(-20,20);PF.emit(x,heightAt(x,z)+R(1,4),z,wd.x*R(3,6),R(-.3,.8),wd.y*R(3,6),R(3,5),R(.09,.14),R(.06,.1),pick(['#6fbf4c','#8ccf55','#d9c070','#e8862e']),{drag:.25,grav:.8})}
 if(ws>.55&&open>.5){n=dt*ws*2.2;while(Math.random()<n){n--;const x=f.x+R(-22,22),z=f.z+R(-18,18),y=heightAt(x,z)+R(1.5,5),l=R(2.5,5);BM.add(V3(x,y,z),V3(x+wd.x*l,y+R(-.2,.2),z+wd.y*l),.05,.55,'#f6fbff')}}
 /* rolos de mato no cânion */
 if((b.canyon||0)>.5&&ws>.5&&ENV.tumble.length<3&&Math.random()<dt*.25*ws){const m=new THREE.Mesh(TUMB_G,MAT.veg);m.castShadow=true;const x=f.x-wd.x*30+R(-15,15),z=f.z-wd.y*30+R(-15,15);m.position.set(x,heightAt(x,z)+.5,z);scene.add(m);ENV.tumble.push({m,t:0,v:R(5,8),ph:R(0,6)})}
 for(let i=ENV.tumble.length-1;i>=0;i--){const q=ENV.tumble[i],m=q.m;q.t+=dt;m.position.x+=wd.x*q.v*dt;m.position.z+=wd.y*q.v*dt;const g=heightAt(m.position.x,m.position.z);m.position.y=g+.5+Math.abs(Math.sin(q.t*3+q.ph))*.9;
  m.rotation.x+=dt*q.v*1.2;m.rotation.z+=dt*q.v*.5;if(q.t>12){scene.remove(m);ENV.tumble.splice(i,1)}}
 /* som ambiente */
 auAmb({wind:(.15+.85*ws)*(1-under*.8),rain:c.rain*open,lava:(b.lava||0)*.9,cave:under,roll:G.state==='play'?clamp(G.v/G.vMax,0,1):0});
 if((b.prairie||0)>.5&&c.rain<.2&&Math.random()<dt*.28)sfx('bird',0,f.x+R(-22,22),f.z+R(-20,20));
 if((b.snow||0)>.6&&Math.random()<dt*.04)sfx('howl',0,f.x+R(-30,30),f.z+R(-30,30),.5);
 if(under>.5&&Math.random()<dt*.6)sfx('drip',0,f.x+R(-20,20),f.z+R(-20,20));
 birdsUpd(dt,b,c);
 if(G.state==='play'&&G.v>.3){ENV.chug+=G.v*dt;if(ENV.chug>2.3){ENV.chug=0;sfx('chug',0,undefined,undefined,.45+.65*G.v/G.vMax)}}}
function envClear(){for(const q of ENV.tumble)scene.remove(q.m);ENV.tumble=[];for(const q of ENV.flocks||[])scene.remove(q.g);ENV.flocks=[]}
/* bandos de pássaros cruzando o céu (gaivotas perto da água, corvos nos lugares secos e sombrios) */
let BIRDG=null;
function birdsUpd(dt,b,c){ENV.flocks=ENV.flocks||[];const f=G.focus;
 if(!BIRDG){BIRDG={body:M([P(BOX(.5,.16,.18),'#fff',0,0,0),P(CONE(.08,.22,4),'#fff',.34,0,0,0,0,-Math.PI/2)]),wing:M([P(BOX(.34,.04,.9),'#fff',0,0,.45)])};BIRDG.body.userData.keep=BIRDG.wing.userData.keep=1}
 const want=(DAY.night>.6||(b.mine||0)>.5||(b.lava||0)>.5||c.rain>.5)?0:2;
 if(ENV.flocks.length<want&&Math.random()<dt*.25){const wet=featW(G.focusS||0,'lake')>0||featE(G.focusS||0,'viaduct',30,0)>0,dark=(b.canyon||0)+(b.swamp||0)>.5;
  const col=wet?'#f4f6f8':dark?'#2a2428':'#5a4a3e',mat=new THREE.MeshLambertMaterial({color:col,flatShading:true});
  const a=R(0,TAU),dx=Math.cos(a),dz=Math.sin(a),g=new THREE.Group(),bs=[];g.position.set(f.x-dx*70,f.y+R(20,30),f.z-dz*70);g.rotation.y=Math.atan2(-dz,dx);
  const n=wet?R(3,6)|0:R(5,9)|0;for(let k=0;k<n;k++){const bb=new THREE.Group(),row=Math.ceil(k/2),sd=k%2?1:-1;bb.position.set(-row*1.6+R(-.3,.3),R(-.4,.4),sd*row*1.5);
   const bd=new THREE.Mesh(BIRDG.body,mat),wl=new THREE.Mesh(BIRDG.wing,mat),wr=new THREE.Mesh(BIRDG.wing,mat);wr.scale.z=-1;bb.add(bd,wl,wr);bb.scale.setScalar(wet?1.4:1.1);g.add(bb);bs.push({bb,wl,wr,ph:R(0,TAU)})}
  scene.add(g);ENV.flocks.push({g,bs,vx:dx*R(8,11),vz:dz*R(8,11),t:0,glide:wet})}
 for(let i=ENV.flocks.length-1;i>=0;i--){const q=ENV.flocks[i];q.t+=dt;q.g.position.x+=q.vx*dt;q.g.position.z+=q.vz*dt;q.g.position.y+=Math.sin(q.t*.7)*dt*.6;
  for(const w of q.bs){const fl=q.glide&&Math.sin(q.t*.9+w.ph)>.2?Math.sin(q.t*2+w.ph)*.1:Math.sin(q.t*(q.glide?7:11)+w.ph)*.7;w.wl.rotation.x=fl;w.wr.rotation.x=-fl}
  if(q.t>16){scene.remove(q.g);q.bs[0]&&q.bs[0].bb.children[0].material.dispose();ENV.flocks.splice(i,1)}}}
/* ---------- ciclo de dia e noite ---------- */
const DAY={len:270,tod:.3,night:0,dusk:0,lit:1,sunUp:1,flash:[],lamp:null,hl:null,dial:null,dialA:-999};
const SKY={dFog:new THREE.Color('#ec9c7c'),dSky:new THREE.Color('#ffb48c'),dGnd:new THREE.Color('#6a5040'),dSun:new THREE.Color('#ff8a44'),
 nFog:new THREE.Color('#161d36'),nSky:new THREE.Color('#5a6fbc'),nGnd:new THREE.Color('#262a42'),moon:new THREE.Color('#a9bdff'),
 wDay:new THREE.Color('#3c4a5c'),wNight:new THREE.Color('#ffc864'),dialD:new THREE.Color('#8fd3f6'),dialK:new THREE.Color('#ffa070'),dialN:new THREE.Color('#1c2552')};
const HALOT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.7)');g.addColorStop(.45,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(255,255,255,0)');
 x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const HALOM=new THREE.SpriteMaterial({map:HALOT,color:0xffcf80,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:0});
const HALOR=new THREE.SpriteMaterial({map:HALOT,color:0xff5038,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:0});
const WINM=new THREE.MeshBasicMaterial({color:SKY.wDay});
function halo(sz,mat=HALOM){const s=new THREE.Sprite(mat);s.scale.set(sz,sz,1);s.renderOrder=3;return s}
/* luzes fixas (sempre na cena: trocar a quantidade recompila os shaders) */
function dayInit(){const td=$('tod');if(td)td.innerHTML=TODSVG;DAY.lamp=new THREE.PointLight(0xffaa55,0,15,1.5);scene.add(DAY.lamp);
 for(let i=0;i<2;i++){const l=new THREE.PointLight(0xff9440,0,16,1.6);l.userData.k=0;scene.add(l);DAY.flash.push(l)}
 DAY.hl=halo(4.2);DAY.hl2=halo(2.4);scene.add(DAY.hl,DAY.hl2);spot.visible=true;
 DAY.vig=$('nightv');DAY.duv=$('duskv');DAY.dial=$('todDial');DAY.rot=DAY.dial&&DAY.dial.querySelector('.rot');DAY.sky=DAY.dial&&DAY.dial.querySelector('.sky')}
function dayFlash(x,y,z,big){let l=DAY.flash[0];for(const q of DAY.flash)if(q.userData.k<l.userData.k)l=q;l.position.set(x,y+1.6,z);l.userData.k=big?1:.65;l.distance=big?19:13}
const _dv=new THREE.Vector3(),_dc=new THREE.Color();
/* chamada por updCamera, depois das cores do bioma */
function dayTick(dt,b){
 DAY.tod=(DAY.tod+dt/DAY.len*(DAY.night>.6?1.7:1))%1;
 const u=1-b.mine,se=Math.sin((DAY.tod-.25)*TAU);
 const night=(1-sstep(-.2,.05,se))*u,dusk=sstep(.52,.06,se)*sstep(-.26,-.03,se)*u;DAY.night=night;DAY.dusk=dusk;
 const sunUp=se>=0,t=sunUp?(DAY.tod-.25)*2:((DAY.tod+.25)%1)*2,arc=Math.sin(clamp(t,0,1)*Math.PI);DAY.sunUp=sunUp;
 const az=-2.18+(.5-t)*2.5,el=sunUp?lerp(.24,1.02,arc):lerp(.42,.86,arc),ce=Math.cos(el);
 _dv.set(Math.cos(az)*ce,Math.sin(el),Math.sin(az)*ce).multiplyScalar(54*u).addScaledVector(SUNOFF,1-u);
 sun.position.copy(G.focus).add(_dv);
 scene.fog.color.lerp(SKY.dFog,dusk*.55).lerp(SKY.nFog,night*.92);scene.background.copy(scene.fog.color);
 hemi.color.lerp(SKY.dSky,dusk*.5).lerp(SKY.nSky,night*.85);hemi.groundColor.lerp(SKY.dGnd,dusk*.5).lerp(SKY.nGnd,night*.8);hemi.intensity*=1-.4*night;
 if(sunUp){sun.color.lerp(SKY.dSun,dusk);sun.intensity*=lerp(1,sstep(0,.15,se)*(1+.12*dusk),u)}
 else{sun.color.lerp(SKY.moon,u);sun.intensity=lerp(sun.intensity,.4*sstep(0,-.15,se),u)}
 const tk=G.tunK||0;sun.intensity*=1-.8*tk;hemi.intensity*=1-.6*tk;
 DAY.lit=lerp(1,.32,Math.max(night,tk*.8));ENVU.uLit.value=DAY.lit;
 const glow=Math.max(night,b.mine,tk),fl=.92+.08*Math.sin(G.clock*7.3)*Math.sin(G.clock*3.1);
 spot.intensity=Math.max(b.mine*2.3,night*3.4);HALOM.opacity=glow*fl;HALOR.opacity=.25+.75*glow;
 const c=G.cars[0];if(c){c.lamp.getWorldPosition(_v);DAY.hl.position.copy(_v).addScaledVector(CAMDIR,1.6);DAY.lamp.position.set(c.cx-c.fx*2.5*TS,c.cy+3.4*TS,c.cz-c.fz*2.5*TS);
  DAY.hl2.position.copy(DAY.lamp.position)}
 DAY.lamp.intensity=night*1.7+b.mine*.5;DAY.hl.visible=DAY.hl2.visible=glow>.02&&!!c;
 for(const l of DAY.flash){l.userData.k=Math.max(0,l.userData.k-dt*4.2);l.intensity=l.userData.k*l.userData.k*(1.4+3*glow)}
 WINM.color.copy(SKY.wDay).lerp(SKY.wNight,Math.max(night,dusk*.6));
 if(DAY.vig){DAY.vig.style.opacity=(night*.9+dusk*.3).toFixed(3);DAY.duv.style.opacity=(dusk*.42).toFixed(3)}
 if(DAY.rot){const a=Math.round((DAY.tod-.5)*360*2)/2;if(a!==DAY.dialA){DAY.dialA=a;DAY.rot.setAttribute('transform','rotate('+a+')');
  _dc.copy(SKY.dialD).lerp(SKY.dialK,dusk).lerp(SKY.dialN,night);DAY.sky.setAttribute('fill','#'+_dc.getHexString())}}}
/* vagalumes nas noites de pradaria */
function dayAmbient(dt,b,rx,rz){let n=dt*9*b.prairie*DAY.night;while(Math.random()<n){n--;const x=rx(),z=rz();
 PF.emit(x,heightAt(x,z)+R(.5,2.4),z,R(-.5,.5),R(-.15,.35),R(-.5,.5),R(2.6,4.2),R(.08,.12),0,pick(['#d9ff6a','#fff070','#b8ff8a']),{drag:.25,spin:R(-2,2)})}}
const TODSVG=`<svg id="todDial" viewBox="-20 -20 40 40" aria-hidden="true"><defs><clipPath id="tdc"><circle r="17"/></clipPath></defs><g clip-path="url(#tdc)">
<circle class="sky" r="17" fill="#8fd3f6"/><g class="rot"><g transform="translate(0 -10)"><g stroke="#ffcf3a" stroke-width="2" stroke-linecap="round">${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return`<line x1="${(Math.cos(a)*6.2).toFixed(1)}" y1="${(Math.sin(a)*6.2).toFixed(1)}" x2="${(Math.cos(a)*8.2).toFixed(1)}" y2="${(Math.sin(a)*8.2).toFixed(1)}"/>`}).join('')}</g><circle r="4.6" fill="#ffd84a" stroke="#e88f1c" stroke-width="1.2"/></g>
<g transform="translate(0 10)"><path d="M1.5-5.2A5.4 5.4 0 1 0 5.2 2.4 4.3 4.3 0 1 1 1.5-5.2z" fill="#eef1ff" stroke="#8d9ad6" stroke-width="1"/><circle cx="-6" cy="-4" r=".8" fill="#fff"/><circle cx="6" cy="5" r=".6" fill="#fff"/></g></g>
<path d="M-20 3Q-8 .5 0 2.4T20 2V20H-20z" fill="#3e6b34"/><path d="M-20 3Q-8 .5 0 2.4T20 2" fill="none" stroke="#2a4a24" stroke-width="1.2"/></g>
<circle r="17" fill="none" stroke="#3a2416" stroke-width="2.4"/></svg>`;
/* ================= luzes do trem e escuridão =================
   À noite, na mina e com tempo fechado, as torres só miram no que a luz alcança.
   As luzes são calculadas nos shaders (ENVU.uPL/uCL), sem luzes reais do three.js. */
const LTS={
 far:{name:'Farol',desc:'Cone de luz à frente da locomotiva: as torres enxergam longe para onde o trem vai.',rng:[15,21,27,34],ang:[30,34,38,43],cost:[120,220,340]},
 lamp:{name:'Lampiões',desc:'Círculo de luz em volta de cada vagão: protege dos ataques de perto.',rad:[7.5,10.5,13.5,16.5],cost:[90,180,300]},
 beam:{name:'Holofote giratório',desc:'Facho que gira em volta do trem e marca os inimigos que toca: as torres acertam marcados mesmo no escuro.',rng:[0,24,30,36],ang:[0,9,11,13],spd:[0,1.5,1.8,2.15],mark:[0,3,3.5,4]}};
const LT={dark:0,isDark:false,wasDark:false,a:0,cf:{x:0,z:0,dx:1,dz:0,r:15,cos:.86},bm:{x:0,z:0,dx:1,dz:0,r:0,cos:1},meshF:null,meshB:null};
const ltFar=()=>G.lf||0,ltLamp=()=>G.ll||0,ltBeam=()=>PU('beam');
const ltRad=()=>LTS.lamp.rad[ltLamp()],ltRng=()=>LTS.far.rng[ltFar()];
function beamMesh(col){const g=new THREE.ConeGeometry(1,1,30,1,true);g.translate(0,-.5,0);
 const m=new THREE.ShaderMaterial({uniforms:{uA:{value:0},uC:{value:new THREE.Color(col)}},
  vertexShader:`varying float vT;varying float vF;void main(){vT=-position.y;vec3 n=normalize(normalMatrix*normal);vF=abs(n.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float uA;uniform vec3 uC;varying float vT;varying float vF;void main(){float a=uA*pow(1.-vT,1.7)*(.25+.75*smoothstep(0.,.7,vF))*smoothstep(0.,.06,vT);gl_FragColor=vec4(uC,a);}`,
  transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
 const me=new THREE.Mesh(g,m);me.frustumCulled=false;me.renderOrder=4;me.visible=false;return me}
function ltInit(){LT.meshF=beamMesh('#fff0c8');LT.meshB=beamMesh('#f4f8ff');scene.add(LT.meshF,LT.meshB)}
const _lq=new THREE.Quaternion(),_ld=new THREE.Vector3(),_ly=new THREE.Vector3(0,-1,0),_lw=new THREE.Vector3();
function aimCone(me,px,py,pz,dir,rng,ang,a){me.visible=a>.01;if(!me.visible)return;me.position.set(px,py,pz);me.quaternion.setFromUnitVectors(_ly,dir);const r=Math.tan(ang)*rng;me.scale.set(r,rng,r);me.material.uniforms.uA.value=a}
/* enfeites: lampiões nos vagões, lente do farol e holofote no teto da locomotiva */
function ltDress(){
 for(const c of G.cars){if(c.lt){for(const o of c.lt)c.g.remove(o)}c.lt=[];
  if(c.k===0){if(c.lamp)c.lamp.scale.setScalar(1+.18*ltFar());
   if(ltBeam()>0&&c.slots[0]){const p=c.slots[0].anchor.position,g=new THREE.Group();g.position.set(p.x+.78,p.y-.04,0);
    g.add(mesh(M([P(CYL(.17,.24,.22,12),'#2e3036',0,.11,0),P(TOR(.2,.03,4,14),'#c8901a',0,.2,0,Math.PI/2,0,0)])));
    const head=new THREE.Group();head.position.y=.36;head.add(mesh(M([P(BOX(.36,.26,.3),'#3b3f46',0,0,0),P(BOX(.38,.06,.32),'#c8901a',0,.15,0),P(CYL(.13,.13,.06,14),'#2e3036',.2,0,0,0,0,Math.PI/2)])));
    const lens=mesh(M([P(CYL(.11,.11,.03,14),'#f6fbff',.235,0,0,0,0,Math.PI/2)]),MAT.glow,false);head.add(lens);const hl=halo(2.2);hl.position.set(.5,0,0);head.add(hl);
    g.add(head);c.g.add(g);c.lt.push(g);c.beam=head}else c.beam=null}
  else{const y=(c.slots[0]?c.slots[0].anchor.position.y:1.6),s=1+.14*ltLamp(),g=new THREE.Group();g.position.set(0,y,.78);
   g.add(mesh(M([P(CYL(.035,.035,.8,6),'#2e3036',0,.4,0),P(BOX(.18,.04,.18),'#2e3036',0,.8,0)])));
   const lamp=new THREE.Group();lamp.position.y=.92;lamp.scale.setScalar(s);lamp.add(mesh(M([P(BOX(.2,.04,.2),'#c8901a',0,.13,0),P(CONE(.13,.1,4),'#2e3036',0,.2,0,0,Math.PI/4,0),P(BOX(.16,.04,.16),'#2e3036',0,-.11,0)])));
   lamp.add(mesh(M([P(BOX(.13,.19,.13),'#ffd27a',0,.01,0)]),MAT.glow,false));const hl=halo(1.8+.35*ltLamp());lamp.add(hl);g.add(lamp);c.g.add(g);c.lt.push(g)}}}
/* o inimigo está visível para as torres? */
function ltSeen(e){if(!LT.isDark||e.markT>0||e.d.boss)return true;
 const R=ltRad(),R2=R*R;for(const c of G.cars){const dx=e.x-c.cx,dz=e.z-c.cz;if(dx*dx+dz*dz<R2)return true}
 const F=LT.cf,dx=e.x-F.x,dz=e.z-F.z,d=Math.hypot(dx,dz);if(d<F.r&&(dx*F.dx+dz*F.dz)>(F.cos-.04)*d)return true;return false}
function ltUpdate(dt){const c=ENV.cur,b=G.bio||{},mine=b.mine||0;
 const dk=Math.max((b.swamp||0)*.58,onDet()&&W.dOn.th?Math.min(.85,W.dOn.th.dark+DAY.night*.6+mine*.6):0,DAY.night,mine*.95,clamp((c.dark-.25)*2.2,0,1)*(1-mine),clamp((c.fog-.5)*2.5,0,1)*.9*(1-mine));
 LT.dark+=(dk-LT.dark)*damp(1.5,dt);const D=LT.dark;ENVU.uTLk.value=D;
 hemi.intensity*=1-.3*D;sun.intensity*=1-.42*D;spot.intensity=0;spot.visible=false;DAY.lamp.intensity=0;if(DAY.hl2)DAY.hl2.visible=false;
 LT.isDark=D>.5&&(G.state==='play'||G.state==='station');
 if(G.state==='play'&&LT.isDark!==LT.wasDark){warn(LT.isDark?'Escureceu: as torres só miram no que a luz alcança':'Clareou: as torres enxergam tudo de novo')}LT.wasDark=G.state==='play'?LT.isDark:LT.wasDark;
 const PL=ENVU.uPL.value;for(const v of PL)v.w=0;
 const L0=G.cars[0];if(!L0||G.state==='title'&&D<.05){LT.meshF.visible=LT.meshB.visible=false;ENVU.uCL.value[0].w=ENVU.uCL.value[1].w=0;return}
 const fl=.95+.05*Math.sin(G.clock*9.1)*Math.sin(G.clock*4.3),R=ltRad();
 if(G.flrT>0&&FLR&&G.cars.length<PL.length)PL[PL.length-1].set(FLR.position.x,FLR.position.y,FLR.position.z,(G.flrR||24)*.9*Math.min(1,G.flrT/1.2));
 G.cars.forEach((c,k)=>{if(k>=PL.length)return;PL[k].set(c.cx+c.nx*(k?.5:0),c.cy+2.5*TS,c.cz+c.nz*(k?.5:0),(k?R:R*.85)*1.25*fl)});
 /* farol */
 L0.lamp.getWorldPosition(_lw);_ld.set(L0.fx,-.17,L0.fz).normalize();const rf=ltRng(),af=LTS.far.ang[ltFar()]*Math.PI/180;
 ENVU.uCL.value[0].set(_lw.x,_lw.y,_lw.z,rf*1.12);ENVU.uCD.value[0].set(_ld.x,_ld.y,_ld.z,Math.cos(af));
 Object.assign(LT.cf,{x:_lw.x,z:_lw.z,dx:L0.fx,dz:L0.fz,r:rf,cos:Math.cos(af)});aimCone(LT.meshF,_lw.x,_lw.y,_lw.z,_ld,rf*.9,af*.85,D*.2);
 /* holofote giratório */
 const bl=ltBeam();if(bl>0&&L0.beam){LT.a=(LT.a+dt*LTS.beam.spd[bl])%TAU;L0.beam.rotation.y=LT.a;L0.beam.getWorldPosition(_lw);
  const q=L0.beam.getWorldQuaternion(_lq);_ld.set(1,0,0).applyQuaternion(q);_ld.y=0;_ld.normalize();const dx=_ld.x,dz=_ld.z;_ld.y=-.2;_ld.normalize();
  const rb=LTS.beam.rng[bl],ab=LTS.beam.ang[bl]*Math.PI/180;ENVU.uCL.value[1].set(_lw.x,_lw.y,_lw.z,rb*1.1);ENVU.uCD.value[1].set(_ld.x,_ld.y,_ld.z,Math.cos(ab));
  Object.assign(LT.bm,{x:_lw.x,z:_lw.z,dx,dz,r:rb,cos:Math.cos(ab*1.35)});aimCone(LT.meshB,_lw.x,_lw.y,_lw.z,_ld,rb*.95,ab,D*.2)}
 else{ENVU.uCL.value[1].w=0;LT.meshB.visible=false;LT.bm.r=0}
 /* marcar inimigos tocados pelo holofote */
 const B=LT.bm,mk=LTS.beam.mark[bl];for(const e of G.enemies){if(e.markT>0)e.markT-=dt;if(!B.r||e.dead||!LT.isDark)continue;
  const dx=e.x-B.x,dz=e.z-B.z,d=Math.hypot(dx,dz);if(d<B.r&&(dx*B.dx+dz*B.dz)>B.cos*d){if(!(e.markT>0))fxRing(e.x,e.y,e.z,1.1,'#f4f8ff',.35);e.markT=mk}}
 /* barras de vida só para quem as torres enxergam */
 for(const e of G.enemies)if(e.hpb)e.hpb.visible=ltSeen(e)}
function ltBuy(k){const lv=k==='far'?ltFar():ltLamp(),T=LTS[k];if(lv>=3)return false;if(!spend(T.cost[lv]))return false;if(k==='far')G.lf=lv+1;else G.ll=lv+1;ltDress();sfx('upg');locoFx();
 const c=G.cars[k==='far'?0:Math.min(1,G.cars.length-1)];sparks(c.cx,c.cy+2.4,c.cz,14,'#ffe9a8');sfx('clank');return true}
/* ================= áudio: síntese amostra a amostra, ambiente e música ================= */
const AU={ctx:null,on:true,last:{},vol:{m:.7,s:.85},B:{},voices:{},lastV:{},flameG:null,amb:{},ambLv:{}};
let SRT=44100;
const nbuf=d=>new Float32Array(Math.max(1,Math.ceil(d*SRT)));
/* filtro biquad (RBJ) */
class BQ{constructor(type,f,q=.707){this.t=type;this.q=q;this.x1=this.x2=this.y1=this.y2=0;this.set(f)}
 set(f,q){if(q!==undefined)this.q=q;const w=TAU*Math.min(Math.max(f,10),SRT*.45)/SRT,cs=Math.cos(w),al=Math.sin(w)/(2*this.q),a0=1+al;let b0,b1,b2;
  if(this.t==='lp'){b0=b2=(1-cs)/2;b1=1-cs}else if(this.t==='hp'){b0=b2=(1+cs)/2;b1=-(1+cs)}else{b0=al;b1=0;b2=-al}
  this.b0=b0/a0;this.b1=b1/a0;this.b2=b2/a0;this.a1=-2*cs/a0;this.a2=(1-al)/a0}
 p(x){const y=this.b0*x+this.b1*this.x1+this.b2*this.x2-this.a1*this.y1-this.a2*this.y2;this.x2=this.x1;this.x1=x;this.y2=this.y1;this.y1=y;return y}}
const blep=(t,dt)=>t<dt?(t/=dt,t+t-t*t-1):t>1-dt?(t=(t-1)/dt,t*t+t+t+1):0;
function wav(w,ph,dt){switch(w){case'sin':return Math.sin(ph*TAU);case'tri':return 4*Math.abs(ph-.5)-1;
 case'saw':return 2*ph-1-blep(ph,dt);case'sq':{let v=ph<.5?1:-1;v+=blep(ph,dt);v-=blep((ph+.5)%1,dt);return v}}return 0}
const envAt=(t,a,h,d)=>t<a?t/a:t<a+h?1:Math.exp(-(t-a-h)/d);
/* tom: oscilador com varredura, vibrato, FM e filtro opcional */
function T(o,p){const s0=Math.round((p.t||0)*SRT);if(s0>=o.length)return;const a=p.a??.002,h=p.h||0,d=p.d??.2,len=Math.min(o.length-s0,Math.ceil((a+h+d*7)*SRT));
 const f0=p.f,f1=p.f1??f0,sw=p.sw||(a+h+d),w=p.w||'sin',v=p.v??1;let ph=w==='sin'?0:Math.random(),mph=0;
 const fl=p.ft?new BQ(p.ft,p.ff,p.fq||.707):null,ff1=p.ff1??p.ff,fsw=p.fsw||sw;
 for(let i=0;i<len;i++){const t=i/SRT;let f=f1===f0?f0:f0*Math.pow(f1/f0,Math.min(1,t/sw));
  if(p.vib)f*=1+p.vib*Math.sin(TAU*(p.vr||5.5)*t)*Math.min(1,t/(p.vd||.12));
  let pm=0;if(p.fm){mph+=f*p.fm/SRT;mph-=Math.floor(mph);pm=Math.sin(mph*TAU)*(p.fmi||.5)*Math.exp(-t/(p.fmd||d))}
  ph+=f/SRT;ph-=Math.floor(ph);let q=ph+pm;q-=Math.floor(q);let x=wav(w,q,f/SRT);
  if(fl){if(ff1!==p.ff&&(i&15)===0)fl.set(p.ff*Math.pow(ff1/p.ff,Math.min(1,t/fsw)));x=fl.p(x)}
  o[s0+i]+=x*envAt(t,a,h,d)*v}}
/* ruído: branco / rosa / marrom, com filtro varrido */
function N(o,p){const s0=Math.round((p.t||0)*SRT);if(s0>=o.length)return;const a=p.a??.001,h=p.h||0,d=p.d??.1,len=Math.min(o.length-s0,Math.ceil((a+h+d*7)*SRT));
 const c=p.c||'w',v=p.v??1,fl=p.ft?new BQ(p.ft,p.f,p.q||.707):null,f1=p.f1??p.f,sw=p.sw||(a+h+d),fl2=p.ft2?new BQ(p.ft2,p.f2,p.q2||.707):null;
 let b0=0,b1=0,b2=0,br=0;
 for(let i=0;i<len;i++){const t=i/SRT,wn=Math.random()*2-1;let x;
  if(c==='p'){b0=.99765*b0+wn*.099046;b1=.963*b1+wn*.2965164;b2=.57*b2+wn*1.0526913;x=(b0+b1+b2+wn*.1848)*.25}
  else if(c==='b'){br=(br+.02*wn)/1.02;x=br*3.5}else x=wn;
  if(fl){if(f1!==p.f&&(i&15)===0)fl.set(p.f*Math.pow(f1/p.f,Math.min(1,t/sw)));x=fl.p(x)}if(fl2)x=fl2.p(x);
  o[s0+i]+=x*envAt(t,a,h,d)*v}}
/* estalos aleatórios, parciais metálicos, corda (Karplus-Strong) */
function C(o,p){const n=Math.round(p.rate*p.dur);for(let k=0;k<n;k++){const u=Math.random(),t=(p.t||0)+u*p.dur;N(o,{t,a:.0004,d:p.dec||.006,v:p.v*(.35+Math.random()*.65)*(p.fade?1-u:1),ft:'bp',f:p.f*(.6+Math.random()*.9),q:p.q||2})}}
function Mo(o,p){for(const[r,am,dc]of p.parts)T(o,{t:p.t,f:p.f*r,a:p.a??.0008,d:dc,v:(p.v??1)*am})}
function KS(o,p){let P=SRT/p.f+.5,n=Math.floor(P),fr=P-n;if(fr<.1){n--;fr+=1}n=Math.max(2,n);const C1=(1-fr)/(1+fr),buf=new Float32Array(n);
 let lp=0,m=0;const br=p.br??.6;for(let i=0;i<n;i++){lp+=(Math.random()*2-1-lp)*br;buf[i]=lp;m+=lp}m/=n;for(let i=0;i<n;i++)buf[i]-=m;
 const s0=Math.round((p.t||0)*SRT);if(s0>=o.length)return;const len=Math.min(o.length-s0,Math.ceil(p.d*SRT)),dm=p.damp??.996,v=p.v??1,rel=Math.min(len,SRT*.03|0);
 let idx=0,apx=0,apy=0;
 for(let i=0;i<len;i++){const cur=buf[idx],nx=buf[idx+1<n?idx+1:0];const avg=dm*.5*(cur+nx);const y=C1*avg+apx-C1*apy;apx=avg;apy=y;buf[idx]=y;idx=idx+1<n?idx+1:0;
  o[s0+i]+=cur*v*(i>len-rel?(len-i)/rel:1)}}
function pk(o){let m=0;for(let i=0;i<o.length;i++){const a=Math.abs(o[i]);if(a>m)m=a}return m}
function drv(o,k){const m=pk(o)||1,g=1/Math.tanh(k);for(let i=0;i<o.length;i++)o[i]=Math.tanh(o[i]/m*k)*g}
function flt(o,t,f,q){const b=new BQ(t,f,q);for(let i=0;i<o.length;i++)o[i]=b.p(o[i])}
function fin(o,peak=.9){const m=pk(o);if(!m||!isFinite(m))return new Float32Array(64);const g=peak/m;let e=o.length;while(e>64&&Math.abs(o[e-1])*g<.0015)e--;e=Math.min(o.length,e+32);const r=o.slice(0,e);
 for(let i=0;i<r.length;i++)r[i]*=g;const fo=Math.min(96,r.length>>1);for(let i=0;i<fo;i++)r[r.length-1-i]*=i/fo;for(let i=0;i<Math.min(12,r.length);i++)r[i]*=i/12;return r}
function loopify(o,xf){const n=Math.round(xf*SRT),L=o.length-n,r=new Float32Array(L);r.set(o.subarray(0,L));for(let i=0;i<n;i++){const k=i/n;r[i]=o[L+i]*Math.sqrt(1-k)+o[i]*Math.sqrt(k)}return r}
/* sons com laço próprio */
function buzz(o,p){const len=Math.min(o.length,Math.ceil(p.dur*SRT)),bp=new BQ('bp',p.f||1800,1.1),hp=new BQ('hp',260);let ph=0,f=90;const hop=SRT*.006|0;
 for(let i=0;i<len;i++){if(i%hop===0)f=R(55,240);ph+=f/SRT;ph-=Math.floor(ph);const t=i/SRT;let x=bp.p(2*ph-1)*1.7;if(Math.random()<.015)x+=(Math.random()*2-1)*1.6;o[i]+=hp.p(x)*envAt(t,.003,p.h||.05,p.d||.08)*(p.v??1)}}
function growl(o,p){const len=Math.min(o.length,Math.ceil(p.dur*SRT)),F=[new BQ('bp',p.f1||560,3),new BQ('bp',p.f2||1150,4),new BQ('bp',2500,5)];let ph=0;
 for(let i=0;i<len;i++){const t=i/SRT,u=t/p.dur;const f=p.f*(1+.28*Math.sin(Math.PI*Math.min(1,u*1.2)))*(1+.025*Math.sin(TAU*7*t));ph+=f/SRT;ph-=Math.floor(ph);
  let x=(2*ph-1)*(.6+.4*Math.sin(TAU*(p.am||31)*t))+(Math.random()*2-1)*.45;const e=sstep(0,.1,t)*Math.exp(-Math.max(0,t-p.dur*.55)/(p.dur*.22));
  o[i]+=(F[0].p(x)+F[1].p(x)*.7+F[2].p(x)*.28)*e*(p.v??1)}}
function howlV(o){const len=Math.min(o.length,Math.ceil(1.9*SRT)),b=new BQ('bp',1400,2);let ph=0,ph2=0;const base=R(380,440);
 for(let i=0;i<len;i++){const t=i/SRT;let f=t<.35?lerp(base,base*1.62,sstep(0,.35,t)):t<.9?base*1.62*(1-.05*(t-.35)):lerp(base*1.56,base*1.05,sstep(.9,1.8,t));f*=1+.008*Math.sin(TAU*5.2*t)*Math.min(1,t/.3);
  ph+=f/SRT;ph-=Math.floor(ph);ph2+=2*f/SRT;ph2-=Math.floor(ph2);const e=sstep(0,.18,t)*(1-sstep(1.45,1.9,t));
  o[i]+=(Math.sin(ph*TAU)+.22*Math.sin(ph2*TAU)+b.p(Math.random()*2-1)*.18)*e}}
function creak(o,p){const len=Math.min(o.length,Math.ceil(p.dur*SRT)),b=new BQ('bp',p.f||1000,3);let ph=0;
 for(let i=0;i<len;i++){const t=i/SRT,f=p.f0*(1+.35*t/p.dur);ph+=f/SRT;ph-=Math.floor(ph);const g=Math.pow(Math.abs(Math.sin(TAU*(p.r||38)*t)),6);o[i]+=b.p((2*ph-1)*g)*sstep(0,.03,t)*(1-sstep(p.dur*.7,p.dur,t))*(p.v??1)}}
function powerup(o){const len=Math.min(o.length,Math.ceil(.9*SRT)),lp=new BQ('lp',400,4);let a=0,b=0;
 for(let i=0;i<len;i++){const t=i/SRT,f=110*Math.pow(7.5,Math.min(1,t/.7));a+=f/SRT;a-=Math.floor(a);b+=f*1.007/SRT;b-=Math.floor(b);if((i&15)===0)lp.set(400+4800*Math.min(1,t/.7));
  o[i]+=lp.p((2*a-1)+(2*b-1))*sstep(0,.05,t)*(1-sstep(.72,.9,t))*.5}}

/* ---------- biblioteca de efeitos ---------- */
const SD={
 gun:{n:4,v:.2,rv:.06,mx:6,dur:.18,f:o=>{N(o,{a:.0003,d:.004,v:1,ft:'hp',f:1500});N(o,{a:.0005,d:.026,v:.9,ft:'bp',f:1400*R(.85,1.15),q:.9,ft2:'lp',f2:5000});
  T(o,{f:170*R(.9,1.1),f1:55,sw:.05,a:.001,d:.03,v:.8});N(o,{t:.004,a:.001,d:.045,v:.25,c:'p',ft:'lp',f:2500,f1:600});T(o,{t:.02,f:2900*R(.9,1.1),w:'sq',a:.0005,d:.007,v:.05});drv(o,1.8)}},
 cannon:{n:3,v:.5,rv:.22,mx:3,dur:1.4,f:o=>{N(o,{a:.0005,d:.01,v:1,ft:'hp',f:800});T(o,{f:110,f1:38,sw:.25,a:.002,d:.32,v:1.1});T(o,{f:220,f1:70,sw:.1,w:'tri',a:.001,d:.07,v:.35});
  N(o,{a:.002,d:.17,v:.9,c:'p',ft:'lp',f:3500,f1:250,sw:.3});N(o,{t:.02,a:.05,d:.45,v:.5,c:'b',ft:'lp',f:400,f1:120,sw:.8});Mo(o,{f:430*R(.95,1.05),v:.05,parts:[[1,1,.25],[2.4,.6,.18],[3.9,.4,.12]]});drv(o,2.2)}},
 boom:{n:4,v:.6,rv:.32,mx:4,dur:2.3,f:o=>{N(o,{a:.0003,d:.012,v:1,ft:'hp',f:600});T(o,{f:80*R(.9,1.1),f1:24,sw:.6,a:.003,d:.55,v:1.2});
  N(o,{a:.004,h:.03,d:.35,v:1.2,c:'b',ft:'lp',f:2200,f1:90,sw:1.1});N(o,{t:.01,a:.08,d:.7,v:.6,c:'b',ft:'lp',f:260,f1:70,sw:1.5});C(o,{t:.05,dur:1,rate:40,v:.35,f:1800,q:1.5,dec:.012,fade:1});drv(o,2.5)}},
 zap:{n:4,v:0.4,rv:.14,mx:3,dur:.45,f:o=>{buzz(o,{dur:.4,h:.05,d:.08});N(o,{a:.001,d:.12,v:.35,ft:'hp',f:5000});T(o,{f:2400,f1:900,sw:.1,w:'saw',a:.001,d:.05,v:.15});C(o,{dur:.25,rate:120,v:.5,f:4000,q:1,dec:.003,fade:1});drv(o,2)}},
 coin:{n:3,v:.15,rv:0,mx:2,pr:.12,dur:.6,f:o=>{const k=R(1,1.04);T(o,{f:1975*k,a:.001,d:.06,v:.6,fm:3.01,fmi:.25,fmd:.04});T(o,{t:.065,f:2637*k,a:.001,d:.2,v:.7,fm:3.01,fmi:.2,fmd:.08});T(o,{t:.065,f:5274*k,a:.001,d:.05,v:.12})}},
 hit:{n:4,v:.4,rv:.12,mx:3,dur:.5,f:o=>{T(o,{f:130,f1:50,sw:.1,a:.001,d:.12,v:1});N(o,{a:.001,d:.07,v:.8,c:'p',ft:'lp',f:1800,f1:400});N(o,{a:.001,d:.04,v:.4,ft:'bp',f:900,q:3});
  Mo(o,{f:310*R(.9,1.1),v:.12,parts:[[1,1,.2],[2.76,.5,.12],[5.4,.3,.06]]});drv(o,1.6)}},
 pop:{n:5,v:.24,rv:.12,mx:4,dur:.4,f:o=>{N(o,{a:.004,d:.08,v:.8,c:'p',ft:'bp',f:1600,f1:400,sw:.15,q:1});T(o,{f:R(520,640),f1:180,sw:.12,a:.002,d:.08,v:.7});T(o,{t:.03,f:R(900,1100),f1:1500,sw:.05,w:'tri',a:.001,d:.04,v:.2})}},
 bell:{n:1,v:.34,rv:.42,mx:2,dur:2.8,f:o=>{const bp=[[1,1,1.1],[2,.55,.8],[2.42,.35,.6],[3,.25,.45],[4.1,.15,.3],[5.4,.08,.22]];
  [[0,880],[.32,740],[.64,880]].forEach(([t,f])=>{Mo(o,{t,f,v:.5,parts:bp});N(o,{t,a:.0005,d:.006,v:.3,ft:'hp',f:3000})})}},
 whistle:{n:1,v:.34,rv:.38,mx:1,dur:1.9,f:o=>{for(const r of[1,1.26,1.5]){const f=523*r;T(o,{f:f*.93,f1:f,sw:.12,w:'tri',a:.07,h:.95,d:.16,v:.5,vib:.004,vr:5.3});T(o,{f:f*2*.93,f1:f*2,sw:.12,a:.07,h:.95,d:.12,v:.12,vib:.004})}
  N(o,{a:.08,h:.9,d:.2,v:.25,ft:'bp',f:1800,q:1.5});N(o,{t:1.05,a:.02,d:.25,v:.35,ft:'hp',f:2500})}},
 buy:{n:2,v:.34,rv:.2,mx:2,dur:1,f:o=>{N(o,{a:.001,d:.03,v:.5,ft:'bp',f:700,q:2});T(o,{f:200,f1:90,sw:.05,a:.001,d:.05,v:.4});Mo(o,{t:.06,f:2093,v:.5,parts:[[1,1,.5],[2.76,.4,.2],[5.4,.2,.1]]});
  Mo(o,{t:.12,f:2637,v:.45,parts:[[1,1,.6],[2.76,.35,.2]]});for(let k=0;k<4;k++)Mo(o,{t:.15+k*.04+R(0,.02),f:R(3000,4200),v:.12,parts:[[1,1,.08],[1.5,.5,.05]]})}},
 deny:{n:1,v:0.18,rv:.05,mx:2,dur:.4,f:o=>{T(o,{f:180,f1:150,w:'sq',a:.003,h:.04,d:.06,v:.4});T(o,{t:.12,f:140,f1:115,w:'sq',a:.003,h:.04,d:.08,v:.4});flt(o,'lp',1100,.9)}},
 throw:{n:3,v:.24,rv:.1,mx:3,dur:.5,f:o=>{N(o,{a:.12,d:.12,v:.8,c:'p',ft:'bp',f:500,f1:1600,sw:.18,q:2.5});N(o,{a:.01,h:.3,d:.05,v:.12,ft:'hp',f:4000});C(o,{dur:.35,rate:60,v:.25,f:5000,dec:.002})}},
 clack:{n:4,v:.13,rv:.04,mx:2,dur:.4,f:o=>{const k=(t,v)=>{N(o,{t,a:.0005,d:.012,v,ft:'bp',f:R(900,1200),q:2.5});T(o,{t,f:R(95,115),f1:60,sw:.03,a:.001,d:.03,v:v*.8});Mo(o,{t,f:R(1800,2100),v:v*.06,parts:[[1,1,.04],[2.3,.4,.02]]})};
  k(0,1);k(.07,.8);k(.22,.9);k(.29,.7)}},
 slam:{n:2,v:.62,rv:.3,mx:2,dur:2,f:o=>{T(o,{f:65,f1:22,sw:.5,a:.002,d:.5,v:1.3});N(o,{a:.002,d:.25,v:1,c:'b',ft:'lp',f:900,f1:60,sw:.6});C(o,{t:.03,dur:.9,rate:25,v:.3,f:900,q:1.5,dec:.02,fade:1});N(o,{a:.0005,d:.02,v:.6,ft:'lp',f:3000});drv(o,2)}},
 roar:{n:2,v:.5,rv:.35,mx:1,dur:1.8,f:o=>{growl(o,{dur:1.6,f:R(85,100)});drv(o,2.5)}},
 click:{n:3,v:.2,rv:0,mx:3,dur:.06,f:o=>{N(o,{a:.0003,d:.005,v:1,ft:'bp',f:2600,q:3});T(o,{f:1800,a:.0005,d:.01,v:.4})}},
 open:{n:1,v:.2,rv:0,mx:2,dur:.12,f:o=>{N(o,{a:.0003,d:.008,v:1,ft:'bp',f:2200,q:3});T(o,{t:.03,f:900,a:.0005,d:.02,v:.4})}},
 close:{n:1,v:.16,rv:0,mx:2,dur:.12,f:o=>{N(o,{a:.0003,d:.008,v:1,ft:'bp',f:1200,q:3});T(o,{f:500,a:.0005,d:.02,v:.4})}},
 upg:{n:1,v:.3,rv:.1,mx:2,dur:.6,f:o=>{for(let k=0;k<8;k++)N(o,{t:k*.06,a:.0005,d:.01,v:.7,ft:'bp',f:2600,q:4})}},
 build:{n:1,v:.34,rv:.15,mx:2,dur:.8,f:o=>{Mo(o,{f:R(380,440),v:.6,parts:[[1,1,.35],[2.76,.6,.25],[5.4,.4,.15]]});N(o,{a:.0005,d:.02,v:.6,ft:'lp',f:1500})}},
 heal:{n:1,v:.32,rv:.2,mx:1,dur:1.4,f:o=>{for(let k=0;k<5;k++)N(o,{t:k*.06,a:.0005,d:.008,v:.6,ft:'bp',f:3000,q:3});N(o,{t:.25,a:.1,d:.9,v:.4,ft:'hp',f:3500})}},
 tab:{n:2,v:.18,rv:0,mx:2,dur:.1,f:o=>{N(o,{a:.0003,d:.006,v:1,ft:'bp',f:1900,q:3});T(o,{f:1300,a:.0005,d:.012,v:.35});N(o,{t:.005,a:.01,d:.02,v:.15,ft:'hp',f:5000})}},
 chest:{n:2,v:.34,rv:.3,mx:2,dur:1.5,f:o=>{creak(o,{dur:.28,f0:130,f:1100,v:.5});[1568,1976,2349,3136].forEach((f,k)=>Mo(o,{t:.25+k*.07,f,v:.5,parts:[[1,1,.5],[2,.3,.3],[3,.15,.15]]}));N(o,{t:.25,a:.1,d:.3,v:.08,ft:'hp',f:6000})}},
 crumble:{n:3,v:.5,rv:.25,mx:2,dur:2,f:o=>{N(o,{a:.01,d:.5,v:.8,c:'b',ft:'lp',f:600,f1:120,sw:1.2});T(o,{f:60,f1:30,sw:.6,a:.005,d:.4,v:.8});
  for(let k=0;k<22;k++){const t=Math.pow(Math.random(),1.5)*1.3;N(o,{t,a:.0005,d:R(.01,.04),v:R(.2,.6)*(1-t/1.5),ft:'bp',f:R(400,2400),q:R(1.5,4)})}}},
 balloon:{n:2,v:0.7,rv:.2,mx:2,dur:.8,f:o=>{N(o,{a:.0002,d:.015,v:1,ft:'hp',f:1200});N(o,{a:.001,d:.06,v:.4,c:'p',ft:'lp',f:3000});T(o,{t:.02,f:900,f1:200,sw:.5,w:'tri',a:.01,h:.2,d:.25,v:.12,vib:.03,vr:18})}},
 repair:{n:1,v:.34,rv:.25,mx:1,dur:1.4,f:o=>{for(let k=0;k<6;k++){N(o,{t:k*.06,a:.0005,d:.008,v:.6,ft:'bp',f:3200,q:3});Mo(o,{t:k*.06,f:R(2400,2600),v:.08,parts:[[1,1,.03]]})}
  [523,659,784,1047].forEach((f,k)=>T(o,{t:.42+k*.08,f,a:.003,d:.35,v:.35,fm:2,fmi:.15,fmd:.1}))}},
 overdrive:{n:1,v:.36,rv:.25,mx:1,dur:1.4,f:o=>{powerup(o);Mo(o,{t:.7,f:1568,v:.3,parts:[[1,1,.5],[2.76,.3,.2]]});T(o,{t:.68,f:784,w:'saw',a:.005,d:.3,v:.2,ft:'lp',ff:3000})}},
 freeze:{n:1,v:.4,rv:.45,mx:1,dur:1.6,f:o=>{N(o,{a:.0005,d:.02,v:.8,ft:'hp',f:2500});C(o,{dur:.15,rate:150,v:.6,f:5000,q:1.5,dec:.004});
  for(let k=0;k<9;k++)T(o,{t:R(0,.4),f:R(2200,4800),a:.002,d:R(.3,.7),v:.18,fm:R(1.4,3.7),fmi:.3,fmd:.1});N(o,{a:.05,d:.5,v:.35,ft:'hp',f:6000,f1:9000});T(o,{f:700,f1:180,sw:.6,a:.01,d:.3,v:.25})}},
 airstrike:{n:2,v:0.16,rv:.3,mx:1,dur:1.6,f:o=>{T(o,{f:2000,f1:450,sw:1.35,a:.3,h:.9,d:.12,v:.6,vib:.006,vr:9});N(o,{a:.4,h:.8,d:.1,v:.15,c:'p',ft:'bp',f:2500,f1:700,sw:1.3,q:3})}},
 clank:{n:3,v:.3,rv:.2,mx:2,dur:.8,f:o=>{Mo(o,{f:R(480,560),v:.6,parts:[[1,1,.35],[2.76,.6,.25],[5.4,.4,.15],[8.93,.2,.08]]});N(o,{a:.0005,d:.01,v:.5,ft:'hp',f:3000})}},
 twang:{n:3,v:0.45,rv:.15,mx:3,dur:.7,f:o=>{T(o,{f:160,f1:90,sw:.15,w:'tri',a:.001,d:.15,v:.5});KS(o,{f:R(105,120),d:.55,br:.9,damp:.985,v:.7});N(o,{a:.0005,d:.03,v:.5,ft:'bp',f:1200,q:2});N(o,{t:.03,a:.02,d:.08,v:.2,c:'p',ft:'bp',f:800,f1:2000,q:2})}},
 mortar:{n:3,v:0.6,rv:.3,mx:2,dur:1.4,f:o=>{T(o,{f:150,f1:55,sw:.12,a:.001,d:.14,v:1});N(o,{a:.001,d:.08,v:.7,c:'p',ft:'bp',f:400,q:1.5});N(o,{a:.001,d:.01,v:.4,ft:'hp',f:1500});T(o,{t:.1,f:600,f1:1500,sw:.8,a:.2,h:.3,d:.25,v:.07})}},
 frost:{n:3,v:.2,rv:.35,mx:2,dur:.8,f:o=>{N(o,{a:.05,d:.25,v:.5,ft:'hp',f:4000,f1:7000});for(let k=0;k<4;k++)T(o,{t:k*.05,f:R(3000,5000),a:.002,d:.25,v:.15})}},
 howl:{n:3,v:0.16,rv:.55,mx:1,dur:2,f:howlV},
 hiss:{n:2,v:0.3,rv:.1,mx:2,dur:.7,f:o=>{N(o,{a:.02,d:.2,v:.7,ft:'bp',f:4500,q:2});N(o,{a:.01,d:.12,v:.3,ft:'hp',f:7000})}},
 warn:{n:1,v:0.14,rv:.1,mx:1,dur:.8,f:o=>{for(const[t,f]of[[0,880],[.17,660],[.34,880],[.51,660]])T(o,{t,f,w:'sq',a:.004,h:.1,d:.025,v:.3});flt(o,'lp',2800,.8)}},
 star:{n:1,v:.32,rv:.35,mx:3,dur:1.2,f:o=>{Mo(o,{f:1760,v:.6,parts:[[1,1,.6],[2,.4,.4],[3,.2,.2]]});Mo(o,{t:.06,f:2637,v:.5,parts:[[1,1,.7],[2,.3,.3]]});N(o,{a:.05,d:.3,v:.1,ft:'hp',f:7000})}},
 record:{n:1,v:0.28,rv:.35,mx:1,dur:2,f:o=>{[523,659,784,1047,784,1047].forEach((f,k)=>{const last=k===5;T(o,{t:k*.11,f,w:'saw',a:.01,h:last?.5:.07,d:last?.3:.05,v:.35,ft:'lp',ff:2600,vib:last?.006:0});T(o,{t:k*.11,f:f*1.005,w:'saw',a:.01,h:last?.5:.07,d:last?.3:.05,v:.25,ft:'lp',ff:2600})})}},
 chug:{n:4,v:.09,rv:.04,mx:2,dur:.3,f:o=>{N(o,{a:.005,d:.07,v:.8,c:'p',ft:'bp',f:700,f1:350,q:1});N(o,{a:.002,d:.04,v:.2,ft:'hp',f:3000})}},
 drip:{n:4,v:.14,rv:.6,mx:2,dur:.5,f:o=>{const f=R(800,1200);T(o,{f,f1:f*2.1,sw:.03,a:.001,d:.04,v:.6});T(o,{t:.05,f:f*1.5,f1:f*2.5,sw:.02,a:.001,d:.02,v:.15})}},
 bird:{n:8,v:0.07,rv:.28,mx:2,dur:1.3,f:o=>{const kind=Math.random()*3|0,b=R(2600,4000);
  if(kind===0){let t=0;for(let k=0;k<2+(Math.random()*3|0);k++){T(o,{t,f:b*R(.9,1.1),f1:b*R(.55,1.5),sw:.05,a:.005,h:.02,d:.025,v:.7});t+=R(.08,.13)}}
  else if(kind===1)T(o,{f:b,a:.02,h:.3,d:.06,v:.6,vib:.08,vr:R(22,30),vd:.01});
  else{T(o,{f:b*1.15,a:.01,h:.16,d:.04,v:.6});T(o,{t:.26,f:b*.92,f1:b*.88,a:.01,h:.22,d:.05,v:.6})}}},
 splash:{n:2,v:.3,rv:.15,mx:3,dur:.6,f:o=>{N(o,{a:.003,d:.25,v:.8,c:'p',ft:'bp',f:1200,f1:500,sw:.2,q:1});for(let k=0;k<12;k++)N(o,{t:R(.02,.35),a:.001,d:R(.01,.04),v:R(.1,.3),ft:'bp',f:R(1500,5000),q:2})}},
 growl:{n:2,v:.35,rv:.25,mx:2,dur:1,f:o=>{growl(o,{dur:.8,f:R(110,140)})}},
 thunder:{n:3,v:.7,rv:.5,mx:2,dur:5,f:o=>{N(o,{a:.002,d:.05,v:.6,ft:'hp',f:800});N(o,{a:.01,d:.15,v:1,c:'b',ft:'lp',f:1800,f1:300,sw:.3});
  for(let k=0;k<7;k++)N(o,{t:R(.1,2.5),a:R(.05,.3),d:R(.3,.9),v:R(.3,.8),c:'b',ft:'lp',f:R(150,400)});T(o,{f:50,f1:30,sw:1,a:.05,d:1,v:.5});drv(o,1.5)}},
};
/* ---------- laços de ambiente (estéreo) ---------- */
function gust(L,ph){return t=>{let g=0;const fr=[1,2,3,5],am=[1,.6,.4,.25];for(let k=0;k<4;k++)g+=Math.sin(TAU*fr[k]/L*t+ph[k])*am[k];g=clamp(.5+g/4.5,0,1);return g*g*(3-2*g)}}
const AMB={
 wind:()=>{const L=16,xf=1.5,o=nbuf(L+xf),gf=gust(L,[0,1,2,3].map(()=>R(0,TAU))),fA=new BQ('bp',400,.6),fB=new BQ('bp',900,5);let b0=0,b1=0,b2=0;
  for(let i=0;i<o.length;i++){const t=i/SRT,g=gf(t%L),wn=Math.random()*2-1;b0=.99765*b0+wn*.099046;b1=.963*b1+wn*.2965164;b2=.57*b2+wn*1.0526913;const pn=(b0+b1+b2+wn*.1848)*.25;
   if((i&31)===0){fA.set(240+760*g);fB.set(650+950*g)}o[i]=fA.p(pn)*(.22+.9*g)+fB.p(wn)*.06*g*g}return loopify(o,xf)},
 rain:()=>{const L=8,xf=.8,o=nbuf(L+xf);N(o,{a:.01,h:L+xf,d:.1,v:.3,ft:'hp',f:1000,ft2:'lp',f2:7000});N(o,{a:.01,h:L+xf,d:.1,v:.5,c:'b',ft:'lp',f:400});
  for(let k=0;k<1400;k++)N(o,{t:R(0,L+xf-.05),a:.0003,d:R(.002,.008),v:R(.05,.25),ft:'bp',f:R(1500,6000),q:R(1,3)});
  for(let k=0;k<90;k++)N(o,{t:R(0,L+xf-.05),a:.0005,d:R(.01,.02),v:R(.1,.3),ft:'bp',f:R(700,1400),q:2});return loopify(o,xf)},
 lava:()=>{const L=10,xf=1,o=nbuf(L+xf);N(o,{a:.01,h:L+xf,d:.1,v:1,c:'b',ft:'lp',f:160});
  for(let k=0;k<34;k++){const t=R(0,L+xf-.2);T(o,{t,f:R(110,220),f1:R(380,700),sw:.07,a:.005,h:.02,d:.04,v:R(.15,.45)});if(Math.random()<.4)N(o,{t:t+.06,a:.0005,d:.01,v:.2,ft:'bp',f:600,q:2})}return loopify(o,xf)},
 cave:()=>{const L=12,xf=1.2,o=nbuf(L+xf);N(o,{a:.01,h:L+xf,d:.1,v:.6,c:'b',ft:'lp',f:110});const b=new BQ('bp',300,2),gf=gust(L,[R(0,6),R(0,6),R(0,6),R(0,6)]);let b0=0,b1=0,b2=0;
  for(let i=0;i<o.length;i++){const wn=Math.random()*2-1;b0=.99765*b0+wn*.099046;b1=.963*b1+wn*.2965164;b2=.57*b2+wn*1.0526913;o[i]+=b.p((b0+b1+b2)*.25)*(.1+.4*gf((i/SRT)%L))}return loopify(o,xf)},
 roll:()=>{const L=4,xf=.5,o=nbuf(L+xf);N(o,{a:.01,h:L+xf,d:.1,v:1,c:'b',ft:'lp',f:200});N(o,{a:.01,h:L+xf,d:.1,v:.05,ft:'bp',f:1800,q:4});T(o,{f:96,a:.01,h:L+xf,d:.1,v:.08});return loopify(o,xf)},
 flame:()=>{const L=3,xf=.4,o=nbuf(L+xf);N(o,{a:.01,h:L+xf,d:.1,v:.5,c:'p',ft:'lp',f:1400});N(o,{a:.01,h:L+xf,d:.1,v:.6,c:'b',ft:'lp',f:300});C(o,{dur:L+xf-.02,rate:80,v:.5,f:2500,q:1.2,dec:.004});return loopify(o,xf)},
};
const AMBV={wind:.55,rain:.5,lava:.45,cave:.4,roll:.32,flame:1};

/* ---------- motor ---------- */
function mkBuf(chs){const c=AU.ctx,b=c.createBuffer(chs.length,chs[0].length,SRT);chs.forEach((d,i)=>b.getChannelData(i).set(d));return b}
function auInit(){if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume();return}
 try{const Ctx=window.AudioContext||window.webkitAudioContext;AU.ctx=new Ctx();const c=AU.ctx;SRT=c.sampleRate;
  AU.master=c.createGain();AU.master.gain.value=AU.on?.72:0;AU.master.connect(c.destination);
  const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=10;comp.ratio.value=3.5;comp.attack.value=.003;comp.release.value=.2;comp.connect(AU.master);
  const len=SRT*2.6|0,ir=c.createBuffer(2,len,SRT);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch),lp=new BQ('lp',6000);for(let i=0;i<len;i++){const t=i/len;d[i]=lp.p(Math.random()*2-1)*Math.pow(1-t,3.2)*(i<SRT*.01?i/(SRT*.01):1)}}
  AU.rev=c.createConvolver();AU.rev.buffer=ir;const rvo=c.createGain();rvo.gain.value=.6;AU.rev.connect(rvo).connect(comp);
  AU.sfxG=c.createGain();AU.sfxG.gain.value=AU.vol.s*SFXM;AU.sfxG.connect(comp);
  AU.ambG=c.createGain();AU.ambG.gain.value=AU.vol.s*.42;AU.ambG.connect(comp);const as=c.createGain();as.gain.value=.12;AU.ambG.connect(as).connect(AU.rev);
  AU.musT=c.createGain();AU.musT.gain.value=AU.vol.m*.62;AU.musT.connect(comp);AU.musG=c.createGain();AU.musG.gain.value=AU.vol.m*.55;AU.musG.connect(comp);const ms=c.createGain();ms.gain.value=.32;AU.musG.connect(ms).connect(AU.rev);
  AU.flameG=c.createGain();AU.flameG.gain.value=0;AU.flameG.connect(AU.sfxG);
  musInit();auRender();smpLoadAll();setTimeout(realFxLoad,200)}catch(e){console.warn(e);AU.ctx=null}}
/* renderiza tudo aos poucos, sem travar o jogo */
function auRender(){const q=['click','tab','coin','gun','pop','clack','chug','hit','buy','deny','bell','whistle',...Object.keys(SD)].filter((v,i,a)=>a.indexOf(v)===i);
 const jobs=[...['kick','snare','hat','ohat','shaker','sleigh','block','block2','tom','taiko','brush','clap','crash'].map(k=>()=>{DRB[k]=mkBuf([fin(DRUM[k](),.9)])}),
  ...q.flatMap(k=>{const d=SD[k],L=[];return[...Array(d.n)].map((_,i)=>()=>{const o=nbuf(d.dur);d.f(o);L.push(mkBuf([fin(o)]));if(L.length===d.n&&!d.real)AU.B[k]=L})}),
  ...Object.keys(AMB).map(k=>()=>{const b=mkBuf([AMB[k](),AMB[k]()]);const c=AU.ctx,s=c.createBufferSource(),g=k==='flame'?AU.flameG:c.createGain();s.buffer=b;s.loop=true;
   if(k!=='flame'){g.gain.value=0;g.connect(AU.ambG);AU.amb[k]=g}s.connect(g);s.start(c.currentTime+R(0,.1))})];
 let i=0;const step=()=>{const t0=performance.now();while(i<jobs.length&&performance.now()-t0<12){try{jobs[i]()}catch(e){console.warn(e)}i++}if(i<jobs.length)setTimeout(step,0)};step()}
/* efeitos sonoros ficam um pouco abaixo da música */
const SFXM=.42;
function auMute(on){AU.on=on;if(AU.master)AU.master.gain.setTargetAtTime(on?.72:0,AU.ctx.currentTime,.05)}
function auVol(m,s){AU.vol.m=m;AU.vol.s=s;if(AU.ctx){const t=AU.ctx.currentTime;AU.musG.gain.setTargetAtTime(m*.55,t,.05);AU.musT.gain.setTargetAtTime(m*.62,t,.05);AU.sfxG.gain.setTargetAtTime(s*SFXM,t,.05);AU.ambG.gain.setTargetAtTime(s*.42,t,.05)}}
/* níveis de ambiente (0..1), chamados a cada quadro */
function auAmb(lv){if(!AU.ctx)return;const t=AU.ctx.currentTime;for(const k in lv){const g=AU.amb[k];if(!g)continue;const v=clamp(lv[k],0,1)*AMBV[k];if(Math.abs((AU.ambLv[k]??-1)-v)<.004)continue;AU.ambLv[k]=v;g.gain.setTargetAtTime(v,t,.35)}}
const _ap=new THREE.Vector3();
/* camadas de percussão real por cima de alguns efeitos */
const SFXL={boom:[['timp',.5,.75],['crash',.1,.8]],cannon:[['tomf',.4,.7]],mortar:[['timph',.4,.85]],slam:[['taiko',.7,.7]],crumble:[['tomf',.35,.55]],chest:[['tamb',.3,1]],repair:[['cowb',.12,1.5]],clank:[['stick',.2,.8]]};
function sfx(n,thr=0,x,z,vol=1){if(!AU.ctx||!AU.on)return;const L=AU.B[n],d=SD[n];if(!L||!d)return;const c=AU.ctx,now=c.currentTime;
 if(thr&&AU.last[n]&&now-AU.last[n]<thr)return;if((AU.voices[n]||0)>=d.mx)return;AU.last[n]=now;
 let vm=1,pan=0;if(x!==undefined&&camera){_ap.set(x,G.focus.y,z).project(camera);pan=clamp(_ap.x*.7,-.8,.8);const off=Math.max(Math.abs(_ap.x),Math.abs(_ap.y));vm=off>1.05?Math.max(.2,1-(off-1.05)*1.3):1}
 let vi=Math.random()*L.length|0;if(L.length>1&&vi===AU.lastV[n])vi=(vi+1)%L.length;AU.lastV[n]=vi;
 const s=c.createBufferSource(),g=c.createGain();s.buffer=L[vi];s.playbackRate.value=1+R(-(d.pr||.045),d.pr||.045);g.gain.value=d.v*vol*vm;s.connect(g);let out=g;
 if(c.createStereoPanner&&pan){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);out=p}out.connect(AU.sfxG);
 if(d.rv){const r=c.createGain();r.gain.value=d.rv;out.connect(r).connect(AU.rev)}
 const ly=SFXL[n];if(ly&&SMP.ok.drums)for(const[k,lv,rt]of ly)sD(k,now,lv*vol*vm,AU.sfxG,rt*(1+R(-.05,.05)),pan);
 AU.voices[n]=(AU.voices[n]||0)+1;s.onended=()=>{AU.voices[n]--};s.start(now)}

/* ---------- instrumentos ---------- */
const NOTE=m=>440*Math.pow(2,(m-69)/12);
const DRB={};
const DRUM={
 kick:()=>{const o=nbuf(.5);T(o,{f:160,f1:45,sw:.08,a:.001,d:.2,v:1});N(o,{a:.0003,d:.004,v:.4,ft:'lp',f:3000});drv(o,1.5);return o},
 snare:()=>{const o=nbuf(.4);T(o,{f:210,f1:180,sw:.05,w:'tri',a:.001,d:.07,v:.5});N(o,{a:.001,d:.12,v:.8,ft:'hp',f:1300,ft2:'lp',f2:9000});return o},
 brush:()=>{const o=nbuf(.3);N(o,{a:.015,d:.09,v:.6,ft:'hp',f:2500,ft2:'lp',f2:8000});return o},
 hat:()=>{const o=nbuf(.15);for(const f of[263,400,421,474,587,845])T(o,{f:f*2.6,w:'sq',a:.0005,d:.03,v:.2});flt(o,'hp',7000,.8);return o},
 ohat:()=>{const o=nbuf(.6);for(const f of[263,400,421,474,587,845])T(o,{f:f*2.6,w:'sq',a:.0005,d:.16,v:.2});flt(o,'hp',6500,.8);return o},
 shaker:()=>{const o=nbuf(.15);N(o,{a:.012,d:.035,v:.7,ft:'hp',f:5000});return o},
 sleigh:()=>{const o=nbuf(.3);for(let k=0;k<7;k++)Mo(o,{t:R(0,.02),f:R(4500,7500),v:.25,parts:[[1,1,.07],[1.48,.4,.05]]});N(o,{a:.004,d:.05,v:.25,ft:'hp',f:6000});return o},
 block:()=>{const o=nbuf(.15);T(o,{f:1050,f1:1000,sw:.02,a:.0005,d:.035,v:1});N(o,{a:.0005,d:.015,v:.3,ft:'bp',f:1050,q:6});return o},
 block2:()=>{const o=nbuf(.15);T(o,{f:760,f1:730,sw:.02,a:.0005,d:.04,v:1});N(o,{a:.0005,d:.015,v:.3,ft:'bp',f:760,q:6});return o},
 tom:()=>{const o=nbuf(.6);T(o,{f:150,f1:90,sw:.2,a:.001,d:.28,v:1});N(o,{a:.001,d:.04,v:.3,ft:'lp',f:700});return o},
 taiko:()=>{const o=nbuf(1);T(o,{f:95,f1:55,sw:.15,a:.001,d:.45,v:1.2});N(o,{a:.001,d:.05,v:.5,ft:'lp',f:500});N(o,{a:.002,d:.18,v:.3,ft:'bp',f:220,q:1.5});drv(o,1.6);return o},
 clap:()=>{const o=nbuf(.4);for(const t of[0,.011,.022])N(o,{t,a:.0005,d:.007,v:.8,ft:'bp',f:1200,q:1.2});N(o,{t:.03,a:.001,d:.09,v:.6,ft:'bp',f:1300,q:1});return o},
 crash:()=>{const o=nbuf(2);N(o,{a:.001,d:.55,v:.6,ft:'hp',f:4500});for(let k=0;k<10;k++)T(o,{f:R(3000,9000),w:'sq',a:.001,d:R(.3,.6),v:.04});flt(o,'hp',3500,.7);return o},
};
const INST={
 banjo:m=>{const o=nbuf(1.4),f=NOTE(m);KS(o,{f,d:1.4,br:.88,damp:.993});T(o,{f:f*2,a:.0005,d:.04,v:.12});N(o,{a:.0003,d:.004,v:.15,ft:'hp',f:3000});return o},
 twang:m=>{const o=nbuf(2),f=NOTE(m);KS(o,{f,d:2,br:.7,damp:.997});KS(o,{f:f*1.003,d:2,br:.5,damp:.996,v:.5});drv(o,1.6);flt(o,'lp',3800,.9);return o},
 bass:m=>{const o=nbuf(1.3),f=NOTE(m);KS(o,{f,d:1.3,br:.35,damp:.994});T(o,{f,a:.006,d:.35,v:.7});flt(o,'lp',900,.8);return o},
 bell:m=>{const o=nbuf(2.2),f=NOTE(m);T(o,{f,a:.001,d:.7,v:.7,fm:3.5,fmi:.55,fmd:.25});T(o,{f:f*2,a:.001,d:.4,v:.18});T(o,{f:f*4.2,a:.0005,d:.08,v:.08});return o},
 mallet:m=>{const o=nbuf(1.2),f=NOTE(m);T(o,{f,a:.002,d:.32,v:1});T(o,{f:f*4,a:.001,d:.035,v:.3});T(o,{f:f*9.9,a:.0005,d:.01,v:.1});return o},
 chug:m=>{const o=nbuf(.35),f=NOTE(m);KS(o,{f,d:.3,br:.9,damp:.975});KS(o,{f:f*1.4983,d:.3,br:.9,damp:.975,v:.8});drv(o,5);flt(o,'lp',2300,1.2);return o},
 power:m=>{const o=nbuf(1.6),f=NOTE(m);KS(o,{f,d:1.6,br:.9,damp:.998});KS(o,{f:f*1.4983,d:1.6,br:.9,damp:.998,v:.8});KS(o,{f:f*2,d:1.6,br:.9,damp:.998,v:.5});drv(o,6);flt(o,'lp',2600,1);return o},
};
const NC={};
function inote(inst,m){const k=inst+m;if(!NC[k])NC[k]=mkBuf([fin(INST[inst](m),.85)]);return NC[k]}
function play(buf,t,vol,bus,cut){const c=AU.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=buf;g.gain.value=vol;s.connect(g).connect(bus);s.start(t);
 if(cut){g.gain.setValueAtTime(vol,t+cut);g.gain.linearRampToValueAtTime(0,t+cut+.08);s.stop(t+cut+.1)}}
/* ---------- instrumentos reais: amostras do FluidR3 GM (Frank Wen, licença MIT), recortadas em folhas por instrumento ---------- */
const SMPM={"gtr":{"s":1.7,"n":[57,3,13]},"egt":{"s":1.9,"n":[54,3,13]},"harp":{"s":2.3,"n":[57,3,13]},"mar":{"s":1.1,"n":[57,3,12]},"bass":{"s":1.4,"n":[30,3,11]},"vln":{"s":2.4,"n":[57,3,13]},"flt":{"s":2.4,"n":[57,3,13]},"hrm":{"s":2.4,"n":[57,3,12]},"tpt":{"s":2.4,"n":[54,3,13]},"brs":{"s":2.4,"n":[42,3,15]},"str":{"s":3.1,"n":[45,3,14]},"chr":{"s":3.1,"n":[45,3,14]},"dst":{"s":1.7,"n":[33,3,9]},"pzz":{"s":1.0,"n":[45,3,14]},"drums":{"k":["kick","snare","stick","clap","hat","ohat","crash","ride","tamb","cowb","shaker","cabasa","block","block2","tomf","tom","tomh","taiko","taikoh","timp","timph"],"o":[0,0.64,1.28,1.72,2.26,2.65,3.69,6.43,8.07,8.66,9.2,9.5,9.84,10.28,10.72,11.76,12.8,13.74,15.28,16.42,18.96],"d":[0.5,0.5,0.3,0.4,0.25,0.9,2.6,1.5,0.45,0.4,0.16,0.2,0.3,0.3,0.9,0.9,0.8,1.4,1.0,2.4,2.0]}};
const SMP={b:{},on:{},ok:{},q:false};
async function smpGet(k){for(const base of['snd/','https://peterpedrons-maker.github.io/Tamagotchi/fimdalinha/snd/']){try{const r=await fetch(base+k+'.mp3');if(!r.ok)continue;
 const ab=await r.arrayBuffer();const b=await new Promise((res,rej)=>AU.ctx.decodeAudioData(ab,res,rej));const d=b.getChannelData(0),M=SMPM[k],sr=b.sampleRate;
 const st=k==='drums'?M.o:[...Array(M.n[2])].map((_,i)=>i*M.s),on=st.map((s0,i)=>{const a=Math.round(s0*sr),e=Math.min(d.length,Math.round((k==='drums'?(M.o[i+1]??b.duration):s0+M.s)*sr));let pk=0;for(let j=a;j<e;j++)pk=Math.max(pk,Math.abs(d[j]));
  const th=pk*.02;for(let j=a;j<e;j++)if(Math.abs(d[j])>th)return Math.max(a,j-8)/sr;return s0+.04});
 SMP.b[k]=b;SMP.on[k]=on;SMP.ok[k]=true;return}catch(e){}}}
async function smpLoadAll(){if(SMP.q)return;SMP.q=true;const L=SONGS.map(S=>S.real.lead.action);
 const all=['drums','str','harp','brs',...L].filter((v,i,a)=>a.indexOf(v)===i&&SMPM[v]);for(const k of all)await smpGet(k)}
/* toca uma nota amostrada; devolve false se o instrumento ainda não chegou */
function sN(k,m,t,vol,bus,dur,rel=.12,pan=0){if(!SMP.ok[k])return false;const c=AU.ctx,M=SMPM[k],[lo,st,n]=M.n,i=clamp(Math.round((m-lo)/st),0,n-1),rate=Math.pow(2,(m-lo-i*st)/12);
 const s=c.createBufferSource(),g=c.createGain();s.buffer=SMP.b[k];s.playbackRate.value=rate;const off=SMP.on[k][i],len=(i*M.s+M.s-.02)-off;
 g.gain.value=vol;let out=s.connect(g);if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;out=g.connect(p)}out.connect(bus);
 const end=Math.min(t+len/rate,dur?t+dur+rel:1e9);if(dur&&t+dur<end){g.gain.setValueAtTime(vol,t+dur);g.gain.linearRampToValueAtTime(0,t+dur+rel)}
 s.start(t,off,len);s.stop(end+.01);return true}
const DRK={kick:'kick',snare:'snare',brush:'cabasa',hat:'hat',ohat:'ohat',shaker:'shaker',sleigh:'tamb',block:'block',block2:'block2',tom:'tom',taiko:'taiko',clap:'clap',crash:'crash',
 tomf:'tomf',tomh:'tomh',timp:'timp',timph:'timph',taikoh:'taikoh',stick:'stick',ride:'ride',cowb:'cowb',tamb:'tamb',cabasa:'cabasa'};
const DGN={shaker:2,cabasa:1.8,tamb:1.3,hat:1.2};
function sD(k,t,vol,bus,rate=1,pan=0){const M=SMPM.drums,i=M.k.indexOf(DRK[k]||k);if(!SMP.ok.drums||i<0){const fb=DRB[k]||DRB[{taikoh:'taiko',timp:'taiko',timph:'tom',tomf:'tom',tomh:'tom',stick:'block',cowb:'block2',tamb:'sleigh',cabasa:'shaker',ride:'ohat'}[k]];if(fb)play(fb,t,vol,bus);return}
 const c=AU.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=SMP.b.drums;s.playbackRate.value=rate;g.gain.value=vol*(DGN[M.k[i]]||1);let out=s.connect(g);
 if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;out=g.connect(p)}out.connect(bus);const off=SMP.on.drums[i],len=M.o[i]+.06+M.d[i]-off;s.start(t,off,len)}
/* solista em tempo real (com vibrato e envelope) */
const LEADS={whistle:{w:['sine','sine'],m:[1,2],g:[1,.12],a:.04,vib:.005,vr:5.8,fc:4000},
 fiddle:{w:['sawtooth','sawtooth'],m:[1,1.004],g:[.5,.4],a:.07,vib:.007,vr:6,fc:2600,q:1.4},
 harm:{w:['square','square'],m:[1,1.003],g:[.45,.3],a:.03,vib:.005,vr:5,fc:1700,q:3,bend:-40},
 flute:{w:['triangle','sine'],m:[1,2],g:[1,.2],a:.09,vib:.006,vr:4.8,fc:3200},
 trumpet:{w:['sawtooth','sawtooth'],m:[1,1.003],g:[.45,.4],a:.05,vib:.005,vr:5.5,fc:2800,env:[700,3000,1800],bend:-25},
 brass:{w:['sawtooth','sawtooth'],m:[1,1.006],g:[.5,.45],a:.04,vib:.004,vr:5.5,fc:2400,env:[500,2600,1300],q:1.2}};
function leadN(type,m,t,dur,vol,bus){const c=AU.ctx,L=LEADS[type],f=NOTE(m),g=c.createGain(),fl=c.createBiquadFilter();fl.type='lowpass';fl.Q.value=L.q||.8;
 if(L.env){fl.frequency.setValueAtTime(L.env[0],t);fl.frequency.linearRampToValueAtTime(L.env[1],t+.07);fl.frequency.setTargetAtTime(L.env[2],t+.08,.15)}else fl.frequency.value=L.fc;
 const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=L.vr;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*L.vib,t+Math.min(.25,dur*.6));lfo.connect(lg);
 const end=t+dur;L.w.forEach((w,i)=>{const o=c.createOscillator(),og=c.createGain();o.type=w;o.frequency.value=f*L.m[i];if(L.bend){o.detune.setValueAtTime(L.bend,t);o.detune.linearRampToValueAtTime(0,t+.07)}
  lg.connect(o.frequency);og.gain.value=L.g[i];o.connect(og).connect(fl);o.start(t);o.stop(end+.25)});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+L.a);g.gain.setValueAtTime(vol,end);g.gain.linearRampToValueAtTime(0,end+.18);fl.connect(g).connect(bus);lfo.start(t);lfo.stop(end+.25)}
/* acorde de fundo */
const PADS={warm:{w:'triangle',fc:1700,v:.05},dark:{w:'sawtooth',fc:750,v:.03},soft:{w:'sine',fc:2000,v:.06},evil:{w:'sawtooth',fc:600,v:.035}};
function padC(type,notes,t,dur,bus){const c=AU.ctx,P=PADS[type];for(const m of notes){const f=NOTE(m);for(const det of[-8,8]){const o=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();o.type=P.w;o.frequency.value=f;o.detune.value=det;
  fl.type='lowpass';fl.frequency.value=P.fc;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(P.v,t+Math.min(1.2,dur*.3));g.gain.setValueAtTime(P.v,t+dur-.4);g.gain.linearRampToValueAtTime(0,t+dur+.1);
  o.connect(fl).connect(g).connect(bus);o.start(t);o.stop(t+dur+.15)}}}

/* ---------- músicas (melodias escritas por colcheia; '-' segura, '.' pausa) ---------- */
const SCALES={maj:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],min:[0,2,3,5,7,8,10],hmin:[0,2,3,5,7,8,11]};
function mel(str){const tk=str.replace(/\|/g,' ').trim().split(/\s+/),ev=[];tk.forEach((x,i)=>{if(x==='-'){if(ev.length&&ev[ev.length-1].open)ev[ev.length-1].len++}else if(x==='.'){if(ev.length)ev[ev.length-1].open=false}else ev.push({at:i,d:+x,len:1,open:true})});return ev}
const SONGS=[
 {name:'Vale Dourado',root:50,scale:'dor',bpm:86,prog:[0,0,3,3,6,6,4,0],pad:'warm',real:{arp:'gtr',lead:{calm:'vln',action:'vln'},pad:'str'},arpI:{calm:'twang',action:'twang'},lead:{calm:'fiddle',action:'fiddle'},
  bass:{calm:'R...............',action:'R.....R.5.......',boss:'R..R..R.R..R..5.'},
  arp:{calm:'0...2...1...2...',action:'0.2.1.2.0.2.1.2.'},
  dr:{calm:{kick:'o...............'},action:{kick:'x.......x.......',brush:'....x.......x...',hat:'..o...o...o...o.'},boss:{taiko:'x.....x.x.......',kick:'x...x...x...x...',snare:'....x.......x...',tom:'............x.x.'}},
  A:mel('4 - - - 3 - 2 - | 1 - - - - - . . | 2 - - 4 3 - 2 - | 0 - - - - - . .'),B:mel('4 - - 5 6 - - - | 5 - 4 - 3 - - . | 2 - 3 - 4 - 2 - | 1 - - - - - . .')},
 {name:'Desfiladeiro Rubro',root:52,scale:'min',bpm:80,prog:[0,0,5,5,3,3,4,4],pad:'dark',real:{arp:'egt',lead:{calm:'vln',action:'tpt'},pad:'str'},arpI:{calm:'twang',action:'twang'},lead:{calm:'fiddle',action:'trumpet'},
  bass:{calm:'R.......R.......',action:'R.....R.R.......',boss:'R..R..R.R..R..5.'},
  arp:{calm:'0.......2...1...',action:'0...2.1.0...2.1.',boss:'0.2.1.2.0.2.1.2.'},
  dr:{calm:{tomf:'o...............'},action:{kick:'x.......x..x....',brush:'....x.......x...',hat:'..o...o...o...o.'},boss:{kick:'x..x..x.x..x..x.',tom:'....x.x.....x.xx',snare:'....x.......x...',timp:'x...............'}},
  A:mel('0 - - - - - 4 - | 3 - - 2 1 - - . | 0 - - - -1 - 0 - | -3 - - - - - . .'),B:mel('4 - - - 5 - 4 - | 3 - - - 2 - - . | 1 - 2 - 3 - 1 - | 0 - - - - - . .')},
 {name:'Picos Gelados',root:50,scale:'min',bpm:70,prog:[0,5,2,6,3,5,4,0],pad:'soft',real:{arp:'harp',lead:{calm:'flt',action:'vln'},pad:'chr'},arpI:{calm:'bell',action:'bell'},lead:{calm:'flute',action:'fiddle'},
  bass:{calm:'R...............',action:'R.......5.......',boss:'R...R...5...5.R.'},
  arp:{calm:'0.......2.......',action:'0...2...4...2...',boss:'0.1.2.3.4.3.2.1.'},
  dr:{calm:{},action:{kick:'x.......x.......',brush:'....x.......x...'},boss:{kick:'x.....x.x.......',snare:'....x.......x...',timp:'x.......x.......',tom:'............x.x.'}},
  A:mel('4 - - - 2 - - - | 3 - - - - - . . | 2 - - - 4 - 2 - | 1 - - - - - . .'),B:mel('3 - - 4 5 - - - | 4 - - 3 2 - - . | 4 - 3 - 1 - - . | 0 - - - - - . .')},
 {name:'Coração da Montanha',root:45,scale:'hmin',bpm:104,prog:[0,0,5,4,0,0,3,4],pad:'evil',real:{arp:'egt',lead:{calm:'vln',action:'brs'},pad:'chr',gtr:'dst'},arpI:{calm:'twang',action:'twang'},lead:{calm:'fiddle',action:'brass'},
  bass:{calm:'R.......R.......',action:'R.R...R.R.R...R.',boss:'R.RR.R.RR.RR.R5R'},
  arp:{calm:'0.......2...1...',action:'0.2.1.2.0.2.1.2.'},gtr:{action:'x.......x...X...',boss:'x.x.x.x.X...x.x.'},
  dr:{calm:{taiko:'o.......o.......'},action:{taiko:'x.....x.x.......',kick:'x.......x.......',snare:'....x.......x...',hat:'..o...o...o...o.'},boss:{taiko:'x..x..x.x..x.xx.',kick:'x...x...x...x...',snare:'....x.......x...',timp:'x...............'}},
  A:mel('4 - - - 3 - 2 - | 1 - - - 0 - - . | 3 - - - 4 - 3 - | 2 - - - - - . .'),B:mel('7 - - - 6 - 4 - | 5 - - - 4 - - . | 3 - - 4 2 - - - | 0 - - - - - . .')}];
const DRV={tomf:.55,timp:.6,kick:.9,snare:.5,brush:.4,hat:.22,ohat:.25,shaker:.22,sleigh:.3,block:.35,block2:.35,tom:.55,taiko:.8,clap:.4,crash:.35};
/* música gravada (OpenGameArt, CC0/CC-BY): faixas em streaming com crossfade */
const MUS={on:false,song:0,mode:'calm',title:false};
const TRK={title:{v:.85},w0c:{},w0a:{v:.85},w1c:{},w1a:{v:.85},w2c:{},w2a:{v:.85},w3c:{xf:2},w3a:{xf:3},w4c:{xf:2},w4a:{v:.9},w4b:{v:.85},boss:{v:.85}};
const WMUS=[{calm:'w0c',action:'w0a',boss:'boss'},{calm:'w1c',action:'w1a',boss:'boss'},{calm:'w2c',action:'w2a',boss:'boss'},{calm:'w3c',action:'w3a',boss:'boss'},{calm:'w4c',action:'w4a',boss:'w4b'}];
const DK=[];let dkCur=-1;const trkPos={};
function musInit(){const c=AU.ctx;for(let i=0;i<3;i++){const el=new Audio();el.preload='auto';el.loop=false;const g=c.createGain();g.gain.value=0;
  try{c.createMediaElementSource(el).connect(g)}catch(e){console.warn(e)}g.connect(AU.musT);const d={el,g,k:null,stopAt:0,looping:0};
  el.addEventListener('ended',()=>{if(d.k&&DK[dkCur]===d){d.el.currentTime=0;d.el.play().catch(()=>{})}});DK.push(d)}
 MUS.on=true;trkTick();setInterval(trkTick,100);
 document.addEventListener('visibilitychange',()=>{const d=DK[dkCur];if(!d||!d.k)return;if(document.hidden)d.el.pause();else d.el.play().catch(()=>{})})}
function musSong(i){MUS.title=false;MUS.song=i}
function musTitle(){MUS.title=true}
function musMode(mode){MUS.mode=mode}
function trkWant(){if(!MUS.on||MUS.mode==='off')return null;if(MUS.title)return'title';const w=WMUS[MUS.song]||WMUS[0];return w[MUS.mode]||w.calm}
function trkPlay(k,fi,from){const c=AU.ctx;let i=DK.findIndex((d,j)=>j!==dkCur&&!d.k&&!d.stopAt);if(i<0)i=DK.findIndex((d,j)=>j!==dkCur&&!d.k);if(i<0)return;const d=DK[i];
 d.k=k;d.looping=0;d.stopAt=0;const url='snd/music/'+k+'.mp3';if(!d.el.src.endsWith(url))d.el.src=url;try{d.el.currentTime=from||0}catch(e){}d.el.play().catch(()=>{});
 const t=c.currentTime;d.g.gain.cancelScheduledValues(t);d.g.gain.setValueAtTime(0,t);d.g.gain.linearRampToValueAtTime(TRK[k].v||1,t+fi);dkCur=i}
function trkStop(d,fo){if(!d||!d.k)return;const t=AU.ctx.currentTime;trkPos[d.k]=d.el.currentTime;d.g.gain.cancelScheduledValues(t);d.g.gain.setValueAtTime(d.g.gain.value,t);d.g.gain.linearRampToValueAtTime(0,t+fo);d.k=null;d.stopAt=performance.now()+fo*1000+150}
function trkTick(){if(!AU.ctx||!DK.length)return;const now=performance.now();for(const d of DK)if(!d.k&&d.stopAt&&now>d.stopAt){d.el.pause();d.stopAt=0}
 if(document.hidden)return;const w=trkWant(),cur=DK[dkCur];
 if(!cur||cur.k!==w){const hard=w==='boss'||w==='w4b'||!w;trkStop(cur,hard?.9:2.4);dkCur=-1;if(w){let from=0;if(/c$|title/.test(w)){from=trkPos[w]||0;const du=TRK[w].du;if(du&&from>du-12)from=0}trkPlay(w,hard?.5:2.6,from)}return}
 const e=cur.el,du=e.duration,xf=TRK[w].xf??4;if(du&&isFinite(du)){TRK[w].du=du;if(!cur.looping&&e.currentTime>du-xf-.06){cur.looping=1;trkStop(cur,xf);dkCur=-1;trkPlay(w,xf,0)}}}
/* destrava os elementos de áudio no primeiro toque (iOS) */
let trkUnl=0;function trkUnlock(){if(trkUnl||!DK.length)return;trkUnl=1;for(const d of DK)if(!d.k){const p=d.el.play();if(p)p.then(()=>{if(!d.k)d.el.pause()}).catch(()=>{})}}
addEventListener('pointerdown',()=>{auInit();trkUnlock()},{capture:true});
function sdeg(S,d){const sc=SCALES[S.scale],o=Math.floor(d/7),i=((d%7)+7)%7;return S.root+sc[i]+12*o}
function musStinger(kind){if(!AU.ctx||!AU.on||!DRB.kick)return;const S=SONGS[MUS.song%SONGS.length],t=AU.ctx.currentTime+.05,ty=S.lead.action,rl=S.real.lead.action,bus=AU.musG;
 const ld=(m,tt,du,v)=>{if(!sN(rl,m,tt,v*2.1,bus,du,.2))leadN(ty,m,tt,du,v,bus)};
 if(kind==='boss'){[0,.22,.44].forEach((d,k)=>sD(k<2?'taikoh':'taiko',t+d,.9,bus));sD('timp',t+.44,.7,bus);for(const d of[0,4,7])if(!sN('brs',sdeg(S,d),t+.44,.2,bus,1.1,.3))leadN('brass',sdeg(S,d),t+.44,1.1,.07,bus)}
 else if(kind==='win'){[0,2,4].forEach((d,k)=>ld(sdeg(S,d)+12,t+k*.34,k===2?1.8:.36,.1));[0,4,7].forEach(d=>{if(!sN('str',sdeg(S,d)+12,t+.68,.16,bus,1.8,.8))leadN('brass',sdeg(S,d),t+.68,1.6,.05,bus)});sD('timp',t+.68,.45,bus);[0,4,7,11].forEach((d,k)=>{if(!sN('harp',sdeg(S,d)+12,t+.75+k*.14,.22,bus))play(inote('bell',sdeg(S,d)+12),t+.75+k*.14,.2,bus)})}
 else if(kind==='lose'){[4,3,2,0].forEach((d,k)=>ld(sdeg(S,d)+12,t+k*.32,k===3?1.2:.28,.1));sD('timp',t+.96,.7,bus)}}

/* ---------- gravações reais (CC0), substituem os sons sintéticos quando carregam ---------- */
const REALFX={gun:[4,.12],cannon:[4,.36],mortar:[2,.48],boom:[5,.5],hit:[4,.28],clank:[3,.24],coin:[3,.1],buy:[2,.3],chest:[1,.4],crumble:[3,.62],roar:[3,.3],whistle:[1,.2],hiss:[2,.2],
 splash:[4,.48],slam:[2,.55],throw:[3,.22],click:[3,.16],tab:[2,.16],open:[2,.2],close:[2,.15],upg:[2,.26],build:[2,.3],heal:[2,.3],deny:[1,.2],pop:[3,.3],bell:[1,.34],repair:[2,.3],freeze:[2,.4],frost:[2,.22],growl:[3,.3]};
async function realFxLoad(){const c=AU.ctx;if(!c)return;await Promise.all(Object.keys(REALFX).map(async k=>{const[n,v]=REALFX[k],L=[];
 await Promise.all([...Array(n)].map(async(_,i)=>{try{const r=await fetch('snd/fx/'+k+'_'+i+'.mp3');if(!r.ok)return;const ab=await r.arrayBuffer();L.push(await new Promise((ok,no)=>c.decodeAudioData(ab,ok,no)))}catch(e){}}));
 if(L.length&&SD[k]){AU.B[k]=L;SD[k].v=v;SD[k].real=1}}))}
/* bicho que saiu de cena: devolve à placa de vídeo o esqueleto (uma textura por bicho) */
function foeFree(r){const f=new Set();r.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton&&!f.has(o.skeleton)){f.add(o.skeleton);o.skeleton.dispose()}})}
/* ================= jogo ================= */
let scene,camera,renderer,sun,hemi,spot;
const ETYPES={
 goblin:{name:'Esqueleto',hp:28,spd:6.3,dmg:3,rate:1.1,gold:5,r:.5,sc:1.25,desc:'Rápido e frágil. Sempre vem em bando.'},
 bat:{name:'Morcego',hp:16,spd:8.5,dmg:1.5,rate:.8,gold:3,r:.4,fly:1,sc:1,desc:'Voa. Canhão e morteiro não conseguem acertar.'},
 bomber:{name:'Gosma-bomba',hp:38,spd:5.4,dmg:21,rate:1,gold:7,r:.5,sc:1.05,desc:'Explode quando encosta no carrinho. Derrube de longe!'},
 thrower:{name:'Ciclope',hp:42,spd:5,dmg:5,rate:2.4,gold:8,r:.45,sc:1,far:10.5,desc:'Fica longe e atira pedras.'},
 shield:{name:'Casco-duro',hp:62,spd:4.7,dmg:4,rate:1.3,gold:11,r:.55,sc:1.05,res:{gat:.4},desc:'Carapaça grossa: a metralhadora quase não faz efeito. Use balista, canhão ou fogo.'},
 wolf:{name:'Lobo',hp:34,spd:9.2,dmg:3,rate:.8,gold:6,r:.55,sc:1.25,desc:'Corre muito e ataca em matilha.'},
 salam:{name:'Diabrete',hp:70,spd:5.8,dmg:5,rate:1,gold:10,r:.55,sc:1.1,res:{fla:0},fireImm:1,desc:'Nasceu na lava: fogo não faz nada contra ele.'},
 mole:{name:'Raiz-viva',hp:70,spd:6.6,dmg:4,rate:1,gold:10,r:.6,sc:1,desc:'Anda por baixo da terra. Só dá para acertar quando brota.'},
 brute:{name:'Brutamontes',hp:240,spd:3.6,dmg:14,rate:1.7,gold:25,r:.95,sc:1,desc:'Lento, enorme e muito resistente.'},
 king:{name:'Cervo Rei',hp:1500,spd:4.6,dmg:18,rate:2.4,gold:240,r:1.5,sc:1.45,boss:1,far:2.9,summon:'goblin',nsum:4,throwK:'barrel',desc:'O senhor do vale quer o seu ouro.'},
 sgolem:{name:'Cacto Colossal',hp:2900,spd:4.2,dmg:22,rate:2.8,gold:280,r:2.2,sc:1.1,boss:1,far:3.4,summon:'thrower',nsum:3,throwK:'sand',desc:'Acordou na boca da mina antiga.'},
 yeti:{name:'Yeti Ancião',hp:3900,spd:4.8,dmg:22,rate:2.5,gold:300,r:1.8,sc:1.65,boss:1,far:3,summon:'wolf',nsum:4,throwK:'snow',desc:'O senhor dos picos gelados.'},
 golem:{name:'Dragão de Magma',hp:5200,spd:4.2,dmg:26,rate:3,gold:320,r:2.2,sc:1.15,boss:1,far:3.4,summon:'salam',nsum:3,throwK:'crystal',desc:'O guardião do coração da montanha.'},
 balloon:{name:'Balão de suprimentos',hp:60,spd:0,dmg:0,rate:9,gold:0,r:1.3,fly:1,sc:1,lowp:1,desc:''},
 rocks:{name:'Pedras no trilho',hp:200,spd:0,dmg:0,rate:9,gold:15,r:1.6,sc:1,stat:1,desc:''},
};
const WAVESETS=[
 [null,{mix:{goblin:1},ev:[[.5,'bat',4],[.8,'goblin',5]]},
  {mix:{goblin:.6,bat:.25,bomber:.15},ev:[[.33,'bomber',2],[.7,'bat',8]]},
  {mix:{goblin:.45,thrower:.25,bat:.15,bomber:.15},ev:[[.25,'thrower',3],[.6,'brute',1],[.85,'goblin',8]]},
  {mix:{goblin:.4,thrower:.2,bomber:.15,brute:.05,bat:.2},ev:[[.3,'brute',2],[.75,'bat',10]]},
  {mix:{goblin:.45,thrower:.2,bomber:.15,bat:.2},ev:[[.28,'BOSS',1]]}],
 [null,{mix:{goblin:.6,thrower:.4},ev:[[.4,'shield',2],[.8,'goblin',6]]},
  {mix:{goblin:.45,thrower:.25,shield:.15,bomber:.15},ev:[[.3,'bomber',3],[.65,'shield',3]]},
  {mix:{goblin:.35,thrower:.25,shield:.2,bat:.1,bomber:.1},ev:[[.3,'brute',1],[.7,'thrower',5]]},
  {mix:{goblin:.3,shield:.2,thrower:.15,bomber:.1,brute:.05,bat:.2},ev:[[.35,'brute',2],[.7,'bat',10]]},
  {mix:{goblin:.3,mole:.25,shield:.15,bat:.2,bomber:.1},ev:[[.12,'mole',4],[.3,'BOSS',1]]}],
 [null,{mix:{wolf:.6,goblin:.4},ev:[[.45,'wolf',6],[.8,'bat',5]]},
  {mix:{wolf:.45,goblin:.25,bomber:.15,bat:.15},ev:[[.35,'shield',3],[.7,'wolf',8]]},
  {mix:{wolf:.35,goblin:.2,thrower:.2,shield:.15,bat:.1},ev:[[.3,'brute',2],[.75,'bomber',4]]},
  {mix:{wolf:.38,shield:.18,thrower:.17,bomber:.07,brute:.05,bat:.15},ev:[[.3,'wolf',8],[.65,'brute',2]]},
  {mix:{wolf:.4,goblin:.2,shield:.15,bat:.15,bomber:.1},ev:[[.28,'BOSS',1]]}],
 [null,{mix:{goblin:.45,bat:.35,mole:.2},ev:[[.4,'mole',3],[.75,'bat',8]]},
  {mix:{goblin:.35,bat:.25,mole:.2,shield:.12,bomber:.08},ev:[[.35,'shield',2],[.7,'mole',4]]},
  {mix:{salam:.3,goblin:.35,bat:.23,bomber:.12},ev:[[.3,'salam',4],[.7,'brute',2]]},
  {mix:{salam:.28,goblin:.27,shield:.17,bat:.18,bomber:.1},ev:[[.3,'brute',2],[.7,'salam',5]]},
  {mix:{salam:.3,goblin:.2,bat:.2,shield:.15,mole:.15},ev:[[.28,'BOSS',1]]}]];
const RATE0=[null,[.45,.8],[.75,1.1],[.9,1.3],[1,1.45],[.9,1.3]];
const HPMUL=[1,1,1.2,1.45,1.75,2.1];
/* curva de dificuldade por mundo: o 1º é tranquilo, cada mundo seguinte aperta bem mais */
const WHP0=[1,1.25,1.62,1.9],GOLDM=[.82,.92,1.02,1.12],START_GOLD=[150,280,350,430],DMGM0=[1,1.15,1.36,1.5],WRATE0=[1,1.08,1.18,1.3];
/* o aperto cresce ao longo das ondas: começo de cada mundo mais leve, final bem pesado */
const wRamp=()=>.5+.1*Math.min(5,Math.max(1,G.ns)),WHPf=()=>1+(WHP0[G.wi]-1)*wRamp();
const AMBUSH=[['goblin','goblin','bomber'],['goblin','shield','thrower'],['wolf','wolf','shield'],['salam','goblin','bomber']];
const TIPS=[
 ['Bem-vindo ao Vale Dourado! Compre torres e toque em Partir quando estiver pronto.','Na Lagoa Azul, piranhas saltam da água! Torres rápidas dão conta.','Torres no nível 3 podem se especializar: escolha um de dois caminhos, cada um com um poder novo!','Pedras no trilho param o carrinho. Dinamite resolve rápido!','Dizem que o Cervo Rei espera no Posto Poeira… Venha preparado.'],
 ['O Desfiladeiro é terra dos Casco-duro. A Balista atravessa carapaças e filas inteiras.','Ciclopes atiram de longe. Torres de longo alcance ajudam.','Na ponte da Garganta Seca só chegam inimigos voadores. Prepare a defesa aérea!','Brutamontes aguentam muito: a Bobina Tesla também atordoa.','Na boca da mina acorda o Cacto Colossal. Leve dinamite!'],
 ['O trem sai da mina direto para a neve. Lobos correm em matilha!','O Pulso gélido congela tudo perto do carrinho por alguns segundos.','Avalanches bloqueiam o trilho. Mantenha a dinamite carregada.','No Passo do Vento há uma ponte alta: dragonetes atacam pelo ar.','O Yeti Ancião chama os lobos. Derrube a matilha rápido.'],
 ['Da Vila Nevada para dentro da montanha: raízes-vivas e morcegos. Fogo e Tesla funcionam bem.','O Morteiro acerta de muito longe, mas não acerta quem voa.','Diabretes são imunes a fogo! Troque o lança-chamas por outra torre.','A Ponte de Basalto cruza um rio de lava. Dragonetes rondam lá.','O Dragão de Magma guarda a Forja Antiga. É agora ou nunca!']];
const TOOLS={
 dyn:{name:'Dinamite',desc:'Lance no chão. Recarrega sozinha.',cost:[110,180]},
 rep:{name:'Kit de reparo',desc:'Conserta o carrinho no meio da viagem.',cost:[110,160],cd:[40,32],heal:[.2,.3]},
 ovr:{name:'Sobrecarga',desc:'Todas as torres atiram 80% mais rápido por alguns segundos.',cost:[130,190],cd:[45,36],dur:[6,8]},
 frz:{name:'Pulso gélido',desc:'Congela os inimigos perto do carrinho.',cost:[150,210],cd:[40,32],dur:[2.5,3.5]},
 air:{name:'Bombardeio',desc:'Uma chuva de bombas cai sobre os inimigos.',cost:[170,240],cd:[50,40],n:[7,10],dmg:[90,130]}};
TOOLS.flr={name:'Sinalizador',desc:'Dispara um foguete de luz: revela todos os inimigos em volta, até os fantasmas.',cost:[140,200],cd:[40,32],dur:[8,11],rad:[24,30]};
const TOOLK=['dyn','rep','ovr','frz','air','flr'];
/* na campanha as armas são liberadas aos poucos: posição = contrato (mundo*3+k) em que a arma aparece */
const TUNL={gat:0,can:1,fla:2,tes:3,bal:5,gel:6,mor:9},KUNL={dyn:0,rep:1,ovr:3,frz:6,air:9,flr:12};
function progPos(rec){rec=rec||loadRec();let m=0;for(let wi=0;wi<WORLDS.length;wi++)for(let k=0;k<3;k++)if(ctOpen(rec,wi,k))m=Math.max(m,wi*3+k);return m}
function unlockedT(pos){return Object.keys(TUNL).filter(t=>TUNL[t]<=pos)}
const availT=wi=>{if(G.ct){const pos=Math.max(progPos(),G.wi*3+G.ct.k);return unlockedT(pos)}return WORLDS.slice(0,wi+1).flatMap(w=>w.unlockT)},
 availK=wi=>{if(G.ct){const pos=Math.max(progPos(),G.wi*3+G.ct.k);return Object.keys(KUNL).filter(k=>KUNL[k]<=pos)}return WORLDS.slice(0,wi+1).flatMap(w=>w.unlockK)};
const unlockWT=t=>WORLDS.findIndex(w=>w.unlockT.includes(t)),unlockWK=k=>WORLDS.findIndex(w=>w.unlockK.includes(k));
const DYN_RANGE=24,DYN_RECH=7,NWAVES=5;
const G={state:'loading',wi:0,s:0,v:0,vMax:6.6,ns:1,hp:210,gold:0,armor:0,dynLv:0,dyn:3,dynCd:0,wagons:1,cars:[],slots:[],enemies:[],proj:[],time:0,kills:0,goldTotal:0,
 tl:{rep:0,ovr:0,frz:0,air:0,flr:0},tcd:{rep:0,ovr:0,frz:0,air:0,flr:0},tcdMax:{rep:1,ovr:1,frz:1,air:1,flr:1},ovrT:0,risk:false,fork:null,events:[],block:null,
 seen:{},evFired:[],spawnT:0,clock:0,userZoom:1,boss:null,cp:null,zoom:1,zoomT:1,focus:V3(),dist:0,clack:0,smokeT:0,sel:-1,hitT:0,overT:0,camS:0,mouse:{x:0,y:0,in:false},npcs:[]};
const hpMax=()=>Math.round((120+90*G.wagons+45*G.armor+80*wmN('bli'))*(1+.08*PU('hp'))*modV('hpm')*(G.sv?1+.2*(G.sv.p.boil||0):1)),dynMax=()=>modA('nodyn')?0:3+G.dynLv+PU('dyn')+2*wmN('pai')+(perk('dyn')?1:0),dynDmg=()=>80*(1+.3*G.dynLv)*(1+.12*PU('dyn'))*(1+.2*wmN('pai'));
const ARMOR_COST=[90,140,200],WAGON_COST=[220,380];
const onDet=()=>!!(W.dOn&&G.state==='play'&&G.s>W.dOn.A-8&&G.s-trainLen()<W.dOn.B+4);
const goldMul=()=>GOLDM[G.wi]*difV('gold')*(1+.12*wmN('cof'))*(1+.06*PU('loot'))*endGold(),dmgMul=()=>1+(DMGM0[G.wi]-1)*wRamp();

/* ---------- carrinho ---------- */
function rebuildTrain(turrets){
 for(const c of G.cars)scene.remove(c.g);
 G.cars=[buildLoco()];for(let k=0;k<G.wagons;k++)G.cars.push(buildWagon());
 G.cars.forEach((c,k)=>{c.off=(k===0?1.95:5.95+(k-1)*3.85)*TS;c.k=k;c.g.scale.setScalar(TS);c.flash=0;c.slots.forEach(s=>s.car=c);scene.add(c.g)});
 G.slots=G.cars.flatMap(c=>c.slots);
 const lc=G.cars[G.cars.length-1];if(lc.tail)lc.tail.visible=true;ltDress();
 (turrets||[]).forEach((t,i)=>{if(t&&G.slots[i])setTurret(G.slots[i],t[0],t[1],t[2])});
 wagonDress();placeTrain(0)}
function setTurret(sl,type,lvl,prio){const keep=prio||(sl.tur&&sl.tur.prio)||'near';if(sl.tur)sl.anchor.remove(sl.tur.model.g);
 if(!type){sl.tur=null;return}const m=buildTurret(type,lvl);sl.anchor.add(m.g);sl.tur={type,lvl,prio:keep,cd:R(0,.3),yawW:sl.car.yaw||0,model:m,target:null,retT:0,rec:0,spin:0}}
const _fa=new THREE.Vector3(),_fb=new THREE.Vector3(),_bx=new THREE.Vector3(),_by=new THREE.Vector3(),_bz=new THREE.Vector3(),_up=new THREE.Vector3(0,1,0),_qr=new THREE.Quaternion();
function placeTrain(dt){
 for(const c of G.cars){const s=sBack(G.s,c.off);const a=tpos(s+TS,{}),b=tpos(s-TS,{});
  _fa.set(a.x,a.y,a.z);_fb.set(b.x,b.y,b.z);_bx.subVectors(_fa,_fb).normalize();_bz.crossVectors(_bx,_up).normalize();_by.crossVectors(_bz,_bx);
  _m4.makeBasis(_bx,_by,_bz);c.g.quaternion.setFromRotationMatrix(_m4);
  const roll=clamp(-a.cu*G.v*G.v*.05,-.09,.09);c.roll=lerp(c.roll||0,roll,damp(4,dt||1));_qr.setFromAxisAngle(V3(1,0,0),c.roll);c.g.quaternion.multiply(_qr);
  const bob=G.v>.3?Math.sin(G.dist*5.1+c.k*1.7)*.025*Math.min(1,G.v/4):0;
  c.g.position.set((a.x+b.x)/2,(a.y+b.y)/2+RAILY+bob,(a.z+b.z)/2);
  c.fx=_bx.x;c.fz=_bx.z;const l=Math.hypot(c.fx,c.fz)||1;c.fx/=l;c.fz/=l;c.nx=-c.fz;c.nz=c.fx;c.yaw=Math.atan2(-c.fz,c.fx);c.cx=c.g.position.x;c.cy=c.g.position.y;c.cz=c.g.position.z;
  for(const w of c.wheels)w.rotation.z=-G.dist/(w.userData.r||.36);
  if(c.anim)c.anim(G.dist,dt||0);
  if(c.flash>0){c.flash-=dt;c.body.material=c.flash>0?MAT.hit:MAT.ch}
  c.g.updateMatrixWorld(true)}}
function trainLen(){return G.cars[G.cars.length-1].off+1.9*TS}
function locoTop(){const c=G.cars[0];return{x:c.cx,y:c.cy+2.4*TS,z:c.cz}}

/* ---------- inimigos ---------- */
const HPB={bg:new THREE.PlaneGeometry(1,.16),fg:new THREE.PlaneGeometry(1,.16).translate(.5,0,0),mb:new THREE.MeshBasicMaterial({color:0x1a1418,depthTest:false,transparent:true,opacity:.75}),mf:new THREE.MeshBasicMaterial({color:0xff5a4a,depthTest:false})};
function enemyHp(d,type){return enemyHp0(d,type)*endHp()}
function enemyHp0(d,type){return enemyHpB(d,type)*difV('hp')}
function enemyHpB(d,type){if(d.boss)return d.hp*(G.sv?.7:1);if(G.sv)return d.hp*WHPf()*(type==='rocks'?1:svHp());if(type==='balloon')return d.hp*(1+.25*G.wi);if(type==='rocks')return d.hp*WHPf()*Math.sqrt(HPMUL[G.ns]);return d.hp*WHPf()*HPMUL[G.ns]}
/* inimigos se destacam do cenário: borda quente brilhante, cor um pouco mais viva e sombra redonda no chão */
const FOEMAT=new Map();let FOEBLOB=null;
function foeMat(b){if(!b||b===MAT.flash||b===MAT.ice)return b;let c=FOEMAT.get(b);if(c)return c;c=b.clone();patchMat(c,{foe:1,notex:1});c.userData.keep=1;FOEMAT.set(b,c);return c}
/* contorno com espessura quase constante no mundo: bichos grandes (chefes) não ganham borda grossa */
const FOEOUT=new Map();
function foeOutMat(th=.06){th=Math.round(th*400)/400;let mt=FOEOUT.get(th);if(mt)return mt;mt=new THREE.MeshBasicMaterial({color:'#2a0d06',side:THREE.BackSide});
 mt.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normalize(normal)*'+th.toFixed(4)+';')};mt.customProgramCacheKey=()=>'fo'+th;mt.userData.keep=1;FOEOUT.set(th,mt);return mt}
function foeOutline(m,sc=1){const r=m.root,os=r?r.scale.x:1;if(r){r.scale.setScalar(sc);r.updateMatrixWorld(true)}const _s=new THREE.Vector3();
 for(const mm of (m.meshes||[]).slice()){if(!mm.geometry||!mm.geometry.attributes.normal||mm.userData.noOut)continue;let o;
  mm.matrixWorld.decompose(_v3a||(_v3a=new THREE.Vector3()),_qa||(_qa=new THREE.Quaternion()),_s);const ws=Math.max(.05,(_s.x+_s.y+_s.z)/3),th=Math.min(.06,.034/ws);
  if(mm.isSkinnedMesh){o=new THREE.SkinnedMesh(mm.geometry,foeOutMat(th));o.bind(mm.skeleton,mm.bindMatrix);o.frustumCulled=false}else o=new THREE.Mesh(mm.geometry,foeOutMat(th));
  o.userData.noOut=1;o.castShadow=false;o.receiveShadow=false;o.raycast=()=>{};mm.add(o)}if(r){r.scale.setScalar(os);r.updateMatrixWorld(true)}}
let _v3a=null,_qa=null;
function foeLook(m,d){for(const mm of m.meshes||[]){const f=foeMat(mm.userData.mat||mm.material);mm.userData.mat=f;mm.material=f}if(!d.stat&&!d.noOut)foeOutline(m,d.sc||1);
 if(!d.fly&&!d.swim&&!d.stat&&m.root){if(!FOEBLOB){const g=new THREE.CircleGeometry(.62,20);g.rotateX(-Math.PI/2);g.userData.keep=1;const mt=new THREE.MeshBasicMaterial({color:'#1a0f08',transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});mt.userData.keep=1;FOEBLOB={g,mt}}
  const b=new THREE.Mesh(FOEBLOB.g,FOEBLOB.mt);b.position.y=.04;b.renderOrder=-1;m.root.add(b)}}
function spawnEnemy(type,o={}){
 const d=ETYPES[type];if(G.enemies.length>=72&&!d.boss&&!d.stat)return null;if(LIM2[type]&&G.enemies.filter(o=>o.type===type&&!o.dead).length>=LIM2[type])return null;
 let side=o.side||(Math.random()<.5?-1:1);const behind=o.behind;
 let s=o.s??clamp(G.s+(behind?-R(24,32):R(30,48))+(o.ds||0),2,TL-2),lat=o.lat??side*(d.boss?17:type==='balloon'?24:R(9,24));
 let p=tpos(s,{}),x=p.x-p.tz*lat,z=p.z+p.tx*lat;
 if(d.swim){let ok=0;for(let t=0;t<16&&!ok;t++){s=clamp(G.s+(behind?-R(4,12):R(6,38)),2,TL-2);lat=(Math.random()<.5?-1:1)*R(7,30);p=tpos(s,{});x=p.x-p.tz*lat;z=p.z+p.tx*lat;if(heightAt(x,z)<WATERY-.7)ok=1}if(!ok)return null}
 else if(!d.fly&&!d.stat&&blockedAt(x,z)){side=-side;lat=-lat;x=p.x-p.tz*lat;z=p.z+p.tx*lat;if(blockedAt(x,z)){if(!d.boss)return null;
  /* chefe nunca deixa de aparecer: procura chão mais perto do trilho */
  let ok=0;for(const L of[16,12,9,6.5,4.5])for(const sg of[1,-1]){if(ok)break;const l2=sg*L;const x2=p.x-p.tz*l2,z2=p.z+p.tx*l2;if(!blockedAt(x2,z2)){lat=l2;x=x2;z=z2;side=sg;ok=1}}
  if(!ok){lat=side*4.5;x=p.x-p.tz*lat;z=p.z+p.tx*lat}}}
 const m=buildEnemyModel(type);foeLook(m,d);m.root.scale.setScalar(d.sc*(type==='goblin'||type==='wolf'?R(.92,1.08):1));scene.add(m.root);
 const ck=d.boss?0:(type==='brute'?(Math.random()*G.cars.length|0):(Math.random()<.35?0:Math.random()*G.cars.length|0));
 const hp=enemyHp(d,type);
 const e={type,d,m,x,y:d.stat?p.y:heightAt(x,z),z,hp,max:hp,state:type==='mole'?'burrow':d.stat?'static':type==='balloon'?'drift':'run',car:ck,side:Math.sign(lat)||1,along:d.boss?0:R(-1.2,1.2)*TS,
  slotLat:d.far||(d.fly?.2:.85*TS+d.r+.3),atkT:R(.2,.8),ph:R(0,TAU),face:Math.atan2(-x,-z),flashT:0,stun:0,burn:0,burnT:0,acc:0,accT:0,kx:0,kz:0,vy:0,vx:0,vz:0,dead:false,swing:0,atkN:0,throwT:R(1,2.5),
  slow:0,slowT:0,frz:0,_mk:0,s,t:0};
 if(d.stat){e.face=Math.atan2(p.tx,p.tz);m.root.rotation.y=e.face}
 if(d.swim){e.y=WATERY-.12;e.lp=-1}
 if(type==='balloon'){e.y=heightAt(x,z)+9;e.bs=G.s+16;e.lat0=lat}
 if(d.boss){G.boss=e;showBoss(true,d.name);sfx('roar');musMode('boss');musStinger('boss')}
 if(type==='mole'){m.body.visible=false}
 if(G.mods&&G.mods.length)e.spdM=(e.spdM||1)*modV('spd');if(!d.boss&&!o.noElite&&ELITEOK.includes(type)&&Math.random()<eliteChance()+modA('elite'))makeElite(e);
 if((d.x2||d.ghost)&&!foe2Init(e,o)){scene.remove(m.root);foeFree(m.root);if(G.boss===e)G.boss=null;return null}
 G.enemies.push(e);
 if(!G.seen[type]&&d.desc&&!d.boss){G.seen[type]=1;introEnemy(type)}
 if(type==='wolf'&&Math.random()<.25)sfx('howl',2,x,z);
 return e}
function carSlot(e,out){const c=G.cars[Math.min(e.car,G.cars.length-1)];out.x=c.cx+c.nx*e.side*e.slotLat+c.fx*e.along;out.z=c.cz+c.nz*e.side*e.slotLat+c.fz*e.along;out.c=c;return out}
const _sl={x:0,z:0,c:null};
function setMat(e){const mk=e.flashT>0?1:e.frz>0?2:0;if(mk!==e._mk){e._mk=mk;for(const mm of e.m.meshes)mm.material=mk===1?MAT.flash:mk===2?MAT.ice:mm.userData.mat}}
function updEnemy(e,dt){
 const d=e.d,m=e.m;e.t+=dt;
 if(e.flashT>0)e.flashT-=dt;setMat(e);
 if(e.state==='dying'&&(m.sk||m.gl)&&!d.fly){e.dieT+=dt;const T=d.boss?2.4:1.05,f=e.dieT/T,k=m.cfg.kind;
  if(!d.boss){e.x+=e.vx*dt;e.z+=e.vz*dt;e.vx*=1-dt*3;e.vz*=1-dt*3;e.vy-=26*dt;e.y+=e.vy*dt;const g=heightAt(e.x,e.z);if(e.y<g){e.y=g;e.vy=0}}
  const fall=ez(Math.min(1,e.dieT/(d.boss?1.2:.45)));if(k==='quad')m.root.rotation.z=1.45*fall;else if(k==='spider')m.root.rotation.z=0;else if(k!=='gl'||!m.gl.acts.die)m.root.rotation.x=-1.42*fall;
  if(d.boss&&Math.random()<.5)dust(e.x+R(-2,2),e.y,e.z+R(-2,2),2,'#9aa0aa',3);
  const sink=sstep(.55,1,f);m.root.position.set(e.x,e.y-sink*(d.boss?2.5:.6),e.z);m.root.scale.setScalar(d.sc*(e.elite?1.3:1)*Math.max(.01,1-sink*.85));
  animEnemy(e,dt,0);if(f>=1)e.remove=true;return}
 if(e.state==='dying'){e.dieT+=dt;const f=e.dieT/(d.boss?2.2:d.stat?.9:.5);
  if(d.boss){m.root.position.y-=dt*1.2;m.root.rotation.z+=dt*.3;if(Math.random()<.5)dust(e.x+R(-2,2),e.y,e.z+R(-2,2),2,'#9aa0aa',3)}
  else if(d.stat){m.root.position.y-=dt*1.6;m.root.scale.setScalar(Math.max(.01,1-f*.6))}
  else if(e.type==='balloon'){e.vy-=14*dt;e.y+=e.vy*dt;m.root.rotation.z+=dt*2;m.root.scale.setScalar(Math.max(.01,1-f*f))}
  else{e.x+=e.vx*dt;e.z+=e.vz*dt;e.vy-=26*dt;e.y+=e.vy*dt;m.root.rotation.x+=dt*9;m.root.rotation.z+=dt*5;m.root.scale.setScalar(d.sc*Math.max(.01,1-f*f))}
  m.root.position.set(e.x,d.boss||d.stat?m.root.position.y:e.y,e.z);if(f>=1)e.remove=true;return}
 if(d.stat){m.root.position.set(e.x,e.y,e.z);if(e.state==='flee')e.remove=true;return}
 if(e.type==='balloon'){if(e.state==='flee'||e.t>19){e.y+=dt*4;m.root.position.set(e.x,e.y,e.z);if(e.y>heightAt(e.x,e.z)+30)e.remove=true;return}
  e.bs+=Math.min(G.v,5.6)*dt*.92;const f=e.t/19,lat=lerp(e.lat0,-e.lat0,f);const p=tpos(e.bs,{});e.x=p.x-p.tz*lat;e.z=p.z+p.tx*lat;
  e.y=lerp(e.y,heightAt(e.x,e.z)+8.5+Math.sin(e.t*1.3)*.4,damp(2,dt));m.root.position.set(e.x,e.y,e.z);m.body.rotation.z=Math.sin(e.t*1.1)*.06;return}
 if(e.state==='flee'){e.fleeT+=dt;const c=G.cars[0];let dx=e.x-c.cx,dz=e.z-c.cz;const l=Math.hypot(dx,dz)||1;e.x+=dx/l*8*dt;e.z+=dz/l*8*dt;e.face=Math.atan2(dx,dz);
  m.root.scale.setScalar(d.sc*Math.max(.01,1-Math.max(0,e.fleeT-1)*2));if(e.fleeT>1.5)e.remove=true}
 if(e.stun>0)e.stun-=dt;if(e.slowT>0){e.slowT-=dt;if(e.slowT<=0)e.slow=0}
 if(e.burnT>0){e.burnT-=dt;hurtEnemy(e,e.burn*dt,true,'burn');if(Math.random()<dt*14)PF.emit(e.x+R(-.3,.3),e.y+R(.4,1.4)*d.sc,e.z+R(-.3,.3),0,R(1.5,3),0,R(.25,.45),R(.12,.2),0,pick(['#ff8a3a','#ffcf4a']),{drag:1});if(Math.random()<dt*8)SFI.emit(e.x,e.y+R(.5,1.2)*d.sc,e.z,0,R(1.5,2.5),0,R(.35,.5),.6*d.sc,1.3*d.sc,'#ffa040',.6,{c2:'#ff3a10'})}
 if(e.dead)return;
 foe2Shield(e,dt);if(e.x2&&foe2Pre(e,dt))return;
 if(d.boss)bossUpdate(e,dt);if(e.m.aura)e.m.aura.rotation.y+=dt*1.5;
 if(e.accT>0){e.accT-=dt;if(e.accT<=0&&e.acc>=1){popNum(e.x,e.y+2*d.sc*(d.boss?2:1),e.z,Math.round(e.acc),'small');e.acc=0}}
 if(e.frz>0){e.frz-=dt;if(Math.random()<dt*6)PF.emit(e.x+R(-.4,.4),e.y+R(.3,1.4)*d.sc,e.z+R(-.4,.4),0,R(.2,.8),0,.5,.12,0,'#dff6ff',{drag:2});m.root.position.set(e.x,e.y,e.z);return}
 if(e.slowT>0&&Math.random()<dt*3)PF.emit(e.x,e.y+.3,e.z,R(-.5,.5),R(.3,1),R(-.5,.5),.5,.09,0,'#bfeaff',{drag:2});
 const spd=d.spd*(e.spdM||1)*(e.stun>0?0:1)*(1-e.slow);
 if(e.state==='air'){e.x+=e.kx*dt;e.z+=e.kz*dt;e.vy-=28*dt;e.y+=e.vy*dt;m.root.rotation.x+=dt*6*Math.sign(e.kx||1);const gh=d.fly?heightAt(e.x,e.z)+3:heightAt(e.x,e.z);
  if(e.y<=gh&&e.vy<0){e.y=gh;e.state='run';e.kx=e.kz=0;m.root.rotation.x=0;dust(e.x,e.y,e.z,3)}m.root.position.set(e.x,e.y,e.z);return}
 if(d.swim&&e.state!=='flee'){swimUpd(e,dt,spd);return}
 if(e.state!=='flee'){
  carSlot(e,_sl);let dx=_sl.x-e.x,dz=_sl.z-e.z;const dist=Math.hypot(dx,dz)||.001;
  if(e.state==='run'||e.state==='burrow'){
   const sp=spd+(dist<8?G.v:0);const st=Math.min(sp*dt,dist);const ox=e.x,oz=e.z;e.x+=dx/dist*st;e.z+=dz/dist*st;if(!d.fly&&e.state==='run'&&blockedAt(e.x,e.z)&&!blockedAt(ox,oz)){e.x=ox;e.z=oz}e.vx=(e.x-ox)/dt;e.vz=(e.z-oz)/dt;e.face=Math.atan2(dx,dz);
   if(e.state==='burrow'){if(Math.random()<dt*12)dust(e.x,heightAt(e.x,e.z),e.z,1,'#8a6a4a',1.2);if(dist<2.8){e.state='run';m.body.visible=true;m.mound.visible=false;dust(e.x,e.y,e.z,10,'#8a6a4a',3);sparks(e.x,e.y+.5,e.z,4,'#c9a070')}}
   if(dist<.6&&e.state==='run'){e.state='att';e.atkT=Math.min(e.atkT,.4);if(e.type==='bomber'){bomberBlow(e);return}}
   if(d.boss&&dist>6){e.throwT-=dt;if(e.throwT<=0){e.throwT=3.2;enemyThrow(e,'boulder')}}
   const back=(G.s-trainLen())-tposS(e);if(back>40)e.remove=true}
  else if(e.state==='att'){const ox=e.x,oz=e.z;e.x=lerp(e.x,_sl.x,damp(10,dt));e.z=lerp(e.z,_sl.z,damp(10,dt));if(!d.fly&&blockedAt(e.x,e.z)){e.x=ox;e.z=oz;if(dist>2)e.state='run'}e.vx=(e.x-ox)/dt;e.vz=(e.z-oz)/dt;
   const c=_sl.c;e.face=Math.atan2(c.cx-e.x,c.cz-e.z);
   if(e.stun<=0){e.atkT-=dt*(1-e.slow*.5);if(e.atkT<=0){e.atkT=d.rate*(e.rateM||1)*(d.boss?1:R(.85,1.15));enemyAttack(e,c)}}
   if(e.slamT>0){e.slamT-=dt;if(e.slamT<=0)bossSlam(e,e.slamCar)}}
 }
 if(!d.fly&&e.state!=='burrow')for(const o of G.enemies){if(o===e||o.dead||o.d.fly||o.d.stat||o.state==='burrow')continue;const dx=e.x-o.x,dz=e.z-o.z,dd=dx*dx+dz*dz,rr=(d.r+o.d.r)*.9;if(dd<rr*rr&&dd>1e-4){const l=Math.sqrt(dd),k=(rr-l)*.5;e.x+=dx/l*k;e.z+=dz/l*k}}
 const gh=heightAt(e.x,e.z);
 if(d.fly){const c=G.cars[Math.min(e.car,G.cars.length-1)];const ty=e.state==='att'?c.cy+2.2*TS:Math.max(gh,c.cy-1.5)+3.2;e.y=lerp(e.y,ty+Math.sin(G.clock*5+e.ph)*.3,damp(5,dt))}else e.y=gh;
 m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=lerp(m.root.rotation.y,m.root.rotation.y+angDiff(m.root.rotation.y,e.face),damp(12,dt));
 animEnemy(e,dt,spd);if(e.hurtT>0){e.hurtT-=dt;const k=Math.max(0,e.hurtT/.16);if(m.body&&!m.quad&&!d.fly&&!m.sk)m.body.rotation.x-=.45*k*(d.boss?.4:1);m.root.position.y+=k*k*.12}}
function tposS(e){const i=nearIdx(e.x,e.z,e._hi??-1);e._hi=i;return detS(e.x,e.z,i*TDS,_nd)}
/* s ao longo do caminho do trem (desvio incluso) para um ponto do mapa */
function detS(x,z,sm,dm){const d=W.dOn;if(!d)return sm;const dd=detDist(x,z,60);return _dk===d&&dd<dm?d.A+_dj/d.N*d.L:sm}
function animEnemy(e,dt,spd){const m=e.m,t=e.type,d=e.d;
 const moving=e.state==='run'||e.state==='att'||e.state==='flee';e.ph+=dt*(t==='brute'||t==='king'||t==='yeti'?7:d.boss?5:t==='wolf'?15:t==='salam'?11:t==='spider'?20:12)*(moving?1:.3)*(e.stun>0?0:1)*(1-e.slow*.6);
 if(e.swing>0)e.swing=Math.max(0,e.swing-dt*3);
 if(m.gl){glAnim(e,dt);if(m.mk.fuse&&Math.random()<dt*22){m.mk.fuse.getWorldPosition(_v);PF.emit(_v.x,_v.y+.3,_v.z,R(-1,1),R(1,3),R(-1,1),.25,.08,0,'#ffcf4a',{grav:6})}
  if(m.mk.orb){m.mk.orb.position.y+=Math.sin(G.clock*3)*.002;if(Math.random()<dt*6){m.mk.orb.getWorldPosition(_v);PF.emit(_v.x,_v.y,_v.z,R(-.3,.3),R(.4,1),R(-.3,.3),.6,.07,0,'#7dff9a',{drag:1})}}
  if(t==='mole'&&m.mound.visible){m.mound.rotation.y+=dt*3;m.mound.position.y=Math.sin(e.ph*2)*.05}return}
 if(m.sk){poseSk(e,dt);if(m.mk.fuse&&Math.random()<dt*22){m.mk.fuse.getWorldPosition(_v);PF.emit(_v.x,_v.y,_v.z,R(-1,1),R(1,3),R(-1,1),.25,.08,0,'#ffcf4a',{grav:6})}
  if(m.mk.orb&&Math.random()<dt*6){m.mk.orb.getWorldPosition(_v);PF.emit(_v.x,_v.y,_v.z,R(-.3,.3),R(.4,1),R(-.3,.3),.6,.07,0,'#7dff9a',{drag:1})}
  if(t==='mole'&&m.mound.visible){m.mound.rotation.y+=dt*3;m.mound.position.y=Math.sin(e.ph*2)*.05}return}
 if(foeAnim(e,dt)||foe2Anim(e,dt))return;
 if(t==='bat'){const f=Math.sin(G.clock*22+e.ph);m.wingL.rotation.z=f*.8;m.wingR.rotation.z=-f*.8;m.body.position.y=f*.08;return}
 if(t==='mole'){m.clawL.rotation.x=Math.sin(e.ph)*.6;m.clawR.rotation.x=-Math.sin(e.ph)*.6;m.body.position.y=Math.abs(Math.sin(e.ph))*.08;
  if(m.mound.visible){m.mound.rotation.y+=dt*3;m.mound.position.y=Math.sin(e.ph*2)*.05}return}
 if(m.quad){const s=Math.sin(e.ph),a=t==='salam'?.6:.8;m.legs[0].rotation.x=m.legs[3].rotation.x=s*a;m.legs[1].rotation.x=m.legs[2].rotation.x=-s*a;
  m.body.position.y=m.d.h+Math.abs(Math.cos(e.ph))*(t==='wolf'?.07:.03);m.tail.rotation.y=Math.sin(G.clock*(t==='salam'?5:9)+e.ph)*.45;
  m.head.rotation.x=e.swing>0?-.5*Math.sin(e.swing*Math.PI):0;m.body.rotation.y=t==='salam'?Math.sin(e.ph)*.12:0;return}
 const s=Math.sin(e.ph),amp=d.boss?.45:.75;
 m.legL.rotation.x=s*amp;m.legR.rotation.x=-s*amp;m.body.position.y=m.d.hip+Math.abs(Math.cos(e.ph))*(d.boss?.12:.07);
 m.armL.rotation.x=t==='shield'?-.5:-s*amp*.8;
 const sw=e.swing;
 if(d.boss){const up=e.wind>0?Math.min(1,e.wind):0;m.armL.rotation.x=-s*.3-up*2.6;m.armR.rotation.x=s*.3-up*2.6;if(sw>0){m.armL.rotation.x=m.armR.rotation.x=-2.6*(1-Math.min(1,(1-sw)*4))}}
 else m.armR.rotation.x=sw>0?(-2.4+(1-sw)*3.4):s*amp*.8;
 m.body.rotation.x=e.state==='att'?.15:.08;
 if(m.fuse){m.fuse.scale.setScalar(.8+Math.random()*.6);if(Math.random()<dt*20)PF.emit(e.x,e.y+1.5,e.z,R(-1,1),R(1,3),R(-1,1),.25,.08,0,'#ffcf4a',{grav:6})}}
function enemyAttack(e,c){const d=e.d;e.swing=1;e.atkN++;
 if(d.atk2){foe2Atk(e,c);return}
 if(e.type==='thrower'){enemyThrow(e,'rock');return}
 if(d.heal){shamanHeal(e);return}
 if(d.boss){e.wind=1;e.slamT=.65;e.slamCar=c;return}
 hurtTrain(d.dmg*dmgMul()*(e.elite?1.4:1),c);sparks(lerp(e.x,c.cx,.6),c.cy+.8,lerp(e.z,c.cz,.6),3,e.type==='salam'?'#ffb84a':'#fff1c0');if(e.type==='salam'&&Math.random()<.3)sfx('hiss',.5,e.x,e.z)}
function bossSlam(e,c){e.wind=0;e.swing=1;sfx('slam',0,e.x,e.z);const cx=e.x+(c.cx-e.x)*.5,cz=e.z+(c.cz-e.z)*.5;
 const rc={king:'#ffe08a',sgolem:'#ffc48a',yeti:'#dff6ff',golem:'#9ff3ff',witch:'#9cff6a'}[e.type]||'#ffffff';fxRing(cx,heightAt(cx,cz),cz,6,rc,.6);dust(cx,heightAt(cx,cz),cz,14,e.type==='yeti'?'#eef6ff':'#9aa0aa',5);hurtTrain(e.d.dmg*dmgMul(),c);
 if(e.atkN%4===0)for(let k=0;k<e.d.nsum;k++)spawnEnemy(e.d.summon,{side:e.side})}
function enemyThrow(e,kind){const c=G.cars[Math.min(e.car,G.cars.length-1)];const T=kind==='boulder'?1.2:.9;const ts=sBack(G.s,c.off)+G.v*T;const p=tpos(ts,{});
 const m=mesh(kind==='boulder'?EG.bould[e.d.throwK]:EG.rock);scene.add(m);const y0=e.y+(kind==='boulder'?4*e.d.sc:1.6);
 G.proj.push({kind,m,x0:e.x,y0,z0:e.z,x1:p.x+R(-.4,.4),y1:p.y+RAILY+TS,z1:p.z+R(-.4,.4),t:0,T,h:kind==='boulder'?5:2.5,dmg:(kind==='boulder'?20:e.d.dmg)*dmgMul(),hostile:1});sfx('throw',.1,e.x,e.z)}
function bomberBlow(e){const c=G.cars[Math.min(e.car,G.cars.length-1)];explosion(e.x,e.y,e.z,3,false);sfx('boom',0,e.x,e.z);hurtTrain(e.d.dmg*dmgMul(),c);
 for(const o of G.enemies)if(o!==e&&!o.dead&&!o.d.stat&&Math.hypot(o.x-e.x,o.z-e.z)<3)hurtEnemy(o,30);e.dead=true;e.remove=true}
function hurtEnemy(e,dmg,silent,src){if(e.dead||e.state==='burrow'||e.state==='dying')return;if(e.d.ghost&&!e.lit){if(!silent&&Math.random()<.2)popNum(e.x,e.y+2,e.z,'sem luz!','small');return}if(e.shd>0){dmg*=.35;if(!silent&&Math.random()<.15)sparks(e.x,e.y+1,e.z,2,'#7ff0ff')}
 const res=e.d.res;if(res&&src&&res[src]!==undefined){const r=res[src];if(r===0){if(!silent&&Math.random()<.25)popNum(e.x,e.y+2*e.d.sc,e.z,'imune','small');return}
  dmg*=r;if(src==='gat'&&Math.random()<.2){sparks(e.x,e.y+1,e.z,2,'#ffffff');sfx('clank',.12,e.x,e.z)}}
 if(TTYPES[src]||src==='flb')dmg*=(1+.05*PU('dmg'))*modV('tdmg');if(src==='tes'&&G.stormOn)dmg*=1.5;if(e.frz>0)dmg*=1.25;if(e.brit>G.clock)dmg*=1.4;e.hp-=dmg;
 if(!silent){e.flashT=.07;e.hurtT=.16;if(dmg>=20)popNum(e.x,e.y+(e.d.boss?5:e.type==='balloon'?2:2*e.d.sc),e.z,Math.round(dmg),dmg>=60?'big':'');else{e.acc+=dmg;if(e.accT<=0)e.accT=.35}}else{e.acc+=dmg;if(e.accT<=0)e.accT=.45}
 if(!e.hpb&&!e.d.boss){const b=new THREE.Group(),bg=new THREE.Mesh(HPB.bg,HPB.mb),fg=new THREE.Mesh(HPB.fg,HPB.mf);fg.position.x=-.5;fg.position.z=.001;bg.renderOrder=fg.renderOrder=10;b.add(bg,fg);b.fg=fg;scene.add(b);e.hpb=b}
 if(e.hpb)e.hpb.fg.scale.x=Math.max(.001,e.hp/e.max);
 if(e.hp<=0)killEnemy(e,src)}
function coinBurst(x,y,z,gold,nmax=6){if(G.sv){gemDrop(x,y,z,gold);return}const n=Math.min(nmax,Math.max(1,Math.round(gold/5)));
 for(let k=0;k<n;k++){const a=R(0,TAU);PC.emit(x,y,z,Math.cos(a)*R(1,3),R(6,9),Math.sin(a)*R(1,3),9,.32,.32,'#ffffff',{home:locoTop,val:gold/n,spin:R(6,12)})}}
function killEnemy(e,src){e.dead=true;e.state='dying';e.dieT=0;e.vy=8;const c=G.cars[0];const dx=e.x-c.cx,dz=e.z-c.cz,l=Math.hypot(dx,dz)||1;e.vx=dx/l*5;e.vz=dz/l*5;
 if(e.hpb){scene.remove(e.hpb);e.hpb=null}e.flashT=0;e.frz=0;setMat(e);foe2Kill(e);if(!e.d.stat)fxDeath(e.x,aimY(e),e.z,Math.min(2.5,(e.d.sc||1)*(e.d.boss?2.2:1)));
 if(e.type==='balloon'){e.vy=0;sfx('balloon',0,e.x,e.z);sparks(e.x,e.y,e.z,14,'#ffd23f');dropCrate(e.x,e.y-2.5,e.z);return}
 if(e.d.stat){sfx('crumble',0,e.x,e.z);for(let k=0;k<5;k++)dust(e.x+R(-1.5,1.5),e.y,e.z+R(-1.5,1.5),6,'#a9a39a',4);explosion(e.x,e.y,e.z,2.5,false);
  coinBurst(e.x,e.y+1,e.z,e.d.gold*goldMul());if(G.block===e){G.block=null;warn('Caminho livre!')}return}
 G.kills++;PROF.st.kills++;PROF.bk=PROF.bk||{};PROF.bk[e.type]=(PROF.bk[e.type]||0)+1;PROF._tkd=1;if(G.ob){G.ob.kill++;const ks=src==='burn'||src==='flb'?'fla':src;if(ks&&TTYPES[ks])G.ob.kt[ks]=(G.ob.kt[ks]||0)+1;if(e.elite)G.ob.elite++;if(e.sub){if(e.type==='raider')G.ob.raid++;else G.ob.sub++}}{const k2=src==='burn'||src==='flb'?'fla':src;if(k2&&TTYPES[k2])taskEv('kt',1,k2);if(e.elite)taskEv('elite');if(e.sub){taskEv('sub');xpGive(25)}if(src==='dyn')taskEv('dynk')}xpKill();taskEv('kill');if(src==='dyn')PROF.st.dynK++;sfx('pop',.03,e.x,e.z);dust(e.x,e.y,e.z,e.d.boss?30:6,e.type==='bat'?'#8a6ab8':'#c9b08a',e.d.boss?6:2.5);sparks(e.x,e.y+1,e.z,6,'#ffe08a');
 coinBurst(e.x,e.y+1,e.z,e.d.gold*goldMul()*(e.elite?4:1)*(e.gm||1),e.d.boss?20:e.elite?12:6);if(e.elite){PROF.st.elite++;explosion(e.x,e.y+1,e.z,2,false);popNum(e.x,e.y+3,e.z,'Elite!','big')}
 if(e.d.boss){G.bossKilled=1;G.boss=null;PROF.st.boss++;xpGive(50);taskEv('boss');pepGive(8+2*G.wi,'Chefe derrotado');showBoss(false);explosion(e.x,e.y+3,e.z,5,true);sfx('boom');if(G.sv){banner(e.d.name+' caiu!','Fase concluída!');setTimeout(svWin,2200)}else{banner(e.d.name+' caiu!','O caminho até a estação está livre');musMode('action')}}}
function collectCoin(v){taskEv('gold',v);G.gold+=v;G.goldTotal+=v;sfx('coin',.14,undefined,undefined,.8);bumpGold()}
function dropCrate(x,y,z){const m=new THREE.Group();m.add(mesh(EG.crate),mesh(EG.chute,MAT.vcd,false));scene.add(m);const p=tpos(G.s+G.v*2.2,{});const tx=lerp(x,p.x,.6),tz=lerp(z,p.z,.6);
 G.proj.push({kind:'crate',m,x0:x,y0:y,z0:z,x1:tx,y1:heightAt(tx,tz)+.4,z1:tz,t:0,T:2.2,h:0})}

/* ---------- dano no carrinho ---------- */
function hurtTrain(dmg,c){if(G.state!=='play')return;dmg=Math.round(dmg*difV('dmg')*(G.sv?SVB.ed*Math.pow(.93,G.sv.p.arm||0):1)*(c&&c.k>0&&G.wmod&&G.wmod[c.k-1]==='bli'?.75:1));G.hp-=dmg;G.dmgWave=(G.dmgWave||0)+dmg;c=c||G.cars[0];c.flash=.09;popNum(c.cx,c.cy+2.2,c.cz,'-'+dmg,'bad');sfx('hit',.06,c.cx,c.cz);G.hitT=.35;
 if(G.hp<=0){G.hp=0;trainDestroyed()}}

/* ---------- torres ---------- */
const _tw=new THREE.Vector3(),_mw=new THREE.Vector3(),_tg=new THREE.Vector3();
const targetable=e=>!(e.dead||e.state==='burrow'||e.state==='flee'||e.state==='dying'||(e.d.ghost&&!e.lit));
function findTarget(x,z,L,type,prio){let best=null,bs=1e9;
 for(const e of G.enemies){if(!targetable(e)||!ltSeen(e))continue;const fly=e.d.fly;if((type==='can'||type==='mor')&&fly)continue;
  const d=Math.hypot(e.x-x,e.z-z);if(d>L.range)continue;if(L.min&&d<L.min)continue;
  let sc=d-(e.state==='att'?7:0)-(e.type==='bomber'?5:0)-(e.d.boss?3:0)+(e.d.stat?3:0);
  if(prio==='strong')sc=d*.05-e.hp*.02;else if(prio==='air'&&fly)sc-=40;
  if(type==='mor'){let n=0;for(const o of G.enemies)if(o!==e&&targetable(o)&&!o.d.fly&&Math.abs(o.x-e.x)<L.splash&&Math.abs(o.z-e.z)<L.splash)n++;sc-=n*3}
  if(e.d.lowp)sc+=80;
  if(sc<bs){bs=sc;best=e}}return best}
function aimY(e){return e.y+(e.d.fly?(e.type==='balloon'?-.6:0):e.d.stat?1:.8*e.d.sc*(e.d.boss?3:1))}
function updTurrets(dt){let flame=0;const ovr=(G.ovrT>0?1.8:1)*(1+.04*PU('rate')),tfz=G.turFrz>0;if(tfz)G.turFrz-=dt;
 for(const sl of G.slots){const t=sl.tur;if(!t)continue;if(tfz){if(Math.random()<dt*5){sl.anchor.getWorldPosition(_tw);PF.emit(_tw.x+R(-.4,.4),_tw.y+R(.2,.9),_tw.z+R(-.4,.4),0,R(.2,.8),0,.6,.12,0,'#dff6ff',{drag:2})}continue}if(sl.jam){jamTick(sl,dt);if(sl.jam)continue}const T=TTYPES[t.type],L=(t.L||T.lv[t.lvl-1]),md=t.model;
  sl.anchor.getWorldPosition(_tw);
  t.retT-=dt;const tg=t.target;if(t.retT<=0||!tg||!targetable(tg)||Math.hypot(tg.x-_tw.x,tg.z-_tw.z)>L.range+1){t.retT=.2;t.target=G.state==='play'?findTarget(_tw.x,_tw.z,L,t.type,t.prio):null}
  const e=t.target;let aligned=false;
  if(e&&t.type!=='gel'){const want=Math.atan2(-(e.z-_tw.z),e.x-_tw.x);const df=angDiff(t.yawW,want);t.yawW+=df*damp(t.type==='can'||t.type==='mor'?7:t.type==='bal'?9:14,dt);aligned=Math.abs(df)<.25;_tg.set(e.x,aimY(e),e.z)}
  else t.yawW+=dt*(t.type==='tes'?.4:t.type==='gel'?1.6:0);
  md.head.rotation.y=t.yawW-sl.car.yaw;
  t.cd-=dt*ovr;t.rec=Math.max(0,t.rec-dt*6);md.head.position.x=-t.rec*.12*Math.cos(md.head.rotation.y);md.head.position.z=t.rec*.12*Math.sin(md.head.rotation.y);
  if(md.spin){t.spin=Math.max(0,t.spin-dt*3);md.spin.rotation.x+=dt*t.spin*30}
  if(md.orb){const p=.9+Math.sin(G.clock*6+_tw.x)*.12+(L.rate&&t.cd>1/L.rate-.15?.6:0);md.orb.scale.setScalar(p);if(t.type==='gel')md.orb.rotation.y+=dt*2}
  if(G.ovrT>0&&Math.random()<dt*5)PF.emit(_tw.x+R(-.3,.3),_tw.y+R(.3,.9),_tw.z+R(-.3,.3),0,R(1,2),0,.35,.1,0,'#ffd04a',{drag:1});
  if(L.heat){t.heat=clamp((t.heat||0)+(e&&aligned&&G.state==='play'?dt/3:-dt/1.5),0,1);if(t.heat>.8&&Math.random()<dt*4){md.muz.getWorldPosition(_mw);PL.emit(_mw.x,_mw.y+.1,_mw.z,0,R(.5,1),0,.5,.12,.3,'#bdb6ac')}}
  if(L.sp==='cri'){t.shT=(t.shT||0)-dt}
  if(!e||G.state!=='play')continue;
  md.muz.getWorldPosition(_mw);
  if(t.type==='gat'&&aligned&&t.cd<=0){t.cd=1/(L.rate*(L.heat?1+L.heat*t.heat:1));t.spin=1+(t.heat||0);t.rec=.4;_v2.copy(_tg).add(_v.set(R(-.25,.25),R(-.2,.2),R(-.25,.25)));tracer(_mw,_v2,{w:L.air?.19:.15,c:L.air?'#e6f6ff':'#fff4c0',g:L.air?'#4aa8ff':'#ff9a2a',len:.55});
   fxShot('gat',_mw,_v2,{air:L.air});hurtEnemy(e,L.dmg*(L.air&&e.d.fly?L.air:1),false,'gat');if(L.flak&&e.d.fly)flakBurst(e,L);fxHit(_v2.x,_v2.y,_v2.z,'gat');sfx('gun',.045,_tw.x,_tw.z)}
  if(t.type==='can'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.rec=1;const T2=.32+Math.hypot(e.x-_mw.x,e.z-_mw.z)/40;const px=e.x+e.vx*T2,pz=e.z+e.vz*T2;
   const m=mesh(EG.shell);scene.add(m);m.scale.setScalar(L.knock?2.6:1.9);G.proj.push({kind:'shell',m,x0:_mw.x,y0:_mw.y,z0:_mw.z,x1:px,y1:heightAt(px,pz),z1:pz,t:0,T:T2,h:1.2+T2*2,dmg:L.dmg,splash:L.splash,src:'can',knock:L.knock,frag:L.frag,fdmg:L.fdmg});
   _tq1.set(px,heightAt(px,pz)+1,pz);fxShot('can',_mw,_tq1,{big:L.knock});sfx('cannon',.08,_tw.x,_tw.z)}
  if(t.type==='mor'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.rec=1;const dd=Math.hypot(e.x-_mw.x,e.z-_mw.z),T2=1.05+dd/34;const px=e.x+e.vx*T2*.8,pz=e.z+e.vz*T2*.8;
   for(let k=0;k<(L.salvo||1);k++){const a=R(0,TAU),r=k?R(2,3.4):0,qx=px+Math.cos(a)*r,qz=pz+Math.sin(a)*r;const m=mesh(EG.mshell);m.scale.setScalar(1.9);scene.add(m);G.proj.push({kind:'mshell',m,x0:_mw.x,y0:_mw.y,z0:_mw.z,x1:qx,y1:heightAt(qx,qz),z1:qz,t:0,T:T2+k*.06,wait:k*.2,h:5+dd*.22,dmg:L.dmg,splash:L.splash,src:'mor',pool:L.pool})}
   _tq1.set(_mw.x+(px-_mw.x)*.15,_mw.y+6,_mw.z+(pz-_mw.z)*.15);fxShot('mor',_mw,_tq1);sfx('mortar',.1,_tw.x,_tw.z)}
  if(t.type==='bal'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.rec=.8;const dd=Math.hypot(e.x-_mw.x,e.z-_mw.z),T2=dd/48;_v2.set(e.x+e.vx*T2,_tg.y,e.z+e.vz*T2).sub(_mw).normalize();
   const nb=L.multi||1;for(let k=0;k<nb;k++){const an=(k-(nb-1)/2)*.2,ca=Math.cos(an),sa=Math.sin(an),dx=_v2.x*ca-_v2.z*sa,dz=_v2.z*ca+_v2.x*sa;_v.set(dx,_v2.y,dz);
   const m=mesh(EG.bolt,MAT.vc,false);scene.add(m);m.position.copy(_mw);m.quaternion.setFromUnitVectors(V3(1,0,0),_v);m.scale.setScalar(L.bigM?3:2.1);
   G.proj.push({kind:'bolt',m,x:_mw.x,y:_mw.y,z:_mw.z,dx,dy:_v2.y,dz,sp:L.bigM?40:48,dist:0,max:L.range+5,hit:[],pierce:L.pierce,dmg:L.dmg,t:0,T:9,stun:L.stun,bigM:L.bigM})}_tq1.copy(_mw).add(_v2);fxShot('bal',_mw,_tq1);sfx('twang',.08,_tw.x,_tw.z)}
  if(t.type==='tes'&&t.cd<=0&&(!L.stun||aligned)){t.cd=1/L.rate;const hit=[e];let last=e;for(let k=1;k<L.chain;k++){let nb=null,nd=L.hop||5.5;for(const o of G.enemies){if(!targetable(o)||hit.includes(o)||o.d.lowp)continue;const d=Math.hypot(o.x-last.x,o.z-last.z);if(d<nd){nd=d;nb=o}}if(!nb)break;hit.push(nb);last=nb}
   let a=_mw.clone();hit.forEach((h,k)=>{const b=V3(h.x,aimY(h)+.1,h.z);bolt(a,b);fxShot('tes',a,b);if(L.stun){bolt(_mw,b,'#e0b8ff');bolt(_mw,b,'#b080ff');sparks(b.x,b.y,b.z,10,'#e0c0ff')}hurtEnemy(h,L.dmg*Math.pow(L.chain>6?.93:.85,k)*(L.bossM&&(h.d.boss||h.sub)?L.bossM:1),false,'tes');if(!h.d.stat)h.stun=Math.max(h.stun,L.stun?(h.d.boss?L.stun*.3:L.stun):.25);sparks(b.x,b.y,b.z,4,'#9ff8ff');a=b});sfx('zap',.06,_tw.x,_tw.z)}
  if(t.type==='gel'&&t.cd<=0){t.cd=1/L.rate;let any=0;
   for(const o of G.enemies){if(!targetable(o)||o.d.stat||o.d.lowp)continue;const d=Math.hypot(o.x-_tw.x,o.z-_tw.z);if(d>L.range)continue;any=1;o.slow=Math.max(o.slow,o.d.boss?L.slow*.5:L.slow);o.slowT=.8;if(L.brit)o.brit=G.clock+1.2;hurtEnemy(o,L.dmg/L.rate,true,'gel')}
   if(L.pulse&&any){t.pul=(t.pul||0)+1/L.rate;if(t.pul>=L.pulse){t.pul=0;for(const o of G.enemies){if(!targetable(o)||o.d.stat||o.d.lowp)continue;if(Math.hypot(o.x-_tw.x,o.z-_tw.z)<=L.range){o.frz=o.d.boss?L.frz*.35:L.frz;o.atkT=Math.max(o.atkT,.5)}}fxRing(_tw.x,_tw.y-1.6,_tw.z,L.range,'#ffffff',.9);for(let k=0;k<26;k++){const a=R(0,TAU),r=R(1,L.range);PF.emit(_tw.x+Math.cos(a)*r,_tw.y-.5+R(0,2),_tw.z+Math.sin(a)*r,0,R(1,3),0,R(.5,.9),R(.1,.2),0,'#ffffff',{drag:1,grav:1})}sfx('freeze',0,_tw.x,_tw.z)}}
   if(L.shard&&t.shT<=0&&e){t.shT=1;_v2.set(e.x,aimY(e),e.z);tracer(_mw,_v2,{w:.2,c:'#ffffff',g:'#7fd8ff',len:.7,T:.14});fxShot('gel',_mw,_v2);sparks(_v2.x,_v2.y,_v2.z,6,'#dff6ff');hurtEnemy(e,L.shard,false,'gel')}
   if(any){fxRing(_tw.x,_tw.y-1.6,_tw.z,L.range,'#cfefff',.55);for(let k=0;k<10;k++){const a=R(0,TAU),r=R(1,L.range);PF.emit(_tw.x+Math.cos(a)*r,_tw.y-1+R(0,1.5),_tw.z+Math.sin(a)*r,0,R(-.5,.5),0,R(.4,.8),R(.08,.14),0,pick(['#ffffff','#dff6ff','#bfeaff']),{drag:1,grav:1})}sfx('frost',.45,_tw.x,_tw.z)}}
  if(t.type==='fla'&&aligned){flame++;const dx=Math.cos(t.yawW),dz=-Math.sin(t.yawW);
   for(const o of G.enemies){if(!targetable(o)||o.d.lowp)continue;const ex=o.x-_tw.x,ez=o.z-_tw.z,d=Math.hypot(ex,ez);if(d>L.range||d<.1)continue;if((ex*dx+ez*dz)/d<(L.cone||.86))continue;const blu=L.sp==='blue';hurtEnemy(o,L.dmg*dt*ovr,true,blu?'flb':'fla');if((!o.d.fireImm||blu)&&!o.d.stat){o.burn=L.burn;o.burnT=2}}
   if(L.pool){t.poolT=(t.poolT||0)-dt;if(t.poolT<=0){t.poolT=.3;const q=R(3,L.range),a=R(-.2,.2),px=_tw.x+(dx*Math.cos(a)-dz*Math.sin(a))*q,pz=_tw.z+(dz*Math.cos(a)+dx*Math.sin(a))*q;firePool(px,pz,1.8,2.8,40)}}
   for(let k=0;k<3;k++){const sp=R(9,13)*L.range/8,a=R(-.22,.22);const vx=(dx*Math.cos(a)-dz*Math.sin(a))*sp,vz=(dz*Math.cos(a)+dx*Math.sin(a))*sp;
    PF.emit(_mw.x,_mw.y,_mw.z,vx+sl.car.fx*G.v,R(-.5,1.5),vz+sl.car.fz*G.v,R(.45,.62),R(.15,.25),R(.5,.8),L.sp==='blue'?pick(['#3a8fff','#6ab8ff','#bfe6ff','#ffffff']):pick(['#ff6a2a','#ffa53a','#ffd04a','#ff8a3a']),{drag:2.4,grav:-2})}
   {const blu=L.sp==='blue',sp=R(10,14)*L.range/8;PF.emit(_mw.x,_mw.y,_mw.z,dx*sp+sl.car.fx*G.v,R(0,.6),dz*sp+sl.car.fz*G.v,R(.18,.26),R(.12,.18),R(.3,.45),blu?'#eaf6ff':'#fff3c0',{drag:2.8,grav:-1});
    if(Math.random()<dt*14){const q=R(.75,1)*L.range;PL.emit(_tw.x+dx*q,_mw.y+R(.2,.8),_tw.z+dz*q,R(-.5,.5),R(.8,1.6),R(-.5,.5),R(.6,1),R(.25,.4),R(.7,1),blu?'#5a6478':'#4a4440',{drag:2,grav:-1.4})}
    if(Math.random()<dt*20){const q=R(.3,1)*L.range;PF.emit(_tw.x+dx*q,_mw.y,_tw.z+dz*q,R(-1.5,1.5),R(2,4),R(-1.5,1.5),R(.4,.8),R(.05,.08),0,blu?'#bfe6ff':'#ffd04a',{grav:6,drag:1})}}
   if(Math.random()<dt*36){const sp=R(8,11)*L.range/8,a=R(-.18,.18);fxFlame(_mw,(dx*Math.cos(a)-dz*Math.sin(a))*sp+sl.car.fx*G.v,R(.3,1.5),(dz*Math.cos(a)+dx*Math.sin(a))*sp+sl.car.fz*G.v,L.sp==='blue')}}
 }
 if(AU.flameG)AU.flameG.gain.value=lerp(AU.flameG.gain.value,flame?Math.min(.35,.18+flame*.06):0,.2)}
function bolt(a,b,c){const n=10,col=c||'#aaf6ff',L=a.distanceTo(b),jit=Math.min(.7,.18+L*.04);let p=a.clone();
 for(let i=1;i<=n;i++){const q=a.clone().lerp(b,i/n);if(i<n)q.add(_v.set(R(-jit,jit),R(-jit,jit),R(-jit,jit)));glowBeam(p,q,.13,.16,'#ffffff',col);BM.add(p,q,.2,.12,col);
  if(i>1&&i<n-1&&Math.random()<.28){let r=q.clone();for(let k=0;k<2;k++){const s=r.clone().add(_v.set(R(-1,1),R(-.8,.6),R(-1,1)).multiplyScalar(.8));glowBeam(r,s,.07,.12,'#e8fdff',col);r=s}}p=q}
 if(SFI){SFI.emit(b.x,b.y,b.z,0,0,0,.14,.4,1.1,'#bff8ff',.9);SFI.emit(a.x,a.y,a.z,0,0,0,.1,.3,.7,'#dffbff',.7)}}

/* ---------- projéteis ---------- */
function updProj(dt){for(let i=G.proj.length-1;i>=0;i--){const p=G.proj[i];
 if(p.wait>0){p.wait-=dt;p.m.visible=false;continue}p.m.visible=true;p.t+=dt;
 if(p.kind==='bolt'){const st=p.sp*dt;_tq1.set(p.x,p.y,p.z);p.x+=p.dx*st;p.y+=p.dy*st;p.z+=p.dz*st;p.dist+=st;p.m.position.set(p.x,p.y,p.z);_tq2.set(p.x-p.dx*1.6,p.y-p.dy*1.6,p.z-p.dz*1.6);glowBeam(_tq2,_tq1,p.bigM?.14:.1,.14,'#fbf6ea',p.stun?'#c8a8ff':'#ffe6a8');
  for(const e of G.enemies){if(!targetable(e)||p.hit.includes(e))continue;if(Math.hypot(e.x-p.x,e.z-p.z)<.75+e.d.r*.8&&Math.abs(aimY(e)-p.y)<2.2+(e.d.boss?2:0)){p.hit.push(e);hurtEnemy(e,p.dmg*Math.pow(.88,p.hit.length-1)*(p.bigM&&(e.d.boss||e.sub||e.d.sc>=1.3)?p.bigM:1),false,'bal');if(p.stun&&p.hit.length===1&&!e.d.stat){e.stun=Math.max(e.stun,e.d.boss?p.stun*.3:p.stun);sparks(p.x,p.y,p.z,10,'#e0e6ee')}fxHit(p.x,p.y,p.z,'bal');if(p.hit.length>=p.pierce)break}}
  const gy=heightAt(p.x,p.z);if(p.dist>p.max||p.hit.length>=p.pierce||p.y<gy){if(p.y<gy+.3)dust(p.x,gy,p.z,3);scene.remove(p.m);G.proj.splice(i,1)}continue}
 const f=Math.min(1,p.t/p.T);
 const x=lerp(p.x0,p.x1,f),z=lerp(p.z0,p.z1,f),y=lerp(p.y0,p.y1,f)+4*p.h*f*(1-f);p.m.position.set(x,y,z);
 if(p.kind==='crate'){p.m.rotation.z=Math.sin(p.t*3)*.15}else if(p.kind!=='bomb'&&p.kind!=='mshell'){p.m.rotation.x+=dt*8;p.m.rotation.z+=dt*5}
 if(p.kind==='dyn'&&Math.random()<.6)PF.emit(x,y,z,R(-.5,.5),R(0,1),R(-.5,.5),.25,.12,0,pick(['#ffcf4a','#ff8a3a']),{grav:4});
 if(p.kind==='shell'||p.kind==='mshell'){SFI.emit(x,y,z,0,0,0,.07,1.1,.5,p.kind==='mshell'?'#ff7a3a':'#ffc060');PL.emit(x,y,z,R(-.2,.2),R(0,.3),R(-.2,.2),.6,.3,p.kind==='mshell'?1:.8,pick(['#d6d0c6','#bdb6ac']),{drag:2,grav:-.6});if(Math.random()<.8)PF.emit(x,y,z,R(-.5,.5),R(-.2,.6),R(-.5,.5),R(.12,.22),R(.08,.13),0,pick(['#ffd04a','#ff8a3a','#fff1a0']),{drag:3});
  if(p.kind==='mshell'){const f2=Math.min(1,f+.02),nx=lerp(p.x0,p.x1,f2),nz=lerp(p.z0,p.z1,f2),ny=lerp(p.y0,p.y1,f2)+4*p.h*f2*(1-f2);p.m.lookAt(nx,ny,nz);
   if(!p.mk){const mk=new THREE.Mesh(MKR.g,MKR.m);mk.position.set(p.x1,p.y1+.06,p.z1);mk.scale.setScalar(p.splash||2);scene.add(mk);p.mk=mk}p.mk.material.opacity=.35+.35*Math.abs(Math.sin(G.clock*10));p.mk.scale.setScalar((p.splash||2)*(1.15-.35*f))}}
 if(p.kind==='shell'&&p.t<.02)SFI.emit(x,y,z,0,0,0,.1,.5,1,'#ffd890',.8);
 if(f>=1){scene.remove(p.m);if(p.mk){scene.remove(p.mk);p.mk=null}G.proj.splice(i,1);land(p)}}}
const MKR={g:(()=>{const g=new THREE.RingGeometry(.78,1,36);g.rotateX(-Math.PI/2);return g})(),m:new THREE.MeshBasicMaterial({color:'#ff4a2a',transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide})};
function splashDmg(x,z,r,dmg,src,knock){for(const e of G.enemies){if(!targetable(e)||e.d.fly)continue;const d=Math.hypot(e.x-x,e.z-z);if(d>r+e.d.r)continue;
 hurtEnemy(e,dmg*(1-.45*Math.min(1,d/r)),false,src);if(knock&&!e.dead&&!e.d.boss&&!e.d.stat){const l=d||1;e.state='air';e.kx=(e.x-x)/l*7;e.kz=(e.z-z)/l*7;e.vy=9;e.y+=.1}}}
function land(p){const x=p.x1,z=p.z1,y=p.y1;if(p.kind==='fx')return;
 if(p.kind==='shell'){explosion(x,y,z,p.splash,!!p.knock);if(!p.bomblet)sfx('boom',.07,x,z);splashDmg(x,z,p.splash,p.dmg,p.src,p.knock);if(p.frag)fragBurst(x,z,p.frag,p.fdmg)}
 else if(p.kind==='mshell'){explosion(x,y,z,p.splash,true);fxRing(x,y,z,p.splash*1.2,'#ffe2a0',.45);sfx('boom',.07,x,z);splashDmg(x,z,p.splash,p.dmg,p.src);if(p.pool)firePool(x,z,p.splash*.85,4,35)}
 else if(p.kind==='dyn'){explosion(x,y,z,4.5,true);sfx('boom',0,x,z);splashDmg(x,z,4.8,dynDmg(),'dyn',true)}
 else if(p.kind==='bomb'){explosion(x,y,z,4,true);sfx('boom',.05,x,z);splashDmg(x,z,4.2,p.dmg,'air',true)}
 else if(p.kind==='crate'){const g=Math.round(40*goldMul()),h=Math.min(hpMax()-G.hp,Math.round(hpMax()*.08));sfx('chest',0,x,z);sparks(x,y+.5,z,14,'#ffe08a');coinBurst(x,y+.6,z,g,8);
  if(h>0&&G.state==='play'){G.hp+=h;popNum(x,y+2,z,'+'+h+' vida','heal')}popNum(x,y+1.4,z,'+'+g,'big')}
 else{let best=null,bdist=p.kind==='boulder'?3.2:2.4;for(const c of G.cars){const d=Math.hypot(c.cx-x,c.cz-z);if(d<bdist){bdist=d;best=c}}
  if(best){hurtTrain(p.dmg,best);sparks(x,y,z,6,'#fff1c0')}dust(x,y-.5,z,p.kind==='boulder'?10:4,'#9a948a',p.kind==='boulder'?4:2);if(p.kind==='boulder'){fxRing(x,y-.8,z,3,'#ffffff',.4);sfx('slam',.2,x,z)}}}
function throwDyn(px,pz){if(G.state!=='play'||G.dyn<1){if(G.state==='play')sfx('deny',.2);return}
 const L=locoTop();let dx=px-L.x,dz=pz-L.z,d=Math.hypot(dx,dz);if(d>DYN_RANGE){px=L.x+dx/d*DYN_RANGE;pz=L.z+dz/d*DYN_RANGE;d=DYN_RANGE}
 G.dyn--;if(G.ob)G.ob.dyn++;tutEv('dyn');const T=.5+d/42,m=mesh(EG.dyn);scene.add(m);G.proj.push({kind:'dyn',m,x0:L.x,y0:L.y,z0:L.z,x1:px,y1:heightAt(px,pz)+.1,z1:pz,t:0,T,h:2.5+d*.12});sfx('throw')}
function autoDyn(){if(G.state!=='play')return;let best=null,bd=1e9;const L=locoTop();for(const e of G.enemies){if(!targetable(e)||e.type==='balloon')continue;const d=Math.hypot(e.x-L.x,e.z-L.z)-(e.state==='att'?6:0)-(e.d.stat&&G.v<.5?8:0);if(d<bd&&d<DYN_RANGE){bd=d;best=e}}
 if(best)throwDyn(best.x+best.vx*.5,best.z+best.vz*.5);else sfx('deny',.2)}

/* ---------- ferramentas ---------- */
function useTool(k){if(G.state!=='play'||G.paused)return;if(k==='dyn'){autoDyn();return}
 const lv=G.tl[k];if(!lv||G.tcd[k]>0){sfx('deny',.2);return}
 const T=TOOLS[k],i=lv-1;G.tcd[k]=G.tcdMax[k]=T.cd[i]*(1-.08*PU('tool'));
 if(k==='rep'){const h=Math.min(hpMax()-G.hp,Math.round(hpMax()*T.heal[i]));G.hp+=h;for(const c of G.cars){sparks(c.cx,c.cy+1.2,c.cz,12,'#bff0a8');for(let n=0;n<6;n++)PF.emit(c.cx+R(-1.4,1.4),c.cy+R(.5,1.5),c.cz+R(-1.4,1.4),0,R(1.5,3),0,R(.5,.8),.18,0,'#8ee26f',{drag:1})}
  popNum(G.cars[0].cx,G.cars[0].cy+3,G.cars[0].cz,'+'+h,'heal');sfx('heal');for(const cc of G.cars)fxHeal(cc.cx,cc.cy+2,cc.cz)}
 if(k==='ovr'){G.ovrT=T.dur[i];warn('Sobrecarga!');sfx('overdrive')}
 if(k==='frz'){const c=trainCenter(),R0=16;fxRing(c.x,c.y,c.z,R0,'#dff6ff',.8);fxRing(c.x,c.y,c.z,R0*.6,'#bfeaff',.6);fxBall(c.x,c.y+1,c.z,4,'#dff6ff',.35);
  for(let n=0;n<40;n++){const a=R(0,TAU),r=R(2,R0);PF.emit(c.x+Math.cos(a)*r,c.y+R(.2,2),c.z+Math.sin(a)*r,0,R(.5,2),0,R(.6,1.2),R(.1,.2),0,pick(['#ffffff','#dff6ff','#9fdcff']),{drag:1.5})}
  for(const e of G.enemies){if(!targetable(e)||e.d.stat||e.d.lowp)continue;if(Math.hypot(e.x-c.x,e.z-c.z)<R0+e.d.r){e.frz=e.d.boss?T.dur[i]*.4:T.dur[i];e.atkT=Math.max(e.atkT,.5)}}sfx('freeze')}
 if(k==='air'){const c=trainCenter(),n=T.n[i];const ts=G.enemies.filter(e=>targetable(e)&&!e.d.fly&&Math.hypot(e.x-c.x,e.z-c.z)<30).sort((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)-Math.hypot(b.x-c.x,b.z-c.z));
  for(let j=0;j<n;j++){let x,z;if(ts.length){const e=ts[j%ts.length];x=e.x+e.vx*.8+R(-1.2,1.2);z=e.z+e.vz*.8+R(-1.2,1.2)}else{const p=tpos(G.s+R(-10,25),{}),l=R(-14,14);x=p.x-p.tz*l;z=p.z+p.tx*l}
   const y=heightAt(x,z),m=mesh(EG.bomb,MAT.vc,false);scene.add(m);m.visible=false;G.proj.push({kind:'bomb',m,wait:.7+j*.13,x0:x,y0:y+24,z0:z,x1:x,y1:y,z1:z,t:0,T:.6,h:0,dmg:T.dmg[i]})}
  warn('Bombardeio a caminho!');sfx('airstrike')}
 if(k==='flr')flrFire(T,i)}

/* ---------- bifurcação: o jogador escolhe o caminho ao chegar perto ---------- */
const FORK_AT=58,FORK_END=12;
function forkUpd(){const F=G.fork;if(!F||G.state!=='play')return;const d=F.d;
 if(F.st===0&&G.s>d.A-FORK_AT){F.st=1;F.s0=G.s;forkShow(true);sfx('bell');tutEv('fork')}
 else if(F.st===1){forkBar(clamp((d.A-FORK_END-G.s)/(d.A-FORK_END-F.s0),0,1));if(G.s>d.A-FORK_END)forkPick(false)}}
function forkPick(risk){const F=G.fork;if(!F||F.st!==1)return;F.st=2;forkShow(false);tutEv('forkpick');
 if(risk){const d=F.d;G.risk=true;W.dOn=d;G.events.push({kind:'chest',s:d.A+d.L*.45},{kind:'chest',s:d.A+d.L*.8},{kind:'ambush',s:d.A+d.L*R(.25,.35)},{kind:'ambush',s:d.A+d.L*R(.6,.7)});G.events.sort((p,q)=>p.s-q.s);sfx('warn');banner('Desvio: '+(d.th?d.th.n:'trilha velha'),'Caminho longo e perigoso · baús escondidos')}
 else{sfx('click');warn('Seguindo pelo trilho principal')}}
/* ---------- eventos no trilho ---------- */
const ROCKNAME={prairie:'Deslizamento',canyon:'Desabamento',mine:'Desabamento',snow:'Avalanche',lava:'Rochas vulcânicas',swamp:'Árvores caídas'};
function genEvents(){const a=W.st[G.ns-1],b=W.st[G.ns],L=b-a,boss=G.ns===NWAVES,ev=[];
 const dt0=W.det[G.ns];const nC=Math.random()<.45?3:2;for(let k=0;k<nC;k++){let s=a+L*R(.12,.82);if(dt0&&s>dt0.A-10&&s<dt0.B+10)s=s<(dt0.A+dt0.B)/2?dt0.A-25:dt0.B+25;ev.push({kind:'chest',s})}
 if(!boss&&G.ns>=2)ev.push({kind:Math.random()<.6?'rocks':'ambush',s:a+L*R(.35,.68)});
 if(Math.random()<.55)ev.push({kind:'balloon',s:a+L*R(.2,.7)});
 specialEvents(ev,a,b,L,boss);
 for(const e of ev){const f=inFeat(e.s,'gorge',30)||inFeat(e.s,'tunnel',30)||inFeat(e.s,'viaduct',40);if(f)e.s=e.kind==='rocks'?f.s0-50:f.s1+40}
 /* nada do trilho principal pode cair no trecho do desvio (o trem pode não passar por ali) */
 if(dt0)for(const e of ev)if(e.kind!=='chest'&&e.s>dt0.A-85&&e.s<dt0.B+15)e.s=dt0.B+28<b-25?dt0.B+28+R(0,10):Math.max(a+30,dt0.A-95);
 ev.sort((p,q)=>p.s-q.s);G.events=ev}
function updEvents(dt){
 for(const ev of G.events){if(ev.done)continue;
  if(ev.kind==='chest'){if(!ev.m&&G.s>ev.s-80){const sd=-stationSide(ev.s),p=tpos(ev.s,{}),l=sd*3.3,x=p.x-p.tz*l,z=p.z+p.tx*l;const g=new THREE.Group();g.position.set(x,Math.max(p.y,heightAt(x,z)),z);g.rotation.y=Math.atan2(-p.tz,p.tx)+(sd>0?Math.PI:0);
    const lid=mesh(EG.chestLid);lid.position.set(0,.55,-.32);g.add(mesh(EG.chest),lid,mesh(EG.chestGold,MAT.glow,false));scene.add(g);ev.m=g;ev.lid=lid}
   if(ev.m){const P0=ev.m.position;if(!ev.open){if(Math.random()<dt*3)PF.emit(P0.x+R(-.5,.5),P0.y+R(.6,1.2),P0.z+R(-.5,.5),0,R(.5,1.2),0,.6,.1,0,'#ffe86a',{drag:1});
     if(G.s-1.5>=ev.s&&G.state==='play'){ev.open=.001;const gold=Math.round((20+8*G.ns)*goldMul());coinBurst(P0.x,P0.y+.8,P0.z,gold,8);popNum(P0.x,P0.y+2,P0.z,'+'+gold,'big');sfx('chest',0,P0.x,P0.z);sparks(P0.x,P0.y+.8,P0.z,12,'#ffe08a')}}
    else{ev.open+=dt;ev.lid.rotation.x=-Math.min(1.9,ev.open*6);if(ev.open>1.5){const k=Math.max(.01,1-(ev.open-1.5)*2);ev.m.scale.setScalar(k);if(k<=.01){scene.remove(ev.m);ev.done=1}}}}}
  else if(ev.kind==='rocks'){if(G.s>ev.s-75){ev.done=1;const e=spawnEnemy('rocks',{s:ev.s,lat:0});if(e){G.block=e;warn(ROCKNAME[bmain(bioAt(ev.s))]+' no trilho!');sfx('warn')}}}
  else if(ev.kind==='balloon'){if(G.s>=ev.s){ev.done=1;spawnEnemy('balloon',{side:Math.random()<.5?-1:1});warn('Balão de suprimentos! Derrube-o')}}
  else if(ev.kind==='storm'||ev.kind==='raider')evTick2(ev,dt);
  else if(ev.kind==='ambush'){if(G.s>=ev.s){ev.done=1;banner('Emboscada!','Eles vêm de todos os lados');sfx('warn');sfx('roar');const A=AMBUSH[G.wi];
    const lean=e=>{if(e)e.gm=.5};for(let k=0;k<6+G.ns;k++)lean(spawnEnemy(A[k%3],{side:k%2?1:-1,ds:R(-6,10)}));for(let k=0;k<4;k++)lean(spawnEnemy(A[0],{side:k%2?1:-1,behind:true}))}}}}
function clearEvents(){G.stormOn=false;for(const ev of G.events)if(ev.m)scene.remove(ev.m);G.events=[];G.block=null;G.featSt={}}

/* ---------- ondas ---------- */
function updWaves(dt){if(G.sv){svTick(dt);return}const wv=WAVESETS[G.wi][G.ns];if(!wv)return;const a=W.st[G.ns-1],b=W.st[G.ns];const f=(G.s-a)/(b-a);if(G.s>b-28)return;
 if(!G.evFired.sub){G.evFired.sub=1;G.subAt=ctForce('sub')?R(.3,.5):(G.ns===1&&G.wi>0||G.ns===3)&&Math.random()<.3?R(.4,.65):0}if(G.subAt&&f>=G.subAt){const fz=ctForce('sub');G.subAt=0;spawnSub(Math.random()*2|0);if(fz&&!G.sub&&f<.85)G.subAt=f+.05}
 wv.ev.forEach((ev,k)=>{if(!G.evFired[k]&&f>=ev[0]){G.evFired[k]=1;const side=Math.random()<.5?-1:1;
  if(ev[1]==='ELITE'){const e=spawnEnemy(ev[2],{side,noElite:1});if(e){makeElite(e);warn('Elite: '+ETYPES[ev[2]].name+'!')}return}
  if(ev[1]==='SUB'){spawnSub(ev[2]);return}
  if(ev[1]==='BOSS'){const bt=W.world.boss;banner('Algo enorme se aproxima…',ETYPES[bt].name);spawnEnemy(bt,{side:stationSide(G.s)});if(G.ct)setTimeout(()=>storyRun(G.wi,G.ct&&G.ct.k,'boss'),1400);return}
  if(ev[1]==='brute'||ev[1]==='bomber'||ev[1]==='shield')warn(ETYPES[ev[1]].name+(ev[2]>1?'s':'')+' à vista!');
  for(let i=0;i<ev[2];i++)spawnEnemy(ev[1],{side,ds:R(-4,4)})}});
 G.spawnT-=dt;if(G.spawnT<=0){const r0=wv.r0??RATE0[G.ns][0],r1=wv.r1??RATE0[G.ns][1];const r=lerp(r0,r1,f)*(onDet()?1.05:1)*endRate()*difV('rate')*(1+(WRATE0[G.wi]-1)*wRamp());let t=pickW(wv.mix);
  const n=t==='goblin'||t==='wolf'?2+(Math.random()*(1+G.ns*.5)|0):t==='bat'?3+(Math.random()*3|0):t==='spider'?5+(Math.random()*4|0):t==='vulture'?1+(Math.random()*2|0):1;
  const side=Math.random()<.5?-1:1,behind=(t==='bat'||t==='wolf')&&Math.random()<.4;for(let i=0;i<n;i++)spawnEnemy(t,{side,behind,ds:R(-3,3)});G.spawnT=n/r*R(.7,1.3)}}
function pickW(mix){let s=0;for(const k in mix)s+=mix[k];let r=Math.random()*s;for(const k in mix){r-=mix[k];if(r<=0)return k}return'goblin'}
function wavePreview(wi,ns){const wv=WAVESETS[wi][ns];if(!wv)return[];const set=new Set(Object.keys(wv.mix));for(const f of(WORLDS[wi].feat||[]))if(f.a===ns-1)for(const t of FEATFOES(f.k,wi))set.add(t);for(const ev of wv.ev)set.add(ev[1]==='BOSS'?WORLDS[wi].boss:ev[1]==='ELITE'?ev[2]:ev[1]==='SUB'?(SUBS[wi]||SUBS[0])[ev[2]%2].t:ev[1]);return[...set]}

/* ---------- carrinho em movimento ---------- */
function updTrain(dt){
 if(G.state==='play'){let target=W.st[G.ns],isSt=true;if(G.sv){target=W.st[W.st.length-1]-2;isSt=false}if(G.block&&!G.block.dead){const bs=G.block.s-4.4;if(bs<target){target=bs;isSt=false}}
  const rem=target-G.s;const vStop=Math.sqrt(2*2.3*Math.max(0,rem));if(G.slowT>0)G.slowT-=dt;const vT=Math.min((G.sv?G.sv.spd:G.vMax)*(G.fork&&G.fork.st===1?.5:1)*(G.slowT>0?.55:1),vStop);
  G.v+=clamp(vT-G.v,-4*dt,1.4*dt);const dk=W.dOn&&G.s>W.dOn.A&&G.s<W.dOn.B?W.dOn.k:1;G.s=Math.min(target,G.s+G.v*dt/dk);
  forkUpd();if(W.dOn){if(!G.detSt&&G.s>W.dOn.A-22){G.detSt=1;warn('Trocando de trilho: '+(W.dOn.th?W.dOn.th.n:'desvio')+'!');sfx('clank')}else if(G.detSt===1&&G.s-trainLen()>W.dOn.B){G.detSt=2;warn('De volta ao trilho principal');sfx('clank')}}if(rem<.06&&G.v<.3){G.s=target;G.v=0;if(isSt)arrive()}
  if(G.dyn<dynMax()){G.dynCd+=dt;if(G.dynCd>=DYN_RECH){G.dynCd=0;G.dyn++}}
  for(const k in G.tcd)if(G.tcd[k]>0)G.tcd[k]=Math.max(0,G.tcd[k]-dt);if(G.ovrT>0)G.ovrT-=dt;if(G.flrT>0)flrTick(dt)}
 else if(G.state!=='over')G.v=Math.max(0,G.v-6*dt);
 G.dist+=G.v*dt;G.clack+=G.v*dt;if(G.clack>3.4){G.clack=0;if(G.v>1)sfx('clack')}
 G.smokeT-=dt;if(G.smokeT<=0&&G.cars[0]&&G.state!=='over'){G.smokeT=G.v>.5?.05:.2;{const c=G.cars[0],q=tpos(G.s,{});if(G.state==='play'&&G.v>5&&Math.abs(q.cu||0)>.02&&Math.random()<.5){const sd=Math.sign(q.cu)||1;sparks(c.cx+c.nx*sd*.9*TS,c.cy+.15,c.cz+c.nz*sd*.9*TS,2,'#ffd27a')}}G.cars[0].chim.getWorldPosition(_v);SSM.emit(_v.x,_v.y,_v.z,R(-.3,.3)-G.cars[0].fx*G.v*.4,R(1.6,2.6),R(-.3,.3)-G.cars[0].fz*G.v*.4,R(1.8,2.6),R(.45,.6)*TS,R(1.5,2.2)*TS,pick(['#eeeae4','#dcd7d0','#c9c4bc']),.48,{drag:1.1,grav:-.5,fin:.1})}
 placeTrain(dt)}

/* ---------- salvar, recordes ---------- */
const SAVEK='fimdalinha.v2',RECK='fimdalinha.rec.v2';
function snapshot(){return{lf:G.lf||0,ll:G.ll||0,wi:G.wi,ns:G.ns,gold:Math.round(G.gold),hp:G.hp,armor:G.armor,dynLv:G.dynLv,wagons:G.wagons,turrets:G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl,s.tur.prio]:null),tl:{...G.tl},kills:G.kills,time:G.time,goldTotal:Math.round(G.goldTotal),bossKilled:G.bossKilled||0,end:G.end?{...G.end}:null,pst:G.pst||0,dif:G.dif??1,daily:G.daily||null,mods:G.mods||null,wm:(G.wmod||[]).slice(),ct:G.ct?{k:G.ct.k,k0:G.ct.k0,t0:G.ct.t0,ob:JSON.parse(JSON.stringify(G.ob))}:null}}
function saveCP(){G.cp=snapshot();if(G.daily)return;try{localStorage.setItem(SAVEK,JSON.stringify(G.cp))}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SAVEK));return s&&s.wi>=0&&s.wi<WORLDS.length?s:null}catch(e){return null}}
function loadRec(){try{const r=JSON.parse(localStorage.getItem(RECK));if(r&&Array.isArray(r.w)){if(!r.ct){r.ct=[];r.w.forEach((w,i)=>{if(w&&w.done){r.ct[i]=[1,1,1];w.stars=3}});saveRec(r)}return r}}catch(e){}return{unlocked:1,w:[],ct:[]}}
function saveRec(r){try{localStorage.setItem(RECK,JSON.stringify(r))}catch(e){}}
function finishRecord(){const hpP=clamp(G.hp/hpMax(),0,1);const stars=G.ct?ctStarsW(loadRec(),G.wi):1+(hpP>=.4?1:0)+(hpP>=.75?1:0);const score=Math.round(G.kills*10+G.goldTotal+hpP*600+(G.bossKilled?800:0));
 const rec=loadRec(),r=rec.w[G.wi]||{};const res={stars,score,time:G.time,kills:G.kills,hpP,newScore:score>(r.score||0),newStars:stars>(r.stars||0),newTime:!r.time||G.time<r.time,first:!r.done,prev:r};
 if((G.dif??1)===2)achGive('hard1');rec.w[G.wi]={dif:Math.max(r.dif??-1,G.dif??1),stars:Math.max(stars,r.stars||0),score:Math.max(score,r.score||0),time:r.time?Math.min(r.time,G.time):G.time,kills:Math.max(G.kills,r.kills||0),done:1};
 rec.unlocked=Math.max(rec.unlocked||1,Math.min(WORLDS.length,G.wi+2));saveRec(rec);G.lastRes=res;return res}

/* ---------- estações ---------- */
function clearWorld(){clearMarks();poolClear();G.sub=null;G.slowT=0;G.turFrz=0;scorchClear();if(SFI){SFI.p.length=0;SSM.p.length=0}for(const e of G.enemies){scene.remove(e.m.root);foeFree(e.m.root);if(e.hpb)scene.remove(e.hpb)}G.enemies=[];for(const p of G.proj){scene.remove(p.m);if(p.mk)scene.remove(p.mk)}tracerClear();fx2Clear();G.proj=[];G.boss=null;showBoss(false);clearEvents();
 if(PF){PF.p.length=0;PL.p.length=0;BM.b.length=0;PC.p.length=0}}
function newCP(wi){return{wi,ns:0,gold:START_GOLD[wi]+35*PU('gold')+perkGold(),hp:null,armor:0,dynLv:0,wagons:1,turrets:[null,['gat',perk('tur2')?2:1,'near'],null],tl:{rep:0,ovr:0,frz:0,air:0,flr:0},lf:0,ll:0,kills:0,time:0,goldTotal:0,bossKilled:0,dif:difNow()}}
async function startFrom(cp,wi=0){if(!cp){cp=newCP(wi);PROF.st.runs++;profSave()}hideOv();$('title').classList.add('hidden');
 const wd=cp.end?endWorld(cp.end.leg,cp.end.seed):null;if(W.key!==(wd?wd.key:cp.wi))await loadWorld(cp.wi,wd);clearWorld();
 G.end=cp.end?{...cp.end}:null;G.pst=cp.pst||0;G.dif=cp.dif??1;G.daily=cp.daily||null;G.mods=cp.mods||[];G.wmod=(cp.wm||[]).slice();G.dmgWave=0;if(cp.ns===0&&(!cp.end||cp.end.leg===0)){G.pepRun=0;G.xpRun=0;G.lvRun=[]}
 Object.assign(G,{lf:cp.lf||0,ll:cp.ll||0,wi:cp.wi,ns:cp.ns,gold:cp.gold,armor:cp.armor,dynLv:cp.dynLv,wagons:cp.wagons,kills:cp.kills,time:cp.time,goldTotal:cp.goldTotal,bossKilled:cp.bossKilled||0,v:0,seen:{},evFired:[],
  tl:{rep:0,ovr:0,frz:0,air:0,flr:0,...(cp.tl||{})},tcd:{rep:0,ovr:0,frz:0,air:0,flr:0},flrT:0,ovrT:0,risk:false,fork:null,paused:false,detSt:0});
 G.ct=cp.ct?{k:cp.ct.k,k0:cp.ct.k0||0,t0:cp.ct.t0||0}:null;G.ob=cp.ct&&cp.ct.ob?JSON.parse(JSON.stringify(cp.ct.ob)):obFresh();G.obSeen={};G.ctRes=null;W.dOn=null;forkShow(false);
 for(let w=1;w<=cp.ns;w++)for(const t of wavePreview(cp.wi,w))G.seen[t]=1;
 G.s=W.st[cp.ns];envPick(cp.ns,true);rebuildTrain(cp.turrets);G.hp=cp.hp??hpMax();G.dyn=dynMax();G.dynCd=0;G.cp=cp;
 musSong(W.world.music);musMode('calm');
 G.focus.copy(trainCenter());G.state='station';openShop(cp.ns,0,true);hud(true)}
function trainCenter(){const p=tpos(sBack(G.s,trainLen()/2),{});return V3(p.x,p.y,p.z)}
function arrive(){const i=G.ns;if(i>0)taskEv('st');
 if(G.ct&&i>0&&!(G.dmgWave>0))G.ob.clean++;
 if(i>(G.pst||0)){G.pst=i;pepGive(3+G.wi)}if(i>0&&!(G.dmgWave>0))achGive('nohit');G.dmgWave=0;
 if(G.ct&&i===CSEG[G.ct.k][1]){ctDone(i===W.st.length-1);return}
 if(i===W.st.length-1){if(G.end)endLegDone();else victory();return}achCheck();
 envPick(i);
 G.state='station';for(const e of G.enemies){if(!e.dead){e.state='flee';e.fleeT=0;if(e.hpb){scene.remove(e.hpb);e.hpb=null}if(e.m.mound){e.m.mound.visible=false;e.m.body.visible=true}}}
 for(const p of G.proj){scene.remove(p.m);if(p.mk)scene.remove(p.mk)}tracerClear();fx2Clear();G.proj=[];clearMarks();G.turFrz=0;if(G.boss){G.boss=null;showBoss(false)}if(G.sub){G.sub=null;showBoss(false)}jamClear();poolClear();G.slowT=0;G.flrT=0;if(FLR)FLR.visible=false;clearEvents();G.ovrT=0;
 W.dOn=null;const bonus=Math.round((22+10*i)*goldMul());G.gold+=bonus;G.goldTotal+=bonus;const rep=Math.min(hpMax()-G.hp,Math.round(hpMax()*(.15+.05*PU('rep')+(perk('rep')?.05:0))));G.hp+=rep;if(rep>4)setTimeout(()=>{sfx('heal');for(const cc of G.cars)fxHeal(cc.cx,cc.cy+2,cc.cz)},900);G.dyn=dynMax();G.risk=false;G.fork=null;forkShow(false);
 musMode('calm');sfx('bell');setTimeout(()=>{if(G.state==='station')openShop(i,bonus,false,rep)},900)}
function depart(){if(G.state!=='station')return;tutEv('depart');closeShop();saveCP();G.dmgWave=0;G.ns++;G.state='play';G.evFired=[];G.spawnT=2.5;G.sel=-1;G.risk=false;G.fork=W.det[G.ns]?{d:W.det[G.ns],st:0}:null;W.dOn=null;G.detSt=0;genEvents();
 for(const k in G.tcd)G.tcd[k]=0;musMode('action');
 sfx('whistle');sfx('hiss');banner('Onda '+G.ns+' de '+NWAVES,'Rumo a '+W.names[G.ns]+(G.fork?' · há uma bifurcação no caminho':''))}
/* ao perder, parte do ouro ganho no trecho fica guardada para a próxima tentativa */
const KEEP_GOLD=.5;
function keepGold(){G.keptGold=0;const cp=G.cp;if(!cp)return;const earned=Math.max(0,Math.round((G.goldTotal||0)-(cp.goldTotal||0)));const k=Math.round(earned*KEEP_GOLD);if(k<=0)return;
 cp.gold=(cp.gold||0)+k;G.keptGold=k;if(!G.daily)try{localStorage.setItem(SAVEK,JSON.stringify(cp))}catch(e){}}
function trainDestroyed(){if(G.sv){svDie();return}G.state='over';if(G.ct){G.ob.fail=1;if(G.cp&&G.cp.ct&&G.cp.ct.ob)G.cp.ct.ob.fail=1}forkShow(false);G.overT=0;keepGold();if(G.end){G.endRes=endRecord();pepGive(Math.floor(endDist()/250))}else{G.overScore=Math.round(G.kills*10+(G.goldTotal||0)+clamp(G.s/TL,0,1)*400);rkSubmit(G.daily?'d'+dayKey():'w'+G.wi,G.overScore)}achCheck();profSave();musMode('off');musStinger('lose');for(const c of G.cars){setTimeout(()=>{explosion(c.cx,c.cy,c.cz,3.5,true);sfx('boom')},c.k*260)}
 setTimeout(()=>showOver(),1700)}
function victory(){if(G.daily){dayVictory();return}G.state='win';for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}clearEvents();sfx('bell');setTimeout(()=>sfx('whistle'),700);G.fwT=0;musMode('calm');musStinger('win');
 const fr=finishRecord();rkSubmit('w'+G.wi,fr.score);pepGive(6+4*fr.stars+3*G.wi+(fr.first?10:0));achCheck();try{const s=loadSave();if(s&&s.wi===G.wi)localStorage.removeItem(SAVEK)}catch(e){}setTimeout(showWin,2200)}

/* ---------- câmera e luz ---------- */
const CAMDIR0=new THREE.Vector3(-Math.cos(38*Math.PI/180)*Math.SQRT1_2,Math.sin(38*Math.PI/180),Math.cos(38*Math.PI/180)*Math.SQRT1_2);
var selCar=-1;const CAMDIR=CAMDIR0.clone(),CAMHL=[CAMH[0],CAMH[1]],_cdT=new THREE.Vector3();
/* na estação a câmera gira para ver o trem de lado (fica mais fácil tocar nas peças) */
function camDirTick(dt){if(G.state==='station'&&G.cars.length>1&&PROF.sidecam!==0){const a=G.cars[0],b=G.cars[G.cars.length-1];let dx=a.cx-b.cx,dz=a.cz-b.cz,l=Math.hypot(dx,dz);if(l<.5){dx=a.fx;dz=a.fz;l=Math.hypot(dx,dz)||1}let nx=-dz/l,nz=dx/l;if(nx*CAMH[0]+nz*CAMH[1]<0){nx=-nx;nz=-nz}let P=22*Math.PI/180;if(selCar<0&&ringI<0&&!ringE){G.orbT=(G.orbT||0)+dt;const y=Math.sin(G.orbT*.33)*.7,cy=Math.cos(y),sy=Math.sin(y),ox=nx;nx=ox*cy-nz*sy;nz=ox*sy+nz*cy;P=30*Math.PI/180}_cdT.set(nx*Math.cos(P),Math.sin(P),nz*Math.cos(P))}else _cdT.copy(CAMDIR0);
 CAMDIR.lerp(_cdT,damp(2.4,dt)).normalize();const h=Math.hypot(CAMDIR.x,CAMDIR.z)||1;CAMHL[0]=CAMDIR.x/h;CAMHL[1]=CAMDIR.z/h}
const SUNOFF=new THREE.Vector3(-18,42,-26);
for(const k of BKEYS){const L=BIOMES[k].light;BIOMES[k].LC={fog:new THREE.Color(L.fog),sky:new THREE.Color(L.sky),gnd:new THREE.Color(L.gnd),sun:new THREE.Color(L.sun)}}
const _cf=new THREE.Color();
function mixL(key,b,out){out.setRGB(0,0,0);for(const k of BKEYS){const w=b[k];if(w<1e-4)continue;const c=BIOMES[k].LC[key];out.r+=c.r*w;out.g+=c.g*w;out.b+=c.b*w}return out}
const _v3=new THREE.Vector3();
/* enquadra o trem inteiro na parte da tela que a loja não cobre */
function stationView(tc){_v.set(1,0,0).applyQuaternion(camera.quaternion);_v2.set(0,1,0).applyQuaternion(camera.quaternion);
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const L=trainLen(),q={};let k0=-2,k1=L+(G.wagons<3?3.6:.6);
 for(let k=k0;k<=k1;k+=.5){const p=tpos(G.s-k,q);for(const h of[-.2,3.3*TS]){const dx=p.x-tc.x,dy=p.y+h-tc.y,dz=p.z-tc.z,a=dx*_v.x+dy*_v.y+dz*_v.z,b=dx*_v2.x+dy*_v2.y+dz*_v2.z;
  if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}}
 const W0=innerWidth,H0=innerHeight;let fx0=0,fx1=W0,fy0=0,fy1=H0;
 for(const id of['hpBox','topBtns','coach']){const e=$(id);if(!e||e.classList.contains('hidden'))continue;const r=e.getBoundingClientRect();if(!r.height)continue;if(r.bottom<H0*.4&&r.left<W0*.75)fy0=Math.max(fy0,r.bottom+6);else if(r.top>H0*.5&&id==='coach')fy1=Math.min(fy1,r.top-6)}
 for(const id of['staBar','rdet','clist']){const sh=$(id);if(!sh||sh.classList.contains('hidden'))continue;const r=sh.getBoundingClientRect();if(!r.height)continue;if(r.left>W0*.55&&r.top<H0*.5)fx1=Math.min(fx1,r.left-6);else fy1=Math.min(fy1,r.top-6)}
 const fw=Math.max(80,fx1-fx0),fh=Math.max(80,fy1-fy0);
 if(selCar>=0&&ringI<0&&!ringE&&G.cars[selCar]){const c=G.cars[selCar];_v3.set(c.cx,c.cy+1.2*TS,c.cz);const cw=camera.right-camera.left,len=(selCar===0?6.8:5.4)*TS,want=Math.min(fw*.82,fh*1.5),z=clamp(want*cw/(W0*len),.9,3.6),ppu=W0*z*G.userZoom/cw,a=(_v3.x-tc.x)*_v.x+(_v3.y-tc.y)*_v.y+(_v3.z-tc.z)*_v.z,b=(_v3.x-tc.x)*_v2.x+(_v3.y-tc.y)*_v2.y+(_v3.z-tc.z)*_v2.z;
  tc.addScaledVector(_v,a-((fx0+fx1)/2-W0/2)/ppu).addScaledVector(_v2,b-(H0/2-(fy0+fy1)/2)/ppu);return z}
 if((ringI>=0||ringE)&&tokPos(_v3)){const cw=camera.right-camera.left,z=clamp(Math.min(fh/6,fw/7.5)*cw/W0,1.3,4.2),ppu=W0*z*G.userZoom/cw,a=(_v3.x-tc.x)*_v.x+(_v3.y-tc.y)*_v.y+(_v3.z-tc.z)*_v.z,b=(_v3.x-tc.x)*_v2.x+(_v3.y-tc.y)*_v2.y+(_v3.z-tc.z)*_v2.z;
  tc.addScaledVector(_v,a-((fx0+fx1)/2-W0/2)/ppu).addScaledVector(_v2,b-(H0/2-(fy0+fy1)/2)/ppu);return z}
 const bw=x1-x0+2.4,bh=y1-y0+2.6,cw=camera.right-camera.left,ch=camera.top-camera.bottom;
 const z=clamp(Math.min(fw*.92*cw/(W0*bw),fh*.86*ch/(H0*bh)),.42,1.7),ppu=W0*z*G.userZoom/cw;
 tc.addScaledVector(_v,(x0+x1)/2-((fx0+fx1)/2-W0/2)/ppu).addScaledVector(_v2,(y0+y1)/2-(H0/2-(fy0+fy1)/2)/ppu);return z}
/* durante a viagem: o trem inteiro (e um pouco à frente) sempre cabe na tela, descontando o HUD */
function playView(tc){_v.set(1,0,0).applyQuaternion(camera.quaternion);_v2.set(0,1,0).applyQuaternion(camera.quaternion);
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const L=trainLen(),q={},F=G.fork&&G.fork.st===1?G.fork.d:null;
 const add=(p,h)=>{const dx=p.x-tc.x,dy=p.y+h-tc.y,dz=p.z-tc.z,a=dx*_v.x+dy*_v.y+dz*_v.z,b=dx*_v2.x+dy*_v2.y+dz*_v2.z;if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b};
 const dg=G.enemies.find(e=>e.type==='digger'&&!e.dead&&e.s>G.s&&e.s-G.s<56);let kA=F?Math.max(-30,Math.min(-8,G.s-(F.A+8))):-8;if(dg)kA=Math.min(kA,Math.max(-30,G.s-dg.s-2));
 const rd=G.sub&&G.sub.type==='raider'&&!G.sub.dead&&G.sub.state!=='flee'?G.sub:null,rg=rd?G.s-rd.cs:0,kB=rd&&rg<L+30?Math.max(L+1,rg+4):L+1;
 for(let k=kA;k<=kB;k+=k<-8||k>L+1?3:1){const p=tpos(sBack(G.s,k),q);for(const h of[-.3,3.4*TS])add(p,h)}
 if(F&&F.A-G.s<24)for(let s2=F.A;s2<=F.A+10;s2+=2)add(dpos(F,s2,q),1);
 const W0=innerWidth,H0=innerHeight,mob=Math.min(W0,H0)<600,fk=$('fork'),fr=fk&&!fk.classList.contains('hidden')?fk.getBoundingClientRect():null,top=Math.max(mob?64:84,fr&&fr.top<H0*.4?fr.bottom+8:0),bot=mob?(W0<H0?150:60):90,side=W0<H0?14:mob?40:90;
 const fw=Math.max(80,W0-2*side),fh=Math.max(80,H0-top-bot),bw=x1-x0+4,bh=y1-y0+4,cw=camera.right-camera.left,ch=camera.top-camera.bottom;
 const z=clamp(Math.min(fw*cw/(W0*bw),fh*ch/(H0*bh)),.5,1.3),ppu=W0*z*G.userZoom/cw;
 /* centraliza o conjunto (trem + espaço à frente) na área livre */
 tc.addScaledVector(_v,(x0+x1)/2).addScaledVector(_v2,(y0+y1)/2-(H0/2-(top+(H0-bot))/2)/ppu);return z}
function updCamera(dt){let tgt;
 if(CUT.on&&CUT.tgt){tgt=CUT.tgt.clone();G.zoomT=CUT.zoom}
 else if(G.state==='title'){G.camS+=dt;const p=tpos(sBack(G.s,trainLen()/2)+Math.sin(G.camS*.13)*5,{});tgt=V3(p.x,p.y,p.z);const mob=Math.min(innerWidth,innerHeight)<600;G.zoomT=mob?1.15:1.35;const sh=titleShift();if(sh){_v.set(1,0,0).applyQuaternion(camera.quaternion);tgt.addScaledVector(_v,-sh*(camera.right-camera.left)/camera.zoom/innerWidth)}}
 else if(G.state==='station'){tgt=trainCenter();G.zoomT=stationView(tgt)}
 else if(G.state==='win'){const p=tpos(W.st[W.st.length-1]-4,{});tgt=V3(p.x,p.y,p.z);G.zoomT=1.1}
 else{const c=G.cars[0];tgt=V3(c.cx+c.fx*5.5,c.cy,c.cz+c.fz*5.5);G.zoomT=1;if(G.state==='play'||G.state==='over')G.zoomT=playView(tgt)}
 G.focus.lerp(tgt,damp(G.state==='play'?5:2.5,dt));
 G.zoom=lerp(G.zoom,G.zoomT*G.userZoom,damp(3,dt));if(Math.abs(camera.zoom-G.zoom)>1e-4){camera.zoom=G.zoom;camera.updateProjectionMatrix()}
 camDirTick(dt);camera.position.copy(G.focus).addScaledVector(CAMDIR,120);camera.lookAt(G.focus);
 sun.position.copy(G.focus).add(SUNOFF);sun.target.position.copy(G.focus);sun.target.updateMatrixWorld();
 {const hw=(camera.right-camera.left)/2/camera.zoom,hh=(camera.top-camera.bottom)/2/camera.zoom,ext=Math.min(80,Math.max(hw,hh*1.45)*1.12+6),SC=sun.shadow.camera;
  if(Math.abs(SC.right-ext)>ext*.06){SC.left=SC.bottom=-ext;SC.right=SC.top=ext;SC.updateProjectionMatrix()}}
 const fi=nearIdx(G.focus.x,G.focus.z,G._fi??-1);G._fi=fi;const fs=detS(G.focus.x,G.focus.z,fi*TDS,_nd);G.focusS=fs;const b=bioAt(fs);
 mixL('fog',b,_cf);scene.background.copy(_cf);scene.fog.color.copy(_cf);mixL('sky',b,hemi.color);mixL('gnd',b,hemi.groundColor);mixL('sun',b,sun.color);
 hemi.intensity=bnum(b,B=>B.light.hi);sun.intensity=bnum(b,B=>B.light.si);
 dayTick(dt,b);
 G.bio=b;for(const ch of W.chunks)ch.g.visible=ch.sB>fs-75&&ch.sA<fs+95;
 const hx=(camera.right-camera.left)/2/camera.zoom,hz=(camera.top-camera.bottom)/2/camera.zoom*1.63,rv=Math.hypot(hx,hz)+34,rv2=rv*rv;
 for(const c of W.cells){const dx=c.x-G.focus.x,dz=c.z-G.focus.z;c.g.visible=dx*dx+dz*dz<rv2}}
/* ================= inimigos novos, elites e fases dos chefes ================= */
Object.assign(ETYPES,{
 shaman:{name:'Espírito',hp:52,spd:4.8,dmg:3,rate:3,gold:13,r:.45,sc:1,far:9,heal:1,desc:'Cura os inimigos por perto. Derrube-o primeiro!'},
 vulture:{name:'Vespão',hp:38,spd:7,dmg:4,rate:1.8,gold:8,r:.6,fly:1,sc:1.15,desc:'Mergulha no carrinho com o ferrão. Canhão e morteiro não acertam.'},
 spider:{name:'Caveirinha',hp:13,spd:9.4,dmg:1.6,rate:.6,gold:2,r:.35,sc:.95,desc:'Vêm em enxames. Fogo e Tesla limpam tudo.'},
 drake:{name:'Dragonete',hp:74,spd:7.4,dmg:6,rate:1.6,gold:12,r:.7,fly:1,sc:1,desc:'Dragão pequeno que ataca pelo ar. Balista e Tesla dão conta.'},
 piranha:{name:'Piranha',hp:15,spd:8,dmg:2.2,rate:1.5,gold:3,r:.35,swim:1,sc:1,desc:'Nada em cardume e salta da água para morder o trem.'},
 shark:{name:'Tubarão',hp:150,spd:6.2,dmg:11,rate:2.8,gold:20,r:.9,swim:1,sc:1,desc:'Some debaixo d’água e dá um bote enorme. Muito resistente.'}});
const ECOL0={shaman:'#e8eef4',vulture:'#f0c430',spider:'#d8d0a0',drake:'#d0503a',piranha:'#e07050',shark:'#6f8fae'};
/* novos inimigos e minichefes (elites) nas ondas */
(()=>{const add=(w,n,mix,ev)=>{const wv=WAVESETS[w][n];for(const k in mix)wv.mix[k]=(wv.mix[k]||0)+mix[k];if(ev)wv.ev.push(...ev);wv.ev.sort((a,b)=>a[0]-b[0])};
 add(0,3,{spider:.06},[[.45,'spider',6]]);add(0,4,{},[[.55,'ELITE','thrower']]);
 add(1,3,{vulture:.06,shaman:.05},[[.45,'shaman',1],[.6,'vulture',3],[.7,'ELITE','shield']]);add(1,4,{vulture:.07,shaman:.05},[[.4,'ELITE','thrower'],[.7,'ELITE','brute']]);add(1,5,{vulture:.05});
 add(2,2,{shaman:.04},[[.55,'shaman',1]]);add(2,3,{vulture:.06},[[.5,'ELITE','wolf'],[.85,'vulture',3]]);add(2,4,{shaman:.06,vulture:.06},[[.35,'ELITE','shield'],[.6,'ELITE','brute'],[.8,'shaman',2]]);add(2,5,{vulture:.06});
 add(2,4,{drake:.05});add(2,5,{drake:.04});add(3,3,{drake:.05},[[.55,'drake',2]]);add(3,4,{drake:.06});add(3,5,{drake:.04});
 add(3,1,{spider:.08},[[.6,'spider',8]]);add(3,2,{spider:.08},[[.6,'ELITE','goblin'],[.85,'spider',9]]);add(3,3,{shaman:.06,spider:.08},[[.4,'ELITE','salam'],[.7,'ELITE','shield']]);add(3,4,{spider:.08,shaman:.06},[[.3,'ELITE','brute'],[.55,'ELITE','salam'],[.8,'spider',12]]);add(3,5,{spider:.08})})();
const ELITEOK=['goblin','shield','thrower','wolf','salam','shaman','brute','bomber'];
function eliteChance(){return G.end?(G.ns<2?0:.01*G.ns+.012*G.end.leg):G.wi===0||G.ns<3?0:.008*G.wi*(G.ns-2)+(onDet()?.04:0)}
function makeElite(e){e.elite=1;const mul=e.type==='brute'?2.1:2.9;e.hp*=mul;e.max*=mul;e.m.root.scale.multiplyScalar(1.3);e.slotLat+=.25;
 const a=mesh(EG.aura,MAT.glow,false);a.position.y=.12;e.m.root.add(a);e.m.aura=a}
/* ---------- marcações no chão (aviso de ataque) ---------- */
const MARKS=[];let MKG=null,MKD=null;
function mark(x,z,r,T,col,cb){if(!MKG){MKG=new THREE.RingGeometry(.88,1,40);MKG.rotateX(-Math.PI/2);MKD=new THREE.CircleGeometry(1,32);MKD.rotateX(-Math.PI/2)}
 const m=new THREE.Mesh(MKG,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,depthTest:false})),f=new THREE.Mesh(MKD,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.28,depthTest:false}));
 m.renderOrder=f.renderOrder=4;m.add(f);m.position.set(x,heightAt(x,z)+.25,z);m.scale.setScalar(r);scene.add(m);MARKS.push({m,f,x,z,r,t:0,T,cb})}
function updMarks(dt){for(let i=MARKS.length-1;i>=0;i--){const k=MARKS[i];k.t+=dt;const f=Math.min(1,k.t/k.T);k.f.scale.setScalar(Math.max(.02,f));k.m.material.opacity=.55+.4*Math.sin(k.t*(10+f*16));
 if(k.t>=k.T){scene.remove(k.m);k.m.material.dispose();k.f.material.dispose();MARKS.splice(i,1);if(G.state==='play')k.cb(k)}}}
function clearMarks(){for(const k of MARKS){scene.remove(k.m);k.m.material.dispose();k.f.material.dispose()}MARKS.length=0}
function carsNear(x,z,r){return G.cars.filter(c=>Math.hypot(c.cx-x,c.cz-z)<r+1.3)}
function carAhead(c,T){const p=tpos(sBack(G.s,c.off)+G.v*T,{});return p}
/* ---------- xamã: cura em área ---------- */
function shamanHeal(e){let n=0;for(const o of G.enemies){if(o.dead||o===e||o.d.stat||o.type==='balloon'||o.hp>=o.max)continue;if(Math.hypot(o.x-e.x,o.z-e.z)>9)continue;
  const h=Math.min(o.max-o.hp,o.max*(o.d.boss?.02:.12));if(h<1)continue;o.hp+=h;n++;if(o.hpb)o.hpb.fg.scale.x=Math.max(.001,o.hp/o.max);popNum(o.x,o.y+1.8*o.d.sc*(o.d.boss?2.5:1),o.z,'+'+Math.round(h),'heal');
  for(let k=0;k<4;k++)PF.emit(o.x+R(-.4,.4),o.y+R(.2,1.2)*o.d.sc,o.z+R(-.4,.4),0,R(1.5,3),0,R(.5,.8),R(.1,.16),0,pick(['#8ef0a0','#d8ffe0']),{drag:1})}
 fxRing(e.x,e.y,e.z,9,'#8ef0a0',.7);for(let k=0;k<10;k++){const a=R(0,TAU);PF.emit(e.x+Math.cos(a)*.5,e.y+1.6,e.z+Math.sin(a)*.5,Math.cos(a)*2,R(1,2),Math.sin(a)*2,R(.5,.8),.14,0,'#8ef0a0',{drag:2})}
 sfx('repair',.5,e.x,e.z,.6);if(!n)enemyThrow(e,'rock')}
/* ---------- chefes: fúria e golpes especiais ---------- */
const BOSSSP={king:'Chuva de barris!',sgolem:'Terremoto!',yeti:'Rugido gélido!',golem:'Chuva de cristais!'};
function bossUpdate(e,dt){if(e.dead||e.state==='flee')return;const d=e.d;
 if(!e.phase){e.phase=1;e.spT=9}
 if(e.phase===1&&e.hp<e.max*.5){e.phase=2;e.spdM=1.3;e.rateM=.7;e.spT=Math.min(e.spT,2.5);banner(d.name+' está furioso!','Mais rápido e mais forte');sfx('roar');musStinger('boss');
  for(let k=0;k<d.nsum*2;k++)spawnEnemy(d.summon,{side:k%2?e.side:-e.side,ds:R(-6,6)});const a=mesh(EG.auraR,MAT.glow,false);a.position.y=.15;a.scale.setScalar(1.6/d.sc);e.m.root.add(a);e.m.aura=a}
 if(e.phase===2&&Math.random()<dt*14)PF.emit(e.x+R(-1.5,1.5),e.y+R(.5,4),e.z+R(-1.5,1.5),0,R(1.5,3.5),0,R(.4,.8),R(.12,.22),0,pick(['#ff5a3a','#ffb84a']),{drag:1,grav:-1});
 const c0=G.cars[0];if(Math.hypot(e.x-c0.cx,e.z-c0.cz)>34)return;
 e.spT-=dt;if(e.spT>0)return;e.spT=(e.phase===2?8:12)-G.wi*.6;warn(BOSSSP[e.type]||'Cuidado!');e.wind=1;setTimeout(()=>{e.wind=0;e.swing=1},500);
 if(e.type==='king'){const n=e.phase===2?5:3;for(let k=0;k<n;k++){const c=G.cars[k%G.cars.length],p=carAhead(c,1.5);const x=p.x+R(-1.5,1.5),z=p.z+R(-1.5,1.5);
   mark(x,z,2.6,1.5,'#ffcf4a',kk=>{explosion(kk.x,heightAt(kk.x,kk.z)+.5,kk.z,2.6,false);sfx('boom',.05,kk.x,kk.z);for(const cc of carsNear(kk.x,kk.z,2.6))hurtTrain(d.dmg*.45*dmgMul(),cc)});
   const m=mesh(EG.bould.barrel||EG.rock);scene.add(m);G.proj.push({kind:'fx',m,x0:e.x,y0:e.y+5,z0:e.z,x1:x,y1:heightAt(x,z)+.4,z1:z,t:0,T:1.5,h:7})}sfx('throw',0,e.x,e.z)}
 else if(e.type==='sgolem'){const n=e.phase===2?4:3;for(let k=0;k<n;k++){const c=G.cars[k%G.cars.length],p=carAhead(c,1.3),x=p.x+R(-1,1),z=p.z+R(-1,1);
   mark(x,z,3,1.3,'#ff9a4a',kk=>{const y=heightAt(kk.x,kk.z);dust(kk.x,y,kk.z,16,'#d9a066',5);fxRing(kk.x,y,kk.z,3.5,'#ffc48a',.5);sfx('slam',.1,kk.x,kk.z);for(let q=0;q<6;q++)PL.emit(kk.x,y+.3,kk.z,R(-3,3),R(4,8),R(-3,3),R(.4,.7),.3,.8,'#b9824a',{grav:18});
    for(const cc of carsNear(kk.x,kk.z,3))hurtTrain(d.dmg*.45*dmgMul(),cc)})}}
 else if(e.type==='yeti'){G.turFrz=e.phase===2?2.6:1.8;fxRing(e.x,e.y,e.z,26,'#dff6ff',.9);sfx('freeze');sfx('roar',0,e.x,e.z);
  for(const sl of G.slots)if(sl.tur){sl.anchor.getWorldPosition(_v);for(let q=0;q<8;q++)PF.emit(_v.x+R(-.4,.4),_v.y+R(0,.9),_v.z+R(-.4,.4),0,R(.2,1),0,R(.6,1),R(.1,.16),0,pick(['#ffffff','#dff6ff']),{drag:2})}}
 else if(e.type==='witch')witchSpecial(e,d);
 else if(e.type==='golem'){const n=e.phase===2?6:4;for(let k=0;k<n;k++){const c=G.cars[k%G.cars.length],p=carAhead(c,1.6),x=p.x+R(-2.2,2.2),z=p.z+R(-2.2,2.2);
   mark(x,z,2.2,1.6+k*.08,'#9ff3ff',kk=>{const y=heightAt(kk.x,kk.z);explosion(kk.x,y+.3,kk.z,2.2,false);sparks(kk.x,y+.5,kk.z,10,'#9ff3ff');sfx('clank',.05,kk.x,kk.z);for(const cc of carsNear(kk.x,kk.z,2.2))hurtTrain(d.dmg*.32*dmgMul(),cc)});
   const m=mesh(EG.shard);scene.add(m);G.proj.push({kind:'fx',m,x0:x,y0:heightAt(x,z)+22,z0:z,x1:x,y1:heightAt(x,z)+.4,z1:z,t:0,T:1.6+k*.08,h:0})}}}
/* ---------- modelos ---------- */
function foeGeos(){
 EG.shaman=gob('#5fae8a','#7a3a8a','#3a2a3a',{head:[P(CONE(.07,.42,4),'#e8463a',0,.42,-.1,-.3),P(CONE(.07,.4,4),'#ffd04a',.14,.38,-.1,-.3,0,-.35),P(CONE(.07,.4,4),'#3fa0d8',-.14,.38,-.1,-.3,0,.35),P(BOX(.5,.08,.4),'#e8d8b0',0,.2,0)],
  body:[P(BOX(.62,.3,.48),'#5a2a6a',0,-.3,0),P(ICO(.07,0),'#e8d8b0',0,.12,.24)],hand:[P(CYL(.04,.05,1.25,5),'#6b4a2e',0,-.3,.12),P(TOR(.1,.03),'#e8d8b0',0,.3,.12)]});
 EG.shOrb=M([P(ICO(.12,1),'#7dff9a')]);
 EG.vultBody=M([P(ICO(.34,0),'#5a4030',0,0,0,0,0,0,.9,.8,1.45),P(ICO(.2,0),'#efe6d6',0,.12,.34),P(ICO(.14,0),'#d88a7a',0,.2,.55),P(CONE(.06,.2,4),'#ffd04a',0,.17,.72,Math.PI/2),
  P(BOX(.05,.05,.03),'#1a1418',.07,.25,.64),P(BOX(.05,.05,.03),'#1a1418',-.07,.25,.64),P(CONE(.16,.4,4),'#3a2a20',0,0,-.6,-Math.PI/2)]);
 EG.vwL=M([P(triGeo([0,0,.2,-1.4,.05,.2,-1.1,0,-.35,0,0,.2,-1.1,0,-.35,0,0,-.25]),'#4a3426'),P(triGeo([-1.1,0,-.35,-1.4,.05,.2,-1.6,.02,-.1]),'#2a1e16')]);
 EG.vwR=M([P(triGeo([0,0,.2,1.1,0,-.35,1.4,.05,.2,0,0,.2,0,0,-.25,1.1,0,-.35]),'#4a3426'),P(triGeo([1.1,0,-.35,1.6,.02,-.1,1.4,.05,.2]),'#2a1e16')]);
 EG.spBody=M([P(ICO(.34,0),'#3a2a4a',0,0,-.25,0,0,0,1,.75,1.2),P(BOX(.12,.05,.2),'#d8402f',0,.24,-.28),P(ICO(.19,0),'#4a3a5a',0,-.02,.16),
  P(BOX(.05,.05,.03),'#ff4a4a',.06,.06,.33),P(BOX(.05,.05,.03),'#ff4a4a',-.06,.06,.33),P(BOX(.03,.03,.03),'#ff4a4a',.11,.03,.31),P(BOX(.03,.03,.03),'#ff4a4a',-.11,.03,.31),
  P(CONE(.03,.12,3),'#e8d8c0',.05,-.1,.3,Math.PI*.8),P(CONE(.03,.12,3),'#e8d8c0',-.05,-.1,.3,Math.PI*.8)]);
 EG.spLeg=M([P(BOX(.42,.05,.05),'#2a1e36',.21,.1,0,0,0,.45),P(BOX(.05,.42,.05),'#2a1e36',.42,-.02,0,0,0,.35)]);
 const aura=(col,col2)=>{const g=TOR(.95,.05,4,32);g.rotateX(Math.PI/2);const g2=TOR(.7,.03,4,28);g2.rotateX(Math.PI/2);const pp=[P(g,col),P(g2,col2)];for(let k=0;k<6;k++){const a=k/6*TAU;pp.push(P(CONE(.07,.22,3),col,Math.cos(a)*.95,.08,Math.sin(a)*.95))}return M(pp)};
 EG.aura=aura('#ffd04a','#fff1a0');EG.auraR=aura('#ff4a2a','#ffb84a');
 EG.shard=M([P(CYL(0,.3,1.4,5),'#9ff3ff',0,.2,0,Math.PI),P(CYL(0,.18,.8,5),'#c8a0ff',.2,.4,.1,Math.PI+.3)]);
 if(!EG.bould.barrel)EG.bould.barrel=M([P(CYL(.38,.38,.8,8),'#8a5a34'),P(CYL(.4,.4,.08,8),'#3a3f48',0,.25,0),P(CYL(.4,.4,.08,8),'#3a3f48',0,-.25,0)])}
function foeModel(type){
 if(type==='vulture'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const b=mesh(EG.vultBody),wl=mesh(EG.vwL,MAT.vcd),wr=mesh(EG.vwR,MAT.vcd);wl.position.x=-.25;wr.position.x=.25;body.add(b,wl,wr);
  return{root,body,meshes:[b,wl,wr],wingL:wl,wingR:wr}}
 if(type==='spider'){const root=new THREE.Group(),body=new THREE.Group();body.position.y=.34;root.add(body);const b=mesh(EG.spBody);body.add(b);const legs=[];
  for(let i=0;i<8;i++){const side=i%2?-1:1,z=-.18+(i>>1)*.14,l=mesh(EG.spLeg);l.position.set(side*.18,0,z);l.userData.ry=side>0?-((i>>1)-1.5)*.35:Math.PI+((i>>1)-1.5)*.35;l.rotation.y=l.userData.ry;body.add(l);legs.push(l)}
  return{root,body,meshes:[b,...legs],legs,spider:1}}
 return null}
function foeAnim(e,dt){const m=e.m,t=e.type;
 if(t==='vulture'){const f=Math.sin(G.clock*8+e.ph),dive=e.state==='att'&&e.swing>0?e.swing:0;m.wingL.rotation.z=f*.6+dive*.9;m.wingR.rotation.z=-f*.6-dive*.9;m.body.position.y=f*.1;m.body.rotation.x=dive*.6;return true}
 if(t==='spider'){for(let i=0;i<8;i++){const l=m.legs[i],ph=e.ph+(i%2?Math.PI:0)+((i>>1)%2?Math.PI:0);l.rotation.y=l.userData.ry+Math.sin(ph)*.3;l.rotation.z=(i%2?-1:1)*Math.max(0,Math.sin(ph))*.3}
  m.body.position.y=.34+Math.abs(Math.sin(e.ph*2))*.03;m.body.rotation.x=e.swing>0?-.4*Math.sin(e.swing*Math.PI):0;return true}
 return false}

/* ---------- trechos especiais: lagos (inimigos aquáticos) e pontes (ataque aéreo) ---------- */
const FEATFOES=(k,wi)=>k==='tunnel'?(wi===6?['bat','vulture']:['bat']):k==='lake'?(wi===5?['piranha','shark','whale']:wi>=1?['piranha','shark']:['piranha']):[['bat','vulture'],['bat','vulture'],['bat','drake'],['drake','bat','vulture'],['drake','bat','vulture'],['manta','bat'],['vulture','bat','drake'],['drake','vulture','bat']][Math.min(wi,7)];
const FEATTXT={lake:['Água à vista!','Algo se mexe debaixo d’água…'],gorge:['Ponte sobre o desfiladeiro!','Inimigos voadores atacam do alto'],tunnel:['Túnel adiante!','Morcegos moram no escuro da montanha'],viaduct:['Viaduto sobre a água!','Peixes saltam e voadores rondam os arcos']};
function updFeat(dt){if(!W.feat||!W.feat.length)return;G.featSt=G.featSt||{};const wi=G.end?W.world.theme??G.wi:G.wi;
 for(let i=0;i<W.feat.length;i++){const f=W.feat[i];if(f.a!==G.ns-1)continue;const st=G.featSt[i]||(G.featSt[i]={t:0,on:0});const a0=f.s0-(f.k==='gorge'?55:25);
  if(G.s<a0||G.s>f.s1+(f.k==='gorge'?8:0))continue;
  if(!st.on){st.on=1;banner(FEATTXT[f.k][0],FEATTXT[f.k][1]);sfx('warn');st.t=1}
  st.t-=dt;if(st.t>0)continue;const L=FEATFOES(f.k,wi),k=1+G.ns*.25;
  const kk=f.k==='viaduct'?(Math.random()<.55?'lake':'gorge'):f.k;
  if(kk==='lake'){const LF=FEATFOES('lake',wi);if(LF.includes('whale')&&Math.random()<.14){spawnEnemy('whale',{});st.t=R(5,7)}else if(LF.includes('shark')&&Math.random()<.22){spawnEnemy('shark',{});st.t=R(4,6)}else{const n=Math.round(R(3,5)*k);for(let j=0;j<n;j++)spawnEnemy('piranha',{});st.t=R(2.6,4)}}
  else{const L2=f.k==='viaduct'?FEATFOES('gorge',wi):L,t=pick(L2),n=t==='bat'?Math.round(R(3,5)*k):t==='drake'?1+(Math.random()<.3*k?1:0):Math.round(R(1,2)*k);const side=Math.random()<.5?-1:1;for(let j=0;j<n;j++)spawnEnemy(t,{side,ds:R(-4,8)});st.t=R(1.6,2.6)}}}
/* nadadores: ficam na água e dão o bote no trem */
const _sw={x:0,z:0,c:null};
function swimUpd(e,dt,spd){const d=e.d,m=e.m;carSlot(e,_sw);const c=_sw.c;
 if(e.lp>=0){e.lp+=dt/((e.type==='shark'||e.type==='whale')?.95:.7);const f=Math.min(1,e.lp),u=Math.sin(f*Math.PI);
  const tx=lerp(e.lx,c.cx,.82),tz=lerp(e.lz,c.cz,.82);e.x=lerp(e.lx,tx,u);e.z=lerp(e.lz,tz,u);e.y=WATERY-.12+u*(c.cy+1.4-WATERY);
  if(f>=.5&&!e.hitL){e.hitL=1;hurtTrain(d.dmg*dmgMul()*(e.elite?1.4:1),c);sparks(e.x,e.y,e.z,4,'#ffffff')}
  if(f>=1){e.lp=-1;e.x=e.lx;e.z=e.lz;e.y=WATERY-.12;splashFx(e.x,e.z,(e.type==='shark'||e.type==='whale')?1.6:.8)}
  m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=e.face;animEnemy(e,dt,spd);if(m.body)m.body.rotation.x=lerp(-.9,.9,f);return}
 const dx=_sw.x-e.x,dz=_sw.z-e.z,dist=Math.hypot(dx,dz)||.001,dc=Math.hypot(c.cx-e.x,c.cz-e.z);
 const sp=spd+(dist<14?G.v:0),st=Math.min(sp*dt,Math.max(0,dist-.5)),ox=e.x,oz=e.z;const deep=(x,z)=>heightAt(x,z)<WATERY-.45;
 let nx=e.x+dx/dist*st,nz=e.z+dz/dist*st;if(!deep(nx,nz)){if(deep(nx,e.z))nz=e.z;else if(deep(e.x,nz))nx=e.x;else{nx=e.x;nz=e.z}}
 e.x=nx;e.z=nz;e.vx=(e.x-ox)/dt;e.vz=(e.z-oz)/dt;if(st>.001)e.face=Math.atan2(dx,dz);
 e.atkT-=dt;if(dc<((e.type==='shark'||e.type==='whale')?12.5:11.5)&&e.atkT<=0&&e.stun<=0){e.atkT=d.rate*R(.85,1.2);e.lp=0;e.hitL=0;e.lx=e.x;e.lz=e.z;e.atkN++;e.face=Math.atan2(c.cx-e.x,c.cz-e.z);splashFx(e.x,e.z,.7);if((e.type==='shark'||e.type==='whale'))sfx('growl',.3,e.x,e.z)}
 const back=(G.s-trainLen())-tposS(e);if(back>30)e.remove=true;
 e.y=WATERY-.12;m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=lerp(m.root.rotation.y,m.root.rotation.y+angDiff(m.root.rotation.y,e.face),damp(8,dt));
 if(Math.random()<dt*((e.type==='shark'||e.type==='whale')?6:3))PF.emit(e.x+R(-.3,.3),WATERY+.05,e.z+R(-.3,.3),0,R(.3,.8),0,.5,R(.1,.2),0,'#e8f8ff',{drag:2});
 animEnemy(e,dt,spd)}
function splashFx(x,z,k){const liq=W.world.liquid,col=liq==='lava'?['#ff8a3a','#ffd04a']:['#ffffff','#bfe8ff','#8fd0f0'];
 for(let i=0;i<14*k;i++){const a=R(0,TAU),v=R(1.5,4)*k;PF.emit(x,WATERY+.1,z,Math.cos(a)*v*.5,R(3,6)*k,Math.sin(a)*v*.5,R(.5,.9),R(.12,.24),0,pick(col),{grav:12})}
 fxRing(x,WATERY+.06,z,1.6*k,col[0],.45);sfx('splash',.2,x,z,.7)}
/* ================= v13: inimigos com mecânicas novas e subchefes ================= */
Object.assign(ETYPES,{
 slime:{name:'Gosma',hp:56,spd:5.2,dmg:4,rate:1.2,gold:6,r:.55,sc:1,split:'slimeS',desc:'Quando estoura, vira duas gosminhas. Fogo e Tesla limpam a sujeira.'},
 slimeS:{name:'Gosminha',hp:18,spd:6.8,dmg:2,rate:1,gold:2,r:.36,sc:.55,glk:'slime'},
 sabot:{name:'Sabotador',hp:40,spd:8.2,dmg:1.5,rate:1.2,gold:10,r:.4,sc:1,x2:1,desc:'Pula no vagão e trava uma torre até ser derrubado.'},
 cart:{name:'Perseguidor',hp:150,spd:0,dmg:6,rate:1.6,gold:16,r:1,sc:1,x2:1,desc:'Corre num vagonete ao lado do trem e atira sem parar.'},
 digger:{name:'Escavador',hp:210,spd:0,dmg:24,rate:9,gold:20,r:1.3,sc:1,x2:1,desc:'Cava por baixo da terra e brota no trilho à frente. Destrua antes que o trem bata nele!'},
 ghost:{name:'Fantasma',hp:44,spd:6,dmg:4,rate:1.2,gold:9,r:.45,sc:1,x2:1,ghost:1,glk:'shaman',desc:'Só pode ser atingido dentro da luz do trem. Lampiões e farol ajudam muito.'},
 totem:{name:'Totem',hp:280,spd:0,dmg:0,rate:9,gold:22,r:1,sc:1,x2:1,desc:'Protege os inimigos em volta com um escudo. Derrube o totem primeiro!'},
 carrier:{name:'Carregador',hp:150,spd:5.2,dmg:0,rate:3.4,gold:18,r:1.1,fly:1,sc:1,atk2:'drop',desc:'Monstro voador que solta inimigos em cima do trem.'},
 frog:{name:'Sapo-boi',hp:86,spd:6.4,dmg:5,rate:2.2,gold:11,r:.7,sc:1,far:7,atk2:'tongue',desc:'Prende o trem com a língua e deixa tudo mais lento.'},
 witch:{name:'Bruxa do Brejo',hp:6600,spd:4.4,dmg:26,rate:2.8,gold:340,r:1.7,sc:1.15,boss:1,far:3.4,summon:'frog',nsum:3,throwK:'potion',desc:'A dona do pântano, com seus sapos e fantasmas.'}});
Object.assign(ECOL0,{slime:'#74c94a',slimeS:'#74c94a',sabot:'#9a5ad0',cart:'#8a6a4a',digger:'#4f8a4a',ghost:'#bfefff',totem:'#d0703a',carrier:'#6b4a72',frog:'#5aa040',witch:'#7ad04a'});
Object.assign(CHD,{slime:{h:1.05,spd:1.2,ry:-Math.PI/2},sabot:{h:1.05,spd:1.3},digger:{h:2.7,spd:.8},carrier:{h:1.5},witch:{h:2.5,spd:.8}});
Object.assign(BOSSSP,{witch:'Caldeirão borbulhante!'});
const LIM2={raider:1,digger:1,totem:2,cart:2,carrier:2,sabot:3};
/* subchefes: dois por mundo, no fim de algumas áreas (e às vezes de surpresa) */
const SUBS=[
 [{t:'thrower',n:'Ciclope Caolho',ab:'volley',k:13},{t:'slime',n:'Gosma Rainha',ab:'split',k:11}],
 [{t:'shield',n:'Casco de Ferro',ab:'slam',k:10},{t:'cart',n:'Vagonete Blindado',ab:'gun',k:6}],
 [{t:'wolf',n:'Lobo Alfa',ab:'pack',k:15},{t:'brute',n:'Brutamontes das Neves',ab:'slam',k:5}],
 [{t:'salam',n:'Diabrete Maior',ab:'fire',k:9},{t:'brute',n:'Brutamontes de Brasa',ab:'fire',k:5.5}],
 [{t:'frog',n:'Sapo Rei',ab:'pack',k:10},{t:'ghost',n:'Espectro Antigo',ab:'pack',k:14}]];
const SUBMIN={thrower:'goblin',slime:'slimeS',shield:'goblin',cart:'goblin',wolf:'wolf',brute:'goblin',salam:'salam',frog:'frog',ghost:'ghost'};
const DROPK=['goblin','goblin','goblin','spider','frog'];
/* onde entram nas ondas dos mundos atuais */
(()=>{const add=(w,n,mix,ev)=>{const wv=WAVESETS[w]&&WAVESETS[w][n];if(!wv)return;for(const k in mix)wv.mix[k]=(wv.mix[k]||0)+mix[k];if(ev)wv.ev.push(...ev);wv.ev.sort((a,b)=>a[0]-b[0])};
 add(0,2,{slime:.08},[[.8,'SUB',0]]);add(0,3,{slime:.08},[[.5,'cart',1]]);add(0,4,{slime:.06,sabot:.05,cart:.03},[[.4,'sabot',2],[.8,'SUB',1]]);
 add(1,1,{},[[.6,'cart',1]]);add(1,2,{sabot:.05},[[.5,'digger',1],[.8,'SUB',0]]);add(1,3,{cart:.04,digger:.02},[[.35,'totem',1]]);add(1,4,{sabot:.06},[[.3,'totem',1],[.55,'digger',1],[.8,'SUB',1]]);add(1,5,{cart:.04});
 add(2,1,{},[[.55,'carrier',1]]);add(2,2,{slime:.06},[[.4,'totem',1],[.8,'SUB',0]]);add(2,3,{carrier:.04},[[.5,'digger',1]]);add(2,4,{sabot:.05},[[.3,'carrier',1],[.5,'totem',1],[.8,'SUB',1]]);add(2,5,{carrier:.03});
 add(3,1,{ghost:.08});add(3,2,{ghost:.06,sabot:.05},[[.45,'digger',1],[.8,'SUB',0]]);add(3,3,{ghost:.06},[[.3,'carrier',1],[.6,'totem',1]]);add(3,4,{ghost:.08,sabot:.06,carrier:.03},[[.35,'digger',1],[.6,'digger',1],[.8,'SUB',1]]);add(3,5,{ghost:.05})})();

/* ---------- modelos procedurais ---------- */
const EG2={};
function foe2Geos(){if(EG2.ok)return;EG2.ok=1;
 EG2.frogBody=M([P(ICO(.55,1),'#5aa040',0,.42,0,0,0,0,1.15,.72,1.25),P(ICO(.42,1),'#e8e0a0',0,.3,.18,0,0,0,1,.6,1.05),P(ICO(.17,1),'#5aa040',.26,.78,.36),P(ICO(.17,1),'#5aa040',-.26,.78,.36),
  P(ICO(.12,1),'#f6f0c8',.28,.82,.45),P(ICO(.12,1),'#f6f0c8',-.28,.82,.45),P(BOX(.07,.12,.04),'#1a1418',.29,.83,.56),P(BOX(.07,.12,.04),'#1a1418',-.29,.83,.56),
  P(BOX(.62,.04,.06),'#2a3a1e',0,.48,.68),P(ICO(.06,0),'#2f6a2a',.18,.62,.22),P(ICO(.07,0),'#2f6a2a',-.22,.55,-.2),P(ICO(.05,0),'#2f6a2a',.05,.66,-.35)]);
 EG2.frogLeg=M([P(BOX(.2,.18,.5),'#4c8a36',0,.12,-.05,-.4),P(BOX(.18,.06,.36),'#4c8a36',0,.02,.22)]);
 EG2.frogArm=M([P(BOX(.12,.3,.12),'#4c8a36',0,.15,0,.25),P(BOX(.2,.05,.18),'#4c8a36',0,0,.06)]);
 EG2.tongue=M([P(CYL(.05,.05,1,6),'#e8607a',0,.5,0),P(ICO(.1,0),'#e8607a',0,1,0)]);
 const carv=(y,c,c2)=>[P(BOX(.9,.8,.9),c,0,y,0),P(BOX(.95,.08,.95),c2,0,y+.4,0),P(BOX(.22,.16,.06),'#f6e8c8',.2,y+.12,.46),P(BOX(.22,.16,.06),'#f6e8c8',-.2,y+.12,.46),
  P(BOX(.1,.1,.08),'#1a1418',.2,y+.1,.5),P(BOX(.1,.1,.08),'#1a1418',-.2,y+.1,.5),P(BOX(.5,.1,.08),'#1a1418',0,y-.2,.47)];
 EG2.totem=M([...carv(.4,'#a0603a','#5a3a24'),...carv(1.2,'#c87a3a','#6a3a20'),...carv(2,'#d8a040','#7a4a20'),P(CONE(.16,.4,4),'#e8c040',0,1.95,.6,Math.PI/2),
  P(BOX(1.9,.18,.3),'#7a4a2a',0,2.35,0),P(BOX(.5,.4,.32),'#3fa0d8',.95,2.4,0,0,0,.3),P(BOX(.5,.4,.32),'#3fa0d8',-.95,2.4,0,0,0,-.3),P(CYL(.55,.7,.2,8),'#6a5a4a',0,0,0)]);
 EG2.totemGem=M([P(ICO(.32,0),'#7ff0ff',0,2.95,0)]);
 const rg=new THREE.RingGeometry(.94,1,48);rg.rotateX(-Math.PI/2);EG2.ring=rg;
 EG2.cart=M([P(BOX(1.7,.7,1.05),'#6b4a30',0,.75,0),P(BOX(1.78,.1,1.12),'#3a3f48',0,1.12,0),P(BOX(1.78,.1,1.12),'#3a3f48',0,.45,0),P(BOX(1.5,.06,.85),'#3a2a1e',0,1.06,0),
  P(BOX(.12,.75,1.1),'#3a3f48',.8,.75,0),P(BOX(.12,.75,1.1),'#3a3f48',-.8,.75,0),P(BOX(.4,.06,.2),'#c8901a',.5,.9,.54),P(BOX(.4,.06,.2),'#c8901a',-.5,.9,.54)]);
 EG2.cwheel=M([P(CYL(.24,.24,.1,10),'#2e3036',0,0,0,Math.PI/2),P(CYL(.08,.08,.12,6),'#8a8f99',0,0,0,Math.PI/2)]);
 EG2.bubble=new THREE.IcosahedronGeometry(1,2);
 EG2.bubM=new THREE.MeshBasicMaterial({color:0x7ff0ff,transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending});
 EG2.ringM=new THREE.MeshBasicMaterial({color:0x7ff0ff,transparent:true,opacity:.35,depthWrite:false});
 EG2.hat=M([P(CONE(.42,1.1,10),'#3a2050',0,.55,0,-.18),P(CYL(.72,.72,.06,14),'#3a2050',0,0,0),P(CYL(.44,.44,.12,12),'#7ad04a',0,.1,0),P(BOX(.16,.16,.06),'#ffd04a',0,.1,.44)]);
 EG.bould.potion=M([P(ICO(.34,1),'#7ad04a'),P(CYL(.1,.12,.25,6),'#c8e8b0',0,.38,0),P(CYL(.12,.12,.08,6),'#8a5a34',0,.52,0)])}
function foe2Model(type){foe2Geos();if(type==='raider')return raiderModel();
 if(type==='frog'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const b=mesh(EG2.frogBody);body.add(b);const legs=[],arms=[];
  for(const s of[-1,1]){const l=mesh(EG2.frogLeg);l.position.set(s*.42,.05,-.32);body.add(l);legs.push(l);const a=mesh(EG2.frogArm);a.position.set(s*.32,.05,.42);body.add(a);arms.push(a)}
  const tg=mesh(EG2.tongue,MAT.ch,false);tg.position.set(0,.5,.6);tg.rotation.x=Math.PI/2;tg.visible=false;root.add(tg);
  return{root,body,meshes:[b,...legs,...arms],legs,arms,tongue:tg,frog:1}}
 if(type==='totem'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const b=mesh(EG2.totem),gm=mesh(EG2.totemGem,MAT.glow,false);body.add(b,gm);
  const ring=new THREE.Mesh(EG2.ring,EG2.ringM);ring.position.y=.12;ring.scale.setScalar(.01);ring.renderOrder=3;root.add(ring);const h=halo(2.4);h.position.y=2.95;body.add(h);
  return{root,body,meshes:[b],gem:gm,ring}}
 if(type==='cart'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const c=mesh(EG2.cart);body.add(c);const wh=[];
  for(const x of[-.55,.55])for(const z of[-.56,.56]){const w=mesh(EG2.cwheel);w.position.set(x,.26,z);body.add(w);wh.push(w)}
  const meshes=[c,...wh];const m={root,body,meshes,wheels:wh,mk:{},cfg:{kind:'cart'}};
  if(AS.chars.goblin){const r=glModel('goblin');r.root.position.set(.1,.55,0);r.root.rotation.y=Math.PI/2;body.add(r.root);meshes.push(...r.meshes);m.rider=r}
  body.rotation.y=-Math.PI/2;return m}
 return null}
function foe2Anim(e,dt){const m=e.m;
 if(m.frog){const hop=e.state==='run'?Math.max(0,Math.sin(e.ph*.55)):0;m.body.position.y=hop*.55;m.legs.forEach(l=>l.rotation.x=-hop*1.1);m.arms.forEach(a=>a.rotation.x=hop*.6);
  m.body.rotation.x=e.swing>0?-.25*Math.sin(e.swing*Math.PI):-hop*.2;return true}
 if(m.gem){m.gem.rotation.y+=dt*1.6;m.gem.position.y=Math.sin(G.clock*2.2)*.12;m.ring.material.opacity=.22+.12*Math.sin(G.clock*3);return true}
 if(m.wheels){for(const w of m.wheels)w.rotation.z-=dt*(e.cv||0)/.24;if(m.rider){const r=m.rider;if(e.swing>.97&&r.gl.acts.att&&e._sw!==e.atkN){e._sw=e.atkN;glPlay(r,'att',.08,1.4)}else if(e.swing<=0&&r.gl.cur!=='idle')glPlay(r,r.gl.acts.idle?'idle':'run',.2);r.gl.mixer.update(dt)}
  m.body.position.y=Math.abs(Math.sin(G.clock*14+e.ph))*.04*Math.min(1,(e.cv||0)/4);return true}
 return false}

/* ---------- luz e fantasmas ---------- */
function ghostLit(e){if(e.markT>0)return true;const R=ltRad()+(LT.isDark?0:2.5),R2=R*R;for(const c of G.cars){const dx=e.x-c.cx,dz=e.z-c.cz;if(dx*dx+dz*dz<R2)return true}
 const F=LT.cf,dx=e.x-F.x,dz=e.z-F.z,d=Math.hypot(dx,dz);return d<F.r*1.05&&(dx*F.dx+dz*F.dz)>(F.cos-.06)*d}
function ghostMats(m){for(const mm of m.meshes)for(const c of mm.children.slice())if(c.userData.noOut)mm.remove(c);for(const mm of m.meshes){const o=mm.userData.mat,c=o.clone();c.transparent=true;c.opacity=.3;c.depthWrite=false;c.color=new THREE.Color('#d8f6ff');if(c.emissive)c.emissive=new THREE.Color('#2a5a6a');mm.userData.mat=c;mm.material=c;mm.castShadow=false}}

/* ---------- criação ---------- */
function foe2Init(e,o){const d=e.d,t=e.type;e.x2=1;
 const place=(s,lat)=>{const p=tpos(s,{});e.s=s;e.x=p.x-p.tz*lat;e.z=p.z+p.tx*lat;e.y=heightAt(e.x,e.z);e.m.root.position.set(e.x,e.y,e.z);return p};
 const detNear=s=>W.dOn&&s>W.dOn.A-70&&s<W.dOn.B+10;
 if(t==='digger'){const s=G.s+R(40,50);if(s>W.st[G.ns]-26||detNear(s)||G.block)return false;const p=place(s,0);e.state='burrow';e.dig=2.4;e.m.root.visible=false;e.face=Math.atan2(-p.tx,-p.tz);
  mark(e.x,e.z,2.4,2.4,'#c98a4a',()=>{});warn('Algo cava debaixo do trilho!');sfx('crumble',0,e.x,e.z);return true}
 if(t==='totem'){let ok=0;for(let k=0;k<6&&!ok;k++){const s=G.s+R(38,56),lat=(Math.random()<.5?-1:1)*R(5,8.5);if(s>W.st[G.ns]-20||detNear(s))continue;place(s,lat);if(!blockedAt(e.x,e.z))ok=1}
  if(!ok)return false;if(e.m.ring)e.m.ring.scale.setScalar(9);e.state='static';e.face=R(0,TAU);e.m.root.rotation.y=e.face;e.m.root.position.y-=2.4;e.rise=0;dust(e.x,e.y,e.z,12,'#8a6a4a',3);return true}
 if(t==='cart'||t==='raider'){if(onDet()||G.v<1)return false;e.side=o.side||(Math.random()<.5?-1:1);e.lat=t==='raider'?0:e.side*R(6.5,8);e.cs=G.s-trainLen()-(t==='raider'?48:R(14,22));if(t==='raider'){e.car=G.cars.length-1;e.along=0;e.cv=G.v;place(e.cs,0);e.state='cart';return true}e.car=Math.random()*G.cars.length|0;e.along=R(-1,1);e.cv=G.v;place(e.cs,e.lat);e.state='cart';return true}
 if(t==='sabot'){const ks=G.cars.map((c,k)=>k).filter(k=>G.cars[k].slots.some(s=>s.tur&&!s.jam));if(ks.length)e.car=pick(ks);e.slotLat=.9*TS;return true}
 if(t==='ghost'){ghostMats(e.m);e.lit=false;return true}
 return true}
/* ---------- comportamento por quadro (devolve true quando já cuidou de tudo) ---------- */
function foe2Pre(e,dt){const d=e.d,m=e.m,t=e.type;
 if(e.sub)subTick(e,dt);
 if(t==='ghost'){const lit=ghostLit(e);e.lit=lit;const op=lit?.85:.22;for(const mm of m.meshes){const mt=mm.userData.mat;mt.opacity+=(op-mt.opacity)*damp(8,dt)}
  if(lit&&!e.wasLit&&e.wasLit!==undefined)sparks(e.x,e.y+1,e.z,4,'#d8f6ff');e.wasLit=lit;if(Math.random()<dt*4)PF.emit(e.x+R(-.3,.3),e.y+R(.3,1.3),e.z+R(-.3,.3),0,R(.2,.6),0,.7,.12,0,'#bfefff',{drag:1});return false}
 if(t==='sabot'){if(e.state==='latch'){const sl=e.sl;if(!sl||!sl.tur||G.state!=='play'){if(sl)sl.jam=null;e.sl=null;e.state='run';return false}
   sl.anchor.getWorldPosition(_v);e.x=_v.x+sl.car.nx*.35;e.z=_v.z+sl.car.nz*.35;e.y=_v.y+.15;e.face=Math.atan2(sl.car.fx,sl.car.fz);m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=e.face;
   if(Math.random()<dt*8)sparks(_v.x,_v.y+.4,_v.z,1,'#ffd04a');e.atkT-=dt;if(e.atkT<=0){e.atkT=d.rate;e.swing=1;e.atkN++;hurtTrain(d.dmg*dmgMul(),sl.car);sfx('clank',.2,e.x,e.z,.6)}
   animEnemy(e,dt,0);return true}
  if(e.state==='att'&&e.stun<=0){const c=G.cars[Math.min(e.car,G.cars.length-1)],sl=c.slots.find(s=>s.tur&&!s.jam);if(sl){sl.jam=e;e.sl=sl;e.state='latch';e.atkT=.6;sfx('clank',0,e.x,e.z);warn('Sabotador travou uma torre!');return true}}
  return false}
 if(t==='digger'){if(e.state==='burrow'){e.dig-=dt;if(Math.random()<dt*14)dust(e.x+R(-1,1),e.y,e.z+R(-1,1),1,'#8a6a4a',1.6);
   if(e.dig<=0){e.state='static';e.up=0;m.root.visible=true;m.root.position.set(e.x,e.y-2.6,e.z);m.root.rotation.y=e.face;dust(e.x,e.y,e.z,22,'#8a6a4a',5);explosion(e.x,e.y,e.z,1.6,false);sfx('slam',0,e.x,e.z);sfx('roar',0,e.x,e.z)}return true}
  if(e.frz>0)e.frz-=dt;e.up=Math.min(1,(e.up||0)+dt*1.6);m.root.position.set(e.x,e.y-2.6*(1-ez(e.up)),e.z);animEnemy(e,dt,0);
  const c0=G.cars[0];if(e.up>=1&&Math.hypot(c0.cx-e.x,c0.cz-e.z)<2.6+d.r){hurtTrain(d.dmg*dmgMul()*(e.sub?1.6:1),c0);explosion(e.x,e.y+1,e.z,2.6,false);sfx('boom',0,e.x,e.z);G.v*=.25;warn('O escavador acertou o trem!');e.gm=0;e.noGold=1;killEnemy(e)}
  if(tposS(e)<G.s-trainLen()-20)e.remove=true;return true}
 if(t==='totem'){e.rise=Math.min(1,(e.rise||0)+dt*1.2);m.root.position.set(e.x,e.y-2.4*(1-ez(e.rise)),e.z);animEnemy(e,dt,0);
  const R2=81;for(const o of G.enemies){if(o===e||o.dead||o.d.boss||o.type==='totem'||o.d.stat)continue;const dx=o.x-e.x,dz=o.z-e.z;if(dx*dx+dz*dz<R2)o.shd=.3}
  if(tposS(e)<G.s-trainLen()-25)e.remove=true;return true}
 if(t==='cart'||t==='raider'){if(e.frz>0){e.frz-=dt;e.cv=0;m.root.position.set(e.x,e.y,e.z);return true}
  const c=G.cars[Math.min(e.car,G.cars.length-1)],des=t==='raider'?sBack(G.s,trainLen())-(e.mad?6.5:8.5):sBack(G.s,c.off)+e.along;let v;
  if(e.state==='flee'){v=Math.max(0,G.v-6);e.fleeT=(e.fleeT||0)+dt;if(e.fleeT>3)e.remove=true}else{const gap=des-e.cs;v=G.v+clamp(gap*1.1,-5,7.5)*(e.stun>0?.2:1)*(1-e.slow*.5)}
  e.cv+=(v-e.cv)*damp(3,dt);e.cs+=Math.max(0,e.cv)*dt;const p=tpos(e.cs,{}),ox=e.x,oz=e.z;e.x=p.x-p.tz*e.lat;e.z=p.z+p.tx*e.lat;e.y=t==='raider'?p.y+RAILY:Math.max(heightAt(e.x,e.z),typeof WATERY==='number'?WATERY:-99);
  e.vx=(e.x-ox)/dt;e.vz=(e.z-oz)/dt;e.face=Math.atan2(p.tx,p.tz);m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=lerp(m.root.rotation.y,m.root.rotation.y+angDiff(m.root.rotation.y,e.face),damp(10,dt));
  if(e.cv>2&&Math.random()<dt*10)dust(e.x-p.tx*.9,e.y,e.z-p.tz*.9,1,'#b9a080',1);
  if(e.state!=='flee'&&Math.abs(des-e.cs)<6&&e.stun<=0){e.atkT-=dt;if(e.atkT<=0){e.atkT=d.rate*(e.rateM||1)*R(.85,1.15);e.swing=1;e.atkN++;enemyThrow(e,t==='raider'?'boulder':'rock')}}
  if(e.swing>0)e.swing=Math.max(0,e.swing-dt*3);animEnemy(e,dt,0);
  if(e.cs<G.s-trainLen()-70)e.remove=true;return true}
 return false}
function foe2Atk(e,c){const d=e.d;
 if(d.atk2==='tongue'){const m=e.m;if(m.tongue){const dx=c.cx-e.x,dz=c.cz-e.z,dy=c.cy+.6-(e.y+.5),L=Math.hypot(dx,dy,dz);m.tongue.visible=true;m.tongue.scale.set(1,L/(e.d.sc||1),1);
   m.tongue.rotation.set(Math.PI/2-Math.atan2(dy,Math.hypot(dx,dz)),0,0);setTimeout(()=>{if(m.tongue)m.tongue.visible=false},320)}
  hurtTrain(d.dmg*dmgMul()*(e.elite?1.4:1)*(e.sub?1.8:1),c);G.slowT=Math.max(G.slowT||0,1.8);sfx('hiss',.3,e.x,e.z,.7);popNum(c.cx,c.cy+2.6,c.cz,'preso!','small');return}
 if(d.atk2==='drop'){const k=DROPK[Math.min(G.wi,DROPK.length-1)]||'goblin';sfx('throw',.2,e.x,e.z);for(let j=0;j<2;j++){const o=spawnEnemy(k,{side:e.side,noElite:1});if(!o)continue;
   o.x=e.x+R(-1,1);o.z=e.z+R(-1,1);o.y=e.y-1;o.state='air';o.vy=1;o.kx=R(-1.5,1.5);o.kz=R(-1.5,1.5);o.gm=.5;o.m.root.position.set(o.x,o.y,o.z)}return}}
function foe2Kill(e){const d=e.d;
 if(e.sl){e.sl.jam=null;e.sl=null}
 if(d.split&&!e.noGold){const n=e.sub?6:2;for(let k=0;k<n;k++){const o=spawnEnemy(d.split,{side:e.side,noElite:1});if(!o)continue;const a=k/n*TAU;o.x=e.x+Math.cos(a)*.9;o.z=e.z+Math.sin(a)*.9;o.state='air';o.y=e.y+.4;o.vy=R(4,7);o.kx=Math.cos(a)*2.5;o.kz=Math.sin(a)*2.5;o.m.root.position.set(o.x,o.y,o.z)}
  for(let k=0;k<12;k++)PF.emit(e.x,e.y+.5,e.z,R(-3,3),R(2,6),R(-3,3),R(.4,.7),R(.12,.2),0,pick(['#74c94a','#a8e870']),{grav:14})}
 if(e.bub){e.m.root.remove(e.bub);e.bub=null}
 if(e.type==='totem'||e.type==='digger'){e.vx=e.vz=0;e.vy=0;sfx('crumble',0,e.x,e.z);for(let k=0;k<4;k++)dust(e.x+R(-1,1),e.y,e.z+R(-1,1),6,'#a9a39a',4)}
 if(e.sub){const S=e.sub;if(G.sub===e){G.sub=null;if(!G.boss)showBoss(false)}PROF.st.sub=(PROF.st.sub||0)+1;pepGive(2,'Subchefe derrotado');banner(S.n+' caiu!','Baú de recompensa no trilho');explosion(e.x,e.y+1,e.z,3,false);
  coinBurst(e.x,e.y+1,e.z,e.d.gold*goldMul()*10,16);dropCrate(e.x,e.y+3,e.z);sfx('chest',0,e.x,e.z);musMode(G.boss?'boss':'action')}}
/* escudo do totem: bolha nos inimigos protegidos */
function foe2Shield(e,dt){if(e.shd>0){e.shd-=dt;if(!e.bub){foe2Geos();const b=new THREE.Mesh(EG2.bubble,EG2.bubM);b.renderOrder=3;const r=(e.d.r+.55)/(e.d.sc||1);b.scale.set(r,r*1.25,r);b.position.y=r*.9;e.m.root.add(b);e.bub=b}
  e.bub.visible=true;e.bub.rotation.y+=dt}else if(e.bub)e.bub.visible=false}

/* ---------- subchefes ---------- */
function spawnSub(i){const L=SUBS[G.wi]||SUBS[0],S=L[i%L.length];if(G.sub||G.boss)return;let e=spawnEnemy(S.t,{side:Math.random()<.5?-1:1,noElite:1});
 if(!e&&S.t==='cart')e=spawnEnemy(S.t,{side:1,noElite:1});if(!e)e=spawnEnemy('brute',{noElite:1});if(!e)return;makeSub(e,S)}
function makeSub(e,S){e.sub=S;e.x2=1;e.hp*=S.k;e.max*=S.k;e.m.root.scale.multiplyScalar(S.t==='cart'?1.3:1.7);e.slotLat+=.6;e.subT=6;e.d=Object.assign({},e.d,{r:e.d.r*1.5,gold:e.d.gold*1.4});
 if(S.ab==='gun')e.rateM=.4;const a=mesh(EG.auraR,MAT.glow,false);a.position.y=.12;e.m.root.add(a);e.m.aura=a;
 G.sub=e;showBoss(true,S.n,e);banner('Subchefe: '+S.n,'Derrube-o para ganhar um baú');sfx('roar',0,e.x,e.z);sfx('warn')}
function subTick(e,dt){const S=e.sub;if(e.state==='flee'||e.dead)return;if(!e.mad&&e.hp<e.max*.5){e.mad=1;e.spdM=(e.spdM||1)*1.2;e.rateM=(e.rateM||1)*.75;warn(S.n+' ficou furioso!');sfx('roar',0,e.x,e.z)}
 if(Math.random()<dt*8)PF.emit(e.x+R(-1,1),e.y+R(.4,2.4),e.z+R(-1,1),0,R(1,2.5),0,R(.4,.7),R(.1,.18),0,pick(['#ff5a3a','#ffb84a']),{drag:1,grav:-1});
 const c0=G.cars[0];if(Math.hypot(e.x-c0.cx,e.z-c0.cz)>30)return;e.subT-=dt;if(e.subT>0)return;e.subT=(e.mad?6:8)-G.wi*.3;const dm=e.d.dmg*dmgMul();
 const marks=(n,r,col,k,fx)=>{for(let j=0;j<n;j++){const c=G.cars[j%G.cars.length],p=carAhead(c,1.3+j*.1),x=p.x+R(-1.4,1.4),z=p.z+R(-1.4,1.4);
   mark(x,z,r,1.3+j*.1,col,kk=>{const y=heightAt(kk.x,kk.z);fx(kk.x,y,kk.z);for(const cc of carsNear(kk.x,kk.z,r))hurtTrain(dm*k,cc)})}};
 if(S.ab==='raid'){raidAb(e,S,marks);return}
 if(S.ab==='volley'){warn(S.n+': chuva de pedras!');e.swing=1;marks(e.mad?4:3,2.2,'#d8a060',2.2,(x,y,z)=>{dust(x,y,z,10,'#a9a39a',4);sfx('crumble',.1,x,z)});sfx('throw',0,e.x,e.z)}
 else if(S.ab==='slam'){warn(S.n+': pancada!');e.swing=1;marks(e.mad?3:2,3,'#ffc48a',1.6,(x,y,z)=>{dust(x,y,z,14,'#9aa0aa',5);fxRing(x,y,z,3.4,'#ffc48a',.5);sfx('slam',.1,x,z)})}
 else if(S.ab==='fire'){warn(S.n+': chamas!');marks(e.mad?4:3,2.4,'#ff6a2a',1.3,(x,y,z)=>{explosion(x,y+.3,z,2.2,false);sfx('boom',.1,x,z)})}
 else if(S.ab==='pack'||S.ab==='split'||S.ab==='gun'){const k=SUBMIN[S.t]||'goblin',n=S.ab==='gun'?2:e.mad?4:3;warn(S.n+' chamou reforços!');for(let j=0;j<n;j++)spawnEnemy(k,{side:e.side,ds:R(-5,5),noElite:1});if(S.t==='wolf')sfx('howl',0,e.x,e.z);else sfx('roar',.3,e.x,e.z)}}

/* ---------- golpes da Bruxa do Brejo ---------- */
function witchSpecial(e,d){const n=e.phase===2?5:3;e.swing=1;
 for(let k=0;k<n;k++){const c=G.cars[k%G.cars.length],p=carAhead(c,1.5),x=p.x+R(-1.6,1.6),z=p.z+R(-1.6,1.6);
  mark(x,z,2.5,1.5+k*.08,'#9cff6a',kk=>{const y=heightAt(kk.x,kk.z);for(let q=0;q<16;q++)PF.emit(kk.x+R(-1,1),y+.3,kk.z+R(-1,1),R(-2,2),R(2,5),R(-2,2),R(.6,1),R(.16,.28),0,pick(['#9cff6a','#5ad04a','#d8ffb0']),{grav:6,drag:1});
   softSmoke(kk.x,y+.4,kk.z,5,1.4,'#6ab84a',.55,1.6);sfx('splash',.1,kk.x,kk.z,.8);for(const cc of carsNear(kk.x,kk.z,2.5))hurtTrain(d.dmg*.4*dmgMul(),cc)});
  const m=mesh(EG.bould.potion);scene.add(m);G.proj.push({kind:'fx',m,x0:e.x,y0:e.y+4,z0:e.z,x1:x,y1:heightAt(x,z)+.4,z1:z,t:0,T:1.5+k*.08,h:6})}
 sfx('throw',0,e.x,e.z);
 if(e.phase===2){const ts=G.slots.filter(s=>s.tur&&!s.jam);for(let k=0;k<2&&ts.length;k++){const s=ts.splice(Math.random()*ts.length|0,1)[0];s.jam={curse:4};s.anchor.getWorldPosition(_v);fxRing(_v.x,_v.y-1.4,_v.z,1.6,'#b06aff',.6)}
  warn('A bruxa amaldiçoou suas torres!');for(let k=0;k<3;k++)spawnEnemy('ghost',{side:k%2?1:-1,ds:R(-5,5),noElite:1})}}
/* torre travada (sabotador ou maldição) */
function jamTick(sl,dt){const j=sl.jam;if(j.curse!==undefined){j.curse-=dt;if(j.curse<=0){sl.jam=null;return}}else if(j.dead||j.remove){sl.jam=null;return}
 if(Math.random()<dt*6){sl.anchor.getWorldPosition(_tw);PF.emit(_tw.x+R(-.3,.3),_tw.y+R(.2,.8),_tw.z+R(-.3,.3),0,R(.5,1.2),0,.5,.12,0,j.curse!==undefined?'#b06aff':'#ffd04a',{drag:1})}}
function jamClear(){for(const s of G.slots)s.jam=null}
/* ================= v13: mundo 5, Pântano Assombrado ================= */
WAVESETS.push([null,
 {mix:{frog:.32,slime:.28,bat:.2,ghost:.12,spider:.08},ev:[[.4,'frog',3],[.75,'ghost',4]]},
 {mix:{frog:.28,ghost:.2,slime:.2,spider:.16,shaman:.05,bat:.11},ev:[[.35,'totem',1],[.6,'spider',8],[.8,'SUB',0]]},
 {mix:{frog:.27,ghost:.22,slime:.15,brute:.04,bat:.11,carrier:.03,spider:.18},ev:[[.3,'carrier',1],[.55,'ELITE','frog'],[.7,'brute',2]]},
 {mix:{frog:.25,ghost:.25,slime:.14,shaman:.06,spider:.16,sabot:.06,bat:.08},ev:[[.3,'totem',1],[.5,'ELITE','slime'],[.65,'carrier',1],[.8,'SUB',1]]},
 {mix:{frog:.3,ghost:.25,slime:.15,bat:.15,spider:.15},ev:[[.28,'BOSS',1]]}]);
WHP0.push(2.15);GOLDM.push(1.2);START_GOLD.push(500);DMGM0.push(1.6);WRATE0.push(1.36);
AMBUSH.push(['frog','ghost','slime']);
TIPS.push(['Saindo da Forja Antiga para o Pântano Assombrado. Aqui é sempre noite: compre luzes!','Fantasmas só levam dano dentro da luz. Lampiões, farol e o Sinalizador revelam todos.',
 'Sapos-boi prendem o trem com a língua e deixam tudo mais lento. Derrube-os de longe.','Gosmas se dividem ao estourar. Fogo e Tesla limpam o brejo rápido.','A Bruxa do Brejo amaldiçoa torres e chama fantasmas. Leve o Sinalizador!']);
ELITEOK.push('frog','slime','ghost');

/* ---------- sinalizador: foguete de luz que revela os inimigos ---------- */
let FLR=null;
function flrFire(T,i){const c=trainCenter();G.flrT=T.dur[i];G.flrR=T.rad[i];G.flrY=0;
 if(!FLR){const g=new THREE.Group(),core=mesh(M([P(ICO(.22,1),'#fff6d0')]),MAT.glow,false),h=halo(7);g.add(core,h);g.h=h;scene.add(g);FLR=g}
 FLR.visible=true;FLR.position.set(c.x,c.y+2,c.z);sfx('throw',0,c.x,c.z);sfx('airstrike',.2,c.x,c.z,.6);warn('Sinalizador: tudo à vista!');
 for(const e of G.enemies){if(e.dead)continue;if(Math.hypot(e.x-c.x,e.z-c.z)<G.flrR){e.markT=Math.max(e.markT||0,1.5);if(e.d.ghost){e.lit=true;hurtEnemy(e,35+15*i,false,'flr')}}}
 fxRing(c.x,c.y,c.z,G.flrR,'#fff1c0',.9)}
function flrTick(dt){G.flrT-=dt;const c=trainCenter();G.flrY=Math.min(1,G.flrY+dt*1.5);
 if(FLR){FLR.position.set(c.x,c.y+2+10*ez(G.flrY),c.z);const k=G.flrT<1.2?Math.max(0,G.flrT/1.2):1;FLR.h.scale.setScalar((6+Math.sin(G.clock*23)*.6)*k+.01);FLR.visible=G.flrT>0;
  if(Math.random()<dt*20)PF.emit(FLR.position.x+R(-.2,.2),FLR.position.y,FLR.position.z+R(-.2,.2),R(-1,1),R(-2,0),R(-1,1),R(.6,1.1),R(.08,.14),0,pick(['#fff1c0','#ffd27a','#ffb84a']),{grav:4})}
 const R2=(G.flrR||24)**2;for(const e of G.enemies){if(e.dead)continue;const dx=e.x-c.x,dz=e.z-c.z;if(dx*dx+dz*dz<R2)e.markT=Math.max(e.markT||0,.35)}
 if(G.flrT<=0&&FLR){FLR.visible=false}}
/* ================= v14: especialização das torres =================
 No nível 3 cada torre escolhe um de dois caminhos. Nível 4 = caminho A, nível 5 = caminho B:
 assim a tupla [tipo,nível,mira] continua a mesma em salvar, vagões e restaurar. */
const SPEC={
 gat:[{name:'Rotativa',sp:'rot',desc:'Seis canos que esquentam: quanto mais tempo atirando, mais rápido ela fica.',range:17,dmg:9,rate:8.5,heat:.7},
      {name:'Antiaérea',sp:'aa',desc:'Rajadas que explodem no ar: dano em área nos voadores e o dobro de dano neles.',range:22,dmg:20,rate:3.4,flak:2,air:2}],
 can:[{name:'Obus Pesado',sp:'obus',desc:'Bala enorme que arremessa os inimigos pelos ares.',range:21,dmg:240,rate:.6,splash:4.6,knock:1},
      {name:'Fragmentação',sp:'frag',desc:'A bala se parte em cinco bombinhas que cobrem uma área grande.',range:20,dmg:110,rate:.75,splash:3.6,frag:5,fdmg:18}],
 fla:[{name:'Napalm',sp:'nap',desc:'Deixa poças de fogo no chão que queimam quem passar por elas.',range:9.5,dmg:100,rate:0,burn:16,pool:1},
      {name:'Maçarico Azul',sp:'blue',desc:'Chama azul de longo alcance, tão quente que queima até bicho de lava.',range:12,dmg:125,rate:0,burn:14,cone:.9}],
 tes:[{name:'Tempestade',sp:'storm',desc:'O raio salta entre até dez inimigos, mesmo afastados.',range:15,dmg:40,rate:1.6,chain:10,hop:8.5},
      {name:'Raio Concentrado',sp:'arc',desc:'Um raio só, fortíssimo, que paralisa o alvo. Ótimo contra chefes.',range:17,dmg:330,rate:1,chain:1,stun:1.1,bossM:1.4}],
 bal:[{name:'Balista Tripla',sp:'tri',desc:'Dispara três virotes em leque, cada um atravessando a fila.',range:22,dmg:100,rate:.8,pierce:6,multi:3},
      {name:'Arpão',sp:'arp',desc:'Arpão gigante que prende o alvo no lugar. Dano extra em bichos grandes.',range:25,dmg:420,rate:.55,pierce:3,stun:1.4,bigM:1.5}],
 gel:[{name:'Nevasca',sp:'nev',desc:'Névoa maior e mais fria. De tempos em tempos congela todo mundo em volta.',range:14,dmg:30,rate:2,slow:.65,pulse:5,frz:1.4},
      {name:'Cristal',sp:'cri',desc:'Deixa os inimigos quebradiços: quem estiver na névoa leva 40% a mais de dano de tudo. Também atira lascas de gelo.',range:11.5,dmg:16,rate:2,slow:.55,brit:1.4,shard:50}],
 mor:[{name:'Bombardeio',sp:'salvo',desc:'Três granadas de uma vez, espalhadas em volta do alvo.',range:33,min:7,dmg:120,rate:.42,splash:4.5,salvo:3},
      {name:'Incendiário',sp:'inc',desc:'A granada deixa um campo de fogo que queima por alguns segundos.',range:32,min:7,dmg:150,rate:.45,splash:5,pool:1}],
};
/* o trem cresceu (TS), então o alcance acompanha: toda torre alcança quem ataca o vagão vizinho */
const RNG_K=r=>Math.round((r*1.25+3)*10)/10;
for(const k in TTYPES)for(const L of TTYPES[k].lv)L.range=RNG_K(L.range);
for(const k in SPEC)for(const L of SPEC[k])L.range=RNG_K(L.range);
/* com mais alcance as torres atiram por mais tempo: dano 15% menor compensa */
const DMG_K=.85;for(const L of [...Object.values(TTYPES).flatMap(t=>t.lv),...Object.values(SPEC).flat()]){if(L.dmg)L.dmg=Math.round(L.dmg*DMG_K*10)/10;if(L.fdmg)L.fdmg=Math.round(L.fdmg*DMG_K*10)/10;if(L.burn)L.burn=Math.round(L.burn*DMG_K*10)/10}
for(const k in SPEC)TTYPES[k].lv.push(...SPEC[k]);
const specCost=t=>Math.round(TTYPES[t].cost*2.4*discM());
const specName=t=>t.lvl>3?TTYPES[t.type].lv[t.lvl-1].name:TTYPES[t.type].name;
/* linhas extras de estatística */
function specEx(type,L){const r=[];
 if(L.heat)r.push(['Aquece','+'+Math.round(L.heat*100)+'%']);if(L.air)r.push(['Voadores','×'+L.air]);
 if(L.splash)r.push(['Área',L.splash]);if(L.knock)r.push(['Arremessa','sim']);if(L.frag)r.push(['Bombinhas',L.frag]);
 if(L.burn)r.push(['Queima',L.burn+'/s']);if(L.pool)r.push(['Fogo no chão','sim']);if(L.sp==='blue')r.push(['Bicho de lava','queima']);
 if(L.chain>1)r.push(['Alvos',L.chain]);if(L.stun)r.push(['Paralisa',L.stun+'s']);if(L.bossM)r.push(['Chefes','×'+L.bossM]);
 if(L.multi)r.push(['Virotes',L.multi]);if(L.pierce)r.push(['Perfura',L.pierce]);if(L.bigM)r.push(['Grandes','×'+L.bigM]);
 if(L.slow)r.push(['Lentidão',Math.round(L.slow*100)+'%']);if(L.pulse)r.push(['Congela','a cada '+L.pulse+'s']);if(L.brit)r.push(['Quebradiço','+40%']);
 if(L.salvo)r.push(['Granadas',L.salvo]);if(L.min)r.push(['Mín.',L.min]);return r}

/* ---------- visual: peças extras na torre ---------- */
function specDress(T,type,v,head,g){const col=v===1?'#f0a030':'#3a8fe0',PI=Math.PI;
 g.add(mesh(M([P(TOR(.5,.05),col,0,.27,0,PI/2),P(ICO(.09,0),col,0,.19,.52)])));
 head.scale.multiplyScalar(1.08);const add=a=>head.add(mesh(M(a))),glow=a=>{const m=mesh(M(a),MAT.glow,false);head.add(m);return m};
 if(type==='gat'){if(v===1){add([P(CYL(.24,.24,.3,12),'#3a3f48',-.05,.45,.44,PI/2),P(TOR(.24,.03),BRASS,-.05,.45,.32),P(TOR(.24,.03),BRASS,-.05,.45,.56),P(BOX(.14,.08,.3),'#c8a040',.15,.42,.32)])}
  else{add([P(CYL(.03,.03,.36,5),IRON2,-.22,.88,0),P(CYL(.24,.06,.06,12),'#5a6470',-.22,1.1,0,0,0,PI*.3),P(ICO(.05,0),'#ff4a3a',-.22,1.12,0)]);T.dish=1}}
 if(type==='can'){if(v===1){add([P(CYL(.2,.25,1.05,10),'#2b3038',.78,.56,0,0,0,PI/2),P(BOX(.18,.32,.38),IRON2,1.36,.56,0),P(BOX(.4,.12,.66),IRON2,-.2,.62,0)])}
  else{add([P(TOR(.18,.035),'#c8a040',.65,.56,0,0,PI/2),P(TOR(.18,.035),'#c8a040',.95,.56,0,0,PI/2),P(TOR(.18,.035),'#c8a040',1.25,.56,0,0,PI/2),P(BOX(.32,.24,.3),'#6b5a3a',-.3,.36,.4),P(SPH(.07,6,4),'#3a3f48',-.3,.52,.36),P(SPH(.07,6,4),'#3a3f48',-.22,.52,.44)])}}
 if(type==='fla'){if(v===1){add([P(CYL(.22,.22,.6,10),'#2a2a2a',-.42,.66,0),P(TOR(.22,.04),'#ff7a2a',-.42,.78,0,PI/2),P(TOR(.22,.04),'#ff7a2a',-.42,.54,0,PI/2),P(CYL(.04,.04,.4,5),IRON2,-.2,.9,0,0,0,PI/2)])}
  else{add([P(CYL(.17,.17,.64,8),'#3a7ad8',-.15,.62,.22,0,0,PI/2),P(CYL(.17,.17,.64,8),'#3a7ad8',-.15,.62,-.22,0,0,PI/2),P(CYL(.06,.09,.55,8),'#9aaabb',1.1,.5,0,0,0,PI/2)]);
   glow([P(ICO(.09,0),'#6ab8ff',1.4,.5,0)]);if(T.pilot)T.pilot.visible=false;T.muz.position.x=1.4}}
 if(type==='tes'){if(v===1){add([P(TOR(.3,.04),BRASS,0,.5,0,PI/2),P(TOR(.26,.04),BRASS,0,.8,0,PI/2),...[0,1,2,3].map(k=>{const a=k*PI/2+.4;return P(CYL(.025,.04,.8,4),IRON2,Math.cos(a)*.42,.7,Math.sin(a)*.42)}),...[0,1,2,3].map(k=>{const a=k*PI/2+.4;return P(ICO(.05,0),'#7ff0ff',Math.cos(a)*.42,1.12,Math.sin(a)*.42)})]);if(T.orb)T.orb.scale.setScalar(1.3)}
  else{add([P(CYL(.1,.15,.7,8),'#5a3a7a',.42,1.1,0,0,0,PI/2),P(TOR(.13,.03),BRASS,.6,1.1,0,0,PI/2)]);glow([P(ICO(.08,0),'#d0a0ff',.8,1.1,0)]);T.muz.position.set(.82,1.1,0)}}
 if(type==='bal'){if(v===1){add([P(CYL(.03,.03,.95,4),IRON,.25,.66,.14,0,0,PI/2),P(CYL(.03,.03,.95,4),IRON,.25,.66,-.14,0,0,PI/2),P(CONE(.06,.18,4),'#c8ccd2',.8,.66,.14,0,0,-PI/2),P(CONE(.06,.18,4),'#c8ccd2',.8,.66,-.14,0,0,-PI/2),P(BOX(.3,.2,.5),'#6b4a2e',-.3,.66,0)])}
  else{add([P(CONE(.14,.38,6),'#e0e6ee',1.02,.68,0,0,0,-PI/2),P(CYL(.17,.17,.24,10),'#5a5f68',-.32,.74,0,PI/2),P(TOR(.17,.03),BRASS,-.32,.74,.12),P(TOR(.17,.03),BRASS,-.32,.74,-.12)])}}
 if(type==='gel'){if(v===1){glow([0,1,2].map(k=>P(BOX(.62,.06,.06),'#e8f6ff',0,1.38,0,0,k*PI/3,0)))}
  else{glow([0,1,2,3,4].map(k=>{const a=k/5*TAU;return P(CONE(.08,.42,5),'#8fe8ff',Math.cos(a)*.4,.85,Math.sin(a)*.4,Math.sin(a)*.35,0,-Math.cos(a)*.35)}))}}
 if(type==='mor'){if(v===1){add([P(CYL(.12,.15,.7,8),'#3a4a2a',.18,.68,.34,0,0,-.75),P(CYL(.12,.15,.7,8),'#3a4a2a',.18,.68,-.34,0,0,-.75),P(BOX(.5,.12,.9),IRON2,-.05,.36,0)])}
  else{add([P(TOR(.2,.04),'#c8382c',.4,.92,0,0,0,-.75+PI/2)]);glow([P(ICO(.07,0),'#ff8a3a',T.muz.position.x,T.muz.position.y+.05,0)])}}}

/* efeito ao escolher o caminho */
function specFx(sl){sl.anchor.getWorldPosition(_v);fxUpgrade(_v.x,_v.y+1.2,_v.z,sl.tur.lvl===4?'#ffc060':'#7ac0ff',true);const c=sl.tur.lvl===4?'#ffc060':'#7ac0ff';sparks(_v.x,_v.y+.8,_v.z,26,c);sparks(_v.x,_v.y+.8,_v.z,14,'#ffe08a');fxRing(_v.x,_v.y-.4,_v.z,2.6,c,.6);sfx('star');sfx('clank',0)}

/* ---------- poças de fogo (napalm e morteiro incendiário) ---------- */
const POOLG=new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2);
function firePool(x,z,r,life,dps){if(!G.pools)G.pools=[];if(G.pools.length>24){const o=G.pools.shift();scene.remove(o.m)}
 const m=new THREE.Mesh(POOLG,new THREE.MeshBasicMaterial({color:'#ff6a20',transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
 m.position.set(x,heightAt(x,z)+.12,z);m.scale.setScalar(r);m.renderOrder=3;scene.add(m);G.pools.push({m,x,z,r,life,L0:life,dps,tk:0})}
function poolTick(dt){const ps=G.pools;if(!ps||!ps.length)return;
 for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.life-=dt;const f=Math.min(1,(p.L0-p.life)*4,p.life/.6);p.m.material.opacity=.5*Math.max(0,f)*(.85+.15*Math.sin(G.clock*9+p.x));
  if(Math.random()<dt*p.r*7){const a=R(0,TAU),q=Math.sqrt(Math.random())*p.r,x=p.x+Math.cos(a)*q,z=p.z+Math.sin(a)*q;PF.emit(x,heightAt(x,z)+.2,z,0,R(1.5,3),0,R(.35,.6),R(.14,.24),R(.4,.7),pick(['#ff6a2a','#ffa53a','#ffd04a']),{drag:2,grav:-1.5})}
  p.tk-=dt;if(p.tk<=0&&G.state==='play'){p.tk=.25;for(const o of G.enemies){if(!targetable(o)||o.d.fly||o.d.lowp)continue;if(Math.hypot(o.x-p.x,o.z-p.z)>p.r+o.d.r*.5)continue;hurtEnemy(o,p.dps*.25,true,'fla');if(!o.d.fireImm&&!o.d.stat){o.burn=Math.max(o.burn||0,8);o.burnT=1.5}}}
  if(p.life<=0){scene.remove(p.m);p.m.material.dispose();ps.splice(i,1)}}}
function poolClear(){if(G.pools)for(const p of G.pools){scene.remove(p.m);p.m.material.dispose()}G.pools=[]}

/* bombinhas da fragmentação */
function fragBurst(x,z,n,dmg){for(let k=0;k<n;k++){const a=k/n*TAU+R(-.3,.3),d=R(2.4,4.6),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;
 const m=mesh(EG.shell);m.scale.setScalar(.55);scene.add(m);G.proj.push({kind:'shell',m,x0:x,y0:heightAt(x,z)+.5,z0:z,x1:px,y1:heightAt(px,pz),z1:pz,t:0,T:R(.38,.55),h:R(.8,1.3),dmg,splash:2,src:'can',bomblet:1})}}
/* flak: estouro no ar perto do alvo */
function flakBurst(e,L){const y=aimY(e);softSmoke(e.x,y,e.z,3,.5,'#3a3a40',.5,.9);SFI.emit(e.x,y,e.z,0,0,0,.1,.9,1.4,'#ffd890',.8);
 for(const o of G.enemies){if(o===e||!targetable(o)||!o.d.fly)continue;if(Math.hypot(o.x-e.x,o.z-e.z)<L.flak)hurtEnemy(o,L.dmg*L.air*.6,true,'gat')}}
/* ================= v15: dificuldade, modificadores, eventos especiais e desafio do dia ================= */
const DIFF=[{n:'Fácil',hp:.7,dmg:.6,gold:1.1,rate:.85,pep:.6,d:'Inimigos mais fracos e o trem leva menos dano.'},
 {n:'Normal',hp:1,dmg:1,gold:1,rate:1,pep:1,d:'O desafio pensado para o jogo.'},
 {n:'Difícil',hp:1.4,dmg:1.35,gold:1.1,rate:1.15,pep:1.5,d:'Mais inimigos e mais fortes. Rende 50% mais pepitas.'}];
/* modificadores do desafio do dia (x = grupo: dois do mesmo grupo não saem juntos) */
const MODS={
 fast:{n:'Inimigos ligeiros',d:'Inimigos 25% mais rápidos.',spd:1.25,x:'e'},
 tank:{n:'Couro grosso',d:'Inimigos com 40% mais vida, mas 20% mais ouro.',hp:1.4,gold:1.2,x:'e'},
 rich:{n:'Chuva de ouro',d:'Ouro em dobro, mas o trem tem metade da vida.',gold:2,hpm:.5,x:'g'},
 horde:{n:'Horda',d:'30% mais inimigos e 15% mais ouro.',rate:1.3,gold:1.15,x:'e'},
 elite:{n:'Tropa de elite',d:'Muitos inimigos de elite (valem 4× mais ouro).',elite:.18,x:'e'},
 glass:{n:'Canhões de vidro',d:'Torres causam 50% mais dano, e o trem leva 50% mais.',tdmg:1.5,dmg:1.5,x:'g'},
 nodyn:{n:'Sem dinamite',d:'Nada de dinamite, mas torres 25% mais baratas.',nodyn:1,disc:.75,x:'t'},
 storm:{n:'Céu elétrico',d:'Tempestade de raios em todas as ondas.',storm:1,x:'v'},
 raid:{n:'Saqueadores',d:'O Trem Saqueador aparece em todas as ondas.',raid:1,x:'v'}};
const modV=k=>{let v=1;if(G.mods)for(const m of G.mods){const q=MODS[m]&&MODS[m][k];if(q!=null)v*=q}return v};
const modA=k=>{let v=0;if(G.mods)for(const m of G.mods){const q=MODS[m]&&MODS[m][k];if(q!=null)v+=q}return v};
const difV=k=>(G.daily?1:(DIFF[G.dif??1]||DIFF[1])[k])*modV(k);
const difNow=()=>PROF.dif??1;
Object.assign(ETYPES,{raider:{name:'Trem Saqueador',hp:950,spd:0,dmg:12,rate:2.6,gold:120,r:2,sc:1,x2:1,throwK:'barrel',desc:'Trem pirata que vem pelo mesmo trilho, atrás de vocês: dispara canhões e solta saqueadores.'}});ECOL0.raider='#5a2a22';

/* ---------- seletor de dificuldade na tela de mundos ---------- */
function difRender(){const el=$('wdif');if(!el)return;const d=difNow();
 el.innerHTML=DIFF.map((q,i)=>`<button data-d="${i}" class="${i===d?'on':''} d${i}">${q.n}</button>`).join('')+`<span>${DIFF[d].d}</span>`}
document.addEventListener('click',ev=>{const b=ev.target.closest('#wdif button');if(b){PROF.dif=+b.dataset.d;profSave();difRender();auInit();sfx('click');return}
 if(ev.target.closest('#bDay')){auInit();sfx('click');showDay();return}
 if(ev.target.closest('#bDayGo')){auInit();startDay();return}
 if(ev.target.closest('#bDayBack')){sfx('click');$('day').classList.add('hidden');$('title').classList.remove('hidden')}});

/* ---------- eventos especiais da viagem ---------- */
function specialEvents(ev,a,b,L,boss){if(boss)return;
 if(ctForce('raid')){ev.push({kind:'raider',s:a+L*R(.35,.5)});return}
 const st=modA('storm')>0,rd=modA('raid')>0;
 const pS=st?1:G.ns>=2?.28:0,pR=rd?1:G.ns>=2&&(G.wi>=1||G.end)?.26:0;
 const r=Math.random();
 if(st||r<pS)ev.push({kind:'storm',s:a+L*R(.12,.3),len:L*R(.32,.42)});
 if(rd||(!st&&r>=pS&&r<pS+pR))ev.push({kind:'raider',s:a+L*R(.45,.62)})}
function evTick2(ev,dt){
 if(ev.kind==='storm'){if(!ev.on){if(G.s<ev.s)return;ev.on=1;ev.t=1.2;G.stormOn=true;banner('Tempestade elétrica!','Raios caem por todo lado. As Bobinas Tesla ficam carregadas!');sfx('thunder');if(typeof ENV!=='undefined')ENV.flash=1}
  if(G.s>ev.s+ev.len||G.state!=='play'){ev.done=1;G.stormOn=false;return}
  ev.t-=dt;if(ev.t>0)return;ev.t=R(.75,1.25);
  const foes=G.enemies.filter(e=>targetable(e)&&!e.d.fly&&Math.hypot(e.x-G.focus.x,e.z-G.focus.z)<34);let x,z;
  if(foes.length&&Math.random()<.7){const e=pick(foes);x=e.x+e.vx*1.2+R(-1,1);z=e.z+e.vz*1.2+R(-1,1)}
  else{const c=pick(G.cars),p=carAhead(c,1.2),s=Math.random()<.5?-1:1,l=Math.random()<.35?R(0,1.5):R(3,8);x=p.x+R(-2,2)+s*l*.7;z=p.z+R(-2,2)+s*l*.7}
  mark(x,z,2.8,1.2,'#bfe8ff',kk=>{const y=heightAt(kk.x,kk.z);const top=V3(kk.x+R(-3,3),y+30,kk.z+R(-3,3)),bot=V3(kk.x,y+.2,kk.z);bolt(top,bot,'#e8f6ff');bolt(top,bot,'#9fd8ff');
   explosion(kk.x,y+.2,kk.z,2.2,false);sparks(kk.x,y+.5,kk.z,16,'#e8f6ff');fxRing(kk.x,y,kk.z,3.2,'#bfe8ff',.6);sfx('thunder',.05,kk.x,kk.z);if(typeof ENV!=='undefined')ENV.flash=.6;
   for(const o of G.enemies){if(!targetable(o)||o.d.fly)continue;if(Math.hypot(o.x-kk.x,o.z-kk.z)<3+o.d.r){hurtEnemy(o,o.d.boss?o.max*.02:Math.max(60,o.max*.4),false,'storm');if(!o.d.stat)o.stun=Math.max(o.stun,.8)}}
   for(const cc of carsNear(kk.x,kk.z,2.6))hurtTrain(9*dmgMul(),cc)});return}
 if(ev.kind==='raider'){if(G.s<ev.s)return;if(G.sub||G.boss||G.state!=='play'){if(G.s>ev.s+120)ev.done=1;return}
  const e=spawnEnemy('raider',{side:Math.random()<.5?-1:1,noElite:1});if(!e){if(G.s>ev.s+120)ev.done=1;return}ev.done=1;
  e.sub={t:'raider',n:'Trem Saqueador',ab:'raid',k:1};e.subT=5;e.d=Object.assign({},e.d);G.sub=e;showBoss(true,'Trem Saqueador',e);
  banner('Trem Saqueador!','Um trem pirata vem atrás de vocês. Derrube-o e fique com o ouro!');sfx('whistle');sfx('warn')}}
/* golpes do Trem Saqueador (chamado pelo subTick) */
function raidAb(e,S,marks){e.abN=(e.abN||0)+1;
 if(e.abN%2){warn('Trem Saqueador: canhonaço!');marks(e.mad?4:3,2.4,'#ff8a3a',1.4,(x,y,z)=>{explosion(x,y+.3,z,2.3,false);sfx('boom',.1,x,z)});sfx('cannon',0,e.x,e.z);
  if(e.m.can){e.m.can.getWorldPosition(_v);softSmoke(_v.x,_v.y,_v.z,6,.8,'#e8e2d8',.7,1.6);SFI.emit(_v.x,_v.y,_v.z,0,0,0,.14,1.4,2,'#ffd890',.9)}}
 else{const n=e.mad?4:3;warn('Saqueadores pulam do trem!');for(let j=0;j<n;j++){const o=spawnEnemy(G.wi>=2?pick(['goblin','bomber']):'goblin',{side:e.side,ds:R(-4,4),noElite:1});if(o){o.x=e.x+R(-1,1);o.z=e.z+R(-1,1);o.state='air';o.vy=R(5,8);o.y=e.y+1.5;o.m.root.position.set(o.x,o.y,o.z)}}sfx('roar',.3,e.x,e.z)}}

/* ---------- modelo do Trem Saqueador ---------- */
let RAIDG=null;
function raiderModel(){const PI=Math.PI;if(!RAIDG){RAIDG={
 body:M([P(CYL(.55,.55,2.4,12),'#5a2a22',0,1.15,.55,PI/2),P(BOX(1.3,.2,4.4),'#2e3036',0,.5,0),P(BOX(1.25,1.25,1.1),'#3a2a22',0,1.25,-1.05),P(BOX(1.45,.14,1.3),'#1c1c20',0,1.95,-1.05),
  P(CYL(.17,.24,.75,8),'#1c1c20',0,2.05,1.25),P(CYL(.27,.27,.12,8),'#c8901a',0,2.45,1.25),P(CONE(.7,.55,4),'#3a3f48',0,.55,2.35,PI/2,PI/4,0),P(BOX(.6,.6,.06),'#ffd04a',0,1.15,1.78),
  P(TOR(.56,.05),'#c8901a',0,1.15,.15,0,0,0),P(TOR(.56,.05),'#c8901a',0,1.15,1.05,0,0,0),P(BOX(.06,1.4,.06),'#4a3a2a',.45,2.4,-1.4),P(BOX(.62,.4,.03),'#1c1c20',.78,2.85,-1.4),P(BOX(.18,.18,.04),'#efe6d2',.78,2.86,-1.43),
  P(BOX(1.3,.16,2.3),'#4a3020',0,.5,-3.1),P(BOX(1.3,.4,.1),'#5a3a24',0,.8,-2.0),P(BOX(1.3,.4,.1),'#5a3a24',0,.8,-4.2),P(BOX(.1,.4,2.2),'#5a3a24',.62,.8,-3.1),P(BOX(.1,.4,2.2),'#5a3a24',-.62,.8,-3.1),P(BOX(.4,.2,.2),'#2e3036',0,.5,-1.95)]),
 can:M([P(CYL(.18,.24,1.1,10),'#2b2e35',0,0,.4,PI/2),P(CYL(.25,.25,.12,10),'#c8901a',0,0,.95,PI/2),P(SPH(.3,8,6),'#3a3f48',0,0,0),P(BOX(.6,.3,.5),'#5a3a24',0,-.3,0)]),
 wheel:M([P(CYL(.42,.42,.12,12),'#2e3036',0,0,0,0,0,PI/2),P(CYL(.12,.12,.14,6),'#c8901a',0,0,0,0,0,PI/2),P(BOX(.1,.7,.08),'#c8901a',0,0,0)])}}
 const root=new THREE.Group(),body=new THREE.Group();body.scale.setScalar(TS);root.add(body);const b=mesh(RAIDG.body);body.add(b);const wh=[];
 for(const z of[1.3,.3,-.8,-2.4,-3.8])for(const x of[-.68,.68]){const w=mesh(RAIDG.wheel);w.position.set(x,.42,z);if(z<-2)w.scale.setScalar(.75),w.position.y=.32;body.add(w);wh.push(w)}
 const can=mesh(RAIDG.can);can.position.set(0,1.25,-3.1);can.rotation.y=PI/2;body.add(can);const meshes=[b,can,...wh];
 const m={root,body,meshes,wheels:wh,mk:{},cfg:{kind:'cart'},can};
 if(AS.chars.goblin){for(const q of[[0,1.0,-1.05,0],[.35,.6,-3.4,PI/2]]){const r=glModel('goblin');r.root.position.set(q[0],q[1],q[2]);r.root.rotation.y=q[3];body.add(r.root);meshes.push(...r.meshes);if(!m.rider)m.rider=r}}
 return m}

/* ---------- desafio do dia ---------- */
function dayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dayPlan(key){let s=7;for(const ch of key)s=(s*31+ch.charCodeAt(0))|0;const rnd=k=>hrand(s+k*977);const rec=loadRec(),un=Math.max(1,Math.min(WORLDS.length,rec.unlocked||1));
 const wi=Math.min(un-1,Math.floor(rnd(1)*un)),ks=Object.keys(MODS),m1=ks[Math.floor(rnd(2)*ks.length)%ks.length];let m2=m1;
 for(let k=3;k<40&&(m2===m1||MODS[m2].x===MODS[m1].x);k++)m2=ks[Math.floor(rnd(k)*ks.length)%ks.length];
 const av=availT(wi),tur=[];for(let k=0;k<3;k++)tur.push(av[Math.floor(rnd(10+k)*av.length)%av.length]);return{key,wi,mods:[m1,m2],tur}}
function dayRec(){const D=PROF.day||{};return{last:D.last||'',streak:D.streak||0,n:D.n||0,best:D.best||{}}}
function dayOk(){const r=loadRec();return!!(r.w[0]&&r.w[0].done)}
function dayTitle(){const b=$('bDay');if(!b)return;const ok=dayOk(),R0=dayRec(),k=dayKey(),best=R0.best[k];b.classList.toggle('locked',!ok);
 b.querySelector('small').textContent=!ok?'Conclua o Vale Dourado para liberar':best?'Hoje: '+best+' pts':R0.streak>1&&R0.last?'Sequência: '+R0.streak+' dias':'3 ondas, regras novas todo dia'}
function showDay(){if(!dayOk()){toast('Desafio do dia','Conclua o Vale Dourado para liberar',1);return}const P=dayPlan(dayKey()),w=WORLDS[P.wi],R0=dayRec(),best=R0.best[P.key];
 $('title').classList.add('hidden');
 $('dayBody').innerHTML=`<div class="dyw" style="--c1:${w.col};--c2:${w.col2}"><div class="wart" style="background-image:url(img/w${P.wi}.webp)"></div><div><b>${w.name}</b><small>De ${w.names[2]} até ${w.names[5]} · 3 ondas e o chefe</small></div></div>
  <div class="dym">${P.mods.map(k=>`<div><b>${MODS[k].n}</b><span>${MODS[k].d}</span></div>`).join('')}</div>
  <div class="dyt"><small>Torres no início</small>${P.tur.map(t=>`<span title="${TTYPES[t].name}">${ICON[t]}</span>`).join('')}</div>
  <p class="dyr">${best?`Seu melhor hoje: <b>${best}</b> pts`:'Ainda não jogado hoje.'}${R0.streak>1?` · Sequência: <b>${R0.streak}</b> dias`:''}</p>`;
 $('day').classList.remove('hidden')}
async function startDay(){const P=dayPlan(dayKey());$('day').classList.add('hidden');PROF.st.runs++;profSave();const dk=P.mods.includes('nodyn');
 const cp={wi:P.wi,ns:2,gold:Math.round(560+190*P.wi),hp:null,armor:1,dynLv:dk?0:1,wagons:2,turrets:[[P.tur[0],2,'near'],[P.tur[1],2,'near'],[P.tur[2],1,'near'],null],
  tl:Object.fromEntries(availK(P.wi).filter(k=>k!=='dyn').map(k=>[k,1])),lf:P.wi>=3?2:1,ll:P.wi>=3?2:1,kills:0,time:0,goldTotal:0,bossKilled:0,pst:2,dif:1,daily:P.key,mods:P.mods};
 G.pepRun=0;await startFrom(cp);banner('Desafio do dia',P.mods.map(k=>MODS[k].n).join(' · '))}
function dayVictory(){G.state='win';xpGive(80);taskEv('day');for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}clearEvents();sfx('bell');setTimeout(()=>sfx('whistle'),700);G.fwT=0;musMode('calm');musStinger('win');
 const hpP=clamp(G.hp/hpMax(),0,1),stars=1+(hpP>=.4?1:0)+(hpP>=.75?1:0),score=Math.round(G.kills*10+G.goldTotal+hpP*600+(G.bossKilled?800:0));
 const D=PROF.day=PROF.day||{},k=G.daily;D.best=D.best||{};const prev=D.best[k]||0,first=!prev;D.best[k]=Math.max(prev,score);
 const ks=Object.keys(D.best).sort();if(ks.length>20)for(const q of ks.slice(0,ks.length-20))delete D.best[q];
 if(first){const y=new Date(Date.now()-864e5),yk=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');D.streak=D.last===yk?(D.streak||0)+1:1;D.last=k;D.n=(D.n||0)+1}
 profSave();rkSubmit('d'+k,score);if(first)pepGive(12+3*stars+Math.min(10,2*(D.streak-1)));if(D.n>=3)achGive('day3');achCheck();
 G.lastRes={stars,score,hpP,first,newScore:score>prev,day:1,streak:D.streak||1};setTimeout(showWin,2200)}
/* ================= v16: vagões especiais (um módulo de carga por vagão) ================= */
const WMOD={
 ofc:{n:'Vagão-Oficina',ic:'wrench',cost:220,d:'Um mecânico a bordo conserta o trem aos poucos durante a viagem.',st:[['Conserto','0,5% da vida/s']]},
 cof:{n:'Vagão-Cofre',ic:'wcof',cost:240,d:'Cofre reforçado: mais ouro de inimigos, baús e estações.',st:[['Ouro','+12%']]},
 pai:{n:'Vagão-Paiol',ic:'dyn',cost:200,d:'Paiol de explosivos: mais dinamite e explosões mais fortes.',st:[['Dinamite','+2 cargas'],['Explosão','+20%']]},
 bli:{n:'Vagão-Blindado',ic:'armor',cost:230,d:'Chapas grossas: mais vida máxima e o vagão leva menos dano.',st:[['Vida máx.','+80'],['Dano no vagão','-25%']]}};
const WMK=Object.keys(WMOD);
const wmN=k=>(G.wmod||[]).filter((m,i)=>m===k&&i<G.wagons).length;
const wmCost=k=>Math.round(WMOD[k].cost*discM());
/* conserto contínuo do Vagão-Oficina */
function wagonTick(dt){const n=wmN('ofc');if(!n||G.state!=='play')return;const mx=hpMax();if(G.hp>=mx)return;G.hp=Math.min(mx,G.hp+mx*.005*n*dt);
 if(Math.random()<dt*1.5)for(let i=0;i<G.wmod.length;i++)if(G.wmod[i]==='ofc'&&G.cars[i+1]){const c=G.cars[i+1];sparks(c.cx+R(-.3,.3),c.cy+1.1,c.cz+R(-.3,.3),3,'#bff0a8')}}
/* peças do módulo sobre o vagão */
function wagonDress(){for(let i=1;i<G.cars.length;i++){const c=G.cars[i],k=(G.wmod||[])[i-1];if(c.wm){c.g.remove(c.wm);c.wm=null}if(!k)continue;
 const y=c.slots[0]?c.slots[0].anchor.position.y:1.2,a=[],PI=Math.PI;
 if(k==='ofc')a.push(P(BOX(.62,.34,.4),'#c8382c',0,y+.17,0),P(BOX(.64,.06,.42),'#8a2018',0,y+.36,0),P(BOX(.2,.05,.06),'#2b2e35',0,y+.42,0),P(CYL(.04,.04,.9,6),'#5a5f68',.18,y+.75,-.1),P(BOX(.5,.05,.05),'#5a5f68',.0,y+1.18,-.1,0,0,-.35),P(BOX(.08,.22,.08),'#c8901a',-.22,y+1.02,-.1));
 if(k==='cof')a.push(P(BOX(.62,.6,.52),'#5a6470',0,y+.3,0),P(BOX(.66,.06,.56),'#3a4048',0,y+.62,0),P(CYL(.11,.11,.05,12),'#ffd04a',0,y+.34,.28,PI/2),P(BOX(.04,.16,.04),'#ffd04a',.18,y+.34,.27),P(BOX(.5,.04,.04),'#3a4048',0,y+.08,.27));
 if(k==='pai')a.push(P(CYL(.16,.16,.42,10),'#b8382a',-.19,y+.21,-.1),P(CYL(.16,.16,.42,10),'#b8382a',.19,y+.21,-.1),P(CYL(.16,.16,.42,10),'#b8382a',0,y+.21,.18),P(TOR(.16,.025),'#2b2e35',-.19,y+.36,-.1,PI/2),P(TOR(.16,.025),'#2b2e35',.19,y+.36,-.1,PI/2),P(TOR(.16,.025),'#2b2e35',0,y+.36,.18,PI/2),P(BOX(.06,.14,.06),'#efe6d2',0,y+.49,.18));
 if(k==='bli')for(const z of[-.82,.82]){a.push(P(BOX(3.3,.62,.08),'#5a6470',0,y-.38,z));for(let q=0;q<6;q++)a.push(P(SPH(.04,5,4),'#c8ccd2',-1.4+q*.56,y-.14,z+(z>0?.05:-.05)))}
 const m=mesh(M(a),MAT.ch,true,true);c.g.add(m);c.wm=m}}
/* opções do marcador de carga */
function wmItems(K,gold){const cur=(G.wmod||[])[K-1];return WMK.map(k=>{const W2=WMOD[k],c=wmCost(k),on=cur===k;
 return{a:'wmod',d:`data-m="${k}" data-k="${K}"`,ic:ICON[W2.ic],lb:on?'Ativo':coin(c),dis:on||gold<c,tt:W2.n,cls:on?'aim':'up',
  det:{n:W2.n,ic:ICON[W2.ic],desc:W2.d,st:W2.st,note:on?'Este é o módulo instalado neste vagão.':cur?'Instalar troca o módulo atual ('+WMOD[cur].n+').':'Cada vagão leva um módulo de carga.',btn:on?'Instalado':'Instalar '+coin(c)}}})}
function wmBuy(K,k){if(!G.wmod)G.wmod=[];const prev=G.wmod[K-1];if(prev===k||!spend(wmCost(k)))return;G.wmod[K-1]=k;sfx('build');{const c=G.cars[K];if(c)fxBuild(c.cx,c.cy+1.5,c.cz)}
 if(k==='bli')G.hp+=80;if(prev==='bli')G.hp=Math.min(G.hp,hpMax());if(k==='pai')G.dyn=dynMax();wagonDress();const c=G.cars[K];if(c){sparks(c.cx,c.cy+1,c.cz,18,'#ffe08a');dust(c.cx,c.cy,c.cz,6)}sfx('clank');
 if(new Set(G.wmod.slice(0,G.wagons).filter(Boolean)).size>=3)achGive('wmod3')}
/* ================= ranking online (Supabase) =================
 Tabela pública só de leitura; gravar passa por funções no banco (nome único, só o melhor recorde).
 Sem chave configurada, o ranking fica só local. SQL em ranking/supabase.sql. */
const RANK_URL='https://iziptedefdrcrzurcrlt.supabase.co';
const RANK_KEY='sb_publishable_ew6EP4VOrapEc6mD21BH7A_TDeLXA92';
const RANKN=30;
const rkOn=()=>!!(RANK_URL&&RANK_KEY);
const rkEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RKA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function rkNewId(){let s='';const a=new Uint32Array(8);(window.crypto||{getRandomValues:x=>x.map(()=>Math.random()*4e9)}).getRandomValues(a);for(const v of a)s+=RKA[v%RKA.length];return s}
const rkIdOk=id=>typeof id==='string'&&/^[A-HJ-NP-Z2-9]{8}$/.test(id);
function rkId(){let id=PROF.rid;if(!rkIdOk(id)){id=PROF.rid=rkNewId();profSave()}return id}
const rkCode=()=>{const i=rkId();return'TREM-'+i.slice(0,4)+'-'+i.slice(4)};
const rkKey=n=>rkClean(n).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'').slice(0,14);
const rkName=()=>(PROF.rname||'').trim();
function rkClean(n){return String(n||'').replace(/[^\p{L}\p{N} _.\-]/gu,'').trim().slice(0,14)}
const BOARD_RE=/^(w[0-9]|end|d\d{4}-\d\d-\d\d)$/;
function rkHdr(json){const h={apikey:RANK_KEY,Accept:'application/json'};if(/^eyJ/.test(RANK_KEY))h.Authorization='Bearer '+RANK_KEY;if(json)h['Content-Type']='application/json';return h}
async function rkRpc(fn,body){const r=await fetch(RANK_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:rkHdr(true),body:JSON.stringify(body)});if(!r.ok)throw fn+' '+r.status;return r.json()}
const rkErr=e=>typeof e==='string'?e:'sem conexão ('+((e&&e.message)||'rede')+')';
/* valida o que vem da rede */
function rkSane(rows){const o={};if(!Array.isArray(rows))return o;for(const e of rows){if(!e||!BOARD_RE.test(e.board)||typeof e.name!=='string'||!Number.isFinite(e.score))continue;
  (o[e.board]=o[e.board]||[]).push({n:rkClean(e.name)||'?',id:String(e.owner||'').slice(0,40),s:Math.round(e.score),d:[0,1,2].includes(e.dif)?e.dif:1,t:Number.isFinite(e.t)?e.t:0,at:Date.parse(e.at)||0})}
 for(const k in o){o[k].sort((a,b)=>b.s-a.s||a.at-b.at);o[k].length=Math.min(o[k].length,RANKN)}return o}
let RKC=null,RKT=0;
async function rkFetch(force){if(!rkOn())return null;if(RKC&&!force&&Date.now()-RKT<20000)return RKC;
 try{const r=await fetch(RANK_URL+'/rest/v1/rk_scores?select=owner,name,board,score,dif,t,at&order=score.desc,at.asc&limit=3000',{headers:rkHdr(),cache:'no-store'});if(!r.ok)throw'leitura '+r.status;RKC=rkSane(await r.json());RKT=Date.now();return RKC}catch(e){RKS=rkErr(e);return null}}
/* fila antiga (versões anteriores) */
function rkQueue(){return Array.isArray(PROF.rq)?PROF.rq:(PROF.rq=[])}
function rkSubmit(board,s,extra){if(!(s>0))return;const e={s:Math.round(s),d:G.daily?1:(G.dif??1),t:Math.round(G.time||0),at:Date.now()};
 const L=PROF.rloc=PROF.rloc||{};const prev=L[board];if(!prev||e.s>prev.s)L[board]=e;profSave();rkFlush()}
/* reserva o apelido: devolve 'ok', 'taken' ou 'off' */
async function rkClaim(n){if(!rkOn())return'off';const key=rkKey(n);if(!key)return'taken';
 try{const r=await rkRpc('rk_claim',{p_secret:rkId(),p_name:n,p_key:key});if(r==='taken')return'taken';if(typeof r!=='string'||!r.startsWith('ok:'))throw'apelido inválido';PROF.rown=r.slice(3);PROF.rok2=1;profSave();RKS='ok';return'ok'}catch(e){RKS=rkErr(e);return'off'}}
/* recupera o jogador a partir do código TREM-XXXX-XXXX */
async function rkRestore(code){const id=String(code||'').toUpperCase().replace(/^TREM/,'').replace(/[^A-Z0-9]/g,'');if(!rkIdOk(id))return'bad';if(!rkOn())return'off';
 let r;try{r=await rkRpc('rk_restore',{p_secret:id})}catch(e){RKS=rkErr(e);return'off'}if(!r||typeof r.name!=='string')return'none';
 PROF.rid=id;PROF.rname=rkClean(r.name);PROF.rown=String(r.owner||'');PROF.rok2=1;PROF.rloc=PROF.rloc||{};
 for(const x of r.scores||[])if(BOARD_RE.test(x.board)&&x.s>0&&(!PROF.rloc[x.board]||PROF.rloc[x.board].s<x.s))PROF.rloc[x.board]={s:x.s,d:x.d,t:x.t,at:Date.now()};profSave();RKC=null;return'ok'}
let rkBusy=false,RKS='';
/* importa recordes antigos do aparelho (feitos antes do ranking existir) */
function rkSeed(){const L=PROF.rloc=PROF.rloc||{},rec=loadRec();(rec.w||[]).forEach((r,i)=>{if(r&&r.score>0&&(!L['w'+i]||L['w'+i].s<r.score))L['w'+i]={s:Math.round(r.score),d:r.dif??1,t:Math.round(r.time||0),at:Date.now()}});
 const e=rec.end;if(e&&e.dist>0&&(!L.end||L.end.s<e.dist))L.end={s:Math.round(e.dist),d:1,t:0,at:Date.now()};
 for(const q of rkQueue())if(q&&q.board&&q.s>0&&(!L[q.board]||L[q.board].s<q.s))L[q.board]={s:q.s,d:q.d,t:q.t,at:q.at};PROF.rq=[];return L}
/* sincroniza: manda os melhores recordes deste aparelho (o banco só guarda se for maior) */
async function rkFlush(){if(!rkOn()||rkBusy||!rkName())return;rkBusy=true;RKS='';
 try{if(!PROF.rok2){const c=await rkClaim(rkName());if(c==='taken'){PROF.rname='';profSave();RKS='Apelido já usado por outro jogador';toast('Apelido já usado','Escolha outro no Ranking',1);return}if(c!=='ok')throw RKS||'sem conexão'}
  const loc=rkSeed();profSave();const rows=Object.entries(loc).filter(([b,q])=>BOARD_RE.test(b)&&q&&q.s>0).map(([b,q])=>({board:b,s:q.s,d:q.d??1,t:q.t||0}));
  const r=await rkRpc('rk_submit',{p_secret:rkId(),p_rows:rows});
  if(r==='noname'){PROF.rok2=0;profSave();const c=await rkClaim(rkName());if(c!=='ok')throw c==='taken'?'apelido já usado':RKS;await rkRpc('rk_submit',{p_secret:rkId(),p_rows:rows})}
  else if(typeof r==='string'&&r.startsWith('ok:'))PROF.rown=r.slice(3);
  RKC=null;RKS='ok'}catch(e){RKS=rkErr(e)}finally{rkBusy=false}}
function rkMe(){return PROF.rown||''}
function rkPos(board){if(!RKC||!RKC[board])return 0;const i=RKC[board].findIndex(x=>x.id===rkMe());return i+1}

/* ---------- tela de ranking ---------- */
let rkTab='w0';
function rkBoards(){const today='d'+dayKey();return[...WORLDS.map((w,i)=>['w'+i,w.name]),['end','Expedição'],[today,'Desafio de hoje']]}
async function showRank(){$('title').classList.add('hidden');$('rank').classList.remove('hidden');$('rkName').value=rkName();$('rkCode').textContent=rkCode();rkRender(null,true);await rkFlush();const d=await rkFetch(true);rkRender(d)}
function rkRender(doc,loading){const B=rkBoards();if(!B.some(b=>b[0]===rkTab))rkTab='w0';
 $('rkTabs').innerHTML=B.map(([k,n])=>`<button data-rk="${k}" class="${k===rkTab?'on':''}">${rkEsc(n)}</button>`).join('');
 const unit=rkTab==='end'?' m':' pts',me=rkMe()||'-',loc=(PROF.rloc||{})[rkTab];let h='';
 if(!rkOn())h=`<p class="rkmsg">O ranking online ainda não está ligado. Seus recordes ficam guardados neste aparelho.</p>`;
 else if(loading&&!doc)h=`<p class="rkmsg">Carregando…</p>`;
 else if(!doc)h=`<p class="rkmsg">Sem conexão com o ranking agora. Tente de novo mais tarde.</p>`;
 else{const L=doc[rkTab]||[];h=L.length?`<ol class="rkl">${L.map((e,i)=>`<li class="${e.id===me?'me':''}"><b>${i+1}</b><span>${rkEsc(e.n)}${e.d===2?' <em class="h">Difícil</em>':e.d===0?' <em class="e">Fácil</em>':''}</span><i>${e.s.toLocaleString('pt-BR')}${unit}</i></li>`).join('')}</ol>`:`<p class="rkmsg">Ninguém marcou pontos aqui ainda. Seja o primeiro!</p>`}
 const st=!rkOn()?'':!rkName()?'':RKS==='ok'?'<p class="rkst ok">● Conectado: seus recordes estão no placar</p>':RKS?`<p class="rkst bad">● Não foi possível enviar: ${rkEsc(RKS)} <button id="bRkRetry">Tentar de novo</button></p>`:'';
 $('rkList').innerHTML=st+h+(loc?`<p class="rkme">Seu melhor neste aparelho: <b>${loc.s.toLocaleString('pt-BR')}${unit}</b>${rkOn()&&!rkName()?' · escolha um apelido para aparecer no ranking':''}</p>`:'')}
document.addEventListener('click',ev=>{const t=ev.target;
 if(t.closest('#bRank')){auInit();sfx('click');showRank();return}
 const tb=t.closest('#rkTabs button');if(tb){rkTab=tb.dataset.rk;sfx('click');rkRender(RKC);return}
 if(t.closest('#bRkSave')){rkSaveName($('rkName'),()=>rkRender(RKC));return}
 if(t.closest('#bNickOk')){rkSaveName($('nickIn'),nickDone,n=>{$('nickTn').textContent=n;$('nickT').classList.remove('hidden');$('nickCode').value=''});return}
 if(t.closest('#bNickLater')){try{sessionStorage.setItem('fimdalinha.nlater','1')}catch(e){}PROF.rasked=1;profSave();sfx('click');$('nick').classList.add('hidden');return}
 if(t.closest('#bNickCode')){const c=$('nickCode').value;if(!c.trim())return;sfx('click');rkRestore(c).then(r=>{if(r==='ok'){PROF.rasked=1;profSave();sfx('buy');nickDone()}else{sfx('deny');toast('Não deu certo',r==='off'?'Sem conexão com o ranking':r==='none'?'Código não encontrado':'Código inválido',1)}});return}
 if(t.closest('#bNickDone')){sfx('click');$('nick').classList.add('hidden');return}
 if(t.closest('#nickBc')){try{navigator.clipboard.writeText(rkCode());toast('Código copiado',rkCode(),1)}catch(e){}return}
 if(t.closest('#bRkRest')){const c=prompt('Digite seu código de recuperação (TREM-XXXX-XXXX):');if(!c)return;rkRestore(c).then(r=>{if(r==='ok'){toast('Jogador recuperado',rkName(),1);$('rkName').value=rkName();$('rkCode').textContent=rkCode();rkRender(RKC)}else toast('Não deu certo',r==='off'?'Sem conexão com o ranking':r==='none'?'Código não encontrado':'Código inválido',1)});return}
 if(t.closest('#rkCode')){try{navigator.clipboard.writeText(rkCode());toast('Código copiado',rkCode(),1)}catch(e){}return}
 if(t.closest('#bRkRetry')){sfx('click');showRank();return}
 if(t.closest('#bRkBack')){sfx('click');$('rank').classList.add('hidden');$('title').classList.remove('hidden')}});

/* salva o apelido verificando se outro jogador já usa */
async function rkSaveName(inp,done,onTaken){let n=rkClean(inp.value);inp.value=n;if(n.length<2){sfx('deny');toast('Apelido curto','Use pelo menos 2 letras',1);return}
 let c=await rkClaim(n),alt='';
 if(c==='taken'&&onTaken){/* primeira vez: nunca trava o jogador; pega o nome parecido livre */
  for(let i=2;i<40&&c==='taken';i++){alt=n.slice(0,14-String(i).length)+i;c=await rkClaim(alt)}
  if(c==='taken')alt='';else n=alt}
 if(c==='taken'){sfx('deny');if(onTaken)onTaken(n);else toast('Apelido já usado','Outro jogador já escolheu esse nome',1);return}
 PROF.rname=n;PROF.ralt=alt?inp.value:'';PROF.rasked=1;profSave();sfx('buy');
 rkFlush().then(()=>done&&done());if(done)done();toast('Apelido salvo',n,1)}
/* na primeira vez que abre o jogo, pede o apelido */
function nickDone(){$('nickBn').textContent=rkName();const an=$('nickAlt');if(an){an.textContent=PROF.ralt?`O nome “${PROF.ralt}” já existia no ranking, então você ficou como “${rkName()}”. Dá para trocar depois na tela Ranking.`:'';an.classList.toggle('hidden',!PROF.ralt)}$('nickBc').textContent=rkCode();$('nickA').classList.add('hidden');$('nickB').classList.remove('hidden')}
function rkAsk(){let later=0;try{later=sessionStorage.getItem('fimdalinha.nlater')}catch(e){}if(rkName()||PROF.rasked||later||G.state!=='title'||$('title').classList.contains('hidden'))return;const el=$('nick');if(!el)return;$('nickIn').value='';$('nickA').classList.remove('hidden');$('nickB').classList.add('hidden');$('nickT').classList.add('hidden');el.classList.remove('hidden')}
/* ================= contratos (campanha) =================
   cada mundo tem 3 contratos: estações 0→2, 2→4 e 4→5 (chefe).
   cada contrato tem o objetivo principal (chegar) e 2 objetivos bônus; cada objetivo vale uma estrela. */
const CSEG=[[0,2],[2,4],[4,5]],CTK='fimdalinha.ctcp';
const CONTRACTS=[
 [{n:'Primeira carga',tx:'A Mina Velha encheu o primeiro vagão de ouro. Leve a carga até a Lagoa Azul antes que os goblins do vale descubram. É a sua primeira viagem pela Companhia: por enquanto, só a velha metralhadora do seu avô.',ob:[{k:'kill',v:40},{k:'hp',v:60}]},
  {n:'O moinho sitiado',tx:'O Moinho Alto pediu socorro: um subchefe está atacando quem passa pelos trilhos. Atravesse o vale, derrube o bandido e entregue os mantimentos em Pedra Rubra.',ob:[{k:'sub',leg:3},{k:'hp',v:60}]},
  {n:'A coroa do vale',tx:'O Cervo Rei fechou o caminho para o Posto Poeira e não deixa nenhum trem passar. Derrube o rei do vale e abra a rota para o desfiladeiro.',ob:[{k:'dyn',v:4},{k:'kt',t:'fla',v:25}]}],
 [{n:'Raios no cânion',tx:'Chegou a nova Bobina Tesla! Teste a arma nos cânions até a Garganta Seca. Cuidado nas pontes estreitas: os inimigos sobem pelos dois lados.',ob:[{k:'kt',t:'tes',v:30},{k:'clean',v:1}]},
  {n:'Piratas do trilho',tx:'Um Trem Saqueador foi visto perto da Mesa Partida. Ele ataca por trás e rouba as cargas. Derrote os piratas e chegue à Boca da Mina com o cofre cheio.',ob:[{k:'raid',leg:3},{k:'gold',v:400}]},
  {n:'O gigante de espinhos',tx:'O Cacto Colossal brotou na entrada da Galeria Funda e os mineiros estão presos lá dentro. Abra caminho e leve o ouro até a galeria.',ob:[{k:'hp',v:60},{k:'kt',t:'bal',v:25}]}],
 [{n:'Neve na linha',tx:'A nevasca cobriu os trilhos da serra. Use o novo Congelador para segurar as feras do gelo até o Lago Branco.',ob:[{k:'kt',t:'gel',v:30},{k:'dyn',v:3}]},
  {n:'Uivos no passo',tx:'Os lobos das montanhas seguem o cheiro da carga, e o líder da matilha espera no Passo do Vento. Atravesse o passo e chegue ao Pinheiral.',ob:[{k:'sub',leg:3},{k:'clean',v:1}]},
  {n:'O velho da montanha',tx:'Dizem que o Yeti Ancião acorda quando ouve o apito de um trem. Ele acordou. Proteja a carga até a Vila Nevada.',ob:[{k:'hp',v:50},{k:'kill',v:150}]}],
 [{n:'Fogo de cima',tx:'A Forja Antiga mandou um Morteiro para o seu trem. Nas galerias escuras os ataques vêm de longe. Chegue ao Veio de Cristal.',ob:[{k:'kt',t:'mor',v:30},{k:'hp',v:70}]},
  {n:'Ponte de basalto',tx:'Piratas armaram uma emboscada na Ponte de Basalto. O Trem Saqueador quer a sua carga antes que ela chegue ao Lago de Fogo.',ob:[{k:'raid',leg:3},{k:'dyn',v:3}]},
  {n:'O coração em brasa',tx:'O Dragão de Magma despertou no fundo do lago de lava. A Forja Antiga precisa deste ouro para acender os fornos. Não falhe.',ob:[{k:'hp',v:50},{k:'nofail'}]}],
 [{n:'Névoa no charco',tx:'Ninguém volta do Pântano Assombrado. Leve luz e coragem: alguns inimigos só aparecem perto dos lampiões. Chegue ao Charco Negro.',ob:[{k:'clean',v:1},{k:'kill',v:100}]},
  {n:'O rei dos sapos',tx:'Um sapo gigante governa as ilhas do pântano e cobra pedágio em ouro. Derrote o subchefe e chegue à Clareira Morta sem gastar a carga.',ob:[{k:'sub',leg:3},{k:'gold',v:500}]},
  {n:'Fim da linha',tx:'A Bruxa do Brejo guarda o último trecho do trilho. Derrote-a e entregue o ouro na Casa da Bruxa: este é o fim da linha.',ob:[{k:'hp',v:50},{k:'dyn',v:3}]}]];

const CTFEM={gat:1,tes:1,bal:1};
function ctArt(t){return(CTFEM[t]?'a ':'o ')+TTYPES[t].name}
function ctArt1(t){return(CTFEM[t]?'uma ':'um ')+TTYPES[t].name}
function obFresh(){return{kill:0,kt:{},dyn:0,clean:0,sub:0,raid:0,elite:0,fail:0}}
function ctDef(wi,k){return(CONTRACTS[wi]||[])[k]}
function ctMain(wi,k){const w=WORLDS[wi],[a,b]=CSEG[k];return k===2?`Derrote ${ETYPES[w.boss].name} e chegue a ${w.names[b]}`:`Leve a carga até ${w.names[b]}`}
function obText(o){switch(o.k){
 case'kill':return`Derrote ${o.v} inimigos`;
 case'kt':return`Derrote ${o.v} inimigos com ${ctArt(o.t)}`;
 case'build':return`Tenha ${ctArt1(o.t)} no trem ao chegar`;
 case'hp':return`Chegue com ${o.v}% de vida ou mais`;
 case'dyn':return`Use no máximo ${o.v} dinamites`;
 case'clean':return o.v>1?`Faça ${o.v} trechos sem levar dano`:'Faça um trecho inteiro sem levar dano';
 case'sub':return'Derrote o subchefe';
 case'raid':return'Derrote o Trem Saqueador';
 case'gold':return`Chegue com ${o.v} de ouro ou mais`;
 case'nofail':return'Não perca nenhuma vez';}return''}
/* estado de um objetivo agora: ok (cumprido agora), bad (não dá mais), p (progresso em texto) */
function obState(o,ob){ob=ob||G.ob||obFresh();switch(o.k){
 case'kill':return{ok:ob.kill>=o.v,p:Math.min(ob.kill,o.v)+'/'+o.v};
 case'kt':{const n=ob.kt[o.t]||0;return{ok:n>=o.v,p:Math.min(n,o.v)+'/'+o.v}}
 case'build':{const has=(G.slots||[]).some(s=>s.tur&&s.tur.type===o.t);return{ok:has,live:1,p:has?'no trem':'falta'}}
 case'hp':{const p=Math.round(clamp(G.hp/hpMax(),0,1)*100);return{ok:p>=o.v,live:1,p:p+'%'}}
 case'dyn':return{ok:ob.dyn<=o.v,bad:ob.dyn>o.v,p:ob.dyn+'/'+o.v}
 case'clean':return{ok:ob.clean>=o.v,p:Math.min(ob.clean,o.v)+'/'+o.v};
 case'sub':case'raid':{const ok=ob[o.k]>0,gone=!ok&&o.leg&&(G.ns>o.leg||G.ns===o.leg&&G.state!=='play');return{ok,bad:gone,p:ok?'feito':gone?'fugiu':''}}
 case'gold':{const g=Math.floor(G.gold);return{ok:g>=o.v,live:1,p:g+'/'+o.v}}
 case'nofail':return{ok:!ob.fail,bad:!!ob.fail,p:''};}return{ok:false}}
/* o contrato pede um subchefe / Trem Saqueador neste trecho */
function ctForce(kind){if(!G.ct)return false;const d=ctDef(G.wi,G.ct.k);return!!(d&&d.ob.some(o=>o.k===kind&&o.leg===G.ns&&!(G.ob&&G.ob[kind]>0)))}

/* ---------- recordes dos contratos ---------- */
function ctRec(rec,wi){rec.ct=rec.ct||[];rec.ct[wi]=rec.ct[wi]||[0,0,0];return rec.ct[wi]}
function popc(m){return(m&1)+(m>>1&1)+(m>>2&1)}
function ctStarsW(rec,wi){return((rec.ct||[])[wi]||[]).reduce((a,m)=>a+popc(m||0),0)}
function ctStarsAll(rec){return WORLDS.reduce((a,w,i)=>a+ctStarsW(rec,i),0)}
function ctOpen(rec,wi,k){if(wi>=(rec.unlocked||1))return false;return k===0||!!(ctRec(rec,wi)[k-1]&1)}
function ctSnapLoad(wi,k){try{const s=JSON.parse(localStorage.getItem(CTK))||{};return s[wi+':'+k]||null}catch(e){return null}}
function ctSnapSave(wi,k,cp){try{const s=JSON.parse(localStorage.getItem(CTK))||{};s[wi+':'+k]=cp;localStorage.setItem(CTK,JSON.stringify(s))}catch(e){}}
/* trem padrão para quem já tinha concluído o mundo antes dos contratos */
function ctSynth(wi,k){const cp=newCP(wi),a=CSEG[k][0];cp.ns=a;cp.gold=Math.round(START_GOLD[wi]+[0,520,1050][k]);cp.wagons=k?2:1;
 cp.turrets=k?[['can',1,'near'],['gat',2,'near'],['gat',1,'near'],['gat',1,'near'],null,null]:cp.turrets;cp.pst=a;return cp}

async function startContract(wi,k){auInit();sfx('click');hideOv();$('worlds').classList.add('hidden');
 let cp=k===0?newCP(wi):(ctSnapLoad(wi,k)||ctSynth(wi,k));cp=JSON.parse(JSON.stringify(cp));
 cp.hp=null;cp.dif=difNow();cp.ct={k,ob:obFresh(),k0:cp.kills||0,t0:cp.time||0};cp.end=null;cp.daily=null;
 PROF.st.runs++;profSave();G.pepRun=0;G.xpRun=0;G.lvRun=[];
 await startFrom(cp,wi);await storyRun(wi,k,'start');const d=ctDef(wi,k);banner(d.n,WORLDS[wi].names[CSEG[k][0]]+' → '+WORLDS[wi].names[CSEG[k][1]]);if(wi===0&&k===0)tutStart()}

/* chegou ao destino do contrato */
function ctDone(final){const wi=G.wi,k=G.ct.k,d=ctDef(wi,k);G.state='win';
 for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}clearEvents();sfx('bell');setTimeout(()=>sfx('whistle'),700);G.fwT=0;musMode('calm');musStinger('win');
 const st=[{t:ctMain(wi,k),ok:true},...d.ob.map(o=>({t:obText(o),ok:!!obState(o).ok}))];
 const pos0=progPos();const mask=st.reduce((m,s,i)=>m|(s.ok?1<<i:0),0);const rec=loadRec(),R0=ctRec(rec,wi),prev=R0[k]||0,nm=prev|mask;R0[k]=nm;
 const first=!(prev&1),run=popc(mask),fresh=popc(nm&~prev);
 if(!final){const s=snapshot();s.ct=null;ctSnapSave(wi,k+1,s)}
 rec.w[wi]=rec.w[wi]||{};rec.w[wi].stars=ctStarsW(rec,wi);saveRec(rec);
 xpGive(50+20*run+(first?30:0));taskEv('ct');taskEv('star',run);
 const pep0=G.pepRun||0;pepGive(2+wi+2*run+(first?4:0)+3*fresh);
 let fr=null;if(final){fr=finishRecord();rkSubmit('w'+wi,fr.score);if(fr.first)pepGive(10)}
 achCheck();try{localStorage.removeItem(SAVEK)}catch(e){}
 const pos1=progPos(),newT=Object.keys(TUNL).filter(t=>TUNL[t]>pos0&&TUNL[t]<=pos1),newK=Object.keys(KUNL).filter(q=>KUNL[q]>pos0&&KUNL[q]<=pos1&&q!=='dyn');
 G.ctRes={wi,k,st,mask,prev,first,run,fresh,final,fr,newT,newK,pep:(G.pepRun||0)-pep0,pepAll:G.pepRun||0,kills:G.kills-(G.ct.k0||0),time:G.time-(G.ct.t0||0),hpP:clamp(G.hp/hpMax(),0,1)};
 setTimeout(()=>storyRun(wi,k,'end').then(ctWinShow),2000)}

/* ---------- HUD dos objetivos ---------- */
let objHtml='';
function obFrac(o,s){const m=/^(\d+)\/(\d+)$/.exec(s.p||'');if(o.k==='dyn')return s.bad?1:0;if(m)return Math.min(1,+m[1]/Math.max(1,+m[2]));if(o.k==='hp')return Math.min(1,parseInt(s.p)/o.v);return s.ok?1:0}
let objMin=false,objUser=null;
function objHud(){const el=$('objs');if(!el)return;const fk=$('fork');el.classList.toggle('fk',!!fk&&!fk.classList.contains('hidden'));if(!G.ct||(G.state!=='play'&&G.state!=='station')){if(objHtml){objHtml='';el.innerHTML='';el.classList.add('hidden')}return}
 const d=ctDef(G.wi,G.ct.k);if(objUser===null)objMin=G.state==='play'&&innerHeight<520;else objMin=objUser;
 const st=d.ob.map(o=>obState(o)),nOk=st.filter(s=>s.ok&&!s.bad).length;
 let h=`<div class="oh"><span class="ol">Contrato</span><span class="on">${d.n}</span><span class="oc">${'<i class="sx'+(nOk>0?' y':'')+'"></i><i class="sx'+(nOk>1?' y':'')+'"></i>'}</span><span class="ot">${objMin?'▾':'▴'}</span></div>`;
 if(!objMin)d.ob.forEach((o,k)=>{const s=st[k],cls=s.bad?'bad':s.ok?(s.live?'okl':'ok'):'';const f=obFrac(o,s);
  h+=`<div class="or ${cls}"><i>${s.bad?'✕':s.ok?'✓':'★'}</i><span>${obText(o)}</span>${s.p?`<b>${s.p}</b>`:''}<u style="--f:${(f*100).toFixed(0)}%"></u></div>`});
 {const hb=$('hpBox'),hu=$('hud');if(hb&&hu){const r=hb.getBoundingClientRect();if(r.height>0){const r0=hu.getBoundingClientRect(),tp=Math.round(r.bottom-r0.top+6)+'px',lf=Math.round(r.left-r0.left)+'px';if(el.style.top!==tp)el.style.top=tp;if(el.style.left!==lf)el.style.left=lf}}}
 if(h!==objHtml){const was=objHtml;objHtml=h;el.innerHTML=h;el.classList.remove('hidden');el.classList.toggle('min',objMin);
  /* aviso quando um objetivo é cumprido ou perdido durante a viagem */
  if(was&&G.state==='play')for(const o of d.ob){const s=obState(o),key=o.k+(o.t||'');G.obSeen=G.obSeen||{};const pv=G.obSeen[key];const now=s.bad?'bad':s.ok&&!s.live?'ok':'';if(now&&pv!==now){G.obSeen[key]=now;toast(now==='ok'?'Objetivo cumprido!':'Objetivo perdido',obText(o));sfx(now==='ok'?'star':'deny',.4)}}}}
function objToggle(){objUser=!objMin;objMin=objUser;objHtml='';sfx('click',.3);objHud()}

/* ---------- mapa da rota (contratos de um mundo) + telegrama ---------- */
let cmW=0,cmK=0;
function showRoute(wi,k){const rec=loadRec();cmW=wi;if(k==null){k=0;for(let i=0;i<3;i++)if(ctOpen(rec,wi,i))k=i;for(let i=0;i<3;i++)if(ctOpen(rec,wi,i)&&!(ctRec(rec,wi)[i]&1)){k=i;break}}cmK=k;
 $('worlds').classList.add('hidden');$('title').classList.add('hidden');routeRender();$('cmap').classList.remove('hidden')}
function routeRender(){const rec=loadRec(),wi=cmW,w=WORLDS[wi],R0=ctRec(rec,wi);
 $('cmT').textContent=w.name;$('cmSub').textContent='Mundo '+(wi+1)+' · '+w.sub;$('cmStars').innerHTML=`<span class="st">★</span> ${ctStarsW(rec,wi)} / 9`;
 $('cmRail').innerHTML=[0,1,2].map(k=>{const d=ctDef(wi,k),open=ctOpen(rec,wi,k),m=R0[k]||0,[a,b]=CSEG[k];
  return`<button class="cc${open?'':' locked'}${k===cmK?' on':''}${m&1?' done':''}" data-k="${k}" ${open?'':'disabled'} style="--c1:${w.col};--c2:${w.col2}">
   <span class="cn">${k===2?porImg(w.boss):k+1}</span><span class="ct"><b>${d.n}</b><small>${w.names[a]} → ${w.names[b]}</small></span>
   <span class="cs">${open?[0,1,2].map(i=>`<i class="${m>>i&1?'on':''}">★</i>`).join(''):ICON.lock}</span></button>`}).join('');
 const k=cmK,d=ctDef(wi,k),m=R0[k]||0,[a,b]=CSEG[k];
 const fl=[];for(let x=a+1;x<=b;x++)fl.push(...wavePreview(wi,x));const foes=[...new Set(fl)].filter(t=>ETYPES[t]&&!ETYPES[t].boss&&t!=='balloon'&&t!=='rocks').slice(0,7);
 const obs=[ctMain(wi,k),...d.ob.map(obText)];
 const rw=2+wi+2*3+((m&1)?0:4)+3*popc(7&~m);
 $('cmTel').innerHTML=`<div class="tg-h"><span>Telegrama</span><span>Cia. Fim da Linha</span></div>
  <div class="tg-n">Contrato ${k+1} de 3${k===2?' · Chefe':''}<b>${d.n}</b></div><p class="tg-tx">${d.tx}</p>
  <div class="tg-l">Objetivos</div><ul class="tg-o">${obs.map((t,i)=>`<li class="${m>>i&1?'on':''}"><i>★</i>${t}</li>`).join('')}</ul>
  <div class="tg-f"><div><div class="tg-l">Inimigos</div><div class="tg-e">${k===2?`<span class="bs" title="${ETYPES[w.boss].name}">${porImg(w.boss)}</span>`:''}${foes.map(t=>`<span title="${ETYPES[t].name}">${porImg(t)}</span>`).join('')}</div></div>
  <div class="tg-r"><div class="tg-l">Recompensa</div><b>até ${pep(rw)}</b><small>pepitas</small></div></div>`;
 $('bCmGo').textContent=m&1?'Jogar de novo ▶':'Aceitar contrato ▶'}

/* ---------- resultado do contrato ---------- */
function ctWinShow(){const r=G.ctRes;if(!r)return;const w=WORLDS[r.wi],d=ctDef(r.wi,r.k);hud(false);
 $('ctwT').textContent=r.final?(r.wi===WORLDS.length-1?'Fim da linha!':w.name+' concluído!'):'Contrato cumprido!';
 $('ctwS').textContent=r.final&&r.wi===WORLDS.length-1?'Você chegou ao Fim da Linha. A viagem do seu avô está completa!':d.n+' · '+w.names[CSEG[r.k][1]];
 $('ctwStars').innerHTML=[0,1,2].map(i=>`<i>★</i>`).join('');
 $('ctwObj').innerHTML=r.st.map((s,i)=>`<li class="${s.ok?'ok':'no'}"><i>${s.ok?'✓':'✕'}</i><span>${s.t}</span>${i>0&&s.ok&&!(r.prev>>i&1)?'<em>novo</em>':''}</li>`).join('');
 $('ctwStats').innerHTML=`<div><b>${r.kills}</b><small>inimigos</small></div><div><b>${Math.round(r.hpP*100)}%</b><small>vida</small></div><div><b>${fmtT(r.time)}</b><small>tempo</small></div><div><b>+${r.pep}</b><small>pepitas</small></div>`;
 const bd=[];if(r.first&&!r.final)bd.push('Próximo contrato liberado!');if(r.final&&r.fr&&r.fr.first&&r.wi<WORLDS.length-1)bd.push('Mundo '+(r.wi+2)+' liberado: '+WORLDS[r.wi+1].name);if(r.final&&r.fr&&!r.fr.first&&r.fr.newScore)bd.push('Nova pontuação recorde: '+r.fr.score);
 for(const t of r.newT||[])bd.push('Nova arma liberada: '+TTYPES[t].name);for(const q of r.newK||[])bd.push('Nova ferramenta: '+TOOLS[q].name);for(const L of G.lvRun||[])bd.push('Nova patente: '+rankName(L)+' (nível '+L+')');xpPanel($('ctwXp'));
 $('ctwBadge').innerHTML=bd.map(b=>`<span>${b}</span>`).join('');
 const nx=$('bCtNext');if(r.final){nx.textContent=r.wi<WORLDS.length-1?'Próximo mundo ▶':'Mapa dos mundos';}else nx.textContent='Próximo contrato ▶';
 $('ctw').classList.remove('hidden');
 const lis=[...$('ctwObj').children],sts=[...$('ctwStars').children];let n=0;
 lis.forEach((li,i)=>setTimeout(()=>{li.classList.add('in');if(r.st[i].ok){sts[n]&&sts[n].classList.add('on');n++;sfx('star')}else sfx('close',.5)},450+i*520));
 if(r.final&&r.fr&&r.fr.newScore&&!r.fr.first)setTimeout(()=>sfx('record'),2200)}
function ctNext(){const r=G.ctRes;$('ctw').classList.add('hidden');if(!r){showTitle();return}
 if(!r.final){showTitle();showRoute(r.wi,r.k+1);return}
 showTitle();if(r.wi<WORLDS.length-1)showRoute(r.wi+1,0);else showWorlds()}
function ctMap(){const r=G.ctRes;$('ctw').classList.add('hidden');showTitle();showRoute(r?r.wi:cmW)}

function ctBind(){
 $('objs').addEventListener('pointerdown',e=>{e.stopPropagation();objToggle()});
 $('cmRail').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;cmK=+b.dataset.k;sfx('click');routeRender()});
 $('bCmGo').onclick=()=>{$('cmap').classList.add('hidden');startContract(cmW,cmK)};
 $('bCmBack').onclick=()=>{sfx('close');$('cmap').classList.add('hidden');showWorlds()};
 $('bCtNext').onclick=ctNext;$('bCtMap').onclick=ctMap}
/* ================= v25: mundos 6 a 8 — Costa dos Naufrágios, Cidade das Engrenagens, Fim da Linha ================= */
/* ---------- inimigos novos ---------- */
Object.assign(CHD,{manta:{h:.9,len:2.6,tint:{Top:'#3e5272',Bottom:'#eef2f4'}},whale:{h:1.6,len:5.2,tint:{Top:'#26324a',Bottom:'#b8c2ca'}},kraken:{h:3.4,spd:.8},robo:{h:1.7,spd:1,tint:{'*':'#56626e'},nomap:1},bear:{h:2.3,spd:.85,tint:{'*':'#5e4028'}},hound:{h:1.3,spd:1.9,ry:-Math.PI/2}});
Object.assign(ETYPES,{
 manta:{name:'Raia-voadora',hp:58,spd:8,dmg:5,rate:1.5,gold:9,r:.8,fly:1,sc:1,noOut:1,desc:'Plana sobre o mar e mergulha no trem. Canhão e morteiro não acertam.'},
 whale:{name:'Baleia-couraçada',hp:420,spd:5.2,dmg:22,rate:3.6,gold:34,r:1.6,swim:1,sc:1,noOut:1,desc:'Nada sob o viaduto e dá um bote que sacode o trem inteiro. Muito resistente.'},
 robo:{name:'Autômato',hp:96,spd:5,dmg:6,rate:1.3,gold:13,r:.6,sc:1.05,res:{gat:.5,fla:.6,tes:1.5},desc:'Feito de ferro e vapor: metralhadora e fogo quase não fazem efeito. A Tesla queima as engrenagens.'},
 bear:{name:'Urso de Caldeira',hp:300,spd:4.6,dmg:15,rate:1.8,gold:30,r:1,sc:1,res:{gat:.7},desc:'Urso blindado com uma caldeira nas costas. Lento, mas aguenta muito.'},
 hound:{name:'Cão do Crepúsculo',hp:46,spd:10,dmg:4,rate:.75,gold:7,r:.55,sc:1.3,desc:'Corre mais que qualquer outro bicho e chega em matilha.'},
 kraken:{name:'Senhor das Marés',hp:7600,spd:4,dmg:28,rate:2.8,gold:360,r:2.2,sc:1.1,boss:1,far:3.6,summon:'shield',nsum:3,throwK:'snow',desc:'Subiu do fundo da baía para afundar todo trem que passa.'},
 colossus:{name:'Colosso a Vapor',hp:9000,spd:3.8,dmg:30,rate:3,gold:380,r:2.3,sc:2.35,boss:1,far:3.6,summon:'robo',nsum:3,throwK:'barrel',glk:'thrower',desc:'A máquina de guerra do Barão Ferrugem, movida a carvão e raiva.'},
 wyrm:{name:'Dragão do Crepúsculo',hp:11000,spd:4.4,dmg:32,rate:2.8,gold:420,r:2.4,sc:1.95,boss:1,far:3.8,summon:'hound',nsum:4,throwK:'crystal',glk:'drake',desc:'O guardião do Fim da Linha. Ninguém nunca passou por ele.'}});
ELITEOK.push('robo','hound','bear');
SUBMIN.robo='robo';SUBMIN.hound='hound';SUBMIN.bear='goblin';
DROPK.push('goblin','robo','hound');

/* ---------- mundos ---------- */
WORLDS.push(
 {name:'Costa dos Naufrágios',sub:'Praias, falésias e o mar aberto',seed:4471,twist:.46,bio:['swamp','prairie','prairie','prairie','prairie'],end:'prairie',liquid:'water',col:'#4fb6e0',col2:'#1f5a8a',
  names:['Casa da Bruxa','Foz do Brejo','Praia das Conchas','Farol Velho','Baía dos Naufrágios','Porto Ferrugem'],stK:'town',finK:'town',
  feat:[{k:'lake',a:1,f0:.2,f1:.85},{k:'viaduct',a:2,f0:.25,f1:.65},{k:'lake',a:3,f0:.15,f1:.8},{k:'viaduct',a:4,f0:.3,f1:.62}],boss:'kraken',unlockT:[],unlockK:[],music:0,pal:'coast',noLily:1},
 {name:'Cidade das Engrenagens',sub:'Fábricas, chaminés e fumaça',seed:8093,twist:.5,bio:['prairie','canyon','canyon','canyon','canyon'],end:'canyon',liquid:'water',col:'#c98a4a',col2:'#4a3a32',
  names:['Porto Ferrugem','Pátio de Manobras','Rua das Caldeiras','Fundição Norte','Torre do Relógio','Palácio do Barão'],stK:'town',finK:'town',
  feat:[{k:'tunnel',a:1,f0:.35,f1:.55},{k:'gorge',a:2,f0:.42,f1:.6},{k:'viaduct',a:3,f0:.3,f1:.6},{k:'tunnel',a:4,f0:.35,f1:.55}],boss:'colossus',unlockT:[],unlockK:[],music:1,pal:'gear',noLily:1},
 {name:'Fim da Linha',sub:'Campos de âmbar sob o céu do crepúsculo',seed:9901,twist:.52,bio:['canyon','prairie','prairie','prairie','prairie'],end:'prairie',liquid:'water',col:'#d88ad0',col2:'#4a2a5a',
  names:['Palácio do Barão','Campos de Âmbar','Ruínas Antigas','Ponte das Nuvens','Portão do Crepúsculo','Fim da Linha'],stK:'town',finK:'town',
  feat:[{k:'lake',a:1,f0:.3,f1:.7},{k:'viaduct',a:2,f0:.3,f1:.62},{k:'gorge',a:3,f0:.4,f1:.6},{k:'tunnel',a:4,f0:.35,f1:.55}],boss:'wyrm',unlockT:[],unlockK:[],music:3,pal:'dusk'});

WAVESETS.push(
 [null,{mix:{goblin:.45,shield:.3,bat:.25},ev:[[.4,'shield',3],[.75,'manta',3]]},
  {mix:{goblin:.35,shield:.25,manta:.2,bomber:.1,thrower:.1},ev:[[.35,'manta',4],[.6,'brute',1],[.8,'SUB',0]]},
  {mix:{goblin:.3,shield:.25,manta:.2,thrower:.15,bomber:.1},ev:[[.3,'carrier',1],[.55,'ELITE','shield'],[.75,'manta',5]]},
  {mix:{goblin:.28,shield:.25,manta:.22,thrower:.12,brute:.05,bomber:.08},ev:[[.3,'brute',2],[.55,'ELITE','thrower'],[.8,'SUB',1]]},
  {mix:{goblin:.3,shield:.25,manta:.25,bomber:.1,thrower:.1},ev:[[.28,'BOSS',1]]}],
 [null,{mix:{goblin:.45,robo:.35,vulture:.2},ev:[[.4,'robo',3],[.75,'sabot',2]]},
  {mix:{goblin:.3,robo:.3,vulture:.15,sabot:.1,thrower:.15},ev:[[.35,'bear',1],[.6,'robo',5],[.8,'SUB',0]]},
  {mix:{goblin:.25,robo:.3,vulture:.15,bomber:.1,sabot:.1,thrower:.1},ev:[[.3,'cart',1],[.55,'ELITE','robo'],[.75,'bear',1]]},
  {mix:{goblin:.22,robo:.3,vulture:.15,bear:.05,sabot:.1,shield:.08,bomber:.1},ev:[[.3,'bear',2],[.55,'carrier',1],[.8,'SUB',1]]},
  {mix:{goblin:.25,robo:.3,vulture:.2,sabot:.1,bomber:.15},ev:[[.28,'BOSS',1]]}],
 [null,{mix:{hound:.45,goblin:.3,drake:.1,bat:.15},ev:[[.4,'hound',6],[.75,'drake',2]]},
  {mix:{hound:.35,goblin:.2,salam:.15,drake:.12,shaman:.06,bat:.12},ev:[[.35,'totem',1],[.6,'hound',8],[.8,'SUB',0]]},
  {mix:{hound:.3,ghost:.15,salam:.15,robo:.12,drake:.13,goblin:.15},ev:[[.3,'carrier',1],[.55,'ELITE','hound'],[.7,'brute',2]]},
  {mix:{hound:.3,robo:.14,salam:.14,ghost:.12,drake:.12,brute:.04,shaman:.06,bat:.08},ev:[[.3,'bear',2],[.55,'ELITE','salam'],[.8,'SUB',1]]},
  {mix:{hound:.35,salam:.2,drake:.15,ghost:.15,goblin:.15},ev:[[.28,'BOSS',1]]}]);
WHP0.push(2.45,2.8,3.2);GOLDM.push(1.28,1.36,1.45);START_GOLD.push(560,620,700);DMGM0.push(1.72,1.86,2);WRATE0.push(1.42,1.48,1.55);
AMBUSH.push(['goblin','shield','manta'],['robo','goblin','sabot'],['hound','hound','salam']);
SUBS.push([{t:'shield',n:'Caranguejo-Rei',ab:'slam',k:10},{t:'thrower',n:'Ciclope Pirata',ab:'volley',k:14}],
 [{t:'robo',n:'Autômato Capataz',ab:'slam',k:8},{t:'bear',n:'Urso de Caldeira Alfa',ab:'fire',k:4.5}],
 [{t:'hound',n:'Cão Alfa do Crepúsculo',ab:'pack',k:14},{t:'brute',n:'Brutamontes do Crepúsculo',ab:'fire',k:6}]);
TIPS.push(['Saindo do brejo para a Costa dos Naufrágios. Tem muito mar dos dois lados: cuidado com o que nada!','Raias-voadoras planam sobre a água. Metralhadora, balista e Tesla derrubam do céu.',
 'A Baleia-couraçada mora debaixo dos viadutos. Balista e canhão abrem a couraça.','Caranguejos têm casco duro: guarde a metralhadora para as raias.','O Senhor das Marés chama caranguejos e cospe água. Mantenha o trem consertado!'],
 ['A Cidade das Engrenagens é do Barão Ferrugem. Aqui tudo é ferro e vapor.','Autômatos não sentem bala nem fogo. A Bobina Tesla derrete as engrenagens deles.',
 'Ursos de Caldeira são lentos e enormes: canhão e balista resolvem.','Sabotadores travam torres. Derrube-os antes que subam no vagão.','O Colosso a Vapor é a arma final do Barão. Tesla e balista no máximo!'],
 ['O Fim da Linha. Ninguém nunca chegou até aqui.','Cães do Crepúsculo correm muito: congelador e lança-chamas seguram a matilha.',
 'Diabretes não queimam. Leve outra arma além do fogo.','Fantasmas voltaram: lampiões e sinalizador ajudam.','O Dragão do Crepúsculo é o último guardião. Use tudo o que aprendeu!']);

/* ---------- contratos ---------- */
CONTRACTS.push(
 [{n:'Sal e ferrugem',tx:'A estrada de ferro chegou ao mar. Leve a carga de remédios da Foz do Brejo até a Praia das Conchas. Os pescadores contam de raias que voam e de caranguejos do tamanho de um vagão.',ob:[{k:'kill',v:90},{k:'kt',t:'gat',v:40}]},
  {n:'O farol apagado',tx:'O Farol Velho apagou e os barcos estão batendo nas pedras. Um caranguejo gigante tomou a torre. Derrube o bicho e leve o óleo novo até a Baía dos Naufrágios.',ob:[{k:'sub',leg:3},{k:'hp',v:55}]},
  {n:'O que dorme na baía',tx:'Os marinheiros juram que algo enorme se mexe debaixo do Porto Ferrugem. Atravesse a baía, enfrente o que sair da água e abra o caminho para a cidade do Barão.',ob:[{k:'dyn',v:4},{k:'kt',t:'bal',v:30}]}],
 [{n:'Território do Barão',tx:'O Pátio de Manobras é a porta de entrada da Cidade das Engrenagens. O Barão Ferrugem soltou os autômatos dele nos trilhos. Atravesse até a Rua das Caldeiras.',ob:[{k:'kt',t:'tes',v:35},{k:'clean',v:1}]},
  {n:'Greve na fundição',tx:'Os operários da Fundição Norte pararam as máquinas e pediram ajuda: o Barão mandou um capataz de ferro para obrigá-los a trabalhar. Derrube o capataz e entregue os mantimentos.',ob:[{k:'sub',leg:3},{k:'gold',v:450}]},
  {n:'O Colosso a Vapor',tx:'O Barão Ferrugem fugiu para o palácio e ligou a sua última máquina. O Colosso a Vapor guarda a saída da cidade. Destrua a máquina e siga para o Fim da Linha.',ob:[{k:'hp',v:55},{k:'raid',leg:4}]}],
 [{n:'Campos de âmbar',tx:'Depois do palácio do Barão, os trilhos seguem por campos dourados que nenhum mapa mostra. Diz o diário do seu avô que ali começa o caminho para o Fim da Linha.',ob:[{k:'kill',v:120},{k:'kt',t:'gel',v:30}]},
  {n:'A ponte das nuvens',tx:'As Ruínas Antigas escondem uma ponte que atravessa o vale nas nuvens. Matilhas de cães do crepúsculo guardam a passagem. Atravesse sem perder o trem.',ob:[{k:'sub',leg:3},{k:'nofail'}]},
  {n:'O último guardião',tx:'O Portão do Crepúsculo é a última estação antes do Fim da Linha. Um dragão antigo dorme diante dele. Esta é a viagem que o seu avô nunca terminou.',ob:[{k:'hp',v:50},{k:'dyn',v:3}]}]);

/* ---------- paletas de cada mundo (sobre os biomas que já existem) ---------- */
const PALS={
 coast:{tc:{gP1:'#dcc78a',gP2:'#e6d39c',gP3:'#a8b56a',sand:'#f2e4b4',wet:'#cbbb8c',rockP:'#b9aa8e'},
  h:{prairie:(f,n,n2,d,wf)=>f(n,n2,d,wf)*.6-3.1*sstep(14,32,d)},
  light:{prairie:{fog:'#a6dcf2',sky:'#e2f6ff',gnd:'#c9b27a',hi:.58,sun:'#fff6e4',si:.74}},
  deco:{prairie:{palm:.12,dgrass:.18,shell:.05,drift:.05,rock:.05,bush:.04,crate:.02,wreck:.008,tgrass:.06,flowers1:.02}},rock:{prairie:'Pedras da falésia'}},
 gear:{tc:{cFloor:'#a09486',cFloor2:'#948878',cBands:['#a8604a','#8a4a3a','#b8785a','#7a726c','#9a8a7a']},
  h:{canyon:(f,n,n2,d,wf)=>f(n,n2,d,wf)*.45},
  light:{canyon:{fog:'#c8ae98',sky:'#f4dcc0',gnd:'#6a5446',hi:.62,sun:'#ffe2c0',si:.74}},
  deco:{canyon:{chimney:.06,pipe:.08,gear:.05,crate:.1,scrap:.12,brick:.06,dead:.04,shrub:.05,lamp:.03}},rock:{canyon:'Sucata no trilho'}},
 dusk:{tc:{gP1:'#9a72a8',gP2:'#83609a',gP3:'#d6a46a',rockP:'#6e5c80',sand:'#dcbc8e',wet:'#5e4c70'},
  h:{prairie:(f,n,n2,d,wf)=>f(n,n2,d,wf)+Math.min(Math.max(0,d-26)*.5,10)*wf},
  light:{prairie:{fog:'#cf92b0',sky:'#ffcfa6',gnd:'#4a3050',hi:.6,sun:'#ffd2a0',si:.72}},
  deco:{prairie:{amber:.1,pillar:.05,frock:.05,autumn:.07,dgrass:.15,flowers2:.06,arch:.012,mossrock:.03}},rock:{prairie:'Ruínas no trilho'}}};
/* a primeira etapa de cada mundo continua no visual do mundo anterior */
Object.assign(PALS.gear.tc,PALS.coast.tc);PALS.gear.h=Object.assign({},PALS.coast.h,PALS.gear.h);PALS.gear.light.prairie=PALS.coast.light.prairie;PALS.gear.deco.prairie=PALS.coast.deco.prairie;
PALS.dusk.tc=Object.assign({},PALS.gear.tc,PALS.dusk.tc);PALS.dusk.light.canyon=PALS.gear.light.canyon;PALS.dusk.h.canyon=PALS.gear.h.canyon;PALS.dusk.deco.canyon=PALS.gear.deco.canyon;PALS.dusk.rock=Object.assign({},PALS.gear.rock,PALS.dusk.rock);
let _palBase=null;
function palApply(w){
 if(!_palBase){_palBase={tc:{},bio:{},rock:Object.assign({},ROCKNAME)};for(const k in TC)_palBase.tc[k]=TC[k];for(const k of BKEYS)_palBase.bio[k]={h:BIOMES[k].h,light:BIOMES[k].light,deco:BIOMES[k].deco}}
 for(const k in _palBase.tc)TC[k]=_palBase.tc[k];for(const k of BKEYS)Object.assign(BIOMES[k],_palBase.bio[k]);Object.assign(ROCKNAME,_palBase.rock);
 const P=w&&w.pal&&PALS[w.pal];
 if(P){for(const k in P.tc||{}){const v=P.tc[k];TC[k]=Array.isArray(v)?v.map(hex):hex(v)}
  for(const k in P.h||{}){const f=_palBase.bio[k].h,g=P.h[k];BIOMES[k].h=(n,n2,d,wf)=>g(f,n,n2,d,wf)}
  for(const k in P.light||{})BIOMES[k].light=P.light[k];for(const k in P.deco||{})BIOMES[k].deco=P.deco[k];Object.assign(ROCKNAME,P.rock||{})}
 for(const k of BKEYS){const L=BIOMES[k].light;BIOMES[k].LC={fog:new THREE.Color(L.fog),sky:new THREE.Color(L.sky),gnd:new THREE.Color(L.gnd),sun:new THREE.Color(L.sun)}}}
{const _bw=buildWorld;buildWorld=async function(wi,prog,wd){palApply(wd||WORLDS[wi]);return _bw(wi,prog,wd)}}

/* ---------- decoração nova ---------- */
function decoGeos2(){if(DECO.palm)return;srand(777);
 const palmLeaves=(y)=>[0,1,2,3,4,5,6].map(k=>{const a=k/7*TAU;return P(CONE(.32,2.3,3),k%2?'#3f9a4a':'#52b25a',Math.cos(a)*1.0,y-.25,Math.sin(a)*1.0,Math.sin(a)*1.25,0,-Math.cos(a)*1.25,1,1,.28)});
 DECO.palm=M([...[0,1,2,3,4].map(k=>P(CYL(.17-.015*k,.2-.015*k,.95,6),k%2?'#8a6a48':'#9c7a52',k*.12,.47+k*.92,0,0,0,-.12)),...palmLeaves(4.95).map(g=>g.translate(.6,0,0)),P(ICO(.16,0),'#6b4a2e',.62,4.7,.12),P(ICO(.16,0),'#6b4a2e',.48,4.7,-.12)]);
 DECO.shell=M([P(ICO(.22,0),'#f4d6c8',0,.08,0,0,0,0,1.2,.45,1),P(CONE(.1,.32,5),'#f0c0a8',.4,.1,.2,0,0,1.4),P(ICO(.12,0),'#ffffff',-.3,.05,.25,0,0,0,1,.5,1)]);
 DECO.drift=M([P(CYL(.14,.2,2.6,5),'#b9a58a',0,.16,0,0,.4,Math.PI/2),P(CYL(.06,.1,.9,4),'#a89478',.6,.35,.3,0,0,.9)]);
 DECO.crate=M([sh(P(BOX(1,1,1),'#a8763e',0,.5,0)),P(BOX(1.04,.12,1.04),'#6b4a2e',0,.15,0),P(BOX(1.04,.12,1.04),'#6b4a2e',0,.85,0),sh(P(BOX(.8,.8,.8),'#b8864a',.85,.4,.3,0,.4,0))]);
 DECO.wreck=M([sh(P(BOX(2.2,1.6,7),'#6b4a2e',0,.6,0,.15,0,.35)),P(BOX(2.3,.2,7.1),'#8a6a48',0,1.45,0,.15,0,.35),P(CYL(.12,.15,5,5),'#5a3e26',.3,3.2,.5,.1,0,.4),P(BOX(.1,2.6,2.4),'#e8dcc4',.9,3.4,.6,.1,0,.4)]);
 DECO.chimney=M([sh(P(CYL(.55,.75,6.5,8),'#8a4a3a',0,3.25,0)),P(CYL(.62,.62,.3,8),'#3a3234',0,6.5,0),P(CYL(.6,.6,.18,8),'#d9a24a',0,4.4,0),sh(P(BOX(1.8,1.2,1.8),'#6e3a30',0,.6,0))]);
 DECO.pipe=M([P(CYL(.28,.28,5,8),'#a8683a',0,.9,0,0,0,Math.PI/2),P(CYL(.36,.36,.25,8),'#d9a24a',-1.6,.9,0,0,0,Math.PI/2),P(CYL(.36,.36,.25,8),'#d9a24a',1.6,.9,0,0,0,Math.PI/2),P(BOX(.3,.9,.3),'#4a4244',-2,.45,0),P(BOX(.3,.9,.3),'#4a4244',2,.45,0),P(CYL(.28,.28,1.6,8),'#a8683a',2.5,1.6,0)]);
 const gearG=(r,n,col)=>{const pp=[P(CYL(r,r,.28,16),col,0,0,0,Math.PI/2),P(CYL(r*.3,r*.3,.34,10),'#3a3234',0,0,0,Math.PI/2)];for(let k=0;k<n;k++){const a=k/n*TAU;pp.push(P(BOX(.28,r*.32,.28),col,Math.cos(a)*r,Math.sin(a)*r,0,0,0,a-Math.PI/2))}return M(pp)};
 DECO.gear=M([gearG(1.3,12,'#b8823a').translate(0,1.3,0),gearG(.8,9,'#8a6a48').rotateY(.3).translate(1.2,.8,.6)]);
 DECO.scrap=M([sh(P(BOX(1.2,.5,.9),'#5a5250',0,.25,0,.1,.4,.1)),P(CYL(.2,.2,1.4,6),'#8a5a3a',.5,.35,.3,.3,0,1.2),sh(P(DOD(.5),'#6e6660',-.5,.3,-.3)),P(BOX(.8,.08,.8),'#a8683a',.1,.55,-.1,.3,.2,.2)]);
 DECO.brick=M([sh(P(BOX(3.2,2.6,.6),'#9a5a44',0,1.3,0)),P(BOX(.9,1.1,.65),'#2a2024',-.6,1.5,0),P(BOX(1.4,1.6,.6),'#8a4a3a',1.6,.8,.4,0,.5,0),P(BOX(3.3,.2,.7),'#55504c',0,2.65,0)]);
 DECO.lamp=M([P(CYL(.07,.1,3.4,6),'#2a2426',0,1.7,0),P(BOX(.36,.46,.36),'#ffd76a',0,3.5,0),P(CONE(.32,.3,4),'#2a2426',0,3.88,0,0,Math.PI/4,0)]);
 DECO.amber=M([P(CYL(0,.36,2.2,5),'#ffc25a',0,1.1,0,0,0,.12),P(CYL(0,.26,1.5,5),'#ff9a4a',.4,.75,.1,0,0,-.4),P(CYL(0,.24,1.3,5),'#ffe08a',-.35,.65,-.15,.3,0,.4),P(DOD(.5),'#5a4466',0,.12,0,0,0,0,1.2,.4,1.2)]);
 DECO.pillar=M([sh(P(CYL(.5,.55,4.2,10),'#d8c8b0',0,2.1,0)),P(BOX(1.4,.35,1.4),'#c4b298',0,4.35,0),P(BOX(1.5,.4,1.5),'#bca88c',0,.2,0),P(CYL(.5,.5,.3,10),'#bca88c',.9,.15,.6,1.2,0,.3)]);
 DECO.arch=M([sh(P(CYL(.55,.6,5,10),'#d8c8b0',-2.4,2.5,0)),sh(P(CYL(.55,.6,5,10),'#d8c8b0',2.4,2.5,0)),P(BOX(6,.8,1.3),'#c4b298',0,5.3,0),P(BOX(1.2,.7,1.2),'#e0b070',0,5.9,0)]);
 DECO.frock=M([sh(P(DOD(1.1),'#7a6a8a',0,4.2,0,.2,.5,0,1.3,.7,1.1)),P(CONE(.9,1.6,6),'#5e4c70',0,3.2,0,Math.PI,0,0),P(ICO(.18,0),'#ffc25a',.6,4.9,.3),P(CYL(.03,.03,2.6,3),'#ffe08a',0,1.5,0)]);
 for(const k of['palm','shell','drift','crate','wreck','chimney','pipe','gear','scrap','brick','lamp','amber','pillar','arch','frock'])DECO[k].userData.keep=1;
 Object.assign(DECODEF,{palm:V1,shell:{},drift:{cast:1},crate:{cast:1},wreck:{cast:1},chimney:{cast:1},pipe:{cast:1},gear:{cast:1},scrap:{cast:1},brick:{cast:1},lamp:{cast:1},amber:{glow:1,cast:1},pillar:{cast:1},arch:{cast:1},frock:{cast:1}});
 Object.assign(TALL,{palm:1,chimney:1,pillar:1,arch:1,frock:1,brick:1,wreck:1})}
{const _dg=decoGeos;decoGeos=function(){_dg();decoGeos2()}}
/* ================= esqueletos: personagens com ossos e pele (SkinnedMesh) =================
   cada tipo tem um esqueleto (THREE.Bone) e um corpo desenhado em volta dele; a pele segue os ossos
   com pesos suaves nas juntas (joelho, cotovelo, coluna, cauda, asas). A pose é calculada a cada quadro. */
const SKUP=new THREE.Vector3(0,1,0),_kv=new THREE.Vector3(),_kd=new THREE.Vector3();
const QE=(x=0,y=0,z=0)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));
const v3a=(a,x=0,y=0,z=0)=>[a[0]+x,a[1]+y,a[2]+z];
const mir=a=>[-a[0],a[1],a[2]];
function PQ(geo,col,pos,q,sc){const g=geo.index?geo.toNonIndexed():geo.clone();
 _m4.compose(_kv.set(pos[0],pos[1],pos[2]),q||new THREE.Quaternion(),_s.set(...(sc||[1,1,1])));g.applyMatrix4(_m4);
 const c=new THREE.Color(col),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}
 g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
const LATHE=(prof,rs=7)=>new THREE.LatheGeometry(prof.map(([r,y])=>new THREE.Vector2(Math.max(r,.002),y)),rs);
function tubeProf(L,r0,r1,hs,cap){const p=[[0,-r0*cap],[r0*.72,-r0*cap*.62]];for(let i=0;i<=hs;i++){const t=i/hs;p.push([lerp(r0,r1,t),t*L])}p.push([r1*.72,L+r1*cap*.62],[0,L+r1*cap]);return p}
/* tubo de a até b (membros, pescoço, cauda) */
function seg(a,b,r0,r1,col,o={}){_kd.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const L=_kd.length(),q=new THREE.Quaternion().setFromUnitVectors(SKUP,_kd.normalize());
 const prof=o.prof?o.prof.map(([t,r])=>[r,t*L]):tubeProf(L,r0,r1,o.hs??3,o.cap??.7);return PQ(LATHE(prof,o.rs??7),col,a,q,[o.sx||1,1,o.sz||1])}
/* corpo de revolução vertical com perfil [raio, y] */
const lathe=(prof,col,sx=1,sz=1,x=0,z=0,rs=8)=>PQ(LATHE(prof,rs),col,[x,0,z],null,[sx,1,sz]);
const ball=(c,r,col,s,det=1,rot)=>PQ(ICO(r,det),col,c,rot?QE(...rot):null,s);
const bx=(c,w,h,d,col,rot)=>PQ(BOX(w,h,d),col,c,rot?QE(...rot):null);
const cn=(c,r,h,col,rot,s=5)=>PQ(CONE(r,h,s),col,c,rot?QE(...rot):null);
const rk=(c,r,col,s,rot)=>PQ(DOD(r),col,c,rot?QE(...rot):null,s);
/* cone apontando na direção dir (tufos de pelo, espinhos, garras) */
function spike(c,dir,r,h,col,s=4){_kd.set(...dir).normalize();const q=new THREE.Quaternion().setFromUnitVectors(SKUP,_kd);const g=PQ(CONE(r,h,s),col,[0,0,0],q);g.translate(c[0]+_kd.x*h*.5,c[1]+_kd.y*h*.5,c[2]+_kd.z*h*.5);return g}
/* membrana dupla face (asas, capa) a partir de duas linhas de pontos */
function membrane(top,bot,col,col2){const pos=[],cl=[],c1=new THREE.Color(col),c2=new THREE.Color(col2||col);
 const tri=(a,b,c,ca,cb,cc)=>{pos.push(...a,...b,...c,...a,...c,...b);for(const k of[ca,cb,cc,ca,cc,cb])cl.push(k.r,k.g,k.b)};
 for(let i=0;i<top.length-1;i++){tri(top[i],bot[i],top[i+1],c1,c2,c1);tri(top[i+1],bot[i],bot[i+1],c1,c2,c2)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));return g}

/* esqueleto: [nome, pai, x, y, z] com a posição de cada junta no modelo em pé */
function SKL(list){const ix={},par=[],pos=[];list.forEach(([n,p,x,y,z],i)=>{ix[n]=i;par.push(p?ix[p]:-1);pos.push(new THREE.Vector3(x,y,z))});
 return{list,ix,par,pos,j:n=>{const v=pos[ix[n]];if(!v)throw Error('osso '+n);return[v.x,v.y,v.z]}}}
function addBone(sk,n,p,x,y,z){if(sk.ix[n]!==undefined)return;sk.list.push([n,p,x,y,z]);sk.ix[n]=sk.list.length-1;sk.par.push(sk.ix[p]);sk.pos.push(new THREE.Vector3(x,y,z))}
/* pele: cada peça segue uma cadeia de ossos; perto de cada junta o peso passa suavemente para o próximo osso */
function skinGeo(sk,parts,R0,ao){const reg=parts.filter(p=>!p.glow),glo=parts.filter(p=>p.glow),ord=[...reg,...glo];
 let n=0;for(const p of ord)n+=p.g.attributes.position.count;
 const pos=new Float32Array(n*3),col=new Float32Array(n*3),si=new Uint16Array(n*4),sw=new Float32Array(n*4),v=new THREE.Vector3();let o=0;
 for(const p of ord){const PA=p.g.attributes.position,CA=p.g.attributes.color,ch=p.c.map(b=>{const i=sk.ix[b];if(i===undefined)throw Error('osso '+b);return i}),r=p.r??R0;
  const js=[],ds=[];for(let k=1;k<ch.length;k++){const a=sk.pos[ch[k]],nx=k+1<ch.length?sk.pos[ch[k+1]]:a.clone().multiplyScalar(2).sub(sk.pos[ch[k-1]]);js.push(a);ds.push(nx.clone().sub(a).normalize())}
  for(let i=0;i<PA.count;i++){v.fromBufferAttribute(PA,i);const q=o+i;pos[q*3]=v.x;pos[q*3+1]=v.y;pos[q*3+2]=v.z;
   const k0=p.glow||!ao?1:.74+.26*sstep(0,ao,v.y);col[q*3]=CA.getX(i)*k0;col[q*3+1]=CA.getY(i)*k0;col[q*3+2]=CA.getZ(i)*k0;
   const w=new Array(ch.length).fill(0);let m=1;for(let k=0;k<js.length;k++){const t=sstep(-r,r,_kv.copy(v).sub(js[k]).dot(ds[k]));w[k]=m*(1-t);m*=t}w[ch.length-1]+=m;
   const idx=w.map((x,k)=>k).sort((a,b)=>w[b]-w[a]).slice(0,4);let s=0;for(const k of idx)s+=w[k];idx.forEach((k,j)=>{si[q*4+j]=ch[k];sw[q*4+j]=w[k]/s})}
  o+=PA.count}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
 g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));g.computeVertexNormals();
 let nr=0;for(const p of reg)nr+=p.g.attributes.position.count;g.addGroup(0,nr,0);if(n>nr)g.addGroup(nr,n-nr,1);g.computeBoundingSphere();g.userData.keep=1;return g}
/* um esqueleto novo por inimigo; geometria e matrizes inversas são compartilhadas */
function skinInst(T){const bones=T.sk.list.map(()=>new THREE.Bone());
 T.sk.par.forEach((p,i)=>{const b=bones[i];b.position.copy(T.sk.pos[i]);if(p>=0){b.position.sub(T.sk.pos[p]);bones[p].add(b)}});
 const sm=new THREE.SkinnedMesh(T.geo,T.glow?[MAT.ch,MAT.glow]:MAT.ch);sm.add(bones[0]);sm.updateMatrixWorld(true);
 if(!T.inv){const s=new THREE.Skeleton(bones);T.inv=s.boneInverses;sm.bind(s)}else sm.bind(new THREE.Skeleton(bones,T.inv));
 sm.castShadow=true;sm.frustumCulled=false;sm.userData.mat=sm.material;const B={};T.sk.list.forEach(([n],i)=>B[n]=bones[i]);return{sm,B}}

/* ---------- bípedes ---------- */
function bipedSK(o,extra=[]){const h=o.hip,sy=o.sy,ex=o.ex??.02,kn=o.kn??h*.5,an=o.an??h*.1;return SKL([
 ['root',null,0,0,0],['hips','root',0,h,0],['spine','hips',0,h+o.sp,0],['chest','spine',0,h+o.ch,0],['neck','chest',0,o.nk,0],['head','neck',0,o.hd,o.hz||0],
 ['upperArmL','chest',-o.sx,sy,0],['forearmL','upperArmL',-o.sx-ex,sy-o.ua,0],['handL','forearmL',-o.sx-ex*1.6,sy-o.ua-o.fa,0],
 ['upperArmR','chest',o.sx,sy,0],['forearmR','upperArmR',o.sx+ex,sy-o.ua,0],['handR','forearmR',o.sx+ex*1.6,sy-o.ua-o.fa,0],
 ['thighL','hips',-o.lx,h,0],['shinL','thighL',-o.lx,kn,.02],['footL','shinL',-o.lx,an,0],
 ['thighR','hips',o.lx,h,0],['shinR','thighR',o.lx,kn,.02],['footR','shinR',o.lx,an,0],...extra])}
/* corpo padrão: pernas, braços, mãos, pescoço; o tronco e a cabeça ficam a cargo de cada personagem */
function limbs(sk,o){const j=sk.j,P=[];
 for(const S of['L','R']){
  P.push({g:seg(j('thigh'+S),j('shin'+S),o.lr0,o.lr1,o.pants,{hs:4}),c:['hips','thigh'+S,'shin'+S]},
   {g:seg(j('shin'+S),j('foot'+S),o.lr1,o.lr2,o.pants2||o.pants,{hs:4}),c:['thigh'+S,'shin'+S,'foot'+S]},
   {g:bx(v3a(j('foot'+S),0,-j('foot'+S)[1]*.45,o.fl*.22),o.fw,o.fh,o.fl,o.boot),c:['foot'+S]});
  if(o.sole)P.push({g:bx(v3a(j('foot'+S),0,-j('foot'+S)[1]*.45-o.fh*.45,o.fl*.24),o.fw*1.06,o.fh*.25,o.fl*1.04,o.sole),c:['foot'+S]});
  P.push({g:seg(j('upperArm'+S),j('forearm'+S),o.ar0,o.ar1,o.sleeve||o.skin,{hs:4}),c:['chest','upperArm'+S,'forearm'+S]},
   {g:seg(j('forearm'+S),j('hand'+S),o.ar1,o.ar2,o.arm2||o.skin,{hs:4}),c:['upperArm'+S,'forearm'+S,'hand'+S]},
   {g:ball(v3a(j('hand'+S),0,-o.hr*.5,0),o.hr,o.glove||o.skin,[1,1.15,1]),c:['hand'+S]})}
 P.push({g:seg(j('chest'),j('head'),o.nr,o.nr*.9,o.neck||o.skin,{hs:3}),c:['chest','neck','head']});return P}
/* rosto: olhos com brilho, sobrancelhas, boca */
function face(c,o){const P=[],E=[],e=o.es,ey=c[1]+o.ey,ez=c[2]+o.ez,s=o.esz;
 for(const sg of[-1,1]){E.push(ball([c[0]+sg*e,ey,ez],s,o.sclera||'#fff6dc',[1,1.15,.55]),ball([c[0]+sg*e*.96,ey-s*.05,ez+s*.42],s*.52,o.pupil||'#1d140e',[1,1.1,.6]),
   ball([c[0]+sg*e*.9-sg*s*.2,ey+s*.3,ez+s*.62],s*.17,'#ffffff',[1,1,.5],0));
  if(o.brow)P.push(bx([c[0]+sg*e,ey+s*1.25,ez+s*.1],s*1.8,s*.42,s*.5,o.brow,[0,0,sg*(o.browA??.3)]))}
 if(o.mouth)P.push(bx([c[0],c[1]+o.my,c[2]+o.mz],o.mw,o.mh,s*.6,o.mouth));
 if(o.teeth)for(const t of o.teeth)P.push(cn([c[0]+t[0],c[1]+o.my+t[1],c[2]+o.mz+s*.2],t[2],t[3],'#fffbea',[t[4]?0:Math.PI,0,0],4));
 return[...P.map(g=>({g,c:['head']})),...E.map(g=>({g,c:['eyes'],eyeAt:[0,ey,ez]}))]}
const T_=(...b)=>b;

/* ---------- catálogo de personagens ---------- */
function gobSK(){return bipedSK({hip:.5,sp:.16,ch:.36,nk:1.06,hd:1.3,sx:.27,sy:1,ua:.24,fa:.22,lx:.12,kn:.27,an:.06})}
function gobBody(sk,c){const j=sk.j,P=limbs(sk,{lr0:.085,lr1:.07,lr2:.062,pants:c.pants,boot:'#2e241b',sole:'#1d140e',fw:.15,fh:.1,fl:.26,ar0:.066,ar1:.056,ar2:.05,skin:c.skin,hr:.072,nr:.07});
 P.push({g:lathe([[0,.42],[.17,.44],[.22,.55],[.23,.72],[.25,.9],[.23,1.0],[.14,1.07],[0,1.09]],c.cloth,1.12,.86),c:['hips','spine','chest']},
  {g:ball([0,.78,.15],.14,c.belly||c.skin,[1.1,1.3,.5]),c:['spine']},
  {g:lathe([[.235,.47],[.245,.53],[.235,.56]],'#4a3020',1.12,.88,0,0),c:['hips']},{g:bx([0,.52,.22],.1,.09,.04,'#f0b93a'),c:['hips']},
  {g:bx([0,.35,.17],.2,.24,.04,c.loin||'#6e4a2a',[.12,0,0]),c:['hips']});
 const hc=[0,1.3,.02],hs=c.headS||[1.12,.95,1];addBone(sk,'earL','head',-.24,1.35,-.01);addBone(sk,'earR','head',.24,1.35,-.01);
 P.push({g:ball(hc,.3,c.skin,hs),c:['head']},{g:cn([.33,1.36,-.02],.09,.44,c.skin,[0,0,-1.22]),c:['earR']},{g:cn([-.33,1.36,-.02],.09,.44,c.skin,[0,0,1.22]),c:['earL']},
  {g:cn([.3,1.37,0],.05,.26,dk(c.skin,.8),[0,0,-1.22]),c:['earR']},{g:cn([-.3,1.37,0],.05,.26,dk(c.skin,.8),[0,0,1.22]),c:['earL']},
  {g:cn([0,1.27,.33],.065,.2,dk(c.skin,.92),[Math.PI/2,0,0],5),c:['head']},...face(hc,{es:.12,ey:.06,ez:.25,esz:.085,brow:dk(c.skin,.45),mouth:'#4a1c16',my:-.13,mz:.27,mw:.18,mh:.05,teeth:[[.05,.02,.022,.06],[-.05,.02,.022,.06]]}));
 return P}
function bruteSK(s=1){return bipedSK({hip:.88*s,sp:.25*s,ch:.6*s,nk:1.74*s,hd:1.98*s,hz:.12*s,sx:.66*s,sy:1.62*s,ua:.44*s,fa:.42*s,lx:.24*s,kn:.46*s,an:.08*s,ex:.05*s})}
function bruteBody(sk,c){const j=sk.j,P=limbs(sk,{lr0:.19,lr1:.15,lr2:.13,pants:c.pants,boot:c.boot||'#3a2a1e',fw:.3,fh:.16,fl:.44,ar0:.17,ar1:.15,ar2:.16,skin:c.skin,hr:.17,nr:.17,glove:c.glove,arm2:c.arm2});
 P.push({g:lathe([[0,.72],[.34,.76],[.46,.95],[.5,1.15],[.56,1.4],[.6,1.6],[.5,1.74],[.26,1.82],[0,1.84]],c.skin,1.22,.86),c:['hips','spine','chest']},
  {g:lathe([[.37,.72],[.47,.82],[.5,1.0],[.47,1.08],[0,1.1]],c.cloth,1.24,.9),c:['hips','spine']},
  {g:lathe([[.48,1.04],[.5,1.1],[.48,1.14]],'#4a3020',1.25,.92),c:['spine']},
  {g:bx([.62,1.72,-.02],.34,.12,.42,c.pad||'#6e4a2a',[0,0,-.3]),c:['chest','upperArmR']},{g:bx([-.62,1.72,-.02],.34,.12,.42,c.pad||'#6e4a2a',[0,0,.3]),c:['chest','upperArmL']});
 const hc=[0,1.98,.14];
 P.push({g:ball(hc,.3,c.skin,[1.05,1,1]),c:['head']},{g:bx([0,1.86,.24],.42,.16,.2,c.skin),c:['head']},
  ...face(hc,{es:.12,ey:.06,ez:.25,esz:.065,brow:c.hair||dk(c.skin,.4),browA:.45,mouth:'#4a1c16',my:-.14,mz:.27,mw:.26,mh:.06,teeth:[[.1,.06,.03,.12,1],[-.1,.06,.03,.12,1]],pupil:c.eye||'#d8402f'}));
 if(c.hair)P.push({g:ball([0,2.18,.08],.2,c.hair,[1,.5,1.1]),c:['head']});
 return P}

const CHARS={
 goblin:()=>{const sk=gobSK(),c={skin:'#7cc34a',cloth:'#8a5a3a',pants:'#4a3a2a'},P=gobBody(sk,c),h=sk.j('handR');
  P.push({g:bx(v3a(h,0,-.05,.2),.045,.03,.34,'#c3cad3'),c:['handR']},{g:bx(v3a(h,0,-.05,.04),.07,.07,.1,'#6b4a2e'),c:['handR']},{g:bx(v3a(h,0,-.05,.1),.13,.03,.03,'#8a8f99'),c:['handR']});
  return{sk,P,cfg:{kind:'biped',atk:'swing',stride:.72,bob:.06},ao:.9}},
 bomber:()=>{const sk=gobSK(),c={skin:'#86c94f',cloth:'#c8423a',pants:'#3a3530'},P=gobBody(sk,c);
  P.push({g:ball([0,1.47,.0],.29,'#c8423a',[1.1,.45,1.05]),c:['head']},{g:bx([0,1.34,-.27],.08,.18,.06,'#c8423a',[.3,0,0]),c:['head']},
   {g:seg([.2,1.38,.2],[-.2,1.38,.2],.06,.06,'#5a3a22',{rs:6}),c:['head']},
   {g:PQ(CYL(.07,.07,.05,8),'#7fd0ff',[.11,1.37,.29],QE(Math.PI/2,0,0)),c:['head']},{g:PQ(CYL(.07,.07,.05,8),'#7fd0ff',[-.11,1.37,.29],QE(Math.PI/2,0,0)),c:['head']},
   {g:PQ(CYL(.2,.2,.42,9),'#8a5a34',[0,.86,-.3],QE(0,0,Math.PI/2)),c:['chest']},{g:PQ(CYL(.21,.21,.05,9),'#3a3f48',[.12,.86,-.3],QE(0,0,Math.PI/2)),c:['chest']},{g:PQ(CYL(.21,.21,.05,9),'#3a3f48',[-.12,.86,-.3],QE(0,0,Math.PI/2)),c:['chest']},
   {g:seg([0,1.05,-.3],[.05,1.22,-.34],.015,.015,'#2b2e35',{rs:4}),c:['chest']},{g:ball([.05,1.25,-.34],.06,'#ffcf4a',null,0),c:['chest'],glow:1});
  return{sk,P,cfg:{kind:'biped',atk:'bomb',stride:.8,bob:.07,marks:{fuse:['chest',[.05,1.25,-.34]]}},ao:.9}},
 thrower:()=>{const sk=gobSK(),c={skin:'#93c95a',cloth:'#3f6fae',pants:'#3a3a4a'},P=gobBody(sk,c),h=sk.j('handR');
  P.push({g:cn([0,1.5,-.06],.36,.52,'#3f6fae',[-.25,0,0],7),c:['head']},{g:ball([0,1.4,-.12],.3,'#35609a',[1.1,.8,1]),c:['head']},
   {g:rk(v3a(h,0,-.12,.04),.1,'#9a948a'),c:['handR']},{g:bx([-.24,.55,.02],.14,.16,.12,'#8a6a3a',[0,0,.15]),c:['hips']},{g:rk([-.24,.65,.02],.06,'#9a948a'),c:['hips']});
  return{sk,P,cfg:{kind:'biped',atk:'throw',stride:.7,bob:.06},ao:.9}},
 shield:()=>{const sk=gobSK(),c={skin:'#79b84a',cloth:'#7d8794',pants:'#3a3a4a'},P=gobBody(sk,c),hL=sk.j('handL'),hR=sk.j('handR');
  P.push({g:lathe([[.33,1.33],[.34,1.42],[.28,1.56],[.12,1.63],[0,1.64]],'#9aa3ad',1.05,1),c:['head']},{g:bx([0,1.66,0],.07,.16,.34,'#c43c32'),c:['head']},
   {g:ball([.3,.97,0],.12,'#9aa3ad',[1,.6,1.1]),c:['chest','upperArmR']},{g:ball([-.3,.97,0],.12,'#9aa3ad',[1,.6,1.1]),c:['chest','upperArmL']},
   {g:bx(v3a(hL,0,-.1,0),.56,.07,.62,'#a7b0ba'),c:['handL']},{g:bx(v3a(hL,0,-.14,0),.5,.02,.08,'#c43c32'),c:['handL']},{g:bx(v3a(hL,0,-.14,0),.08,.02,.5,'#c43c32'),c:['handL']},
   {g:ball(v3a(hL,0,-.15,0),.06,'#f0b93a'),c:['handL']},
   {g:seg(v3a(hR,0,-.05,-.12),v3a(hR,0,-.05,.5),.025,.025,'#6b4a2e',{rs:5}),c:['handR']},{g:ball(v3a(hR,0,-.05,.55),.1,'#8a929c',null,0),c:['handR']},
   ...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]].map(d=>({g:spike(v3a(hR,0,-.05,.55),d,.035,.12,'#c3cad3'),c:['handR']})));
  return{sk,P,cfg:{kind:'biped',atk:'bash',stride:.6,bob:.05},ao:.9}},
 shaman:()=>{const sk=gobSK(),c={skin:'#5fae8a',cloth:'#7a3a8a',pants:'#3a2a3a'},P=gobBody(sk,c),h=sk.j('handR');
  P.push({g:lathe([[.2,.62],[.27,.5],[.33,.3],[.38,.12],[0,.1]],'#6a2f7a',1.1,1,0,0,9),c:['hips']},{g:lathe([[.39,.11],[.4,.16],[.36,.18]],'#ffd04a',1.1,1,0,0,9),c:['hips']},
   ...[-.5,-.25,0,.25,.5].map((a,k)=>({g:cn([Math.sin(a)*.22,1.55+Math.cos(a)*.08,-.12],.05,.4,['#e8463a','#ffd04a','#4fa6d6','#ffd04a','#e8463a'][k],[-.35,0,-a*1.4],4),c:['head']})),
   ...[0,1,2,3,4,5].map(k=>({g:cn([Math.cos(k/5*Math.PI)*.22,1.0-Math.sin(k/5*Math.PI)*.06,.17],.03,.09,'#fffbea',[Math.PI,0,0],3),c:['chest']})),
   {g:seg(v3a(h,0,-.5,0),v3a(h,0,.62,0),.03,.025,'#6b4a2e',{rs:5,hs:2}),c:['handR']},{g:cn(v3a(h,0,.62,0),.09,.16,'#8a6a3a',[Math.PI,0,0],5),c:['handR']},
   {g:ball(v3a(h,0,.72,0),.11,'#7dff9a',null,1),c:['handR'],glow:1});
  return{sk,P,cfg:{kind:'biped',atk:'cast',stride:.42,bob:.04,marks:{orb:['handR',v3a(h,0,.72,0)]}},ao:.9}},
 brute:()=>{const sk=bruteSK(),c={skin:'#a8957d',cloth:'#8a5a3a',pants:'#5a4632',hair:'#5a4a3a'},P=bruteBody(sk,c),h=sk.j('handR');
  P.push({g:seg(v3a(h,0,-.08,-.12),v3a(h,0,.18,1.35),.08,.22,'#7a5232',{hs:2,rs:7}),c:['handR']},
   ...[[1,0,.2],[-1,0,.2],[0,1,.3],[.7,.7,0],[-.7,.7,0]].map(d=>({g:spike(v3a(h,d[0]*.17,.12+d[1]*.17,1.15),d,.045,.16,'#d8d0c0'),c:['handR']})),
   {g:lathe([[0,1.3],[.42,1.32],[.4,1.5],[0,1.52]],'#c9b69a',1.2,.3,0,.4),c:['chest']});
  return{sk,P,cfg:{kind:'biped',atk:'swing',stride:.55,bob:.12,heavy:1},ao:1.6}},
 king:()=>{const sk=bruteSK(),c={skin:'#7cc34a',cloth:'#7b3fa0',pants:'#4a2a5a',hair:'#3a2a1a',eye:'#ffe14d',pad:'#ffd04a',glove:'#ffd04a'},P=bruteBody(sk,c),h=sk.j('handR');
  P.push({g:lathe([[0,1.25],[.44,1.28],[.42,1.55],[0,1.58]],'#ffd04a',1.15,.32,0,.42),c:['chest']},{g:ball([0,1.42,.56],.08,'#d9483b'),c:['chest']},
   {g:lathe([[.27,2.2],[.28,2.34],[.26,2.36]],'#ffd04a',1,1,0,.12,10),c:['head']},
   ...[0,1,2,3,4].map(k=>{const a=k/5*TAU;return{g:cn([Math.cos(a)*.25,2.44,.12+Math.sin(a)*.25],.06,.2,'#ffd04a',null,4),c:['head']}}),
   {g:ball([0,2.29,.4],.05,'#d9483b',null,0),c:['head'],glow:1},
   {g:membrane([[-.62,1.74,-.38],[-.3,1.78,-.46],[0,1.8,-.48],[.3,1.78,-.46],[.62,1.74,-.38]],[[-.8,.5,-.62],[-.4,.45,-.72],[0,.44,-.74],[.4,.45,-.72],[.8,.5,-.62]],'#c43c32','#8a2a22'),c:['chest','spine','hips'],r:.35},
   {g:seg(v3a(h,0,-.3,0),v3a(h,0,.2,1.1),.06,.06,'#ffd04a',{rs:6}),c:['handR']},{g:ball(v3a(h,0,.24,1.2),.2,'#d9483b'),c:['handR']},{g:lathe([[.12,0],[.14,.06],[0,.1]],'#ffd04a',1,1,h[0],h[2]+1.08),c:['handR']});
  P[P.length-1].g.translate(0,h[1]+.12,0);
  return{sk,P,cfg:{kind:'biped',atk:'slam',stride:.45,bob:.12,heavy:1},ao:1.6}},
 yeti:()=>{const sk=bruteSK(1.05),c={skin:'#eef4f8',cloth:'#d8e6f0',pants:'#dfeaf2',eye:'#3a8fd6',hair:'#ffffff',arm2:'#e2ecf3',glove:'#9fb6c8',boot:'#9fb6c8',pad:'#e2ecf3'},P=bruteBody(sk,c),j=sk.j;
  P.push({g:ball([0,2.06,.36],.22,'#7fb0d0',[1.2,.9,.5]),c:['head']},{g:cn([.3,2.32,.1],.09,.42,'#9aa7b8',[0,0,-.7],5),c:['head']},{g:cn([-.3,2.32,.1],.09,.42,'#9aa7b8',[0,0,.7],5),c:['head']});
  srand(11);const fur=(a,b,ch,r,n)=>{for(let k=0;k<n;k++){const t=rnd(.1,.9),an=rnd(0,TAU),p=[lerp(a[0],b[0],t)+Math.cos(an)*r,lerp(a[1],b[1],t),lerp(a[2],b[2],t)+Math.sin(an)*r];P.push({g:spike(p,[Math.cos(an),-.35,Math.sin(an)],.07,.24,rnd()<.5?'#ffffff':'#e2ecf3',4),c:ch})}};
  fur([0,.95,0],[0,1.7,0],['hips','spine','chest'],.52,26);for(const S of['L','R']){fur(j('upperArm'+S),j('forearm'+S),['chest','upperArm'+S,'forearm'+S],.17,6);fur(j('forearm'+S),j('hand'+S),['upperArm'+S,'forearm'+S,'hand'+S],.16,5);fur(j('thigh'+S),j('shin'+S),['hips','thigh'+S,'shin'+S],.19,5)}
  for(const S of['L','R']){const h=j('hand'+S);for(const x of[-.08,0,.08])P.push({g:spike(v3a(h,x,-.28,.08),[0,-.6,1],.035,.16,'#ffffff'),c:['hand'+S]})}
  return{sk,P,cfg:{kind:'biped',atk:'slam',stride:.45,bob:.12,heavy:1},ao:1.6}},
 golem:()=>golemChar('#878c96','#6f747e','#8d929c','#7ff0ff','#b38cff'),
 sgolem:()=>golemChar('#d9a066','#b9824a','#e6b27a','#ffb84a','#ff8a3a'),
 mole:()=>{const sk=bipedSK({hip:.36,sp:.18,ch:.42,nk:.9,hd:1.02,hz:.12,sx:.36,sy:.82,ua:.2,fa:.2,lx:.16,kn:.2,an:.05,ex:.06}),j=sk.j;
  const P=limbs(sk,{lr0:.1,lr1:.08,lr2:.07,pants:'#6e4a32',boot:'#e8a8a8',fw:.16,fh:.08,fl:.22,ar0:.09,ar1:.08,ar2:.08,skin:'#7a5238',hr:.11,nr:.14,glove:'#e8c0b0'});
  P.push({g:lathe([[0,.25],[.3,.3],[.4,.48],[.4,.66],[.33,.84],[.2,.95],[0,1]],'#7a5238',1,1),c:['hips','spine','chest']},{g:ball([0,.55,.25],.22,'#a27858',[1.2,1.3,.5]),c:['spine']},
   {g:ball([0,1.02,.16],.26,'#7a5238',[1,.9,1.05]),c:['head']},{g:ball([0,.98,.44],.08,'#ff8fa8',[1.2,1,1]),c:['head']},
   ...[0,1,2,3,4,5].map(k=>{const a=k/6*TAU;return{g:spike([Math.cos(a)*.06,.98+Math.sin(a)*.06,.48],[Math.cos(a),Math.sin(a),.6],.025,.07,'#ff8fa8',3),c:['head']}}),
   {g:ball([.11,1.08,.39],.03,'#1a1418',null,0),c:['head']},{g:ball([-.11,1.08,.39],.03,'#1a1418',null,0),c:['head']},
   {g:bx([.035,.88,.4],.05,.07,.03,'#fffbea'),c:['head']},{g:bx([-.035,.88,.4],.05,.07,.03,'#fffbea'),c:['head']},
   {g:lathe([[.27,1.1],[.28,1.18],[.22,1.3],[.1,1.35],[0,1.36]],'#f2c230',1,1,0,.1),c:['head']},{g:lathe([[.33,1.1],[.34,1.13],[0,1.14]],'#e0a020',1,1,0,.14),c:['head']},
   {g:PQ(CYL(.06,.07,.08,8),'#4a505a',[0,1.24,.36],QE(Math.PI/2,0,0)),c:['head']},{g:ball([0,1.24,.41],.05,'#fff6b0',[1,1,.5]),c:['head'],glow:1});
  for(const S of['L','R']){const h=j('hand'+S);for(const x of[-.07,0,.07])P.push({g:spike(v3a(h,x,-.16,.04),[0,-1,.45],.035,.2,'#f5ecdc'),c:['hand'+S]})}
  return{sk,P,cfg:{kind:'biped',atk:'claw',stride:.5,bob:.06,mole:1,marks:{lamp:['head',[0,1.24,.45]]}},ao:.7}},
 mech:()=>{const sk=bipedSK({hip:.68,sp:.2,ch:.46,nk:1.32,hd:1.52,sx:.3,sy:1.27,ua:.3,fa:.28,lx:.13,kn:.36,an:.07}),j=sk.j,h=j('handR');
  const P=limbs(sk,{lr0:.1,lr1:.085,lr2:.075,pants:'#3a6fb5',boot:'#3a2a20',sole:'#1d140e',fw:.17,fh:.12,fl:.3,ar0:.075,ar1:.065,ar2:.055,skin:'#f0c39a',sleeve:'#f0f0ea',hr:.075,nr:.08});
  P.push({g:lathe([[0,.6],[.2,.62],[.24,.8],[.24,1.05],[.27,1.2],[.2,1.3],[0,1.33]],'#f0f0ea',1.05,.8),c:['hips','spine','chest']},
   {g:lathe([[0,.6],[.205,.62],[.245,.8],[.245,1.0],[0,1.0]],'#3a6fb5',1.06,.82),c:['hips','spine']},{g:bx([0,1.06,.18],.26,.16,.04,'#3a6fb5'),c:['chest']},
   {g:bx([.13,1.12,.17],.04,.2,.03,'#3a6fb5'),c:['chest']},{g:bx([-.13,1.12,.17],.04,.2,.03,'#3a6fb5'),c:['chest']},
   {g:ball([0,1.54,.02],.2,'#f0c39a',[1,1.08,1]),c:['head']},{g:bx([0,1.46,.2],.18,.05,.05,'#7a4a2a'),c:['head']},{g:ball([0,1.52,.2],.04,'#e0a07a'),c:['head']},
   {g:ball([.075,1.57,.18],.024,'#2b2e35',null,0),c:['head']},{g:ball([-.075,1.57,.18],.024,'#2b2e35',null,0),c:['head']},
   {g:lathe([[.22,1.62],[.22,1.7],[.17,1.8],[0,1.83]],'#f2c230',1,1),c:['head']},{g:lathe([[.31,1.61],[.31,1.64],[0,1.65]],'#e0a020',1,1,0,.06),c:['head']},
   {g:bx(v3a(h,0,-.04,.12),.04,.04,.3,'#a7b0ba'),c:['handR']},{g:bx(v3a(h,0,-.04,.3),.12,.04,.08,'#a7b0ba'),c:['handR']});
  return{sk,P,cfg:{kind:'biped',atk:'swing',stride:.5,bob:.04},ao:1.1}},
 wolf:()=>{const H=.62,sk=SKL([['root',null,0,0,0],['hips','root',0,H,-.42],['spine','hips',0,H+.04,0],['chest','spine',0,H+.06,.38],['neck','chest',0,H+.16,.52],['head','neck',0,H+.26,.66],['jaw','head',0,H+.17,.68],
   ['tail1','hips',0,H+.05,-.58],['tail2','tail1',0,H+.02,-.82],['tail3','tail2',0,H-.08,-1.06],
   ...legSK('f','chest',[.14,H-.04,.38],[.15,.32,.42],[.15,.06,.4]),...legSK('b','hips',[.14,H-.04,-.42],[.15,.34,-.55],[.15,.06,-.44])]),j=sk.j;
  const P=[{g:seg([0,H-.01,-.64],[0,H+.08,.58],0,0,'#8a8f99',{prof:[[0,.04],[.08,.18],[.25,.23],[.5,.26],[.76,.3],[.92,.25],[1,.07]],rs:10,sx:.92,sz:1.05}),c:['hips','spine','chest'],r:.15},
   {g:ball([0,H+.13,.4],.25,'#9aa0aa',[1,1.08,1]),c:['chest','neck'],r:.12},{g:ball([0,H+.02,.46],.17,'#c9ced6',[1,1,.8]),c:['chest']},
   ...[-.3,-.12,.06,.24].map((z,i)=>({g:cn([0,H+.27-i*.01,z],.07,.16,'#6f747e',[-.6,0,0],4),c:[z<0?'hips':'chest']})),
   {g:seg([0,H+.06,-.4],[0,H+.11,.42],0,0,'#6f747e',{prof:[[0,.02],[.2,.1],[.6,.12],[1,.03]],rs:6,sx:.6,sz:.6}),c:['hips','spine','chest'],r:.15},
   {g:seg([0,H-.06,-.3],[0,H-.04,.4],0,0,'#c9ced6',{prof:[[0,.02],[.3,.12],[.7,.13],[1,.03]],rs:6,sx:.8,sz:.5}),c:['hips','spine','chest'],r:.15},
   {g:seg(j('chest'),j('head'),.15,.12,'#8a8f99',{hs:3}),c:['chest','neck','head']},
   {g:ball([0,H+.27,.66],.16,'#8a8f99',[1,.95,1.15]),c:['head']},{g:seg([0,H+.25,.7],[0,H+.21,.98],.09,.06,'#9aa0aa',{rs:6,sz:.8}),c:['head']},{g:ball([0,H+.23,.99],.04,'#1d140e',null,0),c:['head']},
   {g:seg([0,H+.17,.68],[0,H+.15,.94],.05,.035,'#c9ced6',{rs:5}),c:['jaw']},{g:cn([0,H+.19,.9],.016,.05,'#fffbea',[Math.PI,0,0],3),c:['head']},
   {g:cn([.08,H+.42,.6],.05,.17,'#6f747e',[-.15,0,-.25],4),c:['head']},{g:cn([-.08,H+.42,.6],.05,.17,'#6f747e',[-.15,0,.25],4),c:['head']},
   {g:ball([.075,H+.31,.79],.026,'#ffd04a',[1,.7,.6],0),c:['head'],glow:1},{g:ball([-.075,H+.31,.79],.026,'#ffd04a',[1,.7,.6],0),c:['head'],glow:1},
   {g:seg(j('tail1'),j('tail3'),0,0,'#8a8f99',{prof:[[0,.04],[.15,.07],[.5,.1],[.85,.08],[1,.02]],hs:4}),c:['hips','tail1','tail2','tail3'],r:.1},
   {g:ball(v3a(j('tail3'),0,-.02,-.06),.06,'#e8ecf0'),c:['tail3']},
   ...legParts(sk,'f','chest','#7d828c',.065,.05,.045,'#5a5e66'),...legParts(sk,'b','hips','#7d828c',.08,.055,.045,'#5a5e66')];
  return{sk,P,cfg:{kind:'quad',gallop:1,stride:.75,bob:.06},ao:.8}},
 salam:()=>{const H=.34,sk=SKL([['root',null,0,0,0],['hips','root',0,H,-.36],['spine','hips',0,H+.02,0],['chest','spine',0,H+.02,.36],['neck','chest',0,H+.04,.56],['head','neck',0,H+.06,.72],['jaw','head',0,H,.76],
   ['tail1','hips',0,H,-.6],['tail2','tail1',0,H-.04,-1.0],['tail3','tail2',0,H-.08,-1.4],
   ...legSK('f','chest',[.18,H,.36],[.42,H-.02,.42],[.5,.04,.48]),...legSK('b','hips',[.18,H,-.36],[.42,H-.02,-.4],[.5,.04,-.46])]),j=sk.j;
  const P=[{g:seg([0,H,-.6],[0,H+.03,.6],0,0,'#e0602a',{prof:[[0,.05],[.1,.16],[.4,.21],[.7,.22],[.92,.18],[1,.06]],rs:8,sx:1.05,sz:.68}),c:['hips','spine','chest'],r:.16},
   {g:seg([0,H-.05,-.5],[0,H-.03,.5],0,0,'#ffb84a',{prof:[[0,.03],[.3,.17],[.7,.17],[1,.03]],rs:6,sx:1,sz:.45}),c:['hips','spine','chest'],r:.16},
   {g:ball([0,H+.06,.78],.17,'#e0602a',[1.25,.62,1.3]),c:['head']},{g:ball([0,H-.02,.8],.15,'#ffb84a',[1.2,.4,1.2]),c:['jaw']},
   {g:ball([.1,H+.15,.8],.06,'#e0602a',[1,1,1],0),c:['head']},{g:ball([-.1,H+.15,.8],.06,'#e0602a',[1,1,1],0),c:['head']},
   {g:ball([.11,H+.17,.83],.035,'#fff1a0',null,0),c:['head'],glow:1},{g:ball([-.11,H+.17,.83],.035,'#fff1a0',null,0),c:['head'],glow:1},
   {g:seg(j('tail1'),v3a(j('tail3'),0,-.04,-.3),0,0,'#e0602a',{prof:[[0,.12],[.3,.1],[.7,.06],[1,.01]],hs:6,sx:1,sz:.7}),c:['hips','tail1','tail2','tail3'],r:.14},
   ...[[.1,.2],[-.08,-.15],[.06,-.42],[-.1,.4],[0,0]].map(([x,z])=>({g:ball([x,H+.13,z],.055,'#ffd04a',[1,.4,1],0),c:['hips','spine','chest'],r:.16,glow:1})),
   ...[[0,-.85],[0,-1.15]].map(([x,z])=>({g:ball([x,H+.02,z],.045,'#ffd04a',[1,.4,1],0),c:['tail1','tail2','tail3'],glow:1})),
   ...legParts(sk,'f','chest','#b8442a',.06,.05,.05,'#b8442a'),...legParts(sk,'b','hips','#b8442a',.07,.055,.05,'#b8442a')];
  return{sk,P,cfg:{kind:'quad',undulate:1,stride:.55,bob:.02,tw:5},ao:.5}},
 bat:()=>winged({body:'#6a4c9c',wing:'#4a3478',wing2:'#2e2050',span:1,chord:.42,eye:'#ff4a4a',bat:1}),
 vulture:()=>winged({body:'#5a4030',wing:'#4a3426',wing2:'#2a1e16',span:1.55,chord:.6,eye:'#ffd04a',vult:1}),
 spider:()=>{const sk=SKL([['root',null,0,0,0],['body','root',0,.36,.06],['abd','body',0,.42,-.2],['head','body',0,.36,.28],
   ...[0,1,2,3].flatMap(i=>{const z=.2-i*.1,ss=[];for(const [S,sg] of[['L',-1],['R',1]])ss.push([`u${i}${S}`,'body',sg*.12,.38,z],[`k${i}${S}`,`u${i}${S}`,sg*.46,.64,z*1.7+.02*(i-1.5)],[`t${i}${S}`,`k${i}${S}`,sg*.8,.02,z*2.6])
    ;return ss})]),j=sk.j;
  const P=[{g:ball([0,.36,.08],.2,'#3a2a4a',[1,.8,1.15]),c:['body']},{g:ball([0,.44,-.32],.3,'#2e2240',[1,.85,1.2]),c:['abd']},
   {g:bx([0,.68,-.32],.1,.03,.24,'#d8402f'),c:['abd']},{g:bx([0,.68,-.32],.2,.03,.06,'#d8402f'),c:['abd']},
   {g:ball([0,.36,.26],.12,'#4a3a5a',[1.1,.85,.9]),c:['head']},
   ...[[.06,.43,.36,.035],[-.06,.43,.36,.035],[.11,.41,.33,.024],[-.11,.41,.33,.024]].map(([x,y,z,r])=>({g:ball([x,y,z],r,'#ff3a2a',null,0),c:['head'],glow:1})),
   {g:spike([.04,.29,.36],[.1,-1,.5],.022,.1,'#c3cad3',3),c:['head']},{g:spike([-.04,.29,.36],[-.1,-1,.5],.022,.1,'#c3cad3',3),c:['head']}];
  for(let i=0;i<4;i++)for(const S of['L','R'])P.push({g:seg(j(`u${i}${S}`),j(`k${i}${S}`),.04,.034,'#2a1e36',{rs:5}),c:['body',`u${i}${S}`,`k${i}${S}`],r:.05},
   {g:seg(j(`k${i}${S}`),j(`t${i}${S}`),.034,.012,'#3a2a4a',{rs:5,hs:3}),c:[`u${i}${S}`,`k${i}${S}`,`t${i}${S}`],r:.05});
  return{sk,P,cfg:{kind:'spider'},ao:.4}}};
function legSK(f,par,a,b,c){const L=[];for(const [S,sg] of[['L',-1],['R',1]])L.push([f+'Up'+S,par,sg*a[0],a[1],a[2]],[f+'Lo'+S,f+'Up'+S,sg*b[0],b[1],b[2]],[f+'Paw'+S,f+'Lo'+S,sg*c[0],c[1],c[2]]);return L}
function legParts(sk,f,par,col,r0,r1,r2,paw){const j=sk.j,P=[];for(const S of['L','R'])P.push({g:seg(j(f+'Up'+S),j(f+'Lo'+S),r0,r1,col,{hs:3}),c:[par,f+'Up'+S,f+'Lo'+S],r:.07},
 {g:seg(j(f+'Lo'+S),j(f+'Paw'+S),r1,r2,col,{hs:3}),c:[f+'Up'+S,f+'Lo'+S,f+'Paw'+S],r:.07},{g:ball(v3a(j(f+'Paw'+S),0,-.02,.04),r2*1.45,paw,[1,.6,1.3]),c:[f+'Paw'+S]});return P}
/* golens: pedras rígidas presas a cada osso, cristais e olhos que brilham */
function golemChar(c1,c2,c3,gl,gl2){const sk=bipedSK({hip:1.6,sp:.5,ch:1.15,nk:3.1,hd:3.45,hz:.25,sx:1.45,sy:3.05,ua:.85,fa:.85,lx:.55,kn:.85,an:.12,ex:.1}),j=sk.j;srand(c1.length*7);
 const P=[{g:rk([0,2.6,0],1.15,c3,[1.25,.95,.85]),c:['chest']},{g:rk([0,1.75,0],.75,c2,[1.2,.7,.9]),c:['spine']},{g:rk([0,1.45,0],.6,c1,[1.3,.6,.9]),c:['hips']},
  {g:rk([0,3.5,.28],.5,c3,[1,.9,.95]),c:['head']},{g:bx([0,3.74,.2],.9,.2,.8,c2),c:['head']},
  {g:bx([.22,3.52,.72],.2,.12,.06,gl),c:['head'],glow:1},{g:bx([-.22,3.52,.72],.2,.12,.06,gl),c:['head'],glow:1}];
 if(gl==='#ffb84a')P.push({g:bx([0,3.25,.74],.5,.06,.05,gl2),c:['head'],glow:1});
 for(const S of['L','R']){const sg=S==='L'?-1:1;
  P.push({g:rk(v3a(j('upperArm'+S),0,.1,0),.6,c2,[1.1,.9,1]),c:['upperArm'+S]},{g:rk(v3a(j('upperArm'+S),sg*.05,-.45,0),.42,c1,[.9,1.2,.9]),c:['upperArm'+S]},
   {g:rk(v3a(j('forearm'+S),0,-.45,0),.45,c1,[.95,1.2,.95]),c:['forearm'+S]},{g:rk(v3a(j('hand'+S),0,-.35,.05),.62,c2,[1.1,1,1.1]),c:['hand'+S]},
   {g:rk(v3a(j('thigh'+S),0,-.4,0),.5,c1,[1,1.1,1]),c:['thigh'+S]},{g:rk(v3a(j('shin'+S),0,-.38,0),.48,c1,[.95,1,1]),c:['shin'+S]},{g:bx(v3a(j('foot'+S),0,.02,.15),.95,.3,1.15,c2),c:['foot'+S]});
  P.push({g:spike(v3a(j('upperArm'+S),sg*.2,.55,-.1),[sg*.3,1,-.3],.18,.8,gl,5),c:['upperArm'+S],glow:1})}
 [[.6,3.2,-.6,.3,1,-.4,gl],[-.4,3.3,-.7,-.2,1,-.5,gl2],[-1,3,-.5,-.6,1,-.3,gl],[.2,2.9,-.9,.1,.8,-.9,gl2]].forEach(([x,y,z,a,b,c,col])=>P.push({g:spike([x,y,z],[a,b,c],.2,1.1,col,5),c:['chest'],glow:1}));
 return{sk,P,cfg:{kind:'biped',atk:'slam',stride:.38,bob:.14,heavy:1,golem:1},R0:.25,ao:3}}
/* voadores: morcego e abutre, asas com três ossos e membrana */
function winged(o){const s=o.span,ch=o.chord,bones=[['root',null,0,0,0],['body','root',0,0,0],['head','body',0,o.vult?.12:.16,o.vult?.42:.18],['tail','body',0,0,-.3],['legL','body',-.08,-.18,-.05],['legR','body',.08,-.18,-.05]];
 if(o.vult)bones.splice(2,0,['neck','body',0,.1,.26]),bones[3][1]='neck';
 for(const [S,sg] of[['L',-1],['R',1]])bones.push(['w1'+S,'body',sg*.18,.06,0],['w2'+S,'w1'+S,sg*s*.45,.12,-.02],['w3'+S,'w2'+S,sg*s,.04,-.06]);
 const sk=SKL(bones),j=sk.j,P=[];
 if(o.bat){P.push({g:ball([0,0,0],.24,o.body,[1,.92,1.15]),c:['body']},{g:ball([0,.16,.17],.16,o.body,[1,.95,1]),c:['head']},
   {g:cn([.09,.33,.14],.06,.2,o.body,[0,0,-.3],3),c:['head']},{g:cn([-.09,.33,.14],.06,.2,o.body,[0,0,.3],3),c:['head']},
   {g:ball([0,.12,.31],.05,'#8a6ab8',[1.3,.8,.7]),c:['head']},{g:cn([.04,.05,.3],.02,.07,'#ffffff',[Math.PI,0,0],3),c:['head']},{g:cn([-.04,.05,.3],.02,.07,'#ffffff',[Math.PI,0,0],3),c:['head']},
   {g:ball([.065,.2,.3],.035,o.eye,null,0),c:['head'],glow:1},{g:ball([-.065,.2,.3],.035,o.eye,null,0),c:['head'],glow:1})}
 else{P.push({g:ball([0,0,-.02],.3,o.body,[.95,.85,1.45]),c:['body']},{g:ball([0,.1,.24],.2,'#efe6d6',[1.3,.9,.9]),c:['body']},
   {g:seg([0,.12,.26],[0,.12,.42],.06,.05,'#d88a7a',{rs:6}),c:['body','neck','head']},{g:ball([0,.14,.46],.1,'#d88a7a',[.9,.9,1.1]),c:['head']},
   {g:cn([0,.11,.6],.045,.16,'#e8d8a0',[Math.PI/2,0,0],4),c:['head']},{g:cn([0,.07,.66],.02,.06,'#3a2a1a',[Math.PI,0,0],3),c:['head']},
   {g:ball([.06,.18,.52],.025,o.eye,null,0),c:['head'],glow:1},{g:ball([-.06,.18,.52],.025,o.eye,null,0),c:['head'],glow:1},
   ...[-.3,-.15,0,.15,.3].map(a=>({g:bx([Math.sin(a)*.3,-.02,-.5-Math.cos(a)*.15],.12,.03,.36,o.wing2,[0,a,0]),c:['tail']})))}
 for(const S of['L','R']){const sg=S==='L'?-1:1;
  P.push({g:seg(j('w1'+S),j('w2'+S),.045,.035,o.body,{rs:5}),c:['body','w1'+S,'w2'+S],r:.06},{g:seg(j('w2'+S),j('w3'+S),.035,.015,o.body,{rs:5}),c:['w1'+S,'w2'+S,'w3'+S],r:.06});
  const N=7,top=[],bot=[];for(let i=0;i<=N;i++){const t=i/N,x=sg*lerp(.12,s,t),y=lerp(.05,.06,t);top.push([x,y,.04-t*.08]);
   const sc=o.bat?(i%2?.0:.14):(i>N*.5?(i%2?.12:0):0);bot.push([x,y-.01,-ch*(1-t*.55)+sc+(o.vult&&t>.5?-.06:0)])}
  P.push({g:membrane(top,bot,o.wing,o.wing2),c:['body','w1'+S,'w2'+S,'w3'+S],r:.12});
  P.push({g:seg(j('leg'+S),v3a(j('leg'+S),0,-.12,0),.025,.02,o.vult?'#e8d8a0':o.body,{rs:4}),c:['leg'+S]})}
 return{sk,P,cfg:{kind:'wing',rate:o.bat?22:8,amp:o.bat?.85:.55,vult:o.vult},ao:0}}

/* ---------- moldes e instâncias ---------- */
const SKT={};
function skTpl(type){if(SKT[type])return SKT[type];const d=CHARS[type]();const ea=d.P.find(p=>p.eyeAt);if(ea&&d.sk.ix.head!==undefined)addBone(d.sk,'eyes','head',...ea.eyeAt);else for(const p of d.P)if(p.eyeAt)p.c=['head'];const geo=skinGeo(d.sk,d.P,d.R0||.07,d.ao);
 return SKT[type]={sk:d.sk,geo,inv:null,cfg:d.cfg,glow:d.P.some(p=>p.glow)}}
function skPrewarm(){for(const k in CHARS)skTpl(k)}
function mechRig(){const m=skModel('mech');return{root:m.root,armR:m.B.upperArmR,body:m.B.hips,d:{hip:m.rest.hips.y},m}}
function skModel(type){const T=skTpl(type),{sm,B}=skinInst(T),root=new THREE.Group(),body=new THREE.Group();root.rotation.order='YXZ';root.add(body);body.add(sm);
 const rest={};for(const k in B)rest[k]=B[k].position.clone();const mk={};
 if(T.cfg.marks)for(const n in T.cfg.marks){const [bn,p]=T.cfg.marks[n],o=new THREE.Object3D(),bp=T.sk.pos[T.sk.ix[bn]];o.position.set(p[0]-bp.x,p[1]-bp.y,p[2]-bp.z);B[bn].add(o);mk[n]=o}
 return{root,body,meshes:[sm],B,rest,cfg:T.cfg,sk:1,sm,mk}}

/* ---------- poses ---------- */
const ez=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);
function poseSk(e,dt){const m=e.m,k=m.cfg.kind;if(k==='biped')poseBiped(e,dt,m);else if(k==='quad')poseQuad(e,dt,m);else if(k==='wing')poseWing(e,dt,m);else poseSpider(e,dt,m);if(e.frz<=0)poseExtra(e,dt,m)}
/* piscar, orelhas que balançam e poeira dos passos pesados */
function poseExtra(e,dt,m){const B=m.B;
 if(B.eyes){e.blk=(e.blk??R(.5,4))-dt;let k=1;if(e.state==='dying')k=0;else if(e.stun>0)k=.55;else if(e.blk<0){k=Math.abs(e.blk+.065)/.065;if(e.blk<-.13)e.blk=R(1.4,4.6)}B.eyes.scale.y=Math.max(.1,Math.min(1,k))}
 const mov=skMoving(e);
 if(B.earL){const ht=e.hurtT>0?e.hurtT/.16:0,a=(mov?Math.sin(e.ph*2+.6)*.2:Math.sin(e.t*1.9+e.ph)*.06)+ht*.6+(e.stun>0?Math.sin(e.t*9)*.3:0)-(e.state==='dying'?.5:0);
  B.earL.rotation.set(mov?.18:0,0,-a);B.earR.rotation.set(mov?.18:0,0,a)}
 if(m.cfg.heavy&&mov&&G.state==='play'){const sg=Math.sin(e.ph)>0;if(e._fs!==undefined&&sg!==e._fs){const sc=e.d.sc||1;dust(e.x+R(-.3,.3),e.y,e.z+R(-.3,.3),e.d.boss?4:2,G.wi===2?'#eef4fa':'#cdb998',.8*sc)}e._fs=sg}}
function skMoving(e){return(e.state==='run'||e.state==='flee'||(e.state==='att'&&Math.hypot(e.vx||0,e.vz||0)>.8))&&e.stun<=0&&e.frz<=0}
function poseBiped(e,dt,m){const B=m.B,c=m.cfg,R0=m.rest,dead=e.state==='dying';
 const mov=!dead&&skMoving(e),ph=e.ph,s=Math.sin(ph),co=Math.cos(ph),A=(c.stride||.6)*(mov?1:.1),boss=e.d.boss;
 const leg=(S,s,co)=>{B['thigh'+S].rotation.set(-s*A,0,0);B['shin'+S].rotation.set(Math.max(0,co)*A*1.5+.06,0,0);B['foot'+S].rotation.set(s*A*.25-Math.max(0,co)*A*.5,0,0)};
 leg('L',s,co);leg('R',-s,-co);
 B.hips.position.y=R0.hips.y+(mov?(1-Math.abs(s))*c.bob-c.bob*.5:Math.sin(e.t*2.2)*.008);B.hips.rotation.set(0,mov?s*.14:0,mov?co*.04:0);
 const lean=(c.lean??.06)+(mov?.1:0);B.spine.rotation.set(lean,mov?-s*.08:0,0);B.chest.rotation.set(Math.sin(e.t*2.2+e.ph)*.025,mov?-s*.12:0,0);
 B.neck.rotation.set(-lean*.7,0,0);B.head.rotation.set(0,0,0);
 const sw=Math.max(0,e.swing),u=1-sw,pre=e.state==='att'&&e.stun<=0&&e.frz<=0?sstep(.45,0,e.atkT):0;
 let aL=s*A*.9,aR=-s*A*.9,fL=-.35-(mov?.25:0),fR=fL,zL=-(c.armOut??.12),zR=c.armOut??.12;
 switch(c.atk){
  case'swing':if(sw>0){aR=u<.3?lerp(-2.7,.25,ez(u/.3)):lerp(.25,aR,sstep(.3,1,u));fR=-.25;B.spine.rotation.x+=u<.45?.3*Math.sin(u/.45*Math.PI):0;B.chest.rotation.y+=u<.3?lerp(-.4,.25,u/.3):.25*(1-u)}
   else if(pre>0){aR=lerp(aR,-2.7,ez(pre));fR=-.6;B.chest.rotation.y-=.4*pre;B.spine.rotation.x-=.1*pre}break;
  case'throw':if(sw>0){aR=u<.25?lerp(-3.6,-1,ez(u/.25)):lerp(-1,aR,sstep(.25,1,u));fR=-.2;B.chest.rotation.y+=u<.25?lerp(-.5,.3,u/.25):.3*(1-u)}
   else if(pre>0){aR=lerp(aR,-3.6,ez(pre));fR=-1.2*pre;B.chest.rotation.y-=.5*pre;aL=lerp(aL,-1.2,pre)}break;
  case'bash':aL=-1.15;fL=-1;zL=.25;if(sw>0){aR=u<.25?lerp(-.4,-1.6,ez(u/.25)):lerp(-1.6,aR,sstep(.25,1,u));fR=u<.25?-.1:-.5;B.spine.rotation.x+=.15*Math.sin(Math.min(1,u/.4)*Math.PI)}
   else if(pre>0){aR=lerp(aR,-.3,pre);fR=-1.5*pre}break;
  case'cast':if(sw>0||pre>0){const k=sw>0?Math.max(.3,sw):pre;aR=lerp(aR,-2.9,k);aL=lerp(aL,-2.5,k);zL=-.5*k;zR=.35*k;fR=fL=-.3;B.spine.rotation.x-=.15*k;B.head.rotation.x-=.25*k}else{aR=-.5+s*A*.3;fR=-.9}break;
  case'bomb':if(mov){aL=-2.8+Math.sin(e.t*15)*.35;aR=-2.8+Math.sin(e.t*15+1.3)*.35;zL=-.35;zR=.35;fL=fR=-.4}break;
  case'claw':if(mov){aL=-1.35+s*.7;aR=-1.35-s*.7;fL=fR=-.5}if(sw>0){aR=u<.3?lerp(-2.2,-.4,ez(u/.3)):lerp(-.4,-1.2,u);aL=u<.3?lerp(-.4,-2.2,ez(u/.3)):lerp(-2.2,-1.2,u)}else if(pre>0){aR=lerp(aR,-2.2,pre)}break;
  case'slam':{const up=e.wind>0?Math.min(1,e.wind):pre;if(sw>0){const k=u<.25?ez(u/.25):1;aL=aR=lerp(-3,-.5,k);fL=fR=-.3;B.spine.rotation.x+=.55*Math.sin(Math.min(1,u/.5)*Math.PI);B.hips.position.y-=.15*Math.sin(Math.min(1,u/.5)*Math.PI)}
   else if(up>0){aL=lerp(aL,-3,ez(up));aR=lerp(aR,-3,ez(up));fL=fR=-.5;B.spine.rotation.x-=.25*up;B.head.rotation.x-=.2*up}
   if(e.phase===2){B.head.rotation.z=Math.sin(e.t*6)*.05}break}}
 B.upperArmL.rotation.set(aL,0,zL);B.upperArmR.rotation.set(aR,0,zR);B.forearmL.rotation.set(fL,0,0);B.forearmR.rotation.set(fR,0,0);B.handL.rotation.set(0,0,0);B.handR.rotation.set(0,0,0);
 if(e.hurtT>0){const k=e.hurtT/.16;B.spine.rotation.x-=.45*k*(boss?.4:1);B.head.rotation.x-=.35*k;B.upperArmL.rotation.z-=.4*k;B.upperArmR.rotation.z+=.4*k}
 if(e.stun>0&&e.stun<60){B.head.rotation.z=Math.sin(e.t*9)*.22;B.spine.rotation.z=Math.sin(e.t*9+1)*.06}
 if(e.frz>0)return;
 if(dead){const f=Math.min(1,e.dieT/.35);B.spine.rotation.x=-.35*f;B.head.rotation.x=-.5*f;B.upperArmL.rotation.set(-1.2*f,0,-.7*f);B.upperArmR.rotation.set(-1.2*f,0,.7*f);
  B.forearmL.rotation.x=B.forearmR.rotation.x=-.6*f;B.thighL.rotation.x=-.5*f;B.thighR.rotation.x=-.2*f;B.shinL.rotation.x=.7*f;B.shinR.rotation.x=.4*f}
 if(c.mole&&m.mound&&m.mound.visible){m.mound.rotation.y+=dt*3;m.mound.position.y=Math.sin(e.ph*2)*.05}}
function poseQuad(e,dt,m){const B=m.B,c=m.cfg,R0=m.rest,dead=e.state==='dying',mov=!dead&&skMoving(e),ph=e.ph,A=(c.stride||.6)*(mov?1:.08);
 const g=c.gallop?[ph,ph+.45,ph+Math.PI,ph+Math.PI+.45]:[ph,ph+Math.PI,ph+Math.PI,ph];
 const leg=(f,S,p,front)=>{const s=Math.sin(p),lift=Math.max(0,Math.cos(p));const sp=c.undulate?1:0;
  B[f+'Up'+S].rotation.set(-s*A,sp*(S==='L'?-1:1)*s*.3,0);B[f+'Lo'+S].rotation.set((front?1:-1)*lift*A*1.2,0,sp*(S==='L'?-1:1)*lift*.5);B[f+'Paw'+S].rotation.set(s*A*.4,0,0)};
 leg('f','L',g[0],1);leg('f','R',g[1],1);leg('b','L',g[2],0);leg('b','R',g[3],0);
 const fl=c.gallop&&mov?Math.sin(ph):0;B.chest.rotation.set(fl*.12,0,0);B.hips.rotation.set(-fl*.1,0,0);B.hips.position.y=R0.hips.y+(mov?Math.abs(Math.cos(ph))*c.bob:Math.sin(e.t*2)*.005);
 if(c.undulate){const w=mov?.22:.06;B.hips.rotation.y=Math.sin(ph)*w;B.spine.rotation.y=Math.sin(ph-.9)*w;B.chest.rotation.y=Math.sin(ph-1.8)*w}
 const tw=c.tw||9,tt=e.t*tw+e.ph;B.tail1.rotation.set(c.gallop?-.25+(mov?.15:0):0,Math.sin(tt)*.3,0);B.tail2.rotation.set(0,Math.sin(tt-.8)*.4,0);B.tail3.rotation.set(0,Math.sin(tt-1.6)*.5,0);
 const sw=Math.max(0,e.swing),u=1-sw,pre=e.state==='att'&&e.stun<=0?sstep(.4,0,e.atkT):0;
 let nk=-(c.gallop?.15:0),jaw=.05+(mov&&c.gallop?.12:0);if(sw>0){const k=Math.sin(Math.min(1,u/.6)*Math.PI);nk+=.55*k;jaw=.7*k;B.chest.rotation.x+=.2*k}else if(pre>0){nk-=.25*pre;jaw=.35*pre}
 B.neck.rotation.set(nk,0,0);B.head.rotation.set(-nk*.5,0,0);B.jaw.rotation.set(jaw,0,0);
 if(e.hurtT>0){const k=e.hurtT/.16;B.neck.rotation.x-=.4*k;B.chest.rotation.z=.15*k}
 if(dead){const f=Math.min(1,e.dieT/.35);for(const n of['fUpL','fUpR','bUpL','bUpR'])B[n].rotation.set(0,0,(n.endsWith('L')?-1:1)*.9*f);B.neck.rotation.x=-.5*f;B.jaw.rotation.x=.5*f}}
function poseWing(e,dt,m){const B=m.B,c=m.cfg,dead=e.state==='dying',sw=Math.max(0,e.swing),dive=e.state==='att'&&sw>0?Math.sin(Math.min(1,(1-sw)/.6)*Math.PI):0;
 const t=e.t*c.rate+e.ph,f=dead?.3:Math.sin(t),f2=dead?.2:Math.sin(t-.9),a=c.amp;
 B.w1L.rotation.set(0,0,-f*a+dive*1.1);B.w1R.rotation.set(0,0,f*a-dive*1.1);B.w2L.rotation.set(0,dive*.3,-f2*a*.6+dive*.5);B.w2R.rotation.set(0,-dive*.3,f2*a*.6-dive*.5);
 B.w3L.rotation.set(0,0,-Math.sin(t-1.6)*a*.4);B.w3R.rotation.set(0,0,Math.sin(t-1.6)*a*.4);
 B.body.position.y=-f*(c.vult?.08:.06);B.body.rotation.set((c.vult?.15:.05)+dive*.7,0,c.vult?Math.sin(e.t*.9+e.ph)*.12:0);
 if(B.neck)B.neck.rotation.set(-.2-dive*.3,Math.sin(e.t*1.3+e.ph)*.3,0);B.head.rotation.set(dive*.4,0,0);B.tail.rotation.set(-.1+f*.08,0,0);
 B.legL.rotation.set(.4+dive*.8,0,0);B.legR.rotation.set(.4+dive*.8,0,0);
 if(e.hurtT>0){const k=e.hurtT/.16;B.body.rotation.z+=.4*k}}
function poseSpider(e,dt,m){const B=m.B,dead=e.state==='dying',mov=!dead&&skMoving(e),ph=e.ph,sw=Math.max(0,e.swing),u=1-sw;
 for(let i=0;i<4;i++)for(const S of['L','R']){const sg=S==='L'?-1:1,p=ph+((i+(S==='L'?0:1))%2)*Math.PI,s=Math.sin(p),lift=Math.max(0,Math.cos(p))*(mov?1:.1);
  let ry=-sg*s*(mov?.32:.04),rz=sg*lift*.45;if(i===0&&sw>0){rz+=sg*1.1*Math.sin(Math.min(1,u/.5)*Math.PI)}if(dead){ry=0;rz=sg*1.2*Math.min(1,e.dieT/.3)}
  B[`u${i}${S}`].rotation.set(0,ry,rz);B[`k${i}${S}`].rotation.set(0,0,dead?sg*1.5*Math.min(1,e.dieT/.3):-sg*lift*.3)}
 B.body.position.y=m.rest.body.y+(mov?Math.abs(Math.sin(ph*2))*.025:0);B.body.rotation.set(sw>0?-.35*Math.sin(Math.min(1,u/.5)*Math.PI):0,0,0);B.abd.rotation.set(Math.sin(e.t*3+e.ph)*.06,0,0)}
/* ================= ícones próprios (SVG, grade 64) =================
   estilo: contorno marrom-escuro grosso, cor base + luz + sombra, cantos arredondados */
const IK='#24150c',NS=' stroke="none"';
const isv=b=>`<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="${IK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
const pol=(cx,cy,r,a)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r].map(v=>v.toFixed(2)).join(' ');
/* estrela com n pontas */
function istar(cx,cy,ro,ri,n,fill,ex=''){let d='';for(let k=0;k<n*2;k++){const a=-Math.PI/2+k*Math.PI/n;d+=(k?'L':'M')+pol(cx,cy,k%2?ri:ro,a)}return`<path d="${d}Z" fill="${fill}"${ex}/>`}
/* engrenagem */
function igear(cx,cy,ro,ri,n,fill,hole){const s=Math.PI*2/n;let d='';for(let k=0;k<n;k++){const a=k*s;
  d+=(k?'L':'M')+pol(cx,cy,ri,a-.3*s)+'L'+pol(cx,cy,ro,a-.16*s)+'L'+pol(cx,cy,ro,a+.16*s)+'L'+pol(cx,cy,ri,a+.3*s)}
 return`<path d="${d}Z" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${(ri*.38).toFixed(1)}" fill="${hole}"/>`}
/* traço com contorno (desenha duas vezes) */
const iline=(d,c,w)=>`<path d="${d}" fill="none" stroke="${IK}" stroke-width="${w+3.4}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const ISPARK=(x,y,s=1)=>istar(x,y,7*s,2.8*s,8,'#ffd04a')+`<circle cx="${x}" cy="${y}" r="${1.8*s}" fill="#fff8d8"${NS}/>`;
const IPED='<path d="M10 59l5-9h34l5 9z" fill="#5a616c"/><path d="M17.5 53h29" stroke="#8a93a0" stroke-width="2.2"/>';
const IWRENCH='<path d="M20 16a12 12 0 0 1 8-11.3V14h8V4.7a12 12 0 0 1 8 11.3a12 12 0 0 1-7 10.9V54a5 5 0 0 1-10 0V26.9a12 12 0 0 1-7-10.9z" fill="#c3cad3"/><path d="M30 30v22" stroke="#eef1f4" stroke-width="2.6"/>';

const ICON={
 /* torres */
 gat:isv(IPED+'<rect x="28" y="20" width="30" height="7" rx="3.5" fill="#4a505a"/><rect x="28" y="29" width="30" height="7" rx="3.5" fill="#4a505a"/><rect x="28" y="38" width="30" height="7" rx="3.5" fill="#4a505a"/>'
  +'<rect x="45" y="17" width="7" height="31" rx="2.5" fill="#f0b93a"/><rect x="47" y="19.5" width="2.4" height="9" rx="1.2" fill="#ffe08a"'+NS+'/>'
  +'<rect x="15" y="10" width="11" height="8" rx="2.5" fill="#4a505a"/>'
  +'<rect x="6" y="16" width="30" height="33" rx="8" fill="#7f9c46"/><rect x="10" y="20" width="17" height="4.5" rx="2.2" fill="#a8c46a"'+NS+'/><path d="M9.5 44.5h23" stroke="#56702c" stroke-width="3"/>'
  +'<circle cx="12" cy="38" r="2" fill="'+IK+'"'+NS+'/><circle cx="30" cy="38" r="2" fill="'+IK+'"'+NS+'/>'),
 can:isv('<g transform="translate(3 3) scale(.92)"><path d="M8 55l20-15 8 5-18 13z" fill="#a0683a"/>'
  +'<g transform="rotate(-24 30 34)"><rect x="9" y="25" width="44" height="18" rx="9" fill="#4a505a"/><rect x="48" y="22" width="9" height="24" rx="3" fill="#5a616c"/><rect x="21" y="23" width="6" height="22" rx="2" fill="#f0b93a"/>'
  +'<rect x="14" y="28.5" width="30" height="4.5" rx="2.2" fill="#8a93a0"'+NS+'/><circle cx="8" cy="34" r="4.5" fill="#4a505a"/></g>'
  +'<circle cx="28" cy="46" r="13" fill="#a0683a"/><circle cx="28" cy="46" r="8.5" fill="none" stroke-width="2.4"/><path d="M28 34v24M16 46h24M19.5 37.5l17 17M36.5 37.5l-17 17" stroke-width="2.4"/><circle cx="28" cy="46" r="4.2" fill="#f0b93a"/></g>'),
 fla:isv(IPED+'<path d="M39 36C45 26 53 22 63 23C59 27 61 31 63 35C58 37 61 42 63 47C53 49 45 45 39 36z" fill="#ff8a2a"/>'
  +'<path d="M43 36C47 31 52 29 57 29.5C55 32.5 56 35.5 58 38.5C52 41 47 40 43 36z" fill="#ffd04a"'+NS+'/><ellipse cx="47" cy="35.5" rx="3.5" ry="2.2" fill="#fff6cc"'+NS+'/>'
  +'<rect x="21" y="31" width="15" height="9" rx="2.5" fill="#8a93a0"/><path d="M33 27h6l4 4.5v9L39 45h-6z" fill="#4a505a"/>'
  +'<rect x="12" y="6" width="7" height="8" rx="2" fill="#5a616c"/><rect x="5" y="12" width="20" height="40" rx="10" fill="#d9483b"/><rect x="9" y="17" width="4.5" height="24" rx="2.2" fill="#ff8a70"'+NS+'/>'
  +'<rect x="4" y="29" width="22" height="6" rx="1.5" fill="#f0b93a"/>'),
 tes:isv(IPED+'<rect x="25" y="22" width="14" height="29" rx="2" fill="#c47a3a"/>'
  +[26,32.5,39,45.5].map(y=>`<rect x="18" y="${y}" width="28" height="5.5" rx="2.75" fill="#f0b93a"/><rect x="21" y="${y+1.3}" width="10" height="1.8" rx=".9" fill="#ffe08a"${NS}/>`).join('')
  +iline('M43 13l8-4-2 7 9-2',"#ffe066",3.2)+iline('M21 13l-8-4 2 7-9-2',"#ffe066",3.2)
  +'<circle cx="32" cy="15" r="10.5" fill="#8ff8ff"/><circle cx="32" cy="15" r="5.5" fill="#dfffff"'+NS+'/><circle cx="28.5" cy="11" r="2.6" fill="#fff"'+NS+'/>'),
 bal:isv('<g transform="translate(4 4) scale(.88) rotate(-20 32 34)">'+iline('M38 7Q53 34 38 61','#c98c52',4.5)
  +'<path d="M38 7L23 34L38 61" fill="none" stroke="#f3ead4" stroke-width="2"/>'
  +'<rect x="6" y="31" width="42" height="9" rx="3" fill="#a0683a"/><rect x="9" y="33" width="20" height="2.4" rx="1.2" fill="#c98c52"'+NS+'/>'
  +iline('M14 27.5H52','#eadfc4',2.6)+'<path d="M51 21.5L63 27.5L51 33.5z" fill="#c3cad3"/>'
  +'<path d="M16 27.5l-6-6h6.5l5 6-5 6H10z" fill="#d9483b"/></g>'),
 gel:isv(IPED+'<rect x="33" y="27" width="19" height="13" rx="3" fill="#8a93a0"/><rect x="36" y="29.5" width="12" height="2.6" rx="1.3" fill="#c3cad3"'+NS+'/><rect x="49" y="23.5" width="7" height="20" rx="2.5" fill="#5a616c"/>'
  +'<path d="M56 23l7-7-1.5 10z" fill="#dff6ff"/><path d="M57 33.5l7 .5-6 5z" fill="#bfeaff"/><path d="M56 44l7 6-9-1z" fill="#dff6ff"/>'
  +'<rect x="5" y="17" width="32" height="33" rx="9" fill="#4fa6d6"/><rect x="9" y="30" width="4.5" height="14" rx="2.2" fill="#8fd0f2"'+NS+'/>'
  +'<path d="M5 26a9 9 0 0 1 9-9h14a9 9 0 0 1 9 9q-3 4-6 0q-3 4-6 0q-3 4-6.5 0q-3 4-5.5 0q-3 4-8 0z" fill="#eefaff"/>'
  +'<g stroke="#fff" stroke-width="2.6"><path d="M23 30v15M16.5 33.7l13 7.5M16.5 41.2l13-7.5"/></g>'),
 mor:isv('<ellipse cx="25" cy="51" rx="19" ry="8" fill="#5a616c"/><path d="M11 50.5q14 5 28 0" stroke="#8a93a0" stroke-width="2.2" fill="none"/>'
  +'<g transform="rotate(35 25 44)"><rect x="16" y="19" width="18" height="29" rx="4" fill="#56702c"/><rect x="14" y="15" width="22" height="8" rx="2.5" fill="#7f9c46"/><rect x="19.5" y="26" width="4" height="17" rx="2" fill="#a8c46a"'+NS+'/></g>'
  +'<path d="M38 22Q42 16 45 15" fill="none" stroke="#fff3dc" stroke-width="2.6" stroke-dasharray="1 5"/>'
  +'<path d="M54.5 7.5q2-4.5 5.5-3.5" fill="none" stroke-width="2.6"/><circle cx="50" cy="15" r="8.5" fill="#2f343c"/><circle cx="47" cy="12" r="2.6" fill="#7a818c"'+NS+'/>'+ISPARK(60,4,.7)),
 /* ferramentas */
 dyn:isv('<g transform="rotate(-16 30 38)">'+iline('M30 21q2-10 13-12','#6a6058',2.2)
  +[13,24.5,36].map(x=>`<rect x="${x}" y="21" width="11.5" height="34" rx="3.5" fill="#d9483b"/><rect x="${x+2.3}" y="24" width="3" height="27" rx="1.5" fill="#ff8a70"${NS}/>`).join('')
  +'<rect x="10" y="33" width="40" height="7" rx="2" fill="#c98c52"/><path d="M14 36.5h32" stroke="#8a5a34" stroke-width="1.6" stroke-dasharray="3 3"/></g>'+ISPARK(46,8,1.1)),
 rep:isv('<g transform="rotate(-40 30 31)">'+IWRENCH+'</g><circle cx="46" cy="46" r="13" fill="#5cbf4a"/><path d="M46 39.5v13M39.5 46h13" stroke="#fff" stroke-width="4.4"/>'),
 ovr:isv(istar(32,32,30,21,12,'#ff8a2a')+'<circle cx="32" cy="32" r="19" fill="#d9483b"/><circle cx="32" cy="32" r="14" fill="#ef6a3a"'+NS+'/>'
  +'<path d="M36 7L17 35h12l-4 22L47 27H35l5-20z" fill="#ffe066"/><path d="M33 12L22 31" stroke="#fff8c0" stroke-width="2.4"/>'),
 frz:isv((()=>{let s='<path d="'+[0,1,2,3,4,5].map(k=>(k?'L':'M')+pol(32,32,29,k*Math.PI/3+Math.PI/6)).join('')+'Z" fill="#3f8fc0"/><path d="'+[0,1,2,3,4,5].map(k=>(k?'L':'M')+pol(32,32,23,k*Math.PI/3+Math.PI/6)).join('')+'Z" fill="#4fa6d6"'+NS+'/>';
   let d='';for(let k=0;k<6;k++){const a=k*Math.PI/3-Math.PI/2;d+='M32 32L'+pol(32,32,21,a);const [bx,by]=pol(32,32,13,a).split(' ').map(Number);
    d+='M'+bx+' '+by+'L'+pol(bx,by,7,a+.8)+'M'+bx+' '+by+'L'+pol(bx,by,7,a-.8)}
   return s+iline(d,'#f2fbff',3.4)+'<circle cx="32" cy="32" r="4.5" fill="#f2fbff"/>'})()),
 air:isv('<path d="M14 6v10M20 4v7M50 30v8" stroke="#fff3dc" stroke-width="3"/>'
  +'<g transform="rotate(14 34 34)"><path d="M28 21l-8-10h9zM40 21l8-10h-9z" fill="#d9483b"/><rect x="29" y="11" width="10" height="13" rx="2" fill="#5a616c"/>'
  +'<path d="M34 59C23 50 22 37 24 24h20C46 37 45 50 34 59z" fill="#4a505a"/><path d="M23.3 32h21.4v6H23.3z" fill="#f0b93a"/><path d="M28 41q0 8 4 13" fill="none" stroke="#8a93a0" stroke-width="3"/></g>'),
 /* interface */
 lock:isv(iline('M21 29v-8a11 11 0 0 1 22 0v8','#c3cad3',4.6)+'<rect x="12" y="28" width="40" height="30" rx="6" fill="#f0b93a"/><rect x="16" y="32" width="5" height="21" rx="2.5" fill="#ffe08a"'+NS+'/><circle cx="32" cy="40" r="4.5" fill="'+IK+'"/><path d="M32 42v8" stroke-width="4.4"/>')};
const SND_ON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.2h3.6L12 5v14l-4.9-4.2H3.5a1 1 0 0 1-1-1V10.2a1 1 0 0 1 1-1z" fill="#fff3dc"/><path d="M15.5 8.6a4.8 4.8 0 0 1 0 6.8M18.2 6a8.5 8.5 0 0 1 0 12" stroke="#ffd04a" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const SND_OFF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.2h3.6L12 5v14l-4.9-4.2H3.5a1 1 0 0 1-1-1V10.2a1 1 0 0 1 1-1z" fill="#fff3dc" opacity=".75"/><path d="M15.8 9.3l5.4 5.4M21.2 9.3l-5.4 5.4" stroke="#ff6a4a" stroke-width="2.4" stroke-linecap="round"/></svg>';
const PAUSEI='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.4" height="14" rx="1.6" fill="#fff3dc"/><rect x="13.6" y="5" width="4.4" height="14" rx="1.6" fill="#fff3dc"/></svg>';

/* oficina: melhorias permanentes */
const UPGI={
 hp:isv('<path d="M32 57C11 44 4 31 8 20C12 9 26 8 32 20C38 8 52 9 56 20C60 31 53 44 32 57z" fill="#d9483b"/><path d="M14 18c3-4 8-4 10 0" stroke="#ff9a85" stroke-width="3.4" fill="none"/>'
  +'<rect x="8" y="27" width="48" height="11" rx="2.5" fill="#8a93a0"/><rect x="11" y="29" width="42" height="2.4" rx="1.2" fill="#c3cad3"'+NS+'/>'+[14,25,39,50].map(x=>`<circle cx="${x}" cy="34" r="1.9" fill="${IK}"${NS}/>`).join('')),
 dmg:isv('<path d="M15 16Q10 36 15 56H49Q54 36 49 16z" fill="#a0683a"/><path d="M24 18Q22 36 24 54M40 18Q42 36 40 54" stroke="#6e4424" stroke-width="2.2" fill="none"/><path d="M19 20Q16 36 19 52" stroke="#c98c52" stroke-width="3" fill="none"'+NS+'/>'
  +'<path d="M13.3 24.5h37.4M13 47.5h38" stroke="'+IK+'" stroke-width="8"/><path d="M13.3 24.5h37.4M13 47.5h38" stroke="#8a93a0" stroke-width="4"/>'
  +'<ellipse cx="32" cy="16" rx="17" ry="5" fill="#6e4424"/><path d="M19 16q13-15 26 0z" fill="#2f343c"/><circle cx="28" cy="10.5" r="1.6" fill="#7a818c"'+NS+'/><circle cx="35" cy="12" r="1.3" fill="#7a818c"'+NS+'/>'),
 rate:isv(igear(46,19,14,10,8,'#c3cad3','#5a616c')+igear(25,39,21,15.5,10,'#f0b93a','#a0683a')+'<path d="M13 31a14 14 0 0 1 8-6" stroke="#ffe08a" stroke-width="2.6" fill="none"'+NS+'/>'),
 gold:isv('<circle cx="24" cy="12" r="6" fill="#ffd04a"/><circle cx="36" cy="9" r="6" fill="#ffd04a"/><circle cx="31" cy="16" r="6" fill="#ffd04a"/>'
  +'<path d="M7 29v-6a10 10 0 0 1 10-10h30a10 10 0 0 1 10 10v6z" fill="#8a5a34"/><rect x="7" y="29" width="50" height="27" rx="3" fill="#a0683a"/><path d="M11 42h42" stroke="#6e4424" stroke-width="2"/>'
  +'<rect x="14" y="13" width="7" height="43" fill="#f0b93a"/><rect x="43" y="13" width="7" height="43" fill="#f0b93a"/><rect x="27" y="25" width="10" height="12" rx="2" fill="#ffd04a"/><circle cx="32" cy="30" r="1.8" fill="'+IK+'"'+NS+'/>'),
 loot:isv('<path d="M5 47l6-12 12-4 10 8 2 10-10 8-14-2z" fill="#ffd03a"/><path d="M11 41l5-4 6-1" stroke="#fff6c0" stroke-width="2.6" fill="none"'+NS+'/>'
  +'<path d="M48 39l10 13" stroke="'+IK+'" stroke-width="10"/><path d="M48 39l10 13" stroke="#8a5a34" stroke-width="6"/>'
  +'<circle cx="39" cy="26" r="15" fill="#bfeaff" fill-opacity=".85" stroke-width="5.5"/><circle cx="39" cy="26" r="15" fill="none" stroke="#f0b93a" stroke-width="2.2"/><path d="M31 20a9 9 0 0 1 7-5" stroke="#fff" stroke-width="3" fill="none"'+NS+'/>'),
 dyn:isv('<g transform="rotate(-14 22 30)"><rect x="12" y="10" width="10" height="26" rx="3" fill="#d9483b"/><path d="M17 10q0-5 4-7" fill="none" stroke-width="2.2"/></g><rect x="25" y="8" width="10" height="28" rx="3" fill="#d9483b"/><g transform="rotate(14 42 30)"><rect x="38" y="10" width="10" height="26" rx="3" fill="#d9483b"/></g>'
  +'<rect x="6" y="28" width="52" height="29" rx="3" fill="#a0683a"/><path d="M8.5 37.5h47M8.5 47h47" stroke="#6e4424" stroke-width="2.2"/><path d="M12 31l40 23M52 31L12 54" stroke="#6e4424" stroke-width="3.2"/><rect x="10" y="30.5" width="44" height="2.6" rx="1.2" fill="#c98c52"'+NS+'/>'),
 tool:isv('<g transform="rotate(45 32 32)">'+IWRENCH+'</g><g transform="rotate(-45 32 32)"><rect x="28.5" y="20" width="7" height="40" rx="3" fill="#a0683a"/><rect x="18" y="6" width="28" height="13" rx="3" fill="#5a616c"/><rect x="21" y="8.5" width="12" height="3" rx="1.5" fill="#8a93a0"'+NS+'/></g>'),
 rep:isv('<g transform="rotate(-38 32 32)"><rect x="3" y="20" width="58" height="24" rx="12" fill="#f3c99a"/><rect x="22" y="20" width="20" height="24" fill="#fbe3c4"/><path d="M22 20v24M42 20v24" stroke-width="2.4"/>'
  +[[27,26],[37,26],[32,32],[27,38],[37,38]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.7" fill="#d9a070"${NS}/>`).join('')+[[10,28],[10,36],[54,28],[54,36],[15,32],[49,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#c98c62"${NS}/>`).join('')
  +'<path d="M8 25q3-2.5 8-2.5" stroke="#fff1de" stroke-width="2.6" fill="none"'+NS+'/></g>'+ISPARK(52,10,.8)),
 disc:isv('<path d="M48 16q6-12 13-12" fill="none" stroke-width="2.4"/><path d="M33 5H56a3 3 0 0 1 3 3V31L31 59L5 33z" fill="#f0b93a"/><path d="M33 9H54" stroke="#ffe08a" stroke-width="3"'+NS+'/><circle cx="49" cy="15" r="4.2" fill="#6e4424"/>'
  +'<circle cx="26" cy="29" r="4" fill="none" stroke-width="3.2"/><circle cx="37.5" cy="41" r="4" fill="none" stroke-width="3.2"/><path d="M39.5 26.5L24 44" stroke-width="3.4"/>')};

/* conquistas */
const IFLAG=c=>isv('<ellipse cx="22" cy="58" rx="15" ry="3.6" fill="#6e4424"'+NS+' opacity=".45"/><rect x="14" y="8" width="5.5" height="50" rx="2.5" fill="#8a5a34"/><path d="M19.5 11h34l-8 10 8 10h-34z" fill="'+c+'"/><path d="M23 15h23" stroke="#fff" stroke-opacity=".45" stroke-width="3"'+NS+'/><circle cx="16.8" cy="7" r="4" fill="#f0b93a"/>');
const IGOB=(gold)=>isv('<path d="M14 26L3 18l5 16zM50 26l11-8-5 16z" fill="#6aa83e"/><ellipse cx="32" cy="34" rx="20" ry="19" fill="#7cc34a"/><path d="M18 26a15 15 0 0 1 10-8" stroke="#a8e07a" stroke-width="3.4" fill="none"'+NS+'/>'
  +'<path d="M20 28l7 7M27 28l-7 7M37 28l7 7M44 28l-7 7" stroke-width="3.6"/><path d="M23 45q9-6 18 0" fill="none" stroke-width="3.4"/>'
  +(gold?'<path d="M17 14l5-10 6 7 4-9 4 9 6-7 5 10z" fill="#ffd04a"/>':''));
const ICROWN=crack=>isv('<path d="M8 50L5 18l15 13 12-20 12 20 15-13-3 32z" fill="#ffd04a"/><rect x="7" y="48" width="50" height="9" rx="2.5" fill="#e0a02a"/>'
  +'<circle cx="32" cy="38" r="5" fill="#d9483b"/><circle cx="17" cy="41" r="3.6" fill="#4fa6d6"/><circle cx="47" cy="41" r="3.6" fill="#5cbf4a"/><path d="M12 25l2 16" stroke="#fff2b0" stroke-width="3"'+NS+'/>'
  +(crack?'<path d="M36 11l-3 10 5 5-4 9 4 6-3 9" fill="none" stroke-width="3.4"/>':''));
const ACHI={
 w1:IFLAG('#f2c230'),w2:IFLAG('#d9483b'),w3:IFLAG('#8fd8ff'),w4:IFLAG('#b38cff'),
 all:isv('<path d="M18 13h-7a7 7 0 0 0 7 14M46 13h7a7 7 0 0 1-7 14" fill="none" stroke="'+IK+'" stroke-width="7"/><path d="M18 13h-7a7 7 0 0 0 7 14M46 13h7a7 7 0 0 1-7 14" fill="none" stroke="#e0a02a" stroke-width="3"/>'
  +'<path d="M17 7h30v13a15 15 0 0 1-30 0z" fill="#ffd04a"/><path d="M22 11v9a10 10 0 0 0 4 8" stroke="#fff2b0" stroke-width="3" fill="none"'+NS+'/><rect x="27.5" y="34" width="9" height="10" fill="#e0a02a"/><rect x="17" y="43" width="30" height="8" rx="2" fill="#a0683a"/><rect x="21" y="51" width="22" height="7" rx="2" fill="#6e4424"/>'
  +istar(32,19,6.5,2.8,5,'#fff6cc')),
 s3:isv(istar(32,34,28,12.5,5,'#ffd04a')+'<path d="M24 26l6-1" stroke="#fff6c0" stroke-width="3.4"'+NS+'/>'),
 s12:isv(istar(32,24,19,8.5,5,'#ffd04a')+istar(13,47,11,5,5,'#ffd04a')+istar(51,47,11,5,5,'#ffd04a')+'<path d="M20 44l6-6M44 44l-6-6" stroke="#fff3dc" stroke-width="2.2" stroke-dasharray="2 3"'+NS+'/>'),
 nohit:isv('<path d="M32 5L55 13V30C55 45 45 54 32 59C19 54 9 45 9 30V13z" fill="#3f78c0"/><path d="M32 11L49 17V30C49 41 42 48 32 52.5C22 48 15 41 15 30V17z" fill="#5a98e0"'+NS+'/>'+iline('M21 32l8 8 14-16','#ffffff',4.4)),
 rich:isv([48,41,34,27].map(y=>`<path d="M6 ${y}v7a17 5.5 0 0 0 34 0v-7z" fill="#d49a20"/><ellipse cx="23" cy="${y}" rx="17" ry="5.5" fill="#ffd04a"/>`).join('')
  +'<path d="M12 25.5q6-3 12-2.6" stroke="#fff2b0" stroke-width="2.4" fill="none"'+NS+'/><circle cx="46" cy="42" r="14" fill="#ffd04a"/><circle cx="46" cy="42" r="9" fill="none" stroke="#e0a02a" stroke-width="2.6"/>'+istar(46,42,5.5,2.4,5,'#e0a02a',NS)),
 full3:isv('<path d="M13 58V20h38v38z" fill="#9aa3ad"/><path d="M11 20V9h8v5h6V9h6v5h6V9h6v5h6V9h8v11z" fill="#b8c0c9"/><path d="M16 30h10M38 30h10M22 41h20M16 52h8M40 52h8" stroke="#6a727c" stroke-width="2.2"/>'
  +'<path d="M25 58V46a7 7 0 0 1 14 0v12z" fill="#4a3020"/><rect x="29.5" y="23" width="5" height="9" rx="2.5" fill="'+IK+'"/>'),
 k500:IGOB(false),k3000:IGOB(true),
 dyn50:ICON.dyn,
 elite10:isv('<circle cx="32" cy="32" r="27" fill="#fff3dc"/><circle cx="32" cy="32" r="19" fill="#d9483b"/><circle cx="32" cy="32" r="11" fill="#fff3dc"/><circle cx="32" cy="32" r="4.5" fill="#d9483b"/><path d="M32 1v14M32 49v14M1 32h14M49 32h14" stroke-width="3.6"/>'),
 boss5:ICROWN(true),
 leg1:isv('<circle cx="32" cy="32" r="27" fill="#f0b93a"/><circle cx="32" cy="32" r="21" fill="#fff3dc"/><path d="M32 13v4M32 47v4M13 32h4M47 32h4" stroke-width="2.4"/>'
  +'<path d="M32 32L44 16 36 34z" fill="#d9483b"/><path d="M32 32L20 48 28 30z" fill="#4a505a"/><circle cx="32" cy="32" r="3" fill="#f0b93a"/>'),
 d5k:isv('<path d="M26 6h12l20 52H6z" fill="#c98c52"/>'+[[12,7],[21,6],[31,5],[42,4.4],[52,4]].map(([y,h],k)=>{const w=5+k*4.6;return`<rect x="${32-w}" y="${y}" width="${w*2}" height="${h}" rx="1" fill="#8a5a34" stroke-width="2"/>`}).join('')
  +'<path d="M29.5 6L18 58M34.5 6L46 58" stroke-width="7"/><path d="M29.5 6L18 58M34.5 6L46 58" stroke="#c3cad3" stroke-width="3"/>'),
 leg5:isv('<path d="M5 14l17-6 20 6 17-6v42l-17 6-20-6-17 6z" fill="#f3e0b8"/><path d="M22 8v42M42 14v42" stroke="#c9a870" stroke-width="2.2"/>'
  +'<path d="M10 44q8-2 10-10t12-6 12-4" fill="none" stroke="#8a5a34" stroke-width="2.6" stroke-dasharray="3 4"/>'+iline('M44 17l8 8M52 17l-8 8','#d9483b',3.4))};

/* ícone do aplicativo: locomotiva */
const APPI='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#f2c230"/><circle cx="32" cy="30" r="25" fill="#ffd95a"/>'
 +'<g stroke="'+IK+'" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 54h56" stroke-width="4"/>'
 +'<path d="M16 12h8l-1 9h-6z" fill="#4a505a"/><path d="M14 9h12v5H14z" fill="#2f343c"/>'
 +'<rect x="8" y="22" width="32" height="18" rx="6" fill="#d9483b"/><rect x="12" y="25" width="22" height="3.6" rx="1.8" fill="#ff8a70" stroke="none"/><rect x="22" y="21" width="4" height="20" fill="#f0b93a"/>'
 +'<path d="M38 12h18v28H38z" fill="#2f78a8"/><path d="M35 10h24v5H35z" fill="#8a5a34"/><rect x="42" y="18" width="10" height="9" rx="1.5" fill="#bfeaff"/>'
 +'<path d="M4 40h56v6H4z" fill="#3a3f48"/><path d="M2 46l6-6v6z" fill="#4a505a"/>'
 +'<circle cx="15" cy="47" r="6" fill="#d9483b"/><circle cx="29" cy="47" r="6" fill="#d9483b"/><circle cx="47" cy="46" r="8" fill="#d9483b"/><circle cx="15" cy="47" r="2" fill="#f0b93a"/><circle cx="29" cy="47" r="2" fill="#f0b93a"/><circle cx="47" cy="46" r="2.6" fill="#f0b93a"/><path d="M15 47h32" stroke-width="2.4"/></g></svg>';

const FS_ON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="#fff3dc" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FS_OFF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="#fff3dc" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* equipamentos do trem */
ICON.far=isv('<path d="M30 15L61 3V61L30 49z" fill="#fff3b0" opacity=".5" stroke="none"/><circle cx="23" cy="32" r="18" fill="#3b3f46"/><circle cx="23" cy="32" r="12" fill="#ffe08a"/><circle cx="20" cy="28.5" r="4" fill="#fff"'+NS+'/>');
ICON.lamp=isv('<circle cx="32" cy="35" r="26" fill="#ffd27a" opacity=".22" stroke="none"/><path d="M27 5h10v7H27z" fill="#3b3f46"/><path d="M19 12h26l-4 9H23z" fill="#c8901a"/><rect x="22" y="21" width="20" height="26" rx="3" fill="#ffd27a"/><path d="M22 30h20M32 21v26" stroke="#c8901a" stroke-width="2"/><path d="M17 47h30v8H17z" fill="#3b3f46"/>');
ICON.beam=isv('<path d="M36 26L62 8V42z" fill="#eaf4ff" opacity=".6" stroke="none"/><rect x="16" y="18" width="24" height="20" rx="4" fill="#3b3f46"/><circle cx="35" cy="28" r="6" fill="#f6fbff"/><path d="M28 38v9"/><rect x="15" y="47" width="27" height="9" rx="3" fill="#c8901a"/><path d="M9 16a22 22 0 0 0 0 26" fill="none" stroke="#ffd04a" stroke-width="3.5"/><path d="M5 37l4 6 6-3" fill="none" stroke="#ffd04a" stroke-width="3.5"/>');
ICON.armor=isv('<path d="M32 5L55 13V31C55 46 45 54 32 60C19 54 9 46 9 31V13z" fill="#8a93a0"/><path d="M32 11L49 17V31C49 42 42 49 32 54z" fill="#c3cad3"/><circle cx="18" cy="20" r="2" fill="#5a616c" stroke="none"/><circle cx="46" cy="20" r="2" fill="#5a616c" stroke="none"/><circle cx="32" cy="50" r="2" fill="#5a616c" stroke="none"/>');
ICON.wagon=isv('<rect x="6" y="24" width="52" height="21" rx="3" fill="#a0683a"/><path d="M6 32h52" stroke="#6e4424" stroke-width="2"/><circle cx="19" cy="49" r="6" fill="#3b3f46"/><circle cx="45" cy="49" r="6" fill="#3b3f46"/><path d="M32 3v16M24 11h16" stroke="#3a8a2e" stroke-width="7"/><path d="M32 3v16M24 11h16" stroke="#7cd05a" stroke-width="3.4"/>');
ICON.wrench=isv('<path d="M41 6a13 13 0 0 0-12 17L8 44a6 6 0 0 0 9 9l21-21a13 13 0 0 0 17-12l-8 4-6-6 4-8z" fill="#c3cad3"/><circle cx="13" cy="48" r="2.5" fill="#5a616c" stroke="none"/>');
UPGI.beam=ICON.beam;
/* ícones do game-icons.net (Lorc, Delapouite e colaboradores), CC BY 3.0 — https://game-icons.net */
const GIC={"gat":["#d3dbe3",["M66.793 194.227v38.177h95.234v52.21h31.422c-1.602 52-10.98 87.324-23.327 109.21c-6.947 12.313-14.558 20.39-22.42 25.315c-21.22-11.84-39.07-38.882-39.07-71.007h-18.69c0 53.26 38.992 97.638 82.565 96.084c21.786-.777 43.438-14.208 58.672-41.21c14.588-25.856 24.16-64.12 25.75-118.392h23.34v-90.388H66.793zm347.11 3.918v17.96H298.958v45.202H413.9v17.957h18.69v-17.957h23.53v17.957h18.687v-17.957h19.426v-45.203H474.81v-17.96h-18.69v17.96h-23.528v-17.96h-18.69zm-395.22 52.95v83.874H143.34v-83.876H18.682zm193.467 33.52h26.08c-1.602 52-10.98 87.323-23.328 109.21c-12.94 22.936-28.18 31.183-43.062 31.714c-4.085.145-8.238-.4-12.365-1.526c8.788-2.515 17.46-8.28 25.584-18.694c.45-.76.9-1.53 1.34-2.312c14.59-25.857 24.16-64.12 25.75-118.393zM45.164 348.133c0 53.26 38.99 97.638 82.563 96.084a56.6 56.6 0 0 0 8.91-1.04c-23.16-4.283-43.785-21.112-56.307-44.448c-9.903-13.495-16.476-31.11-16.476-50.597z"]],"can":["#9aa6b6",["m142.373 116.285l-15.92 9.79l19.223 31.257c-17.208 13.06-28.326 33.725-28.326 56.994c0 21.555 9.55 40.866 24.632 53.977l-71.76 92.16L20.66 379.69v17.828h71.834l73.588-95.78h8.22c-5.383 42.56 21.434 83.807 63.995 95.21c46.448 12.447 94.437-15.26 106.883-61.708a86.7 86.7 0 0 0 2.273-33.502h35.3v-30.61l109.858-7.968v-96.365l-286.655-21.91a71.6 71.6 0 0 0-17.094-2.072c-9.53 0-18.62 1.88-26.934 5.265l-19.553-31.793zM260.637 244.04a69 69 0 0 1 17.998 2.37c36.692 9.832 58.323 47.3 48.492 83.992s-47.3 58.326-83.992 48.494c-36.692-9.83-58.326-47.3-48.494-83.992c7.99-29.812 34.222-49.684 63.46-50.814q1.266-.05 2.537-.05zm3.633 19.747l-8.225 30.697l-22.47-22.47l-13.216 13.215l22.47 22.47l-30.695 8.226l4.838 18.053l30.695-8.226l-8.225 30.695l18.053 4.835l8.225-30.693l22.47 22.47l13.214-13.216l-22.468-22.47l30.695-8.226l-4.837-18.052l-30.695 8.224l8.224-30.697l-18.052-4.838z"]],"fla":["#ff9a4a",["M493.2 17.08c-6.5 13.85-30.7 31.28-34.7 30.14c-5.7-1.6-11.5-11.29-7.1-22.57c-12.4 7.46-19.1 22.92-21.6 35.23l17.8 23.2c8.2-.24 20.4-1.3 27.7-5.21c14.4-7.72 17.9-60.79 17.9-60.79m-72.9 60.03l-36.5 27.99l8.6 11.1l36.4-28.01zm33.1 19.84l-.9 13.35L285 239l10.9 14.2l173.4-133.1l3.4-26.08zm-93.6 6.45l-11.1 8.4l28 36.6l11.1-8.5zm-15.7 32.1l-11.1 8.6l8.6 11.1l11.1-8.6zm-26.5 18l-15.3 11.7l-44.9-5.9l-33.9 26l11 14.3l27.9-21.5l19.7 2.6l-39.1 30s-21.1 17.4-25 20.3l10.6 13.5l11.2-8.6l8.5 11.1l14.2-10.9L254 225l74.5-57.3zm-107.1 44.3l-11.1 8.6l8.5 11.1l11.1-8.6zm-51 4.3c-4.7.2-9.1 1.6-12.1 3.9l-5.6 4.3l14 18.2l-14.2 11l-14-18.3l-23.8 18.3l13.9 18.2l-14.2 11l-14.06-18.3l-5.56 4.3c-3.95 3.1-7.06 8.9-7.9 15.4c-.85 6.4.64 13 3.68 16.9l17.22 22.4l15.12 2l91.4-70.3l-23.7-30.9c-3.1-4-9-7.1-15.4-7.9c-1.2-.1-2.4-.2-3.6-.2zm112.4 49.4l-53.5 41.1l.4 6.1l54.8-10.6l16.6-12.8zm-73.3 16l-28.6 22l3.3 47.2l30-2.5zm184.6 0c-11.5 0-23 7-23 27v39h46v-39c0-20-11.5-27-23-27m64 0c-11.5 0-23 7-23 27v39h46v-39c0-20-11.5-27-23-27m-103.9 16.1c-19.9 5.8-39.5 13.8-52.5 26.2c-12.1 11.5-17.6 28-20.8 45.2c-3.1 17.3-4 35.8-5.2 52.6c-1.3 16.8-3.3 32-7.3 41.4c-2 4.6-4.4 7.7-7 9.7c-2.6 1.9-5.8 3-11 2.8c-9.7-.3-16.8-7.1-23.2-20.6c-6.4-13.6-10.6-32.9-13.1-52.2c-1.6-12.5-2.4-25-2.9-36.2l-17.9 1.5c.4 11.4 1.4 24.1 3 36.9c2.6 20.4 6.8 41 14.7 57.6c7.8 16.6 20.6 30.4 38.8 31c8.5.3 16.2-1.9 22.2-6.3c6-4.3 10.1-10.4 12.9-17.2c5.8-13.4 7.4-29.8 8.7-47s2.2-35.2 5-50.7c2.9-15.5 7.7-28.1 15.5-35.5s22.7-14.3 39-19.8v-8.5c0-3.9.4-7.5 1.1-10.9m-190.4 19.1L117 330.2l-15.7-2.1l-4.82 36.5l-77.65 59.3c-.21 9.1 2.64 24 9.24 38.1c6.18 13.1 15.29 25.3 26.18 32.9l52.25-76.7l6.2-47.4l42.7-32.7zm191.3 48.8v14h142v-14zm16 32v110h46v-46h-32v-64zm32 0v46h46v-46zm64 0v64h-32v46h46v-110z"]],"tes":["#86e4ff",["m157.78 18.72l-71.686.56l-30 93.157l89.094 38.72l-31 120.874l69.562-133.467l-79.094-39zm197.532 0l76.47 131.093l-86.094 21.437l80.062 184.875l-36.813-162.906l83.25-18.876L412.97 19.28zm-99.937.5C223.01 19.22 197 45.26 197 77.624s26.01 58.406 58.375 58.406s58.406-26.04 58.406-58.405S287.74 19.22 255.376 19.22zM236.22 152.28v14.626h38.31V152.28a76.6 76.6 0 0 1-19.155 2.44c-6.614 0-13.025-.86-19.156-2.44zm-24.376 33.314c-17.463 0-22.313 8.166-22.344 14.625c-.03 6.457 4.61 14.53 22.344 14.53h93.75c6.046 0 9.463-1.904 11.875-4.5c2.41-2.596 3.77-6.313 3.78-10.125s-1.327-7.483-3.72-10.063c-2.39-2.58-5.807-4.468-11.936-4.468h-93.75zm24.375 47.844v12.656h38.31v-12.656zm-68.095 31.343c-6.13 0-9.515 1.89-11.906 4.47c-2.393 2.58-3.73 6.25-3.72 10.063c.01 3.81 1.37 7.528 3.78 10.125c2.413 2.596 5.798 4.5 11.845 4.5h167.78c17.734 0 22.376-8.073 22.345-14.532c-.03-6.458-4.88-14.625-22.344-14.625h-167.78zm68.094 47.845v14.688h38.31v-14.688zM131.53 346c-6.128 0-9.514 1.92-11.905 4.5s-3.73 6.25-3.72 10.063c.012 3.81 1.37 7.497 3.782 10.093s5.798 4.5 11.844 4.5H372.5c17.733 0 22.375-8.073 22.344-14.53c-.032-6.46-4.882-14.626-22.344-14.626zm104.69 47.844v15.125h38.31v-15.126zm-139 33.812c-6.13 0-9.516 1.92-11.907 4.5s-3.73 6.25-3.72 10.063c.01 3.81 1.37 7.496 3.782 10.092s5.797 4.5 11.844 4.5H406.81c17.733 0 22.376-8.072 22.344-14.53c-.03-6.46-4.88-14.626-22.344-14.626zm139 47.844v18.53h38.31V475.5z"]],"bal":["#e0aa6e",["m58.076 315.052l24.923 23.666l-20.873 7.685l-40.947-38.87l13.729-14.465l.633.602l10.24 25.64zm212.883-27.218c-32.144 11.865-49.901 46.32-40.914 79.375c8.987 33.053 41.738 53.748 75.463 47.709c33.725-6.04 57.258-36.815 54.215-70.933c-3.043-34.12-31.654-60.27-65.918-60.243a66.2 66.2 0 0 0-22.846 4.092m81 3.115l-10.894-29.575l-24.341 8.962a82.94 82.94 0 0 1 35.255 20.644zM224.851 304.2L30.858 375.636l14.34 39.015l165.884-61.082a83.08 83.08 0 0 1 13.77-49.368zm246.84-46.574L457.32 218.6l-33.085 12.202l14.372 39.025zm19.129-133.348l-54.754-2.415l11.59 9.086l-53.564 21.486l6.995 17.552l53.937-21.631l-2.15 14.538zM202.255 229.161L52.368 293.996l2.966 6.43l153.484-55.023a32.9 32.9 0 0 1-6.553-16.294zM356.88 96l-51.923 19.128l11.994 32.577l23.656-11.268l16.429-7.82l6.303 17.063l21.029 56.949l6.303 17.061l-17.57 4.736l-25.38 6.833l40.167 109.162l51.923-19.128zm11.88 112.392l-124.252 33.5c-2.092.569-4.25.858-6.417.863c-8.308 0-15.743-4.424-18.402-11.642c-3.333-9.034 1.787-19.533 11.86-24.33l116.182-55.34zm-126.401 16.2c-.53-5.94-7.973-8.276-11.804-3.708c-3.83 4.569-.233 11.49 5.708 10.977a6.7 6.7 0 0 0 6.096-7.27z"]],"gel":["#b4ecff",["M255.063 15.47c-131.508 0-238.657 107.12-238.657 238.624S123.558 491.75 255.062 491.75S493.687 385.6 493.687 254.094c0-131.504-107.117-238.625-238.625-238.625zm0 18.343c121.407 0 219.28 98.877 219.28 220.28c0 121.408-97.877 219.313-219.28 219.313S35.75 375.496 35.75 254.094c0-121.404 97.905-220.28 219.313-220.28zm-.032 19.28c-110.986 0-200.75 89.763-200.75 200.75c0 110.988 89.764 200.75 200.75 200.75c110.99 0 200.75-89.762 200.75-200.75c0-110.987-89.76-200.75-200.75-200.75m-.843 16.532l12.313 62.72l51-21.095l-46.094 46.094l6.22 31.687l-12.5 3.345L273 221.72l29.313-7.876l-3.25-12.094l31.343-10.72l16.813-62.81l7.217 54.56l60.313-20.624l-48.313 42.156l42.375 33l-61.625-16.187l-24.25 21.156l-10.03-10.03l-21.47 21.5l21.47 21.47l9.218-9.22l24.688 21.563L409.5 270.78l-43.563 33.47l48.22 42.063l-60.97-20.844l-7.406 53.186l-16.81-61.5l-30.22-10.312l3.563-13.313L273 285.657L265.125 315l12.5 3.344l-6.22 31.625l46.095 46.06l-51-21.06l-12.313 62.75l-12.375-63.033l-49.593 20.125l44.686-45.093l-6.125-31.19l13.157-3.53l-7.875-29.344l-29.343 7.875l3.624 13.533l-29.28 10.03L164.28 378.5l-7.374-53.156L96 346.188l48.188-42.063l-43.594-33.5l62.75 16.813l24.03-20.97l8.75 8.75l21.47-21.468l-21.47-21.5l-9.593 9.594l-23.56-20.563l-61.72 16.22l42.47-33.03l-48.345-42.19l60.28 20.626l7.19-54.53l16.81 62.75l30.376 10.374l-3.31 12.344l29.343 7.875l7.875-29.345l-13.188-3.53l6.156-31.25l-44.687-45.126l49.593 20.124l12.375-62.97z"]],"mor":["#d29a5a",["m336.313 25.057l-42.536 73.45l-1.718 28.036l45.754 26.498l23.463-15.446l42.535-73.448zm-50.3 118.785l-31.07 53.654l30.307 17.55c.91-.06 1.825-.103 2.75-.103c3.218 0 6.35.39 9.36 1.1l28.46-49.148zm-61.238 20.455l-4.63 7.72l-33.665 56.106l-11.09-7.19l-7.55-4.9l-9.795 15.102l7.55 4.896l11.618 7.538l-5.068 8.448l-4.63 7.716l15.434 9.262l4.63-7.72l48-80l4.63-7.715zm14.22 44.766l-31.07 53.652l53.655 31.072l2.623-4.53c-10.39-7.46-17.203-19.63-17.203-33.314c0-13.334 6.466-25.24 16.412-32.742zM288 232.942c-12.81 0-23 10.19-23 23s10.19 23 23 23s23-10.19 23-23s-10.19-23-23-23M205.83 282.3l-78.078 134.827c5.496 5.717 8.967 13.386 9.223 21.816h31.298l77.364-133.59zm109.432 4.184a41.2 41.2 0 0 1-11.885 7.436l89.393 161.023h16.01zM104 424.944c-8.39 0-15 6.608-15 15c0 8.39 6.61 15 15 15s15-6.61 15-15c0-8.392-6.61-15-15-15m-63 32v30h35.498c5.765-4.327 12.842-6.912 20.772-8.764c9.43-2.204 20.05-3.237 30.675-3.237s21.22 1.03 30.608 3.24c7.86 1.847 14.873 4.418 20.568 8.76H215v-30h-82.766c-5.803 9.562-16.317 16-28.234 16s-22.43-6.438-28.234-16zm336 16v14h94v-14z"]],"dyn":["#ef5a42",["M280 67.77c-2.8 2.78-4.1 9.46-.7 20.04c3.4 10.59 11.3 23.59 22.8 35.39c11.5 11.7 24.3 19.9 34.9 23.5c10.5 3.7 17.2 2.4 20-.3c2.8-2.8 4.2-9.5.8-20.1s-11.3-23.6-22.8-35.32c-11.6-11.76-24.4-19.94-34.9-23.57c-6.2-1.5-15-4.44-20.1.36m89.1-1.84c-4 0-6.9 1.05-8.5 2.62c-2.8 2.78-4.1 9.45-.7 20.04c3.4 10.58 11.3 23.61 22.8 35.31c11.5 11.8 24.3 20 34.9 23.6c10.5 3.6 17.2 2.4 20-.4c2.8-2.7 4.2-9.4.8-20s-11.3-23.6-22.8-35.35c-11.6-11.76-24.4-19.94-34.9-23.56c-4.6-1.59-8.5-2.25-11.6-2.26M260.4 86.97l-31.2 30.63c5.8 17.4 13.4 32.7 24.2 44.8c12.8 14.5 29.9 24.9 55.1 29.7l1.5.3l27.4-26.8c-2.1-.5-4.2-1.1-6.3-1.9c-14-4.8-28.7-14.4-41.9-27.9s-22.5-28.4-27.1-42.48c-.7-2.18-1.2-4.44-1.7-6.35m-58.3 57.13L81.3 262.4c5.7 16.5 13.2 31.1 23.5 42.7c12.8 14.5 29.9 24.9 55.1 29.7l4 .7l118-115.6c-37-11.4-63-38.6-79.8-75.8m180 13.8c-4 0-6.9 1-8.5 2.6c-2.8 2.8-4.1 9.5-.7 20c3.4 10.6 11.3 23.6 22.8 35.4s24.3 19.9 34.9 23.6c10.5 3.6 17.2 2.4 20-.4c.7-.7 1.3-1.6 1.8-2.8c13.2 11.3 24.3 26.2 25.3 35.8c1.3 11.7-3.5 21.7-12.8 32.4c-9.4 10.7-23.2 21.2-37.4 32c-14.1 10.7-28.5 21.6-39.3 34.4c-10.7 12.9-17.9 28.7-14.7 46.4c2.9 15.6 11.3 31.8 25.1 42.9c13.7 11.2 33.4 16.8 55.1 9.7l8.6-2.8l-5.6-17.1l-8.6 2.8c-16.3 5.3-28.4 1.5-38.2-6.5s-16.6-20.9-18.6-32.2c-2.1-11.6 1.9-21.1 10.7-31.6c8.9-10.5 22.4-21 36.4-31.7c14.1-10.7 28.8-21.7 40-34.5c11.2-12.7 19.2-28.3 17.2-46.1c-2.2-20.4-18.9-37.8-35.6-51c-4-3.2-8.1-6.1-12.1-8.6c-4.2-8.6-10.7-18.1-19.3-26.9c-11.6-11.8-24.4-19.9-34.9-23.6c-4.6-1.5-8.5-2.2-11.6-2.2M354 179.7l-27.3 26.8l.2 1.5c4.2 25.3 14.3 42.7 28.5 55.8c11.9 11 27.1 19 44.3 25.1l31.3-30.6q-3.15-.75-6.3-1.8c-14-4.8-28.7-14.5-41.9-28s-22.5-28.4-27.1-42.4c-.7-2.2-1.2-4.3-1.7-6.4M298.6 234L180.5 349.6l.7 4c4.1 25.3 14.2 42.6 28.5 55.7c11.4 10.6 25.7 18.4 42.2 24.4l120-117.5c-36.8-17.8-63.1-44.6-73.3-82.2M55.68 287.5c-11.64 9-23.69 22.4-34.25 33.5c-2.84 2.8-4.19 9.5-.79 20.1c3.41 10.6 11.32 23.6 22.83 35.3c11.52 11.8 24.36 20 34.87 23.6s17.21 2.4 20.04-.4c12.72-12.3 25.72-25.1 36.62-35.8c-36.88-11.6-62.65-38.9-79.32-76.3m95.12 91.2c-12.2 11.4-20.2 19.3-35.8 35.1c-2.8 2.8-4.2 9.4-.8 20s11.3 23.6 22.8 35.4c11.6 11.7 24.4 19.9 34.9 23.5c10.5 3.7 17.2 2.5 20.1-.3c11.3-10.6 21.6-21.2 32.4-31.8c-36.8-17.8-63.2-44.5-73.6-81.9"]],"rep":["#8ee26f",["m241.406 21l-15.22 34.75a182 182 0 0 0-23.467 2.97l-23.282-30.064l-25.094 8.532l-.125 38.25c-10.63 5.464-20.817 12.07-30.44 19.78L88.313 79.25L70.156 98.563L88.312 133a180.6 180.6 0 0 0-15.218 26.094l-38.938 1.062l-7.906 25.28l31.438 23.158c-1.505 9.38-2.24 18.858-2.282 28.344L20.5 254.625l3.656 26.25l38.313 7.5a182 182 0 0 0 8.5 23.5L45.72 343.22l14.093 22.436l39.25-9.187a185 185 0 0 0 7.718 8.53a187 187 0 0 0 17.72 16.125l-7.625 39.313l22.938 13.25l29.968-26.094a179.4 179.4 0 0 0 26.407 8.312l9.782 38.406l26.405 2.157l15.875-36.22c10.97-.66 21.904-2.3 32.656-4.938l25.22 29.22l24.593-9.844l-.72-14.813l-57.406-43.53c-16.712 4.225-34.042 5.356-51.063 3.436c-31.754-3.58-62.27-17.92-86.218-42.686c-54.738-56.614-53.173-146.67 3.438-201.406c27.42-26.513 62.69-39.963 98-40.344c37.59-.406 75.214 13.996 103.438 43.187c45.935 47.512 52.196 118.985 19.562 173.095l31.97 24.25a181 181 0 0 0 10.75-19.375l38.655-1.063l7.906-25.28l-31.217-23a183 183 0 0 0 2.28-28.594l34.688-17.625l-3.655-26.25l-38.28-7.5a182 182 0 0 0-12.75-32.125l22.81-31.594l-15.25-21.657l-37.56 10.906c-.472-.5-.93-1.007-1.408-1.5a185 185 0 0 0-18.937-17.064l7.188-37.125L334 43.78l-28.5 24.814c-9.226-3.713-18.702-6.603-28.313-8.75l-9.343-36.688zM183.25 174.5c-10.344.118-20.597 2.658-30 7.28l45.22 34.314c13.676 10.376 17.555 30.095 7.06 43.937c-10.498 13.85-30.656 15.932-44.53 5.408l-45.188-34.282c-4.627 24.793 4.135 51.063 25.594 67.344c19.245 14.597 43.944 17.33 65.22 9.688l4.78-1.72l4.03 3.063l135.19 102.564l4.03 3.062l-.344 5.063c-1.637 22.55 7.59 45.61 26.844 60.217c21.46 16.28 49.145 17.63 71.78 6.5l-45.186-34.28c-13.874-10.526-17.282-30.506-6.78-44.344c10.5-13.84 30.537-15.405 44.217-5.032l45.188 34.283c4.616-24.784-4.11-51.067-25.563-67.344c-19.313-14.658-43.817-17.562-64.968-10.033l-4.75 1.688l-4.03-3.063l-135.19-102.562l-4.03-3.063l.344-5.03c1.55-22.387-7.85-45.194-27.157-59.845c-12.544-9.516-27.222-13.978-41.78-13.812zm43.563 90.25l163.875 124.344L379.406 404L215.5 279.625z"]],"ovr":["#ffd04a",["M284.12 20.73c30.422 18.874 55.654 45.028 75.34 74.752c-73.148-65.998-206.043-81.91-299.02-8.173c44.155-19.618 91.96-19.767 138.013-8.804C114.99 82.516 33.898 136.31 18.56 229.29c28.362-45.715 72.144-79.85 120.89-99.282C47.783 181.433-.934 307.458 68.2 403.91c-11.83-50.502-5.58-103.153 13.435-150.09c-18.02 100.152 41.172 205.05 144.836 238.28c-98.068-80.374-125.746-175.25-112.058-249.614c5.654-71.675 65.768-128.25 138.873-128.25c76.828 0 139.31 62.483 139.31 139.31c0 76.83-62.482 139.31-139.31 139.31c-33.366 0-64.022-11.79-88.033-31.417c11.26 17.618 24.974 31.902 40.346 43.035C248.6 446.93 327.288 484.91 389.92 472.61c-25.058-9.186-46.515-19.935-62.965-34.66c51.524 2.73 109.75-8.742 145.904-40.294c-20.596 3.584-39.757 5.23-57.48 3.602c38.675-26.044 68.16-66.24 76.653-117.72c-28.363 45.713-72.145 79.848-120.892 99.28c91.67-51.423 140.387-177.448 71.25-273.902c11.83 50.502 5.583 103.155-13.433 150.092C454.1 158.858 399.182 39.712 284.12 20.728zm-30.835 112.196c-1.9 0-3.79.048-5.67.135l-1.404 18.954a101 101 0 0 0-22.452 4.336l-8.38-17.364a120 120 0 0 0-27.01 12.825l8.47 17.547a101 101 0 0 0-17.463 15.026l-16.24-11.053a120.6 120.6 0 0 0-16.96 24.62l16.376 11.146a102.4 102.4 0 0 0-7.67 21.924l-19.837-1.47a121.6 121.6 0 0 0-2.238 29.813l19.818 1.47c.552 7.587 1.97 15.19 4.297 22.67l-17.963 8.67a120 120 0 0 0 13.002 26.923l17.907-8.643a101 101 0 0 0 14.918 17.438l-11.117 16.34a120.7 120.7 0 0 0 24.732 16.8l11.043-16.227c6.985 3.405 14.342 6 21.914 7.74l-1.435 19.365a121.7 121.7 0 0 0 29.826 2.086l1.416-19.105c7.737-.54 15.49-1.976 23.117-4.36l8.265 17.122a120 120 0 0 0 26.85-13.15l-8.18-16.953a101 101 0 0 0 17.695-15.243l15.395 10.474a120.5 120.5 0 0 0 16.687-24.805l-15.31-10.418a102.3 102.3 0 0 0 7.607-21.86l18.327 1.358a121.6 121.6 0 0 0 2.287-23.508q0-3.177-.162-6.315l-18.236-1.35a101 101 0 0 0-4.404-22.902L367.638 215a120 120 0 0 0-12.983-26.932l-16.595 8.01a101 101 0 0 0-15.353-17.713l10.414-15.302a120.6 120.6 0 0 0-24.69-16.86l-10.53 15.47a102.3 102.3 0 0 0-21.867-7.537l1.393-18.8a121.6 121.6 0 0 0-24.14-2.407zm.746 41.803c16.696.232 32.51 5.838 45.427 15.413l-33.58 28.947a34.7 34.7 0 0 0-8.857-1.846c-8.768-.65-17.783 2.02-24.91 8.164c-9.576 8.255-13.438 20.8-11.223 32.467l-37.08 31.97a78.3 78.3 0 0 1-7.825-22.24c-8.07-42.458 19.803-83.42 62.26-91.492a78.5 78.5 0 0 1 15.79-1.384zm68.734 43.084a78.3 78.3 0 0 1 6.968 20.56c8.072 42.456-19.802 83.418-62.26 91.49c-21.682 4.12-42.962-1.148-59.683-12.93l37.733-32.532c10.626 2.85 22.457.597 31.35-7.07s12.865-19.036 11.61-29.965l34.28-29.553zm-68.606 17.915q.746-.019 1.488.036c3.96.293 7.806 2.123 10.653 5.425c5.693 6.606 4.974 16.294-1.63 21.988c-6.605 5.693-16.292 4.974-21.986-1.63c-5.694-6.606-4.976-16.292 1.63-21.986c2.888-2.49 6.367-3.753 9.844-3.833z"]],"frz":["#a8e2ff",["M308.375 15.094L242.937 36.53l-14.156 67.376l38.814 34.78a115.7 115.7 0 0 0-37.063 2.783l12.157 37.093a77.2 77.2 0 0 0-17.75 5.843l-12.156-37.094a116.8 116.8 0 0 0-31.56 19.657L191.937 116l-51.25-45.938L75.25 91.47l-14.156 67.374l51.25 45.937l49.594-16.218c-6.804 9.87-12.145 20.955-15.688 32.97l38.25 8.062c-.99 2.92-1.85 5.905-2.5 9a78 78 0 0 0-1.375 9.28l-38.25-8.06a115.6 115.6 0 0 0 1.28 37.467L104.5 242.157l-65.438 21.438l-14.156 67.344l51.25 45.968l65.438-21.406l10.844-51.656a117 117 0 0 0 20.968 30.75L199.47 305.5a77.4 77.4 0 0 0 13.874 12.5l-26.03 29.063a115.5 115.5 0 0 0 32.374 17.343l-49.657 16.25l-14.155 67.375l51.25 45.97l65.438-21.438l14.156-67.343l-38.845-34.845a115.6 115.6 0 0 0 37-2.78L272.75 330.56a77.3 77.3 0 0 0 17.78-5.812l12.126 37.03a116.7 116.7 0 0 0 31.656-19.75l-10.75 51.064l51.282 45.937l65.406-21.405l14.156-67.375l-51.25-45.938l-49.72 16.282a115.5 115.5 0 0 0 15.783-33.063l-38.126-8.03c.99-2.92 1.85-5.938 2.5-9.03c.65-3.1 1.074-6.175 1.344-9.25l38.125 8.03a115.7 115.7 0 0 0-1.313-37.5l39.28 35.188L476.44 245.5l14.187-67.344l-51.28-45.97l-65.408 21.408l-10.875 51.687a116.8 116.8 0 0 0-21.03-30.81l-26 29.03a77.5 77.5 0 0 0-13.938-12.5l26.03-29.03a115.6 115.6 0 0 0-32.312-17.282l49.657-16.25l14.155-67.375zm-64 189.375l49.906 13.374l13.376 49.906l-36.53 36.53l-49.907-13.374L207.843 241l36.53-36.53z"]],"air":["#c0c8d4",["M50.18 16.44L71.49 318.7L93.28 16.44zm399.82 0l24.5 405.86l16.4-405.86zM256 28.46l-7.2 21.62l-15.5 108.62c.6.5 1.6 1.1 3.5 1.8c4.6 1.5 12 2.5 19.2 2.5c7.3 0 14.6-1 19.2-2.5c1.9-.7 2.9-1.3 3.5-1.8L263.2 50.08zm-116.2 3.45l12.4 74.49l62.8 37.7V69.51zm232.4.05L297 69.56v74.54l62.8-37.7zm37 89.14L370 177.2L387 402zm-184.8 53.4L185 227v118.8c47.5 17.7 94.4 17.7 142 0V227l-39.4-52.5c-2.1 1.3-4.4 2.2-6.8 3c-7.4 2.5-16 3.5-24.8 3.5s-17.4-1-24.8-3.5c-2.4-.8-4.7-1.7-6.8-3m-112.5 25.9l18.6 290.9l13-255.6zm-59.51 58.4l-30.2 22.3l22.27 165zm361.31 52.8l11.2 180.3l17.3-134.5zM185 364.9V400c0-.3.4 2.4 1.6 5.6s3 7.4 5.4 12c4.8 9.3 11.6 20.5 19.3 31.1s16.4 20.7 24.6 27.7c8.2 7.1 15.9 10.6 20.1 10.6s11.9-3.5 20.1-10.6c8.2-7 16.9-17.1 24.6-27.7s14.5-21.8 19.3-31.1c2.4-4.6 4.2-8.8 5.4-12s1.6-5.8 1.6-5.6v-35.1c-47.2 16.1-94.9 16-142 0"]],"far":["#ffe08a",["M340.162 18.186c-9.86.138-17.596 2.957-22.69 8.052c-9.06 9.058-10.928 26.47-3.318 49.3c7.61 22.832 24.437 49.604 48.57 73.737c24.134 24.134 50.906 40.96 73.737 48.57c22.832 7.61 40.244 5.744 49.302-3.314c6.863-6.862 9.587-18.53 7.2-33.71c-1.16 5.313-3.534 10.246-7.442 14.155c-5.97 5.968-14.318 8.374-22.776 8.31c-8.458-.063-17.446-2.342-26.898-6.234c-18.906-7.784-39.76-22.21-59.22-41.673c-19.463-19.462-33.89-40.317-41.675-59.223c-3.89-9.452-6.17-18.438-6.233-26.896c-.01-1.117.03-2.232.11-3.34a78.697 32.79 45 0 0 35.736 55.848a78.697 32.79 45 0 0 78.832 32.46a78.697 32.79 45 0 0-32.46-78.833a78.697 32.79 45 0 0-66.003-37.06a58 58 0 0 0-4.77-.147zm-48.767 32.1c-6.988 6.83-13.964 14.17-18.243 20.107c-5.328 7.392-11.51 14.412-15.722 21.066s-6.17 12.26-5.323 17.483c11.187 68.933 82.017 139.763 150.95 150.95c5.223.847 10.83-1.11 17.484-5.323c6.655-4.212 13.675-10.394 21.067-15.722c5.936-4.28 13.276-11.255 20.108-18.243c-9.795-.105-20.302-2.133-30.945-5.68c-26.306-8.77-54.92-27.068-80.772-52.92c-25.853-25.854-44.15-54.47-52.92-80.775c-3.548-10.643-5.578-21.15-5.683-30.945zm-47.39 96.247L49.244 359.31c17.678 44.414 59.03 85.767 103.446 103.446l212.777-194.76c-53.32-20.988-100.475-68.143-121.463-121.463zm-16.806 97.6q.895.044 1.87.197c9.537 1.506 17.898 6.978 24.76 13.84s12.334 15.223 13.84 24.76c.82 5.203-.81 8.604-2.547 12.187c-1.736 3.583-4.078 7.227-6.89 11.088c-5.626 7.723-13.153 16.222-21.196 24.266s-16.545 15.573-24.267 21.198c-3.862 2.813-7.505 5.155-11.088 6.89c-3.583 1.736-6.985 3.37-12.188 2.547c-9.536-1.505-17.897-6.977-24.76-13.84c-6.862-6.862-12.334-15.222-13.84-24.76c-.82-5.202.812-8.604 2.547-12.187c1.737-3.583 4.08-7.226 6.892-11.088c5.625-7.722 13.154-16.224 21.197-24.267s16.542-15.57 24.265-21.195c3.86-2.813 7.505-5.155 11.088-6.89c2.687-1.303 5.272-2.547 8.592-2.74a15 15 0 0 1 1.724-.005zm-.936 17.976q.413.066.86.173c.084-.04-.152-.062-.86-.174zm.86.173c-.138.064-1.118.174-2.395.793c-2.075 1.005-5.04 2.838-8.337 5.24c-6.597 4.805-14.624 11.862-22.137 19.375a240 240 0 0 0-10.572 11.267l29.36 29.36a241 241 0 0 0 11.265-10.573c7.512-7.513 14.57-15.54 19.374-22.137c2.402-3.298 4.235-6.262 5.24-8.336c.62-1.276.73-2.256.793-2.393c-.927-3.9-4.15-9.512-8.615-13.98c-4.467-4.465-10.08-7.687-13.98-8.614zm22.593 22.594q.106.445.174.86c-.11-.71-.134-.945-.173-.86zm-77.192 28.375c-1.24 1.893-2.246 3.595-2.884 4.912c-.616 1.272-.73 2.247-.792 2.39c.925 3.9 4.147 9.515 8.615 13.983s10.082 7.69 13.982 8.615c.144-.063 1.12-.176 2.39-.793c1.318-.64 3.02-1.644 4.913-2.885l-26.223-26.223zm18.92 29.9c-.09.04.143.06.856.172q-.411-.066-.855-.172zm-22.597-22.597q-.107-.444-.172-.856c.112.712.132.945.172.855zM35.895 373.893L19.742 391.54c11.654 49.472 51.246 89.064 100.72 100.718l17.645-16.153C94.302 456.21 55.79 417.698 35.895 373.893"]],"lamp":["#ffd27a",["M256 24c-10.1 0-19.2 1.92-26.7 5.64C221.9 33.35 215 39.72 215 49s6.9 15.65 14.3 19.36c5.2 2.58 11.2 4.27 17.7 5.08v11.28h18V73.44c6.5-.81 12.5-2.5 17.7-5.08C290.1 64.65 297 58.28 297 49s-6.9-15.65-14.3-19.36C275.2 25.92 266.1 24 256 24m0 18c7.6 0 14.4 1.66 18.6 3.74c3.3 1.63 4.1 2.97 4.3 3.26c.1-.1.1-.1.1 0s0 .1-.1 0c-.2.29-1 1.63-4.3 3.26c-4.2 2.08-11 3.74-18.6 3.74s-14.4-1.66-18.6-3.74c-3.3-1.63-4.1-2.97-4.3-3.26c-.1.1-.1.1-.1 0s0-.1.1 0c.2-.29 1-1.63 4.3-3.26c4.2-2.08 11-3.74 18.6-3.74m-40.9 60.7L203.4 152h105.2l-11.7-49.3zm-18.9 1.7c-6.7.3-13.2.8-19.5 1.7c-14.9 2.1-28.9 6.4-39.1 16.5c-3.1 3.2-3.9 5.8-5.2 9.3s-2.5 7.7-3.8 12.6c-2.4 9.8-4.9 22.6-7.5 37.5c-5 29.8-10 67.9-14.1 106.1c-4 38.1-7 76.2-7.99 106.1c-.51 14.9-.53 27.7.13 37.7c.33 5 .82 9.2 1.56 12.9c.8 3.7 1.3 6.9 4.9 10.6c7.1 7 15.4 11 24 13.3l6.8-16.9c-6.9-1.5-12.5-4-17.3-8.5c-.1-.4-.5-1.1-.8-2.2c-.4-2.3-.9-5.9-1.2-10.4c-.6-8.9-.6-21.3-.1-35.9c1-29.1 4-67 8-104.9c3.9-37.8 8.9-75.7 13.9-104.9c2.4-14.6 4.9-27.1 7.2-36.1c1.1-4.5 2.2-8.2 3.2-10.7c.6-1.8 1.4-3 1.5-3.1c5.9-5.7 15.7-9.4 28.5-11.2c3.9-.6 8.2-1 12.5-1.2zm119.6 0l4.3 18.3q6.6.3 12.6 1.2c12.8 1.8 22.6 5.5 28.5 11.2c.1.1.9 1.3 1.5 3.1c1 2.5 2.1 6.2 3.2 10.7c2.3 9 4.8 21.5 7.2 36.1c5 29.2 10 67.1 13.9 104.9c4 37.9 7 75.8 8 104.9c.5 14.6.5 27-.1 35.9c-.3 4.5-.8 8.1-1.2 10.4c-.3 1.1-.7 1.8-.8 2.2c-4.8 4.5-10.4 7-17.3 8.5l6.8 16.9c8.6-2.3 16.9-6.3 24-13.3c3.6-3.7 4.1-6.9 4.9-10.6c.7-3.7 1.2-7.9 1.6-12.9c.6-10 .6-22.8.1-37.7c-1-29.9-4-68-8-106.1c-4.1-38.2-9.1-76.3-14.1-106.1c-2.6-14.9-5.1-27.7-7.5-37.5c-1.3-4.9-2.5-9.1-3.8-12.6s-2.1-6.1-5.2-9.3c-10.2-10.1-24.2-14.4-39.1-16.5c-6.3-.9-12.9-1.4-19.5-1.7M213.2 170c-2.9 4.9-11.6 19.8-21.6 41.1c21.9 10.3 43.8 25.6 64.4 42.7c20.7-17.1 42.5-32.4 64.4-42.7c-10-21.3-18.7-36.2-21.6-41.1zm-28.8 57.7c-10 24.5-17.6 51.3-15.5 68.2c1 7.7 7.3 19.6 15.1 31c15.6-19.6 35.7-41.2 58.1-61.2c-18.9-15.4-38.9-28.9-57.7-38m143.2 0c-18.8 9.2-38.8 22.6-57.7 38c22.4 20.1 42.5 41.7 58.1 61.2c7.8-11.4 14.1-23.3 15.1-31c2.1-16.9-5.5-43.7-15.5-68.2M256 277.5c-23.7 21-45.2 44.2-60.7 64.2c7.8 9.4 13.9 15.6 16.5 18.3h88.4c2.6-2.7 8.7-8.9 16.5-18.3c-15.5-19.9-37-43.3-60.7-64.2M225.4 378c2.3 4.8 3.6 9.8 3.6 15s-1.3 10.2-3.6 15h61.2c-2.3-4.8-3.6-9.8-3.6-15s1.3-10.2 3.6-15zm-59.3 48l-24.8 62h229.4l-24.8-62z"]],"beam":["#f2f6ff",["m136 40.938l-88 44V184h176V84.937l-88-44zM480 48l-240 80v32l240 64zM64 96h31.406l.313 64H64zm47.406 0h48l.313 64h-48l-.314-64zm64 0H208v64h-32.28zM79.312 201L19.094 487h233.812l-.094-.438l.125.094c7.327-10.582 26.22-22.905 46.032-28.22c10.19 18.728 29.766 30.564 53.03 30.564h4.125l2.688-3.125c11.347-13.123 19.005-24.272 35.843-27.906C404.94 477.692 426.263 489 448 489h5.25l2.594-4.563c8.78-15.503 11.158-17.993 28.844-28.75l-9.375-15.375c-16.44 10-24.038 17.37-32.063 30.344c-15.508-1.633-29.613-11.073-34.75-25.656l-2.344-6.625l-7 .656c-26.106 2.45-39.755 18.452-51.062 31.72c-17.555-1.233-29.83-10.616-35.688-25.97l-2.656-6.967l-7.375 1.343c-20.77 3.78-40.482 13.32-54.094 25.813L192.688 201H79.313zM87 256h18v48H87zm80 128h18v48h-18z"]],"armor":["#c9d1db",["m256 21.95l-5.4 4.03C187.5 73.41 125.4 104.5 30.58 120.3l-7.5 1.2v7.6c0 19 8.4 48.7 22.1 85.1c13.6 36.5 32.8 78.8 55.02 119.2c22.3 40.4 47.4 78.9 73.8 107.7c26.1 28.9 53.5 48.9 82 48.9s55.9-20 82.2-48.9c26.2-28.8 51.3-67.3 73.7-107.7c22.2-40.4 41.3-82.7 55-119.2c13.6-36.4 22-66.1 22-85.1v-7.6l-7.4-1.2c-94.6-15.8-156.9-46.89-220.1-94.32zm0 22.2c61.1 45.04 124.4 76.15 214.4 92.35c-1.9 15.2-9 41.4-20.3 71.5c-4.1 10.8-8.6 22.2-13.7 34H288v-48.9l64 16l-96-111.96l-96 111.96l64-16V242H75.57c-5-11.8-9.59-23.2-13.69-34c-11.2-30.1-18.4-56.3-20.3-71.5C131.6 120.3 194.8 89.19 256 44.15"]],"wagon":["#d8955a",["M365.906 60.844C347.218 62.03 327.732 73.3 307.72 87.5c-20.814 14.77-41.852 32.27-64.626 41.875a8 8 0 0 1-9.125-2.125c-15.01-17.31-38.15-30.55-73.22-27.28c-19.124 1.78-32.252 10.625-43.688 23.655c-5.264 6-9.998 12.975-14.53 20.375h322.624c-15.21-29.846-29.05-64.182-59.25-83.156zM40 160v44h416v-44zm18.375 60l49.344 186.563H118a63.4 63.4 0 0 1 12.563-17.938c11.916-11.916 28.63-18.906 45.843-18.906s33.897 6.99 45.813 18.905a63.5 63.5 0 0 1 12.56 17.938h42.97c3.104-6.47 7.282-12.44 12.406-17.563c11.927-11.926 28.384-18.75 45.25-18.75c16.867 0 33.324 6.824 45.25 18.75c5.124 5.124 9.303 11.092 12.406 17.563h6.032L438.156 220zM426.22 355l-6.064 29H456v-29zm-249.814 31.563c-11.69 0-23.728 4.915-32.25 13.437s-13.75 21.002-13.75 33.344c0 12.34 5.228 24.82 13.75 33.344c8.522 8.522 20.56 13.437 32.25 13.437s23.697-4.915 32.22-13.438c8.52-8.522 13.78-21.002 13.78-33.343s-5.26-24.822-13.78-33.344c-8.523-8.522-20.53-13.438-32.22-13.438zm159 1.28c-12.037 0-24.3 5.083-32.812 13.594C294.082 409.95 289 422.212 289 434.25s5.082 24.3 13.594 32.813c8.512 8.51 20.775 13.593 32.812 13.593c12.038 0 24.3-5.082 32.813-13.594c8.51-8.51 13.592-20.774 13.592-32.812s-5.08-24.3-13.593-32.813c-8.513-8.51-20.776-13.593-32.814-13.593z"]],"wrench":["#d3dbe3",["M417.972 37.51c-1.67-.02-3.093.17-4.218.544l-20.127 6.71l63.95 63.948l-22.628 22.627l21.212 21.212l27.576-27.578c6.01-6.01 7.04-13.12 4.383-23.152c-2.655-10.033-9.698-21.883-18.933-32.438c-9.235-10.554-20.62-19.874-31.123-25.603c-7.878-4.297-15.083-6.214-20.092-6.27m-63.634 61.3l-45.952 45.95c5.99 1.255 12.28 2.304 18.506 2.534c12.166.45 23.204-1.815 32.397-11.008l6.362-6.363l17.64 17.64l.073.073l4.914 4.914l9.9-9.9l-43.842-43.84zm67.884 45.254l-21.214 21.215l21.212 21.213l21.213-21.214l-21.21-21.214zm-56.57 14.156c-1.773 0-3.545.703-4.95 2.107c-2.808 2.808-2.808 7.09 0 9.9c2.81 2.81 7.09 2.81 9.9 0c2.808-2.81 2.808-7.092 0-9.9c-1.405-1.405-3.177-2.108-4.95-2.108zm-72.32 1.596l-28.09 28.09l93.516 93.513c1.927-.694 5.33-2.472 9.257-5.14c4.036-2.746 8.643-6.35 13.44-10.464c-7.204 2.642-15.128 1.97-21.463-4.366l-33.942-33.94c-16.086-16.088 4.237-42.443 23.043-41.142c1.67.116 3.328.455 4.948 1.034a24.6 24.6 0 0 1-6.066-4.446c-5.053-5.053-7.464-11.816-7.246-18.507c-4.92.785-9.81 1.008-14.502.834c-12.924-.478-24.25-3.404-32.894-5.466zm94.226 17.47a24.6 24.6 0 0 1-4.228 5.668c-7.18 7.18-17.813 9.033-26.78 5.573c1.688.903 3.32 2.09 4.856 3.624l33.94 33.94c6.817 6.816 7.093 15.475 3.722 23.093c8.43-8.698 16.1-17.75 21.014-24.975c2.67-3.925 4.45-7.328 5.144-9.256l-37.668-37.668zM254.3 202.42l-26.195 43.66l4.04 19.296l17.374 3.31l35.523-35.523zm93.024 1.96c-3.75.04-11.022 7.926-8.547 10.4l33.94 33.942c2.83 2.828 12.73-7.07 9.902-9.898l-33.943-33.942c-.353-.353-.817-.508-1.353-.502zm-38.24 52.824l-4.95 4.95c-7.424 7.424-10.522 14.256-11.244 19.304c-.72 5.05.637 8.274 2.758 10.395c2.12 2.12 5.346 3.48 10.395 2.758c5.048-.72 11.88-3.82 19.304-11.244l4.95-4.95zm-95.91 5.4L47.7 428.076a32.62 32.62 0 0 1 21.212 21.216l165.215-165.215l-17.143-3.265l-3.81-18.21zM37.554 444.377c-3.82 0-7.638 1.485-10.605 4.45c-5.934 5.935-5.934 15.28 0 21.214c5.932 5.934 15.28 5.934 21.212 0c5.933-5.933 5.933-15.28 0-21.213c-2.967-2.967-6.788-4.452-10.608-4.452z"]],"lock":["#c9a77d",["M254.28 17.313c-81.048 0-146.624 65.484-146.624 146.406V236h49.594v-69.094c0-53.658 43.47-97.187 97.03-97.187c53.563 0 97.032 44.744 97.032 97.186V236h49.594v-72.28c0-78.856-65.717-146.407-146.625-146.407zM85.157 254.688c-14.61 22.827-22.844 49.148-22.844 76.78c0 88.358 84.97 161.5 191.97 161.5c106.998 0 191.968-73.142 191.968-161.5c0-27.635-8.26-53.95-22.875-76.78H85.155zM254 278.625c22.34 0 40.875 17.94 40.875 40.28c0 16.756-10.6 31.23-25.125 37.376l32.72 98.126h-96.376l32.125-98.125c-14.526-6.145-24.532-20.62-24.532-37.374c0-22.338 17.972-40.28 40.312-40.28z"]],"toolbox":["#e0503a",["M94.09 57L33 209.7V327h174V217h-87c-23.75 0-41-23-41-49s17.25-49 41-49h50.7l-24.8-62zm272.01 0L305 209.7V489h174V209.7L417.9 57zm25.9 62c23.8 0 41 23 41 49s-17.2 49-41 49s-41-23-41-49s17.2-49 41-49m-272 18c-11.6 0-23 12.8-23 31s11.4 31 23 31h169.9l24.8-62zm272 0c-11.6 0-23 12.8-23 31s11.4 31 23 31s23-12.8 23-31s-11.4-31-23-31M33 345v144h254V345z"]],"up":["#ffffff",["m256 29.816l-231 154v106.368l231-154l231 154V183.816zm0 128.043L105 259.783v90.283l151-101.925l151 101.925v-90.283zm0 112l-87 58.725v67.6l87-58l87 58v-67.6zm0 89.957l-87 58v64.368l87-58l87 58v-64.368z"]],"sell":["#ffffff",["M258 21.89c-.5 0-1.2 0-1.8.12c-4.6.85-10.1 5.1-13.7 14.81c-3.8 9.7-4.6 23.53-1.3 38.34c3.4 14.63 10.4 27.24 18.2 34.94c7.6 7.7 14.5 9.8 19.1 9c4.8-.7 10.1-5.1 13.7-14.7c3.8-9.64 4.8-23.66 1.4-38.35c-3.5-14.8-10.4-27.29-18.2-34.94c-6.6-6.8-12.7-9.22-17.4-9.22M373.4 151.4c-11 .3-24.9 3.2-38.4 8.9c-15.6 6.8-27.6 15.9-34.2 24.5c-6.6 8.3-7.2 14.6-5.1 18.3c2.2 3.7 8.3 7.2 20 7.7c11.7.7 27.5-2.2 43-8.8c15.5-6.7 27.7-15.9 34.3-24.3c6.6-8.3 7.1-14.8 5-18.5c-2.1-3.8-8.3-7.1-20-7.5c-1.6-.3-3-.3-4.6-.3m-136.3 92.9c-6.6.1-12.6.9-18 2.3c-11.8 3-18.6 8.4-20.8 14.9c-2.5 6.5 0 14.3 7.8 22.7c8.2 8.2 21.7 16.1 38.5 20.5c16.7 4.4 32.8 4.3 44.8 1.1c12.1-3.1 18.9-8.6 21.1-15c2.3-6.5 0-14.2-8.1-22.7c-7.9-8.2-21.4-16.1-38.2-20.4c-9.5-2.5-18.8-3.5-27.1-3.4m160.7 58.1L336 331.7c4.2.2 14.7.5 14.7.5l6.6 8.7l54.7-28.5zm-54.5.1l-57.4 27.2c5.5.3 18.5.5 23.7.8l49.8-23.6zm92.6 10.8l-70.5 37.4l14.5 18.7l74.5-44.6zm-278.8 9.1a40.3 40.3 0 0 0-9 1c-71.5 16.5-113.7 17.9-126.2 17.9H18v107.5s11.6-1.7 30.9-1.8c37.3 0 103 6.4 167 43.8c3.4 2.1 10.7 2.9 19.8 2.9c24.3 0 61.2-5.8 69.7-9C391 452.6 494 364.5 494 364.5l-32.5-28.4s-79.8 50.9-89.9 55.8c-91.1 44.7-164.9 16.8-164.9 16.8s119.9 3 158.4-27.3l-22.6-34s-82.8-2.3-112.3-6.2c-15.4-2-48.7-18.8-73.1-18.8"]],"aim":["#ffffff",["M247 32v23.21C143.25 59.8 59.798 143.25 55.21 247H32v18h23.21C59.8 368.75 143.25 452.202 247 456.79V480h18v-23.21C368.75 452.2 452.202 368.75 456.79 265H480v-18h-23.21C452.2 143.25 368.75 59.798 265 55.21V32zm0 41.223V128h18V73.223C359 77.76 434.24 153 438.777 247H384v18h54.777C434.24 359 359 434.24 265 438.777V384h-18v54.777C153 434.24 77.76 359 73.223 265H128v-18H73.223C77.76 153 153 77.76 247 73.223M247 224v23h-23v18h23v23h18v-23h23v-18h-23v-23z"]],"hp":["#ff6a5a",["M372.48 31.215c-77.65 0-116.48 65.73-116.48 65.73s-38.83-65.72-116.48-65.72c-37.14 0-107.77 33.72-107.77 125.13c0 161.24 224.25 324.43 224.25 324.43s224.25-163.19 224.25-324.43c0-91.42-70.63-125.13-107.77-125.14m-145.492 115.02h60.698v79.415h79.238v60.7h-79.238v79.884h-60.698V286.35h-80.064v-60.7h80.064z"]],"dmg":["#e8c070",["m162.322 17.943l-28.316 105.682l18.053 4.838l4.194-15.654l169.764 45.487l11.28-42.088l-169.872-45.105l4.838-18.052l169.87 45.103l4.038-15.066L176.404 37.6l3.97-14.82zM361.336 98.7l-14.453 53.943c53.99 13.97 102.986 20.59 150.95 10.964c-37.1-32.648-82.453-50.034-136.497-64.906zM128.676 145l-41.82 101.104l17.27 7.142l6.216-15.023L272.75 305.4l16.36-39.556l-162.43-67.12l7.142-17.27l162.432 67.118l6.254-15.12l-162.406-67.18l5.843-14.13zm186.818 105.95l-21.344 51.605c51.717 20.872 99.435 33.81 148.24 30.502c-32.538-37.196-75.244-60.332-126.896-82.106zM77.107 266.067l-54.705 94.752l16.186 9.346l8.133-14.086l152.23 87.893l20.472-35.452l-152.435-87.55l9.344-16.183l152.434 87.545l9.117-15.79L85.65 288.647l7.643-13.238l-16.186-9.344zM248.46 395.594l-27.92 48.363c48.526 27.46 94.13 46.532 142.942 49.647c-27.38-41.132-66.678-69.662-115.02-98.01z"]],"rate":["#c9d1db",["M179.625 22.313L163.22 58.937a88 88 0 0 0-9.72-.624c-10.577-.066-20.857 1.808-30.47 5.28L99.78 31.032L55.75 63.188l24.063 33.657a87.95 87.95 0 0 0-14.5 35.75l-42.72 4.687l5.345 54.25l45.468-5A89.9 89.9 0 0 0 94 213.502l-19.406 43.375l49.375 22.094l19.5-43.564c11.656 1.242 23.08.128 33.75-3l28.124 38.53l31.72-23.186l11.655 20.156A209 209 0 0 0 209.624 307l-49.22-28.344l-25.718 46.72l48.125 27.937a206.7 206.7 0 0 0-14.343 53.812H112.5v53.72h56.22a204.4 204.4 0 0 0 8.03 35.06h169.312c-23.915-10.758-40.562-34.788-40.562-62.717c0-37.964 30.754-68.75 68.72-68.75c37.963 0 68.75 30.786 68.75 68.75c0 27.93-16.67 51.96-40.595 62.718h91.5V200.375l-11.688-6.406L454.594 242A204.3 204.3 0 0 0 401 227.28v-55.53h-53.72v55.47c-18.303 2.377-35.83 7.183-52.31 14.03l-27.126-47.28l-36 20.25l-9.25-12.97a88.7 88.7 0 0 0 15.5-31.72l44.437-4.843l-5.342-54.25l-42.25 4.157A89 89 0 0 0 212.376 81.5L229 44.406zm-27.344 84.25c23.3-.24 42.94 17.827 44.376 41.343c1.48 24.275-17.004 45.144-41.28 46.625c-24.278 1.483-45.145-16.974-46.626-41.25c-1.48-24.274 16.973-45.142 41.25-46.624c.76-.046 1.53-.086 2.28-.094"]],"gold":["#e0aa6e",["M146.857 20.842c-12.535-.036-24.268 2.86-37.285 9.424h.004C61.356 54.6 19.966 120.734 17.982 175.91l41.848 14.236c4.33-61.89 47.057-128.37 101.527-155.86h.002a134 134 0 0 1 13.185-5.8l-22.26-7.45a84 84 0 0 0-5.428-.194zm59.34 20.19c-10.478-.09-22.832 3.093-36.424 9.943l.004-.004c-48.23 24.34-89.625 90.513-91.548 145.436l156.485 53.24c3.865-62.22 46.797-129.372 101.613-157.035h.002l.002-.003a134 134 0 0 1 12.832-5.666l-134.54-45.036a44 44 0 0 0-8.427-.873zm174.97 58.323c-10.476-.09-22.83 3.092-36.42 9.94l-.005.002c-48.577 24.518-90.225 91.473-91.586 146.623l46.205 15.72c3.914-62.188 46.825-129.274 101.607-156.92a129 129 0 0 1 13.53-5.91l-26.544-8.884a45 45 0 0 0-6.785-.57zm63.554 22.014c-10.267.093-22.094 3.353-35.333 10.034c-47.158 23.8-87.777 87.587-91.362 141.75l174.55-73.726c-.404-39.01-10.754-61.304-24.415-71.082a36 36 0 0 0-7.55-4.137l-.01.034l-4.735-1.584c-3.48-.887-7.195-1.327-11.144-1.29zM17.9 195.622l-.035 187.484L59.46 397.58V209.764l-41.56-14.14zm60.25 20.498v187.962l156.282 54.37V269.288l-29.053-9.886v119.43L104.325 344.75V225.025zm414.22 3.683L318.433 293.27v189.236l173.935-73.504v-189.2zm-369.354 11.582v99.947l63.675 21.477v-99.763l-63.674-21.662zm31.306 28.797c9.705 0 17.573 7.867 17.573 17.572c0 6.34-3.37 11.88-8.407 14.97v28.53h-18.69v-28.746c-4.838-3.13-8.048-8.562-8.048-14.754c0-9.705 7.867-17.572 17.572-17.572m98.797 15.464v189.307l46.626 16.22V291.51l-46.627-15.864z"]],"loot":["#ffd04a",["M216.713 21.62c-1.964 23.35-1.963 23.349-21.82 35.787c23.349 1.964 23.348 1.965 35.787 21.822c1.963-23.349 1.965-23.35 21.822-35.789c-23.35-1.963-23.35-1.963-35.79-21.82zm92.473 42.988l-127.713 56.493l-42.409 55.45l82.366 22.35l66.023-47.068l24.94 22.033c-11.489 9.184-14.01 8.604-32.79 4.123c14.235 17.14 14.234 17.14 9.063 38.81c17.14-14.234 17.14-14.234 38.81-9.064c-12.054-14.514-13.88-16.782-11.023-30.283l10.082 8.908l54.086-49.96zM91.46 98.093c13.446 28 13.446 28.001-.887 55.558c28-13.446 28.001-13.448 55.559.885c-13.447-28-13.448-28 .885-55.557c-28.001 13.447-28 13.446-55.557-.886m345.848 43.115c-14.974 27.214-14.973 27.213-45.729 31.563c11.842 6.515 18.527 10.197 22.664 14.81l-53.531 61.838l6.307 23.775l88.501 8.678l-20.834-82.504c6.759-8.54 13.547-9.513 34.186-12.431c-27.214-14.974-27.215-14.973-31.564-45.729M58.38 270.268c-7.876 39.058-7.875 39.056-43.846 56.19c39.057 7.876 39.056 7.877 56.19 43.848c7.875-39.057 7.876-39.058 43.847-56.192c-39.057-7.875-39.058-7.874-56.191-43.845zm236.691 8.41c-17.139 14.235-17.14 14.236-38.81 9.065c11.502 13.85 13.705 16.519 11.4 28.465l-18.283-10.969l-11.705-25.08l-27.904 16.625l-41.184-12.812l-9.447 64.697l56.97 61.818l81.582-76.261l-24.03-14.418c9.614-7.279 13.022-6.483 30.476-2.319c-14.235-17.139-14.236-17.14-9.065-38.81zm170.83 37.628c-14.973 27.214-14.974 27.214-45.73 31.564c27.214 14.974 27.215 14.975 31.564 45.73c14.974-27.214 14.973-27.214 45.729-31.564c-27.215-14.973-27.213-14.975-31.563-45.73M148.03 362.749c-14.712 18.237-14.714 18.236-38.13 17.408c18.236 14.713 18.236 14.714 17.408 38.131c14.712-18.236 14.714-18.236 38.13-17.408c-18.236-14.713-18.236-14.714-17.408-38.131m215.34 11.57l-42.81 46.793c-13.168-15.872-13.145-16.527-8.106-37.644c-17.14 14.234-17.138 14.233-38.808 9.062c14.234 17.14 14.233 17.14 9.062 38.81c16.642-13.82 17.29-14.174 37.143-9.452l-9.051 9.892l24.828 56.75l135.709 1.85l-33.4-92.45zm-274.066 2.182L31.14 416.89l16.25 68.488l86.814-17.033l-40.445-44.49z"]],"u_dyn":["#ef5a42",["M378.4 22.37c-17.2 0-34.7 6.34-47.8 19.23c-5.3 5.1-9.8 11.23-13.3 18.3c-3.6-7-8.1-13.09-13.3-18.14c-13.2-12.84-30.6-19.11-47.9-19.09c-17.3 0-34.6 6.34-47.9 19.23c-5.2 5.1-9.8 11.23-13.2 18.3c-3.6-7-8.1-13.08-13.4-18.13c-13.1-12.85-30.5-19.12-47.8-19.1c-17.3 0-34.7 6.34-47.9 19.23c-11.34 11.08-19.36 27.06-21.39 46.9c-7.82.89-14.73 2.31-20.07 4.06c-4.59 1.5-8.01 3.29-9.68 4.58c-.18.14-.14.12-.28.24c.14.12.08.09.27.25c1.67 1.29 5.09 3.07 9.68 4.57c9.18 3 22.92 5.1 38.09 5.1s28.88-2.1 38.08-5.1c4.6-1.5 8-3.28 9.7-4.57c.2-.14.1-.13.2-.24c-.1-.12 0-.09-.2-.25c-1.7-1.29-5.1-3.07-9.7-4.57c-9.2-3.01-22.92-5.1-38.08-5.1c-.2 0-.39.01-.59.01c1.98-14.44 7.85-25.07 15.67-32.72c9.7-9.49 22.9-14.38 36.2-14.39c13.3 0 26.4 4.84 36.2 14.28c8 7.75 13.8 18.56 15.7 33.32c-10.1.78-19 2.44-25.6 4.59c-4.6 1.5-8 3.29-9.7 4.58c-.2.14-.1.12-.2.24c.1.12 0 .09.2.25c1.7 1.29 5.1 3.07 9.7 4.57c9.2 3 22.9 5.1 38.1 5.1s28.9-2.1 38.1-5.1c4.6-1.5 8-3.28 9.7-4.57c.2-.15.1-.13.2-.25c-.1-.12 0-.09-.2-.24c-1.7-1.29-5.1-3.08-9.7-4.58c-8-2.6-19.3-4.51-32.1-4.98c1.9-14.64 7.9-25.38 15.7-33.12c9.7-9.49 23-14.38 36.2-14.39c13.3 0 26.5 4.84 36.2 14.28c7.9 7.74 13.9 18.51 15.8 33.22c-12.9.45-24.4 2.37-32.4 4.99c-4.6 1.5-8 3.29-9.7 4.58c-.2.14-.1.12-.2.24c.1.12 0 .09.2.25c1.7 1.29 5.1 3.07 9.7 4.57c9.2 3 22.9 5.1 38.1 5.1s28.9-2.1 38.1-5.1c4.6-1.5 8-3.28 9.7-4.57c.2-.15.1-.13.2-.25c-.1-.12 0-.09-.2-.24c-1.7-1.29-5.1-3.08-9.7-4.58c-6.5-2.13-15.4-3.79-25.4-4.58c1.8-14.99 7.7-25.97 15.7-33.82c9.8-9.49 22.9-14.38 36.2-14.39c13.3 0 26.5 4.84 36.3 14.28c7.8 7.77 13.8 18.62 15.7 33.44c-.4-.01-.7-.02-1-.02c-15.2 0-28.9 2.09-38.1 5.09c-4.6 1.5-8 3.29-9.7 4.58c-.2.14-.1.12-.2.24c.1.12 0 .09.2.25c1.7 1.29 5.1 3.07 9.7 4.57c9.2 3 22.9 5.1 38.1 5.1s28.9-2.1 38.1-5.1c4.6-1.5 8-3.28 9.7-4.57c.2-.15.1-.13.2-.25c-.1-.12 0-.09-.2-.24c-1.7-1.29-5.1-3.08-9.7-4.58c-5.3-1.72-12.1-3.12-19.7-4.02c-1.9-20.21-9.9-36.46-21.5-47.67c-13.2-12.85-30.6-19.12-47.9-19.1m99.8 75.61h8.4zM33.71 118v154.6h97.59V118c-1.6.7-3.3 1.3-5.1 1.9c-11.8 3.9-26.92 6-43.68 6c-16.77 0-31.94-2.1-43.69-6c-1.79-.6-3.49-1.2-5.12-1.9m115.69 0v154.6h90.7q3.3-3.6 6.9-6.9V118c-1.6.7-3.3 1.3-5.1 1.9c-11.8 3.9-26.9 6-43.7 6s-31.9-2.1-43.7-6c-1.8-.6-3.5-1.2-5.1-1.9m115.6 0v134.8c13.9-7.8 30-12.2 47-12.2c18.5 0 35.9 5.2 50.6 14.3V118c-1.6.7-3.3 1.3-5.1 1.9c-11.8 3.9-26.9 6-43.7 6s-31.9-2.1-43.7-6c-1.8-.6-3.5-1.2-5.1-1.9m115.6 0v151.1c1.1 1.1 2.3 2.3 3.3 3.5h94.3V118c-1.6.7-3.3 1.3-5.1 1.9c-11.8 3.9-26.9 6-43.7 6s-31.9-2.1-43.7-6c-1.8-.6-3.5-1.2-5.1-1.9M312 258.6c-43.7 0-79 35.3-79 79s35.3 79 79 79s79-35.3 79-79s-35.3-79-79-79m-33.3 22.5l48.1 53.5l-25.7 47.3l-15.8-8.6l19.7-36.1l-39.7-44.1zM21 290.6v30h195.5c1.9-10.7 5.6-20.8 10.7-30zm375.8 0c5.1 9.2 8.8 19.3 10.7 30H491v-30zM21 338.6v30h199.1c-3.2-9.4-5-19.5-5.1-30zm388 0c-.1 10.5-1.9 20.6-5.1 30H491v-30zm-375.29 48v87c0 .9.15 1.6 1.99 3.3s5.37 3.7 10.05 5.3c9.36 3.3 23.1 5.2 36.76 5.2s27.39-1.9 36.79-5.2c4.6-1.6 8.2-3.6 10-5.3s2-2.4 2-3.3v-87zm115.69 0v87c0 .9.2 1.6 2 3.3s5.4 3.7 10 5.3c9.4 3.3 23.1 5.2 36.8 5.2s27.4-1.9 36.8-5.2c4.6-1.6 8.2-3.6 10-5.3s2-2.4 2-3.3v-64.1c-7.3-6.6-13.7-14.3-18.7-22.9zm246.3 0c-4.2 7.1-9.3 13.7-15.1 19.5v67.5c0 .9.2 1.6 2 3.3s5.4 3.7 10 5.3c9.4 3.3 23.1 5.2 36.8 5.2s27.4-1.9 36.8-5.2c4.6-1.6 8.2-3.6 10-5.3s2-2.4 2-3.3v-87zm-33.1 33.7c-14.7 9.1-32.1 14.3-50.6 14.3c-17 0-33.1-4.4-47-12.2v51.2c0 .9.2 1.6 2 3.3s5.4 3.7 10 5.3c9.4 3.3 23.1 5.2 36.8 5.2s27.4-1.9 36.8-5.2c4.6-1.6 8.2-3.6 10-5.3s2-2.4 2-3.3z"]],"tool":["#e0503a",["M94.09 57L33 209.7V327h174V217h-87c-23.75 0-41-23-41-49s17.25-49 41-49h50.7l-24.8-62zm272.01 0L305 209.7V489h174V209.7L417.9 57zm25.9 62c23.8 0 41 23 41 49s-17.2 49-41 49s-41-23-41-49s17.2-49 41-49m-272 18c-11.6 0-23 12.8-23 31s11.4 31 23 31h169.9l24.8-62zm272 0c-11.6 0-23 12.8-23 31s11.4 31 23 31s23-12.8 23-31s-11.4-31-23-31M33 345v144h254V345z"]],"u_rep":["#c9d1db",["M170.375 18.594c-1.155 0-2.32.014-3.47.03c-25.176.37-49.134 5.08-68.78 13.94c84.13 7.937 156.965 61.77 119.28 122.53c-2.017 3.254-4.033 6.445-6.03 9.625l.47.186c-.933 2.4-.566 5.203 2.343 9.53c2.908 4.33 8.322 9.22 14.75 12.97c6.427 3.752 13.838 6.392 20.28 7.22c5.992.768 10.808-.054 14-1.94c1.7-2.696 3.416-5.415 5.157-8.155c21.695-8.632 57.903 11.51 65.22 29.22c1.34-14.225 6.522-29.91 15.342-45.188c6.697-11.598 14.627-21.517 23.157-29.25c-20.304 7.277-30.037-6.764-38.563-34.187c-8.197-26.38-36.394-47.365-58.155-59.844c-31.287-17.92-69.206-26.65-105-26.686zm239.03 121.937c-4.01-.034-9.278 1.558-15.592 5.564c-9.622 6.103-20.325 17.327-28.688 31.812c-8.363 14.486-12.713 29.366-13.188 40.75c-.474 11.385 2.692 17.85 6.688 20.156c3.996 2.307 11.222 1.823 20.844-4.28c9.62-6.104 20.323-17.297 28.686-31.782s12.713-29.365 13.188-40.75c.474-11.385-2.693-17.88-6.688-20.188c-.998-.576-2.206-.973-3.594-1.156c-.52-.068-1.083-.12-1.656-.125zm-210.81 44.282C80.93 367.197 4.35 418.813 21.937 462.875c8.065 20.204 31.467 36.36 55.218 28.78c49.34-15.74 59.974-94.006 173.094-278.124a55 55 0 0 1-3.406-.343c-9.516-1.22-18.924-4.76-27.313-9.656c-8.387-4.895-15.804-11.11-20.874-18.655c-.016-.024-.046-.04-.062-.063zM492 256.97l-110.438 22.436l51.313 15.53l31.47 148.94l18.31-3.845l-31.467-148.81zm-200.125 15.874l-80 79.375l51.438-15.19l68.093 67.564L308.28 489.5l18.064 4.906l20.312-74.656l24.72 24.5L384.53 431l-32.217-31.97l14-51.5l52.125-12.56l-108.97-28.75l38.75 36.56l-11.187 41.095l-60.467-60l15.312-51.03z"]],"disc":["#ffd04a",["M303.297 42.269q-2.31.037-4.476.158c-11.55.649-19.422 3.475-22.47 6.438L18.923 299.087L184.807 469.75l257.43-250.222c3.047-2.963 6.096-10.75 7.072-22.278s.207-26.288-1.645-42.248c-1.605-13.84-3.991-28.476-6.597-42.96c-12.99 9.51-28.1 16.583-48.25 20.222a40 40 0 0 1-11.38 36.191a40 40 0 0 1-56.562-.802a40 40 0 0 1 .803-56.563a40 40 0 0 1 29.031-11.3a40 40 0 0 1 27.532 12.103a40 40 0 0 1 2.998 3.5c24.115-3.229 38.245-11.132 52.109-23.326c-1.891-9.87-3.776-19.475-5.47-28.424c-27.556-6.032-61.042-14.049-90.872-18.371c-11.925-1.728-23.195-2.83-32.957-2.998q-2.441-.042-4.752-.004zm159.469 34.836c-3.39.175-6.773 1.444-9.342 3.283a2734 2734 0 0 1 3.7 19.365l5.326-3.707c.268.372.45.517.765 1.106c2.648 4.937 5.797 16.02 7.912 30.437c4.231 28.833 5.344 71.6 1.848 116.16s-11.623 91.069-25.262 127.625c-13.639 36.557-32.614 61.986-55.453 68.49c-8.264 2.354-12.21.983-16.803-3.57c-4.593-4.552-9.035-13.679-12.054-26.199c-5.115-21.207-6.457-51.417-5.526-83.469l-18.336 17.824c-.067 25.974 1.633 50.248 6.364 69.864c3.443 14.277 8.383 26.341 16.882 34.765s21.359 11.814 34.405 8.098c31.734-9.038 52.827-40.494 67.384-79.512s22.756-86.771 26.344-132.508c3.589-45.736 2.547-89.302-1.984-120.181c-2.266-15.44-5.15-27.556-9.858-36.332c-2.353-4.388-5.217-8.459-10.513-10.627c-1.324-.542-2.736-.832-4.174-.91q-.81-.044-1.625-.002M293.1 187.796l12.549 12.906l-29.38 28.563c6.195 6.952 11.437 14.253 15.71 21.908c5.1 9.1 8.755 18.47 10.96 28.12l-16.91 16.212q-1.421-16.44-7.652-30.496t-17.27-25.57q-21.758-22.696-44.751-22.59q-22.914.189-46.744 23.035q-23.752 22.772-24.907 45.656q-1.074 22.969 20.684 45.664q8.498 8.864 16.584 14.463q8.164 5.526 16.553 8.135l31.539-30.236l-26.205-27.336l13.054-12.516l42.09 43.9l-50.416 48.335q-15.82-3.435-30.398-11.872c-8.672-5.09-16.86-11.463-24.569-19.097l-25.826 24.635l-12.424-13.026l26.303-25.088c-12.28-16.036-18.338-32.69-18.164-49.963q.48-31.775 29.188-59.298q27.885-26.735 58.498-26.692q.987.002 1.976.031c17.69.524 34.44 7.564 50.254 21.069z"]],"w1":["#ffd04a",["M18 18v31.758C38.244 53.855 59.076 55.953 80 56a318 318 0 0 0 50.658-4.27C143.375 100.622 200.964 135.96 268 136c15.1-.044 30.093-1.903 44.395-5.504c3.702 25.632 27.322 44.78 55.275 44.813q.713-.016 1.424-.048c4.215 14.473 20.33 24.72 38.906 24.738c22.09 0 40-14.327 40-32c-.022-13.555-10.718-25.63-26.697-30.137a48 48 0 0 0 2.203-14.21c-.02-19.245-11.602-36.886-30.057-45.772C402.962 63.617 407.94 47.92 408 32c-.033-7.4-1.128-6.774-3.268-14zm-2 205v18h23v48H25v94h142v-94h-14v-48h23v-18zm360 0v18h17v46h46v-46h17v-18zM57 241h14v48H57zm32 0h46v48H89zm231 20c-7.25 0-14.577 1.013-19.154 2.54c-2.077.69-3.287 1.444-3.846 1.855V287h46v-21.605c-.56-.41-1.77-1.164-3.846-1.856C334.577 262.012 327.25 261 320 261m-135 44v30h247v18H185v30h279c36 0 36-78 0-78zM25 401v37.22L75.67 401zm416 0v78h53.906c-4.965-9.187-9.113-19.953-12.734-31.557c-4.94-15.833-8.498-32.39-10.227-46.443zm-289 1.49c-10.72 0-20.57 3.55-28.455 9.533L164.325 463h32.714a47.4 47.4 0 0 0 1.96-13.51c0-26.064-20.936-47-47-47zm112 0c-8.46 0-16.374 2.217-23.213 6.088L284.327 463h24.712a47.4 47.4 0 0 0 1.96-13.51c0-26.064-20.936-47-47-47zm112 0c-8.46 0-16.374 2.217-23.213 6.088L396.327 463c1.68 2.254 1.69 1.93 1.673 4.2V481h-56.945c8.586 9.524 21.034 15.49 34.945 15.49c26.064 0 47-20.936 47-47s-20.936-47-47-47m-278.994 5.174L43.456 447H87.06c.512-13.423 5.137-25.816 12.633-35.975zm130.105 12.633C220.78 428.302 217 438.43 217 449.49c0 4.703.69 9.234 1.96 13.51h42.313zm112 0C332.78 428.302 329 438.43 329 449.49c0 4.703.69 9.234 1.96 13.51h42.313zm-227.684 5.392c-4.08 6.97-6.426 15.096-6.426 23.8c0 26.064 20.936 47 47 47c13.91 0 26.36-5.966 34.945-15.49h-31.27zM25.023 465c.522 16.756 14.085 30 30.977 30s30.455-13.244 30.977-30zm204.032 16c8.586 9.524 21.034 15.49 34.945 15.49c13.91 0 26.36-5.966 34.945-15.49z"]],"w2":["#ff9a4a",["m481.5 21.96l-45.6 12.33c2.6 5.3 4.3 11.14 4.9 17.3l45.3-12.25zm-279.3.67L200 40.51l143 17.04V56c0-5.7 1-11.17 2.8-16.26zM392 25c-17.2 0-31 13.77-31 31s13.8 31 31 31s31-13.77 31-31s-13.8-31-31-31m-43.8 52.81l-74.5 54.89l10.6 14.4L359 92.12c-4.5-4.05-8.1-8.9-10.8-14.31m73.9 16.81c-4.8 3.7-10.2 6.58-16.1 8.28l38.9 67.2l15.6-9zm-294.2.58c-.3.01-.5.02-.7.04c-3.3.32-7.7 3.47-11.8 8.76c-2.5 20.1-2.5 42.6.3 62.6l1.7 11.8l-11.9-1.7c-5.1-.7-7.11-.8-12.91-.4l-8.75.6l-.8-8.8c-.8-8.6-3.77-20.7-7.11-29.3c-3.41-2.9-5.73-3.4-7.78-3.2c-1.85.3-4.44 1.5-7.51 4.5c1.81 18.8 3.36 36.9 8.7 54.9c9.63 4.2 23.42 6.4 36.96 5.7l10-.5l-.6 10c-4.3 73.9-6.1 142.6-1 215.8c8.1 3.7 15.8 5.5 21.9 5.5c5.8 0 9.6-1.5 12-3.5c4.5-42.7.6-83.1-1.8-124.8l-.5-9.4l9.4-.1c10.7-.1 19.7-2.3 25.9-5.4c6-2.8 8.8-6.4 9.3-7.8c5.6-38.6 9.4-72.6 7.2-109.3c-.1-2.2-.7-2.9-1.8-3.8c-1-.9-3-1.7-5.2-1.8c-2.2-.2-4.6.3-6.1 1.1s-2 1.5-2.3 2.4c-9.4 31.1-17.3 62-18.6 94.7v.1l-18-.9v-.1c2.7-51 .6-104.7-2.6-156.2c-7.2-9.39-12.2-11.54-15.6-11.5m239.6 3.2l-53.9 142.9l16.8 6.4l54-143.3c-6-.9-11.8-3-16.9-6m66.4 111.7v47.8l-7.6-1.8l-4-28.2l-17.8 2.6l5.8 40.4l23.6 5.5V297h-233c-3.1 3-7.1 5.5-11.4 7.6c-6.8 3.2-15 5.6-24.2 6.6c2.5 39.2 5.8 78.9.9 121.7l-.2 2.4l-1.5 2c-6.4 8.5-17 12.2-27.9 12.2c-11 0-22.9-3.3-34.8-9.7l-4.41-2.3l-.36-4.9C93.6 386.2 93 341.8 94.04 297H25v190h462V297h-35.1v-38.5l23-5.3l4.8-24.8l-17.6-3.4l-2.6 13.2l-7.6 1.7v-29.8z"]],"w3":["#b4ecff",["M208.406 21.47c-54.52 0-98.764 43.37-99.375 97.75l-.124 10.5l-10.375-1.314c-2.84-.36-5.616-.53-8.624-.53c-38.627 0-70.062 30.928-70.062 69.53s31.522 70.156 70.062 70.156c18.738 0 35.314-7.333 47.906-19.406l6.907-6.625l6.468 7.064c9.322 10.188 22.718 16.53 37.687 16.53c18.546 0 34.354-9.584 43.344-24.28l8.03-13.125l7.938 13.186c14.78 24.543 40.75 40.72 71.406 40.72c26.433 0 49.963-12.282 65.406-31.376l8.25-10.22l6.938 11.157c9.035 14.48 25.154 24.313 43.406 24.313c28.253 0 51.125-22.884 51.125-51.188c0-26-19.45-47.35-44.44-50.656l-10.686-1.406l2.937-10.406c1.892-6.66 3.314-12.756 3.314-18.844c0-38.602-31.523-70.156-70.063-70.156c-22.396 0-42.064 10.95-54.905 27.562l-11.813 15.25l-4.656-18.72c-10.74-43.247-49.448-75.467-96-75.467zM381.28 297.343l-18.03 4.844l7.03 26.218l-26.217-7.03l-4.844 18.062l26.217 7.03l-19.187 19.188l13.188 13.188l19.187-19.188l7.03 26.22l18.064-4.845l-7.033-26.217l26.22 7.03l4.843-18.03l-26.22-7.032l19.19-19.186l-13.22-13.22l-19.188 19.188l-7.03-26.218zm-272.06 17.062l-7.032 26.22L83 321.437l-13.22 13.218l19.19 19.188l-26.22 7l4.844 18.062l26.22-7.03l-7.033 26.218l18.064 4.844l7.03-26.22l19.19 19.188l13.217-13.22l-19.186-19.186l26.187-7.03l-4.81-18.033l-26.22 7l7.03-26.187l-18.06-4.844zm135.936 47.625l-3.844 35.69l-28.968-21.158l-11.03 15.094l28.967 21.156l-32.81 14.532l7.56 17.062l32.845-14.53l-3.844 35.718l18.564 2l3.844-35.688l29 21.156l11-15.093l-29-21.158l32.843-14.53l-7.56-17.094l-32.814 14.53l3.844-35.687l-18.594-2zm202.063 48.314l-8.19 21.125l-14.186-17.626l-14.563 11.72l14.22 17.623l-22.375 3.5l2.875 18.47l22.375-3.5l-8.156 21.124l17.405 6.72l8.156-21.094L459 486.03l14.563-11.717l-14.22-17.625l22.376-3.5l-2.876-18.47l-22.375 3.5l8.186-21.124l-17.437-6.75z"]],"w4":["#ff6a3a",["M26.125 19.97c59.805 21.772 99.325 56.84 127.72 105.31c20.807 35.52 35.428 78.442 46.624 128.282c.646 5.295 1.186 10.563 1.686 15.813c-48.006-64.42-118.568-102.565-181.594-103.75v.22c58.233 16.936 103.123 50.71 135.188 92.968c-29.434-17.817-63.758-23.935-115.03-25.063c88.53 26.684 116.565 46.203 136.936 91.906c-50.52-9.608-100.656 16.807-107.28 70c17.742-29.653 41.175-46.612 65.093-48.28c25.746-1.8 32.124 14.687 15.436 37.562l-6.687 8.125c-.162.176-.307.354-.47.53l.063-.03l-1.563 1.906l-75.938 51.5l-.968.686l-.78.875l-41.064 46.44h24.938l29.374-33.19l76.032-51.56l1.094-.75l.875-1.033l49.69-60.467l29.72 15.967l2.968 1.594l3.312-.686l34.656-7.03l1.375-.283l1.22-.655l16.375-8.906h2.25l53.75 57.124l.5.53l.53.438l113.408 88.907h30.03v-.19L365.782 392.97c-15.184-25.04-5.886-49.94 17.44-54.845c35.786-7.526 64.944-6.61 105.436 11.094c-44.382-35.54-97.07-46.683-146.375-30.345c27.234-63.822 87.474-107.53 153.314-132.22v-.718c-68.792 7.528-131.456 37.83-177.844 84.875c11.63-57.224 27.12-105.994 50.28-145.53c28.366-48.42 67.863-83.47 127.564-105.25v-.063h-45.406c-42.903 23.262-74.69 55.603-98.282 95.874c-12.098 20.65-22.08 43.34-30.53 67.97C332.187 116.106 353.705 53.018 394 19.968h-79.03c-28.243 100.098-41.47 200.18-52.314 300.28c-.684-100.097-.42-200.185 12-300.28H183.75c23.25 68.337 31.688 136.213 34.094 207.218c-12.94-81.71-35.23-150.175-70.313-207.22h-40.28c20.476 19.316 38.15 47.228 52.594 79.844c-22.34-32.882-51.07-59.753-88.094-79.843H26.125z"]],"all":["#ffd04a",["M256.156 21.625c-45.605 0-86.876 2.852-117.22 7.563c-15.17 2.355-27.554 5.11-36.874 8.53c-4.66 1.71-8.568 3.515-11.968 6.094c-3.238 2.457-6.65 6.36-6.97 11.75h-.75c0 10.08.362 20.022 1.064 29.813H57.53c-.12-7.952.003-15.922.376-23.875l-26.812-6.28C22.55 161.892 64.1 265.716 140.564 339.655l15.655-29.594a251 251 0 0 1-12.157-10.75a143.5 143.5 0 0 1 19.28-16.843c13.468 13.172 28.182 23.565 43.813 30.655c22.114 17.744 8.053 29.368-23.5 36.25c58.863 10.6 38.948 62.267-14.125 92.313c-2.14.27-4.256.523-6.28.812c-12.047 1.718-21.876 3.71-29.406 6.25c-3.765 1.27-6.958 2.6-9.906 4.656c-2.95 2.055-6.626 5.705-6.626 11.406s3.677 9.32 6.626 11.375c2.948 2.055 6.14 3.387 9.906 4.657c7.53 2.54 17.36 4.532 29.406 6.25c24.094 3.436 56.784 5.53 92.906 5.53s68.812-2.094 92.906-5.53c12.048-1.718 21.877-3.71 29.407-6.25c3.764-1.27 6.957-2.602 9.905-4.656c2.948-2.055 6.625-5.674 6.625-11.375c0-5.702-3.677-9.352-6.625-11.407s-6.14-3.387-9.906-4.656c-7.53-2.54-17.36-4.532-29.408-6.25c-2.013-.287-4.12-.544-6.25-.813c-53.076-30.045-72.99-81.71-14.125-92.312c-31.568-6.886-45.63-18.522-23.468-36.28c15.74-7.15 30.547-17.655 44.092-30.97c6.648 4.773 12.84 10.038 18.47 15.72a301 301 0 0 1-12.72 12.217l16.188 29.594c79.118-71.955 116.195-179.53 110.03-285l-27.342 7.97c.45 7.61.64 15.19.562 22.75h-25.594a417 417 0 0 0 1.063-29.814h-.75c-.323-5.39-3.763-9.293-7-11.75c-3.402-2.58-7.31-4.383-11.97-6.093c-9.32-3.422-21.704-6.177-36.875-8.532c-30.342-4.71-71.613-7.563-117.22-7.563zm0 18.688c44.822 0 85.426 2.854 114.344 7.343c14.46 2.245 26.06 4.932 33.313 7.594c1.04.382 1.775.75 2.625 1.125c-.85.375-1.58.742-2.625 1.125c-7.252 2.662-18.854 5.38-33.313 7.625c-28.918 4.49-69.522 7.344-114.344 7.344c-44.82 0-85.425-2.855-114.344-7.345c-14.46-2.245-26.06-4.963-33.312-7.625c-1.05-.386-1.77-.748-2.625-1.125c.853-.376 1.577-.74 2.625-1.125c7.252-2.662 18.853-5.35 33.313-7.594c28.918-4.49 69.522-7.343 114.343-7.343zm-197.25 71.874H86.25c8.057 57.878 28.23 108.83 56.188 146.25c-6.974 5.74-13.407 11.968-19.188 18.688c-38.648-46.456-59.042-104.647-64.344-164.938m367.188 0h27C447.51 171.82 425.336 228.34 388.03 275a158.5 158.5 0 0 0-17.842-16.97c27.81-37.38 47.873-88.175 55.906-145.842z"]],"s3":["#ffd04a",["m320.188 23.375l-69.25 103.063l3.687 54.062l24.563-36.375l15.156-22.47l1.906 27.032l2.97 42.282l29.436-43.814l-8.47-123.78zM88.155 85.655l54.688 111.626l48.03 23.532l-19.405-39.156l-12.25-24.72l24.75 12.19l39.343 19.374l-23.625-48.188l-111.53-54.657zm191.375 91.376l-25.842 38.282l-4.563 6.75l-7.313-3.593l-41.343-20.376l20.25 40.875l3.624 7.343l-6.78 4.562l-38.408 25.875l46.22 3.03l8.124.533l.563 8.156l3.218 45.717l25.25-38.03l4.533-6.844l7.375 3.625L316 313.406l-20.344-41.594l-3.594-7.343l6.813-4.533l37.938-25.25l-45.344-2.906l-8.158-.53l-.562-8.156l-3.22-46.063zm86.533 7.69l-45.032 30.25l44.564 2.874l27.625 1.78l-23.033 15.314l-35.812 23.843l52.688 3.595l102.968-69.22l-123.967-8.436zm-237.407 63.593l-103 69.218l124 8.44l44-29.564l-43.03-2.844l-27.282-1.78L146.03 276.5l36.407-24.5l-53.78-3.688zm197.03 42.375l19.127 39.093l12 24.564l-24.532-12.063l-39.217-19.342l23.562 48.125l111.5 54.625l-54.688-111.625l-47.75-23.375zm-108.217 28.28l-30.157 44.876l8.468 123.78l69.25-103.062l-3.592-52.937l-23.782 35.75L222.5 390.25l-1.938-27.375z"]],"s12":["#ffe08a",["M237.4 20.73c-6.1 42.1-26.8 64.2-63.9 64c31.6 4.5 63.8 8 63.9 64.07c-.6-46.1 24.5-63.07 64.1-64.07c-38-1.5-64.9-16.3-64.1-64m127.8 11.58c-9.1 14.25-20.8 21.29-38.9 10.28c14.9 11.79 18.6 24.76 10.2 38.97c8.9-11.18 17.5-22.73 39-10.27c-17.8-10.06-18.8-23.57-10.3-38.98M59.68 41.69c-2.7 18.8-12 28.6-28.5 28.5c14.1 2 28.4 3.6 28.5 28.52c-.3-20.5 10.9-28.12 28.5-28.52c-16.9-.7-28.9-7.3-28.5-28.5M431 66.28c-2.7 18.8-12 28.6-28.5 28.5c14.1 2 28.4 3.6 28.5 28.52c-.3-20.5 10.9-28.12 28.5-28.52c-16.9-.7-28.9-7.3-28.5-28.5M120.3 116.4c-15.8 53.7-47.76 48-79.35 43.4C76.6 170 90.3 197.1 84.28 239.2c12.66-46 42.62-52.6 79.42-43.4c-37.6-12.1-56.9-35.4-43.4-79.4m187 5c-8.8 61.6-39.3 94-93.6 93.7c46.2 6.5 93.6 11.7 93.6 93.7c-.8-67.3 35.9-92.2 93.8-93.7c-55.5-2.2-94.9-23.9-93.8-93.7m136.8 38.3c-13.1 21.6-29.5 28.8-49.7 20.1c16.3 9.7 33 19.1 20.1 49.6c10.3-25.2 27.9-28.7 49.7-20c-20.3-9.7-31.6-23.9-20.1-49.7M50.7 243.2c9.16 16.7 7.63 30.1-5.61 40c12.46-6.9 24.85-14.3 39.91 5.6c-12.57-16.2-8.2-29 5.61-40c-13.92 9.7-27.47 11.6-39.91-5.6m137.2.3c11.4 26.8-.5 41.3-21.7 50.9c22.7-8.5 40.8-4.5 50.9 21.7c-12.7-31.8 4.8-41.2 21.7-50.9c-21 8.5-37.8.9-50.9-21.7m228 12.6c-26.6 64.7-68.7 91.7-127.8 76.4c48.6 19.8 98.8 38.5 76.4 127.9c17.5-73.7 64.4-90.7 127.9-76.5c-59.9-17.5-96.9-52-76.5-127.8M99.94 295.5c15.66 57.8.86 98.1-47.32 118.5c43.46-11.8 87.38-25.2 118.68 47.4c-26.4-59.3-3.4-95.4 47.3-118.8c-50 19.2-93.1 15-118.66-47.1m169.36 61c-21.8 20.6-43 23.6-63.2 7.3c15.5 16.3 31.6 32.4 7.2 63.3c19.8-25.6 41.2-24.1 63.3-7.3c-20.2-17.4-28.6-37.5-7.3-63.3M443.2 404c-2.7 18.8-12 28.6-28.5 28.5c14.1 2 28.4 3.6 28.5 28.5c-.3-20.5 10.9-28.1 28.5-28.5c-16.9-.7-28.9-7.3-28.5-28.5m-169.7 36c-2.7 18.8-12 28.6-28.5 28.5c14.1 2 28.4 3.6 28.5 28.5c-.3-20.5 10.9-28.1 28.5-28.5c-16.9-.7-28.9-7.3-28.5-28.5"]],"nohit":["#9ad0ff",["M48.906 19.656v10.782c0 103.173 10.53 206.07 41.313 289.53c30.78 83.463 82.763 148.094 164.53 170.563l2.188.626l2.25-.5c89.686-19.12 142.322-84.028 171.187-168.344S465.78 133.657 465.78 30.438v-10.78l-10.655 1.53C323.26 39.954 191.452 40 59.595 21.188l-10.69-1.53zM67.75 41.03c63.242 8.536 126.495 12.792 189.75 12.782v184.532h174.78c-4.905 27.572-11.31 53.747-19.592 77.937c-27.348 79.884-73.757 137.33-155.157 155.564c-.008-.003-.02.003-.03 0v-233.5H86.53c-12.87-60.99-18.277-128.81-18.78-197.313z"]],"rich":["#ffd04a",["M431.1 23.53c-9.5 17.34-25.4 23.34-49.6 14.15c17.9 10.24 28.5 24.99 24.6 48.64c12.4-21.29 29.2-24.49 49.4-14.11c-18.3-11.28-33.4-24.22-24.4-48.68M206 45.39c-3.4 27.17-10.8 51.2-46.9 52.1c27.4 3.11 44.3 19.11 46.9 52.21c2.3-26.1 14.6-45.7 46.8-52.21c-34.1-4.65-48-23.18-46.8-52.1M85.7 101.2c-5.5 22-19 32.5-43.2 27.8c20.4 12.6 24.5 30.3 20.4 50.6c9-24.3 24-32.3 43.4-28c-24.4-9.4-24.2-29.2-20.6-50.4m310.4.8c3.6 21.2 3.8 41-20.5 50.4c19.3-4.3 34.3 3.7 43.3 28c-4.1-20.2 0-38 20.4-50.6c-24.2 4.7-37.7-5.8-43.2-27.8m-139.4 52c-9.6 0-18.1 2.4-23.7 5.8c-5.5 3.4-7.3 6.7-7.3 9.3s1.8 5.9 7.3 9.3c5.6 3.3 14.1 5.7 23.7 5.7c3.9 0 7.7-.4 11.1-1.1c5.5-6.1 12.5-10.2 19.7-12.6c.6-4.9-4.7-9.1-7.1-10.6c-5.6-3.4-14.1-5.8-23.7-5.8m-45.1 28.2c-6.2.9-9.1 3.1-10.2 5.4c-1.9 12.5 13 22.2 22.1 26.5c8.7 3.9 17.5 5.2 23.9 4.5s9.4-3.1 10.5-5.4c1.1-2.4.8-6.1-2.6-11.1c-12-.2-22.8-3.1-31.5-8.3c-4.9-3-9.3-6.9-12.2-11.6m98.6 2.6c-9.6 0-18.1 2.4-23.7 5.7c-5.5 3.4-7.3 6.7-7.3 9.3s1.8 5.9 7.3 9.3c5.6 3.3 14.1 5.7 23.7 5.7s18.1-2.4 23.7-5.7c5.5-3.4 7.3-6.7 7.3-9.3s-1.8-5.9-7.3-9.3c-5.6-3.3-14.1-5.7-23.7-5.7m48.8 12.3c5.1 10.4-10.3 23.8-17.6 28.4c1.4.7 3.2 1.3 5.5 1.8c6.4 1.2 15.2.6 24.2-2.7c7.7-2.8 14.1-7 18.4-11.3c.4-5.7 1.2-11 4.7-15c-10.5-6.9-24.8-5.1-35.2-1.2m-202-1.5c-9.6 0-18.1 2.4-23.7 5.7c4.6 6.3 5.7 13.2 4.5 20.8c5.2 2.1 11.9 3.5 19.2 3.5c9.6 0 18.1-2.4 23.7-5.7c5.5-3.4 7.3-6.7 7.3-9.3s-1.8-5.9-7.3-9.3c-5.6-3.3-14.1-5.7-23.7-5.7m251.1 14.2c-2.7 12.2 11.8 23 20.5 27.7c8.5 4.4 17.1 6.2 23.6 5.9c6.4-.4 9.6-2.5 10.8-4.8s1.2-6.1-2.2-11.6s-9.8-11.6-18.3-16.1c-6.5-3.1-28.9-11.1-34.4-1.1m-302.5-.9c-5.9-.1-13.1 1.2-20.3 4.2c-8.8 3.7-15.7 9.2-19.5 14.4c-3.8 5.3-4.2 9-3.2 11.4s4 4.8 10.4 5.8c6.3.9 15.1-.2 24-4c8.9-3.7 15.8-9.2 19.6-14.4c3.8-5.3 4.2-9 3.2-11.4c-4.3-4.9-8.5-6-14.2-6m168 13.1c-3.1 5.8-8.3 9.8-14.4 12.1c6.4 3.9 11.5 9.7 13.1 17.2c2.2 10.5-3 20.4-10.7 27.5c-7.7 7.2-18.2 12.4-30.5 14.9c-12.2 2.6-24 2.1-33.9-1.3s-18.6-10.4-20.8-20.8c-2.2-10.5 2.9-20.4 10.6-27.5c7.1-6.6 16.7-11.6 27.7-14.3c-4.4-2-8.4-4.4-12-7.1c-2.9 5.2-7.5 9.4-12.8 12.6c-9 5.4-20.4 8.3-32.9 8.3c-9.9 0-19.1-1.8-27-5.3c-6.1 7.9-15.2 14.5-26 19c-10.5 4.4-21 6.3-30.6 5.5c-3.8 7.5-11.4 12.4-19.6 15c-10.1 3.1-21.9 3.2-34 .2c-.3-.1-.6-.1-.8-.2V324c2.8-1.5 5.9-2.6 9-3.3c3.4-.8 7-1.2 10.7-1.3v-.2c-2.9-10.3 1.7-20.5 8.9-28.1s17.4-13.5 29.5-16.8c11.56-3 23.1-3.7 33.9-.8c10.1 2.8 19.3 9.2 22.1 19.5c2.9 10.3-1.6 20.5-8.9 28.1c-7.2 7.6-17.4 13.4-29.5 16.8c-1.8.5-3.7.9-5.6 1.3c7.46 8.4 11.8 21.7 9.3 30.2c-3.3 10.1-12.7 16.1-22.9 18.5c-10.3 2.4-22 1.6-33.9-2.2c-8.7-2.8-16.4-6.9-22.6-12.1v113.9h77.2c-4-10.7 3.9-11.4-7.2-16.1c-11.6-4.7-21-11.8-27.3-20.2s-9.5-19.1-5.5-29c4.1-9.8 13.9-15.1 24.3-16.7c10.4-1.5 22.1.1 33.6 4.9c11.6 4.7 21 11.8 27.3 20.2c2.3 3.1 4.2 6.4 5.5 9.9c8.4-.6 16.4.4 23.5 2.8c9.9 3.4 18.6 10.4 20.8 20.8c1.8 8.6-1.3 16.8-6.7 23.4h256.1c-6.3-7.3-10-16.6-7.4-26.2c2.8-10.3 11.9-16.7 22-19.6s21.9-2.7 33.9.6c1.7.5 3.3 1 4.9 1.6V342.7c-11 1.8-21.6 1.1-30.6-2c-9.9-3.4-18.6-10.4-20.8-20.8c-2.2-10.5 2.9-20.4 10.6-27.5c13.2-10.1 25.8-15.4 40.8-16.3V275c-15 .2-35.9-5.5-44.9-13.6c-9.3-.2-19.2-2.9-28.9-8c-10.7-5.6-19.1-13.1-24.6-21.7c-5.3 4-11.5 7.3-18.3 9.8c-11.8 4.3-23.5 5.5-33.8 3.5c-8.6-1.7-16.7-5.9-21.3-13.1c-3.8.6-7.9.9-12 .9c-12.5 0-23.9-2.9-32.9-8.3c-1.3-.8-2.5-1.6-3.7-2.5m207 5.9c1.9 11.1.3 19.9-8 26.7c7.8 2.2 14.2 2.9 21.4 2.4v-29.6c-4.5-.3-9.3-.2-13.4.5M18 229.7v28.9c9.44 3.2 21.18 4.7 30.4 2c3.3-1 5.5-2.2 7-3.6c-7.21-5.3-11.24-12.3-11.3-20.7c-3.7-2-8-3.7-12.8-4.9c-4.6-1.1-9.2-1.7-13.3-1.7m203.2 17.1c-9.4 2-17.2 6.1-22 10.4c-4.7 4.5-5.7 8.1-5.2 10.7c.5 2.5 3 5.4 9.1 7.5s14.9 2.7 24.3.7s17.2-6.1 22-10.4c4.7-4.5 5.8-8.1 5.3-10.6c-.6-2.6-3-5.4-9.1-7.6c-8.3-2.4-16.6-2.4-24.4-.7M81.9 291.6c-9.3 2.6-16.9 7.2-21.3 11.8c-4.4 4.8-5.3 8.4-4.6 11c.7 2.5 3.3 5.1 9.6 7c6.1 1.7 15 1.7 24.3-.9c9.2-2.5 16.9-7.1 21.3-11.8s5.3-8.4 4.6-10.9s-3.4-5.2-9.6-7c-7.91-2-16.83-1.3-24.3.8m261 .1c6.5.1 12.6 1.1 18.2 3c10 3.5 18.7 10.4 20.9 20.9c1 4.9.4 9.8-1.4 14.3c9.9 3.4 18.3 8.6 24.6 15c7.2 7.6 11.8 17.8 9 28.1s-11.9 16.8-22 19.6c-10.1 2.9-21.8 2.7-33.9-.6c-12.1-3.2-22.3-9-29.6-16.6c-4.4-4.6-7.9-10.1-9.2-16.1c-4.4-.4-8.7-1.3-12.6-2.7c-9.9-3.4-18.6-10.3-20.8-20.8s3-20.3 10.7-27.5c7.6-7.1 18.2-12.3 30.4-14.9c5.4-1.1 10.6-1.7 15.7-1.7m151.1 2.4c-2.2.2-4.4.5-6.6 1c-9.4 2-17.2 6.1-22 10.4c-4.7 4.5-5.7 8.1-5.2 10.7c.5 2.5 3 5.4 9 7.5c6.2 2.1 15 2.7 24.4.7c.1 0 .3-.1.4-.1zM330.9 311c-9.3 2-17.2 6.1-22 10.5c-4.6 4.4-5.7 8-5.2 10.6c.5 2.5 3 5.4 9.1 7.6c6.1 2.1 14.9 2.7 24.3.7s17.3-6.1 22-10.5c4.7-4.5 5.8-8.1 5.3-10.6c-.6-2.5-3-5.4-9.1-7.6c-8.3-2.4-16.6-2.4-24.4-.7m-133.4 5.7c12.2 2.6 22.7 7.9 30.4 15.1c7.6 7.2 12.8 17.1 10.5 27.5c-2.3 10.5-11 17.4-21 20.8c-9.9 3.3-21.7 3.8-33.9 1.1c-12.2-2.6-22.7-7.9-30.4-15c-7.6-7.2-12.8-17.1-10.5-27.6s11-17.4 21-20.7c11.5-3.6 23-3.4 33.9-1.2m-28.2 18.2c-6.1 2.1-8.6 5-9.1 7.5c-.6 2.6.5 6.2 5.2 10.6c4.7 4.5 12.5 8.6 21.9 10.6c9.4 2.1 18.2 1.5 24.4-.5c6.1-2.2 8.5-5 9.1-7.6c.5-2.5-.5-6.1-5.2-10.6c-4.8-4.4-12.6-8.6-21.9-10.6c-8-1.5-16.7-1.8-24.4.6M32 338.2c-6.2 1.5-9 4.1-9.8 6.6s-.1 6.1 4.1 11.1c4.3 4.8 11.7 9.7 20.8 12.7c9.2 2.9 18 3.3 24.3 1.8s9-4.1 9.8-6.6c.8-2.4.1-6.1-4.1-11.1c-4.3-4.8-11.6-9.7-20.8-12.7c-8.27-2.3-16.36-3.4-24.3-1.8m336.9 7c-10.3 6.9-20.1 11.5-30.6 13.3c5.3 8.5 16.8 14 24.7 16.2c9.3 2.5 18.1 2.4 24.4.7c6.2-1.9 8.8-4.6 9.5-7.1c.6-2.5-.2-6.2-4.7-10.9c-7.7-6.2-15.2-10.4-23.3-12.2m-53.7 34.9c9.9 3.4 18.6 10.3 20.8 20.8s-3 20.4-10.7 27.5c-7.6 7.1-18.2 12.3-30.4 14.9c-12.3 2.6-24 2.1-33.9-1.3c-10-3.5-18.7-10.4-20.9-20.9c-2.2-10.4 3-20.3 10.7-27.5c7.7-7.1 18.2-12.3 30.4-14.9c11.1-2.3 23.6-2.2 34 1.4M285 396.3c-9.4 2-17.3 6.1-22 10.5c-4.7 4.5-5.8 8.1-5.3 10.6c.6 2.6 3 5.4 9.1 7.6c6.1 2.1 15 2.7 24.4.7c9.3-2 17.2-6.1 22-10.5c4.6-4.4 5.7-8 5.2-10.6c-.5-2.5-3-5.4-9.1-7.6c-8.1-2.3-16.3-2.3-24.3-.7m-201.8 27c-6.4 1-9.3 3.4-10.3 5.8s-.6 6.1 3.2 11.4c3.9 5.2 10.9 10.6 19.7 14.3c9 3.6 17.7 4.6 24.2 3.7c6.3-1 9.3-3.4 10.3-5.8c.9-2.4.5-6.1-3.3-11.4c-3.9-5.2-10.8-10.6-19.7-14.3c-8.15-2.8-16.13-4.7-24.1-3.7m387.9 34.5c-6.5.1-18.5 1-20.5 8.2c-.1 12.5 16 19.8 25.6 22.5H494v-25.3c-7.3-3.4-15.2-5.2-22.9-5.4m-323.8.8c-4.3 9.9-16.3 16.3-24.7 17.7c-3 .4-6.1.6-9.3.5c-1.9 6.1 5.6 10.3 9.7 11.7h25.2c8.6-2 15.7-6 20.1-10c4.7-4.5 5.9-8.1 5.3-10.6c-.5-2.6-3-5.4-9.1-7.6c-6.2-1.6-11.4-2.4-17.2-1.7"]],"full3":["#c9d1db",["M71 22.406v102.53h202.25v18.69h-73.22v36.968h-18.686v-36.97H79.156l43.375 53.782h180.44v18.688H180.905v36.97H162.22v-36.97h-39.407v163.562h58.53v-44.75H157.47V316.22h74.155v-33.66H193.72v-18.687h97.218v18.688h-40.625v33.656h73.28v18.686h-32.437v44.75h26.313v18.688h-63.69l-2.686 74.03l-18.688-.687l2.656-73.343H93.032V398h-.22l-28.687 92.844h79.844l9.81-70.688l18.5 2.563l-9.468 68.124H453.25L424.562 398h-30.03V197.78l51.812-64.25V22.407h-64.406v52.438h-39.22V22.406h-65.124v52.438h-38.53V22.406h-65.126v52.438h-38.5V22.406zm129.03 312.5v44.75h72.44v-44.75z"]],"k500":["#f2ead8",["M407.406 22.53c-9.832.353-19.334 5.774-25.03 18C310.03 195.818 206.43 320.097 49.405 373.47c-59.39 20.186-15.982 92.874 47.094 47.092c-53.34 55.186 19.308 97.326 42.22 42.22c60.94-146.596 186.387-265.928 332.967-332.97c50.467-23.082 7.442-85.442-40.843-40.843c28.943-35.27 1.69-67.337-23.438-66.44zm-301.094.5c-24.643.51-50.094 31.967-21.78 66.47c-48.286-44.598-91.28 17.76-40.813 40.844c63.846 29.2 123.663 68.308 175.905 115.28l25.25-25.25c-44.19-52-80.892-112.838-111.875-179.343c-6.013-12.905-16.282-18.214-26.688-18zm188.344 249.032l-24.344 24.344c44.515 49.72 81.008 105.93 106.344 166.875c22.91 55.108 95.56 12.968 42.22-42.217c63.075 45.78 106.485-26.876 47.093-47.063c-65.995-22.43-122.55-57.414-171.314-101.938z"]],"k3000":["#f2ead8",["M255.997 16.004c-120 0-239.997 60-239.997 149.998C16 226.002 61 256 61 316c0 45-15 45-15 75c0 14.998 48.01 32.002 89.998 44.998v60h239.997v-60s90.567-27.957 90-45c-.933-27.947-15-30-15-74.998c0-30 45.642-91.42 44.998-149.998c0-90-119.998-149.998-239.996-149.998m-90 179.997c33.137 0 60 26.864 60 60s-26.863 60-60 60C132.863 316 106 289.136 106 256s26.862-60 59.998-60zm179.998 0c33.136 0 60 26.864 60 60s-26.864 60-60 60s-60-26.864-60-60s26.864-60 60-60m-89.998 105c15 0 45 60 45 75c0 29.998 0 29.998-15 29.998h-60c-15 0-15 0-15-30c0-15 30-74.998 45-74.998"]],"dyn50":["#ef5a42",["M378.4 22.37c-17.2 0-34.7 6.34-47.8 19.23c-5.3 5.1-9.8 11.23-13.3 18.3c-3.6-7-8.1-13.09-13.3-18.14c-13.2-12.84-30.6-19.11-47.9-19.09c-17.3 0-34.6 6.34-47.9 19.23c-5.2 5.1-9.8 11.23-13.2 18.3c-3.6-7-8.1-13.08-13.4-18.13c-13.1-12.85-30.5-19.12-47.8-19.1c-17.3 0-34.7 6.34-47.9 19.23c-11.34 11.08-19.36 27.06-21.39 46.9c-7.82.89-14.73 2.31-20.07 4.06c-4.59 1.5-8.01 3.29-9.68 4.58c-.18.14-.14.12-.28.24c.14.12.08.09.27.25c1.67 1.29 5.09 3.07 9.68 4.57c9.18 3 22.92 5.1 38.09 5.1s28.88-2.1 38.08-5.1c4.6-1.5 8-3.28 9.7-4.57c.2-.14.1-.13.2-.24c-.1-.12 0-.09-.2-.25c-1.7-1.29-5.1-3.07-9.7-4.57c-9.2-3.01-22.92-5.1-38.08-5.1c-.2 0-.39.01-.59.01c1.98-14.44 7.85-25.07 15.67-32.72c9.7-9.49 22.9-14.38 36.2-14.39c13.3 0 26.4 4.84 36.2 14.28c8 7.75 13.8 18.56 15.7 33.32c-10.1.78-19 2.44-25.6 4.59c-4.6 1.5-8 3.29-9.7 4.58c-.2.14-.1.12-.2.24c.1.12 0 .09.2.25c1.7 1.29 5.1 3.07 9.7 4.57c9.2 3 22.9 5.1 38.1 5.1s28.9-2.1 38.1-5.1c4.6-1.5 8-3.28 9.7-4.57c.2-.15.1-.13.2-.25c-.1-.12 0-.09-.2-.24c-1.7-1.29-5.1-3.08-9.7-4.58c-8-2.6-19.3-4.51-32.1-4.98c1.9-14.64 7.9-25.38 15.7-33.12c9.7-9.49 23-14.38 36.2-14.39c13.3 0 26.5 4.84 36.2 14.28c7.9 7.74 13.9 18.51 15.8 33.22c-12.9.45-24.4 2.37-32.4 4.99c-4.6 1.5-8 3.29-9.7 4.58c-.2.14-.1.12-.2.24c.1.12 0 .09.2.25c1.7 1.29 5.1 3.07 9.7 4.57c9.2 3 22.9 5.1 38.1 5.1s28.9-2.1 38.1-5.1c4.6-1.5 8-3.28 9.7-4.57c.2-.15.1-.13.2-.25c-.1-.12 0-.09-.2-.24c-1.7-1.29-5.1-3.08-9.7-4.58c-6.5-2.13-15.4-3.79-25.4-4.58c1.8-14.99 7.7-25.97 15.7-33.82c9.8-9.49 22.9-14.38 36.2-14.39c13.3 0 26.5 4.84 36.3 14.28c7.8 7.77 13.8 18.62 15.7 33.44c-.4-.01-.7-.02-1-.02c-15.2 0-28.9 2.09-38.1 5.09c-4.6 1.5-8 3.29-9.7 4.58c-.2.14-.1.12-.2.24c.1.12 0 .09.2.25c1.7 1.29 5.1 3.07 9.7 4.57c9.2 3 22.9 5.1 38.1 5.1s28.9-2.1 38.1-5.1c4.6-1.5 8-3.28 9.7-4.57c.2-.15.1-.13.2-.25c-.1-.12 0-.09-.2-.24c-1.7-1.29-5.1-3.08-9.7-4.58c-5.3-1.72-12.1-3.12-19.7-4.02c-1.9-20.21-9.9-36.46-21.5-47.67c-13.2-12.85-30.6-19.12-47.9-19.1m99.8 75.61h8.4zM33.71 118v154.6h97.59V118c-1.6.7-3.3 1.3-5.1 1.9c-11.8 3.9-26.92 6-43.68 6c-16.77 0-31.94-2.1-43.69-6c-1.79-.6-3.49-1.2-5.12-1.9m115.69 0v154.6h90.7q3.3-3.6 6.9-6.9V118c-1.6.7-3.3 1.3-5.1 1.9c-11.8 3.9-26.9 6-43.7 6s-31.9-2.1-43.7-6c-1.8-.6-3.5-1.2-5.1-1.9m115.6 0v134.8c13.9-7.8 30-12.2 47-12.2c18.5 0 35.9 5.2 50.6 14.3V118c-1.6.7-3.3 1.3-5.1 1.9c-11.8 3.9-26.9 6-43.7 6s-31.9-2.1-43.7-6c-1.8-.6-3.5-1.2-5.1-1.9m115.6 0v151.1c1.1 1.1 2.3 2.3 3.3 3.5h94.3V118c-1.6.7-3.3 1.3-5.1 1.9c-11.8 3.9-26.9 6-43.7 6s-31.9-2.1-43.7-6c-1.8-.6-3.5-1.2-5.1-1.9M312 258.6c-43.7 0-79 35.3-79 79s35.3 79 79 79s79-35.3 79-79s-35.3-79-79-79m-33.3 22.5l48.1 53.5l-25.7 47.3l-15.8-8.6l19.7-36.1l-39.7-44.1zM21 290.6v30h195.5c1.9-10.7 5.6-20.8 10.7-30zm375.8 0c5.1 9.2 8.8 19.3 10.7 30H491v-30zM21 338.6v30h199.1c-3.2-9.4-5-19.5-5.1-30zm388 0c-.1 10.5-1.9 20.6-5.1 30H491v-30zm-375.29 48v87c0 .9.15 1.6 1.99 3.3s5.37 3.7 10.05 5.3c9.36 3.3 23.1 5.2 36.76 5.2s27.39-1.9 36.79-5.2c4.6-1.6 8.2-3.6 10-5.3s2-2.4 2-3.3v-87zm115.69 0v87c0 .9.2 1.6 2 3.3s5.4 3.7 10 5.3c9.4 3.3 23.1 5.2 36.8 5.2s27.4-1.9 36.8-5.2c4.6-1.6 8.2-3.6 10-5.3s2-2.4 2-3.3v-64.1c-7.3-6.6-13.7-14.3-18.7-22.9zm246.3 0c-4.2 7.1-9.3 13.7-15.1 19.5v67.5c0 .9.2 1.6 2 3.3s5.4 3.7 10 5.3c9.4 3.3 23.1 5.2 36.8 5.2s27.4-1.9 36.8-5.2c4.6-1.6 8.2-3.6 10-5.3s2-2.4 2-3.3v-87zm-33.1 33.7c-14.7 9.1-32.1 14.3-50.6 14.3c-17 0-33.1-4.4-47-12.2v51.2c0 .9.2 1.6 2 3.3s5.4 3.7 10 5.3c9.4 3.3 23.1 5.2 36.8 5.2s27.4-1.9 36.8-5.2c4.6-1.6 8.2-3.6 10-5.3s2-2.4 2-3.3z"]],"elite10":["#ffd04a",["m92.406 13.02l-.164 156.353c3.064.507 6.208 1.38 9.39 2.627c36.496 14.306 74.214 22.435 111.864 25.473l43.402-60.416l42.317 58.906c36.808-4.127 72.566-12.502 105.967-24.09c3.754-1.302 7.368-2.18 10.818-2.6l1.523-156.252l-75.82 95.552l-34.084-95.55l-53.724 103.74l-53.722-103.74l-35.442 95.55l-72.32-95.55h-.006zm164.492 156.07l-28.636 39.86l28.634 39.86l28.637-39.86zM86.762 187.55c-2.173-.08-3.84.274-5.012.762c-2.345.977-3.173 2.19-3.496 4.196c-.645 4.01 2.825 14.35 23.03 21.36c41.7 14.468 84.262 23.748 126.778 26.833l-17.75-24.704c-38.773-3.285-77.69-11.775-115.5-26.596c-3.197-1.253-5.877-1.77-8.05-1.85zm333.275.19c-2.156.052-5.048.512-8.728 1.79c-33.582 11.65-69.487 20.215-106.523 24.646l-19.264 26.818c40.427-2.602 80.433-11.287 119.22-26.96c15.913-6.43 21.46-17.81 21.36-22.362c-.052-2.276-.278-2.566-1.753-3.274c-.738-.353-2.157-.71-4.313-.658zm-18.117 47.438c-42.5 15.87-86.26 23.856-130.262 25.117l-14.76 20.547l-14.878-20.71c-44.985-1.745-89.98-10.23-133.905-24.306c-12.78 28.51-18.94 61.14-19.603 93.44c37.52 17.497 62.135 39.817 75.556 64.63C177 417.8 179.282 443.62 174.184 467.98c7.72 5.007 16.126 9.144 24.98 12.432l5.557-47.89l18.563 2.154l-5.935 51.156c9.57 2.21 19.443 3.53 29.377 3.982v-54.67h18.69v54.49c9.903-.638 19.705-2.128 29.155-4.484l-5.857-50.474l18.564-2.155l5.436 46.852c8.747-3.422 17.004-7.643 24.506-12.69c-5.758-24.413-3.77-49.666 9.01-72.988c13.28-24.234 37.718-46 74.803-64.29c-.62-33.526-6.687-66.122-19.113-94.23zm-266.733 47.006c34.602.23 68.407 12.236 101.358 36.867c-46.604 33.147-129.794 34.372-108.29-36.755q3.472-.135 6.933-.11zm242.825 0q3.46-.023 6.93.11c21.506 71.128-61.684 69.903-108.288 36.757c32.95-24.63 66.756-36.637 101.358-36.866zM255.164 332.14c11.77 21.725 19.193 43.452 25.367 65.178h-50.737c4.57-21.726 13.77-43.45 25.37-65.18z"]],"boss5":["#ff8a3a",["m62.807 19.26l90.134 94.617a174 174 0 0 0-21.243 16.264l-65.623-22.02l32.908 61.53a173 173 0 0 0-18.923 44.57c-4.86 18.13-6.635 36.365-5.67 54.157L21.235 308.38l62.576 7.647a175 175 0 0 0 8.3 19.754L19.187 366.8v95.864l90.562-98.44a174 174 0 0 0 20.334 22.366l-22.56 53.06l61.316-26.072a173 173 0 0 0 23.11 9.707l-42.32 71.25h104.403l-7.083-62.082a172 172 0 0 0 27.567-2.135l34.037 50.45l14.497-65.72a174.6 174.6 0 0 0 37.517-24.614l57.032 19.367l-23.44-58.245a172 172 0 0 0 9.602-17.385l90.705 63.125V282.977l-75.67 2.757a172 172 0 0 0 2.012-22.023l61.95-35.968l-68.333-15.312c-8.706-30.973-25.91-59.104-49.635-80.97l112.818-112.2h-92.88l-42.305 94.758a172 172 0 0 0-20.777-11.647l-8.18-66.954l-39.41 52.36a172.3 172.3 0 0 0-33.457-1.926a172.5 172.5 0 0 0-42.588 7.136l-15.01-73.726H62.808zm184.183 85.11c13.38-.028 26.987 1.692 40.54 5.323c17.33 4.643 33.165 12.047 47.18 21.596l-24.153 54.1l41.023-40.798a154.7 154.7 0 0 1 23.328 26.722l-30.863 41.897l50.47-2.345c7.795 23.73 9.918 49.584 5.214 75.565l-61.357 2.236l49.832 34.68c-25.574 56.255-82.33 91.57-143.39 90.422l-7.606-66.68l-35.476 59.724c-32.962-10.183-60.193-30.463-79.187-56.5l41.523-45.134l-54.834 23.32a155 155 0 0 1-11.326-29.867l58.7-32.435l-62.712-25.29a156.6 156.6 0 0 1 4.213-21.848c10.62-39.625 35.624-71.486 67.886-91.477l49.668 52.14l-13.932-68.437a153.9 153.9 0 0 1 45.258-6.914zm5.23 82.88c-39.546 0-71.607 32.062-71.607 71.61c0 39.546 32.06 71.607 71.608 71.607s71.608-32.06 71.608-71.608c0-39.55-32.06-71.61-71.607-71.61z"]],"leg1":["#e0aa6e",["m203.97 23l-18.032 4.844l11.656 43.468c-25.837 8.076-50.32 21.653-71.594 40.75L94.53 80.594l-13.218 13.22l31.376 31.374c-19.467 21.125-33.414 45.53-41.813 71.343l-42.313-11.343l-4.843 18.063l42.25 11.313c-6.057 27.3-6.157 55.656-.345 83L23.72 308.78l4.843 18.064l41.812-11.22a193.3 193.3 0 0 0 31.25 59.876l-29.97 52.688l-16.81 29.593l29.56-16.842l52.657-29.97a193.3 193.3 0 0 0 60.094 31.407l-11.22 41.844l18.033 4.81l11.218-41.905a195.7 195.7 0 0 0 83-.375l11.312 42.28l18.063-4.81l-11.344-42.376c25.812-8.4 50.217-22.315 71.342-41.78l31.375 31.373l13.22-13.218l-31.47-31.47a193.3 193.3 0 0 0 40.72-71.563l43.53 11.657l4.813-18.063l-43.625-11.686a195.7 195.7 0 0 0-.344-82.063l43.97-11.78l-4.813-18.063L440.908 197c-6.73-20.866-17.08-40.79-31.032-58.844l29.97-52.656l16.842-29.563l-29.593 16.844l-52.656 29.97c-17.998-13.875-37.874-24.198-58.657-30.906l11.783-44L309.5 23l-11.78 43.97c-27-5.925-55.02-6.05-82.064-.376zm201.56 85L297.25 298.313l-.75.437l-40.844-40.875l-148.72 148.72l-2.186 1.25l109.125-191.75l41.78 41.78L405.532 108zm-149.686 10.594c21.858 0 43.717 5.166 63.594 15.47l-116.625 66.342l-2.22 1.28l-1.28 2.22l-66.25 116.406c-26.942-52.04-18.616-117.603 25.03-161.25c26.99-26.988 62.38-40.468 97.75-40.468zm122.72 74.594c26.994 52.054 18.67 117.672-25.002 161.343c-43.66 43.662-109.263 52.005-161.312 25.033l116.438-66.282l2.25-1.25l1.25-2.25l66.375-116.592z"]],"d5k":["#e0aa6e",["M92.6 21c-32 0-64.04 24-64.04 72L92.6 221l64-128c0-48-32-72-64-72m282.3 39c-6.9.29-13.6 1.6-19.2 2.8l3.8 17.6c5.6-1.25 11.4-2.04 16.3-2.4zM92.6 61c17.7 0 32 14.33 32 32c0 17.7-14.3 32-32 32c-17.67 0-32-14.3-32-32c0-17.67 14.33-32 32-32m302.2.2l-3 17.7c4.9 1.03 9.8 2.32 14.1 4.9l8.7-15.8c-6.1-3.25-12.9-6.17-19.8-6.8m-57.5 6.7c-6.1 2.38-12.2 4.51-17.4 6.6L327 91c5.5-2.34 11.3-4.38 16.2-6.1zM431 81.3L417.3 93c3.6 4.12 6.4 9.2 8.6 13.3l16.1-8.1c-3.4-6.55-6.4-11.51-11-16.9m-127.8.9c-6.1 3.11-11.1 5.88-16.5 8.6l8.8 15.8c5.2-3 10.9-5.9 15.5-8.2zm-32.3 17.9c-5.3 3.1-10.5 6.2-15.6 9.6l9.8 15c4.9-3.2 10-6.2 15-9.2zM448.2 118c-5.9 1-11.9 1.7-17.8 2.4c.4 5 .1 10.4-.9 14.6l17.5 4.1c1-7.2 1.9-14.6 1.2-21.1m-208.1 1.7c-5 3.4-9.9 6.9-14.9 10.3l10.4 14.7c4.8-3.5 9.7-6.8 14.6-10.2zm-29.6 21.1c-5 3.6-10.2 7.6-14.5 10.9l10.9 14.3c5.5-4 9.3-7 14.3-10.7zm213 8c-3 4.6-6.5 9.2-10 12.7l13.1 12.5c4.3-5.1 8.9-10.3 12.1-15.5zm-241.8 14.1c-4.9 3.8-9.8 7.7-14.1 11.3l11.4 13.9c4.7-3.9 9.5-7.9 13.9-11.1zM401.1 173c-4.6 3.7-9.4 7.3-13.8 10.3l10.3 14.8c5.3-3.6 10.5-7.5 15-11.1zm-247.4 12.9c-4.7 3.8-9.2 7.8-13.8 11.7l11.7 13.7c4.5-3.9 9-7.8 13.6-11.6zm218.9 7c-5.1 3-10.4 6.1-15.2 8.7l8.6 15.9c5.4-3.3 11.5-6.2 16-9.2zm-246.4 16.6c-4.5 4-8.9 8-13.4 12.1l12.1 13.4c4.4-4 8.9-8 13.3-12zm215.5.4c-5.3 2.6-10.6 5.3-15.9 7.9l7.7 16.2c6.2-3 10.8-5.5 16.4-8.1zm-32 15.4c-5.5 2.5-10.8 4.9-16.4 7.2l7.3 16.5c5.5-2.4 11-4.9 16.5-7.4zM99.6 234c-5.1 4.5-8.65 8-13.3 12.5l12.7 13c4.7-4.5 8.5-8.4 12.9-12.2zm177.3 5.8c-5.5 2.3-11 4.7-16.5 7l7 16.7c5.6-2.3 11.1-4.7 16.6-7.1zm-33.1 14c-5.5 2.4-11 4.8-16.6 7l7 16.7c5.5-2.3 11.1-4.7 16.6-7zm184.8 7.2c-32 0-64 24-64 72l64 128l64-128c0-48-32-72-64-72m-218 6.8c-5.7 2.6-11.7 5-16.6 7.1l7.1 16.6c5.9-2.5 11.5-4.9 16.5-7.1zM177.4 282c-5.4 2.5-11.7 5.3-16.5 7.5l7.4 16.4c5.9-2.6 11.1-5.2 16.3-7.4zm-33 15c-5.6 2.7-11.4 5.5-16.4 8l8.1 16.1c5.4-2.8 11-5.4 15.9-7.8zm284.2 4c17.7 0 32 14.3 32 32s-14.3 32-32 32s-32-14.3-32-32s14.3-32 32-32m-316.8 12.3c-5.3 2.9-10.6 5.9-16 9l9 15.6c5.1-3 10.3-5.8 15.5-8.6zM80.1 332c-5.61 3.2-11.03 7.5-15.7 10.6L75.3 357c4.97-3.6 10.32-7.3 14.6-9.9zm-29.9 22.6c-4.8 4.4-9.53 9.5-13.2 13.8l13.7 11.7c3.85-4.7 7.2-8.2 11.7-12.2zm217.8 1.3l1.6 17.9c5.2-.9 10.4-.3 15.6.5l3.1-17.7c-6.6-1-13.6-1.7-20.3-.7m-37.2 10l6.8 16.7c5.2-2.3 10.6-4.1 16.1-5.8c-1.9-5.7-3.3-11.5-4.8-17.3c-6.3 1.8-12.6 4.2-18.1 6.4m77.5-.9l-10.2 14.8c4.2 3.1 8.3 6.4 11.6 10.5l13.6-11.8c-5.1-5.2-9-10.1-15-13.5m-94.5 9c-5.5 2.8-10.8 6-16.1 9.1l9.1 15.5c5.2-2.8 10.3-6.1 15.4-8.8zM26.01 385c-3.02 6.5-5.47 13.5-6.61 19.7l17.7 3.1c1.08-5.7 2.63-9.8 4.9-14.7c-5.49-2.4-10.73-5.3-15.99-8.1m156.09 7.8c-5.1 3.3-10.1 6.6-15.1 10l10 15c5-3.3 9.9-6.7 14.9-10zm152.7 1.2l-15.1 9.8c3.2 4.8 6.3 9.8 9.2 14.9l15.6-9c-3.5-5.6-6-10.6-9.7-15.7m-182.7 19c-5 3.3-10 6.5-14.9 10l10 15c4.8-3.5 9.9-6.8 15-10.2zm-114.8 9.5c-5.79 1.2-11.63 2.2-17.45 3.3c1.05 7 3.86 13.8 6.4 19.2l16.25-7.8c-2.17-5-4.23-10.2-5.2-14.7m316.1 2.8l-15.6 9c3.1 5.4 6.7 11.2 9.6 15.8l15.1-9.7c-3.4-5.3-6.3-10.3-9.1-15.1m-231 7.5c-5 3.1-9.9 6.1-15.1 9l8.9 15.7c5.3-3.1 10.6-6.2 15.7-9.5zm-71.3 16.3l-12.3 13.2c5.56 5.3 12.42 8.8 19.9 10.4l4-17.5c-4.44-.9-8.59-3.1-11.6-6.1m41 .3c-5.01 2.3-10.21 4.1-15.6 5.2l4.1 17.6c6.42-1.3 12.46-3.7 18.5-6.2zm280.3 4.8l-13.9 11.3c4.3 5.3 9.6 10.4 14.2 14l11.1-14.2c-4.4-3.4-8.2-7.5-11.4-11.1m24.1 17.5l-4.5 17.5c7.9 1.6 13.8 2.1 21.2 1.3l-2.2-17.9c-4.9.8-9.7.3-14.5-.9"]],"leg5":["#e0c08a",["M227.4 34.7c-10.1 0-20.2.2-30.2.5l6.1 65.6l-61.1-62.5c-31.3 2.5-62.5 6.6-93.8 12.5l34.2 28.4l-48-.6c35.1 100.2 6.9 182.6-.3 292.1L130 476.5c10-1.3 19.9-2.4 29.6-3.3l21.5-42.2l18.6 28.8l41.5-33.5l.8 43c82.9-.2 157.7 9.1 235.7 7.9c-28.2-73-31.2-143.6-31.9-209.2l-33.3-19.1l32.7-33.9c-.4-21.3-1.3-42-3.6-61.9l-57.4.7l50.2-41.7c-3.8-15.5-9-30.4-16.1-44.7l-29.5-23.9C335 38 281.2 34.6 227.4 34.7m58.7 37c10.6 24.75 21.1 49.5 31.7 74.3c7.5-10.5 14.9-21 22.4-31.5c16 27.2 32 54.3 48 81.5l-16.2 9.5l-33.3-56.7l-42.5 59.4l-15.2-10.9l24-33.5l-21.9-51.5l-24.6 40.1l12 22.6l-16.5 8.8l-18.3-34.5l-24.8 58.2l-17.2-7.4l32.5-76.2l7.7-18c4.8 9.2 9.6 18.3 14.5 27.4c12.5-20.6 25.1-41.11 37.7-61.6M91.2 128c6.72 1.6 13.4 3.4 19.2 5.3c-2.1 5.9-4.1 11.8-6.2 17.6c-5.79-1.6-11.72-3.4-16.9-4.7c1.39-6 2.62-12.1 3.9-18.2m37.9 13.4c6.3 3.8 12 7.2 17 12.8L132.6 167c-4-3.7-8.6-7-12.8-9.4zm28.7 32.3c2.1 7.4 2.1 15.7 1.6 22.5l-18.5-2.4c.1-5.1.3-10-1-14.5zm-21.2 35.7l17.2 7.1c-3.3 6.6-5.1 12.7-8.6 17.8l-16.3-9c2.6-5.4 5.6-10.8 7.7-15.9m-16.5 34.1l17.7 6.1c-1.5 5.4-3 11.2-3.6 16.2l-18.6-2c1.3-7.5 2.1-14 4.5-20.3m207.8 17.4c8.5 1 14.6 3 21.7 7.1l-9.8 16c-4.1-2.8-9.4-3.8-13.5-4.5zm-21.2 1.5c1.1 6.1 2.5 12.2 3.9 18.3c-5.9 1.3-11.7 3.3-16.5 5.1l-6.8-17.4c6.7-2.4 13.5-4.7 19.4-6m-37.9 15.9l11 15.1c-5.6 4-11.8 7.8-16.8 10.6l-8.9-16.4c5.1-2.9 10.6-6.3 14.7-9.3M135.3 281c1.5 4.7 4.2 9.2 6.9 12.1l-13.8 12.6c-5.5-5.7-9.5-13.5-11.2-20.1zm230.3 3.3c3.5 6.4 6.8 12.7 8.7 19.1l-17.8 5.6c-2-5.4-4.3-10.8-6.8-14.8zm-127.4 10.9l6.9 17.3c-6.4 2.7-12.9 4.8-18.6 6.5l-5-18c5.9-1.6 11.3-3.8 16.7-5.8m-83.8 6.2c5.3 1.7 10.8 3.4 15.7 4.2c-1.2 6.1-2 12.3-2.8 18.5c-7-1-14.5-3.3-20.5-5.7zm50 3.5l2.8 18.5c-7.2 1.3-13.4 1.6-19.8 1.9l-.4-18.7c5.9-.2 11.6-.8 17.4-1.7m174.5 18c1 6.4 1.6 12.9 2.2 19.3l-18.7 1.5c-.4-6-.9-11.9-2-17.8zm-67.6 30.8c18.9 3.5 44.9 16.2 68.9 33.9c7.4-9.9 14.4-20.4 21.3-31.1l30.1 12.9c-4.7 12.3-15 25.6-28.6 37.2c17 16.2 30.9 34.5 37 53c-13.8-18.1-31.1-31.8-50.3-42.8c-23.4 15.8-52.7 25.9-79.6 20.4c22.9-4.4 40.6-16.6 55.8-32.6c-16.5-7.5-33.8-13.9-51.3-20.1z"]],"steam":["#ffd04a",["M18 18v31.758C38.244 53.855 59.076 55.953 80 56a318 318 0 0 0 50.658-4.27C143.375 100.622 200.964 135.96 268 136c15.1-.044 30.093-1.903 44.395-5.504c3.702 25.632 27.322 44.78 55.275 44.813q.713-.016 1.424-.048c4.215 14.473 20.33 24.72 38.906 24.738c22.09 0 40-14.327 40-32c-.022-13.555-10.718-25.63-26.697-30.137a48 48 0 0 0 2.203-14.21c-.02-19.245-11.602-36.886-30.057-45.772C402.962 63.617 407.94 47.92 408 32c-.033-7.4-1.128-6.774-3.268-14zm-2 205v18h23v48H25v94h142v-94h-14v-48h23v-18zm360 0v18h17v46h46v-46h17v-18zM57 241h14v48H57zm32 0h46v48H89zm231 20c-7.25 0-14.577 1.013-19.154 2.54c-2.077.69-3.287 1.444-3.846 1.855V287h46v-21.605c-.56-.41-1.77-1.164-3.846-1.856C334.577 262.012 327.25 261 320 261m-135 44v30h247v18H185v30h279c36 0 36-78 0-78zM25 401v37.22L75.67 401zm416 0v78h53.906c-4.965-9.187-9.113-19.953-12.734-31.557c-4.94-15.833-8.498-32.39-10.227-46.443zm-289 1.49c-10.72 0-20.57 3.55-28.455 9.533L164.325 463h32.714a47.4 47.4 0 0 0 1.96-13.51c0-26.064-20.936-47-47-47zm112 0c-8.46 0-16.374 2.217-23.213 6.088L284.327 463h24.712a47.4 47.4 0 0 0 1.96-13.51c0-26.064-20.936-47-47-47zm112 0c-8.46 0-16.374 2.217-23.213 6.088L396.327 463c1.68 2.254 1.69 1.93 1.673 4.2V481h-56.945c8.586 9.524 21.034 15.49 34.945 15.49c26.064 0 47-20.936 47-47s-20.936-47-47-47m-278.994 5.174L43.456 447H87.06c.512-13.423 5.137-25.816 12.633-35.975zm130.105 12.633C220.78 428.302 217 438.43 217 449.49c0 4.703.69 9.234 1.96 13.51h42.313zm112 0C332.78 428.302 329 438.43 329 449.49c0 4.703.69 9.234 1.96 13.51h42.313zm-227.684 5.392c-4.08 6.97-6.426 15.096-6.426 23.8c0 26.064 20.936 47 47 47c13.91 0 26.36-5.966 34.945-15.49h-31.27zM25.023 465c.522 16.756 14.085 30 30.977 30s30.455-13.244 30.977-30zm204.032 16c8.586 9.524 21.034 15.49 34.945 15.49c13.91 0 26.36-5.966 34.945-15.49z"]],"train":["#ffd04a",["M18 112v39h38v-39zm102 0v39h48v-39zm112 0v39h48v-39zm112 0v39h48v-39zm112 0v39h38v-39zM18 169v30h476v-30zm0 48v78h38v-78zm102 0v78h48v-78zm112 0v78h48v-78zm112 0v78h48v-78zm112 0v78h38v-78zM18 313v30h476v-30zm0 48v39h38v-39zm102 0v39h48v-39zm112 0v39h48v-39zm112 0v39h48v-39zm112 0v39h38v-39z"]],"skull":["#f2ead8",["M150.906 58.938c-13.37-.01-29.125 14.14-29.125 41.406c0 18.72-4.71 34.642-12.56 46.47c-7.852 11.825-19.205 19.82-31.94 20.717c-12.732.9-25.585-5.956-34.593-18.874c-6.01-8.618-10.554-20.166-13.624-34.406c-7.895 13.74-11.263 27.425-10.813 40.53c.645 18.79 8.978 36.824 24.47 52.314c40.785 40.785 141.155 6.742 141.155-79.313c0-25.746-4.91-43.316-11.28-53.936s-13.595-14.398-20.407-14.875c-.426-.03-.85-.032-1.282-.032zm208.656.718c-.43 0-.855.002-1.28.032c-6.813.476-14.037 4.255-20.407 14.874s-11.28 28.19-11.28 53.938c0 86.055 100.337 120.066 141.124 79.28c15.49-15.49 23.854-33.524 24.5-52.31c.45-13.113-2.943-26.786-10.845-40.532c-3.07 14.243-7.583 25.786-13.594 34.406c-9.006 12.917-21.89 19.804-34.624 18.906c-12.733-.898-24.055-8.893-31.906-20.72c-6.492-9.778-10.66-22.48-11.97-37.124h-.592v-9.344c0-27.266-15.755-41.414-29.125-41.406zm-102.937 6.032c-19.596.01-39.624 8.368-57.594 26.093c2.274 10.362 3.532 22.31 3.532 36c0 47.166-25.996 82.428-59.25 100.97a429 429 0 0 0-1.437 13.656c-2.55 9.437-3.55 20.09-2.844 31.406c1.057 16.895 5.766 32.224 13.126 44c5.864 9.383 13.855 17 23.53 19.72c15.358 36.078 21.356 78.76 21.69 128.156c6.88 6.182 13.75 11.12 20.624 14.875c2.45-30.97-.93-61.794-1.97-93.875l-1.06-32.157l18.124 26.595l20.5 30.094l21.78-30.75l17.595-24.814l-.626 30.406c-.65 31.64-3.01 62.71-1.656 93.25c6.645-3.634 13.345-8.202 20.093-13.78c.16-37.35 2.333-71.957 11.25-103.063c2.356-8.215 5.213-16.185 8.626-23.876c12.878-.31 23.332-9.213 30.563-20.78c7.36-11.778 12.068-27.107 13.124-44.002c.73-11.703-.35-22.704-3.094-32.375c-.32-3.5-.67-6.948-1.063-10.343c-34.684-18.06-62.28-54.012-62.28-102.594c0-14.95 1.495-27.82 4.187-38.813c-17.418-16.315-36.64-24.01-55.47-24zM176.375 226.5c4.22 0 10.084 3.516 15.406 12.03c5.323 8.517 9.434 21.212 10.314 35.282s-1.665 26.643-5.78 34.875c-4.118 8.233-8.688 11.25-12.908 11.25s-10.084-3.515-15.406-12.03c-5.322-8.516-9.433-21.21-10.313-35.282c-.88-14.07 1.665-26.642 5.782-34.875c4.115-8.233 8.685-11.25 12.905-11.25m160.625 0c4.22 0 8.79 3.017 12.906 11.25s6.66 20.804 5.78 34.875c-.878 14.07-4.99 26.766-10.31 35.28c-5.323 8.517-11.187 12.033-15.407 12.033s-8.79-3.018-12.908-11.25c-4.116-8.233-6.66-20.805-5.78-34.875s4.99-26.766 10.312-35.282c5.322-8.514 11.186-12.03 15.406-12.03zm-64.375 190.188L261.062 433l-7.78 10.97l-7.563-11.126L236.28 419c1.243 22.403 2.268 45.11-.155 68.75c5.675 1.436 11.347 2.132 17.03 2.094c6.335-.043 12.755-1 19.25-2.875c-1.508-23.73-.675-47.114.22-70.283z"]]};
function gi(k,col){const e=GIC[k];if(!e)return'';return`<svg viewBox="-24 -24 560 560" aria-hidden="true">${e[1].map(d=>`<path d="${d}" fill="${col||e[0]}" stroke="#1c0f07" stroke-width="34" stroke-linejoin="round" paint-order="stroke"/>`).join('')}</svg>`}
for(const k of['gat','can','fla','tes','bal','gel','mor','dyn','rep','ovr','frz','air','far','lamp','beam','armor','wagon','wrench','lock'])ICON[k]=gi(k);
ICON.toolbox=gi('toolbox');ICON.up=gi('up');ICON.sell=gi('sell');ICON.aim=gi('aim');
for(const[k,g]of[['hp','hp'],['dmg','dmg'],['rate','rate'],['gold','gold'],['loot','loot'],['dyn','u_dyn'],['tool','tool'],['rep','u_rep'],['disc','disc'],['beam','beam']])UPGI[k]=gi(g);
for(const k of['w1','w2','w3','w4','all','s3','s12','nohit','rich','full3','k500','k3000','dyn50','elite10','boss5','leg1','d5k','leg5'])if(GIC[k])ACHI[k]=gi(k);
/* v13: sinalizador e pântano */
GIC.flr=["#ffb84a",["M487.375 26.906L356.5 56.47c-23.13 58.833 39.11 126.32 101.313 101.5zm-143.5 99.125L237.78 232.5c-3.703 22.683 2.47 38.328 16.94 46.47l10.718 6.03l-8.688 8.72L57.625 492.686H83.78l314.19-317.28c-23.152-9.146-42.645-27.243-54.095-49.376zM218.75 233.126l-113.53 18.72l97.436 5.968l-121.97 51.156l105.158-9.47l-67.313 61.688l62.564-18.282l54.844-54.812c-13.938-12.937-19.78-32.964-17.188-54.97zM16.844 245.063v32.312l84.937-15.563zm263.75 75.437l-42.688 43.063l-.875 67.75L280.595 320.5zm-161.97 2.625L16.845 341.5v44.094l101.78-62.47zm8.157 61.25l-110.124 47.22v65.124H27.22l1.28-1.283l41.03-41.03l57.25-70.032zm85.314 15.22l-39.156 97.217h38.78l.376-97.218zm58.78 1.967l-10.718 95.25h26.156z"]];ICON.flr=gi('flr');
GIC.swamp=["#9cff6a",["M335.7 88.94c-4.742.194-9.563 1.486-14.204 4.165c-38.934 22.48-89.77 21.953-127.79.002c-6.09-3.516-12.285-4.61-18.145-3.892a46.38 46.38 0 0 1 9.438 28.09c0 23.15-17.037 42.83-39.176 45.095c-12.775 14.92-21.553 31.807-24.386 49.983c44.73-23.79 90.947-35.572 137.064-35.508c46.15.064 92.197 11.987 136.56 35.62c-2.69-18.15-11.216-35.043-23.794-49.92c-.585.026-1.17.048-1.76.048c-24.18 0-43.447-20.7-43.447-45.318c0-10.64 3.6-20.543 9.64-28.364zm-194.15 3.216c-12.67 0-23.277 10.85-23.277 25.15c0 14.297 10.608 25.147 23.278 25.147s23.276-10.85 23.276-25.148s-10.606-25.15-23.275-25.15zm227.956 0c-12.67 0-23.277 10.85-23.277 25.15c0 14.297 10.607 25.147 23.276 25.147s23.277-10.85 23.277-25.148s-10.608-25.15-23.277-25.15zm67.572 93.367c-8.525.088-17.893 1.546-27.853 4.243c6.926 19.457 8.57 40.725 2.695 62.656c-4.26 15.896.933 37.475 11.7 54.758l4.69 7.53l-7.02 5.43c-19.765 15.28-36.44 25.107-46.104 35.264s-13.887 19.59-10.915 40.875l1.525 10.91c3.596 4.7 7.678 9.43 12.142 14.06c19.876-14.55 36.01-23.887 68.344-4.094c-6.738-18.804 15.938-29.762 46.72-29.78c-36.91-15.88-64.98-25.62-86.438-30.376c67.492-72.188 97.182-127.96 66-159.188c-8.172-8.183-19.356-12.034-33.28-12.28a81 81 0 0 0-2.204-.01zm-361.617.002a80 80 0 0 0-2.397.006c-13.925.248-25.14 4.1-33.313 12.282c-31.182 31.227-1.492 87 66 159.188c-21.456 4.756-49.528 14.497-86.438 30.375c30.782.02 53.458 10.977 46.72 29.78c32.332-19.792 48.468-10.454 68.343 4.095c6.713-6.962 12.572-14.146 17.188-21.12l.537-3.85c2.972-21.283-1.25-30.716-10.914-40.874c-9.664-10.157-26.34-19.984-46.106-35.265l-7.02-5.427l4.692-7.53c10.73-17.228 15.858-39.233 11.7-54.76c-5.782-21.572-4.185-42.44 2.536-61.56c-11.336-3.388-21.954-5.216-31.527-5.338zm183.038 9.66c-46.096-.065-92.3 12.827-137.574 38.846a87 87 0 0 0 2.494 13.31v.002c5.453 20.354.593 42.93-9.484 62.297c15.89 11.634 30.343 20.526 41.478 32.23c10.36 10.89 16.795 25.132 16.955 43.712c-1.096 16.308-9.157 39.273-22.347 59.244c24.59-14.237 42.134-15.333 45.29 3.492c14.097-17.783 25.698-20.386 38.985-8.035c-3.745-31.452-11.117-52.887-17.258-65.097c-14.896-36.567-42.816-61.484-73.742-83.424l11.36-16.014c38.788 27.517 76.798 62.663 89.124 119.566c9.628.705 19.25.65 28.85-.16c12.362-56.81 50.334-91.918 89.085-119.408l11.36 16.016c-31.19 22.127-59.333 47.28-74.13 84.363c-6.045 12.357-13.14 33.493-16.793 64.158c13.29-12.35 24.89-9.748 38.987 8.035c3.153-18.825 20.697-17.73 45.288-3.492c-13.51-20.455-21.645-44.058-22.42-60.424c.415-18.01 6.81-31.872 16.95-42.533c11.135-11.705 25.586-20.595 41.474-32.23c-10.064-19.29-14.99-41.736-9.48-62.302a88.6 88.6 0 0 0 2.51-13.266c-44.85-25.79-90.852-38.82-136.964-38.886z"]];
/* v14: ícones das especializações (game-icons.net, CC BY 3.0) */
GIC.gatA=["#ffd36a",["M66.793 194.227v38.177h95.234v52.21h31.422c-1.602 52-10.98 87.324-23.327 109.21c-6.947 12.313-14.558 20.39-22.42 25.315c-21.22-11.84-39.07-38.882-39.07-71.007h-18.69c0 53.26 38.992 97.638 82.565 96.084c21.786-.777 43.438-14.208 58.672-41.21c14.588-25.856 24.16-64.12 25.75-118.392h23.34v-90.388H66.793zm347.11 3.918v17.96H298.958v45.202H413.9v17.957h18.69v-17.957h23.53v17.957h18.687v-17.957h19.426v-45.203H474.81v-17.96h-18.69v17.96h-23.528v-17.96h-18.69zm-395.22 52.95v83.874H143.34v-83.876H18.682zm193.467 33.52h26.08c-1.602 52-10.98 87.323-23.328 109.21c-12.94 22.936-28.18 31.183-43.062 31.714c-4.085.145-8.238-.4-12.365-1.526c8.788-2.515 17.46-8.28 25.584-18.694c.45-.76.9-1.53 1.34-2.312c14.59-25.857 24.16-64.12 25.75-118.393zM45.164 348.133c0 53.26 38.99 97.638 82.563 96.084a56.6 56.6 0 0 0 8.91-1.04c-23.16-4.283-43.785-21.112-56.307-44.448c-9.903-13.495-16.476-31.11-16.476-50.597z"]];ICON.gatA=gi("gatA");
GIC.gatB=["#9fd8ff",["m472.7 22.8l-38.5 44.91L448 84.24l48-34.65zm-50.4 55.05L312.2 178.7l-25.3 8.1l-66.3 69.6l22.8 24.7l69.3-65.4l12.9-21.5L435.7 93.27zm-8.7 72.65l-19.9 25.6l10.3 13.4l26.6-19.6zm-32.4 37.1l-68.5 62.3l-16 3.6l-42.1 39.2l20.7 22.3l43.6-39.5l6.4-13.8l65.2-62.4zm-245.8 67.3c-26.6.3-52.06 25.8-52.33 52.4c-.33 17.8 9.08 34.4 24.53 43.3l23.6-7.6c-18-2.1-31.59-17.5-31.39-35.7c0-19.7 15.89-35.7 35.59-35.7c10-.2 19.5 3.8 26.4 11v-17c-8-4.7-17.1-11-26.4-10.7m44.5 8.2v78.5L120.5 365v23.5h145v-55.2l-65.4-70.2zM87.51 407.2l-43.29 43h13.47l11.54 8l35.57-27.3h107.6l11.5 19.3H245l6.1-19.3h23.4l97.3 28.2l9.6-8.9h16l-106.5-43zm-50.68 59.9l-20.85 22.1h62.55l-20.84-22.1zm187.07 0L203 489.2h62.9L245 467.1zm160.7 0l-19.3 22.1h61L407 467.1z"]];ICON.gatB=gi("gatB");
GIC.canA=["#ffb35a",["m168.875 11.395l86.455 98.443a211 211 0 0 1 6.47-3.215c14.37-6.805 27.684-11.083 39.76-12.103q1.125-.095 2.243-.15L242.69 11.396h-73.815zM18.348 64.145v27.722l.21-.25l128.432 107.3a439 439 0 0 1 10.127-11.276L18.347 64.147zm287.896 48.835q-1.472.025-3.11.163c-8.734.738-20.327 4.21-33.337 10.37c-.564.268-1.146.567-1.715.844l30.996 35.295c1.406-.72 2.808-1.43 4.193-2.1c13.245-6.395 25.504-10.477 36.683-11.554c.592-.057 1.183-.1 1.774-.14l-21.385-29.032l-.344.344c-2.62-2.62-6.88-4.304-13.754-4.19zm-287.896 2.817V264.15l69.13 47.274c.036-.995.088-1.993.172-2.996c1.02-12.077 5.298-25.392 12.104-39.762c8.213-17.34 20.215-36.21 35.324-55.348zm326.18 48.625q-1.312.036-2.784.178c-7.853.756-18.432 4.027-30.346 9.78c-23.826 11.508-53.028 32.712-80.87 60.554c-27.843 27.84-49.048 57.044-60.555 80.87c-5.754 11.914-9.025 22.494-9.782 30.346c-.755 7.853.795 12.184 3.197 14.586s6.735 3.952 14.588 3.196c7.852-.757 18.432-4.028 30.345-9.782c7.81-3.77 16.202-8.6 24.928-14.347c-17.195 39.23-28.067 89.333-34.394 153.564c37.517-129.093 80.838-109.43 114.544-6.287c-18.62-109.564 99.38-61.623 185.008 5.397c-66.417-101.782-124.625-177.518 4.55-188.135c-124.058-5.07-140.995-44.53-21.876-102.653c-58.372 6.19-105.555 15.9-143.54 32.65c4.806-7.536 8.915-14.8 12.206-21.613c5.754-11.914 9.023-22.494 9.78-30.346s-.794-12.183-3.196-14.585c-1.8-1.8-4.688-3.122-9.332-3.352a31 31 0 0 0-2.47-.02zm-173.442 35.65q-5.031 5.417-9.734 10.842l37.066 30.97a415 415 0 0 1 8.768-9.687zm142.27 1.117c3.84.122 6.953 1.23 9.142 3.42c6.837 6.836 3.118 22.676-8.182 41.52c-29.24 17.088-52.02 39.92-69.58 70.706c-20.12 12.694-37.26 17.173-44.45 9.984c-11.437-11.437 6.648-48.066 40.396-81.814c26.365-26.366 54.49-43.17 70.986-43.81q.865-.031 1.69-.007zm-163.9 24.138c-14.242 18.11-25.428 35.748-32.81 51.338c-6.163 13.01-9.634 24.602-10.373 33.336s1.033 13.87 4.026 16.86l-.1.1l31.152 21.304q.05-1.945.238-3.91c1.076-11.177 5.158-23.437 11.555-36.68c7.777-16.104 19.084-33.65 33.275-51.465l-36.965-30.882z"]];ICON.canA=gi("canA");
GIC.canB=["#c8d0da",["M108.844 20.438a86 86 0 0 0-3.375.062c-31.373 1.107-62.048 19.857-83.75 54.063l15.78 10c21.905-34.525 51.05-48.46 79.094-44.907c18.49 2.344 37.197 12.58 53.22 31.594l-52.97 30.594l37.03 64.187c-54.02 59.836-65.993 150.21-23.53 223.814c52.703 91.357 168.712 122.463 260 69.72c91.288-52.746 123.174-169.328 70.47-260.69c-40.2-69.672-117.545-104.362-192.533-93.53l-39.374-68.25l-42.75 24.687c-19.06-23.673-42.603-37.566-67.22-40.686a82 82 0 0 0-10.092-.657zm60.344 99.062c34.395 1.276 59.808 12.09 74.25 32.438c4.89 6.89 8.42 14.64 10.75 23.156l27.406-15.844l26.844 46.563c51.126-7.386 103.876 16.27 131.28 63.78c35.935 62.294 14.18 141.757-48.062 177.72c-62.24 35.962-141.317 14.76-177.25-47.532c-28.95-50.187-20.77-111.797 16.063-152.592l-25.25-43.782l32.03-18.53c-1.737-8.716-4.777-16.09-9.063-22.126c-10.35-14.58-28.73-23.446-59.687-24.594l.688-18.656zm110 139.188c-11.59-.084-23.672 4.737-33.938 14l12.53 13.875c10.593-9.557 20.598-10.993 28.69-7.75c3.54 1.418 6.98 3.91 9.936 7.625l-13.312 7.718l13.844 24.03c-20.225 22.402-24.71 56.225-8.813 83.783c19.73 34.204 63.168 45.872 97.344 26.124s46.105-63.39 26.374-97.594c-15.048-26.09-43.99-39.087-72.063-35.03l-14.75-25.564l-12.405 7.188c-5.072-7.207-11.6-12.585-19.188-15.625a38.7 38.7 0 0 0-11.937-2.69a41 41 0 0 0-2.313-.092z"]];ICON.canB=gi("canB");
GIC.flaA=["#ff7a2a",["M312.344 16.813c5.096 53.015-76.687 71.94 3.812 131c-21.002-67.855 39.96-80.94-3.812-131m-173.47 43.124c2.864 58.907-7.995 100.984-34.093 136.97l-.5.28c1.42-28.968-14.337-52.78-32.093-75.906c2.882 39.21-3.964 78.4-20.156 117.564c-20.79 23.86-32.718 51.704-32.718 81.437c0 88.458 105.59 160.158 235.875 160.158s235.907-71.7 235.907-160.157c0-10.08-1.377-19.935-4-29.5c-6.37-30.335-7.76-49.572-.313-59.155c12.078-15.54 11.654-39.39-2.405-62.406c-7.558 48.062-39.085 30.124-63.063-53.72c-27.96 94.983-72.27-4.392-58.406-53.156c-26.26 21.598-29.623 69.962-28.22 107.125a317 317 0 0 0-17.436-3.75c-44.64-15.223-78.633-56.624-62.375-86.814c-22.038 10.264-24.77 32.17-16.375 57.22c19.214 57.337-56.703-10.13-53.72-56.064l-17.093 72.688c-.154-34.474-5.844-73.924-28.812-92.813zM255.19 197c109.056 0 197.468 60.017 197.468 134.063c0 22.193-7.938 43.127-22 61.562c-15.436 6.877-24-22.344-25.53-41.47c-16.12 20.592-.576 58.922-17.407 75.064c-2.128-10.244-11.962-22.962-25.345-30.75c2.11 22.203-4.025 43.33-29.72 58.936c-31.15 5.69-44.428-28.71-49.56-54.22c-4.033 33.512-16.028 58.988-49.97 64.095a285 285 0 0 1-12.094-1.155c-30.51-18.392-20.632-49.433-24.25-78.594c-2.93 29.505-24.438 65.4-39 56.158c-25.677-16.295 10.893-33.548-9.53-63.657c-2.415 30.193-21.75 31.483-42.03 29.876c.94-14.196 1.723-28.353-2.75-41.25c-9.138 7.68-18.04 15.838-34.564 9.938c-7.223-13.934-11.156-28.92-11.156-44.53C57.75 257.017 146.13 197 255.188 197z"]];ICON.flaA=gi("flaA");
GIC.flaB=["#6ab8ff",["M166 121c0 90 90 105 90 180c0 30-30 75-75 75s-75-45-45-120c-45 30-60 60-60 90c0 75 75 150 180 150s180-45 180-135c.67-133.125-153.4-177.596-195-240c-30-45-15-75 15-105c-60 15-90 57-90 105"]];ICON.flaB=gi("flaB");
GIC.tesA=["#9ff8ff",["M386.97 17.688c-.678 24.347-8.144 49.282-22.19 71.843c-37.465 60.192-112.748 86.84-181.874 69.907c5.208-2.31 10.233-4.83 15.03-7.593c39.057-22.5 57.284-55.454 54.314-91.688c-7.388 21.814-24.62 41.314-50.22 56.063c-48.047 27.68-118.01 31.687-187.468 16.936v37.375c41.04 8.176 82.086 9.6 118.563 3.47c.365.25.726.503 1.094.75l.093-.03l3.28 2.124c32.687 21.385 79.955 25.336 123.75 16.28c43.797-9.054 83.514-31.274 101.126-57.343l4-5.905l6.75 2.28c39.1 13.354 75.938 17.096 119.06 14.94c.718-.056 1.442-.098 2.158-.157v-39.125c-36.865 3.595-75.212.762-111.407-9.032c9.5-26.66 10.5-54.67 3.94-81.093zM323.75 191.28c-17.796 9.052-37.843 15.86-58.625 20.157c-31.336 6.48-64.594 7.087-94.688-.53L251.28 305l-93.06 20.375L457.874 495.97L348.53 319.936l58.064-14.968l-82.844-113.69z"]];ICON.tesA=gi("tesA");
GIC.tesB=["#d0a0ff",["M19.5 18.625v37.78l64.313 64.314l33.437-33.44l-68.656-68.655H19.5zm55.53 0l55.44 55.438l13.218-13.25L101.5 18.624H75.03zM176.438 54.5L52.876 178.063L89.53 214.72L213.126 91.124zM19.5 82.844v23.625l39.28 39.28l11.814-11.813zm187.28 41.062l-84.905 84.906l24.344 24.375l84.905-84.937zm125.345 27.406a24.73 24.73 0 0 0-17.563 7.282c-9.713 9.717-9.713 25.47 0 35.187c9.714 9.718 25.444 9.718 35.157 0s9.712-25.47 0-35.186c-4.858-4.86-11.23-7.28-17.595-7.28zm-87.844 10.25l-16.78 16.782c.252-.004.498-.03.75-.03c13.752 0 27.486 5.262 38.03 15.81c21.093 21.1 21.096 55.055 0 76.157c-21.09 21.1-55 21.1-76.092 0l-.5-.53c-10.39-10.67-15.5-24.498-15.313-38.28l-16.78 16.78c2.906 12.924 9.352 25.194 19.374 35.22c.235.235.48.454.718.686c.136.156.267.315.406.47c-8.723 9.11-8.618 23.566.344 32.53c9.082 9.086 23.823 9.086 32.906 0a23.2 23.2 0 0 0 4.75-6.844c22.125 7.47 43.827 4.068 73.687 12.5l29.783 29.782c-3.636 6.71-2.64 15.265 3.03 20.937s14.23 6.67 20.938 3.033L462.94 495.969h32.03V467L323.157 295.187c-5.594-15.51-7.705-28.616-9.406-40.656c6.178 2.096 13.263.677 18.188-4.25c6.91-6.912 6.91-18.118 0-25.03c-6.542-6.544-16.924-6.847-23.875-1c-3.867-12.71-10.74-25.536-25.188-40.406a55 55 0 0 0-5.22-4.688c-9.666-9.018-21.237-14.86-33.374-17.594zM357.063 262.22c-3.525 0-7.028 1.34-9.718 4.03c-5.38 5.382-5.38 14.118 0 19.5s14.09 5.382 19.47 0s5.378-14.118-.002-19.5a13.75 13.75 0 0 0-9.75-4.03m-129.468 73.09a13.74 13.74 0 0 0-9.75 4.032c-5.38 5.38-5.38 14.087 0 19.47c5.38 5.38 14.12 5.38 19.5-.002s5.38-14.087 0-19.468a13.75 13.75 0 0 0-9.75-4.03z"]];ICON.tesB=gi("tesB");
GIC.balA=["#f0d29a",["m257.313 15.688l-50.375 87.53l28.156-8.53l22.28-38.72l22.407 38.782l28.126 8.47zm-138.938 77.75l18.5 99.28l14.156-22.093L141.595 120l48.97 17.313l23.124-10.157l-95.313-33.72zm278.72 0l-95.314 33.718l23.876 10.5L375.562 120l-9.812 52.688l12.844 20.03l18.5-99.28zm-139.72 2.03l-9.344 2.844v104.47l9.69 11.343l9-10.5V98.28l-9.345-2.81zm81.22 52.032l-54.345 63.688l.344.28l-14.563 17l12.033 14.063l71.093-83.343l-4.75-7.375zm-161.25.53l-8.595 3.782l-5.47 8.532l255.5 299.469L433 447.688l-8.094-9.47l22.688-10.03l11.47-5.063l-8.158-9.53l-44.125-51.783l-2.31-2.718l-3.564-.47l-49.562-6.655l-174-203.94zm56.06 123.22l-62.218 72.688l-.125-.094l-6.625 7.75l-49.718 6.687l-3.564.47l-2.312 2.72l-44.28 51.936l-8.158 9.563l11.5 5.06l22.75 10.064l-8.187 9.594l14.218 12.156L245.594 285.28l-12.188-14.03zm24.376 28.125l-9.75 11.28v178.75h18.69v-15.092l24.874 7.437l12.03 3.594v-87l-2.374-2.656l-34.53-38.47v-47.5zm-111.5 73.5l-42.936 50.375L86.906 416l33.844-39.688l25.53-3.437zm223.22.375l25.406 3.438l33.656 39.468l-16.312 7.22zm-140.03 4.375l-16.064 18.094l-2.344 2.655v87.031l12.063-3.656l6.344-1.906v-102.22zm37.25 7.563l18.217 20.312v54.75l-18.218-5.438v-69.625zm-87.75 5.406l-64.564 74.687l3.5 5.44l6.813 10.592l8.155-9.593l44.28-51.94l2.314-2.686l-.064-3.563l-.437-22.936zm157.905.156l-.438 22.97l-.093 3.53l2.312 2.72l44.125 51.75l8.19 9.592l6.78-10.625l3.53-5.5z"]];ICON.balA=gi("balA");
GIC.balB=["#e0e6ee",["M18.094 18.156V31.75l6.78 6.813a33.03 33.03 0 0 0-4.186 16.124C20.688 72.98 35.706 88 54 88c5.832 0 11.34-1.515 16.125-4.188l14.25 14.25a33 33 0 0 0-4.188 16.126c0 18.293 15.02 33.312 33.313 33.312c5.83 0 11.336-1.517 16.125-4.188l13.78 13.75a33 33 0 0 0-4.186 16.125c0 18.294 15.017 33.344 33.31 33.344c5.834 0 11.34-1.54 16.126-4.218l14.75 14.782a33.04 33.04 0 0 0-4.187 16.125c0 18.292 15.017 33.31 33.31 33.31c5.83 0 11.337-1.516 16.126-4.186l14.906 14.906c-16.72 11.7-38.614 12.733-56.28 3.156c34.39 49.475 187.846 52.137 28.687 137.094l259.5 78.813l-78.845-259.47c-84.275 157.888-87.562 8.106-135.906-27.874c8.852 17.46 7.534 38.734-3.94 55.06l-14.967-14.967a33 33 0 0 0 4.062-15.844c0-18.294-15.05-33.345-33.344-33.345a33 33 0 0 0-15.843 4.063l-14.875-14.907a33 33 0 0 0 4.032-15.843c0-18.293-15.02-33.312-33.313-33.312a33 33 0 0 0-15.843 4.03l-13.906-13.874a33 33 0 0 0 4.064-15.843c0-18.293-15.05-33.312-33.344-33.312a33 33 0 0 0-15.844 4.03L83.28 70.532a33 33 0 0 0 4.032-15.843c0-18.293-15.018-33.343-33.312-33.343a33 33 0 0 0-15.844 4.062l-7.25-7.25H18.094zM54 40.03c8.194 0 14.625 6.464 14.625 14.657c0 8.194-6.432 14.626-14.625 14.626c-8.194 0-14.625-6.432-14.625-14.626S45.805 40.031 54 40.031zm59.5 59.532c8.194 0 14.656 6.432 14.656 14.626s-6.463 14.624-14.656 14.624s-14.625-6.43-14.625-14.625c0-8.193 6.43-14.624 14.625-14.624zm59.03 59c8.196 0 14.626 6.432 14.626 14.625c0 8.194-6.432 14.657-14.625 14.657s-14.624-6.463-14.624-14.656s6.43-14.625 14.625-14.625zm60 60c8.196 0 14.657 6.463 14.657 14.657c0 8.192-6.463 14.624-14.656 14.624s-14.624-6.432-14.624-14.625c0-8.195 6.43-14.657 14.625-14.657zm174.22 80.657l37.344 122.686l-95.03-95.03c29.376 7.006 50.25-4.847 57.686-27.657zm-81 50.78l95.313 95.313l-122.938-37.47c22.854-7.453 34.712-28.386 27.625-57.843"]];ICON.balB=gi("balB");
GIC.gelA=["#dff6ff",["M308.375 15.094L242.937 36.53l-14.156 67.376l38.814 34.78a115.7 115.7 0 0 0-37.063 2.783l12.157 37.093a77.2 77.2 0 0 0-17.75 5.843l-12.156-37.094a116.8 116.8 0 0 0-31.56 19.657L191.937 116l-51.25-45.938L75.25 91.47l-14.156 67.374l51.25 45.937l49.594-16.218c-6.804 9.87-12.145 20.955-15.688 32.97l38.25 8.062c-.99 2.92-1.85 5.905-2.5 9a78 78 0 0 0-1.375 9.28l-38.25-8.06a115.6 115.6 0 0 0 1.28 37.467L104.5 242.157l-65.438 21.438l-14.156 67.344l51.25 45.968l65.438-21.406l10.844-51.656a117 117 0 0 0 20.968 30.75L199.47 305.5a77.4 77.4 0 0 0 13.874 12.5l-26.03 29.063a115.5 115.5 0 0 0 32.374 17.343l-49.657 16.25l-14.155 67.375l51.25 45.97l65.438-21.438l14.156-67.343l-38.845-34.845a115.6 115.6 0 0 0 37-2.78L272.75 330.56a77.3 77.3 0 0 0 17.78-5.812l12.126 37.03a116.7 116.7 0 0 0 31.656-19.75l-10.75 51.064l51.282 45.937l65.406-21.405l14.156-67.375l-51.25-45.938l-49.72 16.282a115.5 115.5 0 0 0 15.783-33.063l-38.126-8.03c.99-2.92 1.85-5.938 2.5-9.03c.65-3.1 1.074-6.175 1.344-9.25l38.125 8.03a115.7 115.7 0 0 0-1.313-37.5l39.28 35.188L476.44 245.5l14.187-67.344l-51.28-45.97l-65.408 21.408l-10.875 51.687a116.8 116.8 0 0 0-21.03-30.81l-26 29.03a77.5 77.5 0 0 0-13.938-12.5l26.03-29.03a115.6 115.6 0 0 0-32.312-17.282l49.657-16.25l14.155-67.375zm-64 189.375l49.906 13.374l13.376 49.906l-36.53 36.53l-49.907-13.374L207.843 241l36.53-36.53z"]];ICON.gelA=gi("gelA");
GIC.gelB=["#8fe8ff",["m253.8 15.56l-79.9 84.11l2.3 58.83l50.6 36.2l31.9 182l10.8-26.9l11.8-235.4l18.7 1l-9.1 181l28.3-70.8l8.2-108l.9-17.93zm139 50.57l-46.6 50.77l-3.9 51.1l10.6-26.2l30.4-13.7c3.2-20.6 6.3-41.3 9.5-61.97m60.3 51.17l-85.7 38.4l-102.6 255.9l14.6 83.3h7.8l147.6-293.1l16.7 8.4l-143.4 284.7h24.4l146.6-291.8zm-340.2 18.9l-54.11 99.1l69.11 259.6h93.6l-51.1-274.8l18.3-3.4l51.8 278.2h19.9l-50.7-289.4zm358.3 260.4l-65.8-5.2l-49.8 99.2l69.8-36.7zm-435.96-28l42.47 126.7h30.99L80.6 389.9z"]];ICON.gelB=gi("gelB");
GIC.morA=["#ffcf7a",["M17.34 17.38v34.08C37.24 85.91 61.4 120.5 95.03 151c6.97 24.6 23.57 43.7 46.27 53.9c-5.9-8.2-9.4-18.1-9.6-30.1c12 .1 21.9 3.7 30.1 9.6c-10.1-22.5-28.7-39-52.9-46c-40.28-36.2-66.64-78.82-89.03-121.02zm26.96 0C98.65 32.32 173.5 71.74 240.5 124.5l16.3-11.6C205.6 71.81 149.6 38.58 99.97 17.38zm110.1 0c28.4 8.14 52.8 19.57 75.3 32.83c13 21.96 34.1 36.14 58.6 40.15c-7.8-6.38-13.7-15.05-17-26.58c11.7-2.98 22.1-2.09 31.5 1.46c-15.5-19.08-37.8-30.23-63-30.76c-10.3-6.07-21-11.82-32.3-17.1zm171.3 4.96L321 71.62c-6.1 10.46-12.1 20.92-18.2 31.38c-14.6 11.2-26.3 18.7-40.6 29l39.6 22.8h.1l38.3-13.9c37.3 28.7 84.7 43.6 133.5 39.8c-21.2-44.6-57.8-78.2-101.5-96.03l-7-39.5zM194.9 148.8l-17.2 46.4c-8.6 8.4-17.2 17.1-25.7 25.7c-14.9 5.8-31.2 11.8-46.6 17.5l32.3 32.3l40.6-3.5c28.6 37.3 70.5 64 118.6 72.9c-8.9-48.5-35.6-90.5-73.1-119l3.4-40zm123.3 20l-18.2 6.6c17.1 17.7 33.5 38.1 44.3 52.6c1.1 24.4 12.1 46.1 30.6 61.3c-3.5-9.5-4.3-19.9-1.4-31.6c11.6 3.3 20.2 9.3 26.6 17.1c-4.1-25.4-19-47-42.3-59.9c-12-15.9-25.3-31.3-39.6-46.1M17.34 247.2v49.7c14.05 24.6 33.51 44.5 56.99 61c12.88 23.6 34.67 38.8 60.27 43c-7.8-6.4-13.8-15.1-17.1-26.6c11.7-3 22.2-2.1 31.6 1.5c-15-18.5-36.3-29.5-60.47-30.7c-35.62-23.9-60.18-54.2-71.29-97.9M441.3 249l-28.7 40.4c-10.5 6-20.9 12.1-31.4 18.1c-16.1 1.9-33.2 3.3-49.6 4.8l22.9 39.6l40.1 7.1c17.9 43.5 51.5 80.1 95.7 101.2c4-49.2-10.9-96.7-39.9-133.9l13.7-37.7zm-269.4 83.9l-4.6 49.3c-6.1 10.3-12.2 20.9-18.2 31.4c-13 9.6-27 19.4-40.5 28.9l39.6 22.9l38.3-13.9c37.3 28.7 84.6 43.6 133.4 39.8c-21.1-44.7-57.7-78.3-101.4-96.1l-7-39.5z"]];ICON.morA=gi("morA");
GIC.morB=["#ff6a3a",["M108.938 32.188c-16.757.062-32.684 5.93-45.907 15.375c-33.85 24.18-50.405 74.845-18.686 117.968C69.32 199.486 58.5 243.86 32.656 268.907L45.5 282.344c31.974-30.99 45.087-85.642 14-127.906c-25.943-35.27-12.438-72.78 14.03-91.688c13.236-9.452 29.788-13.753 46.126-10.53c15.666 3.088 31.67 13.164 46.063 34.593l-59.095 34.218l24.125 41.876c-49.458 63.36-58.507 153.055-15.906 227.063c55.97 97.234 179.88 130.564 276.75 74.468s130.002-180.39 74.03-277.625c-42.52-73.87-124.233-110.863-203.53-99.782L237.906 45l-56.03 32.47c-16.75-25.338-37.47-39.752-58.688-43.94a72.4 72.4 0 0 0-14.25-1.342m147.625 95.03c93.497 43.5 111.52 101.61 74.718 169.25c33.92-18.19 48.58-45.006 34.314-83.968c32.75 21.997 50.043 65.77 49.312 113c-.972 62.85-33.36 102.228-74.562 119.03c8.57-13.104 13.687-29.526 13.687-47.374c0-40.277-25.984-73.374-59.217-77.156c13.385 8.105 22.312 22.803 22.312 39.594c0 25.546-20.703 46.25-46.25 46.25c-21.17 0-39.004-14.218-44.5-33.625a90.3 90.3 0 0 0-3.5 24.936c0 16.41 4.325 31.624 11.688 44.157c-39.222-18.57-69.606-57.46-70.875-115.813c-.993-45.67 16.568-75.766 56.718-97.75c-15.158 28.373-9.246 61.335 6.906 75.125c-10.62-69.398 94.788-106.956 29.25-175.594v-.06z"]];ICON.morB=gi("morB");
ACHI.spec3=ICON.balA;
ACHI.hard1=gi('skull');for(const k of['w5','w6','w7','w8'])if(!ACHI[k])ACHI[k]=ACHI.w4||ACHI.w1;ACHI.day3=gi('train');ICON.loco=ACHI.day3;
ICON.wcof=gi('gold');ICON.wcargo=gi('loot');ACHI.wmod3=ICON.wcof;
/* ---------- retratos 3D dos inimigos para as janelas ---------- */
const PORT={};let _pr=null;
function enemyPortrait(t){if(PORT[t])return PORT[t];if(!renderer||!ETYPES[t])return'';
 try{if(!_pr){const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff2dc,0x6a5440,.95));const d=new THREE.DirectionalLight(0xffffff,.85);d.position.set(4,6,5);sc.add(d,d.target);
   const r2=new THREE.DirectionalLight(0xffd9a0,.35);r2.position.set(-5,2,-4);sc.add(r2);
   _pr={sc,cam:new THREE.OrthographicCamera(-1,1,1,-1,.1,80),rt:new THREE.WebGLRenderTarget(256,256,{samples:4}),buf:new Uint8Array(256*256*4)}}
  const {sc,cam,rt,buf}=_pr,m=buildEnemyModel(t),root=m.root;sc.add(root);root.rotation.set(0,0,0);
  if(m.sk&&typeof poseSk==='function'){const e={type:t,d:ETYPES[t],m,state:'att',t:.4,ph:1.1,swing:0,atkT:.6,hurtT:0,stun:0,frz:0,wind:0,vx:0,vz:0,dieT:0};try{poseSk(e,.016)}catch(err){}}
  if(m.gl)glPose(m);if(m.mound)m.mound.visible=false;
  root.updateMatrixWorld(true);const bx=m.gl?glBox(root):new THREE.Box3().setFromObject(root),c=bx.getCenter(new THREE.Vector3()),sz=bx.getSize(new THREE.Vector3());
  const h=Math.max(sz.y,sz.x*.75,sz.z*.75)*.54+.06;cam.left=-h;cam.right=h;cam.top=h;cam.bottom=-h;cam.updateProjectionMatrix();
  cam.position.set(c.x+6,c.y+2.6,c.z+7.5);cam.lookAt(c.x,c.y,c.z);
  const cl=ENVU.uCloud.value,lt=ENVU.uLit.value;ENVU.uCloud.value=0;ENVU.uLit.value=1;const cc=renderer.getClearColor(new THREE.Color()),ca=renderer.getClearAlpha();
  renderer.setRenderTarget(rt);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(sc,cam);renderer.readRenderTargetPixels(rt,0,0,256,256,buf);
  renderer.setRenderTarget(null);renderer.setClearColor(cc,ca);ENVU.uCloud.value=cl;ENVU.uLit.value=lt;sc.remove(root);
  const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d'),im=x.createImageData(256,256);
  for(let y=0;y<256;y++)im.data.set(buf.subarray((255-y)*1024,(256-y)*1024),y*1024);x.putImageData(im,0,0);
  return PORT[t]=cv.toDataURL()}catch(err){return''}}
const porImg=(t,cls='')=>{const u=enemyPortrait(t);return u?`<img class="pimg ${cls}" src="${u}" alt="">`:''};
/* ================= progressão: pepitas, oficina, pinturas, conquistas, expedição ================= */
const PROFK='fimdalinha.prof.v1';
const ST0={kills:0,dynK:0,boss:0,elite:0,runs:0,maxDist:0,maxLeg:0,pepTot:0};
const PROF=(()=>{let p=null;try{p=JSON.parse(localStorage.getItem(PROFK))}catch(e){}p=p||{};
 return Object.assign({},p,{pep:p.pep||0,up:p.up||{},skin:p.skin||'classic',skins:p.skins||['classic'],ach:p.ach||{},st:Object.assign({},ST0,p.st||{}),tut:p.tut||0})})();
function profSave(){try{localStorage.setItem(PROFK,JSON.stringify(PROF))}catch(e){}}
const PU=k=>PROF.up[k]||0;
const UPG={
 hp:{name:'Caldeira reforçada',desc:'+8% de vida máxima do carrinho',max:5,cost:[12,24,40,60,90]},
 dmg:{name:'Pólvora fina',desc:'+5% de dano de todas as torres',max:5,cost:[15,30,50,75,110]},
 rate:{name:'Engrenagens',desc:'Torres atiram 4% mais rápido',max:5,cost:[15,30,50,75,110]},
 gold:{name:'Cofre de partida',desc:'+35 de ouro no começo de cada viagem',max:5,cost:[10,20,34,52,76]},
 loot:{name:'Faro de ouro',desc:'+6% de ouro de inimigos e estações',max:4,cost:[14,28,46,70]},
 dyn:{name:'Paiol',desc:'+1 dinamite e +12% de dano da explosão',max:3,cost:[16,34,60]},
 tool:{name:'Oficina de campo',desc:'Ferramentas recarregam 8% mais rápido',max:3,cost:[18,36,62]},
 rep:{name:'Remendos',desc:'Cada estação conserta +5% da vida',max:3,cost:[12,26,44]},
 disc:{name:'Contatos na ferrovia',desc:'Torres e melhorias 4% mais baratas',max:3,cost:[18,36,60]},
 beam:{name:'Holofote giratório',desc:'Facho que gira e marca inimigos no escuro (nível 1 desbloqueia; mais níveis: maior, mais rápido)',max:3,cost:[25,45,75]}};
/* cores: caldeira, frisos, cabine, faixa da cabine, teto, metal claro */
const SKINS=[
 {id:'classic',name:'Clássica',c:['#d9483b','#c43c32','#2f78a8','#245e86','#8a5a34','#f0b93a'],cost:0},
 {id:'emerald',name:'Esmeralda',c:['#3f9a5a','#2f7a46','#efe0b8','#c9b88a','#5a3a26','#f0b93a'],cost:35},
 {id:'night',name:'Meia-noite',c:['#2b3550','#1e2740','#8a5ac8','#5a3490','#2a2a36','#c8d0e0'],cost:60},
 {id:'royal',name:'Real',c:['#7a2f9a','#4a1a66','#f0b93a','#c8901a','#3a1a4a','#ffe9a0'],cost:90},
 {id:'ice',name:'Geada',c:['#a8d8f0','#6aa8d0','#f4f8fc','#c8dcea','#4a6a8a','#e0f0ff'],ach:'w3'},
 {id:'lava',name:'Brasa',c:['#3a2e32','#1a1416','#ff6a2a','#c83a1a','#2a2024','#ffb84a'],ach:'leg5'},
 {id:'gold',name:'Ouro maciço',c:['#f0b93a','#c8901a','#5a3a1e','#3a2416','#6b4426','#fff1a0'],ach:'all'}];
const skinC=()=>(SKINS.find(s=>s.id===PROF.skin)||SKINS[0]).c;
const ACH=[
 {id:'w1',name:'Primeira entrega',desc:'Conclua o Vale Dourado',pep:10},
 {id:'w2',name:'Poeira vermelha',desc:'Conclua o Desfiladeiro Rubro',pep:12},
 {id:'w3',name:'Trilho congelado',desc:'Conclua os Picos Gelados (libera a pintura Geada)',pep:14},
 {id:'w4',name:'Coração de ferro',desc:'Conclua o Coração da Montanha',pep:16},
 {id:'w5',name:'Luz no brejo',desc:'Conclua o Pântano Assombrado',pep:18},
 {id:'w6',name:'Mar de ferro',desc:'Conclua a Costa dos Naufrágios',pep:20},
 {id:'w7',name:'Engrenagem mestra',desc:'Conclua a Cidade das Engrenagens',pep:22},
 {id:'w8',name:'O fim da linha',desc:'Chegue ao Fim da Linha',pep:40},
 {id:'all',name:'Fim da linha',desc:'Conclua os quatro primeiros mundos (libera Ouro maciço)',pep:30},
 {id:'s3',name:'Viagem perfeita',desc:'Ganhe as 9 estrelas de um mundo',pep:12},
 {id:'s12',name:'Constelação',desc:'Junte 30 estrelas',pep:40},
 {id:'nohit',name:'Sem um arranhão',desc:'Chegue a uma estação sem levar dano',pep:10},
 {id:'rich',name:'Cofre cheio',desc:'Tenha 1.500 de ouro de uma vez',pep:12},
 {id:'full3',name:'Fortaleza sobre trilhos',desc:'Tenha 5 torres no nível 3',pep:20},
 {id:'hard1',name:'Mestre dos trilhos',desc:'Vença um mundo no Difícil',pep:30},
 {id:'day3',name:'Freguês do trilho',desc:'Complete 3 desafios do dia',pep:25},
 {id:'wmod3',name:'Comboio completo',desc:'Tenha 3 vagões especiais diferentes ao mesmo tempo',pep:20},
 {id:'spec3',name:'Especialista',desc:'Tenha 3 torres especializadas ao mesmo tempo',pep:25},
 {id:'k500',name:'Limpa-trilhos',desc:'Derrote 500 inimigos',pep:12},
 {id:'k3000',name:'Lenda da ferrovia',desc:'Derrote 3.000 inimigos',pep:35},
 {id:'dyn50',name:'Mãos de pavio',desc:'Derrote 50 inimigos com dinamite',pep:15},
 {id:'elite10',name:'Caçador de elite',desc:'Derrote 10 inimigos de elite',pep:15},
 {id:'boss5',name:'Quebra-coroas',desc:'Derrote 5 chefes',pep:20},
 {id:'leg1',name:'Desbravador',desc:'Complete um trecho da Expedição',pep:12},
 {id:'d5k',name:'Longa jornada',desc:'Percorra 5.000 m em uma Expedição',pep:25},
 {id:'leg5',name:'Além do mapa',desc:'Chegue ao trecho 5 da Expedição (libera Brasa)',pep:40}];
const PEPI='<svg class="pepi" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 12 6 5l6-2 5 4 1 6-5 4-7-1z" fill="#ffd03a" stroke="#7a4a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 7l3-1.4 2.5 2" fill="none" stroke="#fff6c0" stroke-width="1.4" stroke-linecap="round"/></svg>';
const pep=n=>`<span class="pep">${PEPI}${n}</span>`;
function pepGive(n,why){n=Math.round(n*(G.daily?1:(DIFF[G.dif??1]||DIFF[1]).pep));if(n<=0)return;PROF.pep+=n;PROF.st.pepTot+=n;G.pepRun=(G.pepRun||0)+n;profSave();if(why)toast(why,'+'+n+' pepitas')}
function achGive(id){if(PROF.ach[id])return;const a=ACH.find(x=>x.id===id);if(!a)return;PROF.ach[id]=Date.now();PROF.pep+=a.pep;PROF.st.pepTot+=a.pep;G.pepRun=(G.pepRun||0)+a.pep;
 const sk=SKINS.find(s=>s.ach===id);if(sk&&!PROF.skins.includes(sk.id))PROF.skins.push(sk.id);profSave();toast('Conquista: '+a.name,'+'+a.pep+' pepitas'+(sk?' · pintura '+sk.name:''),1,ACHI[id]);sfx('record')}
function achCheck(){const s=PROF.st,rec=loadRec(),w=rec.w||[];
 for(let i=0;i<WORLDS.length;i++)if(w[i]&&w[i].done)achGive('w'+(i+1));if([0,1,2,3].every(i=>w[i]&&w[i].done))achGive('all');
 {const rc=loadRec();if(WORLDS.some((x,i)=>ctStarsW(rc,i)>=9))achGive('s3');if(ctStarsAll(rc)>=30)achGive('s12')}
 if(s.kills>=500)achGive('k500');if(s.kills>=3000)achGive('k3000');if(s.dynK>=50)achGive('dyn50');if(s.elite>=10)achGive('elite10');if(s.boss>=5)achGive('boss5');
 if(s.maxLeg>=1)achGive('leg1');if(s.maxLeg>=4)achGive('leg5');if(s.maxDist>=5000)achGive('d5k');
 if(G.state==='play'||G.state==='station'){if(G.gold>=1500)achGive('rich');if(G.slots.filter(sl=>sl.tur&&sl.tur.lvl>=3).length>=5)achGive('full3')}}
/* avisos curtos no canto (conquistas e pepitas) */
let _toastN=0;function toast(t,s,big,ic){const box=$('toasts');if(!box)return;const d=document.createElement('div');d.className='toast'+(big?' big':'');d.innerHTML=`${ic?'<span class="ti2">'+ic+'</span>':PEPI}<div><b>${t}</b><small>${s||''}</small></div>`;
 box.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));setTimeout(()=>{d.classList.remove('on');setTimeout(()=>d.remove(),400)},big?3600:2400);while(box.children.length>3)box.firstChild.remove()}

/* ---------- oficina (tela) ---------- */
let ofcTab='up';
function showOfc(){$('title').classList.add('hidden');ofcTab='up';renderOfc();$('ofc').classList.remove('hidden')}
function renderOfc(){$('pepTxt').innerHTML=pep(PROF.pep);[...$('otabs').children].forEach(b=>b.classList.toggle('on',b.dataset.o===ofcTab));let h='';
 if(ofcTab==='up')h=`<p class="ohint">Melhorias permanentes valem para todas as viagens, nos mundos e na Expedição.</p><div class="ogrid">`+Object.keys(UPG).map(k=>{const u=UPG[k],lv=PU(k),mx=lv>=u.max,c=mx?0:u.cost[lv];
  return`<button class="ocard" data-a="up" data-k="${k}" ${mx||PROF.pep<c?'disabled':''}><span class="otop"><span class="oi">${UPGI[k]}</span><b>${u.name}</b></span><small>${u.desc}</small><span class="lvp">${[...Array(u.max)].map((_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}</span><span class="pr">${mx?'Completo':pep(c)}</span></button>`}).join('')+'</div>';
 else if(ofcTab==='skin')h=`<p class="ohint">Pinte a sua locomotiva. Algumas pinturas só saem com conquistas.</p><div class="ogrid">`+SKINS.map(s=>{const own=PROF.skins.includes(s.id),on=PROF.skin===s.id;const sw=s.c.slice(0,3).map(c=>`<i style="background:${c}"></i>`).join('');
  const a=s.ach&&ACH.find(x=>x.id===s.ach);return`<button class="ocard skin${on?' sel':''}" data-a="skin" data-k="${s.id}" ${!own&&(a||s.lv||PROF.pep<s.cost)?'disabled':''}><span class="sw">${sw}</span><b>${s.name}</b><span class="pr">${on?'Em uso':own?'Usar':a?'Conquista: '+a.name:s.lv?'Patente nível '+s.lv:pep(s.cost)}</span></button>`}).join('')+'</div>';
 else{const n=ACH.filter(a=>PROF.ach[a.id]).length;h=`<p class="ohint">${n} de ${ACH.length} conquistas · ${PROF.st.kills} inimigos derrotados · recorde na Expedição: ${Math.round(PROF.st.maxDist)} m</p><div class="alist">`+ACH.map(a=>`<div class="ach${PROF.ach[a.id]?' got':''}"><span class="ai">${ACHI[a.id]||''}${PROF.ach[a.id]?'<i class="ck">✓</i>':''}</span><div><b>${a.name}</b><small>${a.desc}</small></div>${pep(a.pep)}</div>`).join('')+'</div>'}
 $('obody').innerHTML=h}
function ofcClick(e){const b=e.target.closest('[data-a],[data-o]');if(!b||b.disabled)return;auInit();
 if(b.dataset.o){ofcTab=b.dataset.o;sfx('tab');renderOfc();return}
 const k=b.dataset.k;if(b.dataset.a==='up'){const u=UPG[k],lv=PU(k);if(lv<u.max&&PROF.pep>=u.cost[lv]){PROF.pep-=u.cost[lv];PROF.up[k]=lv+1;profSave();sfx('buy');sfx('upg');sfx('star')}}
 else if(b.dataset.a==='skin'){const s=SKINS.find(x=>x.id===k);if(!PROF.skins.includes(k)){if(s.ach||s.lv||PROF.pep<s.cost)return;PROF.pep-=s.cost;PROF.skins.push(k)}PROF.skin=k;profSave();sfx('buy');
  if(G.state==='title'){rebuildTrain([null,['gat',1],null])}}
 renderOfc()}

/* ---------- expedição infinita ---------- */
const ENDN1=[['Pedra',1],['Vale',0],['Ponte',1],['Morro',0],['Rio',0],['Serra',1],['Poço',0],['Forte',0],['Campo',0],['Passo',0],['Lago',0],['Gruta',1],['Toca',1],['Arco',0],['Mesa',1],['Pico',0],['Posto',0],['Vila',1]],
 ENDN2=[['Alto','Alta'],['Fundo','Funda'],['Velho','Velha'],['Novo','Nova'],['Seco','Seca'],['Azul','Azul'],['Rubro','Rubra'],['Branco','Branca'],['do Vento'],['das Cinzas'],['do Corvo'],['da Lua'],['do Sol'],['Torto','Torta'],['Quieto','Quieta'],['Bravo','Brava'],['de Ferro'],['Perdido','Perdida']];
function hrand(s){s=(s^61)^(s>>>16);s=s+(s<<3)|0;s=s^(s>>>4);s=Math.imul(s,0x27d4eb2d);s=s^(s>>>15);return(s>>>0)/4294967296}
function endBase(leg,seed){const th=leg<WORLDS.length?leg:Math.floor(hrand(seed+leg*31)*WORLDS.length),sd=(seed+leg*7919)%99991+11;
 const names=[],used=new Set();for(let i=0;names.length<6;i++){const a=ENDN1[Math.floor(hrand(sd*31+i*1013)*ENDN1.length)],b=ENDN2[Math.floor(hrand(sd*17+i*7919+77)*ENDN2.length)],n=a[0]+' '+(b[1]&&a[1]?b[1]:b[0]);if(!used.has(n)||i>40){used.add(n);names.push(n)}}
 return{th,sd,names}}
/* cada trecho começa onde o anterior terminou: mesmo nome, mesmo bioma, mesmo tipo de estação */
function endWorld(leg,seed){const e=endBase(leg,seed),base=WORLDS[e.th];const w={...base,key:'E'+seed+'_'+leg,seed:e.sd,twist:base.twist+(hrand(e.sd+3)-.5)*.12,names:e.names,theme:e.th,name:'Expedição · trecho '+(leg+1)};
 if(leg>0){const p=endBase(leg-1,seed),pw=WORLDS[p.th];w.names=[p.names[5],...e.names.slice(1)];w.bio=[pw.end,...base.bio.slice(1)];w.stK=pw.finK}return w}
const endHp=()=>G.end?1+.35*G.end.leg+.06*G.end.leg*G.end.leg:1,endRate=()=>G.end?Math.min(1.8,1+.09*G.end.leg):1,endGold=()=>G.end?1+.08*G.end.leg:1;
const endDist=()=>G.end?G.end.dist0+Math.max(0,G.s-W.st[0]):0;
function newEndCP(){const seed=(Math.random()*90000|0)+1000,cp=newCP(0);cp.gold=START_GOLD[0]+60+35*PU('gold')+perkGold();cp.end={leg:0,seed,dist0:0};return cp}
async function startEndless(){auInit();sfx('click');$('title').classList.add('hidden');PROF.st.runs++;profSave();await startFrom(newEndCP());banner('Expedição infinita','Até onde o trilho vai?')}
function endLegDone(){const E=G.end,leg=E.leg;G.state='win';xpGive(40);taskEv('leg');for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}clearEvents();sfx('bell');musStinger('win');
 const d=endDist();PROF.st.maxDist=Math.max(PROF.st.maxDist,d);PROF.st.maxLeg=Math.max(PROF.st.maxLeg,leg+1);pepGive(8+4*leg);endRecord();achCheck();
 banner('Trecho '+(leg+1)+' concluído!',Math.round(d)+' m percorridos · o trilho continua…');
 const cp=snapshot();cp.ns=0;cp.end={leg:leg+1,seed:E.seed,dist0:d};cp.wi=endWorld(leg+1,E.seed).theme;cp.hp=Math.min(G.hp+Math.round(hpMax()*.25),hpMax());cp.pst=0;
 try{localStorage.setItem(SAVEK,JSON.stringify(cp))}catch(e){}
 setTimeout(async()=>{if(G.state!=='win')return;await startFrom(cp);banner('Trecho '+(leg+2),WORLDS[cp.wi].sub)},3200)}
function endRecord(){const rec=loadRec(),r=rec.end||{},d=Math.round(endDist());rkSubmit('end',d);const res={dist:d,leg:G.end.leg,newRec:d>(r.dist||0),prev:r.dist||0};
 rec.end={dist:Math.max(d,r.dist||0),leg:Math.max(G.end.leg+1,r.leg||0),kills:Math.max(G.kills,r.kills||0)};saveRec(rec);PROF.st.maxDist=Math.max(PROF.st.maxDist,d);profSave();return res}

/* ---------- tutorial guiado: pega na mão do jogador ---------- */
const TQ=s=>document.querySelector(s);
const TUT={step:-1,t:0,q:null,key:'',stack:[],at:0};
/* acha o vagão com lugar vazio / com a arma a melhorar */
function tutCarOf(si){return G.cars.findIndex(c=>c.slots.includes(G.slots[si]))}
function tutBuy(type){const nm=TTYPES[type].name;
 if(ringE)return{tx:'Toque no <b>centro do círculo</b> para fechar.',el:TQ('#ring .rc')};
 if(ringI>=0){const sl=G.slots[ringI];if(sl&&!sl.tur){const k=ringItems.findIndex(it=>it.a==='buy'&&it.t===type),pk=ringItems[ringPick];
   if(pk&&pk.a==='buy'&&pk.t===type)return{tx:`Isso! Agora toque em <b>Comprar</b>.`,el:TQ('#rdet .btn')};
   return{tx:`Toque no ícone da arma <b>${nm}</b>.`,el:TQ(`#ring .ri[data-k2="${k}"]`)}}
  return{tx:'Aqui já tem arma. Toque no <b>centro do círculo</b> para voltar.',el:TQ('#ring .rc')}}
 if(selCar>=0){const j=clRows.findIndex(o=>o.i!=null&&!G.slots[o.i].tur);
  if(j>=0)return{tx:'Toque em <b>Lugar vazio</b>.',el:TQ(`#clist .row[data-j="${j}"]`)};
  return{tx:'Este vagão está cheio. Toque em <b>✕</b> para voltar e escolher outro.',el:TQ('#clist [data-cl="close"]')}}
 const si=G.slots.findIndex(s=>!s.tur);if(si<0)return null;const k=tutCarOf(si);
 return{tx:`Toque em <b>${carName(k)}</b>: lá tem um lugar vazio para armas.`,el:TQ(`#stags button[data-car="${k}"]`)}}
function tutUp(){const si=G.slots.findIndex(s=>s.tur&&s.tur.lvl<3);if(si<0)return null;const t=G.slots[si].tur,nm=TTYPES[t.type].name;
 if(ringE)return{tx:'Toque no <b>centro do círculo</b> para fechar.',el:TQ('#ring .rc')};
 if(ringI>=0){const sl=G.slots[ringI];if(sl&&sl.tur&&sl.tur.lvl<3){const k=ringItems.findIndex(it=>it.a==='up'),pk=ringItems[ringPick];
   if(pk&&pk.a==='up')return{tx:'Agora toque em <b>Melhorar</b>.',el:TQ('#rdet .btn')};
   return{tx:'Toque na <b>setinha verde</b> (Melhorar).',el:TQ(`#ring .ri[data-k2="${k}"]`)}}
  return{tx:'Toque no <b>centro do círculo</b> para voltar.',el:TQ('#ring .rc')}}
 if(selCar>=0){const j=clRows.findIndex(o=>o.i!=null&&G.slots[o.i].tur&&G.slots[o.i].tur.lvl<3);
  if(j>=0)return{tx:`Toque em <b>${nm}</b>, na lista.`,el:TQ(`#clist .row[data-j="${j}"]`)};
  return{tx:'Toque em <b>✕</b> para voltar.',el:TQ('#clist [data-cl="close"]')}}
 const k=tutCarOf(si);return{tx:`Toque em <b>${carName(k)}</b>, onde está a sua ${nm}.`,el:TQ(`#stags button[data-car="${k}"]`)}}
function tutGift(c){if(G.gold>=c)return;const d=Math.ceil(c-G.gold);G.gold+=d;toast('A Companhia mandou ouro','+'+d+' de ouro para o treino')}
function tutFoe(){let b=null,bd=1e9;for(const e of G.enemies){if(e.dead||e.d.fly||e.state==='burrow')continue;_v.set(e.x,e.y+.6,e.z).project(camera);if(Math.abs(_v.x)>.85||Math.abs(_v.y)>.8)continue;const d=Math.hypot(_v.x,_v.y);if(d<bd){bd=d;b=e}}return b}
const TUT_MAIN=[
 {on:'station',info:1,tx:()=>'Olá! Eu sou o <b>Tonico</b>, o mecânico. Vou te ensinar tudo, passo a passo. Toque em <b>Continuar</b>.'},
 {on:'station',info:1,tx:()=>'Este é o seu trem. Cada vagão tem <b>lugares para armas</b>, e as armas atiram sozinhas nos bichos.',el:()=>TQ('#stags button.car')},
 {on:'station',done:'buy',buy:'gat'},
 {on:'station',done:'depart',tx:()=>'Pronto, sua metralhadora está no trem! Agora toque em <b>Partir</b>.',el:()=>TQ('#bGo')},
 {on:'play',done:'foe',T:25,tx:()=>'O trem está andando. Os bichos vêm pelos <b>lados do trilho</b> e atacam os vagões. Fique de olho!'},
 {on:'play',done:'dyn',T:30,dyn:1},
 {on:'play',done:'t',T:6,tx:()=>'Boa! Cada bicho derrotado deixa <b>ouro</b>. O seu ouro aparece aqui.',el:()=>TQ('#goldTxt')},
 {on:'play',done:'t',T:6,tx:()=>'Esta barra é a <b>vida do trem</b>. Se ela acabar, você perde o contrato.',el:()=>TQ('#hpBox .bar')},
 {on:'play',done:'t',T:7,tx:()=>'Aqui ficam os <b>objetivos</b> do contrato. Cada um cumprido vale uma estrela.',el:()=>TQ('#objs')},
 {on:'station',info:1,tx:()=>'Chegamos na estação! Aqui você gasta o ouro. Vamos deixar a metralhadora <b>mais forte</b>.'},
 {on:'station',done:'upg',up:1},
 {on:'station',done:'depart',tx:()=>'Metralhadora no <b>nível 2</b>: atira mais forte! Agora é com você. Toque em <b>Partir</b> quando quiser.',el:()=>TQ('#bGo')}];
const TUT_FORK=[
 {on:'play',frz:1,info:1,tx:()=>'<b>Bifurcação!</b> O trilho se divide e você escolhe o caminho. Parei o jogo para explicar.',el:()=>TQ('#fork .ft')},
 {on:'play',frz:1,info:1,tx:()=>'<b>Seguir reto</b> é o caminho normal: mais curto e mais seguro.',el:()=>TQ('#fork button[data-r="0"]')},
 {on:'play',frz:1,info:1,tx:()=>'O <b>desvio</b> é bem mais longo e tem <b>emboscadas</b> de bichos, mas esconde <b>baús com ouro</b>. Vale a pena quando o trem está forte.',el:()=>TQ('#fork button[data-r="1"]')},
 {on:'play',frz:1,done:'forkpick',tx:()=>'Agora escolha: toque num dos dois caminhos. Depois que o jogo voltar, a barrinha mostra o tempo que falta.',el:()=>TQ('#fork .fb')}];
function tutWeapon(t){const T=TTYPES[t];return[
 {on:'station',info:1,ic:t,tx:()=>`<b>Arma nova liberada: ${T.name}!</b> ${T.desc} Vamos colocar uma no trem.`},
 {on:'station',done:'buy',buy:t,alt:()=>`Todos os lugares estão ocupados. Para usar essa arma, engate um <b>vagão novo</b> (no último vagão) ou venda uma arma.`},
 {on:'station',info:1,tx:()=>`Pronto, a nova arma já está no trem! Daqui para frente, ela aparece em todas as estações.`}]}
function tutRun(key,q){if(TUT.q)TUT.stack.push({q:TUT.q,key:TUT.key,step:TUT.step});TUT.q=q;TUT.key=key;TUT.step=0;TUT.t=0;tutShow(1)}
function tutStart(){if(PROF.tut2)return;TUT.stack=[];TUT.q=null;tutRun('main',TUT_MAIN)}
function tutStop(){TUT.q=null;TUT.key='';TUT.stack=[];TUT.step=-1;G.tfreeze=false;document.body.classList.remove('coachOn','coachLow');$('coach').classList.add('hidden');tutPoint(null)}
function tutEnd(){/* botão Pular: encerra tudo */PROF.tut=1;PROF.tut2=1;PROF.taught=PROF.taught||{};PROF.taught.fork=1;for(const k of availT(avW()))PROF.taught['w:'+k]=1;profSave();tutStop()}
function tutFinish(){const k=TUT.key;if(k==='main'){PROF.tut=1;PROF.tut2=1;toast('Tutorial concluído','Ganhe pepitas e gaste na Oficina')}else{PROF.taught=PROF.taught||{};PROF.taught[k]=1}profSave();
 const p=TUT.stack.pop();if(p){TUT.q=p.q;TUT.key=p.key;TUT.step=p.step;TUT.t=0;tutShow(1)}else tutStop()}
function tutNext(){TUT.step++;TUT.t=0;if(TUT.step>=TUT.q.length){tutFinish();return}tutShow(1)}
function tutEv(ev,a){if(ev==='forkpick'&&TUT.key==='fork'){tutFinish();return}if(ev==='fork'&&!(PROF.taught&&PROF.taught.fork)&&G.state==='play'){tutRun('fork',TUT_FORK);return}
 const S=TUT.q&&TUT.q[TUT.step];if(!S||S.done!==ev)return;if(ev==='buy'&&S.buy&&a&&a!==S.buy)return;if(G.state!==S.on&&ev!=='depart')return;tutNext()}
function tutMark(){TUT.dirty=1}
/* mão e foco de luz */
let tutSpot=null,tutHand=null;
function tutPoint(r,dim,circ){if(!tutSpot){tutSpot=document.createElement('div');tutSpot.id='tutSpot';tutHand=document.createElement('div');tutHand.id='tutHand';
  tutHand.innerHTML='<svg viewBox="0 0 64 64"><path d="M26 4c3.5 0 6 2.6 6 6v17l3-1c3-1 6 .5 7 3l1 .2c2.6-.8 5.4.6 6.3 3.2l.4.1c2.6-.7 5.2.8 6 3.3l1.5 5c2 7-.5 14-6 18l-2 1.5V64H25v-3l-11-15c-2-2.8-1.6-6.6 1-8.8 2.6-2.2 6.4-2 8.8.4L20 30V10c0-3.4 2.6-6 6-6z" fill="#fff8ea" stroke="#2a1608" stroke-width="3" stroke-linejoin="round"/><path d="M32 30v10M43 32v8M53 37v6" stroke="#2a1608" stroke-width="2.5" stroke-linecap="round"/></svg>';
  document.body.append(tutSpot,tutHand)}
 if(!r){tutSpot.style.display='none';tutHand.style.display='none';return}
 const pad=circ?0:6,x=r.left-pad,y=r.top-pad,w=r.width+pad*2,h=r.height+pad*2;
 tutSpot.style.display='block';tutSpot.className=(dim?'dim':'')+(circ?' circ':'');Object.assign(tutSpot.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
 const up=y+h+70<innerHeight,hx=clamp(x+w/2,30,innerWidth-30);tutHand.style.display='block';tutHand.className=up?'':'dn';
 tutHand.style.left=(up?hx-19:hx-27)+'px';tutHand.style.top=(up?y+h-6:y-58)+'px'}
/* posição do balão do Tonico: nunca em cima do que ele aponta */
function tutPlace(c,r){const hp=$('hpBox').getBoundingClientRect(),tb=$('topBtns').getBoundingClientRect(),W0=innerWidth,H0=innerHeight;let L,T,Wd,low=false;
 if(W0>H0){L=hp.right+10;Wd=Math.min(560,(tb.width?tb.left:W0)-10-L);T=10;if(Wd<260){L=10;Wd=Math.min(520,W0-20);T=hp.bottom+8}}
 else{L=10;Wd=W0-20;T=Math.max(hp.bottom,tb.bottom)+8}
 if(G.sv){const sb=$('svTop').getBoundingClientRect();if(sb.height&&sb.left<L+Wd&&sb.right>L)T=Math.max(T,sb.bottom+8)}
 const ch=c.offsetHeight||70;if(r&&r.bottom>T-6&&r.top<T+ch+6&&r.right>L&&r.left<L+Wd){low=true;L=10;Wd=Math.min(W0>H0?440:W0-20,W0-20);T=H0-ch-10;if(r.bottom>T-4&&r.top<H0)T=Math.max(10,r.top-ch-14)}
 Object.assign(c.style,{left:L+'px',top:T+'px',width:Wd+'px',bottom:'auto',transform:'none'});document.body.classList.toggle('coachLow',low)}
function tutShow(nw){const c=$('coach');if(nw){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');TUT.dirty=1}}
function tutStep(){const S=TUT.q[TUT.step];let tx='',el=null,dim=false,circ=false,wr=null;
 if(S.buy){tutGift(tCost(S.buy));const b=tutBuy(S.buy);if(b){tx=b.tx;el=b.el;dim=true}else{tx=S.alt?S.alt():'';S._alt=1}}
 else if(S.up){const t=G.slots.find(s=>s.tur&&s.tur.lvl<3);if(t)tutGift(upCost(t.tur.type,t.tur.lvl));const b=tutUp();if(b){tx=b.tx;el=b.el;dim=true}else{tutNext();return null}}
 else if(S.dyn){const e=tutFoe();if(e){_v.set(e.x,e.y+.5,e.z).project(camera);const sx=(_v.x+1)/2*innerWidth,sy=(1-_v.y)/2*innerHeight;wr={left:sx-38,top:sy-38,width:76,height:76,right:sx+38,bottom:sy+38};circ=true;tx='Toque no chão <b>perto deste bicho</b> para jogar <b>dinamite</b>!'}
  else tx='Quando um bicho chegar perto, <b>toque no chão ao lado dele</b> para jogar dinamite.'}
 else{tx=S.tx();el=S.el?S.el():null;dim=S.on==='station'&&!!el||!!S.frz}
 return{tx,el,dim,circ,wr,info:S.info||S._alt}}
function tutTick(dt){const c=$('coach');if(!TUT.q){if(G.state==='station'&&G.ct&&!G.cine&&!G.paused&&!storyBusy){const t=tutNewWeapon();if(t)tutRun('w:'+t,tutWeapon(t))}
  if(!TUT.q){if(!c.classList.contains('hidden')){c.classList.add('hidden');document.body.classList.remove('coachOn','coachLow');tutPoint(null)}G.tfreeze=false;return}}
 const S=TUT.q[TUT.step];if(!S)return;const vis=G.state===S.on&&!G.paused&&!G.cine;G.tfreeze=vis&&!!S.frz;
 if(vis){TUT.t+=dt;if(S.done==='foe'&&G.enemies.some(e=>!e.dead&&!e.d.fly)&&TUT.t>2){tutNext();return}
  if(S.done==='dyn'&&G.dyn<=0&&TUT.t>3){tutNext();return}
  if(S.T&&TUT.t>S.T){tutNext();return}}
 c.classList.toggle('hidden',!vis);document.body.classList.toggle('coachOn',vis);if(!vis){tutPoint(null);return}
 const R=tutStep();if(!R)return;const p=c.querySelector('p');if(p._t!==R.tx){p._t=R.tx;p.innerHTML=(S.ic?`<span class="tic">${ICON[S.ic]}</span>`:'')+R.tx}
 const nb=$('bTutNext');nb.classList.toggle('hidden',!R.info);
 const r=R.wr||(R.el&&R.el.offsetParent!==null?R.el.getBoundingClientRect():null);tutPlace(c,r&&r.width?r:null);tutPoint(r&&r.width?r:null,R.dim,R.circ)}
function tutNewWeapon(){if(!PROF.taught)return null;return availT(avW()).find(k=>k!=='gat'&&!PROF.taught['w:'+k])||null}
/* jogadores antigos: armas que já conheciam não precisam de aula */
function tutMigrate(){if(PROF.taught)return;PROF.taught={'w:gat':1};try{const pp=progPos();for(const k in TUNL)if(TUNL[k]<pp)PROF.taught['w:'+k]=1}catch(e){}profSave()}
/* ================= patente do maquinista (XP) e tarefas diárias/semanais ================= */
const RANKS=['Aprendiz','Foguista','Guarda-freios','Maquinista','Maquinista-chefe','Chefe de linha','Inspetor','Superintendente','Barão dos trilhos','Lenda da ferrovia'];
const LVMAX=20;
const xpNeed=L=>120+80*(L-1);
function lvOf(xp){let L=1;while(L<LVMAX&&xp>=xpNeed(L)){xp-=xpNeed(L);L++}return{L,cur:xp,need:L<LVMAX?xpNeed(L):0}}
const rankName=L=>RANKS[Math.min(RANKS.length-1,Math.floor((L-1)/2))];
/* recompensas por nível (além das pepitas de todo nível) */
const LVR={2:{skin:'copper'},3:{perk:'gold1',n:'+50 de ouro no começo de cada viagem'},4:{perk:'end',n:'Libera a Expedição'},5:{skin:'express'},
 6:{perk:'tur2',n:'A metralhadora inicial já vem no nível 2'},8:{skin:'ghost'},10:{perk:'dyn',n:'+1 dinamite'},12:{skin:'imperial'},
 14:{perk:'gold2',n:'+100 de ouro no começo de cada viagem'},16:{skin:'aurora'},18:{perk:'rep',n:'Cada estação conserta +5% da vida'},20:{skin:'legend'}};
const lvPep=L=>10+2*L;
SKINS.push(
 {id:'copper',name:'Cobre',c:['#b8683a','#8a4a26','#3a2a20','#2a1e16','#5a3a26','#f0c890'],lv:2},
 {id:'express',name:'Expresso',c:['#1f5a9a','#163f6e','#e8e0d0','#c8bca8','#2a2a30','#f0d070'],lv:5},
 {id:'ghost',name:'Fantasma',c:['#cfd8d0','#9aa8a0','#3a4a48','#2a3634','#4a5654','#9af0d0'],lv:8},
 {id:'imperial',name:'Imperial',c:['#1a1a1e','#0e0e12','#9a1a1a','#6a1010','#2a2a2e','#f0b93a'],lv:12},
 {id:'aurora',name:'Aurora',c:['#2a8a8a','#1a6a6a','#c86ad0','#9a4aa8','#1a3a4a','#b0fff0'],lv:16},
 {id:'legend',name:'Lendária',c:['#f4f0e0','#c8c0a8','#1a1a1e','#0e0e12','#3a3226','#ffd04a'],lv:20});
function rkLv(){return lvOf(PROF.xp||0).L}
function perk(k){const L=rkLv();for(const l in LVR)if(LVR[l].perk===k&&L>=+l)return true;return false}
const perkGold=()=>(perk('gold1')?50:0)+(perk('gold2')?100:0);

/* dá XP; sobe de nível e entrega as recompensas */
function xpGive(n){if(!(n>0))return;const L0=rkLv();PROF.xp=(PROF.xp||0)+n;G.xpRun=(G.xpRun||0)+n;const L1=rkLv();
 for(let L=L0+1;L<=L1;L++){const r=LVR[L]||{};let pe=lvPep(L);PROF.pep+=pe;PROF.st.pepTot+=pe;G.pepRun=(G.pepRun||0)+pe;
  if(r.skin&&!PROF.skins.includes(r.skin))PROF.skins.push(r.skin);(G.lvRun=G.lvRun||[]).push(L);
  const sk=r.skin&&SKINS.find(s=>s.id===r.skin);toast('Nova patente: '+rankName(L)+' · nível '+L,'+'+pe+' pepitas'+(sk?' · pintura '+sk.name:r.n?' · '+r.n:''),1,rankBadge(L,1));sfx('record')}
 profSave()}
function xpKill(){PROF.xpF=(PROF.xpF||0)+.5;if(PROF.xpF>=1){const n=Math.floor(PROF.xpF);PROF.xpF-=n;xpGive(n)}}
/* quem já jogava antes da patente recebe a XP do que já fez */
function xpMigrate(){if(PROF.xp!=null)return;const s=PROF.st,rec=loadRec();PROF.xp=Math.round(Math.min(6000,(s.kills||0)*.5+(s.boss||0)*50+(s.sub||0)*25+ctStarsAll(rec)*25+(s.runs||0)*10));
 const L=rkLv();for(let l=2;l<=L;l++){const r=LVR[l];if(r&&r.skin&&!PROF.skins.includes(r.skin))PROF.skins.push(r.skin)}profSave()}
function rankBadge(L,sm){const ch=Math.min(3,Math.floor((L-1)/2)%3+1),star=L>=10;return`<span class="rkb${sm?' sm':''}${L>=16?' gold':L>=8?' silver':''}"><b>${L}</b>${star?'<i class="rks">★</i>':''}<span class="chev">${'<i></i>'.repeat(ch)}</span></span>`}

/* ---------- tarefas ---------- */
const TK_D=[
 {k:'kill',v:150,t:'Derrote 150 inimigos'},{k:'kt',v:50},{k:'ct',v:2,t:'Cumpra 2 contratos'},{k:'st',v:6,t:'Chegue a 6 estações'},
 {k:'elite',v:3,t:'Derrote 3 inimigos de elite'},{k:'dynk',v:15,t:'Derrote 15 inimigos com dinamite'},{k:'gold',v:2500,t:'Recolha 2.500 de ouro'},
 {k:'build',v:12,t:'Compre ou melhore 12 torres'},{k:'sub',v:1,t:'Derrote um subchefe ou o Trem Saqueador'}];
const TK_W=[{k:'kill',v:1200,t:'Derrote 1.200 inimigos'},{k:'ct',v:8,t:'Cumpra 8 contratos'},{k:'star',v:8,t:'Ganhe 8 estrelas em contratos'},
 {k:'boss',v:3,t:'Derrote 3 chefes'},{k:'leg',v:4,t:'Complete 4 trechos da Expedição',end:1},{k:'day',v:3,t:'Vença 3 desafios do dia'}];
function weekKey(){const d=new Date();d.setHours(0,0,0,0);const mon=new Date(d);mon.setDate(d.getDate()-((d.getDay()+6)%7));return'w'+mon.getFullYear()+'-'+(mon.getMonth()+1)+'-'+mon.getDate()}
function tkSeed(s){let h=11;for(const ch of s)h=(h*31+ch.charCodeAt(0))|0;return h}
function tkPick(pool,n,seed,extra){const out=[],ks=new Set();for(let i=0;out.length<n&&i<60;i++){const d=pool[Math.floor(hrand(seed+i*733)*pool.length)%pool.length];if(ks.has(d.k)||(d.end&&!endOpen()))continue;ks.add(d.k);out.push(extra(d,i))}return out}
function tkTurrets(){const rec=loadRec(),un=rec.unlocked||1,r=[];for(let i=0;i<un&&i<WORLDS.length;i++)r.push(...WORLDS[i].unlockT);return r.length?r:['gat']}
function tkSync(){const T=PROF.tk=PROF.tk||{};const dk=dayKey(),wk=weekKey();let ch=false;
 if(T.dk!==dk){const s=tkSeed(dk),tu=tkTurrets();T.dk=dk;T.d=tkPick(TK_D,3,s,(d,i)=>{const o={k:d.k,v:d.v,n:0,pep:15+5*(i%2),xp:60};if(d.k==='kt'){o.t=tu[Math.floor(hrand(s+91)*tu.length)%tu.length]}return o});ch=true}
 if(T.wk!==wk){const s=tkSeed(wk);T.wk=wk;T.w=tkPick(TK_W,2,s,d=>({k:d.k,v:d.v,n:0,pep:60,xp:250}));ch=true}
 if(ch)profSave();return T}
function tkText(o){if(o.k==='kt')return`Derrote ${o.v} inimigos com ${ctArt(o.t)}`;const d=[...TK_D,...TK_W].find(x=>x.k===o.k&&x.v===o.v)||[...TK_D,...TK_W].find(x=>x.k===o.k);return d?d.t:''}
function taskEv(k,n=1,t){const T=PROF.tk;if(!T||!T.d)return;let dirty=false;
 for(const o of[...T.d,...(T.w||[])]){if(o.k!==k||(o.t&&o.t!==t)||o.n>=o.v)continue;o.n=Math.min(o.v,o.n+n);dirty=true;if(o.n>=o.v){toast('Tarefa concluída!',tkText(o)+' · resgate no menu Tarefas',0);sfx('star',.5)}}
 if(dirty)PROF._tkd=1}
/* salva as tarefas de vez em quando (não a cada inimigo) */
setInterval(()=>{if(PROF._tkd){PROF._tkd=0;profSave()}},4000);
const tkReady=()=>{const T=PROF.tk;if(!T||!T.d)return 0;return[...T.d,...(T.w||[])].filter(o=>o.n>=o.v&&!o.got).length};
function tkClaim(i,w){const T=tkSync(),o=(w?T.w:T.d)[i];if(!o||o.n<o.v||o.got)return;o.got=1;PROF.pep+=o.pep;PROF.st.pepTot+=o.pep;profSave();xpGive(o.xp);sfx('buy');sfx('star');renderTasks();titleProg()}
function untilTxt(ms){const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);return h>=24?Math.floor(h/24)+'d '+(h%24)+'h':h?h+'h '+m+'min':m+'min'}
function renderTasks(){const T=tkSync(),now=new Date();const end=new Date(now);end.setHours(24,0,0,0);const wend=new Date(now);wend.setHours(0,0,0,0);wend.setDate(wend.getDate()+(8-((wend.getDay()+6)%7+1)));
 const row=(o,i,w)=>`<div class="tk${o.got?' got':o.n>=o.v?' ready':''}"><div class="tkt"><b>${tkText(o)}</b><div class="tkb"><i style="width:${Math.round(o.n/o.v*100)}%"></i><span>${Math.min(o.n,o.v).toLocaleString('pt-BR')} / ${o.v.toLocaleString('pt-BR')}</span></div></div>
  <div class="tkr">${o.got?'<span class="tkok">✓ Resgatada</span>':o.n>=o.v?`<button class="btn sm" data-tk="${i}" data-w="${w?1:0}">Resgatar</button>`:`<span>${pep(o.pep)}</span><small>+${o.xp} XP</small>`}</div></div>`;
 $('tkBody').innerHTML=`<div class="tkh"><b>Hoje</b><small>renova em ${untilTxt(end-now)}</small></div>${T.d.map((o,i)=>row(o,i,0)).join('')}
  <div class="tkh"><b>Esta semana</b><small>renova em ${untilTxt(wend-now)}</small></div>${T.w.map((o,i)=>row(o,i,1)).join('')}`}
function showTasks(){tkSync();renderTasks();$('title').classList.add('hidden');$('tasks').classList.remove('hidden')}

/* ---------- tela da patente ---------- */
function renderPat(){const x=lvOf(PROF.xp||0);
 $('rkHead').innerHTML=`${rankBadge(x.L)}<div class="rkhd"><small>Patente</small><b>${rankName(x.L)}</b><span>Nível ${x.L}${x.L<LVMAX?` · faltam ${x.need-x.cur} XP`:' · patente máxima'}</span><div class="xpb"><i style="width:${x.L<LVMAX?Math.round(x.cur/x.need*100):100}%"></i></div></div>`;
 let h='';for(let L=2;L<=LVMAX;L++){const r=LVR[L]||{},got=x.L>=L,sk=r.skin&&SKINS.find(s=>s.id===r.skin);
  h+=`<div class="lvc${got?' got':''}${L===x.L+1?' next':''}">${rankBadge(L,1)}<div><b>${sk?'Pintura '+sk.name:r.n||'Pepitas'}</b><small>${rankName(L)} · ${pep(lvPep(L))}</small></div>${sk?`<span class="sw">${sk.c.slice(0,3).map(c=>`<i style="background:${c}"></i>`).join('')}</span>`:''}</div>`}
 $('rkGrid').innerHTML=h}
function showPat(){renderPat();$('title').classList.add('hidden');$('prog').classList.remove('hidden')}
/* selo da patente no menu inicial */
function titleProg(){const el=$('tRank');if(!el)return;const x=lvOf(PROF.xp||0);
 el.innerHTML=`${rankBadge(x.L,1)}<span class="trt"><b>${rankName(x.L)}</b><span class="xpb"><i style="width:${x.L<LVMAX?Math.round(x.cur/x.need*100):100}%"></i></span></span>`;
 const n=tkReady(),b=$('bTasks');if(b){const s=b.querySelector('.bdg');if(s){s.textContent=n;s.classList.toggle('hidden',!n)}}}
/* barra de XP animada nas telas de resultado */
function xpPanel(el){if(!el)return;const g=G.xpRun||0,x=lvOf(PROF.xp||0),ups=G.lvRun||[];
 el.innerHTML=`${rankBadge(x.L,1)}<div class="xpt"><span><b>${rankName(x.L)}</b> · nível ${x.L}</span><div class="xpb"><i style="width:0%"></i></div></div><em>+${g} XP</em>`;
 el.classList.toggle('hidden',!g);const w=x.L<LVMAX?Math.round(x.cur/x.need*100):100;setTimeout(()=>{const i=el.querySelector('.xpb i');if(i)i.style.width=w+'%'},350);
 return ups}
const endOpen=()=>{const r=loadRec();return!!(r.w[0]&&r.w[0].done)||perk('end')};
function progBind(){$('tRank').onclick=()=>{auInit();sfx('click');showPat()};$('bTasks').onclick=()=>{auInit();sfx('click');showTasks()};
 $('bPrBack').onclick=()=>{sfx('close');$('prog').classList.add('hidden');showTitle()};$('bTkBack').onclick=()=>{sfx('close');$('tasks').classList.add('hidden');showTitle()};
 $('tkBody').addEventListener('click',e=>{const b=e.target.closest('[data-tk]');if(b)tkClaim(+b.dataset.tk,b.dataset.w==='1')})}
/* ================= menus: tela inicial, configurações, coleção, créditos ================= */
/* quanto a câmera do menu desloca o trem para a direita (o menu fica à esquerda) */
function titleShift(){const m=$('tMenu');if(!m||innerWidth<innerHeight*1.1)return 0;const r=m.getBoundingClientRect();return r.width?Math.min(innerWidth*.3,(r.right+12)/2):0}
/* card "próximo contrato" no menu inicial */
function titleNext(){const el=$('tNext');if(!el)return;const rec=loadRec(),un=rec.unlocked||1;let wi=-1,k=-1;
 for(let i=0;i<Math.min(un,WORLDS.length)&&wi<0;i++)for(let j=0;j<3;j++)if(ctOpen(rec,i,j)&&!(ctRec(rec,i)[j]&1)){wi=i;k=j;break}
 if(wi<0){el.classList.add('hidden');return}const w=WORLDS[wi],d=ctDef(wi,k),[a,b]=CSEG[k];
 el.innerHTML=`<div class="tnart" style="background-image:url(img/w${wi}.webp)"></div><div class="tni"><small>Próximo contrato · ${w.name}</small><b>${d.n}</b><span>${w.names[a]} → ${w.names[b]}</span></div><span class="tngo">▶</span>`;
 el.dataset.w=wi;el.dataset.k=k;el.classList.remove('hidden')}

/* ---------- configurações ---------- */
let cfgFrom='title';
function showCfg(from){cfgFrom=from||'title';renderCfg();if(cfgFrom==='title')$('title').classList.add('hidden');$('cfg').classList.remove('hidden')}
function cfgRow(lbl,ctl,sub){return`<div class="cfr"><div class="cfl"><b>${lbl}</b>${sub?`<small>${sub}</small>`:''}</div><div class="cfc">${ctl}</div></div>`}
function cfgSeg(id,opts,cur){return`<div class="seg" data-s="${id}">${opts.map((o,i)=>`<button data-v="${i}" class="${i===cur?'on':''}">${o}</button>`).join('')}</div>`}
function renderCfg(){const fsOk=typeof fsCan==='function'&&fsCan()&&!fsApp();
 $('cfgBody').innerHTML=
  cfgRow('Música',`<input type="range" id="cMus" min="0" max="100" value="${Math.round(AU.vol.m*100)}" aria-label="Volume da música">`)+
  cfgRow('Efeitos sonoros',`<input type="range" id="cSfx" min="0" max="100" value="${Math.round(AU.vol.s*100)}" aria-label="Volume dos efeitos">`)+
  cfgRow('Som',cfgSeg('mute',['Ligado','Desligado'],AU.on?0:1))+
  cfgRow('Gráficos',cfgSeg('gfx',['Leve','Médio','Alto'],POST.q),'Leve deixa o jogo mais rápido em celulares simples')+
  cfgRow('Câmera na estação',cfgSeg('side',['De lado','Normal'],PROF.sidecam===0?1:0),'Gira para ver o trem de lado, facilitando o toque nas peças')+
  (fsOk?cfgRow('Tela cheia',cfgSeg('fs',['Ligada','Desligada'],fsEl()?0:1)):'')+
  cfgRow('Tutorial',`<button class="btn sec sm" id="cTut">${PROF.tut2?'Ver de novo':'Ativado'}</button>`,'Mostra as dicas no primeiro contrato do Vale Dourado')+
  cfgRow('História',`<button class="btn sec sm" id="cStory">Rever cenas</button>`,'A abertura e os diálogos aparecem de novo nos contratos')+
  cfgRow('Apelido',`<button class="btn sec sm" id="cNick">${(typeof rkName==='function'&&rkName())||'Escolher'}</button>`,'Nome que aparece no ranking online')}
function cfgClick(e){const b=e.target.closest('button');if(!b)return;auInit();
 const sg=b.closest('[data-s]');if(sg){const v=+b.dataset.v,s=sg.dataset.s;
  if(s==='mute')setMute(v===1);else if(s==='gfx'){POST.q=v;POST.auto=false;try{localStorage.setItem('fimdalinha.gfx',v)}catch(er){}gfxBtn();gfxApply()}
  else if(s==='side'){PROF.sidecam=v===1?0:1;profSave()}else if(s==='fs'){if(v===0)fsEnter();else fsExit();setTimeout(renderCfg,400)}
  sfx('click');renderCfg();return}
 if(b.id==='cStory'){sfx('click');storyReset();renderCfg()}
 if(b.id==='cTut'){PROF.tut=0;PROF.tut2=0;delete PROF.taught;tutMigrate();profSave();sfx('click');toast('Tutorial ativado','Aparece no primeiro contrato do Vale Dourado');renderCfg()}
 else if(b.id==='cNick'){sfx('click');$('cfg').classList.add('hidden');if(typeof showRank2==='function')showRank2();else $('bRank').click()}}
function cfgInput(e){const t=e.target;if(t.id!=='cMus'&&t.id!=='cSfx')return;const m=$('cMus').value/100,s=$('cSfx').value/100;auVol(m,s);$('vMus').value=m*100;$('vSfx').value=s*100;
 try{localStorage.setItem('fimdalinha.vol',JSON.stringify({m,s}))}catch(er){}if(t.id==='cSfx')sfx('coin',.08)}
function cfgBack(){sfx('close');$('cfg').classList.add('hidden');if(cfgFrom==='title')showTitle()}

/* ---------- coleção ---------- */
let colTab='foe';
const COLSKIP={rocks:1,balloon:1};
function foeWorld(t){for(let i=0;i<WORLDS.length;i++){if(WORLDS[i].boss===t)return i;for(let n=1;n<=NWAVES;n++)if(wavePreview(i,n).includes(t))return i;if((SUBS[i]||[]).some(s=>s.t===t))return i}return t==='raider'?1:-1}
function foeSeen(t,rec){const bk=PROF.bk||{};if(bk[t]>0)return true;const w=foeWorld(t);return w>=0&&!!(rec.w[w]&&rec.w[w].done)}
function showCol(){colTab='foe';renderCol();$('title').classList.add('hidden');$('col').classList.remove('hidden')}
function renderCol(){const rec=loadRec();[...$('ctabs').children].forEach(b=>b.classList.toggle('on',b.dataset.c===colTab));let h='';
 if(colTab==='foe'||colTab==='boss'){const ks=Object.keys(ETYPES).filter(t=>!COLSKIP[t]&&(colTab==='boss'?(ETYPES[t].boss||t==='raider'):!(ETYPES[t].boss||t==='raider')));
  ks.sort((a,b)=>{const wa=foeWorld(a),wb=foeWorld(b);return(wa<0?99:wa)-(wb<0?99:wb)});const nSeen=ks.filter(t=>foeSeen(t,rec)).length;
  h=`<p class="ohint">${nSeen} de ${ks.length} descobertos · derrote um inimigo para registrar a ficha dele.</p><div class="colg">`+ks.map(t=>{const E=ETYPES[t],s=foeSeen(t,rec),w=foeWorld(t),n=(PROF.bk||{})[t]||0;
   return`<div class="colc${s?'':' unk'}${E.boss?' bs':''}"><span class="cpor">${porImg(t)}</span><div class="cinf"><b>${s?E.name:'???'}</b><small>${w>=0?WORLDS[w].name:'Expedição'}</small>
    <p>${s?(E.desc||''):'Ainda não encontrado.'}</p>${s?`<span class="cst"><i>Vida ${Math.round(E.hp)}</i><i>Dano ${E.dmg}</i>${E.fly?'<i>Voa</i>':''}<i>Derrotados: ${n.toLocaleString('pt-BR')}</i></span>`:''}</div></div>`}).join('')+'</div>'}
 else{const un=rec.unlocked||1;h=`<p class="ohint">As torres liberadas em cada mundo. Toque num vagão na estação para montar.</p><div class="colg">`+Object.keys(TTYPES).map(t=>{const T=TTYPES[t],wi=WORLDS.findIndex(w=>w.unlockT.includes(t)),ok=wi<0||wi<un;
   return`<div class="colc tur${ok?'':' unk'}"><span class="cpor ticon">${ICON[t]||''}</span><div class="cinf"><b>${T.name}</b><small>${wi>=0?'Libera em '+WORLDS[wi].name:''}</small><p>${T.desc||''}</p><span class="cst"><i>${statLine(t)}</i><i>Custo ${T.cost}</i></span></div></div>`}).join('')+'</div>'}
 $('colBody').innerHTML=h}

/* ---------- créditos e como jogar ---------- */
let credTxt=null;
async function showCred(){$('title').classList.add('hidden');$('cred').classList.remove('hidden');if(credTxt==null){$('credBody').textContent='Carregando…';try{credTxt=await (await fetch('CREDITOS.txt')).text()}catch(e){credTxt='Não foi possível carregar os créditos.'}}
 const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 $('credBody').innerHTML=`<div class="crh"><div id="logo2">Fim da<span>Linha</span></div><p>Um jogo de trem, torres e monstros.<br>Feito com Three.js.</p></div><pre>${esc(credTxt)}</pre>`}
function showHow(){$('title').classList.add('hidden');$('howOv').classList.remove('hidden')}

function menuBind(){
 $('bCfg').onclick=()=>{auInit();sfx('click');showCfg('title')};$('bCol').onclick=()=>{auInit();sfx('click');showCol()};$('bCred').onclick=()=>{auInit();sfx('click');showCred()};
 $('bHow').onclick=()=>{auInit();sfx('click');showHow()};
 $('cfgBody').addEventListener('click',cfgClick);$('cfgBody').addEventListener('input',cfgInput);$('bCfgBack').onclick=cfgBack;
 $('ctabs').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;colTab=b.dataset.c;sfx('tab');renderCol()});
 $('bColBack').onclick=()=>{sfx('close');$('col').classList.add('hidden');showTitle()};
 $('bCredBack').onclick=()=>{sfx('close');$('cred').classList.add('hidden');showTitle()};
 $('bHowBack').onclick=()=>{sfx('close');$('howOv').classList.add('hidden');showTitle()};
 $('bPCfg').onclick=()=>{sfx('click');showCfg('pause')};
 $('tNext').onclick=()=>{const el=$('tNext');auInit();sfx('click');showRoute(+el.dataset.w,+el.dataset.k)}}
/* ================= história: retratos, diálogos, cena de abertura e capítulos ================= */
const INK='#2a1a10',PAPER='#f3e4c2';
/* rosto de perfil (virado para a direita) usado por todos os retratos */
const PFACE='M36 98C34 88 30 82 28 72C22 52 30 30 52 28C66 27 74 36 75 46L76 52C77 55 82 60 83 62L78 64C79 66 80 68 78 69C80 71 79 73 77 73C78 76 77 80 72 81C68 82 64 85 62 94L62 98Z';
const PSHOU='M10 122C14 102 32 94 48 94C66 94 84 101 90 122Z';
const PORTS={
 ester:{n:'Dona Ester',r:'Diretora da Companhia',g:`<circle cx="31" cy="38" r="11"/><path d="M27 44C26 28 44 22 60 26C70 28 74 34 75 42C62 36 44 38 34 50Z"/><path d="M50 86L66 84L68 100L48 102Z"/><path d="${PSHOU}"/><path d="${PFACE}"/><circle cx="58" cy="99" r="3.2" fill="#c9a24a"/><circle cx="70" cy="49" r="4.2" fill="none" stroke="${PAPER}" stroke-width="1.4"/><path d="M66 50C60 60 56 70 58 84" fill="none" stroke="${PAPER}" stroke-width=".9" stroke-dasharray="1.5 1.5"/>`},
 tonico:{n:'Tonico',r:'Mecânico',g:`<path d="${PSHOU}"/><path d="${PFACE}"/><path d="M24 46C22 26 46 18 66 26L90 38L88 42L70 40C58 36 40 38 28 50Z"/><circle cx="56" cy="31" r="5.5" fill="none" stroke="${PAPER}" stroke-width="1.6"/><circle cx="45" cy="31" r="5.5" fill="none" stroke="${PAPER}" stroke-width="1.6"/><path d="M42 96L66 92L70 104L56 110L40 104Z"/><g transform="rotate(-32 24 100)"><rect x="6" y="97" width="44" height="7" rx="3"/><circle cx="7" cy="100.5" r="8"/><circle cx="4" cy="100.5" r="3.6" fill="${PAPER}"/></g>`},
 barao:{n:'Barão Ferrugem',r:'Dono do Trem Saqueador',g:`<path d="${PSHOU}"/><path d="${PFACE}"/><rect x="34" y="2" width="36" height="30" rx="2"/><path d="M24 34C24 29 82 27 84 32C84 36 26 38 24 34Z"/><rect x="34" y="22" width="36" height="5" fill="#8a5a2a"/><circle cx="52" cy="24.5" r="3.6" fill="none" stroke="${PAPER}" stroke-width="1.2" stroke-dasharray="1.6 1.2"/><circle cx="70" cy="49" r="5" fill="none" stroke="${PAPER}" stroke-width="1.6"/><path d="M65 52C58 64 54 76 56 92" fill="none" stroke="${PAPER}" stroke-width=".9"/><path d="M76 65C82 64 88 62 92 56C93 60 91 66 86 68C82 70 78 69 76 67Z"/><path d="M44 90L52 104L58 92L64 104L70 90Z" fill="${PAPER}" opacity=".9"/>`},
 avo:{n:'Joaquim Ferraz',r:'Seu avô',g:`<path d="${PSHOU}"/><path d="${PFACE}"/><path d="M24 44C22 24 46 16 68 26C76 30 80 34 82 40L70 40C58 38 40 40 28 50Z"/><rect x="30" y="36" width="44" height="5" rx="2" fill="#8a5a2a"/><path d="M60 70C66 72 74 72 79 69C80 78 78 88 70 96C64 98 60 92 58 84Z"/><path d="M78 69L90 70L90 74L80 74Z"/><rect x="86" y="64" width="7" height="8" rx="2"/>`},
 diario:{n:'Diário do avô',r:'Página encontrada',diary:1},
 narr:{n:'',r:''}};
function portSVG(id){const P=PORTS[id];if(!P||!P.g&&!P.diary)return'';
 if(P.diary)return`<svg viewBox="0 0 100 124" class="cam"><defs><radialGradient id="cpd" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#f6e7c6"/><stop offset="1" stop-color="#cfb184"/></radialGradient></defs><ellipse cx="50" cy="62" rx="46" ry="58" fill="url(#cpd)"/><g transform="translate(18 30)"><path d="M2 6C14 2 26 4 32 10C38 4 50 2 62 6L62 62C50 58 38 60 32 66C26 60 14 58 2 62Z" fill="#fff6dc" stroke="${INK}" stroke-width="2.4"/><path d="M32 10L32 66" stroke="${INK}" stroke-width="1.6"/>${[18,26,34,42,50].map(y=>`<path d="M8 ${y}C16 ${y-2} 22 ${y-1} 28 ${y}M36 ${y}C44 ${y-1} 50 ${y-2} 58 ${y}" stroke="#7a5a3a" stroke-width="1.3" fill="none"/>`).join('')}</g><ellipse cx="50" cy="62" rx="46" ry="58" fill="none" stroke="#c9a24a" stroke-width="5"/><ellipse cx="50" cy="62" rx="41" ry="53" fill="none" stroke="${INK}" stroke-width="1" opacity=".5"/></svg>`;
 return`<svg viewBox="0 0 100 124" class="cam"><defs><radialGradient id="cpg${id}" cx=".55" cy=".4" r=".65"><stop offset="0" stop-color="#f8ecd0"/><stop offset="1" stop-color="#d9bd8c"/></radialGradient><clipPath id="cpc${id}"><ellipse cx="50" cy="62" rx="46" ry="58"/></clipPath></defs><ellipse cx="50" cy="62" rx="46" ry="58" fill="url(#cpg${id})"/><g clip-path="url(#cpc${id})" fill="${INK}" transform="translate(2 4)">${P.g}</g><ellipse cx="50" cy="62" rx="46" ry="58" fill="none" stroke="#c9a24a" stroke-width="5"/><ellipse cx="50" cy="62" rx="41" ry="53" fill="none" stroke="${INK}" stroke-width="1" opacity=".5"/></svg>`}

/* ---------- textos da história ---------- */
const PRO_SHOTS=[
 {t:'1889. A Linha Mestra corta o continente: oito regiões, mil curvas, e nenhum trem jamais chegou ao fim dela.',a:95,b:70,z0:.55,z1:.62,lat:-6},
 {t:'Dizem que no Fim da Linha o ouro brota do chão como água. Muitos partiram para lá. Nenhum voltou.',a:45,b:28,z0:.7,z1:.8,lat:6},
 {t:'Um deles foi Joaquim Ferraz, o maior maquinista da Companhia. O seu avô.',a:-4,b:2,z0:1.35,z1:1.6,lat:0},
 {t:'Vinte anos depois, a velha locomotiva dele saiu do galpão. E agora ela é sua.',a:2,b:6,z0:1.7,z1:1.95,lat:0}];
const STORY={
 '0:0:start':[['ester','Então você é o neto do Joaquim. Sou Ester, diretora da Companhia Ferroviária. Preciso de alguém corajoso, e você tem o sobrenome certo.'],
  ['ester','As criaturas das terras selvagens começaram a atacar os trens, e ninguém sabe por quê. Leve o ouro da Mina Velha até a Lagoa Azul e prove o seu valor.'],
  ['tonico','E eu sou o Tonico, mecânico desta lata velha! Foi seu avô quem me ensinou tudo.'],
  ['tonico','Por enquanto ela só tem uma metralhadora, mas a gente melhora pelo caminho. Vem, vou te mostrar como montar as defesas.']],
 '0:1:start':[['tonico','Olha o que chegou da Companhia: um Canhão! Ele bate forte e de longe, ótimo contra bicho de casca grossa.'],
  ['ester','O Moinho Alto pediu socorro. Um bandido está atacando quem passa pelos trilhos. Resolva isso para mim.']],
 '0:2:start':[['tonico','Montei um Lança-chamas com as sobras da caldeira. Perfeito para quando eles vêm em bando.'],
  ['ester','Recebi um telegrama estranho: o Cervo Rei, que nunca sai da floresta, fechou a linha para o desfiladeiro.']],
 '0:2:boss':[['tonico','Aquilo é o Cervo Rei! Os mais velhos dizem que ele protege o vale... Por que está atacando a gente?']],
 '0:2:end':[['diario','“O vale está inquieto. Ouço explosões vindas das montanhas. Alguém está cavando onde não devia.” — J. F.'],
  ['tonico','É a letra do seu avô! Ele passou por aqui. Estamos no caminho certo.']],
 '1:0:start':[['ester','A Companhia confia em você agora. Mandei uma Bobina Tesla: raios que pulam de um inimigo para o outro.'],
  ['tonico','Cuidado nas pontes do cânion. Os bichos sobem pelos dois lados.']],
 '1:1:start':[['barao','Ora, ora. O netinho do Joaquim Ferraz, no trem velho do avô. Que comovente.'],
  ['barao','Sou o Barão Ferrugem. Esta ferrovia vai ser minha, e o que existe no Fim da Linha também. Saia do meu caminho.'],
  ['tonico','É o dono do Trem Saqueador! Prepare as torres de trás: ele ataca pela retaguarda!']],
 '1:2:start':[['tonico','Chegou a Balista: flechas de aço que atravessam uma fileira inteira de inimigos.']],
 '1:2:boss':[['tonico','O Cacto Colossal... Olha os trilhos de mina arrancados em volta dele. As máquinas do Barão estão cavando por aqui.']],
 '1:2:end':[['diario','“Encontrei túneis novos, abertos por máquinas a vapor. As criaturas fogem deles... ou acordam furiosas.” — J. F.']],
 '2:0:start':[['tonico','Montei um Congelador. Ele deixa os inimigos lentos: ideal para segurar as feras do gelo.'],
  ['ester','A nevasca fechou a serra, e o Barão já passou por aqui. Siga as marcas do trem dele.']],
 '2:1:start':[['barao','Ainda inteiro? Os lobos da montanha vão terminar o que os meus piratas começaram.']],
 '2:2:boss':[['tonico','O Yeti Ancião! O barulho das escavações acordou até ele.']],
 '2:2:end':[['diario','“Lá no alto vi o que o Barão procura: um brilho dourado no fundo da montanha. Ele não vai parar.” — J. F.']],
 '3:0:start':[['tonico','O Morteiro chegou da Forja Antiga. Ele atira por cima de tudo, de bem longe.'],
  ['ester','Vocês vão entrar na montanha. É lá que o Barão está cavando. Tome cuidado.']],
 '3:1:start':[['barao','Você chegou longe, garoto. Mas a montanha é minha: cada pedra, cada veio de ouro.']],
 '3:2:boss':[['tonico','O Dragão de Magma! As máquinas do Barão abriram o lago de lava, e ele está furioso!']],
 '3:2:end':[['diario','“O Barão me ofereceu sociedade. Recusei. Agora ele me persegue. Vou pelo pântano, onde as máquinas dele afundam.” — J. F.'],
  ['tonico','Seu avô fugiu pelo pântano... Então ele conseguiu passar!']],
 '4:0:start':[['ester','Ninguém volta do Pântano Assombrado. Mantenha os lampiões acesos: alguns inimigos só aparecem perto da luz.']],
 '4:1:start':[['tonico','Está ouvindo? Parece um apito... igual ao da nossa locomotiva. Deve ser o vento.']],
 '4:2:boss':[['tonico','A Bruxa do Brejo! E atrás dela tem um vagão velho afundado... com o símbolo da Companhia!']],
 '4:2:end':[['diario','“Deixei um vagão no brejo para despistar o Barão. Sigo para o mar: o Fim da Linha fica além da costa.” — J. F.']],
 '5:0:start':[['ester','Você passou do ponto mais longe que um trem da Companhia já chegou. Daqui em diante, o mapa é o diário do seu avô.']],
 '5:1:start':[['barao','Você achou o diário do velho, não achou? Me entregue e eu deixo você voltar para casa.'],
  ['tonico','Nem pensar, Barão!']],
 '5:2:boss':[['tonico','O Senhor das Marés subiu da baía! Atire em tudo!']],
 '5:2:end':[['diario','“Uma cidade inteira de máquinas. O Barão construiu tudo isso para chegar antes de mim.” — J. F.']],
 '6:0:start':[['tonico','A cidade do Barão... Olha essas fábricas. Ele transformou o vale inteiro em ferrugem.']],
 '6:1:start':[['barao','Bem-vindo à minha cidade! Daqui sai o metal do meu Colosso. Ninguém passa por ele.']],
 '6:2:boss':[['barao','Colosso! Esmague esse trem de brinquedo!'],['tonico','É agora ou nunca!']],
 '6:2:end':[['barao','Impossível! Isso não acabou, Ferraz... O Fim da Linha é MEU!'],
  ['diario','Última página: “Se alguém da família ler isto, venha até o fim. Estarei esperando na última estação.” — J. F.']],
 '7:0:start':[['tonico','O céu aqui tem outra cor... Acho que estamos perto, chefe.']],
 '7:1:start':[['ester','Toda a Companhia está torcendo por você. Leve a carga até o fim.']],
 '7:2:boss':[['tonico','Um dragão de cristal guarda a última estação! O Barão deve ter acordado ele também.']],
 '7:2:end':[['narr','Na última estação há uma casinha de madeira. E na plataforma, um velho de quepe de maquinista.'],
  ['avo','Eu sabia que aquele apito era o meu. Demorou, hein, neto?'],
  ['avo','O Fim da Linha não é ouro. É onde a ferrovia termina e as histórias começam. A sua acabou de começar.'],
  ['tonico','Seu Joaquim! Bom... alguém precisa levar a gente de volta. Quem dirige?'],
  ['narr','Fim. Obrigado por jogar Fim da Linha!']]};

/* ---------- interface ---------- */
const CUT={on:false,tgt:null,zoom:1};
function storyUI(){if($('dlg'))return;document.body.insertAdjacentHTML('beforeend',`
<div id="cine" class="hidden"><canvas id="pxv" width="320" height="180"></canvas><i class="lbT"></i><i class="lbB"></i><div id="cineCap"></div><button id="cineSkip" class="btn sec sm">Pular ▸▸</button></div>
<div id="chap" class="hidden"><small></small><b></b><span></span></div>
<div id="dlg" class="hidden"><div class="dp"></div><div class="db"><div class="dn"><b></b><small></small></div><p></p><em>toque para continuar ▸</em></div><button id="dlgSkip" class="btn sec sm">Pular</button></div>`)}
let storyBusy=false;
function storySeen(k){PROF.story=PROF.story||{};return!!PROF.story[k]}
function storyMark(k){PROF.story=PROF.story||{};PROF.story[k]=1;profSave()}
function cineOn(on){document.body.classList.toggle('cine',on);$('cine').classList.toggle('hidden',!on);if(on){hud(false)}}
const waitMs=ms=>new Promise(r=>setTimeout(r,ms));
/* espera um toque/clique (ou o tempo acabar); devolve 'skip' se apertaram Pular */
function waitTap(el,ms,skipBtn){return new Promise(res=>{let done=false;const fin=v=>{if(done)return;done=true;clearTimeout(t);el.removeEventListener('pointerdown',on);if(skipBtn)skipBtn.onclick=null;removeEventListener('keydown',kb);res(v)};
 const on=e=>{if(e.target.closest&&e.target.closest('button'))return;fin('tap')};const kb=e=>{if(e.key===' '||e.key==='Enter')fin('tap');if(e.key==='Escape')fin('skip')};
 const t=ms?setTimeout(()=>fin('time'),ms):0;el.addEventListener('pointerdown',on);addEventListener('keydown',kb);if(skipBtn)skipBtn.onclick=()=>{sfx('click');fin('skip')}})}
/* escreve o texto letra por letra; um toque completa */
async function typeIn(p,txt,el,slow){p.textContent='';let i=0,full=false;const on=e=>{if(e.target.closest&&e.target.closest('button'))return;full=true};el.addEventListener('pointerdown',on);
 while(i<txt.length&&!full){i+=slow?1:2;p.textContent=txt.slice(0,i);await waitMs(slow?42:18)}p.textContent=txt;el.removeEventListener('pointerdown',on);await waitMs(120)}
async function playDialog(lines){if(!lines||!lines.length)return;storyUI();const D=$('dlg'),pp=D.querySelector('.dp'),nb=D.querySelector('.dn b'),ns=D.querySelector('.dn small'),p=D.querySelector('p');
 D.classList.remove('hidden');for(const[who,txt]of lines){const P=PORTS[who]||PORTS.narr;D.className='who-'+who;pp.innerHTML=portSVG(who);nb.textContent=P.n;ns.textContent=P.r;
  D.classList.remove('pop');void D.offsetWidth;D.classList.add('pop');sfx(who==='diario'?'tab':'click',.35);
  await typeIn(p,txt,D);const r=await waitTap(D,0,$('dlgSkip'));if(r==='skip')break}
 D.className='hidden'}
async function chapterCard(wi){storyUI();const C=$('chap'),w=WORLDS[wi];C.querySelector('small').textContent='Capítulo '+(wi+1);C.querySelector('b').textContent=w.name;C.querySelector('span').textContent=w.sub;
 C.style.setProperty('--c1',w.col);C.classList.remove('hidden','out');void C.offsetWidth;C.classList.add('in');sfx('whistle',.5);await waitTap(C,2600);C.classList.add('out');await waitMs(500);C.classList.add('hidden');C.classList.remove('in','out')}
/* ---------- abertura em pixel art (estilo 16 bits), desenhada por código ---------- */
const PXW=320,PXH=180,PBW=376,PBH=212,BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const hx=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]};
const dth=(x,y,t)=>t>(BAY[(y&3)*4+(x&3)]+.5)/16;
function pxB(){const c=document.createElement('canvas');c.width=PBW;c.height=PBH;const g=c.getContext('2d'),id=g.createImageData(PBW,PBH);return{c,g,id,d:id.data}}
function ps(B,x,y,C){x|=0;y|=0;if(x<0||y<0||x>=PBW||y>=PBH)return;const i=(y*PBW+x)*4;B.d[i]=C[0];B.d[i+1]=C[1];B.d[i+2]=C[2];B.d[i+3]=255}
function pvg(B,y0,y1,stops){const P=stops.map(hx),n=P.length-1;for(let y=Math.max(0,y0);y<Math.min(PBH,y1);y++){const f=(y-y0)/(y1-y0)*n,i=Math.min(n-1,Math.floor(f)),t=f-i;for(let x=0;x<PBW;x++)ps(B,x,y,P[dth(x,y,t)?i+1:i])}}
function pridge(B,col,base,amp,seed,fr,bot=PBH,hl){const C=hx(col),H=hl&&hx(hl);for(let x=0;x<PBW;x++){const h=Math.round(base-amp*(.55*Math.sin(x*fr+seed)+.3*Math.sin(x*fr*2.3+seed*1.7)+.15*Math.sin(x*fr*5.3+seed*2.9)));for(let y=Math.max(0,h);y<bot;y++)ps(B,x,y,H&&y<h+2?H:C)}}
function prect(B,x,y,w,h,col){const C=hx(col);for(let j=0;j<h;j++)for(let i=0;i<w;i++)ps(B,x+i,y+j,C)}
function pdisc(B,cx,cy,r,col,clip){const C=hx(col);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.6&&(clip==null||cy+y<clip))ps(B,cx+x,cy+y,C)}
function pglow(B,cx,cy,rx,ry,col,k){const C=hx(col);for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const d=Math.hypot(x/rx,y/ry);if(d<1&&dth(cx+x,cy+y,(1-d)*(1-d)*k))ps(B,cx+x,cy+y,C)}}
function pline(B,x0,y0,x1,y1,col){const C=hx(col),n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1)|0;for(let i=0;i<=n;i++)ps(B,x0+(x1-x0)*i/n+.5,y0+(y1-y0)*i/n+.5,C)}
function pend(B){B.g.putImageData(B.id,0,0);return B.c}
/* trilho em perspectiva até o horizonte */
function prails(B,vx,vy,cv,tie,rail,dark){for(let k=0;k<60;k++){const t=1/(1+k*.32),y=Math.round(vy+t*(PBH-vy));if(y<=vy+1)break;const cx=vx+cv*t*t,g=2+t*70,th=Math.max(1,Math.round(t*5));prect(B,Math.round(cx-g*1.35),y,Math.round(g*2.7),th,tie)}
 for(let y=vy+1;y<PBH;y++){const t=(y-vy)/(PBH-vy),cx=vx+cv*t*t,g=2+t*70,w=Math.max(1,Math.round(t*3));for(const s of[-1,1]){const x=Math.round(cx+s*g);prect(B,x,y,w,1,rail);ps(B,x+w,y,hx(dark))}}}
const PX_SCENES=[
 {/* amanhecer sobre a Linha Mestra */ ox:[0,56],oy:[24,8],draw(){const B=pxB();pvg(B,0,100,['#1a1c46','#33285e','#5e3468','#a24a66','#e07a58','#f7bf6a','#fde6a0']);
  pglow(B,250,98,80,40,'#ffe9a8',1);pdisc(B,250,98,16,'#fff4c4',98);
  pridge(B,'#6e4a78',84,16,1.3,.021,104);pridge(B,'#4c3560',92,12,4.1,.034,106,'#6d4e7a');pridge(B,'#33354a',100,7,2.2,.05,112,'#4e4f63');
  pvg(B,100,PBH,['#8a843e','#5c6a30','#3f5426','#2d3f1c']);for(let i=0;i<300;i++){const x=(i*97)%PBW,y=104+((i*53)%108);ps(B,x,y,hx(i%3?'#93924a':'#2a3a18'))}
  prails(B,208,99,-150,'#4a2f1c','#d8cfb8','#5a4a3a');
  for(let k=0;k<7;k++){const t=1/(1+k*.55),y=99+t*(PBH-99),x=208-150*t*t+(70*t+18)*1.9,h=Math.round(4+t*58);prect(B,x,y-h,Math.max(1,t*3|0),h,'#2a1a14');prect(B,x-Math.round(t*7),y-h+1,Math.round(t*15)+1,1,'#2a1a14')}
  return pend(B)},
  anim(g,t,ox,oy){for(let i=0;i<5;i++){const x=((t*9+i*61)%420)-60-ox,y=40+i*9+Math.sin(t*1.5+i)*3-oy;g.fillStyle='#2a1838';g.fillRect(x|0,y|0,2,1);g.fillRect((x+2)|0,(y+1)|0,1,1);g.fillRect((x-1)|0,(y+1)|0,1,1)}}},
 {/* noite: o brilho do ouro além das montanhas */ ox:[48,8],oy:[16,2],draw(){const B=pxB();pvg(B,0,112,['#05061a','#0c0f2c','#1b1a42','#33284e','#55345a']);
  pglow(B,188,96,160,76,'#7a4a3a',1.2);pglow(B,188,96,120,56,'#b86a2a',1.3);pglow(B,188,96,80,38,'#f4c25a',1.5);pglow(B,188,96,40,20,'#fff1b8',1.8);
  pridge(B,'#1c1630',84,30,.4,.018,124);pridge(B,'#120e20',100,18,2.6,.03,130,'#2c2440');
  pvg(B,112,PBH,['#1e1c38','#141226','#0c0b18']);prails(B,188,111,40,'#2a2236','#8c90c0','#1a1626');return pend(B)},
  st:null,anim(g,t,ox,oy){if(!this.st){this.st=[];for(let i=0;i<70;i++)this.st.push([(i*131)%PBW,(i*71)%96,i%4])}
   for(const[x,y,k]of this.st){const on=Math.sin(t*2+x)>-.3;if(!on&&k)continue;g.fillStyle=k===0?'#fff8d8':'#9aa0d8';g.fillRect(x-ox,y-oy,1,1)}
   for(let i=0;i<14;i++){const ph=(t*.25+i*.37)%1,x=150+((i*37)%80)+Math.sin(t+i)*4-ox,y=104-ph*60-oy;g.fillStyle=ph<.7?'#ffe27a':'#b8762a';g.fillRect(x|0,y|0,1,1)}}},
 {/* o avô cruza a ponte ao pôr do sol */ ox:[10,50],oy:[20,22],draw(){const B=pxB();pvg(B,0,150,['#2a1640','#5a2048','#9a3446','#d85a3a','#f59a3e','#fbd070']);
  pglow(B,200,108,90,60,'#ffd88a',.7);pdisc(B,200,108,30,'#ffeaa0');for(let y=112;y<140;y+=4)prect(B,168,y,64,y>124?2:1,'#f59a3e');
  pridge(B,'#3a1a30',142,10,3.3,.04,PBH);prect(B,0,150,PBW,PBH-150,'#1e0c18');
  prect(B,0,116,PBW,4,'#1e0c18');for(let x=8;x<PBW;x+=26){prect(B,x,120,3,PBH-120,'#1e0c18');pline(B,x,121,x+26,150,'#1e0c18');pline(B,x+26,121,x,150,'#1e0c18');pline(B,x,150,x+26,180,'#1e0c18');pline(B,x+26,150,x,180,'#1e0c18')}
  return pend(B)},
  anim(g,t,ox,oy){const x=Math.round(-50+t*17)-ox,y=116-oy;
   for(let i=0;i<9;i++){const a=(t*1.2+i*.6)%5.4,px=x+32-a*15,py=y-30-a*6-Math.sin(a*2+i)*2,r=2+a*1.6|0;g.fillStyle=a<2?'#4a2236':'#6a3446';for(let yy=-r;yy<=r;yy++){const w=Math.round(Math.sqrt(r*r-yy*yy));g.fillRect((px-w)|0,(py+yy)|0,w*2+1,1)}}
   pxLoco(g,x,y,'#1e0c18','#ffcf6a')}},
 {/* o galpão: a velha locomotiva desperta */ ox:[28,28],oy:[32,16],draw(){const B=pxB();prect(B,0,0,PBW,PBH,'#120a06');
  for(let x=0;x<PBW;x+=12){prect(B,x,0,11,PBH,x%24?'#2c1a0e':'#24150b');prect(B,x+11,0,1,PBH,'#0c0604')}for(let y=30;y<PBH;y+=46)prect(B,0,y,PBW,3,'#3d2614');
  prect(B,128,24,120,150,'#1a0f08');pvg(B,30,170,['#fdf0c0','#f6d890','#e6b868','#b88a48']);for(let y=30;y<170;y++)for(let x=0;x<PBW;x++)if(x<134||x>242){const i=(y*PBW+x)*4;const w=x%24<12;B.d[i]=w?44:36;B.d[i+1]=w?26:21;B.d[i+2]=w?14:11}
  prect(B,108,24,26,150,'#3a2414');prect(B,242,24,26,150,'#3a2414');for(let y=28;y<170;y+=14){pline(B,108,y,133,y+12,'#24150b');pline(B,243,y,267,y+12,'#24150b')}
  for(let k=0;k<5;k++)for(let y=30;y<PBH;y++){const x0=140+k*22+(y-30)*.55;for(let x=x0|0;x<x0+9;x++)if(dth(x,y,.22*(1-(y-30)/190)))ps(B,x,y,hx('#f8dea0'))}
  prect(B,0,170,PBW,PBH-170,'#1c120a');for(let y=172;y<PBH;y+=8)prect(B,0,y,PBW,1,'#2a1a0e');prails(B,188,146,0,'#3a2414','#a89880','#2a1a0e');
  const cx=188,cy=106;pdisc(B,cx,cy,30,'#2a2a30');pdisc(B,cx,cy,26,'#3c3c44');pdisc(B,cx,cy,22,'#2e2e36');for(let a=0;a<12;a++){const r=24;ps(B,cx+Math.cos(a/12*6.283)*r,cy+Math.sin(a/12*6.283)*r,hx('#a88a5a'))}
  prect(B,cx-6,cy-48,12,20,'#24242a');prect(B,cx-9,cy-52,18,5,'#3c3c44');prect(B,cx-40,cy+26,80,9,'#7a2414');prect(B,cx-40,cy+26,80,2,'#a8402a');
  for(let i=0;i<22;i++){prect(B,cx-34+i*3,cy+35+(i%2),2,12-Math.abs(i-11),'#4a4a52')}pdisc(B,cx-30,cy+30,4,'#5a5a62');pdisc(B,cx+30,cy+30,4,'#5a5a62');
  return pend(B)},
  anim(g,t,ox,oy){const cx=188-ox,cy=106-oy,k=clamp((t-2.2)/1.2,0,1),fl=k*(Math.sin(t*23)>.7&&t<3.6?.5:1);
   if(fl>0){g.fillStyle='#fff3b0';for(let r=12;r>0;r-=3){g.globalAlpha=fl*(r===12?.25:r===9?.4:.8);g.fillRect(cx-r,cy-r+3,r*2,r*2-6)}g.globalAlpha=fl;g.fillStyle='#fffbe8';g.fillRect(cx-5,cy-5,10,10);g.globalAlpha=1}
   for(let i=0;i<26;i++){const ph=(t*.07+i*.173)%1,x=150+((i*53)%90)+Math.sin(t*.8+i)*6-ox,y=36+ph*120-oy;g.fillStyle='#fff0c0';g.globalAlpha=.85;g.fillRect(x|0,y|0,1,1)}g.globalAlpha=1}}];
/* versão da locomotiva para o quadro animado (canvas comum) */
function pxLoco(g,x,y,col,win){const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};const D=(a,b,r,c)=>{g.fillStyle=c;for(let yy=-r;yy<=r;yy++){const w=Math.round(Math.sqrt(r*r+r*.6-yy*yy));g.fillRect(x+a-w,y+b+yy,w*2+1,1)}};
 R(0,-14,44,11,col);R(2,-16,40,2,col);R(-15,-26,15,23,col);R(-17,-28,19,3,col);R(30,-24,5,9,col);R(28,-27,9,3,col);R(14,-19,7,4,col);
 R(-12,-4,62,3,col);for(let i=0;i<6;i++)R(44+i,-1,6-i,1,col);for(const wx of[10,22,34])D(wx,1,5,col);D(-6,1,4,col);
 R(-40,-16,24,15,col);D(-34,1,4,col);D(-22,1,4,col);if(win){R(-12,-23,7,6,win);R(-11,-22,5,2,'#fff6c8')}}
let pxRun=null;
function pxStart(i){const cv=$('pxv');if(!cv)return;const S=PX_SCENES[i],bg=S.bg||(S.bg=S.draw()),g=cv.getContext('2d');g.imageSmoothingEnabled=false;const T0=performance.now(),dur=S.dur||16000;
 if(pxRun)pxRun.alive=false;const run={alive:true};pxRun=run;
 (function fr(){if(!run.alive)return;const t=(performance.now()-T0)/1000,f=clamp(t*1000/dur,0,1),e=f*f*(3-2*f),ox=Math.round(lerp(S.ox[0],S.ox[1],e)),oy=Math.round(lerp(S.oy[0],S.oy[1],e));
  g.globalAlpha=1;g.drawImage(bg,-ox,-oy);S.anim(g,t,ox,oy);const fi=clamp(1-t/1.1,0,1),fo=run.out?clamp((performance.now()-run.out)/600,0,1):0,a=Math.max(fi,fo);if(a>0){g.globalAlpha=a;g.fillStyle='#000';g.fillRect(0,0,PXW,PXH);g.globalAlpha=1}
  requestAnimationFrame(fr)})();return run}
/* cena de abertura: quadros em pixel art com narração, devagar */
async function prologue(){storyUI();cineOn(true);const cap=$('cineCap'),root=$('cine');root.classList.add('px');let skip=false;
 for(let i=0;i<PRO_SHOTS.length&&!skip;i++){const run=pxStart(i),T0=performance.now(),dur=PX_SCENES[i].dur||16000;
  await waitMs(1000);cap.classList.remove('show');void cap.offsetWidth;cap.classList.add('show');await typeIn(cap,PRO_SHOTS[i].t,root,1);
  const r=await waitTap(root,Math.max(5000,dur-(performance.now()-T0)-700),$('cineSkip'));if(r==='skip')skip=true;
  cap.classList.remove('show');run.out=performance.now();await waitMs(skip?0:750);run.alive=false}
 if(pxRun)pxRun.alive=false;root.classList.remove('px');cineOn(false);document.body.classList.remove('sepia')}
/* roda a história de um momento do contrato (uma vez só) */
async function storyRun(wi,k,when){const key=wi+':'+k+':'+when;if(storyBusy||k==null)return;const lines=STORY[key];const chap=when==='start'&&k===0&&!storySeen('cap'+wi);
 if(!lines&&!chap)return;if(lines&&storySeen(key)&&!chap)return;storyBusy=true;const wasP=G.paused;if(when==='boss')G.paused=true;
 try{G.cine=true;hud(false);document.body.classList.add('talk');
  if(wi===0&&k===0&&when==='start'&&!storySeen('pro')){document.body.classList.add('sepia');await prologue();storyMark('pro')}
  if(chap){await chapterCard(wi);storyMark('cap'+wi)}
  if(lines&&!storySeen(key)){let bo=null;if(when==='boss'){bo=G.boss||G.enemies.find(e=>e.d&&e.d.boss&&!e.dead);if(bo){const c=G.cars[0];CUT.tgt=V3(lerp(bo.x,c.cx,.3),lerp(bo.y,c.cy,.3)+1,lerp(bo.z,c.cz,.3));CUT.zoom=1.35;CUT.on=true}}
   await playDialog(lines);CUT.on=false;storyMark(key)}}
 finally{storyBusy=false;G.cine=false;CUT.on=false;document.body.classList.remove('talk');if(when==='boss')G.paused=wasP;if(G.state==='play'||G.state==='station')hud(true)}}
function storyReset(){PROF.story={};profSave();toast('História reiniciada','As cenas aparecem de novo nos contratos')}

setTimeout(()=>{storyUI();const f=document.querySelector('#coach .face');if(f)f.innerHTML=portSVG('tonico')},0);
/* ================= pós-processamento estilo HD-2D ================= */
/* tilt-shift (bordas desfocadas como maquete), bloom suave, gradação de cor, vinheta e névoa de altura */
var POST={q:2,on:true,ok:false,fy:.5,ft:[],auto:true};
const FSV='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
function postInit(){try{const r=renderer,gl2=r.capabilities.isWebGL2;
 POST.scene=new THREE.Scene();POST.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,2,0,0,2],2));
 POST.quad=new THREE.Mesh(g,null);POST.quad.frustumCulled=false;POST.scene.add(POST.quad);
 const opt={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:false};
 POST.rt=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat});POST.mob=(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches)||Math.min(innerWidth,innerHeight)<600;if(gl2&&!POST.mob)POST.rt.samples=4;
 if(gl2||r.extensions.has('WEBGL_depth_texture')){POST.rt.depthTexture=new THREE.DepthTexture(4,4);POST.rt.depthTexture.type=THREE.UnsignedIntType;}
 POST.h1=new THREE.WebGLRenderTarget(4,4,opt);POST.h2=new THREE.WebGLRenderTarget(4,4,opt);POST.q1=new THREE.WebGLRenderTarget(4,4,opt);POST.q2=new THREE.WebGLRenderTarget(4,4,opt);
 POST.blur=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:FSV,depthTest:false,depthWrite:false,
  fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227027;c+=(texture2D(t,vUv+d*1.384615).rgb+texture2D(t,vUv-d*1.384615).rgb)*.316216;c+=(texture2D(t,vUv+d*3.230769).rgb+texture2D(t,vUv-d*3.230769).rgb)*.070270;gl_FragColor=vec4(c,1.);}'});
 POST.copy=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:FSV,depthTest:false,depthWrite:false,fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.);}'});
 POST.comp=new THREE.ShaderMaterial({uniforms:{tS:{value:null},tB:{value:null},tC:{value:null},fy:{value:.5},band:{value:.2},tilt:{value:1},bloom:{value:.5},thr:{value:.72},
   warm:{value:1},sat:{value:1.12},vig:{value:.36},haze:{value:new THREE.Color('#ffe6c4')},hazeK:{value:.12},night:{value:0},time:{value:0},asp:{value:1},hq:{value:1},tD:{value:null},px:{value:new THREE.Vector2(1,1)},ink:{value:1},drng:{value:419}},
  vertexShader:FSV,depthTest:false,depthWrite:false,fragmentShader:`
uniform sampler2D tS,tB,tC,tD;uniform float fy,band,tilt,bloom,thr,warm,sat,vig,hazeK,night,time,asp,hq,ink,drng;uniform vec2 px;uniform vec3 haze;varying vec2 vUv;
float dz(vec2 o){return texture2D(tD,vUv+o*px).r*drng;}
float vnp(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),b=fract(sin(dot(i+vec2(1,0),vec2(127.1,311.7)))*43758.5),c=fract(sin(dot(i+vec2(0,1),vec2(127.1,311.7)))*43758.5),d=fract(sin(dot(i+vec2(1,1),vec2(127.1,311.7)))*43758.5);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float h12(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 s=texture2D(tS,vUv).rgb,b=texture2D(tB,vUv).rgb,c=texture2D(tC,vUv).rgb;
 /* tilt-shift: faixa nítida no centro de interesse, bordas como maquete */
 float dy=abs(vUv.y-fy),k=smoothstep(band,band+.34,dy)*tilt;k=k*k*(3.-2.*k);
 vec3 col=mix(s,mix(b,c,smoothstep(.35,1.,k)*hq),k);
 /* exposição automática leve: cenas muito escuras ganham um pouco de luz */
 vec3 av=texture2D(tC,vec2(.3,.3)).rgb+texture2D(tC,vec2(.7,.3)).rgb+texture2D(tC,vec2(.5,.5)).rgb+texture2D(tC,vec2(.3,.7)).rgb+texture2D(tC,vec2(.7,.7)).rgb;
 float la=dot(av,vec3(.299,.587,.114))*.2;col*=clamp(.32/max(la,.05),1.,1.25);
 /* bloom suave e quente */
 vec3 bc=mix(b,c,.6);float l=dot(bc,vec3(.299,.587,.114));vec3 bl=bc*smoothstep(thr,thr+.35,l);
 col+=bl*bloom*vec3(1.05,.95,.82);
 /* névoa de altura: o fundo (topo da tela) fica mais leve e quente */
 col=mix(col,haze,hazeK*smoothstep(.35,1.05,vUv.y));
 /* gradação: sombras frias, luzes quentes, contraste em S */
 float L=dot(col,vec3(.299,.587,.114));
 col=mix(col,col*vec3(.9,.97,1.12)+vec3(.0,.01,.03),(1.-smoothstep(.0,.45,L))*.55*warm);
 col=mix(col,col*vec3(1.07,1.0,.88),smoothstep(.45,1.,L)*.5*warm);
 col=mix(vec3(L),col,sat);
 col=clamp(col,0.,1.);col=col*col*(3.-2.*col)*.32+col*.68;col=pow(col,vec3(.82));
 /* identidade: nanquim e papel (contorno de tinta, hachuras nas sombras, fibra do papel) */
 if(ink>.01){float c0=dz(vec2(0.));if(c0<drng*.999){
  /* oclusão de ambiente: cantos, encostas e o chão junto às coisas escurecem (sombra de contato) */
  float ao=0.;for(int i=0;i<4;i++){float an=float(i)*.785+.2;vec2 dv=vec2(cos(an),sin(an));
   float d1=c0-.5*(dz(dv*7.)+dz(-dv*7.));ao+=smoothstep(.04,.35,d1)*(1.-smoothstep(1.4,3.2,d1));
   if(hq>.5){float d2=c0-.5*(dz(dv*16.)+dz(-dv*16.));ao+=smoothstep(.08,.6,d2)*(1.-smoothstep(2.5,5.,d2));}}
  ao/=hq>.5?6.:3.;col*=1.-clamp(ao*1.1,0.,.35)*ink*(1.-k*.5);col=mix(col,col*vec3(.92,.94,1.06),clamp(ao*1.2,0.,1.)*.3);
  float l1=abs(dz(vec2(1.,0.))+dz(vec2(-1.,0.))-2.*c0),l2=abs(dz(vec2(0.,1.))+dz(vec2(0.,-1.))-2.*c0),l3=abs(dz(vec2(1.,1.))+dz(vec2(-1.,-1.))-2.*c0),l4=abs(dz(vec2(1.,-1.))+dz(vec2(-1.,1.))-2.*c0);
  float e=smoothstep(.10,.45,max(max(l1,l2),max(l3,l4)));e*=1.-smoothstep(.55,1.,k)*.6;
  col=mix(col,col*vec3(.3,.22,.17),e*.7*ink);}
  vec2 fp=gl_FragCoord.xy;float Lh=dot(col,vec3(.299,.587,.114));
  float h1=smoothstep(.55,.8,abs(fract((fp.x+fp.y)/5.)-.5)*2.),h2=smoothstep(.55,.8,abs(fract((fp.x-fp.y)/5.)-.5)*2.);
  float hz=(1.-smoothstep(.08,.26,Lh))*h1*.11+(1.-smoothstep(.03,.13,Lh))*h2*.09;col*=1.-hz*ink*(1.-k*.7);
  float fib=vnp(fp*vec2(.9,.06))*.5+vnp(fp*.35)*.5;col*=mix(1.,.955+fib*.08,ink);}
 /* vinheta */
 vec2 q=vUv-.5;q.x*=asp;float v=1.-vig*smoothstep(.35,1.05,length(q)*1.25);col*=v;
 col+=(h12(vUv*vec2(1733.,977.)+time)-.5)*.012;
 gl_FragColor=vec4(col,1.);}`});
 POST.ok=true;postSize()}catch(e){console.warn('post off',e);POST.ok=false}}
/* confere uma vez se a profundidade chega certa (alguns celulares entregam lixo); se não, desliga só o nanquim */
function postDepthCheck(){if(POST.dOk!==undefined||!POST.rt.depthTexture)return;POST.dChkN=(POST.dChkN||0)+1;if(POST.dChkN<40)return;
 try{if(!POST.dchk){POST.dchk=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:FSV,depthTest:false,depthWrite:false,fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){float d=texture2D(t,vUv).r;gl_FragColor=vec4(d,fract(d*255.),0.,1.);}'});POST.drt=new THREE.WebGLRenderTarget(8,8,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false})}
  POST.dchk.uniforms.t.value=POST.rt.depthTexture;pass(POST.dchk,POST.drt);const px=new Uint8Array(256);renderer.readRenderTargetPixels(POST.drt,0,0,8,8,px);
  let mn=1e9,mx=-1,dist=new Set();for(let i=0;i<64;i++){const v=px[i*4]*256+px[i*4+1];mn=Math.min(mn,v);mx=Math.max(mx,v);dist.add(v>>4)}
  /* válida: nem tudo igual, nem tudo no fundo, nem ruído (muitos valores soltos numa grade 8x8 de uma cena contínua ainda é aceitável) */
  POST.dOk=mx>mn+2&&mn<65000&&px[0]+px[1]+px[2]>=0;POST.dInfo=[mn,mx,dist.size]}catch(e){POST.dOk=false}}
function postSize(){if(!POST.ok)return;const r=renderer,pr=r.getPixelRatio(),w=Math.max(4,Math.round(innerWidth*pr)),h=Math.max(4,Math.round(innerHeight*pr));
 POST.rt.setSize(w,h);if(POST.rt.depthTexture){POST.rt.depthTexture.image.width=w;POST.rt.depthTexture.image.height=h}POST.h1.setSize(w>>1,h>>1);POST.h2.setSize(w>>1,h>>1);POST.q1.setSize(w>>2,h>>2);POST.q2.setSize(w>>2,h>>2);POST.comp.uniforms.asp.value=w/h}
function pass(mat,tgt){POST.quad.material=mat;renderer.setRenderTarget(tgt);renderer.render(POST.scene,POST.cam)}
function blurPass(src,a,b,sc){const U=POST.blur.uniforms;U.t.value=src.texture;U.d.value.set(sc/a.width,0);pass(POST.blur,a);U.t.value=a.texture;U.d.value.set(0,sc/a.height);pass(POST.blur,b)}
function postRender(dt){const r=renderer;
 if(!POST.ok||!POST.on||POST.q===0){r.setRenderTarget(null);r.render(scene,camera);return}
 r.setRenderTarget(POST.rt);r.render(scene,camera);
 POST.copy.uniforms.t.value=POST.rt.texture;pass(POST.copy,POST.h1);blurPass(POST.h1,POST.h2,POST.h1,1.6);
 if(POST.q>1){POST.copy.uniforms.t.value=POST.h1.texture;pass(POST.copy,POST.q1);blurPass(POST.q1,POST.q2,POST.q1,2.2);blurPass(POST.q1,POST.q2,POST.q1,3.2)}
 const U=POST.comp.uniforms;U.tS.value=POST.rt.texture;U.tD.value=POST.rt.depthTexture;if(G.state==='play')postDepthCheck();{const dp=innerWidth*camera.zoom/(camera.right-camera.left)*renderer.getPixelRatio(),t=clamp((dp-14)/30,0,1);U.ink.value=POST.rt.depthTexture&&POST.dOk!==false?.3+.7*t*t*(3-2*t):0}U.px.value.set(Math.max(1,renderer.getPixelRatio()*.8)/POST.rt.width,Math.max(1,renderer.getPixelRatio()*.8)/POST.rt.height);U.drng.value=camera.far-camera.near;U.tB.value=POST.h1.texture;U.tC.value=(POST.q>1?POST.q1:POST.h1).texture;U.hq.value=POST.q>1?1:0;
 /* foco: onde está o trem na tela */
 let fy=.5;if(G.cars&&G.cars[0]&&G.state!=='title'){const c=trainCenter();_v.set(c.x,c.y+1,c.z).project(camera);fy=clamp((_v.y+1)/2,.15,.85)}
 POST.fy=lerp(POST.fy,fy,Math.min(1,dt*4));U.fy.value=POST.fy;
 const b=G.bio||{},snow=(b.snow||0),mine=(b.mine||0),nt=typeof DAY!=='undefined'?(DAY.night||0):0;
 U.band.value=G.state==='station'?.2:G.state==='title'?.16:.24;U.tilt.value=G.state==='title'?1:.9;
 U.bloom.value=(.5+nt*.4+mine*.3)*(1-.65*snow);U.thr.value=.7+snow*.2-nt*.25;U.hazeK.value=(.13-mine*.1)*(1-nt*.7);U.warm.value=1-nt*.5;
 U.time.value=(U.time.value+dt)%10;U.vig.value=.2+nt*.12;
 pass(POST.comp,null)}
/* qualidade automática: se o aparelho sofrer, simplifica */
function postAuto(dt){if(!POST.auto||!POST.ok)return;POST.ft.push(dt);if(POST.ft.length<90)return;const a=POST.ft.reduce((x,y)=>x+y)/POST.ft.length;POST.ft.length=0;
 if(a>1/32&&POST.q>0){POST.q--;gfxApply();gfxBtn()}}
/* ================= interface ================= */
const ECOL={goblin:'#7cc34a',bat:'#8a6ab8',bomber:'#e0503a',thrower:'#3f6fae',shield:'#9aa3ad',wolf:'#8a8f99',salam:'#ff8a3a',mole:'#8d6447',brute:'#c9a77d',king:'#ffd04a',sgolem:'#e6b27a',yeti:'#dff6ff',golem:'#7ff0ff',...ECOL0};
const coin=n=>`<span class="coin"></span> ${n}`;
const fmtT=t=>{const m=Math.floor(t/60),s=Math.floor(t%60);return m+':'+String(s).padStart(2,'0')};

/* ---------- estatísticas das torres ---------- */
function tstats(type,lvl){const L=TTYPES[type].lv[lvl-1];let dps=L.dmg*(L.rate||1),ex=[];
 if(type==='can'){ex=[['Área',L.splash]]}
 if(type==='mor'){ex=[['Área',L.splash],['Mín.',L.min]]}
 if(type==='tes'){ex=[['Alvos',L.chain]]}
 if(type==='bal'){ex=[['Perfura',L.pierce]]}
 if(type==='gel'){ex=[['Lentidão',Math.round(L.slow*100)+'%']]}
 if(type==='fla'){ex=[['Queima',L.burn+'/s']]}
 if(L.sp)ex=specEx(type,L);
 return{dps:Math.round(dps),range:L.range,ex}}
function statLine(type){const s=tstats(type,1);return`${s.dps} dano/s · alcance ${s.range}`}
function sbar(label,cur,nxt,max,fmt=v=>v){return`<div class="sbar"><span>${label}</span><div class="trk">${nxt!=null&&nxt>cur?`<i class="gh" style="width:${Math.min(100,nxt/max*100)}%"></i>`:''}<i class="cu" style="width:${Math.min(100,cur/max*100)}%"></i></div><b>${fmt(cur)}${nxt!=null&&nxt!==cur?` <em>→ ${fmt(nxt)}</em>`:''}</b></div>`}

/* ---------- HUD ---------- */
const avW=()=>G.end?WORLDS.length-1:G.wi;
function hud(on){$('hud').classList.toggle('hidden',!on);if(!on)forkShow(false);
 if(on){const rl=$('routeLine');rl.querySelectorAll('.rdot').forEach(d=>d.remove());W.st.forEach((s,i)=>{const d=document.createElement('i');d.className='rdot'+(i===W.st.length-1?' end':'');d.style.left=(s/TL*100)+'%';d.dataset.i=i;rl.appendChild(d)});buildTools()}}
function buildTools(){const tb=$('tools');tb.innerHTML=TOOLK.slice(1).filter(k=>G.tl[k]>0).map(k=>`<button class="tool" data-k="${k}" aria-label="${TOOLS[k].name}">${ICON[k]}<i class="key">${TOOLK.indexOf(k)+1}</i></button>`).join('')}
let _goldShown=-1,_hpShown=-1;
function hudUpdate(){objHud();if(G.sv)svHud();
 const g=Math.floor(G.gold);if(g!==_goldShown){_goldShown=g;$('gold').textContent=g}
 const mx=hpMax(),f=G.hp/mx;if(G.hp!==_hpShown){_hpShown=G.hp;$('hpFill').style.width=(f*100)+'%';$('hpFill').style.background=f>.5?'linear-gradient(180deg,#8ee26f,#4fae3c)':f>.25?'linear-gradient(180deg,#ffd45a,#e0a02a)':'linear-gradient(180deg,#ff7a5a,#c8382c)';$('hpTxt').textContent=Math.ceil(G.hp)+' / '+mx}
 if(G.hitT>0){G.hitT-=1/60;$('hpBox').classList.add('hit')}else $('hpBox').classList.remove('hit');
 $('routeFill').style.width=(G.s/TL*100)+'%';$('routeTrain').style.left=(G.s/TL*100)+'%';
 document.querySelectorAll('.rdot').forEach(d=>d.classList.toggle('done',W.st[d.dataset.i]<=G.s+.5));
 const ep=G.end?`<b>Trecho ${G.end.leg+1}</b> · ${Math.round(endDist())} m · `:'';const lbl=G.state==='station'?`${ep}<b>${W.names[G.ns]}</b> · parado na estação`:G.state==='play'?`${ep}<b>Onda ${G.ns}/${NWAVES}</b>${G.risk?' <span class="risk">desvio</span>':''} · rumo a ${W.names[G.ns]} · ${Math.max(0,Math.round(W.st[G.ns]-G.s))} m`:'';
 if($('routeLbl')._l!==lbl){$('routeLbl')._l=lbl;$('routeLbl').innerHTML=lbl}
 const mxd=dynMax();const pips=$('dynPips');if(pips.children.length!==mxd){pips.innerHTML='<i></i>'.repeat(mxd)}
 [...pips.children].forEach((p,i)=>p.classList.toggle('on',i<G.dyn));$('bDyn').style.setProperty('--cd',(G.dyn>=mxd?360:G.dynCd/DYN_RECH*360)+'deg');$('bDyn').classList.toggle('empty',G.dyn<1);
 const play=G.state==='play';$('bDyn').style.visibility=play?'visible':'hidden';$('tools').style.visibility=play?'visible':'hidden';$('dynHint').style.visibility=play&&G.time<60?'visible':'hidden';
 for(const b of $('tools').children){const k=b.dataset.k,cd=G.tcd[k],mxc=G.tcdMax[k]||1;b.style.setProperty('--cd',(cd>0?(1-cd/mxc)*360:360)+'deg');b.classList.toggle('cool',cd>0);b.classList.toggle('active',k==='ovr'&&G.ovrT>0)}
 {const bb=G.boss||G.sub;if(bb)$('bossFill').style.width=Math.max(0,bb.hp/bb.max*100)+'%'}}
function bumpGold(){const e=$('goldTxt');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
let _banT=0;function banner(t,s){const b=$('banner');b.querySelector('.t').textContent=t;b.querySelector('.s').textContent=s||'';b.classList.add('on');clearTimeout(_banT);_banT=setTimeout(()=>b.classList.remove('on'),2600)}
let _wT=0;function warn(t){const w=$('warn');w.textContent=t;w.classList.add('on');clearTimeout(_wT);_wT=setTimeout(()=>w.classList.remove('on'),2000)}
let _iT=0;function introEnemy(t){const d=ETYPES[t];if(d.boss||!d.desc)return;const c=$('intro');c.querySelector('.disp').textContent=d.name;c.querySelector('p').textContent=d.desc;const pi=c.querySelector('.por');const u=enemyPortrait(t);pi.src=u||'';pi.style.display=u?'':'none';c.style.setProperty('--ec',ECOL[t]||'#fff');c.classList.add('on');clearTimeout(_iT);_iT=setTimeout(()=>c.classList.remove('on'),4800)}
function showBoss(on,name,who){const bb=$('bossBar');bb.classList.toggle('hidden',!on);who=who||G.boss;bb.classList.toggle('sub',!!(who&&who.sub));if(name){$('bossName').textContent=name;const bp=$('bossPor');if(bp&&who){const u=enemyPortrait(who.type);bp.src=u;bp.style.display=u?'':'none'}}}

/* ---------- loja ---------- */
let shopInfo={};
/* ---------- estação: tudo pelas fichas sobre o trem ---------- */
function openShop(i,bonus,fresh,rep){document.body.classList.add('shopping');selCar=-1;shopInfo={i,bonus,fresh,rep};G.sel=-1;ringClose();$('sta').classList.remove('hidden');renderShop()}
function closeShop(){selCar=-1;$('clist').classList.add('hidden');ringClose();document.body.classList.remove('shopping');$('sta').classList.add('hidden');G.sel=-1;$('stags').innerHTML=''}
/* ---------- estação por vagão: fichas na vitrine, lista ao lado do vagão escolhido ---------- */
const carName=k=>k===0?'Locomotiva':'Vagão '+k;
function carKeys(k){const c=G.cars[k];if(!c)return[];const r=[];G.slots.forEach((s,i)=>{if(c.slots.includes(s))r.push({i})});
 if(k===0)r.push({e:'far'},{e:'armor'},{e:'tool'});if(k===1)r.push({e:'lamp'});if(k>0)r.push({e:'c'+k});if(k===G.cars.length-1&&G.wagons<3)r.push({e:'wagon'});return r}
function rowInfo(o,gold){if(o.i!=null){const t=G.slots[o.i].tur;if(!t)return{ic:'<b class="pl">+</b>',n:'Lugar vazio',sub:'Construir uma torre',up:availT(avW()).some(k=>gold>=tCost(k)),e:1};
  return{ic:ICON[t.type],n:specName(t),sub:t.lvl>3?'Especializada':'Nível '+t.lvl+(t.lvl===3?' · pode especializar':''),up:t.lvl<3?gold>=upCost(t.type,t.lvl):t.lvl===3&&gold>=specCost(t.type)}}
 const k=o.e;let n=EQN[k],sub='';if(k==='far'||k==='lamp')sub='Nível '+eqInfo(k,gold).lv;else if(k==='armor'){n='Oficina';sub='Consertar e blindar'}else if(k==='tool')sub='Dinamite e ferramentas';else if(k==='wagon'){n='Novo vagão';sub='Mais 2 lugares para torres'}else{const cur=G.wmod&&G.wmod[+k[1]-1];n='Carga especial';sub=cur?WMOD[cur].n:'Escolha a carga'}
 return{ic:ICON[eqIc(k)],n,sub,up:eqCan(k,gold)}}
let clRows=[];
function clistRender(gold){const el=$('clist');if(!el)return;const on=G.state==='station'&&selCar>=0&&ringI<0&&!ringE&&G.cars[selCar];if(!on){el.classList.add('hidden');return}
 clRows=carKeys(selCar);const N=G.cars.length;
 el.innerHTML=`<div class="clh"><button data-cl="prev" aria-label="Anterior"${N<2?' disabled':''}>‹</button><b>${carName(selCar)}</b><button data-cl="next" aria-label="Próximo"${N<2?' disabled':''}>›</button><button class="x" data-cl="close" aria-label="Fechar">✕</button></div><div class="clr">`
  +clRows.map((o,j)=>{const r=rowInfo(o,gold);return`<button class="row${r.e?' e':''}" data-j="${j}">${r.ic}<span><b>${r.n}</b><i>${r.sub}</i></span>${r.up?'<em>▲</em>':''}</button>`}).join('')+`</div>`;el.classList.remove('hidden')}
function carSel(k){const N=G.cars.length;selCar=k<0?-1:((k%N)+N)%N;ringClose();sfx(k<0?'close':'open');renderShop()}
/* marcadores sobre os lugares do trem */
function stagsRender(gold){const c=$('stags');if(selCar>=0){c.innerHTML='<i hidden></i>';return}
 c.innerHTML=G.cars.map((car,k)=>{const R=carKeys(k).map(o=>rowInfo(o,gold));return`<button data-car="${k}" class="car${R.some(r=>r.e)?' hasE':''}${R.some(r=>r.up)?' can':''}" aria-label="${carName(k)}">${ICON[k?'wagon':'loco']}<span>${carName(k)}</span>${R.some(r=>r.up)?'<em>▲</em>':''}</button>`}).join('');return;
 c.innerHTML=G.slots.map((s,i)=>{const t=s.tur,up=t&&(t.lvl<3?gold>=upCost(t.type,t.lvl):t.lvl===3&&gold>=specCost(t.type));
  return`<button data-i="${i}" class="${t?'t':'e'}${i===ringI&&!ringE?' on':''}" aria-label="Lugar ${i+1}">${t?ICON[t.type]+`<span class="pp">${'<i></i>'.repeat(Math.min(3,t.lvl))}${t.lvl>3?`<i class="sp s${t.lvl-3}"></i>`:''}</span>${up?'<em>▲</em>':''}`:'<b>+</b>'}</button>`}).join('')
 +eqTags().map(k=>{const can=eqCan(k,gold);return`<button data-e="${k}" class="eq${ringE===k?' on':''}${k==='tool'?' tl':''}${k[0]==='c'?' cg':''}" aria-label="${EQN[k]}">${ICON[eqIc(k)]}${can?'<em>▲</em>':''}</button>`}).join('')}
const EQN={far:'Farol',lamp:'Lampiões',armor:'Oficina',wagon:'Vagão',tool:'Ferramentas'},EQI={far:'far',lamp:'lamp',armor:'wrench',wagon:'wagon',tool:'toolbox'};
const eqTags=()=>['far',...(G.cars[1]?['lamp']:[]),'armor','tool',...(G.wagons<3?['wagon']:[]),...G.cars.slice(1).map((c,i)=>'c'+(i+1))];
for(const k of['c1','c2','c3']){EQN[k]='Carga do vagão '+k[1];EQI[k]='wcargo'}
const eqIc=k=>k[0]==='c'&&k.length===2&&G.wmod&&G.wmod[+k[1]-1]?WMOD[G.wmod[+k[1]-1]].ic:EQI[k];
function eqCan(k,gold){if(k[0]==='c'&&k.length===2)return!(G.wmod&&G.wmod[+k[1]-1])&&gold>=wmCost('pai');if(k==='tool')return toolItems(gold).some(it=>!it.dis);if(k==='armor')return!eqInfo('rep',gold).dis||!eqInfo('armor',gold).dis;const q=eqInfo(k,gold);return!q.dis}
function eqPos(k,v){const c0=G.cars[0];if(!c0)return false;
 if(k==='far'){c0.lamp.getWorldPosition(v);v.y+=.9;v.x+=c0.fx*.6;v.z+=c0.fz*.6;return true}
 if(k==='lamp'){const c=G.cars[1];if(!c)return false;v.set(c.cx+CAMHL[0]*1.7*TS,c.cy+.6*TS,c.cz+CAMHL[1]*1.7*TS);return true}
 if(k==='armor'){v.set(c0.cx+(CAMHL[0]*1.7+c0.fx*.9)*TS,c0.cy+.6*TS,c0.cz+(CAMHL[1]*1.7+c0.fz*.9)*TS);return true}
 if(k==='tool'){v.set(c0.cx+(CAMHL[0]*1.7-c0.fx*1.1)*TS,c0.cy+.6*TS,c0.cz+(CAMHL[1]*1.7-c0.fz*1.1)*TS);return true}
 if(k==='wagon'){const lc=G.cars[G.cars.length-1],p=tpos(sBack(G.s,lc.off+4.4*TS),{});v.set(p.x,p.y+1.1*TS,p.z);return true}
 if(k[0]==='c'&&k.length===2){const c=G.cars[+k[1]];if(!c)return false;v.set(c.cx-CAMHL[0]*1.5*TS,c.cy+.9*TS,c.cz-CAMHL[1]*1.5*TS);return true}return false}
const carOf=()=>{if(ringE)return ringE[0]==='c'&&ringE.length===2?G.cars[+ringE[1]]:ringE==='lamp'?G.cars[1]:ringE==='wagon'?G.cars[G.cars.length-1]:G.cars[0];const sl=G.slots[ringI];return sl?G.cars.find(c=>c.slots.includes(sl)):null};
function stagsUpdate(){const c=$('stags');if(ringI>=0||ringE)ringPos();if(G.state!=='station'||!c.firstChild){if(c.firstChild)c.innerHTML='';return}
 const W0=innerWidth,H0=innerHeight,ppu=W0*camera.zoom/(camera.right-camera.left),ts=clamp(ppu*1.25,34,48);
 if(Math.abs((c._ts||0)-ts)>.5){c._ts=ts;c.style.setProperty('--ts',ts.toFixed(1)+'px')}
 const sb=$('staBar').getBoundingClientRect();if(sb.height){const v=(H0-sb.top+8).toFixed(0)+'px';if(c._rdb!==v){c._rdb=v;document.documentElement.style.setProperty('--rdb',v)}}
 const blk=['staBar','rdet'].map(id=>$(id)).filter(e=>e&&!e.classList.contains('hidden')&&e.offsetParent!==null).map(e=>e.getBoundingClientRect());
 const open=ringI>=0||ringE,P=[];
 for(const b of c.children){if(b.dataset.car!=null){const cr=G.cars[+b.dataset.car];if(!cr){b.style.display='none';continue}_v.set(cr.cx,cr.cy+3.7*TS,cr.cz)}else if(b.dataset.e){if(!eqPos(b.dataset.e,_v)){b.style.display='none';continue}}else{const sl=G.slots[+b.dataset.i];if(!sl){b.style.display='none';continue}sl.anchor.getWorldPosition(_v);_v.y+=sl.tur?1.5:.6}_v.project(camera);
  const x=(_v.x+1)/2*W0,y=(1-_v.y)/2*H0,me=open&&(b.dataset.e?b.dataset.e===ringE:+b.dataset.i===ringI);
  const hid=me||x<14||x>W0-14||y<14||y>H0-14||blk.some(r=>x>r.left-12&&x<r.right+12&&y>r.top-12&&y<r.bottom+12);
  b.style.display=hid?'none':'';b.classList.toggle('dim',!!open);if(!hid){const eq=!!b.dataset.e,car=b.dataset.car!=null,sp=W0<H0&&!car?ts*.5:0;P.push({b,x,y:y+(eq?sp:-sp),eq,car})}}
 /* afasta ícones que se encostam (equipamentos descem, torres sobem) */
 const md=ts*1.08;for(let it=0;it<8;it++){let mv=false;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],q=P[j];let dx=q.x-a.x,dy=q.y-a.y;const d=Math.hypot(dx,dy),md2=a.car||q.car?Math.max(md,78):md;if(d>=md2)continue;mv=true;
  if(d<.5){dx=0;dy=a.eq===q.eq?1:(q.eq?1:-1)}else{dx/=d;dy/=d}if(a.eq!==q.eq){const s=q.eq?1:-1;dy=Math.abs(dy)*s+.6*s;const m=Math.hypot(dx,dy);dx/=m;dy/=m}
  const push=(md2-d)/2+.5;a.x-=dx*push;a.y-=dy*push;q.x+=dx*push;q.y+=dy*push}if(!mv)break}
 for(const o of P){o.b.style.left=o.x.toFixed(1)+'px';o.b.style.top=o.y.toFixed(1)+'px'}}
/* menu circular sobre o lugar do trem: 1º toque mostra os detalhes, 2º toque confirma */
let ringI=-1,ringE=null,ringPick=-1,ringItems=[];const AIMN={near:'Ameaça',strong:'Forte',air:'Voadores'};
const AIMD={near:'Atira no inimigo mais perto do trem.',strong:'Atira no inimigo com mais vida.',air:'Prefere os voadores.'};
const AIMSVG='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="none" stroke="#ffd04a" stroke-width="3.5"/><circle cx="20" cy="20" r="3.5" fill="#ff6a4a"/><path d="M20 3v9M20 28v9M3 20h9M28 20h9" stroke="#fff3dc" stroke-width="3.5" stroke-linecap="round"/></svg>';
function ringClose(){ringPick=-1;ringItems=[];$('rdet').classList.add('hidden');$('rfoc').classList.remove('on');if(ringI<0&&!ringE&&!$('ring').firstChild)return;ringI=-1;ringE=null;G.sel=-1;const r=$('ring');r.classList.add('hidden');r.innerHTML='';clistRender(Math.floor(G.gold))}
function toolItems(gold){const av=availK(avW());return TOOLK.filter(k=>av.includes(k)).map(k=>{const T=TOOLS[k];
 const lv=k==='dyn'?G.dynLv+1:G.tl[k],max=k==='dyn'?3:2,cost=k==='dyn'?(G.dynLv<2?T.cost[G.dynLv]:0):(lv<2?T.cost[lv]:0),mx=lv>=max;
 return{a:'tool',d:`data-k="${k}"`,ic:ICON[k],lb:mx?'Máx.':coin(cost),dis:mx||gold<cost,cls:mx||!lv?'':'up',tt:T.name,lv,max,
  det:{n:T.name,ic:ICON[k],lv,max,desc:T.desc,st:[[lv?'Agora':'Compra',lv?toolInfo(k,lv):toolInfo(k,1),!mx&&lv?toolInfo(k,lv+1):null]],btn:mx?'Nível máximo':(lv?'Melhorar ':'Comprar ')+coin(cost),note:k==='dyn'?'':'Use na viagem pelos botões ao lado da dinamite (teclas 2 a 5).'}}})}
function eqDet(q){return{n:q.n,ic:q.ic,lv:q.lv,max:q.max,desc:q.desc,st:q.st,btn:q.btn,note:q.note}}
function ringBuild(gold){const sl=G.slots[ringI],items=[];let mid,nm;
 if(ringE){const k=ringE;mid=ICON[eqIc(k)];nm=EQN[k];
  if(k==='far'||k==='lamp'){const q=eqInfo(k,gold);nm=q.n+' · Nv '+q.lv;items.push({a:k,ic:ICON.up,lb:q.lv>=3?'Máx.':coin(q.cost),dis:q.dis,tt:'Melhorar',cls:'up',det:eqDet(q)});
   const b=eqInfo('beam',gold);items.push({a:'none',ic:ICON.beam,lb:b.lv?'Nv '+b.lv:ICON.lock,dis:true,tt:b.n,cls:'aim',det:eqDet(b)})}
  else if(k==='armor'){const r2=eqInfo('rep',gold),q=eqInfo('armor',gold);items.push({a:'rep',ic:ICON.wrench,lb:r2.cost>0?coin(r2.cost):'Cheio',dis:r2.dis,tt:'Consertar',cls:'up',det:eqDet(r2)},{a:'armor',ic:ICON.armor,lb:q.lv>=3?'Máx.':coin(q.cost),dis:q.dis,tt:'Blindagem',det:eqDet(q)})}
  else if(k==='tool'){items.push(...toolItems(gold));nm='Ferramentas'}
  else if(k[0]==='c'&&k.length===2){items.push(...wmItems(+k[1],gold));const cur=G.wmod&&G.wmod[+k[1]-1];nm=cur?WMOD[cur].n:'Vagão '+k[1]+' · escolha a carga'}
  else{const q=eqInfo('wagon',gold);items.push({a:'wagon',ic:ICON.wagon,lb:coin(q.cost),dis:q.dis,tt:'Engatar vagão',cls:'up',det:eqDet(q)})}}
 else if(!sl.tur){for(const k of availT(avW())){const T=TTYPES[k],s1=tstats(k,1);items.push({a:'buy',d:`data-t="${k}"`,ic:ICON[k],lb:coin(tCost(k)),dis:gold<tCost(k),tt:T.name,t:k,
   det:{n:T.name,ic:ICON[k],desc:T.desc,st:[['Dano/s',s1.dps],['Alcance',s1.range],...s1.ex],btn:'Comprar '+coin(tCost(k))}})}mid='<b>+</b>';nm='Construir torre'}
 else{const t=sl.tur,T=TTYPES[t.type],uc=t.lvl<3?upCost(t.type,t.lvl):0,cur=tstats(t.type,t.lvl),nx=t.lvl<3?tstats(t.type,t.lvl+1):null;nm=specName(t)+' · Nv '+Math.min(4,t.lvl);
  if(t.lvl===3){const sc=specCost(t.type);for(let j=0;j<2;j++){const S=T.lv[3+j],ns=tstats(t.type,4+j),ic=ICON[t.type+(j?'B':'A')];items.push({a:'spec',d:`data-s="${4+j}"`,ic,lb:coin(sc),dis:gold<sc,tt:S.name,cls:'up sp s'+(j+1),
   det:{n:S.name,ic,desc:S.desc,st:[['Dano/s',cur.dps,ns.dps],['Alcance',cur.range,ns.range],...ns.ex],note:'Escolha um dos dois caminhos. Para trocar depois, só vendendo a torre.',btn:'Especializar '+coin(sc)}})}}
  else if(t.lvl>3){const S=T.lv[t.lvl-1];items.push({a:'none',ic:ICON[t.type+(t.lvl===4?'A':'B')],lb:'Nv 4',dis:true,tt:S.name,cls:'aim',det:{n:S.name,ic:ICON[t.type+(t.lvl===4?'A':'B')],desc:S.desc,st:[['Dano/s',cur.dps],['Alcance',cur.range],...cur.ex],note:'Torre especializada: nível máximo.'}})}
  else items.push({a:'up',ic:ICON.up,lb:t.lvl<3?coin(uc):'Máx.',dis:t.lvl>=3||gold<uc,tt:'Melhorar',cls:'up',
   det:{n:'Melhorar '+T.name,ic:ICON[t.type],lv:t.lvl,max:3,desc:T.desc,st:[['Dano/s',cur.dps,nx&&nx.dps],['Alcance',cur.range,nx&&nx.range],...cur.ex.map((e,k)=>[e[0],e[1],nx&&nx.ex[k][1]])],btn:'Melhorar '+coin(uc),note:t.lvl===2?'No nível 3 a torre pode escolher uma especialização.':''}});
  if(t.type!=='gel'){const ps=['near','strong','air'].filter(p=>!(p==='air'&&(t.type==='can'||t.type==='mor'))),np=ps[(ps.indexOf(t.prio)+1)%ps.length];items.push({a:'prio',d:`data-p="${np}"`,ic:ICON.aim,lb:AIMN[t.prio]||'Ameaça',tt:'Mirar em',cls:'aim',now:1,
   det:{n:'Mirar em: '+(AIMN[t.prio]||'Ameaça'),ic:ICON.aim,desc:AIMD[t.prio]||AIMD.near,st:[],note:'Toque de novo para trocar.'}})}
  items.push({a:'sell',ic:ICON.sell,lb:'+'+Math.round(sellValue(t)),tt:'Vender',cls:'sell',det:{n:'Vender '+T.name,ic:ICON[t.type],desc:'Devolve 60% do que você gastou nesta torre.',st:[],btn:'Vender +'+Math.round(sellValue(t))}});mid=ICON[t.type]}
 return{items,mid,nm}}
function ringRender(){const r=$('ring'),sl=G.slots[ringI];if(G.state!=='station'||(!ringE&&(ringI<0||!sl))){ringClose();return}
 const gold=Math.floor(G.gold),{items,mid,nm}=ringBuild(gold);ringItems=items;if(ringPick>=items.length)ringPick=-1;
 const n=items.length,R=n<=2?70:n<=3?76:n<=5?84:92,a0=n===2?-Math.PI:n===3?-Math.PI/2:-Math.PI/2-Math.PI/n*(n%2?0:1);r._R=R;
 r.innerHTML=`<button class="rc" data-a="close" aria-label="Fechar">${mid}</button><div class="rn" style="top:${n===2?36:R+(n===3?16:42)}px">${nm}</div>`+items.map((it,k)=>{const a=a0+k/n*Math.PI*2;
  return`<button class="ri ${it.cls||''}${k===ringPick?' pk':''}${it.dis?' no':''}" data-k2="${k}" aria-label="${it.tt}" title="${it.tt}" style="left:${(Math.cos(a)*R).toFixed(1)}px;top:${(Math.sin(a)*R).toFixed(1)}px;animation-delay:${k*25}ms">${it.ic}<span>${it.lb}</span></button>`}).join('');
 r.classList.remove('hidden');ringPos();rdetRender()}
function rdetRender(){const d=$('rdet'),it=ringItems[ringPick];
 if(!it){d.innerHTML=`<p class="hint">${ringE==='tool'?'Ferramentas são usadas durante a viagem.':''} Toque numa opção do círculo para ver os detalhes.</p>`;d.classList.remove('hidden');return}
 const D=it.det,up=(a,b)=>`<b>${a}${b!=null&&b!==a?` <em>→ ${b}</em>`:''}</b>`;
 const pips=D.max?`<span class="lv">${'<i class="on"></i>'.repeat(Math.max(0,D.lv))}${'<i></i>'.repeat(Math.max(0,D.max-D.lv))}</span>`:'';
 d.innerHTML=`<div class="eqh">${D.ic||''}<div><b>${D.n}</b>${pips}</div><button class="x" data-a="close" aria-label="Fechar">✕</button></div><p>${D.desc}${LT.isDark&&(ringE==='far'||ringE==='lamp')?' <b class="dk">Está escuro agora!</b>':''}</p>`
  +(D.st&&D.st.length?`<div class="tst">${D.st.map(([l,a,b])=>`<span>${l} ${up(a,b)}</span>`).join('')}</div>`:'')+(D.note?`<p class="nt">${D.note}</p>`:'')
  +(D.btn?`<button class="btn${it.cls==='sell'?' red':''}" data-a="ok" ${it.dis?'disabled':''}>${D.btn}</button>`:'');d.classList.remove('hidden')}
function tokPos(v){if(ringE)return eqPos(ringE,v);const sl=G.slots[ringI];if(!sl)return false;sl.anchor.getWorldPosition(v);v.y+=(sl.tur?1.5:.6)*TS;return true}
function ringPos(){const r=$('ring');if(!tokPos(_v))return;_v.project(camera);
 const R=(r._R||70)+36,W0=innerWidth,H0=innerHeight,x=clamp((_v.x+1)/2*W0,R,W0-R),y=clamp((1-_v.y)/2*H0,R+20,H0-R-14);
 r.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;const f=$('rfoc');f.style.setProperty('--fx',x.toFixed(0)+'px');f.style.setProperty('--fy',y.toFixed(0)+'px');f.style.setProperty('--fr',(R+10).toFixed(0)+'px');f.classList.add('on')}
/* executa a opção escolhida no círculo */
function ringDo(it){if(!it||it.dis)return;const sl=G.slots[ringI],a=it.a;
 if(a==='buy'){if(sl&&!sl.tur&&spend(tCost(it.t))){setTurret(sl,it.t,1,'near');popTurret(sl,'buy');sfx('build');ringClose();tutEv('buy',it.t)}}
 else if(a==='up'){if(sl&&sl.tur&&sl.tur.lvl<3&&spend(upCost(sl.tur.type,sl.tur.lvl))){setTurret(sl,sl.tur.type,sl.tur.lvl+1);popTurret(sl,'up');sfx('upg');tutEv('upg')}}
 else if(a==='spec'){const lv=+it.d.match(/"(\d)"/)[1];if(sl&&sl.tur&&sl.tur.lvl===3&&spend(specCost(sl.tur.type))){const aa=TTYPES[sl.tur.type].lv[lv-1].air;setTurret(sl,sl.tur.type,lv,aa?'air':null);popTurret(sl);specFx(sl);sfx('upg');G.specN=(G.specN||0)+1;if(typeof achGive==='function'&&G.slots.filter(s=>s.tur&&s.tur.lvl>3).length>=3)achGive('spec3');ringPick=-1}}
 else if(a==='sell'){if(sl&&sl.tur){G.gold+=sellValue(sl.tur);setTurret(sl,null);sfx('buy');ringClose()}}
 else if(a==='prio'){if(sl&&sl.tur){sl.tur.prio=it.d.match(/"(\w+)"/)[1];sfx('click')}}
 else if(a==='wagon'){if(G.wagons<3&&spend(WAGON_COST[G.wagons-1])){const ts=G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl,s.tur.prio]:null);G.wagons++;G.hp+=90;rebuildTrain(ts);sfx('build');const c=G.cars[G.cars.length-1];dust(c.cx,c.cy,c.cz,10);fxBuild(c.cx,c.cy+1.5,c.cz);ringClose()}}
 else if(a==='wmod'){const m=it.d.match(/data-m="(\w+)" data-k="(\d)"/);if(m)wmBuy(+m[2],m[1])}
 else if(a==='far'||a==='lamp'){ltBuy(a)}
 else if(a==='rep'){const c=Math.ceil((hpMax()-G.hp)*.6);if(c>0&&spend(c)){G.hp=hpMax();sfx('heal');for(const cc of G.cars){sparks(cc.cx,cc.cy+1,cc.cz,10,'#bff0a8');fxHeal(cc.cx,cc.cy+2,cc.cz)}}}
 else if(a==='armor'){if(G.armor<3&&spend(ARMOR_COST[G.armor])){G.armor++;G.hp+=45;sfx('clank');sfx('build');for(const cc of G.cars)fxBuild(cc.cx,cc.cy+1.5,cc.cz)}}
 else if(a==='tool'){const k=it.d.match(/"(\w+)"/)[1];if(k==='dyn'){if(G.dynLv<2&&spend(TOOLS.dyn.cost[G.dynLv])){G.dynLv++;G.dyn=dynMax();sfx('upg');locoFx()}}else{const lv=G.tl[k];if(lv<2&&spend(TOOLS[k].cost[lv])){G.tl[k]++;buildTools();sfx('upg');locoFx()}}}
 renderShop()}
function ringTap(k){const it=ringItems[k];if(!it)return;auInit();
 if(it.now&&ringPick===k){ringDo(it);return}
 if(ringPick!==k){ringPick=k;sfx('click');ringRender();if(TUT.step>=0)tutMark();return}
 if(it.dis){sfx('deny');return}ringDo(it)}
function toolInfo(k,lv){const T=TOOLS[k],i=Math.max(0,lv-1);
 if(k==='dyn')return`${2+lv} cargas · ${Math.round(80*(1+.3*(lv-1)))} de dano`;
 if(k==='rep')return`Conserta ${Math.round(T.heal[i]*100)}% · recarga ${T.cd[i]}s`;
 if(k==='ovr')return`${T.dur[i]}s de tiro rápido · recarga ${T.cd[i]}s`;
 if(k==='frz')return`Congela ${T.dur[i]}s · recarga ${T.cd[i]}s`;
 if(k==='flr')return`Revela tudo por ${T.dur[i]}s · raio ${T.rad[i]} m · recarga ${T.cd[i]}s`;
 return`${T.n[i]} bombas de ${T.dmg[i]} · recarga ${T.cd[i]}s`}
/* ---------- equipamentos (dados) ---------- */
function eqInfo(k,gold){
 if(k==='far'||k==='lamp'){const T=LTS[k],lv=k==='far'?ltFar():ltLamp(),c=lv<3?T.cost[lv]:0,nx=lv<3?lv+1:null;
  const st=k==='far'?[['Alcance',T.rng[lv]+' m',nx&&T.rng[nx]+' m'],['Abertura',T.ang[lv]+'°',nx&&T.ang[nx]+'°']]:[['Raio de luz',T.rad[lv]+' m',nx&&T.rad[nx]+' m']];
  return{n:T.name,ic:ICON[k],lv,max:3,cost:c,dis:lv>=3||gold<c,btn:lv>=3?'Nível máximo':'Melhorar '+coin(c),desc:T.desc,st,a:k}}
 if(k==='beam'){const lv=ltBeam(),T=LTS.beam;
  return{n:T.name,ic:ICON.beam,lv,max:3,locked:!lv,desc:T.desc,st:lv?[['Alcance',T.rng[lv]+' m'],['Marca por',T.mark[lv]+' s']]:[],dis:true,note:lv?'Melhorias permanentes, compradas com pepitas na Oficina (menu inicial).':'Compre com pepitas na Oficina, no menu inicial. Vale para todas as viagens.'}}
 if(k==='armor'){const lv=G.armor,c=lv<3?ARMOR_COST[lv]:0;return{n:'Blindagem',ic:ICON.armor,lv,max:3,cost:c,dis:lv>=3||gold<c,btn:lv>=3?'Nível máximo':'Reforçar '+coin(c),desc:'Chapas de aço no carrinho: mais vida máxima.',st:[['Vida máx.',hpMax(),lv<3?hpMax()+Math.round(45*(1+.08*PU('hp'))):null]],a:'armor'}}
 if(k==='rep'){const mx=hpMax(),c=Math.ceil((mx-G.hp)*.6);return{n:'Consertar',ic:ICON.wrench,lv:-1,cost:c,dis:c<=0||gold<c,btn:c>0?'Consertar '+coin(c):'Já está inteiro',desc:'O mecânico deixa a vida do carrinho cheia.',st:[['Vida',Math.ceil(G.hp)+' / '+mx,c>0?mx+' / '+mx:null]],a:'rep'}}
 const lv=G.wagons,c=lv<3?WAGON_COST[lv-1]:0;return{n:'Vagão',ic:ICON.wagon,lv:lv-1,max:2,cost:c,dis:lv>=3||gold<c,btn:lv>=3?'Trem completo':'Engatar vagão '+coin(c),desc:'Mais um vagão: 2 lugares para torres e mais vida.',st:[['Lugares',G.slots.length,lv<3?G.slots.length+2:null],['Vida máx.',hpMax(),lv<3?hpMax()+Math.round(90*(1+.08*PU('hp'))):null]],a:'wagon'}}
/* barra da estação: próxima onda + botão de partir (recolhível) */
function staMini(){const u=PROF.ui||{};return u.sta!=null?!!u.sta:innerHeight<520}
function staToggle(){PROF.ui=PROF.ui||{};PROF.ui.sta=staMini()?0:1;profSave();sfx('click');$('staInfo').classList.toggle('mini',staMini())}
function renderShop(){const i=G.ns,gold=Math.floor(G.gold),n=i+1,types=wavePreview(G.wi,n),boss=W.world.boss,dist=Math.round((W.st[n]??W.st[i])-W.st[i]);
 const info=shopInfo.bonus?`<span class="hbon">Onda ${i} vencida · +${shopInfo.bonus} ouro${shopInfo.rep>0?` · +${shopInfo.rep} vida`:''}</span>`:'';
 const tip=TIPS[G.wi][Math.min(i,4)];
 const si=$('staInfo');si.classList.toggle('mini',staMini());si.innerHTML=`<b class="tg" aria-hidden="true"></b>${info}<div class="nx"><small>Próxima: <b>${W.names[n]||''}</b> · ${dist} m${W.det[n]?' · <span class="fk">bifurcação</span>':''}</small><div class="chips">${types.map(t=>`<span class="chip${t===boss?' boss':''}" title="${ETYPES[t].name}" style="--ec:${ECOL[t]||'#fff'}">${porImg(t)||`<i style="background:${ECOL[t]||'#fff'}"></i>`}</span>`).join('')}</div></div><p class="tp"><b>Mecânico:</b> ${tip}</p>`;
 $('bGo').innerHTML=`Partir <span>▶</span>`;
 stagsRender(gold);if(ringI>=0||ringE)ringRender();clistRender(gold);if(TUT.step>=0)tutMark()}
/* cartão da bifurcação durante a viagem */
function forkShow(on){const f=$('fork');if(!f)return;if(!on){f.classList.add('hidden');return}
 f.innerHTML=`<div class="ft">Bifurcação à frente!</div><div class="fb"><button data-r="0"><svg viewBox="0 0 80 30"><path d="M4 22H76" stroke="#c9ced6" stroke-width="5" stroke-linecap="round"/><path d="M4 22H76" stroke="#5a3a26" stroke-width="1.6" stroke-dasharray="2 4"/><path d="M66 14l10 8-10 8" fill="none" stroke="#fff3dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Seguir reto</b><small>Viagem normal</small></button>
  <button data-r="1" class="dg"><svg viewBox="0 0 80 30"><path d="M4 24H76" stroke="#8a8f98" stroke-width="3" stroke-linecap="round" opacity=".5"/><path d="M10 24C22 24 22 6 34 6H46C58 6 58 24 70 24" fill="none" stroke="#ff7a5a" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="6" r="5" fill="#1c0f07" stroke="#fff3dc" stroke-width="1.6"/><path d="M37.6 5.2h1.4M41 5.2h1.4M38.5 8.2h3" stroke="#fff3dc" stroke-width="1.2"/></svg><b>☠ ${G.fork.d.th?G.fork.d.th.n:'Desvio'}</b><small>Bem mais longo · baús</small></button></div><div class="fbar"><i></i></div>`;
 f.classList.remove('hidden');f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop')}
function forkBar(k){const i=document.querySelector('#fork .fbar i');if(i)i.style.width=(k*100).toFixed(1)+'%'}
function sellValue(t){let v=TTYPES[t.type].cost;for(let l=1;l<Math.min(3,t.lvl);l++)v+=upCost(t.type,l);if(t.lvl>3)v+=specCost(t.type);return v*.6}
function spend(c){if(G.gold<c){sfx('deny');return false}G.gold-=c;sfx('buy');return true}
function locoFx(){const c=G.cars[0];if(c)fxUpgrade(c.cx,c.cy+2.5,c.cz)}
function popTurret(sl,k){if(k==='buy'||k==='up')taskEv('build');sl.anchor.getWorldPosition(_v);sparks(_v.x,_v.y+.6,_v.z,12,'#ffe08a');if(k==='up')fxUpgrade(_v.x,_v.y+1.2,_v.z);else if(k==='buy')fxBuild(_v.x,_v.y+.8,_v.z);sl.tur.model.g.scale.setScalar(.2);sl.tur.pop=0}

/* ---------- telas ---------- */
function hideOv(){['pause','over','win','worlds','ofc','day','rank','nick','cmap','ctw','prog','tasks','cfg','col','cred','howOv'].forEach(i=>$(i).classList.add('hidden'))}
function showTitle(){G.state='title';G.paused=false;G.tfreeze=false;if(G.sv&&typeof svQuit==='function')svQuit();hud(false);hideOv();closeShop();$('title').classList.remove('hidden');
 const sv=loadSave();const bc=$('bCont');if(sv&&(sv.ns>0||sv.end&&sv.end.leg>0)){const wd=sv.end?endWorld(sv.end.leg,sv.end.seed):WORLDS[sv.wi];bc.classList.remove('hidden');bc.innerHTML=`Continuar<small>${wd.name} · ${wd.names[sv.ns]}</small>`}else bc.classList.add('hidden');
 setTimeout(rkFlush,1500);setTimeout(rkAsk,900);G.end=null;G.daily=null;G.mods=[];G.wmod=[];dayTitle();setTimeout(achCheck,600);$('titlePep').innerHTML=PROF.pep||PROF.st.pepTot?pep(PROF.pep)+' pepitas':'';const rec2=loadRec();$('bEnd').classList.toggle('locked',!endOpen());$('bEnd').querySelector('small').textContent=endOpen()?(rec2.end?'Recorde: '+rec2.end.dist+' m':'Trilho sem fim, cada vez mais difícil'):'Conclua o Vale Dourado ou chegue ao nível 4';titleProg();titleNext();$('titlePep2').innerHTML=pep(PROF.pep);
 const rec=loadRec(),stars=ctStarsAll(rec);$('titleStars').innerHTML=stars?`<span class="st">★</span> ${stars} / ${WORLDS.length*9} estrelas`:'';
 clearWorld();G.wagons=1;G.ns=0;G.s=W.st[0];rebuildTrain([null,['gat',1],null]);G.focus.copy(trainCenter());musTitle();musMode('calm')}
function showWorlds(){const rec=loadRec(),un=rec.unlocked||1;$('title').classList.add('hidden');
 const tot=ctStarsAll(rec);$('wStars').innerHTML=`<span class="st">★</span> ${tot} / ${WORLDS.length*9}`;
 $('wgrid').innerHTML=WORLDS.map((w,i)=>{const r=rec.w[i]||{},lock=i>=un,stars=ctStarsW(rec,i),cm=ctRec(rec,i);
  const st=`<i class="on">★</i><em>${stars}/9</em>`;
  const foes=[...new Set([1,2,3,4,5].flatMap(n=>wavePreview(i,n)))].filter(t=>t!==w.boss&&!ETYPES[t].boss&&t!=='balloon'&&t!=='rocks').slice(0,6);
  const news=[...w.unlockT.map(t=>[ICON[t],TTYPES[t].name]),...w.unlockK.map(k=>[ICON[k],TOOLS[k].name])];
  return`<button class="wc${lock?' locked':''}${r.done?' done':''}" data-w="${i}" ${lock?'disabled':''} style="--c1:${w.col};--c2:${w.col2};animation-delay:${i*70}ms">
   <div class="wart" style="background-image:url(img/w${i}.webp)"><span class="wtag">Mundo ${i+1}</span>${lock?'':`<span class="wst">${st}</span>`}
    ${r.done?`<span class="wdone">Concluído${r.dif===2?' · Difícil':''}</span>`:''}${lock?`<span class="wlockc">${ICON.lock}</span>`:`<span class="wboss" title="${ETYPES[w.boss].name}">${porImg(w.boss)}<em>Chefe</em></span>`}</div>
   <div class="winfo"><h3>${w.name}</h3><span class="sub">${w.sub}</span>
    ${lock?`<p class="wlk">${ICON.lock} Complete <b>${WORLDS[i-1].name}</b> para liberar</p>`:`
    <div class="wl"><small>Inimigos</small><div class="wfoes">${foes.map(t=>`<span title="${ETYPES[t].name}" style="--ec:${ECOL[t]||'#fff'}">${porImg(t)}</span>`).join('')}</div></div>
    <div class="wl"><small>${i===0?'Para começar':'Libera'}</small><div class="wnewi">${news.map(([ic,n])=>`<span title="${n}">${ic}</span>`).join('')}</div></div>
    <span class="wrec">${r.done?`Recorde <b>${r.score}</b> pts · ${fmtT(r.time)}`:'Ainda não concluído'}</span>`}
    <span class="wct">${lock?'':[0,1,2].map(k=>`<i class="${cm[k]&1?'ok':ctOpen(rec,i,k)?'op':''}"></i>`).join('')}</span><span class="wgo">${lock?'Bloqueado':'Contratos ▶'}</span></div></button>`}).join('');
 $('wdots').innerHTML=WORLDS.map((w,i)=>`<i class="${i<un?'ok':''}"></i>`).join('');
 difRender();$('worlds').classList.remove('hidden');
 /* no celular, abre já no último mundo liberado */
 requestAnimationFrame(()=>{const g=$('wgrid'),c=g.children[Math.min(un,WORLDS.length)-1];if(c&&g.scrollWidth>g.clientWidth+4)g.scrollLeft=c.offsetLeft-(g.clientWidth-c.offsetWidth)/2;wdotSync()})}
function wdotSync(){const g=$('wgrid'),d=$('wdots');if(!g||!d)return;const cx=g.scrollLeft+g.clientWidth/2;let bi=0,bd=1e9;[...g.children].forEach((c,i)=>{const m=Math.abs(c.offsetLeft+c.offsetWidth/2-cx);if(m<bd){bd=m;bi=i}});[...d.children].forEach((e,i)=>e.classList.toggle('on',i===bi))}
async function pickWorld(wi){auInit();sfx('click');$('worlds').classList.add('hidden');if(wi===0)tutStart();await startFrom(null,wi);banner(WORLDS[wi].name,WORLDS[wi].sub)}
function rkOverLine(){const el=$('overTxt');if(!el)return;const sc=G.end?'':` Pontuação: ${(G.overScore||0).toLocaleString('pt-BR')}.`;let st='';
 if(rkOn())st=!rkName()?' Escolha um apelido no Ranking para entrar no placar online.':RKS==='ok'?' Enviada ao ranking online.':RKS?' Ranking: não foi possível enviar ('+RKS+').':' Enviando ao ranking…';el.textContent+=sc+st;
 if(rkOn()&&rkName()&&!RKS&&!G._rkW){G._rkW=1;setTimeout(()=>{G._rkW=0;if(!$('over').classList.contains('hidden')){showOver()}},2500)}}
function showOver(){const cp=G.cp,pr=G.pepRun?` Você ganhou ${G.pepRun} pepitas para a Oficina.`:'';if(G.end){const r=G.endRes||{dist:Math.round(endDist())};$('overTxt').textContent=`A Expedição percorreu ${r.dist} m e chegou ao trecho ${G.end.leg+1}.${r.newRec?' Novo recorde!':r.prev?' Recorde: '+r.prev+' m.':''}${pr}`}else $('overTxt').textContent=`Você chegou a ${Math.round(G.s/TL*100)}% do caminho e derrotou ${G.kills} inimigos.${pr}`;rkOverLine();if(G.keptGold>0)$('overTxt').textContent+=` Você guardou ${G.keptGold} de ouro para a próxima tentativa.`;$('bRetry').textContent='Tentar de novo em '+W.names[cp?cp.ns:0];xpPanel($('overXp'));$('over').classList.remove('hidden')}
function showWin(){const r=G.lastRes||{stars:1,score:0},w=WORLDS[G.wi];hud(false);xpPanel($('winXp'));
 if(r.day){$('winTitle').textContent='Desafio do dia concluído!';$('winTxt').textContent=w.name+' · '+(G.mods||[]).map(k=>MODS[k].n).join(' · ');
  $('winStars').innerHTML=[0,1,2].map(k=>`<i data-k="${k}">★</i>`).join('');
  $('winStats').innerHTML=`<div><b>${r.score}</b><small>pontos</small></div><div><b>${G.kills}</b><small>inimigos</small></div><div><b>${Math.round(r.hpP*100)}%</b><small>vida</small></div><div><b>${fmtT(G.time)}</b><small>tempo</small></div>`;
  const bd=[];if(r.first)bd.push('Desafio de hoje concluído!');else if(r.newScore)bd.push('Novo recorde do dia!');if(r.streak>1)bd.push('Sequência de '+r.streak+' dias');if(G.pepRun)bd.push('+'+G.pepRun+' pepitas para a Oficina');
  $('recBadge').innerHTML=bd.map(b=>`<span>${b}</span>`).join('');$('bNext').classList.add('hidden');$('win').classList.remove('hidden');
  [...$('winStars').children].forEach((s,k)=>{if(k<r.stars)setTimeout(()=>{s.classList.add('on');sfx('star')},500+k*380)});return}
 $('winTitle').textContent=G.wi===WORLDS.length-1?'Fim da linha!':w.name+' concluído!';
 $('winTxt').textContent=G.wi===WORLDS.length-1?'O ouro chegou à Forja Antiga. Você venceu todos os mundos!':`O ouro chegou a ${w.names[5]}.`;
 $('winStars').innerHTML=[0,1,2].map(k=>`<i data-k="${k}">★</i>`).join('');
 $('winStats').innerHTML=`<div><b>${r.score}</b><small>pontos</small></div><div><b>${G.kills}</b><small>inimigos</small></div><div><b>${Math.round(r.hpP*100)}%</b><small>vida</small></div><div><b>${fmtT(G.time)}</b><small>tempo</small></div>`;
 const badges=[];if(!r.first&&r.newScore)badges.push('Nova pontuação recorde!');if(!r.first&&r.newTime)badges.push('Viagem mais rápida!');if(r.first)badges.push('Primeira vitória neste mundo!');
 if(G.wi<WORLDS.length-1&&r.first)badges.push('Mundo '+(G.wi+2)+' liberado: '+WORLDS[G.wi+1].name);
 if(G.pepRun)badges.push('+'+G.pepRun+' pepitas para a Oficina');
 $('recBadge').innerHTML=badges.map(b=>`<span>${b}</span>`).join('');
 $('bNext').classList.toggle('hidden',G.wi>=WORLDS.length-1);$('win').classList.remove('hidden');
 [...$('winStars').children].forEach((s,k)=>{if(k<r.stars)setTimeout(()=>{s.classList.add('on');sfx('star')},500+k*380)});if(r.newScore&&!r.first)setTimeout(()=>sfx('record'),1800)}
function togglePause(){if(G.state!=='play'&&G.state!=='station')return;G.paused=!G.paused;$('pause').classList.toggle('hidden',!G.paused)}

/* ---------- entrada ---------- */
const ray=new THREE.Raycaster(),_ndc=new THREE.Vector2();
function groundPick(cx,cy){_ndc.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(_ndc,camera);const o=ray.ray.origin,d=ray.ray.direction;
 let h=G.cars[0]?G.cars[0].cy:0,x=0,z=0;for(let k=0;k<5;k++){const t=(h-o.y)/d.y;x=o.x+d.x*t;z=o.z+d.z*t;h=heightAt(x,z)}return{x,y:h,z}}
function dynAtCursor(){if(G.mouse.in){const p=groundPick(G.mouse.x,G.mouse.y);throwDyn(p.x,p.z)}else autoDyn()}
function bindInput(){
 const cv=renderer.domElement;
 cv.addEventListener('pointerdown',e=>{auInit();if(G.paused)return;if(ringI>=0||ringE){ringClose();sfx('close')}if(G.state==='play'){const p=groundPick(e.clientX,e.clientY);throwDyn(p.x,p.z)}});
 cv.addEventListener('pointermove',e=>{G.mouse.x=e.clientX;G.mouse.y=e.clientY;G.mouse.in=e.pointerType==='mouse'});
 cv.addEventListener('pointerleave',()=>G.mouse.in=false);
 cv.addEventListener('wheel',e=>{e.preventDefault();G.userZoom=clamp(G.userZoom*(e.deltaY>0?.92:1.08),.72,1.45)},{passive:false});
 addEventListener('keydown',e=>{auInit();const k=e.key.toLowerCase();if(e.target.tagName==='INPUT'&&k!=='escape')return;
  if(k===' '){e.preventDefault();if(G.state==='play'&&!G.paused)dynAtCursor()}
  if(k>='1'&&k<='6'&&G.state==='play'&&!G.paused){const t=TOOLK[+k-1];if(t==='dyn')dynAtCursor();else useTool(t)}
  if(k==='escape'&&(ringI>=0||ringE)){ringClose();return}if(k==='escape'||k==='p'){if(!$('worlds').classList.contains('hidden')&&k==='escape'){$('worlds').classList.add('hidden');$('title').classList.remove('hidden')}else if(!$('ofc').classList.contains('hidden')&&k==='escape')$('bOBack').click();else togglePause()}
  if(k==='m')setMute(!AU.on);
  if(k==='enter'&&G.state==='station'&&!G.paused)depart();if(k==='enter'&&G.state==='title'&&!$('title').classList.contains('hidden'))$('bStart').click()});
 $('bDyn').addEventListener('click',()=>{auInit();autoDyn()});
 $('clist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||G.state!=='station')return;auInit();const a=b.dataset.cl;
  if(a==='prev')return carSel(selCar-1);if(a==='next')return carSel(selCar+1);if(a==='close')return carSel(-1);
  const o=clRows[+b.dataset.j];if(!o)return;ringPick=-1;ringClose();if(o.e)ringE=o.e;else{G.sel=o.i;ringI=o.i}sfx('open');renderShop()});
 addEventListener('keydown',e=>{if(G.state!=='station'||G.paused||e.target.tagName==='INPUT')return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){if(ringI>=0||ringE)return;e.preventDefault();carSel(selCar<0?0:selCar+(e.key==='ArrowRight'?1:-1))}
  else if(e.key==='Escape'&&selCar>=0&&ringI<0&&!ringE)carSel(-1)});
 $('stags').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||G.state!=='station')return;auInit();ringPick=-1;
  if(b.dataset.car!=null)return carSel(+b.dataset.car);
  if(b.dataset.e){const k=b.dataset.e;if(ringE===k){ringClose();sfx('close');renderShop();return}ringClose();ringE=k;sfx('open');renderShop();return}
  const i=+b.dataset.i;if(ringI===i){ringClose();sfx('close');renderShop();return}ringClose();G.sel=i;ringI=i;sfx('open');renderShop()});
 $('ring').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||(ringI<0&&!ringE))return;if(b.dataset.a==='close'){ringClose();sfx('close');renderShop();return}if(b.dataset.k2!=null)ringTap(+b.dataset.k2)});
 $('rdet').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.dataset.a==='close'){ringClose();sfx('close');renderShop();return}if(b.dataset.a==='ok'){auInit();ringDo(ringItems[ringPick])}});
 $('fork').addEventListener('click',e=>{const b=e.target.closest('button[data-r]');if(!b||G.state!=='play'||G.paused)return;auInit();forkPick(b.dataset.r==='1')});
 $('bGo').addEventListener('click',()=>{auInit();if(G.state==='station')depart()});
 $('tools').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){auInit();useTool(b.dataset.k)}});
 $('wgrid').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b&&!b.disabled){auInit();sfx('click');showRoute(+b.dataset.w)}});
 $('wgrid').addEventListener('scroll',wdotSync,{passive:true});
 $('bWBack').onclick=()=>{$('worlds').classList.add('hidden');$('title').classList.remove('hidden')};
 $('bPause').onclick=togglePause;$('bResume').onclick=togglePause;
 const quit=()=>{G.paused=false;tutStop();showTitle()};$('bQuit').onclick=quit;$('bQuit2').onclick=quit;
 $('bStart').onclick=()=>{auInit();sfx('click');showWorlds()};
 $('bHow').onclick=()=>{auInit();sfx('click');const t=$('title');t.classList.toggle('howOn');$('bHow').textContent=t.classList.contains('howOn')?'Fechar':'Como jogar'};
 $('bCont').onclick=async()=>{auInit();const sv=loadSave();$('title').classList.add('hidden');await startFrom(sv);banner(W.world.name,'De volta a '+W.names[sv.ns])};
 $('bEnd').onclick=()=>{if($('bEnd').classList.contains('locked')){sfx('deny');return}startEndless()};$('bOfc').onclick=()=>{auInit();sfx('click');showOfc()};
 $('ofc').addEventListener('click',ofcClick);$('bOBack').onclick=()=>{$('ofc').classList.add('hidden');showTitle()};
 $('bRetry').onclick=()=>{$('over').classList.add('hidden');startFrom(G.cp)};
 $('bAgain').onclick=()=>{$('win').classList.add('hidden');showTitle();showWorlds()};
 $('bNext').onclick=()=>{$('win').classList.add('hidden');pickWorld(G.wi+1)};
 fsInit();$('bGfx').onclick=gfxCycle;if($('bGfx2'))$('bGfx2').onclick=()=>{auInit();gfxCycle()};$('bMute').onclick=()=>setMute(!AU.on);$('staInfo').addEventListener('click',staToggle);$('bSkip').onclick=()=>{sfx('click');tutEnd()};$('bTutNext').onclick=()=>{sfx('click');const S=TUT.q&&TUT.q[TUT.step];if(!S)return;if(S._alt)tutFinish();else if(S.info)tutNext()};
 const vol=()=>{const m=$('vMus').value/100,s=$('vSfx').value/100;auVol(m,s);try{localStorage.setItem('fimdalinha.vol',JSON.stringify({m,s}))}catch(e){}};
 $('vMus').oninput=vol;$('vSfx').oninput=()=>{vol();sfx('coin',.08)};
 addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.state==='play'&&!G.paused)togglePause()})}
function setMute(on){auMute(on);$('bMute').innerHTML=on?SND_ON:SND_OFF;try{localStorage.setItem('fimdalinha.mute',on?'0':'1')}catch(e){}}
function resize(){const w=innerWidth,h=innerHeight;{const mob=Math.min(w,h)<600,q=POST.q,r=pxLim(Math.min(devicePixelRatio||1,q===0?1:q===1?1.5:2));if(Math.abs(r-renderer.getPixelRatio())>.01)renderer.setPixelRatio(r)}renderer.setSize(w,h,false);const a=w/h,base=21;let vw,vh;if(a>=1){vh=base;vw=base*a}else{vw=base*1.08;vh=vw/a}
 camera.left=-vw/2;camera.right=vw/2;camera.top=vh/2;camera.bottom=-vh/2;camera.updateProjectionMatrix();if(typeof postSize==='function')postSize()}

/* ---------- laço ---------- */
let last=0,selRing,rangeRing,reticle;
function ambient(dt){if(!G.bio)return;const b=bioAt(G.focusS||0),f=G.focus;const rx=()=>f.x+R(-28,28),rz=()=>f.z+R(-28,28);
 let n=dt*16*b.lava;while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+.2,z,R(-.3,.3),R(1.5,3),R(-.3,.3),R(1.8,3),R(.08,.14),0,pick(['#ff8a3a','#ffb84a','#ff5a2a']),{drag:.4})}
 n=dt*9*b.mine;while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+R(1,4),z,R(-.3,.3),R(.1,.5),R(-.3,.3),R(2.5,4),R(.06,.1),0,pick(['#7ff0ff','#b38cff']),{drag:.2})}
 n=dt*6*b.canyon*(.5+ENV.cur.dust*1.5);while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+R(.5,3),z,R(1,2.5),R(-.1,.3),R(-.5,.5),R(2,3.5),R(.06,.1),0,'#f3d6a8',{drag:.1})}
 dayAmbient(dt,b,rx,rz)}
function update(dt){G.clock+=dt;if(G.state==='play'){G.time+=dt;wagonTick(dt)}
 updTrain(dt);tunUpd(dt);if(G.state==='play'){updWaves(dt);updEvents(dt);updFeat(dt)}else if(G.events.length)updEvents(dt);
 for(const e of G.enemies)updEnemy(e,dt);
 for(let i=G.enemies.length-1;i>=0;i--){const e=G.enemies[i];if(e.remove){scene.remove(e.m.root);foeFree(e.m.root);if(e.hpb)scene.remove(e.hpb);if(G.boss===e){G.boss=null;showBoss(false)}if(G.sub===e){G.sub=null;if(!G.boss)showBoss(false)}if(e.sl){e.sl.jam=null;e.sl=null}if(G.block===e)G.block=null;G.enemies.splice(i,1)}
  else if(e.hpb){const hb=e.type==='brute'||e.d.stat;e.hpb.position.set(e.x,e.y+(e.type==='balloon'?2.2:e.d.fly?.8:e.d.stat?3.2:2.1*e.d.sc*(e.type==='brute'?1.25:1)),e.z);e.hpb.quaternion.copy(camera.quaternion);e.hpb.scale.setScalar(hb?1.5:.9)}}
 updTurrets(dt);updProj(dt);updMarks(dt);ambient(dt);PF.update(dt);PL.update(dt);PC.update(dt);BM.update(dt);BMG.update(dt);tracerUpd(dt);fx2Update(dt);fxUpdate(dt);softUpdate(dt);tutTick(dt);updCamera(dt);envUpdate(dt);ltUpdate(dt);stagsUpdate();
 for(const sl of G.slots)if(sl.tur&&sl.tur.pop!==undefined){sl.tur.pop+=dt*4;const k=Math.min(1,sl.tur.pop);sl.tur.model.g.scale.setScalar(k<1?.2+.8*k+Math.sin(k*Math.PI)*.3:1);if(k>=1)delete sl.tur.pop}
 for(const n of G.npcs){const near=Math.abs(n.s-G.focusS)<60;n.r.root.visible=near;if(!near)continue;const wave=(G.state==='station'&&G.ns===n.i)||(G.state==='title'&&n.i===0);
  n.r.armR.rotation.x=wave?-2.6+Math.sin(G.clock*8)*.35:Math.sin(G.clock*1.5+n.i)*.08;n.r.armR.rotation.z=wave?.3:0;n.r.body.position.y=n.r.d.hip+Math.sin(G.clock*2+n.i)*.02}
 const sl=G.state==='station'&&ringI>=0?G.slots[ringI]:null;selRing.visible=rangeRing.visible=!!sl;
 if(sl){sl.anchor.getWorldPosition(_v);selRing.position.set(_v.x,_v.y+.06,_v.z);selRing.scale.setScalar(1+Math.sin(G.clock*6)*.08);
  const pk=ringItems[ringPick],pt=sl.tur?sl.tur.type:pk&&pk.t;if(pt){const r=TTYPES[pt].lv[sl.tur?(pk&&pk.a==='spec'?+pk.d.match(/\d/)[0]:Math.min(Math.max(3,sl.tur.lvl),sl.tur.lvl+(pk&&pk.a==='up'?1:0)))-1:0].range;rangeRing.scale.setScalar(r);rangeRing.position.set(_v.x,G.cars[0].cy-RAILY+.25,_v.z)}else rangeRing.visible=false}
 reticle.visible=G.state==='play'&&G.mouse.in&&!G.paused;
 if(reticle.visible){const p=groundPick(G.mouse.x,G.mouse.y),L=locoTop();reticle.position.set(p.x,p.y+.2,p.z);const ok=G.dyn>=1&&Math.hypot(p.x-L.x,p.z-L.z)<=DYN_RANGE;reticle.material.color.set(ok?'#fff3dc':'#ff5a4a');reticle.material.opacity=ok?.6:.4;reticle.rotation.y+=dt}
 if(spot&&G.cars[0]){const c=G.cars[0];c.lamp.getWorldPosition(_v);spot.position.copy(_v);spot.target.position.set(_v.x+c.fx*14,_v.y-2,_v.z+c.fz*14);spot.target.updateMatrixWorld()}
 if(W.water&&W.world.liquid==='lava')W.water.material.color.setRGB(1,.38+Math.sin(G.clock*1.3)*.05,.1);
 if(G.state==='win'){G.fwT-=dt;if(G.fwT<=0){G.fwT=R(.25,.5);const p=tpos(W.st[W.st.length-1]-6+R(-8,8),{});const x=p.x+R(-6,6),z=p.z+R(-6,6),y=p.y+R(8,13),col=pick(['#ff5a4a','#ffd23f','#4fb6e0','#7cd05a','#ff8fd0','#ffffff']);
  for(let k=0;k<26;k++){const a=R(0,TAU),b=R(-1,1),sp=R(4,7);PF.emit(x,y,z,Math.cos(a)*Math.sqrt(1-b*b)*sp,b*sp,Math.sin(a)*Math.sqrt(1-b*b)*sp,R(.8,1.3),R(.16,.24),0,col,{grav:5,drag:1.6})}sfx('pop',0,x,z)}}
 if(G.state==='play'||G.state==='station')hudUpdate()}
var FR=null;
/* a placa de vídeo parou: não insiste, avisa e oferece reabrir */
function gpuParou(){try{AU.ctx&&AU.ctx.suspend()}catch(e){}const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:999;display:grid;place-items:center;background:#1a120c;color:#fff3dc;text-align:center;padding:20px;font-family:Nunito,sans-serif';d.innerHTML='<div style="max-width:420px"><h2 style="margin:0 0 10px">A placa de vídeo parou</h2><p>Parei o jogo para não travar o seu computador.</p><button class="btn" style="font-size:18px;padding:10px 22px;margin-top:12px">Reabrir no modo leve</button></div>';d.querySelector('button').onclick=()=>location.reload();document.body.append(d)}
/* resolução: nunca mais pontos do que o PC aguenta com folga */
function pxLim(r){const n=innerWidth*innerHeight,max=(FR&&FR.soft?.5:POST.q===0?1.3:POST.q===1?2.1:2.8)*1e6;return Math.min(r,Math.sqrt(max/Math.max(1,n)))}
function loop(now){requestAnimationFrame(loop);if(FR&&!FR.pode(now,G.paused))return;const dt=Math.min(.05,Math.max(.001,(now-last)/1000));last=now;
 if(G.state!=='loading'&&!G.paused){if(G.tfreeze||G.lvlUp){tutTick(dt);updCamera(dt);hudUpdate()}else update(dt)}
 postRender(dt);if(G.state==='play'&&!G.paused)postAuto(dt);numsUpdate(G.paused?0:dt,camera,innerWidth,innerHeight);if(FR)FR.depois(now)}

/* ---------- início ---------- */
const tick=()=>new Promise(r=>setTimeout(r,16));
async function loadWorld(wi,wd){const L=$('loading'),lf=$('loadFill');$('loadTxt').textContent=(wd||WORLDS[wi]).name;L.classList.remove('hidden');lf.style.width='0%';const prev=G.state;G.state='loading';
 const prog=async p=>{lf.style.width=p+'%';await tick()};clearWorld();G.npcs=[];G._fi=undefined;
 envClear();await buildWorld(wi,prog,wd);envPick(0,true);DAY.tod=.3;
 
 G.wi=wi;await prog(100);L.classList.add('hidden');G.state=prev==='loading'?'title':prev}
async function init(){
 renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'default'});renderer.debug.checkShaderErrors=false;
 const mobile=Math.min(innerWidth,innerHeight)<600;renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.75:2));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color('#a6dcf3');scene.fog=new THREE.Fog('#a6dcf3',128,215);
 camera=new THREE.OrthographicCamera(-1,1,1,-1,1,420);postInit();gfxLoad();resize();
 hemi=new THREE.HemisphereLight(0xd8f1ff,0x6a8a4a,.78);scene.add(hemi);
 sun=new THREE.DirectionalLight(0xfff3dc,.92);sun.castShadow=true;const S=sun.shadow;S.mapSize.set(mobile?1024:2048,mobile?1024:2048);
 Object.assign(S.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:130});S.bias=-.0006;S.normalBias=.04;scene.add(sun,sun.target);
 spot=new THREE.SpotLight(0xfff0c0,0,34,.62,.55,1.2);scene.add(spot,spot.target);dayInit();ltInit();{const qs=new URLSearchParams(location.search).get('peso');if(qs===null){FR=new Freio(renderer,{chave:'fimdalinha',parou:gpuParou,muda:null});if(FR.soft||FR.caiu){POST.q=0;gfxBtn()}FR.muda=n=>{const q=n>1?0:n?Math.min(POST.q,1):POST.q;if(q!==POST.q){POST.q=q;gfxApply();gfxBtn()}};document.addEventListener('pointerdown',()=>FR.joga(),{once:true});document.addEventListener('keydown',()=>FR.joga(),{once:true})}}gfxApply();
 try{await Promise.race([document.fonts.load('40px "Lilita One"'),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 $('loadTxt').textContent='Carregando modelos';await loadAssets(p=>{$('loadFill').style.width=Math.round(p*100)+'%'});
 enemyGeos();for(const t in ETYPES)enemyPortrait(t);
 fxInit(scene);
 PF=new Parts(scene,1600,BOX(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff}));
 PL=new Parts(scene,900,ICO(.5,0),new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true}));
 PC=new Parts(scene,160,CYL(.5,.5,.18,10).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0xffc531,emissive:0x5a3a00}));
 BM=new Beams(scene,420);BMG=new Beams(scene,420,true);numsInit();envInit(scene);softInit(scene);fx2Init(scene);
 const rg=new THREE.RingGeometry(.62,.8,32);rg.rotateX(-Math.PI/2);selRing=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0xffd04a,transparent:true,opacity:.95,depthTest:false}));selRing.renderOrder=5;scene.add(selRing);
 const rr=new THREE.RingGeometry(.97,1,64);rr.rotateX(-Math.PI/2);rangeRing=new THREE.Mesh(rr,new THREE.MeshBasicMaterial({color:0xfff3dc,transparent:true,opacity:.3,depthTest:false}));rangeRing.renderOrder=4;scene.add(rangeRing);
 const ret=new THREE.RingGeometry(4.45,4.75,48);ret.rotateX(-Math.PI/2);reticle=new THREE.Mesh(ret,new THREE.MeshBasicMaterial({color:0xfff3dc,transparent:true,opacity:.8,depthTest:false}));reticle.renderOrder=6;scene.add(reticle);
 let muted=false;try{muted=localStorage.getItem('fimdalinha.mute')==='1';const v=JSON.parse(localStorage.getItem('fimdalinha.vol'));if(v){AU.vol.m=v.m;AU.vol.s=v.s}}catch(e){}
 AU.on=!muted;$('bMute').innerHTML=AU.on?SND_ON:SND_OFF;$('bPause').innerHTML=PAUSEI;$('bDyn').querySelector('.in').innerHTML=ICON.dyn;$('vMus').value=Math.round(AU.vol.m*100);$('vSfx').value=Math.round(AU.vol.s*100);
 bindInput();ctBind();progBind();menuBind();xpMigrate();tkSync();tutMigrate();
 const sv=loadSave(),rec=loadRec();const wi0=sv?sv.wi:Math.min(WORLDS.length-1,Math.max(0,(rec.unlocked||1)-1));
 await loadWorld(wi0);
 showTitle();G.focus.copy(trainCenter());
 if(location.hash==='#dev')window.__g={G,W,spawnEnemy,startFrom,depart,TTYPES,setTurret,throwDyn,heightAt,tpos,useTool,loadWorld,WORLDS};
 requestAnimationFrame(loop)}
init().catch(e=>{$('loading').innerHTML='<div style="max-width:420px;font-size:18px">Não foi possível iniciar o jogo neste navegador.<br><small style="font-family:Nunito">'+String(e&&e.message||e)+'</small></div>';console.error(e)});

/* ---------- tela cheia ---------- */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement,
 fsCan=()=>{const e=document.documentElement;return!!(e.requestFullscreen||e.webkitRequestFullscreen)},
 fsApp=()=>matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||navigator.standalone===true,
 fsTouch=()=>matchMedia('(pointer: coarse)').matches;
let fsUserOff=false;try{fsUserOff=localStorage.getItem('fimdalinha.fs')==='0'}catch(e){}
function fsEnter(){const e=document.documentElement;try{const r=e.requestFullscreen?e.requestFullscreen({navigationUI:'hide'}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen();if(r&&r.then)r.then(rotLock,()=>{});else rotLock()}catch(err){}}
/* celular: travar deitado (Android em tela cheia) e pedir para girar quando estiver em pé */
function rotLock(){try{if(fsTouch()&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}
let rotSkip=false;try{rotSkip=sessionStorage.getItem('fimdalinha.rot')==='1'}catch(e){}
function rotCheck(){const el=$('rotate');if(!el)return;const show=fsTouch()&&innerHeight>innerWidth*1.1&&!rotSkip;el.classList.toggle('hidden',!show)}
function rotInit(){const el=$('rotate');if(!el)return;const canLock=fsCan()&&!fsApp()&&!!(screen.orientation&&screen.orientation.lock);
 $('bRotGo').classList.toggle('hidden',!canLock);$('rotIos').classList.toggle('hidden',canLock);
 $('bRotGo').onclick=()=>{auInit();sfx('click');fsUserOff=false;fsEnter()};
 $('bRotSkip').onclick=()=>{auInit();sfx('click');rotSkip=true;try{sessionStorage.setItem('fimdalinha.rot','1')}catch(e){}rotCheck()};
 addEventListener('resize',rotCheck);addEventListener('orientationchange',()=>setTimeout(rotCheck,200));rotCheck()}
function fsExit(){try{const r=document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(err){}}
function fsToggle(){auInit();sfx('click');if(fsEl()){fsExit();fsUserOff=true}else{fsEnter();fsUserOff=false}try{localStorage.setItem('fimdalinha.fs',fsUserOff?'0':'1')}catch(e){}}
/* no celular, entra em tela cheia no primeiro toque em Jogar/Continuar/Expedição */
function fsAuto(){if(fsTouch()&&fsCan()&&!fsApp()&&!fsEl()&&!fsUserOff)fsEnter()}
function fsSync(){const b=$('bFs');if(b){b.innerHTML=fsEl()?FS_OFF:FS_ON;b.setAttribute('aria-label',fsEl()?'Sair da tela cheia':'Tela cheia')}setTimeout(resize,60);setTimeout(resize,400)}
function fsInit(){rotInit();const b=$('bFs');if(!fsCan()||fsApp())b.classList.add('hidden');b.onclick=fsToggle;fsSync();
 document.addEventListener('fullscreenchange',fsSync);document.addEventListener('webkitfullscreenchange',fsSync);
 for(const id of['bStart','bCont','bEnd'])$(id).addEventListener('click',fsAuto,true);
 const ios=/iPhone|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1&&!fsCan());
 if(ios&&!fsApp())$('fsTip').classList.remove('hidden');
 addEventListener('keydown',e=>{if((e.key==='f'||e.key==='F')&&!e.ctrlKey&&!e.metaKey&&e.target.tagName!=='INPUT')fsToggle()})}

/* ---------- qualidade gráfica (pausa) ---------- */
var GFXN=['Leve','Médio','Alto'];
/* qualidade: Leve (sem pós-processamento, sombras simples só do trem e inimigos), Médio, Alto (sombras nítidas de tudo, efeitos completos) */
function gfxLoad(){let v=2;try{const s=localStorage.getItem('fimdalinha.gfx');if(s!==null){v=+s;POST.auto=false}}catch(e){}POST.q=clamp(v|0,0,2);gfxBtn()}
function gfxBtn(){for(const id of['bGfx','bGfx2']){const b=$(id);if(b)b.textContent='Gráficos: '+['Leve','Médio','Alto'][POST.q]}}
function gfxApply(){if(!renderer||!sun)return;const q=POST.q,mob=Math.min(innerWidth,innerHeight)<600,dpr=devicePixelRatio||1;
 renderer.setPixelRatio(pxLim(Math.min(dpr,q===0?1:q===1?1.5:2)));
 const ms=q===0?1024:q===1?2048:(mob?2048:4096);const S=sun.shadow;if(S.mapSize.x!==ms){S.mapSize.set(ms,ms);if(S.map){S.map.dispose();S.map=null}}
 const st=q===0?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;if(renderer.shadowMap.type!==st){renderer.shadowMap.type=st;renderer.shadowMap.needsUpdate=true;scene&&scene.traverse(o=>{if(o.material&&o.material.needsUpdate!==undefined)o.material.needsUpdate=true})}
 gfxDecorShadows();resize()}
function gfxDecorShadows(){const on=POST.q>0;for(const c of W.cells||[])for(const im of c.g.children)if(im.userData.cast)im.castShadow=on}
function gfxCycle(){if(FR){try{localStorage.removeItem('fimdalinha_caiu')}catch(e){}FR.nv=0;FR.ruim=0}POST.q=(POST.q+2)%3;POST.auto=false;try{localStorage.setItem('fimdalinha.gfx',POST.q)}catch(e){}gfxBtn();gfxApply();sfx('click');toast('Gráficos: '+['Leve','Médio','Alto'][POST.q],['Mais leve: sem efeitos e menos sombras','Equilíbrio entre beleza e desempenho','Máximo: sombras nítidas e todos os efeitos'][POST.q])}
/* ================= modo de fases: sobrevivência sobre trilhos ================= */
/* o trem não para: bichos deixam cristais, cristais dão nível, cada nível é uma carta */
const SVB={dm:2.2,ed:.6,h0:.55,h1:.11,h2:.011,r0:.45,r1:.17,c0:10,c1:4};
const SV_DUR=870,SV_BOSS=840,SV_WAVE=60,SV_NW=15;
const SVW=['gat','can','fla','tes','bal','gel','mor'];
const SVWU={gat:0,can:0,fla:0,tes:0,bal:1,gel:2,mor:3};
const SVP={pow:{n:'Pólvora fina',max:5,d:'+10% de dano em todas as armas.'},
 gear:{n:'Engrenagens',max:5,d:'+8% de cadência em todas as armas.'},
 lens:{n:'Luneta',max:5,d:'+8% de alcance em todas as armas.'},
 boil:{n:'Caldeira reforçada',max:5,d:'+20% de vida máxima. Também conserta o trem.'},
 arm:{n:'Blindagem',max:5,d:'O trem leva 7% menos dano.'},
 mag:{n:'Ímã',max:5,d:'Puxa os cristais de mais longe (+30%).'},
 rep:{n:'Remendos',max:5,d:'O trem se conserta sozinho, aos pouquinhos.'},
 map:{n:'Mapa do tesouro',max:5,d:'+12% de experiência por cristal.'}};
const SVPI={
 pow:'<svg viewBox="0 0 40 40"><path d="M12 12h16l3 6v14a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V18z" fill="#6a4426" stroke="#2a1608" stroke-width="2.5"/><path d="M9 19h22M9 27h22" stroke="#c99a5a" stroke-width="2.5"/><path d="M20 4c2 3-1 4 1 7" stroke="#ffb44a" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
 gear:'<svg viewBox="0 0 40 40"><path d="M20 4l3.2 4.4 5.3-1 1 5.3 4.4 3.2-2.4 4.1 2.4 4.1-4.4 3.2-1 5.3-5.3-1L20 36l-3.2-4.4-5.3 1-1-5.3-4.4-3.2 2.4-4.1-2.4-4.1 4.4-3.2 1-5.3 5.3 1z" fill="#d8a64a" stroke="#4a2e10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="20" cy="20" r="5.5" fill="#4a2e10"/></svg>',
 lens:'<svg viewBox="0 0 40 40"><path d="M7 31L27 11" stroke="#5a3414" stroke-width="9" stroke-linecap="round"/><path d="M7 31L27 11" stroke="#d8a64a" stroke-width="4" stroke-linecap="round"/><circle cx="29.5" cy="9.5" r="5.5" fill="#9fe6ff" stroke="#2a1608" stroke-width="2.4"/></svg>',
 boil:'<svg viewBox="0 0 40 40"><path d="M20 35C8 27 4 20 4 13.5a8 8 0 0 1 16-2.5 8 8 0 0 1 16 2.5C36 20 32 27 20 35z" fill="#e0483a" stroke="#4a1010" stroke-width="2.4"/><path d="M11 13a4 4 0 0 1 5-3" stroke="#ffb0a0" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',
 mag:'<svg viewBox="0 0 40 40"><path d="M8 7v13a12 12 0 0 0 24 0V7h-8.5v13a3.5 3.5 0 0 1-7 0V7z" fill="#d8402a" stroke="#3a0c08" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 7h8.5v5.5H8zM23.5 7H32v5.5h-8.5z" fill="#e8e8f0" stroke="#3a0c08" stroke-width="2.4" stroke-linejoin="round"/></svg>',
 map:'<svg viewBox="0 0 40 40"><path d="M5 9l10-3 10 3 10-3v25l-10 3-10-3-10 3z" fill="#f0d8a0" stroke="#5a3a1a" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 6v25M25 9v25" stroke="#c9a86a" stroke-width="2"/><path d="M9 23l5-5 5 4 6-7" stroke="#c0392b" stroke-width="2.2" fill="none" stroke-dasharray="2 2.5"/><path d="M27 11l4 4m0-4l-4 4" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round"/></svg>'};
const svPI=k=>SVPI[k]||(k==='arm'?ICON.armor:ICON.wrench);
const SV6={gat:'+25% de cadência.',can:'Explosão 35% maior.',fla:'Chamas 25% mais longas.',tes:'O raio salta em mais 2 bichos.',bal:'O virote atravessa mais 2 bichos.',gel:'Deixa os bichos ainda mais lentos.',mor:'Explosão 30% maior.'};
const SV8={gat:'balas especiais contra voadores.',can:'tiro que empurra os bichos.',fla:'deixa poças de fogo no chão.',tes:'mais 3 saltos e atordoa.',bal:'dispara 3 virotes de uma vez.',gel:'congela tudo em volta de tempos em tempos.',mor:'salva de 3 granadas.'};
function svLvTxt(t,l){return l===1?TTYPES[t].desc:l===2?'+20% de dano.':l===3?'Arma reforçada: mais dano e cadência.':l===4?'+15% de alcance.':l===5?'Modelo máximo: bem mais forte.':l===6?SV6[t]:l===7?'+20% de cadência.':'Nível final: +30% de dano e '+SV8[t]}
/* estatísticas de uma arma num nível de 1 a 8 (usa os 3 modelos da torre) */
function svL(t,l){const p=G.sv.p,B=TTYPES[t].lv[l>=5?2:l>=3?1:0],L=Object.assign({},B);let dm=l>=2?1.2:1,rm=1,gm=l>=4?1.15:1;
 if(l>=6){if(t==='gat')rm*=1.25;else if(t==='can')L.splash=(B.splash||3)*1.35;else if(t==='mor')L.splash=(B.splash||3)*1.3;else if(t==='fla')gm*=1.25;else if(t==='tes')L.chain=(B.chain||3)+2;else if(t==='bal')L.pierce=(B.pierce||1)+2;else if(t==='gel')L.slow=Math.min(.85,(B.slow||.4)+.15)}
 if(l>=7)rm*=1.2;
 if(l>=8){dm*=1.3;if(t==='gat')L.air=1.6;else if(t==='can')L.knock=1;else if(t==='fla')L.pool=1;else if(t==='tes'){L.chain=(L.chain||3)+3;L.stun=L.stun||.5}else if(t==='bal')L.multi=3;else if(t==='gel'){L.pulse=3;L.frz=1.2}else if(t==='mor')L.salvo=3}
 dm*=SVB.dm*(1+.1*(p.pow||0));rm*=1+.08*(p.gear||0);gm*=1+.08*(p.lens||0);
 L.dmg=(B.dmg||0)*dm;if(B.rate)L.rate=B.rate*rm;L.range=B.range*gm;if(L.shard)L.shard*=dm;if(L.fdmg)L.fdmg*=dm;return L}
function svApply(){for(const sl of G.slots){if(!sl.tur)continue;const l=G.sv.w[sl.tur.type]||1,vis=l>=5?3:l>=3?2:1;if(sl.tur.lvl!==vis)setTurret(sl,sl.tur.type,vis,sl.tur.prio);sl.tur.L=svL(sl.tur.type,l)}G.sv.inv=1}
const svCanMount=()=>G.slots.some(s=>!s.tur)||G.wagons<3;
function svMount(t){let sl=G.slots.find(s=>!s.tur);
 if(!sl&&G.wagons<3){const f=G.hp/hpMax(),tur=G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl,s.tur.prio]:null);G.wagons++;rebuildTrain(tur);G.hp=f*hpMax();sl=G.slots.find(s=>!s.tur);banner('Vagão novo engatado!','Mais lugar para armas');sfx('clank')}
 if(!sl)return null;setTurret(sl,t,1,'near');return sl}
/* recordes das fases */
function svRec(rec){rec=rec||loadRec();rec.sv=rec.sv||[];return rec}
function svOpen(wi,rec){rec=svRec(rec);return wi===0||!!(rec.sv[wi-1]&&rec.sv[wi-1].done)||!!(rec.w&&rec.w[wi-1]&&rec.w[wi-1].done)}
function svTop(){const rec=svRec();let m=G.wi||0;for(let i=0;i<WORLDS.length;i++)if(svOpen(i,rec))m=Math.max(m,i);return m}
const svStarT=(wi,k)=>Math.round((k===2?30000:40000)*(1+.15*wi));
/* ---------- cristais de experiência ---------- */
const GEMS=[];let GEMM=null;const GEMMAX=600,_gm4=new THREE.Matrix4(),_gq=new THREE.Quaternion(),_gs=new THREE.Vector3(1,1,1),_gp=new THREE.Vector3(),_ge=new THREE.Euler(),_gc=new THREE.Color();
function gemInit(){if(GEMM)return;const g=new THREE.OctahedronGeometry(.3*TS*.55,0);g.scale(1,1.55,1);
 GEMM=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:'#ffffff'}),GEMMAX);GEMM.count=0;GEMM.frustumCulled=false;GEMM.renderOrder=2;for(let i=0;i<GEMMAX;i++)GEMM.setColorAt(i,_gc.set('#ffffff'));scene.add(GEMM)}
function gemDrop(x,y,z,gold){const v=Math.max(1,Math.round(gold/5));if(GEMS.length>=GEMMAX){const q=GEMS[Math.random()*GEMS.length|0];q.v+=v;return}
 const a=R(0,TAU),sp=R(1,2.5);GEMS.push({x,y:y+.5,z,vx:Math.cos(a)*sp,vz:Math.sin(a)*sp,vy:R(4,6),v,st:0,t:0,ph:R(0,TAU)})}
function gemUpd(dt){if(!GEMM)return;const S=G.sv,mr=12*(1+.3*(S.p.mag||0)),mr2=mr*mr,L=locoTop();let n=0,got=0;
 for(let i=GEMS.length-1;i>=0;i--){const q=GEMS[i];q.t+=dt;
  if(q.st===0){q.vy-=18*dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.y+=q.vy*dt;const h=heightAt(q.x,q.z)+.55;if(q.y<h){q.y=h;q.vy=0;q.vx*=.8;q.vz*=.8}
   let near=1e9,nc=null;for(const c of G.cars){const d=(c.cx-q.x)**2+(c.cz-q.z)**2;if(d<near){near=d;nc=c}}
   if(q.t>.8&&nc&&q.vy===0){const l=Math.sqrt(near)||1,k=Math.min(1,(1.5+q.t*.25)*dt/l);q.x+=(nc.cx-q.x)*k;q.z+=(nc.cz-q.z)*k}
   if(near<mr2&&q.t>.25)q.st=1;else if(near>140*140){GEMS.splice(i,1);continue}}
  else{const dx=L.x-q.x,dy=L.y-1-q.y,dz=L.z-q.z,d=Math.hypot(dx,dy,dz),sp=10+q.t*28;if(d<1.4){got+=q.v;GEMS.splice(i,1);continue}const k=Math.min(1,sp*dt/d);q.x+=dx*k;q.y+=dy*k;q.z+=dz*k}
 }
 for(const q of GEMS){if(n>=GEMMAX)break;_ge.set(0,G.clock*2.4+q.ph,0);_gq.setFromEuler(_ge);_gp.set(q.x,q.y+(q.st?0:Math.sin(G.clock*3+q.ph)*.12),q.z);const s=q.v>=10?1.6:q.v>=3?1.25:1;_gs.set(s,s,s);_gm4.compose(_gp,_gq,_gs);GEMM.setMatrixAt(n,_gm4);
  GEMM.setColorAt(n,_gc.set(q.v>=10?'#ff4a6a':q.v>=3?'#5aff7a':'#4ad8ff'));n++}
 GEMM.count=n;GEMM.instanceMatrix.needsUpdate=true;if(GEMM.instanceColor)GEMM.instanceColor.needsUpdate=true;
 if(got){svXP(got);if(G.clock-(S.gsT||0)>.07){S.gsT=G.clock;sfx('coin',.06,undefined,undefined,1.4+Math.random()*.3)}}}
function gemClear(){GEMS.length=0;if(GEMM)GEMM.count=0}
/* ---------- experiência e níveis ---------- */
const svNeed=l=>Math.round(2+l*3+(l>20?(l-20)*4:0));
function svXP(v){const S=G.sv;if(!S)return;S.xp+=v*(1+.12*(S.p.map||0));while(S.xp>=S.need){S.xp-=S.need;S.lvl++;S.need=svNeed(S.lvl);S.pend++}if(S.pend&&!G.lvlUp)setTimeout(svLvlUp,150)}
function svChoices(){const S=G.sv,o=[],nW=Object.keys(S.w).length,nP=Object.keys(S.p).length,top=svTop();
 for(const t of SVW){if(SVWU[t]>top)continue;const l=S.w[t]||0;if(l>=8)continue;if(!l&&(nW>=6||!svCanMount()))continue;o.push({k:'w',t,l,wt:l?1.15:.95})}
 for(const k in SVP){const l=S.p[k]||0;if(l>=SVP[k].max)continue;if(!l&&nP>=6)continue;o.push({k:'p',t:k,l,wt:.8})}
 const out=[];while(out.length<3&&o.length){let s=0;for(const x of o)s+=x.wt;let r=Math.random()*s,i=0;for(;i<o.length-1;i++){r-=o[i].wt;if(r<=0)break}out.push(o.splice(i,1)[0])}
 if(out.length<3)out.push({k:'heal'});if(out.length<3)out.push({k:'pep'});return out}
/* ---------- cartas de nível ---------- */
const svN=v=>typeof v==='string'?v:(v>=100?Math.round(v):Math.round(v*10)/10).toLocaleString('pt-BR');
function svStats(t,l){const L=svL(t,l),r=[['Dano'+(t==='fla'?'/s':''),L.dmg]];if(L.rate)r.push(['Tiros/s',L.rate]);r.push(['Alcance',L.range]);
 if(L.splash)r.push(['Área',L.splash]);if(L.chain)r.push(['Saltos',L.chain]);if(L.pierce)r.push(['Atravessa',L.pierce]);if(L.multi)r.push(['Virotes',L.multi]);if(L.salvo)r.push(['Granadas',L.salvo]);if(L.slow)r.push(['Lentidão',Math.round(L.slow*100)+'%']);return r}
function svPRow(k,l){const P=(a,b)=>['+'+a+'%','+'+b+'%'];let r;
 if(k==='pow')r=['Dano das armas',...P(l*10,(l+1)*10)];else if(k==='gear')r=['Cadência',...P(l*8,(l+1)*8)];else if(k==='lens')r=['Alcance',...P(l*8,(l+1)*8)];else if(k==='map')r=['Experiência',...P(l*12,(l+1)*12)];
 else if(k==='boil'){const b=hpMax()/(1+.2*l);r=['Vida máxima',Math.round(hpMax()),Math.round(b*(1+.2*(l+1)))]}
 else if(k==='arm')r=['Dano recebido','−'+Math.round((1-.93**l)*100)+'%','−'+Math.round((1-.93**(l+1))*100)+'%'];
 else if(k==='mag')r=['Raio do ímã',svN(12*(1+.3*l))+' m',svN(12*(1+.3*(l+1)))+' m'];
 else{const h=hpMax()*.0022;r=['Conserto por segundo',l?svN(h*l):'0',svN(h*(l+1))]}return r}
const svRow=(n,a,b)=>`<li><span>${n}</span>${a==null?'':`<em>${svN(a)}</em><i>➜</i>`}<b>${svN(b)}</b></li>`;
const svPips=(l,mx)=>`<span class="scl">${Array.from({length:mx},(_,j)=>`<i class="${j<l?'on':j===l?'nx':''}"></i>`).join('')}</span>`;
function svCard(c,i){let ic,nm,tag,tx,rows=[],pips='',bdg='';
 if(c.k==='w'){ic=ICON[c.t];nm=TTYPES[c.t].name;const nv=c.l+1;tag=c.l?'Melhorar arma':'Arma nova';tx=c.l?svLvTxt(c.t,nv):TTYPES[c.t].desc;
  const b=svStats(c.t,nv);if(c.l){const a=svStats(c.t,c.l);for(const x of b){const y=a.find(z=>z[0]===x[0]);if(!y||svN(y[1])!==svN(x[1]))rows.push(svRow(x[0],y?y[1]:'–',x[1]))}}else rows=b.slice(0,3).map(x=>svRow(x[0],null,x[1]));
  pips=svPips(c.l,8);bdg=c.l?`Nv ${c.l} ➜ ${nv}`:'Nova';if(nv===6||nv===8)bdg+=' ★'}
 else if(c.k==='p'){ic=svPI(c.t);nm=SVP[c.t].n;tag=c.l?'Melhorar trem':'Melhoria nova';tx=SVP[c.t].d;const r=svPRow(c.t,c.l);rows=[svRow(r[0],c.l?r[1]:null,r[2])];pips=svPips(c.l,SVP[c.t].max);bdg=c.l?`Nv ${c.l} ➜ ${c.l+1}`:'Nova'}
 else if(c.k==='heal'){ic=ICON.wrench;nm='Conserto';tag='Ajuda';tx='Conserta 30% da vida do trem agora.';rows=[svRow('Vida',Math.round(G.hp),Math.min(hpMax(),Math.round(G.hp+hpMax()*.3)))]}
 else{ic=PEPI;nm='Pepitas';tag='Ajuda';tx='Pepitas para gastar na Oficina, fora da partida.';rows=[svRow('Pepitas',null,'+5')]}
 return`<button class="svc k${c.k}${c.l||c.k==='heal'||c.k==='pep'?'':' nw'}${bdg.includes('★')?' big':''}" data-c="${i}" style="--d:${i*90}ms">
  <span class="sctag">${tag}</span><span class="sckey">${i+1}</span>
  <span class="sci"><span class="scg"></span>${ic}</span>
  <span class="scb"><b class="scn">${nm}</b>${bdg?`<span class="scbd">${bdg}</span>`:''}${pips}<p>${tx}</p>${rows.length?`<ul class="scs">${rows.join('')}</ul>`:''}</span></button>`}
/* inventário: 6 armas e 6 melhorias */
function svLoad(big){const S=G.sv;if(!S)return'';const w=Object.keys(S.w),p=Object.keys(S.p),cell=(ic,l,mx,nm,c,k)=>`<span class="sl ${c}" data-k="${k}" title="${nm} · nível ${l}">${ic}<u style="--f:${(l/mx).toFixed(3)}"></u><b>${l}</b></span>`;
 const row=(arr,f,c,lab)=>`<div class="slr ${c}">${big?`<small>${lab}</small>`:''}${arr.map(f).join('')}${'<span class="sl e"></span>'.repeat(Math.max(0,6-arr.length))}</div>`;
 return row(w,t=>cell(ICON[t],S.w[t],8,TTYPES[t].name,'w',t),'w','Armas')+row(p,k=>cell(svPI(k),S.p[k],SVP[k].max,SVP[k].n,'p',k),'p','Melhorias')}
function svUpShow(){const S=G.sv,el=$('svUp');el.querySelector('.svub b').textContent=S.lvl-S.pend;el.querySelector('.svhint').classList.toggle('hidden',!!PROF.svCard);
 el.querySelector('.svcs').innerHTML=S.ch.map(svCard).join('');el.querySelector('.svld').innerHTML=svLoad(true);
 const rb=$('bSvRe');rb.querySelector('b').textContent=S.rr;rb.disabled=S.rr<=0;
 el.classList.remove('ready','closing');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.add('ready'),520)}
function svLvlUp(){const S=G.sv;if(!S||!S.pend||G.lvlUp||G.state!=='play'||G.cine)return;S.pend--;G.lvlUp=true;S.ch=svChoices();
 const el=$('svUp');svUpShow();el.classList.remove('hidden');sfx('upg');const L=locoTop();fxUpgrade(L.x,L.y,L.z)}
function svChoose(i){const el=$('svUp');if(!G.lvlUp||!el.classList.contains('ready'))return;const b=el.querySelector(`.svc[data-c="${i}"]`);if(!b)return;
 el.classList.remove('ready');el.classList.add('closing');b.classList.add('picked');sfx('click');setTimeout(()=>svPick(i),360)}
function svReroll(){const S=G.sv,el=$('svUp');if(!S||!G.lvlUp||S.rr<=0||!el.classList.contains('ready'))return;S.rr--;S.ch=svChoices();sfx('clank');svUpShow()}
function svPick(i){const S=G.sv,c=S&&S.ch&&S.ch[i];if(!c)return;S.ch=null;$('svUp').classList.add('hidden');G.lvlUp=false;PROF.svCard=1;
 if(c.k==='w'){let sl;if(S.w[c.t]){S.w[c.t]++;sl=G.slots.find(s=>s.tur&&s.tur.type===c.t)}else{sl=svMount(c.t);if(sl){S.w[c.t]=1;warn('Arma nova no trem: '+TTYPES[c.t].name+'!')}}svApply();if(sl&&sl.tur)popTurret(sl,S.w[c.t]>1?'up':'buy');sfx(S.w[c.t]>1?'upg':'build');S.flash=c.t}
 else if(c.k==='p'){S.p[c.t]=(S.p[c.t]||0)+1;if(c.t==='boil'){G.hp=Math.min(hpMax(),G.hp+hpMax()*.25);for(const cc of G.cars)fxHeal(cc.cx,cc.cy+2,cc.cz)}svApply();sfx('upg');const L=locoTop();fxUpgrade(L.x,L.y,L.z);S.flash=c.t}
 else if(c.k==='heal'){G.hp=Math.min(hpMax(),G.hp+hpMax()*.3);sfx('heal');for(const cc of G.cars)fxHeal(cc.cx,cc.cy+2,cc.cz)}
 else pepGive(5);
 S.inv=1;if(S.pend)setTimeout(svLvlUp,300)}
/* ---------- ondas por tempo ---------- */
const svWave=()=>Math.min(SV_NW,1+Math.floor(G.sv.t/SV_WAVE));
const svHp=()=>{const w=svWave()-1;return SVB.h0*(1+SVB.h1*w+SVB.h2*w*w)};
function svMix(){const w=svWave(),ns=Math.min(5,1+Math.floor((w-1)/3));return WAVESETS[G.wi][ns]||WAVESETS[G.wi][1]}
function svSpawn(dt){const S=G.sv,w=svWave();if(w!==S.wave){S.wave=w;svWaveStart(w)}
 if(S.boss&&!G.boss&&!S.bossDead&&S.boss===1){const bt=W.world.boss;if(spawnEnemy(bt,{side:stationSide(G.s)}))S.boss=2}
 S.spT-=dt;if(S.spT>0)return;let alive=0;for(const e of G.enemies)if(!e.dead&&!e.d.boss)alive++;const cap=Math.min(70,SVB.c0+w*SVB.c1);if(alive>=cap){S.spT=.4;return}
 const wv=svMix(),t=pickW(wv.mix);const n=t==='goblin'||t==='wolf'?2+(Math.random()*(1+w*.25)|0):t==='bat'?3+(Math.random()*3|0):t==='spider'?4+(Math.random()*4|0):1;
 const behind=Math.random()<.3,side=Math.random()<.5?-1:1;for(let i=0;i<n;i++)spawnEnemy(t,{side,behind,ds:R(-6,6)});
 S.spT=n/((SVB.r0+w*SVB.r1)*difV('rate'))*R(.7,1.3)}
function svWaveStart(w){const S=G.sv;if(w>1){banner('Onda '+w+' de '+SV_NW,w===5||w===10?'Subchefe à vista!':w===SV_NW?'O chefe se aproxima…':'Os bichos estão mais fortes');sfx('warn')}
 const wv=svMix();for(const ev of wv.ev){if(ev[1]==='ELITE'&&w>2){setTimeout(()=>{if(G.sv===S&&G.state==='play'){const e=spawnEnemy(ev[2],{noElite:1});if(e){makeElite(e);warn('Elite: '+ETYPES[ev[2]].name+'!')}}},ev[0]*40000);continue}const t=ev[1];if(!ETYPES[t]||ETYPES[t].boss)continue;const side=Math.random()<.5?-1:1;setTimeout(()=>{if(G.sv===S&&G.state==='play')for(let i=0;i<ev[2];i++)spawnEnemy(t,{side,ds:R(-4,4)})},ev[0]*40000)}
 if(w===5)spawnSub(0);if(w===10)spawnSub(1);
 if(w===SV_NW&&!S.boss){S.boss=1;const bt=W.world.boss;banner('Algo enorme se aproxima…',ETYPES[bt].name);if(spawnEnemy(bt,{side:stationSide(G.s)}))S.boss=2;setTimeout(()=>storyRun(G.wi,2,'boss'),1400)}}
/* ---------- laço da fase ---------- */
function svEvents(){const keep=G.events.filter(e=>!e.done&&(e.kind==='raider'||e.kind==='storm'));for(const e of G.events)if(e.m&&!keep.includes(e)&&!e.open)scene.remove(e.m);genEvents();G.events.push(...keep)}
function svTick(dt){const S=G.sv;S.t+=dt;
 let li=0;while(li<W.st.length-2&&G.s>=W.st[li+1])li++;if(li+1!==G.ns){G.ns=li+1;G.fork=W.det[G.ns]?{d:W.det[G.ns],st:0}:null;W.dOn=null;G.detSt=0;G.risk=false;envPick(li);svEvents()}
 if(S.p.rep)G.hp=Math.min(hpMax(),G.hp+hpMax()*.0022*S.p.rep*dt);
 svSpawn(dt);gemUpd(dt);if(S.pend&&!G.lvlUp)svLvlUp()}
async function svStart(wi){auInit();hideOv();$('worlds').classList.add('hidden');const cp=newCP(wi);cp.turrets=[null,['gat',1,'near'],null];PROF.st.runs++;profSave();
 gemInit();gemClear();G.sv=null;await startFrom(cp,wi);closeShop();gemInit();
 G.sv={wi,rr:2,t:0,lvl:1,xp:0,need:svNeed(1),pend:0,w:{gat:1},p:{},wave:0,spT:2,boss:0,inv:1,kills0:G.kills,spd:Math.max(2.4,(W.st[W.st.length-1]-W.st[0])/SV_DUR)};
 document.body.classList.add('sv');svApply();
 await storyRun(wi,0,'start');
 G.state='play';G.ns=1;G.evFired=[];G.fork=W.det[1]?{d:W.det[1],st:0}:null;W.dOn=null;G.detSt=0;G.events=[];svEvents();musMode('action');sfx('whistle');sfx('hiss');hud(true);
 banner(WORLDS[wi].name,'Aguente '+SV_NW+' ondas e derrote o chefe no fim do trilho');
 if(!(PROF.taught&&PROF.taught.sv))setTimeout(()=>{if(G.sv&&G.state==='play')tutRun('sv',TUT_SV)},2600)}
const TUT_SV=[
 {on:'play',T:7,tx:()=>'Agora o trem <b>não para</b>. As armas atiram sozinhas enquanto ele anda.'},
 {on:'play',T:8,tx:()=>'Cada bicho derrotado deixa um <b>cristal</b>. Quando o trem passa perto, ele puxa o cristal.'},
 {on:'play',T:8,tx:()=>'Os cristais enchem esta barra. Cheia, você <b>sobe de nível</b> e escolhe uma melhoria.',el:()=>TQ('#svXp')},
 {on:'play',T:8,tx:()=>'Aguente <b>15 ondas</b> e derrote o chefe no fim do trilho para liberar a próxima fase.',el:()=>TQ('#svTop')},
 {on:'play',T:6,tx:()=>'Dica: toque no chão para jogar <b>dinamite</b> nos grupos grandes.'}];
/* ---------- fim da fase ---------- */
function svScore(win){const S=G.sv,hp=clamp(G.hp/hpMax(),0,1);return Math.round((G.kills-S.kills0)*10+Math.floor(S.t)*3+S.lvl*40+(win?3000+hp*1500:0))}
function svFinish(win){const S=G.sv,wi=G.wi,rec=svRec(),r=rec.sv[wi]||{},sc=svScore(win),stars=win?1+(sc>=svStarT(wi,2)?1:0)+(sc>=svStarT(wi,3)?1:0):0;
 const first=win&&!r.done,res={win,sc,stars,first,rec:sc>(r.best||0),wave:svWave(),lvl:S.lvl,t:S.t,kills:G.kills-S.kills0,next:first&&wi<WORLDS.length-1};
 rec.sv[wi]={done:r.done||win,best:Math.max(r.best||0,sc),stars:Math.max(r.stars||0,stars),lvl:Math.max(r.lvl||0,S.lvl),time:win?Math.min(r.time||1e9,S.t):r.time||0};
 if(win){rec.w[wi]=Object.assign(rec.w[wi]||{},{done:true});rec.unlocked=Math.max(rec.unlocked||1,Math.min(WORLDS.length,wi+2))}saveRec(rec);
 const pep0=G.pepRun||0;pepGive(Math.floor(res.kills/30)+res.wave*2+(win?12+4*wi+(first?10:0)+stars*3:0));res.pep=(G.pepRun||0)-pep0;
 rkSubmit('w'+wi,sc);xpGive(win?60+10*wi:20);achCheck();profSave();S.res=res;return res}
function svWin(){if(!G.sv||G.state!=='play')return;G.state='win';G.lvlUp=false;$('svUp').classList.add('hidden');for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}
 sfx('bell');setTimeout(()=>sfx('whistle'),700);G.fwT=0;musMode('calm');musStinger('win');svFinish(true);setTimeout(()=>svEndShow(),2600)}
function svDie(){G.state='over';G.lvlUp=false;$('svUp').classList.add('hidden');forkShow(false);G.overT=0;svFinish(false);musMode('off');musStinger('lose');
 for(const c of G.cars){setTimeout(()=>{explosion(c.cx,c.cy,c.cz,3.5,true);sfx('boom')},c.k*260)}setTimeout(svEndShow,1800)}
function svEndShow(){const r=G.sv&&G.sv.res;if(!r)return;hud(false);const el=$('svEnd'),wi=G.wi;
 el.querySelector('h2').textContent=r.win?'Fase concluída!':'O trem caiu…';
 el.querySelector('.sves').textContent=r.win?WORLDS[wi].name+' está livre. '+(r.next?'A próxima fase foi liberada!':''):'Você chegou à onda '+r.wave+' de '+SV_NW+'. Escolha outras armas e tente de novo!';
 el.querySelector('.svestar').innerHTML=r.win?[1,2,3].map(k=>`<i class="${k<=r.stars?'on':''}">★</i>`).join('')+`<small>2★ com ${svStarT(wi,2).toLocaleString('pt-BR')} pts · 3★ com ${svStarT(wi,3).toLocaleString('pt-BR')} pts</small>`:'';
 el.querySelector('.sveg').innerHTML=[['Tempo',fmtT(r.t)],['Onda',r.wave+'/'+SV_NW],['Nível',r.lvl],['Bichos',r.kills],['Pontos',r.sc.toLocaleString('pt-BR')]].map(([a,b])=>`<span><small>${a}</small><b>${b}</b></span>`).join('');
 const bd=[];if(r.next)bd.push('Fase '+(wi+2)+' liberada: '+WORLDS[wi+1].name);if(r.rec&&!r.first)bd.push('Novo recorde da fase!');if(r.pep)bd.push('+'+r.pep+' pepitas para a Oficina');
 el.querySelector('.sveb').innerHTML=bd.map(b=>`<span>${b}</span>`).join('');el.querySelector('.svebuild').innerHTML=svLoad(true);
 const nx=$('bSvNext');nx.textContent=r.win&&wi<WORLDS.length-1?'Próxima fase ▶':'Jogar de novo';nx.dataset.w=r.win&&wi<WORLDS.length-1?wi+1:wi;
 el.classList.remove('hidden');sfx(r.win?'chest':'deny')}
function svQuit(){G.sv=null;G.lvlUp=false;document.body.classList.remove('sv');gemClear();['svUp','svEnd'].forEach(i=>$(i).classList.add('hidden'))}
/* ---------- HUD ---------- */
function svHud(){const S=G.sv,x=$('svXp');if(!S||!x)return;const f=clamp(S.xp/S.need,0,1);if(x._f!==f){x._f=f;x.querySelector('.svxb i').style.width=(f*100).toFixed(1)+'%'}
 if(x._l!==S.lvl){const up=x._l!=null&&S.lvl>x._l;x._l=S.lvl;x.querySelector('.svlv b').textContent=S.lvl;if(up){x.classList.remove('pop');void x.offsetWidth;x.classList.add('pop')}}
 const T=$('svTop'),k=G.kills-S.kills0,w=svWave(),tx=Math.floor(S.t)+'|'+w+'|'+k;if(T._t!==tx){T._t=tx;T.querySelector('.svtm').textContent=fmtT(S.t);T.querySelector('.svw').textContent='Onda '+w+'/'+SV_NW;T.querySelector('.svk').textContent=k.toLocaleString('pt-BR');
  T.querySelector('.svwv i').style.width=(clamp(S.t/SV_BOSS,0,1)*100).toFixed(2)+'%';T.classList.toggle('bossw',w>=SV_NW)}
 if(S.inv){S.inv=0;const iv=$('svInv');iv.innerHTML=svLoad(false);if(S.flash){const e=iv.querySelector(`.sl[data-k="${S.flash}"]`);if(e)e.classList.add('fl');S.flash=null}}}
/* ---------- telas: fases no lugar dos contratos ---------- */
function showWorlds(){const rec=svRec();$('title').classList.add('hidden');let tot=0;for(let i=0;i<WORLDS.length;i++)tot+=(rec.sv[i]&&rec.sv[i].stars)||0;
 $('wStars').innerHTML=`<span class="st">★</span> ${tot} / ${WORLDS.length*3}`;let un=1;
 $('wgrid').innerHTML=WORLDS.map((w,i)=>{const r=rec.sv[i]||{},lock=!svOpen(i,rec);if(!lock)un=i+1;
  const foes=[...new Set([1,2,3,4,5].flatMap(n=>wavePreview(i,n)))].filter(t=>t!==w.boss&&!ETYPES[t].boss&&t!=='balloon'&&t!=='rocks').slice(0,6);
  const news=SVW.filter(t=>SVWU[t]===i).map(t=>[ICON[t],TTYPES[t].name]);
  return`<button class="wc${lock?' locked':''}${r.done?' done':''}" data-w="${i}" ${lock?'disabled':''} style="--c1:${w.col};--c2:${w.col2};animation-delay:${i*70}ms">
   <div class="wart" style="background-image:url(img/w${i}.webp)"><span class="wtag">Fase ${i+1}</span>${lock?'':`<span class="wst">${[1,2,3].map(k=>`<i class="${k<=(r.stars||0)?'on':''}">★</i>`).join('')}</span>`}
    ${r.done?`<span class="wdone">Concluída</span>`:''}${lock?`<span class="wlockc">${ICON.lock}</span>`:`<span class="wboss" title="${ETYPES[w.boss].name}">${porImg(w.boss)}<em>Chefe</em></span>`}</div>
   <div class="winfo"><h3>${w.name}</h3><span class="sub">${w.sub}</span>
    ${lock?`<p class="wlk">${ICON.lock} Conclua <b>${WORLDS[i-1].name}</b> para liberar</p>`:`
    <div class="wl"><small>Inimigos</small><div class="wfoes">${foes.map(t=>`<span title="${ETYPES[t].name}" style="--ec:${ECOL[t]||'#fff'}">${porImg(t)}</span>`).join('')}</div></div>
    ${news.length?`<div class="wl"><small>${i===0?'Armas':'Arma nova'}</small><div class="wnewi">${news.map(([ic,n])=>`<span title="${n}">${ic}</span>`).join('')}</div></div>`:''}
    <span class="wrec">${r.best?`Recorde <b>${r.best.toLocaleString('pt-BR')}</b> pts${r.lvl?' · nível '+r.lvl:''}`:'Ainda não jogada'}</span>`}
    <span class="wgo">${lock?'Bloqueada':'Jogar ▶'}</span></div></button>`}).join('');
 $('wdots').innerHTML=WORLDS.map((w,i)=>`<i class="${i<un?'ok':''}"></i>`).join('');
 difRender();$('worlds').classList.remove('hidden');
 requestAnimationFrame(()=>{const g=$('wgrid'),c=g.children[Math.min(un,WORLDS.length)-1];if(c&&g.scrollWidth>g.clientWidth+4)g.scrollLeft=c.offsetLeft-(g.clientWidth-c.offsetWidth)/2;wdotSync()})}
function showRoute(wi){svStart(wi)}
function titleNext(){const el=$('tNext');if(!el)return;const rec=svRec();let wi=-1;for(let i=0;i<WORLDS.length;i++)if(svOpen(i,rec)&&!(rec.sv[i]&&rec.sv[i].done)){wi=i;break}
 if(wi<0){el.classList.add('hidden');return}const w=WORLDS[wi];
 el.innerHTML=`<div class="tnart" style="background-image:url(img/w${wi}.webp)"></div><div class="tni"><small>Próxima fase · Fase ${wi+1}</small><b>${w.name}</b><span>${w.sub}</span></div><span class="tngo">▶</span>`;
 el.dataset.w=wi;el.dataset.k=0;el.classList.remove('hidden')}
/* interface: barra de nível, cartas e tela final */
(function svUI(){const h=$('hud');if(h&&!$('svXp')){
  const x=document.createElement('div');x.id='svXp';x.innerHTML='<div class="svxb"><i></i></div><div class="svlv"><small>Nível</small><b>1</b></div>';h.appendChild(x);
  const t=document.createElement('div');t.id='svTop';t.className='panel';t.innerHTML='<b class="svtm">0:00</b><div class="svwv"><i></i><span class="m5"></span><span class="m10"></span><span class="mb">☠</span></div><div class="svmi"><span class="svw">Onda 1/15</span><span class="svk">0</span></div>';h.appendChild(t);
  const iv=document.createElement('div');iv.id='svInv';$('hpBox').appendChild(iv)}
 const u=document.createElement('div');u.id='svUp';u.className='hidden';u.innerHTML='<div class="svur"></div><div class="svuw"><div class="svuh"><div class="svub"><small>Nível</small><b>2</b></div><div class="svut"><h2>Subiu de nível!</h2><p class="svhint">Escolha uma carta: arma nova, melhorar uma arma que você já tem ou um bônus para o trem.</p></div></div><div class="svcs"></div><div class="svuf"><div class="svld"></div><button id="bSvRe" class="btn sec sm">↻ Trocar cartas <b>2</b></button></div></div>';document.body.appendChild(u);
 u.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)svChoose(+b.dataset.c)});$('bSvRe').onclick=e=>{e.stopPropagation();svReroll()};
 addEventListener('keydown',e=>{if(!G.lvlUp)return;if(e.key>='1'&&e.key<='3')svChoose(+e.key-1);else if(e.key==='r'||e.key==='R')svReroll()});
 const e=document.createElement('div');e.id='svEnd';e.className='ov hidden';e.innerHTML='<div class="box panel fr"><h2></h2><p class="sves"></p><div class="svestar"></div><div class="sveg"></div><div class="sveb"></div><div class="svebuild"></div><div class="stack"><button id="bSvNext" class="btn">Próxima fase ▶</button><button id="bSvMap" class="btn sec">Fases</button><button id="bSvMenu" class="btn sec">Menu</button></div></div>';document.body.appendChild(e);
 $('bSvNext').onclick=()=>{sfx('click');const w=+$('bSvNext').dataset.w;$('svEnd').classList.add('hidden');svStart(w)};
 $('bSvMap').onclick=()=>{sfx('click');svQuit();showTitle();showWorlds()};
 $('bSvMenu').onclick=()=>{sfx('click');svQuit();showTitle()};
 /* campanha antiga com estações: o "Continuar" deixa de valer (a Expedição continua) */
 try{const s=loadSave();if(s&&!s.end)localStorage.removeItem(SAVEK)}catch(err){}})();
