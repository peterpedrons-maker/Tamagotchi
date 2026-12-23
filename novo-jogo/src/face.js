// Rosto de Helena: olhos que piscam e olham, boca que mexe quando ela fala.
import {THREE,ps1,lerp,rnd} from './gfx.js';
const M=(c,o={})=>ps1(new THREE.MeshLambertMaterial({color:c,...o}));
export function addFace(a){const H=a.bones.Head;a.anim('Idle_Neutral',0,.0001);a.mix.update(.001);const pp=a.g.position.clone(),ry=a.g.rotation.y;a.g.position.set(0,0,0);a.g.rotation.y=0;a.g.updateMatrixWorld(true);
 const root=new THREE.Group();root.position.set(0,0,0);H.attach(root);/* root = espaço do corpo em repouso, preso à cabeça */
 const add=(g,m,x,y,z,s,p=root)=>{const q=new THREE.Mesh(g,m);q.position.set(x,y,z);if(s)q.scale.set(...s);p.add(q);return q};const S=new THREE.SphereGeometry(1,12,8),half=new THREE.SphereGeometry(1,12,6,0,6.2832,0,1.5708);
 const white=M('#e9e2d2',{emissive:'#2a2824'}),iris=new THREE.MeshBasicMaterial({color:'#3f5a48'}),pup=new THREE.MeshBasicMaterial({color:'#0a0806'}),glint=new THREE.MeshBasicMaterial({color:'#fff'}),skin=M('#cba883'),lash=M('#24130c'),shade=M('#a77e62');
 const eyes=[];for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*.0424,1.5185,.1402);e.rotation.y=s*.2;root.add(e);
  add(S,shade,0,.0005,-.0012,[.0162,.0118,.0072],e);add(S,white,0,0,0,[.0142,.0098,.0082],e);const g=new THREE.Group();e.add(g);const D=(r,m,z)=>{const q=add(new THREE.CircleGeometry(r,12),m,0,0,z,null,g);return q};D(.0066,iris,.0079);D(.0034,pup,.0084);add(new THREE.CircleGeometry(.0013,6),glint,.0022,.0026,.0089,null,g);
  /* pálpebra de cima com cílios */const l=new THREE.Group();e.add(l);add(half,skin,0,0,0,[.0156,.0112,.0098],l);const c=add(new THREE.TorusGeometry(1,.09,4,12,3.1416),lash,0,.0004,0,[.0153,.0098,.012],l);c.rotation.x=1.5708;
  const lo=add(half,skin,0,-.0028,-.0006,[.0152,.0085,.0092],e);lo.rotation.x=3.0;eyes.push({g,l})}
 /* boca */const m=new THREE.Group();m.position.set(0,1.4425,.1435);root.add(m);const lip=M('#a4574d'),lip2=M('#b4645a'),ins=new THREE.MeshBasicMaterial({color:'#1c0707'}),tee=M('#e4dccb');
 const inn=add(S,ins,0,0,-.001,[.0165,.004,.0046],m),te=add(new THREE.BoxGeometry(.021,.0028,.002),tee,0,.002,.0028,null,m),up=[-1,1].map(s=>{const q=add(S,lip,s*.0078,.0018,-.0004,[.0112,.0031,.0056],m);q.rotation.z=-s*.16;return q}),dn=add(S,lip2,0,-.0036,.0004,[.0152,.0039,.0058],m);
 a.g.position.copy(pp);a.g.rotation.y=ry;let bl=rnd(1,3),b=0,op=0,t=0,gx=0,gy=0;
 /* o rosto obedece a: talk (falando), gaze [x,y], wide (susto 0..1), shut (olhos fechados) */
 a.face={talk:0,gaze:[0,0],wide:0,shut:0,tick(dt){t+=dt;bl-=dt;if(bl<0){bl=rnd(2,5);b=1}b=Math.max(0,b-dt*6.5);const cl=Math.max(this.shut,Math.sin(Math.min(1,b)*3.14159));gx=lerp(gx,this.gaze[0],1-Math.exp(-dt*9));gy=lerp(gy,this.gaze[1],1-Math.exp(-dt*9));for(const e of eyes){e.g.rotation.set(-gy*.6,gx*.62,0);e.l.rotation.x=lerp(-.62-this.wide*.4+gy*-.25,.95,cl)}
  const w=this.talk?Math.max(0,Math.sin(t*19)*.5+Math.sin(t*11.3+1)*.45+.12):this.wide*.4;op=lerp(op,w,1-Math.exp(-dt*22));inn.scale.y=.0022+op*.0082;inn.position.y=-op*.0045;inn.visible=te.visible=op>.05;dn.position.y=-.0036-op*.0105;for(const q of up)q.position.y=.0018+op*.0016;dn.scale.x=.0152-op*.0026}};return a}
