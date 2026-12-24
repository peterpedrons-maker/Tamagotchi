// Tela de início: capa no céu, descida até a Helena e um menu que ela ilumina com a lanterna.
import {THREE,clamp,lerp,rnd} from './gfx.js';import {A} from './audio.js';import {M} from './music.js';import {rain,thunder} from './cine.js';import {logoVivo} from './logo.js';import {mkNurse,mkBaroness,mkBarao} from './monstros.js';
const $=q=>document.querySelector(q),S3=k=>k*k*(3-2*k),MK=[0,mkNurse,mkBaroness,mkBarao];
/* câmera: na capa olha o céu e as torres; no menu fica atrás dela */
const CEU={p:[-.6,2.6,21.4],l:[3.4,17.5,-14],f:50},CHAO={p:[.1,1.08,19.7],l:[-3.5,5,-2],f:57};
/* onde a lanterna aponta em cada opção */
const ALVO={bCont:[0,1.7,.2],bNew:[0,1.7,.2],bCaps:[5.7,5.2,-.8],bOpt:[4.9,1.5,9.4],bCred:[0,10.9,-.1]},HEL=[1.55,16];
/* a cada clarão, mais perto; no último, já não está */
const VEM=[[0,.62,1.35],[.5,0,5.6],[-.35,0,9.4],[.55,0,12.4]];
export class Inicio{
 constructor(G,cap){this.G=G;this.fase='capa';this.t=0;this.k=0;this.sai=0;this.mb=3.2;this.n=0;this.vis=0;this.pisca=0;this.sel=null;this.al=[...ALVO.bNew];this.pit=0;
  const X=this.X=G.cine.ext,H=X.h;X.car.visible=X.win.visible=false;X.titulo(true);H.g.visible=true;H.g.position.set(HEL[0],0,HEL[1]);H.g.rotation.y=2.9;H.anim('Idle_Neutral',0,.9);
  /* facho comprido na chuva */const cn=H.lamp.m.cone;cn.scale.set(1.9,1.9,4.4);cn.position.z=.12+1.9*2.2;
  this.cap=cap;
  const m=$('#menu');m.hidden=false;m.className='capa';this.lg=logoVivo($('#menu h1'));$('#toque').textContent=G.input.touch?'Toque para começar':'Pressione qualquer tecla';
  this.bs=[...document.querySelectorAll('#menu nav button')];for(const b of this.bs){const f=()=>this.marca(b);b.onpointerenter=f;b.onpointerdown=f;b.onfocus=f}
  this.tk=e=>{if(this.fase!=='capa')return;e.preventDefault?.();this.abre()};m.addEventListener('pointerdown',this.tk)}
 /* primeiro toque: libera o som, relampeja e desce */
 abre(){if(this.fase!=='capa')return;this.fase='menu';this.t1=0;const G=this.G;G.som();M.stream('titulo',{loop:true,in:3});rain.on(.42,3800);this.raio(1,.9,.05);A.play('gong',{v:.3,rate:.7,dry:1});$('#menu').className='desce';
  /* o dedo que tocou a capa não pode acertar um botão */this.sol=setTimeout(()=>{$('#menu').className='pronto';this.marca(this.lista()[0],1);setTimeout(()=>this.vulto(),1600)},1500)}
 /* quem vem no clarão é montado depois da abertura, e só aparece quando a placa de vídeo já o preparou */
 vulto(){if(this.v||this.G.ini!==this)return;const X=this.X,v=this.v=MK[this.cap]();v.g.visible=false;v.anim('Idle_Neutral',0,.7);X.scene.add(v.g);this.G.sc.prepara(X.scene,this.G.cam).then(()=>{this.pv=1}).catch(()=>{})}
 pula(){this.abre();clearTimeout(this.sol);this.k=1;$('#menu').className='pronto';this.marca(this.lista()[0],1);this.vulto()}
 lista(){return this.bs.filter(b=>!b.hidden)}
 marca(b,q){if(!b||this.sel===b)return;this.sel?.classList.remove('sel');this.sel=b;b.classList.add('sel');if(!q&&$('#menu').className==='pronto')A.play('switch',{v:.16,rate:1.7,dry:1})}
 tecla(c){const G=this.G;if(this.fase==='capa')return this.abre();if($('#menu').className!=='pronto')return;if(G.ui.open){if(c==='Escape')G.ui.close();return}const L=this.lista(),i=Math.max(0,L.indexOf(this.sel)),d=c==='ArrowDown'||c==='KeyS'?1:c==='ArrowUp'||c==='KeyW'?-1:0;if(d)L[(i+d+L.length)%L.length].focus();else if((c==='Space'||c==='KeyE')||(c==='Enter'&&document.activeElement!==this.sel))this.sel?.click()}
 raio(k,v,dl){const G=this.G;this.X.lightning(G.opt.fx?k:k*.25);thunder(v,dl);const h=$('#menu h1');if(G.opt.fx){h.classList.remove('raio');void h.offsetWidth;h.classList.add('raio')}
  /* alguém no caminho, só enquanto o clarão dura */if(this.fase==='menu'&&this.k>=1&&this.pv){const p=VEM[this.n%(VEM.length+2)];this.n++;if(p){this.v.g.position.set(...p);this.v.g.rotation.y=Math.atan2(HEL[0]-p[0],HEL[1]-p[2]);this.vis=.62;this.pisca=.95}}}
 /* escureceu: o jogo começa. Não depende do quadro, para nunca prender a página */
 fecha(){this.fase='sai';$('#menu').className='some';A.play('slam2',{v:.5,rate:.62,dry:1});return new Promise(r=>setTimeout(r,1050))}
 fim(){const X=this.X;clearTimeout(this.sol);$('#menu').hidden=true;$('#menu').removeEventListener('pointerdown',this.tk);const v=this.v;if(v){X.scene.remove(v.g);v.m.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.dispose()});v.mix.stopAllAction()}X.titulo(false);X.h.g.visible=X.win.visible=false;X.h.g.rotation.y=0;X.h.lamp.pit=0;{const L=X.h.lamp,cn=L.m.cone;cn.scale.setScalar(1);cn.position.z=.12+.95;L.wall=1;L.x=1}X.spot.intensity=0;this.G.sc.u.fade.value=0;this.G.ini=null}
 frame(d){const G=this.G,X=this.X,H=X.h,c=G.cam,t=this.t+=d,u=G.sc.u;
  if(this.fase!=='capa')this.k=Math.min(1,this.k+d/2.6);const k=S3(this.k);if(this.fase==='sai')this.sai=Math.min(1,this.sai+d/1.05);
  u.fade.value=Math.max(1-Math.min(1,t/1.8),this.sai);
  /* câmera em arco, com respiração lenta */const m=(a,b)=>a.map((v,i)=>lerp(v,b[i],k)),p=m(CEU.p,CHAO.p),l=m(CEU.l,CHAO.l),z=this.sai*this.sai;c.far=330;c.fov=lerp(CEU.f,CHAO.f,k)-z*9;
  c.position.set(p[0]+Math.sin(t*.13)*.22,p[1]+Math.sin(t*.09)*.07,p[2]+Math.cos(t*.11)*.2-z*1.1);c.lookAt(l[0]+Math.sin(t*.07)*.25,l[1],l[2]);c.updateMatrixWorld();
  /* lanterna: segue a opção marcada; sem nada para olhar, procura */
  const a=ALVO[this.sel?.id]||ALVO.bNew,w=this.fase==='menu'?1:.4;for(let i=0;i<3;i++)this.al[i]=lerp(this.al[i],a[i]+Math.sin(t*(.53+i*.17)+i*2)*[.7,.35,0][i]*w,1-Math.exp(-d*2.6));
  const L=H.lamp,dx=this.al[0]-HEL[0],dz=this.al[2]-HEL[1],R=Math.hypot(dx,dz),yaw=Math.atan2(dx,dz),e=1-Math.exp(-d*3.4);H.g.rotation.y+=Math.atan2(Math.sin(yaw-H.g.rotation.y),Math.cos(yaw-H.g.rotation.y))*e;L.pit=Math.atan2(this.al[1]-1,R);
  this.pisca=Math.max(0,this.pisca-d);const on=this.pisca>0?(this.pisca<.3&&Math.sin(t*60)>0?.5:0):1;L.x=on;L.wall=1.5*clamp(this.k*3-1.4,0,1);
  X.update(d,c);const s=X.spot;s.position.copy(L.tip);s.target.position.set(...this.al);s.target.updateMatrixWorld();s.intensity=on*(95+Math.sin(t*9)*3)*clamp(this.k*3-1.4,0,1);
  /* a janela acende quando a luz chega nos capítulos */const cp=this.sel?.id==='bCaps'&&this.k>=1;this.jan=cp?(this.jan||0)+d:0;X.win.visible=this.jan>.7;X.vu.position.x=this.jan>3.4?Math.min(.8,(this.jan-3.4)*.9):0;
  if(this.v){if(this.vis>0){this.vis-=d;this.v.update(d)}this.v.g.visible=this.vis>0}
  if((this.mb-=d)<0){this.mb=rnd(8,14);this.raio(rnd(.75,1),.55,rnd(.35,1.1))}
  if(!G.ui.open)this.lg(t);G.sc.render(X.scene,c)}
}
