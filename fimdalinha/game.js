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
const SWAY=k=>`{vec4 ip=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
ip=instanceMatrix*ip;
#endif
float hh=max(0.,position.y);float ph=ip.x*.13+ip.z*.11;float sw=(sin(uTime*1.6+ph)*.65+sin(uTime*2.9+ph*1.7)*.3)*uWind;
float kk=${k===2?'hh*.9':'hh*hh*.035'};transformed.x+=sw*kk;transformed.z+=sw*kk*.6;}`;
function patchMat(m,o={}){m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,ENVU);
 sh.vertexShader='uniform float uTime;uniform float uWind;varying vec3 vWPos;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
${o.sway?SWAY(o.sway):''}
{vec4 wp=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;
#endif
vWPos=(modelMatrix*wp).xyz;}`);
 sh.fragmentShader='uniform float uTime;uniform float uCloud;uniform float uLit;uniform vec2 uCloudOff;varying vec3 vWPos;\n'+GLSL_N+'\n'+GLSL_TL+'\n'+sh.fragmentShader.replace('#include <output_fragment>',`#include <output_fragment>
gl_FragColor.rgb*=1.-uCloud*cloudSh(vWPos.xz);
if(uTLk>.001)gl_FragColor.rgb+=diffuseColor.rgb*trainLight(vWPos,inverseTransformDirection(normal,viewMatrix))*uTLk;${o.rim?`
gl_FragColor.rgb+=vec3(1.,.95,.86)*pow(1.-clamp(normal.z,0.,1.),2.4)*.32*uLit;`:''}`)};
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
const RAILY=.38,WATERY=-2.35;
const CAMH=[-Math.SQRT1_2,Math.SQRT1_2];   // direção horizontal (alvo → câmera)
const hex=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const terr=(h,step)=>{const f=h/step,fl=Math.floor(f);return(fl+sstep(.3,.7,f-fl))*step};

const TC={gF:hex('#3e7a34'),gP1:hex('#86cc58'),gP2:hex('#62ad45'),gP3:hex('#a4d566'),sand:hex('#e8d59a'),wet:hex('#bfae78'),rockP:hex('#a7a093'),
 cFloor:hex('#e6ad6c'),cFloor2:hex('#d99a5e'),cBands:['#d97b4b','#c3603c','#eba96d','#b9503a','#de8b56'].map(hex),
 mFloor:hex('#6a6188'),mFloor2:hex('#776d97'),mWall:['#4e4670','#453e64','#5a5180'].map(hex),mVein:hex('#4fd0f0'),
 sn1:hex('#f1f7fb'),sn2:hex('#dce9f3'),snB:hex('#c9def0'),snR:hex('#8593a6'),snBed:hex('#a9c9dc'),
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
};
const BKEYS=Object.keys(BIOMES);
const WORLDS=[
 {name:'Vale Dourado',sub:'Pradarias, lagoas e colinas',seed:90713,twist:.42,bio:['prairie','prairie','prairie','prairie','canyon'],end:'canyon',liquid:'water',col:'#6cc04a',col2:'#2f8a4a',
  names:['Mina Velha','Vale do Trevo','Lagoa Azul','Moinho Alto','Pedra Rubra','Posto Poeira'],stK:'tunnel',finK:'town',feat:[{k:'lake',a:1,f0:.3,f1:.85},{k:'lake',a:3,f0:.15,f1:.6}],boss:'king',unlockT:['gat','can','fla'],unlockK:['dyn','rep'],music:0},
 {name:'Desfiladeiro Rubro',sub:'Cânions, pontes e minas antigas',seed:5521,twist:.55,bio:['canyon','canyon','canyon','canyon','mine'],end:'mine',liquid:'water',col:'#e0874e',col2:'#9a4a2a',
  names:['Posto Poeira','Arco do Sol','Garganta Seca','Mesa Partida','Boca da Mina','Galeria Funda'],stK:'town',finK:'tunnel',feat:[{k:'lake',a:0,f0:.35,f1:.8},{k:'gorge',a:2,f0:.42,f1:.6}],boss:'sgolem',unlockT:['tes','bal'],unlockK:['ovr'],music:1},
 {name:'Picos Gelados',sub:'Neve, lagos congelados e lobos',seed:3307,twist:.48,bio:['mine','snow','snow','snow','snow'],end:'snow',liquid:'ice',col:'#7fc2e8',col2:'#3a6f9a',
  names:['Galeria Funda','Saída do Túnel','Lago Branco','Passo do Vento','Pinheiral','Vila Nevada'],stK:'tunnel',finK:'town',feat:[{k:'gorge',a:3,f0:.4,f1:.58}],boss:'yeti',unlockT:['gel'],unlockK:['frz'],music:2},
 {name:'Coração da Montanha',sub:'Grutas de cristal e rios de lava',seed:7741,twist:.5,bio:['snow','mine','mine','lava','lava'],end:'lava',liquid:'lava',col:'#ff7a3a',col2:'#6a2a3a',
  names:['Vila Nevada','Galeria Azul','Veio de Cristal','Ponte de Basalto','Lago de Fogo','Forja Antiga'],stK:'town',finK:'town',feat:[{k:'gorge',a:2,f0:.72,f1:.9}],boss:'golem',unlockT:['mor'],unlockK:['air'],music:3},
];

function genTrack(wd){
 srand(wd.seed);const ctrl=[];let x=-40,z=0,a=0,da=0;
 for(let i=0;i<64;i++){ctrl.push(new THREE.Vector3(x,0,z));da=da*.55+rnd(-wd.twist,wd.twist);a=clamp(a+da,-1.05,1.05)*.88;x+=Math.cos(a)*31;z+=Math.sin(a)*31}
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
 for(const f of W.feat)if(f.k==='gorge')for(let i=0;i<=TN;i++){const s=i*TDS;TY[i]+=4.2*sstep(f.s0-34,f.s0-6,s)*(1-sstep(f.s1+6,f.s1+34,s))}}
function featW(s,k){let w=0;for(const f of W.feat)if(f.k===k)w=Math.max(w,sstep(f.s0-(k==='lake'?22:3),f.s0+(k==='lake'?12:4),s)*(1-sstep(f.s1-(k==='lake'?12:4),f.s1+(k==='lake'?22:3),s)));return w}
function blockedAt(x,z){const h=heightAt(x,z);if(h<WATERY+.35)return true;if(W.feat&&W.feat.some(f=>f.k==='gorge')){const i=nearIdx(x,z,-1);if(featW(i*TDS,'gorge')>.15&&h<TY[i]-2.2)return true}return false}
function inFeat(s,k,m=0){for(const f of W.feat)if(f.k===k&&s>f.s0-m&&s<f.s1+m)return f;return null}
/* ---------- desvio do atalho perigoso: o trilho se divide e volta a se juntar adiante ---------- */
function genDetours(){W.det=[];W.dOn=null;
 for(let n=1;n<W.st.length;n++){W.det[n]=null;const a=W.st[n-1]+40,b=W.st[n]-42;
  let segs=[[a,b]];for(const f of W.feat)if(f.k==='gorge'){const g0=f.s0-42,g1=f.s1+42;segs=segs.flatMap(([p,q])=>q<=g0||p>=g1?[[p,q]]:[[p,Math.min(q,g0)],[Math.max(p,g1),q]].filter(([x,y])=>y-x>0))}
  segs.sort((u,v)=>(v[1]-v[0])-(u[1]-u[0]));const sg=segs[0];if(!sg||sg[1]-sg[0]<120)continue;
  const L=Math.min(sg[1]-sg[0],210),mid=(sg[0]+sg[1])/2,A=mid-L/2,B=mid+L/2;
  const lake=W.feat.some(f=>f.k==='lake'&&f.s1+45>A&&f.s0-45<B);
  const pm=tpos(mid,{}),camS=((-pm.tz)*CAMH[0]+pm.tx*CAMH[1])>0?1:-1;
  /* raio da curva do lado de dentro limita o afastamento */
  const maxD=sd=>{let r=1e9;for(let q=A;q<=B;q+=2){const cu=TCU[Math.min(TN,q/TDS|0)];if(cu*sd>0)r=Math.min(r,1/Math.abs(cu))}return Math.min(L*.12,24,r*.5)};
  /* lado da câmera de preferência; afastamento máximo que a curva permite */
  let dd=null;for(const sd of lake?[-camS]:[camS,-camS]){const D=Math.min(24,maxD(sd));if(D<11)continue;const q=mkDet(n,A,B,L,sd,D);if(q.k>.86&&q.k<1.2){dd=q;break}}
  W.det[n]=dd}}
/* posição no trilho a "dist" metros atrás de s, medida ao longo do caminho que o trem faz (desvio incluso) */
function sBack(s,dist){const d=W.dOn;if(!d)return s-dist;const sig=x=>x<=d.A?x:x>=d.B?x+(d.L*d.k-d.L):d.A+(x-d.A)*d.k;
 const g=sig(s)-dist,Ld=d.L*d.k;return g<=d.A?g:g>=d.A+Ld?g-(Ld-d.L):d.A+(g-d.A)/d.k}
function mkDet(n,A,B,L,side,D){
  const off=u=>D*sstep(0,.36,u)*(1-sstep(.64,1,u));
  const M0=Math.ceil(L),raw=[],cum=[0];for(let j=0;j<=M0;j++){const u=j/M0,p=tpos(A+L*u,{}),o=side*off(u);raw.push([p.x-p.tz*o,p.z+p.tx*o,p.y,Math.abs(o)]);if(j)cum.push(cum[j-1]+Math.hypot(raw[j][0]-raw[j-1][0],raw[j][1]-raw[j-1][1]))}
  const Ld=cum[M0],N=Math.ceil(L/TDS),X=new Float32Array(N+1),Z=new Float32Array(N+1),Y=new Float32Array(N+1),O=new Float32Array(N+1),AX=new Float32Array(N+1),AZ=new Float32Array(N+1);
  let r=0;for(let j=0;j<=N;j++){const l=Ld*j/N;while(r<M0-1&&cum[r+1]<l)r++;const t=clamp((l-cum[r])/((cum[r+1]-cum[r])||1),0,1),p=raw[r],q=raw[r+1];
   X[j]=p[0]+(q[0]-p[0])*t;Z[j]=p[1]+(q[1]-p[1])*t;Y[j]=p[2]+(q[2]-p[2])*t;O[j]=p[3]+(q[3]-p[3])*t}
  for(let j=0;j<=N;j++){const i0=Math.max(0,j-6),i1=Math.min(N,j+6);const dx=X[i1]-X[i0],dz=Z[i1]-Z[i0],l=Math.hypot(dx,dz)||1;AX[j]=dx/l;AZ[j]=dz/l}
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let j=0;j<=N;j++){x0=Math.min(x0,X[j]);x1=Math.max(x1,X[j]);z0=Math.min(z0,Z[j]);z1=Math.max(z1,Z[j])}
  return{n,A,B,L,N,k:Ld/L,X,Z,Y,O,AX,AZ,side,D,bb:[x0,x1,z0,z1]}}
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
  const bal=ribbon(d.A,d.B,1,[[-2.2,-.52],[-1.55,-.005],[1.55,-.005],[2.2,-.52]],(s,k,r)=>{const g=bmix(bioAt(s),B=>B.grav),j=.8+hash2(r,k)*.16;return[g[0]*j*.92,g[1]*j*.9,g[2]*j*.88]},pf);
  const bm=new THREE.Mesh(bal,MAT.vc);bm.receiveShadow=true;root.add(bm);
  for(const c of[-.72,.72]){const rg=ribbon(d.A,d.B,1,[[c-.08,.2],[c-.08,.37],[c+.08,.37],[c+.08,.2]],(s,k)=>k===1?rustT:rust,pf);const rm=new THREE.Mesh(rg,MAT.vc);rm.castShadow=true;rm.receiveShadow=true;root.add(rm)}
  const ss=[];for(let s=d.A+.4;s<d.B;s+=1.25){const j=Math.round((s-d.A)/d.L*d.N);if(d.O[j]>1.6)ss.push(s)}
  const im=new THREE.InstancedMesh(DECO.sleeper,MAT.white,ss.length);const q={};
  ss.forEach((s,k)=>{const p=dpos(d,s,q);_m4.compose(_v.set(p.x,p.y+.1,p.z),_q.setFromAxisAngle(_v2.set(0,1,0),Math.atan2(p.tx,p.tz)+R(-.12,.12)),_s.set(R(.92,1.02),1,1));im.setMatrixAt(k,_m4);
   _c.set(BIOMES[bmain(bioAt(s))].sleeper).multiplyScalar(R(.6,.9));im.setColorAt(k,_c)});im.receiveShadow=true;root.add(im);
  /* placa de caveira e alavanca de troca na bifurcação */
  for(const [s,fin] of[[d.A,0],[d.B,1]]){const p=tpos(s+(fin?6:-6),{}),l=d.side*-3.4,x=p.x-p.tz*l,z=p.z+p.tx*l,ry=Math.atan2(-p.tz,p.tx);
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
function nearIdx(x,z,hint=-1){
 let bi=-1,best=1e18;
 if(hint>=0){const a=Math.max(0,hint-48),b=Math.min(TN,hint+48);
  for(let i=a;i<=b;i+=2){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<best){best=d;bi=i}}
  if((bi<=a+1&&a>0)||(bi>=b-1&&b<TN))bi=-1}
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
 lava:()=>liqPatch(new THREE.MeshBasicMaterial({color:0xff6a1a}),
  `float n=vn2(p*.09+vec2(t*.03,t*.02))*.55+vn2(p*.27-vec2(t*.05,-t*.04))*.3+vn2(p*.8+t*.1)*.15;
  vec3 col=mix(vec3(1.,.9,.45),vec3(1.,.42,.08),smoothstep(.33,.52,n));col=mix(col,vec3(.24,.07,.05),smoothstep(.6,.72,n));col*=.88+.2*sin(t*1.7+n*12.);gl_FragColor.rgb=col;`)};
const AON=[[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,1],[1,-1],[-1,-1],[3,0],[-3,0],[0,3],[0,-3]];
function buildTerrain(root){
 let minX=1e9,maxX=-1e9,minZ=1e9,maxZ=-1e9;for(let i=0;i<=TN;i+=4){minX=Math.min(minX,TX[i]);maxX=Math.max(maxX,TX[i]);minZ=Math.min(minZ,TZ[i]);maxZ=Math.max(maxZ,TZ[i])}
 const MG=100;GX0=minX-MG;GZ0=minZ-MG;GW=Math.ceil((maxX-minX+2*MG)/GS)+1;GH=Math.ceil((maxZ-minZ+2*MG)/GS)+1;
 const N=GW*GH;HG=new Float32Array(N);const DG=new Float32Array(N),BG=new Float32Array(N),NG=new Float32Array(N),IG=new Int32Array(N);
 const so=W.world.seed%97;_fso=so;let hint=-1;
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i,x=GX0+i*GS,z=GZ0+j*GS;const bi=nearIdx(x,z,hint);hint=bi;
  const d=_nd,b=bioAt(bi*TDS);IG[k]=bi;DG[k]=d;
  const cs=d>.01?((x-TX[bi])*CAMH[0]+(z-TZ[bi])*CAMH[1])/d:0;const wf=lerp(1,.3,sstep(-.15,.45,cs));
  const n=fbm(x*.018+so,z*.018,4),n2=fbm(x*.07+31,z*.07-17+so,2);NG[k]=n2;
  let h=bnum(b,B=>B.h(n,n2,d,wf));h=Math.max(h,bnum(b,B=>B.minH));
  if(W.world.liquid==='lava'&&b.snow>.01)h=Math.max(h,lerp(h,WATERY+.5,b.snow));
  const s0=bi*TDS,wl=featW(s0,'lake');if(wl>0){const lk=wl*sstep(.1,.45,cs)*sstep(4,8.5,d)*(1-sstep(55,75,d));if(lk>0)h=lerp(h,WATERY-1.6+n2*.5+n*.4,lk)}
  let bed=TY[bi]-.32;h=lerp(bed,h,sstep(3.2,11,d));if(detDist(x,z)<12){const b2=_dy-.32;h=lerp(b2,h,sstep(3.2,11,_dd));if(_dd<d){bed=b2;DG[k]=_dd}}
  if(b.mine>.01)h=Math.max(h,lerp(h,WATERY+.45,b.mine));
  const g=featW(s0+n2*4,'gorge');if(g>0){const fl=WATERY-1.4+n2*.4,wall=sstep(0,1,g);h=lerp(h,Math.max(fl,h-14),wall);if(g>.98&&d<3.2)h=fl}
  HG[k]=h;BG[k]=bed}
 const VC=new Float32Array(N*3);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i,h=HG[k],d=DG[k],b=bioAt(IG[k]*TDS),n2=NG[k],bed=BG[k];
  const sl=Math.max(Math.abs(HG[Math.min(k+1,N-1)]-HG[Math.max(k-1,0)]),Math.abs(HG[Math.min(k+GW,N-1)]-HG[Math.max(k-GW,0)]))/(2*GS);
  const hr=hash2(i,j);let c=bmix(b,B=>B.col(h,bed,sl,n2,hr));
  {let av=0;for(const[di,dj]of AON){av+=HG[clamp(j+dj,0,GH-1)*GW+clamp(i+di,0,GW-1)]}av/=AON.length;const ao=1-clamp((av-h)*.09,0,.32);c=[c[0]*ao,c[1]*ao,c[2]*ao]}if(b.prairie>.05&&h>WATERY+.2){const fx=GX0+i*GS,fz=GZ0+j*GS;c=mix3(c,TC.gF,sstep(.04,.34,forestN(fx,fz))*.5*b.prairie)}c=mix3(bmix(b,B=>B.grav),c,sstep(3.2,5.5,d));VC[k*3]=c[0];VC[k*3+1]=c[1];VC[k*3+2]=c[2]}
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
  const bal=ribbon(sA,sB,1,[[-2.3,-.5],[-1.6,.02],[1.6,.02],[2.3,-.5]],(s,k,r)=>{const g=bmix(bioAt(s),B=>B.grav),j=.86+hash2(r,k)*.16;return[g[0]*j,g[1]*j,g[2]*j]});
  const bm=new THREE.Mesh(bal,MAT.vc);bm.receiveShadow=true;ch.g.add(bm);
  for(const c of[-.72,.72]){const rg=ribbon(sA,sB,1,[[c-.08,.2],[c-.08,.38],[c+.08,.38],[c+.08,.2]],(s,k)=>k===1?steelT:steel);const rm=new THREE.Mesh(rg,MAT.vc);rm.castShadow=true;rm.receiveShadow=true;ch.g.add(rm)}
  const n=Math.floor((sB-sA)/1.1);const im=new THREE.InstancedMesh(DECO.sleeper,MAT.white,n);
  for(let k=0;k<n;k++){const s=sA+k*1.1+.3,p=tpos(s,{});_m4.compose(_v.set(p.x,p.y+.11,p.z),_q.setFromAxisAngle(_v2.set(0,1,0),Math.atan2(p.tx,p.tz)+R(-.04,.04)),_s.set(1,1,1));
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
 DECO.sleeper=BOX(2.5,.18,.42);{const g=new THREE.PlaneGeometry(2.4,2.4);g.rotateX(-Math.PI/2);DECO.aoblob=g;g.userData.keep=1}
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
   nearIdx(x,z,p.i);if(_nd<(tall?8.5:5.6))return false;if(detDist(x,z,10)<(tall?7:4.6))return false;
   if(tall){const cs=((x-TX[_nidx])*CAMH[0]+(z-TZ[_nidx])*CAMH[1])/(_nd||1);if(cs>.2&&_nd<17)return false}return true};
  /* espalhados */
  const tries=(ch.sB-ch.sA)*150/12|0;
  for(let k=0;k<tries;k++){const s=rnd(ch.sA,ch.sB),side=rnd()<.5?-1:1,u=side*rnd(5,78);const p=tpos(s,{});const x=p.x-p.tz*u,z=p.z+p.tx*u;
   const bk=bpick(bioAt(s)),B=BIOMES[bk];let r=rnd(),t=null;for(const q in B.deco){r-=B.deco[q];if(r<=0){t=q;break}}if(!t)continue;
   if(!okAt(s,u,x,z,p,TALL[t])){if(!stb&&TALL[t]&&_nd>5.6&&(bk==='prairie'||bk==='snow'))t=bk==='snow'?'sbush':'bush';else continue}
   const h=heightAt(x,z);
   if(h<WATERY+.25&&bk!=='mine'){if(bk==='prairie'&&h<WATERY-.5&&rnd()<.5)add('lily',x,WATERY+.03,z,rnd(0,TAU),rnd(.7,1.2),null);else if(bk==='prairie'&&h>WATERY-.35&&rnd()<.6)add('reeds',x,h-.05,z,rnd(0,TAU),rnd(.8,1.2),null);continue}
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
    nearIdx(x,z,p.i);if(_nd<3.4||detDist(x,z,6)<3.4)continue;let near=false;for(const st of W.st)if(Math.abs(s-st+6)<12&&Math.abs(u)<7)near=true;if(near)continue;
    const h=heightAt(x,z);if(h<WATERY+.2)continue;const t=pr>ca?(dn>.28&&rnd()<.35?pick(['flowers1','flowers2','flowers3']):'tgrass'):'dgrass';add(t,x,h-.04,z,rnd(0,TAU),rnd(.75,1.25),null)}}
  for(let s=Math.ceil(ch.sA/11)*11;s<ch.sB;s+=11){if(bioAt(s).mine<.6)continue;let nearSt=W.det.some(d=>d&&s>d.A-6&&s<d.B+6);for(const st of W.st)if(Math.abs(s-st+6)<14)nearSt=true;if(nearSt)continue;const p=tpos(s,{});
   const ry=Math.atan2(-p.tz,p.tx);add('frame',p.x,p.y-.3,p.z,ry,1,null);add('lantern',p.x+(-p.tz)*2.2,p.y+3.3,p.z+p.tx*2.2,ry,1,null);const hs=halo(2.6);hs.position.set(p.x+(-p.tz)*2.2,p.y+3.3,p.z+p.tx*2.2);W.root.add(hs)}
  }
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
function stationSide(s){const p=tpos(s,{});const nx=-p.tz,nz=p.tx;return(nx*CAMH[0]+nz*CAMH[1])>0?-1:1}
function buildStations(root){
 const wd=W.world,snowy=wd.liquid==='ice',hot=wd.liquid==='lava';
 W.st.forEach((s,i)=>{const p=tpos(s-6,{});const g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=Math.atan2(-p.tz,p.tx);root.add(g);
  const sd=stationSide(s-6),Z=v=>v*sd;const fin=i===W.st.length-1,start=i===0;
  const tun=(start&&wd.stK!=='town')||(fin&&wd.finK==='tunnel'),isTown=(fin&&wd.finK!=='tunnel')||(start&&wd.stK==='town'),TX0=start?1:-1;
  const parts=[P(BOX(17,.9,3.6),hot?'#5a5052':'#b9b2a6',0,.45,Z(3.75)),P(BOX(17,.08,.25),'#ffd23f',0,.92,Z(2.1)),P(BOX(17.2,.2,3.8),'#8a6a4f',0,.06,Z(3.75))];
  const post=hot?'#3e3230':'#7a5232';
  for(const x of[-7,-2.3,2.3,7])parts.push(P(BOX(.28,3.2,.28),post,x,2.5,Z(5.1)),P(BOX(.24,3.2,.24),post,x,2.5,Z(2.6)));
  const roofCol=['#d24b3c','#2f7fb8','#e0962f','#5a9f4a','#7b5cc4','#d24b3c'][i%6];
  parts.push(P(BOX(17.6,.22,3.6),roofCol,0,4.15,Z(3.85),Z(.12),0,0),P(BOX(17.8,.12,.3),'#fff1d6',0,3.98,Z(2.05)));
  if(snowy)parts.push(P(BOX(17.4,.16,3.3),'#f4f9fc',0,4.32,Z(3.85),Z(.12),0,0));
  for(let k=0;k<4;k++){const x=-6.5+k*1.2;parts.push(P(BOX(.8,.7,.8),'#b07a45',x,1.25,Z(4.6)),P(BOX(.82,.06,.82),'#7a5232',x,1.62,Z(4.6)))}
  parts.push(P(CYL(.38,.38,.9,8),'#9a5a32',5.6,1.35,Z(4.7)),P(CYL(.4,.4,.08,8),'#4a4f58',5.6,1.6,Z(4.7)),P(CYL(.38,.38,.9,8),'#9a5a32',6.4,1.35,Z(4.4)));
  if(!fin){parts.push(P(BOX(.25,4.6,.25),'#6b4a2e',-10,2.3,Z(5.2)),P(BOX(.25,4.6,.25),'#6b4a2e',-11.4,2.3,Z(5.2)),P(BOX(.25,4.6,.25),'#6b4a2e',-10,2.3,Z(6.6)),P(BOX(.25,4.6,.25),'#6b4a2e',-11.4,2.3,Z(6.6)),
   P(CYL(1.1,1.1,1.6,10),'#8a5a34',-10.7,5.3,Z(5.9)),P(CONE(1.25,.8,10),snowy?'#f4f9fc':'#4a4f58',-10.7,6.5,Z(5.9)),P(CYL(1.13,1.13,.12,10),'#3a3f48',-10.7,4.8,Z(5.9)))}
  g.add(mesh(M(parts),MAT.vc,true,true));
  const lamps=[];for(const x of[-8.2,8.2])lamps.push(P(BOX(.36,.42,.36),'#ffe08a',x,3.5,Z(2.6)));g.add(mesh(M(lamps),MAT.glow,false));for(const x of[-8.2,8.2]){const h=halo(3);h.position.set(x,3.5,Z(2.6));g.add(h)}
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.15),new THREE.MeshBasicMaterial({map:textTex(W.names[i])}));
  sign.position.set(0,3.25,Z(5.25));sign.rotation.y=sd>0?Math.PI:0;g.add(sign);W.stationObjs.push({g,i});
  if(isTown){const town=[],win=[];for(let k=0;k<5;k++){const x=-12+k*6+rnd(-1,1),z=Z(10+rnd(0,6));const w=rnd(3.5,4.5);
    town.push(P(BOX(w,2.6,3.2),hot?pick(['#4a4244','#5a5052']):pick(['#f3e3c3','#e8d2b0','#f6efe2']),x,1.3,z),P(CYL(0,w*.75,1.6,4),snowy?'#f4f9fc':hot?'#2a2228':pick(['#c2453a','#2f7fb8','#5a9f4a']),x,3.4,z,0,Math.PI/4,0,1,1,.8),P(BOX(.8,1.3,.1),'#7a5232',x,.65,z-Z(1.62)));for(const wx of[-.3,.3])win.push(P(BOX(.62,.56,.08),'#ffffff',x+wx*w,1.55,z-Z(1.62)))}
   if(fin)town.push(P(BOX(.5,1,2.4),'#c2453a',13.5,.5,0),P(BOX(.6,.3,2.6),'#3a3f48',13.5,1.05,0));g.add(mesh(M(town),MAT.vc,true,true));g.add(new THREE.Mesh(M(win),WINM));
   const ban=[];for(let k=0;k<14;k++)ban.push(P(CONE(.25,.5,3),pick(['#ff5a4a','#ffd23f','#4fb6e0','#7cd05a']),-8+k*1.15,3.75,Z(2.15),Math.PI,0,0));
   if(hot)for(let k=0;k<5;k++)ban.push(P(BOX(.6,.5,.06),'#ffb84a',-12+k*6,1.6,Z(10)-Z(1.62)));g.add(mesh(M(ban),MAT.glow,false))}
  if(tun){const mt=[],rc=snowy?['#8593a6','#97a4b6','#7a879a']:hot?['#3a3436','#4a4244','#2f2a2c']:['#8d877c','#9b9488','#7f796f'];
   const X=v=>v*TX0;for(let k=0;k<8;k++){const zz=rnd(-6,6);mt.push(P(DOD(rnd(2,3.2)),pick(rc),X(-15.5+rnd(-2.5,1)-Math.max(0,-zz*sd)*.4),rnd(-.5,1),zz*(zz*sd<0?.6:1)));if(snowy)mt.push(P(DOD(rnd(1.4,2)),'#f4f9fc',X(-15.5+rnd(-2,1)),rnd(1.6,2.6),zz*.6))}
   mt.push(P(BOX(1,4.6,4.4),'#1a1520',X(-12.4),2,0),P(BOX(.5,4.8,.5),'#7a5232',X(-11.8),2.4,2.3),P(BOX(.5,4.8,.5),'#7a5232',X(-11.8),2.4,-2.3),P(BOX(.6,.6,5.4),'#8a5f38',X(-11.8),4.8,0));
   g.add(mesh(M(mt),MAT.vc,true,true))}})}

/* ---------- montar / desmontar um mundo ---------- */
function disposeWorld(){if(!W.root)return;W.root.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)o.geometry.dispose();if(o.isInstancedMesh&&o.dispose)o.dispose();
 if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(m.map)m.map.dispose();if(!m.userData.keep)m.dispose()}}});
 scene.remove(W.root);W.root=null;W.chunks=[];W.cells=[];W.stationObjs=[]}
async function buildWorld(wi,prog=async()=>{},wd=null){
 disposeWorld();W.wi=wi;W.world=wd||WORLDS[wi];W.key=wd?wd.key:wi;W.root=new THREE.Group();scene.add(W.root);
 await prog(10);genTrack(W.world);genDetours();await prog(20);buildTerrain(W.root);await prog(60);decoGeos();buildTrack(W.root);buildBridges(W.root);buildDetours(W.root);await prog(72);buildDecor();await prog(86);buildStations(W.root);await prog(94)}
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
const discM=()=>1-.04*PU('disc'),tCost=t=>Math.round(TTYPES[t].cost*discM()),upCost=(t,l)=>Math.round(TTYPES[t].cost*(l===1?.95:1.7)*discM());
function buildTurret(type,lvl){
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
 head.add(T.muz);return T}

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
 EG.shell=M([P(ICO(.17,0),'#2b2e35')]);EG.mshell=M([P(ICO(.24,0),'#3a4a2a'),P(CYL(.18,.18,.12,6),BRASS,0,0,0)]);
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
 const rp={prairie:['#9e9a92','#b4afa5','#8a857c'],canyon:['#c77a4c','#d98d5a','#b9693e'],mine:['#5a5276','#675e8a','#4e4670'],snow:['#f4f9fc','#dfe9f2','#8593a6'],lava:['#3a3436','#4a4244','#2f2a2c']};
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
 if(AS.chars[type]){const m=glModel(type);if(type==='mole'){m.mound=mesh(EG.mound,MAT.vc,true);m.root.add(m.mound)}return m}
 if(CHARS[type]){const m=skModel(type);if(type==='mole'){m.mound=mesh(EG.mound,MAT.vc,true);m.root.add(m.mound)}return m}
 const fm=foeModel(type);if(fm)return fm;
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
 const ex=CX+.14,ez=0;
 p.push(P(BOX(.26,.34,.26),'#3a5a8a',ex,FY+.56,ez),P(BOX(.27,.1,.27),'#2f4a72',ex,FY+.42,ez),P(BOX(.2,.12,.2),'#e8e2d6',ex,FY+.78,ez),
  P(SPH(.12,10,7),'#f0bf92',ex,FY+.96,ez),P(BOX(.12,.04,.03),'#6a4030',ex+.1,FY+.92,ez),P(SPH(.025,5,4),'#2a1a10',ex+.11,FY+.99,ez+.05),P(SPH(.025,5,4),'#2a1a10',ex+.11,FY+.99,ez-.05),
  P(CYL(.13,.13,.08,12),'#3a6ab0',ex,FY+1.06,ez),P(CYL(.12,.13,.03,12),'#e8ecf4',ex,FY+1.04,ez),P(BOX(.12,.02,.2),'#2f4a72',ex+.1,FY+1.03,ez),
  P(BOX(.08,.24,.08),'#3a5a8a',ex+.12,FY+.6,ez-.12,0,0,-.9),P(SPH(.045,5,4),'#f0bf92',ex+.24,FY+.5,ez-.14),P(BOX(.05,.08,.05),'#c43c32',ex,FY+.74,ez+.12));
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
 const plat=mesh(M([P(CYL(.5,.55,.08,16),'#3b3f46',0,0,0),P(TOR(.5,.03,4,20),'#c8901a',0,.04,0,Math.PI/2,0,0)]));plat.position.set(K.roofX,K.roofY+.02,0);g.add(plat);
 let t=0,rev=0;function anim(dist,dt){t+=dt;const v=G.v||0,rv=Math.floor(dist/1.35);if(rv!==rev){rev=rv;if(v>.2&&v<9&&G.state==='play'&&Math.random()<.85){const o=cyl[rv&1];o.getWorldPosition(_v);const c=G.cars[0];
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
 const slots=[mkSlot(g,1.05,y1+.13,0),mkSlot(g,-1.05,y1+.13,0)];
 return{g,body,wheels,slots,len:3.8,half:1.9,tail}}

/* ---------- personagens animados ---------- */
function prepChar(k,gltf){const sc=gltf.scene,d=CHD[k];sc.rotation.order='ZYX';sc.rotation.set(d.rx||0,d.ry||0,d.rz||0);if(d.yaw)sc.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),d.yaw));sc.updateMatrixWorld(true);
 const mats=new Map();sc.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;const ms=[].concat(o.material).map(m=>{if(mats.has(m))return mats.get(m);
   const n=new THREE.MeshLambertMaterial({color:m.color.clone(),map:m.map||null,flatShading:!m.map});if(n.map){n.map.encoding=THREE.LinearEncoding;n.map.anisotropy=2}patchMat(n,{rim:1});n.userData.keep=1;mats.set(m,n);return n});
  o.material=ms.length>1?ms:ms[0];o.castShadow=true});
 /* caixa real da pose de repouso (vértices já deformados pelos ossos) */
 const bx=new THREE.Box3(),pv=new THREE.Vector3();sc.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,st=Math.max(1,p.count/600|0);
  if(o.isSkinnedMesh){o.skeleton.update();for(let i=0;i<p.count;i+=st){pv.fromBufferAttribute(p,i);o.boneTransform(i,pv);bx.expandByPoint(pv.applyMatrix4(o.matrixWorld))}}
  else for(let i=0;i<p.count;i+=st){pv.fromBufferAttribute(p,i);bx.expandByPoint(pv.applyMatrix4(o.matrixWorld))}});
 const sz=bx.getSize(new THREE.Vector3());let s=d.h/(sz.y||1);if(d.len)s=d.len/Math.max(sz.x,sz.y,sz.z);
 const clips={};for(const a of gltf.animations)clips[a.name]=a;
 return{scene:sc,s,y0:-bx.min.y*s,cx:-(bx.min.x+bx.max.x)/2*s,cz:-(bx.min.z+bx.max.z)/2*s,clips,d}}
function glModel(type){const C=AS.chars[type],root=new THREE.Group(),body=new THREE.Group();root.rotation.order='YXZ';root.add(body);
 const inst=window.SkeletonUtils.clone(C.scene);inst.scale.setScalar(C.s);inst.position.set(C.cx,C.y0,C.cz);body.add(inst);
 const meshes=[];inst.traverse(o=>{if(o.isMesh){o.userData.mat=o.material;meshes.push(o)}});
 const mixer=new THREE.AnimationMixer(inst),acts={};for(const n in C.clips){acts[n]=mixer.clipAction(C.clips[n]);if(n==='die'||n==='att'||n==='hit'||n==='spawn'){acts[n].setLoop(THREE.LoopOnce);acts[n].clampWhenFinished=true}}
 const gl={mixer,acts,cur:null,lock:0,C};const m={root,body,meshes,gl,cfg:{kind:'gl'},mk:{}};
 const top=new THREE.Object3D();top.position.y=C.d.h*.95;body.add(top);
 if(type==='bomber'){const f=mesh(M([P(CYL(.03,.03,.3,5),'#3a2a1e',0,.15,0),P(ICO(.09,0),'#ffcf4a',0,.32,0)]),MAT.glow,false);f.position.y=C.d.h*.88;body.add(f);m.mk.fuse=f}
 if(type==='shaman'){const o=mesh(M([P(ICO(.14,1),'#7dff9a')]),MAT.glow,false);o.position.set(0,C.d.h*1.05,0);body.add(o);m.mk.orb=o}
 if(type==='king'){const cr=mesh(EG.crown||M([P(CYL(.3,.26,.22,8),'#ffc531')]));cr.position.y=C.d.h*1.0;cr.scale.setScalar(1.3);body.add(cr)}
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
class Beams{
 constructor(scene,max){this.max=max;this.b=[];this.mesh=new THREE.InstancedMesh(BOX(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff}),max);this.mesh.frustumCulled=false;this.mesh.count=0;this.mesh.setColorAt(0,_c.set(1,1,1));scene.add(this.mesh)}
 add(a,b,th,life,col){if(this.b.length>=this.max)this.b.shift();const d=_v.subVectors(b,a),len=d.length();if(len<.01)return;
  const q=new THREE.Quaternion().setFromUnitVectors(V3(1,0,0),d.clone().normalize());this.b.push({p:a.clone().add(b).multiplyScalar(.5),q,len,th,t:0,life,c:new THREE.Color(col)})}
 update(dt){let n=0;for(let i=this.b.length-1;i>=0;i--){const e=this.b[i];e.t+=dt;if(e.t>=e.life){this.b.splice(i,1)}}
  for(const e of this.b){const k=1-e.t/e.life;_m4.compose(e.p,e.q,_s.set(e.len,e.th*k,e.th*k));this.mesh.setMatrixAt(n,_m4);this.mesh.setColorAt(n,e.c);n++}
  this.mesh.count=n;this.mesh.instanceMatrix.needsUpdate=true;if(this.mesh.instanceColor)this.mesh.instanceColor.needsUpdate=true}
}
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
function explosion(x,y,z,r,big){dayFlash(x,y,z,big);if(SFI){softFire(x,y+.4,z,big?9:5,r*.55,big);softSmoke(x,y+.5,z,big?9:5,r*.6,'#5e5650',.7,big?2.2:1.6);if(y-heightAt(x,z)<1.6)scorch(x,z,r*.85)}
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
  this.mat=new THREE.ShaderMaterial({uniforms:{map:{value:tex},uH:{value:800}},transparent:true,depthWrite:false,blending:additive?THREE.AdditiveBlending:THREE.NormalBlending,
   vertexShader:'attribute float size;attribute float alpha;attribute vec3 color;varying vec3 vC;varying float vA;uniform float uH;void main(){vC=color;vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=size*projectionMatrix[1][1]*uH*.5;}',
   fragmentShader:'uniform sampler2D map;varying vec3 vC;varying float vA;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC*t.rgb,t.a*vA);if(gl_FragColor.a<.004)discard;}'});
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
/* ================= clima e ambiente: chuva, neve, cinzas, pólen, raios, vento ================= */
const WX={clear:{petal:.45,cloud:.3,wind:.35},cloudy:{petal:.5,cloud:.42,wind:.55,dark:.12},rain:{rain:.6,cloud:.14,wind:.62,dark:.34,fog:.45},
 storm:{rain:1,cloud:.1,wind:.95,dark:.52,fog:.6,storm:1},dusty:{dust:1,wind:.9,cloud:.14,dark:.06,fog:.35},snow:{snow:.55,wind:.4,cloud:.12,dark:.1,fog:.25},
 blizzard:{snow:1,wind:1,dark:.2,fog:.75},cave:{wind:.06},ash:{ash:1,ember:1,wind:.3,cloud:.16,dark:.04,fog:.1}};
const WXK=['rain','snow','ash','ember','petal','dust','cloud','wind','dark','fog','storm'];
const WXNAME={clear:'Céu limpo',cloudy:'Nublado',rain:'Chuva',storm:'Tempestade',dusty:'Ventania',snow:'Neve',blizzard:'Nevasca',cave:'Subterrâneo',ash:'Chuva de cinzas'};
const WXP={prairie:{clear:.42,cloudy:.25,rain:.21,storm:.12},canyon:{clear:.55,dusty:.45},snow:{snow:.5,blizzard:.25,clear:.25},mine:{cave:1},lava:{ash:1}};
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
 if(G.state==='play'&&G.v>.3){ENV.chug+=G.v*dt;if(ENV.chug>2.3){ENV.chug=0;sfx('chug',0,undefined,undefined,.45+.65*G.v/G.vMax)}}}
function envClear(){for(const q of ENV.tumble)scene.remove(q.m);ENV.tumble=[]}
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
 DAY.lit=lerp(1,.32,night);ENVU.uLit.value=DAY.lit;
 const glow=Math.max(night,b.mine),fl=.92+.08*Math.sin(G.clock*7.3)*Math.sin(G.clock*3.1);
 spot.intensity=Math.max(b.mine*2.3,night*3.4);HALOM.opacity=glow*fl;HALOR.opacity=.25+.75*glow;
 const c=G.cars[0];if(c){c.lamp.getWorldPosition(_v);DAY.hl.position.copy(_v).addScaledVector(CAMDIR,1.6);DAY.lamp.position.set(c.cx-c.fx*2.5,c.cy+3.4,c.cz-c.fz*2.5);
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
 const dk=Math.max(DAY.night,mine*.95,clamp((c.dark-.25)*2.2,0,1)*(1-mine),clamp((c.fog-.5)*2.5,0,1)*.9*(1-mine));
 LT.dark+=(dk-LT.dark)*damp(1.5,dt);const D=LT.dark;ENVU.uTLk.value=D;
 hemi.intensity*=1-.3*D;sun.intensity*=1-.42*D;spot.intensity=0;spot.visible=false;DAY.lamp.intensity=0;if(DAY.hl2)DAY.hl2.visible=false;
 LT.isDark=D>.5&&(G.state==='play'||G.state==='station');
 if(G.state==='play'&&LT.isDark!==LT.wasDark){warn(LT.isDark?'Escureceu: as torres só miram no que a luz alcança':'Clareou: as torres enxergam tudo de novo')}LT.wasDark=G.state==='play'?LT.isDark:LT.wasDark;
 const PL=ENVU.uPL.value;for(const v of PL)v.w=0;
 const L0=G.cars[0];if(!L0||G.state==='title'&&D<.05){LT.meshF.visible=LT.meshB.visible=false;ENVU.uCL.value[0].w=ENVU.uCL.value[1].w=0;return}
 const fl=.95+.05*Math.sin(G.clock*9.1)*Math.sin(G.clock*4.3),R=ltRad();
 G.cars.forEach((c,k)=>{if(k>=PL.length)return;PL[k].set(c.cx+c.nx*(k?.5:0),c.cy+2.5,c.cz+c.nz*(k?.5:0),(k?R:R*.85)*1.25*fl)});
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
function ltBuy(k){const lv=k==='far'?ltFar():ltLamp(),T=LTS[k];if(lv>=3)return false;if(!spend(T.cost[lv]))return false;if(k==='far')G.lf=lv+1;else G.ll=lv+1;ltDress();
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
 coin:{n:3,v:.15,rv:.18,mx:4,dur:.6,f:o=>{const k=R(1,1.04);T(o,{f:1975*k,a:.001,d:.06,v:.6,fm:3.01,fmi:.25,fmd:.04});T(o,{t:.065,f:2637*k,a:.001,d:.2,v:.7,fm:3.01,fmi:.2,fmd:.08});T(o,{t:.065,f:5274*k,a:.001,d:.05,v:.12})}},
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
  AU.master=c.createGain();AU.master.gain.value=AU.on?.9:0;AU.master.connect(c.destination);
  const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=10;comp.ratio.value=3.5;comp.attack.value=.003;comp.release.value=.2;comp.connect(AU.master);
  const len=SRT*2.6|0,ir=c.createBuffer(2,len,SRT);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch),lp=new BQ('lp',6000);for(let i=0;i<len;i++){const t=i/len;d[i]=lp.p(Math.random()*2-1)*Math.pow(1-t,3.2)*(i<SRT*.01?i/(SRT*.01):1)}}
  AU.rev=c.createConvolver();AU.rev.buffer=ir;const rvo=c.createGain();rvo.gain.value=.6;AU.rev.connect(rvo).connect(comp);
  AU.sfxG=c.createGain();AU.sfxG.gain.value=AU.vol.s;AU.sfxG.connect(comp);
  AU.ambG=c.createGain();AU.ambG.gain.value=AU.vol.s*.85;AU.ambG.connect(comp);const as=c.createGain();as.gain.value=.12;AU.ambG.connect(as).connect(AU.rev);
  AU.musG=c.createGain();AU.musG.gain.value=AU.vol.m*.55;AU.musG.connect(comp);const ms=c.createGain();ms.gain.value=.32;AU.musG.connect(ms).connect(AU.rev);
  AU.flameG=c.createGain();AU.flameG.gain.value=0;AU.flameG.connect(AU.sfxG);
  musInit();auRender();smpLoadAll();setTimeout(realFxLoad,200)}catch(e){console.warn(e);AU.ctx=null}}
/* renderiza tudo aos poucos, sem travar o jogo */
function auRender(){const q=['click','tab','coin','gun','pop','clack','chug','hit','buy','deny','bell','whistle',...Object.keys(SD)].filter((v,i,a)=>a.indexOf(v)===i);
 const jobs=[...['kick','snare','hat','ohat','shaker','sleigh','block','block2','tom','taiko','brush','clap','crash'].map(k=>()=>{DRB[k]=mkBuf([fin(DRUM[k](),.9)])}),
  ...q.flatMap(k=>{const d=SD[k],L=[];return[...Array(d.n)].map((_,i)=>()=>{const o=nbuf(d.dur);d.f(o);L.push(mkBuf([fin(o)]));if(L.length===d.n&&!d.real)AU.B[k]=L})}),
  ...Object.keys(AMB).map(k=>()=>{const b=mkBuf([AMB[k](),AMB[k]()]);const c=AU.ctx,s=c.createBufferSource(),g=k==='flame'?AU.flameG:c.createGain();s.buffer=b;s.loop=true;
   if(k!=='flame'){g.gain.value=0;g.connect(AU.ambG);AU.amb[k]=g}s.connect(g);s.start(c.currentTime+R(0,.1))})];
 let i=0;const step=()=>{const t0=performance.now();while(i<jobs.length&&performance.now()-t0<12){try{jobs[i]()}catch(e){console.warn(e)}i++}if(i<jobs.length)setTimeout(step,0)};step()}
function auMute(on){AU.on=on;if(AU.master)AU.master.gain.setTargetAtTime(on?.9:0,AU.ctx.currentTime,.05)}
function auVol(m,s){AU.vol.m=m;AU.vol.s=s;if(AU.ctx){const t=AU.ctx.currentTime;AU.musG.gain.setTargetAtTime(m*.55,t,.05);AU.sfxG.gain.setTargetAtTime(s,t,.05);AU.ambG.gain.setTargetAtTime(s*.85,t,.05)}}
/* níveis de ambiente (0..1), chamados a cada quadro */
function auAmb(lv){if(!AU.ctx)return;const t=AU.ctx.currentTime;for(const k in lv){const g=AU.amb[k];if(!g)continue;const v=clamp(lv[k],0,1)*AMBV[k];if(Math.abs((AU.ambLv[k]??-1)-v)<.004)continue;AU.ambLv[k]=v;g.gain.setTargetAtTime(v,t,.35)}}
const _ap=new THREE.Vector3();
/* camadas de percussão real por cima de alguns efeitos */
const SFXL={boom:[['timp',.5,.75],['crash',.1,.8]],cannon:[['tomf',.4,.7]],mortar:[['timph',.4,.85]],slam:[['taiko',.7,.7]],crumble:[['tomf',.35,.55]],chest:[['tamb',.3,1]],repair:[['cowb',.12,1.5]],clank:[['stick',.2,.8]]};
function sfx(n,thr=0,x,z,vol=1){if(!AU.ctx||!AU.on)return;const L=AU.B[n],d=SD[n];if(!L||!d)return;const c=AU.ctx,now=c.currentTime;
 if(thr&&AU.last[n]&&now-AU.last[n]<thr)return;if((AU.voices[n]||0)>=d.mx)return;AU.last[n]=now;
 let vm=1,pan=0;if(x!==undefined&&camera){_ap.set(x,G.focus.y,z).project(camera);pan=clamp(_ap.x*.7,-.8,.8);const off=Math.max(Math.abs(_ap.x),Math.abs(_ap.y));vm=off>1.05?Math.max(.2,1-(off-1.05)*1.3):1}
 let vi=Math.random()*L.length|0;if(L.length>1&&vi===AU.lastV[n])vi=(vi+1)%L.length;AU.lastV[n]=vi;
 const s=c.createBufferSource(),g=c.createGain();s.buffer=L[vi];s.playbackRate.value=1+R(-.045,.045);g.gain.value=d.v*vol*vm;s.connect(g);let out=g;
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
async function smpLoadAll(){if(SMP.q)return;SMP.q=true;const S=SONGS[MUS.song],first=['drums','bass',...Object.values(S.real).flatMap(v=>typeof v==='string'?[v]:Object.values(v))];
 const all=[...first,...Object.keys(SMPM)].filter((v,i,a)=>a.indexOf(v)===i&&SMPM[v]);for(const k of all)await smpGet(k)}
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
const SCALES={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],hmin:[0,2,3,5,7,8,11]};
function mel(str){const tk=str.replace(/\|/g,' ').trim().split(/\s+/),ev=[];tk.forEach((x,i)=>{if(x==='-'){if(ev.length&&ev[ev.length-1].open)ev[ev.length-1].len++}else if(x==='.'){if(ev.length)ev[ev.length-1].open=false}else ev.push({at:i,d:+x,len:1,open:true})});return ev}
const SONGS=[
 {name:'Vale Dourado',root:55,scale:'maj',bpm:112,prog:[0,4,5,3,0,3,4,0],pad:'warm',real:{arp:'gtr',lead:{calm:'hrm',action:'vln'},pad:'str'},arpI:{calm:'banjo',action:'banjo'},lead:{calm:'whistle',action:'fiddle'},
  bass:{calm:'R.......5.......',action:'R...5...R...5.5.',boss:'R.R.5.5.R.R.5.A.'},
  arp:{calm:'0.3.1.3.0.3.1.4.',action:'0130130130130134'},
  dr:{calm:{shaker:'..o...o...o...o.',kick:'o...............'},action:{kick:'x.......x.......',snare:'....x.......x...',shaker:'x.x.x.x.x.x.x.x.'},boss:{kick:'x.....x.x.....x.',snare:'....x.......x..x',shaker:'xxxxxxxxxxxxxxxx',tom:'............x.x.'}},
  A:mel('4 - 2 4 7 - 6 4 | 6 - 4 1 4 - - . | 5 - 4 2 4 - 2 0 | 3 - 2 1 0 - - .'),B:mel('2 4 7 - 6 7 9 - | 8 - 7 5 7 - 3 - | 6 - 4 6 8 - 6 4 | 7 - - - - - . .')},
 {name:'Desfiladeiro Rubro',root:52,scale:'min',bpm:96,prog:[0,0,6,0,5,6,0,4],pad:'dark',real:{arp:'egt',lead:{calm:'hrm',action:'tpt'},pad:'str'},arpI:{calm:'twang',action:'twang'},lead:{calm:'harm',action:'trumpet'},
  bass:{calm:'R.......R.......',action:'R..R..5.R..R..5.',boss:'R.RR.R5.R.RR.R5O'},
  arp:{calm:'0...2...3...2...',action:'0.2.3.2.0.2.3.2.',boss:'0123012301230125'},
  dr:{calm:{block:'o...o...o...o...',kick:'o.......o.......'},action:{kick:'x.......x.......',block:'x.xxx.xxx.xxx.xx',tom:'......x.......x.',snare:'....x.......x...'},boss:{kick:'x..x..x.x..x..x.',block:'x.xxx.xxx.xxx.xx',tom:'....x.x.....x.xx',snare:'....x.......x...'}},
  A:mel('0 - - 4 7 - - - | 8 7 4 - 7 - - - | 6 - 5 4 3 - 4 - | 0 - - - - - . .'),B:mel('2 - 4 5 7 - 5 4 | 6 - 4 3 4 - - . | 7 - 8 9 7 - 4 - | 4 - 3 - 2 - 1 -')},
 {name:'Picos Gelados',root:50,scale:'min',bpm:84,prog:[0,5,2,6,3,5,4,0],pad:'soft',real:{arp:'harp',lead:{calm:'flt',action:'flt'},pad:'chr'},arpI:{calm:'bell',action:'bell'},lead:{calm:'flute',action:'flute'},
  bass:{calm:'R...............',action:'R.......5.......',boss:'R...R...5...5.R.'},
  arp:{calm:'0...2...4...2...',action:'0.1.2.3.4.3.2.1.',boss:'0123453201234532'},
  dr:{calm:{sleigh:'o.......o.......'},action:{kick:'x.......x.......',brush:'....x.......x...',sleigh:'x.x.x.x.x.x.x.x.'},boss:{kick:'x.....x.x.......',snare:'....x.......x...',sleigh:'xxxxxxxxxxxxxxxx',tom:'............x.x.'}},
  A:mel('4 - - 2 0 - 1 2 | 3 - - 2 1 - - . | 2 - 4 - 5 - 4 2 | 1 - - - -1 - - .'),B:mel('3 - 4 5 7 - 5 4 | 5 - 4 3 2 - - . | 4 - 3 1 4 - - . | 0 - - - - - . .')},
 {name:'Coração da Montanha',root:48,scale:'hmin',bpm:126,prog:[0,5,3,4,0,3,5,4],pad:'evil',real:{arp:'mar',lead:{calm:'flt',action:'brs'},pad:'chr',gtr:'dst'},arpI:{calm:'mallet',action:'mallet'},lead:{calm:'flute',action:'brass'},
  bass:{calm:'R.......R.......',action:'R.R.R.R.R.R.R.R.',boss:'RRRRRRRRRRRRR5R5'},
  arp:{calm:'0..2..4.3..2..1.',action:'0.2.4.2.0.2.4.2.'},gtr:{action:'x.xxx.xxx.x.X...',boss:'xxxxxxxxX.xxX.xx'},
  dr:{calm:{taiko:'o.......o..o....'},action:{taiko:'x..x..x.x..x..x.',kick:'x.x...x.x.x...x.',snare:'....x.......x...',hat:'o.o.o.o.o.o.o.o.'},boss:{taiko:'x..x..x.x..x.xxx',kick:'xxx.x.xxxxx.x.xx',snare:'....x.......x...',hat:'oooooooooooooooo'}},
  A:mel('4 - 7 - 6 - 4 2 | 5 - 4 2 0 - - . | 3 - 5 7 8 - 7 5 | 6 - - 4 6 - - .'),B:mel('7 - 9 - 11 - 9 7 | 10 - 9 8 7 - - . | 9 - 8 7 5 - 7 - | 6 - - - 4 - 6 -')}];
const DRV={kick:.9,snare:.5,brush:.4,hat:.22,ohat:.25,shaker:.22,sleigh:.3,block:.35,block2:.35,tom:.55,taiko:.8,clap:.4,crash:.35};
const MUS={on:false,song:0,mode:'calm',step:0,nextT:0,lay:{},timer:0};
const MODEG={calm:{pad:.85,arp:.7,bass:.6,drum:.7,lead:.55},action:{pad:.6,arp:.8,bass:.95,drum:1,lead:.8},boss:{pad:.6,arp:.85,bass:1,drum:1,lead:.85},off:{pad:0,arp:0,bass:0,drum:0,lead:0}};
function musInit(){const c=AU.ctx;for(const k of['pad','arp','bass','drum','lead']){const g=c.createGain();g.gain.value=0;g.connect(AU.musG);MUS.lay[k]=g}
 MUS.on=true;MUS.nextT=c.currentTime+.3;MUS.timer=setInterval(musTick,25);musApply()}
function musSong(i){if(i===MUS.song&&MUS.on)return;MUS.song=i;MUS.step=0;if(AU.ctx)MUS.nextT=AU.ctx.currentTime+.15}
function musMode(mode){if(MUS.mode===mode)return;MUS.mode=mode;musApply()}
function musApply(){if(!AU.ctx||!MUS.on)return;const G2=MODEG[MUS.mode],t=AU.ctx.currentTime;for(const k in MUS.lay)MUS.lay[k].gain.setTargetAtTime(G2[k],t,MUS.mode==='calm'?1:.4)}
function sdeg(S,d){const sc=SCALES[S.scale],o=Math.floor(d/7),i=((d%7)+7)%7;return S.root+sc[i]+12*o}
function musTick(){const c=AU.ctx;if(!c||c.state!=='running'||!DRB.kick)return;if(MUS.nextT<c.currentTime-.25)MUS.nextT=c.currentTime+.05;
 const S=SONGS[MUS.song],sp=60/(S.bpm*(MUS.mode==='boss'?1.07:1))/4;
 while(MUS.nextT<c.currentTime+.15){musStep(S,MUS.step,MUS.nextT,sp);MUS.nextT+=sp;MUS.step++}}
function musStep(S,step,t,sp){const mode=MUS.mode;if(mode==='off')return;const L=MUS.lay,s=step%16,bar=Math.floor(step/16),bi=bar%8,cyc=Math.floor(bar/8),am=mode==='calm'?'calm':'action',RL=S.real;
 const deg=S.prog[bi],ch=[deg,deg+2,deg+4].map(d=>sdeg(S,d)),ext=[ch[0],ch[1],ch[2],ch[0]+12,ch[1]+12,ch[2]+12];
 if(s===0){const pn=ch.map(m=>m+12);if(SMP.ok[RL.pad])pn.forEach((m,k)=>sN(RL.pad,m,t+k*.012,.12,L.pad,sp*16-.05,.45,[-.35,0,.35][k]));else padC(S.pad,pn,t,sp*16,L.pad)}
 if(s===0&&bi===0&&mode==='boss')sD('crash',t,DRV.crash,L.drum);
 const bp=(S.bass[mode]||S.bass.action)[s];if(bp&&bp!=='.'){let m=ch[0]-12;if(bp==='5')m=ch[2]-12;else if(bp==='O')m=ch[0];else if(bp==='A')m=sdeg(S,S.prog[(bi+1)%8])-13;if(!sN('bass',m,t,.55,L.bass,sp*3.5,.08))play(inote('bass',m),t,.5,L.bass,sp*3.5)}
 const ap=(S.arp[mode]||S.arp[am])[s];if(ap&&ap!=='.'){const inst=S.arpI[am],m=ext[+ap]+12,v=mode==='calm'?.32:.26;if(!sN(RL.arp,m,t,v*1.1,L.arp,RL.arp==='harp'?0:sp*6,.15,-.25))play(inote(inst,m),t,v,L.arp,inst==='bell'?0:sp*6)}
 if(S.gtr&&S.gtr[mode]){const g=S.gtr[mode][s];if(g==='x'){if(!sN('dst',ch[0]-12,t,.26,L.arp,sp*.8,.04,.2))play(inote('chug',ch[0]-12),t,.28,L.arp)}else if(g==='X'){if(!sN('dst',ch[0]-12,t,.28,L.arp,sp*4,.15,.2))play(inote('power',ch[0]-12),t,.24,L.arp,sp*4)}}
 const dr=S.dr[mode]||S.dr.action;for(const k in dr){const ch2=dr[k][s];if(ch2==='x'||ch2==='o')sD(k,t,1.35*DRV[k]*(ch2==='o'?.55:1)*(k==='hat'||k==='shaker'?(s%4===0?1:.7):1),L.drum,1,k==='hat'||k==='shaker'||k==='sleigh'?.2:k==='block'?-.15:0)}
 const leadOn=mode!=='calm'||cyc%2===0;if(leadOn&&s%2===0){const ev=(bi<4?S.A:S.B),e8=(bi%4)*8+s/2;for(const e of ev)if(e.at===e8){const m=sdeg(S,e.d)+12,du=e.len*sp*2*.92,v=mode==='calm'?.11:.13;if(!sN(RL.lead[am],m,t,v*2.1,L.lead,du,.16,.1))leadN(S.lead[am],m,t,du,v,L.lead)}}}
function musStinger(kind){if(!AU.ctx||!AU.on||!DRB.kick)return;const S=SONGS[MUS.song],t=AU.ctx.currentTime+.05,ty=S.lead.action,rl=S.real.lead.action,bus=AU.musG;
 const ld=(m,tt,du,v)=>{if(!sN(rl,m,tt,v*2.1,bus,du,.2))leadN(ty,m,tt,du,v,bus)};
 if(kind==='boss'){[0,.22,.44].forEach((d,k)=>sD(k<2?'taikoh':'taiko',t+d,.9,bus));sD('timp',t+.44,.7,bus);for(const d of[0,4,7])if(!sN('brs',sdeg(S,d),t+.44,.2,bus,1.1,.3))leadN('brass',sdeg(S,d),t+.44,1.1,.07,bus)}
 else if(kind==='win'){[0,2,4,7,4,7,9,11,14].forEach((d,k)=>ld(sdeg(S,d)+12,t+k*.13,k===8?1.1:.12,.11));sD('crash',t+1.04,.4,bus);[0,4,7].forEach((d,k)=>{if(!sN('harp',sdeg(S,d)+24,t+1.04+k*.05,.3,bus))play(inote('bell',sdeg(S,d)+24),t+1.04+k*.05,.3,bus)})}
 else if(kind==='lose'){[4,3,2,0].forEach((d,k)=>ld(sdeg(S,d)+12,t+k*.32,k===3?1.2:.28,.1));sD('timp',t+.96,.7,bus)}}

/* ---------- gravações reais (CC0), substituem os sons sintéticos quando carregam ---------- */
const REALFX={gun:[4,.12],cannon:[4,.36],mortar:[2,.48],boom:[5,.5],hit:[4,.28],clank:[3,.24],coin:[3,.28],buy:[2,.5],chest:[1,.4],crumble:[3,.62],roar:[3,.3],whistle:[1,.2],hiss:[2,.2],
 splash:[4,.48],slam:[2,.55],throw:[3,.22],click:[2,.2],tab:[1,.13],pop:[3,.3],bell:[1,.34],repair:[2,.3],freeze:[2,.4],frost:[2,.22],growl:[3,.3]};
async function realFxLoad(){const c=AU.ctx;if(!c)return;await Promise.all(Object.keys(REALFX).map(async k=>{const[n,v]=REALFX[k],L=[];
 await Promise.all([...Array(n)].map(async(_,i)=>{try{const r=await fetch('snd/fx/'+k+'_'+i+'.mp3');if(!r.ok)return;const ab=await r.arrayBuffer();L.push(await new Promise((ok,no)=>c.decodeAudioData(ab,ok,no)))}catch(e){}}));
 if(L.length&&SD[k]){AU.B[k]=L;SD[k].v=v;SD[k].real=1}}))}
/* ================= jogo ================= */
let scene,camera,renderer,sun,hemi,spot;
const ETYPES={
 goblin:{name:'Esqueleto',hp:28,spd:6.3,dmg:3,rate:1.1,gold:5,r:.45,sc:1,desc:'Rápido e frágil. Sempre vem em bando.'},
 bat:{name:'Morcego',hp:16,spd:8.5,dmg:1.5,rate:.8,gold:3,r:.4,fly:1,sc:1,desc:'Voa. Canhão e morteiro não conseguem acertar.'},
 bomber:{name:'Gosma-bomba',hp:38,spd:5.4,dmg:21,rate:1,gold:7,r:.5,sc:1.05,desc:'Explode quando encosta no carrinho. Derrube de longe!'},
 thrower:{name:'Ciclope',hp:42,spd:5,dmg:5,rate:2.4,gold:8,r:.45,sc:1,far:10.5,desc:'Fica longe e atira pedras.'},
 shield:{name:'Casco-duro',hp:62,spd:4.7,dmg:4,rate:1.3,gold:11,r:.55,sc:1.05,res:{gat:.4},desc:'Carapaça grossa: a metralhadora quase não faz efeito. Use balista, canhão ou fogo.'},
 wolf:{name:'Lobo',hp:34,spd:9.2,dmg:3,rate:.8,gold:6,r:.5,sc:1,desc:'Corre muito e ataca em matilha.'},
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
 ['Bem-vindo ao Vale Dourado! Compre torres e toque em Partir quando estiver pronto.','Na Lagoa Azul, piranhas saltam da água! Torres rápidas dão conta.','Fique de olho nos baús ao lado do trilho: o carrinho pega sozinho.','Pedras no trilho param o carrinho. Dinamite resolve rápido!','Dizem que o Cervo Rei espera no Posto Poeira… Venha preparado.'],
 ['O Desfiladeiro é terra dos Casco-duro. A Balista atravessa carapaças e filas inteiras.','Ciclopes atiram de longe. Torres de longo alcance ajudam.','Na ponte da Garganta Seca só chegam inimigos voadores. Prepare a defesa aérea!','Brutamontes aguentam muito: a Bobina Tesla também atordoa.','Na boca da mina acorda o Cacto Colossal. Leve dinamite!'],
 ['O trem sai da mina direto para a neve. Lobos correm em matilha!','O Pulso gélido congela tudo perto do carrinho por alguns segundos.','Avalanches bloqueiam o trilho. Mantenha a dinamite carregada.','No Passo do Vento há uma ponte alta: dragonetes atacam pelo ar.','O Yeti Ancião chama os lobos. Derrube a matilha rápido.'],
 ['Da Vila Nevada para dentro da montanha: raízes-vivas e morcegos. Fogo e Tesla funcionam bem.','O Morteiro acerta de muito longe, mas não acerta quem voa.','Diabretes são imunes a fogo! Troque o lança-chamas por outra torre.','A Ponte de Basalto cruza um rio de lava. Dragonetes rondam lá.','O Dragão de Magma guarda a Forja Antiga. É agora ou nunca!']];
const TOOLS={
 dyn:{name:'Dinamite',desc:'Lance no chão. Recarrega sozinha.',cost:[110,180]},
 rep:{name:'Kit de reparo',desc:'Conserta o carrinho no meio da viagem.',cost:[110,160],cd:[40,32],heal:[.2,.3]},
 ovr:{name:'Sobrecarga',desc:'Todas as torres atiram 80% mais rápido por alguns segundos.',cost:[130,190],cd:[45,36],dur:[6,8]},
 frz:{name:'Pulso gélido',desc:'Congela os inimigos perto do carrinho.',cost:[150,210],cd:[40,32],dur:[2.5,3.5]},
 air:{name:'Bombardeio',desc:'Uma chuva de bombas cai sobre os inimigos.',cost:[170,240],cd:[50,40],n:[7,10],dmg:[90,130]}};
const TOOLK=['dyn','rep','ovr','frz','air'];
const availT=wi=>WORLDS.slice(0,wi+1).flatMap(w=>w.unlockT),availK=wi=>WORLDS.slice(0,wi+1).flatMap(w=>w.unlockK);
const unlockWT=t=>WORLDS.findIndex(w=>w.unlockT.includes(t)),unlockWK=k=>WORLDS.findIndex(w=>w.unlockK.includes(k));
const DYN_RANGE=24,DYN_RECH=7,NWAVES=5;
const G={state:'loading',wi:0,s:0,v:0,vMax:6.6,ns:1,hp:210,gold:0,armor:0,dynLv:0,dyn:3,dynCd:0,wagons:1,cars:[],slots:[],enemies:[],proj:[],time:0,kills:0,goldTotal:0,
 tl:{rep:0,ovr:0,frz:0,air:0},tcd:{rep:0,ovr:0,frz:0,air:0},tcdMax:{rep:1,ovr:1,frz:1,air:1},ovrT:0,risk:false,riskNext:false,events:[],block:null,
 seen:{},evFired:[],spawnT:0,clock:0,userZoom:1,boss:null,cp:null,zoom:1,zoomT:1,focus:V3(),dist:0,clack:0,smokeT:0,sel:-1,hitT:0,overT:0,camS:0,mouse:{x:0,y:0,in:false},npcs:[]};
const hpMax=()=>Math.round((120+90*G.wagons+45*G.armor)*(1+.08*PU('hp'))),dynMax=()=>3+G.dynLv+PU('dyn'),dynDmg=()=>80*(1+.3*G.dynLv)*(1+.12*PU('dyn'));
const ARMOR_COST=[90,140,200],WAGON_COST=[220,380];
const onDet=()=>!!(W.dOn&&G.state==='play'&&G.s>W.dOn.A-8&&G.s-trainLen()<W.dOn.B+4);
const goldMul=()=>GOLDM[G.wi]*1*(1+.06*PU('loot'))*endGold(),dmgMul=()=>1+(DMGM0[G.wi]-1)*wRamp();

/* ---------- carrinho ---------- */
function rebuildTrain(turrets){
 for(const c of G.cars)scene.remove(c.g);
 G.cars=[AS.ok?kLoco():buildLoco()];for(let k=0;k<G.wagons;k++)G.cars.push(AS.ok?kWagon():buildWagon());
 G.cars.forEach((c,k)=>{c.off=k===0?1.95:5.95+(k-1)*3.85;c.k=k;c.flash=0;c.slots.forEach(s=>s.car=c);scene.add(c.g)});
 G.slots=G.cars.flatMap(c=>c.slots);
 const lc=G.cars[G.cars.length-1];if(lc.tail)lc.tail.visible=true;ltDress();
 (turrets||[]).forEach((t,i)=>{if(t&&G.slots[i])setTurret(G.slots[i],t[0],t[1],t[2])});
 placeTrain(0)}
function setTurret(sl,type,lvl,prio){const keep=prio||(sl.tur&&sl.tur.prio)||'near';if(sl.tur)sl.anchor.remove(sl.tur.model.g);
 if(!type){sl.tur=null;return}const m=buildTurret(type,lvl);sl.anchor.add(m.g);sl.tur={type,lvl,prio:keep,cd:R(0,.3),yawW:sl.car.yaw||0,model:m,target:null,retT:0,rec:0,spin:0}}
const _fa=new THREE.Vector3(),_fb=new THREE.Vector3(),_bx=new THREE.Vector3(),_by=new THREE.Vector3(),_bz=new THREE.Vector3(),_up=new THREE.Vector3(0,1,0),_qr=new THREE.Quaternion();
function placeTrain(dt){
 for(const c of G.cars){const s=sBack(G.s,c.off);const a=tpos(s+1,{}),b=tpos(s-1,{});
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
function trainLen(){return G.cars[G.cars.length-1].off+1.9}
function locoTop(){const c=G.cars[0];return{x:c.cx,y:c.cy+2.4,z:c.cz}}

/* ---------- inimigos ---------- */
const HPB={bg:new THREE.PlaneGeometry(1,.16),fg:new THREE.PlaneGeometry(1,.16).translate(.5,0,0),mb:new THREE.MeshBasicMaterial({color:0x1a1418,depthTest:false,transparent:true,opacity:.75}),mf:new THREE.MeshBasicMaterial({color:0xff5a4a,depthTest:false})};
function enemyHp(d,type){return enemyHp0(d,type)*endHp()}
function enemyHp0(d,type){if(d.boss)return d.hp;if(type==='balloon')return d.hp*(1+.25*G.wi);if(type==='rocks')return d.hp*WHPf()*Math.sqrt(HPMUL[G.ns]);return d.hp*WHPf()*HPMUL[G.ns]}
function spawnEnemy(type,o={}){
 const d=ETYPES[type];if(G.enemies.length>=72&&!d.boss&&!d.stat)return null;
 let side=o.side||(Math.random()<.5?-1:1);const behind=o.behind;
 let s=o.s??clamp(G.s+(behind?-R(24,32):R(30,48))+(o.ds||0),2,TL-2),lat=o.lat??side*(d.boss?17:type==='balloon'?24:R(9,24));
 let p=tpos(s,{}),x=p.x-p.tz*lat,z=p.z+p.tx*lat;
 if(d.swim){let ok=0;for(let t=0;t<16&&!ok;t++){s=clamp(G.s+(behind?-R(4,12):R(6,38)),2,TL-2);lat=(Math.random()<.5?-1:1)*R(7,30);p=tpos(s,{});x=p.x-p.tz*lat;z=p.z+p.tx*lat;if(heightAt(x,z)<WATERY-.7)ok=1}if(!ok)return null}
 else if(!d.fly&&!d.stat&&blockedAt(x,z)){side=-side;lat=-lat;x=p.x-p.tz*lat;z=p.z+p.tx*lat;if(blockedAt(x,z))return null}
 const m=buildEnemyModel(type);m.root.scale.setScalar(d.sc*(type==='goblin'||type==='wolf'?R(.92,1.08):1));scene.add(m.root);
 const ck=d.boss?0:(type==='brute'?(Math.random()*G.cars.length|0):(Math.random()<.35?0:Math.random()*G.cars.length|0));
 const hp=enemyHp(d,type);
 const e={type,d,m,x,y:d.stat?p.y:heightAt(x,z),z,hp,max:hp,state:type==='mole'?'burrow':d.stat?'static':type==='balloon'?'drift':'run',car:ck,side:Math.sign(lat)||1,along:d.boss?0:R(-1.2,1.2),
  slotLat:d.far||(d.fly?.2:.85+d.r+.3),atkT:R(.2,.8),ph:R(0,TAU),face:Math.atan2(-x,-z),flashT:0,stun:0,burn:0,burnT:0,acc:0,accT:0,kx:0,kz:0,vy:0,vx:0,vz:0,dead:false,swing:0,atkN:0,throwT:R(1,2.5),
  slow:0,slowT:0,frz:0,_mk:0,s,t:0};
 if(d.stat){e.face=Math.atan2(p.tx,p.tz);m.root.rotation.y=e.face}
 if(d.swim){e.y=WATERY-.12;e.lp=-1}
 if(type==='balloon'){e.y=heightAt(x,z)+9;e.bs=G.s+16;e.lat0=lat}
 if(d.boss){G.boss=e;showBoss(true,d.name);sfx('roar');musMode('boss');musStinger('boss')}
 if(type==='mole'){m.body.visible=false}
 if(!d.boss&&!o.noElite&&ELITEOK.includes(type)&&Math.random()<eliteChance())makeElite(e);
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
 if(d.fly){const c=G.cars[Math.min(e.car,G.cars.length-1)];const ty=e.state==='att'?c.cy+2.2:Math.max(gh,c.cy-1.5)+3.2;e.y=lerp(e.y,ty+Math.sin(G.clock*5+e.ph)*.3,damp(5,dt))}else e.y=gh;
 m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=lerp(m.root.rotation.y,m.root.rotation.y+angDiff(m.root.rotation.y,e.face),damp(12,dt));
 animEnemy(e,dt,spd);if(e.hurtT>0){e.hurtT-=dt;const k=Math.max(0,e.hurtT/.16);if(m.body&&!m.quad&&!d.fly&&!m.sk)m.body.rotation.x-=.45*k*(d.boss?.4:1);m.root.position.y+=k*k*.12}}
function tposS(e){const i=nearIdx(e.x,e.z,e._hi??-1);e._hi=i;return i*TDS}
function animEnemy(e,dt,spd){const m=e.m,t=e.type,d=e.d;
 const moving=e.state==='run'||e.state==='att'||e.state==='flee';e.ph+=dt*(t==='brute'||t==='king'||t==='yeti'?7:d.boss?5:t==='wolf'?15:t==='salam'?11:t==='spider'?20:12)*(moving?1:.3)*(e.stun>0?0:1)*(1-e.slow*.6);
 if(e.swing>0)e.swing=Math.max(0,e.swing-dt*3);
 if(m.gl){glAnim(e,dt);if(m.mk.fuse&&Math.random()<dt*22){m.mk.fuse.getWorldPosition(_v);PF.emit(_v.x,_v.y+.3,_v.z,R(-1,1),R(1,3),R(-1,1),.25,.08,0,'#ffcf4a',{grav:6})}
  if(m.mk.orb){m.mk.orb.position.y+=Math.sin(G.clock*3)*.002;if(Math.random()<dt*6){m.mk.orb.getWorldPosition(_v);PF.emit(_v.x,_v.y,_v.z,R(-.3,.3),R(.4,1),R(-.3,.3),.6,.07,0,'#7dff9a',{drag:1})}}
  if(t==='mole'&&m.mound.visible){m.mound.rotation.y+=dt*3;m.mound.position.y=Math.sin(e.ph*2)*.05}return}
 if(m.sk){poseSk(e,dt);if(m.mk.fuse&&Math.random()<dt*22){m.mk.fuse.getWorldPosition(_v);PF.emit(_v.x,_v.y,_v.z,R(-1,1),R(1,3),R(-1,1),.25,.08,0,'#ffcf4a',{grav:6})}
  if(m.mk.orb&&Math.random()<dt*6){m.mk.orb.getWorldPosition(_v);PF.emit(_v.x,_v.y,_v.z,R(-.3,.3),R(.4,1),R(-.3,.3),.6,.07,0,'#7dff9a',{drag:1})}
  if(t==='mole'&&m.mound.visible){m.mound.rotation.y+=dt*3;m.mound.position.y=Math.sin(e.ph*2)*.05}return}
 if(foeAnim(e,dt))return;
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
 if(e.type==='thrower'){enemyThrow(e,'rock');return}
 if(d.heal){shamanHeal(e);return}
 if(d.boss){e.wind=1;e.slamT=.65;e.slamCar=c;return}
 hurtTrain(d.dmg*dmgMul()*(e.elite?1.4:1),c);sparks(lerp(e.x,c.cx,.6),c.cy+.8,lerp(e.z,c.cz,.6),3,e.type==='salam'?'#ffb84a':'#fff1c0');if(e.type==='salam'&&Math.random()<.3)sfx('hiss',.5,e.x,e.z)}
function bossSlam(e,c){e.wind=0;e.swing=1;sfx('slam',0,e.x,e.z);const cx=e.x+(c.cx-e.x)*.5,cz=e.z+(c.cz-e.z)*.5;
 const rc={king:'#ffe08a',sgolem:'#ffc48a',yeti:'#dff6ff',golem:'#9ff3ff'}[e.type]||'#ffffff';fxRing(cx,heightAt(cx,cz),cz,6,rc,.6);dust(cx,heightAt(cx,cz),cz,14,e.type==='yeti'?'#eef6ff':'#9aa0aa',5);hurtTrain(e.d.dmg*dmgMul(),c);
 if(e.atkN%4===0)for(let k=0;k<e.d.nsum;k++)spawnEnemy(e.d.summon,{side:e.side})}
function enemyThrow(e,kind){const c=G.cars[Math.min(e.car,G.cars.length-1)];const T=kind==='boulder'?1.2:.9;const ts=sBack(G.s,c.off)+G.v*T;const p=tpos(ts,{});
 const m=mesh(kind==='boulder'?EG.bould[e.d.throwK]:EG.rock);scene.add(m);const y0=e.y+(kind==='boulder'?4*e.d.sc:1.6);
 G.proj.push({kind,m,x0:e.x,y0,z0:e.z,x1:p.x+R(-.4,.4),y1:p.y+RAILY+1,z1:p.z+R(-.4,.4),t:0,T,h:kind==='boulder'?5:2.5,dmg:(kind==='boulder'?20:e.d.dmg)*dmgMul(),hostile:1});sfx('throw',.1,e.x,e.z)}
function bomberBlow(e){const c=G.cars[Math.min(e.car,G.cars.length-1)];explosion(e.x,e.y,e.z,3,false);sfx('boom',0,e.x,e.z);hurtTrain(e.d.dmg*dmgMul(),c);
 for(const o of G.enemies)if(o!==e&&!o.dead&&!o.d.stat&&Math.hypot(o.x-e.x,o.z-e.z)<3)hurtEnemy(o,30);e.dead=true;e.remove=true}
function hurtEnemy(e,dmg,silent,src){if(e.dead||e.state==='burrow'||e.state==='dying')return;
 const res=e.d.res;if(res&&src&&res[src]!==undefined){const r=res[src];if(r===0){if(!silent&&Math.random()<.25)popNum(e.x,e.y+2*e.d.sc,e.z,'imune','small');return}
  dmg*=r;if(src==='gat'&&Math.random()<.2){sparks(e.x,e.y+1,e.z,2,'#ffffff');sfx('clank',.12,e.x,e.z)}}
 if(TTYPES[src])dmg*=1+.05*PU('dmg');if(e.frz>0)dmg*=1.25;e.hp-=dmg;
 if(!silent){e.flashT=.07;e.hurtT=.16;if(dmg>=20)popNum(e.x,e.y+(e.d.boss?5:e.type==='balloon'?2:2*e.d.sc),e.z,Math.round(dmg),dmg>=60?'big':'');else{e.acc+=dmg;if(e.accT<=0)e.accT=.35}}else{e.acc+=dmg;if(e.accT<=0)e.accT=.45}
 if(!e.hpb&&!e.d.boss){const b=new THREE.Group(),bg=new THREE.Mesh(HPB.bg,HPB.mb),fg=new THREE.Mesh(HPB.fg,HPB.mf);fg.position.x=-.5;fg.position.z=.001;bg.renderOrder=fg.renderOrder=10;b.add(bg,fg);b.fg=fg;scene.add(b);e.hpb=b}
 if(e.hpb)e.hpb.fg.scale.x=Math.max(.001,e.hp/e.max);
 if(e.hp<=0)killEnemy(e,src)}
function coinBurst(x,y,z,gold,nmax=6){const n=Math.min(nmax,Math.max(1,Math.round(gold/5)));
 for(let k=0;k<n;k++){const a=R(0,TAU);PC.emit(x,y,z,Math.cos(a)*R(1,3),R(6,9),Math.sin(a)*R(1,3),9,.32,.32,'#ffffff',{home:locoTop,val:gold/n,spin:R(6,12)})}}
function killEnemy(e,src){e.dead=true;e.state='dying';e.dieT=0;e.vy=8;const c=G.cars[0];const dx=e.x-c.cx,dz=e.z-c.cz,l=Math.hypot(dx,dz)||1;e.vx=dx/l*5;e.vz=dz/l*5;
 if(e.hpb){scene.remove(e.hpb);e.hpb=null}e.flashT=0;e.frz=0;setMat(e);
 if(e.type==='balloon'){e.vy=0;sfx('balloon',0,e.x,e.z);sparks(e.x,e.y,e.z,14,'#ffd23f');dropCrate(e.x,e.y-2.5,e.z);return}
 if(e.d.stat){sfx('crumble',0,e.x,e.z);for(let k=0;k<5;k++)dust(e.x+R(-1.5,1.5),e.y,e.z+R(-1.5,1.5),6,'#a9a39a',4);explosion(e.x,e.y,e.z,2.5,false);
  coinBurst(e.x,e.y+1,e.z,e.d.gold*goldMul());if(G.block===e){G.block=null;warn('Caminho livre!')}return}
 G.kills++;PROF.st.kills++;if(src==='dyn')PROF.st.dynK++;sfx('pop',.03,e.x,e.z);dust(e.x,e.y,e.z,e.d.boss?30:6,e.type==='bat'?'#8a6ab8':'#c9b08a',e.d.boss?6:2.5);sparks(e.x,e.y+1,e.z,6,'#ffe08a');
 coinBurst(e.x,e.y+1,e.z,e.d.gold*goldMul()*(e.elite?4:1)*(e.gm||1),e.d.boss?20:e.elite?12:6);if(e.elite){PROF.st.elite++;explosion(e.x,e.y+1,e.z,2,false);popNum(e.x,e.y+3,e.z,'Elite!','big')}
 if(e.d.boss){G.bossKilled=1;G.boss=null;PROF.st.boss++;pepGive(8+2*G.wi,'Chefe derrotado');showBoss(false);explosion(e.x,e.y+3,e.z,5,true);sfx('boom');banner(e.d.name+' caiu!','O caminho até a estação está livre');musMode('action')}}
function collectCoin(v){G.gold+=v;G.goldTotal+=v;sfx('coin',.045);bumpGold()}
function dropCrate(x,y,z){const m=new THREE.Group();m.add(mesh(EG.crate),mesh(EG.chute,MAT.vcd,false));scene.add(m);const p=tpos(G.s+G.v*2.2,{});const tx=lerp(x,p.x,.6),tz=lerp(z,p.z,.6);
 G.proj.push({kind:'crate',m,x0:x,y0:y,z0:z,x1:tx,y1:heightAt(tx,tz)+.4,z1:tz,t:0,T:2.2,h:0})}

/* ---------- dano no carrinho ---------- */
function hurtTrain(dmg,c){if(G.state!=='play')return;dmg=Math.round(dmg);G.hp-=dmg;G.dmgWave=(G.dmgWave||0)+dmg;c=c||G.cars[0];c.flash=.09;popNum(c.cx,c.cy+2.2,c.cz,'-'+dmg,'bad');sfx('hit',.06,c.cx,c.cz);G.hitT=.35;
 if(G.hp<=0){G.hp=0;trainDestroyed()}}

/* ---------- torres ---------- */
const _tw=new THREE.Vector3(),_mw=new THREE.Vector3(),_tg=new THREE.Vector3();
const targetable=e=>!(e.dead||e.state==='burrow'||e.state==='flee'||e.state==='dying');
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
 for(const sl of G.slots){const t=sl.tur;if(!t)continue;if(tfz){if(Math.random()<dt*5){sl.anchor.getWorldPosition(_tw);PF.emit(_tw.x+R(-.4,.4),_tw.y+R(.2,.9),_tw.z+R(-.4,.4),0,R(.2,.8),0,.6,.12,0,'#dff6ff',{drag:2})}continue}const T=TTYPES[t.type],L=T.lv[t.lvl-1],md=t.model;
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
  if(!e||G.state!=='play')continue;
  md.muz.getWorldPosition(_mw);
  if(t.type==='gat'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.spin=1;t.rec=.4;_v2.copy(_tg).add(_v.set(R(-.25,.25),R(-.2,.2),R(-.25,.25)));BM.add(_mw,_v2,.09,.07,'#ffe27a');
   PF.emit(_mw.x,_mw.y,_mw.z,0,0,0,.05,.32,.1,'#fff1a0');hurtEnemy(e,L.dmg,false,'gat');sparks(_v2.x,_v2.y,_v2.z,2);sfx('gun',.045,_tw.x,_tw.z)}
  if(t.type==='can'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.rec=1;const T2=.32+Math.hypot(e.x-_mw.x,e.z-_mw.z)/40;const px=e.x+e.vx*T2,pz=e.z+e.vz*T2;
   const m=mesh(EG.shell);scene.add(m);G.proj.push({kind:'shell',m,x0:_mw.x,y0:_mw.y,z0:_mw.z,x1:px,y1:heightAt(px,pz),z1:pz,t:0,T:T2,h:1.2+T2*2,dmg:L.dmg,splash:L.splash,src:'can'});
   softSmoke(_mw.x,_mw.y,_mw.z,4,.6,'#e8e2d8',.6,1);SFI.emit(_mw.x,_mw.y,_mw.z,0,0,0,.12,1.2,1.8,'#ffd890',.9);PF.emit(_mw.x,_mw.y,_mw.z,0,0,0,.08,.6,.2,'#ffd06a');sfx('cannon',.08,_tw.x,_tw.z)}
  if(t.type==='mor'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.rec=1;const dd=Math.hypot(e.x-_mw.x,e.z-_mw.z),T2=1.05+dd/34;const px=e.x+e.vx*T2*.8,pz=e.z+e.vz*T2*.8;
   const m=mesh(EG.mshell);scene.add(m);G.proj.push({kind:'mshell',m,x0:_mw.x,y0:_mw.y,z0:_mw.z,x1:px,y1:heightAt(px,pz),z1:pz,t:0,T:T2,h:5+dd*.22,dmg:L.dmg,splash:L.splash,src:'mor'});
   softSmoke(_mw.x,_mw.y,_mw.z,6,.7,'#e8e2d8',.65,1.6);SFI.emit(_mw.x,_mw.y,_mw.z,0,0,0,.14,1.4,2,'#ffd890',.9);PF.emit(_mw.x,_mw.y,_mw.z,0,0,0,.1,.7,.2,'#ffd06a');sfx('mortar',.1,_tw.x,_tw.z)}
  if(t.type==='bal'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.rec=.8;const dd=Math.hypot(e.x-_mw.x,e.z-_mw.z),T2=dd/48;_v2.set(e.x+e.vx*T2,_tg.y,e.z+e.vz*T2).sub(_mw).normalize();
   const m=mesh(EG.bolt,MAT.vc,false);scene.add(m);m.position.copy(_mw);m.quaternion.setFromUnitVectors(V3(1,0,0),_v2);
   G.proj.push({kind:'bolt',m,x:_mw.x,y:_mw.y,z:_mw.z,dx:_v2.x,dy:_v2.y,dz:_v2.z,sp:48,dist:0,max:L.range+5,hit:[],pierce:L.pierce,dmg:L.dmg,t:0,T:9});sfx('twang',.08,_tw.x,_tw.z)}
  if(t.type==='tes'&&t.cd<=0){t.cd=1/L.rate;const hit=[e];let last=e;for(let k=1;k<L.chain;k++){let nb=null,nd=5.5;for(const o of G.enemies){if(!targetable(o)||hit.includes(o)||o.d.lowp)continue;const d=Math.hypot(o.x-last.x,o.z-last.z);if(d<nd){nd=d;nb=o}}if(!nb)break;hit.push(nb);last=nb}
   let a=_mw.clone();hit.forEach((h,k)=>{const b=V3(h.x,aimY(h)+.1,h.z);bolt(a,b);hurtEnemy(h,L.dmg*Math.pow(.85,k),false,'tes');if(!h.d.stat)h.stun=Math.max(h.stun,.25);sparks(b.x,b.y,b.z,4,'#9ff8ff');a=b});sfx('zap',.06,_tw.x,_tw.z)}
  if(t.type==='gel'&&t.cd<=0){t.cd=1/L.rate;let any=0;
   for(const o of G.enemies){if(!targetable(o)||o.d.stat||o.d.lowp)continue;const d=Math.hypot(o.x-_tw.x,o.z-_tw.z);if(d>L.range)continue;any=1;o.slow=Math.max(o.slow,o.d.boss?L.slow*.5:L.slow);o.slowT=.8;hurtEnemy(o,L.dmg/L.rate,true,'gel')}
   if(any){fxRing(_tw.x,_tw.y-1.6,_tw.z,L.range,'#cfefff',.55);for(let k=0;k<10;k++){const a=R(0,TAU),r=R(1,L.range);PF.emit(_tw.x+Math.cos(a)*r,_tw.y-1+R(0,1.5),_tw.z+Math.sin(a)*r,0,R(-.5,.5),0,R(.4,.8),R(.08,.14),0,pick(['#ffffff','#dff6ff','#bfeaff']),{drag:1,grav:1})}sfx('frost',.45,_tw.x,_tw.z)}}
  if(t.type==='fla'&&aligned){flame++;const dx=Math.cos(t.yawW),dz=-Math.sin(t.yawW);
   for(const o of G.enemies){if(!targetable(o)||o.d.lowp)continue;const ex=o.x-_tw.x,ez=o.z-_tw.z,d=Math.hypot(ex,ez);if(d>L.range||d<.1)continue;if((ex*dx+ez*dz)/d<.86)continue;hurtEnemy(o,L.dmg*dt*ovr,true,'fla');if(!o.d.fireImm&&!o.d.stat){o.burn=L.burn;o.burnT=2}}
   for(let k=0;k<3;k++){const sp=R(9,13)*L.range/8,a=R(-.22,.22);const vx=(dx*Math.cos(a)-dz*Math.sin(a))*sp,vz=(dz*Math.cos(a)+dx*Math.sin(a))*sp;
    PF.emit(_mw.x,_mw.y,_mw.z,vx+sl.car.fx*G.v,R(-.5,1.5),vz+sl.car.fz*G.v,R(.45,.62),R(.15,.25),R(.5,.8),pick(['#ff6a2a','#ffa53a','#ffd04a','#ff8a3a']),{drag:2.4,grav:-2})}
   if(Math.random()<dt*30){const sp=R(8,11)*L.range/8;SFI.emit(_mw.x,_mw.y,_mw.z,dx*sp+sl.car.fx*G.v,R(.3,1.5),dz*sp+sl.car.fz*G.v,R(.4,.55),.5,2.4,pick(['#ffc060','#ff9a40']),.75,{drag:2.6,grav:-2.5,c2:'#ff3a10',fin:.05})}}
 }
 if(AU.flameG)AU.flameG.gain.value=lerp(AU.flameG.gain.value,flame?Math.min(.35,.18+flame*.06):0,.2)}
function bolt(a,b){const n=7;let p=a.clone();for(let i=1;i<=n;i++){const q=a.clone().lerp(b,i/n);if(i<n)q.add(_v.set(R(-.4,.4),R(-.4,.4),R(-.4,.4)));BM.add(p,q,.11,.14,'#aaf6ff');BM.add(p,q,.04,.14,'#ffffff');p=q}}

/* ---------- projéteis ---------- */
function updProj(dt){for(let i=G.proj.length-1;i>=0;i--){const p=G.proj[i];
 if(p.wait>0){p.wait-=dt;p.m.visible=false;continue}p.m.visible=true;p.t+=dt;
 if(p.kind==='bolt'){const st=p.sp*dt;p.x+=p.dx*st;p.y+=p.dy*st;p.z+=p.dz*st;p.dist+=st;p.m.position.set(p.x,p.y,p.z);
  for(const e of G.enemies){if(!targetable(e)||p.hit.includes(e))continue;if(Math.hypot(e.x-p.x,e.z-p.z)<.75+e.d.r*.8&&Math.abs(aimY(e)-p.y)<2.2+(e.d.boss?2:0)){p.hit.push(e);hurtEnemy(e,p.dmg*Math.pow(.88,p.hit.length-1),false,'bal');sparks(p.x,p.y,p.z,4,'#fff1c0');if(p.hit.length>=p.pierce)break}}
  const gy=heightAt(p.x,p.z);if(p.dist>p.max||p.hit.length>=p.pierce||p.y<gy){if(p.y<gy+.3)dust(p.x,gy,p.z,3);scene.remove(p.m);G.proj.splice(i,1)}continue}
 const f=Math.min(1,p.t/p.T);
 const x=lerp(p.x0,p.x1,f),z=lerp(p.z0,p.z1,f),y=lerp(p.y0,p.y1,f)+4*p.h*f*(1-f);p.m.position.set(x,y,z);
 if(p.kind==='crate'){p.m.rotation.z=Math.sin(p.t*3)*.15}else if(p.kind!=='bomb'){p.m.rotation.x+=dt*8;p.m.rotation.z+=dt*5}
 if(p.kind==='dyn'&&Math.random()<.6)PF.emit(x,y,z,R(-.5,.5),R(0,1),R(-.5,.5),.25,.12,0,pick(['#ffcf4a','#ff8a3a']),{grav:4});
 if((p.kind==='shell'||p.kind==='mshell')&&Math.random()<.5)PL.emit(x,y,z,0,0,0,.35,.14,.3,'#cfc8be');
 if(f>=1){scene.remove(p.m);G.proj.splice(i,1);land(p)}}}
function splashDmg(x,z,r,dmg,src,knock){for(const e of G.enemies){if(!targetable(e)||e.d.fly)continue;const d=Math.hypot(e.x-x,e.z-z);if(d>r+e.d.r)continue;
 hurtEnemy(e,dmg*(1-.45*Math.min(1,d/r)),false,src);if(knock&&!e.dead&&!e.d.boss&&!e.d.stat){const l=d||1;e.state='air';e.kx=(e.x-x)/l*7;e.kz=(e.z-z)/l*7;e.vy=9;e.y+=.1}}}
function land(p){const x=p.x1,z=p.z1,y=p.y1;if(p.kind==='fx')return;
 if(p.kind==='shell'){explosion(x,y,z,p.splash,false);sfx('boom',.07,x,z);splashDmg(x,z,p.splash,p.dmg,p.src)}
 else if(p.kind==='mshell'){explosion(x,y,z,p.splash,true);fxRing(x,y,z,p.splash*1.2,'#ffe2a0',.45);sfx('boom',.07,x,z);splashDmg(x,z,p.splash,p.dmg,p.src)}
 else if(p.kind==='dyn'){explosion(x,y,z,4.5,true);sfx('boom',0,x,z);splashDmg(x,z,4.8,dynDmg(),'dyn',true)}
 else if(p.kind==='bomb'){explosion(x,y,z,4,true);sfx('boom',.05,x,z);splashDmg(x,z,4.2,p.dmg,'air',true)}
 else if(p.kind==='crate'){const g=Math.round(40*goldMul()),h=Math.min(hpMax()-G.hp,Math.round(hpMax()*.08));sfx('chest',0,x,z);sparks(x,y+.5,z,14,'#ffe08a');coinBurst(x,y+.6,z,g,8);
  if(h>0&&G.state==='play'){G.hp+=h;popNum(x,y+2,z,'+'+h+' vida','heal')}popNum(x,y+1.4,z,'+'+g,'big')}
 else{let best=null,bdist=p.kind==='boulder'?3.2:2.4;for(const c of G.cars){const d=Math.hypot(c.cx-x,c.cz-z);if(d<bdist){bdist=d;best=c}}
  if(best){hurtTrain(p.dmg,best);sparks(x,y,z,6,'#fff1c0')}dust(x,y-.5,z,p.kind==='boulder'?10:4,'#9a948a',p.kind==='boulder'?4:2);if(p.kind==='boulder'){fxRing(x,y-.8,z,3,'#ffffff',.4);sfx('slam',.2,x,z)}}}
function throwDyn(px,pz){if(G.state!=='play'||G.dyn<1){if(G.state==='play')sfx('deny',.2);return}
 const L=locoTop();let dx=px-L.x,dz=pz-L.z,d=Math.hypot(dx,dz);if(d>DYN_RANGE){px=L.x+dx/d*DYN_RANGE;pz=L.z+dz/d*DYN_RANGE;d=DYN_RANGE}
 G.dyn--;tutEv('dyn');const T=.5+d/42,m=mesh(EG.dyn);scene.add(m);G.proj.push({kind:'dyn',m,x0:L.x,y0:L.y,z0:L.z,x1:px,y1:heightAt(px,pz)+.1,z1:pz,t:0,T,h:2.5+d*.12});sfx('throw')}
function autoDyn(){if(G.state!=='play')return;let best=null,bd=1e9;const L=locoTop();for(const e of G.enemies){if(!targetable(e)||e.type==='balloon')continue;const d=Math.hypot(e.x-L.x,e.z-L.z)-(e.state==='att'?6:0)-(e.d.stat&&G.v<.5?8:0);if(d<bd&&d<DYN_RANGE){bd=d;best=e}}
 if(best)throwDyn(best.x+best.vx*.5,best.z+best.vz*.5);else sfx('deny',.2)}

/* ---------- ferramentas ---------- */
function useTool(k){if(G.state!=='play'||G.paused)return;if(k==='dyn'){autoDyn();return}
 const lv=G.tl[k];if(!lv||G.tcd[k]>0){sfx('deny',.2);return}
 const T=TOOLS[k],i=lv-1;G.tcd[k]=G.tcdMax[k]=T.cd[i]*(1-.08*PU('tool'));
 if(k==='rep'){const h=Math.min(hpMax()-G.hp,Math.round(hpMax()*T.heal[i]));G.hp+=h;for(const c of G.cars){sparks(c.cx,c.cy+1.2,c.cz,12,'#bff0a8');for(let n=0;n<6;n++)PF.emit(c.cx+R(-1.4,1.4),c.cy+R(.5,1.5),c.cz+R(-1.4,1.4),0,R(1.5,3),0,R(.5,.8),.18,0,'#8ee26f',{drag:1})}
  popNum(G.cars[0].cx,G.cars[0].cy+3,G.cars[0].cz,'+'+h,'heal');sfx('repair')}
 if(k==='ovr'){G.ovrT=T.dur[i];warn('Sobrecarga!');sfx('overdrive')}
 if(k==='frz'){const c=trainCenter(),R0=16;fxRing(c.x,c.y,c.z,R0,'#dff6ff',.8);fxRing(c.x,c.y,c.z,R0*.6,'#bfeaff',.6);fxBall(c.x,c.y+1,c.z,4,'#dff6ff',.35);
  for(let n=0;n<40;n++){const a=R(0,TAU),r=R(2,R0);PF.emit(c.x+Math.cos(a)*r,c.y+R(.2,2),c.z+Math.sin(a)*r,0,R(.5,2),0,R(.6,1.2),R(.1,.2),0,pick(['#ffffff','#dff6ff','#9fdcff']),{drag:1.5})}
  for(const e of G.enemies){if(!targetable(e)||e.d.stat||e.d.lowp)continue;if(Math.hypot(e.x-c.x,e.z-c.z)<R0+e.d.r){e.frz=e.d.boss?T.dur[i]*.4:T.dur[i];e.atkT=Math.max(e.atkT,.5)}}sfx('freeze')}
 if(k==='air'){const c=trainCenter(),n=T.n[i];const ts=G.enemies.filter(e=>targetable(e)&&!e.d.fly&&Math.hypot(e.x-c.x,e.z-c.z)<30).sort((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)-Math.hypot(b.x-c.x,b.z-c.z));
  for(let j=0;j<n;j++){let x,z;if(ts.length){const e=ts[j%ts.length];x=e.x+e.vx*.8+R(-1.2,1.2);z=e.z+e.vz*.8+R(-1.2,1.2)}else{const p=tpos(G.s+R(-10,25),{}),l=R(-14,14);x=p.x-p.tz*l;z=p.z+p.tx*l}
   const y=heightAt(x,z),m=mesh(EG.bomb,MAT.vc,false);scene.add(m);m.visible=false;G.proj.push({kind:'bomb',m,wait:.7+j*.13,x0:x,y0:y+24,z0:z,x1:x,y1:y,z1:z,t:0,T:.6,h:0,dmg:T.dmg[i]})}
  warn('Bombardeio a caminho!');sfx('airstrike')}}

/* ---------- eventos no trilho ---------- */
const ROCKNAME={prairie:'Deslizamento',canyon:'Desabamento',mine:'Desabamento',snow:'Avalanche',lava:'Rochas vulcânicas'};
function genEvents(){const a=W.st[G.ns-1],b=W.st[G.ns],L=b-a,boss=G.ns===NWAVES,ev=[];
 const dt0=G.risk&&W.det[G.ns];if(dt0)W.dOn=dt0;const nC=Math.random()<.4?2:1;for(let k=0;k<nC;k++){let s=a+L*R(.12,.82);if(dt0&&s>dt0.A-10&&s<dt0.B+10)s=s<(dt0.A+dt0.B)/2?dt0.A-25:dt0.B+25;ev.push({kind:'chest',s})}
 if(dt0)ev.push({kind:'chest',s:dt0.A+dt0.L*.7});
 if(!boss&&G.ns>=2)ev.push({kind:Math.random()<.6?'rocks':'ambush',s:a+L*R(.35,.68)});
 if(dt0)ev.push({kind:'ambush',s:dt0.A+dt0.L*R(.2,.3)},{kind:'ambush',s:dt0.A+dt0.L*R(.6,.7)});
 if(Math.random()<.55)ev.push({kind:'balloon',s:a+L*R(.2,.7)});
 for(const e of ev){const f=inFeat(e.s,'gorge',30);if(f)e.s=e.kind==='rocks'?f.s0-45:f.s1+35}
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
  else if(ev.kind==='ambush'){if(G.s>=ev.s){ev.done=1;banner('Emboscada!','Eles vêm de todos os lados');sfx('warn');sfx('roar');const A=AMBUSH[G.wi];
    const lean=e=>{if(e)e.gm=.5};for(let k=0;k<6+G.ns;k++)lean(spawnEnemy(A[k%3],{side:k%2?1:-1,ds:R(-6,10)}));for(let k=0;k<4;k++)lean(spawnEnemy(A[0],{side:k%2?1:-1,behind:true}))}}}}
function clearEvents(){for(const ev of G.events)if(ev.m)scene.remove(ev.m);G.events=[];G.block=null;G.featSt={}}

/* ---------- ondas ---------- */
function updWaves(dt){const wv=WAVESETS[G.wi][G.ns];if(!wv)return;const a=W.st[G.ns-1],b=W.st[G.ns];const f=(G.s-a)/(b-a);if(G.s>b-28)return;
 wv.ev.forEach((ev,k)=>{if(!G.evFired[k]&&f>=ev[0]){G.evFired[k]=1;const side=Math.random()<.5?-1:1;
  if(ev[1]==='ELITE'){const e=spawnEnemy(ev[2],{side,noElite:1});if(e){makeElite(e);warn('Elite: '+ETYPES[ev[2]].name+'!')}return}
  if(ev[1]==='BOSS'){const bt=W.world.boss;banner('Algo enorme se aproxima…',ETYPES[bt].name);spawnEnemy(bt,{side:stationSide(G.s)});return}
  if(ev[1]==='brute'||ev[1]==='bomber'||ev[1]==='shield')warn(ETYPES[ev[1]].name+(ev[2]>1?'s':'')+' à vista!');
  for(let i=0;i<ev[2];i++)spawnEnemy(ev[1],{side,ds:R(-4,4)})}});
 G.spawnT-=dt;if(G.spawnT<=0){const r0=wv.r0??RATE0[G.ns][0],r1=wv.r1??RATE0[G.ns][1];const r=lerp(r0,r1,f)*(onDet()?1.7:1)*endRate()*(1+(WRATE0[G.wi]-1)*wRamp());let t=pickW(wv.mix);
  const n=t==='goblin'||t==='wolf'?2+(Math.random()*(1+G.ns*.5)|0):t==='bat'?3+(Math.random()*3|0):t==='spider'?5+(Math.random()*4|0):t==='vulture'?1+(Math.random()*2|0):1;
  const side=Math.random()<.5?-1:1,behind=(t==='bat'||t==='wolf')&&Math.random()<.4;for(let i=0;i<n;i++)spawnEnemy(t,{side,behind,ds:R(-3,3)});G.spawnT=n/r*R(.7,1.3)}}
function pickW(mix){let s=0;for(const k in mix)s+=mix[k];let r=Math.random()*s;for(const k in mix){r-=mix[k];if(r<=0)return k}return'goblin'}
function wavePreview(wi,ns){const wv=WAVESETS[wi][ns];if(!wv)return[];const set=new Set(Object.keys(wv.mix));for(const f of(WORLDS[wi].feat||[]))if(f.a===ns-1)for(const t of FEATFOES(f.k,wi))set.add(t);for(const ev of wv.ev)set.add(ev[1]==='BOSS'?WORLDS[wi].boss:ev[1]==='ELITE'?ev[2]:ev[1]);return[...set]}

/* ---------- carrinho em movimento ---------- */
function updTrain(dt){
 if(G.state==='play'){let target=W.st[G.ns],isSt=true;if(G.block&&!G.block.dead){const bs=G.block.s-4.4;if(bs<target){target=bs;isSt=false}}
  const rem=target-G.s;const vStop=Math.sqrt(2*2.3*Math.max(0,rem));const vT=Math.min(G.vMax,vStop);
  G.v+=clamp(vT-G.v,-4*dt,1.4*dt);const dk=W.dOn&&G.s>W.dOn.A&&G.s<W.dOn.B?W.dOn.k:1;G.s=Math.min(target,G.s+G.v*dt/dk);
  if(W.dOn){if(!G.detSt&&G.s>W.dOn.A-22){G.detSt=1;warn('Trocando de trilho: atalho perigoso!');sfx('clank')}else if(G.detSt===1&&G.s-trainLen()>W.dOn.B){G.detSt=2;warn('De volta ao trilho principal');sfx('clank')}}if(rem<.06&&G.v<.3){G.s=target;G.v=0;if(isSt)arrive()}
  if(G.dyn<dynMax()){G.dynCd+=dt;if(G.dynCd>=DYN_RECH){G.dynCd=0;G.dyn++}}
  for(const k in G.tcd)if(G.tcd[k]>0)G.tcd[k]=Math.max(0,G.tcd[k]-dt);if(G.ovrT>0)G.ovrT-=dt}
 else if(G.state!=='over')G.v=Math.max(0,G.v-6*dt);
 G.dist+=G.v*dt;G.clack+=G.v*dt;if(G.clack>3.4){G.clack=0;if(G.v>1)sfx('clack')}
 G.smokeT-=dt;if(G.smokeT<=0&&G.cars[0]&&G.state!=='over'){G.smokeT=G.v>.5?.06:.22;G.cars[0].chim.getWorldPosition(_v);SSM.emit(_v.x,_v.y,_v.z,R(-.3,.3)-G.cars[0].fx*G.v*.4,R(1.6,2.6),R(-.3,.3)-G.cars[0].fz*G.v*.4,R(1.6,2.4),R(.55,.75),R(2.2,3.2),pick(['#f6f3ee','#e4e0da','#d4cfc8']),.62,{drag:1.1,grav:-.5,fin:.1})}
 placeTrain(dt)}

/* ---------- salvar, recordes ---------- */
const SAVEK='fimdalinha.v2',RECK='fimdalinha.rec.v2';
function snapshot(){return{lf:G.lf||0,ll:G.ll||0,wi:G.wi,ns:G.ns,gold:Math.round(G.gold),hp:G.hp,armor:G.armor,dynLv:G.dynLv,wagons:G.wagons,turrets:G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl,s.tur.prio]:null),tl:{...G.tl},kills:G.kills,time:G.time,goldTotal:Math.round(G.goldTotal),bossKilled:G.bossKilled||0,end:G.end?{...G.end}:null,pst:G.pst||0}}
function saveCP(){G.cp=snapshot();try{localStorage.setItem(SAVEK,JSON.stringify(G.cp))}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SAVEK));return s&&s.wi>=0&&s.wi<WORLDS.length?s:null}catch(e){return null}}
function loadRec(){try{const r=JSON.parse(localStorage.getItem(RECK));if(r&&Array.isArray(r.w))return r}catch(e){}return{unlocked:1,w:[]}}
function saveRec(r){try{localStorage.setItem(RECK,JSON.stringify(r))}catch(e){}}
function finishRecord(){const hpP=clamp(G.hp/hpMax(),0,1);const stars=1+(hpP>=.4?1:0)+(hpP>=.75?1:0);const score=Math.round(G.kills*10+G.goldTotal+hpP*600+(G.bossKilled?800:0));
 const rec=loadRec(),r=rec.w[G.wi]||{};const res={stars,score,time:G.time,kills:G.kills,hpP,newScore:score>(r.score||0),newStars:stars>(r.stars||0),newTime:!r.time||G.time<r.time,first:!r.done,prev:r};
 rec.w[G.wi]={stars:Math.max(stars,r.stars||0),score:Math.max(score,r.score||0),time:r.time?Math.min(r.time,G.time):G.time,kills:Math.max(G.kills,r.kills||0),done:1};
 rec.unlocked=Math.max(rec.unlocked||1,Math.min(WORLDS.length,G.wi+2));saveRec(rec);G.lastRes=res;return res}

/* ---------- estações ---------- */
function clearWorld(){clearMarks();G.turFrz=0;scorchClear();if(SFI){SFI.p.length=0;SSM.p.length=0}for(const e of G.enemies){scene.remove(e.m.root);if(e.hpb)scene.remove(e.hpb)}G.enemies=[];for(const p of G.proj)scene.remove(p.m);G.proj=[];G.boss=null;showBoss(false);clearEvents();
 if(PF){PF.p.length=0;PL.p.length=0;BM.b.length=0;PC.p.length=0}}
function newCP(wi){return{wi,ns:0,gold:START_GOLD[wi]+35*PU('gold'),hp:null,armor:0,dynLv:0,wagons:1,turrets:[null,['gat',1,'near'],null],tl:{rep:0,ovr:0,frz:0,air:0},lf:0,ll:0,kills:0,time:0,goldTotal:0,bossKilled:0}}
async function startFrom(cp,wi=0){if(!cp){cp=newCP(wi);PROF.st.runs++;profSave()}hideOv();$('title').classList.add('hidden');
 const wd=cp.end?endWorld(cp.end.leg,cp.end.seed):null;if(W.key!==(wd?wd.key:cp.wi))await loadWorld(cp.wi,wd);clearWorld();
 G.end=cp.end?{...cp.end}:null;G.pst=cp.pst||0;G.dmgWave=0;if(cp.ns===0&&(!cp.end||cp.end.leg===0))G.pepRun=0;
 Object.assign(G,{lf:cp.lf||0,ll:cp.ll||0,wi:cp.wi,ns:cp.ns,gold:cp.gold,armor:cp.armor,dynLv:cp.dynLv,wagons:cp.wagons,kills:cp.kills,time:cp.time,goldTotal:cp.goldTotal,bossKilled:cp.bossKilled||0,v:0,seen:{},evFired:[],
  tl:{rep:0,ovr:0,frz:0,air:0,...(cp.tl||{})},tcd:{rep:0,ovr:0,frz:0,air:0},ovrT:0,risk:false,riskNext:false,paused:false,detSt:0});W.dOn=null;
 for(let w=1;w<=cp.ns;w++)for(const t of wavePreview(cp.wi,w))G.seen[t]=1;
 G.s=W.st[cp.ns];envPick(cp.ns,true);rebuildTrain(cp.turrets);G.hp=cp.hp??hpMax();G.dyn=dynMax();G.dynCd=0;G.cp=cp;
 musSong(W.world.music);musMode('calm');
 G.focus.copy(trainCenter());G.state='station';openShop(cp.ns,0,true);hud(true)}
function trainCenter(){const p=tpos(sBack(G.s,trainLen()/2),{});return V3(p.x,p.y,p.z)}
function arrive(){const i=G.ns;
 if(i>(G.pst||0)){G.pst=i;pepGive(3+G.wi)}if(i>0&&!(G.dmgWave>0))achGive('nohit');G.dmgWave=0;
 if(i===W.st.length-1){if(G.end)endLegDone();else victory();return}achCheck();
 envPick(i);
 G.state='station';for(const e of G.enemies){if(!e.dead){e.state='flee';e.fleeT=0;if(e.hpb){scene.remove(e.hpb);e.hpb=null}if(e.m.mound){e.m.mound.visible=false;e.m.body.visible=true}}}
 for(const p of G.proj)scene.remove(p.m);G.proj=[];clearMarks();G.turFrz=0;if(G.boss){G.boss=null;showBoss(false)}clearEvents();G.ovrT=0;
 W.dOn=null;const bonus=Math.round((22+10*i)*goldMul());G.gold+=bonus;G.goldTotal+=bonus;const rep=Math.min(hpMax()-G.hp,Math.round(hpMax()*(.15+.05*PU('rep'))));G.hp+=rep;G.dyn=dynMax();G.risk=false;
 musMode('calm');sfx('bell');setTimeout(()=>{if(G.state==='station')openShop(i,bonus,false,rep)},900)}
function depart(){if(G.state!=='station')return;tutEv('depart');closeShop();saveCP();G.dmgWave=0;G.ns++;G.state='play';G.evFired=[];G.spawnT=2.5;G.sel=-1;G.risk=G.riskNext&&!!W.det[G.ns];G.riskNext=false;W.dOn=null;G.detSt=0;genEvents();
 for(const k in G.tcd)G.tcd[k]=0;musMode('action');
 sfx('whistle');sfx('hiss');banner('Onda '+G.ns+' de '+NWAVES,'Rumo a '+W.names[G.ns]+(G.risk?' · atalho perigoso':''))}
function trainDestroyed(){G.state='over';G.overT=0;if(G.end){G.endRes=endRecord();pepGive(Math.floor(endDist()/250))}achCheck();profSave();musMode('off');musStinger('lose');for(const c of G.cars){setTimeout(()=>{explosion(c.cx,c.cy,c.cz,3.5,true);sfx('boom')},c.k*260)}
 setTimeout(()=>showOver(),1700)}
function victory(){G.state='win';for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}clearEvents();sfx('bell');setTimeout(()=>sfx('whistle'),700);G.fwT=0;musMode('calm');musStinger('win');
 const fr=finishRecord();pepGive(6+4*fr.stars+3*G.wi+(fr.first?10:0));achCheck();try{const s=loadSave();if(s&&s.wi===G.wi)localStorage.removeItem(SAVEK)}catch(e){}setTimeout(showWin,2200)}

/* ---------- câmera e luz ---------- */
const CAMDIR=new THREE.Vector3(-Math.cos(38*Math.PI/180)*Math.SQRT1_2,Math.sin(38*Math.PI/180),Math.cos(38*Math.PI/180)*Math.SQRT1_2);
const SUNOFF=new THREE.Vector3(-18,42,-26);
for(const k of BKEYS){const L=BIOMES[k].light;BIOMES[k].LC={fog:new THREE.Color(L.fog),sky:new THREE.Color(L.sky),gnd:new THREE.Color(L.gnd),sun:new THREE.Color(L.sun)}}
const _cf=new THREE.Color();
function mixL(key,b,out){out.setRGB(0,0,0);for(const k of BKEYS){const w=b[k];if(w<1e-4)continue;const c=BIOMES[k].LC[key];out.r+=c.r*w;out.g+=c.g*w;out.b+=c.b*w}return out}
/* enquadra o trem inteiro na parte da tela que a loja não cobre */
function stationView(tc){_v.set(1,0,0).applyQuaternion(camera.quaternion);_v2.set(0,1,0).applyQuaternion(camera.quaternion);
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const L=trainLen(),q={};let k0=-2,k1=L+.6;
 const sl=!ringE&&(ringI>=0||!shopMini)&&shopTab==='tur'&&G.slots[G.sel];if(sl&&G.cars.length>1){const c=G.cars.find(c=>c.slots.includes(sl));if(c){const h=(c.half||1.9)+1.6;k0=c.off-h;k1=c.off+h}}
 for(let k=k0;k<=k1;k+=.5){const p=tpos(G.s-k,q);for(const h of[-.2,3.3]){const dx=p.x-tc.x,dy=p.y+h-tc.y,dz=p.z-tc.z,a=dx*_v.x+dy*_v.y+dz*_v.z,b=dx*_v2.x+dy*_v2.y+dz*_v2.z;
  if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}}
 const W0=innerWidth,H0=innerHeight;let fx0=0,fx1=W0,fy0=0,fy1=H0;
 for(const id of['hpBox','topBtns','coach']){const e=$(id);if(!e||e.classList.contains('hidden'))continue;const r=e.getBoundingClientRect();if(!r.height)continue;if(r.bottom<H0*.4&&r.left<W0*.75)fy0=Math.max(fy0,r.bottom+6);else if(r.top>H0*.5&&id==='coach')fy1=Math.min(fy1,r.top-6)}
 const sh=$('shop');if(!sh.classList.contains('hidden')){const r=sh.getBoundingClientRect();if(r.width>W0*.8)fy1=Math.min(fy1,r.top-6);else fx1=Math.min(fx1,r.left-6)}
 const fw=Math.max(80,fx1-fx0),fh=Math.max(80,fy1-fy0),bw=x1-x0+2.4,bh=y1-y0+2.6,cw=camera.right-camera.left,ch=camera.top-camera.bottom;
 const z=clamp(Math.min(fw*.9*cw/(W0*bw),fh*.82*ch/(H0*bh)),.42,2.8),ppu=W0*z*G.userZoom/cw;
 tc.addScaledVector(_v,(x0+x1)/2-((fx0+fx1)/2-W0/2)/ppu).addScaledVector(_v2,(y0+y1)/2-(H0/2-(fy0+fy1)/2)/ppu);return z}
/* durante a viagem: o trem inteiro (e um pouco à frente) sempre cabe na tela, descontando o HUD */
function playView(tc){_v.set(1,0,0).applyQuaternion(camera.quaternion);_v2.set(0,1,0).applyQuaternion(camera.quaternion);
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const L=trainLen(),q={};
 for(let k=-8;k<=L+1;k+=1){const p=tpos(sBack(G.s,k),q);for(const h of[-.3,3.4]){const dx=p.x-tc.x,dy=p.y+h-tc.y,dz=p.z-tc.z,a=dx*_v.x+dy*_v.y+dz*_v.z,b=dx*_v2.x+dy*_v2.y+dz*_v2.z;
  if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}}
 const W0=innerWidth,H0=innerHeight,mob=Math.min(W0,H0)<600,top=mob?88:96,bot=mob?(W0<H0?150:96):110,side=W0<H0?14:mob?120:150;
 const fw=Math.max(80,W0-2*side),fh=Math.max(80,H0-top-bot),bw=x1-x0+4,bh=y1-y0+4,cw=camera.right-camera.left,ch=camera.top-camera.bottom;
 const z=clamp(Math.min(fw*cw/(W0*bw),fh*ch/(H0*bh)),.5,1),ppu=W0*z*G.userZoom/cw;
 /* centraliza o conjunto (trem + espaço à frente) na área livre */
 tc.addScaledVector(_v,(x0+x1)/2).addScaledVector(_v2,(y0+y1)/2-(H0/2-(top+(H0-bot))/2)/ppu);return z}
function updCamera(dt){let tgt;
 if(G.state==='title'){G.camS+=dt*2.2;const s=W.st[0]+((G.camS%140));const p=tpos(s,{});tgt=V3(p.x,p.y,p.z);G.zoomT=1.05;if(G.camS%140<dt*2.3)G.focus.copy(tgt)}
 else if(G.state==='station'){tgt=trainCenter();G.zoomT=stationView(tgt)}
 else if(G.state==='win'){const p=tpos(W.st[W.st.length-1]-4,{});tgt=V3(p.x,p.y,p.z);G.zoomT=1.1}
 else{const c=G.cars[0];tgt=V3(c.cx+c.fx*5.5,c.cy,c.cz+c.fz*5.5);G.zoomT=1;if(G.state==='play'||G.state==='over')G.zoomT=playView(tgt)}
 G.focus.lerp(tgt,damp(G.state==='play'?5:2.5,dt));
 G.zoom=lerp(G.zoom,G.zoomT*G.userZoom,damp(3,dt));if(Math.abs(camera.zoom-G.zoom)>1e-4){camera.zoom=G.zoom;camera.updateProjectionMatrix()}
 camera.position.copy(G.focus).addScaledVector(CAMDIR,120);camera.lookAt(G.focus);
 sun.position.copy(G.focus).add(SUNOFF);sun.target.position.copy(G.focus);sun.target.updateMatrixWorld();
 {const hw=(camera.right-camera.left)/2/camera.zoom,hh=(camera.top-camera.bottom)/2/camera.zoom,ext=Math.min(80,Math.max(hw,hh*1.45)*1.12+6),SC=sun.shadow.camera;
  if(Math.abs(SC.right-ext)>ext*.06){SC.left=SC.bottom=-ext;SC.right=SC.top=ext;SC.updateProjectionMatrix()}}
 const fs=nearIdx(G.focus.x,G.focus.z,G._fi??-1)*TDS;G._fi=Math.round(fs/TDS);G.focusS=fs;const b=bioAt(fs);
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
const FEATFOES=(k,wi)=>k==='lake'?(wi>=1?['piranha','shark']:['piranha']):[['bat','vulture'],['bat','vulture'],['bat','drake'],['drake','bat','vulture']][Math.min(wi,3)];
const FEATTXT={lake:['Água à vista!','Algo se mexe debaixo d’água…'],gorge:['Ponte sobre o desfiladeiro!','Inimigos voadores atacam do alto']};
function updFeat(dt){if(!W.feat||!W.feat.length)return;G.featSt=G.featSt||{};const wi=G.end?W.world.theme??G.wi:G.wi;
 for(let i=0;i<W.feat.length;i++){const f=W.feat[i];if(f.a!==G.ns-1)continue;const st=G.featSt[i]||(G.featSt[i]={t:0,on:0});const a0=f.s0-(f.k==='gorge'?55:25);
  if(G.s<a0||G.s>f.s1+(f.k==='gorge'?8:0))continue;
  if(!st.on){st.on=1;banner(FEATTXT[f.k][0],FEATTXT[f.k][1]);sfx('warn');st.t=1}
  st.t-=dt;if(st.t>0)continue;const L=FEATFOES(f.k,wi),k=1+G.ns*.25;
  if(f.k==='lake'){if(L.includes('shark')&&Math.random()<.22){spawnEnemy('shark',{});st.t=R(4,6)}else{const n=Math.round(R(3,5)*k);for(let j=0;j<n;j++)spawnEnemy('piranha',{});st.t=R(2.6,4)}}
  else{const t=pick(L),n=t==='bat'?Math.round(R(3,5)*k):t==='drake'?1+(Math.random()<.3*k?1:0):Math.round(R(1,2)*k);const side=Math.random()<.5?-1:1;for(let j=0;j<n;j++)spawnEnemy(t,{side,ds:R(-4,8)});st.t=R(1.6,2.6)}}}
/* nadadores: ficam na água e dão o bote no trem */
const _sw={x:0,z:0,c:null};
function swimUpd(e,dt,spd){const d=e.d,m=e.m;carSlot(e,_sw);const c=_sw.c;
 if(e.lp>=0){e.lp+=dt/(e.type==='shark'?.95:.7);const f=Math.min(1,e.lp),u=Math.sin(f*Math.PI);
  const tx=lerp(e.lx,c.cx,.82),tz=lerp(e.lz,c.cz,.82);e.x=lerp(e.lx,tx,u);e.z=lerp(e.lz,tz,u);e.y=WATERY-.12+u*(c.cy+1.4-WATERY);
  if(f>=.5&&!e.hitL){e.hitL=1;hurtTrain(d.dmg*dmgMul()*(e.elite?1.4:1),c);sparks(e.x,e.y,e.z,4,'#ffffff')}
  if(f>=1){e.lp=-1;e.x=e.lx;e.z=e.lz;e.y=WATERY-.12;splashFx(e.x,e.z,e.type==='shark'?1.6:.8)}
  m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=e.face;animEnemy(e,dt,spd);if(m.body)m.body.rotation.x=lerp(-.9,.9,f);return}
 const dx=_sw.x-e.x,dz=_sw.z-e.z,dist=Math.hypot(dx,dz)||.001,dc=Math.hypot(c.cx-e.x,c.cz-e.z);
 const sp=spd+(dist<14?G.v:0),st=Math.min(sp*dt,Math.max(0,dist-.5)),ox=e.x,oz=e.z;const deep=(x,z)=>heightAt(x,z)<WATERY-.45;
 let nx=e.x+dx/dist*st,nz=e.z+dz/dist*st;if(!deep(nx,nz)){if(deep(nx,e.z))nz=e.z;else if(deep(e.x,nz))nx=e.x;else{nx=e.x;nz=e.z}}
 e.x=nx;e.z=nz;e.vx=(e.x-ox)/dt;e.vz=(e.z-oz)/dt;if(st>.001)e.face=Math.atan2(dx,dz);
 e.atkT-=dt;if(dc<(e.type==='shark'?12.5:11.5)&&e.atkT<=0&&e.stun<=0){e.atkT=d.rate*R(.85,1.2);e.lp=0;e.hitL=0;e.lx=e.x;e.lz=e.z;e.atkN++;e.face=Math.atan2(c.cx-e.x,c.cz-e.z);splashFx(e.x,e.z,.7);if(e.type==='shark')sfx('growl',.3,e.x,e.z)}
 const back=(G.s-trainLen())-tposS(e);if(back>30)e.remove=true;
 e.y=WATERY-.12;m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=lerp(m.root.rotation.y,m.root.rotation.y+angDiff(m.root.rotation.y,e.face),damp(8,dt));
 if(Math.random()<dt*(e.type==='shark'?6:3))PF.emit(e.x+R(-.3,.3),WATERY+.05,e.z+R(-.3,.3),0,R(.3,.8),0,.5,R(.1,.2),0,'#e8f8ff',{drag:2});
 animEnemy(e,dt,spd)}
function splashFx(x,z,k){const liq=W.world.liquid,col=liq==='lava'?['#ff8a3a','#ffd04a']:['#ffffff','#bfe8ff','#8fd0f0'];
 for(let i=0;i<14*k;i++){const a=R(0,TAU),v=R(1.5,4)*k;PF.emit(x,WATERY+.1,z,Math.cos(a)*v*.5,R(3,6)*k,Math.sin(a)*v*.5,R(.5,.9),R(.12,.24),0,pick(col),{grav:12})}
 fxRing(x,WATERY+.06,z,1.6*k,col[0],.45);sfx('splash',.2,x,z,.7)}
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
 return{pep:p.pep||0,up:p.up||{},skin:p.skin||'classic',skins:p.skins||['classic'],ach:p.ach||{},st:Object.assign({},ST0,p.st||{}),tut:p.tut||0}})();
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
 {id:'all',name:'Fim da linha',desc:'Conclua os quatro mundos (libera Ouro maciço)',pep:30},
 {id:'s3',name:'Viagem perfeita',desc:'Ganhe 3 estrelas em um mundo',pep:12},
 {id:'s12',name:'Constelação',desc:'Junte as 12 estrelas',pep:40},
 {id:'nohit',name:'Sem um arranhão',desc:'Chegue a uma estação sem levar dano',pep:10},
 {id:'rich',name:'Cofre cheio',desc:'Tenha 1.500 de ouro de uma vez',pep:12},
 {id:'full3',name:'Fortaleza sobre trilhos',desc:'Tenha 5 torres no nível 3',pep:20},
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
function pepGive(n,why){n=Math.round(n);if(n<=0)return;PROF.pep+=n;PROF.st.pepTot+=n;G.pepRun=(G.pepRun||0)+n;profSave();if(why)toast(why,'+'+n+' pepitas')}
function achGive(id){if(PROF.ach[id])return;const a=ACH.find(x=>x.id===id);if(!a)return;PROF.ach[id]=Date.now();PROF.pep+=a.pep;PROF.st.pepTot+=a.pep;G.pepRun=(G.pepRun||0)+a.pep;
 const sk=SKINS.find(s=>s.ach===id);if(sk&&!PROF.skins.includes(sk.id))PROF.skins.push(sk.id);profSave();toast('Conquista: '+a.name,'+'+a.pep+' pepitas'+(sk?' · pintura '+sk.name:''),1,ACHI[id]);sfx('record')}
function achCheck(){const s=PROF.st,rec=loadRec(),w=rec.w||[];
 for(let i=0;i<4;i++)if(w[i]&&w[i].done)achGive('w'+(i+1));if([0,1,2,3].every(i=>w[i]&&w[i].done))achGive('all');
 if(w.some(r=>r&&r.stars>=3))achGive('s3');if(w.reduce((a,r)=>a+(r&&r.stars||0),0)>=12)achGive('s12');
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
  const a=s.ach&&ACH.find(x=>x.id===s.ach);return`<button class="ocard skin${on?' sel':''}" data-a="skin" data-k="${s.id}" ${!own&&(a||PROF.pep<s.cost)?'disabled':''}><span class="sw">${sw}</span><b>${s.name}</b><span class="pr">${on?'Em uso':own?'Usar':a?'Conquista: '+a.name:pep(s.cost)}</span></button>`}).join('')+'</div>';
 else{const n=ACH.filter(a=>PROF.ach[a.id]).length;h=`<p class="ohint">${n} de ${ACH.length} conquistas · ${PROF.st.kills} inimigos derrotados · recorde na Expedição: ${Math.round(PROF.st.maxDist)} m</p><div class="alist">`+ACH.map(a=>`<div class="ach${PROF.ach[a.id]?' got':''}"><span class="ai">${ACHI[a.id]||''}${PROF.ach[a.id]?'<i class="ck">✓</i>':''}</span><div><b>${a.name}</b><small>${a.desc}</small></div>${pep(a.pep)}</div>`).join('')+'</div>'}
 $('obody').innerHTML=h}
function ofcClick(e){const b=e.target.closest('[data-a],[data-o]');if(!b||b.disabled)return;auInit();
 if(b.dataset.o){ofcTab=b.dataset.o;sfx('tab');renderOfc();return}
 const k=b.dataset.k;if(b.dataset.a==='up'){const u=UPG[k],lv=PU(k);if(lv<u.max&&PROF.pep>=u.cost[lv]){PROF.pep-=u.cost[lv];PROF.up[k]=lv+1;profSave();sfx('buy');sfx('star')}}
 else if(b.dataset.a==='skin'){const s=SKINS.find(x=>x.id===k);if(!PROF.skins.includes(k)){if(s.ach||PROF.pep<s.cost)return;PROF.pep-=s.cost;PROF.skins.push(k)}PROF.skin=k;profSave();sfx('buy');
  if(G.state==='title'){rebuildTrain([null,['gat',1],null])}}
 renderOfc()}

/* ---------- expedição infinita ---------- */
const ENDN1=[['Pedra',1],['Vale',0],['Ponte',1],['Morro',0],['Rio',0],['Serra',1],['Poço',0],['Forte',0],['Campo',0],['Passo',0],['Lago',0],['Gruta',1],['Toca',1],['Arco',0],['Mesa',1],['Pico',0],['Posto',0],['Vila',1]],
 ENDN2=[['Alto','Alta'],['Fundo','Funda'],['Velho','Velha'],['Novo','Nova'],['Seco','Seca'],['Azul','Azul'],['Rubro','Rubra'],['Branco','Branca'],['do Vento'],['das Cinzas'],['do Corvo'],['da Lua'],['do Sol'],['Torto','Torta'],['Quieto','Quieta'],['Bravo','Brava'],['de Ferro'],['Perdido','Perdida']];
function hrand(s){s=(s^61)^(s>>>16);s=s+(s<<3)|0;s=s^(s>>>4);s=Math.imul(s,0x27d4eb2d);s=s^(s>>>15);return(s>>>0)/4294967296}
function endBase(leg,seed){const th=leg<4?leg:Math.floor(hrand(seed+leg*31)*4),sd=(seed+leg*7919)%99991+11;
 const names=[],used=new Set();for(let i=0;names.length<6;i++){const a=ENDN1[Math.floor(hrand(sd*31+i*1013)*ENDN1.length)],b=ENDN2[Math.floor(hrand(sd*17+i*7919+77)*ENDN2.length)],n=a[0]+' '+(b[1]&&a[1]?b[1]:b[0]);if(!used.has(n)||i>40){used.add(n);names.push(n)}}
 return{th,sd,names}}
/* cada trecho começa onde o anterior terminou: mesmo nome, mesmo bioma, mesmo tipo de estação */
function endWorld(leg,seed){const e=endBase(leg,seed),base=WORLDS[e.th];const w={...base,key:'E'+seed+'_'+leg,seed:e.sd,twist:base.twist+(hrand(e.sd+3)-.5)*.12,names:e.names,theme:e.th,name:'Expedição · trecho '+(leg+1)};
 if(leg>0){const p=endBase(leg-1,seed),pw=WORLDS[p.th];w.names=[p.names[5],...e.names.slice(1)];w.bio=[pw.end,...base.bio.slice(1)];w.stK=pw.finK}return w}
const endHp=()=>G.end?1+.35*G.end.leg+.06*G.end.leg*G.end.leg:1,endRate=()=>G.end?Math.min(1.8,1+.09*G.end.leg):1,endGold=()=>G.end?1+.08*G.end.leg:1;
const endDist=()=>G.end?G.end.dist0+Math.max(0,G.s-W.st[0]):0;
function newEndCP(){const seed=(Math.random()*90000|0)+1000,cp=newCP(0);cp.gold=START_GOLD[0]+60+35*PU('gold');cp.end={leg:0,seed,dist0:0};return cp}
async function startEndless(){auInit();sfx('click');$('title').classList.add('hidden');PROF.st.runs++;profSave();await startFrom(newEndCP());banner('Expedição infinita','Até onde o trilho vai?')}
function endLegDone(){const E=G.end,leg=E.leg;G.state='win';for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}clearEvents();sfx('bell');musStinger('win');
 const d=endDist();PROF.st.maxDist=Math.max(PROF.st.maxDist,d);PROF.st.maxLeg=Math.max(PROF.st.maxLeg,leg+1);pepGive(8+4*leg);endRecord();achCheck();
 banner('Trecho '+(leg+1)+' concluído!',Math.round(d)+' m percorridos · o trilho continua…');
 const cp=snapshot();cp.ns=0;cp.end={leg:leg+1,seed:E.seed,dist0:d};cp.wi=endWorld(leg+1,E.seed).theme;cp.hp=Math.min(G.hp+Math.round(hpMax()*.25),hpMax());cp.pst=0;
 try{localStorage.setItem(SAVEK,JSON.stringify(cp))}catch(e){}
 setTimeout(async()=>{if(G.state!=='win')return;await startFrom(cp);banner('Trecho '+(leg+2),WORLDS[cp.wi].sub)},3200)}
function endRecord(){const rec=loadRec(),r=rec.end||{},d=Math.round(endDist()),res={dist:d,leg:G.end.leg,newRec:d>(r.dist||0),prev:r.dist||0};
 rec.end={dist:Math.max(d,r.dist||0),leg:Math.max(G.end.leg+1,r.leg||0),kills:Math.max(G.kills,r.kills||0)};saveRec(rec);PROF.st.maxDist=Math.max(PROF.st.maxDist,d);profSave();return res}

/* ---------- tutorial guiado (primeira viagem) ---------- */
const TUTS=[{t:'Toque num lugar vazio do trem (o botão <b>+</b>) e compre uma torre.',on:'station',done:'buy'},
 {t:'Ótimo! Quando estiver pronto, toque em <b>Partir</b>.',on:'station',done:'depart'},
 {t:'As torres atiram sozinhas. <b>Clique ou toque no chão</b> para lançar dinamite nos inimigos!',on:'play',done:'dyn'},
 {t:'Cada estação dá ouro e conserta o carrinho. <b>Melhore as torres</b> e compre vagões para ganhar mais lugares.',on:'station',done:'depart'}];
const TUT={step:-1,t:0};
function tutStart(){if(PROF.tut)return;TUT.step=0;TUT.t=0}
function tutEnd(){TUT.step=-1;PROF.tut=1;profSave();$('coach').classList.add('hidden');document.querySelectorAll('.tutp').forEach(e=>e.classList.remove('tutp'))}
function tutEv(ev){const S=TUTS[TUT.step];if(!S||S.done!==ev||G.state!==S.on&&ev!=='depart')return;TUT.step++;TUT.t=0;if(TUT.step>=TUTS.length){tutEnd();toast('Tutorial concluído','Ganhe pepitas e gaste na Oficina');return}tutMark()}
function tutMark(){document.querySelectorAll('.tutp').forEach(e=>e.classList.remove('tutp'));const S=TUTS[TUT.step];if(!S||G.state!==S.on)return;
 if(S.done==='buy'){const sel=G.slots[G.sel];if(sel&&!sel.tur)document.querySelectorAll('.card[data-a="buy"]:not(:disabled)').forEach(e=>e.classList.add('tutp'));else document.querySelectorAll('.slot').forEach(e=>{if(e.textContent.trim()==='+')e.classList.add('tutp')})}
 else if(S.done==='depart'){const b=document.querySelector('.sh-foot .btn');if(b)b.classList.add('tutp')}}
function tutTick(dt){const c=$('coach');if(TUT.step<0){if(!c.classList.contains('hidden'))c.classList.add('hidden');return}const S=TUTS[TUT.step],vis=G.state===S.on&&!G.paused;
 if(vis){TUT.t+=dt;if(S.done==='dyn'&&TUT.t>22){tutEv('dyn');return}const p=c.querySelector('p');if(p._s!==TUT.step){p._s=TUT.step;p.innerHTML=S.t;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}}
 c.classList.toggle('hidden',!vis)}
/* ================= pós-processamento estilo HD-2D ================= */
/* tilt-shift (bordas desfocadas como maquete), bloom suave, gradação de cor, vinheta e névoa de altura */
var POST={q:2,on:true,ok:false,fy:.5,ft:[],auto:true};
const FSV='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
function postInit(){try{const r=renderer,gl2=r.capabilities.isWebGL2;
 POST.scene=new THREE.Scene();POST.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,2,0,0,2],2));
 POST.quad=new THREE.Mesh(g,null);POST.quad.frustumCulled=false;POST.scene.add(POST.quad);
 const opt={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:false};
 POST.rt=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat});if(gl2)POST.rt.samples=4;
 POST.h1=new THREE.WebGLRenderTarget(4,4,opt);POST.h2=new THREE.WebGLRenderTarget(4,4,opt);POST.q1=new THREE.WebGLRenderTarget(4,4,opt);POST.q2=new THREE.WebGLRenderTarget(4,4,opt);
 POST.blur=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:FSV,depthTest:false,depthWrite:false,
  fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227027;c+=(texture2D(t,vUv+d*1.384615).rgb+texture2D(t,vUv-d*1.384615).rgb)*.316216;c+=(texture2D(t,vUv+d*3.230769).rgb+texture2D(t,vUv-d*3.230769).rgb)*.070270;gl_FragColor=vec4(c,1.);}'});
 POST.copy=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:FSV,depthTest:false,depthWrite:false,fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.);}'});
 POST.comp=new THREE.ShaderMaterial({uniforms:{tS:{value:null},tB:{value:null},tC:{value:null},fy:{value:.5},band:{value:.2},tilt:{value:1},bloom:{value:.5},thr:{value:.72},
   warm:{value:1},sat:{value:1.12},vig:{value:.36},haze:{value:new THREE.Color('#ffe6c4')},hazeK:{value:.12},night:{value:0},time:{value:0},asp:{value:1},hq:{value:1}},
  vertexShader:FSV,depthTest:false,depthWrite:false,fragmentShader:`
