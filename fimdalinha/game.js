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
};
function mesh(geo,mat=MAT.vc,cast=true,recv=false){const m=new THREE.Mesh(geo,mat);m.castShadow=cast;m.receiveShadow=recv;m.userData.mat=mat;return m}
const $=id=>document.getElementById(id);
/* ================= mundo: trilho, terreno, cenário, estações ================= */
const W={st:[],names:['Mina Velha','Vale do Trevo','Ponte Seca','Desfiladeiro Rubro','Poço Fundo','Gruta Azul','Fim da Linha'],chunks:[],stationObjs:[]};
let TN,TL,TDS,TX,TZ,TY,TAX,TAZ,TCU;
const RAILY=.38,WATERY=-2.35;
const CAMH=[-Math.SQRT1_2,Math.SQRT1_2];   // direção horizontal (alvo → câmera)

function genTrack(){
 srand(90713);
 const ctrl=[];let x=-40,z=0,a=0,da=0;
 for(let i=0;i<74;i++){ctrl.push(new THREE.Vector3(x,0,z));da=da*.55+rnd(-.42,.42);a=clamp(a+da,-1.05,1.05)*.88;x+=Math.cos(a)*31;z+=Math.sin(a)*31}
 const cv=new THREE.CatmullRomCurve3(ctrl,false,'centripetal');cv.arcLengthDivisions=8000;
 TL=cv.getLength()-20;TN=Math.ceil(TL/.5);TDS=TL/TN;const pts=cv.getSpacedPoints(Math.ceil((TL+20)/TDS));
 TX=new Float32Array(TN+1);TZ=new Float32Array(TN+1);TY=new Float32Array(TN+1);TAX=new Float32Array(TN+1);TAZ=new Float32Array(TN+1);TCU=new Float32Array(TN+1);
 for(let i=0;i<=TN;i++){TX[i]=pts[i].x;TZ[i]=pts[i].z;const s=i*TDS;TY[i]=1.4+2.7*fbm(s/170+3.7,1.3,3)}
 for(let i=0;i<=TN;i++){const a=Math.max(0,i-6),b=Math.min(TN,i+6);let dx=TX[b]-TX[a],dz=TZ[b]-TZ[a];const l=Math.hypot(dx,dz)||1;TAX[i]=dx/l;TAZ[i]=dz/l}
 for(let i=0;i<=TN;i++){const a=Math.max(0,i-8),b=Math.min(TN,i+8);const cr=TAX[a]*TAZ[b]-TAZ[a]*TAX[b];TCU[i]=Math.asin(clamp(cr,-1,1))/((b-a)*TDS||1)}
 const s0=15,sE=TL-34,wts=[1,1.06,1.14,1.2,1.26,1.42],sum=wts.reduce((a,b)=>a+b);let acc=s0;W.st=[s0];
 for(const w of wts){acc+=(sE-s0)*w/sum;W.st.push(acc)}
}
const _tp={x:0,y:0,z:0,tx:1,tz:0,cu:0,i:0};
function tpos(s,o=_tp){s=clamp(s,0,TL-1e-3);const f=s/TDS,i=Math.min(f|0,TN-1),t=f-i;
 o.x=TX[i]+(TX[i+1]-TX[i])*t;o.z=TZ[i]+(TZ[i+1]-TZ[i])*t;o.y=TY[i]+(TY[i+1]-TY[i])*t;
 let tx=TAX[i]+(TAX[i+1]-TAX[i])*t,tz=TAZ[i]+(TAZ[i+1]-TAZ[i])*t;const l=Math.hypot(tx,tz)||1;o.tx=tx/l;o.tz=tz/l;o.cu=TCU[i];o.i=i;return o}
function bioAt(s){const t1=sstep(W.st[2]+4,W.st[2]+80,s),t2=sstep(W.st[4]+4,W.st[4]+80,s),t3=Math.min(t2,sstep(W.st[6]-95,W.st[6]-35,s));return{p:1-t1+t3,c:t1-t2,m:t2-t3}}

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
const hex=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const TC={gP1:hex('#86cc58'),gP2:hex('#62ad45'),gP3:hex('#a4d566'),sand:hex('#e8d59a'),wet:hex('#bfae78'),rockP:hex('#a7a093'),
 grav:[hex('#a7957a'),hex('#c49a6c'),hex('#7d7494')],cFloor:hex('#e6ad6c'),cFloor2:hex('#d99a5e'),cBands:['#d97b4b','#c3603c','#eba96d','#b9503a','#de8b56'].map(hex),
 mFloor:hex('#6a6188'),mFloor2:hex('#776d97'),mWall:['#4e4670','#453e64','#5a5180'].map(hex),mVein:hex('#4fd0f0')};
function buildTerrain(scene){
 let minX=1e9,maxX=-1e9,minZ=1e9,maxZ=-1e9;for(let i=0;i<=TN;i+=4){minX=Math.min(minX,TX[i]);maxX=Math.max(maxX,TX[i]);minZ=Math.min(minZ,TZ[i]);maxZ=Math.max(maxZ,TZ[i])}
 const MG=100;GX0=minX-MG;GZ0=minZ-MG;GW=Math.ceil((maxX-minX+2*MG)/GS)+1;GH=Math.ceil((maxZ-minZ+2*MG)/GS)+1;
 const N=GW*GH;HG=new Float32Array(N);const DG=new Float32Array(N),BG=new Float32Array(N),NG=new Float32Array(N),IG=new Int32Array(N);
 let hint=-1;
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i,x=GX0+i*GS,z=GZ0+j*GS;const bi=nearIdx(x,z,hint);hint=bi;
  const d=_nd,s=bi*TDS,b=bioAt(s);IG[k]=bi;DG[k]=d;
  const cs=d>.01?((x-TX[bi])*CAMH[0]+(z-TZ[bi])*CAMH[1])/d:0;const wf=lerp(1,.3,sstep(-.15,.45,cs));
  const n=fbm(x*.018,z*.018,4),n2=fbm(x*.07+31,z*.07-17,2);NG[k]=n2;
  const hp=n*6.5*sstep(6,30,d)+n2*1.1;
  let hc=n*2+n2*.8+Math.min(Math.max(0,d-15)*.8*(.75+.35*n),20)*wf;{const st=2.4,f=hc/st,fl=Math.floor(f);hc=(fl+sstep(.3,.7,f-fl))*st}
  const hm=n2*.7+Math.min(Math.max(0,d-11)*1.15,19)*wf+n*2*sstep(11,20,d)+Math.abs(n2)*3*sstep(12,22,d);
  let h=hp*b.p+hc*b.c+hm*b.m;h=Math.max(h,lerp(-1.6,-3.6,b.p));
  const bed=TY[bi]-.32;h=lerp(bed,h,sstep(3.2,11,d));HG[k]=h;BG[k]=bed}
 // cores por vértice
 const VC=new Float32Array(N*3);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i,h=HG[k],d=DG[k],b=bioAt(IG[k]*TDS),n2=NG[k],bed=BG[k];
  const sl=Math.max(Math.abs(HG[Math.min(k+1,N-1)]-HG[Math.max(k-1,0)]),Math.abs(HG[Math.min(k+GW,N-1)]-HG[Math.max(k-GW,0)]))/(2*GS);
  const hr=hash2(i,j);
  let cp=mix3(TC.gP2,TC.gP1,n2*.5+.5);if(hr>.8)cp=mix3(cp,TC.gP3,.6);cp=mix3(cp,TC.rockP,sstep(.6,1.1,sl));cp=mix3(cp,TC.sand,sstep(-1.3,-1.9,h));if(h<WATERY)cp=TC.wet;
  let cc;if(h-bed>1.1||sl>.5)cc=TC.cBands[((Math.floor((h+60)/2.4))%5+5)%5];else cc=mix3(TC.cFloor,TC.cFloor2,hr);
  let cm;if(h-bed>1)cm=(n2>.45&&hr>.55)?TC.mVein:TC.mWall[((Math.floor((h+60)/2))%3+3)%3];else cm=mix3(TC.mFloor,TC.mFloor2,hr);
  let c=[cp[0]*b.p+cc[0]*b.c+cm[0]*b.m,cp[1]*b.p+cc[1]*b.c+cm[1]*b.m,cp[2]*b.p+cc[2]*b.c+cm[2]*b.m];
  const gv=[TC.grav[0][0]*b.p+TC.grav[1][0]*b.c+TC.grav[2][0]*b.m,TC.grav[0][1]*b.p+TC.grav[1][1]*b.c+TC.grav[2][1]*b.m,TC.grav[0][2]*b.p+TC.grav[1][2]*b.c+TC.grav[2][2]*b.m];
  c=mix3(gv,c,sstep(3.2,5.5,d));VC[k*3]=c[0];VC[k*3+1]=c[1];VC[k*3+2]=c[2]}
 // malha em pedaços (colunas)
 const CW=24;
 for(let c0=0;c0<GW-1;c0+=CW){const pos=[],col=[];
  for(let j=0;j<GH-1;j++)for(let i=c0;i<Math.min(c0+CW,GW-1);i++){const k=j*GW+i;
   if(Math.min(DG[k],DG[k+1],DG[k+GW],DG[k+GW+1])>96)continue;
   const v=(ii,jj)=>[GX0+ii*GS,HG[jj*GW+ii],GZ0+jj*GS];
   const A=v(i,j),B=v(i+1,j),C=v(i,j+1),D=v(i+1,j+1),ka=k,kb=k+1,kc=k+GW,kd=k+GW+1;
   const tris=((i+j)&1)?[[A,C,B,ka,kc,kb],[B,C,D,kb,kc,kd]]:[[A,C,D,ka,kc,kd],[A,D,B,ka,kd,kb]];
   for(const t of tris){pos.push(...t[0],...t[1],...t[2]);const jit=.94+hash2(i*3+t[3],j*7)*.1;
    for(let q=0;q<3;q++){const r=(VC[t[3]*3+q]+VC[t[4]*3+q]+VC[t[5]*3+q])/3*jit;col[q]=r}
    for(let q=0;q<3;q++)colpush(col)}}
  if(!pos.length)continue;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colBuf.splice(0),3));
  g.computeVertexNormals();g.computeBoundingSphere();const m=new THREE.Mesh(g,MAT.vc);m.receiveShadow=true;scene.add(m)}
 const wg=new THREE.PlaneGeometry(GW*GS,GH*GS,1,1);wg.rotateX(-Math.PI/2);
 const water=new THREE.Mesh(wg,new THREE.MeshPhongMaterial({color:0x4fb6e0,shininess:90,specular:0xbfefff,transparent:true,opacity:.82}));
 water.position.set(GX0+GW*GS/2,WATERY,GZ0+GH*GS/2);water.receiveShadow=true;scene.add(water);W.water=water;
}
const colBuf=[];function colpush(c){colBuf.push(c[0],c[1],c[2])}

