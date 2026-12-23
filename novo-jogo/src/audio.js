// Som: arquivos CC0 + sons sintetizados (órgão, telefone, perseguição, cantarolar).
import {clamp,rnd,pick} from './gfx.js';
const N='amb1 amb2 amb3 amb4 bell breath burble cough creak1 creak2 creakwood dclose1 dclose2 demon dopen1 dopen2 fx1 fx2 ghost glass gong gore1 gore2 gore3 growl1 growl2 growl3 grunt heart hit1 hit2 hit3 hit4 hit5 hit6 hstep5 hstep6 hstep7 hurt1 jingle jump key1 key2 locked mach metal1 metal2 page pick scream1 scream2 scream3 slam1 slam2 splash step0 step1 step2 step3 step4 switch tired water'.split(' ');
export const NOTE=[261.63,293.66,329.63,349.23,392,440,493.88,523.25];
class Audio{
 constructor(){this.b={};this.L={x:0,z:0,yaw:0,room:null};this.vol=.9;this.chase=0;this.raw={}}
 async load(cb){let n=0;await Promise.all(N.map(async k=>{try{this.raw[k]=await (await fetch('snd/'+k+'.mp3')).arrayBuffer()}catch(e){}cb?.(++n/N.length)}))}
 start(){if(this.c){this.c.resume();return this.ready}return this.ready=this.begin()}
 async begin(){const C=this.c=new (window.AudioContext||window.webkitAudioContext)();C.resume();this.out=C.createGain();this.out.gain.value=this.vol;const cp=C.createDynamicsCompressor();cp.threshold.value=-10;cp.ratio.value=6;this.out.connect(cp).connect(C.destination);
  /* reverberação de corredor */const len=C.sampleRate*2.2,ir=C.createBuffer(2,len,C.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)}this.rv=C.createConvolver();this.rv.buffer=ir;const rg=C.createGain();rg.gain.value=.32;this.rv.connect(rg).connect(this.out);
  await Promise.all(Object.keys(this.raw).map(async k=>{try{this.b[k]=await C.decodeAudioData(this.raw[k])}catch(e){}}));this.raw={};this.amb(this.ak0||'amb1')}
 setVol(v){this.vol=v;if(this.out)this.out.gain.value=v}
 /* x,z = posição no mundo (some com a distância; paredes abafam) */
 spat(o){let g=o.v??1,pan=o.pan||0,lp=20000;if(o.x!==undefined){const dx=o.x-this.L.x,dz=o.z-this.L.z,d=Math.hypot(dx,dz),r=o.r||16;g*=clamp(1-d/r,0,1)**1.4;pan=clamp((dx*Math.cos(this.L.yaw)-dz*Math.sin(this.L.yaw))/6,-.85,.85);if(o.occ)lp=o.occ}return{g,pan,lp}}
 play(k,o={}){const C=this.c;if(!C||!this.b[k])return null;const p=this.spat(o);if(p.g<.004&&!o.loop)return null;const s=C.createBufferSource(),g=C.createGain(),f=C.createBiquadFilter(),n=C.createStereoPanner();s.buffer=this.b[k];s.playbackRate.value=(o.rate||1)*(o.flat?1:rnd(.95,1.05));s.loop=!!o.loop;f.type='lowpass';f.frequency.value=p.lp;g.gain.value=p.g;n.pan.value=p.pan;s.connect(f).connect(g).connect(n).connect(this.out);if(!o.dry)n.connect(this.rv);const t=C.currentTime+(o.delay||0);s.start(t,o.off||0);if(o.dur){g.gain.setValueAtTime(p.g,t+o.dur*.6);g.gain.linearRampToValueAtTime(0,t+o.dur);s.stop(t+o.dur)}return{s,g,f,n,o}}
 amb(k,v=.26){if(!this.c||this.ak===k)return;this.ak=k;const t=this.c.currentTime;if(this.a){const a=this.a;a.g.gain.setTargetAtTime(0,t,1.2);setTimeout(()=>{try{a.s.stop()}catch(e){}},6000)}this.a=this.play(k,{v:.001,loop:true,flat:1});this.a?.g.gain.setTargetAtTime(v,t,1.5)}
 tone(f,d,o={}){const C=this.c;if(!C)return;const t=C.currentTime+(o.delay||0),p=this.spat(o),g=C.createGain(),n=C.createStereoPanner(),l=C.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp||p.lp;n.pan.value=p.pan;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p.g*.2,t+(o.a||.03));g.gain.setValueAtTime(p.g*.2,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);for(const[m,a,w]of o.parts||[[1,1,'sine']]){const s=C.createOscillator(),q=C.createGain();s.type=w;s.frequency.value=f*m;q.gain.value=a;if(o.vib){const v=C.createOscillator(),vg=C.createGain();v.frequency.value=5.2;vg.gain.value=f*o.vib;v.connect(vg).connect(s.frequency);v.start(t);v.stop(t+d)}s.connect(q).connect(l);s.start(t);s.stop(t+d+.05)}l.connect(g).connect(n);n.connect(this.out);n.connect(this.rv)}
 organ(i,o={}){this.tone(NOTE[i],o.d||.75,{v:.9,parts:[[1,.6,'square'],[2,.35,'square'],[.5,.5,'sawtooth'],[1.006,.5,'sawtooth']],lp:2100,...o})}
 hum(i,o){this.tone(NOTE[i]/2,.8,{v:1.5,a:.14,vib:.012,parts:[[1,1,'triangle'],[2,.14,'sine']],lp:850,...o})}
 box(i,o){this.tone(NOTE[i]*2*(o?.det||1),.9,{v:.9,a:.002,parts:[[1,1,'sine'],[3.01,.35,'sine'],[5.4,.12,'sine']],...o})}
 ring(o){for(let k=0;k<2;k++)for(let j=0;j<13;j++)this.tone(j%2?1180:940,.05,{...o,delay:k*.75+j*.045,a:.003,v:(o.v||1)*1.1,parts:[[1,1,'triangle'],[2.7,.4,'sine']]})}
 tick(dt,o){if(!this.c)return;
  /* coração */this.ht=(this.ht||0)-dt;if(o.panic>.22&&this.ht<=0){this.ht=1.25-o.panic*.85;this.play('heart',{v:.25+o.panic*.75,rate:1+o.panic*.45,dry:1,dur:.55})}}
}
export const A=new Audio();