uniform sampler2D tS,tB,tC;uniform float fy,band,tilt,bloom,thr,warm,sat,vig,hazeK,night,time,asp,hq;uniform vec3 haze;varying vec2 vUv;
float h12(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 s=texture2D(tS,vUv).rgb,b=texture2D(tB,vUv).rgb,c=texture2D(tC,vUv).rgb;
 /* tilt-shift: faixa nítida no centro de interesse, bordas como maquete */
 float dy=abs(vUv.y-fy),k=smoothstep(band,band+.34,dy)*tilt;k=k*k*(3.-2.*k);
 vec3 col=mix(s,mix(b,c,smoothstep(.35,1.,k)*hq),k);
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
 col=clamp(col,0.,1.);col=col*col*(3.-2.*col)*.32+col*.68;
 /* vinheta */
 vec2 q=vUv-.5;q.x*=asp;float v=1.-vig*smoothstep(.35,1.05,length(q)*1.25);col*=v;
 col+=(h12(vUv*vec2(1733.,977.)+time)-.5)*.012;
 gl_FragColor=vec4(col,1.);}`});
 POST.ok=true;postSize()}catch(e){console.warn('post off',e);POST.ok=false}}
function postSize(){if(!POST.ok)return;const r=renderer,pr=r.getPixelRatio(),w=Math.max(4,Math.round(innerWidth*pr)),h=Math.max(4,Math.round(innerHeight*pr));
 POST.rt.setSize(w,h);POST.h1.setSize(w>>1,h>>1);POST.h2.setSize(w>>1,h>>1);POST.q1.setSize(w>>2,h>>2);POST.q2.setSize(w>>2,h>>2);POST.comp.uniforms.asp.value=w/h}
function pass(mat,tgt){POST.quad.material=mat;renderer.setRenderTarget(tgt);renderer.render(POST.scene,POST.cam)}
function blurPass(src,a,b,sc){const U=POST.blur.uniforms;U.t.value=src.texture;U.d.value.set(sc/a.width,0);pass(POST.blur,a);U.t.value=a.texture;U.d.value.set(0,sc/a.height);pass(POST.blur,b)}
function postRender(dt){const r=renderer;
 if(!POST.ok||!POST.on||POST.q===0){r.setRenderTarget(null);r.render(scene,camera);return}
 r.setRenderTarget(POST.rt);r.render(scene,camera);
 POST.copy.uniforms.t.value=POST.rt.texture;pass(POST.copy,POST.h1);blurPass(POST.h1,POST.h2,POST.h1,1.6);
 if(POST.q>1){POST.copy.uniforms.t.value=POST.h1.texture;pass(POST.copy,POST.q1);blurPass(POST.q1,POST.q2,POST.q1,2.2);blurPass(POST.q1,POST.q2,POST.q1,3.2)}
 const U=POST.comp.uniforms;U.tS.value=POST.rt.texture;U.tB.value=POST.h1.texture;U.tC.value=(POST.q>1?POST.q1:POST.h1).texture;U.hq.value=POST.q>1?1:0;
 /* foco: onde está o trem na tela */
 let fy=.5;if(G.cars&&G.cars[0]&&G.state!=='title'){const c=trainCenter();_v.set(c.x,c.y+1,c.z).project(camera);fy=clamp((_v.y+1)/2,.15,.85)}
 POST.fy=lerp(POST.fy,fy,Math.min(1,dt*4));U.fy.value=POST.fy;
 const b=G.bio||{},snow=(b.snow||0),mine=(b.mine||0),nt=typeof DAY!=='undefined'?(DAY.night||0):0;
 U.band.value=G.state==='station'?.2:G.state==='title'?.16:.24;U.tilt.value=G.state==='title'?1:.9;
 U.bloom.value=(.5+nt*.4+mine*.3)*(1-.65*snow);U.thr.value=.7+snow*.2-nt*.25;U.hazeK.value=(.13-mine*.1)*(1-nt*.7);U.warm.value=1-nt*.5;
 U.time.value=(U.time.value+dt)%10;U.vig.value=.34+nt*.12;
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
 return{dps:Math.round(dps),range:L.range,ex}}
function statLine(type){const s=tstats(type,1);return`${s.dps} dano/s · alcance ${s.range}`}
function sbar(label,cur,nxt,max,fmt=v=>v){return`<div class="sbar"><span>${label}</span><div class="trk">${nxt!=null&&nxt>cur?`<i class="gh" style="width:${Math.min(100,nxt/max*100)}%"></i>`:''}<i class="cu" style="width:${Math.min(100,cur/max*100)}%"></i></div><b>${fmt(cur)}${nxt!=null&&nxt!==cur?` <em>→ ${fmt(nxt)}</em>`:''}</b></div>`}

/* ---------- HUD ---------- */
const avW=()=>G.end?WORLDS.length-1:G.wi;
function hud(on){$('hud').classList.toggle('hidden',!on);
 if(on){const rl=$('routeLine');rl.querySelectorAll('.rdot').forEach(d=>d.remove());W.st.forEach((s,i)=>{const d=document.createElement('i');d.className='rdot'+(i===W.st.length-1?' end':'');d.style.left=(s/TL*100)+'%';d.dataset.i=i;rl.appendChild(d)});buildTools()}}
function buildTools(){const tb=$('tools');tb.innerHTML=TOOLK.slice(1).filter(k=>G.tl[k]>0).map(k=>`<button class="tool" data-k="${k}" aria-label="${TOOLS[k].name}">${ICON[k]}<i class="key">${TOOLK.indexOf(k)+1}</i></button>`).join('')}
let _goldShown=-1,_hpShown=-1;
function hudUpdate(){
 const g=Math.floor(G.gold);if(g!==_goldShown){_goldShown=g;$('gold').textContent=g}
 const mx=hpMax(),f=G.hp/mx;if(G.hp!==_hpShown){_hpShown=G.hp;$('hpFill').style.width=(f*100)+'%';$('hpFill').style.background=f>.5?'linear-gradient(180deg,#8ee26f,#4fae3c)':f>.25?'linear-gradient(180deg,#ffd45a,#e0a02a)':'linear-gradient(180deg,#ff7a5a,#c8382c)';$('hpTxt').textContent=Math.ceil(G.hp)+' / '+mx}
 if(G.hitT>0){G.hitT-=1/60;$('hpBox').classList.add('hit')}else $('hpBox').classList.remove('hit');
 $('routeFill').style.width=(G.s/TL*100)+'%';$('routeTrain').style.left=(G.s/TL*100)+'%';
 document.querySelectorAll('.rdot').forEach(d=>d.classList.toggle('done',W.st[d.dataset.i]<=G.s+.5));
 const ep=G.end?`<b>Trecho ${G.end.leg+1}</b> · ${Math.round(endDist())} m · `:'';const lbl=G.state==='station'?`${ep}<b>${W.names[G.ns]}</b> · parado na estação`:G.state==='play'?`${ep}<b>Onda ${G.ns}/${NWAVES}</b>${G.risk?' <span class="risk">atalho</span>':''} · rumo a ${W.names[G.ns]} · ${Math.max(0,Math.round(W.st[G.ns]-G.s))} m`:'';
 if($('routeLbl')._l!==lbl){$('routeLbl')._l=lbl;$('routeLbl').innerHTML=lbl}
 const mxd=dynMax();const pips=$('dynPips');if(pips.children.length!==mxd){pips.innerHTML='<i></i>'.repeat(mxd)}
 [...pips.children].forEach((p,i)=>p.classList.toggle('on',i<G.dyn));$('bDyn').style.setProperty('--cd',(G.dyn>=mxd?360:G.dynCd/DYN_RECH*360)+'deg');$('bDyn').classList.toggle('empty',G.dyn<1);
 const play=G.state==='play';$('bDyn').style.visibility=play?'visible':'hidden';$('tools').style.visibility=play?'visible':'hidden';$('dynHint').style.visibility=play&&G.time<60?'visible':'hidden';
 for(const b of $('tools').children){const k=b.dataset.k,cd=G.tcd[k],mxc=G.tcdMax[k]||1;b.style.setProperty('--cd',(cd>0?(1-cd/mxc)*360:360)+'deg');b.classList.toggle('cool',cd>0);b.classList.toggle('active',k==='ovr'&&G.ovrT>0)}
 if(G.boss)$('bossFill').style.width=Math.max(0,G.boss.hp/G.boss.max*100)+'%'}
function bumpGold(){const e=$('goldTxt');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
let _banT=0;function banner(t,s){const b=$('banner');b.querySelector('.t').textContent=t;b.querySelector('.s').textContent=s||'';b.classList.add('on');clearTimeout(_banT);_banT=setTimeout(()=>b.classList.remove('on'),2600)}
let _wT=0;function warn(t){const w=$('warn');w.textContent=t;w.classList.add('on');clearTimeout(_wT);_wT=setTimeout(()=>w.classList.remove('on'),2000)}
let _iT=0;function introEnemy(t){const d=ETYPES[t];if(d.boss||!d.desc)return;const c=$('intro');c.querySelector('.disp').textContent=d.name;c.querySelector('p').textContent=d.desc;const pi=c.querySelector('.por');const u=enemyPortrait(t);pi.src=u||'';pi.style.display=u?'':'none';c.style.setProperty('--ec',ECOL[t]||'#fff');c.classList.add('on');clearTimeout(_iT);_iT=setTimeout(()=>c.classList.remove('on'),4800)}
function showBoss(on,name){$('bossBar').classList.toggle('hidden',!on);if(name){$('bossName').textContent=name;const bp=$('bossPor');if(bp&&G.boss){const u=enemyPortrait(G.boss.type);bp.src=u;bp.style.display=u?'':'none'}}}

/* ---------- loja ---------- */
let shopInfo={},shopTab='tur';
function openShop(i,bonus,fresh,rep){document.body.classList.add('shopping');shopInfo={i,bonus,fresh,rep};if(G.sel<0||G.sel>=G.slots.length){const e=G.slots.findIndex(s=>!s.tur);G.sel=e>=0?e:0}
 if(fresh)shopTab='tur';shopMini=TUT.step<0&&(innerWidth<=760||innerHeight<=500);$('shop').classList.remove('hidden');renderShop()}
function closeShop(){ringClose();document.body.classList.remove('shopping');$('shop').classList.add('hidden');G.sel=-1;$('stags').innerHTML=''}
/* marcadores sobre os lugares do trem */
function stagsRender(gold){const c=$('stags');c.innerHTML=G.slots.map((s,i)=>{const t=s.tur,up=t&&t.lvl<3&&gold>=upCost(t.type,t.lvl);
  return`<button data-i="${i}" class="${t?'':'e'}${i===G.sel&&!ringE?' on':''}" aria-label="Lugar ${i+1}">${t?`<span class="pp">${'<i></i>'.repeat(t.lvl)}</span>${up?'<em>▲</em>':''}`:'+'}</button>`}).join('')
 +eqTags().map(k=>{const q=eqInfo(k,gold),can=q.a&&!q.dis;return`<button data-e="${k}" class="eq${ringE===k?' on':''}" aria-label="${q.n}">${ICON[k==='armor'?'wrench':k]}${can?'<em>▲</em>':''}</button>`}).join('')}
const eqTags=()=>['far',...(G.cars[1]?['lamp']:[]),'armor',...(G.wagons<3?['wagon']:[])];
function eqPos(k,v){const c0=G.cars[0];if(!c0)return false;
 if(k==='far'){c0.lamp.getWorldPosition(v);v.y+=.7;return true}
 if(k==='lamp'){const c=G.cars[1];if(!c||!c.lt||!c.lt[0])return false;c.lt[0].getWorldPosition(v);v.y+=1.45;return true}
 if(k==='armor'){v.set(c0.cx+CAMH[0]*1.4+c0.fx*.4,c0.cy+1.1,c0.cz+CAMH[1]*1.4+c0.fz*.4);return true}
 if(k==='wagon'){const lc=G.cars[G.cars.length-1],p=tpos(sBack(G.s,lc.off+4.4),{});v.set(p.x,p.y+1.1,p.z);return true}return false}
function stagsUpdate(){const c=$('stags');if(ringI>=0||ringE)ringPos();if(G.state!=='station'||!c.firstChild){if(c.firstChild)c.innerHTML='';return}
 const sh=$('shop').getBoundingClientRect(),W0=innerWidth,H0=innerHeight,ppu=W0*camera.zoom/(camera.right-camera.left),ts=clamp(ppu*1.1,22,34);
 if(Math.abs((c._ts||0)-ts)>.5){c._ts=ts;c.style.setProperty('--ts',ts.toFixed(1)+'px')}
 c.style.display=ppu<12?'none':'';if(ppu<12)return;
 for(const b of c.children){if(b.dataset.e){if(!eqPos(b.dataset.e,_v)){b.style.display='none';continue}}else{const sl=G.slots[+b.dataset.i];if(!sl){b.style.display='none';continue}sl.anchor.getWorldPosition(_v);_v.y+=sl.tur?1.45:.55}_v.project(camera);
  const x=(_v.x+1)/2*W0,y=(1-_v.y)/2*H0,hid=x<14||x>W0-14||y<14||y>H0-14||(x>sh.left-16&&x<sh.right+16&&y>sh.top-16&&y<sh.bottom+16);
  b.style.display=hid?'none':'';if(!hid){b.style.left=x.toFixed(1)+'px';b.style.top=y.toFixed(1)+'px'}}}
/* menu circular sobre o lugar do trem (comprar, melhorar, vender, mirar) */
let ringI=-1,ringE=null,shopMini=false;const AIMN={near:'Ameaça',strong:'Forte',air:'Voadores'};
const AIMSVG='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="none" stroke="#ffd04a" stroke-width="3.5"/><circle cx="20" cy="20" r="3.5" fill="#ff6a4a"/><path d="M20 3v9M20 28v9M3 20h9M28 20h9" stroke="#fff3dc" stroke-width="3.5" stroke-linecap="round"/></svg>';
function ringClose(){if(ringI<0&&!ringE&&!$('ring').firstChild)return;ringI=-1;ringE=null;const r=$('ring');r.classList.add('hidden');r.innerHTML=''}
function ringRender(){const r=$('ring'),sl=G.slots[ringI];if(G.state!=='station'||(!ringE&&(ringI<0||!sl))){ringClose();return}
 const gold=Math.floor(G.gold),items=[];let mid,nm;
 if(ringE){const k=ringE,q=eqInfo(k,gold),inf={a:'einfo',ic:'<i class="rg">i</i>',lb:'Detalhes',tt:'Detalhes',cls:'aim'};mid=ICON[k==='armor'?'wrench':k];nm=q.n+(q.max&&k!=='wagon'?' · Nv '+q.lv:'');
  if(k==='far'||k==='lamp')items.push({a:k,ic:'<i class="rg">▲</i>',lb:q.lv>=3?'Máx.':coin(q.cost),dis:q.dis,tt:'Melhorar',cls:'up'},inf);
  else if(k==='armor'){const r2=eqInfo('rep',gold);nm='Oficina';items.push({a:'rep',ic:ICON.wrench,lb:r2.cost>0?coin(r2.cost):'Cheio',dis:r2.dis,tt:'Consertar',cls:'up'},{a:'armor',ic:ICON.armor,lb:q.lv>=3?'Máx.':coin(q.cost),dis:q.dis,tt:'Blindagem'},inf)}
  else items.push({a:'wagon',ic:ICON.wagon,lb:coin(q.cost),dis:q.dis,tt:'Engatar vagão',cls:'up'},inf)}
 else if(!sl.tur){for(const k of availT(avW()))items.push({a:'buy',d:`data-t="${k}"`,ic:ICON[k],lb:coin(tCost(k)),dis:gold<tCost(k),tt:TTYPES[k].name});mid='<b>+</b>';nm='Construir'}
 else{const t=sl.tur,uc=t.lvl<3?upCost(t.type,t.lvl):0;nm=TTYPES[t.type].name+' · Nv '+t.lvl;
  items.push({a:'up',ic:'<i class="rg">▲</i>',lb:t.lvl<3?coin(uc):'Máx.',dis:t.lvl>=3||gold<uc,tt:'Melhorar',cls:'up'});
  if(t.type!=='gel'){const ps=['near','strong','air'].filter(p=>!(p==='air'&&(t.type==='can'||t.type==='mor')));items.push({a:'prio',d:`data-p="${ps[(ps.indexOf(t.prio)+1)%ps.length]}"`,ic:AIMSVG,lb:AIMN[t.prio]||'Ameaça',tt:'Mirar em',cls:'aim'})}
  items.push({a:'sell',ic:'<i class="rg">$</i>',lb:'+'+Math.round(sellValue(t)),tt:'Vender',cls:'sell'});mid=ICON[t.type]}
 const n=items.length,R=n<=3?72:n<=5?76:86,a0=n===3?-Math.PI/2:-Math.PI/2-Math.PI/n*(n%2?0:1);r._R=R;
 r.innerHTML=`<div class="rc">${mid}</div><div class="rn" style="top:${n===2?32:R+(n===3?14:40)}px">${nm}</div>`+items.map((it,k)=>{const a=a0+k/n*Math.PI*2;
  return`<button class="ri ${it.cls||''}" data-a="${it.a}" ${it.d||''} ${it.dis?'disabled':''} aria-label="${it.tt}" title="${it.tt}" style="left:${(Math.cos(a)*R).toFixed(1)}px;top:${(Math.sin(a)*R).toFixed(1)}px;animation-delay:${k*25}ms">${it.ic}<span>${it.lb}</span></button>`}).join('');
 r.classList.remove('hidden');ringPos()}
function ringPos(){const r=$('ring');if(ringE){if(!eqPos(ringE,_v))return}else{const sl=G.slots[ringI];if(!sl)return;sl.anchor.getWorldPosition(_v);_v.y+=sl.tur?1.45:.55}_v.project(camera);
 const R=(r._R||70)+36,W0=innerWidth,H0=innerHeight,x=clamp((_v.x+1)/2*W0,R,W0-R),y=clamp((1-_v.y)/2*H0,R+20,H0-R-14);
 r.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}
function tabTur(gold){const av=availT(avW());
 const cars=G.cars.map((c,k)=>`<div class="car"><span>${k?'Vagão '+k:'Locomotiva'}</span><div class="slots">${c.slots.map(s=>{const idx=G.slots.indexOf(s),t=s.tur;
   return`<button class="slot${idx===G.sel?' on':''}" data-a="sel" data-i="${idx}" aria-label="Lugar ${idx+1}">${t?ICON[t.type]+`<span class="pips">${'<i></i>'.repeat(t.lvl)}</span>`:'+'}</button>`}).join('')}</div></div>`).join('')
  +(G.wagons<3?`<button class="car add" data-a="wagon" ${gold<WAGON_COST[G.wagons-1]?'disabled':''}>+ Vagão<small>+90 vida · 2 lugares</small><b>${coin(WAGON_COST[G.wagons-1])}</b></button>`:'');
 const sl=G.slots[G.sel];let det='';
 if(sl&&!sl.tur){det=`<div class="sec-t">Escolha uma torre para este lugar</div><div class="tiles">${Object.keys(TTYPES).map(k=>{const T=TTYPES[k],ok=av.includes(k);
   if(!ok)return'';
   const s1=tstats(k,1);return`<button class="tile" data-a="buy" data-t="${k}" title="${T.desc}" ${gold<tCost(k)?'disabled':''}>${ICON[k]}<b>${T.name}</b><small>${s1.dps} dano/s</small><span class="pr">${coin(tCost(k))}</span></button>`}).join('')}${(()=>{const lk=Object.keys(TTYPES).filter(k=>!av.includes(k));return lk.length?`<div class="tile locked" title="${lk.map(k=>TTYPES[k].name+' · Mundo '+(unlockWT(k)+1)).join('\n')}">${ICON.lock}<b>+${lk.length} torre${lk.length>1?'s':''}</b><small>nos próximos mundos</small></div>`:''})()}</div>`}
 else if(sl){const t=sl.tur,T=TTYPES[t.type],cur=tstats(t.type,t.lvl),nx=t.lvl<3?tstats(t.type,t.lvl+1):null,uc=t.lvl<3?upCost(t.type,t.lvl):0,refund=Math.round(sellValue(t));
  const noAir=t.type==='can'||t.type==='mor',np=t.type==='gel',up=(a,b)=>`<b>${a}${b!=null&&b!==a?` <em>→ ${b}</em>`:''}</b>`;
  const stl=[['Dano/s',cur.dps,nx&&nx.dps],['Alcance',cur.range,nx&&nx.range],...cur.ex.map((e,k)=>[e[0],e[1],nx&&nx.ex[k][1]])];
  det=`<div class="tsel"><div class="tsh">${ICON[t.type]}<div class="tnm"><b>${T.name}</b><span class="lv">${'<i class="on"></i>'.repeat(t.lvl)}${'<i></i>'.repeat(3-t.lvl)} Nível ${t.lvl}</span></div>
   <div class="tst">${stl.map(([l,a,b])=>`<span>${l} ${up(a,b)}</span>`).join('')}</div></div>
   <div class="row2">${t.lvl<3?`<button class="btn" data-a="up" ${gold<uc?'disabled':''}>Melhorar ${coin(uc)}</button>`:'<button class="btn" disabled>Nível máximo</button>'}<button class="btn sec" data-a="sell">Vender +${refund}</button></div>
   ${np?'':`<div class="prio"><span>Mirar em</span><div class="seg">${[['near','Ameaça'],['strong','Mais forte'],['air','Voadores']].map(([p,l])=>`<button data-a="prio" data-p="${p}" class="${t.prio===p?'on':''}" ${p==='air'&&noAir?'disabled':''}>${l}</button>`).join('')}</div></div>`}</div>`}
 return`<div class="sec-t trh">Seu carrinho · toque num lugar ou no trem</div><div class="train">${cars}</div>${det}`}
/* ---------- aba Trem: equipamentos da locomotiva e dos vagões ---------- */
let eqSel='far';const EQK=['far','lamp','beam','armor','rep','wagon'];
function eqInfo(k,gold){const pp=(a,b)=>[a,b];
 if(k==='far'||k==='lamp'){const T=LTS[k],lv=k==='far'?ltFar():ltLamp(),c=lv<3?T.cost[lv]:0,nx=lv<3?lv+1:null;
  const st=k==='far'?[['Alcance',T.rng[lv]+' m',nx&&T.rng[nx]+' m'],['Abertura',T.ang[lv]+'°',nx&&T.ang[nx]+'°']]:[['Raio de luz',T.rad[lv]+' m',nx&&T.rad[nx]+' m']];
  return{n:T.name,ic:ICON[k],lv,max:3,cost:c,dis:lv>=3||gold<c,btn:lv>=3?'Nível máximo':(lv?'Melhorar ':'Melhorar ')+coin(c),desc:T.desc,st,a:k}}
 if(k==='beam'){const lv=ltBeam(),T=LTS.beam;
  return{n:T.name,ic:ICON.beam,lv,max:3,locked:!lv,desc:T.desc,st:lv?[['Alcance',T.rng[lv]+' m'],['Marca por',T.mark[lv]+' s']]:[],btn:lv?'Melhore na Oficina':'Desbloqueie na Oficina',dis:true,note:lv?'Melhorias permanentes, compradas com pepitas na Oficina (menu inicial).':'Compre com pepitas na Oficina, no menu inicial. Vale para todas as viagens.'}}
 if(k==='armor'){const lv=G.armor,c=lv<3?ARMOR_COST[lv]:0;return{n:'Blindagem',ic:ICON.armor,lv,max:3,cost:c,dis:lv>=3||gold<c,btn:lv>=3?'Nível máximo':'Reforçar '+coin(c),desc:'Chapas de aço no carrinho: mais vida máxima.',st:[['Vida máx.',hpMax(),lv<3?hpMax()+Math.round(45*(1+.08*PU('hp'))):null]],a:'armor'}}
 if(k==='rep'){const mx=hpMax(),c=Math.ceil((mx-G.hp)*.6);return{n:'Consertar',ic:ICON.wrench,lv:-1,cost:c,dis:c<=0||gold<c,btn:c>0?'Consertar '+coin(c):'Já está inteiro',desc:'O mecânico deixa a vida do carrinho cheia.',st:[['Vida',Math.ceil(G.hp)+' / '+mx,c>0?mx+' / '+mx:null]],a:'rep'}}
 const lv=G.wagons,c=lv<3?WAGON_COST[lv-1]:0;return{n:'Vagão',ic:ICON.wagon,lv,max:3,cost:c,dis:lv>=3||gold<c,btn:lv>=3?'Trem completo':'Engatar vagão '+coin(c),desc:'Mais um vagão: 2 lugares para torres e mais vida.',st:[['Lugares',G.slots.length,lv<3?G.slots.length+2:null],['Vida máx.',hpMax(),lv<3?hpMax()+Math.round(90*(1+.08*PU('hp'))):null]],a:'wagon'}}
function trainSvg(sel){const nw=G.wagons,ghost=nw<3,WW=44,GP=5,LW=62,far=ltFar(),lamp=ltLamp(),bl=ltBeam(),cone=26+far*9,sk=skinC();
 let x=4,parts='';const hl=k=>sel===k?' class="hl"':'';
 if(ghost){parts+=`<g${hl('wagon')}><rect x="${x}" y="17" width="${WW}" height="21" rx="3" fill="rgba(255,255,255,.06)" stroke="#a07a4f" stroke-width="2" stroke-dasharray="4 3"/><path d="M${x+WW/2} 21v13M${x+WW/2-6.5} 27.5h13" stroke="#7cd05a" stroke-width="3.5" stroke-linecap="round"/></g>`;x+=WW+GP}
 for(let i=0;i<nw;i++){const cx=x+WW/2;
  parts+=`<circle cx="${cx}" cy="8" r="${7+lamp*2.6}" fill="#ffd27a" opacity="${.12+.05*lamp}"/>`
   +`<rect x="${x}" y="17" width="${WW}" height="21" rx="3" fill="#a0683a" stroke="#24150c" stroke-width="2"/><path d="M${x} 25h${WW}" stroke="#6e4424" stroke-width="1.5"/>`
   +`<path d="M${x+5} 17q5-6 10 0q4-5 8 0" fill="#ffd04a" stroke="#24150c" stroke-width="1.2"/><circle cx="${x+10}" cy="41" r="5" fill="#3b3f46" stroke="#24150c" stroke-width="1.5"/><circle cx="${x+WW-10}" cy="41" r="5" fill="#3b3f46" stroke="#24150c" stroke-width="1.5"/>`
   +`<g${hl('lamp')}><path d="M${cx} 17V10" stroke="#24150c" stroke-width="1.6"/><rect x="${cx-3.2}" y="3.5" width="6.4" height="7" rx="1.5" fill="#ffd27a" stroke="#24150c" stroke-width="1.4"/></g>`
   +`<path d="M${x+WW} 30h${GP}" stroke="#24150c" stroke-width="2"/>`;x+=WW+GP}
 const lx=x;parts+=(far>=0?`<path d="M${lx+LW} 24L${lx+LW+cone} ${17-far*2}V${33+far*2}z" fill="#fff3b0" opacity="${.22+far*.08}"/>`:'')
  +`<g${hl('armor')}><rect x="${lx+18}" y="19" width="${LW-22}" height="19" rx="7" fill="${sk[0]}" stroke="#24150c" stroke-width="2"/>${[...Array(G.armor)].map((_,i)=>`<rect x="${lx+22+i*12}" y="30" width="10" height="7" rx="1.5" fill="#c3cad3" stroke="#24150c" stroke-width="1.2"/>`).join('')}</g>`
  +`<rect x="${lx}" y="9" width="22" height="29" rx="2" fill="${sk[2]}" stroke="#24150c" stroke-width="2"/><rect x="${lx+4}" y="13" width="9" height="8" rx="1.5" fill="#ffe9a8" stroke="#24150c" stroke-width="1.2"/><rect x="${lx-2}" y="6" width="26" height="4.5" rx="2" fill="${sk[4]}" stroke="#24150c" stroke-width="1.6"/>`
  +`<rect x="${lx+LW-16}" y="8" width="7" height="12" fill="#2e3036" stroke="#24150c" stroke-width="1.6"/><rect x="${lx+LW-17.5}" y="5.5" width="10" height="3.5" fill="#2e3036" stroke="#24150c" stroke-width="1.4"/>`
  +`<g${hl('far')}><circle cx="${lx+LW-2}" cy="24" r="${4+far*.6}" fill="#ffe08a" stroke="#24150c" stroke-width="1.8"/></g>`
  +`<g${hl('beam')}>${bl?`<path d="M${lx+11} 6V1" stroke="#24150c" stroke-width="1.6"/><rect x="${lx+6}" y="-4" width="10" height="6" rx="1.5" fill="#3b3f46" stroke="#24150c" stroke-width="1.4"/><circle cx="${lx+15}" cy="-1" r="2" fill="#f6fbff"/>`:`<rect x="${lx+6}" y="-4" width="10" height="8" rx="2" fill="none" stroke="#a07a4f" stroke-width="1.4" stroke-dasharray="2 2"/>`}</g>`
  +`<g${hl('rep')}>${G.hp<hpMax()?`<path d="M${lx+30} 12l5-6" stroke="#ff8a5a" stroke-width="2.4" stroke-linecap="round"/><circle cx="${lx+36}" cy="5" r="2" fill="#ff8a5a"/>`:''}</g>`
  +[8,30,52].map(d=>`<circle cx="${lx+d}" cy="41" r="${d===8?5:6}" fill="#3b3f46" stroke="#24150c" stroke-width="1.5"/>`).join('');
 const VW=lx+LW+cone*.7;return`<svg class="tsvg" viewBox="0 -8 ${VW.toFixed(0)} 56" preserveAspectRatio="xMidYMid meet"><path d="M0 47.5H${VW}" stroke="#6e4424" stroke-width="2"/>${parts}</svg>`}
function tabCar(gold){if(!EQK.includes(eqSel))eqSel='far';const mx=hpMax(),I=eqInfo(eqSel,gold);
 const tiles=EQK.map(k=>{const q=eqInfo(k,gold);const pips=q.max?`<span class="pp">${'<i class="on"></i>'.repeat(Math.max(0,k==='wagon'?q.lv-1:q.lv))}${'<i></i>'.repeat(Math.max(0,k==='wagon'?q.max-q.lv:q.max-q.lv))}</span>`:'';
  const pr=q.locked?`<small class="lk">${ICON.lock} Oficina</small>`:k==='beam'?'<small>Oficina</small>':q.max&&q.lv>=q.max?'<small>Máx.</small>':q.cost>0?`<span class="pr${gold<q.cost?' no':''}">${coin(q.cost)}</span>`:'<small>Cheio</small>';
  return`<button class="eqt${k===eqSel?' on':''}${q.locked?' locked':''}" data-a="eq" data-k="${k}">${q.ic}<b>${q.n}</b>${pips}${pr}</button>`}).join('');
 const up=(a,b)=>`<b>${a}${b!=null&&b!==a?` <em>→ ${b}</em>`:''}</b>`;
 return`<div class="hpbig"><div class="row"><span>Vida do carrinho</span><b>${Math.ceil(G.hp)} / ${mx}</b></div><div class="bar"><i style="width:${G.hp/mx*100}%"></i></div></div>
  <div class="tsch">${trainSvg(eqSel)}</div><div class="eqg">${tiles}</div>
  <div class="eqd"><div class="eqh">${I.ic}<div><b>${I.n}</b>${I.max?`<span class="lv">${'<i class="on"></i>'.repeat(Math.max(0,eqSel==='wagon'?I.lv-1:I.lv))}${'<i></i>'.repeat(Math.max(0,eqSel==='wagon'?I.max-I.lv:I.max-I.lv))}</span>`:''}</div></div>
  <p>${I.desc}${LT.isDark&&(eqSel==='far'||eqSel==='lamp')?' <b class="dk">Está escuro agora!</b>':''}</p>${I.st.length?`<div class="tst">${I.st.map(([l,a,b])=>`<span>${l} ${up(a,b)}</span>`).join('')}</div>`:''}${I.note?`<p class="nt">${I.note}</p>`:''}
  <button class="btn" data-a="${I.a||'none'}" ${I.dis?'disabled':''}>${I.btn}</button></div>`}
function toolInfo(k,lv){const T=TOOLS[k],i=Math.max(0,lv-1);
 if(k==='dyn')return`${2+lv} cargas · ${Math.round(80*(1+.3*(lv-1)))} de dano`;
 if(k==='rep')return`Conserta ${Math.round(T.heal[i]*100)}% · recarga ${T.cd[i]}s`;
 if(k==='ovr')return`${T.dur[i]}s de tiro rápido · recarga ${T.cd[i]}s`;
 if(k==='frz')return`Congela ${T.dur[i]}s · recarga ${T.cd[i]}s`;
 return`${T.n[i]} bombas de ${T.dmg[i]} · recarga ${T.cd[i]}s`}
function tabTool(gold){const av=availK(avW());
 return`<div class="sec-t">Ferramentas do maquinista</div><div class="tiles t3">${TOOLK.map((k,ix)=>{const T=TOOLS[k];
  if(!av.includes(k)){const w=unlockWK(k);return`<div class="tile ttile locked" title="${T.desc}">${ICON[k]}<b>${T.name}</b><small>${ICON.lock} Mundo ${w+1}</small></div>`}
  const lv=k==='dyn'?G.dynLv+1:G.tl[k],max=k==='dyn'?3:2,cost=k==='dyn'?(G.dynLv<2?T.cost[G.dynLv]:0):(lv<2?T.cost[lv]:0);
  const lbl=lv===0?'Comprar':lv>=max?'Máximo':'Melhorar';
  return`<button class="tile ttile${lv?' own':''}" data-a="tool" data-k="${k}" title="${T.desc}" ${lv>=max||gold<cost?'disabled':''}><i class="key">${ix+1}</i>${ICON[k]}<b>${T.name}</b><span class="pp">${'<i class="on"></i>'.repeat(lv)}${'<i></i>'.repeat(max-lv)}</span><small class="inf">${lv?toolInfo(k,lv):T.desc}</small><span class="pr">${lv<max?lbl+' '+coin(cost):lbl}</span></button>`}).join('')}</div>`}
function tabRoute(){const n=G.ns+1,types=wavePreview(G.wi,n),boss=W.world.boss,dist=Math.round(W.st[n]-W.st[G.ns]);
 return`<div class="nextst"><b>${W.names[n]}</b><small>Onda ${n} de ${NWAVES} · ${dist} m · ${WXNAME[ENV.type]}</small></div>
  <div class="sec-t">Inimigos à frente</div><div class="chips">${types.map(t=>`<span class="chip${t===boss?' boss':''}" style="--ec:${ECOL[t]||'#fff'}">${porImg(t)||`<i style="background:${ECOL[t]||'#fff'}"></i>`}${ETYPES[t].name}${t===boss?' · chefe':''}</span>`).join('')}</div>
  <div class="sec-t">Escolha o caminho</div><div class="routes">
   <button class="rcard${!G.riskNext?' on':''}" data-a="risk" data-v="0"><svg class="rsv" viewBox="0 0 80 28"><path d="M3 20H77" stroke="#c9ced6" stroke-width="4" stroke-linecap="round"/><path d="M3 20H77" stroke="#5a3a26" stroke-width="1.4" stroke-dasharray="2 4"/></svg><b>Trilho principal</b><small>Segue reto, viagem normal.</small></button>
   ${W.det[n]?`<button class="rcard danger${G.riskNext?' on':''}" data-a="risk" data-v="1"><svg class="rsv" viewBox="0 0 80 28"><path d="M3 20H77" stroke="#8a8f98" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M14 20C24 20 24 5 34 5H46C56 5 56 20 66 20" fill="none" stroke="#d6573f" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="5" r="4" fill="#1c0f07" stroke="#fff3dc" stroke-width="1.5"/></svg><b>☠ Atalho perigoso</b><small>O trilho se divide no meio do trecho. No desvio: quase o dobro de inimigos, 2 emboscadas e elites. Prêmio: <b>um baú escondido</b>.</small></button>`:`<div class="rcard off"><b>Sem atalho</b><small>Nenhum desvio neste trecho.</small></div>`}</div>`}
function renderShop(){if(G.riskNext&&!W.det[G.ns+1])G.riskNext=false;const i=G.ns,gold=Math.floor(G.gold),sh=$('shop');
 const tip=TIPS[G.wi][Math.min(i,4)],info=shopInfo.bonus?`<span class="hbon">Onda ${i} vencida · +${shopInfo.bonus} ouro${shopInfo.rep>0?` · +${shopInfo.rep} vida`:''}</span>`:'';
 const tabs=[['tur','Torres'],['car','Trem'],['tool','Ferramentas'],['route','Rota']];
 const body=shopTab==='tur'?tabTur(gold):shopTab==='car'?tabCar(gold):shopTab==='tool'?tabTool(gold):tabRoute();
 const st=sh.querySelector('.sh-body')?.scrollTop||0;
 sh.innerHTML=`<div class="sh-head"><div><small>${W.world.name} · ${i===0?'ponto de partida':'estação '+i+' de '+NWAVES}</small><h2>${W.names[i]}</h2>${info}</div><div class="sh-gold">${coin(gold)}</div><button class="shmin" data-a="min" aria-label="${shopMini?'Abrir loja':'Recolher loja'}">${shopMini?'▴':'▾'}</button></div>
  <div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button role="tab" data-a="tab" data-t="${k}" class="${shopTab===k&&!shopMini?'on':''}">${l}${k==='route'&&G.riskNext?'<i class="dot"></i>':''}</button>`).join('')}</div>
  <div class="mhint">Toque nos círculos do trem para construir e melhorar</div><div class="sh-body"><div class="tip${shopTab==='route'?'':' tx2'}"><span class="face"></span><span><b>Mecânico:</b> ${tip}</span></div>${body}</div>
  <div class="sh-foot"><button class="btn${G.riskNext?' red':''}" data-a="go">Partir para ${W.names[i+1]||''}${G.riskNext?' · atalho':''} ▶</button></div>`;
 sh.classList.toggle('mini',shopMini);stagsRender(gold);if(ringI>=0||ringE)ringRender();if(shopInfo._keepScroll)sh.querySelector('.sh-body').scrollTop=st;shopInfo._keepScroll=false;if(TUT.step>=0)tutMark()}