/* ---------- trilho ---------- */
function ribbon(sA,sB,step,prof,colFn){ // prof: [[lat,dy],...]
 const rings=[];for(let s=sA;s<=sB+1e-6;s+=step){const p=tpos(s,{});const nx=-p.tz,nz=p.tx;rings.push({s,pts:prof.map(([l,dy])=>[p.x+nx*l,p.y+dy,p.z+nz*l])})}
 const pos=[],col=[];
 for(let r=0;r<rings.length-1;r++){const A=rings[r].pts,B=rings[r+1].pts;
  for(let k=0;k<prof.length-1;k++){const c=colFn(rings[r].s,k,r);const q=[A[k],B[k],A[k+1],A[k+1],B[k],B[k+1]];
   for(const v of q){pos.push(v[0],v[1],v[2]);col.push(c[0],c[1],c[2])}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();return g}
const CHUNK=150;
function chunkOf(s){return clamp(Math.floor(s/CHUNK),0,W.chunks.length-1)}
function buildTrack(scene){
 const nC=Math.ceil(TL/CHUNK);for(let c=0;c<nC;c++){const g=new THREE.Group();scene.add(g);W.chunks.push({g,sA:c*CHUNK,sB:Math.min(TL,(c+1)*CHUNK),inst:{}})}
 const grav=s=>{const b=bioAt(s);return[TC.grav[0][0]*b.p+TC.grav[1][0]*b.c+TC.grav[2][0]*b.m,TC.grav[0][1]*b.p+TC.grav[1][1]*b.c+TC.grav[2][1]*b.m,TC.grav[0][2]*b.p+TC.grav[1][2]*b.c+TC.grav[2][2]*b.m]};
 const steel=hex('#8b929c'),steelT=hex('#e3e8ee');
 for(const ch of W.chunks){const sA=ch.sA,sB=Math.min(TL-.01,ch.sB);
  const bal=ribbon(sA,sB,1,[[-2.3,-.5],[-1.6,.02],[1.6,.02],[2.3,-.5]],(s,k,r)=>{const g=grav(s),j=.86+hash2(r,k)*.16;return[g[0]*j,g[1]*j,g[2]*j]});
  const bm=new THREE.Mesh(bal,MAT.vc);bm.receiveShadow=true;ch.g.add(bm);
  for(const c of[-.72,.72]){const rg=ribbon(sA,sB,1,[[c-.08,.2],[c-.08,.38],[c+.08,.38],[c+.08,.2]],(s,k)=>k===1?steelT:steel);const rm=new THREE.Mesh(rg,MAT.vc);rm.castShadow=true;rm.receiveShadow=true;ch.g.add(rm)}
  // dormentes
  const sl=BOX(2.5,.18,.42),n=Math.floor((sB-sA)/1.1);const im=new THREE.InstancedMesh(sl,new THREE.MeshLambertMaterial({color:0xffffff}),n);
  for(let k=0;k<n;k++){const s=sA+k*1.1+.3,p=tpos(s,{});_m4.compose(_v.set(p.x,p.y+.11,p.z),_q.setFromAxisAngle(_v2.set(0,1,0),Math.atan2(p.tx,p.tz)+R(-.04,.04)),_s.set(1,1,1));
   im.setMatrixAt(k,_m4);const b=bioAt(s);_c.set(b.m>.5?'#5a4636':'#7a5436').multiplyScalar(R(.8,1.08));im.setColorAt(k,_c)}
  im.receiveShadow=true;im.frustumCulled=false;ch.g.add(im)}
}

/* ---------- cenário (instanciado por pedaço) ---------- */
const DECO={};
function decoGeos(){
 DECO.pine=M([P(CYL(.18,.26,1.2,5),'#6b4a2e',0,.6,0),P(CONE(1.25,1.6,7),'#2f8a4a',0,1.7,0),P(CONE(1.0,1.4,7),'#38a055',0,2.5,0),P(CONE(.7,1.2,7),'#46b563',0,3.25,0)]);
 DECO.tree=M([P(CYL(.2,.3,1.4,5),'#7a5232',0,.7,0),P(ICO(1.2,0),'#5cb84a',0,2.2,0),P(ICO(.85,0),'#72c957',.6,2.7,.3),P(ICO(.8,0),'#4fa840',-.5,2.5,-.4)]);
 DECO.bush=M([P(ICO(.6,0),'#4fa840',0,.35,0,0,0,0,1,.75,1),P(ICO(.45,0),'#68c04f',.45,.35,.2,0,0,0,1,.8,1)]);
 DECO.rock=M([P(DOD(.8),'#9e9a92',0,.35,0,.3,.5,0,1.2,.7,1),P(DOD(.45),'#b4afa5',.7,.2,.3)]);
 DECO.flower=M([P(CYL(.03,.03,.35,3),'#3f8a3a',0,.17,0),P(ICO(.11,0),'#ffffff',0,.38,0)]);
 DECO.grass=M([P(CONE(.12,.55,3),'#5aa53f',0,.27,0),P(CONE(.1,.45,3),'#6fbf4c',.12,.22,.05,0,0,-.3),P(CONE(.1,.45,3),'#4f9a38',-.1,.22,-.05,0,0,.3)]);
 DECO.cactus=M([P(CYL(.28,.32,2.4,6),'#4f9a4a',0,1.2,0),P(CYL(.18,.2,.9,6),'#4f9a4a',.5,1.35,0,0,0,0),P(CYL(.18,.18,.7,6),'#4f9a4a',.5,1.95,0),P(CYL(.17,.17,.6,6),'#5aa853',-.48,1.1,0),P(CYL(.17,.17,.7,6),'#5aa853',-.48,1.6,0),P(ICO(.3,0),'#ff6f91',0,2.45,0)]);
 DECO.boulder=M([P(DOD(1.3),'#c77a4c',0,.7,0,.2,0,.3,1.1,.8,1),P(DOD(.7),'#d98d5a',1.1,.35,.4)]);
 DECO.dead=M([P(CYL(.12,.22,2,4),'#8a6a4f',0,1,0,0,0,.08),P(CYL(.06,.1,1.1,4),'#8a6a4f',.35,1.6,0,0,0,-.8),P(CYL(.05,.08,.9,4),'#8a6a4f',-.3,1.8,0,0,0,.9)]);
 DECO.shrub=M([P(ICO(.45,0),'#b59a52',0,.3,0,0,0,0,1,.6,1),P(ICO(.35,0),'#c9ad5e',.35,.25,.1,0,0,0,1,.6,1)]);
 DECO.stalag=M([P(CONE(.6,2.6,5),'#5e5578',0,1.3,0),P(CONE(.35,1.5,5),'#6b6188',.6,.75,.3)]);
 DECO.mrock=M([P(DOD(.9),'#4a4462',0,.4,0,.2,.4,0,1.2,.75,1),P(DOD(.5),'#57507a',.7,.25,.3)]);
 DECO.crystal=M([P(CYL(0,.28,1.8,5),'#7ff0ff',0,.9,0,0,0,.1),P(CYL(0,.2,1.2,5),'#b38cff',.35,.6,.1,0,0,-.4),P(CYL(0,.22,1.4,5),'#7ff0ff',-.3,.7,-.15,.3,0,.35),P(DOD(.45),'#463f62',0,.12,0,0,0,0,1.2,.4,1.2)]);
 DECO.frame=M([P(BOX(.32,4.2,.32),'#7a5232',0,2.1,2.75),P(BOX(.32,4.2,.32),'#7a5232',0,2.1,-2.75),P(BOX(.4,.36,6.2),'#8a5f38',0,4.25,0),P(BOX(.25,.25,1.2),'#6b4a2e',0,3.8,2.2,.8,0,0),P(BOX(.25,.25,1.2),'#6b4a2e',0,3.8,-2.2,-.8,0,0)]);
 DECO.lantern=M([P(BOX(.28,.36,.28),'#ffd76a',0,0,0)]);
}
function buildDecor(scene){
 decoGeos();srand(4242);
 const lit=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});
 const defs={pine:{cast:1},tree:{cast:1},bush:{cast:1},rock:{cast:1},flower:{},grass:{},cactus:{cast:1},boulder:{cast:1},dead:{cast:1},shrub:{},stalag:{cast:1},mrock:{cast:1},crystal:{glow:1,cast:1},frame:{cast:1},lantern:{glow:1}};
 for(const ch of W.chunks){const lists={};const add=(t,x,y,z,ry,sc,col)=>{(lists[t]=lists[t]||[]).push([x,y,z,ry,sc,col])};
  const area=(ch.sB-ch.sA)*150;
  const tries=area/14|0;
  for(let k=0;k<tries;k++){const s=rnd(ch.sA,ch.sB),side=rnd()<.5?-1:1,u=side*rnd(6.5,76);const p=tpos(s,{});const x=p.x-p.tz*u,z=p.z+p.tx*u;
   nearIdx(x,z,p.i);if(_nd<6.2)continue;
   let nearSt=false;for(const st of W.st)if(Math.abs(s-st+6)<17&&Math.abs(u)<16)nearSt=true;if(nearSt)continue;
   const h=heightAt(x,z);const b=bioAt(s);const r=rnd();
   const sl=Math.abs(heightAt(x+1,z)-heightAt(x-1,z))+Math.abs(heightAt(x,z+1)-heightAt(x,z-1));
   const pickB=rnd();let t=null;
   if(pickB<b.p){if(h<WATERY+.25)continue;t=r<.2?'pine':r<.34?'tree':r<.48?'bush':r<.56?'rock':r<.78?'grass':'flower';if((t==='pine'||t==='tree')&&_nd<9)t='bush'}
   else if(pickB<b.p+b.c){t=r<.16?'cactus':r<.34?'boulder':r<.44?'dead':r<.66?'shrub':'rock';if(sl>1.6&&t!=='boulder')continue}
   else{t=r<.22?'crystal':r<.48?'stalag':r<.7?'mrock':null;if(!t)continue}
   let col=null;if(t==='flower')col=pick(['#ffffff','#ffe066','#ff8fb3','#c79bff','#ff9a5c']);
   else if(t==='rock'&&b.c>.5)col='#e3a77d';
   else col=null;
   const sc=t==='grass'||t==='flower'?rnd(.8,1.3):rnd(.75,1.35);
   add(t,x,h-.05,z,rnd(0,TAU),sc,col)}
  // estruturas da mina sobre o trilho
  for(let s=Math.ceil(ch.sA/11)*11;s<ch.sB;s+=11){const b=bioAt(s);if(b.m<.6)continue;let nearSt=false;for(const st of W.st)if(Math.abs(s-st+6)<14)nearSt=true;if(nearSt)continue;const p=tpos(s,{});
   const ry=Math.atan2(-p.tz,p.tx);add('frame',p.x,p.y-.3,p.z,ry,1,null);add('lantern',p.x+(-p.tz)*2.2,p.y+3.3,p.z+p.tx*2.2,ry,1,null)}
  for(const t in lists){const L=lists[t],d=defs[t];const im=new THREE.InstancedMesh(DECO[t],d.glow?MAT.glow:lit,L.length);
   L.forEach((e,k)=>{_m4.compose(_v.set(e[0],e[1],e[2]),_q.setFromAxisAngle(_v2.set(0,1,0),e[3]),_s.set(e[4],e[4],e[4]));im.setMatrixAt(k,_m4);
    if(e[5])_c.set(e[5]);else _c.setRGB(1,1,1).multiplyScalar(t==='crystal'||t==='lantern'?1:rnd(.86,1.1));im.setColorAt(k,_c)});
   im.castShadow=!!d.cast;im.receiveShadow=!d.glow;im.frustumCulled=false;ch.g.add(im)}}
}

/* ---------- estações ---------- */
function textTex(txt,w=512,h=128,bg='#7a4a2a',fg='#fff3d6'){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 x.fillStyle='#4a2a16';x.fillRect(0,0,w,h);x.fillStyle=bg;x.fillRect(8,8,w-16,h-16);
 x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<5;i++)x.fillRect(8,8+i*(h-16)/5,w-16,2);
 x.font=`${Math.round(h*.46)}px "Lilita One", "Arial Black", sans-serif`;x.textAlign='center';x.textBaseline='middle';
 x.fillStyle='rgba(0,0,0,.35)';x.fillText(txt,w/2+3,h/2+5);x.fillStyle=fg;x.fillText(txt,w/2,h/2+2);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function stationSide(s){const p=tpos(s,{});const nx=-p.tz,nz=p.tx;return(nx*CAMH[0]+nz*CAMH[1])>0?-1:1}
function buildStations(scene){
 W.st.forEach((s,i)=>{const p=tpos(s-6,{});const g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=Math.atan2(-p.tz,p.tx);scene.add(g);
  const sd=stationSide(s-6),Z=v=>v*sd;const fin=i===W.st.length-1,start=i===0;
  const parts=[P(BOX(17,.9,3.6),'#b9b2a6',0,.45,Z(3.75)),P(BOX(17,.08,.25),'#ffd23f',0,.92,Z(2.1)),P(BOX(17.2,.2,3.8),'#8a6a4f',0,.06,Z(3.75))];
  for(const x of[-7,-2.3,2.3,7])parts.push(P(BOX(.28,3.2,.28),'#7a5232',x,2.5,Z(5.1)),P(BOX(.24,3.2,.24),'#7a5232',x,2.5,Z(2.6)));
  const roofCol=['#d24b3c','#2f7fb8','#e0962f','#c2453a','#5a9f4a','#7b5cc4','#d24b3c'][i];
  parts.push(P(BOX(17.6,.22,3.6),roofCol,0,4.15,Z(3.85),Z(.12),0,0),P(BOX(17.8,.12,.3),'#fff1d6',0,3.98,Z(2.05)));
  for(let k=0;k<4;k++){const x=-6.5+k*1.2;parts.push(P(BOX(.8,.7,.8),'#b07a45',x,1.25,Z(4.6)),P(BOX(.82,.06,.82),'#7a5232',x,1.62,Z(4.6)))}
  parts.push(P(CYL(.38,.38,.9,8),'#9a5a32',5.6,1.35,Z(4.7)),P(CYL(.4,.4,.08,8),'#4a4f58',5.6,1.6,Z(4.7)),P(CYL(.38,.38,.9,8),'#9a5a32',6.4,1.35,Z(4.4)));
  // caixa d'água
  if(!fin){parts.push(P(BOX(.25,4.6,.25),'#6b4a2e',-10,2.3,Z(5.2)),P(BOX(.25,4.6,.25),'#6b4a2e',-11.4,2.3,Z(5.2)),P(BOX(.25,4.6,.25),'#6b4a2e',-10,2.3,Z(6.6)),P(BOX(.25,4.6,.25),'#6b4a2e',-11.4,2.3,Z(6.6)),
   P(CYL(1.1,1.1,1.6,10),'#8a5a34',-10.7,5.3,Z(5.9)),P(CONE(1.25,.8,10),'#4a4f58',-10.7,6.5,Z(5.9)),P(CYL(1.13,1.13,.12,10),'#3a3f48',-10.7,4.8,Z(5.9)))}
  g.add(mesh(M(parts),MAT.vc,true,true));
  const lamps=[];for(const x of[-8.2,8.2])lamps.push(P(BOX(.36,.42,.36),'#ffe08a',x,3.5,Z(2.6)));g.add(mesh(M(lamps),MAT.glow,false));
  // placa
  const tex=textTex(W.names[i]);const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.15),new THREE.MeshBasicMaterial({map:tex}));
  sign.position.set(0,3.25,Z(5.25));sign.rotation.y=sd>0?Math.PI:0;g.add(sign);W.stationObjs.push({sign,g,i});
  if(fin){const town=[];for(let k=0;k<5;k++){const x=-12+k*6+rnd(-1,1),z=Z(10+rnd(0,6));const w=rnd(3.5,4.5);
    town.push(P(BOX(w,2.6,3.2),pick(['#f3e3c3','#e8d2b0','#f6efe2']),x,1.3,z),P(CYL(0,w*.75,1.6,4),pick(['#c2453a','#2f7fb8','#5a9f4a']),x,3.4,z,0,Math.PI/4,0,1,1,.8),P(BOX(.8,1.3,.1),'#7a5232',x,.65,z-Z(1.62)))}
   town.push(P(BOX(.5,1,2.4),'#c2453a',13.5,.5,0),P(BOX(.6,.3,2.6),'#3a3f48',13.5,1.05,0));
   g.add(mesh(M(town),MAT.vc,true,true));
   const ban=[];for(let k=0;k<14;k++)ban.push(P(CONE(.25,.5,3),pick(['#ff5a4a','#ffd23f','#4fb6e0','#7cd05a']),-8+k*1.15,3.75,Z(2.15),Math.PI,0,0));g.add(mesh(M(ban),MAT.glow,false))}
  if(start){const mt=[];for(let k=0;k<8;k++){const zz=rnd(-6,6);mt.push(P(DOD(rnd(2,3.2)),pick(['#8d877c','#9b9488','#7f796f']),-15.5+rnd(-2.5,1)-Math.max(0,-zz*sd)*.4,rnd(-.5,1),zz*(zz*sd<0?.6:1)))}
   mt.push(P(BOX(1,4.6,4.4),'#1a1520',-12.4,2,0),P(BOX(.5,4.8,.5),'#7a5232',-11.8,2.4,2.3),P(BOX(.5,4.8,.5),'#7a5232',-11.8,2.4,-2.3),P(BOX(.6,.6,5.4),'#8a5f38',-11.8,4.8,0));
   g.add(mesh(M(mt),MAT.vc,true,true))}
 });
}
/* ================= modelos: carrinho, torres, inimigos ================= */
const IRON='#3b4049',IRON2='#4c525c',BRASS='#f0b93a',WOOD='#9a6438',WOODD='#6b4a2e';
function wheelGeo(){return M([P(CYL(.36,.36,.16,10),'#2b2e35',0,0,0,Math.PI/2),P(CYL(.22,.22,.18,8),'#c9473b',0,0,0,Math.PI/2),P(BOX(.5,.06,.19),'#e8e2d6',0,0,0)])}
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
 gat:{name:'Metralhadora',cost:80,col:'#6f8a3c',desc:'Rajadas rápidas. Boa contra tudo que é pequeno.',
  lv:[{range:13,dmg:5,rate:7},{range:14.5,dmg:8,rate:8.5},{range:16,dmg:12,rate:10}]},
 can:{name:'Canhão',cost:160,col:'#4a505c',desc:'Explode em área. Não acerta inimigos voando.',
  lv:[{range:16,dmg:38,rate:.65,splash:3},{range:18,dmg:62,rate:.75,splash:3.4},{range:20,dmg:96,rate:.85,splash:3.9}]},
 tes:{name:'Bobina Tesla',cost:190,col:'#c47a3a',desc:'Raio que salta entre vários inimigos e os atordoa.',
  lv:[{range:11,dmg:16,rate:1.1,chain:3},{range:12.5,dmg:26,rate:1.3,chain:4},{range:14,dmg:40,rate:1.5,chain:6}]},
 fla:{name:'Lança-chamas',cost:140,col:'#c8423a',desc:'Curto alcance, queima tudo num cone.',
  lv:[{range:7,dmg:32,rate:0,burn:6},{range:8,dmg:52,rate:0,burn:9},{range:9,dmg:80,rate:0,burn:13}]},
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
 head.add(T.muz);return T}

