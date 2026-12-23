// Protege o computador: limita os quadros, não deixa a placa de vídeo acumular fila e baixa o peso sozinho quando algo vai mal.
// nível 0 = normal, 1 = econômico, 2 = leve. muda(n) aplica o nível; fim(txt) avisa que a placa de vídeo parou.
export class Freio{
 constructor(r,{chave,muda,parou,fixo=0}){this.r=r;this.gl=r.getContext();this.ch=chave;this.muda=muda;this.fila=[];this.nx=0;this.nv=0;this.fixo=fixo;this.ruim=0;this.bom=0;this.lat=16;this.lento=false;this.morto=false;const L=localStorage;
  /* sem aceleração de vídeo o navegador desenha pelo processador e pode travar tudo */
  let n='';try{const e=this.gl.getExtension('WEBGL_debug_renderer_info');n=String(e?this.gl.getParameter(e.UNMASKED_RENDERER_WEBGL):this.gl.getParameter(this.gl.RENDERER))}catch(e){}this.nome=n;this.soft=/swiftshader|llvmpipe|software|basic render|softpipe/i.test(n);
  /* a última partida acabou sem fechar a página (aba caiu, computador travou): volta no modo leve */
  try{this.caiu=!!L.getItem(chave+'_viva')||!!L.getItem(chave+'_caiu');if(this.caiu){L.setItem(chave+'_caiu','1')}}catch(e){}
  const viva=v=>{try{v?L.setItem(chave+'_viva','1'):L.removeItem(chave+'_viva')}catch(e){}};this.viva=viva;
  addEventListener('pagehide',()=>viva(0));document.addEventListener('visibilitychange',()=>viva(this.on&&!document.hidden));
  r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();this.morto=true;viva(0);try{L.setItem(chave+'_caiu','1')}catch(e){}parou?.()});
  this.nivel(this.soft||this.caiu?2:0)}
 /* começou a partida: a partir daqui, sumir sem fechar conta como queda */
 joga(){this.on=true;this.viva(!document.hidden)}
 nivel(n,f){if(f!==undefined)this.fixo=f;this.nv=Math.max(n,this.fixo);this.ruim=0;this.muda?.(this.nv)}
 /* este quadro deve ser desenhado? */
 pode(t,calmo){if(this.morto)return false;const max=this.soft?24:this.nv>1?30:calmo||!document.hasFocus()?30:60,p=1000/max;if(t<this.nx-2)return false;
  const g=this.gl;while(this.fila.length){const q=this.fila[0],s=g.clientWaitSync(q.s,0,0);if(s===g.TIMEOUT_EXPIRED&&t-q.t<3000)break;g.deleteSync(q.s);this.fila.shift();this.mede(t-q.t)}
  if(this.fila.length>1)return false;this.nx=Math.max(this.nx+p,t-p);return true}
 depois(t){const g=this.gl,s=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);if(s){this.fila.push({s,t});g.flush()}}
 /* demora entre pedir e a placa terminar */
 mede(ms){this.lat+=(ms-this.lat)*.08;if(this.lat>70)this.ruim+=ms;else this.ruim=Math.max(0,this.ruim-ms*2);if(this.ruim>4000&&this.nv<2)this.nivel(this.nv+1)}
}