function sellValue(t){let v=TTYPES[t.type].cost;for(let l=1;l<t.lvl;l++)v+=upCost(t.type,l);return v*.6}
function spend(c){if(G.gold<c){sfx('deny');return false}G.gold-=c;sfx('buy');return true}
function shopClick(ev){const b=ev.target.closest('[data-a]');if(!b||b.disabled)return;auInit();const a=b.dataset.a;const sl=G.slots[G.sel];shopInfo._keepScroll=true;
 if(a==='tab'){shopTab=b.dataset.t;shopMini=false;sfx('tab');shopInfo._keepScroll=false}
 else if(a==='min'){shopMini=!shopMini;sfx('tab');shopInfo._keepScroll=false}
 else if(a==='sel'){G.sel=+b.dataset.i;sfx('click')}
 else if(a==='buy'){const t=b.dataset.t;if(sl&&!sl.tur&&spend(tCost(t))){setTurret(sl,t,1,'near');popTurret(sl);tutEv('buy')}}
 else if(a==='up'){if(sl&&sl.tur&&sl.tur.lvl<3&&spend(upCost(sl.tur.type,sl.tur.lvl))){setTurret(sl,sl.tur.type,sl.tur.lvl+1);popTurret(sl)}}
 else if(a==='sell'){if(sl&&sl.tur){G.gold+=sellValue(sl.tur);setTurret(sl,null);sfx('coin')}}
 else if(a==='prio'){if(sl&&sl.tur){sl.tur.prio=b.dataset.p;sfx('click')}}
 else if(a==='wagon'){if(G.wagons<3&&spend(WAGON_COST[G.wagons-1])){const ts=G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl,s.tur.prio]:null);G.wagons++;G.hp+=90;rebuildTrain(ts);G.sel=G.slots.length-2;const c=G.cars[G.cars.length-1];dust(c.cx,c.cy,c.cz,10)}}
 else if(a==='eq'){eqSel=b.dataset.k;sfx('click')}
 else if(a==='far'||a==='lamp'){ltBuy(a)}
 else if(a==='rep'){const c=Math.ceil((hpMax()-G.hp)*.6);if(c>0&&spend(c)){G.hp=hpMax();sfx('repair');for(const cc of G.cars)sparks(cc.cx,cc.cy+1,cc.cz,10,'#bff0a8')}}
 else if(a==='armor'){if(G.armor<3&&spend(ARMOR_COST[G.armor])){G.armor++;G.hp+=45;sfx('clank')}}
 else if(a==='tool'){const k=b.dataset.k;if(k==='dyn'){if(G.dynLv<2&&spend(TOOLS.dyn.cost[G.dynLv])){G.dynLv++;G.dyn=dynMax()}}else{const lv=G.tl[k];if(lv<2&&spend(TOOLS[k].cost[lv])){G.tl[k]++;buildTools()}}}
 else if(a==='risk'){G.riskNext=b.dataset.v==='1'&&!!W.det[G.ns+1];sfx(G.riskNext?'warn':'click')}
 else if(a==='go'){depart();return}
 renderShop()}
