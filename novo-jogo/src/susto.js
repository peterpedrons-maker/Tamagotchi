// Susto de perto: a luz morre, um instante de silêncio e o corpo inteiro avança até a câmera, com os braços abertos.
import {THREE,clamp,lerp,rnd,pick} from './gfx.js';import {A} from './audio.js';import {mkNurse,mkBaroness,mkGrita,mkBarao} from './actors.js';
const MK={enf:mkNurse,bar:mkBaroness,mul:mkGrita,cir:mkBarao},PRE=.15,FIM=.1,V=new THREE.Vector3(),ease=t=>t*t*t;
/* k: quem · distância final e altura do olhar por criatura */
const AJ={enf:{d:.66,y:-.06},bar:{d:.72,y:-.02},mul:{d:.52,y:-.045},cir:{d:.74,y:-.07}};
export class Susto{
 constructor(G){this.G=G;const s=this.scene=new THREE.Scene(),c=this.cam=new THREE.PerspectiveCamera(54,1,.03,20);this.on=false;this.b={};
  this.veu=new THREE.Mesh(new THREE.PlaneGeometry(40,30),new THREE.MeshBasicMaterial({color:'#000',blending:THREE.CustomBlending,opacity:.9,depthTest:false,depthWrite:false,fog:false}));this.veu.position.z=-9;this.veu.renderOrder=-10;c.add(this.veu);s.add(c);
  s.add(this.amb=new THREE.HemisphereLight('#8fa0b8','#2a1210',.35));this.key=new THREE.PointLight('#ffe9cf',0,6,1.1);this.rim=new THREE.PointLight('#ff3a22',0,7,1.2);this.lado=new THREE.PointLight('#a9c8ff',0,6,1.3);s.add(this.key,this.rim,this.lado)}
 corpo(k){if(this.b[k])return this.b[k];const a=MK[k]();a.g.visible=false;this.scene.add(a.g);for(let i=0;i<3;i++)a.update(.02);return this.b[k]=a}
 /* deixa pronto o que o capítulo usa, para não engasgar na hora */
 prep(ks){for(const k in this.b)if(!ks.includes(k)){this.scene.remove(this.b[k].g);delete this.b[k]}for(const k of ks){const a=this.corpo(k);a.g.visible=true;this.G.sc.r.compile(this.scene,this.cam);a.g.visible=false}}
 vai(k,d=.6,snd='jump',modo){const G=this.G,a=this.a=this.corpo(k);for(const q in this.b)this.b[q].g.visible=false;this.k=k;this.d=d;this.t=0;this.on=true;this.snd=snd;this.bateu=0;this.modo=modo||pick(k==='mul'?['corre','corre','lado','cima']:['corre','corre','lado']);this.lx=Math.random()<.5?-1:1;a.modo=k==='mul'?'corre':'caca';a.v=5;a.golpe=0;a.alvo=null;a.anim(k==='bar'?'Walk':'Run',0,1.7);a.mix.setTime?.(rnd(.6));a.g.rotation.set(0,0,0);A.cala(PRE+.03);document.body.classList.add('susto')}
 para(){this.on=false;if(this.a)this.a.g.visible=false;document.body.classList.remove('susto')}
 tick(dt){if(!this.on)return;const f=this,a=f.a,G=f.G;f.t+=dt;const t=f.t-PRE,at=f.k==='bar'?.24:.19;if(t>f.d+FIM){f.on=false;a.g.visible=false;document.body.classList.remove('susto');return}
  if(t>=0&&!f.bateu){f.bateu=1;A.play(f.snd,{v:1.15,dry:1,flat:1});A.play('hit5',{v:1,rate:.7,flat:1});A.play(f.k==='mul'?'scream2':f.k==='cir'?'cough':f.k==='bar'?'ghost':'growl2',{v:1.1,rate:f.k==='mul'?1.12:.62,dry:1,dur:f.d+.5});A.grave?.();G.pl.act.assusta();navigator.vibrate?.([140,40,220])}
  const b=clamp(t/at,0,1),e=ease(b),J=AJ[f.k],D=lerp(3.6,J.d,e),h=Math.max(0,t-at);a.g.visible=t>=0&&t<f.d;
  if(a.g.visible){if(b>=1&&f.k==='mul')a.modo='grita';a.v=b<1?5:0;let x=0,y=0,rz=0;if(f.modo==='lado'){x=f.lx*1.5*(1-e);rz=f.lx*.55*(1-e)}else if(f.modo==='sobe')y=-1.75*(1-e);else if(f.modo==='cima'){y=1.5*(1-e);rz=f.lx*.3*(1-e)}const z=f.modo==='sobe'||f.modo==='cima'?lerp(1.25,J.d,e):D;
   a.g.position.set(x,y,-z);a.g.rotation.set(0,Math.sin(h*47)*.02,rz);a.update(dt);
   /* braços para a câmera, um pouco abertos, dedos em garra */const C=a.cam,r=Math.sin(h*39)*.05;if(C)for(const[s,q]of[['L',1],['R',-1]]){const w=.35+e*.6;C.mira('UpperArm'+s,'LowerArm'+s,q*(.62+r),-.28+r*q,.82,w);C.mira('LowerArm'+s,'Wrist'+s,q*(.12-r),.42+r,.95,w);C.mao(s,.32+Math.sin(h*31+q)*.1,1)}
   /* cabeça treme e a boca abre além do normal */const H=a.head;if(H){H.rotation.x=(H.rotation.x||0)*.3-.06;H.rotation.z+=Math.sin(h*53)*.07*(b>=1?1:0)+Math.sin(h*17)*.05;if(H.jaw){H.jaw.value=(.25+.85*clamp((t-at*.5)/.12,0,1))*(1+Math.sin(h*61)*.05);if(H.queixo)H.queixo.rotation.x=H.jaw.value}}
   a.g.updateMatrixWorld(true);const hd=H||a.bones.Head;if(H?.flames)V.set(0,.08,.06).applyMatrix4(H.matrixWorld);else V.setFromMatrixPosition(hd.matrixWorld);const alvo=V.y+J.y;f.hx=V.x;f.hy=b<.02?alvo:lerp(f.hy??alvo,alvo,1-Math.exp(-dt*16));
   /* a posição final é medida pela cabeça, que vem à frente do corpo curvado */if(f.modo==='corre'||b>=1){const over=(-V.z)-lerp(3.6-.3,J.d,e);a.g.position.z+=over;a.g.updateMatrixWorld(true)}}
  const c=f.cam;c.aspect=G.sc.aspect;const cy=f.modo==='sobe'||f.modo==='cima'?lerp(1.5,f.hy??1.5,clamp(e*1.6-.3,0,1)):(f.hy??1.5);c.position.set((f.hx||0)*clamp(e*1.5-.5,0,1),cy,-Math.min(.09,h*.14));c.fov=lerp(66,47,e)-Math.min(7,h*9);c.rotation.set(0,0,0);c.updateProjectionMatrix();c.updateMatrixWorld(true);
  /* luz dura de baixo que falha */const pisca=G.opt.fx?(Math.sin(f.t*(b<1?83:41))>(b<1?-.4:-.75)?1:b<1?.1:.45):1,on=a.g.visible?1:0;f.key.position.set(.22,c.position.y-.42,.05);f.key.intensity=on*pisca*lerp(9,2.1,e);f.rim.position.set(-.9,c.position.y+.6,-J.d-.9);f.rim.intensity=on*7;f.lado.position.set(1.1,c.position.y+.35,-J.d+.1);f.lado.intensity=on*pisca*1.7;f.veu.material.opacity=t<0||t>=f.d?1:.985}
}
