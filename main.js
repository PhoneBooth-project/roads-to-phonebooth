import{kt,re,We,jn,un,Jn,ie,qe,te,J,p,g,B,k,fe,pe,me,ge,I,cn,dn,hn,fn,ae,pn,mn,gn,$e,Xe,xn,_n,yn,vn,Sn,bn,Tn,Mn,wn,An,En,Cn,Gt,Rn,Nn,Pn,Ln,es,ts,ns,N,Dn,Fn,Bn,In,ws,Un,On,Q,X,Me,we,Ae,oe,Ye,m,Ee,xe,y,Vt,G,S,Ce,le,Y,C,x,f,v,zt,Ht,F,Wt,qt,Ke,Re,E,R,T,Ne,_e,P,ye,Ze,Pe,Le,De,Fe,$t,Xt,Yt,Kt,je,Je,Qe,et,tt,ve,nt,st,rt,it,at,ot,lt,ut,ct,dt,ht,ft,pt,mt,gt,xt,_t,yt,vt,St,Se,bt,Tt,rs,K,Mt,Zt,jt,i,kn,wt,Gn,be,Ve,Vn,ue,Jt,Es,Be,is,as,Et,s,t,h,or,Hn,z,Ie,Ue,Wn,n,H,e,o,a,w,u,ce,en,qn,l,os,V,W,Ct,r,ls,Rt,q,Nt,Pt,c,b,U,Xn,A,d,de,Dt,ke,tn,ne,xs,L,nn,_s,_,Yn,Z,Ft,cs,ds,he,Bt,sn,ee,hs,rn,an,j,Ps,lr,He,Ls,M,Us,Os,It,D,on,Ut,Ge,Zn,Ts,ln,Ms,Ot}from"./main-vvh2m5b3.js";var Lf,bl,Ys,yf=(O,Te)=>{for(var[se,ze,Lt]of Lf||[])for(var Oe=[O],At=globalThis,Qt=At.document,er,ar,ir,ur,$n;ar=Oe.pop();)if(!bl[ar]&&(ir=ze[ar])){bl[ar]=1;for(ur=1;ur<ir.length;ur++)Oe.push(Lt[ir[ur]]);if(!Te&&ar!==O&&(er=Qt&&Qt.head)){if(Ys===void 0)Ys=(ur=Qt.querySelector("meta[property=csp-nonce]"))&&(ur.nonce||ur.getAttribute("nonce"))||"";if($n=Qt.createElement("link"),$n.rel="modulepreload",$n.crossOrigin="",Ys)$n.nonce=Ys;$n.href=new At.URL(ir[0],se),er.appendChild($n)}}},Ld=(O,Te,se,ze)=>{for(var Lt={},Oe=0;Oe<Te.length;Oe++)Lt[Te[Oe]]=se[Oe];(Lf||=[]).push([O,Lt,Te]),bl||={},yf(Te[ze],1)};Ld(import.meta.url,["p73yw8fd","3f9snddc","vvh2m5b3"],[["./main.js",2],["./webgpu-3f9snddc.js",2],["./main-vvh2m5b3.js"]],0);
var Zs={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Df=([O,Te,se])=>{let ze=document.createElementNS("http://www.w3.org/2000/svg",O);if(Object.keys(Te).forEach((Lt)=>{if(Te[Lt]!=null)ze.setAttribute(Lt,String(Te[Lt]))}),se?.length)se.forEach((Lt)=>{let Oe=Df(Lt);ze.appendChild(Oe)});return ze},Uf=(O,Te={})=>{let ze={...Zs,...Te};return Df(["svg",ze,O])};var Nf=(...O)=>{let Te=new Set;for(let se of O){if(typeof se!=="string")continue;for(let ze of se.split(/\s+/))if(ze)Te.add(ze)}return[...Te].join(" ")};var Al=(O)=>{if(O==null||typeof O!=="object")return!1;for(let Te in O)if(Object.prototype.hasOwnProperty.call(O,Te)&&(Te.startsWith("aria-")||Te==="role"||Te==="title")&&O[Te]!=null)return!0;return!1};var If=(O)=>{let Te="",se=!1;for(let ze of O){if(ze==="-"||ze==="_"||ze<=" "){se=Te.length>0;continue}if(Te.length===0)Te+=ze.toLowerCase();else Te+=se?ze.toUpperCase():ze;se=!1}return Te};var Ff=(O)=>{let Te=If(O);return Te.charAt(0).toUpperCase()+Te.slice(1)};var yd=(O)=>Array.from(O.attributes).reduce((Te,se)=>(Te[se.name]=se.value,Te),{}),Of=(O)=>{if(typeof O==="string")return O.split(" ").filter(Boolean);if(!O||!O.class)return[];if(O.class&&typeof O.class==="string")return O.class.split(" ").filter(Boolean);if(O.class&&Array.isArray(O.class))return O.class.filter(Boolean);return[]},Rl=(O,{nameAttr:Te,icons:se,attrs:ze})=>{let Lt=O.getAttribute(Te);if(Lt==null)return;let Oe=Ff(Lt),At=se[Oe];if(!At)return console.warn(`${O.outerHTML} icon name was not found in the provided icons object.`);let Qt=yd(O),er=Al(Qt)||Al(ze)?{}:{"aria-hidden":"true"},ar={...Zs,"data-lucide":Lt,...er,...ze,...Qt},ir=Of(Qt),ur=Of(ze),$n=Nf("lucide",`lucide-${Lt}`,...ir,...ur);if($n)Object.assign(ar,{class:$n});let Qn=Uf(At,ar);return O.parentNode?.replaceChild(Qn,O)};var Cl=[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]];var wl=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Pl=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var Ll=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var yl=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Dl=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var js=[["path",{d:"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"}],["circle",{cx:"16",cy:"5",r:"1",fill:"currentColor"}],["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}]];var Ul=[["path",{d:"M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8"}],["path",{d:"M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11"}],["path",{d:"M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988"}],["circle",{cx:"13",cy:"4",r:"1",fill:"currentColor"}]];var Nl=[["path",{d:"m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8"}],["path",{d:"m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325"}],["path",{d:"m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12"}],["circle",{cx:"14",cy:"4",r:"1",fill:"currentColor"}]];var Il=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Fl=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];var Ol=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var Bl=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var us=({icons:O={},nameAttr:Te="data-lucide",attrs:se={},root:ze=document,inTemplates:Lt}={})=>{if(!Object.values(O).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof ze>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(ze.querySelectorAll(`[${Te}]`)).forEach((At)=>Rl(At,{nameAttr:Te,icons:O,attrs:se})),Lt)Array.from(ze.querySelectorAll("template")).forEach((Qt)=>us({icons:O,nameAttr:Te,attrs:se,root:Qt.content,inTemplates:Lt}));if(Te==="data-lucide"){let At=ze.querySelectorAll("[icon-name]");if(At.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(At).forEach((Qt)=>Rl(Qt,{nameAttr:"icon-name",icons:O,attrs:se}))}};var Hl={icons:{PersonWalking:Nl,PersonRunning:Ul,PersonCycling:js,Eye:wl,Bus:Cl,Map:yl,Video:Bl,Play:Il,Pause:Dl,MapPin:Ll,Landmark:Pl,Store:Fl,Trees:Ol}};us(Hl);var Ha=(O)=>document.querySelector(O),Vi=[];addEventListener("error",(O)=>Vi.push(O.message));addEventListener("unhandledrejection",(O)=>Vi.push(String(O.reason)));var ps=Ha("#loading");var _a;try{let O=await fetch("city.json");if(!O.ok)throw Error("city.json "+O.status);_a=await O.json()}catch(O){throw ps.classList.add("err"),ps.textContent="โหลดแผนที่ไม่ได้: "+O.message,O}function ou(){let O=null,Te=!1,se=null,ze=null;function Lt(Oe,At){ze=O.requestAnimationFrame(Lt),se(Oe,At)}return{start:function(){if(Te===!0)return;if(se===null)return;if(O===null)return;ze=O.requestAnimationFrame(Lt),Te=!0},stop:function(){if(O!==null)O.cancelAnimationFrame(ze);Te=!1},setAnimationLoop:function(Oe){se=Oe},setContext:function(Oe){O=Oe}}}function Bd(O){let Te=new WeakMap;function se(er,ar){let{array:ir,usage:ur}=er,$n=ir.byteLength,Qn=O.createBuffer();O.bindBuffer(ar,Qn),O.bufferData(ar,ir,ur),er.onUploadCallback();let sr;if(ir instanceof Float32Array)sr=O.FLOAT;else if(typeof Float16Array<"u"&&ir instanceof Float16Array)sr=O.HALF_FLOAT;else if(ir instanceof Uint16Array)sr=O.UNSIGNED_SHORT;else if(ir instanceof Int16Array)sr=O.SHORT;else if(ir instanceof Uint32Array)sr=O.UNSIGNED_INT;else if(ir instanceof Int32Array)sr=O.INT;else if(ir instanceof Int8Array)sr=O.BYTE;else if(ir instanceof Uint8Array)sr=O.UNSIGNED_BYTE;else if(ir instanceof Uint8ClampedArray)sr=O.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+ir);return{buffer:Qn,type:sr,bytesPerElement:ir.BYTES_PER_ELEMENT,version:er.version,size:$n}}function ze(er,ar,ir){let{array:ur,updateRanges:$n}=ar;if(O.bindBuffer(ir,er),$n.length===0)O.bufferSubData(ir,0,ur);else{$n.sort(Lt);let Qn=0;for(let sr=1;sr<$n.length;sr++){let cr=$n[Qn],tr=$n[sr];if(tr.start<=cr.start+cr.count+1)cr.count=Math.max(cr.count,tr.start+tr.count-cr.start);else++Qn,$n[Qn]=tr}$n.length=Qn+1;for(let sr=0,cr=$n.length;sr<cr;sr++){let tr=$n[sr];O.bufferSubData(ir,tr.start*ur.BYTES_PER_ELEMENT,ur,tr.start,tr.count)}ar.clearUpdateRanges()}ar.onUploadCallback()}function Lt(er,ar){return er.start-ar.start}function Oe(er){if(er.isInterleavedBufferAttribute)er=er.data;return Te.get(er)}function At(er){if(er.isInterleavedBufferAttribute)er=er.data;let ar=Te.get(er);if(ar)O.deleteBuffer(ar.buffer),Te.delete(er)}function Qt(er,ar){if(er.isInterleavedBufferAttribute)er=er.data;if(er.isGLBufferAttribute){let ur=Te.get(er);if(!ur||ur.version<er.version)Te.set(er,{buffer:er.buffer,type:er.type,bytesPerElement:er.elementSize,version:er.version});return}let ir=Te.get(er);if(ir===void 0)Te.set(er,se(er,ar));else if(ir.version<er.version){if(ir.size!==er.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");ze(ir.buffer,er,ar),ir.version=er.version}}return{get:Oe,remove:At,update:Qt}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Jd=`#ifdef USE_BUMPMAP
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
#endif`,ec=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ac=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ic=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lc=`#define PI 3.141592653589793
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
} // validated`,fc=`vec3 transformedNormal = objectNormal;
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
#endif`,uc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mc="gl_FragColor = linearToOutputTexel( gl_FragColor );",hc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xc=`#ifdef USE_ENVMAP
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
#endif`,gc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_c=`#ifdef USE_ENVMAP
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
#endif`,Sc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vc=`#ifdef USE_ENVMAP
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
#endif`,Ec=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ac=`#ifdef USE_GRADIENTMAP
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
}`,Rc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lc=`#ifdef USE_ANISOTROPY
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
#endif`,yc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ic=`PhysicalMaterial material;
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
#endif`,Fc=`uniform sampler2D dfgLUT;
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
}`,Oc=`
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
#endif`,Bc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yc=`#if defined( USE_POINTS_UV )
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
#endif`,Zc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$c=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qc=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform float backgroundBlurriness;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Xp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,rm=`#define MATCAP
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
}`,am=`#define NORMAL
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
}`,om=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,dm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,gm=`uniform vec3 diffuse;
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
}`,Aa={alphahash_fragment:Hd,alphahash_pars_fragment:kd,alphamap_fragment:Gd,alphamap_pars_fragment:zd,alphatest_fragment:Vd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:qd,batching_pars_vertex:Kd,batching_vertex:Yd,begin_vertex:Zd,beginnormal_vertex:jd,bsdfs:$d,iridescence_fragment:Qd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:ec,clipping_planes_pars_fragment:tc,clipping_planes_pars_vertex:nc,clipping_planes_vertex:rc,color_fragment:ac,color_pars_fragment:oc,color_pars_vertex:ic,color_vertex:sc,common:lc,defaultnormal_vertex:fc,displacementmap_pars_vertex:uc,displacementmap_vertex:dc,emissivemap_fragment:cc,emissivemap_pars_fragment:pc,colorspace_fragment:mc,colorspace_pars_fragment:hc,envmap_fragment:xc,envmap_common_pars_fragment:gc,envmap_pars_fragment:_c,envmap_pars_vertex:Sc,envmap_physical_pars_fragment:Lc,envmap_vertex:vc,fog_vertex:Ec,fog_pars_vertex:Mc,fog_fragment:Tc,fog_pars_fragment:bc,gradientmap_pars_fragment:Ac,lightmap_pars_fragment:Rc,lights_lambert_fragment:Cc,lights_lambert_pars_fragment:wc,lights_pars_begin:Pc,lights_toon_fragment:yc,lights_toon_pars_fragment:Dc,lights_phong_fragment:Uc,lights_phong_pars_fragment:Nc,lights_physical_fragment:Ic,lights_physical_pars_fragment:Fc,lights_fragment_begin:Oc,lights_fragment_maps:Bc,lights_fragment_end:Hc,lightprobes_pars_fragment:kc,logdepthbuf_fragment:Gc,logdepthbuf_pars_fragment:zc,logdepthbuf_pars_vertex:Vc,logdepthbuf_vertex:Wc,map_fragment:Xc,map_pars_fragment:qc,map_particle_fragment:Kc,map_particle_pars_fragment:Yc,metalnessmap_fragment:Zc,metalnessmap_pars_fragment:jc,morphinstance_vertex:$c,morphcolor_vertex:Qc,morphnormal_vertex:Jc,morphtarget_pars_vertex:ep,morphtarget_vertex:tp,normal_fragment_begin:np,normal_fragment_maps:rp,normal_pars_fragment:ap,normal_pars_vertex:op,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:up,iridescence_pars_fragment:dp,opaque_fragment:cp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:hp,dithering_fragment:xp,dithering_pars_fragment:gp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Mp,shadowmask_pars_fragment:Tp,skinbase_vertex:bp,skinning_pars_vertex:Ap,skinning_vertex:Rp,skinnormal_vertex:Cp,specularmap_fragment:wp,specularmap_pars_fragment:Pp,tonemapping_fragment:Lp,tonemapping_pars_fragment:yp,transmission_fragment:Dp,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:Ip,uv_vertex:Fp,worldpos_vertex:Op,background_vert:Bp,background_frag:Hp,backgroundCube_vert:kp,backgroundCube_frag:Gp,cube_vert:zp,cube_frag:Vp,depth_vert:Wp,depth_frag:Xp,distance_vert:qp,distance_frag:Kp,equirect_vert:Yp,equirect_frag:Zp,linedashed_vert:jp,linedashed_frag:$p,meshbasic_vert:Qp,meshbasic_frag:Jp,meshlambert_vert:em,meshlambert_frag:tm,meshmatcap_vert:nm,meshmatcap_frag:rm,meshnormal_vert:am,meshnormal_frag:om,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:lm,meshphysical_frag:fm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:cm,points_frag:pm,shadow_vert:mm,shadow_frag:hm,sprite_vert:xm,sprite_frag:gm};class tl extends ce{constructor(O=1,Te={}){super(O,O,Te);this.isWebGLCubeRenderTarget=!0;let se={width:O,height:O,depth:1},ze=[se,se,se,se,se,se];this.texture=new ne(ze),this._setTextureOptions(Te),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(O,Te){this.texture.type=Te.type,this.texture.colorSpace=Te.colorSpace,this.texture.generateMipmaps=Te.generateMipmaps,this.texture.minFilter=Te.minFilter,this.texture.magFilter=Te.magFilter;let se={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},ze=new _(5,5,5),Lt=new He({name:"CubemapFromEquirect",uniforms:an(se.uniforms),vertexShader:se.vertexShader,fragmentShader:se.fragmentShader,side:p,blending:B});Lt.uniforms.tEquirect.value=Te;let Oe=new d(ze,Lt),At=Te.minFilter;if(Te.minFilter===G)Te.minFilter=y;return new Ge(1,10,this).update(O,Oe),Te.minFilter=At,Oe.geometry.dispose(),Oe.material.dispose(),this}clear(O,Te=!0,se=!0,ze=!0){let Lt=O.getRenderTarget();for(let Oe=0;Oe<6;Oe++)O.setRenderTarget(this,Oe),O.clear(Te,se,ze);O.setRenderTarget(Lt)}}class Vl{constructor(O,Te){this._renderer=O,this._name=Te,this._cubeCamera=new Ge(1,10,null),this._boxMesh=new d(new _(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(O,Te){let se;if(O.mapping===Q||O.mapping===X){if(this._cubemapMaterial===null)this._cubemapMaterial=Hf(this._name);se=this._cubemapMaterial,se.uniforms.flipEnvMap.value=O.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Bf(this._name);se=this._equirectMaterial}return se.uniforms.envMap.value=O,this.render(Te,0,se),Te}render(O,Te,se){let ze=this._boxMesh,Lt=this._cubeCamera;ze.material=se,Lt.renderTarget=O,Lt.activeMipmapLevel=Te;let Oe=O.width>>Te;O.viewport.set(0,0,Oe,Oe),Lt.update(this._renderer,ze),O.viewport.set(0,0,O.width,O.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(O){this._boxMesh.material=O,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Js(O,Te,se){return new tl(O,{minFilter:G,generateMipmaps:Te,type:v,colorSpace:Zt,depthBuffer:se})}function Wi(O,Te,se){return new He({name:O,uniforms:Te,vertexShader:Aa.cube_vert,fragmentShader:se,side:p,blending:B,depthTest:!1,depthWrite:!1})}function Bf(O){return Wi(O+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(O){return Wi(O+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _m=256,kf=256,Sm=512;class iu{constructor(O){this._cubeMapGenerator=new Vl(O,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(O,Te,se=null){let ze=Te*9-1,Lt=(ze<0?Math.max(ze+1,0):Math.pow(2,ze))/64,Oe=Math.min(Math.max(Ue(6/Lt),16),_m),At=Math.min(2*Oe,kf),Qt=2/At,er=2/Oe,ar=Math.max(Math.sqrt(Math.max(Lt*Lt-er*er/3-Qt*Qt/6,0)),0.25*er);if(se!==null&&se.width!==Oe)se.dispose(),se=null;if(se===null)se=Js(Oe,!1,!1),se.texture.minFilter=y;let ir=this._getSourceTarget(O);if(this._blurMaterial===null)this._blurMaterial=vm();let ur=this._blurMaterial.uniforms;return ur.envMap.value=ir.texture,ur.falloff.value=-0.5/(ar*ar),ur.level.value=Math.log2(ir.width/At),ur.sourceSize.value=At,ur.radius.value=Oe>16?Math.ceil(4*ar/Qt):0,this._cubeMapGenerator.render(se,0,this._blurMaterial),se}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(O){let Te=O.image,ze=O.mapping===Q||O.mapping===X?Te[0].width||Te[0].image.width:Te.width/8,Lt=Math.min(Math.max(Ue(ze),kf),Sm);if(this._sourceTarget!==null&&this._sourceTarget.width!==Lt)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Js(Lt,!0,!1);return this._cubeMapGenerator.fromTexture(O,this._sourceTarget),this._sourceTarget}}function vm(){return Wi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ra={common:{diffuse:{value:new r(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o}},envmap:{envMap:{value:null},envMapRotation:{value:new o},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o},normalScale:{value:new n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new r(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new r(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0},uvTransform:{value:new o}},sprite:{diffuse:{value:new r(16777215)},opacity:{value:1},center:{value:new n(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o},alphaMap:{value:null},alphaMapTransform:{value:new o},alphaTest:{value:0}}},ei={basic:{uniforms:j([ra.common,ra.specularmap,ra.envmap,ra.aomap,ra.lightmap,ra.fog]),vertexShader:Aa.meshbasic_vert,fragmentShader:Aa.meshbasic_frag},lambert:{uniforms:j([ra.common,ra.specularmap,ra.envmap,ra.aomap,ra.lightmap,ra.emissivemap,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.fog,ra.lights,{emissive:{value:new r(0)},envMapIntensity:{value:1}}]),vertexShader:Aa.meshlambert_vert,fragmentShader:Aa.meshlambert_frag},phong:{uniforms:j([ra.common,ra.specularmap,ra.envmap,ra.aomap,ra.lightmap,ra.emissivemap,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.fog,ra.lights,{emissive:{value:new r(0)},specular:{value:new r(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Aa.meshphong_vert,fragmentShader:Aa.meshphong_frag},standard:{uniforms:j([ra.common,ra.envmap,ra.aomap,ra.lightmap,ra.emissivemap,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.roughnessmap,ra.metalnessmap,ra.fog,ra.lights,{emissive:{value:new r(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Aa.meshphysical_vert,fragmentShader:Aa.meshphysical_frag},toon:{uniforms:j([ra.common,ra.aomap,ra.lightmap,ra.emissivemap,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.gradientmap,ra.fog,ra.lights,{emissive:{value:new r(0)}}]),vertexShader:Aa.meshtoon_vert,fragmentShader:Aa.meshtoon_frag},matcap:{uniforms:j([ra.common,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.fog,{matcap:{value:null}}]),vertexShader:Aa.meshmatcap_vert,fragmentShader:Aa.meshmatcap_frag},points:{uniforms:j([ra.points,ra.fog]),vertexShader:Aa.points_vert,fragmentShader:Aa.points_frag},dashed:{uniforms:j([ra.common,ra.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Aa.linedashed_vert,fragmentShader:Aa.linedashed_frag},depth:{uniforms:j([ra.common,ra.displacementmap]),vertexShader:Aa.depth_vert,fragmentShader:Aa.depth_frag},normal:{uniforms:j([ra.common,ra.bumpmap,ra.normalmap,ra.displacementmap,{opacity:{value:1}}]),vertexShader:Aa.meshnormal_vert,fragmentShader:Aa.meshnormal_frag},sprite:{uniforms:j([ra.sprite,ra.fog]),vertexShader:Aa.sprite_vert,fragmentShader:Aa.sprite_frag},background:{uniforms:{uvTransform:{value:new o},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Aa.background_vert,fragmentShader:Aa.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o}},vertexShader:Aa.backgroundCube_vert,fragmentShader:Aa.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Aa.cube_vert,fragmentShader:Aa.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Aa.equirect_vert,fragmentShader:Aa.equirect_frag},distance:{uniforms:j([ra.common,ra.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Aa.distance_vert,fragmentShader:Aa.distance_frag},shadow:{uniforms:j([ra.lights,ra.fog,{color:{value:new r(0)},opacity:{value:1}}]),vertexShader:Aa.shadow_vert,fragmentShader:Aa.shadow_frag}};ei.physical={uniforms:j([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o},clearcoatNormalScale:{value:new n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new o},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o},sheen:{value:0},sheenColor:{value:new r(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o},transmissionSamplerSize:{value:new n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o},attenuationDistance:{value:0},attenuationColor:{value:new r(0)},specularColor:{value:new r(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o},anisotropyVector:{value:new n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o}}]),vertexShader:Aa.meshphysical_vert,fragmentShader:Aa.meshphysical_frag};var $s={r:0,b:0,g:0},Em=new l,su=new o;su.set(-1,0,0,0,1,0,0,0,1);function Mm(O,Te,se,ze,Lt,Oe){let At=new r(0),Qt=Lt===!0?0:1,er,ar,ir=null,ur=0,$n=null,Qn=new WeakMap,sr=null;function cr(xr){let _r=xr.isScene===!0?xr.background:null;if(_r&&_r.isTexture){let zn=_r.mapping;if((zn===Q||zn===X||zn===Me||zn===we)&&xr.backgroundBlurriness>0&&_r.isPMREMTexture===!1)_r=tr(xr);else _r=Te.get(_r)}return _r}function tr(xr){let _r=xr.background,zn=Qn.get(xr);if(zn===void 0)zn={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){zn.texture.removeEventListener("dispose",zn.onTextureDispose),zn.texture=null,zn.renderTarget.dispose(),zn.renderTarget=null}},Qn.set(xr,zn);let mr=xr.backgroundBlurriness;if(zn.texture!==_r||zn.version!==_r.pmremVersion||zn.blurriness!==mr){let Mr=_r.image;if(!(Mr&&(_r.isCubeTexture===!0?Mr.length===6&&Mr.includes(void 0)===!1:Mr.height>0)))return null;if(sr===null)sr=new iu(O);if(zn.renderTarget=sr.fromTexture(_r,mr,zn.renderTarget),zn.texture!==_r){if(zn.texture!==null)zn.texture.removeEventListener("dispose",zn.onTextureDispose);_r.addEventListener("dispose",zn.onTextureDispose),zn.texture=_r}zn.version=_r.pmremVersion,zn.blurriness=mr}return zn.renderTarget.texture}function Kn(xr){let _r=!1,zn=cr(xr);if(zn===null)gr(At,Qt);else if(zn&&zn.isColor)gr(zn,1),_r=!0;let mr=O.xr.getEnvironmentBlendMode();if(mr==="additive")se.buffers.color.setClear(0,0,0,1,Oe);else if(mr==="alpha-blend")se.buffers.color.setClear(0,0,0,0,Oe);if(O.autoClear||_r)se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),O.clear(O.autoClearColor,O.autoClearDepth,O.autoClearStencil)}function fr(xr,_r){let zn=cr(_r);if(zn&&zn.isCubeTexture){if(ar===void 0)ar=new d(new _(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:an(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:p,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),ar.geometry.deleteAttribute("normal"),ar.geometry.deleteAttribute("uv"),ar.onBeforeRender=function(mr,Mr,Dr){this.matrixWorld.copyPosition(Dr.matrixWorld)},Object.defineProperty(ar.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),ze.update(ar);if(ar.material.uniforms.envMap.value=zn,ar.material.uniforms.backgroundBlurriness.value=_r.backgroundBlurriness,ar.material.uniforms.backgroundIntensity.value=_r.backgroundIntensity,ar.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(_r.backgroundRotation)).transpose(),zn.isRenderTargetTexture===!1)ar.material.uniforms.backgroundRotation.value.premultiply(su);if(ar.material.toneMapped=a.getTransfer(zn.colorSpace)!==i,ir!==zn||ur!==zn.version||$n!==O.toneMapping)ar.material.needsUpdate=!0,ir=zn,ur=zn.version,$n=O.toneMapping;ar.layers.enableAll(),xr.unshift(ar,ar.geometry,ar.material,0,0,null)}else if(zn&&zn.isTexture){if(er===void 0)er=new d(new he(2,2),new He({name:"BackgroundMaterial",uniforms:an(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:J,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),er.geometry.deleteAttribute("normal"),Object.defineProperty(er.material,"map",{get:function(){return this.uniforms.t2D.value}}),ze.update(er);if(er.material.uniforms.t2D.value=zn,er.material.uniforms.backgroundIntensity.value=_r.backgroundIntensity,er.material.toneMapped=a.getTransfer(zn.colorSpace)!==i,zn.matrixAutoUpdate===!0)zn.updateMatrix();if(er.material.uniforms.uvTransform.value.copy(zn.matrix),ir!==zn||ur!==zn.version||$n!==O.toneMapping)er.material.needsUpdate=!0,ir=zn,ur=zn.version,$n=O.toneMapping;er.layers.enableAll(),xr.unshift(er,er.geometry,er.material,0,0,null)}}function gr(xr,_r){xr.getRGB($s,Ps(O)),se.buffers.color.setClear($s.r,$s.g,$s.b,_r,Oe)}function pr(){if(ar!==void 0)ar.geometry.dispose(),ar.material.dispose(),ar=void 0;if(er!==void 0)er.geometry.dispose(),er.material.dispose(),er=void 0;if(Qn=new WeakMap,sr!==null)sr.dispose(),sr=null}return{getClearColor:function(){return At},setClearColor:function(xr,_r=1){At.set(xr),Qt=_r,gr(At,Qt)},getClearAlpha:function(){return Qt},setClearAlpha:function(xr){Qt=xr,gr(At,Qt)},render:Kn,addToRenderList:fr,dispose:pr}}function Tm(O,Te){let se=O.getParameter(O.MAX_VERTEX_ATTRIBS),ze={},Lt=$n(null),Oe=Lt,At=!1;function Qt(Ar,Pr,Rr,Lr,Fr){let Vr=!1,Cr=ur(Ar,Lr,Rr,Pr);if(Oe!==Cr)Oe=Cr,ar(Oe.object);if(Vr=Qn(Ar,Lr,Rr,Fr),Vr)sr(Ar,Lr,Rr,Fr);if(Fr!==null)Te.update(Fr,O.ELEMENT_ARRAY_BUFFER);if(Vr||At){if(At=!1,pr(Ar,Pr,Rr,Lr),Fr!==null)O.bindBuffer(O.ELEMENT_ARRAY_BUFFER,Te.get(Fr).buffer)}}function er(){return O.createVertexArray()}function ar(Ar){return O.bindVertexArray(Ar)}function ir(Ar){return O.deleteVertexArray(Ar)}function ur(Ar,Pr,Rr,Lr){let Fr=Lr.wireframe===!0,Vr=ze[Pr.id];if(Vr===void 0)Vr={},ze[Pr.id]=Vr;let Cr=Ar.isInstancedMesh===!0?Ar.id:0,Yr=Vr[Cr];if(Yr===void 0)Yr={},Vr[Cr]=Yr;let Br=Yr[Rr.id];if(Br===void 0)Br={},Yr[Rr.id]=Br;let Wr=Br[Fr];if(Wr===void 0)Wr=$n(er()),Br[Fr]=Wr;return Wr}function $n(Ar){let Pr=[],Rr=[],Lr=[];for(let Fr=0;Fr<se;Fr++)Pr[Fr]=0,Rr[Fr]=0,Lr[Fr]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Pr,enabledAttributes:Rr,attributeDivisors:Lr,object:Ar,attributes:{},index:null}}function Qn(Ar,Pr,Rr,Lr){let Fr=Oe.attributes,Vr=Pr.attributes,Cr=0,Yr=Rr.getAttributes();for(let Br in Yr)if(Yr[Br].location>=0){let ga=Fr[Br],ca=Vr[Br];if(ca===void 0){if(Br==="instanceMatrix"&&Ar.instanceMatrix)ca=Ar.instanceMatrix;if(Br==="instanceColor"&&Ar.instanceColor)ca=Ar.instanceColor}if(ga===void 0)return!0;if(ga.attribute!==ca)return!0;if(ca&&ga.data!==ca.data)return!0;Cr++}if(Oe.attributesNum!==Cr)return!0;if(Oe.index!==Lr)return!0;return!1}function sr(Ar,Pr,Rr,Lr){let Fr={},Vr=Pr.attributes,Cr=0,Yr=Rr.getAttributes();for(let Br in Yr)if(Yr[Br].location>=0){let ga=Vr[Br];if(ga===void 0){if(Br==="instanceMatrix"&&Ar.instanceMatrix)ga=Ar.instanceMatrix;if(Br==="instanceColor"&&Ar.instanceColor)ga=Ar.instanceColor}let ca={};if(ca.attribute=ga,ga&&ga.data)ca.data=ga.data;Fr[Br]=ca,Cr++}Oe.attributes=Fr,Oe.attributesNum=Cr,Oe.index=Lr}function cr(){let Ar=Oe.newAttributes;for(let Pr=0,Rr=Ar.length;Pr<Rr;Pr++)Ar[Pr]=0}function tr(Ar){Kn(Ar,0)}function Kn(Ar,Pr){let Rr=Oe.newAttributes,Lr=Oe.enabledAttributes,Fr=Oe.attributeDivisors;if(Rr[Ar]=1,Lr[Ar]===0)O.enableVertexAttribArray(Ar),Lr[Ar]=1;if(Fr[Ar]!==Pr)O.vertexAttribDivisor(Ar,Pr),Fr[Ar]=Pr}function fr(){let Ar=Oe.newAttributes,Pr=Oe.enabledAttributes;for(let Rr=0,Lr=Pr.length;Rr<Lr;Rr++)if(Pr[Rr]!==Ar[Rr])O.disableVertexAttribArray(Rr),Pr[Rr]=0}function gr(Ar,Pr,Rr,Lr,Fr,Vr,Cr){if(Cr===!0)O.vertexAttribIPointer(Ar,Pr,Rr,Fr,Vr);else O.vertexAttribPointer(Ar,Pr,Rr,Lr,Fr,Vr)}function pr(Ar,Pr,Rr,Lr){cr();let Fr=Lr.attributes,Vr=Rr.getAttributes(),Cr=Pr.defaultAttributeValues;for(let Yr in Vr){let Br=Vr[Yr];if(Br.location>=0){let Wr=Fr[Yr];if(Wr===void 0){if(Yr==="instanceMatrix"&&Ar.instanceMatrix)Wr=Ar.instanceMatrix;if(Yr==="instanceColor"&&Ar.instanceColor)Wr=Ar.instanceColor}if(Wr!==void 0){let ga=Wr.normalized,ca=Wr.itemSize,kr=Te.get(Wr);if(kr===void 0)continue;let{buffer:qr,type:ua,bytesPerElement:Sa}=kr,Ma=ua===O.INT||ua===O.UNSIGNED_INT||Wr.gpuType===C;if(Wr.isInterleavedBufferAttribute){let ma=Wr.data,Ya=ma.isInterleavedBuffer===!0?ma.stride:ma.itemSize,ya=Wr.offset;if(ma.isInstancedInterleavedBuffer||ma.isInstancedBufferAttribute){for(let wa=0;wa<Br.locationSize;wa++)Kn(Br.location+wa,ma.meshPerAttribute);if(Ar.isInstancedMesh!==!0&&Lr._maxInstanceCount===void 0)Lr._maxInstanceCount=ma.meshPerAttribute*ma.count}else for(let wa=0;wa<Br.locationSize;wa++)tr(Br.location+wa);O.bindBuffer(O.ARRAY_BUFFER,qr);for(let wa=0;wa<Br.locationSize;wa++)gr(Br.location+wa,ca/Br.locationSize,ua,ga,Ya*Sa,(ya+ca/Br.locationSize*wa)*Sa,Ma)}else{if(Wr.isInstancedBufferAttribute){for(let ma=0;ma<Br.locationSize;ma++)Kn(Br.location+ma,Wr.meshPerAttribute);if(Ar.isInstancedMesh!==!0&&Lr._maxInstanceCount===void 0)Lr._maxInstanceCount=Wr.meshPerAttribute*Wr.count}else for(let ma=0;ma<Br.locationSize;ma++)tr(Br.location+ma);O.bindBuffer(O.ARRAY_BUFFER,qr);for(let ma=0;ma<Br.locationSize;ma++)gr(Br.location+ma,ca/Br.locationSize,ua,ga,ca*Sa,ca/Br.locationSize*ma*Sa,Ma)}}else if(Cr!==void 0){let ga=Cr[Yr];if(ga!==void 0)switch(ga.length){case 2:O.vertexAttrib2fv(Br.location,ga);break;case 3:O.vertexAttrib3fv(Br.location,ga);break;case 4:O.vertexAttrib4fv(Br.location,ga);break;default:O.vertexAttrib1fv(Br.location,ga)}}}}fr()}function xr(){Mr();for(let Ar in ze){let Pr=ze[Ar];for(let Rr in Pr){let Lr=Pr[Rr];for(let Fr in Lr){let Vr=Lr[Fr];for(let Cr in Vr)ir(Vr[Cr].object),delete Vr[Cr];delete Lr[Fr]}}delete ze[Ar]}}function _r(Ar){if(ze[Ar.id]===void 0)return;let Pr=ze[Ar.id];for(let Rr in Pr){let Lr=Pr[Rr];for(let Fr in Lr){let Vr=Lr[Fr];for(let Cr in Vr)ir(Vr[Cr].object),delete Vr[Cr];delete Lr[Fr]}}delete ze[Ar.id]}function zn(Ar){for(let Pr in ze){let Rr=ze[Pr];for(let Lr in Rr){let Fr=Rr[Lr];if(Fr[Ar.id]===void 0)continue;let Vr=Fr[Ar.id];for(let Cr in Vr)ir(Vr[Cr].object),delete Vr[Cr];delete Fr[Ar.id]}}}function mr(Ar){for(let Pr in ze){let Rr=ze[Pr],Lr=Ar.isInstancedMesh===!0?Ar.id:0,Fr=Rr[Lr];if(Fr===void 0)continue;for(let Vr in Fr){let Cr=Fr[Vr];for(let Yr in Cr)ir(Cr[Yr].object),delete Cr[Yr];delete Fr[Vr]}if(delete Rr[Lr],Object.keys(Rr).length===0)delete ze[Pr]}}function Mr(){if(Dr(),At=!0,Oe===Lt)return;Oe=Lt,ar(Oe.object)}function Dr(){Lt.geometry=null,Lt.program=null,Lt.wireframe=!1}return{setup:Qt,reset:Mr,resetDefaultState:Dr,dispose:xr,releaseStatesOfGeometry:_r,releaseStatesOfObject:mr,releaseStatesOfProgram:zn,initAttributes:cr,enableAttribute:tr,disableUnusedAttributes:fr}}function bm(O,Te,se){let ze;function Lt(er){ze=er}function Oe(er,ar){O.drawArrays(ze,er,ar),se.update(ar,ze,1)}function At(er,ar,ir){if(ir===0)return;O.drawArraysInstanced(ze,er,ar,ir),se.update(ar,ze,ir)}function Qt(er,ar,ir){if(ir===0)return;Te.get("WEBGL_multi_draw").multiDrawArraysWEBGL(ze,er,0,ar,0,ir);let $n=0;for(let Qn=0;Qn<ir;Qn++)$n+=ar[Qn];se.update($n,ze,1)}this.setMode=Lt,this.render=Oe,this.renderInstances=At,this.renderMultiDraw=Qt}function Am(O,Te,se,ze){let Lt;function Oe(){if(Lt!==void 0)return Lt;if(Te.has("EXT_texture_filter_anisotropic")===!0){let zn=Te.get("EXT_texture_filter_anisotropic");Lt=O.getParameter(zn.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Lt=0;return Lt}function At(zn){if(zn!==E&&ze.convert(zn)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Qt(zn){let mr=zn===v&&(Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float"));if(zn!==S&&zn!==f&&!mr&&ze.convert(zn)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function er(zn){if(zn==="highp"){if(O.getShaderPrecisionFormat(O.VERTEX_SHADER,O.HIGH_FLOAT).precision>0&&O.getShaderPrecisionFormat(O.FRAGMENT_SHADER,O.HIGH_FLOAT).precision>0)return"highp";zn="mediump"}if(zn==="mediump"){if(O.getShaderPrecisionFormat(O.VERTEX_SHADER,O.MEDIUM_FLOAT).precision>0&&O.getShaderPrecisionFormat(O.FRAGMENT_SHADER,O.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let ar=se.precision!==void 0?se.precision:"highp",ir=er(ar);if(ir!==ar)s("WebGLRenderer:",ar,"not supported, using",ir,"instead."),ar=ir;let ur=se.reversedDepthBuffer===!0&&Te.has("EXT_clip_control"),$n=se.logarithmicDepthBuffer===!0&&ur===!1;if(se.reversedDepthBuffer===!0&&ur===!1)s("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(se.logarithmicDepthBuffer===!0&&ur===!0)s("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let Qn=O.getParameter(O.MAX_TEXTURE_IMAGE_UNITS),sr=O.getParameter(O.MAX_VERTEX_TEXTURE_IMAGE_UNITS),cr=O.getParameter(O.MAX_TEXTURE_SIZE),tr=O.getParameter(O.MAX_CUBE_MAP_TEXTURE_SIZE),Kn=O.getParameter(O.MAX_VERTEX_ATTRIBS),fr=O.getParameter(O.MAX_VERTEX_UNIFORM_VECTORS),gr=O.getParameter(O.MAX_VARYING_VECTORS),pr=O.getParameter(O.MAX_FRAGMENT_UNIFORM_VECTORS),xr=O.getParameter(O.MAX_SAMPLES),_r=O.getParameter(O.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Oe,getMaxPrecision:er,textureFormatReadable:At,textureTypeReadable:Qt,precision:ar,logarithmicDepthBuffer:$n,reversedDepthBuffer:ur,maxTextures:Qn,maxVertexTextures:sr,maxTextureSize:cr,maxCubemapSize:tr,maxAttributes:Kn,maxVertexUniforms:fr,maxVaryings:gr,maxFragmentUniforms:pr,maxSamples:xr,samples:_r}}function Rm(O){let Te=this,se=null,ze=0,Lt=!1,Oe=!1,At=new U,Qt=new o,er={value:null,needsUpdate:!1};this.uniform=er,this.numPlanes=0,this.numIntersection=0,this.init=function(ur,$n){let Qn=ur.length!==0||$n||ze!==0||Lt;return Lt=$n,ze=ur.length,Qn},this.beginShadows=function(){Oe=!0,ir(null)},this.endShadows=function(){Oe=!1},this.setGlobalState=function(ur,$n){se=ir(ur,$n,0)},this.setState=function(ur,$n,Qn){let{clippingPlanes:sr,clipIntersection:cr,clipShadows:tr}=ur,Kn=O.get(ur);if(!Lt||sr===null||sr.length===0||Oe&&!tr)if(Oe)ir(null);else ar();else{let fr=Oe?0:ze,gr=fr*4,pr=Kn.clippingState||null;er.value=pr,pr=ir(sr,$n,gr,Qn);for(let xr=0;xr!==gr;++xr)pr[xr]=se[xr];Kn.clippingState=pr,this.numIntersection=cr?this.numPlanes:0,this.numPlanes+=fr}};function ar(){if(er.value!==se)er.value=se,er.needsUpdate=ze>0;Te.numPlanes=ze,Te.numIntersection=0}function ir(ur,$n,Qn,sr){let cr=ur!==null?ur.length:0,tr=null;if(cr!==0){if(tr=er.value,sr!==!0||tr===null){let Kn=Qn+cr*4,fr=$n.matrixWorldInverse;if(Qt.getNormalMatrix(fr),tr===null||tr.length<Kn)tr=new Float32Array(Kn);for(let gr=0,pr=Qn;gr!==cr;++gr,pr+=4)At.copy(ur[gr]).applyMatrix4(fr,Qt),At.normal.toArray(tr,pr),tr[pr+3]=At.constant}er.value=tr,er.needsUpdate=!0}return Te.numPlanes=cr,Te.numIntersection=0,tr}}var Gf=256,Cm=3,wm=20,lu=256,fu=16,Pm=3,Lm=new e,ym=new r;class el{constructor(O){this._renderer=O,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(O,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(O,Te=0,se=0.1,ze=100,Lt={}){let{size:Oe=256,position:At=Lm}=Lt,Qt=this._renderer;this._setSize(Oe);let er=this._allocateTarget(),ar=this._getSourceTarget(!0);if(Te>0)ar.texture.mipmapsAutoUpdate=!1;let{autoClear:ir,autoClearColor:ur,autoClearDepth:$n,autoClearStencil:Qn}=Qt,sr=O.background;if(Qt.autoClear=!0,Qt.autoClearColor=!0,Qt.autoClearDepth=!0,Qt.autoClearStencil=!0,sr===null)O.background=Qt.getClearColor(ym);let cr=new Ge(se,ze,ar);if(cr.position.copy(At),cr.update(Qt,O),Qt.autoClear=ir,Qt.autoClearColor=ur,Qt.autoClearDepth=$n,Qt.autoClearStencil=Qn,O.background=sr,Te>0)ar.texture.mipmapsAutoUpdate=!0,this._blur(er,Te);return this._applyPMREM(er),er}fromEquirectangular(O,Te=null){return this._fromTexture(O,Te)}fromCubemap(O,Te=null){return this._fromTexture(O,Te)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(O,Te){return Te>0?1-Math.sqrt(1-O/Te):0}_setSize(O){this._cubeSize=Math.max(Gf,Ue(O))}_fromTexture(O,Te){if(O.mapping===Q||O.mapping===X)this._setSize(O.image.length===0?Gf:O.image[0].width||O.image[0].image.width);else this._setSize(O.image.width/4);let se=Te||this._allocateTarget();return this._cubeMapGenerator.fromTexture(O,this._getSourceTarget()),this._applyPMREM(se),se}_allocateTarget(){let O=this._cubeSize,Te=Js(O,!1,!1),se=Math.log2(O)-Cm;for(let ze=0;ze<=se;ze++)Te.texture.mipmaps.push({width:O>>ze,height:O>>ze});return Te.texture.name="PMREM",Te.texture.isPMREMTexture=!0,Te}_getSourceTarget(O=!1){let Te=this._cubeSize,se=this._sourceTarget;if(se===null||se.width!==Te||O&&se.depthBuffer===!1){if(se!==null)se.dispose();this._sourceTarget=Js(Te,!0,O)}return this._sourceTarget}_applyPMREM(O){if(this._ggxMaterial===null)this._ggxMaterial=Dm(),this._integrationMaterial=Um();let Te=this._cubeSize,se=O.texture.mipmaps.length-1,ze=this._ggxMaterial.uniforms;ze.envMap.value=this._sourceTarget.texture;let Lt=this._integrationMaterial.uniforms;Lt.envMap.value=this._sourceTarget.texture,Lt.sourceLod.value=Math.log2(Te/fu);for(let Oe=0;Oe<=se;Oe++){let At=el.lodToRoughness(Oe,se);if(Oe>se-Pm)Lt.roughness.value=At,this._cubeMapGenerator.render(O,Oe,this._integrationMaterial);else{let Qt=At>0?Math.log2(Te)+0.5*Math.log2(6/(lu*Math.pow(At,4)))+0.5:0;ze.roughness.value=At,ze.lodBias.value=Qt,this._cubeMapGenerator.render(O,Oe,this._ggxMaterial)}}}_blur(O,Te){if(this._blurMaterial===null)this._blurMaterial=Nm();let se=this._blurMaterial,ze=se.uniforms,Lt=this._sourceTarget;ze.sigma.value=Math.min(Te,Math.PI)/Math.SQRT2,ze.envMap.value=Lt.texture,this._cubeMapGenerator.render(O,0,se),ze.envMap.value=O.texture,this._cubeMapGenerator.render(Lt,0,se)}}function Dm(){return Wi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lu}u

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
	`)}function Um(){return Wi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fu}},`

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
	`)}function Nm(){return Wi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wm}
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
	`)}function Im(O){let Te=new WeakMap,se=new WeakMap,ze=null;function Lt($n,Qn=!1){if($n===null||$n===void 0)return null;if(Qn)return At($n);return Oe($n)}function Oe($n){if($n&&$n.isTexture){let Qn=$n.mapping;if(Qn===Me||Qn===we)if(Te.has($n)){let sr=Te.get($n).texture;return Qt(sr,$n.mapping)}else{let sr=$n.image;if(sr&&sr.height>0){let cr=new tl(sr.height);return cr.fromEquirectangularTexture(O,$n),Te.set($n,cr),$n.addEventListener("dispose",ar),Qt(cr.texture,$n.mapping)}else return null}}return $n}function At($n){if($n&&$n.isTexture&&$n.isPMREMTexture!==!0){let Qn=$n.mapping,sr=Qn===Me||Qn===we,cr=Qn===Q||Qn===X;if(sr||cr){let tr=se.get($n),Kn=tr!==void 0?tr.texture.pmremVersion:0;if($n.isRenderTargetTexture&&$n.pmremVersion!==Kn){if(ze===null)ze=new el(O);return tr=sr?ze.fromEquirectangular($n,tr):ze.fromCubemap($n,tr),tr.texture.pmremVersion=$n.pmremVersion,se.set($n,tr),tr.texture}else if(tr!==void 0)return tr.texture;else{let fr=$n.image;if(sr&&fr&&fr.height>0||cr&&fr&&er(fr)){if(ze===null)ze=new el(O);return tr=sr?ze.fromEquirectangular($n):ze.fromCubemap($n),tr.texture.pmremVersion=$n.pmremVersion,se.set($n,tr),$n.addEventListener("dispose",ir),tr.texture}else return null}}}return $n}function Qt($n,Qn){if(Qn===Me)$n.mapping=Q;else if(Qn===we)$n.mapping=X;return $n}function er($n){let Qn=0,sr=6;for(let cr=0;cr<sr;cr++)if($n[cr]!==void 0)Qn++;return Qn===sr}function ar($n){let Qn=$n.target;Qn.removeEventListener("dispose",ar);let sr=Te.get(Qn);if(sr!==void 0)Te.delete(Qn),sr.dispose()}function ir($n){let Qn=$n.target;Qn.removeEventListener("dispose",ir);let sr=se.get(Qn);if(sr!==void 0)se.delete(Qn),sr.dispose()}function ur(){if(Te=new WeakMap,se=new WeakMap,ze!==null)ze.dispose(),ze=null}return{get:Lt,dispose:ur}}function Fm(O){let Te={};function se(ze){if(Te[ze]!==void 0)return Te[ze];let Lt=O.getExtension(ze);return Te[ze]=Lt,Lt}return{has:function(ze){return se(ze)!==null},init:function(){se("EXT_color_buffer_float"),se("WEBGL_clip_cull_distance"),se("OES_texture_float_linear"),se("EXT_color_buffer_half_float"),se("WEBGL_multisampled_render_to_texture"),se("WEBGL_render_shared_exponent")},get:function(ze){let Lt=se(ze);if(Lt===null)h("WebGLRenderer: "+ze+" extension not supported.");return Lt}}}function Om(O,Te,se,ze){let Lt={},Oe=new WeakMap,At=new FinalizationRegistry((sr)=>delete Lt[sr]);function Qt(sr){er(sr.target)}function er(sr){if(sr.index!==null)Te.remove(sr.index);for(let tr in sr.attributes)Te.remove(sr.attributes[tr]);sr.removeEventListener("dispose",Qt),delete Lt[sr.id],At.unregister(sr);let cr=Oe.get(sr);if(cr)Te.remove(cr),Oe.delete(sr);if(ze.releaseStatesOfGeometry(sr),sr.isInstancedBufferGeometry===!0)delete sr._maxInstanceCount;se.memory.geometries--}function ar(sr,cr){if(Lt[cr.id]!==void 0)return cr;return cr.addEventListener("dispose",Qt),Lt[cr.id]=new WeakRef(cr),At.register(cr,cr.id,cr),se.memory.geometries++,cr}function ir(sr){let cr=sr.attributes;for(let tr in cr)Te.update(cr[tr],O.ARRAY_BUFFER)}function ur(sr){let cr=sr.index,tr=sr.attributes.position,Kn=0;if(tr===void 0)return;let fr=cr!==null?cr.count:tr.count-1,pr=new(tr.count>=65535?Pt:Nt)(Math.ceil(fr/3)*6,1),xr=pr.array;if(cr!==null){let zn=cr.array;Kn=cr.version;for(let mr=0,Mr=0;mr<fr;mr+=3){let Dr=zn[mr+0],Ar=zn[mr+1],Pr=zn[mr+2];xr[Mr++]=Dr,xr[Mr++]=Ar,xr[Mr++]=Ar,xr[Mr++]=Pr,xr[Mr++]=Pr,xr[Mr++]=Dr}}else{Kn=tr.version;for(let zn=0,mr=0;zn<fr;zn+=3){let Mr=zn+0,Dr=zn+1,Ar=zn+2;xr[mr++]=Mr,xr[mr++]=Dr,xr[mr++]=Dr,xr[mr++]=Ar,xr[mr++]=Ar,xr[mr++]=Mr}}pr.version=Kn;let _r=Oe.get(sr);if(_r)Te.remove(_r);Oe.set(sr,pr)}function $n(sr){let cr=Oe.get(sr);if(cr){let tr=sr.index;if(tr!==null){if(cr.version<tr.version)ur(sr)}}else ur(sr);return Oe.get(sr)}function Qn(){for(let sr in Lt){let cr=Lt[sr].deref();if(cr!==void 0)er(cr)}}return{get:ar,update:ir,getWireframeAttribute:$n,dispose:Qn}}function Bm(O,Te,se){let ze;function Lt(ur){ze=ur}let Oe,At;function Qt(ur){Oe=ur.type,At=ur.bytesPerElement}function er(ur,$n){O.drawElements(ze,$n,Oe,ur*At),se.update($n,ze,1)}function ar(ur,$n,Qn){if(Qn===0)return;O.drawElementsInstanced(ze,$n,Oe,ur*At,Qn),se.update($n,ze,Qn)}function ir(ur,$n,Qn){if(Qn===0)return;Te.get("WEBGL_multi_draw").multiDrawElementsWEBGL(ze,$n,0,Oe,ur,0,Qn);let cr=0;for(let tr=0;tr<Qn;tr++)cr+=$n[tr];se.update(cr,ze,1)}this.setMode=Lt,this.setIndex=Qt,this.render=er,this.renderInstances=ar,this.renderMultiDraw=ir}function Hm(O){let Te={geometries:0,textures:0},se={frame:0,calls:0,triangles:0,points:0,lines:0};function ze(Oe,At,Qt){switch(se.calls++,At){case O.TRIANGLES:se.triangles+=Qt*(Oe/3);break;case O.LINES:se.lines+=Qt*(Oe/2);break;case O.LINE_STRIP:se.lines+=Qt*(Oe-1);break;case O.LINE_LOOP:se.lines+=Qt*Oe;break;case O.POINTS:se.points+=Qt*Oe;break;default:t("WebGLInfo: Unknown draw mode:",At);break}}function Lt(){se.calls=0,se.triangles=0,se.points=0,se.lines=0}return{memory:Te,render:se,programs:null,autoReset:!0,reset:Lt,update:ze}}function km(O,Te,se){let ze=new WeakMap,Lt=new u;function Oe(At,Qt,er){let ar=At.morphTargetInfluences,ir=Qt.morphAttributes.position||Qt.morphAttributes.normal||Qt.morphAttributes.color,ur=ir!==void 0?ir.length:0,$n=ze.get(Qt);if($n===void 0||$n.count!==ur){let Mr=function(){zn.dispose(),ze.delete(Qt),Qt.removeEventListener("dispose",Mr)};if($n!==void 0)$n.texture.dispose();let Qn=Qt.morphAttributes.position!==void 0,sr=Qt.morphAttributes.normal!==void 0,cr=Qt.morphAttributes.color!==void 0,tr=Qt.morphAttributes.position||[],Kn=Qt.morphAttributes.normal||[],fr=Qt.morphAttributes.color||[],gr=0;if(Qn===!0)gr=1;if(sr===!0)gr=2;if(cr===!0)gr=3;let pr=Qt.attributes.position.count*gr,xr=1;if(pr>Te.maxTextureSize)xr=Math.ceil(pr/Te.maxTextureSize),pr=Te.maxTextureSize;let _r=new Float32Array(pr*xr*4*ur),zn=new en(_r,pr,xr,ur);zn.type=f,zn.needsUpdate=!0;let mr=gr*4;for(let Dr=0;Dr<ur;Dr++){let Ar=tr[Dr],Pr=Kn[Dr],Rr=fr[Dr],Lr=pr*xr*4*Dr;for(let Fr=0;Fr<Ar.count;Fr++){let Vr=Fr*mr;if(Qn===!0)Lt.fromBufferAttribute(Ar,Fr),_r[Lr+Vr+0]=Lt.x,_r[Lr+Vr+1]=Lt.y,_r[Lr+Vr+2]=Lt.z,_r[Lr+Vr+3]=0;if(sr===!0)Lt.fromBufferAttribute(Pr,Fr),_r[Lr+Vr+4]=Lt.x,_r[Lr+Vr+5]=Lt.y,_r[Lr+Vr+6]=Lt.z,_r[Lr+Vr+7]=0;if(cr===!0)Lt.fromBufferAttribute(Rr,Fr),_r[Lr+Vr+8]=Lt.x,_r[Lr+Vr+9]=Lt.y,_r[Lr+Vr+10]=Lt.z,_r[Lr+Vr+11]=Rr.itemSize===4?Lt.w:1}}$n={count:ur,texture:zn,size:new n(pr,xr)},ze.set(Qt,$n),Qt.addEventListener("dispose",Mr)}if(At.isInstancedMesh===!0&&At.morphTexture!==null)er.getUniforms().setValue(O,"morphTexture",At.morphTexture,se);else{let Qn=0;for(let cr=0;cr<ar.length;cr++)Qn+=ar[cr];let sr=Qt.morphTargetsRelative?1:1-Qn;er.getUniforms().setValue(O,"morphTargetBaseInfluence",sr),er.getUniforms().setValue(O,"morphTargetInfluences",ar)}er.getUniforms().setValue(O,"morphTargetsTexture",$n.texture,se),er.getUniforms().setValue(O,"morphTargetsTextureSize",$n.size)}return{update:Oe}}function Gm(O,Te,se,ze,Lt){let Oe=new WeakMap;function At(ar){let ir=Lt.render.frame,ur=ar.geometry,$n=Te.get(ar,ur);if(Oe.get($n)!==ir)Te.update($n),Oe.set($n,ir);if(ar.isInstancedMesh){if(ar.hasEventListener("dispose",er)===!1)ar.addEventListener("dispose",er);if(Oe.get(ar)!==ir){if(se.update(ar.instanceMatrix,O.ARRAY_BUFFER),ar.instanceColor!==null)se.update(ar.instanceColor,O.ARRAY_BUFFER);Oe.set(ar,ir)}}if(ar.isSkinnedMesh){let Qn=ar.skeleton;if(Oe.get(Qn)!==ir)Qn.update(),Oe.set(Qn,ir)}return $n}function Qt(){Oe=new WeakMap}function er(ar){let ir=ar.target;if(ir.removeEventListener("dispose",er),ze.releaseStatesOfObject(ir),se.remove(ir.instanceMatrix),ir.instanceColor!==null)se.remove(ir.instanceColor)}return{update:At,dispose:Qt}}var zm={[Dn]:"LINEAR_TONE_MAPPING",[Fn]:"REINHARD_TONE_MAPPING",[Bn]:"CINEON_TONE_MAPPING",[In]:"ACES_FILMIC_TONE_MAPPING",[Un]:"AGX_TONE_MAPPING",[On]:"NEUTRAL_TONE_MAPPING",[ws]:"CUSTOM_TONE_MAPPING"};function Vm(O,Te,se,ze,Lt,Oe){let At=new ce(Te,se,{type:O,depthBuffer:Lt,stencilBuffer:Oe,samples:ze?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Qt=null,er=null,ar=null,ir=new b;ir.setAttribute("position",new c([-1,3,0,-1,-1,0,3,-1,0],3)),ir.setAttribute("uv",new c([0,2,0,0,2,0],2));let ur=new Ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),$n=new d(ir,ur),Qn=new on(-1,1,1,-1,0,1),sr=null,cr=null,tr=!1,Kn,fr=null,gr=[],pr=!1,xr=performance.now();this.setSize=function(_r,zn){if(At.setSize(_r,zn),Qt!==null)Qt.setSize(_r,zn);if(er!==null)er.setSize(_r,zn);for(let mr=0;mr<gr.length;mr++){let Mr=gr[mr];if(Mr.setSize)Mr.setSize(_r,zn)}},this.setEffects=function(_r){gr=_r,pr=gr.length>0&&gr[0].isRenderPass===!0;let{width:zn,height:mr}=At;if(gr.length>0&&Qt===null)Qt=new ce(zn,mr,{type:v,depthBuffer:!1,stencilBuffer:!1}),er=new ce(zn,mr,{type:v,depthBuffer:!1,stencilBuffer:!1});let Mr=Lt===!0&&gr.some((Dr)=>Dr.needsDepthTexture===!0);if(Mr!==(At.depthTexture!==null)){if(Mr===!0&&ar===null){if(ar=new L(zn,mr),Oe===!0)ar.format=T,ar.type=F}At.dispose(),At.depthTexture=Mr?ar:null,At.resolveDepthBuffer=Mr,At.storeMultisampledDepthBuffer=Mr}for(let Dr=0;Dr<gr.length;Dr++){let Ar=gr[Dr];if(Ar.setSize)Ar.setSize(zn,mr);if(Mr&&Ar.needsDepthTexture===!0&&Ar.setDepthTexture)Ar.setDepthTexture(ar)}},this.begin=function(_r,zn){if(tr)return!1;if(_r.toneMapping===N&&gr.length===0)return!1;if(fr=zn,zn!==null){let{width:mr,height:Mr}=zn;if(At.width!==mr||At.height!==Mr)this.setSize(mr,Mr)}if(pr===!1)_r.setRenderTarget(At);return Kn=_r.toneMapping,_r.toneMapping=N,!0},this.hasRenderPass=function(){return pr},this.end=function(_r){_r.toneMapping=Kn,tr=!0;let zn=performance.now(),mr=(zn-xr)/1000;xr=zn;let Mr=At,Dr=Qt;for(let Ar=0;Ar<gr.length;Ar++){let Pr=gr[Ar];if(Pr.enabled===!1)continue;if(Pr.render(_r,Dr,Mr,mr),Pr.needsSwap!==!1)Mr=Dr,Dr=Dr===Qt?er:Qt}if(sr!==_r.outputColorSpace||cr!==_r.toneMapping){if(sr=_r.outputColorSpace,cr=_r.toneMapping,ur.defines={},a.getTransfer(sr)===i)ur.defines.SRGB_TRANSFER="";let Ar=zm[cr];if(Ar)ur.defines[Ar]="";ur.needsUpdate=!0}ur.uniforms.tDiffuse.value=Mr.texture,_r.setRenderTarget(fr),_r.render($n,Qn),fr=null,tr=!1},this.isCompositing=function(){return tr},this.dispose=function(){if(At.dispose(),Qt!==null)Qt.dispose();if(er!==null)er.dispose();if(ar!==null)ar.dispose();ir.dispose(),ur.dispose()}}var uu=new w,du=new L(1,1),cu=new nn(1),pu=new en,mu=new qn,hu=new ne,zf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function Xi(O,Te,se){let ze=O[0];if(ze<=0||ze>0)return O;let Lt=Te*se,Oe=zf[Lt];if(Oe===void 0)Oe=new Float32Array(Lt),zf[Lt]=Oe;if(Te!==0){ze.toArray(Oe,0);for(let At=1,Qt=0;At!==Te;++At)Qt+=se,O[At].toArray(Oe,Qt)}return Oe}function so(O,Te){if(O.length!==Te.length)return!1;for(let se=0,ze=O.length;se<ze;se++)if(O[se]!==Te[se])return!1;return!0}function lo(O,Te){for(let se=0,ze=Te.length;se<ze;se++)O[se]=Te[se]}function nl(O,Te){let se=Vf[Te];if(se===void 0)se=new Int32Array(Te),Vf[Te]=se;for(let ze=0;ze!==Te;++ze)se[ze]=O.allocateTextureUnit();return se}function Wm(O,Te){let se=this.cache;if(se[0]===Te)return;O.uniform1f(this.addr,Te),se[0]=Te}function Xm(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)O.uniform2f(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(so(se,Te))return;O.uniform2fv(this.addr,Te),lo(se,Te)}}function qm(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)O.uniform3f(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else if(Te.r!==void 0){if(se[0]!==Te.r||se[1]!==Te.g||se[2]!==Te.b)O.uniform3f(this.addr,Te.r,Te.g,Te.b),se[0]=Te.r,se[1]=Te.g,se[2]=Te.b}else{if(so(se,Te))return;O.uniform3fv(this.addr,Te),lo(se,Te)}}function Km(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)O.uniform4f(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(so(se,Te))return;O.uniform4fv(this.addr,Te),lo(se,Te)}}function Ym(O,Te){let se=this.cache,ze=Te.elements;if(ze===void 0){if(so(se,Te))return;O.uniformMatrix2fv(this.addr,!1,Te),lo(se,Te)}else{if(so(se,ze))return;qf.set(ze),O.uniformMatrix2fv(this.addr,!1,qf),lo(se,ze)}}function Zm(O,Te){let se=this.cache,ze=Te.elements;if(ze===void 0){if(so(se,Te))return;O.uniformMatrix3fv(this.addr,!1,Te),lo(se,Te)}else{if(so(se,ze))return;Xf.set(ze),O.uniformMatrix3fv(this.addr,!1,Xf),lo(se,ze)}}function jm(O,Te){let se=this.cache,ze=Te.elements;if(ze===void 0){if(so(se,Te))return;O.uniformMatrix4fv(this.addr,!1,Te),lo(se,Te)}else{if(so(se,ze))return;Wf.set(ze),O.uniformMatrix4fv(this.addr,!1,Wf),lo(se,ze)}}function $m(O,Te){let se=this.cache;if(Te=Number(Te),se[0]===Te)return;O.uniform1i(this.addr,Te),se[0]=Te}function Qm(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)O.uniform2i(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(so(se,Te))return;O.uniform2iv(this.addr,Te),lo(se,Te)}}function Jm(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)O.uniform3i(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else{if(so(se,Te))return;O.uniform3iv(this.addr,Te),lo(se,Te)}}function eh(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)O.uniform4i(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(so(se,Te))return;O.uniform4iv(this.addr,Te),lo(se,Te)}}function th(O,Te){let se=this.cache;if(se[0]===Te)return;O.uniform1ui(this.addr,Te),se[0]=Te}function nh(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)O.uniform2ui(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(so(se,Te))return;O.uniform2uiv(this.addr,Te),lo(se,Te)}}function rh(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)O.uniform3ui(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else{if(so(se,Te))return;O.uniform3uiv(this.addr,Te),lo(se,Te)}}function ah(O,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)O.uniform4ui(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(so(se,Te))return;O.uniform4uiv(this.addr,Te),lo(se,Te)}}function rl(O){if(O.version===0)O.compareFunction=Jt,O.needsUpdate=!0;return O}function oh(O,Te,se){let ze=this.cache,Lt=se.allocateTextureUnit();if(ze[0]!==Lt)O.uniform1i(this.addr,Lt),ze[0]=Lt;let Oe;if(this.type===O.SAMPLER_2D_SHADOW)Oe=rl(du);else Oe=uu;se.setTexture2D(Te||Oe,Lt)}function ih(O,Te,se){let ze=this.cache,Lt=se.allocateTextureUnit();if(ze[0]!==Lt)O.uniform1i(this.addr,Lt),ze[0]=Lt;se.setTexture3D(Te||mu,Lt)}function sh(O,Te,se){let ze=this.cache,Lt=se.allocateTextureUnit();if(ze[0]!==Lt)O.uniform1i(this.addr,Lt),ze[0]=Lt;let Oe;if(this.type===O.SAMPLER_CUBE_SHADOW)Oe=rl(cu);else Oe=hu;se.setTextureCube(Te||Oe,Lt)}function lh(O,Te,se){let ze=this.cache,Lt=se.allocateTextureUnit();if(ze[0]!==Lt)O.uniform1i(this.addr,Lt),ze[0]=Lt;se.setTexture2DArray(Te||pu,Lt)}function fh(O){switch(O){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Km;case 35674:return Ym;case 35675:return Zm;case 35676:return jm;case 5124:case 35670:return $m;case 35667:case 35671:return Qm;case 35668:case 35672:return Jm;case 35669:case 35673:return eh;case 5125:return th;case 36294:return nh;case 36295:return rh;case 36296:return ah;case 35678:case 36198:case 36298:case 36306:case 35682:return oh;case 35679:case 36299:case 36307:return ih;case 35680:case 36300:case 36308:case 36293:return sh;case 36289:case 36303:case 36311:case 36292:return lh}}function uh(O,Te){O.uniform1fv(this.addr,Te)}function dh(O,Te){let se=Xi(Te,this.size,2);O.uniform2fv(this.addr,se)}function ch(O,Te){let se=Xi(Te,this.size,3);O.uniform3fv(this.addr,se)}function ph(O,Te){let se=Xi(Te,this.size,4);O.uniform4fv(this.addr,se)}function mh(O,Te){let se=Xi(Te,this.size,4);O.uniformMatrix2fv(this.addr,!1,se)}function hh(O,Te){let se=Xi(Te,this.size,9);O.uniformMatrix3fv(this.addr,!1,se)}function xh(O,Te){let se=Xi(Te,this.size,16);O.uniformMatrix4fv(this.addr,!1,se)}function gh(O,Te){O.uniform1iv(this.addr,Te)}function _h(O,Te){O.uniform2iv(this.addr,Te)}function Sh(O,Te){O.uniform3iv(this.addr,Te)}function vh(O,Te){O.uniform4iv(this.addr,Te)}function Eh(O,Te){O.uniform1uiv(this.addr,Te)}function Mh(O,Te){O.uniform2uiv(this.addr,Te)}function Th(O,Te){O.uniform3uiv(this.addr,Te)}function bh(O,Te){O.uniform4uiv(this.addr,Te)}function Ah(O,Te,se){let ze=this.cache,Lt=Te.length,Oe=nl(se,Lt);if(!so(ze,Oe))O.uniform1iv(this.addr,Oe),lo(ze,Oe);let At;if(this.type===O.SAMPLER_2D_SHADOW)At=rl(du);else At=uu;for(let Qt=0;Qt!==Lt;++Qt)se.setTexture2D(Te[Qt]||At,Oe[Qt])}function Rh(O,Te,se){let ze=this.cache,Lt=Te.length,Oe=nl(se,Lt);if(!so(ze,Oe))O.uniform1iv(this.addr,Oe),lo(ze,Oe);for(let At=0;At!==Lt;++At)se.setTexture3D(Te[At]||mu,Oe[At])}function Ch(O,Te,se){let ze=this.cache,Lt=Te.length,Oe=nl(se,Lt);if(!so(ze,Oe))O.uniform1iv(this.addr,Oe),lo(ze,Oe);let At;if(this.type===O.SAMPLER_CUBE_SHADOW)At=rl(cu);else At=hu;for(let Qt=0;Qt!==Lt;++Qt)se.setTextureCube(Te[Qt]||At,Oe[Qt])}function wh(O,Te,se){let ze=this.cache,Lt=Te.length,Oe=nl(se,Lt);if(!so(ze,Oe))O.uniform1iv(this.addr,Oe),lo(ze,Oe);for(let At=0;At!==Lt;++At)se.setTexture2DArray(Te[At]||pu,Oe[At])}function Ph(O){switch(O){case 5126:return uh;case 35664:return dh;case 35665:return ch;case 35666:return ph;case 35674:return mh;case 35675:return hh;case 35676:return xh;case 5124:case 35670:return gh;case 35667:case 35671:return _h;case 35668:case 35672:return Sh;case 35669:case 35673:return vh;case 5125:return Eh;case 36294:return Mh;case 36295:return Th;case 36296:return bh;case 35678:case 36198:case 36298:case 36306:case 35682:return Ah;case 35679:case 36299:case 36307:return Rh;case 35680:case 36300:case 36308:case 36293:return Ch;case 36289:case 36303:case 36311:case 36292:return wh}}class xu{constructor(O,Te,se){this.id=O,this.addr=se,this.cache=[],this.type=Te.type,this.setValue=fh(Te.type)}}class gu{constructor(O,Te,se){this.id=O,this.addr=se,this.cache=[],this.type=Te.type,this.size=Te.size,this.setValue=Ph(Te.type)}}class _u{constructor(O){this.id=O,this.seq=[],this.map={}}setValue(O,Te,se){let ze=this.seq;for(let Lt=0,Oe=ze.length;Lt!==Oe;++Lt){let At=ze[Lt];At.setValue(O,Te[At.id],se)}}}var kl=/(\w+)(\])?(\[|\.)?/g;function Kf(O,Te){O.seq.push(Te),O.map[Te.id]=Te}function Lh(O,Te,se){let ze=O.name,Lt=ze.length;kl.lastIndex=0;while(!0){let Oe=kl.exec(ze),At=kl.lastIndex,Qt=Oe[1],er=Oe[2]==="]",ar=Oe[3];if(er)Qt=Qt|0;if(ar===void 0||ar==="["&&At+2===Lt){Kf(se,ar===void 0?new xu(Qt,O,Te):new gu(Qt,O,Te));break}else{let ur=se.map[Qt];if(ur===void 0)ur=new _u(Qt),Kf(se,ur);se=ur}}}class Ss{constructor(O,Te){this.seq=[],this.map={};let se=O.getProgramParameter(Te,O.ACTIVE_UNIFORMS);for(let Oe=0;Oe<se;++Oe){let At=O.getActiveUniform(Te,Oe),Qt=O.getUniformLocation(Te,At.name);Lh(At,Qt,this)}let ze=[],Lt=[];for(let Oe of this.seq)if(Oe.type===O.SAMPLER_2D_SHADOW||Oe.type===O.SAMPLER_CUBE_SHADOW||Oe.type===O.SAMPLER_2D_ARRAY_SHADOW)ze.push(Oe);else Lt.push(Oe);if(ze.length>0)this.seq=ze.concat(Lt)}setValue(O,Te,se,ze){let Lt=this.map[Te];if(Lt!==void 0)Lt.setValue(O,se,ze)}setOptional(O,Te,se){let ze=Te[se];if(ze!==void 0)this.setValue(O,se,ze)}static upload(O,Te,se,ze){for(let Lt=0,Oe=Te.length;Lt!==Oe;++Lt){let At=Te[Lt],Qt=se[At.id];if(Qt.needsUpdate!==!1)At.setValue(O,Qt.value,ze)}}static seqWithValue(O,Te){let se=[];for(let ze=0,Lt=O.length;ze!==Lt;++ze){let Oe=O[ze];if(Oe.id in Te)se.push(Oe)}return se}}function Yf(O,Te,se){let ze=O.createShader(Te);return O.shaderSource(ze,se),O.compileShader(ze),ze}var yh=37297,Dh=0;function Uh(O,Te){let se=O.split(`
`),ze=[],Lt=Math.max(Te-6,0),Oe=Math.min(Te+6,se.length);for(let At=Lt;At<Oe;At++){let Qt=At+1;ze.push(`${Qt===Te?">":" "} ${Qt}: ${se[At]}`)}return ze.join(`
`)}var Zf=new o;function Nh(O){a._getMatrix(Zf,a.workingColorSpace,O);let Te=`mat3( ${Zf.elements.map((se)=>se.toFixed(4))} )`;switch(a.getTransfer(O)){case jt:return[Te,"LinearTransferOETF"];case i:return[Te,"sRGBTransferOETF"];default:return s("WebGLProgram: Unsupported color space: ",O),[Te,"LinearTransferOETF"]}}function jf(O,Te,se){let ze=O.getShaderParameter(Te,O.COMPILE_STATUS),Oe=(O.getShaderInfoLog(Te)||"").trim();if(ze&&Oe==="")return"";let At=/ERROR: 0:(\d+)/.exec(Oe);if(At){let Qt=parseInt(At[1]);return se.toUpperCase()+`

`+Oe+`

`+Uh(O.getShaderSource(Te),Qt)}else return Oe}function Ih(O,Te){let se=Nh(Te);return[`vec4 ${O}( vec4 value ) {`,`	return ${se[1]}( vec4( ${se[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fh={[Dn]:"Linear",[Fn]:"Reinhard",[Bn]:"Cineon",[In]:"ACESFilmic",[Un]:"AgX",[On]:"Neutral",[ws]:"Custom"};function Oh(O,Te){let se=Fh[Te];if(se===void 0)return s("WebGLProgram: Unsupported toneMapping:",Te),"vec3 "+O+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+O+"( vec3 color ) { return "+se+"ToneMapping( color ); }"}var Qs=new e;function Bh(){a.getLuminanceCoefficients(Qs);let O=Qs.x.toFixed(4),Te=Qs.y.toFixed(4),se=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${O}, ${Te}, ${se} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Hh(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function kh(O){let Te=[];for(let se in O){let ze=O[se];if(ze===!1)continue;Te.push("#define "+se+" "+ze)}return Te.join(`
`)}function Gh(O,Te){let se={},ze=O.getProgramParameter(Te,O.ACTIVE_ATTRIBUTES);for(let Lt=0;Lt<ze;Lt++){let Oe=O.getActiveAttrib(Te,Lt),At=Oe.name,Qt=1;if(Oe.type===O.FLOAT_MAT2)Qt=2;if(Oe.type===O.FLOAT_MAT3)Qt=3;if(Oe.type===O.FLOAT_MAT4)Qt=4;se[At]={type:Oe.type,location:O.getAttribLocation(Te,At),locationSize:Qt}}return se}function gs(O){return O!==""}function $f(O,Te){let se=Te.numSpotLightShadows+Te.numSpotLightMaps-Te.numSpotLightShadowsWithMaps;return O.replace(/NUM_SUN_LIGHTS/g,Te.numSunLights).replace(/NUM_DIR_LIGHTS/g,Te.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Te.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Te.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,se).replace(/NUM_RECT_AREA_LIGHTS/g,Te.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Te.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Te.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Te.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Te.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Te.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Te.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Te.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Te.numLightProbeGrids)}function Qf(O,Te){return O.replace(/NUM_CLIPPING_PLANES/g,Te.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Te.numClippingPlanes-Te.numClipIntersection)}var zh=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(O){return O.replace(zh,Vh)}function Vh(O,Te){let se=Aa[Te];if(se===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Te+">");return zl(se)}var Wh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(O){return O.replace(Wh,Xh)}function Xh(O,Te,se,ze){let Lt="";for(let Oe=parseInt(Te);Oe<parseInt(se);Oe++)Lt+=ze.replace(/\[\s*i\s*\]/g,"[ "+Oe+" ]").replace(/UNROLLED_LOOP_INDEX/g,Oe);return Lt}function eu(O){let Te=`precision ${O.precision} float;
	precision ${O.precision} int;
	precision ${O.precision} sampler2D;
	precision ${O.precision} samplerCube;
	precision ${O.precision} sampler3D;
	precision ${O.precision} sampler2DArray;
	precision ${O.precision} sampler2DShadow;
	precision ${O.precision} samplerCubeShadow;
	precision ${O.precision} sampler2DArrayShadow;
	precision ${O.precision} isampler2D;
	precision ${O.precision} isampler3D;
	precision ${O.precision} isamplerCube;
	precision ${O.precision} isampler2DArray;
	precision ${O.precision} usampler2D;
	precision ${O.precision} usampler3D;
	precision ${O.precision} usamplerCube;
	precision ${O.precision} usampler2DArray;
	`;if(O.precision==="highp")Te+=`
#define HIGH_PRECISION`;else if(O.precision==="mediump")Te+=`
#define MEDIUM_PRECISION`;else if(O.precision==="lowp")Te+=`
#define LOW_PRECISION`;return Te}var qh={[ie]:"SHADOWMAP_TYPE_PCF",[te]:"SHADOWMAP_TYPE_VSM"};function Kh(O){return qh[O.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yh={[X]:"ENVMAP_MODE_REFRACTION"};function Zh(O){if(O.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Yh[O.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jh={[es]:"ENVMAP_BLENDING_MULTIPLY",[ts]:"ENVMAP_BLENDING_MIX",[ns]:"ENVMAP_BLENDING_ADD"};function $h(O){if(O.envMap===!1)return"ENVMAP_BLENDING_NONE";return jh[O.combine]||"ENVMAP_BLENDING_NONE"}function Qh(O,Te,se,ze){let Lt=O.getContext(),{defines:Oe,vertexShader:At,fragmentShader:Qt}=se,er=Kh(se),ar=se.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",ir=Zh(se),ur=$h(se),$n=Hh(se),Qn=kh(Oe),sr=Lt.createProgram(),cr,tr,Kn=se.glslVersion?"#version "+se.glslVersion+`
`:"";if(se.isRawShaderMaterial){if(cr=["#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,Qn].filter(gs).join(`
`),cr.length>0)cr+=`
`;if(tr=["#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,Qn].filter(gs).join(`
`),tr.length>0)tr+=`
`}else cr=[eu(se),"#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,Qn,se.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",se.batching?"#define USE_BATCHING":"",se.batchingColor?"#define USE_BATCHING_COLOR":"",se.instancing?"#define USE_INSTANCING":"",se.instancingColor?"#define USE_INSTANCING_COLOR":"",se.instancingMorph?"#define USE_INSTANCING_MORPH":"",se.useFog&&se.fog?"#define USE_FOG":"",se.useFog&&se.fogExp2?"#define FOG_EXP2":"",se.map?"#define USE_MAP":"",se.envMap?"#define USE_ENVMAP":"",se.envMap?"#define "+ir:"",se.lightMap?"#define USE_LIGHTMAP":"",se.aoMap?"#define USE_AOMAP":"",se.bumpMap?"#define USE_BUMPMAP":"",se.normalMap?"#define USE_NORMALMAP":"",se.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",se.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",se.displacementMap?"#define USE_DISPLACEMENTMAP":"",se.emissiveMap?"#define USE_EMISSIVEMAP":"",se.anisotropy?"#define USE_ANISOTROPY":"",se.anisotropyMap?"#define USE_ANISOTROPYMAP":"",se.clearcoatMap?"#define USE_CLEARCOATMAP":"",se.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",se.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",se.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",se.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",se.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",se.specularMap?"#define USE_SPECULARMAP":"",se.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",se.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",se.roughnessMap?"#define USE_ROUGHNESSMAP":"",se.metalnessMap?"#define USE_METALNESSMAP":"",se.alphaMap?"#define USE_ALPHAMAP":"",se.alphaHash?"#define USE_ALPHAHASH":"",se.transmission?"#define USE_TRANSMISSION":"",se.transmissionMap?"#define USE_TRANSMISSIONMAP":"",se.thicknessMap?"#define USE_THICKNESSMAP":"",se.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",se.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",se.mapUv?"#define MAP_UV "+se.mapUv:"",se.alphaMapUv?"#define ALPHAMAP_UV "+se.alphaMapUv:"",se.lightMapUv?"#define LIGHTMAP_UV "+se.lightMapUv:"",se.aoMapUv?"#define AOMAP_UV "+se.aoMapUv:"",se.emissiveMapUv?"#define EMISSIVEMAP_UV "+se.emissiveMapUv:"",se.bumpMapUv?"#define BUMPMAP_UV "+se.bumpMapUv:"",se.normalMapUv?"#define NORMALMAP_UV "+se.normalMapUv:"",se.displacementMapUv?"#define DISPLACEMENTMAP_UV "+se.displacementMapUv:"",se.metalnessMapUv?"#define METALNESSMAP_UV "+se.metalnessMapUv:"",se.roughnessMapUv?"#define ROUGHNESSMAP_UV "+se.roughnessMapUv:"",se.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+se.anisotropyMapUv:"",se.clearcoatMapUv?"#define CLEARCOATMAP_UV "+se.clearcoatMapUv:"",se.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+se.clearcoatNormalMapUv:"",se.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+se.clearcoatRoughnessMapUv:"",se.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+se.diffuseRoughnessMapUv:"",se.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+se.iridescenceMapUv:"",se.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+se.iridescenceThicknessMapUv:"",se.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+se.sheenColorMapUv:"",se.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+se.sheenRoughnessMapUv:"",se.specularMapUv?"#define SPECULARMAP_UV "+se.specularMapUv:"",se.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+se.specularColorMapUv:"",se.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+se.specularIntensityMapUv:"",se.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+se.transmissionMapUv:"",se.thicknessMapUv?"#define THICKNESSMAP_UV "+se.thicknessMapUv:"",se.vertexTangents&&se.flatShading===!1?"#define USE_TANGENT":"",se.vertexNormals?"#define HAS_NORMAL":"",se.vertexColors?"#define USE_COLOR":"",se.vertexAlphas?"#define USE_COLOR_ALPHA":"",se.vertexUv1s?"#define USE_UV1":"",se.vertexUv2s?"#define USE_UV2":"",se.vertexUv3s?"#define USE_UV3":"",se.pointsUvs?"#define USE_POINTS_UV":"",se.flatShading?"#define FLAT_SHADED":"",se.skinning?"#define USE_SKINNING":"",se.morphTargets?"#define USE_MORPHTARGETS":"",se.morphNormals&&se.flatShading===!1?"#define USE_MORPHNORMALS":"",se.morphColors?"#define USE_MORPHCOLORS":"",se.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+se.morphTextureStride:"",se.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+se.morphTargetsCount:"",se.doubleSided?"#define DOUBLE_SIDED":"",se.flipSided?"#define FLIP_SIDED":"",se.shadowMapEnabled?"#define USE_SHADOWMAP":"",se.shadowMapEnabled?"#define "+er:"",se.sizeAttenuation?"#define USE_SIZEATTENUATION":"",se.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",se.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),tr=[eu(se),"#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,Qn,se.useFog&&se.fog?"#define USE_FOG":"",se.useFog&&se.fogExp2?"#define FOG_EXP2":"",se.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",se.map?"#define USE_MAP":"",se.matcap?"#define USE_MATCAP":"",se.envMap?"#define USE_ENVMAP":"",se.envMap?"#define "+ar:"",se.envMap?"#define "+ir:"",se.envMap?"#define "+ur:"",se.envMapPMREM?"#define ENVMAP_MAX_LOD "+se.envMapMaxLod+".0":"",se.envMapPMREM?"#define ENVMAP_SIZE "+se.envMapSize+".0":"",se.lightMap?"#define USE_LIGHTMAP":"",se.aoMap?"#define USE_AOMAP":"",se.bumpMap?"#define USE_BUMPMAP":"",se.normalMap?"#define USE_NORMALMAP":"",se.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",se.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",se.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",se.emissiveMap?"#define USE_EMISSIVEMAP":"",se.anisotropy?"#define USE_ANISOTROPY":"",se.anisotropyMap?"#define USE_ANISOTROPYMAP":"",se.clearcoat?"#define USE_CLEARCOAT":"",se.clearcoatMap?"#define USE_CLEARCOATMAP":"",se.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",se.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",se.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",se.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",se.dispersion?"#define USE_DISPERSION":"",se.retroreflection?"#define USE_RETROREFLECTION":"",se.iridescence?"#define USE_IRIDESCENCE":"",se.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",se.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",se.specularMap?"#define USE_SPECULARMAP":"",se.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",se.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",se.roughnessMap?"#define USE_ROUGHNESSMAP":"",se.metalnessMap?"#define USE_METALNESSMAP":"",se.alphaMap?"#define USE_ALPHAMAP":"",se.alphaTest?"#define USE_ALPHATEST":"",se.alphaHash?"#define USE_ALPHAHASH":"",se.sheen?"#define USE_SHEEN":"",se.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",se.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",se.transmission?"#define USE_TRANSMISSION":"",se.transmissionMap?"#define USE_TRANSMISSIONMAP":"",se.thicknessMap?"#define USE_THICKNESSMAP":"",se.vertexTangents&&se.flatShading===!1?"#define USE_TANGENT":"",se.vertexColors||se.instancingColor?"#define USE_COLOR":"",se.vertexAlphas||se.batchingColor?"#define USE_COLOR_ALPHA":"",se.vertexUv1s?"#define USE_UV1":"",se.vertexUv2s?"#define USE_UV2":"",se.vertexUv3s?"#define USE_UV3":"",se.pointsUvs?"#define USE_POINTS_UV":"",se.gradientMap?"#define USE_GRADIENTMAP":"",se.flatShading?"#define FLAT_SHADED":"",se.doubleSided?"#define DOUBLE_SIDED":"",se.flipSided?"#define FLIP_SIDED":"",se.shadowMapEnabled?"#define USE_SHADOWMAP":"",se.shadowMapEnabled?"#define "+er:"",se.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",se.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",se.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",se.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",se.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",se.toneMapping!==N?"#define TONE_MAPPING":"",se.toneMapping!==N?Aa.tonemapping_pars_fragment:"",se.toneMapping!==N?Oh("toneMapping",se.toneMapping):"",se.dithering?"#define DITHERING":"",se.opaque?"#define OPAQUE":"",Aa.colorspace_pars_fragment,Ih("linearToOutputTexel",se.outputColorSpace),Bh(),se.useDepthPacking?"#define DEPTH_PACKING "+se.depthPacking:"",`
`].filter(gs).join(`
`);if(At=zl(At),At=$f(At,se),At=Qf(At,se),Qt=zl(Qt),Qt=$f(Qt,se),Qt=Qf(Qt,se),At=Jf(At),Qt=Jf(Qt),se.isRawShaderMaterial!==!0)Kn=`#version 300 es
`,cr=[$n,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+cr,tr=["#define varying in",se.glslVersion===Es?"":"layout(location = 0) out highp vec4 pc_fragColor;",se.glslVersion===Es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+tr;let fr=Kn+cr+At,gr=Kn+tr+Qt,pr=Yf(Lt,Lt.VERTEX_SHADER,fr),xr=Yf(Lt,Lt.FRAGMENT_SHADER,gr);if(Lt.attachShader(sr,pr),Lt.attachShader(sr,xr),se.index0AttributeName!==void 0)Lt.bindAttribLocation(sr,0,se.index0AttributeName);else if(se.hasPositionAttribute===!0)Lt.bindAttribLocation(sr,0,"position");Lt.linkProgram(sr);function _r(Dr){if(O.debug.checkShaderErrors){let Ar=Lt.getProgramInfoLog(sr)||"",Pr=Lt.getShaderInfoLog(pr)||"",Rr=Lt.getShaderInfoLog(xr)||"",Lr=Ar.trim(),Fr=Pr.trim(),Vr=Rr.trim(),Cr=!0,Yr=!0;if(Lt.getProgramParameter(sr,Lt.LINK_STATUS)===!1)if(Cr=!1,typeof O.debug.onShaderError==="function")O.debug.onShaderError(Lt,sr,pr,xr);else{let Br=jf(Lt,pr,"vertex"),Wr=jf(Lt,xr,"fragment");t("WebGLProgram: Shader Error "+Lt.getError()+" - VALIDATE_STATUS "+Lt.getProgramParameter(sr,Lt.VALIDATE_STATUS)+`

Material Name: `+Dr.name+`
Material Type: `+Dr.type+`

Program Info Log: `+Lr+`
`+Br+`
`+Wr)}else if(Lr!=="")s("WebGLProgram: Program Info Log:",Lr);else if(Fr===""||Vr==="")Yr=!1;if(Yr)Dr.diagnostics={runnable:Cr,programLog:Lr,vertexShader:{log:Fr,prefix:cr},fragmentShader:{log:Vr,prefix:tr}}}Lt.deleteShader(pr),Lt.deleteShader(xr),zn=new Ss(Lt,sr),mr=Gh(Lt,sr)}let zn;this.getUniforms=function(){if(zn===void 0)_r(this);return zn};let mr;this.getAttributes=function(){if(mr===void 0)_r(this);return mr};let Mr=se.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Mr===!1)Mr=Lt.getProgramParameter(sr,yh);return Mr},this.destroy=function(){ze.releaseStatesOfProgram(this),Lt.deleteProgram(sr),this.program=void 0},this.type=se.shaderType,this.name=se.shaderName,this.id=Dh++,this.cacheKey=Te,this.usedTimes=1,this.program=sr,this.vertexShader=pr,this.fragmentShader=xr,this}var Jh=0;class Su{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(O,Te,se){let ze=this._getShaderCacheForMaterial(O);if(ze.has(Te)===!1)ze.add(Te),Te.usedTimes++;if(ze.has(se)===!1)ze.add(se),se.usedTimes++;return this}remove(O){let Te=this.materialCache.get(O);for(let se of Te)if(se.usedTimes--,se.usedTimes===0)this.shaderCache.delete(se.code);return this.materialCache.delete(O),this}getVertexShaderStage(O){return this._getShaderStage(O.vertexShader)}getFragmentShaderStage(O){return this._getShaderStage(O.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(O){let Te=this.materialCache,se=Te.get(O);if(se===void 0)se=new Set,Te.set(O,se);return se}_getShaderStage(O){let Te=this.shaderCache,se=Te.get(O);if(se===void 0)se=new vu(O),Te.set(O,se);return se}}class vu{constructor(O){this.id=Jh++,this.code=O,this.usedTimes=0}}function ex(O){return O===P||O===ve||O===Se}function tx(O,Te,se,ze,Lt,Oe){let At=new os,Qt=new Su,er=new Set,ar=[],ir=new Map,ur=ze.logarithmicDepthBuffer,$n={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Qn(zn){if(er.add(zn),zn===0)return"uv";return`uv${zn}`}function sr(zn,mr,Mr,Dr,Ar,Pr){let Rr=Dr.fog,Lr=Ar.geometry,Fr=zn.isMeshStandardMaterial||zn.isMeshLambertMaterial||zn.isMeshPhongMaterial?Dr.environment:null,Vr=zn.isMeshStandardMaterial||zn.isMeshLambertMaterial&&!zn.envMap||zn.isMeshPhongMaterial&&!zn.envMap,Cr=Te.get(zn.envMap||Fr,Vr),Yr=$n[zn.type],Br=ze.precision;if(zn.precision!==null){if(Br=ze.getMaxPrecision(zn.precision),Br!==zn.precision)s("WebGLProgram.getParameters:",zn.precision,"not supported, using",Br,"instead.")}let Wr=Lr.morphAttributes.position||Lr.morphAttributes.normal||Lr.morphAttributes.color,ga=Wr!==void 0?Wr.length:0,ca=0;if(Lr.morphAttributes.position!==void 0)ca=1;if(Lr.morphAttributes.normal!==void 0)ca=2;if(Lr.morphAttributes.color!==void 0)ca=3;let kr,qr,ua,Sa;if(Yr){let na=ei[Yr];kr=na.vertexShader,qr=na.fragmentShader}else{kr=zn.vertexShader,qr=zn.fragmentShader;let na=Qt.getVertexShaderStage(zn),Ra=Qt.getFragmentShaderStage(zn);Qt.update(zn,na,Ra),ua=na.id,Sa=Ra.id}let Ma=O.getRenderTarget(),ma=O.state.buffers.depth.getReversed(),Ya=Ar.isInstancedMesh===!0,ya=Ar.isBatchedMesh===!0,wa=!!zn.map,qa=!!zn.matcap,Ua=!!Cr,Qa=Ua&&Cr.isPMREMTexture===!0,ro=!!zn.aoMap,xo=!!zn.lightMap,Go=!!zn.bumpMap&&zn.wireframe===!1,Ja=!!zn.normalMap,go=!!zn.displacementMap,Lo=!!zn.emissiveMap,bo=!!zn.metalnessMap,zo=!!zn.roughnessMap,vr=zn.anisotropy>0,Vo=zn.clearcoat>0,Ba=zn.diffuseRoughness>0,uo=zn.dispersion>0,ea=zn.retroreflectivity>0,Va=zn.iridescence>0,va=zn.sheen>0,Ta=zn.transmission>0,Eo=vr&&!!zn.anisotropyMap,dr=Vo&&!!zn.clearcoatMap,nr=Vo&&!!zn.clearcoatNormalMap,Er=Vo&&!!zn.clearcoatRoughnessMap,Gr=Ba&&!!zn.diffuseRoughnessMap,Or=Va&&!!zn.iridescenceMap,Kr=Va&&!!zn.iridescenceThicknessMap,$r=va&&!!zn.sheenColorMap,yr=va&&!!zn.sheenRoughnessMap,Ir=!!zn.specularMap,jr=!!zn.specularColorMap,ha=!!zn.specularIntensityMap,hr=Ta&&!!zn.transmissionMap,Ur=Ta&&!!zn.thicknessMap,Hr=!!zn.gradientMap,Xr=!!zn.alphaMap,ta=zn.alphaTest>0,aa=!!zn.alphaHash,sa=!!zn.extensions,Zr=N;if(zn.toneMapped){if(Ma===null||Ma.isXRRenderTarget===!0)Zr=O.toneMapping}let ba=Qa?Cr.isCompressedCubeTexture?Cr.image[0].mipmaps:Cr.mipmaps:null,pa={shaderID:Yr,shaderType:zn.type,shaderName:zn.name,vertexShader:kr,fragmentShader:qr,defines:zn.defines,customVertexShaderID:ua,customFragmentShaderID:Sa,isRawShaderMaterial:zn.isRawShaderMaterial===!0,glslVersion:zn.glslVersion,precision:Br,batching:ya,batchingColor:ya&&Ar._colorsTexture!==null,instancing:Ya,instancingColor:Ya&&Ar.instanceColor!==null,instancingMorph:Ya&&Ar.morphTexture!==null,outputColorSpace:Ma===null?O.outputColorSpace:Ma.isXRRenderTarget===!0?Ma.texture.colorSpace:a.workingColorSpace,alphaToCoverage:!!zn.alphaToCoverage,map:wa,matcap:qa,envMap:Ua,envMapMode:Ua&&Cr.mapping,envMapPMREM:Qa,envMapMaxLod:Qa?ba.length-1:null,envMapSize:Qa?ba[0].width:null,aoMap:ro,lightMap:xo,bumpMap:Go,normalMap:Ja,displacementMap:go,emissiveMap:Lo,normalMapObjectSpace:Ja&&zn.normalMapType===rs,normalMapTangentSpace:Ja&&zn.normalMapType===Tt,packedNormalMap:Ja&&zn.normalMapType===Tt&&ex(zn.normalMap.format),metalnessMap:bo,roughnessMap:zo,anisotropy:vr,anisotropyMap:Eo,clearcoat:Vo,clearcoatMap:dr,clearcoatNormalMap:nr,clearcoatRoughnessMap:Er,diffuseRoughness:Ba,diffuseRoughnessMap:Gr,dispersion:uo,retroreflection:ea,iridescence:Va,iridescenceMap:Or,iridescenceThicknessMap:Kr,sheen:va,sheenColorMap:$r,sheenRoughnessMap:yr,specularMap:Ir,specularColorMap:jr,specularIntensityMap:ha,transmission:Ta,transmissionMap:hr,thicknessMap:Ur,gradientMap:Hr,opaque:zn.transparent===!1&&zn.blending===k&&zn.alphaToCoverage===!1,alphaMap:Xr,alphaTest:ta,alphaHash:aa,combine:zn.combine,mapUv:wa&&Qn(zn.map.channel),aoMapUv:ro&&Qn(zn.aoMap.channel),lightMapUv:xo&&Qn(zn.lightMap.channel),bumpMapUv:Go&&Qn(zn.bumpMap.channel),normalMapUv:Ja&&Qn(zn.normalMap.channel),displacementMapUv:go&&Qn(zn.displacementMap.channel),emissiveMapUv:Lo&&Qn(zn.emissiveMap.channel),metalnessMapUv:bo&&Qn(zn.metalnessMap.channel),roughnessMapUv:zo&&Qn(zn.roughnessMap.channel),anisotropyMapUv:Eo&&Qn(zn.anisotropyMap.channel),clearcoatMapUv:dr&&Qn(zn.clearcoatMap.channel),clearcoatNormalMapUv:nr&&Qn(zn.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Er&&Qn(zn.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Gr&&Qn(zn.diffuseRoughnessMap.channel),iridescenceMapUv:Or&&Qn(zn.iridescenceMap.channel),iridescenceThicknessMapUv:Kr&&Qn(zn.iridescenceThicknessMap.channel),sheenColorMapUv:$r&&Qn(zn.sheenColorMap.channel),sheenRoughnessMapUv:yr&&Qn(zn.sheenRoughnessMap.channel),specularMapUv:Ir&&Qn(zn.specularMap.channel),specularColorMapUv:jr&&Qn(zn.specularColorMap.channel),specularIntensityMapUv:ha&&Qn(zn.specularIntensityMap.channel),transmissionMapUv:hr&&Qn(zn.transmissionMap.channel),thicknessMapUv:Ur&&Qn(zn.thicknessMap.channel),alphaMapUv:Xr&&Qn(zn.alphaMap.channel),vertexTangents:!!Lr.attributes.tangent&&(Ja||vr),vertexNormals:!!Lr.attributes.normal,vertexColors:zn.vertexColors,vertexAlphas:zn.vertexColors===!0&&!!Lr.attributes.color&&Lr.attributes.color.itemSize===4,pointsUvs:Ar.isPoints===!0&&!!Lr.attributes.uv&&(wa||Xr),fog:!!Rr,useFog:zn.fog===!0,fogExp2:!!Rr&&Rr.isFogExp2,flatShading:zn.wireframe===!1&&(zn.flatShading===!0||Lr.attributes.normal===void 0&&Ja===!1&&(zn.isMeshLambertMaterial||zn.isMeshPhongMaterial||zn.isMeshStandardMaterial||zn.isMeshPhysicalMaterial)),sizeAttenuation:zn.sizeAttenuation===!0,logarithmicDepthBuffer:ur,reversedDepthBuffer:ma,skinning:Ar.isSkinnedMesh===!0,hasPositionAttribute:Lr.attributes.position!==void 0,morphTargets:Lr.morphAttributes.position!==void 0,morphNormals:Lr.morphAttributes.normal!==void 0,morphColors:Lr.morphAttributes.color!==void 0,morphTargetsCount:ga,morphTextureStride:ca,numSunLights:mr.sun.length,numDirLights:mr.directional.length,numPointLights:mr.point.length,numSpotLights:mr.spot.length,numSpotLightMaps:mr.spotLightMap.length,numRectAreaLights:mr.rectArea.length,numHemiLights:mr.hemi.length,numSunLightShadows:mr.sunShadowMap.length,numDirLightShadows:mr.directionalShadowMap.length,numPointLightShadows:mr.pointShadowMap.length,numSpotLightShadows:mr.spotShadowMap.length,numSpotLightShadowsWithMaps:mr.numSpotLightShadowsWithMaps,numLightProbeGrids:Pr.filter((na)=>na.texture!==null).length,numClippingPlanes:Oe.numPlanes,numClipIntersection:Oe.numIntersection,dithering:zn.dithering,shadowMapEnabled:O.shadowMap.enabled&&Mr.length>0,shadowMapType:O.shadowMap.type,toneMapping:Zr,decodeVideoTexture:wa&&zn.map.isVideoTexture===!0&&a.getTransfer(zn.map.colorSpace)===i,decodeVideoTextureEmissive:Lo&&zn.emissiveMap.isVideoTexture===!0&&a.getTransfer(zn.emissiveMap.colorSpace)===i,premultipliedAlpha:zn.premultipliedAlpha,doubleSided:zn.side===g,flipSided:zn.side===p,useDepthPacking:zn.depthPacking>=0,depthPacking:zn.depthPacking||0,index0AttributeName:zn.index0AttributeName,extensionClipCullDistance:sa&&zn.extensions.clipCullDistance===!0&&se.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(sa&&zn.extensions.multiDraw===!0||ya)&&se.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:se.has("KHR_parallel_shader_compile"),customProgramCacheKey:zn.customProgramCacheKey()};return pa.vertexUv1s=er.has(1),pa.vertexUv2s=er.has(2),pa.vertexUv3s=er.has(3),er.clear(),pa}function cr(zn){let mr=[];if(zn.shaderID)mr.push(zn.shaderID);else mr.push(zn.customVertexShaderID),mr.push(zn.customFragmentShaderID);if(zn.defines!==void 0)for(let Mr in zn.defines)mr.push(Mr),mr.push(zn.defines[Mr]);if(zn.isRawShaderMaterial===!1)tr(mr,zn),Kn(mr,zn);return mr.push(zn.customProgramCacheKey),mr.join()}function tr(zn,mr){zn.push(mr.precision),zn.push(mr.outputColorSpace),zn.push(mr.envMapMode),zn.push(mr.envMapPMREM),zn.push(mr.envMapMaxLod),zn.push(mr.envMapSize),zn.push(mr.mapUv),zn.push(mr.alphaMapUv),zn.push(mr.lightMapUv),zn.push(mr.aoMapUv),zn.push(mr.bumpMapUv),zn.push(mr.normalMapUv),zn.push(mr.displacementMapUv),zn.push(mr.emissiveMapUv),zn.push(mr.metalnessMapUv),zn.push(mr.roughnessMapUv),zn.push(mr.anisotropyMapUv),zn.push(mr.clearcoatMapUv),zn.push(mr.clearcoatNormalMapUv),zn.push(mr.clearcoatRoughnessMapUv),zn.push(mr.diffuseRoughnessMapUv),zn.push(mr.iridescenceMapUv),zn.push(mr.iridescenceThicknessMapUv),zn.push(mr.sheenColorMapUv),zn.push(mr.sheenRoughnessMapUv),zn.push(mr.specularMapUv),zn.push(mr.specularColorMapUv),zn.push(mr.specularIntensityMapUv),zn.push(mr.transmissionMapUv),zn.push(mr.thicknessMapUv),zn.push(mr.combine),zn.push(mr.fogExp2),zn.push(mr.sizeAttenuation),zn.push(mr.morphTargetsCount),zn.push(mr.numSunLights),zn.push(mr.numDirLights),zn.push(mr.numPointLights),zn.push(mr.numSpotLights),zn.push(mr.numSpotLightMaps),zn.push(mr.numHemiLights),zn.push(mr.numRectAreaLights),zn.push(mr.numSunLightShadows),zn.push(mr.numDirLightShadows),zn.push(mr.numPointLightShadows),zn.push(mr.numSpotLightShadows),zn.push(mr.numSpotLightShadowsWithMaps),zn.push(mr.numLightProbeGrids),zn.push(mr.shadowMapType),zn.push(mr.toneMapping),zn.push(mr.numClippingPlanes),zn.push(mr.numClipIntersection),zn.push(mr.depthPacking)}function Kn(zn,mr){if(At.disableAll(),mr.instancing)At.enable(0);if(mr.instancingColor)At.enable(1);if(mr.instancingMorph)At.enable(2);if(mr.matcap)At.enable(3);if(mr.envMap)At.enable(4);if(mr.normalMapObjectSpace)At.enable(5);if(mr.normalMapTangentSpace)At.enable(6);if(mr.clearcoat)At.enable(7);if(mr.iridescence)At.enable(8);if(mr.alphaTest)At.enable(9);if(mr.vertexColors)At.enable(10);if(mr.vertexAlphas)At.enable(11);if(mr.vertexUv1s)At.enable(12);if(mr.vertexUv2s)At.enable(13);if(mr.vertexUv3s)At.enable(14);if(mr.vertexTangents)At.enable(15);if(mr.anisotropy)At.enable(16);if(mr.alphaHash)At.enable(17);if(mr.batching)At.enable(18);if(mr.dispersion)At.enable(19);if(mr.retroreflection)At.enable(24);if(mr.diffuseRoughness)At.enable(25);if(mr.batchingColor)At.enable(20);if(mr.gradientMap)At.enable(21);if(mr.packedNormalMap)At.enable(22);if(mr.vertexNormals)At.enable(23);if(zn.push(At.mask),At.disableAll(),mr.fog)At.enable(0);if(mr.useFog)At.enable(1);if(mr.flatShading)At.enable(2);if(mr.logarithmicDepthBuffer)At.enable(3);if(mr.reversedDepthBuffer)At.enable(4);if(mr.skinning)At.enable(5);if(mr.morphTargets)At.enable(6);if(mr.morphNormals)At.enable(7);if(mr.morphColors)At.enable(8);if(mr.premultipliedAlpha)At.enable(9);if(mr.shadowMapEnabled)At.enable(10);if(mr.doubleSided)At.enable(11);if(mr.flipSided)At.enable(12);if(mr.useDepthPacking)At.enable(13);if(mr.dithering)At.enable(14);if(mr.transmission)At.enable(15);if(mr.sheen)At.enable(16);if(mr.opaque)At.enable(17);if(mr.pointsUvs)At.enable(18);if(mr.decodeVideoTexture)At.enable(19);if(mr.decodeVideoTextureEmissive)At.enable(20);if(mr.alphaToCoverage)At.enable(21);if(mr.numLightProbeGrids>0)At.enable(22);if(mr.hasPositionAttribute)At.enable(23);zn.push(At.mask)}function fr(zn){let mr=$n[zn.type],Mr;if(mr){let Dr=ei[mr];Mr=lr.clone(Dr.uniforms)}else Mr=zn.uniforms;return Mr}function gr(zn,mr){let Mr=ir.get(mr);if(Mr!==void 0)++Mr.usedTimes;else Mr=new Qh(O,mr,zn,Lt),ar.push(Mr),ir.set(mr,Mr);return Mr}function pr(zn){if(--zn.usedTimes===0){let mr=ar.indexOf(zn);ar[mr]=ar[ar.length-1],ar.pop(),ir.delete(zn.cacheKey),zn.destroy()}}function xr(zn){Qt.remove(zn)}function _r(){Qt.dispose()}return{getParameters:sr,getProgramCacheKey:cr,getUniforms:fr,acquireProgram:gr,releaseProgram:pr,releaseShaderCache:xr,programs:ar,dispose:_r}}function nx(){let O=new WeakMap;function Te(At){return O.has(At)}function se(At){let Qt=O.get(At);if(Qt===void 0)Qt={},O.set(At,Qt);return Qt}function ze(At){O.delete(At)}function Lt(At,Qt,er){O.get(At)[Qt]=er}function Oe(){O=new WeakMap}return{has:Te,get:se,remove:ze,update:Lt,dispose:Oe}}function rx(O,Te){if(O.groupOrder!==Te.groupOrder)return O.groupOrder-Te.groupOrder;else if(O.renderOrder!==Te.renderOrder)return O.renderOrder-Te.renderOrder;else if(O.material.id!==Te.material.id)return O.material.id-Te.material.id;else if(O.materialVariant!==Te.materialVariant)return O.materialVariant-Te.materialVariant;else if(O.z!==Te.z)return O.z-Te.z;else return O.id-Te.id}function tu(O,Te){if(O.groupOrder!==Te.groupOrder)return O.groupOrder-Te.groupOrder;else if(O.renderOrder!==Te.renderOrder)return O.renderOrder-Te.renderOrder;else if(O.z!==Te.z)return Te.z-O.z;else return O.id-Te.id}function nu(){let O=[],Te=0,se=[],ze=[],Lt=[];function Oe(){Te=0,se.length=0,ze.length=0,Lt.length=0}function At($n){let Qn=0;if($n.isInstancedMesh)Qn+=2;if($n.isSkinnedMesh)Qn+=1;return Qn}function Qt($n,Qn,sr,cr,tr,Kn){let fr=O[Te];if(fr===void 0)fr={id:$n.id,object:$n,geometry:Qn,material:sr,materialVariant:At($n),groupOrder:cr,renderOrder:$n.renderOrder,z:tr,group:Kn},O[Te]=fr;else fr.id=$n.id,fr.object=$n,fr.geometry=Qn,fr.material=sr,fr.materialVariant=At($n),fr.groupOrder=cr,fr.renderOrder=$n.renderOrder,fr.z=tr,fr.group=Kn;return Te++,fr}function er($n,Qn,sr,cr,tr,Kn,fr){if(fr.reversedDepth===!0)tr=-tr;let gr=Qt($n,Qn,sr,cr,tr,Kn);if(sr.transmission>0)ze.push(gr);else if(sr.transparent===!0)Lt.push(gr);else se.push(gr)}function ar($n,Qn,sr,cr,tr,Kn){let fr=Qt($n,Qn,sr,cr,tr,Kn);if(sr.transmission>0)ze.unshift(fr);else if(sr.transparent===!0)Lt.unshift(fr);else se.unshift(fr)}function ir($n,Qn){if(se.length>1)se.sort($n||rx);if(ze.length>1)ze.sort(Qn||tu);if(Lt.length>1)Lt.sort(Qn||tu)}function ur(){for(let $n=Te,Qn=O.length;$n<Qn;$n++){let sr=O[$n];if(sr.id===null)break;sr.id=null,sr.object=null,sr.geometry=null,sr.material=null,sr.group=null}}return{opaque:se,transmissive:ze,transparent:Lt,init:Oe,push:er,unshift:ar,finish:ur,sort:ir}}function ax(){let O=new WeakMap;function Te(ze,Lt){let Oe=O.get(ze),At;if(Oe===void 0)At=new nu,O.set(ze,[At]);else if(Lt>=Oe.length)At=new nu,Oe.push(At);else At=Oe[Lt];return At}function se(){O=new WeakMap}return{get:Te,dispose:se}}function ox(){let O={};return{get:function(Te){if(O[Te.id]!==void 0)return O[Te.id];let se;switch(Te.type){case"SunLight":case"DirectionalLight":se={direction:new e,color:new r};break;case"SpotLight":se={position:new e,direction:new e,color:new r,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":se={position:new e,color:new r,distance:0,decay:0};break;case"HemisphereLight":se={direction:new e,skyColor:new r,groundColor:new r};break;case"RectAreaLight":se={color:new r,position:new e,halfWidth:new e,halfHeight:new e};break}return O[Te.id]=se,se}}}function ix(){let O={};return{get:function(Te){if(O[Te.id]!==void 0)return O[Te.id];let se;switch(Te.type){case"SunLight":case"DirectionalLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"SpotLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"PointLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n,shadowCameraNear:1,shadowCameraFar:1000};break}return O[Te.id]=se,se}}}var sx=0;function lx(O,Te){return(Te.castShadow?2:0)-(O.castShadow?2:0)+(Te.map?1:0)-(O.map?1:0)}function fx(O){let Te=new ox,se=ix(),ze={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Lt=new e,Oe=new l,At=new l;function Qt(ar){let ir=0,ur=0,$n=0,Qn=0,sr=0,cr=0,tr=0,Kn=0,fr=0,gr=0,pr=0,xr=0,_r=0,zn=0,mr=0,Mr=0;ar.sort(lx);for(let Ar=0,Pr=ar.length;Ar<Pr;Ar++){let Rr=ar[Ar],{color:Lr,intensity:Fr,distance:Vr}=Rr,Cr=null;if(Rr.shadow&&Rr.shadow.map)if(Rr.shadow.map.texture.format===P)Cr=Rr.shadow.map.texture;else Cr=Rr.shadow.map.depthTexture||Rr.shadow.map.texture;if(Rr.isAmbientLight)ir+=Lr.r*Fr,ur+=Lr.g*Fr,$n+=Lr.b*Fr;else if(Rr.isSunLight){let Yr=Te.get(Rr);if(Yr.color.copy(Rr.color).multiplyScalar(Rr.intensity),Rr.castShadow){let Br=Rr.shadow,Wr=se.get(Rr);Wr.shadowIntensity=Br.intensity,Wr.shadowBias=Br.bias,Wr.shadowNormalBias=Br.normalBias,Wr.shadowRadius=Br.radius,Wr.shadowMapSize.copy(Br.mapSize).multiply(Br.getFrameExtents()),ze.sunShadow[sr]=Wr,ze.sunShadowMap[sr]=Cr;let ga=Br.getViewportCount();for(let ca=0;ca<ga;ca++)ze.sunShadowMatrix[cr+ca]=Br.getMatrix(ca),ze.sunShadowCascade[cr+ca]=Br._cascadeData[ca];cr+=ga,sr++}ze.sun[Qn]=Yr,Qn++}else if(Rr.isDirectionalLight){let Yr=Te.get(Rr);if(Yr.color.copy(Rr.color).multiplyScalar(Rr.intensity),Rr.castShadow){let Br=Rr.shadow,Wr=se.get(Rr);Wr.shadowIntensity=Br.intensity,Wr.shadowBias=Br.bias,Wr.shadowNormalBias=Br.normalBias,Wr.shadowRadius=Br.radius,Wr.shadowMapSize=Br.mapSize,ze.directionalShadow[tr]=Wr,ze.directionalShadowMap[tr]=Cr,ze.directionalShadowMatrix[tr]=Rr.shadow.matrix,xr++}ze.directional[tr]=Yr,tr++}else if(Rr.isSpotLight){let Yr=Te.get(Rr);Yr.position.setFromMatrixPosition(Rr.matrixWorld),Yr.color.copy(Lr).multiplyScalar(Fr),Yr.distance=Vr,Yr.coneCos=Math.cos(Rr.angle),Yr.penumbraCos=Math.cos(Rr.angle*(1-Rr.penumbra)),Yr.decay=Rr.decay,ze.spot[fr]=Yr;let Br=Rr.shadow;if(Rr.map){if(ze.spotLightMap[mr]=Rr.map,mr++,Br.updateMatrices(Rr),Rr.castShadow)Mr++}if(ze.spotLightMatrix[fr]=Br.matrix,Rr.castShadow){let Wr=se.get(Rr);Wr.shadowIntensity=Br.intensity,Wr.shadowBias=Br.bias,Wr.shadowNormalBias=Br.normalBias,Wr.shadowRadius=Br.radius,Wr.shadowMapSize=Br.mapSize,ze.spotShadow[fr]=Wr,ze.spotShadowMap[fr]=Cr,zn++}fr++}else if(Rr.isRectAreaLight){let Yr=Te.get(Rr);Yr.color.copy(Lr).multiplyScalar(Fr),Yr.halfWidth.set(Rr.width*0.5,0,0),Yr.halfHeight.set(0,Rr.height*0.5,0),ze.rectArea[gr]=Yr,gr++}else if(Rr.isPointLight){let Yr=Te.get(Rr);if(Yr.color.copy(Rr.color).multiplyScalar(Rr.intensity),Yr.distance=Rr.distance,Yr.decay=Rr.decay,Rr.castShadow){let Br=Rr.shadow,Wr=se.get(Rr);Wr.shadowIntensity=Br.intensity,Wr.shadowBias=Br.bias,Wr.shadowNormalBias=Br.normalBias,Wr.shadowRadius=Br.radius,Wr.shadowMapSize=Br.mapSize,Wr.shadowCameraNear=Br.camera.near,Wr.shadowCameraFar=Br.camera.far,ze.pointShadow[Kn]=Wr,ze.pointShadowMap[Kn]=Cr,ze.pointShadowMatrix[Kn]=Rr.shadow.matrix,_r++}ze.point[Kn]=Yr,Kn++}else if(Rr.isHemisphereLight){let Yr=Te.get(Rr);Yr.skyColor.copy(Rr.color).multiplyScalar(Fr),Yr.groundColor.copy(Rr.groundColor).multiplyScalar(Fr),ze.hemi[pr]=Yr,pr++}}if(gr>0)if(O.has("OES_texture_float_linear")===!0)ze.rectAreaLTC1=ra.LTC_FLOAT_1,ze.rectAreaLTC2=ra.LTC_FLOAT_2;else ze.rectAreaLTC1=ra.LTC_HALF_1,ze.rectAreaLTC2=ra.LTC_HALF_2;ze.ambient[0]=ir,ze.ambient[1]=ur,ze.ambient[2]=$n;let Dr=ze.hash;if(Dr.sunLength!==Qn||Dr.directionalLength!==tr||Dr.pointLength!==Kn||Dr.spotLength!==fr||Dr.rectAreaLength!==gr||Dr.hemiLength!==pr||Dr.numSunShadows!==sr||Dr.numDirectionalShadows!==xr||Dr.numPointShadows!==_r||Dr.numSpotShadows!==zn||Dr.numSpotMaps!==mr)ze.sun.length=Qn,ze.directional.length=tr,ze.spot.length=fr,ze.rectArea.length=gr,ze.point.length=Kn,ze.hemi.length=pr,ze.sunShadow.length=sr,ze.sunShadowMap.length=sr,ze.sunShadowMatrix.length=cr,ze.sunShadowCascade.length=cr,ze.directionalShadow.length=xr,ze.directionalShadowMap.length=xr,ze.directionalShadowMatrix.length=xr,ze.pointShadow.length=_r,ze.pointShadowMap.length=_r,ze.pointShadowMatrix.length=_r,ze.spotShadow.length=zn,ze.spotShadowMap.length=zn,ze.spotLightMatrix.length=zn+mr-Mr,ze.spotLightMap.length=mr,ze.numSpotLightShadowsWithMaps=Mr,Dr.sunLength=Qn,Dr.directionalLength=tr,Dr.pointLength=Kn,Dr.spotLength=fr,Dr.rectAreaLength=gr,Dr.hemiLength=pr,Dr.numSunShadows=sr,Dr.numDirectionalShadows=xr,Dr.numPointShadows=_r,Dr.numSpotShadows=zn,Dr.numSpotMaps=mr,ze.version=sx++}function er(ar,ir){let ur=0,$n=0,Qn=0,sr=0,cr=0,tr=0,Kn=ir.matrixWorldInverse;for(let fr=0,gr=ar.length;fr<gr;fr++){let pr=ar[fr];if(pr.isSunLight){let xr=ze.sun[ur];xr.direction.setFromMatrixPosition(pr.matrixWorld),xr.direction.transformDirection(Kn),ur++}else if(pr.isDirectionalLight){let xr=ze.directional[$n];xr.direction.setFromMatrixPosition(pr.matrixWorld),Lt.setFromMatrixPosition(pr.target.matrixWorld),xr.direction.sub(Lt),xr.direction.transformDirection(Kn),$n++}else if(pr.isSpotLight){let xr=ze.spot[sr];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4(Kn),xr.direction.setFromMatrixPosition(pr.matrixWorld),Lt.setFromMatrixPosition(pr.target.matrixWorld),xr.direction.sub(Lt),xr.direction.transformDirection(Kn),sr++}else if(pr.isRectAreaLight){let xr=ze.rectArea[cr];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4(Kn),At.identity(),Oe.copy(pr.matrixWorld),Oe.premultiply(Kn),At.extractRotation(Oe),xr.halfWidth.set(pr.width*0.5,0,0),xr.halfHeight.set(0,pr.height*0.5,0),xr.halfWidth.applyMatrix4(At),xr.halfHeight.applyMatrix4(At),cr++}else if(pr.isPointLight){let xr=ze.point[Qn];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4(Kn),Qn++}else if(pr.isHemisphereLight){let xr=ze.hemi[tr];xr.direction.setFromMatrixPosition(pr.matrixWorld),xr.direction.transformDirection(Kn),tr++}}}return{setup:Qt,setupView:er,state:ze}}function ru(O){let Te=new fx(O),se=[],ze=[],Lt=[];function Oe(ur){ir.camera=ur,se.length=0,ze.length=0,Lt.length=0}function At(ur){if(ur.isLightProbeGrid)Lt.push(ur);else se.push(ur)}function Qt(ur){ze.push(ur)}function er(){Te.setup(se),Lt.sort((ur,$n)=>ur.priority-$n.priority||ur.id-$n.id)}function ar(ur){Te.setupView(se,ur)}let ir={lightsArray:se,shadowsArray:ze,lightProbeGridArray:Lt,camera:null,lights:Te,transmissionRenderTarget:{},textureUnits:0};return{init:Oe,state:ir,setupLights:er,setupLightsView:ar,pushLight:At,pushShadow:Qt}}function ux(O){let Te=new WeakMap;function se(Lt,Oe=0){let At=Te.get(Lt),Qt;if(At===void 0)Qt=new ru(O),Te.set(Lt,[Qt]);else if(Oe>=At.length)Qt=new ru(O),At.push(Qt);else Qt=At[Oe];return Qt}function ze(){Te=new WeakMap}return{get:se,dispose:ze}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`,px=[new e(1,0,0),new e(-1,0,0),new e(0,1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1)],mx=[new e(0,-1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1),new e(0,-1,0),new e(0,-1,0)],au=new l,ms=new e,Gl=new e;function hx(O,Te,se){let ze=new ke,Lt=new n,Oe=new n,At=new u,Qt=new Us,er=new Os,ar={},ir=se.maxTextureSize,ur={[J]:p,[p]:J,[g]:g},$n=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n},radius:{value:4}},vertexShader:dx,fragmentShader:cx}),Qn=$n.clone();Qn.defines.HORIZONTAL_PASS=1;let sr=new b;sr.setAttribute("position",new q(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let cr=new d(sr,$n),tr=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ie;let Kn=this.type;this.render=function(_r,zn,mr){if(tr.enabled===!1)return;if(tr.autoUpdate===!1&&tr.needsUpdate===!1)return;if(_r.length===0)return;if(this.type===qe)s("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ie;let Mr=O.getRenderTarget(),Dr=O.getActiveCubeFace(),Ar=O.getActiveMipmapLevel(),Pr=O.state;if(Pr.setBlending(B),Pr.buffers.depth.getReversed()===!0)Pr.buffers.color.setClear(0,0,0,0);else Pr.buffers.color.setClear(1,1,1,1);Pr.buffers.depth.setTest(!0),Pr.setScissorTest(!1);let Rr=Kn!==this.type;if(Rr)zn.traverse(function(Lr){if(Lr.material)if(Array.isArray(Lr.material))Lr.material.forEach((Fr)=>Fr.needsUpdate=!0);else Lr.material.needsUpdate=!0});for(let Lr=0,Fr=_r.length;Lr<Fr;Lr++){let Vr=_r[Lr],Cr=Vr.shadow;if(Cr===void 0){s("WebGLShadowMap:",Vr,"has no shadow.");continue}if(Cr.autoUpdate===!1&&Cr.needsUpdate===!1)continue;Lt.copy(Cr.mapSize);let Yr=Cr.getFrameExtents();if(Lt.multiply(Yr),Oe.copy(Cr.mapSize),Lt.x>ir||Lt.y>ir){if(Lt.x>ir)Oe.x=Math.floor(ir/Yr.x),Lt.x=Oe.x*Yr.x,Cr.mapSize.x=Oe.x;if(Lt.y>ir)Oe.y=Math.floor(ir/Yr.y),Lt.y=Oe.y*Yr.y,Cr.mapSize.y=Oe.y}let Br=O.state.buffers.depth.getReversed();if(Cr.camera._reversedDepth=Br,Cr.map===null||Rr===!0){if(Cr.map!==null){if(Cr.map.depthTexture!==null)Cr.map.depthTexture.dispose(),Cr.map.depthTexture=null;Cr.map.dispose()}if(this.type===te){if(Vr.isPointLight){s("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Cr.map=new ce(Lt.x,Lt.y,{format:P,type:v,minFilter:y,magFilter:y,generateMipmaps:!1}),Cr.map.texture.name=Vr.name+".shadowMap",Cr.map.depthTexture=new L(Lt.x,Lt.y,f),Cr.map.depthTexture.name=Vr.name+".shadowMapDepth",Cr.map.depthTexture.format=R,Cr.map.depthTexture.compareFunction=null,Cr.map.depthTexture.minFilter=m,Cr.map.depthTexture.magFilter=m}else{if(Vr.isPointLight)Cr.map=new tl(Lt.x),Cr.map.depthTexture=new nn(Lt.x,x);else Cr.map=new ce(Lt.x,Lt.y),Cr.map.depthTexture=new L(Lt.x,Lt.y,x);if(Cr.map.depthTexture.name=Vr.name+".shadowMap",Cr.map.depthTexture.format=R,this.type===ie)Cr.map.depthTexture.compareFunction=Br?ue:be,Cr.map.depthTexture.minFilter=y,Cr.map.depthTexture.magFilter=y;else Cr.map.depthTexture.compareFunction=null,Cr.map.depthTexture.minFilter=m,Cr.map.depthTexture.magFilter=m}Cr.camera.updateProjectionMatrix()}if(Cr.map.isWebGLCubeRenderTarget!==!0&&(Cr.map.width!==Lt.x||Cr.map.height!==Lt.y))Cr.map.setSize(Lt.x,Lt.y);let Wr=Cr.map.isWebGLCubeRenderTarget?6:Cr.getViewportCount();if(Vr.isPointLight!==!0)Cr.updateMatrices(Vr,mr);let ga=(Cr.camera.layers.mask&4294967294)!==0?Cr.camera.layers:mr.layers;for(let ca=0;ca<Wr;ca++){let kr=Cr.getCamera(ca);if(Vr.isPointLight){let{camera:qr,matrix:ua}=Cr,Sa=Vr.distance||qr.far;if(Sa!==qr.far)qr.far=Sa,qr.updateProjectionMatrix();ms.setFromMatrixPosition(Vr.matrixWorld),qr.position.copy(ms),Gl.copy(qr.position),Gl.add(px[ca]),qr.up.copy(mx[ca]),qr.lookAt(Gl),qr.updateMatrixWorld(),ua.makeTranslation(-ms.x,-ms.y,-ms.z),au.multiplyMatrices(qr.projectionMatrix,qr.matrixWorldInverse),Cr._frustum.setFromProjectionMatrix(au,qr.coordinateSystem,qr.reversedDepth)}if(Cr.map.isWebGLCubeRenderTarget)O.setRenderTarget(Cr.map,ca),O.clear();else{if(ca===0)O.setRenderTarget(Cr.map),O.clear();let qr=Cr.getViewport(ca);At.set(Oe.x*qr.x,Oe.y*qr.y,Oe.x*qr.z,Oe.y*qr.w),Pr.viewport(At)}ze=Cr.getFrustum(ca),pr(zn,mr,kr,Vr,ga,this.type)}if(Cr.isPointLightShadow!==!0&&this.type===te)fr(Cr,mr);Cr.needsUpdate=!1}Kn=this.type,tr.needsUpdate=!1,O.setRenderTarget(Mr,Dr,Ar)};function fr(_r,zn){let mr=Te.update(cr);if($n.defines.VSM_SAMPLES!==_r.blurSamples)$n.defines.VSM_SAMPLES=_r.blurSamples,Qn.defines.VSM_SAMPLES=_r.blurSamples,$n.needsUpdate=!0,Qn.needsUpdate=!0;if(_r.mapPass===null)_r.mapPass=new ce(Lt.x,Lt.y,{format:P,type:v});else if(_r.mapPass.width!==_r.map.width||_r.mapPass.height!==_r.map.height)_r.mapPass.setSize(_r.map.width,_r.map.height);$n.uniforms.shadow_pass.value=_r.map.depthTexture,$n.uniforms.resolution.value.set(_r.map.width,_r.map.height),$n.uniforms.radius.value=_r.radius,O.setRenderTarget(_r.mapPass),O.clear(),O.renderBufferDirect(zn,null,mr,$n,cr,null),Qn.uniforms.shadow_pass.value=_r.mapPass.texture,Qn.uniforms.resolution.value.set(_r.map.width,_r.map.height),Qn.uniforms.radius.value=_r.radius,O.setRenderTarget(_r.map),O.clear(),O.renderBufferDirect(zn,null,mr,Qn,cr,null)}function gr(_r,zn,mr,Mr){let Dr=null,Ar=mr.isPointLight===!0?_r.customDistanceMaterial:_r.customDepthMaterial;if(Ar!==void 0)Dr=Ar;else if(Dr=mr.isPointLight===!0?er:Qt,O.localClippingEnabled&&zn.clipShadows===!0&&Array.isArray(zn.clippingPlanes)&&zn.clippingPlanes.length!==0||zn.displacementMap&&zn.displacementScale!==0||zn.alphaMap&&zn.alphaTest>0||zn.map&&zn.alphaTest>0||zn.alphaToCoverage===!0){let Pr=Dr.uuid,Rr=zn.uuid,Lr=ar[Pr];if(Lr===void 0)Lr={},ar[Pr]=Lr;let Fr=Lr[Rr];if(Fr===void 0)Fr=Dr.clone(),Lr[Rr]=Fr,zn.addEventListener("dispose",xr);Dr=Fr}if(Dr.visible=zn.visible,Dr.wireframe=zn.wireframe,Mr===te)Dr.side=zn.shadowSide!==null?zn.shadowSide:zn.side;else Dr.side=zn.shadowSide!==null?zn.shadowSide:ur[zn.side];if(Dr.alphaMap=zn.alphaMap,Dr.alphaTest=zn.alphaToCoverage===!0?0.5:zn.alphaTest,Dr.map=zn.map,Dr.clipShadows=zn.clipShadows,Dr.clippingPlanes=zn.clippingPlanes,Dr.clipIntersection=zn.clipIntersection,Dr.displacementMap=zn.displacementMap,Dr.displacementScale=zn.displacementScale,Dr.displacementBias=zn.displacementBias,Dr.wireframeLinewidth=zn.wireframeLinewidth,Dr.linewidth=zn.linewidth,mr.isPointLight===!0&&Dr.isMeshDistanceMaterial===!0){let Pr=O.properties.get(Dr);Pr.light=mr}return Dr}function pr(_r,zn,mr,Mr,Dr,Ar){if(_r.visible===!1)return;if(_r.layers.test(Dr)&&(_r.isMesh||_r.isLine||_r.isPoints)){if((_r.castShadow||_r.receiveShadow&&Ar===te)&&(!_r.frustumCulled||_r.intersectsFrustum(ze))){_r.modelViewMatrix.multiplyMatrices(mr.matrixWorldInverse,_r.matrixWorld);let Lr=Te.update(_r),Fr=_r.material;if(Array.isArray(Fr)){let Vr=Lr.groups;for(let Cr=0,Yr=Vr.length;Cr<Yr;Cr++){let Br=Vr[Cr],Wr=Fr[Br.materialIndex];if(Wr&&Wr.visible){let ga=gr(_r,Wr,Mr,Ar);_r.onBeforeShadow(O,_r,zn,mr,Lr,ga,Br),O.renderBufferDirect(mr,null,Lr,ga,_r,Br),_r.onAfterShadow(O,_r,zn,mr,Lr,ga,Br)}}}else if(Fr.visible){let Vr=gr(_r,Fr,Mr,Ar);_r.onBeforeShadow(O,_r,zn,mr,Lr,Vr,null),O.renderBufferDirect(mr,null,Lr,Vr,_r,null),_r.onAfterShadow(O,_r,zn,mr,Lr,Vr,null)}}}let Rr=_r.children;for(let Lr=0,Fr=Rr.length;Lr<Fr;Lr++)pr(Rr[Lr],zn,mr,Mr,Dr,Ar)}function xr(_r){_r.target.removeEventListener("dispose",xr);for(let mr in ar){let Mr=ar[mr],Dr=_r.target.uuid;if(Dr in Mr)Mr[Dr].dispose(),delete Mr[Dr]}}}function xx(O,Te){function se(){let hr=!1,Ur=new u,Hr=null,Xr=new u(0,0,0,0);return{setMask:function(ta){if(Hr!==ta&&!hr)O.colorMask(ta,ta,ta,ta),Hr=ta},setLocked:function(ta){hr=ta},setClear:function(ta,aa,sa,Zr,ba){if(ba===!0)ta*=Zr,aa*=Zr,sa*=Zr;if(Ur.set(ta,aa,sa,Zr),Xr.equals(Ur)===!1)O.clearColor(ta,aa,sa,Zr),Xr.copy(Ur)},reset:function(){hr=!1,Hr=null,Xr.set(-1,0,0,0)}}}function ze(){let hr=!1,Ur=!1,Hr=null,Xr=null,ta=null;return{setReversed:function(aa){if(Ur!==aa){let sa=Te.get("EXT_clip_control");if(aa)sa.clipControlEXT(sa.LOWER_LEFT_EXT,sa.ZERO_TO_ONE_EXT);else sa.clipControlEXT(sa.LOWER_LEFT_EXT,sa.NEGATIVE_ONE_TO_ONE_EXT);Ur=aa;let Zr=ta;ta=null,this.setClear(Zr)}},getReversed:function(){return Ur},setTest:function(aa){if(aa)ma(O.DEPTH_TEST);else Ya(O.DEPTH_TEST)},setMask:function(aa){if(Hr!==aa&&!hr)O.depthMask(aa),Hr=aa},setFunc:function(aa){if(Ur)aa=Hn[aa];if(Xr!==aa){switch(aa){case An:O.depthFunc(O.NEVER);break;case En:O.depthFunc(O.ALWAYS);break;case Cn:O.depthFunc(O.LESS);break;case Gt:O.depthFunc(O.LEQUAL);break;case Rn:O.depthFunc(O.EQUAL);break;case Nn:O.depthFunc(O.GEQUAL);break;case Pn:O.depthFunc(O.GREATER);break;case Ln:O.depthFunc(O.NOTEQUAL);break;default:O.depthFunc(O.LEQUAL)}Xr=aa}},setLocked:function(aa){hr=aa},setClear:function(aa){if(ta!==aa){if(ta=aa,Ur)aa=1-aa;O.clearDepth(aa)}},reset:function(){hr=!1,Hr=null,Xr=null,ta=null,Ur=!1}}}function Lt(){let hr=!1,Ur=null,Hr=null,Xr=null,ta=null,aa=null,sa=null,Zr=null,ba=null;return{setTest:function(pa){if(!hr)if(pa)ma(O.STENCIL_TEST);else Ya(O.STENCIL_TEST)},setMask:function(pa){if(Ur!==pa&&!hr)O.stencilMask(pa),Ur=pa},setFunc:function(pa,na,Ra){if(Hr!==pa||Xr!==na||ta!==Ra)O.stencilFunc(pa,na,Ra),Hr=pa,Xr=na,ta=Ra},setOp:function(pa,na,Ra){if(aa!==pa||sa!==na||Zr!==Ra)O.stencilOp(pa,na,Ra),aa=pa,sa=na,Zr=Ra},setLocked:function(pa){hr=pa},setClear:function(pa){if(ba!==pa)O.clearStencil(pa),ba=pa},reset:function(){hr=!1,Ur=null,Hr=null,Xr=null,ta=null,aa=null,sa=null,Zr=null,ba=null}}}let Oe=new se,At=new ze,Qt=new Lt,er={},ar=new WeakMap,ir={},ur={},$n={},Qn=new WeakMap,sr=[],cr=null,tr=!1,Kn=null,fr=null,gr=null,pr=null,xr=null,_r=null,zn=null,mr=new r(0,0,0),Mr=0,Dr=!1,Ar=null,Pr=null,Rr=null,Lr=null,Fr=null,Vr=O.getParameter(O.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Cr=!1,Yr=0,Br=O.getParameter(O.VERSION);if(Br.indexOf("WebGL")!==-1)Yr=parseFloat(/^WebGL (\d)/.exec(Br)[1]),Cr=Yr>=1;else if(Br.indexOf("OpenGL ES")!==-1)Yr=parseFloat(/^OpenGL ES (\d)/.exec(Br)[1]),Cr=Yr>=2;let Wr=null,ga={},ca=O.getParameter(O.SCISSOR_BOX),kr=O.getParameter(O.VIEWPORT),qr=new u().fromArray(ca),ua=new u().fromArray(kr);function Sa(hr,Ur,Hr,Xr){let ta=new Uint8Array(4),aa=O.createTexture();O.bindTexture(hr,aa),O.texParameteri(hr,O.TEXTURE_MIN_FILTER,O.NEAREST),O.texParameteri(hr,O.TEXTURE_MAG_FILTER,O.NEAREST);for(let sa=0;sa<Hr;sa++)if(hr===O.TEXTURE_3D||hr===O.TEXTURE_2D_ARRAY)O.texImage3D(Ur,0,O.RGBA,1,1,Xr,0,O.RGBA,O.UNSIGNED_BYTE,ta);else O.texImage2D(Ur+sa,0,O.RGBA,1,1,0,O.RGBA,O.UNSIGNED_BYTE,ta);return aa}let Ma={};Ma[O.TEXTURE_2D]=Sa(O.TEXTURE_2D,O.TEXTURE_2D,1),Ma[O.TEXTURE_CUBE_MAP]=Sa(O.TEXTURE_CUBE_MAP,O.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ma[O.TEXTURE_2D_ARRAY]=Sa(O.TEXTURE_2D_ARRAY,O.TEXTURE_2D_ARRAY,1,1),Ma[O.TEXTURE_3D]=Sa(O.TEXTURE_3D,O.TEXTURE_3D,1,1),Oe.setClear(0,0,0,1),At.setClear(1),Qt.setClear(0),ma(O.DEPTH_TEST),At.setFunc(Gt),Ja(!1),go(un),ma(O.CULL_FACE),xo(B);function ma(hr){if(ir[hr]!==!0)O.enable(hr),ir[hr]=!0}function Ya(hr){if(ir[hr]!==!1)O.disable(hr),ir[hr]=!1}function ya(hr,Ur){if(hr===O.FRAMEBUFFER){if($n[O.DRAW_FRAMEBUFFER]===Ur&&$n[O.READ_FRAMEBUFFER]===Ur)return!1;return O.bindFramebuffer(O.FRAMEBUFFER,Ur),$n[O.DRAW_FRAMEBUFFER]=Ur,$n[O.READ_FRAMEBUFFER]=Ur,!0}if($n[hr]===Ur)return!1;return O.bindFramebuffer(hr,Ur),$n[hr]=Ur,!0}function wa(hr){if(hr===O.FRAMEBUFFER)hr=O.DRAW_FRAMEBUFFER;return $n[hr]||null}function qa(hr,Ur){let Hr=sr,Xr=!1;if(hr){if(Hr=Qn.get(Ur),Hr===void 0)Hr=[],Qn.set(Ur,Hr);let ta=hr.textures;if(Hr.length!==ta.length||Hr[0]!==O.COLOR_ATTACHMENT0){for(let aa=0,sa=ta.length;aa<sa;aa++)Hr[aa]=O.COLOR_ATTACHMENT0+aa;Hr.length=ta.length,Xr=!0}}else if(Hr[0]!==O.BACK)Hr[0]=O.BACK,Xr=!0;if(Xr)O.drawBuffers(Hr)}function Ua(hr){if(cr!==hr)return O.useProgram(hr),cr=hr,!0;return!1}let Qa={[I]:O.FUNC_ADD,[cn]:O.FUNC_SUBTRACT,[dn]:O.FUNC_REVERSE_SUBTRACT};Qa[hn]=O.MIN,Qa[fn]=O.MAX;let ro={[ae]:O.ZERO,[pn]:O.ONE,[mn]:O.SRC_COLOR,[$e]:O.SRC_ALPHA,[Sn]:O.SRC_ALPHA_SATURATE,[yn]:O.DST_COLOR,[xn]:O.DST_ALPHA,[gn]:O.ONE_MINUS_SRC_COLOR,[Xe]:O.ONE_MINUS_SRC_ALPHA,[vn]:O.ONE_MINUS_DST_COLOR,[_n]:O.ONE_MINUS_DST_ALPHA,[bn]:O.CONSTANT_COLOR,[Tn]:O.ONE_MINUS_CONSTANT_COLOR,[Mn]:O.CONSTANT_ALPHA,[wn]:O.ONE_MINUS_CONSTANT_ALPHA};function xo(hr,Ur,Hr,Xr,ta,aa,sa,Zr,ba,pa){if(hr===B){if(tr===!0)Ya(O.BLEND),tr=!1;return}if(tr===!1)ma(O.BLEND),tr=!0;if(hr!==ge){if(hr!==Kn||pa!==Dr){if(fr!==I||xr!==I)O.blendEquation(O.FUNC_ADD),fr=I,xr=I;if(pa)switch(hr){case k:O.blendFuncSeparate(O.ONE,O.ONE_MINUS_SRC_ALPHA,O.ONE,O.ONE_MINUS_SRC_ALPHA);break;case fe:O.blendFunc(O.ONE,O.ONE);break;case pe:O.blendFuncSeparate(O.ZERO,O.ONE_MINUS_SRC_COLOR,O.ZERO,O.ONE);break;case me:O.blendFuncSeparate(O.DST_COLOR,O.ONE_MINUS_SRC_ALPHA,O.ZERO,O.ONE);break;default:t("WebGLState: Invalid blending: ",hr);break}else switch(hr){case k:O.blendFuncSeparate(O.SRC_ALPHA,O.ONE_MINUS_SRC_ALPHA,O.ONE,O.ONE_MINUS_SRC_ALPHA);break;case fe:O.blendFuncSeparate(O.SRC_ALPHA,O.ONE,O.ONE,O.ONE);break;case pe:t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case me:t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t("WebGLState: Invalid blending: ",hr);break}gr=null,pr=null,_r=null,zn=null,mr.set(0,0,0),Mr=0,Kn=hr,Dr=pa}return}if(ta=ta||Ur,aa=aa||Hr,sa=sa||Xr,Ur!==fr||ta!==xr)O.blendEquationSeparate(Qa[Ur],Qa[ta]),fr=Ur,xr=ta;if(Hr!==gr||Xr!==pr||aa!==_r||sa!==zn)O.blendFuncSeparate(ro[Hr],ro[Xr],ro[aa],ro[sa]),gr=Hr,pr=Xr,_r=aa,zn=sa;if(Zr.equals(mr)===!1||ba!==Mr)O.blendColor(Zr.r,Zr.g,Zr.b,ba),mr.copy(Zr),Mr=ba;Kn=hr,Dr=!1}function Go(hr,Ur){hr.side===g?Ya(O.CULL_FACE):ma(O.CULL_FACE);let Hr=hr.side===p;if(Ur)Hr=!Hr;Ja(Hr),hr.blending===k&&hr.transparent===!1?xo(B):xo(hr.blending,hr.blendEquation,hr.blendSrc,hr.blendDst,hr.blendEquationAlpha,hr.blendSrcAlpha,hr.blendDstAlpha,hr.blendColor,hr.blendAlpha,hr.premultipliedAlpha),At.setFunc(hr.depthFunc),At.setTest(hr.depthTest),At.setMask(hr.depthWrite),Oe.setMask(hr.colorWrite);let Xr=hr.stencilWrite;if(Qt.setTest(Xr),Xr)Qt.setMask(hr.stencilWriteMask),Qt.setFunc(hr.stencilFunc,hr.stencilRef,hr.stencilFuncMask),Qt.setOp(hr.stencilFail,hr.stencilZFail,hr.stencilZPass);bo(hr.polygonOffset,hr.polygonOffsetFactor,hr.polygonOffsetUnits),hr.alphaToCoverage===!0?ma(O.SAMPLE_ALPHA_TO_COVERAGE):Ya(O.SAMPLE_ALPHA_TO_COVERAGE)}function Ja(hr){if(Ar!==hr){if(hr)O.frontFace(O.CW);else O.frontFace(O.CCW);Ar=hr}}function go(hr){if(hr!==jn){if(ma(O.CULL_FACE),hr!==Pr)if(hr===un)O.cullFace(O.BACK);else if(hr===Jn)O.cullFace(O.FRONT);else O.cullFace(O.FRONT_AND_BACK)}else Ya(O.CULL_FACE);Pr=hr}function Lo(hr){if(hr!==Rr){if(Cr)O.lineWidth(hr);Rr=hr}}function bo(hr,Ur,Hr){if(hr){if(ma(O.POLYGON_OFFSET_FILL),Lr!==Ur||Fr!==Hr){if(Lr=Ur,Fr=Hr,At.getReversed())Ur=-Ur,Hr=-Hr;O.polygonOffset(Ur,Hr)}}else Ya(O.POLYGON_OFFSET_FILL)}function zo(hr){if(hr)ma(O.SCISSOR_TEST);else Ya(O.SCISSOR_TEST)}function vr(hr){if(hr===void 0)hr=O.TEXTURE0+Vr-1;if(Wr!==hr)O.activeTexture(hr),Wr=hr}function Vo(hr,Ur,Hr){if(Hr===void 0)if(Wr===null)Hr=O.TEXTURE0+Vr-1;else Hr=Wr;let Xr=ga[Hr];if(Xr===void 0)Xr={type:void 0,texture:void 0},ga[Hr]=Xr;if(Xr.type!==hr||Xr.texture!==Ur){if(Wr!==Hr)O.activeTexture(Hr),Wr=Hr;O.bindTexture(hr,Ur||Ma[hr]),Xr.type=hr,Xr.texture=Ur}}function Ba(){let hr=ga[Wr];if(hr!==void 0&&hr.type!==void 0)O.bindTexture(hr.type,null),hr.type=void 0,hr.texture=void 0}function uo(){try{O.compressedTexImage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function ea(){try{O.compressedTexImage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Va(){try{O.texSubImage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function va(){try{O.texSubImage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Ta(){try{O.compressedTexSubImage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Eo(){try{O.compressedTexSubImage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function dr(){try{O.texStorage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function nr(){try{O.texStorage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Er(){try{O.texImage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Gr(){try{O.texImage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Or(hr){if(ur[hr]!==void 0)return ur[hr];else return O.getParameter(hr)}function Kr(hr,Ur){if(ur[hr]!==Ur)O.pixelStorei(hr,Ur),ur[hr]=Ur}function $r(hr){if(qr.equals(hr)===!1)O.scissor(hr.x,hr.y,hr.z,hr.w),qr.copy(hr)}function yr(hr){if(ua.equals(hr)===!1)O.viewport(hr.x,hr.y,hr.z,hr.w),ua.copy(hr)}function Ir(hr,Ur){let Hr=ar.get(Ur);if(Hr===void 0)Hr=new WeakMap,ar.set(Ur,Hr);let Xr=Hr.get(hr);if(Xr===void 0)Xr=O.getUniformBlockIndex(Ur,hr.name),O.uniformBlockBinding(Ur,Xr,Xr),Hr.set(hr,Xr)}function jr(hr,Ur,Hr){let ta=ar.get(Ur).get(hr);if(er[ta]!==Hr)O.bindBufferBase(O.UNIFORM_BUFFER,ta,Hr),er[ta]=Hr}function ha(){O.disable(O.BLEND),O.disable(O.CULL_FACE),O.disable(O.DEPTH_TEST),O.disable(O.POLYGON_OFFSET_FILL),O.disable(O.SCISSOR_TEST),O.disable(O.STENCIL_TEST),O.disable(O.SAMPLE_ALPHA_TO_COVERAGE),O.blendEquation(O.FUNC_ADD),O.blendFunc(O.ONE,O.ZERO),O.blendFuncSeparate(O.ONE,O.ZERO,O.ONE,O.ZERO),O.blendColor(0,0,0,0),O.colorMask(!0,!0,!0,!0),O.clearColor(0,0,0,0),O.depthMask(!0),O.depthFunc(O.LESS),At.setReversed(!1),O.clearDepth(1),O.stencilMask(4294967295),O.stencilFunc(O.ALWAYS,0,4294967295),O.stencilOp(O.KEEP,O.KEEP,O.KEEP),O.clearStencil(0),O.cullFace(O.BACK),O.frontFace(O.CCW),O.polygonOffset(0,0),O.activeTexture(O.TEXTURE0),O.bindFramebuffer(O.FRAMEBUFFER,null),O.bindFramebuffer(O.DRAW_FRAMEBUFFER,null),O.bindFramebuffer(O.READ_FRAMEBUFFER,null),O.useProgram(null),O.lineWidth(1),O.scissor(0,0,O.canvas.width,O.canvas.height),O.viewport(0,0,O.canvas.width,O.canvas.height),O.pixelStorei(O.PACK_ALIGNMENT,4),O.pixelStorei(O.UNPACK_ALIGNMENT,4),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,!1),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),O.pixelStorei(O.UNPACK_COLORSPACE_CONVERSION_WEBGL,O.BROWSER_DEFAULT_WEBGL),O.pixelStorei(O.PACK_ROW_LENGTH,0),O.pixelStorei(O.PACK_SKIP_PIXELS,0),O.pixelStorei(O.PACK_SKIP_ROWS,0),O.pixelStorei(O.UNPACK_ROW_LENGTH,0),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,0),O.pixelStorei(O.UNPACK_SKIP_PIXELS,0),O.pixelStorei(O.UNPACK_SKIP_ROWS,0),O.pixelStorei(O.UNPACK_SKIP_IMAGES,0),ir={},ur={},Wr=null,ga={},$n={},er={},Qn=new WeakMap,sr=[],cr=null,tr=!1,Kn=null,fr=null,gr=null,pr=null,xr=null,_r=null,zn=null,mr=new r(0,0,0),Mr=0,Dr=!1,Ar=null,Pr=null,Rr=null,Lr=null,Fr=null,qr.set(0,0,O.canvas.width,O.canvas.height),ua.set(0,0,O.canvas.width,O.canvas.height),Oe.reset(),At.reset(),Qt.reset()}return{buffers:{color:Oe,depth:At,stencil:Qt},enable:ma,disable:Ya,bindFramebuffer:ya,getBoundFramebuffer:wa,drawBuffers:qa,useProgram:Ua,setBlending:xo,setMaterial:Go,setFlipSided:Ja,setCullFace:go,setLineWidth:Lo,setPolygonOffset:bo,setScissorTest:zo,activeTexture:vr,bindTexture:Vo,unbindTexture:Ba,compressedTexImage2D:uo,compressedTexImage3D:ea,texImage2D:Er,texImage3D:Gr,pixelStorei:Kr,getParameter:Or,updateUBOMapping:Ir,uniformBlockBinding:jr,texStorage2D:dr,texStorage3D:nr,texSubImage2D:Va,texSubImage3D:va,compressedTexSubImage2D:Ta,compressedTexSubImage3D:Eo,scissor:$r,viewport:yr,reset:ha}}function gx(O,Te,se,ze,Lt,Oe,At){let Qt=Te.has("WEBGL_multisampled_render_to_texture")?Te.get("WEBGL_multisampled_render_to_texture"):null,er=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),ar=new n,ir=new WeakMap,ur=new Set,$n,Qn=new WeakMap,sr=new Set,cr=new FinalizationRegistry((dr)=>sr.delete(dr)),tr=!1;try{tr=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(dr){}function Kn(dr,nr){return tr?new OffscreenCanvas(dr,nr):is("canvas")}function fr(dr,nr,Er){let Gr=1,Or=Eo(dr);if(Or.width>Er||Or.height>Er)Gr=Er/Math.max(Or.width,Or.height);if(Gr<1)if(typeof HTMLImageElement<"u"&&dr instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&dr instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&dr instanceof ImageBitmap||typeof VideoFrame<"u"&&dr instanceof VideoFrame){let Kr=Math.floor(Gr*Or.width),$r=Math.floor(Gr*Or.height);if($n===void 0)$n=Kn(Kr,$r);let yr=nr?Kn(Kr,$r):$n;return yr.width=Kr,yr.height=$r,yr.getContext("2d").drawImage(dr,0,0,Kr,$r),s("WebGLRenderer: Texture has been resized from ("+Or.width+"x"+Or.height+") to ("+Kr+"x"+$r+")."),yr}else{if("data"in dr)s("WebGLRenderer: Image in DataTexture is too big ("+Or.width+"x"+Or.height+").");return dr}return dr}function gr(dr){if(dr.type===f&&(Te.has("OES_texture_float_linear")===!1||Te.has("EXT_color_buffer_float")===!1))return!1;return dr.generateMipmaps}function pr(dr){O.generateMipmap(dr)}function xr(dr){if(dr.isWebGLCubeRenderTarget)return O.TEXTURE_CUBE_MAP;if(dr.isWebGL3DRenderTarget)return O.TEXTURE_3D;if(dr.isWebGLArrayRenderTarget||dr.isCompressedArrayTexture)return O.TEXTURE_2D_ARRAY;return O.TEXTURE_2D}function _r(dr,nr,Er,Gr,Or,Kr=!1){if(dr!==null){if(O[dr]!==void 0)return O[dr];s("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+dr+"'")}let $r;if(Gr){if($r=Te.get("EXT_texture_norm16"),!$r)s("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let yr=nr;if(nr===O.RED){if(Er===O.FLOAT)yr=O.R32F;if(Er===O.HALF_FLOAT)yr=O.R16F;if(Er===O.UNSIGNED_BYTE)yr=O.R8;if(Er===O.UNSIGNED_SHORT&&$r)yr=$r.R16_EXT;if(Er===O.SHORT&&$r)yr=$r.R16_SNORM_EXT}if(nr===O.RED_INTEGER){if(Er===O.UNSIGNED_BYTE)yr=O.R8UI;if(Er===O.UNSIGNED_SHORT)yr=O.R16UI;if(Er===O.UNSIGNED_INT)yr=O.R32UI;if(Er===O.BYTE)yr=O.R8I;if(Er===O.SHORT)yr=O.R16I;if(Er===O.INT)yr=O.R32I}if(nr===O.RG){if(Er===O.FLOAT)yr=O.RG32F;if(Er===O.HALF_FLOAT)yr=O.RG16F;if(Er===O.UNSIGNED_BYTE)yr=O.RG8;if(Er===O.UNSIGNED_SHORT&&$r)yr=$r.RG16_EXT;if(Er===O.SHORT&&$r)yr=$r.RG16_SNORM_EXT}if(nr===O.RG_INTEGER){if(Er===O.UNSIGNED_BYTE)yr=O.RG8UI;if(Er===O.UNSIGNED_SHORT)yr=O.RG16UI;if(Er===O.UNSIGNED_INT)yr=O.RG32UI;if(Er===O.BYTE)yr=O.RG8I;if(Er===O.SHORT)yr=O.RG16I;if(Er===O.INT)yr=O.RG32I}if(nr===O.RGB_INTEGER){if(Er===O.UNSIGNED_BYTE)yr=O.RGB8UI;if(Er===O.UNSIGNED_SHORT)yr=O.RGB16UI;if(Er===O.UNSIGNED_INT)yr=O.RGB32UI;if(Er===O.BYTE)yr=O.RGB8I;if(Er===O.SHORT)yr=O.RGB16I;if(Er===O.INT)yr=O.RGB32I}if(nr===O.RGBA_INTEGER){if(Er===O.UNSIGNED_BYTE)yr=O.RGBA8UI;if(Er===O.UNSIGNED_SHORT)yr=O.RGBA16UI;if(Er===O.UNSIGNED_INT)yr=O.RGBA32UI;if(Er===O.BYTE)yr=O.RGBA8I;if(Er===O.SHORT)yr=O.RGBA16I;if(Er===O.INT)yr=O.RGBA32I}if(nr===O.RGB){if(Er===O.UNSIGNED_SHORT&&$r)yr=$r.RGB16_EXT;if(Er===O.SHORT&&$r)yr=$r.RGB16_SNORM_EXT;if(Er===O.UNSIGNED_INT_5_9_9_9_REV)yr=O.RGB9_E5;if(Er===O.UNSIGNED_INT_10F_11F_11F_REV)yr=O.R11F_G11F_B10F}if(nr===O.RGBA){let Ir=Kr?jt:a.getTransfer(Or);if(Er===O.FLOAT)yr=O.RGBA32F;if(Er===O.HALF_FLOAT)yr=O.RGBA16F;if(Er===O.UNSIGNED_BYTE)yr=Ir===i?O.SRGB8_ALPHA8:O.RGBA8;if(Er===O.UNSIGNED_SHORT&&$r)yr=$r.RGBA16_EXT;if(Er===O.SHORT&&$r)yr=$r.RGBA16_SNORM_EXT;if(Er===O.UNSIGNED_SHORT_4_4_4_4)yr=O.RGBA4;if(Er===O.UNSIGNED_SHORT_5_5_5_1)yr=O.RGB5_A1}if(yr===O.R16F||yr===O.R32F||yr===O.RG16F||yr===O.RG32F||yr===O.RGBA16F||yr===O.RGBA32F)Te.get("EXT_color_buffer_float");return yr}function zn(dr,nr){let Er;if(dr){if(nr===null||nr===x||nr===F)Er=O.DEPTH24_STENCIL8;else if(nr===f)Er=O.DEPTH32F_STENCIL8;else if(nr===Y)Er=O.DEPTH24_STENCIL8,s("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(nr===null||nr===x||nr===F)Er=O.DEPTH_COMPONENT24;else if(nr===f)Er=O.DEPTH_COMPONENT32F;else if(nr===Y)Er=O.DEPTH_COMPONENT16;return Er}function mr(dr,nr){if(gr(dr)===!0||dr.isFramebufferTexture&&dr.minFilter!==m&&dr.minFilter!==y)return Math.log2(Math.max(nr.width,nr.height))+1;else if(dr.mipmaps.length>0)return dr.mipmaps.length;else if(dr.isCompressedTexture&&Array.isArray(dr.image))return nr.mipmaps.length;else return 1}function Mr(dr){let nr=new WeakRef(dr);ze.get(dr).__ref=nr,sr.add(nr),cr.register(dr,nr,nr)}function Dr(dr){let nr=ze.get(dr).__ref;if(nr===void 0)return;sr.delete(nr),cr.unregister(nr)}function Ar(dr){Rr(dr.target)}function Pr(dr){Lr(dr.target)}function Rr(dr){if(dr.removeEventListener("dispose",Ar),Dr(dr),Vr(dr),dr.isVideoTexture)ir.delete(dr);if(dr.isHTMLTexture)ur.delete(dr)}function Lr(dr){dr.removeEventListener("dispose",Pr),Dr(dr),Yr(dr)}function Fr(){for(let dr of sr){let nr=dr.deref();if(nr===void 0)continue;if(nr.isRenderTarget===!0)Lr(nr);else Rr(nr)}sr.clear(),ur.clear()}function Vr(dr){let nr=ze.get(dr);if(nr.__webglInit===void 0)return;let Er=dr.source,Gr=Qn.get(Er);if(Gr){let Or=Gr[nr.__cacheKey];if(Or.usedTimes--,Or.usedTimes===0)Cr(dr);if(Object.keys(Gr).length===0)Qn.delete(Er)}ze.remove(dr)}function Cr(dr){let nr=ze.get(dr);O.deleteTexture(nr.__webglTexture);let Er=dr.source,Gr=Qn.get(Er);delete Gr[nr.__cacheKey],At.memory.textures--}function Yr(dr){let nr=ze.get(dr);if(nr.__depthDisposeCallback)nr.__depthDisposeCallback();let Er=dr.depthTexture;if(Er&&Er.renderTarget===dr)Rr(Er);if(dr.isWebGLCubeRenderTarget)for(let Or=0;Or<6;Or++){if(Array.isArray(nr.__webglFramebuffer[Or]))for(let Kr=0;Kr<nr.__webglFramebuffer[Or].length;Kr++)O.deleteFramebuffer(nr.__webglFramebuffer[Or][Kr]);else O.deleteFramebuffer(nr.__webglFramebuffer[Or]);if(nr.__webglDepthbuffer)O.deleteRenderbuffer(nr.__webglDepthbuffer[Or])}else{if(Array.isArray(nr.__webglFramebuffer))for(let Or=0;Or<nr.__webglFramebuffer.length;Or++)O.deleteFramebuffer(nr.__webglFramebuffer[Or]);else O.deleteFramebuffer(nr.__webglFramebuffer);if(nr.__webglDepthbuffer)O.deleteRenderbuffer(nr.__webglDepthbuffer);if(nr.__webglMultisampledFramebuffer)O.deleteFramebuffer(nr.__webglMultisampledFramebuffer);if(nr.__webglColorRenderbuffer){for(let Or=0;Or<nr.__webglColorRenderbuffer.length;Or++)if(nr.__webglColorRenderbuffer[Or])O.deleteRenderbuffer(nr.__webglColorRenderbuffer[Or])}if(nr.__webglDepthRenderbuffer)O.deleteRenderbuffer(nr.__webglDepthRenderbuffer)}let Gr=dr.textures;for(let Or=0,Kr=Gr.length;Or<Kr;Or++){let $r=ze.get(Gr[Or]);if($r.__webglTexture)O.deleteTexture($r.__webglTexture),At.memory.textures--;ze.remove(Gr[Or])}ze.remove(dr)}let Br=0;function Wr(){Br=0}function ga(){return Br}function ca(dr){Br=dr}function kr(){let dr=Br;if(dr>=Lt.maxTextures)s("WebGLTextures: Trying to use "+(dr+1)+" texture units while this GPU supports only "+Lt.maxTextures);return Br+=1,dr}function qr(dr){let nr=[];return nr.push(dr.wrapS),nr.push(dr.wrapT),nr.push(dr.wrapR||0),nr.push(dr.magFilter),nr.push(dr.minFilter),nr.push(dr.anisotropy),nr.push(dr.internalFormat),nr.push(dr.format),nr.push(dr.type),nr.push(dr.generateMipmaps),nr.push(dr.mipmapsAutoUpdate),nr.push(dr.premultiplyAlpha),nr.push(dr.flipY),nr.push(dr.unpackAlignment),nr.push(dr.colorSpace),nr.join()}function ua(dr,nr){let Er=ze.get(dr);if(dr.isVideoTexture)va(dr);if(dr.isRenderTargetTexture===!1&&dr.isExternalTexture!==!0&&dr.version>0&&Er.__version!==dr.version){let Gr=dr.image;if(Gr===null)s("WebGLRenderer: Texture marked for update but no image data found.");else if(Gr.complete===!1)s("WebGLRenderer: Texture marked for update but image is incomplete");else{xo(Er,dr,nr);return}}else if(dr.isExternalTexture)Er.__webglTexture=dr.sourceTexture?dr.sourceTexture:null;se.bindTexture(O.TEXTURE_2D,Er.__webglTexture,O.TEXTURE0+nr)}function Sa(dr,nr){let Er=ze.get(dr);if(dr.isRenderTargetTexture===!1&&dr.version>0&&Er.__version!==dr.version){xo(Er,dr,nr);return}else if(dr.isExternalTexture)Er.__webglTexture=dr.sourceTexture?dr.sourceTexture:null;se.bindTexture(O.TEXTURE_2D_ARRAY,Er.__webglTexture,O.TEXTURE0+nr)}function Ma(dr,nr){let Er=ze.get(dr);if(dr.isRenderTargetTexture===!1&&dr.version>0&&Er.__version!==dr.version){xo(Er,dr,nr);return}se.bindTexture(O.TEXTURE_3D,Er.__webglTexture,O.TEXTURE0+nr)}function ma(dr,nr){let Er=ze.get(dr);if(dr.version>0&&Er.__version!==dr.version){Go(Er,dr,nr);return}se.bindTexture(O.TEXTURE_CUBE_MAP,Er.__webglTexture,O.TEXTURE0+nr)}let Ya={[Ae]:O.REPEAT,[oe]:O.CLAMP_TO_EDGE,[Ye]:O.MIRRORED_REPEAT},ya={[m]:O.NEAREST,[Ee]:O.NEAREST_MIPMAP_NEAREST,[xe]:O.NEAREST_MIPMAP_LINEAR,[y]:O.LINEAR,[Vt]:O.LINEAR_MIPMAP_NEAREST,[G]:O.LINEAR_MIPMAP_LINEAR},wa={[kn]:O.NEVER,[Jt]:O.ALWAYS,[wt]:O.LESS,[be]:O.LEQUAL,[Gn]:O.EQUAL,[ue]:O.GEQUAL,[Ve]:O.GREATER,[Vn]:O.NOTEQUAL};function qa(dr,nr){let{magFilter:Er,minFilter:Gr}=nr;if(nr.type===f&&nr.format!==R&&nr.format!==T&&Te.has("OES_texture_float_linear")===!1){if(Er!==m||Gr!==m&&Gr!==Ee)h("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");Er=m,Gr=Gr!==m&&Gr!==y&&nr.mipmaps.length>0?Ee:m}if(O.texParameteri(dr,O.TEXTURE_WRAP_S,Ya[nr.wrapS]),O.texParameteri(dr,O.TEXTURE_WRAP_T,Ya[nr.wrapT]),dr===O.TEXTURE_3D||dr===O.TEXTURE_2D_ARRAY)O.texParameteri(dr,O.TEXTURE_WRAP_R,Ya[nr.wrapR]);if(O.texParameteri(dr,O.TEXTURE_MAG_FILTER,ya[Er]),O.texParameteri(dr,O.TEXTURE_MIN_FILTER,ya[Gr]),nr.compareFunction)O.texParameteri(dr,O.TEXTURE_COMPARE_MODE,O.COMPARE_REF_TO_TEXTURE),O.texParameteri(dr,O.TEXTURE_COMPARE_FUNC,wa[nr.compareFunction]);if(Te.has("EXT_texture_filter_anisotropic")===!0){if(nr.magFilter===m)return;if(nr.minFilter!==xe&&nr.minFilter!==G)return;if(nr.type===f&&Te.has("OES_texture_float_linear")===!1)return;if(nr.anisotropy>1||ze.get(nr).__currentAnisotropy){let Or=Te.get("EXT_texture_filter_anisotropic");O.texParameterf(dr,Or.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(nr.anisotropy,Lt.getMaxAnisotropy())),ze.get(nr).__currentAnisotropy=nr.anisotropy}}}function Ua(dr,nr){let Er=!1;if(dr.__webglInit===void 0)dr.__webglInit=!0,nr.addEventListener("dispose",Ar),Mr(nr);let Gr=nr.source,Or=Qn.get(Gr);if(Or===void 0)Or={},Qn.set(Gr,Or);let Kr=qr(nr);if(Kr!==dr.__cacheKey){if(Or[Kr]===void 0)Or[Kr]={texture:O.createTexture(),usedTimes:0},At.memory.textures++,Er=!0;Or[Kr].usedTimes++;let $r=Or[dr.__cacheKey];if($r!==void 0){if(Or[dr.__cacheKey].usedTimes--,$r.usedTimes===0)Cr(nr)}dr.__cacheKey=Kr,dr.__webglTexture=Or[Kr].texture}return Er}function Qa(dr,nr,Er){return Math.floor(Math.floor(dr/Er)/nr)}function ro(dr,nr,Er,Gr){let Kr=dr.updateRanges;if(Kr.length===0)se.texSubImage2D(O.TEXTURE_2D,0,0,0,nr.width,nr.height,Er,Gr,nr.data);else{Kr.sort((ha,hr)=>ha.start-hr.start);let $r=0;for(let ha=1;ha<Kr.length;ha++){let hr=Kr[$r],Ur=Kr[ha],Hr=hr.start+hr.count,Xr=Qa(Ur.start,nr.width,4),ta=Qa(hr.start,nr.width,4);if(Ur.start<=Hr+1&&Xr===ta&&Qa(Ur.start+Ur.count-1,nr.width,4)===Xr)hr.count=Math.max(hr.count,Ur.start+Ur.count-hr.start);else++$r,Kr[$r]=Ur}Kr.length=$r+1;let yr=se.getParameter(O.UNPACK_ROW_LENGTH),Ir=se.getParameter(O.UNPACK_SKIP_PIXELS),jr=se.getParameter(O.UNPACK_SKIP_ROWS);se.pixelStorei(O.UNPACK_ROW_LENGTH,nr.width);for(let ha=0,hr=Kr.length;ha<hr;ha++){let Ur=Kr[ha],Hr=Math.floor(Ur.start/4),Xr=Math.ceil(Ur.count/4),ta=Hr%nr.width,aa=Math.floor(Hr/nr.width),sa=Xr,Zr=1;se.pixelStorei(O.UNPACK_SKIP_PIXELS,ta),se.pixelStorei(O.UNPACK_SKIP_ROWS,aa),se.texSubImage2D(O.TEXTURE_2D,0,ta,aa,sa,1,Er,Gr,nr.data)}dr.clearUpdateRanges(),se.pixelStorei(O.UNPACK_ROW_LENGTH,yr),se.pixelStorei(O.UNPACK_SKIP_PIXELS,Ir),se.pixelStorei(O.UNPACK_SKIP_ROWS,jr)}}function xo(dr,nr,Er){let Gr=O.TEXTURE_2D;if(nr.isDataArrayTexture||nr.isCompressedArrayTexture)Gr=O.TEXTURE_2D_ARRAY;if(nr.isData3DTexture)Gr=O.TEXTURE_3D;let Or=Ua(dr,nr),Kr=nr.source;se.bindTexture(Gr,dr.__webglTexture,O.TEXTURE0+Er);let $r=ze.get(Kr);if(Kr.version!==$r.__version||Or===!0){if(se.activeTexture(O.TEXTURE0+Er),(typeof ImageBitmap<"u"&&nr.image instanceof ImageBitmap)===!1){let Zr=a.getPrimaries(a.workingColorSpace),ba=nr.colorSpace===K?null:a.getPrimaries(nr.colorSpace),pa=nr.colorSpace===K||Zr===ba?O.NONE:O.BROWSER_DEFAULT_WEBGL;se.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,nr.flipY),se.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nr.premultiplyAlpha),se.pixelStorei(O.UNPACK_COLORSPACE_CONVERSION_WEBGL,pa)}se.pixelStorei(O.UNPACK_ALIGNMENT,nr.unpackAlignment);let Ir=fr(nr.image,!1,Lt.maxTextureSize);Ir=Ta(nr,Ir);let jr=Oe.convert(nr.format,nr.colorSpace),ha=Oe.convert(nr.type),hr=_r(nr.internalFormat,jr,ha,nr.normalized,nr.colorSpace,nr.isVideoTexture);qa(Gr,nr);let Ur,Hr=nr.mipmaps,Xr=nr.isVideoTexture!==!0,ta=$r.__version===void 0||Or===!0,aa=Kr.dataReady,sa=mr(nr,Ir);if(nr.isDepthTexture){if(hr=zn(nr.format===T,nr.type),ta)if(Xr)se.texStorage2D(O.TEXTURE_2D,1,hr,Ir.width,Ir.height);else se.texImage2D(O.TEXTURE_2D,0,hr,Ir.width,Ir.height,0,jr,ha,null)}else if(nr.isDataTexture)if(Hr.length>0){if(Xr&&ta)se.texStorage2D(O.TEXTURE_2D,sa,hr,Hr[0].width,Hr[0].height);for(let Zr=0,ba=Hr.length;Zr<ba;Zr++)if(Ur=Hr[Zr],Xr){if(aa)se.texSubImage2D(O.TEXTURE_2D,Zr,0,0,Ur.width,Ur.height,jr,ha,Ur.data)}else se.texImage2D(O.TEXTURE_2D,Zr,hr,Ur.width,Ur.height,0,jr,ha,Ur.data);nr.generateMipmaps=!1}else if(Xr){if(ta)se.texStorage2D(O.TEXTURE_2D,sa,hr,Ir.width,Ir.height);if(aa)ro(nr,Ir,jr,ha)}else se.texImage2D(O.TEXTURE_2D,0,hr,Ir.width,Ir.height,0,jr,ha,Ir.data);else if(nr.isCompressedTexture)if(nr.isCompressedArrayTexture){if(Xr&&ta)se.texStorage3D(O.TEXTURE_2D_ARRAY,sa,hr,Hr[0].width,Hr[0].height,Ir.depth);for(let Zr=0,ba=Hr.length;Zr<ba;Zr++)if(Ur=Hr[Zr],nr.format!==E)if(jr!==null)if(Xr){if(aa)if(nr.layerUpdates.size>0){let pa=Ot(Ur.width,Ur.height,nr.format,nr.type);for(let na of nr.layerUpdates){let Ra=Ur.data.subarray(na*pa/Ur.data.BYTES_PER_ELEMENT,(na+1)*pa/Ur.data.BYTES_PER_ELEMENT);se.compressedTexSubImage3D(O.TEXTURE_2D_ARRAY,Zr,0,0,na,Ur.width,Ur.height,1,jr,Ra)}}else se.compressedTexSubImage3D(O.TEXTURE_2D_ARRAY,Zr,0,0,0,Ur.width,Ur.height,Ir.depth,jr,Ur.data)}else se.compressedTexImage3D(O.TEXTURE_2D_ARRAY,Zr,hr,Ur.width,Ur.height,Ir.depth,0,Ur.data,0,0);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Xr){if(aa)se.texSubImage3D(O.TEXTURE_2D_ARRAY,Zr,0,0,0,Ur.width,Ur.height,Ir.depth,jr,ha,Ur.data)}else se.texImage3D(O.TEXTURE_2D_ARRAY,Zr,hr,Ur.width,Ur.height,Ir.depth,0,jr,ha,Ur.data);if(nr.layerUpdates.size>0)nr.clearLayerUpdates()}else{if(Xr&&ta)se.texStorage2D(O.TEXTURE_2D,sa,hr,Hr[0].width,Hr[0].height);for(let Zr=0,ba=Hr.length;Zr<ba;Zr++)if(Ur=Hr[Zr],nr.format!==E)if(jr!==null)if(Xr){if(aa)se.compressedTexSubImage2D(O.TEXTURE_2D,Zr,0,0,Ur.width,Ur.height,jr,Ur.data)}else se.compressedTexImage2D(O.TEXTURE_2D,Zr,hr,Ur.width,Ur.height,0,Ur.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Xr){if(aa)se.texSubImage2D(O.TEXTURE_2D,Zr,0,0,Ur.width,Ur.height,jr,ha,Ur.data)}else se.texImage2D(O.TEXTURE_2D,Zr,hr,Ur.width,Ur.height,0,jr,ha,Ur.data)}else if(nr.isDataArrayTexture)if(Xr){if(ta)se.texStorage3D(O.TEXTURE_2D_ARRAY,sa,hr,Ir.width,Ir.height,Ir.depth);if(aa)if(nr.layerUpdates.size>0){let Zr=Ot(Ir.width,Ir.height,nr.format,nr.type);for(let ba of nr.layerUpdates){let pa=Ir.data.subarray(ba*Zr/Ir.data.BYTES_PER_ELEMENT,(ba+1)*Zr/Ir.data.BYTES_PER_ELEMENT);se.texSubImage3D(O.TEXTURE_2D_ARRAY,0,0,0,ba,Ir.width,Ir.height,1,jr,ha,pa)}nr.clearLayerUpdates()}else se.texSubImage3D(O.TEXTURE_2D_ARRAY,0,0,0,0,Ir.width,Ir.height,Ir.depth,jr,ha,Ir.data)}else se.texImage3D(O.TEXTURE_2D_ARRAY,0,hr,Ir.width,Ir.height,Ir.depth,0,jr,ha,Ir.data);else if(nr.isData3DTexture)if(Xr){if(ta)se.texStorage3D(O.TEXTURE_3D,sa,hr,Ir.width,Ir.height,Ir.depth);if(aa)se.texSubImage3D(O.TEXTURE_3D,0,0,0,0,Ir.width,Ir.height,Ir.depth,jr,ha,Ir.data)}else se.texImage3D(O.TEXTURE_3D,0,hr,Ir.width,Ir.height,Ir.depth,0,jr,ha,Ir.data);else if(nr.isFramebufferTexture){if(ta)if(Xr)se.texStorage2D(O.TEXTURE_2D,sa,hr,Ir.width,Ir.height);else{let Zr=Ir.width,ba=Ir.height;for(let pa=0;pa<sa;pa++)se.texImage2D(O.TEXTURE_2D,pa,hr,Zr,ba,0,jr,ha,null),Zr>>=1,ba>>=1}}else if(nr.isHTMLTexture){if(typeof O.texElementSubImage2D==="function"){let Zr=O.canvas;if(Zr.getAttribute("content")!=="drawable")Zr.setAttribute("content","drawable");if(!Ir.hasAttribute("drawable"))Ir.setAttribute("drawable","");if(Ir.parentNode!==Zr){Zr.appendChild(Ir),ur.add(nr),Zr.onpaint=(Ra)=>{let ao=Ra.changedElements;for(let Oo of ur)if(ao.includes(Oo.image))Oo.needsUpdate=!0},Zr.requestPaint();return}let ba;try{ba=Zr.getElementImageDefaultSize(Ir)}catch(Ra){if(Ra.name!=="InvalidStateError")throw Ra;Zr.requestPaint();return}let pa=Math.ceil(ba.width),na=Math.ceil(ba.height);if(pa===0||na===0)return;if(ta||dr.__width!==pa||dr.__height!==na)se.texImage2D(O.TEXTURE_2D,0,O.RGBA8,pa,na,0,O.RGBA,O.UNSIGNED_BYTE,null),dr.__width=pa,dr.__height=na;O.texElementSubImage2D(O.TEXTURE_2D,0,0,0,Ir,{width:pa,height:na}),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_MIN_FILTER,O.LINEAR),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_WRAP_S,O.CLAMP_TO_EDGE),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_WRAP_T,O.CLAMP_TO_EDGE)}}else if(Hr.length>0){if(Xr&&ta){let Zr=Eo(Hr[0]);se.texStorage2D(O.TEXTURE_2D,sa,hr,Zr.width,Zr.height)}for(let Zr=0,ba=Hr.length;Zr<ba;Zr++)if(Ur=Hr[Zr],Xr){if(aa)se.texSubImage2D(O.TEXTURE_2D,Zr,0,0,jr,ha,Ur)}else se.texImage2D(O.TEXTURE_2D,Zr,hr,jr,ha,Ur);nr.generateMipmaps=!1}else if(Xr){if(ta){let Zr=Eo(Ir);se.texStorage2D(O.TEXTURE_2D,sa,hr,Zr.width,Zr.height)}if(aa)se.texSubImage2D(O.TEXTURE_2D,0,0,0,jr,ha,Ir)}else se.texImage2D(O.TEXTURE_2D,0,hr,jr,ha,Ir);if(gr(nr)&&nr.mipmapsAutoUpdate===!0)pr(Gr);if($r.__version=Kr.version,nr.onUpdate)nr.onUpdate(nr)}dr.__version=nr.version}function Go(dr,nr,Er){if(nr.image.length!==6)return;let Gr=Ua(dr,nr),Or=nr.source;se.bindTexture(O.TEXTURE_CUBE_MAP,dr.__webglTexture,O.TEXTURE0+Er);let Kr=ze.get(Or);if(Or.version!==Kr.__version||Gr===!0){se.activeTexture(O.TEXTURE0+Er);let $r=a.getPrimaries(a.workingColorSpace),yr=nr.colorSpace===K?null:a.getPrimaries(nr.colorSpace),Ir=nr.colorSpace===K||$r===yr?O.NONE:O.BROWSER_DEFAULT_WEBGL;se.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,nr.flipY),se.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nr.premultiplyAlpha),se.pixelStorei(O.UNPACK_ALIGNMENT,nr.unpackAlignment),se.pixelStorei(O.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ir);let jr=nr.isCompressedTexture||nr.image[0].isCompressedTexture,ha=nr.image[0]&&nr.image[0].isDataTexture,hr=[];for(let na=0;na<6;na++){if(!jr&&!ha)hr[na]=fr(nr.image[na],!0,Lt.maxCubemapSize);else hr[na]=ha?nr.image[na].image:nr.image[na];hr[na]=Ta(nr,hr[na])}let Ur=hr[0],Hr=Oe.convert(nr.format,nr.colorSpace),Xr=Oe.convert(nr.type),ta=_r(nr.internalFormat,Hr,Xr,nr.normalized,nr.colorSpace),aa=nr.isVideoTexture!==!0,sa=Kr.__version===void 0||Gr===!0,Zr=Or.dataReady,ba=mr(nr,Ur);qa(O.TEXTURE_CUBE_MAP,nr);let pa;if(nr.isDepthTexture){if(ta=zn(nr.format===T,nr.type),sa)if(aa)se.texStorage2D(O.TEXTURE_CUBE_MAP,1,ta,Ur.width,Ur.height);else for(let na=0;na<6;na++)se.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,ta,Ur.width,Ur.height,0,Hr,Xr,null)}else if(jr){if(aa&&sa)se.texStorage2D(O.TEXTURE_CUBE_MAP,ba,ta,Ur.width,Ur.height);for(let na=0;na<6;na++){pa=hr[na].mipmaps;for(let Ra=0;Ra<pa.length;Ra++){let ao=pa[Ra];if(nr.format!==E)if(Hr!==null)if(aa){if(Zr)se.compressedTexSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,Ra,0,0,ao.width,ao.height,Hr,ao.data)}else se.compressedTexImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,Ra,ta,ao.width,ao.height,0,ao.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(aa){if(Zr)se.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,Ra,0,0,ao.width,ao.height,Hr,Xr,ao.data)}else se.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,Ra,ta,ao.width,ao.height,0,Hr,Xr,ao.data)}}}else{if(pa=nr.mipmaps,aa&&sa){if(pa.length>0)ba++;let na=Eo(hr[0]);se.texStorage2D(O.TEXTURE_CUBE_MAP,ba,ta,na.width,na.height)}for(let na=0;na<6;na++)if(ha){if(aa){if(Zr)se.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,0,0,hr[na].width,hr[na].height,Hr,Xr,hr[na].data)}else se.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,ta,hr[na].width,hr[na].height,0,Hr,Xr,hr[na].data);for(let Ra=0;Ra<pa.length;Ra++){let Oo=pa[Ra].image[na].image;if(aa){if(Zr)se.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,Ra+1,0,0,Oo.width,Oo.height,Hr,Xr,Oo.data)}else se.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,Ra+1,ta,Oo.width,Oo.height,0,Hr,Xr,Oo.data)}}else{if(aa){if(Zr)se.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,0,0,Hr,Xr,hr[na])}else se.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,ta,Hr,Xr,hr[na]);for(let Ra=0;Ra<pa.length;Ra++){let ao=pa[Ra];if(aa){if(Zr)se.texSubImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,Ra+1,0,0,Hr,Xr,ao.image[na])}else se.texImage2D(O.TEXTURE_CUBE_MAP_POSITIVE_X+na,Ra+1,ta,Hr,Xr,ao.image[na])}}}if(gr(nr)&&nr.mipmapsAutoUpdate===!0)pr(O.TEXTURE_CUBE_MAP);if(Kr.__version=Or.version,nr.onUpdate)nr.onUpdate(nr)}dr.__version=nr.version}function Ja(dr,nr,Er,Gr,Or,Kr){let $r=Oe.convert(Er.format,Er.colorSpace),yr=Oe.convert(Er.type),Ir=_r(Er.internalFormat,$r,yr,Er.normalized,Er.colorSpace),jr=ze.get(nr),ha=ze.get(Er);if(ha.__renderTarget=nr,!jr.__hasExternalTextures){let hr=Math.max(1,nr.width>>Kr),Ur=Math.max(1,nr.height>>Kr);if(Or===O.TEXTURE_3D||Or===O.TEXTURE_2D_ARRAY)se.texImage3D(Or,Kr,Ir,hr,Ur,nr.depth,0,$r,yr,null);else se.texImage2D(Or,Kr,Ir,hr,Ur,0,$r,yr,null)}if(se.bindFramebuffer(O.FRAMEBUFFER,dr),Va(nr))Qt.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,Gr,Or,ha.__webglTexture,0,ea(nr));else if(Or===O.TEXTURE_2D||Or>=O.TEXTURE_CUBE_MAP_POSITIVE_X&&Or<=O.TEXTURE_CUBE_MAP_NEGATIVE_Z)O.framebufferTexture2D(O.FRAMEBUFFER,Gr,Or,ha.__webglTexture,Kr);se.bindFramebuffer(O.FRAMEBUFFER,null)}function go(dr,nr,Er){if(O.bindRenderbuffer(O.RENDERBUFFER,dr),nr.depthBuffer){let Gr=nr.depthTexture,Or=Gr&&Gr.isDepthTexture?Gr.type:null,Kr=zn(nr.stencilBuffer,Or),$r=nr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;if(Va(nr))Qt.renderbufferStorageMultisampleEXT(O.RENDERBUFFER,ea(nr),Kr,nr.width,nr.height);else if(Er)O.renderbufferStorageMultisample(O.RENDERBUFFER,ea(nr),Kr,nr.width,nr.height);else O.renderbufferStorage(O.RENDERBUFFER,Kr,nr.width,nr.height);O.framebufferRenderbuffer(O.FRAMEBUFFER,$r,O.RENDERBUFFER,dr)}else{let Gr=nr.textures;for(let Or=0;Or<Gr.length;Or++){let Kr=Gr[Or],$r=Oe.convert(Kr.format,Kr.colorSpace),yr=Oe.convert(Kr.type),Ir=_r(Kr.internalFormat,$r,yr,Kr.normalized,Kr.colorSpace);if(Va(nr))Qt.renderbufferStorageMultisampleEXT(O.RENDERBUFFER,ea(nr),Ir,nr.width,nr.height);else if(Er)O.renderbufferStorageMultisample(O.RENDERBUFFER,ea(nr),Ir,nr.width,nr.height);else O.renderbufferStorage(O.RENDERBUFFER,Ir,nr.width,nr.height)}}O.bindRenderbuffer(O.RENDERBUFFER,null)}function Lo(dr,nr,Er){let Gr=nr.isWebGLCubeRenderTarget===!0;if(se.bindFramebuffer(O.FRAMEBUFFER,dr),!(nr.depthTexture&&nr.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Or=ze.get(nr.depthTexture);Or.__renderTarget=nr;let Kr=Gr?nr.depthTexture.image[0]:nr.depthTexture.image;if(!Or.__webglTexture||Kr.width!==nr.width||Kr.height!==nr.height)Kr.width=nr.width,Kr.height=nr.height,nr.depthTexture.needsUpdate=!0;if(Gr)ma(nr.depthTexture,0);else ua(nr.depthTexture,0);let $r=Or.__webglTexture,yr=ea(nr),Ir=Gr?O.TEXTURE_CUBE_MAP_POSITIVE_X+Er:O.TEXTURE_2D,jr=nr.depthTexture.format===T?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;if(nr.depthTexture.format===R)if(Va(nr))Qt.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,jr,Ir,$r,0,yr);else O.framebufferTexture2D(O.FRAMEBUFFER,jr,Ir,$r,0);else if(nr.depthTexture.format===T)if(Va(nr))Qt.framebufferTexture2DMultisampleEXT(O.FRAMEBUFFER,jr,Ir,$r,0,yr);else O.framebufferTexture2D(O.FRAMEBUFFER,jr,Ir,$r,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bo(dr){let nr=ze.get(dr),Er=dr.isWebGLCubeRenderTarget===!0;if(nr.__boundDepthTexture!==dr.depthTexture){let Gr=dr.depthTexture;if(nr.__depthDisposeCallback)nr.__depthDisposeCallback();if(Gr){let Or=()=>{delete nr.__boundDepthTexture,delete nr.__depthDisposeCallback,Gr.removeEventListener("dispose",Or)};Gr.addEventListener("dispose",Or),nr.__depthDisposeCallback=Or}nr.__boundDepthTexture=Gr}if(dr.depthTexture&&!nr.__autoAllocateDepthBuffer)if(Er)for(let Gr=0;Gr<6;Gr++)Lo(nr.__webglFramebuffer[Gr],dr,Gr);else if(dr.texture.mipmaps.length>0)Lo(nr.__webglFramebuffer[0],dr,0);else Lo(nr.__webglFramebuffer,dr,0);else if(Er){nr.__webglDepthbuffer=[];for(let Gr=0;Gr<6;Gr++)if(se.bindFramebuffer(O.FRAMEBUFFER,nr.__webglFramebuffer[Gr]),nr.__webglDepthbuffer[Gr]===void 0)nr.__webglDepthbuffer[Gr]=O.createRenderbuffer(),go(nr.__webglDepthbuffer[Gr],dr,!1);else{let Or=dr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,Kr=nr.__webglDepthbuffer[Gr];O.bindRenderbuffer(O.RENDERBUFFER,Kr),O.framebufferRenderbuffer(O.FRAMEBUFFER,Or,O.RENDERBUFFER,Kr)}}else{if(dr.texture.mipmaps.length>0)se.bindFramebuffer(O.FRAMEBUFFER,nr.__webglFramebuffer[0]);else se.bindFramebuffer(O.FRAMEBUFFER,nr.__webglFramebuffer);if(nr.__webglDepthbuffer===void 0)nr.__webglDepthbuffer=O.createRenderbuffer(),go(nr.__webglDepthbuffer,dr,!1);else{let Or=dr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,Kr=nr.__webglDepthbuffer;O.bindRenderbuffer(O.RENDERBUFFER,Kr),O.framebufferRenderbuffer(O.FRAMEBUFFER,Or,O.RENDERBUFFER,Kr)}}se.bindFramebuffer(O.FRAMEBUFFER,null)}function zo(dr,nr,Er){let Gr=ze.get(dr);if(nr!==void 0)Ja(Gr.__webglFramebuffer,dr,dr.texture,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,0);if(Er!==void 0)bo(dr)}function vr(dr){let nr=dr.texture,Er=ze.get(dr),Gr=ze.get(nr);dr.addEventListener("dispose",Pr),Mr(dr);let Or=dr.textures,Kr=dr.isWebGLCubeRenderTarget===!0,$r=Or.length>1;if(!$r){if(Gr.__webglTexture===void 0)Gr.__webglTexture=O.createTexture();Gr.__version=nr.version,At.memory.textures++}if(Kr){Er.__webglFramebuffer=[];for(let yr=0;yr<6;yr++)if(nr.mipmaps.length>0){Er.__webglFramebuffer[yr]=[];for(let Ir=0;Ir<nr.mipmaps.length;Ir++)Er.__webglFramebuffer[yr][Ir]=O.createFramebuffer()}else Er.__webglFramebuffer[yr]=O.createFramebuffer()}else{if(nr.mipmaps.length>0){Er.__webglFramebuffer=[];for(let yr=0;yr<nr.mipmaps.length;yr++)Er.__webglFramebuffer[yr]=O.createFramebuffer()}else Er.__webglFramebuffer=O.createFramebuffer();if($r)for(let yr=0,Ir=Or.length;yr<Ir;yr++){let jr=ze.get(Or[yr]);if(jr.__webglTexture===void 0)jr.__webglTexture=O.createTexture(),At.memory.textures++}if(dr.samples>0&&Va(dr)===!1){Er.__webglMultisampledFramebuffer=O.createFramebuffer(),Er.__webglColorRenderbuffer=[],se.bindFramebuffer(O.FRAMEBUFFER,Er.__webglMultisampledFramebuffer);for(let yr=0;yr<Or.length;yr++){let Ir=Or[yr];Er.__webglColorRenderbuffer[yr]=O.createRenderbuffer(),O.bindRenderbuffer(O.RENDERBUFFER,Er.__webglColorRenderbuffer[yr]);let jr=Oe.convert(Ir.format,Ir.colorSpace),ha=Oe.convert(Ir.type),hr=_r(Ir.internalFormat,jr,ha,Ir.normalized,Ir.colorSpace,dr.isXRRenderTarget===!0),Ur=ea(dr);O.renderbufferStorageMultisample(O.RENDERBUFFER,Ur,hr,dr.width,dr.height),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+yr,O.RENDERBUFFER,Er.__webglColorRenderbuffer[yr])}if(O.bindRenderbuffer(O.RENDERBUFFER,null),dr.depthBuffer)Er.__webglDepthRenderbuffer=O.createRenderbuffer(),go(Er.__webglDepthRenderbuffer,dr,!0);se.bindFramebuffer(O.FRAMEBUFFER,null)}}if(Kr){se.bindTexture(O.TEXTURE_CUBE_MAP,Gr.__webglTexture),qa(O.TEXTURE_CUBE_MAP,nr);for(let yr=0;yr<6;yr++)if(nr.mipmaps.length>0)for(let Ir=0;Ir<nr.mipmaps.length;Ir++)Ja(Er.__webglFramebuffer[yr][Ir],dr,nr,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+yr,Ir);else Ja(Er.__webglFramebuffer[yr],dr,nr,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+yr,0);if(gr(nr))pr(O.TEXTURE_CUBE_MAP);else if(nr.mipmaps.length>0)O.texParameteri(O.TEXTURE_CUBE_MAP,O.TEXTURE_MAX_LEVEL,nr.mipmaps.length-1);se.unbindTexture()}else if($r){for(let yr=0,Ir=Or.length;yr<Ir;yr++){let jr=Or[yr],ha=ze.get(jr),hr=O.TEXTURE_2D;if(dr.isWebGL3DRenderTarget||dr.isWebGLArrayRenderTarget)hr=dr.isWebGL3DRenderTarget?O.TEXTURE_3D:O.TEXTURE_2D_ARRAY;if(se.bindTexture(hr,ha.__webglTexture),qa(hr,jr),Ja(Er.__webglFramebuffer,dr,jr,O.COLOR_ATTACHMENT0+yr,hr,0),gr(jr))pr(hr)}se.unbindTexture()}else{let yr=O.TEXTURE_2D;if(dr.isWebGL3DRenderTarget||dr.isWebGLArrayRenderTarget)yr=dr.isWebGL3DRenderTarget?O.TEXTURE_3D:O.TEXTURE_2D_ARRAY;if(se.bindTexture(yr,Gr.__webglTexture),qa(yr,nr),nr.mipmaps.length>0)for(let Ir=0;Ir<nr.mipmaps.length;Ir++)Ja(Er.__webglFramebuffer[Ir],dr,nr,O.COLOR_ATTACHMENT0,yr,Ir);else Ja(Er.__webglFramebuffer,dr,nr,O.COLOR_ATTACHMENT0,yr,0);if(gr(nr))pr(yr);else if(nr.mipmaps.length>0)O.texParameteri(yr,O.TEXTURE_MAX_LEVEL,nr.mipmaps.length-1);se.unbindTexture()}if(dr.depthBuffer)bo(dr)}function Vo(dr){let nr=dr.textures;for(let Er=0,Gr=nr.length;Er<Gr;Er++){let Or=nr[Er];if(gr(Or)&&Or.mipmapsAutoUpdate===!0){let Kr=xr(dr),$r=ze.get(Or).__webglTexture;se.bindTexture(Kr,$r),pr(Kr),se.unbindTexture()}}}let Ba=[];function uo(dr){if(dr.samples>0){if(Va(dr)===!1){let{textures:nr,width:Er,height:Gr}=dr,Or=O.COLOR_BUFFER_BIT,Kr=dr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT,$r=ze.get(dr),yr=nr.length>1;if(yr)for(let jr=0;jr<nr.length;jr++)se.bindFramebuffer(O.FRAMEBUFFER,$r.__webglMultisampledFramebuffer),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jr,O.RENDERBUFFER,null),se.bindFramebuffer(O.FRAMEBUFFER,$r.__webglFramebuffer),O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0+jr,O.TEXTURE_2D,null,0);if(se.bindFramebuffer(O.READ_FRAMEBUFFER,$r.__webglMultisampledFramebuffer),dr.texture.mipmaps.length>0)se.bindFramebuffer(O.DRAW_FRAMEBUFFER,$r.__webglFramebuffer[0]);else se.bindFramebuffer(O.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let jr=0;jr<nr.length;jr++){if(dr.resolveDepthBuffer){if(dr.depthBuffer)Or|=O.DEPTH_BUFFER_BIT;if(dr.stencilBuffer&&dr.resolveStencilBuffer)Or|=O.STENCIL_BUFFER_BIT}if(yr){O.framebufferRenderbuffer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.RENDERBUFFER,$r.__webglColorRenderbuffer[jr]);let ha=ze.get(nr[jr]).__webglTexture;O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ha,0)}if(O.blitFramebuffer(0,0,Er,Gr,0,0,Er,Gr,Or,O.NEAREST),er===!0){if(Ba.length=0,Ba.push(O.COLOR_ATTACHMENT0+jr),dr.depthBuffer&&dr.storeMultisampledDepthBuffer===!1)Ba.push(Kr);O.invalidateFramebuffer(O.READ_FRAMEBUFFER,Ba)}}if(se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null),yr)for(let jr=0;jr<nr.length;jr++){se.bindFramebuffer(O.FRAMEBUFFER,$r.__webglMultisampledFramebuffer),O.framebufferRenderbuffer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jr,O.RENDERBUFFER,$r.__webglColorRenderbuffer[jr]);let ha=ze.get(nr[jr]).__webglTexture;se.bindFramebuffer(O.FRAMEBUFFER,$r.__webglFramebuffer),O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0+jr,O.TEXTURE_2D,ha,0)}se.bindFramebuffer(O.DRAW_FRAMEBUFFER,$r.__webglMultisampledFramebuffer)}else if(dr.depthBuffer&&dr.storeMultisampledDepthBuffer===!1&&er){let nr=dr.stencilBuffer?O.DEPTH_STENCIL_ATTACHMENT:O.DEPTH_ATTACHMENT;O.invalidateFramebuffer(O.DRAW_FRAMEBUFFER,[nr])}}}function ea(dr){return Math.min(Lt.maxSamples,dr.samples)}function Va(dr){let nr=ze.get(dr);return dr.samples>0&&Te.has("WEBGL_multisampled_render_to_texture")===!0&&nr.__useRenderToTexture!==!1}function va(dr){let nr=At.render.frame;if(ir.get(dr)!==nr)ir.set(dr,nr),dr.update()}function Ta(dr,nr){let{colorSpace:Er,format:Gr,type:Or}=dr;if(dr.isCompressedTexture===!0||dr.isVideoTexture===!0)return nr;if(Er!==Zt&&Er!==K)if(a.getTransfer(Er)===i){if(Gr!==E||Or!==S)s("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t("WebGLTextures: Unsupported texture color space:",Er);return nr}function Eo(dr){if(typeof HTMLImageElement<"u"&&dr instanceof HTMLImageElement)ar.width=dr.naturalWidth||dr.width,ar.height=dr.naturalHeight||dr.height;else if(typeof VideoFrame<"u"&&dr instanceof VideoFrame)ar.width=dr.displayWidth,ar.height=dr.displayHeight;else ar.width=dr.width,ar.height=dr.height;return ar}this.allocateTextureUnit=kr,this.resetTextureUnits=Wr,this.getTextureUnits=ga,this.setTextureUnits=ca,this.setTexture2D=ua,this.setTexture2DArray=Sa,this.setTexture3D=Ma,this.setTextureCube=ma,this.rebindTextures=zo,this.setupRenderTarget=vr,this.updateRenderTargetMipmap=Vo,this.updateMultisampleRenderTarget=uo,this.setupDepthRenderbuffer=bo,this.setupFrameBufferTexture=Ja,this.useMultisampledRTT=Va,this.dispose=Fr}function _x(O,Te){function se(ze,Lt=K){let Oe,At=a.getTransfer(Lt);if(ze===S)return O.UNSIGNED_BYTE;if(ze===zt)return O.UNSIGNED_SHORT_4_4_4_4;if(ze===Ht)return O.UNSIGNED_SHORT_5_5_5_1;if(ze===Wt)return O.UNSIGNED_INT_5_9_9_9_REV;if(ze===qt)return O.UNSIGNED_INT_10F_11F_11F_REV;if(ze===Ce)return O.BYTE;if(ze===le)return O.SHORT;if(ze===Y)return O.UNSIGNED_SHORT;if(ze===C)return O.INT;if(ze===x)return O.UNSIGNED_INT;if(ze===f)return O.FLOAT;if(ze===v)return O.HALF_FLOAT;if(ze===Ke)return O.ALPHA;if(ze===Re)return O.RGB;if(ze===E)return O.RGBA;if(ze===R)return O.DEPTH_COMPONENT;if(ze===T)return O.DEPTH_STENCIL;if(ze===Ne)return O.RED;if(ze===_e)return O.RED_INTEGER;if(ze===P)return O.RG;if(ze===ye)return O.RG_INTEGER;if(ze===Ze)return O.RGBA_INTEGER;if(ze===Pe||ze===Le||ze===De||ze===Fe)if(At===i)if(Oe=Te.get("WEBGL_compressed_texture_s3tc_srgb"),Oe!==null){if(ze===Pe)return Oe.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(ze===Le)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(ze===De)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(ze===Fe)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Oe=Te.get("WEBGL_compressed_texture_s3tc"),Oe!==null){if(ze===Pe)return Oe.COMPRESSED_RGB_S3TC_DXT1_EXT;if(ze===Le)return Oe.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(ze===De)return Oe.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(ze===Fe)return Oe.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(ze===$t||ze===Xt||ze===Yt||ze===Kt)if(Oe=Te.get("WEBGL_compressed_texture_pvrtc"),Oe!==null){if(ze===$t)return Oe.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(ze===Xt)return Oe.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(ze===Yt)return Oe.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(ze===Kt)return Oe.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(ze===je||ze===Je||ze===Qe||ze===et||ze===tt||ze===ve||ze===nt)if(Oe=Te.get("WEBGL_compressed_texture_etc"),Oe!==null){if(ze===je||ze===Je)return At===i?Oe.COMPRESSED_SRGB8_ETC2:Oe.COMPRESSED_RGB8_ETC2;if(ze===Qe)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Oe.COMPRESSED_RGBA8_ETC2_EAC;if(ze===et)return Oe.COMPRESSED_R11_EAC;if(ze===tt)return Oe.COMPRESSED_SIGNED_R11_EAC;if(ze===ve)return Oe.COMPRESSED_RG11_EAC;if(ze===nt)return Oe.COMPRESSED_SIGNED_RG11_EAC}else return null;if(ze===st||ze===rt||ze===it||ze===at||ze===ot||ze===lt||ze===ut||ze===ct||ze===dt||ze===ht||ze===ft||ze===pt||ze===mt||ze===gt)if(Oe=Te.get("WEBGL_compressed_texture_astc"),Oe!==null){if(ze===st)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Oe.COMPRESSED_RGBA_ASTC_4x4_KHR;if(ze===rt)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Oe.COMPRESSED_RGBA_ASTC_5x4_KHR;if(ze===it)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Oe.COMPRESSED_RGBA_ASTC_5x5_KHR;if(ze===at)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Oe.COMPRESSED_RGBA_ASTC_6x5_KHR;if(ze===ot)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Oe.COMPRESSED_RGBA_ASTC_6x6_KHR;if(ze===lt)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Oe.COMPRESSED_RGBA_ASTC_8x5_KHR;if(ze===ut)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Oe.COMPRESSED_RGBA_ASTC_8x6_KHR;if(ze===ct)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Oe.COMPRESSED_RGBA_ASTC_8x8_KHR;if(ze===dt)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Oe.COMPRESSED_RGBA_ASTC_10x5_KHR;if(ze===ht)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Oe.COMPRESSED_RGBA_ASTC_10x6_KHR;if(ze===ft)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Oe.COMPRESSED_RGBA_ASTC_10x8_KHR;if(ze===pt)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Oe.COMPRESSED_RGBA_ASTC_10x10_KHR;if(ze===mt)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Oe.COMPRESSED_RGBA_ASTC_12x10_KHR;if(ze===gt)return At===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Oe.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(ze===xt||ze===_t||ze===yt)if(Oe=Te.get("EXT_texture_compression_bptc"),Oe!==null){if(ze===xt)return At===i?Oe.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Oe.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(ze===_t)return Oe.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(ze===yt)return Oe.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(ze===vt||ze===St||ze===Se||ze===bt)if(Oe=Te.get("EXT_texture_compression_rgtc"),Oe!==null){if(ze===vt)return Oe.COMPRESSED_RED_RGTC1_EXT;if(ze===St)return Oe.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(ze===Se)return Oe.COMPRESSED_RED_GREEN_RGTC2_EXT;if(ze===bt)return Oe.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(ze===F)return O.UNSIGNED_INT_24_8;return O[ze]!==void 0?O[ze]:null}return{convert:se}}var Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`;class Eu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(O,Te){if(this.texture===null){let se=new _s(O.texture);if(O.depthNear!==Te.depthNear||O.depthFar!==Te.depthFar)this.depthNear=O.depthNear,this.depthFar=O.depthFar;this.texture=se}}getMesh(O){if(this.texture!==null){if(this.mesh===null){let Te=O.cameras[0].viewport,se=new He({vertexShader:Sx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Te.z},depthHeight:{value:Te.w}}});this.mesh=new d(new he(20,20),se)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mu extends z{constructor(O,Te){super();let se=this,ze=null,Lt=1,Oe=null,At="local-floor",Qt=1,er=null,ar=null,ir=null,ur=null,$n=null,Qn=null,sr=typeof XRWebGLBinding<"u",cr=new Eu,tr={},Kn=Te.getContextAttributes(),fr=null,gr=null,pr=[],xr=[],_r=new n,zn=null,mr=null,Mr=new D;Mr.viewport=new u;let Dr=new D;Dr.viewport=new u;let Ar=[Mr,Dr],Pr=new Zn,Rr=null,Lr=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(kr){let qr=pr[kr];if(qr===void 0)qr=new Ct,pr[kr]=qr;return qr.getTargetRaySpace()},this.getControllerGrip=function(kr){let qr=pr[kr];if(qr===void 0)qr=new Ct,pr[kr]=qr;return qr.getGripSpace()},this.getHand=function(kr){let qr=pr[kr];if(qr===void 0)qr=new Ct,pr[kr]=qr;return qr.getHandSpace()};function Fr(kr){let qr=xr.indexOf(kr.inputSource);if(qr===-1)return;let ua=pr[qr];if(ua!==void 0)ua.update(kr.inputSource,kr.frame,er||Oe),ua.dispatchEvent({type:kr.type,data:kr.inputSource})}function Vr(){ze.removeEventListener("select",Fr),ze.removeEventListener("selectstart",Fr),ze.removeEventListener("selectend",Fr),ze.removeEventListener("squeeze",Fr),ze.removeEventListener("squeezestart",Fr),ze.removeEventListener("squeezeend",Fr),ze.removeEventListener("end",Vr),ze.removeEventListener("inputsourceschange",Cr);for(let kr=0;kr<pr.length;kr++){let qr=xr[kr];if(qr===null)continue;xr[kr]=null,pr[kr].disconnect(qr)}Rr=null,Lr=null,cr.reset();for(let kr in tr)delete tr[kr];if(O.setRenderTarget(fr),$n=null,ur=null,ir=null,ze=null,gr=null,ca.stop(),se.isPresenting=!1,O.setPixelRatio(zn),O.setSize(_r.width,_r.height,!1),mr!==null){let kr=mr.camera;kr.fov=mr.fov,kr.zoom=mr.zoom,kr.updateProjectionMatrix(),mr=null}se.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(kr){if(Lt=kr,se.isPresenting===!0)s("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(kr){if(At=kr,se.isPresenting===!0)s("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return er||Oe},this.setReferenceSpace=function(kr){er=kr},this.getBaseLayer=function(){return ur!==null?ur:$n},this.getBinding=function(){if(ir===null&&sr)ir=new XRWebGLBinding(ze,Te);return ir},this.getFrame=function(){return Qn},this.getSession=function(){return ze},this.setSession=async function(kr){if(ze=kr,ze!==null){if(fr=O.getRenderTarget(),ze.addEventListener("select",Fr),ze.addEventListener("selectstart",Fr),ze.addEventListener("selectend",Fr),ze.addEventListener("squeeze",Fr),ze.addEventListener("squeezestart",Fr),ze.addEventListener("squeezeend",Fr),ze.addEventListener("end",Vr),ze.addEventListener("inputsourceschange",Cr),Kn.xrCompatible!==!0)await Te.makeXRCompatible();if(zn=O.getPixelRatio(),O.getSize(_r),!(sr&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ua={antialias:Kn.antialias,alpha:!0,depth:Kn.depth,stencil:Kn.stencil,framebufferScaleFactor:Lt};$n=new XRWebGLLayer(ze,Te,ua),ze.updateRenderState({baseLayer:$n}),O.setPixelRatio(1),O.setSize($n.framebufferWidth,$n.framebufferHeight,!1),gr=new ce($n.framebufferWidth,$n.framebufferHeight,{format:E,type:S,colorSpace:O.outputColorSpace,stencilBuffer:Kn.stencil,resolveDepthBuffer:$n.ignoreDepthValues===!1,resolveStencilBuffer:$n.ignoreDepthValues===!1,storeMultisampledDepthBuffer:$n.ignoreDepthValues===!1,storeMultisampledStencilBuffer:$n.ignoreDepthValues===!1})}else{let ua=null,Sa=null,Ma=null;if(Kn.depth)Ma=Kn.stencil?Te.DEPTH24_STENCIL8:Te.DEPTH_COMPONENT24,ua=Kn.stencil?T:R,Sa=Kn.stencil?F:x;let ma={colorFormat:Te.RGBA8,depthFormat:Ma,scaleFactor:Lt};ir=this.getBinding(),ur=ir.createProjectionLayer(ma),ze.updateRenderState({layers:[ur]}),O.setPixelRatio(1),O.setSize(ur.textureWidth,ur.textureHeight,!1),gr=new ce(ur.textureWidth,ur.textureHeight,{format:E,type:S,depthTexture:new L(ur.textureWidth,ur.textureHeight,Sa,void 0,void 0,void 0,void 0,void 0,void 0,ua),stencilBuffer:Kn.stencil,colorSpace:O.outputColorSpace,samples:Kn.antialias?4:0,resolveDepthBuffer:ur.ignoreDepthValues===!1,resolveStencilBuffer:ur.ignoreDepthValues===!1,storeMultisampledDepthBuffer:ur.ignoreDepthValues===!1,storeMultisampledStencilBuffer:ur.ignoreDepthValues===!1})}gr.isXRRenderTarget=!0,this.setFoveation(Qt),er=null,Oe=await ze.requestReferenceSpace(At),ca.setContext(ze),ca.start(),se.isPresenting=!0,se.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(ze!==null)return ze.environmentBlendMode},this.getDepthTexture=function(){return cr.getDepthTexture()};function Cr(kr){for(let qr=0;qr<kr.removed.length;qr++){let ua=kr.removed[qr],Sa=xr.indexOf(ua);if(Sa>=0)xr[Sa]=null,pr[Sa].disconnect(ua)}for(let qr=0;qr<kr.added.length;qr++){let ua=kr.added[qr],Sa=xr.indexOf(ua);if(Sa===-1){for(let ma=0;ma<pr.length;ma++)if(ma>=xr.length){xr.push(ua),Sa=ma;break}else if(xr[ma]===null){xr[ma]=ua,Sa=ma;break}if(Sa===-1)break}let Ma=pr[Sa];if(Ma)Ma.connect(ua)}}function Yr(kr,qr){if(qr===null)kr.matrixWorld.copy(kr.matrix);else kr.matrixWorld.multiplyMatrices(qr.matrixWorld,kr.matrix);kr.matrixWorldInverse.copy(kr.matrixWorld).invert()}this.updateCamera=function(kr){if(ze===null)return;let{near:qr,far:ua}=kr;if(cr.texture!==null){if(cr.depthNear>0)qr=cr.depthNear;if(cr.depthFar>0)ua=cr.depthFar}if(Pr.near=Dr.near=Mr.near=qr,Pr.far=Dr.far=Mr.far=ua,Rr!==Pr.near||Lr!==Pr.far)ze.updateRenderState({depthNear:Pr.near,depthFar:Pr.far}),Rr=Pr.near,Lr=Pr.far;Pr.layers.mask=kr.layers.mask|6,Mr.layers.mask=Pr.layers.mask&-5,Dr.layers.mask=Pr.layers.mask&-3;let Sa=kr.parent,Ma=Pr.cameras;Yr(Pr,Sa);for(let ma=0;ma<Ma.length;ma++)Yr(Ma[ma],Sa);if(Pr.projectionMatrix.copy(Mr.projectionMatrix),Pr.projectionMatrixInverse.copy(Mr.projectionMatrixInverse),mr===null&&kr.isPerspectiveCamera)mr={camera:kr,fov:kr.fov,zoom:kr.zoom};Br(kr,Pr,Sa)};function Br(kr,qr,ua){if(ua===null)kr.matrix.copy(qr.matrixWorld);else kr.matrix.copy(ua.matrixWorld),kr.matrix.invert(),kr.matrix.multiply(qr.matrixWorld);if(kr.matrix.decompose(kr.position,kr.quaternion,kr.scale),kr.updateMatrixWorld(!0),kr.projectionMatrix.copy(qr.projectionMatrix),kr.projectionMatrixInverse.copy(qr.projectionMatrixInverse),kr.isPerspectiveCamera)kr.fov=Ie*2*Math.atan(1/kr.projectionMatrix.elements[5]),kr.zoom=1}this.getCamera=function(){return Pr},this.getFoveation=function(){if(ur===null&&$n===null)return;return Qt},this.setFoveation=function(kr){if(Qt=kr,ur!==null)ur.fixedFoveation=kr;if($n!==null&&$n.fixedFoveation!==void 0)$n.fixedFoveation=kr},this.hasDepthSensing=function(){return cr.texture!==null},this.getDepthSensingMesh=function(){return cr.getMesh(Pr)},this.getCameraTexture=function(kr){return tr[kr]};let Wr=null;function ga(kr,qr){if(ar=qr.getViewerPose(er||Oe),Qn=qr,ar!==null){let ua=ar.views;if($n!==null)O.setRenderTargetFramebuffer(gr,$n.framebuffer),O.setRenderTarget(gr);let Sa=!1;if(ua.length!==Pr.cameras.length)Pr.cameras.length=0,Sa=!0;for(let ya=0;ya<ua.length;ya++){let wa=ua[ya],qa=null;if($n!==null)qa=$n.getViewport(wa);else{let Qa=ir.getViewSubImage(ur,wa);if(qa=Qa.viewport,ya===0)O.setRenderTargetTextures(gr,Qa.colorTexture,Qa.depthStencilTexture),O.setRenderTarget(gr)}let Ua=Ar[ya];if(Ua===void 0)Ua=new D,Ua.layers.enable(ya),Ua.viewport=new u,Ar[ya]=Ua;if(Ua.matrix.fromArray(wa.transform.matrix),Ua.matrix.decompose(Ua.position,Ua.quaternion,Ua.scale),Ua.projectionMatrix.fromArray(wa.projectionMatrix),Ua.projectionMatrixInverse.copy(Ua.projectionMatrix).invert(),Ua.viewport.set(qa.x,qa.y,qa.width,qa.height),ya===0)Pr.matrix.copy(Ua.matrix),Pr.matrix.decompose(Pr.position,Pr.quaternion,Pr.scale);if(Sa===!0)Pr.cameras.push(Ua)}let Ma=ze.enabledFeatures;if(Ma&&Ma.includes("depth-sensing")&&ze.depthUsage=="gpu-optimized"&&sr){ir=se.getBinding();let ya=ir.getDepthInformation(ua[0]);if(ya&&ya.isValid&&ya.texture)cr.init(ya,ze.renderState)}if(Ma&&Ma.includes("camera-access")&&sr){O.state.unbindTexture(),ir=se.getBinding();for(let ya=0;ya<ua.length;ya++){let wa=ua[ya].camera;if(wa){let qa=tr[wa];if(!qa)qa=new _s,tr[wa]=qa;let Ua=ir.getCameraImage(wa);qa.sourceTexture=Ua}}}}for(let ua=0;ua<pr.length;ua++){let Sa=xr[ua],Ma=pr[ua];if(Sa!==null&&Ma!==void 0)Ma.update(Sa,qr,er||Oe)}if(Wr)Wr(kr,qr);if(qr.detectedPlanes)se.dispatchEvent({type:"planesdetected",data:qr});Qn=null}let ca=new ou;ca.setAnimationLoop(ga),this.setAnimationLoop=function(kr){Wr=kr},this.dispose=function(){}}}var Ex=new l,Tu=new o;Tu.set(-1,0,0,0,1,0,0,0,1);function Mx(O,Te){function se(tr,Kn){if(tr.matrixAutoUpdate===!0)tr.updateMatrix();Kn.value.copy(tr.matrix)}function ze(tr,Kn){if(Kn.color.getRGB(tr.fogColor.value,Ps(O)),Kn.isFog)tr.fogNear.value=Kn.near,tr.fogFar.value=Kn.far;else if(Kn.isFogExp2)tr.fogDensity.value=Kn.density}function Lt(tr,Kn,fr,gr,pr){if(Kn.isNodeMaterial)Kn.uniformsNeedUpdate=!1;else if(Kn.isMeshBasicMaterial)Oe(tr,Kn);else if(Kn.isMeshLambertMaterial){if(Oe(tr,Kn),Kn.envMap)tr.envMapIntensity.value=Kn.envMapIntensity}else if(Kn.isMeshToonMaterial)Oe(tr,Kn),ur(tr,Kn);else if(Kn.isMeshPhongMaterial){if(Oe(tr,Kn),ir(tr,Kn),Kn.envMap)tr.envMapIntensity.value=Kn.envMapIntensity}else if(Kn.isMeshStandardMaterial){if(Oe(tr,Kn),$n(tr,Kn),Kn.isMeshPhysicalMaterial)Qn(tr,Kn,pr)}else if(Kn.isMeshMatcapMaterial)Oe(tr,Kn),sr(tr,Kn);else if(Kn.isMeshDepthMaterial)Oe(tr,Kn);else if(Kn.isMeshDistanceMaterial)Oe(tr,Kn),cr(tr,Kn);else if(Kn.isMeshNormalMaterial)Oe(tr,Kn);else if(Kn.isLineBasicMaterial){if(At(tr,Kn),Kn.isLineDashedMaterial)Qt(tr,Kn)}else if(Kn.isPointsMaterial)er(tr,Kn,fr,gr);else if(Kn.isSpriteMaterial)ar(tr,Kn);else if(Kn.isShadowMaterial)tr.color.value.copy(Kn.color),tr.opacity.value=Kn.opacity;else if(Kn.isShaderMaterial)Kn.uniformsNeedUpdate=!1}function Oe(tr,Kn){if(tr.opacity.value=Kn.opacity,Kn.color)tr.diffuse.value.copy(Kn.color);if(Kn.emissive)tr.emissive.value.copy(Kn.emissive).multiplyScalar(Kn.emissiveIntensity);if(Kn.map)tr.map.value=Kn.map,se(Kn.map,tr.mapTransform);if(Kn.alphaMap)tr.alphaMap.value=Kn.alphaMap,se(Kn.alphaMap,tr.alphaMapTransform);if(Kn.bumpMap){if(tr.bumpMap.value=Kn.bumpMap,se(Kn.bumpMap,tr.bumpMapTransform),tr.bumpScale.value=Kn.bumpScale,Kn.side===p)tr.bumpScale.value*=-1}if(Kn.normalMap){if(tr.normalMap.value=Kn.normalMap,se(Kn.normalMap,tr.normalMapTransform),tr.normalScale.value.copy(Kn.normalScale),Kn.side===p)tr.normalScale.value.negate()}if(Kn.displacementMap)tr.displacementMap.value=Kn.displacementMap,se(Kn.displacementMap,tr.displacementMapTransform),tr.displacementScale.value=Kn.displacementScale,tr.displacementBias.value=Kn.displacementBias;if(Kn.emissiveMap)tr.emissiveMap.value=Kn.emissiveMap,se(Kn.emissiveMap,tr.emissiveMapTransform);if(Kn.specularMap)tr.specularMap.value=Kn.specularMap,se(Kn.specularMap,tr.specularMapTransform);if(Kn.alphaTest>0)tr.alphaTest.value=Kn.alphaTest;let fr=Te.get(Kn),{envMap:gr,envMapRotation:pr}=fr;if(gr){if(tr.envMap.value=gr,tr.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(pr)).transpose(),gr.isCubeTexture&&gr.isRenderTargetTexture===!1)tr.envMapRotation.value.premultiply(Tu);tr.reflectivity.value=Kn.reflectivity,tr.ior.value=Kn.ior,tr.refractionRatio.value=Kn.refractionRatio}if(Kn.lightMap)tr.lightMap.value=Kn.lightMap,tr.lightMapIntensity.value=Kn.lightMapIntensity,se(Kn.lightMap,tr.lightMapTransform);if(Kn.aoMap)tr.aoMap.value=Kn.aoMap,tr.aoMapIntensity.value=Kn.aoMapIntensity,se(Kn.aoMap,tr.aoMapTransform)}function At(tr,Kn){if(tr.diffuse.value.copy(Kn.color),tr.opacity.value=Kn.opacity,Kn.map)tr.map.value=Kn.map,se(Kn.map,tr.mapTransform)}function Qt(tr,Kn){tr.dashSize.value=Kn.dashSize,tr.totalSize.value=Kn.dashSize+Kn.gapSize,tr.scale.value=Kn.scale}function er(tr,Kn,fr,gr){if(tr.diffuse.value.copy(Kn.color),tr.opacity.value=Kn.opacity,tr.size.value=Kn.size*fr,tr.scale.value=gr*0.5,Kn.map)tr.map.value=Kn.map,se(Kn.map,tr.uvTransform);if(Kn.alphaMap)tr.alphaMap.value=Kn.alphaMap,se(Kn.alphaMap,tr.alphaMapTransform);if(Kn.alphaTest>0)tr.alphaTest.value=Kn.alphaTest}function ar(tr,Kn){if(tr.diffuse.value.copy(Kn.color),tr.opacity.value=Kn.opacity,tr.rotation.value=Kn.rotation,Kn.map)tr.map.value=Kn.map,se(Kn.map,tr.mapTransform);if(Kn.alphaMap)tr.alphaMap.value=Kn.alphaMap,se(Kn.alphaMap,tr.alphaMapTransform);if(Kn.alphaTest>0)tr.alphaTest.value=Kn.alphaTest}function ir(tr,Kn){tr.specular.value.copy(Kn.specular),tr.shininess.value=Math.max(Kn.shininess,0.0001)}function ur(tr,Kn){if(Kn.gradientMap)tr.gradientMap.value=Kn.gradientMap}function $n(tr,Kn){if(tr.metalness.value=Kn.metalness,Kn.metalnessMap)tr.metalnessMap.value=Kn.metalnessMap,se(Kn.metalnessMap,tr.metalnessMapTransform);if(tr.roughness.value=Kn.roughness,Kn.roughnessMap)tr.roughnessMap.value=Kn.roughnessMap,se(Kn.roughnessMap,tr.roughnessMapTransform);if(Kn.envMap)tr.envMapIntensity.value=Kn.envMapIntensity}function Qn(tr,Kn,fr){if(tr.ior.value=Kn.ior,Kn.diffuseRoughness>0){if(tr.diffuseRoughness.value=Kn.diffuseRoughness,Kn.diffuseRoughnessMap)tr.diffuseRoughnessMap.value=Kn.diffuseRoughnessMap,se(Kn.diffuseRoughnessMap,tr.diffuseRoughnessMapTransform)}if(Kn.sheen>0){if(tr.sheenColor.value.copy(Kn.sheenColor).multiplyScalar(Kn.sheen),tr.sheenRoughness.value=Kn.sheenRoughness,Kn.sheenColorMap)tr.sheenColorMap.value=Kn.sheenColorMap,se(Kn.sheenColorMap,tr.sheenColorMapTransform);if(Kn.sheenRoughnessMap)tr.sheenRoughnessMap.value=Kn.sheenRoughnessMap,se(Kn.sheenRoughnessMap,tr.sheenRoughnessMapTransform)}if(Kn.clearcoat>0){if(tr.clearcoat.value=Kn.clearcoat,tr.clearcoatRoughness.value=Kn.clearcoatRoughness,Kn.clearcoatMap)tr.clearcoatMap.value=Kn.clearcoatMap,se(Kn.clearcoatMap,tr.clearcoatMapTransform);if(Kn.clearcoatRoughnessMap)tr.clearcoatRoughnessMap.value=Kn.clearcoatRoughnessMap,se(Kn.clearcoatRoughnessMap,tr.clearcoatRoughnessMapTransform);if(Kn.clearcoatNormalMap){if(tr.clearcoatNormalMap.value=Kn.clearcoatNormalMap,se(Kn.clearcoatNormalMap,tr.clearcoatNormalMapTransform),tr.clearcoatNormalScale.value.copy(Kn.clearcoatNormalScale),Kn.side===p)tr.clearcoatNormalScale.value.negate()}}if(Kn.dispersion>0)tr.dispersion.value=Kn.dispersion;if(Kn.retroreflectivity>0)tr.retroreflectivity.value=Kn.retroreflectivity;if(Kn.iridescence>0){if(tr.iridescence.value=Kn.iridescence,tr.iridescenceIOR.value=Kn.iridescenceIOR,tr.iridescenceThicknessMinimum.value=Kn.iridescenceThicknessMinimum,tr.iridescenceThicknessMaximum.value=Kn.iridescenceThicknessMaximum,Kn.iridescenceMap)tr.iridescenceMap.value=Kn.iridescenceMap,se(Kn.iridescenceMap,tr.iridescenceMapTransform);if(Kn.iridescenceThicknessMap)tr.iridescenceThicknessMap.value=Kn.iridescenceThicknessMap,se(Kn.iridescenceThicknessMap,tr.iridescenceThicknessMapTransform)}if(Kn.transmission>0){if(tr.transmission.value=Kn.transmission,tr.transmissionSamplerMap.value=fr.texture,tr.transmissionSamplerSize.value.set(fr.width,fr.height),Kn.transmissionMap)tr.transmissionMap.value=Kn.transmissionMap,se(Kn.transmissionMap,tr.transmissionMapTransform);if(tr.thickness.value=Kn.thickness,Kn.thicknessMap)tr.thicknessMap.value=Kn.thicknessMap,se(Kn.thicknessMap,tr.thicknessMapTransform);tr.attenuationDistance.value=Kn.attenuationDistance,tr.attenuationColor.value.copy(Kn.attenuationColor)}if(Kn.anisotropy>0){if(tr.anisotropyVector.value.set(Kn.anisotropy*Math.cos(Kn.anisotropyRotation),Kn.anisotropy*Math.sin(Kn.anisotropyRotation)),Kn.anisotropyMap)tr.anisotropyMap.value=Kn.anisotropyMap,se(Kn.anisotropyMap,tr.anisotropyMapTransform)}if(tr.specularIntensity.value=Kn.specularIntensity,tr.specularColor.value.copy(Kn.specularColor),Kn.specularColorMap)tr.specularColorMap.value=Kn.specularColorMap,se(Kn.specularColorMap,tr.specularColorMapTransform);if(Kn.specularIntensityMap)tr.specularIntensityMap.value=Kn.specularIntensityMap,se(Kn.specularIntensityMap,tr.specularIntensityMapTransform)}function sr(tr,Kn){if(Kn.matcap)tr.matcap.value=Kn.matcap}function cr(tr,Kn){let fr=Te.get(Kn).light;tr.referencePosition.value.setFromMatrixPosition(fr.matrixWorld),tr.nearDistance.value=fr.shadow.camera.near,tr.farDistance.value=fr.shadow.camera.far}return{refreshFogUniforms:ze,refreshMaterialUniforms:Lt}}function Tx(O,Te,se,ze){let Lt={},Oe={};function At(fr,gr){let pr=gr.program;ze.uniformBlockBinding(fr,pr,Lt[fr.id])}function Qt(fr,gr){let pr=Lt[fr.id];if(pr===void 0)sr(fr),pr=er(fr),Lt[fr.id]=pr,fr.addEventListener("dispose",tr);let xr=gr.program;ze.updateUBOMapping(fr,xr);let _r=Te.render.frame;if(Oe[fr.id]!==_r)ar(fr),Oe[fr.id]=_r}function er(fr){let gr=O.createBuffer(),{__size:pr,usage:xr}=fr;return O.bindBuffer(O.UNIFORM_BUFFER,gr),O.bufferData(O.UNIFORM_BUFFER,pr,xr),O.bindBuffer(O.UNIFORM_BUFFER,null),gr}function ar(fr){let gr=Lt[fr.id],{uniforms:pr,__cache:xr}=fr;O.bindBuffer(O.UNIFORM_BUFFER,gr);for(let _r=0,zn=pr.length;_r<zn;_r++){let mr=pr[_r];if(Array.isArray(mr))for(let Mr=0,Dr=mr.length;Mr<Dr;Mr++)ir(mr[Mr],_r,Mr,xr);else ir(mr,_r,0,xr)}O.bindBuffer(O.UNIFORM_BUFFER,null)}function ir(fr,gr,pr,xr){if($n(fr,gr,pr,xr)===!0){let{__offset:_r,value:zn}=fr;if(Array.isArray(zn)){let mr=0;for(let Mr=0;Mr<zn.length;Mr++){let Dr=zn[Mr],Ar=cr(Dr,!0);ur(Dr,fr.__data,mr),mr+=Ar.storage/Float32Array.BYTES_PER_ELEMENT}}else ur(zn,fr.__data,0);O.bufferSubData(O.UNIFORM_BUFFER,_r,fr.__data)}}function ur(fr,gr,pr){if(typeof fr==="number"||typeof fr==="boolean")gr[pr]=fr;else if(fr.isMatrix3)gr[pr]=fr.elements[0],gr[pr+1]=fr.elements[1],gr[pr+2]=fr.elements[2],gr[pr+3]=0,gr[pr+4]=fr.elements[3],gr[pr+5]=fr.elements[4],gr[pr+6]=fr.elements[5],gr[pr+7]=0,gr[pr+8]=fr.elements[6],gr[pr+9]=fr.elements[7],gr[pr+10]=fr.elements[8],gr[pr+11]=0;else if(ArrayBuffer.isView(fr))gr.set(fr.subarray(0,gr.length-pr),pr);else fr.toArray(gr,pr)}function $n(fr,gr,pr,xr){let _r=fr.value,zn=gr+"_"+pr;if(Array.isArray(_r)){if(xr[zn]===void 0)xr[zn]=[];let mr=xr[zn],Mr=!1;for(let Dr=0;Dr<_r.length;Dr++)if(Qn(_r[Dr],mr,Dr)===!0)Mr=!0;return Mr}return Qn(_r,xr,zn)}function Qn(fr,gr,pr){if(gr[pr]===void 0){if(typeof fr==="number"||typeof fr==="boolean")gr[pr]=fr;else if(ArrayBuffer.isView(fr))gr[pr]=fr.slice();else gr[pr]=fr.clone();return!0}else{let xr=gr[pr];if(typeof fr==="number"||typeof fr==="boolean"){if(xr!==fr)return gr[pr]=fr,!0}else if(ArrayBuffer.isView(fr))return!0;else if(xr.equals(fr)===!1)return xr.copy(fr),!0}return!1}function sr(fr){let gr=fr.uniforms,pr=0,xr=16;for(let zn=0,mr=gr.length;zn<mr;zn++){let Mr=Array.isArray(gr[zn])?gr[zn]:[gr[zn]];for(let Dr=0,Ar=Mr.length;Dr<Ar;Dr++){let Pr=Mr[Dr],Rr=Array.isArray(Pr.value)?Pr.value:[Pr.value],Lr=Array.isArray(gr[zn])||Array.isArray(Pr.value),Fr=pr;for(let Cr=0,Yr=Rr.length;Cr<Yr;Cr++){let Br=Rr[Cr],Wr=cr(Br,Lr),ga=pr%xr,ca=ga%Wr.boundary,kr=ga+ca;if(pr+=ca,kr!==0&&xr-kr<Wr.storage)pr+=xr-kr;if(Cr===0)Fr=pr;pr+=Wr.storage}let Vr=Pr.type==="int"?Int32Array:Pr.type==="uint"?Uint32Array:Float32Array;Pr.__data=new Vr((pr-Fr)/Float32Array.BYTES_PER_ELEMENT),Pr.__offset=Fr}}let _r=pr%xr;if(_r>0)pr+=xr-_r;return fr.__size=pr,fr.__cache={},this}function cr(fr,gr){let pr={boundary:0,storage:0};if(typeof fr==="number"||typeof fr==="boolean")pr.boundary=4,pr.storage=4;else if(fr.isVector2)pr.boundary=8,pr.storage=8;else if(fr.isVector3||fr.isColor)pr.boundary=16,pr.storage=12;else if(fr.isVector4)pr.boundary=16,pr.storage=16;else if(fr.isMatrix3)pr.boundary=16,pr.storage=48;else if(fr.isMatrix4)pr.boundary=16,pr.storage=64;else if(fr.isTexture)s("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(fr))pr.boundary=16,pr.storage=fr.byteLength;else s("WebGLRenderer: Unsupported uniform value type.",fr);if(gr===!0)pr.boundary=16,pr.storage=Math.ceil(pr.storage/16)*16;return pr}function tr(fr){let gr=fr.target;gr.removeEventListener("dispose",tr),O.deleteBuffer(Lt[gr.id]),delete Lt[gr.id],delete Oe[gr.id]}function Kn(){for(let fr in Lt)O.deleteBuffer(Lt[fr]);Lt={},Oe={}}return{bind:At,update:Qt,dispose:Kn}}var bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jo=null;function Ax(){if(Jo===null)Jo=new de(bx,16,16,P,v),Jo.name="DFG_LUT",Jo.minFilter=y,Jo.magFilter=y,Jo.wrapS=oe,Jo.wrapT=oe,Jo.generateMipmaps=!1,Jo.needsUpdate=!0;return Jo}class Wl{constructor(O={}){let{canvas:Te=as(),context:se=null,depth:ze=!0,stencil:Lt=!1,alpha:Oe=!1,antialias:At=!1,premultipliedAlpha:Qt=!0,preserveDrawingBuffer:er=!1,powerPreference:ar="default",failIfMajorPerformanceCaveat:ir=!1,reversedDepthBuffer:ur=!1,outputBufferType:$n=S}=O;this.isWebGLRenderer=!0;let Qn;if(se!==null){if(typeof WebGLRenderingContext<"u"&&se instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");Qn=se.getContextAttributes().alpha}else Qn=Oe;let sr=$n,cr=new Set([Ze,ye,_e]),tr=new Set([S,x,Y,F,zt,Ht]),Kn=new Uint32Array(4),fr=new Int32Array(4),gr={textures:[],min:[],max:[],resolution:[],intensity:[]},pr=null,xr=null,_r=[],zn=[],mr=null;this.domElement=Te,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=N,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Mr=this,Dr=!1,Ar=null,Pr=null,Rr=null,Lr=null;this._outputColorSpace=Mt;let Fr=0,Vr=0,Cr=null,Yr=-1,Br=null,Wr=new u,ga=new u,ca=null,kr=new r(0),qr=0,{width:ua,height:Sa}=Te,Ma=1,ma=null,Ya=null,ya=new u(0,0,ua,Sa),wa=new u(0,0,ua,Sa),qa=!1,Ua=new ke,Qa=new tn,ro=!1,xo=!1,Go=new l,Ja=new e,go=new u,Lo={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bo=!1;function zo(){return Cr===null?Ma:1}let vr=se;function Vo(rr,Sr){return Te.getContext(rr,Sr)}let Ba,uo,ea,Va,va,Ta,Eo,dr,nr,Er,Gr,Or,Kr,$r,yr,Ir,jr,ha,hr,Ur,Hr,Xr,ta;try{let rr={alpha:!0,depth:ze,stencil:Lt,antialias:At,premultipliedAlpha:Qt,preserveDrawingBuffer:er,powerPreference:ar,failIfMajorPerformanceCaveat:ir};if("setAttribute"in Te)Te.setAttribute("data-engine",`three.js r${kt}`);if(Te.addEventListener("webglcontextlost",Zr,!1),Te.addEventListener("webglcontextrestored",ba,!1),Te.addEventListener("webglcontextcreationerror",pa,!1),vr===null){if(vr=Vo("webgl2",rr),vr===null)if(Vo("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}aa()}catch(rr){throw Te.removeEventListener("webglcontextlost",Zr,!1),Te.removeEventListener("webglcontextrestored",ba,!1),Te.removeEventListener("webglcontextcreationerror",pa,!1),t("WebGLRenderer: "+rr.message),rr}function aa(){if(Ba=new Fm(vr),Ba.init(),Hr=new _x(vr,Ba),uo=new Am(vr,Ba,O,Hr),ea=new xx(vr,Ba),uo.reversedDepthBuffer&&ur)ea.buffers.depth.setReversed(!0);Pr=vr.createFramebuffer(),Rr=vr.createFramebuffer(),Lr=vr.createFramebuffer(),Va=new Hm(vr),va=new nx,Ta=new gx(vr,Ba,ea,va,uo,Hr,Va),Eo=new Im(Mr),dr=new Bd(vr),Xr=new Tm(vr,dr),nr=new Om(vr,dr,Va,Xr),Er=new Gm(vr,nr,dr,Xr,Va),ha=new km(vr,uo,Ta),yr=new Rm(va),Gr=new tx(Mr,Eo,Ba,uo,Xr,yr),Or=new Mx(Mr,va),Kr=new ax,$r=new ux(Ba),jr=new Mm(Mr,Eo,ea,Er,Qn,Qt),Ir=new hx(Mr,Er,uo),ta=new Tx(vr,Va,uo,ea),hr=new bm(vr,Ba,Va),Ur=new Bm(vr,Ba,Va),Va.programs=Gr.programs,Mr.capabilities=uo,Mr.extensions=Ba,Mr.properties=va,Mr.renderLists=Kr,Mr.shadowMap=Ir,Mr.state=ea,Mr.info=Va}if(sr!==S)mr=new Vm(sr,Te.width,Te.height,At,ze,Lt);let sa=new Mu(Mr,vr);this.xr=sa,this.getContext=function(){return vr},this.getContextAttributes=function(){return vr.getContextAttributes()},this.forceContextLoss=function(){let rr=Ba.get("WEBGL_lose_context");if(rr)rr.loseContext()},this.forceContextRestore=function(){let rr=Ba.get("WEBGL_lose_context");if(rr)rr.restoreContext()},this.getPixelRatio=function(){return Ma},this.setPixelRatio=function(rr){if(rr===void 0||rr===Ma)return;Ma=rr,this.setSize(ua,Sa,!1)},this.getSize=function(rr){return rr.set(ua,Sa)},this.setSize=function(rr,Sr,wr=!0){if(sa.isPresenting){s("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ua=rr,Sa=Sr,Te.width=Math.floor(rr*Ma),Te.height=Math.floor(Sr*Ma),wr===!0)Te.style.width=rr+"px",Te.style.height=Sr+"px";if(mr!==null)mr.setSize(Te.width,Te.height);this.setViewport(0,0,rr,Sr)},this.getDrawingBufferSize=function(rr){return rr.set(ua*Ma,Sa*Ma).floor()},this.setDrawingBufferSize=function(rr,Sr,wr){if(ua=rr,Sa=Sr,Ma=wr,Te.width=Math.floor(rr*wr),Te.height=Math.floor(Sr*wr),mr!==null)mr.setSize(Te.width,Te.height);this.setViewport(0,0,rr,Sr)},this.setEffects=function(rr){if(sr===S){t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(rr){for(let Sr=0;Sr<rr.length;Sr++)if(rr[Sr].isOutputPass===!0){s("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}mr.setEffects(rr||[])},this.getCurrentViewport=function(rr){return rr.copy(Wr)},this.getViewport=function(rr){return rr.copy(ya)},this.setViewport=function(rr,Sr,wr,Tr){if(rr.isVector4)ya.set(rr.x,rr.y,rr.z,rr.w);else ya.set(rr,Sr,wr,Tr);ea.viewport(Wr.copy(ya).multiplyScalar(zo()).round())},this.getScissor=function(rr){return rr.copy(wa)},this.setScissor=function(rr,Sr,wr,Tr){if(rr.isVector4)wa.set(rr.x,rr.y,rr.z,rr.w);else wa.set(rr,Sr,wr,Tr);ea.scissor(ga.copy(wa).multiplyScalar(zo()).round())},this.getScissorTest=function(){return qa},this.setScissorTest=function(rr){ea.setScissorTest(qa=rr)},this.setOpaqueSort=function(rr){ma=rr},this.setTransparentSort=function(rr){Ya=rr},this.getClearColor=function(rr){return rr.copy(jr.getClearColor())},this.setClearColor=function(){jr.setClearColor(...arguments)},this.getClearAlpha=function(){return jr.getClearAlpha()},this.setClearAlpha=function(){jr.setClearAlpha(...arguments)},this.clear=function(rr=!0,Sr=!0,wr=!0){let Tr=0;if(rr){let br=!1;if(Cr!==null){let Qr=Cr.texture.format;br=cr.has(Qr)}if(br){let Qr=Cr.texture.type,la=tr.has(Qr),Jr=jr.getClearColor(),oa=jr.getClearAlpha(),{r:xa,g:Ea,b:La}=Jr;if(la)Kn[0]=xa,Kn[1]=Ea,Kn[2]=La,Kn[3]=oa,vr.clearBufferuiv(vr.COLOR,0,Kn);else fr[0]=xa,fr[1]=Ea,fr[2]=La,fr[3]=oa,vr.clearBufferiv(vr.COLOR,0,fr)}else Tr|=vr.COLOR_BUFFER_BIT}if(Sr)Tr|=vr.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(wr)Tr|=vr.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Tr!==0)vr.clear(Tr)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(rr){rr.setRenderer(this),Ar=rr},this.dispose=function(){if(Te.removeEventListener("webglcontextlost",Zr,!1),Te.removeEventListener("webglcontextrestored",ba,!1),Te.removeEventListener("webglcontextcreationerror",pa,!1),mr!==null)mr.dispose();jr.dispose(),Kr.dispose(),$r.dispose(),Ta.dispose(),va.dispose(),Eo.dispose(),Er.dispose(),nr.dispose(),Xr.dispose(),ta.dispose(),Gr.dispose(),sa.dispose(),sa.removeEventListener("sessionstart",vf),sa.removeEventListener("sessionend",Ef),Pi.stop()};function Zr(rr){rr.preventDefault(),Et("WebGLRenderer: Context Lost."),Dr=!0}function ba(){Et("WebGLRenderer: Context Restored."),Dr=!1;let rr=Va.autoReset,Sr=Ir.enabled,wr=Ir.autoUpdate,Tr=Ir.needsUpdate,br=Ir.type;aa(),Va.autoReset=rr,Ir.enabled=Sr,Ir.autoUpdate=wr,Ir.needsUpdate=Tr,Ir.type=br}function pa(rr){t("WebGLRenderer: A WebGL context could not be created. Reason: ",rr.statusMessage)}function na(rr){let Sr=rr.target;Sr.removeEventListener("dispose",na),Ra(Sr)}function Ra(rr){ao(rr),va.remove(rr)}function ao(rr){let Sr=va.get(rr).programs;if(Sr!==void 0){if(Sr.forEach(function(wr){Gr.releaseProgram(wr)}),rr.isShaderMaterial||rr.isNodeMaterial)Gr.releaseShaderCache(rr)}}this.renderBufferDirect=function(rr,Sr,wr,Tr,br,Qr){if(Sr===null)Sr=Lo;let la=br.isMesh&&br.matrixWorld.determinantAffine()<0,Jr=Cd(rr,Sr,wr,Tr,br);ea.setMaterial(Tr,la);let oa=wr.index,xa=1;if(Tr.wireframe===!0){if(oa=nr.getWireframeAttribute(wr),oa===void 0)return;xa=2}let Ea=wr.drawRange,La=wr.attributes.position,da=Ea.start*xa,Ca=(Ea.start+Ea.count)*xa;if(Qr!==null)da=Math.max(da,Qr.start*xa),Ca=Math.min(Ca,(Qr.start+Qr.count)*xa);if(oa!==null)da=Math.max(da,0),Ca=Math.min(Ca,oa.count);else if(La!==void 0&&La!==null)da=Math.max(da,0),Ca=Math.min(Ca,La.count);let Za=Ca-da;if(Za<0||Za===1/0)return;Xr.setup(br,Tr,Jr,wr,oa);let Wa,Ga=hr;if(oa!==null)Wa=dr.get(oa),Ga=Ur,Ga.setIndex(Wa);if(br.isMesh)if(Tr.wireframe===!0)ea.setLineWidth(Tr.wireframeLinewidth*zo()),Ga.setMode(vr.LINES);else Ga.setMode(vr.TRIANGLES);else if(br.isLine){let Mo=Tr.linewidth;if(Mo===void 0)Mo=1;if(ea.setLineWidth(Mo*zo()),br.isLineSegments)Ga.setMode(vr.LINES);else if(br.isLineLoop)Ga.setMode(vr.LINE_LOOP);else Ga.setMode(vr.LINE_STRIP)}else if(br.isPoints)Ga.setMode(vr.POINTS);else if(br.isSprite)Ga.setMode(vr.TRIANGLES);if(br.isBatchedMesh)if(!Ba.get("WEBGL_multi_draw")){let{_multiDrawStarts:Mo,_multiDrawCounts:fa,_multiDrawCount:Ao}=br,Na=oa?dr.get(oa).bytesPerElement:1,Li=va.get(Tr).currentProgram.getUniforms();for(let To=0;To<Ao;To++)Li.setValue(vr,"_gl_DrawID",To),Ga.render(Mo[To]/Na,fa[To])}else Ga.renderMultiDraw(br._multiDrawStarts,br._multiDrawCounts,br._multiDrawCount);else if(br.isInstancedMesh)Ga.renderInstances(da,Za,br.count);else if(wr.isInstancedBufferGeometry){let Mo=wr._maxInstanceCount!==void 0?wr._maxInstanceCount:1/0,fa=Math.min(wr.instanceCount,Mo);Ga.renderInstances(da,Za,fa)}else Ga.render(da,Za)};function Oo(rr,Sr,wr,Tr){if(Ar!==null&&rr.isNodeMaterial)Ar.setObject(Tr,rr);if(ro===!0)yr.setState(rr,wr,!1);if(rr.transparent===!0&&rr.side===g&&rr.forceSinglePass===!1)rr.side=p,rr.needsUpdate=!0,fs(rr,Sr,Tr),rr.side=J,rr.needsUpdate=!0,fs(rr,Sr,Tr),rr.side=g;else fs(rr,Sr,Tr)}this.compile=function(rr,Sr,wr=null){if(wr===null)wr=rr;if(Ar!==null)Ar.renderStart(rr,Sr,wr);if(xr=$r.get(wr),xr.init(Sr),zn.push(xr),wr.traverseVisible(function(br){if(br.isLight&&br.layers.test(Sr.layers)){if(xr.pushLight(br),br.castShadow)xr.pushShadow(br)}}),rr!==wr)rr.traverseVisible(function(br){if(br.isLight&&br.layers.test(Sr.layers)){if(xr.pushLight(br),br.castShadow)xr.pushShadow(br)}});if(xr.setupLights(),Ar!==null)Ar.updateLights(xr.state.lightsArray);if(xo=this.localClippingEnabled,ro=yr.init(this.clippingPlanes,xo),ro===!0)yr.setGlobalState(this.clippingPlanes,Sr);if(Ar!==null)Ir.render(xr.state.shadowsArray,wr,Sr);let Tr=new Set;if(rr.traverse(function(br){if(!(br.isMesh||br.isPoints||br.isLine||br.isSprite))return;let Qr=br.material;if(Qr)if(Array.isArray(Qr))for(let la=0;la<Qr.length;la++){let Jr=Qr[la];Oo(Jr,wr,Sr,br),Tr.add(Jr)}else Oo(Qr,wr,Sr,br),Tr.add(Qr)}),xr=zn.pop(),Ar!==null)Ar.renderEnd();return Tr},this.compileAsync=function(rr,Sr,wr=null){let Tr=this.compile(rr,Sr,wr);return new Promise((br)=>{function Qr(){if(Tr.forEach(function(la){let oa=va.get(la).currentProgram;if(oa===void 0||oa.isReady())Tr.delete(la)}),Tr.size===0){br(rr);return}setTimeout(Qr,10)}if(Ba.get("KHR_parallel_shader_compile")!==null)Qr();else setTimeout(Qr,10)})};let Ml=null;function Ad(rr){if(Ml)Ml(rr)}function vf(){Pi.stop()}function Ef(){Pi.start()}let Pi=new ou;if(Pi.setAnimationLoop(Ad),typeof self<"u")Pi.setContext(self);this.setAnimationLoop=function(rr){Ml=rr,sa.setAnimationLoop(rr),rr===null?Pi.stop():Pi.start()},sa.addEventListener("sessionstart",vf),sa.addEventListener("sessionend",Ef),this.render=function(rr,Sr){if(Sr!==void 0&&Sr.isCamera!==!0){t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Dr===!0)return;if(Ar!==null)Ar.renderStart(rr,Sr);let wr=sa.enabled===!0&&sa.isPresenting===!0,Tr=mr!==null&&(Cr===null||wr)&&mr.begin(Mr,Cr);if(rr.matrixWorldAutoUpdate===!0)rr.updateMatrixWorld();if(Sr.parent===null&&Sr.matrixWorldAutoUpdate===!0)Sr.updateMatrixWorld();if(sa.enabled===!0&&sa.isPresenting===!0&&(mr===null||mr.isCompositing()===!1)){if(sa.cameraAutoUpdate===!0)sa.updateCamera(Sr);Sr=sa.getCamera()}if(rr.isScene===!0)rr.onBeforeRender(Mr,rr,Sr,Cr);if(xr=$r.get(rr,zn.length),xr.init(Sr),xr.state.textureUnits=Ta.getTextureUnits(),zn.push(xr),Go.multiplyMatrices(Sr.projectionMatrix,Sr.matrixWorldInverse),Sr.isArrayCamera)Qa.setFromArrayCamera(Sr);else Ua.setFromProjectionMatrix(Go,Be,Sr.reversedDepth);if(xo=this.localClippingEnabled,ro=yr.init(this.clippingPlanes,xo),pr=Kr.get(rr,_r.length),pr.init(),_r.push(pr),this.info.render.frame++,sa.enabled===!0&&sa.isPresenting===!0){let la=Mr.xr.getDepthSensingMesh();if(la!==null)Tl(la,Sr,-1/0,Mr.sortObjects)}if(Tl(rr,Sr,0,Mr.sortObjects),pr.finish(),Ar!==null)Ar.updateLights(xr.state.lightsArray);if(Mr.sortObjects===!0)pr.sort(ma,Ya);if(bo=sa.enabled===!1||sa.isPresenting===!1||sa.hasDepthSensing()===!1,bo)jr.addToRenderList(pr,rr);if(this.info.autoReset===!0)this.info.reset();if(ro===!0)yr.beginShadows();let br=xr.state.shadowsArray;if(Ir.render(br,rr,Sr),ro===!0)yr.endShadows();if((Tr&&mr.hasRenderPass())===!1){let la=pr.opaque,Jr=pr.transmissive;if(xr.setupLights(),Sr.isArrayCamera){let oa=Sr.cameras;if(Jr.length>0)for(let xa=0,Ea=oa.length;xa<Ea;xa++){let La=oa[xa];Tf(la,Jr,rr,La)}if(bo)jr.render(rr);for(let xa=0,Ea=oa.length;xa<Ea;xa++){let La=oa[xa];Mf(pr,rr,La,La.viewport)}}else{if(Jr.length>0)Tf(la,Jr,rr,Sr);if(bo)jr.render(rr);Mf(pr,rr,Sr)}}if(Cr!==null&&Vr===0)Ta.updateMultisampleRenderTarget(Cr),Ta.updateRenderTargetMipmap(Cr);if(Tr)mr.end(Mr);if(rr.isScene===!0)rr.onAfterRender(Mr,rr,Sr);if(Xr.resetDefaultState(),Yr=-1,Br=null,zn.pop(),zn.length>0){if(xr=zn[zn.length-1],Ta.setTextureUnits(xr.state.textureUnits),ro===!0)yr.setGlobalState(Mr.clippingPlanes,xr.state.camera)}else xr=null;if(_r.pop(),_r.length>0)pr=_r[_r.length-1];else pr=null;if(Ar!==null)Ar.renderEnd()};function Tl(rr,Sr,wr,Tr){if(rr.visible===!1)return;if(rr.layers.test(Sr.layers)){if(rr.isGroup)wr=rr.renderOrder;else if(rr.isLOD){if(rr.autoUpdate===!0)rr.update(Sr)}else if(rr.isLight){if(xr.pushLight(rr),rr.castShadow)xr.pushShadow(rr)}else if(rr.isSprite){let la=Sr.isArrayCamera?Qa:Ua;if(!rr.frustumCulled||rr.intersectsFrustum(la)){if(Tr)go.setFromMatrixPosition(rr.matrixWorld).applyMatrix4(Go);let Jr=Er.update(rr),oa=rr.material;if(oa.visible)pr.push(rr,Jr,oa,wr,go.z,null,Sr)}}else if(rr.isMesh||rr.isLine||rr.isPoints){let la=Sr.isArrayCamera?Qa:Ua;if(!rr.frustumCulled||rr.intersectsFrustum(la)){let Jr=Er.update(rr),oa=rr.material;if(Tr){if(rr.boundingSphere!==void 0){if(rr.boundingSphere===null)rr.computeBoundingSphere();go.copy(rr.boundingSphere.center)}else{if(Jr.boundingSphere===null)Jr.computeBoundingSphere();go.copy(Jr.boundingSphere.center)}go.applyMatrix4(rr.matrixWorld).applyMatrix4(Go)}if(Array.isArray(oa)){let xa=Jr.groups;for(let Ea=0,La=xa.length;Ea<La;Ea++){let da=xa[Ea],Ca=oa[da.materialIndex];if(Ca&&Ca.visible)pr.push(rr,Jr,Ca,wr,go.z,da,Sr)}}else if(oa.visible)pr.push(rr,Jr,oa,wr,go.z,null,Sr)}}}let Qr=rr.children;for(let la=0,Jr=Qr.length;la<Jr;la++)Tl(Qr[la],Sr,wr,Tr)}function Mf(rr,Sr,wr,Tr){let{opaque:br,transmissive:Qr,transparent:la}=rr;if(xr.setupLightsView(wr),ro===!0)yr.setGlobalState(Mr.clippingPlanes,wr);if(Tr)ea.viewport(Wr.copy(Tr));if(br.length>0)qs(br,Sr,wr);if(Qr.length>0)qs(Qr,Sr,wr);if(la.length>0)qs(la,Sr,wr);ea.buffers.depth.setTest(!0),ea.buffers.depth.setMask(!0),ea.buffers.color.setMask(!0),ea.setPolygonOffset(!1)}function Tf(rr,Sr,wr,Tr){if((wr.isScene===!0?wr.overrideMaterial:null)!==null)return;if(xr.state.transmissionRenderTarget[Tr.id]===void 0){let da=Ba.has("EXT_color_buffer_half_float")||Ba.has("EXT_color_buffer_float");xr.state.transmissionRenderTarget[Tr.id]=new ce(1,1,{generateMipmaps:!0,type:da?v:S,minFilter:G,samples:Math.max(4,uo.samples),stencilBuffer:Lt,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.workingColorSpace})}let Qr=xr.state.transmissionRenderTarget[Tr.id],la=Tr.viewport||Wr;Qr.setSize(la.z*Mr.transmissionResolutionScale,la.w*Mr.transmissionResolutionScale);let Jr=Mr.getRenderTarget(),oa=Mr.getActiveCubeFace(),xa=Mr.getActiveMipmapLevel();if(Mr.setRenderTarget(Qr),Mr.getClearColor(kr),qr=Mr.getClearAlpha(),qr<1)Mr.setClearColor(16777215,0.5);if(Mr.clear(),bo)jr.render(wr);let Ea=Mr.toneMapping;Mr.toneMapping=N;let La=Tr.viewport;if(Tr.viewport!==void 0)Tr.viewport=void 0;if(xr.setupLightsView(Tr),ro===!0)yr.setGlobalState(Mr.clippingPlanes,Tr);if(qs(rr,wr,Tr),Ta.updateMultisampleRenderTarget(Qr),Ta.updateRenderTargetMipmap(Qr),Ba.has("WEBGL_multisampled_render_to_texture")===!1){let da=!1;for(let Ca=0,Za=Sr.length;Ca<Za;Ca++){let Wa=Sr[Ca],{object:Ga,geometry:Mo,material:fa,group:Ao}=Wa;if(fa.side===g&&Ga.layers.test(Tr.layers)){let Na=fa.side;fa.side=p,fa.needsUpdate=!0,bf(Ga,wr,Tr,Mo,fa,Ao),fa.side=Na,fa.needsUpdate=!0,da=!0}}if(da===!0)Ta.updateMultisampleRenderTarget(Qr),Ta.updateRenderTargetMipmap(Qr)}if(Mr.setRenderTarget(Jr,oa,xa),Mr.setClearColor(kr,qr),La!==void 0)Tr.viewport=La;Mr.toneMapping=Ea}function qs(rr,Sr,wr){let Tr=Sr.isScene===!0?Sr.overrideMaterial:null;for(let br=0,Qr=rr.length;br<Qr;br++){let la=rr[br],{object:Jr,geometry:oa,group:xa}=la,Ea=la.material;if(Ea.allowOverride===!0&&Tr!==null)Ea=Tr;if(Jr.layers.test(wr.layers))bf(Jr,Sr,wr,oa,Ea,xa)}}function bf(rr,Sr,wr,Tr,br,Qr){if(Ar!==null&&br.isNodeMaterial)Ar.setObject(rr,br);if(rr.onBeforeRender(Mr,Sr,wr,Tr,br,Qr),rr.modelViewMatrix.multiplyMatrices(wr.matrixWorldInverse,rr.matrixWorld),rr.normalMatrix.getNormalMatrix(rr.modelViewMatrix),br.onBeforeRender(Mr,Sr,wr,Tr,rr,Qr),br.transparent===!0&&br.side===g&&br.forceSinglePass===!1)br.side=p,br.needsUpdate=!0,Mr.renderBufferDirect(wr,Sr,Tr,br,rr,Qr),br.side=J,br.needsUpdate=!0,Mr.renderBufferDirect(wr,Sr,Tr,br,rr,Qr),br.side=g;else Mr.renderBufferDirect(wr,Sr,Tr,br,rr,Qr);rr.onAfterRender(Mr,Sr,wr,Tr,br,Qr)}function Af(rr){let Sr=0;for(let wr of rr)if(wr.texture!==null)Sr++;return Sr}function fs(rr,Sr,wr){if(Sr.isScene!==!0)Sr=Lo;let Tr=va.get(rr),br=xr.state.lights,Qr=xr.state.shadowsArray,la=br.state.version,Jr=Gr.getParameters(rr,br.state,Qr,Sr,wr,xr.state.lightProbeGridArray),oa=Gr.getProgramCacheKey(Jr),xa=Tr.programs;Tr.environment=rr.isMeshStandardMaterial||rr.isMeshLambertMaterial||rr.isMeshPhongMaterial?Sr.environment:null,Tr.fog=Sr.fog;let Ea=rr.isMeshStandardMaterial||rr.isMeshLambertMaterial&&!rr.envMap||rr.isMeshPhongMaterial&&!rr.envMap;if(Tr.envMap=Eo.get(rr.envMap||Tr.environment,Ea),Tr.envMapRotation=Tr.environment!==null&&rr.envMap===null?Sr.environmentRotation:rr.envMapRotation,xa===void 0)rr.addEventListener("dispose",na),xa=new Map,Tr.programs=xa,Tr.programVariants=new Map;let La=xa.get(oa);if(La!==void 0){if(Tr.currentProgram===La&&Tr.lightsStateVersion===la)return Cf(rr,Jr),La}else{if(Jr.uniforms=Gr.getUniforms(rr),Ar!==null&&rr.isNodeMaterial)Ar.build(rr,wr,Jr);rr.onBeforeCompile(Jr,Mr),La=Gr.acquireProgram(Jr,oa),xa.set(oa,La),Tr.uniforms=Jr.uniforms}let da=Tr.uniforms;if(!rr.isShaderMaterial&&!rr.isRawShaderMaterial||rr.clipping===!0)da.clippingPlanes=yr.uniform;if(Cf(rr,Jr),Tr.needsLights=Pd(rr),Tr.lightsStateVersion=la,Tr.needsLights)da.ambientLightColor.value=br.state.ambient,da.sunLights.value=br.state.sun,da.sunLightShadows.value=br.state.sunShadow,da.directionalLights.value=br.state.directional,da.directionalLightShadows.value=br.state.directionalShadow,da.spotLights.value=br.state.spot,da.spotLightShadows.value=br.state.spotShadow,da.rectAreaLights.value=br.state.rectArea,da.ltc_1.value=br.state.rectAreaLTC1,da.ltc_2.value=br.state.rectAreaLTC2,da.pointLights.value=br.state.point,da.pointLightShadows.value=br.state.pointShadow,da.hemisphereLights.value=br.state.hemi,da.sunShadowMatrix.value=br.state.sunShadowMatrix,da.sunShadowCascade.value=br.state.sunShadowCascade,da.directionalShadowMatrix.value=br.state.directionalShadowMatrix,da.spotLightMatrix.value=br.state.spotLightMatrix,da.spotLightMap.value=br.state.spotLightMap,da.pointShadowMatrix.value=br.state.pointShadowMatrix;return Tr.numLightProbeGrids=Af(xr.state.lightProbeGridArray),Tr.currentProgram=La,Tr.uniformsList=null,La}function Rd(rr,Sr,wr,Tr,br){let Qr=va.get(rr),la=Qr.currentProgram.id+","+Tr+","+br,Jr=Qr.programVariants.get(la);if(Jr===void 0)Jr=fs(rr,Sr,wr),Qr.programVariants.set(la,Jr);else Qr.currentProgram=Jr,Qr.uniformsList=null,Qr.outputColorSpace=Tr,Qr.toneMapping=br;return Jr}function Rf(rr){if(rr.uniformsList===null){let Sr=rr.currentProgram.getUniforms();rr.uniformsList=Ss.seqWithValue(Sr.seq,rr.uniforms)}return rr.uniformsList}function Cf(rr,Sr){let wr=va.get(rr);wr.outputColorSpace=Sr.outputColorSpace,wr.batching=Sr.batching,wr.batchingColor=Sr.batchingColor,wr.instancing=Sr.instancing,wr.instancingColor=Sr.instancingColor,wr.instancingMorph=Sr.instancingMorph,wr.skinning=Sr.skinning,wr.morphTargets=Sr.morphTargets,wr.morphNormals=Sr.morphNormals,wr.morphColors=Sr.morphColors,wr.morphTargetsCount=Sr.morphTargetsCount,wr.numClippingPlanes=Sr.numClippingPlanes,wr.numIntersection=Sr.numClipIntersection,wr.vertexAlphas=Sr.vertexAlphas,wr.vertexTangents=Sr.vertexTangents,wr.toneMapping=Sr.toneMapping}function Cd(rr,Sr,wr,Tr,br){if(Sr.isScene!==!0)Sr=Lo;Ta.resetTextureUnits();let Qr=Sr.fog,la=Tr.isMeshStandardMaterial||Tr.isMeshLambertMaterial||Tr.isMeshPhongMaterial?Sr.environment:null,Jr=Cr===null?Mr.outputColorSpace:Cr.isXRRenderTarget===!0?Cr.texture.colorSpace:a.workingColorSpace,oa=Tr.isMeshStandardMaterial||Tr.isMeshLambertMaterial&&!Tr.envMap||Tr.isMeshPhongMaterial&&!Tr.envMap,xa=Eo.get(Tr.envMap||la,oa),Ea=Tr.vertexColors===!0&&!!wr.attributes.color&&wr.attributes.color.itemSize===4,La=!!wr.attributes.tangent&&(!!Tr.normalMap||Tr.anisotropy>0),da=!!wr.morphAttributes.position,Ca=!!wr.morphAttributes.normal,Za=!!wr.morphAttributes.color,Wa=N;if(Tr.toneMapped){if(Cr===null||Cr.isXRRenderTarget===!0)Wa=Mr.toneMapping}let Ga=wr.morphAttributes.position||wr.morphAttributes.normal||wr.morphAttributes.color,Mo=Ga!==void 0?Ga.length:0,fa=va.get(Tr),Ao=xr.state.lights;if(ro===!0){if(xo===!0||rr!==Br){let Ka=rr===Br&&Tr.id===Yr;yr.setState(Tr,rr,Ka)}}let Na=!1,Li=!1;if(Tr.version===fa.__version){if(fa.needsLights&&fa.lightsStateVersion!==Ao.state.version)Na=!0;else if(br.isBatchedMesh&&fa.batching===!1)Na=!0;else if(!br.isBatchedMesh&&fa.batching===!0)Na=!0;else if(br.isBatchedMesh&&fa.batchingColor===!0&&br._colorsTexture===null)Na=!0;else if(br.isBatchedMesh&&fa.batchingColor===!1&&br._colorsTexture!==null)Na=!0;else if(br.isInstancedMesh&&fa.instancing===!1)Na=!0;else if(!br.isInstancedMesh&&fa.instancing===!0)Na=!0;else if(br.isSkinnedMesh&&fa.skinning===!1)Na=!0;else if(!br.isSkinnedMesh&&fa.skinning===!0)Na=!0;else if(br.isInstancedMesh&&fa.instancingColor===!0&&br.instanceColor===null)Na=!0;else if(br.isInstancedMesh&&fa.instancingColor===!1&&br.instanceColor!==null)Na=!0;else if(br.isInstancedMesh&&fa.instancingMorph===!0&&br.morphTexture===null)Na=!0;else if(br.isInstancedMesh&&fa.instancingMorph===!1&&br.morphTexture!==null)Na=!0;else if(fa.envMap!==xa)Na=!0;else if(Tr.fog===!0&&fa.fog!==Qr)Na=!0;else if(fa.numClippingPlanes!==void 0&&(fa.numClippingPlanes!==yr.numPlanes||fa.numIntersection!==yr.numIntersection))Na=!0;else if(fa.vertexAlphas!==Ea)Na=!0;else if(fa.vertexTangents!==La)Na=!0;else if(fa.morphTargets!==da)Na=!0;else if(fa.morphNormals!==Ca)Na=!0;else if(fa.morphColors!==Za)Na=!0;else if(fa.morphTargetsCount!==Mo)Na=!0;else if(fa.numLightProbeGrids!==Af(xr.state.lightProbeGridArray))Na=!0;else if(fa.outputColorSpace!==Jr||fa.toneMapping!==Wa)Li=!0}else Na=!0,fa.__version=Tr.version;let To=fa.currentProgram;if(Na===!0||Li===!0){if(To=Li===!0?Rd(Tr,Sr,br,Jr,Wa):fs(Tr,Sr,br),Ar&&Tr.isNodeMaterial)Ar.onUpdateProgram(Tr,To,fa)}let Ks=!1,Si=!1,yi=!1,Da=To.getUniforms(),co=fa.uniforms;if(ea.useProgram(To.program))Ks=!0,Si=!0,yi=!0;if(Tr.id!==Yr)Yr=Tr.id,Si=!0;if(Ks||Br!==rr){if(ea.buffers.depth.getReversed()&&rr.reversedDepth!==!0)rr._reversedDepth=!0,rr.updateProjectionMatrix();Da.setValue(vr,"projectionMatrix",rr.projectionMatrix),Da.setValue(vr,"viewMatrix",rr.matrixWorldInverse);let io=Da.map.cameraPosition;if(io!==void 0)io.setValue(vr,Ja.setFromMatrixPosition(rr.matrixWorld));if(uo.logarithmicDepthBuffer)Da.setValue(vr,"logDepthBufFC",2/(Math.log(rr.far+1)/Math.LN2));if(Tr.isMeshPhongMaterial||Tr.isMeshToonMaterial||Tr.isMeshLambertMaterial||Tr.isMeshBasicMaterial||Tr.isMeshStandardMaterial||Tr.isShaderMaterial)Da.setValue(vr,"isOrthographic",rr.isOrthographicCamera===!0);if(Br!==rr)Br=rr,Si=!0,yi=!0}if(fa.needsLights){if(Ao.state.sunShadowMap.length>0)Da.setValue(vr,"sunShadowMap",Ao.state.sunShadowMap,Ta);if(Ao.state.directionalShadowMap.length>0)Da.setValue(vr,"directionalShadowMap",Ao.state.directionalShadowMap,Ta);if(Ao.state.spotShadowMap.length>0)Da.setValue(vr,"spotShadowMap",Ao.state.spotShadowMap,Ta);if(Ao.state.pointShadowMap.length>0)Da.setValue(vr,"pointShadowMap",Ao.state.pointShadowMap,Ta)}if(br.isSkinnedMesh){Da.setOptional(vr,br,"bindMatrix"),Da.setOptional(vr,br,"bindMatrixInverse");let Ka=br.skeleton;if(Ka){if(Ka.boneTexture===null)Ka.computeBoneTexture();Da.setValue(vr,"boneTexture",Ka.boneTexture,Ta)}}if(br.isBatchedMesh){if(Da.setOptional(vr,br,"batchingTexture"),Da.setValue(vr,"batchingTexture",br._matricesTexture,Ta),Da.setOptional(vr,br,"batchingIdTexture"),Da.setValue(vr,"batchingIdTexture",br._indirectTexture,Ta),Da.setOptional(vr,br,"batchingColorTexture"),br._colorsTexture!==null)Da.setValue(vr,"batchingColorTexture",br._colorsTexture,Ta)}let Wo=wr.morphAttributes;if(Wo.position!==void 0||Wo.normal!==void 0||Wo.color!==void 0)ha.update(br,wr,To);if(Si||fa.receiveShadow!==br.receiveShadow)fa.receiveShadow=br.receiveShadow,Da.setValue(vr,"receiveShadow",br.receiveShadow);if((Tr.isMeshStandardMaterial||Tr.isMeshLambertMaterial||Tr.isMeshPhongMaterial)&&Tr.envMap===null&&Sr.environment!==null)co.envMapIntensity.value=Sr.environmentIntensity;if(co.dfgLUT!==void 0)co.dfgLUT.value=Ax();if(Si){if(Da.setValue(vr,"toneMappingExposure",Mr.toneMappingExposure),fa.needsLights)wd(co,yi);if(Qr&&Tr.fog===!0)Or.refreshFogUniforms(co,Qr);if(Or.refreshMaterialUniforms(co,Tr,Ma,Sa,xr.state.transmissionRenderTarget[rr.id]),fa.needsLights&&fa.numLightProbeGrids>0){let Ka=gr,io=0;for(let Qo of xr.state.lightProbeGridArray){if(Qo.texture===null)continue;Ka.textures[io]=Qo.texture,Ka.min[io]=Qo.boundingBox.min,Ka.max[io]=Qo.boundingBox.max,Ka.resolution[io]=Qo.resolution,Ka.intensity[io]=Qo.intensity,io++}for(let Qo in Ka)Ka[Qo].length=io;co.probesSH.value=Ka.textures,co.probesMin.value=Ka.min,co.probesMax.value=Ka.max,co.probesResolution.value=Ka.resolution,co.probesIntensity.value=Ka.intensity}Ss.upload(vr,Rf(fa),co,Ta)}if(Tr.isShaderMaterial&&Tr.uniformsNeedUpdate===!0)Ss.upload(vr,Rf(fa),co,Ta),Tr.uniformsNeedUpdate=!1;if(Tr.isSpriteMaterial)Da.setValue(vr,"center",br.center);if(Da.setValue(vr,"modelViewMatrix",br.modelViewMatrix),Da.setValue(vr,"normalMatrix",br.normalMatrix),Da.setValue(vr,"modelMatrix",br.matrixWorld),Tr.uniformsGroups!==void 0){let Ka=Tr.uniformsGroups;for(let io=0,Qo=Ka.length;io<Qo;io++){let Pf=Ka[io];ta.update(Pf,To),ta.bind(Pf,To)}}return To}function wd(rr,Sr){rr.ambientLightColor.needsUpdate=Sr,rr.sunLights.needsUpdate=Sr,rr.sunLightShadows.needsUpdate=Sr,rr.directionalLights.needsUpdate=Sr,rr.directionalLightShadows.needsUpdate=Sr,rr.pointLights.needsUpdate=Sr,rr.pointLightShadows.needsUpdate=Sr,rr.spotLights.needsUpdate=Sr,rr.spotLightShadows.needsUpdate=Sr,rr.rectAreaLights.needsUpdate=Sr,rr.hemisphereLights.needsUpdate=Sr}function Pd(rr){return rr.isMeshLambertMaterial||rr.isMeshToonMaterial||rr.isMeshPhongMaterial||rr.isMeshStandardMaterial||rr.isShadowMaterial||rr.isShaderMaterial&&rr.lights===!0}this.getActiveCubeFace=function(){return Fr},this.getActiveMipmapLevel=function(){return Vr},this.getRenderTarget=function(){return Cr},this.setRenderTargetTextures=function(rr,Sr,wr){let Tr=va.get(rr);if(Tr.__autoAllocateDepthBuffer=rr.resolveDepthBuffer===!1,Tr.__autoAllocateDepthBuffer===!1)Tr.__useRenderToTexture=!1;va.get(rr.texture).__webglTexture=Sr,va.get(rr.depthTexture).__webglTexture=Tr.__autoAllocateDepthBuffer?void 0:wr,Tr.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(rr,Sr){let wr=va.get(rr);wr.__webglFramebuffer=Sr,wr.__useDefaultFramebuffer=Sr===void 0},this.setRenderTarget=function(rr,Sr=0,wr=0){Cr=rr,Fr=Sr,Vr=wr;let Tr=null,br=!1,Qr=!1;if(rr){let Jr=va.get(rr);if(Jr.__useDefaultFramebuffer!==void 0){ea.bindFramebuffer(vr.FRAMEBUFFER,Jr.__webglFramebuffer),Wr.copy(rr.viewport),ga.copy(rr.scissor),ca=rr.scissorTest,ea.viewport(Wr),ea.scissor(ga),ea.setScissorTest(ca),Yr=-1;return}else if(Jr.__webglFramebuffer===void 0)Ta.setupRenderTarget(rr);else if(Jr.__hasExternalTextures)Ta.rebindTextures(rr,va.get(rr.texture).__webglTexture,va.get(rr.depthTexture).__webglTexture);else if(rr.depthBuffer){let Ea=rr.depthTexture;if(Jr.__boundDepthTexture!==Ea){if(Ea!==null&&va.has(Ea)&&(rr.width!==Ea.image.width||rr.height!==Ea.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ta.setupDepthRenderbuffer(rr)}}let oa=rr.texture;if(oa.isData3DTexture||oa.isDataArrayTexture||oa.isCompressedArrayTexture)Qr=!0;let xa=va.get(rr).__webglFramebuffer;if(rr.isWebGLCubeRenderTarget){if(Array.isArray(xa[Sr]))Tr=xa[Sr][wr];else Tr=xa[Sr];br=!0}else if(rr.samples>0&&Ta.useMultisampledRTT(rr)===!1)Tr=va.get(rr).__webglMultisampledFramebuffer;else if(Array.isArray(xa))Tr=xa[wr];else Tr=xa;Wr.copy(rr.viewport),ga.copy(rr.scissor),ca=rr.scissorTest}else Wr.copy(ya).multiplyScalar(Ma).round(),ga.copy(wa).multiplyScalar(Ma).round(),ca=qa;if(wr!==0)Tr=Pr;if(ea.bindFramebuffer(vr.FRAMEBUFFER,Tr))ea.drawBuffers(rr,Tr);if(ea.viewport(Wr),ea.scissor(ga),ea.setScissorTest(ca),br){let Jr=va.get(rr.texture);vr.framebufferTexture2D(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_CUBE_MAP_POSITIVE_X+Sr,Jr.__webglTexture,wr)}else if(Qr){let Jr=Sr;for(let oa=0;oa<rr.textures.length;oa++){let xa=va.get(rr.textures[oa]);vr.framebufferTextureLayer(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0+oa,xa.__webglTexture,wr,Jr)}}else if(rr!==null&&wr!==0){let Jr=va.get(rr.texture);vr.framebufferTexture2D(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,Jr.__webglTexture,wr)}Yr=-1};function wf(rr){let Sr=va.get(rr);if(Sr.__readFormat!==rr.format||Sr.__readType!==rr.type)Sr.__readFormat=rr.format,Sr.__readType=rr.type,Sr.__formatReadable=uo.textureFormatReadable(rr.format),Sr.__typeReadable=uo.textureTypeReadable(rr.type);return Sr}if(this.readRenderTargetPixels=function(rr,Sr,wr,Tr,br,Qr,la,Jr=0){if(!(rr&&rr.isWebGLRenderTarget)){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oa=va.get(rr).__webglFramebuffer;if(rr.isWebGLCubeRenderTarget&&la!==void 0)oa=oa[la];if(Array.isArray(oa))oa=oa[0];if(oa){let xa=ea.getBoundFramebuffer(vr.READ_FRAMEBUFFER);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,oa);try{let Ea=rr.textures[Jr],{format:La,type:da}=Ea;if(rr.textures.length>1)vr.readBuffer(vr.COLOR_ATTACHMENT0+Jr);let Ca=wf(Ea);if(Ca.__formatReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ca.__typeReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Sr>=0&&Sr<=rr.width-Tr&&(wr>=0&&wr<=rr.height-br))vr.readPixels(Sr,wr,Tr,br,Hr.convert(La),Hr.convert(da),Qr)}finally{ea.bindFramebuffer(vr.READ_FRAMEBUFFER,xa)}}},this.readRenderTargetPixelsAsync=async function(rr,Sr,wr,Tr,br,Qr,la,Jr=0){if(!(rr&&rr.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oa=va.get(rr).__webglFramebuffer;if(rr.isWebGLCubeRenderTarget&&la!==void 0)oa=oa[la];if(Array.isArray(oa))oa=oa[0];if(oa)if(Sr>=0&&Sr<=rr.width-Tr&&(wr>=0&&wr<=rr.height-br)){let xa=ea.getBoundFramebuffer(vr.READ_FRAMEBUFFER);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,oa);let Ea=rr.textures[Jr],{format:La,type:da}=Ea;if(rr.textures.length>1)vr.readBuffer(vr.COLOR_ATTACHMENT0+Jr);let Ca=wf(Ea);if(Ca.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ca.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Za=vr.createBuffer();vr.bindBuffer(vr.PIXEL_PACK_BUFFER,Za),vr.bufferData(vr.PIXEL_PACK_BUFFER,Qr.byteLength,vr.STREAM_READ),vr.readPixels(Sr,wr,Tr,br,Hr.convert(La),Hr.convert(da),0),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,null),ea.bindFramebuffer(vr.READ_FRAMEBUFFER,xa);let Wa=vr.fenceSync(vr.SYNC_GPU_COMMANDS_COMPLETE,0);return vr.flush(),await or(vr,Wa,4),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,Za),vr.getBufferSubData(vr.PIXEL_PACK_BUFFER,0,Qr),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,null),vr.deleteBuffer(Za),vr.deleteSync(Wa),Qr}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(rr,Sr=null,wr=0){let Tr=Math.pow(2,-wr),br=Math.floor(rr.image.width*Tr),Qr=Math.floor(rr.image.height*Tr),la=Sr!==null?Sr.x:0,Jr=Sr!==null?Sr.y:0;Ta.setTexture2D(rr,0),ea.activeTexture(vr.TEXTURE0),vr.copyTexSubImage2D(vr.TEXTURE_2D,wr,0,0,la,Jr,br,Qr),ea.unbindTexture()},this.copyTextureToTexture=function(rr,Sr,wr=null,Tr=null,br=0,Qr=0){let la,Jr,oa,xa,Ea,La,da,Ca,Za,Wa=rr.isCompressedTexture?rr.mipmaps[Qr]:rr.image;if(wr!==null)la=wr.max.x-wr.min.x,Jr=wr.max.y-wr.min.y,oa=wr.isBox3?wr.max.z-wr.min.z:1,xa=wr.min.x,Ea=wr.min.y,La=wr.isBox3?wr.min.z:0;else{let Da=Math.pow(2,-br);if(la=Math.floor(rr.width*Da),Jr=Math.floor(rr.height*Da),rr.isDataArrayTexture)oa=Wa.depth;else if(rr.isData3DTexture)oa=Math.floor(Wa.depth*Da);else oa=1;xa=0,Ea=0,La=0}if(Tr!==null)da=Tr.x,Ca=Tr.y,Za=Tr.z;else da=0,Ca=0,Za=0;let Ga=Hr.convert(Sr.format),Mo=Hr.convert(Sr.type),fa;if(Sr.isData3DTexture)Ta.setTexture3D(Sr,0),fa=vr.TEXTURE_3D;else if(Sr.isDataArrayTexture||Sr.isCompressedArrayTexture)Ta.setTexture2DArray(Sr,0),fa=vr.TEXTURE_2D_ARRAY;else Ta.setTexture2D(Sr,0),fa=vr.TEXTURE_2D;ea.activeTexture(vr.TEXTURE0),ea.pixelStorei(vr.UNPACK_FLIP_Y_WEBGL,Sr.flipY),ea.pixelStorei(vr.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Sr.premultiplyAlpha),ea.pixelStorei(vr.UNPACK_ALIGNMENT,Sr.unpackAlignment);let Ao=ea.getParameter(vr.UNPACK_ROW_LENGTH),Na=ea.getParameter(vr.UNPACK_IMAGE_HEIGHT),Li=ea.getParameter(vr.UNPACK_SKIP_PIXELS),To=ea.getParameter(vr.UNPACK_SKIP_ROWS),Ks=ea.getParameter(vr.UNPACK_SKIP_IMAGES);ea.pixelStorei(vr.UNPACK_ROW_LENGTH,Wa.width),ea.pixelStorei(vr.UNPACK_IMAGE_HEIGHT,Wa.height),ea.pixelStorei(vr.UNPACK_SKIP_PIXELS,xa),ea.pixelStorei(vr.UNPACK_SKIP_ROWS,Ea),ea.pixelStorei(vr.UNPACK_SKIP_IMAGES,La);let Si=rr.isDataArrayTexture||rr.isData3DTexture,yi=Sr.isDataArrayTexture||Sr.isData3DTexture;if(rr.isDepthTexture){let Da=va.get(rr),co=va.get(Sr),Wo=va.get(Da.__renderTarget),Ka=va.get(co.__renderTarget);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,Wo.__webglFramebuffer),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let io=0;io<oa;io++){if(Si)vr.framebufferTextureLayer(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,va.get(rr).__webglTexture,br,La+io),vr.framebufferTextureLayer(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,va.get(Sr).__webglTexture,Qr,Za+io);vr.blitFramebuffer(xa,Ea,xa+la,Ea+Jr,da,Ca,da+la,Ca+Jr,vr.DEPTH_BUFFER_BIT,vr.NEAREST)}ea.bindFramebuffer(vr.READ_FRAMEBUFFER,null),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,null)}else if(br!==0||rr.isRenderTargetTexture||va.has(rr)){let Da=va.get(rr),co=va.get(Sr);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,Rr),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,Lr);for(let Wo=0;Wo<oa;Wo++){if(Si)vr.framebufferTextureLayer(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,Da.__webglTexture,br,La+Wo);else vr.framebufferTexture2D(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,Da.__webglTexture,br);if(yi)vr.framebufferTextureLayer(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,co.__webglTexture,Qr,Za+Wo);else vr.framebufferTexture2D(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,co.__webglTexture,Qr);if(br!==0)vr.blitFramebuffer(xa,Ea,xa+la,Ea+Jr,da,Ca,da+la,Ca+Jr,vr.COLOR_BUFFER_BIT,vr.NEAREST);else if(yi)vr.copyTexSubImage3D(fa,Qr,da,Ca,Za+Wo,xa,Ea,la,Jr);else vr.copyTexSubImage2D(fa,Qr,da,Ca,xa,Ea,la,Jr)}ea.bindFramebuffer(vr.READ_FRAMEBUFFER,null),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,null)}else if(yi)if(rr.isDataTexture||rr.isData3DTexture)vr.texSubImage3D(fa,Qr,da,Ca,Za,la,Jr,oa,Ga,Mo,Wa.data);else if(Sr.isCompressedArrayTexture)vr.compressedTexSubImage3D(fa,Qr,da,Ca,Za,Wa.width,Wa.height,oa,Ga,Wa.data);else vr.texSubImage3D(fa,Qr,da,Ca,Za,la,Jr,oa,Ga,Mo,Wa);else if(rr.isDataTexture)vr.texSubImage2D(vr.TEXTURE_2D,Qr,da,Ca,la,Jr,Ga,Mo,Wa.data);else if(rr.isCompressedTexture)vr.compressedTexSubImage2D(vr.TEXTURE_2D,Qr,da,Ca,Wa.width,Wa.height,Ga,Wa.data);else vr.texSubImage2D(vr.TEXTURE_2D,Qr,da,Ca,la,Jr,Ga,Mo,Wa);if(ea.pixelStorei(vr.UNPACK_ROW_LENGTH,Ao),ea.pixelStorei(vr.UNPACK_IMAGE_HEIGHT,Na),ea.pixelStorei(vr.UNPACK_SKIP_PIXELS,Li),ea.pixelStorei(vr.UNPACK_SKIP_ROWS,To),ea.pixelStorei(vr.UNPACK_SKIP_IMAGES,Ks),Qr===0&&Sr.generateMipmaps===!0&&Sr.mipmapsAutoUpdate===!0)vr.generateMipmap(fa);ea.unbindTexture()},this.initRenderTarget=function(rr){if(va.get(rr).__webglFramebuffer===void 0)Ta.setupRenderTarget(rr)},this.initTexture=function(rr){if(rr.isCubeTexture)Ta.setTextureCube(rr,0);else if(rr.isData3DTexture)Ta.setTexture3D(rr,0);else if(rr.isDataArrayTexture||rr.isCompressedArrayTexture)Ta.setTexture2DArray(rr,0);else Ta.setTexture2D(rr,0);ea.unbindTexture()},this.resetState=function(){Fr=0,Vr=0,Cr=null,ea.reset(),Xr.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Be}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(O){this._outputColorSpace=O;let Te=this.getContext();Te.drawingBufferColorSpace=a._getDrawingBufferColorSpace(O),Te.unpackColorSpace=a._getUnpackColorSpace()}}var vs=376,Xo=()=>{vs=vs+1831565813|0;let O=Math.imul(vs^vs>>>15,1|vs);return O=O+Math.imul(O^O>>>7,61|O)^O,((O^O>>>14)>>>0)/4294967296},qo=(O)=>O[Math.floor(Xo()*O.length)],si=(O)=>(O+1)*2654435761>>>0,za=Wn.clamp,li=(O)=>Math.atan2(Math.sin(O),Math.cos(O)),Bo=_a.box,bu=Math.max(...Bo.map(Math.abs)),qi=(O,Te,se=0)=>O>=Bo[0]-se&&O<=Bo[2]+se&&Te>=Bo[1]-se&&Te<=Bo[3]+se,Di=Math.min(innerWidth,innerHeight)<700;function Au(O,Te,se){let ze=!1;for(let Lt=0,Oe=se.length-1;Lt<se.length;Oe=Lt++){let At=se[Lt],Qt=se[Oe];if(At[1]>Te!==Qt[1]>Te&&O<(Qt[0]-At[0])*(Te-At[1])/(Qt[1]-At[1])+At[0])ze=!ze}return ze}var fi=/^(motorway|trunk|primary|secondary|tertiary)/,ui=3.1;for(let O of _a.roads){let Te=O.k.replace("_link",""),se=/_link$/.test(O.k);if(O.d){let ze={primary:O.one?3:4,secondary:O.one?2:2,trunk:2,motorway:2},Lt=se?1:ze[Te]||(O.one?1:2),Oe=O.lanes||Lt;O.L=Math.max(1,O.one?Oe:Math.floor(Oe/2)),O.w=Math.max((O.one?O.L:O.L*2)*ui,fi.test(Te)?7:5)}else O.w=O.k==="pedestrian"?5:O.k==="service"?4:2.4;if(O.b){O.len=0;for(let ze=0;ze<O.p.length-1;ze++)O.len+=Math.hypot(O.p[ze+1][0]-O.p[ze][0],O.p[ze+1][1]-O.p[ze][1]);O.H=Math.min(1.7,O.len*0.07)}}var ti=_a.roads.filter((O)=>O.d),bs=_a.roads.filter((O)=>!O.d),Xl=bs.filter((O)=>O.k==="service");var Ru={type:"change"},Kl={type:"start"},wu={type:"end"},al=new Xn,Cu=new U,Rx=Math.cos(70*Wn.DEG2RAD),fo=new e,wo=2*Math.PI,Ia={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ql=0.000001;class Yl extends Ms{constructor(O,Te=null){super(O,Te);if(this.state=Ia.NONE,this.target=new e,this.cursor=new e,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:re.ROTATE,MIDDLE:re.DOLLY,RIGHT:re.PAN},this.touches={ONE:We.ROTATE,TWO:We.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new e,this._lastQuaternion=new H,this._lastTargetPosition=new e,this._quat=new H().setFromUnitVectors(O.up,new e(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ln,this._sphericalDelta=new ln,this._scale=1,this._panOffset=new e,this._rotateStart=new n,this._rotateEnd=new n,this._rotateDelta=new n,this._panStart=new n,this._panEnd=new n,this._panDelta=new n,this._dollyStart=new n,this._dollyEnd=new n,this._dollyDelta=new n,this._dollyDirection=new e,this._mouse=new n,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wx.bind(this),this._onPointerDown=Cx.bind(this),this._onPointerUp=Px.bind(this),this._onContextMenu=Fx.bind(this),this._onMouseWheel=Dx.bind(this),this._onKeyDown=Ux.bind(this),this._onTouchStart=Nx.bind(this),this._onTouchMove=Ix.bind(this),this._onMouseDown=Lx.bind(this),this._onMouseMove=yx.bind(this),this._interceptControlDown=Ox.bind(this),this._interceptControlUp=Bx.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(O){if(this._cursorStyle=O,O==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(O){super.connect(O),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Ia.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(O){O.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=O}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Ru),this.update(),this.state=Ia.NONE}pan(O,Te){this._pan(O,Te),this.update()}dollyIn(O){this._dollyIn(O),this.update()}dollyOut(O){this._dollyOut(O),this.update()}rotateLeft(O){this._rotateLeft(O),this.update()}rotateUp(O){this._rotateUp(O),this.update()}update(O=null){let Te=this.object.position;if(fo.copy(Te).sub(this.target),fo.applyQuaternion(this._quat),this._spherical.setFromVector3(fo),this.autoRotate&&this.state===Ia.NONE)this._rotateLeft(this._getAutoRotationAngle(O));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let se=this.minAzimuthAngle,ze=this.maxAzimuthAngle;if(isFinite(se)&&isFinite(ze)){if(se<-Math.PI)se+=wo;else if(se>Math.PI)se-=wo;if(ze<-Math.PI)ze+=wo;else if(ze>Math.PI)ze-=wo;if(se<=ze)this._spherical.theta=Math.max(se,Math.min(ze,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(se+ze)/2?Math.max(se,this._spherical.theta):Math.min(ze,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Lt=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Oe=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Lt=Oe!=this._spherical.radius}if(fo.setFromSpherical(this._spherical),fo.applyQuaternion(this._quatInverse),Te.copy(this.target).add(fo),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Oe=null;if(this.object.isPerspectiveCamera){let At=fo.length();Oe=this._clampDistance(At*this._scale);let Qt=At-Oe;this.object.position.addScaledVector(this._dollyDirection,Qt),this.object.updateMatrixWorld(),Lt=!!Qt}else if(this.object.isOrthographicCamera){let At=new e(this._mouse.x,this._mouse.y,0);At.unproject(this.object);let Qt=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Lt=Qt!==this.object.zoom;let er=new e(this._mouse.x,this._mouse.y,0);er.unproject(this.object),this.object.position.sub(er).add(At),this.object.updateMatrixWorld(),Oe=fo.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Oe!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Oe).add(this.object.position);else if(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<Rx)this.object.lookAt(this.target);else Cu.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(Cu,this.target)}else if(this.object.isOrthographicCamera){let Oe=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Oe!==this.object.zoom)this.object.updateProjectionMatrix(),Lt=!0}if(this._scale=1,this._performCursorZoom=!1,Lt||this._lastPosition.distanceToSquared(this.object.position)>ql||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ql||this._lastTargetPosition.distanceToSquared(this.target)>ql)return this.dispatchEvent(Ru),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(O){if(O!==null)return wo/60*this.autoRotateSpeed*O;else return wo/60/60*this.autoRotateSpeed}_getZoomScale(O){let Te=Math.abs(O*0.01);return Math.pow(0.95,this.zoomSpeed*Te)}_rotateLeft(O){this._sphericalDelta.theta-=O}_rotateUp(O){this._sphericalDelta.phi-=O}_panLeft(O,Te){fo.setFromMatrixColumn(Te,0),fo.multiplyScalar(-O),this._panOffset.add(fo)}_panUp(O,Te){if(this.screenSpacePanning===!0)fo.setFromMatrixColumn(Te,1);else fo.setFromMatrixColumn(Te,0),fo.crossVectors(this.object.up,fo);fo.multiplyScalar(O),this._panOffset.add(fo)}_pan(O,Te){let se=this.domElement;if(this.object.isPerspectiveCamera){let ze=this.object.position;fo.copy(ze).sub(this.target);let Lt=fo.length();Lt*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*O*Lt/se.clientHeight,this.object.matrix),this._panUp(2*Te*Lt/se.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(O*(this.object.right-this.object.left)/this.object.zoom/se.clientWidth,this.object.matrix),this._panUp(Te*(this.object.top-this.object.bottom)/this.object.zoom/se.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(O){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=O;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(O){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=O;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(O,Te){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let se=this.domElement.getBoundingClientRect(),ze=O-se.left,Lt=Te-se.top,{width:Oe,height:At}=se;this._mouse.x=ze/Oe*2-1,this._mouse.y=-(Lt/At)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(O){return Math.max(this.minDistance,Math.min(this.maxDistance,O))}_handleMouseDownRotate(O){this._rotateStart.set(O.clientX,O.clientY)}_handleMouseDownDolly(O){this._updateZoomParameters(O.clientX,O.clientY),this._dollyStart.set(O.clientX,O.clientY)}_handleMouseDownPan(O){this._panStart.set(O.clientX,O.clientY)}_handleMouseMoveRotate(O){this._rotateEnd.set(O.clientX,O.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(wo*this._rotateDelta.x/Te.clientHeight),this._rotateUp(wo*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(O){if(this._dollyEnd.set(O.clientX,O.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(O){this._panEnd.set(O.clientX,O.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(O){if(this._updateZoomParameters(O.clientX,O.clientY),O.deltaY<0)this._dollyIn(this._getZoomScale(O.deltaY));else if(O.deltaY>0)this._dollyOut(this._getZoomScale(O.deltaY));this.update()}_handleKeyDown(O){let Te=!1;switch(O.code){case this.keys.UP:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate)this._rotateUp(wo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Te=!0;break;case this.keys.BOTTOM:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate)this._rotateUp(-wo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Te=!0;break;case this.keys.LEFT:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate)this._rotateLeft(wo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Te=!0;break;case this.keys.RIGHT:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate)this._rotateLeft(-wo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Te=!0;break}if(Te)O.preventDefault(),this.update()}_handleTouchStartRotate(O){if(this._pointers.length===1)this._rotateStart.set(O.pageX,O.pageY);else{let Te=this._getSecondPointerPosition(O),se=0.5*(O.pageX+Te.x),ze=0.5*(O.pageY+Te.y);this._rotateStart.set(se,ze)}}_handleTouchStartPan(O){if(this._pointers.length===1)this._panStart.set(O.pageX,O.pageY);else{let Te=this._getSecondPointerPosition(O),se=0.5*(O.pageX+Te.x),ze=0.5*(O.pageY+Te.y);this._panStart.set(se,ze)}}_handleTouchStartDolly(O){let Te=this._getSecondPointerPosition(O),se=O.pageX-Te.x,ze=O.pageY-Te.y,Lt=Math.sqrt(se*se+ze*ze);this._dollyStart.set(0,Lt)}_handleTouchStartDollyPan(O){if(this.enableZoom)this._handleTouchStartDolly(O);if(this.enablePan)this._handleTouchStartPan(O)}_handleTouchStartDollyRotate(O){if(this.enableZoom)this._handleTouchStartDolly(O);if(this.enableRotate)this._handleTouchStartRotate(O)}_handleTouchMoveRotate(O){if(this._pointers.length==1)this._rotateEnd.set(O.pageX,O.pageY);else{let se=this._getSecondPointerPosition(O),ze=0.5*(O.pageX+se.x),Lt=0.5*(O.pageY+se.y);this._rotateEnd.set(ze,Lt)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(wo*this._rotateDelta.x/Te.clientHeight),this._rotateUp(wo*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(O){if(this._pointers.length===1)this._panEnd.set(O.pageX,O.pageY);else{let Te=this._getSecondPointerPosition(O),se=0.5*(O.pageX+Te.x),ze=0.5*(O.pageY+Te.y);this._panEnd.set(se,ze)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(O){let Te=this._getSecondPointerPosition(O),se=O.pageX-Te.x,ze=O.pageY-Te.y,Lt=Math.sqrt(se*se+ze*ze);this._dollyEnd.set(0,Lt),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Oe=(O.pageX+Te.x)*0.5,At=(O.pageY+Te.y)*0.5;this._updateZoomParameters(Oe,At)}_handleTouchMoveDollyPan(O){if(this.enableZoom)this._handleTouchMoveDolly(O);if(this.enablePan)this._handleTouchMovePan(O)}_handleTouchMoveDollyRotate(O){if(this.enableZoom)this._handleTouchMoveDolly(O);if(this.enableRotate)this._handleTouchMoveRotate(O)}_addPointer(O){this._pointers.push(O.pointerId)}_removePointer(O){delete this._pointerPositions[O.pointerId];for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==O.pointerId){this._pointers.splice(Te,1);return}}_isTrackingPointer(O){for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==O.pointerId)return!0;return!1}_trackPointer(O){let Te=this._pointerPositions[O.pointerId];if(Te===void 0)Te=new n,this._pointerPositions[O.pointerId]=Te;Te.set(O.pageX,O.pageY)}_getSecondPointerPosition(O){let Te=O.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Te]}_customWheelEvent(O){let Te=O.deltaMode,se={clientX:O.clientX,clientY:O.clientY,deltaY:O.deltaY};switch(Te){case 1:se.deltaY*=16;break;case 2:se.deltaY*=100;break}if(O.ctrlKey&&!this._controlActive)se.deltaY*=10;return se}}function Cx(O){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(O.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(O))return;if(this._addPointer(O),O.pointerType==="touch")this._onTouchStart(O);else this._onMouseDown(O);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function wx(O){if(this.enabled===!1)return;if(O.pointerType==="touch")this._onTouchMove(O);else this._onMouseMove(O)}function Px(O){switch(this._removePointer(O),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(O.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wu),this.state=Ia.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Te=this._pointers[0],se=this._pointerPositions[Te];this._onTouchStart({pointerId:Te,pageX:se.x,pageY:se.y});break}}function Lx(O){let Te;switch(O.button){case 0:Te=this.mouseButtons.LEFT;break;case 1:Te=this.mouseButtons.MIDDLE;break;case 2:Te=this.mouseButtons.RIGHT;break;default:Te=-1}switch(Te){case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(O),this.state=Ia.DOLLY;break;case re.ROTATE:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(O),this.state=Ia.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(O),this.state=Ia.ROTATE}break;case re.PAN:if(O.ctrlKey||O.metaKey||O.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(O),this.state=Ia.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(O),this.state=Ia.PAN}break;default:this.state=Ia.NONE}if(this.state!==Ia.NONE)this.dispatchEvent(Kl)}function yx(O){switch(this.state){case Ia.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(O);break;case Ia.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(O);break;case Ia.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(O);break}}function Dx(O){if(this.enabled===!1||this.enableZoom===!1||this.state!==Ia.NONE)return;O.preventDefault(),this.dispatchEvent(Kl),this._handleMouseWheel(this._customWheelEvent(O)),this.dispatchEvent(wu)}function Ux(O){if(this.enabled===!1)return;this._handleKeyDown(O)}function Nx(O){switch(this._trackPointer(O),this._pointers.length){case 1:switch(this.touches.ONE){case We.ROTATE:if(this.enableRotate===!1){this.state=Ia.NONE;break}this._handleTouchStartRotate(O),this.state=Ia.TOUCH_ROTATE;break;case We.PAN:if(this.enablePan===!1){this.state=Ia.NONE;break}this._handleTouchStartPan(O),this.state=Ia.TOUCH_PAN;break;default:this.state=Ia.NONE}break;case 2:switch(this.touches.TWO){case We.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(O),this.state=Ia.TOUCH_DOLLY_PAN;break;case We.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(O),this.state=Ia.TOUCH_DOLLY_ROTATE;break;default:this.state=Ia.NONE}break;default:this.state=Ia.NONE}if(this.state!==Ia.NONE)this.dispatchEvent(Kl)}function Ix(O){switch(this._trackPointer(O),this.state){case Ia.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(O),this.update();break;case Ia.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(O),this.update();break;case Ia.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(O),this.update();break;case Ia.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(O),this.update();break;default:this.state=Ia.NONE}}function Fx(O){if(this.enabled===!1)return;O.preventDefault()}function Ox(O){if(O.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Bx(O){if(O.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Zl extends V{constructor(O=document.createElement("div")){super();this.isCSS2DObject=!0,this.element=O,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new n(0.5,0.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(Te){if(Te.element&&Te.element instanceof Te.element.ownerDocument.defaultView.Element&&Te.element.parentNode!==null)Te.element.remove()})})}copy(O,Te){return super.copy(O,Te),this.element=O.element.cloneNode(!0),this.center=O.center,this.rotation2D=O.rotation2D,this}}var Ki=new e,Pu=new l,Lu=new l,yu=new e,Du=new e;class jl{constructor(O={}){let Te=this,se,ze,Lt,Oe,At={objects:new WeakMap},Qt=O.element!==void 0?O.element:document.createElement("div");Qt.style.overflow="hidden",this.domElement=Qt,this.sortObjects=!0,this.getSize=function(){return{width:se,height:ze}},this.render=function(Qn,sr){if(Qn.matrixWorldAutoUpdate===!0)Qn.updateMatrixWorld();if(sr.parent===null&&sr.matrixWorldAutoUpdate===!0)sr.updateMatrixWorld();if(Pu.copy(sr.matrixWorldInverse),Lu.multiplyMatrices(sr.projectionMatrix,Pu),ar(Qn,Qn,sr),this.sortObjects)$n(Qn)},this.setSize=function(Qn,sr){se=Qn,ze=sr,Lt=se/2,Oe=ze/2,Qt.style.width=Qn+"px",Qt.style.height=sr+"px"};function er(Qn){if(Qn.isCSS2DObject)Qn.element.style.display="none";for(let sr=0,cr=Qn.children.length;sr<cr;sr++)er(Qn.children[sr])}function ar(Qn,sr,cr){if(Qn.visible===!1){er(Qn);return}if(Qn.isCSS2DObject){Ki.setFromMatrixPosition(Qn.matrixWorld),Ki.applyMatrix4(Lu);let tr=Ki.z>=-1&&Ki.z<=1&&Qn.layers.test(cr.layers)===!0,Kn=Qn.element;if(Kn.style.display=tr===!0?"":"none",tr===!0){Qn.onBeforeRender(Te,sr,cr);let gr=100*Qn.center.x,pr=100*Qn.center.y;Kn.style.transformOrigin=`${gr}% ${pr}%`;let xr=-Qn.rotation2D,_r=Ki.x*Lt+Lt,zn=-Ki.y*Oe+Oe;if(Kn.style.transform=`translate(${-gr}%, ${-pr}%) translate(${_r}px, ${zn}px) rotate(${xr}rad)`,Kn.parentNode!==Qt)Qt.appendChild(Kn);Qn.onAfterRender(Te,sr,cr)}let fr={distanceToCameraSquared:ir(cr,Qn)};At.objects.set(Qn,fr)}for(let tr=0,Kn=Qn.children.length;tr<Kn;tr++)ar(Qn.children[tr],sr,cr)}function ir(Qn,sr){return yu.setFromMatrixPosition(Qn.matrixWorld),Du.setFromMatrixPosition(sr.matrixWorld),yu.distanceToSquared(Du)}function ur(Qn){let sr=[];return Qn.traverseVisible(function(cr){if(cr.isCSS2DObject)sr.push(cr)}),sr}function $n(Qn){let sr=ur(Qn).sort(function(tr,Kn){if(tr.renderOrder!==Kn.renderOrder)return Kn.renderOrder-tr.renderOrder;let fr=At.objects.get(tr).distanceToCameraSquared,gr=At.objects.get(Kn).distanceToCameraSquared;return fr-gr}),cr=sr.length;for(let tr=0,Kn=sr.length;tr<Kn;tr++)sr[tr].element.style.zIndex=cr-tr}}}var Uu=(O,Te,se)=>Promise.race([O,new Promise((ze,Lt)=>setTimeout(()=>Lt(Error(`${se} did not answer in ${Te/1000} s`)),Te))]);async function Nu(O,Te,se){let ze="";if(Te!=="webgl")try{let Oe=navigator.gpu;if(!Oe)throw Error(Te==="webgpu"?"this browser has no WebGPU":"");if(!await Uu(Oe.requestAdapter(),8000,"WebGPU adapter"))throw Error("WebGPU gave no adapter");let{startWebGPU:At}=await (yf("3f9snddc"),import("./webgpu-3f9snddc.js")),Qt=await At(O,se,(er)=>Uu(er,8000,"WebGPU device"));return{renderer:Qt.renderer,draw:Qt.draw,canvas:O,kind:"webgpu",why:""}}catch(Oe){ze=String(Oe?.message??Oe);let At=O.cloneNode(!1);O.replaceWith(At),O=At}let Lt=new Wl({canvas:O,antialias:!0});return{renderer:Lt,draw:(Oe,At)=>Lt.render(Oe,At),canvas:O,kind:"webgl",why:ze}}var As=Ha("#stage"),ni=await Nu(Ha("#c"),new URLSearchParams(location.search).get("gpu"),(O)=>Vi.push(O)),{renderer:Yi,canvas:ri}=ni,Iu=3200000,Fu=15.466666666666669;Yi.shadowMap.enabled=!0;Yi.shadowMap.type=qe;var vi=new jl;vi.domElement.className="labels";As.appendChild(vi.domElement);var Pa=new Rt,Ou=14937842;Pa.fog=new ls(Ou,150,1500);var ja=new D(55,1,0.2,9000),eo=ja.clone(),Oa=new Yl(ja,ri);Oa.enableDamping=!0;Oa.enablePan=!1;Oa.mouseButtons={LEFT:re.ROTATE,MIDDLE:re.DOLLY,RIGHT:re.ROTATE};Pa.add(new It(16777215,12174004,1.15));var yo=new Ut(16773590,2.1),Bu=new e(-0.55,1,0.4).normalize();yo.castShadow=!0;yo.shadow.mapSize.set(Di?1024:2048,Di?1024:2048);yo.shadow.bias=-0.0004;yo.shadow.normalBias=0.25;yo.shadow.camera.near=10;yo.shadow.camera.far=1400;Pa.add(yo,yo.target);var Hu=(()=>{let O=new ee(4200,24,14),Te=O.attributes.position,se=[],ze=new r(7846126),Lt=new r(Ou),Oe=new r;for(let Qt=0;Qt<Te.count;Qt++)Oe.copy(Lt).lerp(ze,Math.pow(za(Te.getY(Qt)/4200,0,1),0.6)),se.push(Oe.r,Oe.g,Oe.b);O.setAttribute("color",new c(se,3));let At=new d(O,new A({vertexColors:!0,side:p,fog:!1,depthWrite:!1,depthTest:!1}));return At.renderOrder=-50,At.frustumCulled=!1,Pa.add(At),At})(),Ui=new d(new he(1,1).rotateX(-Math.PI/2),new rn({opacity:0.24,depthWrite:!1}));Ui.position.y=0.03;Ui.receiveShadow=!0;Ui.renderOrder=2;Pa.add(Ui);var Do=new l,di=new H,Ho=new e(0,1,0),_o=new e,ci=new e,to=new e,Ni=new e;var ku=new Map,po=[],zu=[],Yo=[],Gu=(O)=>{let Te=O[0]+","+O[1],se=ku.get(Te);if(!se)se={id:po.length,x:O[0],z:O[1],walk:[],car:[]},ku.set(Te,se),po.push(se);return se},Hx=(O)=>/_link$/.test(O)?8:/^(motorway|trunk|primary|secondary)/.test(O)?12:/^tertiary/.test(O)?10:6.5;for(let O of _a.roads){let Te=0;for(let se=0;se<O.p.length-1;se++){let ze=Gu(O.p[se]),Lt=Gu(O.p[se+1]);if(ze===Lt)continue;let Oe=Math.hypot(Lt.x-ze.x,Lt.z-ze.z),At=Hx(O.k),Qt=Te;Te+=Oe;let er=(ur,$n,Qn,sr)=>{let cr={id:Yo.length,a:ur,b:$n,len:Oe,road:O,ux:($n.x-ur.x)/Oe,uz:($n.z-ur.z)/Oe,v:At,sa:Qn,sb:sr};return Yo.push(cr),cr},ar=er(ze,Lt,Qt,Te),ir=er(Lt,ze,Te,Qt);if(zu.push(ar),O.f!==0)ze.walk.push(ar),Lt.walk.push(ir);if(O.c){if(ze.car.push(ar),(Lt.inc||(Lt.inc=[])).push(ar),!O.one)Lt.car.push(ir),(ze.inc||(ze.inc=[])).push(ir);(ze.nb||(ze.nb=new Set)).add(Lt),(Lt.nb||(Lt.nb=new Set)).add(ze)}}}var kx=40,Ko=(O)=>Math.floor((O+bu+200)/kx),Vu=new Map,$l=(O,Te,se,ze,Lt,Oe)=>{for(let At=Ko(Math.min(Te,ze));At<=Ko(Math.max(Te,ze));At++)for(let Qt=Ko(Math.min(se,Lt));Qt<=Ko(Math.max(se,Lt));Qt++){let er=At*1000+Qt,ar=O.get(er);if(!ar)O.set(er,ar=[]);ar.push(Oe)}};for(let O of zu)$l(Vu,O.a.x,O.a.z,O.b.x,O.b.z,O);var ai={seg:null,d:0,x:0,z:0};function Xa(O,Te,se,ze,Lt){let Oe=1/0;ai.seg=null;for(let At=Ko(O-se);At<=Ko(O+se);At++)for(let Qt=Ko(Te-se);Qt<=Ko(Te+se);Qt++){let er=Vu.get(At*1000+Qt);if(!er)continue;for(let ar of er){if(ze&&!ze(ar))continue;let ir=za(((O-ar.a.x)*ar.ux+(Te-ar.a.z)*ar.uz)/ar.len,0,1),ur=ar.a.x+(ar.b.x-ar.a.x)*ir,$n=ar.a.z+(ar.b.z-ar.a.z)*ir,Qn=Math.hypot(O-ur,Te-$n),sr=Lt?Lt(ar,Qn):Qn;if(sr<Oe&&Qn<=se)Oe=sr,ai.seg=ar,ai.d=Qn,ai.x=ur,ai.z=$n}}return ai.seg?ai:null}var ol=(O,Te)=>O.road.H?O.road.H*Math.sin(Math.PI*za(O.sa+(O.sb-O.sa)*Te,0,O.road.len)/O.road.len):0,Gx=(O)=>O.road.b;function il(O,Te){let se=Xa(O,Te,14,Gx,(Lt,Oe)=>Oe-Lt.road.w/2);if(!se||se.d>se.seg.road.w/2+(se.seg.road.d?2.6:0.4))return 0;let ze=se.seg;return ol(ze,za(((O-ze.a.x)*ze.ux+(Te-ze.a.z)*ze.uz)/ze.len,0,1))}{let O=po.reduce((se,ze)=>ze.walk.length&&Math.hypot(ze.x,ze.z)<Math.hypot(se.x,se.z)?ze:se,{x:1e9,z:1e9}),Te=[O];O.main=!0;while(Te.length){let se=Te.pop();for(let ze of se.walk)if(!ze.b.main)ze.b.main=!0,Te.push(ze.b)}}var sl=po.filter((O)=>O.main),pi=po.filter((O)=>O.car.length),mo=(O)=>O.road.f!==0&&O.a.main;function Uo(O,Te){let se=Xa(O,Te,80,mo);if(se)return Math.hypot(se.seg.a.x-O,se.seg.a.z-Te)<Math.hypot(se.seg.b.x-O,se.seg.b.z-Te)?se.seg.a:se.seg.b;return sl.reduce((ze,Lt)=>Math.hypot(Lt.x-O,Lt.z-Te)<Math.hypot(ze.x-O,ze.z-Te)?Lt:ze)}var Rs=11,Ql=4,Cs=[];{let O=po.filter((At)=>At.nb&&At.nb.size>2&&At.inc),Te=new Map(O.map((At)=>[At,At])),se=(At)=>{while(Te.get(At)!==At)At=Te.get(At);return At};for(let At of O)for(let Qt of At.car)if(Qt.len<34&&Te.has(Qt.b))Te.set(se(At),se(Qt.b));let ze=_a.street.signal,Lt=ze.map((At)=>{let Qt=null,er=32;for(let ar of O){let ir=Math.hypot(At[0]-ar.x,At[1]-ar.z);if(ir<er)er=ir,Qt=ar}return Qt});for(let At=0;At<ze.length;At++)for(let Qt=At+1;Qt<ze.length;Qt++)if(Lt[At]&&Lt[Qt]&&Math.hypot(ze[At][0]-ze[Qt][0],ze[At][1]-ze[Qt][1])<50)Te.set(se(Lt[At]),se(Lt[Qt]));let Oe=new Map;for(let At of O){let Qt=se(At);if(!Oe.has(Qt))Oe.set(Qt,{nodes:[],ph:[],ref:null,off:Oe.size*7.3%40,sig:!1,own:null,ownAt:0});At.box=Oe.get(Qt),At.box.nodes.push(At)}ze.forEach((At,Qt)=>{if(Cs[Qt]=Lt[Qt]?Lt[Qt].box:null,Lt[Qt])Lt[Qt].box.sig=!0});for(let At of Oe.values())for(let Qt of At.nodes)for(let er of Qt.inc){if(er.a.box===At)continue;if(At.ref===null)At.ref=Math.atan2(er.ux,er.uz);if(er.ph=(Math.round(li(Math.atan2(er.ux,er.uz)-At.ref)/(Math.PI/2))%4+4)%4,!At.ph.includes(er.ph))At.ph.push(er.ph)}}function Zi(O,Te,se){if(O.ph.length<2)return"g";let ze=(se/1000+O.off)%((Rs+Ql)*O.ph.length),Lt=Math.floor(ze/(Rs+Ql)),Oe=ze%(Rs+Ql);return O.ph[Lt]!==Te||Oe>=Rs?"r":Oe>=Rs-2.5?"y":"g"}function Jl(O,Te,se){let ze=po.length,Lt=new Float64Array(ze).fill(1/0),Oe=Array(ze).fill(null),At=[[0,O.id]],Qt=se==="car"?"car":"walk";Lt[O.id]=0;let er=(ur)=>{let $n=At.push(ur)-1;while($n>0){let Qn=$n-1>>1;if(At[Qn][0]<=At[$n][0])break;[At[Qn],At[$n]]=[At[$n],At[Qn]],$n=Qn}},ar=()=>{let ur=At[0],$n=At.pop();if(At.length){At[0]=$n;let Qn=0;for(;;){let sr=Qn,cr=2*Qn+1,tr=cr+1;if(cr<At.length&&At[cr][0]<At[sr][0])sr=cr;if(tr<At.length&&At[tr][0]<At[sr][0])sr=tr;if(sr===Qn)break;[At[sr],At[Qn]]=[At[Qn],At[sr]],Qn=sr}}return ur};while(At.length){let[ur,$n]=ar();if(ur>Lt[$n])continue;if($n===Te.id)break;for(let Qn of po[$n][Qt]){let sr=ur+(se==="car"?Qn.len/Qn.v:Qn.len*(Qn.road.k==="steps"?se==="bike"?30:1.5:1));if(sr<Lt[Qn.b.id])Lt[Qn.b.id]=sr,Oe[Qn.b.id]=Qn,er([sr,Qn.b.id])}}if(!Oe[Te.id])return null;let ir=[];for(let ur=Oe[Te.id];ur;ur=Oe[ur.a.id])ir.push(ur);return ir.reverse()}var mi=(O)=>O.reduce((Te,se)=>Te+se.len,0),So=Jl,ll=null,Ei={kind:"js",bytes:0,why:""};try{let O=await fetch("engine.wasm");if(!O.ok)throw Error("engine.wasm "+O.status);let Te=await O.arrayBuffer(),{instance:se}=await WebAssembly.instantiate(Te,{}),ze=se.exports,Lt={walk:0,bike:1,car:2},Oe=["walk","car"],At=Oe.map((ir)=>po.reduce((ur,$n)=>ur+$n[ir].length,0));if(!ze.setup(po.length,Yo.length,At[0],At[1]))throw Error("no memory");let Qt=(ir,ur)=>new Int32Array(ze.memory.buffer,ir,ur),er=(ir,ur)=>new Float64Array(ze.memory.buffer,ir,ur);Qt(ze.ptr(0,0),Yo.length).set(Yo.map((ir)=>ir.b.id)),Qt(ze.ptr(1,0),Yo.length).set(Yo.map((ir)=>ir.a.id)),Oe.forEach((ir,ur)=>{let $n=Qt(ze.ptr(2,ur),po.length+1),Qn=Qt(ze.ptr(3,ur),At[ur]),sr=0;po.forEach((cr,tr)=>{$n[tr]=sr;for(let Kn of cr[ir])Qn[sr++]=Kn.id}),$n[po.length]=sr});for(let ir in Lt)er(ze.ptr(4,Lt[ir]),Yo.length).set(Yo.map((ur)=>ir==="car"?ur.len/ur.v:ur.len*(ur.road.k==="steps"?ir==="bike"?30:1.5:1)));let ar=Qt(ze.ptr(5,0),po.length);ll=(ir,ur,$n)=>{let Qn=ze.route(ir.id,ur.id,Lt[$n]);if(Qn<0)return null;let sr=Array(Qn);for(let cr=0;cr<Qn;cr++)sr[cr]=Yo[ar[cr]];return sr},So=ll,Ei.kind="wasm",Ei.bytes=Te.byteLength}catch(O){Ei.why=String(O.message||O)}function ji(O,Te=!1){let se=O[0].index!==null,ze=new Set(Object.keys(O[0].attributes)),Lt=new Set(Object.keys(O[0].morphAttributes)),Oe={},At={},Qt=O[0].morphTargetsRelative,er=new b;er.morphTargetsRelative=Qt;let ar=0;for(let ir=0;ir<O.length;++ir){let ur=O[ir],$n=0,Qn=0;if(se!==(ur.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let sr in ur.attributes){if(!ze.has(sr))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+'. All geometries must have compatible attributes; make sure "'+sr+'" attribute exists among all geometries, or in none of them.'),null;if(Oe[sr]===void 0)Oe[sr]=[];Oe[sr].push(ur.attributes[sr]),$n++}if($n!==ze.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". Make sure all geometries have the same number of attributes."),null;if(Qt!==ur.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let sr in ur.morphAttributes){if(!Lt.has(sr))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+".  .morphAttributes must be consistent throughout all geometries."),null;if(ur.morphAttributes[sr].length!==O[0].morphAttributes[sr].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+'. All geometries must have the same number of morph targets for the "'+sr+'" morph attribute.'),null;if(At[sr]===void 0)At[sr]=[];At[sr].push(ur.morphAttributes[sr]),Qn++}if(Qn!==Lt.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". Make sure all geometries have the same number of morph attributes."),null;if(Te){let sr;if(se)sr=ur.index.count;else if(ur.attributes.position!==void 0)sr=ur.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". The geometry must have either an index or a position attribute"),null;er.addGroup(ar,sr,ir),ar+=sr}}if(se){let ir=0,ur=[];for(let $n=0;$n<O.length;++$n){let Qn=O[$n].index;for(let sr=0;sr<Qn.count;++sr)ur.push(Qn.getX(sr)+ir);ir+=O[$n].attributes.position.count}er.setIndex(ur)}for(let ir in Oe){let ur=Wu(Oe[ir]);if(!ur)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+ir+" attribute."),null;er.setAttribute(ir,ur)}for(let ir in At){let ur=At[ir][0].length;if(ur===0)continue;er.morphAttributes=er.morphAttributes||{},er.morphAttributes[ir]=[];for(let $n=0;$n<ur;++$n){let Qn=[];for(let cr=0;cr<At[ir].length;++cr)Qn.push(At[ir][cr][$n]);let sr=Wu(Qn);if(!sr)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+ir+" morphAttribute."),null;er.morphAttributes[ir].push(sr)}}return er}function Wu(O){let Te,se,ze,Lt=-1,Oe=0;for(let ar=0;ar<O.length;++ar){let ir=O[ar];if(Te===void 0)Te=ir.array.constructor;if(Te!==ir.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(se===void 0)se=ir.itemSize;if(se!==ir.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(ze===void 0)ze=ir.normalized;if(ze!==ir.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let ur=ir.isInterleavedBufferAttribute?f:ir.gpuType;if(Lt===-1)Lt=ur;if(Lt!==ur)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Oe+=ir.count*se}let At=new Te(Oe),Qt=new q(At,se,ze),er=0;for(let ar=0;ar<O.length;++ar){let ir=O[ar];if(ir.isInterleavedBufferAttribute){let ur=er/se;for(let $n=0,Qn=ir.count;$n<Qn;$n++)for(let sr=0;sr<se;sr++){let cr=ir.getComponent($n,sr);Qt.setComponent($n+ur,sr,cr)}}else At.set(ir.array,er);er+=ir.count*se}if(Lt!==void 0)Qt.gpuType=Lt;return Qt}var zx=new Float64Array(1),RE=new Int32Array(zx.buffer);var ef=(O)=>{let Te=new Ft;return O.forEach((se,ze)=>ze?Te.lineTo(se[0],-se[1]):Te.moveTo(se[0],-se[1])),Te},Xu=(O)=>new A({color:O,side:g,depthWrite:!1,depthTest:!1});function ys(O,Te,se){let ze=[];for(let At of O)if(At.length>2)try{ze.push(new sn(ef(At)))}catch{}if(!ze.length)return;let Lt=ji(ze);Lt.rotateX(-Math.PI/2);let Oe=new d(Lt,Xu(Te));Oe.renderOrder=se-30,Pa.add(Oe)}var Mi=(O,Te,se,ze,Lt,Oe)=>{let At=Math.hypot(ze-Te,Lt-se);if(!At)return;let Qt=-(Lt-se)/At*Oe,er=(ze-Te)/At*Oe;O.push(Te+Qt,0,se+er,ze+Qt,0,Lt+er,ze-Qt,0,Lt-er,Te+Qt,0,se+er,ze-Qt,0,Lt-er,Te-Qt,0,se-er)};function Zo(O,Te,se){if(!O.length)return null;let ze=new b;ze.setAttribute("position",new c(O,3));let Lt=new d(ze,Xu(Te));return Lt.renderOrder=se-30,Lt.frustumCulled=!1,Pa.add(Lt),Lt}function Ii(O,Te,se,ze=0){let Lt=[];for(let Oe of O){let At=Oe.w/2+ze;for(let Qt=0;Qt<Oe.p.length-1;Qt++){let[er,ar]=Oe.p[Qt],[ir,ur]=Oe.p[Qt+1],$n=Math.hypot(ir-er,ur-ar);if(!$n)continue;let Qn=(ir-er)/$n*At*0.45,sr=(ur-ar)/$n*At*0.45;Mi(Lt,er-Qn,ar-sr,ir+Qn,ur+sr,At)}}return Zo(Lt,Te,se)}function Ds(O,Te,se,ze,Lt,Oe){let At=0,Qt=ze+Lt;for(let er=0;er<Te.length-1;er++){let[ar,ir]=Te[er],[ur,$n]=Te[er+1],Qn=Math.hypot(ur-ar,$n-ir);if(!Qn)continue;let sr=(ur-ar)/Qn,cr=($n-ir)/Qn,tr=ar+cr*se,Kn=ir-sr*se;for(let fr=0;fr<Qn;){let gr=At<ze,pr=Math.min(Qn-fr,(gr?ze:Qt)-At);if(gr)Mi(O,tr+sr*fr,Kn+cr*fr,tr+sr*(fr+pr),Kn+cr*(fr+pr),Oe);fr+=pr,At=(At+pr)%Qt}}}var qu=new d(new he(14000,14000).rotateX(-Math.PI/2),new A({color:15133151,depthWrite:!1,depthTest:!1}));qu.renderOrder=-40;Pa.add(qu);ys(_a.grounds.filter((O)=>O.c==="p").map((O)=>O.p),14342607,1);ys(_a.grounds.filter((O)=>O.c==="g").map((O)=>O.p),12376998,2);ys(_a.parks,11589274,2);ys(_a.water.map((O)=>O.p),7320520,3);Ii(_a.canals.map((O)=>({p:O.p,w:O.k==="canal"||O.k==="river"?14:4})),7320520,3);Ii(ti,13619142,4,2.4);Ii(bs.filter((O)=>O.k!=="service"),14209728,5);Ii(Xl,13619142,5,0.5);Ii(Xl,9146764,6);Ii(ti,6252643,6);{let O=[],Te=[];for(let Lt of ti){if(!fi.test(Lt.k)||/_link$/.test(Lt.k))continue;if(!Lt.one)Ds(Te,Lt.p,0,1,0,0.11);for(let Oe=1;Oe<Lt.L;Oe++)for(let At of Lt.one?[1]:[1,-1])Ds(O,Lt.p,At*(Lt.one?(Oe-Lt.L/2)*ui:Oe*ui),3,6,0.08)}let se=[],ze=[];for(let Lt of ti)if(fi.test(Lt.k))for(let Oe of[1,-1])Ds(se,Lt.p,Oe*(Lt.w/2+0.1),1,0,0.14),Ds(ze,Lt.p,Oe*(Lt.w/2+0.1),1,1,0.14);Zo(se,15921900,7),Zo(ze,2830381,7.5),Zo(Te,15123002,7),Zo(O,15921900,7)}{let O=[];for(let[Te,se]of _a.street.crossing){let ze=Xa(Te,se,4,(Qt)=>Qt.road.c);if(!ze)continue;let{ux:Lt,uz:Oe}=ze.seg,At=ze.seg.road.w;for(let Qt=-At/2+0.5;Qt<=At/2-0.5;Qt+=1.1){let er=ze.x+Oe*Qt,ar=ze.z-Lt*Qt;Mi(O,er-Lt*1.6,ar-Oe*1.6,er+Lt*1.6,ar+Oe*1.6,0.28)}}Zo(O,16053486,8)}var Ku=new Map;{let O=[15985367,16183783,15326403,15917001,14674140,14542574,15784403,15131354,16447214,15390648].map((cr)=>new r(cr)),Te=[12170410,11117466,12761517,10133667,11563098,9409935].map((cr)=>new r(cr)),se=new r(16511452),ze=new r(13129003),Lt=[],Oe=[],At=[],Qt=[],er=[];_a.buildings.forEach((cr,tr)=>{let Kn=cr.p;if(Kn.length<3)return;let fr=0;for(let Pr=0,Rr=Kn.length-1;Pr<Kn.length;Rr=Pr++)fr+=Kn[Rr][0]*Kn[Pr][1]-Kn[Pr][0]*Kn[Rr][1];if(fr<0)Kn=Kn.slice().reverse();let gr=si(tr),pr=cr.h||(cr.t?12:cr.k==="h"?6.4:cr.k==="r"?3.6:cr.k==="a"?19.2:3.2*(2+gr%3));cr.hh=pr;let xr=cr.t?se:O[gr%O.length],_r=cr.t?ze:Te[(gr>>>5)%Te.length],zn=Math.max(1,Math.round(pr/3.2));for(let Pr=0;Pr<Kn.length;Pr++){let Rr=Kn[Pr],Lr=Kn[(Pr+1)%Kn.length],Fr=Lr[0]-Rr[0],Vr=Lr[1]-Rr[1],Cr=Math.hypot(Fr,Vr);if(Cr<0.05)continue;let Yr=Vr/Cr,Br=-Fr/Cr,Wr=Cr<2.2?0.14:Math.max(1,Math.round(Cr/3.2)),ga=[[Rr,0,0,0],[Rr,pr,0,zn],[Lr,pr,Wr,zn],[Rr,0,0,0],[Lr,pr,Wr,zn],[Lr,0,Wr,0]];for(let[ca,kr,qr,ua]of ga)Lt.push(ca[0],kr,ca[1]),Oe.push(Yr,0,Br),At.push(qr,ua),Qt.push(xr.r,xr.g,xr.b)}try{let Pr=new sn(ef(Kn));Pr.rotateX(-Math.PI/2),Pr.translate(0,pr,0),Pr.deleteAttribute("uv");let Rr=new Float32Array(Pr.attributes.position.count*3);for(let Lr=0;Lr<Rr.length;Lr+=3)Rr[Lr]=_r.r,Rr[Lr+1]=_r.g,Rr[Lr+2]=_r.b;Pr.setAttribute("color",new q(Rr,3)),er.push(Pr)}catch{}let mr=1e9,Mr=-1e9,Dr=1e9,Ar=-1e9;for(let Pr of Kn)mr=Math.min(mr,Pr[0]),Mr=Math.max(Mr,Pr[0]),Dr=Math.min(Dr,Pr[1]),Ar=Math.max(Ar,Pr[1]);$l(Ku,mr,Dr,Mr,Ar,cr)});let ar=document.createElement("canvas");ar.width=ar.height=128;let ir=ar.getContext("2d");ir.fillStyle="#fff",ir.fillRect(0,0,128,128),ir.fillStyle="#d9d5cc",ir.fillRect(0,122,128,6),ir.fillStyle="#e9e6de",ir.fillRect(26,28,76,72),ir.fillStyle="#56687a",ir.fillRect(31,33,66,62),ir.fillStyle="#7d8fa1",ir.fillRect(31,33,66,20),ir.fillStyle="#e9e6de",ir.fillRect(62,33,4,62);let ur=new xs(ar);ur.wrapS=ur.wrapT=Ae,ur.colorSpace=Mt,ur.anisotropy=4;let $n=new b;$n.setAttribute("position",new c(Lt,3)),$n.setAttribute("normal",new c(Oe,3)),$n.setAttribute("uv",new c(At,2)),$n.setAttribute("color",new c(Qt,3));let Qn=new d($n,new M({map:ur,vertexColors:!0,side:g})),sr=new d(ji(er),new M({vertexColors:!0}));for(let cr of[Qn,sr])cr.castShadow=cr.receiveShadow=!0,cr.frustumCulled=!1,Pa.add(cr)}function No(O,Te){let se=Ku.get(Ko(O)*1000+Ko(Te));if(!se)return null;for(let ze of se)if(Au(O,Te,ze.p))return ze;return null}function jo(O,Te){let se=Xa(O,Te,24,mo,(ze,Lt)=>Lt-ze.road.w/2);if(!se)return!1;if(se.d<=1.6)return!0;return se.d-se.seg.road.w/2<=3.2&&!No(O,Te)}{let O=[],Te=[],se=[],ze=[],Lt=(At,Qt,er,ar,ir,ur,$n,Qn=0,sr=0)=>{let cr=(pr,xr,_r,zn)=>[pr.x+pr.nx*_r,xr+zn,pr.z+pr.nz*_r],tr=cr(Qt,ar,ur,Qn),Kn=cr(Qt,ar,$n,sr),fr=cr(er,ir,ur,Qn),gr=cr(er,ir,$n,sr);At.push(...tr,...fr,...gr,...tr,...gr,...Kn)};for(let At of _a.roads){if(!At.b||At.len<3)continue;let Qt=[],er=0;for(let $n=0;$n<At.p.length-1;$n++){let[Qn,sr]=At.p[$n],[cr,tr]=At.p[$n+1],Kn=Math.hypot(cr-Qn,tr-sr);if(!Kn)continue;let fr=Math.max(1,Math.ceil(Kn/1.5));for(let gr=$n?1:0;gr<=fr;gr++)Qt.push({x:Qn+(cr-Qn)*gr/fr,z:sr+(tr-sr)*gr/fr,nx:(tr-sr)/Kn,nz:-(cr-Qn)/Kn,s:er+Kn*gr/fr});er+=Kn}let ar=At.w/2,ir=ar+(At.d?2.4:0.3),ur=($n)=>At.H*Math.sin(Math.PI*$n.s/At.len)+0.05;for(let $n=0;$n<Qt.length-1;$n++){let Qn=Qt[$n],sr=Qt[$n+1],cr=ur(Qn),tr=ur(sr);if(Lt(O,Qn,sr,cr,tr,ir,-ir),At.d)Lt(Te,Qn,sr,cr,tr,ar,-ar,0.03,0.03);for(let Kn of[1,-1])Lt(O,Qn,sr,cr,tr,Kn*ir,Kn*ir,0,-0.9),Lt(se,Qn,sr,cr,tr,Kn*ir,Kn*ir,1,0.82),Lt(se,Qn,sr,cr,tr,Kn*ir,Kn*ir,0.55,0.45);if($n%2===0)for(let Kn of[1,-1])ze.push([Qn.x+Qn.nx*Kn*ir,cr,Qn.z+Qn.nz*Kn*ir])}}let Oe=(At,Qt)=>{if(!At.length)return;let er=new b;er.setAttribute("position",new c(At,3)),er.computeVertexNormals();let ar=new d(er,new M({color:Qt,side:g}));ar.castShadow=!0,ar.frustumCulled=!1,Pa.add(ar)};if(Oe(O,14276299),Oe(Te,6252643),Oe(se,16250608),ze.length){let At=new Dt(new _(0.16,1.1,0.16).translate(0,0.55,0),new M({color:16250608}),ze.length),Qt=new l;ze.forEach((er,ar)=>At.setMatrixAt(ar,Qt.makeTranslation(er[0],er[1],er[2]))),At.castShadow=!0,At.frustumCulled=!1,Pa.add(At)}}var tf=()=>{};function Fi(O,Te,se,ze,Lt=!0){if(!se.length)return null;let Oe=new Dt(O,Te,se.length);return se.forEach((At,Qt)=>{ze(At,Qt),Oe.setMatrixAt(Qt,Do)}),Oe.castShadow=Lt,Oe.frustumCulled=!1,Pa.add(Oe),Oe}{let O=($n)=>0.8+si($n)%60/100;Fi(new Z(0.16,0.24,3,6).translate(0,1.5,0),new M({color:8018492}),_a.trees,($n,Qn)=>Do.compose(_o.set($n[0],0,$n[1]),di.identity(),ci.setScalar(O(Qn))));let Te=Fi(new ds(2.3,1).translate(0,4.4,0),new M({color:16777215}),_a.trees,($n,Qn)=>Do.compose(_o.set($n[0],0,$n[1]),di.setFromAxisAngle(Ho,Qn),ci.setScalar(O(Qn)))),se=[6265429,7055711,5212749,8106600].map(($n)=>new r($n));if(Te)_a.trees.forEach(($n,Qn)=>Te.setColorAt(Qn,se[si(Qn)%4]));let ze=($n)=>{let Qn=Xa($n[0],$n[1],14,(tr)=>tr.road.c);if(!Qn)return $n;let sr=Math.hypot($n[0]-Qn.x,$n[1]-Qn.z)||1,cr=Qn.seg.road.w/2+1;return Qn.d>cr?$n:[Qn.x+(Qn.d<0.3?Qn.seg.uz:($n[0]-Qn.x)/sr)*cr,Qn.z+(Qn.d<0.3?-Qn.seg.ux:($n[1]-Qn.z)/sr)*cr]},Lt=_a.street.signal.map(ze),Oe=_a.street.bus.map(ze),At=new M({color:2897201}),Qt=($n)=>Do.compose(_o.set($n[0],0,$n[1]),di.identity(),ci.setScalar(1));Fi(new Z(0.08,0.1,5,6).translate(0,2.5,0),At,Lt,Qt),Fi(new _(0.38,1.1,0.38).translate(0,4.7,0),At,Lt,Qt);let er=Lt.map(($n,Qn)=>{let sr=Cs[Qn],cr=null,tr=1e9;if(sr){for(let Kn of sr.nodes)for(let fr of Kn.inc)if(fr.ph!==void 0){let gr=za((($n[0]-fr.a.x)*fr.ux+($n[1]-fr.a.z)*fr.uz)/fr.len,0,1),pr=Math.hypot($n[0]-fr.a.x-fr.ux*fr.len*gr,$n[1]-fr.a.z-fr.uz*fr.len*gr);if(pr<tr)tr=pr,cr=fr.ph}}return{cl:sr,ph:cr,was:""}}),ar={r:[5.05,16730685],y:[4.7,16761395],g:[4.35,4054126]},ir=new r(3093810),ur=new r;for(let $n in ar){let Qn=Fi(new ee(0.13,8,6).translate(0,ar[$n][0],0),new A({color:16777215}),Lt,(sr)=>Do.compose(_o.set(sr[0],0,sr[1]),di.identity(),ci.set(1.6,1,1.6)),!1);if(ar[$n].push(Qn),Qn)Lt.forEach((sr,cr)=>Qn.setColorAt(cr,ir))}tf=($n)=>er.forEach((Qn,sr)=>{let cr=Qn.ph===null?"g":Zi(Qn.cl,Qn.ph,$n);if(cr===Qn.was)return;Qn.was=cr;for(let tr in ar){let Kn=ar[tr][2];Kn.setColorAt(sr,tr===cr?ur.set(ar[tr][1]):ir),Kn.instanceColor.needsUpdate=!0}}),Fi(new Z(0.05,0.05,2.9,6).translate(0,1.45,0),new M({color:9080716}),Oe,Qt),Fi(new _(0.7,0.55,0.07).translate(0,2.75,0),new M({color:2777016}),Oe,($n,Qn)=>Do.compose(_o.set($n[0],0,$n[1]),di.setFromAxisAngle(Ho,Qn*1.3),ci.setScalar(1)))}var ia={view:"follow",tour:!0,speed:1,settle:0,car:null,drag:!1},Po=new Set,Co={f:0,t:0,run:!1},zr={stage:"off",rider:null,who:null,bus:null,path:null,cum:[],total:0,next:1,tag:null,steps:[]};var Vx=["l-me","l-go","l-mkt","l-key","l-gate","l-road"],nf=new Map,Yu=[];function Ti(O,Te,se,ze,Lt,Oe){let At=document.createElement("div");At.className=Te,At.textContent=O;let Qt=new Zl(At);if(Qt.position.set(se,ze,Lt),Qt.userData.lim=Oe,Pa.add(Qt),Oe)Yu.push(Qt);return Qt}for(let O of _a.places){let Te=O.n==="ตลาดนางเลิ้ง",se=O.k==="ours";Ti(O.n,se?"l-gate l-key l-mkt l-ours":Te?"l-gate l-key l-mkt":"l-gate",O.at[0],se?(No(O.at[0],O.at[1])?.hh||6)+4:Te?17:O.k==="bridge"?7:15,O.at[1],Te||se?5000:650)}var fl=(O,Te,se,ze)=>{let Lt=new Map;for(let Oe of O)if(Oe.n)Lt.set(Oe.n,(Lt.get(Oe.n)||[]).concat(Oe.p));for(let[Oe,At]of Lt){let Qt=At.reduce((ir,ur)=>ir+ur[0],0)/At.length,er=At.reduce((ir,ur)=>ir+ur[1],0)/At.length,ar=At.reduce((ir,ur)=>Math.hypot(ur[0]-Qt,ur[1]-er)<Math.hypot(ir[0]-Qt,ir[1]-er)?ur:ir);if(qi(ar[0],ar[1],-40))Ti(Oe,Te,ar[0],se,ar[1],ze)}},Zu=/^คลอง(ผดุงกรุงเกษม|มหานาค)$/,ju=[..._a.canals,..._a.water].filter((O)=>/^คลอง/.test(O.n));fl(ju.filter((O)=>Zu.test(O.n)),"l-gate l-key l-water",4,2500);fl(ju.filter((O)=>!Zu.test(O.n)),"l-gate l-water",4,500);fl(ti.filter((O)=>fi.test(O.k)&&!/_link$/.test(O.k)),"l-road",5,1300);fl(_a.roads.filter((O)=>!fi.test(O.k)),"l-road l-soi",4,300);var rf=-1e9;function $u(O){if(O-rf<200&&O>=rf)return;rf=O;let Te=[],se=vi.domElement.clientWidth,ze=vi.domElement.clientHeight,Lt=ia.view==="map"?1:0.4;for(let At of Yu)At.visible=eo.position.distanceTo(At.position)<At.userData.lim*(At.userData.lim>2000?1:Lt);Pa.traverseVisible((At)=>{if(!At.isCSS2DObject)return;let Qt=At.element;if(_o.setFromMatrixPosition(At.matrixWorld).project(eo),_o.z>1||Math.abs(_o.x)>1.1||Math.abs(_o.y)>1.1)return;if(ia.view!=="map"&&!Qt.classList.contains("l-me")&&!Qt.classList.contains("l-go")&&!Qt.classList.contains("l-ours")){let $n=eo.position,Qn=Ni.setFromMatrixPosition(At.matrixWorld),sr=!1;for(let cr=1;cr<16&&!sr;cr++){let tr=cr/16,Kn=No($n.x+(Qn.x-$n.x)*tr,$n.z+(Qn.z-$n.z)*tr);if(Kn&&$n.y+(Qn.y-$n.y)*tr<Kn.hh)sr=!0}if(sr){Qt.classList.add("hid");return}}let er=Qt.className.replace(" hid","")+"|"+Qt.textContent.length+"|"+innerWidth;if(!nf.has(er)&&Qt.offsetWidth)nf.set(er,[Qt.offsetWidth,Qt.offsetHeight]);let[ar,ir]=nf.get(er)||[70,22],ur=Vx.findIndex(($n)=>Qt.classList.contains($n));Te.push({el:Qt,w:ar,h:ir,rank:ur<0?9:ur,x:_o.x*se/2,y:-_o.y*ze/2,far:_o.z})}),Te.sort((At,Qt)=>At.rank-Qt.rank||At.far-Qt.far);let Oe=[];for(let At of Te){let Qt=Oe.some((er)=>Math.abs(er.x-At.x)<(er.w+At.w)/2+3&&Math.abs(er.y-At.y)<(er.h+At.h)/2+3);if(At.el.classList.toggle("hid",Qt),!Qt)Oe.push(At)}}var af={walk:1.5,run:4.2,bike:6.5},Ns={skin:[15911328,14724222,13209442,16177080],shirt:[15026235,15775538,3116891,4161488,9329600,15895100,16777215,2071208],pants:[3096150,4868682,7032634,3038282,8030100],hair:[1907224,3089436,4863268,10132122]};function Wx(O){let Te=new W,se=(Kn)=>new M({color:Kn}),ze=se(O.skin),Lt=se(O.shirt),Oe=se(O.pants),At=se(O.hair),Qt=se(2763306),er=(Kn,fr,gr,pr,xr)=>{let _r=new d(Kn,fr);return _r.position.set(gr,pr,xr),_r.castShadow=!0,_r},ar=new W,ir=new W;ir.position.y=0.86,ar.add(ir),Te.add(ar),ir.add(er(new Yn(0.23,0.4,4,10),Lt,0,0.28,0));let ur=new W;ur.position.set(0,0.88,0.02),ur.add(er(new ee(0.28,16,12),ze,0,0,0),er(new ee(0.295,16,10,0,Math.PI*2,0,Math.PI*0.52),At,0,0.02,-0.03));for(let Kn of[-0.1,0.1])ur.add(er(new ee(0.04,8,6),Qt,Kn,0,0.255));if(O.cap)ur.add(er(new Z(0.3,0.3,0.1,14),Lt,0,0.2,0),er(new _(0.36,0.04,0.24),Lt,0,0.16,0.3));if(O.bag)ir.add(er(new _(0.34,0.42,0.18),se(O.bag),0,0.3,-0.27));ir.add(ur);let $n=(Kn,fr,gr,pr,xr,_r)=>{let zn=new W;if(zn.position.set(Kn,fr,0),zn.add(er(new Yn(pr,gr,3,8),xr,0,-gr/2-pr*0.4,0)),_r)zn.add(er(new _(0.15,0.1,0.28),Qt,0,-gr-pr-0.08,0.06));else zn.add(er(new ee(pr*1.15,8,6),ze,0,-gr-pr,0));return zn},Qn=$n(-0.12,0.84,0.62,0.095,Oe,!0),sr=$n(0.12,0.84,0.62,0.095,Oe,!0),cr=$n(-0.32,0.5,0.4,0.07,Lt),tr=$n(0.32,0.5,0.4,0.07,Lt);return ar.add(Qn,sr),ir.add(cr,tr),Te.scale.setScalar(1.2),{g:Te,body:ar,upper:ir,head:ur,legL:Qn,legR:sr,armL:cr,armR:tr}}function Xx(O){let Te=new W,se=(er)=>new M({color:er}),ze=se(O),Lt=se(2236962),Oe=(er,ar,ir,ur)=>{let $n=new e(...er),Qn=new e(...ar),sr=new d(new Z(ir,ir,$n.distanceTo(Qn),6),ur);sr.position.copy($n).add(Qn).multiplyScalar(0.5),sr.quaternion.setFromUnitVectors(Ho,Qn.clone().sub($n).normalize()),sr.castShadow=!0,Te.add(sr)},At=[0.56,-0.56].map((er)=>{let ar=new W;ar.position.set(0,0.36,er);let ir=new d(new hs(0.33,0.035,6,20).rotateY(Math.PI/2),Lt);return ir.castShadow=!0,ar.add(ir,new d(new _(0.02,0.62,0.03),ze),new d(new _(0.02,0.03,0.62),ze)),Te.add(ar),ar});Oe([0,0.36,-0.56],[0,0.95,-0.22],0.03,ze),Oe([0,0.95,-0.22],[0,0.98,0.42],0.03,ze),Oe([0,0.45,0.02],[0,0.95,-0.22],0.03,ze),Oe([0,0.45,0.02],[0,0.98,0.42],0.03,ze),Oe([0,0.36,-0.56],[0,0.45,0.02],0.03,ze),Oe([0,0.36,0.56],[0,1.12,0.4],0.03,ze),Oe([-0.26,1.12,0.4],[0.26,1.12,0.4],0.025,Lt);let Qt=new d(new _(0.16,0.06,0.3),Lt);return Qt.position.set(0,1,-0.24),Te.add(Qt),Te.scale.setScalar(1.2),{g:Te,wheels:At}}var Io=[];function of(O,Te,se){let ze={skin:Ns.skin[si(se)%4],shirt:Ns.shirt[se%8],pants:Ns.pants[si(se+3)%5],hair:Ns.hair[si(se+7)%4],cap:se%3===1,bag:se%4===0?3497114:0},Lt={id:se,x:O.x,z:O.z,ang:Xo()*6.28,mode:Te,v:0,node:O,path:null,i:0,auto:!0,wait:0,ph:Xo()*6,dist:0,jit:(Xo()-0.5)*1.2,goal:null,person:Wx(ze),bike:Xx(Ns.shirt[(se+3)%8])};return Lt.grp=new W,Lt.grp.add(Lt.person.g,Lt.bike.g),Pa.add(Lt.grp),Io.push(Lt),Lt}function Qu(O,Te){let{person:se,v:ze}=O,Lt=O.mode==="bike",Oe=1-Math.exp(-Te*10);O.bike.g.visible=Lt;let At=0,Qt=0,er=0,ar=0,ir=0,ur=0;if(Lt){O.ph+=ze*Te*1.5,At=0.5,ir=-1,er=0.5,ur=-1.05;for(let Qn of O.bike.wheels)Qn.rotation.x+=ze*Te/0.4}else if(ze>0.1){let Qn=ze>2.6;O.ph+=ze*Te*(Qn?2.3:4.1),At=Qn?0.95:0.55,Qt=Qn?1:0.5,er=Qn?0.2:0.03,ar=Qn?0.09:0.035,ur=Qn?-0.25:0}let $n=Math.sin(O.ph);se.legL.rotation.x+=(ir+$n*At-se.legL.rotation.x)*Oe,se.legR.rotation.x+=(ir-$n*At-se.legR.rotation.x)*Oe,se.armL.rotation.x+=(ur-$n*Qt-se.armL.rotation.x)*Oe,se.armR.rotation.x+=(ur+$n*Qt-se.armR.rotation.x)*Oe,se.upper.rotation.x+=(er-se.upper.rotation.x)*Oe,se.head.rotation.x=-se.upper.rotation.x*0.8,se.body.position.y+=((Lt?0.2:Math.abs($n)*ar)-se.body.position.y)*Oe,se.body.position.z+=((Lt?-0.2:0)-se.body.position.z)*Oe,O.y=il(O.x,O.z),O.grp.position.set(O.x,O.y,O.z),O.grp.rotation.y=O.ang}var bi=new d(new Bt(1.3,1.9,32).rotateX(-Math.PI/2),new A({color:2056127,transparent:!0,opacity:0.9,depthWrite:!1,depthTest:!1,side:g}));bi.renderOrder=-1;bi.visible=!1;Pa.add(bi);var Is=Ti("","l-go",0,4,0);Is.visible=!1;var Oi=new d(new Bt(0.75,1,32).rotateX(-Math.PI/2),new A({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:g}));Oi.renderOrder=-1;Pa.add(Oi);var $i=Ti("ตัวเรา","l-me",0,0,0);var hi=(O,Te,se,ze)=>{O=O.index?O.toNonIndexed():O,O.deleteAttribute("uv");let Lt=O.attributes.position.count,Oe=new Float32Array(Lt*3);for(let At=0;At<Lt;At++)Oe[At*3]=Te,Oe[At*3+1]=se,Oe[At*3+2]=ze;return O.setAttribute("color",new q(Oe,3)),O},no=(O,Te,se,ze,Lt,Oe,At)=>hi(new _(O,Te,se).translate(ze,Lt,Oe),...At),sf=(O,Te,se)=>O.flatMap((ze)=>[se,-se].map((Lt)=>hi(new Z(Te,Te,0.35,12).rotateX(Math.PI/2).translate(ze,Te,Lt),0.07,0.07,0.07))),Qi=[1,1,1],oi=[0.1,0.14,0.13],qx=[0.8,0.82,0.8],ul=[1,1,0.8],dl=[0.9,0.1,0.1],cl=(O,Te=1)=>ji(O).rotateY(-Math.PI/2).scale(Te,Te,Te),Ju=()=>cl([no(1.7,2,2.2,2.7,1.6,0,Qi),no(0.1,0.8,1.9,3.56,2.1,0,oi),no(1,0.7,2.24,2.9,2.1,0,oi),no(5,2.3,2.3,-0.8,2.15,0,qx),no(6.8,0.3,1.8,0,0.75,0,oi),no(0.08,0.25,1.9,3.57,0.95,0,ul),no(0.08,0.25,1.9,-3.32,0.95,0,dl),...sf([2.5,-1.4,-2.4],0.5,1)]),ed=()=>cl([no(9,2.5,2.4,0,1.75,0,Qi),no(8.3,0.85,2.44,-0.1,2.25,0,oi),no(0.1,1.3,2.1,4.48,2.05,0,oi),no(0.08,0.25,2,4.52,0.85,0,ul),no(0.08,0.3,2,-4.52,0.95,0,dl),...sf([3,-2.8],0.5,1.05)]),td=()=>cl([no(4.8,0.65,1.8,0,0.75,0,Qi),no(1.3,0.75,1.65,0.85,1.4,0,Qi),no(0.08,0.55,1.5,1.5,1.45,0,oi),no(1,0.45,1.68,0.85,1.5,0,oi),no(2.7,0.14,1.85,-1.1,2.2,0,Qi),no(2.5,0.5,1.7,-1.1,1.35,0,[0.85,0.8,0.7]),...[[0.15,0.85],[0.15,-0.85],[-2.35,0.85],[-2.35,-0.85]].map(([O,Te])=>no(0.09,1.1,0.09,O,1.65,Te,Qi)),no(0.08,0.2,1.5,2.42,0.8,0,ul),no(0.08,0.2,1.5,-2.42,0.8,0,dl),...sf([1.5,-1.5],0.4,0.85)]);function nd(){let O=new Ft;return[[-2.25,0.3],[2.25,0.3],[2.3,0.8],[1.45,0.98],[0.65,1.5],[-1.15,1.5],[-1.95,1.02],[-2.3,0.92]].forEach((Te,se)=>se?O.lineTo(Te[0],Te[1]):O.moveTo(Te[0],Te[1])),cl([hi(new cs(O,{depth:1.8,bevelEnabled:!1}).translate(0,0,-0.9),1,1,1),hi(new _(1.7,0.4,1.86).translate(-0.25,1.2,0),...oi),hi(new _(0.75,0.05,1.6).rotateZ(-0.58).translate(1.06,1.25,0),...oi),hi(new _(0.85,0.05,1.6).rotateZ(0.54).translate(-1.56,1.27,0),...oi),hi(new _(0.08,0.2,1.5).translate(2.29,0.66,0),...ul),hi(new _(0.08,0.18,1.5).translate(-2.29,0.8,0),...dl),...[[1.4,0.9],[1.4,-0.9],[-1.4,0.9],[-1.4,-0.9]].map(([Te,se])=>hi(new Z(0.37,0.37,0.3,14).rotateX(Math.PI/2).translate(Te,0.37,se),0.07,0.07,0.07))])}var ld=Di?22:40,$a=[],Ai={car:{n:"รถเก๋ง",geo:nd,share:0.6,len:4.6,half:0.95},truck:{n:"รถบรรทุก",geo:Ju,share:0.12,len:7,half:1.2,paint:[16777215,4161464,14725692,5934938]},bus:{n:"รถเมล์",geo:ed,share:0.1,len:9.1,half:1.25,paint:[15722450,8369109,15234874]},songthaew:{n:"รถสองแถว",geo:td,share:0.18,len:4.9,half:0.95,paint:[13120043]}},rd=Object.values(Ai).flatMap((O)=>Array(Math.round(O.share*50)).fill(O)),Kx=(O)=>rd[O*17%rd.length];for(let O of Object.values(Ai))O.used=0,O.mesh=new Dt(O.geo(),new M({vertexColors:!0}),ld),O.mesh.frustumCulled=!1,O.mesh.castShadow=!0,Pa.add(O.mesh);var Yx=[16777215,14673121,4872786,13191754,4161464,15722450,10725798,14725692],ks=(O,Te)=>O.road.one?((O.road.L-1)/2-Te)*ui:(O.road.L-0.5-Te)*ui,fd=pi.filter((O)=>!qi(O.x,O.z,-40)),ad=fd.filter((O)=>O.car.length),od=fd.filter((O)=>O.inc);function ud(O){for(let Te=0;Te<6;Te++){let se=So(O.node,qo(od.length?od:pi),"car");if(se&&se.length>1){O.path=se,O.i=0,O.d=0;return}}O.node=qo(pi),O.path=null}var Bi=(O)=>{let Te=O.path[O.i],se=O.d/Te.len;O.ux=Te.ux,O.uz=Te.uz,O.ix=Te.a.x+(Te.b.x-Te.a.x)*se+Te.uz*O.off,O.iz=Te.a.z+(Te.b.z-Te.a.z)*se-Te.ux*O.off};for(let O=0;O<ld;O++){let Te={id:O,node:qo(pi),k:0.7+Xo()*0.5,x:0,z:0,ang:0,v:0,lane:0,off:0,path:null,kind:Kx(O),still:0,pushUntil:0,laneAt:0};Te.slot=Te.kind.used++,Te.kind.mesh.setColorAt(Te.slot,new r(qo(Te.kind.paint||Yx)));for(let se=0;se<30;se++){if(Te.node=qo(pi),ud(Te),!Te.path)continue;if(Te.d=Xo()*Te.path[0].len,Te.off=ks(Te.path[0],0),Bi(Te),Te.x=Te.ix,Te.z=Te.iz,Te.ang=Math.atan2(Te.ux,Te.uz),$a.every((ze)=>Math.hypot(ze.x-Te.x,ze.z-Te.z)>16))break}$a.push(Te)}for(let O of Object.values(Ai))O.mesh.count=O.used;var oo={overtakes:0,laneChanges:0,hits:0,hitPairs:new Set,seconds:0,forced:0,respawns:0,backups:0,trips:0,jams:[],walls:[],log:[],walkSteps:0,inWall:0};function id(O,Te,se,ze){for(let Lt of $a){if(Lt===O||!Lt.path)continue;let Oe=Lt.x-O.x,At=Lt.z-O.z,Qt=Oe*O.ux+At*O.uz;if(Qt<-se||Qt>ze)continue;if(Math.abs(Oe*O.uz-At*O.ux-Te)<2.3)return!1}return!0}var Zx=0;function jx(O,Te,se){if(O.id>Te.id)[O,Te]=[Te,O];let ze=Te.x-O.x,Lt=Te.z-O.z;return Math.abs(O.ux*Te.ux+O.uz*Te.uz)>0.7?Math.abs(ze*O.ux+Lt*O.uz)<(O.kind.len+Te.kind.len)/2-0.3+se&&Math.abs(ze*O.uz-Lt*O.ux)<O.kind.half+Te.kind.half-0.25+se:Math.hypot(ze,Lt)<2.1+se}function $x(O,Te){let se=Te.x-O.x,ze=Te.z-O.z,Lt=O.kind.len/2-0.25,Oe=O.kind.half-0.2,At=Te.kind.len/2-0.25,Qt=Te.kind.half-0.2,er=Math.abs(O.ux*Te.ux+O.uz*Te.uz),ar=Math.abs(O.ux*Te.uz-O.uz*Te.ux);return Math.abs(se*O.ux+ze*O.uz)<Lt+At*er+Qt*ar&&Math.abs(se*O.uz-ze*O.ux)<Oe+At*ar+Qt*er&&Math.abs(se*Te.ux+ze*Te.uz)<At+Lt*er+Oe*ar&&Math.abs(se*Te.uz-ze*Te.ux)<Qt+Lt*ar+Oe*er}var dd=(O,Te)=>jx(O,Te,0.15)||$x(O,Te);function lf(O){for(let Te of $a)if(Te!==O&&Te.path&&Math.abs(Te.x-O.x)<=14&&Math.abs(Te.z-O.z)<=14&&dd(O,Te))return Te;return null}var xi=["path","i","d","off","x","z","ix","iz","ux","uz","lane","node","ang","y","passing"],ko={},Fs={};function ff(O){for(let Te=0;Te<40;Te++){if(O.node=qo(ad.length?ad:pi),O.path=null,ud(O),!O.path)continue;if(O.lane=0,O.off=ks(O.path[0],0),O.d=Math.min(1,O.path[0].len/2),Bi(O),O.x=O.ix,O.z=O.iz,O.ang=Math.atan2(O.ux,O.uz),O.v=0,O.passing=null,O.backing=0,O.giveT=0,O.jam=!1,O.stuckT=0,O.odoMark=O.odo||0,$a.every((se)=>se===O||!se.path||Math.hypot(se.x-O.x,se.z-O.z)>25))return!0}return!1}var Hs=new Map,pl=new Map,Bs=9,Qx=9;function sd(O,Te,se){for(let ze=Te+1,Lt=0;ze<O.path.length&&Lt<60;Lt+=O.path[ze].len,ze++){if(O.path[ze].a.box!==se)break;let Oe=O.path[ze].b.box===se,At=Hs.get(O.path[ze]);if(At){for(let Qt of At)if(Qt!==O&&Qt.v<0.6&&(Oe||Qt.d<12+O.kind.len))return!1}}return!0}function uf(O,Te){Zx=Te;let se=(Oe,At)=>Oe.sig?Zi(Oe,At.ph,Te)!=="r":Oe.own===At;Hs.clear(),pl.clear();let ze=(Oe,At,Qt)=>{let er=pl.get(Oe);if(er)er.push([At,Qt]);else pl.set(Oe,[[At,Qt]])};for(let Oe of $a){if(!Oe.path)continue;let At=Oe.path[Oe.i],Qt=Hs.get(At);if(Qt)Qt.push(Oe);else Hs.set(At,[Oe]);let er=At.a.box;if(er&&(At.b.box===er||Oe.d<Qx)){let ar=Oe.i-1;while(ar>=0&&Oe.path[ar].a.box===er)ar--;if(ar>=0)ze(er,Oe.path[ar],-1)}for(let ar=Oe.i,ir=At.len-Oe.d;ar<Oe.path.length&&ir<Bs+2+Oe.v*1.4;ar++,ir+=ar<Oe.path.length?Oe.path[ar].len:0){let ur=Oe.path[ar].b.box;if(ur&&Oe.path[ar].a.box!==ur&&sd(Oe,ar,ur))ze(ur,Oe.path[ar],ir)}}for(let[Oe,At]of pl){if(Oe.sig)continue;if(Oe.own&&At.some((ar)=>ar[0]===Oe.own&&ar[1]<Bs+3)&&!(Te-Oe.ownAt>14000&&At.some((ar)=>ar[0]!==Oe.own)&&!At.some((ar)=>ar[0]===Oe.own&&ar[1]<4)))continue;let Qt=Oe.own,er=null;for(let ar of At)if((!er||ar[1]<er[1])&&(ar[0]!==Qt||At.every((ir)=>ir[0]===Qt)))er=ar;Oe.own=er[0],Oe.ownAt=Te}for(let Oe of $a){if(!Oe.path){if(!ff(Oe)){Oe.path=null,Oe.kind.mesh.setMatrixAt(Oe.slot,Do.makeScale(0,0,0));continue}}for(let fr of xi)ko[fr]=Oe[fr];if(Oe.odo=Oe.odo||0,Oe.odo-(Oe.odoMark||0)>8)Oe.odoMark=Oe.odo,Oe.stuckT=0,Oe.jamSeen=!1;else if(!(Oe.holdUntil>Te)&&!(Oe.why&&Oe.why.includes("red")&&!Oe.why.includes("boxfull")))Oe.stuckT=(Oe.stuckT||0)+O;if(Oe.jam)Oe.jamSeen=!0;if(Oe.jamT=Oe.jam?(Oe.jamT||0)+O:0,!(Oe.backing>0)&&Oe.jamT>3&&Oe.jamBy&&Oe.jamBy.path){let fr=!1,gr=Oe.id;for(let pr=Oe.jamBy,xr=0;pr&&pr.jam&&xr<6;pr=pr.jamBy,xr++){if(pr===Oe){fr=!0;break}gr=Math.max(gr,pr.id)}if(fr&&gr===Oe.id||Oe.jamT>18)Oe.backing=7,Oe.giveWay=Oe.jamBy,Oe.giveT=6,Oe.jamT=0,Oe.passing=null,oo.backups++}if(Oe.backing>0){let fr=Math.min(2*O,Oe.backing);Oe.backing-=fr,Oe.d-=fr,Oe.v=0,Oe.jam=!1,Oe.still=0;while(Oe.d<0&&Oe.i>0)Oe.i--,Oe.d+=Oe.path[Oe.i].len;if(Oe.d<0)Oe.d=0,Oe.backing=0;Bi(Oe);{let pr=Oe.ix-Oe.x,xr=Oe.iz-Oe.z,_r=Math.hypot(pr,xr),zn=Math.min(_r,fr*1.5+0.5*O);if(_r>0.000001)Oe.x+=pr/_r*zn,Oe.z+=xr/_r*zn}if(lf(Oe)){for(let pr of xi)Oe[pr]=ko[pr];Oe.backing=0}let gr=Oe.path[Oe.i];Oe.y=ol(gr,Oe.d/gr.len),Do.compose(_o.set(Oe.x,Oe.y,Oe.z),di.setFromAxisAngle(Ho,Oe.ang),ci.setScalar(1.08)),Oe.kind.mesh.setMatrixAt(Oe.slot,Do);continue}if(Oe.giveT>0)Oe.giveT-=O;let At=Oe.path[Oe.i],Qt=At.v*Oe.k,er=9+Oe.v*2.2,ar=Qt,ir=null,ur=1e9,$n=!1;for(let fr of $a){if(fr===Oe||!fr.path)continue;let gr=fr.x-Oe.x,pr=fr.z-Oe.z,xr=gr*Oe.ux+pr*Oe.uz;if(Math.abs(gr)<34&&Math.abs(pr)<34){let Mr=Oe.ux*fr.ux+Oe.uz*fr.uz>0.5;if(fr.v>0.5&&(Mr?xr>0&&Math.abs(gr*Oe.uz-pr*Oe.ux)>=1.9:Oe.id>fr.id)&&fr.yieldTo!==Oe)for(let Ar=0.3,Pr=Math.abs(Oe.ux*fr.ux+Oe.uz*fr.uz)<0.6;Ar<=3;Ar+=0.3){let Rr=Math.max(Oe.v,3)*Ar,Lr=fr.v*Ar,Fr=gr+fr.ux*Lr-Oe.ux*Rr,Vr=pr+fr.uz*Lr-Oe.uz*Rr;if(Pr?Math.hypot(Fr,Vr)<4.6:Math.abs(Fr*Oe.uz-Vr*Oe.ux)<Oe.kind.half+fr.kind.half+0.3&&Math.abs(Fr*Oe.ux+Vr*Oe.uz)<(Oe.kind.len+fr.kind.len)/2+1){$n=!0,Oe.yieldTo=fr;break}}}{let Mr=Math.abs(gr*Oe.uz-pr*Oe.ux),Dr=(Oe.kind.len+fr.kind.len)/2+2;if((Oe.merging||fr.merging)&&Oe.ux*fr.ux+Oe.uz*fr.uz>0.5&&Mr>=1.2&&Mr<4.2&&Math.abs(xr)<Dr&&(xr>0.05||xr>-0.05&&Oe.id>fr.id))ar=Math.min(ar,Math.max(0,fr.v-2.5)),Oe.held=!0}if(xr<=0||xr>er+8)continue;let _r=Math.abs(gr*Oe.uz-pr*Oe.ux),zn=xr-(Oe.kind.len+fr.kind.len)/2;if(Oe.ux*fr.ux+Oe.uz*fr.uz>0.5){if(_r<1.9&&zn<ur&&xr<er+fr.kind.len/2)ir=fr,ur=zn}else if(fr.v>0.5&&zn<5&&_r<2.4&&!(fr.yieldTo===Oe&&Oe.id<fr.id))$n=!0,Oe.yieldTo=fr}if(!$n)Oe.yieldTo=null;for(let fr=0,gr=-Oe.d;fr<3&&Oe.i+fr<Oe.path.length&&gr<er+6;gr+=Oe.path[Oe.i+fr].len,fr++){let pr=Hs.get(Oe.path[Oe.i+fr]);if(!pr)continue;for(let xr of pr){if(xr===Oe||fr===0&&xr.d<=Oe.d)continue;if(Math.abs(xr.lane-Oe.lane)>0&&fr===0&&Math.abs(xr.off-Oe.off)>2)continue;let _r=gr+xr.d-(Oe.kind.len+xr.kind.len)/2;if(_r<ur&&_r<er)ir=xr,ur=_r}}{let fr=Oe.path[Oe.i+1];if(fr&&At.len-Oe.d<45&&Oe.lane>fr.road.L-1)Oe.lane=fr.road.L-1}if(ir){let fr=ir.v<Qt-0.8,gr=At.road.L;if(fr&&gr>1&&Oe.lane<gr-1&&Te-Oe.laneAt>2500&&id(Oe,-ui,8,er+6))Oe.lane++,Oe.laneAt=Te,Oe.passing=ir,oo.laneChanges++;else ar=Math.min(ar,ur<2.5?0:ir.v+(ur-5)*0.7)}else if(Oe.lane>0&&Te-Oe.laneAt>4000&&id(Oe,ui,9,22))Oe.lane--,Oe.laneAt=Te,oo.laneChanges++;if(Oe.passing){let fr=Oe.passing;if((fr.x-Oe.x)*Oe.ux+(fr.z-Oe.z)*Oe.uz<-(Oe.kind.len+fr.kind.len)/2)oo.overtakes++,Oe.passing=null;else if(Te-Oe.laneAt>25000)Oe.passing=null}if($n)ar=0;if(Oe.giveT>0&&Oe.giveWay&&Oe.giveWay.path&&Math.hypot(Oe.giveWay.x-Oe.x,Oe.giveWay.z-Oe.z)<16)ar=0,Oe.held=!0;for(let fr=Oe.i,gr=At.len-Oe.d;fr<Oe.path.length&&gr<Bs+2+Oe.v*1.4;fr++,gr+=fr<Oe.path.length?Oe.path[fr].len:0){let pr=Oe.path[fr].b.box;if(!pr||Oe.path[fr].a.box===pr)continue;if(se(pr,Oe.path[fr])&&(gr<=2||sd(Oe,fr,pr)))continue;if(gr>Bs-3)ar=Math.min(ar,Math.max(0,gr-Bs)*0.9),Oe.held=!0,Oe.heldBy=(pr.sig?"red":"turn")+(se(pr,Oe.path[fr])?"-boxfull":"");break}for(let fr of Io){if(fr===zr.rider)continue;let gr=fr.x-Oe.x,pr=fr.z-Oe.z,xr=gr*Oe.ux+pr*Oe.uz;if(xr<0||xr>Oe.kind.len/2+4+Oe.v*0.9)continue;if(Math.abs(gr*Oe.uz-pr*Oe.ux)<Oe.kind.half+0.9)ar=0}if(Oe.holdUntil>Te)ar=0;if(Oe.why=(Oe.held?"held ":"")+($n?"yield ":"")+(Oe.giveT>0?"give ":"")+(ir&&ar<0.5?"lead ":"")+(Oe.jam?"jam ":"")+(Oe.heldBy||""),Oe.heldBy="",Oe.v+=za(ar-Oe.v,-10*O,2.6*O),Oe.v<0)Oe.v=0;if(Oe.still=Oe.v<0.3&&(Oe.jam||!Oe.held&&$n)?Oe.still+O:0,Oe.wasHeld=Oe.held,Oe.held=!1,Oe.wasJam=Oe.jam,Oe.jam=!1,Oe.stuckT>(Oe.jamSeen?40:100)){Oe.stuckT=0,Oe.jamSeen=!1,oo.respawns++,oo.jams.push([Math.round(Oe.x),Math.round(Oe.z),Oe.path[Oe.i].road.n||Oe.path[Oe.i].road.k,($n?"yield ":"")+(Oe.brake?"brake ":"")+(Oe.wasJam?"guard":""),Oe.kind.n,Oe.jamBy&&Oe.jamBy.path?"by "+Oe.jamBy.kind.n+" dot"+(Oe.ux*Oe.jamBy.ux+Oe.uz*Oe.jamBy.uz).toFixed(1)+" v"+Oe.jamBy.v.toFixed(1)+(Oe.jamBy.wasJam?" jam":"")+(Oe.jamBy.wasHeld?" held":"")+(Oe.jamBy.path[Oe.jamBy.i]===Oe.path[Oe.i]?" same-edge":" on "+(Oe.jamBy.path[Oe.jamBy.i].road.n||Oe.jamBy.path[Oe.jamBy.i].road.k))+" d"+Math.round(Oe.d)+"/"+Math.round(Oe.path[Oe.i].len)+" od"+Math.round(Oe.jamBy.d)+"/"+Math.round(Oe.jamBy.path[Oe.jamBy.i].len)+" lanes"+Oe.lane+Oe.jamBy.lane:Oe.yieldTo?Math.round(Math.hypot(Oe.yieldTo.x-Oe.x,Oe.yieldTo.z-Oe.z))+"m "+(Oe.yieldTo.still>5?"other stuck":"other v"+Oe.yieldTo.v.toFixed(1)):"",!!Oe.path[Oe.i].b.sig]);for(let fr of xi)ko[fr]=Oe[fr];if(!ff(Oe))for(let fr of xi)Oe[fr]=ko[fr];continue}Oe.brake=!1;let Qn=Oe.v*O,sr=Qn;while(Qn>0&&Oe.path){let fr=Oe.path[Oe.i],gr=fr.len-Oe.d;if(Qn<gr)Oe.d+=Qn,Qn=0;else if(Qn-=gr,Oe.d=0,Oe.node=fr.b,++Oe.i>=Oe.path.length){if(!ff(Oe))for(let pr of xi)Oe[pr]=ko[pr];oo.trips++,Qn=0;break}else Oe.lane=Math.min(Oe.lane,Oe.path[Oe.i].road.L-1)}let cr=Oe.path[Oe.i],tr=ks(cr,Math.min(Oe.lane,cr.road.L-1));Oe.merging=Math.abs(tr-Oe.off)>0.3,Oe.off+=za(tr-Oe.off,-2.2*O,2.2*O),Bi(Oe);{let fr=Oe.ix-Oe.x,gr=Oe.iz-Oe.z,pr=Math.hypot(fr,gr),xr=Oe.brake?0:Math.min(pr,Oe.v*O*2.4+1.5*O);if(pr>40)Oe.x=Oe.ix,Oe.z=Oe.iz;else if(pr>0.000001)Oe.x+=fr/pr*xr,Oe.z+=gr/pr*xr}Oe.ang+=li(Math.atan2(Oe.ux,Oe.uz)-Oe.ang)*Math.min(1,O*7);let Kn=lf(Oe);if(!Kn)Oe.odo+=sr;if(Kn){let fr=Math.hypot(Kn.x-Oe.x,Kn.z-Oe.z);for(let gr of xi)Fs[gr]=Oe[gr],Oe[gr]=ko[gr];if(dd(Oe,Kn)&&fr>Math.hypot(Kn.x-Oe.x,Kn.z-Oe.z))for(let gr of xi)Oe[gr]=Fs[gr];else{for(let xr of xi)Oe[xr]=Fs[xr];Oe.off=ko.off,Bi(Oe);let gr=(Fs.x-ko.x)*Oe.ux+(Fs.z-ko.z)*Oe.uz;Oe.x=ko.x+Oe.ux*Math.max(0,gr),Oe.z=ko.z+Oe.uz*Math.max(0,gr);let pr=gr>0.001?lf(Oe):Kn;if(pr){for(let xr of xi)Oe[xr]=ko[xr];Oe.v=0,Oe.jam=!0,Oe.jamBy=pr}}}{let fr=Oe.path[Oe.i];Oe.y=ol(fr,Oe.d/fr.len)}Do.compose(_o.set(Oe.x,Oe.y,Oe.z),di.setFromAxisAngle(Ho,Oe.ang),ci.setScalar(1.08)),Oe.kind.mesh.setMatrixAt(Oe.slot,Do)}for(let Oe of Object.values(Ai))Oe.mesh.instanceMatrix.needsUpdate=!0;oo.seconds+=O;let Lt=new Set;for(let Oe=0;Oe<$a.length;Oe++)for(let At=Oe+1;At<$a.length;At++){let Qt=$a[Oe],er=$a[At];if(!Qt.path||!er.path)continue;let ar=er.x-Qt.x,ir=er.z-Qt.z;if(Math.abs(ar)>12||Math.abs(ir)>12)continue;let ur=Math.abs(Qt.ux*er.ux+Qt.uz*er.uz)>0.7;if(ur?Math.abs(ar*Qt.ux+ir*Qt.uz)<(Qt.kind.len+er.kind.len)/2-0.3&&Math.abs(ar*Qt.uz-ir*Qt.ux)<Qt.kind.half+er.kind.half-0.25:Math.hypot(ar,ir)<2.1){let Qn=Oe+"-"+At;if(Lt.add(Qn),!oo.hitPairs.has(Qn))oo.hits++,oo.log.push([Qt.ux*er.ux+Qt.uz*er.uz>0.7?"same":ur?"opposite":"cross",Qt.path[Qt.i]===er.path[er.i]?"one edge":"two edges",Math.round(Qt.x),Math.round(Qt.z),Qt.path[Qt.i].road.n||Qt.path[Qt.i].road.k,er.path[er.i].road.n||er.path[er.i].road.k,Qt.lane,er.lane,+Qt.v.toFixed(1),+er.v.toFixed(1),Qt.jam+"/"+er.jam,Qt.kind.n+"/"+er.kind.n,Math.round(Qt.d)+"/"+Math.round(Qt.path[Qt.i].len)+" "+Math.round(er.d)+"/"+Math.round(er.path[er.i].len),Qt.brake+"/"+er.brake])}}oo.hitPairs=Lt}var Fo=new W;{let O=new M({color:1779232}),Te=new M({color:16054004});Fo.add(new d(new _(5,1.8,7),Te)),Fo.rotors=[];for(let[se,ze]of[[6,6],[-6,6],[6,-6],[-6,-6]]){let Lt=new d(new _(0.9,0.6,8.6),O);Lt.position.set(se/2,0.2,ze/2),Lt.rotation.y=Math.atan2(se,ze),Fo.add(Lt);let Oe=new d(new _(7,0.15,0.7),O);Oe.position.set(se,1.2,ze),Fo.add(Oe),Fo.rotors.push(Oe)}Fo.scale.setScalar(0.16),Fo.visible=!1,Pa.add(Fo)}var Ji=new d(new Bt(3.4,4,40).rotateX(-Math.PI/2),new A({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:g}));Ji.renderOrder=-1;Ji.visible=!1;Pa.add(Ji);var ml=0,vo=(O)=>{let Te=Ha("#toast");Te.textContent=O,Te.hidden=!1,ml=performance.now()+3200};function cd(O){if(ml&&O>ml)Ha("#toast").hidden=!0,ml=0}var Hi=[],Nr,Gs=null,hl=null;function pd(O){Nr=O}function $o(O,Te,se){if(O.path=Te&&Te.length?Te:null,O.i=0,O.goal=O.path?se||null:null,O===Nr)df()}function df(){hl=null;let O=Nr.path&&Nr.path[Nr.path.length-1];if(bi.visible=Is.visible=!!O,O)bi.position.set(O.b.x,0,O.b.z),Is.position.set(O.b.x,4.5,O.b.z),Is.element.textContent=Nr.goal?"ไป "+Nr.goal:"ไปตรงนี้"}function md(){if(hl=Nr.path,Gs)Pa.remove(Gs),Gs.geometry.dispose(),Gs=null;if(!Nr.path)return;let O=[];for(let Te of Nr.path.slice(Nr.i))Mi(O,Te.a.x,Te.a.z,Te.b.x,Te.b.z,0.35);Gs=Zo(O,2850281,29)}function ki(O){for(let Te=0;Te<5;Te++){let se=O===Nr&&Hi.length?qo(Hi):null,ze=se?se.node:qo(sl);if(ze===O.node)continue;let Lt=So(O.node,ze,O.mode==="bike"?"bike":"walk");if(Lt&&Lt.length>1&&(O===Nr||mi(Lt)<900))return $o(O,Lt,se&&se.n)}}function gi(O,Te,se){let ze=Uo(O,Te);if(Nr.node=Uo(Nr.x,Nr.z),ze===Nr.node)return vo(se?"อยู่ที่ "+se+" แล้ว":"อยู่ตรงนี้แล้ว");let Lt=So(Nr.node,ze,Nr.mode==="bike"?"bike":"walk");if(!Lt)return vo("ไปตรงนั้นไม่ได้ ไม่มีทางเดินในแผนที่");Nr.auto=!0,Ri(!1),$o(Nr,Lt,se),vo(`${se?"ไป "+se:"ไปตรงนั้น"} · ${Math.round(mi(Lt))} ม.`)}function Ri(O){ia.tour=O;let Te=Ha("#tour");if(Te.classList.toggle("on",O),Te.setAttribute("aria-pressed",String(O)),O){if(Nr.auto=!0,Nr.node=Uo(Nr.x,Nr.z),!Nr.path)ki(Nr)}}{let O=new Set;for(let At of _a.places){if(Math.hypot(At.at[0],At.at[1])>620)continue;let Qt=Xa(At.at[0],At.at[1],90,mo);if(!Qt)continue;let er=Math.hypot(Qt.seg.a.x-At.at[0],Qt.seg.a.z-At.at[1])<Math.hypot(Qt.seg.b.x-At.at[0],Qt.seg.b.z-At.at[1])?Qt.seg.a:Qt.seg.b;if(!O.has(er))O.add(er),Hi.push({n:At.n,k:At.k,node:er,at:At.at})}let Te=_a.places.find((At)=>At.k==="ours"),se=Te&&Xa(Te.at[0],Te.at[1],60,mo)||Xa(-6,-34,120,(At)=>mo(At)&&At.road.n==="ถนนนครสวรรค์")||Xa(0,0,120,mo),ze=of(se.seg.a,"walk",0);ze.x=se.x+se.seg.uz*(se.seg.road.w/2+1.3),ze.z=se.z-se.seg.ux*(se.seg.road.w/2+1.3);let Lt=sl.filter((At)=>Math.hypot(At.x-ze.x,At.z-ze.z)<420),Oe=["walk","bike","walk","run","walk","bike","walk"];for(let At=1;At<(Di?10:17);At++)of(qo(Lt),Oe[At%Oe.length],At);Nr=ze}var zs=Nr.ang;function Vs(O){zs=O}function xl(O){if(Nr&&Nr!==O){if(Nr.auto=!0,Nr.person.g.visible=!0,!Nr.path)Nr.node=Uo(Nr.x,Nr.z),ki(Nr)}if(pd(O),O.dist=0,ia.car=null,zs=O.ang,ia.view==="car")ia.view="follow";ho(ia.view),df(),_i()}function _i(){for(let O of document.querySelectorAll("#modes button[data-mode]"))O.classList.toggle("on",O.dataset.mode===Nr.mode);for(let O of document.querySelectorAll("#views button"))O.classList.toggle("on",O.dataset.view===(ia.view==="drone"?"follow":ia.view));for(let O of document.querySelectorAll("#speed button"))O.classList.toggle("on",+O.dataset.speed===ia.speed)}var cf={follow:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(O,Te)=>to.set(-O*9.5,3.6,-Te*9.5)},eye:{min:0.4,max:0.4,lo:0.25,hi:0.66,y:2.02,off:(O,Te)=>to.set(-O*0.4,0.02,-Te*0.4)},map:{min:90,max:1700,lo:0.02,hi:0.47,y:0,off:()=>to.set(110,400,300)},car:{min:12,max:500,lo:0.08,hi:0.488,y:1.4,off:(O,Te)=>to.set(-O*30,19,-Te*30)},drone:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(O,Te)=>{for(let se of[0,0.8,-0.8,1.6,-1.6,2.4,-2.4,Math.PI]){let ze=Math.cos(se),Lt=Math.sin(se),Oe=-(O*ze+Te*Lt)*20,At=-(Te*ze-O*Lt)*20,Qt=!0;for(let er of[0.12,0.25,0.4,0.55,0.7,0.85,1]){let ar=No(Nr.x+Oe*er,Nr.z+At*er);if(ar&&ar.hh+0.6>2+15*er){Qt=!1;break}}if(Qt)return to.set(Oe,15,At)}return to.set(-O*5,30,-Te*5)}}};function ho(O){ia.view=O,ia.settle=1.4;let Te=cf[O];if(Oa.minDistance=Te.min,Oa.maxDistance=Te.max,Oa.minPolarAngle=Math.PI*Te.lo,Oa.maxPolarAngle=Math.PI*Te.hi,Oa.enableZoom=O!=="eye",Oa.rotateSpeed=O==="eye"?-0.45:0.9,O!=="car")ia.car=null;for(let se of Io){let ze=O==="eye"&&se===Nr||se===zr.rider;se.person.g.visible=!ze,se.bike.g.traverse((Lt)=>{if(Lt.isMesh)Lt.visible=!ze})}_i()}function gl(O){ia.car=O,zs=O.ang,ho("car"),vo(`โดรนตาม${O.kind.n}คันนี้ (รถสมมติ)`)}for(let O of document.querySelectorAll("#views button"))O.onclick=()=>ho(O.dataset.view);function hd(O,Te){let se=Te>0?"roomL":"roomR";if(O[se]!==void 0)return O[se];let ze=O.road.w/2+2,Lt=0;for(let Oe=0.4;Oe<=ze+0.01;Oe+=0.4){let At=!0;for(let Qt=0;Qt<=O.len&&At;Qt+=2)if(No(O.a.x+O.ux*Qt+O.uz*Oe*Te,O.a.z+O.uz*Qt-O.ux*Oe*Te))At=!1;if(At&&No(O.b.x+O.uz*Oe*Te,O.b.z-O.ux*Oe*Te))At=!1;if(!At)break;Lt=Oe}return O[se]=Math.max(0,Lt-0.5)}function pf(O,Te){if(!O.path){if(O.v=0,O!==Nr||ia.tour){if((O.wait-=Te)<0)O.wait=1.5+Xo()*3,ki(O)}return}let se=O.path[O.i],ze=se.road.w/2,Lt=se.road.c?(O.mode==="bike"?Math.max(ze-0.9,0):ze+1.3)+O.jit*0.5:O.jit*0.5,Oe=za(Lt,-hd(se,-1),hd(se,1)),At=se.b.x+se.uz*Oe,Qt=se.b.z-se.ux*Oe,er=At-O.x,ar=Qt-O.z,ir=Math.hypot(er,ar),ur=li(Math.atan2(er,ar)-O.ang),$n=af[O.mode]*(Math.abs(ur)>1.1?0.35:1),Qn=Math.min($n*Te,ir);O.ang+=za(ur,-5*Te,5*Te);let sr=O.x+Math.sin(O.ang)*Qn,cr=O.z+Math.cos(O.ang)*Qn;if(!jo(sr,cr)){let tr=za(((O.x-se.a.x)*se.ux+(O.z-se.a.z)*se.uz+Qn)/se.len,0,1),Kn=se.a.x+(se.b.x-se.a.x)*tr,fr=se.a.z+(se.b.z-se.a.z)*tr,gr=Math.hypot(Kn-O.x,fr-O.z)||1,pr=Math.min(1,(Qn+0.02)/gr);if(sr=O.x+(Kn-O.x)*pr,cr=O.z+(fr-O.z)*pr,!jo(sr,cr)){let xr=Xa(O.x,O.z,30,mo);if(xr){let _r=Math.hypot(xr.x-O.x,xr.z-O.z)||1,zn=Math.min(1,(Qn+0.02)/_r);sr=O.x+(xr.x-O.x)*zn,cr=O.z+(xr.z-O.z)*zn}}O.ang+=za(li(Math.atan2(Kn-O.x,fr-O.z)-O.ang),-5*Te,5*Te)}if(!jo(sr,cr)){if(O.wallT=(O.wallT||0)+Te,sr=O.x,cr=O.z,O.wallT>2){let tr=Xa(O.x,O.z,40,mo);if(tr)sr=tr.x,cr=tr.z;O.wallT=0}}else O.wallT=0;if(O.x=sr,O.z=cr,O.v=$n,O.dist+=Qn,ir<Math.max(1.2,Qn*1.6)){if(O.node=se.b,++O.i>=O.path.length){let tr=O.goal;if($o(O,null),O.wait=2+Xo()*2,O===Nr)vo(tr?"ถึงแล้ว: "+tr:"ถึงแล้ว")}}}function xd(O,Te,se,ze){if(!jo(O.x,O.z)){let ir=Xa(O.x,O.z,80,mo);if(ir)O.x=ir.x,O.z=ir.z}O.ang-=ze*2.3*Te;let Lt=af[Co.run&&O.mode==="walk"?"run":O.mode]*(se>=0?se:se*0.5),Oe=O.x+Math.sin(O.ang)*Lt*Te,At=O.z+Math.cos(O.ang)*Lt*Te,{x:Qt,z:er}=O;if(jo(Oe,At))O.x=Oe,O.z=At;else if(jo(Oe,O.z))O.x=Oe;else if(jo(O.x,At))O.z=At;let ar=Math.hypot(O.x-Qt,O.z-er);O.v=Te?ar/Te:0,O.dist+=ar}var ii=_a.transit||{},Fa=ii.bus;{let O=(Te,se,ze,Lt)=>{let Oe=[];for(let At of Te)for(let Qt=0;Qt+1<At.length;Qt++)Mi(Oe,At[Qt][0],At[Qt][1],At[Qt+1][0],At[Qt+1][1],ze);if(Oe.length)Zo(Oe,se,Lt)};if(O(ii.rail||[],7036239,0.5,26),O(ii.subway||[],1986460,0.9,27),Fa)O([Fa.line],15764004,0.7,28),Fa.stops.forEach((Te,se)=>Ti(`ป้ายสาย ${Fa.ref}${Te.n?" · "+Te.n:""}`,"l-bus",Te.at[0],4.2,Te.at[1],se===0||se===Fa.stops.length-1?900:260));for(let Te of ii.piers||[])Ti(Te.n,"l-pier",Te.at[0],3.2,Te.at[1],260)}function Jx(){if(!Fa||Fa.stops.length<2)return!1;let O=($n,Qn)=>{let sr=null,cr=1000000000000000000;for(let tr of pi){let Kn=(tr.x-$n)**2+(tr.z-Qn)**2;if(Kn<cr)cr=Kn,sr=tr}return sr},Te=[];for(let $n of Fa.line){let Qn=O($n[0],$n[1]);if(Te[Te.length-1]!==Qn)Te.push(Qn)}let se=[];for(let $n=0;$n+1<Te.length;$n++){let Qn=Te[$n].car.find((cr)=>cr.b===Te[$n+1]),sr=Qn?[Qn]:So(Te[$n],Te[$n+1],"car");if(!sr)return!1;se.push(...sr)}if(!se.length)return!1;zr.path=se,zr.cum=[0];for(let $n of se)zr.cum.push(zr.cum[zr.cum.length-1]+$n.len);zr.total=zr.cum[se.length],zr.bus=$a.find(($n)=>$n.kind===Ai.bus)||$a[0];let ze=(ii.stations||[]).find(($n)=>$n.k==="subway"&&$n.n.includes("หัวลำโพง")),Lt=Fa.stops[0],Oe=Fa.stops[Fa.stops.length-1],At=_a.places.find(($n)=>$n.k==="ours");if(!ze||!At)return!1;let Qt=(ii.exits||[]).filter(($n)=>Math.hypot($n.at[0]-ze.at[0],$n.at[1]-ze.at[1])<300).sort(($n,Qn)=>Math.hypot($n.at[0]-Lt.at[0],$n.at[1]-Lt.at[1])-Math.hypot(Qn.at[0]-Lt.at[0],Qn.at[1]-Lt.at[1]))[0]||ze,er=($n)=>{let Qn=Xa($n[0],$n[1],120,mo);return Qn?Math.hypot(Qn.seg.a.x-$n[0],Qn.seg.a.z-$n[1])<Math.hypot(Qn.seg.b.x-$n[0],Qn.seg.b.z-$n[1])?Qn.seg.a:Qn.seg.b:Uo($n[0],$n[1])};Object.assign(zr,{from:er(Qt.at),board:er(Lt.at),off:er(Oe.at),shop:er(At.at),exit:Qt,a:Lt,b:Oe,shopName:At.n});let ar=So(zr.from,zr.board,"walk"),ir=zr.off===zr.shop?[]:So(zr.off,zr.shop,"walk");if(!ar||!ir)return!1;zr.w1=Math.round(mi(ar)),zr.w2=Math.round(mi(ir));let ur=So(zr.from,zr.shop,"walk");return zr.walkAll=ur?Math.round(mi(ur)):0,!0}var mf=Jx(),ss=(O)=>{zr.steps.forEach((Te,se)=>Te.classList.toggle("on",se===O))};function eg(){let O=zr.bus,Te=zr.path[0],se=Math.min(1,Te.len/2),ze=ks(Te,0),Lt=Te.a.x+Te.ux*se+Te.uz*ze,Oe=Te.a.z+Te.uz*se-Te.ux*ze;if($a.some((At)=>At!==O&&At.path&&Math.hypot(At.x-Lt,At.z-Oe)<14))return!1;return Object.assign(O,{path:zr.path,i:0,d:se,lane:0,off:ze,node:Te.a,v:0,passing:null,backing:0,giveT:0,jam:!1,stuckT:0,odoMark:O.odo||0}),Bi(O),O.x=O.ix,O.z=O.iz,O.ang=Math.atan2(O.ux,O.uz),O.kind.mesh.setColorAt(O.slot,new r(16773320)),O.kind.mesh.instanceColor.needsUpdate=!0,!0}function _l(O,Te,se){let ze=zr.rider||Nr,Lt=Xa(O,Te,120,mo),Oe=Lt?Math.hypot(Lt.seg.a.x-O,Lt.seg.a.z-Te)<Math.hypot(Lt.seg.b.x-O,Lt.seg.b.z-Te)?Lt.seg.a:Lt.seg.b:Uo(O,Te);if(ze.x=Oe.x,ze.z=Oe.z,ze.node=Oe,zr.rider=null,$i.element.textContent="ตัวเรา",ho(ia.car===zr.bus||ia.view==="car"?"follow":ia.view),se)se()}function Sl(){if(!mf||!Fa)return vo("ยังหาเส้นทางขนส่งสาธารณะจากแผนที่ไม่ได้");if(zr.rider)_l(zr.lx,zr.lz);Ri(!1),ia.car=null,Nr.mode="walk",_i(),Nr.x=zr.from.x,Nr.z=zr.from.z,Nr.node=zr.from,Nr.auto=!0,zr.who=Nr,zr.next=1,$o(Nr,So(zr.from,zr.board,"walk"),`ป้ายรถเมล์สาย ${Fa.ref}`),ho("follow"),ia.settle=0,zr.stage="walk1",ss(0),vo(`ออกจาก MRT หัวลำโพง เดิน ${zr.w1} ม. ไปป้ายรถเมล์สาย ${Fa.ref}`)}function hf(O){if(zr.stage==="off"||zr.stage==="done")return;let Te=zr.bus;if(Nr!==zr.who||!Nr.auto||zr.rider&&Nr.path){if(zr.rider)_l(zr.lx,zr.lz);zr.stage="off",ss(-1);return}if(zr.stage==="walk1"&&!Nr.path)zr.stage="wait",vo(`ถึงป้ายแล้ว รอรถเมล์สาย ${Fa.ref}`);if(zr.stage==="wait"&&eg())zr.stage="ride",zr.rider=Nr,zr.lx=Te.x,zr.lz=Te.z,ia.car=Te,Vs(Te.ang),Te.holdUntil=O+3000,ss(1),ho("car"),$i.element.textContent=`เราอยู่บนรถเมล์สาย ${Fa.ref}`,vo(`ขึ้นรถเมล์สาย ${Fa.ref} นั่ง ${Fa.len.toLocaleString("en")} ม.`);if(zr.stage==="ride"){if(Te.path!==zr.path)return _l(zr.lx,zr.lz,()=>{zr.stage="walk2",ss(2),gi(zr.shop.x,zr.shop.z,zr.shopName),Nr.auto=!0});Nr.x=zr.lx=Te.x,Nr.z=zr.lz=Te.z,Nr.y=Te.y||0,Nr.ang=Te.ang;let se=zr.cum[Te.i]+Te.d,ze=Fa.stops[zr.next];if(ze&&zr.next<Fa.stops.length-1&&se>=ze.s-6)Te.holdUntil=O+3500,zr.next++,vo(`จอดป้าย ${ze.n||"(ไม่มีชื่อในแผนที่)"}`);if(se>=Math.min(zr.total-2,zr.b.s-4))_l(zr.b.at[0],zr.b.at[1],()=>{Te.holdUntil=O+3000,zr.stage="walk2",ss(2),gi(zr.shop.x,zr.shop.z,zr.shopName),Nr.auto=!0})}else if(zr.stage==="walk2"&&!Nr.path)zr.stage="done",ss(3),vo("ถึงร้านแล้ว")}Ha("#e-stat").textContent=(Ei.kind==="wasm"?`ตัวหาเส้นทางของคนและรถทำงานด้วย WebAssembly (engine.wasm ${Ei.bytes.toLocaleString("en")} ไบต์) `:"ตัวหาเส้นทางทำงานด้วย JavaScript (โหลด WebAssembly ไม่ได้) ")+"ภาพ 3D วาด"+(ni.kind==="webgpu"?"ด้วย WebGPU":ni.why?`ด้วย WebGL (ขอ WebGPU แล้วไม่ได้: ${ni.why})`:"ด้วย WebGL");Ha("#h-stat").textContent=`ตึกในภาพ ${_a.stats.buildings.toLocaleString("en")} หลัง มีความสูงจริงในแผนที่ ${_a.stats.height_known.toLocaleString("en")} หลัง ที่เหลือเป็นค่าสมมติ สีตึกและหน้าต่างก็สมมติ`;Ha("#w-stat").textContent=`สถานที่ราชการ โรงเรียน โรงพยาบาล และเขตทหาร แสดงเป็นตึกบนแผนที่สาธารณะเท่านั้น ทางภายในและทางส่วนบุคคล ${_a.stats.ways_shut.toLocaleString("en")} เส้นวาดไว้ให้เห็น แต่ตัวการ์ตูนและรถไม่เข้าไป`;{let O={market:"store",ours:"store",place_of_worship:"landmark",park:"trees"},Te=[];for(let ze of Hi){if(ze.k==="government"||ze.k==="school")continue;let Lt=ze.node===Nr.node?[]:So(Nr.node,ze.node,"walk");if(Lt)Te.push({p:ze,m:mi(Lt)})}let se=(ze)=>ze.k==="ours"?2:ze.n==="ตลาดนางเลิ้ง"?1:0;Te.sort((ze,Lt)=>se(Lt.p)-se(ze.p)||ze.m-Lt.m);for(let{p:ze,m:Lt}of Te.slice(0,9)){let Oe=document.createElement("button");Oe.innerHTML=`<i data-lucide="${O[ze.k]||"map-pin"}"></i><span></span><small>${Math.round(Lt/10)*10} ม.</small>`,Oe.querySelector("span").textContent=ze.n,Oe.onclick=()=>{if(gi(ze.node.x,ze.node.z,ze.n),ia.view==="car")ho("follow")},Ha("#goto").appendChild(Oe)}if(mf&&Fa){let ze=(er)=>er>=1000?(er/1000).toFixed(1)+" กม.":er+" ม.",Lt=(er,ar)=>Math.max(1,Math.round(er/(ar*1000/60))),Oe=zr.exit.ref?`ทางออก ${zr.exit.ref}`:"ทางออกที่ใกล้ป้ายที่สุด",At=(er)=>er.n?`ป้าย “${er.n}”`:"ป้ายที่ไม่มีชื่อในแผนที่",Qt=[["เดิน",`MRT หัวลำโพง (${Oe}) ไป${At(zr.a)}`,`${ze(zr.w1)} · ราว ${Lt(zr.w1,4.5)} นาที`],["รถเมล์",`สาย ${Fa.ref} ${Fa.name.includes("วนซ้าย")?"(วนซ้าย)":""} ผ่าน ${Fa.stops.length-2} ป้าย`,`${ze(Fa.len)} · ราว ${Lt(Fa.len,12)} นาที`],["เดิน",`ลง${At(zr.b)} เดินเข้าร้าน`,`${ze(zr.w2)} · ราว ${Lt(zr.w2,4.5)} นาที`],["ถึง",zr.shopName,""]];for(let[er,ar,ir]of Qt){let ur=document.createElement("li");ur.innerHTML="<b></b><span></span><small></small>",ur.children[0].textContent=er,ur.children[1].textContent=ar,ur.children[2].textContent=ir,Ha("#trip-steps").appendChild(ur),zr.steps.push(ur)}if(zr.walkAll)Ha("#trip-walk").textContent=`เทียบ: เดินอย่างเดียวจาก MRT หัวลำโพงถึงร้าน ${ze(zr.walkAll)} ราว ${Lt(zr.walkAll,4.5)} นาที`;Ha("#trip-go").onclick=Sl}else Ha("#trip").hidden=!0;us(Hl)}function Gi(O){if(Nr.mode=O,_i(),Nr.auto&&Nr.path){let Te=Nr.path[Nr.path.length-1],se=Nr.goal;Nr.node=Uo(Nr.x,Nr.z);let ze=So(Nr.node,Te.b,O==="bike"?"bike":"walk");if(ze)$o(Nr,ze,se)}}for(let O of document.querySelectorAll("#modes button[data-mode]"))O.onclick=()=>Gi(O.dataset.mode);for(let O of document.querySelectorAll("#speed button"))O.onclick=()=>{ia.speed=+O.dataset.speed,_i()};Ha("#tour").onclick=()=>{if(Ri(!ia.tour),!ia.tour)$o(Nr,null),Nr.auto=!1};var gd=new Ts,tg=new U(Ho,0),_d=new n;function vl(O,Te){let se=ri.getBoundingClientRect(),ze=null,Lt=1e9,Oe=(At,Qt,er,ar,ir,ur)=>{if(Ni.set(er,ar,ir).project(eo),Ni.z>1)return;let $n=Math.hypot((Ni.x*0.5+0.5)*se.width+se.left-O,(-Ni.y*0.5+0.5)*se.height+se.top-Te);if($n<ur&&$n<Lt)Lt=$n,ze={kind:At,obj:Qt}};for(let At of Io)if(At!==Nr||ia.view==="car")Oe("actor",At,At.x,1.2,At.z,30),Oe("actor",At,At.x,2.2,At.z,30);for(let At of $a)if(At.path)Oe("car",At,At.x,1,At.z,30);return ze}function xf(O,Te){let se=ri.getBoundingClientRect();return _d.set((O-se.left)/se.width*2-1,-((Te-se.top)/se.height)*2+1),gd.setFromCamera(_d,eo),gd.ray.intersectPlane(tg,new e)}var Ci=null;ri.addEventListener("pointerdown",(O)=>{ia.settle=0,ia.drag=!0,Ci=[O.clientX,O.clientY,performance.now()]});ri.addEventListener("pointerup",(O)=>{if(ia.drag=!1,!Ci)return;if(O.button!==0){Ci=null;return}let Te=Math.hypot(O.clientX-Ci[0],O.clientY-Ci[1])<7&&performance.now()-Ci[2]<600;if(Ci=null,!Te)return;let se=vl(O.clientX,O.clientY);if(se)return se.kind==="car"?gl(se.obj):(xl(se.obj),vo("เปลี่ยนมาเป็นตัวนี้แล้ว"));let ze=xf(O.clientX,O.clientY);if(ze&&qi(ze.x,ze.z)&&ze.distanceTo(eo.position)<1800){if(ia.view==="car")ho("follow");gi(ze.x,ze.z)}});ri.addEventListener("pointercancel",()=>{ia.drag=!1,Ci=null});ri.addEventListener("pointermove",(O)=>{if(!ia.drag&&O.pointerType==="mouse")ri.style.cursor=vl(O.clientX,O.clientY)?"pointer":"grab"});ri.addEventListener("wheel",()=>{ia.settle=0},{passive:!0});var ng={KeyW:1,ArrowUp:1,KeyS:1,ArrowDown:1,KeyA:1,ArrowLeft:1,KeyD:1,ArrowRight:1};addEventListener("keydown",(O)=>{if(O.metaKey||O.ctrlKey||O.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(O.target.tagName))return;if(ng[O.code])Po.add(O.code),O.preventDefault();else if(O.code==="Digit1")Gi("walk");else if(O.code==="Digit2")Gi("run");else if(O.code==="Digit3")Gi("bike");else if(O.code==="KeyV")ho({follow:"eye",eye:"map",map:"follow",car:"follow"}[ia.view])});addEventListener("keyup",(O)=>Po.delete(O.code));addEventListener("blur",()=>Po.clear());{let O=Ha("#stick"),Te=O.firstElementChild,se=null,ze=(cr)=>{let tr=O.getBoundingClientRect(),Kn=tr.width/2,fr=(cr.clientX-tr.left-Kn)/Kn,gr=(cr.clientY-tr.top-Kn)/Kn,pr=Math.hypot(fr,gr);if(pr>1)fr/=pr,gr/=pr;Te.style.transform=`translate(${fr*Kn*0.6}px, ${gr*Kn*0.6}px)`,Co.t=Math.abs(fr)<0.18?0:fr,Co.f=Math.abs(gr)<0.18?0:-gr,Co.run=pr>=0.95&&Co.f>0.5,O.classList.toggle("run",Co.run)},Lt=()=>{se=null,Co.f=Co.t=0,Co.run=!1,Te.style.transform="",O.classList.remove("run")};O.addEventListener("pointerdown",(cr)=>{se=cr.pointerId,O.setPointerCapture(se),ze(cr),cr.preventDefault()}),O.addEventListener("pointermove",(cr)=>{if(cr.pointerId===se)ze(cr)}),O.addEventListener("pointerup",Lt),O.addEventListener("pointercancel",Lt);let Oe=Ha("#look"),At=Oe.firstElementChild,Qt=new ln,er=null,ar=0,ir=0,ur=0,$n=0,Qn=(cr,tr)=>{Qt.setFromVector3(to.copy(ja.position).sub(Oa.target)),Qt.theta-=cr*0.008,Qt.phi=za(Qt.phi-tr*0.006,Oa.minPolarAngle,Oa.maxPolarAngle),ja.position.setFromSpherical(Qt).add(Oa.target),ia.settle=0};Oe.addEventListener("pointerdown",(cr)=>{er=cr.pointerId,Oe.setPointerCapture(er),ar=ur=cr.clientX,ir=$n=cr.clientY,ia.drag=!0,cr.preventDefault()}),Oe.addEventListener("pointermove",(cr)=>{if(cr.pointerId!==er)return;Qn((cr.clientX-ar)*(ia.view==="eye"?-0.5:1),cr.clientY-ir),ar=cr.clientX,ir=cr.clientY;let tr=Oe.clientWidth/2,Kn=za((ar-ur)/tr,-1,1),fr=za((ir-$n)/tr,-1,1);At.style.transform=`translate(${Kn*tr*0.6}px, ${fr*tr*0.6}px)`});let sr=()=>{er=null,ia.drag=!1,At.style.transform=""};Oe.addEventListener("pointerup",sr),Oe.addEventListener("pointercancel",sr)}var Ws=Ha("#mini"),ka=Ws.getContext("2d"),gf=60-Bo[0],_f=60-Bo[1],zi=document.createElement("canvas");{zi.width=Bo[2]-Bo[0]+120,zi.height=Bo[3]-Bo[1]+120;let O=zi.getContext("2d");O.fillStyle="#e8ebe2",O.fillRect(0,0,zi.width,zi.height),O.translate(gf,_f);let Te=(ze,Lt)=>{O.fillStyle=Lt;for(let Oe of ze)O.beginPath(),Oe.forEach((At,Qt)=>Qt?O.lineTo(At[0],At[1]):O.moveTo(At[0],At[1])),O.closePath(),O.fill()},se=(ze,Lt,Oe)=>{O.strokeStyle=Lt,O.lineCap=O.lineJoin="round";for(let At of ze)O.lineWidth=Oe||At.w,O.beginPath(),At.p.forEach((Qt,er)=>er?O.lineTo(Qt[0],Qt[1]):O.moveTo(Qt[0],Qt[1])),O.stroke()};Te(_a.grounds.filter((ze)=>ze.c==="g").map((ze)=>ze.p).concat(_a.parks),"#bcdba6"),Te(_a.water.map((ze)=>ze.p),"#6fb3c8"),se(_a.canals.filter((ze)=>ze.k==="canal"||ze.k==="river"),"#6fb3c8",14),Te(_a.buildings.map((ze)=>ze.p),"#cfc9bc"),se(bs,"#f7f4ea",3),se(ti,"#ffffff"),se(ti.filter((ze)=>fi.test(ze.k)),"#f3d98a")}{let O=zi.getContext("2d");O.setTransform(1,0,0,1,gf,_f),O.lineCap=O.lineJoin="round";let Te=(se,ze,Lt,Oe)=>{O.strokeStyle=ze,O.lineWidth=Lt,O.setLineDash(Oe||[]);for(let At of se)O.beginPath(),At.forEach((Qt,er)=>er?O.lineTo(Qt[0],Qt[1]):O.moveTo(Qt[0],Qt[1])),O.stroke();O.setLineDash([])};if(Te(ii.rail||[],"#6b5d4f",2),Te(ii.subway||[],"#1e4f9c",5,[14,10]),Fa){Te([Fa.line],"#f08a24",6),O.fillStyle="#fff",O.strokeStyle="#f08a24",O.lineWidth=3;for(let se of Fa.stops)O.beginPath(),O.arc(se.at[0],se.at[1],7,0,7),O.fill(),O.stroke()}O.fillStyle="#1e4f9c";for(let se of ii.stations||[])O.beginPath(),O.arc(se.at[0],se.at[1],11,0,7),O.fill()}function vd(){let O=Math.min(devicePixelRatio,2),Te=Ws.clientWidth*O;if(!Te)return;if(Ws.width!==Te)Ws.width=Ws.height=Te;let se=ia.car||Nr,ze=ia.view==="map"?900:300,Lt=Te/ze,Oe=se.x+gf-ze/2,At=se.z+_f-ze/2;ka.fillStyle="#e8ebe2",ka.fillRect(0,0,Te,Te),ka.drawImage(zi,Oe,At,ze,ze,0,0,Te,Te);let Qt=(er,ar,ir)=>{ka.fillStyle=ir,ka.beginPath(),ka.arc((er.x-se.x+ze/2)*Lt,(er.z-se.z+ze/2)*Lt,ar*O,0,7),ka.fill()};for(let er of $a)if(er.path)Qt(er,2,"#4c5a52");for(let er of Io)if(er!==Nr)Qt(er,2.4,"#e5483b");if(Nr.path){ka.strokeStyle="#2b7de9",ka.lineWidth=2.5*O,ka.beginPath(),ka.moveTo((Nr.x-se.x+ze/2)*Lt,(Nr.z-se.z+ze/2)*Lt);for(let er of Nr.path.slice(Nr.i))ka.lineTo((er.b.x-se.x+ze/2)*Lt,(er.b.z-se.z+ze/2)*Lt);ka.stroke()}ka.save(),ka.translate((Nr.x-se.x+ze/2)*Lt,(Nr.z-se.z+ze/2)*Lt),ka.rotate(Math.atan2(Math.sin(Nr.ang),-Math.cos(Nr.ang))),ka.fillStyle="#1f5fbf",ka.strokeStyle="#fff",ka.lineWidth=2*O,ka.beginPath(),ka.moveTo(0,-8*O),ka.lineTo(6*O,6*O),ka.lineTo(0,3*O),ka.lineTo(-6*O,6*O),ka.closePath(),ka.stroke(),ka.fill(),ka.restore()}var Sd=0;function Ed(O){if(O-Sd<250)return;Sd=O;let Te=Xa(Nr.x,Nr.z,45,(Lt)=>Lt.road.n),se=_a.places.map((Lt)=>[Math.hypot(Lt.at[0]-Nr.x,Lt.at[1]-Nr.z),Lt.n]).sort((Lt,Oe)=>Lt[0]-Oe[0])[0],ze=[Te&&Te.seg.road.n,se&&se[0]<90&&"ใกล้"+se[1]].filter(Boolean).join(" · ")||"นางเลิ้ง";Ha("#where span").textContent=ze,Ha("#s-where").textContent=ze,Ha("#s-dist").textContent=Nr.dist<1000?Math.round(Nr.dist)+" ม.":(Nr.dist/1000).toFixed(2)+" กม.",Ha("#s-speed").textContent=(Nr.v*3.6).toFixed(1),cd(O)}var Td={frames:0};function bd(){let O=As.clientWidth,Te=As.clientHeight;if(!O||!Te)return;Yi.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(Iu/(O*Te)))),Yi.setSize(O,Te,!1),vi.setSize(O,Te),ja.aspect=O/Te,ja.fov=O<Te?68:55,ja.updateProjectionMatrix()}new ResizeObserver(bd).observe(As);bd();var rg=[[5000,"follow"]];ho("drone");{let O=rg.map(([se,ze])=>setTimeout(()=>{if(ho(ze),ze==="follow")Te()},se)),Te=()=>{if(O.forEach(clearTimeout),ia.view==="drone")ho("follow");for(let se of["pointerdown","keydown","wheel"])removeEventListener(se,Te,!0)};for(let se of["pointerdown","keydown","wheel"])addEventListener(se,Te,!0)}ki(Nr);if(Nr.path)Nr.ang=Math.atan2(Nr.path[0].ux,Nr.path[0].uz),Vs(Nr.ang);var El=performance.now(),Xs=1,Md=0,wi=0;function Sf(O){if(O-El<Fu){requestAnimationFrame(Sf);return}let Te=Math.min((O-El)/1000,0.05);El=O,Td.frames++;let se=Te*ia.speed,ze=O/1000,Lt=Co.f,Oe=Co.t;if(Po.has("KeyW")||Po.has("ArrowUp"))Lt+=1;if(Po.has("KeyS")||Po.has("ArrowDown"))Lt-=1;if(Po.has("KeyD")||Po.has("ArrowRight"))Oe+=1;if(Po.has("KeyA")||Po.has("ArrowLeft"))Oe-=1;if(Lt=za(Lt,-1,1),Oe=za(Oe,-1,1),(Lt||Oe)&&Nr.auto){if(Nr.auto=!1,Ri(!1),Nr.auto=!1,$o(Nr,null),ia.view==="car"||ia.view==="map")ho("follow")}for(let Qn of Io){if(Qn===zr.rider)continue;if(Qn===Nr&&!Qn.auto)xd(Qn,se,Lt,Oe);else pf(Qn,se);Qu(Qn,se)}if(wi+=se*1000,uf(se,wi),tf(wi),hf(wi),hl!==Nr.path)md();let At=ia.car||Nr,Qt=ja.position.distanceTo(Oa.target);if(Oi.position.set(Nr.x,Nr.y+0.06,Nr.z),Oi.scale.setScalar(za(Qt/14,1,40)),Oi.material.opacity=0.6+0.25*Math.sin(ze*4),$i.position.set(Nr.x,Nr.y+3.4+Qt/30,Nr.z),$i.visible=ia.view==="map"||ia.view==="car"||!!zr.rider,Oi.visible=!(zr.rider&&ia.car===zr.bus),bi.scale.setScalar(za(Qt/20,1,30)*(1+0.1*Math.sin(ze*5))),Ji.visible=Fo.visible=!!ia.car,ia.car){let Qn=ia.car;Ji.position.set(Qn.x,(Qn.y||0)+0.06,Qn.z),Fo.position.lerp(to.set(Qn.x-Math.sin(Qn.ang)*5,6.5+Math.sin(ze*1.7)*0.2,Qn.z-Math.cos(Qn.ang)*5),1-Math.exp(-Te/0.4)),Fo.rotation.y=Qn.ang;for(let sr of Fo.rotors)sr.rotation.y+=Te*38}let er=cf[ia.view];to.set(At.x,er.y+(ia.view==="map"?0:At.y||0),At.z).sub(Oa.target),ja.position.add(to),Oa.target.add(to);let ar=li(At.ang-zs);if(Vs(At.ang),ia.view!=="map"&&!ia.drag)to.copy(ja.position).sub(Oa.target).applyAxisAngle(Ho,ar),ja.position.copy(Oa.target).add(to);if(ia.settle>0){ia.settle-=Te;let Qn=er.off(Math.sin(At.ang),Math.cos(At.ang)).add(Oa.target);ja.position.lerp(Qn,1-Math.exp(-Te/0.22))}Oa.update(),eo.copy(ja);let ir=1;if(ia.view==="follow"||ia.view==="car"||ia.view==="drone"){to.copy(ja.position).sub(Oa.target),ir=0.25;for(let Qn of[1,0.85,0.7,0.56,0.44,0.34]){let sr=No(Oa.target.x+to.x*Qn,Oa.target.z+to.z*Qn);if(!sr||Oa.target.y+to.y*Qn>sr.hh+0.6){ir=Qn;break}}}if(Xs+=(ir-Xs)*(ir<Xs?0.45:0.06),Xs<0.995)eo.position.copy(Oa.target).add(to.copy(ja.position).sub(Oa.target).multiplyScalar(Xs));let ur=za(Qt/45,0.12,25);if(Math.abs(ur/eo.near-1)>0.1||eo.aspect!==ja.aspect)ja.near=ur,ja.updateProjectionMatrix();eo.near=ja.near,eo.updateProjectionMatrix(),eo.updateMatrixWorld(),Pa.fog.near=Math.max(140,Qt*1.3),Pa.fog.far=Math.max(1500,Qt*5),Hu.position.set(eo.position.x,0,eo.position.z);let $n=za(Qt*2.4,70,480);if(Math.abs($n/Md-1)>0.12){Md=$n;let Qn=yo.shadow.camera;Qn.left=Qn.bottom=-$n,Qn.right=Qn.top=$n,Qn.updateProjectionMatrix(),Ui.scale.set($n*2.2,1,$n*2.2)}yo.target.position.set(At.x,0,At.z),yo.position.copy(yo.target.position).addScaledVector(Bu,600),Ui.position.set(At.x,0.03,At.z),ni.draw(Pa,eo),vi.render(Pa,eo),$u(O),vd(),Ed(O),requestAnimationFrame(Sf)}_i();ps.remove();requestAnimationFrame(Sf);function ag(O,Te=0.05){for(let se=0;se<O/Te;se++){wi+=Te*1000;for(let ze of Io){if(ze===zr.rider)continue;if(pf(ze,Te),oo.walkSteps++,No(ze.x,ze.z)&&!(Xa(ze.x,ze.z,3,mo)&&ai.d<=1.6)){if(oo.inWall++,oo.walls.length<30){let Lt=ze.path&&ze.path[ze.i];oo.walls.push([ze.id,ze.mode,+ze.x.toFixed(1),+ze.z.toFixed(1),Lt?Lt.road.k+" "+Lt.road.n+" w"+Lt.road.w+" len"+Math.round(Lt.len):"no path",Xa(ze.x,ze.z,30,mo)?+ai.d.toFixed(1):-1,jo(ze.x,ze.z)])}}}uf(Te,wi),hf(wi)}return El=performance.now(),{...oo,hitPairs:oo.hitPairs.size}}var og={gpu:{kind:ni.kind,why:ni.why},stats:Td,renderer:Yi,trip:zr,startTrip:Sl,get simNow(){return wi},soak:ag,heightAt:il,lightOf:Zi,sigOf:Cs,engine:Ei,routeJS:Jl,routeWasm:ll,nodeList:po,city:_a,state:ia,actors:Io,cars:$a,traffic:oo,errors:Vi,camera:ja,eyeCam:eo,controls:Oa,allowed:jo,inBuilding:No,nearSeg:Xa,nearestNode:Uo,route:So,pickAt:vl,groundAt:xf,goTo:gi,setHero:xl,setView:ho,setMode:Gi,setTour:Ri,rideWith:gl,placeNodes:Hi,keys:Po,joy:Co,KINDS:Ai,get hero(){return Nr}};window.demo=og;