function popTurret(sl){sl.anchor.getWorldPosition(_v);sparks(_v.x,_v.y+.6,_v.z,12,'#ffe08a');sl.tur.model.g.scale.setScalar(.2);sl.tur.pop=0}

/* ---------- telas ---------- */
function hideOv(){['pause','over','win','worlds','ofc'].forEach(i=>$(i).classList.add('hidden'))}
function showTitle(){G.state='title';G.paused=false;hud(false);hideOv();closeShop();$('title').classList.remove('hidden');
 const sv=loadSave();const bc=$('bCont');if(sv&&(sv.ns>0||sv.end&&sv.end.leg>0)){const wd=sv.end?endWorld(sv.end.leg,sv.end.seed):WORLDS[sv.wi];bc.classList.remove('hidden');bc.innerHTML=`Continuar<small>${wd.name} · ${wd.names[sv.ns]}</small>`}else bc.classList.add('hidden');
 G.end=null;setTimeout(achCheck,600);$('titlePep').innerHTML=PROF.pep||PROF.st.pepTot?pep(PROF.pep)+' pepitas':'';const rec2=loadRec();$('bEnd').classList.toggle('locked',!(rec2.w[0]&&rec2.w[0].done));$('bEnd').querySelector('small').textContent=rec2.w[0]&&rec2.w[0].done?(rec2.end?'Recorde: '+rec2.end.dist+' m':'Trilho sem fim, cada vez mais difícil'):'Conclua o Vale Dourado para liberar';
 const rec=loadRec(),stars=rec.w.reduce((a,r)=>a+(r&&r.stars||0),0);$('titleStars').innerHTML=stars?`<span class="st">★</span> ${stars} / ${WORLDS.length*3} estrelas`:'';
 clearWorld();G.wagons=1;G.ns=0;G.s=W.st[0];rebuildTrain([null,['gat',1],null]);G.focus.copy(trainCenter());musSong(W.world.music);musMode('calm')}
