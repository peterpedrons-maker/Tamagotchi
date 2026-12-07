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
for(const k in MAT)MAT[k].userData.keep=1;
function mesh(geo,mat=MAT.vc,cast=true,recv=false){const m=new THREE.Mesh(geo,mat);m.castShadow=cast;m.receiveShadow=recv;m.userData.mat=mat;return m}
const $=id=>document.getElementById(id);
/* ================= mundo: biomas, trilho, terreno, cenário, estações ================= */
const W={st:[],names:[],chunks:[],stationObjs:[],root:null,world:null,wi:-1};
let TN,TL,TDS,TX,TZ,TY,TAX,TAZ,TCU;
const RAILY=.38,WATERY=-2.35;
const CAMH=[-Math.SQRT1_2,Math.SQRT1_2];   // direção horizontal (alvo → câmera)
const hex=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const terr=(h,step)=>{const f=h/step,fl=Math.floor(f);return(fl+sstep(.3,.7,f-fl))*step};

const TC={gP1:hex('#86cc58'),gP2:hex('#62ad45'),gP3:hex('#a4d566'),sand:hex('#e8d59a'),wet:hex('#bfae78'),rockP:hex('#a7a093'),
 cFloor:hex('#e6ad6c'),cFloor2:hex('#d99a5e'),cBands:['#d97b4b','#c3603c','#eba96d','#b9503a','#de8b56'].map(hex),
 mFloor:hex('#6a6188'),mFloor2:hex('#776d97'),mWall:['#4e4670','#453e64','#5a5180'].map(hex),mVein:hex('#4fd0f0'),
 sn1:hex('#f1f7fb'),sn2:hex('#dce9f3'),snB:hex('#c9def0'),snR:hex('#8593a6'),snBed:hex('#a9c9dc'),
 la1:hex('#54484a'),la2:hex('#625557'),laR:hex('#3a3234'),laHot:hex('#a2401e'),laVein:hex('#ff7a2a')};
const BIOMES={
 prairie:{h:(n,n2,d,wf)=>n*6.5*sstep(6,30,d)+n2*1.1,minH:-3.6,grav:hex('#a7957a'),sleeper:'#7a5436',
  col:(h,bed,sl,n2,hr)=>{let c=mix3(TC.gP2,TC.gP1,n2*.5+.5);if(hr>.8)c=mix3(c,TC.gP3,.6);c=mix3(c,TC.rockP,sstep(.6,1.1,sl));c=mix3(c,TC.sand,sstep(-1.3,-1.9,h));return h<WATERY?TC.wet:c},
  light:{fog:'#9fd3ec',sky:'#d0ecff',gnd:'#5d7a44',hi:.56,sun:'#fff0d6',si:.72},deco:{pine:.2,tree:.14,bush:.14,rock:.08,grass:.22,flower:.22}},
 canyon:{h:(n,n2,d,wf)=>terr(n*2+n2*.8+Math.min(Math.max(0,d-15)*.8*(.75+.35*n),20)*wf,2.4),minH:-1.6,grav:hex('#c49a6c'),sleeper:'#7a5436',
  col:(h,bed,sl,n2,hr)=>(h-bed>1.1||sl>.5)?TC.cBands[((Math.floor((h+60)/2.4))%5+5)%5]:mix3(TC.cFloor,TC.cFloor2,hr),
  light:{fog:'#f0be86',sky:'#ffe1b8',gnd:'#8a4f33',hi:.56,sun:'#ffd8a6',si:.78},deco:{cactus:.16,boulder:.18,dead:.1,shrub:.22,crock:.34},amb:'dust'},
 mine:{h:(n,n2,d,wf)=>n2*.7+Math.min(Math.max(0,d-11)*1.15,19)*wf+n*2*sstep(11,20,d)+Math.abs(n2)*3*sstep(12,22,d),minH:-1.6,grav:hex('#7d7494'),sleeper:'#5a4636',
  col:(h,bed,sl,n2,hr)=>h-bed>1?((n2>.45&&hr>.55)?TC.mVein:TC.mWall[((Math.floor((h+60)/2))%3+3)%3]):mix3(TC.mFloor,TC.mFloor2,hr),
  light:{fog:'#352d58',sky:'#a8a2f0',gnd:'#3a3050',hi:.78,sun:'#d4ceff',si:.42},deco:{crystal:.3,stalag:.36,mrock:.34},frames:1,amb:'motes'},
 snow:{h:(n,n2,d,wf)=>n*7.5*sstep(6,28,d)+n2*1.3+Math.min(Math.max(0,d-26)*.4,10)*wf,minH:-3.4,grav:hex('#9aa3ad'),sleeper:'#6b5040',
  col:(h,bed,sl,n2,hr)=>{let c=mix3(TC.sn2,TC.sn1,n2*.5+.5);if(hr>.86)c=mix3(c,TC.snB,.7);c=mix3(c,TC.snR,sstep(.7,1.2,sl));return h<WATERY?TC.snBed:c},
  light:{fog:'#cfe2f0',sky:'#eef6ff',gnd:'#8a9bb0',hi:.5,sun:'#ffffff',si:.55},deco:{spine:.3,srock:.14,ice:.1,sbush:.22,sdead:.12,snowman:.012},amb:'snow'},
 lava:{h:(n,n2,d,wf)=>n*5.5*sstep(6,26,d)+n2*1.2+Math.min(Math.max(0,d-22)*.5,12)*wf,minH:-3.6,grav:hex('#5a4e4c'),sleeper:'#3e3230',
  col:(h,bed,sl,n2,hr)=>{let c=mix3(TC.la1,TC.la2,hr);c=mix3(c,TC.laR,sstep(.8,1.3,sl));c=mix3(c,TC.laHot,sstep(-1.1,-2.1,h));if(n2>.5&&hr>.72)c=TC.laVein;return c},
  light:{fog:'#5a3028',sky:'#ffc09a',gnd:'#4a2a2a',hi:.7,sun:'#ffd0a8',si:.66},deco:{basalt:.25,obsid:.22,vent:.1,char:.15,lrock:.28},amb:'embers'},
};
const BKEYS=Object.keys(BIOMES);
const WORLDS=[
 {name:'Vale Dourado',sub:'Pradarias, lagos e colinas',seed:90713,twist:.42,bio:['prairie','prairie','prairie','canyon','canyon'],end:'prairie',liquid:'water',col:'#6cc04a',col2:'#2f8a4a',
  names:['Mina Velha','Vale do Trevo','Ponte Seca','Moinho Alto','Pedra Rubra','Vila Dourada'],boss:'king',unlockT:['gat','can','fla'],unlockK:['dyn','rep'],music:0},
 {name:'Desfiladeiro Rubro',sub:'Cânions, mesas e minas antigas',seed:5521,twist:.55,bio:['canyon','canyon','canyon','canyon','mine'],end:'canyon',liquid:'water',col:'#e0874e',col2:'#9a4a2a',
  names:['Posto Poeira','Arco do Sol','Mesa Partida','Garganta Seca','Boca da Mina','Forte Rubro'],boss:'sgolem',unlockT:['tes','bal'],unlockK:['ovr'],music:1},
 {name:'Picos Gelados',sub:'Neve, lagos congelados e lobos',seed:3307,twist:.48,bio:['snow','snow','snow','snow','snow'],end:'snow',liquid:'ice',col:'#7fc2e8',col2:'#3a6f9a',
  names:['Abrigo do Pico','Lago Branco','Passo do Vento','Pinheiral','Cume Azul','Vila Nevada'],boss:'yeti',unlockT:['gel'],unlockK:['frz'],music:2},
 {name:'Coração da Montanha',sub:'Grutas de cristal e rios de lava',seed:7741,twist:.5,bio:['mine','mine','lava','lava','lava'],end:'lava',liquid:'lava',col:'#ff7a3a',col2:'#6a2a3a',
  names:['Galeria Azul','Veio de Cristal','Ponte de Basalto','Lago de Fogo','Câmara Rubra','Forja Antiga'],boss:'golem',unlockT:['mor'],unlockK:['air'],music:3},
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
 W.names=wd.names}
const _tp={x:0,y:0,z:0,tx:1,tz:0,cu:0,i:0};
function tpos(s,o=_tp){s=clamp(s,0,TL-1e-3);const f=s/TDS,i=Math.min(f|0,TN-1),t=f-i;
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

let _nd=0,_nlat=0;
function nearIdx(x,z,hint=-1){
 let bi=-1,best=1e18;
 if(hint>=0){const a=Math.max(0,hint-48),b=Math.min(TN,hint+48);
  for(let i=a;i<=b;i+=2){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<best){best=d;bi=i}}
  if((bi<=a+1&&a>0)||(bi>=b-1&&b<TN))bi=-1}
 if(bi<0){best=1e18;for(let i=0;i<=TN;i+=8){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<best){best=d;bi=i}}}
 const a=Math.max(0,bi-8),b=Math.min(TN,bi+8);for(let i=a;i<=b;i++){const dx=x-TX[i],dz=z-TZ[i],d=dx*dx+dz*dz;if(d<best){best=d;bi=i}}
 _nd=Math.sqrt(best);_nlat=(x-TX[bi])*(-TAZ[bi])+(z-TZ[bi])*TAX[bi];return bi}

/* ---------- terreno ---------- */
let GX0,GZ0,GW,GH,HG;const GS=3.5;
function heightAt(x,z){const fx=(x-GX0)/GS,fz=(z-GZ0)/GS;const i=clamp(Math.floor(fx),0,GW-2),j=clamp(Math.floor(fz),0,GH-2);
 const tx=clamp(fx-i,0,1),tz=clamp(fz-j,0,1),k=j*GW+i;return lerp(lerp(HG[k],HG[k+1],tx),lerp(HG[k+GW],HG[k+GW+1],tx),tz)}
const LIQ={water:()=>new THREE.MeshPhongMaterial({color:0x4fb6e0,shininess:90,specular:0xbfefff,transparent:true,opacity:.82}),
 ice:()=>new THREE.MeshPhongMaterial({color:0xd8f2ff,shininess:140,specular:0xffffff,transparent:true,opacity:.93}),
 lava:()=>new THREE.MeshBasicMaterial({color:0xff6a1a})};