/* ---------- inimigos ---------- */
const EG={};
function enemyGeos(){
 const gob=(skin,cloth,pants,extra={})=>({
  leg:M([P(BOX(.2,.44,.22),pants,0,-.22,0),P(BOX(.24,.12,.32),'#2e241b',0,-.46,.05)]),
  body:M([P(BOX(.56,.5,.42),cloth,0,0,0),P(BOX(.6,.1,.46),'#4a3020',0,-.2,0),...(extra.body||[])]),
  head:M([P(ICO(.31,0),skin,0,0,0),P(CONE(.1,.38,4),skin,.32,.06,0,0,0,-1.45),P(CONE(.1,.38,4),skin,-.32,.06,0,0,0,1.45),
   P(BOX(.09,.09,.05),'#ffe14d',.11,.05,.27),P(BOX(.09,.09,.05),'#ffe14d',-.11,.05,.27),P(CONE(.06,.16,4),skin,0,-.04,.33,Math.PI/2,0,0),...(extra.head||[])]),
  arm:M([P(BOX(.15,.42,.15),skin,0,-.2,0)]),
  armR:M([P(BOX(.15,.42,.15),skin,0,-.2,0),...(extra.hand||[P(BOX(.06,.06,.5),'#aab1b8',0,-.42,.2),P(BOX(.12,.04,.04),'#6b4a2e',0,-.42,-.02)])]),
  d:{hip:.5,lx:.13,by:.28,hy:.78,sx:.37,sy:.48}});
 EG.goblin=gob('#7cc34a','#8a5a3a','#4a3a2a');
 EG.bomber=gob('#86c94f','#c8423a','#3a3530',{body:[P(CYL(.32,.32,.62,8),'#8a5a34',0,.05,-.42,Math.PI/2),P(CYL(.34,.34,.06,8),'#3a3f48',0,.05,-.25,Math.PI/2),P(CYL(.34,.34,.06,8),'#3a3f48',0,.05,-.6,Math.PI/2),P(CYL(.02,.02,.3,4),'#2b2e35',0,.42,-.42)],
  head:[P(BOX(.66,.12,.5),'#c8423a',0,.2,0)],hand:[]});
 EG.thrower=gob('#93c95a','#3f6fae','#3a3a4a',{head:[P(CONE(.38,.5,6),'#3f6fae',0,.32,-.04)],hand:[P(DOD(.14),'#9a948a',0,-.45,.05)]});
 EG.brute={leg:M([P(BOX(.42,.8,.46),'#5a4632',0,-.4,0),P(BOX(.48,.18,.6),'#2e241b',0,-.84,.08)]),
  body:M([P(BOX(1.3,1.1,.9),'#a8957d',0,0,0),P(BOX(1.1,.5,.95),'#8a5a3a',0,-.48,0),P(BOX(1.36,.14,.96),'#4a3020',0,-.25,0),P(BOX(.5,.5,.2),'#c9b69a',0,.1,.42)]),
  head:M([P(BOX(.62,.56,.58),'#a8957d',0,0,0),P(BOX(.64,.14,.6),'#5a4a3a',0,.25,0),P(BOX(.1,.1,.05),'#ff5a3a',.15,.05,.3),P(BOX(.1,.1,.05),'#ff5a3a',-.15,.05,.3),
   P(CONE(.06,.22,4),'#fff1d6',.18,-.22,.3,Math.PI,0,0),P(CONE(.06,.22,4),'#fff1d6',-.18,-.22,.3,Math.PI,0,0)]),
  arm:M([P(BOX(.34,.9,.36),'#a8957d',0,-.42,0),P(BOX(.4,.3,.4),'#8f7d66',0,-.95,0)]),
  armR:M([P(BOX(.34,.9,.36),'#a8957d',0,-.42,0),P(BOX(.4,.3,.4),'#8f7d66',0,-.95,0),P(CYL(.13,.26,1.5,6),'#7a5232',0,-1.0,.6,Math.PI/2+.3,0,0),P(ICO(.16,0),'#c9c2b5',.12,-.95,1.25)]),
  d:{hip:.88,lx:.3,by:.62,hy:1.38,sx:.84,sy:.98}};
 EG.golem={leg:M([P(BOX(.9,1.5,.95),'#878c96',0,-.75,0),P(BOX(1.05,.35,1.15),'#6f747e',0,-1.45,.1)]),
  body:M([P(BOX(2.5,1.9,1.6),'#8d929c',0,0,0),P(BOX(1.6,.7,1.3),'#7a7f89',0,-1.1,0),P(BOX(2.6,.3,1.7),'#6a6f79',0,.7,0)]),
  head:M([P(BOX(1.0,.85,.95),'#9a9fa9',0,0,0),P(BOX(1.1,.25,1.0),'#6f747e',0,.35,0)]),
  arm:M([P(BOX(.75,1.7,.8),'#878c96',0,-.8,0),P(BOX(1.1,1.0,1.1),'#7a7f89',0,-1.95,0)]),
  d:{hip:1.6,lx:.6,by:1.05,hy:2.4,sx:1.75,sy:1.65}};
 EG.golemGlow=M([P(CYL(0,.3,1.6,5),'#7ff0ff',.6,1.2,-.6,-.4,0,.3),P(CYL(0,.35,2,5),'#b38cff',-.4,1.3,-.7,-.5,0,-.2),P(CYL(0,.25,1.3,5),'#7ff0ff',-1,1,-.5,-.3,0,-.6),P(CYL(0,.25,1.2,5),'#7ff0ff',1.1,.95,-.4,-.2,0,.7)]);
 EG.golemEyes=M([P(BOX(.2,.14,.06),'#7ff6ff',.22,.05,.49),P(BOX(.2,.14,.06),'#7ff6ff',-.22,.05,.49)]);
 EG.mech={leg:M([P(BOX(.24,.6,.26),'#3a6fb5',0,-.3,0),P(BOX(.28,.14,.36),'#3a2a20',0,-.62,.05)]),
  body:M([P(BOX(.62,.7,.42),'#3a6fb5',0,0,0),P(BOX(.64,.25,.44),'#f0f0ea',0,.25,0)]),
  head:M([P(BOX(.4,.42,.4),'#f0c39a',0,0,0),P(CYL(.28,.3,.18,8),'#f2c230',0,.26,0),P(BOX(.62,.04,.62),'#f2c230',0,.2,0),P(BOX(.06,.06,.04),'#2b2e35',.1,.04,.21),P(BOX(.06,.06,.04),'#2b2e35',-.1,.04,.21),P(BOX(.3,.1,.05),'#7a4a2a',0,-.12,.21)]),
  arm:M([P(BOX(.17,.55,.17),'#3a6fb5',0,-.25,0),P(BOX(.15,.12,.15),'#f0c39a',0,-.56,0)]),d:{hip:.68,lx:.15,by:.38,hy:1.0,sx:.42,sy:.62}};
 EG.batBody=M([P(ICO(.3,0),'#6a4c9c',0,0,0,0,0,0,1,.9,1.1),P(CONE(.09,.25,3),'#6a4c9c',.14,.3,0),P(CONE(.09,.25,3),'#6a4c9c',-.14,.3,0),P(BOX(.08,.08,.05),'#ff4a4a',.1,.06,.27),P(BOX(.08,.08,.05),'#ff4a4a',-.1,.06,.27)]);
 EG.wingL=M([P(triGeo([0,0,.12,-.95,.05,.25,-.75,0,-.25,0,0,.12,-.75,0,-.25,0,0,-.15]),'#4a3478')]);
 EG.wingR=M([P(triGeo([0,0,.12,.75,0,-.25,.95,.05,.25,0,0,.12,0,0,-.15,.75,0,-.25]),'#4a3478')]);
 EG.mole=M([P(ICO(.55,0),'#7a5238',0,.5,0,0,0,0,1,.82,1.3),P(ICO(.12,0),'#ff8fa8',0,.55,.72),P(BOX(.07,.07,.05),'#1a1418',.16,.68,.6),P(BOX(.07,.07,.05),'#1a1418',-.16,.68,.6),P(ICO(.3,0),'#8d6447',0,.45,-.3,0,0,0,1,.8,1)]);
 EG.claw=M([P(BOX(.26,.12,.3),'#e8d8c0',0,0,0),P(BOX(.06,.06,.18),'#f5ecdc',.08,0,.2),P(BOX(.06,.06,.18),'#f5ecdc',-.08,0,.2)]);
 EG.mound=M([P(ICO(.7,0),'#8a6a4a',0,0,0,0,0,0,1.1,.4,1.3),P(DOD(.25),'#6b5038',.4,.15,.3),P(DOD(.2),'#9a7a58',-.35,.12,-.2)]);
 EG.rock=M([P(DOD(.22),'#9a948a')]);EG.boulder=M([P(DOD(.75),'#8d929c'),P(CYL(0,.2,.7,5),'#7ff0ff',.3,.5,0,0,0,-.5)]);
 EG.dyn=M([P(CYL(.09,.09,.55,6),'#d8402f',0,0,0,0,0,Math.PI/2),P(CYL(.095,.095,.08,6),'#f1e6c8',.15,0,0,0,0,Math.PI/2),P(CYL(.02,.02,.2,3),'#2b2e35',.32,.04,0,0,0,1.2)]);
 EG.shell=M([P(ICO(.17,0),'#2b2e35')]);
}
function rig(set){const root=new THREE.Group(),meshes=[],d=set.d;
 const add=(geo,par,x,y,z,mat=MAT.vc)=>{const m=mesh(geo,mat);m.position.set(x,y,z);par.add(m);meshes.push(m);return m};
 const body=new THREE.Group();body.position.y=d.hip;root.add(body);
 const r={root,body,meshes,d,add};
 r.legL=add(set.leg,root,-d.lx,d.hip,0);r.legR=add(set.leg,root,d.lx,d.hip,0);
 r.torso=add(set.body,body,0,d.by,0);r.head=add(set.head,body,0,d.hy,0);
 r.armL=add(set.arm,body,-d.sx,d.sy,0);r.armR=add(set.armR||set.arm,body,d.sx,d.sy,0);return r}