function showWorlds(){const rec=loadRec(),un=rec.unlocked||1;$('title').classList.add('hidden');
 $('wgrid').innerHTML=WORLDS.map((w,i)=>{const r=rec.w[i]||{},lock=i>=un;const st=[0,1,2].map(k=>`<i class="${k<(r.stars||0)?'on':''}">★</i>`).join('');
  const news=[...w.unlockT.map(t=>TTYPES[t].name),...w.unlockK.map(k=>TOOLS[k].name)];
  return`<button class="wcard${lock?' locked':''}" data-w="${i}" ${lock?'disabled':''} style="--c1:${w.col};--c2:${w.col2}"><div class="wban"><span class="wn">Mundo ${i+1}</span>${lock?ICON.lock:`<span class="wst">${st}</span>`}</div>
   <div class="wbody"><b>${w.name}</b><small>${w.sub}</small>${lock?`<span class="wlk">Complete ${WORLDS[i-1].name} para liberar</span>`:`<span class="wnew">${i===0?'Torres':'Novidades'}: ${news.join(', ')}</span>${r.done?`<span class="wrec">Recorde ${r.score} pts · ${fmtT(r.time)}</span>`:'<span class="wrec">Ainda não concluído</span>'}`}</div></button>`}).join('');
 $('worlds').classList.remove('hidden')}