function buildTerrain(root){
 let minX=1e9,maxX=-1e9,minZ=1e9,maxZ=-1e9;for(let i=0;i<=TN;i+=4){minX=Math.min(minX,TX[i]);maxX=Math.max(maxX,TX[i]);minZ=Math.min(minZ,TZ[i]);maxZ=Math.max(maxZ,TZ[i])}
 const MG=100;GX0=minX-MG;GZ0=minZ-MG;GW=Math.ceil((maxX-minX+2*MG)/GS)+1;GH=Math.ceil((maxZ-minZ+2*MG)/GS)+1;
 const N=GW*GH;HG=new Float32Array(N);const DG=new Float32Array(N),BG=new Float32Array(N),NG=new Float32Array(N),IG=new Int32Array(N);
 const so=W.world.seed%97;let hint=-1;
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i,x=GX0+i*GS,z=GZ0+j*GS;const bi=nearIdx(x,z,hint);hint=bi;
  const d=_nd,b=bioAt(bi*TDS);IG[k]=bi;DG[k]=d;
  const cs=d>.01?((x-TX[bi])*CAMH[0]+(z-TZ[bi])*CAMH[1])/d:0;const wf=lerp(1,.3,sstep(-.15,.45,cs));
  const n=fbm(x*.018+so,z*.018,4),n2=fbm(x*.07+31,z*.07-17+so,2);NG[k]=n2;
  let h=bnum(b,B=>B.h(n,n2,d,wf));h=Math.max(h,bnum(b,B=>B.minH));
  const bed=TY[bi]-.32;h=lerp(bed,h,sstep(3.2,11,d));HG[k]=h;BG[k]=bed}
 const VC=new Float32Array(N*3);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i,h=HG[k],d=DG[k],b=bioAt(IG[k]*TDS),n2=NG[k],bed=BG[k];
  const sl=Math.max(Math.abs(HG[Math.min(k+1,N-1)]-HG[Math.max(k-1,0)]),Math.abs(HG[Math.min(k+GW,N-1)]-HG[Math.max(k-GW,0)]))/(2*GS);
  const hr=hash2(i,j);let c=bmix(b,B=>B.col(h,bed,sl,n2,hr));c=mix3(bmix(b,B=>B.grav),c,sstep(3.2,5.5,d));VC[k*3]=c[0];VC[k*3+1]=c[1];VC[k*3+2]=c[2]}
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
function ribbon(sA,sB,step,prof,colFn){
 const rings=[];for(let s=sA;s<=sB+1e-6;s+=step){const p=tpos(s,{});const nx=-p.tz,nz=p.tx;rings.push({s,pts:prof.map(([l,dy])=>[p.x+nx*l,p.y+dy,p.z+nz*l])})}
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

/* ---------- cenário ---------- */
const DECO={};
function decoGeos(){if(DECO.pine)return;
 DECO.sleeper=BOX(2.5,.18,.42);
 DECO.pine=M([P(CYL(.18,.26,1.2,5),'#6b4a2e',0,.6,0),P(CONE(1.25,1.6,7),'#2f8a4a',0,1.7,0),P(CONE(1.0,1.4,7),'#38a055',0,2.5,0),P(CONE(.7,1.2,7),'#46b563',0,3.25,0)]);
 DECO.tree=M([P(CYL(.2,.3,1.4,5),'#7a5232',0,.7,0),P(ICO(1.2,0),'#5cb84a',0,2.2,0),P(ICO(.85,0),'#72c957',.6,2.7,.3),P(ICO(.8,0),'#4fa840',-.5,2.5,-.4)]);
 DECO.bush=M([P(ICO(.6,0),'#4fa840',0,.35,0,0,0,0,1,.75,1),P(ICO(.45,0),'#68c04f',.45,.35,.2,0,0,0,1,.8,1)]);
 DECO.rock=M([P(DOD(.8),'#9e9a92',0,.35,0,.3,.5,0,1.2,.7,1),P(DOD(.45),'#b4afa5',.7,.2,.3)]);
 DECO.flower=M([P(CYL(.03,.03,.35,3),'#3f8a3a',0,.17,0),P(ICO(.11,0),'#ffffff',0,.38,0)]);
 DECO.grass=M([P(CONE(.12,.55,3),'#5aa53f',0,.27,0),P(CONE(.1,.45,3),'#6fbf4c',.12,.22,.05,0,0,-.3),P(CONE(.1,.45,3),'#4f9a38',-.1,.22,-.05,0,0,.3)]);
 DECO.cactus=M([P(CYL(.28,.32,2.4,6),'#4f9a4a',0,1.2,0),P(CYL(.18,.2,.9,6),'#4f9a4a',.5,1.35,0),P(CYL(.18,.18,.7,6),'#4f9a4a',.5,1.95,0),P(CYL(.17,.17,.6,6),'#5aa853',-.48,1.1,0),P(CYL(.17,.17,.7,6),'#5aa853',-.48,1.6,0),P(ICO(.3,0),'#ff6f91',0,2.45,0)]);
 DECO.boulder=M([P(DOD(1.3),'#c77a4c',0,.7,0,.2,0,.3,1.1,.8,1),P(DOD(.7),'#d98d5a',1.1,.35,.4)]);
 DECO.dead=M([P(CYL(.12,.22,2,4),'#8a6a4f',0,1,0,0,0,.08),P(CYL(.06,.1,1.1,4),'#8a6a4f',.35,1.6,0,0,0,-.8),P(CYL(.05,.08,.9,4),'#8a6a4f',-.3,1.8,0,0,0,.9)]);
 DECO.shrub=M([P(ICO(.45,0),'#b59a52',0,.3,0,0,0,0,1,.6,1),P(ICO(.35,0),'#c9ad5e',.35,.25,.1,0,0,0,1,.6,1)]);
 DECO.crock=M([P(DOD(.8),'#d9946a',0,.35,0,.3,.5,0,1.2,.7,1),P(DOD(.45),'#e8a87c',.7,.2,.3)]);
 DECO.stalag=M([P(CONE(.6,2.6,5),'#6e6590',0,1.3,0),P(CONE(.35,1.5,5),'#7b71a0',.6,.75,.3)]);
 DECO.mrock=M([P(DOD(.9),'#5a5276',0,.4,0,.2,.4,0,1.2,.75,1),P(DOD(.5),'#675e8a',.7,.25,.3)]);
 DECO.crystal=M([P(CYL(0,.28,1.8,5),'#7ff0ff',0,.9,0,0,0,.1),P(CYL(0,.2,1.2,5),'#b38cff',.35,.6,.1,0,0,-.4),P(CYL(0,.22,1.4,5),'#7ff0ff',-.3,.7,-.15,.3,0,.35),P(DOD(.45),'#463f62',0,.12,0,0,0,0,1.2,.4,1.2)]);
 DECO.frame=M([P(BOX(.32,4.2,.32),'#7a5232',0,2.1,2.75),P(BOX(.32,4.2,.32),'#7a5232',0,2.1,-2.75),P(BOX(.4,.36,6.2),'#8a5f38',0,4.25,0),P(BOX(.25,.25,1.2),'#6b4a2e',0,3.8,2.2,.8,0,0),P(BOX(.25,.25,1.2),'#6b4a2e',0,3.8,-2.2,-.8,0,0)]);
 DECO.lantern=M([P(BOX(.28,.36,.28),'#ffd76a',0,0,0)]);
 DECO.spine=M([P(CYL(.18,.26,1.2,5),'#5a4032',0,.6,0),P(CONE(1.25,1.6,7),'#2d6e4e',0,1.7,0),P(CONE(1.0,1.4,7),'#347a58',0,2.5,0),P(CONE(.7,1.2,7),'#3c8662',0,3.25,0),
  P(CONE(1.1,.5,7),'#f4f9fc',0,2.25,0),P(CONE(.85,.45,7),'#f4f9fc',0,3.0,0),P(CONE(.5,.55,7),'#ffffff',0,3.75,0)]);
 DECO.srock=M([P(DOD(.85),'#8a97a8',0,.35,0,.3,.5,0,1.2,.7,1),P(DOD(.7),'#f4f9fc',0,.62,0,.3,.5,0,1.05,.3,.9),P(DOD(.45),'#9aa7b8',.7,.2,.3)]);
 DECO.ice=M([P(CYL(0,.3,2.0,4),'#bfeaff',0,1,0,0,0,.12),P(CYL(0,.22,1.3,4),'#9fdcff',.35,.65,.1,0,0,-.4),P(CYL(0,.2,1.1,4),'#dff6ff',-.3,.55,-.15,.3,0,.4)]);
 DECO.sbush=M([P(ICO(.6,0),'#eef5fa',0,.3,0,0,0,0,1.2,.55,1),P(CYL(.02,.03,.6,3),'#6b5040',.15,.6,0,0,0,.3),P(CYL(.02,.03,.5,3),'#6b5040',-.15,.55,.1,0,0,-.4)]);
 DECO.sdead=M([P(CYL(.12,.22,2,4),'#6b5848',0,1,0,0,0,.08),P(CYL(.06,.1,1.1,4),'#6b5848',.35,1.6,0,0,0,-.8),P(CYL(.05,.08,.9,4),'#6b5848',-.3,1.8,0,0,0,.9),P(BOX(.5,.1,.25),'#f4f9fc',.4,2,0,0,0,-.8)]);
 DECO.snowman=M([P(ICO(.55,1),'#f4f9fc',0,.5,0),P(ICO(.4,1),'#f4f9fc',0,1.2,0),P(ICO(.28,1),'#f4f9fc',0,1.75,0),P(CONE(.06,.35,5),'#ff8a3a',0,1.75,.38,Math.PI/2,0,0),
  P(BOX(.06,.06,.04),'#2b2e35',.1,1.83,.25),P(BOX(.06,.06,.04),'#2b2e35',-.1,1.83,.25),P(CYL(.22,.22,.3,8),'#2b2e35',0,2.08,0),P(TOR(.32,.07),'#d9483b',0,1.48,0,Math.PI/2)]);
 DECO.basalt=M([P(CYL(.35,.35,2.2,6),'#3a3436',0,1.1,0),P(CYL(.32,.32,1.5,6),'#453e40',.6,.75,.1),P(CYL(.3,.3,2.8,6),'#332e30',-.3,1.4,.5),P(CYL(.33,.33,1.1,6),'#4a4244',.25,.55,-.55)]);
 DECO.obsid=M([P(DOD(.8),'#2a2032',0,.45,0,.2,.5,0,1,1.2,.8),P(DOD(.45),'#3a2c48',.6,.25,.3)]);
 DECO.vent=M([P(ICO(.5,0),'#ff8a2a',0,.1,0,0,0,0,1.2,.35,1.2),P(ICO(.25,0),'#ffd04a',0,.2,0)]);
 DECO.char=M([P(CYL(.14,.24,2.2,4),'#1f1a1a',0,1.1,0,0,0,.08),P(CYL(.06,.1,1.1,4),'#1f1a1a',.35,1.7,0,0,0,-.8),P(CYL(.05,.08,.9,4),'#1f1a1a',-.3,1.9,0,0,0,.9)]);
 DECO.lrock=M([P(DOD(.85),'#4a4244',0,.35,0,.3,.5,0,1.2,.7,1),P(DOD(.45),'#5a5052',.7,.2,.3)]);
 for(const k in DECO)DECO[k].userData.keep=1}
const DECODEF={pine:{cast:1},tree:{cast:1},bush:{cast:1},rock:{cast:1},flower:{},grass:{},cactus:{cast:1},boulder:{cast:1},dead:{cast:1},shrub:{},crock:{cast:1},stalag:{cast:1},mrock:{cast:1},crystal:{glow:1,cast:1},frame:{cast:1},lantern:{glow:1},
 spine:{cast:1},srock:{cast:1},ice:{cast:1},sbush:{},sdead:{cast:1},snowman:{cast:1},basalt:{cast:1},obsid:{cast:1},vent:{glow:1},char:{cast:1},lrock:{cast:1}};
function buildDecor(){
 srand(W.world.seed+4242);
 for(const ch of W.chunks){const lists={};const add=(t,x,y,z,ry,sc,col)=>{(lists[t]=lists[t]||[]).push([x,y,z,ry,sc,col])};
  const tries=(ch.sB-ch.sA)*150/14|0;
  for(let k=0;k<tries;k++){const s=rnd(ch.sA,ch.sB),side=rnd()<.5?-1:1,u=side*rnd(6.5,76);const p=tpos(s,{});const x=p.x-p.tz*u,z=p.z+p.tx*u;
   nearIdx(x,z,p.i);if(_nd<6.2)continue;
   let nearSt=false;for(const st of W.st)if(Math.abs(s-st+6)<17&&Math.abs(u)<16)nearSt=true;if(nearSt)continue;
   const h=heightAt(x,z),bk=bpick(bioAt(s)),B=BIOMES[bk];
   if(h<WATERY+.25&&bk!=='mine')continue;
   let r=rnd(),t=null;for(const q in B.deco){r-=B.deco[q];if(r<=0){t=q;break}}if(!t)continue;
   if((t==='pine'||t==='tree'||t==='spine')&&_nd<9)t=bk==='snow'?'sbush':'bush';
   if(bk==='canyon'&&t!=='boulder'){const sl=Math.abs(heightAt(x+1,z)-heightAt(x-1,z))+Math.abs(heightAt(x,z+1)-heightAt(x,z-1));if(sl>1.6)continue}
   const col=t==='flower'?pick(['#ffffff','#ffe066','#ff8fb3','#c79bff','#ff9a5c']):null;
   add(t,x,h-.05,z,rnd(0,TAU),t==='grass'||t==='flower'?rnd(.8,1.3):rnd(.75,1.35),col)}
  for(let s=Math.ceil(ch.sA/11)*11;s<ch.sB;s+=11){if(bioAt(s).mine<.6)continue;let nearSt=false;for(const st of W.st)if(Math.abs(s-st+6)<14)nearSt=true;if(nearSt)continue;const p=tpos(s,{});
   const ry=Math.atan2(-p.tz,p.tx);add('frame',p.x,p.y-.3,p.z,ry,1,null);add('lantern',p.x+(-p.tz)*2.2,p.y+3.3,p.z+p.tx*2.2,ry,1,null)}
  for(const t in lists){const L=lists[t],d=DECODEF[t];const im=new THREE.InstancedMesh(DECO[t],d.glow?MAT.glow:MAT.vci,L.length);
   L.forEach((e,k)=>{_m4.compose(_v.set(e[0],e[1],e[2]),_q.setFromAxisAngle(_v2.set(0,1,0),e[3]),_s.set(e[4],e[4],e[4]));im.setMatrixAt(k,_m4);
    if(e[5])_c.set(e[5]);else _c.setRGB(1,1,1).multiplyScalar(d.glow?1:rnd(.86,1.1));im.setColorAt(k,_c)});
   im.castShadow=!!d.cast;im.receiveShadow=!d.glow;im.frustumCulled=false;ch.g.add(im)}}}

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
  const lamps=[];for(const x of[-8.2,8.2])lamps.push(P(BOX(.36,.42,.36),'#ffe08a',x,3.5,Z(2.6)));g.add(mesh(M(lamps),MAT.glow,false));
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.15),new THREE.MeshBasicMaterial({map:textTex(W.names[i])}));
  sign.position.set(0,3.25,Z(5.25));sign.rotation.y=sd>0?Math.PI:0;g.add(sign);W.stationObjs.push({g,i});
  if(fin){const town=[];for(let k=0;k<5;k++){const x=-12+k*6+rnd(-1,1),z=Z(10+rnd(0,6));const w=rnd(3.5,4.5);
    town.push(P(BOX(w,2.6,3.2),hot?pick(['#4a4244','#5a5052']):pick(['#f3e3c3','#e8d2b0','#f6efe2']),x,1.3,z),P(CYL(0,w*.75,1.6,4),snowy?'#f4f9fc':hot?'#2a2228':pick(['#c2453a','#2f7fb8','#5a9f4a']),x,3.4,z,0,Math.PI/4,0,1,1,.8),P(BOX(.8,1.3,.1),'#7a5232',x,.65,z-Z(1.62)))}
   town.push(P(BOX(.5,1,2.4),'#c2453a',13.5,.5,0),P(BOX(.6,.3,2.6),'#3a3f48',13.5,1.05,0));g.add(mesh(M(town),MAT.vc,true,true));
   const ban=[];for(let k=0;k<14;k++)ban.push(P(CONE(.25,.5,3),pick(['#ff5a4a','#ffd23f','#4fb6e0','#7cd05a']),-8+k*1.15,3.75,Z(2.15),Math.PI,0,0));
   if(hot)for(let k=0;k<5;k++)ban.push(P(BOX(.6,.5,.06),'#ffb84a',-12+k*6,1.6,Z(10)-Z(1.62)));g.add(mesh(M(ban),MAT.glow,false))}
  if(start){const mt=[],rc=snowy?['#8593a6','#97a4b6','#7a879a']:hot?['#3a3436','#4a4244','#2f2a2c']:['#8d877c','#9b9488','#7f796f'];
   for(let k=0;k<8;k++){const zz=rnd(-6,6);mt.push(P(DOD(rnd(2,3.2)),pick(rc),-15.5+rnd(-2.5,1)-Math.max(0,-zz*sd)*.4,rnd(-.5,1),zz*(zz*sd<0?.6:1)));if(snowy)mt.push(P(DOD(rnd(1.4,2)),'#f4f9fc',-15.5+rnd(-2,1),rnd(1.6,2.6),zz*.6))}
   mt.push(P(BOX(1,4.6,4.4),'#1a1520',-12.4,2,0),P(BOX(.5,4.8,.5),'#7a5232',-11.8,2.4,2.3),P(BOX(.5,4.8,.5),'#7a5232',-11.8,2.4,-2.3),P(BOX(.6,.6,5.4),'#8a5f38',-11.8,4.8,0));
   g.add(mesh(M(mt),MAT.vc,true,true))}})}

/* ---------- montar / desmontar um mundo ---------- */
function disposeWorld(){if(!W.root)return;W.root.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)o.geometry.dispose();if(o.isInstancedMesh&&o.dispose)o.dispose();
 if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(m.map)m.map.dispose();if(!m.userData.keep)m.dispose()}}});
 scene.remove(W.root);W.root=null;W.chunks=[];W.stationObjs=[]}
async function buildWorld(wi,prog=async()=>{}){
 disposeWorld();W.wi=wi;W.world=WORLDS[wi];W.root=new THREE.Group();scene.add(W.root);
 await prog(10);genTrack(W.world);await prog(20);buildTerrain(W.root);await prog(60);decoGeos();buildTrack(W.root);await prog(72);buildDecor();await prog(86);buildStations(W.root);await prog(94)}
/* ================= modelos: carrinho, torres, inimigos, eventos ================= */
const IRON='#3b4049',IRON2='#4c525c',BRASS='#f0b93a',WOOD='#9a6438',WOODD='#6b4a2e';
function wheelGeo(){const g=M([P(CYL(.36,.36,.16,10),'#2b2e35',0,0,0,Math.PI/2),P(CYL(.22,.22,.18,8),'#c9473b',0,0,0,Math.PI/2),P(BOX(.5,.06,.19),'#e8e2d6',0,0,0)]);g.userData.keep=1;return g}
let WHEEL;
function buildLoco(){
 const g=new THREE.Group(),wheels=[];
 const body=mesh(M([
  P(BOX(3.4,.36,1.5),IRON,0,.62,0),P(BOX(.16,.32,1.62),'#c43c32',1.75,.6,0),P(BOX(.16,.32,1.62),'#c43c32',-1.75,.6,0),
  P(CONE(.9,.75,4),'#9aa1aa',2.05,.45,0,0,0,-Math.PI/2),
  P(CYL(.56,.56,2.0,12),'#d9483b',.55,1.33,0,0,0,Math.PI/2),P(CYL(.5,.5,.1,12),'#2e3138',1.58,1.33,0,0,0,Math.PI/2),
  P(CYL(.59,.59,.1,12),BRASS,.05,1.33,0,0,0,Math.PI/2),P(CYL(.59,.59,.1,12),BRASS,1.05,1.33,0,0,0,Math.PI/2),
  P(CYL(.2,.15,.6,8),'#2b2e35',1.2,2.05,0),P(CYL(.32,.2,.22,8),'#2b2e35',1.2,2.42,0),P(SPH(.24,8,5),BRASS,.42,1.88,0),
  P(CYL(.15,.15,.22,8),BRASS,1.62,1.95,0,0,0,Math.PI/2),
  P(BOX(1.15,1.3,1.52),'#2f78a8',-1.05,1.45,0),P(BOX(.55,.42,1.56),'#1c2733',-.98,1.72,0),P(BOX(1.16,.12,1.54),'#245e86',-1.05,.85,0),
  P(BOX(1.4,.14,1.72),'#8a5a34',-1.05,2.16,0),P(BOX(1.5,.06,.08),BRASS,.55,.82,.78),P(BOX(1.5,.06,.08),BRASS,.55,.82,-.78),
  P(BOX(.3,.24,.3),IRON2,-1.95,.62,0)]),MAT.vc,true,true);
 g.add(body);
 const lens=mesh(M([P(CYL(.12,.12,.06,8),'#fff6c0',1.74,1.95,0,0,0,Math.PI/2)]),MAT.glow,false);g.add(lens);
 for(const x of[1.0,-1.0])for(const z of[.72,-.72]){const w=mesh(WHEEL);w.position.set(x,.36,z);g.add(w);wheels.push(w)}
 const rods=mesh(M([P(BOX(2.1,.08,.05),'#c8ccd2',0,0,.83),P(BOX(2.1,.08,.05),'#c8ccd2',0,0,-.83)]));rods.position.y=.36;g.add(rods);
 const slots=[mkSlot(g,-1.05,2.23,0)];
 const chim=new THREE.Object3D();chim.position.set(1.2,2.6,0);g.add(chim);
 return{g,body,wheels,slots,len:3.8,half:1.95,chim,rods,lamp:lens}}
function buildWagon(){
 const g=new THREE.Group(),wheels=[];
 const tub=CYL(1,.78,1,4);tub.rotateY(Math.PI/4);const band=CYL(1,.99,.12,4);band.rotateY(Math.PI/4);
 const parts=[P(BOX(3.1,.3,1.3),IRON,0,.6,0),P(tub,WOOD,0,1.25,0,0,0,0,2.26,1,1.2),P(band,'#4a4f58',0,1.08,0,0,0,0,2.2,1,1.17),P(band,'#4a4f58',0,1.66,0,0,0,0,2.3,1,1.22),
  P(DOD(.6),'#7d6a55',0,1.72,0,0,0,0,2.3,.42,1.15)];
 for(const c of[[-.9,.3],[.7,-.35],[.1,.4],[-.3,-.3],[1.1,.25],[-1.1,-.2],[.4,.05]])parts.push(P(ICO(.17,0),'#ffd03a',c[0],1.93,c[1]));
 for(const x of[-.8,.8])parts.push(P(BOX(.95,.1,1.62),WOODD,x,1.92,0));
 parts.push(P(BOX(.3,.24,.3),IRON2,1.72,.62,0),P(BOX(.3,.24,.3),IRON2,-1.72,.62,0));
 const body=mesh(M(parts),MAT.vc,true,true);g.add(body);
 for(const x of[1.0,-1.0])for(const z of[.72,-.72]){const w=mesh(WHEEL);w.position.set(x,.36,z);g.add(w);wheels.push(w)}
 const slots=[mkSlot(g,.8,1.97,0),mkSlot(g,-.8,1.97,0)];
 return{g,body,wheels,slots,len:3.8,half:1.7}}
function mkSlot(g,x,y,z){const o=new THREE.Object3D();o.position.set(x,y,z);g.add(o);return{anchor:o,tur:null}}

