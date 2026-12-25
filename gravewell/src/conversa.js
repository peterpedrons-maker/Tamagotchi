// Conversas: caixa de fala embaixo, a cena viva atrás, respostas para escolher. O mundo espera enquanto alguém fala.
import {A} from './audio.js';
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e};
const VOZ={Tomé:[104,'sawtooth',620],Helena:[205,'triangle',1100],moca:[233,'triangle',1500],mae:[176,'triangle',900],casa:[88,'sawtooth',520]};
export function installConversa(C){Object.assign(C.prototype,{
 /* roteiro recebe {diz,escolhe}; o = {cut, ator, radio, luz} */
 async conversa(roteiro,o={}){if(this.conv||this.dead)return false;const G=this,w=el('div','fala'),nm=el('b'),tx=el('p'),op=el('div','ops'),sg=el('i','sg');w.append(nm,tx,op,sg);let rej=null,alvo='',n=0,fim=null,quem='',bl=0,falta=0;
  const mostra=k=>{n=k;tx.innerHTML='';tx.append(alvo.slice(0,k));const r=el('span','',''),t=alvo.slice(k);r.textContent=t;tx.append(r);w.classList.toggle('ok',k>=alvo.length&&!op.children.length)};
  const toca=()=>{if(op.children.length)return;if(n<alvo.length){mostra(alvo.length);return}const f=fim;fim=null;f?.()};
  const api={diz:(q,t)=>new Promise((r,x)=>{rej=x;quem=q;nm.textContent=q||'';w.classList.toggle('pensa',!q);op.innerHTML='';alvo=t;falta=0;mostra(0);fim=r}),
   escolhe:L=>new Promise((r,x)=>{rej=x;op.innerHTML='';mostra(alvo.length);w.classList.remove('ok');op.classList.toggle('duas',L.length>4);L.forEach((t,i)=>{const b=el('button','',t);b.onclick=e=>{e.stopPropagation();A.play('pick',{v:.5,dry:1});op.innerHTML='';r(i)};op.append(b)})}),
   so:t=>{A.play(t,{v:.8,dry:1})}};
  this.ui.sub('',0);this.ui.show(w,'fl',()=>rej?.('fechou'),true);const ov=w.closest('#ov');ov.onpointerdown=e=>{if(!e.target.closest('.ops'))toca()};this.ui.kb=c=>{const m=/^Digit([1-8])$/.exec(c),B=[...op.children];if(m&&B[m[1]-1])return B[m[1]-1].click();if(B.length){const i=B.indexOf(document.activeElement);if(c==='ArrowDown'||c==='ArrowUp'||c==='KeyS'||c==='KeyW')B[(i+(c==='ArrowDown'||c==='KeyS'?1:B.length-1)+(i<0&&c!=='ArrowDown'&&c!=='KeyS'?1:0))%B.length].focus();else if((c==='KeyE')&&i>=0)B[i].click();return}if(c==='KeyE'||c==='Space'||c==='Enter')toca()};
  const brilho=v=>{for(const i of this.W.inter)if(i.spr)i.spr.visible=v};const vis=this.pl.act.g.visible;if(o.cut){brilho(false);this.cut=o.cut;this.pl.act.g.visible=false}
  this.conv={ator:o.ator,tick:d=>{if(n<alvo.length){falta+=d*38;while(falta>=1&&n<alvo.length){falta--;n++}mostra(n);const v=quem&&(VOZ[quem]||VOZ[(o.vozes||{})[quem]||o.voz||'moca']);if(v&&(bl-=d)<0&&/[a-zà-ú]/i.test(alvo[n-1]||'')){bl=.085;A.tone(v[0]*(.9+Math.random()*.28),.07,{v:o.radio&&quem!=='Helena'?.5:.42,dry:1,a:.012,lp:o.radio&&quem!=='Helena'?1500:v[2],parts:[[1,1,v[1]],[2.02,.35,'sine']]})}}
   const a=o.ator;if(a){if(a.face)a.face.talk=!!quem&&quem!=='Helena'&&n<alvo.length;a.update(d);this.conv.move?.(d)}if(o.luz){const s=this.L.spot;s.intensity=o.luz.i;s.position.set(...o.luz.p);s.target.position.set(...o.luz.a)}}};
  if(o.radio)A.arrasto(.5,{v:.5,f:2600,q:.8});
  let ok=true;try{await roteiro(api)}catch(e){ok=false;if(e!=='fechou')console.error(e)}finally{rej=null;this.conv=null;if(o.ator?.face)o.ator.face.talk=false;if(o.cut){brilho(true);this.cut=null;this.pl.act.g.visible=vis;this.fReset=1;this.camCut=true;this.pickZone(true)}if(this.ui.open&&document.querySelector('#ov').classList.contains('fl'))this.ui.close(true)}if(o.radio)A.play('switch',{v:.6,dry:1});return ok}
})}
