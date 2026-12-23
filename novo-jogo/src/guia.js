// Diz à jogadora o que fazer: caderno no começo do capítulo, objetivo sempre à vista, seta até o alvo e aula passo a passo.
import {THREE,clamp} from './gfx.js';import {DOORS,ROOMS} from './world.js';import {A} from './audio.js';import {meta} from './dicas.js';
const $=q=>document.querySelector(q),V=new THREE.Vector3();
/* o que ela sabe ao começar cada capítulo */
export const CADERNO={
1:['O que eu vim fazer aqui',['<b>Achar o que mamãe deixou para mim.</b> A carta diz que está no lugar onde eu nasci.','<b>Achar outra saída.</b> A porta da frente se trancou atrás de mim.','<b>Não ser vista.</b> Tem um homem andando lá dentro e eu não tenho como me defender. Se ele vier: correr, sumir da vista dele e me esconder.']],
2:['O que eu preciso fazer aqui',['<b>Tocar o sino da torre.</b> O monta-cargas subiu sozinho, e só o sino chama ele de volta.','<b>Descobrir como abrir a torre.</b> A dona da casa guarda as chaves. O diário dela deve dizer onde.','<b>Não fazer barulho.</b> A Baronesa não enxerga, mas sente quem se mexe. Se ela chegar perto: parar e prender o ar.']],
3:['O que eu preciso fazer aqui',['<b>Abrir a porta viva.</b> Ela pede três partes: um coração, uma mão e um olho.','<b>Procurar cada parte.</b> O Barão as espalhou pelo hospital dele.','<b>Ficar limpa.</b> O Barão é lento, mas segue o cheiro de sangue. Toda vez que eu me sujar, lavar as mãos numa pia.']]};
export const caderno=n=>[CADERNO[n][0],`<ol class="cad">${CADERNO[n][1].map(t=>`<li>${t}</li>`).join('')}</ol>`];
export class Guia{
 constructor(G){this.G=G;this.el=$('#alvo');this.se=$('#seta');this.zera();this.el.onclick=()=>{if(G.playing&&!G.paused&&!G.dead&&!G.ui.open){G.paused=true;G.falta(()=>{G.ui.close(true);G.paused=false})}}}
 zera(){this.k=null;this.au=null;this.show=0;this.el.classList.remove('on','novo')}
 /* sala e ponto do objetivo de agora; se o lugar é segredo, só aparece depois de todas as pistas */
 alvo(m=meta(this.G)){const G=this.G;if(!m.a||m.seg&&(G.F['pi'+m.i]||0)<m.d.length)return null;const o=G.W.inter.find(q=>q.id===m.a);if(!o)return null;const s=G.W.roomAt(o.x,o.z)||Object.keys(ROOMS).find(id=>{const r=ROOMS[id].r;return o.x>=r[0]-.3&&o.x<=r[2]+.3&&o.z>=r[1]-.3&&o.z<=r[3]+.3});return{o,s}}
 /* por qual porta seguir */
 rumo(s){const G=this.G,a=G.room;if(!a||a===s)return null;for(const livre of[1,0]){const de={[a]:null},f=[a];while(f.length){const c=f.shift();if(c===s)break;for(const d of DOORS){const n=d.a===c?d.b:d.b===c?d.a:null;if(!n||n in de)continue;const D=G.W.over[d.id];if(livre&&D?.locked&&!G.has(D.lock))continue;de[n]=[c,d];f.push(n)}}if(!(s in de))continue;let c=s,d=null;while(de[c]){d=de[c][1];c=de[c][0]}return d}return null}
 /* aula: um gesto de cada vez, e só passa quando ela faz */
 aula(){const G=this.G,P=G.pl;if(G.F.tuto||G.cap!==1){this.au=null;return}const t=G.input.touch;this.au={i:0,t:0,r:0,x:P.p.x,z:P.p.z,y:G.fy||0,L:[
  [t?'Ande: arraste o dedo no lado esquerdo da tela.':'Ande com W A S D.',a=>Math.hypot(P.p.x-a.x,P.p.z-a.z)>1],
  ...(G.opt.cam?[[t?'Olhe em volta: arraste o dedo no lado direito.':'Olhe em volta com o mouse. Clique na tela para prender o cursor.',a=>Math.abs(Math.sin(((G.fy||0)-a.y)/2))>.2]]:[]),
  [t?'Siga a seta até a planta na parede e toque no botão claro.':'Siga a seta até a planta na parede e aperte E.',()=>G.has('mapa')||G.F.registro],
  [t?'Para correr, leve o dedo além da borda do círculo.':'Segure Shift para correr.',()=>G.input.run&&G.input.mag>.4],
  [t?'Toque na bolsa, no alto. No mapa, o círculo vermelho mostra aonde ir.':'Aperte I para abrir a bolsa. No mapa, o círculo vermelho mostra aonde ir.',()=>G.F.viuBolsa]]}}
 passo(d){const G=this.G,a=this.au;if(!a||G.freezeT>0)return;const[t,ok]=a.L[a.i];a.t+=d;
  if(ok(a)&&a.t>.6){a.i++;a.t=a.r=0;a.x=G.pl.p.x;a.z=G.pl.p.z;a.y=G.fy||0;G.say('');if(a.i>=a.L.length||G.F.doses){this.au=null;G.F.tuto=1}return}
  if(G.perigo>.3)return;/* não insiste para sempre nos gestos, só no que faz a história andar */if(a.t>26&&a.i!==a.L.findIndex(l=>l[0].includes('planta'))){a.t=99;a.i++;a.t=a.r=0;if(a.i>=a.L.length){this.au=null;G.F.tuto=1}return}
  if((a.r-=d)<0&&!$('#sub').classList.contains('on')){a.r=1.4;G.say(t,6)}}
 tick(d){const G=this.G,P=G.pl;this.passo(d);const m=meta(G),al=this.alvo(m),k=G.cap+'.'+m.i;
  if(this.k!==k){const novo=this.k!==null;this.k=k;this.show=8;this.el.innerHTML=`<small>${novo?'Novo objetivo':'Objetivo'}</small><span>${m.t}</span>${al&&al.s?`<em>${ROOMS[al.s].n}</em>`:''}`;this.sa=al?.s;this.el.classList.remove('novo');void this.el.offsetWidth;this.el.classList.add('novo');if(novo)A.play('page',{v:.5,dry:1,rate:.8})}
  else if(this.sa!==al?.s&&al?.s){this.sa=al.s;let e=this.el.querySelector('em');if(!e){e=document.createElement('em');this.el.append(e)}e.textContent=ROOMS[al.s].n}
  this.al=al}
 /* desenho por quadro: linha do objetivo e seta */
 hud(){const G=this.G,P=G.pl,vis=G.playing&&!G.dead&&!G.ended&&!G.ui.open&&P.state==='livre'&&(G.perigo||0)<.5;const c=this.el.classList;if(c.contains('on')!==vis)c.toggle('on',vis);
  const al=this.al,ens=vis&&al&&(G.opt.dif===0||G.cap===1&&meta(G).i<3);let q=null;if(ens){if(al.s===G.room)q=[al.o.x,(al.o.y||1)+.42,al.o.z];else{const d=this.rumo(al.s);if(d)q=[d.x,1.75,d.z]}}
  if(!q||Math.hypot(q[0]-P.p.x,q[2]-P.p.z)<.75){this.se.classList.remove('on');return}
  V.set(...q).project(G.cam);const W=innerWidth,H=innerHeight,tras=V.z>1;let x=V.x*(tras?-1:1),y=V.y*(tras?-1:1);if(tras){const m=Math.max(Math.abs(x),.001);x=x/m;y=-.5}const fora=tras||Math.abs(x)>.86||Math.abs(y)>.78;let r=0;if(fora){const px=clamp(x,-.86,.86),py=clamp(y,-.5,.62);r=Math.atan2(x-0,-(y-0)*H/W*-1)*180/Math.PI;if(tras)r=x>0?90:-90;else r=Math.abs(x)>.86?(x>0?90:-90):y>0?0:180;x=px;y=py}else r=180;
  this.se.style.transform=`translate(${((x+1)/2*W).toFixed(1)}px,${((1-y)/2*H).toFixed(1)}px) rotate(${r}deg)`;this.se.classList.add('on')}
}