async function pickWorld(wi){auInit();sfx('click');$('worlds').classList.add('hidden');if(wi===0)tutStart();await startFrom(null,wi);banner(WORLDS[wi].name,WORLDS[wi].sub)}
function showOver(){const cp=G.cp,pr=G.pepRun?` Você ganhou ${G.pepRun} pepitas para a Oficina.`:'';if(G.end){const r=G.endRes||{dist:Math.round(endDist())};$('overTxt').textContent=`A Expedição percorreu ${r.dist} m e chegou ao trecho ${G.end.leg+1}.${r.newRec?' Novo recorde!':r.prev?' Recorde: '+r.prev+' m.':''}${pr}`}else $('overTxt').textContent=`Você chegou a ${Math.round(G.s/TL*100)}% do caminho e derrotou ${G.kills} inimigos.${pr}`;$('bRetry').textContent='Tentar de novo em '+W.names[cp?cp.ns:0];$('over').classList.remove('hidden')}
function showWin(){const r=G.lastRes||{stars:1,score:0},w=WORLDS[G.wi];hud(false);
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
 cv.addEventListener('pointerdown',e=>{auInit();if(G.paused)return;if(ringI>=0||ringE){ringClose();sfx('click')}if(G.state==='play'){const p=groundPick(e.clientX,e.clientY);throwDyn(p.x,p.z)}});
 cv.addEventListener('pointermove',e=>{G.mouse.x=e.clientX;G.mouse.y=e.clientY;G.mouse.in=e.pointerType==='mouse'});
 cv.addEventListener('pointerleave',()=>G.mouse.in=false);
 cv.addEventListener('wheel',e=>{e.preventDefault();G.userZoom=clamp(G.userZoom*(e.deltaY>0?.92:1.08),.72,1.45)},{passive:false});
 addEventListener('keydown',e=>{auInit();const k=e.key.toLowerCase();if(e.target.tagName==='INPUT'&&k!=='escape')return;
  if(k===' '){e.preventDefault();if(G.state==='play'&&!G.paused)dynAtCursor()}
  if(k>='1'&&k<='5'&&G.state==='play'&&!G.paused){const t=TOOLK[+k-1];if(t==='dyn')dynAtCursor();else useTool(t)}
  if(k==='escape'&&(ringI>=0||ringE)){ringClose();return}if(k==='escape'||k==='p'){if(!$('worlds').classList.contains('hidden')&&k==='escape'){$('worlds').classList.add('hidden');$('title').classList.remove('hidden')}else if(!$('ofc').classList.contains('hidden')&&k==='escape')$('bOBack').click();else togglePause()}
  if(k==='m')setMute(!AU.on);
  if(k==='enter'&&G.state==='station'&&!G.paused)depart();if(k==='enter'&&G.state==='title'&&!$('title').classList.contains('hidden'))$('bStart').click()});
 $('bDyn').addEventListener('click',()=>{auInit();autoDyn()});
 $('stags').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||G.state!=='station')return;auInit();if(b.dataset.e){const k=b.dataset.e;if(ringE===k){ringClose();sfx('click');return}ringClose();ringE=k;sfx('click');renderShop();return}
 const i=+b.dataset.i;if(ringI===i){ringClose();sfx('click');return}ringE=null;G.sel=i;ringI=i;shopTab='tur';sfx('click');shopInfo._keepScroll=false;renderShop()});
 $('ring').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||(ringI<0&&!ringE))return;const a=b.dataset.a;
  if(ringE){if(a==='einfo'){eqSel=ringE;shopTab='car';shopMini=false;ringClose();sfx('tab');renderShop();return}shopClick(e);if(a==='wagon')ringClose();return}
  G.sel=ringI;shopClick(e);if(a==='buy'||a==='sell')ringClose()});
 $('tools').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){auInit();useTool(b.dataset.k)}});
 $('shop').addEventListener('click',e=>{ringClose();shopClick(e)});
 $('wgrid').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b&&!b.disabled)pickWorld(+b.dataset.w)});
 $('bWBack').onclick=()=>{$('worlds').classList.add('hidden');$('title').classList.remove('hidden')};
 $('bPause').onclick=togglePause;$('bResume').onclick=togglePause;
 const quit=()=>{G.paused=false;if(TUT.step>=0){TUT.step=-1;$('coach').classList.add('hidden')}showTitle()};$('bQuit').onclick=quit;$('bQuit2').onclick=quit;
 $('bStart').onclick=()=>{auInit();sfx('click');showWorlds()};
 $('bHow').onclick=()=>{auInit();sfx('click');const t=$('title');t.classList.toggle('howOn');$('bHow').textContent=t.classList.contains('howOn')?'Fechar':'Como jogar'};
 $('bCont').onclick=async()=>{auInit();const sv=loadSave();$('title').classList.add('hidden');await startFrom(sv);banner(W.world.name,'De volta a '+W.names[sv.ns])};
 $('bEnd').onclick=()=>{if($('bEnd').classList.contains('locked')){sfx('deny');return}startEndless()};$('bOfc').onclick=()=>{auInit();sfx('click');showOfc()};
 $('ofc').addEventListener('click',ofcClick);$('bOBack').onclick=()=>{$('ofc').classList.add('hidden');showTitle()};
 $('bRetry').onclick=()=>{$('over').classList.add('hidden');startFrom(G.cp)};
 $('bAgain').onclick=()=>{$('win').classList.add('hidden');showTitle();showWorlds()};
 $('bNext').onclick=()=>{$('win').classList.add('hidden');pickWorld(G.wi+1)};
 fsInit();$('bGfx').onclick=gfxCycle;if($('bGfx2'))$('bGfx2').onclick=()=>{auInit();gfxCycle()};$('bMute').onclick=()=>setMute(!AU.on);$('bSkip').onclick=()=>{sfx('click');tutEnd()};
 const vol=()=>{const m=$('vMus').value/100,s=$('vSfx').value/100;auVol(m,s);try{localStorage.setItem('fimdalinha.vol',JSON.stringify({m,s}))}catch(e){}};
 $('vMus').oninput=vol;$('vSfx').oninput=()=>{vol();sfx('coin',.08)};
 addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.state==='play'&&!G.paused)togglePause()})}
