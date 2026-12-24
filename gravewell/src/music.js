// Trilha: faixas longas tocam em fluxo; o tema de perto e o de caçada de cada perseguidor ficam prontos na memória.
import {clamp,rnd} from './gfx.js';import {A} from './audio.js';
/* loops: [arquivo, duração do laço em s]; o arquivo traz .3 s de folga antes e depois do laço */
import LOOPS from './loops.json';
/* a caçada entra no trecho cheio, não no começo do laço */const INI={caca1:27.234},PRE=.3,FOE={1:['perto1','caca1'],2:['perto2','caca2'],3:['perto3','caca3']},EX={1:['ex1c','ex1b','ex1a'],2:['ex2c','ex2b','ex2a'],3:['ex3c','ex3a','ex3b']},/* cada gravação no mesmo volume */GN={ex1a:2.1,ex1b:1.45,ex1c:.95,ex2a:1.2,ex2b:1.8,ex2c:.9,ex3a:1.35,ex3b:1.45,ex3c:.95};
class Music{
 constructor(){this.vol=.8;this.buf={};this.raw={};this.cur=null;this.want=null;this.near=0;this.ch=0;this.rest=1.5;this.k=0;this.cap=0}
 /* baixa os dois temas do capítulo sem travar o jogo */
 prep(cap){this.cap=cap;this.k=0;for(const n of FOE[cap]||[])if(!this.raw[n]&&!this.buf[n])this.raw[n]=fetch(`snd/mus/${n}.mp3`).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);if(A.c)this.decode()}
 async decode(){for(const n of FOE[this.cap]||[])if(!this.buf[n]&&this.raw[n]){const p=this.raw[n];const b=await p;delete this.raw[n];if(b)try{this.buf[n]=await A.c.decodeAudioData(b)}catch(e){}}for(const n in this.buf)if(!FOE[this.cap]?.includes(n)&&!this.on?.[n])delete this.buf[n]}
 /* chamado dentro do toque/clique: libera o áudio no celular */
 unlock(){if(this.el)return;const C=A.c,e=this.el=new window.Audio();e.preload='auto';e.crossOrigin='anonymous';this.g=C.createGain();this.g.gain.value=this.vol;this.g.connect(A.out);this.lp=C.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=20000;this.lp.connect(this.g);this.sg=C.createGain();this.sg.gain.value=0;C.createMediaElementSource(e).connect(this.sg).connect(this.lp);this.on={};this.decode();e.onended=()=>{if(this.cur&&!this.cur.loop){const f=this.cur.end;this.cur=null;f?.()}}}
 setVol(v){this.vol=v;if(this.g)this.g.gain.setTargetAtTime(v,A.c.currentTime,.1)}
 /* troca a faixa longa: some a anterior, entra a nova */
 stream(n,o={}){if(!this.el||this.cur?.n===n)return;const t=A.c.currentTime,out=this.cur?(o.out??.5):0;clearTimeout(this.sw);this.sg.gain.cancelScheduledValues(t);this.sg.gain.setTargetAtTime(0,t,Math.max(.01,out/3));this.cur=n?{n,...o}:null;this.hold=t+out+.1;this.sw=setTimeout(()=>{const e=this.el;if(!n){e.pause();return}e.src=`snd/mus/${n}.mp3`;e.loop=!!o.loop;e.play().catch(()=>{});const q=A.c.currentTime;this.sg.gain.cancelScheduledValues(q);this.sg.gain.setValueAtTime(0,q);this.sg.gain.setTargetAtTime(o.v??1,q+.02,(o.in??1.5)/3)},out*1000)}
 /* aba escondida ou tela apagada: silêncio */dorme(h){if(!A.c)return;if(h){this.el?.pause();A.c.suspend()}else{A.c.resume();if(this.cur)this.el?.play().catch(()=>{})}}
 stop(out=1){this.stream(null,{out})}
 loop(n){if(this.on[n])return this.on[n];const b=this.buf[n];if(!b)return null;const C=A.c,s=C.createBufferSource(),g=C.createGain(),f=C.createBiquadFilter();s.buffer=b;s.loop=true;s.loopStart=PRE;s.loopEnd=PRE+LOOPS[n];f.type='lowpass';f.frequency.value=600;g.gain.value=0;s.connect(f).connect(g).connect(this.lp);s.start(0,PRE+(INI[n]||0));return this.on[n]={s,g,f}}
 kill(n,t=.4){const o=this.on?.[n];if(!o)return;delete this.on[n];const c=A.c.currentTime;o.g.gain.cancelScheduledValues(c);o.g.gain.setTargetAtTime(0,c,t/3);o.s.stop(c+t*2)}
 /* corta tudo de uma vez (morte) */
 cut(){for(const n in this.on||{})this.kill(n,.05);this.near=this.ch=0;this.stop(.08)}
 /* o: perto 0..1 (perseguidor de verdade), falso 0..1 (medo mentindo), caca, abafa (escondida), jogo */
 tick(d,o){if(!this.el||!A.c)return;const t=A.c.currentTime,[P,X]=FOE[this.cap]||[];if(!P)return;
  if(o.caca){if(!this.ch){this.ch=1;this.kill(X,.1);const q=this.loop(X);if(q){q.f.frequency.value=20000;q.g.gain.setValueAtTime(0,t);q.g.gain.linearRampToValueAtTime(1,t+.12)}this.kill(P,.5)}}
  else if(this.ch){this.ch=0;this.kill(X,o.jogo?3.2:.6)}
  /* perto: cresce e abre conforme ele chega */const f=this.ch||!o.jogo?0:Math.max(o.perto||0,(o.falso||0)*.8),fk=(o.falso||0)>(o.perto||0);this.near+=(f-this.near)*(1-Math.exp(-d*(f>this.near?1.6:.7)));
  if(this.near>.02){const q=this.loop(P);if(q){q.g.gain.setTargetAtTime(1.15*Math.pow(this.near,.7),t,.12);q.f.frequency.setTargetAtTime(380*Math.pow(40,this.near),t,.2);/* a música falsa desafina */q.s.playbackRate.setTargetAtTime(fk?.915+Math.sin(t*2.6)*.022:1,t,.25)}}else if(this.on[P])this.kill(P,.8);
  this.lp.frequency.setTargetAtTime(o.abafa?750:20000,t,.18);
  /* exploração: sempre há uma faixa de suspense ao fundo; entre uma e outra, só um respiro */if(!o.jogo)return;const tenso=this.near>.5||this.ch;
  if(o.sala){if(this.cur?.n!==o.sala)this.stream(o.sala,{loop:true,v:.8,out:1.5,in:3})}
  else if(this.cur&&!this.cur.ex)this.stop(2);else if(!this.cur&&!tenso&&(this.rest-=d)<0){const L=EX[this.cap],n=L[this.k++%L.length];this.stream(n,{ex:1,in:3.5,v:GN[n]||1,end:()=>{this.rest=rnd(1.5,4)}});this.rest=rnd(1.5,4)}
  if(t>this.hold&&(this.cur?.ex||(this.cur&&this.cur.n===o.sala)))this.sg.gain.setTargetAtTime(this.ch?0:(this.cur.v??1)*(1-Math.min(1,this.near*1.25)),t,this.ch?.15:1.4)}
}
export const M=new Music();