/* ---------- torres ---------- */
const TTYPES={
 gat:{name:'Metralhadora',cost:80,desc:'Rajadas rápidas. Boa contra tudo que é pequeno.',
  lv:[{range:13,dmg:5,rate:7},{range:14.5,dmg:8,rate:8.5},{range:16,dmg:12,rate:10}]},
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
const upCost=(t,l)=>Math.round(TTYPES[t].cost*(l===1?.95:1.7));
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
function gob(skin,cloth,pants,extra={}){return{
 leg:M([P(BOX(.2,.44,.22),pants,0,-.22,0),P(BOX(.24,.12,.32),'#2e241b',0,-.46,.05)]),
 body:M([P(BOX(.56,.5,.42),cloth,0,0,0),P(BOX(.6,.1,.46),'#4a3020',0,-.2,0),...(extra.body||[])]),
 head:M([P(ICO(.31,0),skin,0,0,0),P(CONE(.1,.38,4),skin,.32,.06,0,0,0,-1.45),P(CONE(.1,.38,4),skin,-.32,.06,0,0,0,1.45),
  P(BOX(.09,.09,.05),'#ffe14d',.11,.05,.27),P(BOX(.09,.09,.05),'#ffe14d',-.11,.05,.27),P(CONE(.06,.16,4),skin,0,-.04,.33,Math.PI/2,0,0),...(extra.head||[])]),
 arm:M([P(BOX(.15,.42,.15),skin,0,-.2,0)]),
 armR:M([P(BOX(.15,.42,.15),skin,0,-.2,0),...(extra.hand||[P(BOX(.06,.06,.5),'#aab1b8',0,-.42,.2),P(BOX(.12,.04,.04),'#6b4a2e',0,-.42,-.02)])]),
 d:{hip:.5,lx:.13,by:.28,hy:.78,sx:.37,sy:.48}}}
function bruteSet(skin,dark,cloth,extra={}){return{leg:M([P(BOX(.42,.8,.46),extra.pants||'#5a4632',0,-.4,0),P(BOX(.48,.18,.6),'#2e241b',0,-.84,.08)]),
 body:M([P(BOX(1.3,1.1,.9),skin,0,0,0),P(BOX(1.1,.5,.95),cloth,0,-.48,0),P(BOX(1.36,.14,.96),'#4a3020',0,-.25,0),P(BOX(.5,.5,.2),extra.chest||'#c9b69a',0,.1,.42),...(extra.body||[])]),
 head:M([P(BOX(.62,.56,.58),skin,0,0,0),P(BOX(.64,.14,.6),extra.hair||'#5a4a3a',0,.25,0),P(BOX(.1,.1,.05),extra.eye||'#ff5a3a',.15,.05,.3),P(BOX(.1,.1,.05),extra.eye||'#ff5a3a',-.15,.05,.3),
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
 EG.batBody=M([P(ICO(.3,0),'#6a4c9c',0,0,0,0,0,0,1,.9,1.1),P(CONE(.09,.25,3),'#6a4c9c',.14,.3,0),P(CONE(.09,.25,3),'#6a4c9c',-.14,.3,0),P(BOX(.08,.08,.05),'#ff4a4a',.1,.06,.27),P(BOX(.08,.08,.05),'#ff4a4a',-.1,.06,.27)]);
 EG.wingL=M([P(triGeo([0,0,.12,-.95,.05,.25,-.75,0,-.25,0,0,.12,-.75,0,-.25,0,0,-.15]),'#4a3478')]);
 EG.wingR=M([P(triGeo([0,0,.12,.75,0,-.25,.95,.05,.25,0,0,.12,0,0,-.15,.75,0,-.25]),'#4a3478')]);
 EG.mole=M([P(ICO(.55,0),'#7a5238',0,.5,0,0,0,0,1,.82,1.3),P(ICO(.12,0),'#ff8fa8',0,.55,.72),P(BOX(.07,.07,.05),'#1a1418',.16,.68,.6),P(BOX(.07,.07,.05),'#1a1418',-.16,.68,.6),P(ICO(.3,0),'#8d6447',0,.45,-.3,0,0,0,1,.8,1)]);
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
 keepAll(EG)}
function rig(set){const root=new THREE.Group(),meshes=[],d=set.d;
 const add=(geo,par,x,y,z,mat=MAT.vc)=>{const m=mesh(geo,mat);m.position.set(x,y,z);par.add(m);meshes.push(m);return m};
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
 if(type==='golem'){r.add(EG.golemGlow,r.torso,0,0,0,MAT.glow);r.add(EG.golemEyes,r.head,0,0,0,MAT.glow)}
 if(type==='sgolem')r.add(EG.sgolemEyes,r.head,0,0,0,MAT.glow);
 return r}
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
function explosion(x,y,z,r,big){
 fxBall(x,y+.4,z,r*.75,'#ffcf5a',big?.42:.3);fxBall(x,y+.6,z,r*.45,'#fff6d0',.16);fxRing(x,y,z,r*1.15,'#ffe2a0',.4);
 const n=big?26:14;for(let i=0;i<n;i++){const a=R(0,TAU),sp=R(3,9)*r/3;PF.emit(x,y+.5,z,Math.cos(a)*sp,R(3,9),Math.sin(a)*sp,R(.25,.5),R(.18,.32),0,pick(['#ffd04a','#ff8a3a','#fff1a0']),{grav:14,drag:2})}
 for(let i=0;i<(big?14:8);i++){const a=R(0,TAU),sp=R(1,3.5);PL.emit(x+R(-.5,.5),y+.6,z+R(-.5,.5),Math.cos(a)*sp,R(1.5,4),Math.sin(a)*sp,R(.7,1.3),R(.45,.8)*r/3,R(.9,1.4)*r/3,pick(['#5a5450','#77706a','#8a837c']),{grav:-1.5,drag:2.2})}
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

/* ================= áudio: efeitos sintetizados + música procedural ================= */
const AU={ctx:null,on:true,last:{},flameG:null,vol:{m:.7,s:.85},dst:null,vm:1};
function auInit(){if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume();return}
 try{const C=window.AudioContext||window.webkitAudioContext;AU.ctx=new C();const c=AU.ctx;
  AU.master=c.createGain();AU.master.gain.value=AU.on?.85:0;AU.master.connect(c.destination);
  const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.22;comp.connect(AU.master);
  const len=c.sampleRate*2.4|0,ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.8)}
  AU.rev=c.createConvolver();AU.rev.buffer=ir;const rvo=c.createGain();rvo.gain.value=.55;AU.rev.connect(rvo).connect(comp);
  AU.sfxG=c.createGain();AU.sfxG.gain.value=AU.vol.s*.75;AU.sfxG.connect(comp);const ss=c.createGain();ss.gain.value=.14;AU.sfxG.connect(ss).connect(AU.rev);AU.out=AU.sfxG;
  AU.musG=c.createGain();AU.musG.gain.value=AU.vol.m*.42;AU.musG.connect(comp);const ms=c.createGain();ms.gain.value=.38;AU.musG.connect(ms).connect(AU.rev);
  const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=nb;
  const fs=c.createBufferSource();fs.buffer=nb;fs.loop=true;const ff=c.createBiquadFilter();ff.type='lowpass';ff.frequency.value=900;AU.flameG=c.createGain();AU.flameG.gain.value=0;fs.connect(ff).connect(AU.flameG).connect(AU.out);fs.start();
  musInit()}catch(e){AU.ctx=null}}
function auMute(on){AU.on=on;if(AU.master)AU.master.gain.setTargetAtTime(on?.85:0,AU.ctx.currentTime,.05)}
function auVol(m,s){AU.vol.m=m;AU.vol.s=s;if(AU.ctx){AU.musG.gain.setTargetAtTime(m*.42,AU.ctx.currentTime,.05);AU.sfxG.gain.setTargetAtTime(s*.75,AU.ctx.currentTime,.05)}}
function tone(type,f0,f1,dur,vol,delay=0){const c=AU.ctx,t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
 g.gain.setValueAtTime(vol*AU.vm,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g).connect(AU.dst||AU.out);o.start(t);o.stop(t+dur+.02)}
function noise(dur,vol,ft,f,q=1,delay=0,f1){const c=AU.ctx,t=c.currentTime+delay,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.noise;fl.type=ft;fl.frequency.setValueAtTime(f,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+dur);fl.Q.value=q;
 g.gain.setValueAtTime(vol*AU.vm,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(fl).connect(g).connect(AU.dst||AU.out);s.start(t,R(0,.5));s.stop(t+dur+.02)}
function bellP(f,vol,delay=0,dec=1.4){[[1,1],[2.01,.5],[2.76,.35],[5.4,.15],[8.9,.06]].forEach(([r,a])=>tone('sine',f*r,f*r,dec/Math.sqrt(r),vol*a,delay))}
const _ap=new THREE.Vector3();
function sfx(n,thr=0,x,z){if(!AU.ctx||!AU.on)return;const c=AU.ctx,now=c.currentTime;if(thr&&AU.last[n]&&now-AU.last[n]<thr)return;AU.last[n]=now;
 AU.dst=null;AU.vm=1;
 if(x!==undefined&&camera&&c.createStereoPanner){_ap.set(x,G.focus.y,z).project(camera);const px=clamp(_ap.x*.75,-.85,.85),off=Math.max(Math.abs(_ap.x),Math.abs(_ap.y));AU.vm=off>1.1?Math.max(.25,1-(off-1.1)*1.2):1;
  const p=c.createStereoPanner();p.pan.value=px;p.connect(AU.out);AU.dst=p}
 switch(n){
  case'gun':noise(.05,.15,'bandpass',2600,1.2);noise(.025,.12,'highpass',5200);tone('square',190,70,.045,.045);tone('triangle',950,320,.03,.03);break;
  case'cannon':tone('sine',125,34,.5,.55);tone('triangle',260,60,.16,.2);noise(.4,.32,'lowpass',1700,1,0,130);noise(.07,.18,'highpass',3200);break;
  case'boom':tone('sine',92,26,.85,.6);noise(.95,.5,'lowpass',1300,1,0,80);for(let k=0;k<6;k++)noise(.04,.07,'highpass',3200,1,R(.06,.45));break;
  case'zap':tone('sawtooth',1700,220,.18,.08);tone('square',820,2500,.09,.05);noise(.14,.1,'bandpass',3600,3);tone('sine',3300,3000,.05,.035,.03);break;
  case'coin':tone('triangle',1568,1568,.07,.065);tone('triangle',2093,2093,.15,.055,.05);tone('sine',4186,4186,.08,.018,.05);break;
  case'hit':tone('square',140,52,.15,.12);noise(.12,.2,'lowpass',1500);tone('triangle',640,610,.18,.04);break;
  case'pop':tone('sine',620,110,.15,.14);noise(.06,.08,'highpass',2500);tone('triangle',320,520,.06,.04,.04);break;
  case'bell':bellP(784,.12);bellP(988,.08,.02);bellP(659,.1,.36);break;
  case'whistle':for(const f of[523,659,784]){const t=c.currentTime,o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type='triangle';o.frequency.value=f;l.frequency.value=6;lg.gain.value=7;l.connect(lg).connect(o.frequency);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.06);g.gain.setValueAtTime(.06,t+.75);g.gain.exponentialRampToValueAtTime(.001,t+1.15);o.connect(g).connect(AU.out);o.start(t);l.start(t);o.stop(t+1.2);l.stop(t+1.2)}noise(.9,.05,'bandpass',2400,3);noise(.5,.08,'highpass',3000,1,.8);break;
  case'buy':tone('triangle',660,660,.08,.1);tone('triangle',880,880,.08,.1,.07);tone('triangle',1320,1320,.18,.1,.14);tone('sine',2640,2640,.2,.03,.16);break;
  case'deny':tone('square',210,150,.12,.07);tone('square',160,110,.16,.07,.1);break;
  case'throw':noise(.25,.12,'bandpass',900,2,0,300);break;
  case'clack':noise(.03,.06,'lowpass',520);noise(.03,.05,'lowpass',420,1,.09);tone('triangle',900,880,.03,.008,.09);break;
  case'slam':tone('sine',70,24,.75,.6);noise(.65,.42,'lowpass',520,1,0,60);noise(.3,.12,'bandpass',300,1,.05);break;
  case'roar':tone('sawtooth',150,60,1,.12);tone('sawtooth',155,58,1,.08);noise(1,.16,'bandpass',500,1.5,0,180);break;
  case'click':tone('triangle',900,900,.04,.06);break;
  case'tab':tone('triangle',700,760,.05,.05);tone('sine',1400,1400,.05,.02,.02);break;
  case'chest':tone('sawtooth',170,250,.2,.035);[1047,1319,1568,2093].forEach((f,k)=>bellP(f,.05,.1+k*.08,.6));break;
  case'crumble':noise(1.3,.45,'lowpass',520,1,0,110);tone('sine',62,28,.9,.35);for(let k=0;k<9;k++)noise(.05,.12,'bandpass',R(700,1900),4,R(0,1));break;
  case'balloon':noise(.12,.3,'highpass',1400);tone('sine',320,80,.22,.2);tone('triangle',900,300,.1,.05);break;
  case'repair':for(let k=0;k<3;k++)tone('triangle',1850+k*190,1700,.08,.06,k*.11);[523,659,784,1047].forEach((f,k)=>tone('sine',f,f,.3,.07,.36+k*.07));break;
  case'overdrive':tone('sawtooth',180,1300,.65,.07);tone('square',90,650,.65,.045);noise(.65,.08,'bandpass',700,2,0,4200);bellP(1568,.04,.6,.5);break;
  case'freeze':for(let k=0;k<7;k++)tone('sine',2000+R(0,2200),1500,.7,.028,k*.05);noise(.9,.12,'highpass',3800,1,0,9000);tone('sine',820,190,.7,.08);break;
  case'airstrike':tone('sine',2300,480,1.15,.07);tone('sine',2340,500,1.15,.04);break;
  case'clank':tone('triangle',1240,1210,.24,.06);tone('triangle',1880,1820,.18,.04);noise(.04,.1,'highpass',3000);break;
  case'twang':tone('sawtooth',170,95,.24,.1);noise(.08,.15,'bandpass',1300,2);tone('triangle',340,320,.22,.06);break;
  case'mortar':tone('sine',95,38,.32,.45);noise(.22,.25,'lowpass',950);tone('sine',1700,700,.5,.025,.12);break;
  case'frost':noise(.3,.05,'highpass',5200);tone('sine',2600,2200,.25,.012);break;
  case'howl':{const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(380,t);o.frequency.linearRampToValueAtTime(640,t+.35);o.frequency.linearRampToValueAtTime(420,t+1.1);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05*AU.vm,t+.2);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g).connect(AU.dst||AU.out);o.start(t);o.stop(t+1.25)}break;
  case'hiss':noise(.45,.09,'bandpass',4200,2);break;
  case'warn':tone('square',880,880,.12,.05);tone('square',660,660,.12,.05,.15);break;
  case'star':tone('triangle',880,880,.12,.08);tone('triangle',1320,1320,.3,.07,.07);bellP(1760,.04,.07,.6);break;
  case'record':[523,659,784,1047,784,1047].forEach((f,k)=>tone('triangle',f,f,k===5?.6:.14,.08,k*.11));break;
 }AU.dst=null;AU.vm=1}

/* ---------- música ---------- */
const NOTE=m=>440*Math.pow(2,(m-69)/12);
const SCALES={maj:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],min:[0,2,3,5,7,8,10],hmin:[0,2,3,5,7,8,11],mix:[0,2,4,5,7,9,10]};
const SONGS=[
 {root:55,scale:'maj',bpm:112,prog:[0,4,5,3],bass:[0,0,0,1,0,0,1,0,0,0,0,1,0,1,0,0],arpT:'square',leadT:'triangle',kit:'folk',seed:11},
 {root:52,scale:'dor',bpm:102,prog:[0,3,0,6],bass:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],arpT:'triangle',leadT:'sawtooth',kit:'west',seed:23},
 {root:50,scale:'min',bpm:90,prog:[0,5,2,6],bass:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0],arpT:'sine',leadT:'triangle',kit:'soft',seed:37},
 {root:48,scale:'hmin',bpm:124,prog:[0,5,3,4],bass:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1],arpT:'sawtooth',leadT:'square',kit:'rock',seed:51}];
const MUS={on:false,song:0,mode:'calm',step:0,nextT:0,lay:{},timer:0,motif:null,stinger:0};
const MODEG={calm:{pad:.9,arp:.55,bass:0,drum:.22,lead:.45},action:{pad:.5,arp:.7,bass:.9,drum:.9,lead:.75},boss:{pad:.45,arp:.8,bass:1,drum:1,lead:.9},off:{pad:0,arp:0,bass:0,drum:0,lead:0}};
function musInit(){const c=AU.ctx;for(const k of['pad','arp','bass','drum','lead']){const g=c.createGain();g.gain.value=0;g.connect(AU.musG);MUS.lay[k]=g}
 MUS.on=true;MUS.nextT=c.currentTime+.1;MUS.timer=setInterval(musTick,30);musSong(MUS.song,true)}
function musSong(i,force){if(!force&&i===MUS.song)return;MUS.song=i;const S=SONGS[i];srand(S.seed*977);
 const m=[];for(let k=0;k<16;k++){const r=rnd();m.push(r<.28?null:Math.round(rnd(0,7)+(k%4===0?0:rnd(-2,2))))}m[0]=m[0]??2;m[8]=m[8]??4;MUS.motif=m;
 const m2=m.map((v,k)=>v===null?(rnd()<.4?Math.round(rnd(1,6)):null):v+(k>11?-1:0));MUS.motif2=m2}
