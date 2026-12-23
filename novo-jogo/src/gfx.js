// Visual de PS1: baixa resolução, vértices "tremidos", pontilhado, sangue e rostos.
import * as THREE from 'three';
export {THREE};
export const U={snap:{value:new THREE.Vector2(160,120)},time:{value:0}};
export const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
export const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
export const pick=a=>a[Math.random()*a.length|0];

/* encaixa os vértices numa grade grosseira e pinta sangue no corpo dos personagens */
export function ps1(m,o={}){m.onBeforeCompile=s=>{s.uniforms.uSnap=U.snap;if(o.blood)s.uniforms.uBlood=o.blood;
  s.vertexShader='uniform vec2 uSnap;\n'+(o.blood?'varying vec3 vBP;\n':'')+s.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.blood?'vBP=position;':''))
   .replace('#include <project_vertex>','#include <project_vertex>\nif(gl_Position.w>0.){vec2 q=gl_Position.xy/gl_Position.w;gl_Position.xy=floor(q*uSnap+.5)/uSnap*gl_Position.w;}');
  if(o.blood)s.fragmentShader=`uniform float uBlood;varying vec3 vBP;
   float h3(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
   float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
   `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float bn=n3(vBP*7.)*.6+n3(vBP*19.)*.4;float drip=n3(vec3(vBP.x*26.,vBP.y*2.5,vBP.z*26.));bn=bn*.7+drip*.3;
   float bm=smoothstep(1.06-uBlood*.46,1.12-uBlood*.46,bn+.28);diffuseColor.rgb*=.8+.4*n3(vBP*13.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.003,.005)*(.55+bn),bm*.95);`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec3 q=vBP*vec3(24.,7.,24.);float a0=n3(q),a1=n3(vBP*70.);normal=normalize(normal+vec3(n3(q+vec3(.4,0.,0.))-a0,n3(q+vec3(0.,.4,0.))-a0,n3(q+vec3(0.,0.,.4))-a0)*${o.pele?'.22':'1.5'});${o.pele?'float b1=n3(vBP*9.);diffuseColor.rgb*=.95+.1*a1;diffuseColor.rgb*=mix(vec3(1.06,.9,.86),vec3(1.),smoothstep(.25,.6,b1));':'diffuseColor.rgb*=.86+.28*a1;diffuseColor.rgb*=mix(.62,1.,smoothstep(.0,.45,a0));'}}`)};
 m.customProgramCacheKey=()=>'ps1'+(o.blood?'b':'')+(o.pele?'p':'');return m}

/* superfície do cenário: relevo e brilho da textura, quina chanfrada e gasta, sujeira em volta do rodapé.
   ab = posição na face em metros + tamanho da face (zero quando não é caixa) */
