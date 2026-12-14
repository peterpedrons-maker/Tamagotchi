var Qf=Object.defineProperty;var ed=(i,e,t)=>e in i?Qf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ee=(i,e,t)=>ed(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();let ar=null;const Vu=new Set,$l=()=>Vu.forEach(i=>i());window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),ar=i,$l()});window.addEventListener("appinstalled",()=>{ar=null,$l()});function td(){return matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0}function nd(){return/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function id(){return ar!==null}async function sd(){const i=ar;if(!i)return!1;ar=null,await i.prompt();const{outcome:e}=await i.userChoice;return $l(),e==="accepted"}function rd(i){Vu.add(i)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ql="181",ad=0,Pc=1,od=2,Yl=1,ld=2,Kn=3,ti=0,Ut=1,rn=2,Qn=0,us=1,kn=2,Ic=3,Lc=4,cd=5,Di=100,hd=101,ud=102,fd=103,dd=104,pd=200,md=201,xd=202,gd=203,Wo=204,Xo=205,_d=206,vd=207,bd=208,Md=209,yd=210,Sd=211,Td=212,Ed=213,wd=214,$o=0,qo=1,Yo=2,xs=3,jo=4,Ko=5,Zo=6,Jo=7,Aa=0,Ad=1,Rd=2,Mi=0,Cd=1,Pd=2,Id=3,Ld=4,Dd=5,Nd=6,Ud=7,Dc="attached",Fd="detached",Gu=300,gs=301,_s=302,Qo=303,el=304,Ra=306,ni=1e3,Fn=1001,ma=1002,wt=1003,Hu=1004,gi=1005,Gt=1006,oa=1007,Zn=1008,wn=1009,Wu=1010,Xu=1011,or=1012,jl=1013,Oi=1014,Sn=1015,Bi=1016,Kl=1017,Zl=1018,lr=1020,$u=35902,qu=35899,Yu=1021,ju=1022,an=1023,cr=1026,hr=1027,Jl=1028,Ql=1029,ec=1030,tc=1031,nc=1033,la=33776,ca=33777,ha=33778,ua=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,xl=37816,gl=37817,_l=37818,vl=37819,bl=37820,Ml=37821,yl=36492,Sl=36494,Tl=36495,El=36283,wl=36284,Al=36285,Rl=36286,ur=2300,fr=2301,Xa=2302,Nc=2400,Uc=2401,Fc=2402,Od=2500,kd=0,Ku=1,Cl=2,Bd=3200,zd=3201,Ca=0,Vd=1,xi="",Ft="srgb",Xt="srgb-linear",xa="linear",mt="srgb",Vi=7680,Oc=519,Gd=512,Hd=513,Wd=514,Zu=515,Xd=516,$d=517,qd=518,Yd=519,Pl=35044,kc="300 es",On=2e3,ga=2001;function Ju(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jd(){const i=dr("canvas");return i.style.display="block",i}const Bc={};function _a(...i){const e="THREE."+i.shift();console.log(e,...i)}function Fe(...i){const e="THREE."+i.shift();console.warn(e,...i)}function et(...i){const e="THREE."+i.shift();console.error(e,...i)}function pr(...i){const e=i.join(" ");e in Bc||(Bc[e]=!0,Fe(...i))}function Kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zc=1234567;const er=Math.PI/180,vs=180/Math.PI;function Tn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function ic(i,e){return(i%e+e)%e}function Zd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jd(i,e,t){return i!==e?(t-i)/(e-i):0}function tr(i,e,t){return(1-t)*i+t*e}function Qd(i,e,t,n){return tr(i,e,1-Math.exp(-t*n))}function ep(i,e=1){return e-Math.abs(ic(i,e*2)-e)}function tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ip(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sp(i,e){return i+Math.random()*(e-i)}function rp(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(zc=i);let e=zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function op(i){return i*er}function lp(i){return i*vs}function cp(i){return(i&i-1)===0&&i!==0}function hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*d,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dp={DEG2RAD:er,RAD2DEG:vs,generateUUID:Tn,clamp:tt,euclideanModulo:ic,mapLinear:Zd,inverseLerp:Jd,lerp:tr,damp:Qd,pingpong:ep,smoothstep:tp,smootherstep:np,randInt:ip,randFloat:sp,randFloatSpread:rp,seededRandom:ap,degToRad:op,radToDeg:lp,isPowerOfTwo:cp,ceilPowerOfTwo:hp,floorPowerOfTwo:up,setQuaternionFromProperEuler:fp,normalize:ht,denormalize:yn};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class si{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==f||c!==d||h!==x){let m=l*f+c*d+h*x+u*g;m<0&&(f=-f,d=-d,x=-x,g=-g,m=-m);let p=1-o;if(m<.9995){const b=Math.acos(m),M=Math.sin(b);p=Math.sin(p*b)/M,o=Math.sin(o*b)/M,l=l*p+f*o,c=c*p+d*o,h=h*p+x*o,u=u*p+g*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+x*o,u=u*p+g*o;const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+h*u+l*d-c*f,e[t+1]=l*x+h*f+c*u-o*d,e[t+2]=c*x+h*d+o*f-l*u,e[t+3]=h*x-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new D,Vc=new si;class Je{constructor(e,t,n,s,r,a,o,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],g=s[0],m=s[3],p=s[6],b=s[1],M=s[4],E=s[7],T=s[2],w=s[5],C=s[8];return r[0]=a*g+o*b+l*T,r[3]=a*m+o*M+l*w,r[6]=a*p+o*E+l*C,r[1]=c*g+h*b+u*T,r[4]=c*m+h*M+u*w,r[7]=c*p+h*E+u*C,r[2]=f*g+d*b+x*T,r[5]=f*m+d*M+x*w,r[8]=f*p+d*E+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,x=t*u+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qa=new Je,Gc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){const i={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xt]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:Gc,fromXYZ:Hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Gc,fromXYZ:Hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}const st=pp();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gi;class mp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=dr("canvas")),Gi.width=e.width,Gi.height=e.height;const s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xp=0;class sc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ya(s[a].image)):r.push(Ya(s[a]))}else r=Ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let gp=0;const ja=new D;class Ct extends ws{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=Fn,s=Fn,r=Gt,a=Zn,o=an,l=wn,c=Ct.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Tn(),this.name="",this.source=new sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Gu;Ct.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,s=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,E=(d+1)/2,T=(p+1)/2,w=(h+f)/4,C=(u+g)/4,L=(x+m)/4;return M>E&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=C/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=L/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(u-g)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _p extends ws{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Ct(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new sc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends _p{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class rc extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vp extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Er.subVectors(this.max,Ls),Hi.subVectors(e.a,Ls),Wi.subVectors(e.b,Ls),Xi.subVectors(e.c,Ls),oi.subVectors(Wi,Hi),li.subVectors(Xi,Wi),Ei.subVectors(Hi,Xi);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,li.z,0,-li.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ei.y,Ei.x,0];return!Ka(t,Hi,Wi,Xi,Er)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,Hi,Wi,Xi,Er))?!1:(wr.crossVectors(oi,li),t=[wr.x,wr.y,wr.z],Ka(t,Hi,Wi,Xi,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gn=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,Tr=new ri,Hi=new D,Wi=new D,Xi=new D,oi=new D,li=new D,Ei=new D,Ls=new D,Er=new D,wr=new D,wi=new D;function Ka(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);const o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const bp=new ri,Ds=new D,Za=new D;class zn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);const t=Ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(Za)),this.expandByPoint(Ds.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Hn=new D,Ja=new D,Ar=new D,ci=new D,Qa=new D,Rr=new D,eo=new D;class Pa{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ja.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Ja);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ar),o=ci.dot(this.direction),l=-ci.dot(Ar),c=ci.lengthSq(),h=Math.abs(1-a*a);let u,f,d,x;if(h>0)if(u=a*l-o,f=a*o-l,x=r*h,u>=0)if(f>=-x)if(f<=x){const g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ja).addScaledVector(Ar,f),d}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){Qa.subVectors(t,e),Rr.subVectors(n,e),eo.crossVectors(Qa,Rr);let a=this.direction.dot(eo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,e);const l=o*this.direction.dot(Rr.crossVectors(ci,Rr));if(l<0)return null;const c=o*this.direction.dot(Qa.cross(ci));if(c<0||l+c>a)return null;const h=-o*ci.dot(eo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,x,g,m){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,x,g,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,x,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+x*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,x=c*h,g=c*u;t[0]=f+g*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-x,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,x=c*h,g=c*u;t[0]=f-g*o,t[4]=-a*u,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*h,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=x*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=g-f*u,t[8]=x*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+x,t[10]=f-g*u}else if(e.order==="XZY"){const f=a*l,d=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=a*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=o*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,yp)}lookAt(e,t,n){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),hi.crossVectors(n,tn),hi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),hi.crossVectors(n,tn)),hi.normalize(),Cr.crossVectors(tn,hi),s[0]=hi.x,s[4]=Cr.x,s[8]=tn.x,s[1]=hi.y,s[5]=Cr.y,s[9]=tn.y,s[2]=hi.z,s[6]=Cr.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],b=n[3],M=n[7],E=n[11],T=n[15],w=s[0],C=s[4],L=s[8],y=s[12],v=s[1],P=s[5],U=s[9],F=s[13],W=s[2],I=s[6],O=s[10],K=s[14],H=s[3],ae=s[7],re=s[11],Ae=s[15];return r[0]=a*w+o*v+l*W+c*H,r[4]=a*C+o*P+l*I+c*ae,r[8]=a*L+o*U+l*O+c*re,r[12]=a*y+o*F+l*K+c*Ae,r[1]=h*w+u*v+f*W+d*H,r[5]=h*C+u*P+f*I+d*ae,r[9]=h*L+u*U+f*O+d*re,r[13]=h*y+u*F+f*K+d*Ae,r[2]=x*w+g*v+m*W+p*H,r[6]=x*C+g*P+m*I+p*ae,r[10]=x*L+g*U+m*O+p*re,r[14]=x*y+g*F+m*K+p*Ae,r[3]=b*w+M*v+E*W+T*H,r[7]=b*C+M*P+E*I+T*ae,r[11]=b*L+M*U+E*O+T*re,r[15]=b*y+M*F+E*K+T*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+g*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],x=e[12],g=e[13],m=e[14],p=e[15],b=u*m*c-g*f*c+g*l*d-o*m*d-u*l*p+o*f*p,M=x*f*c-h*m*c-x*l*d+a*m*d+h*l*p-a*f*p,E=h*g*c-x*u*c+x*o*d-a*g*d-h*o*p+a*u*p,T=x*u*l-h*g*l-x*o*f+a*g*f+h*o*m-a*u*m,w=t*b+n*M+s*E+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=b*C,e[1]=(g*f*r-u*m*r-g*s*d+n*m*d+u*s*p-n*f*p)*C,e[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*p+n*l*p)*C,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*C,e[4]=M*C,e[5]=(h*m*r-x*f*r+x*s*d-t*m*d-h*s*p+t*f*p)*C,e[6]=(x*l*r-a*m*r-x*s*c+t*m*c+a*s*p-t*l*p)*C,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*C,e[8]=E*C,e[9]=(x*u*r-h*g*r-x*n*d+t*g*d+h*n*p-t*u*p)*C,e[10]=(a*g*r-x*o*r+x*n*c-t*g*c-a*n*p+t*o*p)*C,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*C,e[12]=T*C,e[13]=(h*g*s-x*u*s+x*n*f-t*g*f-h*n*m+t*u*m)*C,e[14]=(x*o*s-a*g*s-x*n*l+t*g*l+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,x=r*u,g=a*h,m=a*u,p=o*u,b=l*c,M=l*h,E=l*u,T=n.x,w=n.y,C=n.z;return s[0]=(1-(g+p))*T,s[1]=(d+E)*T,s[2]=(x-M)*T,s[3]=0,s[4]=(d-E)*w,s[5]=(1-(f+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(x+M)*C,s[9]=(m-b)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],vn.copy(this);const c=1/r,h=1/a,u=1/o;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=On,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let x,g;if(l)x=r/(a-r),g=a*r/(a-r);else if(o===On)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ga)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let x,g;if(l)x=1/(a-r),g=a/(a-r);else if(o===On)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===ga)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const $i=new D,vn=new qe,Mp=new D(0,0,0),yp=new D(1,1,1),hi=new D,Cr=new D,tn=new D,Wc=new qe,Xc=new si;class cn{constructor(e=0,t=0,n=0,s=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sp=0;const $c=new D,qi=new si,Wn=new qe,Pr=new D,Ns=new D,Tp=new D,Ep=new si,qc=new D(1,0,0),Yc=new D(0,1,0),jc=new D(0,0,1),Kc={type:"added"},wp={type:"removed"},Yi={type:"childadded",child:null},to={type:"childremoved",child:null};class vt extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new D,t=new cn,n=new si,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return $c.copy(e).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ns,Pr,this.up):Wn.lookAt(Pr,Ns,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Wn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),to.child=e,this.dispatchEvent(to),to.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new D(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new D,Xn=new D,no=new D,$n=new D,ji=new D,Ki=new D,Zc=new D,io=new D,so=new D,ro=new D,ao=new at,oo=new at,lo=new at;class mn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Xn.subVectors(n,t),no.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(Xn),l=bn.dot(no),c=Xn.dot(Xn),h=Xn.dot(no),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ao.setScalar(0),oo.setScalar(0),lo.setScalar(0),ao.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,n),lo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ao,r.x),a.addScaledVector(oo,r.y),a.addScaledVector(lo,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Xn.subVectors(e,t),bn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ji.subVectors(s,n),Ki.subVectors(r,n),io.subVectors(e,n);const l=ji.dot(io),c=Ki.dot(io);if(l<=0&&c<=0)return t.copy(n);so.subVectors(e,s);const h=ji.dot(so),u=Ki.dot(so);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ji,a);ro.subVectors(e,r);const d=ji.dot(ro),x=Ki.dot(ro);if(x>=0&&d<=x)return t.copy(r);const g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Ki,o);const m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return Zc.subVectors(r,s),o=(u-h)/(u-h+(d-x)),t.copy(s).addScaledVector(Zc,o);const p=1/(m+g+f);return a=g*p,o=f*p,t.copy(n).addScaledVector(ji,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class _e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=ic(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=co(a,r,e+1/3),this.g=co(a,r,e),this.b=co(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return st.workingToColorSpace(Bt.copy(this),e),Math.round(tt(Bt.r*255,0,255))*65536+Math.round(tt(Bt.g*255,0,255))*256+Math.round(tt(Bt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Ft){st.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,s=Bt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Ir);const n=tr(ui.h,Ir.h,t),s=tr(ui.s,Ir.s,t),r=tr(ui.l,Ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new _e;_e.NAMES=ef;let Ap=0;class ln extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=us,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ht extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new D,Lr=new Ge;let Rp=0;class Mt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pl&&(e.usage=this.usage),e}}class tf extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nf extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Cp=0;const un=new qe,ho=new vt,Zi=new D,nn=new ri,Us=new ri,Lt=new D;class ot extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ju(e)?nf:tf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(nn.min,Us.min),nn.expandByPoint(Lt),Lt.addVectors(nn.max,Us.max),nn.expandByPoint(Lt)):(nn.expandByPoint(Us.min),nn.expandByPoint(Us.max))}nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Lt.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),Lt.add(Zi)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,u=new D,f=new Ge,d=new Ge,x=new Ge,g=new D,m=new D;function p(L,y,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,y),x.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),x.sub(f);const P=1/(d.x*x.y-x.x*d.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(P),o[L].add(g),o[y].add(g),o[v].add(g),l[L].add(m),l[y].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,y=b.length;L<y;++L){const v=b[L],P=v.start,U=v.count;for(let F=P,W=P+U;F<W;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new D,E=new D,T=new D,w=new D;function C(L){T.fromBufferAttribute(s,L),w.copy(T);const y=o[L];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),E.crossVectors(w,y);const P=E.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,P)}for(let L=0,y=b.length;L<y;++L){const v=b[L],P=v.start,U=v.count;for(let F=P,W=P+U;F<W;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const x=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let p=0;p<h;p++)f[x++]=c[d++]}return new Mt(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jc=new qe,Ai=new Pa,Dr=new zn,Qc=new D,Nr=new D,Ur=new D,Fr=new D,uo=new D,Or=new D,eh=new D,kr=new D;class ze extends vt{constructor(e=new ot,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(uo.fromBufferAttribute(u,e),a?Or.addScaledVector(uo,h):Or.addScaledVector(uo.sub(t),h))}t.add(Or)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Dr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Dr,Qc)===null||Ai.origin.distanceToSquared(Qc)>(e.far-e.near)**2))&&(Jc.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){const m=f[x],p=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let E=b,T=M;E<T;E+=3){const w=o.getX(E),C=o.getX(E+1),L=o.getX(E+2);s=Br(this,p,e,n,c,h,u,w,C,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){const b=o.getX(m),M=o.getX(m+1),E=o.getX(m+2);s=Br(this,a,e,n,c,h,u,b,M,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){const m=f[x],p=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=b,T=M;E<T;E+=3){const w=E,C=E+1,L=E+2;s=Br(this,p,e,n,c,h,u,w,C,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){const b=m,M=m+1,E=m+2;s=Br(this,a,e,n,c,h,u,b,M,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Pp(i,e,t,n,s,r,a,o){let l;if(e.side===Ut?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ti,o),l===null)return null;kr.copy(o),kr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:i}}function Br(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Nr),i.getVertexPosition(l,Ur),i.getVertexPosition(c,Fr);const h=Pp(i,e,t,n,Nr,Ur,Fr,eh);if(h){const u=new D;mn.getBarycoord(eh,Nr,Ur,Fr,u),s&&(h.uv=mn.getInterpolatedAttribute(s,o,l,c,u,new Ge)),r&&(h.uv1=mn.getInterpolatedAttribute(r,o,l,c,u,new Ge)),a&&(h.normal=mn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};mn.getNormal(Nr,Ur,Fr,f.normal),h.face=f,h.barycoord=u}return h}class ai extends ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function x(g,m,p,b,M,E,T,w,C,L,y){const v=E/C,P=T/L,U=E/2,F=T/2,W=w/2,I=C+1,O=L+1;let K=0,H=0;const ae=new D;for(let re=0;re<O;re++){const Ae=re*P-F;for(let Xe=0;Xe<I;Xe++){const V=Xe*v-U;ae[g]=V*b,ae[m]=Ae*M,ae[p]=W,c.push(ae.x,ae.y,ae.z),ae[g]=0,ae[m]=0,ae[p]=w>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Xe/C),u.push(1-re/L),K+=1}}for(let re=0;re<L;re++)for(let Ae=0;Ae<C;Ae++){const Xe=f+Ae+I*re,V=f+Ae+I*(re+1),He=f+(Ae+1)+I*(re+1),je=f+(Ae+1)+I*re;l.push(Xe,V,je),l.push(V,He,je),H+=6}o.addGroup(d,H,y),d+=H,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){const e={};for(let t=0;t<i.length;t++){const n=bs(i[t]);for(const s in n)e[s]=n[s]}return e}function Ip(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const rf={clone:bs,merge:Yt};var Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class af extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new D,th=new Ge,nh=new Ge;class Vt extends af{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,th,nh),t.subVectors(nh,th)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ji=-90,Qi=1;class Np extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vt(Ji,Qi,e,t);s.layers=this.layers,this.add(s);const r=new Vt(Ji,Qi,e,t);r.layers=this.layers,this.add(r);const a=new Vt(Ji,Qi,e,t);a.layers=this.layers,this.add(a);const o=new Vt(Ji,Qi,e,t);o.layers=this.layers,this.add(o);const l=new Vt(Ji,Qi,e,t);l.layers=this.layers,this.add(l);const c=new Vt(Ji,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class of extends Ct{constructor(e=[],t=gs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Up extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new of(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Qn});r.uniforms.tEquirect.value=t;const a=new ze(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Gt),new Np(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class on extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fp={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ia{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=n}clone(){return new Ia(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mr extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class lf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qt=new D;class xr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Il extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let es;const Fs=new D,ts=new D,ns=new D,is=new Ge,Os=new Ge,cf=new qe,zr=new D,ks=new D,Vr=new D,ih=new Ge,po=new Ge,sh=new Ge;class rh extends vt{constructor(e=new Il){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lf(t,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new xr(n,3,0,!1)),es.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=es,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Gr(zr.set(-.5,-.5,0),ns,a,ts,s,r),Gr(ks.set(.5,-.5,0),ns,a,ts,s,r),Gr(Vr.set(.5,.5,0),ns,a,ts,s,r),ih.set(0,0),po.set(1,0),sh.set(1,1);let o=e.ray.intersectTriangle(zr,ks,Vr,!1,Fs);if(o===null&&(Gr(ks.set(-.5,.5,0),ns,a,ts,s,r),po.set(0,1),o=e.ray.intersectTriangle(zr,Vr,ks,!1,Fs),o===null))return;const l=e.ray.origin.distanceTo(Fs);l<e.near||l>e.far||t.push({distance:l,point:Fs.clone(),uv:mn.getInterpolation(Fs,zr,ks,Vr,ih,po,sh,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Gr(i,e,t,n,s,r){is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Os.x=r*is.x-s*is.y,Os.y=s*is.x+r*is.y):Os.copy(is),i.copy(e),i.x+=Os.x,i.y+=Os.y,i.applyMatrix4(cf)}const ah=new D,oh=new at,lh=new at,Op=new D,ch=new qe,Hr=new D,mo=new zn,hh=new qe,xo=new Pa;class kp extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dc,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hr),this.boundingBox.expandByPoint(Hr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hr),this.boundingSphere.expandByPoint(Hr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(s),e.ray.intersectsSphere(mo)!==!1&&(hh.copy(s).invert(),xo.copy(e.ray).applyMatrix4(hh),!(this.boundingBox!==null&&xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;oh.fromBufferAttribute(s.attributes.skinIndex,e),lh.fromBufferAttribute(s.attributes.skinWeight,e),ah.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=lh.getComponent(r);if(a!==0){const o=oh.getComponent(r);ch.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Op.copy(ah).applyMatrix4(ch),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class hf extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ac extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,h=wt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uh=new qe,Bp=new qe;class oc{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Bp;uh.multiplyMatrices(o,t[r]),uh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new oc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ac(t,e,e,an,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new hf),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Ll extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ss=new qe,fh=new qe,Wr=[],dh=new ri,zp=new qe,Bs=new ze,zs=new zn;class fa extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),dh.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(dh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),zs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),fh.multiplyMatrices(n,ss),Bs.matrixWorld=fh,Bs.raycast(e,Wr);for(let a=0,o=Wr.length;a<o;a++){const l=Wr[a];l.instanceId=r,l.object=this,t.push(l)}Wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(s*this.count),s,this.count,Jl,Sn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const go=new D,Vp=new D,Gp=new Je;class mi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=go.subVectors(n,t).cross(Vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(go),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gp.getNormalMatrix(e),s=this.coplanarPoint(go).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new zn,Hp=new Ge(.5,.5),Xr=new D;class lc{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],g=r[9],m=r[10],p=r[11],b=r[12],M=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,p-x,T-b).normalize(),s[1].setComponents(c+a,d+h,p+x,T+b).normalize(),s[2].setComponents(c+o,d+u,p+g,T+M).normalize(),s[3].setComponents(c-o,d-u,p-g,T-M).normalize(),n)s[4].setComponents(l,f,m,E).normalize(),s[5].setComponents(c-l,d-f,p-m,T-E).normalize();else if(s[4].setComponents(c-l,d-f,p-m,T-E).normalize(),t===On)s[5].setComponents(c+l,d+f,p+m,T+E).normalize();else if(t===ga)s[5].setComponents(l,f,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);const t=Hp.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Xr.x=s.normal.x>0?e.max.x:e.min.x,Xr.y=s.normal.y>0?e.max.y:e.min.y,Xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cc extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const va=new D,ba=new D,ph=new qe,Vs=new Pa,$r=new zn,_o=new D,mh=new D;class hc extends vt{constructor(e=new ot,t=new cc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)va.fromBufferAttribute(t,s-1),ba.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=va.distanceTo(ba);e.setAttribute("lineDistance",new Ze(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(s),$r.radius+=r,e.ray.intersectsSphere($r)===!1)return;ph.copy(s).invert(),Vs.copy(e.ray).applyMatrix4(ph);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=d,m=x-1;g<m;g+=c){const p=h.getX(g),b=h.getX(g+1),M=qr(this,e,Vs,l,p,b,g);M&&t.push(M)}if(this.isLineLoop){const g=h.getX(x-1),m=h.getX(d),p=qr(this,e,Vs,l,g,m,x-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let g=d,m=x-1;g<m;g+=c){const p=qr(this,e,Vs,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=qr(this,e,Vs,l,x-1,d,x-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(va.fromBufferAttribute(o,s),ba.fromBufferAttribute(o,r),t.distanceSqToSegment(va,ba,_o,mh)>n)return;_o.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_o);if(!(c<e.near||c>e.far))return{distance:c,point:mh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const xh=new D,gh=new D;class uf extends hc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xh.fromBufferAttribute(t,s),gh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xh.distanceTo(gh);e.setAttribute("lineDistance",new Ze(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wp extends hc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Rn extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _h=new qe,Dl=new Pa,Yr=new zn,jr=new D;class Bn extends vt{constructor(e=new ot,t=new Rn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,e.ray.intersectsSphere(Yr)===!1)return;_h.copy(s).invert(),Dl.copy(e.ray).applyMatrix4(_h);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=f,g=d;x<g;x++){const m=c.getX(x);jr.fromBufferAttribute(u,m),vh(jr,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=f,g=d;x<g;x++)jr.fromBufferAttribute(u,x),vh(jr,x,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function vh(i,e,t,n,s,r,a){const o=Dl.distanceSqToPoint(i);if(o<t){const l=new D;Dl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class uc extends Ct{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ff extends Ct{constructor(e,t,n=Oi,s,r,a,o=wt,l=wt,c,h=cr,u=1){if(h!==cr&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class df extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vr extends ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let x=0;const g=[],m=n/2;let p=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function b(){const E=new D,T=new D;let w=0;const C=(t-e)/n;for(let L=0;L<=r;L++){const y=[],v=L/r,P=v*(t-e)+e;for(let U=0;U<=s;U++){const F=U/s,W=F*l+o,I=Math.sin(W),O=Math.cos(W);T.x=P*I,T.y=-v*n+m,T.z=P*O,u.push(T.x,T.y,T.z),E.set(I,C,O).normalize(),f.push(E.x,E.y,E.z),d.push(F,1-v),y.push(x++)}g.push(y)}for(let L=0;L<s;L++)for(let y=0;y<r;y++){const v=g[y][L],P=g[y+1][L],U=g[y+1][L+1],F=g[y][L+1];(e>0||y!==0)&&(h.push(v,P,F),w+=3),(t>0||y!==r-1)&&(h.push(P,U,F),w+=3)}c.addGroup(p,w,0),p+=w}function M(E){const T=x,w=new Ge,C=new D;let L=0;const y=E===!0?e:t,v=E===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),x++;const P=x;for(let U=0;U<=s;U++){const W=U/s*l+o,I=Math.cos(W),O=Math.sin(W);C.x=y*O,C.y=m*v,C.z=y*I,u.push(C.x,C.y,C.z),f.push(0,v,0),w.x=I*.5+.5,w.y=O*.5*v+.5,d.push(w.x,w.y),x++}for(let U=0;U<s;U++){const F=T+U,W=P+U;E===!0?h.push(W,W+1,F):h.push(W+1,W,F),L+=3}c.addGroup(p,L,E===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class La extends vr{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new La(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fc extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const M=new D,E=new D,T=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],E),d(t[w+2],T),l(M,E,T,b)}function l(b,M,E,T){const w=T+1,C=[];for(let L=0;L<=w;L++){C[L]=[];const y=b.clone().lerp(E,L/w),v=M.clone().lerp(E,L/w),P=w-L;for(let U=0;U<=P;U++)U===0&&L===w?C[L][U]=y:C[L][U]=y.clone().lerp(v,U/P)}for(let L=0;L<w;L++)for(let y=0;y<2*(w-L)-1;y++){const v=Math.floor(y/2);y%2===0?(f(C[L][v+1]),f(C[L+1][v]),f(C[L][v])):(f(C[L][v+1]),f(C[L+1][v+1]),f(C[L+1][v]))}}function c(b){const M=new D;for(let E=0;E<r.length;E+=3)M.x=r[E+0],M.y=r[E+1],M.z=r[E+2],M.normalize().multiplyScalar(b),r[E+0]=M.x,r[E+1]=M.y,r[E+2]=M.z}function h(){const b=new D;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const E=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(E,1-T)}x(),u()}function u(){for(let b=0;b<a.length;b+=6){const M=a[b+0],E=a[b+2],T=a[b+4],w=Math.max(M,E,T),C=Math.min(M,E,T);w>.9&&C<.1&&(M<.2&&(a[b+0]+=1),E<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){const E=b*3;M.x=e[E+0],M.y=e[E+1],M.z=e[E+2]}function x(){const b=new D,M=new D,E=new D,T=new D,w=new Ge,C=new Ge,L=new Ge;for(let y=0,v=0;y<r.length;y+=9,v+=6){b.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),E.set(r[y+6],r[y+7],r[y+8]),w.set(a[v+0],a[v+1]),C.set(a[v+2],a[v+3]),L.set(a[v+4],a[v+5]),T.copy(b).add(M).add(E).divideScalar(3);const P=m(T);g(w,v+0,b,P),g(C,v+2,M,P),g(L,v+4,E,P)}}function g(b,M,E,T){T<0&&b.x===1&&(a[M]=b.x-1),E.x===0&&E.z===0&&(a[M]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fc(e.vertices,e.indices,e.radius,e.details)}}class dc extends fc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dc(e.radius,e.detail)}}class Wt extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){const b=p*f-a;for(let M=0;M<c;M++){const E=M*u-r;x.push(E,-b,0),g.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const M=b+c*p,E=b+c*(p+1),T=b+1+c*(p+1),w=b+1+c*p;d.push(M,E,w),d.push(E,T,w)}this.setIndex(d),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ms extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){const b=[],M=p/n;let E=0;p===0&&a===0?E=.5/t:p===n&&l===Math.PI&&(E=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+M*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(w+E,1-M),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){const M=h[p][b+1],E=h[p][b],T=h[p+1][b],w=h[p+1][b+1];(p!==0||a>0)&&d.push(M,E,w),(p!==n-1||l<Math.PI)&&d.push(E,T,w)}this.setIndex(d),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Da extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vn extends Da{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Xp extends ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Na extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $p extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qp extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Kr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jp(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function bh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function pf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class br{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Kp extends br{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,o=2*t-n;break;case Fc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:a=e,l=2*n-t;break;case Fc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-f*m+2*f*g-f*x,b=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,M=(-1-d)*m+(1.5+d)*g+.5*x,E=d*m-d*g;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+b*a[c+T]+M*a[l+T]+E*a[u+T];return r}}class Zp extends br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class Jp extends br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Pn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Yp(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){const g=t[u+x];if(g!==t[f+x]||g!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=fr;class As extends Pn{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=ur;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class mf extends Pn{constructor(e,t,n,s){super(e,t,n,s)}}mf.prototype.ValueTypeName="color";class ys extends Pn{constructor(e,t,n,s){super(e,t,n,s)}}ys.prototype.ValueTypeName="number";class Qp extends br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Ss extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qp(this.times,this.values,this.getValueSize(),e)}}Ss.prototype.ValueTypeName="quaternion";Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Rs extends Pn{constructor(e,t,n){super(e,t,n)}}Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ur;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ts extends Pn{constructor(e,t,n,s){super(e,t,n,s)}}Ts.prototype.ValueTypeName="vector";class e0{constructor(e="",t=-1,n=[],s=Od){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(n0(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=jp(l);l=bh(l,1,h),c=bh(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ys(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Fe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return et("AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,x,g){if(d.length!==0){const m=[],p=[];pf(d,m,p,x),m.length!==0&&g.push(new u(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let g=0;g<f[x].morphTargets.length;g++)d[f[x].morphTargets[g]]=-1;for(const g in d){const m=[],p=[];for(let b=0;b!==f[x].morphTargets.length;++b){const M=f[x];m.push(M.time),p.push(M.morphTarget===g?1:0)}s.push(new ys(".morphTargetInfluence["+g+"]",m,p))}l=d.length*a}else{const d=".bones["+t[u].name+"]";n(Ts,d+".position",f,"pos",s),n(Ss,d+".quaternion",f,"rot",s),n(Ts,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function t0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ys;case"vector":case"vector2":case"vector3":case"vector4":return Ts;case"color":return mf;case"quaternion":return Ss;case"bool":case"boolean":return As;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function n0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=t0(i.type);if(i.times===void 0){const t=[],n=[];pf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Jn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class i0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const s0=new i0;class Cs{constructor(e){this.manager=e!==void 0?e:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class r0 extends Error{constructor(e,t){super(e),this.response=t}}class xf extends Cs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Jn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:n,onError:s});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=qn[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,x=d!==0;let g=0;const m=new ReadableStream({start(p){b();function b(){u.read().then(({done:M,value:E})=>{if(M)p.close();else{g+=E.byteLength;const T=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:d});for(let w=0,C=h.length;w<C;w++){const L=h[w];L.onProgress&&L.onProgress(T)}p.enqueue(E),b()}},M=>{p.error(M)})}}});return new Response(m)}else throw new r0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(x=>d.decode(x))}}}).then(c=>{Jn.add(`file:${e}`,c);const h=qn[e];delete qn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=qn[e];if(h===void 0)throw this.manager.itemError(e),c;delete qn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const rs=new WeakMap;class a0 extends Cs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Jn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rs.get(a);u===void 0&&(u=[],rs.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=dr("img");function l(){h(),t&&t(this);const u=rs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}rs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Jn.remove(`image:${e}`);const f=rs.get(this)||[];for(let d=0;d<f.length;d++){const x=f[d];x.onError&&x.onError(u)}rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Jn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class pc extends Cs{constructor(e){super(e)}load(e,t,n,s){const r=new Ct,a=new a0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ua extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class gf extends Ua{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const vo=new qe,Mh=new D,yh=new D;class mc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mh),yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yh),t.updateMatrixWorld(),vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class o0 extends mc{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class xc extends Ua{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new o0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Sh=new qe,Gs=new D,bo=new D;class l0 extends mc{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gs),bo.copy(n.position),bo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bo),n.updateMatrixWorld(),s.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,n.coordinateSystem,n.reversedDepth)}}class Nl extends Ua{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new l0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Fa extends af{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class c0 extends mc{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _f extends Ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new c0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class nr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Mo=new WeakMap;class h0 extends Cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Jn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Mo.has(a)===!0)s&&s(Mo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Mo.set(l,c),Jn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Jn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class u0 extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const gc="\\[\\]\\.:\\/",f0=new RegExp("["+gc+"]","g"),_c="[^"+gc+"]",d0="[^"+gc.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",_c),m0=/(WCOD+)?/.source.replace("WCOD",d0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),_0=new RegExp("^"+p0+m0+x0+g0+"$"),v0=["material","materials","bones","map"];class b0{constructor(e,t,n){const s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(e){const t=_0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=b0;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Th(i,e,t,n){const s=M0(n);switch(t){case Yu:return i*e;case Jl:return i*e/s.components*s.byteLength;case Ql:return i*e/s.components*s.byteLength;case ec:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case ju:return i*e*3/s.components*s.byteLength;case an:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case rl:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case Sl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Al:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M0(i){switch(i){case wn:case Wu:return{byteLength:1,components:1};case or:case Xu:case Bi:return{byteLength:2,components:1};case Kl:case Zl:return{byteLength:2,components:4};case Oi:case jl:case Sn:return{byteLength:4,components:1};case $u:case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function y0(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){const x=u[f],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){const g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Mm=`uniform sampler2D dfgLUT;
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
}`,ym=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:S0,alphahash_pars_fragment:T0,alphamap_fragment:E0,alphamap_pars_fragment:w0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:V0,color_fragment:G0,color_pars_fragment:H0,color_pars_vertex:W0,color_vertex:X0,common:$0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:j0,displacementmap_vertex:K0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:Q0,colorspace_pars_fragment:em,envmap_fragment:tm,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:xm,lights_toon_pars_fragment:gm,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:bm,lights_physical_pars_fragment:Mm,lights_fragment_begin:ym,lights_fragment_maps:Sm,lights_fragment_end:Tm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:km,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:Vm,normal_pars_fragment:Gm,normal_pars_vertex:Hm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:jm,opaque_fragment:Km,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:Qm,dithering_fragment:ex,dithering_pars_fragment:tx,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ax,shadowmask_pars_fragment:ox,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:fx,specularmap_pars_fragment:dx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:xx,transmission_pars_fragment:gx,uv_pars_fragment:_x,uv_pars_vertex:vx,uv_vertex:bx,worldpos_vertex:Mx,background_vert:yx,background_frag:Sx,backgroundCube_vert:Tx,backgroundCube_frag:Ex,cube_vert:wx,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distanceRGBA_vert:Px,distanceRGBA_frag:Ix,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Nx,linedashed_frag:Ux,meshbasic_vert:Fx,meshbasic_frag:Ox,meshlambert_vert:kx,meshlambert_frag:Bx,meshmatcap_vert:zx,meshmatcap_frag:Vx,meshnormal_vert:Gx,meshnormal_frag:Hx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:$x,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:jx,points_vert:Kx,points_frag:Zx,shadow_vert:Jx,shadow_frag:Qx,sprite_vert:eg,sprite_frag:tg},ge={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Un={basic:{uniforms:Yt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Yt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new _e(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Yt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Yt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Yt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new _e(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Yt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Yt([ge.points,ge.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Yt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Yt([ge.common,ge.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Yt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Yt([ge.sprite,ge.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Yt([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Yt([ge.lights,ge.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Un.physical={uniforms:Yt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Zr={r:0,b:0,g:0},Ci=new cn,ng=new qe;function ig(i,e,t,n,s,r,a){const o=new _e(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function x(M){let E=M.isScene===!0?M.background:null;return E&&E.isTexture&&(E=(M.backgroundBlurriness>0?t:e).get(E)),E}function g(M){let E=!1;const T=x(M);T===null?p(o,l):T&&T.isColor&&(p(T,1),E=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,E){const T=x(E);T&&(T.isCubeTexture||T.mapping===Ra)?(h===void 0&&(h=new ze(new ai(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:bs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(E.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(Ci)),h.material.toneMapped=st.getTransfer(T.colorSpace)!==mt,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ze(new Wt(2,2),new An({name:"BackgroundMaterial",uniforms:bs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=st.getTransfer(T.colorSpace)!==mt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,E){M.getRGB(Zr,sf(i)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,E,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),l=E,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:g,addToRenderList:m,dispose:b}}function sg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(v,P,U,F,W){let I=!1;const O=u(F,U,P);r!==O&&(r=O,c(r.object)),I=d(v,F,U,W),I&&x(v,F,U,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,E(v,P,U,F),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,P,U){const F=U.wireframe===!0;let W=n[v.id];W===void 0&&(W={},n[v.id]=W);let I=W[P.id];I===void 0&&(I={},W[P.id]=I);let O=I[F];return O===void 0&&(O=f(l()),I[F]=O),O}function f(v){const P=[],U=[],F=[];for(let W=0;W<t;W++)P[W]=0,U[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:F,object:v,attributes:{},index:null}}function d(v,P,U,F){const W=r.attributes,I=P.attributes;let O=0;const K=U.getAttributes();for(const H in K)if(K[H].location>=0){const re=W[H];let Ae=I[H];if(Ae===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Ae=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Ae=v.instanceColor)),re===void 0||re.attribute!==Ae||Ae&&re.data!==Ae.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function x(v,P,U,F){const W={},I=P.attributes;let O=0;const K=U.getAttributes();for(const H in K)if(K[H].location>=0){let re=I[H];re===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(re=v.instanceColor));const Ae={};Ae.attribute=re,re&&re.data&&(Ae.data=re.data),W[H]=Ae,O++}r.attributes=W,r.attributesNum=O,r.index=F}function g(){const v=r.newAttributes;for(let P=0,U=v.length;P<U;P++)v[P]=0}function m(v){p(v,0)}function p(v,P){const U=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;U[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),W[v]!==P&&(i.vertexAttribDivisor(v,P),W[v]=P)}function b(){const v=r.newAttributes,P=r.enabledAttributes;for(let U=0,F=P.length;U<F;U++)P[U]!==v[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function M(v,P,U,F,W,I,O){O===!0?i.vertexAttribIPointer(v,P,U,W,I):i.vertexAttribPointer(v,P,U,F,W,I)}function E(v,P,U,F){g();const W=F.attributes,I=U.getAttributes(),O=P.defaultAttributeValues;for(const K in I){const H=I[K];if(H.location>=0){let ae=W[K];if(ae===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),ae!==void 0){const re=ae.normalized,Ae=ae.itemSize,Xe=e.get(ae);if(Xe===void 0)continue;const V=Xe.buffer,He=Xe.type,je=Xe.bytesPerElement,Z=He===i.INT||He===i.UNSIGNED_INT||ae.gpuType===jl;if(ae.isInterleavedBufferAttribute){const te=ae.data,ve=te.stride,we=ae.offset;if(te.isInstancedInterleavedBuffer){for(let J=0;J<H.locationSize;J++)p(H.location+J,te.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,V);for(let J=0;J<H.locationSize;J++)M(H.location+J,Ae/H.locationSize,He,re,ve*je,(we+Ae/H.locationSize*J)*je,Z)}else{if(ae.isInstancedBufferAttribute){for(let te=0;te<H.locationSize;te++)p(H.location+te,ae.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let te=0;te<H.locationSize;te++)m(H.location+te);i.bindBuffer(i.ARRAY_BUFFER,V);for(let te=0;te<H.locationSize;te++)M(H.location+te,Ae/H.locationSize,He,re,Ae*je,Ae/H.locationSize*te*je,Z)}}else if(O!==void 0){const re=O[K];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(H.location,re);break;case 3:i.vertexAttrib3fv(H.location,re);break;case 4:i.vertexAttrib4fv(H.location,re);break;default:i.vertexAttrib1fv(H.location,re)}}}}b()}function T(){L();for(const v in n){const P=n[v];for(const U in P){const F=P[U];for(const W in F)h(F[W].object),delete F[W];delete P[U]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const P=n[v.id];for(const U in P){const F=P[U];for(const W in F)h(F[W].object),delete F[W];delete P[U]}delete n[v.id]}function C(v){for(const P in n){const U=n[P];if(U[v.id]===void 0)continue;const F=U[v.id];for(const W in F)h(F[W].object),delete F[W];delete U[v.id]}}function L(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function rg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)a(c[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ag(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==an&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Sn&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:T,maxSamples:w}}function og(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new mi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,M=b*4;let E=p.clippingState||null;l.value=E,E=h(x,f,M,d);for(let T=0;T!==M;++T)E[T]=t[T];p.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,x!==!0||m===null){const p=d+g*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,E=d;M!==g;++M,E+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function lg(i){let e=new WeakMap;function t(a,o){return o===Qo?a.mapping=gs:o===el&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qo||o===el)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Up(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const _i=4,Eh=[.125,.215,.35,.446,.526,.582],Ni=20,cg=256,Hs=new Fa,wh=new _e;let yo=null,So=0,To=0,Eo=!1;const hg=new D;class Ma{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=hg}=r;yo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yo,So,To),this._renderer.xr.enabled=Eo,e.scissorTest=!1,as(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:Bi,format:an,colorSpace:Xt,depthBuffer:!1},s=Ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ug(r)),this._blurMaterial=dg(r,e,t),this._ggxMaterial=fg(r,e,t)}return s}_compileMaterial(e){const t=new ze(new ot,e);this._renderer.compile(t,Hs)}_sceneToCubeUV(e,t,n,s,r){const l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(wh),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ze(new ai,new Ht({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let p=!1;const b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(wh),p=!0);for(let M=0;M<6;M++){const E=M%3;E===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):E===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const T=this._cubeSize;as(s,E*T,M>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===gs||e.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;as(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Hs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,d=u*f,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-_i?n-x+_i:0),p=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=x-t,as(r,m,p,3*g,2*g),s.setRenderTarget(r),s.render(o,Hs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,as(e,m,p,3*g,2*g),s.setRenderTarget(e),s.render(o,Hs)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Ni;m>Ni&&Fe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);const p=[];let b=0;for(let C=0;C<Ni;++C){const L=C/g,y=Math.exp(-L*L/2);p.push(y),C===0?b+=y:C<m&&(b+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-n;const E=this._sizeLods[s],T=3*E*(s>M-_i?s-M+_i:0),w=4*(this._cubeSize-E);as(t,T,w,3*E,2*E),l.setRenderTarget(t),l.render(u,Hs)}}function ug(i){const e=[],t=[],n=[];let s=i;const r=i-_i+1+Eh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-_i?l=Eh[a-i+_i-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,g=3,m=2,p=1,b=new Float32Array(g*x*d),M=new Float32Array(m*x*d),E=new Float32Array(p*x*d);for(let w=0;w<d;w++){const C=w%3*2/3-1,L=w>2?0:-1,y=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(y,g*x*w),M.set(f,m*x*w);const v=[w,w,w,w,w,w];E.set(v,p*x*w)}const T=new ot;T.setAttribute("position",new Mt(b,g)),T.setAttribute("uv",new Mt(M,m)),T.setAttribute("faceIndex",new Mt(E,p)),n.push(new ze(T,null)),s>_i&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Ah(i,e,t){const n=new ii(i,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function as(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function fg(i,e,t){return new An({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function dg(i,e,t){const n=new Float32Array(Ni),s=new D(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Rh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ch(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Oa(){return`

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
	`}function pg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qo||l===el,h=l===gs||l===_s;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ma(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ma(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function mg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&pr("WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,x=u.attributes.position;let g=0;if(d!==null){const b=d.array;g=d.version;for(let M=0,E=b.length;M<E;M+=3){const T=b[M+0],w=b[M+1],C=b[M+2];f.push(T,w,w,C,C,T)}}else if(x!==void 0){const b=x.array;g=x.version;for(let M=0,E=b.length/3-1;M<E;M+=3){const T=M+0,w=M+1,C=M+2;f.push(T,w,w,C,C,T)}}else return;const m=new(Ju(f)?nf:tf)(f,1);m.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*a,x),t.update(d,n,x))}function h(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function u(f,d,x,g){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,x);let p=0;for(let b=0;b<x;b++)p+=d[b]*g[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _g(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vg(i,e,t){const n=new WeakMap,s=new at;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let v=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var d=v;f!==void 0&&f.texture.dispose();const x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let E=0;x===!0&&(E=1),g===!0&&(E=2),m===!0&&(E=3);let T=o.attributes.position.count*E,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const C=new Float32Array(T*w*4*u),L=new rc(C,T,w,u);L.type=Sn,L.needsUpdate=!0;const y=E*4;for(let P=0;P<u;P++){const U=p[P],F=b[P],W=M[P],I=T*w*4*P;for(let O=0;O<U.count;O++){const K=O*y;x===!0&&(s.fromBufferAttribute(U,O),C[I+K+0]=s.x,C[I+K+1]=s.y,C[I+K+2]=s.z,C[I+K+3]=0),g===!0&&(s.fromBufferAttribute(F,O),C[I+K+4]=s.x,C[I+K+5]=s.y,C[I+K+6]=s.z,C[I+K+7]=0),m===!0&&(s.fromBufferAttribute(W,O),C[I+K+8]=s.x,C[I+K+9]=s.y,C[I+K+10]=s.z,C[I+K+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Ge(T,w)},n.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];const g=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function bg(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const bf=new Ct,Ph=new ff(1,1),Mf=new rc,yf=new vp,Sf=new of,Ih=[],Lh=[],Dh=new Float32Array(16),Nh=new Float32Array(9),Uh=new Float32Array(4);function Ps(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ka(i,e){let t=Lh[e];t===void 0&&(t=new Int32Array(e),Lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Eg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),It(t,n)}}function wg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),It(t,n)}}function Ag(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),It(t,n)}}function Rg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Lg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Fg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ph.compareFunction=Zu,r=Ph):r=bf,t.setTexture2D(e||r,s)}function Og(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yf,s)}function kg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Sf,s)}function Bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mf,s)}function zg(i){switch(i){case 5126:return Mg;case 35664:return yg;case 35665:return Sg;case 35666:return Tg;case 35674:return Eg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Bg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Gg(i,e){const t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function Hg(i,e){const t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function Wg(i,e){const t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Xg(i,e){const t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $g(i,e){const t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qg(i,e){const t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yg(i,e){i.uniform1iv(this.addr,e)}function jg(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function Zg(i,e){i.uniform4iv(this.addr,e)}function Jg(i,e){i.uniform1uiv(this.addr,e)}function Qg(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){const n=this.cache,s=e.length,r=ka(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||bf,r[a])}function i_(i,e,t){const n=this.cache,s=e.length,r=ka(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yf,r[a])}function s_(i,e,t){const n=this.cache,s=e.length,r=ka(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Sf,r[a])}function r_(i,e,t){const n=this.cache,s=e.length,r=ka(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mf,r[a])}function a_(i){switch(i){case 5126:return Vg;case 35664:return Gg;case 35665:return Hg;case 35666:return Wg;case 35674:return Xg;case 35675:return $g;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return jg;case 35668:case 35672:return Kg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Qg;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}class o_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zg(t.type)}}class l_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}}class c_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function Fh(i,e){i.seq.push(e),i.map[e.id]=e}function h_(i,e,t){const n=i.name,s=n.length;for(wo.lastIndex=0;;){const r=wo.exec(n),a=wo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fh(t,c===void 0?new o_(o,i,e):new l_(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new c_(o),Fh(t,u)),t=u}}}class da{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);h_(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Oh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const u_=37297;let f_=0;function d_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const kh=new Je;function p_(i){st._getMatrix(kh,st.workingColorSpace,i);const e=`mat3( ${kh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(e),o)}else return r}function m_(i,e){const t=p_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x_(i,e){let t;switch(e){case Cd:t="Linear";break;case Pd:t="Reinhard";break;case Id:t="Cineon";break;case Ld:t="ACESFilmic";break;case Nd:t="AgX";break;case Ud:t="Neutral";break;case Dd:t="Custom";break;default:Fe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jr=new D;function g_(){st.getLuminanceCoefficients(Jr);const i=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function v_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qs(i){return i!==""}function zh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(M_,S_)}const y_=new Map;function S_(i,e){let t=Qe[e];if(t===void 0){const n=y_.get(e);if(n!==void 0)t=Qe[n],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}const T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(T_,E_)}function E_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function w_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ld?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function A_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case _s:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _s:e="ENVMAP_MODE_REFRACTION";break}return e}function C_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Aa:e="ENVMAP_BLENDING_MULTIPLY";break;case Ad:e="ENVMAP_BLENDING_MIX";break;case Rd:e="ENVMAP_BLENDING_ADD";break}return e}function P_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function I_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=w_(t),c=A_(t),h=R_(t),u=C_(t),f=P_(t),d=__(t),x=v_(r),g=s.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Mi?x_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,m_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=Ul(a),a=zh(a,t),a=Vh(a,t),o=Ul(o),o=zh(o,t),o=Vh(o,t),a=Gh(a),o=Gh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+m+a,E=b+p+o,T=Oh(s,s.VERTEX_SHADER,M),w=Oh(s,s.FRAGMENT_SHADER,E);s.attachShader(g,T),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(P){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(T)||"",W=s.getShaderInfoLog(w)||"",I=U.trim(),O=F.trim(),K=W.trim();let H=!0,ae=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,w);else{const re=Bh(s,T,"vertex"),Ae=Bh(s,w,"fragment");et("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+re+`
`+Ae)}else I!==""?Fe("WebGLProgram: Program Info Log:",I):(O===""||K==="")&&(ae=!1);ae&&(P.diagnostics={runnable:H,programLog:I,vertexShader:{log:O,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(T),s.deleteShader(w),L=new da(s,g),y=b_(s,g)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,u_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}let L_=0;class D_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new N_(e),t.set(e,n)),n}}class N_{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}}function U_(i,e,t,n,s,r,a){const o=new Qu,l=new D_,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,P,U,F){const W=U.fog,I=F.geometry,O=y.isMeshStandardMaterial?U.environment:null,K=(y.isMeshStandardMaterial?t:e).get(y.envMap||O),H=K&&K.mapping===Ra?K.image.height:null,ae=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&Fe("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const re=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Ae=re!==void 0?re.length:0;let Xe=0;I.morphAttributes.position!==void 0&&(Xe=1),I.morphAttributes.normal!==void 0&&(Xe=2),I.morphAttributes.color!==void 0&&(Xe=3);let V,He,je,Z;if(ae){const ft=Un[ae];V=ft.vertexShader,He=ft.fragmentShader}else V=y.vertexShader,He=y.fragmentShader,l.update(y),je=l.getVertexShaderID(y),Z=l.getFragmentShaderID(y);const te=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),we=F.isInstancedMesh===!0,J=F.isBatchedMesh===!0,Re=!!y.map,gt=!!y.matcap,G=!!K,j=!!y.aoMap,A=!!y.lightMap,oe=!!y.bumpMap,xe=!!y.normalMap,fe=!!y.displacementMap,le=!!y.emissiveMap,Ye=!!y.metalnessMap,Se=!!y.roughnessMap,Ne=y.anisotropy>0,R=y.clearcoat>0,_=y.dispersion>0,z=y.iridescence>0,Q=y.sheen>0,se=y.transmission>0,$=Ne&&!!y.anisotropyMap,Ce=R&&!!y.clearcoatMap,de=R&&!!y.clearcoatNormalMap,De=R&&!!y.clearcoatRoughnessMap,Le=z&&!!y.iridescenceMap,Y=z&&!!y.iridescenceThicknessMap,ie=Q&&!!y.sheenColorMap,be=Q&&!!y.sheenRoughnessMap,Oe=!!y.specularMap,Me=!!y.specularColorMap,Ue=!!y.specularIntensityMap,N=se&&!!y.transmissionMap,me=se&&!!y.thicknessMap,pe=!!y.gradientMap,he=!!y.alphaMap,ce=y.alphaTest>0,ne=!!y.alphaHash,Pe=!!y.extensions;let $e=Mi;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&($e=i.toneMapping);const bt={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:He,defines:y.defines,customVertexShaderID:je,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:J,batchingColor:J&&F._colorsTexture!==null,instancing:we,instancingColor:we&&F.instanceColor!==null,instancingMorph:we&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Xt,alphaToCoverage:!!y.alphaToCoverage,map:Re,matcap:gt,envMap:G,envMapMode:G&&K.mapping,envMapCubeUVHeight:H,aoMap:j,lightMap:A,bumpMap:oe,normalMap:xe,displacementMap:f&&fe,emissiveMap:le,normalMapObjectSpace:xe&&y.normalMapType===Vd,normalMapTangentSpace:xe&&y.normalMapType===Ca,metalnessMap:Ye,roughnessMap:Se,anisotropy:Ne,anisotropyMap:$,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:de,clearcoatRoughnessMap:De,dispersion:_,iridescence:z,iridescenceMap:Le,iridescenceThicknessMap:Y,sheen:Q,sheenColorMap:ie,sheenRoughnessMap:be,specularMap:Oe,specularColorMap:Me,specularIntensityMap:Ue,transmission:se,transmissionMap:N,thicknessMap:me,gradientMap:pe,opaque:y.transparent===!1&&y.blending===us&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:ce,alphaHash:ne,combine:y.combine,mapUv:Re&&g(y.map.channel),aoMapUv:j&&g(y.aoMap.channel),lightMapUv:A&&g(y.lightMap.channel),bumpMapUv:oe&&g(y.bumpMap.channel),normalMapUv:xe&&g(y.normalMap.channel),displacementMapUv:fe&&g(y.displacementMap.channel),emissiveMapUv:le&&g(y.emissiveMap.channel),metalnessMapUv:Ye&&g(y.metalnessMap.channel),roughnessMapUv:Se&&g(y.roughnessMap.channel),anisotropyMapUv:$&&g(y.anisotropyMap.channel),clearcoatMapUv:Ce&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(y.sheenRoughnessMap.channel),specularMapUv:Oe&&g(y.specularMap.channel),specularColorMapUv:Me&&g(y.specularColorMap.channel),specularIntensityMapUv:Ue&&g(y.specularIntensityMap.channel),transmissionMapUv:N&&g(y.transmissionMap.channel),thicknessMapUv:me&&g(y.thicknessMap.channel),alphaMapUv:he&&g(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(xe||Ne),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(Re||he),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Xe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Re&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:le&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===rn,flipSided:y.side===Ut,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&y.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function p(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)v.push(P),v.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(b(v,y),M(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function b(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function M(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function E(y){const v=x[y.type];let P;if(v){const U=Un[v];P=rf.clone(U.uniforms)}else P=y.uniforms;return P}function T(y,v){let P;for(let U=0,F=h.length;U<F;U++){const W=h[U];if(W.cacheKey===v){P=W,++P.usedTimes;break}}return P===void 0&&(P=new I_(i,v,y,r),h.push(P)),P}function w(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function C(y){l.remove(y)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:L}}function F_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,x,g,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,f,d,x,g,m){const p=a(u,f,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,x,g,m){const p=a(u,f,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||O_),n.length>1&&n.sort(f||Wh),s.length>1&&s.sort(f||Wh)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function k_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Xh,i.set(n,[a])):s>=r.length?(a=new Xh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new _e};break;case"SpotLight":t={position:new D,direction:new D,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function z_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let V_=0;function G_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H_(i){const e=new B_,t=z_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new qe,a=new qe;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,b=0,M=0,E=0,T=0,w=0,C=0;c.sort(G_);for(let y=0,v=c.length;y<v;y++){const P=c[y],U=P.color,F=P.intensity,W=P.distance,I=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*F,u+=U.g*F,f+=U.b*F;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],F);C++}else if(P.isDirectionalLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,H=t.get(P);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=P.shadow.matrix,b++}n.directional[d]=O,d++}else if(P.isSpotLight){const O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(U).multiplyScalar(F),O.distance=W,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[g]=O;const K=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,K.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[g]=K.matrix,P.castShadow){const H=t.get(P);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=I,E++}g++}else if(P.isRectAreaLight){const O=e.get(P);O.color.copy(U).multiplyScalar(F),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=O,m++}else if(P.isPointLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){const K=P.shadow,H=t.get(P);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=I,n.pointShadowMatrix[x]=P.shadow.matrix,M++}n.point[x]=O,x++}else if(P.isHemisphereLight){const O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(F),O.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==x||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==M||L.numSpotShadows!==E||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=E+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,L.directionalLength=d,L.pointLength=x,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=M,L.numSpotShadows=E,L.numSpotMaps=T,L.numLightProbes=C,n.version=V_++)}function l(c,h){let u=0,f=0,d=0,x=0,g=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const M=c[p];if(M.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(M.isSpotLight){const E=n.spot[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function $h(i){const e=new H_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function W_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new $h(i),e.set(s,[o])):r>=a.length?(o=new $h(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`;function q_(i,e,t){let n=new lc;const s=new Ge,r=new Ge,a=new at,o=new $p({depthPacking:zd}),l=new qp,c={},h=t.maxTextureSize,u={[ti]:Ut,[Ut]:ti,[rn]:rn},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:X_,fragmentShader:$_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const x=new ot;x.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ze(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(w,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Qn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==Kn&&this.type===Kn,W=p===Kn&&this.type!==Kn;for(let I=0,O=w.length;I<O;I++){const K=w[I],H=K.shadow;if(H===void 0){Fe("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ae=H.getFrameExtents();if(s.multiply(ae),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,H.mapSize.y=r.y)),H.map===null||F===!0||W===!0){const Ae=this.type!==Kn?{minFilter:wt,magFilter:wt}:{};H.map!==null&&H.map.dispose(),H.map=new ii(s.x,s.y,Ae),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const re=H.getViewportCount();for(let Ae=0;Ae<re;Ae++){const Xe=H.getViewport(Ae);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),U.viewport(a),H.updateMatrices(K,Ae),n=H.getFrustum(),E(C,L,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Kn&&b(H,L),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,P)};function b(w,C){const L=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ii(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,L,d,g,null)}function M(w,C,L,y){let v=null;const P=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)v=P;else if(v=L.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=v.uuid,F=C.uuid;let W=c[U];W===void 0&&(W={},c[U]=W);let I=W[F];I===void 0&&(I=v.clone(),W[F]=I,C.addEventListener("dispose",T)),v=I}if(v.visible=C.visible,v.wireframe=C.wireframe,y===Kn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const U=i.properties.get(v);U.light=L}return v}function E(w,C,L,y,v){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Kn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const F=e.update(w),W=w.material;if(Array.isArray(W)){const I=F.groups;for(let O=0,K=I.length;O<K;O++){const H=I[O],ae=W[H.materialIndex];if(ae&&ae.visible){const re=M(w,ae,y,v);w.onBeforeShadow(i,w,C,L,F,re,H),i.renderBufferDirect(L,null,F,re,w,H),w.onAfterShadow(i,w,C,L,F,re,H)}}}else if(W.visible){const I=M(w,W,y,v);w.onBeforeShadow(i,w,C,L,F,I,null),i.renderBufferDirect(L,null,F,I,w,null),w.onAfterShadow(i,w,C,L,F,I,null)}}const U=w.children;for(let F=0,W=U.length;F<W;F++)E(U[F],C,L,y,v)}function T(w){w.target.removeEventListener("dispose",T);for(const L in c){const y=c[L],v=w.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const Y_={[$o]:qo,[Yo]:Zo,[jo]:Jo,[xs]:Ko,[qo]:$o,[Zo]:Yo,[Jo]:jo,[Ko]:xs};function j_(i,e){function t(){let N=!1;const me=new at;let pe=null;const he=new at(0,0,0,0);return{setMask:function(ce){pe!==ce&&!N&&(i.colorMask(ce,ce,ce,ce),pe=ce)},setLocked:function(ce){N=ce},setClear:function(ce,ne,Pe,$e,bt){bt===!0&&(ce*=$e,ne*=$e,Pe*=$e),me.set(ce,ne,Pe,$e),he.equals(me)===!1&&(i.clearColor(ce,ne,Pe,$e),he.copy(me))},reset:function(){N=!1,pe=null,he.set(-1,0,0,0)}}}function n(){let N=!1,me=!1,pe=null,he=null,ce=null;return{setReversed:function(ne){if(me!==ne){const Pe=e.get("EXT_clip_control");ne?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),me=ne;const $e=ce;ce=null,this.setClear($e)}},getReversed:function(){return me},setTest:function(ne){ne?te(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ne){pe!==ne&&!N&&(i.depthMask(ne),pe=ne)},setFunc:function(ne){if(me&&(ne=Y_[ne]),he!==ne){switch(ne){case $o:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ne}},setLocked:function(ne){N=ne},setClear:function(ne){ce!==ne&&(me&&(ne=1-ne),i.clearDepth(ne),ce=ne)},reset:function(){N=!1,pe=null,he=null,ce=null,me=!1}}}function s(){let N=!1,me=null,pe=null,he=null,ce=null,ne=null,Pe=null,$e=null,bt=null;return{setTest:function(ft){N||(ft?te(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(ft){me!==ft&&!N&&(i.stencilMask(ft),me=ft)},setFunc:function(ft,In,gn){(pe!==ft||he!==In||ce!==gn)&&(i.stencilFunc(ft,In,gn),pe=ft,he=In,ce=gn)},setOp:function(ft,In,gn){(ne!==ft||Pe!==In||$e!==gn)&&(i.stencilOp(ft,In,gn),ne=ft,Pe=In,$e=gn)},setLocked:function(ft){N=ft},setClear:function(ft){bt!==ft&&(i.clearStencil(ft),bt=ft)},reset:function(){N=!1,me=null,pe=null,he=null,ce=null,ne=null,Pe=null,$e=null,bt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,b=null,M=null,E=null,T=null,w=null,C=new _e(0,0,0),L=0,y=!1,v=null,P=null,U=null,F=null,W=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,K=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=K>=2);let ae=null,re={};const Ae=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),V=new at().fromArray(Ae),He=new at().fromArray(Xe);function je(N,me,pe,he){const ce=new Uint8Array(4),ne=i.createTexture();i.bindTexture(N,ne),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<pe;Pe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(me+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ne}const Z={};Z[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(xs),oe(!1),xe(Pc),te(i.CULL_FACE),j(Qn);function te(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ve(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function we(N,me){return u[N]!==me?(i.bindFramebuffer(N,me),u[N]=me,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function J(N,me){let pe=d,he=!1;if(N){pe=f.get(me),pe===void 0&&(pe=[],f.set(me,pe));const ce=N.textures;if(pe.length!==ce.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Pe=ce.length;ne<Pe;ne++)pe[ne]=i.COLOR_ATTACHMENT0+ne;pe.length=ce.length,he=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,he=!0);he&&i.drawBuffers(pe)}function Re(N){return x!==N?(i.useProgram(N),x=N,!0):!1}const gt={[Di]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[ud]:i.FUNC_REVERSE_SUBTRACT};gt[fd]=i.MIN,gt[dd]=i.MAX;const G={[pd]:i.ZERO,[md]:i.ONE,[xd]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[yd]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[_d]:i.DST_ALPHA,[gd]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[vd]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function j(N,me,pe,he,ce,ne,Pe,$e,bt,ft){if(N===Qn){g===!0&&(ve(i.BLEND),g=!1);return}if(g===!1&&(te(i.BLEND),g=!0),N!==cd){if(N!==m||ft!==y){if((p!==Di||E!==Di)&&(i.blendEquation(i.FUNC_ADD),p=Di,E=Di),ft)switch(N){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kn:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",N);break}else switch(N){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",N);break}b=null,M=null,T=null,w=null,C.set(0,0,0),L=0,m=N,y=ft}return}ce=ce||me,ne=ne||pe,Pe=Pe||he,(me!==p||ce!==E)&&(i.blendEquationSeparate(gt[me],gt[ce]),p=me,E=ce),(pe!==b||he!==M||ne!==T||Pe!==w)&&(i.blendFuncSeparate(G[pe],G[he],G[ne],G[Pe]),b=pe,M=he,T=ne,w=Pe),($e.equals(C)===!1||bt!==L)&&(i.blendColor($e.r,$e.g,$e.b,bt),C.copy($e),L=bt),m=N,y=!1}function A(N,me){N.side===rn?ve(i.CULL_FACE):te(i.CULL_FACE);let pe=N.side===Ut;me&&(pe=!pe),oe(pe),N.blending===us&&N.transparent===!1?j(Qn):j(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),le(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function xe(N){N!==ad?(te(i.CULL_FACE),N!==P&&(N===Pc?i.cullFace(i.BACK):N===od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),P=N}function fe(N){N!==U&&(O&&i.lineWidth(N),U=N)}function le(N,me,pe){N?(te(i.POLYGON_OFFSET_FILL),(F!==me||W!==pe)&&(i.polygonOffset(me,pe),F=me,W=pe)):ve(i.POLYGON_OFFSET_FILL)}function Ye(N){N?te(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Se(N){N===void 0&&(N=i.TEXTURE0+I-1),ae!==N&&(i.activeTexture(N),ae=N)}function Ne(N,me,pe){pe===void 0&&(ae===null?pe=i.TEXTURE0+I-1:pe=ae);let he=re[pe];he===void 0&&(he={type:void 0,texture:void 0},re[pe]=he),(he.type!==N||he.texture!==me)&&(ae!==pe&&(i.activeTexture(pe),ae=pe),i.bindTexture(N,me||Z[N]),he.type=N,he.texture=me)}function R(){const N=re[ae];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Q(){try{i.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function se(){try{i.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function de(){try{i.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function De(){try{i.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Le(){try{i.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Y(){try{i.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ie(N){V.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),V.copy(N))}function be(N){He.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),He.copy(N))}function Oe(N,me){let pe=c.get(me);pe===void 0&&(pe=new WeakMap,c.set(me,pe));let he=pe.get(N);he===void 0&&(he=i.getUniformBlockIndex(me,N.name),pe.set(N,he))}function Me(N,me){const he=c.get(me).get(N);l.get(me)!==he&&(i.uniformBlockBinding(me,he,N.__bindingPointIndex),l.set(me,he))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,re={},u={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,b=null,M=null,E=null,T=null,w=null,C=new _e(0,0,0),L=0,y=!1,v=null,P=null,U=null,F=null,W=null,V.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ve,bindFramebuffer:we,drawBuffers:J,useProgram:Re,setBlending:j,setMaterial:A,setFlipSided:oe,setCullFace:xe,setLineWidth:fe,setPolygonOffset:le,setScissorTest:Ye,activeTexture:Se,bindTexture:Ne,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:Le,texImage3D:Y,updateUBOMapping:Oe,uniformBlockBinding:Me,texStorage2D:de,texStorage3D:De,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:$,compressedTexSubImage3D:Ce,scissor:ie,viewport:be,reset:Ue}}function K_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,_){return d?new OffscreenCanvas(R,_):dr("canvas")}function g(R,_,z){let Q=1;const se=Ne(R);if((se.width>z||se.height>z)&&(Q=z/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const $=Math.floor(Q*se.width),Ce=Math.floor(Q*se.height);u===void 0&&(u=x($,Ce));const de=_?x($,Ce):u;return de.width=$,de.height=Ce,de.getContext("2d").drawImage(R,0,0,$,Ce),Fe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+$+"x"+Ce+")."),de}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,_,z,Q,se=!1){if(R!==null){if(i[R]!==void 0)return i[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=_;if(_===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),_===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){const Ce=se?xa:st.getTransfer(Q);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=Ce===mt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function E(R,_){let z;return R?_===null||_===Oi||_===lr?z=i.DEPTH24_STENCIL8:_===Sn?z=i.DEPTH32F_STENCIL8:_===or&&(z=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Oi||_===lr?z=i.DEPTH_COMPONENT24:_===Sn?z=i.DEPTH_COMPONENT32F:_===or&&(z=i.DEPTH_COMPONENT16),z}function T(R,_){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==wt&&R.minFilter!==Gt?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function w(R){const _=R.target;_.removeEventListener("dispose",w),L(_),_.isVideoTexture&&h.delete(_)}function C(R){const _=R.target;_.removeEventListener("dispose",C),v(_)}function L(R){const _=n.get(R);if(_.__webglInit===void 0)return;const z=R.source,Q=f.get(z);if(Q){const se=Q[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&y(R),Object.keys(Q).length===0&&f.delete(z)}n.remove(R)}function y(R){const _=n.get(R);i.deleteTexture(_.__webglTexture);const z=R.source,Q=f.get(z);delete Q[_.__cacheKey],a.memory.textures--}function v(R){const _=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let se=0;se<_.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(_.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const z=R.textures;for(let Q=0,se=z.length;Q<se;Q++){const $=n.get(z[Q]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(z[Q])}n.remove(R)}let P=0;function U(){P=0}function F(){const R=P;return R>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function W(R){const _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function I(R,_){const z=n.get(R);if(R.isVideoTexture&&Ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const Q=R.image;if(Q===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,R,_);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function O(R,_){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Z(z,R,_);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function K(R,_){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Z(z,R,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function H(R,_){const z=n.get(R);if(R.version>0&&z.__version!==R.version){te(z,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}const ae={[ni]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},re={[wt]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[gi]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Gd]:i.NEVER,[Yd]:i.ALWAYS,[Hd]:i.LESS,[Zu]:i.LEQUAL,[Wd]:i.EQUAL,[qd]:i.GEQUAL,[Xd]:i.GREATER,[$d]:i.NOTEQUAL};function Xe(R,_){if(_.type===Sn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Gt||_.magFilter===oa||_.magFilter===gi||_.magFilter===Zn||_.minFilter===Gt||_.minFilter===oa||_.minFilter===gi||_.minFilter===Zn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ae[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ae[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ae[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,re[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,re[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===wt||_.minFilter!==gi&&_.minFilter!==Zn||_.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function V(R,_){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",w));const Q=_.source;let se=f.get(Q);se===void 0&&(se={},f.set(Q,se));const $=W(_);if($!==R.__cacheKey){se[$]===void 0&&(se[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),se[$].usedTimes++;const Ce=se[R.__cacheKey];Ce!==void 0&&(se[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&y(_)),R.__cacheKey=$,R.__webglTexture=se[$].texture}return z}function He(R,_,z){return Math.floor(Math.floor(R/z)/_)}function je(R,_,z,Q){const $=R.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,Q,_.data);else{$.sort((Y,ie)=>Y.start-ie.start);let Ce=0;for(let Y=1;Y<$.length;Y++){const ie=$[Ce],be=$[Y],Oe=ie.start+ie.count,Me=He(be.start,_.width,4),Ue=He(ie.start,_.width,4);be.start<=Oe+1&&Me===Ue&&He(be.start+be.count-1,_.width,4)===Me?ie.count=Math.max(ie.count,be.start+be.count-ie.start):(++Ce,$[Ce]=be)}$.length=Ce+1;const de=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Y=0,ie=$.length;Y<ie;Y++){const be=$[Y],Oe=Math.floor(be.start/4),Me=Math.ceil(be.count/4),Ue=Oe%_.width,N=Math.floor(Oe/_.width),me=Me,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ue,N,me,pe,z,Q,_.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function Z(R,_,z){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);const se=V(R,_),$=_.source;t.bindTexture(Q,R.__webglTexture,i.TEXTURE0+z);const Ce=n.get($);if($.version!==Ce.__version||se===!0){t.activeTexture(i.TEXTURE0+z);const de=st.getPrimaries(st.workingColorSpace),De=_.colorSpace===xi?null:st.getPrimaries(_.colorSpace),Le=_.colorSpace===xi||de===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Y=g(_.image,!1,s.maxTextureSize);Y=Se(_,Y);const ie=r.convert(_.format,_.colorSpace),be=r.convert(_.type);let Oe=M(_.internalFormat,ie,be,_.colorSpace,_.isVideoTexture);Xe(Q,_);let Me;const Ue=_.mipmaps,N=_.isVideoTexture!==!0,me=Ce.__version===void 0||se===!0,pe=$.dataReady,he=T(_,Y);if(_.isDepthTexture)Oe=E(_.format===hr,_.type),me&&(N?t.texStorage2D(i.TEXTURE_2D,1,Oe,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,Oe,Y.width,Y.height,0,ie,be,null));else if(_.isDataTexture)if(Ue.length>0){N&&me&&t.texStorage2D(i.TEXTURE_2D,he,Oe,Ue[0].width,Ue[0].height);for(let ce=0,ne=Ue.length;ce<ne;ce++)Me=Ue[ce],N?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Me.width,Me.height,ie,be,Me.data):t.texImage2D(i.TEXTURE_2D,ce,Oe,Me.width,Me.height,0,ie,be,Me.data);_.generateMipmaps=!1}else N?(me&&t.texStorage2D(i.TEXTURE_2D,he,Oe,Y.width,Y.height),pe&&je(_,Y,ie,be)):t.texImage2D(i.TEXTURE_2D,0,Oe,Y.width,Y.height,0,ie,be,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){N&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Oe,Ue[0].width,Ue[0].height,Y.depth);for(let ce=0,ne=Ue.length;ce<ne;ce++)if(Me=Ue[ce],_.format!==an)if(ie!==null)if(N){if(pe)if(_.layerUpdates.size>0){const Pe=Th(Me.width,Me.height,_.format,_.type);for(const $e of _.layerUpdates){const bt=Me.data.subarray($e*Pe/Me.data.BYTES_PER_ELEMENT,($e+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,$e,Me.width,Me.height,1,ie,bt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Me.width,Me.height,Y.depth,ie,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Oe,Me.width,Me.height,Y.depth,0,Me.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Me.width,Me.height,Y.depth,ie,be,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Oe,Me.width,Me.height,Y.depth,0,ie,be,Me.data)}else{N&&me&&t.texStorage2D(i.TEXTURE_2D,he,Oe,Ue[0].width,Ue[0].height);for(let ce=0,ne=Ue.length;ce<ne;ce++)Me=Ue[ce],_.format!==an?ie!==null?N?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Me.width,Me.height,ie,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Oe,Me.width,Me.height,0,Me.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Me.width,Me.height,ie,be,Me.data):t.texImage2D(i.TEXTURE_2D,ce,Oe,Me.width,Me.height,0,ie,be,Me.data)}else if(_.isDataArrayTexture)if(N){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Oe,Y.width,Y.height,Y.depth),pe)if(_.layerUpdates.size>0){const ce=Th(Y.width,Y.height,_.format,_.type);for(const ne of _.layerUpdates){const Pe=Y.data.subarray(ne*ce/Y.data.BYTES_PER_ELEMENT,(ne+1)*ce/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,Y.width,Y.height,1,ie,be,Pe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ie,be,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,Y.width,Y.height,Y.depth,0,ie,be,Y.data);else if(_.isData3DTexture)N?(me&&t.texStorage3D(i.TEXTURE_3D,he,Oe,Y.width,Y.height,Y.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ie,be,Y.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,Y.width,Y.height,Y.depth,0,ie,be,Y.data);else if(_.isFramebufferTexture){if(me)if(N)t.texStorage2D(i.TEXTURE_2D,he,Oe,Y.width,Y.height);else{let ce=Y.width,ne=Y.height;for(let Pe=0;Pe<he;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Oe,ce,ne,0,ie,be,null),ce>>=1,ne>>=1}}else if(Ue.length>0){if(N&&me){const ce=Ne(Ue[0]);t.texStorage2D(i.TEXTURE_2D,he,Oe,ce.width,ce.height)}for(let ce=0,ne=Ue.length;ce<ne;ce++)Me=Ue[ce],N?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ie,be,Me):t.texImage2D(i.TEXTURE_2D,ce,Oe,ie,be,Me);_.generateMipmaps=!1}else if(N){if(me){const ce=Ne(Y);t.texStorage2D(i.TEXTURE_2D,he,Oe,ce.width,ce.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,be,Y)}else t.texImage2D(i.TEXTURE_2D,0,Oe,ie,be,Y);m(_)&&p(Q),Ce.__version=$.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function te(R,_,z){if(_.image.length!==6)return;const Q=V(R,_),se=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);const $=n.get(se);if(se.version!==$.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);const Ce=st.getPrimaries(st.workingColorSpace),de=_.colorSpace===xi?null:st.getPrimaries(_.colorSpace),De=_.colorSpace===xi||Ce===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Le=_.isCompressedTexture||_.image[0].isCompressedTexture,Y=_.image[0]&&_.image[0].isDataTexture,ie=[];for(let ne=0;ne<6;ne++)!Le&&!Y?ie[ne]=g(_.image[ne],!0,s.maxCubemapSize):ie[ne]=Y?_.image[ne].image:_.image[ne],ie[ne]=Se(_,ie[ne]);const be=ie[0],Oe=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),Ue=M(_.internalFormat,Oe,Me,_.colorSpace),N=_.isVideoTexture!==!0,me=$.__version===void 0||Q===!0,pe=se.dataReady;let he=T(_,be);Xe(i.TEXTURE_CUBE_MAP,_);let ce;if(Le){N&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ue,be.width,be.height);for(let ne=0;ne<6;ne++){ce=ie[ne].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){const $e=ce[Pe];_.format!==an?Oe!==null?N?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,0,0,$e.width,$e.height,Oe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,Ue,$e.width,$e.height,0,$e.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,0,0,$e.width,$e.height,Oe,Me,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe,Ue,$e.width,$e.height,0,Oe,Me,$e.data)}}}else{if(ce=_.mipmaps,N&&me){ce.length>0&&he++;const ne=Ne(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ue,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(Y){N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ie[ne].width,ie[ne].height,Oe,Me,ie[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ue,ie[ne].width,ie[ne].height,0,Oe,Me,ie[ne].data);for(let Pe=0;Pe<ce.length;Pe++){const bt=ce[Pe].image[ne].image;N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,0,0,bt.width,bt.height,Oe,Me,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,Ue,bt.width,bt.height,0,Oe,Me,bt.data)}}else{N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Oe,Me,ie[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ue,Oe,Me,ie[ne]);for(let Pe=0;Pe<ce.length;Pe++){const $e=ce[Pe];N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,0,0,Oe,Me,$e.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Pe+1,Ue,Oe,Me,$e.image[ne])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),$.__version=se.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function ve(R,_,z,Q,se,$){const Ce=r.convert(z.format,z.colorSpace),de=r.convert(z.type),De=M(z.internalFormat,Ce,de,z.colorSpace),Le=n.get(_),Y=n.get(z);if(Y.__renderTarget=_,!Le.__hasExternalTextures){const ie=Math.max(1,_.width>>$),be=Math.max(1,_.height>>$);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,$,De,ie,be,_.depth,0,Ce,de,null):t.texImage2D(se,$,De,ie,be,0,Ce,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,se,Y.__webglTexture,0,fe(_)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,se,Y.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(R,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){const Q=_.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,$=E(_.stencilBuffer,se),Ce=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=fe(_);le(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,$,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{const Q=_.textures;for(let se=0;se<Q.length;se++){const $=Q[se],Ce=r.convert($.format,$.colorSpace),de=r.convert($.type),De=M($.internalFormat,Ce,de,$.colorSpace),Le=fe(_);z&&le(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,De,_.width,_.height):le(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,De,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,De,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),I(_.depthTexture,0);const se=Q.__webglTexture,$=fe(_);if(_.depthTexture.format===cr)le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(_.depthTexture.format===hr)le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Re(R){const _=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){const se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=Q}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Q=R.texture.mipmaps;Q&&Q.length>0?J(_.__webglFramebuffer[0],R):J(_.__webglFramebuffer,R)}else if(z){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),we(_.__webglDepthbuffer[Q],R,!1);else{const se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,$)}}else{const Q=R.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),we(_.__webglDepthbuffer,R,!1);else{const se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(R,_,z){const Q=n.get(R);_!==void 0&&ve(Q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Re(R)}function G(R){const _=R.texture,z=n.get(R),Q=n.get(_);R.addEventListener("dispose",C);const se=R.textures,$=R.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let De=0;De<_.mipmaps.length;De++)z.__webglFramebuffer[de][De]=i.createFramebuffer()}else z.__webglFramebuffer[de]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)z.__webglFramebuffer[de]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let de=0,De=se.length;de<De;de++){const Le=n.get(se[de]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&le(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){const De=se[de];z.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const Le=r.convert(De.format,De.colorSpace),Y=r.convert(De.type),ie=M(De.internalFormat,Le,Y,De.colorSpace,R.isXRRenderTarget===!0),be=fe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ie,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,z.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),we(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)ve(z.__webglFramebuffer[de][De],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De);else ve(z.__webglFramebuffer[de],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let de=0,De=se.length;de<De;de++){const Le=se[de],Y=n.get(Le);let ie=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,Y.__webglTexture),Xe(ie,Le),ve(z.__webglFramebuffer,R,Le,i.COLOR_ATTACHMENT0+de,ie,0),m(Le)&&p(ie)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Q.__webglTexture),Xe(de,_),_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)ve(z.__webglFramebuffer[De],R,_,i.COLOR_ATTACHMENT0,de,De);else ve(z.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,de,0);m(_)&&p(de),t.unbindTexture()}R.depthBuffer&&Re(R)}function j(R){const _=R.textures;for(let z=0,Q=_.length;z<Q;z++){const se=_[z];if(m(se)){const $=b(R),Ce=n.get(se).__webglTexture;t.bindTexture($,Ce),p($),t.unbindTexture()}}}const A=[],oe=[];function xe(R){if(R.samples>0){if(le(R)===!1){const _=R.textures,z=R.width,Q=R.height;let se=i.COLOR_BUFFER_BIT;const $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),de=_.length>1;if(de)for(let Le=0;Le<_.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const De=R.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Le=0;Le<_.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);const Y=n.get(_[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,z,Q,0,0,z,Q,se,i.NEAREST),l===!0&&(A.length=0,oe.length=0,A.push(i.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(A.push($),oe.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,A))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Le=0;Le<_.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);const Y=n.get(_[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function le(R){const _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ye(R){const _=a.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function Se(R,_){const z=R.colorSpace,Q=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Xt&&z!==xi&&(st.getTransfer(z)===mt?(Q!==an||se!==wn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",z)),_}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=gt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=le}function Z_(i,e){function t(n,s=xi){let r;const a=st.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Bi)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===ju)return i.RGB;if(n===an)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===ec)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===xl||n===gl||n===_l||n===vl||n===bl||n===Ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===Sl||n===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===wl||n===Al||n===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`;class e1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new df(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new An({vertexShader:J_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t1 extends ws{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null;const g=typeof XRWebGLBinding<"u",m=new e1,p={},b=t.getContextAttributes();let M=null,E=null;const T=[],w=[],C=new Ge;let L=null;const y=new Vt;y.viewport=new at;const v=new Vt;v.viewport=new at;const P=[y,v],U=new u0;let F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=T[Z];return te===void 0&&(te=new fo,T[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=T[Z];return te===void 0&&(te=new fo,T[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=T[Z];return te===void 0&&(te=new fo,T[Z]=te),te.getHandSpace()};function I(Z){const te=w.indexOf(Z.inputSource);if(te===-1)return;const ve=T[te];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<T.length;Z++){const te=w[Z];te!==null&&(w[Z]=null,T[Z].disconnect(te))}F=null,W=null,m.reset();for(const Z in p)delete p[Z];e.setRenderTarget(M),d=null,f=null,u=null,s=null,E=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,J=null;b.depth&&(J=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=b.stencil?hr:cr,we=b.stencil?lr:Oi);const Re={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new ii(f.textureWidth,f.textureHeight,{format:an,type:wn,depthTexture:new ff(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ve={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new ii(d.framebufferWidth,d.framebufferHeight,{format:an,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let te=0;te<Z.removed.length;te++){const ve=Z.removed[te],we=w.indexOf(ve);we>=0&&(w[we]=null,T[we].disconnect(ve))}for(let te=0;te<Z.added.length;te++){const ve=Z.added[te];let we=w.indexOf(ve);if(we===-1){for(let Re=0;Re<T.length;Re++)if(Re>=w.length){w.push(ve),we=Re;break}else if(w[Re]===null){w[Re]=ve,we=Re;break}if(we===-1)break}const J=T[we];J&&J.connect(ve)}}const H=new D,ae=new D;function re(Z,te,ve){H.setFromMatrixPosition(te.matrixWorld),ae.setFromMatrixPosition(ve.matrixWorld);const we=H.distanceTo(ae),J=te.projectionMatrix.elements,Re=ve.projectionMatrix.elements,gt=J[14]/(J[10]-1),G=J[14]/(J[10]+1),j=(J[9]+1)/J[5],A=(J[9]-1)/J[5],oe=(J[8]-1)/J[0],xe=(Re[8]+1)/Re[0],fe=gt*oe,le=gt*xe,Ye=we/(-oe+xe),Se=Ye*-oe;if(te.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Se),Z.translateZ(Ye),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),J[10]===-1)Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Ne=gt+Ye,R=G+Ye,_=fe-Se,z=le+(we-Se),Q=j*G/R*Ne,se=A*G/R*Ne;Z.projectionMatrix.makePerspective(_,z,Q,se,Ne,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ae(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let te=Z.near,ve=Z.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),U.near=v.near=y.near=te,U.far=v.far=y.far=ve,(F!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,W=U.far),U.layers.mask=Z.layers.mask|6,y.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;const we=Z.parent,J=U.cameras;Ae(U,we);for(let Re=0;Re<J.length;Re++)Ae(J[Re],we);J.length===2?re(U,y,v):U.projectionMatrix.copy(y.projectionMatrix),Xe(Z,U,we)};function Xe(Z,te,ve){ve===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let V=null;function He(Z,te){if(h=te.getViewerPose(c||a),x=te,h!==null){const ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let we=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,we=!0);for(let G=0;G<ve.length;G++){const j=ve[G];let A=null;if(d!==null)A=d.getViewport(j);else{const xe=u.getViewSubImage(f,j);A=xe.viewport,G===0&&(e.setRenderTargetTextures(E,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(E))}let oe=P[G];oe===void 0&&(oe=new Vt,oe.layers.enable(G),oe.viewport=new at,P[G]=oe),oe.matrix.fromArray(j.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(j.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(A.x,A.y,A.width,A.height),G===0&&(U.matrix.copy(oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),we===!0&&U.cameras.push(oe)}const J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const G=u.getDepthInformation(ve[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(J&&J.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let G=0;G<ve.length;G++){const j=ve[G].camera;if(j){let A=p[j];A||(A=new df,p[j]=A);const oe=u.getCameraImage(j);A.sourceTexture=oe}}}}for(let ve=0;ve<T.length;ve++){const we=w[ve],J=T[ve];we!==null&&J!==void 0&&J.update(we,te,c||a)}V&&V(Z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}const je=new vf;je.setAnimationLoop(He),this.setAnimationLoop=function(Z){V=Z},this.dispose=function(){}}}const Pi=new cn,n1=new qe;function i1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ut&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ut&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),M=b.envMap,E=b.envMapRotation;M&&(m.envMap.value=M,Pi.copy(E),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(Pi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const E=M.program;n.uniformBlockBinding(b,E)}function c(b,M){let E=s[b.id];E===void 0&&(x(b),E=h(b),s[b.id]=E,b.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(b,T);const w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){const M=u();b.__bindingPointIndex=M;const E=i.createBuffer(),T=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,E),E}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=s[b.id],E=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,C=E.length;w<C;w++){const L=Array.isArray(E[w])?E[w]:[E[w]];for(let y=0,v=L.length;y<v;y++){const P=L[y];if(d(P,w,y,T)===!0){const U=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let I=0;I<F.length;I++){const O=F[I],K=g(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,U+W,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,W),W+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,E,T){const w=b.value,C=M+"_"+E;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{const L=T[C];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return T[C]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function x(b){const M=b.uniforms;let E=0;const T=16;for(let C=0,L=M.length;C<L;C++){const y=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,P=y.length;v<P;v++){const U=y[v],F=Array.isArray(U.value)?U.value:[U.value];for(let W=0,I=F.length;W<I;W++){const O=F[W],K=g(O),H=E%T,ae=H%K.boundary,re=H+ae;E+=ae,re!==0&&T-re<K.storage&&(E+=T-re),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=K.storage}}}const w=E%T;return w>0&&(E+=T-w),b.__size=E,b.__cache={},this}function g(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Fe("WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){const M=b.target;M.removeEventListener("dispose",m);const E=a.indexOf(M.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}const r1=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Yn=null;function a1(){return Yn===null&&(Yn=new ac(r1,32,32,ec,Bi),Yn.minFilter=Gt,Yn.magFilter=Gt,Yn.wrapS=Fn,Yn.wrapT=Fn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}class o1{constructor(e={}){const{canvas:t=jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const x=new Set([nc,tc,Ql]),g=new Set([wn,Oi,or,lr,Kl,Zl]),m=new Uint32Array(4),p=new Int32Array(4);let b=null,M=null;const E=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let C=!1;this._outputColorSpace=Ft;let L=0,y=0,v=null,P=-1,U=null;const F=new at,W=new at;let I=null;const O=new _e(0);let K=0,H=t.width,ae=t.height,re=1,Ae=null,Xe=null;const V=new at(0,0,H,ae),He=new at(0,0,H,ae);let je=!1;const Z=new lc;let te=!1,ve=!1;const we=new qe,J=new D,Re=new at,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let G=!1;function j(){return v===null?re:1}let A=n;function oe(S,k){return t.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ql}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),A===null){const k="webgl2";if(A=oe(k,S),A===null)throw oe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw S("WebGLRenderer: "+S.message),S}let xe,fe,le,Ye,Se,Ne,R,_,z,Q,se,$,Ce,de,De,Le,Y,ie,be,Oe,Me,Ue,N,me;function pe(){xe=new mg(A),xe.init(),Ue=new Z_(A,xe),fe=new ag(A,xe,e,Ue),le=new j_(A,xe),fe.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),Ye=new _g(A),Se=new F_,Ne=new K_(A,xe,le,Se,fe,Ue,Ye),R=new lg(w),_=new pg(w),z=new y0(A),N=new sg(A,z),Q=new xg(A,z,Ye,N),se=new bg(A,Q,z,Ye),be=new vg(A,fe,Ne),Le=new og(Se),$=new U_(w,R,_,xe,fe,N,Le),Ce=new i1(w,Se),de=new k_,De=new W_(xe),ie=new ig(w,R,_,le,se,d,l),Y=new q_(w,se,fe),me=new s1(A,Ye,fe,le),Oe=new rg(A,xe,Ye),Me=new gg(A,xe,Ye),Ye.programs=$.programs,w.capabilities=fe,w.extensions=xe,w.properties=Se,w.renderLists=de,w.shadowMap=Y,w.state=le,w.info=Ye}pe();const he=new t1(w,A);this.xr=he,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const S=xe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=xe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(S){S!==void 0&&(re=S,this.setSize(H,ae,!1))},this.getSize=function(S){return S.set(H,ae)},this.setSize=function(S,k,X=!0){if(he.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,ae=k,t.width=Math.floor(S*re),t.height=Math.floor(k*re),X===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(H*re,ae*re).floor()},this.setDrawingBufferSize=function(S,k,X){H=S,ae=k,re=X,t.width=Math.floor(S*X),t.height=Math.floor(k*X),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(F)},this.getViewport=function(S){return S.copy(V)},this.setViewport=function(S,k,X,q){S.isVector4?V.set(S.x,S.y,S.z,S.w):V.set(S,k,X,q),le.viewport(F.copy(V).multiplyScalar(re).round())},this.getScissor=function(S){return S.copy(He)},this.setScissor=function(S,k,X,q){S.isVector4?He.set(S.x,S.y,S.z,S.w):He.set(S,k,X,q),le.scissor(W.copy(He).multiplyScalar(re).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(S){le.setScissorTest(je=S)},this.setOpaqueSort=function(S){Ae=S},this.setTransparentSort=function(S){Xe=S},this.getClearColor=function(S){return S.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,X=!0){let q=0;if(S){let B=!1;if(v!==null){const ue=v.texture.format;B=x.has(ue)}if(B){const ue=v.texture.type,ye=g.has(ue),Ie=ie.getClearColor(),Ee=ie.getClearAlpha(),Ve=Ie.r,We=Ie.g,ke=Ie.b;ye?(m[0]=Ve,m[1]=We,m[2]=ke,m[3]=Ee,A.clearBufferuiv(A.COLOR,0,m)):(p[0]=Ve,p[1]=We,p[2]=ke,p[3]=Ee,A.clearBufferiv(A.COLOR,0,p))}else q|=A.COLOR_BUFFER_BIT}k&&(q|=A.DEPTH_BUFFER_BIT),X&&(q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),ie.dispose(),de.dispose(),De.dispose(),Se.dispose(),R.dispose(),_.dispose(),se.dispose(),N.dispose(),me.dispose(),$.dispose(),he.dispose(),he.removeEventListener("sessionstart",Sc),he.removeEventListener("sessionend",Tc),Si.stop()};function ce(S){S.preventDefault(),_a("WebGLRenderer: Context Lost."),C=!0}function ne(){_a("WebGLRenderer: Context Restored."),C=!1;const S=Ye.autoReset,k=Y.enabled,X=Y.autoUpdate,q=Y.needsUpdate,B=Y.type;pe(),Ye.autoReset=S,Y.enabled=k,Y.autoUpdate=X,Y.needsUpdate=q,Y.type=B}function Pe(S){et("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $e(S){const k=S.target;k.removeEventListener("dispose",$e),bt(k)}function bt(S){ft(S),Se.remove(S)}function ft(S){const k=Se.get(S).programs;k!==void 0&&(k.forEach(function(X){$.releaseProgram(X)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,X,q,B,ue){k===null&&(k=gt);const ye=B.isMesh&&B.matrixWorld.determinant()<0,Ie=qf(S,k,X,q,B);le.setMaterial(q,ye);let Ee=X.index,Ve=1;if(q.wireframe===!0){if(Ee=Q.getWireframeAttribute(X),Ee===void 0)return;Ve=2}const We=X.drawRange,ke=X.attributes.position;let it=We.start*Ve,dt=(We.start+We.count)*Ve;ue!==null&&(it=Math.max(it,ue.start*Ve),dt=Math.min(dt,(ue.start+ue.count)*Ve)),Ee!==null?(it=Math.max(it,0),dt=Math.min(dt,Ee.count)):ke!=null&&(it=Math.max(it,0),dt=Math.min(dt,ke.count));const Tt=dt-it;if(Tt<0||Tt===1/0)return;N.setup(B,q,Ie,X,Ee);let Et,xt=Oe;if(Ee!==null&&(Et=z.get(Ee),xt=Me,xt.setIndex(Et)),B.isMesh)q.wireframe===!0?(le.setLineWidth(q.wireframeLinewidth*j()),xt.setMode(A.LINES)):xt.setMode(A.TRIANGLES);else if(B.isLine){let Be=q.linewidth;Be===void 0&&(Be=1),le.setLineWidth(Be*j()),B.isLineSegments?xt.setMode(A.LINES):B.isLineLoop?xt.setMode(A.LINE_LOOP):xt.setMode(A.LINE_STRIP)}else B.isPoints?xt.setMode(A.POINTS):B.isSprite&&xt.setMode(A.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))xt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Be=B._multiDrawStarts,yt=B._multiDrawCounts,lt=B._multiDrawCount,Qt=Ee?z.get(Ee).bytesPerElement:1,zi=Se.get(q).currentProgram.getUniforms();for(let en=0;en<lt;en++)zi.setValue(A,"_gl_DrawID",en),xt.render(Be[en]/Qt,yt[en])}else if(B.isInstancedMesh)xt.renderInstances(it,Tt,B.count);else if(X.isInstancedBufferGeometry){const Be=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,yt=Math.min(X.instanceCount,Be);xt.renderInstances(it,Tt,yt)}else xt.render(it,Tt)};function In(S,k,X){S.transparent===!0&&S.side===rn&&S.forceSinglePass===!1?(S.side=Ut,S.needsUpdate=!0,Sr(S,k,X),S.side=ti,S.needsUpdate=!0,Sr(S,k,X),S.side=rn):Sr(S,k,X)}this.compile=function(S,k,X=null){X===null&&(X=S),M=De.get(X),M.init(k),T.push(M),X.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),S!==X&&S.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),M.setupLights();const q=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ue=B.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){const Ie=ue[ye];In(Ie,X,B),q.add(Ie)}else In(ue,X,B),q.add(ue)}),M=T.pop(),q},this.compileAsync=function(S,k,X=null){const q=this.compile(S,k,X);return new Promise(B=>{function ue(){if(q.forEach(function(ye){Se.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){B(S);return}setTimeout(ue,10)}xe.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let gn=null;function $f(S){gn&&gn(S)}function Sc(){Si.stop()}function Tc(){Si.start()}const Si=new vf;Si.setAnimationLoop($f),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(S){gn=S,he.setAnimationLoop(S),S===null?Si.stop():Si.start()},he.addEventListener("sessionstart",Sc),he.addEventListener("sessionend",Tc),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(k),k=he.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,k,v),M=De.get(S,T.length),M.init(k),T.push(M),we.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(we,On,k.reversedDepth),ve=this.localClippingEnabled,te=Le.init(this.clippingPlanes,ve),b=de.get(S,E.length),b.init(),E.push(b),he.enabled===!0&&he.isPresenting===!0){const ue=w.xr.getDepthSensingMesh();ue!==null&&Ha(ue,k,-1/0,w.sortObjects)}Ha(S,k,0,w.sortObjects),b.finish(),w.sortObjects===!0&&b.sort(Ae,Xe),G=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,G&&ie.addToRenderList(b,S),this.info.render.frame++,te===!0&&Le.beginShadows();const X=M.state.shadowsArray;Y.render(X,S,k),te===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=b.opaque,B=b.transmissive;if(M.setupLights(),k.isArrayCamera){const ue=k.cameras;if(B.length>0)for(let ye=0,Ie=ue.length;ye<Ie;ye++){const Ee=ue[ye];wc(q,B,S,Ee)}G&&ie.render(S);for(let ye=0,Ie=ue.length;ye<Ie;ye++){const Ee=ue[ye];Ec(b,S,Ee,Ee.viewport)}}else B.length>0&&wc(q,B,S,k),G&&ie.render(S),Ec(b,S,k);v!==null&&y===0&&(Ne.updateMultisampleRenderTarget(v),Ne.updateRenderTargetMipmap(v)),S.isScene===!0&&S.onAfterRender(w,S,k),N.resetDefaultState(),P=-1,U=null,T.pop(),T.length>0?(M=T[T.length-1],te===!0&&Le.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,E.pop(),E.length>0?b=E[E.length-1]:b=null};function Ha(S,k,X,q){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Z.intersectsSprite(S)){q&&Re.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);const ye=se.update(S),Ie=S.material;Ie.visible&&b.push(S,ye,Ie,X,Re.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Z.intersectsObject(S))){const ye=se.update(S),Ie=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Re.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Re.copy(ye.boundingSphere.center)),Re.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(Ie)){const Ee=ye.groups;for(let Ve=0,We=Ee.length;Ve<We;Ve++){const ke=Ee[Ve],it=Ie[ke.materialIndex];it&&it.visible&&b.push(S,ye,it,X,Re.z,ke)}}else Ie.visible&&b.push(S,ye,Ie,X,Re.z,null)}}const ue=S.children;for(let ye=0,Ie=ue.length;ye<Ie;ye++)Ha(ue[ye],k,X,q)}function Ec(S,k,X,q){const{opaque:B,transmissive:ue,transparent:ye}=S;M.setupLightsView(X),te===!0&&Le.setGlobalState(w.clippingPlanes,X),q&&le.viewport(F.copy(q)),B.length>0&&yr(B,k,X),ue.length>0&&yr(ue,k,X),ye.length>0&&yr(ye,k,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function wc(S,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[q.id]===void 0&&(M.state.transmissionRenderTarget[q.id]=new ii(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Bi:wn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ue=M.state.transmissionRenderTarget[q.id],ye=q.viewport||F;ue.setSize(ye.z*w.transmissionResolutionScale,ye.w*w.transmissionResolutionScale);const Ie=w.getRenderTarget(),Ee=w.getActiveCubeFace(),Ve=w.getActiveMipmapLevel();w.setRenderTarget(ue),w.getClearColor(O),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),G&&ie.render(X);const We=w.toneMapping;w.toneMapping=Mi;const ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),te===!0&&Le.setGlobalState(w.clippingPlanes,q),yr(S,X,q),Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue),xe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let dt=0,Tt=k.length;dt<Tt;dt++){const Et=k[dt],{object:xt,geometry:Be,material:yt,group:lt}=Et;if(yt.side===rn&&xt.layers.test(q.layers)){const Qt=yt.side;yt.side=Ut,yt.needsUpdate=!0,Ac(xt,X,q,Be,yt,lt),yt.side=Qt,yt.needsUpdate=!0,it=!0}}it===!0&&(Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue))}w.setRenderTarget(Ie,Ee,Ve),w.setClearColor(O,K),ke!==void 0&&(q.viewport=ke),w.toneMapping=We}function yr(S,k,X){const q=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ue=S.length;B<ue;B++){const ye=S[B],{object:Ie,geometry:Ee,group:Ve}=ye;let We=ye.material;We.allowOverride===!0&&q!==null&&(We=q),Ie.layers.test(X.layers)&&Ac(Ie,k,X,Ee,We,Ve)}}function Ac(S,k,X,q,B,ue){S.onBeforeRender(w,k,X,q,B,ue),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(w,k,X,q,S,ue),B.transparent===!0&&B.side===rn&&B.forceSinglePass===!1?(B.side=Ut,B.needsUpdate=!0,w.renderBufferDirect(X,k,q,B,S,ue),B.side=ti,B.needsUpdate=!0,w.renderBufferDirect(X,k,q,B,S,ue),B.side=rn):w.renderBufferDirect(X,k,q,B,S,ue),S.onAfterRender(w,k,X,q,B,ue)}function Sr(S,k,X){k.isScene!==!0&&(k=gt);const q=Se.get(S),B=M.state.lights,ue=M.state.shadowsArray,ye=B.state.version,Ie=$.getParameters(S,B.state,ue,k,X),Ee=$.getProgramCacheKey(Ie);let Ve=q.programs;q.environment=S.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(S.isMeshStandardMaterial?_:R).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",$e),Ve=new Map,q.programs=Ve);let We=Ve.get(Ee);if(We!==void 0){if(q.currentProgram===We&&q.lightsStateVersion===ye)return Cc(S,Ie),We}else Ie.uniforms=$.getUniforms(S),S.onBeforeCompile(Ie,w),We=$.acquireProgram(Ie,Ee),Ve.set(Ee,We),q.uniforms=Ie.uniforms;const ke=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=Le.uniform),Cc(S,Ie),q.needsLights=jf(S),q.lightsStateVersion=ye,q.needsLights&&(ke.ambientLightColor.value=B.state.ambient,ke.lightProbe.value=B.state.probe,ke.directionalLights.value=B.state.directional,ke.directionalLightShadows.value=B.state.directionalShadow,ke.spotLights.value=B.state.spot,ke.spotLightShadows.value=B.state.spotShadow,ke.rectAreaLights.value=B.state.rectArea,ke.ltc_1.value=B.state.rectAreaLTC1,ke.ltc_2.value=B.state.rectAreaLTC2,ke.pointLights.value=B.state.point,ke.pointLightShadows.value=B.state.pointShadow,ke.hemisphereLights.value=B.state.hemi,ke.directionalShadowMap.value=B.state.directionalShadowMap,ke.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ke.spotShadowMap.value=B.state.spotShadowMap,ke.spotLightMatrix.value=B.state.spotLightMatrix,ke.spotLightMap.value=B.state.spotLightMap,ke.pointShadowMap.value=B.state.pointShadowMap,ke.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=We,q.uniformsList=null,We}function Rc(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=da.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Cc(S,k){const X=Se.get(S);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function qf(S,k,X,q,B){k.isScene!==!0&&(k=gt),Ne.resetTextureUnits();const ue=k.fog,ye=q.isMeshStandardMaterial?k.environment:null,Ie=v===null?w.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Xt,Ee=(q.isMeshStandardMaterial?_:R).get(q.envMap||ye),Ve=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,We=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!X.morphAttributes.position,it=!!X.morphAttributes.normal,dt=!!X.morphAttributes.color;let Tt=Mi;q.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Tt=w.toneMapping);const Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xt=Et!==void 0?Et.length:0,Be=Se.get(q),yt=M.state.lights;if(te===!0&&(ve===!0||S!==U)){const $t=S===U&&q.id===P;Le.setState(q,S,$t)}let lt=!1;q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==yt.state.version||Be.outputColorSpace!==Ie||B.isBatchedMesh&&Be.batching===!1||!B.isBatchedMesh&&Be.batching===!0||B.isBatchedMesh&&Be.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Be.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Be.instancing===!1||!B.isInstancedMesh&&Be.instancing===!0||B.isSkinnedMesh&&Be.skinning===!1||!B.isSkinnedMesh&&Be.skinning===!0||B.isInstancedMesh&&Be.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Be.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Be.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Be.instancingMorph===!1&&B.morphTexture!==null||Be.envMap!==Ee||q.fog===!0&&Be.fog!==ue||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Le.numPlanes||Be.numIntersection!==Le.numIntersection)||Be.vertexAlphas!==Ve||Be.vertexTangents!==We||Be.morphTargets!==ke||Be.morphNormals!==it||Be.morphColors!==dt||Be.toneMapping!==Tt||Be.morphTargetsCount!==xt)&&(lt=!0):(lt=!0,Be.__version=q.version);let Qt=Be.currentProgram;lt===!0&&(Qt=Sr(q,k,B));let zi=!1,en=!1,Is=!1;const St=Qt.getUniforms(),Kt=Be.uniforms;if(le.useProgram(Qt.program)&&(zi=!0,en=!0,Is=!0),q.id!==P&&(P=q.id,en=!0),zi||U!==S){le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),St.setValue(A,"projectionMatrix",S.projectionMatrix),St.setValue(A,"viewMatrix",S.matrixWorldInverse);const Zt=St.map.cameraPosition;Zt!==void 0&&Zt.setValue(A,J.setFromMatrixPosition(S.matrixWorld)),fe.logarithmicDepthBuffer&&St.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),U!==S&&(U=S,en=!0,Is=!0)}if(B.isSkinnedMesh){St.setOptional(A,B,"bindMatrix"),St.setOptional(A,B,"bindMatrixInverse");const $t=B.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),St.setValue(A,"boneTexture",$t.boneTexture,Ne))}B.isBatchedMesh&&(St.setOptional(A,B,"batchingTexture"),St.setValue(A,"batchingTexture",B._matricesTexture,Ne),St.setOptional(A,B,"batchingIdTexture"),St.setValue(A,"batchingIdTexture",B._indirectTexture,Ne),St.setOptional(A,B,"batchingColorTexture"),B._colorsTexture!==null&&St.setValue(A,"batchingColorTexture",B._colorsTexture,Ne));const hn=X.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&be.update(B,X,Qt),(en||Be.receiveShadow!==B.receiveShadow)&&(Be.receiveShadow=B.receiveShadow,St.setValue(A,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Kt.envMap.value=Ee,Kt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(Kt.envMapIntensity.value=k.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=a1()),en&&(St.setValue(A,"toneMappingExposure",w.toneMappingExposure),Be.needsLights&&Yf(Kt,Is),ue&&q.fog===!0&&Ce.refreshFogUniforms(Kt,ue),Ce.refreshMaterialUniforms(Kt,q,re,ae,M.state.transmissionRenderTarget[S.id]),da.upload(A,Rc(Be),Kt,Ne)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(da.upload(A,Rc(Be),Kt,Ne),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(A,"center",B.center),St.setValue(A,"modelViewMatrix",B.modelViewMatrix),St.setValue(A,"normalMatrix",B.normalMatrix),St.setValue(A,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const $t=q.uniformsGroups;for(let Zt=0,Wa=$t.length;Zt<Wa;Zt++){const Ti=$t[Zt];me.update(Ti,Qt),me.bind(Ti,Qt)}}return Qt}function Yf(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function jf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(S,k,X){const q=Se.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Se.get(S.texture).__webglTexture=k,Se.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){const X=Se.get(S);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const Kf=A.createFramebuffer();this.setRenderTarget=function(S,k=0,X=0){v=S,L=k,y=X;let q=!0,B=null,ue=!1,ye=!1;if(S){const Ee=Se.get(S);if(Ee.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(A.FRAMEBUFFER,null),q=!1;else if(Ee.__webglFramebuffer===void 0)Ne.setupRenderTarget(S);else if(Ee.__hasExternalTextures)Ne.rebindTextures(S,Se.get(S.texture).__webglTexture,Se.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const ke=S.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&Se.has(ke)&&(S.width!==ke.image.width||S.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(S)}}const Ve=S.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ye=!0);const We=Se.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(We[k])?B=We[k][X]:B=We[k],ue=!0):S.samples>0&&Ne.useMultisampledRTT(S)===!1?B=Se.get(S).__webglMultisampledFramebuffer:Array.isArray(We)?B=We[X]:B=We,F.copy(S.viewport),W.copy(S.scissor),I=S.scissorTest}else F.copy(V).multiplyScalar(re).floor(),W.copy(He).multiplyScalar(re).floor(),I=je;if(X!==0&&(B=Kf),le.bindFramebuffer(A.FRAMEBUFFER,B)&&q&&le.drawBuffers(S,B),le.viewport(F),le.scissor(W),le.setScissorTest(I),ue){const Ee=Se.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,X)}else if(ye){const Ee=k;for(let Ve=0;Ve<S.textures.length;Ve++){const We=Se.get(S.textures[Ve]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ve,We.__webglTexture,X,Ee)}}else if(S!==null&&X!==0){const Ee=Se.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ee.__webglTexture,X)}P=-1},this.readRenderTargetPixels=function(S,k,X,q,B,ue,ye,Ie=0){if(!(S&&S.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Se.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){le.bindFramebuffer(A.FRAMEBUFFER,Ee);try{const Ve=S.textures[Ie],We=Ve.format,ke=Ve.type;if(!fe.textureFormatReadable(We)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(ke)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-q&&X>=0&&X<=S.height-B&&(S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ie),A.readPixels(k,X,q,B,Ue.convert(We),Ue.convert(ke),ue))}finally{const Ve=v!==null?Se.get(v).__webglFramebuffer:null;le.bindFramebuffer(A.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(S,k,X,q,B,ue,ye,Ie=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Se.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee)if(k>=0&&k<=S.width-q&&X>=0&&X<=S.height-B){le.bindFramebuffer(A.FRAMEBUFFER,Ee);const Ve=S.textures[Ie],We=Ve.format,ke=Ve.type;if(!fe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,it),A.bufferData(A.PIXEL_PACK_BUFFER,ue.byteLength,A.STREAM_READ),S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ie),A.readPixels(k,X,q,B,Ue.convert(We),Ue.convert(ke),0);const dt=v!==null?Se.get(v).__webglFramebuffer:null;le.bindFramebuffer(A.FRAMEBUFFER,dt);const Tt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Kd(A,Tt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,it),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ue),A.deleteBuffer(it),A.deleteSync(Tt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,X=0){const q=Math.pow(2,-X),B=Math.floor(S.image.width*q),ue=Math.floor(S.image.height*q),ye=k!==null?k.x:0,Ie=k!==null?k.y:0;Ne.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,X,0,0,ye,Ie,B,ue),le.unbindTexture()};const Zf=A.createFramebuffer(),Jf=A.createFramebuffer();this.copyTextureToTexture=function(S,k,X=null,q=null,B=0,ue=null){ue===null&&(B!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=B,B=0):ue=0);let ye,Ie,Ee,Ve,We,ke,it,dt,Tt;const Et=S.isCompressedTexture?S.mipmaps[ue]:S.image;if(X!==null)ye=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Ee=X.isBox3?X.max.z-X.min.z:1,Ve=X.min.x,We=X.min.y,ke=X.isBox3?X.min.z:0;else{const hn=Math.pow(2,-B);ye=Math.floor(Et.width*hn),Ie=Math.floor(Et.height*hn),S.isDataArrayTexture?Ee=Et.depth:S.isData3DTexture?Ee=Math.floor(Et.depth*hn):Ee=1,Ve=0,We=0,ke=0}q!==null?(it=q.x,dt=q.y,Tt=q.z):(it=0,dt=0,Tt=0);const xt=Ue.convert(k.format),Be=Ue.convert(k.type);let yt;k.isData3DTexture?(Ne.setTexture3D(k,0),yt=A.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ne.setTexture2DArray(k,0),yt=A.TEXTURE_2D_ARRAY):(Ne.setTexture2D(k,0),yt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,k.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,k.unpackAlignment);const lt=A.getParameter(A.UNPACK_ROW_LENGTH),Qt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),zi=A.getParameter(A.UNPACK_SKIP_PIXELS),en=A.getParameter(A.UNPACK_SKIP_ROWS),Is=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Et.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Et.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ve),A.pixelStorei(A.UNPACK_SKIP_ROWS,We),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ke);const St=S.isDataArrayTexture||S.isData3DTexture,Kt=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const hn=Se.get(S),$t=Se.get(k),Zt=Se.get(hn.__renderTarget),Wa=Se.get($t.__renderTarget);le.bindFramebuffer(A.READ_FRAMEBUFFER,Zt.__webglFramebuffer),le.bindFramebuffer(A.DRAW_FRAMEBUFFER,Wa.__webglFramebuffer);for(let Ti=0;Ti<Ee;Ti++)St&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Se.get(S).__webglTexture,B,ke+Ti),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Se.get(k).__webglTexture,ue,Tt+Ti)),A.blitFramebuffer(Ve,We,ye,Ie,it,dt,ye,Ie,A.DEPTH_BUFFER_BIT,A.NEAREST);le.bindFramebuffer(A.READ_FRAMEBUFFER,null),le.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Se.has(S)){const hn=Se.get(S),$t=Se.get(k);le.bindFramebuffer(A.READ_FRAMEBUFFER,Zf),le.bindFramebuffer(A.DRAW_FRAMEBUFFER,Jf);for(let Zt=0;Zt<Ee;Zt++)St?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,hn.__webglTexture,B,ke+Zt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,hn.__webglTexture,B),Kt?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$t.__webglTexture,ue,Tt+Zt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,$t.__webglTexture,ue),B!==0?A.blitFramebuffer(Ve,We,ye,Ie,it,dt,ye,Ie,A.COLOR_BUFFER_BIT,A.NEAREST):Kt?A.copyTexSubImage3D(yt,ue,it,dt,Tt+Zt,Ve,We,ye,Ie):A.copyTexSubImage2D(yt,ue,it,dt,Ve,We,ye,Ie);le.bindFramebuffer(A.READ_FRAMEBUFFER,null),le.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Kt?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(yt,ue,it,dt,Tt,ye,Ie,Ee,xt,Be,Et.data):k.isCompressedArrayTexture?A.compressedTexSubImage3D(yt,ue,it,dt,Tt,ye,Ie,Ee,xt,Et.data):A.texSubImage3D(yt,ue,it,dt,Tt,ye,Ie,Ee,xt,Be,Et):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ue,it,dt,ye,Ie,xt,Be,Et.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ue,it,dt,Et.width,Et.height,xt,Et.data):A.texSubImage2D(A.TEXTURE_2D,ue,it,dt,ye,Ie,xt,Be,Et);A.pixelStorei(A.UNPACK_ROW_LENGTH,lt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Qt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,zi),A.pixelStorei(A.UNPACK_SKIP_ROWS,en),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Is),ue===0&&k.generateMipmaps&&A.generateMipmap(yt),le.unbindTexture()},this.initRenderTarget=function(S){Se.get(S).__webglFramebuffer===void 0&&Ne.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ne.setTextureCube(S,0):S.isData3DTexture?Ne.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ne.setTexture2DArray(S,0):Ne.setTexture2D(S,0),le.unbindTexture()},this.resetState=function(){L=0,y=0,v=null,le.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}function Fl(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ot;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=qh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let g=0;g<a[h].length;++g)d.push(a[h][g][f]);const x=qh(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function qh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Mt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<t;x++){const g=h.getComponent(f,x);o.setComponent(f+u,x,g)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Yh(i,e){if(e===kd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Cl||e===Ku){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Cl)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class l1 extends Cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new d1(t)}),this.register(function(t){return new p1(t)}),this.register(function(t){return new S1(t)}),this.register(function(t){return new T1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new x1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new _1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new f1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new m1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new h1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new A1(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=nr.extractUrlBase(e);a=nr.resolveURL(c,this.path)}else a=nr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new xf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Tf){try{a[nt.KHR_BINARY_GLTF]=new R1(e)}catch(u){s&&s(u);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new V1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:a[u]=new u1;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[u]=new C1(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[u]=new P1;break;case nt.KHR_MESH_QUANTIZATION:a[u]=new I1;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function c1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class h1{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new _e(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Xt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new _f(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Nl(h),c.distance=u;break;case"spot":c=new xc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Nn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class u1{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){const s=[];e.color=new _e(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}}class f1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class d1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(o,o)}return Promise.all(r)}}class p1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class m1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class x1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Xt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ft)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class g1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class _1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(o[0],o[1],o[2],Xt),Promise.all(r)}}class v1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class b1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(o[0],o[1],o[2],Xt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ft)),Promise.all(r)}}class M1{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class y1{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class S1{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class T1{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class E1{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class w1{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class A1{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==dn.TRIANGLES&&c.mode!==dn.TRIANGLE_STRIP&&c.mode!==dn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const x of u){const g=new qe,m=new D,p=new si,b=new D(1,1,1),M=new fa(x.geometry,x.material,f);for(let E=0;E<f;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,E),l.SCALE&&b.fromBufferAttribute(l.SCALE,E),M.setMatrixAt(E,g.compose(m,p,b));for(const E in l)if(E==="_COLOR_0"){const T=l[E];M.instanceColor=new Ll(T.array,T.itemSize,T.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&x.geometry.setAttribute(E,l[E]);vt.prototype.copy.call(M,x),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Tf="glTF",Ws=12,jh={JSON:1313821514,BIN:5130562};class R1{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ws),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ws,r=new DataView(e,Ws);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===jh.JSON){const c=new Uint8Array(e,Ws+a,o);this.content=n.decode(c)}else if(l===jh.BIN){const c=Ws+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class C1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Ol[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Ol[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=ds[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const x in d.attributes){const g=d.attributes[x],m=l[x];m!==void 0&&(g.normalized=m)}u(d)},o,c,Xt,f)})})}}class P1{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class I1{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class Ef extends br{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,x=e*c,g=x-c,m=-2*d+3*f,p=d-f,b=1-m,M=p-f+u;for(let E=0;E!==o;E++){const T=a[g+E+o],w=a[g+E+l]*h,C=a[x+E+o],L=a[x+E]*h;r[E]=b*T+M*w+m*C+p*L}return r}}const L1=new si;class D1 extends Ef{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return L1.fromArray(r).normalize().toArray(r),r}}const dn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kh={9728:wt,9729:Gt,9984:Hu,9985:oa,9986:gi,9987:Zn},Zh={33071:Fn,33648:ma,10497:ni},Ao={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ol={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},N1={CUBICSPLINE:void 0,LINEAR:fr,STEP:ur},Ro={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function U1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Da({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),i.DefaultMaterial}function Ii(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Nn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function F1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function O1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k1(i){let e;const t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Co(t.attributes):e=i.indices+":"+Co(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Co(i.targets[n]);return e}function Co(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function B1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const z1=new qe;class V1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new pc(this.options.manager):this.textureLoader=new h0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ii(r,o,s),Nn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(nr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Ao[s.type],o=ds[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Mt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Ao[s.type],c=ds[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0;let g,m;if(d&&d!==u){const p=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let M=t.cache.get(b);M||(g=new c(o,p*d,s.count*d/h),M=new lf(g,d/h),t.cache.add(b,M)),m=new xr(M,l,f%d/h,x)}else o===null?g=new c(s.count*l):g=new c(o,f,s.count*l),m=new Mt(g,l,x);if(s.sparse!==void 0){const p=Ao.SCALAR,b=ds[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,T=new b(a[1],M,s.sparse.count*p),w=new c(a[2],E,s.sparse.count*l);o!==null&&(m=new Mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,L=T.length;C<L;C++){const y=T[C];if(m.setX(y,w[C*l]),l>=2&&m.setY(y,w[C*l+1]),l>=3&&m.setZ(y,w[C*l+2]),l>=4&&m.setW(y,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Kh[f.magFilter]||Gt,h.minFilter=Kh[f.minFilter]||Zn,h.wrapS=Zh[f.wrapS]||ni,h.wrapT=Zh[f.wrapT]||ni,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wt&&h.minFilter!==Gt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){const m=new Ct(g);m.needsUpdate=!0,f(m)}),t.load(nr.resolveURL(u,r.path),x,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Nn(u,a),u.userData.mimeType=a.mimeType||B1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Rn,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new cc,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Da}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){const u=s[nt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Xt),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=rn);const h=r.alphaMode||Ro.OPAQUE;if(h===Ro.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ro.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ht&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ht&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ht){const u=r.emissiveFactor;o.emissive=new _e().setRGB(u[0],u[1],u[2],Xt)}return r.emissiveTexture!==void 0&&a!==Ht&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Nn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ii(s,u,r),u})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Jh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=k1(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Jh(new ot,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?U1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,x=h.length;d<x;d++){const g=h[d],m=a[d];let p;const b=c[d];if(m.mode===dn.TRIANGLES||m.mode===dn.TRIANGLE_STRIP||m.mode===dn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new kp(g,b):new ze(g,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===dn.TRIANGLE_STRIP?p.geometry=Yh(p.geometry,Ku):m.mode===dn.TRIANGLE_FAN&&(p.geometry=Yh(p.geometry,Cl));else if(m.mode===dn.LINES)p=new uf(g,b);else if(m.mode===dn.LINE_STRIP)p=new hc(g,b);else if(m.mode===dn.LINE_LOOP)p=new Wp(g,b);else if(m.mode===dn.POINTS)p=new Bn(g,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&O1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Nn(p,r),m.extensions&&Ii(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,x=u.length;d<x;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ii(s,u[0],r),u[0];const f=new on;r.extensions&&Ii(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,x=u.length;d<x;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(dp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Fa(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Nn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oc(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],x=s.samplers[d.sampler],g=d.target,m=g.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,b=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(x),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let M=0,E=f.length;M<E;M++){const T=f[M],w=d[M],C=x[M],L=g[M],y=m[M];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const v=n._createAnimationTracks(T,w,C,L,y);if(v)for(let P=0;P<v.length;P++)p.push(v[P])}const b=new e0(r,void 0,p);return Nn(b,s),b})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,z1)});for(let d=0,x=u.length;d<x;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new hf:c.length>1?h=new on:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Nn(h,r),r.extensions&&Ii(n,h,r),r.matrix!==void 0){const u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new on;n.name&&(r.name=s.createUniqueName(n.name)),Nn(r,n),n.extensions&&Ii(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof ln||f instanceof Ct)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];di[r.path]===di.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(di[r.path]){case di.weights:c=ys;break;case di.rotation:c=Ss;break;case di.translation:case di.scale:c=Ts;break;default:switch(n.itemSize){case 1:c=ys;break;case 2:case 3:default:c=Ts;break}break}const h=s.interpolation!==void 0?N1[s.interpolation]:fr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const x=new c(l[f]+"."+di[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=kl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Ss?D1:Ef;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function G1(i,e,t){const n=e.attributes,s=new ri;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const h=kl(ds[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,x=f.max;if(d!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(x[2]))),f.normalized){const g=kl(ds[f.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new zn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Ol[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return st.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Nn(i,e),G1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?F1(i,e.targets,t):i})}var Te=(i=>(i[i.Flowers=0]="Flowers",i[i.Grass=1]="Grass",i[i.Asphalt=2]="Asphalt",i[i.Sand=3]="Sand",i[i.Water=4]="Water",i[i.Gravel=5]="Gravel",i[i.Rows=6]="Rows",i[i.Dirt=7]="Dirt",i[i.Roof=8]="Roof",i[i.Siding=9]="Siding",i[i.Plaster=10]="Plaster",i[i.Concrete=11]="Concrete",i[i.Rock=12]="Rock",i[i.Bark=13]="Bark",i[i.Foliage=14]="Foliage",i[i.Planks=15]="Planks",i[i.Bricks=16]="Bricks",i[i.Paving=17]="Paving",i))(Te||{});const gr=18,vi=64,H1=[4,4,3,3,6,2,6,3,2.2,2.4,3,3,4,1.6,2.4,2,2.4,3],Cn=new rc(new Uint8Array(vi*vi*4*gr).fill(128),vi,vi,gr);Cn.format=an;Cn.type=wn;Cn.wrapS=Cn.wrapT=ni;Cn.magFilter=wt;Cn.minFilter=gi;Cn.generateMipmaps=!0;Cn.needsUpdate=!0;async function W1(){const i=new Image;i.src="./textures/tiles.png",await i.decode();const e=document.createElement("canvas");e.width=vi,e.height=vi*gr;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(i,0,0);const n=t.getImageData(0,0,vi,vi*gr).data;Cn.image.data=new Uint8Array(n.buffer.slice(0)),Cn.needsUpdate=!0}const wf={tileTex:{value:Cn},tileScale:{value:H1.map(i=>1/i)},time:{value:0}};function X1(i){wf.time.value=i}const $1=`
vec3 shadeTile(vec3 base, vec2 uv, int layer) {
  if (layer == 4) uv += vec2(time * 0.05, time * 0.012);
  vec4 t = texture(tileTex, vec3(uv * tileScale[layer], float(layer)));
  return t.a > 0.75 ? base * t.rgb * 2.0 : t.rgb;
}`,q1=`
uniform highp sampler2DArray tileTex;
uniform float tileScale[${gr}];
uniform float time;
varying vec3 vTexPos;
varying vec3 vTexNormal;
varying float vTile;
${$1}`;function Af(i,e,t){i.onBeforeCompile=n=>{Object.assign(n.uniforms,wf);const s=e==="ground"?"float texScale = 1.0;":`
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
${q1}${e==="ground"?`
varying float vLat;`:""}`).replace("#include <color_fragment>",r)},i.customProgramCacheKey=()=>t}function Rf(){const i=new Na({vertexColors:!0,flatShading:!0});return Af(i,"ground","tiles-ground"),i}function Cf(i={}){const e=new Na({vertexColors:!0,flatShading:!0,...i});return Af(e,"box",`tiles-box-${i.side??0}-${i.alphaTest??0}`),e}function Ba(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");s.imageSmoothingEnabled=!1,t(s);const r=new uc(n);return r.magFilter=wt,r.minFilter=gi,r}const Xs=new D;function fn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Xs.copy(e),Xs[n]=0,Xs.normalize();const c=.5*a/(a+o),h=1-Xs.angleTo(i)/l;return Math.sign(Xs[t])===1?h*c:o/(a+o)+c+c*(1-h)}class vc extends ai{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,g=new D,m=.5/a;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/x)){case 0:g.set(1,0,0),d[b+0]=fn(g,c,"z","y",r,n),d[b+1]=1-fn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),d[b+0]=1-fn(g,c,"z","y",r,n),d[b+1]=1-fn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),d[b+0]=1-fn(g,c,"x","z",r,e),d[b+1]=fn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[b+0]=1-fn(g,c,"x","z",r,e),d[b+1]=1-fn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[b+0]=1-fn(g,c,"x","y",r,e),d[b+1]=1-fn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),d[b+0]=fn(g,c,"x","y",r,e),d[b+1]=1-fn(g,c,"y","x",r,t);break}}static fromJSON(e){return new vc(e.width,e.height,e.depth,e.segments,e.radius)}}const Qr=new _e,Qh=new qe,eu=new si,tu=new cn;function Y1(i,e,t){const n=i.index?i.toNonIndexed():i;n.deleteAttribute("uv");const s=n.getAttribute("position").count,r=new Float32Array(s*3);Qr.setHex(e);for(let a=0;a<s;a++)r[a*3]=Qr.r,r[a*3+1]=Qr.g,r[a*3+2]=Qr.b;return n.setAttribute("color",new Mt(r,3)),n.setAttribute("tile",new Mt(new Float32Array(s).fill(t<0?0:t+1),1)),n}class ct{constructor(){ee(this,"parts",[]);ee(this,"layer",-1)}tile(e){return this.layer=e,this}place(e,t,n,s){const r=Y1(e,t,this.layer);return tu.set((s==null?void 0:s[0])??0,(s==null?void 0:s[1])??0,(s==null?void 0:s[2])??0),eu.setFromEuler(tu),Qh.compose(new D(...n),eu,new D(1,1,1)),r.applyMatrix4(Qh),this.parts.push(r),this}box(e,t,n,s,r,a){return this.place(new ai(e,t,n),s,r,a)}rbox(e,t,n,s,r,a,o){return this.place(new vc(e,t,n,2,Math.min(s,e/2,t/2,n/2)*.999),r,a,o)}get empty(){return this.parts.length===0}cyl(e,t,n,s,r,a,o){return this.place(new vr(e,t,n,s),r,a,o)}cone(e,t,n,s,r,a){return this.place(new La(e,t,n),s,r,a)}ico(e,t,n,s=[1,1,1]){const r=new dc(e,0);return r.scale(...s),this.place(r,t,n)}roof(e,t,n,s,r){const a=e/2,o=t/2,l=[-a,0,o,a,0,o,a,n,0,-a,0,o,a,n,0,-a,n,0,a,0,-o,-a,0,-o,-a,n,0,a,0,-o,-a,n,0,a,n,0,-a,0,-o,-a,0,o,-a,n,0,a,0,o,a,0,-o,a,n,0],c=new ot;return c.setAttribute("position",new Ze(l,3)),c.computeVertexNormals(),this.place(c,s,r)}build(){const e=Fl(this.parts,!1);if(!e)throw new Error("GeoBuilder: merge failed");return e.computeBoundingSphere(),e}}function En(i={}){return new Na({flatShading:!0,...i})}function Jt(i={}){return new Ht(i)}function Ot(i,e,t,n=4){const s=document.createElement("canvas");s.width=i*n,s.height=e*n;const r=s.getContext("2d");r.scale(n,n),t(r);const a=new uc(s);return a.anisotropy=4,a}function _r(i){let e=i;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function j1(){return Ba(32,32,i=>{const e=[[15,"rgba(255,244,214,0.10)"],[13,"rgba(255,244,214,0.18)"],[11,"rgba(255,246,222,0.32)"],[8,"rgba(255,250,235,0.75)"],[6,"#fffdf4"]];for(const[t,n]of e){i.fillStyle=n;for(let s=0;s<32;s++)for(let r=0;r<32;r++){const a=Math.hypot(r+.5-16,s+.5-16);a<=t&&a>t-2.2&&i.fillRect(r,s,1,1),t===6&&a<=t&&i.fillRect(r,s,1,1)}}})}function ea(i){const e=_r(i),t=48,n=20,s=Array.from({length:5+Math.floor(e()*3)},(r,a)=>({x:8+a/6*32+e()*4,y:12-e()*4,r:4+e()*4.5}));return Ba(t,n,r=>{for(let a=0;a<n;a++)for(let o=0;o<t;o++){let l=!1,c=!1;for(const h of s){const u=Math.hypot((o-h.x)/1.15,a-h.y);u<h.r&&a<16&&(l=!0),u<h.r-1.3&&a<h.y-.5&&(c=!0)}l&&(r.fillStyle=a>=14?"#d5e1ec":c?"#ffffff":"#eef3f8",r.fillRect(o,a,1,1))}})}const Bl={};async function K1(){const i=new pc,e="./textures/";await Promise.all(["hills","mountains"].map(async t=>{const n=await i.loadAsync(`${e}${t}.png`);n.wrapS=ni,n.magFilter=wt,n.minFilter=Gt,n.generateMipmaps=!1,Bl[t]=n}))}function nu(i,e,t,n,s,r){const a=new vr(e,e,t,96,1,!0);a.translate(0,n+t/2,0),a.rotateY(s);const o=new ze(a,Jt({map:i,transparent:!0,alphaTest:.4,side:Ut,fog:!1,depthWrite:!1}));return o.renderOrder=r,o}function Z1(i,e=.9){const t=new on,n=new Ms(1500,24,16),s=n.getAttribute("position"),r=new Float32Array(s.count*3),a=new _e(i.skyTop),o=new _e(i.skyMid),l=new _e(i.haze),c=new _e;for(let y=0;y<s.count;y++){const v=s.getY(y)/1500;v<.04?c.copy(l):v<.3?c.copy(l).lerp(o,(v-.04)/.26):c.copy(o).lerp(a,Math.min(1,(v-.3)/.5)),r.set([c.r,c.g,c.b],y*3)}n.setAttribute("color",new Mt(r,3));const h=new ze(n,Jt({vertexColors:!0,side:Ut,fog:!1,depthWrite:!1}));h.renderOrder=-10,t.add(h);const u=_r(42);if(i.night){const y=[],v=[];for(let F=0;F<700;F++){const W=u()*Math.PI*2,I=.08+Math.pow(u(),.7)*.9,O=Math.sqrt(1-I*I);y.push(Math.cos(W)*O*1400,I*1400,Math.sin(W)*O*1400);const K=.45+u()*.55;c.setRGB(K,K,K*(.9+u()*.2)),v.push(c.r,c.g,c.b)}const P=new ot;P.setAttribute("position",new Ze(y,3)),P.setAttribute("color",new Ze(v,3));const U=new Bn(P,new Rn({size:2.2,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1}));U.renderOrder=-9.8,t.add(U)}const f=new D(...i.sunDir).normalize(),d=new rh(new Il({map:i.night?J1():j1(),color:i.sunSprite,fog:!1,depthWrite:!1,transparent:!0}));d.position.copy(f).multiplyScalar(1350),d.scale.setScalar(i.sunSize),d.renderOrder=-9.5,t.add(d);const x=nu(Bl.mountains,1420,325,-30,.6,-9.3);x.material.color.setHex(i.farTint),t.add(x);const g=new ct,m=e;g.cone(330,300,12,9085885,[Math.sin(m)*1300,120,-Math.cos(m)*1300]),g.cone(124,110,12,16054266,[Math.sin(m)*1300,215,-Math.cos(m)*1300]);const p=g.build(),b=p.getAttribute("color"),M=p.getAttribute("position"),E=new _e(i.farTint);for(let y=0;y<b.count;y++){const v=Math.min(1,Math.max(0,(M.getY(y)+30)/150));c.setRGB(b.getX(y),b.getY(y),b.getZ(y)).multiply(E).lerp(l,.55*(1-v)),b.setXYZ(y,c.r,c.g,c.b)}const T=new ze(p,new Ht({vertexColors:!0,fog:!1}));T.renderOrder=-9.2,t.add(T);const w=nu(Bl.hills,1e3,180,-20,2.4,-9);w.material.color.setHex(i.farTint).multiplyScalar(i.night?.8:.97),t.add(w);const C=[ea(3),ea(8),ea(15),ea(21)],L=i.night?7:16;for(let y=0;y<L;y++){const v=y/L*Math.PI*2+u()*.3,P=900+u()*300,U=new Il({map:C[y%C.length],color:i.cloudTint,fog:!1,depthWrite:!1,transparent:!0,opacity:i.night?.6:1}),F=new rh(U),W=170+u()*150;F.scale.set(W,W*(20/48),1),F.position.set(Math.sin(v)*P,230+u()*260,-Math.cos(v)*P),F.renderOrder=-8,t.add(F)}return t}function J1(){return Ba(32,32,i=>{for(let e=0;e<32;e++)for(let t=0;t<32;t++){const n=Math.hypot(t+.5-16,e+.5-16);if(n<=7){const s=Math.hypot(t-13,e-14)<2.6||Math.hypot(t-18.5,e-18)<2;i.fillStyle=s?"#d8d4c2":"#fffbea",i.fillRect(t,e,1,1)}else n<=11&&(i.fillStyle=`rgba(220,228,255,${.22-(n-7)*.05})`,i.fillRect(t,e,1,1))}})}const Q1={cars:["sedan","taxi","van","suv","delivery","truck","police","hatchback-sports","garbage-truck","ambulance"],nature:["CommonTree_1","CommonTree_2","CommonTree_3","CommonTree_5","CommonTree_Autumn_1","CommonTree_Autumn_3","PineTree_1","PineTree_2","PineTree_3","BirchTree_1","BirchTree_2","Bush_1","Bush_2","BushBerries_1","Rock_Moss_2","PalmTree_1","PalmTree_2"],kenney:[...["a","c","e","h","i","j","o","s"].map(i=>`house-${i}`),...["a","b","d","f","g","i","k","skyscraper-a"].map(i=>`office-${i}`),...["h","i","k","o","s"].map(i=>`factory-${i}`),"light-curved","train-electric-bullet-a","train-electric-bullet-b","train-electric-city-a","train-electric-city-c","boat-fishing-small","boat-sail-a","boat-tug-a","boat-tug-c","boat-house-c","ship-cargo-a","buoy-flag"]},iu=["truck-grey"],ya=["truck","truck-blue","truck-green","truck-white","truck-orange"],Pf={},If={},Lf={};function pn(i){const e=Lf[i];if(!e)throw new Error(`model not loaded: ${i}`);return e}function ev(i,e){const t=i.getAttribute("color"),n=new Float32Array(t.count);if(e!=="cars"&&e!=="kenney")for(let s=0;s<t.count;s+=3){const r=t.getX(s),a=t.getY(s),o=t.getZ(s),l=Math.max(r,a,o),c=Math.min(r,a,o);let h=-1;e==="nature"?a>r*1.05&&a>o?h=Te.Foliage:r>o*1.25&&l-c>.08?h=Te.Bark:h=Te.Rock:l-c<.12&&l>.55?h=Te.Plaster:l<.35?h=Te.Roof:r>o*1.3&&(h=Te.Planks),n.fill(h+1,s,s+3)}i.setAttribute("tile",new Mt(n,1))}async function tv(i){const e=new l1,t="./models/",n=Object.entries(Q1).flatMap(([c,h])=>h.map(u=>({dir:c,name:u}))),s=n.length+iu.length+ya.length;let r=0;const a=new pc,o=[...iu.map(async c=>{const h=await e.loadAsync(`${t}kenney/trucks/${c}.glb`),u=[];h.scene.updateMatrixWorld(!0),h.scene.traverse(x=>{const g=x;if(!g.isMesh)return;const m=new ot;m.setAttribute("position",g.geometry.getAttribute("position").clone()),m.setAttribute("uv",g.geometry.getAttribute("uv").clone()),g.geometry.index&&m.setIndex(g.geometry.index.clone()),m.applyMatrix4(g.matrixWorld),u.push(m.index?m.toNonIndexed():m)});const f=u.length>1?Fl(u):u[0];f.computeBoundingBox();const d=f.boundingBox;f.translate(-(d.min.x+d.max.x)/2,-d.min.y,-(d.min.z+d.max.z)/2),f.computeVertexNormals(),f.computeBoundingBox(),Pf[c]=new ze(f),i==null||i(++r,s)}),...ya.map(async c=>{const h=await a.loadAsync(`${t}kenney/trucks/Textures/${c}.png`);h.magFilter=wt,h.minFilter=gi,h.flipY=!1,If[c]=h,i==null||i(++r,s)})],l=Promise.all([W1(),K1()]);await Promise.all(n.map(async({dir:c,name:h})=>{const u=await e.loadAsync(`${t}${c}/${h}.glb`);u.scene.updateMatrixWorld(!0);const f=[];u.scene.traverse(g=>{const m=g;if(!m.isMesh)return;const p=new ot;p.setAttribute("position",m.geometry.getAttribute("position").clone());const b=m.geometry.getAttribute("color"),M=new Float32Array(b.count*3);for(let E=0;E<b.count;E++)M.set([b.getX(E),b.getY(E),b.getZ(E)],E*3);p.setAttribute("color",new Mt(M,3)),m.geometry.index&&p.setIndex(m.geometry.index.clone()),p.applyMatrix4(m.matrixWorld),f.push(p.index?p.toNonIndexed():p)});const d=f.length>1?Fl(f):f[0];if(c==="nature"){const g=d.getAttribute("color"),m=new _e;for(let p=0;p<g.count;p++)m.setRGB(g.getX(p),g.getY(p),g.getZ(p)).convertLinearToSRGB(),g.setXYZ(p,m.r,m.g,m.b)}d.computeBoundingBox();const x=d.boundingBox;d.translate(-(x.min.x+x.max.x)/2,-x.min.y,-(x.min.z+x.max.z)/2),c==="cars"&&d.rotateY(Math.PI),d.computeBoundingBox(),d.computeBoundingSphere(),ev(d,c),d.userData.imported=!0,Lf[h]=d,i==null||i(++r,s)})),await Promise.all(o),await l}const jt=Cf(),nv=Ot(32,32,i=>{const e=i.createRadialGradient(16,16,2,16,16,16);e.addColorStop(0,"rgba(0,0,0,0.38)"),e.addColorStop(.7,"rgba(0,0,0,0.22)"),e.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=e,i.fillRect(0,0,32,32)}),iv=Jt({map:nv,transparent:!0,depthWrite:!1}),sv=new Wt(1,1).rotateX(-Math.PI/2);function zl(i,e){const t=new ze(sv,iv);return t.scale.set(i*1.35,1,e*1.15),t.position.y=.04,t.renderOrder=1,t}const Ln=[16777215],Po=[{kind:"model",model:"sedan",length:4.4,width:1.8,speed:[17,22],colors:Ln,weight:14},{kind:"model",model:"hatchback-sports",length:4.2,width:1.75,speed:[18,23],colors:Ln,weight:8},{kind:"model",model:"suv",length:4.6,width:1.85,speed:[16,21],colors:Ln,weight:10},{kind:"model",model:"taxi",length:4.5,width:1.8,speed:[16,21],colors:Ln,weight:9},{kind:"model",model:"van",length:4.7,width:1.8,speed:[15,20],colors:Ln,weight:9},{kind:"model",model:"truck",length:5,width:1.85,speed:[15,20],colors:Ln,weight:7},{kind:"model",model:"delivery",length:5.8,width:2.1,speed:[14,18],colors:Ln,weight:7},{kind:"model",model:"garbage-truck",length:6.2,width:2.25,speed:[13,16],colors:Ln,weight:2},{kind:"model",model:"police",length:4.6,width:1.8,speed:[18,22],colors:Ln,weight:2},{kind:"model",model:"ambulance",length:5.6,width:2,speed:[17,21],colors:Ln,weight:2},{kind:"kei",length:3.4,width:1.48,speed:[13,17],colors:[15987695,14342351],weight:10},{kind:"bus",length:11,width:2.45,speed:[14,18],colors:[15328207],weight:6},{kind:"boxtruck",length:8,width:2.3,speed:[14,18],colors:[3105460,3115598,14277076],weight:3},{kind:"kenneytruck",length:6.2,width:2.35,speed:[14,18],colors:[0,1,2,3,4],weight:9}];function rv(i){const e=Po.reduce((n,s)=>n+s.weight,0);let t=i*e;for(const n of Po)if((t-=n.weight)<0)return n;return Po[0]}const $s=2504778,Io=14164764,Lo=new Map;function Do(i,e,t,n=.34){for(const s of t)for(const r of[-e/2+.12,e/2-.12])i.box(.26,n*2,n*2,1315860,[r,n,s])}function av(i,e){const t=i.kind,n=`${i.model??t}:${e}`,s=Lo.get(n);if(s)return s;if(i.model){const o=pn(i.model),l=o.boundingBox.getSize(new D),c=i.width/l.x,h=o.clone().scale(c,c,i.length/l.z);return h.computeBoundingSphere(),Lo.set(n,h),h}const r=new ct;switch(t){case"kei":r.box(1.48,1.3,1.3,e,[0,1,-1.05]),r.box(1.4,.55,.06,$s,[0,1.35,-1.71]),r.box(1.4,.45,.06,$s,[0,1.4,-.4]),r.box(1.48,.12,2.1,9079950,[0,.62,.65]);for(const o of[-.7,.7])r.box(.06,.4,2.1,e,[o,.88,.65]);r.box(1.48,.4,.06,e,[0,.88,1.68]);for(const o of[-.55,.55])r.box(.25,.15,.06,Io,[o,.62,1.71]);Do(r,1.48,[-1.05,1.1],.3);break;case"bus":r.box(2.45,2.7,11,e,[0,1.75,0]),r.box(2.47,.35,11.02,3046735,[0,1,0]),r.box(2.47,.85,9.4,$s,[0,2.35,-.4]),r.box(2.1,.7,.06,$s,[0,2.4,5.51]),r.box(2.2,.25,.06,3046735,[0,1.25,5.51]);for(const o of[-1,1])r.box(.25,.4,.06,Io,[o,.95,5.51]);Do(r,2.45,[-3.6,3.4],.48);break;case"boxtruck":r.box(2.2,2,1.9,15790056,[0,1.55,-3.05]),r.box(2,.75,.06,$s,[0,2.1,-4]),r.box(2,.4,7.9,2236962,[0,.75,0]),r.box(2.3,2.6,5.8,e,[0,2.25,1.05]),r.box(2.32,.3,5.82,15790056,[0,3.2,1.05]);for(const o of[-.95,.95])r.box(.25,.25,.06,Io,[o,.85,3.96]);Do(r,2.2,[-3,2.6],.45);break}const a=r.build();return Lo.set(n,a),a}const su=new Map;function ov(i,e){const t=new on;if(i.kind==="kenneytruck"){let n=su.get(e);n||su.set(e,n=En({map:If[ya[e%ya.length]],flatShading:!0}));const s=Pf["truck-grey"],r=s.geometry.boundingBox.getSize(new D),a=new ze(s.geometry,n);return a.scale.set(i.width/r.x,i.width/r.x*1.05,i.length/r.z),t.add(a),t.add(zl(i.width,i.length)),t}return t.add(new ze(av(i,e),jt)),t.add(zl(i.width,i.length)),t}const lv=new ct().tile(Te.Bark).box(.45,1.6,.45,7031340,[0,.8,0]).tile(Te.Foliage).cone(2.3,4.6,6,3041843,[0,3.6,0]).cone(1.6,3.4,6,3635770,[0,5.6,0]).build(),ru=new ct().tile(Te.Bark).box(.5,2.2,.5,7031340,[0,1.1,0]).tile(Te.Foliage).ico(2.6,5016632,[0,4,0],[1,.85,1]).ico(1.6,5937728,[1.2,5,.4],[1,.85,1]).build(),cv=new ct().tile(Te.Foliage).ico(1.3,4160050,[0,.7,0],[1.3,.7,1]).build(),hv=new ct().tile(Te.Concrete).cyl(.13,.18,10,5,10262154,[0,5,0]).tile(-1).box(2.4,.14,.14,6117973,[0,9,0]).box(1.6,.12,.12,6117973,[0,8.2,0]).build(),uv=new ct().box(.08,.34,1,13948626,[0,.62,0]).build(),fv=new ct().box(.13,.75,.13,9145994,[0,.38,0]).build();new ai(1,1,1).translate(0,.5,0);new ct().roof(1,1,1,16777215,[0,0,0]).build();const au=Ot(16,16,i=>{i.fillStyle="#c9c6bc",i.fillRect(0,0,16,16);for(let e=1;e<16;e+=4)for(let t=1;t<16;t+=4)i.fillStyle=(t*7+e*3)%5===0?"#e8d68a":"#3b4d62",i.fillRect(t,e,2,2);i.fillStyle="#a9a69c";for(let e=3;e<16;e+=4)i.fillRect(0,e,16,1)});au.wrapS=au.wrapT=ni;function dv(i,e="#1f6f43"){return Ot(128,48,t=>{t.fillStyle=e,t.fillRect(0,0,128,48),t.strokeStyle="#f2f2ee",t.lineWidth=2,t.strokeRect(3,3,122,42),t.fillStyle="#f2f2ee",t.textAlign="center",t.textBaseline="middle",t.font="bold 15px Arial, sans-serif",t.fillText(i[0],64,i.length>1?17:24),i[1]&&(t.font="bold 12px Arial, sans-serif",t.fillText(i[1],64,34))})}function ou(i,e,t,n){return Ot(96,40,s=>{s.fillStyle=t,s.fillRect(0,0,96,40),s.fillStyle=n,s.textAlign="center",s.textBaseline="middle",s.font="bold 16px Arial Black, Arial, sans-serif",s.fillText(i,48,16),s.font="bold 9px Arial, sans-serif",s.fillText(e,48,32)})}function qs(i,e,t,n,s=!1){const r=new ct,a=n?9:7.4,o=6.6,l=2834261,c=6126486,h=8015150,u=s?Te.Siding:Te.Plaster;r.tile(Te.Concrete).box(a+.2,.45,o+.2,9407620,[0,.22,0]),r.tile(u).box(a,2.75,o,i,[0,1.8,0]),r.box(a-.6,2.6,o-.6,i,[0,4.55,-.1]),r.tile(Te.Roof).box(a+1.1,.22,o+1.1,e,[0,3.18,0]),r.tile(-1).box(a+.7,.18,o+.7,2763824,[0,3.05,0]),r.tile(Te.Roof).roof(a+1.6,o+1.8,1.9,e,[0,5.85,-.1]),r.tile(-1).box(a+1.6,.18,o+1.8,2763824,[0,5.84,-.1]),r.box(a+1.7,.22,.36,3093046,[0,7.78,-.1]);const f=o/2+.03;r.tile(Te.Planks).box(1.9,2.15,.06,h,[-a/2+1.6,1.53,f]),r.tile(-1),r.box(.08,2,.08,3811868,[-a/2+1.6,1.53,f+.04]),r.box(2.4,1.25,.06,l,[a/2-2,1.95,f]),r.box(2.55,.12,.1,t,[a/2-2,1.28,f+.03]),r.box(.06,1.25,.08,t,[a/2-2,1.95,f+.04]);const d=(o-.6)/2-.1+.03;r.box(2.6,1.9,.06,c,[-.9,4.45,d]),r.box(.06,1.9,.08,t,[-.9,4.45,d+.04]),r.box(1.3,1,.06,l,[a/2-1.5,4.8,d]);const x=a-1.6;r.tile(Te.Planks),r.box(x,.16,1.25,h,[-.3,3.5,d+.62]),r.box(x,.1,.1,h,[-.3,4.42,d+1.2]),r.box(x,.1,.1,h,[-.3,3.92,d+1.2]);for(let g=-x/2;g<=x/2+.01;g+=x/6)r.box(.08,.9,.08,h,[-.3+g,3.98,d+1.2]);for(const g of[-x/2-.3,x/2-.3])r.box(.1,.9,1.2,h,[g,3.98,d+.62]);r.tile(-1),r.box(x*.8,.04,.04,10133670,[-.3,5,d+1]),r.box(.8,.55,.3,15263970,[a/2-1,.75,f+.15]);for(const g of[-a/2-.03,a/2+.03])r.box(.06,1,1.4,l,[g,1.95,.6]),r.box(.06,.9,1.2,l,[g*((a-.6)/a),4.7,-.4]);return r.build()}const lu=[qs(15459279,4148318,13617334,!1),qs(14276303,4935509,15921126,!0),qs(14206108,9322286,7031344,!1),qs(12159584,3102822,15129803,!0,!0),qs(14867659,5591630,8015150,!1,!0)],cu=new Map;function hu(i){const e=cu.get(i);if(e)return e;const t=pn(i).clone(),n=t.getAttribute("color"),s=[new _e(16234959),new _e(15900092),new _e(16503777)];for(let r=0;r<n.count;r+=3){const a=n.getX(r),o=n.getY(r),l=n.getZ(r);if(o>a*1.05&&o>l){const c=s[r/3%3|0],h=.85+Math.min(.25,o*.4);for(let u=0;u<3;u++)n.setXYZ(r+u,Math.min(1,c.r*h),Math.min(1,c.g*h),Math.min(1,c.b*h))}else for(let c=0;c<3;c++)n.setXYZ(r+c,a*.85,o*.7,l*.7)}return t.userData.imported=!0,cu.set(i,t),t}const pv=Ba(16,12,i=>{let e=5;const t=()=>(e=(e*9301+49297)%233280)/233280,n=["#3f7a2c","#4f8f34","#64a63e","#7dbb4a"];for(let s=0;s<15;s++){const r=1+Math.floor(t()*14),a=4+Math.floor(t()*8),o=t()<.5?-1:1;for(let l=0;l<a;l++)i.fillStyle=n[Math.min(3,Math.floor(l/a*4))],i.fillRect(r+(l>a*.6?o:0),11-l,1,1)}for(const[s,r,a]of[[4,3,"#fff6e8"],[11,2,"#ffd84a"]])i.fillStyle=a,i.fillRect(s,r,2,1)}),mv=En({map:pv,alphaTest:.5,flatShading:!1}),xv=(()=>{const i=new Wt(1.4,1.05).translate(0,.5,0),e=[i,i.clone().rotateY(Math.PI/2),i.clone().rotateY(Math.PI),i.clone().rotateY(-Math.PI/2)].map(a=>a.toNonIndexed()),t=new Float32Array(e.flatMap(a=>Array.from(a.getAttribute("position").array))),n=new Float32Array(e.flatMap(a=>Array.from(a.getAttribute("uv").array))),s=new ot;s.setAttribute("position",new Mt(t,3)),s.setAttribute("uv",new Mt(n,2));const r=new Float32Array(t.length);for(let a=1;a<r.length;a+=3)r[a]=1;return s.setAttribute("normal",new Mt(r,3)),s.computeBoundingSphere(),s})(),uu=new Map,fu=[4673886,3883336,3100522,5986902,9061936,4152661],du=[15854556,15129538,14473423,13812386,16052714,13159888];function Ys(i,e,t){const n=`${i}:${e}:${t}`,s=uu.get(n);if(s)return s;const r=pn(i).clone(),a=r.getAttribute("color"),o=r.getAttribute("tile"),l=new _e(e),c=new _e(t);for(let h=0;h<a.count;h+=3){const u=a.getX(h),f=a.getY(h),d=a.getZ(h),x=Math.max(u,f,d),g=Math.min(u,f,d);let m=null,p=0,b=1;f>u*1.25&&f>d*1.05?(m=l,b=Math.min(1.15,f/.62),p=Te.Roof+1):x-g<.06&&x>.72?(m=c,b=x/.92,p=Te.Plaster+1):x-g<.06&&x<.42&&(p=Te.Concrete+1);for(let M=0;M<3;M++)m&&a.setXYZ(h+M,Math.min(1,m.r*b),Math.min(1,m.g*b),Math.min(1,m.b*b)),o.setX(h+M,p)}return r.userData.imported=!0,uu.set(n,r),r}const ps=[{id:"paint",label:"Pintura",jp:"塗装"},{id:"side",label:"Mural lateral",jp:"側面"},{id:"rear",label:"Porta traseira",jp:"後扉"},{id:"lamps",label:"Luzes",jp:"電飾"},{id:"andon",label:"Placa (andon)",jp:"行灯"},{id:"chrome",label:"Cromados",jp:"鍍金"}],bc=[{id:"paint-white",slot:"paint",name:"Branco pérola",desc:"Cabine branca com faixas azul e vermelha.",price:0,style:0,swatch:["#f4f3ee","#1f4fa8","#c8282b"]},{id:"paint-red",slot:"paint",name:"Vermelho laca",desc:"Vermelho brilhante com faixas douradas.",price:18e3,style:3,swatch:["#c41e2a","#f6cf48","#1a1a1e"]},{id:"paint-jade",slot:"paint",name:"Verde jade",desc:"Verde profundo com faixas brancas e ouro.",price:24e3,style:4,swatch:["#1f7a5c","#f4f3ee","#f6cf48"]},{id:"paint-navy",slot:"paint",name:"Azul-marinho",desc:"Azul escuro com faixas brancas e vermelhas.",price:24e3,style:4,swatch:["#1d2f6b","#f4f3ee","#d5141e"]},{id:"paint-black",slot:"paint",name:"Preto e ouro",desc:"Preto profundo com filetes de ouro: o clássico dos chefões.",price:34e3,style:5,swatch:["#18181c","#f6cf48","#c8202a"]},{id:"side-fuji",slot:"side",name:"Fuji e grous",desc:"Monte Fuji ao amanhecer, sol nascente e grous.",price:0,style:0,swatch:["#3d6fc0","#f2a24a","#d5141e"]},{id:"side-sun",slot:"side",name:"Sol nascente",desc:"Raios vermelhos e brancos de ponta a ponta.",price:26e3,style:4,swatch:["#c8202a","#f6ead0","#f6cf48"]},{id:"side-wave",slot:"side",name:"Grande onda",desc:"Ondas enormes com espuma, barcos e o Fuji ao fundo.",price:38e3,style:5,swatch:["#1b3f7a","#f4f0e0","#7fa6c9"]},{id:"side-koi",slot:"side",name:"Lago das carpas",desc:"Carpas coloridas nadando entre flores de lótus.",price:34e3,style:5,swatch:["#17605e","#f07a1a","#f4f3ee"]},{id:"side-moon",slot:"side",name:"Sakura ao luar",desc:"Noite azul, lua cheia e galhos de cerejeira.",price:44e3,style:6,swatch:["#151a45","#f2e6b0","#f2a0c0"]},{id:"rear-koi",slot:"rear",name:"Carpa saltando",desc:"A carpa sobe a cachoeira: perseverança.",price:0,style:0,swatch:["#c8202a","#f6ead0","#ffffff"]},{id:"rear-fuji",slot:"rear",name:"Fuji vermelho",desc:"O Fuji vermelho do fim de verão, com nuvens douradas.",price:2e4,style:3,swatch:["#b8321e","#f2a24a","#f6cf48"]},{id:"rear-tiger",slot:"rear",name:"Olhos do tigre",desc:"Listras de tigre e um olhar que assusta quem vem atrás.",price:28e3,style:4,swatch:["#f0a020","#18181c","#f4f3ee"]},{id:"lamps-rainbow",slot:"lamps",name:"Arco-íris",desc:"Luzes de todas as cores.",price:0,style:0,swatch:["#ffb020","#4fe36a","#3aa0ff","#ff6ad5"]},{id:"lamps-amber",slot:"lamps",name:"Âmbar clássico",desc:"Todas âmbar, como os dekotora dos anos 70.",price:12e3,style:2,swatch:["#ffb020","#ffcf4a"]},{id:"lamps-ruby",slot:"lamps",name:"Rubi",desc:"Vermelho e laranja, quente na noite.",price:14e3,style:2,swatch:["#ff3b2e","#ff7a2a"]},{id:"lamps-ice",slot:"lamps",name:"Azul-gelo",desc:"Azul e branco gelado.",price:16e3,style:3,swatch:["#3aa0ff","#bfe6ff"]},{id:"andon-tokaido",slot:"andon",name:"東海道 丸",desc:"Tōkaidō-maru: o nome de estrada do caminhão.",price:0,style:0,swatch:["#d61f2a","#fff1a8"]},{id:"andon-ichiban",slot:"andon",name:"一番星",desc:"Ichibanboshi: a primeira estrela da noite.",price:1e4,style:2,swatch:["#1d2f6b","#fff1a8"]},{id:"andon-yume",slot:"andon",name:"夢街道",desc:"Yume Kaidō: a estrada dos sonhos.",price:1e4,style:2,swatch:["#6a1a8a","#ffe0f0"]},{id:"andon-otoko",slot:"andon",name:"男一匹",desc:"Otoko ippiki: um homem sozinho na estrada.",price:14e3,style:3,swatch:["#18181c","#f6cf48"]},{id:"chrome-std",slot:"chrome",name:"Padrão",desc:"Para-choques, viseira e coroas de fábrica.",price:0,style:0,swatch:["#c9cfd6","#f2f4f7"]},{id:"chrome-stacks",slot:"chrome",name:"Quatro escapamentos",desc:"Mais um par de chaminés com pontas douradas.",price:3e4,style:4,swatch:["#f2f4f7","#f0c23a"]},{id:"chrome-crown",slot:"chrome",name:"Coroa alta",desc:"Coroa de cromo alta sobre a cabine, cheia de luzes.",price:45e3,style:6,swatch:["#c9cfd6","#ffb020","#ff3b2e"]},{id:"chrome-gold",slot:"chrome",name:"Tudo dourado",desc:"Todo o cromado banhado a ouro. Ostentação total.",price:7e4,style:9,swatch:["#f0c23a","#ffe08a"]}],Vl={paint:"paint-white",side:"side-fuji",rear:"rear-koi",lamps:"lamps-rainbow",andon:"andon-tokaido",chrome:"chrome-std"};function ms(i){return bc.find(e=>e.id===i)}function Gl(i){return bc.filter(e=>e.slot===i)}const Df="dekotora-garage";function gv(){var e,t;const i=bc.filter(n=>n.price===0).map(n=>n.id);try{const n=JSON.parse(localStorage.getItem(Df)||"null"),s=new Set([...i,...Array.isArray(n==null?void 0:n.owned)?n.owned.filter(a=>ms(a)):[]]),r={...Vl};for(const a of ps){const o=(e=n==null?void 0:n.look)==null?void 0:e[a.id];o&&s.has(o)&&((t=ms(o))==null?void 0:t.slot)===a.id&&(r[a.id]=o)}return{owned:[...s],look:r}}catch{return{owned:i,look:{...Vl}}}}function _v(i){try{localStorage.setItem(Df,JSON.stringify(i))}catch{}}function ta(i){return ps.reduce((e,t)=>{var n;return e+(((n=ms(i[t.id]))==null?void 0:n.style)??0)},0)}const vv=ps.reduce((i,e)=>i+Math.max(...Gl(e.id).map(t=>t.style)),0);function Mc(i,e,t,n,s,r,a){for(let o=0;o<s;o++){const l=o/s*Math.PI*2,c=(o+1)/s*Math.PI*2;i.fillStyle=o%2?r:a,i.beginPath(),i.moveTo(e,t),i.lineTo(e+Math.cos(l)*n,t+Math.sin(l)*n),i.lineTo(e+Math.cos(c)*n,t+Math.sin(c)*n),i.closePath(),i.fill()}}function za(i,e,t,n,s,r=1){let a=r;const o=()=>(a=(a*9301+49297)%233280)/233280,l=i.createLinearGradient(0,e,0,n);l.addColorStop(0,"#1f5fae"),l.addColorStop(1,"#0d2c66"),i.fillStyle=l,i.fillRect(0,e,t,n-e);for(let c=0;c<4;c++){const h=e+c*s*.62;for(let u=-s+c%2*(s/2);u<t+s;u+=s){i.fillStyle=c%2?"#2f74c4":"#255fb0",i.beginPath(),i.arc(u,h+s*.55,s*.55,Math.PI,0),i.fill(),i.strokeStyle="#f4f7fb",i.lineWidth=1.6,i.beginPath(),i.arc(u,h+s*.55,s*.55,Math.PI*1.08,Math.PI*1.75),i.stroke(),i.fillStyle="#ffffff";for(let f=0;f<3;f++){const d=Math.PI*(1.2+f*.17);i.beginPath(),i.arc(u+Math.cos(d)*s*.55,h+s*.55+Math.sin(d)*s*.55,1.1+o()*.8,0,Math.PI*2),i.fill()}}}}function Mr(i,e,t,n,s){let r=s;const a=()=>(r=(r*9301+49297)%233280)/233280;for(let o=0;o<n;o++){const l=a()*e,c=a()*t*.7,h=1.6+a()*1.4;i.fillStyle=o%4?"#f8b4cd":"#ffffff";for(let u=0;u<5;u++){const f=u/5*Math.PI*2;i.beginPath(),i.arc(l+Math.cos(f)*h*.7,c+Math.sin(f)*h*.7,h*.6,0,Math.PI*2),i.fill()}i.fillStyle="#e04f86",i.fillRect(l-.5,c-.5,1,1)}}function xn(i,e,t,n){i.fillStyle="#f3c53c",i.strokeStyle="#8a5a12",i.lineWidth=1;for(const[s,r,a]of[[0,0,1],[1.1,-.35,.8],[2,.05,.9],[-1,.1,.7]])i.beginPath(),i.arc(e+s*n,t+r*n,a*n,0,Math.PI*2),i.fill(),i.stroke();i.fillRect(e-1.3*n,t,4*n,.9*n)}function yi(i,e,t){i.strokeStyle="#6e430c",i.lineWidth=6,i.strokeRect(3,3,e-6,t-6),i.strokeStyle="#f6cf48",i.lineWidth=3,i.strokeRect(3,3,e-6,t-6),i.strokeStyle="#fff4c2",i.lineWidth=1,i.strokeRect(5,5,e-10,t-10)}function Ui(i,e,t,n,s,r,a=1){i.save(),i.translate(e,t),i.scale(a*n,n),i.rotate(-.35),i.fillStyle=s,i.strokeStyle="#1a1a1a",i.lineWidth=.8,i.beginPath(),i.ellipse(0,0,16,7,0,0,Math.PI*2),i.fill(),i.stroke(),i.beginPath(),i.moveTo(-13,0),i.lineTo(-27,-9),i.lineTo(-23,0),i.lineTo(-27,9),i.closePath(),i.fill(),i.stroke(),i.fillStyle=r,i.beginPath(),i.ellipse(2,-2,6,3.5,.2,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(-7,1,3.5,2.5,0,0,Math.PI*2),i.fill(),i.fillStyle="#111",i.beginPath(),i.arc(11,-2,1.2,0,Math.PI*2),i.fill(),i.restore()}function Nf(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#14306e"),e.addColorStop(.45,"#3d6fc0"),e.addColorStop(.75,"#f2a24a"),e.addColorStop(1,"#f6d27a"),i.fillStyle=e,i.fillRect(0,0,256,84),i.save(),i.beginPath(),i.rect(160,0,96,84),i.clip(),Mc(i,212,40,130,22,"rgba(200,32,42,0.9)","rgba(255,236,200,0.9)"),i.restore(),i.fillStyle="#d5141e",i.beginPath(),i.arc(212,40,17,0,Math.PI*2),i.fill(),i.fillStyle="#2a3c78",i.beginPath(),i.moveTo(40,66),i.lineTo(98,18),i.lineTo(110,18),i.lineTo(172,66),i.closePath(),i.fill(),i.fillStyle="#f4f6fb",i.beginPath(),i.moveTo(82,31),i.lineTo(98,18),i.lineTo(110,18),i.lineTo(127,31);for(let t=127;t>=82;t-=5)i.lineTo(t,31+(t/5%2?4:0));i.closePath(),i.fill(),xn(i,28,20,5),xn(i,140,46,4),xn(i,60,52,4);for(const[t,n,s]of[[130,16,1],[150,24,.8]])i.save(),i.translate(t,n),i.scale(s,s),i.strokeStyle="#ffffff",i.lineWidth=2,i.beginPath(),i.moveTo(-9,-3),i.quadraticCurveTo(-3,2,0,0),i.quadraticCurveTo(3,2,9,-3),i.stroke(),i.fillStyle="#d5141e",i.fillRect(-1,-1,2,2),i.restore();za(i,62,256,84,13,7),Ui(i,30,64,.7,"#f07a1a","#ffffff"),Mr(i,256,84,30,11),yi(i,256,84),i.fillStyle="#14141a",i.fillRect(236,10,14,50),i.strokeStyle="#f6cf48",i.lineWidth=1,i.strokeRect(236.5,10.5,13,49),i.fillStyle="#f6cf48",i.font="bold 11px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",["東","海","道"].forEach((t,n)=>i.fillText(t,243,19+n*15))}function Uf(i){Mc(i,50,54,120,24,"#c8202a","#f6ead0"),i.fillStyle="#d5141e",i.beginPath(),i.arc(50,54,20,0,Math.PI*2),i.fill(),i.strokeStyle="#f6cf48",i.lineWidth=2,i.beginPath(),i.arc(50,54,22,0,Math.PI*2),i.stroke(),Ui(i,52,56,1.2,"#ffffff","#e0381c"),xn(i,14,18,4),xn(i,74,24,4),za(i,86,100,116,14,3),Mr(i,100,116,18,5),yi(i,100,116),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(49.5,6,1,104)}function bv(i,e){i.fillStyle=e.body,i.fillRect(0,0,120,120);const t=i.createLinearGradient(0,8,0,52);t.addColorStop(0,"#1b3d4f"),t.addColorStop(.5,"#3d6f86"),t.addColorStop(1,"#1a2b38"),i.fillStyle="#15171b",i.fillRect(5,6,110,50),i.fillStyle=t,i.fillRect(8,9,104,44),i.fillStyle="#0f4a3a",i.fillRect(8,9,104,9),i.fillStyle="#f6cf48",i.font="bold 7px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("夢 街 道",60,13.8),i.fillStyle="rgba(255,255,255,0.22)",i.beginPath(),i.moveTo(20,53),i.lineTo(42,19),i.lineTo(54,19),i.lineTo(32,53),i.fill(),i.beginPath(),i.moveTo(64,53),i.lineTo(80,19),i.lineTo(85,19),i.lineTo(69,53),i.fill(),i.fillStyle="#15171b",i.fillRect(59,9,2,44),i.strokeStyle="#111",i.lineWidth=1.4,i.beginPath(),i.moveTo(22,52),i.lineTo(52,44),i.moveTo(68,52),i.lineTo(98,44),i.stroke(),i.fillStyle=e.s1,i.fillRect(0,60,120,9),i.fillStyle=e.s2,i.fillRect(0,70,120,3);const n=i.createLinearGradient(0,76,0,100);n.addColorStop(0,"#f2f5f8"),n.addColorStop(.5,"#8d97a2"),n.addColorStop(1,"#e4e9ee"),i.fillStyle=n,i.fillRect(24,76,72,26),i.fillStyle="#2b2f36";for(let s=79;s<100;s+=4)i.fillRect(27,s,66,2);i.fillStyle="#f6cf48",i.beginPath(),i.arc(60,89,5,0,Math.PI*2),i.fill(),i.fillStyle="#c8202a",i.beginPath(),i.arc(60,89,3,0,Math.PI*2),i.fill();for(const s of[4,100])i.fillStyle="#c9ced4",i.fillRect(s,78,16,22),i.fillStyle="#fffbe6",i.fillRect(s+2,80,12,8),i.fillRect(s+2,90,12,8),i.fillStyle="rgba(160,190,220,0.6)",i.fillRect(s+3,81,4,3),i.fillRect(s+3,91,4,3);i.fillStyle="#f59a1a",i.fillRect(4,104,16,6),i.fillRect(100,104,16,6),i.fillStyle="#2a2d33",i.fillRect(0,112,120,8)}function Mv(i,e){i.fillStyle=e.body,i.fillRect(0,0,110,120),i.fillStyle="#15171b",i.fillRect(6,6,74,46);const t=i.createLinearGradient(0,8,80,52);t.addColorStop(0,"#3d6f86"),t.addColorStop(1,"#162633"),i.fillStyle=t,i.fillRect(9,9,68,40),i.fillStyle="rgba(255,255,255,0.2)",i.beginPath(),i.moveTo(14,49),i.lineTo(34,9),i.lineTo(44,9),i.lineTo(24,49),i.fill(),i.fillStyle="#15171b",i.fillRect(84,10,20,36),i.fillStyle="#33505f",i.fillRect(86,12,16,32),i.fillStyle=e.s1,i.fillRect(0,60,110,9),i.fillStyle=e.s2,i.fillRect(0,70,110,3),i.strokeStyle=e.line,i.lineWidth=1,i.strokeRect(4.5,4.5,78,104),i.fillStyle="#9aa2aa",i.fillRect(62,78,14,4),i.fillStyle="#e05a8c";for(let n=0;n<5;n++){const s=n/5*Math.PI*2-Math.PI/2;i.beginPath(),i.arc(30+Math.cos(s)*5,90+Math.sin(s)*5,4,0,Math.PI*2),i.fill()}i.fillStyle="#f6cf48",i.beginPath(),i.arc(30,90,2.5,0,Math.PI*2),i.fill(),i.fillStyle="#2a2d33",i.fillRect(0,110,110,10),i.fillStyle="#b9c0c7",i.fillRect(10,112,40,3)}function yv(i,e){const t=i.createLinearGradient(0,0,0,26);t.addColorStop(0,e.top),t.addColorStop(1,e.bottom),i.fillStyle=t,i.fillRect(0,0,128,26),i.strokeStyle="#f6cf48",i.lineWidth=2,i.strokeRect(2,2,124,22),i.fillStyle=e.ink,i.font="bold 17px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e.text,64,14)}function Sv(i){Mc(i,128,100,320,40,"#c8202a","#f6ead0"),i.fillStyle="#d5141e",i.beginPath(),i.arc(128,100,46,0,Math.PI*2),i.fill(),i.strokeStyle="#f6cf48",i.lineWidth=3,i.beginPath(),i.arc(128,100,49,0,Math.PI*2),i.stroke(),xn(i,22,22,6),xn(i,210,18,5),xn(i,62,58,4),xn(i,186,60,4),Mr(i,256,84,16,21),yi(i,256,84),i.fillStyle="#14141a",i.fillRect(118,8,20,30),i.strokeStyle="#f6cf48",i.lineWidth=1,i.strokeRect(118.5,8.5,19,29),i.fillStyle="#f6cf48",i.font="bold 12px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("日",128,16),i.fillText("本",128,30)}function Tv(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#d9cfb0"),e.addColorStop(1,"#f3ead2"),i.fillStyle=e,i.fillRect(0,0,256,84),i.fillStyle="#2a4a86",i.beginPath(),i.moveTo(150,70),i.lineTo(176,46),i.lineTo(202,70),i.fill(),i.fillStyle="#f4f6fb",i.beginPath(),i.moveTo(170,52),i.lineTo(176,46),i.lineTo(182,52),i.lineTo(178,54),i.lineTo(174,51),i.closePath(),i.fill();const t=(n,s)=>{i.fillStyle=n,i.beginPath(),i.moveTo(0,84),i.lineTo(0,46+s*6),i.quadraticCurveTo(30+s*6,2+s*8,92-s*6,10+s*8),i.quadraticCurveTo(122-s*8,16+s*6,118-s*8,34+s*4),i.quadraticCurveTo(104-s*6,24+s*4,92-s*6,36+s*4),i.quadraticCurveTo(76,62,150,84),i.closePath(),i.fill()};t("#163a72",0),t("#2a5c9e",1),t("#163a72",2),i.fillStyle="#ffffff";for(let n=0;n<=1;n+=.05){const s=30+n*88,r=8+Math.sin(n*Math.PI)*-2+n*n*26;for(let a=0;a<3;a++)i.beginPath(),i.arc(s+a*1.8,r-a*1.6+(n>.8?a*3:0),1.6-a*.3,0,Math.PI*2),i.fill()}i.strokeStyle="#e8f0fa",i.lineWidth=1.2;for(let n=0;n<4;n++)i.beginPath(),i.moveTo(4,60+n*6),i.quadraticCurveTo(36+n*4,22+n*8,84-n*4,22+n*7),i.stroke();for(const[n,s,r]of[[140,72,-.15],[214,66,.12]]){i.save(),i.translate(n,s),i.rotate(r),i.fillStyle="#e8d6a6",i.beginPath(),i.moveTo(-18,0),i.lineTo(18,-3),i.lineTo(14,3),i.lineTo(-14,4),i.closePath(),i.fill(),i.fillStyle="#2a2a30";for(let a=-12;a<=10;a+=4)i.fillRect(a,-4,2,3);i.restore()}za(i,70,256,84,12,9),yi(i,256,84)}function Ev(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#1d7470"),e.addColorStop(1,"#0c3a40"),i.fillStyle=e,i.fillRect(0,0,256,84),i.strokeStyle="rgba(200,240,235,0.35)",i.lineWidth=1;for(const[t,n,s]of[[40,20,10],[120,60,14],[200,26,12],[236,66,8],[80,44,8]])for(let r=0;r<2;r++)i.beginPath(),i.ellipse(t,n,s+r*6,(s+r*6)*.4,0,0,Math.PI*2),i.stroke();for(const[t,n,s]of[[24,66,11],[96,16,9],[168,70,12],[226,14,9],[140,34,7]])i.fillStyle="#3f8f3a",i.beginPath(),i.arc(t,n,s,.3,Math.PI*2-.1),i.lineTo(t,n),i.fill(),i.strokeStyle="#2a6a2a",i.stroke();for(const[t,n]of[[30,60],[174,62],[100,12]]){for(let s=0;s<6;s++){const r=s/6*Math.PI-Math.PI;i.fillStyle=s%2?"#f6a6c6":"#fbd3e2",i.beginPath(),i.ellipse(t+Math.cos(r)*3,n+Math.sin(r)*3,2.2,4.5,r+Math.PI/2,0,Math.PI*2),i.fill()}i.fillStyle="#f6cf48",i.fillRect(t-1,n-2,2,2)}Ui(i,60,34,.9,"#f07a1a","#ffffff"),Ui(i,130,52,1,"#ffffff","#e0381c",-1),Ui(i,196,44,.85,"#f6cf48","#1a1a1a"),Ui(i,236,36,.6,"#e0381c","#ffffff",-1),Ui(i,92,70,.6,"#ffffff","#1a1a1a"),Mr(i,256,84,14,31),yi(i,256,84)}function wv(i){const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#0b0f2e"),e.addColorStop(1,"#2a3478"),i.fillStyle=e,i.fillRect(0,0,256,84);let t=7;const n=()=>(t=(t*9301+49297)%233280)/233280;i.fillStyle="#ffffff";for(let a=0;a<40;a++)i.fillRect(n()*256,n()*60,1,1);const s=i.createRadialGradient(176,30,10,176,30,40);s.addColorStop(0,"rgba(255,240,190,0.55)"),s.addColorStop(1,"rgba(255,240,190,0)"),i.fillStyle=s,i.fillRect(120,0,120,84),i.fillStyle="#f6ecc0",i.beginPath(),i.arc(176,30,19,0,Math.PI*2),i.fill(),i.fillStyle="rgba(200,180,120,0.35)",i.beginPath(),i.arc(170,26,4,0,Math.PI*2),i.arc(182,36,3,0,Math.PI*2),i.fill(),i.fillStyle="#0a0c1e";for(let a=0;a<4;a++){const o=80-a*11,l=26-a*4;i.beginPath(),i.moveTo(86-l,o),i.quadraticCurveTo(86,o-6,86+l,o),i.lineTo(86+l*.6,o-4),i.lineTo(86-l*.6,o-4),i.closePath(),i.fill(),i.fillRect(86-l*.45,o-1,l*.9,4)}i.fillRect(85,26,2,12);const r=(a,o,l)=>{i.strokeStyle="#2a1410",i.lineCap="round";let c=a,h=o;l.forEach(([u,f],d)=>{i.lineWidth=4-d*.8,i.beginPath(),i.moveTo(c,h),i.lineTo(u,f),i.stroke();for(let x=0;x<7;x++){const g=u+(n()-.5)*16,m=f+(n()-.5)*10;i.fillStyle=x%3?"#f2a0c0":"#fde0ea",i.beginPath(),i.arc(g,m,2+n()*1.5,0,Math.PI*2),i.fill()}c=u,h=f})};r(0,4,[[26,14],[50,12],[70,24],[84,20]]),r(256,70,[[232,60],[214,66],[200,56]]),Mr(i,256,84,22,41),yi(i,256,84)}function Av(i){const e=i.createLinearGradient(0,0,0,116);e.addColorStop(0,"#f2b45a"),e.addColorStop(.6,"#f6dc9a"),e.addColorStop(1,"#7fa6c9"),i.fillStyle=e,i.fillRect(0,0,100,116),i.fillStyle="#b8321e",i.beginPath(),i.moveTo(-6,96),i.quadraticCurveTo(30,60,44,28),i.lineTo(56,28),i.quadraticCurveTo(70,60,106,96),i.closePath(),i.fill(),i.fillStyle="#7a1c12";for(let t=0;t<5;t++)i.beginPath(),i.moveTo(46+t*2,32),i.lineTo(30+t*9,92),i.lineTo(33+t*9,92),i.closePath(),i.fill();i.fillStyle="#f4f6fb",i.beginPath(),i.moveTo(44,28),i.lineTo(56,28),i.lineTo(60,36),i.lineTo(55,33),i.lineTo(50,38),i.lineTo(45,33),i.lineTo(40,36),i.closePath(),i.fill(),xn(i,14,20,4),xn(i,70,14,5),xn(i,22,70,4),za(i,92,100,116,12,5),yi(i,100,116),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(49.5,6,1,104)}function Rv(i){i.fillStyle="#f0a020",i.fillRect(0,0,100,116),i.fillStyle="#f6d070",i.beginPath(),i.ellipse(50,66,30,40,0,0,Math.PI*2),i.fill(),i.fillStyle="#18181c";for(let e=0;e<7;e++){const t=8+e*15;for(const n of[-1,1]){const s=n<0?0:100;i.beginPath(),i.moveTo(s,t),i.lineTo(50+n*(14+e%2*6),t+5),i.lineTo(s,t+9),i.closePath(),i.fill()}}i.fillStyle="#f4f3ee",i.beginPath(),i.ellipse(50,86,18,12,0,0,Math.PI*2),i.fill();for(const e of[32,68])i.fillStyle="#d8f04a",i.beginPath(),i.ellipse(e,48,10,6,e<50?.25:-.25,0,Math.PI*2),i.fill(),i.strokeStyle="#18181c",i.lineWidth=2,i.stroke(),i.fillStyle="#18181c",i.fillRect(e-1.5,42,3,12);i.fillStyle="#c8202a",i.beginPath(),i.moveTo(44,76),i.lineTo(56,76),i.lineTo(50,82),i.closePath(),i.fill(),i.fillStyle="#18181c",i.font="bold 16px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("虎",50,104),yi(i,100,116),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(49.5,6,1,104)}const pu={"paint-white":{body:"#f4f3ee",s1:"#1f4fa8",s2:"#c8282b",line:"#8e8f8c"},"paint-red":{body:"#c41e2a",s1:"#f6cf48",s2:"#1a1a1e",line:"#7a1018"},"paint-jade":{body:"#1f7a5c",s1:"#f4f3ee",s2:"#f6cf48",line:"#0f4a38"},"paint-navy":{body:"#1d2f6b",s1:"#f4f3ee",s2:"#d5141e",line:"#0e1a40"},"paint-black":{body:"#18181c",s1:"#f6cf48",s2:"#c8202a",line:"#3a3a40"}},mu={"andon-tokaido":{text:"東海道 丸",top:"#d61f2a",bottom:"#8d0f17",ink:"#fff1a8"},"andon-ichiban":{text:"一番星",top:"#2a4aa0",bottom:"#121f55",ink:"#fff1a8"},"andon-yume":{text:"夢街道",top:"#8a2ab0",bottom:"#3f0d5a",ink:"#ffe0f0"},"andon-otoko":{text:"男一匹",top:"#2a2a30",bottom:"#0c0c0e",ink:"#f6cf48"}},Cv={"side-fuji":Nf,"side-sun":Sv,"side-wave":Tv,"side-koi":Ev,"side-moon":wv},Pv={"rear-koi":Uf,"rear-fuji":Av,"rear-tiger":Rv},xu={"lamps-rainbow":[16756768,16726830,5235562,3842303,16769354,16739029],"lamps-amber":[16756768,16762432,16751120],"lamps-ruby":[16726830,16738858,16719952],"lamps-ice":[3842303,12576511,6998271]},gu=new Map;function js(i,e,t,n){let s=gu.get(i);return s||(s=Ot(e,t,n),gu.set(i,s)),s}const Iv=Ot(32,36,i=>{i.fillStyle="#c8202a",i.fillRect(0,0,32,36),i.fillStyle="#ffffff",i.font="bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("夢",16,18),i.strokeStyle="#f6cf48",i.lineWidth=1.5,i.strokeRect(2,2,28,32)}),ki=Ot(32,32,i=>{const e=i.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,32,32)},1),Hl=new Map;let Ff=null;function Lv(i){const e=i?"gold":"chrome";let t=Hl.get(e);return t||(t=new Da({vertexColors:!0,metalness:.92,roughness:i?.26:.2,flatShading:!0,envMapIntensity:1.05,color:i?16761418:16777215,envMap:Ff}),Hl.set(e,t)),t}function No(i){Ff=i;for(const e of Hl.values())e.envMap=i,e.needsUpdate=!0}function jn(i,e,t,n,s,r,a=0,o=!1){const l=new Wt(i,e);if(o){const h=l.getAttribute("uv");for(let u=0;u<h.count;u++)h.setX(u,1-h.getX(u))}const c=new ze(l,t);return c.position.set(n,s,r),c.rotation.y=a,c}function Dv(i=Vl){const e=new on,t=[],n=pu[i.paint]??pu["paint-white"],s=i.chrome==="chrome-gold",r=new ct,a=new ct,o=13225942,l=15922423,c=15778362,h=1710621,u=[0,0,Math.PI/2],f=[Math.PI/2,0,0];r.box(2,.45,10.4,2039843,[0,.95,0]);const d=(V,He,je)=>{const Z=Math.sign(V);r.cyl(.55,.55,je?.64:.42,18,h,[V,.55,He],u),r.cyl(.42,.42,je?.66:.44,18,2763310,[V,.55,He],u),a.cyl(.36,.36,.05,16,l,[V+Z*(je?.33:.22),.55,He],u),a.cyl(.14,.2,.16,10,o,[V+Z*(je?.38:.27),.55,He],u);for(let te=0;te<8;te++){const ve=te/8*Math.PI*2;a.box(.05,.05,.05,l,[V+Z*(je?.37:.26),.55+Math.sin(ve)*.25,He+Math.cos(ve)*.25])}};for(const V of[-1.03,1.03])d(V,-3.75,!1),d(V*.98,2.45,!0),d(V*.98,3.75,!0);a.cyl(.33,.33,1.5,14,l,[-1,1,-1.7],f),a.cyl(.2,.2,.9,10,o,[1,1,-1.4],f),r.rbox(2.46,2.5,2.25,.16,new _e(n.body).getHex(),[0,2.42,-4.42]),a.rbox(2.8,.55,.5,.16,o,[0,.86,-5.7]),a.rbox(2.9,.12,.56,.05,l,[0,1.17,-5.7]),a.rbox(2.5,.14,.4,.05,l,[0,.52,-5.78]),a.rbox(2.7,.18,.8,.07,l,[0,3.72,-5.4],[.32,0,0]);for(const V of[-1.38,1.38])a.cyl(.025,.025,1,6,o,[V,2,-5.6],[.62,0,0]),r.rbox(.18,.34,.08,.03,1776671,[V,2.45,-5.92]),a.rbox(.2,.36,.04,.02,o,[V,2.45,-5.87]);a.rbox(2.36,.5,.9,.1,o,[0,3.98,-4.75]),a.rbox(2.5,.08,1,.03,l,[0,4.25,-4.75]);for(const V of[-1.07,1.07])a.cyl(.12,.12,3.7,10,l,[V,3,-3.12]),a.cyl(.15,.12,.3,10,c,[V,4.95,-3.12]),i.chrome==="chrome-stacks"&&(a.cyl(.12,.12,4.3,10,l,[V,3.3,-2.8]),a.cyl(.15,.12,.3,10,c,[V,5.55,-2.8]),a.box(.1,.08,.36,o,[V,4.2,-2.96]));if(i.chrome==="chrome-crown"){a.rbox(2.6,1,.36,.1,o,[0,4.72,-5.02]),a.rbox(2.8,.12,.42,.05,l,[0,5.24,-5.02]);for(const V of[-1.42,1.42])a.rbox(.1,1.2,.34,.04,l,[V,4.66,-5.02],[0,0,V>0?-.4:.4]);a.rbox(.16,.9,.3,.05,c,[0,4.72,-5.2])}a.rbox(2.5,2.95,8.1,.1,11121082,[0,2.78,1.45]);for(const V of[-1.27,1.27]){a.rbox(.1,.16,8.15,.04,l,[V,4.24,1.45]),a.rbox(.1,.16,8.15,.04,l,[V,1.32,1.45]);for(const He of[-2.58,5.48])a.rbox(.14,3,.14,.04,l,[V,2.78,He])}a.rbox(2.7,.8,.32,.1,o,[0,4.62,-2.45]),a.rbox(2.95,.12,.36,.05,l,[0,5.04,-2.45]);for(const V of[-1.42,1.42])a.rbox(.1,1,.3,.04,l,[V,4.5,-2.45],[0,0,V>0?-.35:.35]);a.rbox(2.7,.2,.18,.06,l,[0,4.28,5.52]);for(const V of[-.78,-.3,.3,.78])a.cyl(.035,.035,2.55,6,l,[V,2.75,5.58]),a.box(.09,.34,.09,o,[V+.08,2.2,5.63]);for(const V of[1.02,1.32])a.cyl(.03,.03,2.9,6,l,[V,2.6,5.66]);for(let V=1.3;V<4;V+=.35)a.cyl(.022,.022,.32,5,l,[1.17,V,5.66],u);a.rbox(2.55,.68,.34,.1,o,[0,4.76,5.36]);for(const V of[-1.25,1.25])a.rbox(.14,.42,4.6,.07,o,[V,1.06,-.55]),a.rbox(.16,.08,4.62,.03,c,[V,1.3,-.55]);a.rbox(2.9,.64,.52,.16,o,[0,.86,5.8]),a.rbox(3,.12,.58,.05,l,[0,1.22,5.8]),a.rbox(2.4,.16,.32,.05,l,[0,.43,5.84]);for(const V of[-1.55,1.55])a.rbox(.42,.14,.5,.05,l,[V,1.36,5.8],[0,0,V>0?.45:-.45]);e.add(new ze(r.build(),jt)),e.add(new ze(a.build(),Lv(s)));const x=V=>{const He=En({map:V,flatShading:!1});return t.push(He),He},g=js(`front-${i.paint}`,120,120,V=>bv(V,n)),m=js(`side-${i.paint}`,110,120,V=>Mv(V,n)),p=js(i.side,256,84,Cv[i.side]??Nf),b=js(i.rear,100,116,Pv[i.rear]??Uf),M=js(i.andon,128,26,V=>yv(V,mu[i.andon]??mu["andon-tokaido"]));e.add(jn(2.36,2.42,x(g),0,2.42,-5.552,Math.PI)),e.add(jn(2.12,2.42,x(m),1.234,2.42,-4.42,Math.PI/2,!0)),e.add(jn(2.12,2.42,x(m),-1.234,2.42,-4.42,-Math.PI/2));const E=x(p);e.add(jn(7.75,2.6,E,1.257,2.78,1.45,Math.PI/2)),e.add(jn(7.75,2.6,E,-1.257,2.78,1.45,-Math.PI/2)),e.add(jn(2.3,2.72,x(b),0,2.76,5.512));const T=Jt({map:M});t.push(T),e.add(jn(2.35,.48,T,0,4.76,5.535)),e.add(jn(2.2,.42,T,0,3.98,-5.21,Math.PI));const w=En({map:Iv,flatShading:!1,side:rn});t.push(w);for(const V of[-1,1])e.add(jn(.78,.9,w,V,.56,4.62));const C=[new ct,new ct,new ct],L=[[],[],[]],y=[[],[],[]],v=xu[i.lamps]??xu["lamps-rainbow"],P=new _e;let U=0;const F=(V,He,je,Z,te=.09,ve)=>{const we=U%3,J=ve??v[U%v.length],Re=Z==="x"?u:Z==="z"?f:void 0;C[we].cyl(te,te,.07,10,J,[V,He,je],Re),L[we].push(V+(Z==="x"?Math.sign(V)*.06:0),He+(Z==="y"?.05:0),je+(Z==="z"?Math.sign(je)*.06:0)),P.setHex(J),y[we].push(P.r,P.g,P.b),U++};for(let V=-2.2;V<=5.3;V+=.55)F(-1.33,4.38,V,"x"),F(1.33,4.38,V,"x");for(let V=-2.6;V<=1.6;V+=.38)F(-1.33,1.06,V,"x",.07),F(1.33,1.06,V,"x",.07);for(let V=-1.2;V<=1.21;V+=.24)F(V,4.62,-2.28,"z",.08);for(let V=-1.1;V<=1.11;V+=.22)F(V,4.31,-5.22,"z",.06);for(let V=-1.15;V<=1.16;V+=.23)F(V,3.83,-5.78,"z",.07);if(i.chrome==="chrome-crown")for(let V=-1.15;V<=1.16;V+=.23)F(V,4.95,-5.22,"z",.08),F(V,4.5,-5.22,"z",.07);for(let V=-1.15;V<=1.16;V+=.23)F(V,4.36,5.64,"z",.08);for(let V=1.5;V<=4.1;V+=.32)F(-1.27,V,5.58,"z",.07),F(1.27,V,5.58,"z",.07);for(let V=-1.1;V<=1.11;V+=.275)F(V,5.12,5.36,"y",.07);for(let V=-1.2;V<=1.21;V+=.3)F(V,.86,-5.97,"z",.08,v[0]);for(let V=-1.3;V<=1.31;V+=.2)F(V,.62,6.08,"z",.065);const W=C.map(()=>Jt({vertexColors:!0}));t.push(...W),C.forEach((V,He)=>e.add(new ze(V.build(),W[He])));const I=L.map(()=>new Rn({map:ki,size:.85,vertexColors:!0,transparent:!0,depthWrite:!1,blending:kn,opacity:.8}));t.push(...I),L.forEach((V,He)=>{const je=new ot;je.setAttribute("position",new Ze(V,3)),je.setAttribute("color",new Ze(y[He],3));const Z=new Bn(je,I[He]);Z.renderOrder=2,e.add(Z)});const O=new ct,K=[];for(const V of[-1.24,-.95,-.66,.66,.95,1.24])O.cyl(.12,.12,.08,14,16722458,[V,.98,6.07],f),K.push(V,.98,6.14);const H=Jt({vertexColors:!0,color:7829367});t.push(H),e.add(new ze(O.build(),H));const ae=new ot;ae.setAttribute("position",new Ze(K,3));const re=new Rn({map:ki,size:1.3,color:16724e3,transparent:!0,depthWrite:!1,blending:kn,opacity:0}),Ae=new Bn(ae,re);Ae.renderOrder=2,e.add(Ae),t.push(re);const Xe=zl(2.7,11.6);return Xe.userData.sharedGeometry=!0,e.add(Xe),{group:e,own:t,lightMats:W,glowMats:I,brakeMat:H,brakeGlow:re}}function Nv(i){i.group.traverse(e=>{const t=e.geometry;t&&!e.userData.sharedGeometry&&t.dispose()});for(const e of i.own)e.dispose()}const Of=12763320,Uv=(()=>{const i=new ct().tile(Te.Concrete);i.box(10.4,1.2,1,Of,[0,0,0]),i.box(.35,1.5,1,13684422,[-5.05,1.3,0]),i.box(.35,1.5,1,13684422,[5.05,1.3,0]),i.box(11,.25,1,10263186,[0,-.62,0]),i.tile(Te.Gravel).box(9.6,.16,1,9077882,[0,.66,0]),i.tile(-1);for(const e of[-2.2,2.2])for(const t of[-.72,.72])i.box(.12,.16,1,6053731,[e+t,.82,0]);return i.build()})(),Fv=new ct().tile(Te.Concrete).box(2.6,1,1.8,Of,[0,.5,0]).build(),Ov=new ct().box(.22,6.2,.22,9409174,[-4.6,3.1,0]).box(5.6,.16,.16,9409174,[-1.9,5.9,0]).box(.06,.6,.06,5593180,[-2.2,5.5,0]).box(.06,.6,.06,5593180,[2.2,5.5,0]).build(),kv=new ct().tile(Te.Concrete).box(13,9.5,1.6,11908011,[0,4.75,0]).tile(-1).box(9.6,6.6,1.8,1447706,[0,3.9,0]).build(),pa=17.5;function os(i,e,t,n){const s=pn(i),r=s.boundingBox.getSize(new D),a=new ze(s,jt);return a.scale.set(t/r.x,n/r.y,pa/r.z),a.rotation.order="YXZ",a.userData.flip=e,a.castShadow=!0,a.receiveShadow=!0,a}function _u(i,e,t){const n=[];if(i==="bullet"){n.push(os("train-electric-bullet-a",!1,3.4,4.2));for(let s=0;s<6;s++)n.push(os("train-electric-bullet-b",!1,3.4,4.2));n.push(os("train-electric-bullet-a",!0,3.4,4.2))}else{n.push(os("train-electric-city-a",!1,3,4.4));for(let s=0;s<3;s++)n.push(os("train-electric-city-c",!1,3,4.4));n.push(os("train-electric-city-a",!0,3,4.4))}return{cars:n,s:0,dir:e,speed:i==="bullet"?62:34,track:t,active:!1,wait:0}}const Bv=new ct().tile(Te.Concrete).box(.18,1.15,1,13223612,[0,.575,0]).box(.26,.08,1,11118236,[0,1.19,0]).build(),kf={file:"shiroi-kiro.mp3",title:"Shiroi Kiro (白い帰路)",artist:"Maou-Damashii"},Uo=[{file:"hatsumode.mp3",title:"Hatsumōde (初詣)",artist:"Maou-Damashii"},{file:"wa-no-wa.mp3",title:"Wa no Wa (和の輪)",artist:"Maou-Damashii"},{file:"yuhi-no-oka.mp3",title:"Yūhi no Shizumu Oka e (夕日の沈む丘へ)",artist:"Maou-Damashii"},{file:"yureru-chochin.mp3",title:"Yureru Chōchin (揺れる提灯)",artist:"Maou-Damashii"},kf],vu={engine:"engine.wav",horn:"horn.mp3",crash:"crash.mp3",start:"start.mp3",whoosh:"whoosh.mp3"},bu="dekotora-mute";class zv{constructor(){ee(this,"ctx",null);ee(this,"master");ee(this,"musicBus");ee(this,"sfxBus");ee(this,"buffers",new Map);ee(this,"music",null);ee(this,"radioOn",!1);ee(this,"menuOn",!1);ee(this,"radioIdx",Math.floor(Math.random()*(Uo.length-1)));ee(this,"engine",null);ee(this,"wantEngine",!1);ee(this,"muted",!1);ee(this,"onTrack",null);try{this.muted=localStorage.getItem(bu)==="1"}catch{this.muted=!1}}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.muted?0:1,this.master.connect(t.destination),this.musicBus=t.createGain(),this.musicBus.gain.value=.8,this.musicBus.connect(this.master),this.sfxBus=t.createGain(),this.sfxBus.gain.value=.8,this.sfxBus.connect(this.master);const n="./audio/";Promise.all(Object.keys(vu).map(async s=>{try{const a=await(await fetch(n+vu[s])).arrayBuffer(),o=await new Promise((l,c)=>t.decodeAudioData(a,l,c));this.buffers.set(s,o),s==="engine"&&this.wantEngine&&!this.engine&&this.startEngine()}catch(r){console.warn("audio failed to load:",s,r)}}))}unlock(){var e;this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),(e=this.music)!=null&&e.audio.paused&&this.music.audio.play().catch(()=>{})}setMuted(e){this.muted=e;try{localStorage.setItem(bu,e?"1":"0")}catch{}this.ctx?this.master.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.05):this.music&&(this.music.audio.muted=e)}play(e,t={}){const n=this.buffers.get(e);if(!this.ctx||!n)return;const s=this.ctx.createBufferSource();s.buffer=n,s.playbackRate.value=t.rate??1;const r=this.ctx.createGain();r.gain.value=t.gain??1,s.connect(r).connect(this.sfxBus),s.start(this.ctx.currentTime+(t.delay??0))}startTrack(e,t,n){var o;if(((o=this.music)==null?void 0:o.track)===e&&!this.music.audio.paused){this.music.audio.loop=t;return}this.fadeOut(1.2);const s=new Audio(`./audio/music/${e.file}`);s.preload="auto",s.loop=t;let r=null;if(this.ctx){const l=this.ctx.createMediaElementSource(s);r=this.ctx.createGain();const c=this.ctx.currentTime;r.gain.setValueAtTime(1e-4,c),r.gain.exponentialRampToValueAtTime(1,c+n),l.connect(r).connect(this.musicBus)}else s.muted=this.muted;const a={audio:s,gain:r,track:e};s.addEventListener("ended",()=>{this.music===a&&this.radioOn&&this.nextTrack()}),this.music=a,s.play().catch(()=>{})}fadeOut(e){const t=this.music;if(this.music=null,!!t){if(this.ctx&&t.gain){const n=this.ctx.currentTime;t.gain.gain.cancelScheduledValues(n),t.gain.gain.setValueAtTime(Math.max(1e-4,t.gain.gain.value),n),t.gain.gain.exponentialRampToValueAtTime(1e-4,n+e)}window.setTimeout(()=>{t.audio.pause(),t.audio.removeAttribute("src"),t.audio.load()},e*1e3+100)}}menuMusic(){this.menuOn||(this.menuOn=!0,this.radioOn=!1,this.startTrack(kf,!0,2))}click(){this.play("whoosh",{gain:.12,rate:2.4})}startRadio(){var t;this.menuOn=!1,this.radioOn=!0,this.radioIdx=(this.radioIdx+1)%Uo.length;const e=Uo[this.radioIdx];this.startTrack(e,!1,2.5),(t=this.onTrack)==null||t.call(this,e)}nextTrack(){this.radioOn&&this.startRadio()}startEngine(){this.wantEngine=!0;const e=this.buffers.get("engine");if(!this.ctx||!e||this.engine)return;const t=this.ctx.createBufferSource();t.buffer=e,t.loop=!0,t.playbackRate.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,this.ctx.currentTime),n.gain.exponentialRampToValueAtTime(.16,this.ctx.currentTime+.8),t.connect(n).connect(this.sfxBus),t.start(),this.engine={src:t,gain:n},this.play("start",{gain:.4})}updateEngine(e){if(!this.ctx||!this.engine)return;const t=this.ctx.currentTime;this.engine.src.playbackRate.setTargetAtTime(.62+e*.5,t,.25),this.engine.gain.gain.setTargetAtTime(.09+e*.08,t,.25)}stopEngine(){if(this.wantEngine=!1,!this.ctx||!this.engine)return;const{src:e,gain:t}=this.engine,n=this.ctx.currentTime;e.playbackRate.setTargetAtTime(.45,n,.5),t.gain.setTargetAtTime(1e-4,n,.5),e.stop(n+2.2),this.engine=null}laneChange(){this.play("whoosh",{gain:.25,rate:.75+Math.random()*.1})}overtake(){this.play("whoosh",{gain:.45,rate:.95+Math.random()*.2})}bump(){this.play("crash",{gain:.35,rate:1.15}),this.play("horn",{gain:.25,rate:1.7,delay:.25})}horn(){this.play("horn",{gain:.65})}}class Va extends ze{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Vt;const n=this,s=t.color!==void 0?new _e(t.color):new _e(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Va.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new mi,u=new D,f=new D,d=new D,x=new qe,g=new D(0,0,-1),m=new at,p=new D,b=new D,M=new at,E=new qe,T=this.camera,w=new ii(r,a,{samples:c,type:Bi}),C=new An({name:l.name!==void 0?l.name:"unspecified",uniforms:rf.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=w.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=E,this.material=C,this.onBeforeRender=function(L,y,v){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),x.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),x.extractRotation(v.matrixWorld),g.set(0,0,-1),g.applyMatrix4(x),g.add(d),b.subVectors(f,g),b.reflect(u).negate(),b.add(f),T.position.copy(p),T.up.set(0,1,0),T.up.applyMatrix4(x),T.up.reflect(u),T.lookAt(b),T.far=v.far,T.updateMatrixWorld(),T.projectionMatrix.copy(v.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(T.projectionMatrix),E.multiply(T.matrixWorldInverse),E.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const U=T.projectionMatrix;M.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],M.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],M.z=-1,M.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(M)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-o,U.elements[14]=m.w,n.visible=!1;const F=L.getRenderTarget(),W=L.xr.enabled,I=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(y,T),L.xr.enabled=W,L.shadowMap.autoUpdate=I,L.setRenderTarget(F);const O=v.viewport;O!==void 0&&L.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}Va.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Mn=30,pi=40,_t=8.5,ir=9,Ks=16726696,na=3073791,Mu=Ot(300,400,i=>{i.fillStyle="#26272b",i.fillRect(0,0,300,400);let e=3;const t=()=>(e=(e*9301+49297)%233280)/233280;for(let a=0;a<2600;a++)i.fillStyle=t()<.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.12)",i.fillRect(t()*300,t()*400,2,2);i.strokeStyle="rgba(0,0,0,0.45)",i.lineWidth=1;for(let a=0;a<=300;a+=50)i.beginPath(),i.moveTo(a,0),i.lineTo(a,400),i.stroke();for(let a=0;a<=400;a+=50)i.beginPath(),i.moveTo(0,a),i.lineTo(300,a),i.stroke();const n=150,s=200;i.fillStyle="#16171a",i.beginPath(),i.arc(n,s,ir*10-4,0,Math.PI*2),i.fill();const r=64;for(let a=0;a<r;a++)i.fillStyle=a%2?"#15161a":"#e8b81e",i.beginPath(),i.arc(n,s,ir*10+7,a/r*Math.PI*2,(a+1)/r*Math.PI*2),i.arc(n,s,ir*10+2,(a+1)/r*Math.PI*2,a/r*Math.PI*2,!0),i.closePath(),i.fill();i.fillStyle="#e8b81e";for(const a of[40,256])i.fillRect(a,30,4,340);i.fillStyle="rgba(232,232,232,0.5)",i.font="bold 34px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("整 備",n,352);for(const[a,o,l]of[[140,176,14],[160,230,10],[60,90,8],[240,320,12]])i.fillStyle="rgba(0,0,0,0.35)",i.beginPath(),i.ellipse(a,o,l,l*.7,.4,0,Math.PI*2),i.fill()},2),Vv=Ot(220,48,i=>{i.fillStyle="#08080c",i.fillRect(0,0,220,48),i.shadowColor="#ff3aa8",i.shadowBlur=10,i.strokeStyle="#ff8ad0",i.lineWidth=2,i.strokeRect(4,4,212,40),i.fillStyle="#ffd6f0",i.font="bold 26px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("デコトラ整備",110,25)}),Gv=Ot(200,40,i=>{i.fillStyle="#0a0b0e",i.fillRect(0,0,200,40),i.shadowColor="#2ee6ff",i.shadowBlur=8,i.fillStyle="#bff6ff",i.font="bold 24px 'Arial Black', Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("TŌKAIDŌ GARAGE",100,22)}),Hv=Ot(160,64,i=>{i.fillStyle="#3b3226",i.fillRect(0,0,160,64),i.fillStyle="#1c1712";for(let t=3;t<64;t+=5)for(let n=3;n<160;n+=5)i.fillRect(n,t,1,1);const e=(t,n,s,r,a)=>{i.fillStyle="#e8e8e8",i.fillRect(t-1,n-1,s+2,r+2),i.fillStyle=a,i.fillRect(t,n,s,r)};for(let t=0;t<9;t++)e(6+t*6,8,3,18+t%3*4,"#c9cfd6");for(let t=0;t<5;t++)e(64+t*9,8,5,14,t%2?"#c8202a":"#c9cfd6");e(112,8,22,6,"#c8202a"),e(112,20,30,4,"#c9cfd6"),e(140,8,12,12,"#f0a020");for(let t=0;t<12;t++)e(8+t*12,40,7,4+t%4,"#c9cfd6");e(10,52,40,5,"#2f6fb0"),e(60,52,30,5,"#c8202a"),e(100,50,50,8,"#c9cfd6")}),yu=Ot(60,84,i=>{const e=i.createLinearGradient(0,0,0,84);e.addColorStop(0,"#1b1446"),e.addColorStop(1,"#e2503a"),i.fillStyle=e,i.fillRect(0,0,60,84),i.fillStyle="#15171b",i.fillRect(8,46,36,16),i.fillRect(44,50,10,12);const t=["#ffb020","#ff3b2e","#4fe36a","#3aa0ff","#ff6ad5"];for(let n=0;n<11;n++)i.fillStyle=t[n%t.length],i.fillRect(9+n*4,44,2,2),i.fillRect(9+n*4,63,2,2);i.fillStyle="#f6cf48",i.font="bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.fillText("一番星",30,20),i.font="bold 7px Arial, sans-serif",i.fillText("ART TRUCK NIGHT",30,32),i.strokeStyle="#f6cf48",i.strokeRect(1.5,1.5,57,81)}),Wv=Ot(60,84,i=>{i.fillStyle="#f4efe0",i.fillRect(0,0,60,84),i.fillStyle="#c8202a",i.fillRect(0,0,60,18),i.fillStyle="#ffffff",i.font="bold 10px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("電飾パーツ",30,9);const e=["#ffb020","#ff3b2e","#4fe36a","#3aa0ff","#ff6ad5","#ffe14a"];for(let t=0;t<4;t++)for(let n=0;n<4;n++)i.fillStyle=e[(t*4+n)%e.length],i.beginPath(),i.arc(10+n*13,30+t*12,4.5,0,Math.PI*2),i.fill();i.fillStyle="#15171b",i.font="bold 8px Arial, sans-serif",i.fillText("SALE ¥980~",30,78)}),Xv=Ot(8,64,i=>{const e=i.createLinearGradient(0,0,0,64);e.addColorStop(0,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,8,64)},1);class yc{constructor(){ee(this,"scene",new mr);ee(this,"ringMats",[]);ee(this,"ringGlow",[]);ee(this,"neonGlow",[]);ee(this,"mirror");ee(this,"env",null);const{scene:e}=this;e.background=new _e(395017),e.fog=new Ia(395017,34,70),e.add(new gf(10133696,3814448,.95));const t=[[-8,_t-.6,-9,16773852],[8,_t-.6,-9,16773852],[-8,_t-.6,9,16771280],[8,_t-.6,9,16771280]];t.forEach(([I,O,K,H],ae)=>{const re=new xc(H,34,40,.62,.55,1);re.position.set(I,O,K),re.target.position.set(I*.15,1.5,K*.2),ae===0&&(re.castShadow=!0,re.shadow.mapSize.set(1024,1024),re.shadow.bias=-8e-4,re.shadow.normalBias=.05,re.shadow.camera.near=2,re.shadow.camera.far=30),e.add(re,re.target)});const n=new Nl(Ks,30,26,1);n.position.set(-Mn/2+2,5,0);const s=new Nl(na,30,26,1);s.position.set(Mn/2-2,5,0),e.add(n,s),this.mirror=new Va(new Wt(Mn,pi),{textureWidth:384,textureHeight:512,color:10132128,clipBias:.003}),this.mirror.rotation.x=-Math.PI/2,e.add(this.mirror),Mu.magFilter=wt;const r=new ze(new Wt(Mn,pi),new Na({map:Mu,transparent:!0,opacity:.8}));r.rotation.x=-Math.PI/2,r.position.y=.02,r.receiveShadow=!0,e.add(r);const a=new ct,o=Mn/2,l=pi/2,c=3817288,h=3422014;a.tile(Te.Concrete);for(const I of[-o,o])a.box(.4,1.3,pi,4868943,[I,.65,0]);a.tile(Te.Siding);for(const I of[-o,o])a.box(.3,_t-1.3,pi,h,[I,1.3+(_t-1.3)/2,0]);a.tile(Te.Bricks).box(Mn,_t,.4,5913138,[0,_t/2,-l]),a.box(8,_t,.4,5913138,[-o+4,_t/2,l]),a.box(8,_t,.4,5913138,[o-4,_t/2,l]),a.tile(Te.Siding).box(Mn-16,_t-1.2,.3,6053990,[0,(_t-1.2)/2,l-.1]),a.tile(-1).box(Mn-15.6,1.2,.8,2763824,[0,_t-.6,l-.3]);for(const I of[-14/2,(Mn-16)/2])for(let O=0;O<10;O++)a.box(.4,.5,.5,O%2?1381914:15251486,[I,.25+O*.5,l-.4]);a.tile(Te.Concrete).box(Mn+.8,.4,pi+.8,5922150,[0,_t+.2,0]),a.tile(-1);for(let I=-l+4;I<l;I+=8){a.box(Mn,.6,.4,c,[0,_t-.3,I]);for(const O of[-o+.4,o-.4])a.box(.6,_t,.6,c,[O,_t/2,I])}for(const I of[-9,9])a.box(.4,.5,pi,c,[I,_t-.25,0]);const u=new ct;for(let I=-l+8;I<l-2;I+=8)for(const O of[-12,12])a.box(1.4,.2,3.4,1710879,[O,_t-.1,I]),u.box(1.1,.05,3.1,15134975,[O,_t-.22,I]);for(const[I,,O]of t)a.box(.1,.6,.1,c,[I,_t-.3,O]),a.cyl(.35,.5,.8,10,1381914,[I,_t-.8,O],[Math.sign(O)*.5,0,-Math.sign(I)*.5]),u.cyl(.38,.38,.05,10,16774880,[I-Math.sign(I)*.2,_t-1.15,O-Math.sign(O)*.2],[Math.sign(O)*.5,0,-Math.sign(I)*.5]);const f=(I,O)=>{a.box(1,1.1,2,O,[-o+.8,.55,I]);for(let K=0;K<5;K++)a.box(.03,.05,1.8,13225942,[-o+1.31,.2+K*.2,I]);a.box(1.05,.06,2.05,1381914,[-o+.8,1.12,I]),a.box(.9,.9,2,O,[-o+.75,1.6,I])};f(-12,13115434),f(-9.8,13115434),f(-7.6,2052008),a.box(1.2,.1,6,6967352,[-o+.9,1,-2.6]);for(const I of[-5.4,.2])a.box(1,1,.1,2763824,[-o+.9,.5,I]);a.box(.3,.25,.4,3108784,[-o+1.1,1.17,-4.6]);for(const I of[.6,2,3.4])a.box(1.2,.08,8,3817030,[-o+.9,I,9]);for(const I of[.6,2,3.4])for(let O=0;O<6;O++)a.cyl(.55,.55,.38,12,1315862,[-o+.9,I+.6,5.8+O*1.25],[Math.PI/2,0,0]),a.cyl(.3,.3,.4,10,3026483,[-o+.9,I+.6,5.8+O*1.25],[Math.PI/2,0,0]);for(const I of[1.3,2.7,4.1])a.box(1,.08,16,3817030,[o-.75,I,-3]);for(const I of[-11,-3,5])a.box(.08,4.4,.08,1381914,[o-.3,2.2,I]);const d=new ct;for(const I of[-8,-3,2])d.rbox(.5,.45,3.6,.12,14673130,[o-.75,1.6,I]);for(const I of[-9.5,-6.5,-3.5,-.5,2.5])d.rbox(.4,.5,2.4,.1,13225942,[o-.75,3,I]);for(const I of[-10,-7,-4,-1,2])d.cyl(.14,.14,1.1,10,15922423,[o-.75,4.7,I]);d.rbox(.3,1,6,.12,14673130,[o-.4,6.1,-3]);for(const[I,O,K]of[[o-1.1,9,2052008],[o-2.1,9.4,13115434],[o-1.2,10.2,3112271],[o-2.3,10.6,2052008]])a.cyl(.42,.42,1,12,K,[I,.5,O]),a.cyl(.43,.43,.05,12,13225942,[I,1,O]);a.box(1,.9,1.6,3112271,[o-1.3,.45,14]),a.cyl(.45,.45,1.6,12,3112271,[o-1.3,1.4,14],[Math.PI/2,0,0]);for(const I of[-15,-10])a.box(.5,4.2,.5,13115434,[-8,2.1,I]),a.box(.8,.2,.8,13115434,[-8,.1,I]);a.box(1.4,.12,.3,15251486,[-7.2,.9,-15]),a.box(1.4,.12,.3,15251486,[-7.2,.9,-10]),a.box(.6,.3,1.6,13115434,[6.5,.2,11]),a.box(.08,.08,1.4,1381914,[6.5,.55,12.2],[.6,0,0]);const x=new ct,g=[],m=[];for(const[I,O,K]of[[-o+.25,Ks,g],[o-.25,na,m]]){x.box(.1,.1,pi-2,O,[I,6.4,0]);for(let H=-l+1.5;H<l-1;H+=2.4)K.push(I,6.4,H);for(let H=-l+4;H<l;H+=8){x.box(.1,4.6,.1,O,[I+Math.sign(-I)*.35,3.9,H+.45]);for(let ae=1.8;ae<6.2;ae+=1.4)K.push(I+Math.sign(-I)*.35,ae,H+.45)}}const p=[new ct,new ct,new ct],b=[[],[],[]],M=72;for(let I=0;I<M;I++){const O=I/M*Math.PI*2,K=Math.cos(O)*(ir-.35),H=Math.sin(O)*(ir-.35);p[I%3].box(.28,.06,.28,16777215,[K,.05,H],[0,-O,0]),b[I%3].push(K,.15,H)}const E=new ze(a.build(),jt);E.receiveShadow=!0,E.castShadow=!0,e.add(E),e.add(new ze(u.build(),Jt({vertexColors:!0}))),e.add(new ze(x.build(),Jt({vertexColors:!0}))),e.add(new ze(d.build(),new Xp({vertexColors:!0,shininess:90,specular:16777215,flatShading:!0}))),p.forEach(I=>{const O=Jt({color:16726696});this.ringMats.push(O),e.add(new ze(I.build(),O))});const T=(I,O,K,H=.9)=>{const ae=new ot;ae.setAttribute("position",new Ze(I,3));const re=new Rn({map:ki,size:K,color:O,transparent:!0,opacity:H,depthWrite:!1,blending:kn});return e.add(new Bn(ae,re)),re};this.ringGlow=b.map(I=>T(I,16726696,1.4)),this.neonGlow=[T(g,Ks,2.6,.7),T(m,na,2.6,.7)];const w=[],C=[],L=[16756768,16726830,5235562,3842303,16739029,16769354],y=new ct,v=new _e;for(let I=0;I<22;I++){const O=-10.6+I*.7;y.cyl(.1,.1,.12,8,L[I%L.length],[o-.75,4.25,O]),w.push(o-.8,4.3,O),v.setHex(L[I%L.length]),C.push(v.r,v.g,v.b)}e.add(new ze(y.build(),Jt({vertexColors:!0})));const P=new ot;P.setAttribute("position",new Ze(w,3)),P.setAttribute("color",new Ze(C,3)),e.add(new Bn(P,new Rn({map:ki,size:.9,vertexColors:!0,transparent:!0,depthWrite:!1,blending:kn})));const U=[];for(let I=-l+8;I<l-2;I+=8)for(const O of[-12,12])U.push(O,_t-.5,I);T(U,15134975,6,.75);const F=new Ht({map:Xv,color:16773336,transparent:!0,opacity:.22,depthWrite:!1,blending:kn,side:rn});for(const[I,O,K]of t){const H=new D(I,O-.9,K),re=new D(I*.15,0,K*.2).clone().sub(H),Ae=re.length(),Xe=new La(3.2,Ae,16,1,!0).translate(0,-Ae/2,0),V=new ze(Xe,F);V.position.copy(H),V.quaternion.setFromUnitVectors(new D(0,-1,0),re.normalize()),V.renderOrder=3,e.add(V)}const W=(I,O,K,H,ae,re,Ae,Xe=!1)=>{const V=new ze(new Wt(O,K),Xe?Jt({map:I}):En({map:I}));V.position.set(H,ae,re),V.rotation.y=Ae,e.add(V)};W(Vv,11,2.4,0,6.2,-l+.25,0,!0),T([0,6.2,-l+.6],Ks,14,.35),W(Gv,8,1.6,-o+.22,7.4,-6,Math.PI/2,!0),W(Hv,10,4,-o+.22,4.2,-6,Math.PI/2),W(yu,1.5,2.1,-o+.24,4,2.4,Math.PI/2),W(Wv,1.5,2.1,o-.18,6.2,8,-Math.PI/2),W(yu,1.5,2.1,o-.18,6.2,11,-Math.PI/2)}update(e){const t=Math.floor(e*7)%3,n=e*.06%1;this.ringMats.forEach((r,a)=>{r.color.setHSL((n+a*.04)%1,.9,a===t?.62:.3),this.ringGlow[a].color.copy(r.color),this.ringGlow[a].opacity=a===t?1:.35});const s=.6+Math.sin(e*1.7)*.12;for(const r of this.neonGlow)r.opacity=s}environment(e){if(!this.env){const t=new Ma(e);this.env=t.fromScene(yc.envScene(),.02).texture,t.dispose()}return this.env}static envScene(){const e=new mr;e.add(new ze(new Ms(10,24,12),new Ht({color:1381915,side:Ut})));const t=(n,s,r,a,o,l,c)=>{const h=new ze(new ai(a,o,l),new Ht({color:c}));h.position.set(n,s,r),e.add(h)};t(-8,2,0,.3,.3,14,Ks),t(8,2,0,.3,.3,14,na);for(const n of[-4,4])for(const s of[-4,4])t(n,8,s,2.4,.2,2.4,16773852);return t(0,-3,0,16,.1,16,2763568),e}}class $v{constructor(){ee(this,"target",new ii(320,240,{minFilter:wt,magFilter:wt,depthBuffer:!0}));ee(this,"scene",new mr);ee(this,"cam",new Fa(-1,1,1,-1,0,1));ee(this,"mat");this.mat=new An({uniforms:{src:{value:this.target.texture},size:{value:new Ge(320,240)}},vertexShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.scene.add(new ze(new Wt(2,2),this.mat))}setSize(e,t){const n=240/Math.min(e,t),s=Math.max(1,Math.round(e*n)),r=Math.max(1,Math.round(t*n));this.target.setSize(s,r),this.mat.uniforms.size.value.set(s,r)}render(e,t,n){e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(null),e.render(this.scene,this.cam)}}const Bf="dekotora-ps1";function qv(){try{return localStorage.getItem(Bf)==="1"}catch{return!1}}function Yv(i){try{localStorage.setItem(Bf,i?"1":"0")}catch{}}const ls={morning:{id:"morning",label:"MANHÃ",icon:"🌄",skyTop:6264790,skyMid:11127784,haze:15000544,fogNear:80,fogFar:430,hemiSky:14674166,hemiGround:7174740,hemi:1.5,sun:16770756,sunPower:2.5,sunDir:[.55,.42,-.72],sunSprite:16773592,sunSize:250,farTint:15920872,cloudTint:16774380,env:[9680604,15131356,7304294],night:!1},day:{id:"day",label:"DIA",icon:"☀️",skyTop:3833816,skyMid:9224430,haze:13623530,fogNear:90,fogFar:480,hemiSky:14084351,hemiGround:6978124,hemi:1.55,sun:16773330,sunPower:2.9,sunDir:[-.42,.36,-1],sunSprite:16777215,sunSize:260,farTint:16777215,cloudTint:16777215,env:[8826072,13818590,7304294],night:!1},golden:{id:"golden",label:"TARDE",icon:"🌤️",skyTop:4748984,skyMid:14206112,haze:16043926,fogNear:80,fogFar:450,hemiSky:16767400,hemiGround:7232570,hemi:1.3,sun:16758886,sunPower:2.9,sunDir:[-.75,.22,-.6],sunSprite:16769696,sunSize:300,farTint:16767144,cloudTint:16768168,env:[10135740,16043152,7232576],night:!1},sunset:{id:"sunset",label:"PÔR DO SOL",icon:"🌅",skyTop:3424382,skyMid:13136010,haze:15899234,fogNear:70,fogFar:420,hemiSky:16756874,hemiGround:4996156,hemi:1.05,sun:16751194,sunPower:2.2,sunDir:[-.2,.1,-1],sunSprite:16760944,sunSize:360,farTint:14717050,cloudTint:16754824,env:[6970010,15900784,4865084],night:!1},night:{id:"night",label:"NOITE",icon:"🌙",skyTop:197903,skyMid:791600,haze:1713478,fogNear:50,fogFar:380,hemiSky:6979776,hemiGround:2236974,hemi:.8,sun:11058431,sunPower:.7,sunDir:[.5,.55,-.8],sunSprite:16052444,sunSize:90,farTint:2897496,cloudTint:3752810,env:[1450044,2765912,790036],night:!0}},Nt=[{from:["東京","TÓQUIO"],to:["小田原","ODAWARA"],title:"Saída da capital",cargo:"Eletrônicos de Akihabara",km:80,length:5e3,seed:1998,startZone:"town",endZone:"coast",zones:{town:4,fields:2,forest:1},time:"morning",traffic:[14,20],pay:32e3,curvy:.8,hills:.7,season:"spring"},{from:["小田原","ODAWARA"],to:["静岡","SHIZUOKA"],title:"Litoral de Suruga",cargo:"Peixe fresco de Numazu",km:95,length:6e3,seed:2101,startZone:"coast",endZone:"fields",zones:{coast:4,mountain:1,forest:1,town:1},time:"day",traffic:[11,15],pay:4e4,curvy:1.1,hills:1,season:"summer"},{from:["静岡","SHIZUOKA"],to:["浜松","HAMAMATSU"],title:"Campos de chá",cargo:"Chá verde de Makinohara",km:75,length:5500,seed:3307,startZone:"fields",endZone:"coast",zones:{fields:4,forest:2,town:1},time:"golden",traffic:[10,14],pay:36e3,curvy:1,hills:1.2,season:"summer",tea:!0},{from:["浜松","HAMAMATSU"],to:["名古屋","NAGOYA"],title:"Pôr do sol no lago Hamana",cargo:"Pianos de Hamamatsu",km:95,length:6e3,seed:4409,startZone:"coast",endZone:"town",zones:{coast:2,fields:2,town:2},time:"sunset",traffic:[12,17],pay:44e3,curvy:1,hills:.8,season:"summer"},{from:["名古屋","NAGOYA"],to:["京都","QUIOTO"],title:"Serra de Suzuka à noite",cargo:"Peças de carro de Toyota",km:135,length:6500,seed:5521,startZone:"town",endZone:"town",zones:{mountain:3,forest:3,fields:1},time:"night",traffic:[8,12],pay:52e3,curvy:1.35,hills:1.5,season:"autumn"},{from:["京都","QUIOTO"],to:["大阪","OSAKA"],title:"Luzes de Osaka",cargo:"Doces de Quioto para Dōtonbori",km:45,length:5e3,seed:6613,startZone:"town",endZone:"town",zones:{town:5,fields:1},time:"night",traffic:[16,22],pay:4e4,curvy:.9,hills:.6,season:"autumn"}],zf="dekotora-stages",Vf="dekotora-best";function jv(){try{const i=Number(localStorage.getItem(zf));return Math.max(1,Math.min(Nt.length,Number.isInteger(i)?i:1))}catch{return 1}}function Kv(i){try{localStorage.setItem(zf,String(i))}catch{}}function Zv(){try{const i=JSON.parse(localStorage.getItem(Vf)||"[]");return Array.isArray(i)?i.map(e=>Number(e)||0):[]}catch{return[]}}function Jv(i){try{localStorage.setItem(Vf,JSON.stringify(i))}catch{}}function Qv(){const i=[[0,Nt[0].from[0],Nt[0].from[1]]];return Nt.forEach((e,t)=>i.push([(t+1)/Nt.length,e.to[0],e.to[1]])),i}function eb(i,e){return(i+Math.min(1,Math.max(0,e)))/Nt.length}const Fi=[{label:"Mista",zones:{fields:1,forest:1,town:1,coast:1,mountain:1},curvy:1,hills:1},{label:"Cidade",zones:{town:5,fields:1},curvy:.85,hills:.6},{label:"Litoral",zones:{coast:4,forest:1,town:1},curvy:1.1,hills:1},{label:"Campos",zones:{fields:4,forest:1,town:1},curvy:.9,hills:.8},{label:"Campos de chá",zones:{fields:4,forest:2,town:1},tea:!0,curvy:1,hills:1.2},{label:"Serra",zones:{mountain:3,forest:3},curvy:1.35,hills:1.5}],Sa=["morning","day","golden","sunset","night"],sr=[{label:"Primavera",id:"spring"},{label:"Verão",id:"summer"},{label:"Outono",id:"autumn"}],Ta=[{label:"Leve",cars:[7,10]},{label:"Normal",cars:[12,16]},{label:"Pesado",cars:[18,24]}],Ea=[4e3,6e3,9e3],Gf="dekotora-free";function tb(){const i={land:0,time:1,season:0,traffic:1,length:1};try{const e=JSON.parse(localStorage.getItem(Gf)||"{}"),t={land:Fi.length,time:Sa.length,season:sr.length,traffic:Ta.length,length:Ea.length};for(const n of Object.keys(t)){const s=Number(e[n]);Number.isInteger(s)&&s>=0&&s<t[n]&&(i[n]=s)}}catch{}return i}function nb(i){try{localStorage.setItem(Gf,JSON.stringify(i))}catch{}}function ib(i){const e=Fi[i.land],t=Ea[i.length];return{from:["出発","PARTIDA"],to:["終点","CHEGADA"],title:`Viagem livre · ${e.label}`,cargo:"",km:t/1e3,length:t,seed:1e4+Math.floor(Math.random()*9e4),zones:e.zones,time:Sa[i.time],traffic:Ta[i.traffic].cars,pay:0,curvy:e.curvy,hills:e.hills,season:sr[i.season].id,tea:e.tea,free:!0,endZone:Object.entries(e.zones).reduce((n,s)=>s[1]>n[1]?s:n)[0]}}const sb={w:14,l:30,h:7.5},Su=new Map;function Tu(i,e){const t=`${i}|${e}`;let n=Su.get(t);return n||(n=Ot(240,40,s=>{s.fillStyle="#f4f3ee",s.fillRect(0,0,240,40),s.fillStyle="#1f4fa8",s.fillRect(0,0,240,5),s.fillRect(0,35,240,5),s.fillStyle="#c8202a",s.beginPath(),s.arc(22,20,13,0,Math.PI*2),s.fill(),s.fillStyle="#ffffff",s.beginPath(),s.moveTo(12,23),s.quadraticCurveTo(22,8,34,14),s.quadraticCurveTo(24,16,16,26),s.closePath(),s.fill(),s.fillStyle="#15171b",s.font="bold 17px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",s.textBaseline="middle",s.textAlign="left",s.fillText(`東海道運送 ${i}`,42,16),s.fillStyle="#1f4fa8",s.font="bold 9px 'Arial Black', Arial, sans-serif",s.fillText(`TŌKAIDŌ TRANSPORTES · ${e}`,43,30)}),Su.set(t,n),n)}const rb=Ot(64,24,i=>{i.fillStyle="#1f7a3a",i.fillRect(0,0,64,24),i.fillStyle="#ffffff",i.fillRect(6,9,12,6),i.fillRect(9,6,6,12),i.font="bold 12px 'Noto Sans JP', 'Hiragino Sans', sans-serif",i.textBaseline="middle",i.textAlign="left",i.fillText("安全第一",22,13)}),Eu=Ot(20,36,i=>{i.fillStyle="#e8eef4",i.fillRect(0,0,20,36),i.fillStyle="#1f4fa8",i.fillRect(0,0,20,4);const e=["#c8202a","#f0a020","#2e7d4f","#1f4fa8","#6a3a1a","#e0e0e0"];for(let t=0;t<3;t++){i.fillStyle="#cfd8e0",i.fillRect(2,6+t*7,16,6);for(let n=0;n<5;n++)i.fillStyle=e[(t*5+n)%e.length],i.fillRect(3+n*3,7+t*7,2,4)}i.fillStyle="#15171b",i.fillRect(3,28,14,5)});function ab(i){const e=new on,t=new ct,{w:n,l:s,h:r}=sb,a=n/2,o=s/2,l=4872814,c=12174540,h=3108784,u=11118495;t.tile(Te.Concrete).box(n+1,.16,s+1,u,[0,.08,0]),t.tile(Te.Siding).box(.2,r,s,c,[a,r/2,0]),t.box(.2,r-2.6,s,c,[-a,(r-2.6)/2+2.6,0]),t.tile(-1).box(.24,.5,s,h,[a,r-.25,0]),t.box(.24,.5,s,h,[-a,r-.25,0]),t.tile(Te.Concrete).box(.3,1.1,s,u,[-a,.55,0]),t.tile(-1);for(let T=-o;T<=o+.01;T+=7.5){for(const w of[-a,a])t.box(.4,r,.4,l,[w,r/2,T]);t.box(n,.35,.3,l,[0,r-.1,T]);for(const w of[-1,1])t.box(a+.3,.25,.25,l,[w*a*.5,r+1,T],[0,0,w*-.28])}t.tile(Te.Siding).roof(s+1.2,n+1.4,2.2,9280166,[0,r,0]),t.tile(-1);for(const T of[-o,o]){t.box(n-1,.7,.6,10134443,[0,r-.6,T]),t.box(n-1,.12,.5,15778362,[0,r-1,T]);for(const w of[-a+.6,a-.6])for(let C=0;C<4;C++)t.box(.32,.3,.32,C%2?1381914:15778362,[w,.3+C*.3,T])}const f=new ct;for(let T=-o+3.75;T<o;T+=7.5)for(const w of[-3,3])f.box(.18,.1,3.2,16054527,[w,r-.45,T]);t.tile(Te.Planks);for(let T=-o+2.5;T<o-2;T+=2.6)T*7%3<.9||t.box(1.6,.18,1.2,10516552,[a-1.2,.25,T]);t.tile(-1);for(let T=-o+2.5;T<o-2;T+=2.6){if(T*7%3<.9)continue;const w=.8+T*13%5/5*1.2;t.box(1.4,w,1.05,T*3%2<1?13214826:14209732,[a-1.2,.34+w/2,T])}const d=a-3.2,x=-2;t.box(1.1,.8,1.8,15769632,[d,.75,x]),t.box(1,.08,1,1381914,[d,2.2,x+.2]);for(const T of[-.45,.45])t.box(.08,1.5,.08,1381914,[d+T,1.5,x+.6]);t.box(.12,2.3,.12,2763824,[d-.3,1.3,x-1]),t.box(.12,2.3,.12,2763824,[d+.3,1.3,x-1]);for(const T of[-.3,.3])t.box(.15,.05,1.1,2763824,[d+T,.2,x-1.5]);for(const[T,w]of[[-.55,-.5],[.55,-.5],[-.55,.6],[.55,.6]])t.cyl(.25,.25,.2,10,1381914,[d+T,.3,x+w],[0,0,Math.PI/2]);const g=a+3.6,m=2;t.tile(Te.Siding).box(4.6,2.7,6,15263452,[g,1.45,m]),t.tile(-1).box(4.8,.2,6.2,7239296,[g,2.9,m]),t.box(.05,1,1.4,4026246,[g+2.32,1.7,m-1.2]),t.box(.05,1,1.4,4026246,[g+2.32,1.7,m+1.2]),t.box(1,1.85,.8,15265524,[g+.9,.95,m+3.6]),t.box(1,1.85,.8,13115434,[g-.2,.95,m+3.6]);for(let T=0;T<4;T++){const w=-o-6-T*4;t.cone(.3,.75,8,15755802,[-a-1,.4,w]),t.box(.5,.06,.5,1381914,[-a-1,.03,w])}for(const T of[-4,4])t.box(.3,9.8,.3,l,[-a-1.2,4.9,T]);const p=new ze(t.build(),jt);p.castShadow=!0,p.receiveShadow=!0,e.add(p),e.add(new ze(f.build(),Jt({vertexColors:!0})));const b=new ze(new Wt(12,2),i.night?Jt({map:Tu(i.branch,i.city),color:14212578}):En({map:Tu(i.branch,i.city)}));b.position.set(-a-1.4,8.6,0),b.rotation.y=-Math.PI/2,e.add(b);const M=new ze(new Wt(4,1.5),En({map:rb}));M.position.set(a-.12,5.2,0),M.rotation.y=-Math.PI/2,e.add(M);const E=new ze(new Wt(.9,1.6),i.night?Jt({map:Eu}):En({map:Eu}));if(E.position.set(g+.9,1,m+3.19),E.rotation.y=Math.PI,e.add(E),i.night){const T=[];for(let C=-o+3.75;C<o;C+=7.5)for(const L of[-3,3])T.push(L,r-.7,C);for(const C of[-o-.4,o+.4])for(const L of[-a+1,a-1])T.push(L,r-1.4,C);T.push(g+.9,1.4,m+3.1,g-.2,1.4,m+3.1,-a-1.4,9.8,0);const w=new ot;w.setAttribute("position",new Ze(T,3)),e.add(new Bn(w,ob))}return e}const ob=new Rn({map:ki,size:7,color:16773324,transparent:!0,depthWrite:!1,blending:kn}),Ke=5,Wl=3.6,Fo=Wl*2,Rt=[-5.4,-1.8,1.8,5.4],wu=8.7,Dn=-34,Li=9,lb=[-2.2,2.2],cb=900,hs=24,bi=70,hb=110,Au=30,Ru=["PineTree_1","PineTree_2","PineTree_3"],Oo=["CommonTree_1","CommonTree_2","CommonTree_3","CommonTree_5"],ko=["CommonTree_Autumn_1","CommonTree_Autumn_3"],Cu=["BirchTree_1","BirchTree_2"],Pu=["Bush_1","Bush_2","BushBerries_1"],ia=["a","b","d","f","g","i","k","skyscraper-a"].map(i=>`office-${i}`),Iu=["boat-fishing-small","boat-fishing-small","boat-sail-a","boat-tug-a","boat-tug-c","boat-house-c","buoy-flag"],Lu=["a","c","e","h","i","j","o","s"].map(i=>`house-${i}`),Du=["h","i","k","o","s"].map(i=>`factory-${i}`),sa=["CommonTree_1","CommonTree_2","CommonTree_3"],ra=8,pt={walkIn:12.4,roadIn:14.6,roadOut:20.4,walkOut:22.2,backIn:43,backOut:48},Bo=14,zo=7,Nu=Math.PI/2,Uu=14,sn=[-95,-42,-18,-10.5,-8.6,-7.2,7.2,8.6,10.5,18,42,95],zt=sn.length;function Fu(i){const e=_r(i),t=Array.from({length:512},e);return n=>{const s=Math.floor(n),r=n-s,a=t[(s%512+512)%512],o=t[((s+1)%512+512)%512],l=(1-Math.cos(r*Math.PI))/2;return a+(o-a)*l}}class ub{constructor(e){ee(this,"n");ee(this,"x");ee(this,"y");ee(this,"z");ee(this,"h");ee(this,"curve");ee(this,"zoneL",[]);ee(this,"zoneR",[]);ee(this,"off");ee(this,"landmarks",[]);ee(this,"trip");ee(this,"night");ee(this,"arriveS");ee(this,"rand");this.stage=e,this.rand=_r(e.seed),this.trip=e.length,this.night=ls[e.time].night,this.arriveS=this.trip+hb;const t=Math.ceil((this.trip+cb)/Ke)+2;this.n=t,this.x=new Float32Array(t),this.y=new Float32Array(t),this.z=new Float32Array(t),this.h=new Float32Array(t),this.curve=new Float32Array(t),this.off=new Float32Array(t*zt),this.buildCurves(),this.buildZones(),this.buildTerrainOffsets(),this.buildLandmarks()}buildCurves(){const{n:e,rand:t}=this;let n=50,s=0;for(;n<e;){const l=50+Math.floor(t()*70),c=[0,.0016,.0028,.0042];let h=c[Math.floor(t()*c.length)]*this.stage.curvy*(t()<.5?-1:1);Math.sign(h)===Math.sign(s)&&t()<.6&&(h=-h),s=h;for(let u=0;u<l&&n<e;u++,n++){const f=u/l,d=f<.25?f/.25:f>.75?(1-f)/.25:1;this.curve[n]=h*(d*d*(3-2*d))}}let r=0,a=0,o=0;for(let l=0;l<e;l++){const c=l*Ke;this.x[l]=a,this.z[l]=o,this.h[l]=r,this.y[l]=this.stage.hills*(11*Math.sin(c/430+this.stage.seed)+5*Math.sin(c/170+2)-11*Math.sin(this.stage.seed)-5*Math.sin(2)),r+=this.curve[l]*Ke,a+=Math.sin(r)*Ke,o-=Math.cos(r)*Ke}}buildZones(){const{n:e,rand:t}=this,n=Object.entries(this.stage.zones),s=n.reduce((l,[,c])=>l+c,0),r=()=>{let l=t()*s;for(const[c,h]of n)if((l-=h)<0)return c;return n[0][0]};let a=0,o="town";for(;a<e;){const l=60+Math.floor(t()*50);let c;if(a===0)c=this.stage.startZone??n.reduce((h,u)=>u[1]>h[1]?u:h)[0];else if(a*Ke>this.trip-350)c=this.stage.endZone??"town";else{let h=0;do c=r();while(c===o&&n.length>1&&++h<12)}o=c;for(let h=0;h<l&&a<e;h++,a++)this.zoneL[a]=c,this.zoneR[a]=c==="coast"?"forest":c}}buildTerrainOffsets(){const{n:e}=this,t=Fu(11),n=Fu(29),s=new Float32Array(e*zt),r=(o,l,c)=>{switch(o){case"fields":return[-1,-1.2+l*1.5,l*5];case"forest":return[.8,3+l*6,10+l*18];case"mountain":return[3,10+l*10,34+l*30];case"town":return[-.4,-.4,1+l*4];case"coast":return c?[-2.8,-5.5,-5.5]:[.8,3+l*6,10+l*18]}};for(let o=0;o<e;o++){const l=o*Ke,[c,h,u]=r(this.zoneL[o],t(l/90),!0),[f,d,x]=r(this.zoneR[o],n(l/90),!1),g=[u,h,c,-.15,0,0,0,0,-.15,f,d,x];s.set(g,o*zt)}const a=6;for(let o=0;o<e;o++)for(let l=0;l<zt;l++){let c=0,h=0;for(let u=-a;u<=a;u++){const f=o+u;f<0||f>=e||(c+=s[f*zt+l],h++)}this.off[o*zt+l]=c/h}for(let o=0;o<e;o++){const l=o*Ke,c=Math.min(...this.yards().map(([u,f])=>l<u?u-l:l>f?l-f:0)),h=Math.max(0,1-c/40);if(h)for(let u=7;u<zt;u++){const f=u===zt-1?this.off[o*zt+u]*.4:-.05;this.off[o*zt+u]+=(f-this.off[o*zt+u])*h}}}yards(){return[[bi-30,bi+95],[this.trip+10,this.arriveS+30]]}inYard(e,t=0){return this.yards().some(([n,s])=>e>n-t&&e<s+t)}departLat(e){const t=Math.min(1,Math.max(0,(e-(bi+18))/60));return hs+(Rt[3]-hs)*t*t*(3-2*t)}arriveLat(e){const t=Math.min(1,Math.max(0,(e-(this.trip+18))/60));return Rt[3]+(hs-Rt[3])*t*t*(3-2*t)}buildLandmarks(){const{rand:e}=this,{trip:t,stage:n}=this;for(let r=1060;r<t-300;r+=1e3){const a=Math.max(1,Math.round((t-r)/t*n.km));this.landmarks.push({kind:"sign",s:r,text:[n.to[1],`${a} km`]})}for(const r of[.1,.29,.48,.61,.77,.91])this.landmarks.push({kind:"overpass",s:Math.round(r*t/Ke)*Ke});this.landmarks.push({kind:"finish",s:t}),this.landmarks.push({kind:"depot",s:bi,text:[n.free?"本社":`${n.from[0]}営業所`,n.from[1]]}),this.landmarks.push({kind:"depot",s:this.arriveS,text:[n.free?"支店":`${n.to[0]}営業所`,n.to[1]]});const s=[["RAMEN","ICHIBAN - 2 km","#c8202a","#fff4d8"],["DEKO PARTS","CROMADOS E LUZES","#f0c23a","#1b1c1f"],["ONSEN","AGUAS TERMAIS","#1f4fa8","#ffffff"],["TRUCK STOP","COMBUSTIVEL 24H","#2e7d4f","#ffffff"],["SUSHI","MARE ALTA","#f3f3ef","#c8202a"]];for(let r=0;r<this.n;r+=1)if(this.zoneL[r]==="fields"&&e()<.02){const a=s[Math.floor(e()*s.length)];this.landmarks.push({kind:"billboard",s:r*Ke,lat:e()<.5||this.inYard(r*Ke,30)?-26:27,text:[a[0],a[1]],colors:[a[2],a[3]]}),r+=40}}idx(e){const t=e/Ke;let n=Math.floor(t);return n<0&&(n=0),n>this.n-2&&(n=this.n-2),[n,t-n]}headingAt(e){const[t,n]=this.idx(e);return this.h[t]+(this.h[t+1]-this.h[t])*n}curveAt(e){const[t]=this.idx(e);return this.curve[t]}slopeAt(e){const[t]=this.idx(e);return(this.y[t+1]-this.y[t])/Ke}pos(e,t,n,s=0){const[r,a]=this.idx(e),o=this.h[r]+(this.h[r+1]-this.h[r])*a,l=this.x[r]+(this.x[r+1]-this.x[r])*a,c=this.y[r]+(this.y[r+1]-this.y[r])*a,h=this.z[r]+(this.z[r+1]-this.z[r])*a;return n.set(l+Math.cos(o)*t,c+s,h+Math.sin(o)*t)}viaductOpen(e){const t=Math.min(this.n-2,Math.max(0,Math.floor(e/Ke)));return this.groundOffset(t,Dn)<Li-1.2}groundOffset(e,t){const n=e*zt;if(t<=sn[0])return this.off[n];for(let s=0;s<zt-1;s++)if(t<=sn[s+1]){const r=(t-sn[s])/(sn[s+1]-sn[s]);return this.off[n+s]+(this.off[n+s+1]-this.off[n+s])*r}return this.off[n+zt-1]}buildChunks(){const e=[];for(let t=0;t<this.n-1;t+=Au){const n=Math.min(t+Au,this.n-1);e.push({group:this.buildChunk(t,n),s0:t*Ke,s1:n*Ke})}return e}stripColor(e,t){const n=t<5,s=n?this.zoneL[e]:this.zoneR[e],r=t===0||t===10,a=t===1||t===9,o=e>>1&1;if(t===5)return o?4935251:4737872;if(t===4||t===6)return 7105899;if(t===3||t===7)return s==="coast"&&n?13351046:8358734;if(s==="coast"&&n)return t===2?o?14206095:13811336:e>>2&1?4029875:4556990;if(t===2||t===8)return s==="mountain"?o?7306578:6846028:o?6067264:5738044;switch(s){case"fields":{if(this.stage.tea)return a||r?e>>2&1?4160049:4620086:5212730;if(a||r){const l=(e>>2)%4;return l===3?7048244:[10273354,9419583,11061079][l]}return 8038458}case"forest":return o?4160053:3896370;case"mountain":return r?o?6713946:6253395:o?5077562:4814135;case"town":return a?o?7840332:7512137:7051848;default:return 6067264}}stripTile(e,t){const n=t<5,s=n?this.zoneL[e]:this.zoneR[e];if(t===5)return Te.Asphalt;if(t===4||t===6)return Te.Gravel;if(s==="coast"&&n)return t>=2?Te.Sand:Te.Water;if(t===3||t===7||t===2||t===8)return s==="fields"||s==="town"?Te.Flowers:Te.Grass;switch(s){case"fields":return Te.Rows;case"mountain":return t===0||t===10?Te.Gravel:Te.Grass;case"town":return Te.Flowers;default:return Te.Grass}}streetZone(e,t){if(e<0||e>=this.n)return null;const n=t<0?this.zoneL:this.zoneR,s=n[e];if(t>0&&this.inYard(e*Ke,15)||s!=="town"&&s!=="fields")return null;for(const r of[-4,4]){const a=e+r;if(a>=0&&a<this.n&&n[a]!==s&&n[a]!=="town"&&n[a]!=="fields")return null}return s}poleZone(e,t){if(e<0||e>=this.n)return!1;const n=t<0?this.zoneL[e]:this.zoneR[e];return t>0&&this.inYard(e*Ke,10)?!1:n==="town"||n==="fields"}buildChunk(e,t){const n=new on,s=new D,r=new _e,a=[],o=[],l=[],c=[],h=(G,j)=>{const A=this.h[G],oe=sn[j];return[this.x[G]+Math.cos(A)*oe,this.y[G]+this.off[G*zt+j],this.z[G]+Math.sin(A)*oe]};for(let G=e;G<t;G++)for(let j=0;j<zt-1;j++){const A=h(G,j),oe=h(G,j+1),xe=h(G+1,j+1),fe=h(G+1,j);a.push(...A,...oe,...xe,...A,...xe,...fe),r.setHex(this.stripColor(G,j));const le=this.stripTile(G,j);for(let Ye=0;Ye<6;Ye++)o.push(r.r,r.g,r.b),l.push(le);c.push(sn[j],sn[j+1],sn[j+1],sn[j],sn[j+1],sn[j])}const u=new ot;u.setAttribute("position",new Ze(a,3)),u.setAttribute("color",new Ze(o,3)),u.setAttribute("tile",new Ze(l,1)),u.setAttribute("lat",new Ze(c,1)),u.computeVertexNormals(),u.computeBoundingSphere();const f=new ze(u,fb);f.receiveShadow=!0,n.add(f);const d=[],x=(G,j,A,oe)=>{const xe=this.pos(G,A-oe,s,.04).toArray(),fe=this.pos(G,A+oe,s,.04).toArray(),le=this.pos(j,A+oe,s,.04).toArray(),Ye=this.pos(j,A-oe,s,.04).toArray();d.push(...xe,...fe,...le,...xe,...le,...Ye)};for(let G=e;G<t;G++){const j=G*Ke,A=j+Ke;if(x(j,A,-Fo+.35,.12),x(j,A,Fo-.35,.12),G%4<2)for(const oe of[-Wl,0,Wl])x(j,A,oe,.13)}const g=[],m=[],p=[],b=[],M=(G,j,A)=>{const oe=Math.min(this.n-2,Math.max(0,Math.floor(G/Ke)));return this.pos(G,j,s,this.groundOffset(oe,j)+A).toArray()},E=(G,j,A,oe,xe,fe,le)=>{r.setHex(le);const Ye=Math.max(1,Math.ceil((oe-A)/6));for(let Se=0;Se<Ye;Se++){const Ne=A+(oe-A)*Se/Ye,R=A+(oe-A)*(Se+1)/Ye,_=M(G,Ne,xe),z=M(G,R,xe),Q=M(j,R,xe),se=M(j,Ne,xe);g.push(..._,...z,...Q,..._,...Q,...se);for(let $=0;$<6;$++)m.push(r.r,r.g,r.b),p.push(fe);b.push(Ne,R,R,Ne,R,Ne)}},T=(G,j,A,oe,xe,fe,le,Ye)=>G>0?E(j,A,oe,xe,fe,le,Ye):E(j,A,-xe,-oe,fe,le,Ye),w=(G,j,A,oe,xe)=>{const fe=G*oe,le=M(j,fe-xe,.1),Ye=M(j,fe+xe,.1),Se=M(A,fe+xe,.1),Ne=M(A,fe-xe,.1);d.push(...le,...Ye,...Se,...le,...Se,...Ne)};for(let G=e;G<t;G++){const j=G*Ke,A=j+Ke;for(const oe of[-1,1]){const xe=this.streetZone(G,oe);xe==="town"?(T(oe,j,A,pt.walkIn,pt.roadIn,.12,Te.Paving,12433580),T(oe,j,A,pt.roadIn,pt.roadOut,.07,Te.Asphalt,5593181),T(oe,j,A,pt.roadOut,pt.walkOut,.12,Te.Paving,12433580),T(oe,j,A,pt.backIn-1.2,pt.backIn,.12,Te.Paving,11775650),T(oe,j,A,pt.backIn,pt.backOut,.07,Te.Asphalt,5790560),T(oe,j,A,pt.backOut,pt.backOut+1.2,.12,Te.Paving,11775650),G%2===0&&w(oe,j+.5,A-.5,(pt.roadIn+pt.roadOut)/2,.08),G%Bo===zo&&(T(oe,j,A,pt.walkOut,pt.backIn-1.2,.075,Te.Asphalt,5593181),T(oe,j,A,pt.backOut+1.2,82,.075,Te.Asphalt,5593181))):oe>0&&this.inYard(j)?(T(oe,j,A,Fo,36,.06,Te.Paving,11118495),G%2===0&&w(oe,j+.5,A-.5,16,.1)):xe==="fields"&&(T(oe,j,A,pt.roadIn,pt.roadIn+4,.06,Te.Gravel,10721924),G%Bo===zo&&T(oe,j,A,pt.roadIn+4,60,.06,Te.Dirt,10127980))}}if(g.length){const G=new ot;G.setAttribute("position",new Ze(g,3)),G.setAttribute("color",new Ze(m,3)),G.setAttribute("tile",new Ze(p,1)),G.setAttribute("lat",new Ze(b,1)),G.computeVertexNormals(),G.computeBoundingSphere();const j=new ze(G,Ga);j.receiveShadow=!0,n.add(j)}const C=new ot;C.setAttribute("position",new Ze(d,3)),C.computeBoundingSphere();const L=new ze(C,db);L.receiveShadow=!0,n.add(L);const y=[],v=[],P=new Map,U=(G,j,A=1)=>{let oe=P.get(G);oe||P.set(G,oe=[]),oe.push({m:j,c:A})},F=G=>pn(G[Math.floor(J()*G.length)]),W=this.night,I=[],O=[],K=[],H=new D,ae=(G,j,A)=>{if(U(G,j,A),!W)return;G.boundingBox||G.computeBoundingBox();const oe=G.boundingBox,xe=new D().setFromMatrixColumn(j,0).length(),fe=(oe.max.x-oe.min.x)*xe,le=(oe.max.y-oe.min.y)*xe,Ye=Math.max(1,Math.floor(fe/2.8)),Se=Math.max(1,Math.floor(le/3.3)),Ne=J()<.75;for(let R=0;R<Se;R++)for(let _=0;_<Ye;_++){if(J()>.42)continue;const z=(_+.5)/Ye,Q=Math.min(.85,(R+.45)/Se);H.set(oe.min.x+(oe.max.x-oe.min.x)*(.12+z*.76),oe.min.y+(oe.max.y-oe.min.y)*Q*(Se>1?1:.55),oe.max.z+.04/xe),H.applyMatrix4(j),O.push(H.x,H.y,H.z),r.setHex(Ne?J()<.8?16761962:16751178:13625087),K.push(r.r,r.g,r.b)}},re=[],Ae=[],Xe=[],V=[],He=[],je=(G,j)=>G<0&&Math.abs(j+Dn)<8,Z=[],te=[],ve=[],we=new vt;we.rotation.order="YXZ";const J=_r(e*7+3),Re=(G,j,A=0,oe=1,xe=1,fe=1,le=0)=>{const Ye=Math.min(this.n-2,Math.max(0,Math.floor(G/Ke)));return this.pos(G,j,we.position,this.groundOffset(Ye,j)+le),we.rotation.set(0,-this.headingAt(G)+A,0),we.scale.set(oe,xe,fe),we.updateMatrix(),we.matrix.clone()};for(let G=e;G<t;G++){const j=G*Ke,A=(this.y[G+1]-this.y[G])/Ke;for(const fe of[-1,1])fe>0&&this.inYard(j)||(this.pos(j+Ke/2,fe*wu,we.position),we.rotation.set(Math.atan(A),-this.headingAt(j+Ke/2),0),we.scale.set(1,1,Ke+.05),we.updateMatrix(),y.push(we.matrix.clone()),v.push(Re(j,fe*wu)));if(this.viaductOpen(j)){this.pos(j+Ke/2,Dn,we.position,Li),we.rotation.set(Math.atan(A),-this.headingAt(j+Ke/2),0),we.scale.set(1,1,Ke+.05),we.updateMatrix(),Ae.push(we.matrix.clone());const fe=this.groundOffset(G,Dn);G%4===0&&fe<Li-1.5&&Xe.push(Re(j,Dn,0,1,Li-fe-.4,1)),G%10===5&&V.push(Re(j,Dn,0,1,1,1,Li-this.groundOffset(G,Dn)))}G>0&&this.viaductOpen(j)!==this.viaductOpen(j-Ke)&&He.push(Re(j,Dn,0,1,1,1,Li-this.groundOffset(G,Dn)-1));const oe=this.zoneL[G],xe=this.zoneR[G];for(const fe of[-1,1]){if(fe>0&&this.inYard(j,8))continue;const le=fe<0?oe:xe;if(le==="coast"&&fe<0){if(J()<.12){const Y=2.4+J()*.8;U(F(["PalmTree_1","PalmTree_2"]),Re(j,-(12.5+J()*4.5),J()*6,Y,Y,Y))}if(J()<.045){const Y=Iu[Math.floor(J()*Iu.length)],ie=2.1+J()*.4;U(pn(Y),Re(j+J()*Ke,-(44+J()*46),J()*6,ie,ie,ie,-.4))}else J()<.006&&U(pn("ship-cargo-a"),Re(j,-(85+J()*8),Math.PI/2+(J()-.5)*.3,4,4,4,-.6));continue}const Se=le==="fields"||le==="town"?4:le==="forest"?3:2;for(let Y=0;Y<Se;Y++){const ie=.7+J()*.6,be=this.streetZone(G,fe)?2.8:22;te.push(Re(j+J()*Ke,fe*(9.4+J()*be),J()*6,ie,ie*(.8+J()*.4),ie))}let R=Math.floor((le==="forest"?1.5:le==="mountain"?1.1:.3)+J());for(;R-- >0;){const Y=13+J()*80,ie=fe*Y;if(je(fe,Y))continue;const be=this.streetZone(G,fe);if(be==="town"&&Y<64||be==="fields"&&Y<30)continue;const Oe=.85+J()*.25,Me=j+J()*Ke;if(Y>42){const ce=le==="fields"||le==="town"?J()<.7?ru:cv:J()<.65?lv:ru,ne=.8+J()*.6;U(ce,Re(Me,ie,J()*6,ne,ne*(.9+J()*.3),ne),Oe);continue}const Ue=J();let N;const me=this.stage.season==="autumn";le==="forest"?N=Ue<.45?F(Ru):Ue<(me?.55:.9)?F(Oo):F(ko):le==="mountain"?N=Ue<.6?F(Ru):Ue<(me?.68:.88)?F(Cu):F(ko):N=Ue<.3?F(Oo):Ue<.5?hu(sa[Math.floor(J()*sa.length)]):Ue<.85?F(Pu):F(Cu);const he=Pu.some(ce=>pn(ce)===N)?1.6+J()*.8:2.6+J()*.9;U(N,Re(Me,ie,J()*6,he,he*(.9+J()*.25),he),Oe)}if(le==="mountain"&&J()<.08){const Y=3+J()*4;U(pn("Rock_Moss_2"),Re(j,fe*(11.5+J()*6),J()*6,Y,Y*.8,Y))}if(le==="coast"&&fe>0&&J()<.04&&U(pn("Rock_Moss_2"),Re(j,fe*(11.5+J()*4),J()*6,3,2.4,3)),this.poleZone(G,fe)&&G%ra===0&&(re.push(Re(j,fe*Uu)),this.poleZone(G+ra,fe)&&this.addWires(Z,G,fe)),le==="town"&&G%7===3){const Y=Re(j,fe*9.7,fe>0?Nu:-Nu,12,12,12);if(U(pn("light-curved"),Y),W){const ie=gb().clone().applyMatrix4(Y);I.push(ie.x,ie.y-.15,ie.z)}}const _=this.stage.season;if((le==="town"||le==="fields")&&J()<(_==="spring"?.16:.07)){const Y=2.3+J()*.7,ie=this.streetZone(G,fe)?10.8+J()*1.2:11.5+J()*4,be=_==="autumn"?F(ko):_==="spring"||J()<.4?hu(sa[Math.floor(J()*sa.length)]):F(Oo);U(be,Re(j+J()*Ke,fe*ie,J()*6,Y,Y,Y))}const z=fe>0?-Math.PI/2:Math.PI/2,Q=this.streetZone(G,fe),se=Math.abs(G%Bo-zo)<=1,$=()=>.94+J()*.1,Ce=()=>fu[Math.floor(J()*fu.length)],de=()=>du[Math.floor(J()*du.length)],De=Y=>{if(J()<.5){const ie=Lu[Math.floor(J()*Lu.length)],be=6.2+J()*.5;ae(Ys(ie,Ce(),de()),Re(j,fe*(Y+3.5),z,be,be,be),$())}else ae(lu[Math.floor(J()*lu.length)],Re(j,fe*(Y+4.8),z,1,1,1),$())},Le=Y=>{for(const ie of[-3.3,3.3])ve.push(Re(j+ie,fe*Y,0,1,1,3.4))};if(Q==="town"&&G%2===0&&!se){Le(pt.walkOut+.3),De(pt.walkOut+1);const Y=J();if(Y<.2){const ie=ia[Math.floor(J()*ia.length)],be=9+J()*1.5;ae(Ys(ie,Ce(),de()),Re(j,fe*(pt.backOut+1.4+5.5),z,be,be,be),$())}else if(Y<.3){const ie=Du[Math.floor(J()*Du.length)],be=9+J()*1.5;ae(Ys(ie,Ce(),de()),Re(j,fe*(pt.backOut+1.4+6.5),z,be,be,be),$())}else Y<.92&&(Le(pt.backOut+1.5),De(pt.backOut+2.2));if(J()<.12){const ie=ia[Math.floor(J()*ia.length)],be=10+J()*2;ae(Ys(ie,Ce(),de()),Re(j,fe*(70+J()*12),z,be,be,be),$())}}else Q==="fields"&&G%6===0&&!se&&J()<.4&&(De(pt.roadIn+4.8),J()<.35&&ae(Ys("factory-k",Ce(),de()),Re(j+9,fe*(pt.roadIn+12),z,7,7,7),$()))}}const gt=(G,j,A,oe=!0)=>{if(!A.length)return;const xe=new fa(G,j,A.length);A.forEach((fe,le)=>xe.setMatrixAt(le,fe)),xe.computeBoundingSphere(),xe.castShadow=oe,xe.receiveShadow=!0,n.add(xe)};gt(uv,jt,y,!1),gt(fv,jt,v,!1),gt(hv,jt,re),gt(Uv,jt,Ae),gt(Fv,jt,Xe),gt(Ov,jt,V),gt(kv,jt,He),gt(Bv,jt,ve);for(const[G,j]of P){const A=new fa(G,G.userData.imported?_b:jt,j.length);j.forEach((oe,xe)=>{A.setMatrixAt(xe,oe.m),A.setColorAt(xe,r.setRGB(oe.c,oe.c,oe.c))}),A.computeBoundingSphere(),A.castShadow=!0,A.receiveShadow=!0,n.add(A)}if(te.length){const G=new fa(xv,mv,te.length);te.forEach((j,A)=>G.setMatrixAt(A,j)),G.computeBoundingSphere(),G.receiveShadow=!0,n.add(G)}if(Z.length){const G=new ot;G.setAttribute("position",new Ze(Z,3)),G.computeBoundingSphere(),n.add(new uf(G,pb))}if(I.length){const G=new ot;G.setAttribute("position",new Ze(I,3)),n.add(new Bn(G,mb))}if(O.length){const G=new ot;G.setAttribute("position",new Ze(O,3)),G.setAttribute("color",new Ze(K,3)),n.add(new Bn(G,xb))}for(const G of this.landmarks)G.s<e*Ke||G.s>=t*Ke||n.add(this.buildLandmark(G));return n}addWires(e,t,n){const s=new D,r=t+ra,a=n*Uu,o=this.groundOffset(t,a),l=this.groundOffset(Math.min(this.n-2,r),a),c=6;for(const[h,u]of[[-1.1,8.95],[1.1,8.95],[.7,8.15]]){let f=null;for(let d=0;d<=c;d++){const x=d/c,g=(t+x*ra)*Ke,m=Math.sin(x*Math.PI)*.9,p=this.pos(g,a+h,s,o+(l-o)*x+u-m).toArray();f&&e.push(...f,...p),f=p}}}buildLandmark(e){const t=new on;this.pos(e.s,0,t.position),t.rotation.y=-this.headingAt(e.s);const n=10987683,s=new vb(t);switch(e.kind){case"sign":case"finish":{for(const l of[-9.6,9.6])s.box(.35,7.8,.35,9145994,l,3.9,0);s.box(19.6,.4,.4,9145994,0,7.6,0);const r=e.kind==="finish"?[this.stage.to[1],this.stage.free?"FIM DA VIAGEM":"FIM DA ETAPA"]:e.text,a=dv(r,e.kind==="finish"?"#c8202a":"#1f6f43"),o=new ze(new Wt(9,3.4),this.night?new Ht({map:a,color:12107976}):En({map:a}));o.position.set(e.kind==="finish"?0:3.4,6.4,.25),t.add(o);break}case"overpass":{s.box(70,1.3,9,n,0,7.8,0,Te.Concrete),s.box(70,.9,.3,12829887,0,8.9,4.4,Te.Concrete),s.box(70,.9,.3,12829887,0,8.9,-4.4,Te.Concrete),s.box(70,.25,9.05,9277065,0,7.15,0,Te.Concrete);for(const r of[-11,11])s.box(1.4,7.2,1.4,10000788,r,3.6,0,Te.Concrete);break}case"depot":{const r=ab({branch:e.text[0],city:e.text[1],night:this.night});r.position.x=hs,t.add(r);break}case"billboard":{const r=e.lat??24,a=Math.floor(e.s/Ke),o=this.groundOffset(a,r);for(const c of[-3,3])s.box(.35,9,.35,7040618,r+c,o+4.5,0);const l=new ze(new Wt(10,4.2),this.night?new Ht({map:ou(e.text[0],e.text[1],e.colors[0],e.colors[1])}):En({map:ou(e.text[0],e.text[1],e.colors[0],e.colors[1])}));l.position.set(r,o+8,.2),l.rotation.y=r>0?-.35:.35,t.add(l);break}}return s.flush(),t}}const fb=Rf(),Ga=Rf();Ga.polygonOffset=!0;Ga.polygonOffsetFactor=-1;Ga.polygonOffsetUnits=-1;const db=En({color:15329762,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),pb=new cc({color:2828840}),mb=new Rn({map:ki,size:5,color:16765834,transparent:!0,depthWrite:!1,blending:kn}),xb=new Rn({size:.95,vertexColors:!0});let aa=null;function gb(){if(aa)return aa;const i=pn("light-curved");i.boundingBox||i.computeBoundingBox();const e=i.boundingBox;return aa=new D((e.min.x+e.max.x)/2,e.max.y-(e.max.y-e.min.y)*.06,e.max.z-(e.max.z-e.min.z)*.12),aa}const _b=Cf({side:rn});class vb{constructor(e){ee(this,"b",new ct);this.parent=e}box(e,t,n,s,r,a,o,l=-1){this.b.tile(l).box(e,t,n,s,[r,a,o])}flush(){if(this.b.empty)return;const e=new ze(this.b.build(),jt);e.castShadow=!0,e.receiveShadow=!0,this.parent.add(e)}}const Ou="0.13 · garagem",bb=Qv(),Mb='<svg viewBox="0 0 40 22" width="34" height="19"><rect x="1" y="3" width="25" height="13" rx="1.5" fill="#d9dee5" stroke="#15161a" stroke-width="1.6"/><rect x="4" y="5.5" width="19" height="8" fill="#c8202a"/><circle cx="13.5" cy="9.5" r="3" fill="#ffd23f"/><path d="M26 6h7l5 5v5H26z" fill="#f4f3ee" stroke="#15161a" stroke-width="1.6"/><path d="M29 8h3.5l3 3H29z" fill="#3d6f86"/><circle cx="8" cy="17.5" r="3" fill="#15161a"/><circle cx="20" cy="17.5" r="3" fill="#15161a"/><circle cx="33" cy="17.5" r="3" fill="#15161a"/><g fill="#ffd23f"><circle cx="4" cy="2" r="1"/><circle cx="9" cy="2" r="1"/><circle cx="14" cy="2" r="1"/><circle cx="19" cy="2" r="1"/><circle cx="24" cy="2" r="1"/></g></svg>',wa=120,Hf=-135,Wf=270;function yb(){const i=[];for(let e=0;e<=wa;e+=5){const t=(-225+e/wa*Wf)*Math.PI/180,n=e%20===0,s=n?38:42,r=e>=100?"#ff4a3d":"#f4efe0";i.push(`<line x1="${60+Math.cos(t)*s}" y1="${60+Math.sin(t)*s}" x2="${60+Math.cos(t)*47}" y2="${60+Math.sin(t)*47}" stroke="${r}" stroke-width="${n?2.6:1.2}"/>`),n&&i.push(`<text x="${60+Math.cos(t)*29}" y="${60+Math.sin(t)*29+3.5}" fill="${r}" font-size="10" text-anchor="middle">${e}</text>`)}return`<svg viewBox="0 0 120 120">
    <defs>
      <linearGradient id="chr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#9aa3ad"/><stop offset=".55" stop-color="#5d6670"/><stop offset="1" stop-color="#e9edf1"/></linearGradient>
      <radialGradient id="face" cx=".5" cy=".4" r=".65"><stop offset="0" stop-color="#2a2730"/><stop offset="1" stop-color="#0c0b0f"/></radialGradient>
    </defs>
    <circle cx="60" cy="60" r="58" fill="url(#chr)" stroke="#15161a" stroke-width="3"/>
    <circle cx="60" cy="60" r="51" fill="url(#face)"/>
    <path d="M ${60+Math.cos(15*Math.PI/180)*47} ${60+Math.sin(15*Math.PI/180)*47} A 47 47 0 0 0 ${60+Math.cos(-15*Math.PI/180)*47} ${60+Math.sin(-15*Math.PI/180)*47}" stroke="#c8202a" stroke-width="5" fill="none" opacity=".55"/>
    ${i.join("")}
    <text x="60" y="44" fill="#f2c94c" font-size="8" text-anchor="middle" class="jp">速度</text>
    <g class="needle" transform="rotate(${Hf} 60 60)"><path d="M58.4 62 L60 14 L61.6 62 Z" fill="#ff3b2e" stroke="#7a0d0d" stroke-width=".6"/></g>
    <circle cx="60" cy="60" r="7" fill="url(#chr)" stroke="#15161a" stroke-width="1.5"/>
    <rect x="38" y="76" width="44" height="20" rx="4" fill="#120f0a" stroke="#f2c94c" stroke-width="1"/>
    <text x="60" y="91.5" fill="#ffcf4a" font-size="15" text-anchor="middle" class="num">0</text>
    <text x="60" y="106" fill="#f4efe0" font-size="7" text-anchor="middle">km/h</text>
  </svg>`}const cs=[{id:"chase",label:"ATRÁS"},{id:"far",label:"LONGE"},{id:"aerial",label:"AÉREA"},{id:"side",label:"LATERAL"},{id:"front",label:"FRENTE"},{id:"orbit",label:"CINEMA"},{id:"cab",label:"PARA-CHOQUE"}];function Sb(){try{const i=Number(localStorage.getItem("dekotora-cam"));return Number.isInteger(i)&&i>=0&&i<cs.length?i:0}catch{return 0}}const Zs=[19.5,25,30.5],Tb=3.2,Eb=7,wb=.6,ku=.55,Js=11.2,Ab=2.5,Rb=8,Cb=120,Pb=7,Vo=600,Go="dekotora-wallet",Ho="dekotora-stage",Bu=24;function rt(i,e,t,n=""){const s=document.createElement(i);return s.className=e,n&&(s.innerHTML=n),t.appendChild(s),s}const Dt=i=>`¥${Math.round(i).toLocaleString("pt-BR")}`,Ib=new Rn({map:ki,size:1.1,color:16722458,transparent:!0,depthWrite:!1,blending:kn});function zu(i){i.traverse(e=>{const t=e;if(t.isInstancedMesh){t.dispose();return}const n=e;if(n.isMesh||e.isPoints||e.isLineSegments){n.geometry.dispose();const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s){const a=r;a.map instanceof uc&&!a.map.userData.shared&&a.map.dispose()}}})}const rr=class rr{constructor(e){ee(this,"root");ee(this,"renderer");ee(this,"scene",new mr);ee(this,"camera",new Vt(70,9/16,.5,2200));ee(this,"sun");ee(this,"sunOffset",new D(-.5,1,.42).normalize().multiplyScalar(140));ee(this,"hemi");ee(this,"headlight");ee(this,"stageIdx",0);ee(this,"mode","career");ee(this,"free",tb());ee(this,"loadedKey","");ee(this,"screenId","");ee(this,"screenToken",0);ee(this,"maxStreak",0);ee(this,"tripTime",0);ee(this,"stage",Nt[0]);ee(this,"palette",ls.day);ee(this,"unlocked",jv());ee(this,"best",Zv());ee(this,"track");ee(this,"chunks",[]);ee(this,"sky",null);ee(this,"envTex",null);ee(this,"truck");ee(this,"garage",gv());ee(this,"shopSlot","paint");ee(this,"trying",null);ee(this,"cars",[]);ee(this,"trains",[]);ee(this,"hudEl");ee(this,"muteBtn");ee(this,"retroBtn");ee(this,"retro",new $v);ee(this,"retroOn",qv());ee(this,"toggleRetro",()=>{});ee(this,"toggleMute",()=>{});ee(this,"sfx",new zv);ee(this,"rand",Math.random);ee(this,"state","title");ee(this,"s",40);ee(this,"lane",1);ee(this,"lat",Rt[1]);ee(this,"laneFrom",Rt[1]);ee(this,"laneT",1);ee(this,"bounce",0);ee(this,"bumpDir",1);ee(this,"latVel",0);ee(this,"phase","depart");ee(this,"gear",1);ee(this,"speed",0);ee(this,"earnedOvertakes",0);ee(this,"overtakes",0);ee(this,"streak",0);ee(this,"streakTimer",0);ee(this,"bumps",0);ee(this,"wallet",0);ee(this,"shake",0);ee(this,"braking",0);ee(this,"time",0);ee(this,"camLat",Rt[1]);ee(this,"camMode",Sb());ee(this,"camPrev",0);ee(this,"camBlend",1);ee(this,"camPose",{pos:new D,look:new D,fov:60});ee(this,"camPose2",{pos:new D,look:new D,fov:60});ee(this,"touch",null);ee(this,"hud");ee(this,"v1",new D);ee(this,"v2",new D);ee(this,"needle");ee(this,"routeFill");ee(this,"shopAngle",.4);ee(this,"workshop",null);ee(this,"preShopFov",0);ee(this,"songTimer",0);ee(this,"lastHud","");this.root=e,st.enabled=!1,this.renderer=new o1({antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Xt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Yl,this.renderer.domElement.className="game-canvas",e.appendChild(this.renderer.domElement),this.scene.background=new _e,this.scene.fog=new Ia(16777215,90,480),this.hemi=new gf(14084351,6978124,1.55),this.scene.add(this.hemi),this.headlight=new xc(16773848,140,110,.38,.5,1),this.scene.add(this.headlight,this.headlight.target),this.sun=new _f(16773330,2.9),this.sun.castShadow=!0;const t=this.sun.shadow.camera;t.left=-60,t.right=60,t.top=60,t.bottom=-60,t.near=10,t.far=320,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.scene.add(this.sun,this.sun.target),this.setTruck(this.garage.look);try{this.stageIdx=Math.min(this.unlocked-1,Math.max(0,Number(localStorage.getItem(Ho))||0))}catch{this.stageIdx=0}this.loadStage(Nt[this.stageIdx],`c${this.stageIdx}`);for(let r=0;r<Bu;r++)this.cars.push(this.spawnCar(null));this.trains=[_u("bullet",1,1),_u("local",-1,0)],this.trains[0].wait=4,this.trains[1].wait=12;for(const r of this.trains)for(const a of r.cars)this.scene.add(a);this.placeInitialTraffic();try{this.wallet=Number(localStorage.getItem(Go))||0}catch{this.wallet=0}this.sfx.init(),this.sfx.onTrack=r=>this.showSong(r),this.buildHud(),this.bindInput(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.showPress(),rd(()=>this.renderInstall());let n=performance.now();const s=r=>{const a=Math.min(.1,(r-n)/1e3);n=r;let o=a;for(;o>0;){const l=Math.min(o,.03333333333333333);this.update(l),o-=l}this.render(a),requestAnimationFrame(s)};requestAnimationFrame(s)}makeEnvironment(e){const t=new mr,n=new Ms(10,32,16),s=n.getAttribute("position"),r=new Float32Array(s.count*3),a=new _e(e.env[0]),o=new _e(e.env[1]),l=new _e(e.env[2]),c=new _e;for(let d=0;d<s.count;d++){const x=s.getY(d)/10;x>0?c.copy(o).lerp(a,Math.min(1,x*1.6)):c.copy(o).lerp(l,Math.min(1,-x*2.5)),r.set([c.r,c.g,c.b],d*3)}n.setAttribute("color",new Mt(r,3)),t.add(new ze(n,new Ht({vertexColors:!0,side:Ut})));const h=new ze(new Ms(e.night?.5:1.2,12,8),new Ht({color:e.night?10135752:16777215}));h.position.set(-4.5,7,3.5),t.add(h);const u=new Ma(this.renderer),f=u.fromScene(t,.02).texture;return u.dispose(),f}loadStage(e,t){var r;this.loadedKey=t,this.stage=e,this.palette=ls[this.stage.time];const n=this.palette;for(const a of this.chunks)this.scene.remove(a.group),zu(a.group);this.sky&&(this.scene.remove(this.sky),zu(this.sky)),this.track=new ub(this.stage),this.chunks=this.track.buildChunks();for(const a of this.chunks)this.scene.add(a.group);this.sky=Z1(n,this.stage.time==="day"||this.stage.time==="morning"?.9:.35),this.scene.add(this.sky),this.scene.background.setHex(n.haze);const s=this.scene.fog;s.color.setHex(n.haze),s.near=n.fogNear,s.far=n.fogFar,this.hemi.color.setHex(n.hemiSky),this.hemi.groundColor.setHex(n.hemiGround),this.hemi.intensity=n.hemi,this.sun.color.setHex(n.sun),this.sun.intensity=n.sunPower,this.sunOffset.set(n.sunDir[0],Math.max(.55,n.sunDir[1]),n.sunDir[2]).normalize().multiplyScalar(140),this.headlight.visible=n.night,(r=this.envTex)==null||r.dispose(),this.envTex=this.makeEnvironment(n),No(this.envTex);for(const a of this.cars)a.tail.visible=n.night;this.s=bi,this.lat=this.camLat=hs,this.phase="depart"}resize(){const e=this.root.clientWidth||window.innerWidth,t=this.root.clientHeight||window.innerHeight,n=Math.min(window.devicePixelRatio||1,Math.max(.3,440/Math.min(e,t)));this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.retro.setSize(e,t),this.camera.aspect=e/t,this.camera.fov=e/t<1?72:54,this.camera.updateProjectionMatrix()}buildHud(){const e=rt("div","hud",this.root);this.hudEl=e;const t=rt("div","hud-top",e),n=rt("div","plate fare",t);rt("span","plate-tag",n,"運賃");const s=rt("div","score",n,"¥0"),r=rt("div","best",n),a=rt("div","plate gearbox",t);rt("span","plate-tag",a,"変速");const o=rt("div","gear-row",a),l=[0,1,2].map(W=>rt("span","gear",o,String(W+1)));rt("div","gear-label",a,"MARCHA");const c=rt("div","hud-route",e),h=rt("div","bar",c),u=rt("div","fill",h);for(const[W,I,O]of bb){const K=rt("div","station",h);K.style.left=`${W*100}%`,rt("span","jp",K,I),rt("span","pt",K,O)}const f=rt("div","marker",h);f.innerHTML=Mb;const d=rt("div","hud-radio",e);d.addEventListener("pointerdown",W=>{W.stopPropagation(),this.sfx.unlock(),this.sfx.nextTrack()});const x=rt("div","hud-streak",e),g=rt("div","hud-bottom",e),m=rt("div","gauge",g);m.innerHTML=yb();const p=m.querySelector(".needle"),b=m.querySelector(".num"),M=rt("div","hud-km",g),E=rt("div","hud-btns",g),T=rt("button","round-btn cam",E);T.innerHTML='<span class="jp">カメラ</span><span>CÂMERA</span>',T.addEventListener("pointerdown",W=>{W.stopPropagation(),this.cycleCamera()});const w=rt("button","round-btn horn",E);w.innerHTML='<span class="jp">警笛</span><span>BUZINA</span>',w.addEventListener("pointerdown",W=>{W.stopPropagation(),this.sfx.horn()}),this.needle=p,this.routeFill=u;const C=rt("div","popups",e),L=rt("button","mute menu",this.root);this.muteBtn=L;const y=()=>{L.textContent=this.sfx.muted?"SOM: NÃO":"SOM: SIM",L.classList.toggle("off",this.sfx.muted)};y(),this.toggleMute=()=>{this.sfx.unlock(),this.sfx.setMuted(!this.sfx.muted),y()},L.addEventListener("pointerdown",W=>{W.stopPropagation(),this.toggleMute()});const v=rt("button","mute retro menu",this.root);this.retroBtn=v;const P=()=>{v.textContent=this.retroOn?"FILTRO PS1: SIM":"FILTRO PS1: NÃO",v.classList.toggle("off",!this.retroOn)};P(),this.toggleRetro=()=>{this.retroOn=!this.retroOn,Yv(this.retroOn),P()},v.addEventListener("pointerdown",W=>{W.stopPropagation(),this.toggleRetro()});const U=rt("div","overlay",this.root),F=rt("div","overlay-body",U);this.hud={money:s,wallet:r,gears:l,streak:x,speed:b,km:M,marker:f,radio:d,popups:C,overlay:U,overlayBody:F}}bindInput(){const e=this.root;e.addEventListener("pointerdown",t=>{if(this.state==="title"&&this.screenId==="press"){this.sfx.unlock(),this.showMain();return}this.state==="play"&&(this.touch={x:t.clientX,y:t.clientY,id:t.pointerId})}),e.addEventListener("pointerup",t=>{const n=this.touch;if(this.touch=null,!n||n.id!==t.pointerId||this.state!=="play")return;const s=t.clientX-n.x,r=t.clientY-n.y;Math.abs(r)>40&&Math.abs(r)>Math.abs(s)*1.3?this.shiftGear(r<0?1:-1):Math.abs(s)>30?this.changeLane(s>0?1:-1):this.changeLane(t.clientX<e.clientWidth/2?-1:1)}),e.addEventListener("pointercancel",()=>this.touch=null),window.addEventListener("keydown",t=>{if(!t.repeat){if((t.key==="f"||t.key==="F")&&this.toggleRetro(),this.state!=="play"){this.screenId==="press"&&(t.key===" "||t.key==="Enter")?this.showMain():(t.key==="Escape"||t.key==="Backspace")&&(this.screenId==="howto"?this.showOptions():this.screenId==="shop"?this.leaveShop():["career","free","options"].includes(this.screenId)?this.showMain():this.screenId==="main"&&this.showPress());return}(t.key==="ArrowLeft"||t.key==="a")&&this.changeLane(-1),(t.key==="ArrowRight"||t.key==="d")&&this.changeLane(1),(t.key==="ArrowUp"||t.key==="w")&&this.shiftGear(1),(t.key==="ArrowDown"||t.key==="s")&&this.shiftGear(-1),(t.key==="h"||t.key==="H")&&this.sfx.horn(),(t.key==="r"||t.key==="R")&&this.sfx.nextTrack(),(t.key==="c"||t.key==="C")&&this.cycleCamera()}})}screen(e,t,n,s={},r=!0){const a=this.hud.overlayBody,o=this.hud.overlay,l=++this.screenToken,c=o.classList.contains("show")&&!o.classList.contains("closing")&&a.childElementCount>0,h=()=>{l===this.screenToken&&(this.screenId=e,o.className=`overlay show ${t}`,a.classList.remove("leaving","entering"),a.innerHTML=n,this.menuButtons(s),r&&(a.offsetWidth,a.classList.add("entering")),this.renderInstall())};c&&r?(a.classList.add("leaving"),setTimeout(h,170)):h()}menuButtons(e){this.hud.overlayBody.querySelectorAll("[data-a]").forEach(t=>{t.addEventListener("pointerdown",n=>n.stopPropagation()),t.addEventListener("click",()=>{var n;this.hud.overlayBody.classList.contains("leaving")||(this.sfx.unlock(),this.sfx.click(),(n=e[t.dataset.a])==null||n.call(e))})})}toMenus(){this.state="title",this.sfx.menuMusic(),this.muteBtn.classList.add("menu"),this.retroBtn.classList.add("menu"),this.hudEl.classList.add("hidden")}showPress(){this.toMenus(),this.screen("press","title press",`<div class="press-logo">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
        <div class="subtitle">ROTA LENDÁRIA</div>
      </div>
      <div class="press-foot">
        <div class="cta">TOQUE PARA COMEÇAR</div>
        <div class="install-slot"></div>
        <div class="version">v${Ou}</div>
      </div>`)}showMain(){this.toMenus();const e=this.best.filter(n=>n>0).length,t=Nt[this.stageIdx];this.screen("main","title main",`<div class="title-top">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
      </div>
      <div class="title-menu">
        <button class="menu-btn mode career" data-a="career">
          <span class="mb-icon">🚚</span>
          <span class="mb-text"><span class="mb-main">CARREIRA</span>
          <span class="mb-sub">${e?`${e} de ${Nt.length} etapas · ${t.from[1]} → ${t.to[1]}`:`Tóquio → Osaka em ${Nt.length} etapas`}</span></span>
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
          <span class="mb-sub">Enfeite o caminhão · estilo +${ta(this.garage.look)}% no frete</span></span>
          <span class="mb-jp">整備</span>
        </button>
        <button class="menu-btn" data-a="opt"><span class="mb-main">OPÇÕES</span><span class="mb-jp">設定</span></button>
        <div class="title-foot">
          <span class="wallet-chip"><span class="jp">財布</span> ${Dt(this.wallet)}</span>
          <span class="version">v${Ou}</span>
        </div>
      </div>`,{career:()=>this.showCareer(),free:()=>this.showFree(),shop:()=>this.showShop(),opt:()=>this.showOptions()})}showCareer(){this.toMenus();const e=Nt[this.stageIdx],t=this.unlocked===1&&!(this.best[0]>0),n=Nt.map((r,a)=>{const o=ls[r.time],l=a>=this.unlocked,c=(this.best[a]??0)>0;return`<button class="stage-card t-${o.id}${l?" locked":""}${a===this.stageIdx?" current":""}" data-a="s${a}">
        <span class="st-num">${a+1}</span>
        <span class="st-body">
          <span class="st-route"><span class="jp">${r.from[0]}</span> → <span class="jp">${r.to[0]}</span></span>
          <span class="st-names">${r.from[1]} → ${r.to[1]} · ${r.km} km</span>
          <span class="st-title">${r.title}</span>
          <span class="st-meta">${o.icon} ${o.label} · frete ${Dt(r.pay)}${c?` · recorde ${Dt(this.best[a])}`:""}</span>
        </span>
        <span class="st-state">${l?"🔒":c?"✔":"▶"}</span>
      </button>`}).join(""),s={go:()=>this.playCareer(this.stageIdx),back:()=>this.showMain()};Nt.forEach((r,a)=>{s[`s${a}`]=()=>a<this.unlocked?this.playCareer(a):this.popup("TERMINE A ETAPA ANTERIOR","crash")}),this.screen("career","title map",`<div class="map-head">
        <div class="map-title"><span class="jp">経歴</span> CARREIRA</div>
        <div class="map-sub">Tóquio → Osaka · carteira ${Dt(this.wallet)}</div>
      </div>
      <button class="menu-btn primary" data-a="go">
        <span class="mb-main">▶ ${t?"COMEÇAR":"CONTINUAR"}</span>
        <span class="mb-sub">Etapa ${this.stageIdx+1} · ${e.from[1]} → ${e.to[1]}</span>
      </button>
      <div class="stage-list">${n}</div>
      <button class="menu-btn back" data-a="back"><span class="mb-main">◀ VOLTAR</span></button>`,s),setTimeout(()=>{var r;return(r=this.hud.overlayBody.querySelector(`.stage-card[data-a="s${this.stageIdx}"]`))==null?void 0:r.scrollIntoView({block:"nearest"})},200)}showFree(e=!0){this.toMenus();const t=this.free,n=ls[Sa[t.time]],s=(a,o,l)=>`<button class="opt-row cyc" data-a="${a}"><span>${o}</span><b><i>◀</i> ${l} <i>▶</i></b></button>`,r=(a,o)=>()=>{t[a]=(t[a]+1)%o,nb(t),this.showFree(!1)};this.screen("free","title sub",`<div class="panel wide">
        <div class="panel-title"><span class="jp">自由</span> MODO LIVRE</div>
        <div class="panel-sub">Sem frete nem pressa: só a estrada. Toque para trocar.</div>
        ${s("land","Paisagem",Fi[t.land].label)}
        ${s("time","Horário",`${n.icon} ${n.label}`)}
        ${s("season","Estação",sr[t.season].label)}
        ${s("traffic","Trânsito",Ta[t.traffic].label)}
        ${s("length","Distância",`${Ea[t.length]/1e3} km`)}
        <button class="menu-btn primary" data-a="go"><span class="mb-main">▶ PARTIR</span></button>
        <button class="menu-btn back" data-a="back"><span class="mb-main">◀ VOLTAR</span></button>
      </div>`,{land:r("land",Fi.length),time:r("time",Sa.length),season:r("season",sr.length),traffic:r("traffic",Ta.length),length:r("length",Ea.length),go:()=>this.playFree(),back:()=>this.showMain()},e)}showShop(e=!0){var f;this.screenId!=="shop"&&(this.preShopFov=this.camera.fov,this.shopAngle=rr.SHOP_VIEW[this.shopSlot]+.9),this.workshop??(this.workshop=new yc),No(this.workshop.environment(this.renderer)),this.toMenus();const t=this.shopSlot,n=this.garage.look[t],s=ms(this.trying??n),r=this.garage.owned.includes(s.id),a=ta(this.garage.look),o=ps.map(d=>`<button class="shop-tab${d.id===t?" on":""}" data-a="t-${d.id}"><span class="jp">${d.jp}</span>${d.label}</button>`).join(""),l=Gl(t).map(d=>{const x=this.garage.owned.includes(d.id),g=d.id===n?'<span class="pc-state on">EM USO</span>':x?'<span class="pc-state">✔ SEU</span>':`<span class="pc-price">${Dt(d.price)}</span>`,m=d.swatch.map(p=>`<i style="background:${p}"></i>`).join("");return`<button class="part-card${d.id===s.id?" sel":""}${!x&&d.price>this.wallet?" dear":""}" data-a="p-${d.id}">
          <span class="pc-sw">${m}</span>
          <span class="pc-name">${d.name}</span>
          <span class="pc-style">${d.style?`estilo +${d.style}%`:"de fábrica"}</span>
          ${g}
        </button>`}).join("");let c;s.id===n?c='<button class="big-btn alt" data-a="act" disabled>EM USO NO CAMINHÃO</button>':r?c='<button class="big-btn" data-a="act">USAR ESTA PEÇA</button>':s.price<=this.wallet?c=`<button class="big-btn buy" data-a="act">COMPRAR · ${Dt(s.price)}</button>`:c=`<button class="big-btn alt" data-a="act" disabled>FALTAM ${Dt(s.price-this.wallet)}</button>`;const h=((f=this.hud.overlayBody.querySelector(".shop-parts"))==null?void 0:f.scrollLeft)??0;this.screen("shop","title sub shop",`<div class="shop-top">
        <button class="shop-back" data-a="back">◀</button>
        <div class="shop-title"><span class="jp">整備工場</span>OFICINA</div>
        <span class="wallet-chip"><span class="jp">財布</span> ${Dt(this.wallet)}</span>
      </div>
      <div class="shop-panel">
        <div class="shop-style">
          <span class="ss-label">ESTILO</span>
          <span class="ss-bar"><i style="width:${a/vv*100}%"></i></span>
          <span class="ss-val">+${a}% no frete</span>
        </div>
        <div class="shop-tabs">${o}</div>
        <div class="shop-parts">${l}</div>
        <div class="shop-desc"><b>${s.name}</b> ${s.desc}</div>
        ${c}
      </div>`,this.shopActions(),e);const u=this.hud.overlayBody.querySelector(".shop-parts");if(u){u.scrollLeft=h;const d=u.querySelector(".part-card.sel");d&&(d.offsetLeft<u.scrollLeft||d.offsetLeft+d.offsetWidth>u.scrollLeft+u.clientWidth)&&(u.scrollLeft=d.offsetLeft-8)}}shopActions(){const e={back:()=>this.leaveShop(),act:()=>this.shopAct()};for(const t of ps)e[`t-${t.id}`]=()=>{this.shopSlot=t.id,this.tryPart(null),this.showShop(!1)};for(const t of ps)for(const n of Gl(t.id))e[`p-${n.id}`]=()=>{this.tryPart(n.id===this.garage.look[t.id]?null:n.id),this.showShop(!1)};return e}tryPart(e){if(e===this.trying)return;this.trying=e;const t={...this.garage.look};e&&(t[ms(e).slot]=e),this.setTruck(t)}shopAct(){var n;const e=this.trying;if(!e)return;const t=ms(e);if(!this.garage.owned.includes(e)){if(t.price>this.wallet)return;this.wallet-=t.price;try{localStorage.setItem(Go,String(this.wallet))}catch{}this.garage.owned.push(e),this.sfx.horn()}this.garage.look[t.slot]=e,_v(this.garage),this.trying=null,this.showShop(!1),(n=this.hud.overlayBody.querySelector(".shop-style"))==null||n.classList.add("flash")}leaveShop(){this.tryPart(null),this.envTex&&No(this.envTex),this.preShopFov&&(this.camera.fov=this.preShopFov,this.camera.updateProjectionMatrix()),this.showMain()}showOptions(e=!0){const t=n=>`<b class="${n?"on":"off"}">${n?"SIM":"NÃO"}</b>`;this.screen("options","title sub",`<div class="panel">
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
      </div>`,{back:()=>this.showOptions()})}renderInstall(){const e=this.hud.overlayBody.querySelector(".install-slot");if(e)if(td())e.innerHTML="";else if(id()){e.innerHTML='<button class="install-btn">📲 INSTALAR O JOGO</button>';const t=e.querySelector("button");t.addEventListener("pointerdown",n=>n.stopPropagation()),t.addEventListener("click",()=>void sd())}else nd()?e.innerHTML='<div class="install-hint">Para instalar no iPhone: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b></div>':e.innerHTML=""}playCareer(e){this.mode="career",this.stageIdx=e;try{localStorage.setItem(Ho,String(e))}catch{}const t=Nt[e];this.drive(`c${e}`,t,`ETAPA ${e+1}`,t.title,`<span class="jp">${t.from[0]}</span> → <span class="jp">${t.to[0]}</span>`,`Carga: ${t.cargo}`)}playFree(){this.mode="free";const e=ib(this.free),t=ls[e.time];this.drive(`f${e.seed}`,e,"MODO LIVRE",Fi[this.free.land].label,'<span class="jp">自由</span>',`${t.icon} ${t.label} · ${sr[this.free.season].label} · ${e.km} km`)}drive(e,t,n,s,r,a){this.state="loading",this.screen("intro","intro",`<div class="stage-intro">
        <div class="stripes"><i></i><i></i><i></i></div>
        <div class="st-n">${n}</div>
        <div class="st-r">${r}</div>
        <div class="st-t">${s}</div>
        <div class="st-l">${a}</div>
        <div class="loading-line">CARREGANDO…</div>
      </div>`);const o=performance.now();setTimeout(()=>{e!==this.loadedKey&&this.loadStage(t,e),setTimeout(()=>this.start(),Math.max(250,1700-(performance.now()-o)))},750)}start(){this.state="play",this.sfx.unlock(),this.sfx.startRadio(),this.muteBtn.classList.remove("menu"),this.retroBtn.classList.remove("menu"),this.screenToken++,this.screenId="";const e=this.hud.overlay;e.classList.add("closing"),setTimeout(()=>{this.state==="play"&&(e.className="overlay")},450),this.hudEl.classList.remove("hidden","ended"),this.hudEl.classList.toggle("free",this.mode==="free"),this.s=bi,this.phase="depart",this.lane=3,this.lat=this.laneFrom=this.camLat=hs,this.laneT=1,this.bounce=0,this.gear=1,this.speed=0,this.earnedOvertakes=0,this.overtakes=0,this.streak=0,this.maxStreak=0,this.streakTimer=0,this.bumps=0,this.tripTime=0,this.placeInitialTraffic(),this.paintGears(),this.sfx.startEngine();const t=this.stage;this.mode==="career"?(this.popup(`ETAPA ${this.stageIdx+1} · ${t.from[1]} → ${t.to[1]}`,"gear"),setTimeout(()=>this.state==="play"&&this.popup(`CARGA: ${t.cargo.toUpperCase()}`,"near"),1400)):this.popup(`MODO LIVRE · ${Fi[this.free.land].label.toUpperCase()}`,"gear"),this.tutorial()}tutorial(){try{if(localStorage.getItem("dekotora-tutorial"))return;localStorage.setItem("dekotora-tutorial","1")}catch{return}const e=["👆 TOQUE À ESQUERDA OU À DIREITA DA TELA PARA TROCAR DE FAIXA","↕ DESLIZE PARA CIMA OU PARA BAIXO PARA MUDAR A MARCHA","📷 CÂMERA TROCA O ÂNGULO · BOA VIAGEM!"],t=rt("div","tutorial",this.hudEl);e.forEach((n,s)=>setTimeout(()=>{t.textContent=n,t.classList.add("show")},3e3+s*4200)),setTimeout(()=>t.remove(),3e3+e.length*4200)}freight(){return Math.round(Math.min(1,this.s/this.track.trip)*this.stage.pay)}styleBonus(){return this.mode==="career"?Math.round(this.freight()*ta(this.garage.look)/100):0}earnings(){return Math.max(0,this.freight()+this.styleBonus()+this.earnedOvertakes-this.bumps*Vo)}setTruck(e){const t=this.truck,n=Dv(e);n.group.traverse(s=>{const r=s;r.isMesh&&!r.material.transparent&&(r.castShadow=!0,r.receiveShadow=!0)}),t&&(n.group.position.copy(t.group.position),n.group.rotation.copy(t.group.rotation),this.scene.remove(t.group),Nv(t)),this.truck=n,((t==null?void 0:t.group.parent)??this.scene).add(n.group)}end(){this.state="over",this.touch=null,this.sfx.stopEngine(),this.sfx.menuMusic(),this.muteBtn.classList.add("menu"),this.retroBtn.classList.add("menu"),this.hudEl.classList.add("ended"),this.mode==="free"?this.endFree():this.endCareer()}endFree(){const e=this.stage,t=Math.floor(this.tripTime/60),n=Math.floor(this.tripTime%60);this.screen("over","over",`<div class="over-title win">VIAGEM CONCLUÍDA!</div>
      <div class="sub-title">Modo livre · ${Fi[this.free.land].label} · ${e.km} km</div>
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
      </div>`,{again:()=>this.playFree(),setup:()=>this.showFree(),menu:()=>this.showMain()})}endCareer(){const e=this.earnings();this.wallet+=e;try{localStorage.setItem(Go,String(this.wallet))}catch{}const t=this.stageIdx,n=e>(this.best[t]??0);n&&(this.best[t]=e,Jv(this.best));const s=t+2>this.unlocked&&t+1<Nt.length;s&&(this.unlocked=t+2,Kv(this.unlocked));const r=t===Nt.length-1,a=this.stage;if(this.screen("over","over",`<div class="over-title win">${r?"ROTA COMPLETA!":"ENTREGA CONCLUÍDA!"}</div>
      <div class="sub-title">Etapa ${t+1} · ${a.from[1]} → ${a.to[1]} · ${a.km} km</div>
      <div class="stats">
        <div><span>Frete (${a.cargo})</span><b>${Dt(this.freight())}</b></div>
        ${this.styleBonus()?`<div><span>Estilo do caminhão (+${ta(this.garage.look)}%)</span><b>+${Dt(this.styleBonus())}</b></div>`:""}
        <div><span>Ultrapassagens (${this.overtakes})</span><b>+${Dt(this.earnedOvertakes)}</b></div>
        ${this.bumps?`<div class="neg"><span>Lataria (${this.bumps})</span><b>−${Dt(this.bumps*Vo)}</b></div>`:""}
        <div class="sum"><span>Total da viagem</span><b>${Dt(e)}</b></div>
      </div>
      <div class="final">${Dt(this.wallet)}</div>
      <div class="rec">NA CARTEIRA${n?" · NOVO RECORDE DA ETAPA":""}</div>
      ${s?`<div class="unlock">ETAPA ${t+2} LIBERADA: ${Nt[t+1].title.toUpperCase()}</div>`:""}
      ${r?'<div class="unlock">Você levou a carga de Tóquio a Osaka. Uma lenda do Tōkaidō!</div>':""}
      <div class="over-btns">
        ${r?"":'<button class="big-btn" data-a="next">PRÓXIMA ETAPA ▶</button>'}
        <button class="big-btn alt" data-a="again">REPETIR</button>
        <button class="big-btn alt" data-a="map">ETAPAS</button>
      </div>`,{next:()=>this.playCareer(t+1),again:()=>this.playCareer(t),map:()=>this.showCareer()}),!r){this.stageIdx=Math.min(this.unlocked-1,t+1);try{localStorage.setItem(Ho,String(this.stageIdx))}catch{}}this.hud.wallet.innerHTML=`<span class="jp">財布</span> CARTEIRA ${Dt(this.wallet)}`}changeLane(e){if(this.phase!=="road"||this.laneT<.65||this.bounce>0)return;const t=this.lane+e;if(t<0||t>=Rt.length)return;const n=this.cars.find(s=>{if(s.s<-9e3)return!1;const r=(Js+s.spec.length)/2+1.2;return Math.abs(s.lat-Rt[t])<2.2&&Math.abs(s.s-this.s)<r});if(n){this.bounce=ku,this.bumpDir=e,this.bumpInto(n,Rt[t]);return}this.laneFrom=this.lat,this.lane=t,this.laneT=0,this.sfx.laneChange()}shiftGear(e){const t=Math.max(0,Math.min(Zs.length-1,this.gear+e));t!==this.gear&&(this.gear=t,this.paintGears(),this.popup(`MARCHA ${t+1} · ${Math.round(Zs[t]*3.6)} km/h`,"gear"))}paintGears(){this.hud.gears.forEach((e,t)=>e.classList.toggle("on",t===this.gear))}bumpInto(e,t){var n;this.bumps++,this.streak=0,this.streakTimer=0,this.shake=.35,e.wobble=.6*Math.sign(t-this.lat||1),this.sfx.bump(),(n=navigator.vibrate)==null||n.call(navigator,60),this.popup(`LATARIA −${Dt(Vo)}`,"crash")}spawnCar(e){const t=rv(this.rand()),n=t.colors[Math.floor(this.rand()*t.colors.length)];e&&this.scene.remove(e.mesh);const s=ov(t,n);s.rotation.order="YXZ",s.traverse(l=>{const c=l;c.isMesh&&!c.material.transparent&&(c.castShadow=!0,c.receiveShadow=!0)}),this.scene.add(s);const r=new ot,a=t.length/2-.1;r.setAttribute("position",new Ze([-t.width*.36,.85,a,t.width*.36,.85,a],3));const o=new Bn(r,Ib);return o.visible=this.palette.night,s.add(o),{mesh:s,tail:o,spec:t,s:-9999,lat:0,targetLat:0,speed:t.speed[0]+this.rand()*(t.speed[1]-t.speed[0]),behind:!1,laneTimer:4+this.rand()*8,wobble:0}}laneFree(e,t,n,s){return Math.abs(this.lat-e)<2.2&&Math.abs(this.s-t)<n+Js/2||this.laneT<1&&Math.abs(Rt[this.lane]-e)<1&&Math.abs(this.s-t)<n+Js/2?!1:!this.cars.some(r=>r!==s&&r.s>-9e3&&Math.abs(r.targetLat-e)<1&&Math.abs(r.s-t)<n)}placeCar(e,t){for(let n=0;n<6;n++){const s=Rt[Math.floor(this.rand()*Rt.length)];if(this.laneFree(s,t,28,e)){e.s=t,e.lat=e.targetLat=s,e.behind=!1,e.wobble=0;return}}e.s=-9999}placeInitialTraffic(){for(let t=0;t<this.cars.length;t++)this.cars[t]=this.spawnCar(this.cars[t]),this.cars[t].s=-9999;let e=this.s+80;for(const t of this.cars)this.placeCar(t,e),e+=35+this.rand()*30}activeCars(){const[e,t]=this.stage.traffic;return Math.min(Bu,Math.round(e+(t-e)*Math.min(1,this.s/this.track.trip)))}updateTraffic(e){const t=this.activeCars(),n=this.lat;this.cars.forEach((s,r)=>{const a=s.s-this.s;if(s.s<-9e3||a<-70||a>800){if(r>=t){s.s=-9999,s.mesh.visible=!1;return}const h=this.spawnCar(s);this.cars[r]=h,this.placeCar(h,this.s+280+this.rand()*300);return}s.mesh.visible=!0;let o=s.speed;for(const h of this.cars){if(h===s||h.s<-9e3)continue;const u=h.s-s.s;u>0&&u<22&&Math.abs(h.lat-s.lat)<2.2&&(o=Math.min(o,h.speed*.97))}const l=this.s-s.s;if(l>0&&l<26&&Math.abs(n-s.lat)<2.4&&(o=Math.min(o,this.speed*.96)),s.s+=o*e,s.laneTimer-=e,s.laneTimer<=0){s.laneTimer=5+this.rand()*9;const u=Rt.findIndex(f=>Math.abs(f-s.targetLat)<.5)+(this.rand()<.5?-1:1);u>=0&&u<Rt.length&&this.laneFree(Rt[u],s.s,20,s)&&(s.targetLat=Rt[u])}const c=s.targetLat-s.lat;s.lat+=Math.sign(c)*Math.min(Math.abs(c),1.4*e),s.wobble*=Math.exp(-e*4)})}update(e){if(this.time+=e,this.state==="play"){this.tripTime+=e;const t=this.track;this.phase==="depart"?(this.lat=t.departLat(this.s),this.latVel=(t.departLat(this.s+.5)-t.departLat(this.s-.5))*this.speed,this.s>bi+80&&(this.phase="road",this.lat=this.laneFrom=Rt[3],this.lane=3,this.laneT=1)):this.phase==="arrive"?this.laneT<1?this.updateLane(e):(this.lat=Math.max(this.lat,t.arriveLat(this.s)),this.latVel=(t.arriveLat(this.s+.5)-t.arriveLat(this.s-.5))*this.speed):(this.updateLane(e),this.s>=t.trip&&(this.phase="arrive",this.lane!==3&&(this.laneFrom=this.lat,this.lane=3,this.laneT=0),this.popup(`CHEGADA · ${this.stage.free?"FIM DA VIAGEM":`${this.stage.to[0]}営業所`}`,"gear")));let n=Zs[this.gear];if(this.phase==="depart"&&(n=Math.min(n,9)),this.phase==="arrive"){const s=Math.max(0,t.arriveS-this.s);n=Math.min(n,13,Math.sqrt(2*2.2*s))}for(const s of this.cars){if(s.s<-9e3)continue;const r=Math.abs(s.lat-this.lat)<(Ab+s.spec.width)/2+.2,a=s.s-this.s-(Js+s.spec.length)/2;r&&a>-2&&a<45&&(n=Math.min(n,Math.max(0,s.speed+(a-Rb)*.55)))}this.braking=Math.max(0,this.braking-e),this.speed<n?this.speed=Math.min(n,this.speed+Tb*e):this.speed>n+.3&&(this.speed=Math.max(n,this.speed-Eb*e),this.braking=.25),this.s+=this.speed*e,this.streakTimer>0&&(this.streakTimer-=e,this.streakTimer<=0&&(this.streak=0)),this.checkOvertakes(),this.phase==="arrive"&&(this.s>=t.arriveS-.4||this.speed<.25&&this.s>t.arriveS-3)&&(this.speed=0,this.end())}else this.state==="over"&&(this.speed=Math.max(0,this.speed-6*e),this.s+=this.speed*e,this.braking=.2,this.phase!=="arrive"&&this.updateLane(e));this.shake=Math.max(0,this.shake-e*1.6),this.updateTraffic(e),this.updateTrains(e)}updateTrains(e){const{track:t}=this;for(const n of this.trains){if(!n.active){n.wait-=e;for(const a of n.cars)a.visible=!1;if(n.wait>0)continue;n.active=!0,n.s=n.dir>0?this.s-380:this.s+700}n.s+=n.dir*n.speed*e;const s=n.s-n.dir*n.cars.length*(pa+.4);if(n.dir>0&&s>this.s+650||n.dir<0&&n.s<this.s-120){n.active=!1,n.wait=8+this.rand()*16;continue}const r=Dn+lb[n.track];n.cars.forEach((a,o)=>{const l=n.s-n.dir*(o*(pa+.4)+pa/2);if(a.visible=l>5&&l<t.trip+800&&t.viaductOpen(l),!a.visible)return;t.pos(l,r,a.position,Li+.75);const c=n.dir>0!=!!a.userData.flip;a.rotation.set(Math.atan(t.slopeAt(l))*(c?1:-1),-t.headingAt(l)+(c?Math.PI:0),0)})}}updateLane(e){const t=this.lat;if(this.bounce>0){this.bounce=Math.max(0,this.bounce-e);const n=1-this.bounce/ku;this.lat=Rt[this.lane]+Math.sin(n*Math.PI)*1.1*this.bumpDir}else if(this.laneT<1){this.laneT=Math.min(1,this.laneT+e/wb);const n=this.laneT*this.laneT*(3-2*this.laneT);this.lat=this.laneFrom+(Rt[this.lane]-this.laneFrom)*n}else this.lat=Rt[this.lane];this.latVel=this.latVel*.75+(this.lat-t)/e*.25}checkOvertakes(){for(const e of this.cars){if(e.s<-9e3)continue;const t=e.s-this.s,n=(Js+e.spec.length)/2;if(!e.behind&&t<-n){e.behind=!0,this.streak=this.streakTimer>0?Math.min(5,this.streak+1):1,this.maxStreak=Math.max(this.maxStreak,this.streak),this.streakTimer=Pb;const s=Cb*this.streak;this.earnedOvertakes+=s,this.overtakes++,this.sfx.overtake(),this.popup(`ULTRAPASSAGEM +${Dt(s)}`,this.streak>1?"close":"near")}else e.behind&&t>n&&(e.behind=!1)}}popup(e,t){const n=rt("div",`popup ${t}`,this.hud.popups,e);setTimeout(()=>n.remove(),1300)}showSong(e){this.hud.radio.innerHTML=`<span class="band">FM 82.5</span><span class="note">♪</span><span class="song"><b>${e.title}</b> · ${e.artist}</span><span class="skip">▶▶</span>`,this.hud.radio.classList.add("show"),window.clearTimeout(this.songTimer),this.songTimer=window.setTimeout(()=>this.hud.radio.classList.remove("show"),6e3)}render(e){var u;const{track:t,truck:n,camera:s}=this;t.pos(this.s,this.lat,n.group.position),n.group.rotation.order="YXZ";const r=this.phase==="road"?this.latVel*.02:Math.atan2(this.latVel,Math.max(2,this.speed));n.group.rotation.set(Math.atan(t.slopeAt(this.s)),-t.headingAt(this.s)-r,this.latVel*.008);const a=Math.floor(this.time*6)%3;n.lightMats.forEach((f,d)=>f.color.setScalar(d===a?1:.5));const o=this.retroOn?Math.min(1,240/Math.max(1,this.renderer.domElement.height)):1,l=this.palette.night?1.6:1;n.glowMats.forEach((f,d)=>{f.opacity=d===a?.85:this.palette.night?.5:.3,f.size=.85*o*l}),this.headlight.visible&&(t.pos(this.s+6,this.lat,this.headlight.position,2.6),t.pos(this.s+34,this.lat*.9,this.headlight.target.position,0)),n.brakeMat.color.setScalar(this.braking>0?1:.45),n.brakeGlow.opacity=this.braking>0?.9:0,n.brakeGlow.size=1.3*o;for(const f of this.cars){if(f.s<-9e3){f.mesh.visible=!1;continue}t.pos(f.s,f.lat+f.wobble*.4,f.mesh.position),f.mesh.rotation.set(Math.atan(t.slopeAt(f.s)),-t.headingAt(f.s)+f.wobble*.15,0)}const c=this.state==="title"&&this.screenId==="shop"&&this.workshop!==null;if(c){const f=this.workshop;n.group.parent!==f.scene&&f.scene.add(n.group),n.group.position.set(0,0,0),n.group.rotation.set(0,0,0),f.update(this.time)}else n.group.parent!==this.scene&&this.scene.add(n.group);if(c){const f=rr.SHOP_VIEW[this.shopSlot]+Math.sin(this.time*.35)*.18;this.shopAngle+=(f-this.shopAngle)*Math.min(1,e*2.2);const d=this.shopAngle,x=s.aspect<1,g=Math.abs(Math.sin(d)),m=x?17+g*6:15+g*2,p=x?58:50;s.position.set(Math.sin(d)*m*.8,x?7:4.6,Math.cos(d)*m),this.v1.set(0,x?-2.2:1.3,0),x||(this.v2.subVectors(this.v1,s.position).cross(s.up).normalize(),this.v1.addScaledVector(this.v2,m*.4)),s.lookAt(this.v1);const b=Math.max(.5,m-8);(Math.abs(s.fov-p)>.05||s.near!==b)&&(s.fov=p,s.near=b,s.updateProjectionMatrix())}else if(this.state==="title"){s.near!==.5&&(s.near=.5,s.updateProjectionMatrix());const f=Math.sin(this.time*.25)*1.1,d=s.aspect<1?19:14;t.pos(this.s-Math.cos(f)*d,this.lat+Math.sin(f)*7.5,s.position,4.2);const x=n.group.position;s.lookAt(x.x,x.y+3.2,x.z)}else{this.camLat+=(this.lat*(this.phase==="road"?.75:1)-this.camLat)*Math.min(1,e*3),this.camBlend=Math.min(1,this.camBlend+e/.7);const f=this.cameraPose(this.camMode,this.camPose);if(this.camBlend<1){const d=this.cameraPose(this.camPrev,this.camPose2),x=this.camBlend*this.camBlend*(3-2*this.camBlend);f.pos.lerpVectors(d.pos,f.pos,x),f.look.lerpVectors(d.look,f.look,x),f.fov=d.fov+(f.fov-d.fov)*x}if(s.position.copy(f.pos),this.shake>0){const d=this.shake*.5;s.position.x+=(this.rand()-.5)*d,s.position.y+=(this.rand()-.5)*d}s.lookAt(f.look),Math.abs(s.fov-f.fov)>.05&&(s.fov=f.fov,s.updateProjectionMatrix())}(u=this.sky)==null||u.position.set(s.position.x,s.position.y-20,s.position.z),t.pos(this.s+28,this.lat,this.v1),this.sun.target.position.copy(this.v1),this.sun.position.copy(this.v1).add(this.sunOffset);for(const f of this.chunks)f.group.visible=f.s1>this.s-60&&f.s0<this.s+560;X1(this.time);const h=c?this.workshop.scene:this.scene;this.retroOn?this.retro.render(this.renderer,h,s):this.renderer.render(h,s),this.updateHud(),this.state==="play"&&this.sfx.updateEngine(this.speed/Zs[2])}cameraPose(e,t){const{track:n}=this,s=this.s,r=this.camera.aspect<1,a=this.speed/Zs[2]*4,o=this.state==="title"?0:this.shedFactor();switch(cs[e].id){case"far":n.pos(s-30+o*12,this.camLat*(.8+o*.2),t.pos,14-o*9.5),n.pos(s+45,this.camLat*.6,t.look,1.5),t.fov=(r?70:52)+a;break;case"aerial":{n.pos(s-14,this.lat*.5,t.pos,46),n.pos(s+16,this.lat*.6,t.look,0),t.fov=r?64:46;break}case"side":{const l=this.lat>0?-1:1;n.pos(s+2,l*12.5,t.pos,3.4),n.pos(s+.5,this.lat,t.look,2.6),t.fov=r?80:58;break}case"front":{n.pos(s+17,this.lat+3.2,t.pos,2.2),n.pos(s-1,this.lat,t.look,2.4),t.fov=r?74:52;break}case"orbit":{const l=this.time*.22,c=r?19:16;n.pos(s+Math.cos(l)*c,this.lat+Math.sin(l)*c,t.pos,5.5+Math.sin(l*.7)*2),n.pos(s,this.lat,t.look,2.4),t.fov=r?70:52;break}case"cab":n.pos(s+6.1,this.lat+.4,t.pos,2.7),n.pos(s+40,this.lat*.9+.4,t.look,2),t.fov=(r?80:62)+a;break;default:n.pos(s-17+o*3,this.camLat,t.pos,8.2-o*3.8),n.pos(s+34,this.camLat*.8,t.look,1.6),t.fov=(r?72:54)+a}return t}shedFactor(){const e=Math.min(1,Math.max(0,(bi+38-this.s)/12)),t=Math.min(1,Math.max(0,(this.s-(this.track.arriveS-34))/14));return Math.max(e,t)}cycleCamera(){if(this.state==="play"){this.camPrev=this.camMode,this.camMode=(this.camMode+1)%cs.length,this.camBlend=cs[this.camMode].id==="cab"||cs[this.camPrev].id==="cab"?1:0;try{localStorage.setItem("dekotora-cam",String(this.camMode))}catch{}this.popup(`CÂMERA: ${cs[this.camMode].label}`,"gear")}}updateHud(){const e=Math.round(this.speed*3.6),t=this.track.trip,n=Math.max(0,(t-this.s)/t*this.stage.km),s=this.earnings(),r=`${s}|${e}|${n.toFixed(1)}|${this.streak}`;if(r===this.lastHud)return;this.lastHud=r,this.hud.money.textContent=Dt(s),this.hud.speed.textContent=String(e),this.needle.setAttribute("transform",`rotate(${Hf+Math.min(e,wa)/wa*Wf} 60 60)`),this.hud.km.innerHTML=`<span class="jp">${this.stage.to[0]}</span><span class="en">${this.stage.to[1]}</span><b>${n.toFixed(1)}<small> km</small></b>`;const a=`${(this.mode==="free"?Math.min(1,this.s/t):eb(this.stageIdx,this.s/t))*100}%`;this.hud.marker.style.left=a,this.routeFill.style.width=a,this.streak>1?(this.hud.streak.classList.add("show"),this.hud.streak.innerHTML=`<span class="jp">連続</span> SEQUÊNCIA <b>×${this.streak}</b>`):this.hud.streak.classList.remove("show")}};ee(rr,"SHOP_VIEW",{paint:2.45,side:1.75,rear:.55,lamps:.95,andon:.25,chrome:2.75});let Xl=rr;"serviceWorker"in navigator&&navigator.serviceWorker.register("./app-sw.js").catch(()=>{});const Xf=document.getElementById("game-root"),Es=document.createElement("div");Es.className="loading";Es.textContent="CARREGANDO…";Xf.appendChild(Es);const Lb=(i,e)=>{Es.textContent=`CARREGANDO… ${Math.round(i/e*100)}%`};tv(Lb).then(()=>{Es.remove(),new Xl(Xf)}).catch(i=>{Es.textContent="Erro ao carregar. Recarregue a página.",console.error(i)});
