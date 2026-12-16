(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Yc="183",op=0,Yl=1,ap=2,ho=1,cp=2,rs=3,gi=0,Zt=1,an=2,Xn=0,Sr=1,bo=2,jl=3,Jl=4,lp=5,Fi=100,up=101,fp=102,hp=103,dp=104,pp=200,mp=201,_p=202,gp=203,Ga=204,Ha=205,vp=206,xp=207,yp=208,Sp=209,bp=210,Mp=211,Ep=212,wp=213,Ap=214,Wa=0,Xa=1,$a=2,Tr=3,Za=4,qa=5,Ya=6,ja=7,Kf=0,Tp=1,Rp=2,Rn=0,Qf=1,eh=2,th=3,nh=4,ih=5,rh=6,sh=7,oh=300,qi=301,Rr=302,Yo=303,jo=304,Bo=306,Ja=1e3,Gn=1001,Mo=1002,Lt=1003,Cp=1004,ss=1005,kt=1006,Jo=1007,ki=1008,cn=1009,ah=1010,ch=1011,vs=1012,jc=1013,Pn=1014,gn=1015,qn=1016,Jc=1017,Kc=1018,xs=1020,lh=35902,uh=35899,fh=1021,hh=1022,vn=1023,Yn=1026,Bi=1027,Qc=1028,el=1029,Cr=1030,tl=1031,nl=1033,po=33776,mo=33777,_o=33778,go=33779,Ka=35840,Qa=35841,ec=35842,tc=35843,nc=36196,ic=37492,rc=37496,sc=37488,oc=37489,ac=37490,cc=37491,lc=37808,uc=37809,fc=37810,hc=37811,dc=37812,pc=37813,mc=37814,_c=37815,gc=37816,vc=37817,xc=37818,yc=37819,Sc=37820,bc=37821,Mc=36492,Ec=36494,wc=36495,Ac=36283,Tc=36284,Rc=36285,Cc=36286,Pp=3200,Ip=0,Lp=1,pi="",$t="srgb",Pr="srgb-linear",Eo="linear",Qe="srgb",er=7680,Kl=519,Dp=512,Up=513,Np=514,il=515,Op=516,Fp=517,rl=518,zp=519,Pc=35044,Ql="300 es",An=2e3,wo=2001;function kp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){const n=ys("canvas");return n.style.display="block",n}const eu={};function Ao(...n){const e="THREE."+n.shift();console.log(e,...n)}function dh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=dh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function He(...n){n=dh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function To(...n){const e=n.join(" ");e in eu||(eu[e]=!0,Ie(...n))}function Vp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Gp={[Wa]:Xa,[$a]:Ya,[Za]:ja,[Tr]:qa,[Xa]:Wa,[Ya]:$a,[ja]:Za,[qa]:Tr};class Or{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tu=1234567;const us=Math.PI/180,Ss=180/Math.PI;function $n(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Ge(n,e,t){return Math.max(e,Math.min(t,n))}function sl(n,e){return(n%e+e)%e}function Hp(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Wp(n,e,t){return n!==e?(t-n)/(e-n):0}function fs(n,e,t){return(1-t)*n+t*e}function Xp(n,e,t,i){return fs(n,e,1-Math.exp(-t*i))}function $p(n,e=1){return e-Math.abs(sl(n,e*2)-e)}function Zp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Yp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function jp(n,e){return n+Math.random()*(e-n)}function Jp(n){return n*(.5-Math.random())}function Kp(n){n!==void 0&&(tu=n);let e=tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qp(n){return n*us}function em(n){return n*Ss}function tm(n){return(n&n-1)===0&&n!==0}function nm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function im(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rm(n,e,t,i,r){const s=Math.cos,o=Math.sin,l=s(t/2),u=o(t/2),f=s((e+i)/2),d=o((e+i)/2),a=s((e-i)/2),c=o((e-i)/2),h=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(l*d,u*a,u*c,l*f);break;case"YZY":n.set(u*c,l*d,u*a,l*f);break;case"ZXZ":n.set(u*a,u*c,l*d,l*f);break;case"XZX":n.set(l*d,u*p,u*h,l*f);break;case"YXY":n.set(u*h,l*d,u*p,l*f);break;case"ZYZ":n.set(u*p,u*h,l*d,l*f);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Pt={DEG2RAD:us,RAD2DEG:Ss,generateUUID:$n,clamp:Ge,euclideanModulo:sl,mapLinear:Hp,inverseLerp:Wp,lerp:fs,damp:Xp,pingpong:$p,smoothstep:Zp,smootherstep:qp,randInt:Yp,randFloat:jp,randFloatSpread:Jp,seededRandom:Kp,degToRad:Qp,radToDeg:em,isPowerOfTwo:tm,ceilPowerOfTwo:nm,floorPowerOfTwo:im,setQuaternionFromProperEuler:rm,normalize:tt,denormalize:_n};class te{constructor(e=0,t=0){te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,l){let u=i[r+0],f=i[r+1],d=i[r+2],a=i[r+3],c=s[o+0],h=s[o+1],p=s[o+2],g=s[o+3];if(a!==g||u!==c||f!==h||d!==p){let _=u*c+f*h+d*p+a*g;_<0&&(c=-c,h=-h,p=-p,g=-g,_=-_);let m=1-l;if(_<.9995){const v=Math.acos(_),S=Math.sin(v);m=Math.sin(m*v)/S,l=Math.sin(l*v)/S,u=u*m+c*l,f=f*m+h*l,d=d*m+p*l,a=a*m+g*l}else{u=u*m+c*l,f=f*m+h*l,d=d*m+p*l,a=a*m+g*l;const v=1/Math.sqrt(u*u+f*f+d*d+a*a);u*=v,f*=v,d*=v,a*=v}}e[t]=u,e[t+1]=f,e[t+2]=d,e[t+3]=a}static multiplyQuaternionsFlat(e,t,i,r,s,o){const l=i[r],u=i[r+1],f=i[r+2],d=i[r+3],a=s[o],c=s[o+1],h=s[o+2],p=s[o+3];return e[t]=l*p+d*a+u*h-f*c,e[t+1]=u*p+d*c+f*a-l*h,e[t+2]=f*p+d*h+l*c-u*a,e[t+3]=d*p-l*a-u*c-f*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,u=Math.sin,f=l(i/2),d=l(r/2),a=l(s/2),c=u(i/2),h=u(r/2),p=u(s/2);switch(o){case"XYZ":this._x=c*d*a+f*h*p,this._y=f*h*a-c*d*p,this._z=f*d*p+c*h*a,this._w=f*d*a-c*h*p;break;case"YXZ":this._x=c*d*a+f*h*p,this._y=f*h*a-c*d*p,this._z=f*d*p-c*h*a,this._w=f*d*a+c*h*p;break;case"ZXY":this._x=c*d*a-f*h*p,this._y=f*h*a+c*d*p,this._z=f*d*p+c*h*a,this._w=f*d*a-c*h*p;break;case"ZYX":this._x=c*d*a-f*h*p,this._y=f*h*a+c*d*p,this._z=f*d*p-c*h*a,this._w=f*d*a+c*h*p;break;case"YZX":this._x=c*d*a+f*h*p,this._y=f*h*a+c*d*p,this._z=f*d*p-c*h*a,this._w=f*d*a-c*h*p;break;case"XZY":this._x=c*d*a-f*h*p,this._y=f*h*a-c*d*p,this._z=f*d*p+c*h*a,this._w=f*d*a+c*h*p;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],l=t[5],u=t[9],f=t[2],d=t[6],a=t[10],c=i+l+a;if(c>0){const h=.5/Math.sqrt(c+1);this._w=.25/h,this._x=(d-u)*h,this._y=(s-f)*h,this._z=(o-r)*h}else if(i>l&&i>a){const h=2*Math.sqrt(1+i-l-a);this._w=(d-u)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+f)/h}else if(l>a){const h=2*Math.sqrt(1+l-i-a);this._w=(s-f)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(u+d)/h}else{const h=2*Math.sqrt(1+a-i-l);this._w=(o-r)/h,this._x=(s+f)/h,this._y=(u+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,l=t._x,u=t._y,f=t._z,d=t._w;return this._x=i*d+o*l+r*f-s*u,this._y=r*d+o*u+s*l-i*f,this._z=s*d+o*f+i*u-r*l,this._w=o*d-i*l-r*u-s*f,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,o=-o,l=-l);let u=1-t;if(l<.9995){const f=Math.acos(l),d=Math.sin(f);u=Math.sin(u*f)/d,t=Math.sin(t*f)/d,this._x=this._x*u+i*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+o*t,this._onChangeCallback()}else this._x=this._x*u+i*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,u=e.w,f=2*(o*r-l*i),d=2*(l*t-s*r),a=2*(s*i-o*t);return this.x=t+u*f+o*a-l*d,this.y=i+u*d+l*f-s*a,this.z=r+u*a+s*d-o*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,l=t.y,u=t.z;return this.x=r*u-s*l,this.y=s*o-i*u,this.z=i*l-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ko.copy(this).projectOnVector(e),this.sub(Ko)}reflect(e){return this.sub(Ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new P,nu=new Fr;class Oe{constructor(e,t,i,r,s,o,l,u,f){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,u,f)}set(e,t,i,r,s,o,l,u,f){const d=this.elements;return d[0]=e,d[1]=r,d[2]=l,d[3]=t,d[4]=s,d[5]=u,d[6]=i,d[7]=o,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[3],u=i[6],f=i[1],d=i[4],a=i[7],c=i[2],h=i[5],p=i[8],g=r[0],_=r[3],m=r[6],v=r[1],S=r[4],b=r[7],A=r[2],w=r[5],R=r[8];return s[0]=o*g+l*v+u*A,s[3]=o*_+l*S+u*w,s[6]=o*m+l*b+u*R,s[1]=f*g+d*v+a*A,s[4]=f*_+d*S+a*w,s[7]=f*m+d*b+a*R,s[2]=c*g+h*v+p*A,s[5]=c*_+h*S+p*w,s[8]=c*m+h*b+p*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],u=e[6],f=e[7],d=e[8];return t*o*d-t*l*f-i*s*d+i*l*u+r*s*f-r*o*u}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],u=e[6],f=e[7],d=e[8],a=d*o-l*f,c=l*u-d*s,h=f*s-o*u,p=t*a+i*c+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return e[0]=a*g,e[1]=(r*f-d*i)*g,e[2]=(l*i-r*o)*g,e[3]=c*g,e[4]=(d*t-r*u)*g,e[5]=(r*s-l*t)*g,e[6]=h*g,e[7]=(i*u-f*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,l){const u=Math.cos(s),f=Math.sin(s);return this.set(i*u,i*f,-i*(u*o+f*l)+o+e,-r*f,r*u,-r*(-f*o+u*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Qo.makeScale(e,t)),this}rotate(e){return this.premultiply(Qo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qo=new Oe,iu=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){const n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Qe&&(r.r=Zn(r.r),r.g=Zn(r.g),r.b=Zn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pi?Eo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return To("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return To("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:iu,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:Qe,toXYZ:iu,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}const Xe=sm();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let tr;class om{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=ys("canvas")),tr.width=e.width,tr.height=e.height;const r=tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ys("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let am=0;class ol{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(ea(r[o].image)):s.push(ea(r[o]))}else s=ea(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ea(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?om.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let cm=0;const ta=new P;class Ut extends Or{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=Gn,r=Gn,s=kt,o=ki,l=vn,u=cn,f=Ut.DEFAULT_ANISOTROPY,d=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=$n(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=u,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ta).x}get height(){return this.source.getSize(ta).y}get depth(){return this.source.getSize(ta).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ja:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ja:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=oh;Ut.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,i=0,r=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const u=e.elements,f=u[0],d=u[4],a=u[8],c=u[1],h=u[5],p=u[9],g=u[2],_=u[6],m=u[10];if(Math.abs(d-c)<.01&&Math.abs(a-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(d+c)<.1&&Math.abs(a+g)<.1&&Math.abs(p+_)<.1&&Math.abs(f+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(f+1)/2,b=(h+1)/2,A=(m+1)/2,w=(d+c)/4,R=(a+g)/4,y=(p+_)/4;return S>b&&S>A?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=R/i):b>A?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=w/r,s=y/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=R/s,r=y/s),this.set(i,r,s,t),this}let v=Math.sqrt((_-p)*(_-p)+(a-g)*(a-g)+(c-d)*(c-d));return Math.abs(v)<.001&&(v=1),this.x=(_-p)/v,this.y=(a-g)/v,this.z=(c-d)/v,this.w=Math.acos((f+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lm extends Or{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Ut(r),o=i.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ol(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends lm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ph extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class um extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class at{constructor(e,t,i,r,s,o,l,u,f,d,a,c,h,p,g,_){at.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,u,f,d,a,c,h,p,g,_)}set(e,t,i,r,s,o,l,u,f,d,a,c,h,p,g,_){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=l,m[13]=u,m[2]=f,m[6]=d,m[10]=a,m[14]=c,m[3]=h,m[7]=p,m[11]=g,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),s=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r),d=Math.cos(s),a=Math.sin(s);if(e.order==="XYZ"){const c=o*d,h=o*a,p=l*d,g=l*a;t[0]=u*d,t[4]=-u*a,t[8]=f,t[1]=h+p*f,t[5]=c-g*f,t[9]=-l*u,t[2]=g-c*f,t[6]=p+h*f,t[10]=o*u}else if(e.order==="YXZ"){const c=u*d,h=u*a,p=f*d,g=f*a;t[0]=c+g*l,t[4]=p*l-h,t[8]=o*f,t[1]=o*a,t[5]=o*d,t[9]=-l,t[2]=h*l-p,t[6]=g+c*l,t[10]=o*u}else if(e.order==="ZXY"){const c=u*d,h=u*a,p=f*d,g=f*a;t[0]=c-g*l,t[4]=-o*a,t[8]=p+h*l,t[1]=h+p*l,t[5]=o*d,t[9]=g-c*l,t[2]=-o*f,t[6]=l,t[10]=o*u}else if(e.order==="ZYX"){const c=o*d,h=o*a,p=l*d,g=l*a;t[0]=u*d,t[4]=p*f-h,t[8]=c*f+g,t[1]=u*a,t[5]=g*f+c,t[9]=h*f-p,t[2]=-f,t[6]=l*u,t[10]=o*u}else if(e.order==="YZX"){const c=o*u,h=o*f,p=l*u,g=l*f;t[0]=u*d,t[4]=g-c*a,t[8]=p*a+h,t[1]=a,t[5]=o*d,t[9]=-l*d,t[2]=-f*d,t[6]=h*a+p,t[10]=c-g*a}else if(e.order==="XZY"){const c=o*u,h=o*f,p=l*u,g=l*f;t[0]=u*d,t[4]=-a,t[8]=f*d,t[1]=c*a+g,t[5]=o*d,t[9]=h*a-p,t[2]=p*a-h,t[6]=l*d,t[10]=g*a+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fm,e,hm)}lookAt(e,t,i){const r=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ni.crossVectors(i,Jt),ni.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ni.crossVectors(i,Jt)),ni.normalize(),Ps.crossVectors(Jt,ni),r[0]=ni.x,r[4]=Ps.x,r[8]=Jt.x,r[1]=ni.y,r[5]=Ps.y,r[9]=Jt.y,r[2]=ni.z,r[6]=Ps.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[4],u=i[8],f=i[12],d=i[1],a=i[5],c=i[9],h=i[13],p=i[2],g=i[6],_=i[10],m=i[14],v=i[3],S=i[7],b=i[11],A=i[15],w=r[0],R=r[4],y=r[8],E=r[12],O=r[1],C=r[5],N=r[9],F=r[13],k=r[2],G=r[6],B=r[10],H=r[14],ee=r[3],J=r[7],he=r[11],ge=r[15];return s[0]=o*w+l*O+u*k+f*ee,s[4]=o*R+l*C+u*G+f*J,s[8]=o*y+l*N+u*B+f*he,s[12]=o*E+l*F+u*H+f*ge,s[1]=d*w+a*O+c*k+h*ee,s[5]=d*R+a*C+c*G+h*J,s[9]=d*y+a*N+c*B+h*he,s[13]=d*E+a*F+c*H+h*ge,s[2]=p*w+g*O+_*k+m*ee,s[6]=p*R+g*C+_*G+m*J,s[10]=p*y+g*N+_*B+m*he,s[14]=p*E+g*F+_*H+m*ge,s[3]=v*w+S*O+b*k+A*ee,s[7]=v*R+S*C+b*G+A*J,s[11]=v*y+S*N+b*B+A*he,s[15]=v*E+S*F+b*H+A*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],u=e[9],f=e[13],d=e[2],a=e[6],c=e[10],h=e[14],p=e[3],g=e[7],_=e[11],m=e[15],v=u*h-f*c,S=l*h-f*a,b=l*c-u*a,A=o*h-f*d,w=o*c-u*d,R=o*a-l*d;return t*(g*v-_*S+m*b)-i*(p*v-_*A+m*w)+r*(p*S-g*A+m*R)-s*(p*b-g*w+_*R)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],u=e[6],f=e[7],d=e[8],a=e[9],c=e[10],h=e[11],p=e[12],g=e[13],_=e[14],m=e[15],v=t*l-i*o,S=t*u-r*o,b=t*f-s*o,A=i*u-r*l,w=i*f-s*l,R=r*f-s*u,y=d*g-a*p,E=d*_-c*p,O=d*m-h*p,C=a*_-c*g,N=a*m-h*g,F=c*m-h*_,k=v*F-S*N+b*C+A*O-w*E+R*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/k;return e[0]=(l*F-u*N+f*C)*G,e[1]=(r*N-i*F-s*C)*G,e[2]=(g*R-_*w+m*A)*G,e[3]=(c*w-a*R-h*A)*G,e[4]=(u*O-o*F-f*E)*G,e[5]=(t*F-r*O+s*E)*G,e[6]=(_*b-p*R-m*S)*G,e[7]=(d*R-c*b+h*S)*G,e[8]=(o*N-l*O+f*y)*G,e[9]=(i*O-t*N-s*y)*G,e[10]=(p*w-g*b+m*v)*G,e[11]=(a*b-d*w-h*v)*G,e[12]=(l*E-o*C-u*y)*G,e[13]=(t*C-i*E+r*y)*G,e[14]=(g*S-p*A-_*v)*G,e[15]=(d*A-a*S+c*v)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,l=e.y,u=e.z,f=s*o,d=s*l;return this.set(f*o+i,f*l-r*u,f*u+r*l,0,f*l+r*u,d*l+i,d*u-r*o,0,f*u-r*l,d*u+r*o,s*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,l=t._z,u=t._w,f=s+s,d=o+o,a=l+l,c=s*f,h=s*d,p=s*a,g=o*d,_=o*a,m=l*a,v=u*f,S=u*d,b=u*a,A=i.x,w=i.y,R=i.z;return r[0]=(1-(g+m))*A,r[1]=(h+b)*A,r[2]=(p-S)*A,r[3]=0,r[4]=(h-b)*w,r[5]=(1-(c+m))*w,r[6]=(_+v)*w,r[7]=0,r[8]=(p+S)*R,r[9]=(_-v)*R,r[10]=(1-(c+g))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return i.set(1,1,1),t.identity(),this;let o=nr.set(r[0],r[1],r[2]).length();const l=nr.set(r[4],r[5],r[6]).length(),u=nr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),hn.copy(this);const f=1/o,d=1/l,a=1/u;return hn.elements[0]*=f,hn.elements[1]*=f,hn.elements[2]*=f,hn.elements[4]*=d,hn.elements[5]*=d,hn.elements[6]*=d,hn.elements[8]*=a,hn.elements[9]*=a,hn.elements[10]*=a,t.setFromRotationMatrix(hn),i.x=o,i.y=l,i.z=u,this}makePerspective(e,t,i,r,s,o,l=An,u=!1){const f=this.elements,d=2*s/(t-e),a=2*s/(i-r),c=(t+e)/(t-e),h=(i+r)/(i-r);let p,g;if(u)p=s/(o-s),g=o*s/(o-s);else if(l===An)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(l===wo)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=c,f[12]=0,f[1]=0,f[5]=a,f[9]=h,f[13]=0,f[2]=0,f[6]=0,f[10]=p,f[14]=g,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,i,r,s,o,l=An,u=!1){const f=this.elements,d=2/(t-e),a=2/(i-r),c=-(t+e)/(t-e),h=-(i+r)/(i-r);let p,g;if(u)p=1/(o-s),g=o/(o-s);else if(l===An)p=-2/(o-s),g=-(o+s)/(o-s);else if(l===wo)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=0,f[12]=c,f[1]=0,f[5]=a,f[9]=0,f[13]=h,f[2]=0,f[6]=0,f[10]=p,f[14]=g,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const nr=new P,hn=new at,fm=new P(0,0,0),hm=new P(1,1,1),ni=new P,Ps=new P,Jt=new P,su=new at,ou=new Fr;class jn{constructor(e=0,t=0,i=0,r=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],u=r[1],f=r[5],d=r[9],a=r[2],c=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-a,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-a,h),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-a,s)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,f),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dm=0;const au=new P,ir=new Fr,Un=new at,Is=new P,Wr=new P,pm=new P,mm=new Fr,cu=new P(1,0,0),lu=new P(0,1,0),uu=new P(0,0,1),fu={type:"added"},_m={type:"removed"},rr={type:"childadded",child:null},na={type:"childremoved",child:null};class Bt extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new P,t=new jn,i=new Fr,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new at},normalMatrix:{value:new Oe}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Is.copy(e):Is.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Wr,Is,this.up):Un.lookAt(Is,Wr,this.up),this.quaternion.setFromRotationMatrix(Un),r&&(Un.extractRotation(r.matrixWorld),ir.setFromRotationMatrix(Un),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),rr.child=e,this.dispatchEvent(rr),rr.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),na.child=e,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const u=l.shapes;if(Array.isArray(u))for(let f=0,d=u.length;f<d;f++){const a=u[f];s(e.shapes,a)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let u=0,f=this.material.length;u<f;u++)l.push(s(e.materials,this.material[u]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const u=this.animations[l];r.animations.push(s(e.animations,u))}}if(t){const l=o(e.geometries),u=o(e.materials),f=o(e.textures),d=o(e.images),a=o(e.shapes),c=o(e.skeletons),h=o(e.animations),p=o(e.nodes);l.length>0&&(i.geometries=l),u.length>0&&(i.materials=u),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),a.length>0&&(i.shapes=a),c.length>0&&(i.skeletons=c),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(l){const u=[];for(const f in l){const d=l[f];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Bt.DEFAULT_UP=new P(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vi extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gm={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const l=this._targetRay,u=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){o=!0;for(const g of e.hand.values()){const _=t.getJointPose(g,i),m=this._getHandJoint(f,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const d=f.joints["index-finger-tip"],a=f.joints["thumb-tip"],c=d.position.distanceTo(a.position),h=.02,p=.005;f.inputState.pinching&&c>h+p?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&c<=h-p&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return l!==null&&(l.visible=r!==null),u!==null&&(u.visible=s!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function ra(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Xe.workingColorSpace){if(e=sl(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ra(o,s,e+1/3),this.g=ra(o,s,e),this.b=ra(o,s,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t=$t){function i(s){s!==void 0&&parseFloat(s)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=mh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Xe.workingToColorSpace(zt.copy(this),e),Math.round(Ge(zt.r*255,0,255))*65536+Math.round(Ge(zt.g*255,0,255))*256+Math.round(Ge(zt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(zt.copy(this),t);const i=zt.r,r=zt.g,s=zt.b,o=Math.max(i,r,s),l=Math.min(i,r,s);let u,f;const d=(l+o)/2;if(l===o)u=0,f=0;else{const a=o-l;switch(f=d<=.5?a/(o+l):a/(2-o-l),o){case i:u=(r-s)/a+(r<s?6:0);break;case r:u=(s-i)/a+2;break;case s:u=(i-r)/a+4;break}u/=6}return e.h=u,e.s=f,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=$t){Xe.workingToColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,r=zt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(Ls);const i=fs(ii.h,Ls.h,t),r=fs(ii.s,Ls.s,t),s=fs(ii.l,Ls.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new $e;$e.NAMES=mh;class cl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vm extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const dn=new P,Nn=new P,sa=new P,On=new P,sr=new P,or=new P,hu=new P,oa=new P,aa=new P,ca=new P,la=new _t,ua=new _t,fa=new _t;class ln{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),dn.subVectors(e,t),r.cross(dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){dn.subVectors(r,t),Nn.subVectors(i,t),sa.subVectors(e,t);const o=dn.dot(dn),l=dn.dot(Nn),u=dn.dot(sa),f=Nn.dot(Nn),d=Nn.dot(sa),a=o*f-l*l;if(a===0)return s.set(0,0,0),null;const c=1/a,h=(f*u-l*d)*c,p=(o*d-l*u)*c;return s.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,i,r,s,o,l,u){return this.getBarycoord(e,t,i,r,On)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,On.x),u.addScaledVector(o,On.y),u.addScaledVector(l,On.z),u)}static getInterpolatedAttribute(e,t,i,r,s,o){return la.setScalar(0),ua.setScalar(0),fa.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,i),fa.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(la,s.x),o.addScaledVector(ua,s.y),o.addScaledVector(fa,s.z),o}static isFrontFacing(e,t,i,r){return dn.subVectors(i,t),Nn.subVectors(e,t),dn.cross(Nn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),dn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ln.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,l;sr.subVectors(r,i),or.subVectors(s,i),oa.subVectors(e,i);const u=sr.dot(oa),f=or.dot(oa);if(u<=0&&f<=0)return t.copy(i);aa.subVectors(e,r);const d=sr.dot(aa),a=or.dot(aa);if(d>=0&&a<=d)return t.copy(r);const c=u*a-d*f;if(c<=0&&u>=0&&d<=0)return o=u/(u-d),t.copy(i).addScaledVector(sr,o);ca.subVectors(e,s);const h=sr.dot(ca),p=or.dot(ca);if(p>=0&&h<=p)return t.copy(s);const g=h*f-u*p;if(g<=0&&f>=0&&p<=0)return l=f/(f-p),t.copy(i).addScaledVector(or,l);const _=d*p-h*a;if(_<=0&&a-d>=0&&h-p>=0)return hu.subVectors(s,r),l=(a-d)/(a-d+(h-p)),t.copy(r).addScaledVector(hu,l);const m=1/(_+g+c);return o=g*m,l=c*m,t.copy(i).addScaledVector(sr,o).addScaledVector(or,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ji{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(s,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ds.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ds.copy(i.boundingBox)),Ds.applyMatrix4(e.matrixWorld),this.union(Ds)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),Us.subVectors(this.max,Xr),ar.subVectors(e.a,Xr),cr.subVectors(e.b,Xr),lr.subVectors(e.c,Xr),ri.subVectors(cr,ar),si.subVectors(lr,cr),Ti.subVectors(ar,lr);let t=[0,-ri.z,ri.y,0,-si.z,si.y,0,-Ti.z,Ti.y,ri.z,0,-ri.x,si.z,0,-si.x,Ti.z,0,-Ti.x,-ri.y,ri.x,0,-si.y,si.x,0,-Ti.y,Ti.x,0];return!ha(t,ar,cr,lr,Us)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,ar,cr,lr,Us))?!1:(Ns.crossVectors(ri,si),t=[Ns.x,Ns.y,Ns.z],ha(t,ar,cr,lr,Us))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,Ds=new ji,ar=new P,cr=new P,lr=new P,ri=new P,si=new P,Ti=new P,Xr=new P,Us=new P,Ns=new P,Ri=new P;function ha(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ri.fromArray(n,s);const l=r.x*Math.abs(Ri.x)+r.y*Math.abs(Ri.y)+r.z*Math.abs(Ri.z),u=e.dot(Ri),f=t.dot(Ri),d=i.dot(Ri);if(Math.max(-Math.max(u,f,d),Math.min(u,f,d))>l)return!1}return!0}const bt=new P,Os=new te;let xm=0;class qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Os.fromBufferAttribute(this,t),Os.applyMatrix3(e),this.setXY(t,Os.x,Os.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array),s=tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}}class _h extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class gh extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const ym=new ji,$r=new P,da=new P;class zr{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ym.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);const t=$r.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($r,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(da)),this.expandByPoint($r.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sm=0;const nn=new at,pa=new Bt,ur=new P,Kt=new ji,Zr=new ji,Rt=new P;class Mt extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?gh:_h)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,i){return nn.makeTranslation(e,t,i),this.applyMatrix4(nn),this}scale(e,t,i){return nn.makeScale(e,t,i),this.applyMatrix4(nn),this}lookAt(e){return pa.lookAt(e),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Zr.setFromBufferAttribute(l),this.morphTargetsRelative?(Rt.addVectors(Kt.min,Zr.min),Kt.expandByPoint(Rt),Rt.addVectors(Kt.max,Zr.max),Kt.expandByPoint(Rt)):(Kt.expandByPoint(Zr.min),Kt.expandByPoint(Zr.max))}Kt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Rt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Rt));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],u=this.morphTargetsRelative;for(let f=0,d=l.count;f<d;f++)Rt.fromBufferAttribute(l,f),u&&(ur.fromBufferAttribute(e,f),Rt.add(ur)),r=Math.max(r,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),l=[],u=[];for(let y=0;y<i.count;y++)l[y]=new P,u[y]=new P;const f=new P,d=new P,a=new P,c=new te,h=new te,p=new te,g=new P,_=new P;function m(y,E,O){f.fromBufferAttribute(i,y),d.fromBufferAttribute(i,E),a.fromBufferAttribute(i,O),c.fromBufferAttribute(s,y),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,O),d.sub(f),a.sub(f),h.sub(c),p.sub(c);const C=1/(h.x*p.y-p.x*h.y);isFinite(C)&&(g.copy(d).multiplyScalar(p.y).addScaledVector(a,-h.y).multiplyScalar(C),_.copy(a).multiplyScalar(h.x).addScaledVector(d,-p.x).multiplyScalar(C),l[y].add(g),l[E].add(g),l[O].add(g),u[y].add(_),u[E].add(_),u[O].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,E=v.length;y<E;++y){const O=v[y],C=O.start,N=O.count;for(let F=C,k=C+N;F<k;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new P,b=new P,A=new P,w=new P;function R(y){A.fromBufferAttribute(r,y),w.copy(A);const E=l[y];S.copy(E),S.sub(A.multiplyScalar(A.dot(E))).normalize(),b.crossVectors(w,E);const C=b.dot(u[y])<0?-1:1;o.setXYZW(y,S.x,S.y,S.z,C)}for(let y=0,E=v.length;y<E;++y){const O=v[y],C=O.start,N=O.count;for(let F=C,k=C+N;F<k;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,h=i.count;c<h;c++)i.setXYZ(c,0,0,0);const r=new P,s=new P,o=new P,l=new P,u=new P,f=new P,d=new P,a=new P;if(e)for(let c=0,h=e.count;c<h;c+=3){const p=e.getX(c+0),g=e.getX(c+1),_=e.getX(c+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),d.subVectors(o,s),a.subVectors(r,s),d.cross(a),l.fromBufferAttribute(i,p),u.fromBufferAttribute(i,g),f.fromBufferAttribute(i,_),l.add(d),u.add(d),f.add(d),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z),i.setXYZ(_,f.x,f.y,f.z)}else for(let c=0,h=t.count;c<h;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),d.subVectors(o,s),a.subVectors(r,s),d.cross(a),i.setXYZ(c+0,d.x,d.y,d.z),i.setXYZ(c+1,d.x,d.y,d.z),i.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(l,u){const f=l.array,d=l.itemSize,a=l.normalized,c=new f.constructor(u.length*d);let h=0,p=0;for(let g=0,_=u.length;g<_;g++){l.isInterleavedBufferAttribute?h=u[g]*l.data.stride+l.offset:h=u[g]*d;for(let m=0;m<d;m++)c[p++]=f[h++]}return new qt(c,d,a)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,i=this.index.array,r=this.attributes;for(const l in r){const u=r[l],f=e(u,i);t.setAttribute(l,f)}const s=this.morphAttributes;for(const l in s){const u=[],f=s[l];for(let d=0,a=f.length;d<a;d++){const c=f[d],h=e(c,i);u.push(h)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const f in u)u[f]!==void 0&&(e[f]=u[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const u in i){const f=i[u];e.data.attributes[u]=f.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const f=this.morphAttributes[u],d=[];for(let a=0,c=f.length;a<c;a++){const h=f[a];d.push(h.toJSON(e.data))}d.length>0&&(r[u]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const f in r){const d=r[f];this.setAttribute(f,d.clone(t))}const s=e.morphAttributes;for(const f in s){const d=[],a=s[f];for(let c=0,h=a.length;c<h;c++)d.push(a[c].clone(t));this.morphAttributes[f]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let f=0,d=o.length;f<d;f++){const a=o[f];this.addGroup(a.start,a.count,a.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new P;class Ro{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),r=tt(r,this.array),s=tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Mm=0;class kr extends Or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Sr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Ha,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ga&&(i.blendSrc=this.blendSrc),this.blendDst!==Ha&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const l in s){const u=s[l];delete u.metadata,o.push(u)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class vh extends kr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let fr;const qr=new P,hr=new P,dr=new P,pr=new te,Yr=new te,xh=new at,Fs=new P,jr=new P,zs=new P,du=new te,ma=new te,pu=new te;class Em extends Bt{constructor(e=new vh){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Mt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bm(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Ro(i,3,0,!1)),fr.setAttribute("uv",new Ro(i,2,3,!1))}this.geometry=fr,this.material=e,this.center=new te(.5,.5),this.count=1}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-dr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ks(Fs.set(-.5,-.5,0),dr,o,hr,r,s),ks(jr.set(.5,-.5,0),dr,o,hr,r,s),ks(zs.set(.5,.5,0),dr,o,hr,r,s),du.set(0,0),ma.set(1,0),pu.set(1,1);let l=e.ray.intersectTriangle(Fs,jr,zs,!1,qr);if(l===null&&(ks(jr.set(-.5,.5,0),dr,o,hr,r,s),ma.set(0,1),l=e.ray.intersectTriangle(Fs,zs,jr,!1,qr),l===null))return;const u=e.ray.origin.distanceTo(qr);u<e.near||u>e.far||t.push({distance:u,point:qr.clone(),uv:ln.getInterpolation(qr,Fs,jr,zs,du,ma,pu,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ks(n,e,t,i,r,s){pr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Yr.x=s*pr.x-r*pr.y,Yr.y=r*pr.x+s*pr.y):Yr.copy(pr),n.copy(e),n.x+=Yr.x,n.y+=Yr.y,n.applyMatrix4(xh)}const zn=new P,_a=new P,Bs=new P,oi=new P,ga=new P,Vs=new P,va=new P;class ll{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_a.copy(e).add(t).multiplyScalar(.5),Bs.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(_a);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Bs),l=oi.dot(this.direction),u=-oi.dot(Bs),f=oi.lengthSq(),d=Math.abs(1-o*o);let a,c,h,p;if(d>0)if(a=o*u-l,c=o*l-u,p=s*d,a>=0)if(c>=-p)if(c<=p){const g=1/d;a*=g,c*=g,h=a*(a+o*c+2*l)+c*(o*a+c+2*u)+f}else c=s,a=Math.max(0,-(o*c+l)),h=-a*a+c*(c+2*u)+f;else c=-s,a=Math.max(0,-(o*c+l)),h=-a*a+c*(c+2*u)+f;else c<=-p?(a=Math.max(0,-(-o*s+l)),c=a>0?-s:Math.min(Math.max(-s,-u),s),h=-a*a+c*(c+2*u)+f):c<=p?(a=0,c=Math.min(Math.max(-s,-u),s),h=c*(c+2*u)+f):(a=Math.max(0,-(o*s+l)),c=a>0?s:Math.min(Math.max(-s,-u),s),h=-a*a+c*(c+2*u)+f);else c=o>0?-s:s,a=Math.max(0,-(o*c+l)),h=-a*a+c*(c+2*u)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,a),r&&r.copy(_a).addScaledVector(Bs,c),h}intersectSphere(e,t){zn.subVectors(e.center,this.origin);const i=zn.dot(this.direction),r=zn.dot(zn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=i-o,u=i+o;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,l,u;const f=1/this.direction.x,d=1/this.direction.y,a=1/this.direction.z,c=this.origin;return f>=0?(i=(e.min.x-c.x)*f,r=(e.max.x-c.x)*f):(i=(e.max.x-c.x)*f,r=(e.min.x-c.x)*f),d>=0?(s=(e.min.y-c.y)*d,o=(e.max.y-c.y)*d):(s=(e.max.y-c.y)*d,o=(e.min.y-c.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),a>=0?(l=(e.min.z-c.z)*a,u=(e.max.z-c.z)*a):(l=(e.max.z-c.z)*a,u=(e.min.z-c.z)*a),i>u||l>r)||((l>i||i!==i)&&(i=l),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,i,r,s){ga.subVectors(t,e),Vs.subVectors(i,e),va.crossVectors(ga,Vs);let o=this.direction.dot(va),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;oi.subVectors(this.origin,e);const u=l*this.direction.dot(Vs.crossVectors(oi,Vs));if(u<0)return null;const f=l*this.direction.dot(ga.cross(oi));if(f<0||u+f>o)return null;const d=-l*oi.dot(va);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mu=new at,Ci=new ll,Gs=new zr,_u=new P,Hs=new P,Ws=new P,Xs=new P,xa=new P,$s=new P,gu=new P,Zs=new P;class ut extends Bt{constructor(e=new Mt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){$s.set(0,0,0);for(let u=0,f=s.length;u<f;u++){const d=l[u],a=s[u];d!==0&&(xa.fromBufferAttribute(a,e),o?$s.addScaledVector(xa,d):$s.addScaledVector(xa.sub(t),d))}t.add($s)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(s),Ci.copy(e.ray).recast(e.near),!(Gs.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Gs,_u)===null||Ci.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(mu.copy(s).invert(),Ci.copy(e.ray).applyMatrix4(mu),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,l=s.index,u=s.attributes.position,f=s.attributes.uv,d=s.attributes.uv1,a=s.attributes.normal,c=s.groups,h=s.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,g=c.length;p<g;p++){const _=c[p],m=o[_.materialIndex],v=Math.max(_.start,h.start),S=Math.min(l.count,Math.min(_.start+_.count,h.start+h.count));for(let b=v,A=S;b<A;b+=3){const w=l.getX(b),R=l.getX(b+1),y=l.getX(b+2);r=qs(this,m,e,i,f,d,a,w,R,y),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const p=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let _=p,m=g;_<m;_+=3){const v=l.getX(_),S=l.getX(_+1),b=l.getX(_+2);r=qs(this,o,e,i,f,d,a,v,S,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let p=0,g=c.length;p<g;p++){const _=c[p],m=o[_.materialIndex],v=Math.max(_.start,h.start),S=Math.min(u.count,Math.min(_.start+_.count,h.start+h.count));for(let b=v,A=S;b<A;b+=3){const w=b,R=b+1,y=b+2;r=qs(this,m,e,i,f,d,a,w,R,y),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const p=Math.max(0,h.start),g=Math.min(u.count,h.start+h.count);for(let _=p,m=g;_<m;_+=3){const v=_,S=_+1,b=_+2;r=qs(this,o,e,i,f,d,a,v,S,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function wm(n,e,t,i,r,s,o,l){let u;if(e.side===Zt?u=i.intersectTriangle(o,s,r,!0,l):u=i.intersectTriangle(r,s,o,e.side===gi,l),u===null)return null;Zs.copy(l),Zs.applyMatrix4(n.matrixWorld);const f=t.ray.origin.distanceTo(Zs);return f<t.near||f>t.far?null:{distance:f,point:Zs.clone(),object:n}}function qs(n,e,t,i,r,s,o,l,u,f){n.getVertexPosition(l,Hs),n.getVertexPosition(u,Ws),n.getVertexPosition(f,Xs);const d=wm(n,e,t,i,Hs,Ws,Xs,gu);if(d){const a=new P;ln.getBarycoord(gu,Hs,Ws,Xs,a),r&&(d.uv=ln.getInterpolatedAttribute(r,l,u,f,a,new te)),s&&(d.uv1=ln.getInterpolatedAttribute(s,l,u,f,a,new te)),o&&(d.normal=ln.getInterpolatedAttribute(o,l,u,f,a,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const c={a:l,b:u,c:f,normal:new P,materialIndex:0};ln.getNormal(Hs,Ws,Xs,c.normal),d.face=c,d.barycoord=a}return d}class yh extends Ut{constructor(e=null,t=1,i=1,r,s,o,l,u,f=Lt,d=Lt,a,c){super(null,o,l,u,f,d,r,s,a,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ic extends qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mr=new at,vu=new at,Ys=[],xu=new ji,Am=new at,Jr=new ut,Kr=new zr;class yu extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Am)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),xu.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(xu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),Kr.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let l=0;l<i.length;l++)i[l]=r[o+l]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),e.ray.intersectsSphere(Kr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,mr),vu.multiplyMatrices(i,mr),Jr.matrixWorld=vu,Jr.raycast(e,Ys);for(let o=0,l=Ys.length;o<l;o++){const u=Ys[o];u.instanceId=s,u.object=this,t.push(u)}Ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new yh(new Float32Array(r*this.count),r,this.count,Qc,gn));const s=this.morphTexture.source.data.data;let o=0;for(let f=0;f<i.length;f++)o+=i[f];const l=this.geometry.morphTargetsRelative?1:1-o,u=r*e;s[u]=l,s.set(i,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ya=new P,Tm=new P,Rm=new Oe;class Ui{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ya.subVectors(i,t).cross(Tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ya),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Rm.getNormalMatrix(e),r=this.coplanarPoint(ya).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new zr,Cm=new te(.5,.5),js=new P;class Sh{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=An,i=!1){const r=this.planes,s=e.elements,o=s[0],l=s[1],u=s[2],f=s[3],d=s[4],a=s[5],c=s[6],h=s[7],p=s[8],g=s[9],_=s[10],m=s[11],v=s[12],S=s[13],b=s[14],A=s[15];if(r[0].setComponents(f-o,h-d,m-p,A-v).normalize(),r[1].setComponents(f+o,h+d,m+p,A+v).normalize(),r[2].setComponents(f+l,h+a,m+g,A+S).normalize(),r[3].setComponents(f-l,h-a,m-g,A-S).normalize(),i)r[4].setComponents(u,c,_,b).normalize(),r[5].setComponents(f-u,h-c,m-_,A-b).normalize();else if(r[4].setComponents(f-u,h-c,m-_,A-b).normalize(),t===An)r[5].setComponents(f+u,h+c,m+_,A+b).normalize();else if(t===wo)r[5].setComponents(u,c,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=Cm.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(js.x=r.normal.x>0?e.max.x:e.min.x,js.y=r.normal.y>0?e.max.y:e.min.y,js.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(js)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pm extends kr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Su=new at,Lc=new ll,Js=new zr,Ks=new P;class Im extends Bt{constructor(e=new Mt,t=new Pm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere),Js.applyMatrix4(r),Js.radius+=s,e.ray.intersectsSphere(Js)===!1)return;Su.copy(r).invert(),Lc.copy(e.ray).applyMatrix4(Su);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,f=i.index,a=i.attributes.position;if(f!==null){const c=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let p=c,g=h;p<g;p++){const _=f.getX(p);Ks.fromBufferAttribute(a,_),bu(Ks,_,u,r,e,t,this)}}else{const c=Math.max(0,o.start),h=Math.min(a.count,o.start+o.count);for(let p=c,g=h;p<g;p++)Ks.fromBufferAttribute(a,p),bu(Ks,p,u,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function bu(n,e,t,i,r,s,o){const l=Lc.distanceSqToPoint(n);if(l<t){const u=new P;Lc.closestPointToPoint(n,u),u.applyMatrix4(i);const f=r.ray.origin.distanceTo(u);if(f<r.near||f>r.far)return;s.push({distance:f,distanceToRay:Math.sqrt(l),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class bh extends Ut{constructor(e=[],t=qi,i,r,s,o,l,u,f,d){super(e,t,i,r,s,o,l,u,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mh extends Ut{constructor(e,t,i,r,s,o,l,u,f){super(e,t,i,r,s,o,l,u,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bs extends Ut{constructor(e,t,i=Pn,r,s,o,l=Lt,u=Lt,f,d=Yn,a=1){if(d!==Yn&&d!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:a};super(c,r,s,o,l,u,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Lm extends bs{constructor(e,t=Pn,i=qi,r,s,o=Lt,l=Lt,u,f=Yn){const d={width:e,height:e,depth:1},a=[d,d,d,d,d,d];super(e,e,t,i,r,s,o,l,u,f),this.image=a,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Eh extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bi extends Mt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const u=[],f=[],d=[],a=[];let c=0,h=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(u),this.setAttribute("position",new rt(f,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(a,2));function p(g,_,m,v,S,b,A,w,R,y,E){const O=b/R,C=A/y,N=b/2,F=A/2,k=w/2,G=R+1,B=y+1;let H=0,ee=0;const J=new P;for(let he=0;he<B;he++){const ge=he*C-F;for(let pe=0;pe<G;pe++){const Fe=pe*O-N;J[g]=Fe*v,J[_]=ge*S,J[m]=k,f.push(J.x,J.y,J.z),J[g]=0,J[_]=0,J[m]=w>0?1:-1,d.push(J.x,J.y,J.z),a.push(pe/R),a.push(1-he/y),H+=1}}for(let he=0;he<y;he++)for(let ge=0;ge<R;ge++){const pe=c+ge+G*he,Fe=c+ge+G*(he+1),ht=c+(ge+1)+G*(he+1),ft=c+(ge+1)+G*he;u.push(pe,Fe,ft),u.push(Fe,ht,ft),ee+=6}l.addGroup(h,ee,E),h+=ee,c+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Vo extends Mt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:u};const f=this;r=Math.floor(r),s=Math.floor(s);const d=[],a=[],c=[],h=[];let p=0;const g=[],_=i/2;let m=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function v(){const b=new P,A=new P;let w=0;const R=(t-e)/i;for(let y=0;y<=s;y++){const E=[],O=y/s,C=O*(t-e)+e;for(let N=0;N<=r;N++){const F=N/r,k=F*u+l,G=Math.sin(k),B=Math.cos(k);A.x=C*G,A.y=-O*i+_,A.z=C*B,a.push(A.x,A.y,A.z),b.set(G,R,B).normalize(),c.push(b.x,b.y,b.z),h.push(F,1-O),E.push(p++)}g.push(E)}for(let y=0;y<r;y++)for(let E=0;E<s;E++){const O=g[E][y],C=g[E+1][y],N=g[E+1][y+1],F=g[E][y+1];(e>0||E!==0)&&(d.push(O,C,F),w+=3),(t>0||E!==s-1)&&(d.push(C,N,F),w+=3)}f.addGroup(m,w,0),m+=w}function S(b){const A=p,w=new te,R=new P;let y=0;const E=b===!0?e:t,O=b===!0?1:-1;for(let N=1;N<=r;N++)a.push(0,_*O,0),c.push(0,O,0),h.push(.5,.5),p++;const C=p;for(let N=0;N<=r;N++){const k=N/r*u+l,G=Math.cos(k),B=Math.sin(k);R.x=E*B,R.y=_*O,R.z=E*G,a.push(R.x,R.y,R.z),c.push(0,O,0),w.x=G*.5+.5,w.y=B*.5*O+.5,h.push(w.x,w.y),p++}for(let N=0;N<r;N++){const F=A+N,k=C+N;b===!0?d.push(k,k+1,F):d.push(k+1,k,F),y+=3}f.addGroup(m,y,b===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ul extends Mt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];l(r),f(i),d(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(v){const S=new P,b=new P,A=new P;for(let w=0;w<t.length;w+=3)h(t[w+0],S),h(t[w+1],b),h(t[w+2],A),u(S,b,A,v)}function u(v,S,b,A){const w=A+1,R=[];for(let y=0;y<=w;y++){R[y]=[];const E=v.clone().lerp(b,y/w),O=S.clone().lerp(b,y/w),C=w-y;for(let N=0;N<=C;N++)N===0&&y===w?R[y][N]=E:R[y][N]=E.clone().lerp(O,N/C)}for(let y=0;y<w;y++)for(let E=0;E<2*(w-y)-1;E++){const O=Math.floor(E/2);E%2===0?(c(R[y][O+1]),c(R[y+1][O]),c(R[y][O])):(c(R[y][O+1]),c(R[y+1][O+1]),c(R[y+1][O]))}}function f(v){const S=new P;for(let b=0;b<s.length;b+=3)S.x=s[b+0],S.y=s[b+1],S.z=s[b+2],S.normalize().multiplyScalar(v),s[b+0]=S.x,s[b+1]=S.y,s[b+2]=S.z}function d(){const v=new P;for(let S=0;S<s.length;S+=3){v.x=s[S+0],v.y=s[S+1],v.z=s[S+2];const b=_(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(b,1-A)}p(),a()}function a(){for(let v=0;v<o.length;v+=6){const S=o[v+0],b=o[v+2],A=o[v+4],w=Math.max(S,b,A),R=Math.min(S,b,A);w>.9&&R<.1&&(S<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function c(v){s.push(v.x,v.y,v.z)}function h(v,S){const b=v*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function p(){const v=new P,S=new P,b=new P,A=new P,w=new te,R=new te,y=new te;for(let E=0,O=0;E<s.length;E+=9,O+=6){v.set(s[E+0],s[E+1],s[E+2]),S.set(s[E+3],s[E+4],s[E+5]),b.set(s[E+6],s[E+7],s[E+8]),w.set(o[O+0],o[O+1]),R.set(o[O+2],o[O+3]),y.set(o[O+4],o[O+5]),A.copy(v).add(S).add(b).divideScalar(3);const C=_(A);g(w,O+0,v,C),g(R,O+2,S,C),g(y,O+4,b,C)}}function g(v,S,b,A){A<0&&v.x===1&&(o[S]=v.x-1),b.x===0&&b.z===0&&(o[S]=A/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.vertices,e.indices,e.radius,e.detail)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let l=0,u=s-1,f;for(;l<=u;)if(r=Math.floor(l+(u-l)/2),f=i[r]-o,f<0)l=r+1;else if(f>0)u=r-1;else{u=r;break}if(r=u,i[r]===o)return r/(s-1);const d=i[r],c=i[r+1]-d,h=(o-d)/c;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),l=this.getPoint(s),u=t||(o.isVector2?new te:new P);return u.copy(l).sub(o).normalize(),u}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,r=[],s=[],o=[],l=new P,u=new at;for(let h=0;h<=e;h++){const p=h/e;r[h]=this.getTangentAt(p,new P)}s[0]=new P,o[0]=new P;let f=Number.MAX_VALUE;const d=Math.abs(r[0].x),a=Math.abs(r[0].y),c=Math.abs(r[0].z);d<=f&&(f=d,i.set(1,0,0)),a<=f&&(f=a,i.set(0,1,0)),c<=f&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],l),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),l.crossVectors(r[h-1],r[h]),l.length()>Number.EPSILON){l.normalize();const p=Math.acos(Ge(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(u.makeRotationAxis(l,p))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Ge(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(l.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(u.makeRotationAxis(r[p],h*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class wh extends Qn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,l=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=l,this.aRotation=u}getPoint(e,t=new te){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const l=this.aStartAngle+e*s;let u=this.aX+this.xRadius*Math.cos(l),f=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const d=Math.cos(this.aRotation),a=Math.sin(this.aRotation),c=u-this.aX,h=f-this.aY;u=c*d-h*a+this.aX,f=c*a+h*d+this.aY}return i.set(u,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Dm extends wh{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let n=0,e=0,t=0,i=0;function r(s,o,l,u){n=s,e=l,t=-3*s+3*o-2*l-u,i=2*s-2*o+l+u}return{initCatmullRom:function(s,o,l,u,f){r(o,l,f*(l-s),f*(u-o))},initNonuniformCatmullRom:function(s,o,l,u,f,d,a){let c=(o-s)/f-(l-s)/(f+d)+(l-o)/d,h=(l-o)/d-(u-o)/(d+a)+(u-l)/a;c*=d,h*=d,r(o,l,c,h)},calc:function(s){const o=s*s,l=o*s;return n+e*s+t*o+i*l}}}const Qs=new P,Sa=new fl,ba=new fl,Ma=new fl;class Ah extends Qn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let l=Math.floor(o),u=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:u===0&&l===s-1&&(l=s-2,u=1);let f,d;this.closed||l>0?f=r[(l-1)%s]:(Qs.subVectors(r[0],r[1]).add(r[0]),f=Qs);const a=r[l%s],c=r[(l+1)%s];if(this.closed||l+2<s?d=r[(l+2)%s]:(Qs.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Qs),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(f.distanceToSquared(a),h),g=Math.pow(a.distanceToSquared(c),h),_=Math.pow(c.distanceToSquared(d),h);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),Sa.initNonuniformCatmullRom(f.x,a.x,c.x,d.x,p,g,_),ba.initNonuniformCatmullRom(f.y,a.y,c.y,d.y,p,g,_),Ma.initNonuniformCatmullRom(f.z,a.z,c.z,d.z,p,g,_)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(f.x,a.x,c.x,d.x,this.tension),ba.initCatmullRom(f.y,a.y,c.y,d.y,this.tension),Ma.initCatmullRom(f.z,a.z,c.z,d.z,this.tension));return i.set(Sa.calc(u),ba.calc(u),Ma.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mu(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,l=n*n,u=n*l;return(2*t-2*i+s+o)*u+(-3*t+3*i-2*s-o)*l+s*n+t}function Um(n,e){const t=1-n;return t*t*e}function Nm(n,e){return 2*(1-n)*n*e}function Om(n,e){return n*n*e}function hs(n,e,t,i){return Um(n,e)+Nm(n,t)+Om(n,i)}function Fm(n,e){const t=1-n;return t*t*t*e}function zm(n,e){const t=1-n;return 3*t*t*n*e}function km(n,e){return 3*(1-n)*n*n*e}function Bm(n,e){return n*n*n*e}function ds(n,e,t,i,r){return Fm(n,e)+zm(n,t)+km(n,i)+Bm(n,r)}class Vm extends Qn{constructor(e=new te,t=new te,i=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new te){const i=t,r=this.v0,s=this.v1,o=this.v2,l=this.v3;return i.set(ds(e,r.x,s.x,o.x,l.x),ds(e,r.y,s.y,o.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gm extends Qn{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){const i=t,r=this.v0,s=this.v1,o=this.v2,l=this.v3;return i.set(ds(e,r.x,s.x,o.x,l.x),ds(e,r.y,s.y,o.y,l.y),ds(e,r.z,s.z,o.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hm extends Qn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wm extends Qn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xm extends Qn{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(hs(e,r.x,s.x,o.x),hs(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Th extends Qn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(hs(e,r.x,s.x,o.x),hs(e,r.y,s.y,o.y),hs(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $m extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),l=s-o,u=r[o===0?o:o-1],f=r[o],d=r[o>r.length-2?r.length-1:o+1],a=r[o>r.length-3?r.length-1:o+2];return i.set(Mu(l,u.x,f.x,d.x,a.x),Mu(l,u.y,f.y,d.y,a.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new te().fromArray(r))}return this}}var Zm=Object.freeze({__proto__:null,ArcCurve:Dm,CatmullRomCurve3:Ah,CubicBezierCurve:Vm,CubicBezierCurve3:Gm,EllipseCurve:wh,LineCurve:Hm,LineCurve3:Wm,QuadraticBezierCurve:Xm,QuadraticBezierCurve3:Th,SplineCurve:$m});class hl extends Mt{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ge(r,0,Math.PI*2);const s=[],o=[],l=[],u=[],f=[],d=1/t,a=new P,c=new te,h=new P,p=new P,g=new P;let _=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:_=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,h.x=m*1,h.y=-_,h.z=m*0,g.copy(h),h.normalize(),u.push(h.x,h.y,h.z);break;case e.length-1:u.push(g.x,g.y,g.z);break;default:_=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,h.x=m*1,h.y=-_,h.z=m*0,p.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),u.push(h.x,h.y,h.z),g.copy(p)}for(let v=0;v<=t;v++){const S=i+v*d*r,b=Math.sin(S),A=Math.cos(S);for(let w=0;w<=e.length-1;w++){a.x=e[w].x*b,a.y=e[w].y,a.z=e[w].x*A,o.push(a.x,a.y,a.z),c.x=v/t,c.y=w/(e.length-1),l.push(c.x,c.y);const R=u[3*w+0]*b,y=u[3*w+1],E=u[3*w+0]*A;f.push(R,y,E)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){const b=S+v*e.length,A=b,w=b+e.length,R=b+e.length+1,y=b+1;s.push(A,w,y),s.push(R,y,w)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(l,2)),this.setAttribute("normal",new rt(f,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.points,e.segments,e.phiStart,e.phiLength)}}class dl extends ul{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dl(e.radius,e.detail)}}class Jn extends Mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,l=Math.floor(i),u=Math.floor(r),f=l+1,d=u+1,a=e/l,c=t/u,h=[],p=[],g=[],_=[];for(let m=0;m<d;m++){const v=m*c-o;for(let S=0;S<f;S++){const b=S*a-s;p.push(b,-v,0),g.push(0,0,1),_.push(S/l),_.push(1-m/u)}}for(let m=0;m<u;m++)for(let v=0;v<l;v++){const S=v+f*m,b=v+f*(m+1),A=v+1+f*(m+1),w=v+1+f*m;h.push(S,b,w),h.push(b,A,w)}this.setIndex(h),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.widthSegments,e.heightSegments)}}class pl extends Mt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const l=[],u=[],f=[],d=[];let a=e;const c=(t-e)/r,h=new P,p=new te;for(let g=0;g<=r;g++){for(let _=0;_<=i;_++){const m=s+_/i*o;h.x=a*Math.cos(m),h.y=a*Math.sin(m),u.push(h.x,h.y,h.z),f.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,d.push(p.x,p.y)}a+=c}for(let g=0;g<r;g++){const _=g*(i+1);for(let m=0;m<i;m++){const v=m+_,S=v,b=v+i+1,A=v+i+2,w=v+1;l.push(S,b,w),l.push(b,A,w)}}this.setIndex(l),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mr extends Mt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const u=Math.min(o+l,Math.PI);let f=0;const d=[],a=new P,c=new P,h=[],p=[],g=[],_=[];for(let m=0;m<=i;m++){const v=[],S=m/i;let b=0;m===0&&o===0?b=.5/t:m===i&&u===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){const w=A/t;a.x=-e*Math.cos(r+w*s)*Math.sin(o+S*l),a.y=e*Math.cos(o+S*l),a.z=e*Math.sin(r+w*s)*Math.sin(o+S*l),p.push(a.x,a.y,a.z),c.copy(a).normalize(),g.push(c.x,c.y,c.z),_.push(w+b,1-S),v.push(f++)}d.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const S=d[m][v+1],b=d[m][v],A=d[m+1][v],w=d[m+1][v+1];(m!==0||o>0)&&h.push(S,b,w),(m!==i-1||u<Math.PI)&&h.push(b,A,w)}this.setIndex(h),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ml extends Mt{constructor(e=new Th(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const l=new P,u=new P,f=new te;let d=new P;const a=[],c=[],h=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function g(){for(let S=0;S<t;S++)_(S);_(s===!1?t:0),v(),m()}function _(S){d=e.getPointAt(S/t,d);const b=o.normals[S],A=o.binormals[S];for(let w=0;w<=r;w++){const R=w/r*Math.PI*2,y=Math.sin(R),E=-Math.cos(R);u.x=E*b.x+y*A.x,u.y=E*b.y+y*A.y,u.z=E*b.z+y*A.z,u.normalize(),c.push(u.x,u.y,u.z),l.x=d.x+i*u.x,l.y=d.y+i*u.y,l.z=d.z+i*u.z,a.push(l.x,l.y,l.z)}}function m(){for(let S=1;S<=t;S++)for(let b=1;b<=r;b++){const A=(r+1)*(S-1)+(b-1),w=(r+1)*S+(b-1),R=(r+1)*S+b,y=(r+1)*(S-1)+b;p.push(A,w,y),p.push(w,R,y)}}function v(){for(let S=0;S<=t;S++)for(let b=0;b<=r;b++)f.x=S/t,f.y=b/r,h.push(f.x,f.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ml(new Zm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ht(n){const e={};for(let t=0;t<n.length;t++){const i=Ir(n[t]);for(const r in i)e[r]=i[r]}return e}function qm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Ym={clone:Ir,merge:Ht};var jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Km extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qm extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class e_ extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ea={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Eu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Eu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Eu(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class t_{constructor(e,t,i){const r=this;let s=!1,o=0,l=0,u;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,l),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,a){return f.push(d,a),this},this.removeHandler=function(d){const a=f.indexOf(d);return a!==-1&&f.splice(a,2),this},this.getHandler=function(d){for(let a=0,c=f.length;a<c;a+=2){const h=f[a],p=f[a+1];if(h.global&&(h.lastIndex=0),h.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const n_=new t_;class _l{constructor(e){this.manager=e!==void 0?e:n_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}_l.DEFAULT_MATERIAL_NAME="__DEFAULT";const _r=new WeakMap;class i_ extends _l{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ea.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let a=_r.get(o);a===void 0&&(a=[],_r.set(o,a)),a.push({onLoad:t,onError:r})}return o}const l=ys("img");function u(){d(),t&&t(this);const a=_r.get(this)||[];for(let c=0;c<a.length;c++){const h=a[c];h.onLoad&&h.onLoad(this)}_r.delete(this),s.manager.itemEnd(e)}function f(a){d(),r&&r(a),Ea.remove(`image:${e}`);const c=_r.get(this)||[];for(let h=0;h<c.length;h++){const p=c[h];p.onError&&p.onError(a)}_r.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){l.removeEventListener("load",u,!1),l.removeEventListener("error",f,!1)}return l.addEventListener("load",u,!1),l.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ea.add(`image:${e}`,l),s.manager.itemStart(e),l.src=e,l}}class r_ extends _l{constructor(e){super(e)}load(e,t,i,r){const s=new Ut,o=new i_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}const eo=new P,to=new Fr,bn=new P;class Ch extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eo,to,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(eo,to,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ai=new P,wu=new te,Au=new te;class sn extends Ch{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Au),t.subVectors(Au,wu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(us*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,f=o.fullHeight;s+=o.offsetX*r/u,t-=o.offsetY*i/f,r*=o.width/u,i*=o.height/f}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ph extends Ch{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,l=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,o=s+f*this.view.width,l-=d*this.view.offsetY,u=l-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class s_ extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const gr=-90,vr=1;class o_ extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new sn(gr,vr,e,t);r.layers=this.layers,this.add(r);const s=new sn(gr,vr,e,t);s.layers=this.layers,this.add(s);const o=new sn(gr,vr,e,t);o.layers=this.layers,this.add(o);const l=new sn(gr,vr,e,t);l.layers=this.layers,this.add(l);const u=new sn(gr,vr,e,t);u.layers=this.layers,this.add(u);const f=new sn(gr,vr,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,l,u]=t;for(const f of t)this.remove(f);if(e===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,u,f,d]=this.children,a=e.getRenderTarget(),c=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(a,c,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class a_ extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Tu=new at;class c_{constructor(e,t,i=0,r=1/0){this.ray=new ll(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(e,t=!0,i=[]){return Dc(e,this,i,t),i.sort(Ru),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Dc(e[r],this,i,t);return i.sort(Ru),i}}function Ru(n,e){return n.distance-e.distance}function Dc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,l=s.length;o<l;o++)Dc(s[o],e,t,!0)}}function Cu(n,e,t,i){const r=l_(i);switch(t){case fh:return n*e;case Qc:return n*e/r.components*r.byteLength;case el:return n*e/r.components*r.byteLength;case Cr:return n*e*2/r.components*r.byteLength;case tl:return n*e*2/r.components*r.byteLength;case hh:return n*e*3/r.components*r.byteLength;case vn:return n*e*4/r.components*r.byteLength;case nl:return n*e*4/r.components*r.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _o:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qa:case tc:return Math.max(n,16)*Math.max(e,8)/4;case Ka:case ec:return Math.max(n,8)*Math.max(e,8)/2;case nc:case ic:case sc:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:case ac:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Ec:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ac:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l_(n){switch(n){case cn:case ah:return{byteLength:1,components:1};case vs:case ch:case qn:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case Pn:case jc:case gn:return{byteLength:4,components:1};case lh:case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yc}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yc);function Ih(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function u_(n){const e=new WeakMap;function t(l,u){const f=l.array,d=l.usage,a=f.byteLength,c=n.createBuffer();n.bindBuffer(u,c),n.bufferData(u,f,d),l.onUploadCallback();let h;if(f instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)h=n.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)h=n.SHORT;else if(f instanceof Uint32Array)h=n.UNSIGNED_INT;else if(f instanceof Int32Array)h=n.INT;else if(f instanceof Int8Array)h=n.BYTE;else if(f instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:c,type:h,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:a}}function i(l,u,f){const d=u.array,a=u.updateRanges;if(n.bindBuffer(f,l),a.length===0)n.bufferSubData(f,0,d);else{a.sort((h,p)=>h.start-p.start);let c=0;for(let h=1;h<a.length;h++){const p=a[c],g=a[h];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++c,a[c]=g)}a.length=c+1;for(let h=0,p=a.length;h<p;h++){const g=a[h];n.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,t(l,u));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,u),f.version=l.version}}return{get:r,remove:s,update:o}}var f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h_=`#ifdef USE_ALPHAHASH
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
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,__=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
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
#endif`,v_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,y_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E_=`#ifdef USE_IRIDESCENCE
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
#endif`,w_=`#ifdef USE_BUMPMAP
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,U_=`#define PI 3.141592653589793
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
} // validated`,N_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H_=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K_=`#ifdef USE_GRADIENTMAP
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
}`,Q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,l0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u0=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Og=`#define TOON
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
}`,Fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,zg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Vg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:f_,alphahash_pars_fragment:h_,alphamap_fragment:d_,alphamap_pars_fragment:p_,alphatest_fragment:m_,alphatest_pars_fragment:__,aomap_fragment:g_,aomap_pars_fragment:v_,batching_pars_vertex:x_,batching_vertex:y_,begin_vertex:S_,beginnormal_vertex:b_,bsdfs:M_,iridescence_fragment:E_,bumpmap_pars_fragment:w_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:T_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:C_,color_fragment:P_,color_pars_fragment:I_,color_pars_vertex:L_,color_vertex:D_,common:U_,cube_uv_reflection_fragment:N_,defaultnormal_vertex:O_,displacementmap_pars_vertex:F_,displacementmap_vertex:z_,emissivemap_fragment:k_,emissivemap_pars_fragment:B_,colorspace_fragment:V_,colorspace_pars_fragment:G_,envmap_fragment:H_,envmap_common_pars_fragment:W_,envmap_pars_fragment:X_,envmap_pars_vertex:$_,envmap_physical_pars_fragment:i0,envmap_vertex:Z_,fog_vertex:q_,fog_pars_vertex:Y_,fog_fragment:j_,fog_pars_fragment:J_,gradientmap_pars_fragment:K_,lightmap_pars_fragment:Q_,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:r0,lights_toon_pars_fragment:s0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:c0,lights_physical_pars_fragment:l0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:h0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:_0,map_fragment:g0,map_pars_fragment:v0,map_particle_fragment:x0,map_particle_pars_fragment:y0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:b0,morphinstance_vertex:M0,morphcolor_vertex:E0,morphnormal_vertex:w0,morphtarget_pars_vertex:A0,morphtarget_vertex:T0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:P0,normal_pars_vertex:I0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:F0,opaque_fragment:z0,packing:k0,premultiplied_alpha_fragment:B0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Z0,shadowmap_vertex:q0,shadowmask_pars_fragment:Y0,skinbase_vertex:j0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:Q0,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:rg,transmission_pars_fragment:sg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:cg,worldpos_vertex:lg,background_vert:ug,background_frag:fg,backgroundCube_vert:hg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:_g,depth_frag:gg,distance_vert:vg,distance_frag:xg,equirect_vert:yg,equirect_frag:Sg,linedashed_vert:bg,linedashed_frag:Mg,meshbasic_vert:Eg,meshbasic_frag:wg,meshlambert_vert:Ag,meshlambert_frag:Tg,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Pg,meshnormal_frag:Ig,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:Og,meshtoon_frag:Fg,points_vert:zg,points_frag:kg,shadow_vert:Bg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Hg},le={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},En={basic:{uniforms:Ht([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ht([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ht([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ht([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ht([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new $e(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ht([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ht([le.points,le.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ht([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ht([le.common,le.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ht([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ht([le.sprite,le.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Ht([le.common,le.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Ht([le.lights,le.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};En.physical={uniforms:Ht([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const no={r:0,b:0,g:0},Ii=new jn,Wg=new at;function Xg(n,e,t,i,r,s){const o=new $e(0);let l=r===!0?0:1,u,f,d=null,a=0,c=null;function h(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const b=v.backgroundBlurriness>0;S=e.get(S,b)}return S}function p(v){let S=!1;const b=h(v);b===null?_(o,l):b&&b.isColor&&(_(b,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,S){const b=h(S);b&&(b.isCubeTexture||b.mapping===Bo)?(f===void 0&&(f=new ut(new bi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Ir(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Ii.copy(S.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Ii)),f.material.toneMapped=Xe.getTransfer(b.colorSpace)!==Qe,(d!==b||a!==b.version||c!==n.toneMapping)&&(f.material.needsUpdate=!0,d=b,a=b.version,c=n.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(u===void 0&&(u=new ut(new Jn(2,2),new tn({name:"BackgroundMaterial",uniforms:Ir(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=b,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.toneMapped=Xe.getTransfer(b.colorSpace)!==Qe,b.matrixAutoUpdate===!0&&b.updateMatrix(),u.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||a!==b.version||c!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,a=b.version,c=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function _(v,S){v.getRGB(no,Rh(n)),t.buffers.color.setClear(no.r,no.g,no.b,S,s)}function m(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),l=S,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,_(o,l)},render:p,addToRenderList:g,dispose:m}}function $g(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,o=!1;function l(C,N,F,k,G){let B=!1;const H=a(C,k,F,N);s!==H&&(s=H,f(s.object)),B=h(C,k,F,G),B&&p(C,k,F,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(C,N,F,k),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function u(){return n.createVertexArray()}function f(C){return n.bindVertexArray(C)}function d(C){return n.deleteVertexArray(C)}function a(C,N,F,k){const G=k.wireframe===!0;let B=i[N.id];B===void 0&&(B={},i[N.id]=B);const H=C.isInstancedMesh===!0?C.id:0;let ee=B[H];ee===void 0&&(ee={},B[H]=ee);let J=ee[F.id];J===void 0&&(J={},ee[F.id]=J);let he=J[G];return he===void 0&&(he=c(u()),J[G]=he),he}function c(C){const N=[],F=[],k=[];for(let G=0;G<t;G++)N[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:k,object:C,attributes:{},index:null}}function h(C,N,F,k){const G=s.attributes,B=N.attributes;let H=0;const ee=F.getAttributes();for(const J in ee)if(ee[J].location>=0){const ge=G[J];let pe=B[J];if(pe===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor)),ge===void 0||ge.attribute!==pe||pe&&ge.data!==pe.data)return!0;H++}return s.attributesNum!==H||s.index!==k}function p(C,N,F,k){const G={},B=N.attributes;let H=0;const ee=F.getAttributes();for(const J in ee)if(ee[J].location>=0){let ge=B[J];ge===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor));const pe={};pe.attribute=ge,ge&&ge.data&&(pe.data=ge.data),G[J]=pe,H++}s.attributes=G,s.attributesNum=H,s.index=k}function g(){const C=s.newAttributes;for(let N=0,F=C.length;N<F;N++)C[N]=0}function _(C){m(C,0)}function m(C,N){const F=s.newAttributes,k=s.enabledAttributes,G=s.attributeDivisors;F[C]=1,k[C]===0&&(n.enableVertexAttribArray(C),k[C]=1),G[C]!==N&&(n.vertexAttribDivisor(C,N),G[C]=N)}function v(){const C=s.newAttributes,N=s.enabledAttributes;for(let F=0,k=N.length;F<k;F++)N[F]!==C[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function S(C,N,F,k,G,B,H){H===!0?n.vertexAttribIPointer(C,N,F,G,B):n.vertexAttribPointer(C,N,F,k,G,B)}function b(C,N,F,k){g();const G=k.attributes,B=F.getAttributes(),H=N.defaultAttributeValues;for(const ee in B){const J=B[ee];if(J.location>=0){let he=G[ee];if(he===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),he!==void 0){const ge=he.normalized,pe=he.itemSize,Fe=e.get(he);if(Fe===void 0)continue;const ht=Fe.buffer,ft=Fe.type,q=Fe.bytesPerElement,re=ft===n.INT||ft===n.UNSIGNED_INT||he.gpuType===jc;if(he.isInterleavedBufferAttribute){const ae=he.data,Ne=ae.stride,Ce=he.offset;if(ae.isInstancedInterleavedBuffer){for(let Le=0;Le<J.locationSize;Le++)m(J.location+Le,ae.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Le=0;Le<J.locationSize;Le++)_(J.location+Le);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Le=0;Le<J.locationSize;Le++)S(J.location+Le,pe/J.locationSize,ft,ge,Ne*q,(Ce+pe/J.locationSize*Le)*q,re)}else{if(he.isInstancedBufferAttribute){for(let ae=0;ae<J.locationSize;ae++)m(J.location+ae,he.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ae=0;ae<J.locationSize;ae++)_(J.location+ae);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let ae=0;ae<J.locationSize;ae++)S(J.location+ae,pe/J.locationSize,ft,ge,pe*q,pe/J.locationSize*ae*q,re)}}else if(H!==void 0){const ge=H[ee];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(J.location,ge);break;case 3:n.vertexAttrib3fv(J.location,ge);break;case 4:n.vertexAttrib4fv(J.location,ge);break;default:n.vertexAttrib1fv(J.location,ge)}}}}v()}function A(){E();for(const C in i){const N=i[C];for(const F in N){const k=N[F];for(const G in k){const B=k[G];for(const H in B)d(B[H].object),delete B[H];delete k[G]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const N=i[C.id];for(const F in N){const k=N[F];for(const G in k){const B=k[G];for(const H in B)d(B[H].object),delete B[H];delete k[G]}}delete i[C.id]}function R(C){for(const N in i){const F=i[N];for(const k in F){const G=F[k];if(G[C.id]===void 0)continue;const B=G[C.id];for(const H in B)d(B[H].object),delete B[H];delete G[C.id]}}}function y(C){for(const N in i){const F=i[N],k=C.isInstancedMesh===!0?C.id:0,G=F[k];if(G!==void 0){for(const B in G){const H=G[B];for(const ee in H)d(H[ee].object),delete H[ee];delete G[B]}delete F[k],Object.keys(F).length===0&&delete i[N]}}}function E(){O(),o=!0,s!==r&&(s=r,f(s.object))}function O(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:E,resetDefaultState:O,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:_,disableUnusedAttributes:v}}function Zg(n,e,t){let i;function r(f){i=f}function s(f,d){n.drawArrays(i,f,d),t.update(d,i,1)}function o(f,d,a){a!==0&&(n.drawArraysInstanced(i,f,d,a),t.update(d,i,a))}function l(f,d,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,d,0,a);let h=0;for(let p=0;p<a;p++)h+=d[p];t.update(h,i,1)}function u(f,d,a,c){if(a===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<f.length;p++)o(f[p],d[p],c[p]);else{h.multiDrawArraysInstancedWEBGL(i,f,0,d,0,c,0,a);let p=0;for(let g=0;g<a;g++)p+=d[g]*c[g];t.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function qg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==vn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){const y=R===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==cn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==gn&&!y)}function u(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const d=u(f);d!==f&&(Ie("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);const a=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:a,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:A,samples:w}}function Yg(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ui,l=new Oe,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(a,c){const h=a.length!==0||c||i!==0||r;return r=c,i=a.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(a,c){t=d(a,c,0)},this.setState=function(a,c,h){const p=a.clippingPlanes,g=a.clipIntersection,_=a.clipShadows,m=n.get(a);if(!r||p===null||p.length===0||s&&!_)s?d(null):f();else{const v=s?0:i,S=v*4;let b=m.clippingState||null;u.value=b,b=d(p,c,S,h);for(let A=0;A!==S;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function f(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(a,c,h,p){const g=a!==null?a.length:0;let _=null;if(g!==0){if(_=u.value,p!==!0||_===null){const m=h+g*4,v=c.matrixWorldInverse;l.getNormalMatrix(v),(_===null||_.length<m)&&(_=new Float32Array(m));for(let S=0,b=h;S!==g;++S,b+=4)o.copy(a[S]).applyMatrix4(v,l),o.normal.toArray(_,b),_[b+3]=o.constant}u.value=_,u.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}const mi=4,Pu=[.125,.215,.35,.446,.526,.582],zi=20,jg=256,Qr=new Ph,Iu=new $e;let wa=null,Aa=0,Ta=0,Ra=!1;const Jg=new P;class Lu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:l=Jg}=s;wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,i,r,u,l),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(wa,Aa,Ta),this._renderer.xr.enabled=Ra,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:qn,format:vn,colorSpace:Pr,depthBuffer:!1},r=Du(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Kg(s)),this._blurMaterial=ev(s,e,t),this._ggxMaterial=Qg(s,e,t)}return r}_compileMaterial(e){const t=new ut(new Mt,e);this._renderer.compile(t,Qr)}_sceneToCubeUV(e,t,i,r,s){const u=new sn(90,1,t,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],a=this._renderer,c=a.autoClear,h=a.toneMapping;a.getClearColor(Iu),a.toneMapping=Rn,a.autoClear=!1,a.state.buffers.depth.getReversed()&&(a.setRenderTarget(r),a.clearDepth(),a.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new bi,new rn({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,_=g.material;let m=!1;const v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,m=!0):(_.color.copy(Iu),m=!0);for(let S=0;S<6;S++){const b=S%3;b===0?(u.up.set(0,f[S],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+d[S],s.y,s.z)):b===1?(u.up.set(0,0,f[S]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+d[S],s.z)):(u.up.set(0,f[S],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+d[S]));const A=this._cubeSize;xr(r,b*A,S>2?A:0,A,A),a.setRenderTarget(r),m&&a.render(g,u),a.render(e,u)}a.toneMapping=h,a.autoClear=c,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===qi||e.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const l=s.uniforms;l.envMap.value=e;const u=this._cubeSize;xr(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(o,Qr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,l=this._lodMeshes[i];l.material=o;const u=o.uniforms,f=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),a=Math.sqrt(f*f-d*d),c=0+f*1.25,h=a*c,{_lodMax:p}=this,g=this._sizeLods[i],_=3*g*(i>p-mi?i-p+mi:0),m=4*(this._cubeSize-g);u.envMap.value=e.texture,u.roughness.value=h,u.mipInt.value=p-t,xr(s,_,m,3*g,2*g),r.setRenderTarget(s),r.render(l,Qr),u.envMap.value=s.texture,u.roughness.value=0,u.mipInt.value=p-i,xr(e,_,m,3*g,2*g),r.setRenderTarget(e),r.render(l,Qr)}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,l){const u=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&He("blur direction must be either latitudinal or longitudinal!");const d=3,a=this._lodMeshes[r];a.material=f;const c=f.uniforms,h=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*zi-1),g=s/p,_=isFinite(s)?1+Math.floor(d*g):zi;_>zi&&Ie(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${zi}`);const m=[];let v=0;for(let R=0;R<zi;++R){const y=R/g,E=Math.exp(-y*y/2);m.push(E),R===0?v+=E:R<_&&(v+=2*E)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;c.envMap.value=e.texture,c.samples.value=_,c.weights.value=m,c.latitudinal.value=o==="latitudinal",l&&(c.poleAxis.value=l);const{_lodMax:S}=this;c.dTheta.value=p,c.mipInt.value=S-i;const b=this._sizeLods[r],A=3*b*(r>S-mi?r-S+mi:0),w=4*(this._cubeSize-b);xr(t,A,w,3*b,2*b),u.setRenderTarget(t),u.render(a,Qr)}}function Kg(n){const e=[],t=[],i=[];let r=n;const s=n-mi+1+Pu.length;for(let o=0;o<s;o++){const l=Math.pow(2,r);e.push(l);let u=1/l;o>n-mi?u=Pu[o-n+mi-1]:o===0&&(u=0),t.push(u);const f=1/(l-2),d=-f,a=1+f,c=[d,d,a,d,a,a,d,d,a,a,d,a],h=6,p=6,g=3,_=2,m=1,v=new Float32Array(g*p*h),S=new Float32Array(_*p*h),b=new Float32Array(m*p*h);for(let w=0;w<h;w++){const R=w%3*2/3-1,y=w>2?0:-1,E=[R,y,0,R+2/3,y,0,R+2/3,y+1,0,R,y,0,R+2/3,y+1,0,R,y+1,0];v.set(E,g*p*w),S.set(c,_*p*w);const O=[w,w,w,w,w,w];b.set(O,m*p*w)}const A=new Mt;A.setAttribute("position",new qt(v,g)),A.setAttribute("uv",new qt(S,_)),A.setAttribute("faceIndex",new qt(b,m)),i.push(new ut(A,null)),r>mi&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Du(n,e,t){const i=new Cn(n,e,t);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Qg(n,e,t){return new tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:jg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Go(),fragmentShader:`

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

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ev(n,e,t){const i=new Float32Array(zi),r=new P(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Uu(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Nu(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Go(){return`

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
	`}class Lh extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bi(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Xn});s.uniforms.tEquirect.value=t;const o=new ut(r,s),l=t.minFilter;return t.minFilter===ki&&(t.minFilter=kt),new o_(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}function tv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(c,h=!1){return c==null?null:h?o(c):s(c)}function s(c){if(c&&c.isTexture){const h=c.mapping;if(h===Yo||h===jo)if(e.has(c)){const p=e.get(c).texture;return l(p,c.mapping)}else{const p=c.image;if(p&&p.height>0){const g=new Lh(p.height);return g.fromEquirectangularTexture(n,c),e.set(c,g),c.addEventListener("dispose",f),l(g.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture){const h=c.mapping,p=h===Yo||h===jo,g=h===qi||h===Rr;if(p||g){let _=t.get(c);const m=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new Lu(n)),_=p?i.fromEquirectangular(c,_):i.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),_.texture;if(_!==void 0)return _.texture;{const v=c.image;return p&&v&&v.height>0||g&&v&&u(v)?(i===null&&(i=new Lu(n)),_=p?i.fromEquirectangular(c):i.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),c.addEventListener("dispose",d),_.texture):null}}}return c}function l(c,h){return h===Yo?c.mapping=qi:h===jo&&(c.mapping=Rr),c}function u(c){let h=0;const p=6;for(let g=0;g<p;g++)c[g]!==void 0&&h++;return h===p}function f(c){const h=c.target;h.removeEventListener("dispose",f);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(c){const h=c.target;h.removeEventListener("dispose",d);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function a(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:a}}function nv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&To("WebGLRenderer: "+i+" extension not supported."),r}}}function iv(n,e,t,i){const r={},s=new WeakMap;function o(a){const c=a.target;c.index!==null&&e.remove(c.index);for(const p in c.attributes)e.remove(c.attributes[p]);c.removeEventListener("dispose",o),delete r[c.id];const h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function l(a,c){return r[c.id]===!0||(c.addEventListener("dispose",o),r[c.id]=!0,t.memory.geometries++),c}function u(a){const c=a.attributes;for(const h in c)e.update(c[h],n.ARRAY_BUFFER)}function f(a){const c=[],h=a.index,p=a.attributes.position;let g=0;if(p===void 0)return;if(h!==null){const v=h.array;g=h.version;for(let S=0,b=v.length;S<b;S+=3){const A=v[S+0],w=v[S+1],R=v[S+2];c.push(A,w,w,R,R,A)}}else{const v=p.array;g=p.version;for(let S=0,b=v.length/3-1;S<b;S+=3){const A=S+0,w=S+1,R=S+2;c.push(A,w,w,R,R,A)}}const _=new(p.count>=65535?gh:_h)(c,1);_.version=g;const m=s.get(a);m&&e.remove(m),s.set(a,_)}function d(a){const c=s.get(a);if(c){const h=a.index;h!==null&&c.version<h.version&&f(a)}else f(a);return s.get(a)}return{get:l,update:u,getWireframeAttribute:d}}function rv(n,e,t){let i;function r(c){i=c}let s,o;function l(c){s=c.type,o=c.bytesPerElement}function u(c,h){n.drawElements(i,h,s,c*o),t.update(h,i,1)}function f(c,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,c*o,p),t.update(h,i,p))}function d(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,c,0,p);let _=0;for(let m=0;m<p;m++)_+=h[m];t.update(_,i,1)}function a(c,h,p,g){if(p===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<c.length;m++)f(c[m]/o,h[m],g[m]);else{_.multiDrawElementsInstancedWEBGL(i,h,0,s,c,0,g,0,p);let m=0;for(let v=0;v<p;v++)m+=h[v]*g[v];t.update(m,i,1)}}this.setMode=r,this.setIndex=l,this.render=u,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=a}function sv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ov(n,e,t){const i=new WeakMap,r=new _t;function s(o,l,u){const f=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,a=d!==void 0?d.length:0;let c=i.get(l);if(c===void 0||c.count!==a){let E=function(){R.dispose(),i.delete(l),l.removeEventListener("dispose",E)};c!==void 0&&c.texture.dispose();const h=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[];let S=0;h===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let b=l.attributes.position.count*S,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*A*4*a),R=new ph(w,b,A,a);R.type=gn,R.needsUpdate=!0;const y=S*4;for(let O=0;O<a;O++){const C=_[O],N=m[O],F=v[O],k=b*A*4*O;for(let G=0;G<C.count;G++){const B=G*y;h===!0&&(r.fromBufferAttribute(C,G),w[k+B+0]=r.x,w[k+B+1]=r.y,w[k+B+2]=r.z,w[k+B+3]=0),p===!0&&(r.fromBufferAttribute(N,G),w[k+B+4]=r.x,w[k+B+5]=r.y,w[k+B+6]=r.z,w[k+B+7]=0),g===!0&&(r.fromBufferAttribute(F,G),w[k+B+8]=r.x,w[k+B+9]=r.y,w[k+B+10]=r.z,w[k+B+11]=F.itemSize===4?r.w:1)}}c={count:a,texture:R,size:new te(b,A)},i.set(l,c),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let g=0;g<f.length;g++)h+=f[g];const p=l.morphTargetsRelative?1:1-h;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",f)}u.getUniforms().setValue(n,"morphTargetsTexture",c.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:s}}function av(n,e,t,i,r){let s=new WeakMap;function o(f){const d=r.render.frame,a=f.geometry,c=e.get(f,a);if(s.get(c)!==d&&(e.update(c),s.set(c,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),s.get(f)!==d&&(t.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,n.ARRAY_BUFFER),s.set(f,d))),f.isSkinnedMesh){const h=f.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return c}function l(){s=new WeakMap}function u(f){const d=f.target;d.removeEventListener("dispose",u),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:l}}const cv={[Qf]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[sh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function lv(n,e,t,i,r){const s=new Cn(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),o=new Cn(e,t,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Mt;l.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new rt([0,2,0,0,2,0],2));const u=new Km({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ut(l,u),d=new Ph(-1,1,1,-1,0,1);let a=null,c=null,h=!1,p,g=null,_=[],m=!1;this.setSize=function(v,S){s.setSize(v,S),o.setSize(v,S);for(let b=0;b<_.length;b++){const A=_[b];A.setSize&&A.setSize(v,S)}},this.setEffects=function(v){_=v,m=_.length>0&&_[0].isRenderPass===!0;const S=s.width,b=s.height;for(let A=0;A<_.length;A++){const w=_[A];w.setSize&&w.setSize(S,b)}},this.begin=function(v,S){if(h||v.toneMapping===Rn&&_.length===0)return!1;if(g=S,S!==null){const b=S.width,A=S.height;(s.width!==b||s.height!==A)&&this.setSize(b,A)}return m===!1&&v.setRenderTarget(s),p=v.toneMapping,v.toneMapping=Rn,!0},this.hasRenderPass=function(){return m},this.end=function(v,S){v.toneMapping=p,h=!0;let b=s,A=o;for(let w=0;w<_.length;w++){const R=_[w];if(R.enabled!==!1&&(R.render(v,A,b,S),R.needsSwap!==!1)){const y=b;b=A,A=y}}if(a!==v.outputColorSpace||c!==v.toneMapping){a=v.outputColorSpace,c=v.toneMapping,u.defines={},Xe.getTransfer(a)===Qe&&(u.defines.SRGB_TRANSFER="");const w=cv[c];w&&(u.defines[w]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(g),v.render(f,d),g=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){s.dispose(),o.dispose(),l.dispose(),u.dispose()}}const Dh=new Ut,Uc=new bs(1,1),Uh=new ph,Nh=new um,Oh=new bh,Ou=[],Fu=[],zu=new Float32Array(16),ku=new Float32Array(9),Bu=new Float32Array(4);function Br(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ou[r];if(s===void 0&&(s=new Float32Array(r),Ou[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(s,l)}return s}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ho(n,e){let t=Fu[e];t===void 0&&(t=new Int32Array(e),Fu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function uv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Bu.set(i),n.uniformMatrix2fv(this.addr,!1,Bu),wt(t,i)}}function mv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;ku.set(i),n.uniformMatrix3fv(this.addr,!1,ku),wt(t,i)}}function _v(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;zu.set(i),n.uniformMatrix4fv(this.addr,!1,zu),wt(t,i)}}function gv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function Sv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function Mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function Ev(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function wv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Uc.compareFunction=t.isReversedDepthBuffer()?rl:il,s=Uc):s=Dh,t.setTexture2D(e||s,r)}function Av(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Nh,r)}function Tv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Oh,r)}function Rv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Uh,r)}function Cv(n){switch(n){case 5126:return uv;case 35664:return fv;case 35665:return hv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return _v;case 5124:case 35670:return gv;case 35667:case 35671:return vv;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return Sv;case 36294:return bv;case 36295:return Mv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(n,e){n.uniform1fv(this.addr,e)}function Iv(n,e){const t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function Lv(n,e){const t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function Dv(n,e){const t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function Uv(n,e){const t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nv(n,e){const t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ov(n,e){const t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fv(n,e){n.uniform1iv(this.addr,e)}function zv(n,e){n.uniform2iv(this.addr,e)}function kv(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function Vv(n,e){n.uniform1uiv(this.addr,e)}function Gv(n,e){n.uniform2uiv(this.addr,e)}function Hv(n,e){n.uniform3uiv(this.addr,e)}function Wv(n,e){n.uniform4uiv(this.addr,e)}function Xv(n,e,t){const i=this.cache,r=e.length,s=Ho(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Uc:o=Dh;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||o,s[l])}function $v(n,e,t){const i=this.cache,r=e.length,s=Ho(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Nh,s[o])}function Zv(n,e,t){const i=this.cache,r=e.length,s=Ho(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Oh,s[o])}function qv(n,e,t){const i=this.cache,r=e.length,s=Ho(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Uh,s[o])}function Yv(n){switch(n){case 5126:return Pv;case 35664:return Iv;case 35665:return Lv;case 35666:return Dv;case 35674:return Uv;case 35675:return Nv;case 35676:return Ov;case 5124:case 35670:return Fv;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Bv;case 5125:return Vv;case 36294:return Gv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return qv}}class jv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cv(t.type)}}class Jv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}}class Kv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,t[l.id],i)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function Vu(n,e){n.seq.push(e),n.map[e.id]=e}function Qv(n,e,t){const i=n.name,r=i.length;for(Ca.lastIndex=0;;){const s=Ca.exec(i),o=Ca.lastIndex;let l=s[1];const u=s[2]==="]",f=s[3];if(u&&(l=l|0),f===void 0||f==="["&&o+2===r){Vu(t,f===void 0?new jv(l,n,e):new Jv(l,n,e));break}else{let a=t.map[l];a===void 0&&(a=new Kv(l),Vu(t,a)),t=a}}}class vo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);Qv(l,u,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const l=t[s],u=i[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Gu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ex=37297;let tx=0;function nx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}const Hu=new Oe;function ix(n){Xe._getMatrix(Hu,Xe.workingColorSpace,n);const e=`mat3( ${Hu.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(n)){case Eo:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+nx(n.getShaderSource(e),l)}else return s}function rx(n,e){const t=ix(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const sx={[Qf]:"Linear",[eh]:"Reinhard",[th]:"Cineon",[nh]:"ACESFilmic",[rh]:"AgX",[sh]:"Neutral",[ih]:"Custom"};function ox(n,e){const t=sx[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const io=new P;function ax(){Xe.getLuminanceCoefficients(io);const n=io.x.toFixed(4),e=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function lx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ux(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function os(n){return n!==""}function Xu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(n){return n.replace(fx,dx)}const hx=new Map;function dx(n,e){let t=ze[e];if(t===void 0){const i=hx.get(e);if(i!==void 0)t=ze[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}const px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(n){return n.replace(px,mx)}function mx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const _x={[ho]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function gx(n){return _x[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vx={[qi]:"ENVMAP_TYPE_CUBE",[Rr]:"ENVMAP_TYPE_CUBE",[Bo]:"ENVMAP_TYPE_CUBE_UV"};function xx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":vx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const yx={[Rr]:"ENVMAP_MODE_REFRACTION"};function Sx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bx={[Kf]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function Mx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":bx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ex(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function wx(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const u=gx(t),f=xx(t),d=Sx(t),a=Mx(t),c=Ex(t),h=cx(t),p=lx(s),g=r.createProgram();let _,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(os).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(os).join(`
`),m.length>0&&(m+=`
`)):(_=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),m=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMap?"#define "+a:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Rn?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),o=Nc(o),o=Xu(o,t),o=$u(o,t),l=Nc(l),l=Xu(l,t),l=$u(l,t),o=Zu(o),l=Zu(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=v+_+o,b=v+m+l,A=Gu(r,r.VERTEX_SHADER,S),w=Gu(r,r.FRAGMENT_SHADER,b);r.attachShader(g,A),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(C){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(g)||"",F=r.getShaderInfoLog(A)||"",k=r.getShaderInfoLog(w)||"",G=N.trim(),B=F.trim(),H=k.trim();let ee=!0,J=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,A,w);else{const he=Wu(r,A,"vertex"),ge=Wu(r,w,"fragment");He("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+he+`
`+ge)}else G!==""?Ie("WebGLProgram: Program Info Log:",G):(B===""||H==="")&&(J=!1);J&&(C.diagnostics={runnable:ee,programLog:G,vertexShader:{log:B,prefix:_},fragmentShader:{log:H,prefix:m}})}r.deleteShader(A),r.deleteShader(w),y=new vo(r,g),E=ux(r,g)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(g,ex)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}let Ax=0;class Tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Rx(e),t.set(e,i)),i}}class Rx{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}}function Cx(n,e,t,i,r,s){const o=new al,l=new Tx,u=new Set,f=[],d=new Map,a=i.logarithmicDepthBuffer;let c=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return u.add(y),y===0?"uv":`uv${y}`}function g(y,E,O,C,N){const F=C.fog,k=N.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||G,B),ee=H&&H.mapping===Bo?H.image.height:null,J=h[y.type];y.precision!==null&&(c=i.getMaxPrecision(y.precision),c!==y.precision&&Ie("WebGLProgram.getParameters:",y.precision,"not supported, using",c,"instead."));const he=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ge=he!==void 0?he.length:0;let pe=0;k.morphAttributes.position!==void 0&&(pe=1),k.morphAttributes.normal!==void 0&&(pe=2),k.morphAttributes.color!==void 0&&(pe=3);let Fe,ht,ft,q;if(J){const Ke=En[J];Fe=Ke.vertexShader,ht=Ke.fragmentShader}else Fe=y.vertexShader,ht=y.fragmentShader,l.update(y),ft=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);const re=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,Le=!!y.map,At=!!y.matcap,We=!!H,Je=!!y.aoMap,st=!!y.lightMap,ke=!!y.bumpMap,gt=!!y.normalMap,I=!!y.displacementMap,St=!!y.emissiveMap,Ye=!!y.metalnessMap,ct=!!y.roughnessMap,Me=y.anisotropy>0,T=y.clearcoat>0,x=y.dispersion>0,D=y.iridescence>0,Z=y.sheen>0,j=y.transmission>0,$=Me&&!!y.anisotropyMap,ve=T&&!!y.clearcoatMap,se=T&&!!y.clearcoatNormalMap,Te=T&&!!y.clearcoatRoughnessMap,Pe=D&&!!y.iridescenceMap,K=D&&!!y.iridescenceThicknessMap,ne=Z&&!!y.sheenColorMap,xe=Z&&!!y.sheenRoughnessMap,Se=!!y.specularMap,de=!!y.specularColorMap,Be=!!y.specularIntensityMap,L=j&&!!y.transmissionMap,oe=j&&!!y.thicknessMap,ie=!!y.gradientMap,_e=!!y.alphaMap,Q=y.alphaTest>0,X=!!y.alphaHash,ye=!!y.extensions;let De=Rn;y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(De=n.toneMapping);const lt={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:Fe,fragmentShader:ht,defines:y.defines,customVertexShaderID:ft,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:c,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Pr,alphaToCoverage:!!y.alphaToCoverage,map:Le,matcap:At,envMap:We,envMapMode:We&&H.mapping,envMapCubeUVHeight:ee,aoMap:Je,lightMap:st,bumpMap:ke,normalMap:gt,displacementMap:I,emissiveMap:St,normalMapObjectSpace:gt&&y.normalMapType===Lp,normalMapTangentSpace:gt&&y.normalMapType===Ip,metalnessMap:Ye,roughnessMap:ct,anisotropy:Me,anisotropyMap:$,clearcoat:T,clearcoatMap:ve,clearcoatNormalMap:se,clearcoatRoughnessMap:Te,dispersion:x,iridescence:D,iridescenceMap:Pe,iridescenceThicknessMap:K,sheen:Z,sheenColorMap:ne,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:de,specularIntensityMap:Be,transmission:j,transmissionMap:L,thicknessMap:oe,gradientMap:ie,opaque:y.transparent===!1&&y.blending===Sr&&y.alphaToCoverage===!1,alphaMap:_e,alphaTest:Q,alphaHash:X,combine:y.combine,mapUv:Le&&p(y.map.channel),aoMapUv:Je&&p(y.aoMap.channel),lightMapUv:st&&p(y.lightMap.channel),bumpMapUv:ke&&p(y.bumpMap.channel),normalMapUv:gt&&p(y.normalMap.channel),displacementMapUv:I&&p(y.displacementMap.channel),emissiveMapUv:St&&p(y.emissiveMap.channel),metalnessMapUv:Ye&&p(y.metalnessMap.channel),roughnessMapUv:ct&&p(y.roughnessMap.channel),anisotropyMapUv:$&&p(y.anisotropyMap.channel),clearcoatMapUv:ve&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:se&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:K&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(y.sheenRoughnessMap.channel),specularMapUv:Se&&p(y.specularMap.channel),specularColorMapUv:de&&p(y.specularColorMap.channel),specularIntensityMapUv:Be&&p(y.specularIntensityMap.channel),transmissionMapUv:L&&p(y.transmissionMap.channel),thicknessMapUv:oe&&p(y.thicknessMap.channel),alphaMapUv:_e&&p(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(gt||Me),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Le||_e),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:a,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:pe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:Le&&y.map.isVideoTexture===!0&&Xe.getTransfer(y.map.colorSpace)===Qe,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(y.emissiveMap.colorSpace)===Qe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===an,flipSided:y.side===Zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ye&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&y.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return lt.vertexUv1s=u.has(1),lt.vertexUv2s=u.has(2),lt.vertexUv3s=u.has(3),u.clear(),lt}function _(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const O in y.defines)E.push(O),E.push(y.defines[O]);return y.isRawShaderMaterial===!1&&(m(E,y),v(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function v(y,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const E=h[y.type];let O;if(E){const C=En[E];O=Ym.clone(C.uniforms)}else O=y.uniforms;return O}function b(y,E){let O=d.get(E);return O!==void 0?++O.usedTimes:(O=new wx(n,E,y,r),f.push(O),d.set(E,O)),O}function A(y){if(--y.usedTimes===0){const E=f.indexOf(y);f[E]=f[f.length-1],f.pop(),d.delete(y.cacheKey),y.destroy()}}function w(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:S,acquireProgram:b,releaseProgram:A,releaseShaderCache:w,programs:f,dispose:R}}function Px(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function r(o,l,u){n.get(o)[l]=u}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Yu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ju(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(c){let h=0;return c.isInstancedMesh&&(h+=2),c.isSkinnedMesh&&(h+=1),h}function l(c,h,p,g,_,m){let v=n[e];return v===void 0?(v={id:c.id,object:c,geometry:h,material:p,materialVariant:o(c),groupOrder:g,renderOrder:c.renderOrder,z:_,group:m},n[e]=v):(v.id=c.id,v.object=c,v.geometry=h,v.material=p,v.materialVariant=o(c),v.groupOrder=g,v.renderOrder=c.renderOrder,v.z=_,v.group=m),e++,v}function u(c,h,p,g,_,m){const v=l(c,h,p,g,_,m);p.transmission>0?i.push(v):p.transparent===!0?r.push(v):t.push(v)}function f(c,h,p,g,_,m){const v=l(c,h,p,g,_,m);p.transmission>0?i.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function d(c,h){t.length>1&&t.sort(c||Ix),i.length>1&&i.sort(h||Yu),r.length>1&&r.sort(h||Yu)}function a(){for(let c=e,h=n.length;c<h;c++){const p=n[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:u,unshift:f,finish:a,sort:d}}function Lx(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new ju,n.set(i,[o])):r>=s.length?(o=new ju,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Dx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new $e};break;case"SpotLight":t={position:new P,direction:new P,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Ux(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Nx=0;function Ox(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fx(n){const e=new Dx,t=Ux(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new P);const r=new P,s=new at,o=new at;function l(f){let d=0,a=0,c=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let h=0,p=0,g=0,_=0,m=0,v=0,S=0,b=0,A=0,w=0,R=0;f.sort(Ox);for(let E=0,O=f.length;E<O;E++){const C=f[E],N=C.color,F=C.intensity,k=C.distance;let G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Cr?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)d+=N.r*F,a+=N.g*F,c+=N.b*F;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],F);R++}else if(C.isDirectionalLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,ee=t.get(C);ee.shadowIntensity=H.intensity,ee.shadowBias=H.bias,ee.shadowNormalBias=H.normalBias,ee.shadowRadius=H.radius,ee.shadowMapSize=H.mapSize,i.directionalShadow[h]=ee,i.directionalShadowMap[h]=G,i.directionalShadowMatrix[h]=C.shadow.matrix,v++}i.directional[h]=B,h++}else if(C.isSpotLight){const B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(N).multiplyScalar(F),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[g]=B;const H=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,H.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[g]=H.matrix,C.castShadow){const ee=t.get(C);ee.shadowIntensity=H.intensity,ee.shadowBias=H.bias,ee.shadowNormalBias=H.normalBias,ee.shadowRadius=H.radius,ee.shadowMapSize=H.mapSize,i.spotShadow[g]=ee,i.spotShadowMap[g]=G,b++}g++}else if(C.isRectAreaLight){const B=e.get(C);B.color.copy(N).multiplyScalar(F),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=B,_++}else if(C.isPointLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const H=C.shadow,ee=t.get(C);ee.shadowIntensity=H.intensity,ee.shadowBias=H.bias,ee.shadowNormalBias=H.normalBias,ee.shadowRadius=H.radius,ee.shadowMapSize=H.mapSize,ee.shadowCameraNear=H.camera.near,ee.shadowCameraFar=H.camera.far,i.pointShadow[p]=ee,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=C.shadow.matrix,S++}i.point[p]=B,p++}else if(C.isHemisphereLight){const B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(F),B.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[m]=B,m++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=a,i.ambient[2]=c;const y=i.hash;(y.directionalLength!==h||y.pointLength!==p||y.spotLength!==g||y.rectAreaLength!==_||y.hemiLength!==m||y.numDirectionalShadows!==v||y.numPointShadows!==S||y.numSpotShadows!==b||y.numSpotMaps!==A||y.numLightProbes!==R)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=_,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=b+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,y.directionalLength=h,y.pointLength=p,y.spotLength=g,y.rectAreaLength=_,y.hemiLength=m,y.numDirectionalShadows=v,y.numPointShadows=S,y.numSpotShadows=b,y.numSpotMaps=A,y.numLightProbes=R,i.version=Nx++)}function u(f,d){let a=0,c=0,h=0,p=0,g=0;const _=d.matrixWorldInverse;for(let m=0,v=f.length;m<v;m++){const S=f[m];if(S.isDirectionalLight){const b=i.directional[a];b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),a++}else if(S.isSpotLight){const b=i.spot[h];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),h++}else if(S.isRectAreaLight){const b=i.rectArea[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(_),o.identity(),s.copy(S.matrixWorld),s.premultiply(_),o.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){const b=i.point[c];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(_),c++}else if(S.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(_),g++}}}return{setup:l,setupView:u,state:i}}function Ju(n){const e=new Fx(n),t=[],i=[];function r(d){f.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function o(d){i.push(d)}function l(){e.setup(t)}function u(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o}}function zx(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new Ju(n),e.set(r,[l])):s>=o.length?(l=new Ju(n),o.push(l)):l=o[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vx=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Gx=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ku=new at,es=new P,Pa=new P;function Hx(n,e,t){let i=new Sh;const r=new te,s=new te,o=new _t,l=new Qm,u=new e_,f={},d=t.maxTextureSize,a={[gi]:Zt,[Zt]:gi,[an]:an},c=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:kx,fragmentShader:Bx}),h=c.clone();h.defines.HORIZONTAL_PASS=1;const p=new Mt;p.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ut(p,c),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let m=this.type;this.render=function(w,R,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===cp&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ho);const E=n.getRenderTarget(),O=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Xn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=m!==this.type;F&&R.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=w.length;k<G;k++){const B=w[k],H=B.shadow;if(H===void 0){Ie("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ee=H.getFrameExtents();r.multiply(ee),s.copy(H.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ee.x),r.x=s.x*ee.x,H.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ee.y),r.y=s.y*ee.y,H.mapSize.y=s.y));const J=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===rs){if(B.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Cn(r.x,r.y,{format:Cr,type:qn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new bs(r.x,r.y,gn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=Yn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt}else B.isPointLight?(H.map=new Lh(r.x),H.map.depthTexture=new Lm(r.x,Pn)):(H.map=new Cn(r.x,r.y),H.map.depthTexture=new bs(r.x,r.y,Pn)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=Yn,this.type===ho?(H.map.depthTexture.compareFunction=J?rl:il,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt);H.camera.updateProjectionMatrix()}const he=H.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<he;ge++){if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(H.map),n.clear());const pe=H.getViewport(ge);o.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),N.viewport(o)}if(B.isPointLight){const pe=H.camera,Fe=H.matrix,ht=B.distance||pe.far;ht!==pe.far&&(pe.far=ht,pe.updateProjectionMatrix()),es.setFromMatrixPosition(B.matrixWorld),pe.position.copy(es),Pa.copy(pe.position),Pa.add(Vx[ge]),pe.up.copy(Gx[ge]),pe.lookAt(Pa),pe.updateMatrixWorld(),Fe.makeTranslation(-es.x,-es.y,-es.z),Ku.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ku,pe.coordinateSystem,pe.reversedDepth)}else H.updateMatrices(B);i=H.getFrustum(),b(R,y,H.camera,B,this.type)}H.isPointLightShadow!==!0&&this.type===rs&&v(H,y),H.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(E,O,C)};function v(w,R){const y=e.update(g);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Cn(r.x,r.y,{format:Cr,type:qn})),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,y,c,g,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,y,h,g,null)}function S(w,R,y,E){let O=null;const C=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)O=C;else if(O=y.isPointLight===!0?u:l,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=O.uuid,F=R.uuid;let k=f[N];k===void 0&&(k={},f[N]=k);let G=k[F];G===void 0&&(G=O.clone(),k[F]=G,R.addEventListener("dispose",A)),O=G}if(O.visible=R.visible,O.wireframe=R.wireframe,E===rs?O.side=R.shadowSide!==null?R.shadowSide:R.side:O.side=R.shadowSide!==null?R.shadowSide:a[R.side],O.alphaMap=R.alphaMap,O.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,O.map=R.map,O.clipShadows=R.clipShadows,O.clippingPlanes=R.clippingPlanes,O.clipIntersection=R.clipIntersection,O.displacementMap=R.displacementMap,O.displacementScale=R.displacementScale,O.displacementBias=R.displacementBias,O.wireframeLinewidth=R.wireframeLinewidth,O.linewidth=R.linewidth,y.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const N=n.properties.get(O);N.light=y}return O}function b(w,R,y,E,O){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===rs)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const F=e.update(w),k=w.material;if(Array.isArray(k)){const G=F.groups;for(let B=0,H=G.length;B<H;B++){const ee=G[B],J=k[ee.materialIndex];if(J&&J.visible){const he=S(w,J,E,O);w.onBeforeShadow(n,w,R,y,F,he,ee),n.renderBufferDirect(y,null,F,he,w,ee),w.onAfterShadow(n,w,R,y,F,he,ee)}}}else if(k.visible){const G=S(w,k,E,O);w.onBeforeShadow(n,w,R,y,F,G,null),n.renderBufferDirect(y,null,F,G,w,null),w.onAfterShadow(n,w,R,y,F,G,null)}}const N=w.children;for(let F=0,k=N.length;F<k;F++)b(N[F],R,y,E,O)}function A(w){w.target.removeEventListener("dispose",A);for(const y in f){const E=f[y],O=w.target.uuid;O in E&&(E[O].dispose(),delete E[O])}}}function Wx(n,e){function t(){let L=!1;const oe=new _t;let ie=null;const _e=new _t(0,0,0,0);return{setMask:function(Q){ie!==Q&&!L&&(n.colorMask(Q,Q,Q,Q),ie=Q)},setLocked:function(Q){L=Q},setClear:function(Q,X,ye,De,lt){lt===!0&&(Q*=De,X*=De,ye*=De),oe.set(Q,X,ye,De),_e.equals(oe)===!1&&(n.clearColor(Q,X,ye,De),_e.copy(oe))},reset:function(){L=!1,ie=null,_e.set(-1,0,0,0)}}}function i(){let L=!1,oe=!1,ie=null,_e=null,Q=null;return{setReversed:function(X){if(oe!==X){const ye=e.get("EXT_clip_control");X?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),oe=X;const De=Q;Q=null,this.setClear(De)}},getReversed:function(){return oe},setTest:function(X){X?re(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(X){ie!==X&&!L&&(n.depthMask(X),ie=X)},setFunc:function(X){if(oe&&(X=Gp[X]),_e!==X){switch(X){case Wa:n.depthFunc(n.NEVER);break;case Xa:n.depthFunc(n.ALWAYS);break;case $a:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case Za:n.depthFunc(n.EQUAL);break;case qa:n.depthFunc(n.GEQUAL);break;case Ya:n.depthFunc(n.GREATER);break;case ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=X}},setLocked:function(X){L=X},setClear:function(X){Q!==X&&(Q=X,oe&&(X=1-X),n.clearDepth(X))},reset:function(){L=!1,ie=null,_e=null,Q=null,oe=!1}}}function r(){let L=!1,oe=null,ie=null,_e=null,Q=null,X=null,ye=null,De=null,lt=null;return{setTest:function(Ke){L||(Ke?re(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(Ke){oe!==Ke&&!L&&(n.stencilMask(Ke),oe=Ke)},setFunc:function(Ke,Ln,Dn){(ie!==Ke||_e!==Ln||Q!==Dn)&&(n.stencilFunc(Ke,Ln,Dn),ie=Ke,_e=Ln,Q=Dn)},setOp:function(Ke,Ln,Dn){(X!==Ke||ye!==Ln||De!==Dn)&&(n.stencilOp(Ke,Ln,Dn),X=Ke,ye=Ln,De=Dn)},setLocked:function(Ke){L=Ke},setClear:function(Ke){lt!==Ke&&(n.clearStencil(Ke),lt=Ke)},reset:function(){L=!1,oe=null,ie=null,_e=null,Q=null,X=null,ye=null,De=null,lt=null}}}const s=new t,o=new i,l=new r,u=new WeakMap,f=new WeakMap;let d={},a={},c=new WeakMap,h=[],p=null,g=!1,_=null,m=null,v=null,S=null,b=null,A=null,w=null,R=new $e(0,0,0),y=0,E=!1,O=null,C=null,N=null,F=null,k=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,H=0;const ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(ee)[1]),B=H>=1):ee.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),B=H>=2);let J=null,he={};const ge=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Fe=new _t().fromArray(ge),ht=new _t().fromArray(pe);function ft(L,oe,ie,_e){const Q=new Uint8Array(4),X=n.createTexture();n.bindTexture(L,X),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<ie;ye++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(oe+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return X}const q={};q[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),re(n.DEPTH_TEST),o.setFunc(Tr),ke(!1),gt(Yl),re(n.CULL_FACE),Je(Xn);function re(L){d[L]!==!0&&(n.enable(L),d[L]=!0)}function ae(L){d[L]!==!1&&(n.disable(L),d[L]=!1)}function Ne(L,oe){return a[L]!==oe?(n.bindFramebuffer(L,oe),a[L]=oe,L===n.DRAW_FRAMEBUFFER&&(a[n.FRAMEBUFFER]=oe),L===n.FRAMEBUFFER&&(a[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ce(L,oe){let ie=h,_e=!1;if(L){ie=c.get(oe),ie===void 0&&(ie=[],c.set(oe,ie));const Q=L.textures;if(ie.length!==Q.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let X=0,ye=Q.length;X<ye;X++)ie[X]=n.COLOR_ATTACHMENT0+X;ie.length=Q.length,_e=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,_e=!0);_e&&n.drawBuffers(ie)}function Le(L){return p!==L?(n.useProgram(L),p=L,!0):!1}const At={[Fi]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[fp]:n.FUNC_REVERSE_SUBTRACT};At[hp]=n.MIN,At[dp]=n.MAX;const We={[pp]:n.ZERO,[mp]:n.ONE,[_p]:n.SRC_COLOR,[Ga]:n.SRC_ALPHA,[bp]:n.SRC_ALPHA_SATURATE,[yp]:n.DST_COLOR,[vp]:n.DST_ALPHA,[gp]:n.ONE_MINUS_SRC_COLOR,[Ha]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[Mp]:n.CONSTANT_COLOR,[Ep]:n.ONE_MINUS_CONSTANT_COLOR,[wp]:n.CONSTANT_ALPHA,[Ap]:n.ONE_MINUS_CONSTANT_ALPHA};function Je(L,oe,ie,_e,Q,X,ye,De,lt,Ke){if(L===Xn){g===!0&&(ae(n.BLEND),g=!1);return}if(g===!1&&(re(n.BLEND),g=!0),L!==lp){if(L!==_||Ke!==E){if((m!==Fi||b!==Fi)&&(n.blendEquation(n.FUNC_ADD),m=Fi,b=Fi),Ke)switch(L){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFunc(n.ONE,n.ONE);break;case jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",L);break}else switch(L){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jl:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",L);break}v=null,S=null,A=null,w=null,R.set(0,0,0),y=0,_=L,E=Ke}return}Q=Q||oe,X=X||ie,ye=ye||_e,(oe!==m||Q!==b)&&(n.blendEquationSeparate(At[oe],At[Q]),m=oe,b=Q),(ie!==v||_e!==S||X!==A||ye!==w)&&(n.blendFuncSeparate(We[ie],We[_e],We[X],We[ye]),v=ie,S=_e,A=X,w=ye),(De.equals(R)===!1||lt!==y)&&(n.blendColor(De.r,De.g,De.b,lt),R.copy(De),y=lt),_=L,E=!1}function st(L,oe){L.side===an?ae(n.CULL_FACE):re(n.CULL_FACE);let ie=L.side===Zt;oe&&(ie=!ie),ke(ie),L.blending===Sr&&L.transparent===!1?Je(Xn):Je(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const _e=L.stencilWrite;l.setTest(_e),_e&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),St(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(L){O!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),O=L)}function gt(L){L!==op?(re(n.CULL_FACE),L!==C&&(L===Yl?n.cullFace(n.BACK):L===ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),C=L}function I(L){L!==N&&(B&&n.lineWidth(L),N=L)}function St(L,oe,ie){L?(re(n.POLYGON_OFFSET_FILL),(F!==oe||k!==ie)&&(F=oe,k=ie,o.getReversed()&&(oe=-oe),n.polygonOffset(oe,ie))):ae(n.POLYGON_OFFSET_FILL)}function Ye(L){L?re(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function ct(L){L===void 0&&(L=n.TEXTURE0+G-1),J!==L&&(n.activeTexture(L),J=L)}function Me(L,oe,ie){ie===void 0&&(J===null?ie=n.TEXTURE0+G-1:ie=J);let _e=he[ie];_e===void 0&&(_e={type:void 0,texture:void 0},he[ie]=_e),(_e.type!==L||_e.texture!==oe)&&(J!==ie&&(n.activeTexture(ie),J=ie),n.bindTexture(L,oe||q[L]),_e.type=L,_e.texture=oe)}function T(){const L=he[J];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function Z(){try{n.texSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function j(){try{n.texSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function ve(){try{n.compressedTexSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function se(){try{n.texStorage2D(...arguments)}catch(L){He("WebGLState:",L)}}function Te(){try{n.texStorage3D(...arguments)}catch(L){He("WebGLState:",L)}}function Pe(){try{n.texImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function K(){try{n.texImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function ne(L){Fe.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Fe.copy(L))}function xe(L){ht.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function Se(L,oe){let ie=f.get(oe);ie===void 0&&(ie=new WeakMap,f.set(oe,ie));let _e=ie.get(L);_e===void 0&&(_e=n.getUniformBlockIndex(oe,L.name),ie.set(L,_e))}function de(L,oe){const _e=f.get(oe).get(L);u.get(oe)!==_e&&(n.uniformBlockBinding(oe,_e,L.__bindingPointIndex),u.set(oe,_e))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},J=null,he={},a={},c=new WeakMap,h=[],p=null,g=!1,_=null,m=null,v=null,S=null,b=null,A=null,w=null,R=new $e(0,0,0),y=0,E=!1,O=null,C=null,N=null,F=null,k=null,Fe.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:re,disable:ae,bindFramebuffer:Ne,drawBuffers:Ce,useProgram:Le,setBlending:Je,setMaterial:st,setFlipSided:ke,setCullFace:gt,setLineWidth:I,setPolygonOffset:St,setScissorTest:Ye,activeTexture:ct,bindTexture:Me,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:D,texImage2D:Pe,texImage3D:K,updateUBOMapping:Se,uniformBlockBinding:de,texStorage2D:se,texStorage3D:Te,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:$,compressedTexSubImage3D:ve,scissor:ne,viewport:xe,reset:Be}}function Xx(n,e,t,i,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new te,d=new WeakMap;let a;const c=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return h?new OffscreenCanvas(T,x):ys("canvas")}function g(T,x,D){let Z=1;const j=Me(T);if((j.width>D||j.height>D)&&(Z=D/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(Z*j.width),ve=Math.floor(Z*j.height);a===void 0&&(a=p($,ve));const se=x?p($,ve):a;return se.width=$,se.height=ve,se.getContext("2d").drawImage(T,0,0,$,ve),Ie("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+ve+")."),se}else return"data"in T&&Ie("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function _(T){return T.generateMipmaps}function m(T){n.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,x,D,Z,j=!1){if(T!==null){if(n[T]!==void 0)return n[T];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===n.RED&&(D===n.FLOAT&&($=n.R32F),D===n.HALF_FLOAT&&($=n.R16F),D===n.UNSIGNED_BYTE&&($=n.R8)),x===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&($=n.R8UI),D===n.UNSIGNED_SHORT&&($=n.R16UI),D===n.UNSIGNED_INT&&($=n.R32UI),D===n.BYTE&&($=n.R8I),D===n.SHORT&&($=n.R16I),D===n.INT&&($=n.R32I)),x===n.RG&&(D===n.FLOAT&&($=n.RG32F),D===n.HALF_FLOAT&&($=n.RG16F),D===n.UNSIGNED_BYTE&&($=n.RG8)),x===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&($=n.RG8UI),D===n.UNSIGNED_SHORT&&($=n.RG16UI),D===n.UNSIGNED_INT&&($=n.RG32UI),D===n.BYTE&&($=n.RG8I),D===n.SHORT&&($=n.RG16I),D===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&($=n.RGB8UI),D===n.UNSIGNED_SHORT&&($=n.RGB16UI),D===n.UNSIGNED_INT&&($=n.RGB32UI),D===n.BYTE&&($=n.RGB8I),D===n.SHORT&&($=n.RGB16I),D===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&($=n.RGBA8UI),D===n.UNSIGNED_SHORT&&($=n.RGBA16UI),D===n.UNSIGNED_INT&&($=n.RGBA32UI),D===n.BYTE&&($=n.RGBA8I),D===n.SHORT&&($=n.RGBA16I),D===n.INT&&($=n.RGBA32I)),x===n.RGB&&(D===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){const ve=j?Eo:Xe.getTransfer(Z);D===n.FLOAT&&($=n.RGBA32F),D===n.HALF_FLOAT&&($=n.RGBA16F),D===n.UNSIGNED_BYTE&&($=ve===Qe?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(T,x){let D;return T?x===null||x===Pn||x===xs?D=n.DEPTH24_STENCIL8:x===gn?D=n.DEPTH32F_STENCIL8:x===vs&&(D=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Pn||x===xs?D=n.DEPTH_COMPONENT24:x===gn?D=n.DEPTH_COMPONENT32F:x===vs&&(D=n.DEPTH_COMPONENT16),D}function A(T,x){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==Lt&&T.minFilter!==kt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){const x=T.target;x.removeEventListener("dispose",w),y(x),x.isVideoTexture&&d.delete(x)}function R(T){const x=T.target;x.removeEventListener("dispose",R),O(x)}function y(T){const x=i.get(T);if(x.__webglInit===void 0)return;const D=T.source,Z=c.get(D);if(Z){const j=Z[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&E(T),Object.keys(Z).length===0&&c.delete(D)}i.remove(T)}function E(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const D=T.source,Z=c.get(D);delete Z[x.__cacheKey],o.memory.textures--}function O(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let j=0;j<x.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(x.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[Z]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const D=T.textures;for(let Z=0,j=D.length;Z<j;Z++){const $=i.get(D[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(D[Z])}i.remove(T)}let C=0;function N(){C=0}function F(){const T=C;return T>=r.maxTextures&&Ie("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),C+=1,T}function k(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function G(T,x){const D=i.get(T);if(T.isVideoTexture&&Ye(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&D.__version!==T.version){const Z=T.image;if(Z===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{q(D,T,x);return}}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+x)}function B(T,x){const D=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){q(D,T,x);return}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+x)}function H(T,x){const D=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){q(D,T,x);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+x)}function ee(T,x){const D=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&D.__version!==T.version){re(D,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+x)}const J={[Ja]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},he={[Lt]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[ss]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[Jo]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},ge={[Dp]:n.NEVER,[zp]:n.ALWAYS,[Up]:n.LESS,[il]:n.LEQUAL,[Np]:n.EQUAL,[rl]:n.GEQUAL,[Op]:n.GREATER,[Fp]:n.NOTEQUAL};function pe(T,x){if(x.type===gn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===kt||x.magFilter===Jo||x.magFilter===ss||x.magFilter===ki||x.minFilter===kt||x.minFilter===Jo||x.minFilter===ss||x.minFilter===ki)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,J[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,J[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,J[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,he[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ge[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Lt||x.minFilter!==ss&&x.minFilter!==ki||x.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Fe(T,x){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));const Z=x.source;let j=c.get(Z);j===void 0&&(j={},c.set(Z,j));const $=k(x);if($!==T.__cacheKey){j[$]===void 0&&(j[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),j[$].usedTimes++;const ve=j[T.__cacheKey];ve!==void 0&&(j[T.__cacheKey].usedTimes--,ve.usedTimes===0&&E(x)),T.__cacheKey=$,T.__webglTexture=j[$].texture}return D}function ht(T,x,D){return Math.floor(Math.floor(T/D)/x)}function ft(T,x,D,Z){const $=T.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,D,Z,x.data);else{$.sort((K,ne)=>K.start-ne.start);let ve=0;for(let K=1;K<$.length;K++){const ne=$[ve],xe=$[K],Se=ne.start+ne.count,de=ht(xe.start,x.width,4),Be=ht(ne.start,x.width,4);xe.start<=Se+1&&de===Be&&ht(xe.start+xe.count-1,x.width,4)===de?ne.count=Math.max(ne.count,xe.start+xe.count-ne.start):(++ve,$[ve]=xe)}$.length=ve+1;const se=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let K=0,ne=$.length;K<ne;K++){const xe=$[K],Se=Math.floor(xe.start/4),de=Math.ceil(xe.count/4),Be=Se%x.width,L=Math.floor(Se/x.width),oe=de,ie=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Be,L,oe,ie,D,Z,x.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function q(T,x,D){let Z=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=n.TEXTURE_3D);const j=Fe(T,x),$=x.source;t.bindTexture(Z,T.__webglTexture,n.TEXTURE0+D);const ve=i.get($);if($.version!==ve.__version||j===!0){t.activeTexture(n.TEXTURE0+D);const se=Xe.getPrimaries(Xe.workingColorSpace),Te=x.colorSpace===pi?null:Xe.getPrimaries(x.colorSpace),Pe=x.colorSpace===pi||se===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let K=g(x.image,!1,r.maxTextureSize);K=ct(x,K);const ne=s.convert(x.format,x.colorSpace),xe=s.convert(x.type);let Se=S(x.internalFormat,ne,xe,x.colorSpace,x.isVideoTexture);pe(Z,x);let de;const Be=x.mipmaps,L=x.isVideoTexture!==!0,oe=ve.__version===void 0||j===!0,ie=$.dataReady,_e=A(x,K);if(x.isDepthTexture)Se=b(x.format===Bi,x.type),oe&&(L?t.texStorage2D(n.TEXTURE_2D,1,Se,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,Se,K.width,K.height,0,ne,xe,null));else if(x.isDataTexture)if(Be.length>0){L&&oe&&t.texStorage2D(n.TEXTURE_2D,_e,Se,Be[0].width,Be[0].height);for(let Q=0,X=Be.length;Q<X;Q++)de=Be[Q],L?ie&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,de.width,de.height,ne,xe,de.data):t.texImage2D(n.TEXTURE_2D,Q,Se,de.width,de.height,0,ne,xe,de.data);x.generateMipmaps=!1}else L?(oe&&t.texStorage2D(n.TEXTURE_2D,_e,Se,K.width,K.height),ie&&ft(x,K,ne,xe)):t.texImage2D(n.TEXTURE_2D,0,Se,K.width,K.height,0,ne,xe,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Se,Be[0].width,Be[0].height,K.depth);for(let Q=0,X=Be.length;Q<X;Q++)if(de=Be[Q],x.format!==vn)if(ne!==null)if(L){if(ie)if(x.layerUpdates.size>0){const ye=Cu(de.width,de.height,x.format,x.type);for(const De of x.layerUpdates){const lt=de.data.subarray(De*ye/de.data.BYTES_PER_ELEMENT,(De+1)*ye/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,De,de.width,de.height,1,ne,lt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,K.depth,ne,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Se,de.width,de.height,K.depth,0,de.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,K.depth,ne,xe,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,Se,de.width,de.height,K.depth,0,ne,xe,de.data)}else{L&&oe&&t.texStorage2D(n.TEXTURE_2D,_e,Se,Be[0].width,Be[0].height);for(let Q=0,X=Be.length;Q<X;Q++)de=Be[Q],x.format!==vn?ne!==null?L?ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,de.width,de.height,ne,de.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,Se,de.width,de.height,0,de.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ie&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,de.width,de.height,ne,xe,de.data):t.texImage2D(n.TEXTURE_2D,Q,Se,de.width,de.height,0,ne,xe,de.data)}else if(x.isDataArrayTexture)if(L){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Se,K.width,K.height,K.depth),ie)if(x.layerUpdates.size>0){const Q=Cu(K.width,K.height,x.format,x.type);for(const X of x.layerUpdates){const ye=K.data.subarray(X*Q/K.data.BYTES_PER_ELEMENT,(X+1)*Q/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,X,K.width,K.height,1,ne,xe,ye)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ne,xe,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,K.width,K.height,K.depth,0,ne,xe,K.data);else if(x.isData3DTexture)L?(oe&&t.texStorage3D(n.TEXTURE_3D,_e,Se,K.width,K.height,K.depth),ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ne,xe,K.data)):t.texImage3D(n.TEXTURE_3D,0,Se,K.width,K.height,K.depth,0,ne,xe,K.data);else if(x.isFramebufferTexture){if(oe)if(L)t.texStorage2D(n.TEXTURE_2D,_e,Se,K.width,K.height);else{let Q=K.width,X=K.height;for(let ye=0;ye<_e;ye++)t.texImage2D(n.TEXTURE_2D,ye,Se,Q,X,0,ne,xe,null),Q>>=1,X>>=1}}else if(Be.length>0){if(L&&oe){const Q=Me(Be[0]);t.texStorage2D(n.TEXTURE_2D,_e,Se,Q.width,Q.height)}for(let Q=0,X=Be.length;Q<X;Q++)de=Be[Q],L?ie&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ne,xe,de):t.texImage2D(n.TEXTURE_2D,Q,Se,ne,xe,de);x.generateMipmaps=!1}else if(L){if(oe){const Q=Me(K);t.texStorage2D(n.TEXTURE_2D,_e,Se,Q.width,Q.height)}ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,xe,K)}else t.texImage2D(n.TEXTURE_2D,0,Se,ne,xe,K);_(x)&&m(Z),ve.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function re(T,x,D){if(x.image.length!==6)return;const Z=Fe(T,x),j=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+D);const $=i.get(j);if(j.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+D);const ve=Xe.getPrimaries(Xe.workingColorSpace),se=x.colorSpace===pi?null:Xe.getPrimaries(x.colorSpace),Te=x.colorSpace===pi||ve===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Pe=x.isCompressedTexture||x.image[0].isCompressedTexture,K=x.image[0]&&x.image[0].isDataTexture,ne=[];for(let X=0;X<6;X++)!Pe&&!K?ne[X]=g(x.image[X],!0,r.maxCubemapSize):ne[X]=K?x.image[X].image:x.image[X],ne[X]=ct(x,ne[X]);const xe=ne[0],Se=s.convert(x.format,x.colorSpace),de=s.convert(x.type),Be=S(x.internalFormat,Se,de,x.colorSpace),L=x.isVideoTexture!==!0,oe=$.__version===void 0||Z===!0,ie=j.dataReady;let _e=A(x,xe);pe(n.TEXTURE_CUBE_MAP,x);let Q;if(Pe){L&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Be,xe.width,xe.height);for(let X=0;X<6;X++){Q=ne[X].mipmaps;for(let ye=0;ye<Q.length;ye++){const De=Q[ye];x.format!==vn?Se!==null?L?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye,0,0,De.width,De.height,Se,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye,Be,De.width,De.height,0,De.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye,0,0,De.width,De.height,Se,de,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye,Be,De.width,De.height,0,Se,de,De.data)}}}else{if(Q=x.mipmaps,L&&oe){Q.length>0&&_e++;const X=Me(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Be,X.width,X.height)}for(let X=0;X<6;X++)if(K){L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ne[X].width,ne[X].height,Se,de,ne[X].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Be,ne[X].width,ne[X].height,0,Se,de,ne[X].data);for(let ye=0;ye<Q.length;ye++){const lt=Q[ye].image[X].image;L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye+1,0,0,lt.width,lt.height,Se,de,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye+1,Be,lt.width,lt.height,0,Se,de,lt.data)}}else{L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Se,de,ne[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Be,Se,de,ne[X]);for(let ye=0;ye<Q.length;ye++){const De=Q[ye];L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye+1,0,0,Se,de,De.image[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye+1,Be,Se,de,De.image[X])}}}_(x)&&m(n.TEXTURE_CUBE_MAP),$.__version=j.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ae(T,x,D,Z,j,$){const ve=s.convert(D.format,D.colorSpace),se=s.convert(D.type),Te=S(D.internalFormat,ve,se,D.colorSpace),Pe=i.get(x),K=i.get(D);if(K.__renderTarget=x,!Pe.__hasExternalTextures){const ne=Math.max(1,x.width>>$),xe=Math.max(1,x.height>>$);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,$,Te,ne,xe,x.depth,0,ve,se,null):t.texImage2D(j,$,Te,ne,xe,0,ve,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),St(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,K.__webglTexture,0,I(x)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,K.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(T,x,D){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const Z=x.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,$=b(x.stencilBuffer,j),ve=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(x),$,x.width,x.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(x),$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,T)}else{const Z=x.textures;for(let j=0;j<Z.length;j++){const $=Z[j],ve=s.convert($.format,$.colorSpace),se=s.convert($.type),Te=S($.internalFormat,ve,se,$.colorSpace);St(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(x),Te,x.width,x.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(x),Te,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Te,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(T,x,D){const Z=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(x.depthTexture);if(j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z){if(j.__webglInit===void 0&&(j.__webglInit=!0,x.depthTexture.addEventListener("dispose",w)),j.__webglTexture===void 0){j.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),pe(n.TEXTURE_CUBE_MAP,x.depthTexture);const Pe=s.convert(x.depthTexture.format),K=s.convert(x.depthTexture.type);let ne;x.depthTexture.format===Yn?ne=n.DEPTH_COMPONENT24:x.depthTexture.format===Bi&&(ne=n.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ne,x.width,x.height,0,Pe,K,null)}}else G(x.depthTexture,0);const $=j.__webglTexture,ve=I(x),se=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+D:n.TEXTURE_2D,Te=x.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yn)St(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,se,$,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,Te,se,$,0);else if(x.depthTexture.format===Bi)St(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,se,$,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,Te,se,$,0);else throw new Error("Unknown depthTexture format")}function Le(T){const x=i.get(T),D=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=Z}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let Z=0;Z<6;Z++)Ce(x.__webglFramebuffer[Z],T,Z);else{const Z=T.texture.mipmaps;Z&&Z.length>0?Ce(x.__webglFramebuffer[0],T,0):Ce(x.__webglFramebuffer,T,0)}else if(D){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=n.createRenderbuffer(),Ne(x.__webglDepthbuffer[Z],T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,$)}}else{const Z=T.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ne(x.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function At(T,x,D){const Z=i.get(T);x!==void 0&&ae(Z.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Le(T)}function We(T){const x=T.texture,D=i.get(T),Z=i.get(x);T.addEventListener("dispose",R);const j=T.textures,$=T.isWebGLCubeRenderTarget===!0,ve=j.length>1;if(ve||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=x.version,o.memory.textures++),$){D.__webglFramebuffer=[];for(let se=0;se<6;se++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[se]=[];for(let Te=0;Te<x.mipmaps.length;Te++)D.__webglFramebuffer[se][Te]=n.createFramebuffer()}else D.__webglFramebuffer[se]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let se=0;se<x.mipmaps.length;se++)D.__webglFramebuffer[se]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(ve)for(let se=0,Te=j.length;se<Te;se++){const Pe=i.get(j[se]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&St(T)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){const Te=j[se];D.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[se]);const Pe=s.convert(Te.format,Te.colorSpace),K=s.convert(Te.type),ne=S(Te.internalFormat,Pe,K,Te.colorSpace,T.isXRRenderTarget===!0),xe=I(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ne,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,D.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),Ne(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),pe(n.TEXTURE_CUBE_MAP,x);for(let se=0;se<6;se++)if(x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)ae(D.__webglFramebuffer[se][Te],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te);else ae(D.__webglFramebuffer[se],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);_(x)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let se=0,Te=j.length;se<Te;se++){const Pe=j[se],K=i.get(Pe);let ne=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,K.__webglTexture),pe(ne,Pe),ae(D.__webglFramebuffer,T,Pe,n.COLOR_ATTACHMENT0+se,ne,0),_(Pe)&&m(ne)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,Z.__webglTexture),pe(se,x),x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)ae(D.__webglFramebuffer[Te],T,x,n.COLOR_ATTACHMENT0,se,Te);else ae(D.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,se,0);_(x)&&m(se),t.unbindTexture()}T.depthBuffer&&Le(T)}function Je(T){const x=T.textures;for(let D=0,Z=x.length;D<Z;D++){const j=x[D];if(_(j)){const $=v(T),ve=i.get(j).__webglTexture;t.bindTexture($,ve),m($),t.unbindTexture()}}}const st=[],ke=[];function gt(T){if(T.samples>0){if(St(T)===!1){const x=T.textures,D=T.width,Z=T.height;let j=n.COLOR_BUFFER_BIT;const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(T),se=x.length>1;if(se)for(let Pe=0;Pe<x.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const Te=T.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Pe=0;Pe<x.length;Pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Pe]);const K=i.get(x[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,D,Z,0,0,D,Z,j,n.NEAREST),u===!0&&(st.length=0,ke.length=0,st.push(n.COLOR_ATTACHMENT0+Pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(st.push($),ke.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ke)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Pe=0;Pe<x.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Pe]);const K=i.get(x[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,K,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&u){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function I(T){return Math.min(r.maxSamples,T.samples)}function St(T){const x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ye(T){const x=o.render.frame;d.get(T)!==x&&(d.set(T,x),T.update())}function ct(T,x){const D=T.colorSpace,Z=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==Pr&&D!==pi&&(Xe.getTransfer(D)===Qe?(Z!==vn||j!==cn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",D)),x}function Me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(f.width=T.naturalWidth||T.width,f.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(f.width=T.displayWidth,f.height=T.displayHeight):(f.width=T.width,f.height=T.height),f}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=ee,this.rebindTextures=At,this.setupRenderTarget=We,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=St,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $x(n,e){function t(i,r=pi){let s;const o=Xe.getTransfer(r);if(i===cn)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ah)return n.BYTE;if(i===ch)return n.SHORT;if(i===vs)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===Pn)return n.UNSIGNED_INT;if(i===gn)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===fh)return n.ALPHA;if(i===hh)return n.RGB;if(i===vn)return n.RGBA;if(i===Yn)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===Qc)return n.RED;if(i===el)return n.RED_INTEGER;if(i===Cr)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===po||i===mo||i===_o||i===go)if(o===Qe)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===po)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===po)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===go)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ka||i===Qa||i===ec||i===tc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nc||i===ic)return o===Qe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===sc)return s.COMPRESSED_R11_EAC;if(i===oc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ac)return s.COMPRESSED_RG11_EAC;if(i===cc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lc||i===uc||i===fc||i===hc||i===dc||i===pc||i===mc||i===_c||i===gc||i===vc||i===xc||i===yc||i===Sc||i===bc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===lc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mc||i===Ec||i===wc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Mc)return o===Qe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ac||i===Tc||i===Rc||i===Cc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ac)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`;class Yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Eh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new tn({vertexShader:Zx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jx extends Or{constructor(e,t){super();const i=this;let r=null,s=1,o=null,l="local-floor",u=1,f=null,d=null,a=null,c=null,h=null,p=null;const g=typeof XRWebGLBinding<"u",_=new Yx,m={},v=t.getContextAttributes();let S=null,b=null;const A=[],w=[],R=new te;let y=null;const E=new sn;E.viewport=new _t;const O=new sn;O.viewport=new _t;const C=[E,O],N=new a_;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=A[q];return re===void 0&&(re=new ia,A[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=A[q];return re===void 0&&(re=new ia,A[q]=re),re.getGripSpace()},this.getHand=function(q){let re=A[q];return re===void 0&&(re=new ia,A[q]=re),re.getHandSpace()};function G(q){const re=w.indexOf(q.inputSource);if(re===-1)return;const ae=A[re];ae!==void 0&&(ae.update(q.inputSource,q.frame,f||o),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",H);for(let q=0;q<A.length;q++){const re=w[q];re!==null&&(w[q]=null,A[q].disconnect(re))}F=null,k=null,_.reset();for(const q in m)delete m[q];e.setRenderTarget(S),h=null,c=null,a=null,r=null,b=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(q){f=q},this.getBaseLayer=function(){return c!==null?c:h},this.getBinding=function(){return a===null&&g&&(a=new XRWebGLBinding(r,t)),a},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",B),r.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ne=null,Ce=null;v.depth&&(Ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?Bi:Yn,Ne=v.stencil?xs:Pn);const Le={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};a=this.getBinding(),c=a.createProjectionLayer(Le),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),b=new Cn(c.textureWidth,c.textureHeight,{format:vn,type:cn,depthTexture:new bs(c.textureWidth,c.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Cn(h.framebufferWidth,h.framebufferHeight,{format:vn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(u),f=null,o=await r.requestReferenceSpace(l),ft.setContext(r),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(q){for(let re=0;re<q.removed.length;re++){const ae=q.removed[re],Ne=w.indexOf(ae);Ne>=0&&(w[Ne]=null,A[Ne].disconnect(ae))}for(let re=0;re<q.added.length;re++){const ae=q.added[re];let Ne=w.indexOf(ae);if(Ne===-1){for(let Le=0;Le<A.length;Le++)if(Le>=w.length){w.push(ae),Ne=Le;break}else if(w[Le]===null){w[Le]=ae,Ne=Le;break}if(Ne===-1)break}const Ce=A[Ne];Ce&&Ce.connect(ae)}}const ee=new P,J=new P;function he(q,re,ae){ee.setFromMatrixPosition(re.matrixWorld),J.setFromMatrixPosition(ae.matrixWorld);const Ne=ee.distanceTo(J),Ce=re.projectionMatrix.elements,Le=ae.projectionMatrix.elements,At=Ce[14]/(Ce[10]-1),We=Ce[14]/(Ce[10]+1),Je=(Ce[9]+1)/Ce[5],st=(Ce[9]-1)/Ce[5],ke=(Ce[8]-1)/Ce[0],gt=(Le[8]+1)/Le[0],I=At*ke,St=At*gt,Ye=Ne/(-ke+gt),ct=Ye*-ke;if(re.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ct),q.translateZ(Ye),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ce[10]===-1)q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Me=At+Ye,T=We+Ye,x=I-ct,D=St+(Ne-ct),Z=Je*We/T*Me,j=st*We/T*Me;q.projectionMatrix.makePerspective(x,D,Z,j,Me,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ge(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let re=q.near,ae=q.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(ae=_.depthFar)),N.near=O.near=E.near=re,N.far=O.far=E.far=ae,(F!==N.near||k!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,k=N.far),N.layers.mask=q.layers.mask|6,E.layers.mask=N.layers.mask&-5,O.layers.mask=N.layers.mask&-3;const Ne=q.parent,Ce=N.cameras;ge(N,Ne);for(let Le=0;Le<Ce.length;Le++)ge(Ce[Le],Ne);Ce.length===2?he(N,E,O):N.projectionMatrix.copy(E.projectionMatrix),pe(q,N,Ne)};function pe(q,re,ae){ae===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ss*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&h===null))return u},this.setFoveation=function(q){u=q,c!==null&&(c.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(q){return m[q]};let Fe=null;function ht(q,re){if(d=re.getViewerPose(f||o),p=re,d!==null){const ae=d.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Ne=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,Ne=!0);for(let We=0;We<ae.length;We++){const Je=ae[We];let st=null;if(h!==null)st=h.getViewport(Je);else{const gt=a.getViewSubImage(c,Je);st=gt.viewport,We===0&&(e.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(b))}let ke=C[We];ke===void 0&&(ke=new sn,ke.layers.enable(We),ke.viewport=new _t,C[We]=ke),ke.matrix.fromArray(Je.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Je.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(st.x,st.y,st.width,st.height),We===0&&(N.matrix.copy(ke.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ne===!0&&N.cameras.push(ke)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){a=i.getBinding();const We=a.getDepthInformation(ae[0]);We&&We.isValid&&We.texture&&_.init(We,r.renderState)}if(Ce&&Ce.includes("camera-access")&&g){e.state.unbindTexture(),a=i.getBinding();for(let We=0;We<ae.length;We++){const Je=ae[We].camera;if(Je){let st=m[Je];st||(st=new Eh,m[Je]=st);const ke=a.getCameraImage(Je);st.sourceTexture=ke}}}}for(let ae=0;ae<A.length;ae++){const Ne=w[ae],Ce=A[ae];Ne!==null&&Ce!==void 0&&Ce.update(Ne,re,f||o)}Fe&&Fe(q,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),p=null}const ft=new Ih;ft.setAnimationLoop(ht),this.setAnimationLoop=function(q){Fe=q},this.dispose=function(){}}}const Li=new jn,Jx=new at;function Kx(n,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,Rh(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function r(_,m,v,S,b){m.isMeshBasicMaterial?s(_,m):m.isMeshLambertMaterial?(s(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(_,m),a(_,m)):m.isMeshPhongMaterial?(s(_,m),d(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(_,m),c(_,m),m.isMeshPhysicalMaterial&&h(_,m,b)):m.isMeshMatcapMaterial?(s(_,m),p(_,m)):m.isMeshDepthMaterial?s(_,m):m.isMeshDistanceMaterial?(s(_,m),g(_,m)):m.isMeshNormalMaterial?s(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&l(_,m)):m.isPointsMaterial?u(_,m,v,S):m.isSpriteMaterial?f(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Zt&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Zt&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const v=e.get(m),S=v.envMap,b=v.envMapRotation;S&&(_.envMap.value=S,Li.copy(b),Li.x*=-1,Li.y*=-1,Li.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),_.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(Li)),_.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function l(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function u(_,m,v,S){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*v,_.scale.value=S*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function f(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function d(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function a(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function c(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function h(_,m,v){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function g(_,m){const v=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Qx(n,e,t,i){let r={},s={},o=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(v,S){const b=S.program;i.uniformBlockBinding(v,b)}function f(v,S){let b=r[v.id];b===void 0&&(p(v),b=d(v),r[v.id]=b,v.addEventListener("dispose",_));const A=S.program;i.updateUBOMapping(v,A);const w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function d(v){const S=a();v.__bindingPointIndex=S;const b=n.createBuffer(),A=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,b),b}function a(){for(let v=0;v<l;v++)if(o.indexOf(v)===-1)return o.push(v),v;return He("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(v){const S=r[v.id],b=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,R=b.length;w<R;w++){const y=Array.isArray(b[w])?b[w]:[b[w]];for(let E=0,O=y.length;E<O;E++){const C=y[E];if(h(C,w,E,A)===!0){const N=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let G=0;G<F.length;G++){const B=F[G],H=g(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,N+k,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,b,A){const w=v.value,R=S+"_"+b;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{const y=A[R];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return A[R]=w,!0}else if(y.equals(w)===!1)return y.copy(w),!0}return!1}function p(v){const S=v.uniforms;let b=0;const A=16;for(let R=0,y=S.length;R<y;R++){const E=Array.isArray(S[R])?S[R]:[S[R]];for(let O=0,C=E.length;O<C;O++){const N=E[O],F=Array.isArray(N.value)?N.value:[N.value];for(let k=0,G=F.length;k<G;k++){const B=F[k],H=g(B),ee=b%A,J=ee%H.boundary,he=ee+J;b+=J,he!==0&&A-he<H.storage&&(b+=A-he),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=H.storage}}}const w=b%A;return w>0&&(b+=A-w),v.__size=b,v.__cache={},this}function g(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ie("WebGLRenderer: Unsupported uniform value type.",v),S}function _(v){const S=v.target;S.removeEventListener("dispose",_);const b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function m(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:u,update:f,dispose:m}}const ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function ty(){return Mn===null&&(Mn=new yh(ey,16,16,Cr,qn),Mn.name="DFG_LUT",Mn.minFilter=kt,Mn.magFilter=kt,Mn.wrapS=Gn,Mn.wrapT=Gn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class ny{constructor(e={}){const{canvas:t=Bp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:a=!1,reversedDepthBuffer:c=!1,outputBufferType:h=cn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=h,_=new Set([nl,tl,el]),m=new Set([cn,Pn,vs,xs,Jc,Kc]),v=new Uint32Array(4),S=new Int32Array(4);let b=null,A=null;const w=[],R=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let O=!1;this._outputColorSpace=$t;let C=0,N=0,F=null,k=-1,G=null;const B=new _t,H=new _t;let ee=null;const J=new $e(0);let he=0,ge=t.width,pe=t.height,Fe=1,ht=null,ft=null;const q=new _t(0,0,ge,pe),re=new _t(0,0,ge,pe);let ae=!1;const Ne=new Sh;let Ce=!1,Le=!1;const At=new at,We=new P,Je=new _t,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function gt(){return F===null?Fe:1}let I=i;function St(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:a};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yc}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",lt,!1),I===null){const U="webgl2";if(I=St(U,M),I===null)throw St(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw He("WebGLRenderer: "+M.message),M}let Ye,ct,Me,T,x,D,Z,j,$,ve,se,Te,Pe,K,ne,xe,Se,de,Be,L,oe,ie,_e;function Q(){Ye=new nv(I),Ye.init(),oe=new $x(I,Ye),ct=new qg(I,Ye,e,oe),Me=new Wx(I,Ye),ct.reversedDepthBuffer&&c&&Me.buffers.depth.setReversed(!0),T=new sv(I),x=new Px,D=new Xx(I,Ye,Me,x,ct,oe,T),Z=new tv(E),j=new u_(I),ie=new $g(I,j),$=new iv(I,j,T,ie),ve=new av(I,$,j,ie,T),de=new ov(I,ct,D),ne=new Yg(x),se=new Cx(E,Z,Ye,ct,ie,ne),Te=new Kx(E,x),Pe=new Lx,K=new zx(Ye),Se=new Xg(E,Z,Me,ve,p,u),xe=new Hx(E,ve,ct),_e=new Qx(I,T,ct,Me),Be=new Zg(I,Ye,T),L=new rv(I,Ye,T),T.programs=se.programs,E.capabilities=ct,E.extensions=Ye,E.properties=x,E.renderLists=Pe,E.shadowMap=xe,E.state=Me,E.info=T}Q(),g!==cn&&(y=new lv(g,t.width,t.height,r,s));const X=new jx(E,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=Ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(M){M!==void 0&&(Fe=M,this.setSize(ge,pe,!1))},this.getSize=function(M){return M.set(ge,pe)},this.setSize=function(M,U,W=!0){if(X.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=M,pe=U,t.width=Math.floor(M*Fe),t.height=Math.floor(U*Fe),W===!0&&(t.style.width=M+"px",t.style.height=U+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(ge*Fe,pe*Fe).floor()},this.setDrawingBufferSize=function(M,U,W){ge=M,pe=U,Fe=W,t.width=Math.floor(M*W),t.height=Math.floor(U*W),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(g===cn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(B)},this.getViewport=function(M){return M.copy(q)},this.setViewport=function(M,U,W,V){M.isVector4?q.set(M.x,M.y,M.z,M.w):q.set(M,U,W,V),Me.viewport(B.copy(q).multiplyScalar(Fe).round())},this.getScissor=function(M){return M.copy(re)},this.setScissor=function(M,U,W,V){M.isVector4?re.set(M.x,M.y,M.z,M.w):re.set(M,U,W,V),Me.scissor(H.copy(re).multiplyScalar(Fe).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(M){Me.setScissorTest(ae=M)},this.setOpaqueSort=function(M){ht=M},this.setTransparentSort=function(M){ft=M},this.getClearColor=function(M){return M.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,W=!0){let V=0;if(M){let z=!1;if(F!==null){const ue=F.texture.format;z=_.has(ue)}if(z){const ue=F.texture.type,me=m.has(ue),fe=Se.getClearColor(),be=Se.getClearAlpha(),we=fe.r,Ue=fe.g,Ve=fe.b;me?(v[0]=we,v[1]=Ue,v[2]=Ve,v[3]=be,I.clearBufferuiv(I.COLOR,0,v)):(S[0]=we,S[1]=Ue,S[2]=Ve,S[3]=be,I.clearBufferiv(I.COLOR,0,S))}else V|=I.COLOR_BUFFER_BIT}U&&(V|=I.DEPTH_BUFFER_BIT),W&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),Se.dispose(),Pe.dispose(),K.dispose(),x.dispose(),Z.dispose(),ve.dispose(),ie.dispose(),_e.dispose(),se.dispose(),X.dispose(),X.removeEventListener("sessionstart",Vl),X.removeEventListener("sessionend",Gl),wi.stop()};function ye(M){M.preventDefault(),Ao("WebGLRenderer: Context Lost."),O=!0}function De(){Ao("WebGLRenderer: Context Restored."),O=!1;const M=T.autoReset,U=xe.enabled,W=xe.autoUpdate,V=xe.needsUpdate,z=xe.type;Q(),T.autoReset=M,xe.enabled=U,xe.autoUpdate=W,xe.needsUpdate=V,xe.type=z}function lt(M){He("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ke(M){const U=M.target;U.removeEventListener("dispose",Ke),Ln(U)}function Ln(M){Dn(M),x.remove(M)}function Dn(M){const U=x.get(M).programs;U!==void 0&&(U.forEach(function(W){se.releaseProgram(W)}),M.isShaderMaterial&&se.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,W,V,z,ue){U===null&&(U=st);const me=z.isMesh&&z.matrixWorld.determinant()<0,fe=ep(M,U,W,V,z);Me.setMaterial(V,me);let be=W.index,we=1;if(V.wireframe===!0){if(be=$.getWireframeAttribute(W),be===void 0)return;we=2}const Ue=W.drawRange,Ve=W.attributes.position;let Ae=Ue.start*we,nt=(Ue.start+Ue.count)*we;ue!==null&&(Ae=Math.max(Ae,ue.start*we),nt=Math.min(nt,(ue.start+ue.count)*we)),be!==null?(Ae=Math.max(Ae,0),nt=Math.min(nt,be.count)):Ve!=null&&(Ae=Math.max(Ae,0),nt=Math.min(nt,Ve.count));const vt=nt-Ae;if(vt<0||vt===1/0)return;ie.setup(z,V,fe,W,be);let mt,it=Be;if(be!==null&&(mt=j.get(be),it=L,it.setIndex(mt)),z.isMesh)V.wireframe===!0?(Me.setLineWidth(V.wireframeLinewidth*gt()),it.setMode(I.LINES)):it.setMode(I.TRIANGLES);else if(z.isLine){let Ot=V.linewidth;Ot===void 0&&(Ot=1),Me.setLineWidth(Ot*gt()),z.isLineSegments?it.setMode(I.LINES):z.isLineLoop?it.setMode(I.LINE_LOOP):it.setMode(I.LINE_STRIP)}else z.isPoints?it.setMode(I.POINTS):z.isSprite&&it.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)To("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))it.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ot=z._multiDrawStarts,Ee=z._multiDrawCounts,jt=z._multiDrawCount,Ze=be?j.get(be).bytesPerElement:1,fn=x.get(V).currentProgram.getUniforms();for(let Sn=0;Sn<jt;Sn++)fn.setValue(I,"_gl_DrawID",Sn),it.render(Ot[Sn]/Ze,Ee[Sn])}else if(z.isInstancedMesh)it.renderInstances(Ae,vt,z.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Ot);it.renderInstances(Ae,vt,Ee)}else it.render(Ae,vt)};function Bl(M,U,W){M.transparent===!0&&M.side===an&&M.forceSinglePass===!1?(M.side=Zt,M.needsUpdate=!0,Cs(M,U,W),M.side=gi,M.needsUpdate=!0,Cs(M,U,W),M.side=an):Cs(M,U,W)}this.compile=function(M,U,W=null){W===null&&(W=M),A=K.get(W),A.init(U),R.push(A),W.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),M!==W&&M.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights();const V=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ue=z.material;if(ue)if(Array.isArray(ue))for(let me=0;me<ue.length;me++){const fe=ue[me];Bl(fe,W,z),V.add(fe)}else Bl(ue,W,z),V.add(ue)}),A=R.pop(),V},this.compileAsync=function(M,U,W=null){const V=this.compile(M,U,W);return new Promise(z=>{function ue(){if(V.forEach(function(me){x.get(me).currentProgram.isReady()&&V.delete(me)}),V.size===0){z(M);return}setTimeout(ue,10)}Ye.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Zo=null;function Qd(M){Zo&&Zo(M)}function Vl(){wi.stop()}function Gl(){wi.start()}const wi=new Ih;wi.setAnimationLoop(Qd),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(M){Zo=M,X.setAnimationLoop(M),M===null?wi.stop():wi.start()},X.addEventListener("sessionstart",Vl),X.addEventListener("sessionend",Gl),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;const W=X.enabled===!0&&X.isPresenting===!0,V=y!==null&&(F===null||W)&&y.begin(E,F);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,U,F),A=K.get(M,R.length),A.init(U),R.push(A),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ne.setFromProjectionMatrix(At,An,U.reversedDepth),Le=this.localClippingEnabled,Ce=ne.init(this.clippingPlanes,Le),b=Pe.get(M,w.length),b.init(),w.push(b),X.enabled===!0&&X.isPresenting===!0){const me=E.xr.getDepthSensingMesh();me!==null&&qo(me,U,-1/0,E.sortObjects)}qo(M,U,0,E.sortObjects),b.finish(),E.sortObjects===!0&&b.sort(ht,ft),ke=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ke&&Se.addToRenderList(b,M),this.info.render.frame++,Ce===!0&&ne.beginShadows();const z=A.state.shadowsArray;if(xe.render(z,M,U),Ce===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),(V&&y.hasRenderPass())===!1){const me=b.opaque,fe=b.transmissive;if(A.setupLights(),U.isArrayCamera){const be=U.cameras;if(fe.length>0)for(let we=0,Ue=be.length;we<Ue;we++){const Ve=be[we];Wl(me,fe,M,Ve)}ke&&Se.render(M);for(let we=0,Ue=be.length;we<Ue;we++){const Ve=be[we];Hl(b,M,Ve,Ve.viewport)}}else fe.length>0&&Wl(me,fe,M,U),ke&&Se.render(M),Hl(b,M,U)}F!==null&&N===0&&(D.updateMultisampleRenderTarget(F),D.updateRenderTargetMipmap(F)),V&&y.end(E),M.isScene===!0&&M.onAfterRender(E,M,U),ie.resetDefaultState(),k=-1,G=null,R.pop(),R.length>0?(A=R[R.length-1],Ce===!0&&ne.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,w.pop(),w.length>0?b=w[w.length-1]:b=null};function qo(M,U,W,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ne.intersectsSprite(M)){V&&Je.setFromMatrixPosition(M.matrixWorld).applyMatrix4(At);const me=ve.update(M),fe=M.material;fe.visible&&b.push(M,me,fe,W,Je.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ne.intersectsObject(M))){const me=ve.update(M),fe=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Je.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Je.copy(me.boundingSphere.center)),Je.applyMatrix4(M.matrixWorld).applyMatrix4(At)),Array.isArray(fe)){const be=me.groups;for(let we=0,Ue=be.length;we<Ue;we++){const Ve=be[we],Ae=fe[Ve.materialIndex];Ae&&Ae.visible&&b.push(M,me,Ae,W,Je.z,Ve)}}else fe.visible&&b.push(M,me,fe,W,Je.z,null)}}const ue=M.children;for(let me=0,fe=ue.length;me<fe;me++)qo(ue[me],U,W,V)}function Hl(M,U,W,V){const{opaque:z,transmissive:ue,transparent:me}=M;A.setupLightsView(W),Ce===!0&&ne.setGlobalState(E.clippingPlanes,W),V&&Me.viewport(B.copy(V)),z.length>0&&Rs(z,U,W),ue.length>0&&Rs(ue,U,W),me.length>0&&Rs(me,U,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Wl(M,U,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){const Ae=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new Cn(1,1,{generateMipmaps:!0,type:Ae?qn:cn,minFilter:ki,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const ue=A.state.transmissionRenderTarget[V.id],me=V.viewport||B;ue.setSize(me.z*E.transmissionResolutionScale,me.w*E.transmissionResolutionScale);const fe=E.getRenderTarget(),be=E.getActiveCubeFace(),we=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(J),he=E.getClearAlpha(),he<1&&E.setClearColor(16777215,.5),E.clear(),ke&&Se.render(W);const Ue=E.toneMapping;E.toneMapping=Rn;const Ve=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),Ce===!0&&ne.setGlobalState(E.clippingPlanes,V),Rs(M,W,V),D.updateMultisampleRenderTarget(ue),D.updateRenderTargetMipmap(ue),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let nt=0,vt=U.length;nt<vt;nt++){const mt=U[nt],{object:it,geometry:Ot,material:Ee,group:jt}=mt;if(Ee.side===an&&it.layers.test(V.layers)){const Ze=Ee.side;Ee.side=Zt,Ee.needsUpdate=!0,Xl(it,W,V,Ot,Ee,jt),Ee.side=Ze,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(D.updateMultisampleRenderTarget(ue),D.updateRenderTargetMipmap(ue))}E.setRenderTarget(fe,be,we),E.setClearColor(J,he),Ve!==void 0&&(V.viewport=Ve),E.toneMapping=Ue}function Rs(M,U,W){const V=U.isScene===!0?U.overrideMaterial:null;for(let z=0,ue=M.length;z<ue;z++){const me=M[z],{object:fe,geometry:be,group:we}=me;let Ue=me.material;Ue.allowOverride===!0&&V!==null&&(Ue=V),fe.layers.test(W.layers)&&Xl(fe,U,W,be,Ue,we)}}function Xl(M,U,W,V,z,ue){M.onBeforeRender(E,U,W,V,z,ue),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(E,U,W,V,M,ue),z.transparent===!0&&z.side===an&&z.forceSinglePass===!1?(z.side=Zt,z.needsUpdate=!0,E.renderBufferDirect(W,U,V,z,M,ue),z.side=gi,z.needsUpdate=!0,E.renderBufferDirect(W,U,V,z,M,ue),z.side=an):E.renderBufferDirect(W,U,V,z,M,ue),M.onAfterRender(E,U,W,V,z,ue)}function Cs(M,U,W){U.isScene!==!0&&(U=st);const V=x.get(M),z=A.state.lights,ue=A.state.shadowsArray,me=z.state.version,fe=se.getParameters(M,z.state,ue,U,W),be=se.getProgramCacheKey(fe);let we=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;const Ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=Z.get(M.envMap||V.environment,Ue),V.envMapRotation=V.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,we===void 0&&(M.addEventListener("dispose",Ke),we=new Map,V.programs=we);let Ve=we.get(be);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===me)return Zl(M,fe),Ve}else fe.uniforms=se.getUniforms(M),M.onBeforeCompile(fe,E),Ve=se.acquireProgram(fe,be),we.set(be,Ve),V.uniforms=fe.uniforms;const Ae=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ae.clippingPlanes=ne.uniform),Zl(M,fe),V.needsLights=np(M),V.lightsStateVersion=me,V.needsLights&&(Ae.ambientLightColor.value=z.state.ambient,Ae.lightProbe.value=z.state.probe,Ae.directionalLights.value=z.state.directional,Ae.directionalLightShadows.value=z.state.directionalShadow,Ae.spotLights.value=z.state.spot,Ae.spotLightShadows.value=z.state.spotShadow,Ae.rectAreaLights.value=z.state.rectArea,Ae.ltc_1.value=z.state.rectAreaLTC1,Ae.ltc_2.value=z.state.rectAreaLTC2,Ae.pointLights.value=z.state.point,Ae.pointLightShadows.value=z.state.pointShadow,Ae.hemisphereLights.value=z.state.hemi,Ae.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ae.spotLightMatrix.value=z.state.spotLightMatrix,Ae.spotLightMap.value=z.state.spotLightMap,Ae.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function $l(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=vo.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Zl(M,U){const W=x.get(M);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function ep(M,U,W,V,z){U.isScene!==!0&&(U=st),D.resetTextureUnits();const ue=U.fog,me=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,fe=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Pr,be=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,we=Z.get(V.envMap||me,be),Ue=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,vt=!!W.morphAttributes.color;let mt=Rn;V.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(mt=E.toneMapping);const it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ot=it!==void 0?it.length:0,Ee=x.get(V),jt=A.state.lights;if(Ce===!0&&(Le===!0||M!==G)){const Tt=M===G&&V.id===k;ne.setState(V,M,Tt)}let Ze=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==jt.state.version||Ee.outputColorSpace!==fe||z.isBatchedMesh&&Ee.batching===!1||!z.isBatchedMesh&&Ee.batching===!0||z.isBatchedMesh&&Ee.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ee.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ee.instancing===!1||!z.isInstancedMesh&&Ee.instancing===!0||z.isSkinnedMesh&&Ee.skinning===!1||!z.isSkinnedMesh&&Ee.skinning===!0||z.isInstancedMesh&&Ee.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ee.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ee.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ee.instancingMorph===!1&&z.morphTexture!==null||Ee.envMap!==we||V.fog===!0&&Ee.fog!==ue||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==Ue||Ee.vertexTangents!==Ve||Ee.morphTargets!==Ae||Ee.morphNormals!==nt||Ee.morphColors!==vt||Ee.toneMapping!==mt||Ee.morphTargetsCount!==Ot)&&(Ze=!0):(Ze=!0,Ee.__version=V.version);let fn=Ee.currentProgram;Ze===!0&&(fn=Cs(V,U,z));let Sn=!1,Ai=!1,Ki=!1;const ot=fn.getUniforms(),Dt=Ee.uniforms;if(Me.useProgram(fn.program)&&(Sn=!0,Ai=!0,Ki=!0),V.id!==k&&(k=V.id,Ai=!0),Sn||G!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ot.setValue(I,"projectionMatrix",M.projectionMatrix),ot.setValue(I,"viewMatrix",M.matrixWorldInverse);const ti=ot.map.cameraPosition;ti!==void 0&&ti.setValue(I,We.setFromMatrixPosition(M.matrixWorld)),ct.logarithmicDepthBuffer&&ot.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),G!==M&&(G=M,Ai=!0,Ki=!0)}if(Ee.needsLights&&(jt.state.directionalShadowMap.length>0&&ot.setValue(I,"directionalShadowMap",jt.state.directionalShadowMap,D),jt.state.spotShadowMap.length>0&&ot.setValue(I,"spotShadowMap",jt.state.spotShadowMap,D),jt.state.pointShadowMap.length>0&&ot.setValue(I,"pointShadowMap",jt.state.pointShadowMap,D)),z.isSkinnedMesh){ot.setOptional(I,z,"bindMatrix"),ot.setOptional(I,z,"bindMatrixInverse");const Tt=z.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ot.setValue(I,"boneTexture",Tt.boneTexture,D))}z.isBatchedMesh&&(ot.setOptional(I,z,"batchingTexture"),ot.setValue(I,"batchingTexture",z._matricesTexture,D),ot.setOptional(I,z,"batchingIdTexture"),ot.setValue(I,"batchingIdTexture",z._indirectTexture,D),ot.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&ot.setValue(I,"batchingColorTexture",z._colorsTexture,D));const ei=W.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&de.update(z,W,fn),(Ai||Ee.receiveShadow!==z.receiveShadow)&&(Ee.receiveShadow=z.receiveShadow,ot.setValue(I,"receiveShadow",z.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Dt.envMapIntensity.value=U.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=ty()),Ai&&(ot.setValue(I,"toneMappingExposure",E.toneMappingExposure),Ee.needsLights&&tp(Dt,Ki),ue&&V.fog===!0&&Te.refreshFogUniforms(Dt,ue),Te.refreshMaterialUniforms(Dt,V,Fe,pe,A.state.transmissionRenderTarget[M.id]),vo.upload(I,$l(Ee),Dt,D)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vo.upload(I,$l(Ee),Dt,D),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(I,"center",z.center),ot.setValue(I,"modelViewMatrix",z.modelViewMatrix),ot.setValue(I,"normalMatrix",z.normalMatrix),ot.setValue(I,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Tt=V.uniformsGroups;for(let ti=0,Qi=Tt.length;ti<Qi;ti++){const ql=Tt[ti];_e.update(ql,fn),_e.bind(ql,fn)}}return fn}function tp(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function np(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,U,W){const V=x.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),x.get(M.texture).__webglTexture=U,x.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const W=x.get(M);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};const ip=I.createFramebuffer();this.setRenderTarget=function(M,U=0,W=0){F=M,C=U,N=W;let V=null,z=!1,ue=!1;if(M){const fe=x.get(M);if(fe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(I.FRAMEBUFFER,fe.__webglFramebuffer),B.copy(M.viewport),H.copy(M.scissor),ee=M.scissorTest,Me.viewport(B),Me.scissor(H),Me.setScissorTest(ee),k=-1;return}else if(fe.__webglFramebuffer===void 0)D.setupRenderTarget(M);else if(fe.__hasExternalTextures)D.rebindTextures(M,x.get(M.texture).__webglTexture,x.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ue=M.depthTexture;if(fe.__boundDepthTexture!==Ue){if(Ue!==null&&x.has(Ue)&&(M.width!==Ue.image.width||M.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(M)}}const be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ue=!0);const we=x.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(we[U])?V=we[U][W]:V=we[U],z=!0):M.samples>0&&D.useMultisampledRTT(M)===!1?V=x.get(M).__webglMultisampledFramebuffer:Array.isArray(we)?V=we[W]:V=we,B.copy(M.viewport),H.copy(M.scissor),ee=M.scissorTest}else B.copy(q).multiplyScalar(Fe).floor(),H.copy(re).multiplyScalar(Fe).floor(),ee=ae;if(W!==0&&(V=ip),Me.bindFramebuffer(I.FRAMEBUFFER,V)&&Me.drawBuffers(M,V),Me.viewport(B),Me.scissor(H),Me.setScissorTest(ee),z){const fe=x.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,W)}else if(ue){const fe=U;for(let be=0;be<M.textures.length;be++){const we=x.get(M.textures[be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+be,we.__webglTexture,W,fe)}}else if(M!==null&&W!==0){const fe=x.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fe.__webglTexture,W)}k=-1},this.readRenderTargetPixels=function(M,U,W,V,z,ue,me,fe=0){if(!(M&&M.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=x.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){Me.bindFramebuffer(I.FRAMEBUFFER,be);try{const we=M.textures[fe],Ue=we.format,Ve=we.type;if(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+fe),!ct.textureFormatReadable(Ue)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Ve)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&W>=0&&W<=M.height-z&&I.readPixels(U,W,V,z,oe.convert(Ue),oe.convert(Ve),ue)}finally{const we=F!==null?x.get(F).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(M,U,W,V,z,ue,me,fe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=x.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be)if(U>=0&&U<=M.width-V&&W>=0&&W<=M.height-z){Me.bindFramebuffer(I.FRAMEBUFFER,be);const we=M.textures[fe],Ue=we.format,Ve=we.type;if(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+fe),!ct.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ae=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ae),I.bufferData(I.PIXEL_PACK_BUFFER,ue.byteLength,I.STREAM_READ),I.readPixels(U,W,V,z,oe.convert(Ue),oe.convert(Ve),0);const nt=F!==null?x.get(F).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,nt);const vt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Vp(I,vt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ae),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ue),I.deleteBuffer(Ae),I.deleteSync(vt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,W=0){const V=Math.pow(2,-W),z=Math.floor(M.image.width*V),ue=Math.floor(M.image.height*V),me=U!==null?U.x:0,fe=U!==null?U.y:0;D.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,me,fe,z,ue),Me.unbindTexture()};const rp=I.createFramebuffer(),sp=I.createFramebuffer();this.copyTextureToTexture=function(M,U,W=null,V=null,z=0,ue=0){let me,fe,be,we,Ue,Ve,Ae,nt,vt;const mt=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(W!==null)me=W.max.x-W.min.x,fe=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,we=W.min.x,Ue=W.min.y,Ve=W.isBox3?W.min.z:0;else{const Dt=Math.pow(2,-z);me=Math.floor(mt.width*Dt),fe=Math.floor(mt.height*Dt),M.isDataArrayTexture?be=mt.depth:M.isData3DTexture?be=Math.floor(mt.depth*Dt):be=1,we=0,Ue=0,Ve=0}V!==null?(Ae=V.x,nt=V.y,vt=V.z):(Ae=0,nt=0,vt=0);const it=oe.convert(U.format),Ot=oe.convert(U.type);let Ee;U.isData3DTexture?(D.setTexture3D(U,0),Ee=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(D.setTexture2DArray(U,0),Ee=I.TEXTURE_2D_ARRAY):(D.setTexture2D(U,0),Ee=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const jt=I.getParameter(I.UNPACK_ROW_LENGTH),Ze=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fn=I.getParameter(I.UNPACK_SKIP_PIXELS),Sn=I.getParameter(I.UNPACK_SKIP_ROWS),Ai=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,we),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ve);const Ki=M.isDataArrayTexture||M.isData3DTexture,ot=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const Dt=x.get(M),ei=x.get(U),Tt=x.get(Dt.__renderTarget),ti=x.get(ei.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Tt.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let Qi=0;Qi<be;Qi++)Ki&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,x.get(M).__webglTexture,z,Ve+Qi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,x.get(U).__webglTexture,ue,vt+Qi)),I.blitFramebuffer(we,Ue,me,fe,Ae,nt,me,fe,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||x.has(M)){const Dt=x.get(M),ei=x.get(U);Me.bindFramebuffer(I.READ_FRAMEBUFFER,rp),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,sp);for(let Tt=0;Tt<be;Tt++)Ki?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.__webglTexture,z,Ve+Tt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dt.__webglTexture,z),ot?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ei.__webglTexture,ue,vt+Tt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ei.__webglTexture,ue),z!==0?I.blitFramebuffer(we,Ue,me,fe,Ae,nt,me,fe,I.COLOR_BUFFER_BIT,I.NEAREST):ot?I.copyTexSubImage3D(Ee,ue,Ae,nt,vt+Tt,we,Ue,me,fe):I.copyTexSubImage2D(Ee,ue,Ae,nt,we,Ue,me,fe);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ot?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Ee,ue,Ae,nt,vt,me,fe,be,it,Ot,mt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,ue,Ae,nt,vt,me,fe,be,it,mt.data):I.texSubImage3D(Ee,ue,Ae,nt,vt,me,fe,be,it,Ot,mt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ue,Ae,nt,me,fe,it,Ot,mt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ue,Ae,nt,mt.width,mt.height,it,mt.data):I.texSubImage2D(I.TEXTURE_2D,ue,Ae,nt,me,fe,it,Ot,mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ze),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Sn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ai),ue===0&&U.generateMipmaps&&I.generateMipmap(Ee),Me.unbindTexture()},this.initRenderTarget=function(M){x.get(M).__webglFramebuffer===void 0&&D.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?D.setTextureCube(M,0):M.isData3DTexture?D.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?D.setTexture2DArray(M,0):D.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){C=0,N=0,F=null,Me.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const Ms={slam:{windup:1.08,rest:3.1},swipe:{windup:.53,rest:1.85},lunge:{windup:.76,rest:2.5},bolt:{windup:.62,rest:2.1},fork:{windup:.9,rest:2.7},fan:{windup:.88,rest:2.25},rupture:{windup:1.32,rest:2.55}};function iy(n,e){return n.kind==="joined"?"slam":n.kind==="unfinished"?e>1.8?"lunge":"swipe":n.kind==="penitent"?n.casts%2?"fork":"bolt":["fan","rupture","bolt"][n.casts%3]}function ry(n,e){return n==="fork"?[-.14,.14]:n==="fan"?e?[-.44,-.22,0,.22,.44]:[-.26,0,.26]:[0]}function sy(n,e,t,i){const r=t.length(),s=n.kind==="penitent",o=n.kind==="joined",l=Math.sin(n.age*1.55+n.seed),u=Math.sign(n.seed)*Pt.smoothstep(r,2.4,5),f=s?l*.94:o?.05*l:.51*u+.2*l,d=t.normalize(),a=new te(d.y,-d.x),c=s?Pt.clamp((r-6)*.65,-.8,1):Math.min(1,(r-1.5)*2.4),h=d.multiplyScalar(c).addScaledVector(a,f);for(const v of e){if(n===v||!v.health)continue;const S=n.pos.clone().sub(v.pos);S.lengthSq()<2.56&&h.add(S.setLength((1.6-S.length())*1.45))}const p=n.cooldown-(Ms[n.pattern].rest-Ms[n.pattern].windup),g=n.casts?Pt.smoothstep(-p,0,o?.82:.46):1,_=1+(o?.27:.11)*Math.sin(n.stride*5+n.seed),m=n.hurt>0?o?.55:.14:.2+.8*g;h.clampLength(0,1).multiplyScalar(n.speed*_*m),n.velocity.lerp(h,1-Math.exp(-i*(o?3.4:6))),n.pos.addScaledVector(n.velocity,i),n.stride+=n.velocity.length()*i}const Er=[{name:"Admissions",pos:new te(-3.55,13),entry:`ADMISSIONS   /   47
Iria Vale, bell keeper. Admitted with a second pulse.
She asked us to leave it alone.`},{name:"Burials",pos:new te(3.55,17),entry:`BURIALS   /   47
Iria Vale. Cause of death: successful treatment.
Witness signature: MERCY-47.`}],oy={keep:`The stone takes your signature. Iria stops breathing.
A familiar voice says, “Wake Forty-Eight.”`,release:`You give the pulse back to Iria. Your hands go cold.
She opens her eyes. “Why are you wearing my face?”`},Hn=[{x:-4,z:4.8,index:2,size:1.2,radius:.36},{x:4.55,z:7,index:11,size:2.3,radius:.21},{x:-4.7,z:10.2,index:4,size:3.5,radius:.82},{x:3.7,z:11,index:9,size:1.2,radius:.28},{x:-4.6,z:25,index:4,size:3.4,radius:.8},{x:4.7,z:39,index:4,size:3.5,radius:.82},{x:3.42,z:4.9,index:4,size:2.95,radius:.68},{x:-2.4,z:18.8,index:2,size:1.6,radius:.5},{x:3.7,z:34,index:2,size:1.8,radius:.57}],ps=48,ay={idle:{frames:[0,1,2,3],ms:230,loop:!0},move:{frames:[4,5,6,7],ms:105,loop:!0},attack:{frames:[8,9],ms:160,loop:!1},hurt:{frames:[10,11],ms:110,loop:!1},death:{frames:[12,13,14,15],ms:145,loop:!1}},cy={idle:{frames:[1,2,1],ms:300,loop:!0},charge:{frames:[1,2,3],ms:125,loop:!1},fire:{frames:[4,5],ms:80,loop:!1},vent:{frames:[6,7,8],ms:115,loop:!1}},ly={blood:{frames:[0,1,2,3,4,5,6,7],ms:62,loop:!1},plasma:{frames:[8,9,10,11,12,13,14,15],ms:55,loop:!1},cinders:{frames:[16,17,18,19,20,21,22,23],ms:60,loop:!1},bile:{frames:[24,25,26,27,28,29,30,31],ms:76,loop:!1},echo:{frames:[32,33,34,35,36,37,38,39],ms:65,loop:!1},spores:{frames:[40,41,42,43,44,45,46,47],ms:70,loop:!1},portal:{frames:[48,49,50,51,52,53,54,55],ms:100,loop:!0},ash:{frames:[56,57,58,59,60,61,62,63],ms:125,loop:!0}},di={unfinished:ay,pulsar:cy,effects:ly},on=22,_i=46,{clamp:Ia}=Pt,{sin:yr,cos:ro}=Math;function Di(n,e,t,i,r,s){return{kind:n,pos:new te(e,t),velocity:new te,aim:new te,pattern:"swipe",casts:0,seed:e*.81+t*.42,stride:0,size:i,health:r,maxHealth:r,speed:s,hurt:0,attack:0,cooldown:0,age:0,death:0}}const{charge:Fh,fire:zh,vent:kh}=di.pulsar,gl=n=>n.ms*n.frames.length/1e3,Qu=gl(Fh),as=gl(zh),so=as+gl(kh);function Xt(n,e){const t=Math.floor(Math.max(0,e)*1e3/n.ms);return n.frames[n.loop?t%n.frames.length:Math.min(t,n.frames.length-1)]}class vl{constructor(e){this.sound=e,this.tell("MERCY-47   /   Return to the intake line for inspection.",4.5)}sound;phase="hunt";records=[];verdict;get register(){return Er.filter((t,i)=>!this.records.includes(i)).sort((t,i)=>t.pos.distanceToSquared(this.player)-i.pos.distanceToSquared(this.player))[0]}decide(e){this.phase==="choice"&&(this.verdict=e,this.phase="won",this.sound("portal"))}time=0;player=new te;yaw=0;pitch=0;health=100;velocity=new te;lean=0;walk=0;bob=0;gateLift=0;enemies=[Di("unfinished",0,6,2.65,2,1.1),Di("penitent",2.45,10,2.85,3,.72),Di("unfinished",-2.7,13,2.31,2,1.57)];boss=Di("custodian",0,41,5.1,12,.68);kits=[new te(-2.6,6.5),new te(2.2,27)];crates=[new te(-4.45,5.6),new te(4.3,29)];cells=[];ward=0;loot="";lootUntil=0;bolts=[];effects=[];message="";messageEnd=0;nextStep=0;nextHeartbeat=0;charge=0;cooldown=0;flash=0;damage=0;hit=0;broken=[];scars=[];bursts=[];trace;kills=0;get objective(){switch(this.phase){case"hunt":return"Clear the causeway";case"record":return"Read "+this.register.name+" · "+this.records.length+"/2";case"defend":return"Survive the recall";case"seal":return"Break the gate seal";case"cross":return"Enter Reclamation";case"boss":return"Silence the Custodian";case"heart":return"Listen at the altar";default:return""}}get destination(){return this.phase==="record"?this.register.pos.y:this.phase==="seal"?on:this.phase==="heart"?_i:null}get destinationX(){return this.phase==="record"?this.register.pos.x:0}get canUse(){return this.phase==="record"?this.register.pos.distanceTo(this.player)<2.7:this.destination!==null&&Math.hypot(this.player.x,this.player.y-this.destination)<3.6}nearby(e,t=2.4){return e.find(i=>i.distanceTo(this.player)<t)}get action(){return this.canUse&&this.phase==="record"?"Read "+this.register.name:this.canUse?this.phase==="seal"?"Break seal":"Listen":this.nearby(this.crates)?"Open supplies":this.nearby(this.kits)?"Take medkit":this.nearby(this.cells)?"Absorb cell":""}collect(e){this.time>=this.lootUntil&&(this.loot="");const t=e&&this.nearby(this.crates),i=this.nearby(this.kits,e?2.4:1.1),r=this.nearby(this.cells,e?2.4:1.35),s=t||i||r;if(!s)return;const o=s===i?Math.min(35,100-this.health):0,l=Math.min(100-this.ward,s===t?30:s===r?15:35-o);if(!o&&!l){this.loot="Ward full",this.lootUntil=this.time+.3;return}this.health+=o,this.ward+=l;const u=s===t?this.crates:s===i?this.kits:this.cells;u.splice(u.indexOf(s),1),this.loot=[o&&"+"+o+" health",l&&"+"+l+" ward"].filter(Boolean).join("  ·  "),this.lootUntil=this.time+1.6,this.effects.push({pos:s,height:.85,kind:"echo",age:0}),this.sound(o?"health":"confirm")}get groundAttack(){return this.enemies.find(e=>e.health&&e.attack>0&&(e.pattern==="slam"||e.pattern==="rupture"))}get weaponFrame(){if(this.cooldown>0){const e=so-this.cooldown;return e<as?Xt(zh,e):Xt(kh,e-as)}return this.charge>0?Xt(Fh,this.charge):Xt(di.pulsar.idle,this.time)}get power(){return this.cooldown>0?0:this.charge/Qu}tell(e,t=2.5){this.message=e,this.messageEnd=this.time+t}pan(e){const t=e.clone().sub(this.player).normalize();return t.x*ro(this.yaw)-t.y*yr(this.yaw)}get target(){let e,t=1/0;for(const i of this.enemies){if(i.health<=0)continue;const r=i.pos.clone().sub(this.player),s=r.x*yr(this.yaw)+r.y*ro(this.yaw),o=r.x*ro(this.yaw)-r.y*yr(this.yaw),l=1.55+Math.tan(this.pitch)*s,u=Math.min(.45,s*.035);s>0&&s<t&&Math.abs(o)<i.size*.24+u&&l>-.1-u&&l<i.size*.93+u&&(e=i,t=s)}return e}stain(e,t,i){this.scars.push({point:[e.x,.013,-e.y],normal:[0,1,0],cell:t,size:i,at:this.time}),this.scars.length>ps&&this.scars.shift()}burst(e,t,i,r,s=[0,0,0]){this.bursts.push({point:[e.x,t,-e.y],normal:s,cell:i,size:r,at:this.time}),this.bursts.length>5&&this.bursts.shift()}impact(e){const{fixture:t,crate:i,point:r,normal:s,doorLift:o}=e,l=new te(r[0],-r[2]);if(t!==void 0||i!==void 0){const u=t===void 0?void 0:Hn[t],f=u?.index===4,d=f||u?.index===9||u?.index===11;u&&t!==void 0&&(this.broken.push(t),l.set(u.x,u.z)),i!==void 0&&(l.copy(this.crates.splice(i,1)[0]),this.cells.push(l.clone(),l.clone().add(new te(.3,.18)))),this.sound(d?"splatter":"stone",this.pan(l)),this.sound(f?"portal":"deflect",this.pan(l)),this.stain(l,f?8:d?5:6,2.15),this.burst(l,r[1],d?3:6,2),this.effects.push({pos:l,height:r[1],age:0,kind:d?"blood":"cinders"}),f&&(this.cells.push(l.clone()),this.effects.push({pos:l,height:1.8,age:0,kind:"plasma"}));return}this.sound("stone",this.pan(l)),this.burst(l,r[1],6,.6,s),this.effects.push({pos:l,height:r[1],age:0,kind:"cinders"}),this.scars.push({point:r,normal:s,doorLift:o,cell:6,size:.94,at:this.time}),this.scars.length>ps&&this.scars.shift()}shoot(){this.sound("pulsar-fire"),this.flash=1,this.charge=0,this.cooldown=so;const e=this.target,t=this.trace?.(this);if(t&&(!e||t.distance*Math.cos(this.pitch)<e.pos.distanceTo(this.player)-.18)){this.impact(t);return}if(!e){this.sound("stone");return}this.hit=1,e.health--,e.hurt=.22,e!==this.boss&&!e.attack&&e.velocity.addScaledVector(e.pos.clone().sub(this.player).normalize(),e.kind==="joined"?.55:1.6);const i=e.pos.clone().lerp(this.player,.12);this.effects.push({kind:e===this.boss?"plasma":"blood",pos:i,height:e.size*.52,age:0}),this.burst(i,e.size*.52,3,e.health?.74:1.6),this.stain(e.pos,e.health?3:5,e.health?1.2:2.65),t&&t.distance-e.pos.distanceTo(this.player)<3&&t.fixture===void 0&&t.crate===void 0&&t.normal[1]===0&&(this.scars.push({point:t.point,normal:t.normal,doorLift:t.doorLift,cell:0,size:1.6,at:this.time}),this.scars.length>ps&&this.scars.shift()),this.sound(e.health?`${e.kind}-hurt`:`${e.kind}-death`,this.pan(i)),e.health||(this.kills++,this.sound("splatter",this.pan(i)),e!==this.boss&&this.cells.push(e.pos.clone()),e===this.boss?(this.bolts=[],this.phase="heart",this.tell("The machine stopped. The second heartbeat didn’t.",4)):this.enemies.every(r=>!r.health)&&(this.bolts=[],this.phase=this.records.length===2?"seal":"record",this.sound("confirm"),this.tell(this.phase==="seal"?"The two entries fit together. The seal yields.":this.records.length?"One entry is missing. Find the other register.":"Two registers are still lit. Find out who they counted.",4)))}readRegister(){const e=this.register,t=Math.sign(e.pos.x);this.records.push(Er.indexOf(e)),this.phase="defend",this.tell(e.entry,6),this.sound("murmur");const i=[Di("unfinished",-t*2.7,9,2.65,2,1.65),Di("penitent",-t*2.75,18,2.85,3,1)];this.records.length===2&&i.push(Di("joined",0,18.8,3.38,5,1.38));for(const[r,s]of i.entries())s.age=-.74-r*.48,this.effects.push({kind:"portal",pos:s.pos.clone(),height:1.35,age:0});this.enemies.push(...i)}hurt(e){if(this.damage>.4)return;const t=Math.min(this.ward,e);this.ward-=t,this.health=Math.max(0,this.health-e+t),this.damage=1,this.sound(t===e?"deflect":"wound"),this.health||(this.phase="dead")}updateEnemy(e,t){if(!e.health){e.death+=t;return}e.age+=t,e.hurt=Math.max(0,e.hurt-t);const i=.25+Math.abs(yr(e.seed))*.85;if(e.age>=i&&e.age-t<i&&this.sound(`${e.kind}-alert`,this.pan(e.pos)),e.age<1.25+i*.68)return;e.cooldown-=t;const r=e===this.boss,s=this.player.clone().sub(e.pos),o=s.length();if(e.attack>0){if(e.attack=Math.max(0,e.attack-t),e.pattern==="lunge"&&e.attack<.24){const f=e.aim.clone().sub(e.pos);e.pos.add(f.clampLength(0,Math.min(t*8.5,Math.max(0,o-1.1))))}r||this.resolveProps(e.pos),e.attack||this.release(e);return}if(r){const f=new te(2.85*yr(e.age*.9),40+1.4*ro(e.age*.76));e.pos.lerp(f,1-Math.exp(-t*1.55))}else sy(e,this.enemies,s,t),this.resolveProps(e.pos),e.pos.clamp(new te(-4.1,-3),new te(4.1,on-1.4));const l=r?19:e.kind==="penitent"?9:e.kind==="joined"?4.75:3.1;if(e.cooldown>0||e.hurt>0||o>l)return;e.pattern=iy(e,o),e.aim.copy(this.player),e.velocity.set(0,0);const u=Ms[e.pattern];e.attack=u.windup,e.cooldown=u.rest*(r&&e.health<=6?.84:1),e.casts++,this.sound(`${e.kind}-attack`,this.pan(e.pos)),e.pattern==="slam"&&this.tell("The Joined  /  Move clear",u.windup)}release(e){const{pattern:t,pos:i,aim:r}=e;if(t==="swipe"||t==="lunge"){i.distanceTo(this.player)<2&&r.distanceTo(this.player)<1.6&&this.hurt(t==="lunge"?16:12);return}if(t==="slam"){this.sound("gate",this.pan(r)),this.stain(r,6,2.95),this.burst(r,.2,6,2),this.effects.push({kind:"cinders",pos:r.clone(),height:.42,age:0}),r.distanceTo(this.player)<2.15&&this.hurt(21);return}if(t==="rupture"){this.sound("portal",this.pan(r)),this.effects.push({pos:r.clone(),age:0,height:1,kind:"plasma"}),r.distanceTo(this.player)<2.15&&this.hurt(24);return}const s=e===this.boss,o=r.clone().sub(i).normalize();for(const l of ry(t,s&&e.health<=6)){const u=o.clone().rotateAround(new te,l).multiplyScalar(s?7.4:5.3);this.bolts.push({pos:i.clone(),velocity:u})}this.sound("deflect",this.pan(i))}resolveProps(e){for(const[t,{x:i,z:r,radius:s}]of Hn.entries()){if(this.broken.includes(t))continue;const o=e.clone().sub(new te(i,r));o.length()<s+.32&&e.set(i,r).add(o.setLength(s+.32))}for(const t of[...this.crates,...Er.map(i=>i.pos)]){const i=e.clone().sub(t);i.length()<1.1&&e.copy(t).add(i.setLength(1.1))}}move(e,t){this.yaw+=e.yaw,this.pitch=Ia(this.pitch+e.pitch,-.76,.76);const i=new te(e.right,e.forward).clampLength(0,1),r=this.player.clone(),s=i.rotateAround(new te,-this.yaw).multiplyScalar(4.85);this.velocity.lerp(s,1-Math.exp(-t*(s.lengthSq()?13:19))),this.player.addScaledVector(this.velocity,t),this.lean=Pt.damp(this.lean,e.right*.018,8,t);for(const d of this.enemies){if(!d.health)continue;const a=this.player.clone().sub(d.pos),c=d===this.boss?2.8:d.kind==="joined"?1.6:1.12;a.length()<c&&this.player.copy(d.pos).add(a.setLength(c))}this.resolveProps(this.player);const o=this.phase==="boss"||this.phase==="heart",l=this.gateLift<.85?on-1.25:this.phase==="boss"?37:_i-1;this.player.y=Ia(this.player.y,o?on+1:-3,l);const u=Math.abs(this.player.y-on)<2?2.25:4.25;this.player.x=Ia(this.player.x,-u,u);const f=r.distanceTo(this.player);this.walk+=f,this.bob=Pt.damp(this.bob,yr(this.walk*2.25)*.043*Math.min(1,f/Math.max(1e-4,t*3)),16,t),this.walk>this.nextStep&&(this.nextStep=this.walk+1.4,this.sound(["step1","step2","step3"][Math.floor(this.walk/1.4)%3]))}step(e,t){const i=Math.max(1,Math.ceil(t*90)),r={...e,yaw:e.yaw/i,pitch:e.pitch/i};for(let s=0;s<i;s++)this.advance(r,t/i,s===0),r.use=!1}advance(e,t,i){if(!(this.phase==="dead"||this.phase==="won"||this.phase==="choice")){if(this.time+=t,this.time>=this.messageEnd&&(this.message=""),this.move(e,t),this.flash=Math.max(0,this.flash-t*6),this.hit=Math.max(0,this.hit-t*4),this.damage=Math.max(0,this.damage-t*1.8),this.bursts.length&&(this.bursts=this.bursts.filter(r=>this.time-r.at<1.2)),this.effects=this.effects.filter(r=>(r.age+=t)<.47),this.cooldown>0?(this.cooldown>so-as&&this.cooldown-t<=so-as&&this.sound("pulsar-vent"),this.cooldown-=t):(e.fire||this.charge>0)&&(this.charge||this.sound("pulsar-charge"),this.charge+=t,this.charge>=Qu&&this.shoot()),i&&this.collect(e.use&&!this.canUse),this.canUse&&e.use){if(this.phase==="record"){this.readRegister();return}if(this.phase==="heart"){this.phase="choice",this.sound("murmur");return}this.phase="cross",this.sound("gate"),this.tell("“Forty-seven. You signed her out. Now sign her back in.”",4)}this.phase==="cross"&&(this.gateLift=Math.min(1,this.gateLift+t*.72),this.player.y>on+2&&(this.phase="boss",this.enemies.push(this.boss),this.tell("Strafe to evade the Custodian’s pulses.",3.5))),(this.phase==="heart"||this.health<=30)&&this.time>=this.nextHeartbeat&&(this.sound("heart"),this.nextHeartbeat=this.time+1.35);for(const r of this.enemies)this.updateEnemy(r,t);this.bolts=this.bolts.filter(r=>(r.pos.addScaledVector(r.velocity,t),r.pos.distanceTo(this.player)<.68?(this.hurt(18),!1):r.pos.y>-4&&r.pos.y<_i+1&&Math.abs(r.pos.x)<5.7))}}}const uy=[{seconds:4.8,caption:"Nineteen years ago, the last hospital in Hallow closed its doors.",sound:"gate",from:[1.12,1.06,13.8],to:[-.54,2.3,16.6],look:[0,3.28,on],fov:58},{seconds:4.8,caption:"The death certificates kept coming. So did the spare parts.",sound:"murmur",from:[1.75,3.65,2.95],to:[.76,4.5,4.16],look:[-1.24,4.38,5.63],follow:.67,fov:44},{seconds:4.6,caption:"They took the sick apart and grew new workers from what was left.",sound:"heart",from:[-2.18,2.87,6.32],to:[-2.74,2.18,7.64],look:[-5.32,2.82,8.65],fov:47},{seconds:4.7,caption:"When I woke up, I could feel two hearts beating in my chest.",sound:"heart",from:[1.6,1.18,2.24],to:[2.44,1.56,3.37],look:[3.42,1.45,4.9],fov:46},{seconds:4.1,caption:"One of them knew my name.",sound:"unfinished-alert",from:[0,.43,-1.42],to:[0,1.55,0],look:[0,1.55,6],fov:64}],fy=[{seconds:3.3,caption:"The foreman still counts every heart on the line.",sound:"portal",from:[-1.9,.54,29],to:[1.13,1.1,33],look:[0,3,41],fov:57},{seconds:3,caption:"“Forty-seven. You have one too many.”",sound:"custodian-alert",from:[.84,3.4,35.1],to:[-.45,3.49,36.85],look:[0,3.4,41],fov:54}],hy={prologue:uy,custodian:fy};class dy{constructor(e,t=!1){this.reel=e,this.replay=t}reel;replay;index=0;elapsed=0;time=0;get shot(){return hy[this.reel][this.index]}advance(e){this.elapsed+=e,this.time+=e,this.elapsed>=this.shot.seconds&&(this.elapsed-=this.shot.seconds,this.index++)}get fade(){return 1-Pt.smoothstep(Math.min(this.elapsed,this.shot.seconds-this.elapsed),0,.44)}position(e){const{from:t,to:i,seconds:r,look:s,fov:o,follow:l=0}=this.shot,u=Pt.smootherstep(this.elapsed,0,r),f=l*this.elapsed;e.position.set(Pt.lerp(t[0],i[0],u),Pt.lerp(t[1],i[1],u),-Pt.lerp(t[2],i[2],u)-f-.002),e.lookAt(s[0],s[1],-s[2]-f),e.fov=o}}function Oc(n){const e=Object.values(n).filter(i=>typeof i=="number");return Object.entries(n).filter(([i,r])=>e.indexOf(+i)===-1).map(([i,r])=>r)}function ef(n,e="|"){return n.map(t=>Xh(t)).join(e)}function Fc(n,e){return typeof e=="bigint"?e.toString():e}class py{constructor(e){this._getter=e,this._value=void 0}get value(){const e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}}function xl(n){return new py(n)}function my(n){return n==null}function yl(n){const e=n.startsWith("^")?1:0,t=n.endsWith("$")?n.length-1:n.length;return n.slice(e,t)}function _y(n,e){const t=n/e,i=Math.round(t),r=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-i)<r?0:t-i}function Ji(n,e,t){Object.defineProperty(n,e,{value:t,writable:!0,enumerable:!0,configurable:!0})}function Bh(n){const e=Object.getOwnPropertyDescriptor(n,"shape");return e?.get?e.get.raw:e?.value}function Kn(n){return Bh(n._zod.def)??n._zod.def.shape}function Vh(n,e,t){Object.defineProperty(n,e,{get(){const i=t();return Ji(this,e,i),i},enumerable:!0,configurable:!0})}function Gh(n,e,t){e in n?Ji(n,e,t):n[e]=t}function Yi(n,e,t,i){const r=Kn(e);for(const s of t){const o=Object.getOwnPropertyDescriptor(r,s);o.enumerable&&(o.get?Vh(n,s,()=>{const l=e._zod.def.shape[s];return i?i(l,s):l}):Gh(n,s,i?i(o.value,s):o.value))}}function gy(n,e){for(const t of Reflect.ownKeys(e)){const i=Object.getOwnPropertyDescriptor(e,t);i.enumerable&&(i.get?Vh(n,t,()=>e[t]):Gh(n,t,i.value))}}function Qt(...n){const e={};for(const t of n){const i=Object.getOwnPropertyDescriptors(t);Object.assign(e,i)}return Object.defineProperties({},e)}function vy(n){return JSON.stringify(n)}function xy(n){return n.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Hh="captureStackTrace"in Error?Error.captureStackTrace:(...n)=>{};function Co(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}const yy=xl(()=>{if(In.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const n=Function;return new n(""),!0}catch{return!1}});function Es(n){if(Co(n)===!1)return!1;const e=n.constructor;if(e===void 0||typeof e!="function")return!0;const t=e.prototype;return!(Co(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Wh(n){return Es(n)?{...n}:Array.isArray(n)?[...n]:n instanceof Map?new Map(n):n instanceof Set?new Set(n):n}const Sy=new Set(["string","number","symbol"]);function Lr(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Mi(n,e,t){const i=new n._zod.constr(e??n._zod.def);return(!e||t?.parent)&&(i._zod.parent=n),i}function Re(n){const e=n;if(!e)return{};if(typeof e=="string")return{error:()=>e};if(e?.message!==void 0){if(e?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");e.error=e.message}return delete e.message,typeof e.error=="string"?{...e,error:()=>e.error}:e}function Xh(n){return typeof n=="bigint"?n.toString()+"n":typeof n=="string"?`"${n}"`:`${n}`}function by(n){return Object.keys(n).filter(e=>n[e]._zod.optin!==void 0&&n[e]._zod.optout==="optional")}const $h={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},My={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function Ey(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return Yi(s,n,Wo(n,e)),Mi(n,Qt(t,{shape:s,checks:[]}))}function Wo(n,e){const t=Kn(n),i=[];for(const r of Reflect.ownKeys(e)){if(!Object.getOwnPropertyDescriptor(t,r)?.enumerable)throw new Error(`Unrecognized key: "${String(r)}"`);e[r]&&i.push(r)}return i}function wy(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(Wo(n,e)),o={};return Yi(o,n,Reflect.ownKeys(Kn(n)).filter(l=>!s.has(l))),Mi(n,Qt(t,{shape:o,checks:[]}))}function Ay(n,e){if(!Es(e))throw new Error("Invalid input to extend: expected a plain object");const t=n._zod.def.checks;if(t&&t.length>0){const r=Kn(n);for(const s of Reflect.ownKeys(e))if(Object.getOwnPropertyDescriptor(r,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Mi(n,Qt(n._zod.def,{shape:Zh(n,e)}))}function Zh(n,e){const t={};return Yi(t,n,Reflect.ownKeys(Kn(n))),gy(t,e),t}function Ty(n,e){if(!Es(e))throw new Error("Invalid input to safeExtend: expected a plain object");return Mi(n,Qt(n._zod.def,{shape:Zh(n,e)}))}function Ry(n,e){if(!e?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(n._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};Yi(t,n,Reflect.ownKeys(Kn(n))),Yi(t,e,Reflect.ownKeys(Kn(e)));const i=Qt(n._zod.def,{shape:t,get catchall(){return e._zod.def.catchall},checks:e._zod.def.checks??[]});return Mi(n,i)}function tf(n,e,t,i="partial"){const s=e._zod.def.checks;if(s&&s.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinements`);const l=t?new Set(Wo(e,t)):void 0,u={};return Yi(u,e,Reflect.ownKeys(Kn(e)),n&&((f,d)=>l&&!l.has(d)?f:new n({type:"optional",innerType:f}))),Mi(e,Qt(e._zod.def,{shape:u,checks:[]}))}function Cy(n,e,t){const i=t?new Set(Wo(e,t)):void 0,r={};return Yi(r,e,Reflect.ownKeys(Kn(e)),(s,o)=>i&&!i.has(o)?s:new n({type:"nonoptional",innerType:s})),Mi(e,Qt(e._zod.def,{shape:r}))}function Wn(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue!==!0)return!0;return!1}function Py(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue===!1)return!0;return!1}function qh(n,e){return e.map(t=>{var i;return(i=t).path??(i.path=[]),t.path.unshift(n),t})}function ts(n){return typeof n=="string"?n:n?.message}function nf(n){const e=[];for(const t of n??[]){const i=t._zod.def;if(!/_(length|size)$|_equals$/.test(i.check))break;const r=i.maximum??i.length??i.size;r>=0&&e.push([r,t])}return e}function zc(n,e,t){var i;for(let r=e;r<n.length;r++)(i=n[r]).schema??(i.schema=t)}function Vr(n,e,t){var i;const r=n.inst?._zod?.traits;r?.has("$ZodType")&&(r.has("$ZodCheck")?(i=n).schema??(i.schema=n.inst):n.schema=n.inst);const s=n.schema!==n.inst?n.schema?._zod.def?.error:void 0,o=n.message?n.message:ts(n.inst?._zod.def?.error?.(n))??ts(s?.(n))??ts(e?.error?.(n))??ts(t.customError?.(n))??ts(t.localeError?.(n))??"Invalid input",l={};for(const u of Object.keys(n))u==="inst"||u==="schema"||u==="continue"||u==="input"||u==="__proto__"||(l[u]=n[u]);return l.path??(l.path=[]),l.message=o,e?.reportInput&&(l.input=n.input),l}const Iy=/[\uD800-\uDBFF]/;function Sl(n){const e=n.length;if(!Iy.test(n))return e;let t=e;for(let i=0;i<e-1;i++)(n.charCodeAt(i)&64512)===55296&&(n.charCodeAt(i+1)&64512)===56320&&(t--,i++);return t}function bl(n){return Array.isArray(n)?"array":typeof n=="string"?"string":"unknown"}function Ly(n){const e=typeof n;switch(e){case"number":return Number.isNaN(n)?"nan":"number";case"object":{if(n===null)return"null";if(Array.isArray(n))return"array";const t=n;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return e}function ws(...n){const[e,t,i]=n;return typeof e=="string"?{message:e,code:"custom",input:t,inst:i}:{...e}}function Dy(n,e){for(const t in e){const i=Object.getOwnPropertyDescriptor(e,t);i.get?Object.defineProperty(n,t,{...i,enumerable:!1}):Uy(n,t,i.value)}}function vi(n,e,t,i=!0){return Object.defineProperty(n,e,{configurable:!0,writable:!0,enumerable:i,value:t}),t}function Yh(n,e,t){return vi(n,e,t,!1)}function jh(n,e){for(const t in n){const i=n[t];Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){return vi(this,t,i(this))},set(r){vi(this,t,r)}})}return e}function Uy(n,e,t){Object.defineProperty(n,e,{configurable:!0,get(){return this==null?t:vi(this,e,t.bind(this))},set(i){vi(this,e,i)}})}function Ny(n,e){const t=Object.getPrototypeOf(n);return e in t?void 0:t}let La,ui=!1;const Oy={configurable:!0,get(){ui=!0}};function je(n,e,t){const i=Object.getPrototypeOf(n._zod);if(e in i&&La!==n._zod){La=void 0;return}La=n._zod,Object.defineProperty(i,e,{configurable:!0,get(){Object.defineProperty(this,e,Oy);const r=ui;ui=!1;try{const s=t(this);return ui?delete this[e]:Object.defineProperty(this,e,{configurable:!0,writable:!0,value:s}),ui=ui||r,s}catch(s){throw delete this[e],ui=ui||r,s}},set(r){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:r})}})}function Fy(n,e,t,i){const r=Ny(n,e);r&&Object.defineProperty(r,e,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,e,s),s.value=t(this),Object.defineProperty(this,e,s),s.value},set(s){Object.defineProperty(this,e,{configurable:!0,writable:!0,enumerable:i,value:s})}})}const zy="~constantCatch";function ky(n){const e=()=>n;return e[zy]=!0,e}var rf;const Da={value:void 0,enumerable:!1};let sf="captureStackTrace"in Error?Error:null;function By(n){const e=sf;if(e){const t=e.stackTraceLimit;if(typeof t=="number"){try{e.stackTraceLimit=0}catch{return sf=null,new n}try{return new n}finally{e.stackTraceLimit=t}}}return new n}function Y(n,e,t,i){const r={};function s(c){this.def=c,this.constr=a,this.traits=new Set}s.prototype=r;const o=t,l=o&&new WeakSet;function u(c,h){if(c._zod){if(c._zod.traits.has(n))return}else{Da.value=new s(h);try{Object.defineProperty(c,"_zod",Da)}finally{Da.value=void 0}}if(c._zod.traits.add(n),e(c,h),l){const g=Object.getPrototypeOf(c),_=c._zod.constr.prototype;let m=g;for(;m&&m!==_;)m=Object.getPrototypeOf(m);const v=m??g;l.has(v)||(l.add(v),Dy(v,o))}const p=a.prototype;for(const g in p)Object.prototype.hasOwnProperty.call(p,g)&&(g in c||(c[g]=p[g].bind(c)))}const f=i?.Parent??Object;class d extends f{}Object.defineProperty(d,"name",{value:n});function a(c){const h=i?.Parent?By(d):this;u(h,c);const p=h._zod.deferred;if(p){for(const _ of p)_();h._zod.deferred=void 0}const g=globalThis.__zod_globalConfig?.postProcessor;return g&&g(h),h}return Object.defineProperty(a,"init",{value:u}),Object.defineProperty(a,Symbol.hasInstance,{value:c=>i?.Parent&&c instanceof i.Parent?!0:c?._zod?.traits?.has(n)}),Object.defineProperty(a,"name",{value:n}),a}class Hi extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Jh extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name="ZodEncodeError"}}(rf=globalThis).__zod_globalConfig??(rf.__zod_globalConfig={});const In=globalThis.__zod_globalConfig;function Ei(n){return n&&Object.assign(In,n),In}function Vy(){const n=this._zod;return n.message??(n.message=JSON.stringify(n.def,Fc,2)),n.message}function Gy(n){this._zod.message=n}const Hy={get:Vy,set:Gy,enumerable:!0,configurable:!0},Ua={value:void 0,enumerable:!1},of=new WeakSet([Object.prototype,Error.prototype]),Wy=(n,e)=>{n.name="$ZodError",Ua.value=e,Object.defineProperty(n,"issues",Ua),Ua.value=void 0,Object.defineProperty(n,"message",Hy);const t=Object.getPrototypeOf(n);of.has(t)||(of.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))},Xy=Y("$ZodError",Wy);function $y(n,e,t){return Object.prototype.hasOwnProperty.call(n,e)||(e==="__proto__"?Object.defineProperty(n,e,{value:t(),writable:!0,enumerable:!0,configurable:!0}):n[e]=t()),n[e]}function Zy(n,e=t=>t.message){const t={},i=[];for(const r of n.issues)r.path.length>0?$y(t,r.path[0],()=>[]).push(e(r)):i.push(e(r));return{formErrors:i,fieldErrors:t}}function qy(n,e=t=>t.message){const t={_errors:[]},i=(r,s=[])=>{for(const o of r.issues)if(o.code==="invalid_union"&&o.errors.length)o.errors.map(l=>i({issues:l},[...s,...o.path]));else if(o.code==="invalid_key")i({issues:o.issues},[...s,...o.path]);else if(o.code==="invalid_element")i({issues:o.issues},[...s,...o.path]);else{const l=[...s,...o.path];if(l.length===0)t._errors.push(e(o));else{let u=t,f=0;for(;f<l.length;){const d=l[f],a=f===l.length-1;if(d==="_errors"){a&&u._errors.push(e(o)),f++;continue}Object.prototype.hasOwnProperty.call(u,d)||Object.defineProperty(u,d,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const c=u[d];a&&c._errors.push(e(o)),u=c,f++}}}};return i(n),t}function Xo(n,e){return{callee:e?.callee??n,Err:e?.Err}}const Ml=n=>{const e=(t,i,r,s)=>{const o=r?{...r,async:!1}:{async:!1},l=t._zod.run({value:i,issues:[]},o);if(l instanceof Promise)throw new Hi;if(l.issues.length){const u=new(s?.Err??n)(l.issues.map(f=>Vr(f,o,Ei())));throw Hh(u,s?.callee??e),u}return l.value};return e},El=n=>{const e=async(t,i,r,s)=>{const o=r?{...r,async:!0}:{async:!0};let l=t._zod.run({value:i,issues:[]},o);if(l instanceof Promise&&(l=await l),l.issues.length){const u=new(s?.Err??n)(l.issues.map(f=>Vr(f,o,Ei())));throw Hh(u,s?.callee??e),u}return l.value};return e},wl=n=>(e,t,i)=>{const r=i?{...i,async:!1}:{async:!1},s=e._zod.run({value:t,issues:[]},r);if(s instanceof Promise)throw new Hi;return s.issues.length?Kh(n,s.issues,r):{success:!0,data:s.value}};function Kh(n,e,t){let i;return{success:!1,get error(){return i||(i=new n(e.map(r=>Vr(r,t,Ei()))),e=void 0,t=void 0),i},set error(r){i=r,e=void 0,t=void 0}}}const Al=n=>async(e,t,i)=>{const r=i?{...i,async:!0}:{async:!0};let s=e._zod.run({value:t,issues:[]},r);return s instanceof Promise&&(s=await s),s.issues.length?Kh(n,s.issues,r):{success:!0,data:s.value}},Yy=Symbol.for("zod.compile.invalid"),jy=Symbol.for("zod.compile.fallback"),Jy=((n,e,t)=>{const i=n._zod.bag.validator;if(i!==void 0){if(i(e)!==Yy)return!0;if(i.definite===!0&&t===void 0)return!1}return Ky(n,e,t)});function Ky(n,e,t){const i=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},r=n._zod.bag.fallbackRun;let s;if(r?(i[jy]=!0,s=r({value:e,issues:[]},i)):s=n._zod.run({value:e,issues:[]},i),s instanceof Promise)throw new Hi;return s.issues.length===0}const Qy=async(n,e,t)=>{const i=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let r=n._zod.run({value:e,issues:[]},i);return r instanceof Promise&&(r=await r),r.issues.length===0},eS=n=>{const e=Ml(n),t=(i,r,s,o)=>{const l=s?{...s,direction:"backward"}:{direction:"backward"};return e(i,r,l,Xo(t,o))};return t},tS=n=>{const e=Ml(n),t=(i,r,s,o)=>e(i,r,s,Xo(t,o));return t},nS=n=>{const e=El(n),t=async(i,r,s,o)=>{const l=s?{...s,direction:"backward"}:{direction:"backward"};return await e(i,r,l,Xo(t,o))};return t},iS=n=>{const e=El(n),t=async(i,r,s,o)=>await e(i,r,s,Xo(t,o));return t},rS=n=>(e,t,i)=>{const r=i?{...i,direction:"backward"}:{direction:"backward"};return wl(n)(e,t,r)},sS=n=>(e,t,i)=>wl(n)(e,t,i),oS=n=>async(e,t,i)=>{const r=i?{...i,direction:"backward"}:{direction:"backward"};return Al(n)(e,t,r)},aS=n=>async(e,t,i)=>Al(n)(e,t,i),cS=/^[cC][0-9a-z]{6,}$/,lS=/^[0-9a-z]+$/,uS=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,fS=/^[0-9a-vA-V]{20}$/,hS=/^[A-Za-z0-9]{27}$/,dS=/^[a-zA-Z0-9_-]{21}$/;function pS(n){return new RegExp(`^[a-zA-Z0-9_-]{${n}}$`)}const mS=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,_S=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,af=n=>n?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,gS=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,vS="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function xS(){return new RegExp(vS,"u")}const yS=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,SS=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,bS=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,MS=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,ES=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,wS=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,AS=/^https?$/,TS=/^\+[1-9]\d{6,14}$/,Qh="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function RS(n){return new RegExp(`^${n}$`)}const CS=RS(Qh);function kc(n){const e="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof n.precision=="number"?n.precision===-1?`${e}`:n.precision===0?`${e}:[0-5]\\d`:`${e}:[0-5]\\d\\.\\d{${n.precision}}`:n.seconds?`${e}:[0-5]\\d(?:\\.\\d+)?`:`${e}(?::[0-5]\\d(?:\\.\\d+)?)?`}function PS(n){return new RegExp(`^${kc(n)}$`)}function IS(n){const e=["Z"];n.offset&&e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${kc({precision:n.precision,seconds:!0})}(?:${e.join("|")})`,i=n.local?`${t}|${kc({precision:n.precision})}`:t;return new RegExp(`^${Qh}T(?:${i})$`)}const LS=/^[\s\S]{0,}$/,DS=/^-?\d+(?:\.\d+)?$/,US=/^[^A-Z]*$/,NS=/^[^a-z]*$/,Yt=Y("$ZodCheck",(n,e)=>{var t;n._zod??(n._zod={}),n._zod.def=e,(t=n._zod).onattach??(t.onattach=[])}),Tl=n=>{const e=n.value;return!my(e)&&e.length!==void 0},Po={number:"number",bigint:"bigint",object:"date"},ed=Y("$ZodCheckLessThan",(n,e)=>{Yt.init(n,e);const t=Po[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value<=e.value:i.value<e.value)||i.issues.push({origin:Po[typeof i.value]??t,code:"too_big",maximum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),td=Y("$ZodCheckGreaterThan",(n,e)=>{Yt.init(n,e);const t=Po[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value>=e.value:i.value>e.value)||i.issues.push({origin:Po[typeof i.value]??t,code:"too_small",minimum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),OS=Y("$ZodCheckMultipleOf",(n,e)=>{Yt.init(n,e),n._zod.check=t=>{if(typeof t.value!=typeof e.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?e.value!==BigInt(0)&&t.value%e.value===BigInt(0):_y(t.value,e.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:e.value,input:t.value,inst:n,continue:!e.abort})}}),FS=Y("$ZodCheckNumberFormat",(n,e)=>{Yt.init(n,e),e.format=e.format||"float64";const t=e.format?.includes("int"),i=t?"int":"number",[r,s]=$h[e.format];n._zod.check=o=>{const l=o.value;if(t){if(!Number.isInteger(l)){o.issues.push({expected:i,format:e.format,code:"invalid_type",continue:!1,input:l,inst:n});return}if(!Number.isSafeInteger(l)){l>0?o.issues.push({input:l,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort}):o.issues.push({input:l,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort});return}}l<r&&o.issues.push({origin:"number",input:l,code:"too_small",minimum:r,inclusive:!0,inst:n,continue:!e.abort}),l>s&&o.issues.push({origin:"number",input:l,code:"too_big",maximum:s,inclusive:!0,inst:n,continue:!e.abort})}}),zS=Y("$ZodCheckMaxLength",(n,e)=>{var t;Yt.init(n,e),(t=n._zod.def).when??(t.when=Tl),n._zod.check=i=>{const r=i.value,s=r.length;if((typeof r=="string"&&s>e.maximum?Sl(r):s)<=e.maximum)return;const l=bl(r);i.issues.push({origin:l,code:"too_big",maximum:e.maximum,inclusive:!0,input:r,inst:n,continue:!e.abort})}}),kS=Y("$ZodCheckMinLength",(n,e)=>{var t;Yt.init(n,e),(t=n._zod.def).when??(t.when=Tl),n._zod.check=i=>{const r=i.value,s=r.length;if((typeof r=="string"&&s>=e.minimum&&s<e.minimum*2?Sl(r):s)>=e.minimum)return;const l=bl(r);i.issues.push({origin:l,code:"too_small",minimum:e.minimum,inclusive:!0,input:r,inst:n,continue:!e.abort})}}),BS=Y("$ZodCheckLengthEquals",(n,e)=>{var t;Yt.init(n,e),(t=n._zod.def).when??(t.when=Tl),n._zod.check=i=>{const r=i.value,s=r.length,o=typeof r=="string"&&s>=e.length&&s<=e.length*2?Sl(r):s;if(o===e.length)return;const l=bl(r),u=o>e.length;i.issues.push({origin:l,...u?{code:"too_big",maximum:e.length}:{code:"too_small",minimum:e.length},inclusive:!0,exact:!0,input:i.value,inst:n,continue:!e.abort})}}),$o=Y("$ZodCheckStringFormat",(n,e)=>{var t,i;Yt.init(n,e),e.pattern?(t=n._zod).check??(t.check=r=>{e.pattern.lastIndex=0,!e.pattern.test(r.value)&&r.issues.push({origin:"string",code:"invalid_format",format:e.format,input:r.value,...e.pattern?{pattern:e.pattern.toString()}:{},inst:n,continue:!e.abort})}):(i=n._zod).check??(i.check=()=>{})}),VS=Y("$ZodCheckRegex",(n,e)=>{$o.init(n,e),n._zod.check=t=>{e.pattern.lastIndex=0,!e.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:e.pattern.toString(),inst:n,continue:!e.abort})}}),GS=Y("$ZodCheckLowerCase",(n,e)=>{e.pattern??(e.pattern=US),$o.init(n,e)}),HS=Y("$ZodCheckUpperCase",(n,e)=>{e.pattern??(e.pattern=NS),$o.init(n,e)}),WS=Y("$ZodCheckIncludes",(n,e)=>{Yt.init(n,e);const t=Lr(e.includes),i=new RegExp(typeof e.position=="number"?`^.{${e.position},}${t}`:t);e.pattern=i,n._zod.check=r=>{r.value.includes(e.includes,e.position)||r.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:e.includes,input:r.value,inst:n,continue:!e.abort})}}),XS=Y("$ZodCheckStartsWith",(n,e)=>{Yt.init(n,e);const t=new RegExp(`^${Lr(e.prefix)}.*`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.startsWith(e.prefix)||i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:e.prefix,input:i.value,inst:n,continue:!e.abort})}}),$S=Y("$ZodCheckEndsWith",(n,e)=>{Yt.init(n,e);const t=new RegExp(`.*${Lr(e.suffix)}$`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.endsWith(e.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:e.suffix,input:i.value,inst:n,continue:!e.abort})}}),ZS=Y("$ZodCheckOverwrite",(n,e)=>{Yt.init(n,e),n._zod.check=t=>{t.value=e.tx(t.value)}});class qS{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{this.indent-=1}}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}const i=e.split(`
`).filter(o=>o),r=Math.min(...i.map(o=>o.length-o.trimStart().length)),s=i.map(o=>o.slice(r)).map(o=>" ".repeat(this.indent*2)+o);for(const o of s)this.content.push(o)}compile(){const e=Function,t=this?.content??[""];return new e(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const YS={major:4,minor:6,patch:7},xt=Y("$ZodType",(n,e)=>{var t;n??(n={}),n._zod.def=e,n._zod.bag=n._zod.bag||{},n._zod.version=YS;const i=n._zod.def.checks,r=n._zod.traits.has("$ZodCheck")?[n,...i??[]]:i?.length?[...i]:[];for(const s of r)for(const o of s._zod.onattach)o(n);if(r.length===0)(t=n._zod).deferred??(t.deferred=[]),n._zod.deferred?.push(()=>{n._zod.run=n._zod.parse});else{const s=(l,u,f)=>{if(l.memo)return l;let d=Wn(l),a;for(const c of u){if(c._zod.def.when){if(Py(l)||!c._zod.def.when(l))continue}else if(d)continue;const h=l.issues.length,p=c._zod.check(l);if(p instanceof Promise&&f?.async===!1)throw new Hi;if(a||p instanceof Promise)a=(a??Promise.resolve()).then(async()=>{await p,l.issues.length!==h&&(zc(l.issues,h,n),d||(d=Wn(l,h)))});else{if(l.issues.length===h)continue;zc(l.issues,h,n),d||(d=Wn(l,h))}}return a?a.then(()=>l):l},o=(l,u,f)=>{if(Wn(l))return l.aborted=!0,l;const d=s(u,r,f);if(d instanceof Promise){if(f.async===!1)throw new Hi;return d.then(a=>n._zod.parse(a,f))}return n._zod.parse(d,f)};n._zod.run=(l,u)=>{if(u.skipChecks)return n._zod.parse(l,u);if(u.direction==="backward"){const d=n._zod.parse({value:l.value,issues:[]},{...u,skipChecks:!0});return d instanceof Promise?d.then(a=>o(a,l,u)):o(d,l,u)}const f=n._zod.parse(l,u);if(f instanceof Promise){if(u.async===!1)throw new Hi;return f.then(d=>s(d,r,u))}return s(f,r,u)}}},{get"~standard"(){return Yh(this,"~standard",id(this))},set"~standard"(n){vi(this,"~standard",n)}}),nd=(n,e)=>n.issues.length?{issues:n.issues.map(t=>Vr(t,e,Ei()))}:{value:n.value};async function jS(n,e){const t={async:!0};return nd(await n._zod.run({value:e,issues:[]},t),t)}function id(n){return{validate:e=>{const t={async:!1};try{const i=n._zod.run({value:e,issues:[]},t);if(!(i instanceof Promise))return nd(i,t)}catch{}return jS(n,e)},vendor:"zod",version:1}}const Rl=Y("$ZodString",(n,e)=>{xt.init(n,e),n._zod.pattern=e.pattern??LS,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:n}),t}}),dt=Y("$ZodStringFormat",(n,e)=>{$o.init(n,e),Rl.init(n,e)}),JS=Y("$ZodGUID",(n,e)=>{e.pattern??(e.pattern=_S),dt.init(n,e)}),KS=Y("$ZodUUID",(n,e)=>{if(e.version){const i={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[e.version];if(i===void 0)throw new Error(`Invalid UUID version: "${e.version}"`);e.pattern??(e.pattern=af(i))}else e.pattern??(e.pattern=af());dt.init(n,e)}),QS=Y("$ZodEmail",(n,e)=>{e.pattern??(e.pattern=gS),dt.init(n,e)}),rd=1,Io=2;function sd(n){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(n):(new URL(n),!0)}catch{return!1}}function eb(n,e){return!("normalize"in e)&&!("hostname"in e)&&!("protocol"in e)?sd(n)||Io:tb(n,e)}function tb(n,e){if(!e.normalize&&e.protocol?.source===AS.source&&!/^https?:\/\//i.test(n))return rd;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(n)??Io}return new URL(n)}catch{return Io}}const nb=/[\t\n\r]/g;function cf(n){return n.replace(nb,"")}function ib(n,e){return e.lastIndex=0,e.test(n.hostname)}function rb(n,e){return e.lastIndex=0,e.test(n.protocol.endsWith(":")?n.protocol.slice(0,-1):n.protocol)}const sb=Y("$ZodURL",(n,e)=>{dt.init(n,e),n._zod.check=t=>{try{const i=t.value.trim(),r=eb(i,e);if(r===rd){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:n,continue:!e.abort});return}if(r===Io){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort});return}if(r===!0){t.value=cf(i);return}e.hostname&&!ib(r,e.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:e.hostname.source,input:t.value,inst:n,continue:!e.abort}),e.protocol&&!rb(r,e.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:e.protocol.source,input:t.value,inst:n,continue:!e.abort}),t.value=e.normalize?r.href:cf(i);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort})}}}),ob=Y("$ZodEmoji",(n,e)=>{e.pattern??(e.pattern=xS()),dt.init(n,e)}),ab=Y("$ZodNanoID",(n,e)=>{if(e.length!==void 0&&(!Number.isInteger(e.length)||e.length<1))throw new Error(`Invalid nanoid length: ${e.length}`);e.pattern??(e.pattern=e.length===void 0?dS:pS(e.length)),dt.init(n,e)}),cb=Y("$ZodCUID",(n,e)=>{e.pattern??(e.pattern=cS),dt.init(n,e)}),lb=Y("$ZodCUID2",(n,e)=>{e.pattern??(e.pattern=lS),dt.init(n,e)}),ub=Y("$ZodULID",(n,e)=>{e.pattern??(e.pattern=uS),dt.init(n,e)}),fb=Y("$ZodXID",(n,e)=>{e.pattern??(e.pattern=fS),dt.init(n,e)}),hb=Y("$ZodKSUID",(n,e)=>{e.pattern??(e.pattern=hS),dt.init(n,e)}),db=Y("$ZodISODateTime",(n,e)=>{e.pattern??(e.pattern=IS(e)),dt.init(n,e)}),pb=Y("$ZodISODate",(n,e)=>{e.pattern??(e.pattern=CS),dt.init(n,e)}),mb=Y("$ZodISOTime",(n,e)=>{e.pattern??(e.pattern=PS(e)),dt.init(n,e)}),_b=Y("$ZodISODuration",(n,e)=>{e.pattern??(e.pattern=mS),dt.init(n,e)}),gb=Y("$ZodIPv4",(n,e)=>{e.pattern??(e.pattern=yS),dt.init(n,e)}),vb=/^[0-9a-fA-F:.]+$/;function od(n){return vb.test(n)?sd(`http://[${n}]`):!1}const xb=Y("$ZodIPv6",(n,e)=>{e.pattern??(e.pattern=SS),dt.init(n,e),n._zod.check=t=>{od(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:n,continue:!e.abort})}}),yb=Y("$ZodCIDRv4",(n,e)=>{e.pattern??(e.pattern=bS),dt.init(n,e)});function Sb(n){const e=n.split("/");if(e.length!==2)return!1;const[t,i]=e;if(!i)return!1;const r=Number(i);return`${r}`!==i||r<0||r>128?!1:od(t)}const bb=Y("$ZodCIDRv6",(n,e)=>{e.pattern??(e.pattern=MS),dt.init(n,e),n._zod.check=t=>{Sb(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:n,continue:!e.abort})}});function ad(n){if(n==="")return!0;if(/\s/.test(n)||n.length%4!==0)return!1;try{return atob(n),!0}catch{return!1}}const cd=/^[0-9a-zA-Z+/]*={0,2}$/,Mb=Y("$ZodBase64",(n,e)=>{e.pattern??(e.pattern=cd),dt.init(n,e),n._zod.check=t=>{ad(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:n,continue:!e.abort})}}),Cl=/^[A-Za-z0-9_-]*$/;function Eb(n){if(!Cl.test(n))return!1;const e=n.replace(/[-_]/g,i=>i==="-"?"+":"/"),t=e.padEnd(Math.ceil(e.length/4)*4,"=");return ad(t)}const wb=Y("$ZodBase64URL",(n,e)=>{e.pattern??(e.pattern=Cl),dt.init(n,e),n._zod.check=t=>{Eb(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:n,continue:!e.abort})}}),Ab=Y("$ZodE164",(n,e)=>{e.pattern??(e.pattern=TS),dt.init(n,e)});function Tb(n,e=null){try{const t=n.split(".");if(t.length!==3)return!1;const[i]=t;if(!i)return!1;const r=JSON.parse(atob(i));return!("typ"in r&&r?.typ!=="JWT"||!r.alg||e&&(!("alg"in r)||r.alg!==e))}catch{return!1}}const Rb=Y("$ZodJWT",(n,e)=>{dt.init(n,e),n._zod.check=t=>{Tb(t.value,e.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:n,continue:!e.abort})}}),ld=Y("$ZodNumber",(n,e)=>{xt.init(n,e),n._zod.pattern=DS,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=Number(t.value)}catch{}const r=t.value;if(typeof r=="number"&&!Number.isNaN(r)&&Number.isFinite(r))return t;const s=typeof r=="number"?Number.isNaN(r)?"NaN":Number.isFinite(r)?void 0:String(r):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:r,inst:n,...s?{received:s}:{}}),t}}),Cb=Y("$ZodNumberFormat",(n,e)=>{FS.init(n,e),ld.init(n,e)}),Pb=Y("$ZodUnknown",(n,e)=>{xt.init(n,e),n._zod.parse=t=>t}),Ib=Y("$ZodNever",(n,e)=>{xt.init(n,e),n._zod.parse=(t,i)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:n}),t)});function Lb(n,e){const t=nf(n._zod.def.checks);if(!t.length)return;const i=Math.min(...t.map(s=>s[0])),r=n._zod.parse;n._zod.parse=(s,o)=>{const l=e(s.value);if(l>i&&!o?.skipChecks&&o?.direction!=="backward"){for(const[u,f]of nf(n._zod.def.checks))if(l>u&&f._zod.def.when(s)){const d=s.issues.length;return f._zod.check(s),s.issues[d].continue=!1,zc(s.issues,d,n),s}}return r(s,o)}}const Db=n=>Array.isArray(n)?n.length:-1;function lf(n,e,t){n.issues.length&&e.issues.push(...qh(t,n.issues)),e.value[t]=n.value}const Ub=Y("$ZodArray",(n,e)=>{xt.init(n,e);const t=In.memoizer;t?.attach(n),n._zod.parse=(i,r)=>{const s=i.value;if(!Array.isArray(s))return i.issues.push({expected:"array",code:"invalid_type",input:s,inst:n}),i;i.value=t?t.alloc(n,i,Array(s.length),r):Array(s.length);const o=[],l=r?.abortEarly;for(let u=0;u<s.length;u++){const f=s[u],d=e.element._zod.run({value:f,issues:[]},r);if(d instanceof Promise)o.push(d.then(a=>lf(a,i,u)));else if(lf(d,i,u),l&&d.issues.length!==0&&Wn(d))break}return o.length?Promise.all(o).then(()=>i):i},Lb(n,Db)});function Lo(n,e,t,i,r,s){const o=t in i,l=s==="optional";if(!(!o&&l&&r==="optional")){if(n.issues.length){if(r!==void 0&&l&&!o)return;e.issues.push(...qh(t,n.issues))}if(!o&&r===void 0){n.issues.length||e.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}n.value===void 0?(o||r==="defaulted"&&!l)&&(e.value[t]=void 0):e.value[t]=n.value}}const Nb=[];function ud(n){const e=Object.keys(n.shape),t=Object.getOwnPropertySymbols(n.shape),i=t.length?t:Nb,r=i.length?[...e,...i]:e;for(const o of r)if(!n.shape?.[o]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`);const s=by(n.shape);return{...n,allKeys:r,symbolKeys:i,keySet:new Set(e),numKeys:e.length,optionalKeys:new Set(s)}}function fd(n,e,t,i,r,s,o){const l=[],u=r.keySet,f=r.catchall._zod,d=f.def.type,a=f.optin,c=f.optout;let h=0;for(const p in e){if(o&&t.issues.length!==h){if(Wn(t,h))break;h=t.issues.length}if(u.has(p))continue;if(p==="__proto__"){d==="never"&&l.push(p);continue}if(d==="never"){l.push(p);continue}const g=f.run({value:e[p],issues:[]},i);g instanceof Promise?n.push(g.then(_=>Lo(_,t,p,e,a,c))):Lo(g,t,p,e,a,c)}return l.length&&t.issues.push({code:"unrecognized_keys",keys:l,input:e,inst:s,continue:!0}),n.length?Promise.all(n).then(()=>t):t}const Ob=Y("$ZodObject",(n,e)=>{xt.init(n,e);const t=Object.getOwnPropertyDescriptor(e,"shape"),i=t?.get?t.get.raw:e.shape??{};if(i){const f=()=>{const d={...i};return Object.defineProperty(e,"shape",{value:d}),f.raw=d,d};f.raw=i,Object.defineProperty(e,"shape",{get:f})}const r=xl(()=>ud(e));je(n,"propValues",f=>{const d=f.def.shape,a={};for(const c in d){const h=d[c]._zod;if(h.values){Object.prototype.hasOwnProperty.call(a,c)||Ji(a,c,new Set);for(const p of h.values)a[c].add(p);h.optin!==void 0&&a[c].add(void 0)}}return a});const s=Co,o=e.catchall;let l;const u=In.memoizer;u?.attach(n),n._zod.parse=(f,d)=>{l??(l=r.value);const a=f.value;if(!s(a))return f.issues.push({expected:"object",code:"invalid_type",input:a,inst:n}),f;f.value=u?u.alloc(n,f,{},d):{};const c=[],h=l.shape,p=d?.abortEarly;let g=f.issues.length;for(const _ of l.allKeys){if(p&&f.issues.length!==g){if(Wn(f,g))break;g=f.issues.length}if(_==="__proto__")continue;const m=h[_],v=m._zod.optin,S=m._zod.optout,b=m._zod.run({value:a[_],issues:[]},d);b instanceof Promise?c.push(b.then(A=>Lo(A,f,_,a,v,S))):Lo(b,f,_,a,v,S)}return o?fd(c,a,f,d,r.value,n,p===!0):c.length?Promise.all(c).then(()=>f):f}}),Fb=Y("$ZodObjectJIT",(n,e)=>{Ob.init(n,e);const t=n._zod.parse,i=xl(()=>ud(e)),r=In.memoizer,s=h=>{const p=i.value,g=p.symbolKeys,_=new qS(["payload","ctx"],{shape:h,inst:n,memo:r,syms:g}),m=A=>`shape[${A}]._zod.run({ value: input[${A}], issues: [] }, ctx)`,v=(A,w)=>`
          let ${A}_ab = false;
          for (let i = 0; i < ${A}.issues.length; i++) {
            const iss = ${A}.issues[i];
            iss.path = iss.path ? [${w}, ...iss.path] : [${w}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${A}_ab = true;
          }
          if (${A}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;_.write("const input = payload.value;");const S=Object.create(null);let b=0;for(const A of p.allKeys)S[A]=`key_${b++}`;_.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const A of p.allKeys){if(A==="__proto__")continue;const w=S[A],R=typeof A=="symbol"?`syms[${g.indexOf(A)}]`:vy(A),y=`${R} in input`,E=h[A],O=E?._zod?.optin,C=O!==void 0,N=E?._zod?.optout==="optional";if(_.write(`const ${w} = ${m(R)};`),C&&N){const F=O==="optional"?`${w}_present`:`${w}.value !== undefined || ${w}_present`;_.write(`
        const ${w}_present = ${y};
        if (!${w}.issues.length || ${w}_present) {
          if (${w}.issues.length) {${v(w,R)}
          }

          if (${F}) {
            newResult[${R}] = ${w}.value;
          }
        }

      `)}else C?(_.write(`
        if (${w}.issues.length) {${v(w,R)}
        }
      `),O==="defaulted"?_.write(`newResult[${R}] = ${w}.value;`):_.write(`
        if (${w}.value !== undefined || ${y}) {
          newResult[${R}] = ${w}.value;
        }
      `)):_.write(`
        const ${w}_present = ${y};
        if (${w}.issues.length) {${v(w,R)}
        }
        if (!${w}_present && !${w}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${R}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${w}_present) {
          newResult[${R}] = ${w}.value;
        }

      `)}return _.write("payload.value = newResult;"),_.write("return payload;"),_.compile()};let o;const l=Co,u=!In.jitless,d=u&&yy.value,a=e.catchall;let c;n._zod.parse=(h,p)=>{c??(c=i.value);const g=h.value;return l(g)?u&&d&&p?.async===!1&&p.jitless!==!0?(o||(o=s(e.shape)),h=o(h,p),a?fd([],g,h,p,c,n,p?.abortEarly===!0):h):t(h,p):(h.issues.push({expected:"object",code:"invalid_type",input:g,inst:n}),h)}});function uf(n,e,t,i){for(const s of n)if(s.issues.length===0)return e.value=s.value,e;const r=n.filter(s=>!Wn(s));return r.length===1?(e.value=r[0].value,r[0]):(e.issues.push({code:"invalid_union",input:e.value,inst:t,errors:n.map(s=>s.issues.map(o=>Vr(o,i,Ei())))}),e)}const zb=Y("$ZodUnion",(n,e)=>{xt.init(n,e),je(n,"optin",i=>i.def.options.some(r=>r._zod.optin==="defaulted")?"defaulted":i.def.options.some(r=>r._zod.optin!==void 0)?"optional":void 0),je(n,"optout",i=>i.def.options.some(r=>r._zod.optout==="optional")?"optional":void 0),je(n,"values",i=>{if(i.def.options.every(r=>r._zod.values))return new Set(i.def.options.flatMap(r=>Array.from(r._zod.values)))}),je(n,"pattern",i=>{if(i.def.options.every(r=>r._zod.pattern)){const r=i.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${r.map(s=>yl(s.source)).join("|")})$`)}});const t=e.options.length===1?e.options[0]._zod.run:null;n._zod.parse=(i,r)=>{if(t)return t(i,r);let s=!1;const o=[];for(const l of e.options){const u=l._zod.run({value:i.value,issues:[]},r);if(u instanceof Promise)o.push(u),s=!0;else{if(u.issues.length===0)return u;o.push(u)}}return s?Promise.all(o).then(l=>uf(l,i,n,r)):uf(o,i,n,r)}}),kb=Y("$ZodIntersection",(n,e)=>{xt.init(n,e),n._zod.parse=(t,i)=>{const r=t.value,s=e.left._zod.run({value:r,issues:[]},i),o=e.right._zod.run({value:r,issues:[]},i);return s instanceof Promise||o instanceof Promise?Promise.all([s,o]).then(([u,f])=>ff(t,u,f)):ff(t,s,o)}});function Bc(n,e){if(n===e)return{valid:!0,data:n};if(n instanceof Date&&e instanceof Date&&+n==+e)return{valid:!0,data:n};if(Es(n)&&Es(e)){const t=Object.keys(e),i=Object.keys(n).filter(s=>t.indexOf(s)!==-1),r={...n,...e};Object.prototype.hasOwnProperty.call(r,"__proto__")&&delete r.__proto__;for(const s of i){if(s==="__proto__")continue;const o=Bc(n[s],e[s]);if(!o.valid)return{valid:!1,mergeErrorPath:[s,...o.mergeErrorPath]};r[s]=o.data}return{valid:!0,data:r}}if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let i=0;i<n.length;i++){const r=n[i],s=e[i],o=Bc(r,s);if(!o.valid)return{valid:!1,mergeErrorPath:[i,...o.mergeErrorPath]};t.push(o.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function ff(n,e,t){const i=new Map;let r;const s=new Map,o=(f,d)=>{let a;if(f.code==="unrecognized_keys"&&!f.path?.length)r??(r=f),a=f.keys;else if(f.code==="invalid_key"&&f.origin==="record"&&f.path?.length===1){const c=String(f.path[0]);s.has(c)||s.set(c,f),a=[c]}else return!1;for(const c of a)i.has(c)||i.set(c,{}),i.get(c)[d]=!0;return!0};for(const f of e.issues)o(f,"l")||n.issues.push(f);for(const f of t.issues)o(f,"r")||n.issues.push(f);const l=[...i].filter(([,f])=>f.l&&f.r).map(([f])=>f);if(l.length){const f=r?l.filter(d=>r.keys.includes(d)):[];f.length&&n.issues.push({...r,keys:f});for(const d of l)!f.includes(d)&&s.has(d)&&n.issues.push(s.get(d))}const u=Bc(e.value,t.value);if(!u.valid){if(Wn(n))return n;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(u.mergeErrorPath)}`)}return n.value=u.data,n}const Bb=Y("$ZodEnum",(n,e)=>{xt.init(n,e);const t=Oc(e.entries),i=new Set(t);n._zod.values=i,je(n,"pattern",r=>{const s=Oc(r.def.entries).filter(o=>Sy.has(typeof o));return new RegExp(s.length?`^(${s.map(o=>Lr(o.toString())).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(r,s)=>{const o=r.value;return i.has(o)||r.issues.push({code:"invalid_value",values:t,input:o,inst:n}),r}}),Vb=Y("$ZodLiteral",(n,e)=>{xt.init(n,e);const t=new Set(e.values);n._zod.values=t,je(n,"pattern",i=>{const r=i.def.values;return new RegExp(r.length?`^(${r.map(s=>typeof s=="string"?Lr(s):s?Lr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(i,r)=>{const s=i.value;return t.has(s)||i.issues.push({code:"invalid_value",values:e.values,input:s,inst:n}),i}}),Gb=Y("$ZodTransform",(n,e)=>{xt.init(n,e),n._zod.optin="optional",In.memoizer?.guard(n),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Jh(n.constructor.name);const r=e.transform(t.value,t);if(i.async)return(r instanceof Promise?r:Promise.resolve(r)).then(o=>(t.value=o,t));if(r instanceof Promise)throw new Hi;return t.value=r,t}});function hf(n,e){return n.value=e.issues.length?void 0:e.value,n}const hd=Y("$ZodOptional",(n,e)=>{xt.init(n,e),je(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),n._zod.optout="optional",je(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),je(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${yl(i.source)})?$`):void 0}),n._zod.parse=(t,i)=>{if(t.value===void 0){if(e.innerType._zod.optin!=="defaulted")return t;const r=e.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(s=>hf(t,s)):hf(t,r)}return e.innerType._zod.run(t,i)}}),Hb=Y("$ZodExactOptional",(n,e)=>{hd.init(n,e),je(n,"values",t=>t.def.innerType._zod.values),je(n,"pattern",t=>t.def.innerType._zod.pattern),n._zod.parse=(t,i)=>e.innerType._zod.run(t,i)}),Wb=Y("$ZodNullable",(n,e)=>{xt.init(n,e),je(n,"optin",t=>t.def.innerType._zod.optin),je(n,"optout",t=>t.def.innerType._zod.optout),je(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${yl(i.source)}|null)$`):void 0}),je(n,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),n._zod.parse=(t,i)=>t.value===null?t:e.innerType._zod.run(t,i)}),Xb=Y("$ZodDefault",(n,e)=>{xt.init(n,e),n._zod.optin="defaulted",je(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);if(t.value===void 0)return t.value=e.defaultValue,t;const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(s=>df(s,e)):df(r,e)}});function df(n,e){return n.value===void 0&&(n.value=e.defaultValue),n}const $b=Y("$ZodPrefault",(n,e)=>{xt.init(n,e),n._zod.optin="defaulted",je(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>(i.direction==="backward"||t.value===void 0&&(t.value=e.defaultValue),e.innerType._zod.run(t,i))}),Zb=Y("$ZodNonOptional",(n,e)=>{xt.init(n,e),je(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i].filter(r=>r!==void 0)):void 0}),n._zod.parse=(t,i)=>{const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(s=>pf(s,n)):pf(r,n)}});function pf(n,e){return!n.issues.length&&n.value===void 0&&n.issues.push({code:"invalid_type",expected:"nonoptional",input:n.value,inst:e}),n}function mf(n,e,t,i){return e.issues.length?(n.value=t.catchValue({...e,value:n.value,error:{issues:e.issues.map(r=>Vr(r,i,Ei()))},input:n.value}),n):(n.value=e.value,e.memo&&(n.memo=!0),n)}const qb=Y("$ZodCatch",(n,e)=>{xt.init(n,e),je(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),je(n,"optout",t=>t.def.innerType._zod.optout),je(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const r=e.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(s=>mf(t,s,e,i)):mf(t,r,e,i)}}),Yb=Y("$ZodPipe",(n,e)=>{xt.init(n,e),je(n,"values",t=>t.def.in._zod.values),je(n,"optin",t=>t.def.in._zod.optin),je(n,"optout",t=>t.def.out._zod.optout),je(n,"propValues",t=>t.def.in._zod.propValues),n._zod.parse=(t,i)=>{if(i.direction==="backward"){const s=e.out._zod.run(t,i);return s instanceof Promise?s.then(o=>oo(o,e.in,i)):oo(s,e.in,i)}const r=e.in._zod.run(t,i);return r instanceof Promise?r.then(s=>oo(s,e.out,i)):oo(r,e.out,i)}});function oo(n,e,t){return n.issues.some(i=>i.code!=="unrecognized_keys")?(n.aborted=!0,n):e._zod.run({value:n.value,issues:n.issues},t)}const jb=Y("$ZodReadonly",(n,e)=>{xt.init(n,e),je(n,"propValues",t=>t.def.innerType._zod.propValues),je(n,"values",t=>t.def.innerType._zod.values),je(n,"optin",t=>t.def.innerType?._zod?.optin),je(n,"optout",t=>t.def.innerType?._zod?.optout),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(_f):_f(r)}});function _f(n){return n.memo||(n.value=Object.freeze(n.value)),n}const Jb=Y("$ZodCustom",(n,e)=>{Yt.init(n,e),xt.init(n,e),n._zod.parse=(t,i)=>t,n._zod.check=t=>{const i=t.value,r=e.fn(i);if(r instanceof Promise)return r.then(s=>gf(s,t,i,n));gf(r,t,i,n)}});function gf(n,e,t,i){if(!n){const r={code:"custom",input:t,inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(r.params=i._zod.def.params),e.issues.push(ws(r))}}class Kb extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Vc="~memo",vf=[];function dd(n){return n!==null&&typeof n=="object"}function Na(n){return n.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}const pd=new WeakMap,cs=0,xo=1,ms=2;function yo(n,e,t){const i=pd.get(n);if(i!==void 0)return i?ms:cs;if(e.has(n))return ms;e.add(n);let r=cs;const s=d=>{if(r!==ms&&d?._zod){const a=yo(d,e);a>r&&(r=a)}},o=(d,a)=>{let c=cs;for(const h of Reflect.ownKeys(d)){const p=Object.getOwnPropertyDescriptor(d,h);if(!p.enumerable)continue;const g=p.get?xo:p.value?._zod?yo(p.value,e):cs;g>c&&(c=g)}return c},l=d=>{d>r&&(r=d)},u=n._zod.def;switch(u.type){case"object":{const d=Bh(u);l(d?o(d):xo),s(u.catchall);break}case"array":s(u.element);break;case"tuple":for(const d of u.items)s(d);s(u.rest);break;case"record":case"map":s(u.keyType),s(u.valueType);break;case"set":s(u.valueType);break;case"union":for(const d of u.options)s(d);break;case"intersection":s(u.left),s(u.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(u.innerType);break;case"pipe":s(u.in),s(u.out);break;case"function":s(u.input),s(u.output);break;case"lazy":{const d=u._cachedInner??void 0;l(d?yo(d,e):xo);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const d in u){const a=Object.getOwnPropertyDescriptor(u,d);if(!a||a.get)continue;const c=a.value;if(!(!c||typeof c!="object")){if(c._zod)s(c);else if(Array.isArray(c))for(const h of c)s(h)}}}return e.delete(n),Qb(n,r)}function Qb(n,e){return e!==xo&&pd.set(n,e===ms),e}function eM(n,e){let t=n.buckets.get(e);return t||(t=new WeakMap,n.buckets.set(e,t)),t}let ao;const co=[],tM={alloc(n,e,t){const i=ao;if(!i)return t;ao=void 0;const r={value:t,issues:null};return i.set(e.value,r),co.push(r),t},guard(n){var e;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const t=n._zod.parse,i=(r,s)=>{if(s.direction!=="backward"&&iM(s,r.value))throw new Kb;return t(r,s)};n._zod.parse=i,n._zod.run===t&&(n._zod.run=i)})},attach(n){var e;let t,i=!1,r,s;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const o=n._zod.parse,l=(u,f)=>{if(t===void 0){const m=yo(n,new Set);if(m===cs)return n._zod.parse=o,n._zod.run===l&&(n._zod.run=o),o(u,f);m===ms||i?t=!0:i=!0}const d=u.value;if(!dd(d))return o(u,f);let a=f[Vc];a||(a={buckets:new WeakMap,backEdges:void 0},f[Vc]=a);let c;r===f?c=s:(c=eM(a,n),r=f,s=c);const h=c.get(d);if(h)return u.value=h.value,h.issues?h.issues.length&&u.issues.push(...Na(h.issues)):(u.memo=!0,a.backEdges??(a.backEdges=new WeakSet),a.backEdges.add(h.value)),u;ao=c;const p=co.length,g=o(u,f);ao=void 0;const _=co.length>p?co.pop():void 0;return g instanceof Promise?g.then(m=>(_&&(_.issues=m.issues.length?Na(m.issues):vf),m)):(_&&(_.issues=g.issues.length?Na(g.issues):vf),g)};n._zod.parse=l,n._zod.run===o&&(n._zod.run=l)})}};function nM(){return tM}function iM(n,e){const t=n[Vc]?.backEdges;return t!==void 0&&dd(e)&&t.has(e)}const rM=()=>{const n={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function e(s){return n[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};function r(s,o){return s==="number"&&typeof o=="number"&&!Number.isFinite(o)?String(o):i[s]??s}return s=>{switch(s.code){case"invalid_type":{const o=r(s.expected),l=Ly(s.input),u=r(l,s.input);return`Invalid input: expected ${o}, received ${u}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Xh(s.values[0])}`:`Invalid option: expected one of ${ef(s.values,"|")}`;case"too_big":{const o=s.exact?"exactly ":s.inclusive?"<=":"<",l=e(s.origin);return l?`Too big: expected ${s.origin??"value"} to have ${o}${s.maximum.toString()} ${l.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${o}${s.maximum.toString()}`}case"too_small":{const o=s.exact?"exactly ":s.inclusive?">=":">",l=e(s.origin);return l?`Too small: expected ${s.origin} to have ${o}${s.minimum.toString()} ${l.unit}`:`Too small: expected ${s.origin} to be ${o}${s.minimum.toString()}`}case"invalid_format":{const o=s;return o.format==="starts_with"?`Invalid string: must start with "${o.prefix}"`:o.format==="ends_with"?`Invalid string: must end with "${o.suffix}"`:o.format==="includes"?`Invalid string: must include "${o.includes}"`:o.format==="regex"?`Invalid string: must match pattern ${o.pattern}`:`Invalid ${t[o.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${ef(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(l=>`'${l}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function sM(){return{localeError:rM()}}var xf;class oM{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){const i=t[0];return this._map.set(e,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){const t=this._map.get(e);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){const t=e._zod.parent;if(t){const i={...this.get(t)??{}};delete i.id;const r={...i,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}}function aM(){return new oM}(xf=globalThis).__zod_globalRegistry??(xf.__zod_globalRegistry=aM());const ls=globalThis.__zod_globalRegistry;function md(n){return n.checks&&(n.checks=[...n.checks]),n}function cM(n,e){return new n(md({type:"string",...Re(e)}))}function lM(n,e){return new n({type:"string",format:"email",check:"string_format",abort:!1,...Re(e)})}function uM(n,e){return new n({type:"string",format:"guid",check:"string_format",abort:!1,...Re(e)})}function fM(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,...Re(e)})}function hM(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...Re(e)})}function dM(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...Re(e)})}function pM(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...Re(e)})}function mM(n,e){return new n({type:"string",format:"url",check:"string_format",abort:!1,...Re(e)})}function _M(n,e){return new n({type:"string",format:"emoji",check:"string_format",abort:!1,...Re(e)})}function gM(n,e){return new n({type:"string",format:"nanoid",check:"string_format",abort:!1,...Re(e)})}function vM(n,e){return new n({type:"string",format:"cuid",check:"string_format",abort:!1,...Re(e)})}function xM(n,e){return new n({type:"string",format:"cuid2",check:"string_format",abort:!1,...Re(e)})}function yM(n,e){return new n({type:"string",format:"ulid",check:"string_format",abort:!1,...Re(e)})}function SM(n,e){return new n({type:"string",format:"xid",check:"string_format",abort:!1,...Re(e)})}function bM(n,e){return new n({type:"string",format:"ksuid",check:"string_format",abort:!1,...Re(e)})}function MM(n,e){return new n({type:"string",format:"ipv4",check:"string_format",abort:!1,...Re(e)})}function EM(n,e){return new n({type:"string",format:"ipv6",check:"string_format",abort:!1,...Re(e)})}function wM(n,e){return new n({type:"string",format:"cidrv4",check:"string_format",abort:!1,...Re(e)})}function AM(n,e){return new n({type:"string",format:"cidrv6",check:"string_format",abort:!1,...Re(e)})}function TM(n,e){return new n({type:"string",format:"base64",check:"string_format",abort:!1,...Re(e)})}function RM(n,e){return new n({type:"string",format:"base64url",check:"string_format",abort:!1,...Re(e)})}function CM(n,e){return new n({type:"string",format:"e164",check:"string_format",abort:!1,...Re(e)})}function PM(n,e){return new n({type:"string",format:"jwt",check:"string_format",abort:!1,...Re(e)})}function IM(n,e){return new n({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...Re(e)})}function LM(n,e){return new n({type:"string",format:"date",check:"string_format",...Re(e)})}function DM(n,e){return new n({type:"string",format:"time",check:"string_format",precision:null,...Re(e)})}function UM(n,e){return new n({type:"string",format:"duration",check:"string_format",...Re(e)})}function NM(n,e){return new n(md({type:"number",checks:[],...Re(e)}))}function OM(n,e){return new n({type:"number",check:"number_format",abort:!1,format:"safeint",...Re(e)})}function FM(n){return new n({type:"unknown"})}function zM(n,e){return new n({type:"never",...Re(e)})}function yf(n,e){return new ed({check:"less_than",...Re(e),value:n,inclusive:!1})}function Oa(n,e){return new ed({check:"less_than",...Re(e),value:n,inclusive:!0})}function Sf(n,e){return new td({check:"greater_than",...Re(e),value:n,inclusive:!1})}function Fa(n,e){return new td({check:"greater_than",...Re(e),value:n,inclusive:!0})}function bf(n,e){return new OS({check:"multiple_of",...Re(e),value:n})}function _d(n,e){return new zS({check:"max_length",...Re(e),maximum:n})}function Do(n,e){return new kS({check:"min_length",...Re(e),minimum:n})}function gd(n,e){return new BS({check:"length_equals",...Re(e),length:n})}function kM(n,e){return new VS({check:"string_format",format:"regex",...Re(e),pattern:n})}function BM(n){return new GS({check:"string_format",format:"lowercase",...Re(n)})}function VM(n){return new HS({check:"string_format",format:"uppercase",...Re(n)})}function GM(n,e){return new WS({check:"string_format",format:"includes",...Re(e),includes:n})}function HM(n,e){return new XS({check:"string_format",format:"starts_with",...Re(e),prefix:n})}function WM(n,e){return new $S({check:"string_format",format:"ends_with",...Re(e),suffix:n})}function Gr(n){return new ZS({check:"overwrite",tx:n})}function XM(n){return Gr(e=>e.normalize(n))}function $M(){return Gr(n=>n.trim())}function ZM(){return Gr(n=>n.toLowerCase())}function qM(){return Gr(n=>n.toUpperCase())}function YM(){return Gr(n=>xy(n))}function jM(n,e,t){return new n({type:"array",element:e,...Re(t)})}function JM(n,e,t){return new n({type:"custom",check:"custom",fn:e,...Re(t)})}function KM(n,e){const t=QM(i=>(i.addIssue=r=>{if(typeof r=="string")i.issues.push(ws(r,i.value,t._zod.def));else{const s=r;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=i.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),i.issues.push(ws(s))}},n(i.value,i)),e);return t}function QM(n,e){const t=new Yt({check:"custom",...Re(e)});return t._zod.check=n,t}function _s(n,...e){for(const t of e)for(const i of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,i)&&Ji(n,i,t[i]);return n}function vd(n){let e=n?.target??"draft-2020-12";return e==="draft-4"&&(e="draft-04"),e==="draft-7"&&(e="draft-07"),{processors:n.processors??{},metadataRegistry:n?.metadata??ls,target:e,unrepresentable:n?.unrepresentable??"throw",override:n?.override??(()=>{}),io:n?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:n?.cycles??"ref",reused:n?.reused??"inline",intersections:[],deferred:[],external:n?.external??void 0}}function xi(n,e,t,i,r){const s=typeof e.unrepresentable=="function"?e.unrepresentable({zodSchema:n,path:i.path,message:r}):e.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(r);return Object.assign(t,s),!0}function Nt(n,e,t={path:[],schemaPath:[]}){var i;const r=n._zod.def,s=e.seen.get(n);if(s)return s.count++,t.schemaPath.includes(n)&&(s.cycle=t.path),s.schema;const o={schema:{},count:1,cycle:void 0,path:t.path};e.seen.set(n,o),e.sharedDefsExtractedFor=void 0,e.sharedEmitDoneFor=void 0;const l=n._zod.toJSONSchema?.();if(l)o.schema=l;else{const d={...t,schemaPath:[...t.schemaPath,n],path:t.path};if(n._zod.processJSONSchema)n._zod.processJSONSchema(e,o.schema,d);else{const c=o.schema,h=e.processors[r.type];if(!h)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);h(n,e,c,d)}const a=n._zod.parent;a&&(o.ref||(o.ref=a),Nt(a,e,d),e.seen.get(a).isParent=!0)}const u=e.metadataRegistry.get(n);return u&&_s(o.schema,u),e.io==="input"&&Gt(n)&&(delete o.schema.examples,delete o.schema.default),e.io==="input"&&"_prefault"in o.schema&&((i=o.schema).default??(i.default=o.schema._prefault)),delete o.schema._prefault,e.seen.get(n).schema}function Mf(n){return n.replace(/~/g,"~0").replace(/\//g,"~1")}function xd(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(n.external&&n.sharedDefsExtractedFor===n.external)return;const i=new Map;for(const o of n.seen.entries()){const l=n.metadataRegistry.get(o[0])?.id;if(l){const u=i.get(l);if(u&&u!==o[0])throw new Error(`Duplicate schema id "${l}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);i.set(l,o[0])}}const r=o=>{const l=n.target==="draft-2020-12"?"$defs":"definitions";if(n.external){const a=n.external.registry.get(o[0])?.id,c=n.external.uri??(p=>p);if(a)return{ref:c(a)};const h=o[1].defId??o[1].schema.id??`schema${n.counter++}`;return o[1].defId=h,{defId:h,ref:`${c("__shared")}#/${l}/${Mf(h)}`}}const u="#",f=`${u}/${l}/`;if(o[1]===t&&!o[1].schema.id)return{ref:u};const d=o[1].schema.id??`__schema${n.counter++}`;return{defId:d,ref:f+Mf(d)}},s=o=>{if(o[1].schema.$ref)return;const l=o[1],{ref:u,defId:f}=r(o);l.def={...l.schema},f&&(l.defId=f);const d=l.schema;for(const a in d)delete d[a];d.$ref=u};if(n.cycles==="throw")for(const o of n.seen.entries()){const l=o[1];if(l.cycle)throw new Error(`Cycle detected: #/${l.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const o of n.seen.entries()){const l=o[1];if(e===o[0]){s(o);continue}if(n.external){const f=n.external.registry.get(o[0])?.id;if(e!==o[0]&&f){s(o);continue}}if(n.metadataRegistry.get(o[0])?.id){s(o);continue}if(l.cycle){s(o);continue}l.count>1&&n.reused==="ref"&&s(o)}n.external&&(n.sharedDefsExtractedFor=n.external)}function yd(n){const e=n.anyOf;if(!Array.isArray(e)||e.length===0||n.type!==void 0)return;const t=[];for(const i of e){if(!i||typeof i!="object")return;yd(i);const r=Object.keys(i);if(r.length!==1||r[0]!=="type")return;const s=i.type;for(const o of Array.isArray(s)?s:[s]){if(typeof o!="string")return;t.includes(o)||t.push(o)}}delete n.anyOf,n.type=t.length===1?t[0]:t}const Sd=new Set(["type","properties","required","additionalProperties"]),Ef=["oneOf","anyOf"];function wf(n){const e=n.additionalProperties;return e===void 0||e===!1||typeof e!="object"||e===null?null:Object.keys(e).length?e:null}function Gc(n){const e=[];for(const s of n){if(typeof s!="object"||s.type!=="object")return null;for(const o in s)if(!Sd.has(o))return null;e.push(s)}const t={},i=new Set;for(const s of e){for(const o in s.properties){if(Object.prototype.hasOwnProperty.call(t,o))continue;const l=[];for(const f of e){const d=f.properties?.[o]??wf(f);d!=null&&(l.some(a=>JSON.stringify(a)===JSON.stringify(d))||l.push(d))}const u=l.length===1?l[0]:Gc(l)??{allOf:l};Ji(t,o,u)}for(const o of s.required??[])i.add(o)}const r={type:"object",properties:t};if(i.size&&(r.required=[...i]),e.every(s=>s.additionalProperties===!1))r.additionalProperties=!1;else{const s=[];for(const o of e){const l=wf(o);l&&!s.some(u=>JSON.stringify(u)===JSON.stringify(l))&&s.push(l)}s.length===1?r.additionalProperties=s[0]:s.length>1&&(r.additionalProperties={allOf:s})}return r}function e1(n){const e=n.allOf;if(!Array.isArray(e)||e.length<2)return;for(const r of Sd)if(r in n)return;const t=e.filter(r=>Ef.some(s=>Array.isArray(r[s])));let i=null;if(!t.length)i=Gc(e);else{const r=t[0],s=Ef.find(u=>Array.isArray(r[u]));if(Object.keys(r).length!==1)return;const o=e.filter(u=>u!==r),l=r[s].map(u=>Gc([...o,u]));if(l.some(u=>!u))return;i={[s]:l}}i&&(delete n.allOf,_s(n,i))}function bd(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const i=l=>{const u=n.seen.get(l);if(u.ref===null)return;const f=u.def??u.schema,d={...f},a=u.ref;if(u.ref=null,a){i(a);const h=n.seen.get(a),p=h.schema;if(p.$ref&&(n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0")?(f.allOf=f.allOf??[],f.allOf.push(p)):_s(f,p),_s(f,d),l._zod.parent===a)for(const _ in f)_==="$ref"||_==="allOf"||_ in d||delete f[_];if(p.$ref&&h.def)for(const _ in f)_==="$ref"||_==="allOf"||_ in h.def&&JSON.stringify(f[_])===JSON.stringify(h.def[_])&&delete f[_]}const c=l._zod.parent;if(c&&c!==a){i(c);const h=n.seen.get(c);if(h?.schema.$ref&&(f.$ref=h.schema.$ref,h.def))for(const p in f)p==="$ref"||p==="allOf"||p in h.def&&JSON.stringify(f[p])===JSON.stringify(h.def[p])&&delete f[p]}n.override({zodSchema:l,jsonSchema:f,path:u.path??[]})};if(!n.external||n.sharedEmitDoneFor!==n.external){for(const l of[...n.seen.entries()].reverse())i(l[0]);if(n.target!=="openapi-3.0")for(const l of n.seen.entries())yd(l[1].def??l[1].schema);for(const l of n.deferred)l();if(n.intersections.length){const l=new Map;for(const u of n.seen.values())for(const f of[u.schema,u.def]){const d=f?.allOf;if(!Array.isArray(d))continue;const a=l.get(d);a?a.push(f):l.set(d,[f])}for(const u of n.intersections)for(const f of l.get(u)??[])e1(f)}}const r={};if(n.target==="draft-2020-12"?r.$schema="https://json-schema.org/draft/2020-12/schema":n.target==="draft-07"?r.$schema="http://json-schema.org/draft-07/schema#":n.target==="draft-04"?r.$schema="http://json-schema.org/draft-04/schema#":n.target,n.external?.uri){const l=n.external.registry.get(e)?.id;if(!l)throw new Error("Schema is missing an `id` property");r.$id=n.external.uri(l)}_s(r,t.defId?t.schema:t.def??t.schema);const s=n.metadataRegistry.get(e)?.id;s!==void 0&&r.id===s&&delete r.id;const o=n.external?.defs??{};if(!n.external||n.sharedEmitDoneFor!==n.external)for(const l of n.seen.entries()){const u=l[1];u.def&&u.defId&&(u.def.id===u.defId&&delete u.def.id,Ji(o,u.defId,u.def))}n.external&&(n.sharedEmitDoneFor=n.external),n.external||Object.keys(o).length>0&&(n.target==="draft-2020-12"?r.$defs=o:r.definitions=o);try{const l=JSON.parse(JSON.stringify(r));return Object.defineProperty(l,"~standard",{value:{...e["~standard"],jsonSchema:{input:Uo(e,"input",n.processors),output:Uo(e,"output",n.processors)}},enumerable:!1,writable:!1}),l}catch{throw new Error("Error converting schema to JSON.")}}function Gt(n,e){const t=e??{seen:new Set};if(t.seen.has(n))return!1;t.seen.add(n);const i=n._zod.def;if(i.type==="transform")return!0;if(i.type==="array")return Gt(i.element,t);if(i.type==="set")return Gt(i.valueType,t);if(i.type==="lazy")return Gt(i.getter(),t);if(i.type==="promise"||i.type==="optional"||i.type==="nonoptional"||i.type==="nullable"||i.type==="readonly"||i.type==="default"||i.type==="prefault"||i.type==="catch")return Gt(i.innerType,t);if(i.type==="intersection")return Gt(i.left,t)||Gt(i.right,t);if(i.type==="record"||i.type==="map")return Gt(i.keyType,t)||Gt(i.valueType,t);if(i.type==="pipe")return n._zod.traits.has("$ZodCodec")?!0:Gt(i.in,t)||Gt(i.out,t);if(i.type==="object"){for(const r in i.shape)if(Gt(i.shape[r],t))return!0;return!1}if(i.type==="union"){for(const r of i.options)if(Gt(r,t))return!0;return!1}if(i.type==="tuple"){for(const r of i.items)if(Gt(r,t))return!0;return!!(i.rest&&Gt(i.rest,t))}return!1}const t1=(n,e={})=>t=>{const i=vd({...t,processors:e});return Nt(n,i),xd(i,n),bd(i,n)},Uo=(n,e,t={})=>i=>{const{libraryOptions:r,target:s}=i??{},o=vd({...r??{},target:s,io:e,processors:t});return Nt(n,o),xd(o,n),bd(o,n)},Dr=(n,e,t)=>{(n[e]===void 0||t>n[e])&&(n[e]=t)},Ur=(n,e,t)=>{(n[e]===void 0||t<n[e])&&(n[e]=t)},Af=(n,e)=>{Dr(n,"minimum",e),Ur(n,"maximum",e)},Md=(n,e)=>{n.multipleOf??(n.multipleOf=[]),n.multipleOf.includes(e)||n.multipleOf.push(e)},Ed=(n,e)=>{n.patterns??(n.patterns=new Set),n.patterns.add(e)},wd=(n,e)=>{n.mime=n.mime?n.mime.filter(t=>e.includes(t)):[...e]},Ad=(n,e)=>{n.format=e,e.includes("int")&&(n.isInt=!0)},Tf=(n,e)=>Dr(n,"minimum",e.minimum),Rf=(n,e)=>Ur(n,"maximum",e.maximum),Cf=n=>(e,t)=>{Ad(e,t.format);const[i,r]=n[t.format];Dr(e,"minimum",i),Ur(e,"maximum",r)},n1={greater_than:(n,e)=>Dr(n,e.inclusive?"minimum":"exclusiveMinimum",e.value),less_than:(n,e)=>Ur(n,e.inclusive?"maximum":"exclusiveMaximum",e.value),multiple_of:(n,e)=>Md(n,e.value),number_format:Cf($h),bigint_format:Cf(My),min_length:Tf,max_length:Rf,length_equals:(n,e)=>Af(n,e.length),min_size:Tf,max_size:Rf,size_equals:(n,e)=>Af(n,e.size),string_format:(n,e)=>{Ad(n,e.format),e.pattern&&Ed(n,e.pattern),(e.format==="base64"||e.format==="base64url")&&(n.contentEncoding=e.format),(e.local||e.precision===-1)&&(n.laxFormat=!0)},mime_type:(n,e)=>wd(n,e.mime)};function Tn(n){const e={},t=n._zod.def,i=n._zod.traits.has("$ZodCheck")?[n,...t.checks??[]]:t.checks??[];for(const s of i)n1[s._zod.def.check]?.(e,s._zod.def);const r=n._zod.bag;r.minimum!==void 0&&Dr(e,"minimum",r.minimum),r.exclusiveMinimum!==void 0&&Dr(e,"exclusiveMinimum",r.exclusiveMinimum),r.maximum!==void 0&&Ur(e,"maximum",r.maximum),r.exclusiveMaximum!==void 0&&Ur(e,"exclusiveMaximum",r.exclusiveMaximum),r.multipleOf!==void 0&&Md(e,r.multipleOf),r.format!==void 0&&(e.format??(e.format=r.format),r.format.includes("int")&&(e.isInt=!0)),r.mime&&wd(e,r.mime);for(const s of r.patterns??[])Ed(e,s);return e}const i1={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},r1=new Map([[cd,ES],[Cl,wS]]),s1=n=>r1.get(n)??n,o1=(n,e,t,i)=>{const r=t;r.type="string";const{minimum:s,maximum:o,format:l,patterns:u,contentEncoding:f,laxFormat:d}=Tn(n);if(typeof s=="number"&&(r.minLength=s),typeof o=="number"&&(r.maxLength=o),l&&(r.format=i1[l]??l,r.format===""&&delete r.format,(l==="time"||d)&&delete r.format),f&&(r.contentEncoding=f),u&&u.size>0){const a=[...u].map(s1);a.length===1?r.pattern=a[0].source:a.length>1&&(r.allOf=[...a.map(c=>({...e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0"?{type:"string"}:{},pattern:c.source}))])}},a1=(n,e,t,i)=>{const r=t,{minimum:s,maximum:o,multipleOf:l,exclusiveMaximum:u,exclusiveMinimum:f,isInt:d}=Tn(n);r.type=d?"integer":"number";const a=typeof f=="number"&&f>=(s??Number.NEGATIVE_INFINITY),c=typeof u=="number"&&u<=(o??Number.POSITIVE_INFINITY),h=e.target==="draft-04"||e.target==="openapi-3.0";if(a?h?(r.minimum=f,r.exclusiveMinimum=!0):r.exclusiveMinimum=f:typeof s=="number"&&(r.minimum=s),c?h?(r.maximum=u,r.exclusiveMaximum=!0):r.exclusiveMaximum=u:typeof o=="number"&&(r.maximum=o),l){const p=new Set;for(const m of l)Number.isFinite(m)&&m!==0?p.add(Math.abs(m)):xi(n,e,r,i,`A multipleOf divisor of ${m} cannot be represented in JSON Schema`);const[g,..._]=p;g!==void 0&&(r.multipleOf=g),_.length&&(r.allOf=[...r.allOf??[],..._.map(m=>({multipleOf:m}))])}},c1=(n,e,t,i)=>{t.not={}},l1=(n,e,t,i)=>{},u1=(n,e,t,i)=>{const r=n._zod.def,s=Oc(r.entries);if(s.length===0){t.not={};return}s.every(o=>typeof o=="number")&&(t.type="number"),s.every(o=>typeof o=="string")&&(t.type="string"),t.enum=s},f1=(n,e,t,i)=>{const r=n._zod.def;if(r.values.length===0){t.not={};return}const s=[];for(const o of r.values)if(o===void 0){if(xi(n,e,t,i,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof o=="bigint"){if(xi(n,e,t,i,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(o))}else s.push(o);if(s.length!==0)if(s.length===1){const o=s[0];t.type=o===null?"null":typeof o,e.target==="draft-04"||e.target==="openapi-3.0"?t.enum=[o]:t.const=o}else s.every(o=>typeof o=="number")&&(t.type="number"),s.every(o=>typeof o=="string")&&(t.type="string"),s.every(o=>typeof o=="boolean")&&(t.type="boolean"),s.every(o=>o===null)&&(t.type="null"),t.enum=s},h1=(n,e,t,i)=>{xi(n,e,t,i,"Custom types cannot be represented in JSON Schema")},d1=(n,e,t,i)=>{xi(n,e,t,i,"Transforms cannot be represented in JSON Schema")},p1=(n,e,t,i)=>{const r=t,s=n._zod.def,{minimum:o,maximum:l}=Tn(n);typeof o=="number"&&(r.minItems=o),typeof l=="number"&&(r.maxItems=l),r.type="array",r.items=Nt(s.element,e,{...i,path:[...i.path,"items"]})};function Hc(n){const e=n._zod.def;return e.type==="pipe"&&e.in._zod.traits.has("$ZodTransform")?Hc(e.out):e.type==="catch"?Hc(e.innerType):n._zod.optin}const m1=(n,e,t,i)=>{const r=t,s=n._zod.def,o=s.shape;if(Object.getOwnPropertySymbols(o).length&&xi(n,e,r,i,"Symbol keys cannot be represented in JSON Schema"))return;r.type="object",r.properties={};for(const f in o)Ji(r.properties,f,Nt(o[f],e,{...i,path:[...i.path,"properties",f]}));const u=[];for(const f of Object.keys(o)){const d=s.shape[f];(e.io==="input"?Hc(d)===void 0:d._zod.optout===void 0)&&u.push(f)}u.length>0&&(r.required=u),s.catchall?._zod.def.type==="never"?r.additionalProperties=!1:s.catchall?s.catchall&&(r.additionalProperties=Nt(s.catchall,e,{...i,path:[...i.path,"additionalProperties"]})):e.io==="output"&&(r.additionalProperties=!1)},_1=(n,e,t,i)=>{const r=n._zod.def,s=r.inclusive===!1,o=r.options.map((l,u)=>Nt(l,e,{...i,path:[...i.path,s?"oneOf":"anyOf",u]}));s?t.oneOf=o:t.anyOf=o},g1=(n,e,t,i)=>{const r=n._zod.def,s=Nt(r.left,e,{...i,path:[...i.path,"allOf",0]}),o=Nt(r.right,e,{...i,path:[...i.path,"allOf",1]}),l=f=>"allOf"in f&&Object.keys(f).length===1,u=[...l(s)?s.allOf:[s],...l(o)?o.allOf:[o]];t.allOf=u,e.intersections.push(u)},v1=(n,e,t,i)=>{const r=n._zod.def,s=Nt(r.innerType,e,i),o=e.seen.get(n);e.target==="openapi-3.0"?(o.ref=r.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},x1=(n,e,t,i)=>{const r=n._zod.def;Nt(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType},Pl=Symbol();function Td(n,e,t,i,r){let s=!1;const o=JSON.stringify(n,(l,u)=>typeof u!="bigint"?u:(s=!0,null));return s?(xi(e,t,i,r,"BigInt defaults cannot be represented in JSON Schema"),Pl):JSON.parse(o)}const y1=(n,e,t,i)=>{const r=n._zod.def;Nt(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType;const o=Td(r.defaultValue,n,e,t,i);o!==Pl&&(t.default=o)},S1=(n,e,t,i)=>{const r=n._zod.def;Nt(r.innerType,e,i);const s=e.seen.get(n);if(s.ref=r.innerType,e.io!=="input")return;const o=Td(r.defaultValue,n,e,t,i);o!==Pl&&(t._prefault=o)},b1=(n,e,t,i)=>{const r=n._zod.def;Nt(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType;let o;try{o=r.catchValue(void 0)}catch{xi(n,e,t,i,"Dynamic catch values are not supported in JSON Schema");return}t.default=o},M1=(n,e,t,i)=>{const r=n._zod.def,s=r.in._zod.traits.has("$ZodTransform"),o=e.io==="input"?s?r.out:r.in:r.out;Nt(o,e,i);const l=e.seen.get(n);l.ref=o},E1=(n,e,t,i)=>{const r=n._zod.def;Nt(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType,t.readOnly=!0},Rd=(n,e,t,i)=>{const r=n._zod.def;Nt(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType},Pf=new WeakSet([Object.prototype,Error.prototype]);function lo(n,e,t){Object.defineProperty(n,e,{configurable:!0,enumerable:!1,get(){const i=t(this);return Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0})}})}const w1=(n,e)=>{Xy.init(n,e),n.name="ZodError";const t=Object.getPrototypeOf(n);Pf.has(t)||(Pf.add(t),lo(t,"format",i=>r=>qy(i,r)),lo(t,"flatten",i=>r=>Zy(i,r)),lo(t,"addIssue",i=>r=>{i.issues.push(r),i.message=JSON.stringify(i.issues,Fc,2)}),lo(t,"addIssues",i=>r=>{i.issues.push(...r),i.message=JSON.stringify(i.issues,Fc,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},un=Y("ZodError",w1,void 0,{Parent:Error}),A1=Ml(un),T1=El(un),R1=wl(un),C1=Al(un),P1=eS(un),I1=tS(un),L1=nS(un),D1=iS(un),U1=rS(un),N1=sS(un),O1=oS(un),F1=aS(un);function z1(){In.localeError||Ei(sM())}function Il(){In.memoizer||Ei({memoizer:nM()})}const yt=Y("ZodType",(n,e)=>(z1(),xt.init(n,e),n.def=e,n.type=e.type,n),{check(...n){const e=this.def;return this.clone(Qt(e,{checks:[...e.checks??[],...n.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...n){return this.check(...n)},clone(n,e){return Mi(this,n,e)},brand(){return this},register(n,e){return n.add(this,e),this},refine(n,e){return this.check(NE(n,e))},superRefine(n,e){return this.check(OE(n,e))},overwrite(n){return this.check(Gr(n))},optional(){return Df(this)},exactOptional(){return bE(this)},nullable(){return Uf(this)},nullish(){return Df(Uf(this))},nonoptional(n){return RE(this,n)},array(){return Vn(this)},or(n){return Wc([this,n])},and(n){return vE(this,n)},transform(n){return Nf(this,SE(n))},default(n){return wE(this,n)},prefault(n){return TE(this,n)},catch(n){return PE(this,n)},pipe(n){return Nf(this,n)},readonly(){return DE(this)},describe(n){const e=this.clone();return ls.add(e,{description:n}),e},meta(...n){if(n.length===0)return ls.get(this);const e=this.clone();return ls.add(e,n[0]),e},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(n,...e){return e.length===0?n(this):n(this,...e)},get"~standard"(){return Yh(this,"~standard",{...id(this),jsonSchema:{input:Uo(this,"input"),output:Uo(this,"output")}})},set"~standard"(n){vi(this,"~standard",n)},parse:function n(e,t){return A1(this,e,t,{callee:n})},parseAsync:async function n(e,t){return await T1(this,e,t,{callee:n})},safeParse(n,e){return R1(this,n,e)},async safeParseAsync(n,e){return C1(this,n,e)},get spa(){return this?.safeParseAsync},set spa(n){vi(this,"spa",n)},validate(n,e){return Jy(this,n,e)},validateAsync(n,e){return Qy(this,n,e)},encode:function n(e,t){return P1(this,e,t,{callee:n})},decode:function n(e,t){return I1(this,e,t,{callee:n})},encodeAsync:async function n(e,t){return await L1(this,e,t,{callee:n})},decodeAsync:async function n(e,t){return await D1(this,e,t,{callee:n})},safeEncode(n,e){return U1(this,n,e)},safeDecode(n,e){return N1(this,n,e)},async safeEncodeAsync(n,e){return O1(this,n,e)},async safeDecodeAsync(n,e){return F1(this,n,e)},toJSONSchema(n){return t1(this,{})(n)},get description(){return ls.get(this)?.description},get _def(){return this._zod.def}}),Cd=Y("_ZodString",(n,e)=>{Rl.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>o1(n,t,i)},jh({format:n=>Tn(n).format??null,minLength:n=>Tn(n).minimum??null,maxLength:n=>Tn(n).maximum??null},{regex(...n){return this.check(kM(...n))},includes(...n){return this.check(GM(...n))},startsWith(...n){return this.check(HM(...n))},endsWith(...n){return this.check(WM(...n))},min(...n){return this.check(Do(...n))},max(...n){return this.check(_d(...n))},length(...n){return this.check(gd(...n))},nonempty(...n){return this.check(Do(1,...n))},lowercase(n){return this.check(BM(n))},uppercase(n){return this.check(VM(n))},trim(){return this.check($M())},normalize(...n){return this.check(XM(...n))},toLowerCase(){return this.check(ZM())},toUpperCase(){return this.check(qM())},slugify(){return this.check(YM())}})),k1=Y("ZodString",(n,e)=>{Rl.init(n,e),Cd.init(n,e)},{email(n){return this.check(lM(X1,n))},url(n){return this.check(mM(Z1,n))},jwt(n){return this.check(PM(cE,n))},emoji(n){return this.check(_M(q1,n))},guid(n){return this.check(uM($1,n))},uuid(n){return this.check(fM(uo,n))},uuidv4(n){return this.check(hM(uo,n))},uuidv6(n){return this.check(dM(uo,n))},uuidv7(n){return this.check(pM(uo,n))},nanoid(n){return this.check(gM(Y1,n))},cuid(n){return this.check(vM(j1,n))},cuid2(n){return this.check(xM(J1,n))},ulid(n){return this.check(yM(K1,n))},base64(n){return this.check(TM(sE,n))},base64url(n){return this.check(RM(oE,n))},xid(n){return this.check(SM(Q1,n))},ksuid(n){return this.check(bM(eE,n))},ipv4(n){return this.check(MM(tE,n))},ipv6(n){return this.check(EM(nE,n))},cidrv4(n){return this.check(wM(iE,n))},cidrv6(n){return this.check(AM(rE,n))},e164(n){return this.check(CM(aE,n))},datetime(n){return this.check(IM(V1,n))},date(n){return this.check(LM(G1,n))},time(n){return this.check(DM(H1,n))},duration(n){return this.check(UM(W1,n))}});function B1(n){return cM(k1,n)}const pt=Y("ZodStringFormat",(n,e)=>{dt.init(n,e),Cd.init(n,e)}),V1=Y("ZodISODateTime",(n,e)=>{db.init(n,e),pt.init(n,e)}),G1=Y("ZodISODate",(n,e)=>{pb.init(n,e),pt.init(n,e)}),H1=Y("ZodISOTime",(n,e)=>{mb.init(n,e),pt.init(n,e)}),W1=Y("ZodISODuration",(n,e)=>{_b.init(n,e),pt.init(n,e)}),X1=Y("ZodEmail",(n,e)=>{QS.init(n,e),pt.init(n,e)}),$1=Y("ZodGUID",(n,e)=>{JS.init(n,e),pt.init(n,e)}),uo=Y("ZodUUID",(n,e)=>{KS.init(n,e),pt.init(n,e)}),Z1=Y("ZodURL",(n,e)=>{sb.init(n,e),pt.init(n,e)}),q1=Y("ZodEmoji",(n,e)=>{ob.init(n,e),pt.init(n,e)}),Y1=Y("ZodNanoID",(n,e)=>{ab.init(n,e),pt.init(n,e)}),j1=Y("ZodCUID",(n,e)=>{cb.init(n,e),pt.init(n,e)}),J1=Y("ZodCUID2",(n,e)=>{lb.init(n,e),pt.init(n,e)}),K1=Y("ZodULID",(n,e)=>{ub.init(n,e),pt.init(n,e)}),Q1=Y("ZodXID",(n,e)=>{fb.init(n,e),pt.init(n,e)}),eE=Y("ZodKSUID",(n,e)=>{hb.init(n,e),pt.init(n,e)}),tE=Y("ZodIPv4",(n,e)=>{gb.init(n,e),pt.init(n,e)}),nE=Y("ZodIPv6",(n,e)=>{xb.init(n,e),pt.init(n,e)}),iE=Y("ZodCIDRv4",(n,e)=>{yb.init(n,e),pt.init(n,e)}),rE=Y("ZodCIDRv6",(n,e)=>{bb.init(n,e),pt.init(n,e)}),sE=Y("ZodBase64",(n,e)=>{Mb.init(n,e),pt.init(n,e)}),oE=Y("ZodBase64URL",(n,e)=>{wb.init(n,e),pt.init(n,e)}),aE=Y("ZodE164",(n,e)=>{Ab.init(n,e),pt.init(n,e)}),cE=Y("ZodJWT",(n,e)=>{Rb.init(n,e),pt.init(n,e)}),Pd=Y("ZodNumber",(n,e)=>{ld.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>a1(n,t,i,r),n.isFinite=!0},jh({minValue:n=>{const{minimum:e,exclusiveMinimum:t}=Tn(n);return Math.max(e??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:n=>{const{maximum:e,exclusiveMaximum:t}=Tn(n);return Math.min(e??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:n=>{const{isInt:e,multipleOf:t}=Tn(n);return!!e||!!t?.some(Number.isSafeInteger)},format:n=>Tn(n).format??null},{gt(n,e){return this.check(Sf(n,e))},gte(n,e){return this.check(Fa(n,e))},min(n,e){return this.check(Fa(n,e))},lt(n,e){return this.check(yf(n,e))},lte(n,e){return this.check(Oa(n,e))},max(n,e){return this.check(Oa(n,e))},int(n){return this.check(If(n))},safe(n){return this.check(If(n))},positive(n){return this.check(Sf(0,n))},nonnegative(n){return this.check(Fa(0,n))},negative(n){return this.check(yf(0,n))},nonpositive(n){return this.check(Oa(0,n))},multipleOf(n,e){return this.check(bf(n,e))},step(n,e){return this.check(bf(n,e))},finite(){return this}}));function lE(n){return NM(Pd,n)}const uE=Y("ZodNumberFormat",(n,e)=>{Cb.init(n,e),Pd.init(n,e)});function If(n){return OM(uE,n)}const fE=Y("ZodUnknown",(n,e)=>{Pb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>l1()});function Lf(){return FM(fE)}const hE=Y("ZodNever",(n,e)=>{Ib.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>c1(n,t,i)});function dE(n){return zM(hE,n)}const pE=Y("ZodArray",(n,e)=>{Il(),Ub.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>p1(n,t,i,r),n.element=e.element},{min(n,e){return this.check(Do(n,e))},nonempty(n){return this.check(Do(1,n))},max(n,e){return this.check(_d(n,e))},length(n,e){return this.check(gd(n,e))},unwrap(){return this.element}});function Vn(n,e){return jM(pE,n,e)}const mE=Y("ZodObject",(n,e)=>{Il(),Fb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>m1(n,t,i,r),Fy(n,"shape",t=>t._zod.def.shape,!1)},{keyof(){return As(Object.keys(this._zod.def.shape))},catchall(n){return this.clone(Qt(this._zod.def,{catchall:n}))},passthrough(){return this.clone(Qt(this._zod.def,{catchall:Lf()}))},loose(){return this.clone(Qt(this._zod.def,{catchall:Lf()}))},strict(){return this.clone(Qt(this._zod.def,{catchall:dE()}))},strip(){return this.clone(Qt(this._zod.def,{catchall:void 0}))},extend(n){return Ay(this,n)},safeExtend(n){return Ty(this,n)},merge(n){return Ry(this,n)},pick(n){return Ey(this,n)},omit(n){return wy(this,n)},partial(...n){return tf(Id,this,n[0])},exactPartial(...n){return tf(Ld,this,n[0],"exactPartial")},required(...n){return Cy(Dd,this,n[0])}});function wr(n,e){const t={type:"object",shape:n??{},...Re(e)};return new mE(t)}const _E=Y("ZodUnion",(n,e)=>{zb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>_1(n,t,i,r),n.options=e.options});function Wc(n,e){return new _E({type:"union",options:n,...Re(e)})}const gE=Y("ZodIntersection",(n,e)=>{kb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>g1(n,t,i,r)});function vE(n,e){return new gE({type:"intersection",left:n,right:e})}const Xc=Y("ZodEnum",(n,e)=>{Bb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(i,r,s)=>u1(n,i,r),n.enum=e.entries,n.options=[...n._zod.values];const t=new Set(Object.keys(e.entries));n.extract=(i,r)=>{const s={};for(const o of i)if(t.has(o))s[o]=e.entries[o];else throw new Error(`Key ${o} not found in enum`);return new Xc({...e,checks:[],...Re(r),entries:s})},n.exclude=(i,r)=>{const s={...e.entries};for(const o of i)if(t.has(o))delete s[o];else throw new Error(`Key ${o} not found in enum`);return new Xc({...e,checks:[],...Re(r),entries:s})}});function As(n,e){const t=Array.isArray(n)?Object.fromEntries(n.map(i=>[i,i])):n;return new Xc({type:"enum",entries:t,...Re(e)})}const xE=Y("ZodLiteral",(n,e)=>{Vb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>f1(n,t,i,r),n.values=new Set(e.values),Object.defineProperty(n,"value",{get(){if(e.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return e.values[0]}})});function fi(n,e){return new xE({type:"literal",values:Array.isArray(n)?n:[n],...Re(e)})}const yE=Y("ZodTransform",(n,e)=>{Il(),Gb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>d1(n,t,i,r),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Jh(n.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(ws(s,t.value,e));else{const o=s;o.fatal&&(o.continue=!1),o.code??(o.code="custom"),"input"in o||(o.input=t.value),o.inst??(o.inst=n),t.issues.push(ws(o))}};const r=e.transform(t.value,t);return r instanceof Promise?r.then(s=>(t.value=s,t)):(t.value=r,t)}});function SE(n){return new yE({type:"transform",transform:n})}const Id=Y("ZodOptional",(n,e)=>{hd.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Rd(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Df(n){return new Id({type:"optional",innerType:n})}const Ld=Y("ZodExactOptional",(n,e)=>{Hb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Rd(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function bE(n){return new Ld({type:"optional",innerType:n})}const ME=Y("ZodNullable",(n,e)=>{Wb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>v1(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Uf(n){return new ME({type:"nullable",innerType:n})}const EE=Y("ZodDefault",(n,e)=>{Xb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>y1(n,t,i,r),n.unwrap=()=>n._zod.def.innerType,n.removeDefault=n.unwrap});function wE(n,e){return new EE({type:"default",innerType:n,get defaultValue(){return typeof e=="function"?e():Wh(e)}})}const AE=Y("ZodPrefault",(n,e)=>{$b.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>S1(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function TE(n,e){return new AE({type:"prefault",innerType:n,get defaultValue(){return typeof e=="function"?e():Wh(e)}})}const Dd=Y("ZodNonOptional",(n,e)=>{Zb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>x1(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function RE(n,e){return new Dd({type:"nonoptional",innerType:n,...Re(e)})}const CE=Y("ZodCatch",(n,e)=>{qb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>b1(n,t,i,r),n.unwrap=()=>n._zod.def.innerType,n.removeCatch=n.unwrap});function PE(n,e){return new CE({type:"catch",innerType:n,catchValue:typeof e=="function"?e:ky(e)})}const IE=Y("ZodPipe",(n,e)=>{Yb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>M1(n,t,i,r),n.in=e.in,n.out=e.out});function Nf(n,e){return new IE({type:"pipe",in:n,out:e})}const LE=Y("ZodReadonly",(n,e)=>{jb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>E1(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function DE(n){return new LE({type:"readonly",innerType:n})}const UE=Y("ZodCustom",(n,e)=>{Jb.init(n,e),yt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>h1(n,t,i,r)});function NE(n,e={}){return JM(UE,n,e)}function OE(n,e){return KM(n,e)}const et=lE(),Wi=wr({x:et,y:et}),za=Vn(Wi).max(24),No=et.int().min(0).max(100),FE=wr({kind:As(["unfinished","penitent","custodian","joined"]),pos:Wi,velocity:Wi,aim:Wi,pattern:As(zE()),casts:et,seed:et,stride:et,size:et.positive(),health:No,maxHealth:No,speed:et,hurt:et,attack:et,cooldown:et,age:et,death:et});function zE(){return Object.keys(Ms)}const Oo=wr({phase:As(["hunt","record","defend","seal","cross","boss","heart","choice","won"]),records:Vn(Wc([fi(0),fi(1)])).max(2),verdict:As(["keep","release"]).optional(),time:et.nonnegative(),player:Wi,health:No.min(1),ward:No,yaw:et,pitch:et,gateLift:et.min(0).max(1),kills:et,walk:et,charge:et,cooldown:et,message:B1().max(500),messageEnd:et,enemies:Vn(FE).min(1).max(9),broken:Vn(et.int().min(0).lt(Hn.length)).max(Hn.length).default([]),scars:Vn(wr({point:Vn(et).length(3),normal:Vn(et).length(3),doorLift:et.optional(),cell:Wc([fi(0),fi(3),fi(5),fi(6),fi(8)]),size:et.positive().max(4),at:et.nonnegative()})).max(ps).default([]),kits:za,crates:za,cells:za,bolts:Vn(wr({pos:Wi,velocity:Wi})).max(48)}).refine(n=>!(new Set(n.records).size!==n.records.length||n.phase==="record"&&n.records.length===2||n.phase==="won"&&!n.verdict||n.phase==="boss"&&!n.enemies.some(e=>e.kind==="custodian"&&e.health>0)));function kE(n){return Oo.parse(n)}function kn(n){return new te(n.x,n.y)}function BE(n,e){const t=new vl(e),{enemies:i,bolts:r,kits:s,crates:o,cells:l,player:u,...f}=Oo.parse(n);return Object.assign(t,f),t.player=kn(u),t.crates=o.map(kn),t.cells=l.map(kn),t.kits=s.map(kn),t.enemies=i.map(d=>({...d,pos:kn(d.pos),velocity:kn(d.velocity),aim:kn(d.aim)})),t.boss=t.enemies.find(d=>d.kind==="custodian")??t.boss,t.bolts=r.map(d=>({pos:kn(d.pos),velocity:kn(d.velocity)})),t}const VE=wr({version:fi(1),updatedAt:et.int().positive(),current:Oo,checkpoint:Oo});function GE(n){if(n)try{return VE.safeParse(JSON.parse(n)).data}catch{return}}const Of="the-last-mercy:census:v1";class HE{constructor(e){this.change=e;try{this.slot=GE(localStorage.getItem(Of))}catch{this.persistent=!1}}change;slot;sync;busy=!1;persistent=!0;status="Device saves";get label(){return this.persistent?this.status:"Device storage unavailable · "+this.status.replace("Device saves","Session only")}store(e){this.slot=e;try{localStorage.setItem(Of,JSON.stringify(e)),this.persistent=!0}catch{this.persistent=!1}this.change()}save(e,t=!1){if(e.phase==="dead")return;const i=kE(e);this.store({version:1,updatedAt:Math.max(Date.now(),(this.slot?.updatedAt??0)+1),current:i,checkpoint:t||!this.slot?i:this.slot.checkpoint}),this.reconcile()}async start(){}async reconcile(){this.busy}}const Ud={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Nd=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(r=>{i.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{const s=Nd(r);i.appendChild(s)}),i},WE=(n,e={})=>{const i={...Ud,...e};return Nd(["svg",i,n])};const XE=(...n)=>{const e=new Set;for(const t of n)if(typeof t=="string")for(const i of t.split(/\s+/))i&&e.add(i);return[...e].join(" ")};const Ff=n=>{if(n==null||typeof n!="object")return!1;for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&n[e]!=null)return!0;return!1};const $E=n=>{let e="",t=!1;for(const i of n){if(i==="-"||i==="_"||i<=" "){t=e.length>0;continue}e.length===0?e+=i.toLowerCase():e+=t?i.toUpperCase():i,t=!1}return e};const ZE=n=>{const e=$E(n);return e.charAt(0).toUpperCase()+e.slice(1)};const qE=n=>Array.from(n.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),zf=n=>typeof n=="string"?n.split(" ").filter(Boolean):!n||!n.class?[]:n.class&&typeof n.class=="string"?n.class.split(" ").filter(Boolean):n.class&&Array.isArray(n.class)?n.class.filter(Boolean):[],kf=(n,{nameAttr:e,icons:t,attrs:i})=>{const r=n.getAttribute(e);if(r==null)return;const s=ZE(r),o=t[s];if(!o)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const l=qE(n),u=Ff(l)||Ff(i)?{}:{"aria-hidden":"true"},f={...Ud,"data-lucide":r,...u,...i,...l},d=zf(l),a=zf(i),c=XE("lucide",`lucide-${r}`,...d,...a);c&&Object.assign(f,{class:c});const h=WE(o,f);return n.parentNode?.replaceChild(h,n)};const YE=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];const jE=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"}]];const JE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const KE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const QE=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const ew=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const tw=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const nw=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const iw=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];const Od=({icons:n={},nameAttr:e="data-lucide",attrs:t={},root:i=document,inTemplates:r}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${e}]`)).forEach(o=>kf(o,{nameAttr:e,icons:n,attrs:t})),r&&Array.from(i.querySelectorAll("template")).forEach(l=>Od({icons:n,nameAttr:e,attrs:t,root:l.content,inTemplates:r})),e==="data-lucide"){const o=i.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(l=>kf(l,{nameAttr:"icon-name",icons:n,attrs:t})))}};var ns=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},ka={};var Bf;function rw(){return Bf||(Bf=1,(function(n){(function(){var e=function(){this.init()};e.prototype={init:function(){var a=this||t;return a._counter=1e3,a._html5AudioPool=[],a.html5PoolSize=10,a._codecs={},a._howls=[],a._muted=!1,a._volume=1,a._canPlayEvent="canplaythrough",a._navigator=typeof window<"u"&&window.navigator?window.navigator:null,a.masterGain=null,a.noAudio=!1,a.usingWebAudio=!0,a.autoSuspend=!0,a.ctx=null,a.autoUnlock=!0,a._setup(),a},volume:function(a){var c=this||t;if(a=parseFloat(a),c.ctx||d(),typeof a<"u"&&a>=0&&a<=1){if(c._volume=a,c._muted)return c;c.usingWebAudio&&c.masterGain.gain.setValueAtTime(a,t.ctx.currentTime);for(var h=0;h<c._howls.length;h++)if(!c._howls[h]._webAudio)for(var p=c._howls[h]._getSoundIds(),g=0;g<p.length;g++){var _=c._howls[h]._soundById(p[g]);_&&_._node&&(_._node.volume=_._volume*a)}return c}return c._volume},mute:function(a){var c=this||t;c.ctx||d(),c._muted=a,c.usingWebAudio&&c.masterGain.gain.setValueAtTime(a?0:c._volume,t.ctx.currentTime);for(var h=0;h<c._howls.length;h++)if(!c._howls[h]._webAudio)for(var p=c._howls[h]._getSoundIds(),g=0;g<p.length;g++){var _=c._howls[h]._soundById(p[g]);_&&_._node&&(_._node.muted=a?!0:_._muted)}return c},stop:function(){for(var a=this||t,c=0;c<a._howls.length;c++)a._howls[c].stop();return a},unload:function(){for(var a=this||t,c=a._howls.length-1;c>=0;c--)a._howls[c].unload();return a.usingWebAudio&&a.ctx&&typeof a.ctx.close<"u"&&(a.ctx.close(),a.ctx=null,d()),a},codecs:function(a){return(this||t)._codecs[a.replace(/^x-/,"")]},_setup:function(){var a=this||t;if(a.state=a.ctx&&a.ctx.state||"suspended",a._autoSuspend(),!a.usingWebAudio)if(typeof Audio<"u")try{var c=new Audio;typeof c.oncanplaythrough>"u"&&(a._canPlayEvent="canplay")}catch{a.noAudio=!0}else a.noAudio=!0;try{var c=new Audio;c.muted&&(a.noAudio=!0)}catch{}return a.noAudio||a._setupCodecs(),a},_setupCodecs:function(){var a=this||t,c=null;try{c=typeof Audio<"u"?new Audio:null}catch{return a}if(!c||typeof c.canPlayType!="function")return a;var h=c.canPlayType("audio/mpeg;").replace(/^no$/,""),p=a._navigator?a._navigator.userAgent:"",g=p.match(/OPR\/(\d+)/g),_=g&&parseInt(g[0].split("/")[1],10)<33,m=p.indexOf("Safari")!==-1&&p.indexOf("Chrome")===-1,v=p.match(/Version\/(.*?) /),S=m&&v&&parseInt(v[1],10)<15;return a._codecs={mp3:!!(!_&&(h||c.canPlayType("audio/mp3;").replace(/^no$/,""))),mpeg:!!h,opus:!!c.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!c.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!c.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(c.canPlayType('audio/wav; codecs="1"')||c.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!c.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;")||c.canPlayType("audio/m4a;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(c.canPlayType("audio/x-m4b;")||c.canPlayType("audio/m4b;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;")||c.canPlayType("audio/mp4;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!!(!S&&c.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!!(!S&&c.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!c.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(c.canPlayType("audio/x-flac;")||c.canPlayType("audio/flac;")).replace(/^no$/,"")},a},_unlockAudio:function(){var a=this||t;if(!(a._audioUnlocked||!a.ctx)){a._audioUnlocked=!1,a.autoUnlock=!1,!a._mobileUnloaded&&a.ctx.sampleRate!==44100&&(a._mobileUnloaded=!0,a.unload()),a._scratchBuffer=a.ctx.createBuffer(1,1,22050);var c=function(h){for(;a._html5AudioPool.length<a.html5PoolSize;)try{var p=new Audio;p._unlocked=!0,a._releaseHtml5Audio(p)}catch{a.noAudio=!0;break}for(var g=0;g<a._howls.length;g++)if(!a._howls[g]._webAudio)for(var _=a._howls[g]._getSoundIds(),m=0;m<_.length;m++){var v=a._howls[g]._soundById(_[m]);v&&v._node&&!v._node._unlocked&&(v._node._unlocked=!0,v._node.load())}a._autoResume();var S=a.ctx.createBufferSource();S.buffer=a._scratchBuffer,S.connect(a.ctx.destination),typeof S.start>"u"?S.noteOn(0):S.start(0),typeof a.ctx.resume=="function"&&a.ctx.resume(),S.onended=function(){S.disconnect(0),a._audioUnlocked=!0,document.removeEventListener("touchstart",c,!0),document.removeEventListener("touchend",c,!0),document.removeEventListener("click",c,!0),document.removeEventListener("keydown",c,!0);for(var b=0;b<a._howls.length;b++)a._howls[b]._emit("unlock")}};return document.addEventListener("touchstart",c,!0),document.addEventListener("touchend",c,!0),document.addEventListener("click",c,!0),document.addEventListener("keydown",c,!0),a}},_obtainHtml5Audio:function(){var a=this||t;if(a._html5AudioPool.length)return a._html5AudioPool.pop();var c=new Audio().play();return c&&typeof Promise<"u"&&(c instanceof Promise||typeof c.then=="function")&&c.catch(function(){console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")}),new Audio},_releaseHtml5Audio:function(a){var c=this||t;return a._unlocked&&c._html5AudioPool.push(a),c},_autoSuspend:function(){var a=this;if(!(!a.autoSuspend||!a.ctx||typeof a.ctx.suspend>"u"||!t.usingWebAudio)){for(var c=0;c<a._howls.length;c++)if(a._howls[c]._webAudio){for(var h=0;h<a._howls[c]._sounds.length;h++)if(!a._howls[c]._sounds[h]._paused)return a}return a._suspendTimer&&clearTimeout(a._suspendTimer),a._suspendTimer=setTimeout(function(){if(a.autoSuspend){a._suspendTimer=null,a.state="suspending";var p=function(){a.state="suspended",a._resumeAfterSuspend&&(delete a._resumeAfterSuspend,a._autoResume())};a.ctx.suspend().then(p,p)}},3e4),a}},_autoResume:function(){var a=this;if(!(!a.ctx||typeof a.ctx.resume>"u"||!t.usingWebAudio))return a.state==="running"&&a.ctx.state!=="interrupted"&&a._suspendTimer?(clearTimeout(a._suspendTimer),a._suspendTimer=null):a.state==="suspended"||a.state==="running"&&a.ctx.state==="interrupted"?(a.ctx.resume().then(function(){a.state="running";for(var c=0;c<a._howls.length;c++)a._howls[c]._emit("resume")}),a._suspendTimer&&(clearTimeout(a._suspendTimer),a._suspendTimer=null)):a.state==="suspending"&&(a._resumeAfterSuspend=!0),a}};var t=new e,i=function(a){var c=this;if(!a.src||a.src.length===0){console.error("An array of source files must be passed with any new Howl.");return}c.init(a)};i.prototype={init:function(a){var c=this;return t.ctx||d(),c._autoplay=a.autoplay||!1,c._format=typeof a.format!="string"?a.format:[a.format],c._html5=a.html5||!1,c._muted=a.mute||!1,c._loop=a.loop||!1,c._pool=a.pool||5,c._preload=typeof a.preload=="boolean"||a.preload==="metadata"?a.preload:!0,c._rate=a.rate||1,c._sprite=a.sprite||{},c._src=typeof a.src!="string"?a.src:[a.src],c._volume=a.volume!==void 0?a.volume:1,c._xhr={method:a.xhr&&a.xhr.method?a.xhr.method:"GET",headers:a.xhr&&a.xhr.headers?a.xhr.headers:null,withCredentials:a.xhr&&a.xhr.withCredentials?a.xhr.withCredentials:!1},c._duration=0,c._state="unloaded",c._sounds=[],c._endTimers={},c._queue=[],c._playLock=!1,c._onend=a.onend?[{fn:a.onend}]:[],c._onfade=a.onfade?[{fn:a.onfade}]:[],c._onload=a.onload?[{fn:a.onload}]:[],c._onloaderror=a.onloaderror?[{fn:a.onloaderror}]:[],c._onplayerror=a.onplayerror?[{fn:a.onplayerror}]:[],c._onpause=a.onpause?[{fn:a.onpause}]:[],c._onplay=a.onplay?[{fn:a.onplay}]:[],c._onstop=a.onstop?[{fn:a.onstop}]:[],c._onmute=a.onmute?[{fn:a.onmute}]:[],c._onvolume=a.onvolume?[{fn:a.onvolume}]:[],c._onrate=a.onrate?[{fn:a.onrate}]:[],c._onseek=a.onseek?[{fn:a.onseek}]:[],c._onunlock=a.onunlock?[{fn:a.onunlock}]:[],c._onresume=[],c._webAudio=t.usingWebAudio&&!c._html5,typeof t.ctx<"u"&&t.ctx&&t.autoUnlock&&t._unlockAudio(),t._howls.push(c),c._autoplay&&c._queue.push({event:"play",action:function(){c.play()}}),c._preload&&c._preload!=="none"&&c.load(),c},load:function(){var a=this,c=null;if(t.noAudio){a._emit("loaderror",null,"No audio support.");return}typeof a._src=="string"&&(a._src=[a._src]);for(var h=0;h<a._src.length;h++){var p,g;if(a._format&&a._format[h])p=a._format[h];else{if(g=a._src[h],typeof g!="string"){a._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");continue}p=/^data:audio\/([^;,]+);/i.exec(g),p||(p=/\.([^.]+)$/.exec(g.split("?",1)[0])),p&&(p=p[1].toLowerCase())}if(p||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),p&&t.codecs(p)){c=a._src[h];break}}if(!c){a._emit("loaderror",null,"No codec support for selected audio sources.");return}return a._src=c,a._state="loading",window.location.protocol==="https:"&&c.slice(0,5)==="http:"&&(a._html5=!0,a._webAudio=!1),new r(a),a._webAudio&&o(a),a},play:function(a,c){var h=this,p=null;if(typeof a=="number")p=a,a=null;else{if(typeof a=="string"&&h._state==="loaded"&&!h._sprite[a])return null;if(typeof a>"u"&&(a="__default",!h._playLock)){for(var g=0,_=0;_<h._sounds.length;_++)h._sounds[_]._paused&&!h._sounds[_]._ended&&(g++,p=h._sounds[_]._id);g===1?a=null:p=null}}var m=p?h._soundById(p):h._inactiveSound();if(!m)return null;if(p&&!a&&(a=m._sprite||"__default"),h._state!=="loaded"){m._sprite=a,m._ended=!1;var v=m._id;return h._queue.push({event:"play",action:function(){h.play(v)}}),v}if(p&&!m._paused)return c||h._loadQueue("play"),m._id;h._webAudio&&t._autoResume();var S=Math.max(0,m._seek>0?m._seek:h._sprite[a][0]/1e3),b=Math.max(0,(h._sprite[a][0]+h._sprite[a][1])/1e3-S),A=b*1e3/Math.abs(m._rate),w=h._sprite[a][0]/1e3,R=(h._sprite[a][0]+h._sprite[a][1])/1e3;m._sprite=a,m._ended=!1;var y=function(){m._paused=!1,m._seek=S,m._start=w,m._stop=R,m._loop=!!(m._loop||h._sprite[a][2])};if(S>=R){h._ended(m);return}var E=m._node;if(h._webAudio){var O=function(){h._playLock=!1,y(),h._refreshBuffer(m);var k=m._muted||h._muted?0:m._volume;E.gain.setValueAtTime(k,t.ctx.currentTime),m._playStart=t.ctx.currentTime,typeof E.bufferSource.start>"u"?m._loop?E.bufferSource.noteGrainOn(0,S,86400):E.bufferSource.noteGrainOn(0,S,b):m._loop?E.bufferSource.start(0,S,86400):E.bufferSource.start(0,S,b),A!==1/0&&(h._endTimers[m._id]=setTimeout(h._ended.bind(h,m),A)),c||setTimeout(function(){h._emit("play",m._id),h._loadQueue()},0)};t.state==="running"&&t.ctx.state!=="interrupted"?O():(h._playLock=!0,h.once("resume",O),h._clearTimer(m._id))}else{var C=function(){E.currentTime=S,E.muted=m._muted||h._muted||t._muted||E.muted,E.volume=m._volume*t.volume(),E.playbackRate=m._rate;try{var k=E.play();if(k&&typeof Promise<"u"&&(k instanceof Promise||typeof k.then=="function")?(h._playLock=!0,y(),k.then(function(){h._playLock=!1,E._unlocked=!0,c?h._loadQueue():h._emit("play",m._id)}).catch(function(){h._playLock=!1,h._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),m._ended=!0,m._paused=!0})):c||(h._playLock=!1,y(),h._emit("play",m._id)),E.playbackRate=m._rate,E.paused){h._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");return}a!=="__default"||m._loop?h._endTimers[m._id]=setTimeout(h._ended.bind(h,m),A):(h._endTimers[m._id]=function(){h._ended(m),E.removeEventListener("ended",h._endTimers[m._id],!1)},E.addEventListener("ended",h._endTimers[m._id],!1))}catch(G){h._emit("playerror",m._id,G)}};E.src==="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"&&(E.src=h._src,E.load());var N=window&&window.ejecta||!E.readyState&&t._navigator.isCocoonJS;if(E.readyState>=3||N)C();else{h._playLock=!0,h._state="loading";var F=function(){h._state="loaded",C(),E.removeEventListener(t._canPlayEvent,F,!1)};E.addEventListener(t._canPlayEvent,F,!1),h._clearTimer(m._id)}}return m._id},pause:function(a){var c=this;if(c._state!=="loaded"||c._playLock)return c._queue.push({event:"pause",action:function(){c.pause(a)}}),c;for(var h=c._getSoundIds(a),p=0;p<h.length;p++){c._clearTimer(h[p]);var g=c._soundById(h[p]);if(g&&!g._paused&&(g._seek=c.seek(h[p]),g._rateSeek=0,g._paused=!0,c._stopFade(h[p]),g._node))if(c._webAudio){if(!g._node.bufferSource)continue;typeof g._node.bufferSource.stop>"u"?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0),c._cleanBuffer(g._node)}else(!isNaN(g._node.duration)||g._node.duration===1/0)&&g._node.pause();arguments[1]||c._emit("pause",g?g._id:null)}return c},stop:function(a,c){var h=this;if(h._state!=="loaded"||h._playLock)return h._queue.push({event:"stop",action:function(){h.stop(a)}}),h;for(var p=h._getSoundIds(a),g=0;g<p.length;g++){h._clearTimer(p[g]);var _=h._soundById(p[g]);_&&(_._seek=_._start||0,_._rateSeek=0,_._paused=!0,_._ended=!0,h._stopFade(p[g]),_._node&&(h._webAudio?_._node.bufferSource&&(typeof _._node.bufferSource.stop>"u"?_._node.bufferSource.noteOff(0):_._node.bufferSource.stop(0),h._cleanBuffer(_._node)):(!isNaN(_._node.duration)||_._node.duration===1/0)&&(_._node.currentTime=_._start||0,_._node.pause(),_._node.duration===1/0&&h._clearSound(_._node))),c||h._emit("stop",_._id))}return h},mute:function(a,c){var h=this;if(h._state!=="loaded"||h._playLock)return h._queue.push({event:"mute",action:function(){h.mute(a,c)}}),h;if(typeof c>"u")if(typeof a=="boolean")h._muted=a;else return h._muted;for(var p=h._getSoundIds(c),g=0;g<p.length;g++){var _=h._soundById(p[g]);_&&(_._muted=a,_._interval&&h._stopFade(_._id),h._webAudio&&_._node?_._node.gain.setValueAtTime(a?0:_._volume,t.ctx.currentTime):_._node&&(_._node.muted=t._muted?!0:a),h._emit("mute",_._id))}return h},volume:function(){var a=this,c=arguments,h,p;if(c.length===0)return a._volume;if(c.length===1||c.length===2&&typeof c[1]>"u"){var g=a._getSoundIds(),_=g.indexOf(c[0]);_>=0?p=parseInt(c[0],10):h=parseFloat(c[0])}else c.length>=2&&(h=parseFloat(c[0]),p=parseInt(c[1],10));var m;if(typeof h<"u"&&h>=0&&h<=1){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"volume",action:function(){a.volume.apply(a,c)}}),a;typeof p>"u"&&(a._volume=h),p=a._getSoundIds(p);for(var v=0;v<p.length;v++)m=a._soundById(p[v]),m&&(m._volume=h,c[2]||a._stopFade(p[v]),a._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(h,t.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=h*t.volume()),a._emit("volume",m._id))}else return m=p?a._soundById(p):a._sounds[0],m?m._volume:0;return a},fade:function(a,c,h,p){var g=this;if(g._state!=="loaded"||g._playLock)return g._queue.push({event:"fade",action:function(){g.fade(a,c,h,p)}}),g;a=Math.min(Math.max(0,parseFloat(a)),1),c=Math.min(Math.max(0,parseFloat(c)),1),h=parseFloat(h),g.volume(a,p);for(var _=g._getSoundIds(p),m=0;m<_.length;m++){var v=g._soundById(_[m]);if(v){if(p||g._stopFade(_[m]),g._webAudio&&!v._muted){var S=t.ctx.currentTime,b=S+h/1e3;v._volume=a,v._node.gain.setValueAtTime(a,S),v._node.gain.linearRampToValueAtTime(c,b)}g._startFadeInterval(v,a,c,h,_[m],typeof p>"u")}}return g},_startFadeInterval:function(a,c,h,p,g,_){var m=this,v=c,S=h-c,b=Math.abs(S/.01),A=Math.max(4,b>0?p/b:p),w=Date.now();a._fadeTo=h,a._interval=setInterval(function(){var R=(Date.now()-w)/p;w=Date.now(),v+=S*R,v=Math.round(v*100)/100,S<0?v=Math.max(h,v):v=Math.min(h,v),m._webAudio?a._volume=v:m.volume(v,a._id,!0),_&&(m._volume=v),(h<c&&v<=h||h>c&&v>=h)&&(clearInterval(a._interval),a._interval=null,a._fadeTo=null,m.volume(h,a._id),m._emit("fade",a._id))},A)},_stopFade:function(a){var c=this,h=c._soundById(a);return h&&h._interval&&(c._webAudio&&h._node.gain.cancelScheduledValues(t.ctx.currentTime),clearInterval(h._interval),h._interval=null,c.volume(h._fadeTo,a),h._fadeTo=null,c._emit("fade",a)),c},loop:function(){var a=this,c=arguments,h,p,g;if(c.length===0)return a._loop;if(c.length===1)if(typeof c[0]=="boolean")h=c[0],a._loop=h;else return g=a._soundById(parseInt(c[0],10)),g?g._loop:!1;else c.length===2&&(h=c[0],p=parseInt(c[1],10));for(var _=a._getSoundIds(p),m=0;m<_.length;m++)g=a._soundById(_[m]),g&&(g._loop=h,a._webAudio&&g._node&&g._node.bufferSource&&(g._node.bufferSource.loop=h,h&&(g._node.bufferSource.loopStart=g._start||0,g._node.bufferSource.loopEnd=g._stop,a.playing(_[m])&&(a.pause(_[m],!0),a.play(_[m],!0)))));return a},rate:function(){var a=this,c=arguments,h,p;if(c.length===0)p=a._sounds[0]._id;else if(c.length===1){var g=a._getSoundIds(),_=g.indexOf(c[0]);_>=0?p=parseInt(c[0],10):h=parseFloat(c[0])}else c.length===2&&(h=parseFloat(c[0]),p=parseInt(c[1],10));var m;if(typeof h=="number"){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"rate",action:function(){a.rate.apply(a,c)}}),a;typeof p>"u"&&(a._rate=h),p=a._getSoundIds(p);for(var v=0;v<p.length;v++)if(m=a._soundById(p[v]),m){a.playing(p[v])&&(m._rateSeek=a.seek(p[v]),m._playStart=a._webAudio?t.ctx.currentTime:m._playStart),m._rate=h,a._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.setValueAtTime(h,t.ctx.currentTime):m._node&&(m._node.playbackRate=h);var S=a.seek(p[v]),b=(a._sprite[m._sprite][0]+a._sprite[m._sprite][1])/1e3-S,A=b*1e3/Math.abs(m._rate);(a._endTimers[p[v]]||!m._paused)&&(a._clearTimer(p[v]),a._endTimers[p[v]]=setTimeout(a._ended.bind(a,m),A)),a._emit("rate",m._id)}}else return m=a._soundById(p),m?m._rate:a._rate;return a},seek:function(){var a=this,c=arguments,h,p;if(c.length===0)a._sounds.length&&(p=a._sounds[0]._id);else if(c.length===1){var g=a._getSoundIds(),_=g.indexOf(c[0]);_>=0?p=parseInt(c[0],10):a._sounds.length&&(p=a._sounds[0]._id,h=parseFloat(c[0]))}else c.length===2&&(h=parseFloat(c[0]),p=parseInt(c[1],10));if(typeof p>"u")return 0;if(typeof h=="number"&&(a._state!=="loaded"||a._playLock))return a._queue.push({event:"seek",action:function(){a.seek.apply(a,c)}}),a;var m=a._soundById(p);if(m)if(typeof h=="number"&&h>=0){var v=a.playing(p);v&&a.pause(p,!0),m._seek=h,m._ended=!1,a._clearTimer(p),!a._webAudio&&m._node&&!isNaN(m._node.duration)&&(m._node.currentTime=h);var S=function(){v&&a.play(p,!0),a._emit("seek",p)};if(v&&!a._webAudio){var b=function(){a._playLock?setTimeout(b,0):S()};setTimeout(b,0)}else S()}else if(a._webAudio){var A=a.playing(p)?t.ctx.currentTime-m._playStart:0,w=m._rateSeek?m._rateSeek-m._seek:0;return m._seek+(w+A*Math.abs(m._rate))}else return m._node.currentTime;return a},playing:function(a){var c=this;if(typeof a=="number"){var h=c._soundById(a);return h?!h._paused:!1}for(var p=0;p<c._sounds.length;p++)if(!c._sounds[p]._paused)return!0;return!1},duration:function(a){var c=this,h=c._duration,p=c._soundById(a);return p&&(h=c._sprite[p._sprite][1]/1e3),h},state:function(){return this._state},unload:function(){for(var a=this,c=a._sounds,h=0;h<c.length;h++)c[h]._paused||a.stop(c[h]._id),a._webAudio||(a._clearSound(c[h]._node),c[h]._node.removeEventListener("error",c[h]._errorFn,!1),c[h]._node.removeEventListener(t._canPlayEvent,c[h]._loadFn,!1),c[h]._node.removeEventListener("ended",c[h]._endFn,!1),t._releaseHtml5Audio(c[h]._node)),delete c[h]._node,a._clearTimer(c[h]._id);var p=t._howls.indexOf(a);p>=0&&t._howls.splice(p,1);var g=!0;for(h=0;h<t._howls.length;h++)if(t._howls[h]._src===a._src||a._src.indexOf(t._howls[h]._src)>=0){g=!1;break}return s&&g&&delete s[a._src],t.noAudio=!1,a._state="unloaded",a._sounds=[],a=null,null},on:function(a,c,h,p){var g=this,_=g["_on"+a];return typeof c=="function"&&_.push(p?{id:h,fn:c,once:p}:{id:h,fn:c}),g},off:function(a,c,h){var p=this,g=p["_on"+a],_=0;if(typeof c=="number"&&(h=c,c=null),c||h)for(_=0;_<g.length;_++){var m=h===g[_].id;if(c===g[_].fn&&m||!c&&m){g.splice(_,1);break}}else if(a)p["_on"+a]=[];else{var v=Object.keys(p);for(_=0;_<v.length;_++)v[_].indexOf("_on")===0&&Array.isArray(p[v[_]])&&(p[v[_]]=[])}return p},once:function(a,c,h){var p=this;return p.on(a,c,h,1),p},_emit:function(a,c,h){for(var p=this,g=p["_on"+a],_=g.length-1;_>=0;_--)(!g[_].id||g[_].id===c||a==="load")&&(setTimeout((function(m){m.call(this,c,h)}).bind(p,g[_].fn),0),g[_].once&&p.off(a,g[_].fn,g[_].id));return p._loadQueue(a),p},_loadQueue:function(a){var c=this;if(c._queue.length>0){var h=c._queue[0];h.event===a&&(c._queue.shift(),c._loadQueue()),a||h.action()}return c},_ended:function(a){var c=this,h=a._sprite;if(!c._webAudio&&a._node&&!a._node.paused&&!a._node.ended&&a._node.currentTime<a._stop)return setTimeout(c._ended.bind(c,a),100),c;var p=!!(a._loop||c._sprite[h][2]);if(c._emit("end",a._id),!c._webAudio&&p&&c.stop(a._id,!0).play(a._id),c._webAudio&&p){c._emit("play",a._id),a._seek=a._start||0,a._rateSeek=0,a._playStart=t.ctx.currentTime;var g=(a._stop-a._start)*1e3/Math.abs(a._rate);c._endTimers[a._id]=setTimeout(c._ended.bind(c,a),g)}return c._webAudio&&!p&&(a._paused=!0,a._ended=!0,a._seek=a._start||0,a._rateSeek=0,c._clearTimer(a._id),c._cleanBuffer(a._node),t._autoSuspend()),!c._webAudio&&!p&&c.stop(a._id,!0),c},_clearTimer:function(a){var c=this;if(c._endTimers[a]){if(typeof c._endTimers[a]!="function")clearTimeout(c._endTimers[a]);else{var h=c._soundById(a);h&&h._node&&h._node.removeEventListener("ended",c._endTimers[a],!1)}delete c._endTimers[a]}return c},_soundById:function(a){for(var c=this,h=0;h<c._sounds.length;h++)if(a===c._sounds[h]._id)return c._sounds[h];return null},_inactiveSound:function(){var a=this;a._drain();for(var c=0;c<a._sounds.length;c++)if(a._sounds[c]._ended)return a._sounds[c].reset();return new r(a)},_drain:function(){var a=this,c=a._pool,h=0,p=0;if(!(a._sounds.length<c)){for(p=0;p<a._sounds.length;p++)a._sounds[p]._ended&&h++;for(p=a._sounds.length-1;p>=0;p--){if(h<=c)return;a._sounds[p]._ended&&(a._webAudio&&a._sounds[p]._node&&a._sounds[p]._node.disconnect(0),a._sounds.splice(p,1),h--)}}},_getSoundIds:function(a){var c=this;if(typeof a>"u"){for(var h=[],p=0;p<c._sounds.length;p++)h.push(c._sounds[p]._id);return h}else return[a]},_refreshBuffer:function(a){var c=this;return a._node.bufferSource=t.ctx.createBufferSource(),a._node.bufferSource.buffer=s[c._src],a._panner?a._node.bufferSource.connect(a._panner):a._node.bufferSource.connect(a._node),a._node.bufferSource.loop=a._loop,a._loop&&(a._node.bufferSource.loopStart=a._start||0,a._node.bufferSource.loopEnd=a._stop||0),a._node.bufferSource.playbackRate.setValueAtTime(a._rate,t.ctx.currentTime),c},_cleanBuffer:function(a){var c=this,h=t._navigator&&t._navigator.vendor.indexOf("Apple")>=0;if(!a.bufferSource)return c;if(t._scratchBuffer&&a.bufferSource&&(a.bufferSource.onended=null,a.bufferSource.disconnect(0),h))try{a.bufferSource.buffer=t._scratchBuffer}catch{}return a.bufferSource=null,c},_clearSound:function(a){var c=/MSIE |Trident\//.test(t._navigator&&t._navigator.userAgent);c||(a.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")}};var r=function(a){this._parent=a,this.init()};r.prototype={init:function(){var a=this,c=a._parent;return a._muted=c._muted,a._loop=c._loop,a._volume=c._volume,a._rate=c._rate,a._seek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++t._counter,c._sounds.push(a),a.create(),a},create:function(){var a=this,c=a._parent,h=t._muted||a._muted||a._parent._muted?0:a._volume;return c._webAudio?(a._node=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),a._node.gain.setValueAtTime(h,t.ctx.currentTime),a._node.paused=!0,a._node.connect(t.masterGain)):t.noAudio||(a._node=t._obtainHtml5Audio(),a._errorFn=a._errorListener.bind(a),a._node.addEventListener("error",a._errorFn,!1),a._loadFn=a._loadListener.bind(a),a._node.addEventListener(t._canPlayEvent,a._loadFn,!1),a._endFn=a._endListener.bind(a),a._node.addEventListener("ended",a._endFn,!1),a._node.src=c._src,a._node.preload=c._preload===!0?"auto":c._preload,a._node.volume=h*t.volume(),a._node.load()),a},reset:function(){var a=this,c=a._parent;return a._muted=c._muted,a._loop=c._loop,a._volume=c._volume,a._rate=c._rate,a._seek=0,a._rateSeek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++t._counter,a},_errorListener:function(){var a=this;a._parent._emit("loaderror",a._id,a._node.error?a._node.error.code:0),a._node.removeEventListener("error",a._errorFn,!1)},_loadListener:function(){var a=this,c=a._parent;c._duration=Math.ceil(a._node.duration*10)/10,Object.keys(c._sprite).length===0&&(c._sprite={__default:[0,c._duration*1e3]}),c._state!=="loaded"&&(c._state="loaded",c._emit("load"),c._loadQueue()),a._node.removeEventListener(t._canPlayEvent,a._loadFn,!1)},_endListener:function(){var a=this,c=a._parent;c._duration===1/0&&(c._duration=Math.ceil(a._node.duration*10)/10,c._sprite.__default[1]===1/0&&(c._sprite.__default[1]=c._duration*1e3),c._ended(a)),a._node.removeEventListener("ended",a._endFn,!1)}};var s={},o=function(a){var c=a._src;if(s[c]){a._duration=s[c].duration,f(a);return}if(/^data:[^;]+;base64,/.test(c)){for(var h=atob(c.split(",")[1]),p=new Uint8Array(h.length),g=0;g<h.length;++g)p[g]=h.charCodeAt(g);u(p.buffer,a)}else{var _=new XMLHttpRequest;_.open(a._xhr.method,c,!0),_.withCredentials=a._xhr.withCredentials,_.responseType="arraybuffer",a._xhr.headers&&Object.keys(a._xhr.headers).forEach(function(m){_.setRequestHeader(m,a._xhr.headers[m])}),_.onload=function(){var m=(_.status+"")[0];if(m!=="0"&&m!=="2"&&m!=="3"){a._emit("loaderror",null,"Failed loading audio file with status: "+_.status+".");return}u(_.response,a)},_.onerror=function(){a._webAudio&&(a._html5=!0,a._webAudio=!1,a._sounds=[],delete s[c],a.load())},l(_)}},l=function(a){try{a.send()}catch{a.onerror()}},u=function(a,c){var h=function(){c._emit("loaderror",null,"Decoding audio data failed.")},p=function(g){g&&c._sounds.length>0?(s[c._src]=g,f(c,g)):h()};typeof Promise<"u"&&t.ctx.decodeAudioData.length===1?t.ctx.decodeAudioData(a).then(p).catch(h):t.ctx.decodeAudioData(a,p,h)},f=function(a,c){c&&!a._duration&&(a._duration=c.duration),Object.keys(a._sprite).length===0&&(a._sprite={__default:[0,a._duration*1e3]}),a._state!=="loaded"&&(a._state="loaded",a._emit("load"),a._loadQueue())},d=function(){if(t.usingWebAudio){try{typeof AudioContext<"u"?t.ctx=new AudioContext:typeof webkitAudioContext<"u"?t.ctx=new webkitAudioContext:t.usingWebAudio=!1}catch{t.usingWebAudio=!1}t.ctx||(t.usingWebAudio=!1);var a=/iP(hone|od|ad)/.test(t._navigator&&t._navigator.platform),c=t._navigator&&t._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),h=c?parseInt(c[1],10):null;if(a&&h&&h<9){var p=/safari/.test(t._navigator&&t._navigator.userAgent.toLowerCase());t._navigator&&!p&&(t.usingWebAudio=!1)}t.usingWebAudio&&(t.masterGain=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),t.masterGain.gain.setValueAtTime(t._muted?0:t._volume,t.ctx.currentTime),t.masterGain.connect(t.ctx.destination)),t._setup()}};n.Howler=t,n.Howl=i,typeof ns<"u"?(ns.HowlerGlobal=e,ns.Howler=t,ns.Howl=i,ns.Sound=r):typeof window<"u"&&(window.HowlerGlobal=e,window.Howler=t,window.Howl=i,window.Sound=r)})();(function(){HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(t){var i=this;if(!i.ctx||!i.ctx.listener)return i;for(var r=i._howls.length-1;r>=0;r--)i._howls[r].stereo(t);return i},HowlerGlobal.prototype.pos=function(t,i,r){var s=this;if(!s.ctx||!s.ctx.listener)return s;if(i=typeof i!="number"?s._pos[1]:i,r=typeof r!="number"?s._pos[2]:r,typeof t=="number")s._pos=[t,i,r],typeof s.ctx.listener.positionX<"u"?(s.ctx.listener.positionX.setTargetAtTime(s._pos[0],Howler.ctx.currentTime,.1),s.ctx.listener.positionY.setTargetAtTime(s._pos[1],Howler.ctx.currentTime,.1),s.ctx.listener.positionZ.setTargetAtTime(s._pos[2],Howler.ctx.currentTime,.1)):s.ctx.listener.setPosition(s._pos[0],s._pos[1],s._pos[2]);else return s._pos;return s},HowlerGlobal.prototype.orientation=function(t,i,r,s,o,l){var u=this;if(!u.ctx||!u.ctx.listener)return u;var f=u._orientation;if(i=typeof i!="number"?f[1]:i,r=typeof r!="number"?f[2]:r,s=typeof s!="number"?f[3]:s,o=typeof o!="number"?f[4]:o,l=typeof l!="number"?f[5]:l,typeof t=="number")u._orientation=[t,i,r,s,o,l],typeof u.ctx.listener.forwardX<"u"?(u.ctx.listener.forwardX.setTargetAtTime(t,Howler.ctx.currentTime,.1),u.ctx.listener.forwardY.setTargetAtTime(i,Howler.ctx.currentTime,.1),u.ctx.listener.forwardZ.setTargetAtTime(r,Howler.ctx.currentTime,.1),u.ctx.listener.upX.setTargetAtTime(s,Howler.ctx.currentTime,.1),u.ctx.listener.upY.setTargetAtTime(o,Howler.ctx.currentTime,.1),u.ctx.listener.upZ.setTargetAtTime(l,Howler.ctx.currentTime,.1)):u.ctx.listener.setOrientation(t,i,r,s,o,l);else return f;return u},Howl.prototype.init=(function(t){return function(i){var r=this;return r._orientation=i.orientation||[1,0,0],r._stereo=i.stereo||null,r._pos=i.pos||null,r._pannerAttr={coneInnerAngle:typeof i.coneInnerAngle<"u"?i.coneInnerAngle:360,coneOuterAngle:typeof i.coneOuterAngle<"u"?i.coneOuterAngle:360,coneOuterGain:typeof i.coneOuterGain<"u"?i.coneOuterGain:0,distanceModel:typeof i.distanceModel<"u"?i.distanceModel:"inverse",maxDistance:typeof i.maxDistance<"u"?i.maxDistance:1e4,panningModel:typeof i.panningModel<"u"?i.panningModel:"HRTF",refDistance:typeof i.refDistance<"u"?i.refDistance:1,rolloffFactor:typeof i.rolloffFactor<"u"?i.rolloffFactor:1},r._onstereo=i.onstereo?[{fn:i.onstereo}]:[],r._onpos=i.onpos?[{fn:i.onpos}]:[],r._onorientation=i.onorientation?[{fn:i.onorientation}]:[],t.call(this,i)}})(Howl.prototype.init),Howl.prototype.stereo=function(t,i){var r=this;if(!r._webAudio)return r;if(r._state!=="loaded")return r._queue.push({event:"stereo",action:function(){r.stereo(t,i)}}),r;var s=typeof Howler.ctx.createStereoPanner>"u"?"spatial":"stereo";if(typeof i>"u")if(typeof t=="number")r._stereo=t,r._pos=[t,0,0];else return r._stereo;for(var o=r._getSoundIds(i),l=0;l<o.length;l++){var u=r._soundById(o[l]);if(u)if(typeof t=="number")u._stereo=t,u._pos=[t,0,0],u._node&&(u._pannerAttr.panningModel="equalpower",(!u._panner||!u._panner.pan)&&e(u,s),s==="spatial"?typeof u._panner.positionX<"u"?(u._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),u._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),u._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):u._panner.setPosition(t,0,0):u._panner.pan.setValueAtTime(t,Howler.ctx.currentTime)),r._emit("stereo",u._id);else return u._stereo}return r},Howl.prototype.pos=function(t,i,r,s){var o=this;if(!o._webAudio)return o;if(o._state!=="loaded")return o._queue.push({event:"pos",action:function(){o.pos(t,i,r,s)}}),o;if(i=typeof i!="number"?0:i,r=typeof r!="number"?-.5:r,typeof s>"u")if(typeof t=="number")o._pos=[t,i,r];else return o._pos;for(var l=o._getSoundIds(s),u=0;u<l.length;u++){var f=o._soundById(l[u]);if(f)if(typeof t=="number")f._pos=[t,i,r],f._node&&((!f._panner||f._panner.pan)&&e(f,"spatial"),typeof f._panner.positionX<"u"?(f._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),f._panner.positionY.setValueAtTime(i,Howler.ctx.currentTime),f._panner.positionZ.setValueAtTime(r,Howler.ctx.currentTime)):f._panner.setPosition(t,i,r)),o._emit("pos",f._id);else return f._pos}return o},Howl.prototype.orientation=function(t,i,r,s){var o=this;if(!o._webAudio)return o;if(o._state!=="loaded")return o._queue.push({event:"orientation",action:function(){o.orientation(t,i,r,s)}}),o;if(i=typeof i!="number"?o._orientation[1]:i,r=typeof r!="number"?o._orientation[2]:r,typeof s>"u")if(typeof t=="number")o._orientation=[t,i,r];else return o._orientation;for(var l=o._getSoundIds(s),u=0;u<l.length;u++){var f=o._soundById(l[u]);if(f)if(typeof t=="number")f._orientation=[t,i,r],f._node&&(f._panner||(f._pos||(f._pos=o._pos||[0,0,-.5]),e(f,"spatial")),typeof f._panner.orientationX<"u"?(f._panner.orientationX.setValueAtTime(t,Howler.ctx.currentTime),f._panner.orientationY.setValueAtTime(i,Howler.ctx.currentTime),f._panner.orientationZ.setValueAtTime(r,Howler.ctx.currentTime)):f._panner.setOrientation(t,i,r)),o._emit("orientation",f._id);else return f._orientation}return o},Howl.prototype.pannerAttr=function(){var t=this,i=arguments,r,s,o;if(!t._webAudio)return t;if(i.length===0)return t._pannerAttr;if(i.length===1)if(typeof i[0]=="object")r=i[0],typeof s>"u"&&(r.pannerAttr||(r.pannerAttr={coneInnerAngle:r.coneInnerAngle,coneOuterAngle:r.coneOuterAngle,coneOuterGain:r.coneOuterGain,distanceModel:r.distanceModel,maxDistance:r.maxDistance,refDistance:r.refDistance,rolloffFactor:r.rolloffFactor,panningModel:r.panningModel}),t._pannerAttr={coneInnerAngle:typeof r.pannerAttr.coneInnerAngle<"u"?r.pannerAttr.coneInnerAngle:t._coneInnerAngle,coneOuterAngle:typeof r.pannerAttr.coneOuterAngle<"u"?r.pannerAttr.coneOuterAngle:t._coneOuterAngle,coneOuterGain:typeof r.pannerAttr.coneOuterGain<"u"?r.pannerAttr.coneOuterGain:t._coneOuterGain,distanceModel:typeof r.pannerAttr.distanceModel<"u"?r.pannerAttr.distanceModel:t._distanceModel,maxDistance:typeof r.pannerAttr.maxDistance<"u"?r.pannerAttr.maxDistance:t._maxDistance,refDistance:typeof r.pannerAttr.refDistance<"u"?r.pannerAttr.refDistance:t._refDistance,rolloffFactor:typeof r.pannerAttr.rolloffFactor<"u"?r.pannerAttr.rolloffFactor:t._rolloffFactor,panningModel:typeof r.pannerAttr.panningModel<"u"?r.pannerAttr.panningModel:t._panningModel});else return o=t._soundById(parseInt(i[0],10)),o?o._pannerAttr:t._pannerAttr;else i.length===2&&(r=i[0],s=parseInt(i[1],10));for(var l=t._getSoundIds(s),u=0;u<l.length;u++)if(o=t._soundById(l[u]),o){var f=o._pannerAttr;f={coneInnerAngle:typeof r.coneInnerAngle<"u"?r.coneInnerAngle:f.coneInnerAngle,coneOuterAngle:typeof r.coneOuterAngle<"u"?r.coneOuterAngle:f.coneOuterAngle,coneOuterGain:typeof r.coneOuterGain<"u"?r.coneOuterGain:f.coneOuterGain,distanceModel:typeof r.distanceModel<"u"?r.distanceModel:f.distanceModel,maxDistance:typeof r.maxDistance<"u"?r.maxDistance:f.maxDistance,refDistance:typeof r.refDistance<"u"?r.refDistance:f.refDistance,rolloffFactor:typeof r.rolloffFactor<"u"?r.rolloffFactor:f.rolloffFactor,panningModel:typeof r.panningModel<"u"?r.panningModel:f.panningModel};var d=o._panner;d||(o._pos||(o._pos=t._pos||[0,0,-.5]),e(o,"spatial"),d=o._panner),d.coneInnerAngle=f.coneInnerAngle,d.coneOuterAngle=f.coneOuterAngle,d.coneOuterGain=f.coneOuterGain,d.distanceModel=f.distanceModel,d.maxDistance=f.maxDistance,d.refDistance=f.refDistance,d.rolloffFactor=f.rolloffFactor,d.panningModel=f.panningModel}return t},Sound.prototype.init=(function(t){return function(){var i=this,r=i._parent;i._orientation=r._orientation,i._stereo=r._stereo,i._pos=r._pos,i._pannerAttr=r._pannerAttr,t.call(this),i._stereo?r.stereo(i._stereo):i._pos&&r.pos(i._pos[0],i._pos[1],i._pos[2],i._id)}})(Sound.prototype.init),Sound.prototype.reset=(function(t){return function(){var i=this,r=i._parent;return i._orientation=r._orientation,i._stereo=r._stereo,i._pos=r._pos,i._pannerAttr=r._pannerAttr,i._stereo?r.stereo(i._stereo):i._pos?r.pos(i._pos[0],i._pos[1],i._pos[2],i._id):i._panner&&(i._panner.disconnect(0),i._panner=void 0,r._refreshBuffer(i)),t.call(this)}})(Sound.prototype.reset);var e=function(t,i){i=i||"spatial",i==="spatial"?(t._panner=Howler.ctx.createPanner(),t._panner.coneInnerAngle=t._pannerAttr.coneInnerAngle,t._panner.coneOuterAngle=t._pannerAttr.coneOuterAngle,t._panner.coneOuterGain=t._pannerAttr.coneOuterGain,t._panner.distanceModel=t._pannerAttr.distanceModel,t._panner.maxDistance=t._pannerAttr.maxDistance,t._panner.refDistance=t._pannerAttr.refDistance,t._panner.rolloffFactor=t._pannerAttr.rolloffFactor,t._panner.panningModel=t._pannerAttr.panningModel,typeof t._panner.positionX<"u"?(t._panner.positionX.setValueAtTime(t._pos[0],Howler.ctx.currentTime),t._panner.positionY.setValueAtTime(t._pos[1],Howler.ctx.currentTime),t._panner.positionZ.setValueAtTime(t._pos[2],Howler.ctx.currentTime)):t._panner.setPosition(t._pos[0],t._pos[1],t._pos[2]),typeof t._panner.orientationX<"u"?(t._panner.orientationX.setValueAtTime(t._orientation[0],Howler.ctx.currentTime),t._panner.orientationY.setValueAtTime(t._orientation[1],Howler.ctx.currentTime),t._panner.orientationZ.setValueAtTime(t._orientation[2],Howler.ctx.currentTime)):t._panner.setOrientation(t._orientation[0],t._orientation[1],t._orientation[2])):(t._panner=Howler.ctx.createStereoPanner(),t._panner.pan.setValueAtTime(t._stereo,Howler.ctx.currentTime)),t._panner.connect(t._node),t._paused||t._parent.pause(t._id,!0).play(t._id,!0)}})()})(ka)),ka}var yi=rw();const sw={at:[0,210],volume:.16},ow={at:[310,300],volume:.34},aw={at:[710,390],volume:.34},cw={at:[1200,390],volume:.34},lw={at:[1690,390],volume:.34},uw={at:[2180,320],volume:.31},fw={at:[2600,320],volume:.31},hw={at:[3020,320],volume:.31},dw={at:[3440,1900],volume:.49},pw={at:[5440,620],volume:.51},mw={at:[6160,620],volume:.43},_w={at:[6880,620],volume:.32},gw={at:[7600,620],volume:.28},vw={at:[8320,620],volume:.24},xw={at:[22420,6e3],volume:.13},yw={at:[28520,2150],volume:.36},Sw={at:[30770,2400],volume:.24},Fd={tick:sw,select:ow,pause:aw,resume:cw,health:lw,step1:uw,step2:fw,step3:hw,heart:dw,wound:pw,deflect:mw,splatter:_w,stone:gw,confirm:vw,"pulsar-charge":{at:[9040,375],volume:.32},"pulsar-fire":{at:[9515,720],volume:.68},"pulsar-vent":{at:[10335,345],volume:.2},"unfinished-alert":{at:[10780,1420],volume:.33},"unfinished-attack":{at:[12300,480],volume:.49},"unfinished-hurt":{at:[12880,320],volume:.36},"unfinished-death":{at:[13300,1260],volume:.5},"penitent-alert":{at:[14660,1420],volume:.33},"penitent-attack":{at:[16180,480],volume:.49},"penitent-hurt":{at:[16760,320],volume:.36},"penitent-death":{at:[17180,1260],volume:.5},"custodian-alert":{at:[18540,1420],volume:.33},"custodian-attack":{at:[20060,480],volume:.49},"custodian-hurt":{at:[20640,320],volume:.36},"custodian-death":{at:[21060,1260],volume:.5},murmur:xw,gate:yw,portal:Sw,"joined-alert":{at:[0,1420],volume:.62},"joined-attack":{at:[1420,480],volume:.62},"joined-hurt":{at:[1900,320],volume:.62},"joined-death":{at:[2220,1260],volume:.62}},bw=""+new URL("joined-WvgNqFT3.mp3",import.meta.url).href,Mw=""+new URL("vents-CwIbK_SO.mp3",import.meta.url).href,Ew=""+new URL("effects-Cc-E5Yb2.mp3",import.meta.url).href,zd=""+new URL("causeway-CoYlVfTF.mp3",import.meta.url).href,ww=""+new URL("custodian-iQxuDhHH.mp3",import.meta.url).href,Aw=""+new URL("mercy-z8G0GVT-.mp3",import.meta.url).href,Tw=""+new URL("lost-QGtZiejh.mp3",import.meta.url).href,kd=""+new URL("prologue-COHQuXZB.mp3",import.meta.url).href,Vf={prologue:kd,causeway:zd,custodian:ww,mercy:Aw,lost:Tw},Bd=Object.fromEntries(Object.entries(Fd).map(([n,e])=>[n,e.at])),Rw=new yi.Howl({src:[Ew],sprite:Bd}),Cw=new yi.Howl({src:[bw],sprite:Bd}),Ar=new yi.Howl({src:[Mw],loop:!0,volume:.29}),en=document.body.appendChild(new Audio);en.preload="auto";en.src=zd;en.volume=.78;let Ll=!1,$c=!1;async function Dl(){try{await en.play(),$c=!1}catch(n){n instanceof DOMException&&n.name==="NotAllowedError"&&($c=!0)}}function Vd(){yi.Howler.ctx?.state==="suspended"&&yi.Howler.ctx.resume(),$c&&!Ll&&Dl()}document.addEventListener("pointerup",Vd);document.addEventListener("keydown",Vd);let is=!1;function Pw(){return is=!is,en.muted=is,yi.Howler.mute(is),is}const Gf=[.95,1.05,.99,1.08,.92,1.01],Hf=new Map;function Xi(n,e=0){const t=n.startsWith("joined-")?Cw:Rw,i=t.play(n),r=Hf.get(n)??0;Hf.set(n,(r+1)%Gf.length);const s=/^(unfinished|penitent|custodian|joined)-/.test(n);if(s||n.startsWith("pulsar")||n.startsWith("step")){const o=Gf[r];if(t.rate(s?1+(o-1)*2:o,i),n.endsWith("-attack")&&r%2===1){const l=t.play(n);t.rate(.68,l),t.volume(.13,l),yi.Howler.usingWebAudio&&t.stereo(e*.5,l)}}t.volume(Fd[n].volume*.8,i),yi.Howler.usingWebAudio&&t.stereo(e*.75,i)}function Nr(n){Ll=!1,en.getAttribute("src")!==Vf[n]?en.src=Vf[n]:en.currentTime=0,en.loop=n==="causeway"||n==="custodian",en.loop||n==="prologue"?Ar.playing()||Ar.play():Ar.stop(),Dl()}function Ul(n){Ll=n,n?(en.pause(),Ar.pause()):(Dl(),(en.loop||en.getAttribute("src")===kd)&&!Ar.playing()&&Ar.play())}const Ts=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,ce=n=>document.getElementById(n);class Iw{keys=new Set;stick={x:0,y:0};yaw=0;pitch=0;fire=!1;use=!1;drag;stickId;fireId;world=ce("world");pad=ce("stick");nub=this.pad.querySelector("span");constructor(e){document.body.classList.toggle("touch",Ts),window.addEventListener("keydown",i=>{e()&&(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(i.code)&&i.preventDefault(),i.code==="KeyE"&&!i.repeat&&(this.use=!0),this.keys.add(i.code))}),window.addEventListener("keyup",i=>this.keys.delete(i.code)),this.world.onpointerdown=i=>{!e()||i.button!==0||(i.pointerType==="mouse"&&(this.fire=!0,this.lock()),document.pointerLockElement||(this.beginDrag(i),this.world.setPointerCapture(i.pointerId)))},this.world.onpointermove=ce("fire").onpointermove=i=>{!e()||document.pointerLockElement||!this.drag||i.pointerId!==this.drag.id||(this.yaw+=(i.clientX-this.drag.x)*2.5/innerHeight,this.pitch-=(i.clientY-this.drag.y)*1.65/innerHeight,this.beginDrag(i))},document.addEventListener("mousemove",i=>{!e()||!document.pointerLockElement||(this.yaw+=i.movementX*.0024,this.pitch-=i.movementY*.0024)}),this.pad.onpointerdown=i=>{this.stickId=i.pointerId,this.pad.setPointerCapture(i.pointerId),this.joystick(i)},this.pad.onpointermove=i=>this.joystick(i),ce("fire").onpointerdown=i=>{this.fire=!0,this.fireId=i.pointerId,this.beginDrag(i),ce("fire").setPointerCapture(i.pointerId)},ce("use").onclick=()=>{this.use=!0};const t=i=>{i.pointerId===this.stickId&&this.center(),i.pointerId===this.drag?.id&&(this.drag=void 0),(i.pointerType==="mouse"||i.pointerId===this.fireId)&&(this.fire=!1)};window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t)}lock(){!Ts&&!document.pointerLockElement&&this.world.requestPointerLock?.()?.catch(()=>{})}beginDrag(e){this.drag={id:e.pointerId,x:e.clientX,y:e.clientY}}joystick(e){if(this.stickId!==e.pointerId)return;const t=this.pad.getBoundingClientRect(),i=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2,s=t.width*.32,o=Math.max(s,Math.hypot(i,r));this.stick={x:i/o,y:r/o},this.nub.style.transform=`translate(${s*this.stick.x}px, ${s*this.stick.y}px)`}center(){this.stickId=void 0,this.stick={x:0,y:0},this.nub.style.transform=""}reset(){this.keys.clear(),this.center(),this.drag=this.fireId=void 0,this.fire=this.use=!1,this.yaw=this.pitch=0}read(e){const t=r=>Number(this.keys.has(r)),i={forward:t("KeyW")-t("KeyS")-this.stick.y,right:t("KeyD")-t("KeyA")+this.stick.x,yaw:this.yaw+(t("ArrowRight")-t("ArrowLeft"))*e*1.7,pitch:this.pitch+(t("ArrowUp")-t("ArrowDown"))*e,fire:this.fire||this.keys.has("Space"),use:this.use};return this.yaw=this.pitch=0,this.use=!1,i}}function Gd(n,e,t,i){n.style.backgroundPosition=`${100*(e%t)/(t-1)}% ${100*Math.floor(e/t)/(i-1)}%`}function ci(n,e){n.textContent!==e&&(n.textContent=e)}function Hd(n){const{health:e,flash:t,damage:i,player:r}=n;Lw(n),ce("flash").style.opacity=String(t+n.power*.33),ce("injury").style.opacity=String(i),ci(ce("ward"),n.ward?"✦ "+n.ward:""),ce("loot").hidden=!n.loot,ci(ce("loot"),n.loot),ce("reticle").classList.toggle("hit",n.hit>0),ce("reticle").classList.toggle("target",!!n.target),ci(ce("objective"),n.objective),ce("reticle").style.setProperty("--charge",n.power*360+"deg");const s=n.boss,o=n.phase==="boss"&&s.attack>0;ce("attack").hidden=!o,o&&ci(ce("attack"),s.pattern==="rupture"?"Leave the circle":s.pattern==="fan"?"Dodge the fan":"Sidestep"),ci(ce("subtitles"),n.message),ce("boss").hidden=n.phase!=="boss";const l=ce("boss").querySelector("meter");l.max=n.boss.maxHealth,l.value=n.boss.health,ce("health").querySelector("meter").value=e,ci(ce("health").querySelector("strong"),String(e)),Gd(ce("face"),e?i>.3?3:e<25?6:e<50?5:e<75?4:0:7,4,2),ce("use").hidden=!n.action,ci(ce("use"),(Ts?"":"[E]  ")+n.action);const u=n.enemies.filter(h=>h.health>0);let f=!1,d=!1;const a=Math.atan(innerWidth/innerHeight*.61);for(const h of u){const p=Math.atan2(h.pos.x-r.x,h.pos.y-r.y)-n.yaw,g=Math.atan2(Math.sin(p),Math.cos(p));g<-a&&(f=!0),g>a&&(d=!0)}ce("threatLeft").hidden=!f,ce("threatRight").hidden=!d;const c=ce("marker");if(c.hidden=n.destination===null||n.canUse,n.destination!==null){const h=n.destination-r.y,p=Math.atan2(n.destinationX-r.x,h)-n.yaw,g=Math.atan2(Math.sin(p),Math.cos(p)),_=Math.tan(Math.min(Math.abs(g),1.48))*Math.sign(g)*innerHeight*.8,m=innerWidth*.42;c.style.left=innerWidth*.5+Math.min(m,Math.max(-m,_))+"px";const v=Math.ceil(Math.hypot(r.x-n.destinationX,h));ci(c.querySelector("span"),`${_<-m?"‹ ":""}${v} m${_>m?" ›":""}`)}}const Wf=Array.from({length:14},()=>ce("coil").appendChild(document.createElement("i")));function Lw(n){const{time:e,flash:t,power:i,bob:r}=n,s=ce("weapon"),o=n.weaponFrame;Gd(s,o,3,3);const l=Math.min(innerWidth*.6,innerHeight*.83),u=Math.sin(e*2.2)*.012+Math.sin(e*1.1)*.005,f=l*(.255+(u+r*.36)*(1-i)+t*.049),d=f,a=f*.6,c=o===4?.197:.15,h=o===4?.235:.159;s.style.width=l+"px",s.style.filter="brightness("+(1+i*.28+t*.45)+")",s.style.transform=`translate(${d-l*c}px,${a-l*h}px)`;const p=ce("beam");p.style.opacity=String(Math.max(0,t*1.5-.5)),p.style.width=Math.hypot(d,a)+"px",p.style.transform="rotate("+Math.atan(.6)+"rad)";const g=ce("coil");g.style.opacity=String(.68+i*.62+t),Wf.forEach((_,m)=>{const v=(e*(.48+m%3*.08)+m/Wf.length)%1,S=e*4+v*10+m*2.4,b=.105+.035*i+.08*t,A=.29*(1-v),w=b*Math.sin(S),R=A-w*.52+b*.32*Math.cos(S),y=A*.6+w*.86;_.style.transform=`translate(${R*l}px,${y*l}px) scale(${Math.sin(v*Math.PI)*(1+i)})`,_.style.opacity=Math.cos(S)<0?"0.15":"1"})}const Dw=""+new URL("abattoir-CN1dAdqB.webp",import.meta.url).href,Uw=""+new URL("airlock-thikxpG6.webp",import.meta.url).href,Nw=""+new URL("custodian-DEf3_bVe.webp",import.meta.url).href,Ow=""+new URL("effects-vDZ7pD18.webp",import.meta.url).href,Fw=""+new URL("gore-DX3mNhyM.webp",import.meta.url).href,zw=""+new URL("grate-DzDWzM2h.webp",import.meta.url).href,kw=""+new URL("incubator-Bsi2uvUw.webp",import.meta.url).href,Bw=""+new URL("joined-D_Vev0th.webp",import.meta.url).href,Vw=""+new URL("penitent-D4Ne5G_Z.webp",import.meta.url).href,Gw=""+new URL("plating-BOwREQox.webp",import.meta.url).href,Hw=""+new URL("props-D_4JCoSa.webp",import.meta.url).href,Ww=""+new URL("unfinished-Bu8zoAYu.webp",import.meta.url).href,Xw=""+new URL("viscera-DE2FwpFI.webp",import.meta.url).href;function Wd(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},l=n[0].morphTargetsRelative,u=new Mt;let f=0;for(let d=0;d<n.length;++d){const a=n[d];let c=0;if(t!==(a.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in a.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(a.attributes[h]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==a.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in a.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(a.morphAttributes[h])}if(e){let h;if(t)h=a.index.count;else if(a.attributes.position!==void 0)h=a.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;u.addGroup(f,h,d),f+=h}}if(t){let d=0;const a=[];for(let c=0;c<n.length;++c){const h=n[c].index;for(let p=0;p<h.count;++p)a.push(h.getX(p)+d);d+=n[c].attributes.position.count}u.setIndex(a)}for(const d in s){const a=Xf(s[d]);if(!a)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;u.setAttribute(d,a)}for(const d in o){const a=o[d][0].length;if(a===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[d]=[];for(let c=0;c<a;++c){const h=[];for(let g=0;g<o[d].length;++g)h.push(o[d][g][c]);const p=Xf(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;u.morphAttributes[d].push(p)}}return u}function Xf(n){let e,t,i,r=-1,s=0;for(let f=0;f<n.length;++f){const d=n[f];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}const o=new e(s),l=new qt(o,t,i);let u=0;for(let f=0;f<n.length;++f){const d=n[f];if(d.isInterleavedBufferAttribute){const a=u/t;for(let c=0,h=d.count;c<h;c++)for(let p=0;p<t;p++){const g=d.getComponent(c,p);l.setComponent(c+a,p,g)}}else o.set(d.array,u);u+=d.count*t}return r!==void 0&&(l.gpuType=r),l}const $w=[[.43,0],[.44,.083],[.475,.091],[.51,.115],[.535,.15],[.58,.18],[.65,.189],[.72,.166],[.77,.1],[.79,0]],$f={0:[[.02,0],[.02,.14],[.06,.136],[.09,.066],[.17,.048],[.45,.049],[.49,.087],[.56,.09],[.6,.17],[.74,.17],[.81,.14],[.86,.12],[.91,.05],[.96,0]],2:[[.07,0],[.07,.29],[.1,.3],[.32,.28],[.34,.3],[.37,.29],[.64,.28],[.67,.3],[.69,.28],[.84,.28],[.87,.3],[.9,.29],[.91,0]],4:[[.025,0],[.025,.23],[.08,.24],[.16,.209],[.2,.24],[.24,.218],[.26,.203],[.75,.203],[.77,.25],[.81,.24],[.87,.178],[.935,.09],[.958,.06],[.96,0]],9:[[.14,0],[.15,.26],[.24,.3],[.41,.24],[.54,.253],[.65,.238],[.72,.19],[.77,.122],[.789,0]],11:[[.01,0],[.01,.035],[.16,.035],[.18,.05],[.2,.035],[.425,.035],...$w,[.79,.033],[.955,0]],14:[[.03,0],[.05,.21],[.13,.32],[.26,.32],[.32,.27],[.61,.27],[.67,.32],[.79,.32],[.87,.26],[.905,0]]};function Zw(n,e){const t=new hl(e.map(([s,o])=>new te(o,s)),24),{position:i,uv:r}=t.attributes;for(let s=0;s<i.count;s++){const o=i.getX(s),l=i.getY(s),u=i.getZ(s);let f=.5+o,d=l;if(n===11&&l>.425&&l<.8||n===9){const a=1-Pt.smoothstep(l,n===11?.47:.23,n===11?.59:.51);i.setZ(s,u*1.08+a*(n===11?.105:.12));const c=Pt.smoothstep(-u,0,.09);f=Pt.lerp(f,.405+o*.35,c),d=Pt.lerp(d,.66+(l-.6)*.23,c)}r.setXY(s,f,d)}return t.computeVertexNormals(),t}function qw(n){const[e,t,i,r]=n===12?[.87,.52,.36,.05]:n===6?[.86,.41,.51,.04]:[.86,.71,.72,.04],s=new bi(e,t,i).translate(0,r+t/2,0),{uv:o,normal:l}=s.attributes;for(let u=0;u<o.count;u++){const f=Math.abs(l.getY(u))>0,d=Math.abs(l.getX(u))>0,a=.5+(o.getX(u)-.5)*(d?.31:e*.94),c=f?r+t-.035+o.getY(u)*.085:r+.02+o.getY(u)*(t-.04);o.setXY(u,a,c)}return s}function $i(n,e){const t=$f[n]?Zw(n,$f[n]):qw(n),i=t.getAttribute("uv");for(let r=0;r<i.count;r++)i.setXY(r,(n%4+i.getX(r))/4,(3-Math.floor(n/4)+i.getY(r))/4);return t.scale(e,e,e)}function Gi(n){const e=Wd(n),t=e.getAttribute("normal"),i=[];for(let r=0;r<t.count;r++){const s=.55+.42*Math.abs(t.getZ(r))+.36*t.getY(r)-.12*t.getX(r);i.push(s,s,s)}return e.setAttribute("color",new rt(i,3)),n.forEach(r=>r.dispose()),e}function Yw(n,e,t){const i=$i(4,n),r=i.attributes.position,s=i.index.array,o=[];for(let d=0;d<s.length;d+=3){const a=(r.getY(s[d])+r.getY(s[d+1])+r.getY(s[d+2]))/(3*n);(a<.26||a>.75)&&o.push(s[d],s[d+1],s[d+2])}i.setIndex(o);const l=new ut(Gi([i]),e),u=new ut(new Vo(n*.204,n*.204,n*.505,32,1,!1),new tn({uniforms:{clock:t},transparent:!0,depthWrite:!1,side:an,vertexShader:`
        varying vec2 v;
        varying vec3 N,V;
        void main(){
          v=uv;
          vec4 eye=modelViewMatrix*vec4(position,1.);
          V=-eye.xyz;
          N=normalMatrix*normal;
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        uniform float clock;
        varying vec2 v;
        varying vec3 N,V;
        void main(){
          vec3 n=normalize(N);
          float facing=abs(dot(n,normalize(V)));
          float edge=pow(1.-facing,2.);
          float shine=pow(max(0.,dot(n,normalize(vec3(-.69,.1,.7)))),110.);
          float seal=exp(-19.*min(v.y,1.-v.y));
          vec2 bubble=v*vec2(32.,8.);
          bubble.y-=clock*(.58+fract(sin(floor(bubble.x)*18.63)*23.3));
          float air=1.-smoothstep(.015,.079,length(fract(bubble)-.5));
          vec3 light=vec3(.64,.008,.21)+vec3(.43,.15,.22)*(seal+edge)+vec3(.52,.77,.96)*(shine+air);
          float a=gl_FrontFacing?.19+.67*edge+.42*seal+.48*shine+air:.87;
          gl_FragColor=vec4(light,a);
        }`}));u.position.y=n*.504;const f=new ut(Gi([$i(9,n*.466)]),e.clone());return f.material.color.setRGB(1.6,.67,1.08),l.add(u,f),{vat:l,glass:u,skull:f}}function jw(n,e,t){const r=new c_(new P(n.player.x,1.55+n.bob,-n.player.y),new P(Math.sin(n.yaw),Math.tan(n.pitch),-Math.cos(n.yaw)).normalize()).intersectObjects(e.filter(f=>f.visible),!1)[0];if(!r?.face)return;const{object:s,point:o,face:l,distance:u}=r;return{distance:u,point:o.toArray(),normal:l.normal.clone().transformDirection(s.matrixWorld).toArray(),doorLift:s.parent===t?t.position.y:void 0,fixture:s.userData.fixture,crate:s.userData.crate}}const Jw=new P(0,0,1),Zf=32;class Kw{stamp=new Bt;normal=new P;decals=new Map;shards=new yu(new dl(1),new rn,Zf*5);color=new $e;constructor(e,t){for(const i of[0,3,5,6,8]){const r=t.clone();r.repeat.set(1/3,1/3),r.offset.set(i%3/3,1-(Math.floor(i/3)+1)/3);const s=new yu(new Jn,new rn({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,color:i===6?7296859:16777215}),ps);s.frustumCulled=!1,s.count=0,this.decals.set(i,s),e.add(s)}this.shards.frustumCulled=!1,e.add(this.shards)}draw(e,t){const i=this.stamp;for(const s of this.decals.values())s.count=0;for(const s of e.scars){const o=this.decals.get(s.cell),l=this.normal.fromArray(s.normal);i.position.fromArray(s.point).addScaledVector(l,.009),s.doorLift!==void 0&&(i.position.y+=t-s.doorLift),i.quaternion.setFromUnitVectors(Jw,l),i.rotateZ(s.cell===0?0:s.at*13);const u=s.size*(s.cell===6?1:.48+.52*Pt.smoothstep(e.time-s.at,0,.85));i.scale.setScalar(u),i.updateMatrix(),o.setMatrixAt(o.count++,i.matrix)}for(const s of this.decals.values())s.count&&(s.instanceMatrix.needsUpdate=!0);const r=this.shards;r.count=0;for(const s of e.bursts){const o=e.time-s.at,l=s.cell!==6,u=s.size>1.2,[f,d,a]=s.point;for(let c=0;c<Zf;c++){const h=c*2.4+s.at,p=(.65+c%7*.49)*o,g=d+o*(1.4+c%5)-8*o*o,_=.035+Math.max(0,-g)*Math.exp(-o*6);i.position.set(f+p*Math.sin(h)+s.normal[0]*o,Math.max(g,_),a+p*Math.cos(h)+s.normal[2]*o),i.rotation.set(h+7*o,c-o*6,o*9);const m=(u?.085:.036)*(1-o/1.2)*(1+c%3*.32);i.scale.set(m,m*(l?1.4:2.45),m*.57),i.updateMatrix(),r.setMatrixAt(r.count,i.matrix),this.color.set(l?c%5===0?16758689:12322340:c%2?16759111:16733217),r.setColorAt(r.count++,this.color)}}r.count&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0)}}class Qw{time={value:0};charge={value:0};impact={value:new _t};rupture={value:new P};apply(e){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{clock:this.time,flare:this.charge,rupture:this.rupture,impact:this.impact}),t.vertexShader=`varying vec3 bridgePos;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bridgePos = (modelMatrix * vec4(position,1.)).xyz;`),t.fragmentShader=`
       varying vec3 bridgePos;
       uniform float clock;
       uniform float flare;
       uniform vec3 rupture;
       uniform vec4 impact;
     `+t.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 p=bridgePos;
       float bay=mod(p.z,6.)-3.;
       vec3 local=vec3(abs(p.x)-5.1,p.y-2.5,bay);
       vec3 lamp=p.z > -22.? vec3(.13,1.25,1.43) : vec3(2.25,.21,.045);
       float flicker=.91+.06*sin(clock*7.+p.z)+.03*sin(clock*17.-p.z);
       float torch=flicker/(1.+dot(local,local)*.42);
       vec3 eye=cameraPosition-p;
       float light=flare/(1.+dot(eye,eye)*.25);
       vec3 stone=outgoingLight;
       // Dense metal grain on exposed pipes, struts and bone.
       #ifndef USE_MAP
         vec3 grain=fract(p*vec3(39.3,70.1,42.7));
         float rough=fract(dot(grain,grain.yzx+11.4));
         outgoingLight*=.55+.48*rough;
       #endif
       float overhead=1.-smoothstep(0.,3.,abs(bay));
       outgoingLight*=vec3(.62,.66,.92)+lamp*(torch*1.7+.36*overhead);
       outgoingLight+=vec3(.48,.006,.038)*exp(-.76*abs(abs(p.z)-22.))*stone.r;
       outgoingLight+=vec3(1.,.03,.33)*light*(stone.r+.065);
       vec3 offset=p-impact.xyz;
       outgoingLight+=vec3(1.,.19,.059)*impact.w/(1.+dot(offset,offset)*6.);
       // The tubes reflect a periodic moving band of light from the exhaust fans.
       float fanShadow=sin(clock*6.2+p.x*1.23+bay*1.77);
       outgoingLight*=.84+.16*fanShadow*overhead;
       vec3 N=normalize(cross(dFdx(p),dFdy(p)));
       vec3 V=normalize(eye);
       vec3 L=normalize(vec3(sign(p.x)*2.32-p.x,6.26-p.y,-bay));
       float rim=pow(1.-clamp(abs(dot(N,V)),0.,1.),3.);
       float gloss=pow(max(0.,dot(N,normalize(V+L))),24.);
       outgoingLight+=lamp*(gloss*.095+rim*.05)*(.32+overhead);
       if(p.y<.09){
         // Glancing light on wet pavers. The stone grain breaks up the reflections.
         vec3 view=normalize(eye);
         float sheen=smoothstep(.02,.24,stone.r)*(1.-abs(view.y));
         float streak=exp(-2.1*abs(abs(p.x)-3.65+stone.g*4.));
         outgoingLight+=sheen*(lamp*streak*(.18+.6*overhead)+vec3(.052,.04,.095));
         float d=distance(p.xz,rupture.xy);
         outgoingLight+=vec3(.6,.002,.012)*rupture.z*(1.-smoothstep(1.92,2.15,d));
       }
       #include <opaque_fragment>
     `)},e}update(e,t){this.time.value=t,this.charge.value=e.power*.9+e.flash*3.4;const i=e.bursts.at(-1);if(i){const[s,o,l]=i.point;this.impact.value.set(s,o,l,1.8*Math.exp(-8*(e.time-i.at)))}else this.impact.value.w=0;const r=e.groundAttack;r?this.rupture.value.set(r.aim.x,-r.aim.y,1-r.attack*.62):this.rupture.value.z=0}}function eA(){const n=new Mt,e=new Float32Array(600*3);for(let s=0;s<e.length;s++)e[s]=Math.random();n.setAttribute("position",new qt(e,3));const t={value:0},i=new tn({uniforms:{clock:t},depthWrite:!1,transparent:!0,blending:bo,vertexShader:`
     uniform float clock;
     varying float glow;
     void main(){
       vec3 p=position*vec3(12.,7.,54.)-vec3(6.,0.,48.);
       p.x+=sin(p.z*.8+clock*.7)*.63;
       p.y=mod(p.y+clock*(.25+position.x*.42),7.);
       vec4 eye=modelViewMatrix*vec4(p,1.);
       glow=smoothstep(0.,1.,p.y)*(1.-smoothstep(4.,7.,p.y))*(1.-smoothstep(8.,26.,-eye.z));
       gl_Position=projectionMatrix*eye;
       gl_PointSize=clamp(12./max(1.,-eye.z),1.,5.);
     }`,fragmentShader:`
     varying float glow;
     void main(){
       float a=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));
       gl_FragColor=vec4(1.,.55,.25,a*glow);
     }`}),r=new Im(n,i);return r.frustumCulled=!1,{mesh:r,clock:t}}class tA{clock={value:0};lights=[];color=new $e;add(e,t,i,r,s,o,l=!1){this.color.set(r),this.lights.push([e,t,-i,...this.color.toArray(),s,o,Number(l)])}build(){const e=new s_,t=new Jn;e.setIndex(t.index),e.setAttribute("position",t.attributes.position),["anchor","tint","shape"].forEach((o,l)=>{const u=this.lights.flatMap(f=>f.slice(3*l,3*l+3));e.setAttribute(o,new Ic(new Float32Array(u),3))}),e.instanceCount=this.lights.length;const r=new tn({uniforms:{clock:this.clock},transparent:!0,depthWrite:!1,blending:bo,vertexShader:`
        attribute vec3 anchor,tint,shape;
        uniform float clock;
        varying vec2 v;
        varying vec3 rgb;
        varying float a;
        void main(){
          float id=float(gl_InstanceID);
          float t=fract(clock*.37+id*.214);
          vec3 p=anchor;
          float alpha=.48+.07*sin(clock*4.+id)+.04*cos(clock*23.+id);
          float size=1.;
          if(shape.z>.5){
            p.x-=sign(p.x)*t*.85;
            p.y+=t*2.35;
            p.z+=sin(t*5.+id)*.35;
            size=.35+t;
            alpha=.21*sin(t*3.14159);
          }
          vec4 eye=modelViewMatrix*vec4(p,1.);
          eye.xy+=position.xy*shape.xy*size;
          v=position.xy*2.;
          a=alpha*smoothstep(.35,1.7,-eye.z)*(1.-smoothstep(12.,28.,-eye.z));
          rgb=tint;
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        varying vec2 v;
        varying vec3 rgb;
        varying float a;
        void main(){
          float falloff=max(0.,1.-length(v));
          gl_FragColor=vec4(rgb,a*falloff*falloff);
        }`}),s=new ut(e,r);return s.frustumCulled=!1,s}update(e){this.clock.value=e}}const{PI:gs,sin:wn,cos:Fo}=Math,mn=5654869,Bn=12546112,Ni=8716278,Oi=16737060,hi=16717892,qf=15321245;class So{batches=new Map;add(e,t){this.batches.has(e)||this.batches.set(e,[]),this.batches.get(e).push(t)}box(e,t,i,r,s,o,l,u=0){this.add(e,new bi(s,o,l).rotateZ(u).translate(t,i,-r))}pipe(e,t,i,r,s,o,l="y"){const u=new Vo(s,s,o,12);l==="z"&&u.rotateX(gs/2),l==="x"&&u.rotateZ(gs/2),this.add(e,u.translate(t,i,-r))}curve(e,t,i){const r=new Ah(i.map(([s,o,l])=>new P(s,o,-l)));this.add(e,new ml(r,16,t,6,!1))}build(e){const t=new Vi;for(const[i,r]of this.batches){const s=i===Ni||i===Oi||i===hi,o=new rn({...typeof i=="string"?{map:e[i]}:{color:i},vertexColors:!s});o.userData.emissive=s,t.add(new ut(Gi(r),o))}return t}}function nA(n){const e=new So;e.box(mn,0,0,0,.47,.28,.53),e.pipe(Bn,0,-.51,0,.038,1),e.add("props",$i(9,.68).rotateY(.4).translate(0,-1.36,0)),e.add("viscera",new Mr(.24,12,10).scale(.98,1.44,.72).translate(0,-1.63,0));for(let t=0;t<13;t++)e.add("viscera",new Mr(.082,7,5).scale(1.16,.74,1).translate(.04*wn(t*.43),-1.19-t*.078,-.087));for(let t=0;t<5;t++)e.curve("viscera",.024,[[.1*Fo(t),-1.76,0],[.21*wn(t),-1.99,-.14],[.12*Fo(t),-2.23,-.11],[.08*wn(t),-2.1-t*.11,0]]);for(const t of[-1,1]){e.curve(qf,.041,[[0,-1.32,0],[t*.367,-1.4,0],[t*.4,-1.76,.06],[t*.37,-1.88+t*.08,.15]]),e.add("viscera",new Mr(.105,8,7).translate(t*.34,-1.4,0)),e.curve("viscera",.042,[[0,-1.26,0],[t*.31,-1.35,-.05],[t*.367,-1.56,-.03],[t*.386,-1.77,0]]);for(let i=0;i<6;i++){const r=-1.41-i*.104,s=t*(.23+.058*wn(i*.77));e.curve(i%3?13734512:qf,.025,[[0,r,.12],[s,r,.03],[s*.91,r-.04,-.155],[t*(.014+i*.014),r-.102,-.21]])}e.curve("viscera",.049,[[t*.06,-1.9,0],[t*.14,-2.25,-.13],[t*.03,-2.39,.06],[t*.09,-2.69+t*.17,0]])}return e.build(n)}function iA(n){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#10121a",t.fillRect(0,0,1024,128),t.fillStyle="#fbaf55";for(const s of[15,878])for(let o=0;o<5;o++)t.setTransform(1,0,-.36,1,s+26+o*23,24),t.fillRect(0,0,12,80);t.resetTransform(),t.font="bold 74px monospace",t.textAlign="center",t.fillStyle="#ffe3bb",t.fillText(n,512,90,690);const i=new Mh(e);i.colorSpace=$t;const r=new rn({map:i});return r.userData.emissive=!0,new ut(new Jn(5.4,.675),r)}class rA{rotors=[];hooks=[];haze=new tA;pulse=new Vi;constructor(e,t){const i=new So,r=new So;for(let u=0;u<7;u++){const f=u*gs*2/7;r.box(2300454,.6*Fo(f),.6*wn(f),0,1.05,.31,.09,f+.31)}r.pipe(Bn,0,0,0,.25,.24,"z");const s=r.build(t);for(let u=-6;u<48;u+=6){const f=u+3,d=u<on;i.box("abattoir",0,-.12,f,8.15,.24,6),i.box("plating",0,7.8,f,12,.4,6),i.box("plating",0,6.81,u,12,.54,.53),i.box(mn,0,6.48,u,12,.16,.68);for(const a of[-1,1]){i.box("grate",a*5,-.12,f,2,.24,6),i.box("plating",a*6.21,3.6,f,.64,7.2,6),i.box("plating",a*5.62,3.3,u,.8,6.6,.83),i.box(mn,a*4.78,5.95,u,2.72,.31,.48,-a*.76),i.box(Bn,a*5.16,1.75,u,.1,3.5,.28),i.box(d?Ni:hi,a*5.09,2.45,u,.085,1.6,.12),this.haze.add(a*5,2.38,u,d?Ni:hi,1.42,3.4);for(const c of[.3,.57,4.8,5.34]){i.pipe(c===5.34?Bn:"abattoir",a*5.43,c,f,c>4?.24:.13,6,"z");for(const h of[-1.9,1.9])i.pipe(mn,a*5.43,c,f+h,c>4?.3:.17,.16,"z")}for(let c=0;c<3;c++)i.pipe(c===1?Bn:mn,a*(2.24+.49*c),6.75,f,.22,6,"z");i.box(mn,a*3.92,.02,f,.21,.04,6);for(let c=0;c<9;c++)i.box(13800005,a*3.92,.046,u+c*2/3,.17,.012,.37);if(i.box(mn,a*2.32,6.33,f,1.55,.15,.44),i.box(d?Ni:Oi,a*2.32,6.235,f,1.42,.08,.32),this.haze.add(a*2.32,6.12,f,d?Ni:Oi,4.55,1.78),(u/6+a)%3===0||!d&&a<0){i.box("incubator",a*5.63,2.72,f,.64,4.8,4.16);for(const c of[-1.13,1.13])i.pipe(Bn,a*5.25,2.6,f+c,.11,4.2),i.pipe(hi,a*5.15,2.6,f+c,.04,3.52);this.haze.add(a*5.11,2.42,f,hi,3.7,5)}else{i.pipe("abattoir",a*5.72,3,f,1.39,.32,"x"),i.pipe(d?Ni:Oi,a*5.54,3,f,1.16,.06,"x");const c=s.clone();c.position.set(a*5.4,3,-f),c.rotation.y=gs/2,c.userData.moving=!0,e.add(c),this.rotors.push(c);for(let h=-4;h<=4;h++)i.box(mn,a*5.2,3,f+h*.26,.09,2.44,.045);this.haze.add(a*5.07,3,f,d?Ni:Oi,3,3)}i.curve(2168097,.052,[[a*4,6.6,u],[a*4.2,5.13,f],[a*4,6.62,u+6]])}}i.box(mn,-1.24,6.04,21,.24,.38,54);const o=nA(t);for(let u=0;u<7;u++){const f=o.clone();f.userData.moving=!0,e.add(f),this.hooks.push(f)}for(const[u,f]of[[on,"01   /   RENDERING"],[47.6,"02   /   RECLAMATION"],[-5.5,"47   /   INTAKE"]]){const d=u<0?-1:1;for(const c of[-1,1]){i.box("plating",c*4.6,3.5,u,3.3,7,1.08),i.pipe("abattoir",c*3.22,3,u-d*.66,.32,6);for(let h=0;h<5;h++)i.pipe(Bn,c*3.22,.6+h*1.22,u-d*.66,.39,.15);i.box(hi,c*2.9,2.44,u-d*.86,.07,4.88,.07),this.haze.add(c*2.86,2.46,u-d*.97,hi,1,6)}i.box("plating",0,6.41,u,6.2,2.8,1.12),i.box(mn,0,5.22,u-d*.65,5.7,.94,.42);const a=iA(f);a.position.set(0,5.22,-u+d*.88),d<0&&(a.rotation.y=gs),e.add(a),u!==on&&i.box("airlock",0,2.6,u,6.1,5.2,.78)}for(const{pos:{x:u,y:f}}of Er){i.box("plating",u,.65,f,1.08,1.3,.73),i.box(mn,u,1.24,f,1.44,.22,1.15),i.box("abattoir",u,1.83,f,1.43,1.16,.73);for(const d of[-1,1])i.pipe(Bn,u+.73*d,1.8,f,.06,1.34),i.box(Oi,u,1.89,f+d*.38,1.22,.89,.04);this.haze.add(u,1.86,f-.57,Oi,2.36,1.66)}const l=new So;l.add("viscera",new Mr(.94,24,16).scale(.93,1.16,.84)),this.pulse=l.build(t),this.pulse.position.set(0,2.2,-_i),e.add(this.pulse),this.haze.add(0,2,_i-.86,hi,3.7,3.7);for(let u=0;u<12;u++){const f=u%2?1:-1,d=u%6*.41;i.curve(u%3?"viscera":6422555,.06+u*.011,[[f*.25,2,_i],[f*(1+d),1.4+d,46.6],[f*(1.8+d),u%3?4.6:0,46],[f*4.6,3+d,44-u*.63]])}for(const[u,f]of[[-2.96,4.2],[-3.2,16.6],[-3.5,33],[2.76,43]]){i.add("props",$i(9,.85).rotateY(f).translate(u,-.1,-f));for(let d=1;d<=4;d++)i.curve(d===3?13123139:"viscera",.042+d*.012,Array.from({length:12},(a,c)=>[u+.23*d*Fo(c*.63+d),.115+.05*wn(c+d),f+.14*d*wn(c*.63)]))}for(const{x:u,z:f,index:d,size:a}of Hn)d===4&&(i.pipe("abattoir",u,.085,f,.23*a,.17),i.pipe(Bn,u,.18,f,.21*a,.055));for(const u of[-1,1])for(const f of[6,18,30,42])for(let d=0;d<4;d++)this.haze.add(u*4.94,.34,f,11192020,1.75,2.24,!0);e.add(this.haze.build(),i.build(t))}animate(e,t){this.rotors.forEach((i,r)=>i.rotation.z=e*(r%2?1.8:-2.4)+r),this.hooks.forEach((i,r)=>{i.position.set(-1.24,5.92,5-(r*7.4+e*.67)%51.8),i.visible=Math.abs(i.position.z+on)>1.14&&Math.abs(i.position.z-t.z)<20,i.rotation.z=.07*wn(e*1.8+r),i.rotation.y=.9*wn(e*.51+r*5)}),this.haze.update(e),this.pulse.scale.setScalar(.95+.1*Math.pow(Math.max(0,wn(e*5)),5))}}const sA=Object.assign({"./assets/abattoir.webp":Dw,"./assets/airlock.webp":Uw,"./assets/custodian.webp":Nw,"./assets/effects.webp":Ow,"./assets/gore.webp":Fw,"./assets/grate.webp":zw,"./assets/incubator.webp":kw,"./assets/joined.webp":Bw,"./assets/penitent.webp":Vw,"./assets/plating.webp":Gw,"./assets/props.webp":Hw,"./assets/unfinished.webp":Ww,"./assets/viscera.webp":Xw}),Ba={gore:3,props:4,joined:4,unfinished:4,penitent:4,custodian:4,effects:8},{PI:li,sin:Wt,cos:Va}=Math;function oA(n,e,t){n.repeat.set(1/e,1/e),n.offset.set(t%e/e,1-(Math.floor(t/e)+1)/e)}function aA(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"white"),t.addColorStop(.5,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Mh(n)}class cA{lighting=new Qw;ash=eA();danger=new ut(new pl(1.98,2.15,64),new rn({color:16720932,transparent:!0,depthWrite:!1,side:an}));renderer;scene=new vm;camera=new sn(64,1,.04,85);maps={};door=new Vi;disc=aA();factory;pickups=new Map;pickupModels=new Map;propMaterial;jars=new Map;breakables=[];solids=[];impacts;trace=e=>jw(e,this.solids,this.door);sprites=[];frames=new Map;shadows=[];used=0;shadowCount=0;constructor(e){this.renderer=new ny({canvas:e,antialias:!0,alpha:!1}),this.scene.fog=new cl(3149604,.036),this.danger.rotateX(-li/2),this.scene.add(this.door,this.danger,this.ash.mesh),this.resize()}resize(){const e=Math.min(1.5,devicePixelRatio,1440/innerWidth,860/innerHeight);this.renderer.setSize(innerWidth*e,innerHeight*e,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}async load(){const e=new r_;await Promise.all(Object.entries(sA).map(async([t,i])=>{const r=t.split("/").pop().split(".")[0],s=await e.loadAsync(i);s.colorSpace=$t,s.magFilter=Lt,s.minFilter=ss,s.wrapS=s.wrapT=Mo,this.maps[r]=s})),this.factory=new rA(this.scene,this.maps),this.buildBridge(),this.scene.traverse(t=>{t instanceof ut&&!t.material.transparent&&!t.parent?.userData.moving&&!t.userData.decoration&&this.solids.push(t)}),this.impacts=new Kw(this.scene,this.maps.gore),this.scene.traverse(t=>{t instanceof ut&&t.material instanceof rn&&!t.material.transparent&&!t.material.userData.emissive&&this.lighting.apply(t.material)})}buildBridge(){const e=new Map,t=(s,o,l,u,f,d,a=0,c=0,h=1,p=1,g=!1)=>{const _=new Jn(f,d),m=Ba[s]??1,v=_.getAttribute("uv");for(let b=0;b<v.count;b++)v.setXY(b,(c%m+v.getX(b)*h)/m,(m-1-Math.floor(c/m)+v.getY(b)*p)/m);g&&_.rotateX(-li/2),_.rotateY(a).translate(o,l,-u);const S=s;e.has(S)||e.set(S,[]),e.get(S).push(_)},i=[];for(const{pos:s}of Er)for(const o of[1,-1])t("props",s.x,1.78,s.y-o*.41,1.65,1.54,o===1?0:li,7);this.propMaterial=new rn({map:this.maps.props,vertexColors:!0});for(const[s,{index:o,size:l,x:u,z:f}]of Hn.entries()){const d=o===4?Yw(l,this.propMaterial,this.ash.clock):void 0;d&&(this.jars.set(s,d),d.glass.userData.fixture=s,this.solids.push(d.glass),d.skull.userData.decoration=!0);const a=d?.vat??new ut(Gi([$i(o,l)]),this.propMaterial);a.rotation.y=o===2?0:-Math.sign(u)*(o===9?1.16:.64),a.position.set(u,-l*(o===9?.14:o===2?.07:.02),-f),a.userData.fixture=s,this.breakables.push(a),this.scene.add(a)}const r=new ut(Gi([new bi(6.1,5.6,.68)]),new rn({map:this.maps.airlock,vertexColors:!0}));r.position.set(0,2.8,-on),this.door.add(r);for(const[s,o,l,u]of[[-1.7,3.4,5,2.4],[1.4,8,3,3],[-2,15,4,2.3],[0,20,3,3],[2,30,8,3],[-1.5,38,1,3],[0,44,5,3]])t("gore",s,.02,o,u,u,0,l,1,1,!0);i.push($i(6,3.2).translate(0,-.11,-_i)),this.scene.add(new ut(Gi(i),this.propMaterial));for(const[s,o]of e){const l=new rn({map:this.maps[s],side:an,alphaTest:.23,color:Ba[s]?16777215:14204879}),u=new ut(Wd(o),l);this.scene.add(u),o.forEach(f=>f.dispose())}}sprite(e,t,i,r,s){let o=this.sprites[this.used++];o||(o=new Em(new vh({alphaTest:.08})),this.scene.add(o),this.sprites.push(o));const l=e+t;let u=this.frames.get(l);return u||(u=this.maps[e].clone(),oA(u,Ba[e],t),this.frames.set(l,u)),o.material.map=u,o.material.rotation=0,o.material.opacity=1,o.visible=!0,o.position.set(i.x,r,-i.y),o.scale.setScalar(s),o.material.color.set(16777215),o}shadow(e,t){let i=this.shadows[this.shadowCount++];i||(i=new ut(new Jn,new rn({color:524558,map:this.disc,transparent:!0,opacity:.92,depthWrite:!1})),i.rotateX(-li/2),this.scene.add(i),this.shadows.push(i)),i.visible=!0,i.position.set(e.x,.03,-e.y),i.scale.set(t,t*.54,1)}pickup(e,t,i,r,s){let o=this.pickups.get(e);o||(this.pickupModels.has(t)||this.pickupModels.set(t,Gi([$i(t,i)])),o=new ut(this.pickupModels.get(t),this.propMaterial),this.pickups.set(e,o),this.scene.add(o)),o.position.set(e.x,r,-e.y),o.rotation.y=s,this.shadow(e,i)}draw(e,t){const{yaw:i,pitch:r,player:s}=e,o=e.time+(t?.time??0);this.lighting.update(e,o),this.ash.clock.value=o,this.camera.position.set(s.x,1.55+e.bob,-s.y-.002),this.camera.fov=64+e.velocity.length()*.32+e.flash*.75,this.camera.rotation.set(r+e.flash*.019,-i,e.damage*.032-e.lean,"YXZ"),t?.position(this.camera),this.camera.updateProjectionMatrix();const l=.5+.5*Wt(o*2.6);this.factory.animate(o,this.camera.position),this.door.position.y=Pt.smootherstep(e.gateLift,0,1)*6.2,this.shadowCount=this.used=0;for(const[f,{pos:d}]of Er.entries())e.records.includes(f)||this.sprite("effects",Xt(di.effects.portal,o),d,2.8,.83+.08*l);const u=e.groundAttack;this.danger.visible=!!u,u&&(this.danger.position.set(u.aim.x,.084,-u.aim.y),this.danger.material.opacity=.73+.25*Wt(o*23));for(const f of e.enemies){const{health:d,death:a,hurt:c,attack:h,age:p,pos:g,size:_,kind:m}=f,v=di.unfinished,S=h>0?1-h/Ms[f.pattern].windup:0,b=m==="joined",A=f.stride*(b?.32:.52)+Math.abs(f.seed%.42),w=f.velocity.length()>.18,R=d?c>0?Xt(v.hurt,.22-c):h>0?Xt(v.attack,S*.32):w?Xt(v.move,A):Xt(v.idle,Math.max(0,p)+(t?.time??0)+Math.abs(f.seed)):Xt(v.death,a);this.shadow(g,_);const y=f===e.boss?.52:m==="penitent"?.12:0,E=d&&y?y*(1+.44*Wt(o*3+f.seed)):-.035,O=this.sprite(m,R,g,_*.5+E,_);if(d){const C=Wt(A*li/.21),N=w&&!y?Math.abs(C)*(b?.083:.054):0,F=Pt.smoothstep(p,-1.1,-.42);O.material.opacity=.18+F*.82,O.position.y-=.58*(1-F);const k=Va(A*li/.21)*(b?.088:.046);w&&(O.position.x+=k*Va(i),O.position.z+=k*Wt(i)),m==="unfinished"&&f.size<2.5&&O.material.color.setRGB(1.26,.66,.61);const B=Wt(o*3+f.seed)*.012+.055*Wt(S*li)-c*.26;O.scale.y=_*(1+B),O.position.y+=N+_*B*.5,O.material.rotation=Wt(A*li/.21)*.026*(w?1:0)-c*.24,h>0&&O.material.color.setRGB(1+S*1.7,1-.4*S,1-.4*S)}c>.14&&O.material.color.setRGB(2,.65,.65),d&&h>0&&(m==="penitent"||m==="custodian")&&this.sprite("effects",Xt(di.effects.plasma,o%.44),g.clone().lerp(s,.08),1.6,1.45)}for(const[f,d]of this.pickups)!e.crates.includes(f)&&!e.cells.includes(f)&&!e.kits.includes(f)&&(d.userData.crate!==void 0&&(this.solids=this.solids.filter(a=>a!==d)),this.scene.remove(d),this.pickups.delete(f));for(const[f,d]of e.crates.entries()){this.pickup(d,1,1.8,-.07,0);const a=this.pickups.get(d);a.userData.crate===void 0&&this.solids.push(a),a.userData.crate=f}this.impacts.draw(e,this.door.position.y);for(const f of e.cells)this.pickup(f,14,.88,.25+.13*Wt(o*3+f.x),o*1.7);for(const f of e.kits)this.pickup(f,12,1.15,.24+.08*Wt(o*3),.35*Wt(o*2));for(const[f,d]of this.breakables.entries()){const{x:a,z:c}=Hn[f],h=new te(a,c);d.visible=!e.broken.includes(f);const p=this.jars.get(f);p&&(p.glass.visible=d.visible,p.skull.visible=d.visible,p.skull.position.y=Hn[f].size*(.29+.016*Wt(o*1.61+f)),p.skull.rotation.set(.05*Wt(o*1.4),.24*Va(o*.85+f),.14*Wt(o+f))),d.visible&&this.shadow(h,Hn[f].size)}for(const f of e.bolts)for(let d=0;d<3;d++){const a=f.pos.clone().addScaledVector(f.velocity,-.042*d);this.sprite("effects",Xt(di.effects.plasma,(o+d*.07)%.44),a,1.45,1.4-d*.4)}for(const f of e.effects)this.sprite("effects",Xt(di.effects[f.kind],f.age),f.pos,f.height,2.2);e.phase==="heart"&&this.sprite("effects",Xt(di.effects.portal,o),new te(0,_i-.1),2.4,2);for(let f=this.used;f<this.sprites.length;f++)this.sprites[f].visible=!1;for(let f=this.shadowCount;f<this.shadows.length;f++)this.shadows[f].visible=!1;this.renderer.render(this.scene,this.camera)}}Od({icons:{Volume2:tw,VolumeX:nw,Maximize:JE,Minimize:KE,Pause:QE,Zap:iw,RotateCw:ew,Gamepad2:jE,Diamond:YE}});ce("embers").style.zIndex="1";for(let n=0;n<48;n++){const e=document.createElement("i");e.style.left=Math.random()*95+"%",e.style.animationDuration=6+Math.random()*11+"s",e.style.animationDelay=-Math.random()*17+"s",ce("embers").append(e)}let Ct,It="title",qe,Si;const Zc=new Iw(()=>It==="playing"),Zi=ce("start"),xn=new HE(Nl);function Nl(){const n=xn.slot,e=n?.current.phase==="won"?"Part One complete":n?"Saved":"";ce("saveStatus").textContent=[e,xn.label].filter(Boolean).join("  ·  "),ce("replay").hidden=!n||Zi.disabled,ce("fresh").hidden=!n||n.current.phase==="won",Zi.disabled||(Zi.textContent=n?n.current.phase==="won"?"Play again":"Continue":"Begin descent")}Nl();xn.start();const Xd=ce("preference").querySelector("input"),lA=ce("dialog").querySelector("h2"),fo=document.documentElement,zo=fo.requestFullscreen?.bind(fo)??fo.webkitRequestFullscreen?.bind(fo),$d=document,Ol=()=>document.fullscreenElement||$d.webkitFullscreenElement;ce("preference").hidden=!zo;let Yf=0;function jf(n){const e=ce("screenHint");e.textContent=n,e.hidden=!1,clearTimeout(Yf),Yf=window.setTimeout(()=>e.hidden=!0,5e3)}async function Fl(){if(!zo){jf("For fullscreen on iPhone, use Safari → Share → Add to Home Screen, then launch the icon.");return}try{Ol()?document.exitFullscreen?await document.exitFullscreen():$d.webkitExitFullscreen?.():await zo()}catch{jf("Fullscreen unavailable. Open the game directly in your browser.")}}ce("fullscreen").onclick=Fl;function Zd(){const n=!!Ol();ce("fullscreen").setAttribute("aria-pressed",String(n)),ce("preference").hidden=n||!zo,Xd.checked=n}document.addEventListener("fullscreenchange",Zd);document.addEventListener("webkitfullscreenchange",Zd);function qd(){ce("audio").setAttribute("aria-pressed",String(Pw()))}ce("audio").onclick=qd;function yn(n){It=n,ce("embers").style.zIndex=n==="title"?"1":"0",Zc.reset();const e=n==="playing";if(ce("hud").hidden=!e,ce("film").hidden=n!=="film",ce("menu").hidden=e||n==="film",ce("cover").hidden=n!=="title"&&n!=="controls",ce("dialog").hidden=n==="title",ce("cover").inert=n!=="title",e){Zc.lock();return}if(document.pointerLockElement&&document.exitPointerLock(),n==="film")return;if(n==="title"){Ct=void 0,Nr("causeway");return}const t=n==="controls"||n==="paused";ce("keys").hidden=!t||Ts,ce("touchHelp").hidden=!t||!Ts,ce("release").hidden=n!=="choice",ce("home").hidden=n==="controls"||n==="choice",ce("kicker").textContent=n==="won"?"Part One complete":"The Causeway   /   Part One",lA.textContent={choice:"One pulse remains",controls:"Controls",paused:"Paused",dead:"Signal lost",won:"A second heartbeat"}[n],ce("story").textContent=n==="choice"?`A second heart beats under your ribs. It belongs to Iria.
The altar has room for one living name.`:n==="won"?oy[qe.verdict]:n==="dead"?"The gate closes. Another vessel opens its eyes.":"",ce("continue").textContent=n==="choice"?"Keep the pulse":n==="controls"?"Back":n==="paused"?"Resume":n==="won"?"Play again":"Retry checkpoint",n==="choice"?Ul(!0):t||Nr(n==="won"?"mercy":"lost")}ce("replay").onclick=()=>{qe=new vl(Xi),Nr("prologue"),zl("prologue",!0)};function zl(n,e=!1){Ct=new dy(n,e),ce("filmLabel").textContent=n==="prologue"?"Prologue   /   Hallow Works":"Line 02   /   The Custodian",yn("film"),Yd(Ct)}function Yd(n){ce("caption").textContent=n.shot.caption,ce("shutter").style.opacity="1",Xi(n.shot.sound)}function kl(){if(It==="film"){if(Ct?.replay){Ct=void 0,yn("title");return}Ct?.reel==="prologue"&&Nr("causeway"),Ct=void 0,yn("playing"),Si.draw(qe),Hd(qe)}}ce("skip").onclick=kl;function ko(n){Ct=void 0,!Zi.disabled&&(qe=n?BE(n,Xi):new vl(Xi),qe.trace=Si.trace,n||xn.save(qe,!0),Xi("select"),Nr(n?qe.phase==="boss"?"custodian":"causeway":"prologue"),Xd.checked&&!ce("preference").hidden&&!Ol()&&Fl(),n&&Si.draw(qe),n?yn(qe.phase==="choice"?"choice":"playing"):zl("prologue"),qc=qe.time)}function Hr(){It!=="playing"&&It!=="film"||(Ct||xn.save(qe),Ul(!0),Xi("pause"),yn("paused"))}function jd(n){qe.decide(n),xn.save(qe),yn("won")}ce("release").onclick=()=>jd("release");function Jd(){if(It==="choice"){jd("keep");return}It==="paused"?(Ul(!1),Xi("resume"),yn(Ct?"film":"playing")):It==="controls"?yn("title"):It==="dead"?ko(xn.slot?.checkpoint):ko()}Zi.onclick=()=>ko(xn.slot?.current.phase==="won"?void 0:xn.slot?.current);ce("fresh").onclick=()=>ko();window.addEventListener("pagehide",()=>{It==="playing"&&xn.save(qe)});ce("help").onclick=()=>yn("controls");ce("pause").onclick=Hr;ce("continue").onclick=Jd;ce("home").onclick=()=>yn("title");window.addEventListener("keydown",n=>{if(!n.repeat){if(It==="film"&&["Space","Enter","Escape"].includes(n.code)){n.preventDefault(),kl();return}n.code==="KeyM"&&qd(),n.code==="KeyF"&&Fl(),(n.code==="KeyP"||n.code==="Escape")&&(It==="playing"||It==="film"?Hr():(It==="paused"&&n.code==="KeyP"||It==="controls")&&Jd())}});window.addEventListener("blur",Hr);document.addEventListener("visibilitychange",()=>{document.hidden&&Hr()});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&It==="playing"&&Hr()});window.addEventListener("resize",()=>{Si?.resize(),innerHeight>innerWidth&&Hr()});let qc=0,Jf=0;function Kd(n){const e=(n-Jf)/1e3,t=Math.min(.1,e);if(Jf=n,It==="film"&&Ct){const i=Ct.index;Ct.advance(Math.min(.5,e)),Ct.shot?(i!==Ct.index&&Yd(Ct),ce("shutter").style.opacity=String(Ct.fade),Si.draw(qe,Ct)):kl()}else if(It==="playing"){const i=qe.phase;if(qe.step(Zc.read(t),t),qe.phase!==i||qe.time-qc>=20){const r=qe.phase!==i&&qe.phase!=="choice";xn.save(qe,r),qc=qe.time}qe.phase==="boss"&&i!=="boss"&&(Nr("custodian"),zl("custodian")),Si.draw(qe),Hd(qe),(qe.phase==="choice"||qe.phase==="won"||qe.phase==="dead")&&yn(qe.phase)}requestAnimationFrame(Kd)}async function uA(){try{Si=new cA(ce("world")),await Si.load(),Zi.disabled=!1,Nl(),requestAnimationFrame(Kd)}catch(n){console.error(n),Zi.textContent="Load failed",ce("preference").hidden=!1,ce("preference").textContent="Reload in a browser with WebGL 2 enabled."}}uA();