let NZ;const nz=()=>NZ??=(()=>{const n=128,d=new Uint8Array(n*n*4),o=[];for(let c=4;c<=64;c*=2)o.push([c,Float32Array.from({length:c*c},Math.random)]);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0,a=.5;for(const[c,g]of o){const u=x/n*c,w=y/n*c,i=u|0,j=w|0,s=t=>t*t*(3-2*t),f=s(u-i),q=s(w-j),G=(p,r)=>g[(r%c)*c+p%c];v+=a*((G(i,j)*(1-f)+G(i+1,j)*f)*(1-q)+(G(i,j+1)*(1-f)+G(i+1,j+1)*f)*q);a*=.55}const k=(y*n+x)*4;d[k]=d[k+1]=d[k+2]=Math.min(255,v*235);d[k+3]=255}const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
export function surf(map,nrm,o={}){const m=new THREE.MeshPhongMaterial({map,normalMap:nrm,vertexColors:true,shininess:o.sh||30,specular:new THREE.Color(o.sp??.35,o.sp??.35,(o.sp??.35)*.95)});m.normalScale.setScalar(o.ns??1);
 m.onBeforeCompile=s=>{s.uniforms.uSnap=U.snap;s.uniforms.uNz={value:nz()};
  s.vertexShader='uniform vec2 uSnap;attribute vec4 ab;varying vec4 vAb;varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','vAb=ab;vW=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>\nif(gl_Position.w>0.){vec2 q=gl_Position.xy/gl_Position.w;gl_Position.xy=floor(q*uSnap+.5)/uSnap*gl_Position.w;}');
  s.fragmentShader='uniform sampler2D uNz;varying vec4 vAb;varying vec3 vW;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
   vec3 nm=texture2D(normalMap,vNormalMapUv).xyz;float glo=nm.z;vec3 mN=vec3((nm.xy*2.-1.)*normalScale,0.);mN.z=sqrt(max(.12,1.-dot(mN.xy,mN.xy)));
   float g1=texture2D(uNz,vec2(vW.x+vW.z,vW.y*.8)*.21+vW.xz*.07).r,g2=texture2D(uNz,vec2(vW.x-vW.z,vW.y)*.9).r;
   if(vAb.z>0.){vec2 bw=max(min(vec2(.02),vAb.zw*.3),fwidth(vAb.xy)*1.1);vec2 a=smoothstep(bw,vec2(0.),vAb.xy),b=smoothstep(bw,vec2(0.),vAb.zw-vAb.xy);mN.xy+=(b-a)*.85;float e=max(max(a.x,b.x),max(a.y,b.y));diffuseColor.rgb*=1.+e*(g2*1.35-.12)*min(1.,min(vAb.z,vAb.w)*14.);}
   normal=normalize(tbn*normalize(mN));
   float suj=smoothstep(.52,.85,g1*.62+g2*.3+.26*smoothstep(.55,0.,vW.y));diffuseColor.rgb*=mix(1.08,.5,suj)*mix(vec3(1.),vec3(1.03,.97,.86),g1);
   specularStrength=glo*glo*(1.-.75*suj);`)};
 m.customProgramCacheKey=()=>'surf';return m}

export function canvasTex(w,h,fn,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.minFilter=o.mip?THREE.NearestMipmapLinearFilter:THREE.LinearFilter;t.generateMipmaps=!!o.mip;if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}

/* ---------- tela ---------- */
export class Screen{
 constructor(canvas){const r=this.r=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});r.setPixelRatio(1);r.shadowMap.enabled=true;r.shadowMap.type=THREE.BasicShadowMap;r.autoClear=true;
  this.rt=new THREE.WebGLRenderTarget(16,16,{magFilter:THREE.NearestFilter,minFilter:THREE.NearestFilter,type:THREE.HalfFloatType});
  this.u={t:{value:this.rt.texture},res:{value:new THREE.Vector2()},time:U.time,panic:{value:0},hurt:{value:0},flash:{value:0},red:{value:0},fade:{value:0},bright:{value:1},grain:{value:1}};
  this.pm=new THREE.ShaderMaterial({uniforms:this.u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D t;uniform vec2 res;uniform float time,panic,hurt,flash,red,fade,bright,grain;varying vec2 v;
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   float bayer(vec2 p){vec2 a=mod(floor(p),4.);float x=a.x,y=a.y;float m=mod(x,2.)*2.+mod(y,2.)*3.-mod(x,2.)*mod(y,2.)*4.;float n=floor(x/2.)*2.+floor(y/2.)*3.-floor(x/2.)*floor(y/2.)*4.;return (m*4.+n)/16.;}
   vec3 g(vec3 c){c=max(c,0.);c=c/(1.+c*.35)*1.2;return mix(12.92*c,1.055*pow(c,vec3(.41666))-.055,step(.0031308,c));}
   void main(){vec2 uv=v,c=v-.5;float p=panic*panic;
    uv+=p*.012*vec2(sin(v.y*17.+time*5.),cos(v.x*13.+time*4.3));uv=.5+(uv-.5)*(1.-p*.05*(.5+.5*sin(time*7.)));
    float ca=.0009+p*.007;vec3 col=vec3(texture2D(t,uv+c*ca*2.).r,texture2D(t,uv).g,texture2D(t,uv-c*ca*2.).b);
    if(p>.2){col=mix(col,texture2D(t,uv+vec2(sin(time*3.),cos(time*2.3))*.012*p).rgb,.35*p);}
    col=g(col*bright);float l=dot(col,vec3(.3,.59,.11));col=mix(vec3(l),col,mix(1.05,.55,p));
    float vg=dot(c,c);col*=1.-vg*(.75+p*1.5);
    col=mix(col,vec3(l*.9+.12,.0,.01),clamp(red,0.,1.)*.8);
    float edge=smoothstep(.22,.75,length(c*vec2(1.1,1.))*1.35);col=mix(col,vec3(.3,0.,.01)*(l+.5),edge*hurt*.75);
    vec2 px=floor(v*res);col+=(h(px+fract(time)*91.)-.5)*(.036+p*.08)*grain;
    col+=(bayer(px)-.5)/52.;col=floor(col*63.+.5)/63.;col+=flash;col*=1.-fade;gl_FragColor=vec4(col,1.);}`});
  this.ps=new THREE.Scene();const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.pm);q.frustumCulled=false;this.ps.add(q);this.pc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.h=430;this.size()}
 size(){const W=innerWidth,H=innerHeight,h=Math.min(this.h,H),w=Math.round(h*W/H);this.w=w;this.hh=h;this.r.setSize(W,H,false);this.rt.setSize(w,h);this.u.res.value.set(w,h);U.snap.value.set(w/1.25,h/1.25);this.aspect=W/H}
 render(scene,cam){cam.aspect=this.aspect;cam.updateProjectionMatrix();this.r.setRenderTarget(this.rt);this.r.render(scene,cam);this.r.setRenderTarget(null);this.r.render(this.ps,this.pc)}}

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

