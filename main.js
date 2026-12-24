var Ua={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Nc=([e,t,n])=>{let i=document.createElementNS("http://www.w3.org/2000/svg",e);if(Object.keys(t).forEach((s)=>{if(t[s]!=null)i.setAttribute(s,String(t[s]))}),n?.length)n.forEach((s)=>{let r=Nc(s);i.appendChild(r)});return i},Uc=(e,t={})=>{let i={...Ua,...t};return Nc(["svg",i,e])};var Fc=(...e)=>{let t=new Set;for(let n of e){if(typeof n!=="string")continue;for(let i of n.split(/\s+/))if(i)t.add(i)}return[...t].join(" ")};var vl=(e)=>{if(e==null||typeof e!=="object")return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&e[t]!=null)return!0;return!1};var Oc=(e)=>{let t="",n=!1;for(let i of e){if(i==="-"||i==="_"||i<=" "){n=t.length>0;continue}if(t.length===0)t+=i.toLowerCase();else t+=n?i.toUpperCase():i;n=!1}return t};var Bc=(e)=>{let t=Oc(e);return t.charAt(0).toUpperCase()+t.slice(1)};var Em=(e)=>Array.from(e.attributes).reduce((t,n)=>(t[n.name]=n.value,t),{}),kc=(e)=>{if(typeof e==="string")return e.split(" ").filter(Boolean);if(!e||!e.class)return[];if(e.class&&typeof e.class==="string")return e.class.split(" ").filter(Boolean);if(e.class&&Array.isArray(e.class))return e.class.filter(Boolean);return[]},Sl=(e,{nameAttr:t,icons:n,attrs:i})=>{let s=e.getAttribute(t);if(s==null)return;let r=Bc(s),a=n[r];if(!a)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let o=Em(e),l=vl(o)||vl(i)?{}:{"aria-hidden":"true"},f={...Ua,"data-lucide":s,...l,...i,...o},c=kc(o),h=kc(i),u=Fc("lucide",`lucide-${s}`,...c,...h);if(u)Object.assign(f,{class:u});let d=Uc(a,f);return e.parentNode?.replaceChild(d,e)};var Ml=[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]];var bl=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var wl=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var El=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var Tl=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Al=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Fa=[["path",{d:"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"}],["circle",{cx:"16",cy:"5",r:"1",fill:"currentColor"}],["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}]];var Cl=[["path",{d:"M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8"}],["path",{d:"M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11"}],["path",{d:"M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988"}],["circle",{cx:"13",cy:"4",r:"1",fill:"currentColor"}]];var Rl=[["path",{d:"m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8"}],["path",{d:"m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325"}],["path",{d:"m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12"}],["circle",{cx:"14",cy:"4",r:"1",fill:"currentColor"}]];var Pl=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Ll=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];var Il=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var Dl=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var Ps=({icons:e={},nameAttr:t="data-lucide",attrs:n={},root:i=document,inTemplates:s}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(i.querySelectorAll(`[${t}]`)).forEach((a)=>Sl(a,{nameAttr:t,icons:e,attrs:n})),s)Array.from(i.querySelectorAll("template")).forEach((o)=>Ps({icons:e,nameAttr:t,attrs:n,root:o.content,inTemplates:s}));if(t==="data-lucide"){let a=i.querySelectorAll("[icon-name]");if(a.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach((o)=>Sl(o,{nameAttr:"icon-name",icons:e,attrs:n}))}};var Nl={icons:{PersonWalking:Rl,PersonRunning:Cl,PersonCycling:Fa,Eye:bl,Bus:Ml,Map:Tl,Video:Dl,Play:Pl,Pause:Al,MapPin:El,Landmark:wl,Store:Ll,Trees:Il}};Ps(Nl);var St=(e)=>document.querySelector(e),Oa=[];addEventListener("error",(e)=>Oa.push(e.message));addEventListener("unhandledrejection",(e)=>Oa.push(String(e.reason)));var Ls=St("#loading");var He;try{let e=await fetch("city.json");if(!e.ok)throw Error("city.json "+e.status);He=await e.json()}catch(e){throw Ls.classList.add("err"),Ls.textContent="โหลดแผนที่ไม่ได้: "+e.message,e}var bd="188",Un={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wd=0,cf=1,Ed=2;var Zs=1,po=2,ds=3,hs=0,dn=1,Ot=2,Mr=0,Js=1,df=2,hf=3,pf=4,Td=5;var ps=100,Ad=101,Cd=102,Rd=103,Pd=104,Ld=200,Id=201,Dd=202,Nd=203,Ud=204,Fd=205,Od=206,Bd=207,kd=208,zd=209,Hd=210,Gd=211,Wd=212,Vd=213,Xd=214,qd=0,Yd=1,Zd=2,mf=3,Jd=4,$d=5,Kd=6,jd=7,Qd=0,eh=1,th=2,ui=0,xf=1,gf=2,_f=3,yf=4,vf=5,Sf=6,Mf=7;var br=301,$i=302,$s=303,Ks=304,mo=1000,xo=1001,nh=1002,En=1003,go=1004;var bf=1005;var Fn=1006,ih=1007;var ms=1008;var $n=1009,rh=1010,sh=1011,js=1012,wf=1013,Ki=1014,On=1015,ci=1016,Ef=1017,Tf=1018,wr=1020,ah=35902,oh=35899,lh=1021,fh=1022,Ai=1023,Er=1026,Ci=1027,uh=1028,Af=1029,Tr=1030,Cf=1031;var Rf=1033,_o=33776,yo=33777,vo=33778,So=33779,Pf=35840,Lf=35841,If=35842,Df=35843,Nf=36196,Uf=37492,Ff=37496,Of=37488,Bf=37489,Mo=37490,kf=37491,zf=37808,Hf=37809,Gf=37810,Wf=37811,Vf=37812,Xf=37813,qf=37814,Yf=37815,Zf=37816,Jf=37817,$f=37818,Kf=37819,jf=37820,Qf=37821,eu=36492,tu=36494,nu=36495,iu=36283,ru=36284,bo=36285,su=36286;var au=0,ch=1,Ar="",wo="srgb",ou="srgb-linear",lu="linear",wt="srgb";var dh=512,hh=513,ph=514,fu=515,mh=516,xh=517,uu=518,cu=519;var du="300 es",hu=2000;function Tm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Am={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Am.Float16Array=Float16Array;function Cm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ws(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function gh(){let e=Ws("canvas");return e.style.display="block",e}var zc={},fs=null;function pu(...e){let t="THREE."+e.shift();if(fs)fs("log",t,...e);else console.log(t,...e)}function _h(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Xe(...e){e=_h(e);let t="THREE."+e.shift();if(fs)fs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function We(...e){e=_h(e);let t="THREE."+e.shift();if(fs)fs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function li(...e){let t=e.join(" ");if(t in zc)return;zc[t]=!0,Xe(...e)}function yh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var vh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class di{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hc=1234567,ks=Math.PI/180,us=180/Math.PI;function Cr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[n&63|128]+ln[n>>8&255]+"-"+ln[n>>16&255]+ln[n>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function je(e,t,n){return Math.max(t,Math.min(n,e))}function mu(e,t){return(e%t+t)%t}function Rm(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Pm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function zs(e,t,n){return(1-n)*e+n*t}function Lm(e,t,n,i){return zs(e,t,1-Math.exp(-n*i))}function Im(e,t=1){return t-Math.abs(mu(e,t*2)-t)}function Dm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Nm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Um(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Fm(e,t){return e+Math.random()*(t-e)}function Om(e){return e*(0.5-Math.random())}function Bm(e){if(e!==void 0)Hc=e;let t=Hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function km(e){return e*ks}function zm(e){return e*us}function Hm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Gm(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Qs(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Wm(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),f=r((t+i)/2),c=a((t+i)/2),h=r((t-i)/2),u=a((t-i)/2),d=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*h,l*u,o*f);break;case"YZY":e.set(l*u,o*c,l*h,o*f);break;case"ZXZ":e.set(l*h,l*u,o*c,o*f);break;case"XZX":e.set(o*c,l*m,l*d,o*f);break;case"YXY":e.set(l*d,o*c,l*m,o*f);break;case"ZYZ":e.set(l*m,l*d,o*c,o*f);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=xu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Mh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=xu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var xs={DEG2RAD:ks,RAD2DEG:us,generateUUID:Cr,clamp:je,euclideanModulo:mu,mapLinear:Rm,inverseLerp:Pm,lerp:zs,damp:Lm,pingpong:Im,smoothstep:Dm,smootherstep:Nm,randInt:Um,randFloat:Fm,randFloatSpread:Om,seededRandom:Bm,degToRad:km,radToDeg:zm,isPowerOfTwo:Hm,ceilPowerOfTwo:Gm,floorPowerOfTwo:Qs,setQuaternionFromProperEuler:Wm,normalize:Mh,denormalize:Sh};class se{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],f=n[i+2],c=n[i+3],h=s[r+0],u=s[r+1],d=s[r+2],m=s[r+3];if(c!==m||o!==h||l!==u||f!==d){let _=o*h+l*u+f*d+c*m;if(_<0)h=-h,u=-u,d=-d,m=-m,_=-_;let x=1-a;if(_<0.9995){let p=Math.acos(_),y=Math.sin(p);x=Math.sin(x*p)/y,a=Math.sin(a*p)/y,o=o*x+h*a,l=l*x+u*a,f=f*x+d*a,c=c*x+m*a}else{o=o*x+h*a,l=l*x+u*a,f=f*x+d*a,c=c*x+m*a;let p=1/Math.sqrt(o*o+l*l+f*f+c*c);o*=p,l*=p,f*=p,c*=p}}e[t]=o,e[t+1]=l,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],f=n[i+3],c=s[r],h=s[r+1],u=s[r+2],d=s[r+3];return e[t]=a*d+f*c+o*u-l*h,e[t+1]=o*d+f*h+l*c-a*u,e[t+2]=l*d+f*u+a*h-o*c,e[t+3]=f*d-a*c-o*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),f=a(i/2),c=a(s/2),h=o(n/2),u=o(i/2),d=o(s/2);switch(r){case"XYZ":this._x=h*f*c+l*u*d,this._y=l*u*c-h*f*d,this._z=l*f*d+h*u*c,this._w=l*f*c-h*u*d;break;case"YXZ":this._x=h*f*c+l*u*d,this._y=l*u*c-h*f*d,this._z=l*f*d-h*u*c,this._w=l*f*c+h*u*d;break;case"ZXY":this._x=h*f*c-l*u*d,this._y=l*u*c+h*f*d,this._z=l*f*d+h*u*c,this._w=l*f*c-h*u*d;break;case"ZYX":this._x=h*f*c-l*u*d,this._y=l*u*c+h*f*d,this._z=l*f*d-h*u*c,this._w=l*f*c+h*u*d;break;case"YZX":this._x=h*f*c+l*u*d,this._y=l*u*c+h*f*d,this._z=l*f*d-h*u*c,this._w=l*f*c-h*u*d;break;case"XZY":this._x=h*f*c-l*u*d,this._y=l*u*c-h*f*d,this._z=l*f*d+h*u*c,this._w=l*f*c+h*u*d;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],f=t[6],c=t[10],h=n+a+c;if(h>0){let u=0.5/Math.sqrt(h+1);this._w=0.25/u,this._x=(f-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>c){let u=2*Math.sqrt(1+n-a-c);this._w=(f-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>c){let u=2*Math.sqrt(1+a-n-c);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+f)/u}else{let u=2*Math.sqrt(1+c-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+f)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:f}=t;return this._x=n*f+r*a+i*l-s*o,this._y=i*f+r*o+s*a-n*l,this._z=s*f+r*l+n*o-i*a,this._w=r*f-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),f=Math.sin(l);o=Math.sin(o*l)/f,t=Math.sin(t*l)/f,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),f=2*(a*t-s*i),c=2*(s*n-r*t);return this.x=t+o*l+r*c-a*f,this.y=n+o*f+a*l-s*c,this.z=i+o*c+s*f-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ul=new P,Gc=new vn;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let f=this.elements;return f[0]=e,f[1]=i,f[2]=a,f[3]=t,f[4]=s,f[5]=o,f[6]=n,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],f=n[4],c=n[7],h=n[2],u=n[5],d=n[8],m=i[0],_=i[3],x=i[6],p=i[1],y=i[4],S=i[7],v=i[2],E=i[5],T=i[8];return s[0]=r*m+a*p+o*v,s[3]=r*_+a*y+o*E,s[6]=r*x+a*S+o*T,s[1]=l*m+f*p+c*v,s[4]=l*_+f*y+c*E,s[7]=l*x+f*S+c*T,s[2]=h*m+u*p+d*v,s[5]=h*_+u*y+d*E,s[8]=h*x+u*S+d*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],f=e[8];return t*r*f-t*a*l-n*s*f+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],f=e[8],c=f*r-a*l,h=a*o-f*s,u=l*s-r*o,d=t*c+n*h+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return e[0]=c*m,e[1]=(i*l-f*n)*m,e[2]=(a*n-i*r)*m,e[3]=h*m,e[4]=(f*t-i*o)*m,e[5]=(i*s-a*t)*m,e[6]=u*m,e[7]=(n*o-l*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Fl=new Je,Wc=new Je().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Vc=new Je().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Vm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Wc,fromXYZ:Vc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Wc,fromXYZ:Vc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var lt=Vm();function Ei(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function ls(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Zr;class gu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Zr===void 0)Zr=Ws("canvas");Zr.width=e.width,Zr.height=e.height;let i=Zr.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ei(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ei(t[n]/255)*255);else t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Xm=0;class ea{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ol(i[r].image));else s.push(Ol(i[r]))}else s=Ol(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ol(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return gu.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Xe("Texture: Unable to serialize Texture."),{}}var qm=0,Bl=new P;class tn extends di{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=tn.DEFAULT_ANISOTROPY,f=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Cr(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=300;tn.DEFAULT_ANISOTROPY=1;class At{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],f=o[4],c=o[8],h=o[1],u=o[5],d=o[9],m=o[2],_=o[6],x=o[10];if(Math.abs(f-h)<0.01&&Math.abs(c-m)<0.01&&Math.abs(d-_)<0.01){if(Math.abs(f+h)<0.1&&Math.abs(c+m)<0.1&&Math.abs(d+_)<0.1&&Math.abs(l+u+x-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,S=(u+1)/2,v=(x+1)/2,E=(f+h)/4,T=(c+m)/4,g=(d+_)/4;if(y>S&&y>v)if(y<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(y),i=E/n,s=T/n;else if(S>v)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=E/i,s=g/i;else if(v<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(v),n=T/s,i=g/s;return this.set(n,i,s,t),this}let p=Math.sqrt((_-d)*(_-d)+(c-m)*(c-m)+(h-f)*(h-f));if(Math.abs(p)<0.001)p=1;return this.x=(_-d)/p,this.y=(c-m)/p,this.z=(h-f)/p,this.w=Math.acos((l+u+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _u extends di{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new tn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends _u{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Eo extends tn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yu extends tn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ft{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,f,c,h,u,d,m,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,f,c,h,u,d,m,_)}set(e,t,n,i,s,r,a,o,l,f,c,h,u,d,m,_){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=r,x[9]=a,x[13]=o,x[2]=l,x[6]=f,x[10]=c,x[14]=h,x[3]=u,x[7]=d,x[11]=m,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Jr.setFromMatrixColumn(e,0).length(),s=1/Jr.setFromMatrixColumn(e,1).length(),r=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),f=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let h=r*f,u=r*c,d=a*f,m=a*c;t[0]=o*f,t[4]=-o*c,t[8]=l,t[1]=u+d*l,t[5]=h-m*l,t[9]=-a*o,t[2]=m-h*l,t[6]=d+u*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*f,u=o*c,d=l*f,m=l*c;t[0]=h+m*a,t[4]=d*a-u,t[8]=r*l,t[1]=r*c,t[5]=r*f,t[9]=-a,t[2]=u*a-d,t[6]=m+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*f,u=o*c,d=l*f,m=l*c;t[0]=h-m*a,t[4]=-r*c,t[8]=d+u*a,t[1]=u+d*a,t[5]=r*f,t[9]=m-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*f,u=r*c,d=a*f,m=a*c;t[0]=o*f,t[4]=d*l-u,t[8]=h*l+m,t[1]=o*c,t[5]=m*l+h,t[9]=u*l-d,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,u=r*l,d=a*o,m=a*l;t[0]=o*f,t[4]=m-h*c,t[8]=d*c+u,t[1]=c,t[5]=r*f,t[9]=-a*f,t[2]=-l*f,t[6]=u*c+d,t[10]=h-m*c}else if(e.order==="XZY"){let h=r*o,u=r*l,d=a*o,m=a*l;t[0]=o*f,t[4]=-c,t[8]=l*f,t[1]=h*c+m,t[5]=r*f,t[9]=u*c-d,t[2]=d*c-u,t[6]=a*f,t[10]=m*c+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ym,e,Zm)}lookAt(e,t,n){let i=this.elements;if(bn.subVectors(e,t),bn.lengthSq()===0)bn.z=1;if(bn.normalize(),Xi.crossVectors(n,bn),Xi.lengthSq()===0){if(Math.abs(n.z)===1)bn.x+=0.0001;else bn.z+=0.0001;bn.normalize(),Xi.crossVectors(n,bn)}return Xi.normalize(),Ba.crossVectors(bn,Xi),i[0]=Xi.x,i[4]=Ba.x,i[8]=bn.x,i[1]=Xi.y,i[5]=Ba.y,i[9]=bn.y,i[2]=Xi.z,i[6]=Ba.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],f=n[1],c=n[5],h=n[9],u=n[13],d=n[2],m=n[6],_=n[10],x=n[14],p=n[3],y=n[7],S=n[11],v=n[15],E=i[0],T=i[4],g=i[8],b=i[12],C=i[1],N=i[5],L=i[9],O=i[13],U=i[2],F=i[6],W=i[10],Z=i[14],B=i[3],ee=i[7],X=i[11],K=i[15];return s[0]=r*E+a*C+o*U+l*B,s[4]=r*T+a*N+o*F+l*ee,s[8]=r*g+a*L+o*W+l*X,s[12]=r*b+a*O+o*Z+l*K,s[1]=f*E+c*C+h*U+u*B,s[5]=f*T+c*N+h*F+u*ee,s[9]=f*g+c*L+h*W+u*X,s[13]=f*b+c*O+h*Z+u*K,s[2]=d*E+m*C+_*U+x*B,s[6]=d*T+m*N+_*F+x*ee,s[10]=d*g+m*L+_*W+x*X,s[14]=d*b+m*O+_*Z+x*K,s[3]=p*E+y*C+S*U+v*B,s[7]=p*T+y*N+S*F+v*ee,s[11]=p*g+y*L+S*W+v*X,s[15]=p*b+y*O+S*Z+v*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],f=e[2],c=e[6],h=e[10],u=e[14],d=e[3],m=e[7],_=e[11],x=e[15],p=o*u-l*h,y=a*u-l*c,S=a*h-o*c,v=r*u-l*f,E=r*h-o*f,T=r*c-a*f;return t*(m*p-_*y+x*S)-n*(d*p-_*v+x*E)+i*(d*y-m*v+x*T)-s*(d*S-m*E+_*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],f=e[10];return t*(r*f-a*l)-n*(s*f-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],f=e[8],c=e[9],h=e[10],u=e[11],d=e[12],m=e[13],_=e[14],x=e[15],p=t*a-n*r,y=t*o-i*r,S=t*l-s*r,v=n*o-i*a,E=n*l-s*a,T=i*l-s*o,g=f*m-c*d,b=f*_-h*d,C=f*x-u*d,N=c*_-h*m,L=c*x-u*m,O=h*x-u*_,U=p*O-y*L+S*N+v*C-E*b+T*g;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return e[0]=(a*O-o*L+l*N)*F,e[1]=(i*L-n*O-s*N)*F,e[2]=(m*T-_*E+x*v)*F,e[3]=(h*E-c*T-u*v)*F,e[4]=(o*C-r*O-l*b)*F,e[5]=(t*O-i*C+s*b)*F,e[6]=(_*S-d*T-x*y)*F,e[7]=(f*T-h*S+u*y)*F,e[8]=(r*L-a*C+l*g)*F,e[9]=(n*C-t*L-s*g)*F,e[10]=(d*E-m*S+x*p)*F,e[11]=(c*S-f*E-u*p)*F,e[12]=(a*b-r*N-o*g)*F,e[13]=(t*N-n*b+i*g)*F,e[14]=(m*y-d*v-_*p)*F,e[15]=(f*v-c*y+h*p)*F,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,f=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,f*a+n,f*o-i*r,0,l*o-i*a,f*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,f=r+r,c=a+a,h=s*l,u=s*f,d=s*c,m=r*f,_=r*c,x=a*c,p=o*l,y=o*f,S=o*c,{x:v,y:E,z:T}=n;return i[0]=(1-(m+x))*v,i[1]=(u+S)*v,i[2]=(d-y)*v,i[3]=0,i[4]=(u-S)*E,i[5]=(1-(h+x))*E,i[6]=(_+p)*E,i[7]=0,i[8]=(d+y)*T,i[9]=(_-p)*T,i[10]=(1-(h+m))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Jr.set(i[0],i[1],i[2]).length(),a=Jr.set(i[4],i[5],i[6]).length(),o=Jr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;qn.copy(this);let l=1/r,f=1/a,c=1/o;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=f,qn.elements[5]*=f,qn.elements[6]*=f,qn.elements[8]*=c,qn.elements[9]*=c,qn.elements[10]*=c,t.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,f=2*s/(t-e),c=2*s/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),d,m;if(o)d=s/(r-s),m=r*s/(r-s);else if(a===2000)d=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===2001)d=-r/(r-s),m=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,f=2/(t-e),c=2/(n-i),h=-(t+e)/(t-e),u=-(n+i)/(n-i),d,m;if(o)d=1/(r-s),m=r/(r-s);else if(a===2000)d=-2/(r-s),m=-(r+s)/(r-s);else if(a===2001)d=-1/(r-s),m=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=c,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Jr=new P,qn=new ft,Ym=new P(0,0,0),Zm=new P(1,1,1),Xi=new P,Ba=new P,bn=new P,Xc=new ft,qc=new vn;class Ti{constructor(e=0,t=0,n=0,i=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],f=i[9],c=i[2],h=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(je(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-f,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-je(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(je(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-je(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(h,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(je(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-f,l),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-f,u),this._y=0;break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class ta{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Jm=0,Yc=new P,$r=new vn,yi=new ft,ka=new P,Is=new P,$m=new P,Km=new vn,Zc=new P(1,0,0),Jc=new P(0,1,0),$c=new P(0,0,1),Kc={type:"added"},jm={type:"removed"},Kr={type:"childadded",child:null},kl={type:"childremoved",child:null},zl=!0,Hl=!0;class cn extends di{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();let e=new P,t=new Ti,n=new vn,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new Je}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=zl,this.matrixWorldAutoUpdate=Hl,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ka.copy(e);else ka.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)yi.lookAt(Is,ka,this.up);else yi.lookAt(ka,Is,this.up);if(this.quaternion.setFromRotationMatrix(yi),i)yi.extractRotation(i.matrixWorld),$r.setFromRotationMatrix(yi),this.quaternion.premultiply($r.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return We("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kc),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null;else We("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),kl.child=e,this.dispatchEvent(kl),kl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld);return e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kc),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,$m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,f=o.length;l<f;l++){let c=o[l];s(e.shapes,c)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),f=r(e.images),c=r(e.shapes),h=r(e.skeletons),u=r(e.animations),d=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(f.length>0)n.images=f;if(c.length>0)n.shapes=c;if(h.length>0)n.skeletons=h;if(u.length>0)n.animations=u;if(d.length>0)n.nodes=d}return n.object=i,n;function r(a){let o=[];for(let l in a){let f=a[l];delete f.metadata,o.push(f)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl=e}}cn.DEFAULT_UP=new P(0,1,0);class en extends cn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Qm={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let m of e.hand.values()){let _=t.getJointPose(m,n),x=this._getHandJoint(l,m);if(_!==null)x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius;x.visible=_!==null}let f=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],h=f.position.distanceTo(c.position),u=0.02,d=0.005;if(l.inputState.pinching&&h>u+d)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=u-d)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Qm)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Gl(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=mu(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Gl(r,s,e+0.3333333333333333),this.g=Gl(r,s,e),this.b=Gl(r,s,e-0.3333333333333333)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=bh[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Xe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return lt.workingToColorSpace(fn.copy(this),e),Math.round(je(fn.r*255,0,255))*65536+Math.round(je(fn.g*255,0,255))*256+Math.round(je(fn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(fn.copy(this),t);let{r:n,g:i,b:s}=fn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,f=(a+r)/2;if(a===r)o=0,l=0;else{let c=r-a;switch(l=f<=0.5?c/(r+a):c/(2-r-a),r){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=f,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e="srgb"){lt.workingToColorSpace(fn.copy(this),e);let{r:t,g:n,b:i}=fn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Yn),e.getHSL(mr),Yn.s===0)Yn.h=mr.h;if(mr.s===0)mr.h=Yn.h;let n=zs(Yn.h,mr.h,t),i=zs(Yn.s,mr.s,t),s=zs(Yn.l,mr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var fn=new Fe;Fe.NAMES=bh;class ia{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new ia(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class To extends cn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Zn=new P,vi=new P,Wl=new P,Si=new P,jr=new P,Qr=new P,jc=new P,Vl=new P,Xl=new P,ql=new P,Yl=new At,Zl=new At,Jl=new At;class wi{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zn.subVectors(e,t),i.cross(Zn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Zn.subVectors(i,t),vi.subVectors(n,t),Wl.subVectors(e,t);let r=Zn.dot(Zn),a=Zn.dot(vi),o=Zn.dot(Wl),l=vi.dot(vi),f=vi.dot(Wl),c=r*l-a*a;if(c===0)return s.set(0,0,0),null;let h=1/c,u=(l*o-a*f)*h,d=(r*f-a*o)*h;return s.set(1-u-d,d,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Si)===null)return!1;return Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Si)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Si.x),o.addScaledVector(r,Si.y),o.addScaledVector(a,Si.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Yl,s.x),r.addScaledVector(Zl,s.y),r.addScaledVector(Jl,s.z),r}static isFrontFacing(e,t,n,i){return Zn.subVectors(n,t),vi.subVectors(e,t),Zn.cross(vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Zn.cross(vi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;jr.subVectors(i,n),Qr.subVectors(s,n),Vl.subVectors(e,n);let o=jr.dot(Vl),l=Qr.dot(Vl);if(o<=0&&l<=0)return t.copy(n);Xl.subVectors(e,i);let f=jr.dot(Xl),c=Qr.dot(Xl);if(f>=0&&c<=f)return t.copy(i);let h=o*c-f*l;if(h<=0&&o>=0&&f<=0&&o-f>0)return r=o/(o-f),t.copy(n).addScaledVector(jr,r);ql.subVectors(e,s);let u=jr.dot(ql),d=Qr.dot(ql);if(d>=0&&u<=d)return t.copy(s);let m=u*l-o*d;if(m<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Qr,a);let _=f*d-u*c;if(_<=0&&c-f>=0&&u-d>=0)return jc.subVectors(s,i),a=(c-f)/(c-f+(u-d)),t.copy(i).addScaledVector(jc,a);let x=1/(_+m+h);return r=m*x,a=h*x,t.copy(n).addScaledVector(jr,r).addScaledVector(Qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ri{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Jn);else Jn.fromBufferAttribute(s,r);Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();za.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();za.copy(n.boundingBox)}za.applyMatrix4(e.matrixWorld),this.union(za)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ds),Ha.subVectors(this.max,Ds),es.subVectors(e.a,Ds),ts.subVectors(e.b,Ds),ns.subVectors(e.c,Ds),!$l(ex,es,ts,ns,Ha))return!1;qi.subVectors(ts,es),Yi.subVectors(ns,ts),xr.subVectors(es,ns);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-xr.z,xr.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,xr.z,0,-xr.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-xr.y,xr.x,0];if(!$l(t,es,ts,ns,Ha))return!1;return Ga.crossVectors(qi,Yi),t=[Ga.x,Ga.y,Ga.z],$l(t,es,ts,ns,Ha)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Jn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Mi=[new P,new P,new P,new P,new P,new P,new P,new P],Jn=new P,za=new Ri,es=new P,ts=new P,ns=new P,qi=new P,Yi=new P,xr=new P,Ds=new P,Ha=new P,Ga=new P,gr=new P,ex=[1,0,0,0,1,0,0,0,1];function $l(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){gr.fromArray(e,r);let o=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),l=t.dot(gr),f=n.dot(gr),c=i.dot(gr);if(Math.max(-Math.max(l,f,c),Math.min(l,f,c))>o)return!1}return!0}var Gt=new P,Wa=new se,tx=0;class un extends di{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?xu(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.array)}}class ra extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sa extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}var nx=new Ri,Ns=new P,Kl=new P;class Rr{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else nx.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);let t=Ns.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Ns,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(Kl)),this.expandByPoint(Ns.copy(e.center).sub(Kl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var ix=0,Nn=new ft,jl=new cn,is=new P,wn=new Ri,Us=new Ri,ai=new P,Va=new P,Xa=new P;class Pt extends di{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Tm(e))?sa:ra)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ri;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(wn.setFromBufferAttribute(s),this.morphTargetsRelative)Va.addVectors(this.boundingBox.min,wn.min),Xa.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Xa);else this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Rr;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Us.setFromBufferAttribute(a),this.morphTargetsRelative)Va.addVectors(wn.min,Us.min),Xa.addVectors(wn.max,Us.max),wn.expandByPoint(Va),wn.expandByPoint(Xa);else wn.expandByPoint(Us.min),wn.expandByPoint(Us.max)}wn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ai.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ai));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++){if(ai.fromBufferAttribute(a,l),o)is.fromBufferAttribute(e,l),ai.add(is);i=Math.max(i,n.distanceToSquared(ai))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new P,o[b]=new P;let f=new P,c=new P,h=new P,u=new se,d=new se,m=new se,_=new P,x=new P;function p(b,C,N){l[b]=l[C]=l[N]=1,f.fromBufferAttribute(n,b),c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,N),u.fromBufferAttribute(s,b),d.fromBufferAttribute(s,C),m.fromBufferAttribute(s,N),c.sub(f),h.sub(f),d.sub(u),m.sub(u);let L=1/(d.x*m.y-m.x*d.y);if(!isFinite(L))return;_.copy(c).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(L),x.copy(h).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(L),a[b].add(_),a[C].add(_),a[N].add(_),o[b].add(x),o[C].add(x),o[N].add(x)}let y=this.groups;if(y.length===0)y=[{start:0,count:e.count}];for(let b=0,C=y.length;b<C;++b){let N=y[b],{start:L,count:O}=N;for(let U=L,F=Math.min(e.count,L+O);U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new P,v=new P,E=new P,T=new P;function g(b){E.fromBufferAttribute(i,b),T.copy(E);let C=a[b];if(S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),S.lengthSq()===0){if(Math.abs(T.x)<0.9)S.set(1,0,0);else S.set(0,1,0);S.crossVectors(T,S).normalize()}v.crossVectors(T,C);let L=v.dot(o[b])<0?-1:1;r.setXYZW(b,S.x,S.y,S.z,L)}for(let b=0,C=n.count;b<C;++b)if(l[b])g(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new P,s=new P,r=new P,a=new P,o=new P,l=new P,f=new P,c=new P;if(e)for(let h=0,u=e.count;h<u;h+=3){let d=e.getX(h+0),m=e.getX(h+1),_=e.getX(h+2);i.fromBufferAttribute(t,d),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),f.subVectors(r,s),c.subVectors(i,s),f.cross(c),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),a.add(f),o.add(f),l.add(f),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),f.subVectors(r,s),c.subVectors(i,s),f.cross(c),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:f,normalized:c}=a,h=new l.constructor(o.length*f),u=0,d=0;for(let m=0,_=o.length;m<_;m++){if(a.isInterleavedBufferAttribute)u=o[m]*a.data.stride+a.offset;else u=o[m]*f;for(let x=0;x<f;x++)h[d++]=l[u++]}return new un(h,f,c)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Pt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let f=0,c=l.length;f<c;f++){let h=l[f],u=e(h,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],f=[];for(let c=0,h=l.length;c<h;c++){let u=l[c];f.push(u.toJSON(e.data))}if(f.length>0)i[o]=f,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let f=i[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],c=s[l];for(let h=0,u=c.length;h<u;h++)f.push(c[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,f=r.length;l<f;l++){let c=r[l];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ql=new P,rx=new P,sx=new Je;class _n{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ql.subVectors(n,t).cross(rx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ql),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sx.getNormalMatrix(e),i=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var ax=0;class ji extends di{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Fe().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new _n().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new se().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var bi=new P,ef=new P,qa=new P,Ya=new P;class gs{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){ef.copy(e).add(t).multiplyScalar(0.5),qa.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(ef);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(qa),a=Ya.dot(this.direction),o=-Ya.dot(qa),l=Ya.lengthSq(),f=Math.abs(1-r*r),c,h,u,d;if(f>0)if(c=r*o-a,h=r*a-o,d=s*f,c>=0)if(h>=-d)if(h<=d){let m=1/f;c*=m,h*=m,u=c*(c+r*h+2*a)+h*(r*c+h+2*o)+l}else h=s,c=Math.max(0,-(r*h+a)),u=-c*c+h*(h+2*o)+l;else h=-s,c=Math.max(0,-(r*h+a)),u=-c*c+h*(h+2*o)+l;else if(h<=-d)c=Math.max(0,-(-r*s+a)),h=c>0?-s:Math.min(Math.max(-s,-o),s),u=-c*c+h*(h+2*o)+l;else if(h<=d)c=0,h=Math.min(Math.max(-s,-o),s),u=h*(h+2*o)+l;else c=Math.max(0,-(r*s+a)),h=c>0?s:Math.min(Math.max(-s,-o),s),u=-c*c+h*(h+2*o)+l;else h=r>0?-s:s,c=Math.max(0,-(r*h+a)),u=-c*c+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(ef).addScaledVector(qa,h);return u}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),i=bi.dot(bi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(f>=0)s=(e.min.y-h.y)*f,r=(e.max.y-h.y)*f;else s=(e.max.y-h.y)*f,r=(e.min.y-h.y)*f;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(c>=0)a=(e.min.z-h.z)*c,o=(e.max.z-h.z)*c;else a=(e.max.z-h.z)*c,o=(e.min.z-h.z)*c;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:f}=a,c=e.x-r.x,h=e.y-r.y,u=e.z-r.z,d=t.x-r.x,m=t.y-r.y,_=t.z-r.z,x=n.x-r.x,p=n.y-r.y,y=n.z-r.z,S=Math.abs(o),v=Math.abs(l),E=Math.abs(f),T,g,b,C,N,L,O,U,F,W,Z,B;if(S>=v&&S>=E)if(b=o,L=c,F=d,B=x,o>=0)T=l,g=f,C=h,N=u,O=m,U=_,W=p,Z=y;else T=f,g=l,C=u,N=h,O=_,U=m,W=y,Z=p;else if(v>=E)if(b=l,L=h,F=m,B=p,l>=0)T=f,g=o,C=u,N=c,O=_,U=d,W=y,Z=x;else T=o,g=f,C=c,N=u,O=d,U=_,W=x,Z=y;else if(b=f,L=u,F=_,B=y,f>=0)T=o,g=l,C=c,N=h,O=d,U=m,W=x,Z=p;else T=l,g=o,C=h,N=c,O=m,U=d,W=p,Z=x;if(b===0)return null;let ee=T/b,X=g/b,K=1/b,Te=C-ee*L,ge=N-X*L,j=O-ee*F,ae=U-X*F,Re=W-ee*B,Oe=Z-X*B,Ue=Re*ae-Oe*j,be=Te*Oe-ge*Re,ct=j*ge-ae*Te;if(i){if(Ue<0||be<0||ct<0)return null}else if((Ue<0||be<0||ct<0)&&(Ue>0||be>0||ct>0))return null;let Qe=Ue+be+ct;if(Qe===0)return null;let Ge=K*(Ue*L+be*F+ct*B);if(Qe>0?Ge<0:Ge>0)return null;return this.at(Ge/Qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn extends ji{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Qc=new ft,_r=new gs,Za=new Rr,ed=new P,Ja=new P,$a=new P,Ka=new P,td=new P,nd=new P,id=new P,ja=new se,Qa=new se,eo=new se,tf=new At,to=new At,rd=new P,no=new P;class it extends cn{constructor(e=new Pt,t=new hn){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){to.setScalar(0);for(let l=0,f=r.length;l<f;l++){let c=o[l];if(c===0)continue;if(tf.fromBufferAttribute(r[l],t),a)to.addScaledVector(tf,c);else to.addScaledVector(tf.sub(n),c)}n.add(to)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Za.copy(n.boundingSphere),Za.applyMatrix4(s),_r.copy(e.ray).recast(e.near),Za.containsPoint(_r.origin)===!1){if(_r.intersectSphere(Za,ed)===null)return;if(_r.origin.distanceToSquared(ed)>(e.far-e.near)**2)return}if(Qc.copy(s).invert(),_r.copy(e.ray).applyMatrix4(Qc),n.boundingBox!==null){if(_r.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,_r)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,c=s.attributes.normal,{groups:h,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let d=0,m=h.length;d<m;d++){let _=h[d],x=r[_.materialIndex],p=Math.max(_.start,u.start),y=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let S=p,v=y;S<v;S+=3){let E=a.getX(S),T=a.getX(S+1),g=a.getX(S+2);if(i=io(this,x,e,n,l,f,c,E,T,g),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let d=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let _=d,x=m;_<x;_+=3){let p=a.getX(_),y=a.getX(_+1),S=a.getX(_+2);if(i=io(this,r,e,n,l,f,c,p,y,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let d=0,m=h.length;d<m;d++){let _=h[d],x=r[_.materialIndex],p=Math.max(_.start,u.start),y=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let S=p,v=y;S<v;S+=3){let E=S,T=S+1,g=S+2;if(i=io(this,x,e,n,l,f,c,E,T,g),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let _=d,x=m;_<x;_+=3){let p=_,y=_+1,S=_+2;if(i=io(this,r,e,n,l,f,c,p,y,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function ox(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;no.copy(o),no.applyMatrix4(e.matrixWorld);let f=n.ray.origin.distanceTo(no);if(f<n.near||f>n.far)return null;return{distance:f,point:no.clone(),object:e}}function io(e,t,n,i,s,r,a,o,l,f){e.getVertexAttribute("position",o,Ja),e.getVertexAttribute("position",l,$a),e.getVertexAttribute("position",f,Ka);let c=ox(e,t,n,i,Ja,$a,Ka,rd);if(c){let h=new P;if(wi.getBarycoord(rd,Ja,$a,Ka,h),s)e.getVertexAttribute("uv",o,ja),e.getVertexAttribute("uv",l,Qa),e.getVertexAttribute("uv",f,eo),c.uv=new se().addScaledVector(ja,h.x).addScaledVector(Qa,h.y).addScaledVector(eo,h.z);if(r)e.getVertexAttribute("uv1",o,ja),e.getVertexAttribute("uv1",l,Qa),e.getVertexAttribute("uv1",f,eo),c.uv1=new se().addScaledVector(ja,h.x).addScaledVector(Qa,h.y).addScaledVector(eo,h.z);if(a){if(e.getVertexAttribute("normal",o,td),e.getVertexAttribute("normal",l,nd),e.getVertexAttribute("normal",f,id),c.normal=new P().addScaledVector(td,h.x).addScaledVector(nd,h.y).addScaledVector(id,h.z),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let u={a:o,b:l,c:f,normal:new P,materialIndex:0};wi.getNormal(Ja,$a,Ka,u.normal),c.face=u,c.barycoord=h}return c}class Ao extends tn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,f=1003,c,h){super(null,r,a,o,l,f,i,s,c,h);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vs extends un{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var rs=new ft,sd=new ft,ro=[],ad=new Ri,lx=new ft,Fs=new it,Os=new Rr;class Qi extends it{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lx)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Ri;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),ad.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Rr;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Os.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Os.copy(this.boundingSphere),Os.applyMatrix4(n),e.ray.intersectsSphere(Os)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,rs),sd.multiplyMatrices(n,rs),Fs.matrixWorld=sd,Fs.raycast(e,ro);for(let r=0,a=ro.length;r<a;r++){let o=ro[r];o.instanceId=s,o.object=this,t.push(o)}ro.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ao(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var yr=new Rr,fx=new se(0.5,0.5),so=new P;class vr{constructor(e=new _n,t=new _n,n=new _n,i=new _n,s=new _n,r=new _n){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],f=s[4],c=s[5],h=s[6],u=s[7],d=s[8],m=s[9],_=s[10],x=s[11],p=s[12],y=s[13],S=s[14],v=s[15];if(i[0].setComponents(l-r,u-f,x-d,v-p).normalize(),i[1].setComponents(l+r,u+f,x+d,v+p).normalize(),i[2].setComponents(l+a,u+c,x+m,v+y).normalize(),i[3].setComponents(l-a,u-c,x-m,v-y).normalize(),n)i[4].setComponents(o,h,_,S).normalize(),i[5].setComponents(l-o,u-h,x-_,v-S).normalize();else if(i[4].setComponents(l-o,u-h,x-_,v-S).normalize(),t===2000)i[5].setComponents(l+o,u+h,x+_,v+S).normalize();else if(t===2001)i[5].setComponents(o,h,_,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=fx.distanceTo(e.center);return yr.radius=0.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(so.x=i.normal.x>0?e.max.x:e.min.x,so.y=i.normal.y>0?e.max.y:e.min.y,so.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var od=new ft;class Co{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(od.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new vr;n[i].setFromProjectionMatrix(od,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new vr;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Co().copy(this)}}class Ro extends tn{constructor(e=[],t=301,n,i,s,r,a,o,l,f){super(e,t,n,i,s,r,a,o,l,f);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Po extends tn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class er extends tn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,f=1026,c=1){if(f!==1026&&f!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:c};super(h,i,s,r,a,o,f,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Lo extends er{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let f={width:e,height:e,depth:1},c=[f,f,f,f,f,f];super(e,e,t,n,i,s,r,a,o,l);this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Io extends tn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vt extends Pt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],f=[],c=[],h=0,u=0;d("z","y","x",-1,-1,n,t,e,r,s,0),d("z","y","x",1,-1,n,t,-e,r,s,1),d("x","z","y",1,1,e,n,t,i,r,2),d("x","z","y",1,-1,e,n,-t,i,r,3),d("x","y","z",1,-1,e,t,n,i,s,4),d("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(c,2));function d(m,_,x,p,y,S,v,E,T,g,b){let C=S/T,N=v/g,L=S/2,O=v/2,U=E/2,F=T+1,W=g+1,Z=0,B=0,ee=new P;for(let X=0;X<W;X++){let K=X*N-O;for(let Te=0;Te<F;Te++){let ge=Te*C-L;ee[m]=ge*p,ee[_]=K*y,ee[x]=U,l.push(ee.x,ee.y,ee.z),ee[m]=0,ee[_]=0,ee[x]=E>0?1:-1,f.push(ee.x,ee.y,ee.z),c.push(Te/T),c.push(1-X/g),Z+=1}}for(let X=0;X<g;X++)for(let K=0;K<T;K++){let Te=h+K+F*X,ge=h+K+F*(X+1),j=h+(K+1)+F*(X+1),ae=h+(K+1)+F*X;o.push(Te,ge,ae),o.push(ge,j,ae),B+=6}a.addGroup(u,B,b),u+=B,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _s extends Pt{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],f=t/2,c=Math.PI/2*e,h=t,u=2*c+h,d=n*2+s,m=i+1,_=new P,x=new P;for(let p=0;p<=d;p++){let y=0,S=0,v=0,E=0;if(p<=n){let b=p/n,C=b*Math.PI/2;S=-f-e*Math.cos(C),v=e*Math.sin(C),E=-e*Math.cos(C),y=b*c}else if(p<=n+s){let b=(p-n)/s;S=-f+b*t,v=e,E=0,y=c+b*h}else{let b=(p-n-s)/n,C=b*Math.PI/2;S=f+e*Math.sin(C),v=e*Math.cos(C),E=e*Math.sin(C),y=c+h+b*c}let T=Math.max(0,Math.min(1,y/u)),g=0;if(p===0)g=-0.5/i;else if(p===d)g=0.5/i;for(let b=0;b<=i;b++){let C=b/i,N=C*Math.PI*2,L=Math.sin(N),O=Math.cos(N);x.x=-v*O,x.y=S,x.z=v*L,a.push(x.x,x.y,x.z),_.set(-v*O,E,v*L),_.normalize(),o.push(_.x,_.y,_.z),l.push(C+g,T)}if(p>0){let b=(p-1)*m;for(let C=0;C<i;C++){let N=b+C,L=b+C+1,O=p*m+C,U=p*m+C+1;r.push(N,L,O),r.push(L,U,O)}}}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Tn extends Pt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let f=[],c=[],h=[],u=[],d=0,m=[],_=n/2,x=0;if(p(),r===!1){if(e>0)y(!0);if(t>0)y(!1)}this.setIndex(f),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function p(){let S=new P,v=new P,E=0,T=(t-e)/n;for(let g=0;g<=s;g++){let b=[],C=g/s,N=C*(t-e)+e;for(let L=0;L<=i;L++){let O=L/i,U=O*o+a,F=Math.sin(U),W=Math.cos(U);v.x=N*F,v.y=-C*n+_,v.z=N*W,c.push(v.x,v.y,v.z),S.set(F,T,W).normalize(),h.push(S.x,S.y,S.z),u.push(O,1-C),b.push(d++)}m.push(b)}for(let g=0;g<i;g++)for(let b=0;b<s;b++){let C=m[b][g],N=m[b+1][g],L=m[b+1][g+1],O=m[b][g+1];if(e>0||b!==0)f.push(C,N,O),E+=3;if(t>0||b!==s-1)f.push(N,L,O),E+=3}l.addGroup(x,E,0),x+=E}function y(S){let v=d,E=new se,T=new P,g=0,b=S===!0?e:t,C=S===!0?1:-1;for(let L=1;L<=i;L++)c.push(0,_*C,0),h.push(0,C,0),u.push(0.5,0.5),d++;let N=d;for(let L=0;L<=i;L++){let U=L/i*o+a,F=Math.cos(U),W=Math.sin(U);T.x=b*W,T.y=_*C,T.z=b*F,c.push(T.x,T.y,T.z),h.push(0,C,0),E.x=F*0.5+0.5,E.y=W*0.5*C+0.5,u.push(E.x,E.y),d++}for(let L=0;L<i;L++){let O=v+L,U=N+L;if(S===!0)f.push(U,U+1,O);else f.push(U+1,U,O);g+=3}l.addGroup(x,g,S===!0?1:2),x+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Do extends Pt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),f(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(p){let y=new P,S=new P,v=new P;for(let E=0;E<t.length;E+=3)u(t[E+0],y),u(t[E+1],S),u(t[E+2],v),o(y,S,v,p)}function o(p,y,S,v){let E=v+1,T=[];for(let g=0;g<=E;g++){T[g]=[];let b=p.clone().lerp(S,g/E),C=y.clone().lerp(S,g/E),N=E-g;for(let L=0;L<=N;L++)if(L===0&&g===E)T[g][L]=b;else T[g][L]=b.clone().lerp(C,L/N)}for(let g=0;g<E;g++)for(let b=0;b<2*(E-g)-1;b++){let C=Math.floor(b/2);if(b%2===0)h(T[g][C+1]),h(T[g+1][C]),h(T[g][C]);else h(T[g][C+1]),h(T[g+1][C+1]),h(T[g+1][C])}}function l(p){let y=new P;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(p),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function f(){let p=new P;for(let y=0;y<s.length;y+=3){p.x=s[y+0],p.y=s[y+1],p.z=s[y+2];let S=_(p)/2/Math.PI+0.5,v=x(p)/Math.PI+0.5;r.push(S,1-v)}d(),c()}function c(){for(let p=0;p<r.length;p+=6){let y=r[p+0],S=r[p+2],v=r[p+4],E=Math.max(y,S,v),T=Math.min(y,S,v);if(E>0.9&&T<0.1){if(y<0.2)r[p+0]+=1;if(S<0.2)r[p+2]+=1;if(v<0.2)r[p+4]+=1}}}function h(p){s.push(p.x,p.y,p.z)}function u(p,y){let S=p*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function d(){let p=new P,y=new P,S=new P,v=new P,E=new se,T=new se,g=new se;for(let b=0,C=0;b<s.length;b+=9,C+=6){p.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),S.set(s[b+6],s[b+7],s[b+8]),E.set(r[C+0],r[C+1]),T.set(r[C+2],r[C+3]),g.set(r[C+4],r[C+5]),v.copy(p).add(y).add(S).divideScalar(3);let N=_(v);m(E,C+0,p,N),m(T,C+2,y,N),m(g,C+4,S,N)}}function m(p,y,S,v){if(v<0&&p.x===1)r[y]=p.x-1;if(S.x===0&&S.z===0)r[y]=v/2/Math.PI+0.5}function _(p){return Math.atan2(p.z,-p.x)}function x(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.vertices,e.indices,e.radius,e.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let f=n[i],h=n[i+1]-f,u=(r-f)/h;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new se:new P);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],r=[],a=new P,o=new ft;for(let u=0;u<=e;u++){let d=u/e;i[u]=this.getTangentAt(d,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,f=Math.abs(i[0].x),c=Math.abs(i[0].y),h=Math.abs(i[0].z);if(f<=l)l=f,n.set(1,0,0);if(c<=l)l=c,n.set(0,1,0);if(h<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(je(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,d))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(je(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let d=1;d<=e;d++)s[d].applyMatrix4(o.makeRotationAxis(i[d],u*d)),r[d].crossVectors(i[d],s[d])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class aa extends kn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new se){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),h=o-this.aX,u=l-this.aY;o=h*f-u*c+this.aX,l=h*c+u*f+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vu extends aa{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Su(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,f){s(a,o,f*(o-r),f*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,f,c,h){let u=(a-r)/f-(o-r)/(f+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+h)+(l-o)/h;u*=c,d*=c,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var ld=new P,fd=new P,nf=new Su,rf=new Su,sf=new Su;class Mu extends kn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,f;if(this.closed||a>0)l=i[(a-1)%s];else fd.subVectors(i[0],i[1]).add(i[0]),l=fd;let c=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s)f=i[(a+2)%s];else ld.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=ld;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,d=Math.pow(l.distanceToSquared(c),u),m=Math.pow(c.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(f),u);if(m<0.0001)m=1;if(d<0.0001)d=m;if(_<0.0001)_=m;nf.initNonuniformCatmullRom(l.x,c.x,h.x,f.x,d,m,_),rf.initNonuniformCatmullRom(l.y,c.y,h.y,f.y,d,m,_),sf.initNonuniformCatmullRom(l.z,c.z,h.z,f.z,d,m,_)}else if(this.curveType==="catmullrom")nf.initCatmullRom(l.x,c.x,h.x,f.x,this.tension),rf.initCatmullRom(l.y,c.y,h.y,f.y,this.tension),sf.initCatmullRom(l.z,c.z,h.z,f.z,this.tension);return n.set(nf.calc(o),rf.calc(o),sf.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ud(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function ux(e,t){let n=1-e;return n*n*t}function cx(e,t){return 2*(1-e)*e*t}function dx(e,t){return e*e*t}function Hs(e,t,n,i){return ux(e,t)+cx(e,n)+dx(e,i)}function hx(e,t){let n=1-e;return n*n*n*t}function px(e,t){let n=1-e;return 3*n*n*e*t}function mx(e,t){return 3*(1-e)*e*e*t}function xx(e,t){return e*e*e*t}function Gs(e,t,n,i,s){return hx(e,t)+px(e,n)+mx(e,i)+xx(e,s)}class No extends kn{constructor(e=new se,t=new se,n=new se,i=new se){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Gs(e,i.x,s.x,r.x,a.x),Gs(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bu extends kn{constructor(e=new P,t=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Gs(e,i.x,s.x,r.x,a.x),Gs(e,i.y,s.y,r.y,a.y),Gs(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Uo extends kn{constructor(e=new se,t=new se){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wu extends kn{constructor(e=new P,t=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fo extends kn{constructor(e=new se,t=new se,n=new se){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Hs(e,i.x,s.x,r.x),Hs(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eu extends kn{constructor(e=new P,t=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Hs(e,i.x,s.x,r.x),Hs(e,i.y,s.y,r.y),Hs(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oo extends kn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],f=i[r>i.length-2?i.length-1:r+1],c=i[r>i.length-3?i.length-1:r+2];return n.set(ud(a,o.x,l.x,f.x,c.x),ud(a,o.y,l.y,f.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}}var of=Object.freeze({__proto__:null,ArcCurve:vu,CatmullRomCurve3:Mu,CubicBezierCurve:No,CubicBezierCurve3:bu,EllipseCurve:aa,LineCurve:Uo,LineCurve3:wu,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:Eu,SplineCurve:Oo});class Tu extends kn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let f=o[l];if(n&&n.equals(f))continue;t.push(f),n=f}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new of[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class ho extends Tu{constructor(e){super();if(this.type="Path",this.currentPoint=new se,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Fo(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new No(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new aa(e,t,n,i,s,r,a,o);if(this.curves.length>0){let c=l.getPoint(0);if(!c.equals(this.currentPoint))this.lineTo(c.x,c.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class tr extends ho{constructor(e){super(e);this.uuid=Cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ho().fromJSON(i))}return this}}function gx(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=wh(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,f;if(i)r=Mx(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let c=o,h=l;for(let u=n;u<s;u+=n){let d=e[u],m=e[u+1];if(d<o)o=d;if(m<l)l=m;if(d>c)c=d;if(m>h)h=m}f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Xs(r,a,n,o,l,f,0),a}function wh(e,t,n,i,s){let r;if(s===Dx(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=cd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=cd(a/i|0,e[a],e[a+1],r);if(r&&cs(r,r.next))Ys(r),r=r.next;return r}function Sr(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(cs(n,n.next)||Lt(n.prev,n,n.next)===0)){if(Ys(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Xs(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Ax(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,f=e.next;if(r?yx(e,i,s,r):_x(e)){t.push(l.i,e.i,f.i),Ys(e),e=f.next,o=f.next;continue}if(e=f,e===o){if(!a)Xs(Sr(e),t,n,i,s,r,1);else if(a===1)e=vx(Sr(e),t),Xs(e,t,n,i,s,r,2);else if(a===2)Sx(e,t,n,i,s,r);break}}}function _x(e){let t=e.prev,n=e,i=e.next;if(Lt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,f=i.y,c=Math.min(s,r,a),h=Math.min(o,l,f),u=Math.max(s,r,a),d=Math.max(o,l,f),m=i.next;while(m!==t){if(m.x>=c&&m.x<=u&&m.y>=h&&m.y<=d&&Bs(s,o,r,l,a,f,m.x,m.y)&&Lt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yx(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,f=a.x,c=s.y,h=r.y,u=a.y,d=Math.min(o,l,f),m=Math.min(c,h,u),_=Math.max(o,l,f),x=Math.max(c,h,u),p=lf(d,m,t,n,i),y=lf(_,x,t,n,i),{prevZ:S,nextZ:v}=e;while(S&&S.z>=p&&v&&v.z<=y){if(S.x>=d&&S.x<=_&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&Bs(o,c,l,h,f,u,S.x,S.y)&&Lt(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==a&&Bs(o,c,l,h,f,u,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}while(S&&S.z>=p){if(S.x>=d&&S.x<=_&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&Bs(o,c,l,h,f,u,S.x,S.y)&&Lt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(v&&v.z<=y){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==a&&Bs(o,c,l,h,f,u,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function vx(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!cs(i,s)&&Th(i,n,n.next,s)&&qs(i,s)&&qs(s,i))t.push(i.i,n.i,s.i),Ys(n),Ys(n.next),n=e=s;n=n.next}while(n!==e);return Sr(n)}function Sx(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Px(a,o)){let l=Ah(a,o);a=Sr(a,a.next),l=Sr(l,l.next),Xs(a,t,n,i,s,r,0),Xs(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Mx(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,f=wh(e,o,l,i,!1);if(f===f.next)f.steiner=!0;s.push(Rx(f))}s.sort(bx);for(let r=0;r<s.length;r++)n=wx(s[r],n);return n}function bx(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function wx(e,t){let n=Ex(e,t);if(!n)return t;let i=Ah(n,e);return Sr(i,i.next),Sr(n,n.next)}function Ex(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(cs(e,n))return n;do{if(cs(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r){if(r=h,a=n.x<n.next.x?n:n.next,h===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,f=a.y,c=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Eh(s<f?i:r,s,l,f,s<f?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);if(qs(n,e)&&(h<c||h===c&&(n.x>a.x||n.x===a.x&&Tx(a,n))))a=n,c=h}n=n.next}while(n!==o);return a}function Tx(e,t){return Lt(e.prev,e,t.prev)<0&&Lt(t.next,e,e.next)<0}function Ax(e,t,n,i){let s=e;do{if(s.z===0)s.z=lf(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Cx(s)}function Cx(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let f=0;f<n;f++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function lf(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Rx(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Eh(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Bs(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Eh(e,t,n,i,s,r,a,o)}function Px(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Lx(e,t)&&(qs(e,t)&&qs(t,e)&&Ix(e,t)&&(Lt(e.prev,e,t.prev)||Lt(e,t.prev,t))||cs(e,t)&&Lt(e.prev,e,e.next)>0&&Lt(t.prev,t,t.next)>0)}function Lt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cs(e,t){return e.x===t.x&&e.y===t.y}function Th(e,t,n,i){let s=oo(Lt(e,t,n)),r=oo(Lt(e,t,i)),a=oo(Lt(n,i,e)),o=oo(Lt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&ao(e,n,t))return!0;if(r===0&&ao(e,i,t))return!0;if(a===0&&ao(n,e,i))return!0;if(o===0&&ao(n,t,i))return!0;return!1}function ao(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function oo(e){return e>0?1:e<0?-1:0}function Lx(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Th(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function qs(e,t){return Lt(e.prev,e,e.next)<0?Lt(e,t,e.next)>=0&&Lt(e,e.prev,t)>=0:Lt(e,t,e.prev)<0||Lt(e,e.next,t)<0}function Ix(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Ah(e,t){let n=ff(e.i,e.x,e.y),i=ff(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function cd(e,t,n,i){let s=ff(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Ys(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function ff(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dx(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Ch{static triangulate(e,t,n=2){return gx(e,t,n)}}class fi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return fi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];dd(e),hd(n,e);let r=e.length;t.forEach(dd);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,hd(n,t[o]);let a=Ch.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function dd(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function hd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class oa extends Pt{constructor(e=new tr([new se(0.5,0.5),new se(-0.5,0.5),new se(-0.5,-0.5),new se(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new Ze(i,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,d=t.bevelSize!==void 0?t.bevelSize:u-0.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Nx,y,S=!1,v,E,T,g;if(x){y=x.getSpacedPoints(f),S=!0,h=!1;let te=x.isCatmullRomCurve3?x.closed:!1;v=x.computeFrenetFrames(f,te),E=new P,T=new P,g=new P}if(!h)_=0,u=0,d=0,m=0;let b=a.extractPoints(l),{shape:C,holes:N}=b;if(!fi.isClockWise(C))C=C.reverse();for(let te=0,le=N.length;te<le;te++){let ue=N[te];if(fi.isClockWise(ue))N[te]=ue.reverse()}function O(te){let we=te[0];for(let Ae=1;Ae<=te.length;Ae++){let Be=Ae%te.length,Ne=te[Be],rt=Ne.x-we.x,tt=Ne.y-we.y,pt=rt*rt+tt*tt,D=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(we.x),Math.abs(we.y)),Vt=0.000000000000000000010000000000000001*D*D;if(pt<=Vt){te.splice(Be,1),Ae--;continue}we=Ne}}O(C),N.forEach(O);let U=N.length,F=C;for(let te=0;te<U;te++){let le=N[te];C=C.concat(le)}function W(te,le,ue){if(!le)We("ExtrudeGeometry: vec does not exist");return te.clone().addScaledVector(le,ue)}let Z=C.length;function B(te,le,ue){let we,Ae,Be,Ne=te.x-le.x,rt=te.y-le.y,tt=ue.x-te.x,pt=ue.y-te.y,D=Ne*Ne+rt*rt,Vt=Ne*pt-rt*tt;if(Math.abs(Vt)>Number.EPSILON){let $e=Math.sqrt(D),Ft=Math.sqrt(tt*tt+pt*pt),he=le.x-rt/$e,_t=le.y+Ne/$e,Ve=ue.x-pt/Ft,Ye=ue.y+tt/Ft,Xt=((Ve-he)*pt-(Ye-_t)*tt)/(Ne*pt-rt*tt);we=he+Ne*Xt-te.x,Ae=_t+rt*Xt-te.y;let A=we*we+Ae*Ae;if(A<=2)return new se(we,Ae);else Be=Math.sqrt(A/2)}else{let $e=!1;if(Ne>Number.EPSILON){if(tt>Number.EPSILON)$e=!0}else if(Ne<-Number.EPSILON){if(tt<-Number.EPSILON)$e=!0}else if(Math.sign(rt)===Math.sign(pt))$e=!0;if($e)we=-rt,Ae=Ne,Be=Math.sqrt(D);else we=Ne,Ae=rt,Be=Math.sqrt(D/2)}return new se(we/Be,Ae/Be)}let ee=[];for(let te=0,le=F.length,ue=le-1,we=te+1;te<le;te++,ue++,we++){if(ue===le)ue=0;if(we===le)we=0;ee[te]=B(F[te],F[ue],F[we])}let X=[],K,Te=ee.concat();for(let te=0,le=U;te<le;te++){let ue=N[te];K=[];for(let we=0,Ae=ue.length,Be=Ae-1,Ne=we+1;we<Ae;we++,Be++,Ne++){if(Be===Ae)Be=0;if(Ne===Ae)Ne=0;K[we]=B(ue[we],ue[Be],ue[Ne])}X.push(K),Te=Te.concat(K)}let ge;if(_===0)ge=fi.triangulateShape(F,N);else{let te=[],le=[];for(let ue=0;ue<_;ue++){let we=ue/_,Ae=u*Math.cos(we*Math.PI/2),Be=d*Math.sin(we*Math.PI/2)+m;for(let Ne=0,rt=F.length;Ne<rt;Ne++){let tt=W(F[Ne],ee[Ne],Be);if(be(tt.x,tt.y,-Ae),we===0)te.push(tt)}for(let Ne=0,rt=U;Ne<rt;Ne++){let tt=N[Ne];K=X[Ne];let pt=[];for(let D=0,Vt=tt.length;D<Vt;D++){let $e=W(tt[D],K[D],Be);if(be($e.x,$e.y,-Ae),we===0)pt.push($e)}if(we===0)le.push(pt)}}ge=fi.triangulateShape(te,le)}let j=ge.length,ae=d+m;for(let te=0;te<Z;te++){let le=h?W(C[te],Te[te],ae):C[te];if(!S)be(le.x,le.y,0);else T.copy(v.normals[0]).multiplyScalar(le.x),E.copy(v.binormals[0]).multiplyScalar(le.y),g.copy(y[0]).add(T).add(E),be(g.x,g.y,g.z)}for(let te=1;te<=f;te++)for(let le=0;le<Z;le++){let ue=h?W(C[le],Te[le],ae):C[le];if(!S)be(ue.x,ue.y,c/f*te);else T.copy(v.normals[te]).multiplyScalar(ue.x),E.copy(v.binormals[te]).multiplyScalar(ue.y),g.copy(y[te]).add(T).add(E),be(g.x,g.y,g.z)}for(let te=_-1;te>=0;te--){let le=te/_,ue=u*Math.cos(le*Math.PI/2),we=d*Math.sin(le*Math.PI/2)+m;for(let Ae=0,Be=F.length;Ae<Be;Ae++){let Ne=W(F[Ae],ee[Ae],we);be(Ne.x,Ne.y,c+ue)}for(let Ae=0,Be=N.length;Ae<Be;Ae++){let Ne=N[Ae];K=X[Ae];for(let rt=0,tt=Ne.length;rt<tt;rt++){let pt=W(Ne[rt],K[rt],we);if(!S)be(pt.x,pt.y,c+ue);else be(pt.x,pt.y+y[f-1].y,y[f-1].x+ue)}}}Re(),Oe();function Re(){let te=i.length/3;if(h){let le=0,ue=Z*le;for(let we=0;we<j;we++){let Ae=ge[we];ct(Ae[2]+ue,Ae[1]+ue,Ae[0]+ue)}le=f+_*2,ue=Z*le;for(let we=0;we<j;we++){let Ae=ge[we];ct(Ae[0]+ue,Ae[1]+ue,Ae[2]+ue)}}else{for(let le=0;le<j;le++){let ue=ge[le];ct(ue[2],ue[1],ue[0])}for(let le=0;le<j;le++){let ue=ge[le];ct(ue[0]+Z*f,ue[1]+Z*f,ue[2]+Z*f)}}n.addGroup(te,i.length/3-te,0)}function Oe(){let te=i.length/3,le=0;Ue(F,le),le+=F.length;for(let ue=0,we=N.length;ue<we;ue++){let Ae=N[ue];Ue(Ae,le),le+=Ae.length}n.addGroup(te,i.length/3-te,1)}function Ue(te,le){let ue=te.length;while(--ue>=0){let we=ue,Ae=ue-1;if(Ae<0)Ae=te.length-1;for(let Be=0,Ne=f+_*2;Be<Ne;Be++){let rt=Z*Be,tt=Z*(Be+1),pt=le+we+rt,D=le+Ae+rt,Vt=le+Ae+tt,$e=le+we+tt;Qe(pt,D,Vt,$e)}}}function be(te,le,ue){o.push(te),o.push(le),o.push(ue)}function ct(te,le,ue){Ge(te),Ge(le),Ge(ue);let we=i.length/3,Ae=p.generateTopUV(n,i,we-3,we-2,we-1);ut(Ae[0]),ut(Ae[1]),ut(Ae[2])}function Qe(te,le,ue,we){Ge(te),Ge(le),Ge(we),Ge(le),Ge(ue),Ge(we);let Ae=i.length/3,Be=p.generateSideWallUV(n,i,Ae-6,Ae-3,Ae-2,Ae-1);ut(Be[0]),ut(Be[1]),ut(Be[3]),ut(Be[1]),ut(Be[2]),ut(Be[3])}function Ge(te){i.push(o[te*3+0]),i.push(o[te*3+1]),i.push(o[te*3+2])}function ut(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ux(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new of[i.type]().fromJSON(i);return new oa(n,e.options)}}var Nx={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],f=t[s*3],c=t[s*3+1];return[new se(r,a),new se(o,l),new se(f,c)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],f=t[i*3],c=t[i*3+1],h=t[i*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],x=t[r*3+1],p=t[r*3+2];if(Math.abs(o-c)<Math.abs(a-f))return[new se(a,1-l),new se(f,1-h),new se(u,1-m),new se(_,1-p)];else return[new se(o,1-l),new se(c,1-h),new se(d,1-m),new se(x,1-p)]}};function Ux(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class la extends Do{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new la(e.radius,e.detail)}}class Pi extends Pt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,f=o+1,c=e/a,h=t/o,u=[],d=[],m=[],_=[];for(let x=0;x<f;x++){let p=x*h-r;for(let y=0;y<l;y++){let S=y*c-s;d.push(S,-p,0),m.push(0,0,1),_.push(y/a),_.push(1-x/o)}}for(let x=0;x<o;x++)for(let p=0;p<a;p++){let y=p+l*x,S=p+l*(x+1),v=p+1+l*(x+1),E=p+1+l*x;u.push(y,S,E),u.push(S,v,E)}this.setIndex(u),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(m,3)),this.setAttribute("uv",new Ze(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class nr extends Pt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],f=[],c=e,h=(t-e)/i,u=new P,d=new se;for(let m=0;m<=i;m++){for(let _=0;_<=n;_++){let x=s+_/n*r;u.x=c*Math.cos(x),u.y=c*Math.sin(x),o.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(u.x/t+1)/2,d.y=(u.y/t+1)/2,f.push(d.x,d.y)}c+=h}for(let m=0;m<i;m++){let _=m*(n+1);for(let x=0;x<n;x++){let p=x+_,y=p,S=p+n+1,v=p+n+2,E=p+1;a.push(y,S,E),a.push(S,v,E)}}this.setIndex(a),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Pr extends Pt{constructor(e=new tr([new se(0,0.5),new se(-0.5,-0.5),new se(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let f=0;f<e.length;f++)l(e[f]),this.addGroup(a,o,f),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new Ze(i,3)),this.setAttribute("normal",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2));function l(f){let c=i.length/3,h=f.extractPoints(t),{shape:u,holes:d}=h;if(fi.isClockWise(u)===!1)u=u.reverse();for(let _=0,x=d.length;_<x;_++){let p=d[_];if(fi.isClockWise(p)===!0)d[_]=p.reverse()}let m=fi.triangulateShape(u,d);for(let _=0,x=d.length;_<x;_++){let p=d[_];u=u.concat(p)}for(let _=0,x=u.length;_<x;_++){let p=u[_];i.push(p.x,p.y,0),s.push(0,0,1),r.push(p.x,p.y)}for(let _=0,x=m.length;_<x;_++){let p=m[_],y=p[0]+c,S=p[1]+c,v=p[2]+c;n.push(y,S,v),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new Pr(n,e.curveSegments)}}function Fx(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class zn extends Pt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,f=[],c=new P,h=new P,u=[],d=[],m=[],_=[];for(let x=0;x<=n;x++){let p=[],y=x/n,S=r+y*a,v=e*Math.cos(S),E=Math.sqrt(e*e-v*v),T=0;if(x===0&&r===0)T=0.5/t;else if(x===n&&o===Math.PI)T=-0.5/t;for(let g=0;g<=t;g++){let b=g/t,C=i+b*s;c.x=-E*Math.cos(C),c.y=v,c.z=E*Math.sin(C),d.push(c.x,c.y,c.z),h.copy(c).normalize(),m.push(h.x,h.y,h.z),_.push(b+T,1-y),p.push(l++)}f.push(p)}for(let x=0;x<n;x++)for(let p=0;p<t;p++){let y=f[x][p+1],S=f[x][p],v=f[x+1][p],E=f[x+1][p+1];if(x!==0||r>0)u.push(y,S,E);if(x!==n-1||o<Math.PI)u.push(S,v,E)}this.setIndex(u),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(m,3)),this.setAttribute("uv",new Ze(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fa extends Pt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],f=[],c=[],h=new P,u=new P,d=new P;for(let m=0;m<=n;m++){let _=r+m/n*a;for(let x=0;x<=i;x++){let p=x/i*s;u.x=(e+t*Math.cos(_))*Math.cos(p),u.y=(e+t*Math.cos(_))*Math.sin(p),u.z=t*Math.sin(_),l.push(u.x,u.y,u.z),h.x=e*Math.cos(p),h.y=e*Math.sin(p),d.subVectors(u,h).normalize(),f.push(d.x,d.y,d.z),c.push(x/i),c.push(m/n)}}for(let m=1;m<=n;m++)for(let _=1;_<=i;_++){let x=(i+1)*m+_-1,p=(i+1)*(m-1)+_-1,y=(i+1)*(m-1)+_,S=(i+1)*m+_;o.push(x,p,S),o.push(p,y,S)}this.setIndex(o),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Bo extends ji{constructor(e){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Fe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function Lr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(pd(s))if(s.isRenderTargetTexture)Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function pn(e){let t={};for(let n=0;n<e.length;n++){let i=Lr(e[n]);for(let s in i)t[s]=i[s]}return t}function pd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ox(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Au(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return lt.workingColorSpace}var Rh={clone:Lr,merge:pn},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends ji{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new At().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Cu extends Li{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Nt extends ji{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ru extends ji{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pu extends ji{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ss(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function lo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ir{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Lu extends Ir{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,f=this._offsetPrev,c=this._offsetNext,h=this._weightPrev,u=this._weightNext,d=(n-t)/(i-t),m=d*d,_=m*d,x=-h*_+2*h*m-h*d,p=(1+h)*_+(-1.5-2*h)*m+(-0.5+h)*d+1,y=(-1-u)*_+(1.5+u)*m+0.5*d,S=u*_-u*m;for(let v=0;v!==a;++v)s[v]=x*r[f+v]+p*r[l+v]+y*r[o+v]+S*r[c+v];return s}}class Iu extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,f=(n-t)/(i-t),c=1-f;for(let h=0;h!==a;++h)s[h]=r[l+h]*c+r[o+h]*f;return s}}class Du extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Nu extends Ir{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,f=this.inTangents,c=this.outTangents;if(!f||!c){let d=(n-t)/(i-t),m=1-d;for(let _=0;_!==a;++_)s[_]=r[l+_]*m+r[o+_]*d;return s}let h=a*2,u=e-1;for(let d=0;d!==a;++d){let m=r[l+d],_=r[o+d],x=u*h+d*2,p=c[x],y=c[x+1],S=e*h+d*2,v=f[S],E=f[S+1],T=Hx(n,t,p,v,i);s[d]=Ph(T,m,y,E,_)}return s}}function Ph(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function zx(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Hx(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Ph(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=zx(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Hn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(lo(e.settings))n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nu(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(lo(this.settings))md(this.settings.inTangents,e),md(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(lo(this.settings))xd(this.settings.inTangents,e),xd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)We("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)We("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){We("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){We("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Cm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){We("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(!i){let c=a*n,h=c-n,u=c+n;for(let d=0;d!==n;++d){let m=t[c+d];if(m!==t[h+d]||m!==t[u+d]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let c=a*n,h=r*n;for(let u=0;u!==n;++u)t[h+u]=t[c+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,lo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function md(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function xd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=2301;class Dr extends Hn{constructor(e,t,n){super(e,t,n)}}Dr.prototype.ValueTypeName="bool";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=2300;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class Uu extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}Uu.prototype.ValueTypeName="color";class Fu extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}Fu.prototype.ValueTypeName="number";class Ou extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let f=l+a;l!==f;l+=4)vn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ko extends Hn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}}ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;class Nr extends Hn{constructor(e,t,n){super(e,t,n)}}Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=2300;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Bu extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}Bu.prototype.ValueTypeName="vector";class ku{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(f,r,a)}s=!0},this.itemEnd=function(f){if(r++,i.onProgress!==void 0)i.onProgress(f,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(f){if(i.onError!==void 0)i.onError(f)},this.resolveURL=function(f){if(f=f.normalize("NFC"),o)return o(f);return f},this.setURLModifier=function(f){return o=f,this},this.addHandler=function(f,c){return l.push(f,c),this},this.removeHandler=function(f){let c=l.indexOf(f);if(c!==-1)l.splice(c,2);return this},this.getHandler=function(f){for(let c=0,h=l.length;c<h;c+=2){let u=l[c],d=l[c+1];if(u.global)u.lastIndex=0;if(u.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Lh=new ku;class zu{constructor(e){if(this.manager=e!==void 0?e:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}zu.DEFAULT_MATERIAL_NAME="__DEFAULT";class zo extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ho extends zo{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var af=new ft,gd=new P,_d=new P;class Hu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(af,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var fo=new P,uo=new vn,oi=new P;class Go extends cn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(fo,uo,oi),oi.x===1&&oi.y===1&&oi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(fo,uo,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(fo,uo,oi),oi.x===1&&oi.y===1&&oi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(fo,uo,oi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Zi=new P,yd=new se,vd=new se;class yn extends Go{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ks*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(ks*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,yd,vd),t.subVectors(vd,yd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ks*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Wo extends Go{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=f*this.view.offsetY,o=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Ih extends Hu{constructor(){super(new Wo(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Vo extends zo{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var as=-90,os=1;class ua extends cn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yn(as,os,e,t);i.layers=this.layers,this.add(i);let s=new yn(as,os,e,t);s.layers=this.layers,this.add(s);let r=new yn(as,os,e,t);r.layers=this.layers,this.add(r);let a=new yn(as,os,e,t);a.layers=this.layers,this.add(a);let o=new yn(as,os,e,t);o.layers=this.layers,this.add(o);let l=new yn(as,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,f]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,f),e.setRenderTarget(c,h,u),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class Gu extends yn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Wu="\\[\\]\\.:\\/",Gx=new RegExp("["+Wu+"]","g"),Vu="[^"+Wu+"]",Wx="[^"+Wu.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Xx=/(WCOD+)?/.source.replace("WCOD",Wx),qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Zx=new RegExp("^"+Vx+Xx+qx+Yx+"$"),Jx=["material","materials","bones","map"],co=["__proto__","constructor","prototype"];class Dh{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new yt(e,t,n);else return new yt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(e){let t=Zx.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Jx.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=yt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(co.includes(n)||co.includes(t.objectIndex)||co.includes(i)||co.includes(s)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;We("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=Dh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);var Sd=new ft;class Xo{constructor(e,t,n=0,i=1/0){this.ray=new gs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(e,t=!0,n=[]){return uf(e,this,n,t),n.sort(Md),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)uf(e[i],this,n,t);return n.sort(Md),n}}function Md(e,t){return e.distance-t.distance}function uf(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)uf(r[a],t,n,!0)}}class Ur{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Nh{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class qo extends di{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Xu(e,t,n,i){let s=$x(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function $x(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Xe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function np(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function ng(e){let t=new WeakMap;function n(l,f){let{array:c,usage:h}=l,u=c.byteLength,d=e.createBuffer();e.bindBuffer(f,d),e.bufferData(f,c,h),l.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=e.HALF_FLOAT;else if(c instanceof Uint16Array)m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,f,c){let{array:h,updateRanges:u}=f;if(e.bindBuffer(c,l),u.length===0)e.bufferSubData(c,0,h);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let _=u[d],x=u[m];if(x.start<=_.start+_.count+1)_.count=Math.max(_.count,x.start+x.count-_.start);else++d,u[d]=x}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let x=u[m];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l,f){return l.start-f.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let f=t.get(l);if(f)e.deleteBuffer(f.buffer),t.delete(l)}function o(l,f){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=t.get(l);if(!h||h.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,n(l,f));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,f),c.version=l.version}}return{get:r,remove:a,update:o}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Zg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,e0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,t0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,H0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`;var e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,u_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
void main() {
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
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
}`,m_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,S_=`#define MATCAP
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
}`,M_=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,w_=`#define PHONG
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
}`,E_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,A_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,C_=`#define TOON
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
}`,R_=`#define TOON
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
}`,P_=`uniform float size;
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
}`,L_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,D_=`uniform vec3 color;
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
}`,N_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:ig,alphahash_pars_fragment:rg,alphamap_fragment:sg,alphamap_pars_fragment:ag,alphatest_fragment:og,alphatest_pars_fragment:lg,aomap_fragment:fg,aomap_pars_fragment:ug,batching_pars_vertex:cg,batching_vertex:dg,begin_vertex:hg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:xg,bumpmap_pars_fragment:gg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:vg,clipping_planes_vertex:Sg,color_fragment:Mg,color_pars_fragment:bg,color_pars_vertex:wg,color_vertex:Eg,common:Tg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Cg,displacementmap_vertex:Rg,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Ig,colorspace_pars_fragment:Dg,envmap_fragment:Ng,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Fg,envmap_pars_vertex:Og,envmap_physical_pars_fragment:Zg,envmap_vertex:Bg,fog_vertex:kg,fog_pars_vertex:zg,fog_fragment:Hg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:qg,lights_pars_begin:Yg,lights_toon_fragment:Jg,lights_toon_pars_fragment:$g,lights_phong_fragment:Kg,lights_phong_pars_fragment:jg,lights_physical_fragment:Qg,lights_physical_pars_fragment:e0,lights_fragment_begin:t0,lights_fragment_maps:n0,lights_fragment_end:i0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:l0,map_fragment:f0,map_pars_fragment:u0,map_particle_fragment:c0,map_particle_pars_fragment:d0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:x0,morphnormal_vertex:g0,morphtarget_pars_vertex:_0,morphtarget_vertex:y0,normal_fragment_begin:v0,normal_fragment_maps:S0,normal_pars_fragment:M0,normal_pars_vertex:b0,normal_vertex:w0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:R0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:I0,project_vertex:D0,dithering_fragment:N0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:k0,shadowmap_vertex:z0,shadowmask_pars_fragment:H0,skinbase_vertex:G0,skinning_pars_vertex:W0,skinning_vertex:V0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:$0,transmission_pars_fragment:K0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:e_,worldpos_vertex:t_,background_vert:n_,background_frag:i_,backgroundCube_vert:r_,backgroundCube_frag:s_,cube_vert:a_,cube_frag:o_,depth_vert:l_,depth_frag:f_,distance_vert:u_,distance_frag:c_,equirect_vert:d_,equirect_frag:h_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:x_,meshbasic_frag:g_,meshlambert_vert:__,meshlambert_frag:y_,meshmatcap_vert:v_,meshmatcap_frag:S_,meshnormal_vert:M_,meshnormal_frag:b_,meshphong_vert:w_,meshphong_frag:E_,meshphysical_vert:T_,meshphysical_frag:A_,meshtoon_vert:C_,meshtoon_frag:R_,points_vert:P_,points_frag:L_,shadow_vert:I_,shadow_frag:D_,sprite_vert:N_,sprite_frag:U_};class Ko extends Bn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ro(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vt(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Mr});s.uniforms.tEquirect.value=t;let r=new it(i,s),a=t.minFilter;if(t.minFilter===ms)t.minFilter=Fn;return new ua(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Ju{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ua(1,10,null),this._boxMesh=new it(new vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===br||e.mapping===$i){if(this._cubemapMaterial===null)this._cubemapMaterial=Fh(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Uh(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Fh(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Uh(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Jo(e,t,n){return new Ko(e,{minFilter:ms,generateMipmaps:t,type:ci,colorSpace:ou,depthBuffer:n})}function ys(e,t,n){return new Li({name:e,uniforms:t,vertexShader:et.cube_vert,fragmentShader:n,side:dn,blending:Mr,depthTest:!1,depthWrite:!1})}function Uh(e){return ys(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fh(e){return ys(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var F_=256,Oh=256,O_=512;class ip{constructor(e){this._cubeMapGenerator=new Ju(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Qs(6/s),16),F_),a=Math.min(2*r,Oh),o=2/a,l=2/r,f=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Jo(r,!1,!1),n.texture.minFilter=Fn;let c=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=B_();let h=this._blurMaterial.uniforms;return h.envMap.value=c.texture,h.falloff.value=-0.5/(f*f),h.level.value=Math.log2(c.width/a),h.sourceSize.value=a,h.radius.value=r>16?Math.ceil(4*f/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===br||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Qs(i),Oh),O_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Jo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function B_(){return ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new se(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},pi={basic:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:pn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:pn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:pn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:pn([ve.points,ve.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:pn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:pn([ve.common,ve.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:pn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:pn([ve.sprite,ve.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:pn([ve.common,ve.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:pn([ve.lights,ve.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};pi.physical={uniforms:pn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Yo={r:0,b:0,g:0},k_=new ft,rp=new Je;rp.set(-1,0,0,0,1,0,0,0,1);function z_(e,t,n,i,s,r){let a=new Fe(0),o=s===!0?0:1,l,f,c=null,h=0,u=null,d=new WeakMap,m=null;function _(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let g=T.mapping;if((g===br||g===$i||g===$s||g===Ks)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=x(E);else T=t.get(T)}return T}function x(E){let T=E.background,g=d.get(E);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(E,g);let b=E.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==b){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(m===null)m=new ip(e);if(g.renderTarget=m.fromTexture(T,b,g.renderTarget),g.texture!==T){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);T.addEventListener("dispose",g.onTextureDispose),g.texture=T}g.version=T.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function p(E){let T=!1,g=_(E);if(g===null)S(a,o);else if(g&&g.isColor)S(g,1),T=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function y(E,T){let g=_(T);if(g&&g.isCubeTexture){if(f===void 0)f=new it(new vt(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Lr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,C,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f);if(f.material.uniforms.envMap.value=g,f.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)f.material.uniforms.backgroundRotation.value.premultiply(rp);if(f.material.toneMapped=lt.getTransfer(g.colorSpace)!==wt,c!==g||h!==g.version||u!==e.toneMapping)f.material.needsUpdate=!0,c=g,h=g.version,u=e.toneMapping;f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new it(new Pi(2,2),new Li({name:"BackgroundMaterial",uniforms:Lr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=lt.getTransfer(g.colorSpace)!==wt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),c!==g||h!==g.version||u!==e.toneMapping)l.material.needsUpdate=!0,c=g,h=g.version,u=e.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function S(E,T){E.getRGB(Yo,Au(e)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,T,r)}function v(){if(f!==void 0)f.geometry.dispose(),f.material.dispose(),f=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(d=new WeakMap,m!==null)m.dispose(),m=null}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:p,addToRenderList:y,dispose:v}}function H_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,O,U,F,W){let Z=!1,B=h(L,F,U,O);if(r!==B)r=B,f(r.object);if(Z=d(L,F,U,W),Z)m(L,F,U,W);if(W!==null)t.update(W,e.ELEMENT_ARRAY_BUFFER);if(Z||a){if(a=!1,v(L,O,U,F),W!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer)}}function l(){return e.createVertexArray()}function f(L){return e.bindVertexArray(L)}function c(L){return e.deleteVertexArray(L)}function h(L,O,U,F){let W=F.wireframe===!0,Z=i[O.id];if(Z===void 0)Z={},i[O.id]=Z;let B=L.isInstancedMesh===!0?L.id:0,ee=Z[B];if(ee===void 0)ee={},Z[B]=ee;let X=ee[U.id];if(X===void 0)X={},ee[U.id]=X;let K=X[W];if(K===void 0)K=u(l()),X[W]=K;return K}function u(L){let O=[],U=[],F=[];for(let W=0;W<n;W++)O[W]=0,U[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:F,object:L,attributes:{},index:null}}function d(L,O,U,F){let W=r.attributes,Z=O.attributes,B=0,ee=U.getAttributes();for(let X in ee)if(ee[X].location>=0){let Te=W[X],ge=Z[X];if(ge===void 0){if(X==="instanceMatrix"&&L.instanceMatrix)ge=L.instanceMatrix;if(X==="instanceColor"&&L.instanceColor)ge=L.instanceColor}if(Te===void 0)return!0;if(Te.attribute!==ge)return!0;if(ge&&Te.data!==ge.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==F)return!0;return!1}function m(L,O,U,F){let W={},Z=O.attributes,B=0,ee=U.getAttributes();for(let X in ee)if(ee[X].location>=0){let Te=Z[X];if(Te===void 0){if(X==="instanceMatrix"&&L.instanceMatrix)Te=L.instanceMatrix;if(X==="instanceColor"&&L.instanceColor)Te=L.instanceColor}let ge={};if(ge.attribute=Te,Te&&Te.data)ge.data=Te.data;W[X]=ge,B++}r.attributes=W,r.attributesNum=B,r.index=F}function _(){let L=r.newAttributes;for(let O=0,U=L.length;O<U;O++)L[O]=0}function x(L){p(L,0)}function p(L,O){let U=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;if(U[L]=1,F[L]===0)e.enableVertexAttribArray(L),F[L]=1;if(W[L]!==O)e.vertexAttribDivisor(L,O),W[L]=O}function y(){let L=r.newAttributes,O=r.enabledAttributes;for(let U=0,F=O.length;U<F;U++)if(O[U]!==L[U])e.disableVertexAttribArray(U),O[U]=0}function S(L,O,U,F,W,Z,B){if(B===!0)e.vertexAttribIPointer(L,O,U,W,Z);else e.vertexAttribPointer(L,O,U,F,W,Z)}function v(L,O,U,F){_();let W=F.attributes,Z=U.getAttributes(),B=O.defaultAttributeValues;for(let ee in Z){let X=Z[ee];if(X.location>=0){let K=W[ee];if(K===void 0){if(ee==="instanceMatrix"&&L.instanceMatrix)K=L.instanceMatrix;if(ee==="instanceColor"&&L.instanceColor)K=L.instanceColor}if(K!==void 0){let Te=K.normalized,ge=K.itemSize,j=t.get(K);if(j===void 0)continue;let{buffer:ae,type:Re,bytesPerElement:Oe}=j,Ue=Re===e.INT||Re===e.UNSIGNED_INT||K.gpuType===wf;if(K.isInterleavedBufferAttribute){let be=K.data,ct=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Qe=K.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ge=0;Ge<X.locationSize;Ge++)p(X.location+Ge,be.meshPerAttribute);if(L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=be.meshPerAttribute*be.count}else for(let Ge=0;Ge<X.locationSize;Ge++)x(X.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Ge=0;Ge<X.locationSize;Ge++)S(X.location+Ge,ge/X.locationSize,Re,Te,ct*Oe,(Qe+ge/X.locationSize*Ge)*Oe,Ue)}else{if(K.isInstancedBufferAttribute){for(let be=0;be<X.locationSize;be++)p(X.location+be,K.meshPerAttribute);if(L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=K.meshPerAttribute*K.count}else for(let be=0;be<X.locationSize;be++)x(X.location+be);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let be=0;be<X.locationSize;be++)S(X.location+be,ge/X.locationSize,Re,Te,ge*Oe,ge/X.locationSize*be*Oe,Ue)}}else if(B!==void 0){let Te=B[ee];if(Te!==void 0)switch(Te.length){case 2:e.vertexAttrib2fv(X.location,Te);break;case 3:e.vertexAttrib3fv(X.location,Te);break;case 4:e.vertexAttrib4fv(X.location,Te);break;default:e.vertexAttrib1fv(X.location,Te)}}}}y()}function E(){C();for(let L in i){let O=i[L];for(let U in O){let F=O[U];for(let W in F){let Z=F[W];for(let B in Z)c(Z[B].object),delete Z[B];delete F[W]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let U in O){let F=O[U];for(let W in F){let Z=F[W];for(let B in Z)c(Z[B].object),delete Z[B];delete F[W]}}delete i[L.id]}function g(L){for(let O in i){let U=i[O];for(let F in U){let W=U[F];if(W[L.id]===void 0)continue;let Z=W[L.id];for(let B in Z)c(Z[B].object),delete Z[B];delete W[L.id]}}}function b(L){for(let O in i){let U=i[O],F=L.isInstancedMesh===!0?L.id:0,W=U[F];if(W===void 0)continue;for(let Z in W){let B=W[Z];for(let ee in B)c(B[ee].object),delete B[ee];delete W[Z]}if(delete U[F],Object.keys(U).length===0)delete i[O]}}function C(){if(N(),a=!0,r===s)return;r=s,f(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function G_(e,t,n){let i;function s(l){i=l}function r(l,f){e.drawArrays(i,l,f),n.update(f,i,1)}function a(l,f,c){if(c===0)return;e.drawArraysInstanced(i,l,f,c),n.update(f,i,c)}function o(l,f,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,c);let u=0;for(let d=0;d<c;d++)u+=f[d];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==Ai&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let b=g===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==$n&&g!==On&&!b&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let f=n.precision!==void 0?n.precision:"highp",c=l(f);if(c!==f)Xe("WebGLRenderer:",f,"not supported, using",c,"instead."),f=c;let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),x=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:T}}function V_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new _n,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){n=c(h,u,0)},this.setState=function(h,u,d){let{clippingPlanes:m,clipIntersection:_,clipShadows:x}=h,p=e.get(h);if(!s||m===null||m.length===0||r&&!x)if(r)c(null);else f();else{let y=r?0:i,S=y*4,v=p.clippingState||null;l.value=v,v=c(m,u,S,d);for(let E=0;E!==S;++E)v[E]=n[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function f(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function c(h,u,d,m){let _=h!==null?h.length:0,x=null;if(_!==0){if(x=l.value,m!==!0||x===null){let p=d+_*4,y=u.matrixWorldInverse;if(o.getNormalMatrix(y),x===null||x.length<p)x=new Float32Array(p);for(let S=0,v=d;S!==_;++S,v+=4)a.copy(h[S]).applyMatrix4(y,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var Bh=256,X_=3,q_=20,sp=256,ap=16,Y_=3,Z_=new P,J_=new Fe;class $o{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ju(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Z_}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),f=this._getSourceTarget(!0);if(t>0)f.texture.mipmapsAutoUpdate=!1;let{autoClear:c,autoClearColor:h,autoClearDepth:u,autoClearStencil:d}=o,m=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,m===null)e.background=o.getClearColor(J_);let _=new ua(n,i,f);if(_.position.copy(a),_.update(o,e),o.autoClear=c,o.autoClearColor=h,o.autoClearDepth=u,o.autoClearStencil=d,e.background=m,t>0)f.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bh,Qs(e))}_fromTexture(e,t){if(e.mapping===br||e.mapping===$i)this._setSize(e.image.length===0?Bh:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jo(e,!1,!1),n=Math.log2(e)-X_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Jo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=$_(),this._integrationMaterial=K_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ap);for(let r=0;r<=n;r++){let a=$o.lodToRoughness(r,n);if(r>n-Y_)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(sp*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=j_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function $_(){return ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function K_(){return ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function j_(){return ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Q_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){if(u===null||u===void 0)return null;if(d)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$s||d===Ks)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Ko(m.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",f),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===$s||d===Ks,_=d===br||d===$i;if(m||_){let x=n.get(u),p=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p){if(i===null)i=new $o(e);return x=m?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,n.set(u,x),x.texture}else if(x!==void 0)return x.texture;else{let y=u.image;if(m&&y&&y.height>0||_&&y&&l(y)){if(i===null)i=new $o(e);return x=m?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,n.set(u,x),u.addEventListener("dispose",c),x.texture}else return null}}}return u}function o(u,d){if(d===$s)u.mapping=br;else if(d===Ks)u.mapping=$i;return u}function l(u){let d=0,m=6;for(let _=0;_<m;_++)if(u[_]!==void 0)d++;return d===m}function f(u){let d=u.target;d.removeEventListener("dispose",f);let m=t.get(d);if(m!==void 0)t.delete(d),m.dispose()}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=n.get(d);if(m!==void 0)n.delete(d),m.dispose()}function h(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function ey(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)li("WebGLRenderer: "+i+" extension not supported.");return s}}}function ty(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((m)=>delete s[m]);function o(m){l(m.target)}function l(m){if(m.index!==null)t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);if(_)t.remove(_),r.delete(m);if(i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;n.memory.geometries--}function f(m,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function c(m){let _=m.attributes;for(let x in _)t.update(_[x],e.ARRAY_BUFFER)}function h(m){let _=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let y=_!==null?_.count:x.count-1,v=new(x.count>=65535?sa:ra)(Math.ceil(y/3)*6,1),E=v.array;if(_!==null){let g=_.array;p=_.version;for(let b=0,C=0;b<y;b+=3){let N=g[b+0],L=g[b+1],O=g[b+2];E[C++]=N,E[C++]=L,E[C++]=L,E[C++]=O,E[C++]=O,E[C++]=N}}else{p=x.version;for(let g=0,b=0;g<y;g+=3){let C=g+0,N=g+1,L=g+2;E[b++]=C,E[b++]=N,E[b++]=N,E[b++]=L,E[b++]=L,E[b++]=C}}v.version=p;let T=r.get(m);if(T)t.remove(T);r.set(m,v)}function u(m){let _=r.get(m);if(_){let x=m.index;if(x!==null){if(_.version<x.version)h(m)}}else h(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();if(_!==void 0)l(_)}}return{get:f,update:c,getWireframeAttribute:u,dispose:d}}function ny(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){e.drawElements(i,u,r,h*a),n.update(u,i,1)}function f(h,u,d){if(d===0)return;e.drawElementsInstanced(i,u,r,h*a,d),n.update(u,i,d)}function c(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=c}function iy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ry(e,t,n){let i=new WeakMap,s=new At;function r(a,o,l){let f=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==h){let C=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",C)};if(u!==void 0)u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;if(d===!0)S=1;if(m===!0)S=2;if(_===!0)S=3;let v=o.attributes.position.count*S,E=1;if(v>t.maxTextureSize)E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize;let T=new Float32Array(v*E*4*h),g=new Eo(T,v,E,h);g.type=On,g.needsUpdate=!0;let b=S*4;for(let N=0;N<h;N++){let L=x[N],O=p[N],U=y[N],F=v*E*4*N;for(let W=0;W<L.count;W++){let Z=W*b;if(d===!0)s.fromBufferAttribute(L,W),T[F+Z+0]=s.x,T[F+Z+1]=s.y,T[F+Z+2]=s.z,T[F+Z+3]=0;if(m===!0)s.fromBufferAttribute(O,W),T[F+Z+4]=s.x,T[F+Z+5]=s.y,T[F+Z+6]=s.z,T[F+Z+7]=0;if(_===!0)s.fromBufferAttribute(U,W),T[F+Z+8]=s.x,T[F+Z+9]=s.y,T[F+Z+10]=s.z,T[F+Z+11]=U.itemSize===4?s.w:1}}u={count:h,texture:g,size:new se(v,E)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let d=0;for(let _=0;_<f.length;_++)d+=f[_];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",f)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function sy(e,t,n,i,s){let r=new WeakMap;function a(f){let c=s.render.frame,h=f.geometry,u=t.get(f,h);if(r.get(u)!==c)t.update(u),r.set(u,c);if(f.isInstancedMesh){if(f.hasEventListener("dispose",l)===!1)f.addEventListener("dispose",l);if(r.get(f)!==c){if(n.update(f.instanceMatrix,e.ARRAY_BUFFER),f.instanceColor!==null)n.update(f.instanceColor,e.ARRAY_BUFFER);r.set(f,c)}}if(f.isSkinnedMesh){let d=f.skeleton;if(r.get(d)!==c)d.update(),r.set(d,c)}return u}function o(){r=new WeakMap}function l(f){let c=f.target;if(c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:a,dispose:o}}var ay={[xf]:"LINEAR_TONE_MAPPING",[gf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[yf]:"ACES_FILMIC_TONE_MAPPING",[Sf]:"AGX_TONE_MAPPING",[Mf]:"NEUTRAL_TONE_MAPPING",[vf]:"CUSTOM_TONE_MAPPING"};function oy(e,t,n,i,s,r){let a=new Bn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,f=null,c=new Pt;c.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let h=new Cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new it(c,h),d=new Wo(-1,1,1,-1,0,1),m=null,_=null,x=!1,p,y=null,S=[],v=!1,E=performance.now();this.setSize=function(T,g){if(a.setSize(T,g),o!==null)o.setSize(T,g);if(l!==null)l.setSize(T,g);for(let b=0;b<S.length;b++){let C=S[b];if(C.setSize)C.setSize(T,g)}},this.setEffects=function(T){S=T,v=S.length>0&&S[0].isRenderPass===!0;let{width:g,height:b}=a;if(S.length>0&&o===null)o=new Bn(g,b,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(g,b,{type:ci,depthBuffer:!1,stencilBuffer:!1});let C=s===!0&&S.some((N)=>N.needsDepthTexture===!0);if(C!==(a.depthTexture!==null)){if(C===!0&&f===null){if(f=new er(g,b),r===!0)f.format=Ci,f.type=wr}a.dispose(),a.depthTexture=C?f:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C}for(let N=0;N<S.length;N++){let L=S[N];if(L.setSize)L.setSize(g,b);if(C&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(f)}},this.begin=function(T,g){if(x)return!1;if(T.toneMapping===ui&&S.length===0)return!1;if(y=g,g!==null){let{width:b,height:C}=g;if(a.width!==b||a.height!==C)this.setSize(b,C)}if(v===!1)T.setRenderTarget(a);return p=T.toneMapping,T.toneMapping=ui,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=p,x=!0;let g=performance.now(),b=(g-E)/1000;E=g;let C=a,N=o;for(let L=0;L<S.length;L++){let O=S[L];if(O.enabled===!1)continue;if(O.render(T,N,C,b),O.needsSwap!==!1)C=N,N=N===o?l:o}if(m!==T.outputColorSpace||_!==T.toneMapping){if(m=T.outputColorSpace,_=T.toneMapping,h.defines={},lt.getTransfer(m)===wt)h.defines.SRGB_TRANSFER="";let L=ay[_];if(L)h.defines[L]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(y),T.render(u,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(f!==null)f.dispose();c.dispose(),h.dispose()}}var op=new tn,lp=new er(1,1),fp=new Lo(1),up=new Eo,cp=new yu,dp=new Ro,kh=[],zh=[],Hh=new Float32Array(16),Gh=new Float32Array(9),Wh=new Float32Array(4);function vs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=kh[s];if(r===void 0)r=new Float32Array(s),kh[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Yt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Zt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function jo(e,t){let n=zh[t];if(n===void 0)n=new Int32Array(t),zh[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function ly(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function fy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Yt(n,t))return;e.uniform2fv(this.addr,t),Zt(n,t)}}function uy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Yt(n,t))return;e.uniform3fv(this.addr,t),Zt(n,t)}}function cy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Yt(n,t))return;e.uniform4fv(this.addr,t),Zt(n,t)}}function dy(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Yt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Zt(n,t)}else{if(Yt(n,i))return;Wh.set(i),e.uniformMatrix2fv(this.addr,!1,Wh),Zt(n,i)}}function hy(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Yt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Zt(n,t)}else{if(Yt(n,i))return;Gh.set(i),e.uniformMatrix3fv(this.addr,!1,Gh),Zt(n,i)}}function py(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Yt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Zt(n,t)}else{if(Yt(n,i))return;Hh.set(i),e.uniformMatrix4fv(this.addr,!1,Hh),Zt(n,i)}}function my(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function xy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Yt(n,t))return;e.uniform2iv(this.addr,t),Zt(n,t)}}function gy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Yt(n,t))return;e.uniform3iv(this.addr,t),Zt(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Yt(n,t))return;e.uniform4iv(this.addr,t),Zt(n,t)}}function yy(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function vy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Yt(n,t))return;e.uniform2uiv(this.addr,t),Zt(n,t)}}function Sy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Yt(n,t))return;e.uniform3uiv(this.addr,t),Zt(n,t)}}function My(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Yt(n,t))return;e.uniform4uiv(this.addr,t),Zt(n,t)}}function Qo(e){if(e.version===0)e.compareFunction=cu,e.needsUpdate=!0;return e}function by(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Qo(lp);else r=op;n.setTexture2D(t||r,s)}function wy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||cp,s)}function Ey(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Qo(fp);else r=dp;n.setTextureCube(t||r,s)}function Ty(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||up,s)}function Ay(e){switch(e){case 5126:return ly;case 35664:return fy;case 35665:return uy;case 35666:return cy;case 35674:return dy;case 35675:return hy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return xy;case 35668:case 35672:return gy;case 35669:case 35673:return _y;case 5125:return yy;case 36294:return vy;case 36295:return Sy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ty}}function Cy(e,t){e.uniform1fv(this.addr,t)}function Ry(e,t){let n=vs(t,this.size,2);e.uniform2fv(this.addr,n)}function Py(e,t){let n=vs(t,this.size,3);e.uniform3fv(this.addr,n)}function Ly(e,t){let n=vs(t,this.size,4);e.uniform4fv(this.addr,n)}function Iy(e,t){let n=vs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Dy(e,t){let n=vs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ny(e,t){let n=vs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Uy(e,t){e.uniform1iv(this.addr,t)}function Fy(e,t){e.uniform2iv(this.addr,t)}function Oy(e,t){e.uniform3iv(this.addr,t)}function By(e,t){e.uniform4iv(this.addr,t)}function ky(e,t){e.uniform1uiv(this.addr,t)}function zy(e,t){e.uniform2uiv(this.addr,t)}function Hy(e,t){e.uniform3uiv(this.addr,t)}function Gy(e,t){e.uniform4uiv(this.addr,t)}function Wy(e,t,n){let i=this.cache,s=t.length,r=jo(n,s);if(!Yt(i,r))e.uniform1iv(this.addr,r),Zt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Qo(lp);else a=op;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Vy(e,t,n){let i=this.cache,s=t.length,r=jo(n,s);if(!Yt(i,r))e.uniform1iv(this.addr,r),Zt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||cp,r[a])}function Xy(e,t,n){let i=this.cache,s=t.length,r=jo(n,s);if(!Yt(i,r))e.uniform1iv(this.addr,r),Zt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Qo(fp);else a=dp;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function qy(e,t,n){let i=this.cache,s=t.length,r=jo(n,s);if(!Yt(i,r))e.uniform1iv(this.addr,r),Zt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||up,r[a])}function Yy(e){switch(e){case 5126:return Cy;case 35664:return Ry;case 35665:return Py;case 35666:return Ly;case 35674:return Iy;case 35675:return Dy;case 35676:return Ny;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return By;case 5125:return ky;case 36294:return zy;case 36295:return Hy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}class hp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ay(t.type)}}class pp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yy(t.type)}}class mp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var qu=/(\w+)(\])?(\[|\.)?/g;function Vh(e,t){e.seq.push(t),e.map[t.id]=t}function Zy(e,t,n){let i=e.name,s=i.length;qu.lastIndex=0;while(!0){let r=qu.exec(i),a=qu.lastIndex,o=r[1],l=r[2]==="]",f=r[3];if(l)o=o|0;if(f===void 0||f==="["&&a+2===s){Vh(n,f===void 0?new hp(o,e,t):new pp(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new mp(o),Vh(n,h);n=h}}}class ha{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Zy(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Xh(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Jy=37297,$y=0;function Ky(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var qh=new Je;function jy(e){lt._getMatrix(qh,lt.workingColorSpace,e);let t=`mat3( ${qh.elements.map((n)=>n.toFixed(4))} )`;switch(lt.getTransfer(e)){case lu:return[t,"LinearTransferOETF"];case wt:return[t,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Yh(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Ky(e.getShaderSource(t),o)}else return r}function Qy(e,t){let n=jy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ev={[xf]:"Linear",[gf]:"Reinhard",[_f]:"Cineon",[yf]:"ACESFilmic",[Sf]:"AgX",[Mf]:"Neutral",[vf]:"Custom"};function tv(e,t){let n=ev[t];if(n===void 0)return Xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Zo=new P;function nv(){lt.getLuminanceCoefficients(Zo);let e=Zo.x.toFixed(4),t=Zo.y.toFixed(4),n=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function iv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function rv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function sv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function da(e){return e!==""}function Zh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(e){return e.replace(av,ov)}function ov(e,t){let n=et[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zu(n)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(e){return e.replace(lv,fv)}function fv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var uv={[Zs]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};function cv(e){return uv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dv={[$i]:"ENVMAP_MODE_REFRACTION"};function hv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return dv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pv={[Qd]:"ENVMAP_BLENDING_MULTIPLY",[eh]:"ENVMAP_BLENDING_MIX",[th]:"ENVMAP_BLENDING_ADD"};function mv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return pv[e.combine]||"ENVMAP_BLENDING_NONE"}function xv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=cv(n),f=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=hv(n),h=mv(n),u=iv(n),d=rv(r),m=s.createProgram(),_,x,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(da).join(`
`),_.length>0)_+=`
`;if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(da).join(`
`),x.length>0)x+=`
`}else _=[Kh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),x=[Kh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ui?"#define TONE_MAPPING":"",n.toneMapping!==ui?et.tonemapping_pars_fragment:"",n.toneMapping!==ui?tv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Qy("linearToOutputTexel",n.outputColorSpace),nv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(da).join(`
`);if(a=Zu(a),a=Zh(a,n),a=Jh(a,n),o=Zu(o),o=Zh(o,n),o=Jh(o,n),a=$h(a),o=$h(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let y=p+_+a,S=p+x+o,v=Xh(s,s.VERTEX_SHADER,y),E=Xh(s,s.FRAGMENT_SHADER,S);if(s.attachShader(m,v),s.attachShader(m,E),n.index0AttributeName!==void 0)s.bindAttribLocation(m,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(m,0,"position");s.linkProgram(m);function T(N){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(E)||"",F=L.trim(),W=O.trim(),Z=U.trim(),B=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,m,v,E);else{let X=Yh(s,v,"vertex"),K=Yh(s,E,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+X+`
`+K)}else if(F!=="")Xe("WebGLProgram: Program Info Log:",F);else if(W===""||Z==="")ee=!1;if(ee)N.diagnostics={runnable:B,programLog:F,vertexShader:{log:W,prefix:_},fragmentShader:{log:Z,prefix:x}}}s.deleteShader(v),s.deleteShader(E),g=new ha(s,m),b=sv(s,m)}let g;this.getUniforms=function(){if(g===void 0)T(this);return g};let b;this.getAttributes=function(){if(b===void 0)T(this);return b};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(m,Jy);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$y++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var gv=0;class xp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new gp(e),t.set(e,n);return n}}class gp{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}}function _v(e){return e===Tr||e===Mo||e===bo}function yv(e,t,n,i,s,r){let a=new ta,o=new xp,l=new Set,f=[],c=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function m(g,b,C,N,L,O){let U=N.fog,F=L.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?N.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||W,Z),ee=u[g.type],X=i.precision;if(g.precision!==null){if(X=i.getMaxPrecision(g.precision),X!==g.precision)Xe("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead.")}let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Te=K!==void 0?K.length:0,ge=0;if(F.morphAttributes.position!==void 0)ge=1;if(F.morphAttributes.normal!==void 0)ge=2;if(F.morphAttributes.color!==void 0)ge=3;let j,ae,Re,Oe;if(ee){let ye=pi[ee];j=ye.vertexShader,ae=ye.fragmentShader}else{j=g.vertexShader,ae=g.fragmentShader;let ye=o.getVertexShaderStage(g),nt=o.getFragmentShaderStage(g);o.update(g,ye,nt),Re=ye.id,Oe=nt.id}let Ue=e.getRenderTarget(),be=e.state.buffers.depth.getReversed(),ct=L.isInstancedMesh===!0,Qe=L.isBatchedMesh===!0,Ge=!!g.map,ut=!!g.matcap,te=!!B,le=te&&B.isPMREMTexture===!0,ue=!!g.aoMap,we=!!g.lightMap,Ae=!!g.bumpMap&&g.wireframe===!1,Be=!!g.normalMap,Ne=!!g.displacementMap,rt=!!g.emissiveMap,tt=!!g.metalnessMap,pt=!!g.roughnessMap,D=g.anisotropy>0,Vt=g.clearcoat>0,$e=g.diffuseRoughness>0,Ft=g.dispersion>0,he=g.retroreflectivity>0,_t=g.iridescence>0,Ve=g.sheen>0,Ye=g.transmission>0,Xt=D&&!!g.anisotropyMap,A=Vt&&!!g.clearcoatMap,M=Vt&&!!g.clearcoatNormalMap,k=Vt&&!!g.clearcoatRoughnessMap,ie=$e&&!!g.diffuseRoughnessMap,Q=_t&&!!g.iridescenceMap,fe=_t&&!!g.iridescenceThicknessMap,pe=Ve&&!!g.sheenColorMap,V=Ve&&!!g.sheenRoughnessMap,J=!!g.specularMap,de=!!g.specularColorMap,ke=!!g.specularIntensityMap,R=Ye&&!!g.transmissionMap,q=Ye&&!!g.thicknessMap,ne=!!g.gradientMap,oe=!!g.alphaMap,_e=g.alphaTest>0,Se=!!g.alphaHash,Ce=!!g.extensions,ce=ui;if(g.toneMapped){if(Ue===null||Ue.isXRRenderTarget===!0)ce=e.toneMapping}let Ke=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,De={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:j,fragmentShader:ae,defines:g.defines,customVertexShaderID:Re,customFragmentShaderID:Oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Qe,batchingColor:Qe&&L._colorsTexture!==null,instancing:ct,instancingColor:ct&&L.instanceColor!==null,instancingMorph:ct&&L.morphTexture!==null,outputColorSpace:Ue===null?e.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ge,matcap:ut,envMap:te,envMapMode:te&&B.mapping,envMapPMREM:le,envMapMaxLod:le?Ke.length-1:null,envMapSize:le?Ke[0].width:null,aoMap:ue,lightMap:we,bumpMap:Ae,normalMap:Be,displacementMap:Ne,emissiveMap:rt,normalMapObjectSpace:Be&&g.normalMapType===ch,normalMapTangentSpace:Be&&g.normalMapType===au,packedNormalMap:Be&&g.normalMapType===au&&_v(g.normalMap.format),metalnessMap:tt,roughnessMap:pt,anisotropy:D,anisotropyMap:Xt,clearcoat:Vt,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:$e,diffuseRoughnessMap:ie,dispersion:Ft,retroreflection:he,iridescence:_t,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:Ve,sheenColorMap:pe,sheenRoughnessMap:V,specularMap:J,specularColorMap:de,specularIntensityMap:ke,transmission:Ye,transmissionMap:R,thicknessMap:q,gradientMap:ne,opaque:g.transparent===!1&&g.blending===Js&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:_e,alphaHash:Se,combine:g.combine,mapUv:Ge&&d(g.map.channel),aoMapUv:ue&&d(g.aoMap.channel),lightMapUv:we&&d(g.lightMap.channel),bumpMapUv:Ae&&d(g.bumpMap.channel),normalMapUv:Be&&d(g.normalMap.channel),displacementMapUv:Ne&&d(g.displacementMap.channel),emissiveMapUv:rt&&d(g.emissiveMap.channel),metalnessMapUv:tt&&d(g.metalnessMap.channel),roughnessMapUv:pt&&d(g.roughnessMap.channel),anisotropyMapUv:Xt&&d(g.anisotropyMap.channel),clearcoatMapUv:A&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&d(g.sheenRoughnessMap.channel),specularMapUv:J&&d(g.specularMap.channel),specularColorMapUv:de&&d(g.specularColorMap.channel),specularIntensityMapUv:ke&&d(g.specularIntensityMap.channel),transmissionMapUv:R&&d(g.transmissionMap.channel),thicknessMapUv:q&&d(g.thicknessMap.channel),alphaMapUv:oe&&d(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Be||D),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Ge||oe),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&Be===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:ge,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter((ye)=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ge&&g.map.isVideoTexture===!0&&lt.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:rt&&g.emissiveMap.isVideoTexture===!0&&lt.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ot,flipSided:g.side===dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ce&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&g.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(g){let b=[];if(g.shaderID)b.push(g.shaderID);else b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let C in g.defines)b.push(C),b.push(g.defines[C]);if(g.isRawShaderMaterial===!1)x(b,g),p(b,g);return b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);g.push(a.mask)}function y(g){let b=u[g.type],C;if(b){let N=pi[b];C=Rh.clone(N.uniforms)}else C=g.uniforms;return C}function S(g,b){let C=c.get(b);if(C!==void 0)++C.usedTimes;else C=new xv(e,b,g,s),f.push(C),c.set(b,C);return C}function v(g){if(--g.usedTimes===0){let b=f.indexOf(g);f[b]=f[f.length-1],f.pop(),c.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:f,dispose:T}}function vv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Sv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function jh(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Qh(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let d=0;if(u.isInstancedMesh)d+=2;if(u.isSkinnedMesh)d+=1;return d}function o(u,d,m,_,x,p){let y=e[t];if(y===void 0)y={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:p},e[t]=y;else y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=x,y.group=p;return t++,y}function l(u,d,m,_,x,p,y){if(y.reversedDepth===!0)x=-x;let S=o(u,d,m,_,x,p);if(m.transmission>0)i.push(S);else if(m.transparent===!0)s.push(S);else n.push(S)}function f(u,d,m,_,x,p){let y=o(u,d,m,_,x,p);if(m.transmission>0)i.unshift(y);else if(m.transparent===!0)s.unshift(y);else n.unshift(y)}function c(u,d){if(n.length>1)n.sort(u||Sv);if(i.length>1)i.sort(d||jh);if(s.length>1)s.sort(d||jh)}function h(){for(let u=t,d=e.length;u<d;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:f,finish:h,sort:c}}function Mv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Qh,e.set(i,[a]);else if(s>=r.length)a=new Qh,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new Fe};break;case"SpotLight":n={position:new P,direction:new P,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":n={color:new Fe,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function wv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Ev=0;function Tv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Av(e){let t=new bv,n=wv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new ft,a=new ft;function o(f){let c=0,h=0,u=0,d=0,m=0,_=0,x=0,p=0,y=0,S=0,v=0,E=0,T=0,g=0,b=0,C=0;f.sort(Tv);for(let L=0,O=f.length;L<O;L++){let U=f[L],{color:F,intensity:W,distance:Z}=U,B=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Tr)B=U.shadow.map.texture;else B=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)c+=F.r*W,h+=F.g*W,u+=F.b*W;else if(U.isSunLight){let ee=t.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,K=n.get(U);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=B;let Te=X.getViewportCount();for(let ge=0;ge<Te;ge++)i.sunShadowMatrix[_+ge]=X.getMatrix(ge),i.sunShadowCascade[_+ge]=X._cascadeData[ge];_+=Te,m++}i.sun[d]=ee,d++}else if(U.isDirectionalLight){let ee=t.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,K=n.get(U);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.directionalShadow[x]=K,i.directionalShadowMap[x]=B,i.directionalShadowMatrix[x]=U.shadow.matrix,E++}i.directional[x]=ee,x++}else if(U.isSpotLight){let ee=t.get(U);ee.position.setFromMatrixPosition(U.matrixWorld),ee.color.copy(F).multiplyScalar(W),ee.distance=Z,ee.coneCos=Math.cos(U.angle),ee.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ee.decay=U.decay,i.spot[y]=ee;let X=U.shadow;if(U.map){if(i.spotLightMap[b]=U.map,b++,X.updateMatrices(U),U.castShadow)C++}if(i.spotLightMatrix[y]=X.matrix,U.castShadow){let K=n.get(U);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=B,g++}y++}else if(U.isRectAreaLight){let ee=t.get(U);ee.color.copy(F).multiplyScalar(W),ee.halfWidth.set(U.width*0.5,0,0),ee.halfHeight.set(0,U.height*0.5,0),i.rectArea[S]=ee,S++}else if(U.isPointLight){let ee=t.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),ee.distance=U.distance,ee.decay=U.decay,U.castShadow){let X=U.shadow,K=n.get(U);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=U.shadow.matrix,T++}i.point[p]=ee,p++}else if(U.isHemisphereLight){let ee=t.get(U);ee.skyColor.copy(U.color).multiplyScalar(W),ee.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[v]=ee,v++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2;else i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=u;let N=i.hash;if(N.sunLength!==d||N.directionalLength!==x||N.pointLength!==p||N.spotLength!==y||N.rectAreaLength!==S||N.hemiLength!==v||N.numSunShadows!==m||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==b)i.sun.length=d,i.directional.length=x,i.spot.length=y,i.rectArea.length=S,i.point.length=p,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,N.sunLength=d,N.directionalLength=x,N.pointLength=p,N.spotLength=y,N.rectAreaLength=S,N.hemiLength=v,N.numSunShadows=m,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=b,i.version=Ev++}function l(f,c){let h=0,u=0,d=0,m=0,_=0,x=0,p=c.matrixWorldInverse;for(let y=0,S=f.length;y<S;y++){let v=f[y];if(v.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),h++}else if(v.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(v.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(v.width*0.5,0,0),E.halfHeight.set(0,v.height*0.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function ep(e){let t=new Av(e),n=[],i=[],s=[];function r(h){c.camera=h,n.length=0,i.length=0,s.length=0}function a(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function o(h){i.push(h)}function l(){t.setup(n),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function f(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o}}function Cv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new ep(e),t.set(s,[o]);else if(r>=a.length)o=new ep(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Lv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Iv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],tp=new ft,ca=new P,Yu=new P;function Dv(e,t,n){let i=new vr,s=new se,r=new se,a=new At,o=new Ru,l=new Pu,f={},c=n.maxTextureSize,h={[hs]:dn,[dn]:hs,[Ot]:Ot},u=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Rv,fragmentShader:Pv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Pt;m.setAttribute("position",new un(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new it(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let p=this.type;this.render=function(T,g,b){if(x.enabled===!1)return;if(x.autoUpdate===!1&&x.needsUpdate===!1)return;if(T.length===0)return;if(this.type===po)Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs;let C=e.getRenderTarget(),N=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;if(O.setBlending(Mr),O.buffers.depth.getReversed()===!0)O.buffers.color.setClear(0,0,0,0);else O.buffers.color.setClear(1,1,1,1);O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=p!==this.type;if(U)g.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((W)=>W.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,W=T.length;F<W;F++){let Z=T[F],B=Z.shadow;if(B===void 0){Xe("WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();if(s.multiply(ee),r.copy(B.mapSize),s.x>c||s.y>c){if(s.x>c)r.x=Math.floor(c/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x;if(s.y>c)r.y=Math.floor(c/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y}let X=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||U===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===ds){if(Z.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Bn(s.x,s.y,{format:Tr,type:ci,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),B.map.texture.name=Z.name+".shadowMap",B.map.depthTexture=new er(s.x,s.y,On),B.map.depthTexture.name=Z.name+".shadowMapDepth",B.map.depthTexture.format=Er,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=En,B.map.depthTexture.magFilter=En}else{if(Z.isPointLight)B.map=new Ko(s.x),B.map.depthTexture=new Lo(s.x,Ki);else B.map=new Bn(s.x,s.y),B.map.depthTexture=new er(s.x,s.y,Ki);if(B.map.depthTexture.name=Z.name+".shadowMap",B.map.depthTexture.format=Er,this.type===Zs)B.map.depthTexture.compareFunction=X?uu:fu,B.map.depthTexture.minFilter=Fn,B.map.depthTexture.magFilter=Fn;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=En,B.map.depthTexture.magFilter=En}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(Z.isPointLight!==!0)B.updateMatrices(Z,b);let Te=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let ge=0;ge<K;ge++){let j=B.getCamera(ge);if(Z.isPointLight){let{camera:ae,matrix:Re}=B,Oe=Z.distance||ae.far;if(Oe!==ae.far)ae.far=Oe,ae.updateProjectionMatrix();ca.setFromMatrixPosition(Z.matrixWorld),ae.position.copy(ca),Yu.copy(ae.position),Yu.add(Lv[ge]),ae.up.copy(Iv[ge]),ae.lookAt(Yu),ae.updateMatrixWorld(),Re.makeTranslation(-ca.x,-ca.y,-ca.z),tp.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),B._frustum.setFromProjectionMatrix(tp,ae.coordinateSystem,ae.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,ge),e.clear();else{if(ge===0)e.setRenderTarget(B.map),e.clear();let ae=B.getViewport(ge);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),O.viewport(a)}i=B.getFrustum(ge),v(g,b,j,Z,Te,this.type)}if(B.isPointLightShadow!==!0&&this.type===ds)y(B,b);B.needsUpdate=!1}p=this.type,x.needsUpdate=!1,e.setRenderTarget(C,N,L)};function y(T,g){let b=t.update(_);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new Bn(s.x,s.y,{format:Tr,type:ci});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(g,null,b,u,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(g,null,b,d,_,null)}function S(T,g,b,C){let N=null,L=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)N=L;else if(N=b.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=N.uuid,U=g.uuid,F=f[O];if(F===void 0)F={},f[O]=F;let W=F[U];if(W===void 0)W=N.clone(),F[U]=W,g.addEventListener("dispose",E);N=W}if(N.visible=g.visible,N.wireframe=g.wireframe,C===ds)N.side=g.shadowSide!==null?g.shadowSide:g.side;else N.side=g.shadowSide!==null?g.shadowSide:h[g.side];if(N.alphaMap=g.alphaMap,N.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,N.map=g.map,N.clipShadows=g.clipShadows,N.clippingPlanes=g.clippingPlanes,N.clipIntersection=g.clipIntersection,N.displacementMap=g.displacementMap,N.displacementScale=g.displacementScale,N.displacementBias=g.displacementBias,N.wireframeLinewidth=g.wireframeLinewidth,N.linewidth=g.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let O=e.properties.get(N);O.light=b}return N}function v(T,g,b,C,N,L){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&L===ds)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let F=t.update(T),W=T.material;if(Array.isArray(W)){let Z=F.groups;for(let B=0,ee=Z.length;B<ee;B++){let X=Z[B],K=W[X.materialIndex];if(K&&K.visible){let Te=S(T,K,C,L);T.onBeforeShadow(e,T,g,b,F,Te,X),e.renderBufferDirect(b,null,F,Te,T,X),T.onAfterShadow(e,T,g,b,F,Te,X)}}}else if(W.visible){let Z=S(T,W,C,L);T.onBeforeShadow(e,T,g,b,F,Z,null),e.renderBufferDirect(b,null,F,Z,T,null),T.onAfterShadow(e,T,g,b,F,Z,null)}}}let U=T.children;for(let F=0,W=U.length;F<W;F++)v(U[F],g,b,C,N,L)}function E(T){T.target.removeEventListener("dispose",E);for(let b in f){let C=f[b],N=T.target.uuid;if(N in C)C[N].dispose(),delete C[N]}}}function Nv(e,t){function n(){let R=!1,q=new At,ne=null,oe=new At(0,0,0,0);return{setMask:function(_e){if(ne!==_e&&!R)e.colorMask(_e,_e,_e,_e),ne=_e},setLocked:function(_e){R=_e},setClear:function(_e,Se,Ce,ce,Ke){if(Ke===!0)_e*=ce,Se*=ce,Ce*=ce;if(q.set(_e,Se,Ce,ce),oe.equals(q)===!1)e.clearColor(_e,Se,Ce,ce),oe.copy(q)},reset:function(){R=!1,ne=null,oe.set(-1,0,0,0)}}}function i(){let R=!1,q=!1,ne=null,oe=null,_e=null;return{setReversed:function(Se){if(q!==Se){let Ce=t.get("EXT_clip_control");if(Se)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);q=Se;let ce=_e;_e=null,this.setClear(ce)}},getReversed:function(){return q},setTest:function(Se){if(Se)be(e.DEPTH_TEST);else ct(e.DEPTH_TEST)},setMask:function(Se){if(ne!==Se&&!R)e.depthMask(Se),ne=Se},setFunc:function(Se){if(q)Se=vh[Se];if(oe!==Se){switch(Se){case qd:e.depthFunc(e.NEVER);break;case Yd:e.depthFunc(e.ALWAYS);break;case Zd:e.depthFunc(e.LESS);break;case mf:e.depthFunc(e.LEQUAL);break;case Jd:e.depthFunc(e.EQUAL);break;case $d:e.depthFunc(e.GEQUAL);break;case Kd:e.depthFunc(e.GREATER);break;case jd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=Se}},setLocked:function(Se){R=Se},setClear:function(Se){if(_e!==Se){if(_e=Se,q)Se=1-Se;e.clearDepth(Se)}},reset:function(){R=!1,ne=null,oe=null,_e=null,q=!1}}}function s(){let R=!1,q=null,ne=null,oe=null,_e=null,Se=null,Ce=null,ce=null,Ke=null;return{setTest:function(De){if(!R)if(De)be(e.STENCIL_TEST);else ct(e.STENCIL_TEST)},setMask:function(De){if(q!==De&&!R)e.stencilMask(De),q=De},setFunc:function(De,ye,nt){if(ne!==De||oe!==ye||_e!==nt)e.stencilFunc(De,ye,nt),ne=De,oe=ye,_e=nt},setOp:function(De,ye,nt){if(Se!==De||Ce!==ye||ce!==nt)e.stencilOp(De,ye,nt),Se=De,Ce=ye,ce=nt},setLocked:function(De){R=De},setClear:function(De){if(Ke!==De)e.clearStencil(De),Ke=De},reset:function(){R=!1,q=null,ne=null,oe=null,_e=null,Se=null,Ce=null,ce=null,Ke=null}}}let r=new n,a=new i,o=new s,l={},f=new WeakMap,c={},h={},u={},d=new WeakMap,m=[],_=null,x=!1,p=null,y=null,S=null,v=null,E=null,T=null,g=null,b=new Fe(0,0,0),C=0,N=!1,L=null,O=null,U=null,F=null,W=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=ee>=1;else if(X.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=ee>=2;let K=null,Te={},ge=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),ae=new At().fromArray(ge),Re=new At().fromArray(j);function Oe(R,q,ne,oe){let _e=new Uint8Array(4),Se=e.createTexture();e.bindTexture(R,Se),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<ne;Ce++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(q,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,_e);else e.texImage2D(q+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,_e);return Se}let Ue={};Ue[e.TEXTURE_2D]=Oe(e.TEXTURE_2D,e.TEXTURE_2D,1),Ue[e.TEXTURE_CUBE_MAP]=Oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[e.TEXTURE_2D_ARRAY]=Oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ue[e.TEXTURE_3D]=Oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(e.DEPTH_TEST),a.setFunc(mf),Be(!1),Ne(cf),be(e.CULL_FACE),we(Mr);function be(R){if(c[R]!==!0)e.enable(R),c[R]=!0}function ct(R){if(c[R]!==!1)e.disable(R),c[R]=!1}function Qe(R,q){if(R===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===q&&u[e.READ_FRAMEBUFFER]===q)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,q),u[e.DRAW_FRAMEBUFFER]=q,u[e.READ_FRAMEBUFFER]=q,!0}if(u[R]===q)return!1;return e.bindFramebuffer(R,q),u[R]=q,!0}function Ge(R){if(R===e.FRAMEBUFFER)R=e.DRAW_FRAMEBUFFER;return u[R]||null}function ut(R,q){let ne=m,oe=!1;if(R){if(ne=d.get(q),ne===void 0)ne=[],d.set(q,ne);let _e=R.textures;if(ne.length!==_e.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let Se=0,Ce=_e.length;Se<Ce;Se++)ne[Se]=e.COLOR_ATTACHMENT0+Se;ne.length=_e.length,oe=!0}}else if(ne[0]!==e.BACK)ne[0]=e.BACK,oe=!0;if(oe)e.drawBuffers(ne)}function te(R){if(_!==R)return e.useProgram(R),_=R,!0;return!1}let le={[ps]:e.FUNC_ADD,[Ad]:e.FUNC_SUBTRACT,[Cd]:e.FUNC_REVERSE_SUBTRACT};le[Rd]=e.MIN,le[Pd]=e.MAX;let ue={[Ld]:e.ZERO,[Id]:e.ONE,[Dd]:e.SRC_COLOR,[Ud]:e.SRC_ALPHA,[Hd]:e.SRC_ALPHA_SATURATE,[kd]:e.DST_COLOR,[Od]:e.DST_ALPHA,[Nd]:e.ONE_MINUS_SRC_COLOR,[Fd]:e.ONE_MINUS_SRC_ALPHA,[zd]:e.ONE_MINUS_DST_COLOR,[Bd]:e.ONE_MINUS_DST_ALPHA,[Gd]:e.CONSTANT_COLOR,[Wd]:e.ONE_MINUS_CONSTANT_COLOR,[Vd]:e.CONSTANT_ALPHA,[Xd]:e.ONE_MINUS_CONSTANT_ALPHA};function we(R,q,ne,oe,_e,Se,Ce,ce,Ke,De){if(R===Mr){if(x===!0)ct(e.BLEND),x=!1;return}if(x===!1)be(e.BLEND),x=!0;if(R!==Td){if(R!==p||De!==N){if(y!==ps||E!==ps)e.blendEquation(e.FUNC_ADD),y=ps,E=ps;if(De)switch(R){case Js:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case df:e.blendFunc(e.ONE,e.ONE);break;case hf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case pf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:We("WebGLState: Invalid blending: ",R);break}else switch(R){case Js:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case df:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case hf:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pf:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",R);break}S=null,v=null,T=null,g=null,b.set(0,0,0),C=0,p=R,N=De}return}if(_e=_e||q,Se=Se||ne,Ce=Ce||oe,q!==y||_e!==E)e.blendEquationSeparate(le[q],le[_e]),y=q,E=_e;if(ne!==S||oe!==v||Se!==T||Ce!==g)e.blendFuncSeparate(ue[ne],ue[oe],ue[Se],ue[Ce]),S=ne,v=oe,T=Se,g=Ce;if(ce.equals(b)===!1||Ke!==C)e.blendColor(ce.r,ce.g,ce.b,Ke),b.copy(ce),C=Ke;p=R,N=!1}function Ae(R,q){R.side===Ot?ct(e.CULL_FACE):be(e.CULL_FACE);let ne=R.side===dn;if(q)ne=!ne;Be(ne),R.blending===Js&&R.transparent===!1?we(Mr):we(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let oe=R.stencilWrite;if(o.setTest(oe),oe)o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);tt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?be(e.SAMPLE_ALPHA_TO_COVERAGE):ct(e.SAMPLE_ALPHA_TO_COVERAGE)}function Be(R){if(L!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);L=R}}function Ne(R){if(R!==wd){if(be(e.CULL_FACE),R!==O)if(R===cf)e.cullFace(e.BACK);else if(R===Ed)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ct(e.CULL_FACE);O=R}function rt(R){if(R!==U){if(B)e.lineWidth(R);U=R}}function tt(R,q,ne){if(R){if(be(e.POLYGON_OFFSET_FILL),F!==q||W!==ne){if(F=q,W=ne,a.getReversed())q=-q,ne=-ne;e.polygonOffset(q,ne)}}else ct(e.POLYGON_OFFSET_FILL)}function pt(R){if(R)be(e.SCISSOR_TEST);else ct(e.SCISSOR_TEST)}function D(R){if(R===void 0)R=e.TEXTURE0+Z-1;if(K!==R)e.activeTexture(R),K=R}function Vt(R,q,ne){if(ne===void 0)if(K===null)ne=e.TEXTURE0+Z-1;else ne=K;let oe=Te[ne];if(oe===void 0)oe={type:void 0,texture:void 0},Te[ne]=oe;if(oe.type!==R||oe.texture!==q){if(K!==ne)e.activeTexture(ne),K=ne;e.bindTexture(R,q||Ue[R]),oe.type=R,oe.texture=q}}function $e(){let R=Te[K];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function Ft(){try{e.compressedTexImage2D(...arguments)}catch(R){We("WebGLState:",R)}}function he(){try{e.compressedTexImage3D(...arguments)}catch(R){We("WebGLState:",R)}}function _t(){try{e.texSubImage2D(...arguments)}catch(R){We("WebGLState:",R)}}function Ve(){try{e.texSubImage3D(...arguments)}catch(R){We("WebGLState:",R)}}function Ye(){try{e.compressedTexSubImage2D(...arguments)}catch(R){We("WebGLState:",R)}}function Xt(){try{e.compressedTexSubImage3D(...arguments)}catch(R){We("WebGLState:",R)}}function A(){try{e.texStorage2D(...arguments)}catch(R){We("WebGLState:",R)}}function M(){try{e.texStorage3D(...arguments)}catch(R){We("WebGLState:",R)}}function k(){try{e.texImage2D(...arguments)}catch(R){We("WebGLState:",R)}}function ie(){try{e.texImage3D(...arguments)}catch(R){We("WebGLState:",R)}}function Q(R){if(h[R]!==void 0)return h[R];else return e.getParameter(R)}function fe(R,q){if(h[R]!==q)e.pixelStorei(R,q),h[R]=q}function pe(R){if(ae.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),ae.copy(R)}function V(R){if(Re.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),Re.copy(R)}function J(R,q){let ne=f.get(q);if(ne===void 0)ne=new WeakMap,f.set(q,ne);let oe=ne.get(R);if(oe===void 0)oe=e.getUniformBlockIndex(q,R.name),e.uniformBlockBinding(q,oe,oe),ne.set(R,oe)}function de(R,q,ne){let _e=f.get(q).get(R);if(l[_e]!==ne)e.bindBufferBase(e.UNIFORM_BUFFER,_e,ne),l[_e]=ne}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},h={},K=null,Te={},u={},l={},d=new WeakMap,m=[],_=null,x=!1,p=null,y=null,S=null,v=null,E=null,T=null,g=null,b=new Fe(0,0,0),C=0,N=!1,L=null,O=null,U=null,F=null,W=null,ae.set(0,0,e.canvas.width,e.canvas.height),Re.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:ct,bindFramebuffer:Qe,getBoundFramebuffer:Ge,drawBuffers:ut,useProgram:te,setBlending:we,setMaterial:Ae,setFlipSided:Be,setCullFace:Ne,setLineWidth:rt,setPolygonOffset:tt,setScissorTest:pt,activeTexture:D,bindTexture:Vt,unbindTexture:$e,compressedTexImage2D:Ft,compressedTexImage3D:he,texImage2D:k,texImage3D:ie,pixelStorei:fe,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:de,texStorage2D:A,texStorage3D:M,texSubImage2D:_t,texSubImage3D:Ve,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Xt,scissor:pe,viewport:V,reset:ke}}function Uv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new se,c=new WeakMap,h=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry((A)=>m.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function p(A,M){return x?new OffscreenCanvas(A,M):Ws("canvas")}function y(A,M,k){let ie=1,Q=Xt(A);if(Q.width>k||Q.height>k)ie=k/Math.max(Q.width,Q.height);if(ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let fe=Math.floor(ie*Q.width),pe=Math.floor(ie*Q.height);if(u===void 0)u=p(fe,pe);let V=M?p(fe,pe):u;return V.width=fe,V.height=pe,V.getContext("2d").drawImage(A,0,0,fe,pe),Xe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+pe+")."),V}else{if("data"in A)Xe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+").");return A}return A}function S(A){if(A.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function v(A){e.generateMipmap(A)}function E(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(A,M,k,ie,Q,fe=!1){if(A!==null){if(e[A]!==void 0)return e[A];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;if(ie){if(pe=t.get("EXT_texture_norm16"),!pe)Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let V=M;if(M===e.RED){if(k===e.FLOAT)V=e.R32F;if(k===e.HALF_FLOAT)V=e.R16F;if(k===e.UNSIGNED_BYTE)V=e.R8;if(k===e.UNSIGNED_SHORT&&pe)V=pe.R16_EXT;if(k===e.SHORT&&pe)V=pe.R16_SNORM_EXT}if(M===e.RED_INTEGER){if(k===e.UNSIGNED_BYTE)V=e.R8UI;if(k===e.UNSIGNED_SHORT)V=e.R16UI;if(k===e.UNSIGNED_INT)V=e.R32UI;if(k===e.BYTE)V=e.R8I;if(k===e.SHORT)V=e.R16I;if(k===e.INT)V=e.R32I}if(M===e.RG){if(k===e.FLOAT)V=e.RG32F;if(k===e.HALF_FLOAT)V=e.RG16F;if(k===e.UNSIGNED_BYTE)V=e.RG8;if(k===e.UNSIGNED_SHORT&&pe)V=pe.RG16_EXT;if(k===e.SHORT&&pe)V=pe.RG16_SNORM_EXT}if(M===e.RG_INTEGER){if(k===e.UNSIGNED_BYTE)V=e.RG8UI;if(k===e.UNSIGNED_SHORT)V=e.RG16UI;if(k===e.UNSIGNED_INT)V=e.RG32UI;if(k===e.BYTE)V=e.RG8I;if(k===e.SHORT)V=e.RG16I;if(k===e.INT)V=e.RG32I}if(M===e.RGB_INTEGER){if(k===e.UNSIGNED_BYTE)V=e.RGB8UI;if(k===e.UNSIGNED_SHORT)V=e.RGB16UI;if(k===e.UNSIGNED_INT)V=e.RGB32UI;if(k===e.BYTE)V=e.RGB8I;if(k===e.SHORT)V=e.RGB16I;if(k===e.INT)V=e.RGB32I}if(M===e.RGBA_INTEGER){if(k===e.UNSIGNED_BYTE)V=e.RGBA8UI;if(k===e.UNSIGNED_SHORT)V=e.RGBA16UI;if(k===e.UNSIGNED_INT)V=e.RGBA32UI;if(k===e.BYTE)V=e.RGBA8I;if(k===e.SHORT)V=e.RGBA16I;if(k===e.INT)V=e.RGBA32I}if(M===e.RGB){if(k===e.UNSIGNED_SHORT&&pe)V=pe.RGB16_EXT;if(k===e.SHORT&&pe)V=pe.RGB16_SNORM_EXT;if(k===e.UNSIGNED_INT_5_9_9_9_REV)V=e.RGB9_E5;if(k===e.UNSIGNED_INT_10F_11F_11F_REV)V=e.R11F_G11F_B10F}if(M===e.RGBA){let J=fe?lu:lt.getTransfer(Q);if(k===e.FLOAT)V=e.RGBA32F;if(k===e.HALF_FLOAT)V=e.RGBA16F;if(k===e.UNSIGNED_BYTE)V=J===wt?e.SRGB8_ALPHA8:e.RGBA8;if(k===e.UNSIGNED_SHORT&&pe)V=pe.RGBA16_EXT;if(k===e.SHORT&&pe)V=pe.RGBA16_SNORM_EXT;if(k===e.UNSIGNED_SHORT_4_4_4_4)V=e.RGBA4;if(k===e.UNSIGNED_SHORT_5_5_5_1)V=e.RGB5_A1}if(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)t.get("EXT_color_buffer_float");return V}function g(A,M){let k;if(A){if(M===null||M===Ki||M===wr)k=e.DEPTH24_STENCIL8;else if(M===On)k=e.DEPTH32F_STENCIL8;else if(M===js)k=e.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===Ki||M===wr)k=e.DEPTH_COMPONENT24;else if(M===On)k=e.DEPTH_COMPONENT32F;else if(M===js)k=e.DEPTH_COMPONENT16;return k}function b(A,M){if(S(A)===!0||A.isFramebufferTexture&&A.minFilter!==En&&A.minFilter!==Fn)return Math.log2(Math.max(M.width,M.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return M.mipmaps.length;else return 1}function C(A){let M=new WeakRef(A);i.get(A).__ref=M,m.add(M),_.register(A,M,M)}function N(A){let M=i.get(A).__ref;if(M===void 0)return;m.delete(M),_.unregister(M)}function L(A){U(A.target)}function O(A){F(A.target)}function U(A){if(A.removeEventListener("dispose",L),N(A),Z(A),A.isVideoTexture)c.delete(A);if(A.isHTMLTexture)h.delete(A)}function F(A){A.removeEventListener("dispose",O),N(A),ee(A)}function W(){for(let A of m){let M=A.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)F(M);else U(M)}m.clear(),h.clear()}function Z(A){let M=i.get(A);if(M.__webglInit===void 0)return;let k=A.source,ie=d.get(k);if(ie){let Q=ie[M.__cacheKey];if(Q.usedTimes--,Q.usedTimes===0)B(A);if(Object.keys(ie).length===0)d.delete(k)}i.remove(A)}function B(A){let M=i.get(A);e.deleteTexture(M.__webglTexture);let k=A.source,ie=d.get(k);delete ie[M.__cacheKey],a.memory.textures--}function ee(A){let M=i.get(A);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A)U(k);if(A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let fe=0;fe<M.__webglFramebuffer[Q].length;fe++)e.deleteFramebuffer(M.__webglFramebuffer[Q][fe]);else e.deleteFramebuffer(M.__webglFramebuffer[Q]);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)e.deleteFramebuffer(M.__webglFramebuffer[Q]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)e.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)if(M.__webglColorRenderbuffer[Q])e.deleteRenderbuffer(M.__webglColorRenderbuffer[Q])}if(M.__webglDepthRenderbuffer)e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ie=A.textures;for(let Q=0,fe=ie.length;Q<fe;Q++){let pe=i.get(ie[Q]);if(pe.__webglTexture)e.deleteTexture(pe.__webglTexture),a.memory.textures--;i.remove(ie[Q])}i.remove(A)}let X=0;function K(){X=0}function Te(){return X}function ge(A){X=A}function j(){let A=X;if(A>=s.maxTextures)Xe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return X+=1,A}function ae(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Re(A,M){let k=i.get(A);if(A.isVideoTexture)Ve(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let ie=A.image;if(ie===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{we(k,A,M);return}}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+M)}function Oe(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){we(k,A,M);return}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+M)}function Ue(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){we(k,A,M);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+M)}function be(A,M){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Ae(k,A,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+M)}let ct={[mo]:e.REPEAT,[xo]:e.CLAMP_TO_EDGE,[nh]:e.MIRRORED_REPEAT},Qe={[En]:e.NEAREST,[go]:e.NEAREST_MIPMAP_NEAREST,[bf]:e.NEAREST_MIPMAP_LINEAR,[Fn]:e.LINEAR,[ih]:e.LINEAR_MIPMAP_NEAREST,[ms]:e.LINEAR_MIPMAP_LINEAR},Ge={[dh]:e.NEVER,[cu]:e.ALWAYS,[hh]:e.LESS,[fu]:e.LEQUAL,[ph]:e.EQUAL,[uu]:e.GEQUAL,[mh]:e.GREATER,[xh]:e.NOTEQUAL};function ut(A,M){let{magFilter:k,minFilter:ie}=M;if(M.type===On&&M.format!==Er&&M.format!==Ci&&t.has("OES_texture_float_linear")===!1){if(k!==En||ie!==En&&ie!==go)li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=En,ie=ie!==En&&ie!==Fn&&M.mipmaps.length>0?go:En}if(e.texParameteri(A,e.TEXTURE_WRAP_S,ct[M.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,ct[M.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,ct[M.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,Qe[k]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,Qe[ie]),M.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,Ge[M.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===En)return;if(M.minFilter!==bf&&M.minFilter!==ms)return;if(M.type===On&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function te(A,M){let k=!1;if(A.__webglInit===void 0)A.__webglInit=!0,M.addEventListener("dispose",L),C(M);let ie=M.source,Q=d.get(ie);if(Q===void 0)Q={},d.set(ie,Q);let fe=ae(M);if(fe!==A.__cacheKey){if(Q[fe]===void 0)Q[fe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,k=!0;Q[fe].usedTimes++;let pe=Q[A.__cacheKey];if(pe!==void 0){if(Q[A.__cacheKey].usedTimes--,pe.usedTimes===0)B(M)}A.__cacheKey=fe,A.__webglTexture=Q[fe].texture}return k}function le(A,M,k){return Math.floor(Math.floor(A/k)/M)}function ue(A,M,k,ie){let fe=A.updateRanges;if(fe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,k,ie,M.data);else{fe.sort((ke,R)=>ke.start-R.start);let pe=0;for(let ke=1;ke<fe.length;ke++){let R=fe[pe],q=fe[ke],ne=R.start+R.count,oe=le(q.start,M.width,4),_e=le(R.start,M.width,4);if(q.start<=ne+1&&oe===_e&&le(q.start+q.count-1,M.width,4)===oe)R.count=Math.max(R.count,q.start+q.count-R.start);else++pe,fe[pe]=q}fe.length=pe+1;let V=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),de=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let ke=0,R=fe.length;ke<R;ke++){let q=fe[ke],ne=Math.floor(q.start/4),oe=Math.ceil(q.count/4),_e=ne%M.width,Se=Math.floor(ne/M.width),Ce=oe,ce=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(e.UNPACK_SKIP_ROWS,Se),n.texSubImage2D(e.TEXTURE_2D,0,_e,Se,Ce,1,k,ie,M.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,V),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function we(A,M,k){let ie=e.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)ie=e.TEXTURE_2D_ARRAY;if(M.isData3DTexture)ie=e.TEXTURE_3D;let Q=te(A,M),fe=M.source;n.bindTexture(ie,A.__webglTexture,e.TEXTURE0+k);let pe=i.get(fe);if(fe.version!==pe.__version||Q===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ce=lt.getPrimaries(lt.workingColorSpace),Ke=M.colorSpace===Ar?null:lt.getPrimaries(M.colorSpace),De=M.colorSpace===Ar||ce===Ke?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let J=y(M.image,!1,s.maxTextureSize);J=Ye(M,J);let de=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),R=T(M.internalFormat,de,ke,M.normalized,M.colorSpace,M.isVideoTexture);ut(ie,M);let q,ne=M.mipmaps,oe=M.isVideoTexture!==!0,_e=pe.__version===void 0||Q===!0,Se=fe.dataReady,Ce=b(M,J);if(M.isDepthTexture){if(R=g(M.format===Ci,M.type),_e)if(oe)n.texStorage2D(e.TEXTURE_2D,1,R,J.width,J.height);else n.texImage2D(e.TEXTURE_2D,0,R,J.width,J.height,0,de,ke,null)}else if(M.isDataTexture)if(ne.length>0){if(oe&&_e)n.texStorage2D(e.TEXTURE_2D,Ce,R,ne[0].width,ne[0].height);for(let ce=0,Ke=ne.length;ce<Ke;ce++)if(q=ne[ce],oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ce,0,0,q.width,q.height,de,ke,q.data)}else n.texImage2D(e.TEXTURE_2D,ce,R,q.width,q.height,0,de,ke,q.data);M.generateMipmaps=!1}else if(oe){if(_e)n.texStorage2D(e.TEXTURE_2D,Ce,R,J.width,J.height);if(Se)ue(M,J,de,ke)}else n.texImage2D(e.TEXTURE_2D,0,R,J.width,J.height,0,de,ke,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(oe&&_e)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,R,ne[0].width,ne[0].height,J.depth);for(let ce=0,Ke=ne.length;ce<Ke;ce++)if(q=ne[ce],M.format!==Ai)if(de!==null)if(oe){if(Se)if(M.layerUpdates.size>0){let De=Xu(q.width,q.height,M.format,M.type);for(let ye of M.layerUpdates){let nt=q.data.subarray(ye*De/q.data.BYTES_PER_ELEMENT,(ye+1)*De/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,ye,q.width,q.height,1,de,nt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,q.width,q.height,J.depth,de,q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ce,R,q.width,q.height,J.depth,0,q.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Se)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,q.width,q.height,J.depth,de,ke,q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ce,R,q.width,q.height,J.depth,0,de,ke,q.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(oe&&_e)n.texStorage2D(e.TEXTURE_2D,Ce,R,ne[0].width,ne[0].height);for(let ce=0,Ke=ne.length;ce<Ke;ce++)if(q=ne[ce],M.format!==Ai)if(de!==null)if(oe){if(Se)n.compressedTexSubImage2D(e.TEXTURE_2D,ce,0,0,q.width,q.height,de,q.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ce,R,q.width,q.height,0,q.data);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ce,0,0,q.width,q.height,de,ke,q.data)}else n.texImage2D(e.TEXTURE_2D,ce,R,q.width,q.height,0,de,ke,q.data)}else if(M.isDataArrayTexture)if(oe){if(_e)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,R,J.width,J.height,J.depth);if(Se)if(M.layerUpdates.size>0){let ce=Xu(J.width,J.height,M.format,M.type);for(let Ke of M.layerUpdates){let De=J.data.subarray(Ke*ce/J.data.BYTES_PER_ELEMENT,(Ke+1)*ce/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ke,J.width,J.height,1,de,ke,De)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,de,ke,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,R,J.width,J.height,J.depth,0,de,ke,J.data);else if(M.isData3DTexture)if(oe){if(_e)n.texStorage3D(e.TEXTURE_3D,Ce,R,J.width,J.height,J.depth);if(Se)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,de,ke,J.data)}else n.texImage3D(e.TEXTURE_3D,0,R,J.width,J.height,J.depth,0,de,ke,J.data);else if(M.isFramebufferTexture){if(_e)if(oe)n.texStorage2D(e.TEXTURE_2D,Ce,R,J.width,J.height);else{let ce=J.width,Ke=J.height;for(let De=0;De<Ce;De++)n.texImage2D(e.TEXTURE_2D,De,R,ce,Ke,0,de,ke,null),ce>>=1,Ke>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ce=e.canvas;if(ce.getAttribute("content")!=="drawable")ce.setAttribute("content","drawable");if(!J.hasAttribute("drawable"))J.setAttribute("drawable","");if(J.parentNode!==ce){ce.appendChild(J),h.add(M),ce.onpaint=(nt)=>{let Ht=nt.changedElements;for(let Dn of h)if(Ht.includes(Dn.image))Dn.needsUpdate=!0},ce.requestPaint();return}let Ke;try{Ke=ce.getElementImageDefaultSize(J)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ce.requestPaint();return}let De=Math.ceil(Ke.width),ye=Math.ceil(Ke.height);if(De===0||ye===0)return;if(_e||A.__width!==De||A.__height!==ye)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,De,ye,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=De,A.__height=ye;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,J,{width:De,height:ye}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&_e){let ce=Xt(ne[0]);n.texStorage2D(e.TEXTURE_2D,Ce,R,ce.width,ce.height)}for(let ce=0,Ke=ne.length;ce<Ke;ce++)if(q=ne[ce],oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ce,0,0,de,ke,q)}else n.texImage2D(e.TEXTURE_2D,ce,R,de,ke,q);M.generateMipmaps=!1}else if(oe){if(_e){let ce=Xt(J);n.texStorage2D(e.TEXTURE_2D,Ce,R,ce.width,ce.height)}if(Se)n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,ke,J)}else n.texImage2D(e.TEXTURE_2D,0,R,de,ke,J);if(S(M)&&M.mipmapsAutoUpdate===!0)v(ie);if(pe.__version=fe.version,M.onUpdate)M.onUpdate(M)}A.__version=M.version}function Ae(A,M,k){if(M.image.length!==6)return;let ie=te(A,M),Q=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+k);let fe=i.get(Q);if(Q.version!==fe.__version||ie===!0){n.activeTexture(e.TEXTURE0+k);let pe=lt.getPrimaries(lt.workingColorSpace),V=M.colorSpace===Ar?null:lt.getPrimaries(M.colorSpace),J=M.colorSpace===Ar||pe===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let de=M.isCompressedTexture||M.image[0].isCompressedTexture,ke=M.image[0]&&M.image[0].isDataTexture,R=[];for(let ye=0;ye<6;ye++){if(!de&&!ke)R[ye]=y(M.image[ye],!0,s.maxCubemapSize);else R[ye]=ke?M.image[ye].image:M.image[ye];R[ye]=Ye(M,R[ye])}let q=R[0],ne=r.convert(M.format,M.colorSpace),oe=r.convert(M.type),_e=T(M.internalFormat,ne,oe,M.normalized,M.colorSpace),Se=M.isVideoTexture!==!0,Ce=fe.__version===void 0||ie===!0,ce=Q.dataReady,Ke=b(M,q);ut(e.TEXTURE_CUBE_MAP,M);let De;if(M.isDepthTexture){if(_e=g(M.format===Ci,M.type),Ce)if(Se)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,_e,q.width,q.height);else for(let ye=0;ye<6;ye++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,q.width,q.height,0,ne,oe,null)}else if(de){if(Se&&Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ke,_e,q.width,q.height);for(let ye=0;ye<6;ye++){De=R[ye].mipmaps;for(let nt=0;nt<De.length;nt++){let Ht=De[nt];if(M.format!==Ai)if(ne!==null)if(Se){if(ce)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,Ht.width,Ht.height,ne,Ht.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,_e,Ht.width,Ht.height,0,Ht.data);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Se){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,Ht.width,Ht.height,ne,oe,Ht.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,_e,Ht.width,Ht.height,0,ne,oe,Ht.data)}}}else{if(De=M.mipmaps,Se&&Ce){if(De.length>0)Ke++;let ye=Xt(R[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ke,_e,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(ke){if(Se){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,R[ye].width,R[ye].height,ne,oe,R[ye].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,R[ye].width,R[ye].height,0,ne,oe,R[ye].data);for(let nt=0;nt<De.length;nt++){let Dn=De[nt].image[ye].image;if(Se){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,Dn.width,Dn.height,ne,oe,Dn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,_e,Dn.width,Dn.height,0,ne,oe,Dn.data)}}else{if(Se){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne,oe,R[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,ne,oe,R[ye]);for(let nt=0;nt<De.length;nt++){let Ht=De[nt];if(Se){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,ne,oe,Ht.image[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,_e,ne,oe,Ht.image[ye])}}}if(S(M)&&M.mipmapsAutoUpdate===!0)v(e.TEXTURE_CUBE_MAP);if(fe.__version=Q.version,M.onUpdate)M.onUpdate(M)}A.__version=M.version}function Be(A,M,k,ie,Q,fe){let pe=r.convert(k.format,k.colorSpace),V=r.convert(k.type),J=T(k.internalFormat,pe,V,k.normalized,k.colorSpace),de=i.get(M),ke=i.get(k);if(ke.__renderTarget=M,!de.__hasExternalTextures){let R=Math.max(1,M.width>>fe),q=Math.max(1,M.height>>fe);if(Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY)n.texImage3D(Q,fe,J,R,q,M.depth,0,pe,V,null);else n.texImage2D(Q,fe,J,R,q,0,pe,V,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),_t(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,Q,ke.__webglTexture,0,he(M));else if(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ie,Q,ke.__webglTexture,fe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(A,M,k){if(e.bindRenderbuffer(e.RENDERBUFFER,A),M.depthBuffer){let ie=M.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,fe=g(M.stencilBuffer,Q),pe=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_t(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(M),fe,M.width,M.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,he(M),fe,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,fe,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,A)}else{let ie=M.textures;for(let Q=0;Q<ie.length;Q++){let fe=ie[Q],pe=r.convert(fe.format,fe.colorSpace),V=r.convert(fe.type),J=T(fe.internalFormat,pe,V,fe.normalized,fe.colorSpace);if(_t(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(M),J,M.width,M.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,he(M),J,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,J,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(A,M,k){let ie=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);Q.__renderTarget=M;let fe=ie?M.depthTexture.image[0]:M.depthTexture.image;if(!Q.__webglTexture||fe.width!==M.width||fe.height!==M.height)fe.width=M.width,fe.height=M.height,M.depthTexture.needsUpdate=!0;if(ie)be(M.depthTexture,0);else Re(M.depthTexture,0);let pe=Q.__webglTexture,V=he(M),J=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,de=M.depthTexture.format===Ci?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Er)if(_t(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,J,pe,0,V);else e.framebufferTexture2D(e.FRAMEBUFFER,de,J,pe,0);else if(M.depthTexture.format===Ci)if(_t(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,J,pe,0,V);else e.framebufferTexture2D(e.FRAMEBUFFER,de,J,pe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(A){let M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(ie){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=ie}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ie=0;ie<6;ie++)rt(M.__webglFramebuffer[ie],A,ie);else if(A.texture.mipmaps.length>0)rt(M.__webglFramebuffer[0],A,0);else rt(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=e.createRenderbuffer(),Ne(M.__webglDepthbuffer[ie],A,!1);else{let Q=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,fe)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Ne(M.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,fe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function pt(A,M,k){let ie=i.get(A);if(M!==void 0)Be(ie.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(k!==void 0)tt(A)}function D(A){let M=A.texture,k=i.get(A),ie=i.get(M);A.addEventListener("dispose",O),C(A);let Q=A.textures,fe=A.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(!pe){if(ie.__webglTexture===void 0)ie.__webglTexture=e.createTexture();ie.__version=M.version,a.memory.textures++}if(fe){k.__webglFramebuffer=[];for(let V=0;V<6;V++)if(M.mipmaps.length>0){k.__webglFramebuffer[V]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[V][J]=e.createFramebuffer()}else k.__webglFramebuffer[V]=e.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let V=0;V<M.mipmaps.length;V++)k.__webglFramebuffer[V]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(pe)for(let V=0,J=Q.length;V<J;V++){let de=i.get(Q[V]);if(de.__webglTexture===void 0)de.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&_t(A)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let V=0;V<Q.length;V++){let J=Q[V];k.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[V]);let de=r.convert(J.format,J.colorSpace),ke=r.convert(J.type),R=T(J.internalFormat,de,ke,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),q=he(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,q,R,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,k.__webglColorRenderbuffer[V])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)k.__webglDepthRenderbuffer=e.createRenderbuffer(),Ne(k.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(fe){n.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),ut(e.TEXTURE_CUBE_MAP,M);for(let V=0;V<6;V++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Be(k.__webglFramebuffer[V][J],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,J);else Be(k.__webglFramebuffer[V],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);if(S(M))v(e.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}else if(pe){for(let V=0,J=Q.length;V<J;V++){let de=Q[V],ke=i.get(de),R=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)R=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(R,ke.__webglTexture),ut(R,de),Be(k.__webglFramebuffer,A,de,e.COLOR_ATTACHMENT0+V,R,0),S(de))v(R)}n.unbindTexture()}else{let V=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)V=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(V,ie.__webglTexture),ut(V,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Be(k.__webglFramebuffer[J],A,M,e.COLOR_ATTACHMENT0,V,J);else Be(k.__webglFramebuffer,A,M,e.COLOR_ATTACHMENT0,V,0);if(S(M))v(V);else if(M.mipmaps.length>0)e.texParameteri(V,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)tt(A)}function Vt(A){let M=A.textures;for(let k=0,ie=M.length;k<ie;k++){let Q=M[k];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let fe=E(A),pe=i.get(Q).__webglTexture;n.bindTexture(fe,pe),v(fe),n.unbindTexture()}}}let $e=[];function Ft(A){if(A.samples>0){if(_t(A)===!1){let{textures:M,width:k,height:ie}=A,Q=e.COLOR_BUFFER_BIT,fe=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(A),V=M.length>1;if(V)for(let de=0;de<M.length;de++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<M.length;de++){if(A.resolveDepthBuffer){if(A.depthBuffer)Q|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)Q|=e.STENCIL_BUFFER_BIT}if(V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let ke=i.get(M[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ke,0)}if(e.blitFramebuffer(0,0,k,ie,0,0,k,ie,Q,e.NEAREST),l===!0){if($e.length=0,$e.push(e.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)$e.push(fe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,$e)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let de=0;de<M.length;de++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let ke=i.get(M[de]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,ke,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function he(A){return Math.min(s.maxSamples,A.samples)}function _t(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ve(A){let M=a.render.frame;if(c.get(A)!==M)c.set(A,M),A.update()}function Ye(A,M){let{colorSpace:k,format:ie,type:Q}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return M;if(k!==ou&&k!==Ar)if(lt.getTransfer(k)===wt){if(ie!==Ai||Q!==$n)Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else We("WebGLTextures: Unsupported texture color space:",k);return M}function Xt(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)f.width=A.naturalWidth||A.width,f.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)f.width=A.displayWidth,f.height=A.displayHeight;else f.width=A.width,f.height=A.height;return f}this.allocateTextureUnit=j,this.resetTextureUnits=K,this.getTextureUnits=Te,this.setTextureUnits=ge,this.setTexture2D=Re,this.setTexture2DArray=Oe,this.setTexture3D=Ue,this.setTextureCube=be,this.rebindTextures=pt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=_t,this.dispose=W}function Fv(e,t){function n(i,s=Ar){let r,a=lt.getTransfer(s);if(i===$n)return e.UNSIGNED_BYTE;if(i===Ef)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Tf)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===rh)return e.BYTE;if(i===sh)return e.SHORT;if(i===js)return e.UNSIGNED_SHORT;if(i===wf)return e.INT;if(i===Ki)return e.UNSIGNED_INT;if(i===On)return e.FLOAT;if(i===ci)return e.HALF_FLOAT;if(i===lh)return e.ALPHA;if(i===fh)return e.RGB;if(i===Ai)return e.RGBA;if(i===Er)return e.DEPTH_COMPONENT;if(i===Ci)return e.DEPTH_STENCIL;if(i===uh)return e.RED;if(i===Af)return e.RED_INTEGER;if(i===Tr)return e.RG;if(i===Cf)return e.RG_INTEGER;if(i===Rf)return e.RGBA_INTEGER;if(i===_o||i===yo||i===vo||i===So)if(a===wt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pf||i===Lf||i===If||i===Df)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===If)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Df)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nf||i===Uf||i===Ff||i===Of||i===Bf||i===Mo||i===kf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nf||i===Uf)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ff)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Of)return r.COMPRESSED_R11_EAC;if(i===Bf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===kf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zf||i===Hf||i===Gf||i===Wf||i===Vf||i===Xf||i===qf||i===Yf||i===Zf||i===Jf||i===$f||i===Kf||i===jf||i===Qf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$f)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qf)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eu||i===tu||i===nu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eu)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===ru||i===bo||i===su)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===wr)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`;class _p{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Li({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Pi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yp extends di{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,f=null,c=null,h=null,u=null,d=null,m=typeof XRWebGLBinding<"u",_=new _p,x={},p=t.getContextAttributes(),y=null,S=null,v=[],E=[],T=new se,g=null,b=null,C=new yn;C.viewport=new At;let N=new yn;N.viewport=new At;let L=[C,N],O=new Gu,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=v[j];if(ae===void 0)ae=new na,v[j]=ae;return ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=v[j];if(ae===void 0)ae=new na,v[j]=ae;return ae.getGripSpace()},this.getHand=function(j){let ae=v[j];if(ae===void 0)ae=new na,v[j]=ae;return ae.getHandSpace()};function W(j){let ae=E.indexOf(j.inputSource);if(ae===-1)return;let Re=v[ae];if(Re!==void 0)Re.update(j.inputSource,j.frame,l||r),Re.dispatchEvent({type:j.type,data:j.inputSource})}function Z(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",B);for(let j=0;j<v.length;j++){let ae=E[j];if(ae===null)continue;E[j]=null,v[j].disconnect(ae)}U=null,F=null,_.reset();for(let j in x)delete x[j];if(e.setRenderTarget(y),u=null,h=null,c=null,i=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(T.width,T.height,!1),b!==null){let j=b.camera;j.fov=b.fov,j.zoom=b.zoom,j.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(a=j,n.isPresenting===!0)Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){if(c===null&&m)c=new XRWebGLBinding(i,t);return c},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",B),p.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(T),!(m&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Bn(u.framebufferWidth,u.framebufferHeight,{format:Ai,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re=null,Oe=null,Ue=null;if(p.depth)Ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=p.stencil?Ci:Er,Oe=p.stencil?wr:Ki;let be={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};c=this.getBinding(),h=c.createProjectionLayer(be),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Bn(h.textureWidth,h.textureHeight,{format:Ai,type:$n,depthTexture:new er(h.textureWidth,h.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(j){for(let ae=0;ae<j.removed.length;ae++){let Re=j.removed[ae],Oe=E.indexOf(Re);if(Oe>=0)E[Oe]=null,v[Oe].disconnect(Re)}for(let ae=0;ae<j.added.length;ae++){let Re=j.added[ae],Oe=E.indexOf(Re);if(Oe===-1){for(let be=0;be<v.length;be++)if(be>=E.length){E.push(Re),Oe=be;break}else if(E[be]===null){E[be]=Re,Oe=be;break}if(Oe===-1)break}let Ue=v[Oe];if(Ue)Ue.connect(Re)}}function ee(j,ae){if(ae===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:ae,far:Re}=j;if(_.texture!==null){if(_.depthNear>0)ae=_.depthNear;if(_.depthFar>0)Re=_.depthFar}if(O.near=N.near=C.near=ae,O.far=N.far=C.far=Re,U!==O.near||F!==O.far)i.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,F=O.far;O.layers.mask=j.layers.mask|6,C.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Oe=j.parent,Ue=O.cameras;ee(O,Oe);for(let be=0;be<Ue.length;be++)ee(Ue[be],Oe);if(O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),b===null&&j.isPerspectiveCamera)b={camera:j,fov:j.fov,zoom:j.zoom};X(j,O,Oe)};function X(j,ae,Re){if(Re===null)j.matrix.copy(ae.matrixWorld);else j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=us*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return O},this.getFoveation=function(){if(h===null&&u===null)return;return o},this.setFoveation=function(j){if(o=j,h!==null)h.fixedFoveation=j;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=j},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(j){return x[j]};let K=null;function Te(j,ae){if(f=ae.getViewerPose(l||r),d=ae,f!==null){let Re=f.views;if(u!==null)e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S);let Oe=!1;if(Re.length!==O.cameras.length)O.cameras.length=0,Oe=!0;for(let Qe=0;Qe<Re.length;Qe++){let Ge=Re[Qe],ut=null;if(u!==null)ut=u.getViewport(Ge);else{let le=c.getViewSubImage(h,Ge);if(ut=le.viewport,Qe===0)e.setRenderTargetTextures(S,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(S)}let te=L[Qe];if(te===void 0)te=new yn,te.layers.enable(Qe),te.viewport=new At,L[Qe]=te;if(te.matrix.fromArray(Ge.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ge.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ut.x,ut.y,ut.width,ut.height),Qe===0)O.matrix.copy(te.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale);if(Oe===!0)O.cameras.push(te)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){c=n.getBinding();let Qe=c.getDepthInformation(Re[0]);if(Qe&&Qe.isValid&&Qe.texture)_.init(Qe,i.renderState)}if(Ue&&Ue.includes("camera-access")&&m){e.state.unbindTexture(),c=n.getBinding();for(let Qe=0;Qe<Re.length;Qe++){let Ge=Re[Qe].camera;if(Ge){let ut=x[Ge];if(!ut)ut=new Io,x[Ge]=ut;let te=c.getCameraImage(Ge);ut.sourceTexture=te}}}}for(let Re=0;Re<v.length;Re++){let Oe=E[Re],Ue=v[Re];if(Oe!==null&&Ue!==void 0)Ue.update(Oe,ae,l||r)}if(K)K(j,ae);if(ae.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ae});d=null}let ge=new np;ge.setAnimationLoop(Te),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}}var kv=new ft,vp=new Je;vp.set(-1,0,0,0,1,0,0,0,1);function zv(e,t){function n(x,p){if(x.matrixAutoUpdate===!0)x.updateMatrix();p.value.copy(x.matrix)}function i(x,p){if(p.color.getRGB(x.fogColor.value,Au(e)),p.isFog)x.fogNear.value=p.near,x.fogFar.value=p.far;else if(p.isFogExp2)x.fogDensity.value=p.density}function s(x,p,y,S,v){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(x,p);else if(p.isMeshLambertMaterial){if(r(x,p),p.envMap)x.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(x,p),h(x,p);else if(p.isMeshPhongMaterial){if(r(x,p),c(x,p),p.envMap)x.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(x,p),u(x,p),p.isMeshPhysicalMaterial)d(x,p,v)}else if(p.isMeshMatcapMaterial)r(x,p),m(x,p);else if(p.isMeshDepthMaterial)r(x,p);else if(p.isMeshDistanceMaterial)r(x,p),_(x,p);else if(p.isMeshNormalMaterial)r(x,p);else if(p.isLineBasicMaterial){if(a(x,p),p.isLineDashedMaterial)o(x,p)}else if(p.isPointsMaterial)l(x,p,y,S);else if(p.isSpriteMaterial)f(x,p);else if(p.isShadowMaterial)x.color.value.copy(p.color),x.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(x,p){if(x.opacity.value=p.opacity,p.color)x.diffuse.value.copy(p.color);if(p.emissive)x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)x.map.value=p.map,n(p.map,x.mapTransform);if(p.alphaMap)x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform);if(p.bumpMap){if(x.bumpMap.value=p.bumpMap,n(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===dn)x.bumpScale.value*=-1}if(p.normalMap){if(x.normalMap.value=p.normalMap,n(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===dn)x.normalScale.value.negate()}if(p.displacementMap)x.displacementMap.value=p.displacementMap,n(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias;if(p.emissiveMap)x.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,x.emissiveMapTransform);if(p.specularMap)x.specularMap.value=p.specularMap,n(p.specularMap,x.specularMapTransform);if(p.alphaTest>0)x.alphaTest.value=p.alphaTest;let y=t.get(p),{envMap:S,envMapRotation:v}=y;if(S){if(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)x.envMapRotation.value.premultiply(vp);x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio}if(p.lightMap)x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,x.lightMapTransform);if(p.aoMap)x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,x.aoMapTransform)}function a(x,p){if(x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map)x.map.value=p.map,n(p.map,x.mapTransform)}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,S){if(x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=S*0.5,p.map)x.map.value=p.map,n(p.map,x.uvTransform);if(p.alphaMap)x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform);if(p.alphaTest>0)x.alphaTest.value=p.alphaTest}function f(x,p){if(x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map)x.map.value=p.map,n(p.map,x.mapTransform);if(p.alphaMap)x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform);if(p.alphaTest>0)x.alphaTest.value=p.alphaTest}function c(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,0.0001)}function h(x,p){if(p.gradientMap)x.gradientMap.value=p.gradientMap}function u(x,p){if(x.metalness.value=p.metalness,p.metalnessMap)x.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,x.metalnessMapTransform);if(x.roughness.value=p.roughness,p.roughnessMap)x.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,x.roughnessMapTransform);if(p.envMap)x.envMapIntensity.value=p.envMapIntensity}function d(x,p,y){if(x.ior.value=p.ior,p.diffuseRoughness>0){if(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform)}if(p.sheen>0){if(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)x.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,x.sheenColorMapTransform);if(p.sheenRoughnessMap)x.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,x.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)x.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,x.clearcoatMapTransform);if(p.clearcoatRoughnessMap)x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(x.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn)x.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)x.dispersion.value=p.dispersion;if(p.retroreflectivity>0)x.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)x.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,x.iridescenceMapTransform);if(p.iridescenceThicknessMap)x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform)}if(p.transmission>0){if(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap)x.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,x.transmissionMapTransform);if(x.thickness.value=p.thickness,p.thicknessMap)x.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,x.thicknessMapTransform);x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)x.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,x.anisotropyMapTransform)}if(x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap)x.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,x.specularColorMapTransform);if(p.specularIntensityMap)x.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,x.specularIntensityMapTransform)}function m(x,p){if(p.matcap)x.matcap.value=p.matcap}function _(x,p){let y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hv(e,t,n,i){let s={},r={};function a(y,S){let v=S.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,S){let v=s[y.id];if(v===void 0)m(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",x);let E=S.program;i.updateUBOMapping(y,E);let T=t.render.frame;if(r[y.id]!==T)f(y),r[y.id]=T}function l(y){let S=e.createBuffer(),{__size:v,usage:E}=y;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,v,E),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function f(y){let S=s[y.id],{uniforms:v,__cache:E}=y;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let T=0,g=v.length;T<g;T++){let b=v[T];if(Array.isArray(b))for(let C=0,N=b.length;C<N;C++)c(b[C],T,C,E);else c(b,T,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(y,S,v,E){if(u(y,S,v,E)===!0){let{__offset:T,value:g}=y;if(Array.isArray(g)){let b=0;for(let C=0;C<g.length;C++){let N=g[C],L=_(N,!0);h(N,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,y.__data)}}function h(y,S,v){if(typeof y==="number"||typeof y==="boolean")S[v]=y;else if(y.isMatrix3)S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0;else if(ArrayBuffer.isView(y))S.set(y.subarray(0,S.length-v),v);else y.toArray(S,v)}function u(y,S,v,E){let T=y.value,g=S+"_"+v;if(Array.isArray(T)){if(E[g]===void 0)E[g]=[];let b=E[g],C=!1;for(let N=0;N<T.length;N++)if(d(T[N],b,N)===!0)C=!0;return C}return d(T,E,g)}function d(y,S,v){if(S[v]===void 0){if(typeof y==="number"||typeof y==="boolean")S[v]=y;else if(ArrayBuffer.isView(y))S[v]=y.slice();else S[v]=y.clone();return!0}else{let E=S[v];if(typeof y==="number"||typeof y==="boolean"){if(E!==y)return S[v]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(y){let S=y.uniforms,v=0,E=16;for(let g=0,b=S.length;g<b;g++){let C=Array.isArray(S[g])?S[g]:[S[g]];for(let N=0,L=C.length;N<L;N++){let O=C[N],U=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(S[g])||Array.isArray(O.value),W=v;for(let B=0,ee=U.length;B<ee;B++){let X=U[B],K=_(X,F),Te=v%E,ge=Te%K.boundary,j=Te+ge;if(v+=ge,j!==0&&E-j<K.storage)v+=E-j;if(B===0)W=v;v+=K.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((v-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let T=v%E;if(T>0)v+=E-T;return y.__size=v,y.__cache={},this}function _(y,S){let v={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")v.boundary=4,v.storage=4;else if(y.isVector2)v.boundary=8,v.storage=8;else if(y.isVector3||y.isColor)v.boundary=16,v.storage=12;else if(y.isVector4)v.boundary=16,v.storage=16;else if(y.isMatrix3)v.boundary=16,v.storage=48;else if(y.isMatrix4)v.boundary=16,v.storage=64;else if(y.isTexture)Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))v.boundary=16,v.storage=y.byteLength;else Xe("WebGLRenderer: Unsupported uniform value type.",y);if(S===!0)v.boundary=16,v.storage=Math.ceil(v.storage/16)*16;return v}function x(y){let S=y.target;S.removeEventListener("dispose",x),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function Wv(){if(hi===null)hi=new Ao(Gv,16,16,Tr,ci),hi.name="DFG_LUT",hi.minFilter=Fn,hi.magFilter=Fn,hi.wrapS=xo,hi.wrapT=xo,hi.generateMipmaps=!1,hi.needsUpdate=!0;return hi}class $u{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:h=!1,outputBufferType:u=$n}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let m=u,_=new Set([Rf,Cf,Af]),x=new Set([$n,Ki,js,wr,Ef,Tf]),p=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,E=null,T=[],g=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,L=null,O=null,U=null,F=null;this._outputColorSpace=wo;let W=0,Z=0,B=null,ee=-1,X=null,K=new At,Te=new At,ge=null,j=new Fe(0),ae=0,{width:Re,height:Oe}=t,Ue=1,be=null,ct=null,Qe=new At(0,0,Re,Oe),Ge=new At(0,0,Re,Oe),ut=!1,te=new vr,le=new Co,ue=!1,we=!1,Ae=new ft,Be=new P,Ne=new At,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function pt(){return B===null?Ue:1}let D=n;function Vt(w,I){return t.getContext(w,I)}let $e,Ft,he,_t,Ve,Ye,Xt,A,M,k,ie,Q,fe,pe,V,J,de,ke,R,q,ne,oe,_e;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${bd}`);if(t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",De,!1),D===null){if(D=Vt("webgl2",w),D===null)if(Vt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(w){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",De,!1),We("WebGLRenderer: "+w.message),w}function Se(){if($e=new ey(D),$e.init(),ne=new Fv(D,$e),Ft=new W_(D,$e,e,ne),he=new Nv(D,$e),Ft.reversedDepthBuffer&&h)he.buffers.depth.setReversed(!0);O=D.createFramebuffer(),U=D.createFramebuffer(),F=D.createFramebuffer(),_t=new iy(D),Ve=new vv,Ye=new Uv(D,$e,he,Ve,Ft,ne,_t),Xt=new Q_(C),A=new ng(D),oe=new H_(D,A),M=new ty(D,A,_t,oe),k=new sy(D,M,A,oe,_t),ke=new ry(D,Ft,Ye),V=new V_(Ve),ie=new yv(C,Xt,$e,Ft,oe,V),Q=new zv(C,Ve),fe=new Mv,pe=new Cv($e),de=new z_(C,Xt,he,k,d,o),J=new Dv(C,k,Ft),_e=new Hv(D,_t,Ft,he),R=new G_(D,$e,_t),q=new ny(D,$e,_t),_t.programs=ie.programs,C.capabilities=Ft,C.extensions=$e,C.properties=Ve,C.renderLists=fe,C.shadowMap=J,C.state=he,C.info=_t}if(m!==$n)b=new oy(m,t.width,t.height,a,i,s);let Ce=new yp(C,D);this.xr=Ce,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=$e.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=$e.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(w){if(w===void 0||w===Ue)return;Ue=w,this.setSize(Re,Oe,!1)},this.getSize=function(w){return w.set(Re,Oe)},this.setSize=function(w,I,G=!0){if(Ce.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Re=w,Oe=I,t.width=Math.floor(w*Ue),t.height=Math.floor(I*Ue),G===!0)t.style.width=w+"px",t.style.height=I+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,w,I)},this.getDrawingBufferSize=function(w){return w.set(Re*Ue,Oe*Ue).floor()},this.setDrawingBufferSize=function(w,I,G){if(Re=w,Oe=I,Ue=G,t.width=Math.floor(w*G),t.height=Math.floor(I*G),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,w,I)},this.setEffects=function(w){if(m===$n){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let I=0;I<w.length;I++)if(w[I].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(Qe)},this.setViewport=function(w,I,G,z){if(w.isVector4)Qe.set(w.x,w.y,w.z,w.w);else Qe.set(w,I,G,z);he.viewport(K.copy(Qe).multiplyScalar(pt()).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,I,G,z){if(w.isVector4)Ge.set(w.x,w.y,w.z,w.w);else Ge.set(w,I,G,z);he.scissor(Te.copy(Ge).multiplyScalar(pt()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(w){he.setScissorTest(ut=w)},this.setOpaqueSort=function(w){be=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(w=!0,I=!0,G=!0){let z=0;if(w){let H=!1;if(B!==null){let me=B.texture.format;H=_.has(me)}if(H){let me=B.texture.type,Pe=x.has(me),xe=de.getClearColor(),Me=de.getClearAlpha(),{r:ze,g:qe,b:ot}=xe;if(Pe)p[0]=ze,p[1]=qe,p[2]=ot,p[3]=Me,D.clearBufferuiv(D.COLOR,0,p);else y[0]=ze,y[1]=qe,y[2]=ot,y[3]=Me,D.clearBufferiv(D.COLOR,0,y)}else z|=D.COLOR_BUFFER_BIT}if(I)z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(G)z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",De,!1),b!==null)b.dispose();de.dispose(),fe.dispose(),pe.dispose(),Ye.dispose(),Ve.dispose(),Xt.dispose(),k.dispose(),M.dispose(),oe.dispose(),_e.dispose(),ie.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",wc),Ce.removeEventListener("sessionend",Ec),dr.stop()};function ce(w){w.preventDefault(),pu("WebGLRenderer: Context Lost."),N=!0}function Ke(){pu("WebGLRenderer: Context Restored."),N=!1;let w=_t.autoReset,I=J.enabled,G=J.autoUpdate,z=J.needsUpdate,H=J.type;Se(),_t.autoReset=w,J.enabled=I,J.autoUpdate=G,J.needsUpdate=z,J.type=H}function De(w){We("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ye(w){let I=w.target;I.removeEventListener("dispose",ye),nt(I)}function nt(w){Ht(w),Ve.remove(w)}function Ht(w){let I=Ve.get(w).programs;if(I!==void 0){if(I.forEach(function(G){ie.releaseProgram(G)}),w.isShaderMaterial||w.isNodeMaterial)ie.releaseShaderCache(w)}}this.renderBufferDirect=function(w,I,G,z,H,me){if(I===null)I=rt;let Pe=H.isMesh&&H.matrixWorld.determinantAffine()<0,xe=Mm(w,I,G,z,H);he.setMaterial(z,Pe);let Me=G.index,ze=1;if(z.wireframe===!0){if(Me=M.getWireframeAttribute(G),Me===void 0)return;ze=2}let qe=G.drawRange,ot=G.attributes.position,Ie=qe.start*ze,st=(qe.start+qe.count)*ze;if(me!==null)Ie=Math.max(Ie,me.start*ze),st=Math.min(st,(me.start+me.count)*ze);if(Me!==null)Ie=Math.max(Ie,0),st=Math.min(st,Me.count);else if(ot!==void 0&&ot!==null)Ie=Math.max(Ie,0),st=Math.min(st,ot.count);let Dt=st-Ie;if(Dt<0||Dt===1/0)return;oe.setup(H,z,xe,G,Me);let Tt,bt=R;if(Me!==null)Tt=A.get(Me),bt=q,bt.setIndex(Tt);if(H.isMesh)if(z.wireframe===!0)he.setLineWidth(z.wireframeLinewidth*pt()),bt.setMode(D.LINES);else bt.setMode(D.TRIANGLES);else if(H.isLine){let an=z.linewidth;if(an===void 0)an=1;if(he.setLineWidth(an*pt()),H.isLineSegments)bt.setMode(D.LINES);else if(H.isLineLoop)bt.setMode(D.LINE_LOOP);else bt.setMode(D.LINE_STRIP)}else if(H.isPoints)bt.setMode(D.POINTS);else if(H.isSprite)bt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(!$e.get("WEBGL_multi_draw")){let{_multiDrawStarts:an,_multiDrawCounts:Le,_multiDrawCount:mn}=H,mt=Me?A.get(Me).bytesPerElement:1,hr=Ve.get(z).currentProgram.getUniforms();for(let on=0;on<mn;on++)hr.setValue(D,"_gl_DrawID",on),bt.render(an[on]/mt,Le[on])}else bt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)bt.renderInstances(Ie,Dt,H.count);else if(G.isInstancedBufferGeometry){let an=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Le=Math.min(G.instanceCount,an);bt.renderInstances(Ie,Dt,Le)}else bt.render(Ie,Dt)};function Dn(w,I,G,z){if(L!==null&&w.isNodeMaterial)L.setObject(z,w);if(ue===!0)V.setState(w,G,!1);if(w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1)w.side=dn,w.needsUpdate=!0,Rs(w,I,z),w.side=hs,w.needsUpdate=!0,Rs(w,I,z),w.side=Ot;else Rs(w,I,z)}this.compile=function(w,I,G=null){if(G===null)G=w;if(L!==null)L.renderStart(w,I,G);if(E=pe.get(G),E.init(I),g.push(E),G.traverseVisible(function(H){if(H.isLight&&H.layers.test(I.layers)){if(E.pushLight(H),H.castShadow)E.pushShadow(H)}}),w!==G)w.traverseVisible(function(H){if(H.isLight&&H.layers.test(I.layers)){if(E.pushLight(H),H.castShadow)E.pushShadow(H)}});if(E.setupLights(),L!==null)L.updateLights(E.state.lightsArray);if(we=this.localClippingEnabled,ue=V.init(this.clippingPlanes,we),ue===!0)V.setGlobalState(this.clippingPlanes,I);if(L!==null)J.render(E.state.shadowsArray,G,I);let z=new Set;if(w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let me=H.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){let xe=me[Pe];Dn(xe,G,I,H),z.add(xe)}else Dn(me,G,I,H),z.add(me)}),E=g.pop(),L!==null)L.renderEnd();return z},this.compileAsync=function(w,I,G=null){let z=this.compile(w,I,G);return new Promise((H)=>{function me(){if(z.forEach(function(Pe){let Me=Ve.get(Pe).currentProgram;if(Me===void 0||Me.isReady())z.delete(Pe)}),z.size===0){H(w);return}setTimeout(me,10)}if($e.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let _l=null;function vm(w){if(_l)_l(w)}function wc(){dr.stop()}function Ec(){dr.start()}let dr=new np;if(dr.setAnimationLoop(vm),typeof self<"u")dr.setContext(self);this.setAnimationLoop=function(w){_l=w,Ce.setAnimationLoop(w),w===null?dr.stop():dr.start()},Ce.addEventListener("sessionstart",wc),Ce.addEventListener("sessionend",Ec),this.render=function(w,I){if(I!==void 0&&I.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(L!==null)L.renderStart(w,I);let G=Ce.enabled===!0&&Ce.isPresenting===!0,z=b!==null&&(B===null||G)&&b.begin(C,B);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(I.parent===null&&I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(Ce.enabled===!0&&Ce.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Ce.cameraAutoUpdate===!0)Ce.updateCamera(I);I=Ce.getCamera()}if(w.isScene===!0)w.onBeforeRender(C,w,I,B);if(E=pe.get(w,g.length),E.init(I),E.state.textureUnits=Ye.getTextureUnits(),g.push(E),Ae.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera)le.setFromArrayCamera(I);else te.setFromProjectionMatrix(Ae,hu,I.reversedDepth);if(we=this.localClippingEnabled,ue=V.init(this.clippingPlanes,we),v=fe.get(w,T.length),v.init(),T.push(v),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();if(Pe!==null)yl(Pe,I,-1/0,C.sortObjects)}if(yl(w,I,0,C.sortObjects),v.finish(),L!==null)L.updateLights(E.state.lightsArray);if(C.sortObjects===!0)v.sort(be,ct);if(tt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,tt)de.addToRenderList(v,w);if(this.info.autoReset===!0)this.info.reset();if(ue===!0)V.beginShadows();let H=E.state.shadowsArray;if(J.render(H,w,I),ue===!0)V.endShadows();if((z&&b.hasRenderPass())===!1){let Pe=v.opaque,xe=v.transmissive;if(E.setupLights(),I.isArrayCamera){let Me=I.cameras;if(xe.length>0)for(let ze=0,qe=Me.length;ze<qe;ze++){let ot=Me[ze];Ac(Pe,xe,w,ot)}if(tt)de.render(w);for(let ze=0,qe=Me.length;ze<qe;ze++){let ot=Me[ze];Tc(v,w,ot,ot.viewport)}}else{if(xe.length>0)Ac(Pe,xe,w,I);if(tt)de.render(w);Tc(v,w,I)}}if(B!==null&&Z===0)Ye.updateMultisampleRenderTarget(B),Ye.updateRenderTargetMipmap(B);if(z)b.end(C);if(w.isScene===!0)w.onAfterRender(C,w,I);if(oe.resetDefaultState(),ee=-1,X=null,g.pop(),g.length>0){if(E=g[g.length-1],Ye.setTextureUnits(E.state.textureUnits),ue===!0)V.setGlobalState(C.clippingPlanes,E.state.camera)}else E=null;if(T.pop(),T.length>0)v=T[T.length-1];else v=null;if(L!==null)L.renderEnd()};function yl(w,I,G,z){if(w.visible===!1)return;if(w.layers.test(I.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(I)}else if(w.isLight){if(E.pushLight(w),w.castShadow)E.pushShadow(w)}else if(w.isSprite){let Pe=I.isArrayCamera?le:te;if(!w.frustumCulled||w.intersectsFrustum(Pe)){if(z)Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ae);let xe=k.update(w),Me=w.material;if(Me.visible)v.push(w,xe,Me,G,Ne.z,null,I)}}else if(w.isMesh||w.isLine||w.isPoints){let Pe=I.isArrayCamera?le:te;if(!w.frustumCulled||w.intersectsFrustum(Pe)){let xe=k.update(w),Me=w.material;if(z){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Ne.copy(w.boundingSphere.center)}else{if(xe.boundingSphere===null)xe.computeBoundingSphere();Ne.copy(xe.boundingSphere.center)}Ne.applyMatrix4(w.matrixWorld).applyMatrix4(Ae)}if(Array.isArray(Me)){let ze=xe.groups;for(let qe=0,ot=ze.length;qe<ot;qe++){let Ie=ze[qe],st=Me[Ie.materialIndex];if(st&&st.visible)v.push(w,xe,st,G,Ne.z,Ie,I)}}else if(Me.visible)v.push(w,xe,Me,G,Ne.z,null,I)}}}let me=w.children;for(let Pe=0,xe=me.length;Pe<xe;Pe++)yl(me[Pe],I,G,z)}function Tc(w,I,G,z){let{opaque:H,transmissive:me,transparent:Pe}=w;if(E.setupLightsView(G),ue===!0)V.setGlobalState(C.clippingPlanes,G);if(z)he.viewport(K.copy(z));if(H.length>0)Da(H,I,G);if(me.length>0)Da(me,I,G);if(Pe.length>0)Da(Pe,I,G);he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ac(w,I,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Ie=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Bn(1,1,{generateMipmaps:!0,type:Ie?ci:$n,minFilter:ms,samples:Math.max(4,Ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let me=E.state.transmissionRenderTarget[z.id],Pe=z.viewport||K;me.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Me=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();if(C.setRenderTarget(me),C.getClearColor(j),ae=C.getClearAlpha(),ae<1)C.setClearColor(16777215,0.5);if(C.clear(),tt)de.render(G);let qe=C.toneMapping;C.toneMapping=ui;let ot=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(E.setupLightsView(z),ue===!0)V.setGlobalState(C.clippingPlanes,z);if(Da(w,G,z),Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let st=0,Dt=I.length;st<Dt;st++){let Tt=I[st],{object:bt,geometry:an,material:Le,group:mn}=Tt;if(Le.side===Ot&&bt.layers.test(z.layers)){let mt=Le.side;Le.side=dn,Le.needsUpdate=!0,Cc(bt,G,z,an,Le,mn),Le.side=mt,Le.needsUpdate=!0,Ie=!0}}if(Ie===!0)Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me)}if(C.setRenderTarget(xe,Me,ze),C.setClearColor(j,ae),ot!==void 0)z.viewport=ot;C.toneMapping=qe}function Da(w,I,G){let z=I.isScene===!0?I.overrideMaterial:null;for(let H=0,me=w.length;H<me;H++){let Pe=w[H],{object:xe,geometry:Me,group:ze}=Pe,qe=Pe.material;if(qe.allowOverride===!0&&z!==null)qe=z;if(xe.layers.test(G.layers))Cc(xe,I,G,Me,qe,ze)}}function Cc(w,I,G,z,H,me){if(L!==null&&H.isNodeMaterial)L.setObject(w,H);if(w.onBeforeRender(C,I,G,z,H,me),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(C,I,G,z,w,me),H.transparent===!0&&H.side===Ot&&H.forceSinglePass===!1)H.side=dn,H.needsUpdate=!0,C.renderBufferDirect(G,I,z,H,w,me),H.side=hs,H.needsUpdate=!0,C.renderBufferDirect(G,I,z,H,w,me),H.side=Ot;else C.renderBufferDirect(G,I,z,H,w,me);w.onAfterRender(C,I,G,z,H,me)}function Rc(w){let I=0;for(let G of w)if(G.texture!==null)I++;return I}function Rs(w,I,G){if(I.isScene!==!0)I=rt;let z=Ve.get(w),H=E.state.lights,me=E.state.shadowsArray,Pe=H.state.version,xe=ie.getParameters(w,H.state,me,I,G,E.state.lightProbeGridArray),Me=ie.getProgramCacheKey(xe),ze=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;let qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(z.envMap=Xt.get(w.envMap||z.environment,qe),z.envMapRotation=z.environment!==null&&w.envMap===null?I.environmentRotation:w.envMapRotation,ze===void 0)w.addEventListener("dispose",ye),ze=new Map,z.programs=ze,z.programVariants=new Map;let ot=ze.get(Me);if(ot!==void 0){if(z.currentProgram===ot&&z.lightsStateVersion===Pe)return Lc(w,xe),ot}else{if(xe.uniforms=ie.getUniforms(w),L!==null&&w.isNodeMaterial)L.build(w,G,xe);w.onBeforeCompile(xe,C),ot=ie.acquireProgram(xe,Me),ze.set(Me,ot),z.uniforms=xe.uniforms}let Ie=z.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ie.clippingPlanes=V.uniform;if(Lc(w,xe),z.needsLights=wm(w),z.lightsStateVersion=Pe,z.needsLights)Ie.ambientLightColor.value=H.state.ambient,Ie.sunLights.value=H.state.sun,Ie.sunLightShadows.value=H.state.sunShadow,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.sunShadowMatrix.value=H.state.sunShadowMatrix,Ie.sunShadowCascade.value=H.state.sunShadowCascade,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix;return z.numLightProbeGrids=Rc(E.state.lightProbeGridArray),z.currentProgram=ot,z.uniformsList=null,ot}function Sm(w,I,G,z,H){let me=Ve.get(w),Pe=me.currentProgram.id+","+z+","+H,xe=me.programVariants.get(Pe);if(xe===void 0)xe=Rs(w,I,G),me.programVariants.set(Pe,xe);else me.currentProgram=xe,me.uniformsList=null,me.outputColorSpace=z,me.toneMapping=H;return xe}function Pc(w){if(w.uniformsList===null){let I=w.currentProgram.getUniforms();w.uniformsList=ha.seqWithValue(I.seq,w.uniforms)}return w.uniformsList}function Lc(w,I){let G=Ve.get(w);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Mm(w,I,G,z,H){if(I.isScene!==!0)I=rt;Ye.resetTextureUnits();let me=I.fog,Pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,xe=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:lt.workingColorSpace,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ze=Xt.get(z.envMap||Pe,Me),qe=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ot=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ie=!!G.morphAttributes.position,st=!!G.morphAttributes.normal,Dt=!!G.morphAttributes.color,Tt=ui;if(z.toneMapped){if(B===null||B.isXRRenderTarget===!0)Tt=C.toneMapping}let bt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,an=bt!==void 0?bt.length:0,Le=Ve.get(z),mn=E.state.lights;if(ue===!0){if(we===!0||w!==X){let Rt=w===X&&z.id===ee;V.setState(z,w,Rt)}}let mt=!1,hr=!1;if(z.version===Le.__version){if(Le.needsLights&&Le.lightsStateVersion!==mn.state.version)mt=!0;else if(H.isBatchedMesh&&Le.batching===!1)mt=!0;else if(!H.isBatchedMesh&&Le.batching===!0)mt=!0;else if(H.isBatchedMesh&&Le.batchingColor===!0&&H._colorsTexture===null)mt=!0;else if(H.isBatchedMesh&&Le.batchingColor===!1&&H._colorsTexture!==null)mt=!0;else if(H.isInstancedMesh&&Le.instancing===!1)mt=!0;else if(!H.isInstancedMesh&&Le.instancing===!0)mt=!0;else if(H.isSkinnedMesh&&Le.skinning===!1)mt=!0;else if(!H.isSkinnedMesh&&Le.skinning===!0)mt=!0;else if(H.isInstancedMesh&&Le.instancingColor===!0&&H.instanceColor===null)mt=!0;else if(H.isInstancedMesh&&Le.instancingColor===!1&&H.instanceColor!==null)mt=!0;else if(H.isInstancedMesh&&Le.instancingMorph===!0&&H.morphTexture===null)mt=!0;else if(H.isInstancedMesh&&Le.instancingMorph===!1&&H.morphTexture!==null)mt=!0;else if(Le.envMap!==ze)mt=!0;else if(z.fog===!0&&Le.fog!==me)mt=!0;else if(Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==V.numPlanes||Le.numIntersection!==V.numIntersection))mt=!0;else if(Le.vertexAlphas!==qe)mt=!0;else if(Le.vertexTangents!==ot)mt=!0;else if(Le.morphTargets!==Ie)mt=!0;else if(Le.morphNormals!==st)mt=!0;else if(Le.morphColors!==Dt)mt=!0;else if(Le.morphTargetsCount!==an)mt=!0;else if(Le.numLightProbeGrids!==Rc(E.state.lightProbeGridArray))mt=!0;else if(Le.outputColorSpace!==xe||Le.toneMapping!==Tt)hr=!0}else mt=!0,Le.__version=z.version;let on=Le.currentProgram;if(mt===!0||hr===!0){if(on=hr===!0?Sm(z,I,H,xe,Tt):Rs(z,I,H),L&&z.isNodeMaterial)L.onUpdateProgram(z,on,Le)}let Na=!1,Vi=!1,pr=!1,dt=on.getUniforms(),$t=Le.uniforms;if(he.useProgram(on.program))Na=!0,Vi=!0,pr=!0;if(z.id!==ee)ee=z.id,Vi=!0;if(Na||X!==w){if(he.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();dt.setValue(D,"projectionMatrix",w.projectionMatrix),dt.setValue(D,"viewMatrix",w.matrixWorldInverse);let qt=dt.map.cameraPosition;if(qt!==void 0)qt.setValue(D,Be.setFromMatrixPosition(w.matrixWorld));if(Ft.logarithmicDepthBuffer)dt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)dt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0);if(X!==w)X=w,Vi=!0,pr=!0}if(Le.needsLights){if(mn.state.sunShadowMap.length>0)dt.setValue(D,"sunShadowMap",mn.state.sunShadowMap,Ye);if(mn.state.directionalShadowMap.length>0)dt.setValue(D,"directionalShadowMap",mn.state.directionalShadowMap,Ye);if(mn.state.spotShadowMap.length>0)dt.setValue(D,"spotShadowMap",mn.state.spotShadowMap,Ye);if(mn.state.pointShadowMap.length>0)dt.setValue(D,"pointShadowMap",mn.state.pointShadowMap,Ye)}if(H.isSkinnedMesh){dt.setOptional(D,H,"bindMatrix"),dt.setOptional(D,H,"bindMatrixInverse");let Rt=H.skeleton;if(Rt){if(Rt.boneTexture===null)Rt.computeBoneTexture();dt.setValue(D,"boneTexture",Rt.boneTexture,Ye)}}if(H.isBatchedMesh){if(dt.setOptional(D,H,"batchingTexture"),dt.setValue(D,"batchingTexture",H._matricesTexture,Ye),dt.setOptional(D,H,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",H._indirectTexture,Ye),dt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null)dt.setValue(D,"batchingColorTexture",H._colorsTexture,Ye)}let Xn=G.morphAttributes;if(Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)ke.update(H,G,on);if(Vi||Le.receiveShadow!==H.receiveShadow)Le.receiveShadow=H.receiveShadow,dt.setValue(D,"receiveShadow",H.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null)$t.envMapIntensity.value=I.environmentIntensity;if($t.dfgLUT!==void 0)$t.dfgLUT.value=Wv();if(Vi){if(dt.setValue(D,"toneMappingExposure",C.toneMappingExposure),Le.needsLights)bm($t,pr);if(me&&z.fog===!0)Q.refreshFogUniforms($t,me);if(Q.refreshMaterialUniforms($t,z,Ue,Oe,E.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Rt=S,qt=0;for(let si of E.state.lightProbeGridArray){if(si.texture===null)continue;Rt.textures[qt]=si.texture,Rt.min[qt]=si.boundingBox.min,Rt.max[qt]=si.boundingBox.max,Rt.resolution[qt]=si.resolution,Rt.intensity[qt]=si.intensity,qt++}for(let si in Rt)Rt[si].length=qt;$t.probesSH.value=Rt.textures,$t.probesMin.value=Rt.min,$t.probesMax.value=Rt.max,$t.probesResolution.value=Rt.resolution,$t.probesIntensity.value=Rt.intensity}ha.upload(D,Pc(Le),$t,Ye)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)ha.upload(D,Pc(Le),$t,Ye),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)dt.setValue(D,"center",H.center);if(dt.setValue(D,"modelViewMatrix",H.modelViewMatrix),dt.setValue(D,"normalMatrix",H.normalMatrix),dt.setValue(D,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Rt=z.uniformsGroups;for(let qt=0,si=Rt.length;qt<si;qt++){let Dc=Rt[qt];_e.update(Dc,on),_e.bind(Dc,on)}}return on}function bm(w,I){w.ambientLightColor.needsUpdate=I,w.sunLights.needsUpdate=I,w.sunLightShadows.needsUpdate=I,w.directionalLights.needsUpdate=I,w.directionalLightShadows.needsUpdate=I,w.pointLights.needsUpdate=I,w.pointLightShadows.needsUpdate=I,w.spotLights.needsUpdate=I,w.spotLightShadows.needsUpdate=I,w.rectAreaLights.needsUpdate=I,w.hemisphereLights.needsUpdate=I}function wm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(w,I,G){let z=Ve.get(w);if(z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Ve.get(w.texture).__webglTexture=I,Ve.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:G,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,I){let G=Ve.get(w);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(w,I=0,G=0){B=w,W=I,Z=G;let z=null,H=!1,me=!1;if(w){let xe=Ve.get(w);if(xe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(D.FRAMEBUFFER,xe.__webglFramebuffer),K.copy(w.viewport),Te.copy(w.scissor),ge=w.scissorTest,he.viewport(K),he.scissor(Te),he.setScissorTest(ge),ee=-1;return}else if(xe.__webglFramebuffer===void 0)Ye.setupRenderTarget(w);else if(xe.__hasExternalTextures)Ye.rebindTextures(w,Ve.get(w.texture).__webglTexture,Ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qe=w.depthTexture;if(xe.__boundDepthTexture!==qe){if(qe!==null&&Ve.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(w)}}let Me=w.texture;if(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)me=!0;let ze=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(ze[I]))z=ze[I][G];else z=ze[I];H=!0}else if(w.samples>0&&Ye.useMultisampledRTT(w)===!1)z=Ve.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(ze))z=ze[G];else z=ze;K.copy(w.viewport),Te.copy(w.scissor),ge=w.scissorTest}else K.copy(Qe).multiplyScalar(Ue).round(),Te.copy(Ge).multiplyScalar(Ue).round(),ge=ut;if(G!==0)z=O;if(he.bindFramebuffer(D.FRAMEBUFFER,z))he.drawBuffers(w,z);if(he.viewport(K),he.scissor(Te),he.setScissorTest(ge),H){let xe=Ve.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,xe.__webglTexture,G)}else if(me){let xe=I;for(let Me=0;Me<w.textures.length;Me++){let ze=Ve.get(w.textures[Me]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Me,ze.__webglTexture,G,xe)}}else if(w!==null&&G!==0){let xe=Ve.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,G)}ee=-1};function Ic(w){let I=Ve.get(w);if(I.__readFormat!==w.format||I.__readType!==w.type)I.__readFormat=w.format,I.__readType=w.type,I.__formatReadable=Ft.textureFormatReadable(w.format),I.__typeReadable=Ft.textureTypeReadable(w.type);return I}if(this.readRenderTargetPixels=function(w,I,G,z,H,me,Pe,xe=0){if(!(w&&w.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0)Me=Me[Pe];if(Array.isArray(Me))Me=Me[0];if(Me){let ze=he.getBoundFramebuffer(D.READ_FRAMEBUFFER);he.bindFramebuffer(D.READ_FRAMEBUFFER,Me);try{let qe=w.textures[xe],{format:ot,type:Ie}=qe;if(w.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+xe);let st=Ic(qe);if(st.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(I>=0&&I<=w.width-z&&(G>=0&&G<=w.height-H))D.readPixels(I,G,z,H,ne.convert(ot),ne.convert(Ie),me)}finally{he.bindFramebuffer(D.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,I,G,z,H,me,Pe,xe=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0)Me=Me[Pe];if(Array.isArray(Me))Me=Me[0];if(Me)if(I>=0&&I<=w.width-z&&(G>=0&&G<=w.height-H)){let ze=he.getBoundFramebuffer(D.READ_FRAMEBUFFER);he.bindFramebuffer(D.READ_FRAMEBUFFER,Me);let qe=w.textures[xe],{format:ot,type:Ie}=qe;if(w.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+xe);let st=Ic(qe);if(st.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),D.readPixels(I,G,z,H,ne.convert(ot),ne.convert(Ie),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(D.READ_FRAMEBUFFER,ze);let Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yh(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Dt),D.deleteSync(Tt),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,I=null,G=0){let z=Math.pow(2,-G),H=Math.floor(w.image.width*z),me=Math.floor(w.image.height*z),Pe=I!==null?I.x:0,xe=I!==null?I.y:0;Ye.setTexture2D(w,0),he.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,Pe,xe,H,me),he.unbindTexture()},this.copyTextureToTexture=function(w,I,G=null,z=null,H=0,me=0){let Pe,xe,Me,ze,qe,ot,Ie,st,Dt,Tt=w.isCompressedTexture?w.mipmaps[me]:w.image;if(G!==null)Pe=G.max.x-G.min.x,xe=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,ze=G.min.x,qe=G.min.y,ot=G.isBox3?G.min.z:0;else{let dt=Math.pow(2,-H);if(Pe=Math.floor(w.width*dt),xe=Math.floor(w.height*dt),w.isDataArrayTexture)Me=Tt.depth;else if(w.isData3DTexture)Me=Math.floor(Tt.depth*dt);else Me=1;ze=0,qe=0,ot=0}if(z!==null)Ie=z.x,st=z.y,Dt=z.z;else Ie=0,st=0,Dt=0;let bt=ne.convert(I.format),an=ne.convert(I.type),Le;if(I.isData3DTexture)Ye.setTexture3D(I,0),Le=D.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)Ye.setTexture2DArray(I,0),Le=D.TEXTURE_2D_ARRAY;else Ye.setTexture2D(I,0),Le=D.TEXTURE_2D;he.activeTexture(D.TEXTURE0),he.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),he.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),he.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let mn=he.getParameter(D.UNPACK_ROW_LENGTH),mt=he.getParameter(D.UNPACK_IMAGE_HEIGHT),hr=he.getParameter(D.UNPACK_SKIP_PIXELS),on=he.getParameter(D.UNPACK_SKIP_ROWS),Na=he.getParameter(D.UNPACK_SKIP_IMAGES);he.pixelStorei(D.UNPACK_ROW_LENGTH,Tt.width),he.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt.height),he.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),he.pixelStorei(D.UNPACK_SKIP_ROWS,qe),he.pixelStorei(D.UNPACK_SKIP_IMAGES,ot);let Vi=w.isDataArrayTexture||w.isData3DTexture,pr=I.isDataArrayTexture||I.isData3DTexture;if(w.isDepthTexture){let dt=Ve.get(w),$t=Ve.get(I),Xn=Ve.get(dt.__renderTarget),Rt=Ve.get($t.__renderTarget);he.bindFramebuffer(D.READ_FRAMEBUFFER,Xn.__webglFramebuffer),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let qt=0;qt<Me;qt++){if(Vi)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.get(w).__webglTexture,H,ot+qt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.get(I).__webglTexture,me,Dt+qt);D.blitFramebuffer(ze,qe,ze+Pe,qe+xe,Ie,st,Ie+Pe,st+xe,D.DEPTH_BUFFER_BIT,D.NEAREST)}he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Ve.has(w)){let dt=Ve.get(w),$t=Ve.get(I);he.bindFramebuffer(D.READ_FRAMEBUFFER,U),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,F);for(let Xn=0;Xn<Me;Xn++){if(Vi)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.__webglTexture,H,ot+Xn);else D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,H);if(pr)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,me,Dt+Xn);else D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,me);if(H!==0)D.blitFramebuffer(ze,qe,ze+Pe,qe+xe,Ie,st,Ie+Pe,st+xe,D.COLOR_BUFFER_BIT,D.NEAREST);else if(pr)D.copyTexSubImage3D(Le,me,Ie,st,Dt+Xn,ze,qe,Pe,xe);else D.copyTexSubImage2D(Le,me,Ie,st,ze,qe,Pe,xe)}he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(pr)if(w.isDataTexture||w.isData3DTexture)D.texSubImage3D(Le,me,Ie,st,Dt,Pe,xe,Me,bt,an,Tt.data);else if(I.isCompressedArrayTexture)D.compressedTexSubImage3D(Le,me,Ie,st,Dt,Tt.width,Tt.height,Me,bt,Tt.data);else D.texSubImage3D(Le,me,Ie,st,Dt,Pe,xe,Me,bt,an,Tt);else if(w.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,me,Ie,st,Pe,xe,bt,an,Tt.data);else if(w.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,me,Ie,st,Tt.width,Tt.height,bt,Tt.data);else D.texSubImage2D(D.TEXTURE_2D,me,Ie,st,Pe,xe,bt,an,Tt);if(he.pixelStorei(D.UNPACK_ROW_LENGTH,mn),he.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt),he.pixelStorei(D.UNPACK_SKIP_PIXELS,hr),he.pixelStorei(D.UNPACK_SKIP_ROWS,on),he.pixelStorei(D.UNPACK_SKIP_IMAGES,Na),me===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0)D.generateMipmap(Le);he.unbindTexture()},this.initRenderTarget=function(w){if(Ve.get(w).__webglFramebuffer===void 0)Ye.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Ye.setTextureCube(w,0);else if(w.isData3DTexture)Ye.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Ye.setTexture2DArray(w,0);else Ye.setTexture2D(w,0);he.unbindTexture()},this.resetState=function(){W=0,Z=0,B=null,he.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}var pa=376,Kn=()=>{pa=pa+1831565813|0;let e=Math.imul(pa^pa>>>15,1|pa);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},jn=(e)=>e[Math.floor(Kn()*e.length)],Ii=(e)=>(e+1)*2654435761>>>0,Et=xs.clamp,Di=(e)=>Math.atan2(Math.sin(e),Math.cos(e)),Gn=He.box,Sp=Math.max(...Gn.map(Math.abs)),Ss=(e,t,n=0)=>e>=Gn[0]-n&&e<=Gn[2]+n&&t>=Gn[1]-n&&t<=Gn[3]+n,Fr=Math.min(innerWidth,innerHeight)<700;function Mp(e,t,n){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let a=n[s],o=n[r];if(a[1]>t!==o[1]>t&&e<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0])i=!i}return i}var Ni=/^(motorway|trunk|primary|secondary|tertiary)/,Ui=3.1;for(let e of He.roads){let t=e.k.replace("_link",""),n=/_link$/.test(e.k);if(e.d){let i={primary:e.one?3:4,secondary:e.one?2:2,trunk:2,motorway:2},s=n?1:i[t]||(e.one?1:2),r=e.lanes||s;e.L=Math.max(1,e.one?r:Math.floor(r/2)),e.w=Math.max((e.one?e.L:e.L*2)*Ui,Ni.test(t)?7:5)}else e.w=e.k==="pedestrian"?5:e.k==="service"?4:2.4;if(e.b){e.len=0;for(let i=0;i<e.p.length-1;i++)e.len+=Math.hypot(e.p[i+1][0]-e.p[i][0],e.p[i+1][1]-e.p[i][1]);e.H=Math.min(1.7,e.len*0.07)}}var mi=He.roads.filter((e)=>e.d),ma=He.roads.filter((e)=>!e.d),Ku=ma.filter((e)=>e.k==="service");var bp={type:"change"},Qu={type:"start"},Ep={type:"end"},el=new gs,wp=new _n,Vv=Math.cos(70*xs.DEG2RAD),Jt=new P,Sn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ju=0.000001;class ec extends qo{constructor(e,t=null){super(e,t);if(this.state=xt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Un.ROTATE,MIDDLE:Un.DOLLY,RIGHT:Un.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new vn,this._lastTargetPosition=new P,this._quat=new vn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ur,this._sphericalDelta=new Ur,this._scale=1,this._panOffset=new P,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new P,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qv.bind(this),this._onPointerDown=Xv.bind(this),this._onPointerUp=Yv.bind(this),this._onContextMenu=eS.bind(this),this._onMouseWheel=$v.bind(this),this._onKeyDown=Kv.bind(this),this._onTouchStart=jv.bind(this),this._onTouchMove=Qv.bind(this),this._onMouseDown=Zv.bind(this),this._onMouseMove=Jv.bind(this),this._interceptControlDown=tS.bind(this),this._interceptControlUp=nS.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=xt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(bp),this.update(),this.state=xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===xt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Sn;else if(n>Math.PI)n-=Sn;if(i<-Math.PI)i+=Sn;else if(i>Math.PI)i-=Sn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=Jt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(el.origin.copy(this.object.position),el.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(el.direction))<Vv)this.object.lookAt(this.target);else wp.setFromNormalAndCoplanarPoint(this.object.up,this.target),el.intersectPlane(wp,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ju||this._lastTargetPosition.distanceToSquared(this.target)>ju)return this.dispatchEvent(bp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Sn/60*this.autoRotateSpeed*e;else return Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){if(this.screenSpacePanning===!0)Jt.setFromMatrixColumn(t,1);else Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt);Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Jt.copy(i).sub(this.target);let s=Jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new se,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Xv(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function qv(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Yv(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ep),this.state=xt.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Zv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Un.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=xt.DOLLY;break;case Un.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=xt.ROTATE}break;case Un.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=xt.PAN}break;default:this.state=xt.NONE}if(this.state!==xt.NONE)this.dispatchEvent(Qu)}function Jv(e){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function $v(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE)return;e.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ep)}function Kv(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function jv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1){this.state=xt.NONE;break}this._handleTouchStartRotate(e),this.state=xt.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1){this.state=xt.NONE;break}this._handleTouchStartPan(e),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=xt.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}if(this.state!==xt.NONE)this.dispatchEvent(Qu)}function Qv(e){switch(this._trackPointer(e),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=xt.NONE}}function eS(e){if(this.enabled===!1)return;e.preventDefault()}function tS(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function nS(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class tc extends cn{constructor(e=document.createElement("div")){super();this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new se(0.5,0.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){if(t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null)t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}}var Ms=new P,Tp=new ft,Ap=new ft,Cp=new P,Rp=new P;class nc{constructor(e={}){let t=this,n,i,s,r,a={objects:new WeakMap},o=e.element!==void 0?e.element:document.createElement("div");o.style.overflow="hidden",this.domElement=o,this.sortObjects=!0,this.getSize=function(){return{width:n,height:i}},this.render=function(d,m){if(d.matrixWorldAutoUpdate===!0)d.updateMatrixWorld();if(m.parent===null&&m.matrixWorldAutoUpdate===!0)m.updateMatrixWorld();if(Tp.copy(m.matrixWorldInverse),Ap.multiplyMatrices(m.projectionMatrix,Tp),f(d,d,m),this.sortObjects)u(d)},this.setSize=function(d,m){n=d,i=m,s=n/2,r=i/2,o.style.width=d+"px",o.style.height=m+"px"};function l(d){if(d.isCSS2DObject)d.element.style.display="none";for(let m=0,_=d.children.length;m<_;m++)l(d.children[m])}function f(d,m,_){if(d.visible===!1){l(d);return}if(d.isCSS2DObject){Ms.setFromMatrixPosition(d.matrixWorld),Ms.applyMatrix4(Ap);let x=Ms.z>=-1&&Ms.z<=1&&d.layers.test(_.layers)===!0,p=d.element;if(p.style.display=x===!0?"":"none",x===!0){d.onBeforeRender(t,m,_);let S=100*d.center.x,v=100*d.center.y;p.style.transformOrigin=`${S}% ${v}%`;let E=-d.rotation2D,T=Ms.x*s+s,g=-Ms.y*r+r;if(p.style.transform=`translate(${-S}%, ${-v}%) translate(${T}px, ${g}px) rotate(${E}rad)`,p.parentNode!==o)o.appendChild(p);d.onAfterRender(t,m,_)}let y={distanceToCameraSquared:c(_,d)};a.objects.set(d,y)}for(let x=0,p=d.children.length;x<p;x++)f(d.children[x],m,_)}function c(d,m){return Cp.setFromMatrixPosition(d.matrixWorld),Rp.setFromMatrixPosition(m.matrixWorld),Cp.distanceToSquared(Rp)}function h(d){let m=[];return d.traverseVisible(function(_){if(_.isCSS2DObject)m.push(_)}),m}function u(d){let m=h(d).sort(function(x,p){if(x.renderOrder!==p.renderOrder)return p.renderOrder-x.renderOrder;let y=a.objects.get(x).distanceToCameraSquared,S=a.objects.get(p).distanceToCameraSquared;return y-S}),_=m.length;for(let x=0,p=m.length;x<p;x++)m[x].element.style.zIndex=_-x}}}var xa=St("#stage"),Qn=St("#c"),Or=new $u({canvas:Qn,antialias:!0}),Pp=3200000,Lp=15.466666666666669;Or.shadowMap.enabled=!0;Or.shadowMap.type=po;var ir=new nc;ir.domElement.className="labels";xa.appendChild(ir.domElement);var at=new To,Ip=14937842;at.fog=new ia(Ip,150,1500);var It=new yn(55,1,0.2,9000),Bt=It.clone(),ht=new ec(It,Qn);ht.enableDamping=!0;ht.enablePan=!1;ht.mouseButtons={LEFT:Un.ROTATE,MIDDLE:Un.DOLLY,RIGHT:Un.ROTATE};at.add(new Ho(16777215,12174004,1.15));var An=new Vo(16773590,2.1),Dp=new P(-0.55,1,0.4).normalize();An.castShadow=!0;An.shadow.mapSize.set(Fr?1024:2048,Fr?1024:2048);An.shadow.bias=-0.0004;An.shadow.normalBias=0.25;An.shadow.camera.near=10;An.shadow.camera.far=1400;at.add(An,An.target);var Np=(()=>{let e=new zn(4200,24,14),t=e.attributes.position,n=[],i=new Fe(7846126),s=new Fe(Ip),r=new Fe;for(let o=0;o<t.count;o++)r.copy(s).lerp(i,Math.pow(Et(t.getY(o)/4200,0,1),0.6)),n.push(r.r,r.g,r.b);e.setAttribute("color",new Ze(n,3));let a=new it(e,new hn({vertexColors:!0,side:dn,fog:!1,depthWrite:!1,depthTest:!1}));return a.renderOrder=-50,a.frustumCulled=!1,at.add(a),a})(),Br=new it(new Pi(1,1).rotateX(-Math.PI/2),new Bo({opacity:0.24,depthWrite:!1}));Br.position.y=0.03;Br.receiveShadow=!0;Br.renderOrder=2;at.add(Br);var Cn=new ft,Fi=new vn,Wn=new P(0,1,0),nn=new P,Oi=new P,kt=new P,kr=new P;var Up=new Map,Kt=[],Op=[],ti=[],Fp=(e)=>{let t=e[0]+","+e[1],n=Up.get(t);if(!n)n={id:Kt.length,x:e[0],z:e[1],walk:[],car:[]},Up.set(t,n),Kt.push(n);return n},iS=(e)=>/_link$/.test(e)?8:/^(motorway|trunk|primary|secondary)/.test(e)?12:/^tertiary/.test(e)?10:6.5;for(let e of He.roads){let t=0;for(let n=0;n<e.p.length-1;n++){let i=Fp(e.p[n]),s=Fp(e.p[n+1]);if(i===s)continue;let r=Math.hypot(s.x-i.x,s.z-i.z),a=iS(e.k),o=t;t+=r;let l=(h,u,d,m)=>{let _={id:ti.length,a:h,b:u,len:r,road:e,ux:(u.x-h.x)/r,uz:(u.z-h.z)/r,v:a,sa:d,sb:m};return ti.push(_),_},f=l(i,s,o,t),c=l(s,i,t,o);if(Op.push(f),e.f!==0)i.walk.push(f),s.walk.push(c);if(e.c){if(i.car.push(f),(s.inc||(s.inc=[])).push(f),!e.one)s.car.push(c),(i.inc||(i.inc=[])).push(c);(i.nb||(i.nb=new Set)).add(s),(s.nb||(s.nb=new Set)).add(i)}}}var rS=40,ei=(e)=>Math.floor((e+Sp+200)/rS),Bp=new Map,ic=(e,t,n,i,s,r)=>{for(let a=ei(Math.min(t,i));a<=ei(Math.max(t,i));a++)for(let o=ei(Math.min(n,s));o<=ei(Math.max(n,s));o++){let l=a*1000+o,f=e.get(l);if(!f)e.set(l,f=[]);f.push(r)}};for(let e of Op)ic(Bp,e.a.x,e.a.z,e.b.x,e.b.z,e);var xi={seg:null,d:0,x:0,z:0};function Ct(e,t,n,i,s){let r=1/0;xi.seg=null;for(let a=ei(e-n);a<=ei(e+n);a++)for(let o=ei(t-n);o<=ei(t+n);o++){let l=Bp.get(a*1000+o);if(!l)continue;for(let f of l){if(i&&!i(f))continue;let c=Et(((e-f.a.x)*f.ux+(t-f.a.z)*f.uz)/f.len,0,1),h=f.a.x+(f.b.x-f.a.x)*c,u=f.a.z+(f.b.z-f.a.z)*c,d=Math.hypot(e-h,t-u),m=s?s(f,d):d;if(m<r&&d<=n)r=m,xi.seg=f,xi.d=d,xi.x=h,xi.z=u}}return xi.seg?xi:null}var tl=(e,t)=>e.road.H?e.road.H*Math.sin(Math.PI*Et(e.sa+(e.sb-e.sa)*t,0,e.road.len)/e.road.len):0,sS=(e)=>e.road.b;function nl(e,t){let n=Ct(e,t,14,sS,(s,r)=>r-s.road.w/2);if(!n||n.d>n.seg.road.w/2+(n.seg.road.d?2.6:0.4))return 0;let i=n.seg;return tl(i,Et(((e-i.a.x)*i.ux+(t-i.a.z)*i.uz)/i.len,0,1))}{let e=Kt.reduce((n,i)=>i.walk.length&&Math.hypot(i.x,i.z)<Math.hypot(n.x,n.z)?i:n,{x:1e9,z:1e9}),t=[e];e.main=!0;while(t.length){let n=t.pop();for(let i of n.walk)if(!i.b.main)i.b.main=!0,t.push(i.b)}}var il=Kt.filter((e)=>e.main),Bi=Kt.filter((e)=>e.car.length),jt=(e)=>e.road.f!==0&&e.a.main;function Rn(e,t){let n=Ct(e,t,80,jt);if(n)return Math.hypot(n.seg.a.x-e,n.seg.a.z-t)<Math.hypot(n.seg.b.x-e,n.seg.b.z-t)?n.seg.a:n.seg.b;return il.reduce((i,s)=>Math.hypot(s.x-e,s.z-t)<Math.hypot(i.x-e,i.z-t)?s:i)}var ga=11,rc=4,_a=[];{let e=Kt.filter((a)=>a.nb&&a.nb.size>2&&a.inc),t=new Map(e.map((a)=>[a,a])),n=(a)=>{while(t.get(a)!==a)a=t.get(a);return a};for(let a of e)for(let o of a.car)if(o.len<34&&t.has(o.b))t.set(n(a),n(o.b));let i=He.street.signal,s=i.map((a)=>{let o=null,l=32;for(let f of e){let c=Math.hypot(a[0]-f.x,a[1]-f.z);if(c<l)l=c,o=f}return o});for(let a=0;a<i.length;a++)for(let o=a+1;o<i.length;o++)if(s[a]&&s[o]&&Math.hypot(i[a][0]-i[o][0],i[a][1]-i[o][1])<50)t.set(n(s[a]),n(s[o]));let r=new Map;for(let a of e){let o=n(a);if(!r.has(o))r.set(o,{nodes:[],ph:[],ref:null,off:r.size*7.3%40,sig:!1,own:null,ownAt:0});a.box=r.get(o),a.box.nodes.push(a)}i.forEach((a,o)=>{if(_a[o]=s[o]?s[o].box:null,s[o])s[o].box.sig=!0});for(let a of r.values())for(let o of a.nodes)for(let l of o.inc){if(l.a.box===a)continue;if(a.ref===null)a.ref=Math.atan2(l.ux,l.uz);if(l.ph=(Math.round(Di(Math.atan2(l.ux,l.uz)-a.ref)/(Math.PI/2))%4+4)%4,!a.ph.includes(l.ph))a.ph.push(l.ph)}}function bs(e,t,n){if(e.ph.length<2)return"g";let i=(n/1000+e.off)%((ga+rc)*e.ph.length),s=Math.floor(i/(ga+rc)),r=i%(ga+rc);return e.ph[s]!==t||r>=ga?"r":r>=ga-2.5?"y":"g"}function sc(e,t,n){let i=Kt.length,s=new Float64Array(i).fill(1/0),r=Array(i).fill(null),a=[[0,e.id]],o=n==="car"?"car":"walk";s[e.id]=0;let l=(h)=>{let u=a.push(h)-1;while(u>0){let d=u-1>>1;if(a[d][0]<=a[u][0])break;[a[d],a[u]]=[a[u],a[d]],u=d}},f=()=>{let h=a[0],u=a.pop();if(a.length){a[0]=u;let d=0;for(;;){let m=d,_=2*d+1,x=_+1;if(_<a.length&&a[_][0]<a[m][0])m=_;if(x<a.length&&a[x][0]<a[m][0])m=x;if(m===d)break;[a[m],a[d]]=[a[d],a[m]],d=m}}return h};while(a.length){let[h,u]=f();if(h>s[u])continue;if(u===t.id)break;for(let d of Kt[u][o]){let m=h+(n==="car"?d.len/d.v:d.len*(d.road.k==="steps"?n==="bike"?30:1.5:1));if(m<s[d.b.id])s[d.b.id]=m,r[d.b.id]=d,l([m,d.b.id])}}if(!r[t.id])return null;let c=[];for(let h=r[t.id];h;h=r[h.a.id])c.push(h);return c.reverse()}var ki=(e)=>e.reduce((t,n)=>t+n.len,0),rn=sc,rl=null,rr={kind:"js",bytes:0,why:""};try{let e=await fetch("engine.wasm");if(!e.ok)throw Error("engine.wasm "+e.status);let t=await e.arrayBuffer(),{instance:n}=await WebAssembly.instantiate(t,{}),i=n.exports,s={walk:0,bike:1,car:2},r=["walk","car"],a=r.map((c)=>Kt.reduce((h,u)=>h+u[c].length,0));if(!i.setup(Kt.length,ti.length,a[0],a[1]))throw Error("no memory");let o=(c,h)=>new Int32Array(i.memory.buffer,c,h),l=(c,h)=>new Float64Array(i.memory.buffer,c,h);o(i.ptr(0,0),ti.length).set(ti.map((c)=>c.b.id)),o(i.ptr(1,0),ti.length).set(ti.map((c)=>c.a.id)),r.forEach((c,h)=>{let u=o(i.ptr(2,h),Kt.length+1),d=o(i.ptr(3,h),a[h]),m=0;Kt.forEach((_,x)=>{u[x]=m;for(let p of _[c])d[m++]=p.id}),u[Kt.length]=m});for(let c in s)l(i.ptr(4,s[c]),ti.length).set(ti.map((h)=>c==="car"?h.len/h.v:h.len*(h.road.k==="steps"?c==="bike"?30:1.5:1)));let f=o(i.ptr(5,0),Kt.length);rl=(c,h,u)=>{let d=i.route(c.id,h.id,s[u]);if(d<0)return null;let m=Array(d);for(let _=0;_<d;_++)m[_]=ti[f[_]];return m},rn=rl,rr.kind="wasm",rr.bytes=t.byteLength}catch(e){rr.why=String(e.message||e)}function ws(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=o;let f=0;for(let c=0;c<e.length;++c){let h=e[c],u=0,d=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;if(r[m]===void 0)r[m]=[];r[m].push(h.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;if(a[m]===void 0)a[m]=[];a[m].push(h.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(n)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,m,c),f+=m}}if(n){let c=0,h=[];for(let u=0;u<e.length;++u){let d=e[u].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+c);c+=e[u].attributes.position.count}l.setIndex(h)}for(let c in r){let h=kp(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in a){let h=a[c][0].length;if(h===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<h;++u){let d=[];for(let _=0;_<a[c].length;++_)d.push(a[c][_][u]);let m=kp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function kp(e){let t,n,i,s=-1,r=0;for(let f=0;f<e.length;++f){let c=e[f];if(t===void 0)t=c.array.constructor;if(t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=c.itemSize;if(n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=c.normalized;if(i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=c.isInterleavedBufferAttribute?On:c.gpuType;if(s===-1)s=h;if(s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*n}let a=new t(r),o=new un(a,n,i),l=0;for(let f=0;f<e.length;++f){let c=e[f];if(c.isInterleavedBufferAttribute){let h=l/n;for(let u=0,d=c.count;u<d;u++)for(let m=0;m<n;m++){let _=c.getComponent(u,m);o.setComponent(u+h,m,_)}}else a.set(c.array,l);l+=c.count*n}if(s!==void 0)o.gpuType=s;return o}var aS=new Float64Array(1),jE=new Int32Array(aS.buffer);var ac=(e)=>{let t=new tr;return e.forEach((n,i)=>i?t.lineTo(n[0],-n[1]):t.moveTo(n[0],-n[1])),t},zp=(e)=>new hn({color:e,side:Ot,depthWrite:!1,depthTest:!1});function ya(e,t,n){let i=[];for(let a of e)if(a.length>2)try{i.push(new Pr(ac(a)))}catch{}if(!i.length)return;let s=ws(i);s.rotateX(-Math.PI/2);let r=new it(s,zp(t));r.renderOrder=n-30,at.add(r)}var sr=(e,t,n,i,s,r)=>{let a=Math.hypot(i-t,s-n);if(!a)return;let o=-(s-n)/a*r,l=(i-t)/a*r;e.push(t+o,0,n+l,i+o,0,s+l,i-o,0,s-l,t+o,0,n+l,i-o,0,s-l,t-o,0,n-l)};function ni(e,t,n){if(!e.length)return null;let i=new Pt;i.setAttribute("position",new Ze(e,3));let s=new it(i,zp(t));return s.renderOrder=n-30,s.frustumCulled=!1,at.add(s),s}function zr(e,t,n,i=0){let s=[];for(let r of e){let a=r.w/2+i;for(let o=0;o<r.p.length-1;o++){let[l,f]=r.p[o],[c,h]=r.p[o+1],u=Math.hypot(c-l,h-f);if(!u)continue;let d=(c-l)/u*a*0.45,m=(h-f)/u*a*0.45;sr(s,l-d,f-m,c+d,h+m,a)}}return ni(s,t,n)}function va(e,t,n,i,s,r){let a=0,o=i+s;for(let l=0;l<t.length-1;l++){let[f,c]=t[l],[h,u]=t[l+1],d=Math.hypot(h-f,u-c);if(!d)continue;let m=(h-f)/d,_=(u-c)/d,x=f+_*n,p=c-m*n;for(let y=0;y<d;){let S=a<i,v=Math.min(d-y,(S?i:o)-a);if(S)sr(e,x+m*y,p+_*y,x+m*(y+v),p+_*(y+v),r);y+=v,a=(a+v)%o}}}var Hp=new it(new Pi(14000,14000).rotateX(-Math.PI/2),new hn({color:15133151,depthWrite:!1,depthTest:!1}));Hp.renderOrder=-40;at.add(Hp);ya(He.grounds.filter((e)=>e.c==="p").map((e)=>e.p),14342607,1);ya(He.grounds.filter((e)=>e.c==="g").map((e)=>e.p),12376998,2);ya(He.parks,11589274,2);ya(He.water.map((e)=>e.p),7320520,3);zr(He.canals.map((e)=>({p:e.p,w:e.k==="canal"||e.k==="river"?14:4})),7320520,3);zr(mi,13619142,4,2.4);zr(ma.filter((e)=>e.k!=="service"),14209728,5);zr(Ku,13619142,5,0.5);zr(Ku,9146764,6);zr(mi,6252643,6);{let e=[],t=[];for(let s of mi){if(!Ni.test(s.k)||/_link$/.test(s.k))continue;if(!s.one)va(t,s.p,0,1,0,0.11);for(let r=1;r<s.L;r++)for(let a of s.one?[1]:[1,-1])va(e,s.p,a*(s.one?(r-s.L/2)*Ui:r*Ui),3,6,0.08)}let n=[],i=[];for(let s of mi)if(Ni.test(s.k))for(let r of[1,-1])va(n,s.p,r*(s.w/2+0.1),1,0,0.14),va(i,s.p,r*(s.w/2+0.1),1,1,0.14);ni(n,15921900,7),ni(i,2830381,7.5),ni(t,15123002,7),ni(e,15921900,7)}{let e=[];for(let[t,n]of He.street.crossing){let i=Ct(t,n,4,(o)=>o.road.c);if(!i)continue;let{ux:s,uz:r}=i.seg,a=i.seg.road.w;for(let o=-a/2+0.5;o<=a/2-0.5;o+=1.1){let l=i.x+r*o,f=i.z-s*o;sr(e,l-s*1.6,f-r*1.6,l+s*1.6,f+r*1.6,0.28)}}ni(e,16053486,8)}var Gp=new Map;{let e=[15985367,16183783,15326403,15917001,14674140,14542574,15784403,15131354,16447214,15390648].map((_)=>new Fe(_)),t=[12170410,11117466,12761517,10133667,11563098,9409935].map((_)=>new Fe(_)),n=new Fe(16511452),i=new Fe(13129003),s=[],r=[],a=[],o=[],l=[];He.buildings.forEach((_,x)=>{let p=_.p;if(p.length<3)return;let y=0;for(let O=0,U=p.length-1;O<p.length;U=O++)y+=p[U][0]*p[O][1]-p[O][0]*p[U][1];if(y<0)p=p.slice().reverse();let S=Ii(x),v=_.h||(_.t?12:_.k==="h"?6.4:_.k==="r"?3.6:_.k==="a"?19.2:3.2*(2+S%3));_.hh=v;let E=_.t?n:e[S%e.length],T=_.t?i:t[(S>>>5)%t.length],g=Math.max(1,Math.round(v/3.2));for(let O=0;O<p.length;O++){let U=p[O],F=p[(O+1)%p.length],W=F[0]-U[0],Z=F[1]-U[1],B=Math.hypot(W,Z);if(B<0.05)continue;let ee=Z/B,X=-W/B,K=B<2.2?0.14:Math.max(1,Math.round(B/3.2)),Te=[[U,0,0,0],[U,v,0,g],[F,v,K,g],[U,0,0,0],[F,v,K,g],[F,0,K,0]];for(let[ge,j,ae,Re]of Te)s.push(ge[0],j,ge[1]),r.push(ee,0,X),a.push(ae,Re),o.push(E.r,E.g,E.b)}try{let O=new Pr(ac(p));O.rotateX(-Math.PI/2),O.translate(0,v,0),O.deleteAttribute("uv");let U=new Float32Array(O.attributes.position.count*3);for(let F=0;F<U.length;F+=3)U[F]=T.r,U[F+1]=T.g,U[F+2]=T.b;O.setAttribute("color",new un(U,3)),l.push(O)}catch{}let b=1e9,C=-1e9,N=1e9,L=-1e9;for(let O of p)b=Math.min(b,O[0]),C=Math.max(C,O[0]),N=Math.min(N,O[1]),L=Math.max(L,O[1]);ic(Gp,b,N,C,L,_)});let f=document.createElement("canvas");f.width=f.height=128;let c=f.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,128,128),c.fillStyle="#d9d5cc",c.fillRect(0,122,128,6),c.fillStyle="#e9e6de",c.fillRect(26,28,76,72),c.fillStyle="#56687a",c.fillRect(31,33,66,62),c.fillStyle="#7d8fa1",c.fillRect(31,33,66,20),c.fillStyle="#e9e6de",c.fillRect(62,33,4,62);let h=new Po(f);h.wrapS=h.wrapT=mo,h.colorSpace=wo,h.anisotropy=4;let u=new Pt;u.setAttribute("position",new Ze(s,3)),u.setAttribute("normal",new Ze(r,3)),u.setAttribute("uv",new Ze(a,2)),u.setAttribute("color",new Ze(o,3));let d=new it(u,new Nt({map:h,vertexColors:!0,side:Ot})),m=new it(ws(l),new Nt({vertexColors:!0}));for(let _ of[d,m])_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,at.add(_)}function Pn(e,t){let n=Gp.get(ei(e)*1000+ei(t));if(!n)return null;for(let i of n)if(Mp(e,t,i.p))return i;return null}function ii(e,t){let n=Ct(e,t,24,jt,(i,s)=>s-i.road.w/2);if(!n)return!1;if(n.d<=1.6)return!0;return n.d-n.seg.road.w/2<=3.2&&!Pn(e,t)}{let e=[],t=[],n=[],i=[],s=(a,o,l,f,c,h,u,d=0,m=0)=>{let _=(v,E,T,g)=>[v.x+v.nx*T,E+g,v.z+v.nz*T],x=_(o,f,h,d),p=_(o,f,u,m),y=_(l,c,h,d),S=_(l,c,u,m);a.push(...x,...y,...S,...x,...S,...p)};for(let a of He.roads){if(!a.b||a.len<3)continue;let o=[],l=0;for(let u=0;u<a.p.length-1;u++){let[d,m]=a.p[u],[_,x]=a.p[u+1],p=Math.hypot(_-d,x-m);if(!p)continue;let y=Math.max(1,Math.ceil(p/1.5));for(let S=u?1:0;S<=y;S++)o.push({x:d+(_-d)*S/y,z:m+(x-m)*S/y,nx:(x-m)/p,nz:-(_-d)/p,s:l+p*S/y});l+=p}let f=a.w/2,c=f+(a.d?2.4:0.3),h=(u)=>a.H*Math.sin(Math.PI*u.s/a.len)+0.05;for(let u=0;u<o.length-1;u++){let d=o[u],m=o[u+1],_=h(d),x=h(m);if(s(e,d,m,_,x,c,-c),a.d)s(t,d,m,_,x,f,-f,0.03,0.03);for(let p of[1,-1])s(e,d,m,_,x,p*c,p*c,0,-0.9),s(n,d,m,_,x,p*c,p*c,1,0.82),s(n,d,m,_,x,p*c,p*c,0.55,0.45);if(u%2===0)for(let p of[1,-1])i.push([d.x+d.nx*p*c,_,d.z+d.nz*p*c])}}let r=(a,o)=>{if(!a.length)return;let l=new Pt;l.setAttribute("position",new Ze(a,3)),l.computeVertexNormals();let f=new it(l,new Nt({color:o,side:Ot}));f.castShadow=!0,f.frustumCulled=!1,at.add(f)};if(r(e,14276299),r(t,6252643),r(n,16250608),i.length){let a=new Qi(new vt(0.16,1.1,0.16).translate(0,0.55,0),new Nt({color:16250608}),i.length),o=new ft;i.forEach((l,f)=>a.setMatrixAt(f,o.makeTranslation(l[0],l[1],l[2]))),a.castShadow=!0,a.frustumCulled=!1,at.add(a)}}var oc=()=>{};function Hr(e,t,n,i,s=!0){if(!n.length)return null;let r=new Qi(e,t,n.length);return n.forEach((a,o)=>{i(a,o),r.setMatrixAt(o,Cn)}),r.castShadow=s,r.frustumCulled=!1,at.add(r),r}{let e=(u)=>0.8+Ii(u)%60/100;Hr(new Tn(0.16,0.24,3,6).translate(0,1.5,0),new Nt({color:8018492}),He.trees,(u,d)=>Cn.compose(nn.set(u[0],0,u[1]),Fi.identity(),Oi.setScalar(e(d))));let t=Hr(new la(2.3,1).translate(0,4.4,0),new Nt({color:16777215}),He.trees,(u,d)=>Cn.compose(nn.set(u[0],0,u[1]),Fi.setFromAxisAngle(Wn,d),Oi.setScalar(e(d)))),n=[6265429,7055711,5212749,8106600].map((u)=>new Fe(u));if(t)He.trees.forEach((u,d)=>t.setColorAt(d,n[Ii(d)%4]));let i=(u)=>{let d=Ct(u[0],u[1],14,(x)=>x.road.c);if(!d)return u;let m=Math.hypot(u[0]-d.x,u[1]-d.z)||1,_=d.seg.road.w/2+1;return d.d>_?u:[d.x+(d.d<0.3?d.seg.uz:(u[0]-d.x)/m)*_,d.z+(d.d<0.3?-d.seg.ux:(u[1]-d.z)/m)*_]},s=He.street.signal.map(i),r=He.street.bus.map(i),a=new Nt({color:2897201}),o=(u)=>Cn.compose(nn.set(u[0],0,u[1]),Fi.identity(),Oi.setScalar(1));Hr(new Tn(0.08,0.1,5,6).translate(0,2.5,0),a,s,o),Hr(new vt(0.38,1.1,0.38).translate(0,4.7,0),a,s,o);let l=s.map((u,d)=>{let m=_a[d],_=null,x=1e9;if(m){for(let p of m.nodes)for(let y of p.inc)if(y.ph!==void 0){let S=Et(((u[0]-y.a.x)*y.ux+(u[1]-y.a.z)*y.uz)/y.len,0,1),v=Math.hypot(u[0]-y.a.x-y.ux*y.len*S,u[1]-y.a.z-y.uz*y.len*S);if(v<x)x=v,_=y.ph}}return{cl:m,ph:_,was:""}}),f={r:[5.05,16730685],y:[4.7,16761395],g:[4.35,4054126]},c=new Fe(3093810),h=new Fe;for(let u in f){let d=Hr(new zn(0.13,8,6).translate(0,f[u][0],0),new hn({color:16777215}),s,(m)=>Cn.compose(nn.set(m[0],0,m[1]),Fi.identity(),Oi.set(1.6,1,1.6)),!1);if(f[u].push(d),d)s.forEach((m,_)=>d.setColorAt(_,c))}oc=(u)=>l.forEach((d,m)=>{let _=d.ph===null?"g":bs(d.cl,d.ph,u);if(_===d.was)return;d.was=_;for(let x in f){let p=f[x][2];p.setColorAt(m,x===_?h.set(f[x][1]):c),p.instanceColor.needsUpdate=!0}}),Hr(new Tn(0.05,0.05,2.9,6).translate(0,1.45,0),new Nt({color:9080716}),r,o),Hr(new vt(0.7,0.55,0.07).translate(0,2.75,0),new Nt({color:2777016}),r,(u,d)=>Cn.compose(nn.set(u[0],0,u[1]),Fi.setFromAxisAngle(Wn,d*1.3),Oi.setScalar(1)))}var Ee={view:"follow",tour:!0,speed:1,settle:0,car:null,drag:!1},Mn=new Set,gn={f:0,t:0,run:!1},re={stage:"off",rider:null,who:null,bus:null,path:null,cum:[],total:0,next:1,tag:null,steps:[]};var oS=["l-me","l-go","l-mkt","l-key","l-gate","l-road"],lc=new Map,Wp=[];function ar(e,t,n,i,s,r){let a=document.createElement("div");a.className=t,a.textContent=e;let o=new tc(a);if(o.position.set(n,i,s),o.userData.lim=r,at.add(o),r)Wp.push(o);return o}for(let e of He.places){let t=e.n==="ตลาดนางเลิ้ง",n=e.k==="ours";ar(e.n,n?"l-gate l-key l-mkt l-ours":t?"l-gate l-key l-mkt":"l-gate",e.at[0],n?(Pn(e.at[0],e.at[1])?.hh||6)+4:t?17:e.k==="bridge"?7:15,e.at[1],t||n?5000:650)}var sl=(e,t,n,i)=>{let s=new Map;for(let r of e)if(r.n)s.set(r.n,(s.get(r.n)||[]).concat(r.p));for(let[r,a]of s){let o=a.reduce((c,h)=>c+h[0],0)/a.length,l=a.reduce((c,h)=>c+h[1],0)/a.length,f=a.reduce((c,h)=>Math.hypot(h[0]-o,h[1]-l)<Math.hypot(c[0]-o,c[1]-l)?h:c);if(Ss(f[0],f[1],-40))ar(r,t,f[0],n,f[1],i)}},Vp=/^คลอง(ผดุงกรุงเกษม|มหานาค)$/,Xp=[...He.canals,...He.water].filter((e)=>/^คลอง/.test(e.n));sl(Xp.filter((e)=>Vp.test(e.n)),"l-gate l-key l-water",4,2500);sl(Xp.filter((e)=>!Vp.test(e.n)),"l-gate l-water",4,500);sl(mi.filter((e)=>Ni.test(e.k)&&!/_link$/.test(e.k)),"l-road",5,1300);sl(He.roads.filter((e)=>!Ni.test(e.k)),"l-road l-soi",4,300);var fc=-1e9;function qp(e){if(e-fc<200&&e>=fc)return;fc=e;let t=[],n=ir.domElement.clientWidth,i=ir.domElement.clientHeight,s=Ee.view==="map"?1:0.4;for(let a of Wp)a.visible=Bt.position.distanceTo(a.position)<a.userData.lim*(a.userData.lim>2000?1:s);at.traverseVisible((a)=>{if(!a.isCSS2DObject)return;let o=a.element;if(nn.setFromMatrixPosition(a.matrixWorld).project(Bt),nn.z>1||Math.abs(nn.x)>1.1||Math.abs(nn.y)>1.1)return;if(Ee.view!=="map"&&!o.classList.contains("l-me")&&!o.classList.contains("l-go")&&!o.classList.contains("l-ours")){let u=Bt.position,d=kr.setFromMatrixPosition(a.matrixWorld),m=!1;for(let _=1;_<16&&!m;_++){let x=_/16,p=Pn(u.x+(d.x-u.x)*x,u.z+(d.z-u.z)*x);if(p&&u.y+(d.y-u.y)*x<p.hh)m=!0}if(m){o.classList.add("hid");return}}let l=o.className.replace(" hid","")+"|"+o.textContent.length+"|"+innerWidth;if(!lc.has(l)&&o.offsetWidth)lc.set(l,[o.offsetWidth,o.offsetHeight]);let[f,c]=lc.get(l)||[70,22],h=oS.findIndex((u)=>o.classList.contains(u));t.push({el:o,w:f,h:c,rank:h<0?9:h,x:nn.x*n/2,y:-nn.y*i/2,far:nn.z})}),t.sort((a,o)=>a.rank-o.rank||a.far-o.far);let r=[];for(let a of t){let o=r.some((l)=>Math.abs(l.x-a.x)<(l.w+a.w)/2+3&&Math.abs(l.y-a.y)<(l.h+a.h)/2+3);if(a.el.classList.toggle("hid",o),!o)r.push(a)}}var uc={walk:1.5,run:4.2,bike:6.5},Sa={skin:[15911328,14724222,13209442,16177080],shirt:[15026235,15775538,3116891,4161488,9329600,15895100,16777215,2071208],pants:[3096150,4868682,7032634,3038282,8030100],hair:[1907224,3089436,4863268,10132122]};function lS(e){let t=new en,n=(p)=>new Nt({color:p}),i=n(e.skin),s=n(e.shirt),r=n(e.pants),a=n(e.hair),o=n(2763306),l=(p,y,S,v,E)=>{let T=new it(p,y);return T.position.set(S,v,E),T.castShadow=!0,T},f=new en,c=new en;c.position.y=0.86,f.add(c),t.add(f),c.add(l(new _s(0.23,0.4,4,10),s,0,0.28,0));let h=new en;h.position.set(0,0.88,0.02),h.add(l(new zn(0.28,16,12),i,0,0,0),l(new zn(0.295,16,10,0,Math.PI*2,0,Math.PI*0.52),a,0,0.02,-0.03));for(let p of[-0.1,0.1])h.add(l(new zn(0.04,8,6),o,p,0,0.255));if(e.cap)h.add(l(new Tn(0.3,0.3,0.1,14),s,0,0.2,0),l(new vt(0.36,0.04,0.24),s,0,0.16,0.3));if(e.bag)c.add(l(new vt(0.34,0.42,0.18),n(e.bag),0,0.3,-0.27));c.add(h);let u=(p,y,S,v,E,T)=>{let g=new en;if(g.position.set(p,y,0),g.add(l(new _s(v,S,3,8),E,0,-S/2-v*0.4,0)),T)g.add(l(new vt(0.15,0.1,0.28),o,0,-S-v-0.08,0.06));else g.add(l(new zn(v*1.15,8,6),i,0,-S-v,0));return g},d=u(-0.12,0.84,0.62,0.095,r,!0),m=u(0.12,0.84,0.62,0.095,r,!0),_=u(-0.32,0.5,0.4,0.07,s),x=u(0.32,0.5,0.4,0.07,s);return f.add(d,m),c.add(_,x),t.scale.setScalar(1.2),{g:t,body:f,upper:c,head:h,legL:d,legR:m,armL:_,armR:x}}function fS(e){let t=new en,n=(l)=>new Nt({color:l}),i=n(e),s=n(2236962),r=(l,f,c,h)=>{let u=new P(...l),d=new P(...f),m=new it(new Tn(c,c,u.distanceTo(d),6),h);m.position.copy(u).add(d).multiplyScalar(0.5),m.quaternion.setFromUnitVectors(Wn,d.clone().sub(u).normalize()),m.castShadow=!0,t.add(m)},a=[0.56,-0.56].map((l)=>{let f=new en;f.position.set(0,0.36,l);let c=new it(new fa(0.33,0.035,6,20).rotateY(Math.PI/2),s);return c.castShadow=!0,f.add(c,new it(new vt(0.02,0.62,0.03),i),new it(new vt(0.02,0.03,0.62),i)),t.add(f),f});r([0,0.36,-0.56],[0,0.95,-0.22],0.03,i),r([0,0.95,-0.22],[0,0.98,0.42],0.03,i),r([0,0.45,0.02],[0,0.95,-0.22],0.03,i),r([0,0.45,0.02],[0,0.98,0.42],0.03,i),r([0,0.36,-0.56],[0,0.45,0.02],0.03,i),r([0,0.36,0.56],[0,1.12,0.4],0.03,i),r([-0.26,1.12,0.4],[0.26,1.12,0.4],0.025,s);let o=new it(new vt(0.16,0.06,0.3),s);return o.position.set(0,1,-0.24),t.add(o),t.scale.setScalar(1.2),{g:t,wheels:a}}var Ln=[];function cc(e,t,n){let i={skin:Sa.skin[Ii(n)%4],shirt:Sa.shirt[n%8],pants:Sa.pants[Ii(n+3)%5],hair:Sa.hair[Ii(n+7)%4],cap:n%3===1,bag:n%4===0?3497114:0},s={id:n,x:e.x,z:e.z,ang:Kn()*6.28,mode:t,v:0,node:e,path:null,i:0,auto:!0,wait:0,ph:Kn()*6,dist:0,jit:(Kn()-0.5)*1.2,goal:null,person:lS(i),bike:fS(Sa.shirt[(n+3)%8])};return s.grp=new en,s.grp.add(s.person.g,s.bike.g),at.add(s.grp),Ln.push(s),s}function Yp(e,t){let{person:n,v:i}=e,s=e.mode==="bike",r=1-Math.exp(-t*10);e.bike.g.visible=s;let a=0,o=0,l=0,f=0,c=0,h=0;if(s){e.ph+=i*t*1.5,a=0.5,c=-1,l=0.5,h=-1.05;for(let d of e.bike.wheels)d.rotation.x+=i*t/0.4}else if(i>0.1){let d=i>2.6;e.ph+=i*t*(d?2.3:4.1),a=d?0.95:0.55,o=d?1:0.5,l=d?0.2:0.03,f=d?0.09:0.035,h=d?-0.25:0}let u=Math.sin(e.ph);n.legL.rotation.x+=(c+u*a-n.legL.rotation.x)*r,n.legR.rotation.x+=(c-u*a-n.legR.rotation.x)*r,n.armL.rotation.x+=(h-u*o-n.armL.rotation.x)*r,n.armR.rotation.x+=(h+u*o-n.armR.rotation.x)*r,n.upper.rotation.x+=(l-n.upper.rotation.x)*r,n.head.rotation.x=-n.upper.rotation.x*0.8,n.body.position.y+=((s?0.2:Math.abs(u)*f)-n.body.position.y)*r,n.body.position.z+=((s?-0.2:0)-n.body.position.z)*r,e.y=nl(e.x,e.z),e.grp.position.set(e.x,e.y,e.z),e.grp.rotation.y=e.ang}var or=new it(new nr(1.3,1.9,32).rotateX(-Math.PI/2),new hn({color:2056127,transparent:!0,opacity:0.9,depthWrite:!1,depthTest:!1,side:Ot}));or.renderOrder=-1;or.visible=!1;at.add(or);var Ma=ar("","l-go",0,4,0);Ma.visible=!1;var Gr=new it(new nr(0.75,1,32).rotateX(-Math.PI/2),new hn({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:Ot}));Gr.renderOrder=-1;at.add(Gr);var Es=ar("ตัวเรา","l-me",0,0,0);var zi=(e,t,n,i)=>{e=e.index?e.toNonIndexed():e,e.deleteAttribute("uv");let s=e.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=t,r[a*3+1]=n,r[a*3+2]=i;return e.setAttribute("color",new un(r,3)),e},zt=(e,t,n,i,s,r,a)=>zi(new vt(e,t,n).translate(i,s,r),...a),dc=(e,t,n)=>e.flatMap((i)=>[n,-n].map((s)=>zi(new Tn(t,t,0.35,12).rotateX(Math.PI/2).translate(i,t,s),0.07,0.07,0.07))),Ts=[1,1,1],gi=[0.1,0.14,0.13],uS=[0.8,0.82,0.8],al=[1,1,0.8],ol=[0.9,0.1,0.1],ll=(e,t=1)=>ws(e).rotateY(-Math.PI/2).scale(t,t,t),Zp=()=>ll([zt(1.7,2,2.2,2.7,1.6,0,Ts),zt(0.1,0.8,1.9,3.56,2.1,0,gi),zt(1,0.7,2.24,2.9,2.1,0,gi),zt(5,2.3,2.3,-0.8,2.15,0,uS),zt(6.8,0.3,1.8,0,0.75,0,gi),zt(0.08,0.25,1.9,3.57,0.95,0,al),zt(0.08,0.25,1.9,-3.32,0.95,0,ol),...dc([2.5,-1.4,-2.4],0.5,1)]),Jp=()=>ll([zt(9,2.5,2.4,0,1.75,0,Ts),zt(8.3,0.85,2.44,-0.1,2.25,0,gi),zt(0.1,1.3,2.1,4.48,2.05,0,gi),zt(0.08,0.25,2,4.52,0.85,0,al),zt(0.08,0.3,2,-4.52,0.95,0,ol),...dc([3,-2.8],0.5,1.05)]),$p=()=>ll([zt(4.8,0.65,1.8,0,0.75,0,Ts),zt(1.3,0.75,1.65,0.85,1.4,0,Ts),zt(0.08,0.55,1.5,1.5,1.45,0,gi),zt(1,0.45,1.68,0.85,1.5,0,gi),zt(2.7,0.14,1.85,-1.1,2.2,0,Ts),zt(2.5,0.5,1.7,-1.1,1.35,0,[0.85,0.8,0.7]),...[[0.15,0.85],[0.15,-0.85],[-2.35,0.85],[-2.35,-0.85]].map(([e,t])=>zt(0.09,1.1,0.09,e,1.65,t,Ts)),zt(0.08,0.2,1.5,2.42,0.8,0,al),zt(0.08,0.2,1.5,-2.42,0.8,0,ol),...dc([1.5,-1.5],0.4,0.85)]);function Kp(){let e=new tr;return[[-2.25,0.3],[2.25,0.3],[2.3,0.8],[1.45,0.98],[0.65,1.5],[-1.15,1.5],[-1.95,1.02],[-2.3,0.92]].forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),ll([zi(new oa(e,{depth:1.8,bevelEnabled:!1}).translate(0,0,-0.9),1,1,1),zi(new vt(1.7,0.4,1.86).translate(-0.25,1.2,0),...gi),zi(new vt(0.75,0.05,1.6).rotateZ(-0.58).translate(1.06,1.25,0),...gi),zi(new vt(0.85,0.05,1.6).rotateZ(0.54).translate(-1.56,1.27,0),...gi),zi(new vt(0.08,0.2,1.5).translate(2.29,0.66,0),...al),zi(new vt(0.08,0.18,1.5).translate(-2.29,0.8,0),...ol),...[[1.4,0.9],[1.4,-0.9],[-1.4,0.9],[-1.4,-0.9]].map(([t,n])=>zi(new Tn(0.37,0.37,0.3,14).rotateX(Math.PI/2).translate(t,0.37,n),0.07,0.07,0.07))])}var im=Fr?22:40,Ut=[],lr={car:{n:"รถเก๋ง",geo:Kp,share:0.6,len:4.6,half:0.95},truck:{n:"รถบรรทุก",geo:Zp,share:0.12,len:7,half:1.2,paint:[16777215,4161464,14725692,5934938]},bus:{n:"รถเมล์",geo:Jp,share:0.1,len:9.1,half:1.25,paint:[15722450,8369109,15234874]},songthaew:{n:"รถสองแถว",geo:$p,share:0.18,len:4.9,half:0.95,paint:[13120043]}},jp=Object.values(lr).flatMap((e)=>Array(Math.round(e.share*50)).fill(e)),cS=(e)=>jp[e*17%jp.length];for(let e of Object.values(lr))e.used=0,e.mesh=new Qi(e.geo(),new Nt({vertexColors:!0}),im),e.mesh.frustumCulled=!1,e.mesh.castShadow=!0,at.add(e.mesh);var dS=[16777215,14673121,4872786,13191754,4161464,15722450,10725798,14725692],Ta=(e,t)=>e.road.one?((e.road.L-1)/2-t)*Ui:(e.road.L-0.5-t)*Ui,rm=Bi.filter((e)=>!Ss(e.x,e.z,-40)),Qp=rm.filter((e)=>e.car.length),em=rm.filter((e)=>e.inc);function sm(e){for(let t=0;t<6;t++){let n=rn(e.node,jn(em.length?em:Bi),"car");if(n&&n.length>1){e.path=n,e.i=0,e.d=0;return}}e.node=jn(Bi),e.path=null}var Wr=(e)=>{let t=e.path[e.i],n=e.d/t.len;e.ux=t.ux,e.uz=t.uz,e.ix=t.a.x+(t.b.x-t.a.x)*n+t.uz*e.off,e.iz=t.a.z+(t.b.z-t.a.z)*n-t.ux*e.off};for(let e=0;e<im;e++){let t={id:e,node:jn(Bi),k:0.7+Kn()*0.5,x:0,z:0,ang:0,v:0,lane:0,off:0,path:null,kind:cS(e),still:0,pushUntil:0,laneAt:0};t.slot=t.kind.used++,t.kind.mesh.setColorAt(t.slot,new Fe(jn(t.kind.paint||dS)));for(let n=0;n<30;n++){if(t.node=jn(Bi),sm(t),!t.path)continue;if(t.d=Kn()*t.path[0].len,t.off=Ta(t.path[0],0),Wr(t),t.x=t.ix,t.z=t.iz,t.ang=Math.atan2(t.ux,t.uz),Ut.every((i)=>Math.hypot(i.x-t.x,i.z-t.z)>16))break}Ut.push(t)}for(let e of Object.values(lr))e.mesh.count=e.used;var Wt={overtakes:0,laneChanges:0,hits:0,hitPairs:new Set,seconds:0,forced:0,respawns:0,backups:0,trips:0,jams:[],walls:[],log:[],walkSteps:0,inWall:0};function tm(e,t,n,i){for(let s of Ut){if(s===e||!s.path)continue;let r=s.x-e.x,a=s.z-e.z,o=r*e.ux+a*e.uz;if(o<-n||o>i)continue;if(Math.abs(r*e.uz-a*e.ux-t)<2.3)return!1}return!0}var hS=0;function pS(e,t,n){if(e.id>t.id)[e,t]=[t,e];let i=t.x-e.x,s=t.z-e.z;return Math.abs(e.ux*t.ux+e.uz*t.uz)>0.7?Math.abs(i*e.ux+s*e.uz)<(e.kind.len+t.kind.len)/2-0.3+n&&Math.abs(i*e.uz-s*e.ux)<e.kind.half+t.kind.half-0.25+n:Math.hypot(i,s)<2.1+n}function mS(e,t){let n=t.x-e.x,i=t.z-e.z,s=e.kind.len/2-0.25,r=e.kind.half-0.2,a=t.kind.len/2-0.25,o=t.kind.half-0.2,l=Math.abs(e.ux*t.ux+e.uz*t.uz),f=Math.abs(e.ux*t.uz-e.uz*t.ux);return Math.abs(n*e.ux+i*e.uz)<s+a*l+o*f&&Math.abs(n*e.uz-i*e.ux)<r+a*f+o*l&&Math.abs(n*t.ux+i*t.uz)<a+s*l+r*f&&Math.abs(n*t.uz-i*t.ux)<o+s*f+r*l}var am=(e,t)=>pS(e,t,0.15)||mS(e,t);function hc(e){for(let t of Ut)if(t!==e&&t.path&&Math.abs(t.x-e.x)<=14&&Math.abs(t.z-e.z)<=14&&am(e,t))return t;return null}var Hi=["path","i","d","off","x","z","ix","iz","ux","uz","lane","node","ang","y","passing"],Vn={},ba={};function pc(e){for(let t=0;t<40;t++){if(e.node=jn(Qp.length?Qp:Bi),e.path=null,sm(e),!e.path)continue;if(e.lane=0,e.off=Ta(e.path[0],0),e.d=Math.min(1,e.path[0].len/2),Wr(e),e.x=e.ix,e.z=e.iz,e.ang=Math.atan2(e.ux,e.uz),e.v=0,e.passing=null,e.backing=0,e.giveT=0,e.jam=!1,e.stuckT=0,e.odoMark=e.odo||0,Ut.every((n)=>n===e||!n.path||Math.hypot(n.x-e.x,n.z-e.z)>25))return!0}return!1}var Ea=new Map,fl=new Map,wa=9,xS=9;function nm(e,t,n){for(let i=t+1,s=0;i<e.path.length&&s<60;s+=e.path[i].len,i++){if(e.path[i].a.box!==n)break;let r=e.path[i].b.box===n,a=Ea.get(e.path[i]);if(a){for(let o of a)if(o!==e&&o.v<0.6&&(r||o.d<12+e.kind.len))return!1}}return!0}function mc(e,t){hS=t;let n=(r,a)=>r.sig?bs(r,a.ph,t)!=="r":r.own===a;Ea.clear(),fl.clear();let i=(r,a,o)=>{let l=fl.get(r);if(l)l.push([a,o]);else fl.set(r,[[a,o]])};for(let r of Ut){if(!r.path)continue;let a=r.path[r.i],o=Ea.get(a);if(o)o.push(r);else Ea.set(a,[r]);let l=a.a.box;if(l&&(a.b.box===l||r.d<xS)){let f=r.i-1;while(f>=0&&r.path[f].a.box===l)f--;if(f>=0)i(l,r.path[f],-1)}for(let f=r.i,c=a.len-r.d;f<r.path.length&&c<wa+2+r.v*1.4;f++,c+=f<r.path.length?r.path[f].len:0){let h=r.path[f].b.box;if(h&&r.path[f].a.box!==h&&nm(r,f,h))i(h,r.path[f],c)}}for(let[r,a]of fl){if(r.sig)continue;if(r.own&&a.some((f)=>f[0]===r.own&&f[1]<wa+3)&&!(t-r.ownAt>14000&&a.some((f)=>f[0]!==r.own)&&!a.some((f)=>f[0]===r.own&&f[1]<4)))continue;let o=r.own,l=null;for(let f of a)if((!l||f[1]<l[1])&&(f[0]!==o||a.every((c)=>c[0]===o)))l=f;r.own=l[0],r.ownAt=t}for(let r of Ut){if(!r.path){if(!pc(r)){r.path=null,r.kind.mesh.setMatrixAt(r.slot,Cn.makeScale(0,0,0));continue}}for(let y of Hi)Vn[y]=r[y];if(r.odo=r.odo||0,r.odo-(r.odoMark||0)>8)r.odoMark=r.odo,r.stuckT=0,r.jamSeen=!1;else if(!(r.holdUntil>t)&&!(r.why&&r.why.includes("red")&&!r.why.includes("boxfull")))r.stuckT=(r.stuckT||0)+e;if(r.jam)r.jamSeen=!0;if(r.jamT=r.jam?(r.jamT||0)+e:0,!(r.backing>0)&&r.jamT>3&&r.jamBy&&r.jamBy.path){let y=!1,S=r.id;for(let v=r.jamBy,E=0;v&&v.jam&&E<6;v=v.jamBy,E++){if(v===r){y=!0;break}S=Math.max(S,v.id)}if(y&&S===r.id||r.jamT>18)r.backing=7,r.giveWay=r.jamBy,r.giveT=6,r.jamT=0,r.passing=null,Wt.backups++}if(r.backing>0){let y=Math.min(2*e,r.backing);r.backing-=y,r.d-=y,r.v=0,r.jam=!1,r.still=0;while(r.d<0&&r.i>0)r.i--,r.d+=r.path[r.i].len;if(r.d<0)r.d=0,r.backing=0;Wr(r);{let v=r.ix-r.x,E=r.iz-r.z,T=Math.hypot(v,E),g=Math.min(T,y*1.5+0.5*e);if(T>0.000001)r.x+=v/T*g,r.z+=E/T*g}if(hc(r)){for(let v of Hi)r[v]=Vn[v];r.backing=0}let S=r.path[r.i];r.y=tl(S,r.d/S.len),Cn.compose(nn.set(r.x,r.y,r.z),Fi.setFromAxisAngle(Wn,r.ang),Oi.setScalar(1.08)),r.kind.mesh.setMatrixAt(r.slot,Cn);continue}if(r.giveT>0)r.giveT-=e;let a=r.path[r.i],o=a.v*r.k,l=9+r.v*2.2,f=o,c=null,h=1e9,u=!1;for(let y of Ut){if(y===r||!y.path)continue;let S=y.x-r.x,v=y.z-r.z,E=S*r.ux+v*r.uz;if(Math.abs(S)<34&&Math.abs(v)<34){let C=r.ux*y.ux+r.uz*y.uz>0.5;if(y.v>0.5&&(C?E>0&&Math.abs(S*r.uz-v*r.ux)>=1.9:r.id>y.id)&&y.yieldTo!==r)for(let L=0.3,O=Math.abs(r.ux*y.ux+r.uz*y.uz)<0.6;L<=3;L+=0.3){let U=Math.max(r.v,3)*L,F=y.v*L,W=S+y.ux*F-r.ux*U,Z=v+y.uz*F-r.uz*U;if(O?Math.hypot(W,Z)<4.6:Math.abs(W*r.uz-Z*r.ux)<r.kind.half+y.kind.half+0.3&&Math.abs(W*r.ux+Z*r.uz)<(r.kind.len+y.kind.len)/2+1){u=!0,r.yieldTo=y;break}}}{let C=Math.abs(S*r.uz-v*r.ux),N=(r.kind.len+y.kind.len)/2+2;if((r.merging||y.merging)&&r.ux*y.ux+r.uz*y.uz>0.5&&C>=1.2&&C<4.2&&Math.abs(E)<N&&(E>0.05||E>-0.05&&r.id>y.id))f=Math.min(f,Math.max(0,y.v-2.5)),r.held=!0}if(E<=0||E>l+8)continue;let T=Math.abs(S*r.uz-v*r.ux),g=E-(r.kind.len+y.kind.len)/2;if(r.ux*y.ux+r.uz*y.uz>0.5){if(T<1.9&&g<h&&E<l+y.kind.len/2)c=y,h=g}else if(y.v>0.5&&g<5&&T<2.4&&!(y.yieldTo===r&&r.id<y.id))u=!0,r.yieldTo=y}if(!u)r.yieldTo=null;for(let y=0,S=-r.d;y<3&&r.i+y<r.path.length&&S<l+6;S+=r.path[r.i+y].len,y++){let v=Ea.get(r.path[r.i+y]);if(!v)continue;for(let E of v){if(E===r||y===0&&E.d<=r.d)continue;if(Math.abs(E.lane-r.lane)>0&&y===0&&Math.abs(E.off-r.off)>2)continue;let T=S+E.d-(r.kind.len+E.kind.len)/2;if(T<h&&T<l)c=E,h=T}}{let y=r.path[r.i+1];if(y&&a.len-r.d<45&&r.lane>y.road.L-1)r.lane=y.road.L-1}if(c){let y=c.v<o-0.8,S=a.road.L;if(y&&S>1&&r.lane<S-1&&t-r.laneAt>2500&&tm(r,-Ui,8,l+6))r.lane++,r.laneAt=t,r.passing=c,Wt.laneChanges++;else f=Math.min(f,h<2.5?0:c.v+(h-5)*0.7)}else if(r.lane>0&&t-r.laneAt>4000&&tm(r,Ui,9,22))r.lane--,r.laneAt=t,Wt.laneChanges++;if(r.passing){let y=r.passing;if((y.x-r.x)*r.ux+(y.z-r.z)*r.uz<-(r.kind.len+y.kind.len)/2)Wt.overtakes++,r.passing=null;else if(t-r.laneAt>25000)r.passing=null}if(u)f=0;if(r.giveT>0&&r.giveWay&&r.giveWay.path&&Math.hypot(r.giveWay.x-r.x,r.giveWay.z-r.z)<16)f=0,r.held=!0;for(let y=r.i,S=a.len-r.d;y<r.path.length&&S<wa+2+r.v*1.4;y++,S+=y<r.path.length?r.path[y].len:0){let v=r.path[y].b.box;if(!v||r.path[y].a.box===v)continue;if(n(v,r.path[y])&&(S<=2||nm(r,y,v)))continue;if(S>wa-3)f=Math.min(f,Math.max(0,S-wa)*0.9),r.held=!0,r.heldBy=(v.sig?"red":"turn")+(n(v,r.path[y])?"-boxfull":"");break}for(let y of Ln){if(y===re.rider)continue;let S=y.x-r.x,v=y.z-r.z,E=S*r.ux+v*r.uz;if(E<0||E>r.kind.len/2+4+r.v*0.9)continue;if(Math.abs(S*r.uz-v*r.ux)<r.kind.half+0.9)f=0}if(r.holdUntil>t)f=0;if(r.why=(r.held?"held ":"")+(u?"yield ":"")+(r.giveT>0?"give ":"")+(c&&f<0.5?"lead ":"")+(r.jam?"jam ":"")+(r.heldBy||""),r.heldBy="",r.v+=Et(f-r.v,-10*e,2.6*e),r.v<0)r.v=0;if(r.still=r.v<0.3&&(r.jam||!r.held&&u)?r.still+e:0,r.wasHeld=r.held,r.held=!1,r.wasJam=r.jam,r.jam=!1,r.stuckT>(r.jamSeen?40:100)){r.stuckT=0,r.jamSeen=!1,Wt.respawns++,Wt.jams.push([Math.round(r.x),Math.round(r.z),r.path[r.i].road.n||r.path[r.i].road.k,(u?"yield ":"")+(r.brake?"brake ":"")+(r.wasJam?"guard":""),r.kind.n,r.jamBy&&r.jamBy.path?"by "+r.jamBy.kind.n+" dot"+(r.ux*r.jamBy.ux+r.uz*r.jamBy.uz).toFixed(1)+" v"+r.jamBy.v.toFixed(1)+(r.jamBy.wasJam?" jam":"")+(r.jamBy.wasHeld?" held":"")+(r.jamBy.path[r.jamBy.i]===r.path[r.i]?" same-edge":" on "+(r.jamBy.path[r.jamBy.i].road.n||r.jamBy.path[r.jamBy.i].road.k))+" d"+Math.round(r.d)+"/"+Math.round(r.path[r.i].len)+" od"+Math.round(r.jamBy.d)+"/"+Math.round(r.jamBy.path[r.jamBy.i].len)+" lanes"+r.lane+r.jamBy.lane:r.yieldTo?Math.round(Math.hypot(r.yieldTo.x-r.x,r.yieldTo.z-r.z))+"m "+(r.yieldTo.still>5?"other stuck":"other v"+r.yieldTo.v.toFixed(1)):"",!!r.path[r.i].b.sig]);for(let y of Hi)Vn[y]=r[y];if(!pc(r))for(let y of Hi)r[y]=Vn[y];continue}r.brake=!1;let d=r.v*e,m=d;while(d>0&&r.path){let y=r.path[r.i],S=y.len-r.d;if(d<S)r.d+=d,d=0;else if(d-=S,r.d=0,r.node=y.b,++r.i>=r.path.length){if(!pc(r))for(let v of Hi)r[v]=Vn[v];Wt.trips++,d=0;break}else r.lane=Math.min(r.lane,r.path[r.i].road.L-1)}let _=r.path[r.i],x=Ta(_,Math.min(r.lane,_.road.L-1));r.merging=Math.abs(x-r.off)>0.3,r.off+=Et(x-r.off,-2.2*e,2.2*e),Wr(r);{let y=r.ix-r.x,S=r.iz-r.z,v=Math.hypot(y,S),E=r.brake?0:Math.min(v,r.v*e*2.4+1.5*e);if(v>40)r.x=r.ix,r.z=r.iz;else if(v>0.000001)r.x+=y/v*E,r.z+=S/v*E}r.ang+=Di(Math.atan2(r.ux,r.uz)-r.ang)*Math.min(1,e*7);let p=hc(r);if(!p)r.odo+=m;if(p){let y=Math.hypot(p.x-r.x,p.z-r.z);for(let S of Hi)ba[S]=r[S],r[S]=Vn[S];if(am(r,p)&&y>Math.hypot(p.x-r.x,p.z-r.z))for(let S of Hi)r[S]=ba[S];else{for(let E of Hi)r[E]=ba[E];r.off=Vn.off,Wr(r);let S=(ba.x-Vn.x)*r.ux+(ba.z-Vn.z)*r.uz;r.x=Vn.x+r.ux*Math.max(0,S),r.z=Vn.z+r.uz*Math.max(0,S);let v=S>0.001?hc(r):p;if(v){for(let E of Hi)r[E]=Vn[E];r.v=0,r.jam=!0,r.jamBy=v}}}{let y=r.path[r.i];r.y=tl(y,r.d/y.len)}Cn.compose(nn.set(r.x,r.y,r.z),Fi.setFromAxisAngle(Wn,r.ang),Oi.setScalar(1.08)),r.kind.mesh.setMatrixAt(r.slot,Cn)}for(let r of Object.values(lr))r.mesh.instanceMatrix.needsUpdate=!0;Wt.seconds+=e;let s=new Set;for(let r=0;r<Ut.length;r++)for(let a=r+1;a<Ut.length;a++){let o=Ut[r],l=Ut[a];if(!o.path||!l.path)continue;let f=l.x-o.x,c=l.z-o.z;if(Math.abs(f)>12||Math.abs(c)>12)continue;let h=Math.abs(o.ux*l.ux+o.uz*l.uz)>0.7;if(h?Math.abs(f*o.ux+c*o.uz)<(o.kind.len+l.kind.len)/2-0.3&&Math.abs(f*o.uz-c*o.ux)<o.kind.half+l.kind.half-0.25:Math.hypot(f,c)<2.1){let d=r+"-"+a;if(s.add(d),!Wt.hitPairs.has(d))Wt.hits++,Wt.log.push([o.ux*l.ux+o.uz*l.uz>0.7?"same":h?"opposite":"cross",o.path[o.i]===l.path[l.i]?"one edge":"two edges",Math.round(o.x),Math.round(o.z),o.path[o.i].road.n||o.path[o.i].road.k,l.path[l.i].road.n||l.path[l.i].road.k,o.lane,l.lane,+o.v.toFixed(1),+l.v.toFixed(1),o.jam+"/"+l.jam,o.kind.n+"/"+l.kind.n,Math.round(o.d)+"/"+Math.round(o.path[o.i].len)+" "+Math.round(l.d)+"/"+Math.round(l.path[l.i].len),o.brake+"/"+l.brake])}}Wt.hitPairs=s}var In=new en;{let e=new Nt({color:1779232}),t=new Nt({color:16054004});In.add(new it(new vt(5,1.8,7),t)),In.rotors=[];for(let[n,i]of[[6,6],[-6,6],[6,-6],[-6,-6]]){let s=new it(new vt(0.9,0.6,8.6),e);s.position.set(n/2,0.2,i/2),s.rotation.y=Math.atan2(n,i),In.add(s);let r=new it(new vt(7,0.15,0.7),e);r.position.set(n,1.2,i),In.add(r),In.rotors.push(r)}In.scale.setScalar(0.16),In.visible=!1,at.add(In)}var As=new it(new nr(3.4,4,40).rotateX(-Math.PI/2),new hn({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:Ot}));As.renderOrder=-1;As.visible=!1;at.add(As);var ul=0,sn=(e)=>{let t=St("#toast");t.textContent=e,t.hidden=!1,ul=performance.now()+3200};function om(e){if(ul&&e>ul)St("#toast").hidden=!0,ul=0}var Vr=[],Y,Aa=null,cl=null;function lm(e){Y=e}function ri(e,t,n){if(e.path=t&&t.length?t:null,e.i=0,e.goal=e.path?n||null:null,e===Y)xc()}function xc(){cl=null;let e=Y.path&&Y.path[Y.path.length-1];if(or.visible=Ma.visible=!!e,e)or.position.set(e.b.x,0,e.b.z),Ma.position.set(e.b.x,4.5,e.b.z),Ma.element.textContent=Y.goal?"ไป "+Y.goal:"ไปตรงนี้"}function fm(){if(cl=Y.path,Aa)at.remove(Aa),Aa.geometry.dispose(),Aa=null;if(!Y.path)return;let e=[];for(let t of Y.path.slice(Y.i))sr(e,t.a.x,t.a.z,t.b.x,t.b.z,0.35);Aa=ni(e,2850281,29)}function Xr(e){for(let t=0;t<5;t++){let n=e===Y&&Vr.length?jn(Vr):null,i=n?n.node:jn(il);if(i===e.node)continue;let s=rn(e.node,i,e.mode==="bike"?"bike":"walk");if(s&&s.length>1&&(e===Y||ki(s)<900))return ri(e,s,n&&n.n)}}function Gi(e,t,n){let i=Rn(e,t);if(Y.node=Rn(Y.x,Y.z),i===Y.node)return sn(n?"อยู่ที่ "+n+" แล้ว":"อยู่ตรงนี้แล้ว");let s=rn(Y.node,i,Y.mode==="bike"?"bike":"walk");if(!s)return sn("ไปตรงนั้นไม่ได้ ไม่มีทางเดินในแผนที่");Y.auto=!0,fr(!1),ri(Y,s,n),sn(`${n?"ไป "+n:"ไปตรงนั้น"} · ${Math.round(ki(s))} ม.`)}function fr(e){Ee.tour=e;let t=St("#tour");if(t.classList.toggle("on",e),t.setAttribute("aria-pressed",String(e)),e){if(Y.auto=!0,Y.node=Rn(Y.x,Y.z),!Y.path)Xr(Y)}}{let e=new Set;for(let a of He.places){if(Math.hypot(a.at[0],a.at[1])>620)continue;let o=Ct(a.at[0],a.at[1],90,jt);if(!o)continue;let l=Math.hypot(o.seg.a.x-a.at[0],o.seg.a.z-a.at[1])<Math.hypot(o.seg.b.x-a.at[0],o.seg.b.z-a.at[1])?o.seg.a:o.seg.b;if(!e.has(l))e.add(l),Vr.push({n:a.n,k:a.k,node:l,at:a.at})}let t=He.places.find((a)=>a.k==="ours"),n=t&&Ct(t.at[0],t.at[1],60,jt)||Ct(-6,-34,120,(a)=>jt(a)&&a.road.n==="ถนนนครสวรรค์")||Ct(0,0,120,jt),i=cc(n.seg.a,"walk",0);i.x=n.x+n.seg.uz*(n.seg.road.w/2+1.3),i.z=n.z-n.seg.ux*(n.seg.road.w/2+1.3);let s=il.filter((a)=>Math.hypot(a.x-i.x,a.z-i.z)<420),r=["walk","bike","walk","run","walk","bike","walk"];for(let a=1;a<(Fr?10:17);a++)cc(jn(s),r[a%r.length],a);Y=i}var Ca=Y.ang;function Ra(e){Ca=e}function dl(e){if(Y&&Y!==e){if(Y.auto=!0,Y.person.g.visible=!0,!Y.path)Y.node=Rn(Y.x,Y.z),Xr(Y)}if(lm(e),e.dist=0,Ee.car=null,Ca=e.ang,Ee.view==="car")Ee.view="follow";Qt(Ee.view),xc(),Wi()}function Wi(){for(let e of document.querySelectorAll("#modes button[data-mode]"))e.classList.toggle("on",e.dataset.mode===Y.mode);for(let e of document.querySelectorAll("#views button"))e.classList.toggle("on",e.dataset.view===(Ee.view==="drone"?"follow":Ee.view));for(let e of document.querySelectorAll("#speed button"))e.classList.toggle("on",+e.dataset.speed===Ee.speed)}var Pa={follow:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(e,t)=>kt.set(-e*9.5,3.6,-t*9.5)},eye:{min:0.4,max:0.4,lo:0.25,hi:0.66,y:2.02,off:(e,t)=>kt.set(-e*0.4,0.02,-t*0.4)},map:{min:90,max:1700,lo:0.02,hi:0.47,y:0,off:()=>kt.set(110,400,300)},car:{min:12,max:500,lo:0.08,hi:0.488,y:1.4,off:(e,t)=>kt.set(-e*30,19,-t*30)},drone:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(e,t)=>{for(let n of[0,0.8,-0.8,1.6,-1.6,2.4,-2.4,Math.PI]){let i=Math.cos(n),s=Math.sin(n),r=-(e*i+t*s)*20,a=-(t*i-e*s)*20,o=!0;for(let l of[0.12,0.25,0.4,0.55,0.7,0.85,1]){let f=Pn(Y.x+r*l,Y.z+a*l);if(f&&f.hh+0.6>2+15*l){o=!1;break}}if(o)return kt.set(r,15,a)}return kt.set(-e*5,30,-t*5)}}};function Qt(e){Ee.view=e,Ee.settle=1.4;let t=Pa[e];if(ht.minDistance=t.min,ht.maxDistance=t.max,ht.minPolarAngle=Math.PI*t.lo,ht.maxPolarAngle=Math.PI*t.hi,ht.enableZoom=e!=="eye",ht.rotateSpeed=e==="eye"?-0.45:0.9,e!=="car")Ee.car=null;for(let n of Ln){let i=e==="eye"&&n===Y||n===re.rider;n.person.g.visible=!i,n.bike.g.traverse((s)=>{if(s.isMesh)s.visible=!i})}Wi()}function hl(e){Ee.car=e,Ca=e.ang,Qt("car"),sn(`โดรนตาม${e.kind.n}คันนี้ (รถสมมติ)`)}for(let e of document.querySelectorAll("#views button"))e.onclick=()=>Qt(e.dataset.view);function um(e,t){let n=t>0?"roomL":"roomR";if(e[n]!==void 0)return e[n];let i=e.road.w/2+2,s=0;for(let r=0.4;r<=i+0.01;r+=0.4){let a=!0;for(let o=0;o<=e.len&&a;o+=2)if(Pn(e.a.x+e.ux*o+e.uz*r*t,e.a.z+e.uz*o-e.ux*r*t))a=!1;if(a&&Pn(e.b.x+e.uz*r*t,e.b.z-e.ux*r*t))a=!1;if(!a)break;s=r}return e[n]=Math.max(0,s-0.5)}function gc(e,t){if(!e.path){if(e.v=0,e!==Y||Ee.tour){if((e.wait-=t)<0)e.wait=1.5+Kn()*3,Xr(e)}return}let n=e.path[e.i],i=n.road.w/2,s=n.road.c?(e.mode==="bike"?Math.max(i-0.9,0):i+1.3)+e.jit*0.5:e.jit*0.5,r=Et(s,-um(n,-1),um(n,1)),a=n.b.x+n.uz*r,o=n.b.z-n.ux*r,l=a-e.x,f=o-e.z,c=Math.hypot(l,f),h=Di(Math.atan2(l,f)-e.ang),u=uc[e.mode]*(Math.abs(h)>1.1?0.35:1),d=Math.min(u*t,c);e.ang+=Et(h,-5*t,5*t);let m=e.x+Math.sin(e.ang)*d,_=e.z+Math.cos(e.ang)*d;if(!ii(m,_)){let x=Et(((e.x-n.a.x)*n.ux+(e.z-n.a.z)*n.uz+d)/n.len,0,1),p=n.a.x+(n.b.x-n.a.x)*x,y=n.a.z+(n.b.z-n.a.z)*x,S=Math.hypot(p-e.x,y-e.z)||1,v=Math.min(1,(d+0.02)/S);if(m=e.x+(p-e.x)*v,_=e.z+(y-e.z)*v,!ii(m,_)){let E=Ct(e.x,e.z,30,jt);if(E){let T=Math.hypot(E.x-e.x,E.z-e.z)||1,g=Math.min(1,(d+0.02)/T);m=e.x+(E.x-e.x)*g,_=e.z+(E.z-e.z)*g}}e.ang+=Et(Di(Math.atan2(p-e.x,y-e.z)-e.ang),-5*t,5*t)}if(!ii(m,_)){if(e.wallT=(e.wallT||0)+t,m=e.x,_=e.z,e.wallT>2){let x=Ct(e.x,e.z,40,jt);if(x)m=x.x,_=x.z;e.wallT=0}}else e.wallT=0;if(e.x=m,e.z=_,e.v=u,e.dist+=d,c<Math.max(1.2,d*1.6)){if(e.node=n.b,++e.i>=e.path.length){let x=e.goal;if(ri(e,null),e.wait=2+Kn()*2,e===Y)sn(x?"ถึงแล้ว: "+x:"ถึงแล้ว")}}}function cm(e,t,n,i){if(!ii(e.x,e.z)){let c=Ct(e.x,e.z,80,jt);if(c)e.x=c.x,e.z=c.z}e.ang-=i*2.3*t;let s=uc[gn.run&&e.mode==="walk"?"run":e.mode]*(n>=0?n:n*0.5),r=e.x+Math.sin(e.ang)*s*t,a=e.z+Math.cos(e.ang)*s*t,{x:o,z:l}=e;if(ii(r,a))e.x=r,e.z=a;else if(ii(r,e.z))e.x=r;else if(ii(e.x,a))e.z=a;let f=Math.hypot(e.x-o,e.z-l);e.v=t?f/t:0,e.dist+=f}var _i=He.transit||{},gt=_i.bus;{let e=(t,n,i,s)=>{let r=[];for(let a of t)for(let o=0;o+1<a.length;o++)sr(r,a[o][0],a[o][1],a[o+1][0],a[o+1][1],i);if(r.length)ni(r,n,s)};if(e(_i.rail||[],7036239,0.5,26),e(_i.subway||[],1986460,0.9,27),gt)e([gt.line],15764004,0.7,28),gt.stops.forEach((t,n)=>ar(`ป้ายสาย ${gt.ref}${t.n?" · "+t.n:""}`,"l-bus",t.at[0],4.2,t.at[1],n===0||n===gt.stops.length-1?900:260));for(let t of _i.piers||[])ar(t.n,"l-pier",t.at[0],3.2,t.at[1],260)}function gS(){if(!gt||gt.stops.length<2)return!1;let e=(u,d)=>{let m=null,_=1000000000000000000;for(let x of Bi){let p=(x.x-u)**2+(x.z-d)**2;if(p<_)_=p,m=x}return m},t=[];for(let u of gt.line){let d=e(u[0],u[1]);if(t[t.length-1]!==d)t.push(d)}let n=[];for(let u=0;u+1<t.length;u++){let d=t[u].car.find((_)=>_.b===t[u+1]),m=d?[d]:rn(t[u],t[u+1],"car");if(!m)return!1;n.push(...m)}if(!n.length)return!1;re.path=n,re.cum=[0];for(let u of n)re.cum.push(re.cum[re.cum.length-1]+u.len);re.total=re.cum[n.length],re.bus=Ut.find((u)=>u.kind===lr.bus)||Ut[0];let i=(_i.stations||[]).find((u)=>u.k==="subway"&&u.n.includes("หัวลำโพง")),s=gt.stops[0],r=gt.stops[gt.stops.length-1],a=He.places.find((u)=>u.k==="ours");if(!i||!a)return!1;let o=(_i.exits||[]).filter((u)=>Math.hypot(u.at[0]-i.at[0],u.at[1]-i.at[1])<300).sort((u,d)=>Math.hypot(u.at[0]-s.at[0],u.at[1]-s.at[1])-Math.hypot(d.at[0]-s.at[0],d.at[1]-s.at[1]))[0]||i,l=(u)=>{let d=Ct(u[0],u[1],120,jt);return d?Math.hypot(d.seg.a.x-u[0],d.seg.a.z-u[1])<Math.hypot(d.seg.b.x-u[0],d.seg.b.z-u[1])?d.seg.a:d.seg.b:Rn(u[0],u[1])};Object.assign(re,{from:l(o.at),board:l(s.at),off:l(r.at),shop:l(a.at),exit:o,a:s,b:r,shopName:a.n});let f=rn(re.from,re.board,"walk"),c=re.off===re.shop?[]:rn(re.off,re.shop,"walk");if(!f||!c)return!1;re.w1=Math.round(ki(f)),re.w2=Math.round(ki(c));let h=rn(re.from,re.shop,"walk");return re.walkAll=h?Math.round(ki(h)):0,!0}var _c=gS(),Cs=(e)=>{re.steps.forEach((t,n)=>t.classList.toggle("on",n===e))};function _S(){let e=re.bus,t=re.path[0],n=Math.min(1,t.len/2),i=Ta(t,0),s=t.a.x+t.ux*n+t.uz*i,r=t.a.z+t.uz*n-t.ux*i;if(Ut.some((a)=>a!==e&&a.path&&Math.hypot(a.x-s,a.z-r)<14))return!1;return Object.assign(e,{path:re.path,i:0,d:n,lane:0,off:i,node:t.a,v:0,passing:null,backing:0,giveT:0,jam:!1,stuckT:0,odoMark:e.odo||0}),Wr(e),e.x=e.ix,e.z=e.iz,e.ang=Math.atan2(e.ux,e.uz),e.kind.mesh.setColorAt(e.slot,new Fe(16773320)),e.kind.mesh.instanceColor.needsUpdate=!0,!0}function pl(e,t,n){let i=re.rider||Y,s=Ct(e,t,120,jt),r=s?Math.hypot(s.seg.a.x-e,s.seg.a.z-t)<Math.hypot(s.seg.b.x-e,s.seg.b.z-t)?s.seg.a:s.seg.b:Rn(e,t);if(i.x=r.x,i.z=r.z,i.node=r,re.rider=null,Es.element.textContent="ตัวเรา",Qt(Ee.car===re.bus||Ee.view==="car"?"follow":Ee.view),n)n()}function ml(){if(!_c||!gt)return sn("ยังหาเส้นทางขนส่งสาธารณะจากแผนที่ไม่ได้");if(re.rider)pl(re.lx,re.lz);fr(!1),Ee.car=null,Y.mode="walk",Wi(),Y.x=re.from.x,Y.z=re.from.z,Y.node=re.from,Y.auto=!0,re.who=Y,re.next=1,ri(Y,rn(re.from,re.board,"walk"),`ป้ายรถเมล์สาย ${gt.ref}`),Qt("follow"),Ee.settle=0,re.stage="walk1",Cs(0),sn(`ออกจาก MRT หัวลำโพง เดิน ${re.w1} ม. ไปป้ายรถเมล์สาย ${gt.ref}`)}function yc(e){if(re.stage==="off"||re.stage==="done")return;let t=re.bus;if(Y!==re.who||!Y.auto||re.rider&&Y.path){if(re.rider)pl(re.lx,re.lz);re.stage="off",Cs(-1);return}if(re.stage==="walk1"&&!Y.path)re.stage="wait",sn(`ถึงป้ายแล้ว รอรถเมล์สาย ${gt.ref}`);if(re.stage==="wait"&&_S())re.stage="ride",re.rider=Y,re.lx=t.x,re.lz=t.z,Ee.car=t,Ra(t.ang),t.holdUntil=e+3000,Cs(1),Qt("car"),Es.element.textContent=`เราอยู่บนรถเมล์สาย ${gt.ref}`,sn(`ขึ้นรถเมล์สาย ${gt.ref} นั่ง ${gt.len.toLocaleString("en")} ม.`);if(re.stage==="ride"){if(t.path!==re.path)return pl(re.lx,re.lz,()=>{re.stage="walk2",Cs(2),Gi(re.shop.x,re.shop.z,re.shopName),Y.auto=!0});Y.x=re.lx=t.x,Y.z=re.lz=t.z,Y.y=t.y||0,Y.ang=t.ang;let n=re.cum[t.i]+t.d,i=gt.stops[re.next];if(i&&re.next<gt.stops.length-1&&n>=i.s-6)t.holdUntil=e+3500,re.next++,sn(`จอดป้าย ${i.n||"(ไม่มีชื่อในแผนที่)"}`);if(n>=Math.min(re.total-2,re.b.s-4))pl(re.b.at[0],re.b.at[1],()=>{t.holdUntil=e+3000,re.stage="walk2",Cs(2),Gi(re.shop.x,re.shop.z,re.shopName),Y.auto=!0})}else if(re.stage==="walk2"&&!Y.path)re.stage="done",Cs(3),sn("ถึงร้านแล้ว")}St("#e-stat").textContent=rr.kind==="wasm"?`ตัวหาเส้นทางของคนและรถทำงานด้วย WebAssembly (engine.wasm ${rr.bytes.toLocaleString("en")} ไบต์) ภาพ 3D วาดด้วย JavaScript`:"ตัวหาเส้นทางทำงานด้วย JavaScript (โหลด WebAssembly ไม่ได้)";St("#h-stat").textContent=`ตึกในภาพ ${He.stats.buildings.toLocaleString("en")} หลัง มีความสูงจริงในแผนที่ ${He.stats.height_known.toLocaleString("en")} หลัง ที่เหลือเป็นค่าสมมติ สีตึกและหน้าต่างก็สมมติ`;St("#w-stat").textContent=`สถานที่ราชการ โรงเรียน โรงพยาบาล และเขตทหาร แสดงเป็นตึกบนแผนที่สาธารณะเท่านั้น ทางภายในและทางส่วนบุคคล ${He.stats.ways_shut.toLocaleString("en")} เส้นวาดไว้ให้เห็น แต่ตัวการ์ตูนและรถไม่เข้าไป`;{let e={market:"store",ours:"store",place_of_worship:"landmark",park:"trees"},t=[];for(let i of Vr){if(i.k==="government"||i.k==="school")continue;let s=i.node===Y.node?[]:rn(Y.node,i.node,"walk");if(s)t.push({p:i,m:ki(s)})}let n=(i)=>i.k==="ours"?2:i.n==="ตลาดนางเลิ้ง"?1:0;t.sort((i,s)=>n(s.p)-n(i.p)||i.m-s.m);for(let{p:i,m:s}of t.slice(0,9)){let r=document.createElement("button");r.innerHTML=`<i data-lucide="${e[i.k]||"map-pin"}"></i><span></span><small>${Math.round(s/10)*10} ม.</small>`,r.querySelector("span").textContent=i.n,r.onclick=()=>{if(Gi(i.node.x,i.node.z,i.n),Ee.view==="car")Qt("follow")},St("#goto").appendChild(r)}if(_c&&gt){let i=(l)=>l>=1000?(l/1000).toFixed(1)+" กม.":l+" ม.",s=(l,f)=>Math.max(1,Math.round(l/(f*1000/60))),r=re.exit.ref?`ทางออก ${re.exit.ref}`:"ทางออกที่ใกล้ป้ายที่สุด",a=(l)=>l.n?`ป้าย “${l.n}”`:"ป้ายที่ไม่มีชื่อในแผนที่",o=[["เดิน",`MRT หัวลำโพง (${r}) ไป${a(re.a)}`,`${i(re.w1)} · ราว ${s(re.w1,4.5)} นาที`],["รถเมล์",`สาย ${gt.ref} ${gt.name.includes("วนซ้าย")?"(วนซ้าย)":""} ผ่าน ${gt.stops.length-2} ป้าย`,`${i(gt.len)} · ราว ${s(gt.len,12)} นาที`],["เดิน",`ลง${a(re.b)} เดินเข้าร้าน`,`${i(re.w2)} · ราว ${s(re.w2,4.5)} นาที`],["ถึง",re.shopName,""]];for(let[l,f,c]of o){let h=document.createElement("li");h.innerHTML="<b></b><span></span><small></small>",h.children[0].textContent=l,h.children[1].textContent=f,h.children[2].textContent=c,St("#trip-steps").appendChild(h),re.steps.push(h)}if(re.walkAll)St("#trip-walk").textContent=`เทียบ: เดินอย่างเดียวจาก MRT หัวลำโพงถึงร้าน ${i(re.walkAll)} ราว ${s(re.walkAll,4.5)} นาที`;St("#trip-go").onclick=ml}else St("#trip").hidden=!0;Ps(Nl)}function qr(e){if(Y.mode=e,Wi(),Y.auto&&Y.path){let t=Y.path[Y.path.length-1],n=Y.goal;Y.node=Rn(Y.x,Y.z);let i=rn(Y.node,t.b,e==="bike"?"bike":"walk");if(i)ri(Y,i,n)}}for(let e of document.querySelectorAll("#modes button[data-mode]"))e.onclick=()=>qr(e.dataset.mode);for(let e of document.querySelectorAll("#speed button"))e.onclick=()=>{Ee.speed=+e.dataset.speed,Wi()};St("#tour").onclick=()=>{if(fr(!Ee.tour),!Ee.tour)ri(Y,null),Y.auto=!1};var dm=new Xo,yS=new _n(Wn,0),hm=new se;function xl(e,t){let n=Qn.getBoundingClientRect(),i=null,s=1e9,r=(a,o,l,f,c,h)=>{if(kr.set(l,f,c).project(Bt),kr.z>1)return;let u=Math.hypot((kr.x*0.5+0.5)*n.width+n.left-e,(-kr.y*0.5+0.5)*n.height+n.top-t);if(u<h&&u<s)s=u,i={kind:a,obj:o}};for(let a of Ln)if(a!==Y||Ee.view==="car")r("actor",a,a.x,1.2,a.z,30),r("actor",a,a.x,2.2,a.z,30);for(let a of Ut)if(a.path)r("car",a,a.x,1,a.z,30);return i}function vc(e,t){let n=Qn.getBoundingClientRect();return hm.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),dm.setFromCamera(hm,Bt),dm.ray.intersectPlane(yS,new P)}var ur=null;Qn.addEventListener("pointerdown",(e)=>{Ee.settle=0,Ee.drag=!0,ur=[e.clientX,e.clientY,performance.now()]});Qn.addEventListener("pointerup",(e)=>{if(Ee.drag=!1,!ur)return;if(e.button!==0){ur=null;return}let t=Math.hypot(e.clientX-ur[0],e.clientY-ur[1])<7&&performance.now()-ur[2]<600;if(ur=null,!t)return;let n=xl(e.clientX,e.clientY);if(n)return n.kind==="car"?hl(n.obj):(dl(n.obj),sn("เปลี่ยนมาเป็นตัวนี้แล้ว"));let i=vc(e.clientX,e.clientY);if(i&&Ss(i.x,i.z)&&i.distanceTo(Bt.position)<1800){if(Ee.view==="car")Qt("follow");Gi(i.x,i.z)}});Qn.addEventListener("pointercancel",()=>{Ee.drag=!1,ur=null});Qn.addEventListener("pointermove",(e)=>{if(!Ee.drag&&e.pointerType==="mouse")Qn.style.cursor=xl(e.clientX,e.clientY)?"pointer":"grab"});Qn.addEventListener("wheel",()=>{Ee.settle=0},{passive:!0});var vS={KeyW:1,ArrowUp:1,KeyS:1,ArrowDown:1,KeyA:1,ArrowLeft:1,KeyD:1,ArrowRight:1};addEventListener("keydown",(e)=>{if(e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(vS[e.code])Mn.add(e.code),e.preventDefault();else if(e.code==="Digit1")qr("walk");else if(e.code==="Digit2")qr("run");else if(e.code==="Digit3")qr("bike");else if(e.code==="KeyV")Qt({follow:"eye",eye:"map",map:"follow",car:"follow"}[Ee.view])});addEventListener("keyup",(e)=>Mn.delete(e.code));addEventListener("blur",()=>Mn.clear());{let e=St("#stick"),t=e.firstElementChild,n=null,i=(_)=>{let x=e.getBoundingClientRect(),p=x.width/2,y=(_.clientX-x.left-p)/p,S=(_.clientY-x.top-p)/p,v=Math.hypot(y,S);if(v>1)y/=v,S/=v;t.style.transform=`translate(${y*p*0.6}px, ${S*p*0.6}px)`,gn.t=Math.abs(y)<0.18?0:y,gn.f=Math.abs(S)<0.18?0:-S,gn.run=v>=0.95&&gn.f>0.5,e.classList.toggle("run",gn.run)},s=()=>{n=null,gn.f=gn.t=0,gn.run=!1,t.style.transform="",e.classList.remove("run")};e.addEventListener("pointerdown",(_)=>{n=_.pointerId,e.setPointerCapture(n),i(_),_.preventDefault()}),e.addEventListener("pointermove",(_)=>{if(_.pointerId===n)i(_)}),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s);let r=St("#look"),a=r.firstElementChild,o=new Ur,l=null,f=0,c=0,h=0,u=0,d=(_,x)=>{o.setFromVector3(kt.copy(It.position).sub(ht.target)),o.theta-=_*0.008,o.phi=Et(o.phi-x*0.006,ht.minPolarAngle,ht.maxPolarAngle),It.position.setFromSpherical(o).add(ht.target),Ee.settle=0};r.addEventListener("pointerdown",(_)=>{l=_.pointerId,r.setPointerCapture(l),f=h=_.clientX,c=u=_.clientY,Ee.drag=!0,_.preventDefault()}),r.addEventListener("pointermove",(_)=>{if(_.pointerId!==l)return;d((_.clientX-f)*(Ee.view==="eye"?-0.5:1),_.clientY-c),f=_.clientX,c=_.clientY;let x=r.clientWidth/2,p=Et((f-h)/x,-1,1),y=Et((c-u)/x,-1,1);a.style.transform=`translate(${p*x*0.6}px, ${y*x*0.6}px)`});let m=()=>{l=null,Ee.drag=!1,a.style.transform=""};r.addEventListener("pointerup",m),r.addEventListener("pointercancel",m)}var La=St("#mini"),Mt=La.getContext("2d"),Sc=60-Gn[0],Mc=60-Gn[1],Yr=document.createElement("canvas");{Yr.width=Gn[2]-Gn[0]+120,Yr.height=Gn[3]-Gn[1]+120;let e=Yr.getContext("2d");e.fillStyle="#e8ebe2",e.fillRect(0,0,Yr.width,Yr.height),e.translate(Sc,Mc);let t=(i,s)=>{e.fillStyle=s;for(let r of i)e.beginPath(),r.forEach((a,o)=>o?e.lineTo(a[0],a[1]):e.moveTo(a[0],a[1])),e.closePath(),e.fill()},n=(i,s,r)=>{e.strokeStyle=s,e.lineCap=e.lineJoin="round";for(let a of i)e.lineWidth=r||a.w,e.beginPath(),a.p.forEach((o,l)=>l?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])),e.stroke()};t(He.grounds.filter((i)=>i.c==="g").map((i)=>i.p).concat(He.parks),"#bcdba6"),t(He.water.map((i)=>i.p),"#6fb3c8"),n(He.canals.filter((i)=>i.k==="canal"||i.k==="river"),"#6fb3c8",14),t(He.buildings.map((i)=>i.p),"#cfc9bc"),n(ma,"#f7f4ea",3),n(mi,"#ffffff"),n(mi.filter((i)=>Ni.test(i.k)),"#f3d98a")}{let e=Yr.getContext("2d");e.setTransform(1,0,0,1,Sc,Mc),e.lineCap=e.lineJoin="round";let t=(n,i,s,r)=>{e.strokeStyle=i,e.lineWidth=s,e.setLineDash(r||[]);for(let a of n)e.beginPath(),a.forEach((o,l)=>l?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])),e.stroke();e.setLineDash([])};if(t(_i.rail||[],"#6b5d4f",2),t(_i.subway||[],"#1e4f9c",5,[14,10]),gt){t([gt.line],"#f08a24",6),e.fillStyle="#fff",e.strokeStyle="#f08a24",e.lineWidth=3;for(let n of gt.stops)e.beginPath(),e.arc(n.at[0],n.at[1],7,0,7),e.fill(),e.stroke()}e.fillStyle="#1e4f9c";for(let n of _i.stations||[])e.beginPath(),e.arc(n.at[0],n.at[1],11,0,7),e.fill()}function mm(){let e=Math.min(devicePixelRatio,2),t=La.clientWidth*e;if(!t)return;if(La.width!==t)La.width=La.height=t;let n=Ee.car||Y,i=Ee.view==="map"?900:300,s=t/i,r=n.x+Sc-i/2,a=n.z+Mc-i/2;Mt.fillStyle="#e8ebe2",Mt.fillRect(0,0,t,t),Mt.drawImage(Yr,r,a,i,i,0,0,t,t);let o=(l,f,c)=>{Mt.fillStyle=c,Mt.beginPath(),Mt.arc((l.x-n.x+i/2)*s,(l.z-n.z+i/2)*s,f*e,0,7),Mt.fill()};for(let l of Ut)if(l.path)o(l,2,"#4c5a52");for(let l of Ln)if(l!==Y)o(l,2.4,"#e5483b");if(Y.path){Mt.strokeStyle="#2b7de9",Mt.lineWidth=2.5*e,Mt.beginPath(),Mt.moveTo((Y.x-n.x+i/2)*s,(Y.z-n.z+i/2)*s);for(let l of Y.path.slice(Y.i))Mt.lineTo((l.b.x-n.x+i/2)*s,(l.b.z-n.z+i/2)*s);Mt.stroke()}Mt.save(),Mt.translate((Y.x-n.x+i/2)*s,(Y.z-n.z+i/2)*s),Mt.rotate(Math.atan2(Math.sin(Y.ang),-Math.cos(Y.ang))),Mt.fillStyle="#1f5fbf",Mt.strokeStyle="#fff",Mt.lineWidth=2*e,Mt.beginPath(),Mt.moveTo(0,-8*e),Mt.lineTo(6*e,6*e),Mt.lineTo(0,3*e),Mt.lineTo(-6*e,6*e),Mt.closePath(),Mt.stroke(),Mt.fill(),Mt.restore()}var pm=0;function xm(e){if(e-pm<250)return;pm=e;let t=Ct(Y.x,Y.z,45,(s)=>s.road.n),n=He.places.map((s)=>[Math.hypot(s.at[0]-Y.x,s.at[1]-Y.z),s.n]).sort((s,r)=>s[0]-r[0])[0],i=[t&&t.seg.road.n,n&&n[0]<90&&"ใกล้"+n[1]].filter(Boolean).join(" · ")||"นางเลิ้ง";St("#where span").textContent=i,St("#s-where").textContent=i,St("#s-dist").textContent=Y.dist<1000?Math.round(Y.dist)+" ม.":(Y.dist/1000).toFixed(2)+" กม.",St("#s-speed").textContent=(Y.v*3.6).toFixed(1),om(e)}var _m={frames:0};function ym(){let e=xa.clientWidth,t=xa.clientHeight;if(!e||!t)return;Or.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(Pp/(e*t)))),Or.setSize(e,t,!1),ir.setSize(e,t),It.aspect=e/t,It.fov=e<t?68:55,It.updateProjectionMatrix()}new ResizeObserver(ym).observe(xa);ym();var SS=[[2500,"drone"],[6500,"follow"]];Qt("map");{let e=Math.sin(Y.ang),t=Math.cos(Y.ang);ht.target.set(Y.x,Pa.map.y,Y.z),It.position.copy(ht.target).add(Pa.map.off(e,t))}{let e=SS.map(([n,i])=>setTimeout(()=>{if(Qt(i),i==="follow")t()},n)),t=()=>{if(e.forEach(clearTimeout),Ee.view==="drone")Qt("follow");for(let n of["pointerdown","keydown","wheel"])removeEventListener(n,t,!0)};for(let n of["pointerdown","keydown","wheel"])addEventListener(n,t,!0)}Xr(Y);if(Y.path)Y.ang=Math.atan2(Y.path[0].ux,Y.path[0].uz),Ra(Y.ang);var gl=performance.now(),Ia=1,gm=0,cr=0;function bc(e){if(e-gl<Lp){requestAnimationFrame(bc);return}let t=Math.min((e-gl)/1000,0.05);gl=e,_m.frames++;let n=t*Ee.speed,i=e/1000,s=gn.f,r=gn.t;if(Mn.has("KeyW")||Mn.has("ArrowUp"))s+=1;if(Mn.has("KeyS")||Mn.has("ArrowDown"))s-=1;if(Mn.has("KeyD")||Mn.has("ArrowRight"))r+=1;if(Mn.has("KeyA")||Mn.has("ArrowLeft"))r-=1;if(s=Et(s,-1,1),r=Et(r,-1,1),(s||r)&&Y.auto){if(Y.auto=!1,fr(!1),Y.auto=!1,ri(Y,null),Ee.view==="car"||Ee.view==="map")Qt("follow")}for(let d of Ln){if(d===re.rider)continue;if(d===Y&&!d.auto)cm(d,n,s,r);else gc(d,n);Yp(d,n)}if(cr+=n*1000,mc(n,cr),oc(cr),yc(cr),cl!==Y.path)fm();let a=Ee.car||Y,o=It.position.distanceTo(ht.target);if(Gr.position.set(Y.x,Y.y+0.06,Y.z),Gr.scale.setScalar(Et(o/14,1,40)),Gr.material.opacity=0.6+0.25*Math.sin(i*4),Es.position.set(Y.x,Y.y+3.4+o/30,Y.z),Es.visible=Ee.view==="map"||Ee.view==="car"||!!re.rider,Gr.visible=!(re.rider&&Ee.car===re.bus),or.scale.setScalar(Et(o/20,1,30)*(1+0.1*Math.sin(i*5))),As.visible=In.visible=!!Ee.car,Ee.car){let d=Ee.car;As.position.set(d.x,(d.y||0)+0.06,d.z),In.position.lerp(kt.set(d.x-Math.sin(d.ang)*5,6.5+Math.sin(i*1.7)*0.2,d.z-Math.cos(d.ang)*5),1-Math.exp(-t/0.4)),In.rotation.y=d.ang;for(let m of In.rotors)m.rotation.y+=t*38}let l=Pa[Ee.view];kt.set(a.x,l.y+(Ee.view==="map"?0:a.y||0),a.z).sub(ht.target),It.position.add(kt),ht.target.add(kt);let f=Di(a.ang-Ca);if(Ra(a.ang),Ee.view!=="map"&&!Ee.drag)kt.copy(It.position).sub(ht.target).applyAxisAngle(Wn,f),It.position.copy(ht.target).add(kt);if(Ee.settle>0){Ee.settle-=t;let d=l.off(Math.sin(a.ang),Math.cos(a.ang)).add(ht.target);It.position.lerp(d,1-Math.exp(-t/0.22))}ht.update(),Bt.copy(It);let c=1;if(Ee.view==="follow"||Ee.view==="car"||Ee.view==="drone"){kt.copy(It.position).sub(ht.target),c=0.25;for(let d of[1,0.85,0.7,0.56,0.44,0.34]){let m=Pn(ht.target.x+kt.x*d,ht.target.z+kt.z*d);if(!m||ht.target.y+kt.y*d>m.hh+0.6){c=d;break}}}if(Ia+=(c-Ia)*(c<Ia?0.45:0.06),Ia<0.995)Bt.position.copy(ht.target).add(kt.copy(It.position).sub(ht.target).multiplyScalar(Ia));let h=Et(o/45,0.12,25);if(Math.abs(h/Bt.near-1)>0.1||Bt.aspect!==It.aspect)It.near=h,It.updateProjectionMatrix();Bt.near=It.near,Bt.updateProjectionMatrix(),Bt.updateMatrixWorld(),at.fog.near=Math.max(140,o*1.3),at.fog.far=Math.max(1500,o*5),Np.position.set(Bt.position.x,0,Bt.position.z);let u=Et(o*2.4,70,480);if(Math.abs(u/gm-1)>0.12){gm=u;let d=An.shadow.camera;d.left=d.bottom=-u,d.right=d.top=u,d.updateProjectionMatrix(),Br.scale.set(u*2.2,1,u*2.2)}An.target.position.set(a.x,0,a.z),An.position.copy(An.target.position).addScaledVector(Dp,600),Br.position.set(a.x,0.03,a.z),Or.render(at,Bt),ir.render(at,Bt),qp(e),mm(),xm(e),requestAnimationFrame(bc)}Wi();Ls.remove();requestAnimationFrame(bc);function MS(e,t=0.05){for(let n=0;n<e/t;n++){cr+=t*1000;for(let i of Ln){if(i===re.rider)continue;if(gc(i,t),Wt.walkSteps++,Pn(i.x,i.z)&&!(Ct(i.x,i.z,3,jt)&&xi.d<=1.6)){if(Wt.inWall++,Wt.walls.length<30){let s=i.path&&i.path[i.i];Wt.walls.push([i.id,i.mode,+i.x.toFixed(1),+i.z.toFixed(1),s?s.road.k+" "+s.road.n+" w"+s.road.w+" len"+Math.round(s.len):"no path",Ct(i.x,i.z,30,jt)?+xi.d.toFixed(1):-1,ii(i.x,i.z)])}}}mc(t,cr),yc(cr)}return gl=performance.now(),{...Wt,hitPairs:Wt.hitPairs.size}}var bS={stats:_m,renderer:Or,trip:re,startTrip:ml,get simNow(){return cr},soak:MS,heightAt:nl,lightOf:bs,sigOf:_a,engine:rr,routeJS:sc,routeWasm:rl,nodeList:Kt,city:He,state:Ee,actors:Ln,cars:Ut,traffic:Wt,errors:Oa,camera:It,eyeCam:Bt,controls:ht,allowed:ii,inBuilding:Pn,nearSeg:Ct,nearestNode:Rn,route:rn,pickAt:xl,groundAt:vc,goTo:Gi,setHero:dl,setView:Qt,setMode:qr,setTour:fr,rideWith:hl,placeNodes:Vr,keys:Mn,joy:gn,KINDS:lr,get hero(){return Y}};window.demo=bS;