function musMode(mode){if(MUS.mode===mode)return;MUS.mode=mode;if(!AU.ctx||!MUS.on)return;const G2=MODEG[mode],t=AU.ctx.currentTime;for(const k in MUS.lay)MUS.lay[k].gain.setTargetAtTime(G2[k],t,mode==='calm'?1.2:.6)}
function musApply(){if(!AU.ctx||!MUS.on)return;const G2=MODEG[MUS.mode],t=AU.ctx.currentTime;for(const k in MUS.lay)MUS.lay[k].gain.setTargetAtTime(G2[k],t,.4)}
function sdeg(S,d){const sc=SCALES[S.scale],o=Math.floor(d/7),i=((d%7)+7)%7;return S.root+sc[i]+12*o}
function vn(bus,type,f,t,dur,vol,a=.006,fc=0,det=0){const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;let nd=o;
 if(fc){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(fc,t);fl.frequency.exponentialRampToValueAtTime(Math.max(180,fc*.2),t+dur);fl.Q.value=2;o.connect(fl);nd=fl}
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);nd.connect(g).connect(bus);o.start(t);o.stop(t+dur+.05)}
function mnoise(bus,t,dur,vol,ft,f,q=1){const c=AU.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.noise;fl.type=ft;fl.frequency.value=f;fl.Q.value=q;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(g).connect(bus);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
function kick(t,v){const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g).connect(MUS.lay.drum);o.start(t);o.stop(t+.32)}
function musTick(){const c=AU.ctx;if(!c||c.state!=='running')return;if(MUS.nextT<c.currentTime-.25)MUS.nextT=c.currentTime+.05;
 const S=SONGS[MUS.song],boss=MUS.mode==='boss',sp=60/(S.bpm*(boss?1.1:1))/4;
 while(MUS.nextT<c.currentTime+.16){musStep(S,MUS.step,MUS.nextT,sp,boss);MUS.nextT+=sp;MUS.step++}}
function musStep(S,step,t,sp,boss){const G2=MODEG[MUS.mode],L=MUS.lay,s=step%16,bar=Math.floor(step/16),deg=S.prog[bar%S.prog.length];
 const chord=[deg,deg+2,deg+4].map(d=>sdeg(S,d));
 if(s===0&&G2.pad>.02){for(const m of chord){const f=NOTE(m+12);const dur=sp*16+.3;
   for(const det of[-7,7]){const o=AU.ctx.createOscillator(),g=AU.ctx.createGain();o.type=boss?'sawtooth':'triangle';o.frequency.value=f;o.detune.value=det;const fl=AU.ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=boss?900:1600;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+sp*4);g.gain.setValueAtTime(.045,t+dur-sp*4);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(fl).connect(g).connect(L.pad);o.start(t);o.stop(t+dur+.05)}}}
 if(G2.bass>.02&&S.bass[s]){const m=chord[0]-12+(s>=12&&bar%2?7:0);vn(L.bass,boss?'sawtooth':'triangle',NOTE(m),t,sp*(boss?1.6:2.2),boss?.22:.3,.008,boss?700:1200)}
 const arpStep=MUS.mode==='calm'?2:1;if(G2.arp>.02&&s%arpStep===0){const seq=[0,1,2,1,0,2,1,2],k=(s/arpStep|0)%8;const m=chord[seq[k]]+12+(k>=5?12:0);vn(L.arp,S.arpT,NOTE(m),t,sp*1.6,MUS.mode==='calm'?.05:.04,.004,S.arpT==='sine'?0:2600)}
 if(G2.drum>.02){const calm=MUS.mode==='calm';
  if(calm){if(s%4===2)mnoise(L.drum,t,.05,.05,'highpass',7000)}
  else{const kp=S.kit==='rock'?[0,6,8,10]:S.kit==='west'?[0,7,8]:[0,8];if(kp.includes(s)||(boss&&s===14))kick(t,.55);
   if(s===4||s===12){mnoise(L.drum,t,.16,.25,'bandpass',1800,.8);vn(L.drum,'triangle',190,t,.08,.12)}
   if(s%2===0||boss)mnoise(L.drum,t,s%4===2?.09:.04,s%4===2?.09:.05,'highpass',7500);
   if(S.kit==='west'&&s%4===3)vn(L.drum,'square',1300,t,.03,.04)}}
 if(G2.lead>.02){const ph=bar%8;const motif=ph<2?MUS.motif:ph>=4&&ph<6?MUS.motif2:null;
  if(motif&&s%2===0){const v=motif[(ph%2)*8+s/2];if(v!==null){const m=sdeg(S,v+7);const calm=MUS.mode==='calm';vn(L.lead,calm?'sine':S.leadT,NOTE(m+(calm?12:0)),t,sp*(calm?3.5:2.4),calm?.06:.05,.01,S.leadT==='sawtooth'||S.leadT==='square'?2400:0,calm?0:4)}}}}
function musStinger(kind){if(!AU.ctx||!AU.on)return;const S=SONGS[MUS.song],t=AU.ctx.currentTime+.05;
 const seq=kind==='win'?[0,2,4,7,4,7,9,11,14]:kind==='lose'?[4,3,2,0,-3]:kind==='boss'?[0,0,1,0]:[0,4,7];
 seq.forEach((d,k)=>{const m=sdeg(S,d)+12;vn(AU.musG,kind==='lose'?'triangle':'square',NOTE(m),t+k*(kind==='win'?.13:.2),kind==='win'&&k===seq.length-1?1.2:.3,.07,.01,2400)})}