function buildEnemyModel(type){
 if(type==='bat'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const meshes=[];
  const b=mesh(EG.batBody),wl=mesh(EG.wingL,MAT.vcd),wr=mesh(EG.wingR,MAT.vcd);wl.position.x=-.22;wr.position.x=.22;body.add(b,wl,wr);meshes.push(b,wl,wr);return{root,body,meshes,wingL:wl,wingR:wr}}
 if(type==='mole'){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const b=mesh(EG.mole),cl=mesh(EG.claw),cr=mesh(EG.claw);cl.position.set(-.35,.25,.55);cr.position.set(.35,.25,.55);body.add(b,cl,cr);
  const mound=mesh(EG.mound,MAT.vc,true);root.add(mound);return{root,body,meshes:[b,cl,cr],clawL:cl,clawR:cr,mound}}
 const r=rig(EG[type]);
 if(type==='bomber'){const f=r.add(M([P(ICO(.09,0),'#ffcf4a',0,0,0)]),r.torso,0,.6,-.42,MAT.glow);r.fuse=f}
 if(type==='golem'){r.add(EG.golemGlow,r.torso,0,0,0,MAT.glow);r.add(EG.golemEyes,r.head,0,0,0,MAT.glow)}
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

/* ---------- som (sintetizado) ---------- */
const AU={ctx:null,on:true,last:{},flameG:null};
function auInit(){if(AU.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;AU.ctx=new C();const c=AU.ctx;
 AU.master=c.createGain();AU.master.gain.value=AU.on?.55:0;AU.master.connect(c.destination);
 const comp=c.createDynamicsCompressor();comp.connect(AU.master);AU.out=comp;
 const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=nb;
 const fs=c.createBufferSource();fs.buffer=nb;fs.loop=true;const ff=c.createBiquadFilter();ff.type='lowpass';ff.frequency.value=900;AU.flameG=c.createGain();AU.flameG.gain.value=0;fs.connect(ff).connect(AU.flameG).connect(AU.out);fs.start()}catch(e){AU.ctx=null}}
function auMute(on){AU.on=on;if(AU.master)AU.master.gain.value=on?.55:0}
function tone(type,f0,f1,dur,vol,delay=0){const c=AU.ctx,t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g).connect(AU.out);o.start(t);o.stop(t+dur+.02)}
function noise(dur,vol,ft,f,q=1,delay=0,f1){const c=AU.ctx,t=c.currentTime+delay,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.noise;fl.type=ft;fl.frequency.setValueAtTime(f,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+dur);fl.Q.value=q;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(fl).connect(g).connect(AU.out);s.start(t,R(0,.5));s.stop(t+dur+.02)}
function sfx(n,thr=0){if(!AU.ctx||!AU.on)return;const now=AU.ctx.currentTime;if(thr&&AU.last[n]&&now-AU.last[n]<thr)return;AU.last[n]=now;
 switch(n){
  case'gun':noise(.06,.16,'highpass',1800);tone('square',220,90,.05,.05);break;
  case'cannon':tone('sine',110,38,.4,.5);noise(.3,.28,'lowpass',700,1,0,120);break;
  case'boom':tone('sine',80,30,.6,.55);noise(.7,.45,'lowpass',900,1,0,90);break;
  case'zap':tone('sawtooth',1400,180,.16,.09);tone('square',700,2200,.08,.05);noise(.12,.1,'bandpass',3000,2);break;
  case'coin':tone('triangle',1320,1320,.07,.08);tone('triangle',1760,1760,.12,.07,.06);break;
  case'hit':tone('square',150,60,.12,.12);noise(.1,.18,'lowpass',1200);break;
  case'pop':tone('sine',520,90,.14,.16);noise(.05,.08,'highpass',2500);break;
  case'bell':tone('sine',880,880,1.3,.16);tone('sine',1320,1320,1.1,.09,.02);tone('sine',660,660,1.4,.12,.32);tone('sine',990,990,1.2,.07,.34);break;
  case'whistle':for(const f of[523,659]){const c=AU.ctx,t=c.currentTime,o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type='triangle';o.frequency.value=f;l.frequency.value=6;lg.gain.value=8;l.connect(lg).connect(o.frequency);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.06);g.gain.setValueAtTime(.08,t+.7);g.gain.exponentialRampToValueAtTime(.001,t+1.1);o.connect(g).connect(AU.out);o.start(t);l.start(t);o.stop(t+1.2);l.stop(t+1.2)}noise(.9,.05,'bandpass',2400,3);break;
  case'buy':tone('triangle',660,660,.08,.1);tone('triangle',880,880,.08,.1,.07);tone('triangle',1320,1320,.16,.1,.14);break;
  case'deny':tone('square',200,140,.18,.08);break;
  case'throw':noise(.25,.12,'bandpass',900,2,0,300);break;
  case'clack':noise(.03,.06,'lowpass',500);noise(.03,.05,'lowpass',420,1,.09);break;
  case'slam':tone('sine',70,25,.7,.6);noise(.6,.4,'lowpass',500,1,0,60);break;
  case'roar':tone('sawtooth',140,60,.9,.12);noise(.9,.15,'bandpass',500,1.5,0,200);break;
  case'click':tone('triangle',900,900,.04,.06);break;
 }}
/* ================= jogo ================= */
let scene,camera,renderer,sun,hemi,spot;
const ETYPES={
 goblin:{name:'Saqueador',hp:28,spd:6.3,dmg:3,rate:1.1,gold:5,r:.45,sc:1,desc:'Rápido e fraco. Sempre vem em bando.'},
 bat:{name:'Morcego',hp:16,spd:8.5,dmg:1.5,rate:.8,gold:3,r:.4,fly:1,sc:1,desc:'Voa. O canhão não consegue acertar.'},
 bomber:{name:'Pavio',hp:38,spd:5.4,dmg:26,rate:1,gold:7,r:.5,sc:1.05,desc:'Explode quando encosta no carrinho. Derrube de longe!'},
 thrower:{name:'Fundeiro',hp:42,spd:5,dmg:5,rate:2.4,gold:8,r:.45,sc:1,far:10.5,desc:'Fica longe e atira pedras.'},
 mole:{name:'Toupeira',hp:70,spd:6.6,dmg:4,rate:1,gold:10,r:.6,sc:1,desc:'Cava por baixo da terra. Só dá para acertar quando ela sai.'},
 brute:{name:'Brutamontes',hp:240,spd:3.6,dmg:14,rate:1.7,gold:25,r:.95,sc:1,desc:'Lento, enorme e muito resistente.'},
 golem:{name:'Golem de Cristal',hp:2600,spd:4.2,dmg:24,rate:3,gold:300,r:2.2,sc:1.15,boss:1,far:3.4,desc:'O guardião da gruta. Destrua-o antes que ele destrua você!'},
};
const WAVES=[null,
 {r0:.42,r1:.75,mix:{goblin:1},ev:[[.5,'bat',4],[.8,'goblin',5]]},
 {r0:.75,r1:1.15,mix:{goblin:.6,bat:.25,bomber:.15},ev:[[.33,'bomber',2],[.7,'bat',8]]},
 {r0:.9,r1:1.3,mix:{goblin:.45,thrower:.25,bat:.15,bomber:.15},ev:[[.25,'thrower',3],[.6,'brute',1],[.85,'goblin',8]]},
 {r0:1,r1:1.45,mix:{goblin:.35,thrower:.2,mole:.2,bomber:.1,brute:.05,bat:.1},ev:[[.2,'mole',3],[.55,'brute',2],[.82,'bat',10]]},
 {r0:1.15,r1:1.7,mix:{goblin:.3,thrower:.18,mole:.17,bomber:.12,brute:.08,bat:.15},ev:[[.4,'brute',3],[.7,'mole',5]]},
 {r0:.95,r1:1.35,mix:{goblin:.35,thrower:.15,mole:.15,bomber:.15,bat:.2},ev:[[.28,'golem',1]]}];
const HPMUL=[1,1,1.2,1.45,1.75,2.1,2.5];
const TIPS=['Bem-vindo à Mina Velha! Compre torres para o carrinho e toque em Partir quando estiver pronto.',
 'Morcegos voam: canhão não acerta. Metralhadora e Tesla dão conta.','O cânion é terra de Fundeiros. Torres de longo alcance ajudam.',
 'Toupeiras só aparecem perto do carrinho. Lança-chamas resolve rápido.','Mais vagões = mais vida e mais lugares para torres.',
 'Dizem que algo enorme se mexe dentro da Gruta Azul… Venha preparado.'];
const DYN_RANGE=24,DYN_RECH=7;
const G={state:'loading',s:0,v:0,vMax:6.6,ns:1,hp:210,gold:0,armor:0,dynLv:0,dyn:3,dynCd:0,wagons:1,cars:[],slots:[],enemies:[],proj:[],time:0,kills:0,goldTotal:0,
 seen:{},evFired:[],spawnT:0,clock:0,userZoom:1,boss:null,cp:null,zoom:1,zoomT:1,focus:V3(),dist:0,clack:0,smokeT:0,sel:-1,hitT:0,overT:0,camS:0,mouse:{x:0,y:0,in:false},npcs:[]};
const hpMax=()=>120+90*G.wagons+45*G.armor,dynMax=()=>3+G.dynLv,dynDmg=()=>80*(1+.3*G.dynLv);
const ARMOR_COST=[90,140,200],DYN_COST=[110,180],WAGON_COST=[220,380];

/* ---------- carrinho ---------- */
function rebuildTrain(turrets){
 for(const c of G.cars)scene.remove(c.g);
 G.cars=[buildLoco()];for(let k=0;k<G.wagons;k++)G.cars.push(buildWagon());
 G.cars.forEach((c,k)=>{c.off=k===0?1.95:5.95+(k-1)*3.85;c.k=k;c.flash=0;c.slots.forEach(s=>s.car=c);scene.add(c.g)});
 G.slots=G.cars.flatMap(c=>c.slots);
 (turrets||[]).forEach((t,i)=>{if(t&&G.slots[i])setTurret(G.slots[i],t[0],t[1])});
 placeTrain(0)}
function setTurret(sl,type,lvl){if(sl.tur)sl.anchor.remove(sl.tur.model.g);
 if(!type){sl.tur=null;return}const m=buildTurret(type,lvl);sl.anchor.add(m.g);sl.tur={type,lvl,cd:R(0,.3),yawW:sl.car.yaw||0,model:m,target:null,retT:0,rec:0,spin:0}}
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
function spawnEnemy(type,o={}){
 const d=ETYPES[type];if(G.enemies.length>=72&&!d.boss)return null;
 let side=o.side||(Math.random()<.5?-1:1);const behind=o.behind;
 let s=clamp(G.s+(behind?-R(24,32):R(30,48))+(o.ds||0),2,TL-2),lat=side*(d.boss?17:R(9,24));
 let p=tpos(s,{}),x=p.x-p.tz*lat,z=p.z+p.tx*lat;
 if(!d.fly&&heightAt(x,z)<WATERY+.15){side=-side;lat=-lat;x=p.x-p.tz*lat;z=p.z+p.tx*lat;if(heightAt(x,z)<WATERY+.15)return null}
 const m=buildEnemyModel(type);m.root.scale.setScalar(d.sc*(type==='goblin'?R(.92,1.08):1));scene.add(m.root);
 const ck=d.boss?0:(type==='brute'?(Math.random()*G.cars.length|0):(Math.random()<.35?0:Math.random()*G.cars.length|0));
 const e={type,d,m,x,y:heightAt(x,z),z,hp:d.hp*HPMUL[G.ns],max:d.hp*HPMUL[G.ns],state:type==='mole'?'burrow':'run',car:ck,side:Math.sign(lat),along:d.boss?0:R(-1.2,1.2),
  slotLat:d.far||(d.fly?.2:.85+d.r+.3),atkT:R(.2,.8),ph:R(0,TAU),face:Math.atan2(-x,-z),flashT:0,stun:0,burn:0,burnT:0,acc:0,accT:0,kx:0,kz:0,vy:0,vx:0,vz:0,dead:false,swing:0,atkN:0,throwT:R(1,2.5)};
 if(d.boss){e.hp=e.max=d.hp;G.boss=e;showBoss(true);sfx('roar')}
 if(type==='mole'){m.body.visible=false}
 G.enemies.push(e);
 if(!G.seen[type]){G.seen[type]=1;introEnemy(type)}
 return e}
function carSlot(e,out){const c=G.cars[Math.min(e.car,G.cars.length-1)];out.x=c.cx+c.nx*e.side*e.slotLat+c.fx*e.along;out.z=c.cz+c.nz*e.side*e.slotLat+c.fz*e.along;out.c=c;return out}
const _sl={x:0,z:0,c:null};
function updEnemy(e,dt){
 const d=e.d,m=e.m;
 if(e.flashT>0){e.flashT-=dt;const fm=e.flashT>0;for(const mm of m.meshes)mm.material=fm?MAT.flash:mm.userData.mat}
 if(e.state==='dying'){e.dieT+=dt;const f=e.dieT/(d.boss?2.2:.5);
  if(d.boss){m.root.position.y-=dt*1.2;m.root.rotation.z+=dt*.3;if(Math.random()<.5)dust(e.x+R(-2,2),e.y,e.z+R(-2,2),2,'#9aa0aa',3)}
  else{e.x+=e.vx*dt;e.z+=e.vz*dt;e.vy-=26*dt;e.y+=e.vy*dt;m.root.rotation.x+=dt*9;m.root.rotation.z+=dt*5;m.root.scale.setScalar(d.sc*Math.max(.01,1-f*f))}
  m.root.position.set(e.x,d.boss?m.root.position.y:e.y,e.z);if(f>=1)e.remove=true;return}
 if(e.state==='flee'){e.fleeT+=dt;const c=G.cars[0];let dx=e.x-c.cx,dz=e.z-c.cz;const l=Math.hypot(dx,dz)||1;e.x+=dx/l*8*dt;e.z+=dz/l*8*dt;e.face=Math.atan2(dx,dz);
  m.root.scale.setScalar(d.sc*Math.max(.01,1-Math.max(0,e.fleeT-1)*2));if(e.fleeT>1.5)e.remove=true}
 if(e.stun>0)e.stun-=dt;
 if(e.burnT>0){e.burnT-=dt;hurtEnemy(e,e.burn*dt,true);if(Math.random()<dt*14)PF.emit(e.x+R(-.3,.3),e.y+R(.4,1.4)*d.sc,e.z+R(-.3,.3),0,R(1.5,3),0,R(.25,.45),R(.12,.2),0,pick(['#ff8a3a','#ffcf4a']),{drag:1})}
 if(e.dead)return;
 if(e.accT>0){e.accT-=dt;if(e.accT<=0&&e.acc>=1){popNum(e.x,e.y+2*d.sc*(d.boss?2:1),e.z,Math.round(e.acc),'small');e.acc=0}}
 const spd=d.spd*(e.stun>0?0:1);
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
   if(e.stun<=0){e.atkT-=dt;if(e.atkT<=0){e.atkT=d.rate*(d.boss?1:R(.85,1.15));enemyAttack(e,c)}}
   if(e.slamT>0){e.slamT-=dt;if(e.slamT<=0)golemSlam(e,e.slamCar)}}
 }
 // separação
 if(!d.fly&&e.state!=='burrow')for(const o of G.enemies){if(o===e||o.dead||o.d.fly||o.state==='burrow')continue;const dx=e.x-o.x,dz=e.z-o.z,dd=dx*dx+dz*dz,rr=(d.r+o.d.r)*.9;if(dd<rr*rr&&dd>1e-4){const l=Math.sqrt(dd),k=(rr-l)*.5;e.x+=dx/l*k;e.z+=dz/l*k}}
 // altura
 const gh=heightAt(e.x,e.z);
 if(d.fly){const c=G.cars[Math.min(e.car,G.cars.length-1)];const ty=e.state==='att'?c.cy+2.2:gh+3.2;e.y=lerp(e.y,ty+Math.sin(G.clock*5+e.ph)*.3,damp(5,dt))}else e.y=gh;
 m.root.position.set(e.x,e.y,e.z);m.root.rotation.y=lerp(m.root.rotation.y,m.root.rotation.y+angDiff(m.root.rotation.y,e.face),damp(12,dt));
 animEnemy(e,dt,spd)}
