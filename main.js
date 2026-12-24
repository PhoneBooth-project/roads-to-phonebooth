import{Gt,re,Xe,jn,un,Jn,ie,Ye,te,J,m,p,B,G,fe,pe,me,ge,I,cn,dn,hn,fn,ae,pn,mn,gn,Ke,Ze,xn,_n,yn,vn,Sn,bn,Tn,Mn,wn,An,En,Cn,zt,Rn,Nn,Pn,Ln,es,ts,ns,N,Dn,Fn,Bn,In,ws,Un,On,Q,Y,Me,we,Ae,oe,je,g,Ee,xe,y,Vt,z,S,Ce,le,K,C,x,f,v,Ht,Wt,F,qt,$t,Je,Re,E,R,M,Ne,_e,P,ye,Qe,Pe,Le,De,Fe,Xt,Yt,Kt,Zt,et,tt,nt,st,rt,ve,it,at,ot,lt,ut,ct,dt,ht,ft,pt,mt,gt,xt,_t,yt,vt,St,bt,Tt,Mt,Se,wt,At,rs,Z,Et,jt,Jt,i,kn,Ct,Gn,be,He,zn,ue,Qt,Es,Be,is,as,Nt,s,t,h,or,Hn,W,Ie,Ue,Wn,n,U,e,l,a,A,u,ce,tn,qn,o,os,V,q,Pt,r,ls,Lt,X,Dt,Ft,c,b,O,Xn,T,d,de,ke,Ge,nn,ne,xs,L,sn,_s,_,Yn,H,ze,cs,ds,he,It,qe,ee,hs,rn,an,j,Ps,lr,$e,Ls,w,Us,Os,Ut,D,on,Ot,Ve,Zn,Ts,ln,Ms,kt}from"./main-3h5ga9aq.js";var Qf,Fl,il,Jf=(k,Te)=>{for(var[se,We,Rt]of Qf||[])for(var Oe=[k],Bt=globalThis,en=Bt.document,Qn,ir,tr,fr,sr;ir=Oe.pop();)if(!Fl[ir]&&(tr=We[ir])){Fl[ir]=1;for(fr=1;fr<tr.length;fr++)Oe.push(Rt[tr[fr]]);if(!Te&&ir!==k&&(Qn=en&&en.head)){if(il===void 0)il=(fr=en.querySelector("meta[property=csp-nonce]"))&&(fr.nonce||fr.getAttribute("nonce"))||"";if(sr=en.createElement("link"),sr.rel="modulepreload",sr.crossOrigin="",il)sr.nonce=il;sr.href=new Bt.URL(tr[0],se),Qn.appendChild(sr)}}},oc=(k,Te,se,We)=>{for(var Rt={},Oe=0;Oe<Te.length;Oe++)Rt[Te[Oe]]=se[Oe];(Qf||=[]).push([k,Rt,Te]),Fl||={},Jf(Te[We],1)};oc(import.meta.url,["xpdpa91s","e6tmyf3v","3h5ga9aq"],[["./main.js",2],["./webgpu-e6tmyf3v.js",2],["./main-3h5ga9aq.js"]],0);
var Rs="26.12.24-alpha.1810";function Eu(){let k=null,Te=!1,se=null,We=null;function Rt(Oe,Bt){We=k.requestAnimationFrame(Rt),se(Oe,Bt)}return{start:function(){if(Te===!0)return;if(se===null)return;if(k===null)return;We=k.requestAnimationFrame(Rt),Te=!0},stop:function(){if(k!==null)k.cancelAnimationFrame(We);Te=!1},setAnimationLoop:function(Oe){se=Oe},setContext:function(Oe){k=Oe}}}function pc(k){let Te=new WeakMap;function se(Qn,ir){let{array:tr,usage:fr}=Qn,sr=tr.byteLength,nr=k.createBuffer();k.bindBuffer(ir,nr),k.bufferData(ir,tr,fr),Qn.onUploadCallback();let er;if(tr instanceof Float32Array)er=k.FLOAT;else if(typeof Float16Array<"u"&&tr instanceof Float16Array)er=k.HALF_FLOAT;else if(tr instanceof Uint16Array)er=k.UNSIGNED_SHORT;else if(tr instanceof Int16Array)er=k.SHORT;else if(tr instanceof Uint32Array)er=k.UNSIGNED_INT;else if(tr instanceof Int32Array)er=k.INT;else if(tr instanceof Int8Array)er=k.BYTE;else if(tr instanceof Uint8Array)er=k.UNSIGNED_BYTE;else if(tr instanceof Uint8ClampedArray)er=k.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+tr);return{buffer:nr,type:er,bytesPerElement:tr.BYTES_PER_ELEMENT,version:Qn.version,size:sr}}function We(Qn,ir,tr){let{array:fr,updateRanges:sr}=ir;if(k.bindBuffer(tr,Qn),sr.length===0)k.bufferSubData(tr,0,fr);else{sr.sort(Rt);let nr=0;for(let er=1;er<sr.length;er++){let dr=sr[nr],$n=sr[er];if($n.start<=dr.start+dr.count+1)dr.count=Math.max(dr.count,$n.start+$n.count-dr.start);else++nr,sr[nr]=$n}sr.length=nr+1;for(let er=0,dr=sr.length;er<dr;er++){let $n=sr[er];k.bufferSubData(tr,$n.start*fr.BYTES_PER_ELEMENT,fr,$n.start,$n.count)}ir.clearUpdateRanges()}ir.onUploadCallback()}function Rt(Qn,ir){return Qn.start-ir.start}function Oe(Qn){if(Qn.isInterleavedBufferAttribute)Qn=Qn.data;return Te.get(Qn)}function Bt(Qn){if(Qn.isInterleavedBufferAttribute)Qn=Qn.data;let ir=Te.get(Qn);if(ir)k.deleteBuffer(ir.buffer),Te.delete(Qn)}function en(Qn,ir){if(Qn.isInterleavedBufferAttribute)Qn=Qn.data;if(Qn.isGLBufferAttribute){let fr=Te.get(Qn);if(!fr||fr.version<Qn.version)Te.set(Qn,{buffer:Qn.buffer,type:Qn.type,bytesPerElement:Qn.elementSize,version:Qn.version});return}let tr=Te.get(Qn);if(tr===void 0)Te.set(Qn,se(Qn,ir));else if(tr.version<Qn.version){if(tr.size!==Qn.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");We(tr.buffer,Qn,ir),tr.version=Qn.version}}return{get:Oe,remove:Bt,update:en}}var mc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hc=`#ifdef USE_ALPHAHASH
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
#endif`,xc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_c=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vc=`#ifdef USE_AOMAP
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
#endif`,Ec=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mc=`#ifdef USE_BATCHING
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
#endif`,Tc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ac=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cc=`#ifdef USE_IRIDESCENCE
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
#endif`,wc=`#ifdef USE_BUMPMAP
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
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ic=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Oc=`#define PI 3.141592653589793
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
} // validated`,Bc=`vec3 transformedNormal = objectNormal;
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
#endif`,Hc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xc=`#ifdef USE_ENVMAP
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
#endif`,qc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Yc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zc=`#ifdef USE_ENVMAP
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
#endif`,$c=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ap=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,op=`#ifdef USE_ANISOTROPY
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,dp=`uniform sampler2D dfgLUT;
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
}`,cp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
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
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,km=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ra={alphahash_fragment:mc,alphahash_pars_fragment:hc,alphamap_fragment:xc,alphamap_pars_fragment:gc,alphatest_fragment:_c,alphatest_pars_fragment:Sc,aomap_fragment:vc,aomap_pars_fragment:Ec,batching_pars_vertex:Mc,batching_vertex:Tc,begin_vertex:bc,beginnormal_vertex:Ac,bsdfs:Rc,iridescence_fragment:Cc,bumpmap_pars_fragment:wc,clipping_planes_fragment:Pc,clipping_planes_pars_fragment:Lc,clipping_planes_pars_vertex:yc,clipping_planes_vertex:Dc,color_fragment:Uc,color_pars_fragment:Nc,color_pars_vertex:Ic,color_vertex:Fc,common:Oc,defaultnormal_vertex:Bc,displacementmap_pars_vertex:Hc,displacementmap_vertex:kc,emissivemap_fragment:Gc,emissivemap_pars_fragment:zc,colorspace_fragment:Vc,colorspace_pars_fragment:Wc,envmap_fragment:Xc,envmap_common_pars_fragment:qc,envmap_pars_fragment:Kc,envmap_pars_vertex:Yc,envmap_physical_pars_fragment:op,envmap_vertex:Zc,fog_vertex:$c,fog_pars_vertex:jc,fog_fragment:Qc,fog_pars_fragment:Jc,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:rp,lights_pars_begin:ap,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:lp,lights_phong_pars_fragment:fp,lights_physical_fragment:up,lights_physical_pars_fragment:dp,lights_fragment_begin:cp,lights_fragment_maps:pp,lights_fragment_end:mp,lightprobes_pars_fragment:hp,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:Sp,map_fragment:vp,map_pars_fragment:Ep,map_particle_fragment:Mp,map_particle_pars_fragment:Tp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Rp,morphcolor_vertex:Cp,morphnormal_vertex:wp,morphtarget_pars_vertex:Pp,morphtarget_vertex:Lp,normal_fragment_begin:yp,normal_fragment_maps:Dp,normal_pars_fragment:Up,normal_pars_vertex:Np,normal_vertex:Ip,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:kp,opaque_fragment:Gp,packing:zp,premultiplied_alpha_fragment:Vp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:$p,shadowmap_vertex:jp,shadowmask_pars_fragment:Qp,skinbase_vertex:Jp,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:om,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:lm,uv_pars_fragment:fm,uv_pars_vertex:um,uv_vertex:dm,worldpos_vertex:cm,background_vert:pm,background_frag:mm,backgroundCube_vert:hm,backgroundCube_frag:xm,cube_vert:gm,cube_frag:_m,depth_vert:Sm,depth_frag:vm,distance_vert:Em,distance_frag:Mm,equirect_vert:Tm,equirect_frag:bm,linedashed_vert:Am,linedashed_frag:Rm,meshbasic_vert:Cm,meshbasic_frag:wm,meshlambert_vert:Pm,meshlambert_frag:Lm,meshmatcap_vert:ym,meshmatcap_frag:Dm,meshnormal_vert:Um,meshnormal_frag:Nm,meshphong_vert:Im,meshphong_frag:Fm,meshphysical_vert:Om,meshphysical_frag:Bm,meshtoon_vert:Hm,meshtoon_frag:km,points_vert:Gm,points_frag:zm,shadow_vert:Vm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:qm};class dl extends ce{constructor(k=1,Te={}){super(k,k,Te);this.isWebGLCubeRenderTarget=!0;let se={width:k,height:k,depth:1},We=[se,se,se,se,se,se];this.texture=new ne(We),this._setTextureOptions(Te),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(k,Te){this.texture.type=Te.type,this.texture.colorSpace=Te.colorSpace,this.texture.generateMipmaps=Te.generateMipmaps,this.texture.minFilter=Te.minFilter,this.texture.magFilter=Te.magFilter;let se={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},We=new _(5,5,5),Rt=new $e({name:"CubemapFromEquirect",uniforms:an(se.uniforms),vertexShader:se.vertexShader,fragmentShader:se.fragmentShader,side:m,blending:B});Rt.uniforms.tEquirect.value=Te;let Oe=new d(We,Rt),Bt=Te.minFilter;if(Te.minFilter===z)Te.minFilter=y;return new Ve(1,10,this).update(k,Oe),Te.minFilter=Bt,Oe.geometry.dispose(),Oe.material.dispose(),this}clear(k,Te=!0,se=!0,We=!0){let Rt=k.getRenderTarget();for(let Oe=0;Oe<6;Oe++)k.setRenderTarget(this,Oe),k.clear(Te,se,We);k.setRenderTarget(Rt)}}class kl{constructor(k,Te){this._renderer=k,this._name=Te,this._cubeCamera=new Ve(1,10,null),this._boxMesh=new d(new _(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(k,Te){let se;if(k.mapping===Q||k.mapping===Y){if(this._cubemapMaterial===null)this._cubemapMaterial=tu(this._name);se=this._cubemapMaterial,se.uniforms.flipEnvMap.value=k.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=eu(this._name);se=this._equirectMaterial}return se.uniforms.envMap.value=k,this.render(Te,0,se),Te}render(k,Te,se){let We=this._boxMesh,Rt=this._cubeCamera;We.material=se,Rt.renderTarget=k,Rt.activeMipmapLevel=Te;let Oe=k.width>>Te;k.viewport.set(0,0,Oe,Oe),Rt.update(this._renderer,We),k.viewport.set(0,0,k.width,k.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=tu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=eu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(k){this._boxMesh.material=k,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function fl(k,Te,se){return new dl(k,{minFilter:z,generateMipmaps:Te,type:v,colorSpace:jt,depthBuffer:se})}function Yi(k,Te,se){return new $e({name:k,uniforms:Te,vertexShader:Ra.cube_vert,fragmentShader:se,side:m,blending:B,depthTest:!1,depthWrite:!1})}function eu(k){return Yi(k+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tu(k){return Yi(k+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Km=256,nu=256,Ym=512;class Mu{constructor(k){this._cubeMapGenerator=new kl(k,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(k,Te,se=null){let We=Te*9-1,Rt=(We<0?Math.max(We+1,0):Math.pow(2,We))/64,Oe=Math.min(Math.max(Ue(6/Rt),16),Km),Bt=Math.min(2*Oe,nu),en=2/Bt,Qn=2/Oe,ir=Math.max(Math.sqrt(Math.max(Rt*Rt-Qn*Qn/3-en*en/6,0)),0.25*Qn);if(se!==null&&se.width!==Oe)se.dispose(),se=null;if(se===null)se=fl(Oe,!1,!1),se.texture.minFilter=y;let tr=this._getSourceTarget(k);if(this._blurMaterial===null)this._blurMaterial=Zm();let fr=this._blurMaterial.uniforms;return fr.envMap.value=tr.texture,fr.falloff.value=-0.5/(ir*ir),fr.level.value=Math.log2(tr.width/Bt),fr.sourceSize.value=Bt,fr.radius.value=Oe>16?Math.ceil(4*ir/en):0,this._cubeMapGenerator.render(se,0,this._blurMaterial),se}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(k){let Te=k.image,We=k.mapping===Q||k.mapping===Y?Te[0].width||Te[0].image.width:Te.width/8,Rt=Math.min(Math.max(Ue(We),nu),Ym);if(this._sourceTarget!==null&&this._sourceTarget.width!==Rt)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=fl(Rt,!0,!1);return this._cubeMapGenerator.fromTexture(k,this._sourceTarget),this._sourceTarget}}function Zm(){return Yi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var aa={common:{diffuse:{value:new r(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l}},envmap:{envMap:{value:null},envMapRotation:{value:new l},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l},normalScale:{value:new n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new r(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new r(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0},uvTransform:{value:new l}},sprite:{diffuse:{value:new r(16777215)},opacity:{value:1},center:{value:new n(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}}},ii={basic:{uniforms:j([aa.common,aa.specularmap,aa.envmap,aa.aomap,aa.lightmap,aa.fog]),vertexShader:Ra.meshbasic_vert,fragmentShader:Ra.meshbasic_frag},lambert:{uniforms:j([aa.common,aa.specularmap,aa.envmap,aa.aomap,aa.lightmap,aa.emissivemap,aa.bumpmap,aa.normalmap,aa.displacementmap,aa.fog,aa.lights,{emissive:{value:new r(0)},envMapIntensity:{value:1}}]),vertexShader:Ra.meshlambert_vert,fragmentShader:Ra.meshlambert_frag},phong:{uniforms:j([aa.common,aa.specularmap,aa.envmap,aa.aomap,aa.lightmap,aa.emissivemap,aa.bumpmap,aa.normalmap,aa.displacementmap,aa.fog,aa.lights,{emissive:{value:new r(0)},specular:{value:new r(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ra.meshphong_vert,fragmentShader:Ra.meshphong_frag},standard:{uniforms:j([aa.common,aa.envmap,aa.aomap,aa.lightmap,aa.emissivemap,aa.bumpmap,aa.normalmap,aa.displacementmap,aa.roughnessmap,aa.metalnessmap,aa.fog,aa.lights,{emissive:{value:new r(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ra.meshphysical_vert,fragmentShader:Ra.meshphysical_frag},toon:{uniforms:j([aa.common,aa.aomap,aa.lightmap,aa.emissivemap,aa.bumpmap,aa.normalmap,aa.displacementmap,aa.gradientmap,aa.fog,aa.lights,{emissive:{value:new r(0)}}]),vertexShader:Ra.meshtoon_vert,fragmentShader:Ra.meshtoon_frag},matcap:{uniforms:j([aa.common,aa.bumpmap,aa.normalmap,aa.displacementmap,aa.fog,{matcap:{value:null}}]),vertexShader:Ra.meshmatcap_vert,fragmentShader:Ra.meshmatcap_frag},points:{uniforms:j([aa.points,aa.fog]),vertexShader:Ra.points_vert,fragmentShader:Ra.points_frag},dashed:{uniforms:j([aa.common,aa.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ra.linedashed_vert,fragmentShader:Ra.linedashed_frag},depth:{uniforms:j([aa.common,aa.displacementmap]),vertexShader:Ra.depth_vert,fragmentShader:Ra.depth_frag},normal:{uniforms:j([aa.common,aa.bumpmap,aa.normalmap,aa.displacementmap,{opacity:{value:1}}]),vertexShader:Ra.meshnormal_vert,fragmentShader:Ra.meshnormal_frag},sprite:{uniforms:j([aa.sprite,aa.fog]),vertexShader:Ra.sprite_vert,fragmentShader:Ra.sprite_frag},background:{uniforms:{uvTransform:{value:new l},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ra.background_vert,fragmentShader:Ra.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l}},vertexShader:Ra.backgroundCube_vert,fragmentShader:Ra.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ra.cube_vert,fragmentShader:Ra.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ra.equirect_vert,fragmentShader:Ra.equirect_frag},distance:{uniforms:j([aa.common,aa.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ra.distance_vert,fragmentShader:Ra.distance_frag},shadow:{uniforms:j([aa.lights,aa.fog,{color:{value:new r(0)},opacity:{value:1}}]),vertexShader:Ra.shadow_vert,fragmentShader:Ra.shadow_frag}};ii.physical={uniforms:j([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l},clearcoatNormalScale:{value:new n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new l},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l},sheen:{value:0},sheenColor:{value:new r(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l},transmissionSamplerSize:{value:new n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l},attenuationDistance:{value:0},attenuationColor:{value:new r(0)},specularColor:{value:new r(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l},anisotropyVector:{value:new n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l}}]),vertexShader:Ra.meshphysical_vert,fragmentShader:Ra.meshphysical_frag};var sl={r:0,b:0,g:0},$m=new o,Tu=new l;Tu.set(-1,0,0,0,1,0,0,0,1);function jm(k,Te,se,We,Rt,Oe){let Bt=new r(0),en=Rt===!0?0:1,Qn,ir,tr=null,fr=0,sr=null,nr=new WeakMap,er=null;function dr(xr){let _r=xr.isScene===!0?xr.background:null;if(_r&&_r.isTexture){let Vn=_r.mapping;if((Vn===Q||Vn===Y||Vn===Me||Vn===we)&&xr.backgroundBlurriness>0&&_r.isPMREMTexture===!1)_r=$n(xr);else _r=Te.get(_r)}return _r}function $n(xr){let _r=xr.background,Vn=nr.get(xr);if(Vn===void 0)Vn={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){Vn.texture.removeEventListener("dispose",Vn.onTextureDispose),Vn.texture=null,Vn.renderTarget.dispose(),Vn.renderTarget=null}},nr.set(xr,Vn);let mr=xr.backgroundBlurriness;if(Vn.texture!==_r||Vn.version!==_r.pmremVersion||Vn.blurriness!==mr){let Mr=_r.image;if(!(Mr&&(_r.isCubeTexture===!0?Mr.length===6&&Mr.includes(void 0)===!1:Mr.height>0)))return null;if(er===null)er=new Mu(k);if(Vn.renderTarget=er.fromTexture(_r,mr,Vn.renderTarget),Vn.texture!==_r){if(Vn.texture!==null)Vn.texture.removeEventListener("dispose",Vn.onTextureDispose);_r.addEventListener("dispose",Vn.onTextureDispose),Vn.texture=_r}Vn.version=_r.pmremVersion,Vn.blurriness=mr}return Vn.renderTarget.texture}function Kn(xr){let _r=!1,Vn=dr(xr);if(Vn===null)hr(Bt,en);else if(Vn&&Vn.isColor)hr(Vn,1),_r=!0;let mr=k.xr.getEnvironmentBlendMode();if(mr==="additive")se.buffers.color.setClear(0,0,0,1,Oe);else if(mr==="alpha-blend")se.buffers.color.setClear(0,0,0,0,Oe);if(k.autoClear||_r)se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),k.clear(k.autoClearColor,k.autoClearDepth,k.autoClearStencil)}function ur(xr,_r){let Vn=dr(_r);if(Vn&&Vn.isCubeTexture){if(ir===void 0)ir=new d(new _(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:an(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:m,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),ir.geometry.deleteAttribute("normal"),ir.geometry.deleteAttribute("uv"),ir.onBeforeRender=function(mr,Mr,Ur){this.matrixWorld.copyPosition(Ur.matrixWorld)},Object.defineProperty(ir.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),We.update(ir);if(ir.material.uniforms.envMap.value=Vn,ir.material.uniforms.backgroundBlurriness.value=_r.backgroundBlurriness,ir.material.uniforms.backgroundIntensity.value=_r.backgroundIntensity,ir.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(_r.backgroundRotation)).transpose(),Vn.isRenderTargetTexture===!1)ir.material.uniforms.backgroundRotation.value.premultiply(Tu);if(ir.material.toneMapped=a.getTransfer(Vn.colorSpace)!==i,tr!==Vn||fr!==Vn.version||sr!==k.toneMapping)ir.material.needsUpdate=!0,tr=Vn,fr=Vn.version,sr=k.toneMapping;ir.layers.enableAll(),xr.unshift(ir,ir.geometry,ir.material,0,0,null)}else if(Vn&&Vn.isTexture){if(Qn===void 0)Qn=new d(new he(2,2),new $e({name:"BackgroundMaterial",uniforms:an(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:J,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Qn.geometry.deleteAttribute("normal"),Object.defineProperty(Qn.material,"map",{get:function(){return this.uniforms.t2D.value}}),We.update(Qn);if(Qn.material.uniforms.t2D.value=Vn,Qn.material.uniforms.backgroundIntensity.value=_r.backgroundIntensity,Qn.material.toneMapped=a.getTransfer(Vn.colorSpace)!==i,Vn.matrixAutoUpdate===!0)Vn.updateMatrix();if(Qn.material.uniforms.uvTransform.value.copy(Vn.matrix),tr!==Vn||fr!==Vn.version||sr!==k.toneMapping)Qn.material.needsUpdate=!0,tr=Vn,fr=Vn.version,sr=k.toneMapping;Qn.layers.enableAll(),xr.unshift(Qn,Qn.geometry,Qn.material,0,0,null)}}function hr(xr,_r){xr.getRGB(sl,Ps(k)),se.buffers.color.setClear(sl.r,sl.g,sl.b,_r,Oe)}function pr(){if(ir!==void 0)ir.geometry.dispose(),ir.material.dispose(),ir=void 0;if(Qn!==void 0)Qn.geometry.dispose(),Qn.material.dispose(),Qn=void 0;if(nr=new WeakMap,er!==null)er.dispose(),er=null}return{getClearColor:function(){return Bt},setClearColor:function(xr,_r=1){Bt.set(xr),en=_r,hr(Bt,en)},getClearAlpha:function(){return en},setClearAlpha:function(xr){en=xr,hr(Bt,en)},render:Kn,addToRenderList:ur,dispose:pr}}function Qm(k,Te){let se=k.getParameter(k.MAX_VERTEX_ATTRIBS),We={},Rt=sr(null),Oe=Rt,Bt=!1;function en(Ar,Lr,Cr,yr,Or){let Vr=!1,wr=fr(Ar,yr,Cr,Lr);if(Oe!==wr)Oe=wr,ir(Oe.object);if(Vr=nr(Ar,yr,Cr,Or),Vr)er(Ar,yr,Cr,Or);if(Or!==null)Te.update(Or,k.ELEMENT_ARRAY_BUFFER);if(Vr||Bt){if(Bt=!1,pr(Ar,Lr,Cr,yr),Or!==null)k.bindBuffer(k.ELEMENT_ARRAY_BUFFER,Te.get(Or).buffer)}}function Qn(){return k.createVertexArray()}function ir(Ar){return k.bindVertexArray(Ar)}function tr(Ar){return k.deleteVertexArray(Ar)}function fr(Ar,Lr,Cr,yr){let Or=yr.wireframe===!0,Vr=We[Lr.id];if(Vr===void 0)Vr={},We[Lr.id]=Vr;let wr=Ar.isInstancedMesh===!0?Ar.id:0,Yr=Vr[wr];if(Yr===void 0)Yr={},Vr[wr]=Yr;let Hr=Yr[Cr.id];if(Hr===void 0)Hr={},Yr[Cr.id]=Hr;let Wr=Hr[Or];if(Wr===void 0)Wr=sr(Qn()),Hr[Or]=Wr;return Wr}function sr(Ar){let Lr=[],Cr=[],yr=[];for(let Or=0;Or<se;Or++)Lr[Or]=0,Cr[Or]=0,yr[Or]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Lr,enabledAttributes:Cr,attributeDivisors:yr,object:Ar,attributes:{},index:null}}function nr(Ar,Lr,Cr,yr){let Or=Oe.attributes,Vr=Lr.attributes,wr=0,Yr=Cr.getAttributes();for(let Hr in Yr)if(Yr[Hr].location>=0){let _a=Or[Hr],ca=Vr[Hr];if(ca===void 0){if(Hr==="instanceMatrix"&&Ar.instanceMatrix)ca=Ar.instanceMatrix;if(Hr==="instanceColor"&&Ar.instanceColor)ca=Ar.instanceColor}if(_a===void 0)return!0;if(_a.attribute!==ca)return!0;if(ca&&_a.data!==ca.data)return!0;wr++}if(Oe.attributesNum!==wr)return!0;if(Oe.index!==yr)return!0;return!1}function er(Ar,Lr,Cr,yr){let Or={},Vr=Lr.attributes,wr=0,Yr=Cr.getAttributes();for(let Hr in Yr)if(Yr[Hr].location>=0){let _a=Vr[Hr];if(_a===void 0){if(Hr==="instanceMatrix"&&Ar.instanceMatrix)_a=Ar.instanceMatrix;if(Hr==="instanceColor"&&Ar.instanceColor)_a=Ar.instanceColor}let ca={};if(ca.attribute=_a,_a&&_a.data)ca.data=_a.data;Or[Hr]=ca,wr++}Oe.attributes=Or,Oe.attributesNum=wr,Oe.index=yr}function dr(){let Ar=Oe.newAttributes;for(let Lr=0,Cr=Ar.length;Lr<Cr;Lr++)Ar[Lr]=0}function $n(Ar){Kn(Ar,0)}function Kn(Ar,Lr){let Cr=Oe.newAttributes,yr=Oe.enabledAttributes,Or=Oe.attributeDivisors;if(Cr[Ar]=1,yr[Ar]===0)k.enableVertexAttribArray(Ar),yr[Ar]=1;if(Or[Ar]!==Lr)k.vertexAttribDivisor(Ar,Lr),Or[Ar]=Lr}function ur(){let Ar=Oe.newAttributes,Lr=Oe.enabledAttributes;for(let Cr=0,yr=Lr.length;Cr<yr;Cr++)if(Lr[Cr]!==Ar[Cr])k.disableVertexAttribArray(Cr),Lr[Cr]=0}function hr(Ar,Lr,Cr,yr,Or,Vr,wr){if(wr===!0)k.vertexAttribIPointer(Ar,Lr,Cr,Or,Vr);else k.vertexAttribPointer(Ar,Lr,Cr,yr,Or,Vr)}function pr(Ar,Lr,Cr,yr){dr();let Or=yr.attributes,Vr=Cr.getAttributes(),wr=Lr.defaultAttributeValues;for(let Yr in Vr){let Hr=Vr[Yr];if(Hr.location>=0){let Wr=Or[Yr];if(Wr===void 0){if(Yr==="instanceMatrix"&&Ar.instanceMatrix)Wr=Ar.instanceMatrix;if(Yr==="instanceColor"&&Ar.instanceColor)Wr=Ar.instanceColor}if(Wr!==void 0){let _a=Wr.normalized,ca=Wr.itemSize,Gr=Te.get(Wr);if(Gr===void 0)continue;let{buffer:qr,type:ua,bytesPerElement:Sa}=Gr,Ma=ua===k.INT||ua===k.UNSIGNED_INT||Wr.gpuType===C;if(Wr.isInterleavedBufferAttribute){let ha=Wr.data,ja=ha.isInterleavedBuffer===!0?ha.stride:ha.itemSize,Ia=Wr.offset;if(ha.isInstancedInterleavedBuffer||ha.isInstancedBufferAttribute){for(let ya=0;ya<Hr.locationSize;ya++)Kn(Hr.location+ya,ha.meshPerAttribute);if(Ar.isInstancedMesh!==!0&&yr._maxInstanceCount===void 0)yr._maxInstanceCount=ha.meshPerAttribute*ha.count}else for(let ya=0;ya<Hr.locationSize;ya++)$n(Hr.location+ya);k.bindBuffer(k.ARRAY_BUFFER,qr);for(let ya=0;ya<Hr.locationSize;ya++)hr(Hr.location+ya,ca/Hr.locationSize,ua,_a,ja*Sa,(Ia+ca/Hr.locationSize*ya)*Sa,Ma)}else{if(Wr.isInstancedBufferAttribute){for(let ha=0;ha<Hr.locationSize;ha++)Kn(Hr.location+ha,Wr.meshPerAttribute);if(Ar.isInstancedMesh!==!0&&yr._maxInstanceCount===void 0)yr._maxInstanceCount=Wr.meshPerAttribute*Wr.count}else for(let ha=0;ha<Hr.locationSize;ha++)$n(Hr.location+ha);k.bindBuffer(k.ARRAY_BUFFER,qr);for(let ha=0;ha<Hr.locationSize;ha++)hr(Hr.location+ha,ca/Hr.locationSize,ua,_a,ca*Sa,ca/Hr.locationSize*ha*Sa,Ma)}}else if(wr!==void 0){let _a=wr[Yr];if(_a!==void 0)switch(_a.length){case 2:k.vertexAttrib2fv(Hr.location,_a);break;case 3:k.vertexAttrib3fv(Hr.location,_a);break;case 4:k.vertexAttrib4fv(Hr.location,_a);break;default:k.vertexAttrib1fv(Hr.location,_a)}}}}ur()}function xr(){Mr();for(let Ar in We){let Lr=We[Ar];for(let Cr in Lr){let yr=Lr[Cr];for(let Or in yr){let Vr=yr[Or];for(let wr in Vr)tr(Vr[wr].object),delete Vr[wr];delete yr[Or]}}delete We[Ar]}}function _r(Ar){if(We[Ar.id]===void 0)return;let Lr=We[Ar.id];for(let Cr in Lr){let yr=Lr[Cr];for(let Or in yr){let Vr=yr[Or];for(let wr in Vr)tr(Vr[wr].object),delete Vr[wr];delete yr[Or]}}delete We[Ar.id]}function Vn(Ar){for(let Lr in We){let Cr=We[Lr];for(let yr in Cr){let Or=Cr[yr];if(Or[Ar.id]===void 0)continue;let Vr=Or[Ar.id];for(let wr in Vr)tr(Vr[wr].object),delete Vr[wr];delete Or[Ar.id]}}}function mr(Ar){for(let Lr in We){let Cr=We[Lr],yr=Ar.isInstancedMesh===!0?Ar.id:0,Or=Cr[yr];if(Or===void 0)continue;for(let Vr in Or){let wr=Or[Vr];for(let Yr in wr)tr(wr[Yr].object),delete wr[Yr];delete Or[Vr]}if(delete Cr[yr],Object.keys(Cr).length===0)delete We[Lr]}}function Mr(){if(Ur(),Bt=!0,Oe===Rt)return;Oe=Rt,ir(Oe.object)}function Ur(){Rt.geometry=null,Rt.program=null,Rt.wireframe=!1}return{setup:en,reset:Mr,resetDefaultState:Ur,dispose:xr,releaseStatesOfGeometry:_r,releaseStatesOfObject:mr,releaseStatesOfProgram:Vn,initAttributes:dr,enableAttribute:$n,disableUnusedAttributes:ur}}function Jm(k,Te,se){let We;function Rt(Qn){We=Qn}function Oe(Qn,ir){k.drawArrays(We,Qn,ir),se.update(ir,We,1)}function Bt(Qn,ir,tr){if(tr===0)return;k.drawArraysInstanced(We,Qn,ir,tr),se.update(ir,We,tr)}function en(Qn,ir,tr){if(tr===0)return;Te.get("WEBGL_multi_draw").multiDrawArraysWEBGL(We,Qn,0,ir,0,tr);let sr=0;for(let nr=0;nr<tr;nr++)sr+=ir[nr];se.update(sr,We,1)}this.setMode=Rt,this.render=Oe,this.renderInstances=Bt,this.renderMultiDraw=en}function eh(k,Te,se,We){let Rt;function Oe(){if(Rt!==void 0)return Rt;if(Te.has("EXT_texture_filter_anisotropic")===!0){let Vn=Te.get("EXT_texture_filter_anisotropic");Rt=k.getParameter(Vn.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Rt=0;return Rt}function Bt(Vn){if(Vn!==E&&We.convert(Vn)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function en(Vn){let mr=Vn===v&&(Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float"));if(Vn!==S&&Vn!==f&&!mr&&We.convert(Vn)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Qn(Vn){if(Vn==="highp"){if(k.getShaderPrecisionFormat(k.VERTEX_SHADER,k.HIGH_FLOAT).precision>0&&k.getShaderPrecisionFormat(k.FRAGMENT_SHADER,k.HIGH_FLOAT).precision>0)return"highp";Vn="mediump"}if(Vn==="mediump"){if(k.getShaderPrecisionFormat(k.VERTEX_SHADER,k.MEDIUM_FLOAT).precision>0&&k.getShaderPrecisionFormat(k.FRAGMENT_SHADER,k.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let ir=se.precision!==void 0?se.precision:"highp",tr=Qn(ir);if(tr!==ir)s("WebGLRenderer:",ir,"not supported, using",tr,"instead."),ir=tr;let fr=se.reversedDepthBuffer===!0&&Te.has("EXT_clip_control"),sr=se.logarithmicDepthBuffer===!0&&fr===!1;if(se.reversedDepthBuffer===!0&&fr===!1)s("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(se.logarithmicDepthBuffer===!0&&fr===!0)s("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let nr=k.getParameter(k.MAX_TEXTURE_IMAGE_UNITS),er=k.getParameter(k.MAX_VERTEX_TEXTURE_IMAGE_UNITS),dr=k.getParameter(k.MAX_TEXTURE_SIZE),$n=k.getParameter(k.MAX_CUBE_MAP_TEXTURE_SIZE),Kn=k.getParameter(k.MAX_VERTEX_ATTRIBS),ur=k.getParameter(k.MAX_VERTEX_UNIFORM_VECTORS),hr=k.getParameter(k.MAX_VARYING_VECTORS),pr=k.getParameter(k.MAX_FRAGMENT_UNIFORM_VECTORS),xr=k.getParameter(k.MAX_SAMPLES),_r=k.getParameter(k.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Oe,getMaxPrecision:Qn,textureFormatReadable:Bt,textureTypeReadable:en,precision:ir,logarithmicDepthBuffer:sr,reversedDepthBuffer:fr,maxTextures:nr,maxVertexTextures:er,maxTextureSize:dr,maxCubemapSize:$n,maxAttributes:Kn,maxVertexUniforms:ur,maxVaryings:hr,maxFragmentUniforms:pr,maxSamples:xr,samples:_r}}function th(k){let Te=this,se=null,We=0,Rt=!1,Oe=!1,Bt=new O,en=new l,Qn={value:null,needsUpdate:!1};this.uniform=Qn,this.numPlanes=0,this.numIntersection=0,this.init=function(fr,sr){let nr=fr.length!==0||sr||We!==0||Rt;return Rt=sr,We=fr.length,nr},this.beginShadows=function(){Oe=!0,tr(null)},this.endShadows=function(){Oe=!1},this.setGlobalState=function(fr,sr){se=tr(fr,sr,0)},this.setState=function(fr,sr,nr){let{clippingPlanes:er,clipIntersection:dr,clipShadows:$n}=fr,Kn=k.get(fr);if(!Rt||er===null||er.length===0||Oe&&!$n)if(Oe)tr(null);else ir();else{let ur=Oe?0:We,hr=ur*4,pr=Kn.clippingState||null;Qn.value=pr,pr=tr(er,sr,hr,nr);for(let xr=0;xr!==hr;++xr)pr[xr]=se[xr];Kn.clippingState=pr,this.numIntersection=dr?this.numPlanes:0,this.numPlanes+=ur}};function ir(){if(Qn.value!==se)Qn.value=se,Qn.needsUpdate=We>0;Te.numPlanes=We,Te.numIntersection=0}function tr(fr,sr,nr,er){let dr=fr!==null?fr.length:0,$n=null;if(dr!==0){if($n=Qn.value,er!==!0||$n===null){let Kn=nr+dr*4,ur=sr.matrixWorldInverse;if(en.getNormalMatrix(ur),$n===null||$n.length<Kn)$n=new Float32Array(Kn);for(let hr=0,pr=nr;hr!==dr;++hr,pr+=4)Bt.copy(fr[hr]).applyMatrix4(ur,en),Bt.normal.toArray($n,pr),$n[pr+3]=Bt.constant}Qn.value=$n,Qn.needsUpdate=!0}return Te.numPlanes=dr,Te.numIntersection=0,$n}}var ru=256,nh=3,rh=20,bu=256,Au=16,ah=3,oh=new e,ih=new r;class ul{constructor(k){this._renderer=k,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(k,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(k,Te=0,se=0.1,We=100,Rt={}){let{size:Oe=256,position:Bt=oh}=Rt,en=this._renderer;this._setSize(Oe);let Qn=this._allocateTarget(),ir=this._getSourceTarget(!0);if(Te>0)ir.texture.mipmapsAutoUpdate=!1;let{autoClear:tr,autoClearColor:fr,autoClearDepth:sr,autoClearStencil:nr}=en,er=k.background;if(en.autoClear=!0,en.autoClearColor=!0,en.autoClearDepth=!0,en.autoClearStencil=!0,er===null)k.background=en.getClearColor(ih);let dr=new Ve(se,We,ir);if(dr.position.copy(Bt),dr.update(en,k),en.autoClear=tr,en.autoClearColor=fr,en.autoClearDepth=sr,en.autoClearStencil=nr,k.background=er,Te>0)ir.texture.mipmapsAutoUpdate=!0,this._blur(Qn,Te);return this._applyPMREM(Qn),Qn}fromEquirectangular(k,Te=null){return this._fromTexture(k,Te)}fromCubemap(k,Te=null){return this._fromTexture(k,Te)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(k,Te){return Te>0?1-Math.sqrt(1-k/Te):0}_setSize(k){this._cubeSize=Math.max(ru,Ue(k))}_fromTexture(k,Te){if(k.mapping===Q||k.mapping===Y)this._setSize(k.image.length===0?ru:k.image[0].width||k.image[0].image.width);else this._setSize(k.image.width/4);let se=Te||this._allocateTarget();return this._cubeMapGenerator.fromTexture(k,this._getSourceTarget()),this._applyPMREM(se),se}_allocateTarget(){let k=this._cubeSize,Te=fl(k,!1,!1),se=Math.log2(k)-nh;for(let We=0;We<=se;We++)Te.texture.mipmaps.push({width:k>>We,height:k>>We});return Te.texture.name="PMREM",Te.texture.isPMREMTexture=!0,Te}_getSourceTarget(k=!1){let Te=this._cubeSize,se=this._sourceTarget;if(se===null||se.width!==Te||k&&se.depthBuffer===!1){if(se!==null)se.dispose();this._sourceTarget=fl(Te,!0,k)}return this._sourceTarget}_applyPMREM(k){if(this._ggxMaterial===null)this._ggxMaterial=sh(),this._integrationMaterial=lh();let Te=this._cubeSize,se=k.texture.mipmaps.length-1,We=this._ggxMaterial.uniforms;We.envMap.value=this._sourceTarget.texture;let Rt=this._integrationMaterial.uniforms;Rt.envMap.value=this._sourceTarget.texture,Rt.sourceLod.value=Math.log2(Te/Au);for(let Oe=0;Oe<=se;Oe++){let Bt=ul.lodToRoughness(Oe,se);if(Oe>se-ah)Rt.roughness.value=Bt,this._cubeMapGenerator.render(k,Oe,this._integrationMaterial);else{let en=Bt>0?Math.log2(Te)+0.5*Math.log2(6/(bu*Math.pow(Bt,4)))+0.5:0;We.roughness.value=Bt,We.lodBias.value=en,this._cubeMapGenerator.render(k,Oe,this._ggxMaterial)}}}_blur(k,Te){if(this._blurMaterial===null)this._blurMaterial=fh();let se=this._blurMaterial,We=se.uniforms,Rt=this._sourceTarget;We.sigma.value=Math.min(Te,Math.PI)/Math.SQRT2,We.envMap.value=Rt.texture,this._cubeMapGenerator.render(k,0,se),We.envMap.value=k.texture,this._cubeMapGenerator.render(Rt,0,se)}}function sh(){return Yi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bu}u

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
	`)}function lh(){return Yi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Au}},`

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
	`)}function fh(){return Yi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rh}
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
	`)}function uh(k){let Te=new WeakMap,se=new WeakMap,We=null;function Rt(sr,nr=!1){if(sr===null||sr===void 0)return null;if(nr)return Bt(sr);return Oe(sr)}function Oe(sr){if(sr&&sr.isTexture){let nr=sr.mapping;if(nr===Me||nr===we)if(Te.has(sr)){let er=Te.get(sr).texture;return en(er,sr.mapping)}else{let er=sr.image;if(er&&er.height>0){let dr=new dl(er.height);return dr.fromEquirectangularTexture(k,sr),Te.set(sr,dr),sr.addEventListener("dispose",ir),en(dr.texture,sr.mapping)}else return null}}return sr}function Bt(sr){if(sr&&sr.isTexture&&sr.isPMREMTexture!==!0){let nr=sr.mapping,er=nr===Me||nr===we,dr=nr===Q||nr===Y;if(er||dr){let $n=se.get(sr),Kn=$n!==void 0?$n.texture.pmremVersion:0;if(sr.isRenderTargetTexture&&sr.pmremVersion!==Kn){if(We===null)We=new ul(k);return $n=er?We.fromEquirectangular(sr,$n):We.fromCubemap(sr,$n),$n.texture.pmremVersion=sr.pmremVersion,se.set(sr,$n),$n.texture}else if($n!==void 0)return $n.texture;else{let ur=sr.image;if(er&&ur&&ur.height>0||dr&&ur&&Qn(ur)){if(We===null)We=new ul(k);return $n=er?We.fromEquirectangular(sr):We.fromCubemap(sr),$n.texture.pmremVersion=sr.pmremVersion,se.set(sr,$n),sr.addEventListener("dispose",tr),$n.texture}else return null}}}return sr}function en(sr,nr){if(nr===Me)sr.mapping=Q;else if(nr===we)sr.mapping=Y;return sr}function Qn(sr){let nr=0,er=6;for(let dr=0;dr<er;dr++)if(sr[dr]!==void 0)nr++;return nr===er}function ir(sr){let nr=sr.target;nr.removeEventListener("dispose",ir);let er=Te.get(nr);if(er!==void 0)Te.delete(nr),er.dispose()}function tr(sr){let nr=sr.target;nr.removeEventListener("dispose",tr);let er=se.get(nr);if(er!==void 0)se.delete(nr),er.dispose()}function fr(){if(Te=new WeakMap,se=new WeakMap,We!==null)We.dispose(),We=null}return{get:Rt,dispose:fr}}function dh(k){let Te={};function se(We){if(Te[We]!==void 0)return Te[We];let Rt=k.getExtension(We);return Te[We]=Rt,Rt}return{has:function(We){return se(We)!==null},init:function(){se("EXT_color_buffer_float"),se("WEBGL_clip_cull_distance"),se("OES_texture_float_linear"),se("EXT_color_buffer_half_float"),se("WEBGL_multisampled_render_to_texture"),se("WEBGL_render_shared_exponent")},get:function(We){let Rt=se(We);if(Rt===null)h("WebGLRenderer: "+We+" extension not supported.");return Rt}}}function ch(k,Te,se,We){let Rt={},Oe=new WeakMap,Bt=new FinalizationRegistry((er)=>delete Rt[er]);function en(er){Qn(er.target)}function Qn(er){if(er.index!==null)Te.remove(er.index);for(let $n in er.attributes)Te.remove(er.attributes[$n]);er.removeEventListener("dispose",en),delete Rt[er.id],Bt.unregister(er);let dr=Oe.get(er);if(dr)Te.remove(dr),Oe.delete(er);if(We.releaseStatesOfGeometry(er),er.isInstancedBufferGeometry===!0)delete er._maxInstanceCount;se.memory.geometries--}function ir(er,dr){if(Rt[dr.id]!==void 0)return dr;return dr.addEventListener("dispose",en),Rt[dr.id]=new WeakRef(dr),Bt.register(dr,dr.id,dr),se.memory.geometries++,dr}function tr(er){let dr=er.attributes;for(let $n in dr)Te.update(dr[$n],k.ARRAY_BUFFER)}function fr(er){let dr=er.index,$n=er.attributes.position,Kn=0;if($n===void 0)return;let ur=dr!==null?dr.count:$n.count-1,pr=new($n.count>=65535?Ft:Dt)(Math.ceil(ur/3)*6,1),xr=pr.array;if(dr!==null){let Vn=dr.array;Kn=dr.version;for(let mr=0,Mr=0;mr<ur;mr+=3){let Ur=Vn[mr+0],Ar=Vn[mr+1],Lr=Vn[mr+2];xr[Mr++]=Ur,xr[Mr++]=Ar,xr[Mr++]=Ar,xr[Mr++]=Lr,xr[Mr++]=Lr,xr[Mr++]=Ur}}else{Kn=$n.version;for(let Vn=0,mr=0;Vn<ur;Vn+=3){let Mr=Vn+0,Ur=Vn+1,Ar=Vn+2;xr[mr++]=Mr,xr[mr++]=Ur,xr[mr++]=Ur,xr[mr++]=Ar,xr[mr++]=Ar,xr[mr++]=Mr}}pr.version=Kn;let _r=Oe.get(er);if(_r)Te.remove(_r);Oe.set(er,pr)}function sr(er){let dr=Oe.get(er);if(dr){let $n=er.index;if($n!==null){if(dr.version<$n.version)fr(er)}}else fr(er);return Oe.get(er)}function nr(){for(let er in Rt){let dr=Rt[er].deref();if(dr!==void 0)Qn(dr)}}return{get:ir,update:tr,getWireframeAttribute:sr,dispose:nr}}function ph(k,Te,se){let We;function Rt(fr){We=fr}let Oe,Bt;function en(fr){Oe=fr.type,Bt=fr.bytesPerElement}function Qn(fr,sr){k.drawElements(We,sr,Oe,fr*Bt),se.update(sr,We,1)}function ir(fr,sr,nr){if(nr===0)return;k.drawElementsInstanced(We,sr,Oe,fr*Bt,nr),se.update(sr,We,nr)}function tr(fr,sr,nr){if(nr===0)return;Te.get("WEBGL_multi_draw").multiDrawElementsWEBGL(We,sr,0,Oe,fr,0,nr);let dr=0;for(let $n=0;$n<nr;$n++)dr+=sr[$n];se.update(dr,We,1)}this.setMode=Rt,this.setIndex=en,this.render=Qn,this.renderInstances=ir,this.renderMultiDraw=tr}function mh(k){let Te={geometries:0,textures:0},se={frame:0,calls:0,triangles:0,points:0,lines:0};function We(Oe,Bt,en){switch(se.calls++,Bt){case k.TRIANGLES:se.triangles+=en*(Oe/3);break;case k.LINES:se.lines+=en*(Oe/2);break;case k.LINE_STRIP:se.lines+=en*(Oe-1);break;case k.LINE_LOOP:se.lines+=en*Oe;break;case k.POINTS:se.points+=en*Oe;break;default:t("WebGLInfo: Unknown draw mode:",Bt);break}}function Rt(){se.calls=0,se.triangles=0,se.points=0,se.lines=0}return{memory:Te,render:se,programs:null,autoReset:!0,reset:Rt,update:We}}function hh(k,Te,se){let We=new WeakMap,Rt=new u;function Oe(Bt,en,Qn){let ir=Bt.morphTargetInfluences,tr=en.morphAttributes.position||en.morphAttributes.normal||en.morphAttributes.color,fr=tr!==void 0?tr.length:0,sr=We.get(en);if(sr===void 0||sr.count!==fr){let Mr=function(){Vn.dispose(),We.delete(en),en.removeEventListener("dispose",Mr)};if(sr!==void 0)sr.texture.dispose();let nr=en.morphAttributes.position!==void 0,er=en.morphAttributes.normal!==void 0,dr=en.morphAttributes.color!==void 0,$n=en.morphAttributes.position||[],Kn=en.morphAttributes.normal||[],ur=en.morphAttributes.color||[],hr=0;if(nr===!0)hr=1;if(er===!0)hr=2;if(dr===!0)hr=3;let pr=en.attributes.position.count*hr,xr=1;if(pr>Te.maxTextureSize)xr=Math.ceil(pr/Te.maxTextureSize),pr=Te.maxTextureSize;let _r=new Float32Array(pr*xr*4*fr),Vn=new tn(_r,pr,xr,fr);Vn.type=f,Vn.needsUpdate=!0;let mr=hr*4;for(let Ur=0;Ur<fr;Ur++){let Ar=$n[Ur],Lr=Kn[Ur],Cr=ur[Ur],yr=pr*xr*4*Ur;for(let Or=0;Or<Ar.count;Or++){let Vr=Or*mr;if(nr===!0)Rt.fromBufferAttribute(Ar,Or),_r[yr+Vr+0]=Rt.x,_r[yr+Vr+1]=Rt.y,_r[yr+Vr+2]=Rt.z,_r[yr+Vr+3]=0;if(er===!0)Rt.fromBufferAttribute(Lr,Or),_r[yr+Vr+4]=Rt.x,_r[yr+Vr+5]=Rt.y,_r[yr+Vr+6]=Rt.z,_r[yr+Vr+7]=0;if(dr===!0)Rt.fromBufferAttribute(Cr,Or),_r[yr+Vr+8]=Rt.x,_r[yr+Vr+9]=Rt.y,_r[yr+Vr+10]=Rt.z,_r[yr+Vr+11]=Cr.itemSize===4?Rt.w:1}}sr={count:fr,texture:Vn,size:new n(pr,xr)},We.set(en,sr),en.addEventListener("dispose",Mr)}if(Bt.isInstancedMesh===!0&&Bt.morphTexture!==null)Qn.getUniforms().setValue(k,"morphTexture",Bt.morphTexture,se);else{let nr=0;for(let dr=0;dr<ir.length;dr++)nr+=ir[dr];let er=en.morphTargetsRelative?1:1-nr;Qn.getUniforms().setValue(k,"morphTargetBaseInfluence",er),Qn.getUniforms().setValue(k,"morphTargetInfluences",ir)}Qn.getUniforms().setValue(k,"morphTargetsTexture",sr.texture,se),Qn.getUniforms().setValue(k,"morphTargetsTextureSize",sr.size)}return{update:Oe}}function xh(k,Te,se,We,Rt){let Oe=new WeakMap;function Bt(ir){let tr=Rt.render.frame,fr=ir.geometry,sr=Te.get(ir,fr);if(Oe.get(sr)!==tr)Te.update(sr),Oe.set(sr,tr);if(ir.isInstancedMesh){if(ir.hasEventListener("dispose",Qn)===!1)ir.addEventListener("dispose",Qn);if(Oe.get(ir)!==tr){if(se.update(ir.instanceMatrix,k.ARRAY_BUFFER),ir.instanceColor!==null)se.update(ir.instanceColor,k.ARRAY_BUFFER);Oe.set(ir,tr)}}if(ir.isSkinnedMesh){let nr=ir.skeleton;if(Oe.get(nr)!==tr)nr.update(),Oe.set(nr,tr)}return sr}function en(){Oe=new WeakMap}function Qn(ir){let tr=ir.target;if(tr.removeEventListener("dispose",Qn),We.releaseStatesOfObject(tr),se.remove(tr.instanceMatrix),tr.instanceColor!==null)se.remove(tr.instanceColor)}return{update:Bt,dispose:en}}var gh={[Dn]:"LINEAR_TONE_MAPPING",[Fn]:"REINHARD_TONE_MAPPING",[Bn]:"CINEON_TONE_MAPPING",[In]:"ACES_FILMIC_TONE_MAPPING",[Un]:"AGX_TONE_MAPPING",[On]:"NEUTRAL_TONE_MAPPING",[ws]:"CUSTOM_TONE_MAPPING"};function _h(k,Te,se,We,Rt,Oe){let Bt=new ce(Te,se,{type:k,depthBuffer:Rt,stencilBuffer:Oe,samples:We?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),en=null,Qn=null,ir=null,tr=new b;tr.setAttribute("position",new c([-1,3,0,-1,-1,0,3,-1,0],3)),tr.setAttribute("uv",new c([0,2,0,0,2,0],2));let fr=new Ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),sr=new d(tr,fr),nr=new on(-1,1,1,-1,0,1),er=null,dr=null,$n=!1,Kn,ur=null,hr=[],pr=!1,xr=performance.now();this.setSize=function(_r,Vn){if(Bt.setSize(_r,Vn),en!==null)en.setSize(_r,Vn);if(Qn!==null)Qn.setSize(_r,Vn);for(let mr=0;mr<hr.length;mr++){let Mr=hr[mr];if(Mr.setSize)Mr.setSize(_r,Vn)}},this.setEffects=function(_r){hr=_r,pr=hr.length>0&&hr[0].isRenderPass===!0;let{width:Vn,height:mr}=Bt;if(hr.length>0&&en===null)en=new ce(Vn,mr,{type:v,depthBuffer:!1,stencilBuffer:!1}),Qn=new ce(Vn,mr,{type:v,depthBuffer:!1,stencilBuffer:!1});let Mr=Rt===!0&&hr.some((Ur)=>Ur.needsDepthTexture===!0);if(Mr!==(Bt.depthTexture!==null)){if(Mr===!0&&ir===null){if(ir=new L(Vn,mr),Oe===!0)ir.format=M,ir.type=F}Bt.dispose(),Bt.depthTexture=Mr?ir:null,Bt.resolveDepthBuffer=Mr,Bt.storeMultisampledDepthBuffer=Mr}for(let Ur=0;Ur<hr.length;Ur++){let Ar=hr[Ur];if(Ar.setSize)Ar.setSize(Vn,mr);if(Mr&&Ar.needsDepthTexture===!0&&Ar.setDepthTexture)Ar.setDepthTexture(ir)}},this.begin=function(_r,Vn){if($n)return!1;if(_r.toneMapping===N&&hr.length===0)return!1;if(ur=Vn,Vn!==null){let{width:mr,height:Mr}=Vn;if(Bt.width!==mr||Bt.height!==Mr)this.setSize(mr,Mr)}if(pr===!1)_r.setRenderTarget(Bt);return Kn=_r.toneMapping,_r.toneMapping=N,!0},this.hasRenderPass=function(){return pr},this.end=function(_r){_r.toneMapping=Kn,$n=!0;let Vn=performance.now(),mr=(Vn-xr)/1000;xr=Vn;let Mr=Bt,Ur=en;for(let Ar=0;Ar<hr.length;Ar++){let Lr=hr[Ar];if(Lr.enabled===!1)continue;if(Lr.render(_r,Ur,Mr,mr),Lr.needsSwap!==!1)Mr=Ur,Ur=Ur===en?Qn:en}if(er!==_r.outputColorSpace||dr!==_r.toneMapping){if(er=_r.outputColorSpace,dr=_r.toneMapping,fr.defines={},a.getTransfer(er)===i)fr.defines.SRGB_TRANSFER="";let Ar=gh[dr];if(Ar)fr.defines[Ar]="";fr.needsUpdate=!0}fr.uniforms.tDiffuse.value=Mr.texture,_r.setRenderTarget(ur),_r.render(sr,nr),ur=null,$n=!1},this.isCompositing=function(){return $n},this.dispose=function(){if(Bt.dispose(),en!==null)en.dispose();if(Qn!==null)Qn.dispose();if(ir!==null)ir.dispose();tr.dispose(),fr.dispose()}}var Ru=new A,Cu=new L(1,1),wu=new sn(1),Pu=new tn,Lu=new qn,yu=new ne,au=[],ou=[],iu=new Float32Array(16),su=new Float32Array(9),lu=new Float32Array(4);function Zi(k,Te,se){let We=k[0];if(We<=0||We>0)return k;let Rt=Te*se,Oe=au[Rt];if(Oe===void 0)Oe=new Float32Array(Rt),au[Rt]=Oe;if(Te!==0){We.toArray(Oe,0);for(let Bt=1,en=0;Bt!==Te;++Bt)en+=se,k[Bt].toArray(Oe,en)}return Oe}function co(k,Te){if(k.length!==Te.length)return!1;for(let se=0,We=k.length;se<We;se++)if(k[se]!==Te[se])return!1;return!0}function po(k,Te){for(let se=0,We=Te.length;se<We;se++)k[se]=Te[se]}function cl(k,Te){let se=ou[Te];if(se===void 0)se=new Int32Array(Te),ou[Te]=se;for(let We=0;We!==Te;++We)se[We]=k.allocateTextureUnit();return se}function Sh(k,Te){let se=this.cache;if(se[0]===Te)return;k.uniform1f(this.addr,Te),se[0]=Te}function vh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2f(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(co(se,Te))return;k.uniform2fv(this.addr,Te),po(se,Te)}}function Eh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3f(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else if(Te.r!==void 0){if(se[0]!==Te.r||se[1]!==Te.g||se[2]!==Te.b)k.uniform3f(this.addr,Te.r,Te.g,Te.b),se[0]=Te.r,se[1]=Te.g,se[2]=Te.b}else{if(co(se,Te))return;k.uniform3fv(this.addr,Te),po(se,Te)}}function Mh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4f(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(co(se,Te))return;k.uniform4fv(this.addr,Te),po(se,Te)}}function Th(k,Te){let se=this.cache,We=Te.elements;if(We===void 0){if(co(se,Te))return;k.uniformMatrix2fv(this.addr,!1,Te),po(se,Te)}else{if(co(se,We))return;lu.set(We),k.uniformMatrix2fv(this.addr,!1,lu),po(se,We)}}function bh(k,Te){let se=this.cache,We=Te.elements;if(We===void 0){if(co(se,Te))return;k.uniformMatrix3fv(this.addr,!1,Te),po(se,Te)}else{if(co(se,We))return;su.set(We),k.uniformMatrix3fv(this.addr,!1,su),po(se,We)}}function Ah(k,Te){let se=this.cache,We=Te.elements;if(We===void 0){if(co(se,Te))return;k.uniformMatrix4fv(this.addr,!1,Te),po(se,Te)}else{if(co(se,We))return;iu.set(We),k.uniformMatrix4fv(this.addr,!1,iu),po(se,We)}}function Rh(k,Te){let se=this.cache;if(Te=Number(Te),se[0]===Te)return;k.uniform1i(this.addr,Te),se[0]=Te}function Ch(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2i(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(co(se,Te))return;k.uniform2iv(this.addr,Te),po(se,Te)}}function wh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3i(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else{if(co(se,Te))return;k.uniform3iv(this.addr,Te),po(se,Te)}}function Ph(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4i(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(co(se,Te))return;k.uniform4iv(this.addr,Te),po(se,Te)}}function Lh(k,Te){let se=this.cache;if(se[0]===Te)return;k.uniform1ui(this.addr,Te),se[0]=Te}function yh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2ui(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(co(se,Te))return;k.uniform2uiv(this.addr,Te),po(se,Te)}}function Dh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3ui(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else{if(co(se,Te))return;k.uniform3uiv(this.addr,Te),po(se,Te)}}function Uh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4ui(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(co(se,Te))return;k.uniform4uiv(this.addr,Te),po(se,Te)}}function pl(k){if(k.version===0)k.compareFunction=Qt,k.needsUpdate=!0;return k}function Nh(k,Te,se){let We=this.cache,Rt=se.allocateTextureUnit();if(We[0]!==Rt)k.uniform1i(this.addr,Rt),We[0]=Rt;let Oe;if(this.type===k.SAMPLER_2D_SHADOW)Oe=pl(Cu);else Oe=Ru;se.setTexture2D(Te||Oe,Rt)}function Ih(k,Te,se){let We=this.cache,Rt=se.allocateTextureUnit();if(We[0]!==Rt)k.uniform1i(this.addr,Rt),We[0]=Rt;se.setTexture3D(Te||Lu,Rt)}function Fh(k,Te,se){let We=this.cache,Rt=se.allocateTextureUnit();if(We[0]!==Rt)k.uniform1i(this.addr,Rt),We[0]=Rt;let Oe;if(this.type===k.SAMPLER_CUBE_SHADOW)Oe=pl(wu);else Oe=yu;se.setTextureCube(Te||Oe,Rt)}function Oh(k,Te,se){let We=this.cache,Rt=se.allocateTextureUnit();if(We[0]!==Rt)k.uniform1i(this.addr,Rt),We[0]=Rt;se.setTexture2DArray(Te||Pu,Rt)}function Bh(k){switch(k){case 5126:return Sh;case 35664:return vh;case 35665:return Eh;case 35666:return Mh;case 35674:return Th;case 35675:return bh;case 35676:return Ah;case 5124:case 35670:return Rh;case 35667:case 35671:return Ch;case 35668:case 35672:return wh;case 35669:case 35673:return Ph;case 5125:return Lh;case 36294:return yh;case 36295:return Dh;case 36296:return Uh;case 35678:case 36198:case 36298:case 36306:case 35682:return Nh;case 35679:case 36299:case 36307:return Ih;case 35680:case 36300:case 36308:case 36293:return Fh;case 36289:case 36303:case 36311:case 36292:return Oh}}function Hh(k,Te){k.uniform1fv(this.addr,Te)}function kh(k,Te){let se=Zi(Te,this.size,2);k.uniform2fv(this.addr,se)}function Gh(k,Te){let se=Zi(Te,this.size,3);k.uniform3fv(this.addr,se)}function zh(k,Te){let se=Zi(Te,this.size,4);k.uniform4fv(this.addr,se)}function Vh(k,Te){let se=Zi(Te,this.size,4);k.uniformMatrix2fv(this.addr,!1,se)}function Wh(k,Te){let se=Zi(Te,this.size,9);k.uniformMatrix3fv(this.addr,!1,se)}function Xh(k,Te){let se=Zi(Te,this.size,16);k.uniformMatrix4fv(this.addr,!1,se)}function qh(k,Te){k.uniform1iv(this.addr,Te)}function Kh(k,Te){k.uniform2iv(this.addr,Te)}function Yh(k,Te){k.uniform3iv(this.addr,Te)}function Zh(k,Te){k.uniform4iv(this.addr,Te)}function $h(k,Te){k.uniform1uiv(this.addr,Te)}function jh(k,Te){k.uniform2uiv(this.addr,Te)}function Qh(k,Te){k.uniform3uiv(this.addr,Te)}function Jh(k,Te){k.uniform4uiv(this.addr,Te)}function ex(k,Te,se){let We=this.cache,Rt=Te.length,Oe=cl(se,Rt);if(!co(We,Oe))k.uniform1iv(this.addr,Oe),po(We,Oe);let Bt;if(this.type===k.SAMPLER_2D_SHADOW)Bt=pl(Cu);else Bt=Ru;for(let en=0;en!==Rt;++en)se.setTexture2D(Te[en]||Bt,Oe[en])}function tx(k,Te,se){let We=this.cache,Rt=Te.length,Oe=cl(se,Rt);if(!co(We,Oe))k.uniform1iv(this.addr,Oe),po(We,Oe);for(let Bt=0;Bt!==Rt;++Bt)se.setTexture3D(Te[Bt]||Lu,Oe[Bt])}function nx(k,Te,se){let We=this.cache,Rt=Te.length,Oe=cl(se,Rt);if(!co(We,Oe))k.uniform1iv(this.addr,Oe),po(We,Oe);let Bt;if(this.type===k.SAMPLER_CUBE_SHADOW)Bt=pl(wu);else Bt=yu;for(let en=0;en!==Rt;++en)se.setTextureCube(Te[en]||Bt,Oe[en])}function rx(k,Te,se){let We=this.cache,Rt=Te.length,Oe=cl(se,Rt);if(!co(We,Oe))k.uniform1iv(this.addr,Oe),po(We,Oe);for(let Bt=0;Bt!==Rt;++Bt)se.setTexture2DArray(Te[Bt]||Pu,Oe[Bt])}function ax(k){switch(k){case 5126:return Hh;case 35664:return kh;case 35665:return Gh;case 35666:return zh;case 35674:return Vh;case 35675:return Wh;case 35676:return Xh;case 5124:case 35670:return qh;case 35667:case 35671:return Kh;case 35668:case 35672:return Yh;case 35669:case 35673:return Zh;case 5125:return $h;case 36294:return jh;case 36295:return Qh;case 36296:return Jh;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return rx}}class Du{constructor(k,Te,se){this.id=k,this.addr=se,this.cache=[],this.type=Te.type,this.setValue=Bh(Te.type)}}class Uu{constructor(k,Te,se){this.id=k,this.addr=se,this.cache=[],this.type=Te.type,this.size=Te.size,this.setValue=ax(Te.type)}}class Nu{constructor(k){this.id=k,this.seq=[],this.map={}}setValue(k,Te,se){let We=this.seq;for(let Rt=0,Oe=We.length;Rt!==Oe;++Rt){let Bt=We[Rt];Bt.setValue(k,Te[Bt.id],se)}}}var Ol=/(\w+)(\])?(\[|\.)?/g;function fu(k,Te){k.seq.push(Te),k.map[Te.id]=Te}function ox(k,Te,se){let We=k.name,Rt=We.length;Ol.lastIndex=0;while(!0){let Oe=Ol.exec(We),Bt=Ol.lastIndex,en=Oe[1],Qn=Oe[2]==="]",ir=Oe[3];if(Qn)en=en|0;if(ir===void 0||ir==="["&&Bt+2===Rt){fu(se,ir===void 0?new Du(en,k,Te):new Uu(en,k,Te));break}else{let fr=se.map[en];if(fr===void 0)fr=new Nu(en),fu(se,fr);se=fr}}}class Ds{constructor(k,Te){this.seq=[],this.map={};let se=k.getProgramParameter(Te,k.ACTIVE_UNIFORMS);for(let Oe=0;Oe<se;++Oe){let Bt=k.getActiveUniform(Te,Oe),en=k.getUniformLocation(Te,Bt.name);ox(Bt,en,this)}let We=[],Rt=[];for(let Oe of this.seq)if(Oe.type===k.SAMPLER_2D_SHADOW||Oe.type===k.SAMPLER_CUBE_SHADOW||Oe.type===k.SAMPLER_2D_ARRAY_SHADOW)We.push(Oe);else Rt.push(Oe);if(We.length>0)this.seq=We.concat(Rt)}setValue(k,Te,se,We){let Rt=this.map[Te];if(Rt!==void 0)Rt.setValue(k,se,We)}setOptional(k,Te,se){let We=Te[se];if(We!==void 0)this.setValue(k,se,We)}static upload(k,Te,se,We){for(let Rt=0,Oe=Te.length;Rt!==Oe;++Rt){let Bt=Te[Rt],en=se[Bt.id];if(en.needsUpdate!==!1)Bt.setValue(k,en.value,We)}}static seqWithValue(k,Te){let se=[];for(let We=0,Rt=k.length;We!==Rt;++We){let Oe=k[We];if(Oe.id in Te)se.push(Oe)}return se}}function uu(k,Te,se){let We=k.createShader(Te);return k.shaderSource(We,se),k.compileShader(We),We}var ix=37297,sx=0;function lx(k,Te){let se=k.split(`
`),We=[],Rt=Math.max(Te-6,0),Oe=Math.min(Te+6,se.length);for(let Bt=Rt;Bt<Oe;Bt++){let en=Bt+1;We.push(`${en===Te?">":" "} ${en}: ${se[Bt]}`)}return We.join(`
`)}var du=new l;function fx(k){a._getMatrix(du,a.workingColorSpace,k);let Te=`mat3( ${du.elements.map((se)=>se.toFixed(4))} )`;switch(a.getTransfer(k)){case Jt:return[Te,"LinearTransferOETF"];case i:return[Te,"sRGBTransferOETF"];default:return s("WebGLProgram: Unsupported color space: ",k),[Te,"LinearTransferOETF"]}}function cu(k,Te,se){let We=k.getShaderParameter(Te,k.COMPILE_STATUS),Oe=(k.getShaderInfoLog(Te)||"").trim();if(We&&Oe==="")return"";let Bt=/ERROR: 0:(\d+)/.exec(Oe);if(Bt){let en=parseInt(Bt[1]);return se.toUpperCase()+`

`+Oe+`

`+lx(k.getShaderSource(Te),en)}else return Oe}function ux(k,Te){let se=fx(Te);return[`vec4 ${k}( vec4 value ) {`,`	return ${se[1]}( vec4( ${se[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dx={[Dn]:"Linear",[Fn]:"Reinhard",[Bn]:"Cineon",[In]:"ACESFilmic",[Un]:"AgX",[On]:"Neutral",[ws]:"Custom"};function cx(k,Te){let se=dx[Te];if(se===void 0)return s("WebGLProgram: Unsupported toneMapping:",Te),"vec3 "+k+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+k+"( vec3 color ) { return "+se+"ToneMapping( color ); }"}var ll=new e;function px(){a.getLuminanceCoefficients(ll);let k=ll.x.toFixed(4),Te=ll.y.toFixed(4),se=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${k}, ${Te}, ${se} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function mx(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function hx(k){let Te=[];for(let se in k){let We=k[se];if(We===!1)continue;Te.push("#define "+se+" "+We)}return Te.join(`
`)}function xx(k,Te){let se={},We=k.getProgramParameter(Te,k.ACTIVE_ATTRIBUTES);for(let Rt=0;Rt<We;Rt++){let Oe=k.getActiveAttrib(Te,Rt),Bt=Oe.name,en=1;if(Oe.type===k.FLOAT_MAT2)en=2;if(Oe.type===k.FLOAT_MAT3)en=3;if(Oe.type===k.FLOAT_MAT4)en=4;se[Bt]={type:Oe.type,location:k.getAttribLocation(Te,Bt),locationSize:en}}return se}function ys(k){return k!==""}function pu(k,Te){let se=Te.numSpotLightShadows+Te.numSpotLightMaps-Te.numSpotLightShadowsWithMaps;return k.replace(/NUM_SUN_LIGHTS/g,Te.numSunLights).replace(/NUM_DIR_LIGHTS/g,Te.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Te.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Te.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,se).replace(/NUM_RECT_AREA_LIGHTS/g,Te.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Te.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Te.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Te.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Te.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Te.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Te.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Te.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Te.numLightProbeGrids)}function mu(k,Te){return k.replace(/NUM_CLIPPING_PLANES/g,Te.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Te.numClippingPlanes-Te.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(k){return k.replace(gx,_x)}function _x(k,Te){let se=Ra[Te];if(se===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Te+">");return Hl(se)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(k){return k.replace(Sx,vx)}function vx(k,Te,se,We){let Rt="";for(let Oe=parseInt(Te);Oe<parseInt(se);Oe++)Rt+=We.replace(/\[\s*i\s*\]/g,"[ "+Oe+" ]").replace(/UNROLLED_LOOP_INDEX/g,Oe);return Rt}function xu(k){let Te=`precision ${k.precision} float;
	precision ${k.precision} int;
	precision ${k.precision} sampler2D;
	precision ${k.precision} samplerCube;
	precision ${k.precision} sampler3D;
	precision ${k.precision} sampler2DArray;
	precision ${k.precision} sampler2DShadow;
	precision ${k.precision} samplerCubeShadow;
	precision ${k.precision} sampler2DArrayShadow;
	precision ${k.precision} isampler2D;
	precision ${k.precision} isampler3D;
	precision ${k.precision} isamplerCube;
	precision ${k.precision} isampler2DArray;
	precision ${k.precision} usampler2D;
	precision ${k.precision} usampler3D;
	precision ${k.precision} usamplerCube;
	precision ${k.precision} usampler2DArray;
	`;if(k.precision==="highp")Te+=`
#define HIGH_PRECISION`;else if(k.precision==="mediump")Te+=`
#define MEDIUM_PRECISION`;else if(k.precision==="lowp")Te+=`
#define LOW_PRECISION`;return Te}var Ex={[ie]:"SHADOWMAP_TYPE_PCF",[te]:"SHADOWMAP_TYPE_VSM"};function Mx(k){return Ex[k.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[Y]:"ENVMAP_MODE_REFRACTION"};function bx(k){if(k.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Tx[k.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ax={[es]:"ENVMAP_BLENDING_MULTIPLY",[ts]:"ENVMAP_BLENDING_MIX",[ns]:"ENVMAP_BLENDING_ADD"};function Rx(k){if(k.envMap===!1)return"ENVMAP_BLENDING_NONE";return Ax[k.combine]||"ENVMAP_BLENDING_NONE"}function Cx(k,Te,se,We){let Rt=k.getContext(),{defines:Oe,vertexShader:Bt,fragmentShader:en}=se,Qn=Mx(se),ir=se.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",tr=bx(se),fr=Rx(se),sr=mx(se),nr=hx(Oe),er=Rt.createProgram(),dr,$n,Kn=se.glslVersion?"#version "+se.glslVersion+`
`:"";if(se.isRawShaderMaterial){if(dr=["#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,nr].filter(ys).join(`
`),dr.length>0)dr+=`
`;if($n=["#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,nr].filter(ys).join(`
`),$n.length>0)$n+=`
`}else dr=[xu(se),"#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,nr,se.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",se.batching?"#define USE_BATCHING":"",se.batchingColor?"#define USE_BATCHING_COLOR":"",se.instancing?"#define USE_INSTANCING":"",se.instancingColor?"#define USE_INSTANCING_COLOR":"",se.instancingMorph?"#define USE_INSTANCING_MORPH":"",se.useFog&&se.fog?"#define USE_FOG":"",se.useFog&&se.fogExp2?"#define FOG_EXP2":"",se.map?"#define USE_MAP":"",se.envMap?"#define USE_ENVMAP":"",se.envMap?"#define "+tr:"",se.lightMap?"#define USE_LIGHTMAP":"",se.aoMap?"#define USE_AOMAP":"",se.bumpMap?"#define USE_BUMPMAP":"",se.normalMap?"#define USE_NORMALMAP":"",se.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",se.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",se.displacementMap?"#define USE_DISPLACEMENTMAP":"",se.emissiveMap?"#define USE_EMISSIVEMAP":"",se.anisotropy?"#define USE_ANISOTROPY":"",se.anisotropyMap?"#define USE_ANISOTROPYMAP":"",se.clearcoatMap?"#define USE_CLEARCOATMAP":"",se.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",se.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",se.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",se.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",se.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",se.specularMap?"#define USE_SPECULARMAP":"",se.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",se.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",se.roughnessMap?"#define USE_ROUGHNESSMAP":"",se.metalnessMap?"#define USE_METALNESSMAP":"",se.alphaMap?"#define USE_ALPHAMAP":"",se.alphaHash?"#define USE_ALPHAHASH":"",se.transmission?"#define USE_TRANSMISSION":"",se.transmissionMap?"#define USE_TRANSMISSIONMAP":"",se.thicknessMap?"#define USE_THICKNESSMAP":"",se.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",se.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",se.mapUv?"#define MAP_UV "+se.mapUv:"",se.alphaMapUv?"#define ALPHAMAP_UV "+se.alphaMapUv:"",se.lightMapUv?"#define LIGHTMAP_UV "+se.lightMapUv:"",se.aoMapUv?"#define AOMAP_UV "+se.aoMapUv:"",se.emissiveMapUv?"#define EMISSIVEMAP_UV "+se.emissiveMapUv:"",se.bumpMapUv?"#define BUMPMAP_UV "+se.bumpMapUv:"",se.normalMapUv?"#define NORMALMAP_UV "+se.normalMapUv:"",se.displacementMapUv?"#define DISPLACEMENTMAP_UV "+se.displacementMapUv:"",se.metalnessMapUv?"#define METALNESSMAP_UV "+se.metalnessMapUv:"",se.roughnessMapUv?"#define ROUGHNESSMAP_UV "+se.roughnessMapUv:"",se.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+se.anisotropyMapUv:"",se.clearcoatMapUv?"#define CLEARCOATMAP_UV "+se.clearcoatMapUv:"",se.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+se.clearcoatNormalMapUv:"",se.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+se.clearcoatRoughnessMapUv:"",se.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+se.diffuseRoughnessMapUv:"",se.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+se.iridescenceMapUv:"",se.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+se.iridescenceThicknessMapUv:"",se.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+se.sheenColorMapUv:"",se.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+se.sheenRoughnessMapUv:"",se.specularMapUv?"#define SPECULARMAP_UV "+se.specularMapUv:"",se.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+se.specularColorMapUv:"",se.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+se.specularIntensityMapUv:"",se.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+se.transmissionMapUv:"",se.thicknessMapUv?"#define THICKNESSMAP_UV "+se.thicknessMapUv:"",se.vertexTangents&&se.flatShading===!1?"#define USE_TANGENT":"",se.vertexNormals?"#define HAS_NORMAL":"",se.vertexColors?"#define USE_COLOR":"",se.vertexAlphas?"#define USE_COLOR_ALPHA":"",se.vertexUv1s?"#define USE_UV1":"",se.vertexUv2s?"#define USE_UV2":"",se.vertexUv3s?"#define USE_UV3":"",se.pointsUvs?"#define USE_POINTS_UV":"",se.flatShading?"#define FLAT_SHADED":"",se.skinning?"#define USE_SKINNING":"",se.morphTargets?"#define USE_MORPHTARGETS":"",se.morphNormals&&se.flatShading===!1?"#define USE_MORPHNORMALS":"",se.morphColors?"#define USE_MORPHCOLORS":"",se.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+se.morphTextureStride:"",se.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+se.morphTargetsCount:"",se.doubleSided?"#define DOUBLE_SIDED":"",se.flipSided?"#define FLIP_SIDED":"",se.shadowMapEnabled?"#define USE_SHADOWMAP":"",se.shadowMapEnabled?"#define "+Qn:"",se.sizeAttenuation?"#define USE_SIZEATTENUATION":"",se.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",se.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),$n=[xu(se),"#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,nr,se.useFog&&se.fog?"#define USE_FOG":"",se.useFog&&se.fogExp2?"#define FOG_EXP2":"",se.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",se.map?"#define USE_MAP":"",se.matcap?"#define USE_MATCAP":"",se.envMap?"#define USE_ENVMAP":"",se.envMap?"#define "+ir:"",se.envMap?"#define "+tr:"",se.envMap?"#define "+fr:"",se.envMapPMREM?"#define ENVMAP_MAX_LOD "+se.envMapMaxLod+".0":"",se.envMapPMREM?"#define ENVMAP_SIZE "+se.envMapSize+".0":"",se.lightMap?"#define USE_LIGHTMAP":"",se.aoMap?"#define USE_AOMAP":"",se.bumpMap?"#define USE_BUMPMAP":"",se.normalMap?"#define USE_NORMALMAP":"",se.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",se.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",se.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",se.emissiveMap?"#define USE_EMISSIVEMAP":"",se.anisotropy?"#define USE_ANISOTROPY":"",se.anisotropyMap?"#define USE_ANISOTROPYMAP":"",se.clearcoat?"#define USE_CLEARCOAT":"",se.clearcoatMap?"#define USE_CLEARCOATMAP":"",se.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",se.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",se.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",se.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",se.dispersion?"#define USE_DISPERSION":"",se.retroreflection?"#define USE_RETROREFLECTION":"",se.iridescence?"#define USE_IRIDESCENCE":"",se.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",se.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",se.specularMap?"#define USE_SPECULARMAP":"",se.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",se.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",se.roughnessMap?"#define USE_ROUGHNESSMAP":"",se.metalnessMap?"#define USE_METALNESSMAP":"",se.alphaMap?"#define USE_ALPHAMAP":"",se.alphaTest?"#define USE_ALPHATEST":"",se.alphaHash?"#define USE_ALPHAHASH":"",se.sheen?"#define USE_SHEEN":"",se.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",se.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",se.transmission?"#define USE_TRANSMISSION":"",se.transmissionMap?"#define USE_TRANSMISSIONMAP":"",se.thicknessMap?"#define USE_THICKNESSMAP":"",se.vertexTangents&&se.flatShading===!1?"#define USE_TANGENT":"",se.vertexColors||se.instancingColor?"#define USE_COLOR":"",se.vertexAlphas||se.batchingColor?"#define USE_COLOR_ALPHA":"",se.vertexUv1s?"#define USE_UV1":"",se.vertexUv2s?"#define USE_UV2":"",se.vertexUv3s?"#define USE_UV3":"",se.pointsUvs?"#define USE_POINTS_UV":"",se.gradientMap?"#define USE_GRADIENTMAP":"",se.flatShading?"#define FLAT_SHADED":"",se.doubleSided?"#define DOUBLE_SIDED":"",se.flipSided?"#define FLIP_SIDED":"",se.shadowMapEnabled?"#define USE_SHADOWMAP":"",se.shadowMapEnabled?"#define "+Qn:"",se.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",se.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",se.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",se.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",se.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",se.toneMapping!==N?"#define TONE_MAPPING":"",se.toneMapping!==N?Ra.tonemapping_pars_fragment:"",se.toneMapping!==N?cx("toneMapping",se.toneMapping):"",se.dithering?"#define DITHERING":"",se.opaque?"#define OPAQUE":"",Ra.colorspace_pars_fragment,ux("linearToOutputTexel",se.outputColorSpace),px(),se.useDepthPacking?"#define DEPTH_PACKING "+se.depthPacking:"",`
`].filter(ys).join(`
`);if(Bt=Hl(Bt),Bt=pu(Bt,se),Bt=mu(Bt,se),en=Hl(en),en=pu(en,se),en=mu(en,se),Bt=hu(Bt),en=hu(en),se.isRawShaderMaterial!==!0)Kn=`#version 300 es
`,dr=[sr,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+dr,$n=["#define varying in",se.glslVersion===Es?"":"layout(location = 0) out highp vec4 pc_fragColor;",se.glslVersion===Es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+$n;let ur=Kn+dr+Bt,hr=Kn+$n+en,pr=uu(Rt,Rt.VERTEX_SHADER,ur),xr=uu(Rt,Rt.FRAGMENT_SHADER,hr);if(Rt.attachShader(er,pr),Rt.attachShader(er,xr),se.index0AttributeName!==void 0)Rt.bindAttribLocation(er,0,se.index0AttributeName);else if(se.hasPositionAttribute===!0)Rt.bindAttribLocation(er,0,"position");Rt.linkProgram(er);function _r(Ur){if(k.debug.checkShaderErrors){let Ar=Rt.getProgramInfoLog(er)||"",Lr=Rt.getShaderInfoLog(pr)||"",Cr=Rt.getShaderInfoLog(xr)||"",yr=Ar.trim(),Or=Lr.trim(),Vr=Cr.trim(),wr=!0,Yr=!0;if(Rt.getProgramParameter(er,Rt.LINK_STATUS)===!1)if(wr=!1,typeof k.debug.onShaderError==="function")k.debug.onShaderError(Rt,er,pr,xr);else{let Hr=cu(Rt,pr,"vertex"),Wr=cu(Rt,xr,"fragment");t("WebGLProgram: Shader Error "+Rt.getError()+" - VALIDATE_STATUS "+Rt.getProgramParameter(er,Rt.VALIDATE_STATUS)+`

Material Name: `+Ur.name+`
Material Type: `+Ur.type+`

Program Info Log: `+yr+`
`+Hr+`
`+Wr)}else if(yr!=="")s("WebGLProgram: Program Info Log:",yr);else if(Or===""||Vr==="")Yr=!1;if(Yr)Ur.diagnostics={runnable:wr,programLog:yr,vertexShader:{log:Or,prefix:dr},fragmentShader:{log:Vr,prefix:$n}}}Rt.deleteShader(pr),Rt.deleteShader(xr),Vn=new Ds(Rt,er),mr=xx(Rt,er)}let Vn;this.getUniforms=function(){if(Vn===void 0)_r(this);return Vn};let mr;this.getAttributes=function(){if(mr===void 0)_r(this);return mr};let Mr=se.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Mr===!1)Mr=Rt.getProgramParameter(er,ix);return Mr},this.destroy=function(){We.releaseStatesOfProgram(this),Rt.deleteProgram(er),this.program=void 0},this.type=se.shaderType,this.name=se.shaderName,this.id=sx++,this.cacheKey=Te,this.usedTimes=1,this.program=er,this.vertexShader=pr,this.fragmentShader=xr,this}var wx=0;class Iu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(k,Te,se){let We=this._getShaderCacheForMaterial(k);if(We.has(Te)===!1)We.add(Te),Te.usedTimes++;if(We.has(se)===!1)We.add(se),se.usedTimes++;return this}remove(k){let Te=this.materialCache.get(k);for(let se of Te)if(se.usedTimes--,se.usedTimes===0)this.shaderCache.delete(se.code);return this.materialCache.delete(k),this}getVertexShaderStage(k){return this._getShaderStage(k.vertexShader)}getFragmentShaderStage(k){return this._getShaderStage(k.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(k){let Te=this.materialCache,se=Te.get(k);if(se===void 0)se=new Set,Te.set(k,se);return se}_getShaderStage(k){let Te=this.shaderCache,se=Te.get(k);if(se===void 0)se=new Fu(k),Te.set(k,se);return se}}class Fu{constructor(k){this.id=wx++,this.code=k,this.usedTimes=0}}function Px(k){return k===P||k===ve||k===Se}function Lx(k,Te,se,We,Rt,Oe){let Bt=new os,en=new Iu,Qn=new Set,ir=[],tr=new Map,fr=We.logarithmicDepthBuffer,sr={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function nr(Vn){if(Qn.add(Vn),Vn===0)return"uv";return`uv${Vn}`}function er(Vn,mr,Mr,Ur,Ar,Lr){let Cr=Ur.fog,yr=Ar.geometry,Or=Vn.isMeshStandardMaterial||Vn.isMeshLambertMaterial||Vn.isMeshPhongMaterial?Ur.environment:null,Vr=Vn.isMeshStandardMaterial||Vn.isMeshLambertMaterial&&!Vn.envMap||Vn.isMeshPhongMaterial&&!Vn.envMap,wr=Te.get(Vn.envMap||Or,Vr),Yr=sr[Vn.type],Hr=We.precision;if(Vn.precision!==null){if(Hr=We.getMaxPrecision(Vn.precision),Hr!==Vn.precision)s("WebGLProgram.getParameters:",Vn.precision,"not supported, using",Hr,"instead.")}let Wr=yr.morphAttributes.position||yr.morphAttributes.normal||yr.morphAttributes.color,_a=Wr!==void 0?Wr.length:0,ca=0;if(yr.morphAttributes.position!==void 0)ca=1;if(yr.morphAttributes.normal!==void 0)ca=2;if(yr.morphAttributes.color!==void 0)ca=3;let Gr,qr,ua,Sa;if(Yr){let ra=ii[Yr];Gr=ra.vertexShader,qr=ra.fragmentShader}else{Gr=Vn.vertexShader,qr=Vn.fragmentShader;let ra=en.getVertexShaderStage(Vn),wa=en.getFragmentShaderStage(Vn);en.update(Vn,ra,wa),ua=ra.id,Sa=wa.id}let Ma=k.getRenderTarget(),ha=k.state.buffers.depth.getReversed(),ja=Ar.isInstancedMesh===!0,Ia=Ar.isBatchedMesh===!0,ya=!!Vn.map,Ya=!!Vn.matcap,Ba=!!wr,ro=Ba&&wr.isPMREMTexture===!0,io=!!Vn.aoMap,Eo=!!Vn.lightMap,Ko=!!Vn.bumpMap&&Vn.wireframe===!1,ao=!!Vn.normalMap,Mo=!!Vn.displacementMap,Fo=!!Vn.emissiveMap,Po=!!Vn.metalnessMap,Yo=!!Vn.roughnessMap,vr=Vn.anisotropy>0,Zo=Vn.clearcoat>0,Va=Vn.diffuseRoughness>0,go=Vn.dispersion>0,ea=Vn.retroreflectivity>0,Xa=Vn.iridescence>0,va=Vn.sheen>0,Ta=Vn.transmission>0,To=vr&&!!Vn.anisotropyMap,cr=Zo&&!!Vn.clearcoatMap,rr=Zo&&!!Vn.clearcoatNormalMap,Tr=Zo&&!!Vn.clearcoatRoughnessMap,zr=Va&&!!Vn.diffuseRoughnessMap,Br=Xa&&!!Vn.iridescenceMap,Kr=Xa&&!!Vn.iridescenceThicknessMap,jr=va&&!!Vn.sheenColorMap,Dr=va&&!!Vn.sheenRoughnessMap,Ir=!!Vn.specularMap,$r=!!Vn.specularColorMap,xa=!!Vn.specularIntensityMap,gr=Ta&&!!Vn.transmissionMap,Nr=Ta&&!!Vn.thicknessMap,kr=!!Vn.gradientMap,Xr=!!Vn.alphaMap,na=Vn.alphaTest>0,oa=!!Vn.alphaHash,sa=!!Vn.extensions,Zr=N;if(Vn.toneMapped){if(Ma===null||Ma.isXRRenderTarget===!0)Zr=k.toneMapping}let Aa=ro?wr.isCompressedCubeTexture?wr.image[0].mipmaps:wr.mipmaps:null,pa={shaderID:Yr,shaderType:Vn.type,shaderName:Vn.name,vertexShader:Gr,fragmentShader:qr,defines:Vn.defines,customVertexShaderID:ua,customFragmentShaderID:Sa,isRawShaderMaterial:Vn.isRawShaderMaterial===!0,glslVersion:Vn.glslVersion,precision:Hr,batching:Ia,batchingColor:Ia&&Ar._colorsTexture!==null,instancing:ja,instancingColor:ja&&Ar.instanceColor!==null,instancingMorph:ja&&Ar.morphTexture!==null,outputColorSpace:Ma===null?k.outputColorSpace:Ma.isXRRenderTarget===!0?Ma.texture.colorSpace:a.workingColorSpace,alphaToCoverage:!!Vn.alphaToCoverage,map:ya,matcap:Ya,envMap:Ba,envMapMode:Ba&&wr.mapping,envMapPMREM:ro,envMapMaxLod:ro?Aa.length-1:null,envMapSize:ro?Aa[0].width:null,aoMap:io,lightMap:Eo,bumpMap:Ko,normalMap:ao,displacementMap:Mo,emissiveMap:Fo,normalMapObjectSpace:ao&&Vn.normalMapType===rs,normalMapTangentSpace:ao&&Vn.normalMapType===At,packedNormalMap:ao&&Vn.normalMapType===At&&Px(Vn.normalMap.format),metalnessMap:Po,roughnessMap:Yo,anisotropy:vr,anisotropyMap:To,clearcoat:Zo,clearcoatMap:cr,clearcoatNormalMap:rr,clearcoatRoughnessMap:Tr,diffuseRoughness:Va,diffuseRoughnessMap:zr,dispersion:go,retroreflection:ea,iridescence:Xa,iridescenceMap:Br,iridescenceThicknessMap:Kr,sheen:va,sheenColorMap:jr,sheenRoughnessMap:Dr,specularMap:Ir,specularColorMap:$r,specularIntensityMap:xa,transmission:Ta,transmissionMap:gr,thicknessMap:Nr,gradientMap:kr,opaque:Vn.transparent===!1&&Vn.blending===G&&Vn.alphaToCoverage===!1,alphaMap:Xr,alphaTest:na,alphaHash:oa,combine:Vn.combine,mapUv:ya&&nr(Vn.map.channel),aoMapUv:io&&nr(Vn.aoMap.channel),lightMapUv:Eo&&nr(Vn.lightMap.channel),bumpMapUv:Ko&&nr(Vn.bumpMap.channel),normalMapUv:ao&&nr(Vn.normalMap.channel),displacementMapUv:Mo&&nr(Vn.displacementMap.channel),emissiveMapUv:Fo&&nr(Vn.emissiveMap.channel),metalnessMapUv:Po&&nr(Vn.metalnessMap.channel),roughnessMapUv:Yo&&nr(Vn.roughnessMap.channel),anisotropyMapUv:To&&nr(Vn.anisotropyMap.channel),clearcoatMapUv:cr&&nr(Vn.clearcoatMap.channel),clearcoatNormalMapUv:rr&&nr(Vn.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tr&&nr(Vn.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:zr&&nr(Vn.diffuseRoughnessMap.channel),iridescenceMapUv:Br&&nr(Vn.iridescenceMap.channel),iridescenceThicknessMapUv:Kr&&nr(Vn.iridescenceThicknessMap.channel),sheenColorMapUv:jr&&nr(Vn.sheenColorMap.channel),sheenRoughnessMapUv:Dr&&nr(Vn.sheenRoughnessMap.channel),specularMapUv:Ir&&nr(Vn.specularMap.channel),specularColorMapUv:$r&&nr(Vn.specularColorMap.channel),specularIntensityMapUv:xa&&nr(Vn.specularIntensityMap.channel),transmissionMapUv:gr&&nr(Vn.transmissionMap.channel),thicknessMapUv:Nr&&nr(Vn.thicknessMap.channel),alphaMapUv:Xr&&nr(Vn.alphaMap.channel),vertexTangents:!!yr.attributes.tangent&&(ao||vr),vertexNormals:!!yr.attributes.normal,vertexColors:Vn.vertexColors,vertexAlphas:Vn.vertexColors===!0&&!!yr.attributes.color&&yr.attributes.color.itemSize===4,pointsUvs:Ar.isPoints===!0&&!!yr.attributes.uv&&(ya||Xr),fog:!!Cr,useFog:Vn.fog===!0,fogExp2:!!Cr&&Cr.isFogExp2,flatShading:Vn.wireframe===!1&&(Vn.flatShading===!0||yr.attributes.normal===void 0&&ao===!1&&(Vn.isMeshLambertMaterial||Vn.isMeshPhongMaterial||Vn.isMeshStandardMaterial||Vn.isMeshPhysicalMaterial)),sizeAttenuation:Vn.sizeAttenuation===!0,logarithmicDepthBuffer:fr,reversedDepthBuffer:ha,skinning:Ar.isSkinnedMesh===!0,hasPositionAttribute:yr.attributes.position!==void 0,morphTargets:yr.morphAttributes.position!==void 0,morphNormals:yr.morphAttributes.normal!==void 0,morphColors:yr.morphAttributes.color!==void 0,morphTargetsCount:_a,morphTextureStride:ca,numSunLights:mr.sun.length,numDirLights:mr.directional.length,numPointLights:mr.point.length,numSpotLights:mr.spot.length,numSpotLightMaps:mr.spotLightMap.length,numRectAreaLights:mr.rectArea.length,numHemiLights:mr.hemi.length,numSunLightShadows:mr.sunShadowMap.length,numDirLightShadows:mr.directionalShadowMap.length,numPointLightShadows:mr.pointShadowMap.length,numSpotLightShadows:mr.spotShadowMap.length,numSpotLightShadowsWithMaps:mr.numSpotLightShadowsWithMaps,numLightProbeGrids:Lr.filter((ra)=>ra.texture!==null).length,numClippingPlanes:Oe.numPlanes,numClipIntersection:Oe.numIntersection,dithering:Vn.dithering,shadowMapEnabled:k.shadowMap.enabled&&Mr.length>0,shadowMapType:k.shadowMap.type,toneMapping:Zr,decodeVideoTexture:ya&&Vn.map.isVideoTexture===!0&&a.getTransfer(Vn.map.colorSpace)===i,decodeVideoTextureEmissive:Fo&&Vn.emissiveMap.isVideoTexture===!0&&a.getTransfer(Vn.emissiveMap.colorSpace)===i,premultipliedAlpha:Vn.premultipliedAlpha,doubleSided:Vn.side===p,flipSided:Vn.side===m,useDepthPacking:Vn.depthPacking>=0,depthPacking:Vn.depthPacking||0,index0AttributeName:Vn.index0AttributeName,extensionClipCullDistance:sa&&Vn.extensions.clipCullDistance===!0&&se.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(sa&&Vn.extensions.multiDraw===!0||Ia)&&se.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:se.has("KHR_parallel_shader_compile"),customProgramCacheKey:Vn.customProgramCacheKey()};return pa.vertexUv1s=Qn.has(1),pa.vertexUv2s=Qn.has(2),pa.vertexUv3s=Qn.has(3),Qn.clear(),pa}function dr(Vn){let mr=[];if(Vn.shaderID)mr.push(Vn.shaderID);else mr.push(Vn.customVertexShaderID),mr.push(Vn.customFragmentShaderID);if(Vn.defines!==void 0)for(let Mr in Vn.defines)mr.push(Mr),mr.push(Vn.defines[Mr]);if(Vn.isRawShaderMaterial===!1)$n(mr,Vn),Kn(mr,Vn);return mr.push(Vn.customProgramCacheKey),mr.join()}function $n(Vn,mr){Vn.push(mr.precision),Vn.push(mr.outputColorSpace),Vn.push(mr.envMapMode),Vn.push(mr.envMapPMREM),Vn.push(mr.envMapMaxLod),Vn.push(mr.envMapSize),Vn.push(mr.mapUv),Vn.push(mr.alphaMapUv),Vn.push(mr.lightMapUv),Vn.push(mr.aoMapUv),Vn.push(mr.bumpMapUv),Vn.push(mr.normalMapUv),Vn.push(mr.displacementMapUv),Vn.push(mr.emissiveMapUv),Vn.push(mr.metalnessMapUv),Vn.push(mr.roughnessMapUv),Vn.push(mr.anisotropyMapUv),Vn.push(mr.clearcoatMapUv),Vn.push(mr.clearcoatNormalMapUv),Vn.push(mr.clearcoatRoughnessMapUv),Vn.push(mr.diffuseRoughnessMapUv),Vn.push(mr.iridescenceMapUv),Vn.push(mr.iridescenceThicknessMapUv),Vn.push(mr.sheenColorMapUv),Vn.push(mr.sheenRoughnessMapUv),Vn.push(mr.specularMapUv),Vn.push(mr.specularColorMapUv),Vn.push(mr.specularIntensityMapUv),Vn.push(mr.transmissionMapUv),Vn.push(mr.thicknessMapUv),Vn.push(mr.combine),Vn.push(mr.fogExp2),Vn.push(mr.sizeAttenuation),Vn.push(mr.morphTargetsCount),Vn.push(mr.numSunLights),Vn.push(mr.numDirLights),Vn.push(mr.numPointLights),Vn.push(mr.numSpotLights),Vn.push(mr.numSpotLightMaps),Vn.push(mr.numHemiLights),Vn.push(mr.numRectAreaLights),Vn.push(mr.numSunLightShadows),Vn.push(mr.numDirLightShadows),Vn.push(mr.numPointLightShadows),Vn.push(mr.numSpotLightShadows),Vn.push(mr.numSpotLightShadowsWithMaps),Vn.push(mr.numLightProbeGrids),Vn.push(mr.shadowMapType),Vn.push(mr.toneMapping),Vn.push(mr.numClippingPlanes),Vn.push(mr.numClipIntersection),Vn.push(mr.depthPacking)}function Kn(Vn,mr){if(Bt.disableAll(),mr.instancing)Bt.enable(0);if(mr.instancingColor)Bt.enable(1);if(mr.instancingMorph)Bt.enable(2);if(mr.matcap)Bt.enable(3);if(mr.envMap)Bt.enable(4);if(mr.normalMapObjectSpace)Bt.enable(5);if(mr.normalMapTangentSpace)Bt.enable(6);if(mr.clearcoat)Bt.enable(7);if(mr.iridescence)Bt.enable(8);if(mr.alphaTest)Bt.enable(9);if(mr.vertexColors)Bt.enable(10);if(mr.vertexAlphas)Bt.enable(11);if(mr.vertexUv1s)Bt.enable(12);if(mr.vertexUv2s)Bt.enable(13);if(mr.vertexUv3s)Bt.enable(14);if(mr.vertexTangents)Bt.enable(15);if(mr.anisotropy)Bt.enable(16);if(mr.alphaHash)Bt.enable(17);if(mr.batching)Bt.enable(18);if(mr.dispersion)Bt.enable(19);if(mr.retroreflection)Bt.enable(24);if(mr.diffuseRoughness)Bt.enable(25);if(mr.batchingColor)Bt.enable(20);if(mr.gradientMap)Bt.enable(21);if(mr.packedNormalMap)Bt.enable(22);if(mr.vertexNormals)Bt.enable(23);if(Vn.push(Bt.mask),Bt.disableAll(),mr.fog)Bt.enable(0);if(mr.useFog)Bt.enable(1);if(mr.flatShading)Bt.enable(2);if(mr.logarithmicDepthBuffer)Bt.enable(3);if(mr.reversedDepthBuffer)Bt.enable(4);if(mr.skinning)Bt.enable(5);if(mr.morphTargets)Bt.enable(6);if(mr.morphNormals)Bt.enable(7);if(mr.morphColors)Bt.enable(8);if(mr.premultipliedAlpha)Bt.enable(9);if(mr.shadowMapEnabled)Bt.enable(10);if(mr.doubleSided)Bt.enable(11);if(mr.flipSided)Bt.enable(12);if(mr.useDepthPacking)Bt.enable(13);if(mr.dithering)Bt.enable(14);if(mr.transmission)Bt.enable(15);if(mr.sheen)Bt.enable(16);if(mr.opaque)Bt.enable(17);if(mr.pointsUvs)Bt.enable(18);if(mr.decodeVideoTexture)Bt.enable(19);if(mr.decodeVideoTextureEmissive)Bt.enable(20);if(mr.alphaToCoverage)Bt.enable(21);if(mr.numLightProbeGrids>0)Bt.enable(22);if(mr.hasPositionAttribute)Bt.enable(23);Vn.push(Bt.mask)}function ur(Vn){let mr=sr[Vn.type],Mr;if(mr){let Ur=ii[mr];Mr=lr.clone(Ur.uniforms)}else Mr=Vn.uniforms;return Mr}function hr(Vn,mr){let Mr=tr.get(mr);if(Mr!==void 0)++Mr.usedTimes;else Mr=new Cx(k,mr,Vn,Rt),ir.push(Mr),tr.set(mr,Mr);return Mr}function pr(Vn){if(--Vn.usedTimes===0){let mr=ir.indexOf(Vn);ir[mr]=ir[ir.length-1],ir.pop(),tr.delete(Vn.cacheKey),Vn.destroy()}}function xr(Vn){en.remove(Vn)}function _r(){en.dispose()}return{getParameters:er,getProgramCacheKey:dr,getUniforms:ur,acquireProgram:hr,releaseProgram:pr,releaseShaderCache:xr,programs:ir,dispose:_r}}function yx(){let k=new WeakMap;function Te(Bt){return k.has(Bt)}function se(Bt){let en=k.get(Bt);if(en===void 0)en={},k.set(Bt,en);return en}function We(Bt){k.delete(Bt)}function Rt(Bt,en,Qn){k.get(Bt)[en]=Qn}function Oe(){k=new WeakMap}return{has:Te,get:se,remove:We,update:Rt,dispose:Oe}}function Dx(k,Te){if(k.groupOrder!==Te.groupOrder)return k.groupOrder-Te.groupOrder;else if(k.renderOrder!==Te.renderOrder)return k.renderOrder-Te.renderOrder;else if(k.material.id!==Te.material.id)return k.material.id-Te.material.id;else if(k.materialVariant!==Te.materialVariant)return k.materialVariant-Te.materialVariant;else if(k.z!==Te.z)return k.z-Te.z;else return k.id-Te.id}function gu(k,Te){if(k.groupOrder!==Te.groupOrder)return k.groupOrder-Te.groupOrder;else if(k.renderOrder!==Te.renderOrder)return k.renderOrder-Te.renderOrder;else if(k.z!==Te.z)return Te.z-k.z;else return k.id-Te.id}function _u(){let k=[],Te=0,se=[],We=[],Rt=[];function Oe(){Te=0,se.length=0,We.length=0,Rt.length=0}function Bt(sr){let nr=0;if(sr.isInstancedMesh)nr+=2;if(sr.isSkinnedMesh)nr+=1;return nr}function en(sr,nr,er,dr,$n,Kn){let ur=k[Te];if(ur===void 0)ur={id:sr.id,object:sr,geometry:nr,material:er,materialVariant:Bt(sr),groupOrder:dr,renderOrder:sr.renderOrder,z:$n,group:Kn},k[Te]=ur;else ur.id=sr.id,ur.object=sr,ur.geometry=nr,ur.material=er,ur.materialVariant=Bt(sr),ur.groupOrder=dr,ur.renderOrder=sr.renderOrder,ur.z=$n,ur.group=Kn;return Te++,ur}function Qn(sr,nr,er,dr,$n,Kn,ur){if(ur.reversedDepth===!0)$n=-$n;let hr=en(sr,nr,er,dr,$n,Kn);if(er.transmission>0)We.push(hr);else if(er.transparent===!0)Rt.push(hr);else se.push(hr)}function ir(sr,nr,er,dr,$n,Kn){let ur=en(sr,nr,er,dr,$n,Kn);if(er.transmission>0)We.unshift(ur);else if(er.transparent===!0)Rt.unshift(ur);else se.unshift(ur)}function tr(sr,nr){if(se.length>1)se.sort(sr||Dx);if(We.length>1)We.sort(nr||gu);if(Rt.length>1)Rt.sort(nr||gu)}function fr(){for(let sr=Te,nr=k.length;sr<nr;sr++){let er=k[sr];if(er.id===null)break;er.id=null,er.object=null,er.geometry=null,er.material=null,er.group=null}}return{opaque:se,transmissive:We,transparent:Rt,init:Oe,push:Qn,unshift:ir,finish:fr,sort:tr}}function Ux(){let k=new WeakMap;function Te(We,Rt){let Oe=k.get(We),Bt;if(Oe===void 0)Bt=new _u,k.set(We,[Bt]);else if(Rt>=Oe.length)Bt=new _u,Oe.push(Bt);else Bt=Oe[Rt];return Bt}function se(){k=new WeakMap}return{get:Te,dispose:se}}function Nx(){let k={};return{get:function(Te){if(k[Te.id]!==void 0)return k[Te.id];let se;switch(Te.type){case"SunLight":case"DirectionalLight":se={direction:new e,color:new r};break;case"SpotLight":se={position:new e,direction:new e,color:new r,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":se={position:new e,color:new r,distance:0,decay:0};break;case"HemisphereLight":se={direction:new e,skyColor:new r,groundColor:new r};break;case"RectAreaLight":se={color:new r,position:new e,halfWidth:new e,halfHeight:new e};break}return k[Te.id]=se,se}}}function Ix(){let k={};return{get:function(Te){if(k[Te.id]!==void 0)return k[Te.id];let se;switch(Te.type){case"SunLight":case"DirectionalLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"SpotLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"PointLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n,shadowCameraNear:1,shadowCameraFar:1000};break}return k[Te.id]=se,se}}}var Fx=0;function Ox(k,Te){return(Te.castShadow?2:0)-(k.castShadow?2:0)+(Te.map?1:0)-(k.map?1:0)}function Bx(k){let Te=new Nx,se=Ix(),We={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Rt=new e,Oe=new o,Bt=new o;function en(ir){let tr=0,fr=0,sr=0,nr=0,er=0,dr=0,$n=0,Kn=0,ur=0,hr=0,pr=0,xr=0,_r=0,Vn=0,mr=0,Mr=0;ir.sort(Ox);for(let Ar=0,Lr=ir.length;Ar<Lr;Ar++){let Cr=ir[Ar],{color:yr,intensity:Or,distance:Vr}=Cr,wr=null;if(Cr.shadow&&Cr.shadow.map)if(Cr.shadow.map.texture.format===P)wr=Cr.shadow.map.texture;else wr=Cr.shadow.map.depthTexture||Cr.shadow.map.texture;if(Cr.isAmbientLight)tr+=yr.r*Or,fr+=yr.g*Or,sr+=yr.b*Or;else if(Cr.isSunLight){let Yr=Te.get(Cr);if(Yr.color.copy(Cr.color).multiplyScalar(Cr.intensity),Cr.castShadow){let Hr=Cr.shadow,Wr=se.get(Cr);Wr.shadowIntensity=Hr.intensity,Wr.shadowBias=Hr.bias,Wr.shadowNormalBias=Hr.normalBias,Wr.shadowRadius=Hr.radius,Wr.shadowMapSize.copy(Hr.mapSize).multiply(Hr.getFrameExtents()),We.sunShadow[er]=Wr,We.sunShadowMap[er]=wr;let _a=Hr.getViewportCount();for(let ca=0;ca<_a;ca++)We.sunShadowMatrix[dr+ca]=Hr.getMatrix(ca),We.sunShadowCascade[dr+ca]=Hr._cascadeData[ca];dr+=_a,er++}We.sun[nr]=Yr,nr++}else if(Cr.isDirectionalLight){let Yr=Te.get(Cr);if(Yr.color.copy(Cr.color).multiplyScalar(Cr.intensity),Cr.castShadow){let Hr=Cr.shadow,Wr=se.get(Cr);Wr.shadowIntensity=Hr.intensity,Wr.shadowBias=Hr.bias,Wr.shadowNormalBias=Hr.normalBias,Wr.shadowRadius=Hr.radius,Wr.shadowMapSize=Hr.mapSize,We.directionalShadow[$n]=Wr,We.directionalShadowMap[$n]=wr,We.directionalShadowMatrix[$n]=Cr.shadow.matrix,xr++}We.directional[$n]=Yr,$n++}else if(Cr.isSpotLight){let Yr=Te.get(Cr);Yr.position.setFromMatrixPosition(Cr.matrixWorld),Yr.color.copy(yr).multiplyScalar(Or),Yr.distance=Vr,Yr.coneCos=Math.cos(Cr.angle),Yr.penumbraCos=Math.cos(Cr.angle*(1-Cr.penumbra)),Yr.decay=Cr.decay,We.spot[ur]=Yr;let Hr=Cr.shadow;if(Cr.map){if(We.spotLightMap[mr]=Cr.map,mr++,Hr.updateMatrices(Cr),Cr.castShadow)Mr++}if(We.spotLightMatrix[ur]=Hr.matrix,Cr.castShadow){let Wr=se.get(Cr);Wr.shadowIntensity=Hr.intensity,Wr.shadowBias=Hr.bias,Wr.shadowNormalBias=Hr.normalBias,Wr.shadowRadius=Hr.radius,Wr.shadowMapSize=Hr.mapSize,We.spotShadow[ur]=Wr,We.spotShadowMap[ur]=wr,Vn++}ur++}else if(Cr.isRectAreaLight){let Yr=Te.get(Cr);Yr.color.copy(yr).multiplyScalar(Or),Yr.halfWidth.set(Cr.width*0.5,0,0),Yr.halfHeight.set(0,Cr.height*0.5,0),We.rectArea[hr]=Yr,hr++}else if(Cr.isPointLight){let Yr=Te.get(Cr);if(Yr.color.copy(Cr.color).multiplyScalar(Cr.intensity),Yr.distance=Cr.distance,Yr.decay=Cr.decay,Cr.castShadow){let Hr=Cr.shadow,Wr=se.get(Cr);Wr.shadowIntensity=Hr.intensity,Wr.shadowBias=Hr.bias,Wr.shadowNormalBias=Hr.normalBias,Wr.shadowRadius=Hr.radius,Wr.shadowMapSize=Hr.mapSize,Wr.shadowCameraNear=Hr.camera.near,Wr.shadowCameraFar=Hr.camera.far,We.pointShadow[Kn]=Wr,We.pointShadowMap[Kn]=wr,We.pointShadowMatrix[Kn]=Cr.shadow.matrix,_r++}We.point[Kn]=Yr,Kn++}else if(Cr.isHemisphereLight){let Yr=Te.get(Cr);Yr.skyColor.copy(Cr.color).multiplyScalar(Or),Yr.groundColor.copy(Cr.groundColor).multiplyScalar(Or),We.hemi[pr]=Yr,pr++}}if(hr>0)if(k.has("OES_texture_float_linear")===!0)We.rectAreaLTC1=aa.LTC_FLOAT_1,We.rectAreaLTC2=aa.LTC_FLOAT_2;else We.rectAreaLTC1=aa.LTC_HALF_1,We.rectAreaLTC2=aa.LTC_HALF_2;We.ambient[0]=tr,We.ambient[1]=fr,We.ambient[2]=sr;let Ur=We.hash;if(Ur.sunLength!==nr||Ur.directionalLength!==$n||Ur.pointLength!==Kn||Ur.spotLength!==ur||Ur.rectAreaLength!==hr||Ur.hemiLength!==pr||Ur.numSunShadows!==er||Ur.numDirectionalShadows!==xr||Ur.numPointShadows!==_r||Ur.numSpotShadows!==Vn||Ur.numSpotMaps!==mr)We.sun.length=nr,We.directional.length=$n,We.spot.length=ur,We.rectArea.length=hr,We.point.length=Kn,We.hemi.length=pr,We.sunShadow.length=er,We.sunShadowMap.length=er,We.sunShadowMatrix.length=dr,We.sunShadowCascade.length=dr,We.directionalShadow.length=xr,We.directionalShadowMap.length=xr,We.directionalShadowMatrix.length=xr,We.pointShadow.length=_r,We.pointShadowMap.length=_r,We.pointShadowMatrix.length=_r,We.spotShadow.length=Vn,We.spotShadowMap.length=Vn,We.spotLightMatrix.length=Vn+mr-Mr,We.spotLightMap.length=mr,We.numSpotLightShadowsWithMaps=Mr,Ur.sunLength=nr,Ur.directionalLength=$n,Ur.pointLength=Kn,Ur.spotLength=ur,Ur.rectAreaLength=hr,Ur.hemiLength=pr,Ur.numSunShadows=er,Ur.numDirectionalShadows=xr,Ur.numPointShadows=_r,Ur.numSpotShadows=Vn,Ur.numSpotMaps=mr,We.version=Fx++}function Qn(ir,tr){let fr=0,sr=0,nr=0,er=0,dr=0,$n=0,Kn=tr.matrixWorldInverse;for(let ur=0,hr=ir.length;ur<hr;ur++){let pr=ir[ur];if(pr.isSunLight){let xr=We.sun[fr];xr.direction.setFromMatrixPosition(pr.matrixWorld),xr.direction.transformDirection(Kn),fr++}else if(pr.isDirectionalLight){let xr=We.directional[sr];xr.direction.setFromMatrixPosition(pr.matrixWorld),Rt.setFromMatrixPosition(pr.target.matrixWorld),xr.direction.sub(Rt),xr.direction.transformDirection(Kn),sr++}else if(pr.isSpotLight){let xr=We.spot[er];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4(Kn),xr.direction.setFromMatrixPosition(pr.matrixWorld),Rt.setFromMatrixPosition(pr.target.matrixWorld),xr.direction.sub(Rt),xr.direction.transformDirection(Kn),er++}else if(pr.isRectAreaLight){let xr=We.rectArea[dr];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4(Kn),Bt.identity(),Oe.copy(pr.matrixWorld),Oe.premultiply(Kn),Bt.extractRotation(Oe),xr.halfWidth.set(pr.width*0.5,0,0),xr.halfHeight.set(0,pr.height*0.5,0),xr.halfWidth.applyMatrix4(Bt),xr.halfHeight.applyMatrix4(Bt),dr++}else if(pr.isPointLight){let xr=We.point[nr];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4(Kn),nr++}else if(pr.isHemisphereLight){let xr=We.hemi[$n];xr.direction.setFromMatrixPosition(pr.matrixWorld),xr.direction.transformDirection(Kn),$n++}}}return{setup:en,setupView:Qn,state:We}}function Su(k){let Te=new Bx(k),se=[],We=[],Rt=[];function Oe(fr){tr.camera=fr,se.length=0,We.length=0,Rt.length=0}function Bt(fr){if(fr.isLightProbeGrid)Rt.push(fr);else se.push(fr)}function en(fr){We.push(fr)}function Qn(){Te.setup(se),Rt.sort((fr,sr)=>fr.priority-sr.priority||fr.id-sr.id)}function ir(fr){Te.setupView(se,fr)}let tr={lightsArray:se,shadowsArray:We,lightProbeGridArray:Rt,camera:null,lights:Te,transmissionRenderTarget:{},textureUnits:0};return{init:Oe,state:tr,setupLights:Qn,setupLightsView:ir,pushLight:Bt,pushShadow:en}}function Hx(k){let Te=new WeakMap;function se(Rt,Oe=0){let Bt=Te.get(Rt),en;if(Bt===void 0)en=new Su(k),Te.set(Rt,[en]);else if(Oe>=Bt.length)en=new Su(k),Bt.push(en);else en=Bt[Oe];return en}function We(){Te=new WeakMap}return{get:se,dispose:We}}var kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,zx=[new e(1,0,0),new e(-1,0,0),new e(0,1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1)],Vx=[new e(0,-1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1),new e(0,-1,0),new e(0,-1,0)],vu=new o,Cs=new e,Bl=new e;function Wx(k,Te,se){let We=new Ge,Rt=new n,Oe=new n,Bt=new u,en=new Us,Qn=new Os,ir={},tr=se.maxTextureSize,fr={[J]:m,[m]:J,[p]:p},sr=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n},radius:{value:4}},vertexShader:kx,fragmentShader:Gx}),nr=sr.clone();nr.defines.HORIZONTAL_PASS=1;let er=new b;er.setAttribute("position",new X(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let dr=new d(er,sr),$n=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ie;let Kn=this.type;this.render=function(_r,Vn,mr){if($n.enabled===!1)return;if($n.autoUpdate===!1&&$n.needsUpdate===!1)return;if(_r.length===0)return;if(this.type===Ye)s("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ie;let Mr=k.getRenderTarget(),Ur=k.getActiveCubeFace(),Ar=k.getActiveMipmapLevel(),Lr=k.state;if(Lr.setBlending(B),Lr.buffers.depth.getReversed()===!0)Lr.buffers.color.setClear(0,0,0,0);else Lr.buffers.color.setClear(1,1,1,1);Lr.buffers.depth.setTest(!0),Lr.setScissorTest(!1);let Cr=Kn!==this.type;if(Cr)Vn.traverse(function(yr){if(yr.material)if(Array.isArray(yr.material))yr.material.forEach((Or)=>Or.needsUpdate=!0);else yr.material.needsUpdate=!0});for(let yr=0,Or=_r.length;yr<Or;yr++){let Vr=_r[yr],wr=Vr.shadow;if(wr===void 0){s("WebGLShadowMap:",Vr,"has no shadow.");continue}if(wr.autoUpdate===!1&&wr.needsUpdate===!1)continue;Rt.copy(wr.mapSize);let Yr=wr.getFrameExtents();if(Rt.multiply(Yr),Oe.copy(wr.mapSize),Rt.x>tr||Rt.y>tr){if(Rt.x>tr)Oe.x=Math.floor(tr/Yr.x),Rt.x=Oe.x*Yr.x,wr.mapSize.x=Oe.x;if(Rt.y>tr)Oe.y=Math.floor(tr/Yr.y),Rt.y=Oe.y*Yr.y,wr.mapSize.y=Oe.y}let Hr=k.state.buffers.depth.getReversed();if(wr.camera._reversedDepth=Hr,wr.map===null||Cr===!0){if(wr.map!==null){if(wr.map.depthTexture!==null)wr.map.depthTexture.dispose(),wr.map.depthTexture=null;wr.map.dispose()}if(this.type===te){if(Vr.isPointLight){s("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}wr.map=new ce(Rt.x,Rt.y,{format:P,type:v,minFilter:y,magFilter:y,generateMipmaps:!1}),wr.map.texture.name=Vr.name+".shadowMap",wr.map.depthTexture=new L(Rt.x,Rt.y,f),wr.map.depthTexture.name=Vr.name+".shadowMapDepth",wr.map.depthTexture.format=R,wr.map.depthTexture.compareFunction=null,wr.map.depthTexture.minFilter=g,wr.map.depthTexture.magFilter=g}else{if(Vr.isPointLight)wr.map=new dl(Rt.x),wr.map.depthTexture=new sn(Rt.x,x);else wr.map=new ce(Rt.x,Rt.y),wr.map.depthTexture=new L(Rt.x,Rt.y,x);if(wr.map.depthTexture.name=Vr.name+".shadowMap",wr.map.depthTexture.format=R,this.type===ie)wr.map.depthTexture.compareFunction=Hr?ue:be,wr.map.depthTexture.minFilter=y,wr.map.depthTexture.magFilter=y;else wr.map.depthTexture.compareFunction=null,wr.map.depthTexture.minFilter=g,wr.map.depthTexture.magFilter=g}wr.camera.updateProjectionMatrix()}if(wr.map.isWebGLCubeRenderTarget!==!0&&(wr.map.width!==Rt.x||wr.map.height!==Rt.y))wr.map.setSize(Rt.x,Rt.y);let Wr=wr.map.isWebGLCubeRenderTarget?6:wr.getViewportCount();if(Vr.isPointLight!==!0)wr.updateMatrices(Vr,mr);let _a=(wr.camera.layers.mask&4294967294)!==0?wr.camera.layers:mr.layers;for(let ca=0;ca<Wr;ca++){let Gr=wr.getCamera(ca);if(Vr.isPointLight){let{camera:qr,matrix:ua}=wr,Sa=Vr.distance||qr.far;if(Sa!==qr.far)qr.far=Sa,qr.updateProjectionMatrix();Cs.setFromMatrixPosition(Vr.matrixWorld),qr.position.copy(Cs),Bl.copy(qr.position),Bl.add(zx[ca]),qr.up.copy(Vx[ca]),qr.lookAt(Bl),qr.updateMatrixWorld(),ua.makeTranslation(-Cs.x,-Cs.y,-Cs.z),vu.multiplyMatrices(qr.projectionMatrix,qr.matrixWorldInverse),wr._frustum.setFromProjectionMatrix(vu,qr.coordinateSystem,qr.reversedDepth)}if(wr.map.isWebGLCubeRenderTarget)k.setRenderTarget(wr.map,ca),k.clear();else{if(ca===0)k.setRenderTarget(wr.map),k.clear();let qr=wr.getViewport(ca);Bt.set(Oe.x*qr.x,Oe.y*qr.y,Oe.x*qr.z,Oe.y*qr.w),Lr.viewport(Bt)}We=wr.getFrustum(ca),pr(Vn,mr,Gr,Vr,_a,this.type)}if(wr.isPointLightShadow!==!0&&this.type===te)ur(wr,mr);wr.needsUpdate=!1}Kn=this.type,$n.needsUpdate=!1,k.setRenderTarget(Mr,Ur,Ar)};function ur(_r,Vn){let mr=Te.update(dr);if(sr.defines.VSM_SAMPLES!==_r.blurSamples)sr.defines.VSM_SAMPLES=_r.blurSamples,nr.defines.VSM_SAMPLES=_r.blurSamples,sr.needsUpdate=!0,nr.needsUpdate=!0;if(_r.mapPass===null)_r.mapPass=new ce(Rt.x,Rt.y,{format:P,type:v});else if(_r.mapPass.width!==_r.map.width||_r.mapPass.height!==_r.map.height)_r.mapPass.setSize(_r.map.width,_r.map.height);sr.uniforms.shadow_pass.value=_r.map.depthTexture,sr.uniforms.resolution.value.set(_r.map.width,_r.map.height),sr.uniforms.radius.value=_r.radius,k.setRenderTarget(_r.mapPass),k.clear(),k.renderBufferDirect(Vn,null,mr,sr,dr,null),nr.uniforms.shadow_pass.value=_r.mapPass.texture,nr.uniforms.resolution.value.set(_r.map.width,_r.map.height),nr.uniforms.radius.value=_r.radius,k.setRenderTarget(_r.map),k.clear(),k.renderBufferDirect(Vn,null,mr,nr,dr,null)}function hr(_r,Vn,mr,Mr){let Ur=null,Ar=mr.isPointLight===!0?_r.customDistanceMaterial:_r.customDepthMaterial;if(Ar!==void 0)Ur=Ar;else if(Ur=mr.isPointLight===!0?Qn:en,k.localClippingEnabled&&Vn.clipShadows===!0&&Array.isArray(Vn.clippingPlanes)&&Vn.clippingPlanes.length!==0||Vn.displacementMap&&Vn.displacementScale!==0||Vn.alphaMap&&Vn.alphaTest>0||Vn.map&&Vn.alphaTest>0||Vn.alphaToCoverage===!0){let Lr=Ur.uuid,Cr=Vn.uuid,yr=ir[Lr];if(yr===void 0)yr={},ir[Lr]=yr;let Or=yr[Cr];if(Or===void 0)Or=Ur.clone(),yr[Cr]=Or,Vn.addEventListener("dispose",xr);Ur=Or}if(Ur.visible=Vn.visible,Ur.wireframe=Vn.wireframe,Mr===te)Ur.side=Vn.shadowSide!==null?Vn.shadowSide:Vn.side;else Ur.side=Vn.shadowSide!==null?Vn.shadowSide:fr[Vn.side];if(Ur.alphaMap=Vn.alphaMap,Ur.alphaTest=Vn.alphaToCoverage===!0?0.5:Vn.alphaTest,Ur.map=Vn.map,Ur.clipShadows=Vn.clipShadows,Ur.clippingPlanes=Vn.clippingPlanes,Ur.clipIntersection=Vn.clipIntersection,Ur.displacementMap=Vn.displacementMap,Ur.displacementScale=Vn.displacementScale,Ur.displacementBias=Vn.displacementBias,Ur.wireframeLinewidth=Vn.wireframeLinewidth,Ur.linewidth=Vn.linewidth,mr.isPointLight===!0&&Ur.isMeshDistanceMaterial===!0){let Lr=k.properties.get(Ur);Lr.light=mr}return Ur}function pr(_r,Vn,mr,Mr,Ur,Ar){if(_r.visible===!1)return;if(_r.layers.test(Ur)&&(_r.isMesh||_r.isLine||_r.isPoints)){if((_r.castShadow||_r.receiveShadow&&Ar===te)&&(!_r.frustumCulled||_r.intersectsFrustum(We))){_r.modelViewMatrix.multiplyMatrices(mr.matrixWorldInverse,_r.matrixWorld);let yr=Te.update(_r),Or=_r.material;if(Array.isArray(Or)){let Vr=yr.groups;for(let wr=0,Yr=Vr.length;wr<Yr;wr++){let Hr=Vr[wr],Wr=Or[Hr.materialIndex];if(Wr&&Wr.visible){let _a=hr(_r,Wr,Mr,Ar);_r.onBeforeShadow(k,_r,Vn,mr,yr,_a,Hr),k.renderBufferDirect(mr,null,yr,_a,_r,Hr),_r.onAfterShadow(k,_r,Vn,mr,yr,_a,Hr)}}}else if(Or.visible){let Vr=hr(_r,Or,Mr,Ar);_r.onBeforeShadow(k,_r,Vn,mr,yr,Vr,null),k.renderBufferDirect(mr,null,yr,Vr,_r,null),_r.onAfterShadow(k,_r,Vn,mr,yr,Vr,null)}}}let Cr=_r.children;for(let yr=0,Or=Cr.length;yr<Or;yr++)pr(Cr[yr],Vn,mr,Mr,Ur,Ar)}function xr(_r){_r.target.removeEventListener("dispose",xr);for(let mr in ir){let Mr=ir[mr],Ur=_r.target.uuid;if(Ur in Mr)Mr[Ur].dispose(),delete Mr[Ur]}}}function Xx(k,Te){function se(){let gr=!1,Nr=new u,kr=null,Xr=new u(0,0,0,0);return{setMask:function(na){if(kr!==na&&!gr)k.colorMask(na,na,na,na),kr=na},setLocked:function(na){gr=na},setClear:function(na,oa,sa,Zr,Aa){if(Aa===!0)na*=Zr,oa*=Zr,sa*=Zr;if(Nr.set(na,oa,sa,Zr),Xr.equals(Nr)===!1)k.clearColor(na,oa,sa,Zr),Xr.copy(Nr)},reset:function(){gr=!1,kr=null,Xr.set(-1,0,0,0)}}}function We(){let gr=!1,Nr=!1,kr=null,Xr=null,na=null;return{setReversed:function(oa){if(Nr!==oa){let sa=Te.get("EXT_clip_control");if(oa)sa.clipControlEXT(sa.LOWER_LEFT_EXT,sa.ZERO_TO_ONE_EXT);else sa.clipControlEXT(sa.LOWER_LEFT_EXT,sa.NEGATIVE_ONE_TO_ONE_EXT);Nr=oa;let Zr=na;na=null,this.setClear(Zr)}},getReversed:function(){return Nr},setTest:function(oa){if(oa)ha(k.DEPTH_TEST);else ja(k.DEPTH_TEST)},setMask:function(oa){if(kr!==oa&&!gr)k.depthMask(oa),kr=oa},setFunc:function(oa){if(Nr)oa=Hn[oa];if(Xr!==oa){switch(oa){case An:k.depthFunc(k.NEVER);break;case En:k.depthFunc(k.ALWAYS);break;case Cn:k.depthFunc(k.LESS);break;case zt:k.depthFunc(k.LEQUAL);break;case Rn:k.depthFunc(k.EQUAL);break;case Nn:k.depthFunc(k.GEQUAL);break;case Pn:k.depthFunc(k.GREATER);break;case Ln:k.depthFunc(k.NOTEQUAL);break;default:k.depthFunc(k.LEQUAL)}Xr=oa}},setLocked:function(oa){gr=oa},setClear:function(oa){if(na!==oa){if(na=oa,Nr)oa=1-oa;k.clearDepth(oa)}},reset:function(){gr=!1,kr=null,Xr=null,na=null,Nr=!1}}}function Rt(){let gr=!1,Nr=null,kr=null,Xr=null,na=null,oa=null,sa=null,Zr=null,Aa=null;return{setTest:function(pa){if(!gr)if(pa)ha(k.STENCIL_TEST);else ja(k.STENCIL_TEST)},setMask:function(pa){if(Nr!==pa&&!gr)k.stencilMask(pa),Nr=pa},setFunc:function(pa,ra,wa){if(kr!==pa||Xr!==ra||na!==wa)k.stencilFunc(pa,ra,wa),kr=pa,Xr=ra,na=wa},setOp:function(pa,ra,wa){if(oa!==pa||sa!==ra||Zr!==wa)k.stencilOp(pa,ra,wa),oa=pa,sa=ra,Zr=wa},setLocked:function(pa){gr=pa},setClear:function(pa){if(Aa!==pa)k.clearStencil(pa),Aa=pa},reset:function(){gr=!1,Nr=null,kr=null,Xr=null,na=null,oa=null,sa=null,Zr=null,Aa=null}}}let Oe=new se,Bt=new We,en=new Rt,Qn={},ir=new WeakMap,tr={},fr={},sr={},nr=new WeakMap,er=[],dr=null,$n=!1,Kn=null,ur=null,hr=null,pr=null,xr=null,_r=null,Vn=null,mr=new r(0,0,0),Mr=0,Ur=!1,Ar=null,Lr=null,Cr=null,yr=null,Or=null,Vr=k.getParameter(k.MAX_COMBINED_TEXTURE_IMAGE_UNITS),wr=!1,Yr=0,Hr=k.getParameter(k.VERSION);if(Hr.indexOf("WebGL")!==-1)Yr=parseFloat(/^WebGL (\d)/.exec(Hr)[1]),wr=Yr>=1;else if(Hr.indexOf("OpenGL ES")!==-1)Yr=parseFloat(/^OpenGL ES (\d)/.exec(Hr)[1]),wr=Yr>=2;let Wr=null,_a={},ca=k.getParameter(k.SCISSOR_BOX),Gr=k.getParameter(k.VIEWPORT),qr=new u().fromArray(ca),ua=new u().fromArray(Gr);function Sa(gr,Nr,kr,Xr){let na=new Uint8Array(4),oa=k.createTexture();k.bindTexture(gr,oa),k.texParameteri(gr,k.TEXTURE_MIN_FILTER,k.NEAREST),k.texParameteri(gr,k.TEXTURE_MAG_FILTER,k.NEAREST);for(let sa=0;sa<kr;sa++)if(gr===k.TEXTURE_3D||gr===k.TEXTURE_2D_ARRAY)k.texImage3D(Nr,0,k.RGBA,1,1,Xr,0,k.RGBA,k.UNSIGNED_BYTE,na);else k.texImage2D(Nr+sa,0,k.RGBA,1,1,0,k.RGBA,k.UNSIGNED_BYTE,na);return oa}let Ma={};Ma[k.TEXTURE_2D]=Sa(k.TEXTURE_2D,k.TEXTURE_2D,1),Ma[k.TEXTURE_CUBE_MAP]=Sa(k.TEXTURE_CUBE_MAP,k.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ma[k.TEXTURE_2D_ARRAY]=Sa(k.TEXTURE_2D_ARRAY,k.TEXTURE_2D_ARRAY,1,1),Ma[k.TEXTURE_3D]=Sa(k.TEXTURE_3D,k.TEXTURE_3D,1,1),Oe.setClear(0,0,0,1),Bt.setClear(1),en.setClear(0),ha(k.DEPTH_TEST),Bt.setFunc(zt),ao(!1),Mo(un),ha(k.CULL_FACE),Eo(B);function ha(gr){if(tr[gr]!==!0)k.enable(gr),tr[gr]=!0}function ja(gr){if(tr[gr]!==!1)k.disable(gr),tr[gr]=!1}function Ia(gr,Nr){if(gr===k.FRAMEBUFFER){if(sr[k.DRAW_FRAMEBUFFER]===Nr&&sr[k.READ_FRAMEBUFFER]===Nr)return!1;return k.bindFramebuffer(k.FRAMEBUFFER,Nr),sr[k.DRAW_FRAMEBUFFER]=Nr,sr[k.READ_FRAMEBUFFER]=Nr,!0}if(sr[gr]===Nr)return!1;return k.bindFramebuffer(gr,Nr),sr[gr]=Nr,!0}function ya(gr){if(gr===k.FRAMEBUFFER)gr=k.DRAW_FRAMEBUFFER;return sr[gr]||null}function Ya(gr,Nr){let kr=er,Xr=!1;if(gr){if(kr=nr.get(Nr),kr===void 0)kr=[],nr.set(Nr,kr);let na=gr.textures;if(kr.length!==na.length||kr[0]!==k.COLOR_ATTACHMENT0){for(let oa=0,sa=na.length;oa<sa;oa++)kr[oa]=k.COLOR_ATTACHMENT0+oa;kr.length=na.length,Xr=!0}}else if(kr[0]!==k.BACK)kr[0]=k.BACK,Xr=!0;if(Xr)k.drawBuffers(kr)}function Ba(gr){if(dr!==gr)return k.useProgram(gr),dr=gr,!0;return!1}let ro={[I]:k.FUNC_ADD,[cn]:k.FUNC_SUBTRACT,[dn]:k.FUNC_REVERSE_SUBTRACT};ro[hn]=k.MIN,ro[fn]=k.MAX;let io={[ae]:k.ZERO,[pn]:k.ONE,[mn]:k.SRC_COLOR,[Ke]:k.SRC_ALPHA,[Sn]:k.SRC_ALPHA_SATURATE,[yn]:k.DST_COLOR,[xn]:k.DST_ALPHA,[gn]:k.ONE_MINUS_SRC_COLOR,[Ze]:k.ONE_MINUS_SRC_ALPHA,[vn]:k.ONE_MINUS_DST_COLOR,[_n]:k.ONE_MINUS_DST_ALPHA,[bn]:k.CONSTANT_COLOR,[Tn]:k.ONE_MINUS_CONSTANT_COLOR,[Mn]:k.CONSTANT_ALPHA,[wn]:k.ONE_MINUS_CONSTANT_ALPHA};function Eo(gr,Nr,kr,Xr,na,oa,sa,Zr,Aa,pa){if(gr===B){if($n===!0)ja(k.BLEND),$n=!1;return}if($n===!1)ha(k.BLEND),$n=!0;if(gr!==ge){if(gr!==Kn||pa!==Ur){if(ur!==I||xr!==I)k.blendEquation(k.FUNC_ADD),ur=I,xr=I;if(pa)switch(gr){case G:k.blendFuncSeparate(k.ONE,k.ONE_MINUS_SRC_ALPHA,k.ONE,k.ONE_MINUS_SRC_ALPHA);break;case fe:k.blendFunc(k.ONE,k.ONE);break;case pe:k.blendFuncSeparate(k.ZERO,k.ONE_MINUS_SRC_COLOR,k.ZERO,k.ONE);break;case me:k.blendFuncSeparate(k.DST_COLOR,k.ONE_MINUS_SRC_ALPHA,k.ZERO,k.ONE);break;default:t("WebGLState: Invalid blending: ",gr);break}else switch(gr){case G:k.blendFuncSeparate(k.SRC_ALPHA,k.ONE_MINUS_SRC_ALPHA,k.ONE,k.ONE_MINUS_SRC_ALPHA);break;case fe:k.blendFuncSeparate(k.SRC_ALPHA,k.ONE,k.ONE,k.ONE);break;case pe:t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case me:t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t("WebGLState: Invalid blending: ",gr);break}hr=null,pr=null,_r=null,Vn=null,mr.set(0,0,0),Mr=0,Kn=gr,Ur=pa}return}if(na=na||Nr,oa=oa||kr,sa=sa||Xr,Nr!==ur||na!==xr)k.blendEquationSeparate(ro[Nr],ro[na]),ur=Nr,xr=na;if(kr!==hr||Xr!==pr||oa!==_r||sa!==Vn)k.blendFuncSeparate(io[kr],io[Xr],io[oa],io[sa]),hr=kr,pr=Xr,_r=oa,Vn=sa;if(Zr.equals(mr)===!1||Aa!==Mr)k.blendColor(Zr.r,Zr.g,Zr.b,Aa),mr.copy(Zr),Mr=Aa;Kn=gr,Ur=!1}function Ko(gr,Nr){gr.side===p?ja(k.CULL_FACE):ha(k.CULL_FACE);let kr=gr.side===m;if(Nr)kr=!kr;ao(kr),gr.blending===G&&gr.transparent===!1?Eo(B):Eo(gr.blending,gr.blendEquation,gr.blendSrc,gr.blendDst,gr.blendEquationAlpha,gr.blendSrcAlpha,gr.blendDstAlpha,gr.blendColor,gr.blendAlpha,gr.premultipliedAlpha),Bt.setFunc(gr.depthFunc),Bt.setTest(gr.depthTest),Bt.setMask(gr.depthWrite),Oe.setMask(gr.colorWrite);let Xr=gr.stencilWrite;if(en.setTest(Xr),Xr)en.setMask(gr.stencilWriteMask),en.setFunc(gr.stencilFunc,gr.stencilRef,gr.stencilFuncMask),en.setOp(gr.stencilFail,gr.stencilZFail,gr.stencilZPass);Po(gr.polygonOffset,gr.polygonOffsetFactor,gr.polygonOffsetUnits),gr.alphaToCoverage===!0?ha(k.SAMPLE_ALPHA_TO_COVERAGE):ja(k.SAMPLE_ALPHA_TO_COVERAGE)}function ao(gr){if(Ar!==gr){if(gr)k.frontFace(k.CW);else k.frontFace(k.CCW);Ar=gr}}function Mo(gr){if(gr!==jn){if(ha(k.CULL_FACE),gr!==Lr)if(gr===un)k.cullFace(k.BACK);else if(gr===Jn)k.cullFace(k.FRONT);else k.cullFace(k.FRONT_AND_BACK)}else ja(k.CULL_FACE);Lr=gr}function Fo(gr){if(gr!==Cr){if(wr)k.lineWidth(gr);Cr=gr}}function Po(gr,Nr,kr){if(gr){if(ha(k.POLYGON_OFFSET_FILL),yr!==Nr||Or!==kr){if(yr=Nr,Or=kr,Bt.getReversed())Nr=-Nr,kr=-kr;k.polygonOffset(Nr,kr)}}else ja(k.POLYGON_OFFSET_FILL)}function Yo(gr){if(gr)ha(k.SCISSOR_TEST);else ja(k.SCISSOR_TEST)}function vr(gr){if(gr===void 0)gr=k.TEXTURE0+Vr-1;if(Wr!==gr)k.activeTexture(gr),Wr=gr}function Zo(gr,Nr,kr){if(kr===void 0)if(Wr===null)kr=k.TEXTURE0+Vr-1;else kr=Wr;let Xr=_a[kr];if(Xr===void 0)Xr={type:void 0,texture:void 0},_a[kr]=Xr;if(Xr.type!==gr||Xr.texture!==Nr){if(Wr!==kr)k.activeTexture(kr),Wr=kr;k.bindTexture(gr,Nr||Ma[gr]),Xr.type=gr,Xr.texture=Nr}}function Va(){let gr=_a[Wr];if(gr!==void 0&&gr.type!==void 0)k.bindTexture(gr.type,null),gr.type=void 0,gr.texture=void 0}function go(){try{k.compressedTexImage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function ea(){try{k.compressedTexImage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Xa(){try{k.texSubImage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function va(){try{k.texSubImage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Ta(){try{k.compressedTexSubImage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function To(){try{k.compressedTexSubImage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function cr(){try{k.texStorage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function rr(){try{k.texStorage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Tr(){try{k.texImage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function zr(){try{k.texImage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Br(gr){if(fr[gr]!==void 0)return fr[gr];else return k.getParameter(gr)}function Kr(gr,Nr){if(fr[gr]!==Nr)k.pixelStorei(gr,Nr),fr[gr]=Nr}function jr(gr){if(qr.equals(gr)===!1)k.scissor(gr.x,gr.y,gr.z,gr.w),qr.copy(gr)}function Dr(gr){if(ua.equals(gr)===!1)k.viewport(gr.x,gr.y,gr.z,gr.w),ua.copy(gr)}function Ir(gr,Nr){let kr=ir.get(Nr);if(kr===void 0)kr=new WeakMap,ir.set(Nr,kr);let Xr=kr.get(gr);if(Xr===void 0)Xr=k.getUniformBlockIndex(Nr,gr.name),k.uniformBlockBinding(Nr,Xr,Xr),kr.set(gr,Xr)}function $r(gr,Nr,kr){let na=ir.get(Nr).get(gr);if(Qn[na]!==kr)k.bindBufferBase(k.UNIFORM_BUFFER,na,kr),Qn[na]=kr}function xa(){k.disable(k.BLEND),k.disable(k.CULL_FACE),k.disable(k.DEPTH_TEST),k.disable(k.POLYGON_OFFSET_FILL),k.disable(k.SCISSOR_TEST),k.disable(k.STENCIL_TEST),k.disable(k.SAMPLE_ALPHA_TO_COVERAGE),k.blendEquation(k.FUNC_ADD),k.blendFunc(k.ONE,k.ZERO),k.blendFuncSeparate(k.ONE,k.ZERO,k.ONE,k.ZERO),k.blendColor(0,0,0,0),k.colorMask(!0,!0,!0,!0),k.clearColor(0,0,0,0),k.depthMask(!0),k.depthFunc(k.LESS),Bt.setReversed(!1),k.clearDepth(1),k.stencilMask(4294967295),k.stencilFunc(k.ALWAYS,0,4294967295),k.stencilOp(k.KEEP,k.KEEP,k.KEEP),k.clearStencil(0),k.cullFace(k.BACK),k.frontFace(k.CCW),k.polygonOffset(0,0),k.activeTexture(k.TEXTURE0),k.bindFramebuffer(k.FRAMEBUFFER,null),k.bindFramebuffer(k.DRAW_FRAMEBUFFER,null),k.bindFramebuffer(k.READ_FRAMEBUFFER,null),k.useProgram(null),k.lineWidth(1),k.scissor(0,0,k.canvas.width,k.canvas.height),k.viewport(0,0,k.canvas.width,k.canvas.height),k.pixelStorei(k.PACK_ALIGNMENT,4),k.pixelStorei(k.UNPACK_ALIGNMENT,4),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,!1),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),k.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,k.BROWSER_DEFAULT_WEBGL),k.pixelStorei(k.PACK_ROW_LENGTH,0),k.pixelStorei(k.PACK_SKIP_PIXELS,0),k.pixelStorei(k.PACK_SKIP_ROWS,0),k.pixelStorei(k.UNPACK_ROW_LENGTH,0),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,0),k.pixelStorei(k.UNPACK_SKIP_PIXELS,0),k.pixelStorei(k.UNPACK_SKIP_ROWS,0),k.pixelStorei(k.UNPACK_SKIP_IMAGES,0),tr={},fr={},Wr=null,_a={},sr={},Qn={},nr=new WeakMap,er=[],dr=null,$n=!1,Kn=null,ur=null,hr=null,pr=null,xr=null,_r=null,Vn=null,mr=new r(0,0,0),Mr=0,Ur=!1,Ar=null,Lr=null,Cr=null,yr=null,Or=null,qr.set(0,0,k.canvas.width,k.canvas.height),ua.set(0,0,k.canvas.width,k.canvas.height),Oe.reset(),Bt.reset(),en.reset()}return{buffers:{color:Oe,depth:Bt,stencil:en},enable:ha,disable:ja,bindFramebuffer:Ia,getBoundFramebuffer:ya,drawBuffers:Ya,useProgram:Ba,setBlending:Eo,setMaterial:Ko,setFlipSided:ao,setCullFace:Mo,setLineWidth:Fo,setPolygonOffset:Po,setScissorTest:Yo,activeTexture:vr,bindTexture:Zo,unbindTexture:Va,compressedTexImage2D:go,compressedTexImage3D:ea,texImage2D:Tr,texImage3D:zr,pixelStorei:Kr,getParameter:Br,updateUBOMapping:Ir,uniformBlockBinding:$r,texStorage2D:cr,texStorage3D:rr,texSubImage2D:Xa,texSubImage3D:va,compressedTexSubImage2D:Ta,compressedTexSubImage3D:To,scissor:jr,viewport:Dr,reset:xa}}function qx(k,Te,se,We,Rt,Oe,Bt){let en=Te.has("WEBGL_multisampled_render_to_texture")?Te.get("WEBGL_multisampled_render_to_texture"):null,Qn=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),ir=new n,tr=new WeakMap,fr=new Set,sr,nr=new WeakMap,er=new Set,dr=new FinalizationRegistry((cr)=>er.delete(cr)),$n=!1;try{$n=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(cr){}function Kn(cr,rr){return $n?new OffscreenCanvas(cr,rr):is("canvas")}function ur(cr,rr,Tr){let zr=1,Br=To(cr);if(Br.width>Tr||Br.height>Tr)zr=Tr/Math.max(Br.width,Br.height);if(zr<1)if(typeof HTMLImageElement<"u"&&cr instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&cr instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&cr instanceof ImageBitmap||typeof VideoFrame<"u"&&cr instanceof VideoFrame){let Kr=Math.floor(zr*Br.width),jr=Math.floor(zr*Br.height);if(sr===void 0)sr=Kn(Kr,jr);let Dr=rr?Kn(Kr,jr):sr;return Dr.width=Kr,Dr.height=jr,Dr.getContext("2d").drawImage(cr,0,0,Kr,jr),s("WebGLRenderer: Texture has been resized from ("+Br.width+"x"+Br.height+") to ("+Kr+"x"+jr+")."),Dr}else{if("data"in cr)s("WebGLRenderer: Image in DataTexture is too big ("+Br.width+"x"+Br.height+").");return cr}return cr}function hr(cr){if(cr.type===f&&(Te.has("OES_texture_float_linear")===!1||Te.has("EXT_color_buffer_float")===!1))return!1;return cr.generateMipmaps}function pr(cr){k.generateMipmap(cr)}function xr(cr){if(cr.isWebGLCubeRenderTarget)return k.TEXTURE_CUBE_MAP;if(cr.isWebGL3DRenderTarget)return k.TEXTURE_3D;if(cr.isWebGLArrayRenderTarget||cr.isCompressedArrayTexture)return k.TEXTURE_2D_ARRAY;return k.TEXTURE_2D}function _r(cr,rr,Tr,zr,Br,Kr=!1){if(cr!==null){if(k[cr]!==void 0)return k[cr];s("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+cr+"'")}let jr;if(zr){if(jr=Te.get("EXT_texture_norm16"),!jr)s("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Dr=rr;if(rr===k.RED){if(Tr===k.FLOAT)Dr=k.R32F;if(Tr===k.HALF_FLOAT)Dr=k.R16F;if(Tr===k.UNSIGNED_BYTE)Dr=k.R8;if(Tr===k.UNSIGNED_SHORT&&jr)Dr=jr.R16_EXT;if(Tr===k.SHORT&&jr)Dr=jr.R16_SNORM_EXT}if(rr===k.RED_INTEGER){if(Tr===k.UNSIGNED_BYTE)Dr=k.R8UI;if(Tr===k.UNSIGNED_SHORT)Dr=k.R16UI;if(Tr===k.UNSIGNED_INT)Dr=k.R32UI;if(Tr===k.BYTE)Dr=k.R8I;if(Tr===k.SHORT)Dr=k.R16I;if(Tr===k.INT)Dr=k.R32I}if(rr===k.RG){if(Tr===k.FLOAT)Dr=k.RG32F;if(Tr===k.HALF_FLOAT)Dr=k.RG16F;if(Tr===k.UNSIGNED_BYTE)Dr=k.RG8;if(Tr===k.UNSIGNED_SHORT&&jr)Dr=jr.RG16_EXT;if(Tr===k.SHORT&&jr)Dr=jr.RG16_SNORM_EXT}if(rr===k.RG_INTEGER){if(Tr===k.UNSIGNED_BYTE)Dr=k.RG8UI;if(Tr===k.UNSIGNED_SHORT)Dr=k.RG16UI;if(Tr===k.UNSIGNED_INT)Dr=k.RG32UI;if(Tr===k.BYTE)Dr=k.RG8I;if(Tr===k.SHORT)Dr=k.RG16I;if(Tr===k.INT)Dr=k.RG32I}if(rr===k.RGB_INTEGER){if(Tr===k.UNSIGNED_BYTE)Dr=k.RGB8UI;if(Tr===k.UNSIGNED_SHORT)Dr=k.RGB16UI;if(Tr===k.UNSIGNED_INT)Dr=k.RGB32UI;if(Tr===k.BYTE)Dr=k.RGB8I;if(Tr===k.SHORT)Dr=k.RGB16I;if(Tr===k.INT)Dr=k.RGB32I}if(rr===k.RGBA_INTEGER){if(Tr===k.UNSIGNED_BYTE)Dr=k.RGBA8UI;if(Tr===k.UNSIGNED_SHORT)Dr=k.RGBA16UI;if(Tr===k.UNSIGNED_INT)Dr=k.RGBA32UI;if(Tr===k.BYTE)Dr=k.RGBA8I;if(Tr===k.SHORT)Dr=k.RGBA16I;if(Tr===k.INT)Dr=k.RGBA32I}if(rr===k.RGB){if(Tr===k.UNSIGNED_SHORT&&jr)Dr=jr.RGB16_EXT;if(Tr===k.SHORT&&jr)Dr=jr.RGB16_SNORM_EXT;if(Tr===k.UNSIGNED_INT_5_9_9_9_REV)Dr=k.RGB9_E5;if(Tr===k.UNSIGNED_INT_10F_11F_11F_REV)Dr=k.R11F_G11F_B10F}if(rr===k.RGBA){let Ir=Kr?Jt:a.getTransfer(Br);if(Tr===k.FLOAT)Dr=k.RGBA32F;if(Tr===k.HALF_FLOAT)Dr=k.RGBA16F;if(Tr===k.UNSIGNED_BYTE)Dr=Ir===i?k.SRGB8_ALPHA8:k.RGBA8;if(Tr===k.UNSIGNED_SHORT&&jr)Dr=jr.RGBA16_EXT;if(Tr===k.SHORT&&jr)Dr=jr.RGBA16_SNORM_EXT;if(Tr===k.UNSIGNED_SHORT_4_4_4_4)Dr=k.RGBA4;if(Tr===k.UNSIGNED_SHORT_5_5_5_1)Dr=k.RGB5_A1}if(Dr===k.R16F||Dr===k.R32F||Dr===k.RG16F||Dr===k.RG32F||Dr===k.RGBA16F||Dr===k.RGBA32F)Te.get("EXT_color_buffer_float");return Dr}function Vn(cr,rr){let Tr;if(cr){if(rr===null||rr===x||rr===F)Tr=k.DEPTH24_STENCIL8;else if(rr===f)Tr=k.DEPTH32F_STENCIL8;else if(rr===K)Tr=k.DEPTH24_STENCIL8,s("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(rr===null||rr===x||rr===F)Tr=k.DEPTH_COMPONENT24;else if(rr===f)Tr=k.DEPTH_COMPONENT32F;else if(rr===K)Tr=k.DEPTH_COMPONENT16;return Tr}function mr(cr,rr){if(hr(cr)===!0||cr.isFramebufferTexture&&cr.minFilter!==g&&cr.minFilter!==y)return Math.log2(Math.max(rr.width,rr.height))+1;else if(cr.mipmaps.length>0)return cr.mipmaps.length;else if(cr.isCompressedTexture&&Array.isArray(cr.image))return rr.mipmaps.length;else return 1}function Mr(cr){let rr=new WeakRef(cr);We.get(cr).__ref=rr,er.add(rr),dr.register(cr,rr,rr)}function Ur(cr){let rr=We.get(cr).__ref;if(rr===void 0)return;er.delete(rr),dr.unregister(rr)}function Ar(cr){Cr(cr.target)}function Lr(cr){yr(cr.target)}function Cr(cr){if(cr.removeEventListener("dispose",Ar),Ur(cr),Vr(cr),cr.isVideoTexture)tr.delete(cr);if(cr.isHTMLTexture)fr.delete(cr)}function yr(cr){cr.removeEventListener("dispose",Lr),Ur(cr),Yr(cr)}function Or(){for(let cr of er){let rr=cr.deref();if(rr===void 0)continue;if(rr.isRenderTarget===!0)yr(rr);else Cr(rr)}er.clear(),fr.clear()}function Vr(cr){let rr=We.get(cr);if(rr.__webglInit===void 0)return;let Tr=cr.source,zr=nr.get(Tr);if(zr){let Br=zr[rr.__cacheKey];if(Br.usedTimes--,Br.usedTimes===0)wr(cr);if(Object.keys(zr).length===0)nr.delete(Tr)}We.remove(cr)}function wr(cr){let rr=We.get(cr);k.deleteTexture(rr.__webglTexture);let Tr=cr.source,zr=nr.get(Tr);delete zr[rr.__cacheKey],Bt.memory.textures--}function Yr(cr){let rr=We.get(cr);if(rr.__depthDisposeCallback)rr.__depthDisposeCallback();let Tr=cr.depthTexture;if(Tr&&Tr.renderTarget===cr)Cr(Tr);if(cr.isWebGLCubeRenderTarget)for(let Br=0;Br<6;Br++){if(Array.isArray(rr.__webglFramebuffer[Br]))for(let Kr=0;Kr<rr.__webglFramebuffer[Br].length;Kr++)k.deleteFramebuffer(rr.__webglFramebuffer[Br][Kr]);else k.deleteFramebuffer(rr.__webglFramebuffer[Br]);if(rr.__webglDepthbuffer)k.deleteRenderbuffer(rr.__webglDepthbuffer[Br])}else{if(Array.isArray(rr.__webglFramebuffer))for(let Br=0;Br<rr.__webglFramebuffer.length;Br++)k.deleteFramebuffer(rr.__webglFramebuffer[Br]);else k.deleteFramebuffer(rr.__webglFramebuffer);if(rr.__webglDepthbuffer)k.deleteRenderbuffer(rr.__webglDepthbuffer);if(rr.__webglMultisampledFramebuffer)k.deleteFramebuffer(rr.__webglMultisampledFramebuffer);if(rr.__webglColorRenderbuffer){for(let Br=0;Br<rr.__webglColorRenderbuffer.length;Br++)if(rr.__webglColorRenderbuffer[Br])k.deleteRenderbuffer(rr.__webglColorRenderbuffer[Br])}if(rr.__webglDepthRenderbuffer)k.deleteRenderbuffer(rr.__webglDepthRenderbuffer)}let zr=cr.textures;for(let Br=0,Kr=zr.length;Br<Kr;Br++){let jr=We.get(zr[Br]);if(jr.__webglTexture)k.deleteTexture(jr.__webglTexture),Bt.memory.textures--;We.remove(zr[Br])}We.remove(cr)}let Hr=0;function Wr(){Hr=0}function _a(){return Hr}function ca(cr){Hr=cr}function Gr(){let cr=Hr;if(cr>=Rt.maxTextures)s("WebGLTextures: Trying to use "+(cr+1)+" texture units while this GPU supports only "+Rt.maxTextures);return Hr+=1,cr}function qr(cr){let rr=[];return rr.push(cr.wrapS),rr.push(cr.wrapT),rr.push(cr.wrapR||0),rr.push(cr.magFilter),rr.push(cr.minFilter),rr.push(cr.anisotropy),rr.push(cr.internalFormat),rr.push(cr.format),rr.push(cr.type),rr.push(cr.generateMipmaps),rr.push(cr.mipmapsAutoUpdate),rr.push(cr.premultiplyAlpha),rr.push(cr.flipY),rr.push(cr.unpackAlignment),rr.push(cr.colorSpace),rr.join()}function ua(cr,rr){let Tr=We.get(cr);if(cr.isVideoTexture)va(cr);if(cr.isRenderTargetTexture===!1&&cr.isExternalTexture!==!0&&cr.version>0&&Tr.__version!==cr.version){let zr=cr.image;if(zr===null)s("WebGLRenderer: Texture marked for update but no image data found.");else if(zr.complete===!1)s("WebGLRenderer: Texture marked for update but image is incomplete");else{Eo(Tr,cr,rr);return}}else if(cr.isExternalTexture)Tr.__webglTexture=cr.sourceTexture?cr.sourceTexture:null;se.bindTexture(k.TEXTURE_2D,Tr.__webglTexture,k.TEXTURE0+rr)}function Sa(cr,rr){let Tr=We.get(cr);if(cr.isRenderTargetTexture===!1&&cr.version>0&&Tr.__version!==cr.version){Eo(Tr,cr,rr);return}else if(cr.isExternalTexture)Tr.__webglTexture=cr.sourceTexture?cr.sourceTexture:null;se.bindTexture(k.TEXTURE_2D_ARRAY,Tr.__webglTexture,k.TEXTURE0+rr)}function Ma(cr,rr){let Tr=We.get(cr);if(cr.isRenderTargetTexture===!1&&cr.version>0&&Tr.__version!==cr.version){Eo(Tr,cr,rr);return}se.bindTexture(k.TEXTURE_3D,Tr.__webglTexture,k.TEXTURE0+rr)}function ha(cr,rr){let Tr=We.get(cr);if(cr.version>0&&Tr.__version!==cr.version){Ko(Tr,cr,rr);return}se.bindTexture(k.TEXTURE_CUBE_MAP,Tr.__webglTexture,k.TEXTURE0+rr)}let ja={[Ae]:k.REPEAT,[oe]:k.CLAMP_TO_EDGE,[je]:k.MIRRORED_REPEAT},Ia={[g]:k.NEAREST,[Ee]:k.NEAREST_MIPMAP_NEAREST,[xe]:k.NEAREST_MIPMAP_LINEAR,[y]:k.LINEAR,[Vt]:k.LINEAR_MIPMAP_NEAREST,[z]:k.LINEAR_MIPMAP_LINEAR},ya={[kn]:k.NEVER,[Qt]:k.ALWAYS,[Ct]:k.LESS,[be]:k.LEQUAL,[Gn]:k.EQUAL,[ue]:k.GEQUAL,[He]:k.GREATER,[zn]:k.NOTEQUAL};function Ya(cr,rr){let{magFilter:Tr,minFilter:zr}=rr;if(rr.type===f&&rr.format!==R&&rr.format!==M&&Te.has("OES_texture_float_linear")===!1){if(Tr!==g||zr!==g&&zr!==Ee)h("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");Tr=g,zr=zr!==g&&zr!==y&&rr.mipmaps.length>0?Ee:g}if(k.texParameteri(cr,k.TEXTURE_WRAP_S,ja[rr.wrapS]),k.texParameteri(cr,k.TEXTURE_WRAP_T,ja[rr.wrapT]),cr===k.TEXTURE_3D||cr===k.TEXTURE_2D_ARRAY)k.texParameteri(cr,k.TEXTURE_WRAP_R,ja[rr.wrapR]);if(k.texParameteri(cr,k.TEXTURE_MAG_FILTER,Ia[Tr]),k.texParameteri(cr,k.TEXTURE_MIN_FILTER,Ia[zr]),rr.compareFunction)k.texParameteri(cr,k.TEXTURE_COMPARE_MODE,k.COMPARE_REF_TO_TEXTURE),k.texParameteri(cr,k.TEXTURE_COMPARE_FUNC,ya[rr.compareFunction]);if(Te.has("EXT_texture_filter_anisotropic")===!0){if(rr.magFilter===g)return;if(rr.minFilter!==xe&&rr.minFilter!==z)return;if(rr.type===f&&Te.has("OES_texture_float_linear")===!1)return;if(rr.anisotropy>1||We.get(rr).__currentAnisotropy){let Br=Te.get("EXT_texture_filter_anisotropic");k.texParameterf(cr,Br.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(rr.anisotropy,Rt.getMaxAnisotropy())),We.get(rr).__currentAnisotropy=rr.anisotropy}}}function Ba(cr,rr){let Tr=!1;if(cr.__webglInit===void 0)cr.__webglInit=!0,rr.addEventListener("dispose",Ar),Mr(rr);let zr=rr.source,Br=nr.get(zr);if(Br===void 0)Br={},nr.set(zr,Br);let Kr=qr(rr);if(Kr!==cr.__cacheKey){if(Br[Kr]===void 0)Br[Kr]={texture:k.createTexture(),usedTimes:0},Bt.memory.textures++,Tr=!0;Br[Kr].usedTimes++;let jr=Br[cr.__cacheKey];if(jr!==void 0){if(Br[cr.__cacheKey].usedTimes--,jr.usedTimes===0)wr(rr)}cr.__cacheKey=Kr,cr.__webglTexture=Br[Kr].texture}return Tr}function ro(cr,rr,Tr){return Math.floor(Math.floor(cr/Tr)/rr)}function io(cr,rr,Tr,zr){let Kr=cr.updateRanges;if(Kr.length===0)se.texSubImage2D(k.TEXTURE_2D,0,0,0,rr.width,rr.height,Tr,zr,rr.data);else{Kr.sort((xa,gr)=>xa.start-gr.start);let jr=0;for(let xa=1;xa<Kr.length;xa++){let gr=Kr[jr],Nr=Kr[xa],kr=gr.start+gr.count,Xr=ro(Nr.start,rr.width,4),na=ro(gr.start,rr.width,4);if(Nr.start<=kr+1&&Xr===na&&ro(Nr.start+Nr.count-1,rr.width,4)===Xr)gr.count=Math.max(gr.count,Nr.start+Nr.count-gr.start);else++jr,Kr[jr]=Nr}Kr.length=jr+1;let Dr=se.getParameter(k.UNPACK_ROW_LENGTH),Ir=se.getParameter(k.UNPACK_SKIP_PIXELS),$r=se.getParameter(k.UNPACK_SKIP_ROWS);se.pixelStorei(k.UNPACK_ROW_LENGTH,rr.width);for(let xa=0,gr=Kr.length;xa<gr;xa++){let Nr=Kr[xa],kr=Math.floor(Nr.start/4),Xr=Math.ceil(Nr.count/4),na=kr%rr.width,oa=Math.floor(kr/rr.width),sa=Xr,Zr=1;se.pixelStorei(k.UNPACK_SKIP_PIXELS,na),se.pixelStorei(k.UNPACK_SKIP_ROWS,oa),se.texSubImage2D(k.TEXTURE_2D,0,na,oa,sa,1,Tr,zr,rr.data)}cr.clearUpdateRanges(),se.pixelStorei(k.UNPACK_ROW_LENGTH,Dr),se.pixelStorei(k.UNPACK_SKIP_PIXELS,Ir),se.pixelStorei(k.UNPACK_SKIP_ROWS,$r)}}function Eo(cr,rr,Tr){let zr=k.TEXTURE_2D;if(rr.isDataArrayTexture||rr.isCompressedArrayTexture)zr=k.TEXTURE_2D_ARRAY;if(rr.isData3DTexture)zr=k.TEXTURE_3D;let Br=Ba(cr,rr),Kr=rr.source;se.bindTexture(zr,cr.__webglTexture,k.TEXTURE0+Tr);let jr=We.get(Kr);if(Kr.version!==jr.__version||Br===!0){if(se.activeTexture(k.TEXTURE0+Tr),(typeof ImageBitmap<"u"&&rr.image instanceof ImageBitmap)===!1){let Zr=a.getPrimaries(a.workingColorSpace),Aa=rr.colorSpace===Z?null:a.getPrimaries(rr.colorSpace),pa=rr.colorSpace===Z||Zr===Aa?k.NONE:k.BROWSER_DEFAULT_WEBGL;se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,rr.flipY),se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rr.premultiplyAlpha),se.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,pa)}se.pixelStorei(k.UNPACK_ALIGNMENT,rr.unpackAlignment);let Ir=ur(rr.image,!1,Rt.maxTextureSize);Ir=Ta(rr,Ir);let $r=Oe.convert(rr.format,rr.colorSpace),xa=Oe.convert(rr.type),gr=_r(rr.internalFormat,$r,xa,rr.normalized,rr.colorSpace,rr.isVideoTexture);Ya(zr,rr);let Nr,kr=rr.mipmaps,Xr=rr.isVideoTexture!==!0,na=jr.__version===void 0||Br===!0,oa=Kr.dataReady,sa=mr(rr,Ir);if(rr.isDepthTexture){if(gr=Vn(rr.format===M,rr.type),na)if(Xr)se.texStorage2D(k.TEXTURE_2D,1,gr,Ir.width,Ir.height);else se.texImage2D(k.TEXTURE_2D,0,gr,Ir.width,Ir.height,0,$r,xa,null)}else if(rr.isDataTexture)if(kr.length>0){if(Xr&&na)se.texStorage2D(k.TEXTURE_2D,sa,gr,kr[0].width,kr[0].height);for(let Zr=0,Aa=kr.length;Zr<Aa;Zr++)if(Nr=kr[Zr],Xr){if(oa)se.texSubImage2D(k.TEXTURE_2D,Zr,0,0,Nr.width,Nr.height,$r,xa,Nr.data)}else se.texImage2D(k.TEXTURE_2D,Zr,gr,Nr.width,Nr.height,0,$r,xa,Nr.data);rr.generateMipmaps=!1}else if(Xr){if(na)se.texStorage2D(k.TEXTURE_2D,sa,gr,Ir.width,Ir.height);if(oa)io(rr,Ir,$r,xa)}else se.texImage2D(k.TEXTURE_2D,0,gr,Ir.width,Ir.height,0,$r,xa,Ir.data);else if(rr.isCompressedTexture)if(rr.isCompressedArrayTexture){if(Xr&&na)se.texStorage3D(k.TEXTURE_2D_ARRAY,sa,gr,kr[0].width,kr[0].height,Ir.depth);for(let Zr=0,Aa=kr.length;Zr<Aa;Zr++)if(Nr=kr[Zr],rr.format!==E)if($r!==null)if(Xr){if(oa)if(rr.layerUpdates.size>0){let pa=kt(Nr.width,Nr.height,rr.format,rr.type);for(let ra of rr.layerUpdates){let wa=Nr.data.subarray(ra*pa/Nr.data.BYTES_PER_ELEMENT,(ra+1)*pa/Nr.data.BYTES_PER_ELEMENT);se.compressedTexSubImage3D(k.TEXTURE_2D_ARRAY,Zr,0,0,ra,Nr.width,Nr.height,1,$r,wa)}}else se.compressedTexSubImage3D(k.TEXTURE_2D_ARRAY,Zr,0,0,0,Nr.width,Nr.height,Ir.depth,$r,Nr.data)}else se.compressedTexImage3D(k.TEXTURE_2D_ARRAY,Zr,gr,Nr.width,Nr.height,Ir.depth,0,Nr.data,0,0);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Xr){if(oa)se.texSubImage3D(k.TEXTURE_2D_ARRAY,Zr,0,0,0,Nr.width,Nr.height,Ir.depth,$r,xa,Nr.data)}else se.texImage3D(k.TEXTURE_2D_ARRAY,Zr,gr,Nr.width,Nr.height,Ir.depth,0,$r,xa,Nr.data);if(rr.layerUpdates.size>0)rr.clearLayerUpdates()}else{if(Xr&&na)se.texStorage2D(k.TEXTURE_2D,sa,gr,kr[0].width,kr[0].height);for(let Zr=0,Aa=kr.length;Zr<Aa;Zr++)if(Nr=kr[Zr],rr.format!==E)if($r!==null)if(Xr){if(oa)se.compressedTexSubImage2D(k.TEXTURE_2D,Zr,0,0,Nr.width,Nr.height,$r,Nr.data)}else se.compressedTexImage2D(k.TEXTURE_2D,Zr,gr,Nr.width,Nr.height,0,Nr.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Xr){if(oa)se.texSubImage2D(k.TEXTURE_2D,Zr,0,0,Nr.width,Nr.height,$r,xa,Nr.data)}else se.texImage2D(k.TEXTURE_2D,Zr,gr,Nr.width,Nr.height,0,$r,xa,Nr.data)}else if(rr.isDataArrayTexture)if(Xr){if(na)se.texStorage3D(k.TEXTURE_2D_ARRAY,sa,gr,Ir.width,Ir.height,Ir.depth);if(oa)if(rr.layerUpdates.size>0){let Zr=kt(Ir.width,Ir.height,rr.format,rr.type);for(let Aa of rr.layerUpdates){let pa=Ir.data.subarray(Aa*Zr/Ir.data.BYTES_PER_ELEMENT,(Aa+1)*Zr/Ir.data.BYTES_PER_ELEMENT);se.texSubImage3D(k.TEXTURE_2D_ARRAY,0,0,0,Aa,Ir.width,Ir.height,1,$r,xa,pa)}rr.clearLayerUpdates()}else se.texSubImage3D(k.TEXTURE_2D_ARRAY,0,0,0,0,Ir.width,Ir.height,Ir.depth,$r,xa,Ir.data)}else se.texImage3D(k.TEXTURE_2D_ARRAY,0,gr,Ir.width,Ir.height,Ir.depth,0,$r,xa,Ir.data);else if(rr.isData3DTexture)if(Xr){if(na)se.texStorage3D(k.TEXTURE_3D,sa,gr,Ir.width,Ir.height,Ir.depth);if(oa)se.texSubImage3D(k.TEXTURE_3D,0,0,0,0,Ir.width,Ir.height,Ir.depth,$r,xa,Ir.data)}else se.texImage3D(k.TEXTURE_3D,0,gr,Ir.width,Ir.height,Ir.depth,0,$r,xa,Ir.data);else if(rr.isFramebufferTexture){if(na)if(Xr)se.texStorage2D(k.TEXTURE_2D,sa,gr,Ir.width,Ir.height);else{let Zr=Ir.width,Aa=Ir.height;for(let pa=0;pa<sa;pa++)se.texImage2D(k.TEXTURE_2D,pa,gr,Zr,Aa,0,$r,xa,null),Zr>>=1,Aa>>=1}}else if(rr.isHTMLTexture){if(typeof k.texElementSubImage2D==="function"){let Zr=k.canvas;if(Zr.getAttribute("content")!=="drawable")Zr.setAttribute("content","drawable");if(!Ir.hasAttribute("drawable"))Ir.setAttribute("drawable","");if(Ir.parentNode!==Zr){Zr.appendChild(Ir),fr.add(rr),Zr.onpaint=(wa)=>{let so=wa.changedElements;for(let Go of fr)if(so.includes(Go.image))Go.needsUpdate=!0},Zr.requestPaint();return}let Aa;try{Aa=Zr.getElementImageDefaultSize(Ir)}catch(wa){if(wa.name!=="InvalidStateError")throw wa;Zr.requestPaint();return}let pa=Math.ceil(Aa.width),ra=Math.ceil(Aa.height);if(pa===0||ra===0)return;if(na||cr.__width!==pa||cr.__height!==ra)se.texImage2D(k.TEXTURE_2D,0,k.RGBA8,pa,ra,0,k.RGBA,k.UNSIGNED_BYTE,null),cr.__width=pa,cr.__height=ra;k.texElementSubImage2D(k.TEXTURE_2D,0,0,0,Ir,{width:pa,height:ra}),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MIN_FILTER,k.LINEAR),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_S,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE)}}else if(kr.length>0){if(Xr&&na){let Zr=To(kr[0]);se.texStorage2D(k.TEXTURE_2D,sa,gr,Zr.width,Zr.height)}for(let Zr=0,Aa=kr.length;Zr<Aa;Zr++)if(Nr=kr[Zr],Xr){if(oa)se.texSubImage2D(k.TEXTURE_2D,Zr,0,0,$r,xa,Nr)}else se.texImage2D(k.TEXTURE_2D,Zr,gr,$r,xa,Nr);rr.generateMipmaps=!1}else if(Xr){if(na){let Zr=To(Ir);se.texStorage2D(k.TEXTURE_2D,sa,gr,Zr.width,Zr.height)}if(oa)se.texSubImage2D(k.TEXTURE_2D,0,0,0,$r,xa,Ir)}else se.texImage2D(k.TEXTURE_2D,0,gr,$r,xa,Ir);if(hr(rr)&&rr.mipmapsAutoUpdate===!0)pr(zr);if(jr.__version=Kr.version,rr.onUpdate)rr.onUpdate(rr)}cr.__version=rr.version}function Ko(cr,rr,Tr){if(rr.image.length!==6)return;let zr=Ba(cr,rr),Br=rr.source;se.bindTexture(k.TEXTURE_CUBE_MAP,cr.__webglTexture,k.TEXTURE0+Tr);let Kr=We.get(Br);if(Br.version!==Kr.__version||zr===!0){se.activeTexture(k.TEXTURE0+Tr);let jr=a.getPrimaries(a.workingColorSpace),Dr=rr.colorSpace===Z?null:a.getPrimaries(rr.colorSpace),Ir=rr.colorSpace===Z||jr===Dr?k.NONE:k.BROWSER_DEFAULT_WEBGL;se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,rr.flipY),se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rr.premultiplyAlpha),se.pixelStorei(k.UNPACK_ALIGNMENT,rr.unpackAlignment),se.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ir);let $r=rr.isCompressedTexture||rr.image[0].isCompressedTexture,xa=rr.image[0]&&rr.image[0].isDataTexture,gr=[];for(let ra=0;ra<6;ra++){if(!$r&&!xa)gr[ra]=ur(rr.image[ra],!0,Rt.maxCubemapSize);else gr[ra]=xa?rr.image[ra].image:rr.image[ra];gr[ra]=Ta(rr,gr[ra])}let Nr=gr[0],kr=Oe.convert(rr.format,rr.colorSpace),Xr=Oe.convert(rr.type),na=_r(rr.internalFormat,kr,Xr,rr.normalized,rr.colorSpace),oa=rr.isVideoTexture!==!0,sa=Kr.__version===void 0||zr===!0,Zr=Br.dataReady,Aa=mr(rr,Nr);Ya(k.TEXTURE_CUBE_MAP,rr);let pa;if(rr.isDepthTexture){if(na=Vn(rr.format===M,rr.type),sa)if(oa)se.texStorage2D(k.TEXTURE_CUBE_MAP,1,na,Nr.width,Nr.height);else for(let ra=0;ra<6;ra++)se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,0,na,Nr.width,Nr.height,0,kr,Xr,null)}else if($r){if(oa&&sa)se.texStorage2D(k.TEXTURE_CUBE_MAP,Aa,na,Nr.width,Nr.height);for(let ra=0;ra<6;ra++){pa=gr[ra].mipmaps;for(let wa=0;wa<pa.length;wa++){let so=pa[wa];if(rr.format!==E)if(kr!==null)if(oa){if(Zr)se.compressedTexSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,wa,0,0,so.width,so.height,kr,so.data)}else se.compressedTexImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,wa,na,so.width,so.height,0,so.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(oa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,wa,0,0,so.width,so.height,kr,Xr,so.data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,wa,na,so.width,so.height,0,kr,Xr,so.data)}}}else{if(pa=rr.mipmaps,oa&&sa){if(pa.length>0)Aa++;let ra=To(gr[0]);se.texStorage2D(k.TEXTURE_CUBE_MAP,Aa,na,ra.width,ra.height)}for(let ra=0;ra<6;ra++)if(xa){if(oa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,0,0,0,gr[ra].width,gr[ra].height,kr,Xr,gr[ra].data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,0,na,gr[ra].width,gr[ra].height,0,kr,Xr,gr[ra].data);for(let wa=0;wa<pa.length;wa++){let Go=pa[wa].image[ra].image;if(oa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,wa+1,0,0,Go.width,Go.height,kr,Xr,Go.data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,wa+1,na,Go.width,Go.height,0,kr,Xr,Go.data)}}else{if(oa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,0,0,0,kr,Xr,gr[ra])}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,0,na,kr,Xr,gr[ra]);for(let wa=0;wa<pa.length;wa++){let so=pa[wa];if(oa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,wa+1,0,0,kr,Xr,so.image[ra])}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+ra,wa+1,na,kr,Xr,so.image[ra])}}}if(hr(rr)&&rr.mipmapsAutoUpdate===!0)pr(k.TEXTURE_CUBE_MAP);if(Kr.__version=Br.version,rr.onUpdate)rr.onUpdate(rr)}cr.__version=rr.version}function ao(cr,rr,Tr,zr,Br,Kr){let jr=Oe.convert(Tr.format,Tr.colorSpace),Dr=Oe.convert(Tr.type),Ir=_r(Tr.internalFormat,jr,Dr,Tr.normalized,Tr.colorSpace),$r=We.get(rr),xa=We.get(Tr);if(xa.__renderTarget=rr,!$r.__hasExternalTextures){let gr=Math.max(1,rr.width>>Kr),Nr=Math.max(1,rr.height>>Kr);if(Br===k.TEXTURE_3D||Br===k.TEXTURE_2D_ARRAY)se.texImage3D(Br,Kr,Ir,gr,Nr,rr.depth,0,jr,Dr,null);else se.texImage2D(Br,Kr,Ir,gr,Nr,0,jr,Dr,null)}if(se.bindFramebuffer(k.FRAMEBUFFER,cr),Xa(rr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,zr,Br,xa.__webglTexture,0,ea(rr));else if(Br===k.TEXTURE_2D||Br>=k.TEXTURE_CUBE_MAP_POSITIVE_X&&Br<=k.TEXTURE_CUBE_MAP_NEGATIVE_Z)k.framebufferTexture2D(k.FRAMEBUFFER,zr,Br,xa.__webglTexture,Kr);se.bindFramebuffer(k.FRAMEBUFFER,null)}function Mo(cr,rr,Tr){if(k.bindRenderbuffer(k.RENDERBUFFER,cr),rr.depthBuffer){let zr=rr.depthTexture,Br=zr&&zr.isDepthTexture?zr.type:null,Kr=Vn(rr.stencilBuffer,Br),jr=rr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;if(Xa(rr))en.renderbufferStorageMultisampleEXT(k.RENDERBUFFER,ea(rr),Kr,rr.width,rr.height);else if(Tr)k.renderbufferStorageMultisample(k.RENDERBUFFER,ea(rr),Kr,rr.width,rr.height);else k.renderbufferStorage(k.RENDERBUFFER,Kr,rr.width,rr.height);k.framebufferRenderbuffer(k.FRAMEBUFFER,jr,k.RENDERBUFFER,cr)}else{let zr=rr.textures;for(let Br=0;Br<zr.length;Br++){let Kr=zr[Br],jr=Oe.convert(Kr.format,Kr.colorSpace),Dr=Oe.convert(Kr.type),Ir=_r(Kr.internalFormat,jr,Dr,Kr.normalized,Kr.colorSpace);if(Xa(rr))en.renderbufferStorageMultisampleEXT(k.RENDERBUFFER,ea(rr),Ir,rr.width,rr.height);else if(Tr)k.renderbufferStorageMultisample(k.RENDERBUFFER,ea(rr),Ir,rr.width,rr.height);else k.renderbufferStorage(k.RENDERBUFFER,Ir,rr.width,rr.height)}}k.bindRenderbuffer(k.RENDERBUFFER,null)}function Fo(cr,rr,Tr){let zr=rr.isWebGLCubeRenderTarget===!0;if(se.bindFramebuffer(k.FRAMEBUFFER,cr),!(rr.depthTexture&&rr.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Br=We.get(rr.depthTexture);Br.__renderTarget=rr;let Kr=zr?rr.depthTexture.image[0]:rr.depthTexture.image;if(!Br.__webglTexture||Kr.width!==rr.width||Kr.height!==rr.height)Kr.width=rr.width,Kr.height=rr.height,rr.depthTexture.needsUpdate=!0;if(zr)ha(rr.depthTexture,0);else ua(rr.depthTexture,0);let jr=Br.__webglTexture,Dr=ea(rr),Ir=zr?k.TEXTURE_CUBE_MAP_POSITIVE_X+Tr:k.TEXTURE_2D,$r=rr.depthTexture.format===M?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;if(rr.depthTexture.format===R)if(Xa(rr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,$r,Ir,jr,0,Dr);else k.framebufferTexture2D(k.FRAMEBUFFER,$r,Ir,jr,0);else if(rr.depthTexture.format===M)if(Xa(rr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,$r,Ir,jr,0,Dr);else k.framebufferTexture2D(k.FRAMEBUFFER,$r,Ir,jr,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Po(cr){let rr=We.get(cr),Tr=cr.isWebGLCubeRenderTarget===!0;if(rr.__boundDepthTexture!==cr.depthTexture){let zr=cr.depthTexture;if(rr.__depthDisposeCallback)rr.__depthDisposeCallback();if(zr){let Br=()=>{delete rr.__boundDepthTexture,delete rr.__depthDisposeCallback,zr.removeEventListener("dispose",Br)};zr.addEventListener("dispose",Br),rr.__depthDisposeCallback=Br}rr.__boundDepthTexture=zr}if(cr.depthTexture&&!rr.__autoAllocateDepthBuffer)if(Tr)for(let zr=0;zr<6;zr++)Fo(rr.__webglFramebuffer[zr],cr,zr);else if(cr.texture.mipmaps.length>0)Fo(rr.__webglFramebuffer[0],cr,0);else Fo(rr.__webglFramebuffer,cr,0);else if(Tr){rr.__webglDepthbuffer=[];for(let zr=0;zr<6;zr++)if(se.bindFramebuffer(k.FRAMEBUFFER,rr.__webglFramebuffer[zr]),rr.__webglDepthbuffer[zr]===void 0)rr.__webglDepthbuffer[zr]=k.createRenderbuffer(),Mo(rr.__webglDepthbuffer[zr],cr,!1);else{let Br=cr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,Kr=rr.__webglDepthbuffer[zr];k.bindRenderbuffer(k.RENDERBUFFER,Kr),k.framebufferRenderbuffer(k.FRAMEBUFFER,Br,k.RENDERBUFFER,Kr)}}else{if(cr.texture.mipmaps.length>0)se.bindFramebuffer(k.FRAMEBUFFER,rr.__webglFramebuffer[0]);else se.bindFramebuffer(k.FRAMEBUFFER,rr.__webglFramebuffer);if(rr.__webglDepthbuffer===void 0)rr.__webglDepthbuffer=k.createRenderbuffer(),Mo(rr.__webglDepthbuffer,cr,!1);else{let Br=cr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,Kr=rr.__webglDepthbuffer;k.bindRenderbuffer(k.RENDERBUFFER,Kr),k.framebufferRenderbuffer(k.FRAMEBUFFER,Br,k.RENDERBUFFER,Kr)}}se.bindFramebuffer(k.FRAMEBUFFER,null)}function Yo(cr,rr,Tr){let zr=We.get(cr);if(rr!==void 0)ao(zr.__webglFramebuffer,cr,cr.texture,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,0);if(Tr!==void 0)Po(cr)}function vr(cr){let rr=cr.texture,Tr=We.get(cr),zr=We.get(rr);cr.addEventListener("dispose",Lr),Mr(cr);let Br=cr.textures,Kr=cr.isWebGLCubeRenderTarget===!0,jr=Br.length>1;if(!jr){if(zr.__webglTexture===void 0)zr.__webglTexture=k.createTexture();zr.__version=rr.version,Bt.memory.textures++}if(Kr){Tr.__webglFramebuffer=[];for(let Dr=0;Dr<6;Dr++)if(rr.mipmaps.length>0){Tr.__webglFramebuffer[Dr]=[];for(let Ir=0;Ir<rr.mipmaps.length;Ir++)Tr.__webglFramebuffer[Dr][Ir]=k.createFramebuffer()}else Tr.__webglFramebuffer[Dr]=k.createFramebuffer()}else{if(rr.mipmaps.length>0){Tr.__webglFramebuffer=[];for(let Dr=0;Dr<rr.mipmaps.length;Dr++)Tr.__webglFramebuffer[Dr]=k.createFramebuffer()}else Tr.__webglFramebuffer=k.createFramebuffer();if(jr)for(let Dr=0,Ir=Br.length;Dr<Ir;Dr++){let $r=We.get(Br[Dr]);if($r.__webglTexture===void 0)$r.__webglTexture=k.createTexture(),Bt.memory.textures++}if(cr.samples>0&&Xa(cr)===!1){Tr.__webglMultisampledFramebuffer=k.createFramebuffer(),Tr.__webglColorRenderbuffer=[],se.bindFramebuffer(k.FRAMEBUFFER,Tr.__webglMultisampledFramebuffer);for(let Dr=0;Dr<Br.length;Dr++){let Ir=Br[Dr];Tr.__webglColorRenderbuffer[Dr]=k.createRenderbuffer(),k.bindRenderbuffer(k.RENDERBUFFER,Tr.__webglColorRenderbuffer[Dr]);let $r=Oe.convert(Ir.format,Ir.colorSpace),xa=Oe.convert(Ir.type),gr=_r(Ir.internalFormat,$r,xa,Ir.normalized,Ir.colorSpace,cr.isXRRenderTarget===!0),Nr=ea(cr);k.renderbufferStorageMultisample(k.RENDERBUFFER,Nr,gr,cr.width,cr.height),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Dr,k.RENDERBUFFER,Tr.__webglColorRenderbuffer[Dr])}if(k.bindRenderbuffer(k.RENDERBUFFER,null),cr.depthBuffer)Tr.__webglDepthRenderbuffer=k.createRenderbuffer(),Mo(Tr.__webglDepthRenderbuffer,cr,!0);se.bindFramebuffer(k.FRAMEBUFFER,null)}}if(Kr){se.bindTexture(k.TEXTURE_CUBE_MAP,zr.__webglTexture),Ya(k.TEXTURE_CUBE_MAP,rr);for(let Dr=0;Dr<6;Dr++)if(rr.mipmaps.length>0)for(let Ir=0;Ir<rr.mipmaps.length;Ir++)ao(Tr.__webglFramebuffer[Dr][Ir],cr,rr,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Dr,Ir);else ao(Tr.__webglFramebuffer[Dr],cr,rr,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Dr,0);if(hr(rr))pr(k.TEXTURE_CUBE_MAP);else if(rr.mipmaps.length>0)k.texParameteri(k.TEXTURE_CUBE_MAP,k.TEXTURE_MAX_LEVEL,rr.mipmaps.length-1);se.unbindTexture()}else if(jr){for(let Dr=0,Ir=Br.length;Dr<Ir;Dr++){let $r=Br[Dr],xa=We.get($r),gr=k.TEXTURE_2D;if(cr.isWebGL3DRenderTarget||cr.isWebGLArrayRenderTarget)gr=cr.isWebGL3DRenderTarget?k.TEXTURE_3D:k.TEXTURE_2D_ARRAY;if(se.bindTexture(gr,xa.__webglTexture),Ya(gr,$r),ao(Tr.__webglFramebuffer,cr,$r,k.COLOR_ATTACHMENT0+Dr,gr,0),hr($r))pr(gr)}se.unbindTexture()}else{let Dr=k.TEXTURE_2D;if(cr.isWebGL3DRenderTarget||cr.isWebGLArrayRenderTarget)Dr=cr.isWebGL3DRenderTarget?k.TEXTURE_3D:k.TEXTURE_2D_ARRAY;if(se.bindTexture(Dr,zr.__webglTexture),Ya(Dr,rr),rr.mipmaps.length>0)for(let Ir=0;Ir<rr.mipmaps.length;Ir++)ao(Tr.__webglFramebuffer[Ir],cr,rr,k.COLOR_ATTACHMENT0,Dr,Ir);else ao(Tr.__webglFramebuffer,cr,rr,k.COLOR_ATTACHMENT0,Dr,0);if(hr(rr))pr(Dr);else if(rr.mipmaps.length>0)k.texParameteri(Dr,k.TEXTURE_MAX_LEVEL,rr.mipmaps.length-1);se.unbindTexture()}if(cr.depthBuffer)Po(cr)}function Zo(cr){let rr=cr.textures;for(let Tr=0,zr=rr.length;Tr<zr;Tr++){let Br=rr[Tr];if(hr(Br)&&Br.mipmapsAutoUpdate===!0){let Kr=xr(cr),jr=We.get(Br).__webglTexture;se.bindTexture(Kr,jr),pr(Kr),se.unbindTexture()}}}let Va=[];function go(cr){if(cr.samples>0){if(Xa(cr)===!1){let{textures:rr,width:Tr,height:zr}=cr,Br=k.COLOR_BUFFER_BIT,Kr=cr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,jr=We.get(cr),Dr=rr.length>1;if(Dr)for(let $r=0;$r<rr.length;$r++)se.bindFramebuffer(k.FRAMEBUFFER,jr.__webglMultisampledFramebuffer),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+$r,k.RENDERBUFFER,null),se.bindFramebuffer(k.FRAMEBUFFER,jr.__webglFramebuffer),k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0+$r,k.TEXTURE_2D,null,0);if(se.bindFramebuffer(k.READ_FRAMEBUFFER,jr.__webglMultisampledFramebuffer),cr.texture.mipmaps.length>0)se.bindFramebuffer(k.DRAW_FRAMEBUFFER,jr.__webglFramebuffer[0]);else se.bindFramebuffer(k.DRAW_FRAMEBUFFER,jr.__webglFramebuffer);for(let $r=0;$r<rr.length;$r++){if(cr.resolveDepthBuffer){if(cr.depthBuffer)Br|=k.DEPTH_BUFFER_BIT;if(cr.stencilBuffer&&cr.resolveStencilBuffer)Br|=k.STENCIL_BUFFER_BIT}if(Dr){k.framebufferRenderbuffer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.RENDERBUFFER,jr.__webglColorRenderbuffer[$r]);let xa=We.get(rr[$r]).__webglTexture;k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xa,0)}if(k.blitFramebuffer(0,0,Tr,zr,0,0,Tr,zr,Br,k.NEAREST),Qn===!0){if(Va.length=0,Va.push(k.COLOR_ATTACHMENT0+$r),cr.depthBuffer&&cr.storeMultisampledDepthBuffer===!1)Va.push(Kr);k.invalidateFramebuffer(k.READ_FRAMEBUFFER,Va)}}if(se.bindFramebuffer(k.READ_FRAMEBUFFER,null),se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null),Dr)for(let $r=0;$r<rr.length;$r++){se.bindFramebuffer(k.FRAMEBUFFER,jr.__webglMultisampledFramebuffer),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+$r,k.RENDERBUFFER,jr.__webglColorRenderbuffer[$r]);let xa=We.get(rr[$r]).__webglTexture;se.bindFramebuffer(k.FRAMEBUFFER,jr.__webglFramebuffer),k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0+$r,k.TEXTURE_2D,xa,0)}se.bindFramebuffer(k.DRAW_FRAMEBUFFER,jr.__webglMultisampledFramebuffer)}else if(cr.depthBuffer&&cr.storeMultisampledDepthBuffer===!1&&Qn){let rr=cr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;k.invalidateFramebuffer(k.DRAW_FRAMEBUFFER,[rr])}}}function ea(cr){return Math.min(Rt.maxSamples,cr.samples)}function Xa(cr){let rr=We.get(cr);return cr.samples>0&&Te.has("WEBGL_multisampled_render_to_texture")===!0&&rr.__useRenderToTexture!==!1}function va(cr){let rr=Bt.render.frame;if(tr.get(cr)!==rr)tr.set(cr,rr),cr.update()}function Ta(cr,rr){let{colorSpace:Tr,format:zr,type:Br}=cr;if(cr.isCompressedTexture===!0||cr.isVideoTexture===!0)return rr;if(Tr!==jt&&Tr!==Z)if(a.getTransfer(Tr)===i){if(zr!==E||Br!==S)s("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t("WebGLTextures: Unsupported texture color space:",Tr);return rr}function To(cr){if(typeof HTMLImageElement<"u"&&cr instanceof HTMLImageElement)ir.width=cr.naturalWidth||cr.width,ir.height=cr.naturalHeight||cr.height;else if(typeof VideoFrame<"u"&&cr instanceof VideoFrame)ir.width=cr.displayWidth,ir.height=cr.displayHeight;else ir.width=cr.width,ir.height=cr.height;return ir}this.allocateTextureUnit=Gr,this.resetTextureUnits=Wr,this.getTextureUnits=_a,this.setTextureUnits=ca,this.setTexture2D=ua,this.setTexture2DArray=Sa,this.setTexture3D=Ma,this.setTextureCube=ha,this.rebindTextures=Yo,this.setupRenderTarget=vr,this.updateRenderTargetMipmap=Zo,this.updateMultisampleRenderTarget=go,this.setupDepthRenderbuffer=Po,this.setupFrameBufferTexture=ao,this.useMultisampledRTT=Xa,this.dispose=Or}function Kx(k,Te){function se(We,Rt=Z){let Oe,Bt=a.getTransfer(Rt);if(We===S)return k.UNSIGNED_BYTE;if(We===Ht)return k.UNSIGNED_SHORT_4_4_4_4;if(We===Wt)return k.UNSIGNED_SHORT_5_5_5_1;if(We===qt)return k.UNSIGNED_INT_5_9_9_9_REV;if(We===$t)return k.UNSIGNED_INT_10F_11F_11F_REV;if(We===Ce)return k.BYTE;if(We===le)return k.SHORT;if(We===K)return k.UNSIGNED_SHORT;if(We===C)return k.INT;if(We===x)return k.UNSIGNED_INT;if(We===f)return k.FLOAT;if(We===v)return k.HALF_FLOAT;if(We===Je)return k.ALPHA;if(We===Re)return k.RGB;if(We===E)return k.RGBA;if(We===R)return k.DEPTH_COMPONENT;if(We===M)return k.DEPTH_STENCIL;if(We===Ne)return k.RED;if(We===_e)return k.RED_INTEGER;if(We===P)return k.RG;if(We===ye)return k.RG_INTEGER;if(We===Qe)return k.RGBA_INTEGER;if(We===Pe||We===Le||We===De||We===Fe)if(Bt===i)if(Oe=Te.get("WEBGL_compressed_texture_s3tc_srgb"),Oe!==null){if(We===Pe)return Oe.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(We===Le)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(We===De)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(We===Fe)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Oe=Te.get("WEBGL_compressed_texture_s3tc"),Oe!==null){if(We===Pe)return Oe.COMPRESSED_RGB_S3TC_DXT1_EXT;if(We===Le)return Oe.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(We===De)return Oe.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(We===Fe)return Oe.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(We===Xt||We===Yt||We===Kt||We===Zt)if(Oe=Te.get("WEBGL_compressed_texture_pvrtc"),Oe!==null){if(We===Xt)return Oe.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(We===Yt)return Oe.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(We===Kt)return Oe.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(We===Zt)return Oe.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(We===et||We===tt||We===nt||We===st||We===rt||We===ve||We===it)if(Oe=Te.get("WEBGL_compressed_texture_etc"),Oe!==null){if(We===et||We===tt)return Bt===i?Oe.COMPRESSED_SRGB8_ETC2:Oe.COMPRESSED_RGB8_ETC2;if(We===nt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Oe.COMPRESSED_RGBA8_ETC2_EAC;if(We===st)return Oe.COMPRESSED_R11_EAC;if(We===rt)return Oe.COMPRESSED_SIGNED_R11_EAC;if(We===ve)return Oe.COMPRESSED_RG11_EAC;if(We===it)return Oe.COMPRESSED_SIGNED_RG11_EAC}else return null;if(We===at||We===ot||We===lt||We===ut||We===ct||We===dt||We===ht||We===ft||We===pt||We===mt||We===gt||We===xt||We===_t||We===yt)if(Oe=Te.get("WEBGL_compressed_texture_astc"),Oe!==null){if(We===at)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Oe.COMPRESSED_RGBA_ASTC_4x4_KHR;if(We===ot)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Oe.COMPRESSED_RGBA_ASTC_5x4_KHR;if(We===lt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Oe.COMPRESSED_RGBA_ASTC_5x5_KHR;if(We===ut)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Oe.COMPRESSED_RGBA_ASTC_6x5_KHR;if(We===ct)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Oe.COMPRESSED_RGBA_ASTC_6x6_KHR;if(We===dt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Oe.COMPRESSED_RGBA_ASTC_8x5_KHR;if(We===ht)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Oe.COMPRESSED_RGBA_ASTC_8x6_KHR;if(We===ft)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Oe.COMPRESSED_RGBA_ASTC_8x8_KHR;if(We===pt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Oe.COMPRESSED_RGBA_ASTC_10x5_KHR;if(We===mt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Oe.COMPRESSED_RGBA_ASTC_10x6_KHR;if(We===gt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Oe.COMPRESSED_RGBA_ASTC_10x8_KHR;if(We===xt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Oe.COMPRESSED_RGBA_ASTC_10x10_KHR;if(We===_t)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Oe.COMPRESSED_RGBA_ASTC_12x10_KHR;if(We===yt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Oe.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(We===vt||We===St||We===bt)if(Oe=Te.get("EXT_texture_compression_bptc"),Oe!==null){if(We===vt)return Bt===i?Oe.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Oe.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(We===St)return Oe.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(We===bt)return Oe.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(We===Tt||We===Mt||We===Se||We===wt)if(Oe=Te.get("EXT_texture_compression_rgtc"),Oe!==null){if(We===Tt)return Oe.COMPRESSED_RED_RGTC1_EXT;if(We===Mt)return Oe.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(We===Se)return Oe.COMPRESSED_RED_GREEN_RGTC2_EXT;if(We===wt)return Oe.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(We===F)return k.UNSIGNED_INT_24_8;return k[We]!==void 0?k[We]:null}return{convert:se}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`;class Ou{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(k,Te){if(this.texture===null){let se=new _s(k.texture);if(k.depthNear!==Te.depthNear||k.depthFar!==Te.depthFar)this.depthNear=k.depthNear,this.depthFar=k.depthFar;this.texture=se}}getMesh(k){if(this.texture!==null){if(this.mesh===null){let Te=k.cameras[0].viewport,se=new $e({vertexShader:Yx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Te.z},depthHeight:{value:Te.w}}});this.mesh=new d(new he(20,20),se)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bu extends W{constructor(k,Te){super();let se=this,We=null,Rt=1,Oe=null,Bt="local-floor",en=1,Qn=null,ir=null,tr=null,fr=null,sr=null,nr=null,er=typeof XRWebGLBinding<"u",dr=new Ou,$n={},Kn=Te.getContextAttributes(),ur=null,hr=null,pr=[],xr=[],_r=new n,Vn=null,mr=null,Mr=new D;Mr.viewport=new u;let Ur=new D;Ur.viewport=new u;let Ar=[Mr,Ur],Lr=new Zn,Cr=null,yr=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Gr){let qr=pr[Gr];if(qr===void 0)qr=new Pt,pr[Gr]=qr;return qr.getTargetRaySpace()},this.getControllerGrip=function(Gr){let qr=pr[Gr];if(qr===void 0)qr=new Pt,pr[Gr]=qr;return qr.getGripSpace()},this.getHand=function(Gr){let qr=pr[Gr];if(qr===void 0)qr=new Pt,pr[Gr]=qr;return qr.getHandSpace()};function Or(Gr){let qr=xr.indexOf(Gr.inputSource);if(qr===-1)return;let ua=pr[qr];if(ua!==void 0)ua.update(Gr.inputSource,Gr.frame,Qn||Oe),ua.dispatchEvent({type:Gr.type,data:Gr.inputSource})}function Vr(){We.removeEventListener("select",Or),We.removeEventListener("selectstart",Or),We.removeEventListener("selectend",Or),We.removeEventListener("squeeze",Or),We.removeEventListener("squeezestart",Or),We.removeEventListener("squeezeend",Or),We.removeEventListener("end",Vr),We.removeEventListener("inputsourceschange",wr);for(let Gr=0;Gr<pr.length;Gr++){let qr=xr[Gr];if(qr===null)continue;xr[Gr]=null,pr[Gr].disconnect(qr)}Cr=null,yr=null,dr.reset();for(let Gr in $n)delete $n[Gr];if(k.setRenderTarget(ur),sr=null,fr=null,tr=null,We=null,hr=null,ca.stop(),se.isPresenting=!1,k.setPixelRatio(Vn),k.setSize(_r.width,_r.height,!1),mr!==null){let Gr=mr.camera;Gr.fov=mr.fov,Gr.zoom=mr.zoom,Gr.updateProjectionMatrix(),mr=null}se.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Gr){if(Rt=Gr,se.isPresenting===!0)s("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Gr){if(Bt=Gr,se.isPresenting===!0)s("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Qn||Oe},this.setReferenceSpace=function(Gr){Qn=Gr},this.getBaseLayer=function(){return fr!==null?fr:sr},this.getBinding=function(){if(tr===null&&er)tr=new XRWebGLBinding(We,Te);return tr},this.getFrame=function(){return nr},this.getSession=function(){return We},this.setSession=async function(Gr){if(We=Gr,We!==null){if(ur=k.getRenderTarget(),We.addEventListener("select",Or),We.addEventListener("selectstart",Or),We.addEventListener("selectend",Or),We.addEventListener("squeeze",Or),We.addEventListener("squeezestart",Or),We.addEventListener("squeezeend",Or),We.addEventListener("end",Vr),We.addEventListener("inputsourceschange",wr),Kn.xrCompatible!==!0)await Te.makeXRCompatible();if(Vn=k.getPixelRatio(),k.getSize(_r),!(er&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ua={antialias:Kn.antialias,alpha:!0,depth:Kn.depth,stencil:Kn.stencil,framebufferScaleFactor:Rt};sr=new XRWebGLLayer(We,Te,ua),We.updateRenderState({baseLayer:sr}),k.setPixelRatio(1),k.setSize(sr.framebufferWidth,sr.framebufferHeight,!1),hr=new ce(sr.framebufferWidth,sr.framebufferHeight,{format:E,type:S,colorSpace:k.outputColorSpace,stencilBuffer:Kn.stencil,resolveDepthBuffer:sr.ignoreDepthValues===!1,resolveStencilBuffer:sr.ignoreDepthValues===!1,storeMultisampledDepthBuffer:sr.ignoreDepthValues===!1,storeMultisampledStencilBuffer:sr.ignoreDepthValues===!1})}else{let ua=null,Sa=null,Ma=null;if(Kn.depth)Ma=Kn.stencil?Te.DEPTH24_STENCIL8:Te.DEPTH_COMPONENT24,ua=Kn.stencil?M:R,Sa=Kn.stencil?F:x;let ha={colorFormat:Te.RGBA8,depthFormat:Ma,scaleFactor:Rt};tr=this.getBinding(),fr=tr.createProjectionLayer(ha),We.updateRenderState({layers:[fr]}),k.setPixelRatio(1),k.setSize(fr.textureWidth,fr.textureHeight,!1),hr=new ce(fr.textureWidth,fr.textureHeight,{format:E,type:S,depthTexture:new L(fr.textureWidth,fr.textureHeight,Sa,void 0,void 0,void 0,void 0,void 0,void 0,ua),stencilBuffer:Kn.stencil,colorSpace:k.outputColorSpace,samples:Kn.antialias?4:0,resolveDepthBuffer:fr.ignoreDepthValues===!1,resolveStencilBuffer:fr.ignoreDepthValues===!1,storeMultisampledDepthBuffer:fr.ignoreDepthValues===!1,storeMultisampledStencilBuffer:fr.ignoreDepthValues===!1})}hr.isXRRenderTarget=!0,this.setFoveation(en),Qn=null,Oe=await We.requestReferenceSpace(Bt),ca.setContext(We),ca.start(),se.isPresenting=!0,se.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(We!==null)return We.environmentBlendMode},this.getDepthTexture=function(){return dr.getDepthTexture()};function wr(Gr){for(let qr=0;qr<Gr.removed.length;qr++){let ua=Gr.removed[qr],Sa=xr.indexOf(ua);if(Sa>=0)xr[Sa]=null,pr[Sa].disconnect(ua)}for(let qr=0;qr<Gr.added.length;qr++){let ua=Gr.added[qr],Sa=xr.indexOf(ua);if(Sa===-1){for(let ha=0;ha<pr.length;ha++)if(ha>=xr.length){xr.push(ua),Sa=ha;break}else if(xr[ha]===null){xr[ha]=ua,Sa=ha;break}if(Sa===-1)break}let Ma=pr[Sa];if(Ma)Ma.connect(ua)}}function Yr(Gr,qr){if(qr===null)Gr.matrixWorld.copy(Gr.matrix);else Gr.matrixWorld.multiplyMatrices(qr.matrixWorld,Gr.matrix);Gr.matrixWorldInverse.copy(Gr.matrixWorld).invert()}this.updateCamera=function(Gr){if(We===null)return;let{near:qr,far:ua}=Gr;if(dr.texture!==null){if(dr.depthNear>0)qr=dr.depthNear;if(dr.depthFar>0)ua=dr.depthFar}if(Lr.near=Ur.near=Mr.near=qr,Lr.far=Ur.far=Mr.far=ua,Cr!==Lr.near||yr!==Lr.far)We.updateRenderState({depthNear:Lr.near,depthFar:Lr.far}),Cr=Lr.near,yr=Lr.far;Lr.layers.mask=Gr.layers.mask|6,Mr.layers.mask=Lr.layers.mask&-5,Ur.layers.mask=Lr.layers.mask&-3;let Sa=Gr.parent,Ma=Lr.cameras;Yr(Lr,Sa);for(let ha=0;ha<Ma.length;ha++)Yr(Ma[ha],Sa);if(Lr.projectionMatrix.copy(Mr.projectionMatrix),Lr.projectionMatrixInverse.copy(Mr.projectionMatrixInverse),mr===null&&Gr.isPerspectiveCamera)mr={camera:Gr,fov:Gr.fov,zoom:Gr.zoom};Hr(Gr,Lr,Sa)};function Hr(Gr,qr,ua){if(ua===null)Gr.matrix.copy(qr.matrixWorld);else Gr.matrix.copy(ua.matrixWorld),Gr.matrix.invert(),Gr.matrix.multiply(qr.matrixWorld);if(Gr.matrix.decompose(Gr.position,Gr.quaternion,Gr.scale),Gr.updateMatrixWorld(!0),Gr.projectionMatrix.copy(qr.projectionMatrix),Gr.projectionMatrixInverse.copy(qr.projectionMatrixInverse),Gr.isPerspectiveCamera)Gr.fov=Ie*2*Math.atan(1/Gr.projectionMatrix.elements[5]),Gr.zoom=1}this.getCamera=function(){return Lr},this.getFoveation=function(){if(fr===null&&sr===null)return;return en},this.setFoveation=function(Gr){if(en=Gr,fr!==null)fr.fixedFoveation=Gr;if(sr!==null&&sr.fixedFoveation!==void 0)sr.fixedFoveation=Gr},this.hasDepthSensing=function(){return dr.texture!==null},this.getDepthSensingMesh=function(){return dr.getMesh(Lr)},this.getCameraTexture=function(Gr){return $n[Gr]};let Wr=null;function _a(Gr,qr){if(ir=qr.getViewerPose(Qn||Oe),nr=qr,ir!==null){let ua=ir.views;if(sr!==null)k.setRenderTargetFramebuffer(hr,sr.framebuffer),k.setRenderTarget(hr);let Sa=!1;if(ua.length!==Lr.cameras.length)Lr.cameras.length=0,Sa=!0;for(let Ia=0;Ia<ua.length;Ia++){let ya=ua[Ia],Ya=null;if(sr!==null)Ya=sr.getViewport(ya);else{let ro=tr.getViewSubImage(fr,ya);if(Ya=ro.viewport,Ia===0)k.setRenderTargetTextures(hr,ro.colorTexture,ro.depthStencilTexture),k.setRenderTarget(hr)}let Ba=Ar[Ia];if(Ba===void 0)Ba=new D,Ba.layers.enable(Ia),Ba.viewport=new u,Ar[Ia]=Ba;if(Ba.matrix.fromArray(ya.transform.matrix),Ba.matrix.decompose(Ba.position,Ba.quaternion,Ba.scale),Ba.projectionMatrix.fromArray(ya.projectionMatrix),Ba.projectionMatrixInverse.copy(Ba.projectionMatrix).invert(),Ba.viewport.set(Ya.x,Ya.y,Ya.width,Ya.height),Ia===0)Lr.matrix.copy(Ba.matrix),Lr.matrix.decompose(Lr.position,Lr.quaternion,Lr.scale);if(Sa===!0)Lr.cameras.push(Ba)}let Ma=We.enabledFeatures;if(Ma&&Ma.includes("depth-sensing")&&We.depthUsage=="gpu-optimized"&&er){tr=se.getBinding();let Ia=tr.getDepthInformation(ua[0]);if(Ia&&Ia.isValid&&Ia.texture)dr.init(Ia,We.renderState)}if(Ma&&Ma.includes("camera-access")&&er){k.state.unbindTexture(),tr=se.getBinding();for(let Ia=0;Ia<ua.length;Ia++){let ya=ua[Ia].camera;if(ya){let Ya=$n[ya];if(!Ya)Ya=new _s,$n[ya]=Ya;let Ba=tr.getCameraImage(ya);Ya.sourceTexture=Ba}}}}for(let ua=0;ua<pr.length;ua++){let Sa=xr[ua],Ma=pr[ua];if(Sa!==null&&Ma!==void 0)Ma.update(Sa,qr,Qn||Oe)}if(Wr)Wr(Gr,qr);if(qr.detectedPlanes)se.dispatchEvent({type:"planesdetected",data:qr});nr=null}let ca=new Eu;ca.setAnimationLoop(_a),this.setAnimationLoop=function(Gr){Wr=Gr},this.dispose=function(){}}}var $x=new o,Hu=new l;Hu.set(-1,0,0,0,1,0,0,0,1);function jx(k,Te){function se($n,Kn){if($n.matrixAutoUpdate===!0)$n.updateMatrix();Kn.value.copy($n.matrix)}function We($n,Kn){if(Kn.color.getRGB($n.fogColor.value,Ps(k)),Kn.isFog)$n.fogNear.value=Kn.near,$n.fogFar.value=Kn.far;else if(Kn.isFogExp2)$n.fogDensity.value=Kn.density}function Rt($n,Kn,ur,hr,pr){if(Kn.isNodeMaterial)Kn.uniformsNeedUpdate=!1;else if(Kn.isMeshBasicMaterial)Oe($n,Kn);else if(Kn.isMeshLambertMaterial){if(Oe($n,Kn),Kn.envMap)$n.envMapIntensity.value=Kn.envMapIntensity}else if(Kn.isMeshToonMaterial)Oe($n,Kn),fr($n,Kn);else if(Kn.isMeshPhongMaterial){if(Oe($n,Kn),tr($n,Kn),Kn.envMap)$n.envMapIntensity.value=Kn.envMapIntensity}else if(Kn.isMeshStandardMaterial){if(Oe($n,Kn),sr($n,Kn),Kn.isMeshPhysicalMaterial)nr($n,Kn,pr)}else if(Kn.isMeshMatcapMaterial)Oe($n,Kn),er($n,Kn);else if(Kn.isMeshDepthMaterial)Oe($n,Kn);else if(Kn.isMeshDistanceMaterial)Oe($n,Kn),dr($n,Kn);else if(Kn.isMeshNormalMaterial)Oe($n,Kn);else if(Kn.isLineBasicMaterial){if(Bt($n,Kn),Kn.isLineDashedMaterial)en($n,Kn)}else if(Kn.isPointsMaterial)Qn($n,Kn,ur,hr);else if(Kn.isSpriteMaterial)ir($n,Kn);else if(Kn.isShadowMaterial)$n.color.value.copy(Kn.color),$n.opacity.value=Kn.opacity;else if(Kn.isShaderMaterial)Kn.uniformsNeedUpdate=!1}function Oe($n,Kn){if($n.opacity.value=Kn.opacity,Kn.color)$n.diffuse.value.copy(Kn.color);if(Kn.emissive)$n.emissive.value.copy(Kn.emissive).multiplyScalar(Kn.emissiveIntensity);if(Kn.map)$n.map.value=Kn.map,se(Kn.map,$n.mapTransform);if(Kn.alphaMap)$n.alphaMap.value=Kn.alphaMap,se(Kn.alphaMap,$n.alphaMapTransform);if(Kn.bumpMap){if($n.bumpMap.value=Kn.bumpMap,se(Kn.bumpMap,$n.bumpMapTransform),$n.bumpScale.value=Kn.bumpScale,Kn.side===m)$n.bumpScale.value*=-1}if(Kn.normalMap){if($n.normalMap.value=Kn.normalMap,se(Kn.normalMap,$n.normalMapTransform),$n.normalScale.value.copy(Kn.normalScale),Kn.side===m)$n.normalScale.value.negate()}if(Kn.displacementMap)$n.displacementMap.value=Kn.displacementMap,se(Kn.displacementMap,$n.displacementMapTransform),$n.displacementScale.value=Kn.displacementScale,$n.displacementBias.value=Kn.displacementBias;if(Kn.emissiveMap)$n.emissiveMap.value=Kn.emissiveMap,se(Kn.emissiveMap,$n.emissiveMapTransform);if(Kn.specularMap)$n.specularMap.value=Kn.specularMap,se(Kn.specularMap,$n.specularMapTransform);if(Kn.alphaTest>0)$n.alphaTest.value=Kn.alphaTest;let ur=Te.get(Kn),{envMap:hr,envMapRotation:pr}=ur;if(hr){if($n.envMap.value=hr,$n.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(pr)).transpose(),hr.isCubeTexture&&hr.isRenderTargetTexture===!1)$n.envMapRotation.value.premultiply(Hu);$n.reflectivity.value=Kn.reflectivity,$n.ior.value=Kn.ior,$n.refractionRatio.value=Kn.refractionRatio}if(Kn.lightMap)$n.lightMap.value=Kn.lightMap,$n.lightMapIntensity.value=Kn.lightMapIntensity,se(Kn.lightMap,$n.lightMapTransform);if(Kn.aoMap)$n.aoMap.value=Kn.aoMap,$n.aoMapIntensity.value=Kn.aoMapIntensity,se(Kn.aoMap,$n.aoMapTransform)}function Bt($n,Kn){if($n.diffuse.value.copy(Kn.color),$n.opacity.value=Kn.opacity,Kn.map)$n.map.value=Kn.map,se(Kn.map,$n.mapTransform)}function en($n,Kn){$n.dashSize.value=Kn.dashSize,$n.totalSize.value=Kn.dashSize+Kn.gapSize,$n.scale.value=Kn.scale}function Qn($n,Kn,ur,hr){if($n.diffuse.value.copy(Kn.color),$n.opacity.value=Kn.opacity,$n.size.value=Kn.size*ur,$n.scale.value=hr*0.5,Kn.map)$n.map.value=Kn.map,se(Kn.map,$n.uvTransform);if(Kn.alphaMap)$n.alphaMap.value=Kn.alphaMap,se(Kn.alphaMap,$n.alphaMapTransform);if(Kn.alphaTest>0)$n.alphaTest.value=Kn.alphaTest}function ir($n,Kn){if($n.diffuse.value.copy(Kn.color),$n.opacity.value=Kn.opacity,$n.rotation.value=Kn.rotation,Kn.map)$n.map.value=Kn.map,se(Kn.map,$n.mapTransform);if(Kn.alphaMap)$n.alphaMap.value=Kn.alphaMap,se(Kn.alphaMap,$n.alphaMapTransform);if(Kn.alphaTest>0)$n.alphaTest.value=Kn.alphaTest}function tr($n,Kn){$n.specular.value.copy(Kn.specular),$n.shininess.value=Math.max(Kn.shininess,0.0001)}function fr($n,Kn){if(Kn.gradientMap)$n.gradientMap.value=Kn.gradientMap}function sr($n,Kn){if($n.metalness.value=Kn.metalness,Kn.metalnessMap)$n.metalnessMap.value=Kn.metalnessMap,se(Kn.metalnessMap,$n.metalnessMapTransform);if($n.roughness.value=Kn.roughness,Kn.roughnessMap)$n.roughnessMap.value=Kn.roughnessMap,se(Kn.roughnessMap,$n.roughnessMapTransform);if(Kn.envMap)$n.envMapIntensity.value=Kn.envMapIntensity}function nr($n,Kn,ur){if($n.ior.value=Kn.ior,Kn.diffuseRoughness>0){if($n.diffuseRoughness.value=Kn.diffuseRoughness,Kn.diffuseRoughnessMap)$n.diffuseRoughnessMap.value=Kn.diffuseRoughnessMap,se(Kn.diffuseRoughnessMap,$n.diffuseRoughnessMapTransform)}if(Kn.sheen>0){if($n.sheenColor.value.copy(Kn.sheenColor).multiplyScalar(Kn.sheen),$n.sheenRoughness.value=Kn.sheenRoughness,Kn.sheenColorMap)$n.sheenColorMap.value=Kn.sheenColorMap,se(Kn.sheenColorMap,$n.sheenColorMapTransform);if(Kn.sheenRoughnessMap)$n.sheenRoughnessMap.value=Kn.sheenRoughnessMap,se(Kn.sheenRoughnessMap,$n.sheenRoughnessMapTransform)}if(Kn.clearcoat>0){if($n.clearcoat.value=Kn.clearcoat,$n.clearcoatRoughness.value=Kn.clearcoatRoughness,Kn.clearcoatMap)$n.clearcoatMap.value=Kn.clearcoatMap,se(Kn.clearcoatMap,$n.clearcoatMapTransform);if(Kn.clearcoatRoughnessMap)$n.clearcoatRoughnessMap.value=Kn.clearcoatRoughnessMap,se(Kn.clearcoatRoughnessMap,$n.clearcoatRoughnessMapTransform);if(Kn.clearcoatNormalMap){if($n.clearcoatNormalMap.value=Kn.clearcoatNormalMap,se(Kn.clearcoatNormalMap,$n.clearcoatNormalMapTransform),$n.clearcoatNormalScale.value.copy(Kn.clearcoatNormalScale),Kn.side===m)$n.clearcoatNormalScale.value.negate()}}if(Kn.dispersion>0)$n.dispersion.value=Kn.dispersion;if(Kn.retroreflectivity>0)$n.retroreflectivity.value=Kn.retroreflectivity;if(Kn.iridescence>0){if($n.iridescence.value=Kn.iridescence,$n.iridescenceIOR.value=Kn.iridescenceIOR,$n.iridescenceThicknessMinimum.value=Kn.iridescenceThicknessMinimum,$n.iridescenceThicknessMaximum.value=Kn.iridescenceThicknessMaximum,Kn.iridescenceMap)$n.iridescenceMap.value=Kn.iridescenceMap,se(Kn.iridescenceMap,$n.iridescenceMapTransform);if(Kn.iridescenceThicknessMap)$n.iridescenceThicknessMap.value=Kn.iridescenceThicknessMap,se(Kn.iridescenceThicknessMap,$n.iridescenceThicknessMapTransform)}if(Kn.transmission>0){if($n.transmission.value=Kn.transmission,$n.transmissionSamplerMap.value=ur.texture,$n.transmissionSamplerSize.value.set(ur.width,ur.height),Kn.transmissionMap)$n.transmissionMap.value=Kn.transmissionMap,se(Kn.transmissionMap,$n.transmissionMapTransform);if($n.thickness.value=Kn.thickness,Kn.thicknessMap)$n.thicknessMap.value=Kn.thicknessMap,se(Kn.thicknessMap,$n.thicknessMapTransform);$n.attenuationDistance.value=Kn.attenuationDistance,$n.attenuationColor.value.copy(Kn.attenuationColor)}if(Kn.anisotropy>0){if($n.anisotropyVector.value.set(Kn.anisotropy*Math.cos(Kn.anisotropyRotation),Kn.anisotropy*Math.sin(Kn.anisotropyRotation)),Kn.anisotropyMap)$n.anisotropyMap.value=Kn.anisotropyMap,se(Kn.anisotropyMap,$n.anisotropyMapTransform)}if($n.specularIntensity.value=Kn.specularIntensity,$n.specularColor.value.copy(Kn.specularColor),Kn.specularColorMap)$n.specularColorMap.value=Kn.specularColorMap,se(Kn.specularColorMap,$n.specularColorMapTransform);if(Kn.specularIntensityMap)$n.specularIntensityMap.value=Kn.specularIntensityMap,se(Kn.specularIntensityMap,$n.specularIntensityMapTransform)}function er($n,Kn){if(Kn.matcap)$n.matcap.value=Kn.matcap}function dr($n,Kn){let ur=Te.get(Kn).light;$n.referencePosition.value.setFromMatrixPosition(ur.matrixWorld),$n.nearDistance.value=ur.shadow.camera.near,$n.farDistance.value=ur.shadow.camera.far}return{refreshFogUniforms:We,refreshMaterialUniforms:Rt}}function Qx(k,Te,se,We){let Rt={},Oe={};function Bt(ur,hr){let pr=hr.program;We.uniformBlockBinding(ur,pr,Rt[ur.id])}function en(ur,hr){let pr=Rt[ur.id];if(pr===void 0)er(ur),pr=Qn(ur),Rt[ur.id]=pr,ur.addEventListener("dispose",$n);let xr=hr.program;We.updateUBOMapping(ur,xr);let _r=Te.render.frame;if(Oe[ur.id]!==_r)ir(ur),Oe[ur.id]=_r}function Qn(ur){let hr=k.createBuffer(),{__size:pr,usage:xr}=ur;return k.bindBuffer(k.UNIFORM_BUFFER,hr),k.bufferData(k.UNIFORM_BUFFER,pr,xr),k.bindBuffer(k.UNIFORM_BUFFER,null),hr}function ir(ur){let hr=Rt[ur.id],{uniforms:pr,__cache:xr}=ur;k.bindBuffer(k.UNIFORM_BUFFER,hr);for(let _r=0,Vn=pr.length;_r<Vn;_r++){let mr=pr[_r];if(Array.isArray(mr))for(let Mr=0,Ur=mr.length;Mr<Ur;Mr++)tr(mr[Mr],_r,Mr,xr);else tr(mr,_r,0,xr)}k.bindBuffer(k.UNIFORM_BUFFER,null)}function tr(ur,hr,pr,xr){if(sr(ur,hr,pr,xr)===!0){let{__offset:_r,value:Vn}=ur;if(Array.isArray(Vn)){let mr=0;for(let Mr=0;Mr<Vn.length;Mr++){let Ur=Vn[Mr],Ar=dr(Ur,!0);fr(Ur,ur.__data,mr),mr+=Ar.storage/Float32Array.BYTES_PER_ELEMENT}}else fr(Vn,ur.__data,0);k.bufferSubData(k.UNIFORM_BUFFER,_r,ur.__data)}}function fr(ur,hr,pr){if(typeof ur==="number"||typeof ur==="boolean")hr[pr]=ur;else if(ur.isMatrix3)hr[pr]=ur.elements[0],hr[pr+1]=ur.elements[1],hr[pr+2]=ur.elements[2],hr[pr+3]=0,hr[pr+4]=ur.elements[3],hr[pr+5]=ur.elements[4],hr[pr+6]=ur.elements[5],hr[pr+7]=0,hr[pr+8]=ur.elements[6],hr[pr+9]=ur.elements[7],hr[pr+10]=ur.elements[8],hr[pr+11]=0;else if(ArrayBuffer.isView(ur))hr.set(ur.subarray(0,hr.length-pr),pr);else ur.toArray(hr,pr)}function sr(ur,hr,pr,xr){let _r=ur.value,Vn=hr+"_"+pr;if(Array.isArray(_r)){if(xr[Vn]===void 0)xr[Vn]=[];let mr=xr[Vn],Mr=!1;for(let Ur=0;Ur<_r.length;Ur++)if(nr(_r[Ur],mr,Ur)===!0)Mr=!0;return Mr}return nr(_r,xr,Vn)}function nr(ur,hr,pr){if(hr[pr]===void 0){if(typeof ur==="number"||typeof ur==="boolean")hr[pr]=ur;else if(ArrayBuffer.isView(ur))hr[pr]=ur.slice();else hr[pr]=ur.clone();return!0}else{let xr=hr[pr];if(typeof ur==="number"||typeof ur==="boolean"){if(xr!==ur)return hr[pr]=ur,!0}else if(ArrayBuffer.isView(ur))return!0;else if(xr.equals(ur)===!1)return xr.copy(ur),!0}return!1}function er(ur){let hr=ur.uniforms,pr=0,xr=16;for(let Vn=0,mr=hr.length;Vn<mr;Vn++){let Mr=Array.isArray(hr[Vn])?hr[Vn]:[hr[Vn]];for(let Ur=0,Ar=Mr.length;Ur<Ar;Ur++){let Lr=Mr[Ur],Cr=Array.isArray(Lr.value)?Lr.value:[Lr.value],yr=Array.isArray(hr[Vn])||Array.isArray(Lr.value),Or=pr;for(let wr=0,Yr=Cr.length;wr<Yr;wr++){let Hr=Cr[wr],Wr=dr(Hr,yr),_a=pr%xr,ca=_a%Wr.boundary,Gr=_a+ca;if(pr+=ca,Gr!==0&&xr-Gr<Wr.storage)pr+=xr-Gr;if(wr===0)Or=pr;pr+=Wr.storage}let Vr=Lr.type==="int"?Int32Array:Lr.type==="uint"?Uint32Array:Float32Array;Lr.__data=new Vr((pr-Or)/Float32Array.BYTES_PER_ELEMENT),Lr.__offset=Or}}let _r=pr%xr;if(_r>0)pr+=xr-_r;return ur.__size=pr,ur.__cache={},this}function dr(ur,hr){let pr={boundary:0,storage:0};if(typeof ur==="number"||typeof ur==="boolean")pr.boundary=4,pr.storage=4;else if(ur.isVector2)pr.boundary=8,pr.storage=8;else if(ur.isVector3||ur.isColor)pr.boundary=16,pr.storage=12;else if(ur.isVector4)pr.boundary=16,pr.storage=16;else if(ur.isMatrix3)pr.boundary=16,pr.storage=48;else if(ur.isMatrix4)pr.boundary=16,pr.storage=64;else if(ur.isTexture)s("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(ur))pr.boundary=16,pr.storage=ur.byteLength;else s("WebGLRenderer: Unsupported uniform value type.",ur);if(hr===!0)pr.boundary=16,pr.storage=Math.ceil(pr.storage/16)*16;return pr}function $n(ur){let hr=ur.target;hr.removeEventListener("dispose",$n),k.deleteBuffer(Rt[hr.id]),delete Rt[hr.id],delete Oe[hr.id]}function Kn(){for(let ur in Rt)k.deleteBuffer(Rt[ur]);Rt={},Oe={}}return{bind:Bt,update:en,dispose:Kn}}var Jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function eg(){if(oi===null)oi=new de(Jx,16,16,P,v),oi.name="DFG_LUT",oi.minFilter=y,oi.magFilter=y,oi.wrapS=oe,oi.wrapT=oe,oi.generateMipmaps=!1,oi.needsUpdate=!0;return oi}class Gl{constructor(k={}){let{canvas:Te=as(),context:se=null,depth:We=!0,stencil:Rt=!1,alpha:Oe=!1,antialias:Bt=!1,premultipliedAlpha:en=!0,preserveDrawingBuffer:Qn=!1,powerPreference:ir="default",failIfMajorPerformanceCaveat:tr=!1,reversedDepthBuffer:fr=!1,outputBufferType:sr=S}=k;this.isWebGLRenderer=!0;let nr;if(se!==null){if(typeof WebGLRenderingContext<"u"&&se instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");nr=se.getContextAttributes().alpha}else nr=Oe;let er=sr,dr=new Set([Qe,ye,_e]),$n=new Set([S,x,K,F,Ht,Wt]),Kn=new Uint32Array(4),ur=new Int32Array(4),hr={textures:[],min:[],max:[],resolution:[],intensity:[]},pr=null,xr=null,_r=[],Vn=[],mr=null;this.domElement=Te,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=N,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Mr=this,Ur=!1,Ar=null,Lr=null,Cr=null,yr=null;this._outputColorSpace=Et;let Or=0,Vr=0,wr=null,Yr=-1,Hr=null,Wr=new u,_a=new u,ca=null,Gr=new r(0),qr=0,{width:ua,height:Sa}=Te,Ma=1,ha=null,ja=null,Ia=new u(0,0,ua,Sa),ya=new u(0,0,ua,Sa),Ya=!1,Ba=new Ge,ro=new nn,io=!1,Eo=!1,Ko=new o,ao=new e,Mo=new u,Fo={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Po=!1;function Yo(){return wr===null?Ma:1}let vr=se;function Zo(ar,Sr){return Te.getContext(ar,Sr)}let Va,go,ea,Xa,va,Ta,To,cr,rr,Tr,zr,Br,Kr,jr,Dr,Ir,$r,xa,gr,Nr,kr,Xr,na;try{let ar={alpha:!0,depth:We,stencil:Rt,antialias:Bt,premultipliedAlpha:en,preserveDrawingBuffer:Qn,powerPreference:ir,failIfMajorPerformanceCaveat:tr};if("setAttribute"in Te)Te.setAttribute("data-engine",`three.js r${Gt}`);if(Te.addEventListener("webglcontextlost",Zr,!1),Te.addEventListener("webglcontextrestored",Aa,!1),Te.addEventListener("webglcontextcreationerror",pa,!1),vr===null){if(vr=Zo("webgl2",ar),vr===null)if(Zo("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}oa()}catch(ar){throw Te.removeEventListener("webglcontextlost",Zr,!1),Te.removeEventListener("webglcontextrestored",Aa,!1),Te.removeEventListener("webglcontextcreationerror",pa,!1),t("WebGLRenderer: "+ar.message),ar}function oa(){if(Va=new dh(vr),Va.init(),kr=new Kx(vr,Va),go=new eh(vr,Va,k,kr),ea=new Xx(vr,Va),go.reversedDepthBuffer&&fr)ea.buffers.depth.setReversed(!0);Lr=vr.createFramebuffer(),Cr=vr.createFramebuffer(),yr=vr.createFramebuffer(),Xa=new mh(vr),va=new yx,Ta=new qx(vr,Va,ea,va,go,kr,Xa),To=new uh(Mr),cr=new pc(vr),Xr=new Qm(vr,cr),rr=new ch(vr,cr,Xa,Xr),Tr=new xh(vr,rr,cr,Xr,Xa),xa=new hh(vr,go,Ta),Dr=new th(va),zr=new Lx(Mr,To,Va,go,Xr,Dr),Br=new jx(Mr,va),Kr=new Ux,jr=new Hx(Va),$r=new jm(Mr,To,ea,Tr,nr,en),Ir=new Wx(Mr,Tr,go),na=new Qx(vr,Xa,go,ea),gr=new Jm(vr,Va,Xa),Nr=new ph(vr,Va,Xa),Xa.programs=zr.programs,Mr.capabilities=go,Mr.extensions=Va,Mr.properties=va,Mr.renderLists=Kr,Mr.shadowMap=Ir,Mr.state=ea,Mr.info=Xa}if(er!==S)mr=new _h(er,Te.width,Te.height,Bt,We,Rt);let sa=new Bu(Mr,vr);this.xr=sa,this.getContext=function(){return vr},this.getContextAttributes=function(){return vr.getContextAttributes()},this.forceContextLoss=function(){let ar=Va.get("WEBGL_lose_context");if(ar)ar.loseContext()},this.forceContextRestore=function(){let ar=Va.get("WEBGL_lose_context");if(ar)ar.restoreContext()},this.getPixelRatio=function(){return Ma},this.setPixelRatio=function(ar){if(ar===void 0||ar===Ma)return;Ma=ar,this.setSize(ua,Sa,!1)},this.getSize=function(ar){return ar.set(ua,Sa)},this.setSize=function(ar,Sr,Pr=!0){if(sa.isPresenting){s("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ua=ar,Sa=Sr,Te.width=Math.floor(ar*Ma),Te.height=Math.floor(Sr*Ma),Pr===!0)Te.style.width=ar+"px",Te.style.height=Sr+"px";if(mr!==null)mr.setSize(Te.width,Te.height);this.setViewport(0,0,ar,Sr)},this.getDrawingBufferSize=function(ar){return ar.set(ua*Ma,Sa*Ma).floor()},this.setDrawingBufferSize=function(ar,Sr,Pr){if(ua=ar,Sa=Sr,Ma=Pr,Te.width=Math.floor(ar*Pr),Te.height=Math.floor(Sr*Pr),mr!==null)mr.setSize(Te.width,Te.height);this.setViewport(0,0,ar,Sr)},this.setEffects=function(ar){if(er===S){t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(ar){for(let Sr=0;Sr<ar.length;Sr++)if(ar[Sr].isOutputPass===!0){s("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}mr.setEffects(ar||[])},this.getCurrentViewport=function(ar){return ar.copy(Wr)},this.getViewport=function(ar){return ar.copy(Ia)},this.setViewport=function(ar,Sr,Pr,br){if(ar.isVector4)Ia.set(ar.x,ar.y,ar.z,ar.w);else Ia.set(ar,Sr,Pr,br);ea.viewport(Wr.copy(Ia).multiplyScalar(Yo()).round())},this.getScissor=function(ar){return ar.copy(ya)},this.setScissor=function(ar,Sr,Pr,br){if(ar.isVector4)ya.set(ar.x,ar.y,ar.z,ar.w);else ya.set(ar,Sr,Pr,br);ea.scissor(_a.copy(ya).multiplyScalar(Yo()).round())},this.getScissorTest=function(){return Ya},this.setScissorTest=function(ar){ea.setScissorTest(Ya=ar)},this.setOpaqueSort=function(ar){ha=ar},this.setTransparentSort=function(ar){ja=ar},this.getClearColor=function(ar){return ar.copy($r.getClearColor())},this.setClearColor=function(){$r.setClearColor(...arguments)},this.getClearAlpha=function(){return $r.getClearAlpha()},this.setClearAlpha=function(){$r.setClearAlpha(...arguments)},this.clear=function(ar=!0,Sr=!0,Pr=!0){let br=0;if(ar){let Rr=!1;if(wr!==null){let Qr=wr.texture.format;Rr=dr.has(Qr)}if(Rr){let Qr=wr.texture.type,la=$n.has(Qr),Jr=$r.getClearColor(),ia=$r.getClearAlpha(),{r:ga,g:Ea,b:Da}=Jr;if(la)Kn[0]=ga,Kn[1]=Ea,Kn[2]=Da,Kn[3]=ia,vr.clearBufferuiv(vr.COLOR,0,Kn);else ur[0]=ga,ur[1]=Ea,ur[2]=Da,ur[3]=ia,vr.clearBufferiv(vr.COLOR,0,ur)}else br|=vr.COLOR_BUFFER_BIT}if(Sr)br|=vr.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Pr)br|=vr.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(br!==0)vr.clear(br)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(ar){ar.setRenderer(this),Ar=ar},this.dispose=function(){if(Te.removeEventListener("webglcontextlost",Zr,!1),Te.removeEventListener("webglcontextrestored",Aa,!1),Te.removeEventListener("webglcontextcreationerror",pa,!1),mr!==null)mr.dispose();$r.dispose(),Kr.dispose(),jr.dispose(),Ta.dispose(),va.dispose(),To.dispose(),Tr.dispose(),rr.dispose(),Xr.dispose(),na.dispose(),zr.dispose(),sa.dispose(),sa.removeEventListener("sessionstart",zf),sa.removeEventListener("sessionend",Vf),Ii.stop()};function Zr(ar){ar.preventDefault(),Nt("WebGLRenderer: Context Lost."),Ur=!0}function Aa(){Nt("WebGLRenderer: Context Restored."),Ur=!1;let ar=Xa.autoReset,Sr=Ir.enabled,Pr=Ir.autoUpdate,br=Ir.needsUpdate,Rr=Ir.type;oa(),Xa.autoReset=ar,Ir.enabled=Sr,Ir.autoUpdate=Pr,Ir.needsUpdate=br,Ir.type=Rr}function pa(ar){t("WebGLRenderer: A WebGL context could not be created. Reason: ",ar.statusMessage)}function ra(ar){let Sr=ar.target;Sr.removeEventListener("dispose",ra),wa(Sr)}function wa(ar){so(ar),va.remove(ar)}function so(ar){let Sr=va.get(ar).programs;if(Sr!==void 0){if(Sr.forEach(function(Pr){zr.releaseProgram(Pr)}),ar.isShaderMaterial||ar.isNodeMaterial)zr.releaseShaderCache(ar)}}this.renderBufferDirect=function(ar,Sr,Pr,br,Rr,Qr){if(Sr===null)Sr=Fo;let la=Rr.isMesh&&Rr.matrixWorld.determinantAffine()<0,Jr=nc(ar,Sr,Pr,br,Rr);ea.setMaterial(br,la);let ia=Pr.index,ga=1;if(br.wireframe===!0){if(ia=rr.getWireframeAttribute(Pr),ia===void 0)return;ga=2}let Ea=Pr.drawRange,Da=Pr.attributes.position,da=Ea.start*ga,Pa=(Ea.start+Ea.count)*ga;if(Qr!==null)da=Math.max(da,Qr.start*ga),Pa=Math.min(Pa,(Qr.start+Qr.count)*ga);if(ia!==null)da=Math.max(da,0),Pa=Math.min(Pa,ia.count);else if(Da!==void 0&&Da!==null)da=Math.max(da,0),Pa=Math.min(Pa,Da.count);let Ja=Pa-da;if(Ja<0||Ja===1/0)return;Xr.setup(Rr,br,Jr,Pr,ia);let qa,Wa=gr;if(ia!==null)qa=cr.get(ia),Wa=Nr,Wa.setIndex(qa);if(Rr.isMesh)if(br.wireframe===!0)ea.setLineWidth(br.wireframeLinewidth*Yo()),Wa.setMode(vr.LINES);else Wa.setMode(vr.TRIANGLES);else if(Rr.isLine){let bo=br.linewidth;if(bo===void 0)bo=1;if(ea.setLineWidth(bo*Yo()),Rr.isLineSegments)Wa.setMode(vr.LINES);else if(Rr.isLineLoop)Wa.setMode(vr.LINE_LOOP);else Wa.setMode(vr.LINE_STRIP)}else if(Rr.isPoints)Wa.setMode(vr.POINTS);else if(Rr.isSprite)Wa.setMode(vr.TRIANGLES);if(Rr.isBatchedMesh)if(!Va.get("WEBGL_multi_draw")){let{_multiDrawStarts:bo,_multiDrawCounts:fa,_multiDrawCount:Lo}=Rr,Ha=ia?cr.get(ia).bytesPerElement:1,Fi=va.get(br).currentProgram.getUniforms();for(let Ao=0;Ao<Lo;Ao++)Fi.setValue(vr,"_gl_DrawID",Ao),Wa.render(bo[Ao]/Ha,fa[Ao])}else Wa.renderMultiDraw(Rr._multiDrawStarts,Rr._multiDrawCounts,Rr._multiDrawCount);else if(Rr.isInstancedMesh)Wa.renderInstances(da,Ja,Rr.count);else if(Pr.isInstancedBufferGeometry){let bo=Pr._maxInstanceCount!==void 0?Pr._maxInstanceCount:1/0,fa=Math.min(Pr.instanceCount,bo);Wa.renderInstances(da,Ja,fa)}else Wa.render(da,Ja)};function Go(ar,Sr,Pr,br){if(Ar!==null&&ar.isNodeMaterial)Ar.setObject(br,ar);if(io===!0)Dr.setState(ar,Pr,!1);if(ar.transparent===!0&&ar.side===p&&ar.forceSinglePass===!1)ar.side=m,ar.needsUpdate=!0,As(ar,Sr,br),ar.side=J,ar.needsUpdate=!0,As(ar,Sr,br),ar.side=p;else As(ar,Sr,br)}this.compile=function(ar,Sr,Pr=null){if(Pr===null)Pr=ar;if(Ar!==null)Ar.renderStart(ar,Sr,Pr);if(xr=jr.get(Pr),xr.init(Sr),Vn.push(xr),Pr.traverseVisible(function(Rr){if(Rr.isLight&&Rr.layers.test(Sr.layers)){if(xr.pushLight(Rr),Rr.castShadow)xr.pushShadow(Rr)}}),ar!==Pr)ar.traverseVisible(function(Rr){if(Rr.isLight&&Rr.layers.test(Sr.layers)){if(xr.pushLight(Rr),Rr.castShadow)xr.pushShadow(Rr)}});if(xr.setupLights(),Ar!==null)Ar.updateLights(xr.state.lightsArray);if(Eo=this.localClippingEnabled,io=Dr.init(this.clippingPlanes,Eo),io===!0)Dr.setGlobalState(this.clippingPlanes,Sr);if(Ar!==null)Ir.render(xr.state.shadowsArray,Pr,Sr);let br=new Set;if(ar.traverse(function(Rr){if(!(Rr.isMesh||Rr.isPoints||Rr.isLine||Rr.isSprite))return;let Qr=Rr.material;if(Qr)if(Array.isArray(Qr))for(let la=0;la<Qr.length;la++){let Jr=Qr[la];Go(Jr,Pr,Sr,Rr),br.add(Jr)}else Go(Qr,Pr,Sr,Rr),br.add(Qr)}),xr=Vn.pop(),Ar!==null)Ar.renderEnd();return br},this.compileAsync=function(ar,Sr,Pr=null){let br=this.compile(ar,Sr,Pr);return new Promise((Rr)=>{function Qr(){if(br.forEach(function(la){let ia=va.get(la).currentProgram;if(ia===void 0||ia.isReady())br.delete(la)}),br.size===0){Rr(ar);return}setTimeout(Qr,10)}if(Va.get("KHR_parallel_shader_compile")!==null)Qr();else setTimeout(Qr,10)})};let Nl=null;function ec(ar){if(Nl)Nl(ar)}function zf(){Ii.stop()}function Vf(){Ii.start()}let Ii=new Eu;if(Ii.setAnimationLoop(ec),typeof self<"u")Ii.setContext(self);this.setAnimationLoop=function(ar){Nl=ar,sa.setAnimationLoop(ar),ar===null?Ii.stop():Ii.start()},sa.addEventListener("sessionstart",zf),sa.addEventListener("sessionend",Vf),this.render=function(ar,Sr){if(Sr!==void 0&&Sr.isCamera!==!0){t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Ur===!0)return;if(Ar!==null)Ar.renderStart(ar,Sr);let Pr=sa.enabled===!0&&sa.isPresenting===!0,br=mr!==null&&(wr===null||Pr)&&mr.begin(Mr,wr);if(ar.matrixWorldAutoUpdate===!0)ar.updateMatrixWorld();if(Sr.parent===null&&Sr.matrixWorldAutoUpdate===!0)Sr.updateMatrixWorld();if(sa.enabled===!0&&sa.isPresenting===!0&&(mr===null||mr.isCompositing()===!1)){if(sa.cameraAutoUpdate===!0)sa.updateCamera(Sr);Sr=sa.getCamera()}if(ar.isScene===!0)ar.onBeforeRender(Mr,ar,Sr,wr);if(xr=jr.get(ar,Vn.length),xr.init(Sr),xr.state.textureUnits=Ta.getTextureUnits(),Vn.push(xr),Ko.multiplyMatrices(Sr.projectionMatrix,Sr.matrixWorldInverse),Sr.isArrayCamera)ro.setFromArrayCamera(Sr);else Ba.setFromProjectionMatrix(Ko,Be,Sr.reversedDepth);if(Eo=this.localClippingEnabled,io=Dr.init(this.clippingPlanes,Eo),pr=Kr.get(ar,_r.length),pr.init(),_r.push(pr),this.info.render.frame++,sa.enabled===!0&&sa.isPresenting===!0){let la=Mr.xr.getDepthSensingMesh();if(la!==null)Il(la,Sr,-1/0,Mr.sortObjects)}if(Il(ar,Sr,0,Mr.sortObjects),pr.finish(),Ar!==null)Ar.updateLights(xr.state.lightsArray);if(Mr.sortObjects===!0)pr.sort(ha,ja);if(Po=sa.enabled===!1||sa.isPresenting===!1||sa.hasDepthSensing()===!1,Po)$r.addToRenderList(pr,ar);if(this.info.autoReset===!0)this.info.reset();if(io===!0)Dr.beginShadows();let Rr=xr.state.shadowsArray;if(Ir.render(Rr,ar,Sr),io===!0)Dr.endShadows();if((br&&mr.hasRenderPass())===!1){let la=pr.opaque,Jr=pr.transmissive;if(xr.setupLights(),Sr.isArrayCamera){let ia=Sr.cameras;if(Jr.length>0)for(let ga=0,Ea=ia.length;ga<Ea;ga++){let Da=ia[ga];Xf(la,Jr,ar,Da)}if(Po)$r.render(ar);for(let ga=0,Ea=ia.length;ga<Ea;ga++){let Da=ia[ga];Wf(pr,ar,Da,Da.viewport)}}else{if(Jr.length>0)Xf(la,Jr,ar,Sr);if(Po)$r.render(ar);Wf(pr,ar,Sr)}}if(wr!==null&&Vr===0)Ta.updateMultisampleRenderTarget(wr),Ta.updateRenderTargetMipmap(wr);if(br)mr.end(Mr);if(ar.isScene===!0)ar.onAfterRender(Mr,ar,Sr);if(Xr.resetDefaultState(),Yr=-1,Hr=null,Vn.pop(),Vn.length>0){if(xr=Vn[Vn.length-1],Ta.setTextureUnits(xr.state.textureUnits),io===!0)Dr.setGlobalState(Mr.clippingPlanes,xr.state.camera)}else xr=null;if(_r.pop(),_r.length>0)pr=_r[_r.length-1];else pr=null;if(Ar!==null)Ar.renderEnd()};function Il(ar,Sr,Pr,br){if(ar.visible===!1)return;if(ar.layers.test(Sr.layers)){if(ar.isGroup)Pr=ar.renderOrder;else if(ar.isLOD){if(ar.autoUpdate===!0)ar.update(Sr)}else if(ar.isLight){if(xr.pushLight(ar),ar.castShadow)xr.pushShadow(ar)}else if(ar.isSprite){let la=Sr.isArrayCamera?ro:Ba;if(!ar.frustumCulled||ar.intersectsFrustum(la)){if(br)Mo.setFromMatrixPosition(ar.matrixWorld).applyMatrix4(Ko);let Jr=Tr.update(ar),ia=ar.material;if(ia.visible)pr.push(ar,Jr,ia,Pr,Mo.z,null,Sr)}}else if(ar.isMesh||ar.isLine||ar.isPoints){let la=Sr.isArrayCamera?ro:Ba;if(!ar.frustumCulled||ar.intersectsFrustum(la)){let Jr=Tr.update(ar),ia=ar.material;if(br){if(ar.boundingSphere!==void 0){if(ar.boundingSphere===null)ar.computeBoundingSphere();Mo.copy(ar.boundingSphere.center)}else{if(Jr.boundingSphere===null)Jr.computeBoundingSphere();Mo.copy(Jr.boundingSphere.center)}Mo.applyMatrix4(ar.matrixWorld).applyMatrix4(Ko)}if(Array.isArray(ia)){let ga=Jr.groups;for(let Ea=0,Da=ga.length;Ea<Da;Ea++){let da=ga[Ea],Pa=ia[da.materialIndex];if(Pa&&Pa.visible)pr.push(ar,Jr,Pa,Pr,Mo.z,da,Sr)}}else if(ia.visible)pr.push(ar,Jr,ia,Pr,Mo.z,null,Sr)}}}let Qr=ar.children;for(let la=0,Jr=Qr.length;la<Jr;la++)Il(Qr[la],Sr,Pr,br)}function Wf(ar,Sr,Pr,br){let{opaque:Rr,transmissive:Qr,transparent:la}=ar;if(xr.setupLightsView(Pr),io===!0)Dr.setGlobalState(Mr.clippingPlanes,Pr);if(br)ea.viewport(Wr.copy(br));if(Rr.length>0)al(Rr,Sr,Pr);if(Qr.length>0)al(Qr,Sr,Pr);if(la.length>0)al(la,Sr,Pr);ea.buffers.depth.setTest(!0),ea.buffers.depth.setMask(!0),ea.buffers.color.setMask(!0),ea.setPolygonOffset(!1)}function Xf(ar,Sr,Pr,br){if((Pr.isScene===!0?Pr.overrideMaterial:null)!==null)return;if(xr.state.transmissionRenderTarget[br.id]===void 0){let da=Va.has("EXT_color_buffer_half_float")||Va.has("EXT_color_buffer_float");xr.state.transmissionRenderTarget[br.id]=new ce(1,1,{generateMipmaps:!0,type:da?v:S,minFilter:z,samples:Math.max(4,go.samples),stencilBuffer:Rt,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.workingColorSpace})}let Qr=xr.state.transmissionRenderTarget[br.id],la=br.viewport||Wr;Qr.setSize(la.z*Mr.transmissionResolutionScale,la.w*Mr.transmissionResolutionScale);let Jr=Mr.getRenderTarget(),ia=Mr.getActiveCubeFace(),ga=Mr.getActiveMipmapLevel();if(Mr.setRenderTarget(Qr),Mr.getClearColor(Gr),qr=Mr.getClearAlpha(),qr<1)Mr.setClearColor(16777215,0.5);if(Mr.clear(),Po)$r.render(Pr);let Ea=Mr.toneMapping;Mr.toneMapping=N;let Da=br.viewport;if(br.viewport!==void 0)br.viewport=void 0;if(xr.setupLightsView(br),io===!0)Dr.setGlobalState(Mr.clippingPlanes,br);if(al(ar,Pr,br),Ta.updateMultisampleRenderTarget(Qr),Ta.updateRenderTargetMipmap(Qr),Va.has("WEBGL_multisampled_render_to_texture")===!1){let da=!1;for(let Pa=0,Ja=Sr.length;Pa<Ja;Pa++){let qa=Sr[Pa],{object:Wa,geometry:bo,material:fa,group:Lo}=qa;if(fa.side===p&&Wa.layers.test(br.layers)){let Ha=fa.side;fa.side=m,fa.needsUpdate=!0,qf(Wa,Pr,br,bo,fa,Lo),fa.side=Ha,fa.needsUpdate=!0,da=!0}}if(da===!0)Ta.updateMultisampleRenderTarget(Qr),Ta.updateRenderTargetMipmap(Qr)}if(Mr.setRenderTarget(Jr,ia,ga),Mr.setClearColor(Gr,qr),Da!==void 0)br.viewport=Da;Mr.toneMapping=Ea}function al(ar,Sr,Pr){let br=Sr.isScene===!0?Sr.overrideMaterial:null;for(let Rr=0,Qr=ar.length;Rr<Qr;Rr++){let la=ar[Rr],{object:Jr,geometry:ia,group:ga}=la,Ea=la.material;if(Ea.allowOverride===!0&&br!==null)Ea=br;if(Jr.layers.test(Pr.layers))qf(Jr,Sr,Pr,ia,Ea,ga)}}function qf(ar,Sr,Pr,br,Rr,Qr){if(Ar!==null&&Rr.isNodeMaterial)Ar.setObject(ar,Rr);if(ar.onBeforeRender(Mr,Sr,Pr,br,Rr,Qr),ar.modelViewMatrix.multiplyMatrices(Pr.matrixWorldInverse,ar.matrixWorld),ar.normalMatrix.getNormalMatrix(ar.modelViewMatrix),Rr.onBeforeRender(Mr,Sr,Pr,br,ar,Qr),Rr.transparent===!0&&Rr.side===p&&Rr.forceSinglePass===!1)Rr.side=m,Rr.needsUpdate=!0,Mr.renderBufferDirect(Pr,Sr,br,Rr,ar,Qr),Rr.side=J,Rr.needsUpdate=!0,Mr.renderBufferDirect(Pr,Sr,br,Rr,ar,Qr),Rr.side=p;else Mr.renderBufferDirect(Pr,Sr,br,Rr,ar,Qr);ar.onAfterRender(Mr,Sr,Pr,br,Rr,Qr)}function Kf(ar){let Sr=0;for(let Pr of ar)if(Pr.texture!==null)Sr++;return Sr}function As(ar,Sr,Pr){if(Sr.isScene!==!0)Sr=Fo;let br=va.get(ar),Rr=xr.state.lights,Qr=xr.state.shadowsArray,la=Rr.state.version,Jr=zr.getParameters(ar,Rr.state,Qr,Sr,Pr,xr.state.lightProbeGridArray),ia=zr.getProgramCacheKey(Jr),ga=br.programs;br.environment=ar.isMeshStandardMaterial||ar.isMeshLambertMaterial||ar.isMeshPhongMaterial?Sr.environment:null,br.fog=Sr.fog;let Ea=ar.isMeshStandardMaterial||ar.isMeshLambertMaterial&&!ar.envMap||ar.isMeshPhongMaterial&&!ar.envMap;if(br.envMap=To.get(ar.envMap||br.environment,Ea),br.envMapRotation=br.environment!==null&&ar.envMap===null?Sr.environmentRotation:ar.envMapRotation,ga===void 0)ar.addEventListener("dispose",ra),ga=new Map,br.programs=ga,br.programVariants=new Map;let Da=ga.get(ia);if(Da!==void 0){if(br.currentProgram===Da&&br.lightsStateVersion===la)return Zf(ar,Jr),Da}else{if(Jr.uniforms=zr.getUniforms(ar),Ar!==null&&ar.isNodeMaterial)Ar.build(ar,Pr,Jr);ar.onBeforeCompile(Jr,Mr),Da=zr.acquireProgram(Jr,ia),ga.set(ia,Da),br.uniforms=Jr.uniforms}let da=br.uniforms;if(!ar.isShaderMaterial&&!ar.isRawShaderMaterial||ar.clipping===!0)da.clippingPlanes=Dr.uniform;if(Zf(ar,Jr),br.needsLights=ac(ar),br.lightsStateVersion=la,br.needsLights)da.ambientLightColor.value=Rr.state.ambient,da.sunLights.value=Rr.state.sun,da.sunLightShadows.value=Rr.state.sunShadow,da.directionalLights.value=Rr.state.directional,da.directionalLightShadows.value=Rr.state.directionalShadow,da.spotLights.value=Rr.state.spot,da.spotLightShadows.value=Rr.state.spotShadow,da.rectAreaLights.value=Rr.state.rectArea,da.ltc_1.value=Rr.state.rectAreaLTC1,da.ltc_2.value=Rr.state.rectAreaLTC2,da.pointLights.value=Rr.state.point,da.pointLightShadows.value=Rr.state.pointShadow,da.hemisphereLights.value=Rr.state.hemi,da.sunShadowMatrix.value=Rr.state.sunShadowMatrix,da.sunShadowCascade.value=Rr.state.sunShadowCascade,da.directionalShadowMatrix.value=Rr.state.directionalShadowMatrix,da.spotLightMatrix.value=Rr.state.spotLightMatrix,da.spotLightMap.value=Rr.state.spotLightMap,da.pointShadowMatrix.value=Rr.state.pointShadowMatrix;return br.numLightProbeGrids=Kf(xr.state.lightProbeGridArray),br.currentProgram=Da,br.uniformsList=null,Da}function tc(ar,Sr,Pr,br,Rr){let Qr=va.get(ar),la=Qr.currentProgram.id+","+br+","+Rr,Jr=Qr.programVariants.get(la);if(Jr===void 0)Jr=As(ar,Sr,Pr),Qr.programVariants.set(la,Jr);else Qr.currentProgram=Jr,Qr.uniformsList=null,Qr.outputColorSpace=br,Qr.toneMapping=Rr;return Jr}function Yf(ar){if(ar.uniformsList===null){let Sr=ar.currentProgram.getUniforms();ar.uniformsList=Ds.seqWithValue(Sr.seq,ar.uniforms)}return ar.uniformsList}function Zf(ar,Sr){let Pr=va.get(ar);Pr.outputColorSpace=Sr.outputColorSpace,Pr.batching=Sr.batching,Pr.batchingColor=Sr.batchingColor,Pr.instancing=Sr.instancing,Pr.instancingColor=Sr.instancingColor,Pr.instancingMorph=Sr.instancingMorph,Pr.skinning=Sr.skinning,Pr.morphTargets=Sr.morphTargets,Pr.morphNormals=Sr.morphNormals,Pr.morphColors=Sr.morphColors,Pr.morphTargetsCount=Sr.morphTargetsCount,Pr.numClippingPlanes=Sr.numClippingPlanes,Pr.numIntersection=Sr.numClipIntersection,Pr.vertexAlphas=Sr.vertexAlphas,Pr.vertexTangents=Sr.vertexTangents,Pr.toneMapping=Sr.toneMapping}function nc(ar,Sr,Pr,br,Rr){if(Sr.isScene!==!0)Sr=Fo;Ta.resetTextureUnits();let Qr=Sr.fog,la=br.isMeshStandardMaterial||br.isMeshLambertMaterial||br.isMeshPhongMaterial?Sr.environment:null,Jr=wr===null?Mr.outputColorSpace:wr.isXRRenderTarget===!0?wr.texture.colorSpace:a.workingColorSpace,ia=br.isMeshStandardMaterial||br.isMeshLambertMaterial&&!br.envMap||br.isMeshPhongMaterial&&!br.envMap,ga=To.get(br.envMap||la,ia),Ea=br.vertexColors===!0&&!!Pr.attributes.color&&Pr.attributes.color.itemSize===4,Da=!!Pr.attributes.tangent&&(!!br.normalMap||br.anisotropy>0),da=!!Pr.morphAttributes.position,Pa=!!Pr.morphAttributes.normal,Ja=!!Pr.morphAttributes.color,qa=N;if(br.toneMapped){if(wr===null||wr.isXRRenderTarget===!0)qa=Mr.toneMapping}let Wa=Pr.morphAttributes.position||Pr.morphAttributes.normal||Pr.morphAttributes.color,bo=Wa!==void 0?Wa.length:0,fa=va.get(br),Lo=xr.state.lights;if(io===!0){if(Eo===!0||ar!==Hr){let Za=ar===Hr&&br.id===Yr;Dr.setState(br,ar,Za)}}let Ha=!1,Fi=!1;if(br.version===fa.__version){if(fa.needsLights&&fa.lightsStateVersion!==Lo.state.version)Ha=!0;else if(Rr.isBatchedMesh&&fa.batching===!1)Ha=!0;else if(!Rr.isBatchedMesh&&fa.batching===!0)Ha=!0;else if(Rr.isBatchedMesh&&fa.batchingColor===!0&&Rr._colorsTexture===null)Ha=!0;else if(Rr.isBatchedMesh&&fa.batchingColor===!1&&Rr._colorsTexture!==null)Ha=!0;else if(Rr.isInstancedMesh&&fa.instancing===!1)Ha=!0;else if(!Rr.isInstancedMesh&&fa.instancing===!0)Ha=!0;else if(Rr.isSkinnedMesh&&fa.skinning===!1)Ha=!0;else if(!Rr.isSkinnedMesh&&fa.skinning===!0)Ha=!0;else if(Rr.isInstancedMesh&&fa.instancingColor===!0&&Rr.instanceColor===null)Ha=!0;else if(Rr.isInstancedMesh&&fa.instancingColor===!1&&Rr.instanceColor!==null)Ha=!0;else if(Rr.isInstancedMesh&&fa.instancingMorph===!0&&Rr.morphTexture===null)Ha=!0;else if(Rr.isInstancedMesh&&fa.instancingMorph===!1&&Rr.morphTexture!==null)Ha=!0;else if(fa.envMap!==ga)Ha=!0;else if(br.fog===!0&&fa.fog!==Qr)Ha=!0;else if(fa.numClippingPlanes!==void 0&&(fa.numClippingPlanes!==Dr.numPlanes||fa.numIntersection!==Dr.numIntersection))Ha=!0;else if(fa.vertexAlphas!==Ea)Ha=!0;else if(fa.vertexTangents!==Da)Ha=!0;else if(fa.morphTargets!==da)Ha=!0;else if(fa.morphNormals!==Pa)Ha=!0;else if(fa.morphColors!==Ja)Ha=!0;else if(fa.morphTargetsCount!==bo)Ha=!0;else if(fa.numLightProbeGrids!==Kf(xr.state.lightProbeGridArray))Ha=!0;else if(fa.outputColorSpace!==Jr||fa.toneMapping!==qa)Fi=!0}else Ha=!0,fa.__version=br.version;let Ao=fa.currentProgram;if(Ha===!0||Fi===!0){if(Ao=Fi===!0?tc(br,Sr,Rr,Jr,qa):As(br,Sr,Rr),Ar&&br.isNodeMaterial)Ar.onUpdateProgram(br,Ao,fa)}let ol=!1,Mi=!1,Oi=!1,Oa=Ao.getUniforms(),_o=fa.uniforms;if(ea.useProgram(Ao.program))ol=!0,Mi=!0,Oi=!0;if(br.id!==Yr)Yr=br.id,Mi=!0;if(ol||Hr!==ar){if(ea.buffers.depth.getReversed()&&ar.reversedDepth!==!0)ar._reversedDepth=!0,ar.updateProjectionMatrix();Oa.setValue(vr,"projectionMatrix",ar.projectionMatrix),Oa.setValue(vr,"viewMatrix",ar.matrixWorldInverse);let uo=Oa.map.cameraPosition;if(uo!==void 0)uo.setValue(vr,ao.setFromMatrixPosition(ar.matrixWorld));if(go.logarithmicDepthBuffer)Oa.setValue(vr,"logDepthBufFC",2/(Math.log(ar.far+1)/Math.LN2));if(br.isMeshPhongMaterial||br.isMeshToonMaterial||br.isMeshLambertMaterial||br.isMeshBasicMaterial||br.isMeshStandardMaterial||br.isShaderMaterial)Oa.setValue(vr,"isOrthographic",ar.isOrthographicCamera===!0);if(Hr!==ar)Hr=ar,Mi=!0,Oi=!0}if(fa.needsLights){if(Lo.state.sunShadowMap.length>0)Oa.setValue(vr,"sunShadowMap",Lo.state.sunShadowMap,Ta);if(Lo.state.directionalShadowMap.length>0)Oa.setValue(vr,"directionalShadowMap",Lo.state.directionalShadowMap,Ta);if(Lo.state.spotShadowMap.length>0)Oa.setValue(vr,"spotShadowMap",Lo.state.spotShadowMap,Ta);if(Lo.state.pointShadowMap.length>0)Oa.setValue(vr,"pointShadowMap",Lo.state.pointShadowMap,Ta)}if(Rr.isSkinnedMesh){Oa.setOptional(vr,Rr,"bindMatrix"),Oa.setOptional(vr,Rr,"bindMatrixInverse");let Za=Rr.skeleton;if(Za){if(Za.boneTexture===null)Za.computeBoneTexture();Oa.setValue(vr,"boneTexture",Za.boneTexture,Ta)}}if(Rr.isBatchedMesh){if(Oa.setOptional(vr,Rr,"batchingTexture"),Oa.setValue(vr,"batchingTexture",Rr._matricesTexture,Ta),Oa.setOptional(vr,Rr,"batchingIdTexture"),Oa.setValue(vr,"batchingIdTexture",Rr._indirectTexture,Ta),Oa.setOptional(vr,Rr,"batchingColorTexture"),Rr._colorsTexture!==null)Oa.setValue(vr,"batchingColorTexture",Rr._colorsTexture,Ta)}let $o=Pr.morphAttributes;if($o.position!==void 0||$o.normal!==void 0||$o.color!==void 0)xa.update(Rr,Pr,Ao);if(Mi||fa.receiveShadow!==Rr.receiveShadow)fa.receiveShadow=Rr.receiveShadow,Oa.setValue(vr,"receiveShadow",Rr.receiveShadow);if((br.isMeshStandardMaterial||br.isMeshLambertMaterial||br.isMeshPhongMaterial)&&br.envMap===null&&Sr.environment!==null)_o.envMapIntensity.value=Sr.environmentIntensity;if(_o.dfgLUT!==void 0)_o.dfgLUT.value=eg();if(Mi){if(Oa.setValue(vr,"toneMappingExposure",Mr.toneMappingExposure),fa.needsLights)rc(_o,Oi);if(Qr&&br.fog===!0)Br.refreshFogUniforms(_o,Qr);if(Br.refreshMaterialUniforms(_o,br,Ma,Sa,xr.state.transmissionRenderTarget[ar.id]),fa.needsLights&&fa.numLightProbeGrids>0){let Za=hr,uo=0;for(let ai of xr.state.lightProbeGridArray){if(ai.texture===null)continue;Za.textures[uo]=ai.texture,Za.min[uo]=ai.boundingBox.min,Za.max[uo]=ai.boundingBox.max,Za.resolution[uo]=ai.resolution,Za.intensity[uo]=ai.intensity,uo++}for(let ai in Za)Za[ai].length=uo;_o.probesSH.value=Za.textures,_o.probesMin.value=Za.min,_o.probesMax.value=Za.max,_o.probesResolution.value=Za.resolution,_o.probesIntensity.value=Za.intensity}Ds.upload(vr,Yf(fa),_o,Ta)}if(br.isShaderMaterial&&br.uniformsNeedUpdate===!0)Ds.upload(vr,Yf(fa),_o,Ta),br.uniformsNeedUpdate=!1;if(br.isSpriteMaterial)Oa.setValue(vr,"center",Rr.center);if(Oa.setValue(vr,"modelViewMatrix",Rr.modelViewMatrix),Oa.setValue(vr,"normalMatrix",Rr.normalMatrix),Oa.setValue(vr,"modelMatrix",Rr.matrixWorld),br.uniformsGroups!==void 0){let Za=br.uniformsGroups;for(let uo=0,ai=Za.length;uo<ai;uo++){let jf=Za[uo];na.update(jf,Ao),na.bind(jf,Ao)}}return Ao}function rc(ar,Sr){ar.ambientLightColor.needsUpdate=Sr,ar.sunLights.needsUpdate=Sr,ar.sunLightShadows.needsUpdate=Sr,ar.directionalLights.needsUpdate=Sr,ar.directionalLightShadows.needsUpdate=Sr,ar.pointLights.needsUpdate=Sr,ar.pointLightShadows.needsUpdate=Sr,ar.spotLights.needsUpdate=Sr,ar.spotLightShadows.needsUpdate=Sr,ar.rectAreaLights.needsUpdate=Sr,ar.hemisphereLights.needsUpdate=Sr}function ac(ar){return ar.isMeshLambertMaterial||ar.isMeshToonMaterial||ar.isMeshPhongMaterial||ar.isMeshStandardMaterial||ar.isShadowMaterial||ar.isShaderMaterial&&ar.lights===!0}this.getActiveCubeFace=function(){return Or},this.getActiveMipmapLevel=function(){return Vr},this.getRenderTarget=function(){return wr},this.setRenderTargetTextures=function(ar,Sr,Pr){let br=va.get(ar);if(br.__autoAllocateDepthBuffer=ar.resolveDepthBuffer===!1,br.__autoAllocateDepthBuffer===!1)br.__useRenderToTexture=!1;va.get(ar.texture).__webglTexture=Sr,va.get(ar.depthTexture).__webglTexture=br.__autoAllocateDepthBuffer?void 0:Pr,br.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(ar,Sr){let Pr=va.get(ar);Pr.__webglFramebuffer=Sr,Pr.__useDefaultFramebuffer=Sr===void 0},this.setRenderTarget=function(ar,Sr=0,Pr=0){wr=ar,Or=Sr,Vr=Pr;let br=null,Rr=!1,Qr=!1;if(ar){let Jr=va.get(ar);if(Jr.__useDefaultFramebuffer!==void 0){ea.bindFramebuffer(vr.FRAMEBUFFER,Jr.__webglFramebuffer),Wr.copy(ar.viewport),_a.copy(ar.scissor),ca=ar.scissorTest,ea.viewport(Wr),ea.scissor(_a),ea.setScissorTest(ca),Yr=-1;return}else if(Jr.__webglFramebuffer===void 0)Ta.setupRenderTarget(ar);else if(Jr.__hasExternalTextures)Ta.rebindTextures(ar,va.get(ar.texture).__webglTexture,va.get(ar.depthTexture).__webglTexture);else if(ar.depthBuffer){let Ea=ar.depthTexture;if(Jr.__boundDepthTexture!==Ea){if(Ea!==null&&va.has(Ea)&&(ar.width!==Ea.image.width||ar.height!==Ea.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ta.setupDepthRenderbuffer(ar)}}let ia=ar.texture;if(ia.isData3DTexture||ia.isDataArrayTexture||ia.isCompressedArrayTexture)Qr=!0;let ga=va.get(ar).__webglFramebuffer;if(ar.isWebGLCubeRenderTarget){if(Array.isArray(ga[Sr]))br=ga[Sr][Pr];else br=ga[Sr];Rr=!0}else if(ar.samples>0&&Ta.useMultisampledRTT(ar)===!1)br=va.get(ar).__webglMultisampledFramebuffer;else if(Array.isArray(ga))br=ga[Pr];else br=ga;Wr.copy(ar.viewport),_a.copy(ar.scissor),ca=ar.scissorTest}else Wr.copy(Ia).multiplyScalar(Ma).round(),_a.copy(ya).multiplyScalar(Ma).round(),ca=Ya;if(Pr!==0)br=Lr;if(ea.bindFramebuffer(vr.FRAMEBUFFER,br))ea.drawBuffers(ar,br);if(ea.viewport(Wr),ea.scissor(_a),ea.setScissorTest(ca),Rr){let Jr=va.get(ar.texture);vr.framebufferTexture2D(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_CUBE_MAP_POSITIVE_X+Sr,Jr.__webglTexture,Pr)}else if(Qr){let Jr=Sr;for(let ia=0;ia<ar.textures.length;ia++){let ga=va.get(ar.textures[ia]);vr.framebufferTextureLayer(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0+ia,ga.__webglTexture,Pr,Jr)}}else if(ar!==null&&Pr!==0){let Jr=va.get(ar.texture);vr.framebufferTexture2D(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,Jr.__webglTexture,Pr)}Yr=-1};function $f(ar){let Sr=va.get(ar);if(Sr.__readFormat!==ar.format||Sr.__readType!==ar.type)Sr.__readFormat=ar.format,Sr.__readType=ar.type,Sr.__formatReadable=go.textureFormatReadable(ar.format),Sr.__typeReadable=go.textureTypeReadable(ar.type);return Sr}if(this.readRenderTargetPixels=function(ar,Sr,Pr,br,Rr,Qr,la,Jr=0){if(!(ar&&ar.isWebGLRenderTarget)){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ia=va.get(ar).__webglFramebuffer;if(ar.isWebGLCubeRenderTarget&&la!==void 0)ia=ia[la];if(Array.isArray(ia))ia=ia[0];if(ia){let ga=ea.getBoundFramebuffer(vr.READ_FRAMEBUFFER);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,ia);try{let Ea=ar.textures[Jr],{format:Da,type:da}=Ea;if(ar.textures.length>1)vr.readBuffer(vr.COLOR_ATTACHMENT0+Jr);let Pa=$f(Ea);if(Pa.__formatReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pa.__typeReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Sr>=0&&Sr<=ar.width-br&&(Pr>=0&&Pr<=ar.height-Rr))vr.readPixels(Sr,Pr,br,Rr,kr.convert(Da),kr.convert(da),Qr)}finally{ea.bindFramebuffer(vr.READ_FRAMEBUFFER,ga)}}},this.readRenderTargetPixelsAsync=async function(ar,Sr,Pr,br,Rr,Qr,la,Jr=0){if(!(ar&&ar.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ia=va.get(ar).__webglFramebuffer;if(ar.isWebGLCubeRenderTarget&&la!==void 0)ia=ia[la];if(Array.isArray(ia))ia=ia[0];if(ia)if(Sr>=0&&Sr<=ar.width-br&&(Pr>=0&&Pr<=ar.height-Rr)){let ga=ea.getBoundFramebuffer(vr.READ_FRAMEBUFFER);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,ia);let Ea=ar.textures[Jr],{format:Da,type:da}=Ea;if(ar.textures.length>1)vr.readBuffer(vr.COLOR_ATTACHMENT0+Jr);let Pa=$f(Ea);if(Pa.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pa.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ja=vr.createBuffer();vr.bindBuffer(vr.PIXEL_PACK_BUFFER,Ja),vr.bufferData(vr.PIXEL_PACK_BUFFER,Qr.byteLength,vr.STREAM_READ),vr.readPixels(Sr,Pr,br,Rr,kr.convert(Da),kr.convert(da),0),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,null),ea.bindFramebuffer(vr.READ_FRAMEBUFFER,ga);let qa=vr.fenceSync(vr.SYNC_GPU_COMMANDS_COMPLETE,0);return vr.flush(),await or(vr,qa,4),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,Ja),vr.getBufferSubData(vr.PIXEL_PACK_BUFFER,0,Qr),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,null),vr.deleteBuffer(Ja),vr.deleteSync(qa),Qr}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(ar,Sr=null,Pr=0){let br=Math.pow(2,-Pr),Rr=Math.floor(ar.image.width*br),Qr=Math.floor(ar.image.height*br),la=Sr!==null?Sr.x:0,Jr=Sr!==null?Sr.y:0;Ta.setTexture2D(ar,0),ea.activeTexture(vr.TEXTURE0),vr.copyTexSubImage2D(vr.TEXTURE_2D,Pr,0,0,la,Jr,Rr,Qr),ea.unbindTexture()},this.copyTextureToTexture=function(ar,Sr,Pr=null,br=null,Rr=0,Qr=0){let la,Jr,ia,ga,Ea,Da,da,Pa,Ja,qa=ar.isCompressedTexture?ar.mipmaps[Qr]:ar.image;if(Pr!==null)la=Pr.max.x-Pr.min.x,Jr=Pr.max.y-Pr.min.y,ia=Pr.isBox3?Pr.max.z-Pr.min.z:1,ga=Pr.min.x,Ea=Pr.min.y,Da=Pr.isBox3?Pr.min.z:0;else{let Oa=Math.pow(2,-Rr);if(la=Math.floor(ar.width*Oa),Jr=Math.floor(ar.height*Oa),ar.isDataArrayTexture)ia=qa.depth;else if(ar.isData3DTexture)ia=Math.floor(qa.depth*Oa);else ia=1;ga=0,Ea=0,Da=0}if(br!==null)da=br.x,Pa=br.y,Ja=br.z;else da=0,Pa=0,Ja=0;let Wa=kr.convert(Sr.format),bo=kr.convert(Sr.type),fa;if(Sr.isData3DTexture)Ta.setTexture3D(Sr,0),fa=vr.TEXTURE_3D;else if(Sr.isDataArrayTexture||Sr.isCompressedArrayTexture)Ta.setTexture2DArray(Sr,0),fa=vr.TEXTURE_2D_ARRAY;else Ta.setTexture2D(Sr,0),fa=vr.TEXTURE_2D;ea.activeTexture(vr.TEXTURE0),ea.pixelStorei(vr.UNPACK_FLIP_Y_WEBGL,Sr.flipY),ea.pixelStorei(vr.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Sr.premultiplyAlpha),ea.pixelStorei(vr.UNPACK_ALIGNMENT,Sr.unpackAlignment);let Lo=ea.getParameter(vr.UNPACK_ROW_LENGTH),Ha=ea.getParameter(vr.UNPACK_IMAGE_HEIGHT),Fi=ea.getParameter(vr.UNPACK_SKIP_PIXELS),Ao=ea.getParameter(vr.UNPACK_SKIP_ROWS),ol=ea.getParameter(vr.UNPACK_SKIP_IMAGES);ea.pixelStorei(vr.UNPACK_ROW_LENGTH,qa.width),ea.pixelStorei(vr.UNPACK_IMAGE_HEIGHT,qa.height),ea.pixelStorei(vr.UNPACK_SKIP_PIXELS,ga),ea.pixelStorei(vr.UNPACK_SKIP_ROWS,Ea),ea.pixelStorei(vr.UNPACK_SKIP_IMAGES,Da);let Mi=ar.isDataArrayTexture||ar.isData3DTexture,Oi=Sr.isDataArrayTexture||Sr.isData3DTexture;if(ar.isDepthTexture){let Oa=va.get(ar),_o=va.get(Sr),$o=va.get(Oa.__renderTarget),Za=va.get(_o.__renderTarget);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,$o.__webglFramebuffer),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let uo=0;uo<ia;uo++){if(Mi)vr.framebufferTextureLayer(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,va.get(ar).__webglTexture,Rr,Da+uo),vr.framebufferTextureLayer(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,va.get(Sr).__webglTexture,Qr,Ja+uo);vr.blitFramebuffer(ga,Ea,ga+la,Ea+Jr,da,Pa,da+la,Pa+Jr,vr.DEPTH_BUFFER_BIT,vr.NEAREST)}ea.bindFramebuffer(vr.READ_FRAMEBUFFER,null),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,null)}else if(Rr!==0||ar.isRenderTargetTexture||va.has(ar)){let Oa=va.get(ar),_o=va.get(Sr);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,Cr),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,yr);for(let $o=0;$o<ia;$o++){if(Mi)vr.framebufferTextureLayer(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,Oa.__webglTexture,Rr,Da+$o);else vr.framebufferTexture2D(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,Oa.__webglTexture,Rr);if(Oi)vr.framebufferTextureLayer(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,_o.__webglTexture,Qr,Ja+$o);else vr.framebufferTexture2D(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,_o.__webglTexture,Qr);if(Rr!==0)vr.blitFramebuffer(ga,Ea,ga+la,Ea+Jr,da,Pa,da+la,Pa+Jr,vr.COLOR_BUFFER_BIT,vr.NEAREST);else if(Oi)vr.copyTexSubImage3D(fa,Qr,da,Pa,Ja+$o,ga,Ea,la,Jr);else vr.copyTexSubImage2D(fa,Qr,da,Pa,ga,Ea,la,Jr)}ea.bindFramebuffer(vr.READ_FRAMEBUFFER,null),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,null)}else if(Oi)if(ar.isDataTexture||ar.isData3DTexture)vr.texSubImage3D(fa,Qr,da,Pa,Ja,la,Jr,ia,Wa,bo,qa.data);else if(Sr.isCompressedArrayTexture)vr.compressedTexSubImage3D(fa,Qr,da,Pa,Ja,qa.width,qa.height,ia,Wa,qa.data);else vr.texSubImage3D(fa,Qr,da,Pa,Ja,la,Jr,ia,Wa,bo,qa);else if(ar.isDataTexture)vr.texSubImage2D(vr.TEXTURE_2D,Qr,da,Pa,la,Jr,Wa,bo,qa.data);else if(ar.isCompressedTexture)vr.compressedTexSubImage2D(vr.TEXTURE_2D,Qr,da,Pa,qa.width,qa.height,Wa,qa.data);else vr.texSubImage2D(vr.TEXTURE_2D,Qr,da,Pa,la,Jr,Wa,bo,qa);if(ea.pixelStorei(vr.UNPACK_ROW_LENGTH,Lo),ea.pixelStorei(vr.UNPACK_IMAGE_HEIGHT,Ha),ea.pixelStorei(vr.UNPACK_SKIP_PIXELS,Fi),ea.pixelStorei(vr.UNPACK_SKIP_ROWS,Ao),ea.pixelStorei(vr.UNPACK_SKIP_IMAGES,ol),Qr===0&&Sr.generateMipmaps===!0&&Sr.mipmapsAutoUpdate===!0)vr.generateMipmap(fa);ea.unbindTexture()},this.initRenderTarget=function(ar){if(va.get(ar).__webglFramebuffer===void 0)Ta.setupRenderTarget(ar)},this.initTexture=function(ar){if(ar.isCubeTexture)Ta.setTextureCube(ar,0);else if(ar.isData3DTexture)Ta.setTexture3D(ar,0);else if(ar.isDataArrayTexture||ar.isCompressedArrayTexture)Ta.setTexture2DArray(ar,0);else Ta.setTexture2D(ar,0);ea.unbindTexture()},this.resetState=function(){Or=0,Vr=0,wr=null,ea.reset(),Xr.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Be}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(k){this._outputColorSpace=k;let Te=this.getContext();Te.drawingBufferColorSpace=a._getDrawingBufferColorSpace(k),Te.unpackColorSpace=a._getUnpackColorSpace()}}var ml={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var ku=([k,Te,se])=>{let We=document.createElementNS("http://www.w3.org/2000/svg",k);if(Object.keys(Te).forEach((Rt)=>{if(Te[Rt]!=null)We.setAttribute(Rt,String(Te[Rt]))}),se?.length)se.forEach((Rt)=>{let Oe=ku(Rt);We.appendChild(Oe)});return We},Gu=(k,Te={})=>{let We={...ml,...Te};return ku(["svg",We,k])};var zu=(...k)=>{let Te=new Set;for(let se of k){if(typeof se!=="string")continue;for(let We of se.split(/\s+/))if(We)Te.add(We)}return[...Te].join(" ")};var zl=(k)=>{if(k==null||typeof k!=="object")return!1;for(let Te in k)if(Object.prototype.hasOwnProperty.call(k,Te)&&(Te.startsWith("aria-")||Te==="role"||Te==="title")&&k[Te]!=null)return!0;return!1};var Vu=(k)=>{let Te="",se=!1;for(let We of k){if(We==="-"||We==="_"||We<=" "){se=Te.length>0;continue}if(Te.length===0)Te+=We.toLowerCase();else Te+=se?We.toUpperCase():We;se=!1}return Te};var Wu=(k)=>{let Te=Vu(k);return Te.charAt(0).toUpperCase()+Te.slice(1)};var tg=(k)=>Array.from(k.attributes).reduce((Te,se)=>(Te[se.name]=se.value,Te),{}),Xu=(k)=>{if(typeof k==="string")return k.split(" ").filter(Boolean);if(!k||!k.class)return[];if(k.class&&typeof k.class==="string")return k.class.split(" ").filter(Boolean);if(k.class&&Array.isArray(k.class))return k.class.filter(Boolean);return[]},Vl=(k,{nameAttr:Te,icons:se,attrs:We})=>{let Rt=k.getAttribute(Te);if(Rt==null)return;let Oe=Wu(Rt),Bt=se[Oe];if(!Bt)return console.warn(`${k.outerHTML} icon name was not found in the provided icons object.`);let en=tg(k),Qn=zl(en)||zl(We)?{}:{"aria-hidden":"true"},ir={...ml,"data-lucide":Rt,...Qn,...We,...en},tr=Xu(en),fr=Xu(We),sr=zu("lucide",`lucide-${Rt}`,...tr,...fr);if(sr)Object.assign(ir,{class:sr});let nr=Gu(Bt,ir);return k.parentNode?.replaceChild(nr,k)};var Wl=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var Xl=[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]];var ql=[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4"}],["path",{d:"M9 14 4 9l5-5"}]];var Kl=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M4 20v-7a4 4 0 0 1 4-4h12"}]];var Yl=[["path",{d:"M10 10 7 7"}],["path",{d:"m10 14-3 3"}],["path",{d:"m14 10 3-3"}],["path",{d:"m14 14 3 3"}],["path",{d:"M14.205 4.139a4 4 0 1 1 5.439 5.863"}],["path",{d:"M19.637 14a4 4 0 1 1-5.432 5.868"}],["path",{d:"M4.367 10a4 4 0 1 1 5.438-5.862"}],["path",{d:"M9.795 19.862a4 4 0 1 1-5.429-5.873"}],["rect",{x:"10",y:"8",width:"4",height:"8",rx:"1"}]];var Zl=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var $l=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var jl=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var Ql=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var Jl=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var ef=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var hl=[["path",{d:"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"}],["circle",{cx:"16",cy:"5",r:"1",fill:"currentColor"}],["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}]];var tf=[["path",{d:"M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8"}],["path",{d:"M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11"}],["path",{d:"M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988"}],["circle",{cx:"13",cy:"4",r:"1",fill:"currentColor"}]];var nf=[["path",{d:"m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8"}],["path",{d:"m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325"}],["path",{d:"m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12"}],["circle",{cx:"14",cy:"4",r:"1",fill:"currentColor"}]];var rf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var af=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];var of=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var sf=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var lf=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var Ns=({icons:k={},nameAttr:Te="data-lucide",attrs:se={},root:We=document,inTemplates:Rt}={})=>{if(!Object.values(k).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof We>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(We.querySelectorAll(`[${Te}]`)).forEach((Bt)=>Vl(Bt,{nameAttr:Te,icons:k,attrs:se})),Rt)Array.from(We.querySelectorAll("template")).forEach((en)=>Ns({icons:k,nameAttr:Te,attrs:se,root:en.content,inTemplates:Rt}));if(Te==="data-lucide"){let Bt=We.querySelectorAll("[icon-name]");if(Bt.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(Bt).forEach((en)=>Vl(en,{nameAttr:"icon-name",icons:k,attrs:se}))}};var ff={icons:{PersonWalking:nf,PersonRunning:tf,PersonCycling:hl,Eye:Zl,Bus:Xl,Map:Jl,Video:lf,Play:rf,Pause:ef,MapPin:Ql,Landmark:jl,Store:af,Trees:of,ArrowUp:Wl,CornerUpLeft:ql,CornerUpRight:Kl,Undo2:sf,Flag:$l,Drone:Yl}};Ns(ff);var Ua=(k)=>document.querySelector(k),$i=[];addEventListener("error",(k)=>$i.push(k.message));addEventListener("unhandledrejection",(k)=>$i.push(String(k.reason)));var Is=Ua("#loading");var ma;try{let k=await fetch("city.json");if(!k.ok)throw Error("city.json "+k.status);ma=await k.json()}catch(k){throw Is.classList.add("err"),Is.textContent="โหลดแผนที่ไม่ได้: "+k.message,k}var Fs=376,jo=()=>{Fs=Fs+1831565813|0;let k=Math.imul(Fs^Fs>>>15,1|Fs);return k=k+Math.imul(k^k>>>7,61|k)^k,((k^k>>>14)>>>0)/4294967296},Vo=(k)=>k[Math.floor(jo()*k.length)],pi=(k)=>(k+1)*2654435761>>>0,Fa=Wn.clamp,Wo=(k)=>Math.atan2(Math.sin(k),Math.cos(k)),zo=ma.box,qu=Math.max(...zo.map(Math.abs)),ji=(k,Te,se=0)=>k>=zo[0]-se&&k<=zo[2]+se&&Te>=zo[1]-se&&Te<=zo[3]+se,Bi=Math.min(innerWidth,innerHeight)<700;function Ku(k,Te,se){let We=!1;for(let Rt=0,Oe=se.length-1;Rt<se.length;Oe=Rt++){let Bt=se[Rt],en=se[Oe];if(Bt[1]>Te!==en[1]>Te&&k<(en[0]-Bt[0])*(Te-Bt[1])/(en[1]-Bt[1])+Bt[0])We=!We}return We}var Yu={type:"change"},df={type:"start"},$u={type:"end"},xl=new Xn,Zu=new O,ng=Math.cos(70*Wn.DEG2RAD),mo=new e,No=2*Math.PI,ka={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uf=0.000001;class cf extends Ms{constructor(k,Te=null){super(k,Te);if(this.state=ka.NONE,this.target=new e,this.cursor=new e,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:re.ROTATE,MIDDLE:re.DOLLY,RIGHT:re.PAN},this.touches={ONE:Xe.ROTATE,TWO:Xe.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new e,this._lastQuaternion=new U,this._lastTargetPosition=new e,this._quat=new U().setFromUnitVectors(k.up,new e(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ln,this._sphericalDelta=new ln,this._scale=1,this._panOffset=new e,this._rotateStart=new n,this._rotateEnd=new n,this._rotateDelta=new n,this._panStart=new n,this._panEnd=new n,this._panDelta=new n,this._dollyStart=new n,this._dollyEnd=new n,this._dollyDelta=new n,this._dollyDirection=new e,this._mouse=new n,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ag.bind(this),this._onPointerDown=rg.bind(this),this._onPointerUp=og.bind(this),this._onContextMenu=cg.bind(this),this._onMouseWheel=lg.bind(this),this._onKeyDown=fg.bind(this),this._onTouchStart=ug.bind(this),this._onTouchMove=dg.bind(this),this._onMouseDown=ig.bind(this),this._onMouseMove=sg.bind(this),this._interceptControlDown=pg.bind(this),this._interceptControlUp=mg.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(k){if(this._cursorStyle=k,k==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(k){super.connect(k),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=ka.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(k){k.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=k}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Yu),this.update(),this.state=ka.NONE}pan(k,Te){this._pan(k,Te),this.update()}dollyIn(k){this._dollyIn(k),this.update()}dollyOut(k){this._dollyOut(k),this.update()}rotateLeft(k){this._rotateLeft(k),this.update()}rotateUp(k){this._rotateUp(k),this.update()}update(k=null){let Te=this.object.position;if(mo.copy(Te).sub(this.target),mo.applyQuaternion(this._quat),this._spherical.setFromVector3(mo),this.autoRotate&&this.state===ka.NONE)this._rotateLeft(this._getAutoRotationAngle(k));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let se=this.minAzimuthAngle,We=this.maxAzimuthAngle;if(isFinite(se)&&isFinite(We)){if(se<-Math.PI)se+=No;else if(se>Math.PI)se-=No;if(We<-Math.PI)We+=No;else if(We>Math.PI)We-=No;if(se<=We)this._spherical.theta=Math.max(se,Math.min(We,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(se+We)/2?Math.max(se,this._spherical.theta):Math.min(We,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Rt=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Oe=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Rt=Oe!=this._spherical.radius}if(mo.setFromSpherical(this._spherical),mo.applyQuaternion(this._quatInverse),Te.copy(this.target).add(mo),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Oe=null;if(this.object.isPerspectiveCamera){let Bt=mo.length();Oe=this._clampDistance(Bt*this._scale);let en=Bt-Oe;this.object.position.addScaledVector(this._dollyDirection,en),this.object.updateMatrixWorld(),Rt=!!en}else if(this.object.isOrthographicCamera){let Bt=new e(this._mouse.x,this._mouse.y,0);Bt.unproject(this.object);let en=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Rt=en!==this.object.zoom;let Qn=new e(this._mouse.x,this._mouse.y,0);Qn.unproject(this.object),this.object.position.sub(Qn).add(Bt),this.object.updateMatrixWorld(),Oe=mo.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Oe!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Oe).add(this.object.position);else if(xl.origin.copy(this.object.position),xl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xl.direction))<ng)this.object.lookAt(this.target);else Zu.setFromNormalAndCoplanarPoint(this.object.up,this.target),xl.intersectPlane(Zu,this.target)}else if(this.object.isOrthographicCamera){let Oe=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Oe!==this.object.zoom)this.object.updateProjectionMatrix(),Rt=!0}if(this._scale=1,this._performCursorZoom=!1,Rt||this._lastPosition.distanceToSquared(this.object.position)>uf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uf||this._lastTargetPosition.distanceToSquared(this.target)>uf)return this.dispatchEvent(Yu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(k){if(k!==null)return No/60*this.autoRotateSpeed*k;else return No/60/60*this.autoRotateSpeed}_getZoomScale(k){let Te=Math.abs(k*0.01);return Math.pow(0.95,this.zoomSpeed*Te)}_rotateLeft(k){this._sphericalDelta.theta-=k}_rotateUp(k){this._sphericalDelta.phi-=k}_panLeft(k,Te){mo.setFromMatrixColumn(Te,0),mo.multiplyScalar(-k),this._panOffset.add(mo)}_panUp(k,Te){if(this.screenSpacePanning===!0)mo.setFromMatrixColumn(Te,1);else mo.setFromMatrixColumn(Te,0),mo.crossVectors(this.object.up,mo);mo.multiplyScalar(k),this._panOffset.add(mo)}_pan(k,Te){let se=this.domElement;if(this.object.isPerspectiveCamera){let We=this.object.position;mo.copy(We).sub(this.target);let Rt=mo.length();Rt*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*k*Rt/se.clientHeight,this.object.matrix),this._panUp(2*Te*Rt/se.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(k*(this.object.right-this.object.left)/this.object.zoom/se.clientWidth,this.object.matrix),this._panUp(Te*(this.object.top-this.object.bottom)/this.object.zoom/se.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(k){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=k;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(k){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=k;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(k,Te){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let se=this.domElement.getBoundingClientRect(),We=k-se.left,Rt=Te-se.top,{width:Oe,height:Bt}=se;this._mouse.x=We/Oe*2-1,this._mouse.y=-(Rt/Bt)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(k){return Math.max(this.minDistance,Math.min(this.maxDistance,k))}_handleMouseDownRotate(k){this._rotateStart.set(k.clientX,k.clientY)}_handleMouseDownDolly(k){this._updateZoomParameters(k.clientX,k.clientY),this._dollyStart.set(k.clientX,k.clientY)}_handleMouseDownPan(k){this._panStart.set(k.clientX,k.clientY)}_handleMouseMoveRotate(k){this._rotateEnd.set(k.clientX,k.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(No*this._rotateDelta.x/Te.clientHeight),this._rotateUp(No*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(k){if(this._dollyEnd.set(k.clientX,k.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(k){this._panEnd.set(k.clientX,k.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(k){if(this._updateZoomParameters(k.clientX,k.clientY),k.deltaY<0)this._dollyIn(this._getZoomScale(k.deltaY));else if(k.deltaY>0)this._dollyOut(this._getZoomScale(k.deltaY));this.update()}_handleKeyDown(k){let Te=!1;switch(k.code){case this.keys.UP:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateUp(No*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Te=!0;break;case this.keys.BOTTOM:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateUp(-No*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Te=!0;break;case this.keys.LEFT:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateLeft(No*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Te=!0;break;case this.keys.RIGHT:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateLeft(-No*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Te=!0;break}if(Te)k.preventDefault(),this.update()}_handleTouchStartRotate(k){if(this._pointers.length===1)this._rotateStart.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),We=0.5*(k.pageY+Te.y);this._rotateStart.set(se,We)}}_handleTouchStartPan(k){if(this._pointers.length===1)this._panStart.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),We=0.5*(k.pageY+Te.y);this._panStart.set(se,We)}}_handleTouchStartDolly(k){let Te=this._getSecondPointerPosition(k),se=k.pageX-Te.x,We=k.pageY-Te.y,Rt=Math.sqrt(se*se+We*We);this._dollyStart.set(0,Rt)}_handleTouchStartDollyPan(k){if(this.enableZoom)this._handleTouchStartDolly(k);if(this.enablePan)this._handleTouchStartPan(k)}_handleTouchStartDollyRotate(k){if(this.enableZoom)this._handleTouchStartDolly(k);if(this.enableRotate)this._handleTouchStartRotate(k)}_handleTouchMoveRotate(k){if(this._pointers.length==1)this._rotateEnd.set(k.pageX,k.pageY);else{let se=this._getSecondPointerPosition(k),We=0.5*(k.pageX+se.x),Rt=0.5*(k.pageY+se.y);this._rotateEnd.set(We,Rt)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(No*this._rotateDelta.x/Te.clientHeight),this._rotateUp(No*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(k){if(this._pointers.length===1)this._panEnd.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),We=0.5*(k.pageY+Te.y);this._panEnd.set(se,We)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(k){let Te=this._getSecondPointerPosition(k),se=k.pageX-Te.x,We=k.pageY-Te.y,Rt=Math.sqrt(se*se+We*We);this._dollyEnd.set(0,Rt),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Oe=(k.pageX+Te.x)*0.5,Bt=(k.pageY+Te.y)*0.5;this._updateZoomParameters(Oe,Bt)}_handleTouchMoveDollyPan(k){if(this.enableZoom)this._handleTouchMoveDolly(k);if(this.enablePan)this._handleTouchMovePan(k)}_handleTouchMoveDollyRotate(k){if(this.enableZoom)this._handleTouchMoveDolly(k);if(this.enableRotate)this._handleTouchMoveRotate(k)}_addPointer(k){this._pointers.push(k.pointerId)}_removePointer(k){delete this._pointerPositions[k.pointerId];for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==k.pointerId){this._pointers.splice(Te,1);return}}_isTrackingPointer(k){for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==k.pointerId)return!0;return!1}_trackPointer(k){let Te=this._pointerPositions[k.pointerId];if(Te===void 0)Te=new n,this._pointerPositions[k.pointerId]=Te;Te.set(k.pageX,k.pageY)}_getSecondPointerPosition(k){let Te=k.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Te]}_customWheelEvent(k){let Te=k.deltaMode,se={clientX:k.clientX,clientY:k.clientY,deltaY:k.deltaY};switch(Te){case 1:se.deltaY*=16;break;case 2:se.deltaY*=100;break}if(k.ctrlKey&&!this._controlActive)se.deltaY*=10;return se}}function rg(k){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(k.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(k))return;if(this._addPointer(k),k.pointerType==="touch")this._onTouchStart(k);else this._onMouseDown(k);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function ag(k){if(this.enabled===!1)return;if(k.pointerType==="touch")this._onTouchMove(k);else this._onMouseMove(k)}function og(k){switch(this._removePointer(k),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(k.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($u),this.state=ka.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Te=this._pointers[0],se=this._pointerPositions[Te];this._onTouchStart({pointerId:Te,pageX:se.x,pageY:se.y});break}}function ig(k){let Te;switch(k.button){case 0:Te=this.mouseButtons.LEFT;break;case 1:Te=this.mouseButtons.MIDDLE;break;case 2:Te=this.mouseButtons.RIGHT;break;default:Te=-1}switch(Te){case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(k),this.state=ka.DOLLY;break;case re.ROTATE:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(k),this.state=ka.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(k),this.state=ka.ROTATE}break;case re.PAN:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(k),this.state=ka.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(k),this.state=ka.PAN}break;default:this.state=ka.NONE}if(this.state!==ka.NONE)this.dispatchEvent(df)}function sg(k){switch(this.state){case ka.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(k);break;case ka.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(k);break;case ka.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(k);break}}function lg(k){if(this.enabled===!1||this.enableZoom===!1||this.state!==ka.NONE)return;k.preventDefault(),this.dispatchEvent(df),this._handleMouseWheel(this._customWheelEvent(k)),this.dispatchEvent($u)}function fg(k){if(this.enabled===!1)return;this._handleKeyDown(k)}function ug(k){switch(this._trackPointer(k),this._pointers.length){case 1:switch(this.touches.ONE){case Xe.ROTATE:if(this.enableRotate===!1){this.state=ka.NONE;break}this._handleTouchStartRotate(k),this.state=ka.TOUCH_ROTATE;break;case Xe.PAN:if(this.enablePan===!1){this.state=ka.NONE;break}this._handleTouchStartPan(k),this.state=ka.TOUCH_PAN;break;default:this.state=ka.NONE}break;case 2:switch(this.touches.TWO){case Xe.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(k),this.state=ka.TOUCH_DOLLY_PAN;break;case Xe.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(k),this.state=ka.TOUCH_DOLLY_ROTATE;break;default:this.state=ka.NONE}break;default:this.state=ka.NONE}if(this.state!==ka.NONE)this.dispatchEvent(df)}function dg(k){switch(this._trackPointer(k),this.state){case ka.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(k),this.update();break;case ka.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(k),this.update();break;case ka.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(k),this.update();break;case ka.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(k),this.update();break;default:this.state=ka.NONE}}function cg(k){if(this.enabled===!1)return;k.preventDefault()}function pg(k){if(k.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function mg(k){if(k.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class pf extends V{constructor(k=document.createElement("div")){super();this.isCSS2DObject=!0,this.element=k,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new n(0.5,0.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(Te){if(Te.element&&Te.element instanceof Te.element.ownerDocument.defaultView.Element&&Te.element.parentNode!==null)Te.element.remove()})})}copy(k,Te){return super.copy(k,Te),this.element=k.element.cloneNode(!0),this.center=k.center,this.rotation2D=k.rotation2D,this}}var Qi=new e,ju=new o,Qu=new o,Ju=new e,ed=new e;class mf{constructor(k={}){let Te=this,se,We,Rt,Oe,Bt={objects:new WeakMap},en=k.element!==void 0?k.element:document.createElement("div");en.style.overflow="hidden",this.domElement=en,this.sortObjects=!0,this.getSize=function(){return{width:se,height:We}},this.render=function(nr,er){if(nr.matrixWorldAutoUpdate===!0)nr.updateMatrixWorld();if(er.parent===null&&er.matrixWorldAutoUpdate===!0)er.updateMatrixWorld();if(ju.copy(er.matrixWorldInverse),Qu.multiplyMatrices(er.projectionMatrix,ju),ir(nr,nr,er),this.sortObjects)sr(nr)},this.setSize=function(nr,er){se=nr,We=er,Rt=se/2,Oe=We/2,en.style.width=nr+"px",en.style.height=er+"px"};function Qn(nr){if(nr.isCSS2DObject)nr.element.style.display="none";for(let er=0,dr=nr.children.length;er<dr;er++)Qn(nr.children[er])}function ir(nr,er,dr){if(nr.visible===!1){Qn(nr);return}if(nr.isCSS2DObject){Qi.setFromMatrixPosition(nr.matrixWorld),Qi.applyMatrix4(Qu);let $n=Qi.z>=-1&&Qi.z<=1&&nr.layers.test(dr.layers)===!0,Kn=nr.element;if(Kn.style.display=$n===!0?"":"none",$n===!0){nr.onBeforeRender(Te,er,dr);let hr=100*nr.center.x,pr=100*nr.center.y;Kn.style.transformOrigin=`${hr}% ${pr}%`;let xr=-nr.rotation2D,_r=Qi.x*Rt+Rt,Vn=-Qi.y*Oe+Oe;if(Kn.style.transform=`translate(${-hr}%, ${-pr}%) translate(${_r}px, ${Vn}px) rotate(${xr}rad)`,Kn.parentNode!==en)en.appendChild(Kn);nr.onAfterRender(Te,er,dr)}let ur={distanceToCameraSquared:tr(dr,nr)};Bt.objects.set(nr,ur)}for(let $n=0,Kn=nr.children.length;$n<Kn;$n++)ir(nr.children[$n],er,dr)}function tr(nr,er){return Ju.setFromMatrixPosition(nr.matrixWorld),ed.setFromMatrixPosition(er.matrixWorld),Ju.distanceToSquared(ed)}function fr(nr){let er=[];return nr.traverseVisible(function(dr){if(dr.isCSS2DObject)er.push(dr)}),er}function sr(nr){let er=fr(nr).sort(function($n,Kn){if($n.renderOrder!==Kn.renderOrder)return Kn.renderOrder-$n.renderOrder;let ur=Bt.objects.get($n).distanceToCameraSquared,hr=Bt.objects.get(Kn).distanceToCameraSquared;return ur-hr}),dr=er.length;for(let $n=0,Kn=er.length;$n<Kn;$n++)er[$n].element.style.zIndex=dr-$n}}}var td=(k,Te,se)=>Promise.race([k,new Promise((We,Rt)=>setTimeout(()=>Rt(Error(`${se} did not answer in ${Te/1000} s`)),Te))]);async function nd(k,Te,se){let We="";if(Te!=="webgl")try{let Oe=navigator.gpu;if(!Oe)throw Error(Te==="webgpu"?"this browser has no WebGPU":"");if(!await td(Oe.requestAdapter(),8000,"WebGPU adapter"))throw Error("WebGPU gave no adapter");let{startWebGPU:Bt}=await (Jf("e6tmyf3v"),import("./webgpu-e6tmyf3v.js")),en=await Bt(k,se,(Qn)=>td(Qn,8000,"WebGPU device"));return{renderer:en.renderer,draw:en.draw,canvas:k,kind:"webgpu",why:""}}catch(Oe){We=String(Oe?.message??Oe);let Bt=k.cloneNode(!1);k.replaceWith(Bt),k=Bt}let Rt=new Gl({canvas:k,antialias:!0});return{renderer:Rt,draw:(Oe,Bt)=>Rt.render(Oe,Bt),canvas:k,kind:"webgl",why:We}}var Bs=Ua("#stage"),si=await nd(Ua("#c"),new URLSearchParams(location.search).get("gpu"),(k)=>$i.push(k)),{renderer:Ji,canvas:li}=si,rd=3200000,ad=15.466666666666669;Ji.shadowMap.enabled=!0;Ji.shadowMap.type=Ye;var Ti=new mf;Ti.domElement.className="labels";Bs.appendChild(Ti.domElement);var Ca=new Lt,od=14937842;Ca.fog=new ls(od,150,1500);var Qa=new D(55,1,0.2,9000),eo=Qa.clone(),Ga=new cf(Qa,li);Ga.enableDamping=!0;Ga.enablePan=!1;Ga.mouseButtons={LEFT:re.ROTATE,MIDDLE:re.DOLLY,RIGHT:re.ROTATE};Ca.add(new Ut(16777215,12174004,1.15));var Oo=new Ot(16773590,2.1),id=new e(-0.55,1,0.4).normalize();Oo.castShadow=!0;Oo.shadow.mapSize.set(Bi?1024:2048,Bi?1024:2048);Oo.shadow.bias=-0.0004;Oo.shadow.normalBias=0.25;Oo.shadow.camera.near=10;Oo.shadow.camera.far=1400;Ca.add(Oo,Oo.target);var sd=(()=>{let k=new ee(4200,24,14),Te=k.attributes.position,se=[],We=new r(7846126),Rt=new r(od),Oe=new r;for(let en=0;en<Te.count;en++)Oe.copy(Rt).lerp(We,Math.pow(Fa(Te.getY(en)/4200,0,1),0.6)),se.push(Oe.r,Oe.g,Oe.b);k.setAttribute("color",new c(se,3));let Bt=new d(k,new T({vertexColors:!0,side:m,fog:!1,depthWrite:!1,depthTest:!1}));return Bt.renderOrder=-50,Bt.frustumCulled=!1,Ca.add(Bt),Bt})(),Hi=new d(new he(1,1).rotateX(-Math.PI/2),new rn({opacity:0.24,depthWrite:!1}));Hi.position.y=0.03;Hi.receiveShadow=!0;Hi.renderOrder=2;Ca.add(Hi);var ld=new Map,So=[],ud=[],Jo=[],fd=(k)=>{let Te=k[0]+","+k[1],se=ld.get(Te);if(!se)se={id:So.length,x:k[0],z:k[1],walk:[],car:[]},ld.set(Te,se),So.push(se);return se},hg=(k)=>/_link$/.test(k)?8:/^(motorway|trunk|primary|secondary)/.test(k)?12:/^tertiary/.test(k)?10:6.5;{let k=ma.places.find((We)=>We.k==="ours"),Te=60,se=null;if(k){for(let We of ma.roads)if(We.f!==0)for(let Rt=0;Rt+1<We.p.length;Rt++){let[Oe,Bt]=We.p[Rt],en=We.p[Rt+1][0]-Oe,Qn=We.p[Rt+1][1]-Bt,ir=en*en+Qn*Qn;if(!ir)continue;let tr=Fa(((k.at[0]-Oe)*en+(k.at[1]-Bt)*Qn)/ir,0,1),fr=[Oe+en*tr,Bt+Qn*tr],sr=Math.hypot(fr[0]-k.at[0],fr[1]-k.at[1]);if(sr<Te)Te=sr,se={p:We.p,i:Rt,q:fr}}}if(se&&Math.min(Math.hypot(se.q[0]-se.p[se.i][0],se.q[1]-se.p[se.i][1]),Math.hypot(se.q[0]-se.p[se.i+1][0],se.q[1]-se.p[se.i+1][1]))>3)se.p.splice(se.i+1,0,se.q)}for(let k of ma.roads){let Te=0;for(let se=0;se<k.p.length-1;se++){let We=fd(k.p[se]),Rt=fd(k.p[se+1]);if(We===Rt)continue;let Oe=Math.hypot(Rt.x-We.x,Rt.z-We.z),Bt=hg(k.k),en=Te;Te+=Oe;let Qn=(fr,sr,nr,er)=>{let dr={id:Jo.length,a:fr,b:sr,len:Oe,road:k,ux:(sr.x-fr.x)/Oe,uz:(sr.z-fr.z)/Oe,v:Bt,sa:nr,sb:er};return Jo.push(dr),dr},ir=Qn(We,Rt,en,Te),tr=Qn(Rt,We,Te,en);if(ud.push(ir),k.f!==0)We.walk.push(ir),Rt.walk.push(tr);if(k.c){if(We.car.push(ir),(Rt.inc||(Rt.inc=[])).push(ir),!k.one)Rt.car.push(tr),(We.inc||(We.inc=[])).push(tr);(We.nb||(We.nb=new Set)).add(Rt),(Rt.nb||(Rt.nb=new Set)).add(We)}}}var xg=40,Qo=(k)=>Math.floor((k+qu+200)/xg),dd=new Map,hf=(k,Te,se,We,Rt,Oe)=>{for(let Bt=Qo(Math.min(Te,We));Bt<=Qo(Math.max(Te,We));Bt++)for(let en=Qo(Math.min(se,Rt));en<=Qo(Math.max(se,Rt));en++){let Qn=Bt*1000+en,ir=k.get(Qn);if(!ir)k.set(Qn,ir=[]);ir.push(Oe)}};for(let k of ud)hf(dd,k.a.x,k.a.z,k.b.x,k.b.z,k);var fi={seg:null,d:0,x:0,z:0};function za(k,Te,se,We,Rt){let Oe=1/0;fi.seg=null;for(let Bt=Qo(k-se);Bt<=Qo(k+se);Bt++)for(let en=Qo(Te-se);en<=Qo(Te+se);en++){let Qn=dd.get(Bt*1000+en);if(!Qn)continue;for(let ir of Qn){if(We&&!We(ir))continue;let tr=Fa(((k-ir.a.x)*ir.ux+(Te-ir.a.z)*ir.uz)/ir.len,0,1),fr=ir.a.x+(ir.b.x-ir.a.x)*tr,sr=ir.a.z+(ir.b.z-ir.a.z)*tr,nr=Math.hypot(k-fr,Te-sr),er=Rt?Rt(ir,nr):nr;if(er<Oe&&nr<=se)Oe=er,fi.seg=ir,fi.d=nr,fi.x=fr,fi.z=sr}}return fi.seg?fi:null}var gl=(k,Te)=>k.road.H?k.road.H*Math.sin(Math.PI*Fa(k.sa+(k.sb-k.sa)*Te,0,k.road.len)/k.road.len):0,gg=(k)=>k.road.b;function ss(k,Te){let se=za(k,Te,14,gg,(Rt,Oe)=>Oe-Rt.road.w/2);if(!se||se.d>se.seg.road.w/2+(se.seg.road.d?2.6:0.4))return 0;let We=se.seg;return gl(We,Fa(((k-We.a.x)*We.ux+(Te-We.a.z)*We.uz)/We.len,0,1))}{let k=So.reduce((se,We)=>We.walk.length&&Math.hypot(We.x,We.z)<Math.hypot(se.x,se.z)?We:se,{x:1e9,z:1e9}),Te=[k];k.main=!0;while(Te.length){let se=Te.pop();for(let We of se.walk)if(!We.b.main)We.b.main=!0,Te.push(We.b)}}var Hs=So.filter((k)=>k.main),mi=So.filter((k)=>k.car.length),lo=(k)=>k.road.f!==0&&k.a.main;function Co(k,Te){let se=za(k,Te,80,lo);if(se)return Math.hypot(se.seg.a.x-k,se.seg.a.z-Te)<Math.hypot(se.seg.b.x-k,se.seg.b.z-Te)?se.seg.a:se.seg.b;return Hs.reduce((We,Rt)=>Math.hypot(Rt.x-k,Rt.z-Te)<Math.hypot(We.x-k,We.z-Te)?Rt:We)}function xf(k,Te,se){let We=So.length,Rt=new Float64Array(We).fill(1/0),Oe=Array(We).fill(null),Bt=[[0,k.id]],en=se==="car"?"car":"walk";Rt[k.id]=0;let Qn=(fr)=>{let sr=Bt.push(fr)-1;while(sr>0){let nr=sr-1>>1;if(Bt[nr][0]<=Bt[sr][0])break;[Bt[nr],Bt[sr]]=[Bt[sr],Bt[nr]],sr=nr}},ir=()=>{let fr=Bt[0],sr=Bt.pop();if(Bt.length){Bt[0]=sr;let nr=0;for(;;){let er=nr,dr=2*nr+1,$n=dr+1;if(dr<Bt.length&&Bt[dr][0]<Bt[er][0])er=dr;if($n<Bt.length&&Bt[$n][0]<Bt[er][0])er=$n;if(er===nr)break;[Bt[er],Bt[nr]]=[Bt[nr],Bt[er]],nr=er}}return fr};while(Bt.length){let[fr,sr]=ir();if(fr>Rt[sr])continue;if(sr===Te.id)break;for(let nr of So[sr][en]){let er=fr+(se==="car"?nr.len/nr.v:nr.len*(nr.road.k==="steps"?se==="bike"?30:1.5:1));if(er<Rt[nr.b.id])Rt[nr.b.id]=er,Oe[nr.b.id]=nr,Qn([er,nr.b.id])}}if(!Oe[Te.id])return null;let tr=[];for(let fr=Oe[Te.id];fr;fr=Oe[fr.a.id])tr.push(fr);return tr.reverse()}var Xo=(k)=>k.reduce((Te,se)=>Te+se.len,0),to=xf,_l=null,bi={kind:"js",bytes:0,why:""};try{let k=await fetch("engine.wasm");if(!k.ok)throw Error("engine.wasm "+k.status);let Te=await k.arrayBuffer(),{instance:se}=await WebAssembly.instantiate(Te,{}),We=se.exports,Rt={walk:0,bike:1,car:2},Oe=["walk","car"],Bt=Oe.map((tr)=>So.reduce((fr,sr)=>fr+sr[tr].length,0));if(!We.setup(So.length,Jo.length,Bt[0],Bt[1]))throw Error("no memory");let en=(tr,fr)=>new Int32Array(We.memory.buffer,tr,fr),Qn=(tr,fr)=>new Float64Array(We.memory.buffer,tr,fr);en(We.ptr(0,0),Jo.length).set(Jo.map((tr)=>tr.b.id)),en(We.ptr(1,0),Jo.length).set(Jo.map((tr)=>tr.a.id)),Oe.forEach((tr,fr)=>{let sr=en(We.ptr(2,fr),So.length+1),nr=en(We.ptr(3,fr),Bt[fr]),er=0;So.forEach((dr,$n)=>{sr[$n]=er;for(let Kn of dr[tr])nr[er++]=Kn.id}),sr[So.length]=er});for(let tr in Rt)Qn(We.ptr(4,Rt[tr]),Jo.length).set(Jo.map((fr)=>tr==="car"?fr.len/fr.v:fr.len*(fr.road.k==="steps"?tr==="bike"?30:1.5:1)));let ir=en(We.ptr(5,0),So.length);_l=(tr,fr,sr)=>{let nr=We.route(tr.id,fr.id,Rt[sr]);if(nr<0)return null;let er=Array(nr);for(let dr=0;dr<nr;dr++)er[dr]=Jo[ir[dr]];return er},to=_l,bi.kind="wasm",bi.bytes=Te.byteLength}catch(k){bi.why=String(k.message||k)}var ta={view:"follow",tour:!0,speed:1,settle:0,car:null,drag:!1},Io=new Set,yo={f:0,t:0,run:!1},Fr={stage:"off",rider:null,who:null,bus:null,path:null,cum:[],total:0,next:1,tag:null,steps:[]};var hi=/^(motorway|trunk|primary|secondary|tertiary)/,xi=3.1;for(let k of ma.roads){let Te=k.k.replace("_link",""),se=/_link$/.test(k.k);if(k.d){let We={primary:k.one?3:4,secondary:k.one?2:2,trunk:2,motorway:2},Rt=se?1:We[Te]||(k.one?1:2),Oe=k.lanes||Rt;k.L=Math.max(1,k.one?Oe:Math.floor(Oe/2)),k.w=Math.max((k.one?k.L:k.L*2)*xi,hi.test(Te)?7:5)}else k.w=k.k==="pedestrian"?5:k.k==="service"?4:2.4;if(k.b){k.len=0;for(let We=0;We<k.p.length-1;We++)k.len+=Math.hypot(k.p[We+1][0]-k.p[We][0],k.p[We+1][1]-k.p[We][1]);k.H=Math.min(1.7,k.len*0.07)}}var ui=ma.roads.filter((k)=>k.d),ks=ma.roads.filter((k)=>!k.d),gf=ks.filter((k)=>k.k==="service");var Do=new o,ei=new U,Bo=new e(0,1,0),ho=new e,ti=new e,Ka=new e,ki=new e;var Gs=11,_f=4,zs=[];{let k=So.filter((Bt)=>Bt.nb&&Bt.nb.size>2&&Bt.inc),Te=new Map(k.map((Bt)=>[Bt,Bt])),se=(Bt)=>{while(Te.get(Bt)!==Bt)Bt=Te.get(Bt);return Bt};for(let Bt of k)for(let en of Bt.car)if(en.len<34&&Te.has(en.b))Te.set(se(Bt),se(en.b));let We=ma.street.signal,Rt=We.map((Bt)=>{let en=null,Qn=32;for(let ir of k){let tr=Math.hypot(Bt[0]-ir.x,Bt[1]-ir.z);if(tr<Qn)Qn=tr,en=ir}return en});for(let Bt=0;Bt<We.length;Bt++)for(let en=Bt+1;en<We.length;en++)if(Rt[Bt]&&Rt[en]&&Math.hypot(We[Bt][0]-We[en][0],We[Bt][1]-We[en][1])<50)Te.set(se(Rt[Bt]),se(Rt[en]));let Oe=new Map;for(let Bt of k){let en=se(Bt);if(!Oe.has(en))Oe.set(en,{nodes:[],ph:[],ref:null,off:Oe.size*7.3%40,sig:!1,own:null,ownAt:0});Bt.box=Oe.get(en),Bt.box.nodes.push(Bt)}We.forEach((Bt,en)=>{if(zs[en]=Rt[en]?Rt[en].box:null,Rt[en])Rt[en].box.sig=!0});for(let Bt of Oe.values())for(let en of Bt.nodes)for(let Qn of en.inc){if(Qn.a.box===Bt)continue;if(Bt.ref===null)Bt.ref=Math.atan2(Qn.ux,Qn.uz);if(Qn.ph=(Math.round(Wo(Math.atan2(Qn.ux,Qn.uz)-Bt.ref)/(Math.PI/2))%4+4)%4,!Bt.ph.includes(Qn.ph))Bt.ph.push(Qn.ph)}}function fs(k,Te,se){if(k.ph.length<2)return"g";let We=(se/1000+k.off)%((Gs+_f)*k.ph.length),Rt=Math.floor(We/(Gs+_f)),Oe=We%(Gs+_f);return k.ph[Rt]!==Te||Oe>=Gs?"r":Oe>=Gs-2.5?"y":"g"}var Sf={walk:1.5,run:4.2,bike:6.5},Vs={skin:[15911328,14724222,13209442,16177080],shirt:[15026235,15775538,3116891,4161488,9329600,15895100,16777215,2071208],pants:[3096150,4868682,7032634,3038282,8030100],hair:[1907224,3089436,4863268,10132122]};function _g(k){let Te=new q,se=(Kn)=>new w({color:Kn}),We=se(k.skin),Rt=se(k.shirt),Oe=se(k.pants),Bt=se(k.hair),en=se(2763306),Qn=(Kn,ur,hr,pr,xr)=>{let _r=new d(Kn,ur);return _r.position.set(hr,pr,xr),_r.castShadow=!0,_r},ir=new q,tr=new q;tr.position.y=0.86,ir.add(tr),Te.add(ir),tr.add(Qn(new Yn(0.23,0.4,4,10),Rt,0,0.28,0));let fr=new q;fr.position.set(0,0.88,0.02),fr.add(Qn(new ee(0.28,16,12),We,0,0,0),Qn(new ee(0.295,16,10,0,Math.PI*2,0,Math.PI*0.52),Bt,0,0.02,-0.03));for(let Kn of[-0.1,0.1])fr.add(Qn(new ee(0.04,8,6),en,Kn,0,0.255));if(k.cap)fr.add(Qn(new H(0.3,0.3,0.1,14),Rt,0,0.2,0),Qn(new _(0.36,0.04,0.24),Rt,0,0.16,0.3));if(k.bag)tr.add(Qn(new _(0.34,0.42,0.18),se(k.bag),0,0.3,-0.27));tr.add(fr);let sr=(Kn,ur,hr,pr,xr,_r)=>{let Vn=new q;if(Vn.position.set(Kn,ur,0),Vn.add(Qn(new Yn(pr,hr,3,8),xr,0,-hr/2-pr*0.4,0)),_r)Vn.add(Qn(new _(0.15,0.1,0.28),en,0,-hr-pr-0.08,0.06));else Vn.add(Qn(new ee(pr*1.15,8,6),We,0,-hr-pr,0));return Vn},nr=sr(-0.12,0.84,0.62,0.095,Oe,!0),er=sr(0.12,0.84,0.62,0.095,Oe,!0),dr=sr(-0.32,0.5,0.4,0.07,Rt),$n=sr(0.32,0.5,0.4,0.07,Rt);return ir.add(nr,er),tr.add(dr,$n),Te.scale.setScalar(1.2),{g:Te,body:ir,upper:tr,head:fr,legL:nr,legR:er,armL:dr,armR:$n}}function Sg(k){let Te=new q,se=(Qn)=>new w({color:Qn}),We=se(k),Rt=se(2236962),Oe=(Qn,ir,tr,fr)=>{let sr=new e(...Qn),nr=new e(...ir),er=new d(new H(tr,tr,sr.distanceTo(nr),6),fr);er.position.copy(sr).add(nr).multiplyScalar(0.5),er.quaternion.setFromUnitVectors(Bo,nr.clone().sub(sr).normalize()),er.castShadow=!0,Te.add(er)},Bt=[0.56,-0.56].map((Qn)=>{let ir=new q;ir.position.set(0,0.36,Qn);let tr=new d(new hs(0.33,0.035,6,20).rotateY(Math.PI/2),Rt);return tr.castShadow=!0,ir.add(tr,new d(new _(0.02,0.62,0.03),We),new d(new _(0.02,0.03,0.62),We)),Te.add(ir),ir});Oe([0,0.36,-0.56],[0,0.95,-0.22],0.03,We),Oe([0,0.95,-0.22],[0,0.98,0.42],0.03,We),Oe([0,0.45,0.02],[0,0.95,-0.22],0.03,We),Oe([0,0.45,0.02],[0,0.98,0.42],0.03,We),Oe([0,0.36,-0.56],[0,0.45,0.02],0.03,We),Oe([0,0.36,0.56],[0,1.12,0.4],0.03,We),Oe([-0.26,1.12,0.4],[0.26,1.12,0.4],0.025,Rt);let en=new d(new _(0.16,0.06,0.3),Rt);return en.position.set(0,1,-0.24),Te.add(en),Te.scale.setScalar(1.2),{g:Te,wheels:Bt}}var Ho=[];function vf(k,Te,se){let We={skin:Vs.skin[pi(se)%4],shirt:Vs.shirt[se%8],pants:Vs.pants[pi(se+3)%5],hair:Vs.hair[pi(se+7)%4],cap:se%3===1,bag:se%4===0?3497114:0},Rt={id:se,x:k.x,z:k.z,ang:jo()*6.28,mode:Te,v:0,node:k,path:null,i:0,auto:!0,wait:0,ph:jo()*6,dist:0,jit:(jo()-0.5)*1.2,goal:null,person:_g(We),bike:Sg(Vs.shirt[(se+3)%8])};return Rt.grp=new q,Rt.grp.add(Rt.person.g,Rt.bike.g),Ca.add(Rt.grp),Ho.push(Rt),Rt}function cd(k,Te){let{person:se,v:We}=k,Rt=k.mode==="bike",Oe=1-Math.exp(-Te*10);k.bike.g.visible=Rt;let Bt=0,en=0,Qn=0,ir=0,tr=0,fr=0;if(Rt){k.ph+=We*Te*1.5,Bt=0.5,tr=-1,Qn=0.5,fr=-1.05;for(let nr of k.bike.wheels)nr.rotation.x+=We*Te/0.4}else if(We>0.1){let nr=We>2.6;k.ph+=We*Te*(nr?2.3:4.1),Bt=nr?0.95:0.55,en=nr?1:0.5,Qn=nr?0.2:0.03,ir=nr?0.09:0.035,fr=nr?-0.25:0}let sr=Math.sin(k.ph);se.legL.rotation.x+=(tr+sr*Bt-se.legL.rotation.x)*Oe,se.legR.rotation.x+=(tr-sr*Bt-se.legR.rotation.x)*Oe,se.armL.rotation.x+=(fr-sr*en-se.armL.rotation.x)*Oe,se.armR.rotation.x+=(fr+sr*en-se.armR.rotation.x)*Oe,se.upper.rotation.x+=(Qn-se.upper.rotation.x)*Oe,se.head.rotation.x=-se.upper.rotation.x*0.8,se.body.position.y+=((Rt?0.2:Math.abs(sr)*ir)-se.body.position.y)*Oe,se.body.position.z+=((Rt?-0.2:0)-se.body.position.z)*Oe,k.y=ss(k.x,k.z),k.grp.position.set(k.x,k.y,k.z),k.grp.rotation.y=k.ang}function us(k,Te=!1){let se=k[0].index!==null,We=new Set(Object.keys(k[0].attributes)),Rt=new Set(Object.keys(k[0].morphAttributes)),Oe={},Bt={},en=k[0].morphTargetsRelative,Qn=new b;Qn.morphTargetsRelative=en;let ir=0;for(let tr=0;tr<k.length;++tr){let fr=k[tr],sr=0,nr=0;if(se!==(fr.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+tr+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let er in fr.attributes){if(!We.has(er))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+tr+'. All geometries must have compatible attributes; make sure "'+er+'" attribute exists among all geometries, or in none of them.'),null;if(Oe[er]===void 0)Oe[er]=[];Oe[er].push(fr.attributes[er]),sr++}if(sr!==We.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+tr+". Make sure all geometries have the same number of attributes."),null;if(en!==fr.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+tr+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let er in fr.morphAttributes){if(!Rt.has(er))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+tr+".  .morphAttributes must be consistent throughout all geometries."),null;if(fr.morphAttributes[er].length!==k[0].morphAttributes[er].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+tr+'. All geometries must have the same number of morph targets for the "'+er+'" morph attribute.'),null;if(Bt[er]===void 0)Bt[er]=[];Bt[er].push(fr.morphAttributes[er]),nr++}if(nr!==Rt.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+tr+". Make sure all geometries have the same number of morph attributes."),null;if(Te){let er;if(se)er=fr.index.count;else if(fr.attributes.position!==void 0)er=fr.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+tr+". The geometry must have either an index or a position attribute"),null;Qn.addGroup(ir,er,tr),ir+=er}}if(se){let tr=0,fr=[];for(let sr=0;sr<k.length;++sr){let nr=k[sr].index;for(let er=0;er<nr.count;++er)fr.push(nr.getX(er)+tr);tr+=k[sr].attributes.position.count}Qn.setIndex(fr)}for(let tr in Oe){let fr=pd(Oe[tr]);if(!fr)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+tr+" attribute."),null;Qn.setAttribute(tr,fr)}for(let tr in Bt){let fr=Bt[tr][0].length;if(fr===0)continue;Qn.morphAttributes=Qn.morphAttributes||{},Qn.morphAttributes[tr]=[];for(let sr=0;sr<fr;++sr){let nr=[];for(let dr=0;dr<Bt[tr].length;++dr)nr.push(Bt[tr][dr][sr]);let er=pd(nr);if(!er)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+tr+" morphAttribute."),null;Qn.morphAttributes[tr].push(er)}}return Qn}function pd(k){let Te,se,We,Rt=-1,Oe=0;for(let ir=0;ir<k.length;++ir){let tr=k[ir];if(Te===void 0)Te=tr.array.constructor;if(Te!==tr.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(se===void 0)se=tr.itemSize;if(se!==tr.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(We===void 0)We=tr.normalized;if(We!==tr.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let fr=tr.isInterleavedBufferAttribute?f:tr.gpuType;if(Rt===-1)Rt=fr;if(Rt!==fr)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Oe+=tr.count*se}let Bt=new Te(Oe),en=new X(Bt,se,We),Qn=0;for(let ir=0;ir<k.length;++ir){let tr=k[ir];if(tr.isInterleavedBufferAttribute){let fr=Qn/se;for(let sr=0,nr=tr.count;sr<nr;sr++)for(let er=0;er<se;er++){let dr=tr.getComponent(sr,er);en.setComponent(sr+fr,er,dr)}}else Bt.set(tr.array,Qn);Qn+=tr.count*se}if(Rt!==void 0)en.gpuType=Rt;return en}var vg=new Float64Array(1),DM=new Int32Array(vg.buffer);var gi=(k,Te,se,We)=>{k=k.index?k.toNonIndexed():k,k.deleteAttribute("uv");let Rt=k.attributes.position.count,Oe=new Float32Array(Rt*3);for(let Bt=0;Bt<Rt;Bt++)Oe[Bt*3]=Te,Oe[Bt*3+1]=se,Oe[Bt*3+2]=We;return k.setAttribute("color",new X(Oe,3)),k},oo=(k,Te,se,We,Rt,Oe,Bt)=>gi(new _(k,Te,se).translate(We,Rt,Oe),...Bt),Ef=(k,Te,se)=>k.flatMap((We)=>[se,-se].map((Rt)=>gi(new H(Te,Te,0.35,12).rotateX(Math.PI/2).translate(We,Te,Rt),0.07,0.07,0.07))),ps=[1,1,1],di=[0.1,0.14,0.13],Eg=[0.8,0.82,0.8],Sl=[1,1,0.8],vl=[0.9,0.1,0.1],El=(k,Te=1)=>us(k).rotateY(-Math.PI/2).scale(Te,Te,Te),md=()=>El([oo(1.7,2,2.2,2.7,1.6,0,ps),oo(0.1,0.8,1.9,3.56,2.1,0,di),oo(1,0.7,2.24,2.9,2.1,0,di),oo(5,2.3,2.3,-0.8,2.15,0,Eg),oo(6.8,0.3,1.8,0,0.75,0,di),oo(0.08,0.25,1.9,3.57,0.95,0,Sl),oo(0.08,0.25,1.9,-3.32,0.95,0,vl),...Ef([2.5,-1.4,-2.4],0.5,1)]),hd=()=>El([oo(9,2.5,2.4,0,1.75,0,ps),oo(8.3,0.85,2.44,-0.1,2.25,0,di),oo(0.1,1.3,2.1,4.48,2.05,0,di),oo(0.08,0.25,2,4.52,0.85,0,Sl),oo(0.08,0.3,2,-4.52,0.95,0,vl),...Ef([3,-2.8],0.5,1.05)]),xd=()=>El([oo(4.8,0.65,1.8,0,0.75,0,ps),oo(1.3,0.75,1.65,0.85,1.4,0,ps),oo(0.08,0.55,1.5,1.5,1.45,0,di),oo(1,0.45,1.68,0.85,1.5,0,di),oo(2.7,0.14,1.85,-1.1,2.2,0,ps),oo(2.5,0.5,1.7,-1.1,1.35,0,[0.85,0.8,0.7]),...[[0.15,0.85],[0.15,-0.85],[-2.35,0.85],[-2.35,-0.85]].map(([k,Te])=>oo(0.09,1.1,0.09,k,1.65,Te,ps)),oo(0.08,0.2,1.5,2.42,0.8,0,Sl),oo(0.08,0.2,1.5,-2.42,0.8,0,vl),...Ef([1.5,-1.5],0.4,0.85)]);function gd(){let k=new ze;return[[-2.25,0.3],[2.25,0.3],[2.3,0.8],[1.45,0.98],[0.65,1.5],[-1.15,1.5],[-1.95,1.02],[-2.3,0.92]].forEach((Te,se)=>se?k.lineTo(Te[0],Te[1]):k.moveTo(Te[0],Te[1])),El([gi(new cs(k,{depth:1.8,bevelEnabled:!1}).translate(0,0,-0.9),1,1,1),gi(new _(1.7,0.4,1.86).translate(-0.25,1.2,0),...di),gi(new _(0.75,0.05,1.6).rotateZ(-0.58).translate(1.06,1.25,0),...di),gi(new _(0.85,0.05,1.6).rotateZ(0.54).translate(-1.56,1.27,0),...di),gi(new _(0.08,0.2,1.5).translate(2.29,0.66,0),...Sl),gi(new _(0.08,0.18,1.5).translate(-2.29,0.8,0),...vl),...[[1.4,0.9],[1.4,-0.9],[-1.4,0.9],[-1.4,-0.9]].map(([Te,se])=>gi(new H(0.37,0.37,0.3,14).rotateX(Math.PI/2).translate(Te,0.37,se),0.07,0.07,0.07))])}var Td=Bi?22:40,no=[],Ai={car:{n:"รถเก๋ง",geo:gd,share:0.6,len:4.6,half:0.95},truck:{n:"รถบรรทุก",geo:md,share:0.12,len:7,half:1.2,paint:[16777215,4161464,14725692,5934938]},bus:{n:"รถเมล์",geo:hd,share:0.1,len:9.1,half:1.25,paint:[15722450,8369109,15234874]},songthaew:{n:"รถสองแถว",geo:xd,share:0.18,len:4.9,half:0.95,paint:[13120043]}},_d=Object.values(Ai).flatMap((k)=>Array(Math.round(k.share*50)).fill(k)),Mg=(k)=>_d[k*17%_d.length];for(let k of Object.values(Ai))k.used=0,k.mesh=new ke(k.geo(),new w({vertexColors:!0}),Td),k.mesh.frustumCulled=!1,k.mesh.castShadow=!0,Ca.add(k.mesh);var Tg=[16777215,14673121,4872786,13191754,4161464,15722450,10725798,14725692],Ks=(k,Te)=>k.road.one?((k.road.L-1)/2-Te)*xi:(k.road.L-0.5-Te)*xi,bd=mi.filter((k)=>!ji(k.x,k.z,-40)),Sd=bd.filter((k)=>k.car.length),vd=bd.filter((k)=>k.inc);function Ad(k){for(let Te=0;Te<6;Te++){let se=to(k.node,Vo(vd.length?vd:mi),"car");if(se&&se.length>1){k.path=se,k.i=0,k.d=0;return}}k.node=Vo(mi),k.path=null}var Gi=(k)=>{let Te=k.path[k.i],se=k.d/Te.len;k.ux=Te.ux,k.uz=Te.uz,k.ix=Te.a.x+(Te.b.x-Te.a.x)*se+Te.uz*k.off,k.iz=Te.a.z+(Te.b.z-Te.a.z)*se-Te.ux*k.off};for(let k=0;k<Td;k++){let Te={id:k,node:Vo(mi),k:0.7+jo()*0.5,x:0,z:0,ang:0,v:0,lane:0,off:0,path:null,kind:Mg(k),still:0,pushUntil:0,laneAt:0};Te.slot=Te.kind.used++,Te.kind.mesh.setColorAt(Te.slot,new r(Vo(Te.kind.paint||Tg)));for(let se=0;se<30;se++){if(Te.node=Vo(mi),Ad(Te),!Te.path)continue;if(Te.d=jo()*Te.path[0].len,Te.off=Ks(Te.path[0],0),Gi(Te),Te.x=Te.ix,Te.z=Te.iz,Te.ang=Math.atan2(Te.ux,Te.uz),no.every((We)=>Math.hypot(We.x-Te.x,We.z-Te.z)>16))break}no.push(Te)}for(let k of Object.values(Ai))k.mesh.count=k.used;var fo={overtakes:0,laneChanges:0,hits:0,hitPairs:new Set,seconds:0,forced:0,respawns:0,backups:0,trips:0,jams:[],walls:[],log:[],walkSteps:0,inWall:0};function Ed(k,Te,se,We){for(let Rt of no){if(Rt===k||!Rt.path)continue;let Oe=Rt.x-k.x,Bt=Rt.z-k.z,en=Oe*k.ux+Bt*k.uz;if(en<-se||en>We)continue;if(Math.abs(Oe*k.uz-Bt*k.ux-Te)<2.3)return!1}return!0}var bg=0;function Ag(k,Te,se){if(k.id>Te.id)[k,Te]=[Te,k];let We=Te.x-k.x,Rt=Te.z-k.z;return Math.abs(k.ux*Te.ux+k.uz*Te.uz)>0.7?Math.abs(We*k.ux+Rt*k.uz)<(k.kind.len+Te.kind.len)/2-0.3+se&&Math.abs(We*k.uz-Rt*k.ux)<k.kind.half+Te.kind.half-0.25+se:Math.hypot(We,Rt)<2.1+se}function Rg(k,Te){let se=Te.x-k.x,We=Te.z-k.z,Rt=k.kind.len/2-0.25,Oe=k.kind.half-0.2,Bt=Te.kind.len/2-0.25,en=Te.kind.half-0.2,Qn=Math.abs(k.ux*Te.ux+k.uz*Te.uz),ir=Math.abs(k.ux*Te.uz-k.uz*Te.ux);return Math.abs(se*k.ux+We*k.uz)<Rt+Bt*Qn+en*ir&&Math.abs(se*k.uz-We*k.ux)<Oe+Bt*ir+en*Qn&&Math.abs(se*Te.ux+We*Te.uz)<Bt+Rt*Qn+Oe*ir&&Math.abs(se*Te.uz-We*Te.ux)<en+Rt*ir+Oe*Qn}var Rd=(k,Te)=>Ag(k,Te,0.15)||Rg(k,Te);function Mf(k){for(let Te of no)if(Te!==k&&Te.path&&Math.abs(Te.x-k.x)<=14&&Math.abs(Te.z-k.z)<=14&&Rd(k,Te))return Te;return null}var _i=["path","i","d","off","x","z","ix","iz","ux","uz","lane","node","ang","y","passing"],qo={},Ws={};function Tf(k){for(let Te=0;Te<40;Te++){if(k.node=Vo(Sd.length?Sd:mi),k.path=null,Ad(k),!k.path)continue;if(k.lane=0,k.off=Ks(k.path[0],0),k.d=Math.min(1,k.path[0].len/2),Gi(k),k.x=k.ix,k.z=k.iz,k.ang=Math.atan2(k.ux,k.uz),k.v=0,k.passing=null,k.backing=0,k.giveT=0,k.jam=!1,k.stuckT=0,k.odoMark=k.odo||0,no.every((se)=>se===k||!se.path||Math.hypot(se.x-k.x,se.z-k.z)>25))return!0}return!1}var qs=new Map,Ml=new Map,Xs=9,Cg=9;function Md(k,Te,se){for(let We=Te+1,Rt=0;We<k.path.length&&Rt<60;Rt+=k.path[We].len,We++){if(k.path[We].a.box!==se)break;let Oe=k.path[We].b.box===se,Bt=qs.get(k.path[We]);if(Bt){for(let en of Bt)if(en!==k&&en.v<0.6&&(Oe||en.d<12+k.kind.len))return!1}}return!0}function bf(k,Te){bg=Te;let se=(Oe,Bt)=>Oe.sig?fs(Oe,Bt.ph,Te)!=="r":Oe.own===Bt;qs.clear(),Ml.clear();let We=(Oe,Bt,en)=>{let Qn=Ml.get(Oe);if(Qn)Qn.push([Bt,en]);else Ml.set(Oe,[[Bt,en]])};for(let Oe of no){if(!Oe.path)continue;let Bt=Oe.path[Oe.i],en=qs.get(Bt);if(en)en.push(Oe);else qs.set(Bt,[Oe]);let Qn=Bt.a.box;if(Qn&&(Bt.b.box===Qn||Oe.d<Cg)){let ir=Oe.i-1;while(ir>=0&&Oe.path[ir].a.box===Qn)ir--;if(ir>=0)We(Qn,Oe.path[ir],-1)}for(let ir=Oe.i,tr=Bt.len-Oe.d;ir<Oe.path.length&&tr<Xs+2+Oe.v*1.4;ir++,tr+=ir<Oe.path.length?Oe.path[ir].len:0){let fr=Oe.path[ir].b.box;if(fr&&Oe.path[ir].a.box!==fr&&Md(Oe,ir,fr))We(fr,Oe.path[ir],tr)}}for(let[Oe,Bt]of Ml){if(Oe.sig)continue;if(Oe.own&&Bt.some((ir)=>ir[0]===Oe.own&&ir[1]<Xs+3)&&!(Te-Oe.ownAt>14000&&Bt.some((ir)=>ir[0]!==Oe.own)&&!Bt.some((ir)=>ir[0]===Oe.own&&ir[1]<4)))continue;let en=Oe.own,Qn=null;for(let ir of Bt)if((!Qn||ir[1]<Qn[1])&&(ir[0]!==en||Bt.every((tr)=>tr[0]===en)))Qn=ir;Oe.own=Qn[0],Oe.ownAt=Te}for(let Oe of no){if(!Oe.path){if(!Tf(Oe)){Oe.path=null,Oe.kind.mesh.setMatrixAt(Oe.slot,Do.makeScale(0,0,0));continue}}for(let ur of _i)qo[ur]=Oe[ur];if(Oe.odo=Oe.odo||0,Oe.odo-(Oe.odoMark||0)>8)Oe.odoMark=Oe.odo,Oe.stuckT=0,Oe.jamSeen=!1;else if(!(Oe.holdUntil>Te)&&!(Oe.why&&Oe.why.includes("red")&&!Oe.why.includes("boxfull")))Oe.stuckT=(Oe.stuckT||0)+k;if(Oe.jam)Oe.jamSeen=!0;if(Oe.jamT=Oe.jam?(Oe.jamT||0)+k:0,!(Oe.backing>0)&&Oe.jamT>3&&Oe.jamBy&&Oe.jamBy.path){let ur=!1,hr=Oe.id;for(let pr=Oe.jamBy,xr=0;pr&&pr.jam&&xr<6;pr=pr.jamBy,xr++){if(pr===Oe){ur=!0;break}hr=Math.max(hr,pr.id)}if(ur&&hr===Oe.id||Oe.jamT>18)Oe.backing=7,Oe.giveWay=Oe.jamBy,Oe.giveT=6,Oe.jamT=0,Oe.passing=null,fo.backups++}if(Oe.backing>0){let ur=Math.min(2*k,Oe.backing);Oe.backing-=ur,Oe.d-=ur,Oe.v=0,Oe.jam=!1,Oe.still=0;while(Oe.d<0&&Oe.i>0)Oe.i--,Oe.d+=Oe.path[Oe.i].len;if(Oe.d<0)Oe.d=0,Oe.backing=0;Gi(Oe);{let pr=Oe.ix-Oe.x,xr=Oe.iz-Oe.z,_r=Math.hypot(pr,xr),Vn=Math.min(_r,ur*1.5+0.5*k);if(_r>0.000001)Oe.x+=pr/_r*Vn,Oe.z+=xr/_r*Vn}if(Mf(Oe)){for(let pr of _i)Oe[pr]=qo[pr];Oe.backing=0}let hr=Oe.path[Oe.i];Oe.y=gl(hr,Oe.d/hr.len),Do.compose(ho.set(Oe.x,Oe.y,Oe.z),ei.setFromAxisAngle(Bo,Oe.ang),ti.setScalar(1.08)),Oe.kind.mesh.setMatrixAt(Oe.slot,Do);continue}if(Oe.giveT>0)Oe.giveT-=k;let Bt=Oe.path[Oe.i],en=Bt.v*Oe.k,Qn=9+Oe.v*2.2,ir=en,tr=null,fr=1e9,sr=!1;for(let ur of no){if(ur===Oe||!ur.path)continue;let hr=ur.x-Oe.x,pr=ur.z-Oe.z,xr=hr*Oe.ux+pr*Oe.uz;if(Math.abs(hr)<34&&Math.abs(pr)<34){let Mr=Oe.ux*ur.ux+Oe.uz*ur.uz>0.5;if(ur.v>0.5&&(Mr?xr>0&&Math.abs(hr*Oe.uz-pr*Oe.ux)>=1.9:Oe.id>ur.id)&&ur.yieldTo!==Oe)for(let Ar=0.3,Lr=Math.abs(Oe.ux*ur.ux+Oe.uz*ur.uz)<0.6;Ar<=3;Ar+=0.3){let Cr=Math.max(Oe.v,3)*Ar,yr=ur.v*Ar,Or=hr+ur.ux*yr-Oe.ux*Cr,Vr=pr+ur.uz*yr-Oe.uz*Cr;if(Lr?Math.hypot(Or,Vr)<4.6:Math.abs(Or*Oe.uz-Vr*Oe.ux)<Oe.kind.half+ur.kind.half+0.3&&Math.abs(Or*Oe.ux+Vr*Oe.uz)<(Oe.kind.len+ur.kind.len)/2+1){sr=!0,Oe.yieldTo=ur;break}}}{let Mr=Math.abs(hr*Oe.uz-pr*Oe.ux),Ur=(Oe.kind.len+ur.kind.len)/2+2;if((Oe.merging||ur.merging)&&Oe.ux*ur.ux+Oe.uz*ur.uz>0.5&&Mr>=1.2&&Mr<4.2&&Math.abs(xr)<Ur&&(xr>0.05||xr>-0.05&&Oe.id>ur.id))ir=Math.min(ir,Math.max(0,ur.v-2.5)),Oe.held=!0}if(xr<=0||xr>Qn+8)continue;let _r=Math.abs(hr*Oe.uz-pr*Oe.ux),Vn=xr-(Oe.kind.len+ur.kind.len)/2;if(Oe.ux*ur.ux+Oe.uz*ur.uz>0.5){if(_r<1.9&&Vn<fr&&xr<Qn+ur.kind.len/2)tr=ur,fr=Vn}else if(ur.v>0.5&&Vn<5&&_r<2.4&&!(ur.yieldTo===Oe&&Oe.id<ur.id))sr=!0,Oe.yieldTo=ur}if(!sr)Oe.yieldTo=null;for(let ur=0,hr=-Oe.d;ur<3&&Oe.i+ur<Oe.path.length&&hr<Qn+6;hr+=Oe.path[Oe.i+ur].len,ur++){let pr=qs.get(Oe.path[Oe.i+ur]);if(!pr)continue;for(let xr of pr){if(xr===Oe||ur===0&&xr.d<=Oe.d)continue;if(Math.abs(xr.lane-Oe.lane)>0&&ur===0&&Math.abs(xr.off-Oe.off)>2)continue;let _r=hr+xr.d-(Oe.kind.len+xr.kind.len)/2;if(_r<fr&&_r<Qn)tr=xr,fr=_r}}{let ur=Oe.path[Oe.i+1];if(ur&&Bt.len-Oe.d<45&&Oe.lane>ur.road.L-1)Oe.lane=ur.road.L-1}if(tr){let ur=tr.v<en-0.8,hr=Bt.road.L;if(ur&&hr>1&&Oe.lane<hr-1&&Te-Oe.laneAt>2500&&Ed(Oe,-xi,8,Qn+6))Oe.lane++,Oe.laneAt=Te,Oe.passing=tr,fo.laneChanges++;else ir=Math.min(ir,fr<2.5?0:tr.v+(fr-5)*0.7)}else if(Oe.lane>0&&Te-Oe.laneAt>4000&&Ed(Oe,xi,9,22))Oe.lane--,Oe.laneAt=Te,fo.laneChanges++;if(Oe.passing){let ur=Oe.passing;if((ur.x-Oe.x)*Oe.ux+(ur.z-Oe.z)*Oe.uz<-(Oe.kind.len+ur.kind.len)/2)fo.overtakes++,Oe.passing=null;else if(Te-Oe.laneAt>25000)Oe.passing=null}if(sr)ir=0;if(Oe.giveT>0&&Oe.giveWay&&Oe.giveWay.path&&Math.hypot(Oe.giveWay.x-Oe.x,Oe.giveWay.z-Oe.z)<16)ir=0,Oe.held=!0;for(let ur=Oe.i,hr=Bt.len-Oe.d;ur<Oe.path.length&&hr<Xs+2+Oe.v*1.4;ur++,hr+=ur<Oe.path.length?Oe.path[ur].len:0){let pr=Oe.path[ur].b.box;if(!pr||Oe.path[ur].a.box===pr)continue;if(se(pr,Oe.path[ur])&&(hr<=2||Md(Oe,ur,pr)))continue;if(hr>Xs-3)ir=Math.min(ir,Math.max(0,hr-Xs)*0.9),Oe.held=!0,Oe.heldBy=(pr.sig?"red":"turn")+(se(pr,Oe.path[ur])?"-boxfull":"");break}for(let ur of Ho){if(ur===Fr.rider)continue;let hr=ur.x-Oe.x,pr=ur.z-Oe.z,xr=hr*Oe.ux+pr*Oe.uz;if(xr<0||xr>Oe.kind.len/2+4+Oe.v*0.9)continue;if(Math.abs(hr*Oe.uz-pr*Oe.ux)<Oe.kind.half+0.9)ir=0}if(Oe.holdUntil>Te)ir=0;if(Oe.why=(Oe.held?"held ":"")+(sr?"yield ":"")+(Oe.giveT>0?"give ":"")+(tr&&ir<0.5?"lead ":"")+(Oe.jam?"jam ":"")+(Oe.heldBy||""),Oe.heldBy="",Oe.v+=Fa(ir-Oe.v,-10*k,2.6*k),Oe.v<0)Oe.v=0;if(Oe.still=Oe.v<0.3&&(Oe.jam||!Oe.held&&sr)?Oe.still+k:0,Oe.wasHeld=Oe.held,Oe.held=!1,Oe.wasJam=Oe.jam,Oe.jam=!1,Oe.stuckT>(Oe.jamSeen?40:100)){Oe.stuckT=0,Oe.jamSeen=!1,fo.respawns++,fo.jams.push([Math.round(Oe.x),Math.round(Oe.z),Oe.path[Oe.i].road.n||Oe.path[Oe.i].road.k,(sr?"yield ":"")+(Oe.brake?"brake ":"")+(Oe.wasJam?"guard":""),Oe.kind.n,Oe.jamBy&&Oe.jamBy.path?"by "+Oe.jamBy.kind.n+" dot"+(Oe.ux*Oe.jamBy.ux+Oe.uz*Oe.jamBy.uz).toFixed(1)+" v"+Oe.jamBy.v.toFixed(1)+(Oe.jamBy.wasJam?" jam":"")+(Oe.jamBy.wasHeld?" held":"")+(Oe.jamBy.path[Oe.jamBy.i]===Oe.path[Oe.i]?" same-edge":" on "+(Oe.jamBy.path[Oe.jamBy.i].road.n||Oe.jamBy.path[Oe.jamBy.i].road.k))+" d"+Math.round(Oe.d)+"/"+Math.round(Oe.path[Oe.i].len)+" od"+Math.round(Oe.jamBy.d)+"/"+Math.round(Oe.jamBy.path[Oe.jamBy.i].len)+" lanes"+Oe.lane+Oe.jamBy.lane:Oe.yieldTo?Math.round(Math.hypot(Oe.yieldTo.x-Oe.x,Oe.yieldTo.z-Oe.z))+"m "+(Oe.yieldTo.still>5?"other stuck":"other v"+Oe.yieldTo.v.toFixed(1)):"",!!Oe.path[Oe.i].b.sig]);for(let ur of _i)qo[ur]=Oe[ur];if(!Tf(Oe))for(let ur of _i)Oe[ur]=qo[ur];continue}Oe.brake=!1;let nr=Oe.v*k,er=nr;while(nr>0&&Oe.path){let ur=Oe.path[Oe.i],hr=ur.len-Oe.d;if(nr<hr)Oe.d+=nr,nr=0;else if(nr-=hr,Oe.d=0,Oe.node=ur.b,++Oe.i>=Oe.path.length){if(!Tf(Oe))for(let pr of _i)Oe[pr]=qo[pr];fo.trips++,nr=0;break}else Oe.lane=Math.min(Oe.lane,Oe.path[Oe.i].road.L-1)}let dr=Oe.path[Oe.i],$n=Ks(dr,Math.min(Oe.lane,dr.road.L-1));Oe.merging=Math.abs($n-Oe.off)>0.3,Oe.off+=Fa($n-Oe.off,-2.2*k,2.2*k),Gi(Oe);{let ur=Oe.ix-Oe.x,hr=Oe.iz-Oe.z,pr=Math.hypot(ur,hr),xr=Oe.brake?0:Math.min(pr,Oe.v*k*2.4+1.5*k);if(pr>40)Oe.x=Oe.ix,Oe.z=Oe.iz;else if(pr>0.000001)Oe.x+=ur/pr*xr,Oe.z+=hr/pr*xr}Oe.ang+=Wo(Math.atan2(Oe.ux,Oe.uz)-Oe.ang)*Math.min(1,k*7);let Kn=Mf(Oe);if(!Kn)Oe.odo+=er;if(Kn){let ur=Math.hypot(Kn.x-Oe.x,Kn.z-Oe.z);for(let hr of _i)Ws[hr]=Oe[hr],Oe[hr]=qo[hr];if(Rd(Oe,Kn)&&ur>Math.hypot(Kn.x-Oe.x,Kn.z-Oe.z))for(let hr of _i)Oe[hr]=Ws[hr];else{for(let xr of _i)Oe[xr]=Ws[xr];Oe.off=qo.off,Gi(Oe);let hr=(Ws.x-qo.x)*Oe.ux+(Ws.z-qo.z)*Oe.uz;Oe.x=qo.x+Oe.ux*Math.max(0,hr),Oe.z=qo.z+Oe.uz*Math.max(0,hr);let pr=hr>0.001?Mf(Oe):Kn;if(pr){for(let xr of _i)Oe[xr]=qo[xr];Oe.v=0,Oe.jam=!0,Oe.jamBy=pr}}}{let ur=Oe.path[Oe.i];Oe.y=gl(ur,Oe.d/ur.len)}Do.compose(ho.set(Oe.x,Oe.y,Oe.z),ei.setFromAxisAngle(Bo,Oe.ang),ti.setScalar(1.08)),Oe.kind.mesh.setMatrixAt(Oe.slot,Do)}for(let Oe of Object.values(Ai))Oe.mesh.instanceMatrix.needsUpdate=!0;fo.seconds+=k;let Rt=new Set;for(let Oe=0;Oe<no.length;Oe++)for(let Bt=Oe+1;Bt<no.length;Bt++){let en=no[Oe],Qn=no[Bt];if(!en.path||!Qn.path)continue;let ir=Qn.x-en.x,tr=Qn.z-en.z;if(Math.abs(ir)>12||Math.abs(tr)>12)continue;let fr=Math.abs(en.ux*Qn.ux+en.uz*Qn.uz)>0.7;if(fr?Math.abs(ir*en.ux+tr*en.uz)<(en.kind.len+Qn.kind.len)/2-0.3&&Math.abs(ir*en.uz-tr*en.ux)<en.kind.half+Qn.kind.half-0.25:Math.hypot(ir,tr)<2.1){let nr=Oe+"-"+Bt;if(Rt.add(nr),!fo.hitPairs.has(nr))fo.hits++,fo.log.push([en.ux*Qn.ux+en.uz*Qn.uz>0.7?"same":fr?"opposite":"cross",en.path[en.i]===Qn.path[Qn.i]?"one edge":"two edges",Math.round(en.x),Math.round(en.z),en.path[en.i].road.n||en.path[en.i].road.k,Qn.path[Qn.i].road.n||Qn.path[Qn.i].road.k,en.lane,Qn.lane,+en.v.toFixed(1),+Qn.v.toFixed(1),en.jam+"/"+Qn.jam,en.kind.n+"/"+Qn.kind.n,Math.round(en.d)+"/"+Math.round(en.path[en.i].len)+" "+Math.round(Qn.d)+"/"+Math.round(Qn.path[Qn.i].len),en.brake+"/"+Qn.brake])}}fo.hitPairs=Rt}var Af=(k)=>{let Te=new ze;return k.forEach((se,We)=>We?Te.lineTo(se[0],-se[1]):Te.moveTo(se[0],-se[1])),Te},Cd=(k)=>new T({color:k,side:p,depthWrite:!1,depthTest:!1});function Ys(k,Te,se){let We=[];for(let Bt of k)if(Bt.length>2)try{We.push(new qe(Af(Bt)))}catch{}if(!We.length)return;let Rt=us(We);Rt.rotateX(-Math.PI/2);let Oe=new d(Rt,Cd(Te));Oe.renderOrder=se-30,Ca.add(Oe)}var Ri=(k,Te,se,We,Rt,Oe)=>{let Bt=Math.hypot(We-Te,Rt-se);if(!Bt)return;let en=-(Rt-se)/Bt*Oe,Qn=(We-Te)/Bt*Oe;k.push(Te+en,0,se+Qn,We+en,0,Rt+Qn,We-en,0,Rt-Qn,Te+en,0,se+Qn,We-en,0,Rt-Qn,Te-en,0,se-Qn)};function ni(k,Te,se){if(!k.length)return null;let We=new b;We.setAttribute("position",new c(k,3));let Rt=new d(We,Cd(Te));return Rt.renderOrder=se-30,Rt.frustumCulled=!1,Ca.add(Rt),Rt}function zi(k,Te,se,We=0){let Rt=[];for(let Oe of k){let Bt=Oe.w/2+We;for(let en=0;en<Oe.p.length-1;en++){let[Qn,ir]=Oe.p[en],[tr,fr]=Oe.p[en+1],sr=Math.hypot(tr-Qn,fr-ir);if(!sr)continue;let nr=(tr-Qn)/sr*Bt*0.45,er=(fr-ir)/sr*Bt*0.45;Ri(Rt,Qn-nr,ir-er,tr+nr,fr+er,Bt)}}return ni(Rt,Te,se)}function Zs(k,Te,se,We,Rt,Oe){let Bt=0,en=We+Rt;for(let Qn=0;Qn<Te.length-1;Qn++){let[ir,tr]=Te[Qn],[fr,sr]=Te[Qn+1],nr=Math.hypot(fr-ir,sr-tr);if(!nr)continue;let er=(fr-ir)/nr,dr=(sr-tr)/nr,$n=ir+dr*se,Kn=tr-er*se;for(let ur=0;ur<nr;){let hr=Bt<We,pr=Math.min(nr-ur,(hr?We:en)-Bt);if(hr)Ri(k,$n+er*ur,Kn+dr*ur,$n+er*(ur+pr),Kn+dr*(ur+pr),Oe);ur+=pr,Bt=(Bt+pr)%en}}}var wd=new Map;{let k=[15985367,16183783,15326403,15917001,14674140,14542574,15784403,15131354,16447214,15390648].map((dr)=>new r(dr)),Te=[12170410,11117466,12761517,10133667,11563098,9409935].map((dr)=>new r(dr)),se=new r(16511452),We=new r(13129003),Rt=[],Oe=[],Bt=[],en=[],Qn=[];ma.buildings.forEach((dr,$n)=>{let Kn=dr.p;if(Kn.length<3)return;let ur=0;for(let Lr=0,Cr=Kn.length-1;Lr<Kn.length;Cr=Lr++)ur+=Kn[Cr][0]*Kn[Lr][1]-Kn[Lr][0]*Kn[Cr][1];if(ur<0)Kn=Kn.slice().reverse();let hr=pi($n),pr=dr.h||(dr.t?12:dr.k==="h"?6.4:dr.k==="r"?3.6:dr.k==="a"?19.2:3.2*(2+hr%3));dr.hh=pr;let xr=dr.t?se:k[hr%k.length],_r=dr.t?We:Te[(hr>>>5)%Te.length],Vn=Math.max(1,Math.round(pr/3.2));for(let Lr=0;Lr<Kn.length;Lr++){let Cr=Kn[Lr],yr=Kn[(Lr+1)%Kn.length],Or=yr[0]-Cr[0],Vr=yr[1]-Cr[1],wr=Math.hypot(Or,Vr);if(wr<0.05)continue;let Yr=Vr/wr,Hr=-Or/wr,Wr=wr<2.2?0.14:Math.max(1,Math.round(wr/3.2)),_a=[[Cr,0,0,0],[Cr,pr,0,Vn],[yr,pr,Wr,Vn],[Cr,0,0,0],[yr,pr,Wr,Vn],[yr,0,Wr,0]];for(let[ca,Gr,qr,ua]of _a)Rt.push(ca[0],Gr,ca[1]),Oe.push(Yr,0,Hr),Bt.push(qr,ua),en.push(xr.r,xr.g,xr.b)}try{let Lr=new qe(Af(Kn));Lr.rotateX(-Math.PI/2),Lr.translate(0,pr,0),Lr.deleteAttribute("uv");let Cr=new Float32Array(Lr.attributes.position.count*3);for(let yr=0;yr<Cr.length;yr+=3)Cr[yr]=_r.r,Cr[yr+1]=_r.g,Cr[yr+2]=_r.b;Lr.setAttribute("color",new X(Cr,3)),Qn.push(Lr)}catch{}let mr=1e9,Mr=-1e9,Ur=1e9,Ar=-1e9;for(let Lr of Kn)mr=Math.min(mr,Lr[0]),Mr=Math.max(Mr,Lr[0]),Ur=Math.min(Ur,Lr[1]),Ar=Math.max(Ar,Lr[1]);hf(wd,mr,Ur,Mr,Ar,dr)});let ir=document.createElement("canvas");ir.width=ir.height=128;let tr=ir.getContext("2d");tr.fillStyle="#fff",tr.fillRect(0,0,128,128),tr.fillStyle="#d9d5cc",tr.fillRect(0,122,128,6),tr.fillStyle="#e9e6de",tr.fillRect(26,28,76,72),tr.fillStyle="#56687a",tr.fillRect(31,33,66,62),tr.fillStyle="#7d8fa1",tr.fillRect(31,33,66,20),tr.fillStyle="#e9e6de",tr.fillRect(62,33,4,62);let fr=new xs(ir);fr.wrapS=fr.wrapT=Ae,fr.colorSpace=Et,fr.anisotropy=4;let sr=new b;sr.setAttribute("position",new c(Rt,3)),sr.setAttribute("normal",new c(Oe,3)),sr.setAttribute("uv",new c(Bt,2)),sr.setAttribute("color",new c(en,3));let nr=new d(sr,new w({map:fr,vertexColors:!0,side:p})),er=new d(us(Qn),new w({vertexColors:!0}));for(let dr of[nr,er])dr.castShadow=dr.receiveShadow=!0,dr.frustumCulled=!1,Ca.add(dr)}function Uo(k,Te){let se=wd.get(Qo(k)*1000+Qo(Te));if(!se)return null;for(let We of se)if(Ku(k,Te,We.p))return We;return null}function ri(k,Te){let se=za(k,Te,24,lo,(We,Rt)=>Rt-We.road.w/2);if(!se)return!1;if(se.d<=1.6)return!0;return se.d-se.seg.road.w/2<=3.2&&!Uo(k,Te)}var wg=["l-me","l-go","l-mkt","l-key","l-gate","l-road"],Rf=new Map,Pd=[];function Ci(k,Te,se,We,Rt,Oe){let Bt=document.createElement("div");Bt.className=Te,Bt.textContent=k;let en=new pf(Bt);if(en.position.set(se,We,Rt),en.userData.lim=Oe,Ca.add(en),Oe)Pd.push(en);return en}for(let k of ma.places){let Te=k.n==="ตลาดนางเลิ้ง",se=k.k==="ours";Ci(k.n,se?"l-gate l-key l-mkt l-ours":Te?"l-gate l-key l-mkt":"l-gate",k.at[0],se?(Uo(k.at[0],k.at[1])?.hh||6)+4:Te?17:k.k==="bridge"?7:15,k.at[1],Te||se?5000:650)}var Tl=(k,Te,se,We)=>{let Rt=new Map;for(let Oe of k)if(Oe.n)Rt.set(Oe.n,(Rt.get(Oe.n)||[]).concat(Oe.p));for(let[Oe,Bt]of Rt){let en=Bt.reduce((tr,fr)=>tr+fr[0],0)/Bt.length,Qn=Bt.reduce((tr,fr)=>tr+fr[1],0)/Bt.length,ir=Bt.reduce((tr,fr)=>Math.hypot(fr[0]-en,fr[1]-Qn)<Math.hypot(tr[0]-en,tr[1]-Qn)?fr:tr);if(ji(ir[0],ir[1],-40))Ci(Oe,Te,ir[0],se,ir[1],We)}},Ld=/^คลอง(ผดุงกรุงเกษม|มหานาค)$/,yd=[...ma.canals,...ma.water].filter((k)=>/^คลอง/.test(k.n));Tl(yd.filter((k)=>Ld.test(k.n)),"l-gate l-key l-water",4,2500);Tl(yd.filter((k)=>!Ld.test(k.n)),"l-gate l-water",4,500);Tl(ui.filter((k)=>hi.test(k.k)&&!/_link$/.test(k.k)),"l-road",5,1300);Tl(ma.roads.filter((k)=>!hi.test(k.k)),"l-road l-soi",4,300);var Cf=-1e9;function Dd(k){if(k-Cf<200&&k>=Cf)return;Cf=k;let Te=[],se=Ti.domElement.clientWidth,We=Ti.domElement.clientHeight,Rt=ta.view==="map"?1:0.4;for(let Bt of Pd)Bt.visible=eo.position.distanceTo(Bt.position)<Bt.userData.lim*(Bt.userData.lim>2000?1:Rt);Ca.traverseVisible((Bt)=>{if(!Bt.isCSS2DObject)return;let en=Bt.element;if(ho.setFromMatrixPosition(Bt.matrixWorld).project(eo),ho.z>1||Math.abs(ho.x)>1.1||Math.abs(ho.y)>1.1)return;if(ta.view!=="map"&&!en.classList.contains("l-me")&&!en.classList.contains("l-go")&&!en.classList.contains("l-ours")){let sr=eo.position,nr=ki.setFromMatrixPosition(Bt.matrixWorld),er=!1;for(let dr=1;dr<16&&!er;dr++){let $n=dr/16,Kn=Uo(sr.x+(nr.x-sr.x)*$n,sr.z+(nr.z-sr.z)*$n);if(Kn&&sr.y+(nr.y-sr.y)*$n<Kn.hh)er=!0}if(er){en.classList.add("hid");return}}let Qn=en.className.replace(" hid","")+"|"+en.textContent.length+"|"+innerWidth;if(!Rf.has(Qn)&&en.offsetWidth)Rf.set(Qn,[en.offsetWidth,en.offsetHeight]);let[ir,tr]=Rf.get(Qn)||[70,22],fr=wg.findIndex((sr)=>en.classList.contains(sr));Te.push({el:en,w:ir,h:tr,rank:fr<0?9:fr,x:ho.x*se/2,y:-ho.y*We/2,far:ho.z})}),Te.sort((Bt,en)=>Bt.rank-en.rank||Bt.far-en.far);let Oe=[];for(let Bt of Te){let en=Oe.some((Qn)=>Math.abs(Qn.x-Bt.x)<(Qn.w+Bt.w)/2+3&&Math.abs(Qn.y-Bt.y)<(Qn.h+Bt.h)/2+3);if(Bt.el.classList.toggle("hid",en),!en)Oe.push(Bt)}}var wi=new d(new It(1.3,1.9,32).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.9,depthWrite:!1,depthTest:!1,side:p}));wi.renderOrder=-1;wi.visible=!1;Ca.add(wi);var $s=Ci("","l-go",0,4,0);$s.visible=!1;var ms=new d(new It(0.75,1,32).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:p}));ms.renderOrder=-1;Ca.add(ms);var gs=Ci("ตัวเรา","l-me",0,0,0);var bl=0,vo=(k)=>{let Te=Ua("#toast");Te.textContent=k,Te.hidden=!1,bl=performance.now()+3200};function Ud(k){if(bl&&k>bl)Ua("#toast").hidden=!0,bl=0}var Pi=[],Er,$a,Vi=(k)=>Math.hypot(k.x-$a.node.x,k.z-$a.node.z)<6,js=null,wf=null;function Nd(k){Er=k}function ko(k,Te,se){if(k.path=Te&&Te.length?Te:null,k.i=0,k.goal=k.path?se||null:null,k===Er)Pf()}function Pf(){Lf();let k=Er.path&&Er.path[Er.path.length-1];if(wi.visible=$s.visible=!!k,k)wi.position.set(k.b.x,0,k.b.z),$s.position.set(k.b.x,4.5,k.b.z),$s.element.textContent=Er.goal?"ไป "+Er.goal:"ไปตรงนี้"}function Lf(){if(wf=Er.path,js)Ca.remove(js),js.geometry.dispose(),js=null;if(!Er.path)return;let k=[];for(let Te of Er.path.slice(Er.i))Ri(k,Te.a.x,Te.a.z,Te.b.x,Te.b.z,0.35);js=ni(k,2850281,29)}function Qs(){let k=Pi.filter((Te)=>Math.hypot(Te.node.x-$a.node.x,Te.node.z-$a.node.z)>250);for(let Te=0;Te<8&&k.length;Te++){let se=Vo(k),We=to(se.node,$a.node,Er.mode==="bike"?"bike":"walk");if(!We||!We.length)continue;return Er.x=se.node.x,Er.z=se.node.z,Er.node=se.node,Er.ang=Math.atan2(We[0].ux,We[0].uz),Er.auto=!0,ko(Er,We,$a.n),vo(`รอบใหม่ เริ่มจาก ${se.n}`)}}function Li(k){if(k===Er){if(Vi(k))return Qs();let Te=to(k.node,$a.node,k.mode==="bike"?"bike":"walk");if(Te&&Te.length)return ko(k,Te,$a.n)}for(let Te=0;Te<5;Te++){let se=k===Er&&Pi.length?Vo(Pi):null,We=se?se.node:Vo(Hs);if(We===k.node)continue;let Rt=to(k.node,We,k.mode==="bike"?"bike":"walk");if(Rt&&Rt.length>1&&(k===Er||Xo(Rt)<900))return ko(k,Rt,se&&se.n)}}function Si(k,Te,se){let We=Co(k,Te);if(Er.node=Co(Er.x,Er.z),We===Er.node)return vo(se?"อยู่ที่ "+se+" แล้ว":"อยู่ตรงนี้แล้ว");let Rt=to(Er.node,We,Er.mode==="bike"?"bike":"walk");if(!Rt)return vo("ไปตรงนั้นไม่ได้ ไม่มีทางเดินในแผนที่");Er.auto=!0,yi(!1),ko(Er,Rt,se),vo(`${se?"ไป "+se:"ไปตรงนั้น"} · ${Math.round(Xo(Rt))} ม.`)}function yi(k){ta.tour=k;let Te=Ua("#tour");if(Te.classList.toggle("on",k),Te.setAttribute("aria-pressed",String(k)),k){if(Er.auto=!0,Er.node=Co(Er.x,Er.z),!Er.path)Li(Er)}}{let k=new Set;for(let tr of ma.places){if(Math.hypot(tr.at[0],tr.at[1])>620)continue;let fr=za(tr.at[0],tr.at[1],90,lo);if(!fr)continue;let sr=Math.hypot(fr.seg.a.x-tr.at[0],fr.seg.a.z-tr.at[1])<Math.hypot(fr.seg.b.x-tr.at[0],fr.seg.b.z-tr.at[1])?fr.seg.a:fr.seg.b;if(!k.has(sr))k.add(sr),Pi.push({n:tr.n,k:tr.k,node:sr,at:tr.at})}let Te=ma.places.find((tr)=>tr.k==="ours"),se=za(Te.at[0],Te.at[1],120,lo).seg,We=(tr)=>Math.hypot(tr.x-Te.at[0],tr.z-Te.at[1]);$a={n:Te.n,k:Te.k,at:Te.at,node:We(se.a)<We(se.b)?se.a:se.b};let Rt=za(-6,-34,120,(tr)=>lo(tr)&&tr.road.n==="ถนนนครสวรรค์")||za(0,0,120,lo),Oe=vf(Rt.seg.a,"walk",0);Oe.x=Rt.x+Rt.seg.uz*(Rt.seg.road.w/2+1.3),Oe.z=Rt.z-Rt.seg.ux*(Rt.seg.road.w/2+1.3);let Bt=Hs.filter((tr)=>Math.hypot(tr.x-Oe.x,tr.z-Oe.z)<420),en=["walk","bike","walk","run","walk","bike","walk"],Qn=ma.transit?.stations?.find((tr)=>tr.k==="subway"&&tr.n.includes("หัวลำโพง")),ir=Qn?Hs.filter((tr)=>Math.hypot(tr.x-Qn.at[0],tr.z-Qn.at[1])<260):[];for(let tr=1;tr<(Bi?10:17);tr++)vf(Vo(tr%3===2&&ir.length?ir:Bt),en[tr%en.length],tr);Er=Oe}var Js=Er.ang;function Ss(k){Js=k}function Al(k){if(Er&&Er!==k){if(Er.auto=!0,Er.person.g.visible=!0,!Er.path)Er.node=Co(Er.x,Er.z),Li(Er)}if(Nd(k),ta.tour&&k.auto&&!Vi(k))k.node=Co(k.x,k.z),Li(k);if(k.dist=0,ta.car=null,Js=k.ang,ta.view==="car")ta.view="follow";wo(ta.view),Pf(),vi()}function vi(){for(let k of document.querySelectorAll("#modes button[data-mode]"))k.classList.toggle("on",k.dataset.mode===Er.mode);for(let k of document.querySelectorAll("#views button"))k.classList.toggle("on",k.dataset.view===ta.view);for(let k of document.querySelectorAll("#speed button"))k.classList.toggle("on",+k.dataset.speed===ta.speed)}var yf={follow:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(k,Te)=>Ka.set(-k*9.5,3.6,-Te*9.5)},eye:{min:0.4,max:0.4,lo:0.25,hi:0.66,y:2.02,off:(k,Te)=>Ka.set(-k*0.4,0.02,-Te*0.4)},map:{min:90,max:1700,lo:0.02,hi:0.47,y:0,off:()=>Ka.set(110,400,300)},car:{min:12,max:500,lo:0.02,hi:0.488,y:1.4,off:()=>Ka.set(0,54,36)},drone:{min:8,max:300,lo:0.02,hi:0.488,y:1.4,off:()=>Ka.set(0,42,26)}};function wo(k){ta.view=k,ta.settle=1.4;let Te=yf[k];if(Ga.minDistance=Te.min,Ga.maxDistance=Te.max,Ga.minPolarAngle=Math.PI*Te.lo,Ga.maxPolarAngle=Math.PI*Te.hi,Ga.enableZoom=k!=="eye",Ga.rotateSpeed=k==="eye"?-0.45:0.9,k!=="car")ta.car=null;for(let se of Ho){let We=k==="eye"&&se===Er||se===Fr.rider;se.person.g.visible=!We,se.bike.g.traverse((Rt)=>{if(Rt.isMesh)Rt.visible=!We})}vi()}function Rl(k){ta.car=k,Js=k.ang,wo("car"),vo(`โดรนตาม${k.kind.n}คันนี้ (รถสมมติ)`)}for(let k of document.querySelectorAll("#views button"))k.onclick=()=>wo(k.dataset.view);var ci=ma.transit||{},Na=ci.bus;{let k=(Te,se,We,Rt)=>{let Oe=[];for(let Bt of Te)for(let en=0;en+1<Bt.length;en++)Ri(Oe,Bt[en][0],Bt[en][1],Bt[en+1][0],Bt[en+1][1],We);if(Oe.length)ni(Oe,se,Rt)};if(k(ci.rail||[],7036239,0.5,26),k(ci.subway||[],1986460,0.9,27),Na)k([Na.line],15764004,0.7,28),Na.stops.forEach((Te,se)=>Ci(`ป้ายสาย ${Na.ref}${Te.n?" · "+Te.n:""}`,"l-bus",Te.at[0],4.2,Te.at[1],se===0||se===Na.stops.length-1?900:260));for(let Te of ci.piers||[])Ci(Te.n,"l-pier",Te.at[0],3.2,Te.at[1],260)}function Pg(){if(!Na||Na.stops.length<2)return!1;let k=(dr,$n)=>{let Kn=null,ur=1000000000000000000;for(let hr of mi){let pr=(hr.x-dr)**2+(hr.z-$n)**2;if(pr<ur)ur=pr,Kn=hr}return Kn},Te=[];for(let dr of Na.line){let $n=k(dr[0],dr[1]);if(Te[Te.length-1]!==$n)Te.push($n)}let se=[];for(let dr=0;dr+1<Te.length;dr++){let $n=Te[dr].car.find((ur)=>ur.b===Te[dr+1]),Kn=$n?[$n]:to(Te[dr],Te[dr+1],"car");if(!Kn)return!1;se.push(...Kn)}if(!se.length)return!1;Fr.path=se,Fr.cum=[0];for(let dr of se)Fr.cum.push(Fr.cum[Fr.cum.length-1]+dr.len);Fr.total=Fr.cum[se.length],Fr.bus=no.find((dr)=>dr.kind===Ai.bus)||no[0];let We=(ci.stations||[]).find((dr)=>dr.k==="subway"&&dr.n.includes("หัวลำโพง")),Rt=Na.stops[0],Oe=Na.stops[Na.stops.length-1],Bt=ma.places.find((dr)=>dr.k==="ours");if(!We||!Bt)return!1;let en=(dr)=>{let $n=za(dr[0],dr[1],120,lo);return $n?Math.hypot($n.seg.a.x-dr[0],$n.seg.a.z-dr[1])<Math.hypot($n.seg.b.x-dr[0],$n.seg.b.z-dr[1])?$n.seg.a:$n.seg.b:Co(dr[0],dr[1])},Qn=en(Rt.at),ir=(dr)=>{let $n=to(en(dr),Qn,"walk");return $n?Xo($n):1/0},tr=(ci.exits||[]).filter((dr)=>Math.hypot(dr.at[0]-We.at[0],dr.at[1]-We.at[1])<300).map((dr)=>({x:dr,m:ir(dr.at)})).sort((dr,$n)=>dr.m-$n.m)[0]?.x||We;Object.assign(Fr,{from:en(tr.at),board:en(Rt.at),off:en(Oe.at),shop:en(Bt.at),exit:tr,a:Rt,b:Oe,shopName:Bt.n});let fr=to(Fr.from,Fr.board,"walk"),sr=Fr.off===Fr.shop?[]:to(Fr.off,Fr.shop,"walk");if(!fr||!sr)return!1;Fr.w1=Math.round(Xo(fr)),Fr.w2=Math.round(Xo(sr));let nr=to(Fr.from,Fr.shop,"walk");Fr.walkAll=nr?Math.round(Xo(nr)):0;let er=fr.find((dr)=>!Uo(dr.b.x,dr.b.z)&&!Uo((dr.a.x+dr.b.x)/2,(dr.a.z+dr.b.z)/2));if(er)Fr.from=er.b;return!0}var el=Pg(),vs=(k)=>{Fr.steps.forEach((Te,se)=>Te.classList.toggle("on",se===k))};function Lg(){let k=Fr.bus,Te=Fr.path[0],se=Math.min(1,Te.len/2),We=Ks(Te,0),Rt=Te.a.x+Te.ux*se+Te.uz*We,Oe=Te.a.z+Te.uz*se-Te.ux*We;if(no.some((Bt)=>Bt!==k&&Bt.path&&Math.hypot(Bt.x-Rt,Bt.z-Oe)<14))return!1;return Object.assign(k,{path:Fr.path,i:0,d:se,lane:0,off:We,node:Te.a,v:0,passing:null,backing:0,giveT:0,jam:!1,stuckT:0,odoMark:k.odo||0}),Gi(k),k.x=k.ix,k.z=k.iz,k.ang=Math.atan2(k.ux,k.uz),k.kind.mesh.setColorAt(k.slot,new r(16773320)),k.kind.mesh.instanceColor.needsUpdate=!0,!0}function Cl(k,Te,se){let We=Fr.rider||Er,Rt=za(k,Te,120,lo),Oe=Rt?Math.hypot(Rt.seg.a.x-k,Rt.seg.a.z-Te)<Math.hypot(Rt.seg.b.x-k,Rt.seg.b.z-Te)?Rt.seg.a:Rt.seg.b:Co(k,Te);if(We.x=Oe.x,We.z=Oe.z,We.node=Oe,Fr.rider=null,gs.element.textContent="ตัวเรา",wo(ta.car===Fr.bus||ta.view==="car"?"drone":ta.view),se)se()}function tl(){if(!el||!Na)return vo("ยังหาเส้นทางขนส่งสาธารณะจากแผนที่ไม่ได้");if(Fr.rider)Cl(Fr.lx,Fr.lz);if(yi(!1),ta.car=null,Er.mode="walk",vi(),Er.x=Fr.from.x,Er.z=Fr.from.z,Er.node=Fr.from,Er.auto=!0,Fr.who=Er,Fr.next=1,ko(Er,to(Fr.from,Fr.board,"walk"),`ป้ายรถเมล์สาย ${Na.ref}`),Er.path)Er.ang=Math.atan2(Er.path[0].ux,Er.path[0].uz);Ss(Er.ang),wo("drone"),Fr.stage="walk1",vs(0),vo(`ออกจาก MRT หัวลำโพง เดิน ${Fr.w1} ม. ไปป้ายรถเมล์สาย ${Na.ref}`)}function Df(k){if(Fr.stage==="off"||Fr.stage==="done")return;let Te=Fr.bus;if(Er!==Fr.who||!Er.auto||Fr.rider&&Er.path){if(Fr.rider)Cl(Fr.lx,Fr.lz);Fr.stage="off",vs(-1);return}if(Fr.stage==="walk1"&&!Er.path)Fr.stage="wait",vo(`ถึงป้ายแล้ว รอรถเมล์สาย ${Na.ref}`);if(Fr.stage==="wait"&&Lg())Fr.stage="ride",Fr.rider=Er,Fr.lx=Te.x,Fr.lz=Te.z,ta.car=Te,Ss(Te.ang),Te.holdUntil=k+3000,vs(1),wo("car"),gs.element.textContent=`เราอยู่บนรถเมล์สาย ${Na.ref}`,vo(`ขึ้นรถเมล์สาย ${Na.ref} นั่ง ${Na.len.toLocaleString("en")} ม.`);if(Fr.stage==="ride"){if(Te.path!==Fr.path)return Cl(Fr.lx,Fr.lz,()=>{Fr.stage="walk2",vs(2),Si(Fr.shop.x,Fr.shop.z,Fr.shopName),Er.auto=!0});Er.x=Fr.lx=Te.x,Er.z=Fr.lz=Te.z,Er.y=Te.y||0,Er.ang=Te.ang;let se=Fr.cum[Te.i]+Te.d,We=Na.stops[Fr.next];if(We&&Fr.next<Na.stops.length-1&&se>=We.s-6)Te.holdUntil=k+3500,Fr.next++,vo(`จอดป้าย ${We.n||"(ไม่มีชื่อในแผนที่)"}`);if(se>=Math.min(Fr.total-2,Fr.b.s-4))Cl(Fr.b.at[0],Fr.b.at[1],()=>{Te.holdUntil=k+3000,Fr.stage="walk2",vs(2),Si(Fr.shop.x,Fr.shop.z,Fr.shopName),Er.auto=!0})}else if(Fr.stage==="walk2"&&!Er.path)Fr.stage="done",vs(3),vo("ถึงร้านแล้ว")}var La={line:[],left:0,from:0,turn:"up",arrived:!1},Ei=10,Id=5,kd=40,Uf=0.7,wl=(()=>{let k=new ze;[[-0.95,-0.7],[0,0.35],[0.95,-0.7],[0.95,0.05],[0,1.1],[-0.95,0.05]].forEach(([We,Rt],Oe)=>Oe?k.lineTo(We,Rt):k.moveTo(We,Rt));let Te=new qe(k).rotateX(Math.PI/2),se=new ke(Te,new T({color:16763187,side:p,transparent:!0,depthWrite:!1}),kd);return se.frustumCulled=!1,se.renderOrder=3,Ca.add(se),se})(),yl=new d(new H(1.6,1.6,170,20,1,!0),new T({color:16763187,transparent:!0,opacity:0.4,side:p,depthWrite:!1,fog:!1}));yl.position.set($a.at[0],85,$a.at[1]);yl.renderOrder=4;Ca.add(yl);function yg(){let k=za(Er.x,Er.z,60,lo),Te=Er.mode==="bike"?"bike":"walk",se=k?[k.x,k.z]:[Er.x,Er.z],We=[],Rt=1/0;for(let Oe of k?[k.seg.a,k.seg.b]:[Co(Er.x,Er.z)]){let Bt=Oe===$a.node?[]:to(Oe,$a.node,Te);if(!Bt)continue;let en=Math.hypot(Oe.x-se[0],Oe.z-se[1])+Xo(Bt);if(en<Rt)Rt=en,We=[se,[Oe.x,Oe.z],...Bt.map((Qn)=>[Qn.b.x,Qn.b.z])]}return We}function Dg(k,Te){let se=k[Te],We=Fa((Er.x-se.a.x)*se.ux+(Er.z-se.a.z)*se.uz,0,se.len);return[[se.a.x+se.ux*We,se.a.z+se.uz*We],...k.slice(Te).map((Rt)=>[Rt.b.x,Rt.b.z])]}var Nf=(k)=>{let Te=0;for(let se=1;se<k.length;se++)Te+=Math.hypot(k[se][0]-k[se-1][0],k[se][1]-k[se-1][1]);return Te};function Di(k,Te){for(let se=1;se<k.length;se++){let We=k[se][0]-k[se-1][0],Rt=k[se][1]-k[se-1][1],Oe=Math.hypot(We,Rt);if(!Oe)continue;if(Te<=Oe||se===k.length-1){let Bt=Fa(Te/Oe,0,1);return{x:k[se-1][0]+We*Bt,z:k[se-1][1]+Rt*Bt,ang:Math.atan2(We,Rt)}}Te-=Oe}return{x:k[0][0],z:k[0][1],ang:Er.ang}}function Ug(k,Te){let se=(Rt,Oe)=>{let Bt=Di(k,Fa(Rt,0,Te-3)),en=Di(k,Fa(Oe,3,Te));return Math.atan2(en.x-Bt.x,en.z-Bt.z)},We=(Rt)=>Wo(se(Rt+8,Rt+24)-se(Rt-24,Rt-8));for(let Rt=Ei+2;Rt<Math.min(Te-6,600);Rt+=2){if(Math.abs(We(Rt))<Uf)continue;let Oe=Rt;while(Oe<Te-4&&Oe<Rt+40&&Math.abs(We(Oe+2))>=Uf)Oe+=2;let Bt=(Rt+Oe)/2,en=We(Bt);return{at:Math.max(0,Bt-Ei),by:Math.abs(en)<Uf?We(Rt):en}}return null}function Ng(k){if(Nf(k)<1)return[];let Te=Di(k,0.01).ang;return[[k[0][0]-Math.sin(Te)*Ei,k[0][1]-Math.cos(Te)*Ei],...k]}var Pl=(k)=>k>=1000?(k/1000).toFixed(1)+" กม.":Math.max(5,Math.round(k/5)*5)+" ม.",Fd=(k,Te)=>za(k,Te,12,(se)=>se.road.n)?.seg.road.n||"",Ig=Ua("#guide"),Gd=Ua("#g-again");function Wi(k,Te,se,We){La.turn=k,Ig.dataset.turn=k,Ua("#g-turn").textContent=Te,Ua("#g-road").textContent=se,Ua("#g-left").textContent=We,Ua("#g-bar").style.width=`${La.arrived?100:Math.round(Fa(1-La.left/(La.from||1),0,1)*100)}%`}function Fg(){La.from=0,La.arrived=!1,Ll=0}Gd.onclick=()=>{Qs(),Fg()};var Ll=0,Od=0,Bd=0;function Og(){if(Math.hypot(Er.x-Od,Er.z-Bd)>60)La.from=0,La.arrived=!1;Od=Er.x,Bd=Er.z;let k=Fr.stage==="ride",Te=Fr.stage==="walk1"||Fr.stage==="wait",se=Math.hypot(Er.x-$a.node.x,Er.z-$a.node.z);if(La.arrived=!k&&!Te&&(Vi(Er)||La.arrived&&se<40),Gd.hidden=!La.arrived,La.arrived)return La.line=[],La.left=0,La.from=0,Wi("flag","ถึงแล้ว",$a.n.split(" · ")[0],"ถนนทุกสายมุ่งสู่ที่นี่");let We=Er.auto&&Er.path&&(Te||Er.path[Er.path.length-1].b===$a.node)?Dg(Er.path,Er.i):null;La.line=k||Te&&!We?[]:Ng(We||yg());let Rt=Nf(La.line),Oe=Math.max(0,Rt-Ei);La.left=k&&Fr.bus?Math.max(0,Fr.b.s-(Fr.cum[Fr.bus.i]+Fr.bus.d))+Fr.w2:Te?Oe+(Na?.len||0)+Fr.w2:Oe,La.from=Math.max(La.from,La.left);let Bt=`อีก ${Pl(La.left)} ถึง ${$a.n.split(" · ")[0]}`;if(k)return Wi("bus",`นั่งรถเมล์สาย ${Na?.ref}`,Fr.b.n?`ลงป้าย ${Fr.b.n}`:"ลงป้ายสุดท้ายของเที่ยวนี้",Bt);if(Te&&!We)return Wi("bus",`รอรถเมล์สาย ${Na?.ref}`,Fr.a.n?`ป้าย ${Fr.a.n}`:"",Bt);if(La.line.length<2)return Wi("up","ไปต่อ","",Bt);let en=Di(La.line,Math.min(Ei+5,Rt)),Qn=Wo(Math.atan2(en.x-Er.x,en.z-Er.z)-Er.ang);if(!Er.auto&&Math.abs(Qn)>0.9)return Wi(Math.abs(Qn)>2.3?"back":Qn>0?"left":"right",Math.abs(Qn)>2.3?"กลับหลัง":Qn>0?"หันซ้าย":"หันขวา","ตามลูกศรสีทองบนพื้น",Bt);let ir=Ug(La.line,Rt);if(!ir)return Wi("up",`ตรงไป ${Pl(Oe)}`,Te?`ถึงป้ายรถเมล์สาย ${Na?.ref}`:"ถึงร้านเลย",Bt);let tr=Di(La.line,Math.min(Rt,Ei+ir.at+14)),fr=Di(La.line,Math.max(0,Ei+ir.at-14)),sr=Fd(tr.x,tr.z),nr=sr===Fd(fr.x,fr.z)?"":sr,er=Math.abs(ir.by)>2.5?"back":ir.by>0?"left":"right";Wi(ir.at>60?"up":er,ir.at>60?`ตรงไป ${Pl(ir.at)}`:`${er==="back"?"กลับหลัง":er==="left"?"เลี้ยวซ้าย":"เลี้ยวขวา"} ใน ${Pl(ir.at)}`,ir.at>60?`แล้วเลี้ยว${ir.by>0?"ซ้าย":"ขวา"}${nr?"เข้า"+nr:""}`:nr?"เข้า"+nr:"",Bt)}var Hd=new o,Bg=new U,Hg=new e(0,1,0),kg=new e,Gg=new e(1,1,1);function zd(k){if(k-Ll>250||k<Ll)Ll=k,Og();yl.visible=!La.arrived;let Te=0;if(La.line.length>1){let se=Nf(La.line),We=La.line[1],Rt=Di(La.line,0.01).ang,Oe=Math.max(0,(Er.x-We[0])*Math.sin(Rt)+(Er.z-We[1])*Math.cos(Rt));for(let Bt=(se+k/1000*1.5)%Id;Bt<se&&Te<kd;Bt+=Id){if(Bt<Ei+Oe+1.5)continue;let en=Di(La.line,Bt);Hd.compose(kg.set(en.x,ss(en.x,en.z)+0.07,en.z),Bg.setFromAxisAngle(Hg,en.ang),Gg),wl.setMatrixAt(Te++,Hd)}}wl.count=Te,wl.visible=Te>0,wl.instanceMatrix.needsUpdate=!0}var Vd=new d(new he(14000,14000).rotateX(-Math.PI/2),new T({color:15133151,depthWrite:!1,depthTest:!1}));Vd.renderOrder=-40;Ca.add(Vd);Ys(ma.grounds.filter((k)=>k.c==="p").map((k)=>k.p),14342607,1);Ys(ma.grounds.filter((k)=>k.c==="g").map((k)=>k.p),12376998,2);Ys(ma.parks,11589274,2);Ys(ma.water.map((k)=>k.p),7320520,3);zi(ma.canals.map((k)=>({p:k.p,w:k.k==="canal"||k.k==="river"?14:4})),7320520,3);zi(ui,13619142,4,2.4);zi(ks.filter((k)=>k.k!=="service"),14209728,5);zi(gf,13619142,5,0.5);zi(gf,9146764,6);zi(ui,6252643,6);{let k=[],Te=[];for(let Rt of ui){if(!hi.test(Rt.k)||/_link$/.test(Rt.k))continue;if(!Rt.one)Zs(Te,Rt.p,0,1,0,0.11);for(let Oe=1;Oe<Rt.L;Oe++)for(let Bt of Rt.one?[1]:[1,-1])Zs(k,Rt.p,Bt*(Rt.one?(Oe-Rt.L/2)*xi:Oe*xi),3,6,0.08)}let se=[],We=[];for(let Rt of ui)if(hi.test(Rt.k))for(let Oe of[1,-1])Zs(se,Rt.p,Oe*(Rt.w/2+0.1),1,0,0.14),Zs(We,Rt.p,Oe*(Rt.w/2+0.1),1,1,0.14);ni(se,15921900,7),ni(We,2830381,7.5),ni(Te,15123002,7),ni(k,15921900,7)}{let k=[];for(let[Te,se]of ma.street.crossing){let We=za(Te,se,4,(en)=>en.road.c);if(!We)continue;let{ux:Rt,uz:Oe}=We.seg,Bt=We.seg.road.w;for(let en=-Bt/2+0.5;en<=Bt/2-0.5;en+=1.1){let Qn=We.x+Oe*en,ir=We.z-Rt*en;Ri(k,Qn-Rt*1.6,ir-Oe*1.6,Qn+Rt*1.6,ir+Oe*1.6,0.28)}}ni(k,16053486,8)}{let k=[],Te=[],se=[],We=[],Rt=(Bt,en,Qn,ir,tr,fr,sr,nr=0,er=0)=>{let dr=(pr,xr,_r,Vn)=>[pr.x+pr.nx*_r,xr+Vn,pr.z+pr.nz*_r],$n=dr(en,ir,fr,nr),Kn=dr(en,ir,sr,er),ur=dr(Qn,tr,fr,nr),hr=dr(Qn,tr,sr,er);Bt.push(...$n,...ur,...hr,...$n,...hr,...Kn)};for(let Bt of ma.roads){if(!Bt.b||Bt.len<3)continue;let en=[],Qn=0;for(let sr=0;sr<Bt.p.length-1;sr++){let[nr,er]=Bt.p[sr],[dr,$n]=Bt.p[sr+1],Kn=Math.hypot(dr-nr,$n-er);if(!Kn)continue;let ur=Math.max(1,Math.ceil(Kn/1.5));for(let hr=sr?1:0;hr<=ur;hr++)en.push({x:nr+(dr-nr)*hr/ur,z:er+($n-er)*hr/ur,nx:($n-er)/Kn,nz:-(dr-nr)/Kn,s:Qn+Kn*hr/ur});Qn+=Kn}let ir=Bt.w/2,tr=ir+(Bt.d?2.4:0.3),fr=(sr)=>Bt.H*Math.sin(Math.PI*sr.s/Bt.len)+0.05;for(let sr=0;sr<en.length-1;sr++){let nr=en[sr],er=en[sr+1],dr=fr(nr),$n=fr(er);if(Rt(k,nr,er,dr,$n,tr,-tr),Bt.d)Rt(Te,nr,er,dr,$n,ir,-ir,0.03,0.03);for(let Kn of[1,-1])Rt(k,nr,er,dr,$n,Kn*tr,Kn*tr,0,-0.9),Rt(se,nr,er,dr,$n,Kn*tr,Kn*tr,1,0.82),Rt(se,nr,er,dr,$n,Kn*tr,Kn*tr,0.55,0.45);if(sr%2===0)for(let Kn of[1,-1])We.push([nr.x+nr.nx*Kn*tr,dr,nr.z+nr.nz*Kn*tr])}}let Oe=(Bt,en)=>{if(!Bt.length)return;let Qn=new b;Qn.setAttribute("position",new c(Bt,3)),Qn.computeVertexNormals();let ir=new d(Qn,new w({color:en,side:p}));ir.castShadow=!0,ir.frustumCulled=!1,Ca.add(ir)};if(Oe(k,14276299),Oe(Te,6252643),Oe(se,16250608),We.length){let Bt=new ke(new _(0.16,1.1,0.16).translate(0,0.55,0),new w({color:16250608}),We.length),en=new o;We.forEach((Qn,ir)=>Bt.setMatrixAt(ir,en.makeTranslation(Qn[0],Qn[1],Qn[2]))),Bt.castShadow=!0,Bt.frustumCulled=!1,Ca.add(Bt)}}var If=()=>{},Ff=()=>{};function Xi(k,Te,se,We,Rt=!0){if(!se.length)return null;let Oe=new ke(k,Te,se.length);return se.forEach((Bt,en)=>{We(Bt,en),Oe.setMatrixAt(en,Do)}),Oe.castShadow=Rt,Oe.frustumCulled=!1,Ca.add(Oe),Oe}{let k=(nr)=>0.8+pi(nr)%60/100,Te=Xi(new H(0.16,0.24,3,6).translate(0,1.5,0),new w({color:8018492}),ma.trees,(nr,er)=>Do.compose(ho.set(nr[0],0,nr[1]),ei.identity(),ti.setScalar(k(er)))),se=Xi(new ds(2.3,1).translate(0,4.4,0),new w({color:16777215}),ma.trees,(nr,er)=>Do.compose(ho.set(nr[0],0,nr[1]),ei.setFromAxisAngle(Bo,er),ti.setScalar(k(er)))),We=[6265429,7055711,5212749,8106600].map((nr)=>new r(nr));if(se)ma.trees.forEach((nr,er)=>se.setColorAt(er,We[pi(er)%4]));if(se&&Te){let nr=new Uint8Array(ma.trees.length),er=new o().makeScale(0,0,0),dr=new e,$n=new e;Ff=(Kn,ur,hr)=>{$n.copy(ur).sub(Kn);let pr=$n.lengthSq()||1,xr=!1;if(ma.trees.forEach((_r,Vn)=>{let mr=k(Vn);dr.set(_r[0],4.4*mr,_r[1]).sub(Kn);let Mr=Math.min(1,Math.max(0,dr.dot($n)/pr)),Ur=dr.addScaledVector($n,-Mr).length(),Ar=hr&&Ur<2.3*mr+(nr[Vn]?3:2)+9*(1-Mr)?1:0;if(Ar===nr[Vn])return;nr[Vn]=Ar,xr=!0,Te.setMatrixAt(Vn,Ar?er:Do.compose(ho.set(_r[0],0,_r[1]),ei.identity(),ti.setScalar(mr))),se.setMatrixAt(Vn,Ar?er:Do.compose(ho.set(_r[0],0,_r[1]),ei.setFromAxisAngle(Bo,Vn),ti.setScalar(mr)))}),xr)Te.instanceMatrix.needsUpdate=se.instanceMatrix.needsUpdate=!0}}let Rt=(nr)=>{let er=za(nr[0],nr[1],14,(Kn)=>Kn.road.c);if(!er)return nr;let dr=Math.hypot(nr[0]-er.x,nr[1]-er.z)||1,$n=er.seg.road.w/2+1;return er.d>$n?nr:[er.x+(er.d<0.3?er.seg.uz:(nr[0]-er.x)/dr)*$n,er.z+(er.d<0.3?-er.seg.ux:(nr[1]-er.z)/dr)*$n]},Oe=ma.street.signal.map(Rt),Bt=ma.street.bus.map(Rt),en=new w({color:2897201}),Qn=(nr)=>Do.compose(ho.set(nr[0],0,nr[1]),ei.identity(),ti.setScalar(1));Xi(new H(0.08,0.1,5,6).translate(0,2.5,0),en,Oe,Qn),Xi(new _(0.38,1.1,0.38).translate(0,4.7,0),en,Oe,Qn);let ir=Oe.map((nr,er)=>{let dr=zs[er],$n=null,Kn=1e9;if(dr){for(let ur of dr.nodes)for(let hr of ur.inc)if(hr.ph!==void 0){let pr=Fa(((nr[0]-hr.a.x)*hr.ux+(nr[1]-hr.a.z)*hr.uz)/hr.len,0,1),xr=Math.hypot(nr[0]-hr.a.x-hr.ux*hr.len*pr,nr[1]-hr.a.z-hr.uz*hr.len*pr);if(xr<Kn)Kn=xr,$n=hr.ph}}return{cl:dr,ph:$n,was:""}}),tr={r:[5.05,16730685],y:[4.7,16761395],g:[4.35,4054126]},fr=new r(3093810),sr=new r;for(let nr in tr){let er=Xi(new ee(0.13,8,6).translate(0,tr[nr][0],0),new T({color:16777215}),Oe,(dr)=>Do.compose(ho.set(dr[0],0,dr[1]),ei.identity(),ti.set(1.6,1,1.6)),!1);if(tr[nr].push(er),er)Oe.forEach((dr,$n)=>er.setColorAt($n,fr))}If=(nr)=>ir.forEach((er,dr)=>{let $n=er.ph===null?"g":fs(er.cl,er.ph,nr);if($n===er.was)return;er.was=$n;for(let Kn in tr){let ur=tr[Kn][2];ur.setColorAt(dr,Kn===$n?sr.set(tr[Kn][1]):fr),ur.instanceColor.needsUpdate=!0}}),Xi(new H(0.05,0.05,2.9,6).translate(0,1.45,0),new w({color:9080716}),Bt,Qn),Xi(new _(0.7,0.55,0.07).translate(0,2.75,0),new w({color:2777016}),Bt,(nr,er)=>Do.compose(ho.set(nr[0],0,nr[1]),ei.setFromAxisAngle(Bo,er*1.3),ti.setScalar(1)))}var xo=new q;{let k=new w({color:1779232}),Te=new w({color:16742938});xo.add(new d(new _(5,1.8,7),Te)),xo.rotors=[];for(let[se,We]of[[6,6],[-6,6],[6,-6],[-6,-6]]){let Rt=new d(new _(0.9,0.6,8.6),k);Rt.position.set(se/2,0.2,We/2),Rt.rotation.y=Math.atan2(se,We),xo.add(Rt);let Oe=new d(new _(7,0.15,0.7),k);Oe.position.set(se,1.2,We),xo.add(Oe),xo.rotors.push(Oe)}xo.scale.setScalar(0.22),xo.visible=!1,Ca.add(xo)}var bs=new d(new It(3.4,4,40).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:p}));bs.renderOrder=-1;bs.visible=!1;Ca.add(bs);function Wd(k,Te){let se=Te>0?"roomL":"roomR";if(k[se]!==void 0)return k[se];let We=k.road.w/2+2,Rt=0;for(let Oe=0.4;Oe<=We+0.01;Oe+=0.4){let Bt=!0;for(let en=0;en<=k.len&&Bt;en+=2)if(Uo(k.a.x+k.ux*en+k.uz*Oe*Te,k.a.z+k.uz*en-k.ux*Oe*Te))Bt=!1;if(Bt&&Uo(k.b.x+k.uz*Oe*Te,k.b.z-k.ux*Oe*Te))Bt=!1;if(!Bt)break;Rt=Oe}return k[se]=Math.max(0,Rt-0.5)}function Of(k,Te){if(!k.path){if(k.v=0,k!==Er||ta.tour){if((k.wait-=Te)<0)k.wait=1.5+jo()*3,Li(k)}return}let se=k.path[k.i],We=se.road.w/2,Rt=se.road.c?(k.mode==="bike"?Math.max(We-0.9,0):We+1.3)+k.jit*0.5:k.jit*0.5,Oe=Fa(Rt,-Wd(se,-1),Wd(se,1)),Bt=se.b.x+se.uz*Oe,en=se.b.z-se.ux*Oe,Qn=Bt-k.x,ir=en-k.z,tr=Math.hypot(Qn,ir),fr=Wo(Math.atan2(Qn,ir)-k.ang),sr=Sf[k.mode]*(Math.abs(fr)>1.1?0.35:1),nr=Math.min(sr*Te,tr);k.ang+=Fa(fr,-5*Te,5*Te);let er=k.x+Math.sin(k.ang)*nr,dr=k.z+Math.cos(k.ang)*nr;if(!ri(er,dr)){let $n=Fa(((k.x-se.a.x)*se.ux+(k.z-se.a.z)*se.uz+nr)/se.len,0,1),Kn=se.a.x+(se.b.x-se.a.x)*$n,ur=se.a.z+(se.b.z-se.a.z)*$n,hr=Math.hypot(Kn-k.x,ur-k.z)||1,pr=Math.min(1,(nr+0.02)/hr);if(er=k.x+(Kn-k.x)*pr,dr=k.z+(ur-k.z)*pr,!ri(er,dr)){let xr=za(k.x,k.z,30,lo);if(xr){let _r=Math.hypot(xr.x-k.x,xr.z-k.z)||1,Vn=Math.min(1,(nr+0.02)/_r);er=k.x+(xr.x-k.x)*Vn,dr=k.z+(xr.z-k.z)*Vn}}k.ang+=Fa(Wo(Math.atan2(Kn-k.x,ur-k.z)-k.ang),-5*Te,5*Te)}if(!ri(er,dr)){if(k.wallT=(k.wallT||0)+Te,er=k.x,dr=k.z,k.wallT>2){let $n=za(k.x,k.z,40,lo);if($n)er=$n.x,dr=$n.z;k.wallT=0}}else k.wallT=0;if(k.x=er,k.z=dr,k.v=sr,k.dist+=nr,tr<Math.max(1.2,nr*1.6)){if(k.node=se.b,++k.i>=k.path.length){let $n=k.goal;if(ko(k,null),k.wait=2+jo()*2,k===Er&&Vi(k))k.wait=8;if(k===Er)vo($n?"ถึงแล้ว: "+$n:"ถึงแล้ว")}}}function Xd(k,Te,se,We){if(!ri(k.x,k.z)){let tr=za(k.x,k.z,80,lo);if(tr)k.x=tr.x,k.z=tr.z}k.ang-=We*2.3*Te;let Rt=Sf[yo.run&&k.mode==="walk"?"run":k.mode]*(se>=0?se:se*0.5),Oe=k.x+Math.sin(k.ang)*Rt*Te,Bt=k.z+Math.cos(k.ang)*Rt*Te,{x:en,z:Qn}=k;if(ri(Oe,Bt))k.x=Oe,k.z=Bt;else if(ri(Oe,k.z))k.x=Oe;else if(ri(k.x,Bt))k.z=Bt;let ir=Math.hypot(k.x-en,k.z-Qn);k.v=Te?ir/Te:0,k.dist+=ir}{let[k,Te,se]=Rs.split("-")[0].split(".");Ua("#version").textContent=`รุ่น v${Rs} · 20${k}-${Te.padStart(2,"0")}-${se.padStart(2,"0")}`}Ua("#e-stat").textContent=(bi.kind==="wasm"?`ตัวหาเส้นทางของคนและรถทำงานด้วย WebAssembly (engine.wasm ${bi.bytes.toLocaleString("en")} ไบต์) `:"ตัวหาเส้นทางทำงานด้วย JavaScript (โหลด WebAssembly ไม่ได้) ")+"ภาพ 3D วาด"+(si.kind==="webgpu"?"ด้วย WebGPU":si.why?`ด้วย WebGL (ขอ WebGPU แล้วไม่ได้: ${si.why})`:"ด้วย WebGL");Ua("#h-stat").textContent=`ตึกในภาพ ${ma.stats.buildings.toLocaleString("en")} หลัง มีความสูงจริงในแผนที่ ${ma.stats.height_known.toLocaleString("en")} หลัง ที่เหลือเป็นค่าสมมติ สีตึกและหน้าต่างก็สมมติ`;Ua("#w-stat").textContent=`สถานที่ราชการ โรงเรียน โรงพยาบาล และเขตทหาร แสดงเป็นตึกบนแผนที่สาธารณะเท่านั้น ทางภายในและทางส่วนบุคคล ${ma.stats.ways_shut.toLocaleString("en")} เส้นวาดไว้ให้เห็น แต่ตัวการ์ตูนและรถไม่เข้าไป`;{let k={market:"store",ours:"store",place_of_worship:"landmark",park:"trees"},Te=[];for(let We of Pi){if(We.k==="government"||We.k==="school")continue;let Rt=We.node===Er.node?[]:to(Er.node,We.node,"walk");if(Rt)Te.push({p:We,m:Xo(Rt)})}let se=(We)=>We.k==="ours"?2:We.n==="ตลาดนางเลิ้ง"?1:0;Te.sort((We,Rt)=>se(Rt.p)-se(We.p)||We.m-Rt.m);for(let{p:We,m:Rt}of Te.slice(0,9)){let Oe=document.createElement("button");Oe.innerHTML=`<i data-lucide="${k[We.k]||"map-pin"}"></i><span></span><small>${Math.round(Rt/10)*10} ม.</small>`,Oe.querySelector("span").textContent=We.n,Oe.onclick=()=>{if(Si(We.node.x,We.node.z,We.n),ta.view==="car")wo("follow")},Ua("#goto").appendChild(Oe)}if(el&&Na){let We=(Qn)=>Qn>=1000?(Qn/1000).toFixed(1)+" กม.":Qn+" ม.",Rt=(Qn,ir)=>Math.max(1,Math.round(Qn/(ir*1000/60))),Oe=Fr.exit.ref?`ทางออก ${Fr.exit.ref}`:"ทางออกที่ใกล้ป้ายที่สุด",Bt=(Qn)=>Qn.n?`ป้าย “${Qn.n}”`:"ป้ายที่ไม่มีชื่อในแผนที่",en=[["เดิน",`MRT หัวลำโพง (${Oe}) ไป${Bt(Fr.a)}`,`${We(Fr.w1)} · ราว ${Rt(Fr.w1,4.5)} นาที`],["รถเมล์",`สาย ${Na.ref} ${Na.name.includes("วนซ้าย")?"(วนซ้าย)":""} ผ่าน ${Na.stops.length-2} ป้าย`,`${We(Na.len)} · ราว ${Rt(Na.len,12)} นาที`],["เดิน",`ลง${Bt(Fr.b)} เดินเข้าร้าน`,`${We(Fr.w2)} · ราว ${Rt(Fr.w2,4.5)} นาที`],["ถึง",Fr.shopName,""]];for(let[Qn,ir,tr]of en){let fr=document.createElement("li");fr.innerHTML="<b></b><span></span><small></small>",fr.children[0].textContent=Qn,fr.children[1].textContent=ir,fr.children[2].textContent=tr,Ua("#trip-steps").appendChild(fr),Fr.steps.push(fr)}if(Fr.walkAll)Ua("#trip-walk").textContent=`เทียบ: เดินอย่างเดียวจาก MRT หัวลำโพงถึงร้าน ${We(Fr.walkAll)} ราว ${Rt(Fr.walkAll,4.5)} นาที`;Ua("#trip-go").onclick=tl}else Ua("#trip").hidden=!0;Ns(ff)}function qi(k){if(Er.mode=k,vi(),Er.auto&&Er.path){let Te=Er.path[Er.path.length-1],se=Er.goal;Er.node=Co(Er.x,Er.z);let We=to(Er.node,Te.b,k==="bike"?"bike":"walk");if(We)ko(Er,We,se)}}for(let k of document.querySelectorAll("#modes button[data-mode]"))k.onclick=()=>qi(k.dataset.mode);for(let k of document.querySelectorAll("#speed button"))k.onclick=()=>{ta.speed=+k.dataset.speed,vi()};Ua("#tour").onclick=()=>{if(yi(!ta.tour),!ta.tour)ko(Er,null),Er.auto=!1};var qd=new Ts,zg=new O(Bo,0),Kd=new n;function Dl(k,Te){let se=li.getBoundingClientRect(),We=null,Rt=1e9,Oe=(Bt,en,Qn,ir,tr,fr)=>{if(ki.set(Qn,ir,tr).project(eo),ki.z>1)return;let sr=Math.hypot((ki.x*0.5+0.5)*se.width+se.left-k,(-ki.y*0.5+0.5)*se.height+se.top-Te);if(sr<fr&&sr<Rt)Rt=sr,We={kind:Bt,obj:en}};for(let Bt of Ho)if(Bt!==Er||ta.view==="car")Oe("actor",Bt,Bt.x,1.2,Bt.z,30),Oe("actor",Bt,Bt.x,2.2,Bt.z,30);for(let Bt of no)if(Bt.path)Oe("car",Bt,Bt.x,1,Bt.z,30);return We}function Bf(k,Te){let se=li.getBoundingClientRect();return Kd.set((k-se.left)/se.width*2-1,-((Te-se.top)/se.height)*2+1),qd.setFromCamera(Kd,eo),qd.ray.intersectPlane(zg,new e)}var Ui=null;li.addEventListener("pointerdown",(k)=>{ta.settle=0,ta.drag=!0,Ui=[k.clientX,k.clientY,performance.now()]});li.addEventListener("pointerup",(k)=>{if(ta.drag=!1,!Ui)return;if(k.button!==0){Ui=null;return}let Te=Math.hypot(k.clientX-Ui[0],k.clientY-Ui[1])<7&&performance.now()-Ui[2]<600;if(Ui=null,!Te)return;let se=Dl(k.clientX,k.clientY);if(se)return se.kind==="car"?Rl(se.obj):(Al(se.obj),vo("เปลี่ยนมาเป็นตัวนี้แล้ว"));let We=Bf(k.clientX,k.clientY);if(We&&ji(We.x,We.z)&&We.distanceTo(eo.position)<1800){if(ta.view==="car")wo("follow");Si(We.x,We.z)}});li.addEventListener("pointercancel",()=>{ta.drag=!1,Ui=null});li.addEventListener("pointermove",(k)=>{if(!ta.drag&&k.pointerType==="mouse")li.style.cursor=Dl(k.clientX,k.clientY)?"pointer":"grab"});li.addEventListener("wheel",()=>{ta.settle=0},{passive:!0});var Vg={KeyW:1,ArrowUp:1,KeyS:1,ArrowDown:1,KeyA:1,ArrowLeft:1,KeyD:1,ArrowRight:1};addEventListener("keydown",(k)=>{if(k.metaKey||k.ctrlKey||k.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(k.target.tagName))return;if(Vg[k.code])Io.add(k.code),k.preventDefault();else if(k.code==="Digit1")qi("walk");else if(k.code==="Digit2")qi("run");else if(k.code==="Digit3")qi("bike");else if(k.code==="KeyV")wo({drone:"follow",follow:"eye",eye:"map",map:"drone",car:"drone"}[ta.view])});addEventListener("keyup",(k)=>Io.delete(k.code));addEventListener("blur",()=>Io.clear());{let k=Ua("#stick"),Te=k.firstElementChild,se=null,We=(dr)=>{let $n=k.getBoundingClientRect(),Kn=$n.width/2,ur=(dr.clientX-$n.left-Kn)/Kn,hr=(dr.clientY-$n.top-Kn)/Kn,pr=Math.hypot(ur,hr);if(pr>1)ur/=pr,hr/=pr;Te.style.transform=`translate(${ur*Kn*0.6}px, ${hr*Kn*0.6}px)`,yo.t=Math.abs(ur)<0.18?0:ur,yo.f=Math.abs(hr)<0.18?0:-hr,yo.run=pr>=0.95&&yo.f>0.5,k.classList.toggle("run",yo.run)},Rt=()=>{se=null,yo.f=yo.t=0,yo.run=!1,Te.style.transform="",k.classList.remove("run")};k.addEventListener("pointerdown",(dr)=>{se=dr.pointerId,k.setPointerCapture(se),We(dr),dr.preventDefault()}),k.addEventListener("pointermove",(dr)=>{if(dr.pointerId===se)We(dr)}),k.addEventListener("pointerup",Rt),k.addEventListener("pointercancel",Rt);let Oe=Ua("#look"),Bt=Oe.firstElementChild,en=new ln,Qn=null,ir=0,tr=0,fr=0,sr=0,nr=(dr,$n)=>{en.setFromVector3(Ka.copy(Qa.position).sub(Ga.target)),en.theta-=dr*0.008,en.phi=Fa(en.phi-$n*0.006,Ga.minPolarAngle,Ga.maxPolarAngle),Qa.position.setFromSpherical(en).add(Ga.target),ta.settle=0};Oe.addEventListener("pointerdown",(dr)=>{Qn=dr.pointerId,Oe.setPointerCapture(Qn),ir=fr=dr.clientX,tr=sr=dr.clientY,ta.drag=!0,dr.preventDefault()}),Oe.addEventListener("pointermove",(dr)=>{if(dr.pointerId!==Qn)return;nr((dr.clientX-ir)*(ta.view==="eye"?-0.5:1),dr.clientY-tr),ir=dr.clientX,tr=dr.clientY;let $n=Oe.clientWidth/2,Kn=Fa((ir-fr)/$n,-1,1),ur=Fa((tr-sr)/$n,-1,1);Bt.style.transform=`translate(${Kn*$n*0.6}px, ${ur*$n*0.6}px)`});let er=()=>{Qn=null,ta.drag=!1,Bt.style.transform=""};Oe.addEventListener("pointerup",er),Oe.addEventListener("pointercancel",er)}var nl=Ua("#mini"),ba=nl.getContext("2d"),Hf=60-zo[0],kf=60-zo[1],Ki=document.createElement("canvas");{Ki.width=zo[2]-zo[0]+120,Ki.height=zo[3]-zo[1]+120;let k=Ki.getContext("2d");k.fillStyle="#e8ebe2",k.fillRect(0,0,Ki.width,Ki.height),k.translate(Hf,kf);let Te=(We,Rt)=>{k.fillStyle=Rt;for(let Oe of We)k.beginPath(),Oe.forEach((Bt,en)=>en?k.lineTo(Bt[0],Bt[1]):k.moveTo(Bt[0],Bt[1])),k.closePath(),k.fill()},se=(We,Rt,Oe)=>{k.strokeStyle=Rt,k.lineCap=k.lineJoin="round";for(let Bt of We)k.lineWidth=Oe||Bt.w,k.beginPath(),Bt.p.forEach((en,Qn)=>Qn?k.lineTo(en[0],en[1]):k.moveTo(en[0],en[1])),k.stroke()};Te(ma.grounds.filter((We)=>We.c==="g").map((We)=>We.p).concat(ma.parks),"#bcdba6"),Te(ma.water.map((We)=>We.p),"#6fb3c8"),se(ma.canals.filter((We)=>We.k==="canal"||We.k==="river"),"#6fb3c8",14),Te(ma.buildings.map((We)=>We.p),"#cfc9bc"),se(ks,"#f7f4ea",3),se(ui,"#ffffff"),se(ui.filter((We)=>hi.test(We.k)),"#f3d98a")}{let k=Ki.getContext("2d");k.setTransform(1,0,0,1,Hf,kf),k.lineCap=k.lineJoin="round";let Te=(se,We,Rt,Oe)=>{k.strokeStyle=We,k.lineWidth=Rt,k.setLineDash(Oe||[]);for(let Bt of se)k.beginPath(),Bt.forEach((en,Qn)=>Qn?k.lineTo(en[0],en[1]):k.moveTo(en[0],en[1])),k.stroke();k.setLineDash([])};if(Te(ci.rail||[],"#6b5d4f",2),Te(ci.subway||[],"#1e4f9c",5,[14,10]),Na){Te([Na.line],"#f08a24",6),k.fillStyle="#fff",k.strokeStyle="#f08a24",k.lineWidth=3;for(let se of Na.stops)k.beginPath(),k.arc(se.at[0],se.at[1],7,0,7),k.fill(),k.stroke()}k.fillStyle="#1e4f9c";for(let se of ci.stations||[])k.beginPath(),k.arc(se.at[0],se.at[1],11,0,7),k.fill()}function Zd(){let k=Math.min(devicePixelRatio,2),Te=nl.clientWidth*k;if(!Te)return;if(nl.width!==Te)nl.width=nl.height=Te;let se=ta.car||Er,We=ta.view==="map"?900:300,Rt=Te/We,Oe=se.x+Hf-We/2,Bt=se.z+kf-We/2;ba.fillStyle="#e8ebe2",ba.fillRect(0,0,Te,Te),ba.drawImage(Ki,Oe,Bt,We,We,0,0,Te,Te);let en=(Qn,ir,tr)=>{ba.fillStyle=tr,ba.beginPath(),ba.arc((Qn.x-se.x+We/2)*Rt,(Qn.z-se.z+We/2)*Rt,ir*k,0,7),ba.fill()};for(let Qn of no)if(Qn.path)en(Qn,2,"#4c5a52");for(let Qn of Ho)if(Qn!==Er)en(Qn,2.4,"#e5483b");if(Er.path){ba.strokeStyle="#2b7de9",ba.lineWidth=2.5*k,ba.beginPath(),ba.moveTo((Er.x-se.x+We/2)*Rt,(Er.z-se.z+We/2)*Rt);for(let Qn of Er.path.slice(Er.i))ba.lineTo((Qn.b.x-se.x+We/2)*Rt,(Qn.b.z-se.z+We/2)*Rt);ba.stroke()}if(La.line.length>1)ba.strokeStyle="#e0a100",ba.lineWidth=3*k,ba.lineJoin="round",ba.beginPath(),La.line.forEach((Qn,ir)=>{let tr=(Qn[0]-se.x+We/2)*Rt,fr=(Qn[1]-se.z+We/2)*Rt;if(ir)ba.lineTo(tr,fr);else ba.moveTo(tr,fr)}),ba.stroke();{let Qn=($a.at[0]-se.x)*Rt,ir=($a.at[1]-se.z)*Rt,tr=Math.max(Math.abs(Qn),Math.abs(ir))/(Te/2-11*k),fr=tr>1?1/tr:1;ba.fillStyle="#0b5d3b",ba.strokeStyle="#ffc933",ba.lineWidth=3*k,ba.beginPath(),ba.arc(Te/2+Qn*fr,Te/2+ir*fr,6*k,0,7),ba.fill(),ba.stroke()}ba.save(),ba.translate((Er.x-se.x+We/2)*Rt,(Er.z-se.z+We/2)*Rt),ba.rotate(Math.atan2(Math.sin(Er.ang),-Math.cos(Er.ang))),ba.fillStyle="#1f5fbf",ba.strokeStyle="#fff",ba.lineWidth=2*k,ba.beginPath(),ba.moveTo(0,-8*k),ba.lineTo(6*k,6*k),ba.lineTo(0,3*k),ba.lineTo(-6*k,6*k),ba.closePath(),ba.stroke(),ba.fill(),ba.restore()}var Yd=0;function $d(k){if(k-Yd<250)return;Yd=k;let Te=za(Er.x,Er.z,45,(Rt)=>Rt.road.n),se=ma.places.map((Rt)=>[Math.hypot(Rt.at[0]-Er.x,Rt.at[1]-Er.z),Rt.n]).sort((Rt,Oe)=>Rt[0]-Oe[0])[0],We=[Te&&Te.seg.road.n,se&&se[0]<90&&"ใกล้ "+se[1]].filter(Boolean).join(" · ")||"นางเลิ้ง";Ua("#where span").textContent=We,Ua("#s-where").textContent=We,Ua("#s-dist").textContent=Er.dist<1000?Math.round(Er.dist)+" ม.":(Er.dist/1000).toFixed(2)+" กม.",Ua("#s-speed").textContent=(Er.v*3.6).toFixed(1),Ud(k)}var Qd={frames:0};function Jd(){let k=Bs.clientWidth,Te=Bs.clientHeight;if(!k||!Te)return;Ji.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(rd/(k*Te)))),Ji.setSize(k,Te,!1),Ti.setSize(k,Te),Qa.aspect=k/Te,Qa.fov=k<Te?68:55,Qa.updateProjectionMatrix()}new ResizeObserver(Jd).observe(Bs);Jd();wo("drone");if(el)tl();else if(Li(Er),Er.path)Er.ang=Math.atan2(Er.path[0].ux,Er.path[0].uz),Ss(Er.ang);function Wg(){let k=Qa.position;for(let Te=0.04;Te<0.8;Te+=0.04){let se=Uo(Er.x+(k.x-Er.x)*Te,Er.z+(k.z-Er.z)*Te);if(se&&se.hh>1+(k.y-1)*Te)return!0}return!1}var Ul=performance.now(),rl=1,jd=0,Ni=0;function Gf(k){if(k-Ul<ad){requestAnimationFrame(Gf);return}let Te=Math.min((k-Ul)/1000,0.05);Ul=k,Qd.frames++;let se=Te*ta.speed,We=k/1000,Rt=yo.f,Oe=yo.t;if(Io.has("KeyW")||Io.has("ArrowUp"))Rt+=1;if(Io.has("KeyS")||Io.has("ArrowDown"))Rt-=1;if(Io.has("KeyD")||Io.has("ArrowRight"))Oe+=1;if(Io.has("KeyA")||Io.has("ArrowLeft"))Oe-=1;if(Rt=Fa(Rt,-1,1),Oe=Fa(Oe,-1,1),(Rt||Oe)&&Er.auto){if(Er.auto=!1,yi(!1),Er.auto=!1,ko(Er,null),ta.view==="car"||ta.view==="map"||ta.view==="drone")wo("follow")}for(let er of Ho){if(er===Fr.rider)continue;if(er===Er&&!er.auto)Xd(er,se,Rt,Oe);else Of(er,se);cd(er,se)}if(Ni+=se*1000,bf(se,Ni),If(Ni),Df(Ni),wf!==Er.path)Lf();let Bt=ta.car||Er,en=Qa.position.distanceTo(Ga.target);if(ms.position.set(Er.x,Er.y+0.06,Er.z),ms.scale.setScalar(Fa(en/14,1,40)),gs.position.set(Er.x,Er.y+3.4+en/30,Er.z),gs.visible=ta.view==="map"||ta.view==="drone"&&Wg()||ta.view==="car"||!!Fr.rider,ms.visible=!(Fr.rider&&ta.car===Fr.bus),wi.scale.setScalar(Fa(en/20,1,30)),bs.visible=!!ta.car,xo.visible=!!ta.car||ta.view==="drone",xo.visible&&!ta.car){if(Ka.set(Er.x+6.5,(Er.y||0)+5,Er.z-1),xo.position.distanceTo(Ka)>60)xo.position.copy(Ka);else xo.position.lerp(Ka,1-Math.exp(-Te/0.4));xo.rotation.y=Er.ang;for(let er of xo.rotors)er.rotation.y+=Te*38}if(ta.car){let er=ta.car;bs.position.set(er.x,(er.y||0)+0.06,er.z),xo.position.lerp(Ka.set(er.x+9.5,7,er.z-1),1-Math.exp(-Te/0.4)),xo.rotation.y=er.ang;for(let dr of xo.rotors)dr.rotation.y+=Te*38}let Qn=yf[ta.view],ir=ta.view==="drone"||ta.view==="car";if(Ka.set(Bt.x,Qn.y+(ta.view==="map"||ir?0:Bt.y||0),Bt.z).sub(Ga.target),ir&&Ka.length()<60)Ka.multiplyScalar(1-Math.exp(-Te/0.4));Qa.position.add(Ka),Ga.target.add(Ka);let tr=Wo(Bt.ang-Js);if(Ss(Bt.ang),ta.view!=="map"&&!ir&&!ta.drag)Ka.copy(Qa.position).sub(Ga.target).applyAxisAngle(Bo,tr),Qa.position.copy(Ga.target).add(Ka);if(ta.settle>0){ta.settle-=Te;let er=Qn.off(Math.sin(Bt.ang),Math.cos(Bt.ang)).add(Ga.target);Qa.position.lerp(er,1-Math.exp(-Te/0.22))}Ga.update(),eo.copy(Qa);let fr=1;if(ta.view==="follow"){Ka.copy(Qa.position).sub(Ga.target),fr=0.25;for(let er of[1,0.85,0.7,0.56,0.44,0.34]){let dr=Uo(Ga.target.x+Ka.x*er,Ga.target.z+Ka.z*er);if(!dr||Ga.target.y+Ka.y*er>dr.hh+0.6){fr=er;break}}}if(rl+=(fr-rl)*(fr<rl?0.45:0.06),rl<0.995)eo.position.copy(Ga.target).add(Ka.copy(Qa.position).sub(Ga.target).multiplyScalar(rl));let sr=Fa(en/45,0.12,25);if(Math.abs(sr/eo.near-1)>0.1||eo.aspect!==Qa.aspect)Qa.near=sr,Qa.updateProjectionMatrix();eo.near=Qa.near,eo.updateProjectionMatrix(),eo.updateMatrixWorld(),Ca.fog.near=Math.max(140,en*1.3),Ca.fog.far=Math.max(1500,en*5),sd.position.set(eo.position.x,0,eo.position.z);let nr=Fa(en*2.4,70,480);if(Math.abs(nr/jd-1)>0.12){jd=nr;let er=Oo.shadow.camera;er.left=er.bottom=-nr,er.right=er.top=nr,er.updateProjectionMatrix(),Hi.scale.set(nr*2.2,1,nr*2.2)}Oo.target.position.set(Bt.x,0,Bt.z),Oo.position.copy(Oo.target.position).addScaledVector(id,600),Hi.position.set(Bt.x,0.03,Bt.z),Ff(eo.position,Ga.target,ta.view==="drone"||ta.view==="follow"||ta.view==="car"),zd(k),si.draw(Ca,eo),Ti.render(Ca,eo),Dd(k),Zd(),$d(k),requestAnimationFrame(Gf)}vi();Is.remove();requestAnimationFrame(Gf);function Xg(k,Te=0.05){for(let se=0;se<k/Te;se++){Ni+=Te*1000;for(let We of Ho){if(We===Fr.rider)continue;if(Of(We,Te),fo.walkSteps++,Uo(We.x,We.z)&&!(za(We.x,We.z,3,lo)&&fi.d<=1.6)){if(fo.inWall++,fo.walls.length<30){let Rt=We.path&&We.path[We.i];fo.walls.push([We.id,We.mode,+We.x.toFixed(1),+We.z.toFixed(1),Rt?Rt.road.k+" "+Rt.road.n+" w"+Rt.road.w+" len"+Math.round(Rt.len):"no path",za(We.x,We.z,30,lo)?+fi.d.toFixed(1):-1,ri(We.x,We.z)])}}}bf(Te,Ni),Df(Ni)}return Ul=performance.now(),{...fo,hitPairs:fo.hitPairs.size}}var qg={version:Rs,guide:La,newRound:Qs,bar:$a,gpu:{kind:si.kind,why:si.why},stats:Qd,renderer:Ji,trip:Fr,startTrip:tl,get simNow(){return Ni},soak:Xg,heightAt:ss,lightOf:fs,sigOf:zs,engine:bi,routeJS:xf,routeWasm:_l,nodeList:So,city:ma,state:ta,actors:Ho,cars:no,traffic:fo,errors:$i,camera:Qa,eyeCam:eo,controls:Ga,allowed:ri,inBuilding:Uo,nearSeg:za,nearestNode:Co,route:to,pickAt:Dl,groundAt:Bf,goTo:Si,setHero:Al,setView:wo,setMode:qi,setTour:yi,rideWith:Rl,placeNodes:Pi,keys:Io,joy:yo,KINDS:Ai,get hero(){return Er}};window.demo=qg;