/* ================= jogo ================= */
let scene,camera,renderer,sun,hemi,spot;
const ETYPES={
 goblin:{name:'Saqueador',hp:28,spd:6.3,dmg:3,rate:1.1,gold:5,r:.45,sc:1,desc:'Rápido e fraco. Sempre vem em bando.'},
 bat:{name:'Morcego',hp:16,spd:8.5,dmg:1.5,rate:.8,gold:3,r:.4,fly:1,sc:1,desc:'Voa. Canhão e morteiro não conseguem acertar.'},
 bomber:{name:'Pavio',hp:38,spd:5.4,dmg:21,rate:1,gold:7,r:.5,sc:1.05,desc:'Explode quando encosta no carrinho. Derrube de longe!'},
 thrower:{name:'Fundeiro',hp:42,spd:5,dmg:5,rate:2.4,gold:8,r:.45,sc:1,far:10.5,desc:'Fica longe e atira pedras.'},
 shield:{name:'Escudeiro',hp:62,spd:4.7,dmg:4,rate:1.3,gold:11,r:.55,sc:1.05,res:{gat:.4},desc:'Escudo de ferro: a metralhadora quase não faz efeito. Use balista, canhão ou fogo.'},
 wolf:{name:'Lobo',hp:34,spd:9.2,dmg:3,rate:.8,gold:6,r:.5,sc:1,desc:'Corre muito e ataca em matilha.'},
 salam:{name:'Salamandra',hp:70,spd:5.8,dmg:5,rate:1,gold:10,r:.55,sc:1.1,res:{fla:0},fireImm:1,desc:'Nasceu na lava: fogo não faz nada contra ela.'},
 mole:{name:'Toupeira',hp:70,spd:6.6,dmg:4,rate:1,gold:10,r:.6,sc:1,desc:'Cava por baixo da terra. Só dá para acertar quando ela sai.'},
 brute:{name:'Brutamontes',hp:240,spd:3.6,dmg:14,rate:1.7,gold:25,r:.95,sc:1,desc:'Lento, enorme e muito resistente.'},
 king:{name:'Rei Saqueador',hp:1500,spd:4.6,dmg:18,rate:2.4,gold:240,r:1.5,sc:1.45,boss:1,far:2.9,summon:'goblin',nsum:4,throwK:'barrel',desc:'O chefe dos saqueadores quer o seu ouro.'},
 sgolem:{name:'Colosso de Arenito',hp:2300,spd:4.2,dmg:22,rate:2.8,gold:280,r:2.2,sc:1.1,boss:1,far:3.4,summon:'thrower',nsum:3,throwK:'sand',desc:'Acordou dentro da mina antiga.'},
 yeti:{name:'Yeti Ancião',hp:2800,spd:4.8,dmg:22,rate:2.5,gold:300,r:1.8,sc:1.65,boss:1,far:3,summon:'wolf',nsum:4,throwK:'snow',desc:'O senhor dos picos gelados.'},
 golem:{name:'Golem de Cristal',hp:3400,spd:4.2,dmg:26,rate:3,gold:320,r:2.2,sc:1.15,boss:1,far:3.4,summon:'salam',nsum:3,throwK:'crystal',desc:'O guardião do coração da montanha.'},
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
const WHP=[1,1.12,1.22,1.3],GOLDM=[1,1.1,1.2,1.3],START_GOLD=[150,260,330,400],DMGM=[1,1.08,1.16,1.24];
const AMBUSH=[['goblin','goblin','bomber'],['goblin','shield','thrower'],['wolf','wolf','shield'],['salam','goblin','bomber']];
const TIPS=[
 ['Bem-vindo ao Vale Dourado! Compre torres e toque em Partir quando estiver pronto.','Morcegos voam: canhão não acerta. A metralhadora dá conta.','Fique de olho nos baús ao lado do trilho: o carrinho pega sozinho.','Pedras no trilho param o carrinho. Dinamite resolve rápido!','Dizem que o Rei Saqueador espera perto da Vila Dourada… Venha preparado.'],
 ['O Desfiladeiro é terra de Escudeiros. A Balista atravessa escudos e filas inteiras.','Fundeiros atiram de longe. Torres de longo alcance ajudam.','Brutamontes aguentam muito: a Bobina Tesla também atordoa.','Morcegos vêm em nuvens. Tesla e metralhadora são ótimas.','A mina antiga guarda um Colosso de Arenito. Leve dinamite!'],
 ['Nos Picos, lobos correm em matilha. O Congelador deixa todos lentos.','O Pulso gélido congela tudo perto do carrinho por alguns segundos.','Avalanches bloqueiam o trilho. Mantenha a dinamite carregada.','Escudeiros e lobos juntos? Congelador + Balista é uma dupla forte.','O Yeti Ancião chama os lobos. Derrube a matilha rápido.'],
 ['Grutas de cristal: toupeiras e morcegos. Lança-chamas e Tesla funcionam bem.','O Morteiro acerta de muito longe, mas não acerta quem voa.','Salamandras são imunes a fogo! Troque o lança-chamas por outra torre.','Use o Bombardeio quando a horda ficar grande demais.','O Golem de Cristal guarda a Forja Antiga. É agora ou nunca!']];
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
const hpMax=()=>120+90*G.wagons+45*G.armor,dynMax=()=>3+G.dynLv,dynDmg=()=>80*(1+.3*G.dynLv);
const ARMOR_COST=[90,140,200],WAGON_COST=[220,380];
const goldMul=()=>GOLDM[G.wi]*(G.risk?1.5:1),dmgMul=()=>DMGM[G.wi];

/* ---------- carrinho ---------- */
function rebuildTrain(turrets){
 for(const c of G.cars)scene.remove(c.g);
 G.cars=[buildLoco()];for(let k=0;k<G.wagons;k++)G.cars.push(buildWagon());
 G.cars.forEach((c,k)=>{c.off=k===0?1.95:5.95+(k-1)*3.85;c.k=k;c.flash=0;c.slots.forEach(s=>s.car=c);scene.add(c.g)});
 G.slots=G.cars.flatMap(c=>c.slots);
 (turrets||[]).forEach((t,i)=>{if(t&&G.slots[i])setTurret(G.slots[i],t[0],t[1],t[2])});
 placeTrain(0)}
function setTurret(sl,type,lvl,prio){const keep=prio||(sl.tur&&sl.tur.prio)||'near';if(sl.tur)sl.anchor.remove(sl.tur.model.g);
 if(!type){sl.tur=null;return}const m=buildTurret(type,lvl);sl.anchor.add(m.g);sl.tur={type,lvl,prio:keep,cd:R(0,.3),yawW:sl.car.yaw||0,model:m,target:null,retT:0,rec:0,spin:0}}
const _fa=new THREE.Vector3(),_fb=new THREE.Vector3(),_bx=new THREE.Vector3(),_by=new THREE.Vector3(),_bz=new THREE.Vector3(),_up=new THREE.Vector3(0,1,0),_qr=new THREE.Quaternion();
function placeTrain(dt){
 for(const c of G.cars){const s=G.s-c.off;const a=tpos(s+1,{}),b=tpos(s-1,{});
  _fa.set(a.x,a.y,a.z);_fb.set(b.x,b.y,b.z);_bx.subVectors(_fa,_fb).normalize();_bz.crossVectors(_bx,_up).normalize();_by.crossVectors(_bz,_bx);
  _m4.makeBasis(_bx,_by,_bz);c.g.quaternion.setFromRotationMatrix(_m4);
  const roll=clamp(-a.cu*G.v*G.v*.05,-.09,.09);c.roll=lerp(c.roll||0,roll,damp(4,dt||1));_qr.setFromAxisAngle(V3(1,0,0),c.roll);c.g.quaternion.multiply(_qr);
  const bob=G.v>.3?Math.sin(G.dist*5.1+c.k*1.7)*.025*Math.min(1,G.v/4):0;
  c.g.position.set((a.x+b.x)/2,(a.y+b.y)/2+RAILY+bob,(a.z+b.z)/2);
  c.fx=_bx.x;c.fz=_bx.z;const l=Math.hypot(c.fx,c.fz)||1;c.fx/=l;c.fz/=l;c.nx=-c.fz;c.nz=c.fx;c.yaw=Math.atan2(-c.fz,c.fx);c.cx=c.g.position.x;c.cy=c.g.position.y;c.cz=c.g.position.z;
  for(const w of c.wheels)w.rotation.z=-G.dist/.36;
  if(c.rods){const a2=-G.dist/.36;c.rods.position.set(Math.sin(a2)*.12,.36+Math.cos(a2)*.12,0)}
  if(c.flash>0){c.flash-=dt;c.body.material=c.flash>0?MAT.hit:MAT.vc}
  c.g.updateMatrixWorld(true)}}
function trainLen(){return G.cars[G.cars.length-1].off+1.9}
function locoTop(){const c=G.cars[0];return{x:c.cx,y:c.cy+2.4,z:c.cz}}

/* ---------- inimigos ---------- */
const HPB={bg:new THREE.PlaneGeometry(1,.16),fg:new THREE.PlaneGeometry(1,.16).translate(.5,0,0),mb:new THREE.MeshBasicMaterial({color:0x1a1418,depthTest:false,transparent:true,opacity:.75}),mf:new THREE.MeshBasicMaterial({color:0xff5a4a,depthTest:false})};
function enemyHp(d,type){if(d.boss)return d.hp*(G.risk?1.15:1);if(type==='balloon')return d.hp*(1+.25*G.wi);if(type==='rocks')return d.hp*WHP[G.wi]*Math.sqrt(HPMUL[G.ns]);return d.hp*WHP[G.wi]*HPMUL[G.ns]}
function spawnEnemy(type,o={}){
 const d=ETYPES[type];if(G.enemies.length>=72&&!d.boss&&!d.stat)return null;
 let side=o.side||(Math.random()<.5?-1:1);const behind=o.behind;
 let s=o.s??clamp(G.s+(behind?-R(24,32):R(30,48))+(o.ds||0),2,TL-2),lat=o.lat??side*(d.boss?17:type==='balloon'?24:R(9,24));
 let p=tpos(s,{}),x=p.x-p.tz*lat,z=p.z+p.tx*lat;
 if(!d.fly&&!d.stat&&heightAt(x,z)<WATERY+.15){side=-side;lat=-lat;x=p.x-p.tz*lat;z=p.z+p.tx*lat;if(heightAt(x,z)<WATERY+.15)return null}
 const m=buildEnemyModel(type);m.root.scale.setScalar(d.sc*(type==='goblin'||type==='wolf'?R(.92,1.08):1));scene.add(m.root);
 const ck=d.boss?0:(type==='brute'?(Math.random()*G.cars.length|0):(Math.random()<.35?0:Math.random()*G.cars.length|0));
 const hp=enemyHp(d,type);
 const e={type,d,m,x,y:d.stat?p.y:heightAt(x,z),z,hp,max:hp,state:type==='mole'?'burrow':d.stat?'static':type==='balloon'?'drift':'run',car:ck,side:Math.sign(lat)||1,along:d.boss?0:R(-1.2,1.2),
  slotLat:d.far||(d.fly?.2:.85+d.r+.3),atkT:R(.2,.8),ph:R(0,TAU),face:Math.atan2(-x,-z),flashT:0,stun:0,burn:0,burnT:0,acc:0,accT:0,kx:0,kz:0,vy:0,vx:0,vz:0,dead:false,swing:0,atkN:0,throwT:R(1,2.5),
  slow:0,slowT:0,frz:0,_mk:0,s,t:0};
 if(d.stat){e.face=Math.atan2(p.tx,p.tz);m.root.rotation.y=e.face}
 if(type==='balloon'){e.y=heightAt(x,z)+9;e.bs=G.s+16;e.lat0=lat}
 if(d.boss){G.boss=e;showBoss(true,d.name);sfx('roar');musMode('boss');musStinger('boss')}
 if(type==='mole'){m.body.visible=false}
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
 if(e.burnT>0){e.burnT-=dt;hurtEnemy(e,e.burn*dt,true,'burn');if(Math.random()<dt*14)PF.emit(e.x+R(-.3,.3),e.y+R(.4,1.4)*d.sc,e.z+R(-.3,.3),0,R(1.5,3),0,R(.25,.45),R(.12,.2),0,pick(['#ff8a3a','#ffcf4a']),{drag:1})}
 if(e.dead)return;
 if(e.accT>0){e.accT-=dt;if(e.accT<=0&&e.acc>=1){popNum(e.x,e.y+2*d.sc*(d.boss?2:1),e.z,Math.round(e.acc),'small');e.acc=0}}
 if(e.frz>0){e.frz-=dt;if(Math.random()<dt*6)PF.emit(e.x+R(-.4,.4),e.y+R(.3,1.4)*d.sc,e.z+R(-.4,.4),0,R(.2,.8),0,.5,.12,0,'#dff6ff',{drag:2});m.root.position.set(e.x,e.y,e.z);return}
 if(e.slowT>0&&Math.random()<dt*3)PF.emit(e.x,e.y+.3,e.z,R(-.5,.5),R(.3,1),R(-.5,.5),.5,.09,0,'#bfeaff',{drag:2});
 const spd=d.spd*(e.stun>0?0:1)*(1-e.slow);
 if(e.state==='air'){e.x+=e.kx*dt;e.z+=e.kz*dt;e.vy-=28*dt;e.y+=e.vy*dt;m.root.rotation.x+=dt*6*Math.sign(e.kx||1);const gh=d.fly?heightAt(e.x,e.z)+3:heightAt(e.x,e.z);
  if(e.y<=gh&&e.vy<0){e.y=gh;e.state='run';e.kx=e.kz=0;m.root.rotation.x=0;dust(e.x,e.y,e.z,3)}m.root.position.set(e.x,e.y,e.z);return}
 if(e.state!=='flee'){
  carSlot(e,_sl);let dx=_sl.x-e.x,dz=_sl.z-e.z;const dist=Math.hypot(dx,dz)||.001;
  if(e.state==='run'||e.state==='burrow'){
   const sp=spd+(dist<8?G.v:0);const st=Math.min(sp*dt,dist);const ox=e.x,oz=e.z;e.x+=dx/dist*st;e.z+=dz/dist*st;e.vx=(e.x-ox)/dt;e.vz=(e.z-oz)/dt;e.face=Math.atan2(dx,dz);
   if(e.state==='burrow'){if(Math.random()<dt*12)dust(e.x,heightAt(e.x,e.z),e.z,1,'#8a6a4a',1.2);if(dist<2.8){e.state='run';m.body.visible=true;m.mound.visible=false;dust(e.x,e.y,e.z,10,'#8a6a4a',3);sparks(e.x,e.y+.5,e.z,4,'#c9a070')}}
   if(dist<.6&&e.state==='run'){e.state='att';e.atkT=Math.min(e.atkT,.4);if(e.type==='bomber'){bomberBlow(e);return}}
   if(d.boss&&dist>6){e.throwT-=dt;if(e.throwT<=0){e.throwT=3.2;enemyThrow(e,'boulder')}}
   const back=(G.s-trainLen())-tposS(e);if(back>40)e.remove=true}
  else if(e.state==='att'){const ox=e.x,oz=e.z;e.x=lerp(e.x,_sl.x,damp(10,dt));e.z=lerp(e.z,_sl.z,damp(10,dt));e.vx=(e.x-ox)/dt;e.vz=(e.z-oz)/dt;
   const c=_sl.c;e.face=Math.atan2(c.cx-e.x,c.cz-e.z);
   if(e.stun<=0){e.atkT-=dt*(1-e.slow*.5);if(e.atkT<=0){e.atkT=d.rate*(d.boss?1:R(.85,1.15));enemyAttack(e,c)}}
   if(e.slamT>0){e.slamT-=dt;if(e.slamT<=0)bossSlam(e,e.slamCar)}}
 }
 if(!d.fly&&e.state!=='burrow')for(const o of G.enemies){if(o===e||o.dead||o.d.fly||o.d.stat||o.state==='burrow')continue;const dx=e.x-o.x,dz=e.z-o.z,dd=dx*dx+dz*dz,rr=(d.r+o.d.r)*.9;if(dd<rr*rr&&dd>1e-4){const l=Math.sqrt(dd),k=(rr-l)*.5;e.x+=dx/l*k;e.z+=dz/l*k}}
 const gh=heightAt(e.x,e.z);
 if(d.fly){const c=G.cars[Math.min(e.car,G.cars.length-1)];const ty=e.state==='att'?c.cy+2.2:gh+3.2;e.y=lerp(e.y,ty+Math.sin(G.clock*5+e.ph)*.3,damp(5,dt))}else e.y=gh;
 m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=lerp(m.root.rotation.y,m.root.rotation.y+angDiff(m.root.rotation.y,e.face),damp(12,dt));
 animEnemy(e,dt,spd)}
function tposS(e){const i=nearIdx(e.x,e.z,e._hi??-1);e._hi=i;return i*TDS}
function animEnemy(e,dt,spd){const m=e.m,t=e.type,d=e.d;
 const moving=e.state==='run'||e.state==='att'||e.state==='flee';e.ph+=dt*(t==='brute'||t==='king'||t==='yeti'?7:d.boss?5:t==='wolf'?15:t==='salam'?11:12)*(moving?1:.3)*(e.stun>0?0:1)*(1-e.slow*.6);
 if(e.swing>0)e.swing=Math.max(0,e.swing-dt*3);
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
 if(d.boss){e.wind=1;e.slamT=.65;e.slamCar=c;return}
 hurtTrain(d.dmg*dmgMul(),c);sparks(lerp(e.x,c.cx,.6),c.cy+.8,lerp(e.z,c.cz,.6),3,e.type==='salam'?'#ffb84a':'#fff1c0');if(e.type==='salam'&&Math.random()<.3)sfx('hiss',.5,e.x,e.z)}
function bossSlam(e,c){e.wind=0;e.swing=1;sfx('slam',0,e.x,e.z);const cx=e.x+(c.cx-e.x)*.5,cz=e.z+(c.cz-e.z)*.5;
 const rc={king:'#ffe08a',sgolem:'#ffc48a',yeti:'#dff6ff',golem:'#9ff3ff'}[e.type]||'#ffffff';fxRing(cx,heightAt(cx,cz),cz,6,rc,.6);dust(cx,heightAt(cx,cz),cz,14,e.type==='yeti'?'#eef6ff':'#9aa0aa',5);hurtTrain(e.d.dmg*dmgMul(),c);
 if(e.atkN%4===0)for(let k=0;k<e.d.nsum;k++)spawnEnemy(e.d.summon,{side:e.side})}
function enemyThrow(e,kind){const c=G.cars[Math.min(e.car,G.cars.length-1)];const T=kind==='boulder'?1.2:.9;const ts=G.s-c.off+G.v*T;const p=tpos(ts,{});
 const m=mesh(kind==='boulder'?EG.bould[e.d.throwK]:EG.rock);scene.add(m);const y0=e.y+(kind==='boulder'?4*e.d.sc:1.6);
 G.proj.push({kind,m,x0:e.x,y0,z0:e.z,x1:p.x+R(-.4,.4),y1:p.y+RAILY+1,z1:p.z+R(-.4,.4),t:0,T,h:kind==='boulder'?5:2.5,dmg:(kind==='boulder'?20:e.d.dmg)*dmgMul(),hostile:1});sfx('throw',.1,e.x,e.z)}
function bomberBlow(e){const c=G.cars[Math.min(e.car,G.cars.length-1)];explosion(e.x,e.y,e.z,3,false);sfx('boom',0,e.x,e.z);hurtTrain(e.d.dmg*dmgMul(),c);
 for(const o of G.enemies)if(o!==e&&!o.dead&&!o.d.stat&&Math.hypot(o.x-e.x,o.z-e.z)<3)hurtEnemy(o,30);e.dead=true;e.remove=true}
function hurtEnemy(e,dmg,silent,src){if(e.dead||e.state==='burrow'||e.state==='dying')return;
 const res=e.d.res;if(res&&src&&res[src]!==undefined){const r=res[src];if(r===0){if(!silent&&Math.random()<.25)popNum(e.x,e.y+2*e.d.sc,e.z,'imune','small');return}
  dmg*=r;if(src==='gat'&&Math.random()<.2){sparks(e.x,e.y+1,e.z,2,'#ffffff');sfx('clank',.12,e.x,e.z)}}
 if(e.frz>0)dmg*=1.25;e.hp-=dmg;
 if(!silent){e.flashT=.07;if(dmg>=20)popNum(e.x,e.y+(e.d.boss?5:e.type==='balloon'?2:2*e.d.sc),e.z,Math.round(dmg),dmg>=60?'big':'');else{e.acc+=dmg;if(e.accT<=0)e.accT=.35}}else{e.acc+=dmg;if(e.accT<=0)e.accT=.45}
 if(!e.hpb&&!e.d.boss){const b=new THREE.Group(),bg=new THREE.Mesh(HPB.bg,HPB.mb),fg=new THREE.Mesh(HPB.fg,HPB.mf);fg.position.x=-.5;fg.position.z=.001;bg.renderOrder=fg.renderOrder=10;b.add(bg,fg);b.fg=fg;scene.add(b);e.hpb=b}
 if(e.hpb)e.hpb.fg.scale.x=Math.max(.001,e.hp/e.max);
 if(e.hp<=0)killEnemy(e,src)}
function coinBurst(x,y,z,gold,nmax=6){const n=Math.min(nmax,Math.max(1,Math.round(gold/5)));
 for(let k=0;k<n;k++){const a=R(0,TAU);PC.emit(x,y,z,Math.cos(a)*R(1,3),R(6,9),Math.sin(a)*R(1,3),9,.32,.32,'#ffffff',{home:locoTop,val:gold/n,spin:R(6,12)})}}
function killEnemy(e){e.dead=true;e.state='dying';e.dieT=0;e.vy=8;const c=G.cars[0];const dx=e.x-c.cx,dz=e.z-c.cz,l=Math.hypot(dx,dz)||1;e.vx=dx/l*5;e.vz=dz/l*5;
 if(e.hpb){scene.remove(e.hpb);e.hpb=null}e.flashT=0;e.frz=0;setMat(e);
 if(e.type==='balloon'){e.vy=0;sfx('balloon',0,e.x,e.z);sparks(e.x,e.y,e.z,14,'#ffd23f');dropCrate(e.x,e.y-2.5,e.z);return}
 if(e.d.stat){sfx('crumble',0,e.x,e.z);for(let k=0;k<5;k++)dust(e.x+R(-1.5,1.5),e.y,e.z+R(-1.5,1.5),6,'#a9a39a',4);explosion(e.x,e.y,e.z,2.5,false);
  coinBurst(e.x,e.y+1,e.z,e.d.gold*goldMul());if(G.block===e){G.block=null;warn('Caminho livre!')}return}
 G.kills++;sfx('pop',.03,e.x,e.z);dust(e.x,e.y,e.z,e.d.boss?30:6,e.type==='bat'?'#8a6ab8':'#c9b08a',e.d.boss?6:2.5);sparks(e.x,e.y+1,e.z,6,'#ffe08a');
 coinBurst(e.x,e.y+1,e.z,e.d.gold*goldMul(),e.d.boss?20:6);
 if(e.d.boss){G.bossKilled=1;G.boss=null;showBoss(false);explosion(e.x,e.y+3,e.z,5,true);sfx('boom');banner(e.d.name+' caiu!','O caminho até a estação está livre');musMode('action')}}
function collectCoin(v){G.gold+=v;G.goldTotal+=v;sfx('coin',.045);bumpGold()}
function dropCrate(x,y,z){const m=new THREE.Group();m.add(mesh(EG.crate),mesh(EG.chute,MAT.vcd,false));scene.add(m);const p=tpos(G.s+G.v*2.2,{});const tx=lerp(x,p.x,.6),tz=lerp(z,p.z,.6);
 G.proj.push({kind:'crate',m,x0:x,y0:y,z0:z,x1:tx,y1:heightAt(tx,tz)+.4,z1:tz,t:0,T:2.2,h:0})}

/* ---------- dano no carrinho ---------- */
function hurtTrain(dmg,c){if(G.state!=='play')return;dmg=Math.round(dmg);G.hp-=dmg;c=c||G.cars[0];c.flash=.09;popNum(c.cx,c.cy+2.2,c.cz,'-'+dmg,'bad');sfx('hit',.06,c.cx,c.cz);G.hitT=.35;
 if(G.hp<=0){G.hp=0;trainDestroyed()}}

/* ---------- torres ---------- */
const _tw=new THREE.Vector3(),_mw=new THREE.Vector3(),_tg=new THREE.Vector3();
const targetable=e=>!(e.dead||e.state==='burrow'||e.state==='flee'||e.state==='dying');
function findTarget(x,z,L,type,prio){let best=null,bs=1e9;
 for(const e of G.enemies){if(!targetable(e))continue;const fly=e.d.fly;if((type==='can'||type==='mor')&&fly)continue;
  const d=Math.hypot(e.x-x,e.z-z);if(d>L.range)continue;if(L.min&&d<L.min)continue;
  let sc=d-(e.state==='att'?7:0)-(e.type==='bomber'?5:0)-(e.d.boss?3:0)+(e.d.stat?3:0);
  if(prio==='strong')sc=d*.05-e.hp*.02;else if(prio==='air'&&fly)sc-=40;
  if(type==='mor'){let n=0;for(const o of G.enemies)if(o!==e&&targetable(o)&&!o.d.fly&&Math.abs(o.x-e.x)<L.splash&&Math.abs(o.z-e.z)<L.splash)n++;sc-=n*3}
  if(e.d.lowp)sc+=80;
  if(sc<bs){bs=sc;best=e}}return best}
function aimY(e){return e.y+(e.d.fly?(e.type==='balloon'?-.6:0):e.d.stat?1:.8*e.d.sc*(e.d.boss?3:1))}
function updTurrets(dt){let flame=0;const ovr=G.ovrT>0?1.8:1;
 for(const sl of G.slots){const t=sl.tur;if(!t)continue;const T=TTYPES[t.type],L=T.lv[t.lvl-1],md=t.model;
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
   for(let k=0;k<5;k++)PL.emit(_mw.x,_mw.y,_mw.z,R(-1,1),R(.5,1.5),R(-1,1),R(.4,.7),.25,.6,'#d8d2c8',{drag:3});PF.emit(_mw.x,_mw.y,_mw.z,0,0,0,.08,.6,.2,'#ffd06a');sfx('cannon',.08,_tw.x,_tw.z)}
  if(t.type==='mor'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.rec=1;const dd=Math.hypot(e.x-_mw.x,e.z-_mw.z),T2=1.05+dd/34;const px=e.x+e.vx*T2*.8,pz=e.z+e.vz*T2*.8;
   const m=mesh(EG.mshell);scene.add(m);G.proj.push({kind:'mshell',m,x0:_mw.x,y0:_mw.y,z0:_mw.z,x1:px,y1:heightAt(px,pz),z1:pz,t:0,T:T2,h:5+dd*.22,dmg:L.dmg,splash:L.splash,src:'mor'});
   for(let k=0;k<7;k++)PL.emit(_mw.x,_mw.y,_mw.z,R(-1,1),R(1,2.5),R(-1,1),R(.5,.9),.3,.8,'#d8d2c8',{drag:2.5});PF.emit(_mw.x,_mw.y,_mw.z,0,0,0,.1,.7,.2,'#ffd06a');sfx('mortar',.1,_tw.x,_tw.z)}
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
    PF.emit(_mw.x,_mw.y,_mw.z,vx+sl.car.fx*G.v,R(-.5,1.5),vz+sl.car.fz*G.v,R(.45,.62),R(.15,.25),R(.5,.8),pick(['#ff6a2a','#ffa53a','#ffd04a','#ff8a3a']),{drag:2.4,grav:-2})}}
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
function land(p){const x=p.x1,z=p.z1,y=p.y1;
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
 G.dyn--;const T=.5+d/42,m=mesh(EG.dyn);scene.add(m);G.proj.push({kind:'dyn',m,x0:L.x,y0:L.y,z0:L.z,x1:px,y1:heightAt(px,pz)+.1,z1:pz,t:0,T,h:2.5+d*.12});sfx('throw')}
function autoDyn(){if(G.state!=='play')return;let best=null,bd=1e9;const L=locoTop();for(const e of G.enemies){if(!targetable(e)||e.type==='balloon')continue;const d=Math.hypot(e.x-L.x,e.z-L.z)-(e.state==='att'?6:0)-(e.d.stat&&G.v<.5?8:0);if(d<bd&&d<DYN_RANGE){bd=d;best=e}}
 if(best)throwDyn(best.x+best.vx*.5,best.z+best.vz*.5);else sfx('deny',.2)}

/* ---------- ferramentas ---------- */
function useTool(k){if(G.state!=='play'||G.paused)return;if(k==='dyn'){autoDyn();return}
 const lv=G.tl[k];if(!lv||G.tcd[k]>0){sfx('deny',.2);return}
 const T=TOOLS[k],i=lv-1;G.tcd[k]=G.tcdMax[k]=T.cd[i];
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
 const nC=(G.risk?2:1)+(Math.random()<.5?1:0);for(let k=0;k<nC;k++)ev.push({kind:'chest',s:a+L*R(.12,.82)});
 if(!boss&&G.ns>=2)ev.push({kind:Math.random()<.6?'rocks':'ambush',s:a+L*R(.35,.68)});
 if(G.risk&&!boss)ev.push({kind:'ambush',s:a+L*R(.75,.85)});
 if(Math.random()<.55)ev.push({kind:'balloon',s:a+L*R(.2,.7)});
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
    for(let k=0;k<6+G.ns;k++)spawnEnemy(A[k%3],{side:k%2?1:-1,ds:R(-6,10)});for(let k=0;k<4;k++)spawnEnemy(A[0],{side:k%2?1:-1,behind:true})}}}}