function setMute(on){auMute(on);$('bMute').innerHTML=on?SND_ON:SND_OFF;try{localStorage.setItem('fimdalinha.mute',on?'0':'1')}catch(e){}}
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);const a=w/h,base=24;let vw,vh;if(a>=1){vh=base;vw=base*a}else{vw=base*1.08;vh=vw/a}
 camera.left=-vw/2;camera.right=vw/2;camera.top=vh/2;camera.bottom=-vh/2;camera.updateProjectionMatrix();if(typeof postSize==='function')postSize()}

/* ---------- laço ---------- */
let last=0,selRing,rangeRing,reticle;
function ambient(dt){if(!G.bio)return;const b=bioAt(G.focusS||0),f=G.focus;const rx=()=>f.x+R(-28,28),rz=()=>f.z+R(-28,28);
 let n=dt*16*b.lava;while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+.2,z,R(-.3,.3),R(1.5,3),R(-.3,.3),R(1.8,3),R(.08,.14),0,pick(['#ff8a3a','#ffb84a','#ff5a2a']),{drag:.4})}
 n=dt*9*b.mine;while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+R(1,4),z,R(-.3,.3),R(.1,.5),R(-.3,.3),R(2.5,4),R(.06,.1),0,pick(['#7ff0ff','#b38cff']),{drag:.2})}
 n=dt*6*b.canyon*(.5+ENV.cur.dust*1.5);while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+R(.5,3),z,R(1,2.5),R(-.1,.3),R(-.5,.5),R(2,3.5),R(.06,.1),0,'#f3d6a8',{drag:.1})}
 dayAmbient(dt,b,rx,rz)}
