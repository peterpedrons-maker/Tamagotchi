// Kit de interface: ícones de traço único e os materiais de fundo de cada capítulo.
export {icon} from './items3d.js';
const I={
 mao:'<path d="M8 12V5.6a1.5 1.5 0 0 1 3 0V11m0-1.2V4.3a1.5 1.5 0 0 1 3 0V11m0-4.7a1.5 1.5 0 0 1 3 0V12m0-3.2a1.5 1.5 0 0 1 3 0v5.4c0 4.2-2.6 6.8-6.4 6.8-3 0-4.6-1.3-6-3.7l-3-5.2a1.6 1.6 0 0 1 2.7-1.6L8 13"/>',
 porta:'<path d="M6 21V4.2L15 3v18M6 21H3m3 0h15m0 0h-3V5h-3M11.8 12.2v.6"/>',
 trancada:'<rect x="5" y="11" width="14" height="9.5" rx="1"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11m-4 3.6v2.6"/>',
 ler:'<path d="M6 3h9l4 4v14H6zM15 3v4h4M9.2 11.5h6.4M9.2 14.5h6.4M9.2 17.5h4"/>',
 esconder:'<path d="M5 2.8h14v17H5zM7 19.8v1.6m10-1.6v1.6M12 2.8v17M7.3 6.5h2.4M7.3 8.7h2.4m4.6-2.2h2.4m-2.4 2.2h2.4M10.3 12.4v1.8m3.4-1.8v1.8"/>',
 sair:'<path d="M13 4H5v16h8M9.5 12H21m-4-4 4 4-4 4"/>',
 lanterna:'<path d="M3 10h9l4-3v10l-4-3H3zM6.5 10v4M19 12h2.6M18.4 7.6l2-1.6m-2 10.4 2 1.6"/>',
 bolsa:'<path d="M4 9h16l-1 11H5zM8.5 9V6.5a3.5 3.5 0 0 1 7 0V9M12 12v5m-2.5-2.5h5"/>',
 pausa:'<path d="M8.5 5v14m7-14v14"/>',
 pulmao:'<path d="M12 3v8.4m0 0-3 2.2m3-2.2 3 2.2M9 7.6C6 8.6 3.6 13 3.6 17.4c0 2.8 1 3.4 2.6 3.1 2-.4 2.8-1.1 2.8-3.1zm6 0c3 1 5.4 5.4 5.4 9.8 0 2.8-1 3.4-2.6 3.1-2-.4-2.8-1.1-2.8-3.1z"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',cima:'<path d="m6 15 6-6 6 6"/>',baixo:'<path d="m6 9 6 6 6-6"/>'};
export const ico=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||I.mao}</svg>`;
const R=(a,b)=>a+Math.random()*(b-a);
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return`url(${c.toDataURL('image/jpeg',.82)})`};
/* azulejo hospitalar encardido */
const azulejo=()=>cv(480,480,(g,w,h)=>{g.fillStyle='#1b2623';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const k=R(-5,5);g.fillStyle=`rgb(${25+k},${37+k},${34+k})`;g.fillRect(x*120+2,y*120+2,116,116);const q=g.createLinearGradient(x*120,y*120,x*120+116,y*120+116);q.addColorStop(0,'rgba(190,220,205,.07)');q.addColorStop(.4,'transparent');q.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=q;g.fillRect(x*120+2,y*120+2,116,116)}for(let k=0;k<26;k++){g.fillStyle=`rgba(${Math.random()<.5?'58,38,20':'8,12,11'},${R(.03,.13)})`;g.beginPath();g.ellipse(R(0,w),R(0,h),R(10,70),R(10,60),0,0,7);g.fill()}g.strokeStyle='rgba(6,10,9,.65)';for(let k=0;k<4;k++){let x=R(0,w),y=R(0,h),a=R(0,6);g.lineWidth=R(.6,1.3);g.beginPath();g.moveTo(x,y);for(let i=0;i<9;i++){a+=R(-.6,.6);x+=Math.cos(a)*15;y+=Math.sin(a)*15;g.lineTo(x,y)}g.stroke()}});
/* nogueira escura do castelo */
const nogueira=()=>cv(480,480,(g,w,h)=>{g.fillStyle='#21140e';g.fillRect(0,0,w,h);for(let k=0;k<900;k++){const y=R(0,h),l=R(60,300),x=R(-60,w);g.strokeStyle=`rgba(${Math.random()<.5?'78,48,28':'9,5,3'},${R(.05,.22)})`;g.lineWidth=R(.5,1.8);g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y+R(-4,4),x+l*.6,y+R(-4,4),x+l,y+R(-2,2));g.stroke()}for(const y of[159,319,479]){g.fillStyle='rgba(4,2,1,.8)';g.fillRect(0,y,w,2);g.fillStyle='rgba(130,86,50,.16)';g.fillRect(0,y-479*0+2,w,1)}});
const papel=(a,b,c)=>cv(512,512,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let k=0;k<2600;k++){g.fillStyle=`rgba(${Math.random()<.5?b:c},${R(.02,.1)})`;g.fillRect(R(0,w),R(0,h),R(1,16),R(.5,1.4))}for(let k=0;k<30;k++){g.fillStyle=`rgba(${b},${R(.02,.07)})`;g.beginPath();g.arc(R(0,w),R(0,h),R(10,80),0,7);g.fill()}});
let done=0;
export function installKit(){if(done)return;done=1;const s=document.createElement('style');s.textContent=`body{--fundo:${azulejo()};--papel:${papel('#d6caa8','110,78,38','255,248,225')}}body[data-cap="2"]{--fundo:${nogueira()};--papel:${papel('#ccb587','96,62,24','244,226,180')}}`;document.head.append(s);for(const e of document.querySelectorAll('[data-ic]'))e.insertAdjacentHTML('afterbegin',ico(e.dataset.ic))}