function clearEvents(){for(const ev of G.events)if(ev.m)scene.remove(ev.m);G.events=[];G.block=null}

/* ---------- ondas ---------- */
function updWaves(dt){const wv=WAVESETS[G.wi][G.ns];if(!wv)return;const a=W.st[G.ns-1],b=W.st[G.ns];const f=(G.s-a)/(b-a);if(G.s>b-28)return;
 wv.ev.forEach((ev,k)=>{if(!G.evFired[k]&&f>=ev[0]){G.evFired[k]=1;const side=Math.random()<.5?-1:1;
  if(ev[1]==='BOSS'){const bt=W.world.boss;banner('Algo enorme se aproxima…',ETYPES[bt].name);spawnEnemy(bt,{side:stationSide(G.s)});return}
  if(ev[1]==='brute'||ev[1]==='bomber'||ev[1]==='shield')warn(ETYPES[ev[1]].name+(ev[2]>1?'s':'')+' à vista!');
  for(let i=0;i<ev[2];i++)spawnEnemy(ev[1],{side,ds:R(-4,4)})}});
 G.spawnT-=dt;if(G.spawnT<=0){const r0=wv.r0??RATE0[G.ns][0],r1=wv.r1??RATE0[G.ns][1];const r=lerp(r0,r1,f)*(G.risk?1.4:1);let t=pickW(wv.mix);
  const n=t==='goblin'||t==='wolf'?2+(Math.random()*(1+G.ns*.5)|0):t==='bat'?3+(Math.random()*3|0):1;
  const side=Math.random()<.5?-1:1,behind=(t==='bat'||t==='wolf')&&Math.random()<.4;for(let i=0;i<n;i++)spawnEnemy(t,{side,behind,ds:R(-3,3)});G.spawnT=n/r*R(.7,1.3)}}
function pickW(mix){let s=0;for(const k in mix)s+=mix[k];let r=Math.random()*s;for(const k in mix){r-=mix[k];if(r<=0)return k}return'goblin'}
function wavePreview(wi,ns){const wv=WAVESETS[wi][ns];if(!wv)return[];const set=new Set(Object.keys(wv.mix));for(const ev of wv.ev)set.add(ev[1]==='BOSS'?WORLDS[wi].boss:ev[1]);return[...set]}

/* ---------- carrinho em movimento ---------- */
function updTrain(dt){
 if(G.state==='play'){let target=W.st[G.ns],isSt=true;if(G.block&&!G.block.dead){const bs=G.block.s-4.4;if(bs<target){target=bs;isSt=false}}
  const rem=target-G.s;const vStop=Math.sqrt(2*2.3*Math.max(0,rem));const vT=Math.min(G.vMax,vStop);
  G.v+=clamp(vT-G.v,-4*dt,1.4*dt);G.s=Math.min(target,G.s+G.v*dt);if(rem<.06&&G.v<.3){G.s=target;G.v=0;if(isSt)arrive()}
  if(G.dyn<dynMax()){G.dynCd+=dt;if(G.dynCd>=DYN_RECH){G.dynCd=0;G.dyn++}}
  for(const k in G.tcd)if(G.tcd[k]>0)G.tcd[k]=Math.max(0,G.tcd[k]-dt);if(G.ovrT>0)G.ovrT-=dt}
 else if(G.state!=='over')G.v=Math.max(0,G.v-6*dt);
 G.dist+=G.v*dt;G.clack+=G.v*dt;if(G.clack>3.4){G.clack=0;if(G.v>1)sfx('clack')}
 G.smokeT-=dt;if(G.smokeT<=0&&G.cars[0]&&G.state!=='over'){G.smokeT=G.v>.5?.06:.22;G.cars[0].chim.getWorldPosition(_v);PL.emit(_v.x,_v.y,_v.z,R(-.3,.3)-G.cars[0].fx*G.v*.4,R(1.5,2.6),R(-.3,.3)-G.cars[0].fz*G.v*.4,R(1,1.6),R(.2,.3),R(.8,1.2),pick(['#f2efe9','#dcd7cf','#c8c2b8']),{drag:1.2,grav:-.6})}
 placeTrain(dt)}

/* ---------- salvar, recordes ---------- */
const SAVEK='fimdalinha.v2',RECK='fimdalinha.rec.v2';
function snapshot(){return{wi:G.wi,ns:G.ns,gold:Math.round(G.gold),hp:G.hp,armor:G.armor,dynLv:G.dynLv,wagons:G.wagons,turrets:G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl,s.tur.prio]:null),tl:{...G.tl},kills:G.kills,time:G.time,goldTotal:Math.round(G.goldTotal),bossKilled:G.bossKilled||0}}
function saveCP(){G.cp=snapshot();try{localStorage.setItem(SAVEK,JSON.stringify(G.cp))}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SAVEK));return s&&s.wi>=0&&s.wi<WORLDS.length?s:null}catch(e){return null}}
function loadRec(){try{const r=JSON.parse(localStorage.getItem(RECK));if(r&&Array.isArray(r.w))return r}catch(e){}return{unlocked:1,w:[]}}
function saveRec(r){try{localStorage.setItem(RECK,JSON.stringify(r))}catch(e){}}
function finishRecord(){const hpP=clamp(G.hp/hpMax(),0,1);const stars=1+(hpP>=.4?1:0)+(hpP>=.75?1:0);const score=Math.round(G.kills*10+G.goldTotal+hpP*600+(G.bossKilled?800:0));
 const rec=loadRec(),r=rec.w[G.wi]||{};const res={stars,score,time:G.time,kills:G.kills,hpP,newScore:score>(r.score||0),newStars:stars>(r.stars||0),newTime:!r.time||G.time<r.time,first:!r.done,prev:r};
 rec.w[G.wi]={stars:Math.max(stars,r.stars||0),score:Math.max(score,r.score||0),time:r.time?Math.min(r.time,G.time):G.time,kills:Math.max(G.kills,r.kills||0),done:1};
 rec.unlocked=Math.max(rec.unlocked||1,Math.min(WORLDS.length,G.wi+2));saveRec(rec);G.lastRes=res;return res}

/* ---------- estações ---------- */
function clearWorld(){for(const e of G.enemies){scene.remove(e.m.root);if(e.hpb)scene.remove(e.hpb)}G.enemies=[];for(const p of G.proj)scene.remove(p.m);G.proj=[];G.boss=null;showBoss(false);clearEvents();
 if(PF){PF.p.length=0;PL.p.length=0;BM.b.length=0;PC.p.length=0}}
function newCP(wi){return{wi,ns:0,gold:START_GOLD[wi],hp:null,armor:0,dynLv:0,wagons:1,turrets:[null,['gat',1,'near'],null],tl:{rep:0,ovr:0,frz:0,air:0},kills:0,time:0,goldTotal:0,bossKilled:0}}
async function startFrom(cp,wi=0){if(!cp)cp=newCP(wi);hideOv();$('title').classList.add('hidden');if(W.wi!==cp.wi)await loadWorld(cp.wi);clearWorld();
 Object.assign(G,{wi:cp.wi,ns:cp.ns,gold:cp.gold,armor:cp.armor,dynLv:cp.dynLv,wagons:cp.wagons,kills:cp.kills,time:cp.time,goldTotal:cp.goldTotal,bossKilled:cp.bossKilled||0,v:0,seen:{},evFired:[],
  tl:{rep:0,ovr:0,frz:0,air:0,...(cp.tl||{})},tcd:{rep:0,ovr:0,frz:0,air:0},ovrT:0,risk:false,riskNext:false,paused:false});
 for(let w=1;w<=cp.ns;w++)for(const t of wavePreview(cp.wi,w))G.seen[t]=1;
 G.s=W.st[cp.ns];rebuildTrain(cp.turrets);G.hp=cp.hp??hpMax();G.dyn=dynMax();G.dynCd=0;G.cp=cp;
 musSong(W.world.music);musMode('calm');
 G.focus.copy(trainCenter());G.state='station';openShop(cp.ns,0,true);hud(true)}
function trainCenter(){const p=tpos(G.s-trainLen()/2,{});return V3(p.x,p.y,p.z)}
function arrive(){const i=G.ns;
 if(i===W.st.length-1){victory();return}
 G.state='station';for(const e of G.enemies){if(!e.dead){e.state='flee';e.fleeT=0;if(e.hpb){scene.remove(e.hpb);e.hpb=null}if(e.m.mound){e.m.mound.visible=false;e.m.body.visible=true}}}
 for(const p of G.proj)scene.remove(p.m);G.proj=[];if(G.boss){G.boss=null;showBoss(false)}clearEvents();G.ovrT=0;
 const bonus=Math.round((30+15*i)*goldMul());G.gold+=bonus;G.goldTotal+=bonus;const rep=Math.min(hpMax()-G.hp,Math.round(hpMax()*.15));G.hp+=rep;G.dyn=dynMax();G.risk=false;
 musMode('calm');sfx('bell');setTimeout(()=>{if(G.state==='station')openShop(i,bonus,false,rep)},900)}
function depart(){if(G.state!=='station')return;closeShop();saveCP();G.ns++;G.state='play';G.evFired=[];G.spawnT=2.5;G.sel=-1;G.risk=G.riskNext;G.riskNext=false;genEvents();
 for(const k in G.tcd)G.tcd[k]=0;musMode('action');
 sfx('whistle');banner('Onda '+G.ns+' de '+NWAVES,'Rumo a '+W.names[G.ns]+(G.risk?' · atalho perigoso':''))}
function trainDestroyed(){G.state='over';G.overT=0;musMode('off');musStinger('lose');for(const c of G.cars){setTimeout(()=>{explosion(c.cx,c.cy,c.cz,3.5,true);sfx('boom')},c.k*260)}
 setTimeout(()=>showOver(),1700)}
function victory(){G.state='win';for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}clearEvents();sfx('bell');setTimeout(()=>sfx('whistle'),700);G.fwT=0;musMode('calm');musStinger('win');
 finishRecord();try{const s=loadSave();if(s&&s.wi===G.wi)localStorage.removeItem(SAVEK)}catch(e){}setTimeout(showWin,2200)}

/* ---------- câmera e luz ---------- */
const CAMDIR=new THREE.Vector3(-Math.cos(38*Math.PI/180)*Math.SQRT1_2,Math.sin(38*Math.PI/180),Math.cos(38*Math.PI/180)*Math.SQRT1_2);
const SUNOFF=new THREE.Vector3(-18,42,-26);
for(const k of BKEYS){const L=BIOMES[k].light;BIOMES[k].LC={fog:new THREE.Color(L.fog),sky:new THREE.Color(L.sky),gnd:new THREE.Color(L.gnd),sun:new THREE.Color(L.sun)}}
const _cf=new THREE.Color();
function mixL(key,b,out){out.setRGB(0,0,0);for(const k of BKEYS){const w=b[k];if(w<1e-4)continue;const c=BIOMES[k].LC[key];out.r+=c.r*w;out.g+=c.g*w;out.b+=c.b*w}return out}
function updCamera(dt){let tgt;
 if(G.state==='title'){G.camS+=dt*2.2;const s=W.st[0]+((G.camS%140));const p=tpos(s,{});tgt=V3(p.x,p.y,p.z);G.zoomT=1.05;if(G.camS%140<dt*2.3)G.focus.copy(tgt)}
 else if(G.state==='station'){tgt=trainCenter();G.zoomT=1.32;const sh=$('shop');if(!sh.classList.contains('hidden')){const r=sh.getBoundingClientRect(),vw=(camera.right-camera.left)/camera.zoom,vh=(camera.top-camera.bottom)/camera.zoom;
  _v.set(1,0,0).applyQuaternion(camera.quaternion);_v2.set(0,1,0).applyQuaternion(camera.quaternion);
  if(r.width>innerWidth*.8){const f=r.height/innerHeight;tgt.addScaledVector(_v2,-f/2*vh)}else{const f=r.width/innerWidth;tgt.addScaledVector(_v,f/2*vw)}}}
 else if(G.state==='win'){const p=tpos(W.st[W.st.length-1]-4,{});tgt=V3(p.x,p.y,p.z);G.zoomT=1.1}
 else{const c=G.cars[0];tgt=V3(c.cx+c.fx*5.5,c.cy,c.cz+c.fz*5.5);G.zoomT=1}
 G.focus.lerp(tgt,damp(G.state==='play'?5:2.5,dt));
 G.zoom=lerp(G.zoom,G.zoomT*G.userZoom,damp(3,dt));if(Math.abs(camera.zoom-G.zoom)>1e-4){camera.zoom=G.zoom;camera.updateProjectionMatrix()}
 camera.position.copy(G.focus).addScaledVector(CAMDIR,120);camera.lookAt(G.focus);
 sun.position.copy(G.focus).add(SUNOFF);sun.target.position.copy(G.focus);sun.target.updateMatrixWorld();
 const fs=nearIdx(G.focus.x,G.focus.z,G._fi??-1)*TDS;G._fi=Math.round(fs/TDS);G.focusS=fs;const b=bioAt(fs);
 mixL('fog',b,_cf);scene.background.copy(_cf);scene.fog.color.copy(_cf);mixL('sky',b,hemi.color);mixL('gnd',b,hemi.groundColor);mixL('sun',b,sun.color);
 hemi.intensity=bnum(b,B=>B.light.hi);sun.intensity=bnum(b,B=>B.light.si);
 if(spot){spot.intensity=b.mine*2.2;spot.visible=b.mine>.05}
 G.bio=b;for(const ch of W.chunks)ch.g.visible=ch.sB>fs-75&&ch.sA<fs+95}
/* ================= interface ================= */
const ICON={
 gat:'<svg viewBox="0 0 24 24"><rect x="2.5" y="8" width="10" height="8" rx="2" fill="#7f9c46" stroke="#2b2e35" stroke-width="1.2"/><g fill="#2b2e35"><rect x="12" y="8.6" width="10" height="1.8" rx=".9"/><rect x="12" y="11.1" width="10" height="1.8" rx=".9"/><rect x="12" y="13.6" width="10" height="1.8" rx=".9"/></g><rect x="4" y="16" width="7" height="4" fill="#4c525c"/></svg>',
 can:'<svg viewBox="0 0 24 24"><rect x="10" y="8.5" width="12" height="5.5" rx="1.5" fill="#3b4049" stroke="#1a1418" stroke-width="1"/><rect x="20" y="8" width="2.5" height="6.5" fill="#f0b93a"/><circle cx="9" cy="12" r="6" fill="#5a606c" stroke="#1a1418" stroke-width="1.2"/><rect x="3" y="17" width="12" height="4" rx="1" fill="#4c525c"/></svg>',
 tes:'<svg viewBox="0 0 24 24"><rect x="9.5" y="9" width="5" height="10" fill="#c47a3a"/><g fill="none" stroke="#f0b93a" stroke-width="1.6"><ellipse cx="12" cy="11" rx="5" ry="1.6"/><ellipse cx="12" cy="14" rx="5" ry="1.6"/><ellipse cx="12" cy="17" rx="5" ry="1.6"/></g><circle cx="12" cy="6" r="3.6" fill="#8ff8ff" stroke="#1d6f86" stroke-width="1"/><path d="M19 2 l-3 4 h2.5 l-2.5 4" stroke="#8ff8ff" stroke-width="1.5" fill="none"/><rect x="6" y="19" width="12" height="3" fill="#4c525c"/></svg>',
 fla:'<svg viewBox="0 0 24 24"><path d="M14 4 q6 4 3 10 q-1 3 -4 3 q3 -4 -1 -7 q0 3 -2 4 q-1 -6 4 -10z" fill="#ffa53a" stroke="#c8423a" stroke-width="1"/><rect x="3" y="12" width="9" height="7" rx="2" fill="#c8423a" stroke="#5a1a12" stroke-width="1"/><rect x="11" y="14" width="5" height="2.5" fill="#2b2e35"/><rect x="3" y="19" width="10" height="3" fill="#4c525c"/></svg>',
 bal:'<svg viewBox="0 0 24 24"><path d="M6 3.5 Q15 12 6 20.5" fill="none" stroke="#5a3a22" stroke-width="2.2"/><path d="M6 3.5 L10 12 L6 20.5" fill="none" stroke="#efe6d2" stroke-width="1"/><rect x="3" y="10.8" width="17" height="2.4" rx="1" fill="#8a5a34" stroke="#3a2416" stroke-width=".8"/><path d="M19.5 9.6 l3.5 2.4 -3.5 2.4z" fill="#d8dce2" stroke="#3a3f48" stroke-width=".6"/></svg>',
 gel:'<svg viewBox="0 0 24 24"><rect x="6" y="9" width="12" height="10" rx="3" fill="#4fa6d6" stroke="#1d4f6a" stroke-width="1.2"/><rect x="6" y="12" width="12" height="1.6" fill="#e8f6ff"/><g stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"><path d="M12 1.5v6M9.4 3l5.2 3M9.4 6l5.2-3"/></g><rect x="5" y="19" width="14" height="3" fill="#4c525c"/></svg>',
 mor:'<svg viewBox="0 0 24 24"><ellipse cx="10" cy="15.5" rx="7" ry="4.5" fill="#5a6a4a" stroke="#1f2a14" stroke-width="1.2"/><rect x="9" y="4" width="5" height="11" rx="1.5" transform="rotate(35 11.5 10)" fill="#3a4a2a" stroke="#1f2a14" stroke-width="1"/><circle cx="19" cy="3.6" r="2" fill="#2b2e35"/><rect x="3" y="19.5" width="14" height="2.5" fill="#4c525c"/></svg>',
 dyn:'<svg viewBox="0 0 40 40"><g transform="rotate(-30 20 20)"><rect x="9" y="15" width="22" height="10" rx="2" fill="#d8402f" stroke="#5a1a12" stroke-width="2"/><rect x="13" y="15" width="3" height="10" fill="#f1e6c8"/><rect x="24" y="15" width="3" height="10" fill="#f1e6c8"/><path d="M31 20 q5 -2 5 -7" stroke="#2b2e35" stroke-width="2" fill="none"/><circle cx="36" cy="12" r="3" fill="#ffd04a"/></g></svg>',
 rep:'<svg viewBox="0 0 24 24"><path d="M14.5 3a5 5 0 0 0-4.7 6.6L3.5 16a2 2 0 0 0 2.9 2.9l6.4-6.3A5 5 0 0 0 19.4 8l-3 3-2.6-.8-.8-2.6 3-3A5 5 0 0 0 14.5 3z" fill="#d8dce2" stroke="#3a3f48" stroke-width="1.2"/><circle cx="18" cy="18" r="4.2" fill="#5cbf4a" stroke="#1f4a18" stroke-width="1"/><path d="M18 15.8v4.4M15.8 18h4.4" stroke="#fff" stroke-width="1.7"/></svg>',
 ovr:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#3a2416" stroke="#f0b93a" stroke-width="2"/><path d="M13.5 3.5 7 13h4.5l-1 7.5L17 11h-4.5z" fill="#ffd04a" stroke="#7a4f0a" stroke-width="1"/></svg>',
 frz:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1d4f6a"/><g stroke="#dff6ff" stroke-width="2" stroke-linecap="round" fill="none"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.6 12 7l2.5-2.4M9.5 19.4 12 17l2.5 2.4"/></g></svg>',
 air:'<svg viewBox="0 0 24 24"><ellipse cx="12" cy="13.5" rx="5" ry="6.5" fill="#2b2e35" stroke="#0f1014" stroke-width="1"/><path d="M8.5 5.5h7l-1.5 3h-4z" fill="#6a707a"/><path d="M12 20.5v2.5" stroke="#d9483b" stroke-width="2.2"/><path d="M3 3l3 3M21 3l-3 3M2 10.5h3M22 10.5h-3" stroke="#ffd04a" stroke-width="1.7" stroke-linecap="round"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" fill="#a2825f"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#a2825f" stroke-width="2.4"/><circle cx="12" cy="15" r="1.6" fill="#3a2416"/></svg>'};
