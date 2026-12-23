// Kit de interface: molduras, placas, bandejas e ícones desenhados em pixel, com a cara de cada capítulo.
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);return c};
const R=(a,b)=>a+Math.random()*(b-a),pk=a=>a[Math.random()*a.length|0];
const tools=g=>{const p=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 const l=(x0,y0,x1,y1,c,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)p(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,c)};
 const o=(cx,cy,r,c,ry=r)=>{for(let y=-ry;y<=ry;y++){const q=Math.round(Math.sqrt(Math.max(0,1-(y*y)/((ry+.3)*(ry+.3))))*r);p(cx-q,cy+y,q*2+1,1,c)}};return{p,l,o}};
/* contorno escuro em volta do desenho */
const outline=(g,w,h,c=[10,7,6])=>{const d=g.getImageData(0,0,w,h),s=d.data,b=new Uint8Array(w*h);for(let i=0;i<w*h;i++)b[i]=s[i*4+3]>40?1:0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!b[i]&&((x&&b[i-1])||(x<w-1&&b[i+1])||(y&&b[i-w])||(y<h-1&&b[i+w]))){s[i*4]=c[0];s[i*4+1]=c[1];s[i*4+2]=c[2];s[i*4+3]=255}}g.putImageData(d,0,0)};
const key=(t,a,b,d,bow)=>{const{p,o}=t;bow==='osso'?(o(12,7,4,a),o(20,7,4,a),p(12,6,9,5,a)):(o(16,8,7,a),o(16,8,5,b),g0(t,16,8,3));p(15,14,4,14,a);p(18,14,1,14,b);p(19,21,4,2,a);p(19,25,5,3,a);p(15,14,1,12,d);p(13,14,8,2,b)};
const g0=(t,x,y,r)=>{t.g.save();t.g.globalCompositeOperation='destination-out';t.o(x,y,r,'#000');t.g.restore()};
const petals=(t,n,r,q,c,d,cy=11)=>{for(let k=0;k<n;k++){const a=k/n*6.283;t.o(Math.round(16+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r),q,k%2?c:d)}};
const stem=t=>{t.l(16,16,15,30,'#4c5a33',2);t.o(20,24,3,'#5d6e3c',1);t.o(11,26,3,'#5d6e3c',1)};
const IC={
 lanterna(t){const{p,o}=t;p(3,13,16,8,'#4d5358');p(3,13,16,2,'#7a8288');p(3,19,16,2,'#33383c');for(let k=5;k<17;k+=3)p(k,15,1,4,'#33383c');p(9,11,4,2,'#a5231e');p(19,10,6,14,'#6a7278');p(19,10,6,2,'#949da3');p(25,11,3,12,'#ffe7a0');p(26,13,2,6,'#fff8df')},
 mapa(t){const{p,l}=t;p(4,7,8,20,'#cdbf99');p(12,5,8,20,'#e2d6b2');p(20,7,8,20,'#c2b38a');l(6,12,11,12,'#6b5b3d');l(11,12,11,20,'#6b5b3d');l(14,9,18,9,'#6b5b3d');l(14,9,14,19,'#6b5b3d');l(14,19,24,19,'#6b5b3d');l(22,12,25,15,'#a01512',2);l(25,12,22,15,'#a01512',2);p(6,22,5,3,'#8b7a55')},
 chave_cir(t){key(t,'#aeb6b8','#767f82','#dfe6e6');t.p(14,2,5,2,'#a01512');t.p(20,24,4,5,'#8c1210');t.p(21,29,1,2,'#8c1210')},
 chave_13(t){key(t,'#b08f45','#735a26','#dcc27a');const{p}=t;p(3,14,10,13,'#d8cfb4');p(3,14,10,1,'#fff7dc');p(5,18,1,6,'#7a1012');p(8,18,3,1,'#7a1012');p(10,18,1,6,'#7a1012');p(8,20,3,1,'#7a1012');p(8,23,3,1,'#7a1012')},
 chave_mc(t){key(t,'#6d655c','#443e38','#968c80');const{p}=t;p(3,13,10,14,'#8c1210');p(7,15,2,8,'#f0e6c6');p(5,20,6,2,'#f0e6c6');p(6,22,4,1,'#f0e6c6');p(7,23,2,2,'#f0e6c6')},
 chave_atelie(t){key(t,'#b08f45','#735a26','#dcc27a');const{p}=t;p(11,3,5,8,'#e6dcbc');p(11,11,2,4,'#e6dcbc');p(15,11,1,3,'#cfc4a0');p(19,24,5,5,'#e6dcbc')},
 chave_cripta(t){key(t,'#5d6064','#34373b','#8b9095');const{p,o}=t;o(16,8,5,'#d5cdb6');p(13,7,2,3,'#120c0c');p(18,7,2,3,'#120c0c');p(14,12,5,2,'#d5cdb6');p(15,12,1,2,'#120c0c');p(17,12,1,2,'#120c0c')},
 chave_torre(t){key(t,'#d9ceb0','#a3946f','#f5edd4','osso')},
 alavanca(t){const{p,l,o}=t;l(9,26,21,9,'#5f6468',3);l(9,25,21,8,'#8d9499',1);o(23,7,4,'#a5231e');p(21,5,2,2,'#e25a50');p(4,24,10,5,'#4b4038');p(4,24,10,1,'#7a6a5a');p(6,26,2,2,'#1c1714')},
 fusivel(t){const{p}=t;p(4,12,5,9,'#9a8a55');p(23,12,5,9,'#9a8a55');p(4,12,5,2,'#d4c17c');p(23,12,5,2,'#d4c17c');p(9,11,14,11,'#e4dfd0');p(9,11,14,2,'#fffdf2');p(9,20,14,2,'#a9a390');p(12,15,8,3,'#a01512');p(1,15,3,3,'#6d6238');p(28,15,3,3,'#6d6238')},
 atadura(t){const{p,o}=t;o(13,16,9,'#d9d0ba');o(13,16,6,'#bdb297');o(13,16,4,'#d9d0ba');o(13,16,2,'#6b5f4a');p(13,24,15,3,'#d9d0ba');p(26,23,3,5,'#bdb297');p(20,9,8,8,'#a01512');p(22,11,4,4,'#f0e6c6');p(23,10,2,6,'#f0e6c6');p(21,12,6,2,'#f0e6c6')},
 calmante(t){const{p}=t;p(10,12,13,17,'#5b3417');p(11,13,3,15,'#9a6230');p(13,8,7,4,'#6e4420');p(12,6,9,3,'#231d1a');p(14,1,5,5,'#8c1210');p(10,17,13,8,'#ddd2b1');p(12,19,9,1,'#6b5b3d');p(12,21,7,1,'#6b5b3d');p(12,23,8,1,'#6b5b3d')},
 f_0(t){stem(t);const{o,p}=t;o(16,10,8,'#7c0f14');o(13,8,4,'#a31c22');o(20,9,4,'#94161c');o(16,13,5,'#a31c22');o(16,9,3,'#5c090d');p(15,8,3,1,'#c23a3e')},
 f_1(t){stem(t);const{l,o,p}=t;for(const[x,y]of[[6,6],[26,6],[16,1],[9,16],[23,16]]){l(16,13,x,y,'#e9e4d4',3);l(16,13,x,y,'#c5bfa8',1)}for(const x of[13,16,19]){l(16,12,x,5,'#c9b45a');p(x-1,4,2,2,'#8a5a1e')}},
 f_2(t){stem(t);petals(t,9,6,3,'#c56a70','#a84a54');petals(t,6,3,2,'#e09aa0','#c56a70');t.p(13,15,7,5,'#4c5a33')},
 f_3(t){stem(t);const{o,p}=t;o(10,10,6,'#d2401a');o(22,10,6,'#c23514');o(16,6,6,'#e2562a');o(16,14,6,'#d2401a');o(16,10,3,'#14100f');for(const[x,y]of[[12,8],[20,8],[12,13],[20,13]])p(x,y,1,1,'#14100f')},
 vela_off(t){const{p}=t;p(12,10,8,19,'#a79c80');p(12,10,2,19,'#c0b595');p(18,10,2,19,'#7d745d');p(10,12,2,8,'#a79c80');p(20,11,2,5,'#a79c80');p(15,6,2,4,'#1c1512');p(8,28,16,3,'#5a4a2a')},
 vela_on(t){const{p,o}=t;p(12,13,8,16,'#e6dcbc');p(12,13,2,16,'#fffbe4');p(18,13,2,16,'#b8ab86');p(10,15,2,8,'#e6dcbc');p(20,14,2,6,'#e6dcbc');o(16,7,3,'#ff9a35',5);o(16,8,1,'#fff2b0',3);p(16,0,1,3,'#ff9a35');p(8,28,16,3,'#a98d45')},
 bolsa(t){const{p,o}=t;p(10,5,12,2,'#7a4f32');p(9,6,2,6,'#7a4f32');p(21,6,2,6,'#7a4f32');p(3,12,26,16,'#5b3420');p(3,12,26,3,'#7f4e31');p(3,25,26,3,'#3c2114');p(14,11,4,5,'#c9a44a');p(3,18,26,1,'#3c2114');p(6,20,5,5,'#d8cfb4');p(8,20,1,5,'#a01512');p(6,22,5,1,'#a01512')},
 pausa(t){const{p}=t;for(const x of[8,19]){p(x,5,6,22,'#6d655c');p(x,5,2,22,'#a89d8e');p(x+4,5,2,22,'#3c3630');p(x+2,7,1,1,'#1a1512');p(x+2,24,1,1,'#1a1512')}},
 pulmao(t){const{p,o}=t;p(15,2,3,11,'#c9b9a0');for(let y=3;y<12;y+=2)p(15,y,3,1,'#8d7b62');o(9,18,6,'#9c2a2a',9);o(23,18,6,'#9c2a2a',9);o(8,15,2,'#c65048',4);o(22,15,2,'#c65048',4);p(13,12,7,2,'#c9b9a0');p(15,14,3,14,'#1a0d0c')},
 nota(t){const{p}=t;p(6,3,20,26,'#d8cba6');p(6,3,20,1,'#fff6d8');p(23,3,3,3,'#a3946f');for(let y=9;y<25;y+=3)p(9,y,y%2?14:11,1,'#5b4c33');p(17,21,7,5,'#8c1210')},
 mao(t){const{p}=t;for(let k=0;k<4;k++)p(9+k*4,[7,4,5,8][k],3,14,'#d9cdb2');p(9,15,15,11,'#d9cdb2');p(4,14,3,8,'#d9cdb2');p(6,19,4,4,'#d9cdb2');p(11,26,11,4,'#8c1210');p(9,22,15,4,'#b9a98a')},
 cadeado(t){const{p}=t;p(10,4,12,3,'#8b8f92');p(9,6,3,9,'#8b8f92');p(20,6,3,9,'#8b8f92');p(6,14,20,15,'#6a4a2e');p(6,14,20,2,'#a07546');p(14,18,4,4,'#140e0a');p(15,21,2,5,'#140e0a')}};