function tposS(e){const i=nearIdx(e.x,e.z,e._hi??-1);e._hi=i;return i*TDS}
function animEnemy(e,dt,spd){const m=e.m,t=e.type;
 const moving=e.state==='run'||e.state==='att'||e.state==='flee';e.ph+=dt*(t==='brute'?7:t==='golem'?5:12)*(moving?1:.3)*(e.stun>0?0:1);
 if(e.swing>0)e.swing=Math.max(0,e.swing-dt*3);
 if(t==='bat'){const f=Math.sin(G.clock*22+e.ph);m.wingL.rotation.z=f*.8;m.wingR.rotation.z=-f*.8;m.body.position.y=f*.08;return}
 if(t==='mole'){m.clawL.rotation.x=Math.sin(e.ph)*.6;m.clawR.rotation.x=-Math.sin(e.ph)*.6;m.body.position.y=Math.abs(Math.sin(e.ph))*.08;
  if(m.mound.visible){m.mound.rotation.y+=dt*3;m.mound.position.y=Math.sin(e.ph*2)*.05}return}
 const s=Math.sin(e.ph),amp=t==='golem'?.45:.75;
 m.legL.rotation.x=s*amp;m.legR.rotation.x=-s*amp;m.body.position.y=m.d.hip+Math.abs(Math.cos(e.ph))*(t==='golem'?.12:.07);
 m.armL.rotation.x=-s*amp*.8;
 const sw=e.swing;// golpe: levanta e desce o braço
 if(t==='golem'){const up=e.wind>0?Math.min(1,e.wind):0;m.armL.rotation.x=-s*.3-up*2.6;m.armR.rotation.x=s*.3-up*2.6;if(sw>0){m.armL.rotation.x=m.armR.rotation.x=-2.6*(1-Math.min(1,(1-sw)*4))}}
 else m.armR.rotation.x=sw>0?(-2.4+ (1-sw)*3.4):s*amp*.8;
 m.body.rotation.x=e.state==='att'?.15:.08;
 if(e.fuse){e.fuse.scale.setScalar(.8+Math.random()*.6);if(Math.random()<dt*20)PF.emit(e.x,e.y+1.5,e.z,R(-1,1),R(1,3),R(-1,1),.25,.08,0,'#ffcf4a',{grav:6})}}
function enemyAttack(e,c){const d=e.d;e.swing=1;e.atkN++;
 if(e.type==='thrower'){enemyThrow(e,'rock');return}
 if(d.boss){e.wind=1;e.slamT=.65;e.slamCar=c;return}
 hurtTrain(d.dmg,c);sparks(lerp(e.x,c.cx,.6),c.cy+.8,lerp(e.z,c.cz,.6),3,'#fff1c0')}
function golemSlam(e,c){e.wind=0;e.swing=1;sfx('slam');const cx=e.x+(c.cx-e.x)*.5,cz=e.z+(c.cz-e.z)*.5;fxRing(cx,heightAt(cx,cz),cz,6,'#9ff3ff',.6);dust(cx,heightAt(cx,cz),cz,14,'#9aa0aa',5);hurtTrain(e.d.dmg,c);
 if(e.atkN%4===0)for(let k=0;k<4;k++)spawnEnemy('goblin',{side:e.side})}
function enemyThrow(e,kind){const c=G.cars[Math.min(e.car,G.cars.length-1)];const T=kind==='boulder'?1.2:.9;const ts=G.s-c.off+G.v*T;const p=tpos(ts,{});
 const m=mesh(kind==='boulder'?EG.boulder:EG.rock);scene.add(m);const y0=e.y+(kind==='boulder'?4:1.6);
 G.proj.push({kind,m,x0:e.x,y0,z0:e.z,x1:p.x+R(-.4,.4),y1:p.y+RAILY+1,z1:p.z+R(-.4,.4),t:0,T,h:kind==='boulder'?5:2.5,dmg:kind==='boulder'?20:e.d.dmg*HPMUL[G.ns]**.3,hostile:1});sfx('throw',.1)}
function bomberBlow(e){const c=G.cars[Math.min(e.car,G.cars.length-1)];explosion(e.x,e.y,e.z,3,false);sfx('boom');hurtTrain(e.d.dmg,c);
 for(const o of G.enemies)if(o!==e&&!o.dead&&Math.hypot(o.x-e.x,o.z-e.z)<3)hurtEnemy(o,30);e.dead=true;e.remove=true}
function hurtEnemy(e,dmg,silent,src){if(e.dead||e.state==='burrow'||e.state==='dying')return;e.hp-=dmg;
 if(!silent){e.flashT=.07;if(dmg>=10)popNum(e.x,e.y+(e.d.boss?5:2*e.d.sc),e.z,Math.round(dmg),dmg>=60?'big':'');else{e.acc+=dmg;if(e.accT<=0)e.accT=.35}}else{e.acc+=dmg;if(e.accT<=0)e.accT=.45}
 if(!e.hpb&&!e.d.boss){const b=new THREE.Group(),bg=new THREE.Mesh(HPB.bg,HPB.mb),fg=new THREE.Mesh(HPB.fg,HPB.mf);fg.position.x=-.5;fg.position.z=.001;bg.renderOrder=fg.renderOrder=10;b.add(bg,fg);b.fg=fg;scene.add(b);e.hpb=b}
 if(e.hpb)e.hpb.fg.scale.x=Math.max(.001,e.hp/e.max);
 if(e.hp<=0)killEnemy(e,src)}
function killEnemy(e){e.dead=true;e.state='dying';e.dieT=0;e.vy=8;const c=G.cars[0];const dx=e.x-c.cx,dz=e.z-c.cz,l=Math.hypot(dx,dz)||1;e.vx=dx/l*5;e.vz=dz/l*5;
 if(e.hpb){scene.remove(e.hpb);e.hpb=null}for(const mm of e.m.meshes)mm.material=mm.userData.mat;
 G.kills++;sfx('pop',.03);dust(e.x,e.y,e.z,e.d.boss?30:6,e.type==='bat'?'#8a6ab8':'#c9b08a',e.d.boss?6:2.5);sparks(e.x,e.y+1,e.z,6,'#ffe08a');
 const gold=e.d.gold;const n=Math.min(e.d.boss?20:6,Math.max(1,Math.round(gold/5)));
 for(let k=0;k<n;k++){const a=R(0,TAU);PC.emit(e.x,e.y+1,e.z,Math.cos(a)*R(1,3),R(6,9),Math.sin(a)*R(1,3),9,.32,.32,'#ffffff',{home:locoTop,val:gold/n,spin:R(6,12)})}
 if(e.d.boss){G.bossKilled=1;G.boss=null;showBoss(false);explosion(e.x,e.y+3,e.z,5,true);sfx('boom');banner('O Golem caiu!','O caminho até o fim da linha está livre')}}
function collectCoin(v){G.gold+=v;G.goldTotal+=v;sfx('coin',.045);bumpGold()}

/* ---------- dano no carrinho ---------- */
function hurtTrain(dmg,c){if(G.state!=='play')return;dmg=Math.round(dmg);G.hp-=dmg;c=c||G.cars[0];c.flash=.09;popNum(c.cx,c.cy+2.2,c.cz,'-'+dmg,'bad');sfx('hit',.06);G.hitT=.35;
 if(G.hp<=0){G.hp=0;trainDestroyed()}}

/* ---------- torres ---------- */
const _tw=new THREE.Vector3(),_mw=new THREE.Vector3(),_tg=new THREE.Vector3();
function findTarget(x,z,range,type){let best=null,bs=1e9;for(const e of G.enemies){if(e.dead||e.state==='burrow'||e.state==='flee')continue;if(type==='can'&&e.d.fly)continue;
 const d=Math.hypot(e.x-x,e.z-z);if(d>range)continue;const sc=d-(e.state==='att'?7:0)-(e.type==='bomber'?5:0)-(e.d.boss?3:0);if(sc<bs){bs=sc;best=e}}return best}
function updTurrets(dt){let flame=0;
 for(const sl of G.slots){const t=sl.tur;if(!t)continue;const T=TTYPES[t.type],L=T.lv[t.lvl-1],md=t.model;
  sl.anchor.getWorldPosition(_tw);
  t.retT-=dt;const tg=t.target;if(t.retT<=0||!tg||tg.dead||tg.state==='flee'||tg.state==='burrow'||Math.hypot(tg.x-_tw.x,tg.z-_tw.z)>L.range+1){t.retT=.2;t.target=G.state==='play'?findTarget(_tw.x,_tw.z,L.range,t.type):null}
  const e=t.target;let aligned=false;
  if(e){const ty=e.y+(e.d.fly?0:.8*e.d.sc*(e.d.boss?3:1));const want=Math.atan2(-(e.z-_tw.z),e.x-_tw.x);const df=angDiff(t.yawW,want);t.yawW+=df*damp(t.type==='can'?7:14,dt);aligned=Math.abs(df)<.25;_tg.set(e.x,ty,e.z)}
  else t.yawW+=dt*.4*(t.type==='tes'?1:0);
  md.head.rotation.y=t.yawW-sl.car.yaw;
  t.cd-=dt;t.rec=Math.max(0,t.rec-dt*6);md.head.position.x=-t.rec*.12*Math.cos(md.head.rotation.y);md.head.position.z=t.rec*.12*Math.sin(md.head.rotation.y);
  if(md.spin){t.spin=Math.max(0,t.spin-dt*3);md.spin.rotation.x+=dt*t.spin*30}
  if(md.orb){const p=.9+Math.sin(G.clock*6+_tw.x)*.12+(t.cd>1/L.rate-.15?.6:0);md.orb.scale.setScalar(p)}
  if(!e||G.state!=='play')continue;
  md.muz.getWorldPosition(_mw);
  if(t.type==='gat'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.spin=1;t.rec=.4;_v2.copy(_tg).add(_v.set(R(-.25,.25),R(-.2,.2),R(-.25,.25)));BM.add(_mw,_v2,.09,.07,'#ffe27a');
   PF.emit(_mw.x,_mw.y,_mw.z,0,0,0,.05,.32,.1,'#fff1a0');hurtEnemy(e,L.dmg);sparks(_v2.x,_v2.y,_v2.z,2);sfx('gun',.045)}
  if(t.type==='can'&&aligned&&t.cd<=0){t.cd=1/L.rate;t.rec=1;const T2=.32+Math.hypot(e.x-_mw.x,e.z-_mw.z)/40;const px=e.x+e.vx*T2,pz=e.z+e.vz*T2;
   const m=mesh(EG.shell);scene.add(m);G.proj.push({kind:'shell',m,x0:_mw.x,y0:_mw.y,z0:_mw.z,x1:px,y1:heightAt(px,pz),z1:pz,t:0,T:T2,h:1.2+T2*2,dmg:L.dmg,splash:L.splash});
   for(let k=0;k<5;k++)PL.emit(_mw.x,_mw.y,_mw.z,R(-1,1),R(.5,1.5),R(-1,1),R(.4,.7),.25,.6,'#d8d2c8',{drag:3});PF.emit(_mw.x,_mw.y,_mw.z,0,0,0,.08,.6,.2,'#ffd06a');sfx('cannon',.08)}
  if(t.type==='tes'&&t.cd<=0){t.cd=1/L.rate;const hit=[e];let last=e;for(let k=1;k<L.chain;k++){let nb=null,nd=5.5;for(const o of G.enemies){if(o.dead||hit.includes(o)||o.state==='burrow'||o.state==='flee')continue;const d=Math.hypot(o.x-last.x,o.z-last.z);if(d<nd){nd=d;nb=o}}if(!nb)break;hit.push(nb);last=nb}
   let a=_mw.clone();hit.forEach((h,k)=>{const b=V3(h.x,h.y+(h.d.fly?0:.9*h.d.sc*(h.d.boss?3:1)),h.z);bolt(a,b);hurtEnemy(h,L.dmg*Math.pow(.85,k));h.stun=Math.max(h.stun,.25);sparks(b.x,b.y,b.z,4,'#9ff8ff');a=b});sfx('zap',.06)}
  if(t.type==='fla'&&aligned){flame++;const dx=Math.cos(t.yawW),dz=-Math.sin(t.yawW);
   for(const o of G.enemies){if(o.dead||o.state==='burrow'||o.state==='flee')continue;const ex=o.x-_tw.x,ez=o.z-_tw.z,d=Math.hypot(ex,ez);if(d>L.range||d<.1)continue;if((ex*dx+ez*dz)/d<.86)continue;hurtEnemy(o,L.dmg*dt,true);o.burn=L.burn;o.burnT=2}
   for(let k=0;k<3;k++){const sp=R(9,13)*L.range/8,a=R(-.22,.22);const vx=(dx*Math.cos(a)-dz*Math.sin(a))*sp,vz=(dz*Math.cos(a)+dx*Math.sin(a))*sp;
    PF.emit(_mw.x,_mw.y,_mw.z,vx+sl.car.fx*G.v,R(-.5,1.5),vz+sl.car.fz*G.v,R(.45,.62),R(.15,.25),R(.5,.8),pick(['#ff6a2a','#ffa53a','#ffd04a','#ff8a3a']),{drag:2.4,grav:-2})}}
 }
 if(AU.flameG)AU.flameG.gain.value=lerp(AU.flameG.gain.value,flame?Math.min(.35,.18+flame*.06):0,.2)}