const SND_ON='<svg viewBox="0 0 24 24" fill="#fff3dc"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="#fff3dc" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const SND_OFF='<svg viewBox="0 0 24 24" fill="#fff3dc"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 9l6 6M22 9l-6 6" stroke="#fff3dc" stroke-width="2" stroke-linecap="round"/></svg>';
const ECOL={goblin:'#7cc34a',bat:'#8a6ab8',bomber:'#e0503a',thrower:'#3f6fae',shield:'#9aa3ad',wolf:'#8a8f99',salam:'#ff8a3a',mole:'#8d6447',brute:'#c9a77d',king:'#ffd04a',sgolem:'#e6b27a',yeti:'#dff6ff',golem:'#7ff0ff'};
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
 const lbl=G.state==='station'?`<b>${W.names[G.ns]}</b> · parado na estação`:G.state==='play'?`<b>Onda ${G.ns}/${NWAVES}</b>${G.risk?' <span class="risk">atalho</span>':''} · rumo a ${W.names[G.ns]} · ${Math.max(0,Math.round(W.st[G.ns]-G.s))} m`:'';
 if($('routeLbl')._l!==lbl){$('routeLbl')._l=lbl;$('routeLbl').innerHTML=lbl}
 const mxd=dynMax();const pips=$('dynPips');if(pips.children.length!==mxd){pips.innerHTML='<i></i>'.repeat(mxd)}
 [...pips.children].forEach((p,i)=>p.classList.toggle('on',i<G.dyn));$('bDyn').style.setProperty('--cd',(G.dyn>=mxd?360:G.dynCd/DYN_RECH*360)+'deg');$('bDyn').classList.toggle('empty',G.dyn<1);
 const play=G.state==='play';$('bDyn').style.visibility=play?'visible':'hidden';$('tools').style.visibility=play?'visible':'hidden';$('dynHint').style.visibility=play&&G.time<60?'visible':'hidden';
 for(const b of $('tools').children){const k=b.dataset.k,cd=G.tcd[k],mxc=G.tcdMax[k]||1;b.style.setProperty('--cd',(cd>0?(1-cd/mxc)*360:360)+'deg');b.classList.toggle('cool',cd>0);b.classList.toggle('active',k==='ovr'&&G.ovrT>0)}
 if(G.boss)$('bossFill').style.width=Math.max(0,G.boss.hp/G.boss.max*100)+'%'}