const C={};export const icon=n=>C[n]??=cv(32,32,(g)=>{const t=tools(g);t.g=g;(IC[n]||IC.nota)(t);outline(g,32,32)}).toDataURL();

/* ---------- materiais ---------- */
const PAL={1:{a:'#6b5646',hi:'#a08a76',lo:'#2a1e17',n:['#8a4a26','#5c3018','#746659','#4a3a30'],riv:'#9a8f82',plate:['#d9d3bf','#f3eeda','#8f8874','#7a3a1c'],dark:['#33413c','#51625b','#1a2320','#6b3a20'],slot:['#5a615f','#8d9794','#272c2b'],bg:'#191512'},
 2:{a:'#4a2c1b',hi:'#7d5333',lo:'#1a0d07',n:['#5a3822','#3a2013','#432818'],riv:'#d2ae58',plate:['#b8974c','#ecd592','#6b5222','#4a3512'],dark:['#4a1c20','#74343a','#260b0e','#8a6a2c'],slot:['#4b1a20','#a98d45','#220a0d'],bg:'#150d0b'}};
const noise=(g,w,h,cs,n,m=3)=>{for(let k=0;k<n;k++){g.fillStyle=pk(cs);g.globalAlpha=R(.12,.5);g.fillRect(R(0,w)|0,R(0,h)|0,1+R(0,m)|0,1+R(0,m)|0)}g.globalAlpha=1};
const chip=(t,x,y,r,c,d)=>{for(let k=0;k<r*4;k++)t.p(x+R(-r,r),y+R(-r,r)*.7,R(1,3)|0,R(1,2)|0,Math.random()<.6?c:d)};
const frame=c=>cv(48,48,(g,w)=>{const P=PAL[c],t=tools(g),{p,o}=t;p(0,0,48,48,P.lo);p(1,1,46,46,P.a);noise(g,48,48,P.n,170);p(1,1,46,1,P.hi);p(1,1,1,46,P.hi);p(1,46,46,1,P.lo);p(46,1,1,46,P.lo);p(9,9,30,30,P.hi);p(10,10,29,29,P.lo);
 if(c===2){/* sulco entalhado e cantoneiras de latão */p(5,5,38,1,P.lo);p(5,42,38,1,P.lo);p(5,5,1,38,P.lo);p(42,5,1,38,P.lo);for(const[x,y,sx,sy]of[[1,1,1,1],[46,1,-1,1],[1,46,1,-1],[46,46,-1,-1]])for(let k=0;k<13;k++){const n=k<5?5:13-k;p(sx>0?x:x-n+1,y+k*sy,n,1,k<2?'#ecd592':'#a98d45')}for(let k=17;k<33;k+=5){p(k,3,2,2,P.riv);p(k,44,2,2,P.riv);p(3,k,2,2,P.riv);p(44,k,2,2,P.riv)}}
 for(const x of[5,42])for(const y of[5,42]){o(x,y,2,P.lo);o(x,y,1,P.riv);p(x-1,y-1,1,1,'#fff3d0')}if(c===1){for(const k of[24]){for(const[x,y]of[[k,5],[k,42],[5,k],[42,k]]){o(x,y,1,P.lo);p(x-1,y-1,2,2,P.riv)}}chip(t,14,3,4,'#8a4a26','#5c3018');chip(t,35,44,5,'#8a4a26','#5c3018')}g.clearRect(12,12,24,24)});
