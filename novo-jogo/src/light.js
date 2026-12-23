// Poucas luzes de verdade, reaproveitadas pelas lâmpadas mais próximas da cena.
import {THREE,clamp} from './gfx.js';
export class Lights{
 constructor(scene,W,n=5){this.W=W;this.amb=new THREE.HemisphereLight('#7f93b8','#43352c',1.15);scene.add(this.amb);this.p=[];for(let i=0;i<n;i++){const l=new THREE.PointLight('#fff',0,9,1.5);scene.add(l);this.p.push({l,src:null,k:0})}
  const s=this.spot=new THREE.SpotLight('#ffe9c2',0,13,.52,.55,1.1);s.castShadow=true;s.shadow.mapSize.set(512,512);s.shadow.camera.near=.25;s.shadow.camera.far=13;s.shadow.bias=-.004;scene.add(s,s.target);this.dim=1;this.t=0}
 update(dt,x,z){this.t+=dt;const W=this.W,c=[],F=W.lights.find(l=>l.foe&&l.on),dk=this.dimBy;for(const s of W.lights){if(!s.on||!W.vis?.has(s.room))continue;c.push([Math.hypot(s.x-x,s.z-z)-(W.cur===s.room?3:0)-(s.foe?4:0),s])}c.sort((a,b)=>a[0]-b[0]);const want=c.slice(0,this.p.length).map(a=>a[1]);
  for(const p of this.p)if(p.src&&!want.includes(p.src)){p.k-=dt*6;if(p.k<=0)p.src=null}for(const s of want)if(!this.p.some(p=>p.src===s)){const f=this.p.find(p=>!p.src);if(f){f.src=s;f.k=0}}
  for(const p of this.p){const s=p.src;if(!s){p.l.intensity=0;continue}if(want.includes(s))p.k=Math.min(1,p.k+dt*6);let f=1;if(s.fl){const n=Math.sin(this.t*11+s.x)*Math.sin(this.t*7.3+s.z*3)*Math.sin(this.t*2.1+s.x*5);f=1-s.fl*clamp(n*1.6,0,.9)}p.l.position.set(s.x,s.y,s.z);p.l.color.copy(s.color);p.l.distance=s.d;if(F&&dk&&s!==F&&!s.moon){/* as velas morrem perto dela */const q=Math.hypot(F.x-s.x,F.z-s.z);f*=clamp((q-2)/5,.06,1)}p.l.intensity=s.i*f*p.k*s.k*(s.moon?1:this.dim)}}
}