/* ---------- rostos esculpidos: o Enfermeiro (enfaixado) e a Mulher (pálida) ---------- */
function paintFace(kind){return canvasTex(256,256,(g,W,H)=>{const X=u=>(u+1)*128,Y=v=>(1-v)*128;const line=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.stroke()};const ell=(c,u,v,a,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(X(u),Y(v),a*128,b*128,0,0,7);g.fill()};
  if(kind==='bar'){g.fillStyle='#d9d0ba';g.fillRect(0,0,W,H);for(let k=0;k<500;k++){g.fillStyle=`rgba(${pick(['120,90,70','160,140,110','90,60,60'])},${rnd(.1)})`;blob(g,rnd(W),rnd(H),rnd(2,10))}for(const s of[-1,1]){for(let k=0;k<7;k++)ell(`rgba(70,22,26,${.1+k*.05})`,s*.38,.13,.3-k*.025,.24-k*.02);line('#1a0a0a',5,[s*.18,.13],[s*.38,.09],[s*.6,.14]);for(let k=0;k<7;k++){const u=s*(.2+k*.062);line('#120808',3,[u-.02,.24],[u+.025,-.01])}for(let k=0;k<6;k++){g.fillStyle=BL(.9);g.fillRect(X(s*.38+rnd(-.17,.17)),Y(.08),rnd(2,5),rnd(30,120))}line('#5a4a40',2.5,[s*.16,.42],[s*.4,.52],[s*.62,.43])}
   ell('#7a0f12',0,-.55,.17,.055);ell('#4a0508',0,-.555,.15,.018);line('#4a0508',2.5,[-.17,-.54],[-.36,-.4]);line('#4a0508',2.5,[.17,-.54],[.36,-.4]);const cr=(x,y,a,n)=>{g.strokeStyle='#2a1a18';g.lineWidth=1.8;g.beginPath();g.moveTo(X(x),Y(y));for(let i=0;i<n;i++){x+=Math.cos(a)*.09;y+=Math.sin(a)*.09;a+=rnd(-.8,.8);g.lineTo(X(x),Y(y))}g.stroke()};for(let k=0;k<7;k++)cr(rnd(.2,.6),rnd(.3,.75),rnd(3,5),7);cr(-.5,-.2,4.4,6);cr(-.45,-.25,5.4,5);for(let k=0;k<17;k++){const u=rnd(-.85,.85),l=rnd(20,120);g.fillStyle=pick(['#efe6cc','#e6dabb','#f4eedb']);g.fillRect(X(u),0,rnd(5,12),l);g.beginPath();g.arc(X(u)+4,l,rnd(5,8),0,7);g.fill()}return}
  if(kind!=='mul'){g.fillStyle='#b9ab8c';g.fillRect(0,0,W,H);for(let k=0;k<26;k++){const y=-10+k*11,s=rnd(-34,34);g.fillStyle=pick(['#c8bb9b','#ae9f7f','#bfb08f','#a39372','#d0c4a6']);g.beginPath();g.moveTo(0,y);g.lineTo(W,y+s);g.lineTo(W,y+s+15);g.lineTo(0,y+15);g.fill();g.strokeStyle='rgba(50,34,20,.65)';g.lineWidth=1.5;g.stroke()}
   for(let k=0;k<700;k++){g.fillStyle=`rgba(70,45,20,${rnd(.2)})`;g.fillRect(rnd(W),rnd(H),rnd(1,3),rnd(1,3))}
   for(let k=0;k<26;k++){g.fillStyle=`rgba(96,8,8,${rnd(.12,.4)})`;blob(g,X(.38+rnd(-.17,.17)),Y(.16+rnd(-.2,.14)),rnd(9,26))}ell('#1a0204',.38,.13,.15,.11);
   if(kind==='pac'){for(const s of[-1,1]){for(let k=0;k<14;k++){g.fillStyle=`rgba(80,5,6,${rnd(.2,.5)})`;blob(g,X(s*.38+rnd(-.12,.12)),Y(.12+rnd(-.14,.1)),rnd(9,24))}ell('#120103',s*.38,.12,.16,.1);for(let k=0;k<6;k++){g.fillStyle=BL(.85);g.fillRect(X(s*.38+rnd(-.13,.13)),Y(.05),rnd(2,6),rnd(20,110))}}ell('#2a0507',0,-.52,.5,.1);line('#0a0203',5,[-.5,-.5],[0,-.56],[.5,-.5]);for(let k=0;k<9;k++){const u=-.42+k*.105;line('#8d8d86',3.5,[u,-.36],[u+.04,-.7])}for(let k=0;k<14;k++){g.fillStyle=BL(.8);g.fillRect(X(rnd(-.45,.45)),Y(-.6),rnd(2,5),rnd(10,46))}return}
   ell('#260508',-.38,.14,.25,.2);ell('#100102',-.38,.13,.2,.155);ell('#d9cfb4',-.38,.13,.135,.125);for(let k=0;k<16;k++){const a=rnd(6.283);line('rgba(150,16,16,.8)',1.2,[-.38+Math.cos(a)*.13,.13+Math.sin(a)*.12],[-.38+Math.cos(a+.3)*.06,.13+Math.sin(a+.3)*.055])}ell('#0a0606',-.37,.125,.036,.036);
   g.fillStyle='#240406';g.beginPath();g.moveTo(X(-.62),Y(-.28));g.quadraticCurveTo(X(0),Y(-.52),X(.62),Y(-.26));g.quadraticCurveTo(X(.5),Y(-.86),X(0),Y(-.9));g.quadraticCurveTo(X(-.5),Y(-.86),X(-.62),Y(-.28));g.fill();ell('#080001',0,-.63,.36,.12);
   for(let k=0;k<13;k++){const u=-.48+k*.08;const t=1-u*u*2.3;g.fillStyle=pick(['#cbb986','#b8a271','#d6c797','#9d8350']);g.fillRect(X(u),Y(-.41-.07*t),8.5,17+rnd(9));g.fillRect(X(u),Y(-.74-.06*t),8.5,11+rnd(8));g.fillStyle='rgba(90,6,8,.7)';g.fillRect(X(u),Y(-.41-.07*t)-2,9,6)}
   for(let k=0;k<20;k++){g.fillStyle=BL(.8);g.fillRect(X(rnd(-.55,.55)),Y(rnd(-.8,-.55)),rnd(2,5),rnd(14,50))}for(let k=0;k<60;k++){g.fillStyle=BL(.8);blob(g,rnd(W),rnd(H*.3,H),rnd(1,4))}line('#3a0a0a',3,[-.62,-.28],[-.88,-.02]);line('#3a0a0a',3,[.62,-.26],[.88,.02])}
  else{g.fillStyle='#b3b5a8';g.fillRect(0,0,W,H);for(let k=0;k<900;k++){g.fillStyle=`rgba(${pick(['70,80,90','90,60,70','40,50,40'])},${rnd(.12)})`;blob(g,rnd(W),rnd(H),rnd(3,16))}
   for(const s of[-1,1]){for(let k=0;k<8;k++)ell(`rgba(28,14,22,${.16+k*.05})`,s*.38,.14,.36-k*.028,.31-k*.024);ell('#050203',s*.38,.13,.18,.17);ell('#e8e4d4',s*.36,.12,.03,.03);for(let k=0;k<9;k++){const u=s*.38+rnd(-.12,.12);g.fillStyle=BL(.92);g.fillRect(X(u),Y(.03),rnd(2,6),rnd(40,150))}for(let k=0;k<9;k++){const u=rnd(.45,.95)*s;line('rgba(50,50,80,.4)',1,[u,.4],[u*.95+rnd(-.05,.05),.1],[u,-.25])}}
   for(let k=0;k<6;k++)ell(`rgba(40,14,18,${.2+k*.06})`,0,-.56,.36-k*.02,.42-k*.02);ell('#060102',0,-.57,.235,.33);for(let k=0;k<8;k++){g.fillStyle=pick(['#bfb596','#a3946c']);g.fillRect(X(-.17+k*.044),Y(-.28),5,9+rnd(5));g.fillRect(X(-.15+k*.04),Y(-.79),4.5,8)}for(let k=0;k<11;k++){g.fillStyle=BL(.9);g.fillRect(X(rnd(-.2,.2)),Y(-.84),rnd(2,6),rnd(10,40))}
   line('rgba(50,20,30,.8)',2,[-.05,-.12],[0,-.17],[.05,-.12])}})}