const plate=(m,c,red)=>cv(40,24,(g,w,h)=>{const[a,hi,lo,rs]=red?['#8c1512','#c23a30','#4a0806','#2c1210']:m,t=tools(g),{p}=t;p(0,1,w,h-2,'#0b0807');p(1,0,w-2,h,'#0b0807');p(1,1,w-2,h-2,lo);p(1,1,w-2,h-3,a);p(2,1,w-4,1,hi);p(1,2,1,h-5,hi);noise(g,1,1,[a],1);p(3,3,w-6,1,lo);p(3,h-5,w-6,1,lo);p(3,3,1,h-7,lo);p(w-4,3,1,h-7,lo);if(c===1){chip(t,3,3,2,rs,'#241209');chip(t,w-4,h-4,3,rs,'#241209');chip(t,w-6,2,1.5,rs,'#241209')}else for(const x of[2,w-4])for(const y of[2,h-5])p(x,y,2,2,rs)});
const slot=c=>cv(32,32,(g,w)=>{const[a,hi,lo]=PAL[c].slot,{p}=tools(g);p(0,0,32,32,lo);p(0,31,32,1,hi);p(31,0,1,32,hi);p(1,1,30,30,hi);p(2,2,29,29,lo);p(4,4,26,26,a);noise(g,32,32,c===1?['#49504e','#6d7674','#7a3a1c']:['#5a222a','#38131a'],110);p(0,0,32,1,'#0b0807');p(0,0,1,32,'#0b0807')});
const tile=c=>cv(64,64,g=>{g.fillStyle=PAL[c].bg;g.fillRect(0,0,64,64);noise(g,64,64,c===1?['#2a221c','#0e0b09','#33241a']:['#24140f','#0c0605','#2e1a12'],420,c===1?3:9);if(c===2)for(let k=0;k<26;k++){g.fillStyle='rgba(60,34,20,.35)';g.fillRect(R(0,64)|0,R(0,64)|0,R(12,40)|0,1)}});
const paper=c=>cv(128,128,g=>{g.fillStyle=c===1?'#cbbf9d':'#c9b283';g.fillRect(0,0,128,128);noise(g,128,128,c===1?['#b8aa84','#ddd3b4','#a8986f']:['#b09765','#dcc89a','#967c4a'],900,3);for(let k=0;k<4;k++){g.strokeStyle='rgba(95,65,25,.14)';g.lineWidth=3;g.beginPath();g.arc(R(0,128),R(0,128),R(9,24),0,6.3);g.stroke()}});
const manila=cv(64,64,g=>{g.fillStyle='#8a7448';g.fillRect(0,0,64,64);noise(g,64,64,['#7a653b','#9c8656','#6c5832'],420)});
const knob=(c,red)=>cv(48,48,(g)=>{const[a,hi,lo,rs]=red?['#8c1512','#c23a30','#4a0806','#2c1210']:PAL[c].dark,t=tools(g),{o,p}=t;o(24,24,22,'#0b0807');o(24,24,21,c===1?'#8a7d6d':'#a98d45');o(24,25,20,c===1?'#4a4038':'#5a4319');o(24,24,18,lo);o(24,23,17,a);o(20,16,8,hi,4);o(24,25,16,a);if(c===1){chip(t,9,34,3,'#7a3a1c','#241209');chip(t,38,13,2,'#7a3a1c','#241209')}});
const clip=cv(40,20,g=>{const{p}=tools(g);p(12,0,16,8,'#6f757a');p(12,0,16,2,'#a9b0b5');p(17,2,6,4,'#1a1512');p(2,8,36,10,'#7f868b');p(2,8,36,2,'#b9c0c5');p(2,16,36,2,'#4a5054');p(5,11,2,3,'#33383c');p(33,11,2,3,'#33383c');outline(g,40,20)});
const syr=c=>cv(96,16,g=>{const{p}=tools(g);if(c===1){p(0,7,8,2,'#9aa3a8');p(8,4,4,8,'#8b9499');p(12,2,72,12,'#c9d2d0');p(13,3,70,10,'#1a1512');for(let x=20;x<82;x+=8)p(x,2,1,3,'#c9d2d0');p(84,1,2,14,'#8b9499');p(86,6,6,4,'#8b9499');p(92,2,3,12,'#8b9499')}else{p(4,12,88,3,'#a98d45');p(4,12,88,1,'#ecd592');p(4,2,3,12,'#a98d45');p(7,3,82,9,'#1a0f0a')}outline(g,96,16)});
const seal=cv(40,40,g=>{const{o,p}=tools(g);o(20,20,16,'#5c0b0b');for(let k=0;k<11;k++){const a=k*.571;o(20+Math.cos(a)*14|0,20+Math.sin(a)*14|0,4,'#6e0f0f')}o(20,20,12,'#8c1512');o(20,20,10,'#6e0f0f');p(15,13,2,14,'#a8302a');p(23,13,2,14,'#a8302a');p(16,19,8,2,'#a8302a');outline(g,40,40)});
const box=x=>cv(20,20,g=>{const{p,l}=tools(g);g.fillStyle='#2a2016';g.fillRect(1,1,18,18);g.clearRect(3,3,14,14);if(x){l(4,3,15,15,'#a01512',2);l(15,2,4,15,'#a01512',2);p(9,15,2,4,'#a01512')}});
let done=0;
export function installKit(){if(done)return;done=1;const u=c=>`url(${c.toDataURL()})`;const V=c=>`--quadro:${u(frame(c))};--placa:${u(plate(PAL[c].plate,c))};--placa2:${u(plate(PAL[c].dark,c))};--placa3:${u(plate(null,c,1))};--gaveta:${u(slot(c))};--chapa:${u(tile(c))};--papel:${u(paper(c))};--botao:${u(knob(c))};--botao3:${u(knob(c,1))};--barra:${u(syr(c))};`;
 const s=document.createElement('style');s.textContent=`body{${V(1)}--manila:${u(manila)};--grampo:${u(clip)};--lacre:${u(seal)};--quad:${u(box(0))};--quadx:${u(box(1))};--tinta:#1a1510}body[data-cap="2"]{${V(2)}--tinta:#170d04}`;document.head.append(s);
 for(const e of document.querySelectorAll('[data-ic]'))e.innerHTML=`<img alt="" src="${icon(e.dataset.ic)}">`+(e.dataset.tx?`<span>${e.dataset.tx}</span>`:'')}
