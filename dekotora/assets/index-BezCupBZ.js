var Au=Object.defineProperty;var Ru=(n,e,t)=>e in n?Au(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var te=(n,e,t)=>Ru(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();let _a=null;const cd=new Set,mc=()=>cd.forEach(n=>n());window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),_a=n,mc()});window.addEventListener("appinstalled",()=>{_a=null,mc()});function Cu(){return matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0}function Pu(){return/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function Iu(){return _a!==null}async function Lu(){const n=_a;if(!n)return!1;_a=null,await n.prompt();const{outcome:e}=await n.userChoice;return mc(),e==="accepted"}function Du(n){cd.add(n)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xc="181",Nu=0,Qc=1,Uu=2,gc=1,Fu=2,ti=3,oi=0,Bt=1,dn=2,ai=0,ys=1,In=2,eh=3,th=4,ku=5,Gi=100,Ou=101,Bu=102,zu=103,Vu=104,Gu=200,Hu=201,Wu=202,Xu=203,xl=204,gl=205,$u=206,qu=207,Yu=208,ju=209,Ku=210,Zu=211,Ju=212,Qu=213,e0=214,bl=0,_l=1,vl=2,Es=3,Ml=4,yl=5,Sl=6,Tl=7,Zr=0,t0=1,n0=2,Ri=0,i0=1,s0=2,a0=3,r0=4,o0=5,l0=6,c0=7,nh="attached",h0="detached",hd=300,ws=301,As=302,El=303,wl=304,Jr=306,li=1e3,Hn=1001,Fr=1002,Ct=1003,fd=1004,Ei=1005,jt=1006,Ar=1007,ii=1008,Dn=1009,dd=1010,ud=1011,va=1012,bc=1013,qi=1014,Pn=1015,ji=1016,_c=1017,vc=1018,Ma=1020,pd=35902,md=35899,xd=1021,gd=1022,un=1023,ya=1026,Sa=1027,Mc=1028,yc=1029,Sc=1030,Tc=1031,Ec=1033,Rr=33776,Cr=33777,Pr=33778,Ir=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37808,Ul=37809,Fl=37810,kl=37811,Ol=37812,Bl=37813,zl=37814,Vl=37815,Gl=37816,Hl=37817,Wl=37818,Xl=37819,$l=37820,ql=37821,Yl=36492,jl=36494,Kl=36495,Zl=36283,Jl=36284,Ql=36285,ec=36286,Ta=2300,Ea=2301,mo=2302,ih=2400,sh=2401,ah=2402,f0=2500,d0=0,bd=1,tc=2,u0=3200,p0=3201,Qr=0,m0=1,Ti="",zt="srgb",Kt="srgb-linear",kr="linear",bt="srgb",Ji=7680,rh=519,x0=512,g0=513,b0=514,_d=515,_0=516,v0=517,M0=518,y0=519,nc=35044,oh="300 es",Wn=2e3,Or=2001;function vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S0(){const n=wa("canvas");return n.style.display="block",n}const lh={};function Br(...n){const e="THREE."+n.shift();console.log(e,...n)}function ke(...n){const e="THREE."+n.shift();console.warn(e,...n)}function Qe(...n){const e="THREE."+n.shift();console.error(e,...n)}function Aa(...n){const e=n.join(" ");e in lh||(lh[e]=!0,ke(...n))}function T0(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}class Fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ch=1234567;const da=Math.PI/180,Rs=180/Math.PI;function Ln(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function wc(n,e){return(n%e+e)%e}function E0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function w0(n,e,t){return n!==e?(t-n)/(e-n):0}function ua(n,e,t){return(1-t)*n+t*e}function A0(n,e,t,i){return ua(n,e,1-Math.exp(-t*i))}function R0(n,e=1){return e-Math.abs(wc(n,e*2)-e)}function C0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function P0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function I0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function L0(n,e){return n+Math.random()*(e-n)}function D0(n){return n*(.5-Math.random())}function N0(n){n!==void 0&&(ch=n);let e=ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U0(n){return n*da}function F0(n){return n*Rs}function k0(n){return(n&n-1)===0&&n!==0}function O0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function B0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function z0(n,e,t,i,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),h=r((e+i)/2),f=a((e-i)/2),d=r((e-i)/2),u=a((i-e)/2),g=r((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*u,o*c);break;case"YXY":n.set(l*u,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*u,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const V0={DEG2RAD:da,RAD2DEG:Rs,generateUUID:Ln,clamp:et,euclideanModulo:wc,mapLinear:E0,inverseLerp:w0,lerp:ua,damp:A0,pingpong:R0,smoothstep:C0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:D0,seededRandom:N0,degToRad:U0,radToDeg:F0,isPowerOfTwo:k0,ceilPowerOfTwo:O0,floorPowerOfTwo:B0,setQuaternionFromProperEuler:z0,normalize:dt,denormalize:Cn};class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=a[r+0],u=a[r+1],g=a[r+2],b=a[r+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o>=1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=b;return}if(f!==b||l!==d||c!==u||h!==g){let x=l*d+c*u+h*g+f*b;x<0&&(d=-d,u=-u,g=-g,b=-b,x=-x);let m=1-o;if(x<.9995){const v=Math.acos(x),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+b*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+b*o;const v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=a[r],d=a[r+1],u=a[r+2],g=a[r+3];return e[t]=o*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-o*u,e[t+2]=c*g+h*u+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(a/2),d=l(i/2),u=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(a-c)*u,this._z=(r-s)*u}else if(i>o&&i>f){const u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(a+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-i-f);this._w=(a-c)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-i-o);this._w=(r-s)/u,this._x=(a+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),h=2*(o*t-a*s),f=2*(a*i-r*t);return this.x=t+l*c+r*f-o*h,this.y=i+l*h+o*c-a*f,this.z=s+l*f+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xo.copy(this).projectOnVector(e),this.sub(xo)}reflect(e){return this.sub(xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xo=new D,hh=new hi;class Ze{constructor(e,t,i,s,a,r,o,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],b=s[0],x=s[3],m=s[6],v=s[1],y=s[4],A=s[7],T=s[2],E=s[5],C=s[8];return a[0]=r*b+o*v+l*T,a[3]=r*x+o*y+l*E,a[6]=r*m+o*A+l*C,a[1]=c*b+h*v+f*T,a[4]=c*x+h*y+f*E,a[7]=c*m+h*A+f*C,a[2]=d*b+u*v+g*T,a[5]=d*x+u*y+g*E,a[8]=d*m+u*A+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*r-o*c,d=o*l-h*a,u=c*a-r*l,g=t*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=f*b,e[1]=(s*c-h*i)*b,e[2]=(o*i-s*r)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*a-o*t)*b,e[6]=u*b,e[7]=(i*l-c*t)*b,e[8]=(r*t-i*a)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(go.makeScale(e,t)),this}rotate(e){return this.premultiply(go.makeRotation(-e)),this}translate(e,t){return this.premultiply(go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const go=new Ze,fh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){const n={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===bt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===bt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Aa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Aa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kt]:{primaries:e,whitePoint:i,transfer:kr,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}const st=G0();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qi;class H0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qi===void 0&&(Qi=wa("canvas")),Qi.width=e.width,Qi.height=e.height;const s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ri(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ri(t[i]/255)*255):t[i]=ri(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let W0=0;class Ac{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(bo(s[r].image)):a.push(bo(s[r]))}else a=bo(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function bo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?H0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let X0=0;const _o=new D;class Nt extends Fs{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,i=Hn,s=Hn,a=jt,r=ii,o=un,l=Dn,c=Nt.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ln(),this.name="",this.source=new Ac(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_o).x}get height(){return this.source.getSize(_o).y}get depth(){return this.source.getSize(_o).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=hd;Nt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,s=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],b=l[2],x=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+x)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,A=(u+1)/2,T=(m+1)/2,E=(h+d)/4,C=(f+b)/4,I=(g+x)/4;return y>A&&y>T?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=E/i,a=C/i):A>T?A<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(A),i=E/s,a=I/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=C/a,s=I/a),this.set(i,s,a,t),this}let v=Math.sqrt((x-g)*(x-g)+(f-b)*(f-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(x-g)/v,this.y=(f-b)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $0 extends Fs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const s={width:e,height:t,depth:i.depth},a=new Nt(s);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ac(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends $0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Rc extends Nt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class q0 extends Nt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,En):En.fromBufferAttribute(a,r),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Ga.subVectors(this.max,Hs),es.subVectors(e.a,Hs),ts.subVectors(e.b,Hs),ns.subVectors(e.c,Hs),ui.subVectors(ts,es),pi.subVectors(ns,ts),Di.subVectors(es,ns);let t=[0,-ui.z,ui.y,0,-pi.z,pi.y,0,-Di.z,Di.y,ui.z,0,-ui.x,pi.z,0,-pi.x,Di.z,0,-Di.x,-ui.y,ui.x,0,-pi.y,pi.x,0,-Di.y,Di.x,0];return!vo(t,es,ts,ns,Ga)||(t=[1,0,0,0,1,0,0,0,1],!vo(t,es,ts,ns,Ga))?!1:(Ha.crossVectors(ui,pi),t=[Ha.x,Ha.y,Ha.z],vo(t,es,ts,ns,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new D,new D,new D,new D,new D,new D,new D,new D],En=new D,Va=new fi,es=new D,ts=new D,ns=new D,ui=new D,pi=new D,Di=new D,Hs=new D,Ga=new D,Ha=new D,Ni=new D;function vo(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Ni.fromArray(n,a);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=i.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Y0=new fi,Ws=new D,Mo=new D;class $n{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Y0.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);const t=Ws.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ws,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Mo)),this.expandByPoint(Ws.copy(e.center).sub(Mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const jn=new D,yo=new D,Wa=new D,mi=new D,So=new D,Xa=new D,To=new D;class eo{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yo.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(yo);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Wa),o=mi.dot(this.direction),l=-mi.dot(Wa),c=mi.lengthSq(),h=Math.abs(1-r*r);let f,d,u,g;if(h>0)if(f=r*l-o,d=r*o-l,g=a*h,f>=0)if(d>=-g)if(d<=g){const b=1/h;f*=b,d*=b,u=f*(f+r*d+2*o)+d*(r*f+d+2*l)+c}else d=a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d=-a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-l),a),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-a,-l),a),u=d*(d+2*l)+c):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-l),a),u=-f*f+d*(d+2*l)+c);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yo).addScaledVector(Wa,d),u}intersectSphere(e,t){jn.subVectors(e.center,this.origin);const i=jn.dot(this.direction),s=jn.dot(jn)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,i,s,a){So.subVectors(t,e),Xa.subVectors(i,e),To.crossVectors(So,Xa);let r=this.direction.dot(To),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;mi.subVectors(this.origin,e);const l=o*this.direction.dot(Xa.crossVectors(mi,Xa));if(l<0)return null;const c=o*this.direction.dot(So.cross(mi));if(c<0||l+c>r)return null;const h=-o*mi.dot(To);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,i,s,a,r,o,l,c,h,f,d,u,g,b,x){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,h,f,d,u,g,b,x)}set(e,t,i,s,a,r,o,l,c,h,f,d,u,g,b,x){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=b,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),a=1/is.setFromMatrixColumn(e,1).length(),r=1/is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const d=r*h,u=r*f,g=o*h,b=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+u*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,u=l*f,g=c*h,b=c*f;t[0]=d+b*o,t[4]=g*o-u,t[8]=r*c,t[1]=r*f,t[5]=r*h,t[9]=-o,t[2]=u*o-g,t[6]=b+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,u=l*f,g=c*h,b=c*f;t[0]=d-b*o,t[4]=-r*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*h,t[9]=b-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,u=r*f,g=o*h,b=o*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+b,t[1]=l*f,t[5]=b*c+d,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,u=r*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-d*f,t[8]=g*f+u,t[1]=f,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-b*f}else if(e.order==="XZY"){const d=r*l,u=r*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+b,t[5]=r*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j0,e,K0)}lookAt(e,t,i){const s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),xi.crossVectors(i,on),xi.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),xi.crossVectors(i,on)),xi.normalize(),$a.crossVectors(on,xi),s[0]=xi.x,s[4]=$a.x,s[8]=on.x,s[1]=xi.y,s[5]=$a.y,s[9]=on.y,s[2]=xi.z,s[6]=$a.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],b=i[6],x=i[10],m=i[14],v=i[3],y=i[7],A=i[11],T=i[15],E=s[0],C=s[4],I=s[8],S=s[12],M=s[1],P=s[5],k=s[9],G=s[13],K=s[2],L=s[6],z=s[10],ne=s[14],$=s[3],fe=s[7],le=s[11],Ee=s[15];return a[0]=r*E+o*M+l*K+c*$,a[4]=r*C+o*P+l*L+c*fe,a[8]=r*I+o*k+l*z+c*le,a[12]=r*S+o*G+l*ne+c*Ee,a[1]=h*E+f*M+d*K+u*$,a[5]=h*C+f*P+d*L+u*fe,a[9]=h*I+f*k+d*z+u*le,a[13]=h*S+f*G+d*ne+u*Ee,a[2]=g*E+b*M+x*K+m*$,a[6]=g*C+b*P+x*L+m*fe,a[10]=g*I+b*k+x*z+m*le,a[14]=g*S+b*G+x*ne+m*Ee,a[3]=v*E+y*M+A*K+T*$,a[7]=v*C+y*P+A*L+T*fe,a[11]=v*I+y*k+A*z+T*le,a[15]=v*S+y*G+A*ne+T*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],b=e[7],x=e[11],m=e[15];return g*(+a*l*f-s*c*f-a*o*d+i*c*d+s*o*u-i*l*u)+b*(+t*l*u-t*c*d+a*r*d-s*r*u+s*c*h-a*l*h)+x*(+t*c*f-t*o*u-a*r*f+i*r*u+a*o*h-i*c*h)+m*(-s*o*h-t*l*f+t*o*d+s*r*f-i*r*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],b=e[13],x=e[14],m=e[15],v=f*x*c-b*d*c+b*l*u-o*x*u-f*l*m+o*d*m,y=g*d*c-h*x*c-g*l*u+r*x*u+h*l*m-r*d*m,A=h*b*c-g*f*c+g*o*u-r*b*u-h*o*m+r*f*m,T=g*f*l-h*b*l-g*o*d+r*b*d+h*o*x-r*f*x,E=t*v+i*y+s*A+a*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=v*C,e[1]=(b*d*a-f*x*a-b*s*u+i*x*u+f*s*m-i*d*m)*C,e[2]=(o*x*a-b*l*a+b*s*c-i*x*c-o*s*m+i*l*m)*C,e[3]=(f*l*a-o*d*a-f*s*c+i*d*c+o*s*u-i*l*u)*C,e[4]=y*C,e[5]=(h*x*a-g*d*a+g*s*u-t*x*u-h*s*m+t*d*m)*C,e[6]=(g*l*a-r*x*a-g*s*c+t*x*c+r*s*m-t*l*m)*C,e[7]=(r*d*a-h*l*a+h*s*c-t*d*c-r*s*u+t*l*u)*C,e[8]=A*C,e[9]=(g*f*a-h*b*a-g*i*u+t*b*u+h*i*m-t*f*m)*C,e[10]=(r*b*a-g*o*a+g*i*c-t*b*c-r*i*m+t*o*m)*C,e[11]=(h*o*a-r*f*a-h*i*c+t*f*c+r*i*u-t*o*u)*C,e[12]=T*C,e[13]=(h*b*s-g*f*s+g*i*d-t*b*d-h*i*x+t*f*x)*C,e[14]=(g*o*s-r*b*s-g*i*l+t*b*l+r*i*x-t*o*x)*C,e[15]=(r*f*s-h*o*s+h*i*l-t*f*l-r*i*d+t*o*d)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,f=o+o,d=a*c,u=a*h,g=a*f,b=r*h,x=r*f,m=o*f,v=l*c,y=l*h,A=l*f,T=i.x,E=i.y,C=i.z;return s[0]=(1-(b+m))*T,s[1]=(u+A)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(u-A)*E,s[5]=(1-(d+m))*E,s[6]=(x+v)*E,s[7]=0,s[8]=(g+y)*C,s[9]=(x-v)*C,s[10]=(1-(d+b))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=is.set(s[0],s[1],s[2]).length();const r=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],wn.copy(this);const c=1/a,h=1/r,f=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,t.setFromRotationMatrix(wn),i.x=a,i.y=r,i.z=o,this}makePerspective(e,t,i,s,a,r,o=Wn,l=!1){const c=this.elements,h=2*a/(t-e),f=2*a/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s);let g,b;if(l)g=a/(r-a),b=r*a/(r-a);else if(o===Wn)g=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===Or)g=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Wn,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),u=-(i+s)/(i-s);let g,b;if(l)g=1/(r-a),b=r/(r-a);else if(o===Wn)g=-2/(r-a),b=-(r+a)/(r-a);else if(o===Or)g=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const is=new D,wn=new qe,j0=new D(0,0,0),K0=new D(1,1,1),xi=new D,$a=new D,on=new D,uh=new qe,ph=new hi;class gn{constructor(e=0,t=0,i=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Md{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Z0=0;const mh=new D,ss=new hi,Kn=new qe,qa=new D,Xs=new D,J0=new D,Q0=new hi,xh=new D(1,0,0),gh=new D(0,1,0),bh=new D(0,0,1),_h={type:"added"},ep={type:"removed"},as={type:"childadded",child:null},Eo={type:"childremoved",child:null};class Mt extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new D,t=new gn,i=new hi,s=new D(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qa.copy(e):qa.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Xs,qa,this.up):Kn.lookAt(qa,Xs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Kn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),as.child=e,this.dispatchEvent(as),as.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,J0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),f=r(e.shapes),d=r(e.skeletons),u=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Mt.DEFAULT_UP=new D(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new D,Zn=new D,wo=new D,Jn=new D,rs=new D,os=new D,vh=new D,Ao=new D,Ro=new D,Co=new D,Po=new lt,Io=new lt,Lo=new lt;class Sn{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),An.subVectors(e,t),s.cross(An);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){An.subVectors(s,t),Zn.subVectors(i,t),wo.subVectors(e,t);const r=An.dot(An),o=An.dot(Zn),l=An.dot(wo),c=Zn.dot(Zn),h=Zn.dot(wo),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const d=1/f,u=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Jn.x),l.addScaledVector(r,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Po.setScalar(0),Io.setScalar(0),Lo.setScalar(0),Po.fromBufferAttribute(e,t),Io.fromBufferAttribute(e,i),Lo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Po,a.x),r.addScaledVector(Io,a.y),r.addScaledVector(Lo,a.z),r}static isFrontFacing(e,t,i,s){return An.subVectors(i,t),Zn.subVectors(e,t),An.cross(Zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Sn.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;rs.subVectors(s,i),os.subVectors(a,i),Ao.subVectors(e,i);const l=rs.dot(Ao),c=os.dot(Ao);if(l<=0&&c<=0)return t.copy(i);Ro.subVectors(e,s);const h=rs.dot(Ro),f=os.dot(Ro);if(h>=0&&f<=h)return t.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector(rs,r);Co.subVectors(e,a);const u=rs.dot(Co),g=os.dot(Co);if(g>=0&&u<=g)return t.copy(a);const b=u*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(os,o);const x=h*g-u*f;if(x<=0&&f-h>=0&&u-g>=0)return vh.subVectors(a,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(vh,o);const m=1/(x+b+d);return r=b*m,o=d*m,t.copy(i).addScaledVector(rs,r).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function Do(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=wc(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Do(r,a,e+1/3),this.g=Do(r,a,e),this.b=Do(r,a,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(a){a!==void 0&&parseFloat(a)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const i=yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return st.workingToColorSpace(Xt.copy(this),e),Math.round(et(Xt.r*255,0,255))*65536+Math.round(et(Xt.g*255,0,255))*256+Math.round(et(Xt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Xt.copy(this),t);const i=Xt.r,s=Xt.g,a=Xt.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case i:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-i)/f+2;break;case a:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=zt){st.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,i=Xt.g,s=Xt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ya);const i=ua(gi.h,Ya.h,t),s=ua(gi.s,Ya.s,t),a=ua(gi.l,Ya.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new xe;xe.NAMES=yd;let tp=0;class xn extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=ys,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=gl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xl&&(i.blendSrc=this.blendSrc),this.blendDst!==gl&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vt extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Zr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const It=new D,ja=new He;let np=0;class St{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),a=dt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}}class Sd extends St{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Td extends St{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ke extends St{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ip=0;const _n=new qe,No=new Mt,ls=new D,ln=new fi,$s=new fi,kt=new D;class rt extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?Td:Sd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ze().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return No.lookAt(e),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ke(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];ln.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(ln.min,$s.min),ln.expandByPoint(kt),kt.addVectors(ln.max,$s.max),ln.expandByPoint(kt)):(ln.expandByPoint($s.min),ln.expandByPoint($s.max))}ln.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)kt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(kt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kt.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(e,c),kt.add(ls)),s=Math.max(s,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new D,l[I]=new D;const c=new D,h=new D,f=new D,d=new He,u=new He,g=new He,b=new D,x=new D;function m(I,S,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,M),d.fromBufferAttribute(a,I),u.fromBufferAttribute(a,S),g.fromBufferAttribute(a,M),h.sub(c),f.sub(c),u.sub(d),g.sub(d);const P=1/(u.x*g.y-g.x*u.y);isFinite(P)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(P),x.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(b),o[S].add(b),o[M].add(b),l[I].add(x),l[S].add(x),l[M].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,S=v.length;I<S;++I){const M=v[I],P=M.start,k=M.count;for(let G=P,K=P+k;G<K;G+=3)m(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const y=new D,A=new D,T=new D,E=new D;function C(I){T.fromBufferAttribute(s,I),E.copy(T);const S=o[I];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),A.crossVectors(E,S);const P=A.dot(l[I])<0?-1:1;r.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,S=v.length;I<S;++I){const M=v[I],P=M.start,k=M.count;for(let G=P,K=P+k;G<K;G+=3)C(e.getX(G+0)),C(e.getX(G+1)),C(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){const g=e.getX(d+0),b=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,b),r.fromBufferAttribute(t,x),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let u=0,g=0;for(let b=0,x=l.length;b<x;b++){o.isInterleavedBufferAttribute?u=l[b]*o.data.stride+o.offset:u=l[b]*h;for(let m=0;m<h;m++)d[g++]=c[u++]}return new St(d,h,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=e(d,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],f=a[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mh=new qe,Ui=new eo,Ka=new $n,yh=new D,Za=new D,Ja=new D,Qa=new D,Uo=new D,er=new D,Sh=new D,tr=new D;class Oe extends Mt{constructor(e=new rt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){er.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],f=a[l];h!==0&&(Uo.fromBufferAttribute(f,e),r?er.addScaledVector(Uo,h):er.addScaledVector(Uo.sub(t),h))}t.add(er)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(a),Ui.copy(e.ray).recast(e.near),!(Ka.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Ka,yh)===null||Ui.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(Mh.copy(a).invert(),Ui.copy(e.ray).applyMatrix4(Mh),!(i.boundingBox!==null&&Ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,b=d.length;g<b;g++){const x=d[g],m=r[x.materialIndex],v=Math.max(x.start,u.start),y=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let A=v,T=y;A<T;A+=3){const E=o.getX(A),C=o.getX(A+1),I=o.getX(A+2);s=nr(this,m,e,i,c,h,f,E,C,I),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let x=g,m=b;x<m;x+=3){const v=o.getX(x),y=o.getX(x+1),A=o.getX(x+2);s=nr(this,r,e,i,c,h,f,v,y,A),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,b=d.length;g<b;g++){const x=d[g],m=r[x.materialIndex],v=Math.max(x.start,u.start),y=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let A=v,T=y;A<T;A+=3){const E=A,C=A+1,I=A+2;s=nr(this,m,e,i,c,h,f,E,C,I),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let x=g,m=b;x<m;x+=3){const v=x,y=x+1,A=x+2;s=nr(this,r,e,i,c,h,f,v,y,A),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function sp(n,e,t,i,s,a,r,o){let l;if(e.side===Bt?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===oi,o),l===null)return null;tr.copy(o),tr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(tr);return c<t.near||c>t.far?null:{distance:c,point:tr.clone(),object:n}}function nr(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,Za),n.getVertexPosition(l,Ja),n.getVertexPosition(c,Qa);const h=sp(n,e,t,i,Za,Ja,Qa,Sh);if(h){const f=new D;Sn.getBarycoord(Sh,Za,Ja,Qa,f),s&&(h.uv=Sn.getInterpolatedAttribute(s,o,l,c,f,new He)),a&&(h.uv1=Sn.getInterpolatedAttribute(a,o,l,c,f,new He)),r&&(h.normal=Sn.getInterpolatedAttribute(r,o,l,c,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};Sn.getNormal(Za,Ja,Qa,d.normal),h.face=d,h.barycoord=f}return h}class di extends rt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],f=[];let d=0,u=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function g(b,x,m,v,y,A,T,E,C,I,S){const M=A/C,P=T/I,k=A/2,G=T/2,K=E/2,L=C+1,z=I+1;let ne=0,$=0;const fe=new D;for(let le=0;le<z;le++){const Ee=le*P-G;for(let Xe=0;Xe<L;Xe++){const Ye=Xe*M-k;fe[b]=Ye*v,fe[x]=Ee*y,fe[m]=K,c.push(fe.x,fe.y,fe.z),fe[b]=0,fe[x]=0,fe[m]=E>0?1:-1,h.push(fe.x,fe.y,fe.z),f.push(Xe/C),f.push(1-le/I),ne+=1}}for(let le=0;le<I;le++)for(let Ee=0;Ee<C;Ee++){const Xe=d+Ee+L*le,Ye=d+Ee+L*(le+1),ct=d+(Ee+1)+L*(le+1),ot=d+(Ee+1)+L*le;l.push(Xe,Ye,ot),l.push(Ye,ct,ot),$+=6}o.addGroup(u,$,S),u+=$,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Cs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){const e={};for(let t=0;t<n.length;t++){const i=Cs(n[t]);for(const s in i)e[s]=i[s]}return e}function ap(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ed(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const wd={clone:Cs,merge:Qt};var rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ad extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new D,Th=new He,Eh=new He;class qt extends Ad{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Eh),t.subVectors(Eh,Th)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(da*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cs=-90,hs=1;class lp extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qt(cs,hs,e,t);s.layers=this.layers,this.add(s);const a=new qt(cs,hs,e,t);a.layers=this.layers,this.add(a);const r=new qt(cs,hs,e,t);r.layers=this.layers,this.add(r);const o=new qt(cs,hs,e,t);o.layers=this.layers,this.add(o);const l=new qt(cs,hs,e,t);l.layers=this.layers,this.add(l);const c=new qt(cs,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Rd extends Nt{constructor(e=[],t=ws,i,s,a,r,o,l,c,h){super(e,t,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cp extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Rd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),a=new Nn({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:ai});a.uniforms.tEquirect.value=t;const r=new Oe(s,a),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=jt),new lp(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class pn extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hp={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const b of e.hand.values()){const x=t.getJointPose(b,i),m=this._getHandJoint(c,b);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class to{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=i}clone(){return new to(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ra extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new D;class Ca{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Cn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),a=dt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ic extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let fs;const qs=new D,ds=new D,us=new D,ps=new He,Ys=new He,Pd=new qe,ir=new D,js=new D,sr=new D,wh=new He,ko=new He,Ah=new He;class Rh extends Mt{constructor(e=new ic){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cd(t,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Ca(i,3,0,!1)),fs.setAttribute("uv",new Ca(i,2,3,!1))}this.geometry=fs,this.material=e,this.center=new He(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Pd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-us.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;ar(ir.set(-.5,-.5,0),us,r,ds,s,a),ar(js.set(.5,-.5,0),us,r,ds,s,a),ar(sr.set(.5,.5,0),us,r,ds,s,a),wh.set(0,0),ko.set(1,0),Ah.set(1,1);let o=e.ray.intersectTriangle(ir,js,sr,!1,qs);if(o===null&&(ar(js.set(-.5,.5,0),us,r,ds,s,a),ko.set(0,1),o=e.ray.intersectTriangle(ir,sr,js,!1,qs),o===null))return;const l=e.ray.origin.distanceTo(qs);l<e.near||l>e.far||t.push({distance:l,point:qs.clone(),uv:Sn.getInterpolation(qs,ir,js,sr,wh,ko,Ah,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ar(n,e,t,i,s,a){ps.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ys.x=a*ps.x-s*ps.y,Ys.y=s*ps.x+a*ps.y):Ys.copy(ps),n.copy(e),n.x+=Ys.x,n.y+=Ys.y,n.applyMatrix4(Pd)}const Ch=new D,Ph=new lt,Ih=new lt,fp=new D,Lh=new qe,rr=new D,Oo=new $n,Dh=new qe,Bo=new eo;class dp extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,rr),this.boundingBox.expandByPoint(rr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,rr),this.boundingSphere.expandByPoint(rr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(s),e.ray.intersectsSphere(Oo)!==!1&&(Dh.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(Dh),!(this.boundingBox!==null&&Bo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===h0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;Ph.fromBufferAttribute(s.attributes.skinIndex,e),Ih.fromBufferAttribute(s.attributes.skinWeight,e),Ch.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=Ih.getComponent(a);if(r!==0){const o=Ph.getComponent(a);Lh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(fp.copy(Ch).applyMatrix4(Lh),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Id extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Cc extends Nt{constructor(e=null,t=1,i=1,s,a,r,o,l,c=Ct,h=Ct,f,d){super(null,r,o,l,c,h,s,a,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nh=new qe,up=new qe;class Pc{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new qe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:up;Nh.multiplyMatrices(o,t[a]),Nh.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Pc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Cc(t,e,e,un,Pn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const a=e.bones[i];let r=t[a];r===void 0&&(ke("Skeleton: No bone found with UUID:",a),r=new Id),this.bones.push(r),this.boneInverses.push(new qe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class sc extends St{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new qe,Uh=new qe,or=[],Fh=new fi,pp=new qe,Ks=new Oe,Zs=new $n;class Lr extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),Fh.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Fh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),Zs.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(i),e.ray.intersectsSphere(Zs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ms),Uh.multiplyMatrices(i,ms),Ks.matrixWorld=Uh,Ks.raycast(e,or);for(let r=0,o=or.length;r<o;r++){const l=or[r];l.instanceId=a,l.object=this,t.push(l)}or.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(s*this.count),s,this.count,Mc,Pn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zo=new D,mp=new D,xp=new Ze;class Si{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=zo.subVectors(i,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(zo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xp.getNormalMatrix(e),s=this.coplanarPoint(zo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new $n,gp=new He(.5,.5),lr=new D;class Ic{constructor(e=new Si,t=new Si,i=new Si,s=new Si,a=new Si,r=new Si){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],f=a[5],d=a[6],u=a[7],g=a[8],b=a[9],x=a[10],m=a[11],v=a[12],y=a[13],A=a[14],T=a[15];if(s[0].setComponents(c-r,u-h,m-g,T-v).normalize(),s[1].setComponents(c+r,u+h,m+g,T+v).normalize(),s[2].setComponents(c+o,u+f,m+b,T+y).normalize(),s[3].setComponents(c-o,u-f,m-b,T-y).normalize(),i)s[4].setComponents(l,d,x,A).normalize(),s[5].setComponents(c-l,u-d,m-x,T-A).normalize();else if(s[4].setComponents(c-l,u-d,m-x,T-A).normalize(),t===Wn)s[5].setComponents(c+l,u+d,m+x,T+A).normalize();else if(t===Or)s[5].setComponents(l,d,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);const t=gp.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(lr.x=s.normal.x>0?e.max.x:e.min.x,lr.y=s.normal.y>0?e.max.y:e.min.y,lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lc extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zr=new D,Vr=new D,kh=new qe,Js=new eo,cr=new $n,Vo=new D,Oh=new D;class Dc extends Mt{constructor(e=new rt,t=new Lc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)zr.fromBufferAttribute(t,s-1),Vr.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=zr.distanceTo(Vr);e.setAttribute("lineDistance",new Ke(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere),cr.applyMatrix4(s),cr.radius+=a,e.ray.intersectsSphere(cr)===!1)return;kh.copy(s).invert(),Js.copy(e.ray).applyMatrix4(kh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const u=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let b=u,x=g-1;b<x;b+=c){const m=h.getX(b),v=h.getX(b+1),y=hr(this,e,Js,l,m,v,b);y&&t.push(y)}if(this.isLineLoop){const b=h.getX(g-1),x=h.getX(u),m=hr(this,e,Js,l,b,x,g-1);m&&t.push(m)}}else{const u=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let b=u,x=g-1;b<x;b+=c){const m=hr(this,e,Js,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){const b=hr(this,e,Js,l,g-1,u,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function hr(n,e,t,i,s,a,r){const o=n.geometry.attributes.position;if(zr.fromBufferAttribute(o,s),Vr.fromBufferAttribute(o,a),t.distanceSqToSegment(zr,Vr,Vo,Oh)>i)return;Vo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Vo);if(!(c<e.near||c>e.far))return{distance:c,point:Oh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Bh=new D,zh=new D;class Ld extends Dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)Bh.fromBufferAttribute(t,s),zh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bh.distanceTo(zh);e.setAttribute("lineDistance",new Ke(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bp extends Dc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Un extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vh=new qe,ac=new eo,fr=new $n,dr=new D;class Xn extends Mt{constructor(e=new rt,t=new Un){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere),fr.applyMatrix4(s),fr.radius+=a,e.ray.intersectsSphere(fr)===!1)return;Vh.copy(s).invert(),ac.copy(e.ray).applyMatrix4(Vh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let g=d,b=u;g<b;g++){const x=c.getX(g);dr.fromBufferAttribute(f,x),Gh(dr,x,l,s,e,t,this)}}else{const d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let g=d,b=u;g<b;g++)dr.fromBufferAttribute(f,g),Gh(dr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Gh(n,e,t,i,s,a,r){const o=ac.distanceSqToPoint(n);if(o<t){const l=new D;ac.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Nc extends Nt{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dd extends Nt{constructor(e,t,i=qi,s,a,r,o=Ct,l=Ct,c,h=ya,f=1){if(h!==ya&&h!==Sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ac(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Nd extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Na extends rt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],f=[],d=[],u=[];let g=0;const b=[],x=i/2;let m=0;v(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(u,2));function v(){const A=new D,T=new D;let E=0;const C=(t-e)/i;for(let I=0;I<=a;I++){const S=[],M=I/a,P=M*(t-e)+e;for(let k=0;k<=s;k++){const G=k/s,K=G*l+o,L=Math.sin(K),z=Math.cos(K);T.x=P*L,T.y=-M*i+x,T.z=P*z,f.push(T.x,T.y,T.z),A.set(L,C,z).normalize(),d.push(A.x,A.y,A.z),u.push(G,1-M),S.push(g++)}b.push(S)}for(let I=0;I<s;I++)for(let S=0;S<a;S++){const M=b[S][I],P=b[S+1][I],k=b[S+1][I+1],G=b[S][I+1];(e>0||S!==0)&&(h.push(M,P,G),E+=3),(t>0||S!==a-1)&&(h.push(P,k,G),E+=3)}c.addGroup(m,E,0),m+=E}function y(A){const T=g,E=new He,C=new D;let I=0;const S=A===!0?e:t,M=A===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,x*M,0),d.push(0,M,0),u.push(.5,.5),g++;const P=g;for(let k=0;k<=s;k++){const K=k/s*l+o,L=Math.cos(K),z=Math.sin(K);C.x=S*z,C.y=x*M,C.z=S*L,f.push(C.x,C.y,C.z),d.push(0,M,0),E.x=L*.5+.5,E.y=z*.5*M+.5,u.push(E.x,E.y),g++}for(let k=0;k<s;k++){const G=T+k,K=P+k;A===!0?h.push(K,K+1,G):h.push(K+1,K,G),I+=3}c.addGroup(m,I,A===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class no extends Na{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new no(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uc extends rt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),h(),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(a.slice(),3)),this.setAttribute("uv",new Ke(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new D,A=new D,T=new D;for(let E=0;E<t.length;E+=3)u(t[E+0],y),u(t[E+1],A),u(t[E+2],T),l(y,A,T,v)}function l(v,y,A,T){const E=T+1,C=[];for(let I=0;I<=E;I++){C[I]=[];const S=v.clone().lerp(A,I/E),M=y.clone().lerp(A,I/E),P=E-I;for(let k=0;k<=P;k++)k===0&&I===E?C[I][k]=S:C[I][k]=S.clone().lerp(M,k/P)}for(let I=0;I<E;I++)for(let S=0;S<2*(E-I)-1;S++){const M=Math.floor(S/2);S%2===0?(d(C[I][M+1]),d(C[I+1][M]),d(C[I][M])):(d(C[I][M+1]),d(C[I+1][M+1]),d(C[I+1][M]))}}function c(v){const y=new D;for(let A=0;A<a.length;A+=3)y.x=a[A+0],y.y=a[A+1],y.z=a[A+2],y.normalize().multiplyScalar(v),a[A+0]=y.x,a[A+1]=y.y,a[A+2]=y.z}function h(){const v=new D;for(let y=0;y<a.length;y+=3){v.x=a[y+0],v.y=a[y+1],v.z=a[y+2];const A=x(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;r.push(A,1-T)}g(),f()}function f(){for(let v=0;v<r.length;v+=6){const y=r[v+0],A=r[v+2],T=r[v+4],E=Math.max(y,A,T),C=Math.min(y,A,T);E>.9&&C<.1&&(y<.2&&(r[v+0]+=1),A<.2&&(r[v+2]+=1),T<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function u(v,y){const A=v*3;y.x=e[A+0],y.y=e[A+1],y.z=e[A+2]}function g(){const v=new D,y=new D,A=new D,T=new D,E=new He,C=new He,I=new He;for(let S=0,M=0;S<a.length;S+=9,M+=6){v.set(a[S+0],a[S+1],a[S+2]),y.set(a[S+3],a[S+4],a[S+5]),A.set(a[S+6],a[S+7],a[S+8]),E.set(r[M+0],r[M+1]),C.set(r[M+2],r[M+3]),I.set(r[M+4],r[M+5]),T.copy(v).add(y).add(A).divideScalar(3);const P=x(T);b(E,M+0,v,P),b(C,M+2,y,P),b(I,M+4,A,P)}}function b(v,y,A,T){T<0&&v.x===1&&(r[y]=v.x-1),A.x===0&&A.z===0&&(r[y]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.vertices,e.indices,e.radius,e.details)}}class Fc extends Uc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fc(e.radius,e.detail)}}class Gt extends rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],g=[],b=[],x=[];for(let m=0;m<h;m++){const v=m*d-r;for(let y=0;y<c;y++){const A=y*f-a;g.push(A,-v,0),b.push(0,0,1),x.push(y/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+c*m,A=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;u.push(y,A,E),u.push(A,T,E)}this.setIndex(u),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ps extends rt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],f=new D,d=new D,u=[],g=[],b=[],x=[];for(let m=0;m<=i;m++){const v=[],y=m/i;let A=0;m===0&&r===0?A=.5/t:m===i&&l===Math.PI&&(A=-.5/t);for(let T=0;T<=t;T++){const E=T/t;f.x=-e*Math.cos(s+E*a)*Math.sin(r+y*o),f.y=e*Math.cos(r+y*o),f.z=e*Math.sin(s+E*a)*Math.sin(r+y*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),x.push(E+A,1-y),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const y=h[m][v+1],A=h[m][v],T=h[m+1][v],E=h[m+1][v+1];(m!==0||r>0)&&u.push(y,A,E),(m!==i-1||l<Math.PI)&&u.push(A,T,E)}this.setIndex(u),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class io extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qn extends io{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _p extends xn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xe(16777215),this.specular=new xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Zr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class so extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Zr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vp extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mp extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ur(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sp(n){function e(s,a){return n[s]-n[a]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Hh(n,e,t){const i=n.length,s=new n.constructor(i);for(let a=0,r=0;r!==i;++a){const o=t[a]*e;for(let l=0;l!==e;++l)s[r++]=n[o+l]}return s}function Ud(n,e,t,i){let s=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[s++];if(a===void 0)return;let r=a[i];if(r!==void 0)if(Array.isArray(r))do r=a[i],r!==void 0&&(e.push(a.time),t.push(...r)),a=n[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[i],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=n[s++];while(a!==void 0);else do r=a[i],r!==void 0&&(e.push(a.time),t.push(r)),a=n[s++];while(a!==void 0)}class Ua{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){const o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Tp extends Ua{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,i){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case sh:a=e,o=2*t-i;break;case ah:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:r=e,l=2*i-t;break;case ah:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}const c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),b=g*g,x=b*g,m=-d*x+2*d*b-d*g,v=(1+d)*x+(-1.5-2*d)*b+(-.5+d)*g+1,y=(-1-u)*x+(1.5+u)*b+.5*g,A=u*x-u*b;for(let T=0;T!==o;++T)a[T]=m*r[h+T]+v*r[c+T]+y*r[l+T]+A*r[f+T];return a}}class Ep extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*f+r[l+d]*h;return a}}class wp extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class kn{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return mo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,a=i.length;a===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&yp(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mo,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const f=o*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){const b=t[f+g];if(b!==t[d+g]||b!==t[u+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const f=o*i,d=r*i;for(let u=0;u!==i;++u)t[d+u]=t[f+u]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ea;class ks extends kn{constructor(e,t,i){super(e,t,i)}}ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ta;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Fd extends kn{constructor(e,t,i,s){super(e,t,i,s)}}Fd.prototype.ValueTypeName="color";class Is extends kn{constructor(e,t,i,s){super(e,t,i,s)}}Is.prototype.ValueTypeName="number";class Ap extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)hi.slerpFlat(a,0,r,c-o,r,c,l);return a}}class Ls extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ap(this.times,this.values,this.getValueSize(),e)}}Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends kn{constructor(e,t,i){super(e,t,i)}}Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Ta;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;class Ds extends kn{constructor(e,t,i,s){super(e,t,i,s)}}Ds.prototype.ValueTypeName="vector";class Rp{constructor(e="",t=-1,i=[],s=f0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let r=0,o=i.length;r!==o;++r)t.push(Pp(i[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=i.length;a!==r;++a)t.push(kn.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=Sp(l);l=Hh(l,1,h),c=Hh(c,1,h),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new Is(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(a);if(h&&h.length>1){const f=h[1];let d=s[f];d||(s[f]=d=[]),d.push(c)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return r}static parseAnimation(e,t){if(ke("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Qe("AnimationClip: No animation in JSONLoader data."),null;const i=function(f,d,u,g,b){if(u.length!==0){const x=[],m=[];Ud(u,x,m,g),x.length!==0&&b.push(new f(d,x,m))}},s=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let f=0;f<c.length;f++){const d=c[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const u={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)u[d[g].morphTargets[b]]=-1;for(const b in u){const x=[],m=[];for(let v=0;v!==d[g].morphTargets.length;++v){const y=d[g];x.push(y.time),m.push(y.morphTarget===b?1:0)}s.push(new Is(".morphTargetInfluence["+b+"]",x,m))}l=u.length*r}else{const u=".bones["+t[f].name+"]";i(Ds,u+".position",d,"pos",s),i(Ls,u+".quaternion",d,"rot",s),i(Ds,u+".scale",d,"scl",s)}}return s.length===0?null:new this(a,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Cp(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Is;case"vector":case"vector2":case"vector3":case"vector4":return Ds;case"color":return Fd;case"quaternion":return Ls;case"bool":case"boolean":return ks;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Pp(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Cp(n.type);if(n.times===void 0){const t=[],i=[];Ud(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const si={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Ip{constructor(e,t,i){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){const u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Lp=new Ip;class Bs{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qn={};class Dp extends Error{constructor(e,t){super(e),this.response=t}}class kd extends Bs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=si.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Qn[e]!==void 0){Qn[e].push({onLoad:t,onProgress:i,onError:s});return}Qn[e]=[],Qn[e].push({onLoad:t,onProgress:i,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Qn[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=d?parseInt(d):0,g=u!==0;let b=0;const x=new ReadableStream({start(m){v();function v(){f.read().then(({done:y,value:A})=>{if(y)m.close();else{b+=A.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:u});for(let E=0,C=h.length;E<C;E++){const I=h[E];I.onProgress&&I.onProgress(T)}m.enqueue(A),v()}},y=>{m.error(y)})}}});return new Response(x)}else throw new Dp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then(g=>u.decode(g))}}}).then(c=>{si.add(`file:${e}`,c);const h=Qn[e];delete Qn[e];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onLoad&&u.onLoad(c)}}).catch(c=>{const h=Qn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Qn[e];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const xs=new WeakMap;class Np extends Bs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=si.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let f=xs.get(r);f===void 0&&(f=[],xs.set(r,f)),f.push({onLoad:t,onError:s})}return r}const o=wa("img");function l(){h(),t&&t(this);const f=xs.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}xs.delete(this),a.manager.itemEnd(e)}function c(f){h(),s&&s(f),si.remove(`image:${e}`);const d=xs.get(this)||[];for(let u=0;u<d.length;u++){const g=d[u];g.onError&&g.onError(f)}xs.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),si.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class kc extends Bs{constructor(e){super(e)}load(e,t,i,s){const a=new Nt,r=new Np(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class ao extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Od extends ao{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Go=new qe,Wh=new D,Xh=new D;class Oc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wh),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Up extends Oc{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Bc extends ao{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Up}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const $h=new qe,Qs=new D,Ho=new D;class Fp extends Oc{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Qs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Qs),Ho.copy(i.position),Ho.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ho),i.updateMatrixWorld(),s.makeTranslation(-Qs.x,-Qs.y,-Qs.z),$h.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,i.coordinateSystem,i.reversedDepth)}}class Dr extends ao{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ro extends Ad{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kp extends Oc{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bd extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new kp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Wo=new WeakMap;class Op extends Bs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=si.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{if(Wo.has(r)===!0)s&&s(Wo.get(r)),a.manager.itemError(e),a.manager.itemEnd(e);else return t&&t(c),a.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return si.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wo.set(l,c),si.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Bp extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const zc="\\[\\]\\.:\\/",zp=new RegExp("["+zc+"]","g"),Vc="[^"+zc+"]",Vp="[^"+zc.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",Vc),Hp=/(WCOD+)?/.source.replace("WCOD",Vp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),$p=new RegExp("^"+Gp+Hp+Wp+Xp+"$"),qp=["material","materials","bones","map"];class Yp{constructor(e,t,i){const s=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ut{constructor(e,t,i){this.path=t,this.parsedPath=i||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,i):new ut(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(e){const t=$p.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=i.nodeName.substring(s+1);qp.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=Yp;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function qh(n,e,t,i){const s=jp(i);switch(t){case xd:return n*e;case Mc:return n*e/s.components*s.byteLength;case yc:return n*e/s.components*s.byteLength;case Sc:return n*e*2/s.components*s.byteLength;case Tc:return n*e*2/s.components*s.byteLength;case gd:return n*e*3/s.components*s.byteLength;case un:return n*e*4/s.components*s.byteLength;case Ec:return n*e*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(n,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(n,8)*Math.max(e,8)/2;case Il:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yl:case jl:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ql:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jp(n){switch(n){case Dn:case dd:return{byteLength:1,components:1};case va:case ud:case ji:return{byteLength:2,components:1};case _c:case vc:return{byteLength:2,components:4};case qi:case bc:case Pn:return{byteLength:4,components:1};case pd:case md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Kp(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){const g=f[d],b=f[u];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){const b=f[u];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vm=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,jm=`uniform sampler2D dfgLUT;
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
}`,Km=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,b1=`#define PHONG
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
}`,_1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,y1=`#define TOON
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
}`,S1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,C1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Zp,alphahash_pars_fragment:Jp,alphamap_fragment:Qp,alphamap_pars_fragment:em,alphatest_fragment:tm,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:am,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:fm,clipping_planes_fragment:dm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:xm,color_pars_fragment:gm,color_pars_vertex:bm,color_vertex:_m,common:vm,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:ym,displacementmap_pars_vertex:Sm,displacementmap_vertex:Tm,emissivemap_fragment:Em,emissivemap_pars_fragment:wm,colorspace_fragment:Am,colorspace_pars_fragment:Rm,envmap_fragment:Cm,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Im,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:Hm,envmap_vertex:Dm,fog_vertex:Nm,fog_pars_vertex:Um,fog_fragment:Fm,fog_pars_fragment:km,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Bm,lights_lambert_fragment:zm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Gm,lights_toon_fragment:Wm,lights_toon_pars_fragment:Xm,lights_phong_fragment:$m,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:jm,lights_fragment_begin:Km,lights_fragment_maps:Zm,lights_fragment_end:Jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:ax,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:ux,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:xx,normal_pars_vertex:gx,normal_vertex:bx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:Sx,opaque_fragment:Tx,packing:Ex,premultiplied_alpha_fragment:wx,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Nx,shadowmask_pars_fragment:Ux,skinbase_vertex:Fx,skinning_pars_vertex:kx,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:zx,specularmap_pars_fragment:Vx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Hx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:$x,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:jx,background_vert:Kx,background_frag:Zx,backgroundCube_vert:Jx,backgroundCube_frag:Qx,cube_vert:e1,cube_frag:t1,depth_vert:n1,depth_frag:i1,distanceRGBA_vert:s1,distanceRGBA_frag:a1,equirect_vert:r1,equirect_frag:o1,linedashed_vert:l1,linedashed_frag:c1,meshbasic_vert:h1,meshbasic_frag:f1,meshlambert_vert:d1,meshlambert_frag:u1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:x1,meshnormal_frag:g1,meshphong_vert:b1,meshphong_frag:_1,meshphysical_vert:v1,meshphysical_frag:M1,meshtoon_vert:y1,meshtoon_frag:S1,points_vert:T1,points_frag:E1,shadow_vert:w1,shadow_frag:A1,sprite_vert:R1,sprite_frag:C1},ve={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Gn={basic:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new xe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Qt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Qt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Qt([ve.points,ve.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Qt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Qt([ve.common,ve.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Qt([ve.sprite,ve.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Qt([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Qt([ve.lights,ve.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Gn.physical={uniforms:Qt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const pr={r:0,b:0,g:0},ki=new gn,P1=new qe;function I1(n,e,t,i,s,a,r){const o=new xe(0);let l=a===!0?0:1,c,h,f=null,d=0,u=null;function g(y){let A=y.isScene===!0?y.background:null;return A&&A.isTexture&&(A=(y.backgroundBlurriness>0?t:e).get(A)),A}function b(y){let A=!1;const T=g(y);T===null?m(o,l):T&&T.isColor&&(m(T,1),A=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,A){const T=g(A);T&&(T.isCubeTexture||T.mapping===Jr)?(h===void 0&&(h=new Oe(new di(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Cs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(A.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(ki)),h.material.toneMapped=st.getTransfer(T.colorSpace)!==bt,(f!==T||d!==T.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Oe(new Gt(2,2),new Nn({name:"BackgroundMaterial",uniforms:Cs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=st.getTransfer(T.colorSpace)!==bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,A){y.getRGB(pr,Ed(n)),i.buffers.color.setClear(pr.r,pr.g,pr.b,A,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,A=1){o.set(y),l=A,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:b,addToRenderList:x,dispose:v}}function L1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let a=s,r=!1;function o(M,P,k,G,K){let L=!1;const z=f(G,k,P);a!==z&&(a=z,c(a.object)),L=u(M,G,k,K),L&&g(M,G,k,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,A(M,P,k,G),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,P,k){const G=k.wireframe===!0;let K=i[M.id];K===void 0&&(K={},i[M.id]=K);let L=K[P.id];L===void 0&&(L={},K[P.id]=L);let z=L[G];return z===void 0&&(z=d(l()),L[G]=z),z}function d(M){const P=[],k=[],G=[];for(let K=0;K<t;K++)P[K]=0,k[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:G,object:M,attributes:{},index:null}}function u(M,P,k,G){const K=a.attributes,L=P.attributes;let z=0;const ne=k.getAttributes();for(const $ in ne)if(ne[$].location>=0){const le=K[$];let Ee=L[$];if(Ee===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),le===void 0||le.attribute!==Ee||Ee&&le.data!==Ee.data)return!0;z++}return a.attributesNum!==z||a.index!==G}function g(M,P,k,G){const K={},L=P.attributes;let z=0;const ne=k.getAttributes();for(const $ in ne)if(ne[$].location>=0){let le=L[$];le===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(le=M.instanceColor));const Ee={};Ee.attribute=le,le&&le.data&&(Ee.data=le.data),K[$]=Ee,z++}a.attributes=K,a.attributesNum=z,a.index=G}function b(){const M=a.newAttributes;for(let P=0,k=M.length;P<k;P++)M[P]=0}function x(M){m(M,0)}function m(M,P){const k=a.newAttributes,G=a.enabledAttributes,K=a.attributeDivisors;k[M]=1,G[M]===0&&(n.enableVertexAttribArray(M),G[M]=1),K[M]!==P&&(n.vertexAttribDivisor(M,P),K[M]=P)}function v(){const M=a.newAttributes,P=a.enabledAttributes;for(let k=0,G=P.length;k<G;k++)P[k]!==M[k]&&(n.disableVertexAttribArray(k),P[k]=0)}function y(M,P,k,G,K,L,z){z===!0?n.vertexAttribIPointer(M,P,k,K,L):n.vertexAttribPointer(M,P,k,G,K,L)}function A(M,P,k,G){b();const K=G.attributes,L=k.getAttributes(),z=P.defaultAttributeValues;for(const ne in L){const $=L[ne];if($.location>=0){let fe=K[ne];if(fe===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),fe!==void 0){const le=fe.normalized,Ee=fe.itemSize,Xe=e.get(fe);if(Xe===void 0)continue;const Ye=Xe.buffer,ct=Xe.type,ot=Xe.bytesPerElement,ie=ct===n.INT||ct===n.UNSIGNED_INT||fe.gpuType===bc;if(fe.isInterleavedBufferAttribute){const re=fe.data,Se=re.stride,Re=fe.offset;if(re.isInstancedInterleavedBuffer){for(let Q=0;Q<$.locationSize;Q++)m($.location+Q,re.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Q=0;Q<$.locationSize;Q++)x($.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let Q=0;Q<$.locationSize;Q++)y($.location+Q,Ee/$.locationSize,ct,le,Se*ot,(Re+Ee/$.locationSize*Q)*ot,ie)}else{if(fe.isInstancedBufferAttribute){for(let re=0;re<$.locationSize;re++)m($.location+re,fe.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let re=0;re<$.locationSize;re++)x($.location+re);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let re=0;re<$.locationSize;re++)y($.location+re,Ee/$.locationSize,ct,le,Ee*ot,Ee/$.locationSize*re*ot,ie)}}else if(z!==void 0){const le=z[ne];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv($.location,le);break;case 3:n.vertexAttrib3fv($.location,le);break;case 4:n.vertexAttrib4fv($.location,le);break;default:n.vertexAttrib1fv($.location,le)}}}}v()}function T(){I();for(const M in i){const P=i[M];for(const k in P){const G=P[k];for(const K in G)h(G[K].object),delete G[K];delete P[k]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const k in P){const G=P[k];for(const K in G)h(G[K].object),delete G[K];delete P[k]}delete i[M.id]}function C(M){for(const P in i){const k=i[P];if(k[M.id]===void 0)continue;const G=k[M.id];for(const K in G)h(G[K].object),delete G[K];delete k[M.id]}}function I(){S(),r=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:x,disableUnusedAttributes:v}}function D1(n,e,t){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,i,1)}function l(c,h,f,d){if(f===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let b=0;b<f;b++)g+=h[b]*d[b];t.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function N1(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==un&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Dn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pn&&!I)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:A,vertexTextures:T,maxSamples:E}}function U1(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new Si,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){const g=f.clippingPlanes,b=f.clipIntersection,x=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||a&&!x)a?h(null):c();else{const v=a?0:i,y=v*4;let A=m.clippingState||null;l.value=A,A=h(g,d,y,u);for(let T=0;T!==y;++T)A[T]=t[T];m.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,u,g){const b=f!==null?f.length:0;let x=null;if(b!==0){if(x=l.value,g!==!0||x===null){const m=u+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,A=u;y!==b;++y,A+=4)r.copy(f[y]).applyMatrix4(v,o),r.normal.toArray(x,A),x[A+3]=r.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}function F1(n){let e=new WeakMap;function t(r,o){return o===El?r.mapping=ws:o===wl&&(r.mapping=As),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===El||o===wl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new cp(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const wi=4,Yh=[.125,.215,.35,.446,.526,.582],Hi=20,k1=256,ea=new ro,jh=new xe;let Xo=null,$o=0,qo=0,Yo=!1;const O1=new D;class Gr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=O1}=a;Xo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Xo,$o,qo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:ji,format:un,colorSpace:Kt,depthBuffer:!1},s=Kh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=B1(a)),this._blurMaterial=V1(a,e,t),this._ggxMaterial=z1(a,e,t)}return s}_compileMaterial(e){const t=new Oe(new rt,e);this._renderer.compile(t,ea)}_sceneToCubeUV(e,t,i,s,a){const l=new qt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(jh),f.toneMapping=Ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oe(new di,new Vt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,x=b.material;let m=!1;const v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,m=!0):(x.color.copy(jh),m=!0);for(let y=0;y<6;y++){const A=y%3;A===0?(l.up.set(0,c[y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[y],a.y,a.z)):A===1?(l.up.set(0,0,c[y]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[y],a.z)):(l.up.set(0,c[y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[y]));const T=this._cubeSize;gs(s,A*T,y>2?T:0,T,T),f.setRenderTarget(s),m&&f.render(b,l),f.render(e,l)}f.toneMapping=u,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ws||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;gs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,ea)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const l=r.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),d=.05+c*.95,u=f*d,{_lodMax:g}=this,b=this._sizeLods[i],x=3*b*(i>g-wi?i-g+wi:0),m=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=u,l.mipInt.value=g-t,gs(a,x,m,3*b,2*b),s.setRenderTarget(a),s.render(o,ea),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-i,gs(e,x,m,3*b,2*b),s.setRenderTarget(e),s.render(o,ea)}_blur(e,t,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[s];f.material=c;const d=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*Hi-1),b=a/g,x=isFinite(a)?1+Math.floor(h*b):Hi;x>Hi&&ke(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Hi}`);const m=[];let v=0;for(let C=0;C<Hi;++C){const I=C/b,S=Math.exp(-I*I/2);m.push(S),C===0?v+=S:C<x&&(v+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/v;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const A=this._sizeLods[s],T=3*A*(s>y-wi?s-y+wi:0),E=4*(this._cubeSize-A);gs(t,T,E,3*A,2*A),l.setRenderTarget(t),l.render(f,ea)}}function B1(n){const e=[],t=[],i=[];let s=n;const a=n-wi+1+Yh.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>n-wi?l=Yh[r-n+wi-1]:r===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,b=3,x=2,m=1,v=new Float32Array(b*g*u),y=new Float32Array(x*g*u),A=new Float32Array(m*g*u);for(let E=0;E<u;E++){const C=E%3*2/3-1,I=E>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];v.set(S,b*g*E),y.set(d,x*g*E);const M=[E,E,E,E,E,E];A.set(M,m*g*E)}const T=new rt;T.setAttribute("position",new St(v,b)),T.setAttribute("uv",new St(y,x)),T.setAttribute("faceIndex",new St(A,m)),i.push(new Oe(T,null)),s>wi&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Kh(n,e,t){const i=new ci(n,e,t);return i.texture.mapping=Jr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function z1(n,e,t){return new Nn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:k1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:oo(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function V1(n,e,t){const i=new Float32Array(Hi),s=new D(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oo(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Zh(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oo(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Jh(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function oo(){return`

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
	`}function G1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===El||l===wl,h=l===ws||l===As;if(c||h){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Gr(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Gr(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function H1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Aa("WebGLRenderer: "+i+" extension not supported."),s}}}function W1(n,e,t,i){const s={},a=new WeakMap;function r(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const u=a.get(d);u&&(e.remove(u),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const u in d)e.update(d[u],n.ARRAY_BUFFER)}function c(f){const d=[],u=f.index,g=f.attributes.position;let b=0;if(u!==null){const v=u.array;b=u.version;for(let y=0,A=v.length;y<A;y+=3){const T=v[y+0],E=v[y+1],C=v[y+2];d.push(T,E,E,C,C,T)}}else if(g!==void 0){const v=g.array;b=g.version;for(let y=0,A=v.length/3-1;y<A;y+=3){const T=y+0,E=y+1,C=y+2;d.push(T,E,E,C,C,T)}}else return;const x=new(vd(d)?Td:Sd)(d,1);x.version=b;const m=a.get(f);m&&e.remove(m),a.set(f,x)}function h(f){const d=a.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function X1(n,e,t){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){n.drawElements(i,u,a,d*r),t.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,a,d*r,g),t.update(u,i,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,g);let x=0;for(let m=0;m<g;m++)x+=u[m];t.update(x,i,1)}function f(d,u,g,b){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)c(d[m]/r,u[m],b[m]);else{x.multiDrawElementsInstancedWEBGL(i,u,0,a,d,0,b,0,g);let m=0;for(let v=0;v<g;v++)m+=u[v]*b[v];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function $1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Qe("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function q1(n,e,t){const i=new WeakMap,s=new lt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let M=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var u=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let A=0;g===!0&&(A=1),b===!0&&(A=2),x===!0&&(A=3);let T=o.attributes.position.count*A,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const C=new Float32Array(T*E*4*f),I=new Rc(C,T,E,f);I.type=Pn,I.needsUpdate=!0;const S=A*4;for(let P=0;P<f;P++){const k=m[P],G=v[P],K=y[P],L=T*E*4*P;for(let z=0;z<k.count;z++){const ne=z*S;g===!0&&(s.fromBufferAttribute(k,z),C[L+ne+0]=s.x,C[L+ne+1]=s.y,C[L+ne+2]=s.z,C[L+ne+3]=0),b===!0&&(s.fromBufferAttribute(G,z),C[L+ne+4]=s.x,C[L+ne+5]=s.y,C[L+ne+6]=s.z,C[L+ne+7]=0),x===!0&&(s.fromBufferAttribute(K,z),C[L+ne+8]=s.x,C[L+ne+9]=s.y,C[L+ne+10]=s.z,C[L+ne+11]=K.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new He(T,E)},i.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];const b=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",b),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function Y1(n,e,t,i){let s=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const Vd=new Nt,Qh=new Dd(1,1),Gd=new Rc,Hd=new q0,Wd=new Rd,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),af=new Float32Array(4);function zs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=ef[s];if(a===void 0&&(a=new Float32Array(s),ef[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lo(n,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function j1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function Z1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function J1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function Q1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;af.set(i),n.uniformMatrix2fv(this.addr,!1,af),Ft(t,i)}}function eg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;sf.set(i),n.uniformMatrix3fv(this.addr,!1,sf),Ft(t,i)}}function tg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;nf.set(i),n.uniformMatrix4fv(this.addr,!1,nf),Ft(t,i)}}function ng(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function rg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function hg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Qh.compareFunction=_d,a=Qh):a=Vd,t.setTexture2D(e||a,s)}function fg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hd,s)}function dg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wd,s)}function ug(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gd,s)}function pg(n){switch(n){case 5126:return j1;case 35664:return K1;case 35665:return Z1;case 35666:return J1;case 35674:return Q1;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return ag;case 5125:return rg;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return ug}}function mg(n,e){n.uniform1fv(this.addr,e)}function xg(n,e){const t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function gg(n,e){const t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function bg(n,e){const t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function _g(n,e){const t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vg(n,e){const t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mg(n,e){const t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yg(n,e){n.uniform1iv(this.addr,e)}function Sg(n,e){n.uniform2iv(this.addr,e)}function Tg(n,e){n.uniform3iv(this.addr,e)}function Eg(n,e){n.uniform4iv(this.addr,e)}function wg(n,e){n.uniform1uiv(this.addr,e)}function Ag(n,e){n.uniform2uiv(this.addr,e)}function Rg(n,e){n.uniform3uiv(this.addr,e)}function Cg(n,e){n.uniform4uiv(this.addr,e)}function Pg(n,e,t){const i=this.cache,s=e.length,a=lo(t,s);Ut(i,a)||(n.uniform1iv(this.addr,a),Ft(i,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Vd,a[r])}function Ig(n,e,t){const i=this.cache,s=e.length,a=lo(t,s);Ut(i,a)||(n.uniform1iv(this.addr,a),Ft(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Hd,a[r])}function Lg(n,e,t){const i=this.cache,s=e.length,a=lo(t,s);Ut(i,a)||(n.uniform1iv(this.addr,a),Ft(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Wd,a[r])}function Dg(n,e,t){const i=this.cache,s=e.length,a=lo(t,s);Ut(i,a)||(n.uniform1iv(this.addr,a),Ft(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Gd,a[r])}function Ng(n){switch(n){case 5126:return mg;case 35664:return xg;case 35665:return gg;case 35666:return bg;case 35674:return _g;case 35675:return vg;case 35676:return Mg;case 5124:case 35670:return yg;case 35667:case 35671:return Sg;case 35668:case 35672:return Tg;case 35669:case 35673:return Eg;case 5125:return wg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}class Ug{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=pg(t.type)}}class Fg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ng(t.type)}}class kg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function rf(n,e){n.seq.push(e),n.map[e.id]=e}function Og(n,e,t){const i=n.name,s=i.length;for(jo.lastIndex=0;;){const a=jo.exec(i),r=jo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){rf(t,c===void 0?new Ug(o,n,e):new Fg(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new kg(o),rf(t,f)),t=f}}}class Nr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);Og(a,r,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function of(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Bg=37297;let zg=0;function Vg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const lf=new Ze;function Gg(n){st._getMatrix(lf,st.workingColorSpace,n);const e=`mat3( ${lf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case kr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Vg(n.getShaderSource(e),o)}else return a}function Hg(n,e){const t=Gg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wg(n,e){let t;switch(e){case i0:t="Linear";break;case s0:t="Reinhard";break;case a0:t="Cineon";break;case r0:t="ACESFilmic";break;case l0:t="AgX";break;case c0:t="Neutral";break;case o0:t="Custom";break;default:ke("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mr=new D;function Xg(){st.getLuminanceCoefficients(mr);const n=mr.x.toFixed(4),e=mr.y.toFixed(4),t=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function qg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function ha(n){return n!==""}function hf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ff(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(n){return n.replace(jg,Zg)}const Kg=new Map;function Zg(n,e){let t=Je[e];if(t===void 0){const i=Kg.get(e);if(i!==void 0)t=Je[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}const Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(n){return n.replace(Jg,Qg)}function Qg(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function uf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function e2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function t2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ws:case As:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function n2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function i2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zr:e="ENVMAP_BLENDING_MULTIPLY";break;case t0:e="ENVMAP_BLENDING_MIX";break;case n0:e="ENVMAP_BLENDING_ADD";break}return e}function s2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function a2(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=e2(t),c=t2(t),h=n2(t),f=i2(t),d=s2(t),u=$g(t),g=qg(a),b=s.createProgram();let x,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ha).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(x=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Hg("linearToOutputTexel",t.outputColorSpace),Xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),r=rc(r),r=hf(r,t),r=ff(r,t),o=rc(o),o=hf(o,t),o=ff(o,t),r=df(r),o=df(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+x+r,A=v+m+o,T=of(s,s.VERTEX_SHADER,y),E=of(s,s.FRAGMENT_SHADER,A);s.attachShader(b,T),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(P){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(b)||"",G=s.getShaderInfoLog(T)||"",K=s.getShaderInfoLog(E)||"",L=k.trim(),z=G.trim(),ne=K.trim();let $=!0,fe=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,T,E);else{const le=cf(s,T,"vertex"),Ee=cf(s,E,"fragment");Qe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+le+`
`+Ee)}else L!==""?ke("WebGLProgram: Program Info Log:",L):(z===""||ne==="")&&(fe=!1);fe&&(P.diagnostics={runnable:$,programLog:L,vertexShader:{log:z,prefix:x},fragmentShader:{log:ne,prefix:m}})}s.deleteShader(T),s.deleteShader(E),I=new Nr(s,b),S=Yg(s,b)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,Bg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zg++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=E,this}let r2=0;class o2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new l2(e),t.set(e,i)),i}}class l2{constructor(e){this.id=r2++,this.code=e,this.usedTimes=0}}function c2(n,e,t,i,s,a,r){const o=new Md,l=new o2,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,M,P,k,G){const K=k.fog,L=G.geometry,z=S.isMeshStandardMaterial?k.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),$=ne&&ne.mapping===Jr?ne.image.height:null,fe=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&ke("WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const le=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Ee=le!==void 0?le.length:0;let Xe=0;L.morphAttributes.position!==void 0&&(Xe=1),L.morphAttributes.normal!==void 0&&(Xe=2),L.morphAttributes.color!==void 0&&(Xe=3);let Ye,ct,ot,ie;if(fe){const pt=Gn[fe];Ye=pt.vertexShader,ct=pt.fragmentShader}else Ye=S.vertexShader,ct=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),ie=l.getFragmentShaderID(S);const re=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Re=G.isInstancedMesh===!0,Q=G.isBatchedMesh===!0,Ce=!!S.map,ft=!!S.matcap,X=!!ne,Z=!!S.aoMap,p=!!S.lightMap,F=!!S.bumpMap,B=!!S.normalMap,W=!!S.displacementMap,U=!!S.emissiveMap,ue=!!S.metalnessMap,se=!!S.roughnessMap,he=S.anisotropy>0,R=S.clearcoat>0,_=S.dispersion>0,O=S.iridescence>0,ee=S.sheen>0,ce=S.transmission>0,Y=he&&!!S.anisotropyMap,Pe=R&&!!S.clearcoatMap,ge=R&&!!S.clearcoatNormalMap,Ue=R&&!!S.clearcoatRoughnessMap,De=O&&!!S.iridescenceMap,J=O&&!!S.iridescenceThicknessMap,oe=ee&&!!S.sheenColorMap,Me=ee&&!!S.sheenRoughnessMap,Be=!!S.specularMap,ye=!!S.specularColorMap,Fe=!!S.specularIntensityMap,N=ce&&!!S.transmissionMap,_e=ce&&!!S.thicknessMap,be=!!S.gradientMap,pe=!!S.alphaMap,de=S.alphaTest>0,ae=!!S.alphaHash,Ie=!!S.extensions;let $e=Ri;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&($e=n.toneMapping);const yt={shaderID:fe,shaderType:S.type,shaderName:S.name,vertexShader:Ye,fragmentShader:ct,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:ie,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Q,batchingColor:Q&&G._colorsTexture!==null,instancing:Re,instancingColor:Re&&G.instanceColor!==null,instancingMorph:Re&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Kt,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:ft,envMap:X,envMapMode:X&&ne.mapping,envMapCubeUVHeight:$,aoMap:Z,lightMap:p,bumpMap:F,normalMap:B,displacementMap:d&&W,emissiveMap:U,normalMapObjectSpace:B&&S.normalMapType===m0,normalMapTangentSpace:B&&S.normalMapType===Qr,metalnessMap:ue,roughnessMap:se,anisotropy:he,anisotropyMap:Y,clearcoat:R,clearcoatMap:Pe,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ue,dispersion:_,iridescence:O,iridescenceMap:De,iridescenceThicknessMap:J,sheen:ee,sheenColorMap:oe,sheenRoughnessMap:Me,specularMap:Be,specularColorMap:ye,specularIntensityMap:Fe,transmission:ce,transmissionMap:N,thicknessMap:_e,gradientMap:be,opaque:S.transparent===!1&&S.blending===ys&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:de,alphaHash:ae,combine:S.combine,mapUv:Ce&&b(S.map.channel),aoMapUv:Z&&b(S.aoMap.channel),lightMapUv:p&&b(S.lightMap.channel),bumpMapUv:F&&b(S.bumpMap.channel),normalMapUv:B&&b(S.normalMap.channel),displacementMapUv:W&&b(S.displacementMap.channel),emissiveMapUv:U&&b(S.emissiveMap.channel),metalnessMapUv:ue&&b(S.metalnessMap.channel),roughnessMapUv:se&&b(S.roughnessMap.channel),anisotropyMapUv:Y&&b(S.anisotropyMap.channel),clearcoatMapUv:Pe&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:ge&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:Me&&b(S.sheenRoughnessMap.channel),specularMapUv:Be&&b(S.specularMap.channel),specularColorMapUv:ye&&b(S.specularColorMap.channel),specularIntensityMapUv:Fe&&b(S.specularIntensityMap.channel),transmissionMapUv:N&&b(S.transmissionMap.channel),thicknessMapUv:_e&&b(S.thicknessMap.channel),alphaMapUv:pe&&b(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(B||he),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!L.attributes.uv&&(Ce||pe),fog:!!K,useFog:S.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:G.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===bt,decodeVideoTextureEmissive:U&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===Bt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ie&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&S.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function A(S){const M=g[S.type];let P;if(M){const k=Gn[M];P=wd.clone(k.uniforms)}else P=S.uniforms;return P}function T(S,M){let P;for(let k=0,G=h.length;k<G;k++){const K=h[k];if(K.cacheKey===M){P=K,++P.usedTimes;break}}return P===void 0&&(P=new a2(n,M,S,a),h.push(P)),P}function E(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function I(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:A,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:I}}function h2(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function f2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mf(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(f,d,u,g,b,x){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:b,group:x},n[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=b,m.group=x),e++,m}function o(f,d,u,g,b,x){const m=r(f,d,u,g,b,x);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):t.push(m)}function l(f,d,u,g,b,x){const m=r(f,d,u,g,b,x);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,d){t.length>1&&t.sort(f||f2),i.length>1&&i.sort(d||pf),s.length>1&&s.sort(d||pf)}function h(){for(let f=e,d=n.length;f<d;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function d2(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new mf,n.set(i,[r])):s>=a.length?(r=new mf,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function u2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new xe};break;case"SpotLight":t={position:new D,direction:new D,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function p2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let m2=0;function x2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function g2(n){const e=new u2,t=p2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,a=new qe,r=new qe;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,g=0,b=0,x=0,m=0,v=0,y=0,A=0,T=0,E=0,C=0;c.sort(x2);for(let S=0,M=c.length;S<M;S++){const P=c[S],k=P.color,G=P.intensity,K=P.distance,L=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*G,f+=k.g*G,d+=k.b*G;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],G);C++}else if(P.isDirectionalLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ne=P.shadow,$=t.get(P);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,i.directionalShadow[u]=$,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=P.shadow.matrix,v++}i.directional[u]=z,u++}else if(P.isSpotLight){const z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(k).multiplyScalar(G),z.distance=K,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[b]=z;const ne=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,ne.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[b]=ne.matrix,P.castShadow){const $=t.get(P);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,i.spotShadow[b]=$,i.spotShadowMap[b]=L,A++}b++}else if(P.isRectAreaLight){const z=e.get(P);z.color.copy(k).multiplyScalar(G),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=z,x++}else if(P.isPointLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const ne=P.shadow,$=t.get(P);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,$.shadowCameraNear=ne.camera.near,$.shadowCameraFar=ne.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=z,g++}else if(P.isHemisphereLight){const z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(G),z.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[m]=z,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const I=i.hash;(I.directionalLength!==u||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==x||I.hemiLength!==m||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==A||I.numSpotMaps!==T||I.numLightProbes!==C)&&(i.directional.length=u,i.spot.length=b,i.rectArea.length=x,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=A+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,I.directionalLength=u,I.pointLength=g,I.spotLength=b,I.rectAreaLength=x,I.hemiLength=m,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=A,I.numSpotMaps=T,I.numLightProbes=C,i.version=m2++)}function l(c,h){let f=0,d=0,u=0,g=0,b=0;const x=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const y=c[m];if(y.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),f++}else if(y.isSpotLight){const A=i.spot[u];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),u++}else if(y.isRectAreaLight){const A=i.rectArea[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),r.identity(),a.copy(y.matrixWorld),a.premultiply(x),r.extractRotation(a),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){const A=i.hemi[b];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),b++}}}return{setup:o,setupView:l,state:i}}function xf(n){const e=new g2(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function a(h){t.push(h)}function r(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function b2(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new xf(n),e.set(s,[o])):a>=r.length?(o=new xf(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const _2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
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
}`;function M2(n,e,t){let i=new Ic;const s=new He,a=new He,r=new lt,o=new vp({depthPacking:p0}),l=new Mp,c={},h=t.maxTextureSize,f={[oi]:Bt,[Bt]:oi,[dn]:dn},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:_2,fragmentShader:v2}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new rt;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Oe(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc;let m=this.type;this.render=function(E,C,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ai),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=m!==ti&&this.type===ti,K=m===ti&&this.type!==ti;for(let L=0,z=E.length;L<z;L++){const ne=E[L],$=ne.shadow;if($===void 0){ke("WebGLShadowMap:",ne,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const fe=$.getFrameExtents();if(s.multiply(fe),a.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/fe.x),s.x=a.x*fe.x,$.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/fe.y),s.y=a.y*fe.y,$.mapSize.y=a.y)),$.map===null||G===!0||K===!0){const Ee=this.type!==ti?{minFilter:Ct,magFilter:Ct}:{};$.map!==null&&$.map.dispose(),$.map=new ci(s.x,s.y,Ee),$.map.texture.name=ne.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const le=$.getViewportCount();for(let Ee=0;Ee<le;Ee++){const Xe=$.getViewport(Ee);r.set(a.x*Xe.x,a.y*Xe.y,a.x*Xe.z,a.y*Xe.w),k.viewport(r),$.updateMatrices(ne,Ee),i=$.getFrustum(),A(C,I,$.camera,ne,this.type)}$.isPointLightShadow!==!0&&this.type===ti&&v($,I),$.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(S,M,P)};function v(E,C){const I=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,I,d,b,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,I,u,b,null)}function y(E,C,I,S){let M=null;const P=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const k=M.uuid,G=C.uuid;let K=c[k];K===void 0&&(K={},c[k]=K);let L=K[G];L===void 0&&(L=M.clone(),K[G]=L,C.addEventListener("dispose",T)),M=L}if(M.visible=C.visible,M.wireframe=C.wireframe,S===ti?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=n.properties.get(M);k.light=I}return M}function A(E,C,I,S,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ti)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const G=e.update(E),K=E.material;if(Array.isArray(K)){const L=G.groups;for(let z=0,ne=L.length;z<ne;z++){const $=L[z],fe=K[$.materialIndex];if(fe&&fe.visible){const le=y(E,fe,S,M);E.onBeforeShadow(n,E,C,I,G,le,$),n.renderBufferDirect(I,null,G,le,E,$),E.onAfterShadow(n,E,C,I,G,le,$)}}}else if(K.visible){const L=y(E,K,S,M);E.onBeforeShadow(n,E,C,I,G,L,null),n.renderBufferDirect(I,null,G,L,E,null),E.onAfterShadow(n,E,C,I,G,L,null)}}const k=E.children;for(let G=0,K=k.length;G<K;G++)A(k[G],C,I,S,M)}function T(E){E.target.removeEventListener("dispose",T);for(const I in c){const S=c[I],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const y2={[bl]:_l,[vl]:Sl,[Ml]:Tl,[Es]:yl,[_l]:bl,[Sl]:vl,[Tl]:Ml,[yl]:Es};function S2(n,e){function t(){let N=!1;const _e=new lt;let be=null;const pe=new lt(0,0,0,0);return{setMask:function(de){be!==de&&!N&&(n.colorMask(de,de,de,de),be=de)},setLocked:function(de){N=de},setClear:function(de,ae,Ie,$e,yt){yt===!0&&(de*=$e,ae*=$e,Ie*=$e),_e.set(de,ae,Ie,$e),pe.equals(_e)===!1&&(n.clearColor(de,ae,Ie,$e),pe.copy(_e))},reset:function(){N=!1,be=null,pe.set(-1,0,0,0)}}}function i(){let N=!1,_e=!1,be=null,pe=null,de=null;return{setReversed:function(ae){if(_e!==ae){const Ie=e.get("EXT_clip_control");ae?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),_e=ae;const $e=de;de=null,this.setClear($e)}},getReversed:function(){return _e},setTest:function(ae){ae?re(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(ae){be!==ae&&!N&&(n.depthMask(ae),be=ae)},setFunc:function(ae){if(_e&&(ae=y2[ae]),pe!==ae){switch(ae){case bl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case Sl:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=ae}},setLocked:function(ae){N=ae},setClear:function(ae){de!==ae&&(_e&&(ae=1-ae),n.clearDepth(ae),de=ae)},reset:function(){N=!1,be=null,pe=null,de=null,_e=!1}}}function s(){let N=!1,_e=null,be=null,pe=null,de=null,ae=null,Ie=null,$e=null,yt=null;return{setTest:function(pt){N||(pt?re(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(pt){_e!==pt&&!N&&(n.stencilMask(pt),_e=pt)},setFunc:function(pt,On,Tn){(be!==pt||pe!==On||de!==Tn)&&(n.stencilFunc(pt,On,Tn),be=pt,pe=On,de=Tn)},setOp:function(pt,On,Tn){(ae!==pt||Ie!==On||$e!==Tn)&&(n.stencilOp(pt,On,Tn),ae=pt,Ie=On,$e=Tn)},setLocked:function(pt){N=pt},setClear:function(pt){yt!==pt&&(n.clearStencil(pt),yt=pt)},reset:function(){N=!1,_e=null,be=null,pe=null,de=null,ae=null,Ie=null,$e=null,yt=null}}}const a=new t,r=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,u=[],g=null,b=!1,x=null,m=null,v=null,y=null,A=null,T=null,E=null,C=new xe(0,0,0),I=0,S=!1,M=null,P=null,k=null,G=null,K=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ne=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec($)[1]),z=ne>=1):$.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=ne>=2);let fe=null,le={};const Ee=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),Ye=new lt().fromArray(Ee),ct=new lt().fromArray(Xe);function ot(N,_e,be,pe){const de=new Uint8Array(4),ae=n.createTexture();n.bindTexture(N,ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<be;Ie++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(_e+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return ae}const ie={};ie[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),re(n.DEPTH_TEST),r.setFunc(Es),F(!1),B(Qc),re(n.CULL_FACE),Z(ai);function re(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Se(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Re(N,_e){return f[N]!==_e?(n.bindFramebuffer(N,_e),f[N]=_e,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_e),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function Q(N,_e){let be=u,pe=!1;if(N){be=d.get(_e),be===void 0&&(be=[],d.set(_e,be));const de=N.textures;if(be.length!==de.length||be[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ie=de.length;ae<Ie;ae++)be[ae]=n.COLOR_ATTACHMENT0+ae;be.length=de.length,pe=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,pe=!0);pe&&n.drawBuffers(be)}function Ce(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const ft={[Gi]:n.FUNC_ADD,[Ou]:n.FUNC_SUBTRACT,[Bu]:n.FUNC_REVERSE_SUBTRACT};ft[zu]=n.MIN,ft[Vu]=n.MAX;const X={[Gu]:n.ZERO,[Hu]:n.ONE,[Wu]:n.SRC_COLOR,[xl]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[Yu]:n.DST_COLOR,[$u]:n.DST_ALPHA,[Xu]:n.ONE_MINUS_SRC_COLOR,[gl]:n.ONE_MINUS_SRC_ALPHA,[ju]:n.ONE_MINUS_DST_COLOR,[qu]:n.ONE_MINUS_DST_ALPHA,[Zu]:n.CONSTANT_COLOR,[Ju]:n.ONE_MINUS_CONSTANT_COLOR,[Qu]:n.CONSTANT_ALPHA,[e0]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(N,_e,be,pe,de,ae,Ie,$e,yt,pt){if(N===ai){b===!0&&(Se(n.BLEND),b=!1);return}if(b===!1&&(re(n.BLEND),b=!0),N!==ku){if(N!==x||pt!==S){if((m!==Gi||A!==Gi)&&(n.blendEquation(n.FUNC_ADD),m=Gi,A=Gi),pt)switch(N){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFunc(n.ONE,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",N);break}else switch(N){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eh:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",N);break}v=null,y=null,T=null,E=null,C.set(0,0,0),I=0,x=N,S=pt}return}de=de||_e,ae=ae||be,Ie=Ie||pe,(_e!==m||de!==A)&&(n.blendEquationSeparate(ft[_e],ft[de]),m=_e,A=de),(be!==v||pe!==y||ae!==T||Ie!==E)&&(n.blendFuncSeparate(X[be],X[pe],X[ae],X[Ie]),v=be,y=pe,T=ae,E=Ie),($e.equals(C)===!1||yt!==I)&&(n.blendColor($e.r,$e.g,$e.b,yt),C.copy($e),I=yt),x=N,S=!1}function p(N,_e){N.side===dn?Se(n.CULL_FACE):re(n.CULL_FACE);let be=N.side===Bt;_e&&(be=!be),F(be),N.blending===ys&&N.transparent===!1?Z(ai):Z(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const pe=N.stencilWrite;o.setTest(pe),pe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),U(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function F(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function B(N){N!==Nu?(re(n.CULL_FACE),N!==P&&(N===Qc?n.cullFace(n.BACK):N===Uu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),P=N}function W(N){N!==k&&(z&&n.lineWidth(N),k=N)}function U(N,_e,be){N?(re(n.POLYGON_OFFSET_FILL),(G!==_e||K!==be)&&(n.polygonOffset(_e,be),G=_e,K=be)):Se(n.POLYGON_OFFSET_FILL)}function ue(N){N?re(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function se(N){N===void 0&&(N=n.TEXTURE0+L-1),fe!==N&&(n.activeTexture(N),fe=N)}function he(N,_e,be){be===void 0&&(fe===null?be=n.TEXTURE0+L-1:be=fe);let pe=le[be];pe===void 0&&(pe={type:void 0,texture:void 0},le[be]=pe),(pe.type!==N||pe.texture!==_e)&&(fe!==be&&(n.activeTexture(be),fe=be),n.bindTexture(N,_e||ie[N]),pe.type=N,pe.texture=_e)}function R(){const N=le[fe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ee(){try{n.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function ce(){try{n.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ge(){try{n.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Ue(){try{n.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function De(){try{n.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function J(){try{n.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function oe(N){Ye.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ye.copy(N))}function Me(N){ct.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ct.copy(N))}function Be(N,_e){let be=c.get(_e);be===void 0&&(be=new WeakMap,c.set(_e,be));let pe=be.get(N);pe===void 0&&(pe=n.getUniformBlockIndex(_e,N.name),be.set(N,pe))}function ye(N,_e){const pe=c.get(_e).get(N);l.get(_e)!==pe&&(n.uniformBlockBinding(_e,pe,N.__bindingPointIndex),l.set(_e,pe))}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},fe=null,le={},f={},d=new WeakMap,u=[],g=null,b=!1,x=null,m=null,v=null,y=null,A=null,T=null,E=null,C=new xe(0,0,0),I=0,S=!1,M=null,P=null,k=null,G=null,K=null,Ye.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:re,disable:Se,bindFramebuffer:Re,drawBuffers:Q,useProgram:Ce,setBlending:Z,setMaterial:p,setFlipSided:F,setCullFace:B,setLineWidth:W,setPolygonOffset:U,setScissorTest:ue,activeTexture:se,bindTexture:he,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:De,texImage3D:J,updateUBOMapping:Be,uniformBlockBinding:ye,texStorage2D:ge,texStorage3D:Ue,texSubImage2D:ee,texSubImage3D:ce,compressedTexSubImage2D:Y,compressedTexSubImage3D:Pe,scissor:oe,viewport:Me,reset:Fe}}function T2(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return u?new OffscreenCanvas(R,_):wa("canvas")}function b(R,_,O){let ee=1;const ce=he(R);if((ce.width>O||ce.height>O)&&(ee=O/Math.max(ce.width,ce.height)),ee<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(ee*ce.width),Pe=Math.floor(ee*ce.height);f===void 0&&(f=g(Y,Pe));const ge=_?g(Y,Pe):f;return ge.width=Y,ge.height=Pe,ge.getContext("2d").drawImage(R,0,0,Y,Pe),ke("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Y+"x"+Pe+")."),ge}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function x(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,_,O,ee,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=_;if(_===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),_===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),_===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),_===n.RGBA){const Pe=ce?kr:st.getTransfer(ee);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=Pe===bt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function A(R,_){let O;return R?_===null||_===qi||_===Ma?O=n.DEPTH24_STENCIL8:_===Pn?O=n.DEPTH32F_STENCIL8:_===va&&(O=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===qi||_===Ma?O=n.DEPTH_COMPONENT24:_===Pn?O=n.DEPTH_COMPONENT32F:_===va&&(O=n.DEPTH_COMPONENT16),O}function T(R,_){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ct&&R.minFilter!==jt?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function E(R){const _=R.target;_.removeEventListener("dispose",E),I(_),_.isVideoTexture&&h.delete(_)}function C(R){const _=R.target;_.removeEventListener("dispose",C),M(_)}function I(R){const _=i.get(R);if(_.__webglInit===void 0)return;const O=R.source,ee=d.get(O);if(ee){const ce=ee[_.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&S(R),Object.keys(ee).length===0&&d.delete(O)}i.remove(R)}function S(R){const _=i.get(R);n.deleteTexture(_.__webglTexture);const O=R.source,ee=d.get(O);delete ee[_.__cacheKey],r.memory.textures--}function M(R){const _=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let ce=0;ce<_.__webglFramebuffer[ee].length;ce++)n.deleteFramebuffer(_.__webglFramebuffer[ee][ce]);else n.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)n.deleteFramebuffer(_.__webglFramebuffer[ee]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const O=R.textures;for(let ee=0,ce=O.length;ee<ce;ee++){const Y=i.get(O[ee]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),r.memory.textures--),i.remove(O[ee])}i.remove(R)}let P=0;function k(){P=0}function G(){const R=P;return R>=s.maxTextures&&ke("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function K(R){const _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function L(R,_){const O=i.get(R);if(R.isVideoTexture&&ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const ee=R.image;if(ee===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(O,R,_);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function z(R,_){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){ie(O,R,_);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function ne(R,_){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){ie(O,R,_);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function $(R,_){const O=i.get(R);if(R.version>0&&O.__version!==R.version){re(O,R,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}const fe={[li]:n.REPEAT,[Hn]:n.CLAMP_TO_EDGE,[Fr]:n.MIRRORED_REPEAT},le={[Ct]:n.NEAREST,[fd]:n.NEAREST_MIPMAP_NEAREST,[Ei]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[Ar]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},Ee={[x0]:n.NEVER,[y0]:n.ALWAYS,[g0]:n.LESS,[_d]:n.LEQUAL,[b0]:n.EQUAL,[M0]:n.GEQUAL,[_0]:n.GREATER,[v0]:n.NOTEQUAL};function Xe(R,_){if(_.type===Pn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===jt||_.magFilter===Ar||_.magFilter===Ei||_.magFilter===ii||_.minFilter===jt||_.minFilter===Ar||_.minFilter===Ei||_.minFilter===ii)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,fe[_.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,fe[_.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,fe[_.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,le[_.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,le[_.minFilter]),_.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ct||_.minFilter!==Ei&&_.minFilter!==ii||_.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ye(R,_){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",E));const ee=_.source;let ce=d.get(ee);ce===void 0&&(ce={},d.set(ee,ce));const Y=K(_);if(Y!==R.__cacheKey){ce[Y]===void 0&&(ce[Y]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),ce[Y].usedTimes++;const Pe=ce[R.__cacheKey];Pe!==void 0&&(ce[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(_)),R.__cacheKey=Y,R.__webglTexture=ce[Y].texture}return O}function ct(R,_,O){return Math.floor(Math.floor(R/O)/_)}function ot(R,_,O,ee){const Y=R.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,O,ee,_.data);else{Y.sort((J,oe)=>J.start-oe.start);let Pe=0;for(let J=1;J<Y.length;J++){const oe=Y[Pe],Me=Y[J],Be=oe.start+oe.count,ye=ct(Me.start,_.width,4),Fe=ct(oe.start,_.width,4);Me.start<=Be+1&&ye===Fe&&ct(Me.start+Me.count-1,_.width,4)===ye?oe.count=Math.max(oe.count,Me.start+Me.count-oe.start):(++Pe,Y[Pe]=Me)}Y.length=Pe+1;const ge=n.getParameter(n.UNPACK_ROW_LENGTH),Ue=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let J=0,oe=Y.length;J<oe;J++){const Me=Y[J],Be=Math.floor(Me.start/4),ye=Math.ceil(Me.count/4),Fe=Be%_.width,N=Math.floor(Be/_.width),_e=ye,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Fe,N,_e,be,O,ee,_.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function ie(R,_,O){let ee=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ee=n.TEXTURE_3D);const ce=Ye(R,_),Y=_.source;t.bindTexture(ee,R.__webglTexture,n.TEXTURE0+O);const Pe=i.get(Y);if(Y.version!==Pe.__version||ce===!0){t.activeTexture(n.TEXTURE0+O);const ge=st.getPrimaries(st.workingColorSpace),Ue=_.colorSpace===Ti?null:st.getPrimaries(_.colorSpace),De=_.colorSpace===Ti||ge===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let J=b(_.image,!1,s.maxTextureSize);J=se(_,J);const oe=a.convert(_.format,_.colorSpace),Me=a.convert(_.type);let Be=y(_.internalFormat,oe,Me,_.colorSpace,_.isVideoTexture);Xe(ee,_);let ye;const Fe=_.mipmaps,N=_.isVideoTexture!==!0,_e=Pe.__version===void 0||ce===!0,be=Y.dataReady,pe=T(_,J);if(_.isDepthTexture)Be=A(_.format===Sa,_.type),_e&&(N?t.texStorage2D(n.TEXTURE_2D,1,Be,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Be,J.width,J.height,0,oe,Me,null));else if(_.isDataTexture)if(Fe.length>0){N&&_e&&t.texStorage2D(n.TEXTURE_2D,pe,Be,Fe[0].width,Fe[0].height);for(let de=0,ae=Fe.length;de<ae;de++)ye=Fe[de],N?be&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ye.width,ye.height,oe,Me,ye.data):t.texImage2D(n.TEXTURE_2D,de,Be,ye.width,ye.height,0,oe,Me,ye.data);_.generateMipmaps=!1}else N?(_e&&t.texStorage2D(n.TEXTURE_2D,pe,Be,J.width,J.height),be&&ot(_,J,oe,Me)):t.texImage2D(n.TEXTURE_2D,0,Be,J.width,J.height,0,oe,Me,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){N&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Be,Fe[0].width,Fe[0].height,J.depth);for(let de=0,ae=Fe.length;de<ae;de++)if(ye=Fe[de],_.format!==un)if(oe!==null)if(N){if(be)if(_.layerUpdates.size>0){const Ie=qh(ye.width,ye.height,_.format,_.type);for(const $e of _.layerUpdates){const yt=ye.data.subarray($e*Ie/ye.data.BYTES_PER_ELEMENT,($e+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,$e,ye.width,ye.height,1,oe,yt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ye.width,ye.height,J.depth,oe,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Be,ye.width,ye.height,J.depth,0,ye.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ye.width,ye.height,J.depth,oe,Me,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Be,ye.width,ye.height,J.depth,0,oe,Me,ye.data)}else{N&&_e&&t.texStorage2D(n.TEXTURE_2D,pe,Be,Fe[0].width,Fe[0].height);for(let de=0,ae=Fe.length;de<ae;de++)ye=Fe[de],_.format!==un?oe!==null?N?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ye.width,ye.height,oe,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Be,ye.width,ye.height,0,ye.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?be&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ye.width,ye.height,oe,Me,ye.data):t.texImage2D(n.TEXTURE_2D,de,Be,ye.width,ye.height,0,oe,Me,ye.data)}else if(_.isDataArrayTexture)if(N){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Be,J.width,J.height,J.depth),be)if(_.layerUpdates.size>0){const de=qh(J.width,J.height,_.format,_.type);for(const ae of _.layerUpdates){const Ie=J.data.subarray(ae*de/J.data.BYTES_PER_ELEMENT,(ae+1)*de/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,J.width,J.height,1,oe,Me,Ie)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,Me,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,J.width,J.height,J.depth,0,oe,Me,J.data);else if(_.isData3DTexture)N?(_e&&t.texStorage3D(n.TEXTURE_3D,pe,Be,J.width,J.height,J.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,Me,J.data)):t.texImage3D(n.TEXTURE_3D,0,Be,J.width,J.height,J.depth,0,oe,Me,J.data);else if(_.isFramebufferTexture){if(_e)if(N)t.texStorage2D(n.TEXTURE_2D,pe,Be,J.width,J.height);else{let de=J.width,ae=J.height;for(let Ie=0;Ie<pe;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Be,de,ae,0,oe,Me,null),de>>=1,ae>>=1}}else if(Fe.length>0){if(N&&_e){const de=he(Fe[0]);t.texStorage2D(n.TEXTURE_2D,pe,Be,de.width,de.height)}for(let de=0,ae=Fe.length;de<ae;de++)ye=Fe[de],N?be&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,oe,Me,ye):t.texImage2D(n.TEXTURE_2D,de,Be,oe,Me,ye);_.generateMipmaps=!1}else if(N){if(_e){const de=he(J);t.texStorage2D(n.TEXTURE_2D,pe,Be,de.width,de.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,Me,J)}else t.texImage2D(n.TEXTURE_2D,0,Be,oe,Me,J);x(_)&&m(ee),Pe.__version=Y.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function re(R,_,O){if(_.image.length!==6)return;const ee=Ye(R,_),ce=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+O);const Y=i.get(ce);if(ce.version!==Y.__version||ee===!0){t.activeTexture(n.TEXTURE0+O);const Pe=st.getPrimaries(st.workingColorSpace),ge=_.colorSpace===Ti?null:st.getPrimaries(_.colorSpace),Ue=_.colorSpace===Ti||Pe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const De=_.isCompressedTexture||_.image[0].isCompressedTexture,J=_.image[0]&&_.image[0].isDataTexture,oe=[];for(let ae=0;ae<6;ae++)!De&&!J?oe[ae]=b(_.image[ae],!0,s.maxCubemapSize):oe[ae]=J?_.image[ae].image:_.image[ae],oe[ae]=se(_,oe[ae]);const Me=oe[0],Be=a.convert(_.format,_.colorSpace),ye=a.convert(_.type),Fe=y(_.internalFormat,Be,ye,_.colorSpace),N=_.isVideoTexture!==!0,_e=Y.__version===void 0||ee===!0,be=ce.dataReady;let pe=T(_,Me);Xe(n.TEXTURE_CUBE_MAP,_);let de;if(De){N&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Fe,Me.width,Me.height);for(let ae=0;ae<6;ae++){de=oe[ae].mipmaps;for(let Ie=0;Ie<de.length;Ie++){const $e=de[Ie];_.format!==un?Be!==null?N?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,$e.width,$e.height,Be,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,Fe,$e.width,$e.height,0,$e.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,$e.width,$e.height,Be,ye,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,Fe,$e.width,$e.height,0,Be,ye,$e.data)}}}else{if(de=_.mipmaps,N&&_e){de.length>0&&pe++;const ae=he(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Fe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(J){N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,oe[ae].width,oe[ae].height,Be,ye,oe[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Fe,oe[ae].width,oe[ae].height,0,Be,ye,oe[ae].data);for(let Ie=0;Ie<de.length;Ie++){const yt=de[Ie].image[ae].image;N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,yt.width,yt.height,Be,ye,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,Fe,yt.width,yt.height,0,Be,ye,yt.data)}}else{N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Be,ye,oe[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Fe,Be,ye,oe[ae]);for(let Ie=0;Ie<de.length;Ie++){const $e=de[Ie];N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,Be,ye,$e.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,Fe,Be,ye,$e.image[ae])}}}x(_)&&m(n.TEXTURE_CUBE_MAP),Y.__version=ce.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Se(R,_,O,ee,ce,Y){const Pe=a.convert(O.format,O.colorSpace),ge=a.convert(O.type),Ue=y(O.internalFormat,Pe,ge,O.colorSpace),De=i.get(_),J=i.get(O);if(J.__renderTarget=_,!De.__hasExternalTextures){const oe=Math.max(1,_.width>>Y),Me=Math.max(1,_.height>>Y);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Y,Ue,oe,Me,_.depth,0,Pe,ge,null):t.texImage2D(ce,Y,Ue,oe,Me,0,Pe,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),U(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ce,J.__webglTexture,0,W(_)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ce,J.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(R,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,R),_.depthBuffer){const ee=_.depthTexture,ce=ee&&ee.isDepthTexture?ee.type:null,Y=A(_.stencilBuffer,ce),Pe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=W(_);U(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,Y,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Y,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Y,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,R)}else{const ee=_.textures;for(let ce=0;ce<ee.length;ce++){const Y=ee[ce],Pe=a.convert(Y.format,Y.colorSpace),ge=a.convert(Y.type),Ue=y(Y.internalFormat,Pe,ge,Y.colorSpace),De=W(_);O&&U(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Ue,_.width,_.height):U(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Ue,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Q(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(_.depthTexture);ee.__renderTarget=_,(!ee.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),L(_.depthTexture,0);const ce=ee.__webglTexture,Y=W(_);if(_.depthTexture.format===ya)U(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(_.depthTexture.format===Sa)U(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ce(R){const _=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){const ee=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ee){const ce=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ee.removeEventListener("dispose",ce)};ee.addEventListener("dispose",ce),_.__depthDisposeCallback=ce}_.__boundDepthTexture=ee}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const ee=R.texture.mipmaps;ee&&ee.length>0?Q(_.__webglFramebuffer[0],R):Q(_.__webglFramebuffer,R)}else if(O){_.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ee]),_.__webglDepthbuffer[ee]===void 0)_.__webglDepthbuffer[ee]=n.createRenderbuffer(),Re(_.__webglDepthbuffer[ee],R,!1);else{const ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Y)}}else{const ee=R.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Re(_.__webglDepthbuffer,R,!1);else{const ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(R,_,O){const ee=i.get(R);_!==void 0&&Se(ee.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ce(R)}function X(R){const _=R.texture,O=i.get(R),ee=i.get(_);R.addEventListener("dispose",C);const ce=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=_.version,r.memory.textures++),Y){O.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ge]=[];for(let Ue=0;Ue<_.mipmaps.length;Ue++)O.__webglFramebuffer[ge][Ue]=n.createFramebuffer()}else O.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ge=0;ge<_.mipmaps.length;ge++)O.__webglFramebuffer[ge]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ge=0,Ue=ce.length;ge<Ue;ge++){const De=i.get(ce[ge]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&U(R)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ge=0;ge<ce.length;ge++){const Ue=ce[ge];O.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ge]);const De=a.convert(Ue.format,Ue.colorSpace),J=a.convert(Ue.type),oe=y(Ue.internalFormat,De,J,Ue.colorSpace,R.isXRRenderTarget===!0),Me=W(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,oe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,O.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,_);for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ue=0;Ue<_.mipmaps.length;Ue++)Se(O.__webglFramebuffer[ge][Ue],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue);else Se(O.__webglFramebuffer[ge],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);x(_)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ge=0,Ue=ce.length;ge<Ue;ge++){const De=ce[ge],J=i.get(De);let oe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),Xe(oe,De),Se(O.__webglFramebuffer,R,De,n.COLOR_ATTACHMENT0+ge,oe,0),x(De)&&m(oe)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ee.__webglTexture),Xe(ge,_),_.mipmaps&&_.mipmaps.length>0)for(let Ue=0;Ue<_.mipmaps.length;Ue++)Se(O.__webglFramebuffer[Ue],R,_,n.COLOR_ATTACHMENT0,ge,Ue);else Se(O.__webglFramebuffer,R,_,n.COLOR_ATTACHMENT0,ge,0);x(_)&&m(ge),t.unbindTexture()}R.depthBuffer&&Ce(R)}function Z(R){const _=R.textures;for(let O=0,ee=_.length;O<ee;O++){const ce=_[O];if(x(ce)){const Y=v(R),Pe=i.get(ce).__webglTexture;t.bindTexture(Y,Pe),m(Y),t.unbindTexture()}}}const p=[],F=[];function B(R){if(R.samples>0){if(U(R)===!1){const _=R.textures,O=R.width,ee=R.height;let ce=n.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(R),ge=_.length>1;if(ge)for(let De=0;De<_.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ue=R.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let De=0;De<_.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);const J=i.get(_[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,O,ee,0,0,O,ee,ce,n.NEAREST),l===!0&&(p.length=0,F.length=0,p.push(n.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(p.push(Y),F.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,p))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let De=0;De<_.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);const J=i.get(_[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,J,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const _=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function W(R){return Math.min(s.maxSamples,R.samples)}function U(R){const _=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ue(R){const _=r.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function se(R,_){const O=R.colorSpace,ee=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Kt&&O!==Ti&&(st.getTransfer(O)===bt?(ee!==un||ce!==Dn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",O)),_}function he(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=ne,this.setTextureCube=$,this.rebindTextures=ft,this.setupRenderTarget=X,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=U}function E2(n,e){function t(i,s=Ti){let a;const r=st.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===md)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dd)return n.BYTE;if(i===ud)return n.SHORT;if(i===va)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===xd)return n.ALPHA;if(i===gd)return n.RGB;if(i===un)return n.RGBA;if(i===ya)return n.DEPTH_COMPONENT;if(i===Sa)return n.DEPTH_STENCIL;if(i===Mc)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Sc)return n.RG;if(i===Tc)return n.RG_INTEGER;if(i===Ec)return n.RGBA_INTEGER;if(i===Rr||i===Cr||i===Pr||i===Ir)if(r===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Rr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ir)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Rr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ir)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Rl||i===Cl||i===Pl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Al)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Ll||i===Dl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Il||i===Ll)return r===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Dl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Ul||i===Fl||i===kl||i===Ol||i===Bl||i===zl||i===Vl||i===Gl||i===Hl||i===Wl||i===Xl||i===$l||i===ql)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Nl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===jl||i===Kl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Yl)return r===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===Jl||i===Ql||i===ec)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Zl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ma?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const w2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A2=`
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

}`;class R2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Nd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Nn({vertexShader:w2,fragmentShader:A2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new Gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C2 extends Fs{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null;const b=typeof XRWebGLBinding<"u",x=new R2,m={},v=t.getContextAttributes();let y=null,A=null;const T=[],E=[],C=new He;let I=null;const S=new qt;S.viewport=new lt;const M=new qt;M.viewport=new lt;const P=[S,M],k=new Bp;let G=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let re=T[ie];return re===void 0&&(re=new Fo,T[ie]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ie){let re=T[ie];return re===void 0&&(re=new Fo,T[ie]=re),re.getGripSpace()},this.getHand=function(ie){let re=T[ie];return re===void 0&&(re=new Fo,T[ie]=re),re.getHandSpace()};function L(ie){const re=E.indexOf(ie.inputSource);if(re===-1)return;const Se=T[re];Se!==void 0&&(Se.update(ie.inputSource,ie.frame,c||r),Se.dispatchEvent({type:ie.type,data:ie.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ne);for(let ie=0;ie<T.length;ie++){const re=E[ie];re!==null&&(E[ie]=null,T[ie].disconnect(re))}G=null,K=null,x.reset();for(const ie in m)delete m[ie];e.setRenderTarget(y),u=null,d=null,f=null,s=null,A=null,ot.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,Q=null;v.depth&&(Q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Sa:ya,Re=v.stencil?Ma:qi);const Ce={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new ci(d.textureWidth,d.textureHeight,{format:un,type:Dn,depthTexture:new Dd(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new ci(u.framebufferWidth,u.framebufferHeight,{format:un,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(ie){for(let re=0;re<ie.removed.length;re++){const Se=ie.removed[re],Re=E.indexOf(Se);Re>=0&&(E[Re]=null,T[Re].disconnect(Se))}for(let re=0;re<ie.added.length;re++){const Se=ie.added[re];let Re=E.indexOf(Se);if(Re===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=E.length){E.push(Se),Re=Ce;break}else if(E[Ce]===null){E[Ce]=Se,Re=Ce;break}if(Re===-1)break}const Q=T[Re];Q&&Q.connect(Se)}}const $=new D,fe=new D;function le(ie,re,Se){$.setFromMatrixPosition(re.matrixWorld),fe.setFromMatrixPosition(Se.matrixWorld);const Re=$.distanceTo(fe),Q=re.projectionMatrix.elements,Ce=Se.projectionMatrix.elements,ft=Q[14]/(Q[10]-1),X=Q[14]/(Q[10]+1),Z=(Q[9]+1)/Q[5],p=(Q[9]-1)/Q[5],F=(Q[8]-1)/Q[0],B=(Ce[8]+1)/Ce[0],W=ft*F,U=ft*B,ue=Re/(-F+B),se=ue*-F;if(re.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(se),ie.translateZ(ue),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Q[10]===-1)ie.projectionMatrix.copy(re.projectionMatrix),ie.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const he=ft+ue,R=X+ue,_=W-se,O=U+(Re-se),ee=Z*X/R*he,ce=p*X/R*he;ie.projectionMatrix.makePerspective(_,O,ee,ce,he,R),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function Ee(ie,re){re===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(re.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let re=ie.near,Se=ie.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),k.near=M.near=S.near=re,k.far=M.far=S.far=Se,(G!==k.near||K!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,K=k.far),k.layers.mask=ie.layers.mask|6,S.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;const Re=ie.parent,Q=k.cameras;Ee(k,Re);for(let Ce=0;Ce<Q.length;Ce++)Ee(Q[Ce],Re);Q.length===2?le(k,S,M):k.projectionMatrix.copy(S.projectionMatrix),Xe(ie,k,Re)};function Xe(ie,re,Se){Se===null?ie.matrix.copy(re.matrixWorld):(ie.matrix.copy(Se.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(re.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(re.projectionMatrix),ie.projectionMatrixInverse.copy(re.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Rs*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(ie){return m[ie]};let Ye=null;function ct(ie,re){if(h=re.getViewerPose(c||r),g=re,h!==null){const Se=h.views;u!==null&&(e.setRenderTargetFramebuffer(A,u.framebuffer),e.setRenderTarget(A));let Re=!1;Se.length!==k.cameras.length&&(k.cameras.length=0,Re=!0);for(let X=0;X<Se.length;X++){const Z=Se[X];let p=null;if(u!==null)p=u.getViewport(Z);else{const B=f.getViewSubImage(d,Z);p=B.viewport,X===0&&(e.setRenderTargetTextures(A,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(A))}let F=P[X];F===void 0&&(F=new qt,F.layers.enable(X),F.viewport=new lt,P[X]=F),F.matrix.fromArray(Z.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(Z.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(p.x,p.y,p.width,p.height),X===0&&(k.matrix.copy(F.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Re===!0&&k.cameras.push(F)}const Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();const X=f.getDepthInformation(Se[0]);X&&X.isValid&&X.texture&&x.init(X,s.renderState)}if(Q&&Q.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let X=0;X<Se.length;X++){const Z=Se[X].camera;if(Z){let p=m[Z];p||(p=new Nd,m[Z]=p);const F=f.getCameraImage(Z);p.sourceTexture=F}}}}for(let Se=0;Se<T.length;Se++){const Re=E[Se],Q=T[Se];Re!==null&&Q!==void 0&&Q.update(Re,re,c||r)}Ye&&Ye(ie,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const ot=new zd;ot.setAnimationLoop(ct),this.setAnimationLoop=function(ie){Ye=ie},this.dispose=function(){}}}const Oi=new gn,P2=new qe;function I2(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Ed(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,v,y,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(x,m):m.isMeshToonMaterial?(a(x,m),f(x,m)):m.isMeshPhongMaterial?(a(x,m),h(x,m)):m.isMeshStandardMaterial?(a(x,m),d(x,m),m.isMeshPhysicalMaterial&&u(x,m,A)):m.isMeshMatcapMaterial?(a(x,m),g(x,m)):m.isMeshDepthMaterial?a(x,m):m.isMeshDistanceMaterial?(a(x,m),b(x,m)):m.isMeshNormalMaterial?a(x,m):m.isLineBasicMaterial?(r(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,v,y):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Bt&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Bt&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,A=v.envMapRotation;y&&(x.envMap.value=y,Oi.copy(A),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),x.envMapRotation.value.setFromMatrix4(P2.makeRotationFromEuler(Oi)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function r(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,v,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=y*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function u(x,m,v){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bt&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function b(x,m){const v=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function L2(n,e,t,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const A=y.program;i.uniformBlockBinding(v,A)}function c(v,y){let A=s[v.id];A===void 0&&(g(v),A=h(v),s[v.id]=A,v.addEventListener("dispose",x));const T=y.program;i.updateUBOMapping(v,T);const E=e.render.frame;a[v.id]!==E&&(d(v),a[v.id]=E)}function h(v){const y=f();v.__bindingPointIndex=y;const A=n.createBuffer(),T=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,A),A}function f(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=s[v.id],A=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,C=A.length;E<C;E++){const I=Array.isArray(A[E])?A[E]:[A[E]];for(let S=0,M=I.length;S<M;S++){const P=I[S];if(u(P,E,S,T)===!0){const k=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let K=0;for(let L=0;L<G.length;L++){const z=G[L],ne=b(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,k+K,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,K),K+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,A,T){const E=v.value,C=y+"_"+A;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{const I=T[C];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[C]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(v){const y=v.uniforms;let A=0;const T=16;for(let C=0,I=y.length;C<I;C++){const S=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,P=S.length;M<P;M++){const k=S[M],G=Array.isArray(k.value)?k.value:[k.value];for(let K=0,L=G.length;K<L;K++){const z=G[K],ne=b(z),$=A%T,fe=$%ne.boundary,le=$+fe;A+=fe,le!==0&&T-le<ne.storage&&(A+=T-le),k.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=A,A+=ne.storage}}}const E=A%T;return E>0&&(A+=T-E),v.__size=A,v.__cache={},this}function b(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ke("WebGLRenderer: Unsupported uniform value type.",v),y}function x(v){const y=v.target;y.removeEventListener("dispose",x);const A=r.indexOf(y.__bindingPointIndex);r.splice(A,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);r=[],s={},a={}}return{bind:l,update:c,dispose:m}}const D2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let ei=null;function N2(){return ei===null&&(ei=new Cc(D2,32,32,Sc,ji),ei.minFilter=jt,ei.magFilter=jt,ei.wrapS=Hn,ei.wrapT=Hn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}class U2{constructor(e={}){const{canvas:t=S0(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const g=new Set([Ec,Tc,yc]),b=new Set([Dn,qi,va,Ma,_c,vc]),x=new Uint32Array(4),m=new Int32Array(4);let v=null,y=null;const A=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1;this._outputColorSpace=zt;let I=0,S=0,M=null,P=-1,k=null;const G=new lt,K=new lt;let L=null;const z=new xe(0);let ne=0,$=t.width,fe=t.height,le=1,Ee=null,Xe=null;const Ye=new lt(0,0,$,fe),ct=new lt(0,0,$,fe);let ot=!1;const ie=new Ic;let re=!1,Se=!1;const Re=new qe,Q=new D,Ce=new lt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function Z(){return M===null?le:1}let p=i;function F(w,V){return t.getContext(w,V)}try{const w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xc}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),p===null){const V="webgl2";if(p=F(V,w),p===null)throw F(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let B,W,U,ue,se,he,R,_,O,ee,ce,Y,Pe,ge,Ue,De,J,oe,Me,Be,ye,Fe,N,_e;function be(){B=new H1(p),B.init(),Fe=new E2(p,B),W=new N1(p,B,e,Fe),U=new S2(p,B),W.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),ue=new $1(p),se=new h2,he=new T2(p,B,U,se,W,Fe,ue),R=new F1(E),_=new G1(E),O=new Kp(p),N=new L1(p,O),ee=new W1(p,O,ue,N),ce=new Y1(p,ee,O,ue),Me=new q1(p,W,he),De=new U1(se),Y=new c2(E,R,_,B,W,N,De),Pe=new I2(E,se),ge=new d2,Ue=new b2(B),oe=new I1(E,R,_,U,ce,u,l),J=new M2(E,ce,W),_e=new L2(p,ue,W,U),Be=new D1(p,B,ue),ye=new X1(p,B,ue),ue.programs=Y.programs,E.capabilities=W,E.extensions=B,E.properties=se,E.renderLists=ge,E.shadowMap=J,E.state=U,E.info=ue}be();const pe=new C2(E,p);this.xr=pe,this.getContext=function(){return p},this.getContextAttributes=function(){return p.getContextAttributes()},this.forceContextLoss=function(){const w=B.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=B.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(w){w!==void 0&&(le=w,this.setSize($,fe,!1))},this.getSize=function(w){return w.set($,fe)},this.setSize=function(w,V,q=!0){if(pe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,fe=V,t.width=Math.floor(w*le),t.height=Math.floor(V*le),q===!0&&(t.style.width=w+"px",t.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set($*le,fe*le).floor()},this.setDrawingBufferSize=function(w,V,q){$=w,fe=V,le=q,t.width=Math.floor(w*q),t.height=Math.floor(V*q),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(Ye)},this.setViewport=function(w,V,q,j){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,V,q,j),U.viewport(G.copy(Ye).multiplyScalar(le).round())},this.getScissor=function(w){return w.copy(ct)},this.setScissor=function(w,V,q,j){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,V,q,j),U.scissor(K.copy(ct).multiplyScalar(le).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(w){U.setScissorTest(ot=w)},this.setOpaqueSort=function(w){Ee=w},this.setTransparentSort=function(w){Xe=w},this.getClearColor=function(w){return w.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,q=!0){let j=0;if(w){let H=!1;if(M!==null){const me=M.texture.format;H=g.has(me)}if(H){const me=M.texture.type,Te=b.has(me),Le=oe.getClearColor(),Ae=oe.getClearAlpha(),Ge=Le.r,We=Le.g,ze=Le.b;Te?(x[0]=Ge,x[1]=We,x[2]=ze,x[3]=Ae,p.clearBufferuiv(p.COLOR,0,x)):(m[0]=Ge,m[1]=We,m[2]=ze,m[3]=Ae,p.clearBufferiv(p.COLOR,0,m))}else j|=p.COLOR_BUFFER_BIT}V&&(j|=p.DEPTH_BUFFER_BIT),q&&(j|=p.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),p.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),oe.dispose(),ge.dispose(),Ue.dispose(),se.dispose(),R.dispose(),_.dispose(),ce.dispose(),N.dispose(),_e.dispose(),Y.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",$c),pe.removeEventListener("sessionend",qc),Ii.stop()};function de(w){w.preventDefault(),Br("WebGLRenderer: Context Lost."),C=!0}function ae(){Br("WebGLRenderer: Context Restored."),C=!1;const w=ue.autoReset,V=J.enabled,q=J.autoUpdate,j=J.needsUpdate,H=J.type;be(),ue.autoReset=w,J.enabled=V,J.autoUpdate=q,J.needsUpdate=j,J.type=H}function Ie(w){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $e(w){const V=w.target;V.removeEventListener("dispose",$e),yt(V)}function yt(w){pt(w),se.remove(w)}function pt(w){const V=se.get(w).programs;V!==void 0&&(V.forEach(function(q){Y.releaseProgram(q)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,q,j,H,me){V===null&&(V=ft);const Te=H.isMesh&&H.matrixWorld.determinant()<0,Le=Mu(w,V,q,j,H);U.setMaterial(j,Te);let Ae=q.index,Ge=1;if(j.wireframe===!0){if(Ae=ee.getWireframeAttribute(q),Ae===void 0)return;Ge=2}const We=q.drawRange,ze=q.attributes.position;let nt=We.start*Ge,mt=(We.start+We.count)*Ge;me!==null&&(nt=Math.max(nt,me.start*Ge),mt=Math.min(mt,(me.start+me.count)*Ge)),Ae!==null?(nt=Math.max(nt,0),mt=Math.min(mt,Ae.count)):ze!=null&&(nt=Math.max(nt,0),mt=Math.min(mt,ze.count));const At=mt-nt;if(At<0||At===1/0)return;N.setup(H,j,Le,q,Ae);let Rt,_t=Be;if(Ae!==null&&(Rt=O.get(Ae),_t=ye,_t.setIndex(Rt)),H.isMesh)j.wireframe===!0?(U.setLineWidth(j.wireframeLinewidth*Z()),_t.setMode(p.LINES)):_t.setMode(p.TRIANGLES);else if(H.isLine){let Ve=j.linewidth;Ve===void 0&&(Ve=1),U.setLineWidth(Ve*Z()),H.isLineSegments?_t.setMode(p.LINES):H.isLineLoop?_t.setMode(p.LINE_LOOP):_t.setMode(p.LINE_STRIP)}else H.isPoints?_t.setMode(p.POINTS):H.isSprite&&_t.setMode(p.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Aa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))_t.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ve=H._multiDrawStarts,Tt=H._multiDrawCounts,ht=H._multiDrawCount,an=Ae?O.get(Ae).bytesPerElement:1,Zi=se.get(j).currentProgram.getUniforms();for(let rn=0;rn<ht;rn++)Zi.setValue(p,"_gl_DrawID",rn),_t.render(Ve[rn]/an,Tt[rn])}else if(H.isInstancedMesh)_t.renderInstances(nt,At,H.count);else if(q.isInstancedBufferGeometry){const Ve=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,Ve);_t.renderInstances(nt,At,Tt)}else _t.render(nt,At)};function On(w,V,q){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=Bt,w.needsUpdate=!0,za(w,V,q),w.side=oi,w.needsUpdate=!0,za(w,V,q),w.side=dn):za(w,V,q)}this.compile=function(w,V,q=null){q===null&&(q=w),y=Ue.get(q),y.init(V),T.push(y),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),w!==q&&w.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),y.setupLights();const j=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const me=H.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){const Le=me[Te];On(Le,q,H),j.add(Le)}else On(me,q,H),j.add(me)}),y=T.pop(),j},this.compileAsync=function(w,V,q=null){const j=this.compile(w,V,q);return new Promise(H=>{function me(){if(j.forEach(function(Te){se.get(Te).currentProgram.isReady()&&j.delete(Te)}),j.size===0){H(w);return}setTimeout(me,10)}B.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Tn=null;function vu(w){Tn&&Tn(w)}function $c(){Ii.stop()}function qc(){Ii.start()}const Ii=new zd;Ii.setAnimationLoop(vu),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(w){Tn=w,pe.setAnimationLoop(w),w===null?Ii.stop():Ii.start()},pe.addEventListener("sessionstart",$c),pe.addEventListener("sessionend",qc),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(V),V=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,V,M),y=Ue.get(w,T.length),y.init(V),T.push(y),Re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ie.setFromProjectionMatrix(Re,Wn,V.reversedDepth),Se=this.localClippingEnabled,re=De.init(this.clippingPlanes,Se),v=ge.get(w,A.length),v.init(),A.push(v),pe.enabled===!0&&pe.isPresenting===!0){const me=E.xr.getDepthSensingMesh();me!==null&&uo(me,V,-1/0,E.sortObjects)}uo(w,V,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(Ee,Xe),X=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,X&&oe.addToRenderList(v,w),this.info.render.frame++,re===!0&&De.beginShadows();const q=y.state.shadowsArray;J.render(q,w,V),re===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=v.opaque,H=v.transmissive;if(y.setupLights(),V.isArrayCamera){const me=V.cameras;if(H.length>0)for(let Te=0,Le=me.length;Te<Le;Te++){const Ae=me[Te];jc(j,H,w,Ae)}X&&oe.render(w);for(let Te=0,Le=me.length;Te<Le;Te++){const Ae=me[Te];Yc(v,w,Ae,Ae.viewport)}}else H.length>0&&jc(j,H,w,V),X&&oe.render(w),Yc(v,w,V);M!==null&&S===0&&(he.updateMultisampleRenderTarget(M),he.updateRenderTargetMipmap(M)),w.isScene===!0&&w.onAfterRender(E,w,V),N.resetDefaultState(),P=-1,k=null,T.pop(),T.length>0?(y=T[T.length-1],re===!0&&De.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function uo(w,V,q,j){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ie.intersectsSprite(w)){j&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Re);const Te=ce.update(w),Le=w.material;Le.visible&&v.push(w,Te,Le,q,Ce.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ie.intersectsObject(w))){const Te=ce.update(w),Le=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ce.copy(Te.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(Re)),Array.isArray(Le)){const Ae=Te.groups;for(let Ge=0,We=Ae.length;Ge<We;Ge++){const ze=Ae[Ge],nt=Le[ze.materialIndex];nt&&nt.visible&&v.push(w,Te,nt,q,Ce.z,ze)}}else Le.visible&&v.push(w,Te,Le,q,Ce.z,null)}}const me=w.children;for(let Te=0,Le=me.length;Te<Le;Te++)uo(me[Te],V,q,j)}function Yc(w,V,q,j){const{opaque:H,transmissive:me,transparent:Te}=w;y.setupLightsView(q),re===!0&&De.setGlobalState(E.clippingPlanes,q),j&&U.viewport(G.copy(j)),H.length>0&&Ba(H,V,q),me.length>0&&Ba(me,V,q),Te.length>0&&Ba(Te,V,q),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function jc(w,V,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[j.id]===void 0&&(y.state.transmissionRenderTarget[j.id]=new ci(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?ji:Dn,minFilter:ii,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const me=y.state.transmissionRenderTarget[j.id],Te=j.viewport||G;me.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);const Le=E.getRenderTarget(),Ae=E.getActiveCubeFace(),Ge=E.getActiveMipmapLevel();E.setRenderTarget(me),E.getClearColor(z),ne=E.getClearAlpha(),ne<1&&E.setClearColor(16777215,.5),E.clear(),X&&oe.render(q);const We=E.toneMapping;E.toneMapping=Ri;const ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),y.setupLightsView(j),re===!0&&De.setGlobalState(E.clippingPlanes,j),Ba(w,q,j),he.updateMultisampleRenderTarget(me),he.updateRenderTargetMipmap(me),B.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let mt=0,At=V.length;mt<At;mt++){const Rt=V[mt],{object:_t,geometry:Ve,material:Tt,group:ht}=Rt;if(Tt.side===dn&&_t.layers.test(j.layers)){const an=Tt.side;Tt.side=Bt,Tt.needsUpdate=!0,Kc(_t,q,j,Ve,Tt,ht),Tt.side=an,Tt.needsUpdate=!0,nt=!0}}nt===!0&&(he.updateMultisampleRenderTarget(me),he.updateRenderTargetMipmap(me))}E.setRenderTarget(Le,Ae,Ge),E.setClearColor(z,ne),ze!==void 0&&(j.viewport=ze),E.toneMapping=We}function Ba(w,V,q){const j=V.isScene===!0?V.overrideMaterial:null;for(let H=0,me=w.length;H<me;H++){const Te=w[H],{object:Le,geometry:Ae,group:Ge}=Te;let We=Te.material;We.allowOverride===!0&&j!==null&&(We=j),Le.layers.test(q.layers)&&Kc(Le,V,q,Ae,We,Ge)}}function Kc(w,V,q,j,H,me){w.onBeforeRender(E,V,q,j,H,me),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(E,V,q,j,w,me),H.transparent===!0&&H.side===dn&&H.forceSinglePass===!1?(H.side=Bt,H.needsUpdate=!0,E.renderBufferDirect(q,V,j,H,w,me),H.side=oi,H.needsUpdate=!0,E.renderBufferDirect(q,V,j,H,w,me),H.side=dn):E.renderBufferDirect(q,V,j,H,w,me),w.onAfterRender(E,V,q,j,H,me)}function za(w,V,q){V.isScene!==!0&&(V=ft);const j=se.get(w),H=y.state.lights,me=y.state.shadowsArray,Te=H.state.version,Le=Y.getParameters(w,H.state,me,V,q),Ae=Y.getProgramCacheKey(Le);let Ge=j.programs;j.environment=w.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(w.isMeshStandardMaterial?_:R).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",$e),Ge=new Map,j.programs=Ge);let We=Ge.get(Ae);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===Te)return Jc(w,Le),We}else Le.uniforms=Y.getUniforms(w),w.onBeforeCompile(Le,E),We=Y.acquireProgram(Le,Ae),Ge.set(Ae,We),j.uniforms=Le.uniforms;const ze=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=De.uniform),Jc(w,Le),j.needsLights=Su(w),j.lightsStateVersion=Te,j.needsLights&&(ze.ambientLightColor.value=H.state.ambient,ze.lightProbe.value=H.state.probe,ze.directionalLights.value=H.state.directional,ze.directionalLightShadows.value=H.state.directionalShadow,ze.spotLights.value=H.state.spot,ze.spotLightShadows.value=H.state.spotShadow,ze.rectAreaLights.value=H.state.rectArea,ze.ltc_1.value=H.state.rectAreaLTC1,ze.ltc_2.value=H.state.rectAreaLTC2,ze.pointLights.value=H.state.point,ze.pointLightShadows.value=H.state.pointShadow,ze.hemisphereLights.value=H.state.hemi,ze.directionalShadowMap.value=H.state.directionalShadowMap,ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ze.spotShadowMap.value=H.state.spotShadowMap,ze.spotLightMatrix.value=H.state.spotLightMatrix,ze.spotLightMap.value=H.state.spotLightMap,ze.pointShadowMap.value=H.state.pointShadowMap,ze.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function Zc(w){if(w.uniformsList===null){const V=w.currentProgram.getUniforms();w.uniformsList=Nr.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Jc(w,V){const q=se.get(w);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function Mu(w,V,q,j,H){V.isScene!==!0&&(V=ft),he.resetTextureUnits();const me=V.fog,Te=j.isMeshStandardMaterial?V.environment:null,Le=M===null?E.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Kt,Ae=(j.isMeshStandardMaterial?_:R).get(j.envMap||Te),Ge=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,We=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ze=!!q.morphAttributes.position,nt=!!q.morphAttributes.normal,mt=!!q.morphAttributes.color;let At=Ri;j.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(At=E.toneMapping);const Rt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=Rt!==void 0?Rt.length:0,Ve=se.get(j),Tt=y.state.lights;if(re===!0&&(Se===!0||w!==k)){const Zt=w===k&&j.id===P;De.setState(j,w,Zt)}let ht=!1;j.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Tt.state.version||Ve.outputColorSpace!==Le||H.isBatchedMesh&&Ve.batching===!1||!H.isBatchedMesh&&Ve.batching===!0||H.isBatchedMesh&&Ve.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ve.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ve.instancing===!1||!H.isInstancedMesh&&Ve.instancing===!0||H.isSkinnedMesh&&Ve.skinning===!1||!H.isSkinnedMesh&&Ve.skinning===!0||H.isInstancedMesh&&Ve.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ve.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ve.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ve.instancingMorph===!1&&H.morphTexture!==null||Ve.envMap!==Ae||j.fog===!0&&Ve.fog!==me||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==De.numPlanes||Ve.numIntersection!==De.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==We||Ve.morphTargets!==ze||Ve.morphNormals!==nt||Ve.morphColors!==mt||Ve.toneMapping!==At||Ve.morphTargetsCount!==_t)&&(ht=!0):(ht=!0,Ve.__version=j.version);let an=Ve.currentProgram;ht===!0&&(an=za(j,V,H));let Zi=!1,rn=!1,Gs=!1;const Et=an.getUniforms(),tn=Ve.uniforms;if(U.useProgram(an.program)&&(Zi=!0,rn=!0,Gs=!0),j.id!==P&&(P=j.id,rn=!0),Zi||k!==w){U.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Et.setValue(p,"projectionMatrix",w.projectionMatrix),Et.setValue(p,"viewMatrix",w.matrixWorldInverse);const nn=Et.map.cameraPosition;nn!==void 0&&nn.setValue(p,Q.setFromMatrixPosition(w.matrixWorld)),W.logarithmicDepthBuffer&&Et.setValue(p,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Et.setValue(p,"isOrthographic",w.isOrthographicCamera===!0),k!==w&&(k=w,rn=!0,Gs=!0)}if(H.isSkinnedMesh){Et.setOptional(p,H,"bindMatrix"),Et.setOptional(p,H,"bindMatrixInverse");const Zt=H.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Et.setValue(p,"boneTexture",Zt.boneTexture,he))}H.isBatchedMesh&&(Et.setOptional(p,H,"batchingTexture"),Et.setValue(p,"batchingTexture",H._matricesTexture,he),Et.setOptional(p,H,"batchingIdTexture"),Et.setValue(p,"batchingIdTexture",H._indirectTexture,he),Et.setOptional(p,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(p,"batchingColorTexture",H._colorsTexture,he));const bn=q.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Me.update(H,q,an),(rn||Ve.receiveShadow!==H.receiveShadow)&&(Ve.receiveShadow=H.receiveShadow,Et.setValue(p,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(tn.envMap.value=Ae,tn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(tn.envMapIntensity.value=V.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=N2()),rn&&(Et.setValue(p,"toneMappingExposure",E.toneMappingExposure),Ve.needsLights&&yu(tn,Gs),me&&j.fog===!0&&Pe.refreshFogUniforms(tn,me),Pe.refreshMaterialUniforms(tn,j,le,fe,y.state.transmissionRenderTarget[w.id]),Nr.upload(p,Zc(Ve),tn,he)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Nr.upload(p,Zc(Ve),tn,he),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Et.setValue(p,"center",H.center),Et.setValue(p,"modelViewMatrix",H.modelViewMatrix),Et.setValue(p,"normalMatrix",H.normalMatrix),Et.setValue(p,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Zt=j.uniformsGroups;for(let nn=0,po=Zt.length;nn<po;nn++){const Li=Zt[nn];_e.update(Li,an),_e.bind(Li,an)}}return an}function yu(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Su(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(w,V,q){const j=se.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),se.get(w.texture).__webglTexture=V,se.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){const q=se.get(w);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};const Tu=p.createFramebuffer();this.setRenderTarget=function(w,V=0,q=0){M=w,I=V,S=q;let j=!0,H=null,me=!1,Te=!1;if(w){const Ae=se.get(w);if(Ae.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(p.FRAMEBUFFER,null),j=!1;else if(Ae.__webglFramebuffer===void 0)he.setupRenderTarget(w);else if(Ae.__hasExternalTextures)he.rebindTextures(w,se.get(w.texture).__webglTexture,se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ze=w.depthTexture;if(Ae.__boundDepthTexture!==ze){if(ze!==null&&se.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(w)}}const Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);const We=se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[V])?H=We[V][q]:H=We[V],me=!0):w.samples>0&&he.useMultisampledRTT(w)===!1?H=se.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?H=We[q]:H=We,G.copy(w.viewport),K.copy(w.scissor),L=w.scissorTest}else G.copy(Ye).multiplyScalar(le).floor(),K.copy(ct).multiplyScalar(le).floor(),L=ot;if(q!==0&&(H=Tu),U.bindFramebuffer(p.FRAMEBUFFER,H)&&j&&U.drawBuffers(w,H),U.viewport(G),U.scissor(K),U.setScissorTest(L),me){const Ae=se.get(w.texture);p.framebufferTexture2D(p.FRAMEBUFFER,p.COLOR_ATTACHMENT0,p.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ae.__webglTexture,q)}else if(Te){const Ae=V;for(let Ge=0;Ge<w.textures.length;Ge++){const We=se.get(w.textures[Ge]);p.framebufferTextureLayer(p.FRAMEBUFFER,p.COLOR_ATTACHMENT0+Ge,We.__webglTexture,q,Ae)}}else if(w!==null&&q!==0){const Ae=se.get(w.texture);p.framebufferTexture2D(p.FRAMEBUFFER,p.COLOR_ATTACHMENT0,p.TEXTURE_2D,Ae.__webglTexture,q)}P=-1},this.readRenderTargetPixels=function(w,V,q,j,H,me,Te,Le=0){if(!(w&&w.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae){U.bindFramebuffer(p.FRAMEBUFFER,Ae);try{const Ge=w.textures[Le],We=Ge.format,ze=Ge.type;if(!W.textureFormatReadable(We)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(ze)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-j&&q>=0&&q<=w.height-H&&(w.textures.length>1&&p.readBuffer(p.COLOR_ATTACHMENT0+Le),p.readPixels(V,q,j,H,Fe.convert(We),Fe.convert(ze),me))}finally{const Ge=M!==null?se.get(M).__webglFramebuffer:null;U.bindFramebuffer(p.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,V,q,j,H,me,Te,Le=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae)if(V>=0&&V<=w.width-j&&q>=0&&q<=w.height-H){U.bindFramebuffer(p.FRAMEBUFFER,Ae);const Ge=w.textures[Le],We=Ge.format,ze=Ge.type;if(!W.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=p.createBuffer();p.bindBuffer(p.PIXEL_PACK_BUFFER,nt),p.bufferData(p.PIXEL_PACK_BUFFER,me.byteLength,p.STREAM_READ),w.textures.length>1&&p.readBuffer(p.COLOR_ATTACHMENT0+Le),p.readPixels(V,q,j,H,Fe.convert(We),Fe.convert(ze),0);const mt=M!==null?se.get(M).__webglFramebuffer:null;U.bindFramebuffer(p.FRAMEBUFFER,mt);const At=p.fenceSync(p.SYNC_GPU_COMMANDS_COMPLETE,0);return p.flush(),await T0(p,At,4),p.bindBuffer(p.PIXEL_PACK_BUFFER,nt),p.getBufferSubData(p.PIXEL_PACK_BUFFER,0,me),p.deleteBuffer(nt),p.deleteSync(At),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,q=0){const j=Math.pow(2,-q),H=Math.floor(w.image.width*j),me=Math.floor(w.image.height*j),Te=V!==null?V.x:0,Le=V!==null?V.y:0;he.setTexture2D(w,0),p.copyTexSubImage2D(p.TEXTURE_2D,q,0,0,Te,Le,H,me),U.unbindTexture()};const Eu=p.createFramebuffer(),wu=p.createFramebuffer();this.copyTextureToTexture=function(w,V,q=null,j=null,H=0,me=null){me===null&&(H!==0?(Aa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=H,H=0):me=0);let Te,Le,Ae,Ge,We,ze,nt,mt,At;const Rt=w.isCompressedTexture?w.mipmaps[me]:w.image;if(q!==null)Te=q.max.x-q.min.x,Le=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,We=q.min.y,ze=q.isBox3?q.min.z:0;else{const bn=Math.pow(2,-H);Te=Math.floor(Rt.width*bn),Le=Math.floor(Rt.height*bn),w.isDataArrayTexture?Ae=Rt.depth:w.isData3DTexture?Ae=Math.floor(Rt.depth*bn):Ae=1,Ge=0,We=0,ze=0}j!==null?(nt=j.x,mt=j.y,At=j.z):(nt=0,mt=0,At=0);const _t=Fe.convert(V.format),Ve=Fe.convert(V.type);let Tt;V.isData3DTexture?(he.setTexture3D(V,0),Tt=p.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(he.setTexture2DArray(V,0),Tt=p.TEXTURE_2D_ARRAY):(he.setTexture2D(V,0),Tt=p.TEXTURE_2D),p.pixelStorei(p.UNPACK_FLIP_Y_WEBGL,V.flipY),p.pixelStorei(p.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),p.pixelStorei(p.UNPACK_ALIGNMENT,V.unpackAlignment);const ht=p.getParameter(p.UNPACK_ROW_LENGTH),an=p.getParameter(p.UNPACK_IMAGE_HEIGHT),Zi=p.getParameter(p.UNPACK_SKIP_PIXELS),rn=p.getParameter(p.UNPACK_SKIP_ROWS),Gs=p.getParameter(p.UNPACK_SKIP_IMAGES);p.pixelStorei(p.UNPACK_ROW_LENGTH,Rt.width),p.pixelStorei(p.UNPACK_IMAGE_HEIGHT,Rt.height),p.pixelStorei(p.UNPACK_SKIP_PIXELS,Ge),p.pixelStorei(p.UNPACK_SKIP_ROWS,We),p.pixelStorei(p.UNPACK_SKIP_IMAGES,ze);const Et=w.isDataArrayTexture||w.isData3DTexture,tn=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){const bn=se.get(w),Zt=se.get(V),nn=se.get(bn.__renderTarget),po=se.get(Zt.__renderTarget);U.bindFramebuffer(p.READ_FRAMEBUFFER,nn.__webglFramebuffer),U.bindFramebuffer(p.DRAW_FRAMEBUFFER,po.__webglFramebuffer);for(let Li=0;Li<Ae;Li++)Et&&(p.framebufferTextureLayer(p.READ_FRAMEBUFFER,p.COLOR_ATTACHMENT0,se.get(w).__webglTexture,H,ze+Li),p.framebufferTextureLayer(p.DRAW_FRAMEBUFFER,p.COLOR_ATTACHMENT0,se.get(V).__webglTexture,me,At+Li)),p.blitFramebuffer(Ge,We,Te,Le,nt,mt,Te,Le,p.DEPTH_BUFFER_BIT,p.NEAREST);U.bindFramebuffer(p.READ_FRAMEBUFFER,null),U.bindFramebuffer(p.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||se.has(w)){const bn=se.get(w),Zt=se.get(V);U.bindFramebuffer(p.READ_FRAMEBUFFER,Eu),U.bindFramebuffer(p.DRAW_FRAMEBUFFER,wu);for(let nn=0;nn<Ae;nn++)Et?p.framebufferTextureLayer(p.READ_FRAMEBUFFER,p.COLOR_ATTACHMENT0,bn.__webglTexture,H,ze+nn):p.framebufferTexture2D(p.READ_FRAMEBUFFER,p.COLOR_ATTACHMENT0,p.TEXTURE_2D,bn.__webglTexture,H),tn?p.framebufferTextureLayer(p.DRAW_FRAMEBUFFER,p.COLOR_ATTACHMENT0,Zt.__webglTexture,me,At+nn):p.framebufferTexture2D(p.DRAW_FRAMEBUFFER,p.COLOR_ATTACHMENT0,p.TEXTURE_2D,Zt.__webglTexture,me),H!==0?p.blitFramebuffer(Ge,We,Te,Le,nt,mt,Te,Le,p.COLOR_BUFFER_BIT,p.NEAREST):tn?p.copyTexSubImage3D(Tt,me,nt,mt,At+nn,Ge,We,Te,Le):p.copyTexSubImage2D(Tt,me,nt,mt,Ge,We,Te,Le);U.bindFramebuffer(p.READ_FRAMEBUFFER,null),U.bindFramebuffer(p.DRAW_FRAMEBUFFER,null)}else tn?w.isDataTexture||w.isData3DTexture?p.texSubImage3D(Tt,me,nt,mt,At,Te,Le,Ae,_t,Ve,Rt.data):V.isCompressedArrayTexture?p.compressedTexSubImage3D(Tt,me,nt,mt,At,Te,Le,Ae,_t,Rt.data):p.texSubImage3D(Tt,me,nt,mt,At,Te,Le,Ae,_t,Ve,Rt):w.isDataTexture?p.texSubImage2D(p.TEXTURE_2D,me,nt,mt,Te,Le,_t,Ve,Rt.data):w.isCompressedTexture?p.compressedTexSubImage2D(p.TEXTURE_2D,me,nt,mt,Rt.width,Rt.height,_t,Rt.data):p.texSubImage2D(p.TEXTURE_2D,me,nt,mt,Te,Le,_t,Ve,Rt);p.pixelStorei(p.UNPACK_ROW_LENGTH,ht),p.pixelStorei(p.UNPACK_IMAGE_HEIGHT,an),p.pixelStorei(p.UNPACK_SKIP_PIXELS,Zi),p.pixelStorei(p.UNPACK_SKIP_ROWS,rn),p.pixelStorei(p.UNPACK_SKIP_IMAGES,Gs),me===0&&V.generateMipmaps&&p.generateMipmap(Tt),U.unbindTexture()},this.initRenderTarget=function(w){se.get(w).__webglFramebuffer===void 0&&he.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?he.setTextureCube(w,0):w.isData3DTexture?he.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?he.setTexture2DArray(w,0):he.setTexture2D(w,0),U.unbindTexture()},this.resetState=function(){I=0,S=0,M=null,U.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}function oc(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),a={},r={},o=n[0].morphTargetsRelative,l=new rt;let c=0;for(let h=0;h<n.length;++h){const f=n[h];let d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(t){let h=0;const f=[];for(let d=0;d<n.length;++d){const u=n[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(const h in a){const f=gf(a[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in r){const f=r[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let b=0;b<r[h].length;++b)u.push(r[h][b][d]);const g=gf(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function gf(n){let e,t,i,s=-1,a=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new St(r,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const f=l/t;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<t;g++){const b=h.getComponent(d,g);o.setComponent(d+f,g,b)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function bf(n,e){if(e===d0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===tc||e===bd){let t=n.getIndex();if(t===null){const r=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===tc)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=n.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class F2 extends Bs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new V2(t)}),this.register(function(t){return new G2(t)}),this.register(function(t){return new Z2(t)}),this.register(function(t){return new J2(t)}),this.register(function(t){return new Q2(t)}),this.register(function(t){return new W2(t)}),this.register(function(t){return new X2(t)}),this.register(function(t){return new $2(t)}),this.register(function(t){return new q2(t)}),this.register(function(t){return new z2(t)}),this.register(function(t){return new Y2(t)}),this.register(function(t){return new H2(t)}),this.register(function(t){return new K2(t)}),this.register(function(t){return new j2(t)}),this.register(function(t){return new O2(t)}),this.register(function(t){return new eb(t)}),this.register(function(t){return new tb(t)})}load(e,t,i,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=pa.extractUrlBase(e);r=pa.resolveURL(c,this.path)}else r=pa.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new kd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xd){try{r[tt.KHR_BINARY_GLTF]=new nb(e)}catch(f){s&&s(f);return}a=JSON.parse(r[tt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new mb(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,r[f.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const f=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(f){case tt.KHR_MATERIALS_UNLIT:r[f]=new B2;break;case tt.KHR_DRACO_MESH_COMPRESSION:r[f]=new ib(a,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:r[f]=new sb;break;case tt.KHR_MESH_QUANTIZATION:r[f]=new ab;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}}function k2(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class O2{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const h=new xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Kt);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bd(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Dr(h),c.distance=f;break;case"spot":c=new Bc(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class B2{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,i){const s=[];e.color=new xe(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Kt),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,zt))}return Promise.all(s)}}class z2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class V2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(o,o)}return Promise.all(a)}}class G2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class H2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class W2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Kt)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",r.sheenColorTexture,zt)),r.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class X2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class $2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(o[0],o[1],o[2],Kt),Promise.all(a)}}class q2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Y2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(o[0],o[1],o[2],Kt),r.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",r.specularColorTexture,zt)),Promise.all(a)}}class j2{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class K2{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class Z2{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class J2{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class Q2{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class eb{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,f,d,s.mode,s.filter).then(function(u){return u.buffer}):r.ready.then(function(){const u=new ArrayBuffer(h*f);return r.decodeGltfBuffer(new Uint8Array(u),h,f,d,s.mode,s.filter),u})})}else return null}}class tb{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==Mn.TRIANGLES&&c.mode!==Mn.TRIANGLE_STRIP&&c.mode!==Mn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),f=h.isGroup?h.children:[h],d=c[0].count,u=[];for(const g of f){const b=new qe,x=new D,m=new hi,v=new D(1,1,1),y=new Lr(g.geometry,g.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&v.fromBufferAttribute(l.SCALE,A),y.setMatrixAt(A,b.compose(x,m,v));for(const A in l)if(A==="_COLOR_0"){const T=l[A];y.instanceColor=new sc(T.array,T.itemSize,T.normalized)}else A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&g.geometry.setAttribute(A,l[A]);Mt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),u.push(y)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}}const Xd="glTF",ta=12,_f={JSON:1313821514,BIN:5130562};class nb{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ta),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ta,a=new DataView(e,ta);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===_f.JSON){const c=new Uint8Array(e,ta+r,o);this.content=i.decode(c)}else if(l===_f.BIN){const c=ta+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ib{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const f=lc[h]||h.toLowerCase();o[f]=r[h]}for(const h in e.attributes){const f=lc[h]||h.toLowerCase();if(r[h]!==void 0){const d=i.accessors[e.attributes[h]],u=Ts[d.componentType];c[f]=u.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(f,d){s.decodeDracoFile(h,function(u){for(const g in u.attributes){const b=u.attributes[g],x=l[g];x!==void 0&&(b.normalized=x)}f(u)},o,c,Kt,d)})})}}class sb{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ab{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class $d extends Ua{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=i[a+r];return t}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(i-t)/h,d=f*f,u=d*f,g=e*c,b=g-c,x=-2*u+3*d,m=u-d,v=1-x,y=m-d+f;for(let A=0;A!==o;A++){const T=r[b+A+o],E=r[b+A+l]*h,C=r[g+A+o],I=r[g+A]*h;a[A]=v*T+y*E+x*C+m*I}return a}}const rb=new hi;class ob extends $d{interpolate_(e,t,i,s){const a=super.interpolate_(e,t,i,s);return rb.fromArray(a).normalize().toArray(a),a}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vf={9728:Ct,9729:jt,9984:fd,9985:Ar,9986:Ei,9987:ii},Mf={33071:Hn,33648:Fr,10497:li},Ko={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lb={CUBICSPLINE:void 0,LINEAR:Ea,STEP:Ta},Zo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new io({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),n.DefaultMaterial}function Bi(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Vn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hb(n,e,t){let i=!1,s=!1,a=!1;for(let c=0,h=e.length;c<h;c++){const f=e[c];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(n);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c];if(i){const d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;r.push(d)}if(s){const d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;o.push(d)}if(a){const d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],f=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=f),a&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function fb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function db(n){let e;const t=n.extensions&&n.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jo(t.attributes):e=n.indices+":"+Jo(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Jo(n.targets[i]);return e}function Jo(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function cc(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ub(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const pb=new qe;class mb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new k2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&r<98?this.textureLoader=new kc(this.options.manager):this.textureLoader=new Op(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:i,userData:{}};return Bi(a,o,s),Vn(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())a(h,o.children[c])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){i.load(pa.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=Ko[s.type],o=Ts[s.componentType],l=s.normalized===!0,c=new o(s.count*r);return Promise.resolve(new St(c,r,l))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=Ko[s.type],c=Ts[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,d=s.byteOffset||0,u=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let b,x;if(u&&u!==f){const m=Math.floor(d/u),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let y=t.cache.get(v);y||(b=new c(o,m*u,s.count*u/h),y=new Cd(b,u/h),t.cache.add(v,y)),x=new Ca(y,l,d%u/h,g)}else o===null?b=new c(s.count*l):b=new c(o,d,s.count*l),x=new St(b,l,g);if(s.sparse!==void 0){const m=Ko.SCALAR,v=Ts[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,A=s.sparse.values.byteOffset||0,T=new v(r[1],y,s.sparse.count*m),E=new c(r[2],A,s.sparse.count*l);o!==null&&(x=new St(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let C=0,I=T.length;C<I;C++){const S=T[C];if(x.setX(S,E[C*l]),l>=2&&x.setY(S,E[C*l+1]),l>=3&&x.setZ(S,E[C*l+2]),l>=4&&x.setW(S,E[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=g}return x})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=i.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){const s=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(a.samplers||{})[r.sampler]||{};return h.magFilter=vf[d.magFilter]||jt,h.minFilter=vf[d.minFilter]||ii,h.wrapS=Mf[d.wrapS]||li,h.wrapT=Mf[d.wrapT]||li,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ct&&h.minFilter!==jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const r=s.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:r.mimeType});return l=o.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(f){return new Promise(function(d,u){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){const x=new Nt(b);x.needsUpdate=!0,d(x)}),t.load(pa.resolveURL(f,a.path),g,void 0,u)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),Vn(f,r),f.userData.mimeType=r.mimeType||ub(r.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){const a=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),a.extensions[tt.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Un,xn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Lc,xn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||a||r){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return io}loadMaterial(e){const t=this,i=this.json,s=this.extensions,a=i.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){const f=s[tt.KHR_MATERIALS_UNLIT];r=f.getMaterialType(),c.push(f.extendParams(o,a,t))}else{const f=a.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Kt),o.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,zt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=dn);const h=a.alphaMode||Zo.OPAQUE;if(h===Zo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Zo.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Vt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new He(1,1),a.normalTexture.scale!==void 0)){const f=a.normalTexture.scale;o.normalScale.set(f,f)}if(a.occlusionTexture!==void 0&&r!==Vt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Vt){const f=a.emissiveFactor;o.emissive=new xe().setRGB(f[0],f[1],f[2],Kt)}return a.emissiveTexture!==void 0&&r!==Vt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,zt)),Promise.all(c).then(function(){const f=new r(o);return a.name&&(f.name=a.name),Vn(f,a),t.associations.set(f,{materials:e}),a.extensions&&Bi(s,f,a),f})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function a(o){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return yf(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=db(c),f=s[h];if(f)r.push(f.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=yf(new rt,c,t),s[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,s=this.extensions,a=i.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?cb(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let u=0,g=h.length;u<g;u++){const b=h[u],x=r[u];let m;const v=c[u];if(x.mode===Mn.TRIANGLES||x.mode===Mn.TRIANGLE_STRIP||x.mode===Mn.TRIANGLE_FAN||x.mode===void 0)m=a.isSkinnedMesh===!0?new dp(b,v):new Oe(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),x.mode===Mn.TRIANGLE_STRIP?m.geometry=bf(m.geometry,bd):x.mode===Mn.TRIANGLE_FAN&&(m.geometry=bf(m.geometry,tc));else if(x.mode===Mn.LINES)m=new Ld(b,v);else if(x.mode===Mn.LINE_STRIP)m=new Dc(b,v);else if(x.mode===Mn.LINE_LOOP)m=new bp(b,v);else if(x.mode===Mn.POINTS)m=new Xn(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(m.geometry.morphAttributes).length>0&&fb(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Vn(m,a),x.extensions&&Bi(s,m,x),t.assignFinalMaterial(m),f.push(m)}for(let u=0,g=f.length;u<g;u++)t.associations.set(f[u],{meshes:e,primitives:u});if(f.length===1)return a.extensions&&Bi(s,f[0],a),f[0];const d=new pn;a.extensions&&Bi(s,d,a),t.associations.set(d,{meshes:e});for(let u=0,g=f.length;u<g;u++)d.add(f[u]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new qt(V0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ro(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Vn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const a=s.pop(),r=s,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const f=r[c];if(f){o.push(f);const d=new qe;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pc(o,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let f=0,d=s.channels.length;f<d;f++){const u=s.channels[f],g=s.samplers[u.sampler],b=u.target,x=b.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(r.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(b))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const d=f[0],u=f[1],g=f[2],b=f[3],x=f[4],m=[];for(let y=0,A=d.length;y<A;y++){const T=d[y],E=u[y],C=g[y],I=b[y],S=x[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const M=i._createAnimationTracks(T,E,C,I,S);if(M)for(let P=0;P<M.length;P++)m.push(M[P])}const v=new Rp(a,void 0,m);return Vn(v,s),v})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){const r=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),r=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)r.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const h=c[0],f=c[1],d=c[2];d!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(d,pb)});for(let u=0,g=f.length;u<g;u++)h.add(f[u]);return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Id:c.length>1?h=new pn:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let f=0,d=c.length;f<d;f++)h.add(c[f]);if(a.name&&(h.userData.name=a.name,h.name=r),Vn(h,a),a.extensions&&Bi(i,h,a),a.matrix!==void 0){const f=new qe;f.fromArray(a.matrix),h.applyMatrix4(f)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){const f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,a=new pn;i.name&&(a.name=s.createUniqueName(i.name)),Vn(a,i),i.extensions&&Bi(t,a,i);const r=i.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++)a.add(l[h]);const c=h=>{const f=new Map;for(const[d,u]of s.associations)(d instanceof xn||d instanceof Nt)&&f.set(d,u);return h.traverse(d=>{const u=s.associations.get(d);u!=null&&f.set(d,u)}),f};return s.associations=c(a),a})}_createAnimationTracks(e,t,i,s,a){const r=[],o=e.name?e.name:e.uuid,l=[];_i[a.path]===_i.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(_i[a.path]){case _i.weights:c=Is;break;case _i.rotation:c=Ls;break;case _i.translation:case _i.scale:c=Ds;break;default:switch(i.itemSize){case 1:c=Is;break;case 2:case 3:default:c=Ds;break}break}const h=s.interpolation!==void 0?lb[s.interpolation]:Ea,f=this._getArrayFromAccessor(i);for(let d=0,u=l.length;d<u;d++){const g=new c(l[d]+"."+_i[a.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=cc(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Ls?ob:$d;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function xb(n,e,t){const i=e.attributes,s=new fi;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const h=cc(Ts[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new D,l=new D;for(let c=0,h=a.length;c<h;c++){const f=a[c];if(f.POSITION!==void 0){const d=t.json.accessors[f.POSITION],u=d.min,g=d.max;if(u!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(g[2]))),d.normalized){const b=cc(Ts[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const r=new $n;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=r}function yf(n,e,t){const i=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){n.setAttribute(o,l)})}for(const r in i){const o=lc[r]||r.toLowerCase();o in n.attributes||s.push(a(i[r],o))}if(e.indices!==void 0&&!n.index){const r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(r)}return st.workingColorSpace!==Kt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Vn(n,e),xb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hb(n,e.targets,t):n})}var we=(n=>(n[n.Flowers=0]="Flowers",n[n.Grass=1]="Grass",n[n.Asphalt=2]="Asphalt",n[n.Sand=3]="Sand",n[n.Water=4]="Water",n[n.Gravel=5]="Gravel",n[n.Rows=6]="Rows",n[n.Dirt=7]="Dirt",n[n.Roof=8]="Roof",n[n.Siding=9]="Siding",n[n.Plaster=10]="Plaster",n[n.Concrete=11]="Concrete",n[n.Rock=12]="Rock",n[n.Bark=13]="Bark",n[n.Foliage=14]="Foliage",n[n.Planks=15]="Planks",n[n.Bricks=16]="Bricks",n[n.Paving=17]="Paving",n))(we||{});const Pa=18,Ai=64,gb=[4,4,3,3,6,2,6,3,2.2,2.4,3,3,4,1.6,2.4,2,2.4,3],Fn=new Rc(new Uint8Array(Ai*Ai*4*Pa).fill(128),Ai,Ai,Pa);Fn.format=un;Fn.type=Dn;Fn.wrapS=Fn.wrapT=li;Fn.magFilter=Ct;Fn.minFilter=Ei;Fn.generateMipmaps=!0;Fn.needsUpdate=!0;async function bb(){const n=new Image;n.src="./textures/tiles.png",await n.decode();const e=document.createElement("canvas");e.width=Ai,e.height=Ai*Pa;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(n,0,0);const i=t.getImageData(0,0,Ai,Ai*Pa).data;Fn.image.data=new Uint8Array(i.buffer.slice(0)),Fn.needsUpdate=!0}const qd={tileTex:{value:Fn},tileScale:{value:gb.map(n=>1/n)},time:{value:0}};function _b(n){qd.time.value=n}const vb=`
vec3 shadeTile(vec3 base, vec2 uv, int layer) {
  if (layer == 4) uv += vec2(time * 0.05, time * 0.012);
  vec4 t = texture(tileTex, vec3(uv * tileScale[layer], float(layer)));
  return t.a > 0.75 ? base * t.rgb * 2.0 : t.rgb;
}`,Mb=`
uniform highp sampler2DArray tileTex;
uniform float tileScale[${Pa}];
uniform float time;
varying vec3 vTexPos;
varying vec3 vTexNormal;
varying float vTile;
${vb}`;function Yd(n,e,t){n.onBeforeCompile=i=>{Object.assign(i.uniforms,qd);const s=e==="ground"?"float texScale = 1.0;":`
#ifdef USE_INSTANCING
        float texScale = length(instanceMatrix[0].xyz);
#else
        float texScale = length(modelMatrix[0].xyz);
#endif
`;i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
        ${e==="ground"?"vLat = lat;":""}`);const a=e==="ground"?`{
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
        }`;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${Mb}${e==="ground"?`
varying float vLat;`:""}`).replace("#include <color_fragment>",a)},n.customProgramCacheKey=()=>t}function jd(){const n=new so({vertexColors:!0,flatShading:!0});return Yd(n,"ground","tiles-ground"),n}function Kd(n={}){const e=new so({vertexColors:!0,flatShading:!0,...n});return Yd(e,"box",`tiles-box-${n.side??0}-${n.alphaTest??0}`),e}function co(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e;const s=i.getContext("2d");s.imageSmoothingEnabled=!1,t(s);const a=new Nc(i);return a.magFilter=Ct,a.minFilter=Ei,a}const na=new D;function vn(n,e,t,i,s,a){const r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;na.copy(e),na[i]=0,na.normalize();const c=.5*r/(r+o),h=1-na.angleTo(n)/l;return Math.sign(na[t])===1?h*c:o/(r+o)+c+c*(1-h)}class Gc extends di{constructor(e=1,t=1,i=1,s=2,a=.1){const r=s*2+1;if(a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:a},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new D,c=new D,h=new D(e,t,i).divideScalar(2).subScalar(a),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,b=new D,x=.5/r;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*a,f[m+1]=h.y*Math.sign(l.y)+c.y*a,f[m+2]=h.z*Math.sign(l.z)+c.z*a,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:b.set(1,0,0),u[v+0]=vn(b,c,"z","y",a,i),u[v+1]=1-vn(b,c,"y","z",a,t);break;case 1:b.set(-1,0,0),u[v+0]=1-vn(b,c,"z","y",a,i),u[v+1]=1-vn(b,c,"y","z",a,t);break;case 2:b.set(0,1,0),u[v+0]=1-vn(b,c,"x","z",a,e),u[v+1]=vn(b,c,"z","x",a,i);break;case 3:b.set(0,-1,0),u[v+0]=1-vn(b,c,"x","z",a,e),u[v+1]=1-vn(b,c,"z","x",a,i);break;case 4:b.set(0,0,1),u[v+0]=1-vn(b,c,"x","y",a,e),u[v+1]=1-vn(b,c,"y","x",a,t);break;case 5:b.set(0,0,-1),u[v+0]=vn(b,c,"x","y",a,e),u[v+1]=1-vn(b,c,"y","x",a,t);break}}static fromJSON(e){return new Gc(e.width,e.height,e.depth,e.segments,e.radius)}}const xr=new xe,Sf=new qe,Tf=new hi,Ef=new gn;function yb(n,e,t){const i=n.index?n.toNonIndexed():n;i.deleteAttribute("uv");const s=i.getAttribute("position").count,a=new Float32Array(s*3);xr.setHex(e);for(let r=0;r<s;r++)a[r*3]=xr.r,a[r*3+1]=xr.g,a[r*3+2]=xr.b;return i.setAttribute("color",new St(a,3)),i.setAttribute("tile",new St(new Float32Array(s).fill(t<0?0:t+1),1)),i}class at{constructor(){te(this,"parts",[]);te(this,"layer",-1)}tile(e){return this.layer=e,this}place(e,t,i,s){const a=yb(e,t,this.layer);return Ef.set((s==null?void 0:s[0])??0,(s==null?void 0:s[1])??0,(s==null?void 0:s[2])??0),Tf.setFromEuler(Ef),Sf.compose(new D(...i),Tf,new D(1,1,1)),a.applyMatrix4(Sf),this.parts.push(a),this}box(e,t,i,s,a,r){return this.place(new di(e,t,i),s,a,r)}rbox(e,t,i,s,a,r,o){return this.place(new Gc(e,t,i,2,Math.min(s,e/2,t/2,i/2)*.999),a,r,o)}get empty(){return this.parts.length===0}cyl(e,t,i,s,a,r,o){return this.place(new Na(e,t,i,s),a,r,o)}cone(e,t,i,s,a,r){return this.place(new no(e,t,i),s,a,r)}ico(e,t,i,s=[1,1,1]){const a=new Fc(e,0);return a.scale(...s),this.place(a,t,i)}roof(e,t,i,s,a){const r=e/2,o=t/2,l=[-r,0,o,r,0,o,r,i,0,-r,0,o,r,i,0,-r,i,0,r,0,-o,-r,0,-o,-r,i,0,r,0,-o,-r,i,0,r,i,0,-r,0,-o,-r,0,o,-r,i,0,r,0,o,r,0,-o,r,i,0],c=new rt;return c.setAttribute("position",new Ke(l,3)),c.computeVertexNormals(),this.place(c,s,a)}build(){if(!this.parts.length)return new rt;const e=oc(this.parts,!1);if(!e)throw new Error("GeoBuilder: merge failed");return e.computeBoundingSphere(),e}}function mn(n={}){return new so({flatShading:!0,...n})}function Yt(n={}){return new Vt(n)}function Ht(n,e,t,i=4){const s=document.createElement("canvas");s.width=n*i,s.height=e*i;const a=s.getContext("2d");a.scale(i,i),t(a);const r=new Nc(s);return r.anisotropy=4,r}function Ia(n){let e=n;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Sb(){return co(32,32,n=>{const e=[[15,"rgba(255,244,214,0.10)"],[13,"rgba(255,244,214,0.18)"],[11,"rgba(255,246,222,0.32)"],[8,"rgba(255,250,235,0.75)"],[6,"#fffdf4"]];for(const[t,i]of e){n.fillStyle=i;for(let s=0;s<32;s++)for(let a=0;a<32;a++){const r=Math.hypot(a+.5-16,s+.5-16);r<=t&&r>t-2.2&&n.fillRect(a,s,1,1),t===6&&r<=t&&n.fillRect(a,s,1,1)}}})}function gr(n){const e=Ia(n),t=48,i=20,s=Array.from({length:5+Math.floor(e()*3)},(a,r)=>({x:8+r/6*32+e()*4,y:12-e()*4,r:4+e()*4.5}));return co(t,i,a=>{for(let r=0;r<i;r++)for(let o=0;o<t;o++){let l=!1,c=!1;for(const h of s){const f=Math.hypot((o-h.x)/1.15,r-h.y);f<h.r&&r<16&&(l=!0),f<h.r-1.3&&r<h.y-.5&&(c=!0)}l&&(a.fillStyle=r>=14?"#d5e1ec":c?"#ffffff":"#eef3f8",a.fillRect(o,r,1,1))}})}const hc={};async function Tb(){const n=new kc,e="./textures/";await Promise.all(["hills","mountains"].map(async t=>{const i=await n.loadAsync(`${e}${t}.png`);i.wrapS=li,i.magFilter=Ct,i.minFilter=jt,i.generateMipmaps=!1,hc[t]=i}))}function wf(n,e,t,i,s,a){const r=new Na(e,e,t,96,1,!0);r.translate(0,i+t/2,0),r.rotateY(s);const o=new Oe(r,Yt({map:n,transparent:!0,alphaTest:.4,side:Bt,fog:!1,depthWrite:!1}));return o.renderOrder=a,o}function Eb(n,e=.9){const t=new pn,i=new Ps(1500,24,16),s=i.getAttribute("position"),a=new Float32Array(s.count*3),r=new xe(n.skyTop),o=new xe(n.skyMid),l=new xe(n.haze),c=new xe;for(let S=0;S<s.count;S++){const M=s.getY(S)/1500;M<.04?c.copy(l):M<.3?c.copy(l).lerp(o,(M-.04)/.26):c.copy(o).lerp(r,Math.min(1,(M-.3)/.5)),a.set([c.r,c.g,c.b],S*3)}i.setAttribute("color",new St(a,3));const h=new Oe(i,Yt({vertexColors:!0,side:Bt,fog:!1,depthWrite:!1}));h.renderOrder=-10,t.add(h);const f=Ia(42);if(n.night){const S=[],M=[];for(let G=0;G<700;G++){const K=f()*Math.PI*2,L=.08+Math.pow(f(),.7)*.9,z=Math.sqrt(1-L*L);S.push(Math.cos(K)*z*1400,L*1400,Math.sin(K)*z*1400);const ne=.45+f()*.55;c.setRGB(ne,ne,ne*(.9+f()*.2)),M.push(c.r,c.g,c.b)}const P=new rt;P.setAttribute("position",new Ke(S,3)),P.setAttribute("color",new Ke(M,3));const k=new Xn(P,new Un({size:2.2,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1}));k.renderOrder=-9.8,t.add(k)}const d=new D(...n.sunDir).normalize(),u=new Rh(new ic({map:n.night?wb():Sb(),color:n.sunSprite,fog:!1,depthWrite:!1,transparent:!0}));u.position.copy(d).multiplyScalar(1350),u.scale.setScalar(n.sunSize),u.renderOrder=-9.5,t.add(u);const g=wf(hc.mountains,1420,325,-30,.6,-9.3);g.material.color.setHex(n.farTint),t.add(g);const b=new at,x=e;b.cone(330,300,12,9085885,[Math.sin(x)*1300,120,-Math.cos(x)*1300]),b.cone(124,110,12,16054266,[Math.sin(x)*1300,215,-Math.cos(x)*1300]);const m=b.build(),v=m.getAttribute("color"),y=m.getAttribute("position"),A=new xe(n.farTint);for(let S=0;S<v.count;S++){const M=Math.min(1,Math.max(0,(y.getY(S)+30)/150));c.setRGB(v.getX(S),v.getY(S),v.getZ(S)).multiply(A).lerp(l,.55*(1-M)),v.setXYZ(S,c.r,c.g,c.b)}const T=new Oe(m,new Vt({vertexColors:!0,fog:!1}));T.renderOrder=-9.2,t.add(T);const E=wf(hc.hills,1e3,180,-20,2.4,-9);E.material.color.setHex(n.farTint).multiplyScalar(n.night?.8:.97),t.add(E);const C=[gr(3),gr(8),gr(15),gr(21)],I=n.night?7:16;for(let S=0;S<I;S++){const M=S/I*Math.PI*2+f()*.3,P=900+f()*300,k=new ic({map:C[S%C.length],color:n.cloudTint,fog:!1,depthWrite:!1,transparent:!0,opacity:n.night?.6:1}),G=new Rh(k),K=170+f()*150;G.scale.set(K,K*(20/48),1),G.position.set(Math.sin(M)*P,230+f()*260,-Math.cos(M)*P),G.renderOrder=-8,t.add(G)}return t}function wb(){return co(32,32,n=>{for(let e=0;e<32;e++)for(let t=0;t<32;t++){const i=Math.hypot(t+.5-16,e+.5-16);if(i<=7){const s=Math.hypot(t-13,e-14)<2.6||Math.hypot(t-18.5,e-18)<2;n.fillStyle=s?"#d8d4c2":"#fffbea",n.fillRect(t,e,1,1)}else i<=11&&(n.fillStyle=`rgba(220,228,255,${.22-(i-7)*.05})`,n.fillRect(t,e,1,1))}})}const Ab={cars:["sedan","taxi","van","suv","delivery","truck","police","hatchback-sports","garbage-truck","ambulance"],nature:["CommonTree_1","CommonTree_2","CommonTree_3","CommonTree_5","CommonTree_Autumn_1","CommonTree_Autumn_3","PineTree_1","PineTree_2","PineTree_3","BirchTree_1","BirchTree_2","Bush_1","Bush_2","BushBerries_1","Rock_Moss_2","PalmTree_1","PalmTree_2"],kenney:[...["a","c","e","h","i","j","o","s"].map(n=>`house-${n}`),...["a","b","d","f","g","i","k","skyscraper-a"].map(n=>`office-${n}`),...["h","i","k","o","s"].map(n=>`factory-${n}`),"light-curved","train-electric-bullet-a","train-electric-bullet-b","train-electric-city-a","train-electric-city-c","boat-fishing-small","boat-sail-a","boat-tug-a","boat-tug-c","boat-house-c","ship-cargo-a","buoy-flag"]},Af=["truck-grey"],Hr=["truck","truck-blue","truck-green","truck-white","truck-orange"],Zd={},Jd={},Qd={};function yn(n){const e=Qd[n];if(!e)throw new Error(`model not loaded: ${n}`);return e}function Rb(n,e){const t=n.getAttribute("color"),i=new Float32Array(t.count);if(e!=="cars"&&e!=="kenney")for(let s=0;s<t.count;s+=3){const a=t.getX(s),r=t.getY(s),o=t.getZ(s),l=Math.max(a,r,o),c=Math.min(a,r,o);let h=-1;e==="nature"?r>a*1.05&&r>o?h=we.Foliage:a>o*1.25&&l-c>.08?h=we.Bark:h=we.Rock:l-c<.12&&l>.55?h=we.Plaster:l<.35?h=we.Roof:a>o*1.3&&(h=we.Planks),i.fill(h+1,s,s+3)}n.setAttribute("tile",new St(i,1))}async function Cb(n){const e=new F2,t="./models/",i=Object.entries(Ab).flatMap(([c,h])=>h.map(f=>({dir:c,name:f}))),s=i.length+Af.length+Hr.length;let a=0;const r=new kc,o=[...Af.map(async c=>{const h=await e.loadAsync(`${t}kenney/trucks/${c}.glb`),f=[];h.scene.updateMatrixWorld(!0),h.scene.traverse(g=>{const b=g;if(!b.isMesh)return;const x=new rt;x.setAttribute("position",b.geometry.getAttribute("position").clone()),x.setAttribute("uv",b.geometry.getAttribute("uv").clone()),b.geometry.index&&x.setIndex(b.geometry.index.clone()),x.applyMatrix4(b.matrixWorld),f.push(x.index?x.toNonIndexed():x)});const d=f.length>1?oc(f):f[0];d.computeBoundingBox();const u=d.boundingBox;d.translate(-(u.min.x+u.max.x)/2,-u.min.y,-(u.min.z+u.max.z)/2),d.computeVertexNormals(),d.computeBoundingBox(),Zd[c]=new Oe(d),n==null||n(++a,s)}),...Hr.map(async c=>{const h=await r.loadAsync(`${t}kenney/trucks/Textures/${c}.png`);h.magFilter=Ct,h.minFilter=Ei,h.flipY=!1,Jd[c]=h,n==null||n(++a,s)})],l=Promise.all([bb(),Tb()]);await Promise.all(i.map(async({dir:c,name:h})=>{const f=await e.loadAsync(`${t}${c}/${h}.glb`);f.scene.updateMatrixWorld(!0);const d=[];f.scene.traverse(b=>{const x=b;if(!x.isMesh)return;const m=new rt;m.setAttribute("position",x.geometry.getAttribute("position").clone());const v=x.geometry.getAttribute("color"),y=new Float32Array(v.count*3);for(let A=0;A<v.count;A++)y.set([v.getX(A),v.getY(A),v.getZ(A)],A*3);m.setAttribute("color",new St(y,3)),x.geometry.index&&m.setIndex(x.geometry.index.clone()),m.applyMatrix4(x.matrixWorld),d.push(m.index?m.toNonIndexed():m)});const u=d.length>1?oc(d):d[0];if(c==="nature"){const b=u.getAttribute("color"),x=new xe;for(let m=0;m<b.count;m++)x.setRGB(b.getX(m),b.getY(m),b.getZ(m)).convertLinearToSRGB(),b.setXYZ(m,x.r,x.g,x.b)}u.computeBoundingBox();const g=u.boundingBox;u.translate(-(g.min.x+g.max.x)/2,-g.min.y,-(g.min.z+g.max.z)/2),c==="cars"&&u.rotateY(Math.PI),u.computeBoundingBox(),u.computeBoundingSphere(),Rb(u,c),u.userData.imported=!0,Qd[h]=u,n==null||n(++a,s)})),await Promise.all(o),await l}const en=Kd(),Pb=Ht(32,32,n=>{const e=n.createRadialGradient(16,16,2,16,16,16);e.addColorStop(0,"rgba(0,0,0,0.38)"),e.addColorStop(.7,"rgba(0,0,0,0.22)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,32,32)}),Ib=Yt({map:Pb,transparent:!0,depthWrite:!1}),Lb=new Gt(1,1).rotateX(-Math.PI/2);function fc(n,e){const t=new Oe(Lb,Ib);return t.scale.set(n*1.35,1,e*1.15),t.position.y=.04,t.renderOrder=1,t}const Bn=[16777215],Qo=[{kind:"model",model:"sedan",length:4.4,width:1.8,speed:[17,22],colors:Bn,weight:14},{kind:"model",model:"hatchback-sports",length:4.2,width:1.75,speed:[18,23],colors:Bn,weight:8},{kind:"model",model:"suv",length:4.6,width:1.85,speed:[16,21],colors:Bn,weight:10},{kind:"model",model:"taxi",length:4.5,width:1.8,speed:[16,21],colors:Bn,weight:9},{kind:"model",model:"van",length:4.7,width:1.8,speed:[15,20],colors:Bn,weight:9},{kind:"model",model:"truck",length:5,width:1.85,speed:[15,20],colors:Bn,weight:7},{kind:"model",model:"delivery",length:5.8,width:2.1,speed:[14,18],colors:Bn,weight:7},{kind:"model",model:"garbage-truck",length:6.2,width:2.25,speed:[13,16],colors:Bn,weight:2},{kind:"model",model:"police",length:4.6,width:1.8,speed:[18,22],colors:Bn,weight:2},{kind:"model",model:"ambulance",length:5.6,width:2,speed:[17,21],colors:Bn,weight:2},{kind:"kei",length:3.4,width:1.48,speed:[13,17],colors:[15987695,14342351],weight:10},{kind:"bus",length:11,width:2.45,speed:[14,18],colors:[15328207],weight:6},{kind:"boxtruck",length:8,width:2.3,speed:[14,18],colors:[3105460,3115598,14277076],weight:3},{kind:"kenneytruck",length:6.2,width:2.35,speed:[14,18],colors:[0,1,2,3,4],weight:9}];function Db(n){const e=Qo.reduce((i,s)=>i+s.weight,0);let t=n*e;for(const i of Qo)if((t-=i.weight)<0)return i;return Qo[0]}const ia=2504778,el=14164764,tl=new Map;function nl(n,e,t,i=.34){for(const s of t)for(const a of[-e/2+.12,e/2-.12])n.box(.26,i*2,i*2,1315860,[a,i,s])}function Nb(n,e){const t=n.kind,i=`${n.model??t}:${e}`,s=tl.get(i);if(s)return s;if(n.model){const o=yn(n.model),l=o.boundingBox.getSize(new D),c=n.width/l.x,h=o.clone().scale(c,c,n.length/l.z);return h.computeBoundingSphere(),tl.set(i,h),h}const a=new at;switch(t){case"kei":a.box(1.48,1.3,1.3,e,[0,1,-1.05]),a.box(1.4,.55,.06,ia,[0,1.35,-1.71]),a.box(1.4,.45,.06,ia,[0,1.4,-.4]),a.box(1.48,.12,2.1,9079950,[0,.62,.65]);for(const o of[-.7,.7])a.box(.06,.4,2.1,e,[o,.88,.65]);a.box(1.48,.4,.06,e,[0,.88,1.68]);for(const o of[-.55,.55])a.box(.25,.15,.06,el,[o,.62,1.71]);nl(a,1.48,[-1.05,1.1],.3);break;case"bus":a.box(2.45,2.7,11,e,[0,1.75,0]),a.box(2.47,.35,11.02,3046735,[0,1,0]),a.box(2.47,.85,9.4,ia,[0,2.35,-.4]),a.box(2.1,.7,.06,ia,[0,2.4,5.51]),a.box(2.2,.25,.06,3046735,[0,1.25,5.51]);for(const o of[-1,1])a.box(.25,.4,.06,el,[o,.95,5.51]);nl(a,2.45,[-3.6,3.4],.48);break;case"boxtruck":a.box(2.2,2,1.9,15790056,[0,1.55,-3.05]),a.box(2,.75,.06,ia,[0,2.1,-4]),a.box(2,.4,7.9,2236962,[0,.75,0]),a.box(2.3,2.6,5.8,e,[0,2.25,1.05]),a.box(2.32,.3,5.82,15790056,[0,3.2,1.05]);for(const o of[-.95,.95])a.box(.25,.25,.06,el,[o,.85,3.96]);nl(a,2.2,[-3,2.6],.45);break}const r=a.build();return tl.set(i,r),r}const Rf=new Map;function Ub(n,e){const t=new pn;if(n.kind==="kenneytruck"){let i=Rf.get(e);i||Rf.set(e,i=mn({map:Jd[Hr[e%Hr.length]],flatShading:!0}));const s=Zd["truck-grey"],a=s.geometry.boundingBox.getSize(new D),r=new Oe(s.geometry,i);return r.scale.set(n.width/a.x,n.width/a.x*1.05,n.length/a.z),t.add(r),t.add(fc(n.width,n.length)),t}return t.add(new Oe(Nb(n,e),en)),t.add(fc(n.width,n.length)),t}const Fb=new at().tile(we.Bark).box(.45,1.6,.45,7031340,[0,.8,0]).tile(we.Foliage).cone(2.3,4.6,6,3041843,[0,3.6,0]).cone(1.6,3.4,6,3635770,[0,5.6,0]).build(),Cf=new at().tile(we.Bark).box(.5,2.2,.5,7031340,[0,1.1,0]).tile(we.Foliage).ico(2.6,5016632,[0,4,0],[1,.85,1]).ico(1.6,5937728,[1.2,5,.4],[1,.85,1]).build(),kb=new at().tile(we.Foliage).ico(1.3,4160050,[0,.7,0],[1.3,.7,1]).build(),Ob=new at().tile(we.Concrete).cyl(.13,.18,10,5,10262154,[0,5,0]).tile(-1).box(2.4,.14,.14,6117973,[0,9,0]).box(1.6,.12,.12,6117973,[0,8.2,0]).build(),Bb=new at().box(.08,.34,1,13948626,[0,.62,0]).build(),zb=new at().box(.13,.75,.13,9145994,[0,.38,0]).build();new di(1,1,1).translate(0,.5,0);new at().roof(1,1,1,16777215,[0,0,0]).build();const Pf=Ht(16,16,n=>{n.fillStyle="#c9c6bc",n.fillRect(0,0,16,16);for(let e=1;e<16;e+=4)for(let t=1;t<16;t+=4)n.fillStyle=(t*7+e*3)%5===0?"#e8d68a":"#3b4d62",n.fillRect(t,e,2,2);n.fillStyle="#a9a69c";for(let e=3;e<16;e+=4)n.fillRect(0,e,16,1)});Pf.wrapS=Pf.wrapT=li;function Vb(n,e="#1f6f43"){return Ht(128,48,t=>{t.fillStyle=e,t.fillRect(0,0,128,48),t.strokeStyle="#f2f2ee",t.lineWidth=2,t.strokeRect(3,3,122,42),t.fillStyle="#f2f2ee",t.textAlign="center",t.textBaseline="middle",t.font="bold 15px Arial, sans-serif",t.fillText(n[0],64,n.length>1?17:24),n[1]&&(t.font="bold 12px Arial, sans-serif",t.fillText(n[1],64,34))})}function If(n,e,t,i){return Ht(96,40,s=>{s.fillStyle=t,s.fillRect(0,0,96,40),s.fillStyle=i,s.textAlign="center",s.textBaseline="middle",s.font="bold 16px Arial Black, Arial, sans-serif",s.fillText(n,48,16),s.font="bold 9px Arial, sans-serif",s.fillText(e,48,32)})}function sa(n,e,t,i,s=!1){const a=new at,r=i?9:7.4,o=6.6,l=2834261,c=6126486,h=8015150,f=s?we.Siding:we.Plaster;a.tile(we.Concrete).box(r+.2,.45,o+.2,9407620,[0,.22,0]),a.tile(f).box(r,2.75,o,n,[0,1.8,0]),a.box(r-.6,2.6,o-.6,n,[0,4.55,-.1]),a.tile(we.Roof).box(r+1.1,.22,o+1.1,e,[0,3.18,0]),a.tile(-1).box(r+.7,.18,o+.7,2763824,[0,3.05,0]),a.tile(we.Roof).roof(r+1.6,o+1.8,1.9,e,[0,5.85,-.1]),a.tile(-1).box(r+1.6,.18,o+1.8,2763824,[0,5.84,-.1]),a.box(r+1.7,.22,.36,3093046,[0,7.78,-.1]);const d=o/2+.03;a.tile(we.Planks).box(1.9,2.15,.06,h,[-r/2+1.6,1.53,d]),a.tile(-1),a.box(.08,2,.08,3811868,[-r/2+1.6,1.53,d+.04]),a.box(2.4,1.25,.06,l,[r/2-2,1.95,d]),a.box(2.55,.12,.1,t,[r/2-2,1.28,d+.03]),a.box(.06,1.25,.08,t,[r/2-2,1.95,d+.04]);const u=(o-.6)/2-.1+.03;a.box(2.6,1.9,.06,c,[-.9,4.45,u]),a.box(.06,1.9,.08,t,[-.9,4.45,u+.04]),a.box(1.3,1,.06,l,[r/2-1.5,4.8,u]);const g=r-1.6;a.tile(we.Planks),a.box(g,.16,1.25,h,[-.3,3.5,u+.62]),a.box(g,.1,.1,h,[-.3,4.42,u+1.2]),a.box(g,.1,.1,h,[-.3,3.92,u+1.2]);for(let b=-g/2;b<=g/2+.01;b+=g/6)a.box(.08,.9,.08,h,[-.3+b,3.98,u+1.2]);for(const b of[-g/2-.3,g/2-.3])a.box(.1,.9,1.2,h,[b,3.98,u+.62]);a.tile(-1),a.box(g*.8,.04,.04,10133670,[-.3,5,u+1]),a.box(.8,.55,.3,15263970,[r/2-1,.75,d+.15]);for(const b of[-r/2-.03,r/2+.03])a.box(.06,1,1.4,l,[b,1.95,.6]),a.box(.06,.9,1.2,l,[b*((r-.6)/r),4.7,-.4]);return a.build()}const Lf=[sa(15459279,4148318,13617334,!1),sa(14276303,4935509,15921126,!0),sa(14206108,9322286,7031344,!1),sa(12159584,3102822,15129803,!0,!0),sa(14867659,5591630,8015150,!1,!0)],Df=new Map;function Nf(n){const e=Df.get(n);if(e)return e;const t=yn(n).clone(),i=t.getAttribute("color"),s=[new xe(16234959),new xe(15900092),new xe(16503777)];for(let a=0;a<i.count;a+=3){const r=i.getX(a),o=i.getY(a),l=i.getZ(a);if(o>r*1.05&&o>l){const c=s[a/3%3|0],h=.85+Math.min(.25,o*.4);for(let f=0;f<3;f++)i.setXYZ(a+f,Math.min(1,c.r*h),Math.min(1,c.g*h),Math.min(1,c.b*h))}else for(let c=0;c<3;c++)i.setXYZ(a+c,r*.85,o*.7,l*.7)}return t.userData.imported=!0,Df.set(n,t),t}const Gb=co(16,12,n=>{let e=5;const t=()=>(e=(e*9301+49297)%233280)/233280,i=["#3f7a2c","#4f8f34","#64a63e","#7dbb4a"];for(let s=0;s<15;s++){const a=1+Math.floor(t()*14),r=4+Math.floor(t()*8),o=t()<.5?-1:1;for(let l=0;l<r;l++)n.fillStyle=i[Math.min(3,Math.floor(l/r*4))],n.fillRect(a+(l>r*.6?o:0),11-l,1,1)}for(const[s,a,r]of[[4,3,"#fff6e8"],[11,2,"#ffd84a"]])n.fillStyle=r,n.fillRect(s,a,2,1)}),Hb=mn({map:Gb,alphaTest:.5,flatShading:!1}),Wb=(()=>{const n=new Gt(1.4,1.05).translate(0,.5,0),e=[n,n.clone().rotateY(Math.PI/2),n.clone().rotateY(Math.PI),n.clone().rotateY(-Math.PI/2)].map(r=>r.toNonIndexed()),t=new Float32Array(e.flatMap(r=>Array.from(r.getAttribute("position").array))),i=new Float32Array(e.flatMap(r=>Array.from(r.getAttribute("uv").array))),s=new rt;s.setAttribute("position",new St(t,3)),s.setAttribute("uv",new St(i,2));const a=new Float32Array(t.length);for(let r=1;r<a.length;r+=3)a[r]=1;return s.setAttribute("normal",new St(a,3)),s.computeBoundingSphere(),s})(),Uf=new Map,Ff=[4673886,3883336,3100522,5986902,9061936,4152661],kf=[15854556,15129538,14473423,13812386,16052714,13159888];function aa(n,e,t){const i=`${n}:${e}:${t}`,s=Uf.get(i);if(s)return s;const a=yn(n).clone(),r=a.getAttribute("color"),o=a.getAttribute("tile"),l=new xe(e),c=new xe(t);for(let h=0;h<r.count;h+=3){const f=r.getX(h),d=r.getY(h),u=r.getZ(h),g=Math.max(f,d,u),b=Math.min(f,d,u);let x=null,m=0,v=1;d>f*1.25&&d>u*1.05?(x=l,v=Math.min(1.15,d/.62),m=we.Roof+1):g-b<.06&&g>.72?(x=c,v=g/.92,m=we.Plaster+1):g-b<.06&&g<.42&&(m=we.Concrete+1);for(let y=0;y<3;y++)x&&r.setXYZ(h+y,Math.min(1,x.r*v),Math.min(1,x.g*v),Math.min(1,x.b*v)),o.setX(h+y,m)}return a.userData.imported=!0,Uf.set(i,a),a}const vi=[{id:"front",label:"Frente",jp:"前"},{id:"side",label:"Lateral",jp:"横"},{id:"rear",label:"Traseira",jp:"後"},{id:"lights",label:"Luzes",jp:"電飾"}],Ns={paint:[{id:"white",name:"Branco pérola",hex:"#f4f3ee",s1:"#1f4fa8",s2:"#c8282b",line:"#8e8f8c"},{id:"red",name:"Vermelho laca",hex:"#c41e2a",s1:"#f6cf48",s2:"#1a1a1e",line:"#7a1018"},{id:"jade",name:"Verde jade",hex:"#1f7a5c",s1:"#f4f3ee",s2:"#f6cf48",line:"#0f4a38"},{id:"navy",name:"Azul-marinho",hex:"#1d2f6b",s1:"#f4f3ee",s2:"#d5141e",line:"#0e1a40"},{id:"black",name:"Preto e ouro",hex:"#18181c",s1:"#f6cf48",s2:"#c8202a",line:"#3a3a40"},{id:"purple",name:"Roxo imperial",hex:"#5a1f7a",s1:"#f6cf48",s2:"#f4f3ee",line:"#320f45"},{id:"gold",name:"Amarelo-ouro",hex:"#f2b51c",s1:"#18181c",s2:"#c8202a",line:"#9a6a08"},{id:"pink",name:"Rosa sakura",hex:"#f08cb0",s1:"#f4f3ee",s2:"#8a1f4a",line:"#a8506e"},{id:"orange",name:"Laranja",hex:"#e8641c",s1:"#f4f3ee",s2:"#18181c",line:"#9a3a0a"},{id:"silver",name:"Prata",hex:"#b9c0c8",s1:"#1d2f6b",s2:"#c8202a",line:"#6e767e"},{id:"sky",name:"Azul-céu",hex:"#4a9ad8",s1:"#f4f3ee",s2:"#1d2f6b",line:"#2a5f8e"}],metal:[{id:"chrome",name:"Cromado",hex:"#eef1f5"},{id:"gold",name:"Dourado",hex:"#f0c23a"},{id:"black",name:"Cromo negro",hex:"#3a3c42"},{id:"red",name:"Vermelho",hex:"#d03440"},{id:"blue",name:"Azul",hex:"#3a6ad0"},{id:"white",name:"Branco",hex:"#fbfbf6"}],lens:[{id:"white",name:"Branca",hex:"#fffbe6"},{id:"yellow",name:"Amarela",hex:"#ffd84a"},{id:"xenon",name:"Xenon azul",hex:"#bfe0ff"}],tail:[{id:"red",name:"Vermelha",hex:"#ff2a1a"},{id:"amber",name:"Vermelha e âmbar",hex:"#ff2a1a",hues:["#ff2a1a","#ffa020"]},{id:"smoke",name:"Fumê",hex:"#8a1a16"}],frame:[{id:"gold",name:"Moldura dourada",hex:"#f6cf48"},{id:"silver",name:"Moldura prata",hex:"#dfe4ea"},{id:"red",name:"Moldura vermelha",hex:"#d61f2a"},{id:"black",name:"Moldura preta",hex:"#202024"},{id:"blue",name:"Moldura azul",hex:"#2f5fc0"}],andon:[{id:"red",name:"Vermelho",hex:"#d61f2a",s1:"#8d0f17",ink:"#fff1a8"},{id:"blue",name:"Azul",hex:"#2a4aa0",s1:"#121f55",ink:"#fff1a8"},{id:"purple",name:"Roxo",hex:"#8a2ab0",s1:"#3f0d5a",ink:"#ffe0f0"},{id:"black",name:"Preto",hex:"#2a2a30",s1:"#0c0c0e",ink:"#f6cf48"},{id:"green",name:"Verde",hex:"#1f8a4a",s1:"#0c3f20",ink:"#f4f3ee"},{id:"gold",name:"Dourado",hex:"#f6cf48",s1:"#b8860b",ink:"#2a1a08"}],flap:[{id:"red",name:"Vermelho",hex:"#c8202a",ink:"#ffffff"},{id:"black",name:"Preto",hex:"#18181c",ink:"#f6cf48"},{id:"blue",name:"Azul",hex:"#1d3f9a",ink:"#ffffff"},{id:"white",name:"Branco",hex:"#f4f3ee",ink:"#c8202a"},{id:"green",name:"Verde",hex:"#1f7a4a",ink:"#ffffff"},{id:"gold",name:"Dourado",hex:"#f0c23a",ink:"#18181c"}],lamp:[{id:"rainbow",name:"Arco-íris",hex:"#ffb020",hues:["#ffb020","#ff3b2e","#4fe36a","#3aa0ff","#ffe14a","#ff6ad5"]},{id:"amber",name:"Âmbar",hex:"#ffb020",hues:["#ffb020","#ffc640","#ff9a10"]},{id:"ruby",name:"Rubi",hex:"#ff3b2e",hues:["#ff3b2e","#ff6a2a","#ff2050"]},{id:"ice",name:"Azul-gelo",hex:"#3aa0ff",hues:["#3aa0ff","#bfe6ff","#6ac8ff"]},{id:"emerald",name:"Esmeralda",hex:"#3ad86a",hues:["#3ad86a","#8af0a0","#20b858"]},{id:"sakura",name:"Sakura",hex:"#ff7ac8",hues:["#ff7ac8","#ffc0e0","#ff4aa8"]},{id:"white",name:"Branco",hex:"#f4f6ff",hues:["#f4f6ff","#fff4d8"]},{id:"violet",name:"Violeta",hex:"#a05aff",hues:["#a05aff","#d0a0ff","#7a3aff"]}],neon:[{id:"pink",name:"Rosa",hex:"#ff3aa8"},{id:"blue",name:"Azul",hex:"#2e9bff"},{id:"green",name:"Verde",hex:"#3aff7a"},{id:"purple",name:"Roxo",hex:"#a04aff"},{id:"red",name:"Vermelho",hex:"#ff2a2a"},{id:"white",name:"Branco",hex:"#eaf2ff"},{id:"rainbow",name:"Arco-íris",hex:"#ff3aa8",hues:["#ff3aa8","#ffb020","#3aff7a","#2e9bff","#a04aff"]}],none:[{id:"-",name:"",hex:"#ffffff"}]};function Dt(n,e,t,i,s,a,r){return{id:n,area:e,label:t,jp:i,palette:s,colour:a,shapes:r.map(([o,l,c,h,f])=>({id:`${n}.${o}`,key:o,name:l,desc:c,price:h,style:f}))}}const Ci=[Dt("cab","front","Pintura da cabine","キャブ塗装","paint","white",[["classic","Faixas clássicas","Faixa larga com filete embaixo, como os caminhões dos anos 70.",0,0],["double","Faixa dupla","Duas faixas paralelas de ponta a ponta.",12e3,2],["wide","Faixa larga","Uma faixa grossa com filete no meio.",14e3,2],["wave","Faixa de ondas","Faixa ondulada, como as ondas de Hokusai.",18e3,3],["flames","Chamas","Labaredas subindo da base da cabine.",26e3,4],["plain","Lisa","Só a cor, com um filete fino.",6e3,1],["sakura","Faixa de sakura","Faixa com flores de cerejeira.",16e3,3],["seigaiha","Seigaiha","Faixa com o padrão de escamas de onda (青海波).",18e3,3],["rays","Raios do sol","Raios saindo dos cantos de baixo da cabine.",22e3,4],["checker","Ichimatsu","Faixa xadrez tradicional (市松).",14e3,2],["tiger","Listras de tigre","Listras pontudas subindo pela cabine.",24e3,4],["kumadori","Kumadori","Traços curvos como a maquiagem do kabuki (隈取).",26e3,4]]),Dt("grille","front","Grade frontal","グリル","metal","chrome",[["slats","Lâminas horizontais","A grade de fábrica, com o emblema no meio.",0,0],["honeycomb","Colmeia","Malha de favos de mel.",14e3,2],["vertical","Barras verticais","Barras grossas em pé, estilo americano.",16e3,2],["mesh","Malha diagonal","Malha cruzada em diagonal.",15e3,2],["emblem","Emblema grande","Grade larga com um sol dourado enorme.",24e3,3],["lamps","Grade de luzes","Lâminas com uma fileira de lâmpadas.",3e4,4],["twin","Dois andares","Duas fileiras de lâminas com uma barra no meio.",16e3,2],["kanji","Kanji 一番","Grade com o kanji 一番 em dourado.",22e3,3],["dots","Perfurada","Chapa cheia de furos redondos.",14e3,2]]),Dt("headlights","front","Faróis","ヘッドライト","lens","white",[["square","Quadrados duplos","Dois faróis quadrados de cada lado.",0,0],["round4","Redondos quádruplos","Quatro faróis redondos, estilo clássico.",12e3,2],["rect","Retangular único","Um farol largo de cada lado.",1e4,1],["tiger","Olho de tigre","Faróis inclinados de olhar bravo.",18e3,3],["biground","Redondo grande","Um farolzão redondo com aro cromado.",16e3,2],["six","Seis redondos","Três faróis pequenos em cima de três.",16e3,3],["oval","Olho de gato","Faróis ovais deitados.",12e3,2],["guard","Com grade protetora","Quadrados duplos atrás de barras cromadas.",14e3,2]]),Dt("fbumper","front","Para-choque dianteiro","フロントバンパー","metal","chrome",[["std","Padrão","Para-choque de fábrica com lâmpadas.",0,0],["funadeco","Funadeco","O para-choque fundo em forma de barco (舟デコ).",34e3,5],["sandan","Três níveis","Três degraus de cromo, um sobre o outro (三段).",3e4,4],["kaku","Quadrado com luzes","Bloco reto com duas fileiras de lâmpadas (角).",26e3,4],["spoiler","Spoiler baixo","Baixo, com lábio rente ao chão.",18e3,2],["wings","Com asas","Pontas viradas para cima com lâmpadas.",28e3,4],["duckbill","Bico de pato","O centro avança como um bico (アヒル口).",26e3,4],["bullbar","Quebra-mato","Para-choque com grade de tubos na frente.",22e3,3]]),Dt("visor","front","Viseira","サンバイザー","metal","chrome",[["std","Padrão","Viseira cromada sobre o para-brisa, com lâmpadas.",0,0],["long","Longa","Comprida, avançando bem sobre o para-brisa.",12e3,2],["double","Dupla","Duas viseiras empilhadas (二段).",18e3,3],["lamps","Com duas fileiras","Duas fileiras de lâmpadas na borda.",16e3,3],["wing","Asa larga","Mais larga que a cabine, com aletas.",22e3,3],["none","Sem viseira","Para-brisa limpo.",2e3,0],["fringe","Com franja","Viseira com lâminas penduradas na borda.",18e3,3],["hood","Capuz curvo","Viseira arredondada que envolve o topo da cabine.",2e4,3]]),Dt("roof","front","Teto da cabine","キャブ屋根","metal","chrome",[["std","Coroa baixa","A coroa de fábrica com o letreiro.",0,0],["crown","Coroa alta","Coroa alta com aletas e duas fileiras de luzes.",4e4,6],["horns","Buzinas yankee","Três cornetas cromadas sobre o teto (ヤンキーホーン).",26e3,4],["double","Letreiro duplo","Dois letreiros empilhados.",24e3,3],["lightbar","Barra de faróis","Barra com faróis redondos grandes.",22e3,3],["star","Estrela","Uma estrela cromada enorme sobre o teto (一番星).",3e4,5],["deflector","Defletor","Defletor de ar alto com lâmpadas na borda.",18e3,3],["triple","Coroa tripla","Três coroas em escada, cada uma com luzes.",46e3,6]]),Dt("mirrors","front","Retrovisores","ミラー","metal","chrome",[["std","Haste longa","Retrovisores de para-lama em hastes finas.",0,0],["double","Haste dupla","Duas hastes e espelho maior.",8e3,1],["bus","Estilo ônibus","Braço curvo para a frente e espelho redondo.",14e3,2],["lamps","Com luzes","Hastes cheias de lâmpadas.",16e3,3],["big","Espelhos grandes","Espelhos altos com moldura grossa.",1e4,1],["crown","Com coroinha","Cada espelho com uma coroinha de luzes.",18e3,3]]),Dt("andon","front","Letreiro (andon)","行灯","andon","red",[["tokaido","東海道 丸","Tōkaidō-maru: o nome de estrada do caminhão.",0,0],["ichiban","一番星","Ichibanboshi: a primeira estrela da noite.",8e3,1],["yume","夢街道","Yume Kaidō: a estrada dos sonhos.",8e3,1],["otoko","男一匹","Otoko ippiki: um homem sozinho na estrada.",1e4,2],["hokuto","北斗星","Hokutosei: a Ursa Maior que guia à noite.",1e4,2],["bakuso","爆走一番","Bakusō ichiban: o mais veloz da estrada.",12e3,2],["aishu","哀愁","Aishū: a melancolia do estradeiro.",1e4,2],["tenka","天下御免","Tenka gomen: com licença do mundo inteiro.",14e3,3],["ippiki","一匹狼","Ippiki ōkami: o lobo solitário.",12e3,2],["naniwa","浪花丸","Naniwa-maru: o barco de Osaka.",1e4,2],["inazuma","稲妻","Inazuma: o relâmpago.",1e4,2],["ryuko","竜虎","Ryūko: o dragão e o tigre.",14e3,3],["yozakura","夜桜","Yozakura: cerejeiras à noite.",12e3,2],["fujin","風神","Fūjin: o deus do vento.",12e3,2]]),Dt("side","side","Painel lateral (mural)","サイドパネル","frame","gold",[["fuji","Fuji e grous","Monte Fuji ao amanhecer, sol nascente e grous.",0,0],["sun","Sol nascente","Raios vermelhos e brancos de ponta a ponta.",22e3,3],["wave","Grande onda","Ondas enormes com espuma, barcos e o Fuji ao fundo.",34e3,5],["koi","Lago das carpas","Carpas coloridas entre flores de lótus.",3e4,4],["moon","Sakura ao luar","Noite azul, lua cheia e galhos de cerejeira.",38e3,5],["fans","Leques dourados","Leques abertos sobre um fundo vermelho.",3e4,4],["thunder","Raijin","Raios e nuvens de tempestade do deus do trovão.",36e3,5],["dragon","Dragão e pérola","Um dragão serpenteando atrás da pérola em chamas.",44e3,6],["tiger","Tigre no bambu","O tigre espreitando no bambuzal.",4e4,5],["castle","Castelo e sakura","Castelo japonês entre cerejeiras ao entardecer.",36e3,5],["hanabi","Fogos de verão","Fogos de artifício sobre o rio (花火).",32e3,4],["galaxy","Via Láctea","A estrada das estrelas (銀河).",34e3,5],["torii","Torii no mar","O portal vermelho na maré ao pôr do sol.",34e3,5]]),Dt("guard","side","Saia lateral","サイドバンパー","metal","chrome",[["std","Padrão","Saia cromada entre as rodas com filete dourado.",0,0],["funadeco","Funadeco","Saia funda e curva em forma de barco.",26e3,4],["bars","Grade de barras","Trilhos com barras verticais.",18e3,3],["double","Trilho duplo","Dois trilhos cromados.",14e3,2],["plain","Painel liso","Painel baixo e liso.",8e3,1],["fins","Aletas","Aletas inclinadas entre dois trilhos.",2e4,3],["lamps","Trilho de luzes","Dois trilhos, cada um com lâmpadas.",24e3,4]]),Dt("stacks","side","Escapamentos","煙突","metal","chrome",[["twin","Duplo","Duas chaminés atrás da cabine, pontas douradas.",0,0],["quad","Quádruplo","Mais um par de chaminés, mais alto.",26e3,4],["tall","Duplo alto","Duas chaminés bem altas.",16e3,2],["bent","Curvados","Chaminés com a ponta virada para trás.",2e4,3],["fat","Grossos","Duas chaminés largas com bocas grandes.",22e3,3],["none","Sem chaminés","Escapamento por baixo.",2e3,0],["rings","Com anéis","Chaminés com anéis dourados de enfeite.",22e3,3],["six","Seis chaminés","Três de cada lado, em escada.",34e3,5]]),Dt("wheels","side","Rodas","ホイール","metal","chrome",[["disc","Disco","Disco cromado com porcas.",0,0],["spokes","Raios","Seis raios retos.",14e3,2],["star","Estrela","Cinco raios largos em estrela.",16e3,2],["vented","Ventilada","Disco com furos redondos.",12e3,1],["dome","Calota abaulada","Calota lisa e brilhante.",18e3,3],["turbine","Turbina","Muitas pás curvas, como uma turbina.",18e3,3],["mesh","Malha","Doze raios finos cruzados.",16e3,2],["deep","Aro fundo","Aro largo e centro afundado.",14e3,2]]),Dt("flaps","side","Para-lamas (lameiros)","泥除け","flap","red",[["yume","夢","Yume: sonho.",0,0],["otoko","男","Otoko: homem.",4e3,1],["ryu","龍","Ryū: dragão.",6e3,1],["samurai","侍","Samurai.",6e3,1],["matsuri","祭","Matsuri: festa.",6e3,1],["hana","華","Hana: flor, esplendor.",6e3,1],["oni","鬼","Oni: o demônio.",6e3,1],["tora","虎","Tora: tigre.",6e3,1],["sakura","桜","Sakura: cerejeira.",6e3,1],["honoo","炎","Honō: chama.",6e3,1],["tamashii","魂","Tamashii: alma.",6e3,1],["iki","粋","Iki: estilo, elegância.",6e3,1]]),Dt("rear","rear","Porta traseira (mural)","後扉","frame","gold",[["koi","Carpa saltando","A carpa sobe a cachoeira: perseverança.",0,0],["fuji","Fuji vermelho","O Fuji vermelho do fim de verão.",18e3,3],["tiger","Olhos do tigre","Listras de tigre e um olhar que assusta quem vem atrás.",24e3,4],["sun","Sol nascente","Raios vermelhos e brancos.",16e3,2],["waves","Mar bravo","Ondas e espuma subindo pela porta.",22e3,3],["dragon","Dragão","Um dragão enrolado com a pérola.",3e4,5],["hanabi","Fogos","Fogos de artifício sobre a cidade.",22e3,3],["sakura","Galho de sakura","Um galho florido sobre fundo rosa.",2e4,3],["torii","Torii","Portal vermelho no mar ao pôr do sol.",24e3,4],["kanji","男道","Otokomichi: o caminho do homem, em letras de fogo.",2e4,3]]),Dt("rbumper","rear","Para-choque traseiro","リアバンパー","metal","chrome",[["fishtail","Rabo de peixe","Camadas de cromo com aletas para cima.",0,0],["sandan","Três níveis","Três degraus de cromo (三段).",28e3,4],["straight","Reto","Simples e baixo.",8e3,1],["kaku","Quadrado com luzes","Bloco reto com duas fileiras de lâmpadas.",24e3,4],["bigwings","Asas grandes","Aletas altas com lâmpadas nas pontas.",32e3,5],["funadeco","Funadeco","Fundo e curvo como um barco.",3e4,5],["ladder","Com escada","Dois níveis com degraus de cromo no meio.",22e3,3]]),Dt("tail","rear","Lanternas e luz de freio","テールランプ","tail","red",[["round6","6 redondas","Seis lanternas redondas.",0,0],["round8","8 redondas","Oito lanternas em fila.",1e4,2],["rect","Retangulares","Quatro lanternas retangulares.",8e3,1],["stacked","Duas fileiras","Duas fileiras de lanternas pequenas.",12e3,2],["big","Redondas grandes","Quatro lanternas grandes.",12e3,2],["row12","Fileira longa","Doze lanternas de ponta a ponta.",16e3,3],["grid","Grade de lanternas","Duas grades de 3 por 2.",14e3,2]]),Dt("lamps","lights","Luzes de marcação","マーカーランプ","lamp","rainbow",[["round","Redondas","Lâmpadas redondas pequenas.",0,0],["big","Redondas grandes","Lâmpadas maiores e mais fortes.",16e3,2],["bullet","Bala","Lâmpadas compridas em forma de bala.",18e3,3],["square","Quadradas","Lâmpadas quadradas.",14e3,2],["loaded","Carregado","Uma fileira a mais em volta do baú.",3e4,5],["crystal","Cristal","Lâmpadas lapidadas como joias.",22e3,3],["tri","Triangulares","Lâmpadas de três pontas.",16e3,2]]),Dt("effect","lights","Efeito das luzes","点滅","none","-",[["chase","Sequencial","As luzes correm em sequência.",0,0],["blink","Pisca juntas","Todas piscam ao mesmo tempo.",6e3,1],["alt","Alternado","Metade pisca de cada vez.",6e3,1],["breathe","Respiração","Acendem e apagam devagar.",8e3,1],["steady","Fixas","Sempre acesas no máximo.",4e3,1],["twinkle","Cintilante","Cada grupo pisca num ritmo diferente.",8e3,2],["strobe","Estrobo","Flashes rápidos, de duas em duas.",1e4,2]]),Dt("neon","lights","Neon de baixo (xenon)","アンダーネオン","neon","pink",[["none","Sem neon","Sem luz embaixo do caminhão.",0,0],["steady","Contínuo","Tubos de neon acesos embaixo do chassi.",2e4,3],["pulse","Pulsante","O neon pulsa devagar.",24e3,4],["chase","Sequencial","A luz corre da frente para trás.",28e3,4],["alt","Alternado","Frente e traseira acendem em turnos.",24e3,4],["strobe","Estrobo","Flashes rápidos embaixo do caminhão.",26e3,4]])],Wr=Object.fromEntries(Ci.map(n=>[n.id,n]));function br(n){return Ci.filter(e=>e.area===n)}function La(n,e){return Wr[n].shapes.find(t=>t.key===e)}function eu(n,e){const t=Ns[Wr[n].palette];return t.find(i=>i.id===e)??t[0]}const Xr=Object.fromEntries(Ci.map(n=>[n.id,{s:n.shapes[0].key,c:n.colour}]));function $r(n){return JSON.parse(JSON.stringify(n))}const tu="dekotora-garage2",Xb="dekotora-garage",dc=Ci.flatMap(n=>n.shapes.filter(e=>e.price===0).map(e=>e.id));function $b(n){var l,c;const e=$r(Xr),t=new Set(dc),i=new Set(n.owned??[]),s=Object.values(n.look??{}),a=(h,f,d)=>{t.add(`${h}.${f}`),d&&(e[h].s=f)};for(const h of i){const[f,d]=h.split("-");(f==="side"||f==="rear"||f==="andon")&&La(f,d)&&a(f,d,s.includes(h))}if(i.has("chrome-stacks")&&a("stacks","quad",s.includes("chrome-stacks")),i.has("chrome-crown")&&a("roof","crown",s.includes("chrome-crown")),s.includes("chrome-gold"))for(const h of Ci)h.palette==="metal"&&(e[h.id].c="gold");const r=(((l=n.look)==null?void 0:l.paint)??"").replace("paint-","");Ns.paint.some(h=>h.id===r)&&(e.cab.c=r);const o=(((c=n.look)==null?void 0:c.lamps)??"").replace("lamps-","");return Ns.lamp.some(h=>h.id===o)&&(e.lamps.c=o),{owned:[...t],look:e}}function qb(){var n;try{const e=JSON.parse(localStorage.getItem(tu)||"null");if(!e){const s=JSON.parse(localStorage.getItem(Xb)||"null");if(s){const a=$b(s);return nu(a),a}}const t=new Set([...dc,...Array.isArray(e==null?void 0:e.owned)?e.owned:[]]),i=$r(Xr);for(const s of Ci){const a=(n=e==null?void 0:e.look)==null?void 0:n[s.id];a&&La(s.id,a.s)&&t.has(`${s.id}.${a.s}`)&&(i[s.id].s=a.s),a&&Ns[s.palette].some(r=>r.id===a.c)&&(i[s.id].c=a.c)}return{owned:[...t],look:i}}catch{return{owned:[...dc],look:$r(Xr)}}}function nu(n){try{localStorage.setItem(tu,JSON.stringify(n))}catch{}}function _r(n){return Ci.reduce((e,t)=>{var i;return e+(((i=La(t.id,n[t.id].s))==null?void 0:i.style)??0)},0)}const Yb=Ci.reduce((n,e)=>n+Math.max(...e.shapes.map(t=>t.style)),0);function Fa(n,e,t,i,s,a,r){for(let o=0;o<s;o++){const l=o/s*Math.PI*2,c=(o+1)/s*Math.PI*2;n.fillStyle=o%2?a:r,n.beginPath(),n.moveTo(e,t),n.lineTo(e+Math.cos(l)*i,t+Math.sin(l)*i),n.lineTo(e+Math.cos(c)*i,t+Math.sin(c)*i),n.closePath(),n.fill()}}function ka(n,e,t,i,s,a=1){let r=a;const o=()=>(r=(r*9301+49297)%233280)/233280,l=n.createLinearGradient(0,e,0,i);l.addColorStop(0,"#1f5fae"),l.addColorStop(1,"#0d2c66"),n.fillStyle=l,n.fillRect(0,e,t,i-e);for(let c=0;c<4;c++){const h=e+c*s*.62;for(let f=-s+c%2*(s/2);f<t+s;f+=s){n.fillStyle=c%2?"#2f74c4":"#255fb0",n.beginPath(),n.arc(f,h+s*.55,s*.55,Math.PI,0),n.fill(),n.strokeStyle="#f4f7fb",n.lineWidth=1.6,n.beginPath(),n.arc(f,h+s*.55,s*.55,Math.PI*1.08,Math.PI*1.75),n.stroke(),n.fillStyle="#ffffff";for(let d=0;d<3;d++){const u=Math.PI*(1.2+d*.17);n.beginPath(),n.arc(f+Math.cos(u)*s*.55,h+s*.55+Math.sin(u)*s*.55,1.1+o()*.8,0,Math.PI*2),n.fill()}}}}function Pi(n,e,t,i,s){let a=s;const r=()=>(a=(a*9301+49297)%233280)/233280;for(let o=0;o<i;o++){const l=r()*e,c=r()*t*.7,h=1.6+r()*1.4;n.fillStyle=o%4?"#f8b4cd":"#ffffff";for(let f=0;f<5;f++){const d=f/5*Math.PI*2;n.beginPath(),n.arc(l+Math.cos(d)*h*.7,c+Math.sin(d)*h*.7,h*.6,0,Math.PI*2),n.fill()}n.fillStyle="#e04f86",n.fillRect(l-.5,c-.5,1,1)}}function Pt(n,e,t,i){n.fillStyle="#f3c53c",n.strokeStyle="#8a5a12",n.lineWidth=1;for(const[s,a,r]of[[0,0,1],[1.1,-.35,.8],[2,.05,.9],[-1,.1,.7]])n.beginPath(),n.arc(e+s*i,t+a*i,r*i,0,Math.PI*2),n.fill(),n.stroke();n.fillRect(e-1.3*i,t,4*i,.9*i)}let ma="#f6cf48";function Da(n,e){const t=new xe(n);return e>0?t.lerp(new xe(1,1,1),e):t.multiplyScalar(1+e),`#${t.getHexString()}`}function wt(n,e,t){n.strokeStyle=Da(ma,-.6),n.lineWidth=6,n.strokeRect(3,3,e-6,t-6),n.strokeStyle=ma,n.lineWidth=3,n.strokeRect(3,3,e-6,t-6),n.strokeStyle=Da(ma,.6),n.lineWidth=1,n.strokeRect(5,5,e-10,t-10)}function Wi(n,e,t,i,s,a,r=1){n.save(),n.translate(e,t),n.scale(r*i,i),n.rotate(-.35),n.fillStyle=s,n.strokeStyle="#1a1a1a",n.lineWidth=.8,n.beginPath(),n.ellipse(0,0,16,7,0,0,Math.PI*2),n.fill(),n.stroke(),n.beginPath(),n.moveTo(-13,0),n.lineTo(-27,-9),n.lineTo(-23,0),n.lineTo(-27,9),n.closePath(),n.fill(),n.stroke(),n.fillStyle=a,n.beginPath(),n.ellipse(2,-2,6,3.5,.2,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(-7,1,3.5,2.5,0,0,Math.PI*2),n.fill(),n.fillStyle="#111",n.beginPath(),n.arc(11,-2,1.2,0,Math.PI*2),n.fill(),n.restore()}function iu(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#14306e"),e.addColorStop(.45,"#3d6fc0"),e.addColorStop(.75,"#f2a24a"),e.addColorStop(1,"#f6d27a"),n.fillStyle=e,n.fillRect(0,0,256,84),n.save(),n.beginPath(),n.rect(160,0,96,84),n.clip(),Fa(n,212,40,130,22,"rgba(200,32,42,0.9)","rgba(255,236,200,0.9)"),n.restore(),n.fillStyle="#d5141e",n.beginPath(),n.arc(212,40,17,0,Math.PI*2),n.fill(),n.fillStyle="#2a3c78",n.beginPath(),n.moveTo(40,66),n.lineTo(98,18),n.lineTo(110,18),n.lineTo(172,66),n.closePath(),n.fill(),n.fillStyle="#f4f6fb",n.beginPath(),n.moveTo(82,31),n.lineTo(98,18),n.lineTo(110,18),n.lineTo(127,31);for(let t=127;t>=82;t-=5)n.lineTo(t,31+(t/5%2?4:0));n.closePath(),n.fill(),Pt(n,28,20,5),Pt(n,140,46,4),Pt(n,60,52,4);for(const[t,i,s]of[[130,16,1],[150,24,.8]])n.save(),n.translate(t,i),n.scale(s,s),n.strokeStyle="#ffffff",n.lineWidth=2,n.beginPath(),n.moveTo(-9,-3),n.quadraticCurveTo(-3,2,0,0),n.quadraticCurveTo(3,2,9,-3),n.stroke(),n.fillStyle="#d5141e",n.fillRect(-1,-1,2,2),n.restore();ka(n,62,256,84,13,7),Wi(n,30,64,.7,"#f07a1a","#ffffff"),Pi(n,256,84,30,11),wt(n,256,84),n.fillStyle="#14141a",n.fillRect(236,10,14,50),n.strokeStyle="#f6cf48",n.lineWidth=1,n.strokeRect(236.5,10.5,13,49),n.fillStyle="#f6cf48",n.font="bold 11px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",n.textAlign="center",n.textBaseline="middle",["東","海","道"].forEach((t,i)=>n.fillText(t,243,19+i*15))}function su(n){Fa(n,50,54,120,24,"#c8202a","#f6ead0"),n.fillStyle="#d5141e",n.beginPath(),n.arc(50,54,20,0,Math.PI*2),n.fill(),n.strokeStyle="#f6cf48",n.lineWidth=2,n.beginPath(),n.arc(50,54,22,0,Math.PI*2),n.stroke(),Wi(n,52,56,1.2,"#ffffff","#e0381c"),Pt(n,14,18,4),Pt(n,74,24,4),ka(n,86,100,116,14,3),Pi(n,100,116,18,5),wt(n,100,116),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(49.5,6,1,104)}function au(n,e,t,i){const s=t.s1??"#1f4fa8",a=t.s2??"#c8282b";switch(i){case"double":n.fillStyle=s,n.fillRect(0,58,e,5),n.fillRect(0,66,e,5),n.fillStyle=a,n.fillRect(0,74,e,2);break;case"wide":n.fillStyle=s,n.fillRect(0,56,e,18),n.fillStyle=a,n.fillRect(0,63.5,e,3);break;case"wave":n.fillStyle=s,n.beginPath(),n.moveTo(0,74);for(let r=0;r<=e;r+=2)n.lineTo(r,61+Math.sin(r/7)*3.5);n.lineTo(e,74),n.closePath(),n.fill(),n.strokeStyle=a,n.lineWidth=2,n.beginPath();for(let r=0;r<=e;r+=2)n.lineTo(r,76+Math.sin(r/7+1.2)*2);n.stroke();break;case"flames":{n.fillStyle=a,n.fillRect(0,104,e,8);for(const[r,o]of[[a,1],[s,.62]]){n.fillStyle=r,n.beginPath(),n.moveTo(0,112);for(let l=0;l<e;l+=12){const c=(28+l*7%17)*o;n.quadraticCurveTo(l+2,112-c*.5,l+6,112-c),n.quadraticCurveTo(l+7,112-c*.45,l+12,112-4*o)}n.lineTo(e,112),n.closePath(),n.fill()}break}case"plain":n.fillStyle=a,n.fillRect(0,66,e,2);break;case"sakura":n.fillStyle=s,n.fillRect(0,60,e,11);for(let r=6;r<e;r+=15){for(let o=0;o<5;o++){const l=o/5*Math.PI*2-Math.PI/2;n.fillStyle="#f8b4cd",n.beginPath(),n.arc(r+Math.cos(l)*2.6,65.5+Math.sin(l)*2.6,2.2,0,Math.PI*2),n.fill()}n.fillStyle="#f6cf48",n.fillRect(r-.8,64.7,1.6,1.6)}n.fillStyle=a,n.fillRect(0,72,e,2);break;case"seigaiha":n.save(),n.beginPath(),n.rect(0,57,e,17),n.clip(),n.fillStyle=s,n.fillRect(0,57,e,17);for(let r=60;r<80;r+=4)for(let o=(r-60)/4%2?4:0;o<e+8;o+=8)for(const[l,c]of[[4,a],[2.8,s],[1.6,a]])n.fillStyle=c,n.beginPath(),n.arc(o,r,l,Math.PI,0),n.fill();n.restore(),n.fillStyle=a,n.fillRect(0,74,e,2);break;case"rays":n.save(),n.beginPath(),n.rect(0,56,e,56),n.clip();for(const r of[0,e])for(let o=0;o<9;o++){const l=Math.PI+o/9*Math.PI,c=l+Math.PI/18;n.fillStyle=o%2?s:a,n.beginPath(),n.moveTo(r,112),n.lineTo(r+Math.cos(l)*90,112+Math.sin(l)*90),n.lineTo(r+Math.cos(c)*90,112+Math.sin(c)*90),n.closePath(),n.fill()}n.restore();break;case"checker":for(let r=0;r<2;r++)for(let o=0;o<e;o+=6)n.fillStyle=(o/6+r)%2?s:a,n.fillRect(o,60+r*6,6,6);n.fillStyle=s,n.fillRect(0,73,e,2);break;case"tiger":for(let r=-10;r<e;r+=14)n.fillStyle=a,n.beginPath(),n.moveTo(r,112),n.lineTo(r+9,112),n.lineTo(r+14,60),n.closePath(),n.fill(),n.fillStyle=s,n.beginPath(),n.moveTo(r+2,112),n.lineTo(r+6,112),n.lineTo(r+11,78),n.closePath(),n.fill();break;case"kumadori":for(const[r,o,l]of[[s,7,0],[a,3,0]])n.strokeStyle=r,n.lineWidth=o,n.lineCap="round",n.beginPath(),n.moveTo(-4,100+l),n.bezierCurveTo(e*.25,52,e*.45,96,e*.6,64),n.bezierCurveTo(e*.7,46,e*.85,80,e+4,58),n.stroke(),n.beginPath(),n.moveTo(-4,76),n.quadraticCurveTo(e*.3,64,e*.42,74),n.stroke();break;default:n.fillStyle=s,n.fillRect(0,60,e,9),n.fillStyle=a,n.fillRect(0,70,e,3)}}function jb(n,e,t){n.fillStyle=e.hex,n.fillRect(0,0,120,120);const i=n.createLinearGradient(0,8,0,52);i.addColorStop(0,"#1b3d4f"),i.addColorStop(.5,"#3d6f86"),i.addColorStop(1,"#1a2b38"),n.fillStyle="#15171b",n.fillRect(5,6,110,50),n.fillStyle=i,n.fillRect(8,9,104,44),n.fillStyle="#0f4a3a",n.fillRect(8,9,104,9),n.fillStyle="#f6cf48",n.font="bold 7px 'Noto Sans JP', 'Hiragino Sans', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("夢 街 道",60,13.8),n.fillStyle="rgba(255,255,255,0.22)",n.beginPath(),n.moveTo(20,53),n.lineTo(42,19),n.lineTo(54,19),n.lineTo(32,53),n.fill(),n.beginPath(),n.moveTo(64,53),n.lineTo(80,19),n.lineTo(85,19),n.lineTo(69,53),n.fill(),n.fillStyle="#15171b",n.fillRect(59,9,2,44),n.strokeStyle="#111",n.lineWidth=1.4,n.beginPath(),n.moveTo(22,52),n.lineTo(52,44),n.moveTo(68,52),n.lineTo(98,44),n.stroke(),au(n,120,e,t),n.fillStyle="#1a1c20",n.fillRect(22,74,76,30),n.fillStyle="#f59a1a",n.fillRect(4,104,16,6),n.fillRect(100,104,16,6),n.fillStyle="#2a2d33",n.fillRect(0,112,120,8)}function Kb(n,e,t){n.fillStyle=e.hex,n.fillRect(0,0,110,120),n.fillStyle="#15171b",n.fillRect(6,6,74,46);const i=n.createLinearGradient(0,8,80,52);i.addColorStop(0,"#3d6f86"),i.addColorStop(1,"#162633"),n.fillStyle=i,n.fillRect(9,9,68,40),n.fillStyle="rgba(255,255,255,0.2)",n.beginPath(),n.moveTo(14,49),n.lineTo(34,9),n.lineTo(44,9),n.lineTo(24,49),n.fill(),n.fillStyle="#15171b",n.fillRect(84,10,20,36),n.fillStyle="#33505f",n.fillRect(86,12,16,32),au(n,110,e,t),n.strokeStyle=e.line??"#8e8f8c",n.lineWidth=1,n.strokeRect(4.5,4.5,78,104),n.fillStyle="#9aa2aa",n.fillRect(62,78,14,4),n.fillStyle="#e05a8c";for(let s=0;s<5;s++){const a=s/5*Math.PI*2-Math.PI/2;n.beginPath(),n.arc(30+Math.cos(a)*5,90+Math.sin(a)*5,4,0,Math.PI*2),n.fill()}n.fillStyle="#f6cf48",n.beginPath(),n.arc(30,90,2.5,0,Math.PI*2),n.fill(),n.fillStyle="#2a2d33",n.fillRect(0,110,110,10),n.fillStyle="#b9c0c7",n.fillRect(10,112,40,3)}function Zb(n,e,t){const i=n.createLinearGradient(0,0,0,26);i.addColorStop(0,t.hex),i.addColorStop(1,t.s1??t.hex),n.fillStyle=i,n.fillRect(0,0,128,26),n.strokeStyle="#f6cf48",n.lineWidth=2,n.strokeRect(2,2,124,22),n.fillStyle=t.ink??"#fff1a8",n.font=`bold ${e.length>3?15:17}px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,64,14)}function Jb(n){Fa(n,128,100,320,40,"#c8202a","#f6ead0"),n.fillStyle="#d5141e",n.beginPath(),n.arc(128,100,46,0,Math.PI*2),n.fill(),n.strokeStyle="#f6cf48",n.lineWidth=3,n.beginPath(),n.arc(128,100,49,0,Math.PI*2),n.stroke(),Pt(n,22,22,6),Pt(n,210,18,5),Pt(n,62,58,4),Pt(n,186,60,4),Pi(n,256,84,16,21),wt(n,256,84),n.fillStyle="#14141a",n.fillRect(118,8,20,30),n.strokeStyle="#f6cf48",n.lineWidth=1,n.strokeRect(118.5,8.5,19,29),n.fillStyle="#f6cf48",n.font="bold 12px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("日",128,16),n.fillText("本",128,30)}function Qb(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#d9cfb0"),e.addColorStop(1,"#f3ead2"),n.fillStyle=e,n.fillRect(0,0,256,84),n.fillStyle="#2a4a86",n.beginPath(),n.moveTo(150,70),n.lineTo(176,46),n.lineTo(202,70),n.fill(),n.fillStyle="#f4f6fb",n.beginPath(),n.moveTo(170,52),n.lineTo(176,46),n.lineTo(182,52),n.lineTo(178,54),n.lineTo(174,51),n.closePath(),n.fill();const t=(i,s)=>{n.fillStyle=i,n.beginPath(),n.moveTo(0,84),n.lineTo(0,46+s*6),n.quadraticCurveTo(30+s*6,2+s*8,92-s*6,10+s*8),n.quadraticCurveTo(122-s*8,16+s*6,118-s*8,34+s*4),n.quadraticCurveTo(104-s*6,24+s*4,92-s*6,36+s*4),n.quadraticCurveTo(76,62,150,84),n.closePath(),n.fill()};t("#163a72",0),t("#2a5c9e",1),t("#163a72",2),n.fillStyle="#ffffff";for(let i=0;i<=1;i+=.05){const s=30+i*88,a=8+Math.sin(i*Math.PI)*-2+i*i*26;for(let r=0;r<3;r++)n.beginPath(),n.arc(s+r*1.8,a-r*1.6+(i>.8?r*3:0),1.6-r*.3,0,Math.PI*2),n.fill()}n.strokeStyle="#e8f0fa",n.lineWidth=1.2;for(let i=0;i<4;i++)n.beginPath(),n.moveTo(4,60+i*6),n.quadraticCurveTo(36+i*4,22+i*8,84-i*4,22+i*7),n.stroke();for(const[i,s,a]of[[140,72,-.15],[214,66,.12]]){n.save(),n.translate(i,s),n.rotate(a),n.fillStyle="#e8d6a6",n.beginPath(),n.moveTo(-18,0),n.lineTo(18,-3),n.lineTo(14,3),n.lineTo(-14,4),n.closePath(),n.fill(),n.fillStyle="#2a2a30";for(let r=-12;r<=10;r+=4)n.fillRect(r,-4,2,3);n.restore()}ka(n,70,256,84,12,9),wt(n,256,84)}function e_(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#1d7470"),e.addColorStop(1,"#0c3a40"),n.fillStyle=e,n.fillRect(0,0,256,84),n.strokeStyle="rgba(200,240,235,0.35)",n.lineWidth=1;for(const[t,i,s]of[[40,20,10],[120,60,14],[200,26,12],[236,66,8],[80,44,8]])for(let a=0;a<2;a++)n.beginPath(),n.ellipse(t,i,s+a*6,(s+a*6)*.4,0,0,Math.PI*2),n.stroke();for(const[t,i,s]of[[24,66,11],[96,16,9],[168,70,12],[226,14,9],[140,34,7]])n.fillStyle="#3f8f3a",n.beginPath(),n.arc(t,i,s,.3,Math.PI*2-.1),n.lineTo(t,i),n.fill(),n.strokeStyle="#2a6a2a",n.stroke();for(const[t,i]of[[30,60],[174,62],[100,12]]){for(let s=0;s<6;s++){const a=s/6*Math.PI-Math.PI;n.fillStyle=s%2?"#f6a6c6":"#fbd3e2",n.beginPath(),n.ellipse(t+Math.cos(a)*3,i+Math.sin(a)*3,2.2,4.5,a+Math.PI/2,0,Math.PI*2),n.fill()}n.fillStyle="#f6cf48",n.fillRect(t-1,i-2,2,2)}Wi(n,60,34,.9,"#f07a1a","#ffffff"),Wi(n,130,52,1,"#ffffff","#e0381c",-1),Wi(n,196,44,.85,"#f6cf48","#1a1a1a"),Wi(n,236,36,.6,"#e0381c","#ffffff",-1),Wi(n,92,70,.6,"#ffffff","#1a1a1a"),Pi(n,256,84,14,31),wt(n,256,84)}function t_(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#0b0f2e"),e.addColorStop(1,"#2a3478"),n.fillStyle=e,n.fillRect(0,0,256,84);let t=7;const i=()=>(t=(t*9301+49297)%233280)/233280;n.fillStyle="#ffffff";for(let r=0;r<40;r++)n.fillRect(i()*256,i()*60,1,1);const s=n.createRadialGradient(176,30,10,176,30,40);s.addColorStop(0,"rgba(255,240,190,0.55)"),s.addColorStop(1,"rgba(255,240,190,0)"),n.fillStyle=s,n.fillRect(120,0,120,84),n.fillStyle="#f6ecc0",n.beginPath(),n.arc(176,30,19,0,Math.PI*2),n.fill(),n.fillStyle="rgba(200,180,120,0.35)",n.beginPath(),n.arc(170,26,4,0,Math.PI*2),n.arc(182,36,3,0,Math.PI*2),n.fill(),n.fillStyle="#0a0c1e";for(let r=0;r<4;r++){const o=80-r*11,l=26-r*4;n.beginPath(),n.moveTo(86-l,o),n.quadraticCurveTo(86,o-6,86+l,o),n.lineTo(86+l*.6,o-4),n.lineTo(86-l*.6,o-4),n.closePath(),n.fill(),n.fillRect(86-l*.45,o-1,l*.9,4)}n.fillRect(85,26,2,12);const a=(r,o,l)=>{n.strokeStyle="#2a1410",n.lineCap="round";let c=r,h=o;l.forEach(([f,d],u)=>{n.lineWidth=4-u*.8,n.beginPath(),n.moveTo(c,h),n.lineTo(f,d),n.stroke();for(let g=0;g<7;g++){const b=f+(i()-.5)*16,x=d+(i()-.5)*10;n.fillStyle=g%3?"#f2a0c0":"#fde0ea",n.beginPath(),n.arc(b,x,2+i()*1.5,0,Math.PI*2),n.fill()}c=f,h=d})};a(0,4,[[26,14],[50,12],[70,24],[84,20]]),a(256,70,[[232,60],[214,66],[200,56]]),Pi(n,256,84,22,41),wt(n,256,84)}function n_(n){const e=n.createLinearGradient(0,0,0,116);e.addColorStop(0,"#f2b45a"),e.addColorStop(.6,"#f6dc9a"),e.addColorStop(1,"#7fa6c9"),n.fillStyle=e,n.fillRect(0,0,100,116),n.fillStyle="#b8321e",n.beginPath(),n.moveTo(-6,96),n.quadraticCurveTo(30,60,44,28),n.lineTo(56,28),n.quadraticCurveTo(70,60,106,96),n.closePath(),n.fill(),n.fillStyle="#7a1c12";for(let t=0;t<5;t++)n.beginPath(),n.moveTo(46+t*2,32),n.lineTo(30+t*9,92),n.lineTo(33+t*9,92),n.closePath(),n.fill();n.fillStyle="#f4f6fb",n.beginPath(),n.moveTo(44,28),n.lineTo(56,28),n.lineTo(60,36),n.lineTo(55,33),n.lineTo(50,38),n.lineTo(45,33),n.lineTo(40,36),n.closePath(),n.fill(),Pt(n,14,20,4),Pt(n,70,14,5),Pt(n,22,70,4),ka(n,92,100,116,12,5),wt(n,100,116),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(49.5,6,1,104)}function i_(n){n.fillStyle="#f0a020",n.fillRect(0,0,100,116),n.fillStyle="#f6d070",n.beginPath(),n.ellipse(50,66,30,40,0,0,Math.PI*2),n.fill(),n.fillStyle="#18181c";for(let e=0;e<7;e++){const t=8+e*15;for(const i of[-1,1]){const s=i<0?0:100;n.beginPath(),n.moveTo(s,t),n.lineTo(50+i*(14+e%2*6),t+5),n.lineTo(s,t+9),n.closePath(),n.fill()}}n.fillStyle="#f4f3ee",n.beginPath(),n.ellipse(50,86,18,12,0,0,Math.PI*2),n.fill();for(const e of[32,68])n.fillStyle="#d8f04a",n.beginPath(),n.ellipse(e,48,10,6,e<50?.25:-.25,0,Math.PI*2),n.fill(),n.strokeStyle="#18181c",n.lineWidth=2,n.stroke(),n.fillStyle="#18181c",n.fillRect(e-1.5,42,3,12);n.fillStyle="#c8202a",n.beginPath(),n.moveTo(44,76),n.lineTo(56,76),n.lineTo(50,82),n.closePath(),n.fill(),n.fillStyle="#18181c",n.font="bold 16px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("虎",50,104),wt(n,100,116),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(49.5,6,1,104)}function s_(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#9a1018"),e.addColorStop(1,"#d42a2a"),n.fillStyle=e,n.fillRect(0,0,256,84),n.strokeStyle="rgba(255,210,120,0.25)",n.lineWidth=1;for(let i=0;i<90;i+=8)for(let s=i/8%2?8:0;s<270;s+=16)for(const a of[7,4.5,2])n.beginPath(),n.arc(s,i,a,Math.PI,0),n.stroke();const t=(i,s,a,r,o)=>{n.save(),n.translate(i,s),n.rotate(r);const l=12;for(let c=0;c<l;c++){const h=Math.PI*(1.1+c/l*.8),f=Math.PI*(1.1+(c+1)/l*.8);n.fillStyle=c%2?o:Da(o,-.18),n.beginPath(),n.moveTo(Math.cos(h)*a*.3,Math.sin(h)*a*.3),n.lineTo(Math.cos(h)*a,Math.sin(h)*a),n.lineTo(Math.cos(f)*a,Math.sin(f)*a),n.lineTo(Math.cos(f)*a*.3,Math.sin(f)*a*.3),n.closePath(),n.fill()}n.strokeStyle="#5a3208",n.lineWidth=1.2,n.beginPath(),n.arc(0,0,a,Math.PI*1.1,Math.PI*1.9),n.stroke(),n.fillStyle="#d5141e",n.beginPath(),n.arc(0,-a*.62,a*.16,0,Math.PI*2),n.fill(),n.fillStyle="#3a2008";for(let c=0;c<=l;c++){const h=Math.PI*(1.1+c/l*.8);n.fillRect(Math.cos(h)*a*.28-.5,Math.sin(h)*a*.28-.5,1,1)}n.restore()};t(48,66,44,-.25,"#f3c53c"),t(128,58,38,.1,"#f4f0e0"),t(206,70,46,.3,"#f3c53c"),t(90,84,30,.6,"#f2a0c0"),t(168,86,30,-.5,"#f2a0c0"),Pi(n,256,84,18,41),wt(n,256,84)}function a_(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#140f2e"),e.addColorStop(1,"#3a1f6a"),n.fillStyle=e,n.fillRect(0,0,256,84);let t=9;const i=()=>(t=(t*9301+49297)%233280)/233280;for(let a=0;a<14;a++){const r=i()*256,o=8+i()*40,l=8+i()*12;n.fillStyle=a%2?"#2c2650":"#463c78",n.beginPath(),n.arc(r,o,l,0,Math.PI*2),n.fill(),n.strokeStyle="#7a6ab8",n.lineWidth=1.2,n.beginPath(),n.arc(r,o,l*.6,.4,Math.PI*1.6),n.stroke()}const s=(a,r,o)=>{n.strokeStyle="#fff6b0",n.lineWidth=3.4,n.shadowColor="#ffd23a",n.shadowBlur=6,n.beginPath(),n.moveTo(a,r);let l=a,c=r;for(;c<r+o;)l+=(i()-.5)*18,c+=6+i()*6,n.lineTo(l,c);n.stroke(),n.shadowBlur=0,n.strokeStyle="#f3c53c",n.lineWidth=1.2,n.stroke()};s(40,20,64),s(120,30,56),s(200,16,70),s(160,40,40);for(let a=0;a<8;a++){const r=a/8*Math.PI*2,o=84+Math.cos(r)*22,l=34+Math.sin(r)*16;n.fillStyle="#c8202a",n.beginPath(),n.arc(o,l,5,0,Math.PI*2),n.fill(),n.fillStyle="#f3c53c",n.beginPath(),n.arc(o,l,2.4,0,Math.PI*2),n.fill()}n.fillStyle="#f3c53c",n.font="bold 20px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("雷神",226,66),wt(n,256,84)}function r_(n){Fa(n,50,70,140,28,"#c8202a","#f6ead0"),n.fillStyle="#d5141e",n.beginPath(),n.arc(50,70,24,0,Math.PI*2),n.fill(),Pt(n,16,22,5),Pt(n,70,30,4),n.fillStyle="#14141a",n.fillRect(40,92,20,18),n.fillStyle="#f6cf48",n.font="bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("旭",50,101),wt(n,100,116),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(49.5,6,1,104)}function o_(n){const e=n.createLinearGradient(0,0,0,116);e.addColorStop(0,"#f2e6c0"),e.addColorStop(1,"#c9d8e0"),n.fillStyle=e,n.fillRect(0,0,100,116),n.fillStyle="#d5141e",n.beginPath(),n.arc(72,24,12,0,Math.PI*2),n.fill(),ka(n,40,100,116,16,13),Pt(n,16,18,4),wt(n,100,116),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(49.5,6,1,104)}function l_(n,e,t){const a=Da(t,.55),r=Da(t,-.45),o=n.createLinearGradient(0,0,0,36);switch(o.addColorStop(0,a),o.addColorStop(.5,r),o.addColorStop(1,a),n.fillStyle=o,n.fillRect(0,0,96,36),n.fillStyle="#16181c",e){case"honeycomb":n.fillRect(4,4,88,28),n.fillStyle=o;for(let l=5;l<32;l+=5)for(let c=5+l/5%2*3;c<91;c+=6){n.beginPath();for(let h=0;h<6;h++){const f=h/6*Math.PI*2;n.lineTo(c+Math.cos(f)*2.6,l+Math.sin(f)*2.6)}n.closePath(),n.fill()}n.fillStyle="#16181c";for(let l=5;l<32;l+=5)for(let c=5+l/5%2*3;c<91;c+=6)n.fillRect(c-1,l-1,2,2);break;case"vertical":for(let l=6;l<90;l+=7)n.fillRect(l,4,3,28);break;case"mesh":n.fillRect(4,4,88,28),n.strokeStyle=a,n.lineWidth=1.4;for(let l=-36;l<96;l+=6)n.beginPath(),n.moveTo(l,4),n.lineTo(l+36,32),n.moveTo(l+36,4),n.lineTo(l,32),n.stroke();n.strokeStyle=t,n.lineWidth=4,n.strokeRect(2,2,92,32);break;case"emblem":for(let l=5;l<32;l+=4)n.fillRect(4,l,88,2);Fa(n,96/2,36/2,40,16,"rgba(200,32,42,0.85)","rgba(246,207,72,0.85)"),n.fillStyle=t,n.fillRect(0,0,96,3),n.fillRect(0,33,96,3),n.fillStyle="#f6cf48",n.beginPath(),n.arc(96/2,36/2,11,0,Math.PI*2),n.fill(),n.fillStyle="#c8202a",n.beginPath(),n.arc(96/2,36/2,8,0,Math.PI*2),n.fill();break;case"twin":for(let l=4;l<33;l+=4.5)n.fillRect(4,l,88,2);n.fillStyle=o,n.fillRect(0,36/2-3,96,6),n.fillStyle="#f6cf48",n.fillRect(96/2-14,36/2-1.5,28,3);break;case"kanji":for(let l=4;l<33;l+=5)n.fillRect(4,l,88,2.5);n.fillStyle="#15161a",n.fillRect(96/2-22,6,44,24),n.fillStyle="#f6cf48",n.font="bold 20px 'Noto Sans JP', 'Hiragino Sans', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("一番",96/2,36/2+1);break;case"dots":for(let l=6;l<32;l+=5)for(let c=6+l/5%2*2.5;c<91;c+=5)n.beginPath(),n.arc(c,l,1.7,0,Math.PI*2),n.fill();break;default:for(let l=4;l<33;l+=5)n.fillRect(4,l,88,2.5);e==="slats"&&(n.fillStyle="#f6cf48",n.beginPath(),n.arc(96/2,36/2,6,0,Math.PI*2),n.fill(),n.fillStyle="#c8202a",n.beginPath(),n.arc(96/2,36/2,3.6,0,Math.PI*2),n.fill())}}function c_(n,e,t){n.clearRect(0,0,32,44);const a=l=>{n.fillStyle="#c9ced4",l()},r=(l,c,h,f)=>{n.fillStyle=t,n.fillRect(l,c,h,f),n.fillStyle="rgba(255,255,255,0.55)",n.fillRect(l+1,c+1,Math.max(2,h*.3),Math.max(2,f*.3))},o=(l,c,h)=>{n.fillStyle="#c9ced4",n.beginPath(),n.arc(l,c,h+2,0,Math.PI*2),n.fill(),n.fillStyle=t,n.beginPath(),n.arc(l,c,h,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.6)",n.beginPath(),n.arc(l-h*.35,c-h*.35,h*.35,0,Math.PI*2),n.fill()};switch(e){case"round4":o(9,15,6.5),o(23,15,6.5),n.fillStyle="#f59a1a",n.fillRect(4,30,24,6);break;case"rect":a(()=>n.fillRect(1,8,30,22)),r(3,10,26,18),n.fillStyle="#f59a1a",n.fillRect(4,33,24,5);break;case"tiger":n.fillStyle="#c9ced4",n.beginPath(),n.moveTo(1,10),n.lineTo(31,18),n.lineTo(31,32),n.lineTo(1,28),n.closePath(),n.fill(),n.fillStyle=t,n.beginPath(),n.moveTo(3,13),n.lineTo(29,20),n.lineTo(29,30),n.lineTo(3,26),n.closePath(),n.fill(),n.fillStyle="rgba(255,255,255,0.55)",n.fillRect(5,15,8,3),n.fillStyle="#f59a1a",n.fillRect(4,34,24,5);break;case"six":for(const l of[11,25])for(const c of[6,16,26])o(c,l,4);n.fillStyle="#f59a1a",n.fillRect(4,35,24,5);break;case"oval":n.fillStyle="#c9ced4",n.beginPath(),n.ellipse(16,19,15,10,0,0,Math.PI*2),n.fill(),n.fillStyle=t,n.beginPath(),n.ellipse(16,19,13,8,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.6)",n.beginPath(),n.ellipse(11,16,4,2.5,0,0,Math.PI*2),n.fill(),n.fillStyle="#f59a1a",n.fillRect(4,34,24,5);break;case"guard":a(()=>n.fillRect(1,2,30,34)),r(4,5,24,13),r(4,21,24,13),n.fillStyle="#e8ecf0";for(let l=5;l<30;l+=5)n.fillRect(l,3,1.6,32);n.fillStyle="#f59a1a",n.fillRect(4,38,24,5);break;case"biground":o(16,18,12),n.fillStyle="#f59a1a",n.fillRect(6,35,20,5);break;default:a(()=>n.fillRect(1,2,30,34)),r(4,5,24,13),r(4,21,24,13),n.fillStyle="#f59a1a",n.fillRect(4,38,24,5)}}function h_(n,e,t){n.fillStyle=t.hex,n.fillRect(0,0,32,36),n.fillStyle=t.ink??"#ffffff",n.font="bold 15px 'Noto Sans JP', 'Hiragino Sans', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,16,18),n.strokeStyle="#f6cf48",n.lineWidth=1.5,n.strokeRect(2,2,28,32)}const Hc="'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";function Ki(n){let e=n;return()=>(e=(e*9301+49297)%233280)/233280}function Vs(n,e,t,i,s=11){const a=i.length*(s+4)+6;n.fillStyle="#14141a",n.fillRect(e,t,s+4,a),n.strokeStyle="#f6cf48",n.lineWidth=1,n.strokeRect(e+.5,t+.5,s+3,a-1),n.fillStyle="#f6cf48",n.font=`bold ${s}px ${Hc}`,n.textAlign="center",n.textBaseline="middle",i.forEach((r,o)=>n.fillText(r,e+(s+4)/2,t+3+(s+4)*(o+.5)))}function f_(n,e,t,i,s="#f8b4cd"){n.fillStyle=s;for(let a=0;a<5;a++){const r=a/5*Math.PI*2-Math.PI/2;n.beginPath(),n.arc(e+Math.cos(r)*i*.62,t+Math.sin(r)*i*.62,i*.5,0,Math.PI*2),n.fill()}n.fillStyle="#e04f86",n.beginPath(),n.arc(e,t,i*.22,0,Math.PI*2),n.fill()}function Wc(n,e,t,i,s){const a=Ki(s);for(let r=0;r<i;r++){n.fillStyle=r%5?"rgba(255,255,255,0.8)":"#fff6c0";const o=a()<.15?2:1;n.fillRect(a()*e,a()*t,o,o)}}function Oa(n){n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(49.5,6,1,104)}function ru(n,e,t,i,s,a=1){const r=e.length;for(let f=0;f<r;f++){const[d,u]=e[f],g=.35+.65*(f/(r-1));n.fillStyle=i,n.beginPath(),n.arc(d,u,t*g,0,Math.PI*2),n.fill()}for(let f=1;f<r-1;f+=2){const[d,u]=e[f],g=.35+.65*(f/(r-1));n.strokeStyle=s,n.lineWidth=1,n.beginPath(),n.arc(d,u+t*g*.2,t*g*.55,.15*Math.PI,.85*Math.PI),n.stroke();const[b,x]=e[f-1],m=Math.atan2(u-x,d-b)-Math.PI/2;n.fillStyle="#e0381c",n.beginPath(),n.moveTo(d+Math.cos(m)*t*g*.8,u+Math.sin(m)*t*g*.8),n.lineTo(d+Math.cos(m)*t*g*1.5,u+Math.sin(m)*t*g*1.5),n.lineTo(b+Math.cos(m)*t*g*.8,x+Math.sin(m)*t*g*.8),n.closePath(),n.fill()}const[o,l]=e[r-1],[c,h]=e[r-2];n.save(),n.translate(o,l),n.rotate(Math.atan2(l-h,o-c)),n.scale(a,a),n.fillStyle=i,n.beginPath(),n.ellipse(t*.6,0,t*1.5,t*.9,0,0,Math.PI*2),n.fill(),n.fillStyle=s,n.beginPath(),n.moveTo(t*1.4,t*.1),n.lineTo(t*2.6,t*.5),n.lineTo(t*1.2,t*.8),n.closePath(),n.fill(),n.fillStyle="#8a1010",n.beginPath(),n.moveTo(t*1.4,t*.15),n.lineTo(t*2.3,t*.45),n.lineTo(t*1.4,t*.55),n.closePath(),n.fill(),n.strokeStyle="#f6cf48",n.lineWidth=1.5,n.beginPath(),n.moveTo(t*.2,-t*.6),n.quadraticCurveTo(-t*.8,-t*1.6,-t*1.6,-t*1.3),n.moveTo(t*.6,-t*.7),n.quadraticCurveTo(-t*.2,-t*1.9,-t*1,-t*1.9),n.stroke(),n.strokeStyle="#ffffff",n.lineWidth=1,n.beginPath(),n.moveTo(t*2,t*.1),n.bezierCurveTo(t*2.8,-t*.6,t*3.2,t*.4,t*3.8,-t*.3),n.moveTo(t*2,t*.6),n.bezierCurveTo(t*2.8,t*1.4,t*3.2,t*.8,t*3.8,t*1.5),n.stroke(),n.fillStyle="#f6f040",n.beginPath(),n.arc(t*.9,-t*.3,t*.28,0,Math.PI*2),n.fill(),n.fillStyle="#111",n.fillRect(t*.85,-t*.5,t*.12,t*.4),n.fillStyle="#e0381c";for(let f=0;f<4;f++)n.beginPath(),n.moveTo(-t*.4,-t*.3+f*t*.35),n.lineTo(-t*1.6,-t*.6+f*t*.5),n.lineTo(-t*.2,f*t*.35),n.closePath(),n.fill();n.restore()}function ou(n,e,t,i){n.fillStyle="rgba(255,120,40,0.85)";for(let a=0;a<7;a++){const r=a/7*Math.PI*2;n.beginPath(),n.moveTo(e+Math.cos(r-.3)*i,t+Math.sin(r-.3)*i),n.quadraticCurveTo(e+Math.cos(r)*i*2.4,t+Math.sin(r)*i*2.4-i,e+Math.cos(r+.3)*i,t+Math.sin(r+.3)*i),n.fill()}const s=n.createRadialGradient(e-i*.3,t-i*.3,1,e,t,i);s.addColorStop(0,"#ffffff"),s.addColorStop(.5,"#f6e07a"),s.addColorStop(1,"#d89a1a"),n.fillStyle=s,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()}function d_(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#14102a"),e.addColorStop(.6,"#3a1f4a"),e.addColorStop(1,"#6a2a3a"),n.fillStyle=e,n.fillRect(0,0,256,84),n.fillStyle="rgba(200,190,230,0.25)";const t=Ki(41);for(let s=0;s<26;s++)n.beginPath(),n.arc(t()*256,50+t()*40,8+t()*10,0,Math.PI*2),n.fill();Pt(n,30,18,5),Pt(n,120,70,5),Pt(n,200,18,4);const i=[];for(let s=16;s<=192;s+=4)i.push([s,46+Math.sin(s*.055+1.2)*16]);ru(n,i,8,"#2f8a3a","#c8e070"),ou(n,222,30,7),wt(n,256,84),Vs(n,238,40,["龍"])}function u_(n){n.fillStyle="#e9e3b8",n.fillRect(0,0,256,84);const e=Ki(17);for(let t=0;t<14;t++){const i=6+t*18+e()*8,s=4+e()*3;n.fillStyle=t%2?"#6fa24a":"#4f8a36",n.fillRect(i,0,s,84),n.fillStyle="#2f5a22";for(let a=8+e()*10;a<84;a+=16)n.fillRect(i-1,a,s+2,1.5);n.fillStyle="#5e9a3a",n.beginPath(),n.ellipse(i+s+6,14+e()*30,8,2.2,-.4,0,Math.PI*2),n.fill()}n.fillStyle="#8a7a4a",n.fillRect(0,72,256,12),n.fillStyle="#e88a1a",n.beginPath(),n.ellipse(112,54,52,16,-.05,0,Math.PI*2),n.fill();for(const[t,i]of[[72,0],[92,1],[140,0],[154,1]])n.fillStyle=i?"#d07812":"#e88a1a",n.fillRect(t,58,10,16),n.fillStyle="#f4f0e4",n.fillRect(t-1,72,12,4);n.strokeStyle="#e88a1a",n.lineWidth=5,n.lineCap="round",n.beginPath(),n.moveTo(62,52),n.bezierCurveTo(40,46,44,18,30,20),n.stroke(),n.fillStyle="#e88a1a",n.beginPath(),n.arc(172,40,17,0,Math.PI*2),n.fill();for(const t of[162,182])n.beginPath(),n.arc(t,25,5,0,Math.PI*2),n.fill();n.fillStyle="#f4f0e4",n.beginPath(),n.ellipse(176,48,10,7,0,0,Math.PI*2),n.fill(),n.fillStyle="#18181c";for(let t=74;t<160;t+=10)n.beginPath(),n.moveTo(t,39),n.quadraticCurveTo(t+5,50,t-1,62),n.lineTo(t+3,62),n.quadraticCurveTo(t+8,50,t+4,39),n.closePath(),n.fill();for(const[t,i]of[[160,36],[160,44],[184,36],[184,44]])n.fillRect(t-3,i,7,2);for(const t of[166,180])n.fillStyle="#d8f04a",n.beginPath(),n.ellipse(t,38,4,2.6,0,0,Math.PI*2),n.fill(),n.fillStyle="#111",n.fillRect(t-.6,35.5,1.2,5);n.fillStyle="#c8202a",n.beginPath(),n.moveTo(172,45),n.lineTo(180,45),n.lineTo(176,49),n.closePath(),n.fill(),wt(n,256,84),Vs(n,236,12,["猛","虎"])}function p_(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#5a3a8a"),e.addColorStop(.5,"#e8705a"),e.addColorStop(1,"#f6c86a"),n.fillStyle=e,n.fillRect(0,0,256,84),n.fillStyle="#f6e070",n.beginPath(),n.arc(190,52,14,0,Math.PI*2),n.fill(),n.fillStyle="#7a4a7a",n.beginPath(),n.moveTo(0,62);for(let a=0;a<=256;a+=16)n.lineTo(a,52+Math.sin(a*.07)*6);n.lineTo(256,84),n.lineTo(0,84),n.fill();const t=100;n.fillStyle="#5a5a62",n.beginPath(),n.moveTo(t-34,70),n.lineTo(t-26,54),n.lineTo(t+26,54),n.lineTo(t+34,70),n.fill();const i=[[54,26,10],[42,20,9],[31,14,8]];for(const[a,r,o]of i){n.fillStyle="#f4f2ea",n.fillRect(t-r+4,a-o,(r-4)*2,o),n.fillStyle="#18181c";for(let l=t-r+8;l<t+r-6;l+=6)n.fillRect(l,a-o+3,2,3);n.fillStyle="#2a3a3e",n.beginPath(),n.moveTo(t-r-4,a-o+1),n.quadraticCurveTo(t-r+2,a-o-2,t-r+6,a-o-5),n.lineTo(t+r-6,a-o-5),n.quadraticCurveTo(t+r-2,a-o-2,t+r+4,a-o+1),n.fill()}n.fillStyle="#2a3a3e",n.beginPath(),n.moveTo(t-10,18),n.lineTo(t,10),n.lineTo(t+10,18),n.fill(),n.fillStyle="#f6cf48",n.fillRect(t-12,15,3,3),n.fillRect(t+9,15,3,3);const s=Ki(23);for(const a of[26,52,150,176,216]){n.fillStyle="#4a2a22",n.fillRect(a-1.5,66,3,14);for(let r=0;r<14;r++)n.fillStyle=r%3?"#f8b4cd":"#f6d6e2",n.beginPath(),n.arc(a+(s()-.5)*26,62+(s()-.5)*12,4+s()*3,0,Math.PI*2),n.fill()}Pi(n,256,84,26,29),wt(n,256,84),Vs(n,236,12,["天","守"])}function fa(n,e,t,i,s,a=16){for(let r=0;r<a;r++){const o=r/a*Math.PI*2;for(let l=.3;l<=1;l+=.18){n.fillStyle=l>.85?"#ffffff":s;const c=l>.85?1.6:1.2;n.fillRect(e+Math.cos(o)*i*l-c/2,t+Math.sin(o)*i*l-c/2,c,c)}}n.fillStyle="#fff6c0",n.fillRect(e-1,t-1,2,2)}function m_(n){const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#060a20"),e.addColorStop(1,"#1a2050"),n.fillStyle=e,n.fillRect(0,0,256,84),Wc(n,256,50,40,5);const t=[[40,24,16,"#ff5a6a"],[96,16,13,"#5ad0ff"],[150,26,18,"#f6cf48"],[205,18,12,"#9aff6a"],[70,40,9,"#ff9a2a"],[180,42,8,"#e07aff"]];for(const[i,s,a,r]of t)fa(n,i,s,a,r,18);n.fillStyle="#0c1640",n.fillRect(0,62,256,22);for(const[i,,,s]of t){n.fillStyle=s;for(let a=66;a<82;a+=3)n.fillRect(i-4+a*7%5,a,8-a*3%4,1)}n.strokeStyle="#2a1a12",n.lineWidth=4,n.beginPath(),n.moveTo(110,64),n.quadraticCurveTo(150,46,190,64),n.stroke(),n.lineWidth=1.5;for(let i=116;i<=184;i+=8){const s=64-(1-((i-150)/40)**2)*9;n.beginPath(),n.moveTo(i,s),n.lineTo(i,s-5),n.stroke()}for(let i=6;i<100;i+=10)n.fillStyle="#ff6a2a",n.beginPath(),n.ellipse(i,60,2.5,3.2,0,0,Math.PI*2),n.fill();wt(n,256,84),Vs(n,236,12,["花","火"])}function x_(n){const e=n.createLinearGradient(0,0,256,84);e.addColorStop(0,"#050818"),e.addColorStop(.5,"#1a1048"),e.addColorStop(1,"#070a22"),n.fillStyle=e,n.fillRect(0,0,256,84);const t=Ki(77);for(let s=0;s<160;s++){const a=t(),r=a*256,o=74-a*64+(t()-.5)*22,l=["rgba(170,140,255,0.10)","rgba(255,170,220,0.09)","rgba(200,230,255,0.12)"][s%3];n.fillStyle=l,n.beginPath(),n.arc(r,o,3+t()*7,0,Math.PI*2),n.fill()}Wc(n,256,84,130,9);for(let s=0;s<6;s++){const a=20+t()*210,r=8+t()*68;n.fillStyle="#ffffff",n.fillRect(a-3,r-.5,6,1),n.fillRect(a-.5,r-3,1,6)}const i=n.createLinearGradient(150,12,200,30);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(1,"#ffffff"),n.strokeStyle=i,n.lineWidth=1.5,n.beginPath(),n.moveTo(150,12),n.lineTo(200,30),n.stroke(),n.fillStyle="#e88a5a",n.beginPath(),n.arc(60,30,9,0,Math.PI*2),n.fill(),n.strokeStyle="#f6d6a0",n.lineWidth=1.5,n.beginPath(),n.ellipse(60,30,16,4,-.3,0,Math.PI*2),n.stroke(),wt(n,256,84),Vs(n,236,12,["銀","河"])}function lu(n,e,t,i){n.fillStyle="#d42a1a",n.fillRect(e-13*i,t-30*i,3.5*i,30*i),n.fillRect(e+9.5*i,t-30*i,3.5*i,30*i),n.fillRect(e-15*i,t-25*i,30*i,2.5*i),n.fillStyle="#18181c",n.beginPath(),n.moveTo(e-20*i,t-33*i),n.quadraticCurveTo(e,t-30*i,e+20*i,t-33*i),n.lineTo(e+19*i,t-30*i),n.lineTo(e-19*i,t-30*i),n.closePath(),n.fill(),n.fillStyle="#d42a1a",n.fillRect(e-17*i,t-30*i,34*i,2.5*i),n.fillRect(e-1.5*i,t-28*i,3*i,4*i)}function g_(n){const e=n.createLinearGradient(0,0,0,60);e.addColorStop(0,"#f07a5a"),e.addColorStop(.7,"#f6c06a"),e.addColorStop(1,"#f6e0a0"),n.fillStyle=e,n.fillRect(0,0,256,60),n.fillStyle="#fff0b0",n.beginPath(),n.arc(84,52,18,0,Math.PI*2),n.fill(),n.fillStyle="#8a4a6a",n.beginPath(),n.moveTo(0,56),n.lineTo(30,44),n.lineTo(60,54),n.lineTo(120,46),n.lineTo(160,56),n.lineTo(0,60),n.fill();const t=n.createLinearGradient(0,56,0,84);t.addColorStop(0,"#3a5aa0"),t.addColorStop(1,"#14285a"),n.fillStyle=t,n.fillRect(0,56,256,28);for(let i=58;i<84;i+=2.5){n.fillStyle="rgba(255,230,150,0.8)";const s=30-(i-58)*.4;n.fillRect(84-s/2+i*13%7-3,i,s*(.5+i*7%5/10),1)}lu(n,168,74,1.25),n.fillStyle="rgba(212,42,26,0.35)",n.fillRect(152,74,5,8),n.fillRect(180,74,5,8);for(const[i,s]of[[40,18],[52,24],[210,14]])n.strokeStyle="#3a2030",n.lineWidth=1.2,n.beginPath(),n.moveTo(i-4,s-1.5),n.quadraticCurveTo(i-1.5,s+1,i,s),n.quadraticCurveTo(i+1.5,s+1,i+4,s-1.5),n.stroke();wt(n,256,84),Vs(n,236,12,["厳","島"])}function b_(n){const e=n.createLinearGradient(0,0,0,116);e.addColorStop(0,"#1a1030"),e.addColorStop(1,"#5a1a2a"),n.fillStyle=e,n.fillRect(0,0,100,116),Pt(n,18,20,4),Pt(n,70,96,5),Pt(n,24,80,4);const t=[];for(let i=0;i<=1;i+=.025){const s=108-i*82;t.push([50+Math.sin(i*Math.PI*3.2)*28,s])}ru(n,t,6.5,"#2f8a3a","#c8e070",1.1),ou(n,78,14,6),wt(n,100,116),Oa(n)}function __(n){const e=n.createLinearGradient(0,0,0,116);e.addColorStop(0,"#060a20"),e.addColorStop(1,"#22205a"),n.fillStyle=e,n.fillRect(0,0,100,116),Wc(n,100,80,30,3),fa(n,34,30,20,"#ff5a6a",20),fa(n,72,46,16,"#5ad0ff",18),fa(n,30,70,10,"#f6cf48",14),fa(n,76,16,9,"#9aff6a",12),n.fillStyle="#0c1640",n.fillRect(0,92,100,24);for(let t=8;t<100;t+=12)n.fillStyle="#ff6a2a",n.beginPath(),n.ellipse(t,92,3,4,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,106,42,0.4)",n.fillRect(t-2,98,4,10);wt(n,100,116),Oa(n)}function v_(n){const e=n.createLinearGradient(0,0,0,116);e.addColorStop(0,"#f6d6e2"),e.addColorStop(1,"#e88aae"),n.fillStyle=e,n.fillRect(0,0,100,116),n.fillStyle="#f6f2f4",n.beginPath(),n.arc(64,40,22,0,Math.PI*2),n.fill(),n.strokeStyle="#3a2420",n.lineCap="round";for(const[i,s]of[[6,[0,96,30,78,52,70,96,30]],[3,[30,78,22,52,34,26]],[3,[52,70,70,88,92,92]],[2,[70,52,84,60]]]){n.lineWidth=i,n.beginPath(),n.moveTo(s[0],s[1]);for(let a=2;a<s.length;a+=2)n.lineTo(s[a],s[a+1]);n.stroke()}const t=Ki(31);for(const[i,s]of[[30,78],[52,70],[74,50],[90,34],[22,52],[34,26],[70,88],[92,92],[84,60],[10,90]])for(let a=0;a<4;a++)f_(n,i+(t()-.5)*14,s+(t()-.5)*12,3.5+t()*2,a%2?"#ffffff":"#f8b4cd");Pi(n,100,116,16,7),n.fillStyle="#c8202a",n.fillRect(8,8,14,30),n.fillStyle="#ffffff",n.font=`bold 11px ${Hc}`,n.textAlign="center",n.textBaseline="middle",n.fillText("夜",15,16),n.fillText("桜",15,30),wt(n,100,116),Oa(n)}function M_(n){const e=n.createLinearGradient(0,0,0,80);e.addColorStop(0,"#f07a5a"),e.addColorStop(1,"#f6e0a0"),n.fillStyle=e,n.fillRect(0,0,100,80),n.fillStyle="#fff0b0",n.beginPath(),n.arc(50,70,20,0,Math.PI*2),n.fill(),n.fillStyle="#24407a",n.fillRect(0,78,100,38);for(let t=80;t<112;t+=3)n.fillStyle="rgba(255,230,150,0.7)",n.fillRect(50-(30-(t-80)*.5)/2,t,30-(t-80)*.5,1);lu(n,50,96,1.9),wt(n,100,116),Oa(n)}function y_(n){n.fillStyle="#14141a",n.fillRect(0,0,100,116);const e=Ki(53);for(const[t,i]of[["#c8202a",1],["#f07a1a",.7],["#f6cf48",.4]]){n.fillStyle=t,n.beginPath(),n.moveTo(0,116);for(let s=0;s<=100;s+=10)n.lineTo(s+5,116-(30+e()*40)*i),n.lineTo(s+10,116-8*i);n.lineTo(100,116),n.fill()}n.font=`900 34px ${Hc}`,n.textAlign="center",n.textBaseline="middle",n.lineWidth=5,n.strokeStyle="#f6cf48",n.fillStyle="#c8202a";for(const[t,i]of[["男",30],["道",66]])n.strokeText(t,50,i),n.fillText(t,50,i);wt(n,100,116),Oa(n)}const S_={fuji:iu,sun:Jb,wave:Qb,koi:e_,moon:t_,fans:s_,thunder:a_,dragon:d_,tiger:u_,castle:p_,hanabi:m_,galaxy:x_,torii:g_},T_={koi:su,fuji:n_,tiger:i_,sun:r_,waves:o_,dragon:b_,hanabi:__,sakura:v_,torii:M_,kanji:y_},E_={tokaido:"東海道 丸",ichiban:"一番星",yume:"夢街道",otoko:"男一匹",hokuto:"北斗星",bakuso:"爆走一番",aishu:"哀愁",tenka:"天下御免",ippiki:"一匹狼",naniwa:"浪花丸",inazuma:"稲妻",ryuko:"竜虎",yozakura:"夜桜",fujin:"風神"},w_={yume:"夢",otoko:"男",ryu:"龍",samurai:"侍",matsuri:"祭",hana:"華",oni:"鬼",tora:"虎",sakura:"桜",honoo:"炎",tamashii:"魂",iki:"粋"},Of=new Map;function Mi(n,e,t,i){let s=Of.get(n);return s||(s=Ht(e,t,i),Of.set(n,s)),s}const Yi=Ht(32,32,n=>{const e=n.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,32,32)},1),A_=Ht(32,32,n=>{const e=n.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,32,32)},1);let cu=null,xa=null;function R_(){return xa??(xa=new io({vertexColors:!0,metalness:.92,roughness:.22,flatShading:!0,envMapIntensity:1.05,envMap:cu})),xa}function il(n){cu=n,xa&&(xa.envMap=n,xa.needsUpdate=!0)}function cn(n,e,t,i,s,a,r=0,o=!1){const l=new Gt(n,e);if(o){const h=l.getAttribute("uv");for(let f=0;f<h.count;f++)h.setX(f,1-h.getX(f))}const c=new Oe(l,t);return c.position.set(i,s,a),c.rotation.y=r,c}const ra=n=>new xe(n).getHex();function C_(n=Xr){const e=new pn,t=[],i=p=>eu(p,n[p].c),s=p=>n[p].s,a=i("cab"),r=new at,o=new at,l=new at,c=13225942,h=15922423,f=15778362,d=1710621,u=[0,0,Math.PI/2],g=[Math.PI/2,0,0],b=p=>{const F=i(p),B=ra(F.hex),W=new xe(B).lerp(new xe(1,1,1),.3).getHex(),U=F.id==="white"?r:o,ue=F.id==="gold"?h:f;return{b:U,m:B,hi:W,accent:ue}},x=[],m=(p,F,B,W,U=.08)=>x.push([p,F,B,W,U]),v=(p,F,B,W,U,ue,se=.08)=>{for(let he=p;he<=F+1e-6;he+=B)m(he,W,U,ue,se)};r.box(2,.45,10.4,2039843,[0,.95,0]),o.cyl(.33,.33,1.5,14,h,[-1,1,-1.7],g),o.cyl(.2,.2,.9,10,c,[1,1,-1.4],g),r.rbox(2.46,2.5,2.25,.16,ra(a.hex),[0,2.42,-4.42]),o.rbox(2.5,2.95,8.1,.1,11121082,[0,2.78,1.45]);for(const p of[-1.27,1.27]){o.rbox(.1,.16,8.15,.04,h,[p,4.24,1.45]),o.rbox(.1,.16,8.15,.04,h,[p,1.32,1.45]);for(const F of[-2.58,5.48])o.rbox(.14,3,.14,.04,h,[p,2.78,F])}o.rbox(2.7,.8,.32,.1,c,[0,4.62,-2.45]),o.rbox(2.95,.12,.36,.05,h,[0,5.04,-2.45]);for(const p of[-1.42,1.42])o.rbox(.1,1,.3,.04,h,[p,4.5,-2.45],[0,0,p>0?-.35:.35]);o.rbox(2.7,.2,.18,.06,h,[0,4.28,5.52]);for(const p of[-.78,-.3,.3,.78])o.cyl(.035,.035,2.55,6,h,[p,2.75,5.58]),o.box(.09,.34,.09,c,[p+.08,2.2,5.63]);for(const p of[1.02,1.32])o.cyl(.03,.03,2.9,6,h,[p,2.6,5.66]);for(let p=1.3;p<4;p+=.35)o.cyl(.022,.022,.32,5,h,[1.17,p,5.66],u);o.rbox(2.55,.68,.34,.1,c,[0,4.76,5.36]);{const p=b("wheels"),F=s("wheels"),B=(W,U,ue)=>{const se=Math.sign(W),he=W+se*(ue?.33:.22);r.cyl(.55,.55,ue?.64:.42,18,d,[W,.55,U],u),r.cyl(.42,.42,ue?.66:.44,18,2763310,[W,.55,U],u);const R=_=>{for(let O=0;O<8;O++){const ee=O/8*Math.PI*2;p.b.box(.05,.05,.05,p.hi,[he+se*.04,.55+Math.sin(ee)*_,U+Math.cos(ee)*_])}};switch(F){case"spokes":case"star":{const _=F==="star"?5:6;r.cyl(.36,.36,.04,16,1381914,[he,.55,U],u),p.b.cyl(.38,.38,.05,16,p.m,[he-se*.01,.55,U],u);for(let O=0;O<_;O++){const ee=O/_*Math.PI*2;p.b.box(.06,F==="star"?.16:.07,.34,p.hi,[he+se*.03,.55+Math.sin(ee)*.17,U+Math.cos(ee)*.17],[-ee,0,0])}p.b.cyl(.1,.13,.14,10,p.hi,[he+se*.06,.55,U],u);break}case"vented":p.b.cyl(.36,.36,.05,16,p.m,[he,.55,U],u);for(let _=0;_<8;_++){const O=_/8*Math.PI*2+.2;r.cyl(.06,.06,.06,8,1118484,[he+se*.01,.55+Math.sin(O)*.24,U+Math.cos(O)*.24],u)}p.b.cyl(.12,.16,.12,10,p.hi,[he+se*.05,.55,U],u);break;case"turbine":r.cyl(.36,.36,.04,16,1381914,[he,.55,U],u),p.b.cyl(.4,.4,.05,18,p.m,[he-se*.01,.55,U],u);for(let _=0;_<12;_++){const O=_/12*Math.PI*2;p.b.box(.05,.05,.22,p.hi,[he+se*.03,.55+Math.sin(O)*.22,U+Math.cos(O)*.22],[-O+.9,0,0])}p.b.cyl(.11,.11,.12,10,p.accent,[he+se*.05,.55,U],u);break;case"mesh":r.cyl(.36,.36,.04,16,1381914,[he,.55,U],u),p.b.cyl(.39,.39,.05,18,p.m,[he-se*.01,.55,U],u);for(let _=0;_<12;_++){const O=_/12*Math.PI*2;p.b.box(.035,.035,.36,p.hi,[he+se*.03,.55+Math.sin(O)*.16,U+Math.cos(O)*.16],[-O+(_%2?.35:-.35),0,0])}p.b.cyl(.09,.12,.12,10,p.hi,[he+se*.05,.55,U],u);break;case"deep":p.b.cyl(.45,.45,.06,20,p.hi,[he+se*.02,.55,U],u),r.cyl(.33,.33,.07,16,1052691,[he+se*.03,.55,U],u),p.b.cyl(.15,.2,.1,10,p.m,[he+se*.05,.55,U],u),p.b.cyl(.06,.06,.06,8,p.accent,[he+se*.11,.55,U],u);break;case"dome":p.b.ico(.38,p.m,[he,.55,U],[.32,1,1]),p.b.cyl(.06,.08,.06,8,p.accent,[he+se*.12,.55,U],u);break;default:p.b.cyl(.36,.36,.05,16,p.hi,[he,.55,U],u),p.b.cyl(.14,.2,.16,10,p.m,[he+se*.05,.55,U],u),R(.25)}};for(const W of[-1.03,1.03])B(W,-3.75,!1),B(W*.98,2.45,!0),B(W*.98,3.75,!0)}{const p=b("fbumper");switch(s("fbumper")){case"funadeco":p.b.rbox(3,.8,.8,.3,p.m,[0,.82,-5.85]),p.b.rbox(3.1,.12,.86,.05,p.hi,[0,1.26,-5.85]),p.b.rbox(2.6,.2,.7,.08,p.hi,[0,.38,-5.95]);for(const F of[-1.55,1.55])p.b.rbox(.3,.7,.6,.12,p.m,[F,.86,-5.75],[0,F>0?.4:-.4,0]);v(-1.25,1.25,.25,.82,-6.26,"z",.075),v(-1,1,.25,1.06,-6.22,"z",.06);break;case"sandan":p.b.rbox(3,.28,.9,.08,p.m,[0,.55,-5.85]),p.b.rbox(2.9,.3,.7,.08,p.hi,[0,.86,-5.75]),p.b.rbox(2.8,.25,.5,.08,p.m,[0,1.15,-5.65]),v(-1.3,1.3,.26,.55,-6.31,"z",.07),v(-1.2,1.2,.3,.86,-6.11,"z",.07),v(-1.1,1.1,.275,1.15,-5.91,"z",.06);break;case"kaku":p.b.rbox(2.9,.75,.6,.05,p.m,[0,.85,-5.75]),p.b.rbox(2.95,.08,.64,.02,p.hi,[0,1.24,-5.75]),v(-1.2,1.2,.3,.7,-6.06,"z",.08),v(-1.2,1.2,.3,1,-6.06,"z",.08);break;case"duckbill":p.b.rbox(2.9,.5,.55,.12,p.m,[0,.95,-5.72]),p.b.rbox(2.95,.08,.6,.03,p.hi,[0,1.22,-5.72]),p.b.rbox(1.9,.1,1.1,.05,p.m,[0,.66,-6.2]);for(const F of[-1.2,1.2])p.b.rbox(.9,.1,.8,.05,p.m,[F,.66,-6],[0,F>0?-.5:.5,0]);p.b.rbox(1.95,.05,.06,.02,p.accent,[0,.72,-6.74]),v(-.85,.85,.17,.74,-6.72,"y",.06),v(-1.2,1.2,.3,.95,-6.01,"z",.07);break;case"bullbar":p.b.rbox(2.8,.5,.5,.14,p.m,[0,.86,-5.7]);for(const F of[.75,1.45])p.b.cyl(.05,.05,2.7,8,p.hi,[0,F,-6.12],u);for(const F of[-1.25,-.45,.45,1.25])p.b.cyl(.045,.045,.85,8,p.hi,[F,1.1,-6.12]);for(const F of[-1.25,1.25])p.b.cyl(.04,.04,.45,6,p.m,[F,.8,-5.92],g);for(const F of[-.85,.85])p.b.cyl(.13,.13,.12,12,p.hi,[F,1.56,-6.12],g),l.cyl(.1,.1,.06,12,16774351,[F,1.56,-6.2],g);v(-1,1,.25,.75,-6.19,"z",.06);break;case"spoiler":p.b.rbox(2.8,.45,.5,.14,p.m,[0,.92,-5.7]),p.b.rbox(3,.06,.9,.02,p.hi,[0,.62,-5.85]),v(-1.2,1.2,.3,.92,-5.96,"z",.07);break;default:if(p.b.rbox(2.8,.55,.5,.16,p.m,[0,.86,-5.7]),p.b.rbox(2.9,.12,.56,.05,p.hi,[0,1.17,-5.7]),p.b.rbox(2.5,.14,.4,.05,p.hi,[0,.52,-5.78]),v(-1.2,1.2,.3,.86,-5.97,"z",.08),s("fbumper")==="wings")for(const F of[-1.6,1.6])p.b.rbox(.42,.14,.5,.05,p.hi,[F,1.3,-5.7],[0,0,F>0?.45:-.45]),p.b.rbox(.1,.62,.1,.03,p.m,[F*.92,1.5,-5.7]),m(F*.92,1.88,-5.76,"z",.07),m(F*.92,1.6,-5.76,"z",.06)}}{const p=b("grille"),F=s("grille"),B=F==="emblem",W=B?1.5:1.42,U=B?.62:.52;p.b.rbox(W+.1,U+.1,.07,.03,p.m,[0,1.835,-5.575]);const ue=Mi(`grille-${F}-${i("grille").id}`,96,36,O=>l_(O,F,i("grille").hex)),se=mn({map:ue,flatShading:!1});t.push(se),e.add(cn(W,U,se,0,1.835,-5.615,Math.PI)),F==="lamps"&&v(-.6,.6,.15,1.835,-5.63,"z",.045);const he=i("headlights"),R=Mi(`head-${s("headlights")}-${he.id}`,32,44,O=>c_(O,s("headlights"),he.hex)),_=mn({map:R,flatShading:!1,transparent:!0,alphaTest:.5});t.push(_),e.add(cn(.34,.46,_,.944,1.86,-5.558,Math.PI)),e.add(cn(.34,.46,_,-.944,1.86,-5.558,Math.PI,!0))}{const p=b("visor");switch(s("visor")){case"long":p.b.rbox(2.9,.16,1.3,.06,p.m,[0,3.74,-5.6],[.25,0,0]),v(-1.25,1.25,.25,3.92,-6.24,"z",.07);break;case"double":p.b.rbox(2.7,.18,.8,.07,p.m,[0,3.72,-5.4],[.32,0,0]),p.b.rbox(2.85,.12,.7,.05,p.hi,[0,3.56,-5.82],[.32,0,0]),v(-1.15,1.15,.23,3.83,-5.78,"z",.07),v(-1.25,1.25,.25,3.67,-6.17,"z",.065);break;case"fringe":{p.b.rbox(2.7,.18,.8,.07,p.m,[0,3.72,-5.4],[.32,0,0]);let F=0;for(let B=-1.25;B<=1.26;B+=.1)r.box(.06,.26,.02,F++%2?13904410:f,[B,3.7,-5.8]);v(-1.15,1.15,.23,3.86,-5.8,"z",.06);break}case"hood":p.b.rbox(2.75,.14,1.15,.06,p.m,[0,3.76,-5.48],[.18,0,0]);for(const F of[-1.37,1.37])p.b.rbox(.08,.5,1.05,.03,p.hi,[F,3.55,-5.45],[.18,0,0]);p.b.rbox(2.8,.06,.08,.02,p.accent,[0,3.86,-6.05]),v(-1.2,1.2,.24,3.76,-6.09,"z",.06);break;case"wing":p.b.rbox(3.3,.14,1,.06,p.m,[0,3.74,-5.45],[.3,0,0]);for(const F of[-1.65,1.65])p.b.rbox(.08,.42,.9,.03,p.hi,[F,3.62,-5.45],[.3,0,0]);v(-1.44,1.44,.24,3.9,-5.93,"z",.07);break;case"none":break;default:p.b.rbox(2.7,.18,.8,.07,p.m,[0,3.72,-5.4],[.32,0,0]),v(-1.15,1.15,.23,3.83,-5.78,"z",.07),s("visor")==="lamps"&&v(-1.1,1.1,.22,3.62,-5.76,"z",.06)}}const y=i("andon"),A=Mi(`andon-${s("andon")}-${y.id}`,128,26,p=>Zb(p,E_[s("andon")]??"東海道 丸",y)),T=Yt({map:A});t.push(T);{const p=b("roof"),F=s("roof");if(p.b.rbox(2.36,.5,.9,.1,p.m,[0,3.98,-4.75]),p.b.rbox(2.5,.08,1,.03,p.hi,[0,4.25,-4.75]),e.add(cn(2.2,.42,T,0,3.98,-5.21,Math.PI)),v(-1.1,1.1,.22,4.31,-5.22,"z",.06),F==="crown"){p.b.rbox(2.6,1,.36,.1,p.m,[0,4.72,-5.02]),p.b.rbox(2.8,.12,.42,.05,p.hi,[0,5.24,-5.02]);for(const B of[-1.42,1.42])p.b.rbox(.1,1.2,.34,.04,p.hi,[B,4.66,-5.02],[0,0,B>0?-.4:.4]);p.b.rbox(.16,.9,.3,.05,p.accent,[0,4.72,-5.2]),v(-1.15,1.15,.23,4.95,-5.22,"z",.08),v(-1.15,1.15,.23,4.5,-5.22,"z",.07)}else if(F==="horns"){p.b.rbox(1.6,.12,.5,.04,p.m,[0,4.33,-4.7]);for(const[B,W]of[[-.5,.9],[0,1.15],[.5,.75]])p.b.cyl(.17,.04,W,12,p.hi,[B,4.5,-4.6-W/2],[-Math.PI/2,0,0]),p.b.cyl(.18,.18,.03,12,p.accent,[B,4.5,-4.6-W],[Math.PI/2,0,0])}else if(F==="double")p.b.rbox(2.3,.5,.55,.08,p.m,[0,4.56,-4.9]),p.b.rbox(2.42,.07,.6,.03,p.hi,[0,4.84,-4.9]),e.add(cn(2.1,.4,T,0,4.56,-5.185,Math.PI)),v(-1.05,1.05,.21,4.88,-5.2,"z",.06);else if(F==="star"){p.b.rbox(.12,.5,.12,.03,p.m,[0,4.55,-4.9]);const B=[];for(let W=0;W<10;W++){const U=Math.PI/2+W/10*Math.PI*2,ue=W%2?.26:.62;B.push([Math.cos(U)*ue,5.25+Math.sin(U)*ue])}for(let W=0;W<10;W++){const[U,ue]=B[W],[se,he]=B[(W+1)%10],R=Math.hypot(se-U,he-ue);p.b.box(R+.06,.1,.14,W%2?p.hi:p.m,[(U+se)/2,(ue+he)/2,-4.95],[0,0,Math.atan2(he-ue,se-U)]),m(U,ue,-5.03,"z",.065),m((U+se)/2,(ue+he)/2,-5.03,"z",.05)}p.b.cyl(.18,.18,.1,5,p.accent,[0,5.25,-4.95],g)}else if(F==="deflector"){p.b.rbox(2.35,.08,1.4,.03,p.m,[0,4.62,-4.45],[-.5,0,0]);for(const B of[-1.17,1.17])p.b.rbox(.06,.5,1.2,.02,p.hi,[B,4.5,-4.4],[-.5,0,0]);p.b.rbox(2.4,.06,.08,.02,p.accent,[0,4.95,-3.85]),v(-1.1,1.1,.22,4.97,-3.92,"z",.06)}else if(F==="triple"){for(const[B,W,U]of[[2.7,4.55,-5.1],[2.35,4.95,-4.95],[2,5.35,-4.8]])p.b.rbox(B,.34,.28,.08,p.m,[0,W,U]),p.b.rbox(B+.12,.07,.32,.03,p.hi,[0,W+.19,U]),v(-B/2+.15,B/2-.15,.22,W,U-.15,"z",.065);for(const B of[-1.38,1.38])p.b.rbox(.08,1.3,.26,.03,p.hi,[B*.92,4.95,-4.95],[0,0,B>0?-.5:.5])}else if(F==="lightbar"){p.b.rbox(2.4,.32,.3,.08,p.m,[0,4.46,-4.85]);for(const B of[-.9,-.3,.3,.9])p.b.cyl(.16,.16,.1,14,p.hi,[B,4.46,-5.02],g),l.cyl(.12,.12,.1,14,16774351,[B,4.46,-5.06],g)}}{const p=b("mirrors"),F=s("mirrors");for(const B of[-1.38,1.38]){if(F==="bus"){p.b.cyl(.03,.03,1.2,6,p.m,[B*1.02,2.3,-5.9],[1.05,0,0]),p.b.cyl(.03,.03,.5,6,p.m,[B,1.75,-5.55],[.3,0,0]),r.cyl(.22,.22,.06,14,1776671,[B*1.05,2.6,-6.38],g),p.b.cyl(.24,.24,.04,14,p.hi,[B*1.05,2.6,-6.34],g);continue}if(p.b.cyl(.025,.025,1,6,p.m,[B,2,-5.6],[.62,0,0]),F==="big"?(r.rbox(.26,.6,.08,.03,1776671,[B,2.55,-5.94]),p.b.rbox(.32,.66,.05,.03,p.hi,[B,2.55,-5.89]),p.b.rbox(.36,.06,.1,.02,p.accent,[B,2.9,-5.92])):F==="double"?(p.b.cyl(.025,.025,.9,6,p.m,[B,2.15,-5.55],[.3,0,0]),r.rbox(.24,.46,.08,.03,1776671,[B,2.5,-5.94]),p.b.rbox(.26,.48,.04,.02,p.hi,[B,2.5,-5.89])):(r.rbox(.18,.34,.08,.03,1776671,[B,2.45,-5.92]),p.b.rbox(.2,.36,.04,.02,p.hi,[B,2.45,-5.87])),F==="crown"){p.b.cyl(.11,.13,.08,10,p.accent,[B,2.68,-5.92]);for(let W=0;W<5;W++){const U=W/5*Math.PI*2;p.b.box(.035,.12,.035,p.accent,[B+Math.cos(U)*.1,2.77,-5.92+Math.sin(U)*.1])}m(B,2.82,-5.92,"y",.05),m(B,2.68,-6.06,"z",.04)}if(F==="lamps")for(let W=-.4;W<=.41;W+=.2)m(B+Math.sign(B)*.05,2+.814*W,-5.6-.581*W,"x",.05)}}{const p=b("stacks"),F=s("stacks");for(const B of[-1.07,1.07])switch(F){case"none":break;case"tall":p.b.cyl(.12,.12,4.6,10,p.m,[B,3.45,-3.12]),p.b.cyl(.15,.12,.3,10,p.accent,[B,5.85,-3.12]);break;case"bent":p.b.cyl(.12,.12,3.5,10,p.m,[B,2.9,-3.12]),p.b.cyl(.12,.12,.8,10,p.m,[B,4.9,-2.81],[.9,0,0]),p.b.cyl(.15,.12,.26,10,p.accent,[B,5.15,-2.5],[.9,0,0]);break;case"rings":p.b.cyl(.13,.13,4,10,p.m,[B,3.15,-3.12]),p.b.cyl(.17,.13,.32,10,p.accent,[B,5.3,-3.12]);for(const W of[3.2,3.8,4.4])p.b.cyl(.18,.18,.1,12,p.accent,[B,W,-3.12]);break;case"six":for(const[W,U]of[[0,4.2],[-.26,3.8],[-.52,3.4]]){const ue=B+Math.sign(B)*W;p.b.cyl(.1,.1,U,10,p.m,[ue,1.15+U/2,-3.08]),p.b.cyl(.13,.1,.26,10,p.accent,[ue,1.15+U,-3.08])}break;case"fat":p.b.cyl(.2,.2,3.6,12,p.m,[B,2.95,-3.12]),p.b.cyl(.28,.2,.36,12,p.accent,[B,4.92,-3.12]);break;default:p.b.cyl(.12,.12,3.7,10,p.m,[B,3,-3.12]),p.b.cyl(.15,.12,.3,10,p.accent,[B,4.95,-3.12]),F==="quad"&&(p.b.cyl(.12,.12,4.3,10,p.m,[B,3.3,-2.8]),p.b.cyl(.15,.12,.3,10,p.accent,[B,5.55,-2.8]),p.b.box(.1,.08,.36,p.hi,[B,4.2,-2.96]))}}{const p=b("guard");for(const U of[-1.25,1.25])switch(s("guard")){case"funadeco":p.b.rbox(.32,.75,4.7,.16,p.m,[U*1.04,.98,-.55]),p.b.rbox(.36,.1,4.74,.04,p.accent,[U*1.04,1.38,-.55]);break;case"bars":p.b.rbox(.1,.08,4.6,.03,p.m,[U,1.32,-.55]),p.b.rbox(.1,.08,4.6,.03,p.m,[U,.78,-.55]);for(let ue=-2.75;ue<=1.66;ue+=.35)p.b.box(.06,.54,.06,p.hi,[U,1.05,ue]);break;case"double":p.b.rbox(.12,.14,4.6,.05,p.m,[U,1.25,-.55]),p.b.rbox(.12,.14,4.6,.05,p.m,[U,.9,-.55]);break;case"plain":p.b.box(.08,.6,4.6,p.m,[U,.98,-.55]);break;case"fins":p.b.rbox(.1,.1,4.6,.03,p.m,[U,1.36,-.55]),p.b.rbox(.1,.1,4.6,.03,p.m,[U,.74,-.55]);for(let ue=-2.6;ue<=1.6;ue+=.42)p.b.box(.07,.6,.2,p.hi,[U,1.05,ue],[.5,0,0]);break;case"lamps":p.b.rbox(.14,.2,4.6,.05,p.m,[U,1.28,-.55]),p.b.rbox(.14,.2,4.6,.05,p.m,[U,.86,-.55]);break;default:p.b.rbox(.14,.42,4.6,.07,p.m,[U,1.06,-.55]),p.b.rbox(.16,.08,4.62,.03,p.accent,[U,1.3,-.55])}const F=s("guard"),B=F==="funadeco"?1.47:1.33,W=F==="bars"||F==="fins"?1.36:F==="double"?1.25:F==="funadeco"?1:F==="lamps"?1.28:1.06;for(let U=-2.6;U<=1.6;U+=.38)m(-B,W,U,"x",.07),m(B,W,U,"x",.07),F==="lamps"&&(m(-B,.86,U+.19,"x",.07),m(B,.86,U+.19,"x",.07))}let E=6.06,C=.98;{const p=b("rbumper");switch(s("rbumper")){case"sandan":p.b.rbox(2.8,.25,.5,.08,p.m,[0,1.2,5.75]),p.b.rbox(2.9,.3,.7,.08,p.hi,[0,.9,5.85]),p.b.rbox(3,.28,.9,.08,p.m,[0,.6,5.95]),E=6.2,C=.9,v(-1.3,1.3,.2,.6,6.41,"z",.065),v(-1.2,1.2,.24,1.2,6.01,"z",.06);break;case"funadeco":p.b.rbox(3,.8,.8,.3,p.m,[0,.82,5.85]),p.b.rbox(3.1,.12,.86,.05,p.hi,[0,1.26,5.85]),p.b.rbox(2.6,.2,.7,.08,p.hi,[0,.38,5.95]);for(const U of[-1.55,1.55])p.b.rbox(.3,.7,.6,.12,p.m,[U,.86,5.75],[0,U>0?-.4:.4,0]);E=6.26,C=.95,v(-1.25,1.25,.25,.6,6.25,"z",.065);break;case"ladder":p.b.rbox(2.8,.25,.5,.08,p.m,[0,1.15,5.75]),p.b.rbox(3,.28,.8,.08,p.m,[0,.55,5.9]);for(const U of[-.32,.32])p.b.cyl(.035,.035,.7,6,p.hi,[U,.85,6.2]);for(const U of[.72,.98])p.b.cyl(.03,.03,.66,6,p.hi,[0,U,6.2],u);E=6,C=1.15,v(-1.3,1.3,.26,.55,6.31,"z",.065);break;case"straight":p.b.rbox(2.7,.45,.45,.12,p.m,[0,.85,5.78]),p.b.rbox(2.8,.08,.5,.03,p.hi,[0,1.1,5.78]),E=6,C=.85;break;case"kaku":p.b.rbox(2.9,.8,.6,.05,p.m,[0,.9,5.8]),p.b.rbox(2.95,.08,.64,.02,p.hi,[0,1.32,5.8]),E=6.1,C=1.1,v(-1.32,1.32,.22,.72,6.11,"z",.07);break;default:p.b.rbox(2.9,.64,.52,.16,p.m,[0,.86,5.8]),p.b.rbox(3,.12,.58,.05,p.hi,[0,1.22,5.8]),p.b.rbox(2.4,.16,.32,.05,p.hi,[0,.43,5.84]);for(const U of[-1.55,1.55])p.b.rbox(.42,.14,.5,.05,p.hi,[U,1.36,5.8],[0,0,U>0?.45:-.45]);if(v(-1.3,1.3,.2,.62,6.08,"z",.065),s("rbumper")==="bigwings")for(const U of[-1.62,1.62]){p.b.rbox(.14,1.2,.46,.05,p.m,[U,1.9,5.8],[0,0,U>0?-.25:.25]),p.b.rbox(.18,.08,.5,.03,p.accent,[U-Math.sign(U)*.14,2.5,5.8]);for(let ue=0;ue<4;ue++)m(U-Math.sign(U)*(.03+ue*.07),1.5+ue*.27,6.04,"z",.065)}}const F=i("flaps"),B=Mi(`flap-${s("flaps")}-${F.id}`,32,36,U=>h_(U,w_[s("flaps")]??"夢",F)),W=mn({map:B,flatShading:!1,side:dn});t.push(W);for(const U of[-1,1])e.add(cn(.78,.9,W,U,.56,4.62))}const I=new at,S=[];{const p=i("tail"),F=ra(p.hex),B=p.hues?ra(p.hues[1]):F,W=E+.01,U=(ue,se,he)=>ue.forEach((R,_)=>{I.cyl(he,he,.08,14,Math.abs(R)>1&&_%2===0?B:F,[R,se,W],g),S.push(R,se,W+.07)});switch(s("tail")){case"round8":U([-1.3,-1.06,-.82,-.58,.58,.82,1.06,1.3],C,.1);break;case"rect":for(const ue of[-1.08,-.6,.6,1.08])I.box(.4,.22,.08,Math.abs(ue)>1?B:F,[ue,C,W]),S.push(ue,C,W+.07);break;case"stacked":U([-1.24,-1,-.76,.76,1,1.24],C+.11,.09),U([-1.24,-1,-.76,.76,1,1.24],C-.11,.09);break;case"big":U([-1.12,-.7,.7,1.12],C,.17);break;case"row12":U([-1.35,-1.18,-1.01,-.84,-.67,-.5,.5,.67,.84,1.01,1.18,1.35],C,.075);break;case"grid":for(const ue of[-1,1])for(const se of[.1,-.1])for(const he of[.62,.9,1.18]){const R=ue*he;I.box(.24,.16,.08,he>1&&se>0?B:F,[R,C+se,W]),S.push(R,C+se,W+.07)}break;default:U([-1.24,-.95,-.66,.66,.95,1.24],C,.12)}}const M=p=>{const F=mn({map:p,flatShading:!1});return t.push(F),F},P=s("cab"),k=Mi(`front-${a.id}-${P}`,120,120,p=>jb(p,a,P)),G=Mi(`side-${a.id}-${P}`,110,120,p=>Kb(p,a,P)),K=i("side"),L=Mi(`mural-${s("side")}-${K.id}`,256,84,p=>{ma=K.hex,(S_[s("side")]??iu)(p)}),z=i("rear"),ne=Mi(`rear-${s("rear")}-${z.id}`,100,116,p=>{ma=z.hex,(T_[s("rear")]??su)(p)});e.add(cn(2.36,2.42,M(k),0,2.42,-5.552,Math.PI)),e.add(cn(2.12,2.42,M(G),1.234,2.42,-4.42,Math.PI/2,!0)),e.add(cn(2.12,2.42,M(G),-1.234,2.42,-4.42,-Math.PI/2));const $=M(L);e.add(cn(7.75,2.6,$,1.257,2.78,1.45,Math.PI/2)),e.add(cn(7.75,2.6,$,-1.257,2.78,1.45,-Math.PI/2)),e.add(cn(2.3,2.72,M(ne),0,2.76,5.512)),e.add(cn(2.35,.48,T,0,4.76,5.535)),e.add(new Oe(r.build(),en)),e.add(new Oe(o.build(),R_()));const fe=Yt({vertexColors:!0});t.push(fe),e.add(new Oe(l.build(),fe));for(let p=-2.2;p<=5.3;p+=.55)m(-1.33,4.38,p,"x",.09),m(1.33,4.38,p,"x",.09);v(-1.2,1.2,.24,4.62,-2.28,"z",.08),v(-1.15,1.15,.23,4.36,5.64,"z",.08);for(let p=1.5;p<=4.1;p+=.32)m(-1.27,p,5.58,"z",.07),m(1.27,p,5.58,"z",.07);v(-1.1,1.1,.275,5.12,5.36,"y",.07);const le=s("lamps");if(le==="loaded"){for(let p=-2.2;p<=5.3;p+=.55)m(-1.33,1.45,p,"x",.08),m(1.33,1.45,p,"x",.08);for(let p=1.7;p<=4;p+=.33)m(-1.36,p,-2.58,"x",.07),m(1.36,p,-2.58,"x",.07)}const Ee=[new at,new at,new at],Xe=[[],[],[]],Ye=[[],[],[]],ct=(i("lamps").hues??[i("lamps").hex]).map(ra),ot=new xe,ie=le==="big"?1.35:1;x.forEach(([p,F,B,W,U],ue)=>{const se=ue%3,he=ct[ue%ct.length],R=U*ie,_=W==="x"?u:W==="z"?g:void 0;le==="square"?Ee[se].box(R*1.8,.07,R*1.8,he,[p,F,B],_):le==="crystal"?Ee[se].ico(R*1.15,he,[p,F,B],W==="x"?[.6,1,1]:W==="z"?[1,1,.6]:[1,.6,1]):le==="tri"?Ee[se].cyl(R*1.3,R*1.3,.07,3,he,[p,F,B],_):le==="bullet"?Ee[se].cyl(R*.7,R,.22,10,he,[p,F,B],_):Ee[se].cyl(R,R,.07,10,he,[p,F,B],_);const O=le==="bullet"?.14:.06;Xe[se].push(p+(W==="x"?Math.sign(p)*O:0),F+(W==="y"?O:0),B+(W==="z"?Math.sign(B)*O:0)),ot.setHex(he),Ye[se].push(ot.r,ot.g,ot.b)});const re=Ee.map(()=>Yt({vertexColors:!0}));t.push(...re),Ee.forEach((p,F)=>e.add(new Oe(p.build(),re[F])));const Se=Xe.map(()=>new Un({map:Yi,size:.85,vertexColors:!0,transparent:!0,depthWrite:!1,blending:In,opacity:.8}));t.push(...Se),Xe.forEach((p,F)=>{const B=new rt;B.setAttribute("position",new Ke(p,3)),B.setAttribute("color",new Ke(Ye[F],3));const W=new Xn(B,Se[F]);W.renderOrder=2,e.add(W)});const Re=Yt({vertexColors:!0,color:7829367});t.push(Re),e.add(new Oe(I.build(),Re));const Q=new rt;Q.setAttribute("position",new Ke(S,3));const Ce=new Un({map:Yi,size:1.3,color:16724e3,transparent:!0,depthWrite:!1,blending:In,opacity:0}),ft=new Xn(Q,Ce);ft.renderOrder=2,e.add(ft),t.push(Ce);const X={mode:s("neon"),hues:(i("neon").hues??[i("neon").hex]).map(p=>new xe(p)),tubes:null,pools:[]};if(X.mode!=="none"){const p=Yt({color:X.hues[0]});t.push(p);const F=new at;for(const W of[-.98,.98])F.box(.06,.06,10,16777215,[W,.68,0]);for(const W of[-5.1,5.1])F.box(1.9,.06,.06,16777215,[0,.68,W]);e.add(new Oe(F.build(),p)),X.tubes=p;const B=new Gt(3.4,3.4).rotateX(-Math.PI/2);for(let W=0;W<5;W++){const U=new Vt({map:A_,color:X.hues[0],transparent:!0,opacity:.6,depthWrite:!1,blending:In});t.push(U);for(const ue of[-1.25,0,1.25]){const se=new Oe(B,U);se.position.set(ue,.05,-4.6+W*2.3),se.renderOrder=1,se.userData.sharedGeometry=!(W===0&&ue===0),e.add(se)}X.pools.push(U)}}const Z=fc(2.7,11.6);return Z.userData.sharedGeometry=!0,e.add(Z),{group:e,own:t,lightMats:re,glowMats:Se,brakeMat:Re,brakeGlow:Ce,effect:s("effect"),neon:X}}const Bf=new xe;function P_(n,e,t,i){let s;switch(n.effect){case"blink":{const h=Math.floor(e*2.4)%2===0?1:.32;s=[h,h,h];break}case"alt":{const h=Math.floor(e*3)%2;s=[0,1,2].map(f=>f%2===h?1:.4);break}case"breathe":{const h=.62+.38*Math.sin(e*2.2);s=[h,h,h];break}case"steady":s=[1,1,1];break;case"twinkle":s=[3.1,4.3,5.7].map((h,f)=>Math.sin(e*h+f*2)>.2?1:.35);break;case"strobe":{const h=e*1.6%1,f=h<.06||h>.14&&h<.2?1:.3;s=[f,f,f];break}default:{const h=Math.floor(e*6)%3;s=[0,1,2].map(f=>f===h?1:.5)}}const a=i?.5:.3;n.lightMats.forEach((h,f)=>h.color.setScalar(s[f])),n.glowMats.forEach((h,f)=>{h.opacity=Math.max(.08,a+(.85-a)*((s[f]-.5)/.5)),h.size=.85*t});const r=n.neon;if(!r.tubes)return;const o=h=>{if(r.hues.length===1)return Bf.copy(r.hues[0]);const f=((e*.5+h)%r.hues.length+r.hues.length)%r.hues.length,d=Math.floor(f);return Bf.copy(r.hues[d]).lerp(r.hues[(d+1)%r.hues.length],f-d)},l=i?1:.7;r.pools.forEach((h,f)=>{let d=1;if(r.mode==="pulse"&&(d=.45+.55*(.5+.5*Math.sin(e*3))),r.mode==="chase"&&(d=.25+.75*Math.max(0,Math.cos((e*1.6-f/5)%1*Math.PI*2))),r.mode==="alt"&&(d=f<2.5==(Math.floor(e*2)%2===0)?1:.15),r.mode==="strobe"){const u=e*1.4%1;d=u<.07||u>.15&&u<.22?1:.1}h.color.copy(o(f*.15)),h.opacity=l*d});const c=r.mode==="pulse"?.55+.45*Math.sin(e*3):r.mode==="strobe"?r.pools[0].opacity/l:1;r.tubes.color.copy(o(0)).multiplyScalar(c)}function I_(n){n.group.traverse(e=>{const t=e.geometry;t&&!e.userData.sharedGeometry&&t.dispose()});for(const e of n.own)e.dispose()}const hu=12763320,L_=(()=>{const n=new at().tile(we.Concrete);n.box(10.4,1.2,1,hu,[0,0,0]),n.box(.35,1.5,1,13684422,[-5.05,1.3,0]),n.box(.35,1.5,1,13684422,[5.05,1.3,0]),n.box(11,.25,1,10263186,[0,-.62,0]),n.tile(we.Gravel).box(9.6,.16,1,9077882,[0,.66,0]),n.tile(-1);for(const e of[-2.2,2.2])for(const t of[-.72,.72])n.box(.12,.16,1,6053731,[e+t,.82,0]);return n.build()})(),D_=new at().tile(we.Concrete).box(2.6,1,1.8,hu,[0,.5,0]).build(),N_=new at().box(.22,6.2,.22,9409174,[-4.6,3.1,0]).box(5.6,.16,.16,9409174,[-1.9,5.9,0]).box(.06,.6,.06,5593180,[-2.2,5.5,0]).box(.06,.6,.06,5593180,[2.2,5.5,0]).build(),U_=new at().tile(we.Concrete).box(13,9.5,1.6,11908011,[0,4.75,0]).tile(-1).box(9.6,6.6,1.8,1447706,[0,3.9,0]).build(),Ur=17.5;function bs(n,e,t,i){const s=yn(n),a=s.boundingBox.getSize(new D),r=new Oe(s,en);return r.scale.set(t/a.x,i/a.y,Ur/a.z),r.rotation.order="YXZ",r.userData.flip=e,r.castShadow=!0,r.receiveShadow=!0,r}function zf(n,e,t){const i=[];if(n==="bullet"){i.push(bs("train-electric-bullet-a",!1,3.4,4.2));for(let s=0;s<6;s++)i.push(bs("train-electric-bullet-b",!1,3.4,4.2));i.push(bs("train-electric-bullet-a",!0,3.4,4.2))}else{i.push(bs("train-electric-city-a",!1,3,4.4));for(let s=0;s<3;s++)i.push(bs("train-electric-city-c",!1,3,4.4));i.push(bs("train-electric-city-a",!0,3,4.4))}return{cars:i,s:0,dir:e,speed:n==="bullet"?62:34,track:t,active:!1,wait:0}}const F_=new at().tile(we.Concrete).box(.18,1.15,1,13223612,[0,.575,0]).box(.26,.08,1,11118236,[0,1.19,0]).build(),fu={file:"shiroi-kiro.mp3",title:"Shiroi Kiro (白い帰路)",artist:"Maou-Damashii"},sl=[{file:"yoake-no-highway.mp3",title:"Yoake no Highway (夜明けのHighway)",artist:"Maou-Damashii"},{file:"hatsumode.mp3",title:"Hatsumōde (初詣)",artist:"Maou-Damashii"},{file:"sakurabiyori.mp3",title:"Sakurabiyori (桜日和)",artist:"Maou-Damashii"},{file:"wa-no-wa.mp3",title:"Wa no Wa (和の輪)",artist:"Maou-Damashii"},{file:"tsuki-to-okami.mp3",title:"Tsuki to Ōkami (月と狼)",artist:"Maou-Damashii"},{file:"yuhi-no-oka.mp3",title:"Yūhi no Shizumu Oka e (夕日の沈む丘へ)",artist:"Maou-Damashii"},{file:"shirogane-no-kobune.mp3",title:"Shirogane no Kobune (白銀の小舟)",artist:"Maou-Damashii"},{file:"yureru-chochin.mp3",title:"Yureru Chōchin (揺れる提灯)",artist:"Maou-Damashii"},{file:"shinkiro.mp3",title:"Sore wa Shinkirō Datta (それは蜃気楼だった)",artist:"Maou-Damashii"},{file:"karenai-hana.mp3",title:"Karenai Hana (枯れない花)",artist:"Maou-Damashii"},fu],Vf={engine:"engine.wav",horn:"horn.mp3",crash:"crash.mp3",start:"start.mp3",whoosh:"whoosh.mp3"},Gf="dekotora-mute";class k_{constructor(){te(this,"ctx",null);te(this,"master");te(this,"musicBus");te(this,"sfxBus");te(this,"buffers",new Map);te(this,"music",null);te(this,"radioOn",!1);te(this,"menuOn",!1);te(this,"radioIdx",Math.floor(Math.random()*(sl.length-1)));te(this,"engine",null);te(this,"wantEngine",!1);te(this,"muted",!1);te(this,"onTrack",null);try{this.muted=localStorage.getItem(Gf)==="1"}catch{this.muted=!1}}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.muted?0:1,this.master.connect(t.destination),this.musicBus=t.createGain(),this.musicBus.gain.value=.8,this.musicBus.connect(this.master),this.sfxBus=t.createGain(),this.sfxBus.gain.value=.8,this.sfxBus.connect(this.master);const i="./audio/";Promise.all(Object.keys(Vf).map(async s=>{try{const r=await(await fetch(i+Vf[s])).arrayBuffer(),o=await new Promise((l,c)=>t.decodeAudioData(r,l,c));this.buffers.set(s,o),s==="engine"&&this.wantEngine&&!this.engine&&this.startEngine()}catch(a){console.warn("audio failed to load:",s,a)}}))}unlock(){var e;this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),(e=this.music)!=null&&e.audio.paused&&this.music.audio.play().catch(()=>{})}pause(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume()),this.music&&(e?this.music.audio.pause():this.music.audio.play().catch(()=>{}))}setMuted(e){this.muted=e;try{localStorage.setItem(Gf,e?"1":"0")}catch{}this.ctx?this.master.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.05):this.music&&(this.music.audio.muted=e)}play(e,t={}){const i=this.buffers.get(e);if(!this.ctx||!i)return;const s=this.ctx.createBufferSource();s.buffer=i,s.playbackRate.value=t.rate??1;const a=this.ctx.createGain();a.gain.value=t.gain??1,s.connect(a).connect(this.sfxBus),s.start(this.ctx.currentTime+(t.delay??0))}startTrack(e,t,i){var o;if(((o=this.music)==null?void 0:o.track)===e&&!this.music.audio.paused){this.music.audio.loop=t;return}this.fadeOut(1.2);const s=new Audio(`./audio/music/${e.file}`);s.preload="auto",s.loop=t;let a=null;if(this.ctx){const l=this.ctx.createMediaElementSource(s);a=this.ctx.createGain();const c=this.ctx.currentTime;a.gain.setValueAtTime(1e-4,c),a.gain.exponentialRampToValueAtTime(1,c+i),l.connect(a).connect(this.musicBus)}else s.muted=this.muted;const r={audio:s,gain:a,track:e};s.addEventListener("ended",()=>{this.music===r&&this.radioOn&&this.nextTrack()}),this.music=r,s.play().catch(()=>{})}fadeOut(e){const t=this.music;if(this.music=null,!!t){if(this.ctx&&t.gain){const i=this.ctx.currentTime;t.gain.gain.cancelScheduledValues(i),t.gain.gain.setValueAtTime(Math.max(1e-4,t.gain.gain.value),i),t.gain.gain.exponentialRampToValueAtTime(1e-4,i+e)}window.setTimeout(()=>{t.audio.pause(),t.audio.removeAttribute("src"),t.audio.load()},e*1e3+100)}}menuMusic(){this.menuOn||(this.menuOn=!0,this.radioOn=!1,this.startTrack(fu,!0,2))}click(){this.play("whoosh",{gain:.12,rate:2.4})}startRadio(){var t;this.menuOn=!1,this.radioOn=!0,this.radioIdx=(this.radioIdx+1)%sl.length;const e=sl[this.radioIdx];this.startTrack(e,!1,2.5),(t=this.onTrack)==null||t.call(this,e)}nextTrack(){this.radioOn&&this.startRadio()}startEngine(){this.wantEngine=!0;const e=this.buffers.get("engine");if(!this.ctx||!e||this.engine)return;const t=this.ctx.createBufferSource();t.buffer=e,t.loop=!0,t.playbackRate.value=.7;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,this.ctx.currentTime),i.gain.exponentialRampToValueAtTime(.16,this.ctx.currentTime+.8),t.connect(i).connect(this.sfxBus),t.start(),this.engine={src:t,gain:i},this.play("start",{gain:.4})}updateEngine(e){if(!this.ctx||!this.engine)return;const t=this.ctx.currentTime;this.engine.src.playbackRate.setTargetAtTime(.62+e*.5,t,.25),this.engine.gain.gain.setTargetAtTime(.09+e*.08,t,.25)}stopEngine(){if(this.wantEngine=!1,!this.ctx||!this.engine)return;const{src:e,gain:t}=this.engine,i=this.ctx.currentTime;e.playbackRate.setTargetAtTime(.45,i,.5),t.gain.setTargetAtTime(1e-4,i,.5),e.stop(i+2.2),this.engine=null}laneChange(){this.play("whoosh",{gain:.25,rate:.75+Math.random()*.1})}overtake(){this.play("whoosh",{gain:.45,rate:.95+Math.random()*.2})}bump(){this.play("crash",{gain:.35,rate:1.15}),this.play("horn",{gain:.25,rate:1.7,delay:.25})}horn(){this.play("horn",{gain:.65})}}class ho extends Oe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new qt;const i=this,s=t.color!==void 0?new xe(t.color):new xe(8355711),a=t.textureWidth||512,r=t.textureHeight||512,o=t.clipBias||0,l=t.shader||ho.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Si,f=new D,d=new D,u=new D,g=new qe,b=new D(0,0,-1),x=new lt,m=new D,v=new D,y=new lt,A=new qe,T=this.camera,E=new ci(a,r,{samples:c,type:ji}),C=new Nn({name:l.name!==void 0?l.name:"unspecified",uniforms:wd.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=E.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=A,this.material=C,this.onBeforeRender=function(I,S,M){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),m.subVectors(d,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(d),g.extractRotation(M.matrixWorld),b.set(0,0,-1),b.applyMatrix4(g),b.add(u),v.subVectors(d,b),v.reflect(f).negate(),v.add(d),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(f),T.lookAt(v),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(T.projectionMatrix),A.multiply(T.matrixWorldInverse),A.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(T.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const k=T.projectionMatrix;y.x=(Math.sign(x.x)+k.elements[8])/k.elements[0],y.y=(Math.sign(x.y)+k.elements[9])/k.elements[5],y.z=-1,y.w=(1+k.elements[10])/k.elements[14],x.multiplyScalar(2/x.dot(y)),k.elements[2]=x.x,k.elements[6]=x.y,k.elements[10]=x.z+1-o,k.elements[14]=x.w,i.visible=!1;const G=I.getRenderTarget(),K=I.xr.enabled,L=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(E),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,T),I.xr.enabled=K,I.shadowMap.autoUpdate=L,I.setRenderTarget(G);const z=M.viewport;z!==void 0&&I.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}}ho.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Rn=30,yi=40,vt=8.5,ga=9,oa=16726696,vr=3073791,Hf=Ht(300,400,n=>{n.fillStyle="#26272b",n.fillRect(0,0,300,400);let e=3;const t=()=>(e=(e*9301+49297)%233280)/233280;for(let r=0;r<2600;r++)n.fillStyle=t()<.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.12)",n.fillRect(t()*300,t()*400,2,2);n.strokeStyle="rgba(0,0,0,0.45)",n.lineWidth=1;for(let r=0;r<=300;r+=50)n.beginPath(),n.moveTo(r,0),n.lineTo(r,400),n.stroke();for(let r=0;r<=400;r+=50)n.beginPath(),n.moveTo(0,r),n.lineTo(300,r),n.stroke();const i=150,s=200;n.fillStyle="#16171a",n.beginPath(),n.arc(i,s,ga*10-4,0,Math.PI*2),n.fill();const a=64;for(let r=0;r<a;r++)n.fillStyle=r%2?"#15161a":"#e8b81e",n.beginPath(),n.arc(i,s,ga*10+7,r/a*Math.PI*2,(r+1)/a*Math.PI*2),n.arc(i,s,ga*10+2,(r+1)/a*Math.PI*2,r/a*Math.PI*2,!0),n.closePath(),n.fill();n.fillStyle="#e8b81e";for(const r of[40,256])n.fillRect(r,30,4,340);n.fillStyle="rgba(232,232,232,0.5)",n.font="bold 34px 'Noto Sans JP', 'Hiragino Sans', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("整 備",i,352);for(const[r,o,l]of[[140,176,14],[160,230,10],[60,90,8],[240,320,12]])n.fillStyle="rgba(0,0,0,0.35)",n.beginPath(),n.ellipse(r,o,l,l*.7,.4,0,Math.PI*2),n.fill()},2),O_=Ht(220,48,n=>{n.fillStyle="#08080c",n.fillRect(0,0,220,48),n.shadowColor="#ff3aa8",n.shadowBlur=10,n.strokeStyle="#ff8ad0",n.lineWidth=2,n.strokeRect(4,4,212,40),n.fillStyle="#ffd6f0",n.font="bold 26px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("デコトラ整備",110,25)}),B_=Ht(200,40,n=>{n.fillStyle="#0a0b0e",n.fillRect(0,0,200,40),n.shadowColor="#2ee6ff",n.shadowBlur=8,n.fillStyle="#bff6ff",n.font="bold 24px 'Arial Black', Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("TŌKAIDŌ GARAGE",100,22)}),z_=Ht(160,64,n=>{n.fillStyle="#3b3226",n.fillRect(0,0,160,64),n.fillStyle="#1c1712";for(let t=3;t<64;t+=5)for(let i=3;i<160;i+=5)n.fillRect(i,t,1,1);const e=(t,i,s,a,r)=>{n.fillStyle="#e8e8e8",n.fillRect(t-1,i-1,s+2,a+2),n.fillStyle=r,n.fillRect(t,i,s,a)};for(let t=0;t<9;t++)e(6+t*6,8,3,18+t%3*4,"#c9cfd6");for(let t=0;t<5;t++)e(64+t*9,8,5,14,t%2?"#c8202a":"#c9cfd6");e(112,8,22,6,"#c8202a"),e(112,20,30,4,"#c9cfd6"),e(140,8,12,12,"#f0a020");for(let t=0;t<12;t++)e(8+t*12,40,7,4+t%4,"#c9cfd6");e(10,52,40,5,"#2f6fb0"),e(60,52,30,5,"#c8202a"),e(100,50,50,8,"#c9cfd6")}),Wf=Ht(60,84,n=>{const e=n.createLinearGradient(0,0,0,84);e.addColorStop(0,"#1b1446"),e.addColorStop(1,"#e2503a"),n.fillStyle=e,n.fillRect(0,0,60,84),n.fillStyle="#15171b",n.fillRect(8,46,36,16),n.fillRect(44,50,10,12);const t=["#ffb020","#ff3b2e","#4fe36a","#3aa0ff","#ff6ad5"];for(let i=0;i<11;i++)n.fillStyle=t[i%t.length],n.fillRect(9+i*4,44,2,2),n.fillRect(9+i*4,63,2,2);n.fillStyle="#f6cf48",n.font="bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif",n.textAlign="center",n.fillText("一番星",30,20),n.font="bold 7px Arial, sans-serif",n.fillText("ART TRUCK NIGHT",30,32),n.strokeStyle="#f6cf48",n.strokeRect(1.5,1.5,57,81)}),V_=Ht(60,84,n=>{n.fillStyle="#f4efe0",n.fillRect(0,0,60,84),n.fillStyle="#c8202a",n.fillRect(0,0,60,18),n.fillStyle="#ffffff",n.font="bold 10px 'Noto Sans JP', 'Hiragino Sans', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("電飾パーツ",30,9);const e=["#ffb020","#ff3b2e","#4fe36a","#3aa0ff","#ff6ad5","#ffe14a"];for(let t=0;t<4;t++)for(let i=0;i<4;i++)n.fillStyle=e[(t*4+i)%e.length],n.beginPath(),n.arc(10+i*13,30+t*12,4.5,0,Math.PI*2),n.fill();n.fillStyle="#15171b",n.font="bold 8px Arial, sans-serif",n.fillText("SALE ¥980~",30,78)}),G_=Ht(8,64,n=>{const e=n.createLinearGradient(0,0,0,64);e.addColorStop(0,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,8,64)},1);class Xc{constructor(){te(this,"scene",new Ra);te(this,"focus",new Dr(16774368,0,16,1));te(this,"ringMats",[]);te(this,"ringGlow",[]);te(this,"neonGlow",[]);te(this,"mirror");te(this,"env",null);const{scene:e}=this;e.background=new xe(395017),e.fog=new to(395017,34,70),e.add(new Od(10133696,3814448,.95)),e.add(this.focus);const t=[[-8,vt-.6,-9,16773852],[8,vt-.6,-9,16773852],[-8,vt-.6,9,16771280],[8,vt-.6,9,16771280]];t.forEach(([L,z,ne,$],fe)=>{const le=new Bc($,34,40,.62,.55,1);le.position.set(L,z,ne),le.target.position.set(L*.15,1.5,ne*.2),fe===0&&(le.castShadow=!0,le.shadow.mapSize.set(1024,1024),le.shadow.bias=-8e-4,le.shadow.normalBias=.05,le.shadow.camera.near=2,le.shadow.camera.far=30),e.add(le,le.target)});const i=new Dr(oa,30,26,1);i.position.set(-Rn/2+2,5,0);const s=new Dr(vr,30,26,1);s.position.set(Rn/2-2,5,0),e.add(i,s),this.mirror=new ho(new Gt(Rn,yi),{textureWidth:384,textureHeight:512,color:10132128,clipBias:.003}),this.mirror.rotation.x=-Math.PI/2,e.add(this.mirror),Hf.magFilter=Ct;const a=new Oe(new Gt(Rn,yi),new so({map:Hf,transparent:!0,opacity:.8}));a.rotation.x=-Math.PI/2,a.position.y=.02,a.receiveShadow=!0,e.add(a);const r=new at,o=Rn/2,l=yi/2,c=3817288,h=3422014;r.tile(we.Concrete);for(const L of[-o,o])r.box(.4,1.3,yi,4868943,[L,.65,0]);r.tile(we.Siding);for(const L of[-o,o])r.box(.3,vt-1.3,yi,h,[L,1.3+(vt-1.3)/2,0]);r.tile(we.Bricks).box(Rn,vt,.4,5913138,[0,vt/2,-l]),r.box(8,vt,.4,5913138,[-o+4,vt/2,l]),r.box(8,vt,.4,5913138,[o-4,vt/2,l]),r.tile(we.Siding).box(Rn-16,vt-1.2,.3,6053990,[0,(vt-1.2)/2,l-.1]),r.tile(-1).box(Rn-15.6,1.2,.8,2763824,[0,vt-.6,l-.3]);for(const L of[-14/2,(Rn-16)/2])for(let z=0;z<10;z++)r.box(.4,.5,.5,z%2?1381914:15251486,[L,.25+z*.5,l-.4]);r.tile(we.Concrete).box(Rn+.8,.4,yi+.8,5922150,[0,vt+.2,0]),r.tile(-1);for(let L=-l+4;L<l;L+=8){r.box(Rn,.6,.4,c,[0,vt-.3,L]);for(const z of[-o+.4,o-.4])r.box(.6,vt,.6,c,[z,vt/2,L])}for(const L of[-9,9])r.box(.4,.5,yi,c,[L,vt-.25,0]);const f=new at;for(let L=-l+8;L<l-2;L+=8)for(const z of[-12,12])r.box(1.4,.2,3.4,1710879,[z,vt-.1,L]),f.box(1.1,.05,3.1,15134975,[z,vt-.22,L]);for(const[L,,z]of t)r.box(.1,.6,.1,c,[L,vt-.3,z]),r.cyl(.35,.5,.8,10,1381914,[L,vt-.8,z],[Math.sign(z)*.5,0,-Math.sign(L)*.5]),f.cyl(.38,.38,.05,10,16774880,[L-Math.sign(L)*.2,vt-1.15,z-Math.sign(z)*.2],[Math.sign(z)*.5,0,-Math.sign(L)*.5]);const d=(L,z)=>{r.box(1,1.1,2,z,[-o+.8,.55,L]);for(let ne=0;ne<5;ne++)r.box(.03,.05,1.8,13225942,[-o+1.31,.2+ne*.2,L]);r.box(1.05,.06,2.05,1381914,[-o+.8,1.12,L]),r.box(.9,.9,2,z,[-o+.75,1.6,L])};d(-12,13115434),d(-9.8,13115434),d(-7.6,2052008),r.box(1.2,.1,6,6967352,[-o+.9,1,-2.6]);for(const L of[-5.4,.2])r.box(1,1,.1,2763824,[-o+.9,.5,L]);r.box(.3,.25,.4,3108784,[-o+1.1,1.17,-4.6]);for(const L of[.6,2,3.4])r.box(1.2,.08,8,3817030,[-o+.9,L,9]);for(const L of[.6,2,3.4])for(let z=0;z<6;z++)r.cyl(.55,.55,.38,12,1315862,[-o+.9,L+.6,5.8+z*1.25],[Math.PI/2,0,0]),r.cyl(.3,.3,.4,10,3026483,[-o+.9,L+.6,5.8+z*1.25],[Math.PI/2,0,0]);for(const L of[1.3,2.7,4.1])r.box(1,.08,16,3817030,[o-.75,L,-3]);for(const L of[-11,-3,5])r.box(.08,4.4,.08,1381914,[o-.3,2.2,L]);const u=new at;for(const L of[-8,-3,2])u.rbox(.5,.45,3.6,.12,14673130,[o-.75,1.6,L]);for(const L of[-9.5,-6.5,-3.5,-.5,2.5])u.rbox(.4,.5,2.4,.1,13225942,[o-.75,3,L]);for(const L of[-10,-7,-4,-1,2])u.cyl(.14,.14,1.1,10,15922423,[o-.75,4.7,L]);u.rbox(.3,1,6,.12,14673130,[o-.4,6.1,-3]);for(const[L,z,ne]of[[o-1.1,9,2052008],[o-2.1,9.4,13115434],[o-1.2,10.2,3112271],[o-2.3,10.6,2052008]])r.cyl(.42,.42,1,12,ne,[L,.5,z]),r.cyl(.43,.43,.05,12,13225942,[L,1,z]);r.box(1,.9,1.6,3112271,[o-1.3,.45,14]),r.cyl(.45,.45,1.6,12,3112271,[o-1.3,1.4,14],[Math.PI/2,0,0]);for(const L of[-15,-10])r.box(.5,4.2,.5,13115434,[-8,2.1,L]),r.box(.8,.2,.8,13115434,[-8,.1,L]);r.box(1.4,.12,.3,15251486,[-7.2,.9,-15]),r.box(1.4,.12,.3,15251486,[-7.2,.9,-10]),r.box(.6,.3,1.6,13115434,[6.5,.2,11]),r.box(.08,.08,1.4,1381914,[6.5,.55,12.2],[.6,0,0]);const g=new at,b=[],x=[];for(const[L,z,ne]of[[-o+.25,oa,b],[o-.25,vr,x]]){g.box(.1,.1,yi-2,z,[L,6.4,0]);for(let $=-l+1.5;$<l-1;$+=2.4)ne.push(L,6.4,$);for(let $=-l+4;$<l;$+=8){g.box(.1,4.6,.1,z,[L+Math.sign(-L)*.35,3.9,$+.45]);for(let fe=1.8;fe<6.2;fe+=1.4)ne.push(L+Math.sign(-L)*.35,fe,$+.45)}}const m=[new at,new at,new at],v=[[],[],[]],y=72;for(let L=0;L<y;L++){const z=L/y*Math.PI*2,ne=Math.cos(z)*(ga-.35),$=Math.sin(z)*(ga-.35);m[L%3].box(.28,.06,.28,16777215,[ne,.05,$],[0,-z,0]),v[L%3].push(ne,.15,$)}const A=new Oe(r.build(),en);A.receiveShadow=!0,A.castShadow=!0,e.add(A),e.add(new Oe(f.build(),Yt({vertexColors:!0}))),e.add(new Oe(g.build(),Yt({vertexColors:!0}))),e.add(new Oe(u.build(),new _p({vertexColors:!0,shininess:90,specular:16777215,flatShading:!0}))),m.forEach(L=>{const z=Yt({color:16726696});this.ringMats.push(z),e.add(new Oe(L.build(),z))});const T=(L,z,ne,$=.9)=>{const fe=new rt;fe.setAttribute("position",new Ke(L,3));const le=new Un({map:Yi,size:ne,color:z,transparent:!0,opacity:$,depthWrite:!1,blending:In});return e.add(new Xn(fe,le)),le};this.ringGlow=v.map(L=>T(L,16726696,1.4)),this.neonGlow=[T(b,oa,2.6,.7),T(x,vr,2.6,.7)];const E=[],C=[],I=[16756768,16726830,5235562,3842303,16739029,16769354],S=new at,M=new xe;for(let L=0;L<22;L++){const z=-10.6+L*.7;S.cyl(.1,.1,.12,8,I[L%I.length],[o-.75,4.25,z]),E.push(o-.8,4.3,z),M.setHex(I[L%I.length]),C.push(M.r,M.g,M.b)}e.add(new Oe(S.build(),Yt({vertexColors:!0})));const P=new rt;P.setAttribute("position",new Ke(E,3)),P.setAttribute("color",new Ke(C,3)),e.add(new Xn(P,new Un({map:Yi,size:.9,vertexColors:!0,transparent:!0,depthWrite:!1,blending:In})));const k=[];for(let L=-l+8;L<l-2;L+=8)for(const z of[-12,12])k.push(z,vt-.5,L);T(k,15134975,6,.75);const G=new Vt({map:G_,color:16773336,transparent:!0,opacity:.22,depthWrite:!1,blending:In,side:dn});for(const[L,z,ne]of t){const $=new D(L,z-.9,ne),le=new D(L*.15,0,ne*.2).clone().sub($),Ee=le.length(),Xe=new no(3.2,Ee,16,1,!0).translate(0,-Ee/2,0),Ye=new Oe(Xe,G);Ye.position.copy($),Ye.quaternion.setFromUnitVectors(new D(0,-1,0),le.normalize()),Ye.renderOrder=3,e.add(Ye)}const K=(L,z,ne,$,fe,le,Ee,Xe=!1)=>{const Ye=new Oe(new Gt(z,ne),Xe?Yt({map:L}):mn({map:L}));Ye.position.set($,fe,le),Ye.rotation.y=Ee,e.add(Ye)};K(O_,11,2.4,0,6.2,-l+.25,0,!0),T([0,6.2,-l+.6],oa,14,.35),K(B_,8,1.6,-o+.22,7.4,-6,Math.PI/2,!0),K(z_,10,4,-o+.22,4.2,-6,Math.PI/2),K(Wf,1.5,2.1,-o+.24,4,2.4,Math.PI/2),K(V_,1.5,2.1,o-.18,6.2,8,-Math.PI/2),K(Wf,1.5,2.1,o-.18,6.2,11,-Math.PI/2)}update(e){const t=Math.floor(e*7)%3,i=e*.06%1;this.ringMats.forEach((a,r)=>{a.color.setHSL((i+r*.04)%1,.9,r===t?.62:.3),this.ringGlow[r].color.copy(a.color),this.ringGlow[r].opacity=r===t?1:.35});const s=.6+Math.sin(e*1.7)*.12;for(const a of this.neonGlow)a.opacity=s}environment(e){if(!this.env){const t=new Gr(e);this.env=t.fromScene(Xc.envScene(),.02).texture,t.dispose()}return this.env}static envScene(){const e=new Ra;e.add(new Oe(new Ps(10,24,12),new Vt({color:1381915,side:Bt})));const t=(i,s,a,r,o,l,c)=>{const h=new Oe(new di(r,o,l),new Vt({color:c}));h.position.set(i,s,a),e.add(h)};t(-8,2,0,.3,.3,14,oa),t(8,2,0,.3,.3,14,vr);for(const i of[-4,4])for(const s of[-4,4])t(i,8,s,2.4,.2,2.4,16773852);return t(0,-3,0,16,.1,16,2763568),e}}class H_{constructor(){te(this,"target",new ci(320,240,{minFilter:Ct,magFilter:Ct,depthBuffer:!0}));te(this,"scene",new Ra);te(this,"cam",new ro(-1,1,1,-1,0,1));te(this,"mat");this.mat=new Nn({uniforms:{src:{value:this.target.texture},size:{value:new He(320,240)}},vertexShader:`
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
      `,depthTest:!1,depthWrite:!1}),this.scene.add(new Oe(new Gt(2,2),this.mat))}setSize(e,t){const i=240/Math.min(e,t),s=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(t*i));this.target.setSize(s,a),this.mat.uniforms.size.value.set(s,a)}render(e,t,i){e.setRenderTarget(this.target),e.render(t,i),e.setRenderTarget(null),e.render(this.scene,this.cam)}}const du="dekotora-ps1";function W_(){try{return localStorage.getItem(du)==="1"}catch{return!1}}function X_(n){try{localStorage.setItem(du,n?"1":"0")}catch{}}const _s={morning:{id:"morning",label:"MANHÃ",icon:"🌄",skyTop:6264790,skyMid:11127784,haze:15000544,fogNear:80,fogFar:430,hemiSky:14674166,hemiGround:7174740,hemi:1.5,sun:16770756,sunPower:2.5,sunDir:[.55,.42,-.72],sunSprite:16773592,sunSize:250,farTint:15920872,cloudTint:16774380,env:[9680604,15131356,7304294],night:!1},day:{id:"day",label:"DIA",icon:"☀️",skyTop:3833816,skyMid:9224430,haze:13623530,fogNear:90,fogFar:480,hemiSky:14084351,hemiGround:6978124,hemi:1.55,sun:16773330,sunPower:2.9,sunDir:[-.42,.36,-1],sunSprite:16777215,sunSize:260,farTint:16777215,cloudTint:16777215,env:[8826072,13818590,7304294],night:!1},golden:{id:"golden",label:"TARDE",icon:"🌤️",skyTop:4748984,skyMid:14206112,haze:16043926,fogNear:80,fogFar:450,hemiSky:16767400,hemiGround:7232570,hemi:1.3,sun:16758886,sunPower:2.9,sunDir:[-.75,.22,-.6],sunSprite:16769696,sunSize:300,farTint:16767144,cloudTint:16768168,env:[10135740,16043152,7232576],night:!1},sunset:{id:"sunset",label:"PÔR DO SOL",icon:"🌅",skyTop:3424382,skyMid:13136010,haze:15899234,fogNear:70,fogFar:420,hemiSky:16756874,hemiGround:4996156,hemi:1.05,sun:16751194,sunPower:2.2,sunDir:[-.2,.1,-1],sunSprite:16760944,sunSize:360,farTint:14717050,cloudTint:16754824,env:[6970010,15900784,4865084],night:!1},night:{id:"night",label:"NOITE",icon:"🌙",skyTop:197903,skyMid:791600,haze:1713478,fogNear:50,fogFar:380,hemiSky:6979776,hemiGround:2236974,hemi:.8,sun:11058431,sunPower:.7,sunDir:[.5,.55,-.8],sunSprite:16052444,sunSize:90,farTint:2897496,cloudTint:3752810,env:[1450044,2765912,790036],night:!0}},hn=[{from:["東京","TÓQUIO"],to:["小田原","ODAWARA"],title:"Saída da capital",cargo:"Eletrônicos de Akihabara",km:80,length:5e3,seed:1998,startZone:"town",endZone:"coast",zones:{town:4,fields:2,forest:1},time:"morning",traffic:[14,20],pay:32e3,curvy:.8,hills:.7,season:"spring"},{from:["小田原","ODAWARA"],to:["静岡","SHIZUOKA"],title:"Litoral de Suruga",cargo:"Peixe fresco de Numazu",km:95,length:6e3,seed:2101,startZone:"coast",endZone:"fields",zones:{coast:4,mountain:1,forest:1,town:1},time:"day",traffic:[11,15],pay:4e4,curvy:1.1,hills:1,season:"summer"},{from:["静岡","SHIZUOKA"],to:["浜松","HAMAMATSU"],title:"Campos de chá",cargo:"Chá verde de Makinohara",km:75,length:5500,seed:3307,startZone:"fields",endZone:"coast",zones:{fields:4,forest:2,town:1},time:"golden",traffic:[10,14],pay:36e3,curvy:1,hills:1.2,season:"summer",tea:!0},{from:["浜松","HAMAMATSU"],to:["名古屋","NAGOYA"],title:"Pôr do sol no lago Hamana",cargo:"Pianos de Hamamatsu",km:95,length:6e3,seed:4409,startZone:"coast",endZone:"town",zones:{coast:2,fields:2,town:2},time:"sunset",traffic:[12,17],pay:44e3,curvy:1,hills:.8,season:"summer"},{from:["名古屋","NAGOYA"],to:["京都","QUIOTO"],title:"Serra de Suzuka à noite",cargo:"Peças de carro de Toyota",km:135,length:6500,seed:5521,startZone:"town",endZone:"town",zones:{mountain:3,forest:3,fields:1},time:"night",traffic:[8,12],pay:52e3,curvy:1.35,hills:1.5,season:"autumn"},{from:["京都","QUIOTO"],to:["大阪","OSAKA"],title:"Luzes de Osaka",cargo:"Doces de Quioto para Dōtonbori",km:45,length:5e3,seed:6613,startZone:"town",endZone:"town",zones:{town:5,fields:1},time:"night",traffic:[16,22],pay:4e4,curvy:.9,hills:.6,season:"autumn"}],uu="dekotora-stages",pu="dekotora-best";function $_(){try{const n=Number(localStorage.getItem(uu));return Math.max(1,Math.min(hn.length,Number.isInteger(n)?n:1))}catch{return 1}}function q_(n){try{localStorage.setItem(uu,String(n))}catch{}}function Y_(){try{const n=JSON.parse(localStorage.getItem(pu)||"[]");return Array.isArray(n)?n.map(e=>Number(e)||0):[]}catch{return[]}}function j_(n){try{localStorage.setItem(pu,JSON.stringify(n))}catch{}}const Xi=[{label:"Mista",zones:{fields:1,forest:1,town:1,coast:1,mountain:1},curvy:1,hills:1},{label:"Cidade",zones:{town:5,fields:1},curvy:.85,hills:.6},{label:"Litoral",zones:{coast:4,forest:1,town:1},curvy:1.1,hills:1},{label:"Campos",zones:{fields:4,forest:1,town:1},curvy:.9,hills:.8},{label:"Campos de chá",zones:{fields:4,forest:2,town:1},tea:!0,curvy:1,hills:1.2},{label:"Serra",zones:{mountain:3,forest:3},curvy:1.35,hills:1.5}],qr=["morning","day","golden","sunset","night"],ba=[{label:"Primavera",id:"spring"},{label:"Verão",id:"summer"},{label:"Outono",id:"autumn"}],Yr=[{label:"Leve",cars:[7,10]},{label:"Normal",cars:[12,16]},{label:"Pesado",cars:[18,24]}],jr=[4e3,6e3,9e3],mu="dekotora-free";function K_(){const n={land:0,time:1,season:0,traffic:1,length:1};try{const e=JSON.parse(localStorage.getItem(mu)||"{}"),t={land:Xi.length,time:qr.length,season:ba.length,traffic:Yr.length,length:jr.length};for(const i of Object.keys(t)){const s=Number(e[i]);Number.isInteger(s)&&s>=0&&s<t[i]&&(n[i]=s)}}catch{}return n}function Z_(n){try{localStorage.setItem(mu,JSON.stringify(n))}catch{}}function J_(n){const e=Xi[n.land],t=jr[n.length];return{from:["出発","PARTIDA"],to:["終点","CHEGADA"],title:`Viagem livre · ${e.label}`,cargo:"",km:t/1e3,length:t,seed:1e4+Math.floor(Math.random()*9e4),zones:e.zones,time:qr[n.time],traffic:Yr[n.traffic].cars,pay:0,curvy:e.curvy,hills:e.hills,season:ba[n.season].id,tea:e.tea,free:!0,endZone:Object.entries(e.zones).reduce((i,s)=>s[1]>i[1]?s:i)[0]}}const Q_={w:14,l:30,h:7.5},Xf=new Map;function $f(n,e){const t=`${n}|${e}`;let i=Xf.get(t);return i||(i=Ht(240,40,s=>{s.fillStyle="#f4f3ee",s.fillRect(0,0,240,40),s.fillStyle="#1f4fa8",s.fillRect(0,0,240,5),s.fillRect(0,35,240,5),s.fillStyle="#c8202a",s.beginPath(),s.arc(22,20,13,0,Math.PI*2),s.fill(),s.fillStyle="#ffffff",s.beginPath(),s.moveTo(12,23),s.quadraticCurveTo(22,8,34,14),s.quadraticCurveTo(24,16,16,26),s.closePath(),s.fill(),s.fillStyle="#15171b",s.font="bold 17px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif",s.textBaseline="middle",s.textAlign="left",s.fillText(`東海道運送 ${n}`,42,16),s.fillStyle="#1f4fa8",s.font="bold 9px 'Arial Black', Arial, sans-serif",s.fillText(`TŌKAIDŌ TRANSPORTES · ${e}`,43,30)}),Xf.set(t,i),i)}const ev=Ht(64,24,n=>{n.fillStyle="#1f7a3a",n.fillRect(0,0,64,24),n.fillStyle="#ffffff",n.fillRect(6,9,12,6),n.fillRect(9,6,6,12),n.font="bold 12px 'Noto Sans JP', 'Hiragino Sans', sans-serif",n.textBaseline="middle",n.textAlign="left",n.fillText("安全第一",22,13)}),qf=Ht(20,36,n=>{n.fillStyle="#e8eef4",n.fillRect(0,0,20,36),n.fillStyle="#1f4fa8",n.fillRect(0,0,20,4);const e=["#c8202a","#f0a020","#2e7d4f","#1f4fa8","#6a3a1a","#e0e0e0"];for(let t=0;t<3;t++){n.fillStyle="#cfd8e0",n.fillRect(2,6+t*7,16,6);for(let i=0;i<5;i++)n.fillStyle=e[(t*5+i)%e.length],n.fillRect(3+i*3,7+t*7,2,4)}n.fillStyle="#15171b",n.fillRect(3,28,14,5)});function tv(n){const e=new pn,t=new at,{w:i,l:s,h:a}=Q_,r=i/2,o=s/2,l=4872814,c=12174540,h=3108784,f=11118495;t.tile(we.Concrete).box(i+1,.16,s+1,f,[0,.08,0]),t.tile(we.Siding).box(.2,a,s,c,[r,a/2,0]),t.box(.2,a-2.6,s,c,[-r,(a-2.6)/2+2.6,0]),t.tile(-1).box(.24,.5,s,h,[r,a-.25,0]),t.box(.24,.5,s,h,[-r,a-.25,0]),t.tile(we.Concrete).box(.3,1.1,s,f,[-r,.55,0]),t.tile(-1);for(let T=-o;T<=o+.01;T+=7.5){for(const E of[-r,r])t.box(.4,a,.4,l,[E,a/2,T]);t.box(i,.35,.3,l,[0,a-.1,T]);for(const E of[-1,1])t.box(r+.3,.25,.25,l,[E*r*.5,a+1,T],[0,0,E*-.28])}t.tile(we.Siding).roof(s+1.2,i+1.4,2.2,9280166,[0,a,0]),t.tile(-1);for(const T of[-o,o]){t.box(i-1,.7,.6,10134443,[0,a-.6,T]),t.box(i-1,.12,.5,15778362,[0,a-1,T]);for(const E of[-r+.6,r-.6])for(let C=0;C<4;C++)t.box(.32,.3,.32,C%2?1381914:15778362,[E,.3+C*.3,T])}const d=new at;for(let T=-o+3.75;T<o;T+=7.5)for(const E of[-3,3])d.box(.18,.1,3.2,16054527,[E,a-.45,T]);t.tile(we.Planks);for(let T=-o+2.5;T<o-2;T+=2.6)T*7%3<.9||t.box(1.6,.18,1.2,10516552,[r-1.2,.25,T]);t.tile(-1);for(let T=-o+2.5;T<o-2;T+=2.6){if(T*7%3<.9)continue;const E=.8+T*13%5/5*1.2;t.box(1.4,E,1.05,T*3%2<1?13214826:14209732,[r-1.2,.34+E/2,T])}const u=r-3.2,g=-2;t.box(1.1,.8,1.8,15769632,[u,.75,g]),t.box(1,.08,1,1381914,[u,2.2,g+.2]);for(const T of[-.45,.45])t.box(.08,1.5,.08,1381914,[u+T,1.5,g+.6]);t.box(.12,2.3,.12,2763824,[u-.3,1.3,g-1]),t.box(.12,2.3,.12,2763824,[u+.3,1.3,g-1]);for(const T of[-.3,.3])t.box(.15,.05,1.1,2763824,[u+T,.2,g-1.5]);for(const[T,E]of[[-.55,-.5],[.55,-.5],[-.55,.6],[.55,.6]])t.cyl(.25,.25,.2,10,1381914,[u+T,.3,g+E],[0,0,Math.PI/2]);const b=r+3.6,x=2;t.tile(we.Siding).box(4.6,2.7,6,15263452,[b,1.45,x]),t.tile(-1).box(4.8,.2,6.2,7239296,[b,2.9,x]),t.box(.05,1,1.4,4026246,[b+2.32,1.7,x-1.2]),t.box(.05,1,1.4,4026246,[b+2.32,1.7,x+1.2]),t.box(1,1.85,.8,15265524,[b+.9,.95,x+3.6]),t.box(1,1.85,.8,13115434,[b-.2,.95,x+3.6]);for(let T=0;T<4;T++){const E=-o-6-T*4;t.cone(.3,.75,8,15755802,[-r-1,.4,E]),t.box(.5,.06,.5,1381914,[-r-1,.03,E])}for(const T of[-4,4])t.box(.3,9.8,.3,l,[-r-1.2,4.9,T]);const m=new Oe(t.build(),en);m.castShadow=!0,m.receiveShadow=!0,e.add(m),e.add(new Oe(d.build(),Yt({vertexColors:!0})));const v=new Oe(new Gt(12,2),n.night?Yt({map:$f(n.branch,n.city),color:14212578}):mn({map:$f(n.branch,n.city)}));v.position.set(-r-1.4,8.6,0),v.rotation.y=-Math.PI/2,e.add(v);const y=new Oe(new Gt(4,1.5),mn({map:ev}));y.position.set(r-.12,5.2,0),y.rotation.y=-Math.PI/2,e.add(y);const A=new Oe(new Gt(.9,1.6),n.night?Yt({map:qf}):mn({map:qf}));if(A.position.set(b+.9,1,x+3.19),A.rotation.y=Math.PI,e.add(A),n.night){const T=[];for(let C=-o+3.75;C<o;C+=7.5)for(const I of[-3,3])T.push(I,a-.7,C);for(const C of[-o-.4,o+.4])for(const I of[-r+1,r-1])T.push(I,a-1.4,C);T.push(b+.9,1.4,x+3.1,b-.2,1.4,x+3.1,-r-1.4,9.8,0);const E=new rt;E.setAttribute("position",new Ke(T,3)),e.add(new Xn(E,nv))}return e}const nv=new Un({map:Yi,size:7,color:16773324,transparent:!0,depthWrite:!1,blending:In}),je=5,uc=3.6,al=uc*2,Lt=[-5.4,-1.8,1.8,5.4],Yf=8.7,zn=-34,Vi=9,iv=[-2.2,2.2],sv=900,$i=24,ni=70,av=110,jf=30,Kf=["PineTree_1","PineTree_2","PineTree_3"],rl=["CommonTree_1","CommonTree_2","CommonTree_3","CommonTree_5"],ol=["CommonTree_Autumn_1","CommonTree_Autumn_3"],Zf=["BirchTree_1","BirchTree_2"],Jf=["Bush_1","Bush_2","BushBerries_1"],Mr=["a","b","d","f","g","i","k","skyscraper-a"].map(n=>`office-${n}`),Qf=["boat-fishing-small","boat-fishing-small","boat-sail-a","boat-tug-a","boat-tug-c","boat-house-c","buoy-flag"],ed=["a","c","e","h","i","j","o","s"].map(n=>`house-${n}`),td=["h","i","k","o","s"].map(n=>`factory-${n}`),yr=["CommonTree_1","CommonTree_2","CommonTree_3"],Sr=8,xt={walkIn:12.4,roadIn:14.6,roadOut:20.4,walkOut:22.2,backIn:43,backOut:48},ll=14,cl=7,nd=Math.PI/2,id=14,fn=[-95,-42,-18,-10.5,-8.6,-7.2,7.2,8.6,10.5,18,42,95],$t=fn.length;function sd(n){const e=Ia(n),t=Array.from({length:512},e);return i=>{const s=Math.floor(i),a=i-s,r=t[(s%512+512)%512],o=t[((s+1)%512+512)%512],l=(1-Math.cos(a*Math.PI))/2;return r+(o-r)*l}}class rv{constructor(e){te(this,"n");te(this,"x");te(this,"y");te(this,"z");te(this,"h");te(this,"curve");te(this,"zoneL",[]);te(this,"zoneR",[]);te(this,"off");te(this,"landmarks",[]);te(this,"trip");te(this,"night");te(this,"arriveS");te(this,"rand");this.stage=e,this.rand=Ia(e.seed),this.trip=e.length,this.night=_s[e.time].night,this.arriveS=this.trip+av;const t=Math.ceil((this.trip+sv)/je)+2;this.n=t,this.x=new Float32Array(t),this.y=new Float32Array(t),this.z=new Float32Array(t),this.h=new Float32Array(t),this.curve=new Float32Array(t),this.off=new Float32Array(t*$t),this.buildCurves(),this.buildZones(),this.buildTerrainOffsets(),this.buildLandmarks()}buildCurves(){const{n:e,rand:t}=this;let i=50,s=0;for(;i<e;){const l=50+Math.floor(t()*70),c=[0,.0016,.0028,.0042];let h=c[Math.floor(t()*c.length)]*this.stage.curvy*(t()<.5?-1:1);Math.sign(h)===Math.sign(s)&&t()<.6&&(h=-h),s=h;for(let f=0;f<l&&i<e;f++,i++){const d=f/l,u=d<.25?d/.25:d>.75?(1-d)/.25:1;this.curve[i]=h*(u*u*(3-2*u))}}let a=0,r=0,o=0;for(let l=0;l<e;l++){const c=l*je;this.x[l]=r,this.z[l]=o,this.h[l]=a,this.y[l]=this.stage.hills*(11*Math.sin(c/430+this.stage.seed)+5*Math.sin(c/170+2)-11*Math.sin(this.stage.seed)-5*Math.sin(2)),a+=this.curve[l]*je,r+=Math.sin(a)*je,o-=Math.cos(a)*je}}buildZones(){const{n:e,rand:t}=this,i=Object.entries(this.stage.zones),s=i.reduce((l,[,c])=>l+c,0),a=()=>{let l=t()*s;for(const[c,h]of i)if((l-=h)<0)return c;return i[0][0]};let r=0,o="town";for(;r<e;){const l=60+Math.floor(t()*50);let c;if(r===0)c=this.stage.startZone??i.reduce((h,f)=>f[1]>h[1]?f:h)[0];else if(r*je>this.trip-350)c=this.stage.endZone??"town";else{let h=0;do c=a();while(c===o&&i.length>1&&++h<12)}o=c;for(let h=0;h<l&&r<e;h++,r++)this.zoneL[r]=c,this.zoneR[r]=c==="coast"?"forest":c}}buildTerrainOffsets(){const{n:e}=this,t=sd(11),i=sd(29),s=new Float32Array(e*$t),a=(o,l,c)=>{switch(o){case"fields":return[-1,-1.2+l*1.5,l*5];case"forest":return[.8,3+l*6,10+l*18];case"mountain":return[3,10+l*10,34+l*30];case"town":return[-.4,-.4,1+l*4];case"coast":return c?[-2.8,-5.5,-5.5]:[.8,3+l*6,10+l*18]}};for(let o=0;o<e;o++){const l=o*je,[c,h,f]=a(this.zoneL[o],t(l/90),!0),[d,u,g]=a(this.zoneR[o],i(l/90),!1),b=[f,h,c,-.15,0,0,0,0,-.15,d,u,g];s.set(b,o*$t)}const r=6;for(let o=0;o<e;o++)for(let l=0;l<$t;l++){let c=0,h=0;for(let f=-r;f<=r;f++){const d=o+f;d<0||d>=e||(c+=s[d*$t+l],h++)}this.off[o*$t+l]=c/h}for(let o=0;o<e;o++){const l=o*je,c=Math.min(...this.yards().map(([f,d])=>l<f?f-l:l>d?l-d:0)),h=Math.max(0,1-c/40);if(h)for(let f=7;f<$t;f++){const d=f===$t-1?this.off[o*$t+f]*.4:-.05;this.off[o*$t+f]+=(d-this.off[o*$t+f])*h}}}yards(){return[[ni-30,ni+95],[this.trip+10,this.arriveS+30]]}inYard(e,t=0){return this.yards().some(([i,s])=>e>i-t&&e<s+t)}departLat(e){const t=Math.min(1,Math.max(0,(e-(ni+18))/60));return $i+(Lt[3]-$i)*t*t*(3-2*t)}arriveLat(e){const t=Math.min(1,Math.max(0,(e-(this.trip+18))/60));return Lt[3]+($i-Lt[3])*t*t*(3-2*t)}buildLandmarks(){const{rand:e}=this,{trip:t,stage:i}=this;for(let a=1060;a<t-300;a+=1e3){const r=Math.max(1,Math.round((t-a)/t*i.km));this.landmarks.push({kind:"sign",s:a,text:[i.to[1],`${r} km`]})}for(const a of[.1,.29,.48,.61,.77,.91])this.landmarks.push({kind:"overpass",s:Math.round(a*t/je)*je});this.landmarks.push({kind:"finish",s:t}),this.landmarks.push({kind:"depot",s:ni,text:[i.free?"本社":`${i.from[0]}営業所`,i.from[1]]}),this.landmarks.push({kind:"depot",s:this.arriveS,text:[i.free?"支店":`${i.to[0]}営業所`,i.to[1]]});const s=[["RAMEN","ICHIBAN - 2 km","#c8202a","#fff4d8"],["DEKO PARTS","CROMADOS E LUZES","#f0c23a","#1b1c1f"],["ONSEN","AGUAS TERMAIS","#1f4fa8","#ffffff"],["TRUCK STOP","COMBUSTIVEL 24H","#2e7d4f","#ffffff"],["SUSHI","MARE ALTA","#f3f3ef","#c8202a"]];for(let a=0;a<this.n;a+=1)if(this.zoneL[a]==="fields"&&e()<.02){const r=s[Math.floor(e()*s.length)];this.landmarks.push({kind:"billboard",s:a*je,lat:e()<.5||this.inYard(a*je,30)?-26:27,text:[r[0],r[1]],colors:[r[2],r[3]]}),a+=40}}idx(e){const t=e/je;let i=Math.floor(t);return i<0&&(i=0),i>this.n-2&&(i=this.n-2),[i,t-i]}headingAt(e){const[t,i]=this.idx(e);return this.h[t]+(this.h[t+1]-this.h[t])*i}curveAt(e){const[t]=this.idx(e);return this.curve[t]}slopeAt(e){const[t]=this.idx(e);return(this.y[t+1]-this.y[t])/je}pos(e,t,i,s=0){const[a,r]=this.idx(e),o=this.h[a]+(this.h[a+1]-this.h[a])*r,l=this.x[a]+(this.x[a+1]-this.x[a])*r,c=this.y[a]+(this.y[a+1]-this.y[a])*r,h=this.z[a]+(this.z[a+1]-this.z[a])*r;return i.set(l+Math.cos(o)*t,c+s,h+Math.sin(o)*t)}viaductOpen(e){const t=Math.min(this.n-2,Math.max(0,Math.floor(e/je)));return this.groundOffset(t,zn)<Vi-1.2}groundOffset(e,t){const i=e*$t;if(t<=fn[0])return this.off[i];for(let s=0;s<$t-1;s++)if(t<=fn[s+1]){const a=(t-fn[s])/(fn[s+1]-fn[s]);return this.off[i+s]+(this.off[i+s+1]-this.off[i+s])*a}return this.off[i+$t-1]}buildChunks(){const e=[];for(let t=0;t<this.n-1;t+=jf){const i=Math.min(t+jf,this.n-1);e.push({group:this.buildChunk(t,i),s0:t*je,s1:i*je})}return e}stripColor(e,t){const i=t<5,s=i?this.zoneL[e]:this.zoneR[e],a=t===0||t===10,r=t===1||t===9,o=e>>1&1;if(t===5)return o?4935251:4737872;if(t===4||t===6)return 7105899;if(t===3||t===7)return s==="coast"&&i?13351046:8358734;if(s==="coast"&&i)return t===2?o?14206095:13811336:e>>2&1?4029875:4556990;if(t===2||t===8)return s==="mountain"?o?7306578:6846028:o?6067264:5738044;switch(s){case"fields":{if(this.stage.tea)return r||a?e>>2&1?4160049:4620086:5212730;if(r||a){const l=(e>>2)%4;return l===3?7048244:[10273354,9419583,11061079][l]}return 8038458}case"forest":return o?4160053:3896370;case"mountain":return a?o?6713946:6253395:o?5077562:4814135;case"town":return r?o?7840332:7512137:7051848;default:return 6067264}}stripTile(e,t){const i=t<5,s=i?this.zoneL[e]:this.zoneR[e];if(t===5)return we.Asphalt;if(t===4||t===6)return we.Gravel;if(s==="coast"&&i)return t>=2?we.Sand:we.Water;if(t===3||t===7||t===2||t===8)return s==="fields"||s==="town"?we.Flowers:we.Grass;switch(s){case"fields":return we.Rows;case"mountain":return t===0||t===10?we.Gravel:we.Grass;case"town":return we.Flowers;default:return we.Grass}}streetZone(e,t){if(e<0||e>=this.n)return null;const i=t<0?this.zoneL:this.zoneR,s=i[e];if(t>0&&this.inYard(e*je,15)||s!=="town"&&s!=="fields")return null;for(const a of[-4,4]){const r=e+a;if(r>=0&&r<this.n&&i[r]!==s&&i[r]!=="town"&&i[r]!=="fields")return null}return s}poleZone(e,t){if(e<0||e>=this.n)return!1;const i=t<0?this.zoneL[e]:this.zoneR[e];return t>0&&this.inYard(e*je,10)?!1:i==="town"||i==="fields"}buildChunk(e,t){const i=new pn,s=new D,a=new xe,r=[],o=[],l=[],c=[],h=(X,Z)=>{const p=this.h[X],F=fn[Z];return[this.x[X]+Math.cos(p)*F,this.y[X]+this.off[X*$t+Z],this.z[X]+Math.sin(p)*F]};for(let X=e;X<t;X++)for(let Z=0;Z<$t-1;Z++){const p=h(X,Z),F=h(X,Z+1),B=h(X+1,Z+1),W=h(X+1,Z);r.push(...p,...F,...B,...p,...B,...W),a.setHex(this.stripColor(X,Z));const U=this.stripTile(X,Z);for(let ue=0;ue<6;ue++)o.push(a.r,a.g,a.b),l.push(U);c.push(fn[Z],fn[Z+1],fn[Z+1],fn[Z],fn[Z+1],fn[Z])}const f=new rt;f.setAttribute("position",new Ke(r,3)),f.setAttribute("color",new Ke(o,3)),f.setAttribute("tile",new Ke(l,1)),f.setAttribute("lat",new Ke(c,1)),f.computeVertexNormals(),f.computeBoundingSphere();const d=new Oe(f,ov);d.receiveShadow=!0,i.add(d);const u=[],g=(X,Z,p,F)=>{const B=this.pos(X,p-F,s,.04).toArray(),W=this.pos(X,p+F,s,.04).toArray(),U=this.pos(Z,p+F,s,.04).toArray(),ue=this.pos(Z,p-F,s,.04).toArray();u.push(...B,...W,...U,...B,...U,...ue)};for(let X=e;X<t;X++){const Z=X*je,p=Z+je;if(g(Z,p,-al+.35,.12),g(Z,p,al-.35,.12),X%4<2)for(const F of[-uc,0,uc])g(Z,p,F,.13)}const b=[],x=[],m=[],v=[],y=(X,Z,p)=>{const F=Math.min(this.n-2,Math.max(0,Math.floor(X/je)));return this.pos(X,Z,s,this.groundOffset(F,Z)+p).toArray()},A=(X,Z,p,F,B,W,U)=>{a.setHex(U);const ue=Math.max(1,Math.ceil((F-p)/6));for(let se=0;se<ue;se++){const he=p+(F-p)*se/ue,R=p+(F-p)*(se+1)/ue,_=y(X,he,B),O=y(X,R,B),ee=y(Z,R,B),ce=y(Z,he,B);b.push(..._,...O,...ee,..._,...ee,...ce);for(let Y=0;Y<6;Y++)x.push(a.r,a.g,a.b),m.push(W);v.push(he,R,R,he,R,he)}},T=(X,Z,p,F,B,W,U,ue)=>X>0?A(Z,p,F,B,W,U,ue):A(Z,p,-B,-F,W,U,ue),E=(X,Z,p,F,B)=>{const W=X*F,U=y(Z,W-B,.1),ue=y(Z,W+B,.1),se=y(p,W+B,.1),he=y(p,W-B,.1);u.push(...U,...ue,...se,...U,...se,...he)};for(let X=e;X<t;X++){const Z=X*je,p=Z+je;for(const F of[-1,1]){const B=this.streetZone(X,F);B==="town"?(T(F,Z,p,xt.walkIn,xt.roadIn,.12,we.Paving,12433580),T(F,Z,p,xt.roadIn,xt.roadOut,.07,we.Asphalt,5593181),T(F,Z,p,xt.roadOut,xt.walkOut,.12,we.Paving,12433580),T(F,Z,p,xt.backIn-1.2,xt.backIn,.12,we.Paving,11775650),T(F,Z,p,xt.backIn,xt.backOut,.07,we.Asphalt,5790560),T(F,Z,p,xt.backOut,xt.backOut+1.2,.12,we.Paving,11775650),X%2===0&&E(F,Z+.5,p-.5,(xt.roadIn+xt.roadOut)/2,.08),X%ll===cl&&(T(F,Z,p,xt.walkOut,xt.backIn-1.2,.075,we.Asphalt,5593181),T(F,Z,p,xt.backOut+1.2,82,.075,we.Asphalt,5593181))):F>0&&this.inYard(Z)?(T(F,Z,p,al,36,.06,we.Paving,11118495),X%2===0&&E(F,Z+.5,p-.5,16,.1)):B==="fields"&&(T(F,Z,p,xt.roadIn,xt.roadIn+4,.06,we.Gravel,10721924),X%ll===cl&&T(F,Z,p,xt.roadIn+4,60,.06,we.Dirt,10127980))}}if(b.length){const X=new rt;X.setAttribute("position",new Ke(b,3)),X.setAttribute("color",new Ke(x,3)),X.setAttribute("tile",new Ke(m,1)),X.setAttribute("lat",new Ke(v,1)),X.computeVertexNormals(),X.computeBoundingSphere();const Z=new Oe(X,fo);Z.receiveShadow=!0,i.add(Z)}const C=new rt;C.setAttribute("position",new Ke(u,3)),C.computeBoundingSphere();const I=new Oe(C,lv);I.receiveShadow=!0,i.add(I);const S=[],M=[],P=new Map,k=(X,Z,p=1)=>{let F=P.get(X);F||P.set(X,F=[]),F.push({m:Z,c:p})},G=X=>yn(X[Math.floor(Q()*X.length)]),K=this.night,L=[],z=[],ne=[],$=new D,fe=(X,Z,p)=>{if(k(X,Z,p),!K)return;X.boundingBox||X.computeBoundingBox();const F=X.boundingBox,B=new D().setFromMatrixColumn(Z,0).length(),W=(F.max.x-F.min.x)*B,U=(F.max.y-F.min.y)*B,ue=Math.max(1,Math.floor(W/2.8)),se=Math.max(1,Math.floor(U/3.3)),he=Q()<.75;for(let R=0;R<se;R++)for(let _=0;_<ue;_++){if(Q()>.42)continue;const O=(_+.5)/ue,ee=Math.min(.85,(R+.45)/se);$.set(F.min.x+(F.max.x-F.min.x)*(.12+O*.76),F.min.y+(F.max.y-F.min.y)*ee*(se>1?1:.55),F.max.z+.04/B),$.applyMatrix4(Z),z.push($.x,$.y,$.z),a.setHex(he?Q()<.8?16761962:16751178:13625087),ne.push(a.r,a.g,a.b)}},le=[],Ee=[],Xe=[],Ye=[],ct=[],ot=(X,Z)=>X<0&&Math.abs(Z+zn)<8,ie=[],re=[],Se=[],Re=new Mt;Re.rotation.order="YXZ";const Q=Ia(e*7+3),Ce=(X,Z,p=0,F=1,B=1,W=1,U=0)=>{const ue=Math.min(this.n-2,Math.max(0,Math.floor(X/je)));return this.pos(X,Z,Re.position,this.groundOffset(ue,Z)+U),Re.rotation.set(0,-this.headingAt(X)+p,0),Re.scale.set(F,B,W),Re.updateMatrix(),Re.matrix.clone()};for(let X=e;X<t;X++){const Z=X*je,p=(this.y[X+1]-this.y[X])/je;for(const W of[-1,1])W>0&&this.inYard(Z)||(this.pos(Z+je/2,W*Yf,Re.position),Re.rotation.set(Math.atan(p),-this.headingAt(Z+je/2),0),Re.scale.set(1,1,je+.05),Re.updateMatrix(),S.push(Re.matrix.clone()),M.push(Ce(Z,W*Yf)));if(this.viaductOpen(Z)){this.pos(Z+je/2,zn,Re.position,Vi),Re.rotation.set(Math.atan(p),-this.headingAt(Z+je/2),0),Re.scale.set(1,1,je+.05),Re.updateMatrix(),Ee.push(Re.matrix.clone());const W=this.groundOffset(X,zn);X%4===0&&W<Vi-1.5&&Xe.push(Ce(Z,zn,0,1,Vi-W-.4,1)),X%10===5&&Ye.push(Ce(Z,zn,0,1,1,1,Vi-this.groundOffset(X,zn)))}X>0&&this.viaductOpen(Z)!==this.viaductOpen(Z-je)&&ct.push(Ce(Z,zn,0,1,1,1,Vi-this.groundOffset(X,zn)-1));const F=this.zoneL[X],B=this.zoneR[X];for(const W of[-1,1]){if(W>0&&this.inYard(Z,8))continue;const U=W<0?F:B;if(U==="coast"&&W<0){if(Q()<.12){const J=2.4+Q()*.8;k(G(["PalmTree_1","PalmTree_2"]),Ce(Z,-(12.5+Q()*4.5),Q()*6,J,J,J))}if(Q()<.045){const J=Qf[Math.floor(Q()*Qf.length)],oe=2.1+Q()*.4;k(yn(J),Ce(Z+Q()*je,-(44+Q()*46),Q()*6,oe,oe,oe,-.4))}else Q()<.006&&k(yn("ship-cargo-a"),Ce(Z,-(85+Q()*8),Math.PI/2+(Q()-.5)*.3,4,4,4,-.6));continue}const se=U==="fields"||U==="town"?4:U==="forest"?3:2;for(let J=0;J<se;J++){const oe=.7+Q()*.6,Me=this.streetZone(X,W)?2.8:22;re.push(Ce(Z+Q()*je,W*(9.4+Q()*Me),Q()*6,oe,oe*(.8+Q()*.4),oe))}let R=Math.floor((U==="forest"?1.5:U==="mountain"?1.1:.3)+Q());for(;R-- >0;){const J=13+Q()*80,oe=W*J;if(ot(W,J))continue;const Me=this.streetZone(X,W);if(Me==="town"&&J<64||Me==="fields"&&J<30)continue;const Be=.85+Q()*.25,ye=Z+Q()*je;if(J>42){const de=U==="fields"||U==="town"?Q()<.7?Cf:kb:Q()<.65?Fb:Cf,ae=.8+Q()*.6;k(de,Ce(ye,oe,Q()*6,ae,ae*(.9+Q()*.3),ae),Be);continue}const Fe=Q();let N;const _e=this.stage.season==="autumn";U==="forest"?N=Fe<.45?G(Kf):Fe<(_e?.55:.9)?G(rl):G(ol):U==="mountain"?N=Fe<.6?G(Kf):Fe<(_e?.68:.88)?G(Zf):G(ol):N=Fe<.3?G(rl):Fe<.5?Nf(yr[Math.floor(Q()*yr.length)]):Fe<.85?G(Jf):G(Zf);const pe=Jf.some(de=>yn(de)===N)?1.6+Q()*.8:2.6+Q()*.9;k(N,Ce(ye,oe,Q()*6,pe,pe*(.9+Q()*.25),pe),Be)}if(U==="mountain"&&Q()<.08){const J=3+Q()*4;k(yn("Rock_Moss_2"),Ce(Z,W*(11.5+Q()*6),Q()*6,J,J*.8,J))}if(U==="coast"&&W>0&&Q()<.04&&k(yn("Rock_Moss_2"),Ce(Z,W*(11.5+Q()*4),Q()*6,3,2.4,3)),this.poleZone(X,W)&&X%Sr===0&&(le.push(Ce(Z,W*id)),this.poleZone(X+Sr,W)&&this.addWires(ie,X,W)),U==="town"&&X%7===3){const J=Ce(Z,W*9.7,W>0?nd:-nd,12,12,12);if(k(yn("light-curved"),J),K){const oe=dv().clone().applyMatrix4(J);L.push(oe.x,oe.y-.15,oe.z)}}const _=this.stage.season;if((U==="town"||U==="fields")&&Q()<(_==="spring"?.16:.07)){const J=2.3+Q()*.7,oe=this.streetZone(X,W)?10.8+Q()*1.2:11.5+Q()*4,Me=_==="autumn"?G(ol):_==="spring"||Q()<.4?Nf(yr[Math.floor(Q()*yr.length)]):G(rl);k(Me,Ce(Z+Q()*je,W*oe,Q()*6,J,J,J))}const O=W>0?-Math.PI/2:Math.PI/2,ee=this.streetZone(X,W),ce=Math.abs(X%ll-cl)<=1,Y=()=>.94+Q()*.1,Pe=()=>Ff[Math.floor(Q()*Ff.length)],ge=()=>kf[Math.floor(Q()*kf.length)],Ue=J=>{if(Q()<.5){const oe=ed[Math.floor(Q()*ed.length)],Me=6.2+Q()*.5;fe(aa(oe,Pe(),ge()),Ce(Z,W*(J+3.5),O,Me,Me,Me),Y())}else fe(Lf[Math.floor(Q()*Lf.length)],Ce(Z,W*(J+4.8),O,1,1,1),Y())},De=J=>{for(const oe of[-3.3,3.3])Se.push(Ce(Z+oe,W*J,0,1,1,3.4))};if(ee==="town"&&X%2===0&&!ce){De(xt.walkOut+.3),Ue(xt.walkOut+1);const J=Q();if(J<.2){const oe=Mr[Math.floor(Q()*Mr.length)],Me=9+Q()*1.5;fe(aa(oe,Pe(),ge()),Ce(Z,W*(xt.backOut+1.4+5.5),O,Me,Me,Me),Y())}else if(J<.3){const oe=td[Math.floor(Q()*td.length)],Me=9+Q()*1.5;fe(aa(oe,Pe(),ge()),Ce(Z,W*(xt.backOut+1.4+6.5),O,Me,Me,Me),Y())}else J<.92&&(De(xt.backOut+1.5),Ue(xt.backOut+2.2));if(Q()<.12){const oe=Mr[Math.floor(Q()*Mr.length)],Me=10+Q()*2;fe(aa(oe,Pe(),ge()),Ce(Z,W*(70+Q()*12),O,Me,Me,Me),Y())}}else ee==="fields"&&X%6===0&&!ce&&Q()<.4&&(Ue(xt.roadIn+4.8),Q()<.35&&fe(aa("factory-k",Pe(),ge()),Ce(Z+9,W*(xt.roadIn+12),O,7,7,7),Y()))}}const ft=(X,Z,p,F=!0)=>{if(!p.length)return;const B=new Lr(X,Z,p.length);p.forEach((W,U)=>B.setMatrixAt(U,W)),B.computeBoundingSphere(),B.castShadow=F,B.receiveShadow=!0,i.add(B)};ft(Bb,en,S,!1),ft(zb,en,M,!1),ft(Ob,en,le),ft(L_,en,Ee),ft(D_,en,Xe),ft(N_,en,Ye),ft(U_,en,ct),ft(F_,en,Se);for(const[X,Z]of P){const p=new Lr(X,X.userData.imported?uv:en,Z.length);Z.forEach((F,B)=>{p.setMatrixAt(B,F.m),p.setColorAt(B,a.setRGB(F.c,F.c,F.c))}),p.computeBoundingSphere(),p.castShadow=!0,p.receiveShadow=!0,i.add(p)}if(re.length){const X=new Lr(Wb,Hb,re.length);re.forEach((Z,p)=>X.setMatrixAt(p,Z)),X.computeBoundingSphere(),X.receiveShadow=!0,i.add(X)}if(ie.length){const X=new rt;X.setAttribute("position",new Ke(ie,3)),X.computeBoundingSphere(),i.add(new Ld(X,cv))}if(L.length){const X=new rt;X.setAttribute("position",new Ke(L,3)),i.add(new Xn(X,hv))}if(z.length){const X=new rt;X.setAttribute("position",new Ke(z,3)),X.setAttribute("color",new Ke(ne,3)),i.add(new Xn(X,fv))}for(const X of this.landmarks)X.s<e*je||X.s>=t*je||i.add(this.buildLandmark(X));return i}addWires(e,t,i){const s=new D,a=t+Sr,r=i*id,o=this.groundOffset(t,r),l=this.groundOffset(Math.min(this.n-2,a),r),c=6;for(const[h,f]of[[-1.1,8.95],[1.1,8.95],[.7,8.15]]){let d=null;for(let u=0;u<=c;u++){const g=u/c,b=(t+g*Sr)*je,x=Math.sin(g*Math.PI)*.9,m=this.pos(b,r+h,s,o+(l-o)*g+f-x).toArray();d&&e.push(...d,...m),d=m}}}buildLandmark(e){const t=new pn;this.pos(e.s,0,t.position),t.rotation.y=-this.headingAt(e.s);const i=10987683,s=new pv(t);switch(e.kind){case"sign":case"finish":{for(const l of[-9.6,9.6])s.box(.35,7.8,.35,9145994,l,3.9,0);s.box(19.6,.4,.4,9145994,0,7.6,0);const a=e.kind==="finish"?[this.stage.to[1],this.stage.free?"FIM DA VIAGEM":"FIM DA ETAPA"]:e.text,r=Vb(a,e.kind==="finish"?"#c8202a":"#1f6f43"),o=new Oe(new Gt(9,3.4),this.night?new Vt({map:r,color:12107976}):mn({map:r}));o.position.set(e.kind==="finish"?0:3.4,6.4,.25),t.add(o);break}case"overpass":{s.box(70,1.3,9,i,0,7.8,0,we.Concrete),s.box(70,.9,.3,12829887,0,8.9,4.4,we.Concrete),s.box(70,.9,.3,12829887,0,8.9,-4.4,we.Concrete),s.box(70,.25,9.05,9277065,0,7.15,0,we.Concrete);for(const a of[-11,11])s.box(1.4,7.2,1.4,10000788,a,3.6,0,we.Concrete);break}case"depot":{const a=tv({branch:e.text[0],city:e.text[1],night:this.night});a.position.x=$i,t.add(a);break}case"billboard":{const a=e.lat??24,r=Math.floor(e.s/je),o=this.groundOffset(r,a);for(const c of[-3,3])s.box(.35,9,.35,7040618,a+c,o+4.5,0);const l=new Oe(new Gt(10,4.2),this.night?new Vt({map:If(e.text[0],e.text[1],e.colors[0],e.colors[1])}):mn({map:If(e.text[0],e.text[1],e.colors[0],e.colors[1])}));l.position.set(a,o+8,.2),l.rotation.y=a>0?-.35:.35,t.add(l);break}}return s.flush(),t}}const ov=jd(),fo=jd();fo.polygonOffset=!0;fo.polygonOffsetFactor=-1;fo.polygonOffsetUnits=-1;const lv=mn({color:15329762,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),cv=new Lc({color:2828840}),hv=new Un({map:Yi,size:5,color:16765834,transparent:!0,depthWrite:!1,blending:In}),fv=new Un({size:.95,vertexColors:!0});let Tr=null;function dv(){if(Tr)return Tr;const n=yn("light-curved");n.boundingBox||n.computeBoundingBox();const e=n.boundingBox;return Tr=new D((e.min.x+e.max.x)/2,e.max.y-(e.max.y-e.min.y)*.06,e.max.z-(e.max.z-e.min.z)*.12),Tr}const uv=Kd({side:dn});class pv{constructor(e){te(this,"b",new at);this.parent=e}box(e,t,i,s,a,r,o,l=-1){this.b.tile(l).box(e,t,i,s,[a,r,o])}flush(){if(this.b.empty)return;const e=new Oe(this.b.build(),en);e.castShadow=!0,e.receiveShadow=!0,this.parent.add(e)}}const it=(n,e="")=>`<svg class="ico${e?` ${e}`:""}" viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,sn=(n,e=2.6)=>`<path d="${n}" fill="none" stroke="currentColor" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`,zi=(n,e,t,i)=>`M${n-t} ${e}a${t} ${t} 0 1 0 ${2*t} 0a${t} ${t} 0 1 0 ${-2*t} 0z`+(i?`M${n-i} ${e}a${i} ${i} 0 1 1 ${2*i} 0a${i} ${i} 0 1 1 ${-2*i} 0z`:"");function mv(){const n=[];for(let t=0;t<8*4;t++){const i=t/32*Math.PI*2-Math.PI/2+Math.PI/32,s=t%4<2?10.4:7.8;n.push(`${(12+Math.cos(i)*s).toFixed(2)} ${(12+Math.sin(i)*s).toFixed(2)}`)}return`M${n.join("L")}zM8.6 12a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1-6.8 0z`}function xu(n=10.5,e=.45,t=12,i=12.6){const s=[];for(let a=0;a<10;a++){const r=a/10*Math.PI*2-Math.PI/2,o=a%2?n*e:n;s.push(`${(t+Math.cos(r)*o).toFixed(2)} ${(i+Math.sin(r)*o).toFixed(2)}`)}return`M${s.join("L")}z`}function hl(n,e,t,i,s,a=0,r=Math.PI*2){let o="";for(let l=0;l<s;l++){const c=a+(r-a)*l/(r-a>=Math.PI*2?s:s-1);o+=`M${(n+Math.cos(c)*t).toFixed(2)} ${(e+Math.sin(c)*t).toFixed(2)}L${(n+Math.cos(c)*i).toFixed(2)} ${(e+Math.sin(c)*i).toFixed(2)}`}return o}const Ne={truck:it(`<path fill-rule="evenodd" d="M1.5 6.6h13.3v9H1.5zM15.6 8.4h4.3l3 3.5v3.7h-7.3zM17 9.7v2.3h4l-1.9-2.3z"/><path d="${zi(5.2,18.2,2.2,.8)}${zi(11.4,18.2,2.2,.8)}${zi(19.2,18.2,2.2,.8)}" fill-rule="evenodd"/><g>${[2.6,5.3,8,10.7,13.4].map(n=>`<circle cx="${n}" cy="4.6" r="1"/>`).join("")}</g>`),wheel:it(`<path fill-rule="evenodd" d="${zi(12,12,10.4,7.6)}"/><path d="M4.6 10.4c2.4-1.2 4.8-1.8 7.4-1.8s5 .6 7.4 1.8l-.5 2.4c-1.4-.5-2.7-.7-4-.6l-1.3 1.6v6.6h-3.2v-6.6l-1.3-1.6c-1.3-.1-2.6.1-4 .6z"/><circle cx="12" cy="12.6" r="2.6"/>`),wrench:it('<path d="M15.4 2.6a5.6 5.6 0 0 0-5.3 7.4l-7 7a2.3 2.3 0 0 0 3.3 3.3l7-7a5.6 5.6 0 0 0 7.4-5.3c0-.6-.1-1.1-.2-1.6l-3.3 3.3-3.2-.9-.9-3.2 3.3-3.3c-.5-.1-1-.2-1.6-.2z"/>'),gear:it(`<path fill-rule="evenodd" d="${mv()}"/>`),play:it('<path d="M7 4.2v15.6c0 .8.9 1.3 1.6.8l11.6-7.8c.6-.4.6-1.2 0-1.6L8.6 3.4C7.9 2.9 7 3.4 7 4.2z"/>'),back:it('<path d="M10.8 4.2 3.4 11.3c-.4.4-.4 1 0 1.4l7.4 7.1V15H20a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-9.2z"/>'),next:it('<path d="M13.2 4.2l7.4 7.1c.4.4.4 1 0 1.4l-7.4 7.1V15H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h9.2z"/>'),chevL:it(sn("M15 4.5 7.5 12l7.5 7.5",3.6)),chevR:it(sn("M9 4.5l7.5 7.5L9 19.5",3.6)),lock:it('<rect x="4.5" y="10.4" width="15" height="11" rx="2.2"/>'+sn("M8 10.6V8a4 4 0 0 1 8 0v2.6",2.8)),check:it(sn("M4.5 12.8l4.8 4.7L19.5 7",3.6)),pause:it('<rect x="5.5" y="4" width="4.6" height="16" rx="1.2"/><rect x="13.9" y="4" width="4.6" height="16" rx="1.2"/>'),camera:it(`<path fill-rule="evenodd" d="M8.6 4.5h6.8l1.5 2.4H20a2 2 0 0 1 2 2v9.6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.9a2 2 0 0 1 2-2h3.1z${zi(12,13.4,4.3,2.4)}"/>`),horn:it('<path d="M2.5 9.5h4l12-5.7v8.4l-12-1.2h-4zM2.5 12.6h4l9 1.4v6.2l-9-3.9h-4z"/><rect x="19.4" y="3.2" width="2.2" height="9.6" rx="1"/><rect x="16.4" y="13.6" width="2.2" height="7.2" rx="1"/>'),soundOn:it('<path d="M3 9h4l6-5v16l-6-5H3z"/>'+sn("M16.2 8.6a4.6 4.6 0 0 1 0 6.8M18.8 5.8a8.4 8.4 0 0 1 0 12.4",2.3)),soundOff:it('<path d="M3 9h4l6-5v16l-6-5H3z"/>'+sn("M16 9l5 6M21 9l-5 6",2.6)),tv:it('<path fill-rule="evenodd" d="M3.5 7.5h17a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM4.5 10v7.5h12V10z"/><circle cx="19.6" cy="11.4" r="1.1"/><circle cx="19.6" cy="15" r="1.1"/>'+sn("M8 3l4 4 4-4",2)),help:it(`<path fill-rule="evenodd" d="${zi(12,12,10.2,0)}M12 5.8c-2.4 0-4 1.4-4.1 3.5h2.6c.1-.9.6-1.4 1.5-1.4.8 0 1.4.5 1.4 1.2 0 .6-.3 1-1.2 1.6-1 .6-1.5 1.3-1.4 2.6v.6h2.5v-.5c0-.6.2-.9 1.1-1.5 1-.7 1.7-1.5 1.7-2.8 0-1.9-1.6-3.3-4.1-3.3zM12 15.6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>`),install:it('<path fill-rule="evenodd" d="M7 1.5h10a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2zM7.3 4v14h9.4V4z"/><path d="M10.6 5.6h2.8v4.6h2.4L12 14.4l-3.8-4.2h2.4z"/>'),restart:it(sn("M19.5 12.5a7.5 7.5 0 1 1-2.4-5.6",2.8)+'<path d="M20.8 3.4v6.4h-6.4z"/>'),torii:it('<path d="M1.4 3.4c7 1.9 14.2 1.9 21.2 0l-.7 3.1c-6.5 1.4-13.3 1.4-19.8 0z"/><rect x="3.4" y="9.2" width="17.2" height="2.3" rx=".5"/><rect x="10.9" y="6.4" width="2.2" height="3"/><path d="M6 6.6h2.5l-.3 14.9H5.6zM15.5 6.6H18l.4 14.9h-2.6z"/>'),route:it(sn("M5 19.5C8 14 17 16.5 17.6 9.8",2.6)+'<circle cx="5" cy="19.5" r="2.6"/><path fill-rule="evenodd" d="M18 1.2a3.9 3.9 0 0 0-3.9 3.9c0 2.9 3.9 6.4 3.9 6.4s3.9-3.5 3.9-6.4A3.9 3.9 0 0 0 18 1.2zM18 3.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>'),yen:it(`<path fill-rule="evenodd" d="${zi(12,12,10.2,0)}M7.2 5.6h2.8l2 3.6 2-3.6h2.8l-2.9 4.8h2.2v1.8h-2.9v1.2h2.9V15h-2.9v3.4h-2.4V15H7.9v-1.6h2.9v-1.2H7.9v-1.8h2.2z"/>`),star:it(`<path d="${xu()}"/>`),note:it('<path d="M9 4.5 20 2v13.2a3 3 0 1 1-2.2-2.9V6.3L11.2 7.8v9.6A3 3 0 1 1 9 14.5z"/>'),lanes:it('<path d="M1.5 12 7 6.5v3.6h10V6.5l5.5 5.5-5.5 5.5v-3.6H7v3.6z"/>'),gears:it('<path d="M12 1.5 17.5 7h-3.6v10h3.6L12 22.5 6.5 17h3.6V7H6.5z"/>'),cargo:it('<path fill-rule="evenodd" d="M3 6.5 12 2l9 4.5v11L12 22l-9-4.5zM12 4.4 6.3 7.2 12 10l5.7-2.8zM5.2 9v7.2l5.7 2.9v-7.3z"/>'),cup:it('<path d="M4 6h13v6.4a5.6 5.6 0 0 1-5.6 5.6H9.6A5.6 5.6 0 0 1 4 12.4zM17 7.6h1.6a3 3 0 0 1 0 6H16.8v-2.2h1.8a.8.8 0 0 0 0-1.6H17zM3 19.6h16V22H3z"/>'+sn("M8 1.6v2.2M11.6 1.6v2.2",1.8)),fuel:it('<path fill-rule="evenodd" d="M4 3.5A1.5 1.5 0 0 1 5.5 2h8A1.5 1.5 0 0 1 15 3.5V20h1V22H3V20h1zM6.2 4.6v5h6.6v-5z"/>'+sn("M15 8.5h2.4l2.1 2.1v7.6a1.3 1.3 0 0 1-2.6 0v-4h-1.9",2)),parking:it('<path fill-rule="evenodd" d="M4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15A2.5 2.5 0 0 1 4.5 2zM8.2 6v12h2.8v-3.8h2.4a4.1 4.1 0 0 0 0-8.2zM11 8.5h2.2a1.6 1.6 0 0 1 0 3.2H11z"/>')},fl={morning:it('<path d="M5.5 17a6.5 6.5 0 0 1 13 0z"/><path d="M2 18.4h20v2.2H2z"/>'+sn(hl(12,17,8.8,11,5,Math.PI*1.08,Math.PI*1.92),2)),day:it('<circle cx="12" cy="12" r="5"/>'+sn(hl(12,12,7.6,10.4,8),2.2)),golden:it('<circle cx="9.5" cy="9" r="4.4"/>'+sn(hl(9.5,9,6.4,8.6,6,Math.PI*.75,Math.PI*2),2)+'<path d="M8.5 21a3.8 3.8 0 0 1 0-7.6 5 5 0 0 1 9.5-1.1A4.4 4.4 0 0 1 18 21z"/>'),sunset:it('<path d="M4.5 13.6a7.5 7.5 0 0 1 15 0z"/><path d="M2 15.2h20v2H2zM5 18.6h14v1.9H5zM8.5 21.6h7V23h-7z"/>'),night:it(`<path d="M14.6 2.6a9.4 9.4 0 1 0 6.8 13.6A7.6 7.6 0 0 1 14.6 2.6z"/><path d="${xu(3.3,.42,19,5.5)}"/>`)},ad="0.18 · andon",Er=(n,e,t="panel-title")=>`<div class="${t}"><span class="jp">${n}</span><span class="pt-en">${e}</span></div>`,wr=n=>`<span class="sw${n?" on":""}"><i></i><em>${n?"SIM":"NÃO"}</em></span>`,dl=(n,e="")=>`<span class="hanko${e?` ${e}`:""}">${n}</span>`,xv='<svg viewBox="0 0 40 22" width="34" height="19"><rect x="1" y="3" width="25" height="13" rx="1.5" fill="#d9dee5" stroke="#15161a" stroke-width="1.6"/><rect x="4" y="5.5" width="19" height="8" fill="#c8202a"/><circle cx="13.5" cy="9.5" r="3" fill="#ffd23f"/><path d="M26 6h7l5 5v5H26z" fill="#f4f3ee" stroke="#15161a" stroke-width="1.6"/><path d="M29 8h3.5l3 3H29z" fill="#3d6f86"/><circle cx="8" cy="17.5" r="3" fill="#15161a"/><circle cx="20" cy="17.5" r="3" fill="#15161a"/><circle cx="33" cy="17.5" r="3" fill="#15161a"/><g fill="#ffd23f"><circle cx="4" cy="2" r="1"/><circle cx="9" cy="2" r="1"/><circle cx="14" cy="2" r="1"/><circle cx="19" cy="2" r="1"/><circle cx="24" cy="2" r="1"/></g></svg>',Kr=120,gu=-135,bu=270;function gv(){const n=[];for(let e=0;e<=Kr;e+=5){const t=(-225+e/Kr*bu)*Math.PI/180,i=e%20===0,s=i?38:42,a=e>=100?"#ff4a3d":"#f4efe0";n.push(`<line x1="${60+Math.cos(t)*s}" y1="${60+Math.sin(t)*s}" x2="${60+Math.cos(t)*47}" y2="${60+Math.sin(t)*47}" stroke="${a}" stroke-width="${i?2.6:1.2}"/>`),i&&n.push(`<text x="${60+Math.cos(t)*29}" y="${60+Math.sin(t)*29+3.5}" fill="${a}" font-size="10" text-anchor="middle">${e}</text>`)}return`<svg viewBox="0 0 120 120">
    <defs>
      <linearGradient id="chr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#9aa3ad"/><stop offset=".55" stop-color="#5d6670"/><stop offset="1" stop-color="#e9edf1"/></linearGradient>
      <radialGradient id="face" cx=".5" cy=".4" r=".65"><stop offset="0" stop-color="#2a2730"/><stop offset="1" stop-color="#0c0b0f"/></radialGradient>
    </defs>
    <circle cx="60" cy="60" r="58" fill="url(#chr)" stroke="#15161a" stroke-width="3"/>
    <circle cx="60" cy="60" r="51" fill="url(#face)"/>
    <path d="M ${60+Math.cos(15*Math.PI/180)*47} ${60+Math.sin(15*Math.PI/180)*47} A 47 47 0 0 0 ${60+Math.cos(-15*Math.PI/180)*47} ${60+Math.sin(-15*Math.PI/180)*47}" stroke="#c8202a" stroke-width="5" fill="none" opacity=".55"/>
    ${n.join("")}
    <text x="60" y="44" fill="#f2c94c" font-size="8" text-anchor="middle" class="jp">速度</text>
    <g class="needle" transform="rotate(${gu} 60 60)"><path d="M58.4 62 L60 14 L61.6 62 Z" fill="#ff3b2e" stroke="#7a0d0d" stroke-width=".6"/></g>
    <circle cx="60" cy="60" r="7" fill="url(#chr)" stroke="#15161a" stroke-width="1.5"/>
    <rect x="38" y="76" width="44" height="20" rx="4" fill="#120f0a" stroke="#f2c94c" stroke-width="1"/>
    <text x="60" y="91.5" fill="#ffcf4a" font-size="15" text-anchor="middle" class="num">0</text>
    <text x="60" y="106" fill="#f4efe0" font-size="7" text-anchor="middle">km/h</text>
  </svg>`}const vs=[{id:"chase",label:"ATRÁS"},{id:"far",label:"LONGE"},{id:"aerial",label:"AÉREA"},{id:"side",label:"LATERAL"},{id:"front",label:"FRENTE"},{id:"orbit",label:"CINEMA"},{id:"cab",label:"PARA-CHOQUE"}];function bv(){try{const n=Number(localStorage.getItem("dekotora-cam"));return Number.isInteger(n)&&n>=0&&n<vs.length?n:0}catch{return 0}}const la=[19.5,25,30.5],_v=3.2,vv=7,Mv=.6,rd=.55,ca=11.2,yv=2.5,Sv=8,Tv=120,Ev=7,ul=600,pl="dekotora-wallet",ml="dekotora-stage",od=24;function gt(n,e,t,i=""){const s=document.createElement(n);return s.className=e,i&&(s.innerHTML=i),t.appendChild(s),s}const Ot=n=>`¥${Math.round(n).toLocaleString("pt-BR")}`,wv=new Un({map:Yi,size:1.1,color:16722458,transparent:!0,depthWrite:!1,blending:In});function ld(n){n.traverse(e=>{const t=e;if(t.isInstancedMesh){t.dispose();return}const i=e;if(i.isMesh||e.isPoints||e.isLineSegments){i.geometry.dispose();const s=Array.isArray(i.material)?i.material:[i.material];for(const a of s){const r=a;r.map instanceof Nc&&!r.map.userData.shared&&r.map.dispose()}}})}const Ms=class Ms{constructor(e){te(this,"root");te(this,"renderer");te(this,"scene",new Ra);te(this,"camera",new qt(70,9/16,.5,2200));te(this,"sun");te(this,"sunOffset",new D(-.5,1,.42).normalize().multiplyScalar(140));te(this,"hemi");te(this,"headlight");te(this,"stageIdx",0);te(this,"mode","career");te(this,"free",K_());te(this,"loadedKey","");te(this,"screenId","");te(this,"screenToken",0);te(this,"maxStreak",0);te(this,"tripTime",0);te(this,"stage",hn[0]);te(this,"palette",_s.day);te(this,"unlocked",$_());te(this,"best",Y_());te(this,"track");te(this,"chunks",[]);te(this,"sky",null);te(this,"envTex",null);te(this,"truck");te(this,"garage",qb());te(this,"shopSlot","cab");te(this,"trying",null);te(this,"cars",[]);te(this,"trains",[]);te(this,"hudEl");te(this,"paused",!1);te(this,"retro",new H_);te(this,"retroOn",W_());te(this,"toggleRetro",()=>{});te(this,"toggleMute",()=>{});te(this,"sfx",new k_);te(this,"rand",Math.random);te(this,"state","title");te(this,"s",40);te(this,"lane",1);te(this,"lat",Lt[1]);te(this,"laneFrom",Lt[1]);te(this,"laneT",1);te(this,"bounce",0);te(this,"bumpDir",1);te(this,"latVel",0);te(this,"phase","depart");te(this,"gear",1);te(this,"speed",0);te(this,"earnedOvertakes",0);te(this,"overtakes",0);te(this,"streak",0);te(this,"streakTimer",0);te(this,"bumps",0);te(this,"wallet",0);te(this,"shake",0);te(this,"braking",0);te(this,"time",0);te(this,"camLat",Lt[1]);te(this,"camMode",bv());te(this,"camPrev",0);te(this,"camBlend",1);te(this,"camPose",{pos:new D,look:new D,fov:60});te(this,"camPose2",{pos:new D,look:new D,fov:60});te(this,"touch",null);te(this,"hud");te(this,"v1",new D);te(this,"v2",new D);te(this,"needle");te(this,"routeFill");te(this,"shopAngle",.4);te(this,"shopSlide","");te(this,"shopFlash",!1);te(this,"shopSwipe",null);te(this,"shopDist",0);te(this,"shopLook",new D);te(this,"workshop",null);te(this,"preShopFov",0);te(this,"songTimer",0);te(this,"lastHud","");this.root=e,st.enabled=!1,this.renderer=new U2({antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Kt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gc,this.renderer.domElement.className="game-canvas",e.appendChild(this.renderer.domElement),this.scene.background=new xe,this.scene.fog=new to(16777215,90,480),this.hemi=new Od(14084351,6978124,1.55),this.scene.add(this.hemi),this.headlight=new Bc(16773848,140,110,.38,.5,1),this.scene.add(this.headlight,this.headlight.target),this.sun=new Bd(16773330,2.9),this.sun.castShadow=!0;const t=this.sun.shadow.camera;t.left=-60,t.right=60,t.top=60,t.bottom=-60,t.near=10,t.far=320,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.scene.add(this.sun,this.sun.target),this.setTruck(this.garage.look);try{this.stageIdx=Math.min(this.unlocked-1,Math.max(0,Number(localStorage.getItem(ml))||0))}catch{this.stageIdx=0}this.loadStage(hn[this.stageIdx],`c${this.stageIdx}`);for(let a=0;a<od;a++)this.cars.push(this.spawnCar(null));this.trains=[zf("bullet",1,1),zf("local",-1,0)],this.trains[0].wait=4,this.trains[1].wait=12;for(const a of this.trains)for(const r of a.cars)this.scene.add(r);this.placeInitialTraffic();try{this.wallet=Number(localStorage.getItem(pl))||0}catch{this.wallet=0}this.sfx.init(),this.sfx.onTrack=a=>this.showSong(a),this.buildHud(),this.bindInput(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.showPress(),Du(()=>this.renderInstall());let i=performance.now();const s=a=>{const r=Math.min(.1,(a-i)/1e3);i=a;let o=r;for(;o>0;){const l=Math.min(o,.03333333333333333);this.update(l),o-=l}this.render(r),requestAnimationFrame(s)};requestAnimationFrame(s)}makeEnvironment(e){const t=new Ra,i=new Ps(10,32,16),s=i.getAttribute("position"),a=new Float32Array(s.count*3),r=new xe(e.env[0]),o=new xe(e.env[1]),l=new xe(e.env[2]),c=new xe;for(let u=0;u<s.count;u++){const g=s.getY(u)/10;g>0?c.copy(o).lerp(r,Math.min(1,g*1.6)):c.copy(o).lerp(l,Math.min(1,-g*2.5)),a.set([c.r,c.g,c.b],u*3)}i.setAttribute("color",new St(a,3)),t.add(new Oe(i,new Vt({vertexColors:!0,side:Bt})));const h=new Oe(new Ps(e.night?.5:1.2,12,8),new Vt({color:e.night?10135752:16777215}));h.position.set(-4.5,7,3.5),t.add(h);const f=new Gr(this.renderer),d=f.fromScene(t,.02).texture;return f.dispose(),d}loadStage(e,t){var a;this.loadedKey=t,this.stage=e,this.palette=_s[this.stage.time];const i=this.palette;for(const r of this.chunks)this.scene.remove(r.group),ld(r.group);this.sky&&(this.scene.remove(this.sky),ld(this.sky)),this.track=new rv(this.stage),this.chunks=this.track.buildChunks();for(const r of this.chunks)this.scene.add(r.group);this.sky=Eb(i,this.stage.time==="day"||this.stage.time==="morning"?.9:.35),this.scene.add(this.sky),this.scene.background.setHex(i.haze);const s=this.scene.fog;s.color.setHex(i.haze),s.near=i.fogNear,s.far=i.fogFar,this.hemi.color.setHex(i.hemiSky),this.hemi.groundColor.setHex(i.hemiGround),this.hemi.intensity=i.hemi,this.sun.color.setHex(i.sun),this.sun.intensity=i.sunPower,this.sunOffset.set(i.sunDir[0],Math.max(.55,i.sunDir[1]),i.sunDir[2]).normalize().multiplyScalar(140),this.headlight.visible=i.night,(a=this.envTex)==null||a.dispose(),this.envTex=this.makeEnvironment(i),il(this.envTex);for(const r of this.cars)r.tail.visible=i.night;this.s=ni,this.lat=this.camLat=$i,this.phase="depart"}resize(){const e=this.root.clientWidth||window.innerWidth,t=this.root.clientHeight||window.innerHeight,i=Math.min(window.devicePixelRatio||1,Math.max(.3,440/Math.min(e,t)));this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.retro.setSize(e,t),this.camera.aspect=e/t,this.camera.fov=e/t<1?72:54,this.camera.updateProjectionMatrix()}buildHud(){const e=gt("div","hud",this.root);this.hudEl=e;const t=gt("div","hud-top",e),i=gt("div","plate fare",t);gt("span","plate-tag",i,"運賃");const s=gt("div","score",i,"¥0"),a=document.createElement("div"),r=gt("div","hud-route",t),o=gt("div","ends",r),l=gt("span","from",o),c=gt("span","to",o),h=gt("div","bar",r),f=gt("div","fill",h),d=gt("div","marker",h);d.innerHTML=xv;const u=gt("button","pause-btn",t);u.setAttribute("aria-label","Pausa"),u.innerHTML="<i></i><i></i>",u.addEventListener("pointerdown",G=>{G.stopPropagation(),this.pause()});const g=gt("div","hud-radio",e);g.addEventListener("pointerdown",G=>{G.stopPropagation(),this.sfx.unlock(),this.sfx.nextTrack()});const b=gt("div","hud-streak",e),x=gt("div","hud-bottom",e),m=gt("div","gauge",x);m.innerHTML=gv();const v=gt("div","gear-row",m),y=[0,1,2].map(G=>gt("span","gear",v,String(G+1))),A=m.querySelector(".needle"),T=m.querySelector(".num"),E=gt("div","hud-km",x),C=gt("div","hud-btns",x),I=gt("button","round-btn cam",C);I.innerHTML=`${Ne.camera}<span>CÂMERA</span>`,I.addEventListener("pointerdown",G=>{G.stopPropagation(),this.cycleCamera()});const S=gt("button","round-btn horn",C);S.innerHTML=`${Ne.horn}<span>BUZINA</span>`,S.addEventListener("pointerdown",G=>{G.stopPropagation(),this.sfx.horn()}),this.needle=A,this.routeFill=f;const M=gt("div","popups",e);this.toggleMute=()=>{this.sfx.unlock(),this.sfx.setMuted(!this.sfx.muted)},this.toggleRetro=()=>{this.retroOn=!this.retroOn,X_(this.retroOn)};const P=gt("div","overlay",this.root),k=gt("div","overlay-body",P);this.hud={money:s,wallet:a,gears:y,streak:b,speed:T,km:E,marker:d,from:l,to:c,radio:g,popups:M,overlay:P,overlayBody:k}}bindInput(){const e=this.root;e.addEventListener("pointerdown",t=>{if(this.state==="title"&&this.screenId==="press"){this.sfx.unlock(),this.showMain();return}this.screenId==="shop"&&(this.shopSwipe={x:t.clientX,y:t.clientY,id:t.pointerId}),!(this.state!=="play"||this.paused)&&(this.touch={x:t.clientX,y:t.clientY,id:t.pointerId})}),e.addEventListener("pointerup",t=>{var o,l;const i=this.shopSwipe;if(this.shopSwipe=null,i&&i.id===t.pointerId&&this.screenId==="shop"){const c=t.clientX-i.x;Math.abs(c)>40&&Math.abs(c)>Math.abs(t.clientY-i.y)*1.3&&((l=(o=this.shopActions())[c<0?"s-next":"s-prev"])==null||l.call(o));return}const s=this.touch;if(this.touch=null,!s||s.id!==t.pointerId||this.state!=="play"||this.paused)return;const a=t.clientX-s.x,r=t.clientY-s.y;Math.abs(r)>40&&Math.abs(r)>Math.abs(a)*1.3?this.shiftGear(r<0?1:-1):Math.abs(a)>30?this.changeLane(a>0?1:-1):this.changeLane(t.clientX<e.clientWidth/2?-1:1)}),e.addEventListener("pointercancel",()=>this.touch=null),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="play"&&this.pause()}),window.addEventListener("keydown",t=>{if(!t.repeat){if((t.key==="f"||t.key==="F")&&this.toggleRetro(),this.state==="play"&&(t.key==="Escape"||t.key==="p"||t.key==="P")){this.paused?this.resume():this.pause();return}if(!this.paused){if(this.state!=="play"){this.screenId==="press"&&(t.key===" "||t.key==="Enter")?this.showMain():this.screenId==="shop"&&t.key!=="Escape"&&t.key!=="Backspace"?this.shopKey(t.key):(t.key==="Escape"||t.key==="Backspace")&&(this.screenId==="howto"?this.showOptions():this.screenId==="shop"?this.leaveShop():["career","free","options"].includes(this.screenId)?this.showMain():this.screenId==="main"&&this.showPress());return}(t.key==="ArrowLeft"||t.key==="a")&&this.changeLane(-1),(t.key==="ArrowRight"||t.key==="d")&&this.changeLane(1),(t.key==="ArrowUp"||t.key==="w")&&this.shiftGear(1),(t.key==="ArrowDown"||t.key==="s")&&this.shiftGear(-1),(t.key==="h"||t.key==="H")&&this.sfx.horn(),(t.key==="r"||t.key==="R")&&this.sfx.nextTrack(),(t.key==="c"||t.key==="C")&&this.cycleCamera()}}})}screen(e,t,i,s={},a=!0){const r=this.hud.overlayBody,o=this.hud.overlay,l=++this.screenToken,c=o.classList.contains("show")&&!o.classList.contains("closing")&&r.childElementCount>0,h=()=>{l===this.screenToken&&(this.screenId=e,o.className=`overlay show ${t}`,r.classList.remove("leaving","entering"),r.innerHTML=i,this.menuButtons(s),a&&(r.offsetWidth,r.classList.add("entering")),this.renderInstall())};c&&a?(r.classList.add("leaving"),setTimeout(h,170)):h()}menuButtons(e){this.hud.overlayBody.querySelectorAll("[data-a]").forEach(t=>{t.addEventListener("pointerdown",i=>i.stopPropagation()),t.addEventListener("click",()=>{var i;this.hud.overlayBody.classList.contains("leaving")||(this.sfx.unlock(),this.sfx.click(),(i=e[t.dataset.a])==null||i.call(e))})})}toMenus(){this.state="title",this.sfx.menuMusic(),this.hudEl.classList.add("hidden")}showPress(){this.toMenus(),this.screen("press","title press",`<div class="press-logo">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
        <div class="subtitle">ROTA LENDÁRIA</div>
      </div>
      <div class="press-foot">
        <div class="cta"><span>TOQUE PARA COMEÇAR</span></div>
        <div class="install-slot"></div>
        <div class="version">v${ad}</div>
      </div>`)}showMain(){this.toMenus();const e=this.best.filter(i=>i>0).length,t=hn[this.stageIdx];this.screen("main","title main",`<div class="title-top">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
      </div>
      <div class="title-menu">
        <button class="menu-btn mode career" data-a="career">
          <span class="mb-icon">${Ne.truck}</span>
          <span class="mb-text"><span class="mb-main">CARREIRA</span>
          <span class="mb-sub">${e?`${e} de ${hn.length} etapas · ${t.from[1]} → ${t.to[1]}`:`Tóquio → Osaka em ${hn.length} etapas`}</span></span>
          <span class="mb-jp">経歴</span>
        </button>
        <button class="menu-btn mode free" data-a="free">
          <span class="mb-icon">${Ne.wheel}</span>
          <span class="mb-text"><span class="mb-main">MODO LIVRE</span>
          <span class="mb-sub">Escolha paisagem, horário e trânsito</span></span>
          <span class="mb-jp">自由</span>
        </button>
        <button class="menu-btn mode shop" data-a="shop">
          <span class="mb-icon">${Ne.wrench}</span>
          <span class="mb-text"><span class="mb-main">OFICINA</span>
          <span class="mb-sub">Enfeite o caminhão · estilo +${_r(this.garage.look)}% no frete</span></span>
          <span class="mb-jp">整備</span>
        </button>
        <button class="menu-btn opt-btn" data-a="opt">${Ne.gear}<span class="mb-main">OPÇÕES</span></button>
        <div class="title-foot">
          <span class="wallet-chip">${Ne.yen} ${Ot(this.wallet)}</span>
          <span class="version">v${ad}</span>
        </div>
      </div>`,{career:()=>this.showCareer(),free:()=>this.showFree(),shop:()=>this.showShop(),opt:()=>this.showOptions()})}showCareer(){this.toMenus();const e=hn[this.stageIdx],t=this.unlocked===1&&!(this.best[0]>0),i=hn.map((a,r)=>{const o=_s[a.time],l=r>=this.unlocked,c=(this.best[r]??0)>0;return`<button class="stage-card t-${o.id}${l?" locked":""}${r===this.stageIdx?" current":""}" data-a="s${r}">
        <span class="st-num"><b>${r+1}</b></span>
        <span class="st-body">
          <span class="st-route"><span class="jp">${a.from[0]}</span> → <span class="jp">${a.to[0]}</span></span>
          <span class="st-names">${a.from[1]} → ${a.to[1]} · ${a.km} km</span>
          <span class="st-title">${a.title}</span>
          <span class="st-meta">${fl[o.id]} ${o.label} · frete ${Ot(a.pay)}${c?` · recorde ${Ot(this.best[r])}`:""}</span>
        </span>
        <span class="st-state">${l?Ne.lock:c?dl("済"):`<span class="st-go">${Ne.play}</span>`}</span>
      </button>`}).join(""),s={go:()=>this.playCareer(this.stageIdx),back:()=>this.showMain()};hn.forEach((a,r)=>{s[`s${r}`]=()=>r<this.unlocked?this.playCareer(r):this.popup("TERMINE A ETAPA ANTERIOR","crash")}),this.screen("career","title map",`<div class="map-head">
        ${Er("経歴","CARREIRA","map-title")}
        <div class="map-sub">Tóquio → Osaka · carteira ${Ot(this.wallet)}</div>
      </div>
      <button class="menu-btn primary" data-a="go">
        <span class="mb-main">${Ne.play} ${t?"COMEÇAR":"CONTINUAR"}</span>
        <span class="mb-sub">Etapa ${this.stageIdx+1} · ${e.from[1]} → ${e.to[1]}</span>
      </button>
      <div class="stage-list">${i}</div>
      <button class="menu-btn back" data-a="back"><span class="mb-main">${Ne.back} VOLTAR</span></button>`,s),setTimeout(()=>{var a;return(a=this.hud.overlayBody.querySelector(`.stage-card[data-a="s${this.stageIdx}"]`))==null?void 0:a.scrollIntoView({block:"nearest"})},200)}showFree(e=!0){this.toMenus();const t=this.free,i=_s[qr[t.time]],s=(r,o,l)=>`<button class="opt-row cyc" data-a="${r}"><span class="or-label">${o}</span><b><i>${Ne.chevL}</i> ${l} <i>${Ne.chevR}</i></b></button>`,a=(r,o)=>()=>{t[r]=(t[r]+1)%o,Z_(t),this.showFree(!1)};this.screen("free","title sub",`<div class="panel wide">
        ${Er("自由","MODO LIVRE")}
        <div class="panel-sub">Sem frete nem pressa: só a estrada. Toque para trocar.</div>
        ${s("land","Paisagem",Xi[t.land].label)}
        ${s("time","Horário",`${fl[i.id]} ${i.label}`)}
        ${s("season","Estação",ba[t.season].label)}
        ${s("traffic","Trânsito",Yr[t.traffic].label)}
        ${s("length","Distância",`${jr[t.length]/1e3} km`)}
        <button class="menu-btn primary" data-a="go"><span class="mb-main">${Ne.play} PARTIR</span></button>
        <button class="menu-btn back" data-a="back"><span class="mb-main">${Ne.back} VOLTAR</span></button>
      </div>`,{land:a("land",Xi.length),time:a("time",qr.length),season:a("season",ba.length),traffic:a("traffic",Yr.length),length:a("length",jr.length),go:()=>this.playFree(),back:()=>this.showMain()},e)}shopFit(){return this.trying??this.garage.look[this.shopSlot]}showShop(e=!0){const t=Wr[this.shopSlot];this.screenId!=="shop"&&(this.preShopFov=this.camera.fov,this.shopAngle=Ms.SHOP_VIEW[this.shopSlot].a+.9,this.shopDist=0,this.shopLook.set(0,0,0)),this.workshop??(this.workshop=new Xc),il(this.workshop.environment(this.renderer)),this.toMenus();const i=vi.find(T=>T.id===t.area),s=vi.indexOf(i),a=br(t.area),r=a.indexOf(t),o=this.garage.look[this.shopSlot],l=this.shopFit(),c=La(this.shopSlot,l.s),h=t.shapes.indexOf(c),f=this.garage.owned.includes(c.id),d=_r(this.garage.look),u=Ns[t.palette],g=f?o.s===l.s?'<span class="sh-tag on">INSTALADO</span>':`<span class="sh-tag">${Ne.check} SEU</span>`:`<span class="sh-price${c.price>this.wallet?" dear":""}">${Ot(c.price)}</span>`,b=t.palette==="none"?"":`<div class="shop-colours">
            <span class="sc-label">COR <b>${eu(this.shopSlot,l.c).name}</b></span>
            <div class="sc-row">${u.map(T=>{const E=T.hues?`linear-gradient(135deg, ${T.hues.join(", ")})`:T.s1?`linear-gradient(180deg, ${T.hex} 55%, ${T.s1} 55%)`:T.hex;return`<button class="sc${T.id===l.c?" on":""}" data-a="c-${T.id}" style="background:${E}" aria-label="${T.name}"></button>`}).join("")}</div>
          </div>`,x=o.s===l.s&&o.c===l.c;let m;x?m='<button class="big-btn alt" data-a="act" disabled>INSTALADO NO CAMINHÃO</button>':f?m='<button class="big-btn" data-a="act">INSTALAR</button>':c.price<=this.wallet?m=`<button class="big-btn buy" data-a="act">COMPRAR E INSTALAR · ${Ot(c.price)}</button>`:m=`<button class="big-btn alt" data-a="act" disabled>FALTAM ${Ot(c.price-this.wallet)}</button>`;const v=(T,E)=>`<span class="ns-dots">${Array.from({length:T},(C,I)=>`<i class="${I===E?"on":""}"></i>`).join("")}</span>`,y=(T,E,C,I)=>`<div class="nav-strip ${T}"><button class="chev" data-a="${E}" aria-label="anterior">${Ne.chevL}</button><div class="ns-mid">${I}</div><button class="chev" data-a="${C}" aria-label="próximo">${Ne.chevR}</button></div>`,A=this.shopSlide;this.shopSlide="",this.screen("shop","title sub shop",`<div class="shop-top">
        <button class="shop-back" data-a="back" aria-label="voltar">${Ne.back}</button>
        <div class="shop-title"><span class="jp">整備工場</span>OFICINA</div>
        <div class="shop-chips">
          <span class="wallet-chip">${Ne.yen} ${Ot(this.wallet)}</span>
          <span class="style-chip${this.shopFlash?" flash":""}">${Ne.star} ESTILO +${d}%<i style="width:${d/Yb*100}%"></i></span>
        </div>
      </div>
      <div class="shop-panel">
        ${y("area","a-prev","a-next",`<span class="jp">${i.jp}</span><b>${i.label.toUpperCase()}</b>${v(vi.length,s)}`)}
        ${y("part","p-prev","p-next",`<b>${t.label}</b><span class="ns-n">${r+1}/${a.length}</span>`)}
        <div class="shape-card${A?` slide-${A}`:""}">
          <button class="chev big" data-a="s-prev" aria-label="formato anterior">${Ne.chevL}</button>
          <div class="sh-mid">
            <div class="sh-name">${c.name}</div>
            <div class="sh-meta">${g}<span class="sh-style">${c.style?`estilo +${c.style}%`:"de fábrica"}</span></div>
            <div class="sh-desc">${c.desc}</div>
            <div class="sh-pos"><i style="width:${(h+1)/t.shapes.length*100}%"></i></div>
            <div class="sh-n">${h+1} / ${t.shapes.length}</div>
          </div>
          <button class="chev big" data-a="s-next" aria-label="próximo formato">${Ne.chevR}</button>
        </div>
        ${b}
        ${m}
      </div>`,this.shopActions(),e),this.shopFlash=!1,setTimeout(()=>{const T=this.hud.overlayBody.querySelector(".sc-row"),E=T==null?void 0:T.querySelector(".sc.on");T&&E&&(T.scrollLeft=E.offsetLeft-T.offsetLeft-T.clientWidth/2+E.offsetWidth/2)},e?200:0)}shopActions(){const e=Wr[this.shopSlot],t=vi.findIndex(l=>l.id===e.area),i=br(e.area),s=(l,c,h)=>(c+h+l)%l,a=l=>{var c;this.tryFit(null),this.shopSlot=l,this.sfx.click(),(c=navigator.vibrate)==null||c.call(navigator,6),this.showShop(!1)},r=l=>{var d;const c=this.shopFit(),h=e.shapes.findIndex(u=>u.key===c.s),f=e.shapes[s(e.shapes.length,h,l)];this.shopSlide=l>0?"r":"l",this.tryFit({s:f.key,c:c.c}),this.sfx.click(),(d=navigator.vibrate)==null||d.call(navigator,6),this.showShop(!1)},o={back:()=>this.leaveShop(),act:()=>this.shopAct(),"a-prev":()=>a(br(vi[s(vi.length,t,-1)].id)[0].id),"a-next":()=>a(br(vi[s(vi.length,t,1)].id)[0].id),"p-prev":()=>a(i[s(i.length,i.indexOf(e),-1)].id),"p-next":()=>a(i[s(i.length,i.indexOf(e),1)].id),"s-prev":()=>r(-1),"s-next":()=>r(1)};for(const l of Ns[e.palette])o[`c-${l.id}`]=()=>{this.tryFit({s:this.shopFit().s,c:l.id}),this.showShop(!1)};return o}shopKey(e){var s,a;const i={ArrowLeft:"s-prev",ArrowRight:"s-next",ArrowUp:"p-prev",ArrowDown:"p-next",Enter:"act",q:"a-prev",e:"a-next"}[e];i&&((a=(s=this.shopActions())[i])==null||a.call(s))}tryFit(e){const t=this.garage.look[this.shopSlot];if(e&&e.s===t.s&&e.c===t.c&&(e=null),e===this.trying||e&&this.trying&&e.s===this.trying.s&&e.c===this.trying.c)return;this.trying=e;const i=$r(this.garage.look);e&&(i[this.shopSlot]={...e}),this.setTruck(i)}shopAct(){var i;const e=this.trying;if(!e)return;const t=La(this.shopSlot,e.s);if(!this.garage.owned.includes(t.id)){if(t.price>this.wallet)return;this.wallet-=t.price;try{localStorage.setItem(pl,String(this.wallet))}catch{}this.garage.owned.push(t.id)}this.sfx.horn(),this.garage.look[this.shopSlot]={...e},nu(this.garage),this.trying=null,this.shopFlash=!0,this.showShop(!1),(i=navigator.vibrate)==null||i.call(navigator,[20,40,20])}leaveShop(){this.tryFit(null),this.envTex&&il(this.envTex),this.preShopFov&&(this.camera.fov=this.preShopFov,this.camera.updateProjectionMatrix()),this.showMain()}showOptions(e=!0){this.screen("options","title sub",`<div class="panel">
        ${Er("設定","OPÇÕES")}
        <button class="opt-row" data-a="sound"><span class="or-ico">${this.sfx.muted?Ne.soundOff:Ne.soundOn}</span><span class="or-label">Som e música</span>${wr(!this.sfx.muted)}</button>
        <button class="opt-row" data-a="retro"><span class="or-ico">${Ne.tv}</span><span class="or-label">Filtro PS1 <small>imagem de TV antiga</small></span>${wr(this.retroOn)}</button>
        <button class="opt-row" data-a="howto"><span class="or-ico">${Ne.help}</span><span class="or-label">Como jogar</span><span class="or-go">${Ne.chevR}</span></button>
        <div class="install-slot"></div>
        <button class="menu-btn back" data-a="back"><span class="mb-main">${Ne.back} VOLTAR</span></button>
      </div>`,{sound:()=>{this.toggleMute(),this.showOptions(!1)},retro:()=>{this.toggleRetro(),this.showOptions(!1)},howto:()=>this.showHowTo(),back:()=>this.showMain()},e)}showHowTo(){this.screen("howto","title sub",`<div class="panel">
        ${Er("遊び方","COMO JOGAR")}
        <ul class="howto">
          <li>${Ne.lanes}<span><b>Toque</b> à esquerda ou à direita da tela (ou deslize) para trocar de faixa</span></li>
          <li>${Ne.gears}<span><b>Deslize</b> para cima ou para baixo para mudar a marcha</span></li>
          <li>${Ne.truck}<span>O caminhão segue a faixa e freia sozinho atrás dos carros</span></li>
          <li>${Ne.cargo}<span><b>Carreira:</b> entregue a carga de cada etapa; ultrapassagens seguidas rendem um extra e raspar em outro carro custa a lataria</span></li>
          <li>${Ne.wheel}<span><b>Modo livre:</b> monte a viagem que quiser e só aproveite a estrada</span></li>
          <li>${Ne.pause}<span>O botão de pausa, no canto de cima, abre som, filtro, reiniciar e menu</span></li>
          <li>${Ne.gear}<span>No teclado: setas, C (câmera), H (buzina), R (rádio), F (filtro), Esc ou P (pausa)</span></li>
        </ul>
        <button class="menu-btn back" data-a="back"><span class="mb-main">${Ne.back} VOLTAR</span></button>
      </div>`,{back:()=>this.showOptions()})}renderInstall(){const e=this.hud.overlayBody.querySelector(".install-slot");if(e)if(Cu())e.innerHTML="";else if(Iu()){e.innerHTML=`<button class="install-btn">${Ne.install} INSTALAR O JOGO</button>`;const t=e.querySelector("button");t.addEventListener("pointerdown",i=>i.stopPropagation()),t.addEventListener("click",()=>void Lu())}else Pu()?e.innerHTML='<div class="install-hint">Para instalar no iPhone: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b></div>':e.innerHTML=""}playCareer(e){this.mode="career",this.stageIdx=e;try{localStorage.setItem(ml,String(e))}catch{}const t=hn[e];this.drive(`c${e}`,t,`<span class="shield"><b>${e+1}</b></span> ETAPA ${e+1}`,t.title,`<span class="jp">${t.from[0]}</span> → <span class="jp">${t.to[0]}</span>`,`${Ne.cargo} Carga: ${t.cargo}`)}playFree(){this.mode="free";const e=J_(this.free),t=_s[e.time];this.drive(`f${e.seed}`,e,`${Ne.wheel} MODO LIVRE`,Xi[this.free.land].label,'<span class="jp">自由</span>',`${fl[t.id]} ${t.label} · ${ba[this.free.season].label} · ${e.km} km`)}drive(e,t,i,s,a,r){this.state="loading",this.screen("intro","intro",`<div class="stage-intro">
        <div class="stripes"><i></i><i></i><i></i></div>
        <div class="st-n">${i}</div>
        <div class="st-r">${a}</div>
        <div class="st-t">${s}</div>
        <div class="st-l">${r}</div>
        <div class="loading-line">CARREGANDO…</div>
      </div>`);const o=performance.now();setTimeout(()=>{e!==this.loadedKey&&this.loadStage(t,e),setTimeout(()=>this.start(),Math.max(250,1700-(performance.now()-o)))},750)}start(){this.state="play",this.sfx.unlock(),this.sfx.startRadio(),this.screenToken++,this.screenId="";const e=this.hud.overlay;e.classList.add("closing"),setTimeout(()=>{this.state==="play"&&(e.className="overlay")},450),this.hudEl.classList.remove("hidden","ended"),this.hudEl.classList.add("intro"),this.hudEl.classList.toggle("free",this.mode==="free"),this.paused=!1,this.hud.from.innerHTML=`<b class="jp">${this.stage.from[0]}</b>${this.stage.from[1]}`,this.hud.to.innerHTML=`${this.stage.to[1]}<b class="jp">${this.stage.to[0]}</b>`,this.s=ni,this.phase="depart",this.lane=3,this.lat=this.laneFrom=this.camLat=$i,this.laneT=1,this.bounce=0,this.gear=1,this.speed=0,this.earnedOvertakes=0,this.overtakes=0,this.streak=0,this.maxStreak=0,this.streakTimer=0,this.bumps=0,this.tripTime=0,this.placeInitialTraffic(),this.paintGears(),this.sfx.startEngine();const t=this.stage;this.mode==="career"?(this.popup(`ETAPA ${this.stageIdx+1} · ${t.from[1]} → ${t.to[1]}`,"gear"),setTimeout(()=>this.state==="play"&&this.popup(`CARGA: ${t.cargo.toUpperCase()}`,"near"),1400)):this.popup(`MODO LIVRE · ${Xi[this.free.land].label.toUpperCase()}`,"gear"),this.tutorial()}tutorial(){try{if(localStorage.getItem("dekotora-tutorial"))return;localStorage.setItem("dekotora-tutorial","1")}catch{return}const e=[`${Ne.lanes} TOQUE À ESQUERDA OU À DIREITA DA TELA PARA TROCAR DE FAIXA`,`${Ne.gears} DESLIZE PARA CIMA OU PARA BAIXO PARA MUDAR A MARCHA`,`${Ne.camera} CÂMERA TROCA O ÂNGULO · BOA VIAGEM!`],t=gt("div","tutorial",this.hudEl);e.forEach((i,s)=>setTimeout(()=>{t.innerHTML=i,t.classList.add("show")},3e3+s*4200)),setTimeout(()=>t.remove(),3e3+e.length*4200)}pause(){this.state!=="play"||this.paused||(this.paused=!0,this.touch=null,this.sfx.pause(!0),this.hudEl.classList.add("paused"),this.showPause(!0))}showPause(e){const t=this.stage,i=Math.max(0,(this.track.trip-this.s)/this.track.trip*t.km);this.screen("pause","pause",`<div class="panel pause-panel sign">
        <div class="sign-head"><span class="jp">休憩</span><span class="sign-en"><b>PAUSA</b><small>ÁREA DE DESCANSO</small></span></div>
        <div class="sign-picto">${Ne.cup}${Ne.fuel}${Ne.parking}</div>
        <div class="sign-dest"><span>${this.mode==="career"?`Etapa ${this.stageIdx+1} · `:""}<span class="jp">${t.to[0]}</span> ${t.to[1]}</span><b>${i.toFixed(1)} km</b></div>
        <button class="menu-btn primary" data-a="resume"><span class="mb-main">${Ne.play} CONTINUAR</span></button>
        <button class="opt-row" data-a="sound"><span class="or-ico">${this.sfx.muted?Ne.soundOff:Ne.soundOn}</span><span class="or-label">Som e música</span>${wr(!this.sfx.muted)}</button>
        <button class="opt-row" data-a="retro"><span class="or-ico">${Ne.tv}</span><span class="or-label">Filtro PS1</span>${wr(this.retroOn)}</button>
        <div class="pause-row">
          <button class="menu-btn" data-a="restart"><span class="mb-main">${Ne.restart} REINICIAR</span></button>
          <button class="menu-btn" data-a="quit"><span class="mb-main">${Ne.torii} MENU</span></button>
        </div>
      </div>`,{resume:()=>this.resume(),sound:()=>{this.toggleMute(),this.showPause(!1)},retro:()=>{this.toggleRetro(),this.showPause(!1)},restart:()=>this.leaveTrip(()=>this.mode==="career"?this.playCareer(this.stageIdx):this.playFree()),quit:()=>this.leaveTrip(()=>this.showMain())},e)}resume(){if(!this.paused)return;this.paused=!1,this.sfx.pause(!1),this.hudEl.classList.remove("paused"),this.screenToken++,this.screenId="";const e=this.hud.overlay;e.classList.add("closing"),setTimeout(()=>{this.state==="play"&&!this.paused&&(e.className="overlay")},300)}leaveTrip(e){this.paused=!1,this.sfx.pause(!1),this.sfx.stopEngine(),this.hudEl.classList.remove("paused"),this.state="over",this.s=ni,this.lat=this.laneFrom=this.camLat=$i,this.speed=0,this.latVel=0,this.phase="depart",e()}freight(){return Math.round(Math.min(1,this.s/this.track.trip)*this.stage.pay)}styleBonus(){return this.mode==="career"?Math.round(this.freight()*_r(this.garage.look)/100):0}earnings(){return Math.max(0,this.freight()+this.styleBonus()+this.earnedOvertakes-this.bumps*ul)}setTruck(e){const t=this.truck,i=C_(e);i.group.traverse(s=>{const a=s;a.isMesh&&!a.material.transparent&&(a.castShadow=!0,a.receiveShadow=!0)}),t&&(i.group.position.copy(t.group.position),i.group.rotation.copy(t.group.rotation),this.scene.remove(t.group),I_(t)),this.truck=i,((t==null?void 0:t.group.parent)??this.scene).add(i.group)}end(){this.state="over",this.touch=null,this.sfx.stopEngine(),this.sfx.menuMusic(),this.hudEl.classList.add("ended"),this.mode==="free"?this.endFree():this.endCareer()}endFree(){const e=this.stage,t=Math.floor(this.tripTime/60),i=Math.floor(this.tripTime%60);this.screen("over","over",`<div class="over-title win">VIAGEM CONCLUÍDA!</div>
      <div class="slip">
      <div class="slip-head"><span class="jp">走行記録</span><b>DIÁRIO DE BORDO</b></div>
      <div class="sub-title">Modo livre · ${Xi[this.free.land].label} · ${e.km} km</div>
      ${dl("無事","big")}
      <div class="stats">
        <div><span>Tempo de viagem</span><b>${t}:${String(i).padStart(2,"0")}</b></div>
        <div><span>Ultrapassagens</span><b>${this.overtakes}</b></div>
        <div><span>Maior sequência</span><b>×${Math.max(1,this.maxStreak)}</b></div>
        <div class="${this.bumps?"neg":""}"><span>Raspadas</span><b>${this.bumps}</b></div>
      </div>
      </div>
      <div class="rec">NO MODO LIVRE O DINHEIRO NÃO VAI PARA A CARTEIRA</div>
      <div class="over-btns">
        <button class="big-btn" data-a="again">${Ne.play} DE NOVO</button>
        <button class="big-btn alt" data-a="setup">${Ne.gear} AJUSTAR</button>
        <button class="big-btn alt" data-a="menu">${Ne.torii} MENU</button>
      </div>`,{again:()=>this.playFree(),setup:()=>this.showFree(),menu:()=>this.showMain()})}endCareer(){const e=this.earnings();this.wallet+=e;try{localStorage.setItem(pl,String(this.wallet))}catch{}const t=this.stageIdx,i=e>(this.best[t]??0);i&&(this.best[t]=e,j_(this.best));const s=t+2>this.unlocked&&t+1<hn.length;s&&(this.unlocked=t+2,q_(this.unlocked));const a=t===hn.length-1,r=this.stage;if(this.screen("over","over",`<div class="over-title win">${a?"ROTA COMPLETA!":"ENTREGA CONCLUÍDA!"}</div>
      <div class="slip">
      <div class="slip-head"><span class="jp">運送伝票</span><b>RECIBO DE ENTREGA</b></div>
      <div class="sub-title">Etapa ${t+1} · ${r.from[1]} → ${r.to[1]} · ${r.km} km</div>
      ${dl(a?"完走":"完了","big")}
      <div class="stats">
        <div><span>Frete (${r.cargo})</span><b>${Ot(this.freight())}</b></div>
        ${this.styleBonus()?`<div><span>Estilo do caminhão (+${_r(this.garage.look)}%)</span><b>+${Ot(this.styleBonus())}</b></div>`:""}
        <div><span>Ultrapassagens (${this.overtakes})</span><b>+${Ot(this.earnedOvertakes)}</b></div>
        ${this.bumps?`<div class="neg"><span>Lataria (${this.bumps})</span><b>−${Ot(this.bumps*ul)}</b></div>`:""}
        <div class="sum"><span>Total da viagem</span><b>${Ot(e)}</b></div>
      </div>
      </div>
      <div class="final">${Ne.yen}${Ot(this.wallet)}</div>
      <div class="rec">NA CARTEIRA${i?" · NOVO RECORDE DA ETAPA":""}</div>
      ${s?`<div class="unlock">ETAPA ${t+2} LIBERADA: ${hn[t+1].title.toUpperCase()}</div>`:""}
      ${a?'<div class="unlock">Você levou a carga de Tóquio a Osaka. Uma lenda do Tōkaidō!</div>':""}
      <div class="over-btns">
        ${a?"":`<button class="big-btn" data-a="next">PRÓXIMA ETAPA ${Ne.next}</button>`}
        <button class="big-btn alt" data-a="again">${Ne.restart} REPETIR</button>
        <button class="big-btn alt" data-a="map">${Ne.route} ETAPAS</button>
      </div>`,{next:()=>this.playCareer(t+1),again:()=>this.playCareer(t),map:()=>this.showCareer()}),!a){this.stageIdx=Math.min(this.unlocked-1,t+1);try{localStorage.setItem(ml,String(this.stageIdx))}catch{}}this.hud.wallet.innerHTML=`<span class="jp">財布</span> CARTEIRA ${Ot(this.wallet)}`}changeLane(e){var s;if(this.phase!=="road"||this.laneT<.65||this.bounce>0)return;const t=this.lane+e;if(t<0||t>=Lt.length)return;const i=this.cars.find(a=>{if(a.s<-9e3)return!1;const r=(ca+a.spec.length)/2+1.2;return Math.abs(a.lat-Lt[t])<2.2&&Math.abs(a.s-this.s)<r});if(i){this.bounce=rd,this.bumpDir=e,this.bumpInto(i,Lt[t]);return}this.laneFrom=this.lat,this.lane=t,this.laneT=0,this.sfx.laneChange(),(s=navigator.vibrate)==null||s.call(navigator,8)}shiftGear(e){var i;const t=Math.max(0,Math.min(la.length-1,this.gear+e));t!==this.gear&&(this.gear=t,this.paintGears(),(i=navigator.vibrate)==null||i.call(navigator,14),this.popup(`MARCHA ${t+1} · ${Math.round(la[t]*3.6)} km/h`,"gear"))}paintGears(){this.hud.gears.forEach((e,t)=>e.classList.toggle("on",t===this.gear))}bumpInto(e,t){var i;this.bumps++,this.streak=0,this.streakTimer=0,this.shake=.35,e.wobble=.6*Math.sign(t-this.lat||1),this.sfx.bump(),(i=navigator.vibrate)==null||i.call(navigator,60),this.popup(`LATARIA −${Ot(ul)}`,"crash")}spawnCar(e){const t=Db(this.rand()),i=t.colors[Math.floor(this.rand()*t.colors.length)];e&&this.scene.remove(e.mesh);const s=Ub(t,i);s.rotation.order="YXZ",s.traverse(l=>{const c=l;c.isMesh&&!c.material.transparent&&(c.castShadow=!0,c.receiveShadow=!0)}),this.scene.add(s);const a=new rt,r=t.length/2-.1;a.setAttribute("position",new Ke([-t.width*.36,.85,r,t.width*.36,.85,r],3));const o=new Xn(a,wv);return o.visible=this.palette.night,s.add(o),{mesh:s,tail:o,spec:t,s:-9999,lat:0,targetLat:0,speed:t.speed[0]+this.rand()*(t.speed[1]-t.speed[0]),behind:!1,laneTimer:4+this.rand()*8,wobble:0}}laneFree(e,t,i,s){return Math.abs(this.lat-e)<2.2&&Math.abs(this.s-t)<i+ca/2||this.laneT<1&&Math.abs(Lt[this.lane]-e)<1&&Math.abs(this.s-t)<i+ca/2?!1:!this.cars.some(a=>a!==s&&a.s>-9e3&&Math.abs(a.targetLat-e)<1&&Math.abs(a.s-t)<i)}placeCar(e,t){for(let i=0;i<6;i++){const s=Lt[Math.floor(this.rand()*Lt.length)];if(this.laneFree(s,t,28,e)){e.s=t,e.lat=e.targetLat=s,e.behind=!1,e.wobble=0;return}}e.s=-9999}placeInitialTraffic(){for(let t=0;t<this.cars.length;t++)this.cars[t]=this.spawnCar(this.cars[t]),this.cars[t].s=-9999;let e=this.s+80;for(const t of this.cars)this.placeCar(t,e),e+=35+this.rand()*30}activeCars(){const[e,t]=this.stage.traffic;return Math.min(od,Math.round(e+(t-e)*Math.min(1,this.s/this.track.trip)))}updateTraffic(e){const t=this.activeCars(),i=this.lat;this.cars.forEach((s,a)=>{const r=s.s-this.s;if(s.s<-9e3||r<-70||r>800){if(a>=t){s.s=-9999,s.mesh.visible=!1;return}const h=this.spawnCar(s);this.cars[a]=h,this.placeCar(h,this.s+280+this.rand()*300);return}s.mesh.visible=!0;let o=s.speed;for(const h of this.cars){if(h===s||h.s<-9e3)continue;const f=h.s-s.s;f>0&&f<22&&Math.abs(h.lat-s.lat)<2.2&&(o=Math.min(o,h.speed*.97))}const l=this.s-s.s;if(l>0&&l<26&&Math.abs(i-s.lat)<2.4&&(o=Math.min(o,this.speed*.96)),s.s+=o*e,s.laneTimer-=e,s.laneTimer<=0){s.laneTimer=5+this.rand()*9;const f=Lt.findIndex(d=>Math.abs(d-s.targetLat)<.5)+(this.rand()<.5?-1:1);f>=0&&f<Lt.length&&this.laneFree(Lt[f],s.s,20,s)&&(s.targetLat=Lt[f])}const c=s.targetLat-s.lat;s.lat+=Math.sign(c)*Math.min(Math.abs(c),1.4*e),s.wobble*=Math.exp(-e*4)})}update(e){if(!this.paused){if(this.time+=e,this.state==="play"){this.tripTime+=e;const t=this.track;this.phase==="depart"?(this.lat=t.departLat(this.s),this.latVel=(t.departLat(this.s+.5)-t.departLat(this.s-.5))*this.speed,this.s>ni+80&&(this.phase="road",this.hudEl.classList.remove("intro"),this.lat=this.laneFrom=Lt[3],this.lane=3,this.laneT=1)):this.phase==="arrive"?this.laneT<1?this.updateLane(e):(this.lat=Math.max(this.lat,t.arriveLat(this.s)),this.latVel=(t.arriveLat(this.s+.5)-t.arriveLat(this.s-.5))*this.speed):(this.updateLane(e),this.s>=t.trip&&(this.phase="arrive",this.lane!==3&&(this.laneFrom=this.lat,this.lane=3,this.laneT=0),this.popup(`CHEGADA · ${this.stage.free?"FIM DA VIAGEM":`${this.stage.to[0]}営業所`}`,"gear")));let i=la[this.gear];if(this.phase==="depart"&&(i=Math.min(i,9)),this.phase==="arrive"){const s=Math.max(0,t.arriveS-this.s);i=Math.min(i,13,Math.sqrt(2*2.2*s))}for(const s of this.cars){if(s.s<-9e3)continue;const a=Math.abs(s.lat-this.lat)<(yv+s.spec.width)/2+.2,r=s.s-this.s-(ca+s.spec.length)/2;a&&r>-2&&r<45&&(i=Math.min(i,Math.max(0,s.speed+(r-Sv)*.55)))}this.braking=Math.max(0,this.braking-e),this.speed<i?this.speed=Math.min(i,this.speed+_v*e):this.speed>i+.3&&(this.speed=Math.max(i,this.speed-vv*e),this.braking=.25),this.s+=this.speed*e,this.streakTimer>0&&(this.streakTimer-=e,this.streakTimer<=0&&(this.streak=0)),this.checkOvertakes(),this.phase==="arrive"&&(this.s>=t.arriveS-.4||this.speed<.25&&this.s>t.arriveS-3)&&(this.speed=0,this.end())}else this.state==="over"&&(this.speed=Math.max(0,this.speed-6*e),this.s+=this.speed*e,this.braking=.2,this.phase!=="arrive"&&this.updateLane(e));this.shake=Math.max(0,this.shake-e*1.6),this.updateTraffic(e),this.updateTrains(e)}}updateTrains(e){const{track:t}=this;for(const i of this.trains){if(!i.active){i.wait-=e;for(const r of i.cars)r.visible=!1;if(i.wait>0)continue;i.active=!0,i.s=i.dir>0?this.s-380:this.s+700}i.s+=i.dir*i.speed*e;const s=i.s-i.dir*i.cars.length*(Ur+.4);if(i.dir>0&&s>this.s+650||i.dir<0&&i.s<this.s-120){i.active=!1,i.wait=8+this.rand()*16;continue}const a=zn+iv[i.track];i.cars.forEach((r,o)=>{const l=i.s-i.dir*(o*(Ur+.4)+Ur/2);if(r.visible=l>5&&l<t.trip+800&&t.viaductOpen(l),!r.visible)return;t.pos(l,a,r.position,Vi+.75);const c=i.dir>0!=!!r.userData.flip;r.rotation.set(Math.atan(t.slopeAt(l))*(c?1:-1),-t.headingAt(l)+(c?Math.PI:0),0)})}}updateLane(e){const t=this.lat;if(this.bounce>0){this.bounce=Math.max(0,this.bounce-e);const i=1-this.bounce/rd;this.lat=Lt[this.lane]+Math.sin(i*Math.PI)*1.1*this.bumpDir}else if(this.laneT<1){this.laneT=Math.min(1,this.laneT+e/Mv);const i=this.laneT*this.laneT*(3-2*this.laneT);this.lat=this.laneFrom+(Lt[this.lane]-this.laneFrom)*i}else this.lat=Lt[this.lane];this.latVel=this.latVel*.75+(this.lat-t)/e*.25}checkOvertakes(){for(const e of this.cars){if(e.s<-9e3)continue;const t=e.s-this.s,i=(ca+e.spec.length)/2;if(!e.behind&&t<-i){e.behind=!0,this.streak=this.streakTimer>0?Math.min(5,this.streak+1):1,this.maxStreak=Math.max(this.maxStreak,this.streak),this.streakTimer=Ev;const s=Tv*this.streak;this.earnedOvertakes+=s,this.overtakes++,this.sfx.overtake(),this.popup(`ULTRAPASSAGEM +${Ot(s)}`,this.streak>1?"close":"near")}else e.behind&&t>i&&(e.behind=!1)}}popup(e,t){const i=gt("div",`popup ${t}`,this.hud.popups,e);setTimeout(()=>i.remove(),1300)}showSong(e){this.hud.radio.innerHTML=`<span class="band">FM 82.5</span><span class="note">${Ne.note}</span><span class="song"><b>${e.title}</b> · ${e.artist}</span><span class="skip">▶▶</span>`,this.hud.radio.classList.add("show"),window.clearTimeout(this.songTimer),this.songTimer=window.setTimeout(()=>this.hud.radio.classList.remove("show"),6e3)}render(e){var d,u;const{track:t,truck:i,camera:s}=this;t.pos(this.s,this.lat,i.group.position),i.group.rotation.order="YXZ";const a=this.phase==="road"?this.latVel*.02:Math.atan2(this.latVel,Math.max(2,this.speed));i.group.rotation.set(Math.atan(t.slopeAt(this.s)),-t.headingAt(this.s)-a,this.latVel*.008);const r=this.retroOn?Math.min(1,240/Math.max(1,this.renderer.domElement.height)):1,o=this.palette.night?1.6:1,l=this.state==="title"&&this.screenId==="shop",c=l?Ms.SHOP_VIEW[this.shopSlot].r?.42:.7:r*o;P_(i,this.time,c,this.palette.night||l),this.headlight.visible&&(t.pos(this.s+6,this.lat,this.headlight.position,2.6),t.pos(this.s+34,this.lat*.9,this.headlight.target.position,0)),i.brakeMat.color.setScalar(this.braking>0?1:.45),i.brakeGlow.opacity=this.braking>0?.9:0,i.brakeGlow.size=1.3*r;for(const g of this.cars){if(g.s<-9e3){g.mesh.visible=!1;continue}t.pos(g.s,g.lat+g.wobble*.4,g.mesh.position),g.mesh.rotation.set(Math.atan(t.slopeAt(g.s)),-t.headingAt(g.s)+g.wobble*.15,0)}const h=this.state==="title"&&this.screenId==="shop"&&this.workshop!==null;if(h){const g=this.workshop;i.group.parent!==g.scene&&g.scene.add(i.group),i.group.position.set(0,0,0),i.group.rotation.set(0,0,0),g.update(this.time)}else i.group.parent!==this.scene&&this.scene.add(i.group);if(h){const g=Ms.SHOP_VIEW[this.shopSlot],b=g.a+Math.sin(this.time*.35)*(g.r?.08:.18),x=Math.min(1,e*2.2);this.shopAngle+=(b-this.shopAngle)*x;const m=this.shopAngle,v=s.aspect<1,y=Math.abs(Math.sin(m)),A=v?17+y*6:15+y*2,T=g.r?g.r*(v?1.7:1):A;this.shopDist=this.shopDist?this.shopDist+(T-this.shopDist)*x:T;const E=this.shopDist,C=g.r?1:0;this.v1.set(0,g.y,g.z),this.shopLook.lerp(this.v1,this.shopLook.lengthSq()?x:1);const I=v?58:50,S=C?this.shopLook.y+(g.h??1.4)+E*.12:v?7:4.6;s.position.set(Math.sin(m)*E*(C?1:.8),S,this.shopLook.z+Math.cos(m)*E);const M=(d=this.workshop)==null?void 0:d.focus;M&&(M.position.lerpVectors(this.shopLook,s.position,.35),M.position.y+=.6,M.intensity+=((C?9:0)-M.intensity)*x),this.v1.copy(this.shopLook),C?v&&(this.v1.y-=E*.22):this.v1.y=v?-2.2:1.3,v||(this.v2.subVectors(this.v1,s.position).cross(s.up).normalize(),this.v1.addScaledVector(this.v2,E*.4)),s.lookAt(this.v1);const P=Math.max(.5,E-8);(Math.abs(s.fov-I)>.05||s.near!==P)&&(s.fov=I,s.near=P,s.updateProjectionMatrix())}else if(this.state==="title"){s.near!==.5&&(s.near=.5,s.updateProjectionMatrix());const g=Math.sin(this.time*.25)*1.1,b=s.aspect<1?19:14;t.pos(this.s-Math.cos(g)*b,this.lat+Math.sin(g)*7.5,s.position,4.2);const x=i.group.position;s.lookAt(x.x,x.y+3.2,x.z)}else{this.camLat+=(this.lat*(this.phase==="road"?.75:1)-this.camLat)*Math.min(1,e*3),this.camBlend=Math.min(1,this.camBlend+e/.7);const g=this.cameraPose(this.camMode,this.camPose);if(this.camBlend<1){const b=this.cameraPose(this.camPrev,this.camPose2),x=this.camBlend*this.camBlend*(3-2*this.camBlend);g.pos.lerpVectors(b.pos,g.pos,x),g.look.lerpVectors(b.look,g.look,x),g.fov=b.fov+(g.fov-b.fov)*x}if(s.position.copy(g.pos),this.shake>0){const b=this.shake*.5;s.position.x+=(this.rand()-.5)*b,s.position.y+=(this.rand()-.5)*b}s.lookAt(g.look),Math.abs(s.fov-g.fov)>.05&&(s.fov=g.fov,s.updateProjectionMatrix())}(u=this.sky)==null||u.position.set(s.position.x,s.position.y-20,s.position.z),t.pos(this.s+28,this.lat,this.v1),this.sun.target.position.copy(this.v1),this.sun.position.copy(this.v1).add(this.sunOffset);for(const g of this.chunks)g.group.visible=g.s1>this.s-60&&g.s0<this.s+560;_b(this.time);const f=h?this.workshop.scene:this.scene;this.retroOn?this.retro.render(this.renderer,f,s):this.renderer.render(f,s),this.updateHud(),this.state==="play"&&this.sfx.updateEngine(this.speed/la[2])}cameraPose(e,t){const{track:i}=this,s=this.s,a=this.camera.aspect<1,r=this.speed/la[2]*4,o=this.state==="title"?0:this.shedFactor();switch(vs[e].id){case"far":i.pos(s-30+o*12,this.camLat*(.8+o*.2),t.pos,14-o*9.5),i.pos(s+45,this.camLat*.6,t.look,1.5),t.fov=(a?70:52)+r;break;case"aerial":{i.pos(s-14,this.lat*.5,t.pos,46),i.pos(s+16,this.lat*.6,t.look,0),t.fov=a?64:46;break}case"side":{const l=this.lat>0?-1:1;i.pos(s+2,l*12.5,t.pos,3.4),i.pos(s+.5,this.lat,t.look,2.6),t.fov=a?80:58;break}case"front":{i.pos(s+17,this.lat+3.2,t.pos,2.2),i.pos(s-1,this.lat,t.look,2.4),t.fov=a?74:52;break}case"orbit":{const l=this.time*.22,c=a?19:16;i.pos(s+Math.cos(l)*c,this.lat+Math.sin(l)*c,t.pos,5.5+Math.sin(l*.7)*2),i.pos(s,this.lat,t.look,2.4),t.fov=a?70:52;break}case"cab":i.pos(s+6.1,this.lat+.4,t.pos,2.7),i.pos(s+40,this.lat*.9+.4,t.look,2),t.fov=(a?80:62)+r;break;default:i.pos(s-17+o*3,this.camLat,t.pos,8.2-o*3.8),i.pos(s+34,this.camLat*.8,t.look,1.6),t.fov=(a?72:54)+r}return t}shedFactor(){const e=Math.min(1,Math.max(0,(ni+38-this.s)/12)),t=Math.min(1,Math.max(0,(this.s-(this.track.arriveS-34))/14));return Math.max(e,t)}cycleCamera(){if(this.state==="play"){this.camPrev=this.camMode,this.camMode=(this.camMode+1)%vs.length,this.camBlend=vs[this.camMode].id==="cab"||vs[this.camPrev].id==="cab"?1:0;try{localStorage.setItem("dekotora-cam",String(this.camMode))}catch{}this.popup(`CÂMERA: ${vs[this.camMode].label}`,"gear")}}updateHud(){const e=Math.round(this.speed*3.6),t=this.track.trip,i=Math.max(0,(t-this.s)/t*this.stage.km),s=this.earnings(),a=`${s}|${e}|${i.toFixed(1)}|${this.streak}`;if(a===this.lastHud)return;this.lastHud=a,this.hud.money.textContent=Ot(s),this.hud.speed.textContent=String(e),this.needle.setAttribute("transform",`rotate(${gu+Math.min(e,Kr)/Kr*bu} 60 60)`),this.hud.km.innerHTML=`<span class="jp">${this.stage.to[0]}</span><span class="en">${this.stage.to[1]}</span><b>${i.toFixed(1)}<small> km</small></b>`;const r=`${Math.max(0,Math.min(1,this.s/t))*100}%`;this.hud.marker.style.left=r,this.routeFill.style.width=r,this.streak>1?(this.hud.streak.classList.add("show"),this.hud.streak.innerHTML=`<span class="jp">連続</span> SEQUÊNCIA <b>×${this.streak}</b>`):this.hud.streak.classList.remove("show")}};te(Ms,"SHOP_VIEW",{cab:{a:2.55,r:0,y:2,z:-1.6},grille:{a:3,r:7.5,y:1.8,z:-5.6},headlights:{a:2.8,r:7.5,y:1.8,z:-5.6},fbumper:{a:2.7,r:8.5,y:1,z:-6,h:.6},visor:{a:2.75,r:8.5,y:3.6,z:-5.4},roof:{a:2.6,r:9.5,y:4.2,z:-4.8},mirrors:{a:2.35,r:8.5,y:2.3,z:-5.6},andon:{a:2.95,r:9,y:4,z:-5},side:{a:1.62,r:0,y:2.8,z:1.2},guard:{a:1.75,r:9,y:1,z:-.5,h:.5},stacks:{a:1.9,r:9.5,y:4.3,z:-3.1,h:2.4},wheels:{a:1.7,r:6.5,y:.6,z:-3.4,h:.2},flaps:{a:.85,r:7.5,y:.6,z:4.4,h:.3},rear:{a:.28,r:11,y:2.7,z:5.5},rbumper:{a:.45,r:7.5,y:.9,z:6,h:.4},tail:{a:.22,r:7,y:1,z:6.1,h:.5},lamps:{a:.95,r:0,y:2,z:0},effect:{a:1.25,r:0,y:2,z:0},neon:{a:1.25,r:13,y:.6,z:0}});let pc=Ms;"serviceWorker"in navigator&&navigator.serviceWorker.register("./app-sw.js").catch(()=>{});const _u=document.getElementById("game-root"),Us=document.createElement("div");Us.className="loading";Us.textContent="CARREGANDO…";_u.appendChild(Us);const Av=(n,e)=>{Us.textContent=`CARREGANDO… ${Math.round(n/e*100)}%`};Cb(Av).then(()=>{Us.remove(),new pc(_u)}).catch(n=>{Us.textContent="Erro ao carregar. Recarregue a página.",console.error(n)});