function update(dt){G.clock+=dt;if(G.state==='play')G.time+=dt;
 updTrain(dt);if(G.state==='play'){updWaves(dt);updEvents(dt);updFeat(dt)}else if(G.events.length)updEvents(dt);
 for(const e of G.enemies)updEnemy(e,dt);
 for(let i=G.enemies.length-1;i>=0;i--){const e=G.enemies[i];if(e.remove){scene.remove(e.m.root);if(e.hpb)scene.remove(e.hpb);if(G.boss===e){G.boss=null;showBoss(false)}if(G.block===e)G.block=null;G.enemies.splice(i,1)}
  else if(e.hpb){const hb=e.type==='brute'||e.d.stat;e.hpb.position.set(e.x,e.y+(e.type==='balloon'?2.2:e.d.fly?.8:e.d.stat?3.2:2.1*e.d.sc*(e.type==='brute'?1.25:1)),e.z);e.hpb.quaternion.copy(camera.quaternion);e.hpb.scale.setScalar(hb?1.5:.9)}}
 updTurrets(dt);updProj(dt);updMarks(dt);ambient(dt);PF.update(dt);PL.update(dt);PC.update(dt);BM.update(dt);fxUpdate(dt);softUpdate(dt);tutTick(dt);updCamera(dt);envUpdate(dt);ltUpdate(dt);stagsUpdate();
 for(const sl of G.slots)if(sl.tur&&sl.tur.pop!==undefined){sl.tur.pop+=dt*4;const k=Math.min(1,sl.tur.pop);sl.tur.model.g.scale.setScalar(k<1?.2+.8*k+Math.sin(k*Math.PI)*.3:1);if(k>=1)delete sl.tur.pop}
 for(const n of G.npcs){const near=Math.abs(n.s-G.focusS)<60;n.r.root.visible=near;if(!near)continue;const wave=(G.state==='station'&&G.ns===n.i)||(G.state==='title'&&n.i===0);
  n.r.armR.rotation.x=wave?-2.6+Math.sin(G.clock*8)*.35:Math.sin(G.clock*1.5+n.i)*.08;n.r.armR.rotation.z=wave?.3:0;n.r.body.position.y=n.r.d.hip+Math.sin(G.clock*2+n.i)*.02}
 const sl=G.state==='station'?G.slots[G.sel]:null;selRing.visible=rangeRing.visible=!!sl&&shopTab==='tur';
 if(sl){sl.anchor.getWorldPosition(_v);selRing.position.set(_v.x,_v.y+.06,_v.z);selRing.scale.setScalar(1+Math.sin(G.clock*6)*.08);
  if(sl.tur){const r=TTYPES[sl.tur.type].lv[sl.tur.lvl-1].range;rangeRing.scale.setScalar(r);rangeRing.position.set(_v.x,G.cars[0].cy-RAILY+.25,_v.z)}else rangeRing.visible=false}
 reticle.visible=G.state==='play'&&G.mouse.in&&!G.paused;
 if(reticle.visible){const p=groundPick(G.mouse.x,G.mouse.y),L=locoTop();reticle.position.set(p.x,p.y+.2,p.z);const ok=G.dyn>=1&&Math.hypot(p.x-L.x,p.z-L.z)<=DYN_RANGE;reticle.material.color.set(ok?'#fff3dc':'#ff5a4a');reticle.material.opacity=ok?.6:.4;reticle.rotation.y+=dt}
 if(spot&&G.cars[0]){const c=G.cars[0];c.lamp.getWorldPosition(_v);spot.position.copy(_v);spot.target.position.set(_v.x+c.fx*14,_v.y-2,_v.z+c.fz*14);spot.target.updateMatrixWorld()}
 if(W.water&&W.world.liquid==='lava')W.water.material.color.setRGB(1,.38+Math.sin(G.clock*1.3)*.05,.1);
 if(G.state==='win'){G.fwT-=dt;if(G.fwT<=0){G.fwT=R(.25,.5);const p=tpos(W.st[W.st.length-1]-6+R(-8,8),{});const x=p.x+R(-6,6),z=p.z+R(-6,6),y=p.y+R(8,13),col=pick(['#ff5a4a','#ffd23f','#4fb6e0','#7cd05a','#ff8fd0','#ffffff']);
  for(let k=0;k<26;k++){const a=R(0,TAU),b=R(-1,1),sp=R(4,7);PF.emit(x,y,z,Math.cos(a)*Math.sqrt(1-b*b)*sp,b*sp,Math.sin(a)*Math.sqrt(1-b*b)*sp,R(.8,1.3),R(.16,.24),0,col,{grav:5,drag:1.6})}sfx('pop',0,x,z)}}
 if(G.state==='play'||G.state==='station')hudUpdate()}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,Math.max(.001,(now-last)/1000));last=now;
 if(G.state!=='loading'&&!G.paused)update(dt);
 postRender(dt);if(G.state==='play'&&!G.paused)postAuto(dt);numsUpdate(G.paused?0:dt,camera,innerWidth,innerHeight)}

/* ---------- início ---------- */
const tick=()=>new Promise(r=>setTimeout(r,16));
async function loadWorld(wi,wd){const L=$('loading'),lf=$('loadFill');$('loadTxt').textContent=(wd||WORLDS[wi]).name;L.classList.remove('hidden');lf.style.width='0%';const prev=G.state;G.state='loading';
 const prog=async p=>{lf.style.width=p+'%';await tick()};clearWorld();G.npcs=[];G._fi=undefined;
 envClear();await buildWorld(wi,prog,wd);envPick(0,true);DAY.tod=.3;
 W.stationObjs.forEach(({g,i})=>{const r=mechRig();const sd=stationSide(W.st[i]-6);r.root.position.set(1.5,.9,sd*3.3);r.root.rotation.y=sd>0?Math.PI:0;g.add(r.root);G.npcs.push({r,i,s:W.st[i]})});
 G.wi=wi;await prog(100);L.classList.add('hidden');G.state=prev==='loading'?'title':prev}
async function init(){
 renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
 const mobile=Math.min(innerWidth,innerHeight)<600;renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.75:2));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color('#a6dcf3');scene.fog=new THREE.Fog('#a6dcf3',128,215);
 camera=new THREE.OrthographicCamera(-1,1,1,-1,1,420);postInit();gfxLoad();resize();
 hemi=new THREE.HemisphereLight(0xd8f1ff,0x6a8a4a,.78);scene.add(hemi);
 sun=new THREE.DirectionalLight(0xfff3dc,.92);sun.castShadow=true;const S=sun.shadow;S.mapSize.set(mobile?1024:2048,mobile?1024:2048);
 Object.assign(S.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:130});S.bias=-.0006;S.normalBias=.04;scene.add(sun,sun.target);
 spot=new THREE.SpotLight(0xfff0c0,0,34,.62,.55,1.2);scene.add(spot,spot.target);dayInit();ltInit();gfxApply();
 try{await Promise.race([document.fonts.load('40px "Lilita One"'),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 $('loadTxt').textContent='Carregando modelos';await loadAssets(p=>{$('loadFill').style.width=Math.round(p*100)+'%'});
 enemyGeos();for(const t in ETYPES)enemyPortrait(t);
 fxInit(scene);
 PF=new Parts(scene,1600,BOX(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff}));
 PL=new Parts(scene,900,ICO(.5,0),new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true}));
 PC=new Parts(scene,160,CYL(.5,.5,.18,10).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0xffc531,emissive:0x5a3a00}));
 BM=new Beams(scene,300);numsInit();envInit(scene);softInit(scene);
 const rg=new THREE.RingGeometry(.62,.8,32);rg.rotateX(-Math.PI/2);selRing=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0xffd04a,transparent:true,opacity:.95,depthTest:false}));selRing.renderOrder=5;scene.add(selRing);
 const rr=new THREE.RingGeometry(.97,1,64);rr.rotateX(-Math.PI/2);rangeRing=new THREE.Mesh(rr,new THREE.MeshBasicMaterial({color:0xfff3dc,transparent:true,opacity:.3,depthTest:false}));rangeRing.renderOrder=4;scene.add(rangeRing);
 const ret=new THREE.RingGeometry(4.45,4.75,48);ret.rotateX(-Math.PI/2);reticle=new THREE.Mesh(ret,new THREE.MeshBasicMaterial({color:0xfff3dc,transparent:true,opacity:.8,depthTest:false}));reticle.renderOrder=6;scene.add(reticle);
 let muted=false;try{muted=localStorage.getItem('fimdalinha.mute')==='1';const v=JSON.parse(localStorage.getItem('fimdalinha.vol'));if(v){AU.vol.m=v.m;AU.vol.s=v.s}}catch(e){}
 AU.on=!muted;$('bMute').innerHTML=AU.on?SND_ON:SND_OFF;$('bPause').innerHTML=PAUSEI;$('bDyn').querySelector('.in').innerHTML=ICON.dyn;$('vMus').value=Math.round(AU.vol.m*100);$('vSfx').value=Math.round(AU.vol.s*100);
 bindInput();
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
function fsEnter(){const e=document.documentElement;try{const r=e.requestFullscreen?e.requestFullscreen({navigationUI:'hide'}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(err){}}
function fsExit(){try{const r=document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(err){}}
function fsToggle(){auInit();sfx('click');if(fsEl()){fsExit();fsUserOff=true}else{fsEnter();fsUserOff=false}try{localStorage.setItem('fimdalinha.fs',fsUserOff?'0':'1')}catch(e){}}
/* no celular, entra em tela cheia no primeiro toque em Jogar/Continuar/Expedição */
function fsAuto(){if(fsTouch()&&fsCan()&&!fsApp()&&!fsEl()&&!fsUserOff)fsEnter()}
function fsSync(){const b=$('bFs');if(b){b.innerHTML=fsEl()?FS_OFF:FS_ON;b.setAttribute('aria-label',fsEl()?'Sair da tela cheia':'Tela cheia')}setTimeout(resize,60);setTimeout(resize,400)}
function fsInit(){const b=$('bFs');if(!fsCan()||fsApp())b.classList.add('hidden');b.onclick=fsToggle;fsSync();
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
 renderer.setPixelRatio(Math.min(dpr,q===0?1:q===1?1.5:mob?2:2));
 const ms=q===0?1024:q===1?2048:(mob?2048:4096);const S=sun.shadow;if(S.mapSize.x!==ms){S.mapSize.set(ms,ms);if(S.map){S.map.dispose();S.map=null}}
 const st=q===0?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;if(renderer.shadowMap.type!==st){renderer.shadowMap.type=st;renderer.shadowMap.needsUpdate=true;scene&&scene.traverse(o=>{if(o.material&&o.material.needsUpdate!==undefined)o.material.needsUpdate=true})}
 gfxDecorShadows();resize()}
function gfxDecorShadows(){const on=POST.q>0;for(const c of W.cells||[])for(const im of c.g.children)if(im.userData.cast)im.castShadow=on}
function gfxCycle(){POST.q=(POST.q+2)%3;POST.auto=false;try{localStorage.setItem('fimdalinha.gfx',POST.q)}catch(e){}gfxBtn();gfxApply();sfx('click');toast('Gráficos: '+['Leve','Médio','Alto'][POST.q],['Mais leve: sem efeitos e menos sombras','Equilíbrio entre beleza e desempenho','Máximo: sombras nítidas e todos os efeitos'][POST.q])}