export function makeHead(kind,seg=26){const geo=new THREE.SphereGeometry(1,seg,seg),p=geo.attributes.position,uv=geo.attributes.uv,v=new THREE.Vector3();const G=(x,y,cx,cy,a,b)=>Math.exp(-((x-cx)**2/(a*a)+(y-cy)**2/(b*b)));
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const x=v.x,y=v.y,f=v.z>0?1:0;let d=0;if(f){d-=.17*(G(x,y,-.38,.14,.2,.17)+G(x,y,.38,.14,.2,.17));d+=.24*G(x,y,0,-.1,.11,.2)+.07*G(x,y,0,.42,.6,.12);d-=(kind==='bar'?.03:kind!=='mul'?.13:.3)*G(x,y,0,-.58,kind!=='mul'?.5:.22,kind!=='mul'?.2:.27);d+=.09*(G(x,y,-.6,-.02,.16,.13)+G(x,y,.6,-.02,.16,.13));d-=.1*(G(x,y,-.62,-.42,.18,.2)+G(x,y,.62,-.42,.18,.2))}
  v.z<-.05?uv.setXY(i,(x+1)/2,kind==='mul'?.97:.86+.1*(y+1)/2):uv.setXY(i,(x+1)/2,(y+1)/2);const jaw=y<-.25?1-(-.25-y)*.38:1;p.setXYZ(i,x*.105*jaw,y*.152,(v.z+d)*.125)}
 geo.computeVertexNormals();const g=new THREE.Group(),m=new THREE.Mesh(geo,ps1(new THREE.MeshLambertMaterial({map:paintFace(kind)})));m.castShadow=true;g.add(m);
 if(kind==='bar'){const hm=ps1(new THREE.MeshLambertMaterial({color:'#120d10'})),wx=ps1(new THREE.MeshLambertMaterial({color:'#e2d7b8',emissive:'#3a2a14'})),mt=ps1(new THREE.MeshLambertMaterial({color:'#7d6630'}));const top=new THREE.Mesh(new THREE.SphereGeometry(.122,12,9),hm);top.scale.set(.98,1.22,.96);top.position.set(0,.03,-.034);g.add(top);for(const[x,y,z,q]of[[0,.13,-.1,.075],[-.08,.08,-.11,.06],[.08,.08,-.11,.06]]){const b=new THREE.Mesh(new THREE.SphereGeometry(q,8,6),hm);b.position.set(x,y,z);g.add(b)}const ring=new THREE.Mesh(new THREE.TorusGeometry(.125,.013,6,16),mt);ring.rotation.x=1.45;ring.position.set(0,.115,-.01);g.add(ring);g.flames=[];for(let k=0;k<9;k++){const a=k/9*6.283,h=rnd(.07,.13),x=Math.sin(a)*.125,z=Math.cos(a)*.125-.01;const c=new THREE.Mesh(new THREE.CylinderGeometry(.012,.017,h,6),wx);c.position.set(x,.12+h/2,z);g.add(c);const dr=new THREE.Mesh(new THREE.CylinderGeometry(.008,.003,rnd(.05,.14),5),wx);dr.position.set(x*1.04,.08,z*1.04);g.add(dr);const f=new THREE.Mesh(new THREE.ConeGeometry(.013,.055,5),new THREE.MeshBasicMaterial({color:k%2?'#ffd27a':'#ffa63a',fog:false}));f.position.set(x,.15+h,z);f.castShadow=false;g.add(f);g.flames.push(f)}
  const vt=canvasTex(64,128,(c,w,h)=>{c.fillStyle='rgba(16,12,16,.8)';for(let y=0;y<h;y+=2)for(let x=y/2%2;x<w;x+=2)c.fillRect(x,y,1.3,1.3);for(let k=0;k<34;k++){c.fillStyle='rgba(18,13,18,.95)';c.fillRect(rnd(w),0,1.5,rnd(h*.5,h))}for(let k=0;k<13;k++)c.clearRect(rnd(w),rnd(h*.55,h),rnd(2,11),rnd(10,60))});const vm=ps1(new THREE.MeshLambertMaterial({map:vt,alphaTest:.3,side:THREE.DoubleSide}));for(let k=0;k<7;k++){const a=1.9+k*.415,s=new THREE.Mesh(new THREE.PlaneGeometry(.15,.95,1,4),vm);s.position.set(Math.sin(a)*.16,-.36,Math.cos(a)*.17-.03);s.rotation.y=a;s.rotation.x=0;g.add(s)}return g}
 if(kind!=='mul'){/* tiras soltas da faixa e o quepe */const cl=ps1(new THREE.MeshLambertMaterial({color:'#9d8f70',side:THREE.DoubleSide}));for(let k=0;k<4;k++){const s=new THREE.Mesh(new THREE.PlaneGeometry(.028,rnd(.12,.24),1,3),cl);s.position.set(rnd(-.09,.09),-.15,rnd(-.06,.05));s.rotation.set(rnd(-.3,.3),rnd(3),rnd(-.25,.25));g.add(s)}if(kind==='pac')return g;
  /* armação de ferro parafusada no crânio */{const fe=ps1(new THREE.MeshLambertMaterial({color:'#6f655a'})),bd=ps1(new THREE.MeshLambertMaterial({color:'#4a0608'}));const M=(ge,x,y,z,rx=0,rz=0,m=fe)=>{const q=new THREE.Mesh(ge,m);q.position.set(x,y,z);q.rotation.set(rx,0,rz);q.castShadow=true;g.add(q)};M(new THREE.TorusGeometry(.185,.012,6,18),0,.075,0,Math.PI/2);for(const s of[-1,1]){for(const z of[.07,-.08])M(new THREE.CylinderGeometry(.009,.009,.42,5),s*.178,-.125,z);M(new THREE.CylinderGeometry(.008,.004,.1,5),s*.135,.075,.055,0,s*1.57);M(new THREE.SphereGeometry(.02,6,5),s*.098,.07,.05,0,0,bd);M(new THREE.CylinderGeometry(.02,.02,.03,6),s*.2,.075,.055,0,1.57);M(new THREE.CylinderGeometry(.007,.004,.09,5),s*.05,.075,.145,1.57);M(new THREE.CylinderGeometry(.017,.017,.03,6),s*.05,.075,.19,1.57)}M(new THREE.BoxGeometry(.4,.02,.03),0,-.33,.07);M(new THREE.BoxGeometry(.4,.02,.03),0,-.33,-.08)}
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.112,.1,.06,10),ps1(new THREE.MeshLambertMaterial({color:'#a9a493'})));cap.position.set(0,.142,-.008);cap.rotation.x=-.1;g.add(cap);const cr=ps1(new THREE.MeshBasicMaterial({color:'#5c0508'}));for(const[a,b]of[[.045,.014],[.014,.045]]){const c=new THREE.Mesh(new THREE.BoxGeometry(a,b,.008),cr);c.position.set(0,.146,.1);g.add(c)}}
 else{const hm=ps1(new THREE.MeshLambertMaterial({map:canvasTex(64,128,(c,w,h)=>{for(let k=0;k<150;k++){c.fillStyle=pick(['#060506','#0e0b0d','#171114']);c.fillRect(rnd(w),rnd(-20,10),rnd(1,4),rnd(h*.55,h*1.1))}}),alphaTest:.5,side:THREE.DoubleSide}));
  for(let k=0;k<17;k++){const a=-2.75+k*.344;if(Math.abs(a)<.42)continue;const s=new THREE.Mesh(new THREE.PlaneGeometry(.085,.46,1,3),hm);s.position.set(Math.sin(a)*.112,-.07,Math.cos(a)*.122-.004);s.rotation.y=a;s.rotation.z=rnd(-.06,.06);g.add(s)}
  const top=new THREE.Mesh(new THREE.SphereGeometry(.119,12,8,0,6.29,0,1.05),ps1(new THREE.MeshLambertMaterial({color:'#0b090a'})));top.scale.set(.96,1.32,1.09);top.position.z=-.008;g.add(top)}
 return g}