function bolt(a,b){const n=7;let p=a.clone();for(let i=1;i<=n;i++){const q=a.clone().lerp(b,i/n);if(i<n)q.add(_v.set(R(-.4,.4),R(-.4,.4),R(-.4,.4)));BM.add(p,q,.11,.14,'#aaf6ff');BM.add(p,q,.04,.14,'#ffffff');p=q}}

/* ---------- projéteis ---------- */
function updProj(dt){for(let i=G.proj.length-1;i>=0;i--){const p=G.proj[i];p.t+=dt;const f=Math.min(1,p.t/p.T);
 const x=lerp(p.x0,p.x1,f),z=lerp(p.z0,p.z1,f),y=lerp(p.y0,p.y1,f)+4*p.h*f*(1-f);p.m.position.set(x,y,z);p.m.rotation.x+=dt*8;p.m.rotation.z+=dt*5;
 if(p.kind==='dyn'&&Math.random()<.6)PF.emit(x,y,z,R(-.5,.5),R(0,1),R(-.5,.5),.25,.12,0,pick(['#ffcf4a','#ff8a3a']),{grav:4});
 if(p.kind==='shell'&&Math.random()<.5)PL.emit(x,y,z,0,0,0,.35,.14,.3,'#cfc8be');
 if(f>=1){scene.remove(p.m);G.proj.splice(i,1);land(p)}}}
function land(p){const x=p.x1,z=p.z1,y=p.y1;
 if(p.kind==='shell'){explosion(x,y,z,p.splash,false);sfx('boom',.07);for(const e of G.enemies){if(e.dead||e.d.fly||e.state==='burrow')continue;const d=Math.hypot(e.x-x,e.z-z);if(d<p.splash+e.d.r)hurtEnemy(e,p.dmg*(1-.5*Math.min(1,d/p.splash)))}}
 else if(p.kind==='dyn'){explosion(x,y,z,4.5,true);sfx('boom');const R2=4.8;for(const e of G.enemies){if(e.dead||e.state==='burrow'||e.state==='flee')continue;const d=Math.hypot(e.x-x,e.z-z);if(d>R2+e.d.r)continue;
   hurtEnemy(e,dynDmg()*(1-.45*Math.min(1,d/R2)));if(!e.dead&&!e.d.boss){const l=d||1;e.state='air';e.kx=(e.x-x)/l*7;e.kz=(e.z-z)/l*7;e.vy=9;e.y+=.1}}}
 else{let best=null,bdist=p.kind==='boulder'?3.2:2.4;for(const c of G.cars){const d=Math.hypot(c.cx-x,c.cz-z);if(d<bdist){bdist=d;best=c}}
  if(best){hurtTrain(p.dmg,best);sparks(x,y,z,6,'#fff1c0')}dust(x,y-.5,z,p.kind==='boulder'?10:4,'#9a948a',p.kind==='boulder'?4:2);if(p.kind==='boulder'){fxRing(x,y-.8,z,3,'#ffffff',.4);sfx('slam',.2)}}}
function throwDyn(px,pz){if(G.state!=='play'||G.dyn<1){if(G.state==='play')sfx('deny',.2);return}
 const L=locoTop();let dx=px-L.x,dz=pz-L.z,d=Math.hypot(dx,dz);if(d>DYN_RANGE){px=L.x+dx/d*DYN_RANGE;pz=L.z+dz/d*DYN_RANGE;d=DYN_RANGE}
 G.dyn--;const T=.5+d/42,m=mesh(EG.dyn);scene.add(m);G.proj.push({kind:'dyn',m,x0:L.x,y0:L.y,z0:L.z,x1:px,y1:heightAt(px,pz)+.1,z1:pz,t:0,T,h:2.5+d*.12});sfx('throw')}

/* ---------- ondas ---------- */
function updWaves(dt){const wv=WAVES[G.ns];if(!wv)return;const a=W.st[G.ns-1],b=W.st[G.ns];const f=(G.s-a)/(b-a);if(G.s>b-28)return;
 wv.ev.forEach((ev,k)=>{if(!G.evFired[k]&&f>=ev[0]){G.evFired[k]=1;const side=Math.random()<.5?-1:1;
  if(ev[1]==='golem'){banner('Algo enorme se aproxima…','Golem de Cristal');spawnEnemy('golem',{side:stationSide(G.s)});return}
  if(ev[1]==='brute'||ev[1]==='bomber')warn(ETYPES[ev[1]].name+(ev[2]>1?'s':'')+' à vista!');
  for(let i=0;i<ev[2];i++)spawnEnemy(ev[1],{side,ds:R(-4,4)})}});
 G.spawnT-=dt;if(G.spawnT<=0){const r=lerp(wv.r0,wv.r1,f);let t=pickW(wv.mix);const n=t==='goblin'?2+(Math.random()*(1+G.ns*.5)|0):t==='bat'?3+(Math.random()*3|0):1;
  const side=Math.random()<.5?-1:1,behind=t==='bat'&&Math.random()<.4;for(let i=0;i<n;i++)spawnEnemy(t,{side,behind,ds:R(-3,3)});G.spawnT=n/r*R(.7,1.3)}}
function pickW(mix){let s=0;for(const k in mix)s+=mix[k];let r=Math.random()*s;for(const k in mix){r-=mix[k];if(r<=0)return k}return'goblin'}

/* ---------- carrinho em movimento ---------- */
function updTrain(dt){
 if(G.state==='play'){const target=W.st[G.ns],rem=target-G.s;const vStop=Math.sqrt(2*2.3*Math.max(0,rem));const vT=Math.min(G.vMax,vStop);
  G.v+=clamp(vT-G.v,-4*dt,1.4*dt);G.s=Math.min(target,G.s+G.v*dt);if(rem<.06&&G.v<.3){G.s=target;G.v=0;arrive()}
  if(G.dyn<dynMax()){G.dynCd+=dt;if(G.dynCd>=DYN_RECH){G.dynCd=0;G.dyn++}}}
 else if(G.state!=='over')G.v=Math.max(0,G.v-6*dt);
 G.dist+=G.v*dt;G.clack+=G.v*dt;if(G.clack>3.4){G.clack=0;if(G.v>1)sfx('clack')}
 G.smokeT-=dt;if(G.smokeT<=0&&G.cars[0]&&G.state!=='over'){G.smokeT=G.v>.5?.06:.22;G.cars[0].chim.getWorldPosition(_v);PL.emit(_v.x,_v.y,_v.z,R(-.3,.3)-G.cars[0].fx*G.v*.4,R(1.5,2.6),R(-.3,.3)-G.cars[0].fz*G.v*.4,R(1,1.6),R(.2,.3),R(.8,1.2),pick(['#f2efe9','#dcd7cf','#c8c2b8']),{drag:1.2,grav:-.6})}
 placeTrain(dt)}

/* ---------- estações ---------- */
function snapshot(){return{ns:G.ns,gold:Math.round(G.gold),hp:G.hp,armor:G.armor,dynLv:G.dynLv,wagons:G.wagons,turrets:G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl]:null),kills:G.kills,time:G.time,goldTotal:Math.round(G.goldTotal)}}
function saveCP(){G.cp=snapshot();try{localStorage.setItem('fimdalinha.v1',JSON.stringify(G.cp))}catch(e){}}
function loadSave(){try{return JSON.parse(localStorage.getItem('fimdalinha.v1'))}catch(e){return null}}
function clearWorld(){for(const e of G.enemies){scene.remove(e.m.root);if(e.hpb)scene.remove(e.hpb)}G.enemies=[];for(const p of G.proj)scene.remove(p.m);G.proj=[];G.boss=null;showBoss(false);PF.p.length=0;PL.p.length=0;BM.b.length=0}
function startFrom(cp){clearWorld();
 if(!cp)cp={ns:0,gold:150,hp:null,armor:0,dynLv:0,wagons:1,turrets:[null,['gat',1],null],kills:0,time:0,goldTotal:0};
 Object.assign(G,{ns:cp.ns,gold:cp.gold,armor:cp.armor,dynLv:cp.dynLv,wagons:cp.wagons,kills:cp.kills,time:cp.time,goldTotal:cp.goldTotal,v:0,seen:{},evFired:[]});
 for(let w=1;w<=cp.ns;w++)for(const t in WAVES[w].mix)G.seen[t]=1;
 G.s=W.st[cp.ns];rebuildTrain(cp.turrets);G.hp=cp.hp??hpMax();G.dyn=dynMax();G.dynCd=0;G.cp=cp;
 G.focus.copy(trainCenter());G.state='station';openShop(cp.ns,0,true);hud(true)}
function trainCenter(){const p=tpos(G.s-trainLen()/2,{});return V3(p.x,p.y,p.z)}
function arrive(){const i=G.ns;
 if(i===W.st.length-1){victory();return}
 G.state='station';for(const e of G.enemies){if(!e.dead){e.state='flee';e.fleeT=0;if(e.hpb){scene.remove(e.hpb);e.hpb=null}if(e.m.mound){e.m.mound.visible=false;e.m.body.visible=true}}}
 for(const p of G.proj)scene.remove(p.m);G.proj=[];if(G.boss){G.boss=null;showBoss(false)}
 const bonus=30+15*i;G.gold+=bonus;G.goldTotal+=bonus;const rep=Math.min(hpMax()-G.hp,Math.round(hpMax()*.15));G.hp+=rep;G.dyn=dynMax();
 sfx('bell');setTimeout(()=>{if(G.state==='station')openShop(i,bonus,false,rep)},900)}
function depart(){if(G.state!=='station')return;closeShop();saveCP();G.ns++;G.state='play';G.evFired=[];G.spawnT=2.5;G.sel=-1;
 sfx('whistle');banner('Onda '+(G.ns)+' de 6','Rumo a '+W.names[G.ns])}
function trainDestroyed(){G.state='over';G.overT=0;for(const c of G.cars){setTimeout(()=>{explosion(c.cx,c.cy,c.cz,3.5,true);sfx('boom')},c.k*260)}
 setTimeout(()=>showOver(),1700)}
function victory(){G.state='win';for(const e of G.enemies)if(!e.dead){e.state='flee';e.fleeT=0}sfx('bell');setTimeout(()=>sfx('whistle'),700);G.fwT=0;
 try{localStorage.removeItem('fimdalinha.v1')}catch(e){}setTimeout(showWin,2200)}

/* ---------- câmera e luz ---------- */
const CAMDIR=new THREE.Vector3(-Math.cos(38*Math.PI/180)*Math.SQRT1_2,Math.sin(38*Math.PI/180),Math.cos(38*Math.PI/180)*Math.SQRT1_2);
const SUNOFF=new THREE.Vector3(-18,42,-26);
const BIO={p:{fog:'#9fd3ec',sky:'#d0ecff',gnd:'#5d7a44',hi:.56,sun:'#fff0d6',si:.72},c:{fog:'#f0be86',sky:'#ffe1b8',gnd:'#8a4f33',hi:.56,sun:'#ffd8a6',si:.78},m:{fog:'#352d58',sky:'#a8a2f0',gnd:'#3a3050',hi:.78,sun:'#d4ceff',si:.42}};
const _cf=new THREE.Color(),_ca=new THREE.Color(),_cb=new THREE.Color();
function mixBio(key,b,out){out.set(0,0,0);for(const k of['p','c','m']){_ca.set(BIO[k][key]);out.r+=_ca.r*b[k];out.g+=_ca.g*b[k];out.b+=_ca.b*b[k]}return out}
function updCamera(dt){let tgt;
 if(G.state==='title'){G.camS+=dt*2.2;const s=W.st[0]+((G.camS%140));const p=tpos(s,{});tgt=V3(p.x,p.y,p.z);G.zoomT=1.05;if(G.camS%140<dt*2.3)G.focus.copy(tgt)}
 else if(G.state==='station'){tgt=trainCenter();G.zoomT=1.32;const sh=$('shop');if(!sh.classList.contains('hidden')){const r=sh.getBoundingClientRect(),vw=(camera.right-camera.left)/camera.zoom,vh=(camera.top-camera.bottom)/camera.zoom;
  _v.set(1,0,0).applyQuaternion(camera.quaternion);_v2.set(0,1,0).applyQuaternion(camera.quaternion);
  if(r.width>innerWidth*.8){const f=r.height/innerHeight;tgt.addScaledVector(_v2,-f/2*vh)}else{const f=r.width/innerWidth;tgt.addScaledVector(_v,f/2*vw)}}}
 else if(G.state==='win'){const p=tpos(W.st[6]-4,{});tgt=V3(p.x,p.y,p.z);G.zoomT=1.1}
 else{const c=G.cars[0];tgt=V3(c.cx+c.fx*5.5,c.cy,c.cz+c.fz*5.5);G.zoomT=1}
 G.focus.lerp(tgt,damp(G.state==='play'?5:2.5,dt));
 G.zoom=lerp(G.zoom,G.zoomT*G.userZoom,damp(3,dt));if(Math.abs(camera.zoom-G.zoom)>1e-4){camera.zoom=G.zoom;camera.updateProjectionMatrix()}
 camera.position.copy(G.focus).addScaledVector(CAMDIR,120);camera.lookAt(G.focus);
 sun.position.copy(G.focus).add(SUNOFF);sun.target.position.copy(G.focus);sun.target.updateMatrixWorld();
 const fs=nearIdx(G.focus.x,G.focus.z,G._fi??-1)*TDS;G._fi=Math.round(fs/TDS);G.focusS=fs;const b=bioAt(fs);
 mixBio('fog',b,_cf);scene.background.copy(_cf);scene.fog.color.copy(_cf);mixBio('sky',b,hemi.color);mixBio('gnd',b,hemi.groundColor);mixBio('sun',b,sun.color);
 hemi.intensity=BIO.p.hi*b.p+BIO.c.hi*b.c+BIO.m.hi*b.m;sun.intensity=BIO.p.si*b.p+BIO.c.si*b.c+BIO.m.si*b.m;
 if(spot){spot.intensity=b.m*2.2;spot.visible=b.m>.05}
 for(const ch of W.chunks)ch.g.visible=ch.sB>fs-75&&ch.sA<fs+95}