function bumpGold(){const e=$('goldTxt');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
let _banT=0;function banner(t,s){const b=$('banner');b.querySelector('.t').textContent=t;b.querySelector('.s').textContent=s||'';b.classList.add('on');clearTimeout(_banT);_banT=setTimeout(()=>b.classList.remove('on'),2600)}
let _wT=0;function warn(t){const w=$('warn');w.textContent=t;w.classList.add('on');clearTimeout(_wT);_wT=setTimeout(()=>w.classList.remove('on'),2000)}
let _iT=0;function introEnemy(t){const d=ETYPES[t];if(d.boss||!d.desc)return;const c=$('intro');c.querySelector('.disp').textContent=d.name;c.querySelector('p').textContent=d.desc;c.style.setProperty('--ec',ECOL[t]||'#fff');c.classList.add('on');clearTimeout(_iT);_iT=setTimeout(()=>c.classList.remove('on'),4200)}
function showBoss(on,name){$('bossBar').classList.toggle('hidden',!on);if(name)$('bossName').textContent=name}

/* ---------- loja ---------- */
let shopInfo={},shopTab='tur';
function openShop(i,bonus,fresh,rep){document.body.classList.add('shopping');shopInfo={i,bonus,fresh,rep};if(G.sel<0||G.sel>=G.slots.length){const e=G.slots.findIndex(s=>!s.tur);G.sel=e>=0?e:0}
 if(fresh)shopTab='tur';$('shop').classList.remove('hidden');renderShop()}
function closeShop(){document.body.classList.remove('shopping');$('shop').classList.add('hidden');G.sel=-1}
function tabTur(gold){const av=availT(G.wi);
 const cars=G.cars.map((c,k)=>`<div class="car"><span>${k?'Vagão '+k:'Locomotiva'}</span><div class="slots">${c.slots.map(s=>{const idx=G.slots.indexOf(s),t=s.tur;
   return`<button class="slot${idx===G.sel?' on':''}" data-a="sel" data-i="${idx}" aria-label="Lugar ${idx+1}">${t?ICON[t.type]+`<span class="pips">${'<i></i>'.repeat(t.lvl)}</span>`:'+'}</button>`}).join('')}</div></div>`).join('')
  +(G.wagons<3?`<button class="car add" data-a="wagon" ${gold<WAGON_COST[G.wagons-1]?'disabled':''}>+ Vagão<small>+90 vida · 2 lugares</small><b>${coin(WAGON_COST[G.wagons-1])}</b></button>`:'');
 const sl=G.slots[G.sel];let det='';
 if(sl&&!sl.tur){det=`<div class="sec-t">Escolha uma torre para este lugar</div><div class="cards">${Object.keys(TTYPES).map(k=>{const T=TTYPES[k],ok=av.includes(k);
   if(!ok){const w=unlockWT(k);return`<div class="card locked"><div class="top">${ICON[k]}<span class="nm">${T.name}</span></div><p>${T.desc}</p><span class="lk">${ICON.lock} Mundo ${w+1}: ${WORLDS[w].name}</span></div>`}
   return`<button class="card" data-a="buy" data-t="${k}" ${gold<T.cost?'disabled':''}><div class="top">${ICON[k]}<span class="nm">${T.name}</span></div><p>${T.desc}</p><span class="st">${statLine(k)}</span><span class="pr">${coin(T.cost)}</span></button>`}).join('')}</div>`}
 else if(sl){const t=sl.tur,T=TTYPES[t.type],cur=tstats(t.type,t.lvl),nx=t.lvl<3?tstats(t.type,t.lvl+1):null,uc=t.lvl<3?upCost(t.type,t.lvl):0,refund=Math.round(sellValue(t));
  const noAir=t.type==='can'||t.type==='mor',np=t.type==='gel';
  det=`<div class="sec-t">Torre selecionada</div><div class="tdet"><div class="top">${ICON[t.type]}<div><div class="nm">${T.name}</div><div class="lv">${'<i class="on"></i>'.repeat(t.lvl)}${'<i></i>'.repeat(3-t.lvl)} Nível ${t.lvl} de 3</div></div></div>
   ${sbar('Dano/s',cur.dps,nx&&nx.dps,130)}${sbar('Alcance',cur.range,nx&&nx.range,32)}
   ${cur.ex.length?`<div class="exs">${cur.ex.map((e,k)=>`<span>${e[0]} <b>${e[1]}${nx&&nx.ex[k][1]!==e[1]?` <em>→ ${nx.ex[k][1]}</em>`:''}</b></span>`).join('')}</div>`:''}
   ${np?'':`<div class="prio"><span>Mirar em</span><div class="seg">${[['near','Ameaça'],['strong','Mais forte'],['air','Voadores']].map(([p,l])=>`<button data-a="prio" data-p="${p}" class="${t.prio===p?'on':''}" ${p==='air'&&noAir?'disabled':''}>${l}</button>`).join('')}</div></div>`}
   <div class="row2">${t.lvl<3?`<button class="btn" data-a="up" ${gold<uc?'disabled':''}>Melhorar ${coin(uc)}</button>`:'<button class="btn" disabled>Nível máximo</button>'}<button class="btn sec" data-a="sell">Vender +${refund}</button></div></div>`}
 return`<div class="sec-t">Seu carrinho · toque num lugar</div><div class="train">${cars}</div>${det}`}
function tabCar(gold){const mx=hpMax(),repC=Math.ceil((mx-G.hp)*.6),nT=G.slots.filter(s=>s.tur).length;
 return`<div class="hpbig"><div class="row"><span>Vida do carrinho</span><b>${Math.ceil(G.hp)} / ${mx}</b></div><div class="bar"><i style="width:${G.hp/mx*100}%"></i></div></div>
  <div class="facts"><div><b>${G.wagons}</b><small>vagões</small></div><div><b>${nT}/${G.slots.length}</b><small>torres</small></div><div><b>${G.armor}/3</b><small>blindagem</small></div></div>
  <div class="sec-t">Oficina</div><div class="serv">
  <button class="sv" data-a="rep" ${repC<=0||gold<repC?'disabled':''}><span class="nm">Consertar</span><small>${repC>0?'Deixa a vida cheia':'Já está inteiro'}</small><b>${repC>0?coin(repC):'—'}</b></button>
  <button class="sv" data-a="armor" ${G.armor>=3||gold<ARMOR_COST[G.armor]?'disabled':''}><span class="nm">Blindagem</span><small>+45 vida máx.</small><span class="pp">${'<i class="on"></i>'.repeat(G.armor)}${'<i></i>'.repeat(3-G.armor)}</span><b>${G.armor<3?coin(ARMOR_COST[G.armor]):'Máx.'}</b></button>
  <button class="sv" data-a="wagon" ${G.wagons>=3||gold<WAGON_COST[G.wagons-1]?'disabled':''}><span class="nm">Vagão</span><small>+90 vida, 2 lugares</small><span class="pp">${'<i class="on"></i>'.repeat(G.wagons)}${'<i></i>'.repeat(3-G.wagons)}</span><b>${G.wagons<3?coin(WAGON_COST[G.wagons-1]):'Máx.'}</b></button></div>`}
function toolInfo(k,lv){const T=TOOLS[k],i=Math.max(0,lv-1);
 if(k==='dyn')return`${2+lv} cargas · ${Math.round(80*(1+.3*(lv-1)))} de dano`;
 if(k==='rep')return`Conserta ${Math.round(T.heal[i]*100)}% · recarga ${T.cd[i]}s`;
 if(k==='ovr')return`${T.dur[i]}s de tiro rápido · recarga ${T.cd[i]}s`;
 if(k==='frz')return`Congela ${T.dur[i]}s · recarga ${T.cd[i]}s`;
 return`${T.n[i]} bombas de ${T.dmg[i]} · recarga ${T.cd[i]}s`}
function tabTool(gold){const av=availK(G.wi);
 return`<div class="sec-t">Ferramentas do maquinista</div><div class="tlist">${TOOLK.map((k,ix)=>{const T=TOOLS[k];
  if(!av.includes(k)){const w=unlockWK(k);return`<div class="trow locked"><div class="ti">${ICON[k]}</div><div class="tx"><b>${T.name}</b><small>${T.desc}</small><span class="lk">${ICON.lock} Mundo ${w+1}: ${WORLDS[w].name}</span></div></div>`}
  const lv=k==='dyn'?G.dynLv+1:G.tl[k],max=k==='dyn'?3:2,cost=k==='dyn'?(G.dynLv<2?T.cost[G.dynLv]:0):(lv<2?T.cost[lv]:0);
  const lbl=lv===0?'Comprar':lv>=max?'Máx.':'Melhorar';
  return`<div class="trow${lv?' own':''}"><div class="ti">${ICON[k]}<i class="key">${ix+1}</i></div><div class="tx"><b>${T.name}</b><small>${T.desc}</small><span class="tinf">${lv?toolInfo(k,lv):toolInfo(k,1)}${lv<max&&lv>0?`<em> → ${toolInfo(k,lv+1)}</em>`:''}</span><span class="pp">${'<i class="on"></i>'.repeat(lv)}${'<i></i>'.repeat(max-lv)}</span></div>
   <button class="btn sm" data-a="tool" data-k="${k}" ${lv>=max||gold<cost?'disabled':''}>${lbl}${lv<max?' '+coin(cost):''}</button></div>`}).join('')}</div>
  <p class="hint">Durante a viagem, use as ferramentas pelos botões no canto da tela ou pelas teclas 1 a 5.</p>`}
function tabRoute(){const n=G.ns+1,types=wavePreview(G.wi,n),boss=WORLDS[G.wi].boss,dist=Math.round(W.st[n]-W.st[G.ns]);
 return`<div class="sec-t">Próximo trecho</div><div class="nextst"><b>${W.names[n]}</b><small>Onda ${n} de ${NWAVES} · ${dist} m de trilho</small></div>
  <div class="sec-t">Inimigos à frente</div><div class="chips">${types.map(t=>`<span class="chip${t===boss?' boss':''}"><i style="background:${ECOL[t]||'#fff'}"></i>${ETYPES[t].name}${t===boss?' · chefe':''}</span>`).join('')}</div>
  <div class="sec-t">Escolha o caminho</div><div class="routes">
   <button class="rcard${!G.riskNext?' on':''}" data-a="risk" data-v="0"><b>Trilho principal</b><small>Viagem normal. Baús e balões pelo caminho.</small></button>
   <button class="rcard danger${G.riskNext?' on':''}" data-a="risk" data-v="1"><b>Atalho perigoso</b><small>+40% de inimigos e uma emboscada, mas <b>+50% de ouro</b> e baús extras.</small></button></div>`}
function renderShop(){const i=G.ns,gold=Math.floor(G.gold),sh=$('shop');
 const tip=TIPS[G.wi][Math.min(i,4)],info=shopInfo.bonus?`<div class="bonus">Onda ${i} vencida! +${shopInfo.bonus} de ouro${shopInfo.rep>0?` · o mecânico remendou +${shopInfo.rep} de vida`:''}</div>`:'';
 const tabs=[['tur','Torres'],['car','Carrinho'],['tool','Ferramentas'],['route','Rota']];
 const body=shopTab==='tur'?tabTur(gold):shopTab==='car'?tabCar(gold):shopTab==='tool'?tabTool(gold):tabRoute();
 const st=sh.querySelector('.sh-body')?.scrollTop||0;
 sh.innerHTML=`<div class="sh-head"><div><small>${WORLDS[G.wi].name} · ${i===0?'ponto de partida':'estação '+i+' de '+NWAVES}</small><h2>${W.names[i]}</h2></div><div class="sh-gold">${coin(gold)}</div></div>
  <div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button role="tab" data-a="tab" data-t="${k}" class="${shopTab===k?'on':''}">${l}${k==='route'&&G.riskNext?'<i class="dot"></i>':''}</button>`).join('')}</div>
  <div class="sh-body">${info}<div class="tip"><span class="face"></span><span><b>Mecânico:</b> ${tip}</span></div>${body}</div>
  <div class="sh-foot"><button class="btn${G.riskNext?' red':''}" data-a="go">Partir para ${W.names[i+1]||''}${G.riskNext?' · atalho':''} ▶</button></div>`;
 if(shopInfo._keepScroll)sh.querySelector('.sh-body').scrollTop=st;shopInfo._keepScroll=false}
function sellValue(t){let v=TTYPES[t.type].cost;for(let l=1;l<t.lvl;l++)v+=upCost(t.type,l);return v*.6}
function spend(c){if(G.gold<c){sfx('deny');return false}G.gold-=c;sfx('buy');return true}
function shopClick(ev){const b=ev.target.closest('[data-a]');if(!b||b.disabled)return;auInit();const a=b.dataset.a;const sl=G.slots[G.sel];shopInfo._keepScroll=true;
 if(a==='tab'){shopTab=b.dataset.t;sfx('tab');shopInfo._keepScroll=false}
 else if(a==='sel'){G.sel=+b.dataset.i;sfx('click')}
 else if(a==='buy'){const t=b.dataset.t;if(sl&&!sl.tur&&spend(TTYPES[t].cost)){setTurret(sl,t,1,'near');popTurret(sl)}}
 else if(a==='up'){if(sl&&sl.tur&&sl.tur.lvl<3&&spend(upCost(sl.tur.type,sl.tur.lvl))){setTurret(sl,sl.tur.type,sl.tur.lvl+1);popTurret(sl)}}
 else if(a==='sell'){if(sl&&sl.tur){G.gold+=sellValue(sl.tur);setTurret(sl,null);sfx('coin')}}
 else if(a==='prio'){if(sl&&sl.tur){sl.tur.prio=b.dataset.p;sfx('click')}}
 else if(a==='wagon'){if(G.wagons<3&&spend(WAGON_COST[G.wagons-1])){const ts=G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl,s.tur.prio]:null);G.wagons++;G.hp+=90;rebuildTrain(ts);G.sel=G.slots.length-2;const c=G.cars[G.cars.length-1];dust(c.cx,c.cy,c.cz,10)}}
 else if(a==='rep'){const c=Math.ceil((hpMax()-G.hp)*.6);if(c>0&&spend(c)){G.hp=hpMax();sfx('repair');for(const cc of G.cars)sparks(cc.cx,cc.cy+1,cc.cz,10,'#bff0a8')}}
 else if(a==='armor'){if(G.armor<3&&spend(ARMOR_COST[G.armor])){G.armor++;G.hp+=45;sfx('clank')}}
 else if(a==='tool'){const k=b.dataset.k;if(k==='dyn'){if(G.dynLv<2&&spend(TOOLS.dyn.cost[G.dynLv])){G.dynLv++;G.dyn=dynMax()}}else{const lv=G.tl[k];if(lv<2&&spend(TOOLS[k].cost[lv])){G.tl[k]++;buildTools()}}}
 else if(a==='risk'){G.riskNext=b.dataset.v==='1';sfx(G.riskNext?'warn':'click')}
 else if(a==='go'){depart();return}
 renderShop()}
function popTurret(sl){sl.anchor.getWorldPosition(_v);sparks(_v.x,_v.y+.6,_v.z,12,'#ffe08a');sl.tur.model.g.scale.setScalar(.2);sl.tur.pop=0}

/* ---------- telas ---------- */
function hideOv(){['pause','over','win','worlds'].forEach(i=>$(i).classList.add('hidden'))}
function showTitle(){G.state='title';G.paused=false;hud(false);hideOv();closeShop();$('title').classList.remove('hidden');
 const sv=loadSave();const bc=$('bCont');if(sv&&sv.ns>0){bc.classList.remove('hidden');bc.innerHTML=`Continuar<small>${WORLDS[sv.wi].name} · ${WORLDS[sv.wi].names[sv.ns]}</small>`}else bc.classList.add('hidden');
 const rec=loadRec(),stars=rec.w.reduce((a,r)=>a+(r&&r.stars||0),0);$('titleStars').innerHTML=stars?`<span class="st">★</span> ${stars} / ${WORLDS.length*3} estrelas`:'';
 clearWorld();G.wagons=1;G.ns=0;G.s=W.st[0];rebuildTrain([null,['gat',1],null]);G.focus.copy(trainCenter());musSong(W.world.music);musMode('calm')}
function showWorlds(){const rec=loadRec(),un=rec.unlocked||1;$('title').classList.add('hidden');
 $('wgrid').innerHTML=WORLDS.map((w,i)=>{const r=rec.w[i]||{},lock=i>=un;const st=[0,1,2].map(k=>`<i class="${k<(r.stars||0)?'on':''}">★</i>`).join('');
  const news=[...w.unlockT.map(t=>TTYPES[t].name),...w.unlockK.map(k=>TOOLS[k].name)];
  return`<button class="wcard${lock?' locked':''}" data-w="${i}" ${lock?'disabled':''} style="--c1:${w.col};--c2:${w.col2}"><div class="wban"><span class="wn">Mundo ${i+1}</span>${lock?ICON.lock:`<span class="wst">${st}</span>`}</div>
   <div class="wbody"><b>${w.name}</b><small>${w.sub}</small>${lock?`<span class="wlk">Complete ${WORLDS[i-1].name} para liberar</span>`:`<span class="wnew">${i===0?'Torres':'Novidades'}: ${news.join(', ')}</span>${r.done?`<span class="wrec">Recorde ${r.score} pts · ${fmtT(r.time)}</span>`:'<span class="wrec">Ainda não concluído</span>'}`}</div></button>`}).join('');
 $('worlds').classList.remove('hidden')}
async function pickWorld(wi){auInit();sfx('click');$('worlds').classList.add('hidden');await startFrom(null,wi);banner(WORLDS[wi].name,WORLDS[wi].sub)}
function showOver(){const cp=G.cp;$('overTxt').textContent=`Você chegou a ${Math.round(G.s/TL*100)}% do caminho e derrotou ${G.kills} inimigos.`;$('bRetry').textContent='Tentar de novo em '+W.names[cp?cp.ns:0];$('over').classList.remove('hidden')}
function showWin(){const r=G.lastRes||{stars:1,score:0},w=WORLDS[G.wi];hud(false);
 $('winTitle').textContent=G.wi===WORLDS.length-1?'Fim da linha!':w.name+' concluído!';
 $('winTxt').textContent=G.wi===WORLDS.length-1?'O ouro chegou à Forja Antiga. Você venceu todos os mundos!':`O ouro chegou a ${w.names[5]}.`;
 $('winStars').innerHTML=[0,1,2].map(k=>`<i data-k="${k}">★</i>`).join('');
 $('winStats').innerHTML=`<div><b>${r.score}</b><small>pontos</small></div><div><b>${G.kills}</b><small>inimigos</small></div><div><b>${Math.round(r.hpP*100)}%</b><small>vida</small></div><div><b>${fmtT(G.time)}</b><small>tempo</small></div>`;
 const badges=[];if(!r.first&&r.newScore)badges.push('Nova pontuação recorde!');if(!r.first&&r.newTime)badges.push('Viagem mais rápida!');if(r.first)badges.push('Primeira vitória neste mundo!');
 if(G.wi<WORLDS.length-1&&r.first)badges.push('Mundo '+(G.wi+2)+' liberado: '+WORLDS[G.wi+1].name);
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
 cv.addEventListener('pointerdown',e=>{auInit();if(G.paused)return;if(G.state==='play'){const p=groundPick(e.clientX,e.clientY);throwDyn(p.x,p.z)}});
 cv.addEventListener('pointermove',e=>{G.mouse.x=e.clientX;G.mouse.y=e.clientY;G.mouse.in=e.pointerType==='mouse'});
 cv.addEventListener('pointerleave',()=>G.mouse.in=false);
 cv.addEventListener('wheel',e=>{e.preventDefault();G.userZoom=clamp(G.userZoom*(e.deltaY>0?.92:1.08),.72,1.45)},{passive:false});
 addEventListener('keydown',e=>{auInit();const k=e.key.toLowerCase();if(e.target.tagName==='INPUT'&&k!=='escape')return;
  if(k===' '){e.preventDefault();if(G.state==='play'&&!G.paused)dynAtCursor()}
  if(k>='1'&&k<='5'&&G.state==='play'&&!G.paused){const t=TOOLK[+k-1];if(t==='dyn')dynAtCursor();else useTool(t)}
  if(k==='escape'||k==='p'){if(!$('worlds').classList.contains('hidden')&&k==='escape'){$('worlds').classList.add('hidden');$('title').classList.remove('hidden')}else togglePause()}
  if(k==='m')setMute(!AU.on);
  if(k==='enter'&&G.state==='station'&&!G.paused)depart();if(k==='enter'&&G.state==='title'&&!$('title').classList.contains('hidden'))$('bStart').click()});
 $('bDyn').addEventListener('click',()=>{auInit();autoDyn()});
 $('tools').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){auInit();useTool(b.dataset.k)}});
 $('shop').addEventListener('click',shopClick);
 $('wgrid').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b&&!b.disabled)pickWorld(+b.dataset.w)});
 $('bWBack').onclick=()=>{$('worlds').classList.add('hidden');$('title').classList.remove('hidden')};
 $('bPause').onclick=togglePause;$('bResume').onclick=togglePause;
 const quit=()=>{G.paused=false;showTitle()};$('bQuit').onclick=quit;$('bQuit2').onclick=quit;
 $('bStart').onclick=()=>{auInit();sfx('click');showWorlds()};
 $('bCont').onclick=async()=>{auInit();const sv=loadSave();$('title').classList.add('hidden');await startFrom(sv);banner(WORLDS[sv.wi].name,'De volta a '+W.names[sv.ns])};
 $('bRetry').onclick=()=>{$('over').classList.add('hidden');startFrom(G.cp)};
 $('bAgain').onclick=()=>{$('win').classList.add('hidden');showTitle();showWorlds()};
 $('bNext').onclick=()=>{$('win').classList.add('hidden');pickWorld(G.wi+1)};
 $('bMute').onclick=()=>setMute(!AU.on);
 const vol=()=>{const m=$('vMus').value/100,s=$('vSfx').value/100;auVol(m,s);try{localStorage.setItem('fimdalinha.vol',JSON.stringify({m,s}))}catch(e){}};
 $('vMus').oninput=vol;$('vSfx').oninput=()=>{vol();sfx('coin',.08)};
 addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.state==='play'&&!G.paused)togglePause()})}
function setMute(on){auMute(on);$('bMute').innerHTML=on?SND_ON:SND_OFF;try{localStorage.setItem('fimdalinha.mute',on?'0':'1')}catch(e){}}
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);const a=w/h,base=24;let vw,vh;if(a>=1){vh=base;vw=base*a}else{vw=base*1.08;vh=vw/a}
 camera.left=-vw/2;camera.right=vw/2;camera.top=vh/2;camera.bottom=-vh/2;camera.updateProjectionMatrix()}

/* ---------- laço ---------- */
let last=0,selRing,rangeRing,reticle;
function ambient(dt){if(!G.bio)return;const b=bioAt(G.focusS||0),f=G.focus;const rx=()=>f.x+R(-28,28),rz=()=>f.z+R(-28,28);
 let n=dt*42*b.snow;while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,f.y+R(10,16),z,R(-.6,.2),-R(2,3.2),R(-.2,.6),5,R(.08,.14),R(.06,.1),'#ffffff',{drag:.1})}
 n=dt*16*b.lava;while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+.2,z,R(-.3,.3),R(1.5,3),R(-.3,.3),R(1.8,3),R(.08,.14),0,pick(['#ff8a3a','#ffb84a','#ff5a2a']),{drag:.4})}
 n=dt*9*b.mine;while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+R(1,4),z,R(-.3,.3),R(.1,.5),R(-.3,.3),R(2.5,4),R(.06,.1),0,pick(['#7ff0ff','#b38cff']),{drag:.2})}
 n=dt*6*b.canyon;while(Math.random()<n){n--;const x=rx(),z=rz();PF.emit(x,heightAt(x,z)+R(.5,3),z,R(1,2.5),R(-.1,.3),R(-.5,.5),R(2,3.5),R(.06,.1),0,'#f3d6a8',{drag:.1})}}
function update(dt){G.clock+=dt;if(G.state==='play')G.time+=dt;
 updTrain(dt);if(G.state==='play'){updWaves(dt);updEvents(dt)}else if(G.events.length)updEvents(dt);
 for(const e of G.enemies)updEnemy(e,dt);
 for(let i=G.enemies.length-1;i>=0;i--){const e=G.enemies[i];if(e.remove){scene.remove(e.m.root);if(e.hpb)scene.remove(e.hpb);if(G.boss===e){G.boss=null;showBoss(false)}if(G.block===e)G.block=null;G.enemies.splice(i,1)}
  else if(e.hpb){const hb=e.type==='brute'||e.d.stat;e.hpb.position.set(e.x,e.y+(e.type==='balloon'?2.2:e.d.fly?.8:e.d.stat?3.2:2.1*e.d.sc*(e.type==='brute'?1.25:1)),e.z);e.hpb.quaternion.copy(camera.quaternion);e.hpb.scale.setScalar(hb?1.5:.9)}}
 updTurrets(dt);updProj(dt);ambient(dt);PF.update(dt);PL.update(dt);PC.update(dt);BM.update(dt);fxUpdate(dt);updCamera(dt);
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
 renderer.render(scene,camera);numsUpdate(G.paused?0:dt,camera,innerWidth,innerHeight)}

/* ---------- início ---------- */
const tick=()=>new Promise(r=>setTimeout(r,16));
async function loadWorld(wi){const L=$('loading'),lf=$('loadFill');$('loadTxt').textContent=WORLDS[wi].name;L.classList.remove('hidden');lf.style.width='0%';const prev=G.state;G.state='loading';
 const prog=async p=>{lf.style.width=p+'%';await tick()};clearWorld();G.npcs=[];G._fi=undefined;
 await buildWorld(wi,prog);
 W.stationObjs.forEach(({g,i})=>{const r=rig(EG.mech);const sd=stationSide(W.st[i]-6);r.root.position.set(1.5,.9,sd*3.3);r.root.rotation.y=sd>0?Math.PI:0;g.add(r.root);G.npcs.push({r,i,s:W.st[i]})});
 G.wi=wi;await prog(100);L.classList.add('hidden');G.state=prev==='loading'?'title':prev}
async function init(){
 renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
 const mobile=Math.min(innerWidth,innerHeight)<600;renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.75:2));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color('#a6dcf3');scene.fog=new THREE.Fog('#a6dcf3',128,215);
 camera=new THREE.OrthographicCamera(-1,1,1,-1,1,420);resize();
 hemi=new THREE.HemisphereLight(0xd8f1ff,0x6a8a4a,.78);scene.add(hemi);
 sun=new THREE.DirectionalLight(0xfff3dc,.92);sun.castShadow=true;const S=sun.shadow;S.mapSize.set(mobile?1024:2048,mobile?1024:2048);
 Object.assign(S.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:130});S.bias=-.0006;S.normalBias=.04;scene.add(sun,sun.target);
 spot=new THREE.SpotLight(0xfff0c0,0,34,.62,.55,1.2);scene.add(spot,spot.target);
 try{await Promise.race([document.fonts.load('40px "Lilita One"'),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 enemyGeos();WHEEL=wheelGeo();
 fxInit(scene);
 PF=new Parts(scene,1600,BOX(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff}));
 PL=new Parts(scene,900,ICO(.5,0),new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true}));
 PC=new Parts(scene,160,CYL(.5,.5,.18,10).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0xffc531,emissive:0x5a3a00}));
 BM=new Beams(scene,260);numsInit();
 const rg=new THREE.RingGeometry(.62,.8,32);rg.rotateX(-Math.PI/2);selRing=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0xffd04a,transparent:true,opacity:.95,depthTest:false}));selRing.renderOrder=5;scene.add(selRing);
 const rr=new THREE.RingGeometry(.97,1,64);rr.rotateX(-Math.PI/2);rangeRing=new THREE.Mesh(rr,new THREE.MeshBasicMaterial({color:0xfff3dc,transparent:true,opacity:.55,depthTest:false}));rangeRing.renderOrder=4;scene.add(rangeRing);
 const ret=new THREE.RingGeometry(4.45,4.75,48);ret.rotateX(-Math.PI/2);reticle=new THREE.Mesh(ret,new THREE.MeshBasicMaterial({color:0xfff3dc,transparent:true,opacity:.8,depthTest:false}));reticle.renderOrder=6;scene.add(reticle);
 let muted=false;try{muted=localStorage.getItem('fimdalinha.mute')==='1';const v=JSON.parse(localStorage.getItem('fimdalinha.vol'));if(v){AU.vol.m=v.m;AU.vol.s=v.s}}catch(e){}
 AU.on=!muted;$('bMute').innerHTML=AU.on?SND_ON:SND_OFF;$('vMus').value=Math.round(AU.vol.m*100);$('vSfx').value=Math.round(AU.vol.s*100);
 bindInput();
 const sv=loadSave(),rec=loadRec();const wi0=sv?sv.wi:Math.min(WORLDS.length-1,Math.max(0,(rec.unlocked||1)-1));
 await loadWorld(wi0);
 showTitle();G.focus.copy(trainCenter());
 if(location.hash==='#dev')window.__g={G,W,spawnEnemy,startFrom,depart,TTYPES,setTurret,throwDyn,heightAt,tpos,useTool,loadWorld,WORLDS};
 requestAnimationFrame(loop)}
init().catch(e=>{$('loading').innerHTML='<div style="max-width:420px;font-size:18px">Não foi possível iniciar o jogo neste navegador.<br><small style="font-family:Nunito">'+String(e&&e.message||e)+'</small></div>';console.error(e)});
