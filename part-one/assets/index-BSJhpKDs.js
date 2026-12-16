(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function pa(n){const e=Object.values(n).filter(i=>typeof i=="number");return Object.entries(n).filter(([i,r])=>e.indexOf(+i)===-1).map(([i,r])=>r)}function fl(n,e="|"){return n.map(t=>df(t)).join(e)}function ma(n,e){return typeof e=="bigint"?e.toString():e}class fh{constructor(e){this._getter=e,this._value=void 0}get value(){const e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}}function yc(n){return new fh(n)}function dh(n){return n==null}function Sc(n){const e=n.startsWith("^")?1:0,t=n.endsWith("$")?n.length-1:n.length;return n.slice(e,t)}function hh(n,e){const t=n/e,i=Math.round(t),r=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-i)<r?0:t-i}function Ii(n,e,t){Object.defineProperty(n,e,{value:t,writable:!0,enumerable:!0,configurable:!0})}function af(n){const e=Object.getOwnPropertyDescriptor(n,"shape");return e?.get?e.get.raw:e?.value}function Hn(n){return af(n._zod.def)??n._zod.def.shape}function cf(n,e,t){Object.defineProperty(n,e,{get(){const i=t();return Ii(this,e,i),i},enumerable:!0,configurable:!0})}function lf(n,e,t){e in n?Ii(n,e,t):n[e]=t}function Ci(n,e,t,i){const r=Hn(e);for(const s of t){const a=Object.getOwnPropertyDescriptor(r,s);a.enumerable&&(a.get?cf(n,s,()=>{const l=e._zod.def.shape[s];return i?i(l,s):l}):lf(n,s,i?i(a.value,s):a.value))}}function ph(n,e){for(const t of Reflect.ownKeys(e)){const i=Object.getOwnPropertyDescriptor(e,t);i.enumerable&&(i.get?cf(n,t,()=>e[t]):lf(n,t,i.value))}}function qt(...n){const e={};for(const t of n){const i=Object.getOwnPropertyDescriptors(t);Object.assign(e,i)}return Object.defineProperties({},e)}function mh(n){return JSON.stringify(n)}function _h(n){return n.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const uf="captureStackTrace"in Error?Error.captureStackTrace:(...n)=>{};function Ks(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}const gh=yc(()=>{if(Tn.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const n=Function;return new n(""),!0}catch{return!1}});function Zr(n){if(Ks(n)===!1)return!1;const e=n.constructor;if(e===void 0||typeof e!="function")return!0;const t=e.prototype;return!(Ks(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function ff(n){return Zr(n)?{...n}:Array.isArray(n)?[...n]:n instanceof Map?new Map(n):n instanceof Set?new Set(n):n}const vh=new Set(["string","number","symbol"]);function rr(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ui(n,e,t){const i=new n._zod.constr(e??n._zod.def);return(!e||t?.parent)&&(i._zod.parent=n),i}function Re(n){const e=n;if(!e)return{};if(typeof e=="string")return{error:()=>e};if(e?.message!==void 0){if(e?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");e.error=e.message}return delete e.message,typeof e.error=="string"?{...e,error:()=>e.error}:e}function df(n){return typeof n=="bigint"?n.toString()+"n":typeof n=="string"?`"${n}"`:`${n}`}function xh(n){return Object.keys(n).filter(e=>n[e]._zod.optin!==void 0&&n[e]._zod.optout==="optional")}const hf={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},yh={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function Sh(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return Ci(s,n,mo(n,e)),ui(n,qt(t,{shape:s,checks:[]}))}function mo(n,e){const t=Hn(n),i=[];for(const r of Reflect.ownKeys(e)){if(!Object.getOwnPropertyDescriptor(t,r)?.enumerable)throw new Error(`Unrecognized key: "${String(r)}"`);e[r]&&i.push(r)}return i}function Mh(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(mo(n,e)),a={};return Ci(a,n,Reflect.ownKeys(Hn(n)).filter(l=>!s.has(l))),ui(n,qt(t,{shape:a,checks:[]}))}function bh(n,e){if(!Zr(e))throw new Error("Invalid input to extend: expected a plain object");const t=n._zod.def.checks;if(t&&t.length>0){const r=Hn(n);for(const s of Reflect.ownKeys(e))if(Object.getOwnPropertyDescriptor(r,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return ui(n,qt(n._zod.def,{shape:pf(n,e)}))}function pf(n,e){const t={};return Ci(t,n,Reflect.ownKeys(Hn(n))),ph(t,e),t}function Eh(n,e){if(!Zr(e))throw new Error("Invalid input to safeExtend: expected a plain object");return ui(n,qt(n._zod.def,{shape:pf(n,e)}))}function wh(n,e){if(!e?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(n._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};Ci(t,n,Reflect.ownKeys(Hn(n))),Ci(t,e,Reflect.ownKeys(Hn(e)));const i=qt(n._zod.def,{shape:t,get catchall(){return e._zod.def.catchall},checks:e._zod.def.checks??[]});return ui(n,i)}function dl(n,e,t,i="partial"){const s=e._zod.def.checks;if(s&&s.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinements`);const l=t?new Set(mo(e,t)):void 0,u={};return Ci(u,e,Reflect.ownKeys(Hn(e)),n&&((d,h)=>l&&!l.has(h)?d:new n({type:"optional",innerType:d}))),ui(e,qt(e._zod.def,{shape:u,checks:[]}))}function Th(n,e,t){const i=t?new Set(mo(e,t)):void 0,r={};return Ci(r,e,Reflect.ownKeys(Hn(e)),(s,a)=>i&&!i.has(a)?s:new n({type:"nonoptional",innerType:s})),ui(e,qt(e._zod.def,{shape:r}))}function On(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue!==!0)return!0;return!1}function Ah(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue===!1)return!0;return!1}function mf(n,e){return e.map(t=>{var i;return(i=t).path??(i.path=[]),t.path.unshift(n),t})}function Sr(n){return typeof n=="string"?n:n?.message}function hl(n){const e=[];for(const t of n??[]){const i=t._zod.def;if(!/_(length|size)$|_equals$/.test(i.check))break;const r=i.maximum??i.length??i.size;r>=0&&e.push([r,t])}return e}function _a(n,e,t){var i;for(let r=e;r<n.length;r++)(i=n[r]).schema??(i.schema=t)}function pr(n,e,t){var i;const r=n.inst?._zod?.traits;r?.has("$ZodType")&&(r.has("$ZodCheck")?(i=n).schema??(i.schema=n.inst):n.schema=n.inst);const s=n.schema!==n.inst?n.schema?._zod.def?.error:void 0,a=n.message?n.message:Sr(n.inst?._zod.def?.error?.(n))??Sr(s?.(n))??Sr(e?.error?.(n))??Sr(t.customError?.(n))??Sr(t.localeError?.(n))??"Invalid input",l={};for(const u of Object.keys(n))u==="inst"||u==="schema"||u==="continue"||u==="input"||u==="__proto__"||(l[u]=n[u]);return l.path??(l.path=[]),l.message=a,e?.reportInput&&(l.input=n.input),l}const Rh=/[\uD800-\uDBFF]/;function Mc(n){const e=n.length;if(!Rh.test(n))return e;let t=e;for(let i=0;i<e-1;i++)(n.charCodeAt(i)&64512)===55296&&(n.charCodeAt(i+1)&64512)===56320&&(t--,i++);return t}function bc(n){return Array.isArray(n)?"array":typeof n=="string"?"string":"unknown"}function Ch(n){const e=typeof n;switch(e){case"number":return Number.isNaN(n)?"nan":"number";case"object":{if(n===null)return"null";if(Array.isArray(n))return"array";const t=n;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return e}function qr(...n){const[e,t,i]=n;return typeof e=="string"?{message:e,code:"custom",input:t,inst:i}:{...e}}function Ph(n,e){for(const t in e){const i=Object.getOwnPropertyDescriptor(e,t);i.get?Object.defineProperty(n,t,{...i,enumerable:!1}):Ih(n,t,i.value)}}function oi(n,e,t,i=!0){return Object.defineProperty(n,e,{configurable:!0,writable:!0,enumerable:i,value:t}),t}function _f(n,e,t){return oi(n,e,t,!1)}function gf(n,e){for(const t in n){const i=n[t];Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){return oi(this,t,i(this))},set(r){oi(this,t,r)}})}return e}function Ih(n,e,t){Object.defineProperty(n,e,{configurable:!0,get(){return this==null?t:oi(this,e,t.bind(this))},set(i){oi(this,e,i)}})}function Dh(n,e){const t=Object.getPrototypeOf(n);return e in t?void 0:t}let Eo,ii=!1;const Lh={configurable:!0,get(){ii=!0}};function Ye(n,e,t){const i=Object.getPrototypeOf(n._zod);if(e in i&&Eo!==n._zod){Eo=void 0;return}Eo=n._zod,Object.defineProperty(i,e,{configurable:!0,get(){Object.defineProperty(this,e,Lh);const r=ii;ii=!1;try{const s=t(this);return ii?delete this[e]:Object.defineProperty(this,e,{configurable:!0,writable:!0,value:s}),ii=ii||r,s}catch(s){throw delete this[e],ii=ii||r,s}},set(r){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:r})}})}function Uh(n,e,t,i){const r=Dh(n,e);r&&Object.defineProperty(r,e,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,e,s),s.value=t(this),Object.defineProperty(this,e,s),s.value},set(s){Object.defineProperty(this,e,{configurable:!0,writable:!0,enumerable:i,value:s})}})}const Nh="~constantCatch";function Fh(n){const e=()=>n;return e[Nh]=!0,e}var pl;const wo={value:void 0,enumerable:!1};let ml="captureStackTrace"in Error?Error:null;function Oh(n){const e=ml;if(e){const t=e.stackTraceLimit;if(typeof t=="number"){try{e.stackTraceLimit=0}catch{return ml=null,new n}try{return new n}finally{e.stackTraceLimit=t}}}return new n}function Y(n,e,t,i){const r={};function s(c){this.def=c,this.constr=o,this.traits=new Set}s.prototype=r;const a=t,l=a&&new WeakSet;function u(c,f){if(c._zod){if(c._zod.traits.has(n))return}else{wo.value=new s(f);try{Object.defineProperty(c,"_zod",wo)}finally{wo.value=void 0}}if(c._zod.traits.add(n),e(c,f),l){const g=Object.getPrototypeOf(c),_=c._zod.constr.prototype;let m=g;for(;m&&m!==_;)m=Object.getPrototypeOf(m);const x=m??g;l.has(x)||(l.add(x),Ph(x,a))}const p=o.prototype;for(const g in p)Object.prototype.hasOwnProperty.call(p,g)&&(g in c||(c[g]=p[g].bind(c)))}const d=i?.Parent??Object;class h extends d{}Object.defineProperty(h,"name",{value:n});function o(c){const f=i?.Parent?Oh(h):this;u(f,c);const p=f._zod.deferred;if(p){for(const _ of p)_();f._zod.deferred=void 0}const g=globalThis.__zod_globalConfig?.postProcessor;return g&&g(f),f}return Object.defineProperty(o,"init",{value:u}),Object.defineProperty(o,Symbol.hasInstance,{value:c=>i?.Parent&&c instanceof i.Parent?!0:c?._zod?.traits?.has(n)}),Object.defineProperty(o,"name",{value:n}),o}class Ti extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class vf extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name="ZodEncodeError"}}(pl=globalThis).__zod_globalConfig??(pl.__zod_globalConfig={});const Tn=globalThis.__zod_globalConfig;function fi(n){return n&&Object.assign(Tn,n),Tn}function kh(){const n=this._zod;return n.message??(n.message=JSON.stringify(n.def,ma,2)),n.message}function zh(n){this._zod.message=n}const Bh={get:kh,set:zh,enumerable:!0,configurable:!0},To={value:void 0,enumerable:!1},_l=new WeakSet([Object.prototype,Error.prototype]),Vh=(n,e)=>{n.name="$ZodError",To.value=e,Object.defineProperty(n,"issues",To),To.value=void 0,Object.defineProperty(n,"message",Bh);const t=Object.getPrototypeOf(n);_l.has(t)||(_l.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))},Gh=Y("$ZodError",Vh);function Hh(n,e,t){return Object.prototype.hasOwnProperty.call(n,e)||(e==="__proto__"?Object.defineProperty(n,e,{value:t(),writable:!0,enumerable:!0,configurable:!0}):n[e]=t()),n[e]}function Wh(n,e=t=>t.message){const t={},i=[];for(const r of n.issues)r.path.length>0?Hh(t,r.path[0],()=>[]).push(e(r)):i.push(e(r));return{formErrors:i,fieldErrors:t}}function Xh(n,e=t=>t.message){const t={_errors:[]},i=(r,s=[])=>{for(const a of r.issues)if(a.code==="invalid_union"&&a.errors.length)a.errors.map(l=>i({issues:l},[...s,...a.path]));else if(a.code==="invalid_key")i({issues:a.issues},[...s,...a.path]);else if(a.code==="invalid_element")i({issues:a.issues},[...s,...a.path]);else{const l=[...s,...a.path];if(l.length===0)t._errors.push(e(a));else{let u=t,d=0;for(;d<l.length;){const h=l[d],o=d===l.length-1;if(h==="_errors"){o&&u._errors.push(e(a)),d++;continue}Object.prototype.hasOwnProperty.call(u,h)||Object.defineProperty(u,h,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const c=u[h];o&&c._errors.push(e(a)),u=c,d++}}}};return i(n),t}function _o(n,e){return{callee:e?.callee??n,Err:e?.Err}}const Ec=n=>{const e=(t,i,r,s)=>{const a=r?{...r,async:!1}:{async:!1},l=t._zod.run({value:i,issues:[]},a);if(l instanceof Promise)throw new Ti;if(l.issues.length){const u=new(s?.Err??n)(l.issues.map(d=>pr(d,a,fi())));throw uf(u,s?.callee??e),u}return l.value};return e},wc=n=>{const e=async(t,i,r,s)=>{const a=r?{...r,async:!0}:{async:!0};let l=t._zod.run({value:i,issues:[]},a);if(l instanceof Promise&&(l=await l),l.issues.length){const u=new(s?.Err??n)(l.issues.map(d=>pr(d,a,fi())));throw uf(u,s?.callee??e),u}return l.value};return e},Tc=n=>(e,t,i)=>{const r=i?{...i,async:!1}:{async:!1},s=e._zod.run({value:t,issues:[]},r);if(s instanceof Promise)throw new Ti;return s.issues.length?xf(n,s.issues,r):{success:!0,data:s.value}};function xf(n,e,t){let i;return{success:!1,get error(){return i||(i=new n(e.map(r=>pr(r,t,fi()))),e=void 0,t=void 0),i},set error(r){i=r,e=void 0,t=void 0}}}const Ac=n=>async(e,t,i)=>{const r=i?{...i,async:!0}:{async:!0};let s=e._zod.run({value:t,issues:[]},r);return s instanceof Promise&&(s=await s),s.issues.length?xf(n,s.issues,r):{success:!0,data:s.value}},$h=Symbol.for("zod.compile.invalid"),Zh=Symbol.for("zod.compile.fallback"),qh=((n,e,t)=>{const i=n._zod.bag.validator;if(i!==void 0){if(i(e)!==$h)return!0;if(i.definite===!0&&t===void 0)return!1}return Yh(n,e,t)});function Yh(n,e,t){const i=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},r=n._zod.bag.fallbackRun;let s;if(r?(i[Zh]=!0,s=r({value:e,issues:[]},i)):s=n._zod.run({value:e,issues:[]},i),s instanceof Promise)throw new Ti;return s.issues.length===0}const jh=async(n,e,t)=>{const i=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let r=n._zod.run({value:e,issues:[]},i);return r instanceof Promise&&(r=await r),r.issues.length===0},Kh=n=>{const e=Ec(n),t=(i,r,s,a)=>{const l=s?{...s,direction:"backward"}:{direction:"backward"};return e(i,r,l,_o(t,a))};return t},Jh=n=>{const e=Ec(n),t=(i,r,s,a)=>e(i,r,s,_o(t,a));return t},Qh=n=>{const e=wc(n),t=async(i,r,s,a)=>{const l=s?{...s,direction:"backward"}:{direction:"backward"};return await e(i,r,l,_o(t,a))};return t},ep=n=>{const e=wc(n),t=async(i,r,s,a)=>await e(i,r,s,_o(t,a));return t},tp=n=>(e,t,i)=>{const r=i?{...i,direction:"backward"}:{direction:"backward"};return Tc(n)(e,t,r)},np=n=>(e,t,i)=>Tc(n)(e,t,i),ip=n=>async(e,t,i)=>{const r=i?{...i,direction:"backward"}:{direction:"backward"};return Ac(n)(e,t,r)},rp=n=>async(e,t,i)=>Ac(n)(e,t,i),sp=/^[cC][0-9a-z]{6,}$/,op=/^[0-9a-z]+$/,ap=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,cp=/^[0-9a-vA-V]{20}$/,lp=/^[A-Za-z0-9]{27}$/,up=/^[a-zA-Z0-9_-]{21}$/;function fp(n){return new RegExp(`^[a-zA-Z0-9_-]{${n}}$`)}const dp=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,hp=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,gl=n=>n?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,pp=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,mp="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function _p(){return new RegExp(mp,"u")}const gp=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,vp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,xp=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,yp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Sp=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Mp=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,bp=/^https?$/,Ep=/^\+[1-9]\d{6,14}$/,yf="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function wp(n){return new RegExp(`^${n}$`)}const Tp=wp(yf);function ga(n){const e="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof n.precision=="number"?n.precision===-1?`${e}`:n.precision===0?`${e}:[0-5]\\d`:`${e}:[0-5]\\d\\.\\d{${n.precision}}`:n.seconds?`${e}:[0-5]\\d(?:\\.\\d+)?`:`${e}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Ap(n){return new RegExp(`^${ga(n)}$`)}function Rp(n){const e=["Z"];n.offset&&e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${ga({precision:n.precision,seconds:!0})}(?:${e.join("|")})`,i=n.local?`${t}|${ga({precision:n.precision})}`:t;return new RegExp(`^${yf}T(?:${i})$`)}const Cp=/^[\s\S]{0,}$/,Pp=/^-?\d+(?:\.\d+)?$/,Ip=/^[^A-Z]*$/,Dp=/^[^a-z]*$/,Ht=Y("$ZodCheck",(n,e)=>{var t;n._zod??(n._zod={}),n._zod.def=e,(t=n._zod).onattach??(t.onattach=[])}),Rc=n=>{const e=n.value;return!dh(e)&&e.length!==void 0},Js={number:"number",bigint:"bigint",object:"date"},Sf=Y("$ZodCheckLessThan",(n,e)=>{Ht.init(n,e);const t=Js[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value<=e.value:i.value<e.value)||i.issues.push({origin:Js[typeof i.value]??t,code:"too_big",maximum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),Mf=Y("$ZodCheckGreaterThan",(n,e)=>{Ht.init(n,e);const t=Js[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value>=e.value:i.value>e.value)||i.issues.push({origin:Js[typeof i.value]??t,code:"too_small",minimum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),Lp=Y("$ZodCheckMultipleOf",(n,e)=>{Ht.init(n,e),n._zod.check=t=>{if(typeof t.value!=typeof e.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?e.value!==BigInt(0)&&t.value%e.value===BigInt(0):hh(t.value,e.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:e.value,input:t.value,inst:n,continue:!e.abort})}}),Up=Y("$ZodCheckNumberFormat",(n,e)=>{Ht.init(n,e),e.format=e.format||"float64";const t=e.format?.includes("int"),i=t?"int":"number",[r,s]=hf[e.format];n._zod.check=a=>{const l=a.value;if(t){if(!Number.isInteger(l)){a.issues.push({expected:i,format:e.format,code:"invalid_type",continue:!1,input:l,inst:n});return}if(!Number.isSafeInteger(l)){l>0?a.issues.push({input:l,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort}):a.issues.push({input:l,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort});return}}l<r&&a.issues.push({origin:"number",input:l,code:"too_small",minimum:r,inclusive:!0,inst:n,continue:!e.abort}),l>s&&a.issues.push({origin:"number",input:l,code:"too_big",maximum:s,inclusive:!0,inst:n,continue:!e.abort})}}),Np=Y("$ZodCheckMaxLength",(n,e)=>{var t;Ht.init(n,e),(t=n._zod.def).when??(t.when=Rc),n._zod.check=i=>{const r=i.value,s=r.length;if((typeof r=="string"&&s>e.maximum?Mc(r):s)<=e.maximum)return;const l=bc(r);i.issues.push({origin:l,code:"too_big",maximum:e.maximum,inclusive:!0,input:r,inst:n,continue:!e.abort})}}),Fp=Y("$ZodCheckMinLength",(n,e)=>{var t;Ht.init(n,e),(t=n._zod.def).when??(t.when=Rc),n._zod.check=i=>{const r=i.value,s=r.length;if((typeof r=="string"&&s>=e.minimum&&s<e.minimum*2?Mc(r):s)>=e.minimum)return;const l=bc(r);i.issues.push({origin:l,code:"too_small",minimum:e.minimum,inclusive:!0,input:r,inst:n,continue:!e.abort})}}),Op=Y("$ZodCheckLengthEquals",(n,e)=>{var t;Ht.init(n,e),(t=n._zod.def).when??(t.when=Rc),n._zod.check=i=>{const r=i.value,s=r.length,a=typeof r=="string"&&s>=e.length&&s<=e.length*2?Mc(r):s;if(a===e.length)return;const l=bc(r),u=a>e.length;i.issues.push({origin:l,...u?{code:"too_big",maximum:e.length}:{code:"too_small",minimum:e.length},inclusive:!0,exact:!0,input:i.value,inst:n,continue:!e.abort})}}),go=Y("$ZodCheckStringFormat",(n,e)=>{var t,i;Ht.init(n,e),e.pattern?(t=n._zod).check??(t.check=r=>{e.pattern.lastIndex=0,!e.pattern.test(r.value)&&r.issues.push({origin:"string",code:"invalid_format",format:e.format,input:r.value,...e.pattern?{pattern:e.pattern.toString()}:{},inst:n,continue:!e.abort})}):(i=n._zod).check??(i.check=()=>{})}),kp=Y("$ZodCheckRegex",(n,e)=>{go.init(n,e),n._zod.check=t=>{e.pattern.lastIndex=0,!e.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:e.pattern.toString(),inst:n,continue:!e.abort})}}),zp=Y("$ZodCheckLowerCase",(n,e)=>{e.pattern??(e.pattern=Ip),go.init(n,e)}),Bp=Y("$ZodCheckUpperCase",(n,e)=>{e.pattern??(e.pattern=Dp),go.init(n,e)}),Vp=Y("$ZodCheckIncludes",(n,e)=>{Ht.init(n,e);const t=rr(e.includes),i=new RegExp(typeof e.position=="number"?`^.{${e.position},}${t}`:t);e.pattern=i,n._zod.check=r=>{r.value.includes(e.includes,e.position)||r.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:e.includes,input:r.value,inst:n,continue:!e.abort})}}),Gp=Y("$ZodCheckStartsWith",(n,e)=>{Ht.init(n,e);const t=new RegExp(`^${rr(e.prefix)}.*`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.startsWith(e.prefix)||i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:e.prefix,input:i.value,inst:n,continue:!e.abort})}}),Hp=Y("$ZodCheckEndsWith",(n,e)=>{Ht.init(n,e);const t=new RegExp(`.*${rr(e.suffix)}$`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.endsWith(e.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:e.suffix,input:i.value,inst:n,continue:!e.abort})}}),Wp=Y("$ZodCheckOverwrite",(n,e)=>{Ht.init(n,e),n._zod.check=t=>{t.value=e.tx(t.value)}});class Xp{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{this.indent-=1}}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}const i=e.split(`
`).filter(a=>a),r=Math.min(...i.map(a=>a.length-a.trimStart().length)),s=i.map(a=>a.slice(r)).map(a=>" ".repeat(this.indent*2)+a);for(const a of s)this.content.push(a)}compile(){const e=Function,t=this?.content??[""];return new e(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const $p={major:4,minor:6,patch:7},gt=Y("$ZodType",(n,e)=>{var t;n??(n={}),n._zod.def=e,n._zod.bag=n._zod.bag||{},n._zod.version=$p;const i=n._zod.def.checks,r=n._zod.traits.has("$ZodCheck")?[n,...i??[]]:i?.length?[...i]:[];for(const s of r)for(const a of s._zod.onattach)a(n);if(r.length===0)(t=n._zod).deferred??(t.deferred=[]),n._zod.deferred?.push(()=>{n._zod.run=n._zod.parse});else{const s=(l,u,d)=>{if(l.memo)return l;let h=On(l),o;for(const c of u){if(c._zod.def.when){if(Ah(l)||!c._zod.def.when(l))continue}else if(h)continue;const f=l.issues.length,p=c._zod.check(l);if(p instanceof Promise&&d?.async===!1)throw new Ti;if(o||p instanceof Promise)o=(o??Promise.resolve()).then(async()=>{await p,l.issues.length!==f&&(_a(l.issues,f,n),h||(h=On(l,f)))});else{if(l.issues.length===f)continue;_a(l.issues,f,n),h||(h=On(l,f))}}return o?o.then(()=>l):l},a=(l,u,d)=>{if(On(l))return l.aborted=!0,l;const h=s(u,r,d);if(h instanceof Promise){if(d.async===!1)throw new Ti;return h.then(o=>n._zod.parse(o,d))}return n._zod.parse(h,d)};n._zod.run=(l,u)=>{if(u.skipChecks)return n._zod.parse(l,u);if(u.direction==="backward"){const h=n._zod.parse({value:l.value,issues:[]},{...u,skipChecks:!0});return h instanceof Promise?h.then(o=>a(o,l,u)):a(h,l,u)}const d=n._zod.parse(l,u);if(d instanceof Promise){if(u.async===!1)throw new Ti;return d.then(h=>s(h,r,u))}return s(d,r,u)}}},{get"~standard"(){return _f(this,"~standard",Ef(this))},set"~standard"(n){oi(this,"~standard",n)}}),bf=(n,e)=>n.issues.length?{issues:n.issues.map(t=>pr(t,e,fi()))}:{value:n.value};async function Zp(n,e){const t={async:!0};return bf(await n._zod.run({value:e,issues:[]},t),t)}function Ef(n){return{validate:e=>{const t={async:!1};try{const i=n._zod.run({value:e,issues:[]},t);if(!(i instanceof Promise))return bf(i,t)}catch{}return Zp(n,e)},vendor:"zod",version:1}}const Cc=Y("$ZodString",(n,e)=>{gt.init(n,e),n._zod.pattern=e.pattern??Cp,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:n}),t}}),lt=Y("$ZodStringFormat",(n,e)=>{go.init(n,e),Cc.init(n,e)}),qp=Y("$ZodGUID",(n,e)=>{e.pattern??(e.pattern=hp),lt.init(n,e)}),Yp=Y("$ZodUUID",(n,e)=>{if(e.version){const i={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[e.version];if(i===void 0)throw new Error(`Invalid UUID version: "${e.version}"`);e.pattern??(e.pattern=gl(i))}else e.pattern??(e.pattern=gl());lt.init(n,e)}),jp=Y("$ZodEmail",(n,e)=>{e.pattern??(e.pattern=pp),lt.init(n,e)}),wf=1,Qs=2;function Tf(n){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(n):(new URL(n),!0)}catch{return!1}}function Kp(n,e){return!("normalize"in e)&&!("hostname"in e)&&!("protocol"in e)?Tf(n)||Qs:Jp(n,e)}function Jp(n,e){if(!e.normalize&&e.protocol?.source===bp.source&&!/^https?:\/\//i.test(n))return wf;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(n)??Qs}return new URL(n)}catch{return Qs}}const Qp=/[\t\n\r]/g;function vl(n){return n.replace(Qp,"")}function em(n,e){return e.lastIndex=0,e.test(n.hostname)}function tm(n,e){return e.lastIndex=0,e.test(n.protocol.endsWith(":")?n.protocol.slice(0,-1):n.protocol)}const nm=Y("$ZodURL",(n,e)=>{lt.init(n,e),n._zod.check=t=>{try{const i=t.value.trim(),r=Kp(i,e);if(r===wf){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:n,continue:!e.abort});return}if(r===Qs){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort});return}if(r===!0){t.value=vl(i);return}e.hostname&&!em(r,e.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:e.hostname.source,input:t.value,inst:n,continue:!e.abort}),e.protocol&&!tm(r,e.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:e.protocol.source,input:t.value,inst:n,continue:!e.abort}),t.value=e.normalize?r.href:vl(i);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort})}}}),im=Y("$ZodEmoji",(n,e)=>{e.pattern??(e.pattern=_p()),lt.init(n,e)}),rm=Y("$ZodNanoID",(n,e)=>{if(e.length!==void 0&&(!Number.isInteger(e.length)||e.length<1))throw new Error(`Invalid nanoid length: ${e.length}`);e.pattern??(e.pattern=e.length===void 0?up:fp(e.length)),lt.init(n,e)}),sm=Y("$ZodCUID",(n,e)=>{e.pattern??(e.pattern=sp),lt.init(n,e)}),om=Y("$ZodCUID2",(n,e)=>{e.pattern??(e.pattern=op),lt.init(n,e)}),am=Y("$ZodULID",(n,e)=>{e.pattern??(e.pattern=ap),lt.init(n,e)}),cm=Y("$ZodXID",(n,e)=>{e.pattern??(e.pattern=cp),lt.init(n,e)}),lm=Y("$ZodKSUID",(n,e)=>{e.pattern??(e.pattern=lp),lt.init(n,e)}),um=Y("$ZodISODateTime",(n,e)=>{e.pattern??(e.pattern=Rp(e)),lt.init(n,e)}),fm=Y("$ZodISODate",(n,e)=>{e.pattern??(e.pattern=Tp),lt.init(n,e)}),dm=Y("$ZodISOTime",(n,e)=>{e.pattern??(e.pattern=Ap(e)),lt.init(n,e)}),hm=Y("$ZodISODuration",(n,e)=>{e.pattern??(e.pattern=dp),lt.init(n,e)}),pm=Y("$ZodIPv4",(n,e)=>{e.pattern??(e.pattern=gp),lt.init(n,e)}),mm=/^[0-9a-fA-F:.]+$/;function Af(n){return mm.test(n)?Tf(`http://[${n}]`):!1}const _m=Y("$ZodIPv6",(n,e)=>{e.pattern??(e.pattern=vp),lt.init(n,e),n._zod.check=t=>{Af(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:n,continue:!e.abort})}}),gm=Y("$ZodCIDRv4",(n,e)=>{e.pattern??(e.pattern=xp),lt.init(n,e)});function vm(n){const e=n.split("/");if(e.length!==2)return!1;const[t,i]=e;if(!i)return!1;const r=Number(i);return`${r}`!==i||r<0||r>128?!1:Af(t)}const xm=Y("$ZodCIDRv6",(n,e)=>{e.pattern??(e.pattern=yp),lt.init(n,e),n._zod.check=t=>{vm(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:n,continue:!e.abort})}});function Rf(n){if(n==="")return!0;if(/\s/.test(n)||n.length%4!==0)return!1;try{return atob(n),!0}catch{return!1}}const Cf=/^[0-9a-zA-Z+/]*={0,2}$/,ym=Y("$ZodBase64",(n,e)=>{e.pattern??(e.pattern=Cf),lt.init(n,e),n._zod.check=t=>{Rf(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:n,continue:!e.abort})}}),Pc=/^[A-Za-z0-9_-]*$/;function Sm(n){if(!Pc.test(n))return!1;const e=n.replace(/[-_]/g,i=>i==="-"?"+":"/"),t=e.padEnd(Math.ceil(e.length/4)*4,"=");return Rf(t)}const Mm=Y("$ZodBase64URL",(n,e)=>{e.pattern??(e.pattern=Pc),lt.init(n,e),n._zod.check=t=>{Sm(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:n,continue:!e.abort})}}),bm=Y("$ZodE164",(n,e)=>{e.pattern??(e.pattern=Ep),lt.init(n,e)});function Em(n,e=null){try{const t=n.split(".");if(t.length!==3)return!1;const[i]=t;if(!i)return!1;const r=JSON.parse(atob(i));return!("typ"in r&&r?.typ!=="JWT"||!r.alg||e&&(!("alg"in r)||r.alg!==e))}catch{return!1}}const wm=Y("$ZodJWT",(n,e)=>{lt.init(n,e),n._zod.check=t=>{Em(t.value,e.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:n,continue:!e.abort})}}),Pf=Y("$ZodNumber",(n,e)=>{gt.init(n,e),n._zod.pattern=Pp,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=Number(t.value)}catch{}const r=t.value;if(typeof r=="number"&&!Number.isNaN(r)&&Number.isFinite(r))return t;const s=typeof r=="number"?Number.isNaN(r)?"NaN":Number.isFinite(r)?void 0:String(r):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:r,inst:n,...s?{received:s}:{}}),t}}),Tm=Y("$ZodNumberFormat",(n,e)=>{Up.init(n,e),Pf.init(n,e)}),Am=Y("$ZodUnknown",(n,e)=>{gt.init(n,e),n._zod.parse=t=>t}),Rm=Y("$ZodNever",(n,e)=>{gt.init(n,e),n._zod.parse=(t,i)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:n}),t)});function Cm(n,e){const t=hl(n._zod.def.checks);if(!t.length)return;const i=Math.min(...t.map(s=>s[0])),r=n._zod.parse;n._zod.parse=(s,a)=>{const l=e(s.value);if(l>i&&!a?.skipChecks&&a?.direction!=="backward"){for(const[u,d]of hl(n._zod.def.checks))if(l>u&&d._zod.def.when(s)){const h=s.issues.length;return d._zod.check(s),s.issues[h].continue=!1,_a(s.issues,h,n),s}}return r(s,a)}}const Pm=n=>Array.isArray(n)?n.length:-1;function xl(n,e,t){n.issues.length&&e.issues.push(...mf(t,n.issues)),e.value[t]=n.value}const Im=Y("$ZodArray",(n,e)=>{gt.init(n,e);const t=Tn.memoizer;t?.attach(n),n._zod.parse=(i,r)=>{const s=i.value;if(!Array.isArray(s))return i.issues.push({expected:"array",code:"invalid_type",input:s,inst:n}),i;i.value=t?t.alloc(n,i,Array(s.length),r):Array(s.length);const a=[],l=r?.abortEarly;for(let u=0;u<s.length;u++){const d=s[u],h=e.element._zod.run({value:d,issues:[]},r);if(h instanceof Promise)a.push(h.then(o=>xl(o,i,u)));else if(xl(h,i,u),l&&h.issues.length!==0&&On(h))break}return a.length?Promise.all(a).then(()=>i):i},Cm(n,Pm)});function eo(n,e,t,i,r,s){const a=t in i,l=s==="optional";if(!(!a&&l&&r==="optional")){if(n.issues.length){if(r!==void 0&&l&&!a)return;e.issues.push(...mf(t,n.issues))}if(!a&&r===void 0){n.issues.length||e.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}n.value===void 0?(a||r==="defaulted"&&!l)&&(e.value[t]=void 0):e.value[t]=n.value}}const Dm=[];function If(n){const e=Object.keys(n.shape),t=Object.getOwnPropertySymbols(n.shape),i=t.length?t:Dm,r=i.length?[...e,...i]:e;for(const a of r)if(!n.shape?.[a]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);const s=xh(n.shape);return{...n,allKeys:r,symbolKeys:i,keySet:new Set(e),numKeys:e.length,optionalKeys:new Set(s)}}function Df(n,e,t,i,r,s,a){const l=[],u=r.keySet,d=r.catchall._zod,h=d.def.type,o=d.optin,c=d.optout;let f=0;for(const p in e){if(a&&t.issues.length!==f){if(On(t,f))break;f=t.issues.length}if(u.has(p))continue;if(p==="__proto__"){h==="never"&&l.push(p);continue}if(h==="never"){l.push(p);continue}const g=d.run({value:e[p],issues:[]},i);g instanceof Promise?n.push(g.then(_=>eo(_,t,p,e,o,c))):eo(g,t,p,e,o,c)}return l.length&&t.issues.push({code:"unrecognized_keys",keys:l,input:e,inst:s,continue:!0}),n.length?Promise.all(n).then(()=>t):t}const Lm=Y("$ZodObject",(n,e)=>{gt.init(n,e);const t=Object.getOwnPropertyDescriptor(e,"shape"),i=t?.get?t.get.raw:e.shape??{};if(i){const d=()=>{const h={...i};return Object.defineProperty(e,"shape",{value:h}),d.raw=h,h};d.raw=i,Object.defineProperty(e,"shape",{get:d})}const r=yc(()=>If(e));Ye(n,"propValues",d=>{const h=d.def.shape,o={};for(const c in h){const f=h[c]._zod;if(f.values){Object.prototype.hasOwnProperty.call(o,c)||Ii(o,c,new Set);for(const p of f.values)o[c].add(p);f.optin!==void 0&&o[c].add(void 0)}}return o});const s=Ks,a=e.catchall;let l;const u=Tn.memoizer;u?.attach(n),n._zod.parse=(d,h)=>{l??(l=r.value);const o=d.value;if(!s(o))return d.issues.push({expected:"object",code:"invalid_type",input:o,inst:n}),d;d.value=u?u.alloc(n,d,{},h):{};const c=[],f=l.shape,p=h?.abortEarly;let g=d.issues.length;for(const _ of l.allKeys){if(p&&d.issues.length!==g){if(On(d,g))break;g=d.issues.length}if(_==="__proto__")continue;const m=f[_],x=m._zod.optin,E=m._zod.optout,M=m._zod.run({value:o[_],issues:[]},h);M instanceof Promise?c.push(M.then(A=>eo(A,d,_,o,x,E))):eo(M,d,_,o,x,E)}return a?Df(c,o,d,h,r.value,n,p===!0):c.length?Promise.all(c).then(()=>d):d}}),Um=Y("$ZodObjectJIT",(n,e)=>{Lm.init(n,e);const t=n._zod.parse,i=yc(()=>If(e)),r=Tn.memoizer,s=f=>{const p=i.value,g=p.symbolKeys,_=new Xp(["payload","ctx"],{shape:f,inst:n,memo:r,syms:g}),m=A=>`shape[${A}]._zod.run({ value: input[${A}], issues: [] }, ctx)`,x=(A,w)=>`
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
          }`;_.write("const input = payload.value;");const E=Object.create(null);let M=0;for(const A of p.allKeys)E[A]=`key_${M++}`;_.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const A of p.allKeys){if(A==="__proto__")continue;const w=E[A],R=typeof A=="symbol"?`syms[${g.indexOf(A)}]`:mh(A),y=`${R} in input`,b=f[A],X=b?._zod?.optin,C=X!==void 0,O=b?._zod?.optout==="optional";if(_.write(`const ${w} = ${m(R)};`),C&&O){const k=X==="optional"?`${w}_present`:`${w}.value !== undefined || ${w}_present`;_.write(`
        const ${w}_present = ${y};
        if (!${w}.issues.length || ${w}_present) {
          if (${w}.issues.length) {${x(w,R)}
          }

          if (${k}) {
            newResult[${R}] = ${w}.value;
          }
        }

      `)}else C?(_.write(`
        if (${w}.issues.length) {${x(w,R)}
        }
      `),X==="defaulted"?_.write(`newResult[${R}] = ${w}.value;`):_.write(`
        if (${w}.value !== undefined || ${y}) {
          newResult[${R}] = ${w}.value;
        }
      `)):_.write(`
        const ${w}_present = ${y};
        if (${w}.issues.length) {${x(w,R)}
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

      `)}return _.write("payload.value = newResult;"),_.write("return payload;"),_.compile()};let a;const l=Ks,u=!Tn.jitless,h=u&&gh.value,o=e.catchall;let c;n._zod.parse=(f,p)=>{c??(c=i.value);const g=f.value;return l(g)?u&&h&&p?.async===!1&&p.jitless!==!0?(a||(a=s(e.shape)),f=a(f,p),o?Df([],g,f,p,c,n,p?.abortEarly===!0):f):t(f,p):(f.issues.push({expected:"object",code:"invalid_type",input:g,inst:n}),f)}});function yl(n,e,t,i){for(const s of n)if(s.issues.length===0)return e.value=s.value,e;const r=n.filter(s=>!On(s));return r.length===1?(e.value=r[0].value,r[0]):(e.issues.push({code:"invalid_union",input:e.value,inst:t,errors:n.map(s=>s.issues.map(a=>pr(a,i,fi())))}),e)}const Nm=Y("$ZodUnion",(n,e)=>{gt.init(n,e),Ye(n,"optin",i=>i.def.options.some(r=>r._zod.optin==="defaulted")?"defaulted":i.def.options.some(r=>r._zod.optin!==void 0)?"optional":void 0),Ye(n,"optout",i=>i.def.options.some(r=>r._zod.optout==="optional")?"optional":void 0),Ye(n,"values",i=>{if(i.def.options.every(r=>r._zod.values))return new Set(i.def.options.flatMap(r=>Array.from(r._zod.values)))}),Ye(n,"pattern",i=>{if(i.def.options.every(r=>r._zod.pattern)){const r=i.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${r.map(s=>Sc(s.source)).join("|")})$`)}});const t=e.options.length===1?e.options[0]._zod.run:null;n._zod.parse=(i,r)=>{if(t)return t(i,r);let s=!1;const a=[];for(const l of e.options){const u=l._zod.run({value:i.value,issues:[]},r);if(u instanceof Promise)a.push(u),s=!0;else{if(u.issues.length===0)return u;a.push(u)}}return s?Promise.all(a).then(l=>yl(l,i,n,r)):yl(a,i,n,r)}}),Fm=Y("$ZodIntersection",(n,e)=>{gt.init(n,e),n._zod.parse=(t,i)=>{const r=t.value,s=e.left._zod.run({value:r,issues:[]},i),a=e.right._zod.run({value:r,issues:[]},i);return s instanceof Promise||a instanceof Promise?Promise.all([s,a]).then(([u,d])=>Sl(t,u,d)):Sl(t,s,a)}});function va(n,e){if(n===e)return{valid:!0,data:n};if(n instanceof Date&&e instanceof Date&&+n==+e)return{valid:!0,data:n};if(Zr(n)&&Zr(e)){const t=Object.keys(e),i=Object.keys(n).filter(s=>t.indexOf(s)!==-1),r={...n,...e};Object.prototype.hasOwnProperty.call(r,"__proto__")&&delete r.__proto__;for(const s of i){if(s==="__proto__")continue;const a=va(n[s],e[s]);if(!a.valid)return{valid:!1,mergeErrorPath:[s,...a.mergeErrorPath]};r[s]=a.data}return{valid:!0,data:r}}if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let i=0;i<n.length;i++){const r=n[i],s=e[i],a=va(r,s);if(!a.valid)return{valid:!1,mergeErrorPath:[i,...a.mergeErrorPath]};t.push(a.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function Sl(n,e,t){const i=new Map;let r;const s=new Map,a=(d,h)=>{let o;if(d.code==="unrecognized_keys"&&!d.path?.length)r??(r=d),o=d.keys;else if(d.code==="invalid_key"&&d.origin==="record"&&d.path?.length===1){const c=String(d.path[0]);s.has(c)||s.set(c,d),o=[c]}else return!1;for(const c of o)i.has(c)||i.set(c,{}),i.get(c)[h]=!0;return!0};for(const d of e.issues)a(d,"l")||n.issues.push(d);for(const d of t.issues)a(d,"r")||n.issues.push(d);const l=[...i].filter(([,d])=>d.l&&d.r).map(([d])=>d);if(l.length){const d=r?l.filter(h=>r.keys.includes(h)):[];d.length&&n.issues.push({...r,keys:d});for(const h of l)!d.includes(h)&&s.has(h)&&n.issues.push(s.get(h))}const u=va(e.value,t.value);if(!u.valid){if(On(n))return n;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(u.mergeErrorPath)}`)}return n.value=u.data,n}const Om=Y("$ZodEnum",(n,e)=>{gt.init(n,e);const t=pa(e.entries),i=new Set(t);n._zod.values=i,Ye(n,"pattern",r=>{const s=pa(r.def.entries).filter(a=>vh.has(typeof a));return new RegExp(s.length?`^(${s.map(a=>rr(a.toString())).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(r,s)=>{const a=r.value;return i.has(a)||r.issues.push({code:"invalid_value",values:t,input:a,inst:n}),r}}),km=Y("$ZodLiteral",(n,e)=>{gt.init(n,e);const t=new Set(e.values);n._zod.values=t,Ye(n,"pattern",i=>{const r=i.def.values;return new RegExp(r.length?`^(${r.map(s=>typeof s=="string"?rr(s):s?rr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(i,r)=>{const s=i.value;return t.has(s)||i.issues.push({code:"invalid_value",values:e.values,input:s,inst:n}),i}}),zm=Y("$ZodTransform",(n,e)=>{gt.init(n,e),n._zod.optin="optional",Tn.memoizer?.guard(n),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new vf(n.constructor.name);const r=e.transform(t.value,t);if(i.async)return(r instanceof Promise?r:Promise.resolve(r)).then(a=>(t.value=a,t));if(r instanceof Promise)throw new Ti;return t.value=r,t}});function Ml(n,e){return n.value=e.issues.length?void 0:e.value,n}const Lf=Y("$ZodOptional",(n,e)=>{gt.init(n,e),Ye(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),n._zod.optout="optional",Ye(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),Ye(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${Sc(i.source)})?$`):void 0}),n._zod.parse=(t,i)=>{if(t.value===void 0){if(e.innerType._zod.optin!=="defaulted")return t;const r=e.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(s=>Ml(t,s)):Ml(t,r)}return e.innerType._zod.run(t,i)}}),Bm=Y("$ZodExactOptional",(n,e)=>{Lf.init(n,e),Ye(n,"values",t=>t.def.innerType._zod.values),Ye(n,"pattern",t=>t.def.innerType._zod.pattern),n._zod.parse=(t,i)=>e.innerType._zod.run(t,i)}),Vm=Y("$ZodNullable",(n,e)=>{gt.init(n,e),Ye(n,"optin",t=>t.def.innerType._zod.optin),Ye(n,"optout",t=>t.def.innerType._zod.optout),Ye(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${Sc(i.source)}|null)$`):void 0}),Ye(n,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),n._zod.parse=(t,i)=>t.value===null?t:e.innerType._zod.run(t,i)}),Gm=Y("$ZodDefault",(n,e)=>{gt.init(n,e),n._zod.optin="defaulted",Ye(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);if(t.value===void 0)return t.value=e.defaultValue,t;const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(s=>bl(s,e)):bl(r,e)}});function bl(n,e){return n.value===void 0&&(n.value=e.defaultValue),n}const Hm=Y("$ZodPrefault",(n,e)=>{gt.init(n,e),n._zod.optin="defaulted",Ye(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>(i.direction==="backward"||t.value===void 0&&(t.value=e.defaultValue),e.innerType._zod.run(t,i))}),Wm=Y("$ZodNonOptional",(n,e)=>{gt.init(n,e),Ye(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i].filter(r=>r!==void 0)):void 0}),n._zod.parse=(t,i)=>{const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(s=>El(s,n)):El(r,n)}});function El(n,e){return!n.issues.length&&n.value===void 0&&n.issues.push({code:"invalid_type",expected:"nonoptional",input:n.value,inst:e}),n}function wl(n,e,t,i){return e.issues.length?(n.value=t.catchValue({...e,value:n.value,error:{issues:e.issues.map(r=>pr(r,i,fi()))},input:n.value}),n):(n.value=e.value,e.memo&&(n.memo=!0),n)}const Xm=Y("$ZodCatch",(n,e)=>{gt.init(n,e),Ye(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Ye(n,"optout",t=>t.def.innerType._zod.optout),Ye(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const r=e.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(s=>wl(t,s,e,i)):wl(t,r,e,i)}}),$m=Y("$ZodPipe",(n,e)=>{gt.init(n,e),Ye(n,"values",t=>t.def.in._zod.values),Ye(n,"optin",t=>t.def.in._zod.optin),Ye(n,"optout",t=>t.def.out._zod.optout),Ye(n,"propValues",t=>t.def.in._zod.propValues),n._zod.parse=(t,i)=>{if(i.direction==="backward"){const s=e.out._zod.run(t,i);return s instanceof Promise?s.then(a=>cs(a,e.in,i)):cs(s,e.in,i)}const r=e.in._zod.run(t,i);return r instanceof Promise?r.then(s=>cs(s,e.out,i)):cs(r,e.out,i)}});function cs(n,e,t){return n.issues.some(i=>i.code!=="unrecognized_keys")?(n.aborted=!0,n):e._zod.run({value:n.value,issues:n.issues},t)}const Zm=Y("$ZodReadonly",(n,e)=>{gt.init(n,e),Ye(n,"propValues",t=>t.def.innerType._zod.propValues),Ye(n,"values",t=>t.def.innerType._zod.values),Ye(n,"optin",t=>t.def.innerType?._zod?.optin),Ye(n,"optout",t=>t.def.innerType?._zod?.optout),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(Tl):Tl(r)}});function Tl(n){return n.memo||(n.value=Object.freeze(n.value)),n}const qm=Y("$ZodCustom",(n,e)=>{Ht.init(n,e),gt.init(n,e),n._zod.parse=(t,i)=>t,n._zod.check=t=>{const i=t.value,r=e.fn(i);if(r instanceof Promise)return r.then(s=>Al(s,t,i,n));Al(r,t,i,n)}});function Al(n,e,t,i){if(!n){const r={code:"custom",input:t,inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(r.params=i._zod.def.params),e.issues.push(qr(r))}}class Ym extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const xa="~memo",Rl=[];function Uf(n){return n!==null&&typeof n=="object"}function Ao(n){return n.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}const Nf=new WeakMap,Lr=0,Hs=1,Br=2;function Ws(n,e,t){const i=Nf.get(n);if(i!==void 0)return i?Br:Lr;if(e.has(n))return Br;e.add(n);let r=Lr;const s=h=>{if(r!==Br&&h?._zod){const o=Ws(h,e);o>r&&(r=o)}},a=(h,o)=>{let c=Lr;for(const f of Reflect.ownKeys(h)){const p=Object.getOwnPropertyDescriptor(h,f);if(!p.enumerable)continue;const g=p.get?Hs:p.value?._zod?Ws(p.value,e):Lr;g>c&&(c=g)}return c},l=h=>{h>r&&(r=h)},u=n._zod.def;switch(u.type){case"object":{const h=af(u);l(h?a(h):Hs),s(u.catchall);break}case"array":s(u.element);break;case"tuple":for(const h of u.items)s(h);s(u.rest);break;case"record":case"map":s(u.keyType),s(u.valueType);break;case"set":s(u.valueType);break;case"union":for(const h of u.options)s(h);break;case"intersection":s(u.left),s(u.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(u.innerType);break;case"pipe":s(u.in),s(u.out);break;case"function":s(u.input),s(u.output);break;case"lazy":{const h=u._cachedInner??void 0;l(h?Ws(h,e):Hs);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const h in u){const o=Object.getOwnPropertyDescriptor(u,h);if(!o||o.get)continue;const c=o.value;if(!(!c||typeof c!="object")){if(c._zod)s(c);else if(Array.isArray(c))for(const f of c)s(f)}}}return e.delete(n),jm(n,r)}function jm(n,e){return e!==Hs&&Nf.set(n,e===Br),e}function Km(n,e){let t=n.buckets.get(e);return t||(t=new WeakMap,n.buckets.set(e,t)),t}let ls;const us=[],Jm={alloc(n,e,t){const i=ls;if(!i)return t;ls=void 0;const r={value:t,issues:null};return i.set(e.value,r),us.push(r),t},guard(n){var e;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const t=n._zod.parse,i=(r,s)=>{if(s.direction!=="backward"&&e_(s,r.value))throw new Ym;return t(r,s)};n._zod.parse=i,n._zod.run===t&&(n._zod.run=i)})},attach(n){var e;let t,i=!1,r,s;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const a=n._zod.parse,l=(u,d)=>{if(t===void 0){const m=Ws(n,new Set);if(m===Lr)return n._zod.parse=a,n._zod.run===l&&(n._zod.run=a),a(u,d);m===Br||i?t=!0:i=!0}const h=u.value;if(!Uf(h))return a(u,d);let o=d[xa];o||(o={buckets:new WeakMap,backEdges:void 0},d[xa]=o);let c;r===d?c=s:(c=Km(o,n),r=d,s=c);const f=c.get(h);if(f)return u.value=f.value,f.issues?f.issues.length&&u.issues.push(...Ao(f.issues)):(u.memo=!0,o.backEdges??(o.backEdges=new WeakSet),o.backEdges.add(f.value)),u;ls=c;const p=us.length,g=a(u,d);ls=void 0;const _=us.length>p?us.pop():void 0;return g instanceof Promise?g.then(m=>(_&&(_.issues=m.issues.length?Ao(m.issues):Rl),m)):(_&&(_.issues=g.issues.length?Ao(g.issues):Rl),g)};n._zod.parse=l,n._zod.run===a&&(n._zod.run=l)})}};function Qm(){return Jm}function e_(n,e){const t=n[xa]?.backEdges;return t!==void 0&&Uf(e)&&t.has(e)}const t_=()=>{const n={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function e(s){return n[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};function r(s,a){return s==="number"&&typeof a=="number"&&!Number.isFinite(a)?String(a):i[s]??s}return s=>{switch(s.code){case"invalid_type":{const a=r(s.expected),l=Ch(s.input),u=r(l,s.input);return`Invalid input: expected ${a}, received ${u}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${df(s.values[0])}`:`Invalid option: expected one of ${fl(s.values,"|")}`;case"too_big":{const a=s.exact?"exactly ":s.inclusive?"<=":"<",l=e(s.origin);return l?`Too big: expected ${s.origin??"value"} to have ${a}${s.maximum.toString()} ${l.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${a}${s.maximum.toString()}`}case"too_small":{const a=s.exact?"exactly ":s.inclusive?">=":">",l=e(s.origin);return l?`Too small: expected ${s.origin} to have ${a}${s.minimum.toString()} ${l.unit}`:`Too small: expected ${s.origin} to be ${a}${s.minimum.toString()}`}case"invalid_format":{const a=s;return a.format==="starts_with"?`Invalid string: must start with "${a.prefix}"`:a.format==="ends_with"?`Invalid string: must end with "${a.suffix}"`:a.format==="includes"?`Invalid string: must include "${a.includes}"`:a.format==="regex"?`Invalid string: must match pattern ${a.pattern}`:`Invalid ${t[a.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${fl(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(l=>`'${l}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function n_(){return{localeError:t_()}}var Cl;class i_{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){const i=t[0];return this._map.set(e,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){const t=this._map.get(e);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){const t=e._zod.parent;if(t){const i={...this.get(t)??{}};delete i.id;const r={...i,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}}function r_(){return new i_}(Cl=globalThis).__zod_globalRegistry??(Cl.__zod_globalRegistry=r_());const Ur=globalThis.__zod_globalRegistry;function Ff(n){return n.checks&&(n.checks=[...n.checks]),n}function s_(n,e){return new n(Ff({type:"string",...Re(e)}))}function o_(n,e){return new n({type:"string",format:"email",check:"string_format",abort:!1,...Re(e)})}function a_(n,e){return new n({type:"string",format:"guid",check:"string_format",abort:!1,...Re(e)})}function c_(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,...Re(e)})}function l_(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...Re(e)})}function u_(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...Re(e)})}function f_(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...Re(e)})}function d_(n,e){return new n({type:"string",format:"url",check:"string_format",abort:!1,...Re(e)})}function h_(n,e){return new n({type:"string",format:"emoji",check:"string_format",abort:!1,...Re(e)})}function p_(n,e){return new n({type:"string",format:"nanoid",check:"string_format",abort:!1,...Re(e)})}function m_(n,e){return new n({type:"string",format:"cuid",check:"string_format",abort:!1,...Re(e)})}function __(n,e){return new n({type:"string",format:"cuid2",check:"string_format",abort:!1,...Re(e)})}function g_(n,e){return new n({type:"string",format:"ulid",check:"string_format",abort:!1,...Re(e)})}function v_(n,e){return new n({type:"string",format:"xid",check:"string_format",abort:!1,...Re(e)})}function x_(n,e){return new n({type:"string",format:"ksuid",check:"string_format",abort:!1,...Re(e)})}function y_(n,e){return new n({type:"string",format:"ipv4",check:"string_format",abort:!1,...Re(e)})}function S_(n,e){return new n({type:"string",format:"ipv6",check:"string_format",abort:!1,...Re(e)})}function M_(n,e){return new n({type:"string",format:"cidrv4",check:"string_format",abort:!1,...Re(e)})}function b_(n,e){return new n({type:"string",format:"cidrv6",check:"string_format",abort:!1,...Re(e)})}function E_(n,e){return new n({type:"string",format:"base64",check:"string_format",abort:!1,...Re(e)})}function w_(n,e){return new n({type:"string",format:"base64url",check:"string_format",abort:!1,...Re(e)})}function T_(n,e){return new n({type:"string",format:"e164",check:"string_format",abort:!1,...Re(e)})}function A_(n,e){return new n({type:"string",format:"jwt",check:"string_format",abort:!1,...Re(e)})}function R_(n,e){return new n({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...Re(e)})}function C_(n,e){return new n({type:"string",format:"date",check:"string_format",...Re(e)})}function P_(n,e){return new n({type:"string",format:"time",check:"string_format",precision:null,...Re(e)})}function I_(n,e){return new n({type:"string",format:"duration",check:"string_format",...Re(e)})}function D_(n,e){return new n(Ff({type:"number",checks:[],...Re(e)}))}function L_(n,e){return new n({type:"number",check:"number_format",abort:!1,format:"safeint",...Re(e)})}function U_(n){return new n({type:"unknown"})}function N_(n,e){return new n({type:"never",...Re(e)})}function Pl(n,e){return new Sf({check:"less_than",...Re(e),value:n,inclusive:!1})}function Ro(n,e){return new Sf({check:"less_than",...Re(e),value:n,inclusive:!0})}function Il(n,e){return new Mf({check:"greater_than",...Re(e),value:n,inclusive:!1})}function Co(n,e){return new Mf({check:"greater_than",...Re(e),value:n,inclusive:!0})}function Dl(n,e){return new Lp({check:"multiple_of",...Re(e),value:n})}function Of(n,e){return new Np({check:"max_length",...Re(e),maximum:n})}function to(n,e){return new Fp({check:"min_length",...Re(e),minimum:n})}function kf(n,e){return new Op({check:"length_equals",...Re(e),length:n})}function F_(n,e){return new kp({check:"string_format",format:"regex",...Re(e),pattern:n})}function O_(n){return new zp({check:"string_format",format:"lowercase",...Re(n)})}function k_(n){return new Bp({check:"string_format",format:"uppercase",...Re(n)})}function z_(n,e){return new Vp({check:"string_format",format:"includes",...Re(e),includes:n})}function B_(n,e){return new Gp({check:"string_format",format:"starts_with",...Re(e),prefix:n})}function V_(n,e){return new Hp({check:"string_format",format:"ends_with",...Re(e),suffix:n})}function mr(n){return new Wp({check:"overwrite",tx:n})}function G_(n){return mr(e=>e.normalize(n))}function H_(){return mr(n=>n.trim())}function W_(){return mr(n=>n.toLowerCase())}function X_(){return mr(n=>n.toUpperCase())}function $_(){return mr(n=>_h(n))}function Z_(n,e,t){return new n({type:"array",element:e,...Re(t)})}function q_(n,e,t){return new n({type:"custom",check:"custom",fn:e,...Re(t)})}function Y_(n,e){const t=j_(i=>(i.addIssue=r=>{if(typeof r=="string")i.issues.push(qr(r,i.value,t._zod.def));else{const s=r;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=i.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),i.issues.push(qr(s))}},n(i.value,i)),e);return t}function j_(n,e){const t=new Ht({check:"custom",...Re(e)});return t._zod.check=n,t}function Vr(n,...e){for(const t of e)for(const i of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,i)&&Ii(n,i,t[i]);return n}function zf(n){let e=n?.target??"draft-2020-12";return e==="draft-4"&&(e="draft-04"),e==="draft-7"&&(e="draft-07"),{processors:n.processors??{},metadataRegistry:n?.metadata??Ur,target:e,unrepresentable:n?.unrepresentable??"throw",override:n?.override??(()=>{}),io:n?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:n?.cycles??"ref",reused:n?.reused??"inline",intersections:[],deferred:[],external:n?.external??void 0}}function ai(n,e,t,i,r){const s=typeof e.unrepresentable=="function"?e.unrepresentable({zodSchema:n,path:i.path,message:r}):e.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(r);return Object.assign(t,s),!0}function It(n,e,t={path:[],schemaPath:[]}){var i;const r=n._zod.def,s=e.seen.get(n);if(s)return s.count++,t.schemaPath.includes(n)&&(s.cycle=t.path),s.schema;const a={schema:{},count:1,cycle:void 0,path:t.path};e.seen.set(n,a),e.sharedDefsExtractedFor=void 0,e.sharedEmitDoneFor=void 0;const l=n._zod.toJSONSchema?.();if(l)a.schema=l;else{const h={...t,schemaPath:[...t.schemaPath,n],path:t.path};if(n._zod.processJSONSchema)n._zod.processJSONSchema(e,a.schema,h);else{const c=a.schema,f=e.processors[r.type];if(!f)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);f(n,e,c,h)}const o=n._zod.parent;o&&(a.ref||(a.ref=o),It(o,e,h),e.seen.get(o).isParent=!0)}const u=e.metadataRegistry.get(n);return u&&Vr(a.schema,u),e.io==="input"&&kt(n)&&(delete a.schema.examples,delete a.schema.default),e.io==="input"&&"_prefault"in a.schema&&((i=a.schema).default??(i.default=a.schema._prefault)),delete a.schema._prefault,e.seen.get(n).schema}function Ll(n){return n.replace(/~/g,"~0").replace(/\//g,"~1")}function Bf(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(n.external&&n.sharedDefsExtractedFor===n.external)return;const i=new Map;for(const a of n.seen.entries()){const l=n.metadataRegistry.get(a[0])?.id;if(l){const u=i.get(l);if(u&&u!==a[0])throw new Error(`Duplicate schema id "${l}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);i.set(l,a[0])}}const r=a=>{const l=n.target==="draft-2020-12"?"$defs":"definitions";if(n.external){const o=n.external.registry.get(a[0])?.id,c=n.external.uri??(p=>p);if(o)return{ref:c(o)};const f=a[1].defId??a[1].schema.id??`schema${n.counter++}`;return a[1].defId=f,{defId:f,ref:`${c("__shared")}#/${l}/${Ll(f)}`}}const u="#",d=`${u}/${l}/`;if(a[1]===t&&!a[1].schema.id)return{ref:u};const h=a[1].schema.id??`__schema${n.counter++}`;return{defId:h,ref:d+Ll(h)}},s=a=>{if(a[1].schema.$ref)return;const l=a[1],{ref:u,defId:d}=r(a);l.def={...l.schema},d&&(l.defId=d);const h=l.schema;for(const o in h)delete h[o];h.$ref=u};if(n.cycles==="throw")for(const a of n.seen.entries()){const l=a[1];if(l.cycle)throw new Error(`Cycle detected: #/${l.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const a of n.seen.entries()){const l=a[1];if(e===a[0]){s(a);continue}if(n.external){const d=n.external.registry.get(a[0])?.id;if(e!==a[0]&&d){s(a);continue}}if(n.metadataRegistry.get(a[0])?.id){s(a);continue}if(l.cycle){s(a);continue}l.count>1&&n.reused==="ref"&&s(a)}n.external&&(n.sharedDefsExtractedFor=n.external)}function Vf(n){const e=n.anyOf;if(!Array.isArray(e)||e.length===0||n.type!==void 0)return;const t=[];for(const i of e){if(!i||typeof i!="object")return;Vf(i);const r=Object.keys(i);if(r.length!==1||r[0]!=="type")return;const s=i.type;for(const a of Array.isArray(s)?s:[s]){if(typeof a!="string")return;t.includes(a)||t.push(a)}}delete n.anyOf,n.type=t.length===1?t[0]:t}const Gf=new Set(["type","properties","required","additionalProperties"]),Ul=["oneOf","anyOf"];function Nl(n){const e=n.additionalProperties;return e===void 0||e===!1||typeof e!="object"||e===null?null:Object.keys(e).length?e:null}function ya(n){const e=[];for(const s of n){if(typeof s!="object"||s.type!=="object")return null;for(const a in s)if(!Gf.has(a))return null;e.push(s)}const t={},i=new Set;for(const s of e){for(const a in s.properties){if(Object.prototype.hasOwnProperty.call(t,a))continue;const l=[];for(const d of e){const h=d.properties?.[a]??Nl(d);h!=null&&(l.some(o=>JSON.stringify(o)===JSON.stringify(h))||l.push(h))}const u=l.length===1?l[0]:ya(l)??{allOf:l};Ii(t,a,u)}for(const a of s.required??[])i.add(a)}const r={type:"object",properties:t};if(i.size&&(r.required=[...i]),e.every(s=>s.additionalProperties===!1))r.additionalProperties=!1;else{const s=[];for(const a of e){const l=Nl(a);l&&!s.some(u=>JSON.stringify(u)===JSON.stringify(l))&&s.push(l)}s.length===1?r.additionalProperties=s[0]:s.length>1&&(r.additionalProperties={allOf:s})}return r}function K_(n){const e=n.allOf;if(!Array.isArray(e)||e.length<2)return;for(const r of Gf)if(r in n)return;const t=e.filter(r=>Ul.some(s=>Array.isArray(r[s])));let i=null;if(!t.length)i=ya(e);else{const r=t[0],s=Ul.find(u=>Array.isArray(r[u]));if(Object.keys(r).length!==1)return;const a=e.filter(u=>u!==r),l=r[s].map(u=>ya([...a,u]));if(l.some(u=>!u))return;i={[s]:l}}i&&(delete n.allOf,Vr(n,i))}function Hf(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const i=l=>{const u=n.seen.get(l);if(u.ref===null)return;const d=u.def??u.schema,h={...d},o=u.ref;if(u.ref=null,o){i(o);const f=n.seen.get(o),p=f.schema;if(p.$ref&&(n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0")?(d.allOf=d.allOf??[],d.allOf.push(p)):Vr(d,p),Vr(d,h),l._zod.parent===o)for(const _ in d)_==="$ref"||_==="allOf"||_ in h||delete d[_];if(p.$ref&&f.def)for(const _ in d)_==="$ref"||_==="allOf"||_ in f.def&&JSON.stringify(d[_])===JSON.stringify(f.def[_])&&delete d[_]}const c=l._zod.parent;if(c&&c!==o){i(c);const f=n.seen.get(c);if(f?.schema.$ref&&(d.$ref=f.schema.$ref,f.def))for(const p in d)p==="$ref"||p==="allOf"||p in f.def&&JSON.stringify(d[p])===JSON.stringify(f.def[p])&&delete d[p]}n.override({zodSchema:l,jsonSchema:d,path:u.path??[]})};if(!n.external||n.sharedEmitDoneFor!==n.external){for(const l of[...n.seen.entries()].reverse())i(l[0]);if(n.target!=="openapi-3.0")for(const l of n.seen.entries())Vf(l[1].def??l[1].schema);for(const l of n.deferred)l();if(n.intersections.length){const l=new Map;for(const u of n.seen.values())for(const d of[u.schema,u.def]){const h=d?.allOf;if(!Array.isArray(h))continue;const o=l.get(h);o?o.push(d):l.set(h,[d])}for(const u of n.intersections)for(const d of l.get(u)??[])K_(d)}}const r={};if(n.target==="draft-2020-12"?r.$schema="https://json-schema.org/draft/2020-12/schema":n.target==="draft-07"?r.$schema="http://json-schema.org/draft-07/schema#":n.target==="draft-04"?r.$schema="http://json-schema.org/draft-04/schema#":n.target,n.external?.uri){const l=n.external.registry.get(e)?.id;if(!l)throw new Error("Schema is missing an `id` property");r.$id=n.external.uri(l)}Vr(r,t.defId?t.schema:t.def??t.schema);const s=n.metadataRegistry.get(e)?.id;s!==void 0&&r.id===s&&delete r.id;const a=n.external?.defs??{};if(!n.external||n.sharedEmitDoneFor!==n.external)for(const l of n.seen.entries()){const u=l[1];u.def&&u.defId&&(u.def.id===u.defId&&delete u.def.id,Ii(a,u.defId,u.def))}n.external&&(n.sharedEmitDoneFor=n.external),n.external||Object.keys(a).length>0&&(n.target==="draft-2020-12"?r.$defs=a:r.definitions=a);try{const l=JSON.parse(JSON.stringify(r));return Object.defineProperty(l,"~standard",{value:{...e["~standard"],jsonSchema:{input:no(e,"input",n.processors),output:no(e,"output",n.processors)}},enumerable:!1,writable:!1}),l}catch{throw new Error("Error converting schema to JSON.")}}function kt(n,e){const t=e??{seen:new Set};if(t.seen.has(n))return!1;t.seen.add(n);const i=n._zod.def;if(i.type==="transform")return!0;if(i.type==="array")return kt(i.element,t);if(i.type==="set")return kt(i.valueType,t);if(i.type==="lazy")return kt(i.getter(),t);if(i.type==="promise"||i.type==="optional"||i.type==="nonoptional"||i.type==="nullable"||i.type==="readonly"||i.type==="default"||i.type==="prefault"||i.type==="catch")return kt(i.innerType,t);if(i.type==="intersection")return kt(i.left,t)||kt(i.right,t);if(i.type==="record"||i.type==="map")return kt(i.keyType,t)||kt(i.valueType,t);if(i.type==="pipe")return n._zod.traits.has("$ZodCodec")?!0:kt(i.in,t)||kt(i.out,t);if(i.type==="object"){for(const r in i.shape)if(kt(i.shape[r],t))return!0;return!1}if(i.type==="union"){for(const r of i.options)if(kt(r,t))return!0;return!1}if(i.type==="tuple"){for(const r of i.items)if(kt(r,t))return!0;return!!(i.rest&&kt(i.rest,t))}return!1}const J_=(n,e={})=>t=>{const i=zf({...t,processors:e});return It(n,i),Bf(i,n),Hf(i,n)},no=(n,e,t={})=>i=>{const{libraryOptions:r,target:s}=i??{},a=zf({...r??{},target:s,io:e,processors:t});return It(n,a),Bf(a,n),Hf(a,n)},sr=(n,e,t)=>{(n[e]===void 0||t>n[e])&&(n[e]=t)},or=(n,e,t)=>{(n[e]===void 0||t<n[e])&&(n[e]=t)},Fl=(n,e)=>{sr(n,"minimum",e),or(n,"maximum",e)},Wf=(n,e)=>{n.multipleOf??(n.multipleOf=[]),n.multipleOf.includes(e)||n.multipleOf.push(e)},Xf=(n,e)=>{n.patterns??(n.patterns=new Set),n.patterns.add(e)},$f=(n,e)=>{n.mime=n.mime?n.mime.filter(t=>e.includes(t)):[...e]},Zf=(n,e)=>{n.format=e,e.includes("int")&&(n.isInt=!0)},Ol=(n,e)=>sr(n,"minimum",e.minimum),kl=(n,e)=>or(n,"maximum",e.maximum),zl=n=>(e,t)=>{Zf(e,t.format);const[i,r]=n[t.format];sr(e,"minimum",i),or(e,"maximum",r)},Q_={greater_than:(n,e)=>sr(n,e.inclusive?"minimum":"exclusiveMinimum",e.value),less_than:(n,e)=>or(n,e.inclusive?"maximum":"exclusiveMaximum",e.value),multiple_of:(n,e)=>Wf(n,e.value),number_format:zl(hf),bigint_format:zl(yh),min_length:Ol,max_length:kl,length_equals:(n,e)=>Fl(n,e.length),min_size:Ol,max_size:kl,size_equals:(n,e)=>Fl(n,e.size),string_format:(n,e)=>{Zf(n,e.format),e.pattern&&Xf(n,e.pattern),(e.format==="base64"||e.format==="base64url")&&(n.contentEncoding=e.format),(e.local||e.precision===-1)&&(n.laxFormat=!0)},mime_type:(n,e)=>$f(n,e.mime)};function yn(n){const e={},t=n._zod.def,i=n._zod.traits.has("$ZodCheck")?[n,...t.checks??[]]:t.checks??[];for(const s of i)Q_[s._zod.def.check]?.(e,s._zod.def);const r=n._zod.bag;r.minimum!==void 0&&sr(e,"minimum",r.minimum),r.exclusiveMinimum!==void 0&&sr(e,"exclusiveMinimum",r.exclusiveMinimum),r.maximum!==void 0&&or(e,"maximum",r.maximum),r.exclusiveMaximum!==void 0&&or(e,"exclusiveMaximum",r.exclusiveMaximum),r.multipleOf!==void 0&&Wf(e,r.multipleOf),r.format!==void 0&&(e.format??(e.format=r.format),r.format.includes("int")&&(e.isInt=!0)),r.mime&&$f(e,r.mime);for(const s of r.patterns??[])Xf(e,s);return e}const eg={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},tg=new Map([[Cf,Sp],[Pc,Mp]]),ng=n=>tg.get(n)??n,ig=(n,e,t,i)=>{const r=t;r.type="string";const{minimum:s,maximum:a,format:l,patterns:u,contentEncoding:d,laxFormat:h}=yn(n);if(typeof s=="number"&&(r.minLength=s),typeof a=="number"&&(r.maxLength=a),l&&(r.format=eg[l]??l,r.format===""&&delete r.format,(l==="time"||h)&&delete r.format),d&&(r.contentEncoding=d),u&&u.size>0){const o=[...u].map(ng);o.length===1?r.pattern=o[0].source:o.length>1&&(r.allOf=[...o.map(c=>({...e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0"?{type:"string"}:{},pattern:c.source}))])}},rg=(n,e,t,i)=>{const r=t,{minimum:s,maximum:a,multipleOf:l,exclusiveMaximum:u,exclusiveMinimum:d,isInt:h}=yn(n);r.type=h?"integer":"number";const o=typeof d=="number"&&d>=(s??Number.NEGATIVE_INFINITY),c=typeof u=="number"&&u<=(a??Number.POSITIVE_INFINITY),f=e.target==="draft-04"||e.target==="openapi-3.0";if(o?f?(r.minimum=d,r.exclusiveMinimum=!0):r.exclusiveMinimum=d:typeof s=="number"&&(r.minimum=s),c?f?(r.maximum=u,r.exclusiveMaximum=!0):r.exclusiveMaximum=u:typeof a=="number"&&(r.maximum=a),l){const p=new Set;for(const m of l)Number.isFinite(m)&&m!==0?p.add(Math.abs(m)):ai(n,e,r,i,`A multipleOf divisor of ${m} cannot be represented in JSON Schema`);const[g,..._]=p;g!==void 0&&(r.multipleOf=g),_.length&&(r.allOf=[...r.allOf??[],..._.map(m=>({multipleOf:m}))])}},sg=(n,e,t,i)=>{t.not={}},og=(n,e,t,i)=>{},ag=(n,e,t,i)=>{const r=n._zod.def,s=pa(r.entries);if(s.length===0){t.not={};return}s.every(a=>typeof a=="number")&&(t.type="number"),s.every(a=>typeof a=="string")&&(t.type="string"),t.enum=s},cg=(n,e,t,i)=>{const r=n._zod.def;if(r.values.length===0){t.not={};return}const s=[];for(const a of r.values)if(a===void 0){if(ai(n,e,t,i,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof a=="bigint"){if(ai(n,e,t,i,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(a))}else s.push(a);if(s.length!==0)if(s.length===1){const a=s[0];t.type=a===null?"null":typeof a,e.target==="draft-04"||e.target==="openapi-3.0"?t.enum=[a]:t.const=a}else s.every(a=>typeof a=="number")&&(t.type="number"),s.every(a=>typeof a=="string")&&(t.type="string"),s.every(a=>typeof a=="boolean")&&(t.type="boolean"),s.every(a=>a===null)&&(t.type="null"),t.enum=s},lg=(n,e,t,i)=>{ai(n,e,t,i,"Custom types cannot be represented in JSON Schema")},ug=(n,e,t,i)=>{ai(n,e,t,i,"Transforms cannot be represented in JSON Schema")},fg=(n,e,t,i)=>{const r=t,s=n._zod.def,{minimum:a,maximum:l}=yn(n);typeof a=="number"&&(r.minItems=a),typeof l=="number"&&(r.maxItems=l),r.type="array",r.items=It(s.element,e,{...i,path:[...i.path,"items"]})};function Sa(n){const e=n._zod.def;return e.type==="pipe"&&e.in._zod.traits.has("$ZodTransform")?Sa(e.out):e.type==="catch"?Sa(e.innerType):n._zod.optin}const dg=(n,e,t,i)=>{const r=t,s=n._zod.def,a=s.shape;if(Object.getOwnPropertySymbols(a).length&&ai(n,e,r,i,"Symbol keys cannot be represented in JSON Schema"))return;r.type="object",r.properties={};for(const d in a)Ii(r.properties,d,It(a[d],e,{...i,path:[...i.path,"properties",d]}));const u=[];for(const d of Object.keys(a)){const h=s.shape[d];(e.io==="input"?Sa(h)===void 0:h._zod.optout===void 0)&&u.push(d)}u.length>0&&(r.required=u),s.catchall?._zod.def.type==="never"?r.additionalProperties=!1:s.catchall?s.catchall&&(r.additionalProperties=It(s.catchall,e,{...i,path:[...i.path,"additionalProperties"]})):e.io==="output"&&(r.additionalProperties=!1)},hg=(n,e,t,i)=>{const r=n._zod.def,s=r.inclusive===!1,a=r.options.map((l,u)=>It(l,e,{...i,path:[...i.path,s?"oneOf":"anyOf",u]}));s?t.oneOf=a:t.anyOf=a},pg=(n,e,t,i)=>{const r=n._zod.def,s=It(r.left,e,{...i,path:[...i.path,"allOf",0]}),a=It(r.right,e,{...i,path:[...i.path,"allOf",1]}),l=d=>"allOf"in d&&Object.keys(d).length===1,u=[...l(s)?s.allOf:[s],...l(a)?a.allOf:[a]];t.allOf=u,e.intersections.push(u)},mg=(n,e,t,i)=>{const r=n._zod.def,s=It(r.innerType,e,i),a=e.seen.get(n);e.target==="openapi-3.0"?(a.ref=r.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},_g=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType},Ic=Symbol();function qf(n,e,t,i,r){let s=!1;const a=JSON.stringify(n,(l,u)=>typeof u!="bigint"?u:(s=!0,null));return s?(ai(e,t,i,r,"BigInt defaults cannot be represented in JSON Schema"),Ic):JSON.parse(a)}const gg=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType;const a=qf(r.defaultValue,n,e,t,i);a!==Ic&&(t.default=a)},vg=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);if(s.ref=r.innerType,e.io!=="input")return;const a=qf(r.defaultValue,n,e,t,i);a!==Ic&&(t._prefault=a)},xg=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType;let a;try{a=r.catchValue(void 0)}catch{ai(n,e,t,i,"Dynamic catch values are not supported in JSON Schema");return}t.default=a},yg=(n,e,t,i)=>{const r=n._zod.def,s=r.in._zod.traits.has("$ZodTransform"),a=e.io==="input"?s?r.out:r.in:r.out;It(a,e,i);const l=e.seen.get(n);l.ref=a},Sg=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType,t.readOnly=!0},Yf=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType},Bl=new WeakSet([Object.prototype,Error.prototype]);function fs(n,e,t){Object.defineProperty(n,e,{configurable:!0,enumerable:!1,get(){const i=t(this);return Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0})}})}const Mg=(n,e)=>{Gh.init(n,e),n.name="ZodError";const t=Object.getPrototypeOf(n);Bl.has(t)||(Bl.add(t),fs(t,"format",i=>r=>Xh(i,r)),fs(t,"flatten",i=>r=>Wh(i,r)),fs(t,"addIssue",i=>r=>{i.issues.push(r),i.message=JSON.stringify(i.issues,ma,2)}),fs(t,"addIssues",i=>r=>{i.issues.push(...r),i.message=JSON.stringify(i.issues,ma,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},nn=Y("ZodError",Mg,void 0,{Parent:Error}),bg=Ec(nn),Eg=wc(nn),wg=Tc(nn),Tg=Ac(nn),Ag=Kh(nn),Rg=Jh(nn),Cg=Qh(nn),Pg=ep(nn),Ig=tp(nn),Dg=np(nn),Lg=ip(nn),Ug=rp(nn);function Ng(){Tn.localeError||fi(n_())}function Dc(){Tn.memoizer||fi({memoizer:Qm()})}const vt=Y("ZodType",(n,e)=>(Ng(),gt.init(n,e),n.def=e,n.type=e.type,n),{check(...n){const e=this.def;return this.clone(qt(e,{checks:[...e.checks??[],...n.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...n){return this.check(...n)},clone(n,e){return ui(this,n,e)},brand(){return this},register(n,e){return n.add(this,e),this},refine(n,e){return this.check(D0(n,e))},superRefine(n,e){return this.check(L0(n,e))},overwrite(n){return this.check(mr(n))},optional(){return Hl(this)},exactOptional(){return x0(this)},nullable(){return Wl(this)},nullish(){return Hl(Wl(this))},nonoptional(n){return w0(this,n)},array(){return Gr(this)},or(n){return Jf([this,n])},and(n){return m0(this,n)},transform(n){return Xl(this,v0(n))},default(n){return M0(this,n)},prefault(n){return E0(this,n)},catch(n){return A0(this,n)},pipe(n){return Xl(this,n)},readonly(){return P0(this)},describe(n){const e=this.clone();return Ur.add(e,{description:n}),e},meta(...n){if(n.length===0)return Ur.get(this);const e=this.clone();return Ur.add(e,n[0]),e},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(n,...e){return e.length===0?n(this):n(this,...e)},get"~standard"(){return _f(this,"~standard",{...Ef(this),jsonSchema:{input:no(this,"input"),output:no(this,"output")}})},set"~standard"(n){oi(this,"~standard",n)},parse:function n(e,t){return bg(this,e,t,{callee:n})},parseAsync:async function n(e,t){return await Eg(this,e,t,{callee:n})},safeParse(n,e){return wg(this,n,e)},async safeParseAsync(n,e){return Tg(this,n,e)},get spa(){return this?.safeParseAsync},set spa(n){oi(this,"spa",n)},validate(n,e){return qh(this,n,e)},validateAsync(n,e){return jh(this,n,e)},encode:function n(e,t){return Ag(this,e,t,{callee:n})},decode:function n(e,t){return Rg(this,e,t,{callee:n})},encodeAsync:async function n(e,t){return await Cg(this,e,t,{callee:n})},decodeAsync:async function n(e,t){return await Pg(this,e,t,{callee:n})},safeEncode(n,e){return Ig(this,n,e)},safeDecode(n,e){return Dg(this,n,e)},async safeEncodeAsync(n,e){return Lg(this,n,e)},async safeDecodeAsync(n,e){return Ug(this,n,e)},toJSONSchema(n){return J_(this,{})(n)},get description(){return Ur.get(this)?.description},get _def(){return this._zod.def}}),jf=Y("_ZodString",(n,e)=>{Cc.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>ig(n,t,i)},gf({format:n=>yn(n).format??null,minLength:n=>yn(n).minimum??null,maxLength:n=>yn(n).maximum??null},{regex(...n){return this.check(F_(...n))},includes(...n){return this.check(z_(...n))},startsWith(...n){return this.check(B_(...n))},endsWith(...n){return this.check(V_(...n))},min(...n){return this.check(to(...n))},max(...n){return this.check(Of(...n))},length(...n){return this.check(kf(...n))},nonempty(...n){return this.check(to(1,...n))},lowercase(n){return this.check(O_(n))},uppercase(n){return this.check(k_(n))},trim(){return this.check(H_())},normalize(...n){return this.check(G_(...n))},toLowerCase(){return this.check(W_())},toUpperCase(){return this.check(X_())},slugify(){return this.check($_())}})),Fg=Y("ZodString",(n,e)=>{Cc.init(n,e),jf.init(n,e)},{email(n){return this.check(o_(Gg,n))},url(n){return this.check(d_(Wg,n))},jwt(n){return this.check(A_(s0,n))},emoji(n){return this.check(h_(Xg,n))},guid(n){return this.check(a_(Hg,n))},uuid(n){return this.check(c_(ds,n))},uuidv4(n){return this.check(l_(ds,n))},uuidv6(n){return this.check(u_(ds,n))},uuidv7(n){return this.check(f_(ds,n))},nanoid(n){return this.check(p_($g,n))},cuid(n){return this.check(m_(Zg,n))},cuid2(n){return this.check(__(qg,n))},ulid(n){return this.check(g_(Yg,n))},base64(n){return this.check(E_(n0,n))},base64url(n){return this.check(w_(i0,n))},xid(n){return this.check(v_(jg,n))},ksuid(n){return this.check(x_(Kg,n))},ipv4(n){return this.check(y_(Jg,n))},ipv6(n){return this.check(S_(Qg,n))},cidrv4(n){return this.check(M_(e0,n))},cidrv6(n){return this.check(b_(t0,n))},e164(n){return this.check(T_(r0,n))},datetime(n){return this.check(R_(kg,n))},date(n){return this.check(C_(zg,n))},time(n){return this.check(P_(Bg,n))},duration(n){return this.check(I_(Vg,n))}});function Og(n){return s_(Fg,n)}const ft=Y("ZodStringFormat",(n,e)=>{lt.init(n,e),jf.init(n,e)}),kg=Y("ZodISODateTime",(n,e)=>{um.init(n,e),ft.init(n,e)}),zg=Y("ZodISODate",(n,e)=>{fm.init(n,e),ft.init(n,e)}),Bg=Y("ZodISOTime",(n,e)=>{dm.init(n,e),ft.init(n,e)}),Vg=Y("ZodISODuration",(n,e)=>{hm.init(n,e),ft.init(n,e)}),Gg=Y("ZodEmail",(n,e)=>{jp.init(n,e),ft.init(n,e)}),Hg=Y("ZodGUID",(n,e)=>{qp.init(n,e),ft.init(n,e)}),ds=Y("ZodUUID",(n,e)=>{Yp.init(n,e),ft.init(n,e)}),Wg=Y("ZodURL",(n,e)=>{nm.init(n,e),ft.init(n,e)}),Xg=Y("ZodEmoji",(n,e)=>{im.init(n,e),ft.init(n,e)}),$g=Y("ZodNanoID",(n,e)=>{rm.init(n,e),ft.init(n,e)}),Zg=Y("ZodCUID",(n,e)=>{sm.init(n,e),ft.init(n,e)}),qg=Y("ZodCUID2",(n,e)=>{om.init(n,e),ft.init(n,e)}),Yg=Y("ZodULID",(n,e)=>{am.init(n,e),ft.init(n,e)}),jg=Y("ZodXID",(n,e)=>{cm.init(n,e),ft.init(n,e)}),Kg=Y("ZodKSUID",(n,e)=>{lm.init(n,e),ft.init(n,e)}),Jg=Y("ZodIPv4",(n,e)=>{pm.init(n,e),ft.init(n,e)}),Qg=Y("ZodIPv6",(n,e)=>{_m.init(n,e),ft.init(n,e)}),e0=Y("ZodCIDRv4",(n,e)=>{gm.init(n,e),ft.init(n,e)}),t0=Y("ZodCIDRv6",(n,e)=>{xm.init(n,e),ft.init(n,e)}),n0=Y("ZodBase64",(n,e)=>{ym.init(n,e),ft.init(n,e)}),i0=Y("ZodBase64URL",(n,e)=>{Mm.init(n,e),ft.init(n,e)}),r0=Y("ZodE164",(n,e)=>{bm.init(n,e),ft.init(n,e)}),s0=Y("ZodJWT",(n,e)=>{wm.init(n,e),ft.init(n,e)}),Kf=Y("ZodNumber",(n,e)=>{Pf.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>rg(n,t,i,r),n.isFinite=!0},gf({minValue:n=>{const{minimum:e,exclusiveMinimum:t}=yn(n);return Math.max(e??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:n=>{const{maximum:e,exclusiveMaximum:t}=yn(n);return Math.min(e??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:n=>{const{isInt:e,multipleOf:t}=yn(n);return!!e||!!t?.some(Number.isSafeInteger)},format:n=>yn(n).format??null},{gt(n,e){return this.check(Il(n,e))},gte(n,e){return this.check(Co(n,e))},min(n,e){return this.check(Co(n,e))},lt(n,e){return this.check(Pl(n,e))},lte(n,e){return this.check(Ro(n,e))},max(n,e){return this.check(Ro(n,e))},int(n){return this.check(Vl(n))},safe(n){return this.check(Vl(n))},positive(n){return this.check(Il(0,n))},nonnegative(n){return this.check(Co(0,n))},negative(n){return this.check(Pl(0,n))},nonpositive(n){return this.check(Ro(0,n))},multipleOf(n,e){return this.check(Dl(n,e))},step(n,e){return this.check(Dl(n,e))},finite(){return this}}));function o0(n){return D_(Kf,n)}const a0=Y("ZodNumberFormat",(n,e)=>{Tm.init(n,e),Kf.init(n,e)});function Vl(n){return L_(a0,n)}const c0=Y("ZodUnknown",(n,e)=>{Am.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>og()});function Gl(){return U_(c0)}const l0=Y("ZodNever",(n,e)=>{Rm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>sg(n,t,i)});function u0(n){return N_(l0,n)}const f0=Y("ZodArray",(n,e)=>{Dc(),Im.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>fg(n,t,i,r),n.element=e.element},{min(n,e){return this.check(to(n,e))},nonempty(n){return this.check(to(1,n))},max(n,e){return this.check(Of(n,e))},length(n,e){return this.check(kf(n,e))},unwrap(){return this.element}});function Gr(n,e){return Z_(f0,n,e)}const d0=Y("ZodObject",(n,e)=>{Dc(),Um.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>dg(n,t,i,r),Uh(n,"shape",t=>t._zod.def.shape,!1)},{keyof(){return jr(Object.keys(this._zod.def.shape))},catchall(n){return this.clone(qt(this._zod.def,{catchall:n}))},passthrough(){return this.clone(qt(this._zod.def,{catchall:Gl()}))},loose(){return this.clone(qt(this._zod.def,{catchall:Gl()}))},strict(){return this.clone(qt(this._zod.def,{catchall:u0()}))},strip(){return this.clone(qt(this._zod.def,{catchall:void 0}))},extend(n){return bh(this,n)},safeExtend(n){return Eh(this,n)},merge(n){return wh(this,n)},pick(n){return Sh(this,n)},omit(n){return Mh(this,n)},partial(...n){return dl(Qf,this,n[0])},exactPartial(...n){return dl(ed,this,n[0],"exactPartial")},required(...n){return Th(td,this,n[0])}});function Yr(n,e){const t={type:"object",shape:n??{},...Re(e)};return new d0(t)}const h0=Y("ZodUnion",(n,e)=>{Nm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>hg(n,t,i,r),n.options=e.options});function Jf(n,e){return new h0({type:"union",options:n,...Re(e)})}const p0=Y("ZodIntersection",(n,e)=>{Fm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>pg(n,t,i,r)});function m0(n,e){return new p0({type:"intersection",left:n,right:e})}const Ma=Y("ZodEnum",(n,e)=>{Om.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(i,r,s)=>ag(n,i,r),n.enum=e.entries,n.options=[...n._zod.values];const t=new Set(Object.keys(e.entries));n.extract=(i,r)=>{const s={};for(const a of i)if(t.has(a))s[a]=e.entries[a];else throw new Error(`Key ${a} not found in enum`);return new Ma({...e,checks:[],...Re(r),entries:s})},n.exclude=(i,r)=>{const s={...e.entries};for(const a of i)if(t.has(a))delete s[a];else throw new Error(`Key ${a} not found in enum`);return new Ma({...e,checks:[],...Re(r),entries:s})}});function jr(n,e){const t=Array.isArray(n)?Object.fromEntries(n.map(i=>[i,i])):n;return new Ma({type:"enum",entries:t,...Re(e)})}const _0=Y("ZodLiteral",(n,e)=>{km.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>cg(n,t,i,r),n.values=new Set(e.values),Object.defineProperty(n,"value",{get(){if(e.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return e.values[0]}})});function ba(n,e){return new _0({type:"literal",values:Array.isArray(n)?n:[n],...Re(e)})}const g0=Y("ZodTransform",(n,e)=>{Dc(),zm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>ug(n,t,i,r),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new vf(n.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(qr(s,t.value,e));else{const a=s;a.fatal&&(a.continue=!1),a.code??(a.code="custom"),"input"in a||(a.input=t.value),a.inst??(a.inst=n),t.issues.push(qr(a))}};const r=e.transform(t.value,t);return r instanceof Promise?r.then(s=>(t.value=s,t)):(t.value=r,t)}});function v0(n){return new g0({type:"transform",transform:n})}const Qf=Y("ZodOptional",(n,e)=>{Lf.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Yf(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Hl(n){return new Qf({type:"optional",innerType:n})}const ed=Y("ZodExactOptional",(n,e)=>{Bm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Yf(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function x0(n){return new ed({type:"optional",innerType:n})}const y0=Y("ZodNullable",(n,e)=>{Vm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>mg(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Wl(n){return new y0({type:"nullable",innerType:n})}const S0=Y("ZodDefault",(n,e)=>{Gm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>gg(n,t,i,r),n.unwrap=()=>n._zod.def.innerType,n.removeDefault=n.unwrap});function M0(n,e){return new S0({type:"default",innerType:n,get defaultValue(){return typeof e=="function"?e():ff(e)}})}const b0=Y("ZodPrefault",(n,e)=>{Hm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>vg(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function E0(n,e){return new b0({type:"prefault",innerType:n,get defaultValue(){return typeof e=="function"?e():ff(e)}})}const td=Y("ZodNonOptional",(n,e)=>{Wm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>_g(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function w0(n,e){return new td({type:"nonoptional",innerType:n,...Re(e)})}const T0=Y("ZodCatch",(n,e)=>{Xm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>xg(n,t,i,r),n.unwrap=()=>n._zod.def.innerType,n.removeCatch=n.unwrap});function A0(n,e){return new T0({type:"catch",innerType:n,catchValue:typeof e=="function"?e:Fh(e)})}const R0=Y("ZodPipe",(n,e)=>{$m.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>yg(n,t,i,r),n.in=e.in,n.out=e.out});function Xl(n,e){return new R0({type:"pipe",in:n,out:e})}const C0=Y("ZodReadonly",(n,e)=>{Zm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Sg(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function P0(n){return new C0({type:"readonly",innerType:n})}const I0=Y("ZodCustom",(n,e)=>{qm.init(n,e),vt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>lg(n,t,i,r)});function D0(n,e={}){return q_(I0,n,e)}function L0(n,e){return Y_(n,e)}const Lc="183",U0=0,$l=1,N0=2,Xs=1,F0=2,Nr=3,ci=0,Gt=1,ln=2,Bn=0,tr=1,Kr=2,Zl=3,ql=4,O0=5,Mi=100,k0=101,z0=102,B0=103,V0=104,G0=200,H0=201,W0=202,X0=203,Ea=204,wa=205,$0=206,Z0=207,q0=208,Y0=209,j0=210,K0=211,J0=212,Q0=213,ev=214,Ta=0,Aa=1,Ra=2,ar=3,Ca=4,Pa=5,Ia=6,Da=7,nd=0,tv=1,nv=2,En=0,id=1,rd=2,sd=3,od=4,ad=5,cd=6,ld=7,ud=300,Pi=301,cr=302,Po=303,Io=304,vo=306,La=1e3,kn=1001,io=1002,Tt=1003,iv=1004,Fr=1005,Nt=1006,Do=1007,Ei=1008,Qt=1009,fd=1010,dd=1011,Jr=1012,Uc=1013,An=1014,Sn=1015,Wn=1016,Nc=1017,Fc=1018,Qr=1020,hd=35902,pd=35899,md=1021,_d=1022,fn=1023,Xn=1026,wi=1027,gd=1028,Oc=1029,lr=1030,kc=1031,zc=1033,$s=33776,Zs=33777,qs=33778,Ys=33779,Ua=35840,Na=35841,Fa=35842,Oa=35843,ka=36196,za=37492,Ba=37496,Va=37488,Ga=37489,Ha=37490,Wa=37491,Xa=37808,$a=37809,Za=37810,qa=37811,Ya=37812,ja=37813,Ka=37814,Ja=37815,Qa=37816,ec=37817,tc=37818,nc=37819,ic=37820,rc=37821,sc=36492,oc=36494,ac=36495,cc=36283,lc=36284,uc=36285,fc=36286,rv=3200,sv=0,ov=1,ri="",Zt="srgb",ur="srgb-linear",ro="linear",Je="srgb",Ni=7680,Yl=519,av=512,cv=513,lv=514,Bc=515,uv=516,fv=517,Vc=518,dv=519,dc=35044,jl="300 es",Mn=2e3,so=2001;function hv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function es(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pv(){const n=es("canvas");return n.style.display="block",n}const Kl={};function oo(...n){const e="THREE."+n.shift();console.log(e,...n)}function vd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function De(...n){n=vd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=vd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ao(...n){const e=n.join(" ");e in Kl||(Kl[e]=!0,De(...n))}function mv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const _v={[Ta]:Aa,[Ra]:Ia,[Ca]:Da,[ar]:Pa,[Aa]:Ta,[Ia]:Ra,[Da]:Ca,[Pa]:ar};class _r{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jl=1234567;const Hr=Math.PI/180,ts=180/Math.PI;function Vn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function Ge(n,e,t){return Math.max(e,Math.min(t,n))}function Gc(n,e){return(n%e+e)%e}function gv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vv(n,e,t){return n!==e?(t-n)/(e-n):0}function Wr(n,e,t){return(1-t)*n+t*e}function xv(n,e,t,i){return Wr(n,e,1-Math.exp(-t*i))}function yv(n,e=1){return e-Math.abs(Gc(n,e*2)-e)}function Sv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ev(n,e){return n+Math.random()*(e-n)}function wv(n){return n*(.5-Math.random())}function Tv(n){n!==void 0&&(Jl=n);let e=Jl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Av(n){return n*Hr}function Rv(n){return n*ts}function Cv(n){return(n&n-1)===0&&n!==0}function Pv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Iv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dv(n,e,t,i,r){const s=Math.cos,a=Math.sin,l=s(t/2),u=a(t/2),d=s((e+i)/2),h=a((e+i)/2),o=s((e-i)/2),c=a((e-i)/2),f=s((i-e)/2),p=a((i-e)/2);switch(r){case"XYX":n.set(l*h,u*o,u*c,l*d);break;case"YZY":n.set(u*c,l*h,u*o,l*d);break;case"ZXZ":n.set(u*o,u*c,l*h,l*d);break;case"XZX":n.set(l*h,u*p,u*f,l*d);break;case"YXY":n.set(u*f,l*h,u*p,l*d);break;case"ZYZ":n.set(u*p,u*f,l*h,l*d);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qe(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const zn={DEG2RAD:Hr,RAD2DEG:ts,generateUUID:Vn,clamp:Ge,euclideanModulo:Gc,mapLinear:gv,inverseLerp:vv,lerp:Wr,damp:xv,pingpong:yv,smoothstep:Sv,smootherstep:Mv,randInt:bv,randFloat:Ev,randFloatSpread:wv,seededRandom:Tv,degToRad:Av,radToDeg:Rv,isPowerOfTwo:Cv,ceilPowerOfTwo:Pv,floorPowerOfTwo:Iv,setQuaternionFromProperEuler:Dv,normalize:Qe,denormalize:un};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,l){let u=i[r+0],d=i[r+1],h=i[r+2],o=i[r+3],c=s[a+0],f=s[a+1],p=s[a+2],g=s[a+3];if(o!==g||u!==c||d!==f||h!==p){let _=u*c+d*f+h*p+o*g;_<0&&(c=-c,f=-f,p=-p,g=-g,_=-_);let m=1-l;if(_<.9995){const x=Math.acos(_),E=Math.sin(x);m=Math.sin(m*x)/E,l=Math.sin(l*x)/E,u=u*m+c*l,d=d*m+f*l,h=h*m+p*l,o=o*m+g*l}else{u=u*m+c*l,d=d*m+f*l,h=h*m+p*l,o=o*m+g*l;const x=1/Math.sqrt(u*u+d*d+h*h+o*o);u*=x,d*=x,h*=x,o*=x}}e[t]=u,e[t+1]=d,e[t+2]=h,e[t+3]=o}static multiplyQuaternionsFlat(e,t,i,r,s,a){const l=i[r],u=i[r+1],d=i[r+2],h=i[r+3],o=s[a],c=s[a+1],f=s[a+2],p=s[a+3];return e[t]=l*p+h*o+u*f-d*c,e[t+1]=u*p+h*c+d*o-l*f,e[t+2]=d*p+h*f+l*c-u*o,e[t+3]=h*p-l*o-u*c-d*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,u=Math.sin,d=l(i/2),h=l(r/2),o=l(s/2),c=u(i/2),f=u(r/2),p=u(s/2);switch(a){case"XYZ":this._x=c*h*o+d*f*p,this._y=d*f*o-c*h*p,this._z=d*h*p+c*f*o,this._w=d*h*o-c*f*p;break;case"YXZ":this._x=c*h*o+d*f*p,this._y=d*f*o-c*h*p,this._z=d*h*p-c*f*o,this._w=d*h*o+c*f*p;break;case"ZXY":this._x=c*h*o-d*f*p,this._y=d*f*o+c*h*p,this._z=d*h*p+c*f*o,this._w=d*h*o-c*f*p;break;case"ZYX":this._x=c*h*o-d*f*p,this._y=d*f*o+c*h*p,this._z=d*h*p-c*f*o,this._w=d*h*o+c*f*p;break;case"YZX":this._x=c*h*o+d*f*p,this._y=d*f*o+c*h*p,this._z=d*h*p-c*f*o,this._w=d*h*o-c*f*p;break;case"XZY":this._x=c*h*o-d*f*p,this._y=d*f*o-c*h*p,this._z=d*h*p+c*f*o,this._w=d*h*o+c*f*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],l=t[5],u=t[9],d=t[2],h=t[6],o=t[10],c=i+l+o;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(h-u)*f,this._y=(s-d)*f,this._z=(a-r)*f}else if(i>l&&i>o){const f=2*Math.sqrt(1+i-l-o);this._w=(h-u)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+d)/f}else if(l>o){const f=2*Math.sqrt(1+l-i-o);this._w=(s-d)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(u+h)/f}else{const f=2*Math.sqrt(1+o-i-l);this._w=(a-r)/f,this._x=(s+d)/f,this._y=(u+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,l=t._x,u=t._y,d=t._z,h=t._w;return this._x=i*h+a*l+r*d-s*u,this._y=r*h+a*u+s*l-i*d,this._z=s*h+a*d+i*u-r*l,this._w=a*h-i*l-r*u-s*d,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,a=-a,l=-l);let u=1-t;if(l<.9995){const d=Math.acos(l),h=Math.sin(d);u=Math.sin(u*d)/h,t=Math.sin(t*d)/h,this._x=this._x*u+i*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+i*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,u=e.w,d=2*(a*r-l*i),h=2*(l*t-s*r),o=2*(s*i-a*t);return this.x=t+u*d+a*o-l*h,this.y=i+u*h+l*d-s*o,this.z=r+u*o+s*h-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,l=t.y,u=t.z;return this.x=r*u-s*l,this.y=s*a-i*u,this.z=i*l-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lo=new U,Ql=new gr;class Fe{constructor(e,t,i,r,s,a,l,u,d){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,u,d)}set(e,t,i,r,s,a,l,u,d){const h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=t,h[4]=s,h[5]=u,h[6]=i,h[7]=a,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[3],u=i[6],d=i[1],h=i[4],o=i[7],c=i[2],f=i[5],p=i[8],g=r[0],_=r[3],m=r[6],x=r[1],E=r[4],M=r[7],A=r[2],w=r[5],R=r[8];return s[0]=a*g+l*x+u*A,s[3]=a*_+l*E+u*w,s[6]=a*m+l*M+u*R,s[1]=d*g+h*x+o*A,s[4]=d*_+h*E+o*w,s[7]=d*m+h*M+o*R,s[2]=c*g+f*x+p*A,s[5]=c*_+f*E+p*w,s[8]=c*m+f*M+p*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],d=e[7],h=e[8];return t*a*h-t*l*d-i*s*h+i*l*u+r*s*d-r*a*u}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],d=e[7],h=e[8],o=h*a-l*d,c=l*u-h*s,f=d*s-a*u,p=t*o+i*c+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return e[0]=o*g,e[1]=(r*d-h*i)*g,e[2]=(l*i-r*a)*g,e[3]=c*g,e[4]=(h*t-r*u)*g,e[5]=(r*s-l*t)*g,e[6]=f*g,e[7]=(i*u-d*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,l){const u=Math.cos(s),d=Math.sin(s);return this.set(i*u,i*d,-i*(u*a+d*l)+a+e,-r*d,r*u,-r*(-d*a+u*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uo=new Fe,eu=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lv(){const n={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Je&&(r.r=Gn(r.r),r.g=Gn(r.g),r.b=Gn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ri?ro:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ao("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ao("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ur]:{primaries:e,whitePoint:i,transfer:ro,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:Je,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const Xe=Lv();function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fi;class Uv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fi===void 0&&(Fi=es("canvas")),Fi.width=e.width,Fi.height=e.height;const r=Fi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=es("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Gn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gn(t[i]/255)*255):t[i]=Gn(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nv=0;class Hc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(No(r[a].image)):s.push(No(r[a]))}else s=No(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function No(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let Fv=0;const Fo=new U;class Pt extends _r{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=kn,r=kn,s=Nt,a=Ei,l=fn,u=Qt,d=Pt.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=Vn(),this.name="",this.source=new Hc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=u,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case La:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case La:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=ud;Pt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,i=0,r=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const u=e.elements,d=u[0],h=u[4],o=u[8],c=u[1],f=u[5],p=u[9],g=u[2],_=u[6],m=u[10];if(Math.abs(h-c)<.01&&Math.abs(o-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+c)<.1&&Math.abs(o+g)<.1&&Math.abs(p+_)<.1&&Math.abs(d+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(d+1)/2,M=(f+1)/2,A=(m+1)/2,w=(h+c)/4,R=(o+g)/4,y=(p+_)/4;return E>M&&E>A?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=w/i,s=R/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=y/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=R/s,r=y/s),this.set(i,r,s,t),this}let x=Math.sqrt((_-p)*(_-p)+(o-g)*(o-g)+(c-h)*(c-h));return Math.abs(x)<.001&&(x=1),this.x=(_-p)/x,this.y=(o-g)/x,this.z=(c-h)/x,this.w=Math.acos((d+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ov extends _r{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Pt(r),a=i.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends Ov{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class xd extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kv extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ht{constructor(e,t,i,r,s,a,l,u,d,h,o,c,f,p,g,_){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,u,d,h,o,c,f,p,g,_)}set(e,t,i,r,s,a,l,u,d,h,o,c,f,p,g,_){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=l,m[13]=u,m[2]=d,m[6]=h,m[10]=o,m[14]=c,m[3]=f,m[7]=p,m[11]=g,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Oi.setFromMatrixColumn(e,0).length(),s=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r),h=Math.cos(s),o=Math.sin(s);if(e.order==="XYZ"){const c=a*h,f=a*o,p=l*h,g=l*o;t[0]=u*h,t[4]=-u*o,t[8]=d,t[1]=f+p*d,t[5]=c-g*d,t[9]=-l*u,t[2]=g-c*d,t[6]=p+f*d,t[10]=a*u}else if(e.order==="YXZ"){const c=u*h,f=u*o,p=d*h,g=d*o;t[0]=c+g*l,t[4]=p*l-f,t[8]=a*d,t[1]=a*o,t[5]=a*h,t[9]=-l,t[2]=f*l-p,t[6]=g+c*l,t[10]=a*u}else if(e.order==="ZXY"){const c=u*h,f=u*o,p=d*h,g=d*o;t[0]=c-g*l,t[4]=-a*o,t[8]=p+f*l,t[1]=f+p*l,t[5]=a*h,t[9]=g-c*l,t[2]=-a*d,t[6]=l,t[10]=a*u}else if(e.order==="ZYX"){const c=a*h,f=a*o,p=l*h,g=l*o;t[0]=u*h,t[4]=p*d-f,t[8]=c*d+g,t[1]=u*o,t[5]=g*d+c,t[9]=f*d-p,t[2]=-d,t[6]=l*u,t[10]=a*u}else if(e.order==="YZX"){const c=a*u,f=a*d,p=l*u,g=l*d;t[0]=u*h,t[4]=g-c*o,t[8]=p*o+f,t[1]=o,t[5]=a*h,t[9]=-l*h,t[2]=-d*h,t[6]=f*o+p,t[10]=c-g*o}else if(e.order==="XZY"){const c=a*u,f=a*d,p=l*u,g=l*d;t[0]=u*h,t[4]=-o,t[8]=d*h,t[1]=c*o+g,t[5]=a*h,t[9]=f*o-p,t[2]=p*o-f,t[6]=l*h,t[10]=g*o+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zv,e,Bv)}lookAt(e,t,i){const r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Yn.crossVectors(i,Xt),Yn.lengthSq()===0&&(Math.abs(i.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Yn.crossVectors(i,Xt)),Yn.normalize(),hs.crossVectors(Xt,Yn),r[0]=Yn.x,r[4]=hs.x,r[8]=Xt.x,r[1]=Yn.y,r[5]=hs.y,r[9]=Xt.y,r[2]=Yn.z,r[6]=hs.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[4],u=i[8],d=i[12],h=i[1],o=i[5],c=i[9],f=i[13],p=i[2],g=i[6],_=i[10],m=i[14],x=i[3],E=i[7],M=i[11],A=i[15],w=r[0],R=r[4],y=r[8],b=r[12],X=r[1],C=r[5],O=r[9],k=r[13],H=r[2],V=r[6],B=r[10],z=r[14],ee=r[3],K=r[7],fe=r[11],ge=r[15];return s[0]=a*w+l*X+u*H+d*ee,s[4]=a*R+l*C+u*V+d*K,s[8]=a*y+l*O+u*B+d*fe,s[12]=a*b+l*k+u*z+d*ge,s[1]=h*w+o*X+c*H+f*ee,s[5]=h*R+o*C+c*V+f*K,s[9]=h*y+o*O+c*B+f*fe,s[13]=h*b+o*k+c*z+f*ge,s[2]=p*w+g*X+_*H+m*ee,s[6]=p*R+g*C+_*V+m*K,s[10]=p*y+g*O+_*B+m*fe,s[14]=p*b+g*k+_*z+m*ge,s[3]=x*w+E*X+M*H+A*ee,s[7]=x*R+E*C+M*V+A*K,s[11]=x*y+E*O+M*B+A*fe,s[15]=x*b+E*k+M*z+A*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],u=e[9],d=e[13],h=e[2],o=e[6],c=e[10],f=e[14],p=e[3],g=e[7],_=e[11],m=e[15],x=u*f-d*c,E=l*f-d*o,M=l*c-u*o,A=a*f-d*h,w=a*c-u*h,R=a*o-l*h;return t*(g*x-_*E+m*M)-i*(p*x-_*A+m*w)+r*(p*E-g*A+m*R)-s*(p*M-g*w+_*R)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],u=e[6],d=e[7],h=e[8],o=e[9],c=e[10],f=e[11],p=e[12],g=e[13],_=e[14],m=e[15],x=t*l-i*a,E=t*u-r*a,M=t*d-s*a,A=i*u-r*l,w=i*d-s*l,R=r*d-s*u,y=h*g-o*p,b=h*_-c*p,X=h*m-f*p,C=o*_-c*g,O=o*m-f*g,k=c*m-f*_,H=x*k-E*O+M*C+A*X-w*b+R*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/H;return e[0]=(l*k-u*O+d*C)*V,e[1]=(r*O-i*k-s*C)*V,e[2]=(g*R-_*w+m*A)*V,e[3]=(c*w-o*R-f*A)*V,e[4]=(u*X-a*k-d*b)*V,e[5]=(t*k-r*X+s*b)*V,e[6]=(_*M-p*R-m*E)*V,e[7]=(h*R-c*M+f*E)*V,e[8]=(a*O-l*X+d*y)*V,e[9]=(i*X-t*O-s*y)*V,e[10]=(p*w-g*M+m*x)*V,e[11]=(o*M-h*w-f*x)*V,e[12]=(l*b-a*C-u*y)*V,e[13]=(t*C-i*b+r*y)*V,e[14]=(g*E-p*A-_*x)*V,e[15]=(h*A-o*E+c*x)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,l=e.y,u=e.z,d=s*a,h=s*l;return this.set(d*a+i,d*l-r*u,d*u+r*l,0,d*l+r*u,h*l+i,h*u-r*a,0,d*u-r*l,h*u+r*a,s*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,l=t._z,u=t._w,d=s+s,h=a+a,o=l+l,c=s*d,f=s*h,p=s*o,g=a*h,_=a*o,m=l*o,x=u*d,E=u*h,M=u*o,A=i.x,w=i.y,R=i.z;return r[0]=(1-(g+m))*A,r[1]=(f+M)*A,r[2]=(p-E)*A,r[3]=0,r[4]=(f-M)*w,r[5]=(1-(c+m))*w,r[6]=(_+x)*w,r[7]=0,r[8]=(p+E)*R,r[9]=(_-x)*R,r[10]=(1-(c+g))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Oi.set(r[0],r[1],r[2]).length();const l=Oi.set(r[4],r[5],r[6]).length(),u=Oi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),sn.copy(this);const d=1/a,h=1/l,o=1/u;return sn.elements[0]*=d,sn.elements[1]*=d,sn.elements[2]*=d,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=o,sn.elements[9]*=o,sn.elements[10]*=o,t.setFromRotationMatrix(sn),i.x=a,i.y=l,i.z=u,this}makePerspective(e,t,i,r,s,a,l=Mn,u=!1){const d=this.elements,h=2*s/(t-e),o=2*s/(i-r),c=(t+e)/(t-e),f=(i+r)/(i-r);let p,g;if(u)p=s/(a-s),g=a*s/(a-s);else if(l===Mn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(l===so)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return d[0]=h,d[4]=0,d[8]=c,d[12]=0,d[1]=0,d[5]=o,d[9]=f,d[13]=0,d[2]=0,d[6]=0,d[10]=p,d[14]=g,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,r,s,a,l=Mn,u=!1){const d=this.elements,h=2/(t-e),o=2/(i-r),c=-(t+e)/(t-e),f=-(i+r)/(i-r);let p,g;if(u)p=1/(a-s),g=a/(a-s);else if(l===Mn)p=-2/(a-s),g=-(a+s)/(a-s);else if(l===so)p=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return d[0]=h,d[4]=0,d[8]=0,d[12]=c,d[1]=0,d[5]=o,d[9]=0,d[13]=f,d[2]=0,d[6]=0,d[10]=p,d[14]=g,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Oi=new U,sn=new ht,zv=new U(0,0,0),Bv=new U(1,1,1),Yn=new U,hs=new U,Xt=new U,nu=new ht,iu=new gr;class $n{constructor(e=0,t=0,i=0,r=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],u=r[1],d=r[5],h=r[9],o=r[2],c=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-o,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-o,f),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-o,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class yd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vv=0;const ru=new U,ki=new gr,Pn=new ht,ps=new U,Mr=new U,Gv=new U,Hv=new gr,su=new U(1,0,0),ou=new U(0,1,0),au=new U(0,0,1),cu={type:"added"},Wv={type:"removed"},zi={type:"childadded",child:null},Oo={type:"childremoved",child:null};class Bt extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new U,t=new $n,i=new gr,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new Fe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ps.copy(e):ps.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Mr,ps,this.up):Pn.lookAt(ps,Mr,this.up),this.quaternion.setFromRotationMatrix(Pn),r&&(Pn.extractRotation(r.matrixWorld),ki.setFromRotationMatrix(Pn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),zi.child=e,this.dispatchEvent(zi),zi.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wv),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Gv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Hv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const u=l.shapes;if(Array.isArray(u))for(let d=0,h=u.length;d<h;d++){const o=u[d];s(e.shapes,o)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let u=0,d=this.material.length;u<d;u++)l.push(s(e.materials,this.material[u]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const u=this.animations[l];r.animations.push(s(e.animations,u))}}if(t){const l=a(e.geometries),u=a(e.materials),d=a(e.textures),h=a(e.images),o=a(e.shapes),c=a(e.skeletons),f=a(e.animations),p=a(e.nodes);l.length>0&&(i.geometries=l),u.length>0&&(i.materials=u),d.length>0&&(i.textures=d),h.length>0&&(i.images=h),o.length>0&&(i.shapes=o),c.length>0&&(i.skeletons=c),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Bt.DEFAULT_UP=new U(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Or extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xv={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const l=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const g of e.hand.values()){const _=t.getJointPose(g,i),m=this._getHandJoint(d,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const h=d.joints["index-finger-tip"],o=d.joints["thumb-tip"],c=h.position.distanceTo(o.position),f=.02,p=.005;d.inputState.pinching&&c>f+p?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&c<=f-p&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Xv)))}return l!==null&&(l.visible=r!==null),u!==null&&(u.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Or;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ms={h:0,s:0,l:0};function zo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Xe.workingColorSpace){if(e=Gc(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=zo(a,s,e+1/3),this.g=zo(a,s,e),this.b=zo(a,s,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Sd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Xe.workingToColorSpace(Ut.copy(this),e),Math.round(Ge(Ut.r*255,0,255))*65536+Math.round(Ge(Ut.g*255,0,255))*256+Math.round(Ge(Ut.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Ut.copy(this),t);const i=Ut.r,r=Ut.g,s=Ut.b,a=Math.max(i,r,s),l=Math.min(i,r,s);let u,d;const h=(l+a)/2;if(l===a)u=0,d=0;else{const o=a-l;switch(d=h<=.5?o/(a+l):o/(2-a-l),a){case i:u=(r-s)/o+(r<s?6:0);break;case r:u=(s-i)/o+2;break;case s:u=(i-r)/o+4;break}u/=6}return e.h=u,e.s=d,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Zt){Xe.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,i=Ut.g,r=Ut.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ms);const i=Wr(jn.h,ms.h,t),r=Wr(jn.s,ms.s,t),s=Wr(jn.l,ms.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Ze;Ze.NAMES=Sd;class Wc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new Wc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $v extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const on=new U,In=new U,Bo=new U,Dn=new U,Bi=new U,Vi=new U,lu=new U,Vo=new U,Go=new U,Ho=new U,Wo=new _t,Xo=new _t,$o=new _t;class en{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),on.subVectors(e,t),r.cross(on);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){on.subVectors(r,t),In.subVectors(i,t),Bo.subVectors(e,t);const a=on.dot(on),l=on.dot(In),u=on.dot(Bo),d=In.dot(In),h=In.dot(Bo),o=a*d-l*l;if(o===0)return s.set(0,0,0),null;const c=1/o,f=(d*u-l*h)*c,p=(a*h-l*u)*c;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,i,r,s,a,l,u){return this.getBarycoord(e,t,i,r,Dn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Dn.x),u.addScaledVector(a,Dn.y),u.addScaledVector(l,Dn.z),u)}static getInterpolatedAttribute(e,t,i,r,s,a){return Wo.setScalar(0),Xo.setScalar(0),$o.setScalar(0),Wo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,i),$o.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wo,s.x),a.addScaledVector(Xo,s.y),a.addScaledVector($o,s.z),a}static isFrontFacing(e,t,i,r){return on.subVectors(i,t),In.subVectors(e,t),on.cross(In).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),In.subVectors(this.a,this.b),on.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return en.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,l;Bi.subVectors(r,i),Vi.subVectors(s,i),Vo.subVectors(e,i);const u=Bi.dot(Vo),d=Vi.dot(Vo);if(u<=0&&d<=0)return t.copy(i);Go.subVectors(e,r);const h=Bi.dot(Go),o=Vi.dot(Go);if(h>=0&&o<=h)return t.copy(r);const c=u*o-h*d;if(c<=0&&u>=0&&h<=0)return a=u/(u-h),t.copy(i).addScaledVector(Bi,a);Ho.subVectors(e,s);const f=Bi.dot(Ho),p=Vi.dot(Ho);if(p>=0&&f<=p)return t.copy(s);const g=f*d-u*p;if(g<=0&&d>=0&&p<=0)return l=d/(d-p),t.copy(i).addScaledVector(Vi,l);const _=h*p-f*o;if(_<=0&&o-h>=0&&f-p>=0)return lu.subVectors(s,r),l=(o-h)/(o-h+(f-p)),t.copy(r).addScaledVector(lu,l);const m=1/(_+g+c);return a=g*m,l=c*m,t.copy(i).addScaledVector(Bi,a).addScaledVector(Vi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ss{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,an):an.fromBufferAttribute(s,a),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_s.copy(i.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),gs.subVectors(this.max,br),Gi.subVectors(e.a,br),Hi.subVectors(e.b,br),Wi.subVectors(e.c,br),Kn.subVectors(Hi,Gi),Jn.subVectors(Wi,Hi),pi.subVectors(Gi,Wi);let t=[0,-Kn.z,Kn.y,0,-Jn.z,Jn.y,0,-pi.z,pi.y,Kn.z,0,-Kn.x,Jn.z,0,-Jn.x,pi.z,0,-pi.x,-Kn.y,Kn.x,0,-Jn.y,Jn.x,0,-pi.y,pi.x,0];return!Zo(t,Gi,Hi,Wi,gs)||(t=[1,0,0,0,1,0,0,0,1],!Zo(t,Gi,Hi,Wi,gs))?!1:(vs.crossVectors(Kn,Jn),t=[vs.x,vs.y,vs.z],Zo(t,Gi,Hi,Wi,gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ln=[new U,new U,new U,new U,new U,new U,new U,new U],an=new U,_s=new ss,Gi=new U,Hi=new U,Wi=new U,Kn=new U,Jn=new U,pi=new U,br=new U,gs=new U,vs=new U,mi=new U;function Zo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){mi.fromArray(n,s);const l=r.x*Math.abs(mi.x)+r.y*Math.abs(mi.y)+r.z*Math.abs(mi.z),u=e.dot(mi),d=t.dot(mi),h=i.dot(mi);if(Math.max(-Math.max(u,d,h),Math.min(u,d,h))>l)return!1}return!0}const yt=new U,xs=new _e;let Zv=0;class Yt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXY(t,xs.x,xs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qe(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array),s=Qe(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}}class Md extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class bd extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ft extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const qv=new ss,Er=new U,qo=new U;class xo{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);const t=Er.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Er,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(qo)),this.expandByPoint(Er.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Yv=0;const jt=new ht,Yo=new Bt,Xi=new U,$t=new ss,wr=new ss,wt=new U;class Vt extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hv(e)?bd:Md)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,i){return jt.makeTranslation(e,t,i),this.applyMatrix4(jt),this}scale(e,t,i){return jt.makeScale(e,t,i),this.applyMatrix4(jt),this}lookAt(e){return Yo.lookAt(e),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];wr.setFromBufferAttribute(l),this.morphTargetsRelative?(wt.addVectors($t.min,wr.min),$t.expandByPoint(wt),wt.addVectors($t.max,wr.max),$t.expandByPoint(wt)):($t.expandByPoint(wr.min),$t.expandByPoint(wr.max))}$t.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){const l=t[s],u=this.morphTargetsRelative;for(let d=0,h=l.count;d<h;d++)wt.fromBufferAttribute(l,d),u&&(Xi.fromBufferAttribute(e,d),wt.add(Xi)),r=Math.max(r,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),l=[],u=[];for(let y=0;y<i.count;y++)l[y]=new U,u[y]=new U;const d=new U,h=new U,o=new U,c=new _e,f=new _e,p=new _e,g=new U,_=new U;function m(y,b,X){d.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),o.fromBufferAttribute(i,X),c.fromBufferAttribute(s,y),f.fromBufferAttribute(s,b),p.fromBufferAttribute(s,X),h.sub(d),o.sub(d),f.sub(c),p.sub(c);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(o,-f.y).multiplyScalar(C),_.copy(o).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),l[y].add(g),l[b].add(g),l[X].add(g),u[y].add(_),u[b].add(_),u[X].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let y=0,b=x.length;y<b;++y){const X=x[y],C=X.start,O=X.count;for(let k=C,H=C+O;k<H;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const E=new U,M=new U,A=new U,w=new U;function R(y){A.fromBufferAttribute(r,y),w.copy(A);const b=l[y];E.copy(b),E.sub(A.multiplyScalar(A.dot(b))).normalize(),M.crossVectors(w,b);const C=M.dot(u[y])<0?-1:1;a.setXYZW(y,E.x,E.y,E.z,C)}for(let y=0,b=x.length;y<b;++y){const X=x[y],C=X.start,O=X.count;for(let k=C,H=C+O;k<H;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,f=i.count;c<f;c++)i.setXYZ(c,0,0,0);const r=new U,s=new U,a=new U,l=new U,u=new U,d=new U,h=new U,o=new U;if(e)for(let c=0,f=e.count;c<f;c+=3){const p=e.getX(c+0),g=e.getX(c+1),_=e.getX(c+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,_),h.subVectors(a,s),o.subVectors(r,s),h.cross(o),l.fromBufferAttribute(i,p),u.fromBufferAttribute(i,g),d.fromBufferAttribute(i,_),l.add(h),u.add(h),d.add(h),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z),i.setXYZ(_,d.x,d.y,d.z)}else for(let c=0,f=t.count;c<f;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),h.subVectors(a,s),o.subVectors(r,s),h.cross(o),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(l,u){const d=l.array,h=l.itemSize,o=l.normalized,c=new d.constructor(u.length*h);let f=0,p=0;for(let g=0,_=u.length;g<_;g++){l.isInterleavedBufferAttribute?f=u[g]*l.data.stride+l.offset:f=u[g]*h;for(let m=0;m<h;m++)c[p++]=d[f++]}return new Yt(c,h,o)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,i=this.index.array,r=this.attributes;for(const l in r){const u=r[l],d=e(u,i);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,o=d.length;h<o;h++){const c=d[h],f=e(c,i);u.push(f)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const u in i){const d=i[u];e.data.attributes[u]=d.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const d=this.morphAttributes[u],h=[];for(let o=0,c=d.length;o<c;o++){const f=d[o];h.push(f.toJSON(e.data))}h.length>0&&(r[u]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const d in r){const h=r[d];this.setAttribute(d,h.clone(t))}const s=e.morphAttributes;for(const d in s){const h=[],o=s[d];for(let c=0,f=o.length;c<f;c++)h.push(o[c].clone(t));this.morphAttributes[d]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,h=a.length;d<h;d++){const o=a[d];this.addGroup(o.start,o.count,o.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new U;class co{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=un(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array),s=Qe(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new co(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Kv=0;class vr extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=tr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=wa,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ea&&(i.blendSrc=this.blendSrc),this.blendDst!==wa&&(i.blendDst=this.blendDst),this.blendEquation!==Mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const l in s){const u=s[l];delete u.metadata,a.push(u)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class hc extends vr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $i;const Tr=new U,Zi=new U,qi=new U,Yi=new _e,Ar=new _e,Ed=new ht,ys=new U,Rr=new U,Ss=new U,uu=new _e,jo=new _e,fu=new _e;class du extends Bt{constructor(e=new hc){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new Vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jv(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new co(i,3,0,!1)),$i.setAttribute("uv",new co(i,2,3,!1))}this.geometry=$i,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zi.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zi.multiplyScalar(-qi.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Ms(ys.set(-.5,-.5,0),qi,a,Zi,r,s),Ms(Rr.set(.5,-.5,0),qi,a,Zi,r,s),Ms(Ss.set(.5,.5,0),qi,a,Zi,r,s),uu.set(0,0),jo.set(1,0),fu.set(1,1);let l=e.ray.intersectTriangle(ys,Rr,Ss,!1,Tr);if(l===null&&(Ms(Rr.set(-.5,.5,0),qi,a,Zi,r,s),jo.set(0,1),l=e.ray.intersectTriangle(ys,Ss,Rr,!1,Tr),l===null))return;const u=e.ray.origin.distanceTo(Tr);u<e.near||u>e.far||t.push({distance:u,point:Tr.clone(),uv:en.getInterpolation(Tr,ys,Rr,Ss,uu,jo,fu,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ms(n,e,t,i,r,s){Yi.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ar.x=s*Yi.x-r*Yi.y,Ar.y=r*Yi.x+s*Yi.y):Ar.copy(Yi),n.copy(e),n.x+=Ar.x,n.y+=Ar.y,n.applyMatrix4(Ed)}const Un=new U,Ko=new U,bs=new U,Qn=new U,Jo=new U,Es=new U,Qo=new U;class wd{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ko.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(Ko);const s=e.distanceTo(t)*.5,a=-this.direction.dot(bs),l=Qn.dot(this.direction),u=-Qn.dot(bs),d=Qn.lengthSq(),h=Math.abs(1-a*a);let o,c,f,p;if(h>0)if(o=a*u-l,c=a*l-u,p=s*h,o>=0)if(c>=-p)if(c<=p){const g=1/h;o*=g,c*=g,f=o*(o+a*c+2*l)+c*(a*o+c+2*u)+d}else c=s,o=Math.max(0,-(a*c+l)),f=-o*o+c*(c+2*u)+d;else c=-s,o=Math.max(0,-(a*c+l)),f=-o*o+c*(c+2*u)+d;else c<=-p?(o=Math.max(0,-(-a*s+l)),c=o>0?-s:Math.min(Math.max(-s,-u),s),f=-o*o+c*(c+2*u)+d):c<=p?(o=0,c=Math.min(Math.max(-s,-u),s),f=c*(c+2*u)+d):(o=Math.max(0,-(a*s+l)),c=o>0?s:Math.min(Math.max(-s,-u),s),f=-o*o+c*(c+2*u)+d);else c=a>0?-s:s,o=Math.max(0,-(a*c+l)),f=-o*o+c*(c+2*u)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,o),r&&r.copy(Ko).addScaledVector(bs,c),f}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const i=Un.dot(this.direction),r=Un.dot(Un)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=i-a,u=i+a;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,l,u;const d=1/this.direction.x,h=1/this.direction.y,o=1/this.direction.z,c=this.origin;return d>=0?(i=(e.min.x-c.x)*d,r=(e.max.x-c.x)*d):(i=(e.max.x-c.x)*d,r=(e.min.x-c.x)*d),h>=0?(s=(e.min.y-c.y)*h,a=(e.max.y-c.y)*h):(s=(e.max.y-c.y)*h,a=(e.min.y-c.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),o>=0?(l=(e.min.z-c.z)*o,u=(e.max.z-c.z)*o):(l=(e.max.z-c.z)*o,u=(e.min.z-c.z)*o),i>u||l>r)||((l>i||i!==i)&&(i=l),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,i,r,s){Jo.subVectors(t,e),Es.subVectors(i,e),Qo.crossVectors(Jo,Es);let a=this.direction.dot(Qo),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Qn.subVectors(this.origin,e);const u=l*this.direction.dot(Es.crossVectors(Qn,Es));if(u<0)return null;const d=l*this.direction.dot(Jo.cross(Qn));if(d<0||u+d>a)return null;const h=-l*Qn.dot(Qo);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fn extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hu=new ht,_i=new wd,ws=new xo,pu=new U,Ts=new U,As=new U,Rs=new U,ea=new U,Cs=new U,mu=new U,Ps=new U;class Ct extends Bt{constructor(e=new Vt,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){Cs.set(0,0,0);for(let u=0,d=s.length;u<d;u++){const h=l[u],o=s[u];h!==0&&(ea.fromBufferAttribute(o,e),a?Cs.addScaledVector(ea,h):Cs.addScaledVector(ea.sub(t),h))}t.add(Cs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ws.copy(i.boundingSphere),ws.applyMatrix4(s),_i.copy(e.ray).recast(e.near),!(ws.containsPoint(_i.origin)===!1&&(_i.intersectSphere(ws,pu)===null||_i.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(hu.copy(s).invert(),_i.copy(e.ray).applyMatrix4(hu),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,l=s.index,u=s.attributes.position,d=s.attributes.uv,h=s.attributes.uv1,o=s.attributes.normal,c=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,g=c.length;p<g;p++){const _=c[p],m=a[_.materialIndex],x=Math.max(_.start,f.start),E=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let M=x,A=E;M<A;M+=3){const w=l.getX(M),R=l.getX(M+1),y=l.getX(M+2);r=Is(this,m,e,i,d,h,o,w,R,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let _=p,m=g;_<m;_+=3){const x=l.getX(_),E=l.getX(_+1),M=l.getX(_+2);r=Is(this,a,e,i,d,h,o,x,E,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let p=0,g=c.length;p<g;p++){const _=c[p],m=a[_.materialIndex],x=Math.max(_.start,f.start),E=Math.min(u.count,Math.min(_.start+_.count,f.start+f.count));for(let M=x,A=E;M<A;M+=3){const w=M,R=M+1,y=M+2;r=Is(this,m,e,i,d,h,o,w,R,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const p=Math.max(0,f.start),g=Math.min(u.count,f.start+f.count);for(let _=p,m=g;_<m;_+=3){const x=_,E=_+1,M=_+2;r=Is(this,a,e,i,d,h,o,x,E,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function Jv(n,e,t,i,r,s,a,l){let u;if(e.side===Gt?u=i.intersectTriangle(a,s,r,!0,l):u=i.intersectTriangle(r,s,a,e.side===ci,l),u===null)return null;Ps.copy(l),Ps.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(Ps);return d<t.near||d>t.far?null:{distance:d,point:Ps.clone(),object:n}}function Is(n,e,t,i,r,s,a,l,u,d){n.getVertexPosition(l,Ts),n.getVertexPosition(u,As),n.getVertexPosition(d,Rs);const h=Jv(n,e,t,i,Ts,As,Rs,mu);if(h){const o=new U;en.getBarycoord(mu,Ts,As,Rs,o),r&&(h.uv=en.getInterpolatedAttribute(r,l,u,d,o,new _e)),s&&(h.uv1=en.getInterpolatedAttribute(s,l,u,d,o,new _e)),a&&(h.normal=en.getInterpolatedAttribute(a,l,u,d,o,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const c={a:l,b:u,c:d,normal:new U,materialIndex:0};en.getNormal(Ts,As,Rs,c.normal),h.face=c,h.barycoord=o}return h}class Qv extends Pt{constructor(e=null,t=1,i=1,r,s,a,l,u,d=Tt,h=Tt,o,c){super(null,a,l,u,d,h,r,s,o,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ta=new U,ex=new U,tx=new Fe;class Si{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ta.subVectors(i,t).cross(ex.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ta),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||tx.getNormalMatrix(e),r=this.coplanarPoint(ta).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new xo,nx=new _e(.5,.5),Ds=new U;class Td{constructor(e=new Si,t=new Si,i=new Si,r=new Si,s=new Si,a=new Si){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mn,i=!1){const r=this.planes,s=e.elements,a=s[0],l=s[1],u=s[2],d=s[3],h=s[4],o=s[5],c=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],x=s[12],E=s[13],M=s[14],A=s[15];if(r[0].setComponents(d-a,f-h,m-p,A-x).normalize(),r[1].setComponents(d+a,f+h,m+p,A+x).normalize(),r[2].setComponents(d+l,f+o,m+g,A+E).normalize(),r[3].setComponents(d-l,f-o,m-g,A-E).normalize(),i)r[4].setComponents(u,c,_,M).normalize(),r[5].setComponents(d-u,f-c,m-_,A-M).normalize();else if(r[4].setComponents(d-u,f-c,m-_,A-M).normalize(),t===Mn)r[5].setComponents(d+u,f+c,m+_,A+M).normalize();else if(t===so)r[5].setComponents(u,c,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);const t=nx.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ds.x=r.normal.x>0?e.max.x:e.min.x,Ds.y=r.normal.y>0?e.max.y:e.min.y,Ds.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ix extends vr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _u=new ht,pc=new wd,Ls=new xo,Us=new U;class rx extends Bt{constructor(e=new Vt,t=new ix){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ls.copy(i.boundingSphere),Ls.applyMatrix4(r),Ls.radius+=s,e.ray.intersectsSphere(Ls)===!1)return;_u.copy(r).invert(),pc.copy(e.ray).applyMatrix4(_u);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,d=i.index,o=i.attributes.position;if(d!==null){const c=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=c,g=f;p<g;p++){const _=d.getX(p);Us.fromBufferAttribute(o,_),gu(Us,_,u,r,e,t,this)}}else{const c=Math.max(0,a.start),f=Math.min(o.count,a.start+a.count);for(let p=c,g=f;p<g;p++)Us.fromBufferAttribute(o,p),gu(Us,p,u,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function gu(n,e,t,i,r,s,a){const l=pc.distanceSqToPoint(n);if(l<t){const u=new U;pc.closestPointToPoint(n,u),u.applyMatrix4(i);const d=r.ray.origin.distanceTo(u);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(l),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ad extends Pt{constructor(e=[],t=Pi,i,r,s,a,l,u,d,h){super(e,t,i,r,s,a,l,u,d,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sx extends Pt{constructor(e,t,i,r,s,a,l,u,d){super(e,t,i,r,s,a,l,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ns extends Pt{constructor(e,t,i=An,r,s,a,l=Tt,u=Tt,d,h=Xn,o=1){if(h!==Xn&&h!==wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:o};super(c,r,s,a,l,u,h,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ox extends ns{constructor(e,t=An,i=Pi,r,s,a=Tt,l=Tt,u,d=Xn){const h={width:e,height:e,depth:1},o=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,l,u,d),this.image=o,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Rd extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Di extends Vt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const u=[],d=[],h=[],o=[];let c=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(u),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(o,2));function p(g,_,m,x,E,M,A,w,R,y,b){const X=M/R,C=A/y,O=M/2,k=A/2,H=w/2,V=R+1,B=y+1;let z=0,ee=0;const K=new U;for(let fe=0;fe<B;fe++){const ge=fe*C-k;for(let he=0;he<V;he++){const Oe=he*X-O;K[g]=Oe*x,K[_]=ge*E,K[m]=H,d.push(K.x,K.y,K.z),K[g]=0,K[_]=0,K[m]=w>0?1:-1,h.push(K.x,K.y,K.z),o.push(he/R),o.push(1-fe/y),z+=1}}for(let fe=0;fe<y;fe++)for(let ge=0;ge<R;ge++){const he=c+ge+V*fe,Oe=c+ge+V*(fe+1),ct=c+(ge+1)+V*(fe+1),at=c+(ge+1)+V*fe;u.push(he,Oe,at),u.push(Oe,ct,at),ee+=6}l.addGroup(f,ee,b),f+=ee,c+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xc extends Vt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ge(r,0,Math.PI*2);const s=[],a=[],l=[],u=[],d=[],h=1/t,o=new U,c=new _e,f=new U,p=new U,g=new U;let _=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:_=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-_,f.z=m*0,g.copy(f),f.normalize(),u.push(f.x,f.y,f.z);break;case e.length-1:u.push(g.x,g.y,g.z);break;default:_=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-_,f.z=m*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),u.push(f.x,f.y,f.z),g.copy(p)}for(let x=0;x<=t;x++){const E=i+x*h*r,M=Math.sin(E),A=Math.cos(E);for(let w=0;w<=e.length-1;w++){o.x=e[w].x*M,o.y=e[w].y,o.z=e[w].x*A,a.push(o.x,o.y,o.z),c.x=x/t,c.y=w/(e.length-1),l.push(c.x,c.y);const R=u[3*w+0]*M,y=u[3*w+1],b=u[3*w+0]*A;d.push(R,y,b)}}for(let x=0;x<t;x++)for(let E=0;E<e.length-1;E++){const M=E+x*e.length,A=M,w=M+e.length,R=M+e.length+1,y=M+1;s.push(A,w,y),s.push(R,y,w)}this.setIndex(s),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2)),this.setAttribute("normal",new Ft(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ai extends Vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,l=Math.floor(i),u=Math.floor(r),d=l+1,h=u+1,o=e/l,c=t/u,f=[],p=[],g=[],_=[];for(let m=0;m<h;m++){const x=m*c-a;for(let E=0;E<d;E++){const M=E*o-s;p.push(M,-x,0),g.push(0,0,1),_.push(E/l),_.push(1-m/u)}}for(let m=0;m<u;m++)for(let x=0;x<l;x++){const E=x+d*m,M=x+d*(m+1),A=x+1+d*(m+1),w=x+1+d*m;f.push(E,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.widthSegments,e.heightSegments)}}class $c extends Vt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const l=[],u=[],d=[],h=[];let o=e;const c=(t-e)/r,f=new U,p=new _e;for(let g=0;g<=r;g++){for(let _=0;_<=i;_++){const m=s+_/i*a;f.x=o*Math.cos(m),f.y=o*Math.sin(m),u.push(f.x,f.y,f.z),d.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}o+=c}for(let g=0;g<r;g++){const _=g*(i+1);for(let m=0;m<i;m++){const x=m+_,E=x,M=x+i+1,A=x+i+2,w=x+1;l.push(E,M,w),l.push(M,A,w)}}this.setIndex(l),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $c(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}function fr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function zt(n){const e={};for(let t=0;t<n.length;t++){const i=fr(n[t]);for(const r in i)e[r]=i[r]}return e}function ax(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const cx={clone:fr,merge:zt};var lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class fx extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dx extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hx extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const na={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(vu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!vu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function vu(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class px{constructor(e,t,i){const r=this;let s=!1,a=0,l=0,u;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,l),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return u?u(h):h},this.setURLModifier=function(h){return u=h,this},this.addHandler=function(h,o){return d.push(h,o),this},this.removeHandler=function(h){const o=d.indexOf(h);return o!==-1&&d.splice(o,2),this},this.getHandler=function(h){for(let o=0,c=d.length;o<c;o+=2){const f=d[o],p=d[o+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const mx=new px;class Zc{constructor(e){this.manager=e!==void 0?e:mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";const ji=new WeakMap;class _x extends Zc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=na.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let o=ji.get(a);o===void 0&&(o=[],ji.set(a,o)),o.push({onLoad:t,onError:r})}return a}const l=es("img");function u(){h(),t&&t(this);const o=ji.get(this)||[];for(let c=0;c<o.length;c++){const f=o[c];f.onLoad&&f.onLoad(this)}ji.delete(this),s.manager.itemEnd(e)}function d(o){h(),r&&r(o),na.remove(`image:${e}`);const c=ji.get(this)||[];for(let f=0;f<c.length;f++){const p=c[f];p.onError&&p.onError(o)}ji.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){l.removeEventListener("load",u,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",u,!1),l.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),na.add(`image:${e}`,l),s.manager.itemStart(e),l.src=e,l}}class gx extends Zc{constructor(e){super(e)}load(e,t,i,r){const s=new Pt,a=new _x(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}const Ns=new U,Fs=new gr,mn=new U;class Pd extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ns,Fs,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ns,Fs,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ns,Fs,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ns,Fs,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ei=new U,xu=new _e,yu=new _e;class Jt extends Pd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,xu,yu),t.subVectors(yu,xu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*i/d,r*=a.width/u,i*=a.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Id extends Pd{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,l=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,l-=h*this.view.offsetY,u=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ki=-90,Ji=1;class vx extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jt(Ki,Ji,e,t);r.layers=this.layers,this.add(r);const s=new Jt(Ki,Ji,e,t);s.layers=this.layers,this.add(s);const a=new Jt(Ki,Ji,e,t);a.layers=this.layers,this.add(a);const l=new Jt(Ki,Ji,e,t);l.layers=this.layers,this.add(l);const u=new Jt(Ki,Ji,e,t);u.layers=this.layers,this.add(u);const d=new Jt(Ki,Ji,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,l,u]=t;for(const d of t)this.remove(d);if(e===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,u,d,h]=this.children,o=e.getRenderTarget(),c=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(o,c,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class xx extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Su(n,e,t,i){const r=yx(i);switch(t){case md:return n*e;case gd:return n*e/r.components*r.byteLength;case Oc:return n*e/r.components*r.byteLength;case lr:return n*e*2/r.components*r.byteLength;case kc:return n*e*2/r.components*r.byteLength;case _d:return n*e*3/r.components*r.byteLength;case fn:return n*e*4/r.components*r.byteLength;case zc:return n*e*4/r.components*r.byteLength;case $s:case Zs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qs:case Ys:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Na:case Oa:return Math.max(n,16)*Math.max(e,8)/4;case Ua:case Fa:return Math.max(n,8)*Math.max(e,8)/2;case ka:case za:case Va:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ba:case Ha:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sc:case oc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cc:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yx(n){switch(n){case Qt:case fd:return{byteLength:1,components:1};case Jr:case dd:case Wn:return{byteLength:2,components:1};case Nc:case Fc:return{byteLength:2,components:4};case An:case Uc:case Sn:return{byteLength:4,components:1};case hd:case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);function Dd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Sx(n){const e=new WeakMap;function t(l,u){const d=l.array,h=l.usage,o=d.byteLength,c=n.createBuffer();n.bindBuffer(u,c),n.bufferData(u,d,h),l.onUploadCallback();let f;if(d instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=n.HALF_FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=n.SHORT;else if(d instanceof Uint32Array)f=n.UNSIGNED_INT;else if(d instanceof Int32Array)f=n.INT;else if(d instanceof Int8Array)f=n.BYTE;else if(d instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:c,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:o}}function i(l,u,d){const h=u.array,o=u.updateRanges;if(n.bindBuffer(d,l),o.length===0)n.bufferSubData(d,0,h);else{o.sort((f,p)=>f.start-p.start);let c=0;for(let f=1;f<o.length;f++){const p=o[c],g=o[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++c,o[c]=g)}o.length=c+1;for(let f=0,p=o.length;f<p;f++){const g=o[f];n.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function a(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,u),d.version=l.version}}return{get:r,remove:s,update:a}}var Mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rx=`#ifdef USE_AOMAP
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
#endif`,Cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Px=`#ifdef USE_BATCHING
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
#endif`,Ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xx=`#define PI 3.141592653589793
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
} // validated`,$x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ly=`#ifdef USE_GRADIENTMAP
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
}`,uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xy=`PhysicalMaterial material;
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
#endif`,yy=`uniform sampler2D dfgLUT;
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
}`,Sy=`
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iy=`#if defined( USE_POINTS_UV )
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
#endif`,Dy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`#ifdef USE_MORPHTARGETS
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
#endif`,ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,By=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wy=`#ifdef USE_NORMALMAP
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
#endif`,Xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oS=`float getShadowMask() {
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
}`,aS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cS=`#ifdef USE_SKINNING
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
#endif`,lS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uS=`#ifdef USE_SKINNING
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
#endif`,fS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mS=`#ifdef USE_TRANSMISSION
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
#endif`,_S=`#ifdef USE_TRANSMISSION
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const SS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MS=`uniform sampler2D t2D;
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ES=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`#include <common>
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
}`,RS=`#if DEPTH_PACKING == 3200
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
}`,CS=`#define DISTANCE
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
}`,PS=`#define DISTANCE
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`uniform float scale;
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
}`,US=`uniform vec3 diffuse;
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
}`,NS=`#include <common>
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
}`,FS=`uniform vec3 diffuse;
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
}`,OS=`#define LAMBERT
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
}`,kS=`#define LAMBERT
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
}`,zS=`#define MATCAP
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
}`,BS=`#define MATCAP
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
}`,VS=`#define NORMAL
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
}`,GS=`#define NORMAL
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
}`,HS=`#define PHONG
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
}`,WS=`#define PHONG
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
}`,XS=`#define STANDARD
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
}`,$S=`#define STANDARD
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
}`,ZS=`#define TOON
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
}`,qS=`#define TOON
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
}`,YS=`uniform float size;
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
}`,jS=`uniform vec3 diffuse;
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
}`,KS=`#include <common>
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
}`,JS=`uniform vec3 color;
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
}`,QS=`uniform float rotation;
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
}`,eM=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Mx,alphahash_pars_fragment:bx,alphamap_fragment:Ex,alphamap_pars_fragment:wx,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Rx,aomap_pars_fragment:Cx,batching_pars_vertex:Px,batching_vertex:Ix,begin_vertex:Dx,beginnormal_vertex:Lx,bsdfs:Ux,iridescence_fragment:Nx,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:kx,clipping_planes_pars_vertex:zx,clipping_planes_vertex:Bx,color_fragment:Vx,color_pars_fragment:Gx,color_pars_vertex:Hx,color_vertex:Wx,common:Xx,cube_uv_reflection_fragment:$x,defaultnormal_vertex:Zx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:jx,emissivemap_pars_fragment:Kx,colorspace_fragment:Jx,colorspace_pars_fragment:Qx,envmap_fragment:ey,envmap_common_pars_fragment:ty,envmap_pars_fragment:ny,envmap_pars_vertex:iy,envmap_physical_pars_fragment:py,envmap_vertex:ry,fog_vertex:sy,fog_pars_vertex:oy,fog_fragment:ay,fog_pars_fragment:cy,gradientmap_pars_fragment:ly,lightmap_pars_fragment:uy,lights_lambert_fragment:fy,lights_lambert_pars_fragment:dy,lights_pars_begin:hy,lights_toon_fragment:my,lights_toon_pars_fragment:_y,lights_phong_fragment:gy,lights_phong_pars_fragment:vy,lights_physical_fragment:xy,lights_physical_pars_fragment:yy,lights_fragment_begin:Sy,lights_fragment_maps:My,lights_fragment_end:by,logdepthbuf_fragment:Ey,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ty,logdepthbuf_vertex:Ay,map_fragment:Ry,map_pars_fragment:Cy,map_particle_fragment:Py,map_particle_pars_fragment:Iy,metalnessmap_fragment:Dy,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Uy,morphcolor_vertex:Ny,morphnormal_vertex:Fy,morphtarget_pars_vertex:Oy,morphtarget_vertex:ky,normal_fragment_begin:zy,normal_fragment_maps:By,normal_pars_fragment:Vy,normal_pars_vertex:Gy,normal_vertex:Hy,normalmap_pars_fragment:Wy,clearcoat_normal_fragment_begin:Xy,clearcoat_normal_fragment_maps:$y,clearcoat_pars_fragment:Zy,iridescence_pars_fragment:qy,opaque_fragment:Yy,packing:jy,premultiplied_alpha_fragment:Ky,project_vertex:Jy,dithering_fragment:Qy,dithering_pars_fragment:eS,roughnessmap_fragment:tS,roughnessmap_pars_fragment:nS,shadowmap_pars_fragment:iS,shadowmap_pars_vertex:rS,shadowmap_vertex:sS,shadowmask_pars_fragment:oS,skinbase_vertex:aS,skinning_pars_vertex:cS,skinning_vertex:lS,skinnormal_vertex:uS,specularmap_fragment:fS,specularmap_pars_fragment:dS,tonemapping_fragment:hS,tonemapping_pars_fragment:pS,transmission_fragment:mS,transmission_pars_fragment:_S,uv_pars_fragment:gS,uv_pars_vertex:vS,uv_vertex:xS,worldpos_vertex:yS,background_vert:SS,background_frag:MS,backgroundCube_vert:bS,backgroundCube_frag:ES,cube_vert:wS,cube_frag:TS,depth_vert:AS,depth_frag:RS,distance_vert:CS,distance_frag:PS,equirect_vert:IS,equirect_frag:DS,linedashed_vert:LS,linedashed_frag:US,meshbasic_vert:NS,meshbasic_frag:FS,meshlambert_vert:OS,meshlambert_frag:kS,meshmatcap_vert:zS,meshmatcap_frag:BS,meshnormal_vert:VS,meshnormal_frag:GS,meshphong_vert:HS,meshphong_frag:WS,meshphysical_vert:XS,meshphysical_frag:$S,meshtoon_vert:ZS,meshtoon_frag:qS,points_vert:YS,points_frag:jS,shadow_vert:KS,shadow_frag:JS,sprite_vert:QS,sprite_frag:eM},ae={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},vn={basic:{uniforms:zt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:zt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:zt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:zt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:zt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:zt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:zt([ae.points,ae.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:zt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:zt([ae.common,ae.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:zt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:zt([ae.sprite,ae.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:zt([ae.common,ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:zt([ae.lights,ae.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};vn.physical={uniforms:zt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Os={r:0,b:0,g:0},vi=new $n,tM=new ht;function nM(n,e,t,i,r,s){const a=new Ze(0);let l=r===!0?0:1,u,d,h=null,o=0,c=null;function f(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){const M=x.backgroundBlurriness>0;E=e.get(E,M)}return E}function p(x){let E=!1;const M=f(x);M===null?_(a,l):M&&M.isColor&&(_(M,1),E=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,E){const M=f(E);M&&(M.isCubeTexture||M.mapping===vo)?(d===void 0&&(d=new Ct(new Di(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:fr(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),vi.copy(E.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(tM.makeRotationFromEuler(vi)),d.material.toneMapped=Xe.getTransfer(M.colorSpace)!==Je,(h!==M||o!==M.version||c!==n.toneMapping)&&(d.material.needsUpdate=!0,h=M,o=M.version,c=n.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new Ct(new Ai(2,2),new dn({name:"BackgroundMaterial",uniforms:fr(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=Xe.getTransfer(M.colorSpace)!==Je,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||o!==M.version||c!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,o=M.version,c=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function _(x,E){x.getRGB(Os,Cd(n)),t.buffers.color.setClear(Os.r,Os.g,Os.b,E,s)}function m(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),l=E,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,_(a,l)},render:p,addToRenderList:g,dispose:m}}function iM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,a=!1;function l(C,O,k,H,V){let B=!1;const z=o(C,H,k,O);s!==z&&(s=z,d(s.object)),B=f(C,H,k,V),B&&p(C,H,k,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(C,O,k,H),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function u(){return n.createVertexArray()}function d(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function o(C,O,k,H){const V=H.wireframe===!0;let B=i[O.id];B===void 0&&(B={},i[O.id]=B);const z=C.isInstancedMesh===!0?C.id:0;let ee=B[z];ee===void 0&&(ee={},B[z]=ee);let K=ee[k.id];K===void 0&&(K={},ee[k.id]=K);let fe=K[V];return fe===void 0&&(fe=c(u()),K[V]=fe),fe}function c(C){const O=[],k=[],H=[];for(let V=0;V<t;V++)O[V]=0,k[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:H,object:C,attributes:{},index:null}}function f(C,O,k,H){const V=s.attributes,B=O.attributes;let z=0;const ee=k.getAttributes();for(const K in ee)if(ee[K].location>=0){const ge=V[K];let he=B[K];if(he===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),ge===void 0||ge.attribute!==he||he&&ge.data!==he.data)return!0;z++}return s.attributesNum!==z||s.index!==H}function p(C,O,k,H){const V={},B=O.attributes;let z=0;const ee=k.getAttributes();for(const K in ee)if(ee[K].location>=0){let ge=B[K];ge===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor));const he={};he.attribute=ge,ge&&ge.data&&(he.data=ge.data),V[K]=he,z++}s.attributes=V,s.attributesNum=z,s.index=H}function g(){const C=s.newAttributes;for(let O=0,k=C.length;O<k;O++)C[O]=0}function _(C){m(C,0)}function m(C,O){const k=s.newAttributes,H=s.enabledAttributes,V=s.attributeDivisors;k[C]=1,H[C]===0&&(n.enableVertexAttribArray(C),H[C]=1),V[C]!==O&&(n.vertexAttribDivisor(C,O),V[C]=O)}function x(){const C=s.newAttributes,O=s.enabledAttributes;for(let k=0,H=O.length;k<H;k++)O[k]!==C[k]&&(n.disableVertexAttribArray(k),O[k]=0)}function E(C,O,k,H,V,B,z){z===!0?n.vertexAttribIPointer(C,O,k,V,B):n.vertexAttribPointer(C,O,k,H,V,B)}function M(C,O,k,H){g();const V=H.attributes,B=k.getAttributes(),z=O.defaultAttributeValues;for(const ee in B){const K=B[ee];if(K.location>=0){let fe=V[ee];if(fe===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),fe!==void 0){const ge=fe.normalized,he=fe.itemSize,Oe=e.get(fe);if(Oe===void 0)continue;const ct=Oe.buffer,at=Oe.type,q=Oe.bytesPerElement,ie=at===n.INT||at===n.UNSIGNED_INT||fe.gpuType===Uc;if(fe.isInterleavedBufferAttribute){const oe=fe.data,Ne=oe.stride,Ce=fe.offset;if(oe.isInstancedInterleavedBuffer){for(let Ie=0;Ie<K.locationSize;Ie++)m(K.location+Ie,oe.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ie=0;Ie<K.locationSize;Ie++)_(K.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Ie=0;Ie<K.locationSize;Ie++)E(K.location+Ie,he/K.locationSize,at,ge,Ne*q,(Ce+he/K.locationSize*Ie)*q,ie)}else{if(fe.isInstancedBufferAttribute){for(let oe=0;oe<K.locationSize;oe++)m(K.location+oe,fe.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let oe=0;oe<K.locationSize;oe++)_(K.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let oe=0;oe<K.locationSize;oe++)E(K.location+oe,he/K.locationSize,at,ge,he*q,he/K.locationSize*oe*q,ie)}}else if(z!==void 0){const ge=z[ee];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(K.location,ge);break;case 3:n.vertexAttrib3fv(K.location,ge);break;case 4:n.vertexAttrib4fv(K.location,ge);break;default:n.vertexAttrib1fv(K.location,ge)}}}}x()}function A(){b();for(const C in i){const O=i[C];for(const k in O){const H=O[k];for(const V in H){const B=H[V];for(const z in B)h(B[z].object),delete B[z];delete H[V]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const O=i[C.id];for(const k in O){const H=O[k];for(const V in H){const B=H[V];for(const z in B)h(B[z].object),delete B[z];delete H[V]}}delete i[C.id]}function R(C){for(const O in i){const k=i[O];for(const H in k){const V=k[H];if(V[C.id]===void 0)continue;const B=V[C.id];for(const z in B)h(B[z].object),delete B[z];delete V[C.id]}}}function y(C){for(const O in i){const k=i[O],H=C.isInstancedMesh===!0?C.id:0,V=k[H];if(V!==void 0){for(const B in V){const z=V[B];for(const ee in z)h(z[ee].object),delete z[ee];delete V[B]}delete k[H],Object.keys(k).length===0&&delete i[O]}}}function b(){X(),a=!0,s!==r&&(s=r,d(s.object))}function X(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:b,resetDefaultState:X,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:_,disableUnusedAttributes:x}}function rM(n,e,t){let i;function r(d){i=d}function s(d,h){n.drawArrays(i,d,h),t.update(h,i,1)}function a(d,h,o){o!==0&&(n.drawArraysInstanced(i,d,h,o),t.update(h,i,o))}function l(d,h,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,h,0,o);let f=0;for(let p=0;p<o;p++)f+=h[p];t.update(f,i,1)}function u(d,h,o,c){if(o===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)a(d[p],h[p],c[p]);else{f.multiDrawArraysInstancedWEBGL(i,d,0,h,0,c,0,o);let p=0;for(let g=0;g<o;g++)p+=h[g]*c[g];t.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function sM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==fn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){const y=R===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Qt&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Sn&&!y)}function u(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const h=u(d);h!==d&&(De("WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);const o=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:o,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:w}}function oM(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Si,l=new Fe,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(o,c){const f=o.length!==0||c||i!==0||r;return r=c,i=o.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(o,c){t=h(o,c,0)},this.setState=function(o,c,f){const p=o.clippingPlanes,g=o.clipIntersection,_=o.clipShadows,m=n.get(o);if(!r||p===null||p.length===0||s&&!_)s?h(null):d();else{const x=s?0:i,E=x*4;let M=m.clippingState||null;u.value=M,M=h(p,c,E,f);for(let A=0;A!==E;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(o,c,f,p){const g=o!==null?o.length:0;let _=null;if(g!==0){if(_=u.value,p!==!0||_===null){const m=f+g*4,x=c.matrixWorldInverse;l.getNormalMatrix(x),(_===null||_.length<m)&&(_=new Float32Array(m));for(let E=0,M=f;E!==g;++E,M+=4)a.copy(o[E]).applyMatrix4(x,l),a.normal.toArray(_,M),_[M+3]=a.constant}u.value=_,u.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}const si=4,Mu=[.125,.215,.35,.446,.526,.582],bi=20,aM=256,Cr=new Id,bu=new Ze;let ia=null,ra=0,sa=0,oa=!1;const cM=new U;class Eu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:l=cM}=s;ia=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,i,r,u,l),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ia,ra,sa),this._renderer.xr.enabled=oa,e.scissorTest=!1,Qi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ia=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Wn,format:fn,colorSpace:ur,depthBuffer:!1},r=wu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=lM(s)),this._blurMaterial=fM(s,e,t),this._ggxMaterial=uM(s,e,t)}return r}_compileMaterial(e){const t=new Ct(new Vt,e);this._renderer.compile(t,Cr)}_sceneToCubeUV(e,t,i,r,s){const u=new Jt(90,1,t,i),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],o=this._renderer,c=o.autoClear,f=o.toneMapping;o.getClearColor(bu),o.toneMapping=En,o.autoClear=!1,o.state.buffers.depth.getReversed()&&(o.setRenderTarget(r),o.clearDepth(),o.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ct(new Di,new Fn({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,_=g.material;let m=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,m=!0):(_.color.copy(bu),m=!0);for(let E=0;E<6;E++){const M=E%3;M===0?(u.up.set(0,d[E],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+h[E],s.y,s.z)):M===1?(u.up.set(0,0,d[E]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+h[E],s.z)):(u.up.set(0,d[E],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+h[E]));const A=this._cubeSize;Qi(r,M*A,E>2?A:0,A,A),o.setRenderTarget(r),m&&o.render(g,u),o.render(e,u)}o.toneMapping=f,o.autoClear=c,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Pi||e.mapping===cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const l=s.uniforms;l.envMap.value=e;const u=this._cubeSize;Qi(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(a,Cr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[i];l.material=a;const u=a.uniforms,d=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),o=Math.sqrt(d*d-h*h),c=0+d*1.25,f=o*c,{_lodMax:p}=this,g=this._sizeLods[i],_=3*g*(i>p-si?i-p+si:0),m=4*(this._cubeSize-g);u.envMap.value=e.texture,u.roughness.value=f,u.mipInt.value=p-t,Qi(s,_,m,3*g,2*g),r.setRenderTarget(s),r.render(l,Cr),u.envMap.value=s.texture,u.roughness.value=0,u.mipInt.value=p-i,Qi(e,_,m,3*g,2*g),r.setRenderTarget(e),r.render(l,Cr)}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,l){const u=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&We("blur direction must be either latitudinal or longitudinal!");const h=3,o=this._lodMeshes[r];o.material=d;const c=d.uniforms,f=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bi-1),g=s/p,_=isFinite(s)?1+Math.floor(h*g):bi;_>bi&&De(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${bi}`);const m=[];let x=0;for(let R=0;R<bi;++R){const y=R/g,b=Math.exp(-y*y/2);m.push(b),R===0?x+=b:R<_&&(x+=2*b)}for(let R=0;R<m.length;R++)m[R]=m[R]/x;c.envMap.value=e.texture,c.samples.value=_,c.weights.value=m,c.latitudinal.value=a==="latitudinal",l&&(c.poleAxis.value=l);const{_lodMax:E}=this;c.dTheta.value=p,c.mipInt.value=E-i;const M=this._sizeLods[r],A=3*M*(r>E-si?r-E+si:0),w=4*(this._cubeSize-M);Qi(t,A,w,3*M,2*M),u.setRenderTarget(t),u.render(o,Cr)}}function lM(n){const e=[],t=[],i=[];let r=n;const s=n-si+1+Mu.length;for(let a=0;a<s;a++){const l=Math.pow(2,r);e.push(l);let u=1/l;a>n-si?u=Mu[a-n+si-1]:a===0&&(u=0),t.push(u);const d=1/(l-2),h=-d,o=1+d,c=[h,h,o,h,o,o,h,h,o,o,h,o],f=6,p=6,g=3,_=2,m=1,x=new Float32Array(g*p*f),E=new Float32Array(_*p*f),M=new Float32Array(m*p*f);for(let w=0;w<f;w++){const R=w%3*2/3-1,y=w>2?0:-1,b=[R,y,0,R+2/3,y,0,R+2/3,y+1,0,R,y,0,R+2/3,y+1,0,R,y+1,0];x.set(b,g*p*w),E.set(c,_*p*w);const X=[w,w,w,w,w,w];M.set(X,m*p*w)}const A=new Vt;A.setAttribute("position",new Yt(x,g)),A.setAttribute("uv",new Yt(E,_)),A.setAttribute("faceIndex",new Yt(M,m)),i.push(new Ct(A,null)),r>si&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function wu(n,e,t){const i=new wn(n,e,t);return i.texture.mapping=vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qi(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function uM(n,e,t){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:aM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function fM(n,e,t){const i=new Float32Array(bi),r=new U(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Tu(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Au(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function yo(){return`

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
	`}class Ld extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ad(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Di(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:Bn});s.uniforms.tEquirect.value=t;const a=new Ct(r,s),l=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Nt),new vx(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function dM(n){let e=new WeakMap,t=new WeakMap,i=null;function r(c,f=!1){return c==null?null:f?a(c):s(c)}function s(c){if(c&&c.isTexture){const f=c.mapping;if(f===Po||f===Io)if(e.has(c)){const p=e.get(c).texture;return l(p,c.mapping)}else{const p=c.image;if(p&&p.height>0){const g=new Ld(p.height);return g.fromEquirectangularTexture(n,c),e.set(c,g),c.addEventListener("dispose",d),l(g.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture){const f=c.mapping,p=f===Po||f===Io,g=f===Pi||f===cr;if(p||g){let _=t.get(c);const m=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new Eu(n)),_=p?i.fromEquirectangular(c,_):i.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),_.texture;if(_!==void 0)return _.texture;{const x=c.image;return p&&x&&x.height>0||g&&x&&u(x)?(i===null&&(i=new Eu(n)),_=p?i.fromEquirectangular(c):i.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),c.addEventListener("dispose",h),_.texture):null}}}return c}function l(c,f){return f===Po?c.mapping=Pi:f===Io&&(c.mapping=cr),c}function u(c){let f=0;const p=6;for(let g=0;g<p;g++)c[g]!==void 0&&f++;return f===p}function d(c){const f=c.target;f.removeEventListener("dispose",d);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(c){const f=c.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function o(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:o}}function hM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ao("WebGLRenderer: "+i+" extension not supported."),r}}}function pM(n,e,t,i){const r={},s=new WeakMap;function a(o){const c=o.target;c.index!==null&&e.remove(c.index);for(const p in c.attributes)e.remove(c.attributes[p]);c.removeEventListener("dispose",a),delete r[c.id];const f=s.get(c);f&&(e.remove(f),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function l(o,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c}function u(o){const c=o.attributes;for(const f in c)e.update(c[f],n.ARRAY_BUFFER)}function d(o){const c=[],f=o.index,p=o.attributes.position;let g=0;if(p===void 0)return;if(f!==null){const x=f.array;g=f.version;for(let E=0,M=x.length;E<M;E+=3){const A=x[E+0],w=x[E+1],R=x[E+2];c.push(A,w,w,R,R,A)}}else{const x=p.array;g=p.version;for(let E=0,M=x.length/3-1;E<M;E+=3){const A=E+0,w=E+1,R=E+2;c.push(A,w,w,R,R,A)}}const _=new(p.count>=65535?bd:Md)(c,1);_.version=g;const m=s.get(o);m&&e.remove(m),s.set(o,_)}function h(o){const c=s.get(o);if(c){const f=o.index;f!==null&&c.version<f.version&&d(o)}else d(o);return s.get(o)}return{get:l,update:u,getWireframeAttribute:h}}function mM(n,e,t){let i;function r(c){i=c}let s,a;function l(c){s=c.type,a=c.bytesPerElement}function u(c,f){n.drawElements(i,f,s,c*a),t.update(f,i,1)}function d(c,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,c*a,p),t.update(f,i,p))}function h(c,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,c,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];t.update(_,i,1)}function o(c,f,p,g){if(p===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<c.length;m++)d(c[m]/a,f[m],g[m]);else{_.multiDrawElementsInstancedWEBGL(i,f,0,s,c,0,g,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x]*g[x];t.update(m,i,1)}}this.setMode=r,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=o}function _M(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function gM(n,e,t){const i=new WeakMap,r=new _t;function s(a,l,u){const d=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,o=h!==void 0?h.length:0;let c=i.get(l);if(c===void 0||c.count!==o){let b=function(){R.dispose(),i.delete(l),l.removeEventListener("dispose",b)};c!==void 0&&c.texture.dispose();const f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],x=l.morphAttributes.color||[];let E=0;f===!0&&(E=1),p===!0&&(E=2),g===!0&&(E=3);let M=l.attributes.position.count*E,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*A*4*o),R=new xd(w,M,A,o);R.type=Sn,R.needsUpdate=!0;const y=E*4;for(let X=0;X<o;X++){const C=_[X],O=m[X],k=x[X],H=M*A*4*X;for(let V=0;V<C.count;V++){const B=V*y;f===!0&&(r.fromBufferAttribute(C,V),w[H+B+0]=r.x,w[H+B+1]=r.y,w[H+B+2]=r.z,w[H+B+3]=0),p===!0&&(r.fromBufferAttribute(O,V),w[H+B+4]=r.x,w[H+B+5]=r.y,w[H+B+6]=r.z,w[H+B+7]=0),g===!0&&(r.fromBufferAttribute(k,V),w[H+B+8]=r.x,w[H+B+9]=r.y,w[H+B+10]=r.z,w[H+B+11]=k.itemSize===4?r.w:1)}}c={count:o,texture:R,size:new _e(M,A)},i.set(l,c),l.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<d.length;g++)f+=d[g];const p=l.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",c.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:s}}function vM(n,e,t,i,r){let s=new WeakMap;function a(d){const h=r.render.frame,o=d.geometry,c=e.get(d,o);if(s.get(c)!==h&&(e.update(c),s.set(c,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),s.get(d)!==h&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),s.set(d,h))),d.isSkinnedMesh){const f=d.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return c}function l(){s=new WeakMap}function u(d){const h=d.target;h.removeEventListener("dispose",u),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}const xM={[id]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[sd]:"CINEON_TONE_MAPPING",[od]:"ACES_FILMIC_TONE_MAPPING",[cd]:"AGX_TONE_MAPPING",[ld]:"NEUTRAL_TONE_MAPPING",[ad]:"CUSTOM_TONE_MAPPING"};function yM(n,e,t,i,r){const s=new wn(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),a=new wn(e,t,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Vt;l.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ft([0,2,0,0,2,0],2));const u=new fx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(l,u),h=new Id(-1,1,1,-1,0,1);let o=null,c=null,f=!1,p,g=null,_=[],m=!1;this.setSize=function(x,E){s.setSize(x,E),a.setSize(x,E);for(let M=0;M<_.length;M++){const A=_[M];A.setSize&&A.setSize(x,E)}},this.setEffects=function(x){_=x,m=_.length>0&&_[0].isRenderPass===!0;const E=s.width,M=s.height;for(let A=0;A<_.length;A++){const w=_[A];w.setSize&&w.setSize(E,M)}},this.begin=function(x,E){if(f||x.toneMapping===En&&_.length===0)return!1;if(g=E,E!==null){const M=E.width,A=E.height;(s.width!==M||s.height!==A)&&this.setSize(M,A)}return m===!1&&x.setRenderTarget(s),p=x.toneMapping,x.toneMapping=En,!0},this.hasRenderPass=function(){return m},this.end=function(x,E){x.toneMapping=p,f=!0;let M=s,A=a;for(let w=0;w<_.length;w++){const R=_[w];if(R.enabled!==!1&&(R.render(x,A,M,E),R.needsSwap!==!1)){const y=M;M=A,A=y}}if(o!==x.outputColorSpace||c!==x.toneMapping){o=x.outputColorSpace,c=x.toneMapping,u.defines={},Xe.getTransfer(o)===Je&&(u.defines.SRGB_TRANSFER="");const w=xM[c];w&&(u.defines[w]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(g),x.render(d,h),g=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),a.dispose(),l.dispose(),u.dispose()}}const Ud=new Pt,mc=new ns(1,1),Nd=new xd,Fd=new kv,Od=new Ad,Ru=[],Cu=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Du=new Float32Array(4);function xr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ru[r];if(s===void 0&&(s=new Float32Array(r),Ru[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(s,l)}return s}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function So(n,e){let t=Cu[e];t===void 0&&(t=new Int32Array(e),Cu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function SM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function MM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),Mt(t,e)}}function bM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),Mt(t,e)}}function EM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),Mt(t,e)}}function wM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,i))return;Du.set(i),n.uniformMatrix2fv(this.addr,!1,Du),Mt(t,i)}}function TM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,i))return;Iu.set(i),n.uniformMatrix3fv(this.addr,!1,Iu),Mt(t,i)}}function AM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,i))return;Pu.set(i),n.uniformMatrix4fv(this.addr,!1,Pu),Mt(t,i)}}function RM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function CM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),Mt(t,e)}}function PM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),Mt(t,e)}}function IM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),Mt(t,e)}}function DM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function LM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),Mt(t,e)}}function UM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),Mt(t,e)}}function NM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),Mt(t,e)}}function FM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(mc.compareFunction=t.isReversedDepthBuffer()?Vc:Bc,s=mc):s=Ud,t.setTexture2D(e||s,r)}function OM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Fd,r)}function kM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Od,r)}function zM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Nd,r)}function BM(n){switch(n){case 5126:return SM;case 35664:return MM;case 35665:return bM;case 35666:return EM;case 35674:return wM;case 35675:return TM;case 35676:return AM;case 5124:case 35670:return RM;case 35667:case 35671:return CM;case 35668:case 35672:return PM;case 35669:case 35673:return IM;case 5125:return DM;case 36294:return LM;case 36295:return UM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return zM}}function VM(n,e){n.uniform1fv(this.addr,e)}function GM(n,e){const t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function HM(n,e){const t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function WM(n,e){const t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function XM(n,e){const t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $M(n,e){const t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ZM(n,e){const t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qM(n,e){n.uniform1iv(this.addr,e)}function YM(n,e){n.uniform2iv(this.addr,e)}function jM(n,e){n.uniform3iv(this.addr,e)}function KM(n,e){n.uniform4iv(this.addr,e)}function JM(n,e){n.uniform1uiv(this.addr,e)}function QM(n,e){n.uniform2uiv(this.addr,e)}function eb(n,e){n.uniform3uiv(this.addr,e)}function tb(n,e){n.uniform4uiv(this.addr,e)}function nb(n,e,t){const i=this.cache,r=e.length,s=So(t,r);St(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=mc:a=Ud;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||a,s[l])}function ib(n,e,t){const i=this.cache,r=e.length,s=So(t,r);St(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Fd,s[a])}function rb(n,e,t){const i=this.cache,r=e.length,s=So(t,r);St(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Od,s[a])}function sb(n,e,t){const i=this.cache,r=e.length,s=So(t,r);St(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Nd,s[a])}function ob(n){switch(n){case 5126:return VM;case 35664:return GM;case 35665:return HM;case 35666:return WM;case 35674:return XM;case 35675:return $M;case 35676:return ZM;case 5124:case 35670:return qM;case 35667:case 35671:return YM;case 35668:case 35672:return jM;case 35669:case 35673:return KM;case 5125:return JM;case 36294:return QM;case 36295:return eb;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return sb}}class ab{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=BM(t.type)}}class cb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ob(t.type)}}class lb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,t[l.id],i)}}}const aa=/(\w+)(\])?(\[|\.)?/g;function Lu(n,e){n.seq.push(e),n.map[e.id]=e}function ub(n,e,t){const i=n.name,r=i.length;for(aa.lastIndex=0;;){const s=aa.exec(i),a=aa.lastIndex;let l=s[1];const u=s[2]==="]",d=s[3];if(u&&(l=l|0),d===void 0||d==="["&&a+2===r){Lu(t,d===void 0?new ab(l,n,e):new cb(l,n,e));break}else{let o=t.map[l];o===void 0&&(o=new lb(l),Lu(t,o)),t=o}}}class js{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);ub(l,u,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const l=t[s],u=i[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Uu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const fb=37297;let db=0;function hb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const Nu=new Fe;function pb(n){Xe._getMatrix(Nu,Xe.workingColorSpace,n);const e=`mat3( ${Nu.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(n)){case ro:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+hb(n.getShaderSource(e),l)}else return s}function mb(n,e){const t=pb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const _b={[id]:"Linear",[rd]:"Reinhard",[sd]:"Cineon",[od]:"ACESFilmic",[cd]:"AgX",[ld]:"Neutral",[ad]:"Custom"};function gb(n,e){const t=_b[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ks=new U;function vb(){Xe.getLuminanceCoefficients(ks);const n=ks.x.toFixed(4),e=ks.y.toFixed(4),t=ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function yb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function kr(n){return n!==""}function Ou(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ku(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(Mb,Eb)}const bb=new Map;function Eb(n,e){let t=ke[e];if(t===void 0){const i=bb.get(e);if(i!==void 0)t=ke[i],De('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _c(t)}const wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(n){return n.replace(wb,Tb)}function Tb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Ab={[Xs]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Rb(n){return Ab[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cb={[Pi]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[vo]:"ENVMAP_TYPE_CUBE_UV"};function Pb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Cb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Ib={[cr]:"ENVMAP_MODE_REFRACTION"};function Db(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ib[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lb={[nd]:"ENVMAP_BLENDING_MULTIPLY",[tv]:"ENVMAP_BLENDING_MIX",[nv]:"ENVMAP_BLENDING_ADD"};function Ub(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lb[n.combine]||"ENVMAP_BLENDING_NONE"}function Nb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Fb(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,l=t.fragmentShader;const u=Rb(t),d=Pb(t),h=Db(t),o=Ub(t),c=Nb(t),f=xb(t),p=yb(s),g=r.createProgram();let _,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(kr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(_=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMap?"#define "+o:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?ke.tonemapping_pars_fragment:"",t.toneMapping!==En?gb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,mb("linearToOutputTexel",t.outputColorSpace),vb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=_c(a),a=Ou(a,t),a=ku(a,t),l=_c(l),l=Ou(l,t),l=ku(l,t),a=zu(a),l=zu(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=x+_+a,M=x+m+l,A=Uu(r,r.VERTEX_SHADER,E),w=Uu(r,r.FRAGMENT_SHADER,M);r.attachShader(g,A),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(C){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(g)||"",k=r.getShaderInfoLog(A)||"",H=r.getShaderInfoLog(w)||"",V=O.trim(),B=k.trim(),z=H.trim();let ee=!0,K=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,A,w);else{const fe=Fu(r,A,"vertex"),ge=Fu(r,w,"fragment");We("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+fe+`
`+ge)}else V!==""?De("WebGLProgram: Program Info Log:",V):(B===""||z==="")&&(K=!1);K&&(C.diagnostics={runnable:ee,programLog:V,vertexShader:{log:B,prefix:_},fragmentShader:{log:z,prefix:m}})}r.deleteShader(A),r.deleteShader(w),y=new js(r,g),b=Sb(r,g)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=r.getProgramParameter(g,fb)),X},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=db++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}let Ob=0;class kb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new zb(e),t.set(e,i)),i}}class zb{constructor(e){this.id=Ob++,this.code=e,this.usedTimes=0}}function Bb(n,e,t,i,r,s){const a=new yd,l=new kb,u=new Set,d=[],h=new Map,o=i.logarithmicDepthBuffer;let c=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return u.add(y),y===0?"uv":`uv${y}`}function g(y,b,X,C,O){const k=C.fog,H=O.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||V,B),ee=z&&z.mapping===vo?z.image.height:null,K=f[y.type];y.precision!==null&&(c=i.getMaxPrecision(y.precision),c!==y.precision&&De("WebGLProgram.getParameters:",y.precision,"not supported, using",c,"instead."));const fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=fe!==void 0?fe.length:0;let he=0;H.morphAttributes.position!==void 0&&(he=1),H.morphAttributes.normal!==void 0&&(he=2),H.morphAttributes.color!==void 0&&(he=3);let Oe,ct,at,q;if(K){const Ke=vn[K];Oe=Ke.vertexShader,ct=Ke.fragmentShader}else Oe=y.vertexShader,ct=y.fragmentShader,l.update(y),at=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);const ie=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),Ne=O.isInstancedMesh===!0,Ce=O.isBatchedMesh===!0,Ie=!!y.map,bt=!!y.matcap,He=!!z,je=!!y.aoMap,nt=!!y.lightMap,ze=!!y.bumpMap,pt=!!y.normalMap,P=!!y.displacementMap,xt=!!y.emissiveMap,qe=!!y.metalnessMap,st=!!y.roughnessMap,be=y.anisotropy>0,T=y.clearcoat>0,v=y.dispersion>0,D=y.iridescence>0,Z=y.sheen>0,j=y.transmission>0,$=be&&!!y.anisotropyMap,ve=T&&!!y.clearcoatMap,re=T&&!!y.clearcoatNormalMap,Ae=T&&!!y.clearcoatRoughnessMap,Pe=D&&!!y.iridescenceMap,J=D&&!!y.iridescenceThicknessMap,te=Z&&!!y.sheenColorMap,xe=Z&&!!y.sheenRoughnessMap,Se=!!y.specularMap,de=!!y.specularColorMap,Be=!!y.specularIntensityMap,I=j&&!!y.transmissionMap,se=j&&!!y.thicknessMap,ne=!!y.gradientMap,me=!!y.alphaMap,Q=y.alphaTest>0,W=!!y.alphaHash,ye=!!y.extensions;let Le=En;y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Le=n.toneMapping);const ot={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Oe,fragmentShader:ct,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:c,batching:Ce,batchingColor:Ce&&O._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&O.instanceColor!==null,instancingMorph:Ne&&O.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ur,alphaToCoverage:!!y.alphaToCoverage,map:Ie,matcap:bt,envMap:He,envMapMode:He&&z.mapping,envMapCubeUVHeight:ee,aoMap:je,lightMap:nt,bumpMap:ze,normalMap:pt,displacementMap:P,emissiveMap:xt,normalMapObjectSpace:pt&&y.normalMapType===ov,normalMapTangentSpace:pt&&y.normalMapType===sv,metalnessMap:qe,roughnessMap:st,anisotropy:be,anisotropyMap:$,clearcoat:T,clearcoatMap:ve,clearcoatNormalMap:re,clearcoatRoughnessMap:Ae,dispersion:v,iridescence:D,iridescenceMap:Pe,iridescenceThicknessMap:J,sheen:Z,sheenColorMap:te,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:de,specularIntensityMap:Be,transmission:j,transmissionMap:I,thicknessMap:se,gradientMap:ne,opaque:y.transparent===!1&&y.blending===tr&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:Q,alphaHash:W,combine:y.combine,mapUv:Ie&&p(y.map.channel),aoMapUv:je&&p(y.aoMap.channel),lightMapUv:nt&&p(y.lightMap.channel),bumpMapUv:ze&&p(y.bumpMap.channel),normalMapUv:pt&&p(y.normalMap.channel),displacementMapUv:P&&p(y.displacementMap.channel),emissiveMapUv:xt&&p(y.emissiveMap.channel),metalnessMapUv:qe&&p(y.metalnessMap.channel),roughnessMapUv:st&&p(y.roughnessMap.channel),anisotropyMapUv:$&&p(y.anisotropyMap.channel),clearcoatMapUv:ve&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:re&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:J&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:te&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(y.sheenRoughnessMap.channel),specularMapUv:Se&&p(y.specularMap.channel),specularColorMapUv:de&&p(y.specularColorMap.channel),specularIntensityMapUv:Be&&p(y.specularIntensityMap.channel),transmissionMapUv:I&&p(y.transmissionMap.channel),thicknessMapUv:se&&p(y.thicknessMap.channel),alphaMapUv:me&&p(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(pt||be),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(Ie||me),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&pt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:o,reversedDepthBuffer:oe,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:he,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&X.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ie&&y.map.isVideoTexture===!0&&Xe.getTransfer(y.map.colorSpace)===Je,decodeVideoTextureEmissive:xt&&y.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(y.emissiveMap.colorSpace)===Je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===Gt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ye&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&y.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=u.has(1),ot.vertexUv2s=u.has(2),ot.vertexUv3s=u.has(3),u.clear(),ot}function _(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const X in y.defines)b.push(X),b.push(y.defines[X]);return y.isRawShaderMaterial===!1&&(m(b,y),x(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function x(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function E(y){const b=f[y.type];let X;if(b){const C=vn[b];X=cx.clone(C.uniforms)}else X=y.uniforms;return X}function M(y,b){let X=h.get(b);return X!==void 0?++X.usedTimes:(X=new Fb(n,b,y,r),d.push(X),h.set(b,X)),X}function A(y){if(--y.usedTimes===0){const b=d.indexOf(y);d[b]=d[d.length-1],d.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:E,acquireProgram:M,releaseProgram:A,releaseShaderCache:w,programs:d,dispose:R}}function Vb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function r(a,l,u){n.get(a)[l]=u}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function l(c,f,p,g,_,m){let x=n[e];return x===void 0?(x={id:c.id,object:c,geometry:f,material:p,materialVariant:a(c),groupOrder:g,renderOrder:c.renderOrder,z:_,group:m},n[e]=x):(x.id=c.id,x.object=c,x.geometry=f,x.material=p,x.materialVariant=a(c),x.groupOrder=g,x.renderOrder=c.renderOrder,x.z=_,x.group=m),e++,x}function u(c,f,p,g,_,m){const x=l(c,f,p,g,_,m);p.transmission>0?i.push(x):p.transparent===!0?r.push(x):t.push(x)}function d(c,f,p,g,_,m){const x=l(c,f,p,g,_,m);p.transmission>0?i.unshift(x):p.transparent===!0?r.unshift(x):t.unshift(x)}function h(c,f){t.length>1&&t.sort(c||Gb),i.length>1&&i.sort(f||Vu),r.length>1&&r.sort(f||Vu)}function o(){for(let c=e,f=n.length;c<f;c++){const p=n[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:u,unshift:d,finish:o,sort:h}}function Hb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Gu,n.set(i,[a])):r>=s.length?(a=new Gu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ze};break;case"SpotLight":t={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Xb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let $b=0;function Zb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qb(n){const e=new Wb,t=Xb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new U);const r=new U,s=new ht,a=new ht;function l(d){let h=0,o=0,c=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,p=0,g=0,_=0,m=0,x=0,E=0,M=0,A=0,w=0,R=0;d.sort(Zb);for(let b=0,X=d.length;b<X;b++){const C=d[b],O=C.color,k=C.intensity,H=C.distance;let V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===lr?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*k,o+=O.g*k,c+=O.b*k;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],k);R++}else if(C.isDirectionalLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,ee=t.get(C);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,i.directionalShadow[f]=ee,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=C.shadow.matrix,x++}i.directional[f]=B,f++}else if(C.isSpotLight){const B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(O).multiplyScalar(k),B.distance=H,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[g]=B;const z=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,z.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[g]=z.matrix,C.castShadow){const ee=t.get(C);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,i.spotShadow[g]=ee,i.spotShadowMap[g]=V,M++}g++}else if(C.isRectAreaLight){const B=e.get(C);B.color.copy(O).multiplyScalar(k),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=B,_++}else if(C.isPointLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const z=C.shadow,ee=t.get(C);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,ee.shadowCameraNear=z.camera.near,ee.shadowCameraFar=z.camera.far,i.pointShadow[p]=ee,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=C.shadow.matrix,E++}i.point[p]=B,p++}else if(C.isHemisphereLight){const B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(k),B.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[m]=B,m++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=o,i.ambient[2]=c;const y=i.hash;(y.directionalLength!==f||y.pointLength!==p||y.spotLength!==g||y.rectAreaLength!==_||y.hemiLength!==m||y.numDirectionalShadows!==x||y.numPointShadows!==E||y.numSpotShadows!==M||y.numSpotMaps!==A||y.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=_,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,y.directionalLength=f,y.pointLength=p,y.spotLength=g,y.rectAreaLength=_,y.hemiLength=m,y.numDirectionalShadows=x,y.numPointShadows=E,y.numSpotShadows=M,y.numSpotMaps=A,y.numLightProbes=R,i.version=$b++)}function u(d,h){let o=0,c=0,f=0,p=0,g=0;const _=h.matrixWorldInverse;for(let m=0,x=d.length;m<x;m++){const E=d[m];if(E.isDirectionalLight){const M=i.directional[o];M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(_),o++}else if(E.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(_),f++}else if(E.isRectAreaLight){const M=i.rectArea[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(_),a.identity(),s.copy(E.matrixWorld),s.premultiply(_),a.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(E.isPointLight){const M=i.point[c];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(_),c++}else if(E.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(_),g++}}}return{setup:l,setupView:u,state:i}}function Hu(n){const e=new qb(n),t=[],i=[];function r(h){d.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:a}}function Yb(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let l;return a===void 0?(l=new Hu(n),e.set(r,[l])):s>=a.length?(l=new Hu(n),a.push(l)):l=a[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`,Jb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Qb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Wu=new ht,Pr=new U,ca=new U;function eE(n,e,t){let i=new Td;const r=new _e,s=new _e,a=new _t,l=new dx,u=new hx,d={},h=t.maxTextureSize,o={[ci]:Gt,[Gt]:ci,[ln]:ln},c=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:jb,fragmentShader:Kb}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const p=new Vt;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ct(p,c),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let m=this.type;this.render=function(w,R,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===F0&&(De("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Xs);const b=n.getRenderTarget(),X=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Bn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const k=m!==this.type;k&&R.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=w.length;H<V;H++){const B=w[H],z=B.shadow;if(z===void 0){De("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ee=z.getFrameExtents();r.multiply(ee),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ee.x),r.x=s.x*ee.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ee.y),r.y=s.y*ee.y,z.mapSize.y=s.y));const K=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Nr){if(B.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new wn(r.x,r.y,{format:lr,type:Wn,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new ns(r.x,r.y,Sn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Xn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt}else B.isPointLight?(z.map=new Ld(r.x),z.map.depthTexture=new ox(r.x,An)):(z.map=new wn(r.x,r.y),z.map.depthTexture=new ns(r.x,r.y,An)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Xn,this.type===Xs?(z.map.depthTexture.compareFunction=K?Vc:Bc,z.map.depthTexture.minFilter=Nt,z.map.depthTexture.magFilter=Nt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt);z.camera.updateProjectionMatrix()}const fe=z.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<fe;ge++){if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(z.map),n.clear());const he=z.getViewport(ge);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),O.viewport(a)}if(B.isPointLight){const he=z.camera,Oe=z.matrix,ct=B.distance||he.far;ct!==he.far&&(he.far=ct,he.updateProjectionMatrix()),Pr.setFromMatrixPosition(B.matrixWorld),he.position.copy(Pr),ca.copy(he.position),ca.add(Jb[ge]),he.up.copy(Qb[ge]),he.lookAt(ca),he.updateMatrixWorld(),Oe.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Wu.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Wu,he.coordinateSystem,he.reversedDepth)}else z.updateMatrices(B);i=z.getFrustum(),M(R,y,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===Nr&&x(z,y),z.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(b,X,C)};function x(w,R){const y=e.update(g);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(r.x,r.y,{format:lr,type:Wn})),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,y,c,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,y,f,g,null)}function E(w,R,y,b){let X=null;const C=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)X=C;else if(X=y.isPointLight===!0?u:l,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const O=X.uuid,k=R.uuid;let H=d[O];H===void 0&&(H={},d[O]=H);let V=H[k];V===void 0&&(V=X.clone(),H[k]=V,R.addEventListener("dispose",A)),X=V}if(X.visible=R.visible,X.wireframe=R.wireframe,b===Nr?X.side=R.shadowSide!==null?R.shadowSide:R.side:X.side=R.shadowSide!==null?R.shadowSide:o[R.side],X.alphaMap=R.alphaMap,X.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,X.map=R.map,X.clipShadows=R.clipShadows,X.clippingPlanes=R.clippingPlanes,X.clipIntersection=R.clipIntersection,X.displacementMap=R.displacementMap,X.displacementScale=R.displacementScale,X.displacementBias=R.displacementBias,X.wireframeLinewidth=R.wireframeLinewidth,X.linewidth=R.linewidth,y.isPointLight===!0&&X.isMeshDistanceMaterial===!0){const O=n.properties.get(X);O.light=y}return X}function M(w,R,y,b,X){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&X===Nr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const k=e.update(w),H=w.material;if(Array.isArray(H)){const V=k.groups;for(let B=0,z=V.length;B<z;B++){const ee=V[B],K=H[ee.materialIndex];if(K&&K.visible){const fe=E(w,K,b,X);w.onBeforeShadow(n,w,R,y,k,fe,ee),n.renderBufferDirect(y,null,k,fe,w,ee),w.onAfterShadow(n,w,R,y,k,fe,ee)}}}else if(H.visible){const V=E(w,H,b,X);w.onBeforeShadow(n,w,R,y,k,V,null),n.renderBufferDirect(y,null,k,V,w,null),w.onAfterShadow(n,w,R,y,k,V,null)}}const O=w.children;for(let k=0,H=O.length;k<H;k++)M(O[k],R,y,b,X)}function A(w){w.target.removeEventListener("dispose",A);for(const y in d){const b=d[y],X=w.target.uuid;X in b&&(b[X].dispose(),delete b[X])}}}function tE(n,e){function t(){let I=!1;const se=new _t;let ne=null;const me=new _t(0,0,0,0);return{setMask:function(Q){ne!==Q&&!I&&(n.colorMask(Q,Q,Q,Q),ne=Q)},setLocked:function(Q){I=Q},setClear:function(Q,W,ye,Le,ot){ot===!0&&(Q*=Le,W*=Le,ye*=Le),se.set(Q,W,ye,Le),me.equals(se)===!1&&(n.clearColor(Q,W,ye,Le),me.copy(se))},reset:function(){I=!1,ne=null,me.set(-1,0,0,0)}}}function i(){let I=!1,se=!1,ne=null,me=null,Q=null;return{setReversed:function(W){if(se!==W){const ye=e.get("EXT_clip_control");W?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),se=W;const Le=Q;Q=null,this.setClear(Le)}},getReversed:function(){return se},setTest:function(W){W?ie(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(W){ne!==W&&!I&&(n.depthMask(W),ne=W)},setFunc:function(W){if(se&&(W=_v[W]),me!==W){switch(W){case Ta:n.depthFunc(n.NEVER);break;case Aa:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Ca:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case Ia:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=W}},setLocked:function(W){I=W},setClear:function(W){Q!==W&&(Q=W,se&&(W=1-W),n.clearDepth(W))},reset:function(){I=!1,ne=null,me=null,Q=null,se=!1}}}function r(){let I=!1,se=null,ne=null,me=null,Q=null,W=null,ye=null,Le=null,ot=null;return{setTest:function(Ke){I||(Ke?ie(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(Ke){se!==Ke&&!I&&(n.stencilMask(Ke),se=Ke)},setFunc:function(Ke,Rn,Cn){(ne!==Ke||me!==Rn||Q!==Cn)&&(n.stencilFunc(Ke,Rn,Cn),ne=Ke,me=Rn,Q=Cn)},setOp:function(Ke,Rn,Cn){(W!==Ke||ye!==Rn||Le!==Cn)&&(n.stencilOp(Ke,Rn,Cn),W=Ke,ye=Rn,Le=Cn)},setLocked:function(Ke){I=Ke},setClear:function(Ke){ot!==Ke&&(n.clearStencil(Ke),ot=Ke)},reset:function(){I=!1,se=null,ne=null,me=null,Q=null,W=null,ye=null,Le=null,ot=null}}}const s=new t,a=new i,l=new r,u=new WeakMap,d=new WeakMap;let h={},o={},c=new WeakMap,f=[],p=null,g=!1,_=null,m=null,x=null,E=null,M=null,A=null,w=null,R=new Ze(0,0,0),y=0,b=!1,X=null,C=null,O=null,k=null,H=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,z=0;const ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(ee)[1]),B=z>=1):ee.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),B=z>=2);let K=null,fe={};const ge=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Oe=new _t().fromArray(ge),ct=new _t().fromArray(he);function at(I,se,ne,me){const Q=new Uint8Array(4),W=n.createTexture();n.bindTexture(I,W),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<ne;ye++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(se+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return W}const q={};q[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ie(n.DEPTH_TEST),a.setFunc(ar),ze(!1),pt($l),ie(n.CULL_FACE),je(Bn);function ie(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function oe(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Ne(I,se){return o[I]!==se?(n.bindFramebuffer(I,se),o[I]=se,I===n.DRAW_FRAMEBUFFER&&(o[n.FRAMEBUFFER]=se),I===n.FRAMEBUFFER&&(o[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Ce(I,se){let ne=f,me=!1;if(I){ne=c.get(se),ne===void 0&&(ne=[],c.set(se,ne));const Q=I.textures;if(ne.length!==Q.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let W=0,ye=Q.length;W<ye;W++)ne[W]=n.COLOR_ATTACHMENT0+W;ne.length=Q.length,me=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,me=!0);me&&n.drawBuffers(ne)}function Ie(I){return p!==I?(n.useProgram(I),p=I,!0):!1}const bt={[Mi]:n.FUNC_ADD,[k0]:n.FUNC_SUBTRACT,[z0]:n.FUNC_REVERSE_SUBTRACT};bt[B0]=n.MIN,bt[V0]=n.MAX;const He={[G0]:n.ZERO,[H0]:n.ONE,[W0]:n.SRC_COLOR,[Ea]:n.SRC_ALPHA,[j0]:n.SRC_ALPHA_SATURATE,[q0]:n.DST_COLOR,[$0]:n.DST_ALPHA,[X0]:n.ONE_MINUS_SRC_COLOR,[wa]:n.ONE_MINUS_SRC_ALPHA,[Y0]:n.ONE_MINUS_DST_COLOR,[Z0]:n.ONE_MINUS_DST_ALPHA,[K0]:n.CONSTANT_COLOR,[J0]:n.ONE_MINUS_CONSTANT_COLOR,[Q0]:n.CONSTANT_ALPHA,[ev]:n.ONE_MINUS_CONSTANT_ALPHA};function je(I,se,ne,me,Q,W,ye,Le,ot,Ke){if(I===Bn){g===!0&&(oe(n.BLEND),g=!1);return}if(g===!1&&(ie(n.BLEND),g=!0),I!==O0){if(I!==_||Ke!==b){if((m!==Mi||M!==Mi)&&(n.blendEquation(n.FUNC_ADD),m=Mi,M=Mi),Ke)switch(I){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFunc(n.ONE,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ql:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",I);break}else switch(I){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zl:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",I);break}x=null,E=null,A=null,w=null,R.set(0,0,0),y=0,_=I,b=Ke}return}Q=Q||se,W=W||ne,ye=ye||me,(se!==m||Q!==M)&&(n.blendEquationSeparate(bt[se],bt[Q]),m=se,M=Q),(ne!==x||me!==E||W!==A||ye!==w)&&(n.blendFuncSeparate(He[ne],He[me],He[W],He[ye]),x=ne,E=me,A=W,w=ye),(Le.equals(R)===!1||ot!==y)&&(n.blendColor(Le.r,Le.g,Le.b,ot),R.copy(Le),y=ot),_=I,b=!1}function nt(I,se){I.side===ln?oe(n.CULL_FACE):ie(n.CULL_FACE);let ne=I.side===Gt;se&&(ne=!ne),ze(ne),I.blending===tr&&I.transparent===!1?je(Bn):je(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const me=I.stencilWrite;l.setTest(me),me&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(I){X!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),X=I)}function pt(I){I!==U0?(ie(n.CULL_FACE),I!==C&&(I===$l?n.cullFace(n.BACK):I===N0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),C=I}function P(I){I!==O&&(B&&n.lineWidth(I),O=I)}function xt(I,se,ne){I?(ie(n.POLYGON_OFFSET_FILL),(k!==se||H!==ne)&&(k=se,H=ne,a.getReversed()&&(se=-se),n.polygonOffset(se,ne))):oe(n.POLYGON_OFFSET_FILL)}function qe(I){I?ie(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function st(I){I===void 0&&(I=n.TEXTURE0+V-1),K!==I&&(n.activeTexture(I),K=I)}function be(I,se,ne){ne===void 0&&(K===null?ne=n.TEXTURE0+V-1:ne=K);let me=fe[ne];me===void 0&&(me={type:void 0,texture:void 0},fe[ne]=me),(me.type!==I||me.texture!==se)&&(K!==ne&&(n.activeTexture(ne),K=ne),n.bindTexture(I,se||q[I]),me.type=I,me.texture=se)}function T(){const I=fe[K];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function Z(){try{n.texSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function j(){try{n.texSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function ve(){try{n.compressedTexSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function re(){try{n.texStorage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Ae(){try{n.texStorage3D(...arguments)}catch(I){We("WebGLState:",I)}}function Pe(){try{n.texImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function J(){try{n.texImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function te(I){Oe.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Oe.copy(I))}function xe(I){ct.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ct.copy(I))}function Se(I,se){let ne=d.get(se);ne===void 0&&(ne=new WeakMap,d.set(se,ne));let me=ne.get(I);me===void 0&&(me=n.getUniformBlockIndex(se,I.name),ne.set(I,me))}function de(I,se){const me=d.get(se).get(I);u.get(se)!==me&&(n.uniformBlockBinding(se,me,I.__bindingPointIndex),u.set(se,me))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,fe={},o={},c=new WeakMap,f=[],p=null,g=!1,_=null,m=null,x=null,E=null,M=null,A=null,w=null,R=new Ze(0,0,0),y=0,b=!1,X=null,C=null,O=null,k=null,H=null,Oe.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:ie,disable:oe,bindFramebuffer:Ne,drawBuffers:Ce,useProgram:Ie,setBlending:je,setMaterial:nt,setFlipSided:ze,setCullFace:pt,setLineWidth:P,setPolygonOffset:xt,setScissorTest:qe,activeTexture:st,bindTexture:be,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:D,texImage2D:Pe,texImage3D:J,updateUBOMapping:Se,uniformBlockBinding:de,texStorage2D:re,texStorage3D:Ae,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:$,compressedTexSubImage3D:ve,scissor:te,viewport:xe,reset:Be}}function nE(n,e,t,i,r,s,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new _e,h=new WeakMap;let o;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return f?new OffscreenCanvas(T,v):es("canvas")}function g(T,v,D){let Z=1;const j=be(T);if((j.width>D||j.height>D)&&(Z=D/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(Z*j.width),ve=Math.floor(Z*j.height);o===void 0&&(o=p($,ve));const re=v?p($,ve):o;return re.width=$,re.height=ve,re.getContext("2d").drawImage(T,0,0,$,ve),De("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+ve+")."),re}else return"data"in T&&De("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function _(T){return T.generateMipmaps}function m(T){n.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(T,v,D,Z,j=!1){if(T!==null){if(n[T]!==void 0)return n[T];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=v;if(v===n.RED&&(D===n.FLOAT&&($=n.R32F),D===n.HALF_FLOAT&&($=n.R16F),D===n.UNSIGNED_BYTE&&($=n.R8)),v===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&($=n.R8UI),D===n.UNSIGNED_SHORT&&($=n.R16UI),D===n.UNSIGNED_INT&&($=n.R32UI),D===n.BYTE&&($=n.R8I),D===n.SHORT&&($=n.R16I),D===n.INT&&($=n.R32I)),v===n.RG&&(D===n.FLOAT&&($=n.RG32F),D===n.HALF_FLOAT&&($=n.RG16F),D===n.UNSIGNED_BYTE&&($=n.RG8)),v===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&($=n.RG8UI),D===n.UNSIGNED_SHORT&&($=n.RG16UI),D===n.UNSIGNED_INT&&($=n.RG32UI),D===n.BYTE&&($=n.RG8I),D===n.SHORT&&($=n.RG16I),D===n.INT&&($=n.RG32I)),v===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&($=n.RGB8UI),D===n.UNSIGNED_SHORT&&($=n.RGB16UI),D===n.UNSIGNED_INT&&($=n.RGB32UI),D===n.BYTE&&($=n.RGB8I),D===n.SHORT&&($=n.RGB16I),D===n.INT&&($=n.RGB32I)),v===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&($=n.RGBA8UI),D===n.UNSIGNED_SHORT&&($=n.RGBA16UI),D===n.UNSIGNED_INT&&($=n.RGBA32UI),D===n.BYTE&&($=n.RGBA8I),D===n.SHORT&&($=n.RGBA16I),D===n.INT&&($=n.RGBA32I)),v===n.RGB&&(D===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),v===n.RGBA){const ve=j?ro:Xe.getTransfer(Z);D===n.FLOAT&&($=n.RGBA32F),D===n.HALF_FLOAT&&($=n.RGBA16F),D===n.UNSIGNED_BYTE&&($=ve===Je?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(T,v){let D;return T?v===null||v===An||v===Qr?D=n.DEPTH24_STENCIL8:v===Sn?D=n.DEPTH32F_STENCIL8:v===Jr&&(D=n.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===An||v===Qr?D=n.DEPTH_COMPONENT24:v===Sn?D=n.DEPTH_COMPONENT32F:v===Jr&&(D=n.DEPTH_COMPONENT16),D}function A(T,v){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==Tt&&T.minFilter!==Nt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function w(T){const v=T.target;v.removeEventListener("dispose",w),y(v),v.isVideoTexture&&h.delete(v)}function R(T){const v=T.target;v.removeEventListener("dispose",R),X(v)}function y(T){const v=i.get(T);if(v.__webglInit===void 0)return;const D=T.source,Z=c.get(D);if(Z){const j=Z[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(T),Object.keys(Z).length===0&&c.delete(D)}i.remove(T)}function b(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const D=T.source,Z=c.get(D);delete Z[v.__cacheKey],a.memory.textures--}function X(T){const v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let j=0;j<v.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(v.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)n.deleteFramebuffer(v.__webglFramebuffer[Z]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const D=T.textures;for(let Z=0,j=D.length;Z<j;Z++){const $=i.get(D[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(D[Z])}i.remove(T)}let C=0;function O(){C=0}function k(){const T=C;return T>=r.maxTextures&&De("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),C+=1,T}function H(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function V(T,v){const D=i.get(T);if(T.isVideoTexture&&qe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&D.__version!==T.version){const Z=T.image;if(Z===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{q(D,T,v);return}}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+v)}function B(T,v){const D=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){q(D,T,v);return}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+v)}function z(T,v){const D=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){q(D,T,v);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+v)}function ee(T,v){const D=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&D.__version!==T.version){ie(D,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+v)}const K={[La]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[io]:n.MIRRORED_REPEAT},fe={[Tt]:n.NEAREST,[iv]:n.NEAREST_MIPMAP_NEAREST,[Fr]:n.NEAREST_MIPMAP_LINEAR,[Nt]:n.LINEAR,[Do]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},ge={[av]:n.NEVER,[dv]:n.ALWAYS,[cv]:n.LESS,[Bc]:n.LEQUAL,[lv]:n.EQUAL,[Vc]:n.GEQUAL,[uv]:n.GREATER,[fv]:n.NOTEQUAL};function he(T,v){if(v.type===Sn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Nt||v.magFilter===Do||v.magFilter===Fr||v.magFilter===Ei||v.minFilter===Nt||v.minFilter===Do||v.minFilter===Fr||v.minFilter===Ei)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,K[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,K[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,K[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,fe[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,fe[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tt||v.minFilter!==Fr&&v.minFilter!==Ei||v.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Oe(T,v){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",w));const Z=v.source;let j=c.get(Z);j===void 0&&(j={},c.set(Z,j));const $=H(v);if($!==T.__cacheKey){j[$]===void 0&&(j[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,D=!0),j[$].usedTimes++;const ve=j[T.__cacheKey];ve!==void 0&&(j[T.__cacheKey].usedTimes--,ve.usedTimes===0&&b(v)),T.__cacheKey=$,T.__webglTexture=j[$].texture}return D}function ct(T,v,D){return Math.floor(Math.floor(T/D)/v)}function at(T,v,D,Z){const $=T.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,D,Z,v.data);else{$.sort((J,te)=>J.start-te.start);let ve=0;for(let J=1;J<$.length;J++){const te=$[ve],xe=$[J],Se=te.start+te.count,de=ct(xe.start,v.width,4),Be=ct(te.start,v.width,4);xe.start<=Se+1&&de===Be&&ct(xe.start+xe.count-1,v.width,4)===de?te.count=Math.max(te.count,xe.start+xe.count-te.start):(++ve,$[ve]=xe)}$.length=ve+1;const re=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let J=0,te=$.length;J<te;J++){const xe=$[J],Se=Math.floor(xe.start/4),de=Math.ceil(xe.count/4),Be=Se%v.width,I=Math.floor(Se/v.width),se=de,ne=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),t.texSubImage2D(n.TEXTURE_2D,0,Be,I,se,ne,D,Z,v.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,re),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function q(T,v,D){let Z=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=n.TEXTURE_3D);const j=Oe(T,v),$=v.source;t.bindTexture(Z,T.__webglTexture,n.TEXTURE0+D);const ve=i.get($);if($.version!==ve.__version||j===!0){t.activeTexture(n.TEXTURE0+D);const re=Xe.getPrimaries(Xe.workingColorSpace),Ae=v.colorSpace===ri?null:Xe.getPrimaries(v.colorSpace),Pe=v.colorSpace===ri||re===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let J=g(v.image,!1,r.maxTextureSize);J=st(v,J);const te=s.convert(v.format,v.colorSpace),xe=s.convert(v.type);let Se=E(v.internalFormat,te,xe,v.colorSpace,v.isVideoTexture);he(Z,v);let de;const Be=v.mipmaps,I=v.isVideoTexture!==!0,se=ve.__version===void 0||j===!0,ne=$.dataReady,me=A(v,J);if(v.isDepthTexture)Se=M(v.format===wi,v.type),se&&(I?t.texStorage2D(n.TEXTURE_2D,1,Se,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Se,J.width,J.height,0,te,xe,null));else if(v.isDataTexture)if(Be.length>0){I&&se&&t.texStorage2D(n.TEXTURE_2D,me,Se,Be[0].width,Be[0].height);for(let Q=0,W=Be.length;Q<W;Q++)de=Be[Q],I?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,de.width,de.height,te,xe,de.data):t.texImage2D(n.TEXTURE_2D,Q,Se,de.width,de.height,0,te,xe,de.data);v.generateMipmaps=!1}else I?(se&&t.texStorage2D(n.TEXTURE_2D,me,Se,J.width,J.height),ne&&at(v,J,te,xe)):t.texImage2D(n.TEXTURE_2D,0,Se,J.width,J.height,0,te,xe,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){I&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Se,Be[0].width,Be[0].height,J.depth);for(let Q=0,W=Be.length;Q<W;Q++)if(de=Be[Q],v.format!==fn)if(te!==null)if(I){if(ne)if(v.layerUpdates.size>0){const ye=Su(de.width,de.height,v.format,v.type);for(const Le of v.layerUpdates){const ot=de.data.subarray(Le*ye/de.data.BYTES_PER_ELEMENT,(Le+1)*ye/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Le,de.width,de.height,1,te,ot)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,J.depth,te,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Se,de.width,de.height,J.depth,0,de.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,J.depth,te,xe,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,Se,de.width,de.height,J.depth,0,te,xe,de.data)}else{I&&se&&t.texStorage2D(n.TEXTURE_2D,me,Se,Be[0].width,Be[0].height);for(let Q=0,W=Be.length;Q<W;Q++)de=Be[Q],v.format!==fn?te!==null?I?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,de.width,de.height,te,de.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,Se,de.width,de.height,0,de.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,de.width,de.height,te,xe,de.data):t.texImage2D(n.TEXTURE_2D,Q,Se,de.width,de.height,0,te,xe,de.data)}else if(v.isDataArrayTexture)if(I){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Se,J.width,J.height,J.depth),ne)if(v.layerUpdates.size>0){const Q=Su(J.width,J.height,v.format,v.type);for(const W of v.layerUpdates){const ye=J.data.subarray(W*Q/J.data.BYTES_PER_ELEMENT,(W+1)*Q/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,W,J.width,J.height,1,te,xe,ye)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,te,xe,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,J.width,J.height,J.depth,0,te,xe,J.data);else if(v.isData3DTexture)I?(se&&t.texStorage3D(n.TEXTURE_3D,me,Se,J.width,J.height,J.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,te,xe,J.data)):t.texImage3D(n.TEXTURE_3D,0,Se,J.width,J.height,J.depth,0,te,xe,J.data);else if(v.isFramebufferTexture){if(se)if(I)t.texStorage2D(n.TEXTURE_2D,me,Se,J.width,J.height);else{let Q=J.width,W=J.height;for(let ye=0;ye<me;ye++)t.texImage2D(n.TEXTURE_2D,ye,Se,Q,W,0,te,xe,null),Q>>=1,W>>=1}}else if(Be.length>0){if(I&&se){const Q=be(Be[0]);t.texStorage2D(n.TEXTURE_2D,me,Se,Q.width,Q.height)}for(let Q=0,W=Be.length;Q<W;Q++)de=Be[Q],I?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,te,xe,de):t.texImage2D(n.TEXTURE_2D,Q,Se,te,xe,de);v.generateMipmaps=!1}else if(I){if(se){const Q=be(J);t.texStorage2D(n.TEXTURE_2D,me,Se,Q.width,Q.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,xe,J)}else t.texImage2D(n.TEXTURE_2D,0,Se,te,xe,J);_(v)&&m(Z),ve.__version=$.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ie(T,v,D){if(v.image.length!==6)return;const Z=Oe(T,v),j=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+D);const $=i.get(j);if(j.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+D);const ve=Xe.getPrimaries(Xe.workingColorSpace),re=v.colorSpace===ri?null:Xe.getPrimaries(v.colorSpace),Ae=v.colorSpace===ri||ve===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Pe=v.isCompressedTexture||v.image[0].isCompressedTexture,J=v.image[0]&&v.image[0].isDataTexture,te=[];for(let W=0;W<6;W++)!Pe&&!J?te[W]=g(v.image[W],!0,r.maxCubemapSize):te[W]=J?v.image[W].image:v.image[W],te[W]=st(v,te[W]);const xe=te[0],Se=s.convert(v.format,v.colorSpace),de=s.convert(v.type),Be=E(v.internalFormat,Se,de,v.colorSpace),I=v.isVideoTexture!==!0,se=$.__version===void 0||Z===!0,ne=j.dataReady;let me=A(v,xe);he(n.TEXTURE_CUBE_MAP,v);let Q;if(Pe){I&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Be,xe.width,xe.height);for(let W=0;W<6;W++){Q=te[W].mipmaps;for(let ye=0;ye<Q.length;ye++){const Le=Q[ye];v.format!==fn?Se!==null?I?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye,0,0,Le.width,Le.height,Se,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye,Be,Le.width,Le.height,0,Le.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye,0,0,Le.width,Le.height,Se,de,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye,Be,Le.width,Le.height,0,Se,de,Le.data)}}}else{if(Q=v.mipmaps,I&&se){Q.length>0&&me++;const W=be(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Be,W.width,W.height)}for(let W=0;W<6;W++)if(J){I?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,te[W].width,te[W].height,Se,de,te[W].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Be,te[W].width,te[W].height,0,Se,de,te[W].data);for(let ye=0;ye<Q.length;ye++){const ot=Q[ye].image[W].image;I?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye+1,0,0,ot.width,ot.height,Se,de,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye+1,Be,ot.width,ot.height,0,Se,de,ot.data)}}else{I?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Se,de,te[W]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Be,Se,de,te[W]);for(let ye=0;ye<Q.length;ye++){const Le=Q[ye];I?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye+1,0,0,Se,de,Le.image[W]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye+1,Be,Se,de,Le.image[W])}}}_(v)&&m(n.TEXTURE_CUBE_MAP),$.__version=j.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function oe(T,v,D,Z,j,$){const ve=s.convert(D.format,D.colorSpace),re=s.convert(D.type),Ae=E(D.internalFormat,ve,re,D.colorSpace),Pe=i.get(v),J=i.get(D);if(J.__renderTarget=v,!Pe.__hasExternalTextures){const te=Math.max(1,v.width>>$),xe=Math.max(1,v.height>>$);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,$,Ae,te,xe,v.depth,0,ve,re,null):t.texImage2D(j,$,Ae,te,xe,0,ve,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),xt(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,J.__webglTexture,0,P(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,J.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(T,v,D){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const Z=v.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,$=M(v.stencilBuffer,j),ve=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P(v),$,v.width,v.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,P(v),$,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,T)}else{const Z=v.textures;for(let j=0;j<Z.length;j++){const $=Z[j],ve=s.convert($.format,$.colorSpace),re=s.convert($.type),Ae=E($.internalFormat,ve,re,$.colorSpace);xt(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P(v),Ae,v.width,v.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,P(v),Ae,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(T,v,D){const Z=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(v.depthTexture);if(j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z){if(j.__webglInit===void 0&&(j.__webglInit=!0,v.depthTexture.addEventListener("dispose",w)),j.__webglTexture===void 0){j.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),he(n.TEXTURE_CUBE_MAP,v.depthTexture);const Pe=s.convert(v.depthTexture.format),J=s.convert(v.depthTexture.type);let te;v.depthTexture.format===Xn?te=n.DEPTH_COMPONENT24:v.depthTexture.format===wi&&(te=n.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,te,v.width,v.height,0,Pe,J,null)}}else V(v.depthTexture,0);const $=j.__webglTexture,ve=P(v),re=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+D:n.TEXTURE_2D,Ae=v.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xn)xt(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,re,$,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,re,$,0);else if(v.depthTexture.format===wi)xt(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,re,$,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,re,$,0);else throw new Error("Unknown depthTexture format")}function Ie(T){const v=i.get(T),D=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=Z}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(D)for(let Z=0;Z<6;Z++)Ce(v.__webglFramebuffer[Z],T,Z);else{const Z=T.texture.mipmaps;Z&&Z.length>0?Ce(v.__webglFramebuffer[0],T,0):Ce(v.__webglFramebuffer,T,0)}else if(D){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=n.createRenderbuffer(),Ne(v.__webglDepthbuffer[Z],T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,$)}}else{const Z=T.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ne(v.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(T,v,D){const Z=i.get(T);v!==void 0&&oe(Z.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Ie(T)}function He(T){const v=T.texture,D=i.get(T),Z=i.get(v);T.addEventListener("dispose",R);const j=T.textures,$=T.isWebGLCubeRenderTarget===!0,ve=j.length>1;if(ve||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=v.version,a.memory.textures++),$){D.__webglFramebuffer=[];for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[re]=[];for(let Ae=0;Ae<v.mipmaps.length;Ae++)D.__webglFramebuffer[re][Ae]=n.createFramebuffer()}else D.__webglFramebuffer[re]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let re=0;re<v.mipmaps.length;re++)D.__webglFramebuffer[re]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(ve)for(let re=0,Ae=j.length;re<Ae;re++){const Pe=i.get(j[re]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&xt(T)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let re=0;re<j.length;re++){const Ae=j[re];D.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[re]);const Pe=s.convert(Ae.format,Ae.colorSpace),J=s.convert(Ae.type),te=E(Ae.internalFormat,Pe,J,Ae.colorSpace,T.isXRRenderTarget===!0),xe=P(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,D.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),Ne(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),he(n.TEXTURE_CUBE_MAP,v);for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)oe(D.__webglFramebuffer[re][Ae],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae);else oe(D.__webglFramebuffer[re],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(v)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let re=0,Ae=j.length;re<Ae;re++){const Pe=j[re],J=i.get(Pe);let te=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),he(te,Pe),oe(D.__webglFramebuffer,T,Pe,n.COLOR_ATTACHMENT0+re,te,0),_(Pe)&&m(te)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,Z.__webglTexture),he(re,v),v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)oe(D.__webglFramebuffer[Ae],T,v,n.COLOR_ATTACHMENT0,re,Ae);else oe(D.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,re,0);_(v)&&m(re),t.unbindTexture()}T.depthBuffer&&Ie(T)}function je(T){const v=T.textures;for(let D=0,Z=v.length;D<Z;D++){const j=v[D];if(_(j)){const $=x(T),ve=i.get(j).__webglTexture;t.bindTexture($,ve),m($),t.unbindTexture()}}}const nt=[],ze=[];function pt(T){if(T.samples>0){if(xt(T)===!1){const v=T.textures,D=T.width,Z=T.height;let j=n.COLOR_BUFFER_BIT;const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(T),re=v.length>1;if(re)for(let Pe=0;Pe<v.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const Ae=T.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Pe=0;Pe<v.length;Pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Pe]);const J=i.get(v[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,D,Z,0,0,D,Z,j,n.NEAREST),u===!0&&(nt.length=0,ze.length=0,nt.push(n.COLOR_ATTACHMENT0+Pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(nt.push($),ze.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ze)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Pe=0;Pe<v.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Pe]);const J=i.get(v[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,J,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&u){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function P(T){return Math.min(r.maxSamples,T.samples)}function xt(T){const v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function qe(T){const v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function st(T,v){const D=T.colorSpace,Z=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==ur&&D!==ri&&(Xe.getTransfer(D)===Je?(Z!==fn||j!==Qt)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",D)),v}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(d.width=T.naturalWidth||T.width,d.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(d.width=T.displayWidth,d.height=T.displayHeight):(d.width=T.width,d.height=T.height),d}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=ee,this.rebindTextures=bt,this.setupRenderTarget=He,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=xt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function iE(n,e){function t(i,r=ri){let s;const a=Xe.getTransfer(r);if(i===Qt)return n.UNSIGNED_BYTE;if(i===Nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fd)return n.BYTE;if(i===dd)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===Uc)return n.INT;if(i===An)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===md)return n.ALPHA;if(i===_d)return n.RGB;if(i===fn)return n.RGBA;if(i===Xn)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===gd)return n.RED;if(i===Oc)return n.RED_INTEGER;if(i===lr)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===zc)return n.RGBA_INTEGER;if(i===$s||i===Zs||i===qs||i===Ys)if(a===Je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$s)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$s)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ys)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ua||i===Na||i===Fa||i===Oa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ka||i===za||i===Ba||i===Va||i===Ga||i===Ha||i===Wa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ka||i===za)return a===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ba)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Va)return s.COMPRESSED_R11_EAC;if(i===Ga)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ha)return s.COMPRESSED_RG11_EAC;if(i===Wa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xa||i===$a||i===Za||i===qa||i===Ya||i===ja||i===Ka||i===Ja||i===Qa||i===ec||i===tc||i===nc||i===ic||i===rc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xa)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Za)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ya)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ja)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ka)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ja)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nc)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ic)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sc||i===oc||i===ac)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sc)return a===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ac)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cc||i===lc||i===uc||i===fc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===cc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const rE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sE=`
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

}`;class oE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Rd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new dn({vertexShader:rE,fragmentShader:sE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aE extends _r{constructor(e,t){super();const i=this;let r=null,s=1,a=null,l="local-floor",u=1,d=null,h=null,o=null,c=null,f=null,p=null;const g=typeof XRWebGLBinding<"u",_=new oE,m={},x=t.getContextAttributes();let E=null,M=null;const A=[],w=[],R=new _e;let y=null;const b=new Jt;b.viewport=new _t;const X=new Jt;X.viewport=new _t;const C=[b,X],O=new xx;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=A[q];return ie===void 0&&(ie=new ko,A[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=A[q];return ie===void 0&&(ie=new ko,A[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=A[q];return ie===void 0&&(ie=new ko,A[q]=ie),ie.getHandSpace()};function V(q){const ie=w.indexOf(q.inputSource);if(ie===-1)return;const oe=A[ie];oe!==void 0&&(oe.update(q.inputSource,q.frame,d||a),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",z);for(let q=0;q<A.length;q++){const ie=w[q];ie!==null&&(w[q]=null,A[q].disconnect(ie))}k=null,H=null,_.reset();for(const q in m)delete m[q];e.setRenderTarget(E),f=null,c=null,o=null,r=null,M=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(q){d=q},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return o===null&&g&&(o=new XRWebGLBinding(r,t)),o},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",B),r.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Ne=null,Ce=null;x.depth&&(Ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?wi:Xn,Ne=x.stencil?Qr:An);const Ie={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};o=this.getBinding(),c=o.createProjectionLayer(Ie),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),M=new wn(c.textureWidth,c.textureHeight,{format:fn,type:Qt,depthTexture:new ns(c.textureWidth,c.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),d=null,a=await r.requestReferenceSpace(l),at.setContext(r),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(q){for(let ie=0;ie<q.removed.length;ie++){const oe=q.removed[ie],Ne=w.indexOf(oe);Ne>=0&&(w[Ne]=null,A[Ne].disconnect(oe))}for(let ie=0;ie<q.added.length;ie++){const oe=q.added[ie];let Ne=w.indexOf(oe);if(Ne===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=w.length){w.push(oe),Ne=Ie;break}else if(w[Ie]===null){w[Ie]=oe,Ne=Ie;break}if(Ne===-1)break}const Ce=A[Ne];Ce&&Ce.connect(oe)}}const ee=new U,K=new U;function fe(q,ie,oe){ee.setFromMatrixPosition(ie.matrixWorld),K.setFromMatrixPosition(oe.matrixWorld);const Ne=ee.distanceTo(K),Ce=ie.projectionMatrix.elements,Ie=oe.projectionMatrix.elements,bt=Ce[14]/(Ce[10]-1),He=Ce[14]/(Ce[10]+1),je=(Ce[9]+1)/Ce[5],nt=(Ce[9]-1)/Ce[5],ze=(Ce[8]-1)/Ce[0],pt=(Ie[8]+1)/Ie[0],P=bt*ze,xt=bt*pt,qe=Ne/(-ze+pt),st=qe*-ze;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(st),q.translateZ(qe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ce[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const be=bt+qe,T=He+qe,v=P-st,D=xt+(Ne-st),Z=je*He/T*be,j=nt*He/T*be;q.projectionMatrix.makePerspective(v,D,Z,j,be,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ge(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ie=q.near,oe=q.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(oe=_.depthFar)),O.near=X.near=b.near=ie,O.far=X.far=b.far=oe,(k!==O.near||H!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,H=O.far),O.layers.mask=q.layers.mask|6,b.layers.mask=O.layers.mask&-5,X.layers.mask=O.layers.mask&-3;const Ne=q.parent,Ce=O.cameras;ge(O,Ne);for(let Ie=0;Ie<Ce.length;Ie++)ge(Ce[Ie],Ne);Ce.length===2?fe(O,b,X):O.projectionMatrix.copy(b.projectionMatrix),he(q,O,Ne)};function he(q,ie,oe){oe===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ts*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(c===null&&f===null))return u},this.setFoveation=function(q){u=q,c!==null&&(c.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(q){return m[q]};let Oe=null;function ct(q,ie){if(h=ie.getViewerPose(d||a),p=ie,h!==null){const oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ne=!1;oe.length!==O.cameras.length&&(O.cameras.length=0,Ne=!0);for(let He=0;He<oe.length;He++){const je=oe[He];let nt=null;if(f!==null)nt=f.getViewport(je);else{const pt=o.getViewSubImage(c,je);nt=pt.viewport,He===0&&(e.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(M))}let ze=C[He];ze===void 0&&(ze=new Jt,ze.layers.enable(He),ze.viewport=new _t,C[He]=ze),ze.matrix.fromArray(je.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(je.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(nt.x,nt.y,nt.width,nt.height),He===0&&(O.matrix.copy(ze.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ne===!0&&O.cameras.push(ze)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){o=i.getBinding();const He=o.getDepthInformation(oe[0]);He&&He.isValid&&He.texture&&_.init(He,r.renderState)}if(Ce&&Ce.includes("camera-access")&&g){e.state.unbindTexture(),o=i.getBinding();for(let He=0;He<oe.length;He++){const je=oe[He].camera;if(je){let nt=m[je];nt||(nt=new Rd,m[je]=nt);const ze=o.getCameraImage(je);nt.sourceTexture=ze}}}}for(let oe=0;oe<A.length;oe++){const Ne=w[oe],Ce=A[oe];Ne!==null&&Ce!==void 0&&Ce.update(Ne,ie,d||a)}Oe&&Oe(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),p=null}const at=new Dd;at.setAnimationLoop(ct),this.setAnimationLoop=function(q){Oe=q},this.dispose=function(){}}}const xi=new $n,cE=new ht;function lE(n,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,Cd(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function r(_,m,x,E,M){m.isMeshBasicMaterial?s(_,m):m.isMeshLambertMaterial?(s(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(_,m),o(_,m)):m.isMeshPhongMaterial?(s(_,m),h(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(_,m),c(_,m),m.isMeshPhysicalMaterial&&f(_,m,M)):m.isMeshMatcapMaterial?(s(_,m),p(_,m)):m.isMeshDepthMaterial?s(_,m):m.isMeshDistanceMaterial?(s(_,m),g(_,m)):m.isMeshNormalMaterial?s(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&l(_,m)):m.isPointsMaterial?u(_,m,x,E):m.isSpriteMaterial?d(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Gt&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Gt&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const x=e.get(m),E=x.envMap,M=x.envMapRotation;E&&(_.envMap.value=E,xi.copy(M),xi.x*=-1,xi.y*=-1,xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),_.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(xi)),_.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function l(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function u(_,m,x,E){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*x,_.scale.value=E*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function d(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function o(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function c(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function f(_,m,x){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gt&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function g(_,m){const x=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uE(n,e,t,i){let r={},s={},a=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(x,E){const M=E.program;i.uniformBlockBinding(x,M)}function d(x,E){let M=r[x.id];M===void 0&&(p(x),M=h(x),r[x.id]=M,x.addEventListener("dispose",_));const A=E.program;i.updateUBOMapping(x,A);const w=e.render.frame;s[x.id]!==w&&(c(x),s[x.id]=w)}function h(x){const E=o();x.__bindingPointIndex=E;const M=n.createBuffer(),A=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function o(){for(let x=0;x<l;x++)if(a.indexOf(x)===-1)return a.push(x),x;return We("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(x){const E=r[x.id],M=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,R=M.length;w<R;w++){const y=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,X=y.length;b<X;b++){const C=y[b];if(f(C,w,b,A)===!0){const O=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let V=0;V<k.length;V++){const B=k[V],z=g(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,O+H,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,H),H+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,E,M,A){const w=x.value,R=E+"_"+M;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{const y=A[R];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return A[R]=w,!0}else if(y.equals(w)===!1)return y.copy(w),!0}return!1}function p(x){const E=x.uniforms;let M=0;const A=16;for(let R=0,y=E.length;R<y;R++){const b=Array.isArray(E[R])?E[R]:[E[R]];for(let X=0,C=b.length;X<C;X++){const O=b[X],k=Array.isArray(O.value)?O.value:[O.value];for(let H=0,V=k.length;H<V;H++){const B=k[H],z=g(B),ee=M%A,K=ee%z.boundary,fe=ee+K;M+=K,fe!==0&&A-fe<z.storage&&(M+=A-fe),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=z.storage}}}const w=M%A;return w>0&&(M+=A-w),x.__size=M,x.__cache={},this}function g(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):De("WebGLRenderer: Unsupported uniform value type.",x),E}function _(x){const E=x.target;E.removeEventListener("dispose",_);const M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function m(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:u,update:d,dispose:m}}const fE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _n=null;function dE(){return _n===null&&(_n=new Qv(fE,16,16,lr,Wn),_n.name="DFG_LUT",_n.minFilter=Nt,_n.magFilter=Nt,_n.wrapS=kn,_n.wrapT=kn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}class hE{constructor(e={}){const{canvas:t=pv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:o=!1,reversedDepthBuffer:c=!1,outputBufferType:f=Qt}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=f,_=new Set([zc,kc,Oc]),m=new Set([Qt,An,Jr,Qr,Nc,Fc]),x=new Uint32Array(4),E=new Int32Array(4);let M=null,A=null;const w=[],R=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let X=!1;this._outputColorSpace=Zt;let C=0,O=0,k=null,H=-1,V=null;const B=new _t,z=new _t;let ee=null;const K=new Ze(0);let fe=0,ge=t.width,he=t.height,Oe=1,ct=null,at=null;const q=new _t(0,0,ge,he),ie=new _t(0,0,ge,he);let oe=!1;const Ne=new Td;let Ce=!1,Ie=!1;const bt=new ht,He=new U,je=new _t,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function pt(){return k===null?Oe:1}let P=i;function xt(S,L){return t.getContext(S,L)}try{const S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:o};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lc}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ot,!1),P===null){const L="webgl2";if(P=xt(L,S),P===null)throw xt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw We("WebGLRenderer: "+S.message),S}let qe,st,be,T,v,D,Z,j,$,ve,re,Ae,Pe,J,te,xe,Se,de,Be,I,se,ne,me;function Q(){qe=new hM(P),qe.init(),se=new iE(P,qe),st=new sM(P,qe,e,se),be=new tE(P,qe),st.reversedDepthBuffer&&c&&be.buffers.depth.setReversed(!0),T=new _M(P),v=new Vb,D=new nE(P,qe,be,v,st,se,T),Z=new dM(b),j=new Sx(P),ne=new iM(P,j),$=new pM(P,j,T,ne),ve=new vM(P,$,j,ne,T),de=new gM(P,st,D),te=new oM(v),re=new Bb(b,Z,qe,st,ne,te),Ae=new lE(b,v),Pe=new Hb,J=new Yb(qe),Se=new nM(b,Z,be,ve,p,u),xe=new eE(b,ve,st),me=new uE(P,T,st,be),Be=new rM(P,qe,T),I=new mM(P,qe,T),T.programs=re.programs,b.capabilities=st,b.extensions=qe,b.properties=v,b.renderLists=Pe,b.shadowMap=xe,b.state=be,b.info=T}Q(),g!==Qt&&(y=new yM(g,t.width,t.height,r,s));const W=new aE(b,P);this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const S=qe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=qe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(S){S!==void 0&&(Oe=S,this.setSize(ge,he,!1))},this.getSize=function(S){return S.set(ge,he)},this.setSize=function(S,L,G=!0){if(W.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=S,he=L,t.width=Math.floor(S*Oe),t.height=Math.floor(L*Oe),G===!0&&(t.style.width=S+"px",t.style.height=L+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(ge*Oe,he*Oe).floor()},this.setDrawingBufferSize=function(S,L,G){ge=S,he=L,Oe=G,t.width=Math.floor(S*G),t.height=Math.floor(L*G),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(g===Qt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(B)},this.getViewport=function(S){return S.copy(q)},this.setViewport=function(S,L,G,F){S.isVector4?q.set(S.x,S.y,S.z,S.w):q.set(S,L,G,F),be.viewport(B.copy(q).multiplyScalar(Oe).round())},this.getScissor=function(S){return S.copy(ie)},this.setScissor=function(S,L,G,F){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,L,G,F),be.scissor(z.copy(ie).multiplyScalar(Oe).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(S){be.setScissorTest(oe=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){at=S},this.getClearColor=function(S){return S.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,G=!0){let F=0;if(S){let N=!1;if(k!==null){const ce=k.texture.format;N=_.has(ce)}if(N){const ce=k.texture.type,pe=m.has(ce),le=Se.getClearColor(),Me=Se.getClearAlpha(),we=le.r,Ue=le.g,Ve=le.b;pe?(x[0]=we,x[1]=Ue,x[2]=Ve,x[3]=Me,P.clearBufferuiv(P.COLOR,0,x)):(E[0]=we,E[1]=Ue,E[2]=Ve,E[3]=Me,P.clearBufferiv(P.COLOR,0,E))}else F|=P.COLOR_BUFFER_BIT}L&&(F|=P.DEPTH_BUFFER_BIT),G&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),Se.dispose(),Pe.dispose(),J.dispose(),v.dispose(),Z.dispose(),ve.dispose(),ne.dispose(),me.dispose(),re.dispose(),W.dispose(),W.removeEventListener("sessionstart",il),W.removeEventListener("sessionend",rl),di.stop()};function ye(S){S.preventDefault(),oo("WebGLRenderer: Context Lost."),X=!0}function Le(){oo("WebGLRenderer: Context Restored."),X=!1;const S=T.autoReset,L=xe.enabled,G=xe.autoUpdate,F=xe.needsUpdate,N=xe.type;Q(),T.autoReset=S,xe.enabled=L,xe.autoUpdate=G,xe.needsUpdate=F,xe.type=N}function ot(S){We("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ke(S){const L=S.target;L.removeEventListener("dispose",Ke),Rn(L)}function Rn(S){Cn(S),v.remove(S)}function Cn(S){const L=v.get(S).programs;L!==void 0&&(L.forEach(function(G){re.releaseProgram(G)}),S.isShaderMaterial&&re.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,G,F,N,ce){L===null&&(L=nt);const pe=N.isMesh&&N.matrixWorld.determinant()<0,le=sh(S,L,G,F,N);be.setMaterial(F,pe);let Me=G.index,we=1;if(F.wireframe===!0){if(Me=$.getWireframeAttribute(G),Me===void 0)return;we=2}const Ue=G.drawRange,Ve=G.attributes.position;let Te=Ue.start*we,et=(Ue.start+Ue.count)*we;ce!==null&&(Te=Math.max(Te,ce.start*we),et=Math.min(et,(ce.start+ce.count)*we)),Me!==null?(Te=Math.max(Te,0),et=Math.min(et,Me.count)):Ve!=null&&(Te=Math.max(Te,0),et=Math.min(et,Ve.count));const mt=et-Te;if(mt<0||mt===1/0)return;ne.setup(N,F,le,G,Me);let dt,tt=Be;if(Me!==null&&(dt=j.get(Me),tt=I,tt.setIndex(dt)),N.isMesh)F.wireframe===!0?(be.setLineWidth(F.wireframeLinewidth*pt()),tt.setMode(P.LINES)):tt.setMode(P.TRIANGLES);else if(N.isLine){let Dt=F.linewidth;Dt===void 0&&(Dt=1),be.setLineWidth(Dt*pt()),N.isLineSegments?tt.setMode(P.LINES):N.isLineLoop?tt.setMode(P.LINE_LOOP):tt.setMode(P.LINE_STRIP)}else N.isPoints?tt.setMode(P.POINTS):N.isSprite&&tt.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ao("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Dt=N._multiDrawStarts,Ee=N._multiDrawCounts,Wt=N._multiDrawCount,$e=Me?j.get(Me).bytesPerElement:1,rn=v.get(F).currentProgram.getUniforms();for(let pn=0;pn<Wt;pn++)rn.setValue(P,"_gl_DrawID",pn),tt.render(Dt[pn]/$e,Ee[pn])}else if(N.isInstancedMesh)tt.renderInstances(Te,mt,N.count);else if(G.isInstancedBufferGeometry){const Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ee=Math.min(G.instanceCount,Dt);tt.renderInstances(Te,mt,Ee)}else tt.render(Te,mt)};function nl(S,L,G){S.transparent===!0&&S.side===ln&&S.forceSinglePass===!1?(S.side=Gt,S.needsUpdate=!0,as(S,L,G),S.side=ci,S.needsUpdate=!0,as(S,L,G),S.side=ln):as(S,L,G)}this.compile=function(S,L,G=null){G===null&&(G=S),A=J.get(G),A.init(L),R.push(A),G.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(A.pushLight(N),N.castShadow&&A.pushShadow(N))}),S!==G&&S.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(A.pushLight(N),N.castShadow&&A.pushShadow(N))}),A.setupLights();const F=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ce=N.material;if(ce)if(Array.isArray(ce))for(let pe=0;pe<ce.length;pe++){const le=ce[pe];nl(le,G,N),F.add(le)}else nl(ce,G,N),F.add(ce)}),A=R.pop(),F},this.compileAsync=function(S,L,G=null){const F=this.compile(S,L,G);return new Promise(N=>{function ce(){if(F.forEach(function(pe){v.get(pe).currentProgram.isReady()&&F.delete(pe)}),F.size===0){N(S);return}setTimeout(ce,10)}qe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Mo=null;function rh(S){Mo&&Mo(S)}function il(){di.stop()}function rl(){di.start()}const di=new Dd;di.setAnimationLoop(rh),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(S){Mo=S,W.setAnimationLoop(S),S===null?di.stop():di.start()},W.addEventListener("sessionstart",il),W.addEventListener("sessionend",rl),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;const G=W.enabled===!0&&W.isPresenting===!0,F=y!==null&&(k===null||G)&&y.begin(b,k);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(L),L=W.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,L,k),A=J.get(S,R.length),A.init(L),R.push(A),bt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Ne.setFromProjectionMatrix(bt,Mn,L.reversedDepth),Ie=this.localClippingEnabled,Ce=te.init(this.clippingPlanes,Ie),M=Pe.get(S,w.length),M.init(),w.push(M),W.enabled===!0&&W.isPresenting===!0){const pe=b.xr.getDepthSensingMesh();pe!==null&&bo(pe,L,-1/0,b.sortObjects)}bo(S,L,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(ct,at),ze=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ze&&Se.addToRenderList(M,S),this.info.render.frame++,Ce===!0&&te.beginShadows();const N=A.state.shadowsArray;if(xe.render(N,S,L),Ce===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(F&&y.hasRenderPass())===!1){const pe=M.opaque,le=M.transmissive;if(A.setupLights(),L.isArrayCamera){const Me=L.cameras;if(le.length>0)for(let we=0,Ue=Me.length;we<Ue;we++){const Ve=Me[we];ol(pe,le,S,Ve)}ze&&Se.render(S);for(let we=0,Ue=Me.length;we<Ue;we++){const Ve=Me[we];sl(M,S,Ve,Ve.viewport)}}else le.length>0&&ol(pe,le,S,L),ze&&Se.render(S),sl(M,S,L)}k!==null&&O===0&&(D.updateMultisampleRenderTarget(k),D.updateRenderTargetMipmap(k)),F&&y.end(b),S.isScene===!0&&S.onAfterRender(b,S,L),ne.resetDefaultState(),H=-1,V=null,R.pop(),R.length>0?(A=R[R.length-1],Ce===!0&&te.setGlobalState(b.clippingPlanes,A.state.camera)):A=null,w.pop(),w.length>0?M=w[w.length-1]:M=null};function bo(S,L,G,F){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ne.intersectsSprite(S)){F&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(bt);const pe=ve.update(S),le=S.material;le.visible&&M.push(S,pe,le,G,je.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ne.intersectsObject(S))){const pe=ve.update(S),le=S.material;if(F&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),je.copy(pe.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(bt)),Array.isArray(le)){const Me=pe.groups;for(let we=0,Ue=Me.length;we<Ue;we++){const Ve=Me[we],Te=le[Ve.materialIndex];Te&&Te.visible&&M.push(S,pe,Te,G,je.z,Ve)}}else le.visible&&M.push(S,pe,le,G,je.z,null)}}const ce=S.children;for(let pe=0,le=ce.length;pe<le;pe++)bo(ce[pe],L,G,F)}function sl(S,L,G,F){const{opaque:N,transmissive:ce,transparent:pe}=S;A.setupLightsView(G),Ce===!0&&te.setGlobalState(b.clippingPlanes,G),F&&be.viewport(B.copy(F)),N.length>0&&os(N,L,G),ce.length>0&&os(ce,L,G),pe.length>0&&os(pe,L,G),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ol(S,L,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){const Te=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new wn(1,1,{generateMipmaps:!0,type:Te?Wn:Qt,minFilter:Ei,samples:Math.max(4,st.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const ce=A.state.transmissionRenderTarget[F.id],pe=F.viewport||B;ce.setSize(pe.z*b.transmissionResolutionScale,pe.w*b.transmissionResolutionScale);const le=b.getRenderTarget(),Me=b.getActiveCubeFace(),we=b.getActiveMipmapLevel();b.setRenderTarget(ce),b.getClearColor(K),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),ze&&Se.render(G);const Ue=b.toneMapping;b.toneMapping=En;const Ve=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),Ce===!0&&te.setGlobalState(b.clippingPlanes,F),os(S,G,F),D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let et=0,mt=L.length;et<mt;et++){const dt=L[et],{object:tt,geometry:Dt,material:Ee,group:Wt}=dt;if(Ee.side===ln&&tt.layers.test(F.layers)){const $e=Ee.side;Ee.side=Gt,Ee.needsUpdate=!0,al(tt,G,F,Dt,Ee,Wt),Ee.side=$e,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce))}b.setRenderTarget(le,Me,we),b.setClearColor(K,fe),Ve!==void 0&&(F.viewport=Ve),b.toneMapping=Ue}function os(S,L,G){const F=L.isScene===!0?L.overrideMaterial:null;for(let N=0,ce=S.length;N<ce;N++){const pe=S[N],{object:le,geometry:Me,group:we}=pe;let Ue=pe.material;Ue.allowOverride===!0&&F!==null&&(Ue=F),le.layers.test(G.layers)&&al(le,L,G,Me,Ue,we)}}function al(S,L,G,F,N,ce){S.onBeforeRender(b,L,G,F,N,ce),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(b,L,G,F,S,ce),N.transparent===!0&&N.side===ln&&N.forceSinglePass===!1?(N.side=Gt,N.needsUpdate=!0,b.renderBufferDirect(G,L,F,N,S,ce),N.side=ci,N.needsUpdate=!0,b.renderBufferDirect(G,L,F,N,S,ce),N.side=ln):b.renderBufferDirect(G,L,F,N,S,ce),S.onAfterRender(b,L,G,F,N,ce)}function as(S,L,G){L.isScene!==!0&&(L=nt);const F=v.get(S),N=A.state.lights,ce=A.state.shadowsArray,pe=N.state.version,le=re.getParameters(S,N.state,ce,L,G),Me=re.getProgramCacheKey(le);let we=F.programs;F.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;const Ue=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;F.envMap=Z.get(S.envMap||F.environment,Ue),F.envMapRotation=F.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,we===void 0&&(S.addEventListener("dispose",Ke),we=new Map,F.programs=we);let Ve=we.get(Me);if(Ve!==void 0){if(F.currentProgram===Ve&&F.lightsStateVersion===pe)return ll(S,le),Ve}else le.uniforms=re.getUniforms(S),S.onBeforeCompile(le,b),Ve=re.acquireProgram(le,Me),we.set(Me,Ve),F.uniforms=le.uniforms;const Te=F.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=te.uniform),ll(S,le),F.needsLights=ah(S),F.lightsStateVersion=pe,F.needsLights&&(Te.ambientLightColor.value=N.state.ambient,Te.lightProbe.value=N.state.probe,Te.directionalLights.value=N.state.directional,Te.directionalLightShadows.value=N.state.directionalShadow,Te.spotLights.value=N.state.spot,Te.spotLightShadows.value=N.state.spotShadow,Te.rectAreaLights.value=N.state.rectArea,Te.ltc_1.value=N.state.rectAreaLTC1,Te.ltc_2.value=N.state.rectAreaLTC2,Te.pointLights.value=N.state.point,Te.pointLightShadows.value=N.state.pointShadow,Te.hemisphereLights.value=N.state.hemi,Te.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Te.spotLightMatrix.value=N.state.spotLightMatrix,Te.spotLightMap.value=N.state.spotLightMap,Te.pointShadowMatrix.value=N.state.pointShadowMatrix),F.currentProgram=Ve,F.uniformsList=null,Ve}function cl(S){if(S.uniformsList===null){const L=S.currentProgram.getUniforms();S.uniformsList=js.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function ll(S,L){const G=v.get(S);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function sh(S,L,G,F,N){L.isScene!==!0&&(L=nt),D.resetTextureUnits();const ce=L.fog,pe=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,le=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ur,Me=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,we=Z.get(F.envMap||pe,Me),Ue=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Te=!!G.morphAttributes.position,et=!!G.morphAttributes.normal,mt=!!G.morphAttributes.color;let dt=En;F.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(dt=b.toneMapping);const tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Dt=tt!==void 0?tt.length:0,Ee=v.get(F),Wt=A.state.lights;if(Ce===!0&&(Ie===!0||S!==V)){const Et=S===V&&F.id===H;te.setState(F,S,Et)}let $e=!1;F.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Wt.state.version||Ee.outputColorSpace!==le||N.isBatchedMesh&&Ee.batching===!1||!N.isBatchedMesh&&Ee.batching===!0||N.isBatchedMesh&&Ee.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ee.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ee.instancing===!1||!N.isInstancedMesh&&Ee.instancing===!0||N.isSkinnedMesh&&Ee.skinning===!1||!N.isSkinnedMesh&&Ee.skinning===!0||N.isInstancedMesh&&Ee.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ee.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ee.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ee.instancingMorph===!1&&N.morphTexture!==null||Ee.envMap!==we||F.fog===!0&&Ee.fog!==ce||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==te.numPlanes||Ee.numIntersection!==te.numIntersection)||Ee.vertexAlphas!==Ue||Ee.vertexTangents!==Ve||Ee.morphTargets!==Te||Ee.morphNormals!==et||Ee.morphColors!==mt||Ee.toneMapping!==dt||Ee.morphTargetsCount!==Dt)&&($e=!0):($e=!0,Ee.__version=F.version);let rn=Ee.currentProgram;$e===!0&&(rn=as(F,L,N));let pn=!1,hi=!1,Li=!1;const it=rn.getUniforms(),At=Ee.uniforms;if(be.useProgram(rn.program)&&(pn=!0,hi=!0,Li=!0),F.id!==H&&(H=F.id,hi=!0),pn||V!==S){be.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),it.setValue(P,"projectionMatrix",S.projectionMatrix),it.setValue(P,"viewMatrix",S.matrixWorldInverse);const qn=it.map.cameraPosition;qn!==void 0&&qn.setValue(P,He.setFromMatrixPosition(S.matrixWorld)),st.logarithmicDepthBuffer&&it.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&it.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),V!==S&&(V=S,hi=!0,Li=!0)}if(Ee.needsLights&&(Wt.state.directionalShadowMap.length>0&&it.setValue(P,"directionalShadowMap",Wt.state.directionalShadowMap,D),Wt.state.spotShadowMap.length>0&&it.setValue(P,"spotShadowMap",Wt.state.spotShadowMap,D),Wt.state.pointShadowMap.length>0&&it.setValue(P,"pointShadowMap",Wt.state.pointShadowMap,D)),N.isSkinnedMesh){it.setOptional(P,N,"bindMatrix"),it.setOptional(P,N,"bindMatrixInverse");const Et=N.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),it.setValue(P,"boneTexture",Et.boneTexture,D))}N.isBatchedMesh&&(it.setOptional(P,N,"batchingTexture"),it.setValue(P,"batchingTexture",N._matricesTexture,D),it.setOptional(P,N,"batchingIdTexture"),it.setValue(P,"batchingIdTexture",N._indirectTexture,D),it.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&it.setValue(P,"batchingColorTexture",N._colorsTexture,D));const Zn=G.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&de.update(N,G,rn),(hi||Ee.receiveShadow!==N.receiveShadow)&&(Ee.receiveShadow=N.receiveShadow,it.setValue(P,"receiveShadow",N.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(At.envMapIntensity.value=L.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=dE()),hi&&(it.setValue(P,"toneMappingExposure",b.toneMappingExposure),Ee.needsLights&&oh(At,Li),ce&&F.fog===!0&&Ae.refreshFogUniforms(At,ce),Ae.refreshMaterialUniforms(At,F,Oe,he,A.state.transmissionRenderTarget[S.id]),js.upload(P,cl(Ee),At,D)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(js.upload(P,cl(Ee),At,D),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&it.setValue(P,"center",N.center),it.setValue(P,"modelViewMatrix",N.modelViewMatrix),it.setValue(P,"normalMatrix",N.normalMatrix),it.setValue(P,"modelMatrix",N.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const Et=F.uniformsGroups;for(let qn=0,Ui=Et.length;qn<Ui;qn++){const ul=Et[qn];me.update(ul,rn),me.bind(ul,rn)}}return rn}function oh(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function ah(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(S,L,G){const F=v.get(S);F.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),v.get(S.texture).__webglTexture=L,v.get(S.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){const G=v.get(S);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0};const ch=P.createFramebuffer();this.setRenderTarget=function(S,L=0,G=0){k=S,C=L,O=G;let F=null,N=!1,ce=!1;if(S){const le=v.get(S);if(le.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(P.FRAMEBUFFER,le.__webglFramebuffer),B.copy(S.viewport),z.copy(S.scissor),ee=S.scissorTest,be.viewport(B),be.scissor(z),be.setScissorTest(ee),H=-1;return}else if(le.__webglFramebuffer===void 0)D.setupRenderTarget(S);else if(le.__hasExternalTextures)D.rebindTextures(S,v.get(S.texture).__webglTexture,v.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ue=S.depthTexture;if(le.__boundDepthTexture!==Ue){if(Ue!==null&&v.has(Ue)&&(S.width!==Ue.image.width||S.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(S)}}const Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ce=!0);const we=v.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(we[L])?F=we[L][G]:F=we[L],N=!0):S.samples>0&&D.useMultisampledRTT(S)===!1?F=v.get(S).__webglMultisampledFramebuffer:Array.isArray(we)?F=we[G]:F=we,B.copy(S.viewport),z.copy(S.scissor),ee=S.scissorTest}else B.copy(q).multiplyScalar(Oe).floor(),z.copy(ie).multiplyScalar(Oe).floor(),ee=oe;if(G!==0&&(F=ch),be.bindFramebuffer(P.FRAMEBUFFER,F)&&be.drawBuffers(S,F),be.viewport(B),be.scissor(z),be.setScissorTest(ee),N){const le=v.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,le.__webglTexture,G)}else if(ce){const le=L;for(let Me=0;Me<S.textures.length;Me++){const we=v.get(S.textures[Me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Me,we.__webglTexture,G,le)}}else if(S!==null&&G!==0){const le=v.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,le.__webglTexture,G)}H=-1},this.readRenderTargetPixels=function(S,L,G,F,N,ce,pe,le=0){if(!(S&&S.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=v.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){be.bindFramebuffer(P.FRAMEBUFFER,Me);try{const we=S.textures[le],Ue=we.format,Ve=we.type;if(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+le),!st.textureFormatReadable(Ue)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ve)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-F&&G>=0&&G<=S.height-N&&P.readPixels(L,G,F,N,se.convert(Ue),se.convert(Ve),ce)}finally{const we=k!==null?v.get(k).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(S,L,G,F,N,ce,pe,le=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=v.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me)if(L>=0&&L<=S.width-F&&G>=0&&G<=S.height-N){be.bindFramebuffer(P.FRAMEBUFFER,Me);const we=S.textures[le],Ue=we.format,Ve=we.type;if(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+le),!st.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.bufferData(P.PIXEL_PACK_BUFFER,ce.byteLength,P.STREAM_READ),P.readPixels(L,G,F,N,se.convert(Ue),se.convert(Ve),0);const et=k!==null?v.get(k).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,et);const mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await mv(P,mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ce),P.deleteBuffer(Te),P.deleteSync(mt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,G=0){const F=Math.pow(2,-G),N=Math.floor(S.image.width*F),ce=Math.floor(S.image.height*F),pe=L!==null?L.x:0,le=L!==null?L.y:0;D.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,pe,le,N,ce),be.unbindTexture()};const lh=P.createFramebuffer(),uh=P.createFramebuffer();this.copyTextureToTexture=function(S,L,G=null,F=null,N=0,ce=0){let pe,le,Me,we,Ue,Ve,Te,et,mt;const dt=S.isCompressedTexture?S.mipmaps[ce]:S.image;if(G!==null)pe=G.max.x-G.min.x,le=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,we=G.min.x,Ue=G.min.y,Ve=G.isBox3?G.min.z:0;else{const At=Math.pow(2,-N);pe=Math.floor(dt.width*At),le=Math.floor(dt.height*At),S.isDataArrayTexture?Me=dt.depth:S.isData3DTexture?Me=Math.floor(dt.depth*At):Me=1,we=0,Ue=0,Ve=0}F!==null?(Te=F.x,et=F.y,mt=F.z):(Te=0,et=0,mt=0);const tt=se.convert(L.format),Dt=se.convert(L.type);let Ee;L.isData3DTexture?(D.setTexture3D(L,0),Ee=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(D.setTexture2DArray(L,0),Ee=P.TEXTURE_2D_ARRAY):(D.setTexture2D(L,0),Ee=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);const Wt=P.getParameter(P.UNPACK_ROW_LENGTH),$e=P.getParameter(P.UNPACK_IMAGE_HEIGHT),rn=P.getParameter(P.UNPACK_SKIP_PIXELS),pn=P.getParameter(P.UNPACK_SKIP_ROWS),hi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,we),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ue),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ve);const Li=S.isDataArrayTexture||S.isData3DTexture,it=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){const At=v.get(S),Zn=v.get(L),Et=v.get(At.__renderTarget),qn=v.get(Zn.__renderTarget);be.bindFramebuffer(P.READ_FRAMEBUFFER,Et.__webglFramebuffer),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Ui=0;Ui<Me;Ui++)Li&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,v.get(S).__webglTexture,N,Ve+Ui),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,v.get(L).__webglTexture,ce,mt+Ui)),P.blitFramebuffer(we,Ue,pe,le,Te,et,pe,le,P.DEPTH_BUFFER_BIT,P.NEAREST);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||v.has(S)){const At=v.get(S),Zn=v.get(L);be.bindFramebuffer(P.READ_FRAMEBUFFER,lh),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,uh);for(let Et=0;Et<Me;Et++)Li?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,At.__webglTexture,N,Ve+Et):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,At.__webglTexture,N),it?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Zn.__webglTexture,ce,mt+Et):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Zn.__webglTexture,ce),N!==0?P.blitFramebuffer(we,Ue,pe,le,Te,et,pe,le,P.COLOR_BUFFER_BIT,P.NEAREST):it?P.copyTexSubImage3D(Ee,ce,Te,et,mt+Et,we,Ue,pe,le):P.copyTexSubImage2D(Ee,ce,Te,et,we,Ue,pe,le);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else it?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Ee,ce,Te,et,mt,pe,le,Me,tt,Dt,dt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(Ee,ce,Te,et,mt,pe,le,Me,tt,dt.data):P.texSubImage3D(Ee,ce,Te,et,mt,pe,le,Me,tt,Dt,dt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ce,Te,et,pe,le,tt,Dt,dt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ce,Te,et,dt.width,dt.height,tt,dt.data):P.texSubImage2D(P.TEXTURE_2D,ce,Te,et,pe,le,tt,Dt,dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Wt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$e),P.pixelStorei(P.UNPACK_SKIP_PIXELS,rn),P.pixelStorei(P.UNPACK_SKIP_ROWS,pn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,hi),ce===0&&L.generateMipmaps&&P.generateMipmap(Ee),be.unbindTexture()},this.initRenderTarget=function(S){v.get(S).__webglFramebuffer===void 0&&D.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?D.setTextureCube(S,0):S.isData3DTexture?D.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?D.setTexture2DArray(S,0):D.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){C=0,O=0,k=null,be.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const qc={swipe:{windup:.53,rest:1.85},lunge:{windup:.76,rest:2.5},bolt:{windup:.62,rest:2.1},fork:{windup:.9,rest:2.7},fan:{windup:.88,rest:2.25},rupture:{windup:1.32,rest:2.55}};function pE(n,e){return n.kind==="unfinished"?e>1.8?"lunge":"swipe":n.kind==="penitent"?n.casts%2?"fork":"bolt":["fan","rupture","bolt"][n.casts%3]}function mE(n,e){return n==="fork"?[-.14,.14]:n==="fan"?e?[-.44,-.22,0,.22,.44]:[-.26,0,.26]:[0]}function _E(n,e,t,i){const r=t.length(),s=n.kind==="penitent",a=Math.sin(n.age*1.55+n.seed),l=t.normalize(),u=new _e(l.y,-l.x),d=s?zn.clamp((r-6)*.65,-.8,1):Math.min(1,(r-1.5)*2.4),h=l.multiplyScalar(d).addScaledVector(u,a*(s?.92:.3));for(const o of e){if(n===o||!o.health)continue;const c=n.pos.clone().sub(o.pos);c.lengthSq()<2.56&&h.add(c.setLength((1.6-c.length())*1.45))}h.clampLength(0,1).multiplyScalar(n.speed*(n.hurt>0?.14:1)),n.velocity.lerp(h,1-Math.exp(-i*6)),n.pos.addScaledVector(n.velocity,i),n.stride+=n.velocity.length()*i}const Xr=[{name:"Admissions",pos:new _e(-3.55,13),entry:`ADMISSIONS   /   47
Iria Vale, bell keeper. Admitted with a second pulse.
She asked us to leave it alone.`},{name:"Burials",pos:new _e(3.55,17),entry:`BURIALS   /   47
Iria Vale. Cause of death: successful treatment.
Witness signature: MERCY-47.`}],gE={keep:`The stone takes your signature. Iria stops breathing.
A familiar voice says, “Wake Forty-Eight.”`,release:`You give the pulse back to Iria. Your hands go cold.
She opens her eyes. “Why are you wearing my face?”`},kd=[{x:-4,z:4.8,index:2,size:1.2,radius:.36},{x:4.55,z:7,index:11,size:2.3,radius:.21},{x:-4.7,z:10.2,index:4,size:3.5,radius:.82},{x:3.7,z:11,index:9,size:1.2,radius:.28},{x:-4.6,z:25,index:4,size:3.4,radius:.8},{x:4.7,z:39,index:4,size:3.5,radius:.82}],vE={idle:{frames:[0,1,2,3],ms:230,loop:!0},move:{frames:[4,5,6,7],ms:105,loop:!0},attack:{frames:[8,9],ms:160,loop:!1},hurt:{frames:[10,11],ms:110,loop:!1},death:{frames:[12,13,14,15],ms:145,loop:!1}},xE={idle:{frames:[1,2,1],ms:300,loop:!0},charge:{frames:[1,2,3],ms:125,loop:!1},fire:{frames:[4,5],ms:80,loop:!1},vent:{frames:[6,7,8],ms:115,loop:!1}},yE={blood:{frames:[0,1,2,3,4,5,6,7],ms:62,loop:!1},plasma:{frames:[8,9,10,11,12,13,14,15],ms:55,loop:!1},cinders:{frames:[16,17,18,19,20,21,22,23],ms:60,loop:!1},bile:{frames:[24,25,26,27,28,29,30,31],ms:76,loop:!1},echo:{frames:[32,33,34,35,36,37,38,39],ms:65,loop:!1},spores:{frames:[40,41,42,43,44,45,46,47],ms:70,loop:!1},portal:{frames:[48,49,50,51,52,53,54,55],ms:100,loop:!0},ash:{frames:[56,57,58,59,60,61,62,63],ms:125,loop:!0}},cn={unfinished:vE,pulsar:xE,effects:yE},xn=22,ir=46,{clamp:la}=zn,{sin:er,cos:zs}=Math;function yi(n,e,t,i,r,s){return{kind:n,pos:new _e(e,t),velocity:new _e,aim:new _e,pattern:"swipe",casts:0,seed:e*.81+t*.42,stride:0,size:i,health:r,maxHealth:r,speed:s,hurt:0,attack:0,cooldown:0,age:0,death:0}}const{charge:zd,fire:Bd,vent:Vd}=cn.pulsar,Yc=n=>n.ms*n.frames.length/1e3,Xu=Yc(zd),zr=Yc(Bd),Bs=zr+Yc(Vd);function Rt(n,e){const t=Math.floor(Math.max(0,e)*1e3/n.ms);return n.frames[n.loop?t%n.frames.length:Math.min(t,n.frames.length-1)]}class Gd{constructor(e){this.sound=e,this.tell("Hallow has counted its dead for nineteen years. Tonight, one is missing.",5)}sound;phase="hunt";records=[];verdict;get register(){return Xr.filter((t,i)=>!this.records.includes(i)).sort((t,i)=>t.pos.distanceToSquared(this.player)-i.pos.distanceToSquared(this.player))[0]}decide(e){this.phase==="choice"&&(this.verdict=e,this.phase="won",this.sound("portal"))}time=0;player=new _e;yaw=0;pitch=0;health=100;velocity=new _e;lean=0;walk=0;bob=0;gateLift=0;enemies=[yi("unfinished",0,6,2.65,2,1.1),yi("penitent",2.45,10,2.85,3,.72),yi("unfinished",-2.7,13,2.65,2,1.3)];boss=yi("custodian",0,41,5.1,12,.68);kits=[new _e(-2.6,6.5),new _e(2.2,27)];crates=[new _e(-4.45,5.6),new _e(4.3,29)];cells=[];ward=0;loot="";lootUntil=0;bolts=[];effects=[];message="";messageEnd=0;nextStep=0;nextHeartbeat=0;charge=0;cooldown=0;flash=0;damage=0;hit=0;kills=0;get objective(){switch(this.phase){case"hunt":return"Clear the causeway";case"record":return"Read "+this.register.name+" · "+this.records.length+"/2";case"defend":return"Survive the recall";case"seal":return"Break the gate seal";case"cross":return"Enter the sanctuary";case"boss":return"Silence the Custodian";case"heart":return"Listen at the altar";default:return""}}get destination(){return this.phase==="record"?this.register.pos.y:this.phase==="seal"?xn:this.phase==="heart"?ir:null}get destinationX(){return this.phase==="record"?this.register.pos.x:0}get canUse(){return this.phase==="record"?this.register.pos.distanceTo(this.player)<2.7:this.destination!==null&&Math.hypot(this.player.x,this.player.y-this.destination)<3.6}nearby(e,t=2.4){return e.find(i=>i.distanceTo(this.player)<t)}get action(){return this.canUse&&this.phase==="record"?"Read "+this.register.name:this.canUse?this.phase==="seal"?"Break seal":"Listen":this.nearby(this.crates)?"Open supplies":this.nearby(this.kits)?"Take medkit":this.nearby(this.cells)?"Absorb cell":""}collect(e){this.time>=this.lootUntil&&(this.loot="");const t=e&&this.nearby(this.crates),i=this.nearby(this.kits,e?2.4:1.1),r=this.nearby(this.cells,e?2.4:1.35),s=t||i||r;if(!s)return;const a=s===i?Math.min(35,100-this.health):0,l=Math.min(100-this.ward,s===t?30:s===r?15:35-a);if(!a&&!l){this.loot="Ward full",this.lootUntil=this.time+.3;return}this.health+=a,this.ward+=l;const u=s===t?this.crates:s===i?this.kits:this.cells;u.splice(u.indexOf(s),1),this.loot=[a&&"+"+a+" health",l&&"+"+l+" ward"].filter(Boolean).join("  ·  "),this.lootUntil=this.time+1.6,this.effects.push({pos:s,height:.85,kind:"echo",age:0}),this.sound(a?"health":"confirm")}get weaponFrame(){if(this.cooldown>0){const e=Bs-this.cooldown;return e<zr?Rt(Bd,e):Rt(Vd,e-zr)}return this.charge>0?Rt(zd,this.charge):Rt(cn.pulsar.idle,this.time)}get power(){return this.cooldown>0?0:this.charge/Xu}tell(e,t=2.5){this.message=e,this.messageEnd=this.time+t}pan(e){const t=e.clone().sub(this.player).normalize();return t.x*zs(this.yaw)-t.y*er(this.yaw)}get target(){let e,t=1/0;for(const i of this.enemies){if(i.health<=0)continue;const r=i.pos.clone().sub(this.player),s=r.x*er(this.yaw)+r.y*zs(this.yaw),a=r.x*zs(this.yaw)-r.y*er(this.yaw),l=1.55+Math.tan(this.pitch)*s,u=Math.min(.45,s*.035);s>0&&s<t&&Math.abs(a)<i.size*.24+u&&l>-.1-u&&l<i.size*.93+u&&(e=i,t=s)}return e}shoot(){this.sound("pulsar-fire"),this.flash=1,this.charge=0,this.cooldown=Bs;const e=this.target;if(!e){this.sound("stone");return}this.hit=1,e.health--,e.hurt=.22;const t=e.pos.clone().lerp(this.player,.12);this.effects.push({kind:e===this.boss?"plasma":"blood",pos:t,height:e.size*.52,age:0}),this.sound(e.health?`${e.kind}-hurt`:`${e.kind}-death`,this.pan(t)),e.health||(this.kills++,this.sound("splatter",this.pan(t)),e!==this.boss&&this.cells.push(e.pos.clone()),e===this.boss?(this.bolts=[],this.phase="heart",this.tell("The machine stopped. The second heartbeat didn’t.",4)):this.enemies.every(i=>!i.health)&&(this.bolts=[],this.phase=this.records.length===2?"seal":"record",this.sound("confirm"),this.tell(this.phase==="seal"?"The two entries fit together. The seal yields.":this.records.length?"One entry is missing. Find the other register.":"Two registers are still lit. Find out who they counted.",4)))}readRegister(){const e=this.register,t=Math.sign(e.pos.x);this.records.push(Xr.indexOf(e)),this.phase="defend",this.tell(e.entry,6),this.sound("murmur");const i=[yi("unfinished",-t*2.7,9,2.65,2,1.65),yi("penitent",-t*2.75,18,2.85,3,1)];this.records.length===2&&i.push(yi("unfinished",0,3,2.65,3,1.9));for(const r of i)r.age=-2.5,this.effects.push({kind:"portal",pos:r.pos.clone(),height:1.35,age:0});this.enemies.push(...i)}hurt(e){if(this.damage>.4)return;const t=Math.min(this.ward,e);this.ward-=t,this.health=Math.max(0,this.health-e+t),this.damage=1,this.sound(t===e?"deflect":"wound"),this.health||(this.phase="dead")}updateEnemy(e,t){if(!e.health){e.death+=t;return}e.age+=t,e.hurt=Math.max(0,e.hurt-t);const i=.25+Math.abs(er(e.seed))*.85;if(e.age>=i&&e.age-t<i&&this.sound(`${e.kind}-alert`,this.pan(e.pos)),e.age<2)return;e.cooldown-=t;const r=e===this.boss,s=this.player.clone().sub(e.pos),a=s.length();if(e.attack>0){if(e.attack=Math.max(0,e.attack-t),e.pattern==="lunge"&&e.attack<.24){const d=e.aim.clone().sub(e.pos);e.pos.add(d.clampLength(0,Math.min(t*8.5,Math.max(0,a-1.1))))}r||this.resolveProps(e.pos),e.attack||this.release(e);return}if(r){const d=new _e(2.85*er(e.age*.9),40+1.4*zs(e.age*.76));e.pos.lerp(d,1-Math.exp(-t*1.55))}else _E(e,this.enemies,s,t),this.resolveProps(e.pos),e.pos.clamp(new _e(-4.1,-3),new _e(4.1,xn-1.4));const l=r?19:e.kind==="penitent"?8:3.1;if(e.cooldown>0||e.hurt>0||a>l)return;e.pattern=pE(e,a),e.aim.copy(this.player),e.velocity.set(0,0);const u=qc[e.pattern];e.attack=u.windup,e.cooldown=u.rest*(r&&e.health<=6?.84:1),e.casts++,this.sound(`${e.kind}-attack`,this.pan(e.pos)),e.pattern==="rupture"&&this.tell("Move out of the red circle.",u.windup)}release(e){const{pattern:t,pos:i,aim:r}=e;if(t==="swipe"||t==="lunge"){i.distanceTo(this.player)<2&&r.distanceTo(this.player)<1.6&&this.hurt(t==="lunge"?16:12);return}if(t==="rupture"){this.sound("portal",this.pan(r)),this.effects.push({pos:r.clone(),age:0,height:1,kind:"plasma"}),r.distanceTo(this.player)<2.15&&this.hurt(24);return}const s=e===this.boss,a=r.clone().sub(i).normalize();for(const l of mE(t,s&&e.health<=6)){const u=a.clone().rotateAround(new _e,l).multiplyScalar(s?7.4:5.3);this.bolts.push({pos:i.clone(),velocity:u})}this.sound("deflect",this.pan(i))}resolveProps(e){for(const{x:t,z:i,radius:r}of kd){const s=e.clone().sub(new _e(t,i));s.length()<r+.32&&e.set(t,i).add(s.setLength(r+.32))}for(const t of[...this.crates,...Xr.map(i=>i.pos)]){const i=e.clone().sub(t);i.length()<1.1&&e.copy(t).add(i.setLength(1.1))}}move(e,t){this.yaw+=e.yaw,this.pitch=la(this.pitch+e.pitch,-.76,.76);const i=new _e(e.right,e.forward).clampLength(0,1),r=this.player.clone(),s=i.rotateAround(new _e,-this.yaw).multiplyScalar(4.85);this.velocity.lerp(s,1-Math.exp(-t*(s.lengthSq()?13:19))),this.player.addScaledVector(this.velocity,t),this.lean=zn.damp(this.lean,e.right*.018,8,t);for(const h of this.enemies){if(!h.health)continue;const o=this.player.clone().sub(h.pos),c=h===this.boss?2.8:1.12;o.length()<c&&this.player.copy(h.pos).add(o.setLength(c))}this.resolveProps(this.player);const a=this.phase==="boss"||this.phase==="heart",l=this.gateLift<.85?xn-1.25:this.phase==="boss"?37:ir-1;this.player.y=la(this.player.y,a?xn+1:-3,l);const u=Math.abs(this.player.y-xn)<2?2.25:4.25;this.player.x=la(this.player.x,-u,u);const d=r.distanceTo(this.player);this.walk+=d,this.bob=zn.damp(this.bob,er(this.walk*2.25)*.043*Math.min(1,d/Math.max(1e-4,t*3)),16,t),this.walk>this.nextStep&&(this.nextStep=this.walk+1.4,this.sound(["step1","step2","step3"][Math.floor(this.walk/1.4)%3]))}step(e,t){const i=Math.max(1,Math.ceil(t*90)),r={...e,yaw:e.yaw/i,pitch:e.pitch/i};for(let s=0;s<i;s++)this.advance(r,t/i,s===0),r.use=!1}advance(e,t,i){if(!(this.phase==="dead"||this.phase==="won"||this.phase==="choice")){if(this.time+=t,this.time>=this.messageEnd&&(this.message=""),this.move(e,t),this.flash=Math.max(0,this.flash-t*6),this.hit=Math.max(0,this.hit-t*4),this.damage=Math.max(0,this.damage-t*1.8),this.effects=this.effects.filter(r=>(r.age+=t)<.47),this.cooldown>0?(this.cooldown>Bs-zr&&this.cooldown-t<=Bs-zr&&this.sound("pulsar-vent"),this.cooldown-=t):(e.fire||this.charge>0)&&(this.charge||this.sound("pulsar-charge"),this.charge+=t,this.charge>=Xu&&this.shoot()),i&&this.collect(e.use&&!this.canUse),this.canUse&&e.use){if(this.phase==="record"){this.readRegister();return}if(this.phase==="heart"){this.phase="choice",this.sound("murmur");return}this.phase="cross",this.sound("gate"),this.tell("“Forty-seven. You signed her out. Now sign her back in.”",4)}this.phase==="cross"&&(this.gateLift=Math.min(1,this.gateLift+t*.72),this.player.y>xn+2&&(this.phase="boss",this.enemies.push(this.boss),this.tell("Strafe to evade the Custodian’s pulses.",3.5))),(this.phase==="heart"||this.health<=30)&&this.time>=this.nextHeartbeat&&(this.sound("heart"),this.nextHeartbeat=this.time+1.35);for(const r of this.enemies)this.updateEnemy(r,t);this.bolts=this.bolts.filter(r=>(r.pos.addScaledVector(r.velocity,t),r.pos.distanceTo(this.player)<.68?(this.hurt(18),!1):r.pos.y>-4&&r.pos.y<ir+1&&Math.abs(r.pos.x)<5.7))}}}const ut=o0(),Ri=Yr({x:ut,y:ut}),ua=Gr(Ri).max(16),lo=ut.int().min(0).max(100),SE=Yr({kind:jr(["unfinished","penitent","custodian"]),pos:Ri,velocity:Ri,aim:Ri,pattern:jr(ME()),casts:ut,seed:ut,stride:ut,size:ut.positive(),health:lo,maxHealth:lo,speed:ut,hurt:ut,attack:ut,cooldown:ut,age:ut,death:ut});function ME(){return Object.keys(qc)}const uo=Yr({phase:jr(["hunt","record","defend","seal","cross","boss","heart","choice","won"]),records:Gr(Jf([ba(0),ba(1)])).max(2),verdict:jr(["keep","release"]).optional(),time:ut.nonnegative(),player:Ri,health:lo.min(1),ward:lo,yaw:ut,pitch:ut,gateLift:ut.min(0).max(1),kills:ut,walk:ut,charge:ut,cooldown:ut,message:Og().max(500),messageEnd:ut,enemies:Gr(SE).min(1).max(9),kits:ua,crates:ua,cells:ua,bolts:Gr(Yr({pos:Ri,velocity:Ri})).max(48)}).refine(n=>!(new Set(n.records).size!==n.records.length||n.phase==="record"&&n.records.length===2||n.phase==="won"&&!n.verdict||n.phase==="boss"&&!n.enemies.some(e=>e.kind==="custodian"&&e.health>0)));function bE(n){return uo.parse(n)}function Nn(n){return new _e(n.x,n.y)}function EE(n,e){const t=new Gd(e),{enemies:i,bolts:r,kits:s,crates:a,cells:l,player:u,...d}=uo.parse(n);return Object.assign(t,d),t.player=Nn(u),t.crates=a.map(Nn),t.cells=l.map(Nn),t.kits=s.map(Nn),t.enemies=i.map(h=>({...h,pos:Nn(h.pos),velocity:Nn(h.velocity),aim:Nn(h.aim)})),t.boss=t.enemies.find(h=>h.kind==="custodian")??t.boss,t.bolts=r.map(h=>({pos:Nn(h.pos),velocity:Nn(h.velocity)})),t}const wE=Yr({version:ba(1),updatedAt:ut.int().positive(),current:uo,checkpoint:uo});function TE(n){if(n)try{return wE.safeParse(JSON.parse(n)).data}catch{return}}const $u="the-last-mercy:census:v1";class AE{constructor(e){this.change=e;try{this.slot=TE(localStorage.getItem($u))}catch{this.persistent=!1}}change;slot;sync;busy=!1;persistent=!0;status="Device saves";get label(){return this.persistent?this.status:"Device storage unavailable · "+this.status.replace("Device saves","Session only")}store(e){this.slot=e;try{localStorage.setItem($u,JSON.stringify(e)),this.persistent=!0}catch{this.persistent=!1}this.change()}save(e,t=!1){if(e.phase==="dead")return;const i=bE(e);this.store({version:1,updatedAt:Math.max(Date.now(),(this.slot?.updatedAt??0)+1),current:i,checkpoint:t||!this.slot?i:this.slot.checkpoint}),this.reconcile()}async start(){}async reconcile(){this.busy}}const Hd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Wd=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(r=>{i.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{const s=Wd(r);i.appendChild(s)}),i},RE=(n,e={})=>{const i={...Hd,...e};return Wd(["svg",i,n])};const CE=(...n)=>{const e=new Set;for(const t of n)if(typeof t=="string")for(const i of t.split(/\s+/))i&&e.add(i);return[...e].join(" ")};const Zu=n=>{if(n==null||typeof n!="object")return!1;for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&n[e]!=null)return!0;return!1};const PE=n=>{let e="",t=!1;for(const i of n){if(i==="-"||i==="_"||i<=" "){t=e.length>0;continue}e.length===0?e+=i.toLowerCase():e+=t?i.toUpperCase():i,t=!1}return e};const IE=n=>{const e=PE(n);return e.charAt(0).toUpperCase()+e.slice(1)};const DE=n=>Array.from(n.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),qu=n=>typeof n=="string"?n.split(" ").filter(Boolean):!n||!n.class?[]:n.class&&typeof n.class=="string"?n.class.split(" ").filter(Boolean):n.class&&Array.isArray(n.class)?n.class.filter(Boolean):[],Yu=(n,{nameAttr:e,icons:t,attrs:i})=>{const r=n.getAttribute(e);if(r==null)return;const s=IE(r),a=t[s];if(!a)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const l=DE(n),u=Zu(l)||Zu(i)?{}:{"aria-hidden":"true"},d={...Hd,"data-lucide":r,...u,...i,...l},h=qu(l),o=qu(i),c=CE("lucide",`lucide-${r}`,...h,...o);c&&Object.assign(d,{class:c});const f=RE(a,d);return n.parentNode?.replaceChild(f,n)};const LE=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];const UE=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"}]];const NE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const FE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const OE=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const kE=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const zE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const BE=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const VE=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];const Xd=({icons:n={},nameAttr:e="data-lucide",attrs:t={},root:i=document,inTemplates:r}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${e}]`)).forEach(a=>Yu(a,{nameAttr:e,icons:n,attrs:t})),r&&Array.from(i.querySelectorAll("template")).forEach(l=>Xd({icons:n,nameAttr:e,attrs:t,root:l.content,inTemplates:r})),e==="data-lucide"){const a=i.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(l=>Yu(l,{nameAttr:"icon-name",icons:n,attrs:t})))}};var Ir=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},fa={};var ju;function GE(){return ju||(ju=1,(function(n){(function(){var e=function(){this.init()};e.prototype={init:function(){var o=this||t;return o._counter=1e3,o._html5AudioPool=[],o.html5PoolSize=10,o._codecs={},o._howls=[],o._muted=!1,o._volume=1,o._canPlayEvent="canplaythrough",o._navigator=typeof window<"u"&&window.navigator?window.navigator:null,o.masterGain=null,o.noAudio=!1,o.usingWebAudio=!0,o.autoSuspend=!0,o.ctx=null,o.autoUnlock=!0,o._setup(),o},volume:function(o){var c=this||t;if(o=parseFloat(o),c.ctx||h(),typeof o<"u"&&o>=0&&o<=1){if(c._volume=o,c._muted)return c;c.usingWebAudio&&c.masterGain.gain.setValueAtTime(o,t.ctx.currentTime);for(var f=0;f<c._howls.length;f++)if(!c._howls[f]._webAudio)for(var p=c._howls[f]._getSoundIds(),g=0;g<p.length;g++){var _=c._howls[f]._soundById(p[g]);_&&_._node&&(_._node.volume=_._volume*o)}return c}return c._volume},mute:function(o){var c=this||t;c.ctx||h(),c._muted=o,c.usingWebAudio&&c.masterGain.gain.setValueAtTime(o?0:c._volume,t.ctx.currentTime);for(var f=0;f<c._howls.length;f++)if(!c._howls[f]._webAudio)for(var p=c._howls[f]._getSoundIds(),g=0;g<p.length;g++){var _=c._howls[f]._soundById(p[g]);_&&_._node&&(_._node.muted=o?!0:_._muted)}return c},stop:function(){for(var o=this||t,c=0;c<o._howls.length;c++)o._howls[c].stop();return o},unload:function(){for(var o=this||t,c=o._howls.length-1;c>=0;c--)o._howls[c].unload();return o.usingWebAudio&&o.ctx&&typeof o.ctx.close<"u"&&(o.ctx.close(),o.ctx=null,h()),o},codecs:function(o){return(this||t)._codecs[o.replace(/^x-/,"")]},_setup:function(){var o=this||t;if(o.state=o.ctx&&o.ctx.state||"suspended",o._autoSuspend(),!o.usingWebAudio)if(typeof Audio<"u")try{var c=new Audio;typeof c.oncanplaythrough>"u"&&(o._canPlayEvent="canplay")}catch{o.noAudio=!0}else o.noAudio=!0;try{var c=new Audio;c.muted&&(o.noAudio=!0)}catch{}return o.noAudio||o._setupCodecs(),o},_setupCodecs:function(){var o=this||t,c=null;try{c=typeof Audio<"u"?new Audio:null}catch{return o}if(!c||typeof c.canPlayType!="function")return o;var f=c.canPlayType("audio/mpeg;").replace(/^no$/,""),p=o._navigator?o._navigator.userAgent:"",g=p.match(/OPR\/(\d+)/g),_=g&&parseInt(g[0].split("/")[1],10)<33,m=p.indexOf("Safari")!==-1&&p.indexOf("Chrome")===-1,x=p.match(/Version\/(.*?) /),E=m&&x&&parseInt(x[1],10)<15;return o._codecs={mp3:!!(!_&&(f||c.canPlayType("audio/mp3;").replace(/^no$/,""))),mpeg:!!f,opus:!!c.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!c.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!c.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(c.canPlayType('audio/wav; codecs="1"')||c.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!c.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;")||c.canPlayType("audio/m4a;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(c.canPlayType("audio/x-m4b;")||c.canPlayType("audio/m4b;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;")||c.canPlayType("audio/mp4;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!!(!E&&c.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!!(!E&&c.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!c.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(c.canPlayType("audio/x-flac;")||c.canPlayType("audio/flac;")).replace(/^no$/,"")},o},_unlockAudio:function(){var o=this||t;if(!(o._audioUnlocked||!o.ctx)){o._audioUnlocked=!1,o.autoUnlock=!1,!o._mobileUnloaded&&o.ctx.sampleRate!==44100&&(o._mobileUnloaded=!0,o.unload()),o._scratchBuffer=o.ctx.createBuffer(1,1,22050);var c=function(f){for(;o._html5AudioPool.length<o.html5PoolSize;)try{var p=new Audio;p._unlocked=!0,o._releaseHtml5Audio(p)}catch{o.noAudio=!0;break}for(var g=0;g<o._howls.length;g++)if(!o._howls[g]._webAudio)for(var _=o._howls[g]._getSoundIds(),m=0;m<_.length;m++){var x=o._howls[g]._soundById(_[m]);x&&x._node&&!x._node._unlocked&&(x._node._unlocked=!0,x._node.load())}o._autoResume();var E=o.ctx.createBufferSource();E.buffer=o._scratchBuffer,E.connect(o.ctx.destination),typeof E.start>"u"?E.noteOn(0):E.start(0),typeof o.ctx.resume=="function"&&o.ctx.resume(),E.onended=function(){E.disconnect(0),o._audioUnlocked=!0,document.removeEventListener("touchstart",c,!0),document.removeEventListener("touchend",c,!0),document.removeEventListener("click",c,!0),document.removeEventListener("keydown",c,!0);for(var M=0;M<o._howls.length;M++)o._howls[M]._emit("unlock")}};return document.addEventListener("touchstart",c,!0),document.addEventListener("touchend",c,!0),document.addEventListener("click",c,!0),document.addEventListener("keydown",c,!0),o}},_obtainHtml5Audio:function(){var o=this||t;if(o._html5AudioPool.length)return o._html5AudioPool.pop();var c=new Audio().play();return c&&typeof Promise<"u"&&(c instanceof Promise||typeof c.then=="function")&&c.catch(function(){console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")}),new Audio},_releaseHtml5Audio:function(o){var c=this||t;return o._unlocked&&c._html5AudioPool.push(o),c},_autoSuspend:function(){var o=this;if(!(!o.autoSuspend||!o.ctx||typeof o.ctx.suspend>"u"||!t.usingWebAudio)){for(var c=0;c<o._howls.length;c++)if(o._howls[c]._webAudio){for(var f=0;f<o._howls[c]._sounds.length;f++)if(!o._howls[c]._sounds[f]._paused)return o}return o._suspendTimer&&clearTimeout(o._suspendTimer),o._suspendTimer=setTimeout(function(){if(o.autoSuspend){o._suspendTimer=null,o.state="suspending";var p=function(){o.state="suspended",o._resumeAfterSuspend&&(delete o._resumeAfterSuspend,o._autoResume())};o.ctx.suspend().then(p,p)}},3e4),o}},_autoResume:function(){var o=this;if(!(!o.ctx||typeof o.ctx.resume>"u"||!t.usingWebAudio))return o.state==="running"&&o.ctx.state!=="interrupted"&&o._suspendTimer?(clearTimeout(o._suspendTimer),o._suspendTimer=null):o.state==="suspended"||o.state==="running"&&o.ctx.state==="interrupted"?(o.ctx.resume().then(function(){o.state="running";for(var c=0;c<o._howls.length;c++)o._howls[c]._emit("resume")}),o._suspendTimer&&(clearTimeout(o._suspendTimer),o._suspendTimer=null)):o.state==="suspending"&&(o._resumeAfterSuspend=!0),o}};var t=new e,i=function(o){var c=this;if(!o.src||o.src.length===0){console.error("An array of source files must be passed with any new Howl.");return}c.init(o)};i.prototype={init:function(o){var c=this;return t.ctx||h(),c._autoplay=o.autoplay||!1,c._format=typeof o.format!="string"?o.format:[o.format],c._html5=o.html5||!1,c._muted=o.mute||!1,c._loop=o.loop||!1,c._pool=o.pool||5,c._preload=typeof o.preload=="boolean"||o.preload==="metadata"?o.preload:!0,c._rate=o.rate||1,c._sprite=o.sprite||{},c._src=typeof o.src!="string"?o.src:[o.src],c._volume=o.volume!==void 0?o.volume:1,c._xhr={method:o.xhr&&o.xhr.method?o.xhr.method:"GET",headers:o.xhr&&o.xhr.headers?o.xhr.headers:null,withCredentials:o.xhr&&o.xhr.withCredentials?o.xhr.withCredentials:!1},c._duration=0,c._state="unloaded",c._sounds=[],c._endTimers={},c._queue=[],c._playLock=!1,c._onend=o.onend?[{fn:o.onend}]:[],c._onfade=o.onfade?[{fn:o.onfade}]:[],c._onload=o.onload?[{fn:o.onload}]:[],c._onloaderror=o.onloaderror?[{fn:o.onloaderror}]:[],c._onplayerror=o.onplayerror?[{fn:o.onplayerror}]:[],c._onpause=o.onpause?[{fn:o.onpause}]:[],c._onplay=o.onplay?[{fn:o.onplay}]:[],c._onstop=o.onstop?[{fn:o.onstop}]:[],c._onmute=o.onmute?[{fn:o.onmute}]:[],c._onvolume=o.onvolume?[{fn:o.onvolume}]:[],c._onrate=o.onrate?[{fn:o.onrate}]:[],c._onseek=o.onseek?[{fn:o.onseek}]:[],c._onunlock=o.onunlock?[{fn:o.onunlock}]:[],c._onresume=[],c._webAudio=t.usingWebAudio&&!c._html5,typeof t.ctx<"u"&&t.ctx&&t.autoUnlock&&t._unlockAudio(),t._howls.push(c),c._autoplay&&c._queue.push({event:"play",action:function(){c.play()}}),c._preload&&c._preload!=="none"&&c.load(),c},load:function(){var o=this,c=null;if(t.noAudio){o._emit("loaderror",null,"No audio support.");return}typeof o._src=="string"&&(o._src=[o._src]);for(var f=0;f<o._src.length;f++){var p,g;if(o._format&&o._format[f])p=o._format[f];else{if(g=o._src[f],typeof g!="string"){o._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");continue}p=/^data:audio\/([^;,]+);/i.exec(g),p||(p=/\.([^.]+)$/.exec(g.split("?",1)[0])),p&&(p=p[1].toLowerCase())}if(p||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),p&&t.codecs(p)){c=o._src[f];break}}if(!c){o._emit("loaderror",null,"No codec support for selected audio sources.");return}return o._src=c,o._state="loading",window.location.protocol==="https:"&&c.slice(0,5)==="http:"&&(o._html5=!0,o._webAudio=!1),new r(o),o._webAudio&&a(o),o},play:function(o,c){var f=this,p=null;if(typeof o=="number")p=o,o=null;else{if(typeof o=="string"&&f._state==="loaded"&&!f._sprite[o])return null;if(typeof o>"u"&&(o="__default",!f._playLock)){for(var g=0,_=0;_<f._sounds.length;_++)f._sounds[_]._paused&&!f._sounds[_]._ended&&(g++,p=f._sounds[_]._id);g===1?o=null:p=null}}var m=p?f._soundById(p):f._inactiveSound();if(!m)return null;if(p&&!o&&(o=m._sprite||"__default"),f._state!=="loaded"){m._sprite=o,m._ended=!1;var x=m._id;return f._queue.push({event:"play",action:function(){f.play(x)}}),x}if(p&&!m._paused)return c||f._loadQueue("play"),m._id;f._webAudio&&t._autoResume();var E=Math.max(0,m._seek>0?m._seek:f._sprite[o][0]/1e3),M=Math.max(0,(f._sprite[o][0]+f._sprite[o][1])/1e3-E),A=M*1e3/Math.abs(m._rate),w=f._sprite[o][0]/1e3,R=(f._sprite[o][0]+f._sprite[o][1])/1e3;m._sprite=o,m._ended=!1;var y=function(){m._paused=!1,m._seek=E,m._start=w,m._stop=R,m._loop=!!(m._loop||f._sprite[o][2])};if(E>=R){f._ended(m);return}var b=m._node;if(f._webAudio){var X=function(){f._playLock=!1,y(),f._refreshBuffer(m);var H=m._muted||f._muted?0:m._volume;b.gain.setValueAtTime(H,t.ctx.currentTime),m._playStart=t.ctx.currentTime,typeof b.bufferSource.start>"u"?m._loop?b.bufferSource.noteGrainOn(0,E,86400):b.bufferSource.noteGrainOn(0,E,M):m._loop?b.bufferSource.start(0,E,86400):b.bufferSource.start(0,E,M),A!==1/0&&(f._endTimers[m._id]=setTimeout(f._ended.bind(f,m),A)),c||setTimeout(function(){f._emit("play",m._id),f._loadQueue()},0)};t.state==="running"&&t.ctx.state!=="interrupted"?X():(f._playLock=!0,f.once("resume",X),f._clearTimer(m._id))}else{var C=function(){b.currentTime=E,b.muted=m._muted||f._muted||t._muted||b.muted,b.volume=m._volume*t.volume(),b.playbackRate=m._rate;try{var H=b.play();if(H&&typeof Promise<"u"&&(H instanceof Promise||typeof H.then=="function")?(f._playLock=!0,y(),H.then(function(){f._playLock=!1,b._unlocked=!0,c?f._loadQueue():f._emit("play",m._id)}).catch(function(){f._playLock=!1,f._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),m._ended=!0,m._paused=!0})):c||(f._playLock=!1,y(),f._emit("play",m._id)),b.playbackRate=m._rate,b.paused){f._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");return}o!=="__default"||m._loop?f._endTimers[m._id]=setTimeout(f._ended.bind(f,m),A):(f._endTimers[m._id]=function(){f._ended(m),b.removeEventListener("ended",f._endTimers[m._id],!1)},b.addEventListener("ended",f._endTimers[m._id],!1))}catch(V){f._emit("playerror",m._id,V)}};b.src==="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"&&(b.src=f._src,b.load());var O=window&&window.ejecta||!b.readyState&&t._navigator.isCocoonJS;if(b.readyState>=3||O)C();else{f._playLock=!0,f._state="loading";var k=function(){f._state="loaded",C(),b.removeEventListener(t._canPlayEvent,k,!1)};b.addEventListener(t._canPlayEvent,k,!1),f._clearTimer(m._id)}}return m._id},pause:function(o){var c=this;if(c._state!=="loaded"||c._playLock)return c._queue.push({event:"pause",action:function(){c.pause(o)}}),c;for(var f=c._getSoundIds(o),p=0;p<f.length;p++){c._clearTimer(f[p]);var g=c._soundById(f[p]);if(g&&!g._paused&&(g._seek=c.seek(f[p]),g._rateSeek=0,g._paused=!0,c._stopFade(f[p]),g._node))if(c._webAudio){if(!g._node.bufferSource)continue;typeof g._node.bufferSource.stop>"u"?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0),c._cleanBuffer(g._node)}else(!isNaN(g._node.duration)||g._node.duration===1/0)&&g._node.pause();arguments[1]||c._emit("pause",g?g._id:null)}return c},stop:function(o,c){var f=this;if(f._state!=="loaded"||f._playLock)return f._queue.push({event:"stop",action:function(){f.stop(o)}}),f;for(var p=f._getSoundIds(o),g=0;g<p.length;g++){f._clearTimer(p[g]);var _=f._soundById(p[g]);_&&(_._seek=_._start||0,_._rateSeek=0,_._paused=!0,_._ended=!0,f._stopFade(p[g]),_._node&&(f._webAudio?_._node.bufferSource&&(typeof _._node.bufferSource.stop>"u"?_._node.bufferSource.noteOff(0):_._node.bufferSource.stop(0),f._cleanBuffer(_._node)):(!isNaN(_._node.duration)||_._node.duration===1/0)&&(_._node.currentTime=_._start||0,_._node.pause(),_._node.duration===1/0&&f._clearSound(_._node))),c||f._emit("stop",_._id))}return f},mute:function(o,c){var f=this;if(f._state!=="loaded"||f._playLock)return f._queue.push({event:"mute",action:function(){f.mute(o,c)}}),f;if(typeof c>"u")if(typeof o=="boolean")f._muted=o;else return f._muted;for(var p=f._getSoundIds(c),g=0;g<p.length;g++){var _=f._soundById(p[g]);_&&(_._muted=o,_._interval&&f._stopFade(_._id),f._webAudio&&_._node?_._node.gain.setValueAtTime(o?0:_._volume,t.ctx.currentTime):_._node&&(_._node.muted=t._muted?!0:o),f._emit("mute",_._id))}return f},volume:function(){var o=this,c=arguments,f,p;if(c.length===0)return o._volume;if(c.length===1||c.length===2&&typeof c[1]>"u"){var g=o._getSoundIds(),_=g.indexOf(c[0]);_>=0?p=parseInt(c[0],10):f=parseFloat(c[0])}else c.length>=2&&(f=parseFloat(c[0]),p=parseInt(c[1],10));var m;if(typeof f<"u"&&f>=0&&f<=1){if(o._state!=="loaded"||o._playLock)return o._queue.push({event:"volume",action:function(){o.volume.apply(o,c)}}),o;typeof p>"u"&&(o._volume=f),p=o._getSoundIds(p);for(var x=0;x<p.length;x++)m=o._soundById(p[x]),m&&(m._volume=f,c[2]||o._stopFade(p[x]),o._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(f,t.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=f*t.volume()),o._emit("volume",m._id))}else return m=p?o._soundById(p):o._sounds[0],m?m._volume:0;return o},fade:function(o,c,f,p){var g=this;if(g._state!=="loaded"||g._playLock)return g._queue.push({event:"fade",action:function(){g.fade(o,c,f,p)}}),g;o=Math.min(Math.max(0,parseFloat(o)),1),c=Math.min(Math.max(0,parseFloat(c)),1),f=parseFloat(f),g.volume(o,p);for(var _=g._getSoundIds(p),m=0;m<_.length;m++){var x=g._soundById(_[m]);if(x){if(p||g._stopFade(_[m]),g._webAudio&&!x._muted){var E=t.ctx.currentTime,M=E+f/1e3;x._volume=o,x._node.gain.setValueAtTime(o,E),x._node.gain.linearRampToValueAtTime(c,M)}g._startFadeInterval(x,o,c,f,_[m],typeof p>"u")}}return g},_startFadeInterval:function(o,c,f,p,g,_){var m=this,x=c,E=f-c,M=Math.abs(E/.01),A=Math.max(4,M>0?p/M:p),w=Date.now();o._fadeTo=f,o._interval=setInterval(function(){var R=(Date.now()-w)/p;w=Date.now(),x+=E*R,x=Math.round(x*100)/100,E<0?x=Math.max(f,x):x=Math.min(f,x),m._webAudio?o._volume=x:m.volume(x,o._id,!0),_&&(m._volume=x),(f<c&&x<=f||f>c&&x>=f)&&(clearInterval(o._interval),o._interval=null,o._fadeTo=null,m.volume(f,o._id),m._emit("fade",o._id))},A)},_stopFade:function(o){var c=this,f=c._soundById(o);return f&&f._interval&&(c._webAudio&&f._node.gain.cancelScheduledValues(t.ctx.currentTime),clearInterval(f._interval),f._interval=null,c.volume(f._fadeTo,o),f._fadeTo=null,c._emit("fade",o)),c},loop:function(){var o=this,c=arguments,f,p,g;if(c.length===0)return o._loop;if(c.length===1)if(typeof c[0]=="boolean")f=c[0],o._loop=f;else return g=o._soundById(parseInt(c[0],10)),g?g._loop:!1;else c.length===2&&(f=c[0],p=parseInt(c[1],10));for(var _=o._getSoundIds(p),m=0;m<_.length;m++)g=o._soundById(_[m]),g&&(g._loop=f,o._webAudio&&g._node&&g._node.bufferSource&&(g._node.bufferSource.loop=f,f&&(g._node.bufferSource.loopStart=g._start||0,g._node.bufferSource.loopEnd=g._stop,o.playing(_[m])&&(o.pause(_[m],!0),o.play(_[m],!0)))));return o},rate:function(){var o=this,c=arguments,f,p;if(c.length===0)p=o._sounds[0]._id;else if(c.length===1){var g=o._getSoundIds(),_=g.indexOf(c[0]);_>=0?p=parseInt(c[0],10):f=parseFloat(c[0])}else c.length===2&&(f=parseFloat(c[0]),p=parseInt(c[1],10));var m;if(typeof f=="number"){if(o._state!=="loaded"||o._playLock)return o._queue.push({event:"rate",action:function(){o.rate.apply(o,c)}}),o;typeof p>"u"&&(o._rate=f),p=o._getSoundIds(p);for(var x=0;x<p.length;x++)if(m=o._soundById(p[x]),m){o.playing(p[x])&&(m._rateSeek=o.seek(p[x]),m._playStart=o._webAudio?t.ctx.currentTime:m._playStart),m._rate=f,o._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.setValueAtTime(f,t.ctx.currentTime):m._node&&(m._node.playbackRate=f);var E=o.seek(p[x]),M=(o._sprite[m._sprite][0]+o._sprite[m._sprite][1])/1e3-E,A=M*1e3/Math.abs(m._rate);(o._endTimers[p[x]]||!m._paused)&&(o._clearTimer(p[x]),o._endTimers[p[x]]=setTimeout(o._ended.bind(o,m),A)),o._emit("rate",m._id)}}else return m=o._soundById(p),m?m._rate:o._rate;return o},seek:function(){var o=this,c=arguments,f,p;if(c.length===0)o._sounds.length&&(p=o._sounds[0]._id);else if(c.length===1){var g=o._getSoundIds(),_=g.indexOf(c[0]);_>=0?p=parseInt(c[0],10):o._sounds.length&&(p=o._sounds[0]._id,f=parseFloat(c[0]))}else c.length===2&&(f=parseFloat(c[0]),p=parseInt(c[1],10));if(typeof p>"u")return 0;if(typeof f=="number"&&(o._state!=="loaded"||o._playLock))return o._queue.push({event:"seek",action:function(){o.seek.apply(o,c)}}),o;var m=o._soundById(p);if(m)if(typeof f=="number"&&f>=0){var x=o.playing(p);x&&o.pause(p,!0),m._seek=f,m._ended=!1,o._clearTimer(p),!o._webAudio&&m._node&&!isNaN(m._node.duration)&&(m._node.currentTime=f);var E=function(){x&&o.play(p,!0),o._emit("seek",p)};if(x&&!o._webAudio){var M=function(){o._playLock?setTimeout(M,0):E()};setTimeout(M,0)}else E()}else if(o._webAudio){var A=o.playing(p)?t.ctx.currentTime-m._playStart:0,w=m._rateSeek?m._rateSeek-m._seek:0;return m._seek+(w+A*Math.abs(m._rate))}else return m._node.currentTime;return o},playing:function(o){var c=this;if(typeof o=="number"){var f=c._soundById(o);return f?!f._paused:!1}for(var p=0;p<c._sounds.length;p++)if(!c._sounds[p]._paused)return!0;return!1},duration:function(o){var c=this,f=c._duration,p=c._soundById(o);return p&&(f=c._sprite[p._sprite][1]/1e3),f},state:function(){return this._state},unload:function(){for(var o=this,c=o._sounds,f=0;f<c.length;f++)c[f]._paused||o.stop(c[f]._id),o._webAudio||(o._clearSound(c[f]._node),c[f]._node.removeEventListener("error",c[f]._errorFn,!1),c[f]._node.removeEventListener(t._canPlayEvent,c[f]._loadFn,!1),c[f]._node.removeEventListener("ended",c[f]._endFn,!1),t._releaseHtml5Audio(c[f]._node)),delete c[f]._node,o._clearTimer(c[f]._id);var p=t._howls.indexOf(o);p>=0&&t._howls.splice(p,1);var g=!0;for(f=0;f<t._howls.length;f++)if(t._howls[f]._src===o._src||o._src.indexOf(t._howls[f]._src)>=0){g=!1;break}return s&&g&&delete s[o._src],t.noAudio=!1,o._state="unloaded",o._sounds=[],o=null,null},on:function(o,c,f,p){var g=this,_=g["_on"+o];return typeof c=="function"&&_.push(p?{id:f,fn:c,once:p}:{id:f,fn:c}),g},off:function(o,c,f){var p=this,g=p["_on"+o],_=0;if(typeof c=="number"&&(f=c,c=null),c||f)for(_=0;_<g.length;_++){var m=f===g[_].id;if(c===g[_].fn&&m||!c&&m){g.splice(_,1);break}}else if(o)p["_on"+o]=[];else{var x=Object.keys(p);for(_=0;_<x.length;_++)x[_].indexOf("_on")===0&&Array.isArray(p[x[_]])&&(p[x[_]]=[])}return p},once:function(o,c,f){var p=this;return p.on(o,c,f,1),p},_emit:function(o,c,f){for(var p=this,g=p["_on"+o],_=g.length-1;_>=0;_--)(!g[_].id||g[_].id===c||o==="load")&&(setTimeout((function(m){m.call(this,c,f)}).bind(p,g[_].fn),0),g[_].once&&p.off(o,g[_].fn,g[_].id));return p._loadQueue(o),p},_loadQueue:function(o){var c=this;if(c._queue.length>0){var f=c._queue[0];f.event===o&&(c._queue.shift(),c._loadQueue()),o||f.action()}return c},_ended:function(o){var c=this,f=o._sprite;if(!c._webAudio&&o._node&&!o._node.paused&&!o._node.ended&&o._node.currentTime<o._stop)return setTimeout(c._ended.bind(c,o),100),c;var p=!!(o._loop||c._sprite[f][2]);if(c._emit("end",o._id),!c._webAudio&&p&&c.stop(o._id,!0).play(o._id),c._webAudio&&p){c._emit("play",o._id),o._seek=o._start||0,o._rateSeek=0,o._playStart=t.ctx.currentTime;var g=(o._stop-o._start)*1e3/Math.abs(o._rate);c._endTimers[o._id]=setTimeout(c._ended.bind(c,o),g)}return c._webAudio&&!p&&(o._paused=!0,o._ended=!0,o._seek=o._start||0,o._rateSeek=0,c._clearTimer(o._id),c._cleanBuffer(o._node),t._autoSuspend()),!c._webAudio&&!p&&c.stop(o._id,!0),c},_clearTimer:function(o){var c=this;if(c._endTimers[o]){if(typeof c._endTimers[o]!="function")clearTimeout(c._endTimers[o]);else{var f=c._soundById(o);f&&f._node&&f._node.removeEventListener("ended",c._endTimers[o],!1)}delete c._endTimers[o]}return c},_soundById:function(o){for(var c=this,f=0;f<c._sounds.length;f++)if(o===c._sounds[f]._id)return c._sounds[f];return null},_inactiveSound:function(){var o=this;o._drain();for(var c=0;c<o._sounds.length;c++)if(o._sounds[c]._ended)return o._sounds[c].reset();return new r(o)},_drain:function(){var o=this,c=o._pool,f=0,p=0;if(!(o._sounds.length<c)){for(p=0;p<o._sounds.length;p++)o._sounds[p]._ended&&f++;for(p=o._sounds.length-1;p>=0;p--){if(f<=c)return;o._sounds[p]._ended&&(o._webAudio&&o._sounds[p]._node&&o._sounds[p]._node.disconnect(0),o._sounds.splice(p,1),f--)}}},_getSoundIds:function(o){var c=this;if(typeof o>"u"){for(var f=[],p=0;p<c._sounds.length;p++)f.push(c._sounds[p]._id);return f}else return[o]},_refreshBuffer:function(o){var c=this;return o._node.bufferSource=t.ctx.createBufferSource(),o._node.bufferSource.buffer=s[c._src],o._panner?o._node.bufferSource.connect(o._panner):o._node.bufferSource.connect(o._node),o._node.bufferSource.loop=o._loop,o._loop&&(o._node.bufferSource.loopStart=o._start||0,o._node.bufferSource.loopEnd=o._stop||0),o._node.bufferSource.playbackRate.setValueAtTime(o._rate,t.ctx.currentTime),c},_cleanBuffer:function(o){var c=this,f=t._navigator&&t._navigator.vendor.indexOf("Apple")>=0;if(!o.bufferSource)return c;if(t._scratchBuffer&&o.bufferSource&&(o.bufferSource.onended=null,o.bufferSource.disconnect(0),f))try{o.bufferSource.buffer=t._scratchBuffer}catch{}return o.bufferSource=null,c},_clearSound:function(o){var c=/MSIE |Trident\//.test(t._navigator&&t._navigator.userAgent);c||(o.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")}};var r=function(o){this._parent=o,this.init()};r.prototype={init:function(){var o=this,c=o._parent;return o._muted=c._muted,o._loop=c._loop,o._volume=c._volume,o._rate=c._rate,o._seek=0,o._paused=!0,o._ended=!0,o._sprite="__default",o._id=++t._counter,c._sounds.push(o),o.create(),o},create:function(){var o=this,c=o._parent,f=t._muted||o._muted||o._parent._muted?0:o._volume;return c._webAudio?(o._node=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),o._node.gain.setValueAtTime(f,t.ctx.currentTime),o._node.paused=!0,o._node.connect(t.masterGain)):t.noAudio||(o._node=t._obtainHtml5Audio(),o._errorFn=o._errorListener.bind(o),o._node.addEventListener("error",o._errorFn,!1),o._loadFn=o._loadListener.bind(o),o._node.addEventListener(t._canPlayEvent,o._loadFn,!1),o._endFn=o._endListener.bind(o),o._node.addEventListener("ended",o._endFn,!1),o._node.src=c._src,o._node.preload=c._preload===!0?"auto":c._preload,o._node.volume=f*t.volume(),o._node.load()),o},reset:function(){var o=this,c=o._parent;return o._muted=c._muted,o._loop=c._loop,o._volume=c._volume,o._rate=c._rate,o._seek=0,o._rateSeek=0,o._paused=!0,o._ended=!0,o._sprite="__default",o._id=++t._counter,o},_errorListener:function(){var o=this;o._parent._emit("loaderror",o._id,o._node.error?o._node.error.code:0),o._node.removeEventListener("error",o._errorFn,!1)},_loadListener:function(){var o=this,c=o._parent;c._duration=Math.ceil(o._node.duration*10)/10,Object.keys(c._sprite).length===0&&(c._sprite={__default:[0,c._duration*1e3]}),c._state!=="loaded"&&(c._state="loaded",c._emit("load"),c._loadQueue()),o._node.removeEventListener(t._canPlayEvent,o._loadFn,!1)},_endListener:function(){var o=this,c=o._parent;c._duration===1/0&&(c._duration=Math.ceil(o._node.duration*10)/10,c._sprite.__default[1]===1/0&&(c._sprite.__default[1]=c._duration*1e3),c._ended(o)),o._node.removeEventListener("ended",o._endFn,!1)}};var s={},a=function(o){var c=o._src;if(s[c]){o._duration=s[c].duration,d(o);return}if(/^data:[^;]+;base64,/.test(c)){for(var f=atob(c.split(",")[1]),p=new Uint8Array(f.length),g=0;g<f.length;++g)p[g]=f.charCodeAt(g);u(p.buffer,o)}else{var _=new XMLHttpRequest;_.open(o._xhr.method,c,!0),_.withCredentials=o._xhr.withCredentials,_.responseType="arraybuffer",o._xhr.headers&&Object.keys(o._xhr.headers).forEach(function(m){_.setRequestHeader(m,o._xhr.headers[m])}),_.onload=function(){var m=(_.status+"")[0];if(m!=="0"&&m!=="2"&&m!=="3"){o._emit("loaderror",null,"Failed loading audio file with status: "+_.status+".");return}u(_.response,o)},_.onerror=function(){o._webAudio&&(o._html5=!0,o._webAudio=!1,o._sounds=[],delete s[c],o.load())},l(_)}},l=function(o){try{o.send()}catch{o.onerror()}},u=function(o,c){var f=function(){c._emit("loaderror",null,"Decoding audio data failed.")},p=function(g){g&&c._sounds.length>0?(s[c._src]=g,d(c,g)):f()};typeof Promise<"u"&&t.ctx.decodeAudioData.length===1?t.ctx.decodeAudioData(o).then(p).catch(f):t.ctx.decodeAudioData(o,p,f)},d=function(o,c){c&&!o._duration&&(o._duration=c.duration),Object.keys(o._sprite).length===0&&(o._sprite={__default:[0,o._duration*1e3]}),o._state!=="loaded"&&(o._state="loaded",o._emit("load"),o._loadQueue())},h=function(){if(t.usingWebAudio){try{typeof AudioContext<"u"?t.ctx=new AudioContext:typeof webkitAudioContext<"u"?t.ctx=new webkitAudioContext:t.usingWebAudio=!1}catch{t.usingWebAudio=!1}t.ctx||(t.usingWebAudio=!1);var o=/iP(hone|od|ad)/.test(t._navigator&&t._navigator.platform),c=t._navigator&&t._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),f=c?parseInt(c[1],10):null;if(o&&f&&f<9){var p=/safari/.test(t._navigator&&t._navigator.userAgent.toLowerCase());t._navigator&&!p&&(t.usingWebAudio=!1)}t.usingWebAudio&&(t.masterGain=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),t.masterGain.gain.setValueAtTime(t._muted?0:t._volume,t.ctx.currentTime),t.masterGain.connect(t.ctx.destination)),t._setup()}};n.Howler=t,n.Howl=i,typeof Ir<"u"?(Ir.HowlerGlobal=e,Ir.Howler=t,Ir.Howl=i,Ir.Sound=r):typeof window<"u"&&(window.HowlerGlobal=e,window.Howler=t,window.Howl=i,window.Sound=r)})();(function(){HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(t){var i=this;if(!i.ctx||!i.ctx.listener)return i;for(var r=i._howls.length-1;r>=0;r--)i._howls[r].stereo(t);return i},HowlerGlobal.prototype.pos=function(t,i,r){var s=this;if(!s.ctx||!s.ctx.listener)return s;if(i=typeof i!="number"?s._pos[1]:i,r=typeof r!="number"?s._pos[2]:r,typeof t=="number")s._pos=[t,i,r],typeof s.ctx.listener.positionX<"u"?(s.ctx.listener.positionX.setTargetAtTime(s._pos[0],Howler.ctx.currentTime,.1),s.ctx.listener.positionY.setTargetAtTime(s._pos[1],Howler.ctx.currentTime,.1),s.ctx.listener.positionZ.setTargetAtTime(s._pos[2],Howler.ctx.currentTime,.1)):s.ctx.listener.setPosition(s._pos[0],s._pos[1],s._pos[2]);else return s._pos;return s},HowlerGlobal.prototype.orientation=function(t,i,r,s,a,l){var u=this;if(!u.ctx||!u.ctx.listener)return u;var d=u._orientation;if(i=typeof i!="number"?d[1]:i,r=typeof r!="number"?d[2]:r,s=typeof s!="number"?d[3]:s,a=typeof a!="number"?d[4]:a,l=typeof l!="number"?d[5]:l,typeof t=="number")u._orientation=[t,i,r,s,a,l],typeof u.ctx.listener.forwardX<"u"?(u.ctx.listener.forwardX.setTargetAtTime(t,Howler.ctx.currentTime,.1),u.ctx.listener.forwardY.setTargetAtTime(i,Howler.ctx.currentTime,.1),u.ctx.listener.forwardZ.setTargetAtTime(r,Howler.ctx.currentTime,.1),u.ctx.listener.upX.setTargetAtTime(s,Howler.ctx.currentTime,.1),u.ctx.listener.upY.setTargetAtTime(a,Howler.ctx.currentTime,.1),u.ctx.listener.upZ.setTargetAtTime(l,Howler.ctx.currentTime,.1)):u.ctx.listener.setOrientation(t,i,r,s,a,l);else return d;return u},Howl.prototype.init=(function(t){return function(i){var r=this;return r._orientation=i.orientation||[1,0,0],r._stereo=i.stereo||null,r._pos=i.pos||null,r._pannerAttr={coneInnerAngle:typeof i.coneInnerAngle<"u"?i.coneInnerAngle:360,coneOuterAngle:typeof i.coneOuterAngle<"u"?i.coneOuterAngle:360,coneOuterGain:typeof i.coneOuterGain<"u"?i.coneOuterGain:0,distanceModel:typeof i.distanceModel<"u"?i.distanceModel:"inverse",maxDistance:typeof i.maxDistance<"u"?i.maxDistance:1e4,panningModel:typeof i.panningModel<"u"?i.panningModel:"HRTF",refDistance:typeof i.refDistance<"u"?i.refDistance:1,rolloffFactor:typeof i.rolloffFactor<"u"?i.rolloffFactor:1},r._onstereo=i.onstereo?[{fn:i.onstereo}]:[],r._onpos=i.onpos?[{fn:i.onpos}]:[],r._onorientation=i.onorientation?[{fn:i.onorientation}]:[],t.call(this,i)}})(Howl.prototype.init),Howl.prototype.stereo=function(t,i){var r=this;if(!r._webAudio)return r;if(r._state!=="loaded")return r._queue.push({event:"stereo",action:function(){r.stereo(t,i)}}),r;var s=typeof Howler.ctx.createStereoPanner>"u"?"spatial":"stereo";if(typeof i>"u")if(typeof t=="number")r._stereo=t,r._pos=[t,0,0];else return r._stereo;for(var a=r._getSoundIds(i),l=0;l<a.length;l++){var u=r._soundById(a[l]);if(u)if(typeof t=="number")u._stereo=t,u._pos=[t,0,0],u._node&&(u._pannerAttr.panningModel="equalpower",(!u._panner||!u._panner.pan)&&e(u,s),s==="spatial"?typeof u._panner.positionX<"u"?(u._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),u._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),u._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):u._panner.setPosition(t,0,0):u._panner.pan.setValueAtTime(t,Howler.ctx.currentTime)),r._emit("stereo",u._id);else return u._stereo}return r},Howl.prototype.pos=function(t,i,r,s){var a=this;if(!a._webAudio)return a;if(a._state!=="loaded")return a._queue.push({event:"pos",action:function(){a.pos(t,i,r,s)}}),a;if(i=typeof i!="number"?0:i,r=typeof r!="number"?-.5:r,typeof s>"u")if(typeof t=="number")a._pos=[t,i,r];else return a._pos;for(var l=a._getSoundIds(s),u=0;u<l.length;u++){var d=a._soundById(l[u]);if(d)if(typeof t=="number")d._pos=[t,i,r],d._node&&((!d._panner||d._panner.pan)&&e(d,"spatial"),typeof d._panner.positionX<"u"?(d._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),d._panner.positionY.setValueAtTime(i,Howler.ctx.currentTime),d._panner.positionZ.setValueAtTime(r,Howler.ctx.currentTime)):d._panner.setPosition(t,i,r)),a._emit("pos",d._id);else return d._pos}return a},Howl.prototype.orientation=function(t,i,r,s){var a=this;if(!a._webAudio)return a;if(a._state!=="loaded")return a._queue.push({event:"orientation",action:function(){a.orientation(t,i,r,s)}}),a;if(i=typeof i!="number"?a._orientation[1]:i,r=typeof r!="number"?a._orientation[2]:r,typeof s>"u")if(typeof t=="number")a._orientation=[t,i,r];else return a._orientation;for(var l=a._getSoundIds(s),u=0;u<l.length;u++){var d=a._soundById(l[u]);if(d)if(typeof t=="number")d._orientation=[t,i,r],d._node&&(d._panner||(d._pos||(d._pos=a._pos||[0,0,-.5]),e(d,"spatial")),typeof d._panner.orientationX<"u"?(d._panner.orientationX.setValueAtTime(t,Howler.ctx.currentTime),d._panner.orientationY.setValueAtTime(i,Howler.ctx.currentTime),d._panner.orientationZ.setValueAtTime(r,Howler.ctx.currentTime)):d._panner.setOrientation(t,i,r)),a._emit("orientation",d._id);else return d._orientation}return a},Howl.prototype.pannerAttr=function(){var t=this,i=arguments,r,s,a;if(!t._webAudio)return t;if(i.length===0)return t._pannerAttr;if(i.length===1)if(typeof i[0]=="object")r=i[0],typeof s>"u"&&(r.pannerAttr||(r.pannerAttr={coneInnerAngle:r.coneInnerAngle,coneOuterAngle:r.coneOuterAngle,coneOuterGain:r.coneOuterGain,distanceModel:r.distanceModel,maxDistance:r.maxDistance,refDistance:r.refDistance,rolloffFactor:r.rolloffFactor,panningModel:r.panningModel}),t._pannerAttr={coneInnerAngle:typeof r.pannerAttr.coneInnerAngle<"u"?r.pannerAttr.coneInnerAngle:t._coneInnerAngle,coneOuterAngle:typeof r.pannerAttr.coneOuterAngle<"u"?r.pannerAttr.coneOuterAngle:t._coneOuterAngle,coneOuterGain:typeof r.pannerAttr.coneOuterGain<"u"?r.pannerAttr.coneOuterGain:t._coneOuterGain,distanceModel:typeof r.pannerAttr.distanceModel<"u"?r.pannerAttr.distanceModel:t._distanceModel,maxDistance:typeof r.pannerAttr.maxDistance<"u"?r.pannerAttr.maxDistance:t._maxDistance,refDistance:typeof r.pannerAttr.refDistance<"u"?r.pannerAttr.refDistance:t._refDistance,rolloffFactor:typeof r.pannerAttr.rolloffFactor<"u"?r.pannerAttr.rolloffFactor:t._rolloffFactor,panningModel:typeof r.pannerAttr.panningModel<"u"?r.pannerAttr.panningModel:t._panningModel});else return a=t._soundById(parseInt(i[0],10)),a?a._pannerAttr:t._pannerAttr;else i.length===2&&(r=i[0],s=parseInt(i[1],10));for(var l=t._getSoundIds(s),u=0;u<l.length;u++)if(a=t._soundById(l[u]),a){var d=a._pannerAttr;d={coneInnerAngle:typeof r.coneInnerAngle<"u"?r.coneInnerAngle:d.coneInnerAngle,coneOuterAngle:typeof r.coneOuterAngle<"u"?r.coneOuterAngle:d.coneOuterAngle,coneOuterGain:typeof r.coneOuterGain<"u"?r.coneOuterGain:d.coneOuterGain,distanceModel:typeof r.distanceModel<"u"?r.distanceModel:d.distanceModel,maxDistance:typeof r.maxDistance<"u"?r.maxDistance:d.maxDistance,refDistance:typeof r.refDistance<"u"?r.refDistance:d.refDistance,rolloffFactor:typeof r.rolloffFactor<"u"?r.rolloffFactor:d.rolloffFactor,panningModel:typeof r.panningModel<"u"?r.panningModel:d.panningModel};var h=a._panner;h||(a._pos||(a._pos=t._pos||[0,0,-.5]),e(a,"spatial"),h=a._panner),h.coneInnerAngle=d.coneInnerAngle,h.coneOuterAngle=d.coneOuterAngle,h.coneOuterGain=d.coneOuterGain,h.distanceModel=d.distanceModel,h.maxDistance=d.maxDistance,h.refDistance=d.refDistance,h.rolloffFactor=d.rolloffFactor,h.panningModel=d.panningModel}return t},Sound.prototype.init=(function(t){return function(){var i=this,r=i._parent;i._orientation=r._orientation,i._stereo=r._stereo,i._pos=r._pos,i._pannerAttr=r._pannerAttr,t.call(this),i._stereo?r.stereo(i._stereo):i._pos&&r.pos(i._pos[0],i._pos[1],i._pos[2],i._id)}})(Sound.prototype.init),Sound.prototype.reset=(function(t){return function(){var i=this,r=i._parent;return i._orientation=r._orientation,i._stereo=r._stereo,i._pos=r._pos,i._pannerAttr=r._pannerAttr,i._stereo?r.stereo(i._stereo):i._pos?r.pos(i._pos[0],i._pos[1],i._pos[2],i._id):i._panner&&(i._panner.disconnect(0),i._panner=void 0,r._refreshBuffer(i)),t.call(this)}})(Sound.prototype.reset);var e=function(t,i){i=i||"spatial",i==="spatial"?(t._panner=Howler.ctx.createPanner(),t._panner.coneInnerAngle=t._pannerAttr.coneInnerAngle,t._panner.coneOuterAngle=t._pannerAttr.coneOuterAngle,t._panner.coneOuterGain=t._pannerAttr.coneOuterGain,t._panner.distanceModel=t._pannerAttr.distanceModel,t._panner.maxDistance=t._pannerAttr.maxDistance,t._panner.refDistance=t._pannerAttr.refDistance,t._panner.rolloffFactor=t._pannerAttr.rolloffFactor,t._panner.panningModel=t._pannerAttr.panningModel,typeof t._panner.positionX<"u"?(t._panner.positionX.setValueAtTime(t._pos[0],Howler.ctx.currentTime),t._panner.positionY.setValueAtTime(t._pos[1],Howler.ctx.currentTime),t._panner.positionZ.setValueAtTime(t._pos[2],Howler.ctx.currentTime)):t._panner.setPosition(t._pos[0],t._pos[1],t._pos[2]),typeof t._panner.orientationX<"u"?(t._panner.orientationX.setValueAtTime(t._orientation[0],Howler.ctx.currentTime),t._panner.orientationY.setValueAtTime(t._orientation[1],Howler.ctx.currentTime),t._panner.orientationZ.setValueAtTime(t._orientation[2],Howler.ctx.currentTime)):t._panner.setOrientation(t._orientation[0],t._orientation[1],t._orientation[2])):(t._panner=Howler.ctx.createStereoPanner(),t._panner.pan.setValueAtTime(t._stereo,Howler.ctx.currentTime)),t._panner.connect(t._node),t._paused||t._parent.pause(t._id,!0).play(t._id,!0)}})()})(fa)),fa}var dr=GE();const HE={at:[0,210],volume:.16},WE={at:[310,300],volume:.34},XE={at:[710,390],volume:.34},$E={at:[1200,390],volume:.34},ZE={at:[1690,390],volume:.34},qE={at:[2180,320],volume:.31},YE={at:[2600,320],volume:.31},jE={at:[3020,320],volume:.31},KE={at:[3440,1900],volume:.49},JE={at:[5440,620],volume:.51},QE={at:[6160,620],volume:.43},ew={at:[6880,620],volume:.32},tw={at:[7600,620],volume:.28},nw={at:[8320,620],volume:.24},iw={at:[22420,6e3],volume:.13},rw={at:[28520,2150],volume:.36},sw={at:[30770,2400],volume:.24},$d={tick:HE,select:WE,pause:XE,resume:$E,health:ZE,step1:qE,step2:YE,step3:jE,heart:KE,wound:JE,deflect:QE,splatter:ew,stone:tw,confirm:nw,"pulsar-charge":{at:[9040,375],volume:.32},"pulsar-fire":{at:[9515,720],volume:.68},"pulsar-vent":{at:[10335,345],volume:.2},"unfinished-alert":{at:[10780,1420],volume:.33},"unfinished-attack":{at:[12300,480],volume:.49},"unfinished-hurt":{at:[12880,320],volume:.36},"unfinished-death":{at:[13300,1260],volume:.5},"penitent-alert":{at:[14660,1420],volume:.33},"penitent-attack":{at:[16180,480],volume:.49},"penitent-hurt":{at:[16760,320],volume:.36},"penitent-death":{at:[17180,1260],volume:.5},"custodian-alert":{at:[18540,1420],volume:.33},"custodian-attack":{at:[20060,480],volume:.49},"custodian-hurt":{at:[20640,320],volume:.36},"custodian-death":{at:[21060,1260],volume:.5},murmur:iw,gate:rw,portal:sw},ow=""+new URL("effects-Cc-E5Yb2.mp3",import.meta.url).href,Zd=""+new URL("causeway-CoYlVfTF.mp3",import.meta.url).href,aw=""+new URL("custodian-iQxuDhHH.mp3",import.meta.url).href,cw=""+new URL("mercy-z8G0GVT-.mp3",import.meta.url).href,lw=""+new URL("lost-QGtZiejh.mp3",import.meta.url).href,Ku={causeway:Zd,custodian:aw,mercy:cw,lost:lw},uw=Object.fromEntries(Object.entries($d).map(([n,e])=>[n,e.at])),ti=new dr.Howl({src:[ow],sprite:uw}),bn=document.body.appendChild(new Audio);bn.preload="auto";bn.src=Zd;bn.volume=.78;let jc=!1,gc=!1;async function Kc(){try{await bn.play(),gc=!1}catch(n){n instanceof DOMException&&n.name==="NotAllowedError"&&(gc=!0)}}function qd(){dr.Howler.ctx?.state==="suspended"&&dr.Howler.ctx.resume(),gc&&!jc&&Kc()}document.addEventListener("pointerup",qd);document.addEventListener("keydown",qd);let Dr=!1;function fw(){return Dr=!Dr,bn.muted=Dr,dr.Howler.mute(Dr),Dr}const Ju=[.95,1.05,.99,1.08,.92,1.01],Qu=new Map;function $r(n,e=0){const t=ti.play(n),i=Qu.get(n)??0;Qu.set(n,(i+1)%Ju.length);const r=/^(unfinished|penitent|custodian)-/.test(n);if(r||n.startsWith("pulsar")||n.startsWith("step")){const s=Ju[i];if(ti.rate(r?1+(s-1)*2:s,t),n.endsWith("-attack")&&i%2===1){const a=ti.play(n);ti.rate(.68,a),ti.volume(.13,a),dr.Howler.usingWebAudio&&ti.stereo(e*.5,a)}}ti.volume($d[n].volume*.8,t),dr.Howler.usingWebAudio&&ti.stereo(e*.75,t)}function fo(n){jc=!1,bn.getAttribute("src")!==Ku[n]?bn.src=Ku[n]:bn.currentTime=0,bn.loop=n==="causeway"||n==="custodian",Kc()}function Jc(n){jc=n,n?bn.pause():Kc()}const is=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,ue=n=>document.getElementById(n);class dw{keys=new Set;stick={x:0,y:0};yaw=0;pitch=0;fire=!1;use=!1;drag;stickId;fireId;world=ue("world");pad=ue("stick");nub=this.pad.querySelector("span");constructor(e){document.body.classList.toggle("touch",is),window.addEventListener("keydown",i=>{e()&&(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(i.code)&&i.preventDefault(),i.code==="KeyE"&&!i.repeat&&(this.use=!0),this.keys.add(i.code))}),window.addEventListener("keyup",i=>this.keys.delete(i.code)),this.world.onpointerdown=i=>{!e()||i.button!==0||(i.pointerType==="mouse"&&(this.fire=!0,this.lock()),document.pointerLockElement||(this.beginDrag(i),this.world.setPointerCapture(i.pointerId)))},this.world.onpointermove=ue("fire").onpointermove=i=>{!e()||document.pointerLockElement||!this.drag||i.pointerId!==this.drag.id||(this.yaw+=(i.clientX-this.drag.x)*2.5/innerHeight,this.pitch-=(i.clientY-this.drag.y)*1.65/innerHeight,this.beginDrag(i))},document.addEventListener("mousemove",i=>{!e()||!document.pointerLockElement||(this.yaw+=i.movementX*.0024,this.pitch-=i.movementY*.0024)}),this.pad.onpointerdown=i=>{this.stickId=i.pointerId,this.pad.setPointerCapture(i.pointerId),this.joystick(i)},this.pad.onpointermove=i=>this.joystick(i),ue("fire").onpointerdown=i=>{this.fire=!0,this.fireId=i.pointerId,this.beginDrag(i),ue("fire").setPointerCapture(i.pointerId)},ue("use").onclick=()=>{this.use=!0};const t=i=>{i.pointerId===this.stickId&&this.center(),i.pointerId===this.drag?.id&&(this.drag=void 0),(i.pointerType==="mouse"||i.pointerId===this.fireId)&&(this.fire=!1)};window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t)}lock(){!is&&!document.pointerLockElement&&this.world.requestPointerLock?.()?.catch(()=>{})}beginDrag(e){this.drag={id:e.pointerId,x:e.clientX,y:e.clientY}}joystick(e){if(this.stickId!==e.pointerId)return;const t=this.pad.getBoundingClientRect(),i=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2,s=t.width*.32,a=Math.max(s,Math.hypot(i,r));this.stick={x:i/a,y:r/a},this.nub.style.transform=`translate(${s*this.stick.x}px, ${s*this.stick.y}px)`}center(){this.stickId=void 0,this.stick={x:0,y:0},this.nub.style.transform=""}reset(){this.keys.clear(),this.center(),this.drag=this.fireId=void 0,this.fire=this.use=!1,this.yaw=this.pitch=0}read(e){const t=r=>Number(this.keys.has(r)),i={forward:t("KeyW")-t("KeyS")-this.stick.y,right:t("KeyD")-t("KeyA")+this.stick.x,yaw:this.yaw+(t("ArrowRight")-t("ArrowLeft"))*e*1.7,pitch:this.pitch+(t("ArrowUp")-t("ArrowDown"))*e,fire:this.fire||this.keys.has("Space"),use:this.use};return this.yaw=this.pitch=0,this.use=!1,i}}function Yd(n,e,t,i){n.style.backgroundPosition=`${100*(e%t)/(t-1)}% ${100*Math.floor(e/t)/(i-1)}%`}function ni(n,e){n.textContent!==e&&(n.textContent=e)}function hw(n){const{health:e,flash:t,damage:i,player:r}=n;pw(n),ue("flash").style.opacity=String(t+n.power*.33),ue("injury").style.opacity=String(i),ni(ue("ward"),n.ward?"✦ "+n.ward:""),ue("loot").hidden=!n.loot,ni(ue("loot"),n.loot),ue("reticle").classList.toggle("hit",n.hit>0),ue("reticle").classList.toggle("target",!!n.target),ni(ue("objective"),n.objective),ue("reticle").style.setProperty("--charge",n.power*360+"deg");const s=n.boss,a=n.phase==="boss"&&s.attack>0;ue("attack").hidden=!a,a&&ni(ue("attack"),s.pattern==="rupture"?"Leave the circle":s.pattern==="fan"?"Dodge the fan":"Sidestep"),ni(ue("subtitles"),n.message),ue("boss").hidden=n.phase!=="boss";const l=ue("boss").querySelector("meter");l.max=n.boss.maxHealth,l.value=n.boss.health,ue("health").querySelector("meter").value=e,ni(ue("health").querySelector("strong"),String(e)),Yd(ue("face"),e?i>.3?3:e<25?6:e<50?5:e<75?4:0:7,4,2),ue("use").hidden=!n.action,ni(ue("use"),(is?"":"[E]  ")+n.action);const u=n.enemies.filter(f=>f.health>0);let d=!1,h=!1;const o=Math.atan(innerWidth/innerHeight*.61);for(const f of u){const p=Math.atan2(f.pos.x-r.x,f.pos.y-r.y)-n.yaw,g=Math.atan2(Math.sin(p),Math.cos(p));g<-o&&(d=!0),g>o&&(h=!0)}ue("threatLeft").hidden=!d,ue("threatRight").hidden=!h;const c=ue("marker");if(c.hidden=n.destination===null||n.canUse,n.destination!==null){const f=n.destination-r.y,p=Math.atan2(n.destinationX-r.x,f)-n.yaw,g=Math.atan2(Math.sin(p),Math.cos(p)),_=Math.tan(Math.min(Math.abs(g),1.48))*Math.sign(g)*innerHeight*.8,m=innerWidth*.42;c.style.left=innerWidth*.5+Math.min(m,Math.max(-m,_))+"px";const x=Math.ceil(Math.hypot(r.x-n.destinationX,f));ni(c.querySelector("span"),`${_<-m?"‹ ":""}${x} m${_>m?" ›":""}`)}}const ef=Array.from({length:14},()=>ue("coil").appendChild(document.createElement("i")));function pw(n){const{time:e,flash:t,power:i,bob:r}=n,s=ue("weapon"),a=n.weaponFrame;Yd(s,a,3,3);const l=Math.min(innerWidth*.6,innerHeight*.83),u=Math.sin(e*2.2)*.012+Math.sin(e*1.1)*.005,d=l*(.255+(u+r*.36)*(1-i)+t*.049),h=d,o=d*.6,c=a===4?.197:.15,f=a===4?.235:.159;s.style.width=l+"px",s.style.filter="brightness("+(1+i*.28+t*.45)+")",s.style.transform=`translate(${h-l*c}px,${o-l*f}px)`;const p=ue("beam");p.style.opacity=String(Math.max(0,t*1.5-.5)),p.style.width=Math.hypot(h,o)+"px",p.style.transform="rotate("+Math.atan(.6)+"rad)";const g=ue("coil");g.style.opacity=String(.68+i*.62+t),ef.forEach((_,m)=>{const x=(e*(.48+m%3*.08)+m/ef.length)%1,E=e*4+x*10+m*2.4,M=.105+.035*i+.08*t,A=.29*(1-x),w=M*Math.sin(E),R=A-w*.52+M*.32*Math.cos(E),y=A*.6+w*.86;_.style.transform=`translate(${R*l}px,${y*l}px) scale(${Math.sin(x*Math.PI)*(1+i)})`,_.style.opacity=Math.cos(E)<0?"0.15":"1"})}const mw=""+new URL("airlock-thikxpG6.webp",import.meta.url).href,_w=""+new URL("architecture-Cn2UV5pU.webp",import.meta.url).href,gw=""+new URL("chapel-D4n_GX8I.webp",import.meta.url).href,vw=""+new URL("custodian-DEf3_bVe.webp",import.meta.url).href,xw=""+new URL("effects-vDZ7pD18.webp",import.meta.url).href,yw=""+new URL("gore-DX3mNhyM.webp",import.meta.url).href,Sw=""+new URL("grate-DzDWzM2h.webp",import.meta.url).href,Mw=""+new URL("masonry-cxIBQiD6.webp",import.meta.url).href,bw=""+new URL("pavers-xde-ws_q.webp",import.meta.url).href,Ew=""+new URL("penitent-D4Ne5G_Z.webp",import.meta.url).href,ww=""+new URL("props-D_4JCoSa.webp",import.meta.url).href,Tw=""+new URL("unfinished-Bu8zoAYu.webp",import.meta.url).href,Aw=""+new URL("vista-CslFuyNd.webp",import.meta.url).href;class Rw{time={value:0};charge={value:0};rupture={value:new U};apply(e){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{clock:this.time,flare:this.charge,rupture:this.rupture}),t.vertexShader=`varying vec3 bridgePos;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bridgePos = (modelMatrix * vec4(position,1.)).xyz;`),t.fragmentShader=`
       varying vec3 bridgePos;
       uniform float clock;
       uniform float flare;
       uniform vec3 rupture;
     `+t.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 p=bridgePos;
       vec3 local=vec3(abs(p.x)-5.1,p.y-1.6,mod(p.z,6.)-3.);
       float flicker=.91+.06*sin(clock*7.+p.z)+.03*sin(clock*17.-p.z);
       float torch=flicker/(1.+dot(local,local)*.42);
       vec3 eye=cameraPosition-p;
       float light=flare/(1.+dot(eye,eye)*.25);
       vec3 stone=outgoingLight;
       outgoingLight*=vec3(.62,.68,.91)+torch*vec3(2.4,.68,.19);
       outgoingLight+=vec3(1.,.03,.33)*light*(stone.r+.065);
       if(p.y<.09){
         // Glancing light on wet pavers. The stone grain breaks up the reflections.
         vec3 view=normalize(eye);
         float sheen=smoothstep(.02,.24,stone.r)*(1.-abs(view.y));
         float streak=exp(-2.1*abs(abs(p.x)-3.65+stone.g*4.));
         outgoingLight+=sheen*(vec3(.41,.052,.011)*streak+vec3(.045,.038,.09));
         float d=distance(p.xz,rupture.xy);
         outgoingLight+=vec3(.6,.002,.012)*rupture.z*(1.-smoothstep(1.92,2.15,d));
       }
       #include <opaque_fragment>
     `)},e}update(e){this.time.value=e.time,this.charge.value=e.power*.9+e.flash*3.4;const t=e.boss;this.rupture.value.set(t.aim.x,-t.aim.y,t.health&&t.pattern==="rupture"&&t.attack>0?1-t.attack*.62:0)}}function Cw(){const n=new Vt,e=new Float32Array(600*3);for(let s=0;s<e.length;s++)e[s]=Math.random();n.setAttribute("position",new Yt(e,3));const t={value:0},i=new dn({uniforms:{clock:t},depthWrite:!1,transparent:!0,blending:Kr,vertexShader:`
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
     }`}),r=new rx(n,i);return r.frustumCulled=!1,{mesh:r,clock:t}}function jd(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},l=n[0].morphTargetsRelative,u=new Vt;let d=0;for(let h=0;h<n.length;++h){const o=n[h];let c=0;if(t!==(o.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in o.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(o.attributes[f]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==o.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in o.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(o.morphAttributes[f])}if(e){let f;if(t)f=o.index.count;else if(o.attributes.position!==void 0)f=o.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;u.addGroup(d,f,h),d+=f}}if(t){let h=0;const o=[];for(let c=0;c<n.length;++c){const f=n[c].index;for(let p=0;p<f.count;++p)o.push(f.getX(p)+h);h+=n[c].attributes.position.count}u.setIndex(o)}for(const h in s){const o=tf(s[h]);if(!o)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;u.setAttribute(h,o)}for(const h in a){const o=a[h][0].length;if(o===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[h]=[];for(let c=0;c<o;++c){const f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][c]);const p=tf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;u.morphAttributes[h].push(p)}}return u}function tf(n){let e,t,i,r=-1,s=0;for(let d=0;d<n.length;++d){const h=n[d];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const a=new e(s),l=new Yt(a,t,i);let u=0;for(let d=0;d<n.length;++d){const h=n[d];if(h.isInterleavedBufferAttribute){const o=u/t;for(let c=0,f=h.count;c<f;c++)for(let p=0;p<t;p++){const g=h.getComponent(c,p);l.setComponent(c+o,p,g)}}else a.set(h.array,u);u+=h.count*t}return r!==void 0&&(l.gpuType=r),l}const Pw=[[.43,0],[.44,.083],[.475,.091],[.51,.115],[.535,.15],[.58,.18],[.65,.189],[.72,.166],[.77,.1],[.79,0]],nf={0:[[.02,0],[.02,.14],[.06,.136],[.09,.066],[.17,.048],[.45,.049],[.49,.087],[.56,.09],[.6,.17],[.74,.17],[.81,.14],[.86,.12],[.91,.05],[.96,0]],2:[[.07,0],[.07,.29],[.1,.3],[.32,.28],[.34,.3],[.37,.29],[.64,.28],[.67,.3],[.69,.28],[.84,.28],[.87,.3],[.9,.29],[.91,0]],4:[[.025,0],[.025,.23],[.08,.24],[.16,.209],[.2,.24],[.24,.218],[.26,.203],[.75,.203],[.77,.25],[.81,.24],[.87,.178],[.935,.09],[.958,.06],[.96,0]],9:[[.14,0],[.15,.26],[.24,.3],[.41,.24],[.54,.253],[.65,.238],[.72,.19],[.77,.122],[.789,0]],11:[[.01,0],[.01,.035],[.16,.035],[.18,.05],[.2,.035],[.425,.035],...Pw,[.79,.033],[.955,0]],14:[[.03,0],[.05,.21],[.13,.32],[.26,.32],[.32,.27],[.61,.27],[.67,.32],[.79,.32],[.87,.26],[.905,0]]};function Iw(n,e){const t=new Xc(e.map(([s,a])=>new _e(a,s)),24),{position:i,uv:r}=t.attributes;for(let s=0;s<i.count;s++){const a=i.getX(s),l=i.getY(s),u=i.getZ(s);let d=.5+a,h=l;if(n===11&&l>.425&&l<.8||n===9){const o=1-zn.smoothstep(l,n===11?.47:.23,n===11?.59:.51);i.setZ(s,u*1.08+o*(n===11?.105:.12));const c=zn.smoothstep(-u,0,.09);d=zn.lerp(d,.405+a*.35,c),h=zn.lerp(h,.66+(l-.6)*.23,c)}r.setXY(s,d,h)}return t.computeVertexNormals(),t}function Dw(n){const[e,t,i,r]=n===12?[.87,.52,.36,.05]:n===6?[.86,.41,.51,.04]:[.86,.71,.72,.04],s=new Di(e,t,i).translate(0,r+t/2,0),{uv:a,normal:l}=s.attributes;for(let u=0;u<a.count;u++){const d=Math.abs(l.getY(u))>0,h=Math.abs(l.getX(u))>0,o=.5+(a.getX(u)-.5)*(h?.31:e*.94),c=d?r+t-.035+a.getY(u)*.085:r+.02+a.getY(u)*(t-.04);a.setXY(u,o,c)}return s}function Vs(n,e){const t=nf[n]?Iw(n,nf[n]):Dw(n),i=t.getAttribute("uv");for(let r=0;r<i.count;r++)i.setXY(r,(n%4+i.getX(r))/4,(3-Math.floor(n/4)+i.getY(r))/4);return t.scale(e,e,e)}function da(n){const e=jd(n),t=e.getAttribute("normal"),i=[];for(let r=0;r<t.count;r++){const s=.55+.42*Math.abs(t.getZ(r))+.36*t.getY(r)-.12*t.getX(r);i.push(s,s,s)}return e.setAttribute("color",new Ft(i,3)),n.forEach(r=>r.dispose()),e}const Lw=Object.assign({"./assets/airlock.webp":mw,"./assets/architecture.webp":_w,"./assets/chapel.webp":gw,"./assets/custodian.webp":vw,"./assets/effects.webp":xw,"./assets/gore.webp":yw,"./assets/grate.webp":Sw,"./assets/masonry.webp":Mw,"./assets/pavers.webp":bw,"./assets/penitent.webp":Ew,"./assets/props.webp":ww,"./assets/unfinished.webp":Tw,"./assets/vista.webp":Aw}),ha={architecture:3,gore:3,props:4,unfinished:4,penitent:4,custodian:4,effects:8},{PI:gn,sin:Kt,cos:Uw}=Math;function Nw(n,e,t){n.repeat.set(1/e,1/e),n.offset.set(t%e/e,1-(Math.floor(t/e)+1)/e)}function Fw(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"white"),t.addColorStop(.5,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new sx(n)}class Ow{lighting=new Rw;ash=Cw();danger=new Ct(new $c(1.98,2.15,64),new Fn({color:16720932,transparent:!0,depthWrite:!1,side:ln}));renderer;scene=new $v;camera=new Jt(64,1,.04,85);maps={};door=new Or;disc=Fw();windows;flames=[];pickups=new Map;pickupModels=new Map;propMaterial;tanks=[];lights=[];sprites=[];frames=new Map;shadows=[];used=0;shadowCount=0;constructor(e){this.renderer=new hE({canvas:e,antialias:!0,alpha:!1}),this.scene.fog=new Wc(5508395,.041),this.danger.rotateX(-gn/2),this.scene.add(this.door,this.danger,this.ash.mesh),this.resize()}resize(){const e=Math.min(1.5,devicePixelRatio,1440/innerWidth,860/innerHeight);this.renderer.setSize(innerWidth*e,innerHeight*e,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}async load(){const e=new gx;await Promise.all(Object.entries(Lw).map(async([t,i])=>{const r=t.split("/").pop().split(".")[0],s=await e.loadAsync(i);s.colorSpace=Zt,s.magFilter=Tt,s.minFilter=Fr,s.wrapS=s.wrapT=io,this.maps[r]=s})),this.scene.background=this.maps.vista,this.buildBridge(),this.scene.traverse(t=>{t instanceof Ct&&t.material instanceof Fn&&!t.material.transparent&&this.lighting.apply(t.material)})}buildBridge(){const e=new Map,t=(u,d,h,o,c,f,p=0,g=0,_=1,m=1,x=!1,E=this.scene)=>{const M=new Ai(c,f),A=ha[u]??1,w=M.getAttribute("uv");for(let y=0;y<w.count;y++)w.setXY(y,(g%A+w.getX(y)*_)/A,(A-1-Math.floor(g/A)+w.getY(y)*m)/A);x&&M.rotateX(-gn/2),M.rotateY(p).translate(d,h,-o);const R=E===this.door?"door:"+u:u;e.has(R)||e.set(R,[]),e.get(R).push(M)},i=[],r=[];function s(u,d,h,o,c,f,p=0){const g=new Di(o,c,f),{uv:_,normal:m}=g.attributes;for(let x=0;x<_.count;x++){const E=m.getX(x)?f:o,M=m.getY(x)?f:c;_.setXY(x,_.getX(x)*E/2.8,_.getY(x)*M/2.8)}i.push(g.rotateX(p).translate(u,d,-h))}for(const{pos:u}of Xr)s(u.x,.52,u.y,.98,1.04,.85),s(u.x,1.04,u.y,1.35,.14,1.04),t("props",u.x,1.75,u.y,1.6,1.6,0,7);for(const u of kd){const{index:d,size:h,x:o,z:c}=u,f=d===2?0:-Math.sign(o)*(d===9?1.16:.64),p=d===9?.14:d===2?.07:.02;r.push(Vs(d,h).rotateY(f).translate(o,-h*p,-c)),d===4&&this.tanks.push(new _e(o,c))}t("pavers",0,0,21,12,54,0,0,4,18,!0);for(const u of[-1,1]){const d=new Set,h=u*6;t("grate",u*4.85,.008,21,1.25,54,0,0,1,38,!0),s(h,.31,21,.55,.62,54),s(h,.64,21,.72,.12,54);for(let o=-6;o<48;o+=6){if(t("architecture",h*.99,1.3,o+3,6,1.85,gn/2,2),u<0&&[6,12,30,42].includes(o)||u>0&&[-6,12,30,42].includes(o)){t("chapel",h,3.25,o+3,6,6,gn/2),s(h+u*.76,4.5,o+3,1.5,9,6),s(h,1,o+3,.82,.24,4.5),s(h,6.36,o+3,.75,.36,6);for(const _ of[-1,1])s(h,2.55,o+3+_*1.58,.55,3.3,.34),s(h,5.06,o+3+_*.79,.54,2.56,.3,_*.68);for(const _ of[o,o+6])d.has(_)||(d.add(_),s(h+u*1.55,4.5,_,3.1,9,.65),t("architecture",h+u*1.65,5.8,_-.34,3.3,4.8,0,3))}const c=o%12===0,f=c?8.8:5.1;s(h,f/2,o,.76,f,.78);for(const _ of[.34,f*.74,f-.2])s(h,_,o,1.12,.36,1.12);t("architecture",h,f/2,o-.41,c?4.3:2.7,f,0,1),r.push(Vs(0,2.25).translate(u*5.15,-.045,-o-3));const p=new du(new hc({map:this.disc,color:16733986,depthWrite:!1,blending:Kr}));p.position.set(u*4.91,1.56,-(o+3)+.39),p.scale.setScalar(2.55),this.flames.push(new _e(u*5.1,o+2.9)),this.lights.push(p),this.scene.add(p);const g=new Ct(new Ai(4,4),new Fn({map:this.disc,color:14174228,transparent:!0,opacity:.6,blending:Kr,depthWrite:!1}));g.position.set(u*5.1,.035,-o-3),g.rotateX(-gn/2),this.scene.add(g)}for(const o of[-5.5,xn,47.6])s(u*4.65,3,o,3.3,6,1.1),s(u*3.25,3.25,o,.74,6.5,1.6),t("architecture",u*4.68,3.45,o-.57,2.6,4.8,0,3)}for(const u of[-5.5,xn,47.6])t("architecture",0,4.65,u-.82,12,9.4),t("airlock",0,3,u,6.1,6,0,0,1,1,!1,u===xn?this.door:this.scene);t("architecture",0,3,xn-.09,2.4,2.4,0,7,1,1,!1,this.door);for(const[u,d,h,o]of[[-1.7,3.4,5,2.4],[1.4,8,3,3],[-2,15,4,2.3],[0,20,3,3],[2,30,8,3],[-1.5,38,1,3],[0,44,5,3]])t("gore",u,.02,d,o,o,0,h,1,1,!0);for(const[u,d,h,o]of[[-2.95,4.2,8,1.55],[-3.2,16.6,10,1.6],[-3.5,33,8,2]])t("props",u,.035,d,o,o,0,h,1,1,!0);r.push(Vs(6,3.2).translate(0,-.11,-ir)),t("props",0,2.21,ir,3.2,1.73,0,6,1,.54);const l=e.get("props").at(-1).getAttribute("uv");for(let u=0;u<l.count;u++)l.setY(u,l.getY(u)+.46/4);this.propMaterial=new Fn({map:this.maps.props,vertexColors:!0}),this.scene.add(new Ct(da(r),this.propMaterial)),this.scene.add(new Ct(da(i),new Fn({map:this.maps.masonry,vertexColors:!0,color:14928343})));for(const[u,d]of e){const h=u.replace("door:",""),o=new Fn({map:this.maps[h],side:ln,alphaTest:.23,color:ha[h]?16777215:14204879});h==="chapel"&&(this.windows=o);const c=new Ct(jd(d),o);(u.startsWith("door:")?this.door:this.scene).add(c),d.forEach(f=>f.dispose())}}sprite(e,t,i,r,s){let a=this.sprites[this.used++];a||(a=new du(new hc({alphaTest:.08})),this.scene.add(a),this.sprites.push(a));const l=e+t;let u=this.frames.get(l);return u||(u=this.maps[e].clone(),Nw(u,ha[e],t),this.frames.set(l,u)),a.material.map=u,a.material.rotation=0,a.visible=!0,a.position.set(i.x,r,-i.y),a.scale.setScalar(s),a.material.color.set(16777215),a}shadow(e,t){let i=this.shadows[this.shadowCount++];i||(i=new Ct(new Ai,new Fn({color:524558,map:this.disc,transparent:!0,opacity:.92,depthWrite:!1})),i.rotateX(-gn/2),this.scene.add(i),this.shadows.push(i)),i.visible=!0,i.position.set(e.x,.03,-e.y),i.scale.set(t,t*.54,1)}pickup(e,t,i,r,s){let a=this.pickups.get(e);a||(this.pickupModels.has(t)||this.pickupModels.set(t,da([Vs(t,i)])),a=new Ct(this.pickupModels.get(t),this.propMaterial),this.pickups.set(e,a),this.scene.add(a)),a.position.set(e.x,r,-e.y),a.rotation.y=s,this.shadow(e,i)}draw(e){const{time:t,yaw:i,pitch:r,player:s}=e;this.lighting.update(e),this.ash.clock.value=t,this.camera.position.set(s.x,1.55+e.bob,-s.y),this.camera.fov=64+e.velocity.length()*.32+e.flash*.75,this.camera.updateProjectionMatrix(),this.camera.rotation.set(r+e.flash*.019,-i,e.damage*.032-e.lean,"YXZ");const a=this.maps.vista,l=Math.min(.96,this.camera.aspect*.43);a.repeat.set(l,.92),a.offset.set(.5-l/2+i/gn,.125+r*.69),a.offset.x+=.005*Kt(t*.38);const u=.5+.5*Kt(t*2.6);this.windows&&this.windows.color.setRGB(.66+.66*u,.51+.12*u,.63),this.door.position.y=zn.smootherstep(e.gateLift,0,1)*6.2,this.lights.forEach((h,o)=>h.material.opacity=.52+.13*Kt(o+t*8)+.07*Uw(t*17+o)),this.shadowCount=this.used=0;for(const[h,{pos:o}]of Xr.entries())e.records.includes(h)||this.sprite("effects",Rt(cn.effects.portal,t),o,2.8,.83+.08*u);const d=e.boss;this.danger.visible=d.health>0&&d.attack>0&&d.pattern==="rupture",this.danger.visible&&(this.danger.position.set(d.aim.x,.08,-d.aim.y),this.danger.material.opacity=.73+.25*Kt(t*23));for(const h of e.enemies){const{health:o,death:c,hurt:f,attack:p,age:g,pos:_,size:m,kind:x}=h,E=cn.unfinished,M=p>0?1-p/qc[h.pattern].windup:0,A=h.stride*.62,w=h.velocity.length()>.18,R=o?f>0?Rt(E.hurt,.22-f):p>0?Rt(E.attack,M*.32):w?Rt(E.move,A):Rt(E.idle,Math.max(0,g)+Math.abs(h.seed)):Rt(E.death,c);this.shadow(_,m);const y=o&&h===e.boss?.52+Kt(t*3)*.19:-.035,b=this.sprite(x,R,_,m*.5+y,m);if(o){const X=w?Math.abs(Kt(A*gn/.21))*.055:0,O=Kt(t*3+h.seed)*.012+.055*Kt(M*gn)-f*.26;b.scale.y=m*(1+O),b.position.y+=X+m*O*.5,b.material.rotation=Kt(A*gn/.21)*.026*(w?1:0)-f*.24,p>0&&b.material.color.setRGB(1+M*1.7,1-.4*M,1-.4*M)}f>.14&&b.material.color.setRGB(2,.65,.65),p>0&&x!=="unfinished"&&this.sprite("effects",Rt(cn.effects.plasma,t%.44),_.clone().lerp(s,.08),1.6,1.45)}for(const[h,o]of this.pickups)!e.crates.includes(h)&&!e.cells.includes(h)&&!e.kits.includes(h)&&(this.scene.remove(o),this.pickups.delete(h));for(const h of e.crates)this.pickup(h,1,1.8,-.07,0);for(const h of e.cells)this.pickup(h,14,.88,.25+.13*Kt(t*3+h.x),t*1.7);for(const h of e.kits)this.pickup(h,12,1.15,.24+.08*Kt(t*3),.35*Kt(t*2));for(const h of this.tanks){const o=h.clone().lerp(s,.82/Math.max(.82,h.distanceTo(s)));this.sprite("effects",Rt(cn.effects.ash,(t+h.y)%1),o,1.65,1.7).material.color.setRGB(2,.12,.85)}for(const h of e.bolts)for(let o=0;o<3;o++){const c=h.pos.clone().addScaledVector(h.velocity,-.042*o);this.sprite("effects",Rt(cn.effects.plasma,(t+o*.07)%.44),c,1.45,1.4-o*.4)}for(const h of e.effects)this.sprite("effects",Rt(cn.effects[h.kind],h.age),h.pos,h.height,2.2);e.phase==="heart"&&this.sprite("effects",Rt(cn.effects.portal,t),new _e(0,ir-.1),2.4,2);for(const h of this.flames){if(h.distanceToSquared(s)>484)continue;const o=t+h.y*.17+h.x+10;this.sprite("effects",Rt(cn.effects.cinders,o%.48),h,2.04,1.36),this.sprite("effects",Rt(cn.effects.ash,o%1),h,2.7,1.95)}for(let h=this.used;h<this.sprites.length;h++)this.sprites[h].visible=!1;for(let h=this.shadowCount;h<this.shadows.length;h++)this.shadows[h].visible=!1;this.renderer.render(this.scene,this.camera)}}Xd({icons:{Volume2:zE,VolumeX:BE,Maximize:NE,Minimize:FE,Pause:OE,Zap:VE,RotateCw:kE,Gamepad2:UE,Diamond:LE}});ue("embers").style.zIndex="1";for(let n=0;n<48;n++){const e=document.createElement("i");e.style.left=Math.random()*95+"%",e.style.animationDuration=6+Math.random()*11+"s",e.style.animationDelay=-Math.random()*17+"s",ue("embers").append(e)}let tn="title",rt,rs;const vc=new dw(()=>tn==="playing"),hr=ue("start"),hn=new AE(Qc);function Qc(){const n=hn.slot,e=n?.current.phase==="won"?"Part One complete":n?"Saved":"";ue("saveStatus").textContent=[e,hn.label].filter(Boolean).join("  ·  "),ue("fresh").hidden=!n||n.current.phase==="won",hr.disabled||(hr.textContent=n?n.current.phase==="won"?"Play again":"Continue":"Begin descent")}Qc();hn.start();const Kd=ue("preference").querySelector("input"),kw=ue("dialog").querySelector("h2"),Gs=document.documentElement,ho=Gs.requestFullscreen?.bind(Gs)??Gs.webkitRequestFullscreen?.bind(Gs),Jd=document,el=()=>document.fullscreenElement||Jd.webkitFullscreenElement;ue("preference").hidden=!ho;let rf=0;function sf(n){const e=ue("screenHint");e.textContent=n,e.hidden=!1,clearTimeout(rf),rf=window.setTimeout(()=>e.hidden=!0,5e3)}async function tl(){if(!ho){sf("For fullscreen on iPhone, use Safari → Share → Add to Home Screen, then launch the icon.");return}try{el()?document.exitFullscreen?await document.exitFullscreen():Jd.webkitExitFullscreen?.():await ho()}catch{sf("Fullscreen unavailable. Open the game directly in your browser.")}}ue("fullscreen").onclick=tl;function Qd(){const n=!!el();ue("fullscreen").setAttribute("aria-pressed",String(n)),ue("preference").hidden=n||!ho,Kd.checked=n}document.addEventListener("fullscreenchange",Qd);document.addEventListener("webkitfullscreenchange",Qd);function eh(){ue("audio").setAttribute("aria-pressed",String(fw()))}ue("audio").onclick=eh;function li(n){tn=n,ue("embers").style.zIndex=n==="title"?"1":"0",vc.reset();const e=n==="playing";if(ue("hud").hidden=!e,ue("menu").hidden=e,ue("cover").hidden=n!=="title"&&n!=="controls",ue("dialog").hidden=n==="title",ue("cover").inert=n!=="title",e){vc.lock();return}if(document.pointerLockElement&&document.exitPointerLock(),n==="title"){fo("causeway");return}const t=n==="controls"||n==="paused";ue("keys").hidden=!t||is,ue("touchHelp").hidden=!t||!is,ue("release").hidden=n!=="choice",ue("home").hidden=n==="controls"||n==="choice",ue("kicker").textContent=n==="won"?"Part One complete":"The Causeway   /   Part One",kw.textContent={choice:"One pulse remains",controls:"Controls",paused:"Paused",dead:"Signal lost",won:"A second heartbeat"}[n],ue("story").textContent=n==="choice"?`A second heart beats under your ribs. It belongs to Iria.
The altar has room for one living name.`:n==="won"?gE[rt.verdict]:n==="dead"?"The gate closes. Another vessel opens its eyes.":"",ue("continue").textContent=n==="choice"?"Keep the pulse":n==="controls"?"Back":n==="paused"?"Resume":n==="won"?"Play again":"Retry checkpoint",n==="choice"?Jc(!0):t||fo(n==="won"?"mercy":"lost")}function po(n){hr.disabled||(rt=n?EE(n,$r):new Gd($r),n||hn.save(rt,!0),$r("select"),fo(rt.phase==="boss"?"custodian":"causeway"),Kd.checked&&!ue("preference").hidden&&!el()&&tl(),rt.phase==="choice"&&rs.draw(rt),li(rt.phase==="choice"?"choice":"playing"),xc=rt.time)}function yr(){tn==="playing"&&(hn.save(rt),Jc(!0),$r("pause"),li("paused"))}function th(n){rt.decide(n),hn.save(rt),li("won")}ue("release").onclick=()=>th("release");function nh(){if(tn==="choice"){th("keep");return}tn==="paused"?(Jc(!1),$r("resume"),li("playing")):tn==="controls"?li("title"):tn==="dead"?po(hn.slot?.checkpoint):po()}hr.onclick=()=>po(hn.slot?.current.phase==="won"?void 0:hn.slot?.current);ue("fresh").onclick=()=>po();window.addEventListener("pagehide",()=>{tn==="playing"&&hn.save(rt)});ue("help").onclick=()=>li("controls");ue("pause").onclick=yr;ue("continue").onclick=nh;ue("home").onclick=()=>li("title");window.addEventListener("keydown",n=>{n.repeat||(n.code==="KeyM"&&eh(),n.code==="KeyF"&&tl(),(n.code==="KeyP"||n.code==="Escape")&&(tn==="playing"?yr():(tn==="paused"&&n.code==="KeyP"||tn==="controls")&&nh()))});window.addEventListener("blur",yr);document.addEventListener("visibilitychange",()=>{document.hidden&&yr()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement||yr()});window.addEventListener("resize",()=>{rs?.resize(),innerHeight>innerWidth&&yr()});let xc=0,of=0;function ih(n){const e=Math.min(.1,(n-of)/1e3);if(of=n,tn==="playing"){const t=rt.phase;if(rt.step(vc.read(e),e),rt.phase!==t||rt.time-xc>=20){const i=rt.phase!==t&&rt.phase!=="choice";hn.save(rt,i),xc=rt.time}rt.phase==="boss"&&t!=="boss"&&fo("custodian"),rs.draw(rt),hw(rt),(rt.phase==="choice"||rt.phase==="won"||rt.phase==="dead")&&li(rt.phase)}requestAnimationFrame(ih)}async function zw(){try{rs=new Ow(ue("world")),await rs.load(),hr.disabled=!1,Qc(),requestAnimationFrame(ih)}catch(n){console.error(n),hr.textContent="Load failed",ue("preference").hidden=!1,ue("preference").textContent="Reload in a browser with WebGL 2 enabled."}}zw();