/* ================= interface ================= */
const ICON={
 gat:'<svg viewBox="0 0 24 24"><rect x="2.5" y="8" width="10" height="8" rx="2" fill="#7f9c46" stroke="#2b2e35" stroke-width="1.2"/><g fill="#2b2e35"><rect x="12" y="8.6" width="10" height="1.8" rx=".9"/><rect x="12" y="11.1" width="10" height="1.8" rx=".9"/><rect x="12" y="13.6" width="10" height="1.8" rx=".9"/></g><rect x="4" y="16" width="7" height="4" fill="#4c525c"/></svg>',
 can:'<svg viewBox="0 0 24 24"><rect x="10" y="8.5" width="12" height="5.5" rx="1.5" fill="#3b4049" stroke="#1a1418" stroke-width="1"/><rect x="20" y="8" width="2.5" height="6.5" fill="#f0b93a"/><circle cx="9" cy="12" r="6" fill="#5a606c" stroke="#1a1418" stroke-width="1.2"/><rect x="3" y="17" width="12" height="4" rx="1" fill="#4c525c"/></svg>',
 tes:'<svg viewBox="0 0 24 24"><rect x="9.5" y="9" width="5" height="10" fill="#c47a3a"/><g fill="none" stroke="#f0b93a" stroke-width="1.6"><ellipse cx="12" cy="11" rx="5" ry="1.6"/><ellipse cx="12" cy="14" rx="5" ry="1.6"/><ellipse cx="12" cy="17" rx="5" ry="1.6"/></g><circle cx="12" cy="6" r="3.6" fill="#8ff8ff" stroke="#1d6f86" stroke-width="1"/><path d="M19 2 l-3 4 h2.5 l-2.5 4" stroke="#8ff8ff" stroke-width="1.5" fill="none"/><rect x="6" y="19" width="12" height="3" fill="#4c525c"/></svg>',
 fla:'<svg viewBox="0 0 24 24"><path d="M14 4 q6 4 3 10 q-1 3 -4 3 q3 -4 -1 -7 q0 3 -2 4 q-1 -6 4 -10z" fill="#ffa53a" stroke="#c8423a" stroke-width="1"/><rect x="3" y="12" width="9" height="7" rx="2" fill="#c8423a" stroke="#5a1a12" stroke-width="1"/><rect x="11" y="14" width="5" height="2.5" fill="#2b2e35"/><rect x="3" y="19" width="10" height="3" fill="#4c525c"/></svg>'};
const SND_ON='<svg viewBox="0 0 24 24" fill="#fff3dc"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="#fff3dc" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const SND_OFF='<svg viewBox="0 0 24 24" fill="#fff3dc"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 9l6 6M22 9l-6 6" stroke="#fff3dc" stroke-width="2" stroke-linecap="round"/></svg>';
function statLines(type,lvl){const L=TTYPES[type].lv[lvl-1];
 if(type==='gat')return[['Dano/s',Math.round(L.dmg*L.rate)],['Alcance',L.range]];
 if(type==='can')return[['Dano',L.dmg+' em área'],['Alcance',L.range]];
 if(type==='tes')return[['Dano',L.dmg+' × '+L.chain+' alvos'],['Alcance',L.range]];
 return[['Dano/s',L.dmg+' + queima'],['Alcance',L.range]]}
function hud(on){$('hud').classList.toggle('hidden',!on);
 if(on){const rl=$('routeLine');rl.querySelectorAll('.rdot').forEach(d=>d.remove());W.st.forEach((s,i)=>{const d=document.createElement('i');d.className='rdot'+(i===W.st.length-1?' end':'');d.style.left=(s/TL*100)+'%';d.dataset.i=i;rl.appendChild(d)})}}
let _goldShown=-1,_hpShown=-1;
function hudUpdate(){
 const g=Math.floor(G.gold);if(g!==_goldShown){_goldShown=g;$('gold').textContent=g}
 const mx=hpMax(),f=G.hp/mx;if(G.hp!==_hpShown){_hpShown=G.hp;$('hpFill').style.width=(f*100)+'%';$('hpFill').style.background=f>.5?'linear-gradient(180deg,#8ee26f,#4fae3c)':f>.25?'linear-gradient(180deg,#ffd45a,#e0a02a)':'linear-gradient(180deg,#ff7a5a,#c8382c)';$('hpTxt').textContent=Math.ceil(G.hp)+' / '+mx}
 if(G.hitT>0){G.hitT-=1/60;$('hpBox').classList.add('hit')}else $('hpBox').classList.remove('hit');
 $('routeFill').style.width=(G.s/TL*100)+'%';$('routeTrain').style.left=(G.s/TL*100)+'%';
 document.querySelectorAll('.rdot').forEach(d=>d.classList.toggle('done',W.st[d.dataset.i]<=G.s+.5));
 const lbl=G.state==='station'?`<b>${W.names[G.ns]}</b> · parado na estação`:G.state==='play'?`<b>Onda ${G.ns}/6</b> · rumo a ${W.names[G.ns]} · ${Math.max(0,Math.round(W.st[G.ns]-G.s))} m`:'';
 if($('routeLbl')._l!==lbl){$('routeLbl')._l=lbl;$('routeLbl').innerHTML=lbl}
 const mxd=dynMax();const pips=$('dynPips');if(pips.children.length!==mxd){pips.innerHTML='<i></i>'.repeat(mxd)}
 [...pips.children].forEach((p,i)=>p.classList.toggle('on',i<G.dyn));$('bDyn').style.setProperty('--cd',(G.dyn>=mxd?360:G.dynCd/DYN_RECH*360)+'deg');$('bDyn').classList.toggle('empty',G.dyn<1);
 $('bDyn').style.visibility=G.state==='play'?'visible':'hidden';$('dynHint').style.visibility=G.state==='play'&&G.time<60?'visible':'hidden';
 if(G.boss)$('bossFill').style.width=Math.max(0,G.boss.hp/G.boss.max*100)+'%'}
function bumpGold(){const e=$('goldTxt');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
let _banT=0;function banner(t,s){const b=$('banner');b.querySelector('.t').textContent=t;b.querySelector('.s').textContent=s||'';b.classList.add('on');clearTimeout(_banT);_banT=setTimeout(()=>b.classList.remove('on'),2600)}
let _wT=0;function warn(t){const w=$('warn');w.textContent=t;w.classList.add('on');clearTimeout(_wT);_wT=setTimeout(()=>w.classList.remove('on'),2000)}
let _iT=0;function introEnemy(t){const d=ETYPES[t];if(d.boss)return;const c=$('intro');c.querySelector('.disp').textContent=d.name;c.querySelector('p').textContent=d.desc;c.classList.add('on');clearTimeout(_iT);_iT=setTimeout(()=>c.classList.remove('on'),4200)}
function showBoss(on){$('bossBar').classList.toggle('hidden',!on)}

/* ---------- loja ---------- */
let shopInfo={};
function openShop(i,bonus,fresh,rep){document.body.classList.add('shopping');shopInfo={i,bonus,fresh,rep};if(G.sel<0||G.sel>=G.slots.length){const e=G.slots.findIndex(s=>!s.tur);G.sel=e>=0?e:0}
 $('shop').classList.remove('hidden');renderShop()}
function closeShop(){document.body.classList.remove('shopping');$('shop').classList.add('hidden');G.sel=-1}
function renderShop(){const i=G.ns,gold=Math.floor(G.gold),sh=$('shop');const last=i>=W.st.length-1;
 const tip=TIPS[Math.min(i,TIPS.length-1)];
 const cars=G.cars.map((c,k)=>`<div class="car"><span>${k?'Vagão '+k:'Locomotiva'}</span><div class="slots">${c.slots.map(s=>{const idx=G.slots.indexOf(s),t=s.tur;
   return`<button class="slot${idx===G.sel?' on':''}" data-a="sel" data-i="${idx}" aria-label="Lugar ${idx+1}">${t?ICON[t.type]+`<span class="pips">${'<i></i>'.repeat(t.lvl)}</span>`:'+'}</button>`}).join('')}</div></div>`).join('')
  +(G.wagons<3?`<button class="car add" data-a="wagon" ${gold<WAGON_COST[G.wagons-1]?'disabled':''}>+ Vagão<span style="font-size:11px;color:var(--dim)">+90 vida, 2 lugares</span><b><span class="coin"></span> ${WAGON_COST[G.wagons-1]}</b></button>`:'');
 const sl=G.slots[G.sel];let det='';
 if(sl&&!sl.tur){det=`<div class="sec-t">Escolha uma torre para este lugar</div><div class="cards">${Object.keys(TTYPES).map(k=>{const T=TTYPES[k];const sts=statLines(k,1).map(x=>x.join(' ')).join(' · ');
   return`<button class="card" data-a="buy" data-t="${k}" ${gold<T.cost?'disabled':''}><div class="top">${ICON[k]}<span class="nm">${T.name}</span></div><p>${T.desc}</p><span class="st">${sts}</span><span class="pr"><span class="coin"></span> ${T.cost}</span></button>`}).join('')}</div>`}
 else if(sl){const t=sl.tur,T=TTYPES[t.type],cur=statLines(t.type,t.lvl),nx=t.lvl<3?statLines(t.type,t.lvl+1):null,uc=t.lvl<3?upCost(t.type,t.lvl):0,refund=Math.round(sellValue(t));
  det=`<div class="sec-t">Torre selecionada</div><div class="tdet"><div class="top">${ICON[t.type]}<div><div class="nm">${T.name}</div><div class="lv">Nível ${t.lvl} de 3</div></div></div>
   <dl class="stats">${cur.map((c,k)=>`<dt>${c[0]}</dt><dd>${c[1]}${nx&&nx[k][1]!==c[1]?` <span class="up">→ ${nx[k][1]}</span>`:''}</dd>`).join('')}</dl>
   <div class="row2">${t.lvl<3?`<button class="btn" data-a="up" ${gold<uc?'disabled':''}>Melhorar <span class="coin"></span> ${uc}</button>`:'<button class="btn" disabled>Nível máximo</button>'}<button class="btn sec" data-a="sell">Vender +${refund}</button></div></div>`}
 const repC=Math.ceil((hpMax()-G.hp)*.6);
 const serv=`<div class="sec-t">Oficina</div><div class="serv">
  <button class="sv" data-a="rep" ${repC<=0||gold<Math.min(repC,1)?'disabled':''}><span class="nm">Consertar</span><small>${repC>0?'Vida cheia':'Já está inteiro'}</small><b>${repC>0?`<span class="coin"></span> ${Math.min(repC,gold)>=repC?repC:repC}`:'—'}</b></button>
  <button class="sv" data-a="armor" ${G.armor>=3||gold<ARMOR_COST[G.armor]?'disabled':''}><span class="nm">Blindagem</span><small>+45 vida máx.<br>Nv ${G.armor}/3</small><b>${G.armor<3?`<span class="coin"></span> ${ARMOR_COST[G.armor]}`:'Máx.'}</b></button>
  <button class="sv" data-a="dyn" ${G.dynLv>=2||gold<DYN_COST[G.dynLv]?'disabled':''}><span class="nm">Dinamite</span><small>+1 carga, +30% dano<br>Nv ${G.dynLv}/2</small><b>${G.dynLv<2?`<span class="coin"></span> ${DYN_COST[G.dynLv]}`:'Máx.'}</b></button></div>`;
 const info=shopInfo.bonus?`<div class="bonus">Onda ${i} vencida! +${shopInfo.bonus} de ouro${shopInfo.rep>0?` · o mecânico remendou +${shopInfo.rep} de vida`:''}</div>`:'';
 sh.innerHTML=`<div class="sh-head"><div><small>${i===0?'Ponto de partida':'Estação '+i+' de 6'}</small><h2>${W.names[i]}</h2></div><div class="sh-gold"><span class="coin"></span> ${gold}</div></div>
  <div class="sh-body">${info}<div class="tip"><span class="face"></span><span><b>Mecânico:</b> ${tip}</span></div>
  <div class="sec-t">Seu carrinho · toque num lugar</div><div class="train">${cars}</div>${det}${serv}</div>
  <div class="sh-foot"><button class="btn" data-a="go">Partir para ${W.names[i+1]||''} ▶</button></div>`}
function sellValue(t){let v=TTYPES[t.type].cost;for(let l=1;l<t.lvl;l++)v+=upCost(t.type,l);return v*.6}
function spend(c){if(G.gold<c){sfx('deny');return false}G.gold-=c;sfx('buy');return true}
function shopClick(ev){const b=ev.target.closest('[data-a]');if(!b||b.disabled)return;auInit();const a=b.dataset.a;const sl=G.slots[G.sel];
 if(a==='sel'){G.sel=+b.dataset.i;sfx('click')}
 else if(a==='buy'){const t=b.dataset.t;if(sl&&!sl.tur&&spend(TTYPES[t].cost)){setTurret(sl,t,1);popTurret(sl)}}
 else if(a==='up'){if(sl&&sl.tur&&sl.tur.lvl<3&&spend(upCost(sl.tur.type,sl.tur.lvl))){setTurret(sl,sl.tur.type,sl.tur.lvl+1);popTurret(sl)}}
 else if(a==='sell'){if(sl&&sl.tur){G.gold+=sellValue(sl.tur);setTurret(sl,null);sfx('coin')}}
 else if(a==='wagon'){if(G.wagons<3&&spend(WAGON_COST[G.wagons-1])){const ts=G.slots.map(s=>s.tur?[s.tur.type,s.tur.lvl]:null);G.wagons++;G.hp+=90;rebuildTrain(ts);G.sel=G.slots.length-2;dust(G.cars[G.cars.length-1].cx,G.cars[G.cars.length-1].cy,G.cars[G.cars.length-1].cz,10)}}
 else if(a==='rep'){const c=Math.ceil((hpMax()-G.hp)*.6);if(c>0&&spend(c)){G.hp=hpMax();sparks(G.cars[0].cx,G.cars[0].cy+1,G.cars[0].cz,10,'#bff0a8')}}
 else if(a==='armor'){if(G.armor<3&&spend(ARMOR_COST[G.armor])){G.armor++;G.hp+=45}}
 else if(a==='dyn'){if(G.dynLv<2&&spend(DYN_COST[G.dynLv])){G.dynLv++;G.dyn=dynMax()}}
 else if(a==='go'){depart();return}
 renderShop()}
function popTurret(sl){sl.anchor.getWorldPosition(_v);sparks(_v.x,_v.y+.6,_v.z,12,'#ffe08a');sl.tur.model.g.scale.setScalar(.2);sl.tur.pop=0}

/* ---------- telas ---------- */
function showTitle(){G.state='title';hud(false);['pause','over','win'].forEach(i=>$(i).classList.add('hidden'));closeShop();$('title').classList.remove('hidden');
 const sv=loadSave();const bc=$('bCont');if(sv&&sv.ns>0){bc.classList.remove('hidden');bc.textContent='Continuar em '+W.names[sv.ns]}else bc.classList.add('hidden');
 clearWorld();G.wagons=1;G.ns=0;G.s=W.st[0];rebuildTrain([null,['gat',1],null]);G.focus.copy(trainCenter())}
function showOver(){const cp=G.cp;$('overTxt').textContent=`Você chegou a ${Math.round(G.s/TL*100)}% do caminho e derrotou ${G.kills} inimigos.`;$('bRetry').textContent='Tentar de novo em '+W.names[cp?cp.ns:0];$('over').classList.remove('hidden')}
function showWin(){const m=Math.floor(G.time/60),s=Math.floor(G.time%60);$('winStats').innerHTML=`<div><b>${G.kills}</b><small>inimigos</small></div><div><b>${Math.round(G.goldTotal)}</b><small>ouro ganho</small></div><div><b>${m}:${String(s).padStart(2,'0')}</b><small>de viagem</small></div>`;$('win').classList.remove('hidden');hud(false)}
function togglePause(){if(G.state!=='play'&&G.state!=='station')return;G.paused=!G.paused;$('pause').classList.toggle('hidden',!G.paused)}

/* ---------- entrada ---------- */
const ray=new THREE.Raycaster(),_ndc=new THREE.Vector2();
function groundPick(cx,cy){_ndc.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(_ndc,camera);const o=ray.ray.origin,d=ray.ray.direction;
 let h=G.cars[0]?G.cars[0].cy:0,x=0,z=0;for(let k=0;k<5;k++){const t=(h-o.y)/d.y;x=o.x+d.x*t;z=o.z+d.z*t;h=heightAt(x,z)}return{x,y:h,z}}
function bindInput(){
 const cv=renderer.domElement;
 cv.addEventListener('pointerdown',e=>{auInit();if(G.paused)return;if(G.state==='play'){const p=groundPick(e.clientX,e.clientY);throwDyn(p.x,p.z)}});
 cv.addEventListener('pointermove',e=>{G.mouse.x=e.clientX;G.mouse.y=e.clientY;G.mouse.in=e.pointerType==='mouse'});
 cv.addEventListener('pointerleave',()=>G.mouse.in=false);
 cv.addEventListener('wheel',e=>{e.preventDefault();G.userZoom=clamp(G.userZoom*(e.deltaY>0?.92:1.08),.72,1.45)},{passive:false});
 addEventListener('keydown',e=>{auInit();const k=e.key.toLowerCase();
  if(k===' '){e.preventDefault();if(G.state==='play'&&!G.paused){const p=groundPick(G.mouse.x,G.mouse.y);throwDyn(p.x,p.z)}}
  if(k==='escape'||k==='p')togglePause();if(k==='m')setMute(!AU.on);
  if(k==='enter'&&G.state==='station'&&!G.paused)depart();if(k==='enter'&&G.state==='title')$('bStart').click()});
 $('bDyn').addEventListener('click',()=>{auInit();if(G.state!=='play')return;let best=null,bd=1e9;const L=locoTop();for(const e of G.enemies){if(e.dead||e.state==='burrow'||e.state==='flee')continue;const d=Math.hypot(e.x-L.x,e.z-L.z)-(e.state==='att'?6:0);if(d<bd&&d<DYN_RANGE){bd=d;best=e}}
  if(best)throwDyn(best.x+best.vx*.5,best.z+best.vz*.5);else sfx('deny')});
 $('shop').addEventListener('click',shopClick);
 $('bPause').onclick=togglePause;$('bResume').onclick=togglePause;
 const quit=()=>{G.paused=false;showTitle()};$('bQuit').onclick=quit;$('bQuit2').onclick=quit;
 $('bStart').onclick=()=>{auInit();$('title').classList.add('hidden');startFrom(null);banner('Mina Velha','Prepare o carrinho para a viagem')};
 $('bCont').onclick=()=>{auInit();const sv=loadSave();$('title').classList.add('hidden');startFrom(sv)};
 $('bRetry').onclick=()=>{$('over').classList.add('hidden');startFrom(G.cp)};
 $('bAgain').onclick=()=>{$('win').classList.add('hidden');showTitle()};
 $('bMute').onclick=()=>setMute(!AU.on);
 addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.state==='play'&&!G.paused)togglePause()})}
