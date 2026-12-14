var ld=Object.defineProperty;var cd=(i,e,t)=>e in i?ld(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ne=(i,e,t)=>cd(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();let fr=null;const qu=new Set,nc=()=>qu.forEach(i=>i());window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),fr=i,nc()});window.addEventListener("appinstalled",()=>{fr=null,nc()});function hd(){return matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0}function ud(){return/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function fd(){return fr!==null}async function dd(){const i=fr;if(!i)return!1;fr=null,await i.prompt();const{outcome:e}=await i.userChoice;return nc(),e==="accepted"}function pd(i){qu.add(i)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ic="181",md=0,kc=1,xd=2,sc=1,gd=2,Jn=3,ii=0,Ft=1,ln=2,ti=0,ms=1,Rn=2,Bc=3,zc=4,_d=5,Oi=100,bd=101,vd=102,Md=103,yd=104,Sd=200,Td=201,Ed=202,wd=203,nl=204,il=205,Ad=206,Rd=207,Cd=208,Pd=209,Id=210,Ld=211,Dd=212,Nd=213,Ud=214,sl=0,rl=1,al=2,_s=3,ol=4,ll=5,cl=6,hl=7,za=0,Fd=1,Od=2,Ei=0,kd=1,Bd=2,zd=3,Vd=4,Gd=5,Hd=6,Wd=7,Vc="attached",Xd="detached",Yu=300,bs=301,vs=302,ul=303,fl=304,Va=306,si=1e3,zn=1001,Ea=1002,wt=1003,ju=1004,Mi=1005,$t=1006,ga=1007,Qn=1008,Pn=1009,Ku=1010,Zu=1011,dr=1012,rc=1013,Vi=1014,An=1015,Hi=1016,ac=1017,oc=1018,pr=1020,Ju=35902,Qu=35899,ef=1021,tf=1022,cn=1023,mr=1026,xr=1027,lc=1028,cc=1029,hc=1030,uc=1031,fc=1033,_a=33776,ba=33777,va=33778,Ma=33779,dl=35840,pl=35841,ml=35842,xl=35843,gl=36196,_l=37492,bl=37496,vl=37808,Ml=37809,yl=37810,Sl=37811,Tl=37812,El=37813,wl=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Il=37819,Ll=37820,Dl=37821,Nl=36492,Ul=36494,Fl=36495,Ol=36283,kl=36284,Bl=36285,zl=36286,gr=2300,_r=2301,io=2302,Gc=2400,Hc=2401,Wc=2402,$d=2500,qd=0,nf=1,Vl=2,Yd=3200,jd=3201,Ga=0,Kd=1,vi="",Ot="srgb",qt="srgb-linear",wa="linear",xt="srgb",Xi=7680,Xc=519,Zd=512,Jd=513,Qd=514,sf=515,ep=516,tp=517,np=518,ip=519,Gl=35044,$c="300 es",Vn=2e3,Aa=2001;function rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){const i=br("canvas");return i.style.display="block",i}const qc={};function Ra(...i){const e="THREE."+i.shift();console.log(e,...i)}function Fe(...i){const e="THREE."+i.shift();console.warn(e,...i)}function Je(...i){const e="THREE."+i.shift();console.error(e,...i)}function vr(...i){const e=i.join(" ");e in qc||(qc[e]=!0,Fe(...i))}function rp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yc=1234567;const sr=Math.PI/180,Ms=180/Math.PI;function Cn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function dc(i,e){return(i%e+e)%e}function ap(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function op(i,e,t){return i!==e?(t-i)/(e-i):0}function rr(i,e,t){return(1-t)*i+t*e}function lp(i,e,t,n){return rr(i,e,1-Math.exp(-t*n))}function cp(i,e=1){return e-Math.abs(dc(i,e*2)-e)}function hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dp(i,e){return i+Math.random()*(e-i)}function pp(i){return i*(.5-Math.random())}function mp(i){i!==void 0&&(Yc=i);let e=Yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xp(i){return i*sr}function gp(i){return i*Ms}function _p(i){return(i&i-1)===0&&i!==0}function bp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const yp={DEG2RAD:sr,RAD2DEG:Ms,generateUUID:Cn,clamp:Qe,euclideanModulo:dc,mapLinear:ap,inverseLerp:op,lerp:rr,damp:lp,pingpong:cp,smoothstep:hp,smootherstep:up,randInt:fp,randFloat:dp,randFloatSpread:pp,seededRandom:mp,degToRad:xp,radToDeg:gp,isPowerOfTwo:_p,ceilPowerOfTwo:bp,floorPowerOfTwo:vp,setQuaternionFromProperEuler:Mp,normalize:ut,denormalize:wn};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ai{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*_;m<0&&(f=-f,d=-d,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,o=Math.sin(o*v)/y,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+_*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return so.copy(this).projectOnVector(e),this.sub(so)}reflect(e){return this.sub(so.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const so=new D,jc=new ai;class Ke{constructor(e,t,n,s,r,a,o,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],T=s[7],E=s[2],w=s[5],C=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*m+o*y+l*w,r[6]=a*p+o*T+l*C,r[1]=c*_+h*v+u*E,r[4]=c*m+h*y+u*w,r[7]=c*p+h*T+u*C,r[2]=f*_+d*v+g*E,r[5]=f*m+d*y+g*w,r[8]=f*p+d*T+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ro.makeScale(e,t)),this}rotate(e){return this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new Ke,Kc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){const i={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qt]:{primaries:e,whitePoint:n,transfer:wa,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}const nt=Sp();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class Tp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=br("canvas")),$i.width=e.width,$i.height=e.height;const s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ep=0;class pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ao(s[a].image)):r.push(ao(s[a]))}else r=ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let wp=0;const oo=new D;class Pt extends Cs{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=zn,s=zn,r=$t,a=Qn,o=cn,l=Pn,c=Pt.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Cn(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Yu;Pt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,s=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,T=(d+1)/2,E=(p+1)/2,w=(h+f)/4,C=(u+_)/4,I=(g+m)/4;return y>T&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=C/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=I/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ap extends Cs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Pt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new pc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends Ap{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class mc extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rp extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Nr.subVectors(this.max,Fs),qi.subVectors(e.a,Fs),Yi.subVectors(e.b,Fs),ji.subVectors(e.c,Fs),ci.subVectors(Yi,qi),hi.subVectors(ji,Yi),Ci.subVectors(qi,ji);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ci.y,Ci.x,0];return!lo(t,qi,Yi,ji,Nr)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,qi,Yi,ji,Nr))?!1:(Ur.crossVectors(ci,hi),t=[Ur.x,Ur.y,Ur.z],lo(t,qi,Yi,ji,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new D,new D,new D,new D,new D,new D,new D,new D],yn=new D,Dr=new oi,qi=new D,Yi=new D,ji=new D,ci=new D,hi=new D,Ci=new D,Fs=new D,Nr=new D,Ur=new D,Pi=new D;function lo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);const o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Cp=new oi,Os=new D,co=new D;class Hn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Cp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(co)),this.expandByPoint(Os.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const $n=new D,ho=new D,Fr=new D,ui=new D,uo=new D,Or=new D,fo=new D;class Ha{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ho.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(ho);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Fr),o=ui.dot(this.direction),l=-ui.dot(Fr),c=ui.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ho).addScaledVector(Fr,f),d}intersectSphere(e,t){$n.subVectors(e.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){uo.subVectors(t,e),Or.subVectors(n,e),fo.crossVectors(uo,Or);let a=this.direction.dot(fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,e);const l=o*this.direction.dot(Or.crossVectors(ui,Or));if(l<0)return null;const c=o*this.direction.dot(uo.cross(ui));if(c<0||l+c>a)return null;const h=-o*ui.dot(fo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Ip)}lookAt(e,t,n){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),fi.crossVectors(n,sn),fi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),fi.crossVectors(n,sn)),fi.normalize(),kr.crossVectors(sn,fi),s[0]=fi.x,s[4]=kr.x,s[8]=sn.x,s[1]=fi.y,s[5]=kr.y,s[9]=sn.y,s[2]=fi.z,s[6]=kr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],T=n[11],E=n[15],w=s[0],C=s[4],I=s[8],S=s[12],M=s[1],P=s[5],U=s[9],V=s[13],X=s[2],L=s[6],O=s[10],Q=s[14],W=s[3],ce=s[7],le=s[11],we=s[15];return r[0]=a*w+o*M+l*X+c*W,r[4]=a*C+o*P+l*L+c*ce,r[8]=a*I+o*U+l*O+c*le,r[12]=a*S+o*V+l*Q+c*we,r[1]=h*w+u*M+f*X+d*W,r[5]=h*C+u*P+f*L+d*ce,r[9]=h*I+u*U+f*O+d*le,r[13]=h*S+u*V+f*Q+d*we,r[2]=g*w+_*M+m*X+p*W,r[6]=g*C+_*P+m*L+p*ce,r[10]=g*I+_*U+m*O+p*le,r[14]=g*S+_*V+m*Q+p*we,r[3]=v*w+y*M+T*X+E*W,r[7]=v*C+y*P+T*L+E*ce,r[11]=v*I+y*U+T*O+E*le,r[15]=v*S+y*V+T*Q+E*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+_*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=u*m*c-_*f*c+_*l*d-o*m*d-u*l*p+o*f*p,y=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,T=h*_*c-g*u*c+g*o*d-a*_*d-h*o*p+a*u*p,E=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,w=t*v+n*y+s*T+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=v*C,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*C,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*C,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*C,e[4]=y*C,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*C,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*C,e[8]=T*C,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*C,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*C,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*C,e[12]=E*C,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*C,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,m=a*u,p=o*u,v=l*c,y=l*h,T=l*u,E=n.x,w=n.y,C=n.z;return s[0]=(1-(_+p))*E,s[1]=(d+T)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(d-T)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+y)*C,s[9]=(m-v)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ki.set(s[0],s[1],s[2]).length();const a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);const c=1/r,h=1/a,u=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Vn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Aa)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Vn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Aa)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ki=new D,Sn=new $e,Pp=new D(0,0,0),Ip=new D(1,1,1),fi=new D,kr=new D,sn=new D,Jc=new $e,Qc=new ai;class dn{constructor(e=0,t=0,n=0,s=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class af{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lp=0;const eh=new D,Zi=new ai,qn=new $e,Br=new D,ks=new D,Dp=new D,Np=new ai,th=new D(1,0,0),nh=new D(0,1,0),ih=new D(0,0,1),sh={type:"added"},Up={type:"removed"},Ji={type:"childadded",child:null},po={type:"childremoved",child:null};class bt extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new D,t=new dn,n=new ai,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ke}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(ih,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Br.copy(e):Br.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(ks,Br,this.up):qn.lookAt(Br,ks,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(qn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up),po.child=e,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,Dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}bt.DEFAULT_UP=new D(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new D,Yn=new D,mo=new D,jn=new D,Qi=new D,es=new D,rh=new D,xo=new D,go=new D,_o=new D,bo=new ot,vo=new ot,Mo=new ot;class bn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Yn.subVectors(n,t),mo.subVectors(e,t);const a=Tn.dot(Tn),o=Tn.dot(Yn),l=Tn.dot(mo),c=Yn.dot(Yn),h=Yn.dot(mo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return bo.setScalar(0),vo.setScalar(0),Mo.setScalar(0),bo.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,n),Mo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(vo,r.y),a.addScaledVector(Mo,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Yn.subVectors(e,t),Tn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Qi.subVectors(s,n),es.subVectors(r,n),xo.subVectors(e,n);const l=Qi.dot(xo),c=es.dot(xo);if(l<=0&&c<=0)return t.copy(n);go.subVectors(e,s);const h=Qi.dot(go),u=es.dot(go);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Qi,a);_o.subVectors(e,r);const d=Qi.dot(_o),g=es.dot(_o);if(g>=0&&d<=g)return t.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(es,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return rh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(rh,o);const p=1/(m+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(Qi,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},zr={h:0,s:0,l:0};function yo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=dc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yo(a,r,e+1/3),this.g=yo(a,r,e),this.b=yo(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return nt.workingToColorSpace(Gt.copy(this),e),Math.round(Qe(Gt.r*255,0,255))*65536+Math.round(Qe(Gt.g*255,0,255))*256+Math.round(Qe(Gt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Gt.copy(this),t);const n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Ot){nt.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,s=Gt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(zr);const n=rr(di.h,zr.h,t),s=rr(di.s,zr.s,t),r=rr(di.l,zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new me;me.NAMES=of;let Fp=0;class fn extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=ms,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kt extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new D,Vr=new Ge;let Op=0;class Mt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}}class lf extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class cf extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let kp=0;const mn=new $e,So=new bt,ts=new D,rn=new oi,Bs=new oi,Dt=new D;class st extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?cf:lf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(rn.min,Bs.min),rn.expandByPoint(Dt),Dt.addVectors(rn.max,Bs.max),rn.expandByPoint(Dt)):(rn.expandByPoint(Bs.min),rn.expandByPoint(Bs.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(e,c),Dt.add(ts)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;const c=new D,h=new D,u=new D,f=new Ge,d=new Ge,g=new Ge,_=new D,m=new D;function p(I,S,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(_),o[S].add(_),o[M].add(_),l[I].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,S=v.length;I<S;++I){const M=v[I],P=M.start,U=M.count;for(let V=P,X=P+U;V<X;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const y=new D,T=new D,E=new D,w=new D;function C(I){E.fromBufferAttribute(s,I),w.copy(E);const S=o[I];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),T.crossVectors(w,S);const P=T.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,S=v.length;I<S;++I){const M=v[I],P=M.start,U=M.count;for(let V=P,X=P+U;V<X;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Mt(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new st,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ah=new $e,Ii=new Ha,Gr=new Hn,oh=new D,Hr=new D,Wr=new D,Xr=new D,To=new D,$r=new D,lh=new D,qr=new D;class Oe extends bt{constructor(e=new st,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){$r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(To.fromBufferAttribute(u,e),a?$r.addScaledVector(To,h):$r.addScaledVector(To.sub(t),h))}t.add($r)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(Gr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Gr,oh)===null||Ii.origin.distanceToSquared(oh)>(e.far-e.near)**2))&&(ah.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(ah),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=v,E=y;T<E;T+=3){const w=o.getX(T),C=o.getX(T+1),I=o.getX(T+2);s=Yr(this,p,e,n,c,h,u,w,C,I),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),y=o.getX(m+1),T=o.getX(m+2);s=Yr(this,a,e,n,c,h,u,v,y,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=v,E=y;T<E;T+=3){const w=T,C=T+1,I=T+2;s=Yr(this,p,e,n,c,h,u,w,C,I),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=m,y=m+1,T=m+2;s=Yr(this,a,e,n,c,h,u,v,y,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Bp(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ii,o),l===null)return null;qr.copy(o),qr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(qr);return c<t.near||c>t.far?null:{distance:c,point:qr.clone(),object:i}}function Yr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Hr),i.getVertexPosition(l,Wr),i.getVertexPosition(c,Xr);const h=Bp(i,e,t,n,Hr,Wr,Xr,lh);if(h){const u=new D;bn.getBarycoord(lh,Hr,Wr,Xr,u),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,u,new Ge)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,u,new Ge)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};bn.getNormal(Hr,Wr,Xr,f.normal),h.face=f,h.barycoord=u}return h}class li extends st{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(_,m,p,v,y,T,E,w,C,I,S){const M=T/C,P=E/I,U=T/2,V=E/2,X=w/2,L=C+1,O=I+1;let Q=0,W=0;const ce=new D;for(let le=0;le<O;le++){const we=le*P-V;for(let We=0;We<L;We++){const qe=We*M-U;ce[_]=qe*v,ce[m]=we*y,ce[p]=X,c.push(ce.x,ce.y,ce.z),ce[_]=0,ce[m]=0,ce[p]=w>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(We/C),u.push(1-le/I),Q+=1}}for(let le=0;le<I;le++)for(let we=0;we<C;we++){const We=f+we+L*le,qe=f+we+L*(le+1),lt=f+(we+1)+L*(le+1),rt=f+(we+1)+L*le;l.push(We,qe,rt),l.push(qe,lt,rt),W+=6}o.addGroup(d,W,S),d+=W,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ys(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){const e={};for(let t=0;t<i.length;t++){const n=ys(i[t]);for(const s in n)e[s]=n[s]}return e}function zp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const uf={clone:ys,merge:Kt};var Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ff extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new D,ch=new Ge,hh=new Ge;class Wt extends ff{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,ch,hh),t.subVectors(hh,ch)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ns=-90,is=1;class Hp extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wt(ns,is,e,t);s.layers=this.layers,this.add(s);const r=new Wt(ns,is,e,t);r.layers=this.layers,this.add(r);const a=new Wt(ns,is,e,t);a.layers=this.layers,this.add(a);const o=new Wt(ns,is,e,t);o.layers=this.layers,this.add(o);const l=new Wt(ns,is,e,t);l.layers=this.layers,this.add(l);const c=new Wt(ns,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class df extends Pt{constructor(e=[],t=bs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wp extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new df(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new li(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:ti});r.uniforms.tEquirect.value=t;const a=new Oe(s,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=$t),new Hp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class hn extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xp={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Wa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=n}clone(){return new Wa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mr extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gl,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jt=new D;class yr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hl extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ss;const zs=new D,rs=new D,as=new D,os=new Ge,Vs=new Ge,mf=new $e,jr=new D,Gs=new D,Kr=new D,uh=new Ge,wo=new Ge,fh=new Ge;class dh extends bt{constructor(e=new Hl){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new st;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pf(t,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new yr(n,3,0,!1)),ss.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=ss,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),mf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Zr(jr.set(-.5,-.5,0),as,a,rs,s,r),Zr(Gs.set(.5,-.5,0),as,a,rs,s,r),Zr(Kr.set(.5,.5,0),as,a,rs,s,r),uh.set(0,0),wo.set(1,0),fh.set(1,1);let o=e.ray.intersectTriangle(jr,Gs,Kr,!1,zs);if(o===null&&(Zr(Gs.set(-.5,.5,0),as,a,rs,s,r),wo.set(0,1),o=e.ray.intersectTriangle(jr,Kr,Gs,!1,zs),o===null))return;const l=e.ray.origin.distanceTo(zs);l<e.near||l>e.far||t.push({distance:l,point:zs.clone(),uv:bn.getInterpolation(zs,jr,Gs,Kr,uh,wo,fh,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Zr(i,e,t,n,s,r){os.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Vs.x=r*os.x-s*os.y,Vs.y=s*os.x+r*os.y):Vs.copy(os),i.copy(e),i.x+=Vs.x,i.y+=Vs.y,i.applyMatrix4(mf)}const ph=new D,mh=new ot,xh=new ot,$p=new D,gh=new $e,Jr=new D,Ao=new Hn,_h=new $e,Ro=new Ha;class qp extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jr),this.boundingBox.expandByPoint(Jr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jr),this.boundingSphere.expandByPoint(Jr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(s),e.ray.intersectsSphere(Ao)!==!1&&(_h.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(_h),!(this.boundingBox!==null&&Ro.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ro)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;mh.fromBufferAttribute(s.attributes.skinIndex,e),xh.fromBufferAttribute(s.attributes.skinWeight,e),ph.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=xh.getComponent(r);if(a!==0){const o=mh.getComponent(r);gh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector($p.copy(ph).applyMatrix4(gh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class xf extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xc extends Pt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,h=wt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bh=new $e,Yp=new $e;class gc{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Yp;bh.multiplyMatrices(o,t[r]),bh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new gc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new xc(t,e,e,cn,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new xf),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Wl extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ls=new $e,vh=new $e,Qr=[],Mh=new oi,jp=new $e,Hs=new Oe,Ws=new Hn;class ya extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Mh.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(Mh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Ws.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),vh.multiplyMatrices(n,ls),Hs.matrixWorld=vh,Hs.raycast(e,Qr);for(let a=0,o=Qr.length;a<o;a++){const l=Qr[a];l.instanceId=r,l.object=this,t.push(l)}Qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xc(new Float32Array(s*this.count),s,this.count,lc,An));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Co=new D,Kp=new D,Zp=new Ke;class bi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Co.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zp.getNormalMatrix(e),s=this.coplanarPoint(Co).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Hn,Jp=new Ge(.5,.5),ea=new D;class _c{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],y=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,p-g,E-v).normalize(),s[1].setComponents(c+a,d+h,p+g,E+v).normalize(),s[2].setComponents(c+o,d+u,p+_,E+y).normalize(),s[3].setComponents(c-o,d-u,p-_,E-y).normalize(),n)s[4].setComponents(l,f,m,T).normalize(),s[5].setComponents(c-l,d-f,p-m,E-T).normalize();else if(s[4].setComponents(c-l,d-f,p-m,E-T).normalize(),t===Vn)s[5].setComponents(c+l,d+f,p+m,E+T).normalize();else if(t===Aa)s[5].setComponents(l,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);const t=Jp.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bc extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ca=new D,Pa=new D,yh=new $e,Xs=new Ha,ta=new Hn,Po=new D,Sh=new D;class vc extends bt{constructor(e=new st,t=new bc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ca.fromBufferAttribute(t,s-1),Pa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ca.distanceTo(Pa);e.setAttribute("lineDistance",new je(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;yh.copy(s).invert(),Xs.copy(e.ray).applyMatrix4(yh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),v=h.getX(_+1),y=na(this,e,Xs,l,p,v,_);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=na(this,e,Xs,l,_,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=na(this,e,Xs,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=na(this,e,Xs,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function na(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Ca.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ca,Pa,Po,Sh)>n)return;Po.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Po);if(!(c<e.near||c>e.far))return{distance:c,point:Sh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Th=new D,Eh=new D;class gf extends vc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Th.fromBufferAttribute(t,s),Eh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Th.distanceTo(Eh);e.setAttribute("lineDistance",new je(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qp extends vc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ln extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wh=new $e,Xl=new Ha,ia=new Hn,sa=new D;class Gn extends bt{constructor(e=new st,t=new Ln){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;wh.copy(s).invert(),Xl.copy(e.ray).applyMatrix4(wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);sa.fromBufferAttribute(u,m),Ah(sa,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)sa.fromBufferAttribute(u,g),Ah(sa,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ah(i,e,t,n,s,r,a){const o=Xl.distanceSqToPoint(i);if(o<t){const l=new D;Xl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Mc extends Pt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _f extends Pt{constructor(e,t,n=Vi,s,r,a,o=wt,l=wt,c,h=mr,u=1){if(h!==mr&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bf extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ar extends st{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function v(){const T=new D,E=new D;let w=0;const C=(t-e)/n;for(let I=0;I<=r;I++){const S=[],M=I/r,P=M*(t-e)+e;for(let U=0;U<=s;U++){const V=U/s,X=V*l+o,L=Math.sin(X),O=Math.cos(X);E.x=P*L,E.y=-M*n+m,E.z=P*O,u.push(E.x,E.y,E.z),T.set(L,C,O).normalize(),f.push(T.x,T.y,T.z),d.push(V,1-M),S.push(g++)}_.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){const M=_[S][I],P=_[S+1][I],U=_[S+1][I+1],V=_[S][I+1];(e>0||S!==0)&&(h.push(M,P,V),w+=3),(t>0||S!==r-1)&&(h.push(P,U,V),w+=3)}c.addGroup(p,w,0),p+=w}function y(T){const E=g,w=new Ge,C=new D;let I=0;const S=T===!0?e:t,M=T===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const P=g;for(let U=0;U<=s;U++){const X=U/s*l+o,L=Math.cos(X),O=Math.sin(X);C.x=S*O,C.y=m*M,C.z=S*L,u.push(C.x,C.y,C.z),f.push(0,M,0),w.x=L*.5+.5,w.y=O*.5*M+.5,d.push(w.x,w.y),g++}for(let U=0;U<s;U++){const V=E+U,X=P+U;T===!0?h.push(X,X+1,V):h.push(X+1,X,V),I+=3}c.addGroup(p,I,T===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xa extends Ar{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Xa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yc extends st{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new D,T=new D,E=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],T),d(t[w+2],E),l(y,T,E,v)}function l(v,y,T,E){const w=E+1,C=[];for(let I=0;I<=w;I++){C[I]=[];const S=v.clone().lerp(T,I/w),M=y.clone().lerp(T,I/w),P=w-I;for(let U=0;U<=P;U++)U===0&&I===w?C[I][U]=S:C[I][U]=S.clone().lerp(M,U/P)}for(let I=0;I<w;I++)for(let S=0;S<2*(w-I)-1;S++){const M=Math.floor(S/2);S%2===0?(f(C[I][M+1]),f(C[I+1][M]),f(C[I][M])):(f(C[I][M+1]),f(C[I+1][M+1]),f(C[I+1][M]))}}function c(v){const y=new D;for(let T=0;T<r.length;T+=3)y.x=r[T+0],y.y=r[T+1],y.z=r[T+2],y.normalize().multiplyScalar(v),r[T+0]=y.x,r[T+1]=y.y,r[T+2]=y.z}function h(){const v=new D;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const T=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(T,1-E)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const y=a[v+0],T=a[v+2],E=a[v+4],w=Math.max(y,T,E),C=Math.min(y,T,E);w>.9&&C<.1&&(y<.2&&(a[v+0]+=1),T<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){const T=v*3;y.x=e[T+0],y.y=e[T+1],y.z=e[T+2]}function g(){const v=new D,y=new D,T=new D,E=new D,w=new Ge,C=new Ge,I=new Ge;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),T.set(r[S+6],r[S+7],r[S+8]),w.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),E.copy(v).add(y).add(T).divideScalar(3);const P=m(E);_(w,M+0,v,P),_(C,M+2,y,P),_(I,M+4,T,P)}}function _(v,y,T,E){E<0&&v.x===1&&(a[y]=v.x-1),T.x===0&&T.z===0&&(a[y]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yc(e.vertices,e.indices,e.radius,e.details)}}class Sc extends yc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sc(e.radius,e.detail)}}class Bt extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*f-a;for(let y=0;y<c;y++){const T=y*u-r;g.push(T,-v,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const y=v+c*p,T=v+c*(p+1),E=v+1+c*(p+1),w=v+1+c*p;d.push(y,T,w),d.push(T,E,w)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ss extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let T=0;p===0&&a===0?T=.5/t:p===n&&l===Math.PI&&(T=-.5/t);for(let E=0;E<=t;E++){const w=E/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+T,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const y=h[p][v+1],T=h[p][v],E=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&d.push(y,T,w),(p!==n-1||l<Math.PI)&&d.push(T,E,w)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $a extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wn extends $a{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class e0 extends fn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new me(16777215),this.specular=new me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qa extends fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class t0 extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n0 extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function i0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function s0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Rh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function vf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Rr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class r0 extends Rr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,o=2*t-n;break;case Wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=e,l=2*n-t;break;case Wc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*_+.5*g,T=d*m-d*_;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+v*a[c+E]+y*a[l+E]+T*a[u+E];return r}}class a0 extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class o0 extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Nn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new o0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new a0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new r0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&i0(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=_r;class Ps extends Nn{constructor(e,t,n){super(e,t,n)}}Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=gr;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Mf extends Nn{constructor(e,t,n,s){super(e,t,n,s)}}Mf.prototype.ValueTypeName="color";class Ts extends Nn{constructor(e,t,n,s){super(e,t,n,s)}}Ts.prototype.ValueTypeName="number";class l0 extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Es extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new l0(this.times,this.values,this.getValueSize(),e)}}Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends Nn{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=gr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class ws extends Nn{constructor(e,t,n,s){super(e,t,n,s)}}ws.prototype.ValueTypeName="vector";class c0{constructor(e="",t=-1,n=[],s=$d){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(u0(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=s0(l);l=Rh(l,1,h),c=Rh(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ts(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Fe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Je("AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,_){if(d.length!==0){const m=[],p=[];vf(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(const _ in d){const m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){const y=f[g];m.push(y.time),p.push(y.morphTarget===_?1:0)}s.push(new Ts(".morphTargetInfluence["+_+"]",m,p))}l=d.length*a}else{const d=".bones["+t[u].name+"]";n(ws,d+".position",f,"pos",s),n(Es,d+".quaternion",f,"rot",s),n(ws,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function h0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ts;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return Mf;case"quaternion":return Es;case"bool":case"boolean":return Ps;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function u0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=h0(i.type);if(i.times===void 0){const t=[],n=[];vf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ei={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class f0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const d0=new f0;class Ls{constructor(e){this.manager=e!==void 0?e:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";const Kn={};class p0 extends Error{constructor(e,t){super(e),this.response=t}}class yf extends Ls{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ei.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Kn[e]!==void 0){Kn[e].push({onLoad:t,onProgress:n,onError:s});return}Kn[e]=[],Kn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Kn[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let _=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:T})=>{if(y)p.close();else{_+=T.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let w=0,C=h.length;w<C;w++){const I=h[w];I.onProgress&&I.onProgress(E)}p.enqueue(T),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new p0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ei.add(`file:${e}`,c);const h=Kn[e];delete Kn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Kn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Kn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cs=new WeakMap;class m0 extends Ls{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ei.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=cs.get(a);u===void 0&&(u=[],cs.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=br("img");function l(){h(),t&&t(this);const u=cs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}cs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ei.remove(`image:${e}`);const f=cs.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ei.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Tc extends Ls{constructor(e){super(e)}load(e,t,n,s){const r=new Pt,a=new m0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ya extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Sf extends Ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Io=new $e,Ch=new D,Ph=new D;class Ec{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ph),t.updateMatrixWorld(),Io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class x0 extends Ec{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class wc extends Ya{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new x0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ih=new $e,$s=new D,Lo=new D;class g0 extends Ec{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),n.position.copy($s),Lo.copy(n.position),Lo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lo),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),Ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih,n.coordinateSystem,n.reversedDepth)}}class $l extends Ya{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new g0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ja extends ff{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _0 extends Ec{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tf extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new _0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ar{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Do=new WeakMap;class b0 extends Ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ei.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Do.has(a)===!0)s&&s(Do.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ei.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Do.set(l,c),ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ei.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class v0 extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Ac="\\[\\]\\.:\\/",M0=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",y0="[^"+Ac.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",Rc),T0=/(WCOD+)?/.source.replace("WCOD",y0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),w0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),A0=new RegExp("^"+S0+T0+E0+w0+"$"),R0=["material","materials","bones","map"];class C0{constructor(e,t,n){const s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,n):new ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(e){const t=A0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);R0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=C0;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Lh(i,e,t,n){const s=P0(n);switch(t){case ef:return i*e;case lc:return i*e/s.components*s.byteLength;case cc:return i*e/s.components*s.byteLength;case hc:return i*e*2/s.components*s.byteLength;case uc:return i*e*2/s.components*s.byteLength;case tf:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case fc:return i*e*4/s.components*s.byteLength;case _a:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case xl:return Math.max(i,16)*Math.max(e,8)/4;case dl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case gl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(i){switch(i){case Pn:case Ku:return{byteLength:1,components:1};case dr:case Zu:case Hi:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Vi:case rc:case An:return{byteLength:4,components:1};case Ju:case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ic}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ic);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ef(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I0(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,X0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,im=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Tm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Im=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$x=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Kx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ng=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,og=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,cg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:N0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:k0,aomap_pars_fragment:B0,batching_pars_vertex:z0,batching_vertex:V0,begin_vertex:G0,beginnormal_vertex:H0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:$0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:K0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:Q0,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Tm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:xm,fog_fragment:gm,fog_pars_fragment:_m,gradientmap_pars_fragment:bm,lightmap_pars_fragment:vm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:ym,lights_pars_begin:Sm,lights_toon_fragment:Em,lights_toon_pars_fragment:wm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:km,map_pars_fragment:Bm,map_particle_fragment:zm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:$m,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:jm,normal_fragment_maps:Km,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Qm,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:tx,clearcoat_normal_fragment_maps:nx,clearcoat_pars_fragment:ix,iridescence_pars_fragment:sx,opaque_fragment:rx,packing:ax,premultiplied_alpha_fragment:ox,project_vertex:lx,dithering_fragment:cx,dithering_pars_fragment:hx,roughnessmap_fragment:ux,roughnessmap_pars_fragment:fx,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:px,shadowmap_vertex:mx,shadowmask_pars_fragment:xx,skinbase_vertex:gx,skinning_pars_vertex:_x,skinning_vertex:bx,skinnormal_vertex:vx,specularmap_fragment:Mx,specularmap_pars_fragment:yx,tonemapping_fragment:Sx,tonemapping_pars_fragment:Tx,transmission_fragment:Ex,transmission_pars_fragment:wx,uv_pars_fragment:Ax,uv_pars_vertex:Rx,uv_vertex:Cx,worldpos_vertex:Px,background_vert:Ix,background_frag:Lx,backgroundCube_vert:Dx,backgroundCube_frag:Nx,cube_vert:Ux,cube_frag:Fx,depth_vert:Ox,depth_frag:kx,distanceRGBA_vert:Bx,distanceRGBA_frag:zx,equirect_vert:Vx,equirect_frag:Gx,linedashed_vert:Hx,linedashed_frag:Wx,meshbasic_vert:Xx,meshbasic_frag:$x,meshlambert_vert:qx,meshlambert_frag:Yx,meshmatcap_vert:jx,meshmatcap_frag:Kx,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:Qx,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},be={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Bn={basic:{uniforms:Kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new me(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Kt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Kt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new me(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Kt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Kt([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Kt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Kt([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Kt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Kt([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Kt([be.common,be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Kt([be.lights,be.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Bn.physical={uniforms:Kt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const aa={r:0,b:0,g:0},Di=new dn,ug=new $e;function fg(i,e,t,n,s,r,a){const o=new me(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let T=y.isScene===!0?y.background:null;return T&&T.isTexture&&(T=(y.backgroundBlurriness>0?t:e).get(T)),T}function _(y){let T=!1;const E=g(y);E===null?p(o,l):E&&E.isColor&&(p(E,1),T=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,T){const E=g(T);E&&(E.isCubeTexture||E.mapping===Va)?(h===void 0&&(h=new Oe(new li(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ys(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(T.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Di)),h.material.toneMapped=nt.getTransfer(E.colorSpace)!==xt,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Oe(new Bt(2,2),new In({name:"BackgroundMaterial",uniforms:ys(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=nt.getTransfer(E.colorSpace)!==xt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,T){y.getRGB(aa,hf(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,T,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:m,dispose:v}}function dg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(M,P,U,V,X){let L=!1;const O=u(V,U,P);r!==O&&(r=O,c(r.object)),L=d(M,V,U,X),L&&g(M,V,U,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,T(M,P,U,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,U){const V=U.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let L=X[P.id];L===void 0&&(L={},X[P.id]=L);let O=L[V];return O===void 0&&(O=f(l()),L[V]=O),O}function f(M){const P=[],U=[],V=[];for(let X=0;X<t;X++)P[X]=0,U[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:V,object:M,attributes:{},index:null}}function d(M,P,U,V){const X=r.attributes,L=P.attributes;let O=0;const Q=U.getAttributes();for(const W in Q)if(Q[W].location>=0){const le=X[W];let we=L[W];if(we===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(we=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(we=M.instanceColor)),le===void 0||le.attribute!==we||we&&le.data!==we.data)return!0;O++}return r.attributesNum!==O||r.index!==V}function g(M,P,U,V){const X={},L=P.attributes;let O=0;const Q=U.getAttributes();for(const W in Q)if(Q[W].location>=0){let le=L[W];le===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(le=M.instanceColor));const we={};we.attribute=le,le&&le.data&&(we.data=le.data),X[W]=we,O++}r.attributes=X,r.attributesNum=O,r.index=V}function _(){const M=r.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const U=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;U[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),X[M]!==P&&(i.vertexAttribDivisor(M,P),X[M]=P)}function v(){const M=r.newAttributes,P=r.enabledAttributes;for(let U=0,V=P.length;U<V;U++)P[U]!==M[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function y(M,P,U,V,X,L,O){O===!0?i.vertexAttribIPointer(M,P,U,X,L):i.vertexAttribPointer(M,P,U,V,X,L)}function T(M,P,U,V){_();const X=V.attributes,L=U.getAttributes(),O=P.defaultAttributeValues;for(const Q in L){const W=L[Q];if(W.location>=0){let ce=X[Q];if(ce===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ce!==void 0){const le=ce.normalized,we=ce.itemSize,We=e.get(ce);if(We===void 0)continue;const qe=We.buffer,lt=We.type,rt=We.bytesPerElement,ie=lt===i.INT||lt===i.UNSIGNED_INT||ce.gpuType===rc;if(ce.isInterleavedBufferAttribute){const re=ce.data,Se=re.stride,Re=ce.offset;if(re.isInstancedInterleavedBuffer){for(let ee=0;ee<W.locationSize;ee++)p(W.location+ee,re.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ee=0;ee<W.locationSize;ee++)m(W.location+ee);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ee=0;ee<W.locationSize;ee++)y(W.location+ee,we/W.locationSize,lt,le,Se*rt,(Re+we/W.locationSize*ee)*rt,ie)}else{if(ce.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)p(W.location+re,ce.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let re=0;re<W.locationSize;re++)m(W.location+re);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let re=0;re<W.locationSize;re++)y(W.location+re,we/W.locationSize,lt,le,we*rt,we/W.locationSize*re*rt,ie)}}else if(O!==void 0){const le=O[Q];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(W.location,le);break;case 3:i.vertexAttrib3fv(W.location,le);break;case 4:i.vertexAttrib4fv(W.location,le);break;default:i.vertexAttrib1fv(W.location,le)}}}}v()}function E(){I();for(const M in n){const P=n[M];for(const U in P){const V=P[U];for(const X in V)h(V[X].object),delete V[X];delete P[U]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const U in P){const V=P[U];for(const X in V)h(V[X].object),delete V[X];delete P[U]}delete n[M.id]}function C(M){for(const P in n){const U=n[P];if(U[M.id]===void 0)continue;const V=U[M.id];for(const X in V)h(V[X].object),delete V[X];delete U[M.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function pg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==An&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:T,vertexTextures:E,maxSamples:w}}function xg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new bi,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let T=p.clippingState||null;l.value=T,T=h(g,f,y,d);for(let E=0;E!==y;++E)T[E]=t[E];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,T=d;y!==_;++y,T+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function gg(i){let e=new WeakMap;function t(a,o){return o===ul?a.mapping=bs:o===fl&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ul||o===fl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Wp(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const yi=4,Dh=[.125,.215,.35,.446,.526,.582],ki=20,_g=256,qs=new ja,Nh=new me;let No=null,Uo=0,Fo=0,Oo=!1;const bg=new D;class Ia{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=bg}=r;No=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(No,Uo,Fo),this._renderer.xr.enabled=Oo,e.scissorTest=!1,hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),No=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Hi,format:cn,colorSpace:qt,depthBuffer:!1},s=Uh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=vg(r)),this._blurMaterial=yg(r,e,t),this._ggxMaterial=Mg(r,e,t)}return s}_compileMaterial(e){const t=new Oe(new st,e);this._renderer.compile(t,qs)}_sceneToCubeUV(e,t,n,s,r){const l=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Nh),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oe(new li,new kt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,p=!0):(m.color.copy(Nh),p=!0);for(let y=0;y<6;y++){const T=y%3;T===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):T===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const E=this._cubeSize;hs(s,T*E,y>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(_,l),u.render(e,l)}u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===bs||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;hs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,qs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,d=u*f,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-yi?n-g+yi:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,hs(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,qs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,hs(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,qs)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ki;m>ki&&Fe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const p=[];let v=0;for(let C=0;C<ki;++C){const I=C/_,S=Math.exp(-I*I/2);p.push(S),C===0?v+=S:C<m&&(v+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const T=this._sizeLods[s],E=3*T*(s>y-yi?s-y+yi:0),w=4*(this._cubeSize-T);hs(t,E,w,3*T,2*T),l.setRenderTarget(t),l.render(u,qs)}}function vg(i){const e=[],t=[],n=[];let s=i;const r=i-yi+1+Dh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-yi?l=Dh[a-i+yi-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*d),y=new Float32Array(m*g*d),T=new Float32Array(p*g*d);for(let w=0;w<d;w++){const C=w%3*2/3-1,I=w>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];v.set(S,_*g*w),y.set(f,m*g*w);const M=[w,w,w,w,w,w];T.set(M,p*g*w)}const E=new st;E.setAttribute("position",new Mt(v,_)),E.setAttribute("uv",new Mt(y,m)),E.setAttribute("faceIndex",new Mt(T,p)),n.push(new Oe(E,null)),s>yi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Uh(i,e,t){const n=new ri(i,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mg(i,e,t){return new In({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_g,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ka(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function yg(i,e,t){const n=new Float32Array(ki),s=new D(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fh(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Oh(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ka(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ul||l===fl,h=l===bs||l===vs;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ia(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ia(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Tg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&vr("WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let y=0,T=v.length;y<T;y+=3){const E=v[y+0],w=v[y+1],C=v[y+2];f.push(E,w,w,C,C,E)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,T=v.length/3-1;y<T;y+=3){const E=y+0,w=y+1,C=y+2;f.push(E,w,w,C,C,E)}}else return;const m=new(rf(f)?cf:lf)(f,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*_[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ag(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rg(i,e,t){const n=new WeakMap,s=new ot;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let T=0;g===!0&&(T=1),_===!0&&(T=2),m===!0&&(T=3);let E=o.attributes.position.count*T,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const C=new Float32Array(E*w*4*u),I=new mc(C,E,w,u);I.type=An,I.needsUpdate=!0;const S=T*4;for(let P=0;P<u;P++){const U=p[P],V=v[P],X=y[P],L=E*w*4*P;for(let O=0;O<U.count;O++){const Q=O*S;g===!0&&(s.fromBufferAttribute(U,O),C[L+Q+0]=s.x,C[L+Q+1]=s.y,C[L+Q+2]=s.z,C[L+Q+3]=0),_===!0&&(s.fromBufferAttribute(V,O),C[L+Q+4]=s.x,C[L+Q+5]=s.y,C[L+Q+6]=s.z,C[L+Q+7]=0),m===!0&&(s.fromBufferAttribute(X,O),C[L+Q+8]=s.x,C[L+Q+9]=s.y,C[L+Q+10]=s.z,C[L+Q+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new Ge(E,w)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Cg(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const wf=new Pt,kh=new _f(1,1),Af=new mc,Rf=new Rp,Cf=new df,Bh=[],zh=[],Vh=new Float32Array(16),Gh=new Float32Array(9),Hh=new Float32Array(4);function Ds(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Za(i,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),Lt(t,n)}}function Ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Gh.set(n),i.uniformMatrix3fv(this.addr,!1,Gh),Lt(t,n)}}function Fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Vh.set(n),i.uniformMatrix4fv(this.addr,!1,Vh),Lt(t,n)}}function Og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kh.compareFunction=sf,r=kh):r=wf,t.setTexture2D(e||r,s)}function $g(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rf,s)}function qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cf,s)}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Af,s)}function jg(i){switch(i){case 5126:return Pg;case 35664:return Ig;case 35665:return Lg;case 35666:return Dg;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return kg;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return Vg;case 36294:return Gg;case 36295:return Hg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Kg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){const t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Jg(i,e){const t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Qg(i,e){const t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function e1(i,e){const t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t1(i,e){const t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n1(i,e){const t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i1(i,e){i.uniform1iv(this.addr,e)}function s1(i,e){i.uniform2iv(this.addr,e)}function r1(i,e){i.uniform3iv(this.addr,e)}function a1(i,e){i.uniform4iv(this.addr,e)}function o1(i,e){i.uniform1uiv(this.addr,e)}function l1(i,e){i.uniform2uiv(this.addr,e)}function c1(i,e){i.uniform3uiv(this.addr,e)}function h1(i,e){i.uniform4uiv(this.addr,e)}function u1(i,e,t){const n=this.cache,s=e.length,r=Za(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||wf,r[a])}function f1(i,e,t){const n=this.cache,s=e.length,r=Za(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rf,r[a])}function d1(i,e,t){const n=this.cache,s=e.length,r=Za(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Cf,r[a])}function p1(i,e,t){const n=this.cache,s=e.length,r=Za(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Af,r[a])}function m1(i){switch(i){case 5126:return Kg;case 35664:return Zg;case 35665:return Jg;case 35666:return Qg;case 35674:return e1;case 35675:return t1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return o1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return p1}}class x1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}}class g1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m1(t.type)}}class _1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function Wh(i,e){i.seq.push(e),i.map[e.id]=e}function b1(i,e,t){const n=i.name,s=n.length;for(ko.lastIndex=0;;){const r=ko.exec(n),a=ko.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wh(t,c===void 0?new x1(o,i,e):new g1(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new _1(o),Wh(t,u)),t=u}}}class Sa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);b1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Xh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const v1=37297;let M1=0;function y1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const $h=new Ke;function S1(i){nt._getMatrix($h,nt.workingColorSpace,i);const e=`mat3( ${$h.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case wa:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+y1(i.getShaderSource(e),o)}else return r}function T1(i,e){const t=S1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E1(i,e){let t;switch(e){case kd:t="Linear";break;case Bd:t="Reinhard";break;case zd:t="Cineon";break;case Vd:t="ACESFilmic";break;case Hd:t="AgX";break;case Wd:t="Neutral";break;case Gd:t="Custom";break;default:Fe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new D;function w1(){nt.getLuminanceCoefficients(oa);const i=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function R1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ir(i){return i!==""}function Yh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(P1,L1)}const I1=new Map;function L1(i,e){let t=Ze[e];if(t===void 0){const n=I1.get(e);if(n!==void 0)t=Ze[n],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}const D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(D1,N1)}function N1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function F1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case vs:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function k1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case za:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case Od:e="ENVMAP_BLENDING_ADD";break}return e}function B1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function z1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=U1(t),c=F1(t),h=O1(t),u=k1(t),f=B1(t),d=A1(t),g=R1(r),_=s.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(m=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ei?E1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),w1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=ql(a),a=Yh(a,t),a=jh(a,t),o=ql(o),o=Yh(o,t),o=jh(o,t),a=Kh(a),o=Kh(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+a,T=v+p+o,E=Xh(s,s.VERTEX_SHADER,y),w=Xh(s,s.FRAGMENT_SHADER,T);s.attachShader(_,E),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(P){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(E)||"",X=s.getShaderInfoLog(w)||"",L=U.trim(),O=V.trim(),Q=X.trim();let W=!0,ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{const le=qh(s,E,"vertex"),we=qh(s,w,"fragment");Je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+le+`
`+we)}else L!==""?Fe("WebGLProgram: Program Info Log:",L):(O===""||Q==="")&&(ce=!1);ce&&(P.diagnostics={runnable:W,programLog:L,vertexShader:{log:O,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(E),s.deleteShader(w),I=new Sa(s,_),S=C1(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,v1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let V1=0;class G1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new H1(e),t.set(e,n)),n}}class H1{constructor(e){this.id=V1++,this.code=e,this.usedTimes=0}}function W1(i,e,t,n,s,r,a){const o=new af,l=new G1,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,U,V){const X=U.fog,L=V.geometry,O=S.isMeshStandardMaterial?U.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),W=Q&&Q.mapping===Va?Q.image.height:null,ce=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&Fe("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const le=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,we=le!==void 0?le.length:0;let We=0;L.morphAttributes.position!==void 0&&(We=1),L.morphAttributes.normal!==void 0&&(We=2),L.morphAttributes.color!==void 0&&(We=3);let qe,lt,rt,ie;if(ce){const dt=Bn[ce];qe=dt.vertexShader,lt=dt.fragmentShader}else qe=S.vertexShader,lt=S.fragmentShader,l.update(S),rt=l.getVertexShaderID(S),ie=l.getFragmentShaderID(S);const re=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Re=V.isInstancedMesh===!0,ee=V.isBatchedMesh===!0,Ce=!!S.map,ht=!!S.matcap,G=!!Q,Z=!!S.aoMap,x=!!S.lightMap,k=!!S.bumpMap,$=!!S.normalMap,Y=!!S.displacementMap,H=!!S.emissiveMap,ve=!!S.metalnessMap,he=!!S.roughnessMap,pe=S.anisotropy>0,R=S.clearcoat>0,b=S.dispersion>0,F=S.iridescence>0,te=S.sheen>0,oe=S.transmission>0,j=pe&&!!S.anisotropyMap,Pe=R&&!!S.clearcoatMap,xe=R&&!!S.clearcoatNormalMap,Ne=R&&!!S.clearcoatRoughnessMap,De=F&&!!S.iridescenceMap,J=F&&!!S.iridescenceThicknessMap,ae=te&&!!S.sheenColorMap,Me=te&&!!S.sheenRoughnessMap,ke=!!S.specularMap,ye=!!S.specularColorMap,Ue=!!S.specularIntensityMap,N=oe&&!!S.transmissionMap,_e=oe&&!!S.thicknessMap,ge=!!S.gradientMap,fe=!!S.alphaMap,ue=S.alphaTest>0,se=!!S.alphaHash,Ie=!!S.extensions;let Xe=Ei;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const vt={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:qe,fragmentShader:lt,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:ie,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ee,batchingColor:ee&&V._colorsTexture!==null,instancing:Re,instancingColor:Re&&V.instanceColor!==null,instancingMorph:Re&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:qt,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:ht,envMap:G,envMapMode:G&&Q.mapping,envMapCubeUVHeight:W,aoMap:Z,lightMap:x,bumpMap:k,normalMap:$,displacementMap:f&&Y,emissiveMap:H,normalMapObjectSpace:$&&S.normalMapType===Kd,normalMapTangentSpace:$&&S.normalMapType===Ga,metalnessMap:ve,roughnessMap:he,anisotropy:pe,anisotropyMap:j,clearcoat:R,clearcoatMap:Pe,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ne,dispersion:b,iridescence:F,iridescenceMap:De,iridescenceThicknessMap:J,sheen:te,sheenColorMap:ae,sheenRoughnessMap:Me,specularMap:ke,specularColorMap:ye,specularIntensityMap:Ue,transmission:oe,transmissionMap:N,thicknessMap:_e,gradientMap:ge,opaque:S.transparent===!1&&S.blending===ms&&S.alphaToCoverage===!1,alphaMap:fe,alphaTest:ue,alphaHash:se,combine:S.combine,mapUv:Ce&&_(S.map.channel),aoMapUv:Z&&_(S.aoMap.channel),lightMapUv:x&&_(S.lightMap.channel),bumpMapUv:k&&_(S.bumpMap.channel),normalMapUv:$&&_(S.normalMap.channel),displacementMapUv:Y&&_(S.displacementMap.channel),emissiveMapUv:H&&_(S.emissiveMap.channel),metalnessMapUv:ve&&_(S.metalnessMap.channel),roughnessMapUv:he&&_(S.roughnessMap.channel),anisotropyMapUv:j&&_(S.anisotropyMap.channel),clearcoatMapUv:Pe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:xe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(S.sheenRoughnessMap.channel),specularMapUv:ke&&_(S.specularMap.channel),specularColorMapUv:ye&&_(S.specularColorMap.channel),specularIntensityMapUv:Ue&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:_e&&_(S.thicknessMap.channel),alphaMapUv:fe&&_(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&($||pe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!L.attributes.uv&&(Ce||fe),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:V.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:We,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:H&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===Ft,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ie&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&S.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function T(S){const M=g[S.type];let P;if(M){const U=Bn[M];P=uf.clone(U.uniforms)}else P=S.uniforms;return P}function E(S,M){let P;for(let U=0,V=h.length;U<V;U++){const X=h[U];if(X.cacheKey===M){P=X,++P.usedTimes;break}}return P===void 0&&(P=new z1(i,M,S,r),h.push(P)),P}function w(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:T,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:I}}function X1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||$1),n.length>1&&n.sort(f||Jh),s.length>1&&s.sort(f||Jh)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function q1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Qh,i.set(n,[a])):s>=r.length?(a=new Qh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new me};break;case"SpotLight":t={position:new D,direction:new D,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function j1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let K1=0;function Z1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J1(i){const e=new Y1,t=j1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new $e,a=new $e;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,v=0,y=0,T=0,E=0,w=0,C=0;c.sort(Z1);for(let S=0,M=c.length;S<M;S++){const P=c[S],U=P.color,V=P.intensity,X=P.distance,L=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*V,u+=U.g*V,f+=U.b*V;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],V);C++}else if(P.isDirectionalLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,W=t.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=O,d++}else if(P.isSpotLight){const O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(U).multiplyScalar(V),O.distance=X,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[_]=O;const Q=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,Q.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=Q.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=L,T++}_++}else if(P.isRectAreaLight){const O=e.get(P);O.color.copy(U).multiplyScalar(V),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=O,m++}else if(P.isPointLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){const Q=P.shadow,W=t.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=O,g++}else if(P.isHemisphereLight){const O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(V),O.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==T||I.numSpotMaps!==E||I.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=T+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=T,I.numSpotMaps=E,I.numLightProbes=C,n.version=K1++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(y.isSpotLight){const T=n.spot[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const T=n.rectArea[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const T=n.hemi[_];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function eu(i){const e=new J1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Q1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new eu(i),e.set(s,[o])):r>=a.length?(o=new eu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function n_(i,e,t){let n=new _c;const s=new Ge,r=new Ge,a=new ot,o=new t0({depthPacking:jd}),l=new n0,c={},h=t.maxTextureSize,u={[ii]:Ft,[Ft]:ii,[ln]:ln},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:e_,fragmentShader:t_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new st;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Oe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let p=this.type;this.render=function(w,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ti),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=p!==Jn&&this.type===Jn,X=p===Jn&&this.type!==Jn;for(let L=0,O=w.length;L<O;L++){const Q=w[L],W=Q.shadow;if(W===void 0){Fe("WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ce=W.getFrameExtents();if(s.multiply(ce),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,W.mapSize.y=r.y)),W.map===null||V===!0||X===!0){const we=this.type!==Jn?{minFilter:wt,magFilter:wt}:{};W.map!==null&&W.map.dispose(),W.map=new ri(s.x,s.y,we),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const le=W.getViewportCount();for(let we=0;we<le;we++){const We=W.getViewport(we);a.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),U.viewport(a),W.updateMatrices(Q,we),n=W.getFrustum(),T(C,I,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Jn&&v(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,P)};function v(w,C){const I=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ri(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,I,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,I,d,_,null)}function y(w,C,I,S){let M=null;const P=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=M.uuid,V=C.uuid;let X=c[U];X===void 0&&(X={},c[U]=X);let L=X[V];L===void 0&&(L=M.clone(),X[V]=L,C.addEventListener("dispose",E)),M=L}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Jn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=i.properties.get(M);U.light=I}return M}function T(w,C,I,S,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Jn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const V=e.update(w),X=w.material;if(Array.isArray(X)){const L=V.groups;for(let O=0,Q=L.length;O<Q;O++){const W=L[O],ce=X[W.materialIndex];if(ce&&ce.visible){const le=y(w,ce,S,M);w.onBeforeShadow(i,w,C,I,V,le,W),i.renderBufferDirect(I,null,V,le,w,W),w.onAfterShadow(i,w,C,I,V,le,W)}}}else if(X.visible){const L=y(w,X,S,M);w.onBeforeShadow(i,w,C,I,V,L,null),i.renderBufferDirect(I,null,V,L,w,null),w.onAfterShadow(i,w,C,I,V,L,null)}}const U=w.children;for(let V=0,X=U.length;V<X;V++)T(U[V],C,I,S,M)}function E(w){w.target.removeEventListener("dispose",E);for(const I in c){const S=c[I],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const i_={[sl]:rl,[al]:cl,[ol]:hl,[_s]:ll,[rl]:sl,[cl]:al,[hl]:ol,[ll]:_s};function s_(i,e){function t(){let N=!1;const _e=new ot;let ge=null;const fe=new ot(0,0,0,0);return{setMask:function(ue){ge!==ue&&!N&&(i.colorMask(ue,ue,ue,ue),ge=ue)},setLocked:function(ue){N=ue},setClear:function(ue,se,Ie,Xe,vt){vt===!0&&(ue*=Xe,se*=Xe,Ie*=Xe),_e.set(ue,se,Ie,Xe),fe.equals(_e)===!1&&(i.clearColor(ue,se,Ie,Xe),fe.copy(_e))},reset:function(){N=!1,ge=null,fe.set(-1,0,0,0)}}}function n(){let N=!1,_e=!1,ge=null,fe=null,ue=null;return{setReversed:function(se){if(_e!==se){const Ie=e.get("EXT_clip_control");se?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),_e=se;const Xe=ue;ue=null,this.setClear(Xe)}},getReversed:function(){return _e},setTest:function(se){se?re(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(se){ge!==se&&!N&&(i.depthMask(se),ge=se)},setFunc:function(se){if(_e&&(se=i_[se]),fe!==se){switch(se){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=se}},setLocked:function(se){N=se},setClear:function(se){ue!==se&&(_e&&(se=1-se),i.clearDepth(se),ue=se)},reset:function(){N=!1,ge=null,fe=null,ue=null,_e=!1}}}function s(){let N=!1,_e=null,ge=null,fe=null,ue=null,se=null,Ie=null,Xe=null,vt=null;return{setTest:function(dt){N||(dt?re(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(dt){_e!==dt&&!N&&(i.stencilMask(dt),_e=dt)},setFunc:function(dt,Un,Mn){(ge!==dt||fe!==Un||ue!==Mn)&&(i.stencilFunc(dt,Un,Mn),ge=dt,fe=Un,ue=Mn)},setOp:function(dt,Un,Mn){(se!==dt||Ie!==Un||Xe!==Mn)&&(i.stencilOp(dt,Un,Mn),se=dt,Ie=Un,Xe=Mn)},setLocked:function(dt){N=dt},setClear:function(dt){vt!==dt&&(i.clearStencil(dt),vt=dt)},reset:function(){N=!1,_e=null,ge=null,fe=null,ue=null,se=null,Ie=null,Xe=null,vt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,y=null,T=null,E=null,w=null,C=new me(0,0,0),I=0,S=!1,M=null,P=null,U=null,V=null,X=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Q>=2);let ce=null,le={};const we=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),qe=new ot().fromArray(we),lt=new ot().fromArray(We);function rt(N,_e,ge,fe){const ue=new Uint8Array(4),se=i.createTexture();i.bindTexture(N,se),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<ge;Ie++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(_e+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return se}const ie={};ie[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(_s),k(!1),$(kc),re(i.CULL_FACE),Z(ti);function re(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Se(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Re(N,_e){return u[N]!==_e?(i.bindFramebuffer(N,_e),u[N]=_e,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function ee(N,_e){let ge=d,fe=!1;if(N){ge=f.get(_e),ge===void 0&&(ge=[],f.set(_e,ge));const ue=N.textures;if(ge.length!==ue.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ie=ue.length;se<Ie;se++)ge[se]=i.COLOR_ATTACHMENT0+se;ge.length=ue.length,fe=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ge)}function Ce(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const ht={[Oi]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};ht[Md]=i.MIN,ht[yd]=i.MAX;const G={[Sd]:i.ZERO,[Td]:i.ONE,[Ed]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Cd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[Rd]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Nd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(N,_e,ge,fe,ue,se,Ie,Xe,vt,dt){if(N===ti){_===!0&&(Se(i.BLEND),_=!1);return}if(_===!1&&(re(i.BLEND),_=!0),N!==_d){if(N!==m||dt!==S){if((p!==Oi||T!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,T=Oi),dt)switch(N){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",N);break}else switch(N){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",N);break}v=null,y=null,E=null,w=null,C.set(0,0,0),I=0,m=N,S=dt}return}ue=ue||_e,se=se||ge,Ie=Ie||fe,(_e!==p||ue!==T)&&(i.blendEquationSeparate(ht[_e],ht[ue]),p=_e,T=ue),(ge!==v||fe!==y||se!==E||Ie!==w)&&(i.blendFuncSeparate(G[ge],G[fe],G[se],G[Ie]),v=ge,y=fe,E=se,w=Ie),(Xe.equals(C)===!1||vt!==I)&&(i.blendColor(Xe.r,Xe.g,Xe.b,vt),C.copy(Xe),I=vt),m=N,S=!1}function x(N,_e){N.side===ln?Se(i.CULL_FACE):re(i.CULL_FACE);let ge=N.side===Ft;_e&&(ge=!ge),k(ge),N.blending===ms&&N.transparent===!1?Z(ti):Z(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const fe=N.stencilWrite;o.setTest(fe),fe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),H(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function $(N){N!==md?(re(i.CULL_FACE),N!==P&&(N===kc?i.cullFace(i.BACK):N===xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),P=N}function Y(N){N!==U&&(O&&i.lineWidth(N),U=N)}function H(N,_e,ge){N?(re(i.POLYGON_OFFSET_FILL),(V!==_e||X!==ge)&&(i.polygonOffset(_e,ge),V=_e,X=ge)):Se(i.POLYGON_OFFSET_FILL)}function ve(N){N?re(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function he(N){N===void 0&&(N=i.TEXTURE0+L-1),ce!==N&&(i.activeTexture(N),ce=N)}function pe(N,_e,ge){ge===void 0&&(ce===null?ge=i.TEXTURE0+L-1:ge=ce);let fe=le[ge];fe===void 0&&(fe={type:void 0,texture:void 0},le[ge]=fe),(fe.type!==N||fe.texture!==_e)&&(ce!==ge&&(i.activeTexture(ge),ce=ge),i.bindTexture(N,_e||ie[N]),fe.type=N,fe.texture=_e)}function R(){const N=le[ce];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function te(){try{i.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function oe(){try{i.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function xe(){try{i.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Ne(){try{i.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function De(){try{i.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function J(){try{i.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ae(N){qe.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),qe.copy(N))}function Me(N){lt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),lt.copy(N))}function ke(N,_e){let ge=c.get(_e);ge===void 0&&(ge=new WeakMap,c.set(_e,ge));let fe=ge.get(N);fe===void 0&&(fe=i.getUniformBlockIndex(_e,N.name),ge.set(N,fe))}function ye(N,_e){const fe=c.get(_e).get(N);l.get(_e)!==fe&&(i.uniformBlockBinding(_e,fe,N.__bindingPointIndex),l.set(_e,fe))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,le={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,y=null,T=null,E=null,w=null,C=new me(0,0,0),I=0,S=!1,M=null,P=null,U=null,V=null,X=null,qe.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Se,bindFramebuffer:Re,drawBuffers:ee,useProgram:Ce,setBlending:Z,setMaterial:x,setFlipSided:k,setCullFace:$,setLineWidth:Y,setPolygonOffset:H,setScissorTest:ve,activeTexture:he,bindTexture:pe,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:F,texImage2D:De,texImage3D:J,updateUBOMapping:ke,uniformBlockBinding:ye,texStorage2D:xe,texStorage3D:Ne,texSubImage2D:te,texSubImage3D:oe,compressedTexSubImage2D:j,compressedTexSubImage3D:Pe,scissor:ae,viewport:Me,reset:Ue}}function r_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return d?new OffscreenCanvas(R,b):br("canvas")}function _(R,b,F){let te=1;const oe=pe(R);if((oe.width>F||oe.height>F)&&(te=F/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(te*oe.width),Pe=Math.floor(te*oe.height);u===void 0&&(u=g(j,Pe));const xe=b?g(j,Pe):u;return xe.width=j,xe.height=Pe,xe.getContext("2d").drawImage(R,0,0,j,Pe),Fe("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+j+"x"+Pe+")."),xe}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,b,F,te,oe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===i.RED&&(F===i.FLOAT&&(j=i.R32F),F===i.HALF_FLOAT&&(j=i.R16F),F===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.R8UI),F===i.UNSIGNED_SHORT&&(j=i.R16UI),F===i.UNSIGNED_INT&&(j=i.R32UI),F===i.BYTE&&(j=i.R8I),F===i.SHORT&&(j=i.R16I),F===i.INT&&(j=i.R32I)),b===i.RG&&(F===i.FLOAT&&(j=i.RG32F),F===i.HALF_FLOAT&&(j=i.RG16F),F===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RG8UI),F===i.UNSIGNED_SHORT&&(j=i.RG16UI),F===i.UNSIGNED_INT&&(j=i.RG32UI),F===i.BYTE&&(j=i.RG8I),F===i.SHORT&&(j=i.RG16I),F===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGB8UI),F===i.UNSIGNED_SHORT&&(j=i.RGB16UI),F===i.UNSIGNED_INT&&(j=i.RGB32UI),F===i.BYTE&&(j=i.RGB8I),F===i.SHORT&&(j=i.RGB16I),F===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),F===i.UNSIGNED_INT&&(j=i.RGBA32UI),F===i.BYTE&&(j=i.RGBA8I),F===i.SHORT&&(j=i.RGBA16I),F===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){const Pe=oe?wa:nt.getTransfer(te);F===i.FLOAT&&(j=i.RGBA32F),F===i.HALF_FLOAT&&(j=i.RGBA16F),F===i.UNSIGNED_BYTE&&(j=Pe===xt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function T(R,b){let F;return R?b===null||b===Vi||b===pr?F=i.DEPTH24_STENCIL8:b===An?F=i.DEPTH32F_STENCIL8:b===dr&&(F=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vi||b===pr?F=i.DEPTH_COMPONENT24:b===An?F=i.DEPTH_COMPONENT32F:b===dr&&(F=i.DEPTH_COMPONENT16),F}function E(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==wt&&R.minFilter!==$t?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){const b=R.target;b.removeEventListener("dispose",w),I(b),b.isVideoTexture&&h.delete(b)}function C(R){const b=R.target;b.removeEventListener("dispose",C),M(b)}function I(R){const b=n.get(R);if(b.__webglInit===void 0)return;const F=R.source,te=f.get(F);if(te){const oe=te[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(R),Object.keys(te).length===0&&f.delete(F)}n.remove(R)}function S(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const F=R.source,te=f.get(F);delete te[b.__cacheKey],a.memory.textures--}function M(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let oe=0;oe<b.__webglFramebuffer[te].length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[te][oe]);else i.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)i.deleteFramebuffer(b.__webglFramebuffer[te]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const F=R.textures;for(let te=0,oe=F.length;te<oe;te++){const j=n.get(F[te]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(F[te])}n.remove(R)}let P=0;function U(){P=0}function V(){const R=P;return R>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function X(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function L(R,b){const F=n.get(R);if(R.isVideoTexture&&ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){const te=R.image;if(te===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(F,R,b);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function O(R,b){const F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ie(F,R,b);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function Q(R,b){const F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ie(F,R,b);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function W(R,b){const F=n.get(R);if(R.version>0&&F.__version!==R.version){re(F,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}const ce={[si]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},le={[wt]:i.NEAREST,[ju]:i.NEAREST_MIPMAP_NEAREST,[Mi]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[ga]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},we={[Zd]:i.NEVER,[ip]:i.ALWAYS,[Jd]:i.LESS,[sf]:i.LEQUAL,[Qd]:i.EQUAL,[np]:i.GEQUAL,[ep]:i.GREATER,[tp]:i.NOTEQUAL};function We(R,b){if(b.type===An&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$t||b.magFilter===ga||b.magFilter===Mi||b.magFilter===Qn||b.minFilter===$t||b.minFilter===ga||b.minFilter===Mi||b.minFilter===Qn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ce[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ce[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ce[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,le[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,we[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wt||b.minFilter!==Mi&&b.minFilter!==Qn||b.type===An&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function qe(R,b){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));const te=b.source;let oe=f.get(te);oe===void 0&&(oe={},f.set(te,oe));const j=X(b);if(j!==R.__cacheKey){oe[j]===void 0&&(oe[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),oe[j].usedTimes++;const Pe=oe[R.__cacheKey];Pe!==void 0&&(oe[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(b)),R.__cacheKey=j,R.__webglTexture=oe[j].texture}return F}function lt(R,b,F){return Math.floor(Math.floor(R/F)/b)}function rt(R,b,F,te){const j=R.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,F,te,b.data);else{j.sort((J,ae)=>J.start-ae.start);let Pe=0;for(let J=1;J<j.length;J++){const ae=j[Pe],Me=j[J],ke=ae.start+ae.count,ye=lt(Me.start,b.width,4),Ue=lt(ae.start,b.width,4);Me.start<=ke+1&&ye===Ue&&lt(Me.start+Me.count-1,b.width,4)===ye?ae.count=Math.max(ae.count,Me.start+Me.count-ae.start):(++Pe,j[Pe]=Me)}j.length=Pe+1;const xe=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let J=0,ae=j.length;J<ae;J++){const Me=j[J],ke=Math.floor(Me.start/4),ye=Math.ceil(Me.count/4),Ue=ke%b.width,N=Math.floor(ke/b.width),_e=ye,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ue,N,_e,ge,F,te,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function ie(R,b,F){let te=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=i.TEXTURE_3D);const oe=qe(R,b),j=b.source;t.bindTexture(te,R.__webglTexture,i.TEXTURE0+F);const Pe=n.get(j);if(j.version!==Pe.__version||oe===!0){t.activeTexture(i.TEXTURE0+F);const xe=nt.getPrimaries(nt.workingColorSpace),Ne=b.colorSpace===vi?null:nt.getPrimaries(b.colorSpace),De=b.colorSpace===vi||xe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let J=_(b.image,!1,s.maxTextureSize);J=he(b,J);const ae=r.convert(b.format,b.colorSpace),Me=r.convert(b.type);let ke=y(b.internalFormat,ae,Me,b.colorSpace,b.isVideoTexture);We(te,b);let ye;const Ue=b.mipmaps,N=b.isVideoTexture!==!0,_e=Pe.__version===void 0||oe===!0,ge=j.dataReady,fe=E(b,J);if(b.isDepthTexture)ke=T(b.format===xr,b.type),_e&&(N?t.texStorage2D(i.TEXTURE_2D,1,ke,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,ke,J.width,J.height,0,ae,Me,null));else if(b.isDataTexture)if(Ue.length>0){N&&_e&&t.texStorage2D(i.TEXTURE_2D,fe,ke,Ue[0].width,Ue[0].height);for(let ue=0,se=Ue.length;ue<se;ue++)ye=Ue[ue],N?ge&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,ae,Me,ye.data):t.texImage2D(i.TEXTURE_2D,ue,ke,ye.width,ye.height,0,ae,Me,ye.data);b.generateMipmaps=!1}else N?(_e&&t.texStorage2D(i.TEXTURE_2D,fe,ke,J.width,J.height),ge&&rt(b,J,ae,Me)):t.texImage2D(i.TEXTURE_2D,0,ke,J.width,J.height,0,ae,Me,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ke,Ue[0].width,Ue[0].height,J.depth);for(let ue=0,se=Ue.length;ue<se;ue++)if(ye=Ue[ue],b.format!==cn)if(ae!==null)if(N){if(ge)if(b.layerUpdates.size>0){const Ie=Lh(ye.width,ye.height,b.format,b.type);for(const Xe of b.layerUpdates){const vt=ye.data.subarray(Xe*Ie/ye.data.BYTES_PER_ELEMENT,(Xe+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Xe,ye.width,ye.height,1,ae,vt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,J.depth,ae,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ke,ye.width,ye.height,J.depth,0,ye.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,J.depth,ae,Me,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ke,ye.width,ye.height,J.depth,0,ae,Me,ye.data)}else{N&&_e&&t.texStorage2D(i.TEXTURE_2D,fe,ke,Ue[0].width,Ue[0].height);for(let ue=0,se=Ue.length;ue<se;ue++)ye=Ue[ue],b.format!==cn?ae!==null?N?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,ae,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ke,ye.width,ye.height,0,ye.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ge&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,ae,Me,ye.data):t.texImage2D(i.TEXTURE_2D,ue,ke,ye.width,ye.height,0,ae,Me,ye.data)}else if(b.isDataArrayTexture)if(N){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ke,J.width,J.height,J.depth),ge)if(b.layerUpdates.size>0){const ue=Lh(J.width,J.height,b.format,b.type);for(const se of b.layerUpdates){const Ie=J.data.subarray(se*ue/J.data.BYTES_PER_ELEMENT,(se+1)*ue/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,J.width,J.height,1,ae,Me,Ie)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,Me,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,J.width,J.height,J.depth,0,ae,Me,J.data);else if(b.isData3DTexture)N?(_e&&t.texStorage3D(i.TEXTURE_3D,fe,ke,J.width,J.height,J.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,Me,J.data)):t.texImage3D(i.TEXTURE_3D,0,ke,J.width,J.height,J.depth,0,ae,Me,J.data);else if(b.isFramebufferTexture){if(_e)if(N)t.texStorage2D(i.TEXTURE_2D,fe,ke,J.width,J.height);else{let ue=J.width,se=J.height;for(let Ie=0;Ie<fe;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,ke,ue,se,0,ae,Me,null),ue>>=1,se>>=1}}else if(Ue.length>0){if(N&&_e){const ue=pe(Ue[0]);t.texStorage2D(i.TEXTURE_2D,fe,ke,ue.width,ue.height)}for(let ue=0,se=Ue.length;ue<se;ue++)ye=Ue[ue],N?ge&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ae,Me,ye):t.texImage2D(i.TEXTURE_2D,ue,ke,ae,Me,ye);b.generateMipmaps=!1}else if(N){if(_e){const ue=pe(J);t.texStorage2D(i.TEXTURE_2D,fe,ke,ue.width,ue.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,Me,J)}else t.texImage2D(i.TEXTURE_2D,0,ke,ae,Me,J);m(b)&&p(te),Pe.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function re(R,b,F){if(b.image.length!==6)return;const te=qe(R,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);const j=n.get(oe);if(oe.version!==j.__version||te===!0){t.activeTexture(i.TEXTURE0+F);const Pe=nt.getPrimaries(nt.workingColorSpace),xe=b.colorSpace===vi?null:nt.getPrimaries(b.colorSpace),Ne=b.colorSpace===vi||Pe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const De=b.isCompressedTexture||b.image[0].isCompressedTexture,J=b.image[0]&&b.image[0].isDataTexture,ae=[];for(let se=0;se<6;se++)!De&&!J?ae[se]=_(b.image[se],!0,s.maxCubemapSize):ae[se]=J?b.image[se].image:b.image[se],ae[se]=he(b,ae[se]);const Me=ae[0],ke=r.convert(b.format,b.colorSpace),ye=r.convert(b.type),Ue=y(b.internalFormat,ke,ye,b.colorSpace),N=b.isVideoTexture!==!0,_e=j.__version===void 0||te===!0,ge=oe.dataReady;let fe=E(b,Me);We(i.TEXTURE_CUBE_MAP,b);let ue;if(De){N&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ue,Me.width,Me.height);for(let se=0;se<6;se++){ue=ae[se].mipmaps;for(let Ie=0;Ie<ue.length;Ie++){const Xe=ue[Ie];b.format!==cn?ke!==null?N?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie,0,0,Xe.width,Xe.height,ke,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie,Ue,Xe.width,Xe.height,0,Xe.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie,0,0,Xe.width,Xe.height,ke,ye,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie,Ue,Xe.width,Xe.height,0,ke,ye,Xe.data)}}}else{if(ue=b.mipmaps,N&&_e){ue.length>0&&fe++;const se=pe(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ue,se.width,se.height)}for(let se=0;se<6;se++)if(J){N?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ae[se].width,ae[se].height,ke,ye,ae[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ue,ae[se].width,ae[se].height,0,ke,ye,ae[se].data);for(let Ie=0;Ie<ue.length;Ie++){const vt=ue[Ie].image[se].image;N?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie+1,0,0,vt.width,vt.height,ke,ye,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie+1,Ue,vt.width,vt.height,0,ke,ye,vt.data)}}else{N?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke,ye,ae[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ue,ke,ye,ae[se]);for(let Ie=0;Ie<ue.length;Ie++){const Xe=ue[Ie];N?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie+1,0,0,ke,ye,Xe.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie+1,Ue,ke,ye,Xe.image[se])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=oe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Se(R,b,F,te,oe,j){const Pe=r.convert(F.format,F.colorSpace),xe=r.convert(F.type),Ne=y(F.internalFormat,Pe,xe,F.colorSpace),De=n.get(b),J=n.get(F);if(J.__renderTarget=b,!De.__hasExternalTextures){const ae=Math.max(1,b.width>>j),Me=Math.max(1,b.height>>j);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,j,Ne,ae,Me,b.depth,0,Pe,xe,null):t.texImage2D(oe,j,Ne,ae,Me,0,Pe,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),H(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,oe,J.__webglTexture,0,Y(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,oe,J.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const te=b.depthTexture,oe=te&&te.isDepthTexture?te.type:null,j=T(b.stencilBuffer,oe),Pe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=Y(b);H(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,j,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{const te=b.textures;for(let oe=0;oe<te.length;oe++){const j=te[oe],Pe=r.convert(j.format,j.colorSpace),xe=r.convert(j.type),Ne=y(j.internalFormat,Pe,xe,j.colorSpace),De=Y(b);F&&H(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Ne,b.width,b.height):H(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Ne,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(b.depthTexture);te.__renderTarget=b,(!te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),L(b.depthTexture,0);const oe=te.__webglTexture,j=Y(b);if(b.depthTexture.format===mr)H(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(b.depthTexture.format===xr)H(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ce(R){const b=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const te=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){const oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=te}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const te=R.texture.mipmaps;te&&te.length>0?ee(b.__webglFramebuffer[0],R):ee(b.__webglFramebuffer,R)}else if(F){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=i.createRenderbuffer(),Re(b.__webglDepthbuffer[te],R,!1);else{const oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,j)}}else{const te=R.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Re(b.__webglDepthbuffer,R,!1);else{const oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(R,b,F){const te=n.get(R);b!==void 0&&Se(te.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ce(R)}function G(R){const b=R.texture,F=n.get(R),te=n.get(b);R.addEventListener("dispose",C);const oe=R.textures,j=R.isWebGLCubeRenderTarget===!0,Pe=oe.length>1;if(Pe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=b.version,a.memory.textures++),j){F.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[xe]=[];for(let Ne=0;Ne<b.mipmaps.length;Ne++)F.__webglFramebuffer[xe][Ne]=i.createFramebuffer()}else F.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let xe=0;xe<b.mipmaps.length;xe++)F.__webglFramebuffer[xe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let xe=0,Ne=oe.length;xe<Ne;xe++){const De=n.get(oe[xe]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&H(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let xe=0;xe<oe.length;xe++){const Ne=oe[xe];F.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[xe]);const De=r.convert(Ne.format,Ne.colorSpace),J=r.convert(Ne.type),ae=y(Ne.internalFormat,De,J,Ne.colorSpace,R.isXRRenderTarget===!0),Me=Y(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ae,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,F.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),We(i.TEXTURE_CUBE_MAP,b);for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ne=0;Ne<b.mipmaps.length;Ne++)Se(F.__webglFramebuffer[xe][Ne],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne);else Se(F.__webglFramebuffer[xe],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let xe=0,Ne=oe.length;xe<Ne;xe++){const De=oe[xe],J=n.get(De);let ae=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),We(ae,De),Se(F.__webglFramebuffer,R,De,i.COLOR_ATTACHMENT0+xe,ae,0),m(De)&&p(ae)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,te.__webglTexture),We(xe,b),b.mipmaps&&b.mipmaps.length>0)for(let Ne=0;Ne<b.mipmaps.length;Ne++)Se(F.__webglFramebuffer[Ne],R,b,i.COLOR_ATTACHMENT0,xe,Ne);else Se(F.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,xe,0);m(b)&&p(xe),t.unbindTexture()}R.depthBuffer&&Ce(R)}function Z(R){const b=R.textures;for(let F=0,te=b.length;F<te;F++){const oe=b[F];if(m(oe)){const j=v(R),Pe=n.get(oe).__webglTexture;t.bindTexture(j,Pe),p(j),t.unbindTexture()}}}const x=[],k=[];function $(R){if(R.samples>0){if(H(R)===!1){const b=R.textures,F=R.width,te=R.height;let oe=i.COLOR_BUFFER_BIT;const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),xe=b.length>1;if(xe)for(let De=0;De<b.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ne=R.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let De=0;De<b.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);const J=n.get(b[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,F,te,0,0,F,te,oe,i.NEAREST),l===!0&&(x.length=0,k.length=0,x.push(i.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(x.push(j),k.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,x))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let De=0;De<b.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);const J=n.get(b[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,J,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Y(R){return Math.min(s.maxSamples,R.samples)}function H(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ve(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function he(R,b){const F=R.colorSpace,te=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==qt&&F!==vi&&(nt.getTransfer(F)===xt?(te!==cn||oe!==Pn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",F)),b}function pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=ht,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=H}function a_(i,e){function t(n,s=vi){let r;const a=nt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===Zu)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===ef)return i.ALPHA;if(n===tf)return i.RGB;if(n===cn)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===hc)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===_a||n===ba||n===va||n===Ma)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vl||n===Ml||n===yl||n===Sl||n===Tl||n===El||n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ul||n===Fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===kl||n===Bl||n===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class c_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new In({vertexShader:o_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h_ extends Cs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new c_,p={},v=t.getContextAttributes();let y=null,T=null;const E=[],w=[],C=new Ge;let I=null;const S=new Wt;S.viewport=new ot;const M=new Wt;M.viewport=new ot;const P=[S,M],U=new v0;let V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let re=E[ie];return re===void 0&&(re=new Eo,E[ie]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ie){let re=E[ie];return re===void 0&&(re=new Eo,E[ie]=re),re.getGripSpace()},this.getHand=function(ie){let re=E[ie];return re===void 0&&(re=new Eo,E[ie]=re),re.getHandSpace()};function L(ie){const re=w.indexOf(ie.inputSource);if(re===-1)return;const Se=E[re];Se!==void 0&&(Se.update(ie.inputSource,ie.frame,c||a),Se.dispatchEvent({type:ie.type,data:ie.inputSource}))}function O(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Q);for(let ie=0;ie<E.length;ie++){const re=w[ie];re!==null&&(w[ie]=null,E[ie].disconnect(re))}V=null,X=null,m.reset();for(const ie in p)delete p[ie];e.setRenderTarget(y),d=null,f=null,u=null,s=null,T=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?xr:mr,Re=v.stencil?pr:Vi);const Ce={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new ri(f.textureWidth,f.textureHeight,{format:cn,type:Pn,depthTexture:new _f(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new ri(d.framebufferWidth,d.framebufferHeight,{format:cn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(ie){for(let re=0;re<ie.removed.length;re++){const Se=ie.removed[re],Re=w.indexOf(Se);Re>=0&&(w[Re]=null,E[Re].disconnect(Se))}for(let re=0;re<ie.added.length;re++){const Se=ie.added[re];let Re=w.indexOf(Se);if(Re===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=w.length){w.push(Se),Re=Ce;break}else if(w[Ce]===null){w[Ce]=Se,Re=Ce;break}if(Re===-1)break}const ee=E[Re];ee&&ee.connect(Se)}}const W=new D,ce=new D;function le(ie,re,Se){W.setFromMatrixPosition(re.matrixWorld),ce.setFromMatrixPosition(Se.matrixWorld);const Re=W.distanceTo(ce),ee=re.projectionMatrix.elements,Ce=Se.projectionMatrix.elements,ht=ee[14]/(ee[10]-1),G=ee[14]/(ee[10]+1),Z=(ee[9]+1)/ee[5],x=(ee[9]-1)/ee[5],k=(ee[8]-1)/ee[0],$=(Ce[8]+1)/Ce[0],Y=ht*k,H=ht*$,ve=Re/(-k+$),he=ve*-k;if(re.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(he),ie.translateZ(ve),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),ee[10]===-1)ie.projectionMatrix.copy(re.projectionMatrix),ie.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const pe=ht+ve,R=G+ve,b=Y-he,F=H+(Re-he),te=Z*G/R*pe,oe=x*G/R*pe;ie.projectionMatrix.makePerspective(b,F,te,oe,pe,R),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function we(ie,re){re===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(re.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let re=ie.near,Se=ie.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),U.near=M.near=S.near=re,U.far=M.far=S.far=Se,(V!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,X=U.far),U.layers.mask=ie.layers.mask|6,S.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;const Re=ie.parent,ee=U.cameras;we(U,Re);for(let Ce=0;Ce<ee.length;Ce++)we(ee[Ce],Re);ee.length===2?le(U,S,M):U.projectionMatrix.copy(S.projectionMatrix),We(ie,U,Re)};function We(ie,re,Se){Se===null?ie.matrix.copy(re.matrixWorld):(ie.matrix.copy(Se.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(re.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(re.projectionMatrix),ie.projectionMatrixInverse.copy(re.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Ms*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ie){l=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ie){return p[ie]};let qe=null;function lt(ie,re){if(h=re.getViewerPose(c||a),g=re,h!==null){const Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let Re=!1;Se.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let G=0;G<Se.length;G++){const Z=Se[G];let x=null;if(d!==null)x=d.getViewport(Z);else{const $=u.getViewSubImage(f,Z);x=$.viewport,G===0&&(e.setRenderTargetTextures(T,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(T))}let k=P[G];k===void 0&&(k=new Wt,k.layers.enable(G),k.viewport=new ot,P[G]=k),k.matrix.fromArray(Z.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(Z.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(x.x,x.y,x.width,x.height),G===0&&(U.matrix.copy(k.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(k)}const ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const G=u.getDepthInformation(Se[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(ee&&ee.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let G=0;G<Se.length;G++){const Z=Se[G].camera;if(Z){let x=p[Z];x||(x=new bf,p[Z]=x);const k=u.getCameraImage(Z);x.sourceTexture=k}}}}for(let Se=0;Se<E.length;Se++){const Re=w[Se],ee=E[Se];Re!==null&&ee!==void 0&&ee.update(Re,re,c||a)}qe&&qe(ie,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const rt=new Ef;rt.setAnimationLoop(lt),this.setAnimationLoop=function(ie){qe=ie},this.dispose=function(){}}}const Ni=new dn,u_=new $e;function f_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,T=v.envMapRotation;y&&(m.envMap.value=y,Ni.copy(T),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(Ni)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const T=y.program;n.uniformBlockBinding(v,T)}function c(v,y){let T=s[v.id];T===void 0&&(g(v),T=h(v),s[v.id]=T,v.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(v,E);const w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){const y=u();v.__bindingPointIndex=y;const T=i.createBuffer(),E=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,T),T}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=s[v.id],T=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,C=T.length;w<C;w++){const I=Array.isArray(T[w])?T[w]:[T[w]];for(let S=0,M=I.length;S<M;S++){const P=I[S];if(d(P,w,S,E)===!0){const U=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let L=0;L<V.length;L++){const O=V[L],Q=_(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,U+X,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,T,E){const w=v.value,C=y+"_"+T;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{const I=E[C];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return E[C]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(v){const y=v.uniforms;let T=0;const E=16;for(let C=0,I=y.length;C<I;C++){const S=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,P=S.length;M<P;M++){const U=S[M],V=Array.isArray(U.value)?U.value:[U.value];for(let X=0,L=V.length;X<L;X++){const O=V[X],Q=_(O),W=T%E,ce=W%Q.boundary,le=W+ce;T+=ce,le!==0&&E-le<Q.storage&&(T+=E-le),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=Q.storage}}}const w=T%E;return w>0&&(T+=E-w),v.__size=T,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Fe("WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const T=a.indexOf(y.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}const p_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Zn=null;function m_(){return Zn===null&&(Zn=new xc(p_,32,32,hc,Hi),Zn.minFilter=$t,Zn.magFilter=$t,Zn.wrapS=zn,Zn.wrapT=zn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class x_{constructor(e={}){const{canvas:t=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Set([fc,uc,cc]),_=new Set([Pn,Vi,dr,pr,ac,oc]),m=new Uint32Array(4),p=new Int32Array(4);let v=null,y=null;const T=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let C=!1;this._outputColorSpace=Ot;let I=0,S=0,M=null,P=-1,U=null;const V=new ot,X=new ot;let L=null;const O=new me(0);let Q=0,W=t.width,ce=t.height,le=1,we=null,We=null;const qe=new ot(0,0,W,ce),lt=new ot(0,0,W,ce);let rt=!1;const ie=new _c;let re=!1,Se=!1;const Re=new $e,ee=new D,Ce=new ot,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let G=!1;function Z(){return M===null?le:1}let x=n;function k(A,B){return t.getContext(A,B)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ic}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),x===null){const B="webgl2";if(x=k(B,A),x===null)throw k(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let $,Y,H,ve,he,pe,R,b,F,te,oe,j,Pe,xe,Ne,De,J,ae,Me,ke,ye,Ue,N,_e;function ge(){$=new Tg(x),$.init(),Ue=new a_(x,$),Y=new mg(x,$,e,Ue),H=new s_(x,$),Y.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),ve=new Ag(x),he=new X1,pe=new r_(x,$,H,he,Y,Ue,ve),R=new gg(w),b=new Sg(w),F=new I0(x),N=new dg(x,F),te=new Eg(x,F,ve,N),oe=new Cg(x,te,F,ve),Me=new Rg(x,Y,pe),De=new xg(he),j=new W1(w,R,b,$,Y,N,De),Pe=new f_(w,he),xe=new q1,Ne=new Q1($),ae=new fg(w,R,b,H,oe,d,l),J=new n_(w,oe,Y),_e=new d_(x,ve,Y,H),ke=new pg(x,$,ve),ye=new wg(x,$,ve),ve.programs=j.programs,w.capabilities=Y,w.extensions=$,w.properties=he,w.renderLists=xe,w.shadowMap=J,w.state=H,w.info=ve}ge();const fe=new h_(w,x);this.xr=fe,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){const A=$.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A!==void 0&&(le=A,this.setSize(W,ce,!1))},this.getSize=function(A){return A.set(W,ce)},this.setSize=function(A,B,q=!0){if(fe.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,ce=B,t.width=Math.floor(A*le),t.height=Math.floor(B*le),q===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(W*le,ce*le).floor()},this.setDrawingBufferSize=function(A,B,q){W=A,ce=B,le=q,t.width=Math.floor(A*q),t.height=Math.floor(B*q),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(qe)},this.setViewport=function(A,B,q,K){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,B,q,K),H.viewport(V.copy(qe).multiplyScalar(le).round())},this.getScissor=function(A){return A.copy(lt)},this.setScissor=function(A,B,q,K){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,B,q,K),H.scissor(X.copy(lt).multiplyScalar(le).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(A){H.setScissorTest(rt=A)},this.setOpaqueSort=function(A){we=A},this.setTransparentSort=function(A){We=A},this.getClearColor=function(A){return A.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,q=!0){let K=0;if(A){let z=!1;if(M!==null){const de=M.texture.format;z=g.has(de)}if(z){const de=M.texture.type,Te=_.has(de),Le=ae.getClearColor(),Ae=ae.getClearAlpha(),Ve=Le.r,He=Le.g,Be=Le.b;Te?(m[0]=Ve,m[1]=He,m[2]=Be,m[3]=Ae,x.clearBufferuiv(x.COLOR,0,m)):(p[0]=Ve,p[1]=He,p[2]=Be,p[3]=Ae,x.clearBufferiv(x.COLOR,0,p))}else K|=x.COLOR_BUFFER_BIT}B&&(K|=x.DEPTH_BUFFER_BIT),q&&(K|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ae.dispose(),xe.dispose(),Ne.dispose(),he.dispose(),R.dispose(),b.dispose(),oe.dispose(),N.dispose(),_e.dispose(),j.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ic),fe.removeEventListener("sessionend",Lc),Ai.stop()};function ue(A){A.preventDefault(),Ra("WebGLRenderer: Context Lost."),C=!0}function se(){Ra("WebGLRenderer: Context Restored."),C=!1;const A=ve.autoReset,B=J.enabled,q=J.autoUpdate,K=J.needsUpdate,z=J.type;ge(),ve.autoReset=A,J.enabled=B,J.autoUpdate=q,J.needsUpdate=K,J.type=z}function Ie(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){const B=A.target;B.removeEventListener("dispose",Xe),vt(B)}function vt(A){dt(A),he.remove(A)}function dt(A){const B=he.get(A).programs;B!==void 0&&(B.forEach(function(q){j.releaseProgram(q)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,q,K,z,de){B===null&&(B=ht);const Te=z.isMesh&&z.matrixWorld.determinant()<0,Le=nd(A,B,q,K,z);H.setMaterial(K,Te);let Ae=q.index,Ve=1;if(K.wireframe===!0){if(Ae=te.getWireframeAttribute(q),Ae===void 0)return;Ve=2}const He=q.drawRange,Be=q.attributes.position;let tt=He.start*Ve,pt=(He.start+He.count)*Ve;de!==null&&(tt=Math.max(tt,de.start*Ve),pt=Math.min(pt,(de.start+de.count)*Ve)),Ae!==null?(tt=Math.max(tt,0),pt=Math.min(pt,Ae.count)):Be!=null&&(tt=Math.max(tt,0),pt=Math.min(pt,Be.count));const Tt=pt-tt;if(Tt<0||Tt===1/0)return;N.setup(z,K,Le,q,Ae);let Et,gt=ke;if(Ae!==null&&(Et=F.get(Ae),gt=ye,gt.setIndex(Et)),z.isMesh)K.wireframe===!0?(H.setLineWidth(K.wireframeLinewidth*Z()),gt.setMode(x.LINES)):gt.setMode(x.TRIANGLES);else if(z.isLine){let ze=K.linewidth;ze===void 0&&(ze=1),H.setLineWidth(ze*Z()),z.isLineSegments?gt.setMode(x.LINES):z.isLineLoop?gt.setMode(x.LINE_LOOP):gt.setMode(x.LINE_STRIP)}else z.isPoints?gt.setMode(x.POINTS):z.isSprite&&gt.setMode(x.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)vr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if($.get("WEBGL_multi_draw"))gt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const ze=z._multiDrawStarts,yt=z._multiDrawCounts,ct=z._multiDrawCount,tn=Ae?F.get(Ae).bytesPerElement:1,Wi=he.get(K).currentProgram.getUniforms();for(let nn=0;nn<ct;nn++)Wi.setValue(x,"_gl_DrawID",nn),gt.render(ze[nn]/tn,yt[nn])}else if(z.isInstancedMesh)gt.renderInstances(tt,Tt,z.count);else if(q.isInstancedBufferGeometry){const ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,yt=Math.min(q.instanceCount,ze);gt.renderInstances(tt,Tt,yt)}else gt.render(tt,Tt)};function Un(A,B,q){A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=Ft,A.needsUpdate=!0,Lr(A,B,q),A.side=ii,A.needsUpdate=!0,Lr(A,B,q),A.side=ln):Lr(A,B,q)}this.compile=function(A,B,q=null){q===null&&(q=A),y=Ne.get(q),y.init(B),E.push(y),q.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(y.pushLight(z),z.castShadow&&y.pushShadow(z))}),A!==q&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(y.pushLight(z),z.castShadow&&y.pushShadow(z))}),y.setupLights();const K=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const de=z.material;if(de)if(Array.isArray(de))for(let Te=0;Te<de.length;Te++){const Le=de[Te];Un(Le,q,z),K.add(Le)}else Un(de,q,z),K.add(de)}),y=E.pop(),K},this.compileAsync=function(A,B,q=null){const K=this.compile(A,B,q);return new Promise(z=>{function de(){if(K.forEach(function(Te){he.get(Te).currentProgram.isReady()&&K.delete(Te)}),K.size===0){z(A);return}setTimeout(de,10)}$.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Mn=null;function td(A){Mn&&Mn(A)}function Ic(){Ai.stop()}function Lc(){Ai.start()}const Ai=new Ef;Ai.setAnimationLoop(td),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){Mn=A,fe.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},fe.addEventListener("sessionstart",Ic),fe.addEventListener("sessionend",Lc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(B),B=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,B,M),y=Ne.get(A,E.length),y.init(B),E.push(y),Re.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ie.setFromProjectionMatrix(Re,Vn,B.reversedDepth),Se=this.localClippingEnabled,re=De.init(this.clippingPlanes,Se),v=xe.get(A,T.length),v.init(),T.push(v),fe.enabled===!0&&fe.isPresenting===!0){const de=w.xr.getDepthSensingMesh();de!==null&&to(de,B,-1/0,w.sortObjects)}to(A,B,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(we,We),G=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,G&&ae.addToRenderList(v,A),this.info.render.frame++,re===!0&&De.beginShadows();const q=y.state.shadowsArray;J.render(q,A,B),re===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=v.opaque,z=v.transmissive;if(y.setupLights(),B.isArrayCamera){const de=B.cameras;if(z.length>0)for(let Te=0,Le=de.length;Te<Le;Te++){const Ae=de[Te];Nc(K,z,A,Ae)}G&&ae.render(A);for(let Te=0,Le=de.length;Te<Le;Te++){const Ae=de[Te];Dc(v,A,Ae,Ae.viewport)}}else z.length>0&&Nc(K,z,A,B),G&&ae.render(A),Dc(v,A,B);M!==null&&S===0&&(pe.updateMultisampleRenderTarget(M),pe.updateRenderTargetMipmap(M)),A.isScene===!0&&A.onAfterRender(w,A,B),N.resetDefaultState(),P=-1,U=null,E.pop(),E.length>0?(y=E[E.length-1],re===!0&&De.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,T.pop(),T.length>0?v=T[T.length-1]:v=null};function to(A,B,q,K){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ie.intersectsSprite(A)){K&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Re);const Te=oe.update(A),Le=A.material;Le.visible&&v.push(A,Te,Le,q,Ce.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ie.intersectsObject(A))){const Te=oe.update(A),Le=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ce.copy(Te.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(Re)),Array.isArray(Le)){const Ae=Te.groups;for(let Ve=0,He=Ae.length;Ve<He;Ve++){const Be=Ae[Ve],tt=Le[Be.materialIndex];tt&&tt.visible&&v.push(A,Te,tt,q,Ce.z,Be)}}else Le.visible&&v.push(A,Te,Le,q,Ce.z,null)}}const de=A.children;for(let Te=0,Le=de.length;Te<Le;Te++)to(de[Te],B,q,K)}function Dc(A,B,q,K){const{opaque:z,transmissive:de,transparent:Te}=A;y.setupLightsView(q),re===!0&&De.setGlobalState(w.clippingPlanes,q),K&&H.viewport(V.copy(K)),z.length>0&&Ir(z,B,q),de.length>0&&Ir(de,B,q),Te.length>0&&Ir(Te,B,q),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Nc(A,B,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[K.id]===void 0&&(y.state.transmissionRenderTarget[K.id]=new ri(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Hi:Pn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const de=y.state.transmissionRenderTarget[K.id],Te=K.viewport||V;de.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);const Le=w.getRenderTarget(),Ae=w.getActiveCubeFace(),Ve=w.getActiveMipmapLevel();w.setRenderTarget(de),w.getClearColor(O),Q=w.getClearAlpha(),Q<1&&w.setClearColor(16777215,.5),w.clear(),G&&ae.render(q);const He=w.toneMapping;w.toneMapping=Ei;const Be=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),re===!0&&De.setGlobalState(w.clippingPlanes,K),Ir(A,q,K),pe.updateMultisampleRenderTarget(de),pe.updateRenderTargetMipmap(de),$.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let pt=0,Tt=B.length;pt<Tt;pt++){const Et=B[pt],{object:gt,geometry:ze,material:yt,group:ct}=Et;if(yt.side===ln&&gt.layers.test(K.layers)){const tn=yt.side;yt.side=Ft,yt.needsUpdate=!0,Uc(gt,q,K,ze,yt,ct),yt.side=tn,yt.needsUpdate=!0,tt=!0}}tt===!0&&(pe.updateMultisampleRenderTarget(de),pe.updateRenderTargetMipmap(de))}w.setRenderTarget(Le,Ae,Ve),w.setClearColor(O,Q),Be!==void 0&&(K.viewport=Be),w.toneMapping=He}function Ir(A,B,q){const K=B.isScene===!0?B.overrideMaterial:null;for(let z=0,de=A.length;z<de;z++){const Te=A[z],{object:Le,geometry:Ae,group:Ve}=Te;let He=Te.material;He.allowOverride===!0&&K!==null&&(He=K),Le.layers.test(q.layers)&&Uc(Le,B,q,Ae,He,Ve)}}function Uc(A,B,q,K,z,de){A.onBeforeRender(w,B,q,K,z,de),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(w,B,q,K,A,de),z.transparent===!0&&z.side===ln&&z.forceSinglePass===!1?(z.side=Ft,z.needsUpdate=!0,w.renderBufferDirect(q,B,K,z,A,de),z.side=ii,z.needsUpdate=!0,w.renderBufferDirect(q,B,K,z,A,de),z.side=ln):w.renderBufferDirect(q,B,K,z,A,de),A.onAfterRender(w,B,q,K,z,de)}function Lr(A,B,q){B.isScene!==!0&&(B=ht);const K=he.get(A),z=y.state.lights,de=y.state.shadowsArray,Te=z.state.version,Le=j.getParameters(A,z.state,de,B,q),Ae=j.getProgramCacheKey(Le);let Ve=K.programs;K.environment=A.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(A.isMeshStandardMaterial?b:R).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",Xe),Ve=new Map,K.programs=Ve);let He=Ve.get(Ae);if(He!==void 0){if(K.currentProgram===He&&K.lightsStateVersion===Te)return Oc(A,Le),He}else Le.uniforms=j.getUniforms(A),A.onBeforeCompile(Le,w),He=j.acquireProgram(Le,Ae),Ve.set(Ae,He),K.uniforms=Le.uniforms;const Be=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=De.uniform),Oc(A,Le),K.needsLights=sd(A),K.lightsStateVersion=Te,K.needsLights&&(Be.ambientLightColor.value=z.state.ambient,Be.lightProbe.value=z.state.probe,Be.directionalLights.value=z.state.directional,Be.directionalLightShadows.value=z.state.directionalShadow,Be.spotLights.value=z.state.spot,Be.spotLightShadows.value=z.state.spotShadow,Be.rectAreaLights.value=z.state.rectArea,Be.ltc_1.value=z.state.rectAreaLTC1,Be.ltc_2.value=z.state.rectAreaLTC2,Be.pointLights.value=z.state.point,Be.pointLightShadows.value=z.state.pointShadow,Be.hemisphereLights.value=z.state.hemi,Be.directionalShadowMap.value=z.state.directionalShadowMap,Be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Be.spotShadowMap.value=z.state.spotShadowMap,Be.spotLightMatrix.value=z.state.spotLightMatrix,Be.spotLightMap.value=z.state.spotLightMap,Be.pointShadowMap.value=z.state.pointShadowMap,Be.pointShadowMatrix.value=z.state.pointShadowMatrix),K.currentProgram=He,K.uniformsList=null,He}function Fc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Sa.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Oc(A,B){const q=he.get(A);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function nd(A,B,q,K,z){B.isScene!==!0&&(B=ht),pe.resetTextureUnits();const de=B.fog,Te=K.isMeshStandardMaterial?B.environment:null,Le=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:qt,Ae=(K.isMeshStandardMaterial?b:R).get(K.envMap||Te),Ve=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Be=!!q.morphAttributes.position,tt=!!q.morphAttributes.normal,pt=!!q.morphAttributes.color;let Tt=Ei;K.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Tt=w.toneMapping);const Et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=Et!==void 0?Et.length:0,ze=he.get(K),yt=y.state.lights;if(re===!0&&(Se===!0||A!==U)){const Yt=A===U&&K.id===P;De.setState(K,A,Yt)}let ct=!1;K.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==yt.state.version||ze.outputColorSpace!==Le||z.isBatchedMesh&&ze.batching===!1||!z.isBatchedMesh&&ze.batching===!0||z.isBatchedMesh&&ze.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ze.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ze.instancing===!1||!z.isInstancedMesh&&ze.instancing===!0||z.isSkinnedMesh&&ze.skinning===!1||!z.isSkinnedMesh&&ze.skinning===!0||z.isInstancedMesh&&ze.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ze.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ze.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ze.instancingMorph===!1&&z.morphTexture!==null||ze.envMap!==Ae||K.fog===!0&&ze.fog!==de||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==De.numPlanes||ze.numIntersection!==De.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==He||ze.morphTargets!==Be||ze.morphNormals!==tt||ze.morphColors!==pt||ze.toneMapping!==Tt||ze.morphTargetsCount!==gt)&&(ct=!0):(ct=!0,ze.__version=K.version);let tn=ze.currentProgram;ct===!0&&(tn=Lr(K,B,z));let Wi=!1,nn=!1,Us=!1;const St=tn.getUniforms(),Qt=ze.uniforms;if(H.useProgram(tn.program)&&(Wi=!0,nn=!0,Us=!0),K.id!==P&&(P=K.id,nn=!0),Wi||U!==A){H.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(x,"projectionMatrix",A.projectionMatrix),St.setValue(x,"viewMatrix",A.matrixWorldInverse);const en=St.map.cameraPosition;en!==void 0&&en.setValue(x,ee.setFromMatrixPosition(A.matrixWorld)),Y.logarithmicDepthBuffer&&St.setValue(x,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(x,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,nn=!0,Us=!0)}if(z.isSkinnedMesh){St.setOptional(x,z,"bindMatrix"),St.setOptional(x,z,"bindMatrixInverse");const Yt=z.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),St.setValue(x,"boneTexture",Yt.boneTexture,pe))}z.isBatchedMesh&&(St.setOptional(x,z,"batchingTexture"),St.setValue(x,"batchingTexture",z._matricesTexture,pe),St.setOptional(x,z,"batchingIdTexture"),St.setValue(x,"batchingIdTexture",z._indirectTexture,pe),St.setOptional(x,z,"batchingColorTexture"),z._colorsTexture!==null&&St.setValue(x,"batchingColorTexture",z._colorsTexture,pe));const pn=q.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Me.update(z,q,tn),(nn||ze.receiveShadow!==z.receiveShadow)&&(ze.receiveShadow=z.receiveShadow,St.setValue(x,"receiveShadow",z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Qt.envMap.value=Ae,Qt.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(Qt.envMapIntensity.value=B.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=m_()),nn&&(St.setValue(x,"toneMappingExposure",w.toneMappingExposure),ze.needsLights&&id(Qt,Us),de&&K.fog===!0&&Pe.refreshFogUniforms(Qt,de),Pe.refreshMaterialUniforms(Qt,K,le,ce,y.state.transmissionRenderTarget[A.id]),Sa.upload(x,Fc(ze),Qt,pe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Sa.upload(x,Fc(ze),Qt,pe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(x,"center",z.center),St.setValue(x,"modelViewMatrix",z.modelViewMatrix),St.setValue(x,"normalMatrix",z.normalMatrix),St.setValue(x,"modelMatrix",z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Yt=K.uniformsGroups;for(let en=0,no=Yt.length;en<no;en++){const Ri=Yt[en];_e.update(Ri,tn),_e.bind(Ri,tn)}}return tn}function id(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function sd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(A,B,q){const K=he.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),he.get(A.texture).__webglTexture=B,he.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const q=he.get(A);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const rd=x.createFramebuffer();this.setRenderTarget=function(A,B=0,q=0){M=A,I=B,S=q;let K=!0,z=null,de=!1,Te=!1;if(A){const Ae=he.get(A);if(Ae.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(x.FRAMEBUFFER,null),K=!1;else if(Ae.__webglFramebuffer===void 0)pe.setupRenderTarget(A);else if(Ae.__hasExternalTextures)pe.rebindTextures(A,he.get(A.texture).__webglTexture,he.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Be=A.depthTexture;if(Ae.__boundDepthTexture!==Be){if(Be!==null&&he.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(A)}}const Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Te=!0);const He=he.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[B])?z=He[B][q]:z=He[B],de=!0):A.samples>0&&pe.useMultisampledRTT(A)===!1?z=he.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[q]:z=He,V.copy(A.viewport),X.copy(A.scissor),L=A.scissorTest}else V.copy(qe).multiplyScalar(le).floor(),X.copy(lt).multiplyScalar(le).floor(),L=rt;if(q!==0&&(z=rd),H.bindFramebuffer(x.FRAMEBUFFER,z)&&K&&H.drawBuffers(A,z),H.viewport(V),H.scissor(X),H.setScissorTest(L),de){const Ae=he.get(A.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,q)}else if(Te){const Ae=B;for(let Ve=0;Ve<A.textures.length;Ve++){const He=he.get(A.textures[Ve]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+Ve,He.__webglTexture,q,Ae)}}else if(A!==null&&q!==0){const Ae=he.get(A.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Ae.__webglTexture,q)}P=-1},this.readRenderTargetPixels=function(A,B,q,K,z,de,Te,Le=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae){H.bindFramebuffer(x.FRAMEBUFFER,Ae);try{const Ve=A.textures[Le],He=Ve.format,Be=Ve.type;if(!Y.textureFormatReadable(He)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Be)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-K&&q>=0&&q<=A.height-z&&(A.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+Le),x.readPixels(B,q,K,z,Ue.convert(He),Ue.convert(Be),de))}finally{const Ve=M!==null?he.get(M).__webglFramebuffer:null;H.bindFramebuffer(x.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,B,q,K,z,de,Te,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae)if(B>=0&&B<=A.width-K&&q>=0&&q<=A.height-z){H.bindFramebuffer(x.FRAMEBUFFER,Ae);const Ve=A.textures[Le],He=Ve.format,Be=Ve.type;if(!Y.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,tt),x.bufferData(x.PIXEL_PACK_BUFFER,de.byteLength,x.STREAM_READ),A.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+Le),x.readPixels(B,q,K,z,Ue.convert(He),Ue.convert(Be),0);const pt=M!==null?he.get(M).__webglFramebuffer:null;H.bindFramebuffer(x.FRAMEBUFFER,pt);const Tt=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await rp(x,Tt,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,tt),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,de),x.deleteBuffer(tt),x.deleteSync(Tt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,q=0){const K=Math.pow(2,-q),z=Math.floor(A.image.width*K),de=Math.floor(A.image.height*K),Te=B!==null?B.x:0,Le=B!==null?B.y:0;pe.setTexture2D(A,0),x.copyTexSubImage2D(x.TEXTURE_2D,q,0,0,Te,Le,z,de),H.unbindTexture()};const ad=x.createFramebuffer(),od=x.createFramebuffer();this.copyTextureToTexture=function(A,B,q=null,K=null,z=0,de=null){de===null&&(z!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=z,z=0):de=0);let Te,Le,Ae,Ve,He,Be,tt,pt,Tt;const Et=A.isCompressedTexture?A.mipmaps[de]:A.image;if(q!==null)Te=q.max.x-q.min.x,Le=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Ve=q.min.x,He=q.min.y,Be=q.isBox3?q.min.z:0;else{const pn=Math.pow(2,-z);Te=Math.floor(Et.width*pn),Le=Math.floor(Et.height*pn),A.isDataArrayTexture?Ae=Et.depth:A.isData3DTexture?Ae=Math.floor(Et.depth*pn):Ae=1,Ve=0,He=0,Be=0}K!==null?(tt=K.x,pt=K.y,Tt=K.z):(tt=0,pt=0,Tt=0);const gt=Ue.convert(B.format),ze=Ue.convert(B.type);let yt;B.isData3DTexture?(pe.setTexture3D(B,0),yt=x.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(pe.setTexture2DArray(B,0),yt=x.TEXTURE_2D_ARRAY):(pe.setTexture2D(B,0),yt=x.TEXTURE_2D),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,B.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,B.unpackAlignment);const ct=x.getParameter(x.UNPACK_ROW_LENGTH),tn=x.getParameter(x.UNPACK_IMAGE_HEIGHT),Wi=x.getParameter(x.UNPACK_SKIP_PIXELS),nn=x.getParameter(x.UNPACK_SKIP_ROWS),Us=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,Et.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Et.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Ve),x.pixelStorei(x.UNPACK_SKIP_ROWS,He),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Be);const St=A.isDataArrayTexture||A.isData3DTexture,Qt=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const pn=he.get(A),Yt=he.get(B),en=he.get(pn.__renderTarget),no=he.get(Yt.__renderTarget);H.bindFramebuffer(x.READ_FRAMEBUFFER,en.__webglFramebuffer),H.bindFramebuffer(x.DRAW_FRAMEBUFFER,no.__webglFramebuffer);for(let Ri=0;Ri<Ae;Ri++)St&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,he.get(A).__webglTexture,z,Be+Ri),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,he.get(B).__webglTexture,de,Tt+Ri)),x.blitFramebuffer(Ve,He,Te,Le,tt,pt,Te,Le,x.DEPTH_BUFFER_BIT,x.NEAREST);H.bindFramebuffer(x.READ_FRAMEBUFFER,null),H.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||he.has(A)){const pn=he.get(A),Yt=he.get(B);H.bindFramebuffer(x.READ_FRAMEBUFFER,ad),H.bindFramebuffer(x.DRAW_FRAMEBUFFER,od);for(let en=0;en<Ae;en++)St?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,pn.__webglTexture,z,Be+en):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,pn.__webglTexture,z),Qt?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Yt.__webglTexture,de,Tt+en):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Yt.__webglTexture,de),z!==0?x.blitFramebuffer(Ve,He,Te,Le,tt,pt,Te,Le,x.COLOR_BUFFER_BIT,x.NEAREST):Qt?x.copyTexSubImage3D(yt,de,tt,pt,Tt+en,Ve,He,Te,Le):x.copyTexSubImage2D(yt,de,tt,pt,Ve,He,Te,Le);H.bindFramebuffer(x.READ_FRAMEBUFFER,null),H.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else Qt?A.isDataTexture||A.isData3DTexture?x.texSubImage3D(yt,de,tt,pt,Tt,Te,Le,Ae,gt,ze,Et.data):B.isCompressedArrayTexture?x.compressedTexSubImage3D(yt,de,tt,pt,Tt,Te,Le,Ae,gt,Et.data):x.texSubImage3D(yt,de,tt,pt,Tt,Te,Le,Ae,gt,ze,Et):A.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,de,tt,pt,Te,Le,gt,ze,Et.data):A.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,de,tt,pt,Et.width,Et.height,gt,Et.data):x.texSubImage2D(x.TEXTURE_2D,de,tt,pt,Te,Le,gt,ze,Et);x.pixelStorei(x.UNPACK_ROW_LENGTH,ct),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,tn),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Wi),x.pixelStorei(x.UNPACK_SKIP_ROWS,nn),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Us),de===0&&B.generateMipmaps&&x.generateMipmap(yt),H.unbindTexture()},this.initRenderTarget=function(A){he.get(A).__webglFramebuffer===void 0&&pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pe.setTextureCube(A,0):A.isData3DTexture?pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pe.setTexture2DArray(A,0):pe.setTexture2D(A,0),H.unbindTexture()},this.resetState=function(){I=0,S=0,M=null,H.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}function Yl(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new st;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=tu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);const g=tu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function tu(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Mt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const _=h.getComponent(f,g);o.setComponent(f+u,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function nu(i,e){if(e===qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vl||e===nf){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Vl)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class g_ extends Ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new y_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new F_(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ar.extractUrlBase(e);a=ar.resolveURL(c,this.path)}else a=ar.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new yf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pf){try{a[et.KHR_BINARY_GLTF]=new O_(e)}catch(u){s&&s(u);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new K_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new v_;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new k_(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new B_;break;case et.KHR_MESH_QUANTIZATION:a[u]=new z_;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function __(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class b_{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],qt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Tf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $l(h),c.distance=u;break;case"spot":c=new wc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),kn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class v_{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){const s=[];e.color=new me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}}class M_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class y_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(o,o)}return Promise.all(r)}}class S_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class T_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class E_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],qt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ot)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class w_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class A_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(o[0],o[1],o[2],qt),Promise.all(r)}}class R_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class C_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(o[0],o[1],o[2],qt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ot)),Promise.all(r)}}class P_{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class I_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class L_{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class D_{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class N_{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class U_{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class F_{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==gn.TRIANGLES&&c.mode!==gn.TRIANGLE_STRIP&&c.mode!==gn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const _=new $e,m=new D,p=new ai,v=new D(1,1,1),y=new ya(g.geometry,g.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,T),l.SCALE&&v.fromBufferAttribute(l.SCALE,T),y.setMatrixAt(T,_.compose(m,p,v));for(const T in l)if(T==="_COLOR_0"){const E=l[T];y.instanceColor=new Wl(E.array,E.itemSize,E.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&g.geometry.setAttribute(T,l[T]);bt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Pf="glTF",Ys=12,iu={JSON:1313821514,BIN:5130562};class O_{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ys),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ys,r=new DataView(e,Ys);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===iu.JSON){const c=new Uint8Array(e,Ys+a,o);this.content=n.decode(c)}else if(l===iu.BIN){const c=Ys+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class k_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=jl[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=jl[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=gs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const g in d.attributes){const _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},o,c,qt,f)})})}}class B_{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class z_{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class If extends Rr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,v=1-m,y=p-f+u;for(let T=0;T!==o;T++){const E=a[_+T+o],w=a[_+T+l]*h,C=a[g+T+o],I=a[g+T]*h;r[T]=v*E+y*w+m*C+p*I}return r}}const V_=new ai;class G_ extends If{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return V_.fromArray(r).normalize().toArray(r),r}}const gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},su={9728:wt,9729:$t,9984:ju,9985:ga,9986:Mi,9987:Qn},ru={33071:zn,33648:Ea,10497:si},Bo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},H_={CUBICSPLINE:void 0,LINEAR:_r,STEP:gr},zo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function W_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $a({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),i.DefaultMaterial}function Ui(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function kn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function X_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function q_(i){let e;const t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vo(t.attributes):e=i.indices+":"+Vo(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vo(i.targets[n]);return e}function Vo(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Kl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Y_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const j_=new $e;class K_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new __,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Tc(this.options.manager):this.textureLoader=new b0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ui(r,o,s),kn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(ar.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Bo[s.type],o=gs[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Mt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Bo[s.type],c=gs[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,m;if(d&&d!==u){const p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(v);y||(_=new c(o,p*d,s.count*d/h),y=new pf(_,d/h),t.cache.add(v,y)),m=new yr(y,l,f%d/h,g)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),m=new Mt(_,l,g);if(s.sparse!==void 0){const p=Bo.SCALAR,v=gs[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,E=new v(a[1],y,s.sparse.count*p),w=new c(a[2],T,s.sparse.count*l);o!==null&&(m=new Mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,I=E.length;C<I;C++){const S=E[C];if(m.setX(S,w[C*l]),l>=2&&m.setY(S,w[C*l+1]),l>=3&&m.setZ(S,w[C*l+2]),l>=4&&m.setW(S,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=su[f.magFilter]||$t,h.minFilter=su[f.minFilter]||Qn,h.wrapS=ru[f.wrapS]||si,h.wrapT=ru[f.wrapT]||si,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wt&&h.minFilter!==$t,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Pt(_);m.needsUpdate=!0,f(m)}),t.load(ar.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),kn(u,a),u.userData.mimeType=a.mimeType||Y_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ln,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new bc,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $a}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const u=s[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],qt),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ot)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ln);const h=r.alphaMode||zo.OPAQUE;if(h===zo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==kt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==kt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==kt){const u=r.emissiveFactor;o.emissive=new me().setRGB(u[0],u[1],u[2],qt)}return r.emissiveTexture!==void 0&&a!==kt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),kn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ui(s,u,r),u})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return au(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=q_(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=au(new st,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?W_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const _=h[d],m=a[d];let p;const v=c[d];if(m.mode===gn.TRIANGLES||m.mode===gn.TRIANGLE_STRIP||m.mode===gn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new qp(_,v):new Oe(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===gn.TRIANGLE_STRIP?p.geometry=nu(p.geometry,nf):m.mode===gn.TRIANGLE_FAN&&(p.geometry=nu(p.geometry,Vl));else if(m.mode===gn.LINES)p=new gf(_,v);else if(m.mode===gn.LINE_STRIP)p=new vc(_,v);else if(m.mode===gn.LINE_LOOP)p=new Qp(_,v);else if(m.mode===gn.POINTS)p=new Gn(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&$_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),kn(p,r),m.extensions&&Ui(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ui(s,u[0],r),u[0];const f=new hn;r.extensions&&Ui(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(yp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ja(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new $e;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new gc(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],g=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,T=f.length;y<T;y++){const E=f[y],w=d[y],C=g[y],I=_[y],S=m[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const M=n._createAnimationTracks(E,w,C,I,S);if(M)for(let P=0;P<M.length;P++)p.push(M[P])}const v=new c0(r,void 0,p);return kn(v,s),v})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,j_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new xf:c.length>1?h=new hn:c.length===1?h=c[0]:h=new bt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),kn(h,r),r.extensions&&Ui(n,h,r),r.matrix!==void 0){const u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new hn;n.name&&(r.name=s.createUniqueName(n.name)),kn(r,n),n.extensions&&Ui(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof fn||f instanceof Pt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];mi[r.path]===mi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(mi[r.path]){case mi.weights:c=Ts;break;case mi.rotation:c=Es;break;case mi.translation:case mi.scale:c=ws;break;default:switch(n.itemSize){case 1:c=Ts;break;case 2:case 3:default:c=ws;break}break}const h=s.interpolation!==void 0?H_[s.interpolation]:_r,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+mi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Kl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Es?G_:If;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Z_(i,e,t){const n=e.attributes,s=new oi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const h=Kl(gs[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const _=Kl(gs[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Hn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function au(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=jl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return nt.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),kn(i,e),Z_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?X_(i,e.targets,t):i})}var Ee=(i=>(i[i.Flowers=0]="Flowers",i[i.Grass=1]="Grass",i[i.Asphalt=2]="Asphalt",i[i.Sand=3]="Sand",i[i.Water=4]="Water",i[i.Gravel=5]="Gravel",i[i.Rows=6]="Rows",i[i.Dirt=7]="Dirt",i[i.Roof=8]="Roof",i[i.Siding=9]="Siding",i[i.Plaster=10]="Plaster",i[i.Concrete=11]="Concrete",i[i.Rock=12]="Rock",i[i.Bark=13]="Bark",i[i.Foliage=14]="Foliage",i[i.Planks=15]="Planks",i[i.Bricks=16]="Bricks",i[i.Paving=17]="Paving",i))(Ee||{});const Sr=18,Si=64,J_=[4,4,3,3,6,2,6,3,2.2,2.4,3,3,4,1.6,2.4,2,2.4,3],Dn=new mc(new Uint8Array(Si*Si*4*Sr).fill(128),Si,Si,Sr);Dn.format=cn;Dn.type=Pn;Dn.wrapS=Dn.wrapT=si;Dn.magFilter=wt;Dn.minFilter=Mi;Dn.generateMipmaps=!0;Dn.needsUpdate=!0;async function Q_(){const i=new Image;i.src="./textures/tiles.png",await i.decode();const e=document.createElement("canvas");e.width=Si,e.height=Si*Sr;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(i,0,0);const n=t.getImageData(0,0,Si,Si*Sr).data;Dn.image.data=new Uint8Array(n.buffer.slice(0)),Dn.needsUpdate=!0}const Lf={tileTex:{value:Dn},tileScale:{value:J_.map(i=>1/i)},time:{value:0}};function eb(i){Lf.time.value=i}const tb=`
vec3 shadeTile(vec3 base, vec2 uv, int layer) {
  if (layer == 4) uv += vec2(time * 0.05, time * 0.012);
  vec4 t = texture(tileTex, vec3(uv * tileScale[layer], float(layer)));
  return t.a > 0.75 ? base * t.rgb * 2.0 : t.rgb;
}`,nb=`
uniform highp sampler2DArray tileTex;
uniform float tileScale[${Sr}];
uniform float time;
varying vec3 vTexPos;
varying vec3 vTexNormal;
varying float vTile;
${tb}`;function Df(i,e,t){i.onBeforeCompile=n=>{Object.assign(n.uniforms,Lf);const s=e==="ground"?"float texScale = 1.0;":`
#ifdef USE_INSTANCING
        float texScale = length(instanceMatrix[0].xyz);
#else
        float texScale = length(modelMatrix[0].xyz);
#endif
`;n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float tile;
varying vec3 vTexPos;
varying vec3 vTexNormal;
varying float vTile;
${e==="ground"?`attribute float lat;
varying float vLat;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${s}
        vTexPos = position * texScale;
        vTexNormal = normal;
        vTile = tile;
        ${e==="ground"?"vLat = lat;":""}`);const r=e==="ground"?`{
          int layer = int(vTile + 0.5);
          vec3 c = shadeTile(diffuseColor.rgb * vColor, vTexPos.xz, layer);
          if (layer == 2) {
            // darker wheel tracks and a faint oil line along every lane
            float lc = (floor((vLat + 7.2) / 3.6) + 0.5) * 3.6 - 7.2;
            float off = abs(vLat - lc);
            float track = 1.0 - 0.13 * (1.0 - smoothstep(0.18, 0.42, abs(off - 0.88)));
            float oil = 1.0 - 0.07 * (1.0 - smoothstep(0.1, 0.35, off));
            c *= track * oil;
          }
          diffuseColor.rgb = c;
        }`:`{
          int layer = int(vTile + 0.5) - 1;
          vec3 base = diffuseColor.rgb * vColor;
          if (layer >= 0) {
            vec3 n = abs(vTexNormal);
            vec2 uv = n.y > max(n.x, n.z) ? vTexPos.xz : (n.x > n.z ? vec2(vTexPos.z, vTexPos.y) : vTexPos.xy);
            base = shadeTile(base, uv, layer);
          }
          diffuseColor.rgb = base;
        }`;n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${nb}${e==="ground"?`
varying float vLat;`:""}`).replace("#include <color_fragment>",r)},i.customProgramCacheKey=()=>t}function Nf(){const i=new qa({vertexColors:!0,flatShading:!0});return Df(i,"ground","tiles-ground"),i}function Uf(i={}){const e=new qa({vertexColors:!0,flatShading:!0,...i});return Df(e,"box",`tiles-box-${i.side??0}-${i.alphaTest??0}`),e}function Ja(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");s.imageSmoothingEnabled=!1,t(s);const r=new Mc(n);return r.magFilter=wt,r.minFilter=Mi,r}const js=new D;function xn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;js.copy(e),js[n]=0,js.normalize();const c=.5*a/(a+o),h=1-js.angleTo(i)/l;return Math.sign(js[t])===1?h*c:o/(a+o)+c+c*(1-h)}class Cc extends li{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new D,m=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[v+0]=xn(_,c,"z","y",r,n),d[v+1]=1-xn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[v+0]=1-xn(_,c,"z","y",r,n),d[v+1]=1-xn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[v+0]=1-xn(_,c,"x","z",r,e),d[v+1]=xn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-xn(_,c,"x","z",r,e),d[v+1]=1-xn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-xn(_,c,"x","y",r,e),d[v+1]=1-xn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[v+0]=xn(_,c,"x","y",r,e),d[v+1]=1-xn(_,c,"y","x",r,t);break}}static fromJSON(e){return new Cc(e.width,e.height,e.depth,e.segments,e.radius)}}const la=new me,ou=new $e,lu=new ai,cu=new dn;function ib(i,e,t){const n=i.index?i.toNonIndexed():i;n.deleteAttribute("uv");const s=n.getAttribute("position").count,r=new Float32Array(s*3);la.setHex(e);for(let a=0;a<s;a++)r[a*3]=la.r,r[a*3+1]=la.g,r[a*3+2]=la.b;return n.setAttribute("color",new Mt(r,3)),n.setAttribute("tile",new Mt(new Float32Array(s).fill(t<0?0:t+1),1)),n}class it{constructor(){ne(this,"parts",[]);ne(this,"layer",-1)}tile(e){return this.layer=e,this}place(e,t,n,s){const r=ib(e,t,this.layer);return cu.set((s==null?void 0:s[0])??0,(s==null?void 0:s[1])??0,(s==null?void 0:s[2])??0),lu.setFromEuler(cu),ou.compose(new D(...n),lu,new D(1,1,1)),r.applyMatrix4(ou),this.parts.push(r),this}box(e,t,n,s,r,a){return this.place(new li(e,t,n),s,r,a)}rbox(e,t,n,s,r,a,o){return this.place(new Cc(e,t,n,2,Math.min(s,e/2,t/2,n/2)*.999),r,a,o)}get empty(){return this.parts.length===0}cyl(e,t,n,s,r,a,o){return this.place(new Ar(e,t,n,s),r,a,o)}cone(e,t,n,s,r,a){return this.place(new Xa(e,t,n),s,r,a)}ico(e,t,n,s=[1,1,1]){const r=new Sc(e,0);return r.scale(...s),this.place(r,t,n)}roof(e,t,n,s,r){const a=e/2,o=t/2,l=[-a,0,o,a,0,o,a,n,0,-a,0,o,a,n,0,-a,n,0,a,0,-o,-a,0,-o,-a,n,0,a,0,-o,-a,n,0,a,n,0,-a,0,-o,-a,0,o,-a,n,0,a,0,o,a,0,-o,a,n,0],c=new st;return c.setAttribute("position",new je(l,3)),c.computeVertexNormals(),this.place(c,s,r)}build(){if(!this.parts.length)return new st;const e=Yl(this.parts,!1);if(!e)throw new Error("GeoBuilder: merge failed");return e.computeBoundingSphere(),e}}function un(i={}){return new qa({flatShading:!0,...i})}function Xt(i={}){return new kt(i)}function zt(i,e,t,n=4){const s=document.createElement("canvas");s.width=i*n,s.height=e*n;const r=s.getContext("2d");r.scale(n,n),t(r);const a=new Mc(s);return a.anisotropy=4,a}function Tr(i){let e=i;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function sb(){return Ja(32,32,i=>{const e=[[15,"rgba(255,244,214,0.10)"],[13,"rgba(255,244,214,0.18)"],[11,"rgba(255,246,222,0.32)"],[8,"rgba(255,250,235,0.75)"],[6,"#fffdf4"]];for(const[t,n]of e){i.fillStyle=n;for(let s=0;s<32;s++)for(let r=0;r<32;r++){const a=Math.hypot(r+.5-16,s+.5-16);a<=t&&a>t-2.2&&i.fillRect(r,s,1,1),t===6&&a<=t&&i.fillRect(r,s,1,1)}}})}function ca(i){const e=Tr(i),t=48,n=20,s=Array.from({length:5+Math.floor(e()*3)},(r,a)=>({x:8+a/6*32+e()*4,y:12-e()*4,r:4+e()*4.5}));return Ja(t,n,r=>{for(let a=0;a<n;a++)for(let o=0;o<t;o++){let l=!1,c=!1;for(const h of s){const u=Math.hypot((o-h.x)/1.15,a-h.y);u<h.r&&a<16&&(l=!0),u<h.r-1.3&&a<h.y-.5&&(c=!0)}l&&(r.fillStyle=a>=14?"#d5e1ec":c?"#ffffff":"#eef3f8",r.fillRect(o,a,1,1))}})}const Zl={};async function rb(){const i=new Tc,e="./textures/";await Promise.all(["hills","mountains"].map(async t=>{const n=await i.loadAsync(`${e}${t}.png`);n.wrapS=si,n.magFilter=wt,n.minFilter=$t,n.generateMipmaps=!1,Zl[t]=n}))}function hu(i,e,t,n,s,r){const a=new Ar(e,e,t,96,1,!0);a.translate(0,n+t/2,0),a.rotateY(s);const o=new Oe(a,Xt({map:i,transparent:!0,alphaTest:.4,side:Ft,fog:!1,depthWrite:!1}));return o.renderOrder=r,o}function ab(i,e=.9){const t=new hn,n=new Ss(1500,24,16),s=n.getAttribute("position"),r=new Float32Array(s.count*3),a=new me(i.skyTop),o=new me(i.skyMid),l=new me(i.haze),c=new me;for(let S=0;S<s.count;S++){const M=s.getY(S)/1500;M<.04?c.copy(l):M<.3?c.copy(l).lerp(o,(M-.04)/.26):c.copy(o).lerp(a,Math.min(1,(M-.3)/.5)),r.set([c.r,c.g,c.b],S*3)}n.setAttribute("color",new Mt(r,3));const h=new Oe(n,Xt({vertexColors:!0,side:Ft,fog:!1,depthWrite:!1}));h.renderOrder=-10,t.add(h);const u=Tr(42);if(i.night){const S=[],M=[];for(let V=0;V<700;V++){const X=u()*Math.PI*2,L=.08+Math.pow(u(),.7)*.9,O=Math.sqrt(1-L*L);S.push(Math.cos(X)*O*1400,L*1400,Math.sin(X)*O*1400);const Q=.45+u()*.55;c.setRGB(Q,Q,Q*(.9+u()*.2)),M.push(c.r,c.g,c.b)}const P=new st;P.setAttribute("position",new je(S,3)),P.setAttribute("color",new je(M,3));const U=new Gn(P,new Ln({size:2.2,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1}));U.renderOrder=-9.8,t.add(U)}const f=new D(...i.sunDir).normalize(),d=new dh(new Hl({map:i.night?ob():sb(),color:i.sunSprite,fog:!1,depthWrite:!1,transparent:!0}));d.position.copy(f).multiplyScalar(1350),d.scale.setScalar(i.sunSize),d.renderOrder=-9.5,t.add(d);const g=hu(Zl.mountains,1420,325,-30,.6,-9.3);g.material.color.setHex(i.farTint),t.add(g);const _=new it,m=e;_.cone(330,300,12,9085885,[Math.sin(m)*1300,120,-Math.cos(m)*1300]),_.cone(124,110,12,16054266,[Math.sin(m)*1300,215,-Math.cos(m)*1300]);const p=_.build(),v=p.getAttribute("color"),y=p.getAttribute("position"),T=new me(i.farTint);for(let S=0;S<v.count;S++){const M=Math.min(1,Math.max(0,(y.getY(S)+30)/150));c.setRGB(v.getX(S),v.getY(S),v.getZ(S)).multiply(T).lerp(l,.55*(1-M)),v.setXYZ(S,c.r,c.g,c.b)}const E=new Oe(p,new kt({vertexColors:!0,fog:!1}));E.renderOrder=-9.2,t.add(E);const w=hu(Zl.hills,1e3,180,-20,2.4,-9);w.material.color.setHex(i.farTint).multiplyScalar(i.night?.8:.97),t.add(w);const C=[ca(3),ca(8),ca(15),ca(21)],I=i.night?7:16;for(let S=0;S<I;S++){const M=S/I*Math.PI*2+u()*.3,P=900+u()*300,U=new Hl({map:C[S%C.length],color:i.cloudTint,fog:!1,depthWrite:!1,transparent:!0,opacity:i.night?.6:1}),V=new dh(U),X=170+u()*150;V.scale.set(X,X*(20/48),1),V.position.set(Math.sin(M)*P,230+u()*260,-Math.cos(M)*P),V.renderOrder=-8,t.add(V)}return t}function ob(){return Ja(32,32,i=>{for(let e=0;e<32;e++)for(let t=0;t<32;t++){const n=Math.hypot(t+.5-16,e+.5-16);if(n<=7){const s=Math.hypot(t-13,e-14)<2.6||Math.hypot(t-18.5,e-18)<2;i.fillStyle=s?"#d8d4c2":"#fffbea",i.fillRect(t,e,1,1)}else n<=11&&(i.fillStyle=`rgba(220,228,255,${.22-(n-7)*.05})`,i.fillRect(t,e,1,1))}})}const lb={cars:["sedan","taxi","van","suv","delivery","truck","police","hatchback-sports","garbage-truck","ambulance"],nature:["CommonTree_1","CommonTree_2","CommonTree_3","CommonTree_5","CommonTree_Autumn_1","CommonTree_Autumn_3","PineTree_1","PineTree_2","PineTree_3","BirchTree_1","BirchTree_2","Bush_1","Bush_2","BushBerries_1","Rock_Moss_2","PalmTree_1","PalmTree_2"],kenney:[...["a","c","e","h","i","j","o","s"].map(i=>`house-${i}`),...["a","b","d","f","g","i","k","skyscraper-a"].map(i=>`office-${i}`),...["h","i","k","o","s"].map(i=>`factory-${i}`),"light-curved","train-electric-bullet-a","train-electric-bullet-b","train-electric-city-a","train-electric-city-c","boat-fishing-small","boat-sail-a","boat-tug-a","boat-tug-c","boat-house-c","ship-cargo-a","buoy-flag"]},uu=["truck-grey"],La=["truck","truck-blue","truck-green","truck-white","truck-orange"],Ff={},Of={},kf={};function _n(i){const e=kf[i];if(!e)throw new Error(`model not loaded: ${i}`);return e}function cb(i,e){const t=i.getAttribute("color"),n=new Float32Array(t.count);if(e!=="cars"&&e!=="kenney")for(let s=0;s<t.count;s+=3){const r=t.getX(s),a=t.getY(s),o=t.getZ(s),l=Math.max(r,a,o),c=Math.min(r,a,o);let h=-1;e==="nature"?a>r*1.05&&a>o?h=Ee.Foliage:r>o*1.25&&l-c>.08?h=Ee.Bark:h=Ee.Rock:l-c<.12&&l>.55?h=Ee.Plaster:l<.35?h=Ee.Roof:r>o*1.3&&(h=Ee.Planks),n.fill(h+1,s,s+3)}i.setAttribute("tile",new Mt(n,1))}async function hb(i){const e=new g_,t="./models/",n=Object.entries(lb).flatMap(([c,h])=>h.map(u=>({dir:c,name:u}))),s=n.length+uu.length+La.length;let r=0;const a=new Tc,o=[...uu.map(async c=>{const h=await e.loadAsync(`${t}kenney/trucks/${c}.glb`),u=[];h.scene.updateMatrixWorld(!0),h.scene.traverse(g=>{const _=g;if(!_.isMesh)return;const m=new st;m.setAttribute("position",_.geometry.getAttribute("position").clone()),m.setAttribute("uv",_.geometry.getAttribute("uv").clone()),_.geometry.index&&m.setIndex(_.geometry.index.clone()),m.applyMatrix4(_.matrixWorld),u.push(m.index?m.toNonIndexed():m)});const f=u.length>1?Yl(u):u[0];f.computeBoundingBox();const d=f.boundingBox;f.translate(-(d.min.x+d.max.x)/2,-d.min.y,-(d.min.z+d.max.z)/2),f.computeVertexNormals(),f.computeBoundingBox(),Ff[c]=new Oe(f),i==null||i(++r,s)}),...La.map(async c=>{const h=await a.loadAsync(`${t}kenney/trucks/Textures/${c}.png`);h.magFilter=wt,h.minFilter=Mi,h.flipY=!1,Of[c]=h,i==null||i(++r,s)})],l=Promise.all([Q_(),rb()]);await Promise.all(n.map(async({dir:c,name:h})=>{const u=await e.loadAsync(`${t}${c}/${h}.glb`);u.scene.updateMatrixWorld(!0);const f=[];u.scene.traverse(_=>{const m=_;if(!m.isMesh)return;const p=new st;p.setAttribute("position",m.geometry.getAttribute("position").clone());const v=m.geometry.getAttribute("color"),y=new Float32Array(v.count*3);for(let T=0;T<v.count;T++)y.set([v.getX(T),v.getY(T),v.getZ(T)],T*3);p.setAttribute("color",new Mt(y,3)),m.geometry.index&&p.setIndex(m.geometry.index.clone()),p.applyMatrix4(m.matrixWorld),f.push(p.index?p.toNonIndexed():p)});const d=f.length>1?Yl(f):f[0];if(c==="nature"){const _=d.getAttribute("color"),m=new me;for(let p=0;p<_.count;p++)m.setRGB(_.getX(p),_.getY(p),_.getZ(p)).convertLinearToSRGB(),_.setXYZ(p,m.r,m.g,m.b)}d.computeBoundingBox();const g=d.boundingBox;d.translate(-(g.min.x+g.max.x)/2,-g.min.y,-(g.min.z+g.max.z)/2),c==="cars"&&d.rotateY(Math.PI),d.computeBoundingBox(),d.computeBoundingSphere(),cb(d,c),d.userData.imported=!0,kf[h]=d,i==null||i(++r,s)})),await Promise.all(o),await l}const Zt=Uf(),ub=zt(32,32,i=>{const e=i.createRadialGradient(16,16,2,16,16,16);e.addColorStop(0,"rgba(0,0,0,0.38)"),e.addColorStop(.7,"rgba(0,0,0,0.22)"),e.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=e,i.fillRect(0,0,32,32)}),fb=Xt({map:ub,transparent:!0,depthWrite:!1}),db=new Bt(1,1).rotateX(-Math.PI/2);function Jl(i,e){const t=new Oe(db,fb);return t.scale.set(i*1.35,1,e*1.15),t.position.y=.04,t.renderOrder=1,t}const Fn=[16777215],Go=[{kind:"model",model:"sedan",length:4.4,width:1.8,speed:[17,22],colors:Fn,weight:14},{kind:"model",model:"hatchback-sports",length:4.2,width:1.75,speed:[18,23],colors:Fn,weight:8},{kind:"model",model:"suv",length:4.6,width:1.85,speed:[16,21],colors:Fn,weight:10},{kind:"model",model:"taxi",length:4.5,width:1.8,speed:[16,21],colors:Fn,weight:9},{kind:"model",model:"van",length:4.7,width:1.8,speed:[15,20],colors:Fn,weight:9},{kind:"model",model:"truck",length:5,width:1.85,speed:[15,20],colors:Fn,weight:7},{kind:"model",model:"delivery",length:5.8,width:2.1,speed:[14,18],colors:Fn,weight:7},{kind:"model",model:"garbage-truck",length:6.2,width:2.25,speed:[13,16],colors:Fn,weight:2},{kind:"model",model:"police",length:4.6,width:1.8,speed:[18,22],colors:Fn,weight:2},{kind:"model",model:"ambulance",length:5.6,width:2,speed:[17,21],colors:Fn,weight:2},{kind:"kei",length:3.4,width:1.48,speed:[13,17],colors:[15987695,14342351],weight:10},{kind:"bus",length:11,width:2.45,speed:[14,18],colors:[15328207],weight:6},{kind:"boxtruck",length:8,width:2.3,speed:[14,18],colors:[3105460,3115598,14277076],weight:3},{kind:"kenneytruck",length:6.2,width:2.35,speed:[14,18],colors:[0,1,2,3,4],weight:9}];function pb(i){const e=Go.reduce((n,s)=>n+s.weight,0);let t=i*e;for(const n of Go)if((t-=n.weight)<0)return n;return Go[0]}const Ks=2504778,Ho=14164764,Wo=new Map;function Xo(i,e,t,n=.34){for(const s of t)for(const r of[-e/2+.12,e/2-.12])i.box(.26,n*2,n*2,1315860,[r,n,s])}function mb(i,e){const t=i.kind,n=`${i.model??t}:${e}`,s=Wo.get(n);if(s)return s;if(i.model){const o=_n(i.model),l=o.boundingBox.getSize(new D),c=i.width/l.x,h=o.clone().scale(c,c,i.length/l.z);return h.computeBoundingSphere(),Wo.set(n,h),h}const r=new it;switch(t){case"kei":r.box(1.48,1.3,1.3,e,[0,1,-1.05]),r.box(1.4,.55,.06,Ks,[0,1.35,-1.71]),r.box(1.4,.45,.06,Ks,[0,1.4,-.4]),r.box(1.48,.12,2.1,9079950,[0,.62,.65]);for(const o of[-.7,.7])r.box(.06,.4,2.1,e,[o,.88,.65]);r.box(1.48,.4,.06,e,[0,.88,1.68]);for(const o of[-.55,.55])r.box(.25,.15,.06,Ho,[o,.62,1.71]);Xo(r,1.48,[-1.05,1.1],.3);break;case"bus":r.box(2.45,2.7,11,e,[0,1.75,0]),r.box(2.47,.35,11.02,3046735,[0,1,0]),r.box(2.47,.85,9.4,Ks,[0,2.35,-.4]),r.box(2.1,.7,.06,Ks,[0,2.4,5.51]),r.box(2.2,.25,.06,3046735,[0,1.25,5.51]);for(const o of[-1,1])r.box(.25,.4,.06,Ho,[o,.95,5.51]);Xo(r,2.45,[-3.6,3.4],.48);break;case"boxtruck":r.box(2.2,2,1.9,15790056,[0,1.55,-3.05]),r.box(2,.75,.06,Ks,[0,2.1,-4]),r.box(2,.4,7.9,2236962,[0,.75,0]),r.box(2.3,2.6,5.8,e,[0,2.25,1.05]),r.box(2.32,.3,5.82,15790056,[0,3.2,1.05]);for(const o of[-.95,.95])r.box(.25,.25,.06,Ho,[o,.85,3.96]);Xo(r,2.2,[-3,2.6],.45);break}const a=r.build();return Wo.set(n,a),a}const fu=new Map;function xb(i,e){const t=new hn;if(i.kind==="kenneytruck"){let n=fu.get(e);n||fu.set(e,n=un({map:Of[La[e%La.length]],flatShading:!0}));const s=Ff["truck-grey"],r=s.geometry.boundingBox.getSize(new D),a=new Oe(s.geometry,n);return a.scale.set(i.width/r.x,i.width/r.x*1.05,i.length/r.z),t.add(a),t.add(Jl(i.width,i.length)),t}return t.add(new Oe(mb(i,e),Zt)),t.add(Jl(i.width,i.length)),t}const gb=new it().tile(Ee.Bark).box(.45,1.6,.45,7031340,[0,.8,0]).tile(Ee.Foliage).cone(2.3,4.6,6,3041843,[0,3.6,0]).cone(1.6,3.4,6,3635770,[0,5.6,0]).build(),du=new it().tile(Ee.Bark).box(.5,2.2,.5,7031340,[0,1.1,0]).tile(Ee.Foliage).ico(2.6,5016632,[0,4,0],[1,.85,1]).ico(1.6,5937728,[1.2,5,.4],[1,.85,1]).build(),_b=new it().tile(Ee.Foliage).ico(1.3,4160050,[0,.7,0],[1.3,.7,1]).build(),bb=new it().tile(Ee.Concrete).cyl(.13,.18,10,5,10262154,[0,5,0]).tile(-1).box(2.4,.14,.14,6117973,[0,9,0]).box(1.6,.12,.12,6117973,[0,8.2,0]).build(),vb=new it().box(.08,.34,1,13948626,[0,.62,0]).build(),Mb=new it().box(.13,.75,.13,9145994,[0,.38,0]).build();new li(1,1,1).translate(0,.5,0);new it().roof(1,1,1,16777215,[0,0,0]).build();const pu=zt(16,16,i=>{i.fillStyle="#c9c6bc",i.fillRect(0,0,16,16);for(let e=1;e<16;e+=4)for(let t=1;t<16;t+=4)i.fillStyle=(t*7+e*3)%5===0?"#e8d68a":"#3b4d62",i.fillRect(t,e,2,2);i.fillStyle="#a9a69c";for(let e=3;e<16;e+=4)i.fillRect(0,e,16,1)});pu.wrapS=pu.wrapT=si;function yb(i,e="#1f6f43"){return zt(128,48,t=>{t.fillStyle=e,t.fillRect(0,0,128,48),t.strokeStyle="#f2f2ee",t.lineWidth=2,t.strokeRect(3,3,122,42),t.fillStyle="#f2f2ee",t.textAlign="center",t.textBaseline="middle",t.font="bold 15px Arial, sans-serif",t.fillText(i[0],64,i.length>1?17:24),i[1]&&(t.font="bold 12px Arial, sans-serif",t.fillText(i[1],64,34))})}function mu(i,e,t,n){return zt(96,40,s=>{s.fillStyle=t,s.fillRect(0,0,96,40),s.fillStyle=n,s.textAlign="center",s.textBaseline="middle",s.font="bold 16px Arial Black, Arial, sans-serif",s.fillText(i,48,16),s.font="bold 9px Arial, sans-serif",s.fillText(e,48,32)})}function Zs(i,e,t,n,s=!1){const r=new it,a=n?9:7.4,o=6.6,l=2834261,c=6126486,h=8015150,u=s?Ee.Siding:Ee.Plaster;r.tile(Ee.Concrete).box(a+.2,.45,o+.2,9407620,[0,.22,0]),r.tile(u).box(a,2.75,o,i,[0,1.8,0]),r.box(a-.6,2.6,o-.6,i,[0,4.55,-.1]),r.tile(Ee.Roof).box(a+1.1,.22,o+1.1,e,[0,3.18,0]),r.tile(-1).box(a+.7,.18,o+.7,2763824,[0,3.05,0]),r.tile(Ee.Roof).roof(a+1.6,o+1.8,1.9,e,[0,5.85,-.1]),r.tile(-1).box(a+1.6,.18,o+1.8,2763824,[0,5.84,-.1]),r.box(a+1.7,.22,.36,3093046,[0,7.78,-.1]);const f=o/2+.03;r.tile(Ee.Planks).box(1.9,2.15,.06,h,[-a/2+1.6,1.53,f]),r.tile(-1),r.box(.08,2,.08,3811868,[-a/2+1.6,1.53,f+.04]),r.box(2.4,1.25,.06,l,[a/2-2,1.95,f]),r.box(2.55,.12,.1,t,[a/2-2,1.28,f+.03]),r.box(.06,1.25,.08,t,[a/2-2,1.95,f+.04]);const d=(o-.6)/2-.1+.03;r.box(2.6,1.9,.06,c,[-.9,4.45,d]),r.box(.06,1.9,.08,t,[-.9,4.45,d+.04]),r.box(1.3,1,.06,l,[a/2-1.5,4.8,d]);const g=a-1.6;r.tile(Ee.Planks),r.box(g,.16,1.25,h,[-.3,3.5,d+.62]),r.box(g,.1,.1,h,[-.3,4.42,d+1.2]),r.box(g,.1,.1,h,[-.3,3.92,d+1.2]);for(let _=-g/2;_<=g/2+.01;_+=g/6)r.box(.08,.9,.08,h,[-.3+_,3.98,d+1.2]);for(const _ of[-g/2-.3,g/2-.3])r.box(.1,.9,1.2,h,[_,3.98,d+.62]);r.tile(-1),r.box(g*.8,.04,.04,10133670,[-.3,5,d+1]),r.box(.8,.55,.3,15263970,[a/2-1,.75,f+.15]);for(const _ of[-a/2-.03,a/2+.03])r.box(.06,1,1.4,l,[_,1.95,.6]),r.box(.06,.9,1.2,l,[_*((a-.6)/a),4.7,-.4]);return r.build()}const xu=[Zs(15459279,4148318,13617334,!1),Zs(14276303,4935509,15921126,!0),Zs(14206108,9322286,7031344,!1),Zs(12159584,3102822,15129803,!0,!0),Zs(14867659,5591630,8015150,!1,!0)],gu=new Map;function _u(i){const e=gu.get(i);if(e)return e;const t=_n(i).clone(),n=t.getAttribute("color"),s=[new me(16234959),new me(15900092),new me(16503777)];for(let r=0;r<n.count;r+=3){const a=n.getX(r),o=n.getY(r),l=n.getZ(r);if(o>a*1.05&&o>l){const c=s[r/3%3|0],h=.85+Math.min(.25,o*.4);for(let u=0;u<3;u++)n.setXYZ(r+u,Math.min(1,c.r*h),Math.min(1,c.g*h),Math.min(1,c.b*h))}else for(let c=0;c<3;c++)n.setXYZ(r+c,a*.85,o*.7,l*.7)}return t.userData.imported=!0,gu.set(i,t),t}const Sb=Ja(16,12,i=>{let e=5;const t=()=>(e=(e*9301+49297)%233280)/233280,n=["#3f7a2c","#4f8f34","#64a63e","#7dbb4a"];for(let s=0;s<15;s++){const r=1+Math.floor(t()*14),a=4+Math.floor(t()*8),o=t()<.5?-1:1;for(let l=0;l<a;l++)i.fillStyle=n[Math.min(3,Math.floor(l/a*4))],i.fillRect(r+(l>a*.6?o:0),11-l,1,1)}for(const[s,r,a]of[[4,3,"#fff6e8"],[11,2,"#ffd84a"]])i.fillStyle=a,i.fillRect(s,r,2,1)}),Tb=un({map:Sb,alphaTest:.5,flatShading:!1}),Eb=(()=>{const i=new Bt(1.4,1.05).translate(0,.5,0),e=[i,i.clone().rotateY(Math.PI/2),i.clone().rotateY(Math.PI),i.clone().rotateY(-Math.PI/2)].map(a=>a.toNonIndexed()),t=new Float32Array(e.flatMap(a=>Array.from(a.getAttribute("position").array))),n=new Float32Array(e.flatMap(a=>Array.from(a.getAttribute("uv").array))),s=new st;s.setAttribute("position",new Mt(t,3)),s.setAttribute("uv",new Mt(n,2));const r=new Float32Array(t.length);for(let a=1;a<r.length;a+=3)r[a]=1;return s.setAttribute("normal",new Mt(r,3)),s.computeBoundingSphere(),s})(),bu=new Map,vu=[4673886,3883336,3100522,5986902,9061936,4152661],Mu=[15854556,15129538,14473423,13812386,16052714,13159888];function Js(i,e,t){const n=`${i}:${e}:${t}`,s=bu.get(n);if(s)return s;const r=_n(i).clone(),a=r.getAttribute("color"),o=r.getAttribute("tile"),l=new me(e),c=new me(t);for(let h=0;h<a.count;h+=3){const u=a.getX(h),f=a.getY(h),d=a.getZ(h),g=Math.max(u,f,d),_=Math.min(u,f,d);let m=null,p=0,v=1;f>u*1.25&&f>d*1.05?(m=l,v=Math.min(1.15,f/.62),p=Ee.Roof+1):g-_<.06&&g>.72?(m=c,v=g/.92,p=Ee.Plaster+1):g-_<.06&&g<.42&&(p=Ee.Concrete+1);for(let y=0;y<3;y++)m&&a.setXYZ(h+y,Math.min(1,m.r*v),Math.min(1,m.g*v),Math.min(1,m.b*v)),o.setX(h+y,p)}return r.userData.imported=!0,bu.set(n,r),r}const xi=[{id:"front",label:"Frente",jp:"前"},{id:"side",label:"Lateral",jp:"横"},{id:"rear",label:"Traseira",jp:"後"},{id:"lights",label:"Luzes",jp:"電飾"}],As={paint:[{id:"white",name:"Branco pérola",hex:"#f4f3ee",s1:"#1f4fa8",s2:"#c8282b",line:"#8e8f8c"},{id:"red",name:"Vermelho laca",hex:"#c41e2a",s1:"#f6cf48",s2:"#1a1a1e",line:"#7a1018"},{id:"jade",name:"Verde jade",hex:"#1f7a5c",s1:"#f4f3ee",s2:"#f6cf48",line:"#0f4a38"},{id:"navy",name:"Azul-marinho",hex:"#1d2f6b",s1:"#f4f3ee",s2:"#d5141e",line:"#0e1a40"},{id:"black",name:"Preto e ouro",hex:"#18181c",s1:"#f6cf48",s2:"#c8202a",line:"#3a3a40"},{id:"purple",name:"Roxo imperial",hex:"#5a1f7a",s1:"#f6cf48",s2:"#f4f3ee",line:"#320f45"},{id:"gold",name:"Amarelo-ouro",hex:"#f2b51c",s1:"#18181c",s2:"#c8202a",line:"#9a6a08"},{id:"pink",name:"Rosa sakura",hex:"#f08cb0",s1:"#f4f3ee",s2:"#8a1f4a",line:"#a8506e"},{id:"orange",name:"Laranja",hex:"#e8641c",s1:"#f4f3ee",s2:"#18181c",line:"#9a3a0a"},{id:"silver",name:"Prata",hex:"#b9c0c8",s1:"#1d2f6b",s2:"#c8202a",line:"#6e767e"},{id:"sky",name:"Azul-céu",hex:"#4a9ad8",s1:"#f4f3ee",s2:"#1d2f6b",line:"#2a5f8e"}],metal:[{id:"chrome",name:"Cromado",hex:"#eef1f5"},{id:"gold",name:"Dourado",hex:"#f0c23a"},{id:"black",name:"Cromo negro",hex:"#3a3c42"},{id:"red",name:"Vermelho",hex:"#d03440"},{id:"blue",name:"Azul",hex:"#3a6ad0"},{id:"white",name:"Branco",hex:"#fbfbf6"}],lens:[{id:"white",name:"Branca",hex:"#fffbe6"},{id:"yellow",name:"Amarela",hex:"#ffd84a"},{id:"xenon",name:"Xenon azul",hex:"#bfe0ff"}],tail:[{id:"red",name:"Vermelha",hex:"#ff2a1a"},{id:"amber",name:"Vermelha e âmbar",hex:"#ff2a1a",hues:["#ff2a1a","#ffa020"]},{id:"smoke",name:"Fumê",hex:"#8a1a16"}],frame:[{id:"gold",name:"Moldura dourada",hex:"#f6cf48"},{id:"silver",name:"Moldura prata",hex:"#dfe4ea"},{id:"red",name:"Moldura vermelha",hex:"#d61f2a"},{id:"black",name:"Moldura preta",hex:"#202024"},{id:"blue",name:"Moldura azul",hex:"#2f5fc0"}],andon:[{id:"red",name:"Vermelho",hex:"#d61f2a",s1:"#8d0f17",ink:"#fff1a8"},{id:"blue",name:"Azul",hex:"#2a4aa0",s1:"#121f55",ink:"#fff1a8"},{id:"purple",name:"Roxo",hex:"#8a2ab0",s1:"#3f0d5a",ink:"#ffe0f0"},{id:"black",name:"Preto",hex:"#2a2a30",s1:"#0c0c0e",ink:"#f6cf48"},{id:"green",name:"Verde",hex:"#1f8a4a",s1:"#0c3f20",ink:"#f4f3ee"},{id:"gold",name:"Dourado",hex:"#f6cf48",s1:"#b8860b",ink:"#2a1a08"}],flap:[{id:"red",name:"Vermelho",hex:"#c8202a",ink:"#ffffff"},{id:"black",name:"Preto",hex:"#18181c",ink:"#f6cf48"},{id:"blue",name:"Azul",hex:"#1d3f9a",ink:"#ffffff"},{id:"white",name:"Branco",hex:"#f4f3ee",ink:"#c8202a"},{id:"green",name:"Verde",hex:"#1f7a4a",ink:"#ffffff"},{id:"gold",name:"Dourado",hex:"#f0c23a",ink:"#18181c"}],lamp:[{id:"rainbow",name:"Arco-íris",hex:"#ffb020",hues:["#ffb020","#ff3b2e","#4fe36a","#3aa0ff","#ffe14a","#ff6ad5"]},{id:"amber",name:"Âmbar",hex:"#ffb020",hues:["#ffb020","#ffc640","#ff9a10"]},{id:"ruby",name:"Rubi",hex:"#ff3b2e",hues:["#ff3b2e","#ff6a2a","#ff2050"]},{id:"ice",name:"Azul-gelo",hex:"#3aa0ff",hues:["#3aa0ff","#bfe6ff","#6ac8ff"]},{id:"emerald",name:"Esmeralda",hex:"#3ad86a",hues:["#3ad86a","#8af0a0","#20b858"]},{id:"sakura",name:"Sakura",hex:"#ff7ac8",hues:["#ff7ac8","#ffc0e0","#ff4aa8"]},{id:"white",name:"Branco",hex:"#f4f6ff",hues:["#f4f6ff","#fff4d8"]},{id:"violet",name:"Violeta",hex:"#a05aff",hues:["#a05aff","#d0a0ff","#7a3aff"]}],neon:[{id:"pink",name:"Rosa",hex:"#ff3aa8"},{id:"blue",name:"Azul",hex:"#2e9bff"},{id:"green",name:"Verde",hex:"#3aff7a"},{id:"purple",name:"Roxo",hex:"#a04aff"},{id:"red",name:"Vermelho",hex:"#ff2a2a"},{id:"white",name:"Branco",hex:"#eaf2ff"},{id:"rainbow",name:"Arco-íris",hex:"#ff3aa8",hues:["#ff3aa8","#ffb020","#3aff7a","#2e9bff","#a04aff"]}],none:[{id:"-",name:"",hex:"#ffffff"}]};function Ct(i,e,t,n,s,r,a){return{id:i,area:e,label:t,jp:n,palette:s,colour:r,shapes:a.map(([o,l,c,h,u])=>({id:`${i}.${o}`,key:o,name:l,desc:c,price:h,style:u}))}}const wi=[Ct("cab","front","Pintura da cabine","キャブ塗装","paint","white",[["classic","Faixas clássicas","Faixa larga com filete embaixo, como os caminhões dos anos 70.",0,0],["double","Faixa dupla","Duas faixas paralelas de ponta a ponta.",12e3,2],["wide","Faixa larga","Uma faixa grossa com filete no meio.",14e3,2],["wave","Faixa de ondas","Faixa ondulada, como as ondas de Hokusai.",18e3,3],["flames","Chamas","Labaredas subindo da base da cabine.",26e3,4],["plain","Lisa","Só a cor, com um filete fino.",6e3,1]]),Ct("grille","front","Grade frontal","グリル","metal","chrome",[["slats","Lâminas horizontais","A grade de fábrica, com o emblema no meio.",0,0],["honeycomb","Colmeia","Malha de favos de mel.",14e3,2],["vertical","Barras verticais","Barras grossas em pé, estilo americano.",16e3,2],["mesh","Malha diagonal","Malha cruzada em diagonal.",15e3,2],["emblem","Emblema grande","Grade larga com um sol dourado enorme.",24e3,3],["lamps","Grade de luzes","Lâminas com uma fileira de lâmpadas.",3e4,4]]),Ct("headlights","front","Faróis","ヘッドライト","lens","white",[["square","Quadrados duplos","Dois faróis quadrados de cada lado.",0,0],["round4","Redondos quádruplos","Quatro faróis redondos, estilo clássico.",12e3,2],["rect","Retangular único","Um farol largo de cada lado.",1e4,1],["tiger","Olho de tigre","Faróis inclinados de olhar bravo.",18e3,3],["biground","Redondo grande","Um farolzão redondo com aro cromado.",16e3,2]]),Ct("fbumper","front","Para-choque dianteiro","フロントバンパー","metal","chrome",[["std","Padrão","Para-choque de fábrica com lâmpadas.",0,0],["funadeco","Funadeco","O para-choque fundo em forma de barco (舟デコ).",34e3,5],["sandan","Três níveis","Três degraus de cromo, um sobre o outro (三段).",3e4,4],["kaku","Quadrado com luzes","Bloco reto com duas fileiras de lâmpadas (角).",26e3,4],["spoiler","Spoiler baixo","Baixo, com lábio rente ao chão.",18e3,2],["wings","Com asas","Pontas viradas para cima com lâmpadas.",28e3,4]]),Ct("visor","front","Viseira","サンバイザー","metal","chrome",[["std","Padrão","Viseira cromada sobre o para-brisa, com lâmpadas.",0,0],["long","Longa","Comprida, avançando bem sobre o para-brisa.",12e3,2],["double","Dupla","Duas viseiras empilhadas (二段).",18e3,3],["lamps","Com duas fileiras","Duas fileiras de lâmpadas na borda.",16e3,3],["wing","Asa larga","Mais larga que a cabine, com aletas.",22e3,3],["none","Sem viseira","Para-brisa limpo.",2e3,0]]),Ct("roof","front","Teto da cabine","キャブ屋根","metal","chrome",[["std","Coroa baixa","A coroa de fábrica com o letreiro.",0,0],["crown","Coroa alta","Coroa alta com aletas e duas fileiras de luzes.",4e4,6],["horns","Buzinas yankee","Três cornetas cromadas sobre o teto (ヤンキーホーン).",26e3,4],["double","Letreiro duplo","Dois letreiros empilhados.",24e3,3],["lightbar","Barra de faróis","Barra com faróis redondos grandes.",22e3,3]]),Ct("mirrors","front","Retrovisores","ミラー","metal","chrome",[["std","Haste longa","Retrovisores de para-lama em hastes finas.",0,0],["double","Haste dupla","Duas hastes e espelho maior.",8e3,1],["bus","Estilo ônibus","Braço curvo para a frente e espelho redondo.",14e3,2],["lamps","Com luzes","Hastes cheias de lâmpadas.",16e3,3]]),Ct("andon","front","Letreiro (andon)","行灯","andon","red",[["tokaido","東海道 丸","Tōkaidō-maru: o nome de estrada do caminhão.",0,0],["ichiban","一番星","Ichibanboshi: a primeira estrela da noite.",8e3,1],["yume","夢街道","Yume Kaidō: a estrada dos sonhos.",8e3,1],["otoko","男一匹","Otoko ippiki: um homem sozinho na estrada.",1e4,2],["hokuto","北斗星","Hokutosei: a Ursa Maior que guia à noite.",1e4,2],["bakuso","爆走一番","Bakusō ichiban: o mais veloz da estrada.",12e3,2],["aishu","哀愁","Aishū: a melancolia do estradeiro.",1e4,2],["tenka","天下御免","Tenka gomen: com licença do mundo inteiro.",14e3,3]]),Ct("side","side","Painel lateral (mural)","サイドパネル","frame","gold",[["fuji","Fuji e grous","Monte Fuji ao amanhecer, sol nascente e grous.",0,0],["sun","Sol nascente","Raios vermelhos e brancos de ponta a ponta.",22e3,3],["wave","Grande onda","Ondas enormes com espuma, barcos e o Fuji ao fundo.",34e3,5],["koi","Lago das carpas","Carpas coloridas entre flores de lótus.",3e4,4],["moon","Sakura ao luar","Noite azul, lua cheia e galhos de cerejeira.",38e3,5],["fans","Leques dourados","Leques abertos sobre um fundo vermelho.",3e4,4],["thunder","Raijin","Raios e nuvens de tempestade do deus do trovão.",36e3,5]]),Ct("guard","side","Saia lateral","サイドバンパー","metal","chrome",[["std","Padrão","Saia cromada entre as rodas com filete dourado.",0,0],["funadeco","Funadeco","Saia funda e curva em forma de barco.",26e3,4],["bars","Grade de barras","Trilhos com barras verticais.",18e3,3],["double","Trilho duplo","Dois trilhos cromados.",14e3,2],["plain","Painel liso","Painel baixo e liso.",8e3,1]]),Ct("stacks","side","Escapamentos","煙突","metal","chrome",[["twin","Duplo","Duas chaminés atrás da cabine, pontas douradas.",0,0],["quad","Quádruplo","Mais um par de chaminés, mais alto.",26e3,4],["tall","Duplo alto","Duas chaminés bem altas.",16e3,2],["bent","Curvados","Chaminés com a ponta virada para trás.",2e4,3],["fat","Grossos","Duas chaminés largas com bocas grandes.",22e3,3],["none","Sem chaminés","Escapamento por baixo.",2e3,0]]),Ct("wheels","side","Rodas","ホイール","metal","chrome",[["disc","Disco","Disco cromado com porcas.",0,0],["spokes","Raios","Seis raios retos.",14e3,2],["star","Estrela","Cinco raios largos em estrela.",16e3,2],["vented","Ventilada","Disco com furos redondos.",12e3,1],["dome","Calota abaulada","Calota lisa e brilhante.",18e3,3]]),Ct("flaps","side","Para-lamas (lameiros)","泥除け","flap","red",[["yume","夢","Yume: sonho.",0,0],["otoko","男","Otoko: homem.",4e3,1],["ryu","龍","Ryū: dragão.",6e3,1],["samurai","侍","Samurai.",6e3,1],["matsuri","祭","Matsuri: festa.",6e3,1],["hana","華","Hana: flor, esplendor.",6e3,1]]),Ct("rear","rear","Porta traseira (mural)","後扉","frame","gold",[["koi","Carpa saltando","A carpa sobe a cachoeira: perseverança.",0,0],["fuji","Fuji vermelho","O Fuji vermelho do fim de verão.",18e3,3],["tiger","Olhos do tigre","Listras de tigre e um olhar que assusta quem vem atrás.",24e3,4],["sun","Sol nascente","Raios vermelhos e brancos.",16e3,2],["waves","Mar bravo","Ondas e espuma subindo pela porta.",22e3,3]]),Ct("rbumper","rear","Para-choque traseiro","リアバンパー","metal","chrome",[["fishtail","Rabo de peixe","Camadas de cromo com aletas para cima.",0,0],["sandan","Três níveis","Três degraus de cromo (三段).",28e3,4],["straight","Reto","Simples e baixo.",8e3,1],["kaku","Quadrado com luzes","Bloco reto com duas fileiras de lâmpadas.",24e3,4],["bigwings","Asas grandes","Aletas altas com lâmpadas nas pontas.",32e3,5]]),Ct("tail","rear","Lanternas e luz de freio","テールランプ","tail","red",[["round6","6 redondas","Seis lanternas redondas.",0,0],["round8","8 redondas","Oito lanternas em fila.",1e4,2],["rect","Retangulares","Quatro lanternas retangulares.",8e3,1],["stacked","Duas fileiras","Duas fileiras de lanternas pequenas.",12e3,2],["big","Redondas grandes","Quatro lanternas grandes.",12e3,2]]),Ct("lamps","lights","Luzes de marcação","マーカーランプ","lamp","rainbow",[["round","Redondas","Lâmpadas redondas pequenas.",0,0],["big","Redondas grandes","Lâmpadas maiores e mais fortes.",16e3,2],["bullet","Bala","Lâmpadas compridas em forma de bala.",18e3,3],["square","Quadradas","Lâmpadas quadradas.",14e3,2],["loaded","Carregado","Uma fileira a mais em volta do baú.",3e4,5]]),Ct("effect","lights","Efeito das luzes","点滅","none","-",[["chase","Sequencial","As luzes correm em sequência.",0,0],["blink","Pisca juntas","Todas piscam ao mesmo tempo.",6e3,1],["alt","Alternado","Metade pisca de cada vez.",6e3,1],["breathe","Respiração","Acendem e apagam devagar.",8e3,1],["steady","Fixas","Sempre acesas no máximo.",4e3,1]]),Ct("neon","lights","Neon de baixo (xenon)","アンダーネオン","neon","pink",[["none","Sem neon","Sem luz embaixo do caminhão.",0,0],["steady","Contínuo","Tubos de neon acesos embaixo do chassi.",2e4,3],["pulse","Pulsante","O neon pulsa devagar.",24e3,4],["chase","Sequencial","A luz corre da frente para trás.",28e3,4]])],Da=Object.fromEntries(wi.map(i=>[i.id,i]));function ha(i){return wi.filter(e=>e.area===i)}function Er(i,e){return Da[i].shapes.find(t=>t.key===e)}function Bf(i,e){const t=As[Da[i].palette];return t.find(n=>n.id===e)??t[0]}const Na=Object.fromEntries(wi.map(i=>[i.id,{s:i.shapes[0].key,c:i.colour}]));function Ua(i){return JSON.parse(JSON.stringify(i))}const zf="dekotora-garage2",wb="dekotora-garage",Ql=wi.flatMap(i=>i.shapes.filter(e=>e.price===0).map(e=>e.id));function Ab(i){var l,c;const e=Ua(Na),t=new Set(Ql),n=new Set(i.owned??[]),s=Object.values(i.look??{}),r=(h,u,f)=>{t.add(`${h}.${u}`),f&&(e[h].s=u)};for(const h of n){const[u,f]=h.split("-");(u==="side"||u==="rear"||u==="andon")&&Er(u,f)&&r(u,f,s.includes(h))}if(n.has("chrome-stacks")&&r("stacks","quad",s.includes("chrome-stacks")),n.has("chrome-crown")&&r("roof","crown",s.includes("chrome-crown")),s.includes("chrome-gold"))for(const h of wi)h.palette==="metal"&&(e[h.id].c="gold");const a=(((l=i.look)==null?void 0:l.paint)??"").replace("paint-","");As.paint.some(h=>h.id===a)&&(e.cab.c=a);const o=(((c=i.look)==null?void 0:c.lamps)??"").replace("lamps-","");return As.lamp.some(h=>h.id===o)&&(e.lamps.c=o),{owned:[...t],look:e}}function Rb(){var i;try{const e=JSON.parse(localStorage.getItem(zf)||"null");if(!e){const s=JSON.parse(localStorage.getItem(wb)||"null");if(s){const r=Ab(s);return Vf(r),r}}const t=new Set([...Ql,...Array.isArray(e==null?void 0:e.owned)?e.owned:[]]),n=Ua(Na);for(const s of wi){const r=(i=e==null?void 0:e.look)==null?void 0:i[s.id];r&&Er(s.id,r.s)&&t.has(`${s.id}.${r.s}`)&&(n[s.id].s=r.s),r&&As[s.palette].some(a=>a.id===r.c)&&(n[s.id].c=r.c)}return{owned:[...t],look:n}}catch{return{owned:[...Ql],look:Ua(Na)}}}function Vf(i){try{localStorage.setItem(zf,JSON.stringify(i))}catch{}}function ua(i){return wi.reduce((e,t)=>{var n;return e+(((n=Er(t.id,i[t.id].s))==null?void 0:n.style)??0)},0)}const Cb=wi.reduce((i,e)=>i+Math.max(...e.shapes.map(t=>t.style)),0);function Cr(i,e,t,n,s,r,a){for(let o=0;o<s;o++){const l=o/s*Math.PI*2,c=(o+1)/s*Math.PI*2;i.fillStyle=o%2?r:a,i.beginPath(),i.moveTo(e,t),i.lineTo(e+Math.cos(l)*n,t+Math.sin(l)*n),i.lineTo(e+Math.cos(c)*n,t+Math.sin(c)*n),i.closePath(),i.fill()}}function Pr(i,e,t,n,s,r=1){let a=r;const o=()=>(a=(a*9301+49297)%233280)/233280,l=i.createLinearGradient(0,e,0,n);l.addColorStop(0,"#1f5fae"),l.addColorStop(1,"#0d2c66"),i.fillStyle=l,i.fillRect(0,e,t,n-e);for(let c=0;c<4;c++){const h=e+c*s*.62;for(let u=-s+c%2*(s/2);u<t+s;u+=s){i.fillStyle=c%2?"#2f74c4":"#255fb0",i.beginPath(),i.arc(u,h+s*.55,s*.55,Math.PI,0),i.fill(),i.strokeStyle="#f4f7fb",i.lineWidth=1.6,i.beginPath(),i.arc(u,h+s*.55,s*.55,Math.PI*1.08,Math.PI*1.75),i.stroke(),i.fillStyle="#ffffff";for(let f=0;f<3;f++){const d=Math.PI*(1.2+f*.17);i.beginPath(),i.arc(u+Math.cos(d)*s*.55,h+s*.55+Math.sin(d)*s*.55,1.1+o()*.8,0,Math.PI*2),i.fill()}}}}function Ns(i,e,t,n,s){let r=s;const a=()=>(r=(r*9301+49297)%233280)/233280;for(let o=0;o<n;o++){const l=a()*e,c=a()*t*.7,h=1.6+a()*1.4;i.fillStyle=o%4?"#f8b4cd":"#ffffff";for(let u=0;u<5;u++){const f=u/5*Math.PI*2;i.beginPath(),i.arc(l+Math.cos(f)*h*.7,c+Math.sin(f)*h*.7,h*.6,0,Math.PI*2),i.fill()}i.fillStyle="#e04f86",i.fillRect(l-.5,c-.5,1,1)}}function Jt(i,e,t,n){i.fillStyle="#f3c53c",i.strokeStyle="#8a5a12",i.lineWidth=1;for(const[s,r,a]of[[0,0,1],[1.1,-.35,.8],[2,.05,.9],[-1,.1,.7]])i.beginPath(),i.arc(e+s*n,t+r*n,a*n,0,Math.PI*2),i.fill(),i.stroke();i.fillRect(e-1.3*n,t,4*n,.9*n)}let or="#f6cf48";function wr(i,e){const t=new me(i);return e>0?t.lerp(new me(1,1,1),e):t.multiplyScalar(1+e),`#${t.getHexString()}`}function vn(i,e,t){i.strokeStyle=wr(or,-.6),i.lineWidth=6,i.strokeRect(3,3,e-6,t-6),i.strokeStyle=or,i.lineWidth=3,i.strokeRect(3,3,e-6,t-6),i.strokeStyle=wr(or,.6),i.lineWidth=1,i.strokeRect(5,5,e-10,t-10)}function Bi(i,e,t,n,s,r,a=1){i.save(),i.translate(e,t),i.scale(a*n,n),i.rotate(-.35),i.fillStyle=s,i.strokeStyle="#1a1a1a",i.lineWidth=.8,i.beginPath(),i.ellipse(0,0,16,7,0,0,Math.PI*2),i.fill(),i.stroke(),i.beginPath(),i.moveTo(-13,0),i.lineTo(-27,-9),i.lineTo(-23,0),i.lineTo(-27,9),i.closePath(),i.fill(),i.stroke(),i.fillStyle=r,i.beginPath(),i.ellipse(2,-2,6,3.5,.2,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(-7,1,3.5,2.5,0,0,Math.PI*2),i.fill(),i.fillStyle="#111",i.beginPath(),i.arc(11,-2,1.2,0,Math.PI*2),i.fill(),i.restore()}function Gf(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#14306e"),e.addColorStop(.45,"#3d6fc0"),e.addColorStop(.75,"#f2a24a"),e.addColorStop(1,"#f6d27a"),i.fillStyle=e,i.fillRect(0,0,256,84),i.save(),i.beginPath(),i.rect(160,0,96,84),i.clip(),Cr(i,212,40,130,22,"rgba(200,32,42,0.9)","rgba(255,236,200,0.9)"),i.restore(),i.fillStyle="#d5141e",i.beginPath(),i.arc(212,40,17,0,Math.PI*2),i.fill(),i.fillStyle="#2a3c78",i.beginPath(),i.moveTo(40,66),i.lineTo(98,18),i.lineTo(110,18),i.lineTo(172,66),i.closePath(),i.fill(),i.fillStyle="#f4f6fb",i.beginPath(),i.moveTo(82,31),i.lineTo(98,18),i.lineTo(110,18),i.lineTo(127,31);for(let t=127;t>=82;t-=5)i.lineTo(t,31+(t/5%2?4:0));i.closePath(),i.fill(),Jt(i,28,20,5),Jt(i,140,46,4),Jt(i,60,52,4);for(const[t,n,s]of[[130,16,1],[150,24,.8]])i.save(),i.translate(t,n),i.scale(s,s),i.strokeStyle="#ffffff",i.lineWidth=2,i.beginPath(),i.moveTo(-9,-3),i.quadraticCurveTo(-3,2,0,0),i.quadraticCurveTo(3,2,9,-3),i.stroke(),i.fillStyle="#d5141e",i.fillRect(-1,-1,2,2),i.restore();Pr(i,62,256,84,13,7),Bi(i,30,64,.7,"#f07a1a","#ffffff"),Ns(i,256,84,30,11),vn(i,256,84),i.fillStyle="#14141a",i.fillRect(236,10,14,50),i.strokeStyle="#f6cf48",i.lineWidth=1,i.strokeRect(236.5,10.5,13,49),i.fillStyle="#f6cf48",i.font="bold 11px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",["東","海","道"].forEach((t,n)=>i.fillText(t,243,19+n*15))}function Hf(i){Cr(i,50,54,120,24,"#c8202a","#f6ead0"),i.fillStyle="#d5141e",i.beginPath(),i.arc(50,54,20,0,Math.PI*2),i.fill(),i.strokeStyle="#f6cf48",i.lineWidth=2,i.beginPath(),i.arc(50,54,22,0,Math.PI*2),i.stroke(),Bi(i,52,56,1.2,"#ffffff","#e0381c"),Jt(i,14,18,4),Jt(i,74,24,4),Pr(i,86,100,116,14,3),Ns(i,100,116,18,5),vn(i,100,116),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(49.5,6,1,104)}function Wf(i,e,t,n){const s=t.s1??"#1f4fa8",r=t.s2??"#c8282b";switch(n){case"double":i.fillStyle=s,i.fillRect(0,58,e,5),i.fillRect(0,66,e,5),i.fillStyle=r,i.fillRect(0,74,e,2);break;case"wide":i.fillStyle=s,i.fillRect(0,56,e,18),i.fillStyle=r,i.fillRect(0,63.5,e,3);break;case"wave":i.fillStyle=s,i.beginPath(),i.moveTo(0,74);for(let a=0;a<=e;a+=2)i.lineTo(a,61+Math.sin(a/7)*3.5);i.lineTo(e,74),i.closePath(),i.fill(),i.strokeStyle=r,i.lineWidth=2,i.beginPath();for(let a=0;a<=e;a+=2)i.lineTo(a,76+Math.sin(a/7+1.2)*2);i.stroke();break;case"flames":{i.fillStyle=r,i.fillRect(0,104,e,8);for(const[a,o]of[[r,1],[s,.62]]){i.fillStyle=a,i.beginPath(),i.moveTo(0,112);for(let l=0;l<e;l+=12){const c=(28+l*7%17)*o;i.quadraticCurveTo(l+2,112-c*.5,l+6,112-c),i.quadraticCurveTo(l+7,112-c*.45,l+12,112-4*o)}i.lineTo(e,112),i.closePath(),i.fill()}break}case"plain":i.fillStyle=r,i.fillRect(0,66,e,2);break;default:i.fillStyle=s,i.fillRect(0,60,e,9),i.fillStyle=r,i.fillRect(0,70,e,3)}}function Pb(i,e,t){i.fillStyle=e.hex,i.fillRect(0,0,120,120);const n=i.createLinearGradient(0,8,0,52);n.addColorStop(0,"#1b3d4f"),n.addColorStop(.5,"#3d6f86"),n.addColorStop(1,"#1a2b38"),i.fillStyle="#15171b",i.fillRect(5,6,110,50),i.fillStyle=n,i.fillRect(8,9,104,44),i.fillStyle="#0f4a3a",i.fillRect(8,9,104,9),i.fillStyle="#f6cf48",i.font="bold 7px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("夢 街 道",60,13.8),i.fillStyle="rgba(255,255,255,0.22)",i.beginPath(),i.moveTo(20,53),i.lineTo(42,19),i.lineTo(54,19),i.lineTo(32,53),i.fill(),i.beginPath(),i.moveTo(64,53),i.lineTo(80,19),i.lineTo(85,19),i.lineTo(69,53),i.fill(),i.fillStyle="#15171b",i.fillRect(59,9,2,44),i.strokeStyle="#111",i.lineWidth=1.4,i.beginPath(),i.moveTo(22,52),i.lineTo(52,44),i.moveTo(68,52),i.lineTo(98,44),i.stroke(),Wf(i,120,e,t),i.fillStyle="#1a1c20",i.fillRect(22,74,76,30),i.fillStyle="#f59a1a",i.fillRect(4,104,16,6),i.fillRect(100,104,16,6),i.fillStyle="#2a2d33",i.fillRect(0,112,120,8)}function Ib(i,e,t){i.fillStyle=e.hex,i.fillRect(0,0,110,120),i.fillStyle="#15171b",i.fillRect(6,6,74,46);const n=i.createLinearGradient(0,8,80,52);n.addColorStop(0,"#3d6f86"),n.addColorStop(1,"#162633"),i.fillStyle=n,i.fillRect(9,9,68,40),i.fillStyle="rgba(255,255,255,0.2)",i.beginPath(),i.moveTo(14,49),i.lineTo(34,9),i.lineTo(44,9),i.lineTo(24,49),i.fill(),i.fillStyle="#15171b",i.fillRect(84,10,20,36),i.fillStyle="#33505f",i.fillRect(86,12,16,32),Wf(i,110,e,t),i.strokeStyle=e.line??"#8e8f8c",i.lineWidth=1,i.strokeRect(4.5,4.5,78,104),i.fillStyle="#9aa2aa",i.fillRect(62,78,14,4),i.fillStyle="#e05a8c";for(let s=0;s<5;s++){const r=s/5*Math.PI*2-Math.PI/2;i.beginPath(),i.arc(30+Math.cos(r)*5,90+Math.sin(r)*5,4,0,Math.PI*2),i.fill()}i.fillStyle="#f6cf48",i.beginPath(),i.arc(30,90,2.5,0,Math.PI*2),i.fill(),i.fillStyle="#2a2d33",i.fillRect(0,110,110,10),i.fillStyle="#b9c0c7",i.fillRect(10,112,40,3)}function Lb(i,e,t){const n=i.createLinearGradient(0,0,0,26);n.addColorStop(0,t.hex),n.addColorStop(1,t.s1??t.hex),i.fillStyle=n,i.fillRect(0,0,128,26),i.strokeStyle="#f6cf48",i.lineWidth=2,i.strokeRect(2,2,124,22),i.fillStyle=t.ink??"#fff1a8",i.font=`bold ${e.length>3?15:17}px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(e,64,14)}function Db(i){Cr(i,128,100,320,40,"#c8202a","#f6ead0"),i.fillStyle="#d5141e",i.beginPath(),i.arc(128,100,46,0,Math.PI*2),i.fill(),i.strokeStyle="#f6cf48",i.lineWidth=3,i.beginPath(),i.arc(128,100,49,0,Math.PI*2),i.stroke(),Jt(i,22,22,6),Jt(i,210,18,5),Jt(i,62,58,4),Jt(i,186,60,4),Ns(i,256,84,16,21),vn(i,256,84),i.fillStyle="#14141a",i.fillRect(118,8,20,30),i.strokeStyle="#f6cf48",i.lineWidth=1,i.strokeRect(118.5,8.5,19,29),i.fillStyle="#f6cf48",i.font="bold 12px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("日",128,16),i.fillText("本",128,30)}function Nb(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#d9cfb0"),e.addColorStop(1,"#f3ead2"),i.fillStyle=e,i.fillRect(0,0,256,84),i.fillStyle="#2a4a86",i.beginPath(),i.moveTo(150,70),i.lineTo(176,46),i.lineTo(202,70),i.fill(),i.fillStyle="#f4f6fb",i.beginPath(),i.moveTo(170,52),i.lineTo(176,46),i.lineTo(182,52),i.lineTo(178,54),i.lineTo(174,51),i.closePath(),i.fill();const t=(n,s)=>{i.fillStyle=n,i.beginPath(),i.moveTo(0,84),i.lineTo(0,46+s*6),i.quadraticCurveTo(30+s*6,2+s*8,92-s*6,10+s*8),i.quadraticCurveTo(122-s*8,16+s*6,118-s*8,34+s*4),i.quadraticCurveTo(104-s*6,24+s*4,92-s*6,36+s*4),i.quadraticCurveTo(76,62,150,84),i.closePath(),i.fill()};t("#163a72",0),t("#2a5c9e",1),t("#163a72",2),i.fillStyle="#ffffff";for(let n=0;n<=1;n+=.05){const s=30+n*88,r=8+Math.sin(n*Math.PI)*-2+n*n*26;for(let a=0;a<3;a++)i.beginPath(),i.arc(s+a*1.8,r-a*1.6+(n>.8?a*3:0),1.6-a*.3,0,Math.PI*2),i.fill()}i.strokeStyle="#e8f0fa",i.lineWidth=1.2;for(let n=0;n<4;n++)i.beginPath(),i.moveTo(4,60+n*6),i.quadraticCurveTo(36+n*4,22+n*8,84-n*4,22+n*7),i.stroke();for(const[n,s,r]of[[140,72,-.15],[214,66,.12]]){i.save(),i.translate(n,s),i.rotate(r),i.fillStyle="#e8d6a6",i.beginPath(),i.moveTo(-18,0),i.lineTo(18,-3),i.lineTo(14,3),i.lineTo(-14,4),i.closePath(),i.fill(),i.fillStyle="#2a2a30";for(let a=-12;a<=10;a+=4)i.fillRect(a,-4,2,3);i.restore()}Pr(i,70,256,84,12,9),vn(i,256,84)}function Ub(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#1d7470"),e.addColorStop(1,"#0c3a40"),i.fillStyle=e,i.fillRect(0,0,256,84),i.strokeStyle="rgba(200,240,235,0.35)",i.lineWidth=1;for(const[t,n,s]of[[40,20,10],[120,60,14],[200,26,12],[236,66,8],[80,44,8]])for(let r=0;r<2;r++)i.beginPath(),i.ellipse(t,n,s+r*6,(s+r*6)*.4,0,0,Math.PI*2),i.stroke();for(const[t,n,s]of[[24,66,11],[96,16,9],[168,70,12],[226,14,9],[140,34,7]])i.fillStyle="#3f8f3a",i.beginPath(),i.arc(t,n,s,.3,Math.PI*2-.1),i.lineTo(t,n),i.fill(),i.strokeStyle="#2a6a2a",i.stroke();for(const[t,n]of[[30,60],[174,62],[100,12]]){for(let s=0;s<6;s++){const r=s/6*Math.PI-Math.PI;i.fillStyle=s%2?"#f6a6c6":"#fbd3e2",i.beginPath(),i.ellipse(t+Math.cos(r)*3,n+Math.sin(r)*3,2.2,4.5,r+Math.PI/2,0,Math.PI*2),i.fill()}i.fillStyle="#f6cf48",i.fillRect(t-1,n-2,2,2)}Bi(i,60,34,.9,"#f07a1a","#ffffff"),Bi(i,130,52,1,"#ffffff","#e0381c",-1),Bi(i,196,44,.85,"#f6cf48","#1a1a1a"),Bi(i,236,36,.6,"#e0381c","#ffffff",-1),Bi(i,92,70,.6,"#ffffff","#1a1a1a"),Ns(i,256,84,14,31),vn(i,256,84)}function Fb(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#0b0f2e"),e.addColorStop(1,"#2a3478"),i.fillStyle=e,i.fillRect(0,0,256,84);let t=7;const n=()=>(t=(t*9301+49297)%233280)/233280;i.fillStyle="#ffffff";for(let a=0;a<40;a++)i.fillRect(n()*256,n()*60,1,1);const s=i.createRadialGradient(176,30,10,176,30,40);s.addColorStop(0,"rgba(255,240,190,0.55)"),s.addColorStop(1,"rgba(255,240,190,0)"),i.fillStyle=s,i.fillRect(120,0,120,84),i.fillStyle="#f6ecc0",i.beginPath(),i.arc(176,30,19,0,Math.PI*2),i.fill(),i.fillStyle="rgba(200,180,120,0.35)",i.beginPath(),i.arc(170,26,4,0,Math.PI*2),i.arc(182,36,3,0,Math.PI*2),i.fill(),i.fillStyle="#0a0c1e";for(let a=0;a<4;a++){const o=80-a*11,l=26-a*4;i.beginPath(),i.moveTo(86-l,o),i.quadraticCurveTo(86,o-6,86+l,o),i.lineTo(86+l*.6,o-4),i.lineTo(86-l*.6,o-4),i.closePath(),i.fill(),i.fillRect(86-l*.45,o-1,l*.9,4)}i.fillRect(85,26,2,12);const r=(a,o,l)=>{i.strokeStyle="#2a1410",i.lineCap="round";let c=a,h=o;l.forEach(([u,f],d)=>{i.lineWidth=4-d*.8,i.beginPath(),i.moveTo(c,h),i.lineTo(u,f),i.stroke();for(let g=0;g<7;g++){const _=u+(n()-.5)*16,m=f+(n()-.5)*10;i.fillStyle=g%3?"#f2a0c0":"#fde0ea",i.beginPath(),i.arc(_,m,2+n()*1.5,0,Math.PI*2),i.fill()}c=u,h=f})};r(0,4,[[26,14],[50,12],[70,24],[84,20]]),r(256,70,[[232,60],[214,66],[200,56]]),Ns(i,256,84,22,41),vn(i,256,84)}function Ob(i){const e=i.createLinearGradient(0,0,0,116);e.addColorStop(0,"#f2b45a"),e.addColorStop(.6,"#f6dc9a"),e.addColorStop(1,"#7fa6c9"),i.fillStyle=e,i.fillRect(0,0,100,116),i.fillStyle="#b8321e",i.beginPath(),i.moveTo(-6,96),i.quadraticCurveTo(30,60,44,28),i.lineTo(56,28),i.quadraticCurveTo(70,60,106,96),i.closePath(),i.fill(),i.fillStyle="#7a1c12";for(let t=0;t<5;t++)i.beginPath(),i.moveTo(46+t*2,32),i.lineTo(30+t*9,92),i.lineTo(33+t*9,92),i.closePath(),i.fill();i.fillStyle="#f4f6fb",i.beginPath(),i.moveTo(44,28),i.lineTo(56,28),i.lineTo(60,36),i.lineTo(55,33),i.lineTo(50,38),i.lineTo(45,33),i.lineTo(40,36),i.closePath(),i.fill(),Jt(i,14,20,4),Jt(i,70,14,5),Jt(i,22,70,4),Pr(i,92,100,116,12,5),vn(i,100,116),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(49.5,6,1,104)}function kb(i){i.fillStyle="#f0a020",i.fillRect(0,0,100,116),i.fillStyle="#f6d070",i.beginPath(),i.ellipse(50,66,30,40,0,0,Math.PI*2),i.fill(),i.fillStyle="#18181c";for(let e=0;e<7;e++){const t=8+e*15;for(const n of[-1,1]){const s=n<0?0:100;i.beginPath(),i.moveTo(s,t),i.lineTo(50+n*(14+e%2*6),t+5),i.lineTo(s,t+9),i.closePath(),i.fill()}}i.fillStyle="#f4f3ee",i.beginPath(),i.ellipse(50,86,18,12,0,0,Math.PI*2),i.fill();for(const e of[32,68])i.fillStyle="#d8f04a",i.beginPath(),i.ellipse(e,48,10,6,e<50?.25:-.25,0,Math.PI*2),i.fill(),i.strokeStyle="#18181c",i.lineWidth=2,i.stroke(),i.fillStyle="#18181c",i.fillRect(e-1.5,42,3,12);i.fillStyle="#c8202a",i.beginPath(),i.moveTo(44,76),i.lineTo(56,76),i.lineTo(50,82),i.closePath(),i.fill(),i.fillStyle="#18181c",i.font="bold 16px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("虎",50,104),vn(i,100,116),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(49.5,6,1,104)}function Bb(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#9a1018"),e.addColorStop(1,"#d42a2a"),i.fillStyle=e,i.fillRect(0,0,256,84),i.strokeStyle="rgba(255,210,120,0.25)",i.lineWidth=1;for(let n=0;n<90;n+=8)for(let s=n/8%2?8:0;s<270;s+=16)for(const r of[7,4.5,2])i.beginPath(),i.arc(s,n,r,Math.PI,0),i.stroke();const t=(n,s,r,a,o)=>{i.save(),i.translate(n,s),i.rotate(a);const l=12;for(let c=0;c<l;c++){const h=Math.PI*(1.1+c/l*.8),u=Math.PI*(1.1+(c+1)/l*.8);i.fillStyle=c%2?o:wr(o,-.18),i.beginPath(),i.moveTo(Math.cos(h)*r*.3,Math.sin(h)*r*.3),i.lineTo(Math.cos(h)*r,Math.sin(h)*r),i.lineTo(Math.cos(u)*r,Math.sin(u)*r),i.lineTo(Math.cos(u)*r*.3,Math.sin(u)*r*.3),i.closePath(),i.fill()}i.strokeStyle="#5a3208",i.lineWidth=1.2,i.beginPath(),i.arc(0,0,r,Math.PI*1.1,Math.PI*1.9),i.stroke(),i.fillStyle="#d5141e",i.beginPath(),i.arc(0,-r*.62,r*.16,0,Math.PI*2),i.fill(),i.fillStyle="#3a2008";for(let c=0;c<=l;c++){const h=Math.PI*(1.1+c/l*.8);i.fillRect(Math.cos(h)*r*.28-.5,Math.sin(h)*r*.28-.5,1,1)}i.restore()};t(48,66,44,-.25,"#f3c53c"),t(128,58,38,.1,"#f4f0e0"),t(206,70,46,.3,"#f3c53c"),t(90,84,30,.6,"#f2a0c0"),t(168,86,30,-.5,"#f2a0c0"),Ns(i,256,84,18,41),vn(i,256,84)}function zb(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#140f2e"),e.addColorStop(1,"#3a1f6a"),i.fillStyle=e,i.fillRect(0,0,256,84);let t=9;const n=()=>(t=(t*9301+49297)%233280)/233280;for(let r=0;r<14;r++){const a=n()*256,o=8+n()*40,l=8+n()*12;i.fillStyle=r%2?"#2c2650":"#463c78",i.beginPath(),i.arc(a,o,l,0,Math.PI*2),i.fill(),i.strokeStyle="#7a6ab8",i.lineWidth=1.2,i.beginPath(),i.arc(a,o,l*.6,.4,Math.PI*1.6),i.stroke()}const s=(r,a,o)=>{i.strokeStyle="#fff6b0",i.lineWidth=3.4,i.shadowColor="#ffd23a",i.shadowBlur=6,i.beginPath(),i.moveTo(r,a);let l=r,c=a;for(;c<a+o;)l+=(n()-.5)*18,c+=6+n()*6,i.lineTo(l,c);i.stroke(),i.shadowBlur=0,i.strokeStyle="#f3c53c",i.lineWidth=1.2,i.stroke()};s(40,20,64),s(120,30,56),s(200,16,70),s(160,40,40);for(let r=0;r<8;r++){const a=r/8*Math.PI*2,o=84+Math.cos(a)*22,l=34+Math.sin(a)*16;i.fillStyle="#c8202a",i.beginPath(),i.arc(o,l,5,0,Math.PI*2),i.fill(),i.fillStyle="#f3c53c",i.beginPath(),i.arc(o,l,2.4,0,Math.PI*2),i.fill()}i.fillStyle="#f3c53c",i.font="bold 20px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("雷神",226,66),vn(i,256,84)}function Vb(i){Cr(i,50,70,140,28,"#c8202a","#f6ead0"),i.fillStyle="#d5141e",i.beginPath(),i.arc(50,70,24,0,Math.PI*2),i.fill(),Jt(i,16,22,5),Jt(i,70,30,4),i.fillStyle="#14141a",i.fillRect(40,92,20,18),i.fillStyle="#f6cf48",i.font="bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("旭",50,101),vn(i,100,116),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(49.5,6,1,104)}function Gb(i){const e=i.createLinearGradient(0,0,0,116);e.addColorStop(0,"#f2e6c0"),e.addColorStop(1,"#c9d8e0"),i.fillStyle=e,i.fillRect(0,0,100,116),i.fillStyle="#d5141e",i.beginPath(),i.arc(72,24,12,0,Math.PI*2),i.fill(),Pr(i,40,100,116,16,13),Jt(i,16,18,4),vn(i,100,116),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(49.5,6,1,104)}function Hb(i,e,t){const r=wr(t,.55),a=wr(t,-.45),o=i.createLinearGradient(0,0,0,36);switch(o.addColorStop(0,r),o.addColorStop(.5,a),o.addColorStop(1,r),i.fillStyle=o,i.fillRect(0,0,96,36),i.fillStyle="#16181c",e){case"honeycomb":i.fillRect(4,4,88,28),i.fillStyle=o;for(let l=5;l<32;l+=5)for(let c=5+l/5%2*3;c<91;c+=6){i.beginPath();for(let h=0;h<6;h++){const u=h/6*Math.PI*2;i.lineTo(c+Math.cos(u)*2.6,l+Math.sin(u)*2.6)}i.closePath(),i.fill()}i.fillStyle="#16181c";for(let l=5;l<32;l+=5)for(let c=5+l/5%2*3;c<91;c+=6)i.fillRect(c-1,l-1,2,2);break;case"vertical":for(let l=6;l<90;l+=7)i.fillRect(l,4,3,28);break;case"mesh":i.fillRect(4,4,88,28),i.strokeStyle=r,i.lineWidth=1.4;for(let l=-36;l<96;l+=6)i.beginPath(),i.moveTo(l,4),i.lineTo(l+36,32),i.moveTo(l+36,4),i.lineTo(l,32),i.stroke();i.strokeStyle=t,i.lineWidth=4,i.strokeRect(2,2,92,32);break;case"emblem":for(let l=5;l<32;l+=4)i.fillRect(4,l,88,2);Cr(i,96/2,36/2,40,16,"rgba(200,32,42,0.85)","rgba(246,207,72,0.85)"),i.fillStyle=t,i.fillRect(0,0,96,3),i.fillRect(0,33,96,3),i.fillStyle="#f6cf48",i.beginPath(),i.arc(96/2,36/2,11,0,Math.PI*2),i.fill(),i.fillStyle="#c8202a",i.beginPath(),i.arc(96/2,36/2,8,0,Math.PI*2),i.fill();break;default:for(let l=4;l<33;l+=5)i.fillRect(4,l,88,2.5);e==="slats"&&(i.fillStyle="#f6cf48",i.beginPath(),i.arc(96/2,36/2,6,0,Math.PI*2),i.fill(),i.fillStyle="#c8202a",i.beginPath(),i.arc(96/2,36/2,3.6,0,Math.PI*2),i.fill())}}function Wb(i,e,t){i.clearRect(0,0,32,44);const r=l=>{i.fillStyle="#c9ced4",l()},a=(l,c,h,u)=>{i.fillStyle=t,i.fillRect(l,c,h,u),i.fillStyle="rgba(255,255,255,0.55)",i.fillRect(l+1,c+1,Math.max(2,h*.3),Math.max(2,u*.3))},o=(l,c,h)=>{i.fillStyle="#c9ced4",i.beginPath(),i.arc(l,c,h+2,0,Math.PI*2),i.fill(),i.fillStyle=t,i.beginPath(),i.arc(l,c,h,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255,255,255,0.6)",i.beginPath(),i.arc(l-h*.35,c-h*.35,h*.35,0,Math.PI*2),i.fill()};switch(e){case"round4":o(9,15,6.5),o(23,15,6.5),i.fillStyle="#f59a1a",i.fillRect(4,30,24,6);break;case"rect":r(()=>i.fillRect(1,8,30,22)),a(3,10,26,18),i.fillStyle="#f59a1a",i.fillRect(4,33,24,5);break;case"tiger":i.fillStyle="#c9ced4",i.beginPath(),i.moveTo(1,10),i.lineTo(31,18),i.lineTo(31,32),i.lineTo(1,28),i.closePath(),i.fill(),i.fillStyle=t,i.beginPath(),i.moveTo(3,13),i.lineTo(29,20),i.lineTo(29,30),i.lineTo(3,26),i.closePath(),i.fill(),i.fillStyle="rgba(255,255,255,0.55)",i.fillRect(5,15,8,3),i.fillStyle="#f59a1a",i.fillRect(4,34,24,5);break;case"biground":o(16,18,12),i.fillStyle="#f59a1a",i.fillRect(6,35,20,5);break;default:r(()=>i.fillRect(1,2,30,34)),a(4,5,24,13),a(4,21,24,13),i.fillStyle="#f59a1a",i.fillRect(4,38,24,5)}}function Xb(i,e,t){i.fillStyle=t.hex,i.fillRect(0,0,32,36),i.fillStyle=t.ink??"#ffffff",i.font="bold 15px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,16,18),i.strokeStyle="#f6cf48",i.lineWidth=1.5,i.strokeRect(2,2,28,32)}const $b={fuji:Gf,sun:Db,wave:Nb,koi:Ub,moon:Fb,fans:Bb,thunder:zb},qb={koi:Hf,fuji:Ob,tiger:kb,sun:Vb,waves:Gb},Yb={tokaido:"東海道 丸",ichiban:"一番星",yume:"夢街道",otoko:"男一匹",hokuto:"北斗星",bakuso:"爆走一番",aishu:"哀愁",tenka:"天下御免"},jb={yume:"夢",otoko:"男",ryu:"龍",samurai:"侍",matsuri:"祭",hana:"華"},yu=new Map;function gi(i,e,t,n){let s=yu.get(i);return s||(s=zt(e,t,n),yu.set(i,s)),s}const Gi=zt(32,32,i=>{const e=i.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,32,32)},1),Kb=zt(32,32,i=>{const e=i.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,32,32)},1);let Xf=null,lr=null;function Zb(){return lr??(lr=new $a({vertexColors:!0,metalness:.92,roughness:.22,flatShading:!0,envMapIntensity:1.05,envMap:Xf})),lr}function $o(i){Xf=i,lr&&(lr.envMap=i,lr.needsUpdate=!0)}function an(i,e,t,n,s,r,a=0,o=!1){const l=new Bt(i,e);if(o){const h=l.getAttribute("uv");for(let u=0;u<h.count;u++)h.setX(u,1-h.getX(u))}const c=new Oe(l,t);return c.position.set(n,s,r),c.rotation.y=a,c}const Qs=i=>new me(i).getHex();function Jb(i=Na){const e=new hn,t=[],n=x=>Bf(x,i[x].c),s=x=>i[x].s,r=n("cab"),a=new it,o=new it,l=new it,c=13225942,h=15922423,u=15778362,f=1710621,d=[0,0,Math.PI/2],g=[Math.PI/2,0,0],_=x=>{const k=n(x),$=Qs(k.hex),Y=new me($).lerp(new me(1,1,1),.3).getHex(),H=k.id==="white"?a:o,ve=k.id==="gold"?h:u;return{b:H,m:$,hi:Y,accent:ve}},m=[],p=(x,k,$,Y,H=.08)=>m.push([x,k,$,Y,H]),v=(x,k,$,Y,H,ve,he=.08)=>{for(let pe=x;pe<=k+1e-6;pe+=$)p(pe,Y,H,ve,he)};a.box(2,.45,10.4,2039843,[0,.95,0]),o.cyl(.33,.33,1.5,14,h,[-1,1,-1.7],g),o.cyl(.2,.2,.9,10,c,[1,1,-1.4],g),a.rbox(2.46,2.5,2.25,.16,Qs(r.hex),[0,2.42,-4.42]),o.rbox(2.5,2.95,8.1,.1,11121082,[0,2.78,1.45]);for(const x of[-1.27,1.27]){o.rbox(.1,.16,8.15,.04,h,[x,4.24,1.45]),o.rbox(.1,.16,8.15,.04,h,[x,1.32,1.45]);for(const k of[-2.58,5.48])o.rbox(.14,3,.14,.04,h,[x,2.78,k])}o.rbox(2.7,.8,.32,.1,c,[0,4.62,-2.45]),o.rbox(2.95,.12,.36,.05,h,[0,5.04,-2.45]);for(const x of[-1.42,1.42])o.rbox(.1,1,.3,.04,h,[x,4.5,-2.45],[0,0,x>0?-.35:.35]);o.rbox(2.7,.2,.18,.06,h,[0,4.28,5.52]);for(const x of[-.78,-.3,.3,.78])o.cyl(.035,.035,2.55,6,h,[x,2.75,5.58]),o.box(.09,.34,.09,c,[x+.08,2.2,5.63]);for(const x of[1.02,1.32])o.cyl(.03,.03,2.9,6,h,[x,2.6,5.66]);for(let x=1.3;x<4;x+=.35)o.cyl(.022,.022,.32,5,h,[1.17,x,5.66],d);o.rbox(2.55,.68,.34,.1,c,[0,4.76,5.36]);{const x=_("wheels"),k=s("wheels"),$=(Y,H,ve)=>{const he=Math.sign(Y),pe=Y+he*(ve?.33:.22);a.cyl(.55,.55,ve?.64:.42,18,f,[Y,.55,H],d),a.cyl(.42,.42,ve?.66:.44,18,2763310,[Y,.55,H],d);const R=b=>{for(let F=0;F<8;F++){const te=F/8*Math.PI*2;x.b.box(.05,.05,.05,x.hi,[pe+he*.04,.55+Math.sin(te)*b,H+Math.cos(te)*b])}};switch(k){case"spokes":case"star":{const b=k==="star"?5:6;a.cyl(.36,.36,.04,16,1381914,[pe,.55,H],d),x.b.cyl(.38,.38,.05,16,x.m,[pe-he*.01,.55,H],d);for(let F=0;F<b;F++){const te=F/b*Math.PI*2;x.b.box(.06,k==="star"?.16:.07,.34,x.hi,[pe+he*.03,.55+Math.sin(te)*.17,H+Math.cos(te)*.17],[-te,0,0])}x.b.cyl(.1,.13,.14,10,x.hi,[pe+he*.06,.55,H],d);break}case"vented":x.b.cyl(.36,.36,.05,16,x.m,[pe,.55,H],d);for(let b=0;b<8;b++){const F=b/8*Math.PI*2+.2;a.cyl(.06,.06,.06,8,1118484,[pe+he*.01,.55+Math.sin(F)*.24,H+Math.cos(F)*.24],d)}x.b.cyl(.12,.16,.12,10,x.hi,[pe+he*.05,.55,H],d);break;case"dome":x.b.ico(.38,x.m,[pe,.55,H],[.32,1,1]),x.b.cyl(.06,.08,.06,8,x.accent,[pe+he*.12,.55,H],d);break;default:x.b.cyl(.36,.36,.05,16,x.hi,[pe,.55,H],d),x.b.cyl(.14,.2,.16,10,x.m,[pe+he*.05,.55,H],d),R(.25)}};for(const Y of[-1.03,1.03])$(Y,-3.75,!1),$(Y*.98,2.45,!0),$(Y*.98,3.75,!0)}{const x=_("fbumper");switch(s("fbumper")){case"funadeco":x.b.rbox(3,.8,.8,.3,x.m,[0,.82,-5.85]),x.b.rbox(3.1,.12,.86,.05,x.hi,[0,1.26,-5.85]),x.b.rbox(2.6,.2,.7,.08,x.hi,[0,.38,-5.95]);for(const k of[-1.55,1.55])x.b.rbox(.3,.7,.6,.12,x.m,[k,.86,-5.75],[0,k>0?.4:-.4,0]);v(-1.25,1.25,.25,.82,-6.26,"z",.075),v(-1,1,.25,1.06,-6.22,"z",.06);break;case"sandan":x.b.rbox(3,.28,.9,.08,x.m,[0,.55,-5.85]),x.b.rbox(2.9,.3,.7,.08,x.hi,[0,.86,-5.75]),x.b.rbox(2.8,.25,.5,.08,x.m,[0,1.15,-5.65]),v(-1.3,1.3,.26,.55,-6.31,"z",.07),v(-1.2,1.2,.3,.86,-6.11,"z",.07),v(-1.1,1.1,.275,1.15,-5.91,"z",.06);break;case"kaku":x.b.rbox(2.9,.75,.6,.05,x.m,[0,.85,-5.75]),x.b.rbox(2.95,.08,.64,.02,x.hi,[0,1.24,-5.75]),v(-1.2,1.2,.3,.7,-6.06,"z",.08),v(-1.2,1.2,.3,1,-6.06,"z",.08);break;case"spoiler":x.b.rbox(2.8,.45,.5,.14,x.m,[0,.92,-5.7]),x.b.rbox(3,.06,.9,.02,x.hi,[0,.62,-5.85]),v(-1.2,1.2,.3,.92,-5.96,"z",.07);break;default:if(x.b.rbox(2.8,.55,.5,.16,x.m,[0,.86,-5.7]),x.b.rbox(2.9,.12,.56,.05,x.hi,[0,1.17,-5.7]),x.b.rbox(2.5,.14,.4,.05,x.hi,[0,.52,-5.78]),v(-1.2,1.2,.3,.86,-5.97,"z",.08),s("fbumper")==="wings")for(const k of[-1.6,1.6])x.b.rbox(.42,.14,.5,.05,x.hi,[k,1.3,-5.7],[0,0,k>0?.45:-.45]),x.b.rbox(.1,.62,.1,.03,x.m,[k*.92,1.5,-5.7]),p(k*.92,1.88,-5.76,"z",.07),p(k*.92,1.6,-5.76,"z",.06)}}{const x=_("grille"),k=s("grille"),$=k==="emblem",Y=$?1.5:1.42,H=$?.62:.52;x.b.rbox(Y+.1,H+.1,.07,.03,x.m,[0,1.835,-5.575]);const ve=gi(`grille-${k}-${n("grille").id}`,96,36,F=>Hb(F,k,n("grille").hex)),he=un({map:ve,flatShading:!1});t.push(he),e.add(an(Y,H,he,0,1.835,-5.615,Math.PI)),k==="lamps"&&v(-.6,.6,.15,1.835,-5.63,"z",.045);const pe=n("headlights"),R=gi(`head-${s("headlights")}-${pe.id}`,32,44,F=>Wb(F,s("headlights"),pe.hex)),b=un({map:R,flatShading:!1,transparent:!0,alphaTest:.5});t.push(b),e.add(an(.34,.46,b,.944,1.86,-5.558,Math.PI)),e.add(an(.34,.46,b,-.944,1.86,-5.558,Math.PI,!0))}{const x=_("visor");switch(s("visor")){case"long":x.b.rbox(2.9,.16,1.3,.06,x.m,[0,3.74,-5.6],[.25,0,0]),v(-1.25,1.25,.25,3.92,-6.24,"z",.07);break;case"double":x.b.rbox(2.7,.18,.8,.07,x.m,[0,3.72,-5.4],[.32,0,0]),x.b.rbox(2.8,.14,.9,.06,x.hi,[0,4.05,-5.5],[.32,0,0]),v(-1.15,1.15,.23,3.83,-5.78,"z",.07),v(-1.2,1.2,.24,4.18,-5.93,"z",.065);break;case"wing":x.b.rbox(3.3,.14,1,.06,x.m,[0,3.74,-5.45],[.3,0,0]);for(const k of[-1.65,1.65])x.b.rbox(.08,.42,.9,.03,x.hi,[k,3.62,-5.45],[.3,0,0]);v(-1.44,1.44,.24,3.9,-5.93,"z",.07);break;case"none":break;default:x.b.rbox(2.7,.18,.8,.07,x.m,[0,3.72,-5.4],[.32,0,0]),v(-1.15,1.15,.23,3.83,-5.78,"z",.07),s("visor")==="lamps"&&v(-1.1,1.1,.22,3.62,-5.76,"z",.06)}}const y=n("andon"),T=gi(`andon-${s("andon")}-${y.id}`,128,26,x=>Lb(x,Yb[s("andon")]??"東海道 丸",y)),E=Xt({map:T});t.push(E);{const x=_("roof"),k=s("roof");if(x.b.rbox(2.36,.5,.9,.1,x.m,[0,3.98,-4.75]),x.b.rbox(2.5,.08,1,.03,x.hi,[0,4.25,-4.75]),e.add(an(2.2,.42,E,0,3.98,-5.21,Math.PI)),v(-1.1,1.1,.22,4.31,-5.22,"z",.06),k==="crown"){x.b.rbox(2.6,1,.36,.1,x.m,[0,4.72,-5.02]),x.b.rbox(2.8,.12,.42,.05,x.hi,[0,5.24,-5.02]);for(const $ of[-1.42,1.42])x.b.rbox(.1,1.2,.34,.04,x.hi,[$,4.66,-5.02],[0,0,$>0?-.4:.4]);x.b.rbox(.16,.9,.3,.05,x.accent,[0,4.72,-5.2]),v(-1.15,1.15,.23,4.95,-5.22,"z",.08),v(-1.15,1.15,.23,4.5,-5.22,"z",.07)}else if(k==="horns"){x.b.rbox(1.6,.12,.5,.04,x.m,[0,4.33,-4.7]);for(const[$,Y]of[[-.5,.9],[0,1.15],[.5,.75]])x.b.cyl(.17,.04,Y,12,x.hi,[$,4.5,-4.6-Y/2],[-Math.PI/2,0,0]),x.b.cyl(.18,.18,.03,12,x.accent,[$,4.5,-4.6-Y],[Math.PI/2,0,0])}else if(k==="double")x.b.rbox(2.3,.5,.55,.08,x.m,[0,4.56,-4.9]),x.b.rbox(2.42,.07,.6,.03,x.hi,[0,4.84,-4.9]),e.add(an(2.1,.4,E,0,4.56,-5.185,Math.PI)),v(-1.05,1.05,.21,4.88,-5.2,"z",.06);else if(k==="lightbar"){x.b.rbox(2.4,.32,.3,.08,x.m,[0,4.46,-4.85]);for(const $ of[-.9,-.3,.3,.9])x.b.cyl(.16,.16,.1,14,x.hi,[$,4.46,-5.02],g),l.cyl(.12,.12,.1,14,16774351,[$,4.46,-5.06],g)}}{const x=_("mirrors"),k=s("mirrors");for(const $ of[-1.38,1.38]){if(k==="bus"){x.b.cyl(.03,.03,1.2,6,x.m,[$*1.02,2.3,-5.9],[1.05,0,0]),x.b.cyl(.03,.03,.5,6,x.m,[$,1.75,-5.55],[.3,0,0]),a.cyl(.22,.22,.06,14,1776671,[$*1.05,2.6,-6.38],g),x.b.cyl(.24,.24,.04,14,x.hi,[$*1.05,2.6,-6.34],g);continue}if(x.b.cyl(.025,.025,1,6,x.m,[$,2,-5.6],[.62,0,0]),k==="double"?(x.b.cyl(.025,.025,.9,6,x.m,[$,2.15,-5.55],[.3,0,0]),a.rbox(.24,.46,.08,.03,1776671,[$,2.5,-5.94]),x.b.rbox(.26,.48,.04,.02,x.hi,[$,2.5,-5.89])):(a.rbox(.18,.34,.08,.03,1776671,[$,2.45,-5.92]),x.b.rbox(.2,.36,.04,.02,x.hi,[$,2.45,-5.87])),k==="lamps")for(let Y=-.4;Y<=.41;Y+=.2)p($+Math.sign($)*.05,2+.814*Y,-5.6-.581*Y,"x",.05)}}{const x=_("stacks"),k=s("stacks");for(const $ of[-1.07,1.07])switch(k){case"none":break;case"tall":x.b.cyl(.12,.12,4.6,10,x.m,[$,3.45,-3.12]),x.b.cyl(.15,.12,.3,10,x.accent,[$,5.85,-3.12]);break;case"bent":x.b.cyl(.12,.12,3.5,10,x.m,[$,2.9,-3.12]),x.b.cyl(.12,.12,.8,10,x.m,[$,4.9,-2.81],[.9,0,0]),x.b.cyl(.15,.12,.26,10,x.accent,[$,5.15,-2.5],[.9,0,0]);break;case"fat":x.b.cyl(.2,.2,3.6,12,x.m,[$,2.95,-3.12]),x.b.cyl(.28,.2,.36,12,x.accent,[$,4.92,-3.12]);break;default:x.b.cyl(.12,.12,3.7,10,x.m,[$,3,-3.12]),x.b.cyl(.15,.12,.3,10,x.accent,[$,4.95,-3.12]),k==="quad"&&(x.b.cyl(.12,.12,4.3,10,x.m,[$,3.3,-2.8]),x.b.cyl(.15,.12,.3,10,x.accent,[$,5.55,-2.8]),x.b.box(.1,.08,.36,x.hi,[$,4.2,-2.96]))}}{const x=_("guard");for(const H of[-1.25,1.25])switch(s("guard")){case"funadeco":x.b.rbox(.32,.75,4.7,.16,x.m,[H*1.04,.98,-.55]),x.b.rbox(.36,.1,4.74,.04,x.accent,[H*1.04,1.38,-.55]);break;case"bars":x.b.rbox(.1,.08,4.6,.03,x.m,[H,1.32,-.55]),x.b.rbox(.1,.08,4.6,.03,x.m,[H,.78,-.55]);for(let ve=-2.75;ve<=1.66;ve+=.35)x.b.box(.06,.54,.06,x.hi,[H,1.05,ve]);break;case"double":x.b.rbox(.12,.14,4.6,.05,x.m,[H,1.25,-.55]),x.b.rbox(.12,.14,4.6,.05,x.m,[H,.9,-.55]);break;case"plain":x.b.box(.08,.6,4.6,x.m,[H,.98,-.55]);break;default:x.b.rbox(.14,.42,4.6,.07,x.m,[H,1.06,-.55]),x.b.rbox(.16,.08,4.62,.03,x.accent,[H,1.3,-.55])}const k=s("guard"),$=k==="funadeco"?1.47:1.33,Y=k==="bars"?1.32:k==="double"?1.25:k==="funadeco"?1:1.06;for(let H=-2.6;H<=1.6;H+=.38)p(-$,Y,H,"x",.07),p($,Y,H,"x",.07)}let w=6.06,C=.98;{const x=_("rbumper");switch(s("rbumper")){case"sandan":x.b.rbox(2.8,.25,.5,.08,x.m,[0,1.2,5.75]),x.b.rbox(2.9,.3,.7,.08,x.hi,[0,.9,5.85]),x.b.rbox(3,.28,.9,.08,x.m,[0,.6,5.95]),w=6.2,C=.9,v(-1.3,1.3,.2,.6,6.41,"z",.065),v(-1.2,1.2,.24,1.2,6.01,"z",.06);break;case"straight":x.b.rbox(2.7,.45,.45,.12,x.m,[0,.85,5.78]),x.b.rbox(2.8,.08,.5,.03,x.hi,[0,1.1,5.78]),w=6,C=.85;break;case"kaku":x.b.rbox(2.9,.8,.6,.05,x.m,[0,.9,5.8]),x.b.rbox(2.95,.08,.64,.02,x.hi,[0,1.32,5.8]),w=6.1,C=1.1,v(-1.32,1.32,.22,.72,6.11,"z",.07);break;default:x.b.rbox(2.9,.64,.52,.16,x.m,[0,.86,5.8]),x.b.rbox(3,.12,.58,.05,x.hi,[0,1.22,5.8]),x.b.rbox(2.4,.16,.32,.05,x.hi,[0,.43,5.84]);for(const H of[-1.55,1.55])x.b.rbox(.42,.14,.5,.05,x.hi,[H,1.36,5.8],[0,0,H>0?.45:-.45]);if(v(-1.3,1.3,.2,.62,6.08,"z",.065),s("rbumper")==="bigwings")for(const H of[-1.62,1.62]){x.b.rbox(.14,1.2,.46,.05,x.m,[H,1.9,5.8],[0,0,H>0?-.25:.25]),x.b.rbox(.18,.08,.5,.03,x.accent,[H-Math.sign(H)*.14,2.5,5.8]);for(let ve=0;ve<4;ve++)p(H-Math.sign(H)*(.03+ve*.07),1.5+ve*.27,6.04,"z",.065)}}const k=n("flaps"),$=gi(`flap-${s("flaps")}-${k.id}`,32,36,H=>Xb(H,jb[s("flaps")]??"夢",k)),Y=un({map:$,flatShading:!1,side:ln});t.push(Y);for(const H of[-1,1])e.add(an(.78,.9,Y,H,.56,4.62))}const I=new it,S=[];{const x=n("tail"),k=Qs(x.hex),$=x.hues?Qs(x.hues[1]):k,Y=w+.01,H=(ve,he,pe)=>ve.forEach((R,b)=>{I.cyl(pe,pe,.08,14,Math.abs(R)>1&&b%2===0?$:k,[R,he,Y],g),S.push(R,he,Y+.07)});switch(s("tail")){case"round8":H([-1.3,-1.06,-.82,-.58,.58,.82,1.06,1.3],C,.1);break;case"rect":for(const ve of[-1.08,-.6,.6,1.08])I.box(.4,.22,.08,Math.abs(ve)>1?$:k,[ve,C,Y]),S.push(ve,C,Y+.07);break;case"stacked":H([-1.24,-1,-.76,.76,1,1.24],C+.11,.09),H([-1.24,-1,-.76,.76,1,1.24],C-.11,.09);break;case"big":H([-1.12,-.7,.7,1.12],C,.17);break;default:H([-1.24,-.95,-.66,.66,.95,1.24],C,.12)}}const M=x=>{const k=un({map:x,flatShading:!1});return t.push(k),k},P=s("cab"),U=gi(`front-${r.id}-${P}`,120,120,x=>Pb(x,r,P)),V=gi(`side-${r.id}-${P}`,110,120,x=>Ib(x,r,P)),X=n("side"),L=gi(`mural-${s("side")}-${X.id}`,256,84,x=>{or=X.hex,($b[s("side")]??Gf)(x)}),O=n("rear"),Q=gi(`rear-${s("rear")}-${O.id}`,100,116,x=>{or=O.hex,(qb[s("rear")]??Hf)(x)});e.add(an(2.36,2.42,M(U),0,2.42,-5.552,Math.PI)),e.add(an(2.12,2.42,M(V),1.234,2.42,-4.42,Math.PI/2,!0)),e.add(an(2.12,2.42,M(V),-1.234,2.42,-4.42,-Math.PI/2));const W=M(L);e.add(an(7.75,2.6,W,1.257,2.78,1.45,Math.PI/2)),e.add(an(7.75,2.6,W,-1.257,2.78,1.45,-Math.PI/2)),e.add(an(2.3,2.72,M(Q),0,2.76,5.512)),e.add(an(2.35,.48,E,0,4.76,5.535)),e.add(new Oe(a.build(),Zt)),e.add(new Oe(o.build(),Zb()));const ce=Xt({vertexColors:!0});t.push(ce),e.add(new Oe(l.build(),ce));for(let x=-2.2;x<=5.3;x+=.55)p(-1.33,4.38,x,"x",.09),p(1.33,4.38,x,"x",.09);v(-1.2,1.2,.24,4.62,-2.28,"z",.08),v(-1.15,1.15,.23,4.36,5.64,"z",.08);for(let x=1.5;x<=4.1;x+=.32)p(-1.27,x,5.58,"z",.07),p(1.27,x,5.58,"z",.07);v(-1.1,1.1,.275,5.12,5.36,"y",.07);const le=s("lamps");if(le==="loaded"){for(let x=-2.2;x<=5.3;x+=.55)p(-1.33,1.45,x,"x",.08),p(1.33,1.45,x,"x",.08);for(let x=1.7;x<=4;x+=.33)p(-1.36,x,-2.58,"x",.07),p(1.36,x,-2.58,"x",.07)}const we=[new it,new it,new it],We=[[],[],[]],qe=[[],[],[]],lt=(n("lamps").hues??[n("lamps").hex]).map(Qs),rt=new me,ie=le==="big"?1.35:1;m.forEach(([x,k,$,Y,H],ve)=>{const he=ve%3,pe=lt[ve%lt.length],R=H*ie,b=Y==="x"?d:Y==="z"?g:void 0;le==="square"?we[he].box(R*1.8,.07,R*1.8,pe,[x,k,$],b):le==="bullet"?we[he].cyl(R*.7,R,.22,10,pe,[x,k,$],b):we[he].cyl(R,R,.07,10,pe,[x,k,$],b);const F=le==="bullet"?.14:.06;We[he].push(x+(Y==="x"?Math.sign(x)*F:0),k+(Y==="y"?F:0),$+(Y==="z"?Math.sign($)*F:0)),rt.setHex(pe),qe[he].push(rt.r,rt.g,rt.b)});const re=we.map(()=>Xt({vertexColors:!0}));t.push(...re),we.forEach((x,k)=>e.add(new Oe(x.build(),re[k])));const Se=We.map(()=>new Ln({map:Gi,size:.85,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Rn,opacity:.8}));t.push(...Se),We.forEach((x,k)=>{const $=new st;$.setAttribute("position",new je(x,3)),$.setAttribute("color",new je(qe[k],3));const Y=new Gn($,Se[k]);Y.renderOrder=2,e.add(Y)});const Re=Xt({vertexColors:!0,color:7829367});t.push(Re),e.add(new Oe(I.build(),Re));const ee=new st;ee.setAttribute("position",new je(S,3));const Ce=new Ln({map:Gi,size:1.3,color:16724e3,transparent:!0,depthWrite:!1,blending:Rn,opacity:0}),ht=new Gn(ee,Ce);ht.renderOrder=2,e.add(ht),t.push(Ce);const G={mode:s("neon"),hues:(n("neon").hues??[n("neon").hex]).map(x=>new me(x)),tubes:null,pools:[]};if(G.mode!=="none"){const x=Xt({color:G.hues[0]});t.push(x);const k=new it;for(const Y of[-.98,.98])k.box(.06,.06,10,16777215,[Y,.68,0]);for(const Y of[-5.1,5.1])k.box(1.9,.06,.06,16777215,[0,.68,Y]);e.add(new Oe(k.build(),x)),G.tubes=x;const $=new Bt(3.4,3.4).rotateX(-Math.PI/2);for(let Y=0;Y<5;Y++){const H=new kt({map:Kb,color:G.hues[0],transparent:!0,opacity:.6,depthWrite:!1,blending:Rn});t.push(H);for(const ve of[-1.25,0,1.25]){const he=new Oe($,H);he.position.set(ve,.05,-4.6+Y*2.3),he.renderOrder=1,he.userData.sharedGeometry=!(Y===0&&ve===0),e.add(he)}G.pools.push(H)}}const Z=Jl(2.7,11.6);return Z.userData.sharedGeometry=!0,e.add(Z),{group:e,own:t,lightMats:re,glowMats:Se,brakeMat:Re,brakeGlow:Ce,effect:s("effect"),neon:G}}const Su=new me;function Qb(i,e,t,n){let s;switch(i.effect){case"blink":{const h=Math.floor(e*2.4)%2===0?1:.32;s=[h,h,h];break}case"alt":{const h=Math.floor(e*3)%2;s=[0,1,2].map(u=>u%2===h?1:.4);break}case"breathe":{const h=.62+.38*Math.sin(e*2.2);s=[h,h,h];break}case"steady":s=[1,1,1];break;default:{const h=Math.floor(e*6)%3;s=[0,1,2].map(u=>u===h?1:.5)}}const r=n?.5:.3;i.lightMats.forEach((h,u)=>h.color.setScalar(s[u])),i.glowMats.forEach((h,u)=>{h.opacity=Math.max(.08,r+(.85-r)*((s[u]-.5)/.5)),h.size=.85*t});const a=i.neon;if(!a.tubes)return;const o=h=>{if(a.hues.length===1)return Su.copy(a.hues[0]);const u=((e*.5+h)%a.hues.length+a.hues.length)%a.hues.length,f=Math.floor(u);return Su.copy(a.hues[f]).lerp(a.hues[(f+1)%a.hues.length],u-f)},l=n?1:.7;a.pools.forEach((h,u)=>{let f=1;a.mode==="pulse"&&(f=.45+.55*(.5+.5*Math.sin(e*3))),a.mode==="chase"&&(f=.25+.75*Math.max(0,Math.cos((e*1.6-u/5)%1*Math.PI*2))),h.color.copy(o(u*.15)),h.opacity=l*f});const c=a.mode==="pulse"?.55+.45*Math.sin(e*3):1;a.tubes.color.copy(o(0)).multiplyScalar(c)}function ev(i){i.group.traverse(e=>{const t=e.geometry;t&&!e.userData.sharedGeometry&&t.dispose()});for(const e of i.own)e.dispose()}const $f=12763320,tv=(()=>{const i=new it().tile(Ee.Concrete);i.box(10.4,1.2,1,$f,[0,0,0]),i.box(.35,1.5,1,13684422,[-5.05,1.3,0]),i.box(.35,1.5,1,13684422,[5.05,1.3,0]),i.box(11,.25,1,10263186,[0,-.62,0]),i.tile(Ee.Gravel).box(9.6,.16,1,9077882,[0,.66,0]),i.tile(-1);for(const e of[-2.2,2.2])for(const t of[-.72,.72])i.box(.12,.16,1,6053731,[e+t,.82,0]);return i.build()})(),nv=new it().tile(Ee.Concrete).box(2.6,1,1.8,$f,[0,.5,0]).build(),iv=new it().box(.22,6.2,.22,9409174,[-4.6,3.1,0]).box(5.6,.16,.16,9409174,[-1.9,5.9,0]).box(.06,.6,.06,5593180,[-2.2,5.5,0]).box(.06,.6,.06,5593180,[2.2,5.5,0]).build(),sv=new it().tile(Ee.Concrete).box(13,9.5,1.6,11908011,[0,4.75,0]).tile(-1).box(9.6,6.6,1.8,1447706,[0,3.9,0]).build(),Ta=17.5;function us(i,e,t,n){const s=_n(i),r=s.boundingBox.getSize(new D),a=new Oe(s,Zt);return a.scale.set(t/r.x,n/r.y,Ta/r.z),a.rotation.order="YXZ",a.userData.flip=e,a.castShadow=!0,a.receiveShadow=!0,a}function Tu(i,e,t){const n=[];if(i==="bullet"){n.push(us("train-electric-bullet-a",!1,3.4,4.2));for(let s=0;s<6;s++)n.push(us("train-electric-bullet-b",!1,3.4,4.2));n.push(us("train-electric-bullet-a",!0,3.4,4.2))}else{n.push(us("train-electric-city-a",!1,3,4.4));for(let s=0;s<3;s++)n.push(us("train-electric-city-c",!1,3,4.4));n.push(us("train-electric-city-a",!0,3,4.4))}return{cars:n,s:0,dir:e,speed:i==="bullet"?62:34,track:t,active:!1,wait:0}}const rv=new it().tile(Ee.Concrete).box(.18,1.15,1,13223612,[0,.575,0]).box(.26,.08,1,11118236,[0,1.19,0]).build(),qf={file:"shiroi-kiro.mp3",title:"Shiroi Kiro (白い帰路)",artist:"Maou-Damashii"},qo=[{file:"yoake-no-highway.mp3",title:"Yoake no Highway (夜明けのHighway)",artist:"Maou-Damashii"},{file:"hatsumode.mp3",title:"Hatsumōde (初詣)",artist:"Maou-Damashii"},{file:"sakurabiyori.mp3",title:"Sakurabiyori (桜日和)",artist:"Maou-Damashii"},{file:"wa-no-wa.mp3",title:"Wa no Wa (和の輪)",artist:"Maou-Damashii"},{file:"tsuki-to-okami.mp3",title:"Tsuki to Ōkami (月と狼)",artist:"Maou-Damashii"},{file:"yuhi-no-oka.mp3",title:"Yūhi no Shizumu Oka e (夕日の沈む丘へ)",artist:"Maou-Damashii"},{file:"shirogane-no-kobune.mp3",title:"Shirogane no Kobune (白銀の小舟)",artist:"Maou-Damashii"},{file:"yureru-chochin.mp3",title:"Yureru Chōchin (揺れる提灯)",artist:"Maou-Damashii"},{file:"shinkiro.mp3",title:"Sore wa Shinkirō Datta (それは蜃気楼だった)",artist:"Maou-Damashii"},{file:"karenai-hana.mp3",title:"Karenai Hana (枯れない花)",artist:"Maou-Damashii"},qf],Eu={engine:"engine.wav",horn:"horn.mp3",crash:"crash.mp3",start:"start.mp3",whoosh:"whoosh.mp3"},wu="dekotora-mute";class av{constructor(){ne(this,"ctx",null);ne(this,"master");ne(this,"musicBus");ne(this,"sfxBus");ne(this,"buffers",new Map);ne(this,"music",null);ne(this,"radioOn",!1);ne(this,"menuOn",!1);ne(this,"radioIdx",Math.floor(Math.random()*(qo.length-1)));ne(this,"engine",null);ne(this,"wantEngine",!1);ne(this,"muted",!1);ne(this,"onTrack",null);try{this.muted=localStorage.getItem(wu)==="1"}catch{this.muted=!1}}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.muted?0:1,this.master.connect(t.destination),this.musicBus=t.createGain(),this.musicBus.gain.value=.8,this.musicBus.connect(this.master),this.sfxBus=t.createGain(),this.sfxBus.gain.value=.8,this.sfxBus.connect(this.master);const n="./audio/";Promise.all(Object.keys(Eu).map(async s=>{try{const a=await(await fetch(n+Eu[s])).arrayBuffer(),o=await new Promise((l,c)=>t.decodeAudioData(a,l,c));this.buffers.set(s,o),s==="engine"&&this.wantEngine&&!this.engine&&this.startEngine()}catch(r){console.warn("audio failed to load:",s,r)}}))}unlock(){var e;this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),(e=this.music)!=null&&e.audio.paused&&this.music.audio.play().catch(()=>{})}setMuted(e){this.muted=e;try{localStorage.setItem(wu,e?"1":"0")}catch{}this.ctx?this.master.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.05):this.music&&(this.music.audio.muted=e)}play(e,t={}){const n=this.buffers.get(e);if(!this.ctx||!n)return;const s=this.ctx.createBufferSource();s.buffer=n,s.playbackRate.value=t.rate??1;const r=this.ctx.createGain();r.gain.value=t.gain??1,s.connect(r).connect(this.sfxBus),s.start(this.ctx.currentTime+(t.delay??0))}startTrack(e,t,n){var o;if(((o=this.music)==null?void 0:o.track)===e&&!this.music.audio.paused){this.music.audio.loop=t;return}this.fadeOut(1.2);const s=new Audio(`./audio/music/${e.file}`);s.preload="auto",s.loop=t;let r=null;if(this.ctx){const l=this.ctx.createMediaElementSource(s);r=this.ctx.createGain();const c=this.ctx.currentTime;r.gain.setValueAtTime(1e-4,c),r.gain.exponentialRampToValueAtTime(1,c+n),l.connect(r).connect(this.musicBus)}else s.muted=this.muted;const a={audio:s,gain:r,track:e};s.addEventListener("ended",()=>{this.music===a&&this.radioOn&&this.nextTrack()}),this.music=a,s.play().catch(()=>{})}fadeOut(e){const t=this.music;if(this.music=null,!!t){if(this.ctx&&t.gain){const n=this.ctx.currentTime;t.gain.gain.cancelScheduledValues(n),t.gain.gain.setValueAtTime(Math.max(1e-4,t.gain.gain.value),n),t.gain.gain.exponentialRampToValueAtTime(1e-4,n+e)}window.setTimeout(()=>{t.audio.pause(),t.audio.removeAttribute("src"),t.audio.load()},e*1e3+100)}}menuMusic(){this.menuOn||(this.menuOn=!0,this.radioOn=!1,this.startTrack(qf,!0,2))}click(){this.play("whoosh",{gain:.12,rate:2.4})}startRadio(){var t;this.menuOn=!1,this.radioOn=!0,this.radioIdx=(this.radioIdx+1)%qo.length;const e=qo[this.radioIdx];this.startTrack(e,!1,2.5),(t=this.onTrack)==null||t.call(this,e)}nextTrack(){this.radioOn&&this.startRadio()}startEngine(){this.wantEngine=!0;const e=this.buffers.get("engine");if(!this.ctx||!e||this.engine)return;const t=this.ctx.createBufferSource();t.buffer=e,t.loop=!0,t.playbackRate.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,this.ctx.currentTime),n.gain.exponentialRampToValueAtTime(.16,this.ctx.currentTime+.8),t.connect(n).connect(this.sfxBus),t.start(),this.engine={src:t,gain:n},this.play("start",{gain:.4})}updateEngine(e){if(!this.ctx||!this.engine)return;const t=this.ctx.currentTime;this.engine.src.playbackRate.setTargetAtTime(.62+e*.5,t,.25),this.engine.gain.gain.setTargetAtTime(.09+e*.08,t,.25)}stopEngine(){if(this.wantEngine=!1,!this.ctx||!this.engine)return;const{src:e,gain:t}=this.engine,n=this.ctx.currentTime;e.playbackRate.setTargetAtTime(.45,n,.5),t.gain.setTargetAtTime(1e-4,n,.5),e.stop(n+2.2),this.engine=null}laneChange(){this.play("whoosh",{gain:.25,rate:.75+Math.random()*.1})}overtake(){this.play("whoosh",{gain:.45,rate:.95+Math.random()*.2})}bump(){this.play("crash",{gain:.35,rate:1.15}),this.play("horn",{gain:.25,rate:1.7,delay:.25})}horn(){this.play("horn",{gain:.65})}}class Qa extends Oe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Wt;const n=this,s=t.color!==void 0?new me(t.color):new me(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Qa.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new bi,u=new D,f=new D,d=new D,g=new $e,_=new D(0,0,-1),m=new ot,p=new D,v=new D,y=new ot,T=new $e,E=this.camera,w=new ri(r,a,{samples:c,type:Hi}),C=new In({name:l.name!==void 0?l.name:"unspecified",uniforms:uf.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=w.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=T,this.material=C,this.onBeforeRender=function(I,S,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(M.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),v.subVectors(f,_),v.reflect(u).negate(),v.add(f),E.position.copy(p),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(u),E.lookAt(v),E.far=M.far,E.updateMatrixWorld(),E.projectionMatrix.copy(M.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(E.projectionMatrix),T.multiply(E.matrixWorldInverse),T.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(E.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const U=E.projectionMatrix;y.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],y.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],y.z=-1,y.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(y)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-o,U.elements[14]=m.w,n.visible=!1;const V=I.getRenderTarget(),X=I.xr.enabled,L=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(w),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,E),I.xr.enabled=X,I.shadowMap.autoUpdate=L,I.setRenderTarget(V);const O=M.viewport;O!==void 0&&I.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}Qa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const En=30,_i=40,_t=8.5,cr=9,er=16726696,fa=3073791,Au=zt(300,400,i=>{i.fillStyle="#26272b",i.fillRect(0,0,300,400);let e=3;const t=()=>(e=(e*9301+49297)%233280)/233280;for(let a=0;a<2600;a++)i.fillStyle=t()<.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.12)",i.fillRect(t()*300,t()*400,2,2);i.strokeStyle="rgba(0,0,0,0.45)",i.lineWidth=1;for(let a=0;a<=300;a+=50)i.beginPath(),i.moveTo(a,0),i.lineTo(a,400),i.stroke();for(let a=0;a<=400;a+=50)i.beginPath(),i.moveTo(0,a),i.lineTo(300,a),i.stroke();const n=150,s=200;i.fillStyle="#16171a",i.beginPath(),i.arc(n,s,cr*10-4,0,Math.PI*2),i.fill();const r=64;for(let a=0;a<r;a++)i.fillStyle=a%2?"#15161a":"#e8b81e",i.beginPath(),i.arc(n,s,cr*10+7,a/r*Math.PI*2,(a+1)/r*Math.PI*2),i.arc(n,s,cr*10+2,(a+1)/r*Math.PI*2,a/r*Math.PI*2,!0),i.closePath(),i.fill();i.fillStyle="#e8b81e";for(const a of[40,256])i.fillRect(a,30,4,340);i.fillStyle="rgba(232,232,232,0.5)",i.font="bold 34px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("整 備",n,352);for(const[a,o,l]of[[140,176,14],[160,230,10],[60,90,8],[240,320,12]])i.fillStyle="rgba(0,0,0,0.35)",i.beginPath(),i.ellipse(a,o,l,l*.7,.4,0,Math.PI*2),i.fill()},2),ov=zt(220,48,i=>{i.fillStyle="#08080c",i.fillRect(0,0,220,48),i.shadowColor="#ff3aa8",i.shadowBlur=10,i.strokeStyle="#ff8ad0",i.lineWidth=2,i.strokeRect(4,4,212,40),i.fillStyle="#ffd6f0",i.font="bold 26px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("デコトラ整備",110,25)}),lv=zt(200,40,i=>{i.fillStyle="#0a0b0e",i.fillRect(0,0,200,40),i.shadowColor="#2ee6ff",i.shadowBlur=8,i.fillStyle="#bff6ff",i.font="bold 24px 'Arial Black', Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("TŌKAIDŌ GARAGE",100,22)}),cv=zt(160,64,i=>{i.fillStyle="#3b3226",i.fillRect(0,0,160,64),i.fillStyle="#1c1712";for(let t=3;t<64;t+=5)for(let n=3;n<160;n+=5)i.fillRect(n,t,1,1);const e=(t,n,s,r,a)=>{i.fillStyle="#e8e8e8",i.fillRect(t-1,n-1,s+2,r+2),i.fillStyle=a,i.fillRect(t,n,s,r)};for(let t=0;t<9;t++)e(6+t*6,8,3,18+t%3*4,"#c9cfd6");for(let t=0;t<5;t++)e(64+t*9,8,5,14,t%2?"#c8202a":"#c9cfd6");e(112,8,22,6,"#c8202a"),e(112,20,30,4,"#c9cfd6"),e(140,8,12,12,"#f0a020");for(let t=0;t<12;t++)e(8+t*12,40,7,4+t%4,"#c9cfd6");e(10,52,40,5,"#2f6fb0"),e(60,52,30,5,"#c8202a"),e(100,50,50,8,"#c9cfd6")}),Ru=zt(60,84,i=>{const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#1b1446"),e.addColorStop(1,"#e2503a"),i.fillStyle=e,i.fillRect(0,0,60,84),i.fillStyle="#15171b",i.fillRect(8,46,36,16),i.fillRect(44,50,10,12);const t=["#ffb020","#ff3b2e","#4fe36a","#3aa0ff","#ff6ad5"];for(let n=0;n<11;n++)i.fillStyle=t[n%t.length],i.fillRect(9+n*4,44,2,2),i.fillRect(9+n*4,63,2,2);i.fillStyle="#f6cf48",i.font="bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.fillText("一番星",30,20),i.font="bold 7px Arial, sans-serif",i.fillText("ART TRUCK NIGHT",30,32),i.strokeStyle="#f6cf48",i.strokeRect(1.5,1.5,57,81)}),hv=zt(60,84,i=>{i.fillStyle="#f4efe0",i.fillRect(0,0,60,84),i.fillStyle="#c8202a",i.fillRect(0,0,60,18),i.fillStyle="#ffffff",i.font="bold 10px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("電飾パーツ",30,9);const e=["#ffb020","#ff3b2e","#4fe36a","#3aa0ff","#ff6ad5","#ffe14a"];for(let t=0;t<4;t++)for(let n=0;n<4;n++)i.fillStyle=e[(t*4+n)%e.length],i.beginPath(),i.arc(10+n*13,30+t*12,4.5,0,Math.PI*2),i.fill();i.fillStyle="#15171b",i.font="bold 8px Arial, sans-serif",i.fillText("SALE ¥980~",30,78)}),uv=zt(8,64,i=>{const e=i.createLinearGradient(0,0,0,64);e.addColorStop(0,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,8,64)},1);class Pc{constructor(){ne(this,"scene",new Mr);ne(this,"ringMats",[]);ne(this,"ringGlow",[]);ne(this,"neonGlow",[]);ne(this,"mirror");ne(this,"env",null);const{scene:e}=this;e.background=new me(395017),e.fog=new Wa(395017,34,70),e.add(new Sf(10133696,3814448,.95));const t=[[-8,_t-.6,-9,16773852],[8,_t-.6,-9,16773852],[-8,_t-.6,9,16771280],[8,_t-.6,9,16771280]];t.forEach(([L,O,Q,W],ce)=>{const le=new wc(W,34,40,.62,.55,1);le.position.set(L,O,Q),le.target.position.set(L*.15,1.5,Q*.2),ce===0&&(le.castShadow=!0,le.shadow.mapSize.set(1024,1024),le.shadow.bias=-8e-4,le.shadow.normalBias=.05,le.shadow.camera.near=2,le.shadow.camera.far=30),e.add(le,le.target)});const n=new $l(er,30,26,1);n.position.set(-En/2+2,5,0);const s=new $l(fa,30,26,1);s.position.set(En/2-2,5,0),e.add(n,s),this.mirror=new Qa(new Bt(En,_i),{textureWidth:384,textureHeight:512,color:10132128,clipBias:.003}),this.mirror.rotation.x=-Math.PI/2,e.add(this.mirror),Au.magFilter=wt;const r=new Oe(new Bt(En,_i),new qa({map:Au,transparent:!0,opacity:.8}));r.rotation.x=-Math.PI/2,r.position.y=.02,r.receiveShadow=!0,e.add(r);const a=new it,o=En/2,l=_i/2,c=3817288,h=3422014;a.tile(Ee.Concrete);for(const L of[-o,o])a.box(.4,1.3,_i,4868943,[L,.65,0]);a.tile(Ee.Siding);for(const L of[-o,o])a.box(.3,_t-1.3,_i,h,[L,1.3+(_t-1.3)/2,0]);a.tile(Ee.Bricks).box(En,_t,.4,5913138,[0,_t/2,-l]),a.box(8,_t,.4,5913138,[-o+4,_t/2,l]),a.box(8,_t,.4,5913138,[o-4,_t/2,l]),a.tile(Ee.Siding).box(En-16,_t-1.2,.3,6053990,[0,(_t-1.2)/2,l-.1]),a.tile(-1).box(En-15.6,1.2,.8,2763824,[0,_t-.6,l-.3]);for(const L of[-14/2,(En-16)/2])for(let O=0;O<10;O++)a.box(.4,.5,.5,O%2?1381914:15251486,[L,.25+O*.5,l-.4]);a.tile(Ee.Concrete).box(En+.8,.4,_i+.8,5922150,[0,_t+.2,0]),a.tile(-1);for(let L=-l+4;L<l;L+=8){a.box(En,.6,.4,c,[0,_t-.3,L]);for(const O of[-o+.4,o-.4])a.box(.6,_t,.6,c,[O,_t/2,L])}for(const L of[-9,9])a.box(.4,.5,_i,c,[L,_t-.25,0]);const u=new it;for(let L=-l+8;L<l-2;L+=8)for(const O of[-12,12])a.box(1.4,.2,3.4,1710879,[O,_t-.1,L]),u.box(1.1,.05,3.1,15134975,[O,_t-.22,L]);for(const[L,,O]of t)a.box(.1,.6,.1,c,[L,_t-.3,O]),a.cyl(.35,.5,.8,10,1381914,[L,_t-.8,O],[Math.sign(O)*.5,0,-Math.sign(L)*.5]),u.cyl(.38,.38,.05,10,16774880,[L-Math.sign(L)*.2,_t-1.15,O-Math.sign(O)*.2],[Math.sign(O)*.5,0,-Math.sign(L)*.5]);const f=(L,O)=>{a.box(1,1.1,2,O,[-o+.8,.55,L]);for(let Q=0;Q<5;Q++)a.box(.03,.05,1.8,13225942,[-o+1.31,.2+Q*.2,L]);a.box(1.05,.06,2.05,1381914,[-o+.8,1.12,L]),a.box(.9,.9,2,O,[-o+.75,1.6,L])};f(-12,13115434),f(-9.8,13115434),f(-7.6,2052008),a.box(1.2,.1,6,6967352,[-o+.9,1,-2.6]);for(const L of[-5.4,.2])a.box(1,1,.1,2763824,[-o+.9,.5,L]);a.box(.3,.25,.4,3108784,[-o+1.1,1.17,-4.6]);for(const L of[.6,2,3.4])a.box(1.2,.08,8,3817030,[-o+.9,L,9]);for(const L of[.6,2,3.4])for(let O=0;O<6;O++)a.cyl(.55,.55,.38,12,1315862,[-o+.9,L+.6,5.8+O*1.25],[Math.PI/2,0,0]),a.cyl(.3,.3,.4,10,3026483,[-o+.9,L+.6,5.8+O*1.25],[Math.PI/2,0,0]);for(const L of[1.3,2.7,4.1])a.box(1,.08,16,3817030,[o-.75,L,-3]);for(const L of[-11,-3,5])a.box(.08,4.4,.08,1381914,[o-.3,2.2,L]);const d=new it;for(const L of[-8,-3,2])d.rbox(.5,.45,3.6,.12,14673130,[o-.75,1.6,L]);for(const L of[-9.5,-6.5,-3.5,-.5,2.5])d.rbox(.4,.5,2.4,.1,13225942,[o-.75,3,L]);for(const L of[-10,-7,-4,-1,2])d.cyl(.14,.14,1.1,10,15922423,[o-.75,4.7,L]);d.rbox(.3,1,6,.12,14673130,[o-.4,6.1,-3]);for(const[L,O,Q]of[[o-1.1,9,2052008],[o-2.1,9.4,13115434],[o-1.2,10.2,3112271],[o-2.3,10.6,2052008]])a.cyl(.42,.42,1,12,Q,[L,.5,O]),a.cyl(.43,.43,.05,12,13225942,[L,1,O]);a.box(1,.9,1.6,3112271,[o-1.3,.45,14]),a.cyl(.45,.45,1.6,12,3112271,[o-1.3,1.4,14],[Math.PI/2,0,0]);for(const L of[-15,-10])a.box(.5,4.2,.5,13115434,[-8,2.1,L]),a.box(.8,.2,.8,13115434,[-8,.1,L]);a.box(1.4,.12,.3,15251486,[-7.2,.9,-15]),a.box(1.4,.12,.3,15251486,[-7.2,.9,-10]),a.box(.6,.3,1.6,13115434,[6.5,.2,11]),a.box(.08,.08,1.4,1381914,[6.5,.55,12.2],[.6,0,0]);const g=new it,_=[],m=[];for(const[L,O,Q]of[[-o+.25,er,_],[o-.25,fa,m]]){g.box(.1,.1,_i-2,O,[L,6.4,0]);for(let W=-l+1.5;W<l-1;W+=2.4)Q.push(L,6.4,W);for(let W=-l+4;W<l;W+=8){g.box(.1,4.6,.1,O,[L+Math.sign(-L)*.35,3.9,W+.45]);for(let ce=1.8;ce<6.2;ce+=1.4)Q.push(L+Math.sign(-L)*.35,ce,W+.45)}}const p=[new it,new it,new it],v=[[],[],[]],y=72;for(let L=0;L<y;L++){const O=L/y*Math.PI*2,Q=Math.cos(O)*(cr-.35),W=Math.sin(O)*(cr-.35);p[L%3].box(.28,.06,.28,16777215,[Q,.05,W],[0,-O,0]),v[L%3].push(Q,.15,W)}const T=new Oe(a.build(),Zt);T.receiveShadow=!0,T.castShadow=!0,e.add(T),e.add(new Oe(u.build(),Xt({vertexColors:!0}))),e.add(new Oe(g.build(),Xt({vertexColors:!0}))),e.add(new Oe(d.build(),new e0({vertexColors:!0,shininess:90,specular:16777215,flatShading:!0}))),p.forEach(L=>{const O=Xt({color:16726696});this.ringMats.push(O),e.add(new Oe(L.build(),O))});const E=(L,O,Q,W=.9)=>{const ce=new st;ce.setAttribute("position",new je(L,3));const le=new Ln({map:Gi,size:Q,color:O,transparent:!0,opacity:W,depthWrite:!1,blending:Rn});return e.add(new Gn(ce,le)),le};this.ringGlow=v.map(L=>E(L,16726696,1.4)),this.neonGlow=[E(_,er,2.6,.7),E(m,fa,2.6,.7)];const w=[],C=[],I=[16756768,16726830,5235562,3842303,16739029,16769354],S=new it,M=new me;for(let L=0;L<22;L++){const O=-10.6+L*.7;S.cyl(.1,.1,.12,8,I[L%I.length],[o-.75,4.25,O]),w.push(o-.8,4.3,O),M.setHex(I[L%I.length]),C.push(M.r,M.g,M.b)}e.add(new Oe(S.build(),Xt({vertexColors:!0})));const P=new st;P.setAttribute("position",new je(w,3)),P.setAttribute("color",new je(C,3)),e.add(new Gn(P,new Ln({map:Gi,size:.9,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Rn})));const U=[];for(let L=-l+8;L<l-2;L+=8)for(const O of[-12,12])U.push(O,_t-.5,L);E(U,15134975,6,.75);const V=new kt({map:uv,color:16773336,transparent:!0,opacity:.22,depthWrite:!1,blending:Rn,side:ln});for(const[L,O,Q]of t){const W=new D(L,O-.9,Q),le=new D(L*.15,0,Q*.2).clone().sub(W),we=le.length(),We=new Xa(3.2,we,16,1,!0).translate(0,-we/2,0),qe=new Oe(We,V);qe.position.copy(W),qe.quaternion.setFromUnitVectors(new D(0,-1,0),le.normalize()),qe.renderOrder=3,e.add(qe)}const X=(L,O,Q,W,ce,le,we,We=!1)=>{const qe=new Oe(new Bt(O,Q),We?Xt({map:L}):un({map:L}));qe.position.set(W,ce,le),qe.rotation.y=we,e.add(qe)};X(ov,11,2.4,0,6.2,-l+.25,0,!0),E([0,6.2,-l+.6],er,14,.35),X(lv,8,1.6,-o+.22,7.4,-6,Math.PI/2,!0),X(cv,10,4,-o+.22,4.2,-6,Math.PI/2),X(Ru,1.5,2.1,-o+.24,4,2.4,Math.PI/2),X(hv,1.5,2.1,o-.18,6.2,8,-Math.PI/2),X(Ru,1.5,2.1,o-.18,6.2,11,-Math.PI/2)}update(e){const t=Math.floor(e*7)%3,n=e*.06%1;this.ringMats.forEach((r,a)=>{r.color.setHSL((n+a*.04)%1,.9,a===t?.62:.3),this.ringGlow[a].color.copy(r.color),this.ringGlow[a].opacity=a===t?1:.35});const s=.6+Math.sin(e*1.7)*.12;for(const r of this.neonGlow)r.opacity=s}environment(e){if(!this.env){const t=new Ia(e);this.env=t.fromScene(Pc.envScene(),.02).texture,t.dispose()}return this.env}static envScene(){const e=new Mr;e.add(new Oe(new Ss(10,24,12),new kt({color:1381915,side:Ft})));const t=(n,s,r,a,o,l,c)=>{const h=new Oe(new li(a,o,l),new kt({color:c}));h.position.set(n,s,r),e.add(h)};t(-8,2,0,.3,.3,14,er),t(8,2,0,.3,.3,14,fa);for(const n of[-4,4])for(const s of[-4,4])t(n,8,s,2.4,.2,2.4,16773852);return t(0,-3,0,16,.1,16,2763568),e}}class fv{constructor(){ne(this,"target",new ri(320,240,{minFilter:wt,magFilter:wt,depthBuffer:!0}));ne(this,"scene",new Mr);ne(this,"cam",new ja(-1,1,1,-1,0,1));ne(this,"mat");this.mat=new In({uniforms:{src:{value:this.target.texture},size:{value:new Ge(320,240)}},vertexShader:`
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
      `,fragmentShader:`
        uniform sampler2D src;
        uniform vec2 size;
        varying vec2 vUv;
        float bayer(vec2 p) {
          int x = int(mod(p.x, 4.0));
          int y = int(mod(p.y, 4.0));
          int i = x + y * 4;
          float m[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);
          return m[i] / 16.0 - 0.5;
        }
        void main() {
          vec2 px = floor(vUv * size);
          vec2 uv = (px + 0.5) / size;
          float dx = 1.0 / size.x;
          // composite video smears colour sideways a little
          vec3 c = texture2D(src, uv).rgb * 0.6
            + texture2D(src, uv - vec2(dx, 0.0)).rgb * 0.25
            + texture2D(src, uv + vec2(dx, 0.0)).rgb * 0.15;
          // 15-bit colour (5 bits per channel) with the PS1's 4x4 ordered dither
          c = floor(c * 31.0 + 0.5 + bayer(px)) / 31.0;
          // faint scanlines between the low-res rows, and a soft vignette
          float row = fract(vUv.y * size.y);
          c *= 0.9 + 0.1 * smoothstep(0.0, 0.5, row) * smoothstep(1.0, 0.5, row);
          vec2 v = vUv - 0.5;
          c *= 1.0 - dot(v, v) * 0.35;
          gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
        }
      `,depthTest:!1,depthWrite:!1}),this.scene.add(new Oe(new Bt(2,2),this.mat))}setSize(e,t){const n=240/Math.min(e,t),s=Math.max(1,Math.round(e*n)),r=Math.max(1,Math.round(t*n));this.target.setSize(s,r),this.mat.uniforms.size.value.set(s,r)}render(e,t,n){e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(null),e.render(this.scene,this.cam)}}const Yf="dekotora-ps1";function dv(){try{return localStorage.getItem(Yf)==="1"}catch{return!1}}function pv(i){try{localStorage.setItem(Yf,i?"1":"0")}catch{}}const fs={morning:{id:"morning",label:"MANHÃ",icon:"🌄",skyTop:6264790,skyMid:11127784,haze:15000544,fogNear:80,fogFar:430,hemiSky:14674166,hemiGround:7174740,hemi:1.5,sun:16770756,sunPower:2.5,sunDir:[.55,.42,-.72],sunSprite:16773592,sunSize:250,farTint:15920872,cloudTint:16774380,env:[9680604,15131356,7304294],night:!1},day:{id:"day",label:"DIA",icon:"☀️",skyTop:3833816,skyMid:9224430,haze:13623530,fogNear:90,fogFar:480,hemiSky:14084351,hemiGround:6978124,hemi:1.55,sun:16773330,sunPower:2.9,sunDir:[-.42,.36,-1],sunSprite:16777215,sunSize:260,farTint:16777215,cloudTint:16777215,env:[8826072,13818590,7304294],night:!1},golden:{id:"golden",label:"TARDE",icon:"🌤️",skyTop:4748984,skyMid:14206112,haze:16043926,fogNear:80,fogFar:450,hemiSky:16767400,hemiGround:7232570,hemi:1.3,sun:16758886,sunPower:2.9,sunDir:[-.75,.22,-.6],sunSprite:16769696,sunSize:300,farTint:16767144,cloudTint:16768168,env:[10135740,16043152,7232576],night:!1},sunset:{id:"sunset",label:"PÔR DO SOL",icon:"🌅",skyTop:3424382,skyMid:13136010,haze:15899234,fogNear:70,fogFar:420,hemiSky:16756874,hemiGround:4996156,hemi:1.05,sun:16751194,sunPower:2.2,sunDir:[-.2,.1,-1],sunSprite:16760944,sunSize:360,farTint:14717050,cloudTint:16754824,env:[6970010,15900784,4865084],night:!1},night:{id:"night",label:"NOITE",icon:"🌙",skyTop:197903,skyMid:791600,haze:1713478,fogNear:50,fogFar:380,hemiSky:6979776,hemiGround:2236974,hemi:.8,sun:11058431,sunPower:.7,sunDir:[.5,.55,-.8],sunSprite:16052444,sunSize:90,farTint:2897496,cloudTint:3752810,env:[1450044,2765912,790036],night:!0}},Ut=[{from:["東京","TÓQUIO"],to:["小田原","ODAWARA"],title:"Saída da capital",cargo:"Eletrônicos de Akihabara",km:80,length:5e3,seed:1998,startZone:"town",endZone:"coast",zones:{town:4,fields:2,forest:1},time:"morning",traffic:[14,20],pay:32e3,curvy:.8,hills:.7,season:"spring"},{from:["小田原","ODAWARA"],to:["静岡","SHIZUOKA"],title:"Litoral de Suruga",cargo:"Peixe fresco de Numazu",km:95,length:6e3,seed:2101,startZone:"coast",endZone:"fields",zones:{coast:4,mountain:1,forest:1,town:1},time:"day",traffic:[11,15],pay:4e4,curvy:1.1,hills:1,season:"summer"},{from:["静岡","SHIZUOKA"],to:["浜松","HAMAMATSU"],title:"Campos de chá",cargo:"Chá verde de Makinohara",km:75,length:5500,seed:3307,startZone:"fields",endZone:"coast",zones:{fields:4,forest:2,town:1},time:"golden",traffic:[10,14],pay:36e3,curvy:1,hills:1.2,season:"summer",tea:!0},{from:["浜松","HAMAMATSU"],to:["名古屋","NAGOYA"],title:"Pôr do sol no lago Hamana",cargo:"Pianos de Hamamatsu",km:95,length:6e3,seed:4409,startZone:"coast",endZone:"town",zones:{coast:2,fields:2,town:2},time:"sunset",traffic:[12,17],pay:44e3,curvy:1,hills:.8,season:"summer"},{from:["名古屋","NAGOYA"],to:["京都","QUIOTO"],title:"Serra de Suzuka à noite",cargo:"Peças de carro de Toyota",km:135,length:6500,seed:5521,startZone:"town",endZone:"town",zones:{mountain:3,forest:3,fields:1},time:"night",traffic:[8,12],pay:52e3,curvy:1.35,hills:1.5,season:"autumn"},{from:["京都","QUIOTO"],to:["大阪","OSAKA"],title:"Luzes de Osaka",cargo:"Doces de Quioto para Dōtonbori",km:45,length:5e3,seed:6613,startZone:"town",endZone:"town",zones:{town:5,fields:1},time:"night",traffic:[16,22],pay:4e4,curvy:.9,hills:.6,season:"autumn"}],jf="dekotora-stages",Kf="dekotora-best";function mv(){try{const i=Number(localStorage.getItem(jf));return Math.max(1,Math.min(Ut.length,Number.isInteger(i)?i:1))}catch{return 1}}function xv(i){try{localStorage.setItem(jf,String(i))}catch{}}function gv(){try{const i=JSON.parse(localStorage.getItem(Kf)||"[]");return Array.isArray(i)?i.map(e=>Number(e)||0):[]}catch{return[]}}function _v(i){try{localStorage.setItem(Kf,JSON.stringify(i))}catch{}}function bv(){const i=[[0,Ut[0].from[0],Ut[0].from[1]]];return Ut.forEach((e,t)=>i.push([(t+1)/Ut.length,e.to[0],e.to[1]])),i}function vv(i,e){return(i+Math.min(1,Math.max(0,e)))/Ut.length}const zi=[{label:"Mista",zones:{fields:1,forest:1,town:1,coast:1,mountain:1},curvy:1,hills:1},{label:"Cidade",zones:{town:5,fields:1},curvy:.85,hills:.6},{label:"Litoral",zones:{coast:4,forest:1,town:1},curvy:1.1,hills:1},{label:"Campos",zones:{fields:4,forest:1,town:1},curvy:.9,hills:.8},{label:"Campos de chá",zones:{fields:4,forest:2,town:1},tea:!0,curvy:1,hills:1.2},{label:"Serra",zones:{mountain:3,forest:3},curvy:1.35,hills:1.5}],Fa=["morning","day","golden","sunset","night"],hr=[{label:"Primavera",id:"spring"},{label:"Verão",id:"summer"},{label:"Outono",id:"autumn"}],Oa=[{label:"Leve",cars:[7,10]},{label:"Normal",cars:[12,16]},{label:"Pesado",cars:[18,24]}],ka=[4e3,6e3,9e3],Zf="dekotora-free";function Mv(){const i={land:0,time:1,season:0,traffic:1,length:1};try{const e=JSON.parse(localStorage.getItem(Zf)||"{}"),t={land:zi.length,time:Fa.length,season:hr.length,traffic:Oa.length,length:ka.length};for(const n of Object.keys(t)){const s=Number(e[n]);Number.isInteger(s)&&s>=0&&s<t[n]&&(i[n]=s)}}catch{}return i}function yv(i){try{localStorage.setItem(Zf,JSON.stringify(i))}catch{}}function Sv(i){const e=zi[i.land],t=ka[i.length];return{from:["出発","PARTIDA"],to:["終点","CHEGADA"],title:`Viagem livre · ${e.label}`,cargo:"",km:t/1e3,length:t,seed:1e4+Math.floor(Math.random()*9e4),zones:e.zones,time:Fa[i.time],traffic:Oa[i.traffic].cars,pay:0,curvy:e.curvy,hills:e.hills,season:hr[i.season].id,tea:e.tea,free:!0,endZone:Object.entries(e.zones).reduce((n,s)=>s[1]>n[1]?s:n)[0]}}const Tv={w:14,l:30,h:7.5},Cu=new Map;function Pu(i,e){const t=`${i}|${e}`;let n=Cu.get(t);return n||(n=zt(240,40,s=>{s.fillStyle="#f4f3ee",s.fillRect(0,0,240,40),s.fillStyle="#1f4fa8",s.fillRect(0,0,240,5),s.fillRect(0,35,240,5),s.fillStyle="#c8202a",s.beginPath(),s.arc(22,20,13,0,Math.PI*2),s.fill(),s.fillStyle="#ffffff",s.beginPath(),s.moveTo(12,23),s.quadraticCurveTo(22,8,34,14),s.quadraticCurveTo(24,16,16,26),s.closePath(),s.fill(),s.fillStyle="#15171b",s.font="bold 17px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",s.textBaseline="middle",s.textAlign="left",s.fillText(`東海道運送 ${i}`,42,16),s.fillStyle="#1f4fa8",s.font="bold 9px 'Arial Black', Arial, sans-serif",s.fillText(`TŌKAIDŌ TRANSPORTES · ${e}`,43,30)}),Cu.set(t,n),n)}const Ev=zt(64,24,i=>{i.fillStyle="#1f7a3a",i.fillRect(0,0,64,24),i.fillStyle="#ffffff",i.fillRect(6,9,12,6),i.fillRect(9,6,6,12),i.font="bold 12px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textBaseline="middle",i.textAlign="left",i.fillText("安全第一",22,13)}),Iu=zt(20,36,i=>{i.fillStyle="#e8eef4",i.fillRect(0,0,20,36),i.fillStyle="#1f4fa8",i.fillRect(0,0,20,4);const e=["#c8202a","#f0a020","#2e7d4f","#1f4fa8","#6a3a1a","#e0e0e0"];for(let t=0;t<3;t++){i.fillStyle="#cfd8e0",i.fillRect(2,6+t*7,16,6);for(let n=0;n<5;n++)i.fillStyle=e[(t*5+n)%e.length],i.fillRect(3+n*3,7+t*7,2,4)}i.fillStyle="#15171b",i.fillRect(3,28,14,5)});function wv(i){const e=new hn,t=new it,{w:n,l:s,h:r}=Tv,a=n/2,o=s/2,l=4872814,c=12174540,h=3108784,u=11118495;t.tile(Ee.Concrete).box(n+1,.16,s+1,u,[0,.08,0]),t.tile(Ee.Siding).box(.2,r,s,c,[a,r/2,0]),t.box(.2,r-2.6,s,c,[-a,(r-2.6)/2+2.6,0]),t.tile(-1).box(.24,.5,s,h,[a,r-.25,0]),t.box(.24,.5,s,h,[-a,r-.25,0]),t.tile(Ee.Concrete).box(.3,1.1,s,u,[-a,.55,0]),t.tile(-1);for(let E=-o;E<=o+.01;E+=7.5){for(const w of[-a,a])t.box(.4,r,.4,l,[w,r/2,E]);t.box(n,.35,.3,l,[0,r-.1,E]);for(const w of[-1,1])t.box(a+.3,.25,.25,l,[w*a*.5,r+1,E],[0,0,w*-.28])}t.tile(Ee.Siding).roof(s+1.2,n+1.4,2.2,9280166,[0,r,0]),t.tile(-1);for(const E of[-o,o]){t.box(n-1,.7,.6,10134443,[0,r-.6,E]),t.box(n-1,.12,.5,15778362,[0,r-1,E]);for(const w of[-a+.6,a-.6])for(let C=0;C<4;C++)t.box(.32,.3,.32,C%2?1381914:15778362,[w,.3+C*.3,E])}const f=new it;for(let E=-o+3.75;E<o;E+=7.5)for(const w of[-3,3])f.box(.18,.1,3.2,16054527,[w,r-.45,E]);t.tile(Ee.Planks);for(let E=-o+2.5;E<o-2;E+=2.6)E*7%3<.9||t.box(1.6,.18,1.2,10516552,[a-1.2,.25,E]);t.tile(-1);for(let E=-o+2.5;E<o-2;E+=2.6){if(E*7%3<.9)continue;const w=.8+E*13%5/5*1.2;t.box(1.4,w,1.05,E*3%2<1?13214826:14209732,[a-1.2,.34+w/2,E])}const d=a-3.2,g=-2;t.box(1.1,.8,1.8,15769632,[d,.75,g]),t.box(1,.08,1,1381914,[d,2.2,g+.2]);for(const E of[-.45,.45])t.box(.08,1.5,.08,1381914,[d+E,1.5,g+.6]);t.box(.12,2.3,.12,2763824,[d-.3,1.3,g-1]),t.box(.12,2.3,.12,2763824,[d+.3,1.3,g-1]);for(const E of[-.3,.3])t.box(.15,.05,1.1,2763824,[d+E,.2,g-1.5]);for(const[E,w]of[[-.55,-.5],[.55,-.5],[-.55,.6],[.55,.6]])t.cyl(.25,.25,.2,10,1381914,[d+E,.3,g+w],[0,0,Math.PI/2]);const _=a+3.6,m=2;t.tile(Ee.Siding).box(4.6,2.7,6,15263452,[_,1.45,m]),t.tile(-1).box(4.8,.2,6.2,7239296,[_,2.9,m]),t.box(.05,1,1.4,4026246,[_+2.32,1.7,m-1.2]),t.box(.05,1,1.4,4026246,[_+2.32,1.7,m+1.2]),t.box(1,1.85,.8,15265524,[_+.9,.95,m+3.6]),t.box(1,1.85,.8,13115434,[_-.2,.95,m+3.6]);for(let E=0;E<4;E++){const w=-o-6-E*4;t.cone(.3,.75,8,15755802,[-a-1,.4,w]),t.box(.5,.06,.5,1381914,[-a-1,.03,w])}for(const E of[-4,4])t.box(.3,9.8,.3,l,[-a-1.2,4.9,E]);const p=new Oe(t.build(),Zt);p.castShadow=!0,p.receiveShadow=!0,e.add(p),e.add(new Oe(f.build(),Xt({vertexColors:!0})));const v=new Oe(new Bt(12,2),i.night?Xt({map:Pu(i.branch,i.city),color:14212578}):un({map:Pu(i.branch,i.city)}));v.position.set(-a-1.4,8.6,0),v.rotation.y=-Math.PI/2,e.add(v);const y=new Oe(new Bt(4,1.5),un({map:Ev}));y.position.set(a-.12,5.2,0),y.rotation.y=-Math.PI/2,e.add(y);const T=new Oe(new Bt(.9,1.6),i.night?Xt({map:Iu}):un({map:Iu}));if(T.position.set(_+.9,1,m+3.19),T.rotation.y=Math.PI,e.add(T),i.night){const E=[];for(let C=-o+3.75;C<o;C+=7.5)for(const I of[-3,3])E.push(I,r-.7,C);for(const C of[-o-.4,o+.4])for(const I of[-a+1,a-1])E.push(I,r-1.4,C);E.push(_+.9,1.4,m+3.1,_-.2,1.4,m+3.1,-a-1.4,9.8,0);const w=new st;w.setAttribute("position",new je(E,3)),e.add(new Gn(w,Av))}return e}const Av=new Ln({map:Gi,size:7,color:16773324,transparent:!0,depthWrite:!1,blending:Rn}),Ye=5,ec=3.6,Yo=ec*2,Rt=[-5.4,-1.8,1.8,5.4],Lu=8.7,On=-34,Fi=9,Rv=[-2.2,2.2],Cv=900,ps=24,Ti=70,Pv=110,Du=30,Nu=["PineTree_1","PineTree_2","PineTree_3"],jo=["CommonTree_1","CommonTree_2","CommonTree_3","CommonTree_5"],Ko=["CommonTree_Autumn_1","CommonTree_Autumn_3"],Uu=["BirchTree_1","BirchTree_2"],Fu=["Bush_1","Bush_2","BushBerries_1"],da=["a","b","d","f","g","i","k","skyscraper-a"].map(i=>`office-${i}`),Ou=["boat-fishing-small","boat-fishing-small","boat-sail-a","boat-tug-a","boat-tug-c","boat-house-c","buoy-flag"],ku=["a","c","e","h","i","j","o","s"].map(i=>`house-${i}`),Bu=["h","i","k","o","s"].map(i=>`factory-${i}`),pa=["CommonTree_1","CommonTree_2","CommonTree_3"],ma=8,mt={walkIn:12.4,roadIn:14.6,roadOut:20.4,walkOut:22.2,backIn:43,backOut:48},Zo=14,Jo=7,zu=Math.PI/2,Vu=14,on=[-95,-42,-18,-10.5,-8.6,-7.2,7.2,8.6,10.5,18,42,95],Ht=on.length;function Gu(i){const e=Tr(i),t=Array.from({length:512},e);return n=>{const s=Math.floor(n),r=n-s,a=t[(s%512+512)%512],o=t[((s+1)%512+512)%512],l=(1-Math.cos(r*Math.PI))/2;return a+(o-a)*l}}class Iv{constructor(e){ne(this,"n");ne(this,"x");ne(this,"y");ne(this,"z");ne(this,"h");ne(this,"curve");ne(this,"zoneL",[]);ne(this,"zoneR",[]);ne(this,"off");ne(this,"landmarks",[]);ne(this,"trip");ne(this,"night");ne(this,"arriveS");ne(this,"rand");this.stage=e,this.rand=Tr(e.seed),this.trip=e.length,this.night=fs[e.time].night,this.arriveS=this.trip+Pv;const t=Math.ceil((this.trip+Cv)/Ye)+2;this.n=t,this.x=new Float32Array(t),this.y=new Float32Array(t),this.z=new Float32Array(t),this.h=new Float32Array(t),this.curve=new Float32Array(t),this.off=new Float32Array(t*Ht),this.buildCurves(),this.buildZones(),this.buildTerrainOffsets(),this.buildLandmarks()}buildCurves(){const{n:e,rand:t}=this;let n=50,s=0;for(;n<e;){const l=50+Math.floor(t()*70),c=[0,.0016,.0028,.0042];let h=c[Math.floor(t()*c.length)]*this.stage.curvy*(t()<.5?-1:1);Math.sign(h)===Math.sign(s)&&t()<.6&&(h=-h),s=h;for(let u=0;u<l&&n<e;u++,n++){const f=u/l,d=f<.25?f/.25:f>.75?(1-f)/.25:1;this.curve[n]=h*(d*d*(3-2*d))}}let r=0,a=0,o=0;for(let l=0;l<e;l++){const c=l*Ye;this.x[l]=a,this.z[l]=o,this.h[l]=r,this.y[l]=this.stage.hills*(11*Math.sin(c/430+this.stage.seed)+5*Math.sin(c/170+2)-11*Math.sin(this.stage.seed)-5*Math.sin(2)),r+=this.curve[l]*Ye,a+=Math.sin(r)*Ye,o-=Math.cos(r)*Ye}}buildZones(){const{n:e,rand:t}=this,n=Object.entries(this.stage.zones),s=n.reduce((l,[,c])=>l+c,0),r=()=>{let l=t()*s;for(const[c,h]of n)if((l-=h)<0)return c;return n[0][0]};let a=0,o="town";for(;a<e;){const l=60+Math.floor(t()*50);let c;if(a===0)c=this.stage.startZone??n.reduce((h,u)=>u[1]>h[1]?u:h)[0];else if(a*Ye>this.trip-350)c=this.stage.endZone??"town";else{let h=0;do c=r();while(c===o&&n.length>1&&++h<12)}o=c;for(let h=0;h<l&&a<e;h++,a++)this.zoneL[a]=c,this.zoneR[a]=c==="coast"?"forest":c}}buildTerrainOffsets(){const{n:e}=this,t=Gu(11),n=Gu(29),s=new Float32Array(e*Ht),r=(o,l,c)=>{switch(o){case"fields":return[-1,-1.2+l*1.5,l*5];case"forest":return[.8,3+l*6,10+l*18];case"mountain":return[3,10+l*10,34+l*30];case"town":return[-.4,-.4,1+l*4];case"coast":return c?[-2.8,-5.5,-5.5]:[.8,3+l*6,10+l*18]}};for(let o=0;o<e;o++){const l=o*Ye,[c,h,u]=r(this.zoneL[o],t(l/90),!0),[f,d,g]=r(this.zoneR[o],n(l/90),!1),_=[u,h,c,-.15,0,0,0,0,-.15,f,d,g];s.set(_,o*Ht)}const a=6;for(let o=0;o<e;o++)for(let l=0;l<Ht;l++){let c=0,h=0;for(let u=-a;u<=a;u++){const f=o+u;f<0||f>=e||(c+=s[f*Ht+l],h++)}this.off[o*Ht+l]=c/h}for(let o=0;o<e;o++){const l=o*Ye,c=Math.min(...this.yards().map(([u,f])=>l<u?u-l:l>f?l-f:0)),h=Math.max(0,1-c/40);if(h)for(let u=7;u<Ht;u++){const f=u===Ht-1?this.off[o*Ht+u]*.4:-.05;this.off[o*Ht+u]+=(f-this.off[o*Ht+u])*h}}}yards(){return[[Ti-30,Ti+95],[this.trip+10,this.arriveS+30]]}inYard(e,t=0){return this.yards().some(([n,s])=>e>n-t&&e<s+t)}departLat(e){const t=Math.min(1,Math.max(0,(e-(Ti+18))/60));return ps+(Rt[3]-ps)*t*t*(3-2*t)}arriveLat(e){const t=Math.min(1,Math.max(0,(e-(this.trip+18))/60));return Rt[3]+(ps-Rt[3])*t*t*(3-2*t)}buildLandmarks(){const{rand:e}=this,{trip:t,stage:n}=this;for(let r=1060;r<t-300;r+=1e3){const a=Math.max(1,Math.round((t-r)/t*n.km));this.landmarks.push({kind:"sign",s:r,text:[n.to[1],`${a} km`]})}for(const r of[.1,.29,.48,.61,.77,.91])this.landmarks.push({kind:"overpass",s:Math.round(r*t/Ye)*Ye});this.landmarks.push({kind:"finish",s:t}),this.landmarks.push({kind:"depot",s:Ti,text:[n.free?"本社":`${n.from[0]}営業所`,n.from[1]]}),this.landmarks.push({kind:"depot",s:this.arriveS,text:[n.free?"支店":`${n.to[0]}営業所`,n.to[1]]});const s=[["RAMEN","ICHIBAN - 2 km","#c8202a","#fff4d8"],["DEKO PARTS","CROMADOS E LUZES","#f0c23a","#1b1c1f"],["ONSEN","AGUAS TERMAIS","#1f4fa8","#ffffff"],["TRUCK STOP","COMBUSTIVEL 24H","#2e7d4f","#ffffff"],["SUSHI","MARE ALTA","#f3f3ef","#c8202a"]];for(let r=0;r<this.n;r+=1)if(this.zoneL[r]==="fields"&&e()<.02){const a=s[Math.floor(e()*s.length)];this.landmarks.push({kind:"billboard",s:r*Ye,lat:e()<.5||this.inYard(r*Ye,30)?-26:27,text:[a[0],a[1]],colors:[a[2],a[3]]}),r+=40}}idx(e){const t=e/Ye;let n=Math.floor(t);return n<0&&(n=0),n>this.n-2&&(n=this.n-2),[n,t-n]}headingAt(e){const[t,n]=this.idx(e);return this.h[t]+(this.h[t+1]-this.h[t])*n}curveAt(e){const[t]=this.idx(e);return this.curve[t]}slopeAt(e){const[t]=this.idx(e);return(this.y[t+1]-this.y[t])/Ye}pos(e,t,n,s=0){const[r,a]=this.idx(e),o=this.h[r]+(this.h[r+1]-this.h[r])*a,l=this.x[r]+(this.x[r+1]-this.x[r])*a,c=this.y[r]+(this.y[r+1]-this.y[r])*a,h=this.z[r]+(this.z[r+1]-this.z[r])*a;return n.set(l+Math.cos(o)*t,c+s,h+Math.sin(o)*t)}viaductOpen(e){const t=Math.min(this.n-2,Math.max(0,Math.floor(e/Ye)));return this.groundOffset(t,On)<Fi-1.2}groundOffset(e,t){const n=e*Ht;if(t<=on[0])return this.off[n];for(let s=0;s<Ht-1;s++)if(t<=on[s+1]){const r=(t-on[s])/(on[s+1]-on[s]);return this.off[n+s]+(this.off[n+s+1]-this.off[n+s])*r}return this.off[n+Ht-1]}buildChunks(){const e=[];for(let t=0;t<this.n-1;t+=Du){const n=Math.min(t+Du,this.n-1);e.push({group:this.buildChunk(t,n),s0:t*Ye,s1:n*Ye})}return e}stripColor(e,t){const n=t<5,s=n?this.zoneL[e]:this.zoneR[e],r=t===0||t===10,a=t===1||t===9,o=e>>1&1;if(t===5)return o?4935251:4737872;if(t===4||t===6)return 7105899;if(t===3||t===7)return s==="coast"&&n?13351046:8358734;if(s==="coast"&&n)return t===2?o?14206095:13811336:e>>2&1?4029875:4556990;if(t===2||t===8)return s==="mountain"?o?7306578:6846028:o?6067264:5738044;switch(s){case"fields":{if(this.stage.tea)return a||r?e>>2&1?4160049:4620086:5212730;if(a||r){const l=(e>>2)%4;return l===3?7048244:[10273354,9419583,11061079][l]}return 8038458}case"forest":return o?4160053:3896370;case"mountain":return r?o?6713946:6253395:o?5077562:4814135;case"town":return a?o?7840332:7512137:7051848;default:return 6067264}}stripTile(e,t){const n=t<5,s=n?this.zoneL[e]:this.zoneR[e];if(t===5)return Ee.Asphalt;if(t===4||t===6)return Ee.Gravel;if(s==="coast"&&n)return t>=2?Ee.Sand:Ee.Water;if(t===3||t===7||t===2||t===8)return s==="fields"||s==="town"?Ee.Flowers:Ee.Grass;switch(s){case"fields":return Ee.Rows;case"mountain":return t===0||t===10?Ee.Gravel:Ee.Grass;case"town":return Ee.Flowers;default:return Ee.Grass}}streetZone(e,t){if(e<0||e>=this.n)return null;const n=t<0?this.zoneL:this.zoneR,s=n[e];if(t>0&&this.inYard(e*Ye,15)||s!=="town"&&s!=="fields")return null;for(const r of[-4,4]){const a=e+r;if(a>=0&&a<this.n&&n[a]!==s&&n[a]!=="town"&&n[a]!=="fields")return null}return s}poleZone(e,t){if(e<0||e>=this.n)return!1;const n=t<0?this.zoneL[e]:this.zoneR[e];return t>0&&this.inYard(e*Ye,10)?!1:n==="town"||n==="fields"}buildChunk(e,t){const n=new hn,s=new D,r=new me,a=[],o=[],l=[],c=[],h=(G,Z)=>{const x=this.h[G],k=on[Z];return[this.x[G]+Math.cos(x)*k,this.y[G]+this.off[G*Ht+Z],this.z[G]+Math.sin(x)*k]};for(let G=e;G<t;G++)for(let Z=0;Z<Ht-1;Z++){const x=h(G,Z),k=h(G,Z+1),$=h(G+1,Z+1),Y=h(G+1,Z);a.push(...x,...k,...$,...x,...$,...Y),r.setHex(this.stripColor(G,Z));const H=this.stripTile(G,Z);for(let ve=0;ve<6;ve++)o.push(r.r,r.g,r.b),l.push(H);c.push(on[Z],on[Z+1],on[Z+1],on[Z],on[Z+1],on[Z])}const u=new st;u.setAttribute("position",new je(a,3)),u.setAttribute("color",new je(o,3)),u.setAttribute("tile",new je(l,1)),u.setAttribute("lat",new je(c,1)),u.computeVertexNormals(),u.computeBoundingSphere();const f=new Oe(u,Lv);f.receiveShadow=!0,n.add(f);const d=[],g=(G,Z,x,k)=>{const $=this.pos(G,x-k,s,.04).toArray(),Y=this.pos(G,x+k,s,.04).toArray(),H=this.pos(Z,x+k,s,.04).toArray(),ve=this.pos(Z,x-k,s,.04).toArray();d.push(...$,...Y,...H,...$,...H,...ve)};for(let G=e;G<t;G++){const Z=G*Ye,x=Z+Ye;if(g(Z,x,-Yo+.35,.12),g(Z,x,Yo-.35,.12),G%4<2)for(const k of[-ec,0,ec])g(Z,x,k,.13)}const _=[],m=[],p=[],v=[],y=(G,Z,x)=>{const k=Math.min(this.n-2,Math.max(0,Math.floor(G/Ye)));return this.pos(G,Z,s,this.groundOffset(k,Z)+x).toArray()},T=(G,Z,x,k,$,Y,H)=>{r.setHex(H);const ve=Math.max(1,Math.ceil((k-x)/6));for(let he=0;he<ve;he++){const pe=x+(k-x)*he/ve,R=x+(k-x)*(he+1)/ve,b=y(G,pe,$),F=y(G,R,$),te=y(Z,R,$),oe=y(Z,pe,$);_.push(...b,...F,...te,...b,...te,...oe);for(let j=0;j<6;j++)m.push(r.r,r.g,r.b),p.push(Y);v.push(pe,R,R,pe,R,pe)}},E=(G,Z,x,k,$,Y,H,ve)=>G>0?T(Z,x,k,$,Y,H,ve):T(Z,x,-$,-k,Y,H,ve),w=(G,Z,x,k,$)=>{const Y=G*k,H=y(Z,Y-$,.1),ve=y(Z,Y+$,.1),he=y(x,Y+$,.1),pe=y(x,Y-$,.1);d.push(...H,...ve,...he,...H,...he,...pe)};for(let G=e;G<t;G++){const Z=G*Ye,x=Z+Ye;for(const k of[-1,1]){const $=this.streetZone(G,k);$==="town"?(E(k,Z,x,mt.walkIn,mt.roadIn,.12,Ee.Paving,12433580),E(k,Z,x,mt.roadIn,mt.roadOut,.07,Ee.Asphalt,5593181),E(k,Z,x,mt.roadOut,mt.walkOut,.12,Ee.Paving,12433580),E(k,Z,x,mt.backIn-1.2,mt.backIn,.12,Ee.Paving,11775650),E(k,Z,x,mt.backIn,mt.backOut,.07,Ee.Asphalt,5790560),E(k,Z,x,mt.backOut,mt.backOut+1.2,.12,Ee.Paving,11775650),G%2===0&&w(k,Z+.5,x-.5,(mt.roadIn+mt.roadOut)/2,.08),G%Zo===Jo&&(E(k,Z,x,mt.walkOut,mt.backIn-1.2,.075,Ee.Asphalt,5593181),E(k,Z,x,mt.backOut+1.2,82,.075,Ee.Asphalt,5593181))):k>0&&this.inYard(Z)?(E(k,Z,x,Yo,36,.06,Ee.Paving,11118495),G%2===0&&w(k,Z+.5,x-.5,16,.1)):$==="fields"&&(E(k,Z,x,mt.roadIn,mt.roadIn+4,.06,Ee.Gravel,10721924),G%Zo===Jo&&E(k,Z,x,mt.roadIn+4,60,.06,Ee.Dirt,10127980))}}if(_.length){const G=new st;G.setAttribute("position",new je(_,3)),G.setAttribute("color",new je(m,3)),G.setAttribute("tile",new je(p,1)),G.setAttribute("lat",new je(v,1)),G.computeVertexNormals(),G.computeBoundingSphere();const Z=new Oe(G,eo);Z.receiveShadow=!0,n.add(Z)}const C=new st;C.setAttribute("position",new je(d,3)),C.computeBoundingSphere();const I=new Oe(C,Dv);I.receiveShadow=!0,n.add(I);const S=[],M=[],P=new Map,U=(G,Z,x=1)=>{let k=P.get(G);k||P.set(G,k=[]),k.push({m:Z,c:x})},V=G=>_n(G[Math.floor(ee()*G.length)]),X=this.night,L=[],O=[],Q=[],W=new D,ce=(G,Z,x)=>{if(U(G,Z,x),!X)return;G.boundingBox||G.computeBoundingBox();const k=G.boundingBox,$=new D().setFromMatrixColumn(Z,0).length(),Y=(k.max.x-k.min.x)*$,H=(k.max.y-k.min.y)*$,ve=Math.max(1,Math.floor(Y/2.8)),he=Math.max(1,Math.floor(H/3.3)),pe=ee()<.75;for(let R=0;R<he;R++)for(let b=0;b<ve;b++){if(ee()>.42)continue;const F=(b+.5)/ve,te=Math.min(.85,(R+.45)/he);W.set(k.min.x+(k.max.x-k.min.x)*(.12+F*.76),k.min.y+(k.max.y-k.min.y)*te*(he>1?1:.55),k.max.z+.04/$),W.applyMatrix4(Z),O.push(W.x,W.y,W.z),r.setHex(pe?ee()<.8?16761962:16751178:13625087),Q.push(r.r,r.g,r.b)}},le=[],we=[],We=[],qe=[],lt=[],rt=(G,Z)=>G<0&&Math.abs(Z+On)<8,ie=[],re=[],Se=[],Re=new bt;Re.rotation.order="YXZ";const ee=Tr(e*7+3),Ce=(G,Z,x=0,k=1,$=1,Y=1,H=0)=>{const ve=Math.min(this.n-2,Math.max(0,Math.floor(G/Ye)));return this.pos(G,Z,Re.position,this.groundOffset(ve,Z)+H),Re.rotation.set(0,-this.headingAt(G)+x,0),Re.scale.set(k,$,Y),Re.updateMatrix(),Re.matrix.clone()};for(let G=e;G<t;G++){const Z=G*Ye,x=(this.y[G+1]-this.y[G])/Ye;for(const Y of[-1,1])Y>0&&this.inYard(Z)||(this.pos(Z+Ye/2,Y*Lu,Re.position),Re.rotation.set(Math.atan(x),-this.headingAt(Z+Ye/2),0),Re.scale.set(1,1,Ye+.05),Re.updateMatrix(),S.push(Re.matrix.clone()),M.push(Ce(Z,Y*Lu)));if(this.viaductOpen(Z)){this.pos(Z+Ye/2,On,Re.position,Fi),Re.rotation.set(Math.atan(x),-this.headingAt(Z+Ye/2),0),Re.scale.set(1,1,Ye+.05),Re.updateMatrix(),we.push(Re.matrix.clone());const Y=this.groundOffset(G,On);G%4===0&&Y<Fi-1.5&&We.push(Ce(Z,On,0,1,Fi-Y-.4,1)),G%10===5&&qe.push(Ce(Z,On,0,1,1,1,Fi-this.groundOffset(G,On)))}G>0&&this.viaductOpen(Z)!==this.viaductOpen(Z-Ye)&&lt.push(Ce(Z,On,0,1,1,1,Fi-this.groundOffset(G,On)-1));const k=this.zoneL[G],$=this.zoneR[G];for(const Y of[-1,1]){if(Y>0&&this.inYard(Z,8))continue;const H=Y<0?k:$;if(H==="coast"&&Y<0){if(ee()<.12){const J=2.4+ee()*.8;U(V(["PalmTree_1","PalmTree_2"]),Ce(Z,-(12.5+ee()*4.5),ee()*6,J,J,J))}if(ee()<.045){const J=Ou[Math.floor(ee()*Ou.length)],ae=2.1+ee()*.4;U(_n(J),Ce(Z+ee()*Ye,-(44+ee()*46),ee()*6,ae,ae,ae,-.4))}else ee()<.006&&U(_n("ship-cargo-a"),Ce(Z,-(85+ee()*8),Math.PI/2+(ee()-.5)*.3,4,4,4,-.6));continue}const he=H==="fields"||H==="town"?4:H==="forest"?3:2;for(let J=0;J<he;J++){const ae=.7+ee()*.6,Me=this.streetZone(G,Y)?2.8:22;re.push(Ce(Z+ee()*Ye,Y*(9.4+ee()*Me),ee()*6,ae,ae*(.8+ee()*.4),ae))}let R=Math.floor((H==="forest"?1.5:H==="mountain"?1.1:.3)+ee());for(;R-- >0;){const J=13+ee()*80,ae=Y*J;if(rt(Y,J))continue;const Me=this.streetZone(G,Y);if(Me==="town"&&J<64||Me==="fields"&&J<30)continue;const ke=.85+ee()*.25,ye=Z+ee()*Ye;if(J>42){const ue=H==="fields"||H==="town"?ee()<.7?du:_b:ee()<.65?gb:du,se=.8+ee()*.6;U(ue,Ce(ye,ae,ee()*6,se,se*(.9+ee()*.3),se),ke);continue}const Ue=ee();let N;const _e=this.stage.season==="autumn";H==="forest"?N=Ue<.45?V(Nu):Ue<(_e?.55:.9)?V(jo):V(Ko):H==="mountain"?N=Ue<.6?V(Nu):Ue<(_e?.68:.88)?V(Uu):V(Ko):N=Ue<.3?V(jo):Ue<.5?_u(pa[Math.floor(ee()*pa.length)]):Ue<.85?V(Fu):V(Uu);const fe=Fu.some(ue=>_n(ue)===N)?1.6+ee()*.8:2.6+ee()*.9;U(N,Ce(ye,ae,ee()*6,fe,fe*(.9+ee()*.25),fe),ke)}if(H==="mountain"&&ee()<.08){const J=3+ee()*4;U(_n("Rock_Moss_2"),Ce(Z,Y*(11.5+ee()*6),ee()*6,J,J*.8,J))}if(H==="coast"&&Y>0&&ee()<.04&&U(_n("Rock_Moss_2"),Ce(Z,Y*(11.5+ee()*4),ee()*6,3,2.4,3)),this.poleZone(G,Y)&&G%ma===0&&(le.push(Ce(Z,Y*Vu)),this.poleZone(G+ma,Y)&&this.addWires(ie,G,Y)),H==="town"&&G%7===3){const J=Ce(Z,Y*9.7,Y>0?zu:-zu,12,12,12);if(U(_n("light-curved"),J),X){const ae=Ov().clone().applyMatrix4(J);L.push(ae.x,ae.y-.15,ae.z)}}const b=this.stage.season;if((H==="town"||H==="fields")&&ee()<(b==="spring"?.16:.07)){const J=2.3+ee()*.7,ae=this.streetZone(G,Y)?10.8+ee()*1.2:11.5+ee()*4,Me=b==="autumn"?V(Ko):b==="spring"||ee()<.4?_u(pa[Math.floor(ee()*pa.length)]):V(jo);U(Me,Ce(Z+ee()*Ye,Y*ae,ee()*6,J,J,J))}const F=Y>0?-Math.PI/2:Math.PI/2,te=this.streetZone(G,Y),oe=Math.abs(G%Zo-Jo)<=1,j=()=>.94+ee()*.1,Pe=()=>vu[Math.floor(ee()*vu.length)],xe=()=>Mu[Math.floor(ee()*Mu.length)],Ne=J=>{if(ee()<.5){const ae=ku[Math.floor(ee()*ku.length)],Me=6.2+ee()*.5;ce(Js(ae,Pe(),xe()),Ce(Z,Y*(J+3.5),F,Me,Me,Me),j())}else ce(xu[Math.floor(ee()*xu.length)],Ce(Z,Y*(J+4.8),F,1,1,1),j())},De=J=>{for(const ae of[-3.3,3.3])Se.push(Ce(Z+ae,Y*J,0,1,1,3.4))};if(te==="town"&&G%2===0&&!oe){De(mt.walkOut+.3),Ne(mt.walkOut+1);const J=ee();if(J<.2){const ae=da[Math.floor(ee()*da.length)],Me=9+ee()*1.5;ce(Js(ae,Pe(),xe()),Ce(Z,Y*(mt.backOut+1.4+5.5),F,Me,Me,Me),j())}else if(J<.3){const ae=Bu[Math.floor(ee()*Bu.length)],Me=9+ee()*1.5;ce(Js(ae,Pe(),xe()),Ce(Z,Y*(mt.backOut+1.4+6.5),F,Me,Me,Me),j())}else J<.92&&(De(mt.backOut+1.5),Ne(mt.backOut+2.2));if(ee()<.12){const ae=da[Math.floor(ee()*da.length)],Me=10+ee()*2;ce(Js(ae,Pe(),xe()),Ce(Z,Y*(70+ee()*12),F,Me,Me,Me),j())}}else te==="fields"&&G%6===0&&!oe&&ee()<.4&&(Ne(mt.roadIn+4.8),ee()<.35&&ce(Js("factory-k",Pe(),xe()),Ce(Z+9,Y*(mt.roadIn+12),F,7,7,7),j()))}}const ht=(G,Z,x,k=!0)=>{if(!x.length)return;const $=new ya(G,Z,x.length);x.forEach((Y,H)=>$.setMatrixAt(H,Y)),$.computeBoundingSphere(),$.castShadow=k,$.receiveShadow=!0,n.add($)};ht(vb,Zt,S,!1),ht(Mb,Zt,M,!1),ht(bb,Zt,le),ht(tv,Zt,we),ht(nv,Zt,We),ht(iv,Zt,qe),ht(sv,Zt,lt),ht(rv,Zt,Se);for(const[G,Z]of P){const x=new ya(G,G.userData.imported?kv:Zt,Z.length);Z.forEach((k,$)=>{x.setMatrixAt($,k.m),x.setColorAt($,r.setRGB(k.c,k.c,k.c))}),x.computeBoundingSphere(),x.castShadow=!0,x.receiveShadow=!0,n.add(x)}if(re.length){const G=new ya(Eb,Tb,re.length);re.forEach((Z,x)=>G.setMatrixAt(x,Z)),G.computeBoundingSphere(),G.receiveShadow=!0,n.add(G)}if(ie.length){const G=new st;G.setAttribute("position",new je(ie,3)),G.computeBoundingSphere(),n.add(new gf(G,Nv))}if(L.length){const G=new st;G.setAttribute("position",new je(L,3)),n.add(new Gn(G,Uv))}if(O.length){const G=new st;G.setAttribute("position",new je(O,3)),G.setAttribute("color",new je(Q,3)),n.add(new Gn(G,Fv))}for(const G of this.landmarks)G.s<e*Ye||G.s>=t*Ye||n.add(this.buildLandmark(G));return n}addWires(e,t,n){const s=new D,r=t+ma,a=n*Vu,o=this.groundOffset(t,a),l=this.groundOffset(Math.min(this.n-2,r),a),c=6;for(const[h,u]of[[-1.1,8.95],[1.1,8.95],[.7,8.15]]){let f=null;for(let d=0;d<=c;d++){const g=d/c,_=(t+g*ma)*Ye,m=Math.sin(g*Math.PI)*.9,p=this.pos(_,a+h,s,o+(l-o)*g+u-m).toArray();f&&e.push(...f,...p),f=p}}}buildLandmark(e){const t=new hn;this.pos(e.s,0,t.position),t.rotation.y=-this.headingAt(e.s);const n=10987683,s=new Bv(t);switch(e.kind){case"sign":case"finish":{for(const l of[-9.6,9.6])s.box(.35,7.8,.35,9145994,l,3.9,0);s.box(19.6,.4,.4,9145994,0,7.6,0);const r=e.kind==="finish"?[this.stage.to[1],this.stage.free?"FIM DA VIAGEM":"FIM DA ETAPA"]:e.text,a=yb(r,e.kind==="finish"?"#c8202a":"#1f6f43"),o=new Oe(new Bt(9,3.4),this.night?new kt({map:a,color:12107976}):un({map:a}));o.position.set(e.kind==="finish"?0:3.4,6.4,.25),t.add(o);break}case"overpass":{s.box(70,1.3,9,n,0,7.8,0,Ee.Concrete),s.box(70,.9,.3,12829887,0,8.9,4.4,Ee.Concrete),s.box(70,.9,.3,12829887,0,8.9,-4.4,Ee.Concrete),s.box(70,.25,9.05,9277065,0,7.15,0,Ee.Concrete);for(const r of[-11,11])s.box(1.4,7.2,1.4,10000788,r,3.6,0,Ee.Concrete);break}case"depot":{const r=wv({branch:e.text[0],city:e.text[1],night:this.night});r.position.x=ps,t.add(r);break}case"billboard":{const r=e.lat??24,a=Math.floor(e.s/Ye),o=this.groundOffset(a,r);for(const c of[-3,3])s.box(.35,9,.35,7040618,r+c,o+4.5,0);const l=new Oe(new Bt(10,4.2),this.night?new kt({map:mu(e.text[0],e.text[1],e.colors[0],e.colors[1])}):un({map:mu(e.text[0],e.text[1],e.colors[0],e.colors[1])}));l.position.set(r,o+8,.2),l.rotation.y=r>0?-.35:.35,t.add(l);break}}return s.flush(),t}}const Lv=Nf(),eo=Nf();eo.polygonOffset=!0;eo.polygonOffsetFactor=-1;eo.polygonOffsetUnits=-1;const Dv=un({color:15329762,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Nv=new bc({color:2828840}),Uv=new Ln({map:Gi,size:5,color:16765834,transparent:!0,depthWrite:!1,blending:Rn}),Fv=new Ln({size:.95,vertexColors:!0});let xa=null;function Ov(){if(xa)return xa;const i=_n("light-curved");i.boundingBox||i.computeBoundingBox();const e=i.boundingBox;return xa=new D((e.min.x+e.max.x)/2,e.max.y-(e.max.y-e.min.y)*.06,e.max.z-(e.max.z-e.min.z)*.12),xa}const kv=Uf({side:ln});class Bv{constructor(e){ne(this,"b",new it);this.parent=e}box(e,t,n,s,r,a,o,l=-1){this.b.tile(l).box(e,t,n,s,[r,a,o])}flush(){if(this.b.empty)return;const e=new Oe(this.b.build(),Zt);e.castShadow=!0,e.receiveShadow=!0,this.parent.add(e)}}const Hu="0.14 · peças",zv=bv(),Vv='<svg viewBox="0 0 40 22" width="34" height="19"><rect x="1" y="3" width="25" height="13" rx="1.5" fill="#d9dee5" stroke="#15161a" stroke-width="1.6"/><rect x="4" y="5.5" width="19" height="8" fill="#c8202a"/><circle cx="13.5" cy="9.5" r="3" fill="#ffd23f"/><path d="M26 6h7l5 5v5H26z" fill="#f4f3ee" stroke="#15161a" stroke-width="1.6"/><path d="M29 8h3.5l3 3H29z" fill="#3d6f86"/><circle cx="8" cy="17.5" r="3" fill="#15161a"/><circle cx="20" cy="17.5" r="3" fill="#15161a"/><circle cx="33" cy="17.5" r="3" fill="#15161a"/><g fill="#ffd23f"><circle cx="4" cy="2" r="1"/><circle cx="9" cy="2" r="1"/><circle cx="14" cy="2" r="1"/><circle cx="19" cy="2" r="1"/><circle cx="24" cy="2" r="1"/></g></svg>',Ba=120,Jf=-135,Qf=270;function Gv(){const i=[];for(let e=0;e<=Ba;e+=5){const t=(-225+e/Ba*Qf)*Math.PI/180,n=e%20===0,s=n?38:42,r=e>=100?"#ff4a3d":"#f4efe0";i.push(`<line x1="${60+Math.cos(t)*s}" y1="${60+Math.sin(t)*s}" x2="${60+Math.cos(t)*47}" y2="${60+Math.sin(t)*47}" stroke="${r}" stroke-width="${n?2.6:1.2}"/>`),n&&i.push(`<text x="${60+Math.cos(t)*29}" y="${60+Math.sin(t)*29+3.5}" fill="${r}" font-size="10" text-anchor="middle">${e}</text>`)}return`<svg viewBox="0 0 120 120">
    <defs>
      <linearGradient id="chr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#9aa3ad"/><stop offset=".55" stop-color="#5d6670"/><stop offset="1" stop-color="#e9edf1"/></linearGradient>
      <radialGradient id="face" cx=".5" cy=".4" r=".65"><stop offset="0" stop-color="#2a2730"/><stop offset="1" stop-color="#0c0b0f"/></radialGradient>
    </defs>
    <circle cx="60" cy="60" r="58" fill="url(#chr)" stroke="#15161a" stroke-width="3"/>
    <circle cx="60" cy="60" r="51" fill="url(#face)"/>
    <path d="M ${60+Math.cos(15*Math.PI/180)*47} ${60+Math.sin(15*Math.PI/180)*47} A 47 47 0 0 0 ${60+Math.cos(-15*Math.PI/180)*47} ${60+Math.sin(-15*Math.PI/180)*47}" stroke="#c8202a" stroke-width="5" fill="none" opacity=".55"/>
    ${i.join("")}
    <text x="60" y="44" fill="#f2c94c" font-size="8" text-anchor="middle" class="jp">速度</text>
    <g class="needle" transform="rotate(${Jf} 60 60)"><path d="M58.4 62 L60 14 L61.6 62 Z" fill="#ff3b2e" stroke="#7a0d0d" stroke-width=".6"/></g>
    <circle cx="60" cy="60" r="7" fill="url(#chr)" stroke="#15161a" stroke-width="1.5"/>
    <rect x="38" y="76" width="44" height="20" rx="4" fill="#120f0a" stroke="#f2c94c" stroke-width="1"/>
    <text x="60" y="91.5" fill="#ffcf4a" font-size="15" text-anchor="middle" class="num">0</text>
    <text x="60" y="106" fill="#f4efe0" font-size="7" text-anchor="middle">km/h</text>
  </svg>`}const ds=[{id:"chase",label:"ATRÁS"},{id:"far",label:"LONGE"},{id:"aerial",label:"AÉREA"},{id:"side",label:"LATERAL"},{id:"front",label:"FRENTE"},{id:"orbit",label:"CINEMA"},{id:"cab",label:"PARA-CHOQUE"}];function Hv(){try{const i=Number(localStorage.getItem("dekotora-cam"));return Number.isInteger(i)&&i>=0&&i<ds.length?i:0}catch{return 0}}const tr=[19.5,25,30.5],Wv=3.2,Xv=7,$v=.6,Wu=.55,nr=11.2,qv=2.5,Yv=8,jv=120,Kv=7,Qo=600,el="dekotora-wallet",tl="dekotora-stage",Xu=24;function at(i,e,t,n=""){const s=document.createElement(i);return s.className=e,n&&(s.innerHTML=n),t.appendChild(s),s}const Nt=i=>`¥${Math.round(i).toLocaleString("pt-BR")}`,Zv=new Ln({map:Gi,size:1.1,color:16722458,transparent:!0,depthWrite:!1,blending:Rn});function $u(i){i.traverse(e=>{const t=e;if(t.isInstancedMesh){t.dispose();return}const n=e;if(n.isMesh||e.isPoints||e.isLineSegments){n.geometry.dispose();const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s){const a=r;a.map instanceof Mc&&!a.map.userData.shared&&a.map.dispose()}}})}const ur=class ur{constructor(e){ne(this,"root");ne(this,"renderer");ne(this,"scene",new Mr);ne(this,"camera",new Wt(70,9/16,.5,2200));ne(this,"sun");ne(this,"sunOffset",new D(-.5,1,.42).normalize().multiplyScalar(140));ne(this,"hemi");ne(this,"headlight");ne(this,"stageIdx",0);ne(this,"mode","career");ne(this,"free",Mv());ne(this,"loadedKey","");ne(this,"screenId","");ne(this,"screenToken",0);ne(this,"maxStreak",0);ne(this,"tripTime",0);ne(this,"stage",Ut[0]);ne(this,"palette",fs.day);ne(this,"unlocked",mv());ne(this,"best",gv());ne(this,"track");ne(this,"chunks",[]);ne(this,"sky",null);ne(this,"envTex",null);ne(this,"truck");ne(this,"garage",Rb());ne(this,"shopSlot","cab");ne(this,"trying",null);ne(this,"cars",[]);ne(this,"trains",[]);ne(this,"hudEl");ne(this,"muteBtn");ne(this,"retroBtn");ne(this,"retro",new fv);ne(this,"retroOn",dv());ne(this,"toggleRetro",()=>{});ne(this,"toggleMute",()=>{});ne(this,"sfx",new av);ne(this,"rand",Math.random);ne(this,"state","title");ne(this,"s",40);ne(this,"lane",1);ne(this,"lat",Rt[1]);ne(this,"laneFrom",Rt[1]);ne(this,"laneT",1);ne(this,"bounce",0);ne(this,"bumpDir",1);ne(this,"latVel",0);ne(this,"phase","depart");ne(this,"gear",1);ne(this,"speed",0);ne(this,"earnedOvertakes",0);ne(this,"overtakes",0);ne(this,"streak",0);ne(this,"streakTimer",0);ne(this,"bumps",0);ne(this,"wallet",0);ne(this,"shake",0);ne(this,"braking",0);ne(this,"time",0);ne(this,"camLat",Rt[1]);ne(this,"camMode",Hv());ne(this,"camPrev",0);ne(this,"camBlend",1);ne(this,"camPose",{pos:new D,look:new D,fov:60});ne(this,"camPose2",{pos:new D,look:new D,fov:60});ne(this,"touch",null);ne(this,"hud");ne(this,"v1",new D);ne(this,"v2",new D);ne(this,"needle");ne(this,"routeFill");ne(this,"shopAngle",.4);ne(this,"shopDist",0);ne(this,"shopLook",new D);ne(this,"workshop",null);ne(this,"preShopFov",0);ne(this,"songTimer",0);ne(this,"lastHud","");this.root=e,nt.enabled=!1,this.renderer=new x_({antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=qt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=sc,this.renderer.domElement.className="game-canvas",e.appendChild(this.renderer.domElement),this.scene.background=new me,this.scene.fog=new Wa(16777215,90,480),this.hemi=new Sf(14084351,6978124,1.55),this.scene.add(this.hemi),this.headlight=new wc(16773848,140,110,.38,.5,1),this.scene.add(this.headlight,this.headlight.target),this.sun=new Tf(16773330,2.9),this.sun.castShadow=!0;const t=this.sun.shadow.camera;t.left=-60,t.right=60,t.top=60,t.bottom=-60,t.near=10,t.far=320,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.scene.add(this.sun,this.sun.target),this.setTruck(this.garage.look);try{this.stageIdx=Math.min(this.unlocked-1,Math.max(0,Number(localStorage.getItem(tl))||0))}catch{this.stageIdx=0}this.loadStage(Ut[this.stageIdx],`c${this.stageIdx}`);for(let r=0;r<Xu;r++)this.cars.push(this.spawnCar(null));this.trains=[Tu("bullet",1,1),Tu("local",-1,0)],this.trains[0].wait=4,this.trains[1].wait=12;for(const r of this.trains)for(const a of r.cars)this.scene.add(a);this.placeInitialTraffic();try{this.wallet=Number(localStorage.getItem(el))||0}catch{this.wallet=0}this.sfx.init(),this.sfx.onTrack=r=>this.showSong(r),this.buildHud(),this.bindInput(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.showPress(),pd(()=>this.renderInstall());let n=performance.now();const s=r=>{const a=Math.min(.1,(r-n)/1e3);n=r;let o=a;for(;o>0;){const l=Math.min(o,.03333333333333333);this.update(l),o-=l}this.render(a),requestAnimationFrame(s)};requestAnimationFrame(s)}makeEnvironment(e){const t=new Mr,n=new Ss(10,32,16),s=n.getAttribute("position"),r=new Float32Array(s.count*3),a=new me(e.env[0]),o=new me(e.env[1]),l=new me(e.env[2]),c=new me;for(let d=0;d<s.count;d++){const g=s.getY(d)/10;g>0?c.copy(o).lerp(a,Math.min(1,g*1.6)):c.copy(o).lerp(l,Math.min(1,-g*2.5)),r.set([c.r,c.g,c.b],d*3)}n.setAttribute("color",new Mt(r,3)),t.add(new Oe(n,new kt({vertexColors:!0,side:Ft})));const h=new Oe(new Ss(e.night?.5:1.2,12,8),new kt({color:e.night?10135752:16777215}));h.position.set(-4.5,7,3.5),t.add(h);const u=new Ia(this.renderer),f=u.fromScene(t,.02).texture;return u.dispose(),f}loadStage(e,t){var r;this.loadedKey=t,this.stage=e,this.palette=fs[this.stage.time];const n=this.palette;for(const a of this.chunks)this.scene.remove(a.group),$u(a.group);this.sky&&(this.scene.remove(this.sky),$u(this.sky)),this.track=new Iv(this.stage),this.chunks=this.track.buildChunks();for(const a of this.chunks)this.scene.add(a.group);this.sky=ab(n,this.stage.time==="day"||this.stage.time==="morning"?.9:.35),this.scene.add(this.sky),this.scene.background.setHex(n.haze);const s=this.scene.fog;s.color.setHex(n.haze),s.near=n.fogNear,s.far=n.fogFar,this.hemi.color.setHex(n.hemiSky),this.hemi.groundColor.setHex(n.hemiGround),this.hemi.intensity=n.hemi,this.sun.color.setHex(n.sun),this.sun.intensity=n.sunPower,this.sunOffset.set(n.sunDir[0],Math.max(.55,n.sunDir[1]),n.sunDir[2]).normalize().multiplyScalar(140),this.headlight.visible=n.night,(r=this.envTex)==null||r.dispose(),this.envTex=this.makeEnvironment(n),$o(this.envTex);for(const a of this.cars)a.tail.visible=n.night;this.s=Ti,this.lat=this.camLat=ps,this.phase="depart"}resize(){const e=this.root.clientWidth||window.innerWidth,t=this.root.clientHeight||window.innerHeight,n=Math.min(window.devicePixelRatio||1,Math.max(.3,440/Math.min(e,t)));this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.retro.setSize(e,t),this.camera.aspect=e/t,this.camera.fov=e/t<1?72:54,this.camera.updateProjectionMatrix()}buildHud(){const e=at("div","hud",this.root);this.hudEl=e;const t=at("div","hud-top",e),n=at("div","plate fare",t);at("span","plate-tag",n,"運賃");const s=at("div","score",n,"¥0"),r=at("div","best",n),a=at("div","plate gearbox",t);at("span","plate-tag",a,"変速");const o=at("div","gear-row",a),l=[0,1,2].map(X=>at("span","gear",o,String(X+1)));at("div","gear-label",a,"MARCHA");const c=at("div","hud-route",e),h=at("div","bar",c),u=at("div","fill",h);for(const[X,L,O]of zv){const Q=at("div","station",h);Q.style.left=`${X*100}%`,at("span","jp",Q,L),at("span","pt",Q,O)}const f=at("div","marker",h);f.innerHTML=Vv;const d=at("div","hud-radio",e);d.addEventListener("pointerdown",X=>{X.stopPropagation(),this.sfx.unlock(),this.sfx.nextTrack()});const g=at("div","hud-streak",e),_=at("div","hud-bottom",e),m=at("div","gauge",_);m.innerHTML=Gv();const p=m.querySelector(".needle"),v=m.querySelector(".num"),y=at("div","hud-km",_),T=at("div","hud-btns",_),E=at("button","round-btn cam",T);E.innerHTML='<span class="jp">カメラ</span><span>CÂMERA</span>',E.addEventListener("pointerdown",X=>{X.stopPropagation(),this.cycleCamera()});const w=at("button","round-btn horn",T);w.innerHTML='<span class="jp">警笛</span><span>BUZINA</span>',w.addEventListener("pointerdown",X=>{X.stopPropagation(),this.sfx.horn()}),this.needle=p,this.routeFill=u;const C=at("div","popups",e),I=at("button","mute menu",this.root);this.muteBtn=I;const S=()=>{I.textContent=this.sfx.muted?"SOM: NÃO":"SOM: SIM",I.classList.toggle("off",this.sfx.muted)};S(),this.toggleMute=()=>{this.sfx.unlock(),this.sfx.setMuted(!this.sfx.muted),S()},I.addEventListener("pointerdown",X=>{X.stopPropagation(),this.toggleMute()});const M=at("button","mute retro menu",this.root);this.retroBtn=M;const P=()=>{M.textContent=this.retroOn?"FILTRO PS1: SIM":"FILTRO PS1: NÃO",M.classList.toggle("off",!this.retroOn)};P(),this.toggleRetro=()=>{this.retroOn=!this.retroOn,pv(this.retroOn),P()},M.addEventListener("pointerdown",X=>{X.stopPropagation(),this.toggleRetro()});const U=at("div","overlay",this.root),V=at("div","overlay-body",U);this.hud={money:s,wallet:r,gears:l,streak:g,speed:v,km:y,marker:f,radio:d,popups:C,overlay:U,overlayBody:V}}bindInput(){const e=this.root;e.addEventListener("pointerdown",t=>{if(this.state==="title"&&this.screenId==="press"){this.sfx.unlock(),this.showMain();return}this.state==="play"&&(this.touch={x:t.clientX,y:t.clientY,id:t.pointerId})}),e.addEventListener("pointerup",t=>{const n=this.touch;if(this.touch=null,!n||n.id!==t.pointerId||this.state!=="play")return;const s=t.clientX-n.x,r=t.clientY-n.y;Math.abs(r)>40&&Math.abs(r)>Math.abs(s)*1.3?this.shiftGear(r<0?1:-1):Math.abs(s)>30?this.changeLane(s>0?1:-1):this.changeLane(t.clientX<e.clientWidth/2?-1:1)}),e.addEventListener("pointercancel",()=>this.touch=null),window.addEventListener("keydown",t=>{if(!t.repeat){if((t.key==="f"||t.key==="F")&&this.toggleRetro(),this.state!=="play"){this.screenId==="press"&&(t.key===" "||t.key==="Enter")?this.showMain():this.screenId==="shop"&&t.key!=="Escape"&&t.key!=="Backspace"?this.shopKey(t.key):(t.key==="Escape"||t.key==="Backspace")&&(this.screenId==="howto"?this.showOptions():this.screenId==="shop"?this.leaveShop():["career","free","options"].includes(this.screenId)?this.showMain():this.screenId==="main"&&this.showPress());return}(t.key==="ArrowLeft"||t.key==="a")&&this.changeLane(-1),(t.key==="ArrowRight"||t.key==="d")&&this.changeLane(1),(t.key==="ArrowUp"||t.key==="w")&&this.shiftGear(1),(t.key==="ArrowDown"||t.key==="s")&&this.shiftGear(-1),(t.key==="h"||t.key==="H")&&this.sfx.horn(),(t.key==="r"||t.key==="R")&&this.sfx.nextTrack(),(t.key==="c"||t.key==="C")&&this.cycleCamera()}})}screen(e,t,n,s={},r=!0){const a=this.hud.overlayBody,o=this.hud.overlay,l=++this.screenToken,c=o.classList.contains("show")&&!o.classList.contains("closing")&&a.childElementCount>0,h=()=>{l===this.screenToken&&(this.screenId=e,o.className=`overlay show ${t}`,a.classList.remove("leaving","entering"),a.innerHTML=n,this.menuButtons(s),r&&(a.offsetWidth,a.classList.add("entering")),this.renderInstall())};c&&r?(a.classList.add("leaving"),setTimeout(h,170)):h()}menuButtons(e){this.hud.overlayBody.querySelectorAll("[data-a]").forEach(t=>{t.addEventListener("pointerdown",n=>n.stopPropagation()),t.addEventListener("click",()=>{var n;this.hud.overlayBody.classList.contains("leaving")||(this.sfx.unlock(),this.sfx.click(),(n=e[t.dataset.a])==null||n.call(e))})})}toMenus(){this.state="title",this.sfx.menuMusic(),this.muteBtn.classList.add("menu"),this.retroBtn.classList.add("menu"),this.hudEl.classList.add("hidden")}showPress(){this.toMenus(),this.screen("press","title press",`<div class="press-logo">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
        <div class="subtitle">ROTA LENDÁRIA</div>
      </div>
      <div class="press-foot">
        <div class="cta">TOQUE PARA COMEÇAR</div>
        <div class="install-slot"></div>
        <div class="version">v${Hu}</div>
      </div>`)}showMain(){this.toMenus();const e=this.best.filter(n=>n>0).length,t=Ut[this.stageIdx];this.screen("main","title main",`<div class="title-top">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
      </div>
      <div class="title-menu">
        <button class="menu-btn mode career" data-a="career">
          <span class="mb-icon">🚚</span>
          <span class="mb-text"><span class="mb-main">CARREIRA</span>
          <span class="mb-sub">${e?`${e} de ${Ut.length} etapas · ${t.from[1]} → ${t.to[1]}`:`Tóquio → Osaka em ${Ut.length} etapas`}</span></span>
          <span class="mb-jp">経歴</span>
        </button>
        <button class="menu-btn mode free" data-a="free">
          <span class="mb-icon">🛣️</span>
          <span class="mb-text"><span class="mb-main">MODO LIVRE</span>
          <span class="mb-sub">Escolha paisagem, horário e trânsito</span></span>
          <span class="mb-jp">自由</span>
        </button>
        <button class="menu-btn mode shop" data-a="shop">
          <span class="mb-icon">🔧</span>
          <span class="mb-text"><span class="mb-main">OFICINA</span>
          <span class="mb-sub">Enfeite o caminhão · estilo +${ua(this.garage.look)}% no frete</span></span>
          <span class="mb-jp">整備</span>
        </button>
        <button class="menu-btn" data-a="opt"><span class="mb-main">OPÇÕES</span><span class="mb-jp">設定</span></button>
        <div class="title-foot">
          <span class="wallet-chip"><span class="jp">財布</span> ${Nt(this.wallet)}</span>
          <span class="version">v${Hu}</span>
        </div>
      </div>`,{career:()=>this.showCareer(),free:()=>this.showFree(),shop:()=>this.showShop(),opt:()=>this.showOptions()})}showCareer(){this.toMenus();const e=Ut[this.stageIdx],t=this.unlocked===1&&!(this.best[0]>0),n=Ut.map((r,a)=>{const o=fs[r.time],l=a>=this.unlocked,c=(this.best[a]??0)>0;return`<button class="stage-card t-${o.id}${l?" locked":""}${a===this.stageIdx?" current":""}" data-a="s${a}">
        <span class="st-num">${a+1}</span>
        <span class="st-body">
          <span class="st-route"><span class="jp">${r.from[0]}</span> → <span class="jp">${r.to[0]}</span></span>
          <span class="st-names">${r.from[1]} → ${r.to[1]} · ${r.km} km</span>
          <span class="st-title">${r.title}</span>
          <span class="st-meta">${o.icon} ${o.label} · frete ${Nt(r.pay)}${c?` · recorde ${Nt(this.best[a])}`:""}</span>
        </span>
        <span class="st-state">${l?"🔒":c?"✔":"▶"}</span>
      </button>`}).join(""),s={go:()=>this.playCareer(this.stageIdx),back:()=>this.showMain()};Ut.forEach((r,a)=>{s[`s${a}`]=()=>a<this.unlocked?this.playCareer(a):this.popup("TERMINE A ETAPA ANTERIOR","crash")}),this.screen("career","title map",`<div class="map-head">
        <div class="map-title"><span class="jp">経歴</span> CARREIRA</div>
        <div class="map-sub">Tóquio → Osaka · carteira ${Nt(this.wallet)}</div>
      </div>
      <button class="menu-btn primary" data-a="go">
        <span class="mb-main">▶ ${t?"COMEÇAR":"CONTINUAR"}</span>
        <span class="mb-sub">Etapa ${this.stageIdx+1} · ${e.from[1]} → ${e.to[1]}</span>
      </button>
      <div class="stage-list">${n}</div>
      <button class="menu-btn back" data-a="back"><span class="mb-main">◀ VOLTAR</span></button>`,s),setTimeout(()=>{var r;return(r=this.hud.overlayBody.querySelector(`.stage-card[data-a="s${this.stageIdx}"]`))==null?void 0:r.scrollIntoView({block:"nearest"})},200)}showFree(e=!0){this.toMenus();const t=this.free,n=fs[Fa[t.time]],s=(a,o,l)=>`<button class="opt-row cyc" data-a="${a}"><span>${o}</span><b><i>◀</i> ${l} <i>▶</i></b></button>`,r=(a,o)=>()=>{t[a]=(t[a]+1)%o,yv(t),this.showFree(!1)};this.screen("free","title sub",`<div class="panel wide">
        <div class="panel-title"><span class="jp">自由</span> MODO LIVRE</div>
        <div class="panel-sub">Sem frete nem pressa: só a estrada. Toque para trocar.</div>
        ${s("land","Paisagem",zi[t.land].label)}
        ${s("time","Horário",`${n.icon} ${n.label}`)}
        ${s("season","Estação",hr[t.season].label)}
        ${s("traffic","Trânsito",Oa[t.traffic].label)}
        ${s("length","Distância",`${ka[t.length]/1e3} km`)}
        <button class="menu-btn primary" data-a="go"><span class="mb-main">▶ PARTIR</span></button>
        <button class="menu-btn back" data-a="back"><span class="mb-main">◀ VOLTAR</span></button>
      </div>`,{land:r("land",zi.length),time:r("time",Fa.length),season:r("season",hr.length),traffic:r("traffic",Oa.length),length:r("length",ka.length),go:()=>this.playFree(),back:()=>this.showMain()},e)}shopFit(){return this.trying??this.garage.look[this.shopSlot]}showShop(e=!0){const t=Da[this.shopSlot];this.screenId!=="shop"&&(this.preShopFov=this.camera.fov,this.shopAngle=ur.SHOP_VIEW[this.shopSlot].a+.9,this.shopDist=0,this.shopLook.set(0,0,0)),this.workshop??(this.workshop=new Pc),$o(this.workshop.environment(this.renderer)),this.toMenus();const n=xi.find(T=>T.id===t.area),s=xi.indexOf(n),r=ha(t.area),a=r.indexOf(t),o=this.garage.look[this.shopSlot],l=this.shopFit(),c=Er(this.shopSlot,l.s),h=t.shapes.indexOf(c),u=this.garage.owned.includes(c.id),f=ua(this.garage.look),d=As[t.palette],g=u?o.s===l.s?'<span class="sh-tag on">INSTALADO</span>':'<span class="sh-tag">✔ SEU</span>':`<span class="sh-price${c.price>this.wallet?" dear":""}">${Nt(c.price)}</span>`,_=t.palette==="none"?"":`<div class="shop-colours">
            <span class="sc-label">COR <b>${Bf(this.shopSlot,l.c).name}</b></span>
            <div class="sc-row">${d.map(T=>{const E=T.hues?`linear-gradient(135deg, ${T.hues.join(", ")})`:T.s1?`linear-gradient(180deg, ${T.hex} 55%, ${T.s1} 55%)`:T.hex;return`<button class="sc${T.id===l.c?" on":""}" data-a="c-${T.id}" style="background:${E}" aria-label="${T.name}"></button>`}).join("")}</div>
          </div>`,m=o.s===l.s&&o.c===l.c;let p;m?p='<button class="big-btn alt" data-a="act" disabled>INSTALADO NO CAMINHÃO</button>':u?p='<button class="big-btn" data-a="act">INSTALAR</button>':c.price<=this.wallet?p=`<button class="big-btn buy" data-a="act">COMPRAR E INSTALAR · ${Nt(c.price)}</button>`:p=`<button class="big-btn alt" data-a="act" disabled>FALTAM ${Nt(c.price-this.wallet)}</button>`;const v=(T,E,w,C)=>`<div class="sel-row ${T}"><button class="sel-arrow" data-a="${E}">◀</button><div class="sel-mid">${C}</div><button class="sel-arrow" data-a="${w}">▶</button></div>`,y=(T,E)=>`<span class="sel-dots">${Array.from({length:T},(w,C)=>`<i class="${C===E?"on":""}"></i>`).join("")}</span>`;this.screen("shop","title sub shop",`<div class="shop-top">
        <button class="shop-back" data-a="back">◀</button>
        <div class="shop-title"><span class="jp">整備工場</span>OFICINA</div>
        <span class="wallet-chip"><span class="jp">財布</span> ${Nt(this.wallet)}</span>
      </div>
      <div class="shop-panel">
        <div class="shop-style">
          <span class="ss-label">ESTILO</span>
          <span class="ss-bar"><i style="width:${f/Cb*100}%"></i></span>
          <span class="ss-val">+${f}% no frete</span>
        </div>
        ${v("area","a-prev","a-next",`<span class="sel-jp">${n.jp}</span><b>${n.label.toUpperCase()}</b>${y(xi.length,s)}`)}
        ${v("part","p-prev","p-next",`<b>${t.label}</b><span class="sel-sub"><span class="jp">${t.jp}</span> · ${a+1}/${r.length}</span>`)}
        ${v("shape","s-prev","s-next",`<b>${c.name}</b><span class="sel-sub">${c.style?`estilo +${c.style}%`:"de fábrica"} · ${h+1}/${t.shapes.length}</span>${g}`)}
        <div class="shop-desc">${c.desc}</div>
        ${_}
        ${p}
      </div>`,this.shopActions(),e)}shopActions(){const e=Da[this.shopSlot],t=xi.findIndex(l=>l.id===e.area),n=ha(e.area),s=(l,c,h)=>(c+h+l)%l,r=l=>{this.tryFit(null),this.shopSlot=l,this.sfx.click(),this.showShop(!1)},a=l=>{const c=this.shopFit(),h=e.shapes.findIndex(f=>f.key===c.s),u=e.shapes[s(e.shapes.length,h,l)];this.tryFit({s:u.key,c:c.c}),this.sfx.click(),this.showShop(!1)},o={back:()=>this.leaveShop(),act:()=>this.shopAct(),"a-prev":()=>r(ha(xi[s(xi.length,t,-1)].id)[0].id),"a-next":()=>r(ha(xi[s(xi.length,t,1)].id)[0].id),"p-prev":()=>r(n[s(n.length,n.indexOf(e),-1)].id),"p-next":()=>r(n[s(n.length,n.indexOf(e),1)].id),"s-prev":()=>a(-1),"s-next":()=>a(1)};for(const l of As[e.palette])o[`c-${l.id}`]=()=>{this.tryFit({s:this.shopFit().s,c:l.id}),this.showShop(!1)};return o}shopKey(e){var s,r;const n={ArrowLeft:"s-prev",ArrowRight:"s-next",ArrowUp:"p-prev",ArrowDown:"p-next",Enter:"act",q:"a-prev",e:"a-next"}[e];n&&((r=(s=this.shopActions())[n])==null||r.call(s))}tryFit(e){const t=this.garage.look[this.shopSlot];if(e&&e.s===t.s&&e.c===t.c&&(e=null),e===this.trying||e&&this.trying&&e.s===this.trying.s&&e.c===this.trying.c)return;this.trying=e;const n=Ua(this.garage.look);e&&(n[this.shopSlot]={...e}),this.setTruck(n)}shopAct(){var n;const e=this.trying;if(!e)return;const t=Er(this.shopSlot,e.s);if(!this.garage.owned.includes(t.id)){if(t.price>this.wallet)return;this.wallet-=t.price;try{localStorage.setItem(el,String(this.wallet))}catch{}this.garage.owned.push(t.id)}this.sfx.horn(),this.garage.look[this.shopSlot]={...e},Vf(this.garage),this.trying=null,this.showShop(!1),(n=this.hud.overlayBody.querySelector(".shop-style"))==null||n.classList.add("flash")}leaveShop(){this.tryFit(null),this.envTex&&$o(this.envTex),this.preShopFov&&(this.camera.fov=this.preShopFov,this.camera.updateProjectionMatrix()),this.showMain()}showOptions(e=!0){const t=n=>`<b class="${n?"on":"off"}">${n?"SIM":"NÃO"}</b>`;this.screen("options","title sub",`<div class="panel">
        <div class="panel-title"><span class="jp">設定</span> OPÇÕES</div>
        <button class="opt-row" data-a="sound"><span>Som e música</span>${t(!this.sfx.muted)}</button>
        <button class="opt-row" data-a="retro"><span>Filtro PS1 <small>imagem de TV antiga</small></span>${t(this.retroOn)}</button>
        <button class="opt-row" data-a="howto"><span>Como jogar</span><b>▶</b></button>
        <div class="install-slot"></div>
        <button class="menu-btn back" data-a="back"><span class="mb-main">◀ VOLTAR</span></button>
      </div>`,{sound:()=>{this.toggleMute(),this.showOptions(!1)},retro:()=>{this.toggleRetro(),this.showOptions(!1)},howto:()=>this.showHowTo(),back:()=>this.showMain()},e)}showHowTo(){this.screen("howto","title sub",`<div class="panel">
        <div class="panel-title"><span class="jp">遊び方</span> COMO JOGAR</div>
        <ul class="howto">
          <li><b>Toque</b> à esquerda ou à direita da tela (ou deslize) para trocar de faixa</li>
          <li><b>Deslize</b> para cima ou para baixo para mudar a marcha</li>
          <li>O caminhão segue a faixa e freia sozinho atrás dos carros</li>
          <li><b>Carreira:</b> entregue a carga de cada etapa; ultrapassagens seguidas rendem um extra e raspar em outro carro custa a lataria</li>
          <li><b>Modo livre:</b> monte a viagem que quiser e só aproveite a estrada</li>
          <li>No teclado: setas, C (câmera), H (buzina), R (rádio), F (filtro)</li>
        </ul>
        <button class="menu-btn back" data-a="back"><span class="mb-main">◀ VOLTAR</span></button>
      </div>`,{back:()=>this.showOptions()})}renderInstall(){const e=this.hud.overlayBody.querySelector(".install-slot");if(e)if(hd())e.innerHTML="";else if(fd()){e.innerHTML='<button class="install-btn">📲 INSTALAR O JOGO</button>';const t=e.querySelector("button");t.addEventListener("pointerdown",n=>n.stopPropagation()),t.addEventListener("click",()=>void dd())}else ud()?e.innerHTML='<div class="install-hint">Para instalar no iPhone: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b></div>':e.innerHTML=""}playCareer(e){this.mode="career",this.stageIdx=e;try{localStorage.setItem(tl,String(e))}catch{}const t=Ut[e];this.drive(`c${e}`,t,`ETAPA ${e+1}`,t.title,`<span class="jp">${t.from[0]}</span> → <span class="jp">${t.to[0]}</span>`,`Carga: ${t.cargo}`)}playFree(){this.mode="free";const e=Sv(this.free),t=fs[e.time];this.drive(`f${e.seed}`,e,"MODO LIVRE",zi[this.free.land].label,'<span class="jp">自由</span>',`${t.icon} ${t.label} · ${hr[this.free.season].label} · ${e.km} km`)}drive(e,t,n,s,r,a){this.state="loading",this.screen("intro","intro",`<div class="stage-intro">
        <div class="stripes"><i></i><i></i><i></i></div>
        <div class="st-n">${n}</div>
        <div class="st-r">${r}</div>
        <div class="st-t">${s}</div>
        <div class="st-l">${a}</div>
        <div class="loading-line">CARREGANDO…</div>
      </div>`);const o=performance.now();setTimeout(()=>{e!==this.loadedKey&&this.loadStage(t,e),setTimeout(()=>this.start(),Math.max(250,1700-(performance.now()-o)))},750)}start(){this.state="play",this.sfx.unlock(),this.sfx.startRadio(),this.muteBtn.classList.remove("menu"),this.retroBtn.classList.remove("menu"),this.screenToken++,this.screenId="";const e=this.hud.overlay;e.classList.add("closing"),setTimeout(()=>{this.state==="play"&&(e.className="overlay")},450),this.hudEl.classList.remove("hidden","ended"),this.hudEl.classList.toggle("free",this.mode==="free"),this.s=Ti,this.phase="depart",this.lane=3,this.lat=this.laneFrom=this.camLat=ps,this.laneT=1,this.bounce=0,this.gear=1,this.speed=0,this.earnedOvertakes=0,this.overtakes=0,this.streak=0,this.maxStreak=0,this.streakTimer=0,this.bumps=0,this.tripTime=0,this.placeInitialTraffic(),this.paintGears(),this.sfx.startEngine();const t=this.stage;this.mode==="career"?(this.popup(`ETAPA ${this.stageIdx+1} · ${t.from[1]} → ${t.to[1]}`,"gear"),setTimeout(()=>this.state==="play"&&this.popup(`CARGA: ${t.cargo.toUpperCase()}`,"near"),1400)):this.popup(`MODO LIVRE · ${zi[this.free.land].label.toUpperCase()}`,"gear"),this.tutorial()}tutorial(){try{if(localStorage.getItem("dekotora-tutorial"))return;localStorage.setItem("dekotora-tutorial","1")}catch{return}const e=["👆 TOQUE À ESQUERDA OU À DIREITA DA TELA PARA TROCAR DE FAIXA","↕ DESLIZE PARA CIMA OU PARA BAIXO PARA MUDAR A MARCHA","📷 CÂMERA TROCA O ÂNGULO · BOA VIAGEM!"],t=at("div","tutorial",this.hudEl);e.forEach((n,s)=>setTimeout(()=>{t.textContent=n,t.classList.add("show")},3e3+s*4200)),setTimeout(()=>t.remove(),3e3+e.length*4200)}freight(){return Math.round(Math.min(1,this.s/this.track.trip)*this.stage.pay)}styleBonus(){return this.mode==="career"?Math.round(this.freight()*ua(this.garage.look)/100):0}earnings(){return Math.max(0,this.freight()+this.styleBonus()+this.earnedOvertakes-this.bumps*Qo)}setTruck(e){const t=this.truck,n=Jb(e);n.group.traverse(s=>{const r=s;r.isMesh&&!r.material.transparent&&(r.castShadow=!0,r.receiveShadow=!0)}),t&&(n.group.position.copy(t.group.position),n.group.rotation.copy(t.group.rotation),this.scene.remove(t.group),ev(t)),this.truck=n,((t==null?void 0:t.group.parent)??this.scene).add(n.group)}end(){this.state="over",this.touch=null,this.sfx.stopEngine(),this.sfx.menuMusic(),this.muteBtn.classList.add("menu"),this.retroBtn.classList.add("menu"),this.hudEl.classList.add("ended"),this.mode==="free"?this.endFree():this.endCareer()}endFree(){const e=this.stage,t=Math.floor(this.tripTime/60),n=Math.floor(this.tripTime%60);this.screen("over","over",`<div class="over-title win">VIAGEM CONCLUÍDA!</div>
      <div class="sub-title">Modo livre · ${zi[this.free.land].label} · ${e.km} km</div>
      <div class="stats">
        <div><span>Tempo de viagem</span><b>${t}:${String(n).padStart(2,"0")}</b></div>
        <div><span>Ultrapassagens</span><b>${this.overtakes}</b></div>
        <div><span>Maior sequência</span><b>×${Math.max(1,this.maxStreak)}</b></div>
        <div class="${this.bumps?"neg":""}"><span>Raspadas</span><b>${this.bumps}</b></div>
      </div>
      <div class="rec">NO MODO LIVRE O DINHEIRO NÃO VAI PARA A CARTEIRA</div>
      <div class="over-btns">
        <button class="big-btn" data-a="again">DE NOVO ▶</button>
        <button class="big-btn alt" data-a="setup">AJUSTAR</button>
        <button class="big-btn alt" data-a="menu">MENU</button>
      </div>`,{again:()=>this.playFree(),setup:()=>this.showFree(),menu:()=>this.showMain()})}endCareer(){const e=this.earnings();this.wallet+=e;try{localStorage.setItem(el,String(this.wallet))}catch{}const t=this.stageIdx,n=e>(this.best[t]??0);n&&(this.best[t]=e,_v(this.best));const s=t+2>this.unlocked&&t+1<Ut.length;s&&(this.unlocked=t+2,xv(this.unlocked));const r=t===Ut.length-1,a=this.stage;if(this.screen("over","over",`<div class="over-title win">${r?"ROTA COMPLETA!":"ENTREGA CONCLUÍDA!"}</div>
      <div class="sub-title">Etapa ${t+1} · ${a.from[1]} → ${a.to[1]} · ${a.km} km</div>
      <div class="stats">
        <div><span>Frete (${a.cargo})</span><b>${Nt(this.freight())}</b></div>
        ${this.styleBonus()?`<div><span>Estilo do caminhão (+${ua(this.garage.look)}%)</span><b>+${Nt(this.styleBonus())}</b></div>`:""}
        <div><span>Ultrapassagens (${this.overtakes})</span><b>+${Nt(this.earnedOvertakes)}</b></div>
        ${this.bumps?`<div class="neg"><span>Lataria (${this.bumps})</span><b>−${Nt(this.bumps*Qo)}</b></div>`:""}
        <div class="sum"><span>Total da viagem</span><b>${Nt(e)}</b></div>
      </div>
      <div class="final">${Nt(this.wallet)}</div>
      <div class="rec">NA CARTEIRA${n?" · NOVO RECORDE DA ETAPA":""}</div>
      ${s?`<div class="unlock">ETAPA ${t+2} LIBERADA: ${Ut[t+1].title.toUpperCase()}</div>`:""}
      ${r?'<div class="unlock">Você levou a carga de Tóquio a Osaka. Uma lenda do Tōkaidō!</div>':""}
      <div class="over-btns">
        ${r?"":'<button class="big-btn" data-a="next">PRÓXIMA ETAPA ▶</button>'}
        <button class="big-btn alt" data-a="again">REPETIR</button>
        <button class="big-btn alt" data-a="map">ETAPAS</button>
      </div>`,{next:()=>this.playCareer(t+1),again:()=>this.playCareer(t),map:()=>this.showCareer()}),!r){this.stageIdx=Math.min(this.unlocked-1,t+1);try{localStorage.setItem(tl,String(this.stageIdx))}catch{}}this.hud.wallet.innerHTML=`<span class="jp">財布</span> CARTEIRA ${Nt(this.wallet)}`}changeLane(e){if(this.phase!=="road"||this.laneT<.65||this.bounce>0)return;const t=this.lane+e;if(t<0||t>=Rt.length)return;const n=this.cars.find(s=>{if(s.s<-9e3)return!1;const r=(nr+s.spec.length)/2+1.2;return Math.abs(s.lat-Rt[t])<2.2&&Math.abs(s.s-this.s)<r});if(n){this.bounce=Wu,this.bumpDir=e,this.bumpInto(n,Rt[t]);return}this.laneFrom=this.lat,this.lane=t,this.laneT=0,this.sfx.laneChange()}shiftGear(e){const t=Math.max(0,Math.min(tr.length-1,this.gear+e));t!==this.gear&&(this.gear=t,this.paintGears(),this.popup(`MARCHA ${t+1} · ${Math.round(tr[t]*3.6)} km/h`,"gear"))}paintGears(){this.hud.gears.forEach((e,t)=>e.classList.toggle("on",t===this.gear))}bumpInto(e,t){var n;this.bumps++,this.streak=0,this.streakTimer=0,this.shake=.35,e.wobble=.6*Math.sign(t-this.lat||1),this.sfx.bump(),(n=navigator.vibrate)==null||n.call(navigator,60),this.popup(`LATARIA −${Nt(Qo)}`,"crash")}spawnCar(e){const t=pb(this.rand()),n=t.colors[Math.floor(this.rand()*t.colors.length)];e&&this.scene.remove(e.mesh);const s=xb(t,n);s.rotation.order="YXZ",s.traverse(l=>{const c=l;c.isMesh&&!c.material.transparent&&(c.castShadow=!0,c.receiveShadow=!0)}),this.scene.add(s);const r=new st,a=t.length/2-.1;r.setAttribute("position",new je([-t.width*.36,.85,a,t.width*.36,.85,a],3));const o=new Gn(r,Zv);return o.visible=this.palette.night,s.add(o),{mesh:s,tail:o,spec:t,s:-9999,lat:0,targetLat:0,speed:t.speed[0]+this.rand()*(t.speed[1]-t.speed[0]),behind:!1,laneTimer:4+this.rand()*8,wobble:0}}laneFree(e,t,n,s){return Math.abs(this.lat-e)<2.2&&Math.abs(this.s-t)<n+nr/2||this.laneT<1&&Math.abs(Rt[this.lane]-e)<1&&Math.abs(this.s-t)<n+nr/2?!1:!this.cars.some(r=>r!==s&&r.s>-9e3&&Math.abs(r.targetLat-e)<1&&Math.abs(r.s-t)<n)}placeCar(e,t){for(let n=0;n<6;n++){const s=Rt[Math.floor(this.rand()*Rt.length)];if(this.laneFree(s,t,28,e)){e.s=t,e.lat=e.targetLat=s,e.behind=!1,e.wobble=0;return}}e.s=-9999}placeInitialTraffic(){for(let t=0;t<this.cars.length;t++)this.cars[t]=this.spawnCar(this.cars[t]),this.cars[t].s=-9999;let e=this.s+80;for(const t of this.cars)this.placeCar(t,e),e+=35+this.rand()*30}activeCars(){const[e,t]=this.stage.traffic;return Math.min(Xu,Math.round(e+(t-e)*Math.min(1,this.s/this.track.trip)))}updateTraffic(e){const t=this.activeCars(),n=this.lat;this.cars.forEach((s,r)=>{const a=s.s-this.s;if(s.s<-9e3||a<-70||a>800){if(r>=t){s.s=-9999,s.mesh.visible=!1;return}const h=this.spawnCar(s);this.cars[r]=h,this.placeCar(h,this.s+280+this.rand()*300);return}s.mesh.visible=!0;let o=s.speed;for(const h of this.cars){if(h===s||h.s<-9e3)continue;const u=h.s-s.s;u>0&&u<22&&Math.abs(h.lat-s.lat)<2.2&&(o=Math.min(o,h.speed*.97))}const l=this.s-s.s;if(l>0&&l<26&&Math.abs(n-s.lat)<2.4&&(o=Math.min(o,this.speed*.96)),s.s+=o*e,s.laneTimer-=e,s.laneTimer<=0){s.laneTimer=5+this.rand()*9;const u=Rt.findIndex(f=>Math.abs(f-s.targetLat)<.5)+(this.rand()<.5?-1:1);u>=0&&u<Rt.length&&this.laneFree(Rt[u],s.s,20,s)&&(s.targetLat=Rt[u])}const c=s.targetLat-s.lat;s.lat+=Math.sign(c)*Math.min(Math.abs(c),1.4*e),s.wobble*=Math.exp(-e*4)})}update(e){if(this.time+=e,this.state==="play"){this.tripTime+=e;const t=this.track;this.phase==="depart"?(this.lat=t.departLat(this.s),this.latVel=(t.departLat(this.s+.5)-t.departLat(this.s-.5))*this.speed,this.s>Ti+80&&(this.phase="road",this.lat=this.laneFrom=Rt[3],this.lane=3,this.laneT=1)):this.phase==="arrive"?this.laneT<1?this.updateLane(e):(this.lat=Math.max(this.lat,t.arriveLat(this.s)),this.latVel=(t.arriveLat(this.s+.5)-t.arriveLat(this.s-.5))*this.speed):(this.updateLane(e),this.s>=t.trip&&(this.phase="arrive",this.lane!==3&&(this.laneFrom=this.lat,this.lane=3,this.laneT=0),this.popup(`CHEGADA · ${this.stage.free?"FIM DA VIAGEM":`${this.stage.to[0]}営業所`}`,"gear")));let n=tr[this.gear];if(this.phase==="depart"&&(n=Math.min(n,9)),this.phase==="arrive"){const s=Math.max(0,t.arriveS-this.s);n=Math.min(n,13,Math.sqrt(2*2.2*s))}for(const s of this.cars){if(s.s<-9e3)continue;const r=Math.abs(s.lat-this.lat)<(qv+s.spec.width)/2+.2,a=s.s-this.s-(nr+s.spec.length)/2;r&&a>-2&&a<45&&(n=Math.min(n,Math.max(0,s.speed+(a-Yv)*.55)))}this.braking=Math.max(0,this.braking-e),this.speed<n?this.speed=Math.min(n,this.speed+Wv*e):this.speed>n+.3&&(this.speed=Math.max(n,this.speed-Xv*e),this.braking=.25),this.s+=this.speed*e,this.streakTimer>0&&(this.streakTimer-=e,this.streakTimer<=0&&(this.streak=0)),this.checkOvertakes(),this.phase==="arrive"&&(this.s>=t.arriveS-.4||this.speed<.25&&this.s>t.arriveS-3)&&(this.speed=0,this.end())}else this.state==="over"&&(this.speed=Math.max(0,this.speed-6*e),this.s+=this.speed*e,this.braking=.2,this.phase!=="arrive"&&this.updateLane(e));this.shake=Math.max(0,this.shake-e*1.6),this.updateTraffic(e),this.updateTrains(e)}updateTrains(e){const{track:t}=this;for(const n of this.trains){if(!n.active){n.wait-=e;for(const a of n.cars)a.visible=!1;if(n.wait>0)continue;n.active=!0,n.s=n.dir>0?this.s-380:this.s+700}n.s+=n.dir*n.speed*e;const s=n.s-n.dir*n.cars.length*(Ta+.4);if(n.dir>0&&s>this.s+650||n.dir<0&&n.s<this.s-120){n.active=!1,n.wait=8+this.rand()*16;continue}const r=On+Rv[n.track];n.cars.forEach((a,o)=>{const l=n.s-n.dir*(o*(Ta+.4)+Ta/2);if(a.visible=l>5&&l<t.trip+800&&t.viaductOpen(l),!a.visible)return;t.pos(l,r,a.position,Fi+.75);const c=n.dir>0!=!!a.userData.flip;a.rotation.set(Math.atan(t.slopeAt(l))*(c?1:-1),-t.headingAt(l)+(c?Math.PI:0),0)})}}updateLane(e){const t=this.lat;if(this.bounce>0){this.bounce=Math.max(0,this.bounce-e);const n=1-this.bounce/Wu;this.lat=Rt[this.lane]+Math.sin(n*Math.PI)*1.1*this.bumpDir}else if(this.laneT<1){this.laneT=Math.min(1,this.laneT+e/$v);const n=this.laneT*this.laneT*(3-2*this.laneT);this.lat=this.laneFrom+(Rt[this.lane]-this.laneFrom)*n}else this.lat=Rt[this.lane];this.latVel=this.latVel*.75+(this.lat-t)/e*.25}checkOvertakes(){for(const e of this.cars){if(e.s<-9e3)continue;const t=e.s-this.s,n=(nr+e.spec.length)/2;if(!e.behind&&t<-n){e.behind=!0,this.streak=this.streakTimer>0?Math.min(5,this.streak+1):1,this.maxStreak=Math.max(this.maxStreak,this.streak),this.streakTimer=Kv;const s=jv*this.streak;this.earnedOvertakes+=s,this.overtakes++,this.sfx.overtake(),this.popup(`ULTRAPASSAGEM +${Nt(s)}`,this.streak>1?"close":"near")}else e.behind&&t>n&&(e.behind=!1)}}popup(e,t){const n=at("div",`popup ${t}`,this.hud.popups,e);setTimeout(()=>n.remove(),1300)}showSong(e){this.hud.radio.innerHTML=`<span class="band">FM 82.5</span><span class="note">♪</span><span class="song"><b>${e.title}</b> · ${e.artist}</span><span class="skip">▶▶</span>`,this.hud.radio.classList.add("show"),window.clearTimeout(this.songTimer),this.songTimer=window.setTimeout(()=>this.hud.radio.classList.remove("show"),6e3)}render(e){var u;const{track:t,truck:n,camera:s}=this;t.pos(this.s,this.lat,n.group.position),n.group.rotation.order="YXZ";const r=this.phase==="road"?this.latVel*.02:Math.atan2(this.latVel,Math.max(2,this.speed));n.group.rotation.set(Math.atan(t.slopeAt(this.s)),-t.headingAt(this.s)-r,this.latVel*.008);const a=this.retroOn?Math.min(1,240/Math.max(1,this.renderer.domElement.height)):1,o=this.palette.night?1.6:1,l=this.state==="title"&&this.screenId==="shop";Qb(n,this.time,a*o,this.palette.night||l),this.headlight.visible&&(t.pos(this.s+6,this.lat,this.headlight.position,2.6),t.pos(this.s+34,this.lat*.9,this.headlight.target.position,0)),n.brakeMat.color.setScalar(this.braking>0?1:.45),n.brakeGlow.opacity=this.braking>0?.9:0,n.brakeGlow.size=1.3*a;for(const f of this.cars){if(f.s<-9e3){f.mesh.visible=!1;continue}t.pos(f.s,f.lat+f.wobble*.4,f.mesh.position),f.mesh.rotation.set(Math.atan(t.slopeAt(f.s)),-t.headingAt(f.s)+f.wobble*.15,0)}const c=this.state==="title"&&this.screenId==="shop"&&this.workshop!==null;if(c){const f=this.workshop;n.group.parent!==f.scene&&f.scene.add(n.group),n.group.position.set(0,0,0),n.group.rotation.set(0,0,0),f.update(this.time)}else n.group.parent!==this.scene&&this.scene.add(n.group);if(c){const f=ur.SHOP_VIEW[this.shopSlot],d=f.a+Math.sin(this.time*.35)*(f.r?.08:.18),g=Math.min(1,e*2.2);this.shopAngle+=(d-this.shopAngle)*g;const _=this.shopAngle,m=s.aspect<1,p=Math.abs(Math.sin(_)),v=m?17+p*6:15+p*2,y=f.r?f.r*(m?1.7:1):v;this.shopDist=this.shopDist?this.shopDist+(y-this.shopDist)*g:y;const T=this.shopDist,E=f.r?1:0;this.v1.set(0,f.y,f.z*E),this.shopLook.lerp(this.v1,this.shopLook.lengthSq()?g:1);const w=m?58:50,C=E?this.shopLook.y+1.4+T*.12:m?7:4.6;s.position.set(Math.sin(_)*T*(E?1:.8),C,this.shopLook.z+Math.cos(_)*T),this.v1.copy(this.shopLook),E?m&&(this.v1.y-=T*.22):this.v1.y=m?-2.2:1.3,m||(this.v2.subVectors(this.v1,s.position).cross(s.up).normalize(),this.v1.addScaledVector(this.v2,T*.4)),s.lookAt(this.v1);const I=Math.max(.5,T-8);(Math.abs(s.fov-w)>.05||s.near!==I)&&(s.fov=w,s.near=I,s.updateProjectionMatrix())}else if(this.state==="title"){s.near!==.5&&(s.near=.5,s.updateProjectionMatrix());const f=Math.sin(this.time*.25)*1.1,d=s.aspect<1?19:14;t.pos(this.s-Math.cos(f)*d,this.lat+Math.sin(f)*7.5,s.position,4.2);const g=n.group.position;s.lookAt(g.x,g.y+3.2,g.z)}else{this.camLat+=(this.lat*(this.phase==="road"?.75:1)-this.camLat)*Math.min(1,e*3),this.camBlend=Math.min(1,this.camBlend+e/.7);const f=this.cameraPose(this.camMode,this.camPose);if(this.camBlend<1){const d=this.cameraPose(this.camPrev,this.camPose2),g=this.camBlend*this.camBlend*(3-2*this.camBlend);f.pos.lerpVectors(d.pos,f.pos,g),f.look.lerpVectors(d.look,f.look,g),f.fov=d.fov+(f.fov-d.fov)*g}if(s.position.copy(f.pos),this.shake>0){const d=this.shake*.5;s.position.x+=(this.rand()-.5)*d,s.position.y+=(this.rand()-.5)*d}s.lookAt(f.look),Math.abs(s.fov-f.fov)>.05&&(s.fov=f.fov,s.updateProjectionMatrix())}(u=this.sky)==null||u.position.set(s.position.x,s.position.y-20,s.position.z),t.pos(this.s+28,this.lat,this.v1),this.sun.target.position.copy(this.v1),this.sun.position.copy(this.v1).add(this.sunOffset);for(const f of this.chunks)f.group.visible=f.s1>this.s-60&&f.s0<this.s+560;eb(this.time);const h=c?this.workshop.scene:this.scene;this.retroOn?this.retro.render(this.renderer,h,s):this.renderer.render(h,s),this.updateHud(),this.state==="play"&&this.sfx.updateEngine(this.speed/tr[2])}cameraPose(e,t){const{track:n}=this,s=this.s,r=this.camera.aspect<1,a=this.speed/tr[2]*4,o=this.state==="title"?0:this.shedFactor();switch(ds[e].id){case"far":n.pos(s-30+o*12,this.camLat*(.8+o*.2),t.pos,14-o*9.5),n.pos(s+45,this.camLat*.6,t.look,1.5),t.fov=(r?70:52)+a;break;case"aerial":{n.pos(s-14,this.lat*.5,t.pos,46),n.pos(s+16,this.lat*.6,t.look,0),t.fov=r?64:46;break}case"side":{const l=this.lat>0?-1:1;n.pos(s+2,l*12.5,t.pos,3.4),n.pos(s+.5,this.lat,t.look,2.6),t.fov=r?80:58;break}case"front":{n.pos(s+17,this.lat+3.2,t.pos,2.2),n.pos(s-1,this.lat,t.look,2.4),t.fov=r?74:52;break}case"orbit":{const l=this.time*.22,c=r?19:16;n.pos(s+Math.cos(l)*c,this.lat+Math.sin(l)*c,t.pos,5.5+Math.sin(l*.7)*2),n.pos(s,this.lat,t.look,2.4),t.fov=r?70:52;break}case"cab":n.pos(s+6.1,this.lat+.4,t.pos,2.7),n.pos(s+40,this.lat*.9+.4,t.look,2),t.fov=(r?80:62)+a;break;default:n.pos(s-17+o*3,this.camLat,t.pos,8.2-o*3.8),n.pos(s+34,this.camLat*.8,t.look,1.6),t.fov=(r?72:54)+a}return t}shedFactor(){const e=Math.min(1,Math.max(0,(Ti+38-this.s)/12)),t=Math.min(1,Math.max(0,(this.s-(this.track.arriveS-34))/14));return Math.max(e,t)}cycleCamera(){if(this.state==="play"){this.camPrev=this.camMode,this.camMode=(this.camMode+1)%ds.length,this.camBlend=ds[this.camMode].id==="cab"||ds[this.camPrev].id==="cab"?1:0;try{localStorage.setItem("dekotora-cam",String(this.camMode))}catch{}this.popup(`CÂMERA: ${ds[this.camMode].label}`,"gear")}}updateHud(){const e=Math.round(this.speed*3.6),t=this.track.trip,n=Math.max(0,(t-this.s)/t*this.stage.km),s=this.earnings(),r=`${s}|${e}|${n.toFixed(1)}|${this.streak}`;if(r===this.lastHud)return;this.lastHud=r,this.hud.money.textContent=Nt(s),this.hud.speed.textContent=String(e),this.needle.setAttribute("transform",`rotate(${Jf+Math.min(e,Ba)/Ba*Qf} 60 60)`),this.hud.km.innerHTML=`<span class="jp">${this.stage.to[0]}</span><span class="en">${this.stage.to[1]}</span><b>${n.toFixed(1)}<small> km</small></b>`;const a=`${(this.mode==="free"?Math.min(1,this.s/t):vv(this.stageIdx,this.s/t))*100}%`;this.hud.marker.style.left=a,this.routeFill.style.width=a,this.streak>1?(this.hud.streak.classList.add("show"),this.hud.streak.innerHTML=`<span class="jp">連続</span> SEQUÊNCIA <b>×${this.streak}</b>`):this.hud.streak.classList.remove("show")}};ne(ur,"SHOP_VIEW",{cab:{a:2.55,r:0,y:2,z:0},grille:{a:3,r:7.5,y:1.8,z:-5.6},headlights:{a:2.8,r:7.5,y:1.8,z:-5.6},fbumper:{a:2.7,r:8.5,y:1,z:-5.8},visor:{a:2.75,r:8.5,y:3.6,z:-5.4},roof:{a:2.6,r:9.5,y:4.2,z:-4.8},mirrors:{a:2.35,r:8.5,y:2.3,z:-5.6},andon:{a:2.95,r:9,y:4,z:-5},side:{a:1.62,r:0,y:2.8,z:1.2},guard:{a:1.62,r:10,y:1.1,z:-.5},stacks:{a:2.1,r:10,y:3.6,z:-3.1},wheels:{a:1.8,r:8,y:.7,z:-3.4},flaps:{a:.85,r:8,y:.7,z:4.4},rear:{a:.28,r:11,y:2.7,z:5.5},rbumper:{a:.35,r:8.5,y:1,z:5.9},tail:{a:.18,r:7.5,y:1,z:6},lamps:{a:.95,r:0,y:2,z:0},effect:{a:1.25,r:0,y:2,z:0},neon:{a:1.25,r:13,y:.6,z:0}});let tc=ur;"serviceWorker"in navigator&&navigator.serviceWorker.register("./app-sw.js").catch(()=>{});const ed=document.getElementById("game-root"),Rs=document.createElement("div");Rs.className="loading";Rs.textContent="CARREGANDO…";ed.appendChild(Rs);const Jv=(i,e)=>{Rs.textContent=`CARREGANDO… ${Math.round(i/e*100)}%`};hb(Jv).then(()=>{Rs.remove(),new tc(ed)}).catch(i=>{Rs.textContent="Erro ao carregar. Recarregue a página.",console.error(i)});
