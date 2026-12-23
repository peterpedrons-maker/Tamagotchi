// Esconder-se: entrar e sair com animação, seta para o abrigo mais próximo durante a caçada e a aula do Anselmo.
import {THREE,clamp,lerp} from './gfx.js';import {A} from './audio.js';import {$} from './ui.js';
const dif=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),S=t=>t*t*(3-2*t);
/* tipo: [som ao abrir, som ao fechar, quanto ela abaixa, ruído para quem ouve] */
const TP={armario:['dopen1','dclose1',0],cama:['pick','pick',.75],cortina:['pick','pick',0],roupa:['pick','pick',.45],arca:['creakwood','dclose2',.5],nicho:['pick','pick',0],tumba:['creak1','slam1',.55]};
const NOME={armario:'no armário',cama:'embaixo da cama',cortina:'atrás da cortina',roupa:'no carrinho de roupa',arca:'na arca',nicho:'atrás da tapeçaria',tumba:'no túmulo aberto'};
export function installHide(C){Object.assign(C.prototype,{
 hideIn(h){const P=this.pl,N=this.nurse;if(P.state!=='livre')return;const i=this.W.hides.indexOf(h),cor=N.on&&N.state==='caca';h.used++;N.mem[i]=(N.mem[i]||0)+1;if(cor&&(N.canSee()>0||N.lost<.5)&&N.dist()<9)N.saw=true;
  P.state='entrando';P.v=0;P.hold=false;this.hd={h,t:0,d:cor?.68:1.05,x:P.p.x,z:P.p.z,a:P.h,s:0};A.play(TP[h.type][0],{v:.75,rate:h.type==='tumba'?.7:1})},
 hideTick(dt){const H=this.hd;if(!H)return;const P=this.pl,h=H.h;if(P.state!=='entrando'){h.abre?.(0);P.y=0;this.hd=null;return}
  H.t+=dt;const k=clamp(H.t/H.d,0,1),a=S(clamp(k/.4,0,1)),b=S(clamp((k-.36)/.42,0,1)),f=S(clamp((k-.8)/.2,0,1)),fx=lerp(h.out[0],h.x,.8),fz=lerp(h.out[1],h.z,.8);
  P.p.x=lerp(lerp(H.x,h.out[0],a),fx,b);P.p.z=lerp(lerp(H.z,h.out[1],a),fz,b);P.h=H.a+dif(H.a,h.ry+Math.PI)*Math.min(1,a*1.3);P.y=-TP[h.type][2]*b;P.act.anim('Walk',.1,b>.98?.2:1.3);h.abre?.(Math.min(a,1-f));if(k>.8&&!H.s){H.s=1;P.act.g.visible=false;A.play(TP[h.type][1],{v:.5})}this.sc.u.fade.value=clamp((k-.86)/.14,0,1);
  if(k>=1){this.hd=null;h.abre?.(0);h.some?.(1);P.state='escondida';P.hide=h;P.y=0;P.breath=1;P.back=[...h.out];P.p.x=h.x;P.p.z=h.z;P.act.g.visible=false;this.lookV=0;this.anim(.25,q=>{this.sc.u.fade.value=1-q});document.body.classList.add('hid');$('#slit').className=h.type;const N=this.nurse,n=N.mem[this.W.hides.indexOf(h)];
   if(this.F.aula===1)return;if(this.cap===3&&(this.sangue||0)>.35)return this.say('Minhas mãos estão pingando. Aqui ele me acha.',4);if(!this.F.tut2){this.F.tut2=1;this.say(this.input.touch?`Segure o botão do pulmão quando ${this.cap===2?'ela':'ele'} chegar perto.`:`Segure ESPAÇO para prender a respiração quando ${this.cap===2?'ela':'ele'} chegar perto.`,5)}else if(n===3)this.say(`Já usei demais este lugar. ${this.cap===2?'Ela':'Ele'} vai lembrar.`)}},
 unhide(){const P=this.pl;if(P.state!=='escondida')return;const h=P.hide;h?.some?.(0);P.state='livre';P.p.x=P.back[0];P.p.z=P.back[1];this.W.push(P.p,.27);P.hide=null;P.y=0;this.fReset=1;if(h){P.h=h.ry;this.sai=h.ry+.8;if(h.abre)this.anim(.75,k=>h.abre(k<.15?1:1-S((k-.15)/.85)))}P.act.g.visible=true;document.body.classList.remove('hid');A.play(TP[h?.type]?.[0]||'dopen2',{v:.5});this.pickZone(true)},
 pulled(h){this.unhide();this.pl.addPanic(.3);this.face(this.C.face,.5,'hit1');this.grab()},
 /* ele revista: a porta do esconderijo se mexe de verdade */
 revista(h){if(h.abre)this.anim(1.5,k=>h.abre(k<.25?S(k/.25):k>.65?1-S((k-.65)/.35):1))},
 /* seta para o esconderijo mais perto, enquanto alguém procura por ela */
 abrigo(){const e=this.eAb??=$('#abrigo'),P=this.pl,N=this.nurse,on=this.playing&&!this.dead&&!this.ended&&!this.cut&&!this.ui.open&&P.state==='livre'&&((N.on&&(N.state==='caca'||N.state==='investiga'||N.state==='procura'))||this.F.aula===1);
  if(on&&(this.abT=(this.abT||0)-this.dt)<=0){this.abT=.4;let b=null,bs=1e9;const c=this.W.hides.map(h=>[Math.hypot(h.out[0]-P.p.x,h.out[1]-P.p.z),h]).filter(q=>q[0]<16&&this.W.vis.has(q[1].room)).sort((a,b)=>a[0]-b[0]).slice(0,4);for(const[d0,h]of c){const pt=this.W.path(P.p.x,P.p.z,...h.out);if(!pt)continue;let d=0;for(let i=1;i<pt.length;i++)d+=Math.hypot(pt[i][0]-pt[i-1][0],pt[i][1]-pt[i-1][1]);/* evita o que fica do lado dele */const e=N.on?Math.hypot(h.x-N.p.x,h.z-N.p.z):99,s=Math.max(d,d0)+(e<d?6:0)+(N.mem[this.W.hides.indexOf(h)]||0)*1.5;if(s<bs){bs=s;b=h;this.abD=Math.max(d,d0)}}this.ab=b}
  const h=this.ab,v=on&&h&&this.tg?.hide!==h;e.classList.toggle('on',!!v);if(!v)return;const cam=this.cam,q=(this.abq??=new THREE.Vector3()).set(h.x,h.type==='cama'||h.type==='arca'?.9:1.5,h.z).applyMatrix4(cam.matrixWorldInverse),tr=q.z>-.1,lx=q.x;q.applyMatrix4(cam.projectionMatrix);let x=q.x,y=q.y;const fora=tr||Math.abs(x)>.86||Math.abs(y)>.8;if(fora){x=tr?(lx<0?-.86:.86):clamp(x,-.86,.86);y=clamp(tr?.1:y,-.35,.55)}
  e.classList.toggle('fora',fora);e.classList.toggle('esq',fora&&x<0);const vis=N.on&&N.canSee()>0;e.classList.toggle('visto',vis);e.style.transform=`translate(${((x+1)*50).toFixed(2)}vw,${((1-y)*50).toFixed(2)}vh)`;const t=vis?['Ele vê você','Ela sente você','Ele sente o sangue'][this.cap-1]:Math.max(1,Math.round(this.abD))+' m';if(this.abX!==t)e.lastElementChild.textContent=this.abX=t},
 /* aula: logo depois do primeiro vulto, ele vem andando pelo corredor */
 aula(){const F=this.F;if(F.aula||F.prim||this.active)return;F.aula=1;const N=this.nurse,g=this;this.au={t:0,f:0};A.play('jingle',{v:.8,pan:.4});this.say('Ele está vindo para cá. Preciso me esconder.',4);this.after(2,()=>{if(F.aula===1&&!N.on){N.spawn(0,[20.5,9.5]);N.t=99;N.go(12,9.5)}})},
 aulaTick(dt){const F=this.F,a=this.au;if(F.aula!==1)return;if(!a){F.aula=2;return}const N=this.nurse,P=this.pl;a.t+=dt;
  const fim=(s)=>{F.aula=2;this.au=null;if(N.state!=='caca'&&N.state!=='agarra'){N.leave();if(s)this.say(s,5)}this.save()};
  if(N.on&&(N.state==='caca'||N.state==='agarra'))return fim();
  if(a.t>3&&!a.m&&P.state==='livre'){a.m=1;this.say(this.input.touch?'Siga a marca e toque em Esconder-se.':'Siga a marca e aperte E para se esconder.',6)}
  if(!N.on)return;if(N.dist()>4.5)N.see=Math.min(N.see,.4);N.t=99;
  if(a.f===0){if(!N.path||N.pi>=N.path.length)N.go(P.p.x>9?16:12,9.5);if(P.state==='escondida'){a.f=1;a.h=P.hide;N.go(...P.hide.out);this.say(this.input.touch?'Ele está perto: segure o botão do pulmão e não respire.':'Ele está perto: segure ESPAÇO e não respire.',5)}else if(a.t>42){if(N.dist()>8&&!(N.canSee()>0))fim('Ele foi para o outro lado.');else a.f=3}}
  else if(a.f===1){N.ear=0;if(P.state==='livre')a.f=3;else if(N.dist()<1.9){a.f=2;a.w=0;N.path=null;N.ps=3.4}else if(a.t>60)fim();else if(!N.path||N.pi>=N.path.length)N.go(...a.h.out)}
  else if(a.f===2){/* parado na frente: ela aprende a prender o ar */N.ear=0;a.w+=dt;N.path=null;N.pw=1;N.h+=dif(N.h,Math.atan2(a.h.x-N.p.x,a.h.z-N.p.z))*Math.min(1,dt*3);if(P.state==='livre'){a.f=3;return}if(!P.hold&&a.w>.8&&!a.r){a.r=1;A.play('growl3',{x:N.p.x,z:N.p.z,v:.8,rate:.6});this.say(this.input.touch?'Ele ouve a respiração. Segure o pulmão!':'Ele ouve a respiração. Segure ESPAÇO!',3)}if(P.hold)a.q=(a.q||0)+dt;if((a.q||0)>2.2||a.w>9){a.f=4;const c=[[1.5,18],[28.5,18],[20,9.5]].map(q=>[Math.hypot(q[0]-N.p.x,q[1]-N.p.z),q]).sort((x,y)=>y[0]-x[0])[1][1];N.go(...c);this.say('Ele está indo embora.',3)}}
  else if(a.f===3){/* saiu antes da hora */F.aula=2;this.au=null;N.t=20}
  else if(a.f===4){N.ear=0;if(N.dist()>8||!N.path||N.pi>=N.path.length)fim('Funcionou. Mas se eu usar sempre o mesmo lugar, ele vai aprender.')}}
})}
export {NOME};
