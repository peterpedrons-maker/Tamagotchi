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
   float bm=smoothstep(1.06-uBlood*.46,1.12-uBlood*.46,bn+.28);diffuseColor.rgb*=.8+.4*n3(vBP*13.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.004,.006)*(.55+bn),bm*.95);`)};
 m.customProgramCacheKey=()=>'ps1'+(o.blood?'b':'');return m}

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
    vec2 px=floor(v*res);col+=(h(px+fract(time)*91.)-.5)*(.045+p*.08)*grain;
    col+=(bayer(px)-.5)/26.;col=floor(col*31.+.5)/31.;col+=flash;col*=1.-fade;gl_FragColor=vec4(col,1.);}`});
  this.ps=new THREE.Scene();const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.pm);q.frustumCulled=false;this.ps.add(q);this.pc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.h=300;this.size()}
 size(){const W=innerWidth,H=innerHeight,h=Math.min(this.h,H),w=Math.round(h*W/H);this.w=w;this.hh=h;this.r.setSize(W,H,false);this.rt.setSize(w,h);this.u.res.value.set(w,h);U.snap.value.set(w/2.6,h/2.6);this.aspect=W/H}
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
  else if(i<15){for(let k=0;k<150;k++){const a=rnd(6.283),d=rnd(110)*rnd();g.fillStyle=`rgba(${rnd(12,40)|0},${rnd(14,34)|0},${rnd(8,20)|0},${rnd(.05,.2)})`;blob(g,Math.cos(a)*d,Math.sin(a)*d,rnd(8,34))}}
  else for(let k=0;k<34;k++){g.fillStyle=BL(.9);blob(g,rnd(-110,110),rnd(-110,110),rnd(2,9))}
  g.restore()}})}

/* ---------- rostos esculpidos: o Enfermeiro (enfaixado) e a Mulher (pálida) ---------- */
function paintFace(kind){return canvasTex(256,256,(g,W,H)=>{const X=u=>(u+1)*128,Y=v=>(1-v)*128;const line=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.stroke()};const ell=(c,u,v,a,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(X(u),Y(v),a*128,b*128,0,0,7);g.fill()};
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
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const x=v.x,y=v.y,f=v.z>0?1:0;let d=0;if(f){d-=.17*(G(x,y,-.38,.14,.2,.17)+G(x,y,.38,.14,.2,.17));d+=.24*G(x,y,0,-.1,.11,.2)+.07*G(x,y,0,.42,.6,.12);d-=(kind!=='mul'?.13:.3)*G(x,y,0,-.58,kind!=='mul'?.5:.22,kind!=='mul'?.2:.27);d+=.09*(G(x,y,-.6,-.02,.16,.13)+G(x,y,.6,-.02,.16,.13));d-=.1*(G(x,y,-.62,-.42,.18,.2)+G(x,y,.62,-.42,.18,.2))}
  uv.setXY(i,(x+1)/2,(y+1)/2);const jaw=y<-.25?1-(-.25-y)*.38:1;p.setXYZ(i,x*.105*jaw,y*.152,(v.z+d)*.125)}
 geo.computeVertexNormals();const g=new THREE.Group(),m=new THREE.Mesh(geo,ps1(new THREE.MeshLambertMaterial({map:paintFace(kind)})));m.castShadow=true;g.add(m);
 if(kind!=='mul'){/* tiras soltas da faixa e o quepe */const cl=ps1(new THREE.MeshLambertMaterial({color:'#9d8f70',side:THREE.DoubleSide}));for(let k=0;k<4;k++){const s=new THREE.Mesh(new THREE.PlaneGeometry(.028,rnd(.12,.24),1,3),cl);s.position.set(rnd(-.09,.09),-.15,rnd(-.06,.05));s.rotation.set(rnd(-.3,.3),rnd(3),rnd(-.25,.25));g.add(s)}if(kind==='pac')return g;
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.112,.1,.06,10),ps1(new THREE.MeshLambertMaterial({color:'#a9a493'})));cap.position.set(0,.142,-.008);cap.rotation.x=-.1;g.add(cap);const cr=ps1(new THREE.MeshBasicMaterial({color:'#5c0508'}));for(const[a,b]of[[.045,.014],[.014,.045]]){const c=new THREE.Mesh(new THREE.BoxGeometry(a,b,.008),cr);c.position.set(0,.146,.1);g.add(c)}}
 else{const hm=ps1(new THREE.MeshLambertMaterial({map:canvasTex(64,128,(c,w,h)=>{for(let k=0;k<150;k++){c.fillStyle=pick(['#060506','#0e0b0d','#171114']);c.fillRect(rnd(w),rnd(-20,10),rnd(1,4),rnd(h*.55,h*1.1))}}),alphaTest:.5,side:THREE.DoubleSide}));
  for(let k=0;k<17;k++){const a=-2.75+k*.344;if(Math.abs(a)<.42)continue;const s=new THREE.Mesh(new THREE.PlaneGeometry(.085,.46,1,3),hm);s.position.set(Math.sin(a)*.112,-.07,Math.cos(a)*.122-.004);s.rotation.y=a;s.rotation.z=rnd(-.06,.06);g.add(s)}
  const top=new THREE.Mesh(new THREE.SphereGeometry(.119,12,8,0,6.29,0,1.05),ps1(new THREE.MeshLambertMaterial({color:'#0b090a'})));top.scale.set(.96,1.32,1.09);top.position.z=-.008;g.add(top)}
 return g}