function setMute(on){auMute(on);$('bMute').innerHTML=on?SND_ON:SND_OFF;try{localStorage.setItem('fimdalinha.mute',on?'0':'1')}catch(e){}}
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);const a=w/h,base=24;let vw,vh;if(a>=1){vh=base;vw=base*a}else{vw=base*1.08;vh=vw/a}
 camera.left=-vw/2;camera.right=vw/2;camera.top=vh/2;camera.bottom=-vh/2;camera.updateProjectionMatrix()}

/* ---------- laço ---------- */
let last=0,selRing,rangeRing,reticle;
function update(dt){G.clock+=dt;if(G.state==='play')G.time+=dt;
 updTrain(dt);if(G.state==='play')updWaves(dt);
 for(const e of G.enemies)updEnemy(e,dt);
 for(let i=G.enemies.length-1;i>=0;i--){const e=G.enemies[i];if(e.remove){scene.remove(e.m.root);if(e.hpb)scene.remove(e.hpb);if(G.boss===e){G.boss=null;showBoss(false)}G.enemies.splice(i,1)}
  else if(e.hpb){e.hpb.position.set(e.x,e.y+(e.d.fly?.8:2.1*e.d.sc*(e.type==='brute'?1.25:1)),e.z);e.hpb.quaternion.copy(camera.quaternion);e.hpb.scale.setScalar(e.type==='brute'?1.5:.9)}}
 updTurrets(dt);updProj(dt);PF.update(dt);PL.update(dt);PC.update(dt);BM.update(dt);fxUpdate(dt);updCamera(dt);
 for(const sl of G.slots)if(sl.tur&&sl.tur.pop!==undefined){sl.tur.pop+=dt*4;const k=Math.min(1,sl.tur.pop);sl.tur.model.g.scale.setScalar(k<1?.2+.8*k+Math.sin(k*Math.PI)*.3:1);if(k>=1)delete sl.tur.pop}
 // mecânicos
 for(const n of G.npcs){const near=Math.abs(n.s-G.focusS)<60;n.r.root.visible=near;if(!near)continue;const wave=(G.state==='station'&&G.ns===n.i)||(G.state==='title'&&n.i===0);
  n.r.armR.rotation.x=wave?-2.6+Math.sin(G.clock*8)*.35:Math.sin(G.clock*1.5+n.i)*.08;n.r.armR.rotation.z=wave?.3:0;n.r.body.position.y=n.r.d.hip+Math.sin(G.clock*2+n.i)*.02}
 // anéis de seleção
 const sl=G.state==='station'?G.slots[G.sel]:null;selRing.visible=rangeRing.visible=!!sl;
 if(sl){sl.anchor.getWorldPosition(_v);selRing.position.set(_v.x,_v.y+.06,_v.z);selRing.scale.setScalar(1+Math.sin(G.clock*6)*.08);
  if(sl.tur){const r=TTYPES[sl.tur.type].lv[sl.tur.lvl-1].range;rangeRing.scale.setScalar(r);rangeRing.position.set(_v.x,G.cars[0].cy-RAILY+.25,_v.z)}else rangeRing.visible=false}
 reticle.visible=G.state==='play'&&G.mouse.in&&!G.paused;
 if(reticle.visible){const p=groundPick(G.mouse.x,G.mouse.y),L=locoTop();reticle.position.set(p.x,p.y+.2,p.z);const ok=G.dyn>=1&&Math.hypot(p.x-L.x,p.z-L.z)<=DYN_RANGE;reticle.material.color.set(ok?'#fff3dc':'#ff5a4a');reticle.material.opacity=ok?.6:.4;reticle.rotation.y+=dt}
 if(spot&&G.cars[0]){const c=G.cars[0];c.lamp.getWorldPosition(_v);spot.position.copy(_v);spot.target.position.set(_v.x+c.fx*14,_v.y-2,_v.z+c.fz*14);spot.target.updateMatrixWorld()}
 if(G.state==='win'){G.fwT-=dt;if(G.fwT<=0){G.fwT=R(.25,.5);const p=tpos(W.st[6]-6+R(-8,8),{});const x=p.x+R(-6,6),z=p.z+R(-6,6),y=p.y+R(8,13),col=pick(['#ff5a4a','#ffd23f','#4fb6e0','#7cd05a','#ff8fd0','#ffffff']);
  for(let k=0;k<26;k++){const a=R(0,TAU),b=R(-1,1),sp=R(4,7);PF.emit(x,y,z,Math.cos(a)*Math.sqrt(1-b*b)*sp,b*sp,Math.sin(a)*Math.sqrt(1-b*b)*sp,R(.8,1.3),R(.16,.24),0,col,{grav:5,drag:1.6})}sfx('pop')}}
 if(G.state==='play'||G.state==='station')hudUpdate()}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,Math.max(.001,(now-last)/1000));last=now;
 if(G.state!=='loading'&&!G.paused)update(dt);
 renderer.render(scene,camera);numsUpdate(G.paused?0:dt,camera,innerWidth,innerHeight)}

/* ---------- início ---------- */
const tick=()=>new Promise(r=>setTimeout(r,16));
async function init(){
 const lf=$('loadFill'),prog=async p=>{lf.style.width=p+'%';await tick()};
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
 await prog(8);genTrack();await prog(18);buildTerrain(scene);await prog(55);buildTrack(scene);await prog(68);buildDecor(scene);await prog(82);
 enemyGeos();WHEEL=wheelGeo();buildStations(scene);
 W.stationObjs.forEach(({g,i})=>{const r=rig(EG.mech);const sd=stationSide(W.st[i]-6);r.root.position.set(1.5,.9,sd*3.3);r.root.rotation.y=sd>0?Math.PI:0;g.add(r.root);G.npcs.push({r,i,s:W.st[i]})});
 await prog(92);
 fxInit(scene);
 PF=new Parts(scene,1400,BOX(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff}));
 PL=new Parts(scene,900,ICO(.5,0),new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true}));
 PC=new Parts(scene,160,CYL(.5,.5,.18,10).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0xffc531,emissive:0x5a3a00}));
 BM=new Beams(scene,260);numsInit();
 const rg=new THREE.RingGeometry(.62,.8,32);rg.rotateX(-Math.PI/2);selRing=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0xffd04a,transparent:true,opacity:.95,depthTest:false}));selRing.renderOrder=5;scene.add(selRing);
 const rr=new THREE.RingGeometry(.97,1,64);rr.rotateX(-Math.PI/2);rangeRing=new THREE.Mesh(rr,new THREE.MeshBasicMaterial({color:0xfff3dc,transparent:true,opacity:.55,depthTest:false}));rangeRing.renderOrder=4;scene.add(rangeRing);
 const ret=new THREE.RingGeometry(4.45,4.75,48);ret.rotateX(-Math.PI/2);reticle=new THREE.Mesh(ret,new THREE.MeshBasicMaterial({color:0xfff3dc,transparent:true,opacity:.8,depthTest:false}));reticle.renderOrder=6;scene.add(reticle);
 let muted=false;try{muted=localStorage.getItem('fimdalinha.mute')==='1'}catch(e){}AU.on=!muted;$('bMute').innerHTML=AU.on?SND_ON:SND_OFF;
 bindInput();await prog(100);
 showTitle();G.focus.copy(trainCenter());$('loading').classList.add('hidden');
 if(location.hash==='#dev')window.__g={G,W,spawnEnemy,startFrom,depart,TTYPES,setTurret,throwDyn,heightAt,tpos};
 requestAnimationFrame(loop)}
init().catch(e=>{$('loading').innerHTML='<div style="max-width:420px;font-size:18px">Não foi possível iniciar o jogo neste navegador.<br><small style="font-family:Nunito">'+String(e&&e.message||e)+'</small></div>';console.error(e)});
