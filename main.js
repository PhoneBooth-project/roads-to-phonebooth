import{Gt,re,Xe,jn,un,Jn,ie,Ye,te,J,m,p,B,G,fe,pe,me,ge,I,cn,dn,hn,fn,ae,pn,mn,gn,Ke,Ze,xn,_n,yn,vn,Sn,bn,Tn,Mn,wn,An,En,Cn,zt,Rn,Nn,Pn,Ln,es,ts,ns,N,Dn,Fn,Bn,In,ws,Un,On,Q,Y,Me,we,Ae,oe,je,g,Ee,xe,y,Vt,z,S,Ce,le,K,C,x,f,v,Ht,Wt,F,qt,$t,Je,Re,E,R,M,Ne,_e,P,ye,Qe,Pe,Le,De,Fe,Xt,Yt,Kt,Zt,et,tt,nt,st,rt,ve,it,at,ot,lt,ut,ct,dt,ht,ft,pt,mt,gt,xt,_t,yt,vt,St,bt,Tt,Mt,Se,wt,At,rs,Z,Et,jt,Jt,i,kn,Ct,Gn,be,He,zn,ue,Qt,Es,Be,is,as,Nt,s,t,h,or,Hn,W,Ie,Ue,Wn,n,U,e,l,a,A,u,ce,tn,qn,o,os,V,q,Pt,r,ls,Lt,X,Dt,Ft,c,b,O,Xn,T,d,de,ke,Ge,nn,ne,xs,L,sn,_s,_,Yn,H,ze,cs,ds,he,It,qe,ee,hs,rn,an,j,Ps,lr,$e,Ls,w,Us,Os,Ut,D,on,Ot,Ve,Zn,Ts,ln,Ms,kt}from"./main-3h5ga9aq.js";var jf,Nl,rl,$f=(k,Te)=>{for(var[se,We,Rt]of jf||[])for(var Oe=[k],Bt=globalThis,en=Bt.document,Kn,nr,ir,ur,Qn;nr=Oe.pop();)if(!Nl[nr]&&(ir=We[nr])){Nl[nr]=1;for(ur=1;ur<ir.length;ur++)Oe.push(Rt[ir[ur]]);if(!Te&&nr!==k&&(Kn=en&&en.head)){if(rl===void 0)rl=(ur=en.querySelector("meta[property=csp-nonce]"))&&(ur.nonce||ur.getAttribute("nonce"))||"";if(Qn=en.createElement("link"),Qn.rel="modulepreload",Qn.crossOrigin="",rl)Qn.nonce=rl;Qn.href=new Bt.URL(ir[0],se),Kn.appendChild(Qn)}}},rc=(k,Te,se,We)=>{for(var Rt={},Oe=0;Oe<Te.length;Oe++)Rt[Te[Oe]]=se[Oe];(jf||=[]).push([k,Rt,Te]),Nl||={},$f(Te[We],1)};rc(import.meta.url,["2ws9em9n","e6tmyf3v","3h5ga9aq"],[["./main.js",2],["./webgpu-e6tmyf3v.js",2],["./main-3h5ga9aq.js"]],0);
function Su(){let k=null,Te=!1,se=null,We=null;function Rt(Oe,Bt){We=k.requestAnimationFrame(Rt),se(Oe,Bt)}return{start:function(){if(Te===!0)return;if(se===null)return;if(k===null)return;We=k.requestAnimationFrame(Rt),Te=!0},stop:function(){if(k!==null)k.cancelAnimationFrame(We);Te=!1},setAnimationLoop:function(Oe){se=Oe},setContext:function(Oe){k=Oe}}}function uc(k){let Te=new WeakMap;function se(Kn,nr){let{array:ir,usage:ur}=Kn,Qn=ir.byteLength,er=k.createBuffer();k.bindBuffer(nr,er),k.bufferData(nr,ir,ur),Kn.onUploadCallback();let sr;if(ir instanceof Float32Array)sr=k.FLOAT;else if(typeof Float16Array<"u"&&ir instanceof Float16Array)sr=k.HALF_FLOAT;else if(ir instanceof Uint16Array)sr=k.UNSIGNED_SHORT;else if(ir instanceof Int16Array)sr=k.SHORT;else if(ir instanceof Uint32Array)sr=k.UNSIGNED_INT;else if(ir instanceof Int32Array)sr=k.INT;else if(ir instanceof Int8Array)sr=k.BYTE;else if(ir instanceof Uint8Array)sr=k.UNSIGNED_BYTE;else if(ir instanceof Uint8ClampedArray)sr=k.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+ir);return{buffer:er,type:sr,bytesPerElement:ir.BYTES_PER_ELEMENT,version:Kn.version,size:Qn}}function We(Kn,nr,ir){let{array:ur,updateRanges:Qn}=nr;if(k.bindBuffer(ir,Kn),Qn.length===0)k.bufferSubData(ir,0,ur);else{Qn.sort(Rt);let er=0;for(let sr=1;sr<Qn.length;sr++){let cr=Qn[er],tr=Qn[sr];if(tr.start<=cr.start+cr.count+1)cr.count=Math.max(cr.count,tr.start+tr.count-cr.start);else++er,Qn[er]=tr}Qn.length=er+1;for(let sr=0,cr=Qn.length;sr<cr;sr++){let tr=Qn[sr];k.bufferSubData(ir,tr.start*ur.BYTES_PER_ELEMENT,ur,tr.start,tr.count)}nr.clearUpdateRanges()}nr.onUploadCallback()}function Rt(Kn,nr){return Kn.start-nr.start}function Oe(Kn){if(Kn.isInterleavedBufferAttribute)Kn=Kn.data;return Te.get(Kn)}function Bt(Kn){if(Kn.isInterleavedBufferAttribute)Kn=Kn.data;let nr=Te.get(Kn);if(nr)k.deleteBuffer(nr.buffer),Te.delete(Kn)}function en(Kn,nr){if(Kn.isInterleavedBufferAttribute)Kn=Kn.data;if(Kn.isGLBufferAttribute){let ur=Te.get(Kn);if(!ur||ur.version<Kn.version)Te.set(Kn,{buffer:Kn.buffer,type:Kn.type,bytesPerElement:Kn.elementSize,version:Kn.version});return}let ir=Te.get(Kn);if(ir===void 0)Te.set(Kn,se(Kn,nr));else if(ir.version<Kn.version){if(ir.size!==Kn.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");We(ir.buffer,Kn,nr),ir.version=Kn.version}}return{get:Oe,remove:Bt,update:en}}var dc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cc=`#ifdef USE_ALPHAHASH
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
#endif`,pc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gc=`#ifdef USE_AOMAP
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
#endif`,_c=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sc=`#ifdef USE_BATCHING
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
#endif`,vc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ec=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bc=`#ifdef USE_IRIDESCENCE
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
#endif`,Ac=`#ifdef USE_BUMPMAP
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
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nc=`#define PI 3.141592653589793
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
} // validated`,Ic=`vec3 transformedNormal = objectNormal;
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
#endif`,Fc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zc=`#ifdef USE_ENVMAP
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
#endif`,Vc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wc=`#ifdef USE_ENVMAP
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
#endif`,Xc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qc=`#ifdef USE_ENVMAP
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
#endif`,Kc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$c=`#ifdef USE_GRADIENTMAP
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
}`,Qc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,np=`#ifdef USE_ANISOTROPY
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,lp=`uniform sampler2D dfgLUT;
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
}`,fp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`#if defined( USE_POINTS_UV )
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
#endif`,Ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform float backgroundBlurriness;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Ra={alphahash_fragment:dc,alphahash_pars_fragment:cc,alphamap_fragment:pc,alphamap_pars_fragment:mc,alphatest_fragment:hc,alphatest_pars_fragment:xc,aomap_fragment:gc,aomap_pars_fragment:_c,batching_pars_vertex:Sc,batching_vertex:vc,begin_vertex:Ec,beginnormal_vertex:Mc,bsdfs:Tc,iridescence_fragment:bc,bumpmap_pars_fragment:Ac,clipping_planes_fragment:Rc,clipping_planes_pars_fragment:Cc,clipping_planes_pars_vertex:wc,clipping_planes_vertex:Pc,color_fragment:Lc,color_pars_fragment:yc,color_pars_vertex:Dc,color_vertex:Uc,common:Nc,defaultnormal_vertex:Ic,displacementmap_pars_vertex:Fc,displacementmap_vertex:Oc,emissivemap_fragment:Bc,emissivemap_pars_fragment:Hc,colorspace_fragment:kc,colorspace_pars_fragment:Gc,envmap_fragment:zc,envmap_common_pars_fragment:Vc,envmap_pars_fragment:Wc,envmap_pars_vertex:Xc,envmap_physical_pars_fragment:np,envmap_vertex:qc,fog_vertex:Kc,fog_pars_vertex:Yc,fog_fragment:Zc,fog_pars_fragment:jc,gradientmap_pars_fragment:$c,lightmap_pars_fragment:Qc,lights_lambert_fragment:Jc,lights_lambert_pars_fragment:ep,lights_pars_begin:tp,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:lp,lights_fragment_begin:fp,lights_fragment_maps:up,lights_fragment_end:dp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:xp,map_fragment:gp,map_pars_fragment:_p,map_particle_fragment:Sp,map_particle_pars_fragment:vp,metalnessmap_fragment:Ep,metalnessmap_pars_fragment:Mp,morphinstance_vertex:Tp,morphcolor_vertex:bp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:wp,normal_fragment_maps:Pp,normal_pars_fragment:Lp,normal_pars_vertex:yp,normal_vertex:Dp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:Hp,premultiplied_alpha_fragment:kp,project_vertex:Gp,dithering_fragment:zp,dithering_pars_fragment:Vp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:jp,skinning_pars_vertex:$p,skinning_vertex:Qp,skinnormal_vertex:Jp,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:lm,worldpos_vertex:fm,background_vert:um,background_frag:dm,backgroundCube_vert:cm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:hm,depth_vert:xm,depth_frag:gm,distance_vert:_m,distance_frag:Sm,equirect_vert:vm,equirect_frag:Em,linedashed_vert:Mm,linedashed_frag:Tm,meshbasic_vert:bm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:wm,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:ym,meshphong_vert:Dm,meshphong_frag:Um,meshphysical_vert:Nm,meshphysical_frag:Im,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:Bm,points_frag:Hm,shadow_vert:km,shadow_frag:Gm,sprite_vert:zm,sprite_frag:Vm};class ll extends ce{constructor(k=1,Te={}){super(k,k,Te);this.isWebGLCubeRenderTarget=!0;let se={width:k,height:k,depth:1},We=[se,se,se,se,se,se];this.texture=new ne(We),this._setTextureOptions(Te),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(k,Te){this.texture.type=Te.type,this.texture.colorSpace=Te.colorSpace,this.texture.generateMipmaps=Te.generateMipmaps,this.texture.minFilter=Te.minFilter,this.texture.magFilter=Te.magFilter;let se={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},We=new _(5,5,5),Rt=new $e({name:"CubemapFromEquirect",uniforms:an(se.uniforms),vertexShader:se.vertexShader,fragmentShader:se.fragmentShader,side:m,blending:B});Rt.uniforms.tEquirect.value=Te;let Oe=new d(We,Rt),Bt=Te.minFilter;if(Te.minFilter===z)Te.minFilter=y;return new Ve(1,10,this).update(k,Oe),Te.minFilter=Bt,Oe.geometry.dispose(),Oe.material.dispose(),this}clear(k,Te=!0,se=!0,We=!0){let Rt=k.getRenderTarget();for(let Oe=0;Oe<6;Oe++)k.setRenderTarget(this,Oe),k.clear(Te,se,We);k.setRenderTarget(Rt)}}class Bl{constructor(k,Te){this._renderer=k,this._name=Te,this._cubeCamera=new Ve(1,10,null),this._boxMesh=new d(new _(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(k,Te){let se;if(k.mapping===Q||k.mapping===Y){if(this._cubemapMaterial===null)this._cubemapMaterial=Jf(this._name);se=this._cubemapMaterial,se.uniforms.flipEnvMap.value=k.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Qf(this._name);se=this._equirectMaterial}return se.uniforms.envMap.value=k,this.render(Te,0,se),Te}render(k,Te,se){let We=this._boxMesh,Rt=this._cubeCamera;We.material=se,Rt.renderTarget=k,Rt.activeMipmapLevel=Te;let Oe=k.width>>Te;k.viewport.set(0,0,Oe,Oe),Rt.update(this._renderer,We),k.viewport.set(0,0,k.width,k.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Jf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Qf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(k){this._boxMesh.material=k,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function il(k,Te,se){return new ll(k,{minFilter:z,generateMipmaps:Te,type:v,colorSpace:jt,depthBuffer:se})}function Zi(k,Te,se){return new $e({name:k,uniforms:Te,vertexShader:Ra.cube_vert,fragmentShader:se,side:m,blending:B,depthTest:!1,depthWrite:!1})}function Qf(k){return Zi(k+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(k){return Zi(k+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wm=256,eu=256,Xm=512;class vu{constructor(k){this._cubeMapGenerator=new Bl(k,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(k,Te,se=null){let We=Te*9-1,Rt=(We<0?Math.max(We+1,0):Math.pow(2,We))/64,Oe=Math.min(Math.max(Ue(6/Rt),16),Wm),Bt=Math.min(2*Oe,eu),en=2/Bt,Kn=2/Oe,nr=Math.max(Math.sqrt(Math.max(Rt*Rt-Kn*Kn/3-en*en/6,0)),0.25*Kn);if(se!==null&&se.width!==Oe)se.dispose(),se=null;if(se===null)se=il(Oe,!1,!1),se.texture.minFilter=y;let ir=this._getSourceTarget(k);if(this._blurMaterial===null)this._blurMaterial=qm();let ur=this._blurMaterial.uniforms;return ur.envMap.value=ir.texture,ur.falloff.value=-0.5/(nr*nr),ur.level.value=Math.log2(ir.width/Bt),ur.sourceSize.value=Bt,ur.radius.value=Oe>16?Math.ceil(4*nr/en):0,this._cubeMapGenerator.render(se,0,this._blurMaterial),se}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(k){let Te=k.image,We=k.mapping===Q||k.mapping===Y?Te[0].width||Te[0].image.width:Te.width/8,Rt=Math.min(Math.max(Ue(We),eu),Xm);if(this._sourceTarget!==null&&this._sourceTarget.width!==Rt)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=il(Rt,!0,!1);return this._cubeMapGenerator.fromTexture(k,this._sourceTarget),this._sourceTarget}}function qm(){return Zi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ra={common:{diffuse:{value:new r(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l}},envmap:{envMap:{value:null},envMapRotation:{value:new l},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l},normalScale:{value:new n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new r(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new r(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0},uvTransform:{value:new l}},sprite:{diffuse:{value:new r(16777215)},opacity:{value:1},center:{value:new n(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}}},ai={basic:{uniforms:j([ra.common,ra.specularmap,ra.envmap,ra.aomap,ra.lightmap,ra.fog]),vertexShader:Ra.meshbasic_vert,fragmentShader:Ra.meshbasic_frag},lambert:{uniforms:j([ra.common,ra.specularmap,ra.envmap,ra.aomap,ra.lightmap,ra.emissivemap,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.fog,ra.lights,{emissive:{value:new r(0)},envMapIntensity:{value:1}}]),vertexShader:Ra.meshlambert_vert,fragmentShader:Ra.meshlambert_frag},phong:{uniforms:j([ra.common,ra.specularmap,ra.envmap,ra.aomap,ra.lightmap,ra.emissivemap,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.fog,ra.lights,{emissive:{value:new r(0)},specular:{value:new r(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ra.meshphong_vert,fragmentShader:Ra.meshphong_frag},standard:{uniforms:j([ra.common,ra.envmap,ra.aomap,ra.lightmap,ra.emissivemap,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.roughnessmap,ra.metalnessmap,ra.fog,ra.lights,{emissive:{value:new r(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ra.meshphysical_vert,fragmentShader:Ra.meshphysical_frag},toon:{uniforms:j([ra.common,ra.aomap,ra.lightmap,ra.emissivemap,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.gradientmap,ra.fog,ra.lights,{emissive:{value:new r(0)}}]),vertexShader:Ra.meshtoon_vert,fragmentShader:Ra.meshtoon_frag},matcap:{uniforms:j([ra.common,ra.bumpmap,ra.normalmap,ra.displacementmap,ra.fog,{matcap:{value:null}}]),vertexShader:Ra.meshmatcap_vert,fragmentShader:Ra.meshmatcap_frag},points:{uniforms:j([ra.points,ra.fog]),vertexShader:Ra.points_vert,fragmentShader:Ra.points_frag},dashed:{uniforms:j([ra.common,ra.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ra.linedashed_vert,fragmentShader:Ra.linedashed_frag},depth:{uniforms:j([ra.common,ra.displacementmap]),vertexShader:Ra.depth_vert,fragmentShader:Ra.depth_frag},normal:{uniforms:j([ra.common,ra.bumpmap,ra.normalmap,ra.displacementmap,{opacity:{value:1}}]),vertexShader:Ra.meshnormal_vert,fragmentShader:Ra.meshnormal_frag},sprite:{uniforms:j([ra.sprite,ra.fog]),vertexShader:Ra.sprite_vert,fragmentShader:Ra.sprite_frag},background:{uniforms:{uvTransform:{value:new l},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ra.background_vert,fragmentShader:Ra.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l}},vertexShader:Ra.backgroundCube_vert,fragmentShader:Ra.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ra.cube_vert,fragmentShader:Ra.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ra.equirect_vert,fragmentShader:Ra.equirect_frag},distance:{uniforms:j([ra.common,ra.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ra.distance_vert,fragmentShader:Ra.distance_frag},shadow:{uniforms:j([ra.lights,ra.fog,{color:{value:new r(0)},opacity:{value:1}}]),vertexShader:Ra.shadow_vert,fragmentShader:Ra.shadow_frag}};ai.physical={uniforms:j([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l},clearcoatNormalScale:{value:new n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new l},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l},sheen:{value:0},sheenColor:{value:new r(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l},transmissionSamplerSize:{value:new n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l},attenuationDistance:{value:0},attenuationColor:{value:new r(0)},specularColor:{value:new r(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l},anisotropyVector:{value:new n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l}}]),vertexShader:Ra.meshphysical_vert,fragmentShader:Ra.meshphysical_frag};var al={r:0,b:0,g:0},Km=new o,Eu=new l;Eu.set(-1,0,0,0,1,0,0,0,1);function Ym(k,Te,se,We,Rt,Oe){let Bt=new r(0),en=Rt===!0?0:1,Kn,nr,ir=null,ur=0,Qn=null,er=new WeakMap,sr=null;function cr(xr){let _r=xr.isScene===!0?xr.background:null;if(_r&&_r.isTexture){let Vn=_r.mapping;if((Vn===Q||Vn===Y||Vn===Me||Vn===we)&&xr.backgroundBlurriness>0&&_r.isPMREMTexture===!1)_r=tr(xr);else _r=Te.get(_r)}return _r}function tr(xr){let _r=xr.background,Vn=er.get(xr);if(Vn===void 0)Vn={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){Vn.texture.removeEventListener("dispose",Vn.onTextureDispose),Vn.texture=null,Vn.renderTarget.dispose(),Vn.renderTarget=null}},er.set(xr,Vn);let mr=xr.backgroundBlurriness;if(Vn.texture!==_r||Vn.version!==_r.pmremVersion||Vn.blurriness!==mr){let Tr=_r.image;if(!(Tr&&(_r.isCubeTexture===!0?Tr.length===6&&Tr.includes(void 0)===!1:Tr.height>0)))return null;if(sr===null)sr=new vu(k);if(Vn.renderTarget=sr.fromTexture(_r,mr,Vn.renderTarget),Vn.texture!==_r){if(Vn.texture!==null)Vn.texture.removeEventListener("dispose",Vn.onTextureDispose);_r.addEventListener("dispose",Vn.onTextureDispose),Vn.texture=_r}Vn.version=_r.pmremVersion,Vn.blurriness=mr}return Vn.renderTarget.texture}function $n(xr){let _r=!1,Vn=cr(xr);if(Vn===null)gr(Bt,en);else if(Vn&&Vn.isColor)gr(Vn,1),_r=!0;let mr=k.xr.getEnvironmentBlendMode();if(mr==="additive")se.buffers.color.setClear(0,0,0,1,Oe);else if(mr==="alpha-blend")se.buffers.color.setClear(0,0,0,0,Oe);if(k.autoClear||_r)se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),k.clear(k.autoClearColor,k.autoClearDepth,k.autoClearStencil)}function fr(xr,_r){let Vn=cr(_r);if(Vn&&Vn.isCubeTexture){if(nr===void 0)nr=new d(new _(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:an(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:m,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),nr.geometry.deleteAttribute("normal"),nr.geometry.deleteAttribute("uv"),nr.onBeforeRender=function(mr,Tr,Ur){this.matrixWorld.copyPosition(Ur.matrixWorld)},Object.defineProperty(nr.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),We.update(nr);if(nr.material.uniforms.envMap.value=Vn,nr.material.uniforms.backgroundBlurriness.value=_r.backgroundBlurriness,nr.material.uniforms.backgroundIntensity.value=_r.backgroundIntensity,nr.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(_r.backgroundRotation)).transpose(),Vn.isRenderTargetTexture===!1)nr.material.uniforms.backgroundRotation.value.premultiply(Eu);if(nr.material.toneMapped=a.getTransfer(Vn.colorSpace)!==i,ir!==Vn||ur!==Vn.version||Qn!==k.toneMapping)nr.material.needsUpdate=!0,ir=Vn,ur=Vn.version,Qn=k.toneMapping;nr.layers.enableAll(),xr.unshift(nr,nr.geometry,nr.material,0,0,null)}else if(Vn&&Vn.isTexture){if(Kn===void 0)Kn=new d(new he(2,2),new $e({name:"BackgroundMaterial",uniforms:an(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:J,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Kn.geometry.deleteAttribute("normal"),Object.defineProperty(Kn.material,"map",{get:function(){return this.uniforms.t2D.value}}),We.update(Kn);if(Kn.material.uniforms.t2D.value=Vn,Kn.material.uniforms.backgroundIntensity.value=_r.backgroundIntensity,Kn.material.toneMapped=a.getTransfer(Vn.colorSpace)!==i,Vn.matrixAutoUpdate===!0)Vn.updateMatrix();if(Kn.material.uniforms.uvTransform.value.copy(Vn.matrix),ir!==Vn||ur!==Vn.version||Qn!==k.toneMapping)Kn.material.needsUpdate=!0,ir=Vn,ur=Vn.version,Qn=k.toneMapping;Kn.layers.enableAll(),xr.unshift(Kn,Kn.geometry,Kn.material,0,0,null)}}function gr(xr,_r){xr.getRGB(al,Ps(k)),se.buffers.color.setClear(al.r,al.g,al.b,_r,Oe)}function pr(){if(nr!==void 0)nr.geometry.dispose(),nr.material.dispose(),nr=void 0;if(Kn!==void 0)Kn.geometry.dispose(),Kn.material.dispose(),Kn=void 0;if(er=new WeakMap,sr!==null)sr.dispose(),sr=null}return{getClearColor:function(){return Bt},setClearColor:function(xr,_r=1){Bt.set(xr),en=_r,gr(Bt,en)},getClearAlpha:function(){return en},setClearAlpha:function(xr){en=xr,gr(Bt,en)},render:$n,addToRenderList:fr,dispose:pr}}function Zm(k,Te){let se=k.getParameter(k.MAX_VERTEX_ATTRIBS),We={},Rt=Qn(null),Oe=Rt,Bt=!1;function en(Rr,Lr,Cr,yr,Or){let Vr=!1,wr=ur(Rr,yr,Cr,Lr);if(Oe!==wr)Oe=wr,nr(Oe.object);if(Vr=er(Rr,yr,Cr,Or),Vr)sr(Rr,yr,Cr,Or);if(Or!==null)Te.update(Or,k.ELEMENT_ARRAY_BUFFER);if(Vr||Bt){if(Bt=!1,pr(Rr,Lr,Cr,yr),Or!==null)k.bindBuffer(k.ELEMENT_ARRAY_BUFFER,Te.get(Or).buffer)}}function Kn(){return k.createVertexArray()}function nr(Rr){return k.bindVertexArray(Rr)}function ir(Rr){return k.deleteVertexArray(Rr)}function ur(Rr,Lr,Cr,yr){let Or=yr.wireframe===!0,Vr=We[Lr.id];if(Vr===void 0)Vr={},We[Lr.id]=Vr;let wr=Rr.isInstancedMesh===!0?Rr.id:0,Yr=Vr[wr];if(Yr===void 0)Yr={},Vr[wr]=Yr;let Hr=Yr[Cr.id];if(Hr===void 0)Hr={},Yr[Cr.id]=Hr;let Wr=Hr[Or];if(Wr===void 0)Wr=Qn(Kn()),Hr[Or]=Wr;return Wr}function Qn(Rr){let Lr=[],Cr=[],yr=[];for(let Or=0;Or<se;Or++)Lr[Or]=0,Cr[Or]=0,yr[Or]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Lr,enabledAttributes:Cr,attributeDivisors:yr,object:Rr,attributes:{},index:null}}function er(Rr,Lr,Cr,yr){let Or=Oe.attributes,Vr=Lr.attributes,wr=0,Yr=Cr.getAttributes();for(let Hr in Yr)if(Yr[Hr].location>=0){let _a=Or[Hr],ca=Vr[Hr];if(ca===void 0){if(Hr==="instanceMatrix"&&Rr.instanceMatrix)ca=Rr.instanceMatrix;if(Hr==="instanceColor"&&Rr.instanceColor)ca=Rr.instanceColor}if(_a===void 0)return!0;if(_a.attribute!==ca)return!0;if(ca&&_a.data!==ca.data)return!0;wr++}if(Oe.attributesNum!==wr)return!0;if(Oe.index!==yr)return!0;return!1}function sr(Rr,Lr,Cr,yr){let Or={},Vr=Lr.attributes,wr=0,Yr=Cr.getAttributes();for(let Hr in Yr)if(Yr[Hr].location>=0){let _a=Vr[Hr];if(_a===void 0){if(Hr==="instanceMatrix"&&Rr.instanceMatrix)_a=Rr.instanceMatrix;if(Hr==="instanceColor"&&Rr.instanceColor)_a=Rr.instanceColor}let ca={};if(ca.attribute=_a,_a&&_a.data)ca.data=_a.data;Or[Hr]=ca,wr++}Oe.attributes=Or,Oe.attributesNum=wr,Oe.index=yr}function cr(){let Rr=Oe.newAttributes;for(let Lr=0,Cr=Rr.length;Lr<Cr;Lr++)Rr[Lr]=0}function tr(Rr){$n(Rr,0)}function $n(Rr,Lr){let Cr=Oe.newAttributes,yr=Oe.enabledAttributes,Or=Oe.attributeDivisors;if(Cr[Rr]=1,yr[Rr]===0)k.enableVertexAttribArray(Rr),yr[Rr]=1;if(Or[Rr]!==Lr)k.vertexAttribDivisor(Rr,Lr),Or[Rr]=Lr}function fr(){let Rr=Oe.newAttributes,Lr=Oe.enabledAttributes;for(let Cr=0,yr=Lr.length;Cr<yr;Cr++)if(Lr[Cr]!==Rr[Cr])k.disableVertexAttribArray(Cr),Lr[Cr]=0}function gr(Rr,Lr,Cr,yr,Or,Vr,wr){if(wr===!0)k.vertexAttribIPointer(Rr,Lr,Cr,Or,Vr);else k.vertexAttribPointer(Rr,Lr,Cr,yr,Or,Vr)}function pr(Rr,Lr,Cr,yr){cr();let Or=yr.attributes,Vr=Cr.getAttributes(),wr=Lr.defaultAttributeValues;for(let Yr in Vr){let Hr=Vr[Yr];if(Hr.location>=0){let Wr=Or[Yr];if(Wr===void 0){if(Yr==="instanceMatrix"&&Rr.instanceMatrix)Wr=Rr.instanceMatrix;if(Yr==="instanceColor"&&Rr.instanceColor)Wr=Rr.instanceColor}if(Wr!==void 0){let _a=Wr.normalized,ca=Wr.itemSize,Gr=Te.get(Wr);if(Gr===void 0)continue;let{buffer:qr,type:ua,bytesPerElement:Sa}=Gr,Ma=ua===k.INT||ua===k.UNSIGNED_INT||Wr.gpuType===C;if(Wr.isInterleavedBufferAttribute){let ma=Wr.data,ja=ma.isInterleavedBuffer===!0?ma.stride:ma.itemSize,Ia=Wr.offset;if(ma.isInstancedInterleavedBuffer||ma.isInstancedBufferAttribute){for(let ya=0;ya<Hr.locationSize;ya++)$n(Hr.location+ya,ma.meshPerAttribute);if(Rr.isInstancedMesh!==!0&&yr._maxInstanceCount===void 0)yr._maxInstanceCount=ma.meshPerAttribute*ma.count}else for(let ya=0;ya<Hr.locationSize;ya++)tr(Hr.location+ya);k.bindBuffer(k.ARRAY_BUFFER,qr);for(let ya=0;ya<Hr.locationSize;ya++)gr(Hr.location+ya,ca/Hr.locationSize,ua,_a,ja*Sa,(Ia+ca/Hr.locationSize*ya)*Sa,Ma)}else{if(Wr.isInstancedBufferAttribute){for(let ma=0;ma<Hr.locationSize;ma++)$n(Hr.location+ma,Wr.meshPerAttribute);if(Rr.isInstancedMesh!==!0&&yr._maxInstanceCount===void 0)yr._maxInstanceCount=Wr.meshPerAttribute*Wr.count}else for(let ma=0;ma<Hr.locationSize;ma++)tr(Hr.location+ma);k.bindBuffer(k.ARRAY_BUFFER,qr);for(let ma=0;ma<Hr.locationSize;ma++)gr(Hr.location+ma,ca/Hr.locationSize,ua,_a,ca*Sa,ca/Hr.locationSize*ma*Sa,Ma)}}else if(wr!==void 0){let _a=wr[Yr];if(_a!==void 0)switch(_a.length){case 2:k.vertexAttrib2fv(Hr.location,_a);break;case 3:k.vertexAttrib3fv(Hr.location,_a);break;case 4:k.vertexAttrib4fv(Hr.location,_a);break;default:k.vertexAttrib1fv(Hr.location,_a)}}}}fr()}function xr(){Tr();for(let Rr in We){let Lr=We[Rr];for(let Cr in Lr){let yr=Lr[Cr];for(let Or in yr){let Vr=yr[Or];for(let wr in Vr)ir(Vr[wr].object),delete Vr[wr];delete yr[Or]}}delete We[Rr]}}function _r(Rr){if(We[Rr.id]===void 0)return;let Lr=We[Rr.id];for(let Cr in Lr){let yr=Lr[Cr];for(let Or in yr){let Vr=yr[Or];for(let wr in Vr)ir(Vr[wr].object),delete Vr[wr];delete yr[Or]}}delete We[Rr.id]}function Vn(Rr){for(let Lr in We){let Cr=We[Lr];for(let yr in Cr){let Or=Cr[yr];if(Or[Rr.id]===void 0)continue;let Vr=Or[Rr.id];for(let wr in Vr)ir(Vr[wr].object),delete Vr[wr];delete Or[Rr.id]}}}function mr(Rr){for(let Lr in We){let Cr=We[Lr],yr=Rr.isInstancedMesh===!0?Rr.id:0,Or=Cr[yr];if(Or===void 0)continue;for(let Vr in Or){let wr=Or[Vr];for(let Yr in wr)ir(wr[Yr].object),delete wr[Yr];delete Or[Vr]}if(delete Cr[yr],Object.keys(Cr).length===0)delete We[Lr]}}function Tr(){if(Ur(),Bt=!0,Oe===Rt)return;Oe=Rt,nr(Oe.object)}function Ur(){Rt.geometry=null,Rt.program=null,Rt.wireframe=!1}return{setup:en,reset:Tr,resetDefaultState:Ur,dispose:xr,releaseStatesOfGeometry:_r,releaseStatesOfObject:mr,releaseStatesOfProgram:Vn,initAttributes:cr,enableAttribute:tr,disableUnusedAttributes:fr}}function jm(k,Te,se){let We;function Rt(Kn){We=Kn}function Oe(Kn,nr){k.drawArrays(We,Kn,nr),se.update(nr,We,1)}function Bt(Kn,nr,ir){if(ir===0)return;k.drawArraysInstanced(We,Kn,nr,ir),se.update(nr,We,ir)}function en(Kn,nr,ir){if(ir===0)return;Te.get("WEBGL_multi_draw").multiDrawArraysWEBGL(We,Kn,0,nr,0,ir);let Qn=0;for(let er=0;er<ir;er++)Qn+=nr[er];se.update(Qn,We,1)}this.setMode=Rt,this.render=Oe,this.renderInstances=Bt,this.renderMultiDraw=en}function $m(k,Te,se,We){let Rt;function Oe(){if(Rt!==void 0)return Rt;if(Te.has("EXT_texture_filter_anisotropic")===!0){let Vn=Te.get("EXT_texture_filter_anisotropic");Rt=k.getParameter(Vn.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Rt=0;return Rt}function Bt(Vn){if(Vn!==E&&We.convert(Vn)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function en(Vn){let mr=Vn===v&&(Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float"));if(Vn!==S&&Vn!==f&&!mr&&We.convert(Vn)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Kn(Vn){if(Vn==="highp"){if(k.getShaderPrecisionFormat(k.VERTEX_SHADER,k.HIGH_FLOAT).precision>0&&k.getShaderPrecisionFormat(k.FRAGMENT_SHADER,k.HIGH_FLOAT).precision>0)return"highp";Vn="mediump"}if(Vn==="mediump"){if(k.getShaderPrecisionFormat(k.VERTEX_SHADER,k.MEDIUM_FLOAT).precision>0&&k.getShaderPrecisionFormat(k.FRAGMENT_SHADER,k.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let nr=se.precision!==void 0?se.precision:"highp",ir=Kn(nr);if(ir!==nr)s("WebGLRenderer:",nr,"not supported, using",ir,"instead."),nr=ir;let ur=se.reversedDepthBuffer===!0&&Te.has("EXT_clip_control"),Qn=se.logarithmicDepthBuffer===!0&&ur===!1;if(se.reversedDepthBuffer===!0&&ur===!1)s("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(se.logarithmicDepthBuffer===!0&&ur===!0)s("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let er=k.getParameter(k.MAX_TEXTURE_IMAGE_UNITS),sr=k.getParameter(k.MAX_VERTEX_TEXTURE_IMAGE_UNITS),cr=k.getParameter(k.MAX_TEXTURE_SIZE),tr=k.getParameter(k.MAX_CUBE_MAP_TEXTURE_SIZE),$n=k.getParameter(k.MAX_VERTEX_ATTRIBS),fr=k.getParameter(k.MAX_VERTEX_UNIFORM_VECTORS),gr=k.getParameter(k.MAX_VARYING_VECTORS),pr=k.getParameter(k.MAX_FRAGMENT_UNIFORM_VECTORS),xr=k.getParameter(k.MAX_SAMPLES),_r=k.getParameter(k.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Oe,getMaxPrecision:Kn,textureFormatReadable:Bt,textureTypeReadable:en,precision:nr,logarithmicDepthBuffer:Qn,reversedDepthBuffer:ur,maxTextures:er,maxVertexTextures:sr,maxTextureSize:cr,maxCubemapSize:tr,maxAttributes:$n,maxVertexUniforms:fr,maxVaryings:gr,maxFragmentUniforms:pr,maxSamples:xr,samples:_r}}function Qm(k){let Te=this,se=null,We=0,Rt=!1,Oe=!1,Bt=new O,en=new l,Kn={value:null,needsUpdate:!1};this.uniform=Kn,this.numPlanes=0,this.numIntersection=0,this.init=function(ur,Qn){let er=ur.length!==0||Qn||We!==0||Rt;return Rt=Qn,We=ur.length,er},this.beginShadows=function(){Oe=!0,ir(null)},this.endShadows=function(){Oe=!1},this.setGlobalState=function(ur,Qn){se=ir(ur,Qn,0)},this.setState=function(ur,Qn,er){let{clippingPlanes:sr,clipIntersection:cr,clipShadows:tr}=ur,$n=k.get(ur);if(!Rt||sr===null||sr.length===0||Oe&&!tr)if(Oe)ir(null);else nr();else{let fr=Oe?0:We,gr=fr*4,pr=$n.clippingState||null;Kn.value=pr,pr=ir(sr,Qn,gr,er);for(let xr=0;xr!==gr;++xr)pr[xr]=se[xr];$n.clippingState=pr,this.numIntersection=cr?this.numPlanes:0,this.numPlanes+=fr}};function nr(){if(Kn.value!==se)Kn.value=se,Kn.needsUpdate=We>0;Te.numPlanes=We,Te.numIntersection=0}function ir(ur,Qn,er,sr){let cr=ur!==null?ur.length:0,tr=null;if(cr!==0){if(tr=Kn.value,sr!==!0||tr===null){let $n=er+cr*4,fr=Qn.matrixWorldInverse;if(en.getNormalMatrix(fr),tr===null||tr.length<$n)tr=new Float32Array($n);for(let gr=0,pr=er;gr!==cr;++gr,pr+=4)Bt.copy(ur[gr]).applyMatrix4(fr,en),Bt.normal.toArray(tr,pr),tr[pr+3]=Bt.constant}Kn.value=tr,Kn.needsUpdate=!0}return Te.numPlanes=cr,Te.numIntersection=0,tr}}var tu=256,Jm=3,eh=20,Mu=256,Tu=16,th=3,nh=new e,rh=new r;class sl{constructor(k){this._renderer=k,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(k,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(k,Te=0,se=0.1,We=100,Rt={}){let{size:Oe=256,position:Bt=nh}=Rt,en=this._renderer;this._setSize(Oe);let Kn=this._allocateTarget(),nr=this._getSourceTarget(!0);if(Te>0)nr.texture.mipmapsAutoUpdate=!1;let{autoClear:ir,autoClearColor:ur,autoClearDepth:Qn,autoClearStencil:er}=en,sr=k.background;if(en.autoClear=!0,en.autoClearColor=!0,en.autoClearDepth=!0,en.autoClearStencil=!0,sr===null)k.background=en.getClearColor(rh);let cr=new Ve(se,We,nr);if(cr.position.copy(Bt),cr.update(en,k),en.autoClear=ir,en.autoClearColor=ur,en.autoClearDepth=Qn,en.autoClearStencil=er,k.background=sr,Te>0)nr.texture.mipmapsAutoUpdate=!0,this._blur(Kn,Te);return this._applyPMREM(Kn),Kn}fromEquirectangular(k,Te=null){return this._fromTexture(k,Te)}fromCubemap(k,Te=null){return this._fromTexture(k,Te)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(k,Te){return Te>0?1-Math.sqrt(1-k/Te):0}_setSize(k){this._cubeSize=Math.max(tu,Ue(k))}_fromTexture(k,Te){if(k.mapping===Q||k.mapping===Y)this._setSize(k.image.length===0?tu:k.image[0].width||k.image[0].image.width);else this._setSize(k.image.width/4);let se=Te||this._allocateTarget();return this._cubeMapGenerator.fromTexture(k,this._getSourceTarget()),this._applyPMREM(se),se}_allocateTarget(){let k=this._cubeSize,Te=il(k,!1,!1),se=Math.log2(k)-Jm;for(let We=0;We<=se;We++)Te.texture.mipmaps.push({width:k>>We,height:k>>We});return Te.texture.name="PMREM",Te.texture.isPMREMTexture=!0,Te}_getSourceTarget(k=!1){let Te=this._cubeSize,se=this._sourceTarget;if(se===null||se.width!==Te||k&&se.depthBuffer===!1){if(se!==null)se.dispose();this._sourceTarget=il(Te,!0,k)}return this._sourceTarget}_applyPMREM(k){if(this._ggxMaterial===null)this._ggxMaterial=ah(),this._integrationMaterial=oh();let Te=this._cubeSize,se=k.texture.mipmaps.length-1,We=this._ggxMaterial.uniforms;We.envMap.value=this._sourceTarget.texture;let Rt=this._integrationMaterial.uniforms;Rt.envMap.value=this._sourceTarget.texture,Rt.sourceLod.value=Math.log2(Te/Tu);for(let Oe=0;Oe<=se;Oe++){let Bt=sl.lodToRoughness(Oe,se);if(Oe>se-th)Rt.roughness.value=Bt,this._cubeMapGenerator.render(k,Oe,this._integrationMaterial);else{let en=Bt>0?Math.log2(Te)+0.5*Math.log2(6/(Mu*Math.pow(Bt,4)))+0.5:0;We.roughness.value=Bt,We.lodBias.value=en,this._cubeMapGenerator.render(k,Oe,this._ggxMaterial)}}}_blur(k,Te){if(this._blurMaterial===null)this._blurMaterial=ih();let se=this._blurMaterial,We=se.uniforms,Rt=this._sourceTarget;We.sigma.value=Math.min(Te,Math.PI)/Math.SQRT2,We.envMap.value=Rt.texture,this._cubeMapGenerator.render(k,0,se),We.envMap.value=k.texture,this._cubeMapGenerator.render(Rt,0,se)}}function ah(){return Zi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mu}u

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
	`)}function oh(){return Zi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tu}},`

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
	`)}function ih(){return Zi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eh}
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
	`)}function sh(k){let Te=new WeakMap,se=new WeakMap,We=null;function Rt(Qn,er=!1){if(Qn===null||Qn===void 0)return null;if(er)return Bt(Qn);return Oe(Qn)}function Oe(Qn){if(Qn&&Qn.isTexture){let er=Qn.mapping;if(er===Me||er===we)if(Te.has(Qn)){let sr=Te.get(Qn).texture;return en(sr,Qn.mapping)}else{let sr=Qn.image;if(sr&&sr.height>0){let cr=new ll(sr.height);return cr.fromEquirectangularTexture(k,Qn),Te.set(Qn,cr),Qn.addEventListener("dispose",nr),en(cr.texture,Qn.mapping)}else return null}}return Qn}function Bt(Qn){if(Qn&&Qn.isTexture&&Qn.isPMREMTexture!==!0){let er=Qn.mapping,sr=er===Me||er===we,cr=er===Q||er===Y;if(sr||cr){let tr=se.get(Qn),$n=tr!==void 0?tr.texture.pmremVersion:0;if(Qn.isRenderTargetTexture&&Qn.pmremVersion!==$n){if(We===null)We=new sl(k);return tr=sr?We.fromEquirectangular(Qn,tr):We.fromCubemap(Qn,tr),tr.texture.pmremVersion=Qn.pmremVersion,se.set(Qn,tr),tr.texture}else if(tr!==void 0)return tr.texture;else{let fr=Qn.image;if(sr&&fr&&fr.height>0||cr&&fr&&Kn(fr)){if(We===null)We=new sl(k);return tr=sr?We.fromEquirectangular(Qn):We.fromCubemap(Qn),tr.texture.pmremVersion=Qn.pmremVersion,se.set(Qn,tr),Qn.addEventListener("dispose",ir),tr.texture}else return null}}}return Qn}function en(Qn,er){if(er===Me)Qn.mapping=Q;else if(er===we)Qn.mapping=Y;return Qn}function Kn(Qn){let er=0,sr=6;for(let cr=0;cr<sr;cr++)if(Qn[cr]!==void 0)er++;return er===sr}function nr(Qn){let er=Qn.target;er.removeEventListener("dispose",nr);let sr=Te.get(er);if(sr!==void 0)Te.delete(er),sr.dispose()}function ir(Qn){let er=Qn.target;er.removeEventListener("dispose",ir);let sr=se.get(er);if(sr!==void 0)se.delete(er),sr.dispose()}function ur(){if(Te=new WeakMap,se=new WeakMap,We!==null)We.dispose(),We=null}return{get:Rt,dispose:ur}}function lh(k){let Te={};function se(We){if(Te[We]!==void 0)return Te[We];let Rt=k.getExtension(We);return Te[We]=Rt,Rt}return{has:function(We){return se(We)!==null},init:function(){se("EXT_color_buffer_float"),se("WEBGL_clip_cull_distance"),se("OES_texture_float_linear"),se("EXT_color_buffer_half_float"),se("WEBGL_multisampled_render_to_texture"),se("WEBGL_render_shared_exponent")},get:function(We){let Rt=se(We);if(Rt===null)h("WebGLRenderer: "+We+" extension not supported.");return Rt}}}function fh(k,Te,se,We){let Rt={},Oe=new WeakMap,Bt=new FinalizationRegistry((sr)=>delete Rt[sr]);function en(sr){Kn(sr.target)}function Kn(sr){if(sr.index!==null)Te.remove(sr.index);for(let tr in sr.attributes)Te.remove(sr.attributes[tr]);sr.removeEventListener("dispose",en),delete Rt[sr.id],Bt.unregister(sr);let cr=Oe.get(sr);if(cr)Te.remove(cr),Oe.delete(sr);if(We.releaseStatesOfGeometry(sr),sr.isInstancedBufferGeometry===!0)delete sr._maxInstanceCount;se.memory.geometries--}function nr(sr,cr){if(Rt[cr.id]!==void 0)return cr;return cr.addEventListener("dispose",en),Rt[cr.id]=new WeakRef(cr),Bt.register(cr,cr.id,cr),se.memory.geometries++,cr}function ir(sr){let cr=sr.attributes;for(let tr in cr)Te.update(cr[tr],k.ARRAY_BUFFER)}function ur(sr){let cr=sr.index,tr=sr.attributes.position,$n=0;if(tr===void 0)return;let fr=cr!==null?cr.count:tr.count-1,pr=new(tr.count>=65535?Ft:Dt)(Math.ceil(fr/3)*6,1),xr=pr.array;if(cr!==null){let Vn=cr.array;$n=cr.version;for(let mr=0,Tr=0;mr<fr;mr+=3){let Ur=Vn[mr+0],Rr=Vn[mr+1],Lr=Vn[mr+2];xr[Tr++]=Ur,xr[Tr++]=Rr,xr[Tr++]=Rr,xr[Tr++]=Lr,xr[Tr++]=Lr,xr[Tr++]=Ur}}else{$n=tr.version;for(let Vn=0,mr=0;Vn<fr;Vn+=3){let Tr=Vn+0,Ur=Vn+1,Rr=Vn+2;xr[mr++]=Tr,xr[mr++]=Ur,xr[mr++]=Ur,xr[mr++]=Rr,xr[mr++]=Rr,xr[mr++]=Tr}}pr.version=$n;let _r=Oe.get(sr);if(_r)Te.remove(_r);Oe.set(sr,pr)}function Qn(sr){let cr=Oe.get(sr);if(cr){let tr=sr.index;if(tr!==null){if(cr.version<tr.version)ur(sr)}}else ur(sr);return Oe.get(sr)}function er(){for(let sr in Rt){let cr=Rt[sr].deref();if(cr!==void 0)Kn(cr)}}return{get:nr,update:ir,getWireframeAttribute:Qn,dispose:er}}function uh(k,Te,se){let We;function Rt(ur){We=ur}let Oe,Bt;function en(ur){Oe=ur.type,Bt=ur.bytesPerElement}function Kn(ur,Qn){k.drawElements(We,Qn,Oe,ur*Bt),se.update(Qn,We,1)}function nr(ur,Qn,er){if(er===0)return;k.drawElementsInstanced(We,Qn,Oe,ur*Bt,er),se.update(Qn,We,er)}function ir(ur,Qn,er){if(er===0)return;Te.get("WEBGL_multi_draw").multiDrawElementsWEBGL(We,Qn,0,Oe,ur,0,er);let cr=0;for(let tr=0;tr<er;tr++)cr+=Qn[tr];se.update(cr,We,1)}this.setMode=Rt,this.setIndex=en,this.render=Kn,this.renderInstances=nr,this.renderMultiDraw=ir}function dh(k){let Te={geometries:0,textures:0},se={frame:0,calls:0,triangles:0,points:0,lines:0};function We(Oe,Bt,en){switch(se.calls++,Bt){case k.TRIANGLES:se.triangles+=en*(Oe/3);break;case k.LINES:se.lines+=en*(Oe/2);break;case k.LINE_STRIP:se.lines+=en*(Oe-1);break;case k.LINE_LOOP:se.lines+=en*Oe;break;case k.POINTS:se.points+=en*Oe;break;default:t("WebGLInfo: Unknown draw mode:",Bt);break}}function Rt(){se.calls=0,se.triangles=0,se.points=0,se.lines=0}return{memory:Te,render:se,programs:null,autoReset:!0,reset:Rt,update:We}}function ch(k,Te,se){let We=new WeakMap,Rt=new u;function Oe(Bt,en,Kn){let nr=Bt.morphTargetInfluences,ir=en.morphAttributes.position||en.morphAttributes.normal||en.morphAttributes.color,ur=ir!==void 0?ir.length:0,Qn=We.get(en);if(Qn===void 0||Qn.count!==ur){let Tr=function(){Vn.dispose(),We.delete(en),en.removeEventListener("dispose",Tr)};if(Qn!==void 0)Qn.texture.dispose();let er=en.morphAttributes.position!==void 0,sr=en.morphAttributes.normal!==void 0,cr=en.morphAttributes.color!==void 0,tr=en.morphAttributes.position||[],$n=en.morphAttributes.normal||[],fr=en.morphAttributes.color||[],gr=0;if(er===!0)gr=1;if(sr===!0)gr=2;if(cr===!0)gr=3;let pr=en.attributes.position.count*gr,xr=1;if(pr>Te.maxTextureSize)xr=Math.ceil(pr/Te.maxTextureSize),pr=Te.maxTextureSize;let _r=new Float32Array(pr*xr*4*ur),Vn=new tn(_r,pr,xr,ur);Vn.type=f,Vn.needsUpdate=!0;let mr=gr*4;for(let Ur=0;Ur<ur;Ur++){let Rr=tr[Ur],Lr=$n[Ur],Cr=fr[Ur],yr=pr*xr*4*Ur;for(let Or=0;Or<Rr.count;Or++){let Vr=Or*mr;if(er===!0)Rt.fromBufferAttribute(Rr,Or),_r[yr+Vr+0]=Rt.x,_r[yr+Vr+1]=Rt.y,_r[yr+Vr+2]=Rt.z,_r[yr+Vr+3]=0;if(sr===!0)Rt.fromBufferAttribute(Lr,Or),_r[yr+Vr+4]=Rt.x,_r[yr+Vr+5]=Rt.y,_r[yr+Vr+6]=Rt.z,_r[yr+Vr+7]=0;if(cr===!0)Rt.fromBufferAttribute(Cr,Or),_r[yr+Vr+8]=Rt.x,_r[yr+Vr+9]=Rt.y,_r[yr+Vr+10]=Rt.z,_r[yr+Vr+11]=Cr.itemSize===4?Rt.w:1}}Qn={count:ur,texture:Vn,size:new n(pr,xr)},We.set(en,Qn),en.addEventListener("dispose",Tr)}if(Bt.isInstancedMesh===!0&&Bt.morphTexture!==null)Kn.getUniforms().setValue(k,"morphTexture",Bt.morphTexture,se);else{let er=0;for(let cr=0;cr<nr.length;cr++)er+=nr[cr];let sr=en.morphTargetsRelative?1:1-er;Kn.getUniforms().setValue(k,"morphTargetBaseInfluence",sr),Kn.getUniforms().setValue(k,"morphTargetInfluences",nr)}Kn.getUniforms().setValue(k,"morphTargetsTexture",Qn.texture,se),Kn.getUniforms().setValue(k,"morphTargetsTextureSize",Qn.size)}return{update:Oe}}function ph(k,Te,se,We,Rt){let Oe=new WeakMap;function Bt(nr){let ir=Rt.render.frame,ur=nr.geometry,Qn=Te.get(nr,ur);if(Oe.get(Qn)!==ir)Te.update(Qn),Oe.set(Qn,ir);if(nr.isInstancedMesh){if(nr.hasEventListener("dispose",Kn)===!1)nr.addEventListener("dispose",Kn);if(Oe.get(nr)!==ir){if(se.update(nr.instanceMatrix,k.ARRAY_BUFFER),nr.instanceColor!==null)se.update(nr.instanceColor,k.ARRAY_BUFFER);Oe.set(nr,ir)}}if(nr.isSkinnedMesh){let er=nr.skeleton;if(Oe.get(er)!==ir)er.update(),Oe.set(er,ir)}return Qn}function en(){Oe=new WeakMap}function Kn(nr){let ir=nr.target;if(ir.removeEventListener("dispose",Kn),We.releaseStatesOfObject(ir),se.remove(ir.instanceMatrix),ir.instanceColor!==null)se.remove(ir.instanceColor)}return{update:Bt,dispose:en}}var mh={[Dn]:"LINEAR_TONE_MAPPING",[Fn]:"REINHARD_TONE_MAPPING",[Bn]:"CINEON_TONE_MAPPING",[In]:"ACES_FILMIC_TONE_MAPPING",[Un]:"AGX_TONE_MAPPING",[On]:"NEUTRAL_TONE_MAPPING",[ws]:"CUSTOM_TONE_MAPPING"};function hh(k,Te,se,We,Rt,Oe){let Bt=new ce(Te,se,{type:k,depthBuffer:Rt,stencilBuffer:Oe,samples:We?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),en=null,Kn=null,nr=null,ir=new b;ir.setAttribute("position",new c([-1,3,0,-1,-1,0,3,-1,0],3)),ir.setAttribute("uv",new c([0,2,0,0,2,0],2));let ur=new Ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),Qn=new d(ir,ur),er=new on(-1,1,1,-1,0,1),sr=null,cr=null,tr=!1,$n,fr=null,gr=[],pr=!1,xr=performance.now();this.setSize=function(_r,Vn){if(Bt.setSize(_r,Vn),en!==null)en.setSize(_r,Vn);if(Kn!==null)Kn.setSize(_r,Vn);for(let mr=0;mr<gr.length;mr++){let Tr=gr[mr];if(Tr.setSize)Tr.setSize(_r,Vn)}},this.setEffects=function(_r){gr=_r,pr=gr.length>0&&gr[0].isRenderPass===!0;let{width:Vn,height:mr}=Bt;if(gr.length>0&&en===null)en=new ce(Vn,mr,{type:v,depthBuffer:!1,stencilBuffer:!1}),Kn=new ce(Vn,mr,{type:v,depthBuffer:!1,stencilBuffer:!1});let Tr=Rt===!0&&gr.some((Ur)=>Ur.needsDepthTexture===!0);if(Tr!==(Bt.depthTexture!==null)){if(Tr===!0&&nr===null){if(nr=new L(Vn,mr),Oe===!0)nr.format=M,nr.type=F}Bt.dispose(),Bt.depthTexture=Tr?nr:null,Bt.resolveDepthBuffer=Tr,Bt.storeMultisampledDepthBuffer=Tr}for(let Ur=0;Ur<gr.length;Ur++){let Rr=gr[Ur];if(Rr.setSize)Rr.setSize(Vn,mr);if(Tr&&Rr.needsDepthTexture===!0&&Rr.setDepthTexture)Rr.setDepthTexture(nr)}},this.begin=function(_r,Vn){if(tr)return!1;if(_r.toneMapping===N&&gr.length===0)return!1;if(fr=Vn,Vn!==null){let{width:mr,height:Tr}=Vn;if(Bt.width!==mr||Bt.height!==Tr)this.setSize(mr,Tr)}if(pr===!1)_r.setRenderTarget(Bt);return $n=_r.toneMapping,_r.toneMapping=N,!0},this.hasRenderPass=function(){return pr},this.end=function(_r){_r.toneMapping=$n,tr=!0;let Vn=performance.now(),mr=(Vn-xr)/1000;xr=Vn;let Tr=Bt,Ur=en;for(let Rr=0;Rr<gr.length;Rr++){let Lr=gr[Rr];if(Lr.enabled===!1)continue;if(Lr.render(_r,Ur,Tr,mr),Lr.needsSwap!==!1)Tr=Ur,Ur=Ur===en?Kn:en}if(sr!==_r.outputColorSpace||cr!==_r.toneMapping){if(sr=_r.outputColorSpace,cr=_r.toneMapping,ur.defines={},a.getTransfer(sr)===i)ur.defines.SRGB_TRANSFER="";let Rr=mh[cr];if(Rr)ur.defines[Rr]="";ur.needsUpdate=!0}ur.uniforms.tDiffuse.value=Tr.texture,_r.setRenderTarget(fr),_r.render(Qn,er),fr=null,tr=!1},this.isCompositing=function(){return tr},this.dispose=function(){if(Bt.dispose(),en!==null)en.dispose();if(Kn!==null)Kn.dispose();if(nr!==null)nr.dispose();ir.dispose(),ur.dispose()}}var bu=new A,Au=new L(1,1),Ru=new sn(1),Cu=new tn,wu=new qn,Pu=new ne,nu=[],ru=[],au=new Float32Array(16),ou=new Float32Array(9),iu=new Float32Array(4);function ji(k,Te,se){let We=k[0];if(We<=0||We>0)return k;let Rt=Te*se,Oe=nu[Rt];if(Oe===void 0)Oe=new Float32Array(Rt),nu[Rt]=Oe;if(Te!==0){We.toArray(Oe,0);for(let Bt=1,en=0;Bt!==Te;++Bt)en+=se,k[Bt].toArray(Oe,en)}return Oe}function co(k,Te){if(k.length!==Te.length)return!1;for(let se=0,We=k.length;se<We;se++)if(k[se]!==Te[se])return!1;return!0}function po(k,Te){for(let se=0,We=Te.length;se<We;se++)k[se]=Te[se]}function fl(k,Te){let se=ru[Te];if(se===void 0)se=new Int32Array(Te),ru[Te]=se;for(let We=0;We!==Te;++We)se[We]=k.allocateTextureUnit();return se}function xh(k,Te){let se=this.cache;if(se[0]===Te)return;k.uniform1f(this.addr,Te),se[0]=Te}function gh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2f(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(co(se,Te))return;k.uniform2fv(this.addr,Te),po(se,Te)}}function _h(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3f(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else if(Te.r!==void 0){if(se[0]!==Te.r||se[1]!==Te.g||se[2]!==Te.b)k.uniform3f(this.addr,Te.r,Te.g,Te.b),se[0]=Te.r,se[1]=Te.g,se[2]=Te.b}else{if(co(se,Te))return;k.uniform3fv(this.addr,Te),po(se,Te)}}function Sh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4f(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(co(se,Te))return;k.uniform4fv(this.addr,Te),po(se,Te)}}function vh(k,Te){let se=this.cache,We=Te.elements;if(We===void 0){if(co(se,Te))return;k.uniformMatrix2fv(this.addr,!1,Te),po(se,Te)}else{if(co(se,We))return;iu.set(We),k.uniformMatrix2fv(this.addr,!1,iu),po(se,We)}}function Eh(k,Te){let se=this.cache,We=Te.elements;if(We===void 0){if(co(se,Te))return;k.uniformMatrix3fv(this.addr,!1,Te),po(se,Te)}else{if(co(se,We))return;ou.set(We),k.uniformMatrix3fv(this.addr,!1,ou),po(se,We)}}function Mh(k,Te){let se=this.cache,We=Te.elements;if(We===void 0){if(co(se,Te))return;k.uniformMatrix4fv(this.addr,!1,Te),po(se,Te)}else{if(co(se,We))return;au.set(We),k.uniformMatrix4fv(this.addr,!1,au),po(se,We)}}function Th(k,Te){let se=this.cache;if(Te=Number(Te),se[0]===Te)return;k.uniform1i(this.addr,Te),se[0]=Te}function bh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2i(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(co(se,Te))return;k.uniform2iv(this.addr,Te),po(se,Te)}}function Ah(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3i(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else{if(co(se,Te))return;k.uniform3iv(this.addr,Te),po(se,Te)}}function Rh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4i(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(co(se,Te))return;k.uniform4iv(this.addr,Te),po(se,Te)}}function Ch(k,Te){let se=this.cache;if(se[0]===Te)return;k.uniform1ui(this.addr,Te),se[0]=Te}function wh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2ui(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(co(se,Te))return;k.uniform2uiv(this.addr,Te),po(se,Te)}}function Ph(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3ui(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else{if(co(se,Te))return;k.uniform3uiv(this.addr,Te),po(se,Te)}}function Lh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4ui(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(co(se,Te))return;k.uniform4uiv(this.addr,Te),po(se,Te)}}function ul(k){if(k.version===0)k.compareFunction=Qt,k.needsUpdate=!0;return k}function yh(k,Te,se){let We=this.cache,Rt=se.allocateTextureUnit();if(We[0]!==Rt)k.uniform1i(this.addr,Rt),We[0]=Rt;let Oe;if(this.type===k.SAMPLER_2D_SHADOW)Oe=ul(Au);else Oe=bu;se.setTexture2D(Te||Oe,Rt)}function Dh(k,Te,se){let We=this.cache,Rt=se.allocateTextureUnit();if(We[0]!==Rt)k.uniform1i(this.addr,Rt),We[0]=Rt;se.setTexture3D(Te||wu,Rt)}function Uh(k,Te,se){let We=this.cache,Rt=se.allocateTextureUnit();if(We[0]!==Rt)k.uniform1i(this.addr,Rt),We[0]=Rt;let Oe;if(this.type===k.SAMPLER_CUBE_SHADOW)Oe=ul(Ru);else Oe=Pu;se.setTextureCube(Te||Oe,Rt)}function Nh(k,Te,se){let We=this.cache,Rt=se.allocateTextureUnit();if(We[0]!==Rt)k.uniform1i(this.addr,Rt),We[0]=Rt;se.setTexture2DArray(Te||Cu,Rt)}function Ih(k){switch(k){case 5126:return xh;case 35664:return gh;case 35665:return _h;case 35666:return Sh;case 35674:return vh;case 35675:return Eh;case 35676:return Mh;case 5124:case 35670:return Th;case 35667:case 35671:return bh;case 35668:case 35672:return Ah;case 35669:case 35673:return Rh;case 5125:return Ch;case 36294:return wh;case 36295:return Ph;case 36296:return Lh;case 35678:case 36198:case 36298:case 36306:case 35682:return yh;case 35679:case 36299:case 36307:return Dh;case 35680:case 36300:case 36308:case 36293:return Uh;case 36289:case 36303:case 36311:case 36292:return Nh}}function Fh(k,Te){k.uniform1fv(this.addr,Te)}function Oh(k,Te){let se=ji(Te,this.size,2);k.uniform2fv(this.addr,se)}function Bh(k,Te){let se=ji(Te,this.size,3);k.uniform3fv(this.addr,se)}function Hh(k,Te){let se=ji(Te,this.size,4);k.uniform4fv(this.addr,se)}function kh(k,Te){let se=ji(Te,this.size,4);k.uniformMatrix2fv(this.addr,!1,se)}function Gh(k,Te){let se=ji(Te,this.size,9);k.uniformMatrix3fv(this.addr,!1,se)}function zh(k,Te){let se=ji(Te,this.size,16);k.uniformMatrix4fv(this.addr,!1,se)}function Vh(k,Te){k.uniform1iv(this.addr,Te)}function Wh(k,Te){k.uniform2iv(this.addr,Te)}function Xh(k,Te){k.uniform3iv(this.addr,Te)}function qh(k,Te){k.uniform4iv(this.addr,Te)}function Kh(k,Te){k.uniform1uiv(this.addr,Te)}function Yh(k,Te){k.uniform2uiv(this.addr,Te)}function Zh(k,Te){k.uniform3uiv(this.addr,Te)}function jh(k,Te){k.uniform4uiv(this.addr,Te)}function $h(k,Te,se){let We=this.cache,Rt=Te.length,Oe=fl(se,Rt);if(!co(We,Oe))k.uniform1iv(this.addr,Oe),po(We,Oe);let Bt;if(this.type===k.SAMPLER_2D_SHADOW)Bt=ul(Au);else Bt=bu;for(let en=0;en!==Rt;++en)se.setTexture2D(Te[en]||Bt,Oe[en])}function Qh(k,Te,se){let We=this.cache,Rt=Te.length,Oe=fl(se,Rt);if(!co(We,Oe))k.uniform1iv(this.addr,Oe),po(We,Oe);for(let Bt=0;Bt!==Rt;++Bt)se.setTexture3D(Te[Bt]||wu,Oe[Bt])}function Jh(k,Te,se){let We=this.cache,Rt=Te.length,Oe=fl(se,Rt);if(!co(We,Oe))k.uniform1iv(this.addr,Oe),po(We,Oe);let Bt;if(this.type===k.SAMPLER_CUBE_SHADOW)Bt=ul(Ru);else Bt=Pu;for(let en=0;en!==Rt;++en)se.setTextureCube(Te[en]||Bt,Oe[en])}function ex(k,Te,se){let We=this.cache,Rt=Te.length,Oe=fl(se,Rt);if(!co(We,Oe))k.uniform1iv(this.addr,Oe),po(We,Oe);for(let Bt=0;Bt!==Rt;++Bt)se.setTexture2DArray(Te[Bt]||Cu,Oe[Bt])}function tx(k){switch(k){case 5126:return Fh;case 35664:return Oh;case 35665:return Bh;case 35666:return Hh;case 35674:return kh;case 35675:return Gh;case 35676:return zh;case 5124:case 35670:return Vh;case 35667:case 35671:return Wh;case 35668:case 35672:return Xh;case 35669:case 35673:return qh;case 5125:return Kh;case 36294:return Yh;case 36295:return Zh;case 36296:return jh;case 35678:case 36198:case 36298:case 36306:case 35682:return $h;case 35679:case 36299:case 36307:return Qh;case 35680:case 36300:case 36308:case 36293:return Jh;case 36289:case 36303:case 36311:case 36292:return ex}}class Lu{constructor(k,Te,se){this.id=k,this.addr=se,this.cache=[],this.type=Te.type,this.setValue=Ih(Te.type)}}class yu{constructor(k,Te,se){this.id=k,this.addr=se,this.cache=[],this.type=Te.type,this.size=Te.size,this.setValue=tx(Te.type)}}class Du{constructor(k){this.id=k,this.seq=[],this.map={}}setValue(k,Te,se){let We=this.seq;for(let Rt=0,Oe=We.length;Rt!==Oe;++Rt){let Bt=We[Rt];Bt.setValue(k,Te[Bt.id],se)}}}var Il=/(\w+)(\])?(\[|\.)?/g;function su(k,Te){k.seq.push(Te),k.map[Te.id]=Te}function nx(k,Te,se){let We=k.name,Rt=We.length;Il.lastIndex=0;while(!0){let Oe=Il.exec(We),Bt=Il.lastIndex,en=Oe[1],Kn=Oe[2]==="]",nr=Oe[3];if(Kn)en=en|0;if(nr===void 0||nr==="["&&Bt+2===Rt){su(se,nr===void 0?new Lu(en,k,Te):new yu(en,k,Te));break}else{let ur=se.map[en];if(ur===void 0)ur=new Du(en),su(se,ur);se=ur}}}class Cs{constructor(k,Te){this.seq=[],this.map={};let se=k.getProgramParameter(Te,k.ACTIVE_UNIFORMS);for(let Oe=0;Oe<se;++Oe){let Bt=k.getActiveUniform(Te,Oe),en=k.getUniformLocation(Te,Bt.name);nx(Bt,en,this)}let We=[],Rt=[];for(let Oe of this.seq)if(Oe.type===k.SAMPLER_2D_SHADOW||Oe.type===k.SAMPLER_CUBE_SHADOW||Oe.type===k.SAMPLER_2D_ARRAY_SHADOW)We.push(Oe);else Rt.push(Oe);if(We.length>0)this.seq=We.concat(Rt)}setValue(k,Te,se,We){let Rt=this.map[Te];if(Rt!==void 0)Rt.setValue(k,se,We)}setOptional(k,Te,se){let We=Te[se];if(We!==void 0)this.setValue(k,se,We)}static upload(k,Te,se,We){for(let Rt=0,Oe=Te.length;Rt!==Oe;++Rt){let Bt=Te[Rt],en=se[Bt.id];if(en.needsUpdate!==!1)Bt.setValue(k,en.value,We)}}static seqWithValue(k,Te){let se=[];for(let We=0,Rt=k.length;We!==Rt;++We){let Oe=k[We];if(Oe.id in Te)se.push(Oe)}return se}}function lu(k,Te,se){let We=k.createShader(Te);return k.shaderSource(We,se),k.compileShader(We),We}var rx=37297,ax=0;function ox(k,Te){let se=k.split(`
`),We=[],Rt=Math.max(Te-6,0),Oe=Math.min(Te+6,se.length);for(let Bt=Rt;Bt<Oe;Bt++){let en=Bt+1;We.push(`${en===Te?">":" "} ${en}: ${se[Bt]}`)}return We.join(`
`)}var fu=new l;function ix(k){a._getMatrix(fu,a.workingColorSpace,k);let Te=`mat3( ${fu.elements.map((se)=>se.toFixed(4))} )`;switch(a.getTransfer(k)){case Jt:return[Te,"LinearTransferOETF"];case i:return[Te,"sRGBTransferOETF"];default:return s("WebGLProgram: Unsupported color space: ",k),[Te,"LinearTransferOETF"]}}function uu(k,Te,se){let We=k.getShaderParameter(Te,k.COMPILE_STATUS),Oe=(k.getShaderInfoLog(Te)||"").trim();if(We&&Oe==="")return"";let Bt=/ERROR: 0:(\d+)/.exec(Oe);if(Bt){let en=parseInt(Bt[1]);return se.toUpperCase()+`

`+Oe+`

`+ox(k.getShaderSource(Te),en)}else return Oe}function sx(k,Te){let se=ix(Te);return[`vec4 ${k}( vec4 value ) {`,`	return ${se[1]}( vec4( ${se[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lx={[Dn]:"Linear",[Fn]:"Reinhard",[Bn]:"Cineon",[In]:"ACESFilmic",[Un]:"AgX",[On]:"Neutral",[ws]:"Custom"};function fx(k,Te){let se=lx[Te];if(se===void 0)return s("WebGLProgram: Unsupported toneMapping:",Te),"vec3 "+k+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+k+"( vec3 color ) { return "+se+"ToneMapping( color ); }"}var ol=new e;function ux(){a.getLuminanceCoefficients(ol);let k=ol.x.toFixed(4),Te=ol.y.toFixed(4),se=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${k}, ${Te}, ${se} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function dx(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function cx(k){let Te=[];for(let se in k){let We=k[se];if(We===!1)continue;Te.push("#define "+se+" "+We)}return Te.join(`
`)}function px(k,Te){let se={},We=k.getProgramParameter(Te,k.ACTIVE_ATTRIBUTES);for(let Rt=0;Rt<We;Rt++){let Oe=k.getActiveAttrib(Te,Rt),Bt=Oe.name,en=1;if(Oe.type===k.FLOAT_MAT2)en=2;if(Oe.type===k.FLOAT_MAT3)en=3;if(Oe.type===k.FLOAT_MAT4)en=4;se[Bt]={type:Oe.type,location:k.getAttribLocation(Te,Bt),locationSize:en}}return se}function Rs(k){return k!==""}function du(k,Te){let se=Te.numSpotLightShadows+Te.numSpotLightMaps-Te.numSpotLightShadowsWithMaps;return k.replace(/NUM_SUN_LIGHTS/g,Te.numSunLights).replace(/NUM_DIR_LIGHTS/g,Te.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Te.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Te.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,se).replace(/NUM_RECT_AREA_LIGHTS/g,Te.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Te.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Te.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Te.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Te.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Te.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Te.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Te.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Te.numLightProbeGrids)}function cu(k,Te){return k.replace(/NUM_CLIPPING_PLANES/g,Te.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Te.numClippingPlanes-Te.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(k){return k.replace(mx,hx)}function hx(k,Te){let se=Ra[Te];if(se===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Te+">");return Ol(se)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(k){return k.replace(xx,gx)}function gx(k,Te,se,We){let Rt="";for(let Oe=parseInt(Te);Oe<parseInt(se);Oe++)Rt+=We.replace(/\[\s*i\s*\]/g,"[ "+Oe+" ]").replace(/UNROLLED_LOOP_INDEX/g,Oe);return Rt}function mu(k){let Te=`precision ${k.precision} float;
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
#define LOW_PRECISION`;return Te}var _x={[ie]:"SHADOWMAP_TYPE_PCF",[te]:"SHADOWMAP_TYPE_VSM"};function Sx(k){return _x[k.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vx={[Y]:"ENVMAP_MODE_REFRACTION"};function Ex(k){if(k.envMap===!1)return"ENVMAP_MODE_REFLECTION";return vx[k.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[es]:"ENVMAP_BLENDING_MULTIPLY",[ts]:"ENVMAP_BLENDING_MIX",[ns]:"ENVMAP_BLENDING_ADD"};function Tx(k){if(k.envMap===!1)return"ENVMAP_BLENDING_NONE";return Mx[k.combine]||"ENVMAP_BLENDING_NONE"}function bx(k,Te,se,We){let Rt=k.getContext(),{defines:Oe,vertexShader:Bt,fragmentShader:en}=se,Kn=Sx(se),nr=se.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",ir=Ex(se),ur=Tx(se),Qn=dx(se),er=cx(Oe),sr=Rt.createProgram(),cr,tr,$n=se.glslVersion?"#version "+se.glslVersion+`
`:"";if(se.isRawShaderMaterial){if(cr=["#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,er].filter(Rs).join(`
`),cr.length>0)cr+=`
`;if(tr=["#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,er].filter(Rs).join(`
`),tr.length>0)tr+=`
`}else cr=[mu(se),"#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,er,se.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",se.batching?"#define USE_BATCHING":"",se.batchingColor?"#define USE_BATCHING_COLOR":"",se.instancing?"#define USE_INSTANCING":"",se.instancingColor?"#define USE_INSTANCING_COLOR":"",se.instancingMorph?"#define USE_INSTANCING_MORPH":"",se.useFog&&se.fog?"#define USE_FOG":"",se.useFog&&se.fogExp2?"#define FOG_EXP2":"",se.map?"#define USE_MAP":"",se.envMap?"#define USE_ENVMAP":"",se.envMap?"#define "+ir:"",se.lightMap?"#define USE_LIGHTMAP":"",se.aoMap?"#define USE_AOMAP":"",se.bumpMap?"#define USE_BUMPMAP":"",se.normalMap?"#define USE_NORMALMAP":"",se.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",se.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",se.displacementMap?"#define USE_DISPLACEMENTMAP":"",se.emissiveMap?"#define USE_EMISSIVEMAP":"",se.anisotropy?"#define USE_ANISOTROPY":"",se.anisotropyMap?"#define USE_ANISOTROPYMAP":"",se.clearcoatMap?"#define USE_CLEARCOATMAP":"",se.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",se.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",se.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",se.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",se.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",se.specularMap?"#define USE_SPECULARMAP":"",se.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",se.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",se.roughnessMap?"#define USE_ROUGHNESSMAP":"",se.metalnessMap?"#define USE_METALNESSMAP":"",se.alphaMap?"#define USE_ALPHAMAP":"",se.alphaHash?"#define USE_ALPHAHASH":"",se.transmission?"#define USE_TRANSMISSION":"",se.transmissionMap?"#define USE_TRANSMISSIONMAP":"",se.thicknessMap?"#define USE_THICKNESSMAP":"",se.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",se.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",se.mapUv?"#define MAP_UV "+se.mapUv:"",se.alphaMapUv?"#define ALPHAMAP_UV "+se.alphaMapUv:"",se.lightMapUv?"#define LIGHTMAP_UV "+se.lightMapUv:"",se.aoMapUv?"#define AOMAP_UV "+se.aoMapUv:"",se.emissiveMapUv?"#define EMISSIVEMAP_UV "+se.emissiveMapUv:"",se.bumpMapUv?"#define BUMPMAP_UV "+se.bumpMapUv:"",se.normalMapUv?"#define NORMALMAP_UV "+se.normalMapUv:"",se.displacementMapUv?"#define DISPLACEMENTMAP_UV "+se.displacementMapUv:"",se.metalnessMapUv?"#define METALNESSMAP_UV "+se.metalnessMapUv:"",se.roughnessMapUv?"#define ROUGHNESSMAP_UV "+se.roughnessMapUv:"",se.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+se.anisotropyMapUv:"",se.clearcoatMapUv?"#define CLEARCOATMAP_UV "+se.clearcoatMapUv:"",se.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+se.clearcoatNormalMapUv:"",se.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+se.clearcoatRoughnessMapUv:"",se.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+se.diffuseRoughnessMapUv:"",se.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+se.iridescenceMapUv:"",se.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+se.iridescenceThicknessMapUv:"",se.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+se.sheenColorMapUv:"",se.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+se.sheenRoughnessMapUv:"",se.specularMapUv?"#define SPECULARMAP_UV "+se.specularMapUv:"",se.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+se.specularColorMapUv:"",se.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+se.specularIntensityMapUv:"",se.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+se.transmissionMapUv:"",se.thicknessMapUv?"#define THICKNESSMAP_UV "+se.thicknessMapUv:"",se.vertexTangents&&se.flatShading===!1?"#define USE_TANGENT":"",se.vertexNormals?"#define HAS_NORMAL":"",se.vertexColors?"#define USE_COLOR":"",se.vertexAlphas?"#define USE_COLOR_ALPHA":"",se.vertexUv1s?"#define USE_UV1":"",se.vertexUv2s?"#define USE_UV2":"",se.vertexUv3s?"#define USE_UV3":"",se.pointsUvs?"#define USE_POINTS_UV":"",se.flatShading?"#define FLAT_SHADED":"",se.skinning?"#define USE_SKINNING":"",se.morphTargets?"#define USE_MORPHTARGETS":"",se.morphNormals&&se.flatShading===!1?"#define USE_MORPHNORMALS":"",se.morphColors?"#define USE_MORPHCOLORS":"",se.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+se.morphTextureStride:"",se.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+se.morphTargetsCount:"",se.doubleSided?"#define DOUBLE_SIDED":"",se.flipSided?"#define FLIP_SIDED":"",se.shadowMapEnabled?"#define USE_SHADOWMAP":"",se.shadowMapEnabled?"#define "+Kn:"",se.sizeAttenuation?"#define USE_SIZEATTENUATION":"",se.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",se.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),tr=[mu(se),"#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,er,se.useFog&&se.fog?"#define USE_FOG":"",se.useFog&&se.fogExp2?"#define FOG_EXP2":"",se.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",se.map?"#define USE_MAP":"",se.matcap?"#define USE_MATCAP":"",se.envMap?"#define USE_ENVMAP":"",se.envMap?"#define "+nr:"",se.envMap?"#define "+ir:"",se.envMap?"#define "+ur:"",se.envMapPMREM?"#define ENVMAP_MAX_LOD "+se.envMapMaxLod+".0":"",se.envMapPMREM?"#define ENVMAP_SIZE "+se.envMapSize+".0":"",se.lightMap?"#define USE_LIGHTMAP":"",se.aoMap?"#define USE_AOMAP":"",se.bumpMap?"#define USE_BUMPMAP":"",se.normalMap?"#define USE_NORMALMAP":"",se.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",se.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",se.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",se.emissiveMap?"#define USE_EMISSIVEMAP":"",se.anisotropy?"#define USE_ANISOTROPY":"",se.anisotropyMap?"#define USE_ANISOTROPYMAP":"",se.clearcoat?"#define USE_CLEARCOAT":"",se.clearcoatMap?"#define USE_CLEARCOATMAP":"",se.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",se.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",se.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",se.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",se.dispersion?"#define USE_DISPERSION":"",se.retroreflection?"#define USE_RETROREFLECTION":"",se.iridescence?"#define USE_IRIDESCENCE":"",se.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",se.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",se.specularMap?"#define USE_SPECULARMAP":"",se.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",se.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",se.roughnessMap?"#define USE_ROUGHNESSMAP":"",se.metalnessMap?"#define USE_METALNESSMAP":"",se.alphaMap?"#define USE_ALPHAMAP":"",se.alphaTest?"#define USE_ALPHATEST":"",se.alphaHash?"#define USE_ALPHAHASH":"",se.sheen?"#define USE_SHEEN":"",se.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",se.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",se.transmission?"#define USE_TRANSMISSION":"",se.transmissionMap?"#define USE_TRANSMISSIONMAP":"",se.thicknessMap?"#define USE_THICKNESSMAP":"",se.vertexTangents&&se.flatShading===!1?"#define USE_TANGENT":"",se.vertexColors||se.instancingColor?"#define USE_COLOR":"",se.vertexAlphas||se.batchingColor?"#define USE_COLOR_ALPHA":"",se.vertexUv1s?"#define USE_UV1":"",se.vertexUv2s?"#define USE_UV2":"",se.vertexUv3s?"#define USE_UV3":"",se.pointsUvs?"#define USE_POINTS_UV":"",se.gradientMap?"#define USE_GRADIENTMAP":"",se.flatShading?"#define FLAT_SHADED":"",se.doubleSided?"#define DOUBLE_SIDED":"",se.flipSided?"#define FLIP_SIDED":"",se.shadowMapEnabled?"#define USE_SHADOWMAP":"",se.shadowMapEnabled?"#define "+Kn:"",se.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",se.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",se.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",se.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",se.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",se.toneMapping!==N?"#define TONE_MAPPING":"",se.toneMapping!==N?Ra.tonemapping_pars_fragment:"",se.toneMapping!==N?fx("toneMapping",se.toneMapping):"",se.dithering?"#define DITHERING":"",se.opaque?"#define OPAQUE":"",Ra.colorspace_pars_fragment,sx("linearToOutputTexel",se.outputColorSpace),ux(),se.useDepthPacking?"#define DEPTH_PACKING "+se.depthPacking:"",`
`].filter(Rs).join(`
`);if(Bt=Ol(Bt),Bt=du(Bt,se),Bt=cu(Bt,se),en=Ol(en),en=du(en,se),en=cu(en,se),Bt=pu(Bt),en=pu(en),se.isRawShaderMaterial!==!0)$n=`#version 300 es
`,cr=[Qn,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+cr,tr=["#define varying in",se.glslVersion===Es?"":"layout(location = 0) out highp vec4 pc_fragColor;",se.glslVersion===Es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+tr;let fr=$n+cr+Bt,gr=$n+tr+en,pr=lu(Rt,Rt.VERTEX_SHADER,fr),xr=lu(Rt,Rt.FRAGMENT_SHADER,gr);if(Rt.attachShader(sr,pr),Rt.attachShader(sr,xr),se.index0AttributeName!==void 0)Rt.bindAttribLocation(sr,0,se.index0AttributeName);else if(se.hasPositionAttribute===!0)Rt.bindAttribLocation(sr,0,"position");Rt.linkProgram(sr);function _r(Ur){if(k.debug.checkShaderErrors){let Rr=Rt.getProgramInfoLog(sr)||"",Lr=Rt.getShaderInfoLog(pr)||"",Cr=Rt.getShaderInfoLog(xr)||"",yr=Rr.trim(),Or=Lr.trim(),Vr=Cr.trim(),wr=!0,Yr=!0;if(Rt.getProgramParameter(sr,Rt.LINK_STATUS)===!1)if(wr=!1,typeof k.debug.onShaderError==="function")k.debug.onShaderError(Rt,sr,pr,xr);else{let Hr=uu(Rt,pr,"vertex"),Wr=uu(Rt,xr,"fragment");t("WebGLProgram: Shader Error "+Rt.getError()+" - VALIDATE_STATUS "+Rt.getProgramParameter(sr,Rt.VALIDATE_STATUS)+`

Material Name: `+Ur.name+`
Material Type: `+Ur.type+`

Program Info Log: `+yr+`
`+Hr+`
`+Wr)}else if(yr!=="")s("WebGLProgram: Program Info Log:",yr);else if(Or===""||Vr==="")Yr=!1;if(Yr)Ur.diagnostics={runnable:wr,programLog:yr,vertexShader:{log:Or,prefix:cr},fragmentShader:{log:Vr,prefix:tr}}}Rt.deleteShader(pr),Rt.deleteShader(xr),Vn=new Cs(Rt,sr),mr=px(Rt,sr)}let Vn;this.getUniforms=function(){if(Vn===void 0)_r(this);return Vn};let mr;this.getAttributes=function(){if(mr===void 0)_r(this);return mr};let Tr=se.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Tr===!1)Tr=Rt.getProgramParameter(sr,rx);return Tr},this.destroy=function(){We.releaseStatesOfProgram(this),Rt.deleteProgram(sr),this.program=void 0},this.type=se.shaderType,this.name=se.shaderName,this.id=ax++,this.cacheKey=Te,this.usedTimes=1,this.program=sr,this.vertexShader=pr,this.fragmentShader=xr,this}var Ax=0;class Uu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(k,Te,se){let We=this._getShaderCacheForMaterial(k);if(We.has(Te)===!1)We.add(Te),Te.usedTimes++;if(We.has(se)===!1)We.add(se),se.usedTimes++;return this}remove(k){let Te=this.materialCache.get(k);for(let se of Te)if(se.usedTimes--,se.usedTimes===0)this.shaderCache.delete(se.code);return this.materialCache.delete(k),this}getVertexShaderStage(k){return this._getShaderStage(k.vertexShader)}getFragmentShaderStage(k){return this._getShaderStage(k.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(k){let Te=this.materialCache,se=Te.get(k);if(se===void 0)se=new Set,Te.set(k,se);return se}_getShaderStage(k){let Te=this.shaderCache,se=Te.get(k);if(se===void 0)se=new Nu(k),Te.set(k,se);return se}}class Nu{constructor(k){this.id=Ax++,this.code=k,this.usedTimes=0}}function Rx(k){return k===P||k===ve||k===Se}function Cx(k,Te,se,We,Rt,Oe){let Bt=new os,en=new Uu,Kn=new Set,nr=[],ir=new Map,ur=We.logarithmicDepthBuffer,Qn={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function er(Vn){if(Kn.add(Vn),Vn===0)return"uv";return`uv${Vn}`}function sr(Vn,mr,Tr,Ur,Rr,Lr){let Cr=Ur.fog,yr=Rr.geometry,Or=Vn.isMeshStandardMaterial||Vn.isMeshLambertMaterial||Vn.isMeshPhongMaterial?Ur.environment:null,Vr=Vn.isMeshStandardMaterial||Vn.isMeshLambertMaterial&&!Vn.envMap||Vn.isMeshPhongMaterial&&!Vn.envMap,wr=Te.get(Vn.envMap||Or,Vr),Yr=Qn[Vn.type],Hr=We.precision;if(Vn.precision!==null){if(Hr=We.getMaxPrecision(Vn.precision),Hr!==Vn.precision)s("WebGLProgram.getParameters:",Vn.precision,"not supported, using",Hr,"instead.")}let Wr=yr.morphAttributes.position||yr.morphAttributes.normal||yr.morphAttributes.color,_a=Wr!==void 0?Wr.length:0,ca=0;if(yr.morphAttributes.position!==void 0)ca=1;if(yr.morphAttributes.normal!==void 0)ca=2;if(yr.morphAttributes.color!==void 0)ca=3;let Gr,qr,ua,Sa;if(Yr){let na=ai[Yr];Gr=na.vertexShader,qr=na.fragmentShader}else{Gr=Vn.vertexShader,qr=Vn.fragmentShader;let na=en.getVertexShaderStage(Vn),wa=en.getFragmentShaderStage(Vn);en.update(Vn,na,wa),ua=na.id,Sa=wa.id}let Ma=k.getRenderTarget(),ma=k.state.buffers.depth.getReversed(),ja=Rr.isInstancedMesh===!0,Ia=Rr.isBatchedMesh===!0,ya=!!Vn.map,Ka=!!Vn.matcap,Ba=!!wr,eo=Ba&&wr.isPMREMTexture===!0,io=!!Vn.aoMap,So=!!Vn.lightMap,qo=!!Vn.bumpMap&&Vn.wireframe===!1,to=!!Vn.normalMap,vo=!!Vn.displacementMap,Uo=!!Vn.emissiveMap,wo=!!Vn.metalnessMap,Ko=!!Vn.roughnessMap,vr=Vn.anisotropy>0,Yo=Vn.clearcoat>0,Va=Vn.diffuseRoughness>0,ho=Vn.dispersion>0,ea=Vn.retroreflectivity>0,Xa=Vn.iridescence>0,va=Vn.sheen>0,Ta=Vn.transmission>0,Mo=vr&&!!Vn.anisotropyMap,dr=Yo&&!!Vn.clearcoatMap,rr=Yo&&!!Vn.clearcoatNormalMap,Er=Yo&&!!Vn.clearcoatRoughnessMap,zr=Va&&!!Vn.diffuseRoughnessMap,Br=Xa&&!!Vn.iridescenceMap,Kr=Xa&&!!Vn.iridescenceThicknessMap,$r=va&&!!Vn.sheenColorMap,Dr=va&&!!Vn.sheenRoughnessMap,Ir=!!Vn.specularMap,jr=!!Vn.specularColorMap,ha=!!Vn.specularIntensityMap,hr=Ta&&!!Vn.transmissionMap,Nr=Ta&&!!Vn.thicknessMap,kr=!!Vn.gradientMap,Xr=!!Vn.alphaMap,ta=Vn.alphaTest>0,aa=!!Vn.alphaHash,sa=!!Vn.extensions,Zr=N;if(Vn.toneMapped){if(Ma===null||Ma.isXRRenderTarget===!0)Zr=k.toneMapping}let Aa=eo?wr.isCompressedCubeTexture?wr.image[0].mipmaps:wr.mipmaps:null,pa={shaderID:Yr,shaderType:Vn.type,shaderName:Vn.name,vertexShader:Gr,fragmentShader:qr,defines:Vn.defines,customVertexShaderID:ua,customFragmentShaderID:Sa,isRawShaderMaterial:Vn.isRawShaderMaterial===!0,glslVersion:Vn.glslVersion,precision:Hr,batching:Ia,batchingColor:Ia&&Rr._colorsTexture!==null,instancing:ja,instancingColor:ja&&Rr.instanceColor!==null,instancingMorph:ja&&Rr.morphTexture!==null,outputColorSpace:Ma===null?k.outputColorSpace:Ma.isXRRenderTarget===!0?Ma.texture.colorSpace:a.workingColorSpace,alphaToCoverage:!!Vn.alphaToCoverage,map:ya,matcap:Ka,envMap:Ba,envMapMode:Ba&&wr.mapping,envMapPMREM:eo,envMapMaxLod:eo?Aa.length-1:null,envMapSize:eo?Aa[0].width:null,aoMap:io,lightMap:So,bumpMap:qo,normalMap:to,displacementMap:vo,emissiveMap:Uo,normalMapObjectSpace:to&&Vn.normalMapType===rs,normalMapTangentSpace:to&&Vn.normalMapType===At,packedNormalMap:to&&Vn.normalMapType===At&&Rx(Vn.normalMap.format),metalnessMap:wo,roughnessMap:Ko,anisotropy:vr,anisotropyMap:Mo,clearcoat:Yo,clearcoatMap:dr,clearcoatNormalMap:rr,clearcoatRoughnessMap:Er,diffuseRoughness:Va,diffuseRoughnessMap:zr,dispersion:ho,retroreflection:ea,iridescence:Xa,iridescenceMap:Br,iridescenceThicknessMap:Kr,sheen:va,sheenColorMap:$r,sheenRoughnessMap:Dr,specularMap:Ir,specularColorMap:jr,specularIntensityMap:ha,transmission:Ta,transmissionMap:hr,thicknessMap:Nr,gradientMap:kr,opaque:Vn.transparent===!1&&Vn.blending===G&&Vn.alphaToCoverage===!1,alphaMap:Xr,alphaTest:ta,alphaHash:aa,combine:Vn.combine,mapUv:ya&&er(Vn.map.channel),aoMapUv:io&&er(Vn.aoMap.channel),lightMapUv:So&&er(Vn.lightMap.channel),bumpMapUv:qo&&er(Vn.bumpMap.channel),normalMapUv:to&&er(Vn.normalMap.channel),displacementMapUv:vo&&er(Vn.displacementMap.channel),emissiveMapUv:Uo&&er(Vn.emissiveMap.channel),metalnessMapUv:wo&&er(Vn.metalnessMap.channel),roughnessMapUv:Ko&&er(Vn.roughnessMap.channel),anisotropyMapUv:Mo&&er(Vn.anisotropyMap.channel),clearcoatMapUv:dr&&er(Vn.clearcoatMap.channel),clearcoatNormalMapUv:rr&&er(Vn.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Er&&er(Vn.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:zr&&er(Vn.diffuseRoughnessMap.channel),iridescenceMapUv:Br&&er(Vn.iridescenceMap.channel),iridescenceThicknessMapUv:Kr&&er(Vn.iridescenceThicknessMap.channel),sheenColorMapUv:$r&&er(Vn.sheenColorMap.channel),sheenRoughnessMapUv:Dr&&er(Vn.sheenRoughnessMap.channel),specularMapUv:Ir&&er(Vn.specularMap.channel),specularColorMapUv:jr&&er(Vn.specularColorMap.channel),specularIntensityMapUv:ha&&er(Vn.specularIntensityMap.channel),transmissionMapUv:hr&&er(Vn.transmissionMap.channel),thicknessMapUv:Nr&&er(Vn.thicknessMap.channel),alphaMapUv:Xr&&er(Vn.alphaMap.channel),vertexTangents:!!yr.attributes.tangent&&(to||vr),vertexNormals:!!yr.attributes.normal,vertexColors:Vn.vertexColors,vertexAlphas:Vn.vertexColors===!0&&!!yr.attributes.color&&yr.attributes.color.itemSize===4,pointsUvs:Rr.isPoints===!0&&!!yr.attributes.uv&&(ya||Xr),fog:!!Cr,useFog:Vn.fog===!0,fogExp2:!!Cr&&Cr.isFogExp2,flatShading:Vn.wireframe===!1&&(Vn.flatShading===!0||yr.attributes.normal===void 0&&to===!1&&(Vn.isMeshLambertMaterial||Vn.isMeshPhongMaterial||Vn.isMeshStandardMaterial||Vn.isMeshPhysicalMaterial)),sizeAttenuation:Vn.sizeAttenuation===!0,logarithmicDepthBuffer:ur,reversedDepthBuffer:ma,skinning:Rr.isSkinnedMesh===!0,hasPositionAttribute:yr.attributes.position!==void 0,morphTargets:yr.morphAttributes.position!==void 0,morphNormals:yr.morphAttributes.normal!==void 0,morphColors:yr.morphAttributes.color!==void 0,morphTargetsCount:_a,morphTextureStride:ca,numSunLights:mr.sun.length,numDirLights:mr.directional.length,numPointLights:mr.point.length,numSpotLights:mr.spot.length,numSpotLightMaps:mr.spotLightMap.length,numRectAreaLights:mr.rectArea.length,numHemiLights:mr.hemi.length,numSunLightShadows:mr.sunShadowMap.length,numDirLightShadows:mr.directionalShadowMap.length,numPointLightShadows:mr.pointShadowMap.length,numSpotLightShadows:mr.spotShadowMap.length,numSpotLightShadowsWithMaps:mr.numSpotLightShadowsWithMaps,numLightProbeGrids:Lr.filter((na)=>na.texture!==null).length,numClippingPlanes:Oe.numPlanes,numClipIntersection:Oe.numIntersection,dithering:Vn.dithering,shadowMapEnabled:k.shadowMap.enabled&&Tr.length>0,shadowMapType:k.shadowMap.type,toneMapping:Zr,decodeVideoTexture:ya&&Vn.map.isVideoTexture===!0&&a.getTransfer(Vn.map.colorSpace)===i,decodeVideoTextureEmissive:Uo&&Vn.emissiveMap.isVideoTexture===!0&&a.getTransfer(Vn.emissiveMap.colorSpace)===i,premultipliedAlpha:Vn.premultipliedAlpha,doubleSided:Vn.side===p,flipSided:Vn.side===m,useDepthPacking:Vn.depthPacking>=0,depthPacking:Vn.depthPacking||0,index0AttributeName:Vn.index0AttributeName,extensionClipCullDistance:sa&&Vn.extensions.clipCullDistance===!0&&se.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(sa&&Vn.extensions.multiDraw===!0||Ia)&&se.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:se.has("KHR_parallel_shader_compile"),customProgramCacheKey:Vn.customProgramCacheKey()};return pa.vertexUv1s=Kn.has(1),pa.vertexUv2s=Kn.has(2),pa.vertexUv3s=Kn.has(3),Kn.clear(),pa}function cr(Vn){let mr=[];if(Vn.shaderID)mr.push(Vn.shaderID);else mr.push(Vn.customVertexShaderID),mr.push(Vn.customFragmentShaderID);if(Vn.defines!==void 0)for(let Tr in Vn.defines)mr.push(Tr),mr.push(Vn.defines[Tr]);if(Vn.isRawShaderMaterial===!1)tr(mr,Vn),$n(mr,Vn);return mr.push(Vn.customProgramCacheKey),mr.join()}function tr(Vn,mr){Vn.push(mr.precision),Vn.push(mr.outputColorSpace),Vn.push(mr.envMapMode),Vn.push(mr.envMapPMREM),Vn.push(mr.envMapMaxLod),Vn.push(mr.envMapSize),Vn.push(mr.mapUv),Vn.push(mr.alphaMapUv),Vn.push(mr.lightMapUv),Vn.push(mr.aoMapUv),Vn.push(mr.bumpMapUv),Vn.push(mr.normalMapUv),Vn.push(mr.displacementMapUv),Vn.push(mr.emissiveMapUv),Vn.push(mr.metalnessMapUv),Vn.push(mr.roughnessMapUv),Vn.push(mr.anisotropyMapUv),Vn.push(mr.clearcoatMapUv),Vn.push(mr.clearcoatNormalMapUv),Vn.push(mr.clearcoatRoughnessMapUv),Vn.push(mr.diffuseRoughnessMapUv),Vn.push(mr.iridescenceMapUv),Vn.push(mr.iridescenceThicknessMapUv),Vn.push(mr.sheenColorMapUv),Vn.push(mr.sheenRoughnessMapUv),Vn.push(mr.specularMapUv),Vn.push(mr.specularColorMapUv),Vn.push(mr.specularIntensityMapUv),Vn.push(mr.transmissionMapUv),Vn.push(mr.thicknessMapUv),Vn.push(mr.combine),Vn.push(mr.fogExp2),Vn.push(mr.sizeAttenuation),Vn.push(mr.morphTargetsCount),Vn.push(mr.numSunLights),Vn.push(mr.numDirLights),Vn.push(mr.numPointLights),Vn.push(mr.numSpotLights),Vn.push(mr.numSpotLightMaps),Vn.push(mr.numHemiLights),Vn.push(mr.numRectAreaLights),Vn.push(mr.numSunLightShadows),Vn.push(mr.numDirLightShadows),Vn.push(mr.numPointLightShadows),Vn.push(mr.numSpotLightShadows),Vn.push(mr.numSpotLightShadowsWithMaps),Vn.push(mr.numLightProbeGrids),Vn.push(mr.shadowMapType),Vn.push(mr.toneMapping),Vn.push(mr.numClippingPlanes),Vn.push(mr.numClipIntersection),Vn.push(mr.depthPacking)}function $n(Vn,mr){if(Bt.disableAll(),mr.instancing)Bt.enable(0);if(mr.instancingColor)Bt.enable(1);if(mr.instancingMorph)Bt.enable(2);if(mr.matcap)Bt.enable(3);if(mr.envMap)Bt.enable(4);if(mr.normalMapObjectSpace)Bt.enable(5);if(mr.normalMapTangentSpace)Bt.enable(6);if(mr.clearcoat)Bt.enable(7);if(mr.iridescence)Bt.enable(8);if(mr.alphaTest)Bt.enable(9);if(mr.vertexColors)Bt.enable(10);if(mr.vertexAlphas)Bt.enable(11);if(mr.vertexUv1s)Bt.enable(12);if(mr.vertexUv2s)Bt.enable(13);if(mr.vertexUv3s)Bt.enable(14);if(mr.vertexTangents)Bt.enable(15);if(mr.anisotropy)Bt.enable(16);if(mr.alphaHash)Bt.enable(17);if(mr.batching)Bt.enable(18);if(mr.dispersion)Bt.enable(19);if(mr.retroreflection)Bt.enable(24);if(mr.diffuseRoughness)Bt.enable(25);if(mr.batchingColor)Bt.enable(20);if(mr.gradientMap)Bt.enable(21);if(mr.packedNormalMap)Bt.enable(22);if(mr.vertexNormals)Bt.enable(23);if(Vn.push(Bt.mask),Bt.disableAll(),mr.fog)Bt.enable(0);if(mr.useFog)Bt.enable(1);if(mr.flatShading)Bt.enable(2);if(mr.logarithmicDepthBuffer)Bt.enable(3);if(mr.reversedDepthBuffer)Bt.enable(4);if(mr.skinning)Bt.enable(5);if(mr.morphTargets)Bt.enable(6);if(mr.morphNormals)Bt.enable(7);if(mr.morphColors)Bt.enable(8);if(mr.premultipliedAlpha)Bt.enable(9);if(mr.shadowMapEnabled)Bt.enable(10);if(mr.doubleSided)Bt.enable(11);if(mr.flipSided)Bt.enable(12);if(mr.useDepthPacking)Bt.enable(13);if(mr.dithering)Bt.enable(14);if(mr.transmission)Bt.enable(15);if(mr.sheen)Bt.enable(16);if(mr.opaque)Bt.enable(17);if(mr.pointsUvs)Bt.enable(18);if(mr.decodeVideoTexture)Bt.enable(19);if(mr.decodeVideoTextureEmissive)Bt.enable(20);if(mr.alphaToCoverage)Bt.enable(21);if(mr.numLightProbeGrids>0)Bt.enable(22);if(mr.hasPositionAttribute)Bt.enable(23);Vn.push(Bt.mask)}function fr(Vn){let mr=Qn[Vn.type],Tr;if(mr){let Ur=ai[mr];Tr=lr.clone(Ur.uniforms)}else Tr=Vn.uniforms;return Tr}function gr(Vn,mr){let Tr=ir.get(mr);if(Tr!==void 0)++Tr.usedTimes;else Tr=new bx(k,mr,Vn,Rt),nr.push(Tr),ir.set(mr,Tr);return Tr}function pr(Vn){if(--Vn.usedTimes===0){let mr=nr.indexOf(Vn);nr[mr]=nr[nr.length-1],nr.pop(),ir.delete(Vn.cacheKey),Vn.destroy()}}function xr(Vn){en.remove(Vn)}function _r(){en.dispose()}return{getParameters:sr,getProgramCacheKey:cr,getUniforms:fr,acquireProgram:gr,releaseProgram:pr,releaseShaderCache:xr,programs:nr,dispose:_r}}function wx(){let k=new WeakMap;function Te(Bt){return k.has(Bt)}function se(Bt){let en=k.get(Bt);if(en===void 0)en={},k.set(Bt,en);return en}function We(Bt){k.delete(Bt)}function Rt(Bt,en,Kn){k.get(Bt)[en]=Kn}function Oe(){k=new WeakMap}return{has:Te,get:se,remove:We,update:Rt,dispose:Oe}}function Px(k,Te){if(k.groupOrder!==Te.groupOrder)return k.groupOrder-Te.groupOrder;else if(k.renderOrder!==Te.renderOrder)return k.renderOrder-Te.renderOrder;else if(k.material.id!==Te.material.id)return k.material.id-Te.material.id;else if(k.materialVariant!==Te.materialVariant)return k.materialVariant-Te.materialVariant;else if(k.z!==Te.z)return k.z-Te.z;else return k.id-Te.id}function hu(k,Te){if(k.groupOrder!==Te.groupOrder)return k.groupOrder-Te.groupOrder;else if(k.renderOrder!==Te.renderOrder)return k.renderOrder-Te.renderOrder;else if(k.z!==Te.z)return Te.z-k.z;else return k.id-Te.id}function xu(){let k=[],Te=0,se=[],We=[],Rt=[];function Oe(){Te=0,se.length=0,We.length=0,Rt.length=0}function Bt(Qn){let er=0;if(Qn.isInstancedMesh)er+=2;if(Qn.isSkinnedMesh)er+=1;return er}function en(Qn,er,sr,cr,tr,$n){let fr=k[Te];if(fr===void 0)fr={id:Qn.id,object:Qn,geometry:er,material:sr,materialVariant:Bt(Qn),groupOrder:cr,renderOrder:Qn.renderOrder,z:tr,group:$n},k[Te]=fr;else fr.id=Qn.id,fr.object=Qn,fr.geometry=er,fr.material=sr,fr.materialVariant=Bt(Qn),fr.groupOrder=cr,fr.renderOrder=Qn.renderOrder,fr.z=tr,fr.group=$n;return Te++,fr}function Kn(Qn,er,sr,cr,tr,$n,fr){if(fr.reversedDepth===!0)tr=-tr;let gr=en(Qn,er,sr,cr,tr,$n);if(sr.transmission>0)We.push(gr);else if(sr.transparent===!0)Rt.push(gr);else se.push(gr)}function nr(Qn,er,sr,cr,tr,$n){let fr=en(Qn,er,sr,cr,tr,$n);if(sr.transmission>0)We.unshift(fr);else if(sr.transparent===!0)Rt.unshift(fr);else se.unshift(fr)}function ir(Qn,er){if(se.length>1)se.sort(Qn||Px);if(We.length>1)We.sort(er||hu);if(Rt.length>1)Rt.sort(er||hu)}function ur(){for(let Qn=Te,er=k.length;Qn<er;Qn++){let sr=k[Qn];if(sr.id===null)break;sr.id=null,sr.object=null,sr.geometry=null,sr.material=null,sr.group=null}}return{opaque:se,transmissive:We,transparent:Rt,init:Oe,push:Kn,unshift:nr,finish:ur,sort:ir}}function Lx(){let k=new WeakMap;function Te(We,Rt){let Oe=k.get(We),Bt;if(Oe===void 0)Bt=new xu,k.set(We,[Bt]);else if(Rt>=Oe.length)Bt=new xu,Oe.push(Bt);else Bt=Oe[Rt];return Bt}function se(){k=new WeakMap}return{get:Te,dispose:se}}function yx(){let k={};return{get:function(Te){if(k[Te.id]!==void 0)return k[Te.id];let se;switch(Te.type){case"SunLight":case"DirectionalLight":se={direction:new e,color:new r};break;case"SpotLight":se={position:new e,direction:new e,color:new r,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":se={position:new e,color:new r,distance:0,decay:0};break;case"HemisphereLight":se={direction:new e,skyColor:new r,groundColor:new r};break;case"RectAreaLight":se={color:new r,position:new e,halfWidth:new e,halfHeight:new e};break}return k[Te.id]=se,se}}}function Dx(){let k={};return{get:function(Te){if(k[Te.id]!==void 0)return k[Te.id];let se;switch(Te.type){case"SunLight":case"DirectionalLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"SpotLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"PointLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n,shadowCameraNear:1,shadowCameraFar:1000};break}return k[Te.id]=se,se}}}var Ux=0;function Nx(k,Te){return(Te.castShadow?2:0)-(k.castShadow?2:0)+(Te.map?1:0)-(k.map?1:0)}function Ix(k){let Te=new yx,se=Dx(),We={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Rt=new e,Oe=new o,Bt=new o;function en(nr){let ir=0,ur=0,Qn=0,er=0,sr=0,cr=0,tr=0,$n=0,fr=0,gr=0,pr=0,xr=0,_r=0,Vn=0,mr=0,Tr=0;nr.sort(Nx);for(let Rr=0,Lr=nr.length;Rr<Lr;Rr++){let Cr=nr[Rr],{color:yr,intensity:Or,distance:Vr}=Cr,wr=null;if(Cr.shadow&&Cr.shadow.map)if(Cr.shadow.map.texture.format===P)wr=Cr.shadow.map.texture;else wr=Cr.shadow.map.depthTexture||Cr.shadow.map.texture;if(Cr.isAmbientLight)ir+=yr.r*Or,ur+=yr.g*Or,Qn+=yr.b*Or;else if(Cr.isSunLight){let Yr=Te.get(Cr);if(Yr.color.copy(Cr.color).multiplyScalar(Cr.intensity),Cr.castShadow){let Hr=Cr.shadow,Wr=se.get(Cr);Wr.shadowIntensity=Hr.intensity,Wr.shadowBias=Hr.bias,Wr.shadowNormalBias=Hr.normalBias,Wr.shadowRadius=Hr.radius,Wr.shadowMapSize.copy(Hr.mapSize).multiply(Hr.getFrameExtents()),We.sunShadow[sr]=Wr,We.sunShadowMap[sr]=wr;let _a=Hr.getViewportCount();for(let ca=0;ca<_a;ca++)We.sunShadowMatrix[cr+ca]=Hr.getMatrix(ca),We.sunShadowCascade[cr+ca]=Hr._cascadeData[ca];cr+=_a,sr++}We.sun[er]=Yr,er++}else if(Cr.isDirectionalLight){let Yr=Te.get(Cr);if(Yr.color.copy(Cr.color).multiplyScalar(Cr.intensity),Cr.castShadow){let Hr=Cr.shadow,Wr=se.get(Cr);Wr.shadowIntensity=Hr.intensity,Wr.shadowBias=Hr.bias,Wr.shadowNormalBias=Hr.normalBias,Wr.shadowRadius=Hr.radius,Wr.shadowMapSize=Hr.mapSize,We.directionalShadow[tr]=Wr,We.directionalShadowMap[tr]=wr,We.directionalShadowMatrix[tr]=Cr.shadow.matrix,xr++}We.directional[tr]=Yr,tr++}else if(Cr.isSpotLight){let Yr=Te.get(Cr);Yr.position.setFromMatrixPosition(Cr.matrixWorld),Yr.color.copy(yr).multiplyScalar(Or),Yr.distance=Vr,Yr.coneCos=Math.cos(Cr.angle),Yr.penumbraCos=Math.cos(Cr.angle*(1-Cr.penumbra)),Yr.decay=Cr.decay,We.spot[fr]=Yr;let Hr=Cr.shadow;if(Cr.map){if(We.spotLightMap[mr]=Cr.map,mr++,Hr.updateMatrices(Cr),Cr.castShadow)Tr++}if(We.spotLightMatrix[fr]=Hr.matrix,Cr.castShadow){let Wr=se.get(Cr);Wr.shadowIntensity=Hr.intensity,Wr.shadowBias=Hr.bias,Wr.shadowNormalBias=Hr.normalBias,Wr.shadowRadius=Hr.radius,Wr.shadowMapSize=Hr.mapSize,We.spotShadow[fr]=Wr,We.spotShadowMap[fr]=wr,Vn++}fr++}else if(Cr.isRectAreaLight){let Yr=Te.get(Cr);Yr.color.copy(yr).multiplyScalar(Or),Yr.halfWidth.set(Cr.width*0.5,0,0),Yr.halfHeight.set(0,Cr.height*0.5,0),We.rectArea[gr]=Yr,gr++}else if(Cr.isPointLight){let Yr=Te.get(Cr);if(Yr.color.copy(Cr.color).multiplyScalar(Cr.intensity),Yr.distance=Cr.distance,Yr.decay=Cr.decay,Cr.castShadow){let Hr=Cr.shadow,Wr=se.get(Cr);Wr.shadowIntensity=Hr.intensity,Wr.shadowBias=Hr.bias,Wr.shadowNormalBias=Hr.normalBias,Wr.shadowRadius=Hr.radius,Wr.shadowMapSize=Hr.mapSize,Wr.shadowCameraNear=Hr.camera.near,Wr.shadowCameraFar=Hr.camera.far,We.pointShadow[$n]=Wr,We.pointShadowMap[$n]=wr,We.pointShadowMatrix[$n]=Cr.shadow.matrix,_r++}We.point[$n]=Yr,$n++}else if(Cr.isHemisphereLight){let Yr=Te.get(Cr);Yr.skyColor.copy(Cr.color).multiplyScalar(Or),Yr.groundColor.copy(Cr.groundColor).multiplyScalar(Or),We.hemi[pr]=Yr,pr++}}if(gr>0)if(k.has("OES_texture_float_linear")===!0)We.rectAreaLTC1=ra.LTC_FLOAT_1,We.rectAreaLTC2=ra.LTC_FLOAT_2;else We.rectAreaLTC1=ra.LTC_HALF_1,We.rectAreaLTC2=ra.LTC_HALF_2;We.ambient[0]=ir,We.ambient[1]=ur,We.ambient[2]=Qn;let Ur=We.hash;if(Ur.sunLength!==er||Ur.directionalLength!==tr||Ur.pointLength!==$n||Ur.spotLength!==fr||Ur.rectAreaLength!==gr||Ur.hemiLength!==pr||Ur.numSunShadows!==sr||Ur.numDirectionalShadows!==xr||Ur.numPointShadows!==_r||Ur.numSpotShadows!==Vn||Ur.numSpotMaps!==mr)We.sun.length=er,We.directional.length=tr,We.spot.length=fr,We.rectArea.length=gr,We.point.length=$n,We.hemi.length=pr,We.sunShadow.length=sr,We.sunShadowMap.length=sr,We.sunShadowMatrix.length=cr,We.sunShadowCascade.length=cr,We.directionalShadow.length=xr,We.directionalShadowMap.length=xr,We.directionalShadowMatrix.length=xr,We.pointShadow.length=_r,We.pointShadowMap.length=_r,We.pointShadowMatrix.length=_r,We.spotShadow.length=Vn,We.spotShadowMap.length=Vn,We.spotLightMatrix.length=Vn+mr-Tr,We.spotLightMap.length=mr,We.numSpotLightShadowsWithMaps=Tr,Ur.sunLength=er,Ur.directionalLength=tr,Ur.pointLength=$n,Ur.spotLength=fr,Ur.rectAreaLength=gr,Ur.hemiLength=pr,Ur.numSunShadows=sr,Ur.numDirectionalShadows=xr,Ur.numPointShadows=_r,Ur.numSpotShadows=Vn,Ur.numSpotMaps=mr,We.version=Ux++}function Kn(nr,ir){let ur=0,Qn=0,er=0,sr=0,cr=0,tr=0,$n=ir.matrixWorldInverse;for(let fr=0,gr=nr.length;fr<gr;fr++){let pr=nr[fr];if(pr.isSunLight){let xr=We.sun[ur];xr.direction.setFromMatrixPosition(pr.matrixWorld),xr.direction.transformDirection($n),ur++}else if(pr.isDirectionalLight){let xr=We.directional[Qn];xr.direction.setFromMatrixPosition(pr.matrixWorld),Rt.setFromMatrixPosition(pr.target.matrixWorld),xr.direction.sub(Rt),xr.direction.transformDirection($n),Qn++}else if(pr.isSpotLight){let xr=We.spot[sr];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4($n),xr.direction.setFromMatrixPosition(pr.matrixWorld),Rt.setFromMatrixPosition(pr.target.matrixWorld),xr.direction.sub(Rt),xr.direction.transformDirection($n),sr++}else if(pr.isRectAreaLight){let xr=We.rectArea[cr];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4($n),Bt.identity(),Oe.copy(pr.matrixWorld),Oe.premultiply($n),Bt.extractRotation(Oe),xr.halfWidth.set(pr.width*0.5,0,0),xr.halfHeight.set(0,pr.height*0.5,0),xr.halfWidth.applyMatrix4(Bt),xr.halfHeight.applyMatrix4(Bt),cr++}else if(pr.isPointLight){let xr=We.point[er];xr.position.setFromMatrixPosition(pr.matrixWorld),xr.position.applyMatrix4($n),er++}else if(pr.isHemisphereLight){let xr=We.hemi[tr];xr.direction.setFromMatrixPosition(pr.matrixWorld),xr.direction.transformDirection($n),tr++}}}return{setup:en,setupView:Kn,state:We}}function gu(k){let Te=new Ix(k),se=[],We=[],Rt=[];function Oe(ur){ir.camera=ur,se.length=0,We.length=0,Rt.length=0}function Bt(ur){if(ur.isLightProbeGrid)Rt.push(ur);else se.push(ur)}function en(ur){We.push(ur)}function Kn(){Te.setup(se),Rt.sort((ur,Qn)=>ur.priority-Qn.priority||ur.id-Qn.id)}function nr(ur){Te.setupView(se,ur)}let ir={lightsArray:se,shadowsArray:We,lightProbeGridArray:Rt,camera:null,lights:Te,transmissionRenderTarget:{},textureUnits:0};return{init:Oe,state:ir,setupLights:Kn,setupLightsView:nr,pushLight:Bt,pushShadow:en}}function Fx(k){let Te=new WeakMap;function se(Rt,Oe=0){let Bt=Te.get(Rt),en;if(Bt===void 0)en=new gu(k),Te.set(Rt,[en]);else if(Oe>=Bt.length)en=new gu(k),Bt.push(en);else en=Bt[Oe];return en}function We(){Te=new WeakMap}return{get:se,dispose:We}}var Ox=`void main() {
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
}`,Hx=[new e(1,0,0),new e(-1,0,0),new e(0,1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1)],kx=[new e(0,-1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1),new e(0,-1,0),new e(0,-1,0)],_u=new o,As=new e,Fl=new e;function Gx(k,Te,se){let We=new Ge,Rt=new n,Oe=new n,Bt=new u,en=new Us,Kn=new Os,nr={},ir=se.maxTextureSize,ur={[J]:m,[m]:J,[p]:p},Qn=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),er=Qn.clone();er.defines.HORIZONTAL_PASS=1;let sr=new b;sr.setAttribute("position",new X(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let cr=new d(sr,Qn),tr=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ie;let $n=this.type;this.render=function(_r,Vn,mr){if(tr.enabled===!1)return;if(tr.autoUpdate===!1&&tr.needsUpdate===!1)return;if(_r.length===0)return;if(this.type===Ye)s("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ie;let Tr=k.getRenderTarget(),Ur=k.getActiveCubeFace(),Rr=k.getActiveMipmapLevel(),Lr=k.state;if(Lr.setBlending(B),Lr.buffers.depth.getReversed()===!0)Lr.buffers.color.setClear(0,0,0,0);else Lr.buffers.color.setClear(1,1,1,1);Lr.buffers.depth.setTest(!0),Lr.setScissorTest(!1);let Cr=$n!==this.type;if(Cr)Vn.traverse(function(yr){if(yr.material)if(Array.isArray(yr.material))yr.material.forEach((Or)=>Or.needsUpdate=!0);else yr.material.needsUpdate=!0});for(let yr=0,Or=_r.length;yr<Or;yr++){let Vr=_r[yr],wr=Vr.shadow;if(wr===void 0){s("WebGLShadowMap:",Vr,"has no shadow.");continue}if(wr.autoUpdate===!1&&wr.needsUpdate===!1)continue;Rt.copy(wr.mapSize);let Yr=wr.getFrameExtents();if(Rt.multiply(Yr),Oe.copy(wr.mapSize),Rt.x>ir||Rt.y>ir){if(Rt.x>ir)Oe.x=Math.floor(ir/Yr.x),Rt.x=Oe.x*Yr.x,wr.mapSize.x=Oe.x;if(Rt.y>ir)Oe.y=Math.floor(ir/Yr.y),Rt.y=Oe.y*Yr.y,wr.mapSize.y=Oe.y}let Hr=k.state.buffers.depth.getReversed();if(wr.camera._reversedDepth=Hr,wr.map===null||Cr===!0){if(wr.map!==null){if(wr.map.depthTexture!==null)wr.map.depthTexture.dispose(),wr.map.depthTexture=null;wr.map.dispose()}if(this.type===te){if(Vr.isPointLight){s("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}wr.map=new ce(Rt.x,Rt.y,{format:P,type:v,minFilter:y,magFilter:y,generateMipmaps:!1}),wr.map.texture.name=Vr.name+".shadowMap",wr.map.depthTexture=new L(Rt.x,Rt.y,f),wr.map.depthTexture.name=Vr.name+".shadowMapDepth",wr.map.depthTexture.format=R,wr.map.depthTexture.compareFunction=null,wr.map.depthTexture.minFilter=g,wr.map.depthTexture.magFilter=g}else{if(Vr.isPointLight)wr.map=new ll(Rt.x),wr.map.depthTexture=new sn(Rt.x,x);else wr.map=new ce(Rt.x,Rt.y),wr.map.depthTexture=new L(Rt.x,Rt.y,x);if(wr.map.depthTexture.name=Vr.name+".shadowMap",wr.map.depthTexture.format=R,this.type===ie)wr.map.depthTexture.compareFunction=Hr?ue:be,wr.map.depthTexture.minFilter=y,wr.map.depthTexture.magFilter=y;else wr.map.depthTexture.compareFunction=null,wr.map.depthTexture.minFilter=g,wr.map.depthTexture.magFilter=g}wr.camera.updateProjectionMatrix()}if(wr.map.isWebGLCubeRenderTarget!==!0&&(wr.map.width!==Rt.x||wr.map.height!==Rt.y))wr.map.setSize(Rt.x,Rt.y);let Wr=wr.map.isWebGLCubeRenderTarget?6:wr.getViewportCount();if(Vr.isPointLight!==!0)wr.updateMatrices(Vr,mr);let _a=(wr.camera.layers.mask&4294967294)!==0?wr.camera.layers:mr.layers;for(let ca=0;ca<Wr;ca++){let Gr=wr.getCamera(ca);if(Vr.isPointLight){let{camera:qr,matrix:ua}=wr,Sa=Vr.distance||qr.far;if(Sa!==qr.far)qr.far=Sa,qr.updateProjectionMatrix();As.setFromMatrixPosition(Vr.matrixWorld),qr.position.copy(As),Fl.copy(qr.position),Fl.add(Hx[ca]),qr.up.copy(kx[ca]),qr.lookAt(Fl),qr.updateMatrixWorld(),ua.makeTranslation(-As.x,-As.y,-As.z),_u.multiplyMatrices(qr.projectionMatrix,qr.matrixWorldInverse),wr._frustum.setFromProjectionMatrix(_u,qr.coordinateSystem,qr.reversedDepth)}if(wr.map.isWebGLCubeRenderTarget)k.setRenderTarget(wr.map,ca),k.clear();else{if(ca===0)k.setRenderTarget(wr.map),k.clear();let qr=wr.getViewport(ca);Bt.set(Oe.x*qr.x,Oe.y*qr.y,Oe.x*qr.z,Oe.y*qr.w),Lr.viewport(Bt)}We=wr.getFrustum(ca),pr(Vn,mr,Gr,Vr,_a,this.type)}if(wr.isPointLightShadow!==!0&&this.type===te)fr(wr,mr);wr.needsUpdate=!1}$n=this.type,tr.needsUpdate=!1,k.setRenderTarget(Tr,Ur,Rr)};function fr(_r,Vn){let mr=Te.update(cr);if(Qn.defines.VSM_SAMPLES!==_r.blurSamples)Qn.defines.VSM_SAMPLES=_r.blurSamples,er.defines.VSM_SAMPLES=_r.blurSamples,Qn.needsUpdate=!0,er.needsUpdate=!0;if(_r.mapPass===null)_r.mapPass=new ce(Rt.x,Rt.y,{format:P,type:v});else if(_r.mapPass.width!==_r.map.width||_r.mapPass.height!==_r.map.height)_r.mapPass.setSize(_r.map.width,_r.map.height);Qn.uniforms.shadow_pass.value=_r.map.depthTexture,Qn.uniforms.resolution.value.set(_r.map.width,_r.map.height),Qn.uniforms.radius.value=_r.radius,k.setRenderTarget(_r.mapPass),k.clear(),k.renderBufferDirect(Vn,null,mr,Qn,cr,null),er.uniforms.shadow_pass.value=_r.mapPass.texture,er.uniforms.resolution.value.set(_r.map.width,_r.map.height),er.uniforms.radius.value=_r.radius,k.setRenderTarget(_r.map),k.clear(),k.renderBufferDirect(Vn,null,mr,er,cr,null)}function gr(_r,Vn,mr,Tr){let Ur=null,Rr=mr.isPointLight===!0?_r.customDistanceMaterial:_r.customDepthMaterial;if(Rr!==void 0)Ur=Rr;else if(Ur=mr.isPointLight===!0?Kn:en,k.localClippingEnabled&&Vn.clipShadows===!0&&Array.isArray(Vn.clippingPlanes)&&Vn.clippingPlanes.length!==0||Vn.displacementMap&&Vn.displacementScale!==0||Vn.alphaMap&&Vn.alphaTest>0||Vn.map&&Vn.alphaTest>0||Vn.alphaToCoverage===!0){let Lr=Ur.uuid,Cr=Vn.uuid,yr=nr[Lr];if(yr===void 0)yr={},nr[Lr]=yr;let Or=yr[Cr];if(Or===void 0)Or=Ur.clone(),yr[Cr]=Or,Vn.addEventListener("dispose",xr);Ur=Or}if(Ur.visible=Vn.visible,Ur.wireframe=Vn.wireframe,Tr===te)Ur.side=Vn.shadowSide!==null?Vn.shadowSide:Vn.side;else Ur.side=Vn.shadowSide!==null?Vn.shadowSide:ur[Vn.side];if(Ur.alphaMap=Vn.alphaMap,Ur.alphaTest=Vn.alphaToCoverage===!0?0.5:Vn.alphaTest,Ur.map=Vn.map,Ur.clipShadows=Vn.clipShadows,Ur.clippingPlanes=Vn.clippingPlanes,Ur.clipIntersection=Vn.clipIntersection,Ur.displacementMap=Vn.displacementMap,Ur.displacementScale=Vn.displacementScale,Ur.displacementBias=Vn.displacementBias,Ur.wireframeLinewidth=Vn.wireframeLinewidth,Ur.linewidth=Vn.linewidth,mr.isPointLight===!0&&Ur.isMeshDistanceMaterial===!0){let Lr=k.properties.get(Ur);Lr.light=mr}return Ur}function pr(_r,Vn,mr,Tr,Ur,Rr){if(_r.visible===!1)return;if(_r.layers.test(Ur)&&(_r.isMesh||_r.isLine||_r.isPoints)){if((_r.castShadow||_r.receiveShadow&&Rr===te)&&(!_r.frustumCulled||_r.intersectsFrustum(We))){_r.modelViewMatrix.multiplyMatrices(mr.matrixWorldInverse,_r.matrixWorld);let yr=Te.update(_r),Or=_r.material;if(Array.isArray(Or)){let Vr=yr.groups;for(let wr=0,Yr=Vr.length;wr<Yr;wr++){let Hr=Vr[wr],Wr=Or[Hr.materialIndex];if(Wr&&Wr.visible){let _a=gr(_r,Wr,Tr,Rr);_r.onBeforeShadow(k,_r,Vn,mr,yr,_a,Hr),k.renderBufferDirect(mr,null,yr,_a,_r,Hr),_r.onAfterShadow(k,_r,Vn,mr,yr,_a,Hr)}}}else if(Or.visible){let Vr=gr(_r,Or,Tr,Rr);_r.onBeforeShadow(k,_r,Vn,mr,yr,Vr,null),k.renderBufferDirect(mr,null,yr,Vr,_r,null),_r.onAfterShadow(k,_r,Vn,mr,yr,Vr,null)}}}let Cr=_r.children;for(let yr=0,Or=Cr.length;yr<Or;yr++)pr(Cr[yr],Vn,mr,Tr,Ur,Rr)}function xr(_r){_r.target.removeEventListener("dispose",xr);for(let mr in nr){let Tr=nr[mr],Ur=_r.target.uuid;if(Ur in Tr)Tr[Ur].dispose(),delete Tr[Ur]}}}function zx(k,Te){function se(){let hr=!1,Nr=new u,kr=null,Xr=new u(0,0,0,0);return{setMask:function(ta){if(kr!==ta&&!hr)k.colorMask(ta,ta,ta,ta),kr=ta},setLocked:function(ta){hr=ta},setClear:function(ta,aa,sa,Zr,Aa){if(Aa===!0)ta*=Zr,aa*=Zr,sa*=Zr;if(Nr.set(ta,aa,sa,Zr),Xr.equals(Nr)===!1)k.clearColor(ta,aa,sa,Zr),Xr.copy(Nr)},reset:function(){hr=!1,kr=null,Xr.set(-1,0,0,0)}}}function We(){let hr=!1,Nr=!1,kr=null,Xr=null,ta=null;return{setReversed:function(aa){if(Nr!==aa){let sa=Te.get("EXT_clip_control");if(aa)sa.clipControlEXT(sa.LOWER_LEFT_EXT,sa.ZERO_TO_ONE_EXT);else sa.clipControlEXT(sa.LOWER_LEFT_EXT,sa.NEGATIVE_ONE_TO_ONE_EXT);Nr=aa;let Zr=ta;ta=null,this.setClear(Zr)}},getReversed:function(){return Nr},setTest:function(aa){if(aa)ma(k.DEPTH_TEST);else ja(k.DEPTH_TEST)},setMask:function(aa){if(kr!==aa&&!hr)k.depthMask(aa),kr=aa},setFunc:function(aa){if(Nr)aa=Hn[aa];if(Xr!==aa){switch(aa){case An:k.depthFunc(k.NEVER);break;case En:k.depthFunc(k.ALWAYS);break;case Cn:k.depthFunc(k.LESS);break;case zt:k.depthFunc(k.LEQUAL);break;case Rn:k.depthFunc(k.EQUAL);break;case Nn:k.depthFunc(k.GEQUAL);break;case Pn:k.depthFunc(k.GREATER);break;case Ln:k.depthFunc(k.NOTEQUAL);break;default:k.depthFunc(k.LEQUAL)}Xr=aa}},setLocked:function(aa){hr=aa},setClear:function(aa){if(ta!==aa){if(ta=aa,Nr)aa=1-aa;k.clearDepth(aa)}},reset:function(){hr=!1,kr=null,Xr=null,ta=null,Nr=!1}}}function Rt(){let hr=!1,Nr=null,kr=null,Xr=null,ta=null,aa=null,sa=null,Zr=null,Aa=null;return{setTest:function(pa){if(!hr)if(pa)ma(k.STENCIL_TEST);else ja(k.STENCIL_TEST)},setMask:function(pa){if(Nr!==pa&&!hr)k.stencilMask(pa),Nr=pa},setFunc:function(pa,na,wa){if(kr!==pa||Xr!==na||ta!==wa)k.stencilFunc(pa,na,wa),kr=pa,Xr=na,ta=wa},setOp:function(pa,na,wa){if(aa!==pa||sa!==na||Zr!==wa)k.stencilOp(pa,na,wa),aa=pa,sa=na,Zr=wa},setLocked:function(pa){hr=pa},setClear:function(pa){if(Aa!==pa)k.clearStencil(pa),Aa=pa},reset:function(){hr=!1,Nr=null,kr=null,Xr=null,ta=null,aa=null,sa=null,Zr=null,Aa=null}}}let Oe=new se,Bt=new We,en=new Rt,Kn={},nr=new WeakMap,ir={},ur={},Qn={},er=new WeakMap,sr=[],cr=null,tr=!1,$n=null,fr=null,gr=null,pr=null,xr=null,_r=null,Vn=null,mr=new r(0,0,0),Tr=0,Ur=!1,Rr=null,Lr=null,Cr=null,yr=null,Or=null,Vr=k.getParameter(k.MAX_COMBINED_TEXTURE_IMAGE_UNITS),wr=!1,Yr=0,Hr=k.getParameter(k.VERSION);if(Hr.indexOf("WebGL")!==-1)Yr=parseFloat(/^WebGL (\d)/.exec(Hr)[1]),wr=Yr>=1;else if(Hr.indexOf("OpenGL ES")!==-1)Yr=parseFloat(/^OpenGL ES (\d)/.exec(Hr)[1]),wr=Yr>=2;let Wr=null,_a={},ca=k.getParameter(k.SCISSOR_BOX),Gr=k.getParameter(k.VIEWPORT),qr=new u().fromArray(ca),ua=new u().fromArray(Gr);function Sa(hr,Nr,kr,Xr){let ta=new Uint8Array(4),aa=k.createTexture();k.bindTexture(hr,aa),k.texParameteri(hr,k.TEXTURE_MIN_FILTER,k.NEAREST),k.texParameteri(hr,k.TEXTURE_MAG_FILTER,k.NEAREST);for(let sa=0;sa<kr;sa++)if(hr===k.TEXTURE_3D||hr===k.TEXTURE_2D_ARRAY)k.texImage3D(Nr,0,k.RGBA,1,1,Xr,0,k.RGBA,k.UNSIGNED_BYTE,ta);else k.texImage2D(Nr+sa,0,k.RGBA,1,1,0,k.RGBA,k.UNSIGNED_BYTE,ta);return aa}let Ma={};Ma[k.TEXTURE_2D]=Sa(k.TEXTURE_2D,k.TEXTURE_2D,1),Ma[k.TEXTURE_CUBE_MAP]=Sa(k.TEXTURE_CUBE_MAP,k.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ma[k.TEXTURE_2D_ARRAY]=Sa(k.TEXTURE_2D_ARRAY,k.TEXTURE_2D_ARRAY,1,1),Ma[k.TEXTURE_3D]=Sa(k.TEXTURE_3D,k.TEXTURE_3D,1,1),Oe.setClear(0,0,0,1),Bt.setClear(1),en.setClear(0),ma(k.DEPTH_TEST),Bt.setFunc(zt),to(!1),vo(un),ma(k.CULL_FACE),So(B);function ma(hr){if(ir[hr]!==!0)k.enable(hr),ir[hr]=!0}function ja(hr){if(ir[hr]!==!1)k.disable(hr),ir[hr]=!1}function Ia(hr,Nr){if(hr===k.FRAMEBUFFER){if(Qn[k.DRAW_FRAMEBUFFER]===Nr&&Qn[k.READ_FRAMEBUFFER]===Nr)return!1;return k.bindFramebuffer(k.FRAMEBUFFER,Nr),Qn[k.DRAW_FRAMEBUFFER]=Nr,Qn[k.READ_FRAMEBUFFER]=Nr,!0}if(Qn[hr]===Nr)return!1;return k.bindFramebuffer(hr,Nr),Qn[hr]=Nr,!0}function ya(hr){if(hr===k.FRAMEBUFFER)hr=k.DRAW_FRAMEBUFFER;return Qn[hr]||null}function Ka(hr,Nr){let kr=sr,Xr=!1;if(hr){if(kr=er.get(Nr),kr===void 0)kr=[],er.set(Nr,kr);let ta=hr.textures;if(kr.length!==ta.length||kr[0]!==k.COLOR_ATTACHMENT0){for(let aa=0,sa=ta.length;aa<sa;aa++)kr[aa]=k.COLOR_ATTACHMENT0+aa;kr.length=ta.length,Xr=!0}}else if(kr[0]!==k.BACK)kr[0]=k.BACK,Xr=!0;if(Xr)k.drawBuffers(kr)}function Ba(hr){if(cr!==hr)return k.useProgram(hr),cr=hr,!0;return!1}let eo={[I]:k.FUNC_ADD,[cn]:k.FUNC_SUBTRACT,[dn]:k.FUNC_REVERSE_SUBTRACT};eo[hn]=k.MIN,eo[fn]=k.MAX;let io={[ae]:k.ZERO,[pn]:k.ONE,[mn]:k.SRC_COLOR,[Ke]:k.SRC_ALPHA,[Sn]:k.SRC_ALPHA_SATURATE,[yn]:k.DST_COLOR,[xn]:k.DST_ALPHA,[gn]:k.ONE_MINUS_SRC_COLOR,[Ze]:k.ONE_MINUS_SRC_ALPHA,[vn]:k.ONE_MINUS_DST_COLOR,[_n]:k.ONE_MINUS_DST_ALPHA,[bn]:k.CONSTANT_COLOR,[Tn]:k.ONE_MINUS_CONSTANT_COLOR,[Mn]:k.CONSTANT_ALPHA,[wn]:k.ONE_MINUS_CONSTANT_ALPHA};function So(hr,Nr,kr,Xr,ta,aa,sa,Zr,Aa,pa){if(hr===B){if(tr===!0)ja(k.BLEND),tr=!1;return}if(tr===!1)ma(k.BLEND),tr=!0;if(hr!==ge){if(hr!==$n||pa!==Ur){if(fr!==I||xr!==I)k.blendEquation(k.FUNC_ADD),fr=I,xr=I;if(pa)switch(hr){case G:k.blendFuncSeparate(k.ONE,k.ONE_MINUS_SRC_ALPHA,k.ONE,k.ONE_MINUS_SRC_ALPHA);break;case fe:k.blendFunc(k.ONE,k.ONE);break;case pe:k.blendFuncSeparate(k.ZERO,k.ONE_MINUS_SRC_COLOR,k.ZERO,k.ONE);break;case me:k.blendFuncSeparate(k.DST_COLOR,k.ONE_MINUS_SRC_ALPHA,k.ZERO,k.ONE);break;default:t("WebGLState: Invalid blending: ",hr);break}else switch(hr){case G:k.blendFuncSeparate(k.SRC_ALPHA,k.ONE_MINUS_SRC_ALPHA,k.ONE,k.ONE_MINUS_SRC_ALPHA);break;case fe:k.blendFuncSeparate(k.SRC_ALPHA,k.ONE,k.ONE,k.ONE);break;case pe:t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case me:t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t("WebGLState: Invalid blending: ",hr);break}gr=null,pr=null,_r=null,Vn=null,mr.set(0,0,0),Tr=0,$n=hr,Ur=pa}return}if(ta=ta||Nr,aa=aa||kr,sa=sa||Xr,Nr!==fr||ta!==xr)k.blendEquationSeparate(eo[Nr],eo[ta]),fr=Nr,xr=ta;if(kr!==gr||Xr!==pr||aa!==_r||sa!==Vn)k.blendFuncSeparate(io[kr],io[Xr],io[aa],io[sa]),gr=kr,pr=Xr,_r=aa,Vn=sa;if(Zr.equals(mr)===!1||Aa!==Tr)k.blendColor(Zr.r,Zr.g,Zr.b,Aa),mr.copy(Zr),Tr=Aa;$n=hr,Ur=!1}function qo(hr,Nr){hr.side===p?ja(k.CULL_FACE):ma(k.CULL_FACE);let kr=hr.side===m;if(Nr)kr=!kr;to(kr),hr.blending===G&&hr.transparent===!1?So(B):So(hr.blending,hr.blendEquation,hr.blendSrc,hr.blendDst,hr.blendEquationAlpha,hr.blendSrcAlpha,hr.blendDstAlpha,hr.blendColor,hr.blendAlpha,hr.premultipliedAlpha),Bt.setFunc(hr.depthFunc),Bt.setTest(hr.depthTest),Bt.setMask(hr.depthWrite),Oe.setMask(hr.colorWrite);let Xr=hr.stencilWrite;if(en.setTest(Xr),Xr)en.setMask(hr.stencilWriteMask),en.setFunc(hr.stencilFunc,hr.stencilRef,hr.stencilFuncMask),en.setOp(hr.stencilFail,hr.stencilZFail,hr.stencilZPass);wo(hr.polygonOffset,hr.polygonOffsetFactor,hr.polygonOffsetUnits),hr.alphaToCoverage===!0?ma(k.SAMPLE_ALPHA_TO_COVERAGE):ja(k.SAMPLE_ALPHA_TO_COVERAGE)}function to(hr){if(Rr!==hr){if(hr)k.frontFace(k.CW);else k.frontFace(k.CCW);Rr=hr}}function vo(hr){if(hr!==jn){if(ma(k.CULL_FACE),hr!==Lr)if(hr===un)k.cullFace(k.BACK);else if(hr===Jn)k.cullFace(k.FRONT);else k.cullFace(k.FRONT_AND_BACK)}else ja(k.CULL_FACE);Lr=hr}function Uo(hr){if(hr!==Cr){if(wr)k.lineWidth(hr);Cr=hr}}function wo(hr,Nr,kr){if(hr){if(ma(k.POLYGON_OFFSET_FILL),yr!==Nr||Or!==kr){if(yr=Nr,Or=kr,Bt.getReversed())Nr=-Nr,kr=-kr;k.polygonOffset(Nr,kr)}}else ja(k.POLYGON_OFFSET_FILL)}function Ko(hr){if(hr)ma(k.SCISSOR_TEST);else ja(k.SCISSOR_TEST)}function vr(hr){if(hr===void 0)hr=k.TEXTURE0+Vr-1;if(Wr!==hr)k.activeTexture(hr),Wr=hr}function Yo(hr,Nr,kr){if(kr===void 0)if(Wr===null)kr=k.TEXTURE0+Vr-1;else kr=Wr;let Xr=_a[kr];if(Xr===void 0)Xr={type:void 0,texture:void 0},_a[kr]=Xr;if(Xr.type!==hr||Xr.texture!==Nr){if(Wr!==kr)k.activeTexture(kr),Wr=kr;k.bindTexture(hr,Nr||Ma[hr]),Xr.type=hr,Xr.texture=Nr}}function Va(){let hr=_a[Wr];if(hr!==void 0&&hr.type!==void 0)k.bindTexture(hr.type,null),hr.type=void 0,hr.texture=void 0}function ho(){try{k.compressedTexImage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function ea(){try{k.compressedTexImage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Xa(){try{k.texSubImage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function va(){try{k.texSubImage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Ta(){try{k.compressedTexSubImage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Mo(){try{k.compressedTexSubImage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function dr(){try{k.texStorage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function rr(){try{k.texStorage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Er(){try{k.texImage2D(...arguments)}catch(hr){t("WebGLState:",hr)}}function zr(){try{k.texImage3D(...arguments)}catch(hr){t("WebGLState:",hr)}}function Br(hr){if(ur[hr]!==void 0)return ur[hr];else return k.getParameter(hr)}function Kr(hr,Nr){if(ur[hr]!==Nr)k.pixelStorei(hr,Nr),ur[hr]=Nr}function $r(hr){if(qr.equals(hr)===!1)k.scissor(hr.x,hr.y,hr.z,hr.w),qr.copy(hr)}function Dr(hr){if(ua.equals(hr)===!1)k.viewport(hr.x,hr.y,hr.z,hr.w),ua.copy(hr)}function Ir(hr,Nr){let kr=nr.get(Nr);if(kr===void 0)kr=new WeakMap,nr.set(Nr,kr);let Xr=kr.get(hr);if(Xr===void 0)Xr=k.getUniformBlockIndex(Nr,hr.name),k.uniformBlockBinding(Nr,Xr,Xr),kr.set(hr,Xr)}function jr(hr,Nr,kr){let ta=nr.get(Nr).get(hr);if(Kn[ta]!==kr)k.bindBufferBase(k.UNIFORM_BUFFER,ta,kr),Kn[ta]=kr}function ha(){k.disable(k.BLEND),k.disable(k.CULL_FACE),k.disable(k.DEPTH_TEST),k.disable(k.POLYGON_OFFSET_FILL),k.disable(k.SCISSOR_TEST),k.disable(k.STENCIL_TEST),k.disable(k.SAMPLE_ALPHA_TO_COVERAGE),k.blendEquation(k.FUNC_ADD),k.blendFunc(k.ONE,k.ZERO),k.blendFuncSeparate(k.ONE,k.ZERO,k.ONE,k.ZERO),k.blendColor(0,0,0,0),k.colorMask(!0,!0,!0,!0),k.clearColor(0,0,0,0),k.depthMask(!0),k.depthFunc(k.LESS),Bt.setReversed(!1),k.clearDepth(1),k.stencilMask(4294967295),k.stencilFunc(k.ALWAYS,0,4294967295),k.stencilOp(k.KEEP,k.KEEP,k.KEEP),k.clearStencil(0),k.cullFace(k.BACK),k.frontFace(k.CCW),k.polygonOffset(0,0),k.activeTexture(k.TEXTURE0),k.bindFramebuffer(k.FRAMEBUFFER,null),k.bindFramebuffer(k.DRAW_FRAMEBUFFER,null),k.bindFramebuffer(k.READ_FRAMEBUFFER,null),k.useProgram(null),k.lineWidth(1),k.scissor(0,0,k.canvas.width,k.canvas.height),k.viewport(0,0,k.canvas.width,k.canvas.height),k.pixelStorei(k.PACK_ALIGNMENT,4),k.pixelStorei(k.UNPACK_ALIGNMENT,4),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,!1),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),k.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,k.BROWSER_DEFAULT_WEBGL),k.pixelStorei(k.PACK_ROW_LENGTH,0),k.pixelStorei(k.PACK_SKIP_PIXELS,0),k.pixelStorei(k.PACK_SKIP_ROWS,0),k.pixelStorei(k.UNPACK_ROW_LENGTH,0),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,0),k.pixelStorei(k.UNPACK_SKIP_PIXELS,0),k.pixelStorei(k.UNPACK_SKIP_ROWS,0),k.pixelStorei(k.UNPACK_SKIP_IMAGES,0),ir={},ur={},Wr=null,_a={},Qn={},Kn={},er=new WeakMap,sr=[],cr=null,tr=!1,$n=null,fr=null,gr=null,pr=null,xr=null,_r=null,Vn=null,mr=new r(0,0,0),Tr=0,Ur=!1,Rr=null,Lr=null,Cr=null,yr=null,Or=null,qr.set(0,0,k.canvas.width,k.canvas.height),ua.set(0,0,k.canvas.width,k.canvas.height),Oe.reset(),Bt.reset(),en.reset()}return{buffers:{color:Oe,depth:Bt,stencil:en},enable:ma,disable:ja,bindFramebuffer:Ia,getBoundFramebuffer:ya,drawBuffers:Ka,useProgram:Ba,setBlending:So,setMaterial:qo,setFlipSided:to,setCullFace:vo,setLineWidth:Uo,setPolygonOffset:wo,setScissorTest:Ko,activeTexture:vr,bindTexture:Yo,unbindTexture:Va,compressedTexImage2D:ho,compressedTexImage3D:ea,texImage2D:Er,texImage3D:zr,pixelStorei:Kr,getParameter:Br,updateUBOMapping:Ir,uniformBlockBinding:jr,texStorage2D:dr,texStorage3D:rr,texSubImage2D:Xa,texSubImage3D:va,compressedTexSubImage2D:Ta,compressedTexSubImage3D:Mo,scissor:$r,viewport:Dr,reset:ha}}function Vx(k,Te,se,We,Rt,Oe,Bt){let en=Te.has("WEBGL_multisampled_render_to_texture")?Te.get("WEBGL_multisampled_render_to_texture"):null,Kn=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),nr=new n,ir=new WeakMap,ur=new Set,Qn,er=new WeakMap,sr=new Set,cr=new FinalizationRegistry((dr)=>sr.delete(dr)),tr=!1;try{tr=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(dr){}function $n(dr,rr){return tr?new OffscreenCanvas(dr,rr):is("canvas")}function fr(dr,rr,Er){let zr=1,Br=Mo(dr);if(Br.width>Er||Br.height>Er)zr=Er/Math.max(Br.width,Br.height);if(zr<1)if(typeof HTMLImageElement<"u"&&dr instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&dr instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&dr instanceof ImageBitmap||typeof VideoFrame<"u"&&dr instanceof VideoFrame){let Kr=Math.floor(zr*Br.width),$r=Math.floor(zr*Br.height);if(Qn===void 0)Qn=$n(Kr,$r);let Dr=rr?$n(Kr,$r):Qn;return Dr.width=Kr,Dr.height=$r,Dr.getContext("2d").drawImage(dr,0,0,Kr,$r),s("WebGLRenderer: Texture has been resized from ("+Br.width+"x"+Br.height+") to ("+Kr+"x"+$r+")."),Dr}else{if("data"in dr)s("WebGLRenderer: Image in DataTexture is too big ("+Br.width+"x"+Br.height+").");return dr}return dr}function gr(dr){if(dr.type===f&&(Te.has("OES_texture_float_linear")===!1||Te.has("EXT_color_buffer_float")===!1))return!1;return dr.generateMipmaps}function pr(dr){k.generateMipmap(dr)}function xr(dr){if(dr.isWebGLCubeRenderTarget)return k.TEXTURE_CUBE_MAP;if(dr.isWebGL3DRenderTarget)return k.TEXTURE_3D;if(dr.isWebGLArrayRenderTarget||dr.isCompressedArrayTexture)return k.TEXTURE_2D_ARRAY;return k.TEXTURE_2D}function _r(dr,rr,Er,zr,Br,Kr=!1){if(dr!==null){if(k[dr]!==void 0)return k[dr];s("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+dr+"'")}let $r;if(zr){if($r=Te.get("EXT_texture_norm16"),!$r)s("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Dr=rr;if(rr===k.RED){if(Er===k.FLOAT)Dr=k.R32F;if(Er===k.HALF_FLOAT)Dr=k.R16F;if(Er===k.UNSIGNED_BYTE)Dr=k.R8;if(Er===k.UNSIGNED_SHORT&&$r)Dr=$r.R16_EXT;if(Er===k.SHORT&&$r)Dr=$r.R16_SNORM_EXT}if(rr===k.RED_INTEGER){if(Er===k.UNSIGNED_BYTE)Dr=k.R8UI;if(Er===k.UNSIGNED_SHORT)Dr=k.R16UI;if(Er===k.UNSIGNED_INT)Dr=k.R32UI;if(Er===k.BYTE)Dr=k.R8I;if(Er===k.SHORT)Dr=k.R16I;if(Er===k.INT)Dr=k.R32I}if(rr===k.RG){if(Er===k.FLOAT)Dr=k.RG32F;if(Er===k.HALF_FLOAT)Dr=k.RG16F;if(Er===k.UNSIGNED_BYTE)Dr=k.RG8;if(Er===k.UNSIGNED_SHORT&&$r)Dr=$r.RG16_EXT;if(Er===k.SHORT&&$r)Dr=$r.RG16_SNORM_EXT}if(rr===k.RG_INTEGER){if(Er===k.UNSIGNED_BYTE)Dr=k.RG8UI;if(Er===k.UNSIGNED_SHORT)Dr=k.RG16UI;if(Er===k.UNSIGNED_INT)Dr=k.RG32UI;if(Er===k.BYTE)Dr=k.RG8I;if(Er===k.SHORT)Dr=k.RG16I;if(Er===k.INT)Dr=k.RG32I}if(rr===k.RGB_INTEGER){if(Er===k.UNSIGNED_BYTE)Dr=k.RGB8UI;if(Er===k.UNSIGNED_SHORT)Dr=k.RGB16UI;if(Er===k.UNSIGNED_INT)Dr=k.RGB32UI;if(Er===k.BYTE)Dr=k.RGB8I;if(Er===k.SHORT)Dr=k.RGB16I;if(Er===k.INT)Dr=k.RGB32I}if(rr===k.RGBA_INTEGER){if(Er===k.UNSIGNED_BYTE)Dr=k.RGBA8UI;if(Er===k.UNSIGNED_SHORT)Dr=k.RGBA16UI;if(Er===k.UNSIGNED_INT)Dr=k.RGBA32UI;if(Er===k.BYTE)Dr=k.RGBA8I;if(Er===k.SHORT)Dr=k.RGBA16I;if(Er===k.INT)Dr=k.RGBA32I}if(rr===k.RGB){if(Er===k.UNSIGNED_SHORT&&$r)Dr=$r.RGB16_EXT;if(Er===k.SHORT&&$r)Dr=$r.RGB16_SNORM_EXT;if(Er===k.UNSIGNED_INT_5_9_9_9_REV)Dr=k.RGB9_E5;if(Er===k.UNSIGNED_INT_10F_11F_11F_REV)Dr=k.R11F_G11F_B10F}if(rr===k.RGBA){let Ir=Kr?Jt:a.getTransfer(Br);if(Er===k.FLOAT)Dr=k.RGBA32F;if(Er===k.HALF_FLOAT)Dr=k.RGBA16F;if(Er===k.UNSIGNED_BYTE)Dr=Ir===i?k.SRGB8_ALPHA8:k.RGBA8;if(Er===k.UNSIGNED_SHORT&&$r)Dr=$r.RGBA16_EXT;if(Er===k.SHORT&&$r)Dr=$r.RGBA16_SNORM_EXT;if(Er===k.UNSIGNED_SHORT_4_4_4_4)Dr=k.RGBA4;if(Er===k.UNSIGNED_SHORT_5_5_5_1)Dr=k.RGB5_A1}if(Dr===k.R16F||Dr===k.R32F||Dr===k.RG16F||Dr===k.RG32F||Dr===k.RGBA16F||Dr===k.RGBA32F)Te.get("EXT_color_buffer_float");return Dr}function Vn(dr,rr){let Er;if(dr){if(rr===null||rr===x||rr===F)Er=k.DEPTH24_STENCIL8;else if(rr===f)Er=k.DEPTH32F_STENCIL8;else if(rr===K)Er=k.DEPTH24_STENCIL8,s("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(rr===null||rr===x||rr===F)Er=k.DEPTH_COMPONENT24;else if(rr===f)Er=k.DEPTH_COMPONENT32F;else if(rr===K)Er=k.DEPTH_COMPONENT16;return Er}function mr(dr,rr){if(gr(dr)===!0||dr.isFramebufferTexture&&dr.minFilter!==g&&dr.minFilter!==y)return Math.log2(Math.max(rr.width,rr.height))+1;else if(dr.mipmaps.length>0)return dr.mipmaps.length;else if(dr.isCompressedTexture&&Array.isArray(dr.image))return rr.mipmaps.length;else return 1}function Tr(dr){let rr=new WeakRef(dr);We.get(dr).__ref=rr,sr.add(rr),cr.register(dr,rr,rr)}function Ur(dr){let rr=We.get(dr).__ref;if(rr===void 0)return;sr.delete(rr),cr.unregister(rr)}function Rr(dr){Cr(dr.target)}function Lr(dr){yr(dr.target)}function Cr(dr){if(dr.removeEventListener("dispose",Rr),Ur(dr),Vr(dr),dr.isVideoTexture)ir.delete(dr);if(dr.isHTMLTexture)ur.delete(dr)}function yr(dr){dr.removeEventListener("dispose",Lr),Ur(dr),Yr(dr)}function Or(){for(let dr of sr){let rr=dr.deref();if(rr===void 0)continue;if(rr.isRenderTarget===!0)yr(rr);else Cr(rr)}sr.clear(),ur.clear()}function Vr(dr){let rr=We.get(dr);if(rr.__webglInit===void 0)return;let Er=dr.source,zr=er.get(Er);if(zr){let Br=zr[rr.__cacheKey];if(Br.usedTimes--,Br.usedTimes===0)wr(dr);if(Object.keys(zr).length===0)er.delete(Er)}We.remove(dr)}function wr(dr){let rr=We.get(dr);k.deleteTexture(rr.__webglTexture);let Er=dr.source,zr=er.get(Er);delete zr[rr.__cacheKey],Bt.memory.textures--}function Yr(dr){let rr=We.get(dr);if(rr.__depthDisposeCallback)rr.__depthDisposeCallback();let Er=dr.depthTexture;if(Er&&Er.renderTarget===dr)Cr(Er);if(dr.isWebGLCubeRenderTarget)for(let Br=0;Br<6;Br++){if(Array.isArray(rr.__webglFramebuffer[Br]))for(let Kr=0;Kr<rr.__webglFramebuffer[Br].length;Kr++)k.deleteFramebuffer(rr.__webglFramebuffer[Br][Kr]);else k.deleteFramebuffer(rr.__webglFramebuffer[Br]);if(rr.__webglDepthbuffer)k.deleteRenderbuffer(rr.__webglDepthbuffer[Br])}else{if(Array.isArray(rr.__webglFramebuffer))for(let Br=0;Br<rr.__webglFramebuffer.length;Br++)k.deleteFramebuffer(rr.__webglFramebuffer[Br]);else k.deleteFramebuffer(rr.__webglFramebuffer);if(rr.__webglDepthbuffer)k.deleteRenderbuffer(rr.__webglDepthbuffer);if(rr.__webglMultisampledFramebuffer)k.deleteFramebuffer(rr.__webglMultisampledFramebuffer);if(rr.__webglColorRenderbuffer){for(let Br=0;Br<rr.__webglColorRenderbuffer.length;Br++)if(rr.__webglColorRenderbuffer[Br])k.deleteRenderbuffer(rr.__webglColorRenderbuffer[Br])}if(rr.__webglDepthRenderbuffer)k.deleteRenderbuffer(rr.__webglDepthRenderbuffer)}let zr=dr.textures;for(let Br=0,Kr=zr.length;Br<Kr;Br++){let $r=We.get(zr[Br]);if($r.__webglTexture)k.deleteTexture($r.__webglTexture),Bt.memory.textures--;We.remove(zr[Br])}We.remove(dr)}let Hr=0;function Wr(){Hr=0}function _a(){return Hr}function ca(dr){Hr=dr}function Gr(){let dr=Hr;if(dr>=Rt.maxTextures)s("WebGLTextures: Trying to use "+(dr+1)+" texture units while this GPU supports only "+Rt.maxTextures);return Hr+=1,dr}function qr(dr){let rr=[];return rr.push(dr.wrapS),rr.push(dr.wrapT),rr.push(dr.wrapR||0),rr.push(dr.magFilter),rr.push(dr.minFilter),rr.push(dr.anisotropy),rr.push(dr.internalFormat),rr.push(dr.format),rr.push(dr.type),rr.push(dr.generateMipmaps),rr.push(dr.mipmapsAutoUpdate),rr.push(dr.premultiplyAlpha),rr.push(dr.flipY),rr.push(dr.unpackAlignment),rr.push(dr.colorSpace),rr.join()}function ua(dr,rr){let Er=We.get(dr);if(dr.isVideoTexture)va(dr);if(dr.isRenderTargetTexture===!1&&dr.isExternalTexture!==!0&&dr.version>0&&Er.__version!==dr.version){let zr=dr.image;if(zr===null)s("WebGLRenderer: Texture marked for update but no image data found.");else if(zr.complete===!1)s("WebGLRenderer: Texture marked for update but image is incomplete");else{So(Er,dr,rr);return}}else if(dr.isExternalTexture)Er.__webglTexture=dr.sourceTexture?dr.sourceTexture:null;se.bindTexture(k.TEXTURE_2D,Er.__webglTexture,k.TEXTURE0+rr)}function Sa(dr,rr){let Er=We.get(dr);if(dr.isRenderTargetTexture===!1&&dr.version>0&&Er.__version!==dr.version){So(Er,dr,rr);return}else if(dr.isExternalTexture)Er.__webglTexture=dr.sourceTexture?dr.sourceTexture:null;se.bindTexture(k.TEXTURE_2D_ARRAY,Er.__webglTexture,k.TEXTURE0+rr)}function Ma(dr,rr){let Er=We.get(dr);if(dr.isRenderTargetTexture===!1&&dr.version>0&&Er.__version!==dr.version){So(Er,dr,rr);return}se.bindTexture(k.TEXTURE_3D,Er.__webglTexture,k.TEXTURE0+rr)}function ma(dr,rr){let Er=We.get(dr);if(dr.version>0&&Er.__version!==dr.version){qo(Er,dr,rr);return}se.bindTexture(k.TEXTURE_CUBE_MAP,Er.__webglTexture,k.TEXTURE0+rr)}let ja={[Ae]:k.REPEAT,[oe]:k.CLAMP_TO_EDGE,[je]:k.MIRRORED_REPEAT},Ia={[g]:k.NEAREST,[Ee]:k.NEAREST_MIPMAP_NEAREST,[xe]:k.NEAREST_MIPMAP_LINEAR,[y]:k.LINEAR,[Vt]:k.LINEAR_MIPMAP_NEAREST,[z]:k.LINEAR_MIPMAP_LINEAR},ya={[kn]:k.NEVER,[Qt]:k.ALWAYS,[Ct]:k.LESS,[be]:k.LEQUAL,[Gn]:k.EQUAL,[ue]:k.GEQUAL,[He]:k.GREATER,[zn]:k.NOTEQUAL};function Ka(dr,rr){let{magFilter:Er,minFilter:zr}=rr;if(rr.type===f&&rr.format!==R&&rr.format!==M&&Te.has("OES_texture_float_linear")===!1){if(Er!==g||zr!==g&&zr!==Ee)h("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");Er=g,zr=zr!==g&&zr!==y&&rr.mipmaps.length>0?Ee:g}if(k.texParameteri(dr,k.TEXTURE_WRAP_S,ja[rr.wrapS]),k.texParameteri(dr,k.TEXTURE_WRAP_T,ja[rr.wrapT]),dr===k.TEXTURE_3D||dr===k.TEXTURE_2D_ARRAY)k.texParameteri(dr,k.TEXTURE_WRAP_R,ja[rr.wrapR]);if(k.texParameteri(dr,k.TEXTURE_MAG_FILTER,Ia[Er]),k.texParameteri(dr,k.TEXTURE_MIN_FILTER,Ia[zr]),rr.compareFunction)k.texParameteri(dr,k.TEXTURE_COMPARE_MODE,k.COMPARE_REF_TO_TEXTURE),k.texParameteri(dr,k.TEXTURE_COMPARE_FUNC,ya[rr.compareFunction]);if(Te.has("EXT_texture_filter_anisotropic")===!0){if(rr.magFilter===g)return;if(rr.minFilter!==xe&&rr.minFilter!==z)return;if(rr.type===f&&Te.has("OES_texture_float_linear")===!1)return;if(rr.anisotropy>1||We.get(rr).__currentAnisotropy){let Br=Te.get("EXT_texture_filter_anisotropic");k.texParameterf(dr,Br.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(rr.anisotropy,Rt.getMaxAnisotropy())),We.get(rr).__currentAnisotropy=rr.anisotropy}}}function Ba(dr,rr){let Er=!1;if(dr.__webglInit===void 0)dr.__webglInit=!0,rr.addEventListener("dispose",Rr),Tr(rr);let zr=rr.source,Br=er.get(zr);if(Br===void 0)Br={},er.set(zr,Br);let Kr=qr(rr);if(Kr!==dr.__cacheKey){if(Br[Kr]===void 0)Br[Kr]={texture:k.createTexture(),usedTimes:0},Bt.memory.textures++,Er=!0;Br[Kr].usedTimes++;let $r=Br[dr.__cacheKey];if($r!==void 0){if(Br[dr.__cacheKey].usedTimes--,$r.usedTimes===0)wr(rr)}dr.__cacheKey=Kr,dr.__webglTexture=Br[Kr].texture}return Er}function eo(dr,rr,Er){return Math.floor(Math.floor(dr/Er)/rr)}function io(dr,rr,Er,zr){let Kr=dr.updateRanges;if(Kr.length===0)se.texSubImage2D(k.TEXTURE_2D,0,0,0,rr.width,rr.height,Er,zr,rr.data);else{Kr.sort((ha,hr)=>ha.start-hr.start);let $r=0;for(let ha=1;ha<Kr.length;ha++){let hr=Kr[$r],Nr=Kr[ha],kr=hr.start+hr.count,Xr=eo(Nr.start,rr.width,4),ta=eo(hr.start,rr.width,4);if(Nr.start<=kr+1&&Xr===ta&&eo(Nr.start+Nr.count-1,rr.width,4)===Xr)hr.count=Math.max(hr.count,Nr.start+Nr.count-hr.start);else++$r,Kr[$r]=Nr}Kr.length=$r+1;let Dr=se.getParameter(k.UNPACK_ROW_LENGTH),Ir=se.getParameter(k.UNPACK_SKIP_PIXELS),jr=se.getParameter(k.UNPACK_SKIP_ROWS);se.pixelStorei(k.UNPACK_ROW_LENGTH,rr.width);for(let ha=0,hr=Kr.length;ha<hr;ha++){let Nr=Kr[ha],kr=Math.floor(Nr.start/4),Xr=Math.ceil(Nr.count/4),ta=kr%rr.width,aa=Math.floor(kr/rr.width),sa=Xr,Zr=1;se.pixelStorei(k.UNPACK_SKIP_PIXELS,ta),se.pixelStorei(k.UNPACK_SKIP_ROWS,aa),se.texSubImage2D(k.TEXTURE_2D,0,ta,aa,sa,1,Er,zr,rr.data)}dr.clearUpdateRanges(),se.pixelStorei(k.UNPACK_ROW_LENGTH,Dr),se.pixelStorei(k.UNPACK_SKIP_PIXELS,Ir),se.pixelStorei(k.UNPACK_SKIP_ROWS,jr)}}function So(dr,rr,Er){let zr=k.TEXTURE_2D;if(rr.isDataArrayTexture||rr.isCompressedArrayTexture)zr=k.TEXTURE_2D_ARRAY;if(rr.isData3DTexture)zr=k.TEXTURE_3D;let Br=Ba(dr,rr),Kr=rr.source;se.bindTexture(zr,dr.__webglTexture,k.TEXTURE0+Er);let $r=We.get(Kr);if(Kr.version!==$r.__version||Br===!0){if(se.activeTexture(k.TEXTURE0+Er),(typeof ImageBitmap<"u"&&rr.image instanceof ImageBitmap)===!1){let Zr=a.getPrimaries(a.workingColorSpace),Aa=rr.colorSpace===Z?null:a.getPrimaries(rr.colorSpace),pa=rr.colorSpace===Z||Zr===Aa?k.NONE:k.BROWSER_DEFAULT_WEBGL;se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,rr.flipY),se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rr.premultiplyAlpha),se.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,pa)}se.pixelStorei(k.UNPACK_ALIGNMENT,rr.unpackAlignment);let Ir=fr(rr.image,!1,Rt.maxTextureSize);Ir=Ta(rr,Ir);let jr=Oe.convert(rr.format,rr.colorSpace),ha=Oe.convert(rr.type),hr=_r(rr.internalFormat,jr,ha,rr.normalized,rr.colorSpace,rr.isVideoTexture);Ka(zr,rr);let Nr,kr=rr.mipmaps,Xr=rr.isVideoTexture!==!0,ta=$r.__version===void 0||Br===!0,aa=Kr.dataReady,sa=mr(rr,Ir);if(rr.isDepthTexture){if(hr=Vn(rr.format===M,rr.type),ta)if(Xr)se.texStorage2D(k.TEXTURE_2D,1,hr,Ir.width,Ir.height);else se.texImage2D(k.TEXTURE_2D,0,hr,Ir.width,Ir.height,0,jr,ha,null)}else if(rr.isDataTexture)if(kr.length>0){if(Xr&&ta)se.texStorage2D(k.TEXTURE_2D,sa,hr,kr[0].width,kr[0].height);for(let Zr=0,Aa=kr.length;Zr<Aa;Zr++)if(Nr=kr[Zr],Xr){if(aa)se.texSubImage2D(k.TEXTURE_2D,Zr,0,0,Nr.width,Nr.height,jr,ha,Nr.data)}else se.texImage2D(k.TEXTURE_2D,Zr,hr,Nr.width,Nr.height,0,jr,ha,Nr.data);rr.generateMipmaps=!1}else if(Xr){if(ta)se.texStorage2D(k.TEXTURE_2D,sa,hr,Ir.width,Ir.height);if(aa)io(rr,Ir,jr,ha)}else se.texImage2D(k.TEXTURE_2D,0,hr,Ir.width,Ir.height,0,jr,ha,Ir.data);else if(rr.isCompressedTexture)if(rr.isCompressedArrayTexture){if(Xr&&ta)se.texStorage3D(k.TEXTURE_2D_ARRAY,sa,hr,kr[0].width,kr[0].height,Ir.depth);for(let Zr=0,Aa=kr.length;Zr<Aa;Zr++)if(Nr=kr[Zr],rr.format!==E)if(jr!==null)if(Xr){if(aa)if(rr.layerUpdates.size>0){let pa=kt(Nr.width,Nr.height,rr.format,rr.type);for(let na of rr.layerUpdates){let wa=Nr.data.subarray(na*pa/Nr.data.BYTES_PER_ELEMENT,(na+1)*pa/Nr.data.BYTES_PER_ELEMENT);se.compressedTexSubImage3D(k.TEXTURE_2D_ARRAY,Zr,0,0,na,Nr.width,Nr.height,1,jr,wa)}}else se.compressedTexSubImage3D(k.TEXTURE_2D_ARRAY,Zr,0,0,0,Nr.width,Nr.height,Ir.depth,jr,Nr.data)}else se.compressedTexImage3D(k.TEXTURE_2D_ARRAY,Zr,hr,Nr.width,Nr.height,Ir.depth,0,Nr.data,0,0);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Xr){if(aa)se.texSubImage3D(k.TEXTURE_2D_ARRAY,Zr,0,0,0,Nr.width,Nr.height,Ir.depth,jr,ha,Nr.data)}else se.texImage3D(k.TEXTURE_2D_ARRAY,Zr,hr,Nr.width,Nr.height,Ir.depth,0,jr,ha,Nr.data);if(rr.layerUpdates.size>0)rr.clearLayerUpdates()}else{if(Xr&&ta)se.texStorage2D(k.TEXTURE_2D,sa,hr,kr[0].width,kr[0].height);for(let Zr=0,Aa=kr.length;Zr<Aa;Zr++)if(Nr=kr[Zr],rr.format!==E)if(jr!==null)if(Xr){if(aa)se.compressedTexSubImage2D(k.TEXTURE_2D,Zr,0,0,Nr.width,Nr.height,jr,Nr.data)}else se.compressedTexImage2D(k.TEXTURE_2D,Zr,hr,Nr.width,Nr.height,0,Nr.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Xr){if(aa)se.texSubImage2D(k.TEXTURE_2D,Zr,0,0,Nr.width,Nr.height,jr,ha,Nr.data)}else se.texImage2D(k.TEXTURE_2D,Zr,hr,Nr.width,Nr.height,0,jr,ha,Nr.data)}else if(rr.isDataArrayTexture)if(Xr){if(ta)se.texStorage3D(k.TEXTURE_2D_ARRAY,sa,hr,Ir.width,Ir.height,Ir.depth);if(aa)if(rr.layerUpdates.size>0){let Zr=kt(Ir.width,Ir.height,rr.format,rr.type);for(let Aa of rr.layerUpdates){let pa=Ir.data.subarray(Aa*Zr/Ir.data.BYTES_PER_ELEMENT,(Aa+1)*Zr/Ir.data.BYTES_PER_ELEMENT);se.texSubImage3D(k.TEXTURE_2D_ARRAY,0,0,0,Aa,Ir.width,Ir.height,1,jr,ha,pa)}rr.clearLayerUpdates()}else se.texSubImage3D(k.TEXTURE_2D_ARRAY,0,0,0,0,Ir.width,Ir.height,Ir.depth,jr,ha,Ir.data)}else se.texImage3D(k.TEXTURE_2D_ARRAY,0,hr,Ir.width,Ir.height,Ir.depth,0,jr,ha,Ir.data);else if(rr.isData3DTexture)if(Xr){if(ta)se.texStorage3D(k.TEXTURE_3D,sa,hr,Ir.width,Ir.height,Ir.depth);if(aa)se.texSubImage3D(k.TEXTURE_3D,0,0,0,0,Ir.width,Ir.height,Ir.depth,jr,ha,Ir.data)}else se.texImage3D(k.TEXTURE_3D,0,hr,Ir.width,Ir.height,Ir.depth,0,jr,ha,Ir.data);else if(rr.isFramebufferTexture){if(ta)if(Xr)se.texStorage2D(k.TEXTURE_2D,sa,hr,Ir.width,Ir.height);else{let Zr=Ir.width,Aa=Ir.height;for(let pa=0;pa<sa;pa++)se.texImage2D(k.TEXTURE_2D,pa,hr,Zr,Aa,0,jr,ha,null),Zr>>=1,Aa>>=1}}else if(rr.isHTMLTexture){if(typeof k.texElementSubImage2D==="function"){let Zr=k.canvas;if(Zr.getAttribute("content")!=="drawable")Zr.setAttribute("content","drawable");if(!Ir.hasAttribute("drawable"))Ir.setAttribute("drawable","");if(Ir.parentNode!==Zr){Zr.appendChild(Ir),ur.add(rr),Zr.onpaint=(wa)=>{let so=wa.changedElements;for(let ko of ur)if(so.includes(ko.image))ko.needsUpdate=!0},Zr.requestPaint();return}let Aa;try{Aa=Zr.getElementImageDefaultSize(Ir)}catch(wa){if(wa.name!=="InvalidStateError")throw wa;Zr.requestPaint();return}let pa=Math.ceil(Aa.width),na=Math.ceil(Aa.height);if(pa===0||na===0)return;if(ta||dr.__width!==pa||dr.__height!==na)se.texImage2D(k.TEXTURE_2D,0,k.RGBA8,pa,na,0,k.RGBA,k.UNSIGNED_BYTE,null),dr.__width=pa,dr.__height=na;k.texElementSubImage2D(k.TEXTURE_2D,0,0,0,Ir,{width:pa,height:na}),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MIN_FILTER,k.LINEAR),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_S,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE)}}else if(kr.length>0){if(Xr&&ta){let Zr=Mo(kr[0]);se.texStorage2D(k.TEXTURE_2D,sa,hr,Zr.width,Zr.height)}for(let Zr=0,Aa=kr.length;Zr<Aa;Zr++)if(Nr=kr[Zr],Xr){if(aa)se.texSubImage2D(k.TEXTURE_2D,Zr,0,0,jr,ha,Nr)}else se.texImage2D(k.TEXTURE_2D,Zr,hr,jr,ha,Nr);rr.generateMipmaps=!1}else if(Xr){if(ta){let Zr=Mo(Ir);se.texStorage2D(k.TEXTURE_2D,sa,hr,Zr.width,Zr.height)}if(aa)se.texSubImage2D(k.TEXTURE_2D,0,0,0,jr,ha,Ir)}else se.texImage2D(k.TEXTURE_2D,0,hr,jr,ha,Ir);if(gr(rr)&&rr.mipmapsAutoUpdate===!0)pr(zr);if($r.__version=Kr.version,rr.onUpdate)rr.onUpdate(rr)}dr.__version=rr.version}function qo(dr,rr,Er){if(rr.image.length!==6)return;let zr=Ba(dr,rr),Br=rr.source;se.bindTexture(k.TEXTURE_CUBE_MAP,dr.__webglTexture,k.TEXTURE0+Er);let Kr=We.get(Br);if(Br.version!==Kr.__version||zr===!0){se.activeTexture(k.TEXTURE0+Er);let $r=a.getPrimaries(a.workingColorSpace),Dr=rr.colorSpace===Z?null:a.getPrimaries(rr.colorSpace),Ir=rr.colorSpace===Z||$r===Dr?k.NONE:k.BROWSER_DEFAULT_WEBGL;se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,rr.flipY),se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rr.premultiplyAlpha),se.pixelStorei(k.UNPACK_ALIGNMENT,rr.unpackAlignment),se.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ir);let jr=rr.isCompressedTexture||rr.image[0].isCompressedTexture,ha=rr.image[0]&&rr.image[0].isDataTexture,hr=[];for(let na=0;na<6;na++){if(!jr&&!ha)hr[na]=fr(rr.image[na],!0,Rt.maxCubemapSize);else hr[na]=ha?rr.image[na].image:rr.image[na];hr[na]=Ta(rr,hr[na])}let Nr=hr[0],kr=Oe.convert(rr.format,rr.colorSpace),Xr=Oe.convert(rr.type),ta=_r(rr.internalFormat,kr,Xr,rr.normalized,rr.colorSpace),aa=rr.isVideoTexture!==!0,sa=Kr.__version===void 0||zr===!0,Zr=Br.dataReady,Aa=mr(rr,Nr);Ka(k.TEXTURE_CUBE_MAP,rr);let pa;if(rr.isDepthTexture){if(ta=Vn(rr.format===M,rr.type),sa)if(aa)se.texStorage2D(k.TEXTURE_CUBE_MAP,1,ta,Nr.width,Nr.height);else for(let na=0;na<6;na++)se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,ta,Nr.width,Nr.height,0,kr,Xr,null)}else if(jr){if(aa&&sa)se.texStorage2D(k.TEXTURE_CUBE_MAP,Aa,ta,Nr.width,Nr.height);for(let na=0;na<6;na++){pa=hr[na].mipmaps;for(let wa=0;wa<pa.length;wa++){let so=pa[wa];if(rr.format!==E)if(kr!==null)if(aa){if(Zr)se.compressedTexSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,wa,0,0,so.width,so.height,kr,so.data)}else se.compressedTexImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,wa,ta,so.width,so.height,0,so.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(aa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,wa,0,0,so.width,so.height,kr,Xr,so.data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,wa,ta,so.width,so.height,0,kr,Xr,so.data)}}}else{if(pa=rr.mipmaps,aa&&sa){if(pa.length>0)Aa++;let na=Mo(hr[0]);se.texStorage2D(k.TEXTURE_CUBE_MAP,Aa,ta,na.width,na.height)}for(let na=0;na<6;na++)if(ha){if(aa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,0,0,hr[na].width,hr[na].height,kr,Xr,hr[na].data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,ta,hr[na].width,hr[na].height,0,kr,Xr,hr[na].data);for(let wa=0;wa<pa.length;wa++){let ko=pa[wa].image[na].image;if(aa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,wa+1,0,0,ko.width,ko.height,kr,Xr,ko.data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,wa+1,ta,ko.width,ko.height,0,kr,Xr,ko.data)}}else{if(aa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,0,0,kr,Xr,hr[na])}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,0,ta,kr,Xr,hr[na]);for(let wa=0;wa<pa.length;wa++){let so=pa[wa];if(aa){if(Zr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,wa+1,0,0,kr,Xr,so.image[na])}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+na,wa+1,ta,kr,Xr,so.image[na])}}}if(gr(rr)&&rr.mipmapsAutoUpdate===!0)pr(k.TEXTURE_CUBE_MAP);if(Kr.__version=Br.version,rr.onUpdate)rr.onUpdate(rr)}dr.__version=rr.version}function to(dr,rr,Er,zr,Br,Kr){let $r=Oe.convert(Er.format,Er.colorSpace),Dr=Oe.convert(Er.type),Ir=_r(Er.internalFormat,$r,Dr,Er.normalized,Er.colorSpace),jr=We.get(rr),ha=We.get(Er);if(ha.__renderTarget=rr,!jr.__hasExternalTextures){let hr=Math.max(1,rr.width>>Kr),Nr=Math.max(1,rr.height>>Kr);if(Br===k.TEXTURE_3D||Br===k.TEXTURE_2D_ARRAY)se.texImage3D(Br,Kr,Ir,hr,Nr,rr.depth,0,$r,Dr,null);else se.texImage2D(Br,Kr,Ir,hr,Nr,0,$r,Dr,null)}if(se.bindFramebuffer(k.FRAMEBUFFER,dr),Xa(rr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,zr,Br,ha.__webglTexture,0,ea(rr));else if(Br===k.TEXTURE_2D||Br>=k.TEXTURE_CUBE_MAP_POSITIVE_X&&Br<=k.TEXTURE_CUBE_MAP_NEGATIVE_Z)k.framebufferTexture2D(k.FRAMEBUFFER,zr,Br,ha.__webglTexture,Kr);se.bindFramebuffer(k.FRAMEBUFFER,null)}function vo(dr,rr,Er){if(k.bindRenderbuffer(k.RENDERBUFFER,dr),rr.depthBuffer){let zr=rr.depthTexture,Br=zr&&zr.isDepthTexture?zr.type:null,Kr=Vn(rr.stencilBuffer,Br),$r=rr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;if(Xa(rr))en.renderbufferStorageMultisampleEXT(k.RENDERBUFFER,ea(rr),Kr,rr.width,rr.height);else if(Er)k.renderbufferStorageMultisample(k.RENDERBUFFER,ea(rr),Kr,rr.width,rr.height);else k.renderbufferStorage(k.RENDERBUFFER,Kr,rr.width,rr.height);k.framebufferRenderbuffer(k.FRAMEBUFFER,$r,k.RENDERBUFFER,dr)}else{let zr=rr.textures;for(let Br=0;Br<zr.length;Br++){let Kr=zr[Br],$r=Oe.convert(Kr.format,Kr.colorSpace),Dr=Oe.convert(Kr.type),Ir=_r(Kr.internalFormat,$r,Dr,Kr.normalized,Kr.colorSpace);if(Xa(rr))en.renderbufferStorageMultisampleEXT(k.RENDERBUFFER,ea(rr),Ir,rr.width,rr.height);else if(Er)k.renderbufferStorageMultisample(k.RENDERBUFFER,ea(rr),Ir,rr.width,rr.height);else k.renderbufferStorage(k.RENDERBUFFER,Ir,rr.width,rr.height)}}k.bindRenderbuffer(k.RENDERBUFFER,null)}function Uo(dr,rr,Er){let zr=rr.isWebGLCubeRenderTarget===!0;if(se.bindFramebuffer(k.FRAMEBUFFER,dr),!(rr.depthTexture&&rr.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Br=We.get(rr.depthTexture);Br.__renderTarget=rr;let Kr=zr?rr.depthTexture.image[0]:rr.depthTexture.image;if(!Br.__webglTexture||Kr.width!==rr.width||Kr.height!==rr.height)Kr.width=rr.width,Kr.height=rr.height,rr.depthTexture.needsUpdate=!0;if(zr)ma(rr.depthTexture,0);else ua(rr.depthTexture,0);let $r=Br.__webglTexture,Dr=ea(rr),Ir=zr?k.TEXTURE_CUBE_MAP_POSITIVE_X+Er:k.TEXTURE_2D,jr=rr.depthTexture.format===M?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;if(rr.depthTexture.format===R)if(Xa(rr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,jr,Ir,$r,0,Dr);else k.framebufferTexture2D(k.FRAMEBUFFER,jr,Ir,$r,0);else if(rr.depthTexture.format===M)if(Xa(rr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,jr,Ir,$r,0,Dr);else k.framebufferTexture2D(k.FRAMEBUFFER,jr,Ir,$r,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wo(dr){let rr=We.get(dr),Er=dr.isWebGLCubeRenderTarget===!0;if(rr.__boundDepthTexture!==dr.depthTexture){let zr=dr.depthTexture;if(rr.__depthDisposeCallback)rr.__depthDisposeCallback();if(zr){let Br=()=>{delete rr.__boundDepthTexture,delete rr.__depthDisposeCallback,zr.removeEventListener("dispose",Br)};zr.addEventListener("dispose",Br),rr.__depthDisposeCallback=Br}rr.__boundDepthTexture=zr}if(dr.depthTexture&&!rr.__autoAllocateDepthBuffer)if(Er)for(let zr=0;zr<6;zr++)Uo(rr.__webglFramebuffer[zr],dr,zr);else if(dr.texture.mipmaps.length>0)Uo(rr.__webglFramebuffer[0],dr,0);else Uo(rr.__webglFramebuffer,dr,0);else if(Er){rr.__webglDepthbuffer=[];for(let zr=0;zr<6;zr++)if(se.bindFramebuffer(k.FRAMEBUFFER,rr.__webglFramebuffer[zr]),rr.__webglDepthbuffer[zr]===void 0)rr.__webglDepthbuffer[zr]=k.createRenderbuffer(),vo(rr.__webglDepthbuffer[zr],dr,!1);else{let Br=dr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,Kr=rr.__webglDepthbuffer[zr];k.bindRenderbuffer(k.RENDERBUFFER,Kr),k.framebufferRenderbuffer(k.FRAMEBUFFER,Br,k.RENDERBUFFER,Kr)}}else{if(dr.texture.mipmaps.length>0)se.bindFramebuffer(k.FRAMEBUFFER,rr.__webglFramebuffer[0]);else se.bindFramebuffer(k.FRAMEBUFFER,rr.__webglFramebuffer);if(rr.__webglDepthbuffer===void 0)rr.__webglDepthbuffer=k.createRenderbuffer(),vo(rr.__webglDepthbuffer,dr,!1);else{let Br=dr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,Kr=rr.__webglDepthbuffer;k.bindRenderbuffer(k.RENDERBUFFER,Kr),k.framebufferRenderbuffer(k.FRAMEBUFFER,Br,k.RENDERBUFFER,Kr)}}se.bindFramebuffer(k.FRAMEBUFFER,null)}function Ko(dr,rr,Er){let zr=We.get(dr);if(rr!==void 0)to(zr.__webglFramebuffer,dr,dr.texture,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,0);if(Er!==void 0)wo(dr)}function vr(dr){let rr=dr.texture,Er=We.get(dr),zr=We.get(rr);dr.addEventListener("dispose",Lr),Tr(dr);let Br=dr.textures,Kr=dr.isWebGLCubeRenderTarget===!0,$r=Br.length>1;if(!$r){if(zr.__webglTexture===void 0)zr.__webglTexture=k.createTexture();zr.__version=rr.version,Bt.memory.textures++}if(Kr){Er.__webglFramebuffer=[];for(let Dr=0;Dr<6;Dr++)if(rr.mipmaps.length>0){Er.__webglFramebuffer[Dr]=[];for(let Ir=0;Ir<rr.mipmaps.length;Ir++)Er.__webglFramebuffer[Dr][Ir]=k.createFramebuffer()}else Er.__webglFramebuffer[Dr]=k.createFramebuffer()}else{if(rr.mipmaps.length>0){Er.__webglFramebuffer=[];for(let Dr=0;Dr<rr.mipmaps.length;Dr++)Er.__webglFramebuffer[Dr]=k.createFramebuffer()}else Er.__webglFramebuffer=k.createFramebuffer();if($r)for(let Dr=0,Ir=Br.length;Dr<Ir;Dr++){let jr=We.get(Br[Dr]);if(jr.__webglTexture===void 0)jr.__webglTexture=k.createTexture(),Bt.memory.textures++}if(dr.samples>0&&Xa(dr)===!1){Er.__webglMultisampledFramebuffer=k.createFramebuffer(),Er.__webglColorRenderbuffer=[],se.bindFramebuffer(k.FRAMEBUFFER,Er.__webglMultisampledFramebuffer);for(let Dr=0;Dr<Br.length;Dr++){let Ir=Br[Dr];Er.__webglColorRenderbuffer[Dr]=k.createRenderbuffer(),k.bindRenderbuffer(k.RENDERBUFFER,Er.__webglColorRenderbuffer[Dr]);let jr=Oe.convert(Ir.format,Ir.colorSpace),ha=Oe.convert(Ir.type),hr=_r(Ir.internalFormat,jr,ha,Ir.normalized,Ir.colorSpace,dr.isXRRenderTarget===!0),Nr=ea(dr);k.renderbufferStorageMultisample(k.RENDERBUFFER,Nr,hr,dr.width,dr.height),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Dr,k.RENDERBUFFER,Er.__webglColorRenderbuffer[Dr])}if(k.bindRenderbuffer(k.RENDERBUFFER,null),dr.depthBuffer)Er.__webglDepthRenderbuffer=k.createRenderbuffer(),vo(Er.__webglDepthRenderbuffer,dr,!0);se.bindFramebuffer(k.FRAMEBUFFER,null)}}if(Kr){se.bindTexture(k.TEXTURE_CUBE_MAP,zr.__webglTexture),Ka(k.TEXTURE_CUBE_MAP,rr);for(let Dr=0;Dr<6;Dr++)if(rr.mipmaps.length>0)for(let Ir=0;Ir<rr.mipmaps.length;Ir++)to(Er.__webglFramebuffer[Dr][Ir],dr,rr,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Dr,Ir);else to(Er.__webglFramebuffer[Dr],dr,rr,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Dr,0);if(gr(rr))pr(k.TEXTURE_CUBE_MAP);else if(rr.mipmaps.length>0)k.texParameteri(k.TEXTURE_CUBE_MAP,k.TEXTURE_MAX_LEVEL,rr.mipmaps.length-1);se.unbindTexture()}else if($r){for(let Dr=0,Ir=Br.length;Dr<Ir;Dr++){let jr=Br[Dr],ha=We.get(jr),hr=k.TEXTURE_2D;if(dr.isWebGL3DRenderTarget||dr.isWebGLArrayRenderTarget)hr=dr.isWebGL3DRenderTarget?k.TEXTURE_3D:k.TEXTURE_2D_ARRAY;if(se.bindTexture(hr,ha.__webglTexture),Ka(hr,jr),to(Er.__webglFramebuffer,dr,jr,k.COLOR_ATTACHMENT0+Dr,hr,0),gr(jr))pr(hr)}se.unbindTexture()}else{let Dr=k.TEXTURE_2D;if(dr.isWebGL3DRenderTarget||dr.isWebGLArrayRenderTarget)Dr=dr.isWebGL3DRenderTarget?k.TEXTURE_3D:k.TEXTURE_2D_ARRAY;if(se.bindTexture(Dr,zr.__webglTexture),Ka(Dr,rr),rr.mipmaps.length>0)for(let Ir=0;Ir<rr.mipmaps.length;Ir++)to(Er.__webglFramebuffer[Ir],dr,rr,k.COLOR_ATTACHMENT0,Dr,Ir);else to(Er.__webglFramebuffer,dr,rr,k.COLOR_ATTACHMENT0,Dr,0);if(gr(rr))pr(Dr);else if(rr.mipmaps.length>0)k.texParameteri(Dr,k.TEXTURE_MAX_LEVEL,rr.mipmaps.length-1);se.unbindTexture()}if(dr.depthBuffer)wo(dr)}function Yo(dr){let rr=dr.textures;for(let Er=0,zr=rr.length;Er<zr;Er++){let Br=rr[Er];if(gr(Br)&&Br.mipmapsAutoUpdate===!0){let Kr=xr(dr),$r=We.get(Br).__webglTexture;se.bindTexture(Kr,$r),pr(Kr),se.unbindTexture()}}}let Va=[];function ho(dr){if(dr.samples>0){if(Xa(dr)===!1){let{textures:rr,width:Er,height:zr}=dr,Br=k.COLOR_BUFFER_BIT,Kr=dr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,$r=We.get(dr),Dr=rr.length>1;if(Dr)for(let jr=0;jr<rr.length;jr++)se.bindFramebuffer(k.FRAMEBUFFER,$r.__webglMultisampledFramebuffer),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+jr,k.RENDERBUFFER,null),se.bindFramebuffer(k.FRAMEBUFFER,$r.__webglFramebuffer),k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0+jr,k.TEXTURE_2D,null,0);if(se.bindFramebuffer(k.READ_FRAMEBUFFER,$r.__webglMultisampledFramebuffer),dr.texture.mipmaps.length>0)se.bindFramebuffer(k.DRAW_FRAMEBUFFER,$r.__webglFramebuffer[0]);else se.bindFramebuffer(k.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let jr=0;jr<rr.length;jr++){if(dr.resolveDepthBuffer){if(dr.depthBuffer)Br|=k.DEPTH_BUFFER_BIT;if(dr.stencilBuffer&&dr.resolveStencilBuffer)Br|=k.STENCIL_BUFFER_BIT}if(Dr){k.framebufferRenderbuffer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.RENDERBUFFER,$r.__webglColorRenderbuffer[jr]);let ha=We.get(rr[jr]).__webglTexture;k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ha,0)}if(k.blitFramebuffer(0,0,Er,zr,0,0,Er,zr,Br,k.NEAREST),Kn===!0){if(Va.length=0,Va.push(k.COLOR_ATTACHMENT0+jr),dr.depthBuffer&&dr.storeMultisampledDepthBuffer===!1)Va.push(Kr);k.invalidateFramebuffer(k.READ_FRAMEBUFFER,Va)}}if(se.bindFramebuffer(k.READ_FRAMEBUFFER,null),se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null),Dr)for(let jr=0;jr<rr.length;jr++){se.bindFramebuffer(k.FRAMEBUFFER,$r.__webglMultisampledFramebuffer),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+jr,k.RENDERBUFFER,$r.__webglColorRenderbuffer[jr]);let ha=We.get(rr[jr]).__webglTexture;se.bindFramebuffer(k.FRAMEBUFFER,$r.__webglFramebuffer),k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0+jr,k.TEXTURE_2D,ha,0)}se.bindFramebuffer(k.DRAW_FRAMEBUFFER,$r.__webglMultisampledFramebuffer)}else if(dr.depthBuffer&&dr.storeMultisampledDepthBuffer===!1&&Kn){let rr=dr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;k.invalidateFramebuffer(k.DRAW_FRAMEBUFFER,[rr])}}}function ea(dr){return Math.min(Rt.maxSamples,dr.samples)}function Xa(dr){let rr=We.get(dr);return dr.samples>0&&Te.has("WEBGL_multisampled_render_to_texture")===!0&&rr.__useRenderToTexture!==!1}function va(dr){let rr=Bt.render.frame;if(ir.get(dr)!==rr)ir.set(dr,rr),dr.update()}function Ta(dr,rr){let{colorSpace:Er,format:zr,type:Br}=dr;if(dr.isCompressedTexture===!0||dr.isVideoTexture===!0)return rr;if(Er!==jt&&Er!==Z)if(a.getTransfer(Er)===i){if(zr!==E||Br!==S)s("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t("WebGLTextures: Unsupported texture color space:",Er);return rr}function Mo(dr){if(typeof HTMLImageElement<"u"&&dr instanceof HTMLImageElement)nr.width=dr.naturalWidth||dr.width,nr.height=dr.naturalHeight||dr.height;else if(typeof VideoFrame<"u"&&dr instanceof VideoFrame)nr.width=dr.displayWidth,nr.height=dr.displayHeight;else nr.width=dr.width,nr.height=dr.height;return nr}this.allocateTextureUnit=Gr,this.resetTextureUnits=Wr,this.getTextureUnits=_a,this.setTextureUnits=ca,this.setTexture2D=ua,this.setTexture2DArray=Sa,this.setTexture3D=Ma,this.setTextureCube=ma,this.rebindTextures=Ko,this.setupRenderTarget=vr,this.updateRenderTargetMipmap=Yo,this.updateMultisampleRenderTarget=ho,this.setupDepthRenderbuffer=wo,this.setupFrameBufferTexture=to,this.useMultisampledRTT=Xa,this.dispose=Or}function Wx(k,Te){function se(We,Rt=Z){let Oe,Bt=a.getTransfer(Rt);if(We===S)return k.UNSIGNED_BYTE;if(We===Ht)return k.UNSIGNED_SHORT_4_4_4_4;if(We===Wt)return k.UNSIGNED_SHORT_5_5_5_1;if(We===qt)return k.UNSIGNED_INT_5_9_9_9_REV;if(We===$t)return k.UNSIGNED_INT_10F_11F_11F_REV;if(We===Ce)return k.BYTE;if(We===le)return k.SHORT;if(We===K)return k.UNSIGNED_SHORT;if(We===C)return k.INT;if(We===x)return k.UNSIGNED_INT;if(We===f)return k.FLOAT;if(We===v)return k.HALF_FLOAT;if(We===Je)return k.ALPHA;if(We===Re)return k.RGB;if(We===E)return k.RGBA;if(We===R)return k.DEPTH_COMPONENT;if(We===M)return k.DEPTH_STENCIL;if(We===Ne)return k.RED;if(We===_e)return k.RED_INTEGER;if(We===P)return k.RG;if(We===ye)return k.RG_INTEGER;if(We===Qe)return k.RGBA_INTEGER;if(We===Pe||We===Le||We===De||We===Fe)if(Bt===i)if(Oe=Te.get("WEBGL_compressed_texture_s3tc_srgb"),Oe!==null){if(We===Pe)return Oe.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(We===Le)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(We===De)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(We===Fe)return Oe.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Oe=Te.get("WEBGL_compressed_texture_s3tc"),Oe!==null){if(We===Pe)return Oe.COMPRESSED_RGB_S3TC_DXT1_EXT;if(We===Le)return Oe.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(We===De)return Oe.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(We===Fe)return Oe.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(We===Xt||We===Yt||We===Kt||We===Zt)if(Oe=Te.get("WEBGL_compressed_texture_pvrtc"),Oe!==null){if(We===Xt)return Oe.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(We===Yt)return Oe.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(We===Kt)return Oe.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(We===Zt)return Oe.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(We===et||We===tt||We===nt||We===st||We===rt||We===ve||We===it)if(Oe=Te.get("WEBGL_compressed_texture_etc"),Oe!==null){if(We===et||We===tt)return Bt===i?Oe.COMPRESSED_SRGB8_ETC2:Oe.COMPRESSED_RGB8_ETC2;if(We===nt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Oe.COMPRESSED_RGBA8_ETC2_EAC;if(We===st)return Oe.COMPRESSED_R11_EAC;if(We===rt)return Oe.COMPRESSED_SIGNED_R11_EAC;if(We===ve)return Oe.COMPRESSED_RG11_EAC;if(We===it)return Oe.COMPRESSED_SIGNED_RG11_EAC}else return null;if(We===at||We===ot||We===lt||We===ut||We===ct||We===dt||We===ht||We===ft||We===pt||We===mt||We===gt||We===xt||We===_t||We===yt)if(Oe=Te.get("WEBGL_compressed_texture_astc"),Oe!==null){if(We===at)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Oe.COMPRESSED_RGBA_ASTC_4x4_KHR;if(We===ot)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Oe.COMPRESSED_RGBA_ASTC_5x4_KHR;if(We===lt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Oe.COMPRESSED_RGBA_ASTC_5x5_KHR;if(We===ut)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Oe.COMPRESSED_RGBA_ASTC_6x5_KHR;if(We===ct)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Oe.COMPRESSED_RGBA_ASTC_6x6_KHR;if(We===dt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Oe.COMPRESSED_RGBA_ASTC_8x5_KHR;if(We===ht)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Oe.COMPRESSED_RGBA_ASTC_8x6_KHR;if(We===ft)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Oe.COMPRESSED_RGBA_ASTC_8x8_KHR;if(We===pt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Oe.COMPRESSED_RGBA_ASTC_10x5_KHR;if(We===mt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Oe.COMPRESSED_RGBA_ASTC_10x6_KHR;if(We===gt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Oe.COMPRESSED_RGBA_ASTC_10x8_KHR;if(We===xt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Oe.COMPRESSED_RGBA_ASTC_10x10_KHR;if(We===_t)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Oe.COMPRESSED_RGBA_ASTC_12x10_KHR;if(We===yt)return Bt===i?Oe.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Oe.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(We===vt||We===St||We===bt)if(Oe=Te.get("EXT_texture_compression_bptc"),Oe!==null){if(We===vt)return Bt===i?Oe.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Oe.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(We===St)return Oe.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(We===bt)return Oe.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(We===Tt||We===Mt||We===Se||We===wt)if(Oe=Te.get("EXT_texture_compression_rgtc"),Oe!==null){if(We===Tt)return Oe.COMPRESSED_RED_RGTC1_EXT;if(We===Mt)return Oe.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(We===Se)return Oe.COMPRESSED_RED_GREEN_RGTC2_EXT;if(We===wt)return Oe.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(We===F)return k.UNSIGNED_INT_24_8;return k[We]!==void 0?k[We]:null}return{convert:se}}var Xx=`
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

}`;class Iu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(k,Te){if(this.texture===null){let se=new _s(k.texture);if(k.depthNear!==Te.depthNear||k.depthFar!==Te.depthFar)this.depthNear=k.depthNear,this.depthFar=k.depthFar;this.texture=se}}getMesh(k){if(this.texture!==null){if(this.mesh===null){let Te=k.cameras[0].viewport,se=new $e({vertexShader:Xx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Te.z},depthHeight:{value:Te.w}}});this.mesh=new d(new he(20,20),se)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fu extends W{constructor(k,Te){super();let se=this,We=null,Rt=1,Oe=null,Bt="local-floor",en=1,Kn=null,nr=null,ir=null,ur=null,Qn=null,er=null,sr=typeof XRWebGLBinding<"u",cr=new Iu,tr={},$n=Te.getContextAttributes(),fr=null,gr=null,pr=[],xr=[],_r=new n,Vn=null,mr=null,Tr=new D;Tr.viewport=new u;let Ur=new D;Ur.viewport=new u;let Rr=[Tr,Ur],Lr=new Zn,Cr=null,yr=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Gr){let qr=pr[Gr];if(qr===void 0)qr=new Pt,pr[Gr]=qr;return qr.getTargetRaySpace()},this.getControllerGrip=function(Gr){let qr=pr[Gr];if(qr===void 0)qr=new Pt,pr[Gr]=qr;return qr.getGripSpace()},this.getHand=function(Gr){let qr=pr[Gr];if(qr===void 0)qr=new Pt,pr[Gr]=qr;return qr.getHandSpace()};function Or(Gr){let qr=xr.indexOf(Gr.inputSource);if(qr===-1)return;let ua=pr[qr];if(ua!==void 0)ua.update(Gr.inputSource,Gr.frame,Kn||Oe),ua.dispatchEvent({type:Gr.type,data:Gr.inputSource})}function Vr(){We.removeEventListener("select",Or),We.removeEventListener("selectstart",Or),We.removeEventListener("selectend",Or),We.removeEventListener("squeeze",Or),We.removeEventListener("squeezestart",Or),We.removeEventListener("squeezeend",Or),We.removeEventListener("end",Vr),We.removeEventListener("inputsourceschange",wr);for(let Gr=0;Gr<pr.length;Gr++){let qr=xr[Gr];if(qr===null)continue;xr[Gr]=null,pr[Gr].disconnect(qr)}Cr=null,yr=null,cr.reset();for(let Gr in tr)delete tr[Gr];if(k.setRenderTarget(fr),Qn=null,ur=null,ir=null,We=null,gr=null,ca.stop(),se.isPresenting=!1,k.setPixelRatio(Vn),k.setSize(_r.width,_r.height,!1),mr!==null){let Gr=mr.camera;Gr.fov=mr.fov,Gr.zoom=mr.zoom,Gr.updateProjectionMatrix(),mr=null}se.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Gr){if(Rt=Gr,se.isPresenting===!0)s("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Gr){if(Bt=Gr,se.isPresenting===!0)s("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Kn||Oe},this.setReferenceSpace=function(Gr){Kn=Gr},this.getBaseLayer=function(){return ur!==null?ur:Qn},this.getBinding=function(){if(ir===null&&sr)ir=new XRWebGLBinding(We,Te);return ir},this.getFrame=function(){return er},this.getSession=function(){return We},this.setSession=async function(Gr){if(We=Gr,We!==null){if(fr=k.getRenderTarget(),We.addEventListener("select",Or),We.addEventListener("selectstart",Or),We.addEventListener("selectend",Or),We.addEventListener("squeeze",Or),We.addEventListener("squeezestart",Or),We.addEventListener("squeezeend",Or),We.addEventListener("end",Vr),We.addEventListener("inputsourceschange",wr),$n.xrCompatible!==!0)await Te.makeXRCompatible();if(Vn=k.getPixelRatio(),k.getSize(_r),!(sr&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ua={antialias:$n.antialias,alpha:!0,depth:$n.depth,stencil:$n.stencil,framebufferScaleFactor:Rt};Qn=new XRWebGLLayer(We,Te,ua),We.updateRenderState({baseLayer:Qn}),k.setPixelRatio(1),k.setSize(Qn.framebufferWidth,Qn.framebufferHeight,!1),gr=new ce(Qn.framebufferWidth,Qn.framebufferHeight,{format:E,type:S,colorSpace:k.outputColorSpace,stencilBuffer:$n.stencil,resolveDepthBuffer:Qn.ignoreDepthValues===!1,resolveStencilBuffer:Qn.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Qn.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Qn.ignoreDepthValues===!1})}else{let ua=null,Sa=null,Ma=null;if($n.depth)Ma=$n.stencil?Te.DEPTH24_STENCIL8:Te.DEPTH_COMPONENT24,ua=$n.stencil?M:R,Sa=$n.stencil?F:x;let ma={colorFormat:Te.RGBA8,depthFormat:Ma,scaleFactor:Rt};ir=this.getBinding(),ur=ir.createProjectionLayer(ma),We.updateRenderState({layers:[ur]}),k.setPixelRatio(1),k.setSize(ur.textureWidth,ur.textureHeight,!1),gr=new ce(ur.textureWidth,ur.textureHeight,{format:E,type:S,depthTexture:new L(ur.textureWidth,ur.textureHeight,Sa,void 0,void 0,void 0,void 0,void 0,void 0,ua),stencilBuffer:$n.stencil,colorSpace:k.outputColorSpace,samples:$n.antialias?4:0,resolveDepthBuffer:ur.ignoreDepthValues===!1,resolveStencilBuffer:ur.ignoreDepthValues===!1,storeMultisampledDepthBuffer:ur.ignoreDepthValues===!1,storeMultisampledStencilBuffer:ur.ignoreDepthValues===!1})}gr.isXRRenderTarget=!0,this.setFoveation(en),Kn=null,Oe=await We.requestReferenceSpace(Bt),ca.setContext(We),ca.start(),se.isPresenting=!0,se.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(We!==null)return We.environmentBlendMode},this.getDepthTexture=function(){return cr.getDepthTexture()};function wr(Gr){for(let qr=0;qr<Gr.removed.length;qr++){let ua=Gr.removed[qr],Sa=xr.indexOf(ua);if(Sa>=0)xr[Sa]=null,pr[Sa].disconnect(ua)}for(let qr=0;qr<Gr.added.length;qr++){let ua=Gr.added[qr],Sa=xr.indexOf(ua);if(Sa===-1){for(let ma=0;ma<pr.length;ma++)if(ma>=xr.length){xr.push(ua),Sa=ma;break}else if(xr[ma]===null){xr[ma]=ua,Sa=ma;break}if(Sa===-1)break}let Ma=pr[Sa];if(Ma)Ma.connect(ua)}}function Yr(Gr,qr){if(qr===null)Gr.matrixWorld.copy(Gr.matrix);else Gr.matrixWorld.multiplyMatrices(qr.matrixWorld,Gr.matrix);Gr.matrixWorldInverse.copy(Gr.matrixWorld).invert()}this.updateCamera=function(Gr){if(We===null)return;let{near:qr,far:ua}=Gr;if(cr.texture!==null){if(cr.depthNear>0)qr=cr.depthNear;if(cr.depthFar>0)ua=cr.depthFar}if(Lr.near=Ur.near=Tr.near=qr,Lr.far=Ur.far=Tr.far=ua,Cr!==Lr.near||yr!==Lr.far)We.updateRenderState({depthNear:Lr.near,depthFar:Lr.far}),Cr=Lr.near,yr=Lr.far;Lr.layers.mask=Gr.layers.mask|6,Tr.layers.mask=Lr.layers.mask&-5,Ur.layers.mask=Lr.layers.mask&-3;let Sa=Gr.parent,Ma=Lr.cameras;Yr(Lr,Sa);for(let ma=0;ma<Ma.length;ma++)Yr(Ma[ma],Sa);if(Lr.projectionMatrix.copy(Tr.projectionMatrix),Lr.projectionMatrixInverse.copy(Tr.projectionMatrixInverse),mr===null&&Gr.isPerspectiveCamera)mr={camera:Gr,fov:Gr.fov,zoom:Gr.zoom};Hr(Gr,Lr,Sa)};function Hr(Gr,qr,ua){if(ua===null)Gr.matrix.copy(qr.matrixWorld);else Gr.matrix.copy(ua.matrixWorld),Gr.matrix.invert(),Gr.matrix.multiply(qr.matrixWorld);if(Gr.matrix.decompose(Gr.position,Gr.quaternion,Gr.scale),Gr.updateMatrixWorld(!0),Gr.projectionMatrix.copy(qr.projectionMatrix),Gr.projectionMatrixInverse.copy(qr.projectionMatrixInverse),Gr.isPerspectiveCamera)Gr.fov=Ie*2*Math.atan(1/Gr.projectionMatrix.elements[5]),Gr.zoom=1}this.getCamera=function(){return Lr},this.getFoveation=function(){if(ur===null&&Qn===null)return;return en},this.setFoveation=function(Gr){if(en=Gr,ur!==null)ur.fixedFoveation=Gr;if(Qn!==null&&Qn.fixedFoveation!==void 0)Qn.fixedFoveation=Gr},this.hasDepthSensing=function(){return cr.texture!==null},this.getDepthSensingMesh=function(){return cr.getMesh(Lr)},this.getCameraTexture=function(Gr){return tr[Gr]};let Wr=null;function _a(Gr,qr){if(nr=qr.getViewerPose(Kn||Oe),er=qr,nr!==null){let ua=nr.views;if(Qn!==null)k.setRenderTargetFramebuffer(gr,Qn.framebuffer),k.setRenderTarget(gr);let Sa=!1;if(ua.length!==Lr.cameras.length)Lr.cameras.length=0,Sa=!0;for(let Ia=0;Ia<ua.length;Ia++){let ya=ua[Ia],Ka=null;if(Qn!==null)Ka=Qn.getViewport(ya);else{let eo=ir.getViewSubImage(ur,ya);if(Ka=eo.viewport,Ia===0)k.setRenderTargetTextures(gr,eo.colorTexture,eo.depthStencilTexture),k.setRenderTarget(gr)}let Ba=Rr[Ia];if(Ba===void 0)Ba=new D,Ba.layers.enable(Ia),Ba.viewport=new u,Rr[Ia]=Ba;if(Ba.matrix.fromArray(ya.transform.matrix),Ba.matrix.decompose(Ba.position,Ba.quaternion,Ba.scale),Ba.projectionMatrix.fromArray(ya.projectionMatrix),Ba.projectionMatrixInverse.copy(Ba.projectionMatrix).invert(),Ba.viewport.set(Ka.x,Ka.y,Ka.width,Ka.height),Ia===0)Lr.matrix.copy(Ba.matrix),Lr.matrix.decompose(Lr.position,Lr.quaternion,Lr.scale);if(Sa===!0)Lr.cameras.push(Ba)}let Ma=We.enabledFeatures;if(Ma&&Ma.includes("depth-sensing")&&We.depthUsage=="gpu-optimized"&&sr){ir=se.getBinding();let Ia=ir.getDepthInformation(ua[0]);if(Ia&&Ia.isValid&&Ia.texture)cr.init(Ia,We.renderState)}if(Ma&&Ma.includes("camera-access")&&sr){k.state.unbindTexture(),ir=se.getBinding();for(let Ia=0;Ia<ua.length;Ia++){let ya=ua[Ia].camera;if(ya){let Ka=tr[ya];if(!Ka)Ka=new _s,tr[ya]=Ka;let Ba=ir.getCameraImage(ya);Ka.sourceTexture=Ba}}}}for(let ua=0;ua<pr.length;ua++){let Sa=xr[ua],Ma=pr[ua];if(Sa!==null&&Ma!==void 0)Ma.update(Sa,qr,Kn||Oe)}if(Wr)Wr(Gr,qr);if(qr.detectedPlanes)se.dispatchEvent({type:"planesdetected",data:qr});er=null}let ca=new Su;ca.setAnimationLoop(_a),this.setAnimationLoop=function(Gr){Wr=Gr},this.dispose=function(){}}}var Kx=new o,Ou=new l;Ou.set(-1,0,0,0,1,0,0,0,1);function Yx(k,Te){function se(tr,$n){if(tr.matrixAutoUpdate===!0)tr.updateMatrix();$n.value.copy(tr.matrix)}function We(tr,$n){if($n.color.getRGB(tr.fogColor.value,Ps(k)),$n.isFog)tr.fogNear.value=$n.near,tr.fogFar.value=$n.far;else if($n.isFogExp2)tr.fogDensity.value=$n.density}function Rt(tr,$n,fr,gr,pr){if($n.isNodeMaterial)$n.uniformsNeedUpdate=!1;else if($n.isMeshBasicMaterial)Oe(tr,$n);else if($n.isMeshLambertMaterial){if(Oe(tr,$n),$n.envMap)tr.envMapIntensity.value=$n.envMapIntensity}else if($n.isMeshToonMaterial)Oe(tr,$n),ur(tr,$n);else if($n.isMeshPhongMaterial){if(Oe(tr,$n),ir(tr,$n),$n.envMap)tr.envMapIntensity.value=$n.envMapIntensity}else if($n.isMeshStandardMaterial){if(Oe(tr,$n),Qn(tr,$n),$n.isMeshPhysicalMaterial)er(tr,$n,pr)}else if($n.isMeshMatcapMaterial)Oe(tr,$n),sr(tr,$n);else if($n.isMeshDepthMaterial)Oe(tr,$n);else if($n.isMeshDistanceMaterial)Oe(tr,$n),cr(tr,$n);else if($n.isMeshNormalMaterial)Oe(tr,$n);else if($n.isLineBasicMaterial){if(Bt(tr,$n),$n.isLineDashedMaterial)en(tr,$n)}else if($n.isPointsMaterial)Kn(tr,$n,fr,gr);else if($n.isSpriteMaterial)nr(tr,$n);else if($n.isShadowMaterial)tr.color.value.copy($n.color),tr.opacity.value=$n.opacity;else if($n.isShaderMaterial)$n.uniformsNeedUpdate=!1}function Oe(tr,$n){if(tr.opacity.value=$n.opacity,$n.color)tr.diffuse.value.copy($n.color);if($n.emissive)tr.emissive.value.copy($n.emissive).multiplyScalar($n.emissiveIntensity);if($n.map)tr.map.value=$n.map,se($n.map,tr.mapTransform);if($n.alphaMap)tr.alphaMap.value=$n.alphaMap,se($n.alphaMap,tr.alphaMapTransform);if($n.bumpMap){if(tr.bumpMap.value=$n.bumpMap,se($n.bumpMap,tr.bumpMapTransform),tr.bumpScale.value=$n.bumpScale,$n.side===m)tr.bumpScale.value*=-1}if($n.normalMap){if(tr.normalMap.value=$n.normalMap,se($n.normalMap,tr.normalMapTransform),tr.normalScale.value.copy($n.normalScale),$n.side===m)tr.normalScale.value.negate()}if($n.displacementMap)tr.displacementMap.value=$n.displacementMap,se($n.displacementMap,tr.displacementMapTransform),tr.displacementScale.value=$n.displacementScale,tr.displacementBias.value=$n.displacementBias;if($n.emissiveMap)tr.emissiveMap.value=$n.emissiveMap,se($n.emissiveMap,tr.emissiveMapTransform);if($n.specularMap)tr.specularMap.value=$n.specularMap,se($n.specularMap,tr.specularMapTransform);if($n.alphaTest>0)tr.alphaTest.value=$n.alphaTest;let fr=Te.get($n),{envMap:gr,envMapRotation:pr}=fr;if(gr){if(tr.envMap.value=gr,tr.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(pr)).transpose(),gr.isCubeTexture&&gr.isRenderTargetTexture===!1)tr.envMapRotation.value.premultiply(Ou);tr.reflectivity.value=$n.reflectivity,tr.ior.value=$n.ior,tr.refractionRatio.value=$n.refractionRatio}if($n.lightMap)tr.lightMap.value=$n.lightMap,tr.lightMapIntensity.value=$n.lightMapIntensity,se($n.lightMap,tr.lightMapTransform);if($n.aoMap)tr.aoMap.value=$n.aoMap,tr.aoMapIntensity.value=$n.aoMapIntensity,se($n.aoMap,tr.aoMapTransform)}function Bt(tr,$n){if(tr.diffuse.value.copy($n.color),tr.opacity.value=$n.opacity,$n.map)tr.map.value=$n.map,se($n.map,tr.mapTransform)}function en(tr,$n){tr.dashSize.value=$n.dashSize,tr.totalSize.value=$n.dashSize+$n.gapSize,tr.scale.value=$n.scale}function Kn(tr,$n,fr,gr){if(tr.diffuse.value.copy($n.color),tr.opacity.value=$n.opacity,tr.size.value=$n.size*fr,tr.scale.value=gr*0.5,$n.map)tr.map.value=$n.map,se($n.map,tr.uvTransform);if($n.alphaMap)tr.alphaMap.value=$n.alphaMap,se($n.alphaMap,tr.alphaMapTransform);if($n.alphaTest>0)tr.alphaTest.value=$n.alphaTest}function nr(tr,$n){if(tr.diffuse.value.copy($n.color),tr.opacity.value=$n.opacity,tr.rotation.value=$n.rotation,$n.map)tr.map.value=$n.map,se($n.map,tr.mapTransform);if($n.alphaMap)tr.alphaMap.value=$n.alphaMap,se($n.alphaMap,tr.alphaMapTransform);if($n.alphaTest>0)tr.alphaTest.value=$n.alphaTest}function ir(tr,$n){tr.specular.value.copy($n.specular),tr.shininess.value=Math.max($n.shininess,0.0001)}function ur(tr,$n){if($n.gradientMap)tr.gradientMap.value=$n.gradientMap}function Qn(tr,$n){if(tr.metalness.value=$n.metalness,$n.metalnessMap)tr.metalnessMap.value=$n.metalnessMap,se($n.metalnessMap,tr.metalnessMapTransform);if(tr.roughness.value=$n.roughness,$n.roughnessMap)tr.roughnessMap.value=$n.roughnessMap,se($n.roughnessMap,tr.roughnessMapTransform);if($n.envMap)tr.envMapIntensity.value=$n.envMapIntensity}function er(tr,$n,fr){if(tr.ior.value=$n.ior,$n.diffuseRoughness>0){if(tr.diffuseRoughness.value=$n.diffuseRoughness,$n.diffuseRoughnessMap)tr.diffuseRoughnessMap.value=$n.diffuseRoughnessMap,se($n.diffuseRoughnessMap,tr.diffuseRoughnessMapTransform)}if($n.sheen>0){if(tr.sheenColor.value.copy($n.sheenColor).multiplyScalar($n.sheen),tr.sheenRoughness.value=$n.sheenRoughness,$n.sheenColorMap)tr.sheenColorMap.value=$n.sheenColorMap,se($n.sheenColorMap,tr.sheenColorMapTransform);if($n.sheenRoughnessMap)tr.sheenRoughnessMap.value=$n.sheenRoughnessMap,se($n.sheenRoughnessMap,tr.sheenRoughnessMapTransform)}if($n.clearcoat>0){if(tr.clearcoat.value=$n.clearcoat,tr.clearcoatRoughness.value=$n.clearcoatRoughness,$n.clearcoatMap)tr.clearcoatMap.value=$n.clearcoatMap,se($n.clearcoatMap,tr.clearcoatMapTransform);if($n.clearcoatRoughnessMap)tr.clearcoatRoughnessMap.value=$n.clearcoatRoughnessMap,se($n.clearcoatRoughnessMap,tr.clearcoatRoughnessMapTransform);if($n.clearcoatNormalMap){if(tr.clearcoatNormalMap.value=$n.clearcoatNormalMap,se($n.clearcoatNormalMap,tr.clearcoatNormalMapTransform),tr.clearcoatNormalScale.value.copy($n.clearcoatNormalScale),$n.side===m)tr.clearcoatNormalScale.value.negate()}}if($n.dispersion>0)tr.dispersion.value=$n.dispersion;if($n.retroreflectivity>0)tr.retroreflectivity.value=$n.retroreflectivity;if($n.iridescence>0){if(tr.iridescence.value=$n.iridescence,tr.iridescenceIOR.value=$n.iridescenceIOR,tr.iridescenceThicknessMinimum.value=$n.iridescenceThicknessMinimum,tr.iridescenceThicknessMaximum.value=$n.iridescenceThicknessMaximum,$n.iridescenceMap)tr.iridescenceMap.value=$n.iridescenceMap,se($n.iridescenceMap,tr.iridescenceMapTransform);if($n.iridescenceThicknessMap)tr.iridescenceThicknessMap.value=$n.iridescenceThicknessMap,se($n.iridescenceThicknessMap,tr.iridescenceThicknessMapTransform)}if($n.transmission>0){if(tr.transmission.value=$n.transmission,tr.transmissionSamplerMap.value=fr.texture,tr.transmissionSamplerSize.value.set(fr.width,fr.height),$n.transmissionMap)tr.transmissionMap.value=$n.transmissionMap,se($n.transmissionMap,tr.transmissionMapTransform);if(tr.thickness.value=$n.thickness,$n.thicknessMap)tr.thicknessMap.value=$n.thicknessMap,se($n.thicknessMap,tr.thicknessMapTransform);tr.attenuationDistance.value=$n.attenuationDistance,tr.attenuationColor.value.copy($n.attenuationColor)}if($n.anisotropy>0){if(tr.anisotropyVector.value.set($n.anisotropy*Math.cos($n.anisotropyRotation),$n.anisotropy*Math.sin($n.anisotropyRotation)),$n.anisotropyMap)tr.anisotropyMap.value=$n.anisotropyMap,se($n.anisotropyMap,tr.anisotropyMapTransform)}if(tr.specularIntensity.value=$n.specularIntensity,tr.specularColor.value.copy($n.specularColor),$n.specularColorMap)tr.specularColorMap.value=$n.specularColorMap,se($n.specularColorMap,tr.specularColorMapTransform);if($n.specularIntensityMap)tr.specularIntensityMap.value=$n.specularIntensityMap,se($n.specularIntensityMap,tr.specularIntensityMapTransform)}function sr(tr,$n){if($n.matcap)tr.matcap.value=$n.matcap}function cr(tr,$n){let fr=Te.get($n).light;tr.referencePosition.value.setFromMatrixPosition(fr.matrixWorld),tr.nearDistance.value=fr.shadow.camera.near,tr.farDistance.value=fr.shadow.camera.far}return{refreshFogUniforms:We,refreshMaterialUniforms:Rt}}function Zx(k,Te,se,We){let Rt={},Oe={};function Bt(fr,gr){let pr=gr.program;We.uniformBlockBinding(fr,pr,Rt[fr.id])}function en(fr,gr){let pr=Rt[fr.id];if(pr===void 0)sr(fr),pr=Kn(fr),Rt[fr.id]=pr,fr.addEventListener("dispose",tr);let xr=gr.program;We.updateUBOMapping(fr,xr);let _r=Te.render.frame;if(Oe[fr.id]!==_r)nr(fr),Oe[fr.id]=_r}function Kn(fr){let gr=k.createBuffer(),{__size:pr,usage:xr}=fr;return k.bindBuffer(k.UNIFORM_BUFFER,gr),k.bufferData(k.UNIFORM_BUFFER,pr,xr),k.bindBuffer(k.UNIFORM_BUFFER,null),gr}function nr(fr){let gr=Rt[fr.id],{uniforms:pr,__cache:xr}=fr;k.bindBuffer(k.UNIFORM_BUFFER,gr);for(let _r=0,Vn=pr.length;_r<Vn;_r++){let mr=pr[_r];if(Array.isArray(mr))for(let Tr=0,Ur=mr.length;Tr<Ur;Tr++)ir(mr[Tr],_r,Tr,xr);else ir(mr,_r,0,xr)}k.bindBuffer(k.UNIFORM_BUFFER,null)}function ir(fr,gr,pr,xr){if(Qn(fr,gr,pr,xr)===!0){let{__offset:_r,value:Vn}=fr;if(Array.isArray(Vn)){let mr=0;for(let Tr=0;Tr<Vn.length;Tr++){let Ur=Vn[Tr],Rr=cr(Ur,!0);ur(Ur,fr.__data,mr),mr+=Rr.storage/Float32Array.BYTES_PER_ELEMENT}}else ur(Vn,fr.__data,0);k.bufferSubData(k.UNIFORM_BUFFER,_r,fr.__data)}}function ur(fr,gr,pr){if(typeof fr==="number"||typeof fr==="boolean")gr[pr]=fr;else if(fr.isMatrix3)gr[pr]=fr.elements[0],gr[pr+1]=fr.elements[1],gr[pr+2]=fr.elements[2],gr[pr+3]=0,gr[pr+4]=fr.elements[3],gr[pr+5]=fr.elements[4],gr[pr+6]=fr.elements[5],gr[pr+7]=0,gr[pr+8]=fr.elements[6],gr[pr+9]=fr.elements[7],gr[pr+10]=fr.elements[8],gr[pr+11]=0;else if(ArrayBuffer.isView(fr))gr.set(fr.subarray(0,gr.length-pr),pr);else fr.toArray(gr,pr)}function Qn(fr,gr,pr,xr){let _r=fr.value,Vn=gr+"_"+pr;if(Array.isArray(_r)){if(xr[Vn]===void 0)xr[Vn]=[];let mr=xr[Vn],Tr=!1;for(let Ur=0;Ur<_r.length;Ur++)if(er(_r[Ur],mr,Ur)===!0)Tr=!0;return Tr}return er(_r,xr,Vn)}function er(fr,gr,pr){if(gr[pr]===void 0){if(typeof fr==="number"||typeof fr==="boolean")gr[pr]=fr;else if(ArrayBuffer.isView(fr))gr[pr]=fr.slice();else gr[pr]=fr.clone();return!0}else{let xr=gr[pr];if(typeof fr==="number"||typeof fr==="boolean"){if(xr!==fr)return gr[pr]=fr,!0}else if(ArrayBuffer.isView(fr))return!0;else if(xr.equals(fr)===!1)return xr.copy(fr),!0}return!1}function sr(fr){let gr=fr.uniforms,pr=0,xr=16;for(let Vn=0,mr=gr.length;Vn<mr;Vn++){let Tr=Array.isArray(gr[Vn])?gr[Vn]:[gr[Vn]];for(let Ur=0,Rr=Tr.length;Ur<Rr;Ur++){let Lr=Tr[Ur],Cr=Array.isArray(Lr.value)?Lr.value:[Lr.value],yr=Array.isArray(gr[Vn])||Array.isArray(Lr.value),Or=pr;for(let wr=0,Yr=Cr.length;wr<Yr;wr++){let Hr=Cr[wr],Wr=cr(Hr,yr),_a=pr%xr,ca=_a%Wr.boundary,Gr=_a+ca;if(pr+=ca,Gr!==0&&xr-Gr<Wr.storage)pr+=xr-Gr;if(wr===0)Or=pr;pr+=Wr.storage}let Vr=Lr.type==="int"?Int32Array:Lr.type==="uint"?Uint32Array:Float32Array;Lr.__data=new Vr((pr-Or)/Float32Array.BYTES_PER_ELEMENT),Lr.__offset=Or}}let _r=pr%xr;if(_r>0)pr+=xr-_r;return fr.__size=pr,fr.__cache={},this}function cr(fr,gr){let pr={boundary:0,storage:0};if(typeof fr==="number"||typeof fr==="boolean")pr.boundary=4,pr.storage=4;else if(fr.isVector2)pr.boundary=8,pr.storage=8;else if(fr.isVector3||fr.isColor)pr.boundary=16,pr.storage=12;else if(fr.isVector4)pr.boundary=16,pr.storage=16;else if(fr.isMatrix3)pr.boundary=16,pr.storage=48;else if(fr.isMatrix4)pr.boundary=16,pr.storage=64;else if(fr.isTexture)s("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(fr))pr.boundary=16,pr.storage=fr.byteLength;else s("WebGLRenderer: Unsupported uniform value type.",fr);if(gr===!0)pr.boundary=16,pr.storage=Math.ceil(pr.storage/16)*16;return pr}function tr(fr){let gr=fr.target;gr.removeEventListener("dispose",tr),k.deleteBuffer(Rt[gr.id]),delete Rt[gr.id],delete Oe[gr.id]}function $n(){for(let fr in Rt)k.deleteBuffer(Rt[fr]);Rt={},Oe={}}return{bind:Bt,update:en,dispose:$n}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function $x(){if(ri===null)ri=new de(jx,16,16,P,v),ri.name="DFG_LUT",ri.minFilter=y,ri.magFilter=y,ri.wrapS=oe,ri.wrapT=oe,ri.generateMipmaps=!1,ri.needsUpdate=!0;return ri}class Hl{constructor(k={}){let{canvas:Te=as(),context:se=null,depth:We=!0,stencil:Rt=!1,alpha:Oe=!1,antialias:Bt=!1,premultipliedAlpha:en=!0,preserveDrawingBuffer:Kn=!1,powerPreference:nr="default",failIfMajorPerformanceCaveat:ir=!1,reversedDepthBuffer:ur=!1,outputBufferType:Qn=S}=k;this.isWebGLRenderer=!0;let er;if(se!==null){if(typeof WebGLRenderingContext<"u"&&se instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");er=se.getContextAttributes().alpha}else er=Oe;let sr=Qn,cr=new Set([Qe,ye,_e]),tr=new Set([S,x,K,F,Ht,Wt]),$n=new Uint32Array(4),fr=new Int32Array(4),gr={textures:[],min:[],max:[],resolution:[],intensity:[]},pr=null,xr=null,_r=[],Vn=[],mr=null;this.domElement=Te,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=N,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Tr=this,Ur=!1,Rr=null,Lr=null,Cr=null,yr=null;this._outputColorSpace=Et;let Or=0,Vr=0,wr=null,Yr=-1,Hr=null,Wr=new u,_a=new u,ca=null,Gr=new r(0),qr=0,{width:ua,height:Sa}=Te,Ma=1,ma=null,ja=null,Ia=new u(0,0,ua,Sa),ya=new u(0,0,ua,Sa),Ka=!1,Ba=new Ge,eo=new nn,io=!1,So=!1,qo=new o,to=new e,vo=new u,Uo={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wo=!1;function Ko(){return wr===null?Ma:1}let vr=se;function Yo(ar,Sr){return Te.getContext(ar,Sr)}let Va,ho,ea,Xa,va,Ta,Mo,dr,rr,Er,zr,Br,Kr,$r,Dr,Ir,jr,ha,hr,Nr,kr,Xr,ta;try{let ar={alpha:!0,depth:We,stencil:Rt,antialias:Bt,premultipliedAlpha:en,preserveDrawingBuffer:Kn,powerPreference:nr,failIfMajorPerformanceCaveat:ir};if("setAttribute"in Te)Te.setAttribute("data-engine",`three.js r${Gt}`);if(Te.addEventListener("webglcontextlost",Zr,!1),Te.addEventListener("webglcontextrestored",Aa,!1),Te.addEventListener("webglcontextcreationerror",pa,!1),vr===null){if(vr=Yo("webgl2",ar),vr===null)if(Yo("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}aa()}catch(ar){throw Te.removeEventListener("webglcontextlost",Zr,!1),Te.removeEventListener("webglcontextrestored",Aa,!1),Te.removeEventListener("webglcontextcreationerror",pa,!1),t("WebGLRenderer: "+ar.message),ar}function aa(){if(Va=new lh(vr),Va.init(),kr=new Wx(vr,Va),ho=new $m(vr,Va,k,kr),ea=new zx(vr,Va),ho.reversedDepthBuffer&&ur)ea.buffers.depth.setReversed(!0);Lr=vr.createFramebuffer(),Cr=vr.createFramebuffer(),yr=vr.createFramebuffer(),Xa=new dh(vr),va=new wx,Ta=new Vx(vr,Va,ea,va,ho,kr,Xa),Mo=new sh(Tr),dr=new uc(vr),Xr=new Zm(vr,dr),rr=new fh(vr,dr,Xa,Xr),Er=new ph(vr,rr,dr,Xr,Xa),ha=new ch(vr,ho,Ta),Dr=new Qm(va),zr=new Cx(Tr,Mo,Va,ho,Xr,Dr),Br=new Yx(Tr,va),Kr=new Lx,$r=new Fx(Va),jr=new Ym(Tr,Mo,ea,Er,er,en),Ir=new Gx(Tr,Er,ho),ta=new Zx(vr,Xa,ho,ea),hr=new jm(vr,Va,Xa),Nr=new uh(vr,Va,Xa),Xa.programs=zr.programs,Tr.capabilities=ho,Tr.extensions=Va,Tr.properties=va,Tr.renderLists=Kr,Tr.shadowMap=Ir,Tr.state=ea,Tr.info=Xa}if(sr!==S)mr=new hh(sr,Te.width,Te.height,Bt,We,Rt);let sa=new Fu(Tr,vr);this.xr=sa,this.getContext=function(){return vr},this.getContextAttributes=function(){return vr.getContextAttributes()},this.forceContextLoss=function(){let ar=Va.get("WEBGL_lose_context");if(ar)ar.loseContext()},this.forceContextRestore=function(){let ar=Va.get("WEBGL_lose_context");if(ar)ar.restoreContext()},this.getPixelRatio=function(){return Ma},this.setPixelRatio=function(ar){if(ar===void 0||ar===Ma)return;Ma=ar,this.setSize(ua,Sa,!1)},this.getSize=function(ar){return ar.set(ua,Sa)},this.setSize=function(ar,Sr,Pr=!0){if(sa.isPresenting){s("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ua=ar,Sa=Sr,Te.width=Math.floor(ar*Ma),Te.height=Math.floor(Sr*Ma),Pr===!0)Te.style.width=ar+"px",Te.style.height=Sr+"px";if(mr!==null)mr.setSize(Te.width,Te.height);this.setViewport(0,0,ar,Sr)},this.getDrawingBufferSize=function(ar){return ar.set(ua*Ma,Sa*Ma).floor()},this.setDrawingBufferSize=function(ar,Sr,Pr){if(ua=ar,Sa=Sr,Ma=Pr,Te.width=Math.floor(ar*Pr),Te.height=Math.floor(Sr*Pr),mr!==null)mr.setSize(Te.width,Te.height);this.setViewport(0,0,ar,Sr)},this.setEffects=function(ar){if(sr===S){t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(ar){for(let Sr=0;Sr<ar.length;Sr++)if(ar[Sr].isOutputPass===!0){s("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}mr.setEffects(ar||[])},this.getCurrentViewport=function(ar){return ar.copy(Wr)},this.getViewport=function(ar){return ar.copy(Ia)},this.setViewport=function(ar,Sr,Pr,br){if(ar.isVector4)Ia.set(ar.x,ar.y,ar.z,ar.w);else Ia.set(ar,Sr,Pr,br);ea.viewport(Wr.copy(Ia).multiplyScalar(Ko()).round())},this.getScissor=function(ar){return ar.copy(ya)},this.setScissor=function(ar,Sr,Pr,br){if(ar.isVector4)ya.set(ar.x,ar.y,ar.z,ar.w);else ya.set(ar,Sr,Pr,br);ea.scissor(_a.copy(ya).multiplyScalar(Ko()).round())},this.getScissorTest=function(){return Ka},this.setScissorTest=function(ar){ea.setScissorTest(Ka=ar)},this.setOpaqueSort=function(ar){ma=ar},this.setTransparentSort=function(ar){ja=ar},this.getClearColor=function(ar){return ar.copy(jr.getClearColor())},this.setClearColor=function(){jr.setClearColor(...arguments)},this.getClearAlpha=function(){return jr.getClearAlpha()},this.setClearAlpha=function(){jr.setClearAlpha(...arguments)},this.clear=function(ar=!0,Sr=!0,Pr=!0){let br=0;if(ar){let Ar=!1;if(wr!==null){let Qr=wr.texture.format;Ar=cr.has(Qr)}if(Ar){let Qr=wr.texture.type,la=tr.has(Qr),Jr=jr.getClearColor(),oa=jr.getClearAlpha(),{r:xa,g:Ea,b:Da}=Jr;if(la)$n[0]=xa,$n[1]=Ea,$n[2]=Da,$n[3]=oa,vr.clearBufferuiv(vr.COLOR,0,$n);else fr[0]=xa,fr[1]=Ea,fr[2]=Da,fr[3]=oa,vr.clearBufferiv(vr.COLOR,0,fr)}else br|=vr.COLOR_BUFFER_BIT}if(Sr)br|=vr.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Pr)br|=vr.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(br!==0)vr.clear(br)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(ar){ar.setRenderer(this),Rr=ar},this.dispose=function(){if(Te.removeEventListener("webglcontextlost",Zr,!1),Te.removeEventListener("webglcontextrestored",Aa,!1),Te.removeEventListener("webglcontextcreationerror",pa,!1),mr!==null)mr.dispose();jr.dispose(),Kr.dispose(),$r.dispose(),Ta.dispose(),va.dispose(),Mo.dispose(),Er.dispose(),rr.dispose(),Xr.dispose(),ta.dispose(),zr.dispose(),sa.dispose(),sa.removeEventListener("sessionstart",kf),sa.removeEventListener("sessionend",Gf),Ii.stop()};function Zr(ar){ar.preventDefault(),Nt("WebGLRenderer: Context Lost."),Ur=!0}function Aa(){Nt("WebGLRenderer: Context Restored."),Ur=!1;let ar=Xa.autoReset,Sr=Ir.enabled,Pr=Ir.autoUpdate,br=Ir.needsUpdate,Ar=Ir.type;aa(),Xa.autoReset=ar,Ir.enabled=Sr,Ir.autoUpdate=Pr,Ir.needsUpdate=br,Ir.type=Ar}function pa(ar){t("WebGLRenderer: A WebGL context could not be created. Reason: ",ar.statusMessage)}function na(ar){let Sr=ar.target;Sr.removeEventListener("dispose",na),wa(Sr)}function wa(ar){so(ar),va.remove(ar)}function so(ar){let Sr=va.get(ar).programs;if(Sr!==void 0){if(Sr.forEach(function(Pr){zr.releaseProgram(Pr)}),ar.isShaderMaterial||ar.isNodeMaterial)zr.releaseShaderCache(ar)}}this.renderBufferDirect=function(ar,Sr,Pr,br,Ar,Qr){if(Sr===null)Sr=Uo;let la=Ar.isMesh&&Ar.matrixWorld.determinantAffine()<0,Jr=ec(ar,Sr,Pr,br,Ar);ea.setMaterial(br,la);let oa=Pr.index,xa=1;if(br.wireframe===!0){if(oa=rr.getWireframeAttribute(Pr),oa===void 0)return;xa=2}let Ea=Pr.drawRange,Da=Pr.attributes.position,da=Ea.start*xa,Pa=(Ea.start+Ea.count)*xa;if(Qr!==null)da=Math.max(da,Qr.start*xa),Pa=Math.min(Pa,(Qr.start+Qr.count)*xa);if(oa!==null)da=Math.max(da,0),Pa=Math.min(Pa,oa.count);else if(Da!==void 0&&Da!==null)da=Math.max(da,0),Pa=Math.min(Pa,Da.count);let $a=Pa-da;if($a<0||$a===1/0)return;Xr.setup(Ar,br,Jr,Pr,oa);let qa,Wa=hr;if(oa!==null)qa=dr.get(oa),Wa=Nr,Wa.setIndex(qa);if(Ar.isMesh)if(br.wireframe===!0)ea.setLineWidth(br.wireframeLinewidth*Ko()),Wa.setMode(vr.LINES);else Wa.setMode(vr.TRIANGLES);else if(Ar.isLine){let To=br.linewidth;if(To===void 0)To=1;if(ea.setLineWidth(To*Ko()),Ar.isLineSegments)Wa.setMode(vr.LINES);else if(Ar.isLineLoop)Wa.setMode(vr.LINE_LOOP);else Wa.setMode(vr.LINE_STRIP)}else if(Ar.isPoints)Wa.setMode(vr.POINTS);else if(Ar.isSprite)Wa.setMode(vr.TRIANGLES);if(Ar.isBatchedMesh)if(!Va.get("WEBGL_multi_draw")){let{_multiDrawStarts:To,_multiDrawCounts:fa,_multiDrawCount:Po}=Ar,Ha=oa?dr.get(oa).bytesPerElement:1,Fi=va.get(br).currentProgram.getUniforms();for(let bo=0;bo<Po;bo++)Fi.setValue(vr,"_gl_DrawID",bo),Wa.render(To[bo]/Ha,fa[bo])}else Wa.renderMultiDraw(Ar._multiDrawStarts,Ar._multiDrawCounts,Ar._multiDrawCount);else if(Ar.isInstancedMesh)Wa.renderInstances(da,$a,Ar.count);else if(Pr.isInstancedBufferGeometry){let To=Pr._maxInstanceCount!==void 0?Pr._maxInstanceCount:1/0,fa=Math.min(Pr.instanceCount,To);Wa.renderInstances(da,$a,fa)}else Wa.render(da,$a)};function ko(ar,Sr,Pr,br){if(Rr!==null&&ar.isNodeMaterial)Rr.setObject(br,ar);if(io===!0)Dr.setState(ar,Pr,!1);if(ar.transparent===!0&&ar.side===p&&ar.forceSinglePass===!1)ar.side=m,ar.needsUpdate=!0,bs(ar,Sr,br),ar.side=J,ar.needsUpdate=!0,bs(ar,Sr,br),ar.side=p;else bs(ar,Sr,br)}this.compile=function(ar,Sr,Pr=null){if(Pr===null)Pr=ar;if(Rr!==null)Rr.renderStart(ar,Sr,Pr);if(xr=$r.get(Pr),xr.init(Sr),Vn.push(xr),Pr.traverseVisible(function(Ar){if(Ar.isLight&&Ar.layers.test(Sr.layers)){if(xr.pushLight(Ar),Ar.castShadow)xr.pushShadow(Ar)}}),ar!==Pr)ar.traverseVisible(function(Ar){if(Ar.isLight&&Ar.layers.test(Sr.layers)){if(xr.pushLight(Ar),Ar.castShadow)xr.pushShadow(Ar)}});if(xr.setupLights(),Rr!==null)Rr.updateLights(xr.state.lightsArray);if(So=this.localClippingEnabled,io=Dr.init(this.clippingPlanes,So),io===!0)Dr.setGlobalState(this.clippingPlanes,Sr);if(Rr!==null)Ir.render(xr.state.shadowsArray,Pr,Sr);let br=new Set;if(ar.traverse(function(Ar){if(!(Ar.isMesh||Ar.isPoints||Ar.isLine||Ar.isSprite))return;let Qr=Ar.material;if(Qr)if(Array.isArray(Qr))for(let la=0;la<Qr.length;la++){let Jr=Qr[la];ko(Jr,Pr,Sr,Ar),br.add(Jr)}else ko(Qr,Pr,Sr,Ar),br.add(Qr)}),xr=Vn.pop(),Rr!==null)Rr.renderEnd();return br},this.compileAsync=function(ar,Sr,Pr=null){let br=this.compile(ar,Sr,Pr);return new Promise((Ar)=>{function Qr(){if(br.forEach(function(la){let oa=va.get(la).currentProgram;if(oa===void 0||oa.isReady())br.delete(la)}),br.size===0){Ar(ar);return}setTimeout(Qr,10)}if(Va.get("KHR_parallel_shader_compile")!==null)Qr();else setTimeout(Qr,10)})};let Dl=null;function Qd(ar){if(Dl)Dl(ar)}function kf(){Ii.stop()}function Gf(){Ii.start()}let Ii=new Su;if(Ii.setAnimationLoop(Qd),typeof self<"u")Ii.setContext(self);this.setAnimationLoop=function(ar){Dl=ar,sa.setAnimationLoop(ar),ar===null?Ii.stop():Ii.start()},sa.addEventListener("sessionstart",kf),sa.addEventListener("sessionend",Gf),this.render=function(ar,Sr){if(Sr!==void 0&&Sr.isCamera!==!0){t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Ur===!0)return;if(Rr!==null)Rr.renderStart(ar,Sr);let Pr=sa.enabled===!0&&sa.isPresenting===!0,br=mr!==null&&(wr===null||Pr)&&mr.begin(Tr,wr);if(ar.matrixWorldAutoUpdate===!0)ar.updateMatrixWorld();if(Sr.parent===null&&Sr.matrixWorldAutoUpdate===!0)Sr.updateMatrixWorld();if(sa.enabled===!0&&sa.isPresenting===!0&&(mr===null||mr.isCompositing()===!1)){if(sa.cameraAutoUpdate===!0)sa.updateCamera(Sr);Sr=sa.getCamera()}if(ar.isScene===!0)ar.onBeforeRender(Tr,ar,Sr,wr);if(xr=$r.get(ar,Vn.length),xr.init(Sr),xr.state.textureUnits=Ta.getTextureUnits(),Vn.push(xr),qo.multiplyMatrices(Sr.projectionMatrix,Sr.matrixWorldInverse),Sr.isArrayCamera)eo.setFromArrayCamera(Sr);else Ba.setFromProjectionMatrix(qo,Be,Sr.reversedDepth);if(So=this.localClippingEnabled,io=Dr.init(this.clippingPlanes,So),pr=Kr.get(ar,_r.length),pr.init(),_r.push(pr),this.info.render.frame++,sa.enabled===!0&&sa.isPresenting===!0){let la=Tr.xr.getDepthSensingMesh();if(la!==null)Ul(la,Sr,-1/0,Tr.sortObjects)}if(Ul(ar,Sr,0,Tr.sortObjects),pr.finish(),Rr!==null)Rr.updateLights(xr.state.lightsArray);if(Tr.sortObjects===!0)pr.sort(ma,ja);if(wo=sa.enabled===!1||sa.isPresenting===!1||sa.hasDepthSensing()===!1,wo)jr.addToRenderList(pr,ar);if(this.info.autoReset===!0)this.info.reset();if(io===!0)Dr.beginShadows();let Ar=xr.state.shadowsArray;if(Ir.render(Ar,ar,Sr),io===!0)Dr.endShadows();if((br&&mr.hasRenderPass())===!1){let la=pr.opaque,Jr=pr.transmissive;if(xr.setupLights(),Sr.isArrayCamera){let oa=Sr.cameras;if(Jr.length>0)for(let xa=0,Ea=oa.length;xa<Ea;xa++){let Da=oa[xa];Vf(la,Jr,ar,Da)}if(wo)jr.render(ar);for(let xa=0,Ea=oa.length;xa<Ea;xa++){let Da=oa[xa];zf(pr,ar,Da,Da.viewport)}}else{if(Jr.length>0)Vf(la,Jr,ar,Sr);if(wo)jr.render(ar);zf(pr,ar,Sr)}}if(wr!==null&&Vr===0)Ta.updateMultisampleRenderTarget(wr),Ta.updateRenderTargetMipmap(wr);if(br)mr.end(Tr);if(ar.isScene===!0)ar.onAfterRender(Tr,ar,Sr);if(Xr.resetDefaultState(),Yr=-1,Hr=null,Vn.pop(),Vn.length>0){if(xr=Vn[Vn.length-1],Ta.setTextureUnits(xr.state.textureUnits),io===!0)Dr.setGlobalState(Tr.clippingPlanes,xr.state.camera)}else xr=null;if(_r.pop(),_r.length>0)pr=_r[_r.length-1];else pr=null;if(Rr!==null)Rr.renderEnd()};function Ul(ar,Sr,Pr,br){if(ar.visible===!1)return;if(ar.layers.test(Sr.layers)){if(ar.isGroup)Pr=ar.renderOrder;else if(ar.isLOD){if(ar.autoUpdate===!0)ar.update(Sr)}else if(ar.isLight){if(xr.pushLight(ar),ar.castShadow)xr.pushShadow(ar)}else if(ar.isSprite){let la=Sr.isArrayCamera?eo:Ba;if(!ar.frustumCulled||ar.intersectsFrustum(la)){if(br)vo.setFromMatrixPosition(ar.matrixWorld).applyMatrix4(qo);let Jr=Er.update(ar),oa=ar.material;if(oa.visible)pr.push(ar,Jr,oa,Pr,vo.z,null,Sr)}}else if(ar.isMesh||ar.isLine||ar.isPoints){let la=Sr.isArrayCamera?eo:Ba;if(!ar.frustumCulled||ar.intersectsFrustum(la)){let Jr=Er.update(ar),oa=ar.material;if(br){if(ar.boundingSphere!==void 0){if(ar.boundingSphere===null)ar.computeBoundingSphere();vo.copy(ar.boundingSphere.center)}else{if(Jr.boundingSphere===null)Jr.computeBoundingSphere();vo.copy(Jr.boundingSphere.center)}vo.applyMatrix4(ar.matrixWorld).applyMatrix4(qo)}if(Array.isArray(oa)){let xa=Jr.groups;for(let Ea=0,Da=xa.length;Ea<Da;Ea++){let da=xa[Ea],Pa=oa[da.materialIndex];if(Pa&&Pa.visible)pr.push(ar,Jr,Pa,Pr,vo.z,da,Sr)}}else if(oa.visible)pr.push(ar,Jr,oa,Pr,vo.z,null,Sr)}}}let Qr=ar.children;for(let la=0,Jr=Qr.length;la<Jr;la++)Ul(Qr[la],Sr,Pr,br)}function zf(ar,Sr,Pr,br){let{opaque:Ar,transmissive:Qr,transparent:la}=ar;if(xr.setupLightsView(Pr),io===!0)Dr.setGlobalState(Tr.clippingPlanes,Pr);if(br)ea.viewport(Wr.copy(br));if(Ar.length>0)tl(Ar,Sr,Pr);if(Qr.length>0)tl(Qr,Sr,Pr);if(la.length>0)tl(la,Sr,Pr);ea.buffers.depth.setTest(!0),ea.buffers.depth.setMask(!0),ea.buffers.color.setMask(!0),ea.setPolygonOffset(!1)}function Vf(ar,Sr,Pr,br){if((Pr.isScene===!0?Pr.overrideMaterial:null)!==null)return;if(xr.state.transmissionRenderTarget[br.id]===void 0){let da=Va.has("EXT_color_buffer_half_float")||Va.has("EXT_color_buffer_float");xr.state.transmissionRenderTarget[br.id]=new ce(1,1,{generateMipmaps:!0,type:da?v:S,minFilter:z,samples:Math.max(4,ho.samples),stencilBuffer:Rt,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.workingColorSpace})}let Qr=xr.state.transmissionRenderTarget[br.id],la=br.viewport||Wr;Qr.setSize(la.z*Tr.transmissionResolutionScale,la.w*Tr.transmissionResolutionScale);let Jr=Tr.getRenderTarget(),oa=Tr.getActiveCubeFace(),xa=Tr.getActiveMipmapLevel();if(Tr.setRenderTarget(Qr),Tr.getClearColor(Gr),qr=Tr.getClearAlpha(),qr<1)Tr.setClearColor(16777215,0.5);if(Tr.clear(),wo)jr.render(Pr);let Ea=Tr.toneMapping;Tr.toneMapping=N;let Da=br.viewport;if(br.viewport!==void 0)br.viewport=void 0;if(xr.setupLightsView(br),io===!0)Dr.setGlobalState(Tr.clippingPlanes,br);if(tl(ar,Pr,br),Ta.updateMultisampleRenderTarget(Qr),Ta.updateRenderTargetMipmap(Qr),Va.has("WEBGL_multisampled_render_to_texture")===!1){let da=!1;for(let Pa=0,$a=Sr.length;Pa<$a;Pa++){let qa=Sr[Pa],{object:Wa,geometry:To,material:fa,group:Po}=qa;if(fa.side===p&&Wa.layers.test(br.layers)){let Ha=fa.side;fa.side=m,fa.needsUpdate=!0,Wf(Wa,Pr,br,To,fa,Po),fa.side=Ha,fa.needsUpdate=!0,da=!0}}if(da===!0)Ta.updateMultisampleRenderTarget(Qr),Ta.updateRenderTargetMipmap(Qr)}if(Tr.setRenderTarget(Jr,oa,xa),Tr.setClearColor(Gr,qr),Da!==void 0)br.viewport=Da;Tr.toneMapping=Ea}function tl(ar,Sr,Pr){let br=Sr.isScene===!0?Sr.overrideMaterial:null;for(let Ar=0,Qr=ar.length;Ar<Qr;Ar++){let la=ar[Ar],{object:Jr,geometry:oa,group:xa}=la,Ea=la.material;if(Ea.allowOverride===!0&&br!==null)Ea=br;if(Jr.layers.test(Pr.layers))Wf(Jr,Sr,Pr,oa,Ea,xa)}}function Wf(ar,Sr,Pr,br,Ar,Qr){if(Rr!==null&&Ar.isNodeMaterial)Rr.setObject(ar,Ar);if(ar.onBeforeRender(Tr,Sr,Pr,br,Ar,Qr),ar.modelViewMatrix.multiplyMatrices(Pr.matrixWorldInverse,ar.matrixWorld),ar.normalMatrix.getNormalMatrix(ar.modelViewMatrix),Ar.onBeforeRender(Tr,Sr,Pr,br,ar,Qr),Ar.transparent===!0&&Ar.side===p&&Ar.forceSinglePass===!1)Ar.side=m,Ar.needsUpdate=!0,Tr.renderBufferDirect(Pr,Sr,br,Ar,ar,Qr),Ar.side=J,Ar.needsUpdate=!0,Tr.renderBufferDirect(Pr,Sr,br,Ar,ar,Qr),Ar.side=p;else Tr.renderBufferDirect(Pr,Sr,br,Ar,ar,Qr);ar.onAfterRender(Tr,Sr,Pr,br,Ar,Qr)}function Xf(ar){let Sr=0;for(let Pr of ar)if(Pr.texture!==null)Sr++;return Sr}function bs(ar,Sr,Pr){if(Sr.isScene!==!0)Sr=Uo;let br=va.get(ar),Ar=xr.state.lights,Qr=xr.state.shadowsArray,la=Ar.state.version,Jr=zr.getParameters(ar,Ar.state,Qr,Sr,Pr,xr.state.lightProbeGridArray),oa=zr.getProgramCacheKey(Jr),xa=br.programs;br.environment=ar.isMeshStandardMaterial||ar.isMeshLambertMaterial||ar.isMeshPhongMaterial?Sr.environment:null,br.fog=Sr.fog;let Ea=ar.isMeshStandardMaterial||ar.isMeshLambertMaterial&&!ar.envMap||ar.isMeshPhongMaterial&&!ar.envMap;if(br.envMap=Mo.get(ar.envMap||br.environment,Ea),br.envMapRotation=br.environment!==null&&ar.envMap===null?Sr.environmentRotation:ar.envMapRotation,xa===void 0)ar.addEventListener("dispose",na),xa=new Map,br.programs=xa,br.programVariants=new Map;let Da=xa.get(oa);if(Da!==void 0){if(br.currentProgram===Da&&br.lightsStateVersion===la)return Kf(ar,Jr),Da}else{if(Jr.uniforms=zr.getUniforms(ar),Rr!==null&&ar.isNodeMaterial)Rr.build(ar,Pr,Jr);ar.onBeforeCompile(Jr,Tr),Da=zr.acquireProgram(Jr,oa),xa.set(oa,Da),br.uniforms=Jr.uniforms}let da=br.uniforms;if(!ar.isShaderMaterial&&!ar.isRawShaderMaterial||ar.clipping===!0)da.clippingPlanes=Dr.uniform;if(Kf(ar,Jr),br.needsLights=nc(ar),br.lightsStateVersion=la,br.needsLights)da.ambientLightColor.value=Ar.state.ambient,da.sunLights.value=Ar.state.sun,da.sunLightShadows.value=Ar.state.sunShadow,da.directionalLights.value=Ar.state.directional,da.directionalLightShadows.value=Ar.state.directionalShadow,da.spotLights.value=Ar.state.spot,da.spotLightShadows.value=Ar.state.spotShadow,da.rectAreaLights.value=Ar.state.rectArea,da.ltc_1.value=Ar.state.rectAreaLTC1,da.ltc_2.value=Ar.state.rectAreaLTC2,da.pointLights.value=Ar.state.point,da.pointLightShadows.value=Ar.state.pointShadow,da.hemisphereLights.value=Ar.state.hemi,da.sunShadowMatrix.value=Ar.state.sunShadowMatrix,da.sunShadowCascade.value=Ar.state.sunShadowCascade,da.directionalShadowMatrix.value=Ar.state.directionalShadowMatrix,da.spotLightMatrix.value=Ar.state.spotLightMatrix,da.spotLightMap.value=Ar.state.spotLightMap,da.pointShadowMatrix.value=Ar.state.pointShadowMatrix;return br.numLightProbeGrids=Xf(xr.state.lightProbeGridArray),br.currentProgram=Da,br.uniformsList=null,Da}function Jd(ar,Sr,Pr,br,Ar){let Qr=va.get(ar),la=Qr.currentProgram.id+","+br+","+Ar,Jr=Qr.programVariants.get(la);if(Jr===void 0)Jr=bs(ar,Sr,Pr),Qr.programVariants.set(la,Jr);else Qr.currentProgram=Jr,Qr.uniformsList=null,Qr.outputColorSpace=br,Qr.toneMapping=Ar;return Jr}function qf(ar){if(ar.uniformsList===null){let Sr=ar.currentProgram.getUniforms();ar.uniformsList=Cs.seqWithValue(Sr.seq,ar.uniforms)}return ar.uniformsList}function Kf(ar,Sr){let Pr=va.get(ar);Pr.outputColorSpace=Sr.outputColorSpace,Pr.batching=Sr.batching,Pr.batchingColor=Sr.batchingColor,Pr.instancing=Sr.instancing,Pr.instancingColor=Sr.instancingColor,Pr.instancingMorph=Sr.instancingMorph,Pr.skinning=Sr.skinning,Pr.morphTargets=Sr.morphTargets,Pr.morphNormals=Sr.morphNormals,Pr.morphColors=Sr.morphColors,Pr.morphTargetsCount=Sr.morphTargetsCount,Pr.numClippingPlanes=Sr.numClippingPlanes,Pr.numIntersection=Sr.numClipIntersection,Pr.vertexAlphas=Sr.vertexAlphas,Pr.vertexTangents=Sr.vertexTangents,Pr.toneMapping=Sr.toneMapping}function ec(ar,Sr,Pr,br,Ar){if(Sr.isScene!==!0)Sr=Uo;Ta.resetTextureUnits();let Qr=Sr.fog,la=br.isMeshStandardMaterial||br.isMeshLambertMaterial||br.isMeshPhongMaterial?Sr.environment:null,Jr=wr===null?Tr.outputColorSpace:wr.isXRRenderTarget===!0?wr.texture.colorSpace:a.workingColorSpace,oa=br.isMeshStandardMaterial||br.isMeshLambertMaterial&&!br.envMap||br.isMeshPhongMaterial&&!br.envMap,xa=Mo.get(br.envMap||la,oa),Ea=br.vertexColors===!0&&!!Pr.attributes.color&&Pr.attributes.color.itemSize===4,Da=!!Pr.attributes.tangent&&(!!br.normalMap||br.anisotropy>0),da=!!Pr.morphAttributes.position,Pa=!!Pr.morphAttributes.normal,$a=!!Pr.morphAttributes.color,qa=N;if(br.toneMapped){if(wr===null||wr.isXRRenderTarget===!0)qa=Tr.toneMapping}let Wa=Pr.morphAttributes.position||Pr.morphAttributes.normal||Pr.morphAttributes.color,To=Wa!==void 0?Wa.length:0,fa=va.get(br),Po=xr.state.lights;if(io===!0){if(So===!0||ar!==Hr){let Ya=ar===Hr&&br.id===Yr;Dr.setState(br,ar,Ya)}}let Ha=!1,Fi=!1;if(br.version===fa.__version){if(fa.needsLights&&fa.lightsStateVersion!==Po.state.version)Ha=!0;else if(Ar.isBatchedMesh&&fa.batching===!1)Ha=!0;else if(!Ar.isBatchedMesh&&fa.batching===!0)Ha=!0;else if(Ar.isBatchedMesh&&fa.batchingColor===!0&&Ar._colorsTexture===null)Ha=!0;else if(Ar.isBatchedMesh&&fa.batchingColor===!1&&Ar._colorsTexture!==null)Ha=!0;else if(Ar.isInstancedMesh&&fa.instancing===!1)Ha=!0;else if(!Ar.isInstancedMesh&&fa.instancing===!0)Ha=!0;else if(Ar.isSkinnedMesh&&fa.skinning===!1)Ha=!0;else if(!Ar.isSkinnedMesh&&fa.skinning===!0)Ha=!0;else if(Ar.isInstancedMesh&&fa.instancingColor===!0&&Ar.instanceColor===null)Ha=!0;else if(Ar.isInstancedMesh&&fa.instancingColor===!1&&Ar.instanceColor!==null)Ha=!0;else if(Ar.isInstancedMesh&&fa.instancingMorph===!0&&Ar.morphTexture===null)Ha=!0;else if(Ar.isInstancedMesh&&fa.instancingMorph===!1&&Ar.morphTexture!==null)Ha=!0;else if(fa.envMap!==xa)Ha=!0;else if(br.fog===!0&&fa.fog!==Qr)Ha=!0;else if(fa.numClippingPlanes!==void 0&&(fa.numClippingPlanes!==Dr.numPlanes||fa.numIntersection!==Dr.numIntersection))Ha=!0;else if(fa.vertexAlphas!==Ea)Ha=!0;else if(fa.vertexTangents!==Da)Ha=!0;else if(fa.morphTargets!==da)Ha=!0;else if(fa.morphNormals!==Pa)Ha=!0;else if(fa.morphColors!==$a)Ha=!0;else if(fa.morphTargetsCount!==To)Ha=!0;else if(fa.numLightProbeGrids!==Xf(xr.state.lightProbeGridArray))Ha=!0;else if(fa.outputColorSpace!==Jr||fa.toneMapping!==qa)Fi=!0}else Ha=!0,fa.__version=br.version;let bo=fa.currentProgram;if(Ha===!0||Fi===!0){if(bo=Fi===!0?Jd(br,Sr,Ar,Jr,qa):bs(br,Sr,Ar),Rr&&br.isNodeMaterial)Rr.onUpdateProgram(br,bo,fa)}let nl=!1,Mi=!1,Oi=!1,Oa=bo.getUniforms(),xo=fa.uniforms;if(ea.useProgram(bo.program))nl=!0,Mi=!0,Oi=!0;if(br.id!==Yr)Yr=br.id,Mi=!0;if(nl||Hr!==ar){if(ea.buffers.depth.getReversed()&&ar.reversedDepth!==!0)ar._reversedDepth=!0,ar.updateProjectionMatrix();Oa.setValue(vr,"projectionMatrix",ar.projectionMatrix),Oa.setValue(vr,"viewMatrix",ar.matrixWorldInverse);let uo=Oa.map.cameraPosition;if(uo!==void 0)uo.setValue(vr,to.setFromMatrixPosition(ar.matrixWorld));if(ho.logarithmicDepthBuffer)Oa.setValue(vr,"logDepthBufFC",2/(Math.log(ar.far+1)/Math.LN2));if(br.isMeshPhongMaterial||br.isMeshToonMaterial||br.isMeshLambertMaterial||br.isMeshBasicMaterial||br.isMeshStandardMaterial||br.isShaderMaterial)Oa.setValue(vr,"isOrthographic",ar.isOrthographicCamera===!0);if(Hr!==ar)Hr=ar,Mi=!0,Oi=!0}if(fa.needsLights){if(Po.state.sunShadowMap.length>0)Oa.setValue(vr,"sunShadowMap",Po.state.sunShadowMap,Ta);if(Po.state.directionalShadowMap.length>0)Oa.setValue(vr,"directionalShadowMap",Po.state.directionalShadowMap,Ta);if(Po.state.spotShadowMap.length>0)Oa.setValue(vr,"spotShadowMap",Po.state.spotShadowMap,Ta);if(Po.state.pointShadowMap.length>0)Oa.setValue(vr,"pointShadowMap",Po.state.pointShadowMap,Ta)}if(Ar.isSkinnedMesh){Oa.setOptional(vr,Ar,"bindMatrix"),Oa.setOptional(vr,Ar,"bindMatrixInverse");let Ya=Ar.skeleton;if(Ya){if(Ya.boneTexture===null)Ya.computeBoneTexture();Oa.setValue(vr,"boneTexture",Ya.boneTexture,Ta)}}if(Ar.isBatchedMesh){if(Oa.setOptional(vr,Ar,"batchingTexture"),Oa.setValue(vr,"batchingTexture",Ar._matricesTexture,Ta),Oa.setOptional(vr,Ar,"batchingIdTexture"),Oa.setValue(vr,"batchingIdTexture",Ar._indirectTexture,Ta),Oa.setOptional(vr,Ar,"batchingColorTexture"),Ar._colorsTexture!==null)Oa.setValue(vr,"batchingColorTexture",Ar._colorsTexture,Ta)}let Zo=Pr.morphAttributes;if(Zo.position!==void 0||Zo.normal!==void 0||Zo.color!==void 0)ha.update(Ar,Pr,bo);if(Mi||fa.receiveShadow!==Ar.receiveShadow)fa.receiveShadow=Ar.receiveShadow,Oa.setValue(vr,"receiveShadow",Ar.receiveShadow);if((br.isMeshStandardMaterial||br.isMeshLambertMaterial||br.isMeshPhongMaterial)&&br.envMap===null&&Sr.environment!==null)xo.envMapIntensity.value=Sr.environmentIntensity;if(xo.dfgLUT!==void 0)xo.dfgLUT.value=$x();if(Mi){if(Oa.setValue(vr,"toneMappingExposure",Tr.toneMappingExposure),fa.needsLights)tc(xo,Oi);if(Qr&&br.fog===!0)Br.refreshFogUniforms(xo,Qr);if(Br.refreshMaterialUniforms(xo,br,Ma,Sa,xr.state.transmissionRenderTarget[ar.id]),fa.needsLights&&fa.numLightProbeGrids>0){let Ya=gr,uo=0;for(let ni of xr.state.lightProbeGridArray){if(ni.texture===null)continue;Ya.textures[uo]=ni.texture,Ya.min[uo]=ni.boundingBox.min,Ya.max[uo]=ni.boundingBox.max,Ya.resolution[uo]=ni.resolution,Ya.intensity[uo]=ni.intensity,uo++}for(let ni in Ya)Ya[ni].length=uo;xo.probesSH.value=Ya.textures,xo.probesMin.value=Ya.min,xo.probesMax.value=Ya.max,xo.probesResolution.value=Ya.resolution,xo.probesIntensity.value=Ya.intensity}Cs.upload(vr,qf(fa),xo,Ta)}if(br.isShaderMaterial&&br.uniformsNeedUpdate===!0)Cs.upload(vr,qf(fa),xo,Ta),br.uniformsNeedUpdate=!1;if(br.isSpriteMaterial)Oa.setValue(vr,"center",Ar.center);if(Oa.setValue(vr,"modelViewMatrix",Ar.modelViewMatrix),Oa.setValue(vr,"normalMatrix",Ar.normalMatrix),Oa.setValue(vr,"modelMatrix",Ar.matrixWorld),br.uniformsGroups!==void 0){let Ya=br.uniformsGroups;for(let uo=0,ni=Ya.length;uo<ni;uo++){let Zf=Ya[uo];ta.update(Zf,bo),ta.bind(Zf,bo)}}return bo}function tc(ar,Sr){ar.ambientLightColor.needsUpdate=Sr,ar.sunLights.needsUpdate=Sr,ar.sunLightShadows.needsUpdate=Sr,ar.directionalLights.needsUpdate=Sr,ar.directionalLightShadows.needsUpdate=Sr,ar.pointLights.needsUpdate=Sr,ar.pointLightShadows.needsUpdate=Sr,ar.spotLights.needsUpdate=Sr,ar.spotLightShadows.needsUpdate=Sr,ar.rectAreaLights.needsUpdate=Sr,ar.hemisphereLights.needsUpdate=Sr}function nc(ar){return ar.isMeshLambertMaterial||ar.isMeshToonMaterial||ar.isMeshPhongMaterial||ar.isMeshStandardMaterial||ar.isShadowMaterial||ar.isShaderMaterial&&ar.lights===!0}this.getActiveCubeFace=function(){return Or},this.getActiveMipmapLevel=function(){return Vr},this.getRenderTarget=function(){return wr},this.setRenderTargetTextures=function(ar,Sr,Pr){let br=va.get(ar);if(br.__autoAllocateDepthBuffer=ar.resolveDepthBuffer===!1,br.__autoAllocateDepthBuffer===!1)br.__useRenderToTexture=!1;va.get(ar.texture).__webglTexture=Sr,va.get(ar.depthTexture).__webglTexture=br.__autoAllocateDepthBuffer?void 0:Pr,br.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(ar,Sr){let Pr=va.get(ar);Pr.__webglFramebuffer=Sr,Pr.__useDefaultFramebuffer=Sr===void 0},this.setRenderTarget=function(ar,Sr=0,Pr=0){wr=ar,Or=Sr,Vr=Pr;let br=null,Ar=!1,Qr=!1;if(ar){let Jr=va.get(ar);if(Jr.__useDefaultFramebuffer!==void 0){ea.bindFramebuffer(vr.FRAMEBUFFER,Jr.__webglFramebuffer),Wr.copy(ar.viewport),_a.copy(ar.scissor),ca=ar.scissorTest,ea.viewport(Wr),ea.scissor(_a),ea.setScissorTest(ca),Yr=-1;return}else if(Jr.__webglFramebuffer===void 0)Ta.setupRenderTarget(ar);else if(Jr.__hasExternalTextures)Ta.rebindTextures(ar,va.get(ar.texture).__webglTexture,va.get(ar.depthTexture).__webglTexture);else if(ar.depthBuffer){let Ea=ar.depthTexture;if(Jr.__boundDepthTexture!==Ea){if(Ea!==null&&va.has(Ea)&&(ar.width!==Ea.image.width||ar.height!==Ea.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ta.setupDepthRenderbuffer(ar)}}let oa=ar.texture;if(oa.isData3DTexture||oa.isDataArrayTexture||oa.isCompressedArrayTexture)Qr=!0;let xa=va.get(ar).__webglFramebuffer;if(ar.isWebGLCubeRenderTarget){if(Array.isArray(xa[Sr]))br=xa[Sr][Pr];else br=xa[Sr];Ar=!0}else if(ar.samples>0&&Ta.useMultisampledRTT(ar)===!1)br=va.get(ar).__webglMultisampledFramebuffer;else if(Array.isArray(xa))br=xa[Pr];else br=xa;Wr.copy(ar.viewport),_a.copy(ar.scissor),ca=ar.scissorTest}else Wr.copy(Ia).multiplyScalar(Ma).round(),_a.copy(ya).multiplyScalar(Ma).round(),ca=Ka;if(Pr!==0)br=Lr;if(ea.bindFramebuffer(vr.FRAMEBUFFER,br))ea.drawBuffers(ar,br);if(ea.viewport(Wr),ea.scissor(_a),ea.setScissorTest(ca),Ar){let Jr=va.get(ar.texture);vr.framebufferTexture2D(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_CUBE_MAP_POSITIVE_X+Sr,Jr.__webglTexture,Pr)}else if(Qr){let Jr=Sr;for(let oa=0;oa<ar.textures.length;oa++){let xa=va.get(ar.textures[oa]);vr.framebufferTextureLayer(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0+oa,xa.__webglTexture,Pr,Jr)}}else if(ar!==null&&Pr!==0){let Jr=va.get(ar.texture);vr.framebufferTexture2D(vr.FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,Jr.__webglTexture,Pr)}Yr=-1};function Yf(ar){let Sr=va.get(ar);if(Sr.__readFormat!==ar.format||Sr.__readType!==ar.type)Sr.__readFormat=ar.format,Sr.__readType=ar.type,Sr.__formatReadable=ho.textureFormatReadable(ar.format),Sr.__typeReadable=ho.textureTypeReadable(ar.type);return Sr}if(this.readRenderTargetPixels=function(ar,Sr,Pr,br,Ar,Qr,la,Jr=0){if(!(ar&&ar.isWebGLRenderTarget)){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oa=va.get(ar).__webglFramebuffer;if(ar.isWebGLCubeRenderTarget&&la!==void 0)oa=oa[la];if(Array.isArray(oa))oa=oa[0];if(oa){let xa=ea.getBoundFramebuffer(vr.READ_FRAMEBUFFER);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,oa);try{let Ea=ar.textures[Jr],{format:Da,type:da}=Ea;if(ar.textures.length>1)vr.readBuffer(vr.COLOR_ATTACHMENT0+Jr);let Pa=Yf(Ea);if(Pa.__formatReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pa.__typeReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Sr>=0&&Sr<=ar.width-br&&(Pr>=0&&Pr<=ar.height-Ar))vr.readPixels(Sr,Pr,br,Ar,kr.convert(Da),kr.convert(da),Qr)}finally{ea.bindFramebuffer(vr.READ_FRAMEBUFFER,xa)}}},this.readRenderTargetPixelsAsync=async function(ar,Sr,Pr,br,Ar,Qr,la,Jr=0){if(!(ar&&ar.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oa=va.get(ar).__webglFramebuffer;if(ar.isWebGLCubeRenderTarget&&la!==void 0)oa=oa[la];if(Array.isArray(oa))oa=oa[0];if(oa)if(Sr>=0&&Sr<=ar.width-br&&(Pr>=0&&Pr<=ar.height-Ar)){let xa=ea.getBoundFramebuffer(vr.READ_FRAMEBUFFER);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,oa);let Ea=ar.textures[Jr],{format:Da,type:da}=Ea;if(ar.textures.length>1)vr.readBuffer(vr.COLOR_ATTACHMENT0+Jr);let Pa=Yf(Ea);if(Pa.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pa.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $a=vr.createBuffer();vr.bindBuffer(vr.PIXEL_PACK_BUFFER,$a),vr.bufferData(vr.PIXEL_PACK_BUFFER,Qr.byteLength,vr.STREAM_READ),vr.readPixels(Sr,Pr,br,Ar,kr.convert(Da),kr.convert(da),0),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,null),ea.bindFramebuffer(vr.READ_FRAMEBUFFER,xa);let qa=vr.fenceSync(vr.SYNC_GPU_COMMANDS_COMPLETE,0);return vr.flush(),await or(vr,qa,4),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,$a),vr.getBufferSubData(vr.PIXEL_PACK_BUFFER,0,Qr),vr.bindBuffer(vr.PIXEL_PACK_BUFFER,null),vr.deleteBuffer($a),vr.deleteSync(qa),Qr}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(ar,Sr=null,Pr=0){let br=Math.pow(2,-Pr),Ar=Math.floor(ar.image.width*br),Qr=Math.floor(ar.image.height*br),la=Sr!==null?Sr.x:0,Jr=Sr!==null?Sr.y:0;Ta.setTexture2D(ar,0),ea.activeTexture(vr.TEXTURE0),vr.copyTexSubImage2D(vr.TEXTURE_2D,Pr,0,0,la,Jr,Ar,Qr),ea.unbindTexture()},this.copyTextureToTexture=function(ar,Sr,Pr=null,br=null,Ar=0,Qr=0){let la,Jr,oa,xa,Ea,Da,da,Pa,$a,qa=ar.isCompressedTexture?ar.mipmaps[Qr]:ar.image;if(Pr!==null)la=Pr.max.x-Pr.min.x,Jr=Pr.max.y-Pr.min.y,oa=Pr.isBox3?Pr.max.z-Pr.min.z:1,xa=Pr.min.x,Ea=Pr.min.y,Da=Pr.isBox3?Pr.min.z:0;else{let Oa=Math.pow(2,-Ar);if(la=Math.floor(ar.width*Oa),Jr=Math.floor(ar.height*Oa),ar.isDataArrayTexture)oa=qa.depth;else if(ar.isData3DTexture)oa=Math.floor(qa.depth*Oa);else oa=1;xa=0,Ea=0,Da=0}if(br!==null)da=br.x,Pa=br.y,$a=br.z;else da=0,Pa=0,$a=0;let Wa=kr.convert(Sr.format),To=kr.convert(Sr.type),fa;if(Sr.isData3DTexture)Ta.setTexture3D(Sr,0),fa=vr.TEXTURE_3D;else if(Sr.isDataArrayTexture||Sr.isCompressedArrayTexture)Ta.setTexture2DArray(Sr,0),fa=vr.TEXTURE_2D_ARRAY;else Ta.setTexture2D(Sr,0),fa=vr.TEXTURE_2D;ea.activeTexture(vr.TEXTURE0),ea.pixelStorei(vr.UNPACK_FLIP_Y_WEBGL,Sr.flipY),ea.pixelStorei(vr.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Sr.premultiplyAlpha),ea.pixelStorei(vr.UNPACK_ALIGNMENT,Sr.unpackAlignment);let Po=ea.getParameter(vr.UNPACK_ROW_LENGTH),Ha=ea.getParameter(vr.UNPACK_IMAGE_HEIGHT),Fi=ea.getParameter(vr.UNPACK_SKIP_PIXELS),bo=ea.getParameter(vr.UNPACK_SKIP_ROWS),nl=ea.getParameter(vr.UNPACK_SKIP_IMAGES);ea.pixelStorei(vr.UNPACK_ROW_LENGTH,qa.width),ea.pixelStorei(vr.UNPACK_IMAGE_HEIGHT,qa.height),ea.pixelStorei(vr.UNPACK_SKIP_PIXELS,xa),ea.pixelStorei(vr.UNPACK_SKIP_ROWS,Ea),ea.pixelStorei(vr.UNPACK_SKIP_IMAGES,Da);let Mi=ar.isDataArrayTexture||ar.isData3DTexture,Oi=Sr.isDataArrayTexture||Sr.isData3DTexture;if(ar.isDepthTexture){let Oa=va.get(ar),xo=va.get(Sr),Zo=va.get(Oa.__renderTarget),Ya=va.get(xo.__renderTarget);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,Zo.__webglFramebuffer),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let uo=0;uo<oa;uo++){if(Mi)vr.framebufferTextureLayer(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,va.get(ar).__webglTexture,Ar,Da+uo),vr.framebufferTextureLayer(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,va.get(Sr).__webglTexture,Qr,$a+uo);vr.blitFramebuffer(xa,Ea,xa+la,Ea+Jr,da,Pa,da+la,Pa+Jr,vr.DEPTH_BUFFER_BIT,vr.NEAREST)}ea.bindFramebuffer(vr.READ_FRAMEBUFFER,null),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,null)}else if(Ar!==0||ar.isRenderTargetTexture||va.has(ar)){let Oa=va.get(ar),xo=va.get(Sr);ea.bindFramebuffer(vr.READ_FRAMEBUFFER,Cr),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,yr);for(let Zo=0;Zo<oa;Zo++){if(Mi)vr.framebufferTextureLayer(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,Oa.__webglTexture,Ar,Da+Zo);else vr.framebufferTexture2D(vr.READ_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,Oa.__webglTexture,Ar);if(Oi)vr.framebufferTextureLayer(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,xo.__webglTexture,Qr,$a+Zo);else vr.framebufferTexture2D(vr.DRAW_FRAMEBUFFER,vr.COLOR_ATTACHMENT0,vr.TEXTURE_2D,xo.__webglTexture,Qr);if(Ar!==0)vr.blitFramebuffer(xa,Ea,xa+la,Ea+Jr,da,Pa,da+la,Pa+Jr,vr.COLOR_BUFFER_BIT,vr.NEAREST);else if(Oi)vr.copyTexSubImage3D(fa,Qr,da,Pa,$a+Zo,xa,Ea,la,Jr);else vr.copyTexSubImage2D(fa,Qr,da,Pa,xa,Ea,la,Jr)}ea.bindFramebuffer(vr.READ_FRAMEBUFFER,null),ea.bindFramebuffer(vr.DRAW_FRAMEBUFFER,null)}else if(Oi)if(ar.isDataTexture||ar.isData3DTexture)vr.texSubImage3D(fa,Qr,da,Pa,$a,la,Jr,oa,Wa,To,qa.data);else if(Sr.isCompressedArrayTexture)vr.compressedTexSubImage3D(fa,Qr,da,Pa,$a,qa.width,qa.height,oa,Wa,qa.data);else vr.texSubImage3D(fa,Qr,da,Pa,$a,la,Jr,oa,Wa,To,qa);else if(ar.isDataTexture)vr.texSubImage2D(vr.TEXTURE_2D,Qr,da,Pa,la,Jr,Wa,To,qa.data);else if(ar.isCompressedTexture)vr.compressedTexSubImage2D(vr.TEXTURE_2D,Qr,da,Pa,qa.width,qa.height,Wa,qa.data);else vr.texSubImage2D(vr.TEXTURE_2D,Qr,da,Pa,la,Jr,Wa,To,qa);if(ea.pixelStorei(vr.UNPACK_ROW_LENGTH,Po),ea.pixelStorei(vr.UNPACK_IMAGE_HEIGHT,Ha),ea.pixelStorei(vr.UNPACK_SKIP_PIXELS,Fi),ea.pixelStorei(vr.UNPACK_SKIP_ROWS,bo),ea.pixelStorei(vr.UNPACK_SKIP_IMAGES,nl),Qr===0&&Sr.generateMipmaps===!0&&Sr.mipmapsAutoUpdate===!0)vr.generateMipmap(fa);ea.unbindTexture()},this.initRenderTarget=function(ar){if(va.get(ar).__webglFramebuffer===void 0)Ta.setupRenderTarget(ar)},this.initTexture=function(ar){if(ar.isCubeTexture)Ta.setTextureCube(ar,0);else if(ar.isData3DTexture)Ta.setTexture3D(ar,0);else if(ar.isDataArrayTexture||ar.isCompressedArrayTexture)Ta.setTexture2DArray(ar,0);else Ta.setTexture2D(ar,0);ea.unbindTexture()},this.resetState=function(){Or=0,Vr=0,wr=null,ea.reset(),Xr.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Be}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(k){this._outputColorSpace=k;let Te=this.getContext();Te.drawingBufferColorSpace=a._getDrawingBufferColorSpace(k),Te.unpackColorSpace=a._getUnpackColorSpace()}}var dl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Bu=([k,Te,se])=>{let We=document.createElementNS("http://www.w3.org/2000/svg",k);if(Object.keys(Te).forEach((Rt)=>{if(Te[Rt]!=null)We.setAttribute(Rt,String(Te[Rt]))}),se?.length)se.forEach((Rt)=>{let Oe=Bu(Rt);We.appendChild(Oe)});return We},Hu=(k,Te={})=>{let We={...dl,...Te};return Bu(["svg",We,k])};var ku=(...k)=>{let Te=new Set;for(let se of k){if(typeof se!=="string")continue;for(let We of se.split(/\s+/))if(We)Te.add(We)}return[...Te].join(" ")};var kl=(k)=>{if(k==null||typeof k!=="object")return!1;for(let Te in k)if(Object.prototype.hasOwnProperty.call(k,Te)&&(Te.startsWith("aria-")||Te==="role"||Te==="title")&&k[Te]!=null)return!0;return!1};var Gu=(k)=>{let Te="",se=!1;for(let We of k){if(We==="-"||We==="_"||We<=" "){se=Te.length>0;continue}if(Te.length===0)Te+=We.toLowerCase();else Te+=se?We.toUpperCase():We;se=!1}return Te};var zu=(k)=>{let Te=Gu(k);return Te.charAt(0).toUpperCase()+Te.slice(1)};var Qx=(k)=>Array.from(k.attributes).reduce((Te,se)=>(Te[se.name]=se.value,Te),{}),Vu=(k)=>{if(typeof k==="string")return k.split(" ").filter(Boolean);if(!k||!k.class)return[];if(k.class&&typeof k.class==="string")return k.class.split(" ").filter(Boolean);if(k.class&&Array.isArray(k.class))return k.class.filter(Boolean);return[]},Gl=(k,{nameAttr:Te,icons:se,attrs:We})=>{let Rt=k.getAttribute(Te);if(Rt==null)return;let Oe=zu(Rt),Bt=se[Oe];if(!Bt)return console.warn(`${k.outerHTML} icon name was not found in the provided icons object.`);let en=Qx(k),Kn=kl(en)||kl(We)?{}:{"aria-hidden":"true"},nr={...dl,"data-lucide":Rt,...Kn,...We,...en},ir=Vu(en),ur=Vu(We),Qn=ku("lucide",`lucide-${Rt}`,...ir,...ur);if(Qn)Object.assign(nr,{class:Qn});let er=Hu(Bt,nr);return k.parentNode?.replaceChild(er,k)};var zl=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var Vl=[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]];var Wl=[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4"}],["path",{d:"M9 14 4 9l5-5"}]];var Xl=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M4 20v-7a4 4 0 0 1 4-4h12"}]];var ql=[["path",{d:"M10 10 7 7"}],["path",{d:"m10 14-3 3"}],["path",{d:"m14 10 3-3"}],["path",{d:"m14 14 3 3"}],["path",{d:"M14.205 4.139a4 4 0 1 1 5.439 5.863"}],["path",{d:"M19.637 14a4 4 0 1 1-5.432 5.868"}],["path",{d:"M4.367 10a4 4 0 1 1 5.438-5.862"}],["path",{d:"M9.795 19.862a4 4 0 1 1-5.429-5.873"}],["rect",{x:"10",y:"8",width:"4",height:"8",rx:"1"}]];var Kl=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Yl=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var Zl=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var jl=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var $l=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Ql=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var cl=[["path",{d:"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"}],["circle",{cx:"16",cy:"5",r:"1",fill:"currentColor"}],["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}]];var Jl=[["path",{d:"M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8"}],["path",{d:"M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11"}],["path",{d:"M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988"}],["circle",{cx:"13",cy:"4",r:"1",fill:"currentColor"}]];var ef=[["path",{d:"m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8"}],["path",{d:"m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325"}],["path",{d:"m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12"}],["circle",{cx:"14",cy:"4",r:"1",fill:"currentColor"}]];var tf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var nf=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];var rf=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var af=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var of=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var ys=({icons:k={},nameAttr:Te="data-lucide",attrs:se={},root:We=document,inTemplates:Rt}={})=>{if(!Object.values(k).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof We>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(We.querySelectorAll(`[${Te}]`)).forEach((Bt)=>Gl(Bt,{nameAttr:Te,icons:k,attrs:se})),Rt)Array.from(We.querySelectorAll("template")).forEach((en)=>ys({icons:k,nameAttr:Te,attrs:se,root:en.content,inTemplates:Rt}));if(Te==="data-lucide"){let Bt=We.querySelectorAll("[icon-name]");if(Bt.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(Bt).forEach((en)=>Gl(en,{nameAttr:"icon-name",icons:k,attrs:se}))}};var sf={icons:{PersonWalking:ef,PersonRunning:Jl,PersonCycling:cl,Eye:Kl,Bus:Vl,Map:$l,Video:of,Play:tf,Pause:Ql,MapPin:jl,Landmark:Zl,Store:nf,Trees:rf,ArrowUp:zl,CornerUpLeft:Wl,CornerUpRight:Xl,Undo2:af,Flag:Yl,Drone:ql}};ys(sf);var Na=(k)=>document.querySelector(k),$i=[];addEventListener("error",(k)=>$i.push(k.message));addEventListener("unhandledrejection",(k)=>$i.push(String(k.reason)));var Ds=Na("#loading");var ga;try{let k=await fetch("city.json");if(!k.ok)throw Error("city.json "+k.status);ga=await k.json()}catch(k){throw Ds.classList.add("err"),Ds.textContent="โหลดแผนที่ไม่ได้: "+k.message,k}var Ns=376,jo=()=>{Ns=Ns+1831565813|0;let k=Math.imul(Ns^Ns>>>15,1|Ns);return k=k+Math.imul(k^k>>>7,61|k)^k,((k^k>>>14)>>>0)/4294967296},zo=(k)=>k[Math.floor(jo()*k.length)],di=(k)=>(k+1)*2654435761>>>0,Fa=Wn.clamp,Vo=(k)=>Math.atan2(Math.sin(k),Math.cos(k)),Go=ga.box,Wu=Math.max(...Go.map(Math.abs)),Qi=(k,Te,se=0)=>k>=Go[0]-se&&k<=Go[2]+se&&Te>=Go[1]-se&&Te<=Go[3]+se,Bi=Math.min(innerWidth,innerHeight)<700;function Xu(k,Te,se){let We=!1;for(let Rt=0,Oe=se.length-1;Rt<se.length;Oe=Rt++){let Bt=se[Rt],en=se[Oe];if(Bt[1]>Te!==en[1]>Te&&k<(en[0]-Bt[0])*(Te-Bt[1])/(en[1]-Bt[1])+Bt[0])We=!We}return We}var qu={type:"change"},ff={type:"start"},Yu={type:"end"},pl=new Xn,Ku=new O,Jx=Math.cos(70*Wn.DEG2RAD),mo=new e,yo=2*Math.PI,ka={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lf=0.000001;class uf extends Ms{constructor(k,Te=null){super(k,Te);if(this.state=ka.NONE,this.target=new e,this.cursor=new e,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:re.ROTATE,MIDDLE:re.DOLLY,RIGHT:re.PAN},this.touches={ONE:Xe.ROTATE,TWO:Xe.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new e,this._lastQuaternion=new U,this._lastTargetPosition=new e,this._quat=new U().setFromUnitVectors(k.up,new e(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ln,this._sphericalDelta=new ln,this._scale=1,this._panOffset=new e,this._rotateStart=new n,this._rotateEnd=new n,this._rotateDelta=new n,this._panStart=new n,this._panEnd=new n,this._panDelta=new n,this._dollyStart=new n,this._dollyEnd=new n,this._dollyDelta=new n,this._dollyDirection=new e,this._mouse=new n,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tg.bind(this),this._onPointerDown=eg.bind(this),this._onPointerUp=ng.bind(this),this._onContextMenu=fg.bind(this),this._onMouseWheel=og.bind(this),this._onKeyDown=ig.bind(this),this._onTouchStart=sg.bind(this),this._onTouchMove=lg.bind(this),this._onMouseDown=rg.bind(this),this._onMouseMove=ag.bind(this),this._interceptControlDown=ug.bind(this),this._interceptControlUp=dg.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(k){if(this._cursorStyle=k,k==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(k){super.connect(k),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=ka.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(k){k.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=k}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(qu),this.update(),this.state=ka.NONE}pan(k,Te){this._pan(k,Te),this.update()}dollyIn(k){this._dollyIn(k),this.update()}dollyOut(k){this._dollyOut(k),this.update()}rotateLeft(k){this._rotateLeft(k),this.update()}rotateUp(k){this._rotateUp(k),this.update()}update(k=null){let Te=this.object.position;if(mo.copy(Te).sub(this.target),mo.applyQuaternion(this._quat),this._spherical.setFromVector3(mo),this.autoRotate&&this.state===ka.NONE)this._rotateLeft(this._getAutoRotationAngle(k));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let se=this.minAzimuthAngle,We=this.maxAzimuthAngle;if(isFinite(se)&&isFinite(We)){if(se<-Math.PI)se+=yo;else if(se>Math.PI)se-=yo;if(We<-Math.PI)We+=yo;else if(We>Math.PI)We-=yo;if(se<=We)this._spherical.theta=Math.max(se,Math.min(We,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(se+We)/2?Math.max(se,this._spherical.theta):Math.min(We,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Rt=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Oe=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Rt=Oe!=this._spherical.radius}if(mo.setFromSpherical(this._spherical),mo.applyQuaternion(this._quatInverse),Te.copy(this.target).add(mo),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Oe=null;if(this.object.isPerspectiveCamera){let Bt=mo.length();Oe=this._clampDistance(Bt*this._scale);let en=Bt-Oe;this.object.position.addScaledVector(this._dollyDirection,en),this.object.updateMatrixWorld(),Rt=!!en}else if(this.object.isOrthographicCamera){let Bt=new e(this._mouse.x,this._mouse.y,0);Bt.unproject(this.object);let en=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Rt=en!==this.object.zoom;let Kn=new e(this._mouse.x,this._mouse.y,0);Kn.unproject(this.object),this.object.position.sub(Kn).add(Bt),this.object.updateMatrixWorld(),Oe=mo.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Oe!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Oe).add(this.object.position);else if(pl.origin.copy(this.object.position),pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pl.direction))<Jx)this.object.lookAt(this.target);else Ku.setFromNormalAndCoplanarPoint(this.object.up,this.target),pl.intersectPlane(Ku,this.target)}else if(this.object.isOrthographicCamera){let Oe=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Oe!==this.object.zoom)this.object.updateProjectionMatrix(),Rt=!0}if(this._scale=1,this._performCursorZoom=!1,Rt||this._lastPosition.distanceToSquared(this.object.position)>lf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lf||this._lastTargetPosition.distanceToSquared(this.target)>lf)return this.dispatchEvent(qu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(k){if(k!==null)return yo/60*this.autoRotateSpeed*k;else return yo/60/60*this.autoRotateSpeed}_getZoomScale(k){let Te=Math.abs(k*0.01);return Math.pow(0.95,this.zoomSpeed*Te)}_rotateLeft(k){this._sphericalDelta.theta-=k}_rotateUp(k){this._sphericalDelta.phi-=k}_panLeft(k,Te){mo.setFromMatrixColumn(Te,0),mo.multiplyScalar(-k),this._panOffset.add(mo)}_panUp(k,Te){if(this.screenSpacePanning===!0)mo.setFromMatrixColumn(Te,1);else mo.setFromMatrixColumn(Te,0),mo.crossVectors(this.object.up,mo);mo.multiplyScalar(k),this._panOffset.add(mo)}_pan(k,Te){let se=this.domElement;if(this.object.isPerspectiveCamera){let We=this.object.position;mo.copy(We).sub(this.target);let Rt=mo.length();Rt*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*k*Rt/se.clientHeight,this.object.matrix),this._panUp(2*Te*Rt/se.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(k*(this.object.right-this.object.left)/this.object.zoom/se.clientWidth,this.object.matrix),this._panUp(Te*(this.object.top-this.object.bottom)/this.object.zoom/se.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(k){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=k;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(k){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=k;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(k,Te){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let se=this.domElement.getBoundingClientRect(),We=k-se.left,Rt=Te-se.top,{width:Oe,height:Bt}=se;this._mouse.x=We/Oe*2-1,this._mouse.y=-(Rt/Bt)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(k){return Math.max(this.minDistance,Math.min(this.maxDistance,k))}_handleMouseDownRotate(k){this._rotateStart.set(k.clientX,k.clientY)}_handleMouseDownDolly(k){this._updateZoomParameters(k.clientX,k.clientY),this._dollyStart.set(k.clientX,k.clientY)}_handleMouseDownPan(k){this._panStart.set(k.clientX,k.clientY)}_handleMouseMoveRotate(k){this._rotateEnd.set(k.clientX,k.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(yo*this._rotateDelta.x/Te.clientHeight),this._rotateUp(yo*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(k){if(this._dollyEnd.set(k.clientX,k.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(k){this._panEnd.set(k.clientX,k.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(k){if(this._updateZoomParameters(k.clientX,k.clientY),k.deltaY<0)this._dollyIn(this._getZoomScale(k.deltaY));else if(k.deltaY>0)this._dollyOut(this._getZoomScale(k.deltaY));this.update()}_handleKeyDown(k){let Te=!1;switch(k.code){case this.keys.UP:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateUp(yo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Te=!0;break;case this.keys.BOTTOM:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateUp(-yo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Te=!0;break;case this.keys.LEFT:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateLeft(yo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Te=!0;break;case this.keys.RIGHT:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateLeft(-yo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Te=!0;break}if(Te)k.preventDefault(),this.update()}_handleTouchStartRotate(k){if(this._pointers.length===1)this._rotateStart.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),We=0.5*(k.pageY+Te.y);this._rotateStart.set(se,We)}}_handleTouchStartPan(k){if(this._pointers.length===1)this._panStart.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),We=0.5*(k.pageY+Te.y);this._panStart.set(se,We)}}_handleTouchStartDolly(k){let Te=this._getSecondPointerPosition(k),se=k.pageX-Te.x,We=k.pageY-Te.y,Rt=Math.sqrt(se*se+We*We);this._dollyStart.set(0,Rt)}_handleTouchStartDollyPan(k){if(this.enableZoom)this._handleTouchStartDolly(k);if(this.enablePan)this._handleTouchStartPan(k)}_handleTouchStartDollyRotate(k){if(this.enableZoom)this._handleTouchStartDolly(k);if(this.enableRotate)this._handleTouchStartRotate(k)}_handleTouchMoveRotate(k){if(this._pointers.length==1)this._rotateEnd.set(k.pageX,k.pageY);else{let se=this._getSecondPointerPosition(k),We=0.5*(k.pageX+se.x),Rt=0.5*(k.pageY+se.y);this._rotateEnd.set(We,Rt)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(yo*this._rotateDelta.x/Te.clientHeight),this._rotateUp(yo*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(k){if(this._pointers.length===1)this._panEnd.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),We=0.5*(k.pageY+Te.y);this._panEnd.set(se,We)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(k){let Te=this._getSecondPointerPosition(k),se=k.pageX-Te.x,We=k.pageY-Te.y,Rt=Math.sqrt(se*se+We*We);this._dollyEnd.set(0,Rt),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Oe=(k.pageX+Te.x)*0.5,Bt=(k.pageY+Te.y)*0.5;this._updateZoomParameters(Oe,Bt)}_handleTouchMoveDollyPan(k){if(this.enableZoom)this._handleTouchMoveDolly(k);if(this.enablePan)this._handleTouchMovePan(k)}_handleTouchMoveDollyRotate(k){if(this.enableZoom)this._handleTouchMoveDolly(k);if(this.enableRotate)this._handleTouchMoveRotate(k)}_addPointer(k){this._pointers.push(k.pointerId)}_removePointer(k){delete this._pointerPositions[k.pointerId];for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==k.pointerId){this._pointers.splice(Te,1);return}}_isTrackingPointer(k){for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==k.pointerId)return!0;return!1}_trackPointer(k){let Te=this._pointerPositions[k.pointerId];if(Te===void 0)Te=new n,this._pointerPositions[k.pointerId]=Te;Te.set(k.pageX,k.pageY)}_getSecondPointerPosition(k){let Te=k.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Te]}_customWheelEvent(k){let Te=k.deltaMode,se={clientX:k.clientX,clientY:k.clientY,deltaY:k.deltaY};switch(Te){case 1:se.deltaY*=16;break;case 2:se.deltaY*=100;break}if(k.ctrlKey&&!this._controlActive)se.deltaY*=10;return se}}function eg(k){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(k.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(k))return;if(this._addPointer(k),k.pointerType==="touch")this._onTouchStart(k);else this._onMouseDown(k);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function tg(k){if(this.enabled===!1)return;if(k.pointerType==="touch")this._onTouchMove(k);else this._onMouseMove(k)}function ng(k){switch(this._removePointer(k),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(k.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yu),this.state=ka.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Te=this._pointers[0],se=this._pointerPositions[Te];this._onTouchStart({pointerId:Te,pageX:se.x,pageY:se.y});break}}function rg(k){let Te;switch(k.button){case 0:Te=this.mouseButtons.LEFT;break;case 1:Te=this.mouseButtons.MIDDLE;break;case 2:Te=this.mouseButtons.RIGHT;break;default:Te=-1}switch(Te){case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(k),this.state=ka.DOLLY;break;case re.ROTATE:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(k),this.state=ka.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(k),this.state=ka.ROTATE}break;case re.PAN:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(k),this.state=ka.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(k),this.state=ka.PAN}break;default:this.state=ka.NONE}if(this.state!==ka.NONE)this.dispatchEvent(ff)}function ag(k){switch(this.state){case ka.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(k);break;case ka.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(k);break;case ka.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(k);break}}function og(k){if(this.enabled===!1||this.enableZoom===!1||this.state!==ka.NONE)return;k.preventDefault(),this.dispatchEvent(ff),this._handleMouseWheel(this._customWheelEvent(k)),this.dispatchEvent(Yu)}function ig(k){if(this.enabled===!1)return;this._handleKeyDown(k)}function sg(k){switch(this._trackPointer(k),this._pointers.length){case 1:switch(this.touches.ONE){case Xe.ROTATE:if(this.enableRotate===!1){this.state=ka.NONE;break}this._handleTouchStartRotate(k),this.state=ka.TOUCH_ROTATE;break;case Xe.PAN:if(this.enablePan===!1){this.state=ka.NONE;break}this._handleTouchStartPan(k),this.state=ka.TOUCH_PAN;break;default:this.state=ka.NONE}break;case 2:switch(this.touches.TWO){case Xe.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(k),this.state=ka.TOUCH_DOLLY_PAN;break;case Xe.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(k),this.state=ka.TOUCH_DOLLY_ROTATE;break;default:this.state=ka.NONE}break;default:this.state=ka.NONE}if(this.state!==ka.NONE)this.dispatchEvent(ff)}function lg(k){switch(this._trackPointer(k),this.state){case ka.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(k),this.update();break;case ka.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(k),this.update();break;case ka.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(k),this.update();break;case ka.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(k),this.update();break;default:this.state=ka.NONE}}function fg(k){if(this.enabled===!1)return;k.preventDefault()}function ug(k){if(k.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function dg(k){if(k.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class df extends V{constructor(k=document.createElement("div")){super();this.isCSS2DObject=!0,this.element=k,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new n(0.5,0.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(Te){if(Te.element&&Te.element instanceof Te.element.ownerDocument.defaultView.Element&&Te.element.parentNode!==null)Te.element.remove()})})}copy(k,Te){return super.copy(k,Te),this.element=k.element.cloneNode(!0),this.center=k.center,this.rotation2D=k.rotation2D,this}}var Ji=new e,Zu=new o,ju=new o,$u=new e,Qu=new e;class cf{constructor(k={}){let Te=this,se,We,Rt,Oe,Bt={objects:new WeakMap},en=k.element!==void 0?k.element:document.createElement("div");en.style.overflow="hidden",this.domElement=en,this.sortObjects=!0,this.getSize=function(){return{width:se,height:We}},this.render=function(er,sr){if(er.matrixWorldAutoUpdate===!0)er.updateMatrixWorld();if(sr.parent===null&&sr.matrixWorldAutoUpdate===!0)sr.updateMatrixWorld();if(Zu.copy(sr.matrixWorldInverse),ju.multiplyMatrices(sr.projectionMatrix,Zu),nr(er,er,sr),this.sortObjects)Qn(er)},this.setSize=function(er,sr){se=er,We=sr,Rt=se/2,Oe=We/2,en.style.width=er+"px",en.style.height=sr+"px"};function Kn(er){if(er.isCSS2DObject)er.element.style.display="none";for(let sr=0,cr=er.children.length;sr<cr;sr++)Kn(er.children[sr])}function nr(er,sr,cr){if(er.visible===!1){Kn(er);return}if(er.isCSS2DObject){Ji.setFromMatrixPosition(er.matrixWorld),Ji.applyMatrix4(ju);let tr=Ji.z>=-1&&Ji.z<=1&&er.layers.test(cr.layers)===!0,$n=er.element;if($n.style.display=tr===!0?"":"none",tr===!0){er.onBeforeRender(Te,sr,cr);let gr=100*er.center.x,pr=100*er.center.y;$n.style.transformOrigin=`${gr}% ${pr}%`;let xr=-er.rotation2D,_r=Ji.x*Rt+Rt,Vn=-Ji.y*Oe+Oe;if($n.style.transform=`translate(${-gr}%, ${-pr}%) translate(${_r}px, ${Vn}px) rotate(${xr}rad)`,$n.parentNode!==en)en.appendChild($n);er.onAfterRender(Te,sr,cr)}let fr={distanceToCameraSquared:ir(cr,er)};Bt.objects.set(er,fr)}for(let tr=0,$n=er.children.length;tr<$n;tr++)nr(er.children[tr],sr,cr)}function ir(er,sr){return $u.setFromMatrixPosition(er.matrixWorld),Qu.setFromMatrixPosition(sr.matrixWorld),$u.distanceToSquared(Qu)}function ur(er){let sr=[];return er.traverseVisible(function(cr){if(cr.isCSS2DObject)sr.push(cr)}),sr}function Qn(er){let sr=ur(er).sort(function(tr,$n){if(tr.renderOrder!==$n.renderOrder)return $n.renderOrder-tr.renderOrder;let fr=Bt.objects.get(tr).distanceToCameraSquared,gr=Bt.objects.get($n).distanceToCameraSquared;return fr-gr}),cr=sr.length;for(let tr=0,$n=sr.length;tr<$n;tr++)sr[tr].element.style.zIndex=cr-tr}}}var Ju=(k,Te,se)=>Promise.race([k,new Promise((We,Rt)=>setTimeout(()=>Rt(Error(`${se} did not answer in ${Te/1000} s`)),Te))]);async function ed(k,Te,se){let We="";if(Te!=="webgl")try{let Oe=navigator.gpu;if(!Oe)throw Error(Te==="webgpu"?"this browser has no WebGPU":"");if(!await Ju(Oe.requestAdapter(),8000,"WebGPU adapter"))throw Error("WebGPU gave no adapter");let{startWebGPU:Bt}=await ($f("e6tmyf3v"),import("./webgpu-e6tmyf3v.js")),en=await Bt(k,se,(Kn)=>Ju(Kn,8000,"WebGPU device"));return{renderer:en.renderer,draw:en.draw,canvas:k,kind:"webgpu",why:""}}catch(Oe){We=String(Oe?.message??Oe);let Bt=k.cloneNode(!1);k.replaceWith(Bt),k=Bt}let Rt=new Hl({canvas:k,antialias:!0});return{renderer:Rt,draw:(Oe,Bt)=>Rt.render(Oe,Bt),canvas:k,kind:"webgl",why:We}}var Is=Na("#stage"),oi=await ed(Na("#c"),new URLSearchParams(location.search).get("gpu"),(k)=>$i.push(k)),{renderer:ss,canvas:ii}=oi,td=3200000,nd=15.466666666666669;ss.shadowMap.enabled=!0;ss.shadowMap.type=Ye;var Ti=new cf;Ti.domElement.className="labels";Is.appendChild(Ti.domElement);var Ca=new Lt,rd=14937842;Ca.fog=new ls(rd,150,1500);var Qa=new D(55,1,0.2,9000),no=Qa.clone(),Ga=new uf(Qa,ii);Ga.enableDamping=!0;Ga.enablePan=!1;Ga.mouseButtons={LEFT:re.ROTATE,MIDDLE:re.DOLLY,RIGHT:re.ROTATE};Ca.add(new Ut(16777215,12174004,1.15));var No=new Ot(16773590,2.1),ad=new e(-0.55,1,0.4).normalize();No.castShadow=!0;No.shadow.mapSize.set(Bi?1024:2048,Bi?1024:2048);No.shadow.bias=-0.0004;No.shadow.normalBias=0.25;No.shadow.camera.near=10;No.shadow.camera.far=1400;Ca.add(No,No.target);var od=(()=>{let k=new ee(4200,24,14),Te=k.attributes.position,se=[],We=new r(7846126),Rt=new r(rd),Oe=new r;for(let en=0;en<Te.count;en++)Oe.copy(Rt).lerp(We,Math.pow(Fa(Te.getY(en)/4200,0,1),0.6)),se.push(Oe.r,Oe.g,Oe.b);k.setAttribute("color",new c(se,3));let Bt=new d(k,new T({vertexColors:!0,side:m,fog:!1,depthWrite:!1,depthTest:!1}));return Bt.renderOrder=-50,Bt.frustumCulled=!1,Ca.add(Bt),Bt})(),Hi=new d(new he(1,1).rotateX(-Math.PI/2),new rn({opacity:0.24,depthWrite:!1}));Hi.position.y=0.03;Hi.receiveShadow=!0;Hi.renderOrder=2;Ca.add(Hi);var id=new Map,go=[],ld=[],Qo=[],sd=(k)=>{let Te=k[0]+","+k[1],se=id.get(Te);if(!se)se={id:go.length,x:k[0],z:k[1],walk:[],car:[]},id.set(Te,se),go.push(se);return se},cg=(k)=>/_link$/.test(k)?8:/^(motorway|trunk|primary|secondary)/.test(k)?12:/^tertiary/.test(k)?10:6.5;{let k=ga.places.find((We)=>We.k==="ours"),Te=60,se=null;if(k){for(let We of ga.roads)if(We.f!==0)for(let Rt=0;Rt+1<We.p.length;Rt++){let[Oe,Bt]=We.p[Rt],en=We.p[Rt+1][0]-Oe,Kn=We.p[Rt+1][1]-Bt,nr=en*en+Kn*Kn;if(!nr)continue;let ir=Fa(((k.at[0]-Oe)*en+(k.at[1]-Bt)*Kn)/nr,0,1),ur=[Oe+en*ir,Bt+Kn*ir],Qn=Math.hypot(ur[0]-k.at[0],ur[1]-k.at[1]);if(Qn<Te)Te=Qn,se={p:We.p,i:Rt,q:ur}}}if(se&&Math.min(Math.hypot(se.q[0]-se.p[se.i][0],se.q[1]-se.p[se.i][1]),Math.hypot(se.q[0]-se.p[se.i+1][0],se.q[1]-se.p[se.i+1][1]))>3)se.p.splice(se.i+1,0,se.q)}for(let k of ga.roads){let Te=0;for(let se=0;se<k.p.length-1;se++){let We=sd(k.p[se]),Rt=sd(k.p[se+1]);if(We===Rt)continue;let Oe=Math.hypot(Rt.x-We.x,Rt.z-We.z),Bt=cg(k.k),en=Te;Te+=Oe;let Kn=(ur,Qn,er,sr)=>{let cr={id:Qo.length,a:ur,b:Qn,len:Oe,road:k,ux:(Qn.x-ur.x)/Oe,uz:(Qn.z-ur.z)/Oe,v:Bt,sa:er,sb:sr};return Qo.push(cr),cr},nr=Kn(We,Rt,en,Te),ir=Kn(Rt,We,Te,en);if(ld.push(nr),k.f!==0)We.walk.push(nr),Rt.walk.push(ir);if(k.c){if(We.car.push(nr),(Rt.inc||(Rt.inc=[])).push(nr),!k.one)Rt.car.push(ir),(We.inc||(We.inc=[])).push(ir);(We.nb||(We.nb=new Set)).add(Rt),(Rt.nb||(Rt.nb=new Set)).add(We)}}}var pg=40,$o=(k)=>Math.floor((k+Wu+200)/pg),fd=new Map,pf=(k,Te,se,We,Rt,Oe)=>{for(let Bt=$o(Math.min(Te,We));Bt<=$o(Math.max(Te,We));Bt++)for(let en=$o(Math.min(se,Rt));en<=$o(Math.max(se,Rt));en++){let Kn=Bt*1000+en,nr=k.get(Kn);if(!nr)k.set(Kn,nr=[]);nr.push(Oe)}};for(let k of ld)pf(fd,k.a.x,k.a.z,k.b.x,k.b.z,k);var si={seg:null,d:0,x:0,z:0};function za(k,Te,se,We,Rt){let Oe=1/0;si.seg=null;for(let Bt=$o(k-se);Bt<=$o(k+se);Bt++)for(let en=$o(Te-se);en<=$o(Te+se);en++){let Kn=fd.get(Bt*1000+en);if(!Kn)continue;for(let nr of Kn){if(We&&!We(nr))continue;let ir=Fa(((k-nr.a.x)*nr.ux+(Te-nr.a.z)*nr.uz)/nr.len,0,1),ur=nr.a.x+(nr.b.x-nr.a.x)*ir,Qn=nr.a.z+(nr.b.z-nr.a.z)*ir,er=Math.hypot(k-ur,Te-Qn),sr=Rt?Rt(nr,er):er;if(sr<Oe&&er<=se)Oe=sr,si.seg=nr,si.d=er,si.x=ur,si.z=Qn}}return si.seg?si:null}var ml=(k,Te)=>k.road.H?k.road.H*Math.sin(Math.PI*Fa(k.sa+(k.sb-k.sa)*Te,0,k.road.len)/k.road.len):0,mg=(k)=>k.road.b;function fs(k,Te){let se=za(k,Te,14,mg,(Rt,Oe)=>Oe-Rt.road.w/2);if(!se||se.d>se.seg.road.w/2+(se.seg.road.d?2.6:0.4))return 0;let We=se.seg;return ml(We,Fa(((k-We.a.x)*We.ux+(Te-We.a.z)*We.uz)/We.len,0,1))}{let k=go.reduce((se,We)=>We.walk.length&&Math.hypot(We.x,We.z)<Math.hypot(se.x,se.z)?We:se,{x:1e9,z:1e9}),Te=[k];k.main=!0;while(Te.length){let se=Te.pop();for(let We of se.walk)if(!We.b.main)We.b.main=!0,Te.push(We.b)}}var hl=go.filter((k)=>k.main),ci=go.filter((k)=>k.car.length),lo=(k)=>k.road.f!==0&&k.a.main;function Ro(k,Te){let se=za(k,Te,80,lo);if(se)return Math.hypot(se.seg.a.x-k,se.seg.a.z-Te)<Math.hypot(se.seg.b.x-k,se.seg.b.z-Te)?se.seg.a:se.seg.b;return hl.reduce((We,Rt)=>Math.hypot(Rt.x-k,Rt.z-Te)<Math.hypot(We.x-k,We.z-Te)?Rt:We)}function mf(k,Te,se){let We=go.length,Rt=new Float64Array(We).fill(1/0),Oe=Array(We).fill(null),Bt=[[0,k.id]],en=se==="car"?"car":"walk";Rt[k.id]=0;let Kn=(ur)=>{let Qn=Bt.push(ur)-1;while(Qn>0){let er=Qn-1>>1;if(Bt[er][0]<=Bt[Qn][0])break;[Bt[er],Bt[Qn]]=[Bt[Qn],Bt[er]],Qn=er}},nr=()=>{let ur=Bt[0],Qn=Bt.pop();if(Bt.length){Bt[0]=Qn;let er=0;for(;;){let sr=er,cr=2*er+1,tr=cr+1;if(cr<Bt.length&&Bt[cr][0]<Bt[sr][0])sr=cr;if(tr<Bt.length&&Bt[tr][0]<Bt[sr][0])sr=tr;if(sr===er)break;[Bt[sr],Bt[er]]=[Bt[er],Bt[sr]],er=sr}}return ur};while(Bt.length){let[ur,Qn]=nr();if(ur>Rt[Qn])continue;if(Qn===Te.id)break;for(let er of go[Qn][en]){let sr=ur+(se==="car"?er.len/er.v:er.len*(er.road.k==="steps"?se==="bike"?30:1.5:1));if(sr<Rt[er.b.id])Rt[er.b.id]=sr,Oe[er.b.id]=er,Kn([sr,er.b.id])}}if(!Oe[Te.id])return null;let ir=[];for(let ur=Oe[Te.id];ur;ur=Oe[ur.a.id])ir.push(ur);return ir.reverse()}var Jo=(k)=>k.reduce((Te,se)=>Te+se.len,0),ro=mf,xl=null,bi={kind:"js",bytes:0,why:""};try{let k=await fetch("engine.wasm");if(!k.ok)throw Error("engine.wasm "+k.status);let Te=await k.arrayBuffer(),{instance:se}=await WebAssembly.instantiate(Te,{}),We=se.exports,Rt={walk:0,bike:1,car:2},Oe=["walk","car"],Bt=Oe.map((ir)=>go.reduce((ur,Qn)=>ur+Qn[ir].length,0));if(!We.setup(go.length,Qo.length,Bt[0],Bt[1]))throw Error("no memory");let en=(ir,ur)=>new Int32Array(We.memory.buffer,ir,ur),Kn=(ir,ur)=>new Float64Array(We.memory.buffer,ir,ur);en(We.ptr(0,0),Qo.length).set(Qo.map((ir)=>ir.b.id)),en(We.ptr(1,0),Qo.length).set(Qo.map((ir)=>ir.a.id)),Oe.forEach((ir,ur)=>{let Qn=en(We.ptr(2,ur),go.length+1),er=en(We.ptr(3,ur),Bt[ur]),sr=0;go.forEach((cr,tr)=>{Qn[tr]=sr;for(let $n of cr[ir])er[sr++]=$n.id}),Qn[go.length]=sr});for(let ir in Rt)Kn(We.ptr(4,Rt[ir]),Qo.length).set(Qo.map((ur)=>ir==="car"?ur.len/ur.v:ur.len*(ur.road.k==="steps"?ir==="bike"?30:1.5:1)));let nr=en(We.ptr(5,0),go.length);xl=(ir,ur,Qn)=>{let er=We.route(ir.id,ur.id,Rt[Qn]);if(er<0)return null;let sr=Array(er);for(let cr=0;cr<er;cr++)sr[cr]=Qo[nr[cr]];return sr},ro=xl,bi.kind="wasm",bi.bytes=Te.byteLength}catch(k){bi.why=String(k.message||k)}var ia={view:"follow",tour:!0,speed:1,settle:0,car:null,drag:!1},Do=new Set,Lo={f:0,t:0,run:!1},Fr={stage:"off",rider:null,who:null,bus:null,path:null,cum:[],total:0,next:1,tag:null,steps:[]};var pi=/^(motorway|trunk|primary|secondary|tertiary)/,mi=3.1;for(let k of ga.roads){let Te=k.k.replace("_link",""),se=/_link$/.test(k.k);if(k.d){let We={primary:k.one?3:4,secondary:k.one?2:2,trunk:2,motorway:2},Rt=se?1:We[Te]||(k.one?1:2),Oe=k.lanes||Rt;k.L=Math.max(1,k.one?Oe:Math.floor(Oe/2)),k.w=Math.max((k.one?k.L:k.L*2)*mi,pi.test(Te)?7:5)}else k.w=k.k==="pedestrian"?5:k.k==="service"?4:2.4;if(k.b){k.len=0;for(let We=0;We<k.p.length-1;We++)k.len+=Math.hypot(k.p[We+1][0]-k.p[We][0],k.p[We+1][1]-k.p[We][1]);k.H=Math.min(1.7,k.len*0.07)}}var li=ga.roads.filter((k)=>k.d),Fs=ga.roads.filter((k)=>!k.d),hf=Fs.filter((k)=>k.k==="service");var Io=new o,hi=new U,Wo=new e(0,1,0),Eo=new e,xi=new e,ao=new e,ki=new e;var Bs=11,xf=4,Hs=[];{let k=go.filter((Bt)=>Bt.nb&&Bt.nb.size>2&&Bt.inc),Te=new Map(k.map((Bt)=>[Bt,Bt])),se=(Bt)=>{while(Te.get(Bt)!==Bt)Bt=Te.get(Bt);return Bt};for(let Bt of k)for(let en of Bt.car)if(en.len<34&&Te.has(en.b))Te.set(se(Bt),se(en.b));let We=ga.street.signal,Rt=We.map((Bt)=>{let en=null,Kn=32;for(let nr of k){let ir=Math.hypot(Bt[0]-nr.x,Bt[1]-nr.z);if(ir<Kn)Kn=ir,en=nr}return en});for(let Bt=0;Bt<We.length;Bt++)for(let en=Bt+1;en<We.length;en++)if(Rt[Bt]&&Rt[en]&&Math.hypot(We[Bt][0]-We[en][0],We[Bt][1]-We[en][1])<50)Te.set(se(Rt[Bt]),se(Rt[en]));let Oe=new Map;for(let Bt of k){let en=se(Bt);if(!Oe.has(en))Oe.set(en,{nodes:[],ph:[],ref:null,off:Oe.size*7.3%40,sig:!1,own:null,ownAt:0});Bt.box=Oe.get(en),Bt.box.nodes.push(Bt)}We.forEach((Bt,en)=>{if(Hs[en]=Rt[en]?Rt[en].box:null,Rt[en])Rt[en].box.sig=!0});for(let Bt of Oe.values())for(let en of Bt.nodes)for(let Kn of en.inc){if(Kn.a.box===Bt)continue;if(Bt.ref===null)Bt.ref=Math.atan2(Kn.ux,Kn.uz);if(Kn.ph=(Math.round(Vo(Math.atan2(Kn.ux,Kn.uz)-Bt.ref)/(Math.PI/2))%4+4)%4,!Bt.ph.includes(Kn.ph))Bt.ph.push(Kn.ph)}}function us(k,Te,se){if(k.ph.length<2)return"g";let We=(se/1000+k.off)%((Bs+xf)*k.ph.length),Rt=Math.floor(We/(Bs+xf)),Oe=We%(Bs+xf);return k.ph[Rt]!==Te||Oe>=Bs?"r":Oe>=Bs-2.5?"y":"g"}var gf={walk:1.5,run:4.2,bike:6.5},ks={skin:[15911328,14724222,13209442,16177080],shirt:[15026235,15775538,3116891,4161488,9329600,15895100,16777215,2071208],pants:[3096150,4868682,7032634,3038282,8030100],hair:[1907224,3089436,4863268,10132122]};function hg(k){let Te=new q,se=($n)=>new w({color:$n}),We=se(k.skin),Rt=se(k.shirt),Oe=se(k.pants),Bt=se(k.hair),en=se(2763306),Kn=($n,fr,gr,pr,xr)=>{let _r=new d($n,fr);return _r.position.set(gr,pr,xr),_r.castShadow=!0,_r},nr=new q,ir=new q;ir.position.y=0.86,nr.add(ir),Te.add(nr),ir.add(Kn(new Yn(0.23,0.4,4,10),Rt,0,0.28,0));let ur=new q;ur.position.set(0,0.88,0.02),ur.add(Kn(new ee(0.28,16,12),We,0,0,0),Kn(new ee(0.295,16,10,0,Math.PI*2,0,Math.PI*0.52),Bt,0,0.02,-0.03));for(let $n of[-0.1,0.1])ur.add(Kn(new ee(0.04,8,6),en,$n,0,0.255));if(k.cap)ur.add(Kn(new H(0.3,0.3,0.1,14),Rt,0,0.2,0),Kn(new _(0.36,0.04,0.24),Rt,0,0.16,0.3));if(k.bag)ir.add(Kn(new _(0.34,0.42,0.18),se(k.bag),0,0.3,-0.27));ir.add(ur);let Qn=($n,fr,gr,pr,xr,_r)=>{let Vn=new q;if(Vn.position.set($n,fr,0),Vn.add(Kn(new Yn(pr,gr,3,8),xr,0,-gr/2-pr*0.4,0)),_r)Vn.add(Kn(new _(0.15,0.1,0.28),en,0,-gr-pr-0.08,0.06));else Vn.add(Kn(new ee(pr*1.15,8,6),We,0,-gr-pr,0));return Vn},er=Qn(-0.12,0.84,0.62,0.095,Oe,!0),sr=Qn(0.12,0.84,0.62,0.095,Oe,!0),cr=Qn(-0.32,0.5,0.4,0.07,Rt),tr=Qn(0.32,0.5,0.4,0.07,Rt);return nr.add(er,sr),ir.add(cr,tr),Te.scale.setScalar(1.2),{g:Te,body:nr,upper:ir,head:ur,legL:er,legR:sr,armL:cr,armR:tr}}function xg(k){let Te=new q,se=(Kn)=>new w({color:Kn}),We=se(k),Rt=se(2236962),Oe=(Kn,nr,ir,ur)=>{let Qn=new e(...Kn),er=new e(...nr),sr=new d(new H(ir,ir,Qn.distanceTo(er),6),ur);sr.position.copy(Qn).add(er).multiplyScalar(0.5),sr.quaternion.setFromUnitVectors(Wo,er.clone().sub(Qn).normalize()),sr.castShadow=!0,Te.add(sr)},Bt=[0.56,-0.56].map((Kn)=>{let nr=new q;nr.position.set(0,0.36,Kn);let ir=new d(new hs(0.33,0.035,6,20).rotateY(Math.PI/2),Rt);return ir.castShadow=!0,nr.add(ir,new d(new _(0.02,0.62,0.03),We),new d(new _(0.02,0.03,0.62),We)),Te.add(nr),nr});Oe([0,0.36,-0.56],[0,0.95,-0.22],0.03,We),Oe([0,0.95,-0.22],[0,0.98,0.42],0.03,We),Oe([0,0.45,0.02],[0,0.95,-0.22],0.03,We),Oe([0,0.45,0.02],[0,0.98,0.42],0.03,We),Oe([0,0.36,-0.56],[0,0.45,0.02],0.03,We),Oe([0,0.36,0.56],[0,1.12,0.4],0.03,We),Oe([-0.26,1.12,0.4],[0.26,1.12,0.4],0.025,Rt);let en=new d(new _(0.16,0.06,0.3),Rt);return en.position.set(0,1,-0.24),Te.add(en),Te.scale.setScalar(1.2),{g:Te,wheels:Bt}}var Fo=[];function _f(k,Te,se){let We={skin:ks.skin[di(se)%4],shirt:ks.shirt[se%8],pants:ks.pants[di(se+3)%5],hair:ks.hair[di(se+7)%4],cap:se%3===1,bag:se%4===0?3497114:0},Rt={id:se,x:k.x,z:k.z,ang:jo()*6.28,mode:Te,v:0,node:k,path:null,i:0,auto:!0,wait:0,ph:jo()*6,dist:0,jit:(jo()-0.5)*1.2,goal:null,person:hg(We),bike:xg(ks.shirt[(se+3)%8])};return Rt.grp=new q,Rt.grp.add(Rt.person.g,Rt.bike.g),Ca.add(Rt.grp),Fo.push(Rt),Rt}function ud(k,Te){let{person:se,v:We}=k,Rt=k.mode==="bike",Oe=1-Math.exp(-Te*10);k.bike.g.visible=Rt;let Bt=0,en=0,Kn=0,nr=0,ir=0,ur=0;if(Rt){k.ph+=We*Te*1.5,Bt=0.5,ir=-1,Kn=0.5,ur=-1.05;for(let er of k.bike.wheels)er.rotation.x+=We*Te/0.4}else if(We>0.1){let er=We>2.6;k.ph+=We*Te*(er?2.3:4.1),Bt=er?0.95:0.55,en=er?1:0.5,Kn=er?0.2:0.03,nr=er?0.09:0.035,ur=er?-0.25:0}let Qn=Math.sin(k.ph);se.legL.rotation.x+=(ir+Qn*Bt-se.legL.rotation.x)*Oe,se.legR.rotation.x+=(ir-Qn*Bt-se.legR.rotation.x)*Oe,se.armL.rotation.x+=(ur-Qn*en-se.armL.rotation.x)*Oe,se.armR.rotation.x+=(ur+Qn*en-se.armR.rotation.x)*Oe,se.upper.rotation.x+=(Kn-se.upper.rotation.x)*Oe,se.head.rotation.x=-se.upper.rotation.x*0.8,se.body.position.y+=((Rt?0.2:Math.abs(Qn)*nr)-se.body.position.y)*Oe,se.body.position.z+=((Rt?-0.2:0)-se.body.position.z)*Oe,k.y=fs(k.x,k.z),k.grp.position.set(k.x,k.y,k.z),k.grp.rotation.y=k.ang}function ps(k,Te=!1){let se=k[0].index!==null,We=new Set(Object.keys(k[0].attributes)),Rt=new Set(Object.keys(k[0].morphAttributes)),Oe={},Bt={},en=k[0].morphTargetsRelative,Kn=new b;Kn.morphTargetsRelative=en;let nr=0;for(let ir=0;ir<k.length;++ir){let ur=k[ir],Qn=0,er=0;if(se!==(ur.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let sr in ur.attributes){if(!We.has(sr))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+'. All geometries must have compatible attributes; make sure "'+sr+'" attribute exists among all geometries, or in none of them.'),null;if(Oe[sr]===void 0)Oe[sr]=[];Oe[sr].push(ur.attributes[sr]),Qn++}if(Qn!==We.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". Make sure all geometries have the same number of attributes."),null;if(en!==ur.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let sr in ur.morphAttributes){if(!Rt.has(sr))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+".  .morphAttributes must be consistent throughout all geometries."),null;if(ur.morphAttributes[sr].length!==k[0].morphAttributes[sr].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+'. All geometries must have the same number of morph targets for the "'+sr+'" morph attribute.'),null;if(Bt[sr]===void 0)Bt[sr]=[];Bt[sr].push(ur.morphAttributes[sr]),er++}if(er!==Rt.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". Make sure all geometries have the same number of morph attributes."),null;if(Te){let sr;if(se)sr=ur.index.count;else if(ur.attributes.position!==void 0)sr=ur.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+ir+". The geometry must have either an index or a position attribute"),null;Kn.addGroup(nr,sr,ir),nr+=sr}}if(se){let ir=0,ur=[];for(let Qn=0;Qn<k.length;++Qn){let er=k[Qn].index;for(let sr=0;sr<er.count;++sr)ur.push(er.getX(sr)+ir);ir+=k[Qn].attributes.position.count}Kn.setIndex(ur)}for(let ir in Oe){let ur=dd(Oe[ir]);if(!ur)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+ir+" attribute."),null;Kn.setAttribute(ir,ur)}for(let ir in Bt){let ur=Bt[ir][0].length;if(ur===0)continue;Kn.morphAttributes=Kn.morphAttributes||{},Kn.morphAttributes[ir]=[];for(let Qn=0;Qn<ur;++Qn){let er=[];for(let cr=0;cr<Bt[ir].length;++cr)er.push(Bt[ir][cr][Qn]);let sr=dd(er);if(!sr)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+ir+" morphAttribute."),null;Kn.morphAttributes[ir].push(sr)}}return Kn}function dd(k){let Te,se,We,Rt=-1,Oe=0;for(let nr=0;nr<k.length;++nr){let ir=k[nr];if(Te===void 0)Te=ir.array.constructor;if(Te!==ir.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(se===void 0)se=ir.itemSize;if(se!==ir.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(We===void 0)We=ir.normalized;if(We!==ir.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let ur=ir.isInterleavedBufferAttribute?f:ir.gpuType;if(Rt===-1)Rt=ur;if(Rt!==ur)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Oe+=ir.count*se}let Bt=new Te(Oe),en=new X(Bt,se,We),Kn=0;for(let nr=0;nr<k.length;++nr){let ir=k[nr];if(ir.isInterleavedBufferAttribute){let ur=Kn/se;for(let Qn=0,er=ir.count;Qn<er;Qn++)for(let sr=0;sr<se;sr++){let cr=ir.getComponent(Qn,sr);en.setComponent(Qn+ur,sr,cr)}}else Bt.set(ir.array,Kn);Kn+=ir.count*se}if(Rt!==void 0)en.gpuType=Rt;return en}var gg=new Float64Array(1),CM=new Int32Array(gg.buffer);var gi=(k,Te,se,We)=>{k=k.index?k.toNonIndexed():k,k.deleteAttribute("uv");let Rt=k.attributes.position.count,Oe=new Float32Array(Rt*3);for(let Bt=0;Bt<Rt;Bt++)Oe[Bt*3]=Te,Oe[Bt*3+1]=se,Oe[Bt*3+2]=We;return k.setAttribute("color",new X(Oe,3)),k},oo=(k,Te,se,We,Rt,Oe,Bt)=>gi(new _(k,Te,se).translate(We,Rt,Oe),...Bt),Sf=(k,Te,se)=>k.flatMap((We)=>[se,-se].map((Rt)=>gi(new H(Te,Te,0.35,12).rotateX(Math.PI/2).translate(We,Te,Rt),0.07,0.07,0.07))),ms=[1,1,1],fi=[0.1,0.14,0.13],_g=[0.8,0.82,0.8],gl=[1,1,0.8],_l=[0.9,0.1,0.1],Sl=(k,Te=1)=>ps(k).rotateY(-Math.PI/2).scale(Te,Te,Te),cd=()=>Sl([oo(1.7,2,2.2,2.7,1.6,0,ms),oo(0.1,0.8,1.9,3.56,2.1,0,fi),oo(1,0.7,2.24,2.9,2.1,0,fi),oo(5,2.3,2.3,-0.8,2.15,0,_g),oo(6.8,0.3,1.8,0,0.75,0,fi),oo(0.08,0.25,1.9,3.57,0.95,0,gl),oo(0.08,0.25,1.9,-3.32,0.95,0,_l),...Sf([2.5,-1.4,-2.4],0.5,1)]),pd=()=>Sl([oo(9,2.5,2.4,0,1.75,0,ms),oo(8.3,0.85,2.44,-0.1,2.25,0,fi),oo(0.1,1.3,2.1,4.48,2.05,0,fi),oo(0.08,0.25,2,4.52,0.85,0,gl),oo(0.08,0.3,2,-4.52,0.95,0,_l),...Sf([3,-2.8],0.5,1.05)]),md=()=>Sl([oo(4.8,0.65,1.8,0,0.75,0,ms),oo(1.3,0.75,1.65,0.85,1.4,0,ms),oo(0.08,0.55,1.5,1.5,1.45,0,fi),oo(1,0.45,1.68,0.85,1.5,0,fi),oo(2.7,0.14,1.85,-1.1,2.2,0,ms),oo(2.5,0.5,1.7,-1.1,1.35,0,[0.85,0.8,0.7]),...[[0.15,0.85],[0.15,-0.85],[-2.35,0.85],[-2.35,-0.85]].map(([k,Te])=>oo(0.09,1.1,0.09,k,1.65,Te,ms)),oo(0.08,0.2,1.5,2.42,0.8,0,gl),oo(0.08,0.2,1.5,-2.42,0.8,0,_l),...Sf([1.5,-1.5],0.4,0.85)]);function hd(){let k=new ze;return[[-2.25,0.3],[2.25,0.3],[2.3,0.8],[1.45,0.98],[0.65,1.5],[-1.15,1.5],[-1.95,1.02],[-2.3,0.92]].forEach((Te,se)=>se?k.lineTo(Te[0],Te[1]):k.moveTo(Te[0],Te[1])),Sl([gi(new cs(k,{depth:1.8,bevelEnabled:!1}).translate(0,0,-0.9),1,1,1),gi(new _(1.7,0.4,1.86).translate(-0.25,1.2,0),...fi),gi(new _(0.75,0.05,1.6).rotateZ(-0.58).translate(1.06,1.25,0),...fi),gi(new _(0.85,0.05,1.6).rotateZ(0.54).translate(-1.56,1.27,0),...fi),gi(new _(0.08,0.2,1.5).translate(2.29,0.66,0),...gl),gi(new _(0.08,0.18,1.5).translate(-2.29,0.8,0),..._l),...[[1.4,0.9],[1.4,-0.9],[-1.4,0.9],[-1.4,-0.9]].map(([Te,se])=>gi(new H(0.37,0.37,0.3,14).rotateX(Math.PI/2).translate(Te,0.37,se),0.07,0.07,0.07))])}var Ed=Bi?22:40,Ja=[],Ai={car:{n:"รถเก๋ง",geo:hd,share:0.6,len:4.6,half:0.95},truck:{n:"รถบรรทุก",geo:cd,share:0.12,len:7,half:1.2,paint:[16777215,4161464,14725692,5934938]},bus:{n:"รถเมล์",geo:pd,share:0.1,len:9.1,half:1.25,paint:[15722450,8369109,15234874]},songthaew:{n:"รถสองแถว",geo:md,share:0.18,len:4.9,half:0.95,paint:[13120043]}},xd=Object.values(Ai).flatMap((k)=>Array(Math.round(k.share*50)).fill(k)),Sg=(k)=>xd[k*17%xd.length];for(let k of Object.values(Ai))k.used=0,k.mesh=new ke(k.geo(),new w({vertexColors:!0}),Ed),k.mesh.frustumCulled=!1,k.mesh.castShadow=!0,Ca.add(k.mesh);var vg=[16777215,14673121,4872786,13191754,4161464,15722450,10725798,14725692],Ws=(k,Te)=>k.road.one?((k.road.L-1)/2-Te)*mi:(k.road.L-0.5-Te)*mi,Md=ci.filter((k)=>!Qi(k.x,k.z,-40)),gd=Md.filter((k)=>k.car.length),_d=Md.filter((k)=>k.inc);function Td(k){for(let Te=0;Te<6;Te++){let se=ro(k.node,zo(_d.length?_d:ci),"car");if(se&&se.length>1){k.path=se,k.i=0,k.d=0;return}}k.node=zo(ci),k.path=null}var Gi=(k)=>{let Te=k.path[k.i],se=k.d/Te.len;k.ux=Te.ux,k.uz=Te.uz,k.ix=Te.a.x+(Te.b.x-Te.a.x)*se+Te.uz*k.off,k.iz=Te.a.z+(Te.b.z-Te.a.z)*se-Te.ux*k.off};for(let k=0;k<Ed;k++){let Te={id:k,node:zo(ci),k:0.7+jo()*0.5,x:0,z:0,ang:0,v:0,lane:0,off:0,path:null,kind:Sg(k),still:0,pushUntil:0,laneAt:0};Te.slot=Te.kind.used++,Te.kind.mesh.setColorAt(Te.slot,new r(zo(Te.kind.paint||vg)));for(let se=0;se<30;se++){if(Te.node=zo(ci),Td(Te),!Te.path)continue;if(Te.d=jo()*Te.path[0].len,Te.off=Ws(Te.path[0],0),Gi(Te),Te.x=Te.ix,Te.z=Te.iz,Te.ang=Math.atan2(Te.ux,Te.uz),Ja.every((We)=>Math.hypot(We.x-Te.x,We.z-Te.z)>16))break}Ja.push(Te)}for(let k of Object.values(Ai))k.mesh.count=k.used;var fo={overtakes:0,laneChanges:0,hits:0,hitPairs:new Set,seconds:0,forced:0,respawns:0,backups:0,trips:0,jams:[],walls:[],log:[],walkSteps:0,inWall:0};function Sd(k,Te,se,We){for(let Rt of Ja){if(Rt===k||!Rt.path)continue;let Oe=Rt.x-k.x,Bt=Rt.z-k.z,en=Oe*k.ux+Bt*k.uz;if(en<-se||en>We)continue;if(Math.abs(Oe*k.uz-Bt*k.ux-Te)<2.3)return!1}return!0}var Eg=0;function Mg(k,Te,se){if(k.id>Te.id)[k,Te]=[Te,k];let We=Te.x-k.x,Rt=Te.z-k.z;return Math.abs(k.ux*Te.ux+k.uz*Te.uz)>0.7?Math.abs(We*k.ux+Rt*k.uz)<(k.kind.len+Te.kind.len)/2-0.3+se&&Math.abs(We*k.uz-Rt*k.ux)<k.kind.half+Te.kind.half-0.25+se:Math.hypot(We,Rt)<2.1+se}function Tg(k,Te){let se=Te.x-k.x,We=Te.z-k.z,Rt=k.kind.len/2-0.25,Oe=k.kind.half-0.2,Bt=Te.kind.len/2-0.25,en=Te.kind.half-0.2,Kn=Math.abs(k.ux*Te.ux+k.uz*Te.uz),nr=Math.abs(k.ux*Te.uz-k.uz*Te.ux);return Math.abs(se*k.ux+We*k.uz)<Rt+Bt*Kn+en*nr&&Math.abs(se*k.uz-We*k.ux)<Oe+Bt*nr+en*Kn&&Math.abs(se*Te.ux+We*Te.uz)<Bt+Rt*Kn+Oe*nr&&Math.abs(se*Te.uz-We*Te.ux)<en+Rt*nr+Oe*Kn}var bd=(k,Te)=>Mg(k,Te,0.15)||Tg(k,Te);function vf(k){for(let Te of Ja)if(Te!==k&&Te.path&&Math.abs(Te.x-k.x)<=14&&Math.abs(Te.z-k.z)<=14&&bd(k,Te))return Te;return null}var _i=["path","i","d","off","x","z","ix","iz","ux","uz","lane","node","ang","y","passing"],Xo={},Gs={};function Ef(k){for(let Te=0;Te<40;Te++){if(k.node=zo(gd.length?gd:ci),k.path=null,Td(k),!k.path)continue;if(k.lane=0,k.off=Ws(k.path[0],0),k.d=Math.min(1,k.path[0].len/2),Gi(k),k.x=k.ix,k.z=k.iz,k.ang=Math.atan2(k.ux,k.uz),k.v=0,k.passing=null,k.backing=0,k.giveT=0,k.jam=!1,k.stuckT=0,k.odoMark=k.odo||0,Ja.every((se)=>se===k||!se.path||Math.hypot(se.x-k.x,se.z-k.z)>25))return!0}return!1}var Vs=new Map,vl=new Map,zs=9,bg=9;function vd(k,Te,se){for(let We=Te+1,Rt=0;We<k.path.length&&Rt<60;Rt+=k.path[We].len,We++){if(k.path[We].a.box!==se)break;let Oe=k.path[We].b.box===se,Bt=Vs.get(k.path[We]);if(Bt){for(let en of Bt)if(en!==k&&en.v<0.6&&(Oe||en.d<12+k.kind.len))return!1}}return!0}function Mf(k,Te){Eg=Te;let se=(Oe,Bt)=>Oe.sig?us(Oe,Bt.ph,Te)!=="r":Oe.own===Bt;Vs.clear(),vl.clear();let We=(Oe,Bt,en)=>{let Kn=vl.get(Oe);if(Kn)Kn.push([Bt,en]);else vl.set(Oe,[[Bt,en]])};for(let Oe of Ja){if(!Oe.path)continue;let Bt=Oe.path[Oe.i],en=Vs.get(Bt);if(en)en.push(Oe);else Vs.set(Bt,[Oe]);let Kn=Bt.a.box;if(Kn&&(Bt.b.box===Kn||Oe.d<bg)){let nr=Oe.i-1;while(nr>=0&&Oe.path[nr].a.box===Kn)nr--;if(nr>=0)We(Kn,Oe.path[nr],-1)}for(let nr=Oe.i,ir=Bt.len-Oe.d;nr<Oe.path.length&&ir<zs+2+Oe.v*1.4;nr++,ir+=nr<Oe.path.length?Oe.path[nr].len:0){let ur=Oe.path[nr].b.box;if(ur&&Oe.path[nr].a.box!==ur&&vd(Oe,nr,ur))We(ur,Oe.path[nr],ir)}}for(let[Oe,Bt]of vl){if(Oe.sig)continue;if(Oe.own&&Bt.some((nr)=>nr[0]===Oe.own&&nr[1]<zs+3)&&!(Te-Oe.ownAt>14000&&Bt.some((nr)=>nr[0]!==Oe.own)&&!Bt.some((nr)=>nr[0]===Oe.own&&nr[1]<4)))continue;let en=Oe.own,Kn=null;for(let nr of Bt)if((!Kn||nr[1]<Kn[1])&&(nr[0]!==en||Bt.every((ir)=>ir[0]===en)))Kn=nr;Oe.own=Kn[0],Oe.ownAt=Te}for(let Oe of Ja){if(!Oe.path){if(!Ef(Oe)){Oe.path=null,Oe.kind.mesh.setMatrixAt(Oe.slot,Io.makeScale(0,0,0));continue}}for(let fr of _i)Xo[fr]=Oe[fr];if(Oe.odo=Oe.odo||0,Oe.odo-(Oe.odoMark||0)>8)Oe.odoMark=Oe.odo,Oe.stuckT=0,Oe.jamSeen=!1;else if(!(Oe.holdUntil>Te)&&!(Oe.why&&Oe.why.includes("red")&&!Oe.why.includes("boxfull")))Oe.stuckT=(Oe.stuckT||0)+k;if(Oe.jam)Oe.jamSeen=!0;if(Oe.jamT=Oe.jam?(Oe.jamT||0)+k:0,!(Oe.backing>0)&&Oe.jamT>3&&Oe.jamBy&&Oe.jamBy.path){let fr=!1,gr=Oe.id;for(let pr=Oe.jamBy,xr=0;pr&&pr.jam&&xr<6;pr=pr.jamBy,xr++){if(pr===Oe){fr=!0;break}gr=Math.max(gr,pr.id)}if(fr&&gr===Oe.id||Oe.jamT>18)Oe.backing=7,Oe.giveWay=Oe.jamBy,Oe.giveT=6,Oe.jamT=0,Oe.passing=null,fo.backups++}if(Oe.backing>0){let fr=Math.min(2*k,Oe.backing);Oe.backing-=fr,Oe.d-=fr,Oe.v=0,Oe.jam=!1,Oe.still=0;while(Oe.d<0&&Oe.i>0)Oe.i--,Oe.d+=Oe.path[Oe.i].len;if(Oe.d<0)Oe.d=0,Oe.backing=0;Gi(Oe);{let pr=Oe.ix-Oe.x,xr=Oe.iz-Oe.z,_r=Math.hypot(pr,xr),Vn=Math.min(_r,fr*1.5+0.5*k);if(_r>0.000001)Oe.x+=pr/_r*Vn,Oe.z+=xr/_r*Vn}if(vf(Oe)){for(let pr of _i)Oe[pr]=Xo[pr];Oe.backing=0}let gr=Oe.path[Oe.i];Oe.y=ml(gr,Oe.d/gr.len),Io.compose(Eo.set(Oe.x,Oe.y,Oe.z),hi.setFromAxisAngle(Wo,Oe.ang),xi.setScalar(1.08)),Oe.kind.mesh.setMatrixAt(Oe.slot,Io);continue}if(Oe.giveT>0)Oe.giveT-=k;let Bt=Oe.path[Oe.i],en=Bt.v*Oe.k,Kn=9+Oe.v*2.2,nr=en,ir=null,ur=1e9,Qn=!1;for(let fr of Ja){if(fr===Oe||!fr.path)continue;let gr=fr.x-Oe.x,pr=fr.z-Oe.z,xr=gr*Oe.ux+pr*Oe.uz;if(Math.abs(gr)<34&&Math.abs(pr)<34){let Tr=Oe.ux*fr.ux+Oe.uz*fr.uz>0.5;if(fr.v>0.5&&(Tr?xr>0&&Math.abs(gr*Oe.uz-pr*Oe.ux)>=1.9:Oe.id>fr.id)&&fr.yieldTo!==Oe)for(let Rr=0.3,Lr=Math.abs(Oe.ux*fr.ux+Oe.uz*fr.uz)<0.6;Rr<=3;Rr+=0.3){let Cr=Math.max(Oe.v,3)*Rr,yr=fr.v*Rr,Or=gr+fr.ux*yr-Oe.ux*Cr,Vr=pr+fr.uz*yr-Oe.uz*Cr;if(Lr?Math.hypot(Or,Vr)<4.6:Math.abs(Or*Oe.uz-Vr*Oe.ux)<Oe.kind.half+fr.kind.half+0.3&&Math.abs(Or*Oe.ux+Vr*Oe.uz)<(Oe.kind.len+fr.kind.len)/2+1){Qn=!0,Oe.yieldTo=fr;break}}}{let Tr=Math.abs(gr*Oe.uz-pr*Oe.ux),Ur=(Oe.kind.len+fr.kind.len)/2+2;if((Oe.merging||fr.merging)&&Oe.ux*fr.ux+Oe.uz*fr.uz>0.5&&Tr>=1.2&&Tr<4.2&&Math.abs(xr)<Ur&&(xr>0.05||xr>-0.05&&Oe.id>fr.id))nr=Math.min(nr,Math.max(0,fr.v-2.5)),Oe.held=!0}if(xr<=0||xr>Kn+8)continue;let _r=Math.abs(gr*Oe.uz-pr*Oe.ux),Vn=xr-(Oe.kind.len+fr.kind.len)/2;if(Oe.ux*fr.ux+Oe.uz*fr.uz>0.5){if(_r<1.9&&Vn<ur&&xr<Kn+fr.kind.len/2)ir=fr,ur=Vn}else if(fr.v>0.5&&Vn<5&&_r<2.4&&!(fr.yieldTo===Oe&&Oe.id<fr.id))Qn=!0,Oe.yieldTo=fr}if(!Qn)Oe.yieldTo=null;for(let fr=0,gr=-Oe.d;fr<3&&Oe.i+fr<Oe.path.length&&gr<Kn+6;gr+=Oe.path[Oe.i+fr].len,fr++){let pr=Vs.get(Oe.path[Oe.i+fr]);if(!pr)continue;for(let xr of pr){if(xr===Oe||fr===0&&xr.d<=Oe.d)continue;if(Math.abs(xr.lane-Oe.lane)>0&&fr===0&&Math.abs(xr.off-Oe.off)>2)continue;let _r=gr+xr.d-(Oe.kind.len+xr.kind.len)/2;if(_r<ur&&_r<Kn)ir=xr,ur=_r}}{let fr=Oe.path[Oe.i+1];if(fr&&Bt.len-Oe.d<45&&Oe.lane>fr.road.L-1)Oe.lane=fr.road.L-1}if(ir){let fr=ir.v<en-0.8,gr=Bt.road.L;if(fr&&gr>1&&Oe.lane<gr-1&&Te-Oe.laneAt>2500&&Sd(Oe,-mi,8,Kn+6))Oe.lane++,Oe.laneAt=Te,Oe.passing=ir,fo.laneChanges++;else nr=Math.min(nr,ur<2.5?0:ir.v+(ur-5)*0.7)}else if(Oe.lane>0&&Te-Oe.laneAt>4000&&Sd(Oe,mi,9,22))Oe.lane--,Oe.laneAt=Te,fo.laneChanges++;if(Oe.passing){let fr=Oe.passing;if((fr.x-Oe.x)*Oe.ux+(fr.z-Oe.z)*Oe.uz<-(Oe.kind.len+fr.kind.len)/2)fo.overtakes++,Oe.passing=null;else if(Te-Oe.laneAt>25000)Oe.passing=null}if(Qn)nr=0;if(Oe.giveT>0&&Oe.giveWay&&Oe.giveWay.path&&Math.hypot(Oe.giveWay.x-Oe.x,Oe.giveWay.z-Oe.z)<16)nr=0,Oe.held=!0;for(let fr=Oe.i,gr=Bt.len-Oe.d;fr<Oe.path.length&&gr<zs+2+Oe.v*1.4;fr++,gr+=fr<Oe.path.length?Oe.path[fr].len:0){let pr=Oe.path[fr].b.box;if(!pr||Oe.path[fr].a.box===pr)continue;if(se(pr,Oe.path[fr])&&(gr<=2||vd(Oe,fr,pr)))continue;if(gr>zs-3)nr=Math.min(nr,Math.max(0,gr-zs)*0.9),Oe.held=!0,Oe.heldBy=(pr.sig?"red":"turn")+(se(pr,Oe.path[fr])?"-boxfull":"");break}for(let fr of Fo){if(fr===Fr.rider)continue;let gr=fr.x-Oe.x,pr=fr.z-Oe.z,xr=gr*Oe.ux+pr*Oe.uz;if(xr<0||xr>Oe.kind.len/2+4+Oe.v*0.9)continue;if(Math.abs(gr*Oe.uz-pr*Oe.ux)<Oe.kind.half+0.9)nr=0}if(Oe.holdUntil>Te)nr=0;if(Oe.why=(Oe.held?"held ":"")+(Qn?"yield ":"")+(Oe.giveT>0?"give ":"")+(ir&&nr<0.5?"lead ":"")+(Oe.jam?"jam ":"")+(Oe.heldBy||""),Oe.heldBy="",Oe.v+=Fa(nr-Oe.v,-10*k,2.6*k),Oe.v<0)Oe.v=0;if(Oe.still=Oe.v<0.3&&(Oe.jam||!Oe.held&&Qn)?Oe.still+k:0,Oe.wasHeld=Oe.held,Oe.held=!1,Oe.wasJam=Oe.jam,Oe.jam=!1,Oe.stuckT>(Oe.jamSeen?40:100)){Oe.stuckT=0,Oe.jamSeen=!1,fo.respawns++,fo.jams.push([Math.round(Oe.x),Math.round(Oe.z),Oe.path[Oe.i].road.n||Oe.path[Oe.i].road.k,(Qn?"yield ":"")+(Oe.brake?"brake ":"")+(Oe.wasJam?"guard":""),Oe.kind.n,Oe.jamBy&&Oe.jamBy.path?"by "+Oe.jamBy.kind.n+" dot"+(Oe.ux*Oe.jamBy.ux+Oe.uz*Oe.jamBy.uz).toFixed(1)+" v"+Oe.jamBy.v.toFixed(1)+(Oe.jamBy.wasJam?" jam":"")+(Oe.jamBy.wasHeld?" held":"")+(Oe.jamBy.path[Oe.jamBy.i]===Oe.path[Oe.i]?" same-edge":" on "+(Oe.jamBy.path[Oe.jamBy.i].road.n||Oe.jamBy.path[Oe.jamBy.i].road.k))+" d"+Math.round(Oe.d)+"/"+Math.round(Oe.path[Oe.i].len)+" od"+Math.round(Oe.jamBy.d)+"/"+Math.round(Oe.jamBy.path[Oe.jamBy.i].len)+" lanes"+Oe.lane+Oe.jamBy.lane:Oe.yieldTo?Math.round(Math.hypot(Oe.yieldTo.x-Oe.x,Oe.yieldTo.z-Oe.z))+"m "+(Oe.yieldTo.still>5?"other stuck":"other v"+Oe.yieldTo.v.toFixed(1)):"",!!Oe.path[Oe.i].b.sig]);for(let fr of _i)Xo[fr]=Oe[fr];if(!Ef(Oe))for(let fr of _i)Oe[fr]=Xo[fr];continue}Oe.brake=!1;let er=Oe.v*k,sr=er;while(er>0&&Oe.path){let fr=Oe.path[Oe.i],gr=fr.len-Oe.d;if(er<gr)Oe.d+=er,er=0;else if(er-=gr,Oe.d=0,Oe.node=fr.b,++Oe.i>=Oe.path.length){if(!Ef(Oe))for(let pr of _i)Oe[pr]=Xo[pr];fo.trips++,er=0;break}else Oe.lane=Math.min(Oe.lane,Oe.path[Oe.i].road.L-1)}let cr=Oe.path[Oe.i],tr=Ws(cr,Math.min(Oe.lane,cr.road.L-1));Oe.merging=Math.abs(tr-Oe.off)>0.3,Oe.off+=Fa(tr-Oe.off,-2.2*k,2.2*k),Gi(Oe);{let fr=Oe.ix-Oe.x,gr=Oe.iz-Oe.z,pr=Math.hypot(fr,gr),xr=Oe.brake?0:Math.min(pr,Oe.v*k*2.4+1.5*k);if(pr>40)Oe.x=Oe.ix,Oe.z=Oe.iz;else if(pr>0.000001)Oe.x+=fr/pr*xr,Oe.z+=gr/pr*xr}Oe.ang+=Vo(Math.atan2(Oe.ux,Oe.uz)-Oe.ang)*Math.min(1,k*7);let $n=vf(Oe);if(!$n)Oe.odo+=sr;if($n){let fr=Math.hypot($n.x-Oe.x,$n.z-Oe.z);for(let gr of _i)Gs[gr]=Oe[gr],Oe[gr]=Xo[gr];if(bd(Oe,$n)&&fr>Math.hypot($n.x-Oe.x,$n.z-Oe.z))for(let gr of _i)Oe[gr]=Gs[gr];else{for(let xr of _i)Oe[xr]=Gs[xr];Oe.off=Xo.off,Gi(Oe);let gr=(Gs.x-Xo.x)*Oe.ux+(Gs.z-Xo.z)*Oe.uz;Oe.x=Xo.x+Oe.ux*Math.max(0,gr),Oe.z=Xo.z+Oe.uz*Math.max(0,gr);let pr=gr>0.001?vf(Oe):$n;if(pr){for(let xr of _i)Oe[xr]=Xo[xr];Oe.v=0,Oe.jam=!0,Oe.jamBy=pr}}}{let fr=Oe.path[Oe.i];Oe.y=ml(fr,Oe.d/fr.len)}Io.compose(Eo.set(Oe.x,Oe.y,Oe.z),hi.setFromAxisAngle(Wo,Oe.ang),xi.setScalar(1.08)),Oe.kind.mesh.setMatrixAt(Oe.slot,Io)}for(let Oe of Object.values(Ai))Oe.mesh.instanceMatrix.needsUpdate=!0;fo.seconds+=k;let Rt=new Set;for(let Oe=0;Oe<Ja.length;Oe++)for(let Bt=Oe+1;Bt<Ja.length;Bt++){let en=Ja[Oe],Kn=Ja[Bt];if(!en.path||!Kn.path)continue;let nr=Kn.x-en.x,ir=Kn.z-en.z;if(Math.abs(nr)>12||Math.abs(ir)>12)continue;let ur=Math.abs(en.ux*Kn.ux+en.uz*Kn.uz)>0.7;if(ur?Math.abs(nr*en.ux+ir*en.uz)<(en.kind.len+Kn.kind.len)/2-0.3&&Math.abs(nr*en.uz-ir*en.ux)<en.kind.half+Kn.kind.half-0.25:Math.hypot(nr,ir)<2.1){let er=Oe+"-"+Bt;if(Rt.add(er),!fo.hitPairs.has(er))fo.hits++,fo.log.push([en.ux*Kn.ux+en.uz*Kn.uz>0.7?"same":ur?"opposite":"cross",en.path[en.i]===Kn.path[Kn.i]?"one edge":"two edges",Math.round(en.x),Math.round(en.z),en.path[en.i].road.n||en.path[en.i].road.k,Kn.path[Kn.i].road.n||Kn.path[Kn.i].road.k,en.lane,Kn.lane,+en.v.toFixed(1),+Kn.v.toFixed(1),en.jam+"/"+Kn.jam,en.kind.n+"/"+Kn.kind.n,Math.round(en.d)+"/"+Math.round(en.path[en.i].len)+" "+Math.round(Kn.d)+"/"+Math.round(Kn.path[Kn.i].len),en.brake+"/"+Kn.brake])}}fo.hitPairs=Rt}var Tf=(k)=>{let Te=new ze;return k.forEach((se,We)=>We?Te.lineTo(se[0],-se[1]):Te.moveTo(se[0],-se[1])),Te},Ad=(k)=>new T({color:k,side:p,depthWrite:!1,depthTest:!1});function Xs(k,Te,se){let We=[];for(let Bt of k)if(Bt.length>2)try{We.push(new qe(Tf(Bt)))}catch{}if(!We.length)return;let Rt=ps(We);Rt.rotateX(-Math.PI/2);let Oe=new d(Rt,Ad(Te));Oe.renderOrder=se-30,Ca.add(Oe)}var Ri=(k,Te,se,We,Rt,Oe)=>{let Bt=Math.hypot(We-Te,Rt-se);if(!Bt)return;let en=-(Rt-se)/Bt*Oe,Kn=(We-Te)/Bt*Oe;k.push(Te+en,0,se+Kn,We+en,0,Rt+Kn,We-en,0,Rt-Kn,Te+en,0,se+Kn,We-en,0,Rt-Kn,Te-en,0,se-Kn)};function ei(k,Te,se){if(!k.length)return null;let We=new b;We.setAttribute("position",new c(k,3));let Rt=new d(We,Ad(Te));return Rt.renderOrder=se-30,Rt.frustumCulled=!1,Ca.add(Rt),Rt}function zi(k,Te,se,We=0){let Rt=[];for(let Oe of k){let Bt=Oe.w/2+We;for(let en=0;en<Oe.p.length-1;en++){let[Kn,nr]=Oe.p[en],[ir,ur]=Oe.p[en+1],Qn=Math.hypot(ir-Kn,ur-nr);if(!Qn)continue;let er=(ir-Kn)/Qn*Bt*0.45,sr=(ur-nr)/Qn*Bt*0.45;Ri(Rt,Kn-er,nr-sr,ir+er,ur+sr,Bt)}}return ei(Rt,Te,se)}function qs(k,Te,se,We,Rt,Oe){let Bt=0,en=We+Rt;for(let Kn=0;Kn<Te.length-1;Kn++){let[nr,ir]=Te[Kn],[ur,Qn]=Te[Kn+1],er=Math.hypot(ur-nr,Qn-ir);if(!er)continue;let sr=(ur-nr)/er,cr=(Qn-ir)/er,tr=nr+cr*se,$n=ir-sr*se;for(let fr=0;fr<er;){let gr=Bt<We,pr=Math.min(er-fr,(gr?We:en)-Bt);if(gr)Ri(k,tr+sr*fr,$n+cr*fr,tr+sr*(fr+pr),$n+cr*(fr+pr),Oe);fr+=pr,Bt=(Bt+pr)%en}}}var Rd=new Map;{let k=[15985367,16183783,15326403,15917001,14674140,14542574,15784403,15131354,16447214,15390648].map((cr)=>new r(cr)),Te=[12170410,11117466,12761517,10133667,11563098,9409935].map((cr)=>new r(cr)),se=new r(16511452),We=new r(13129003),Rt=[],Oe=[],Bt=[],en=[],Kn=[];ga.buildings.forEach((cr,tr)=>{let $n=cr.p;if($n.length<3)return;let fr=0;for(let Lr=0,Cr=$n.length-1;Lr<$n.length;Cr=Lr++)fr+=$n[Cr][0]*$n[Lr][1]-$n[Lr][0]*$n[Cr][1];if(fr<0)$n=$n.slice().reverse();let gr=di(tr),pr=cr.h||(cr.t?12:cr.k==="h"?6.4:cr.k==="r"?3.6:cr.k==="a"?19.2:3.2*(2+gr%3));cr.hh=pr;let xr=cr.t?se:k[gr%k.length],_r=cr.t?We:Te[(gr>>>5)%Te.length],Vn=Math.max(1,Math.round(pr/3.2));for(let Lr=0;Lr<$n.length;Lr++){let Cr=$n[Lr],yr=$n[(Lr+1)%$n.length],Or=yr[0]-Cr[0],Vr=yr[1]-Cr[1],wr=Math.hypot(Or,Vr);if(wr<0.05)continue;let Yr=Vr/wr,Hr=-Or/wr,Wr=wr<2.2?0.14:Math.max(1,Math.round(wr/3.2)),_a=[[Cr,0,0,0],[Cr,pr,0,Vn],[yr,pr,Wr,Vn],[Cr,0,0,0],[yr,pr,Wr,Vn],[yr,0,Wr,0]];for(let[ca,Gr,qr,ua]of _a)Rt.push(ca[0],Gr,ca[1]),Oe.push(Yr,0,Hr),Bt.push(qr,ua),en.push(xr.r,xr.g,xr.b)}try{let Lr=new qe(Tf($n));Lr.rotateX(-Math.PI/2),Lr.translate(0,pr,0),Lr.deleteAttribute("uv");let Cr=new Float32Array(Lr.attributes.position.count*3);for(let yr=0;yr<Cr.length;yr+=3)Cr[yr]=_r.r,Cr[yr+1]=_r.g,Cr[yr+2]=_r.b;Lr.setAttribute("color",new X(Cr,3)),Kn.push(Lr)}catch{}let mr=1e9,Tr=-1e9,Ur=1e9,Rr=-1e9;for(let Lr of $n)mr=Math.min(mr,Lr[0]),Tr=Math.max(Tr,Lr[0]),Ur=Math.min(Ur,Lr[1]),Rr=Math.max(Rr,Lr[1]);pf(Rd,mr,Ur,Tr,Rr,cr)});let nr=document.createElement("canvas");nr.width=nr.height=128;let ir=nr.getContext("2d");ir.fillStyle="#fff",ir.fillRect(0,0,128,128),ir.fillStyle="#d9d5cc",ir.fillRect(0,122,128,6),ir.fillStyle="#e9e6de",ir.fillRect(26,28,76,72),ir.fillStyle="#56687a",ir.fillRect(31,33,66,62),ir.fillStyle="#7d8fa1",ir.fillRect(31,33,66,20),ir.fillStyle="#e9e6de",ir.fillRect(62,33,4,62);let ur=new xs(nr);ur.wrapS=ur.wrapT=Ae,ur.colorSpace=Et,ur.anisotropy=4;let Qn=new b;Qn.setAttribute("position",new c(Rt,3)),Qn.setAttribute("normal",new c(Oe,3)),Qn.setAttribute("uv",new c(Bt,2)),Qn.setAttribute("color",new c(en,3));let er=new d(Qn,new w({map:ur,vertexColors:!0,side:p})),sr=new d(ps(Kn),new w({vertexColors:!0}));for(let cr of[er,sr])cr.castShadow=cr.receiveShadow=!0,cr.frustumCulled=!1,Ca.add(cr)}function Oo(k,Te){let se=Rd.get($o(k)*1000+$o(Te));if(!se)return null;for(let We of se)if(Xu(k,Te,We.p))return We;return null}function ti(k,Te){let se=za(k,Te,24,lo,(We,Rt)=>Rt-We.road.w/2);if(!se)return!1;if(se.d<=1.6)return!0;return se.d-se.seg.road.w/2<=3.2&&!Oo(k,Te)}var Ag=["l-me","l-go","l-mkt","l-key","l-gate","l-road"],bf=new Map,Cd=[];function Ci(k,Te,se,We,Rt,Oe){let Bt=document.createElement("div");Bt.className=Te,Bt.textContent=k;let en=new df(Bt);if(en.position.set(se,We,Rt),en.userData.lim=Oe,Ca.add(en),Oe)Cd.push(en);return en}for(let k of ga.places){let Te=k.n==="ตลาดนางเลิ้ง",se=k.k==="ours";Ci(k.n,se?"l-gate l-key l-mkt l-ours":Te?"l-gate l-key l-mkt":"l-gate",k.at[0],se?(Oo(k.at[0],k.at[1])?.hh||6)+4:Te?17:k.k==="bridge"?7:15,k.at[1],Te||se?5000:650)}var El=(k,Te,se,We)=>{let Rt=new Map;for(let Oe of k)if(Oe.n)Rt.set(Oe.n,(Rt.get(Oe.n)||[]).concat(Oe.p));for(let[Oe,Bt]of Rt){let en=Bt.reduce((ir,ur)=>ir+ur[0],0)/Bt.length,Kn=Bt.reduce((ir,ur)=>ir+ur[1],0)/Bt.length,nr=Bt.reduce((ir,ur)=>Math.hypot(ur[0]-en,ur[1]-Kn)<Math.hypot(ir[0]-en,ir[1]-Kn)?ur:ir);if(Qi(nr[0],nr[1],-40))Ci(Oe,Te,nr[0],se,nr[1],We)}},wd=/^คลอง(ผดุงกรุงเกษม|มหานาค)$/,Pd=[...ga.canals,...ga.water].filter((k)=>/^คลอง/.test(k.n));El(Pd.filter((k)=>wd.test(k.n)),"l-gate l-key l-water",4,2500);El(Pd.filter((k)=>!wd.test(k.n)),"l-gate l-water",4,500);El(li.filter((k)=>pi.test(k.k)&&!/_link$/.test(k.k)),"l-road",5,1300);El(ga.roads.filter((k)=>!pi.test(k.k)),"l-road l-soi",4,300);var Af=-1e9;function Ld(k){if(k-Af<200&&k>=Af)return;Af=k;let Te=[],se=Ti.domElement.clientWidth,We=Ti.domElement.clientHeight,Rt=ia.view==="map"?1:0.4;for(let Bt of Cd)Bt.visible=no.position.distanceTo(Bt.position)<Bt.userData.lim*(Bt.userData.lim>2000?1:Rt);Ca.traverseVisible((Bt)=>{if(!Bt.isCSS2DObject)return;let en=Bt.element;if(Eo.setFromMatrixPosition(Bt.matrixWorld).project(no),Eo.z>1||Math.abs(Eo.x)>1.1||Math.abs(Eo.y)>1.1)return;if(ia.view!=="map"&&!en.classList.contains("l-me")&&!en.classList.contains("l-go")&&!en.classList.contains("l-ours")){let Qn=no.position,er=ki.setFromMatrixPosition(Bt.matrixWorld),sr=!1;for(let cr=1;cr<16&&!sr;cr++){let tr=cr/16,$n=Oo(Qn.x+(er.x-Qn.x)*tr,Qn.z+(er.z-Qn.z)*tr);if($n&&Qn.y+(er.y-Qn.y)*tr<$n.hh)sr=!0}if(sr){en.classList.add("hid");return}}let Kn=en.className.replace(" hid","")+"|"+en.textContent.length+"|"+innerWidth;if(!bf.has(Kn)&&en.offsetWidth)bf.set(Kn,[en.offsetWidth,en.offsetHeight]);let[nr,ir]=bf.get(Kn)||[70,22],ur=Ag.findIndex((Qn)=>en.classList.contains(Qn));Te.push({el:en,w:nr,h:ir,rank:ur<0?9:ur,x:Eo.x*se/2,y:-Eo.y*We/2,far:Eo.z})}),Te.sort((Bt,en)=>Bt.rank-en.rank||Bt.far-en.far);let Oe=[];for(let Bt of Te){let en=Oe.some((Kn)=>Math.abs(Kn.x-Bt.x)<(Kn.w+Bt.w)/2+3&&Math.abs(Kn.y-Bt.y)<(Kn.h+Bt.h)/2+3);if(Bt.el.classList.toggle("hid",en),!en)Oe.push(Bt)}}var wi=new d(new It(1.3,1.9,32).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.9,depthWrite:!1,depthTest:!1,side:p}));wi.renderOrder=-1;wi.visible=!1;Ca.add(wi);var Ks=Ci("","l-go",0,4,0);Ks.visible=!1;var Vi=new d(new It(0.75,1,32).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:p}));Vi.renderOrder=-1;Ca.add(Vi);var gs=Ci("ตัวเรา","l-me",0,0,0);var Ml=0,_o=(k)=>{let Te=Na("#toast");Te.textContent=k,Te.hidden=!1,Ml=performance.now()+3200};function yd(k){if(Ml&&k>Ml)Na("#toast").hidden=!0,Ml=0}var Pi=[],Mr,Za,Wi=(k)=>Math.hypot(k.x-Za.node.x,k.z-Za.node.z)<6,Ys=null,Rf=null;function Dd(k){Mr=k}function Bo(k,Te,se){if(k.path=Te&&Te.length?Te:null,k.i=0,k.goal=k.path?se||null:null,k===Mr)Cf()}function Cf(){wf();let k=Mr.path&&Mr.path[Mr.path.length-1];if(wi.visible=Ks.visible=!!k,k)wi.position.set(k.b.x,0,k.b.z),Ks.position.set(k.b.x,4.5,k.b.z),Ks.element.textContent=Mr.goal?"ไป "+Mr.goal:"ไปตรงนี้"}function wf(){if(Rf=Mr.path,Ys)Ca.remove(Ys),Ys.geometry.dispose(),Ys=null;if(!Mr.path)return;let k=[];for(let Te of Mr.path.slice(Mr.i))Ri(k,Te.a.x,Te.a.z,Te.b.x,Te.b.z,0.35);Ys=ei(k,2850281,29)}function Zs(){let k=Pi.filter((Te)=>Math.hypot(Te.node.x-Za.node.x,Te.node.z-Za.node.z)>250);for(let Te=0;Te<8&&k.length;Te++){let se=zo(k),We=ro(se.node,Za.node,Mr.mode==="bike"?"bike":"walk");if(!We||!We.length)continue;return Mr.x=se.node.x,Mr.z=se.node.z,Mr.node=se.node,Mr.ang=Math.atan2(We[0].ux,We[0].uz),Mr.auto=!0,Bo(Mr,We,Za.n),_o(`รอบใหม่ เริ่มจาก ${se.n}`)}}function Li(k){if(k===Mr){if(Wi(k))return Zs();let Te=ro(k.node,Za.node,k.mode==="bike"?"bike":"walk");if(Te&&Te.length)return Bo(k,Te,Za.n)}for(let Te=0;Te<5;Te++){let se=k===Mr&&Pi.length?zo(Pi):null,We=se?se.node:zo(hl);if(We===k.node)continue;let Rt=ro(k.node,We,k.mode==="bike"?"bike":"walk");if(Rt&&Rt.length>1&&(k===Mr||Jo(Rt)<900))return Bo(k,Rt,se&&se.n)}}function Si(k,Te,se){let We=Ro(k,Te);if(Mr.node=Ro(Mr.x,Mr.z),We===Mr.node)return _o(se?"อยู่ที่ "+se+" แล้ว":"อยู่ตรงนี้แล้ว");let Rt=ro(Mr.node,We,Mr.mode==="bike"?"bike":"walk");if(!Rt)return _o("ไปตรงนั้นไม่ได้ ไม่มีทางเดินในแผนที่");Mr.auto=!0,yi(!1),Bo(Mr,Rt,se),_o(`${se?"ไป "+se:"ไปตรงนั้น"} · ${Math.round(Jo(Rt))} ม.`)}function yi(k){ia.tour=k;let Te=Na("#tour");if(Te.classList.toggle("on",k),Te.setAttribute("aria-pressed",String(k)),k){if(Mr.auto=!0,Mr.node=Ro(Mr.x,Mr.z),!Mr.path)Li(Mr)}}{let k=new Set;for(let Kn of ga.places){if(Math.hypot(Kn.at[0],Kn.at[1])>620)continue;let nr=za(Kn.at[0],Kn.at[1],90,lo);if(!nr)continue;let ir=Math.hypot(nr.seg.a.x-Kn.at[0],nr.seg.a.z-Kn.at[1])<Math.hypot(nr.seg.b.x-Kn.at[0],nr.seg.b.z-Kn.at[1])?nr.seg.a:nr.seg.b;if(!k.has(ir))k.add(ir),Pi.push({n:Kn.n,k:Kn.k,node:ir,at:Kn.at})}let Te=ga.places.find((Kn)=>Kn.k==="ours"),se=za(Te.at[0],Te.at[1],120,lo).seg,We=(Kn)=>Math.hypot(Kn.x-Te.at[0],Kn.z-Te.at[1]);Za={n:Te.n,k:Te.k,at:Te.at,node:We(se.a)<We(se.b)?se.a:se.b};let Rt=za(-6,-34,120,(Kn)=>lo(Kn)&&Kn.road.n==="ถนนนครสวรรค์")||za(0,0,120,lo),Oe=_f(Rt.seg.a,"walk",0);Oe.x=Rt.x+Rt.seg.uz*(Rt.seg.road.w/2+1.3),Oe.z=Rt.z-Rt.seg.ux*(Rt.seg.road.w/2+1.3);let Bt=hl.filter((Kn)=>Math.hypot(Kn.x-Oe.x,Kn.z-Oe.z)<420),en=["walk","bike","walk","run","walk","bike","walk"];for(let Kn=1;Kn<(Bi?10:17);Kn++)_f(zo(Bt),en[Kn%en.length],Kn);Mr=Oe}var js=Mr.ang;function $s(k){js=k}function Tl(k){if(Mr&&Mr!==k){if(Mr.auto=!0,Mr.person.g.visible=!0,!Mr.path)Mr.node=Ro(Mr.x,Mr.z),Li(Mr)}if(Dd(k),ia.tour&&k.auto&&!Wi(k))k.node=Ro(k.x,k.z),Li(k);if(k.dist=0,ia.car=null,js=k.ang,ia.view==="car")ia.view="follow";Co(ia.view),Cf(),vi()}function vi(){for(let k of document.querySelectorAll("#modes button[data-mode]"))k.classList.toggle("on",k.dataset.mode===Mr.mode);for(let k of document.querySelectorAll("#views button"))k.classList.toggle("on",k.dataset.view===ia.view);for(let k of document.querySelectorAll("#speed button"))k.classList.toggle("on",+k.dataset.speed===ia.speed)}var Pf={follow:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(k,Te)=>ao.set(-k*9.5,3.6,-Te*9.5)},eye:{min:0.4,max:0.4,lo:0.25,hi:0.66,y:2.02,off:(k,Te)=>ao.set(-k*0.4,0.02,-Te*0.4)},map:{min:90,max:1700,lo:0.02,hi:0.47,y:0,off:()=>ao.set(110,400,300)},car:{min:12,max:500,lo:0.08,hi:0.488,y:1.4,off:(k,Te)=>ao.set(-k*30,19,-Te*30)},drone:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(k,Te)=>{for(let se of[0,0.8,-0.8,1.6,-1.6,2.4,-2.4,Math.PI]){let We=Math.cos(se),Rt=Math.sin(se),Oe=-(k*We+Te*Rt)*26,Bt=-(Te*We-k*Rt)*26,en=!0;for(let Kn of[0.12,0.25,0.4,0.55,0.7,0.85,1]){let nr=Oo(Mr.x+Oe*Kn,Mr.z+Bt*Kn);if(nr&&nr.hh+0.6>2+19*Kn){en=!1;break}}if(en)return ao.set(Oe,19,Bt)}return ao.set(-k*5,30,-Te*5)}}};function Co(k){ia.view=k,ia.settle=1.4;let Te=Pf[k];if(Ga.minDistance=Te.min,Ga.maxDistance=Te.max,Ga.minPolarAngle=Math.PI*Te.lo,Ga.maxPolarAngle=Math.PI*Te.hi,Ga.enableZoom=k!=="eye",Ga.rotateSpeed=k==="eye"?-0.45:0.9,k!=="car")ia.car=null;for(let se of Fo){let We=k==="eye"&&se===Mr||se===Fr.rider;se.person.g.visible=!We,se.bike.g.traverse((Rt)=>{if(Rt.isMesh)Rt.visible=!We})}vi()}function bl(k){ia.car=k,js=k.ang,Co("car"),_o(`โดรนตาม${k.kind.n}คันนี้ (รถสมมติ)`)}for(let k of document.querySelectorAll("#views button"))k.onclick=()=>Co(k.dataset.view);var ui=ga.transit||{},Ua=ui.bus;{let k=(Te,se,We,Rt)=>{let Oe=[];for(let Bt of Te)for(let en=0;en+1<Bt.length;en++)Ri(Oe,Bt[en][0],Bt[en][1],Bt[en+1][0],Bt[en+1][1],We);if(Oe.length)ei(Oe,se,Rt)};if(k(ui.rail||[],7036239,0.5,26),k(ui.subway||[],1986460,0.9,27),Ua)k([Ua.line],15764004,0.7,28),Ua.stops.forEach((Te,se)=>Ci(`ป้ายสาย ${Ua.ref}${Te.n?" · "+Te.n:""}`,"l-bus",Te.at[0],4.2,Te.at[1],se===0||se===Ua.stops.length-1?900:260));for(let Te of ui.piers||[])Ci(Te.n,"l-pier",Te.at[0],3.2,Te.at[1],260)}function Rg(){if(!Ua||Ua.stops.length<2)return!1;let k=(Qn,er)=>{let sr=null,cr=1000000000000000000;for(let tr of ci){let $n=(tr.x-Qn)**2+(tr.z-er)**2;if($n<cr)cr=$n,sr=tr}return sr},Te=[];for(let Qn of Ua.line){let er=k(Qn[0],Qn[1]);if(Te[Te.length-1]!==er)Te.push(er)}let se=[];for(let Qn=0;Qn+1<Te.length;Qn++){let er=Te[Qn].car.find((cr)=>cr.b===Te[Qn+1]),sr=er?[er]:ro(Te[Qn],Te[Qn+1],"car");if(!sr)return!1;se.push(...sr)}if(!se.length)return!1;Fr.path=se,Fr.cum=[0];for(let Qn of se)Fr.cum.push(Fr.cum[Fr.cum.length-1]+Qn.len);Fr.total=Fr.cum[se.length],Fr.bus=Ja.find((Qn)=>Qn.kind===Ai.bus)||Ja[0];let We=(ui.stations||[]).find((Qn)=>Qn.k==="subway"&&Qn.n.includes("หัวลำโพง")),Rt=Ua.stops[0],Oe=Ua.stops[Ua.stops.length-1],Bt=ga.places.find((Qn)=>Qn.k==="ours");if(!We||!Bt)return!1;let en=(ui.exits||[]).filter((Qn)=>Math.hypot(Qn.at[0]-We.at[0],Qn.at[1]-We.at[1])<300).sort((Qn,er)=>Math.hypot(Qn.at[0]-Rt.at[0],Qn.at[1]-Rt.at[1])-Math.hypot(er.at[0]-Rt.at[0],er.at[1]-Rt.at[1]))[0]||We,Kn=(Qn)=>{let er=za(Qn[0],Qn[1],120,lo);return er?Math.hypot(er.seg.a.x-Qn[0],er.seg.a.z-Qn[1])<Math.hypot(er.seg.b.x-Qn[0],er.seg.b.z-Qn[1])?er.seg.a:er.seg.b:Ro(Qn[0],Qn[1])};Object.assign(Fr,{from:Kn(en.at),board:Kn(Rt.at),off:Kn(Oe.at),shop:Kn(Bt.at),exit:en,a:Rt,b:Oe,shopName:Bt.n});let nr=ro(Fr.from,Fr.board,"walk"),ir=Fr.off===Fr.shop?[]:ro(Fr.off,Fr.shop,"walk");if(!nr||!ir)return!1;Fr.w1=Math.round(Jo(nr)),Fr.w2=Math.round(Jo(ir));let ur=ro(Fr.from,Fr.shop,"walk");return Fr.walkAll=ur?Math.round(Jo(ur)):0,!0}var Lf=Rg(),Ss=(k)=>{Fr.steps.forEach((Te,se)=>Te.classList.toggle("on",se===k))};function Cg(){let k=Fr.bus,Te=Fr.path[0],se=Math.min(1,Te.len/2),We=Ws(Te,0),Rt=Te.a.x+Te.ux*se+Te.uz*We,Oe=Te.a.z+Te.uz*se-Te.ux*We;if(Ja.some((Bt)=>Bt!==k&&Bt.path&&Math.hypot(Bt.x-Rt,Bt.z-Oe)<14))return!1;return Object.assign(k,{path:Fr.path,i:0,d:se,lane:0,off:We,node:Te.a,v:0,passing:null,backing:0,giveT:0,jam:!1,stuckT:0,odoMark:k.odo||0}),Gi(k),k.x=k.ix,k.z=k.iz,k.ang=Math.atan2(k.ux,k.uz),k.kind.mesh.setColorAt(k.slot,new r(16773320)),k.kind.mesh.instanceColor.needsUpdate=!0,!0}function Al(k,Te,se){let We=Fr.rider||Mr,Rt=za(k,Te,120,lo),Oe=Rt?Math.hypot(Rt.seg.a.x-k,Rt.seg.a.z-Te)<Math.hypot(Rt.seg.b.x-k,Rt.seg.b.z-Te)?Rt.seg.a:Rt.seg.b:Ro(k,Te);if(We.x=Oe.x,We.z=Oe.z,We.node=Oe,Fr.rider=null,gs.element.textContent="ตัวเรา",Co(ia.car===Fr.bus||ia.view==="car"?"follow":ia.view),se)se()}function Rl(){if(!Lf||!Ua)return _o("ยังหาเส้นทางขนส่งสาธารณะจากแผนที่ไม่ได้");if(Fr.rider)Al(Fr.lx,Fr.lz);yi(!1),ia.car=null,Mr.mode="walk",vi(),Mr.x=Fr.from.x,Mr.z=Fr.from.z,Mr.node=Fr.from,Mr.auto=!0,Fr.who=Mr,Fr.next=1,Bo(Mr,ro(Fr.from,Fr.board,"walk"),`ป้ายรถเมล์สาย ${Ua.ref}`),Co("follow"),ia.settle=0,Fr.stage="walk1",Ss(0),_o(`ออกจาก MRT หัวลำโพง เดิน ${Fr.w1} ม. ไปป้ายรถเมล์สาย ${Ua.ref}`)}function yf(k){if(Fr.stage==="off"||Fr.stage==="done")return;let Te=Fr.bus;if(Mr!==Fr.who||!Mr.auto||Fr.rider&&Mr.path){if(Fr.rider)Al(Fr.lx,Fr.lz);Fr.stage="off",Ss(-1);return}if(Fr.stage==="walk1"&&!Mr.path)Fr.stage="wait",_o(`ถึงป้ายแล้ว รอรถเมล์สาย ${Ua.ref}`);if(Fr.stage==="wait"&&Cg())Fr.stage="ride",Fr.rider=Mr,Fr.lx=Te.x,Fr.lz=Te.z,ia.car=Te,$s(Te.ang),Te.holdUntil=k+3000,Ss(1),Co("car"),gs.element.textContent=`เราอยู่บนรถเมล์สาย ${Ua.ref}`,_o(`ขึ้นรถเมล์สาย ${Ua.ref} นั่ง ${Ua.len.toLocaleString("en")} ม.`);if(Fr.stage==="ride"){if(Te.path!==Fr.path)return Al(Fr.lx,Fr.lz,()=>{Fr.stage="walk2",Ss(2),Si(Fr.shop.x,Fr.shop.z,Fr.shopName),Mr.auto=!0});Mr.x=Fr.lx=Te.x,Mr.z=Fr.lz=Te.z,Mr.y=Te.y||0,Mr.ang=Te.ang;let se=Fr.cum[Te.i]+Te.d,We=Ua.stops[Fr.next];if(We&&Fr.next<Ua.stops.length-1&&se>=We.s-6)Te.holdUntil=k+3500,Fr.next++,_o(`จอดป้าย ${We.n||"(ไม่มีชื่อในแผนที่)"}`);if(se>=Math.min(Fr.total-2,Fr.b.s-4))Al(Fr.b.at[0],Fr.b.at[1],()=>{Te.holdUntil=k+3000,Fr.stage="walk2",Ss(2),Si(Fr.shop.x,Fr.shop.z,Fr.shopName),Mr.auto=!0})}else if(Fr.stage==="walk2"&&!Mr.path)Fr.stage="done",Ss(3),_o("ถึงร้านแล้ว")}var La={line:[],left:0,from:0,turn:"up",arrived:!1},Ei=10,Ud=5,Bd=40,Df=0.7,Cl=(()=>{let k=new ze;[[-0.95,-0.7],[0,0.35],[0.95,-0.7],[0.95,0.05],[0,1.1],[-0.95,0.05]].forEach(([We,Rt],Oe)=>Oe?k.lineTo(We,Rt):k.moveTo(We,Rt));let Te=new qe(k).rotateX(Math.PI/2),se=new ke(Te,new T({color:16763187,side:p,transparent:!0,depthWrite:!1}),Bd);return se.frustumCulled=!1,se.renderOrder=3,Ca.add(se),se})(),Qs=new d(new H(1.6,1.6,170,20,1,!0),new T({color:16763187,transparent:!0,opacity:0.4,side:p,depthWrite:!1,fog:!1}));Qs.position.set(Za.at[0],85,Za.at[1]);Qs.renderOrder=4;Ca.add(Qs);function wg(){let k=za(Mr.x,Mr.z,60,lo),Te=Mr.mode==="bike"?"bike":"walk",se=k?[k.x,k.z]:[Mr.x,Mr.z],We=[],Rt=1/0;for(let Oe of k?[k.seg.a,k.seg.b]:[Ro(Mr.x,Mr.z)]){let Bt=Oe===Za.node?[]:ro(Oe,Za.node,Te);if(!Bt)continue;let en=Math.hypot(Oe.x-se[0],Oe.z-se[1])+Jo(Bt);if(en<Rt)Rt=en,We=[se,[Oe.x,Oe.z],...Bt.map((Kn)=>[Kn.b.x,Kn.b.z])]}return We}function Pg(k,Te){let se=k[Te],We=Fa((Mr.x-se.a.x)*se.ux+(Mr.z-se.a.z)*se.uz,0,se.len);return[[se.a.x+se.ux*We,se.a.z+se.uz*We],...k.slice(Te).map((Rt)=>[Rt.b.x,Rt.b.z])]}var Uf=(k)=>{let Te=0;for(let se=1;se<k.length;se++)Te+=Math.hypot(k[se][0]-k[se-1][0],k[se][1]-k[se-1][1]);return Te};function Di(k,Te){for(let se=1;se<k.length;se++){let We=k[se][0]-k[se-1][0],Rt=k[se][1]-k[se-1][1],Oe=Math.hypot(We,Rt);if(!Oe)continue;if(Te<=Oe||se===k.length-1){let Bt=Fa(Te/Oe,0,1);return{x:k[se-1][0]+We*Bt,z:k[se-1][1]+Rt*Bt,ang:Math.atan2(We,Rt)}}Te-=Oe}return{x:k[0][0],z:k[0][1],ang:Mr.ang}}function Lg(k,Te){let se=(Rt,Oe)=>{let Bt=Di(k,Fa(Rt,0,Te-3)),en=Di(k,Fa(Oe,3,Te));return Math.atan2(en.x-Bt.x,en.z-Bt.z)},We=(Rt)=>Vo(se(Rt+8,Rt+24)-se(Rt-24,Rt-8));for(let Rt=Ei+2;Rt<Math.min(Te-6,600);Rt+=2){if(Math.abs(We(Rt))<Df)continue;let Oe=Rt;while(Oe<Te-4&&Oe<Rt+40&&Math.abs(We(Oe+2))>=Df)Oe+=2;let Bt=(Rt+Oe)/2,en=We(Bt);return{at:Math.max(0,Bt-Ei),by:Math.abs(en)<Df?We(Rt):en}}return null}function yg(k){if(Uf(k)<1)return[];let Te=Di(k,0.01).ang;return[[k[0][0]-Math.sin(Te)*Ei,k[0][1]-Math.cos(Te)*Ei],...k]}var wl=(k)=>k>=1000?(k/1000).toFixed(1)+" กม.":Math.max(5,Math.round(k/5)*5)+" ม.",Nd=(k,Te)=>za(k,Te,12,(se)=>se.road.n)?.seg.road.n||"",Dg=Na("#guide"),Hd=Na("#g-again");function Xi(k,Te,se,We){La.turn=k,Dg.dataset.turn=k,Na("#g-turn").textContent=Te,Na("#g-road").textContent=se,Na("#g-left").textContent=We,Na("#g-bar").style.width=`${La.arrived?100:Math.round(Fa(1-La.left/(La.from||1),0,1)*100)}%`}function Ug(){La.from=0,La.arrived=!1,Pl=0}Hd.onclick=()=>{Zs(),Ug()};var Pl=0,Id=0,Fd=0;function Ng(){if(Math.hypot(Mr.x-Id,Mr.z-Fd)>60)La.from=0,La.arrived=!1;Id=Mr.x,Fd=Mr.z;let k=Fr.stage==="ride",Te=Fr.stage==="walk1"||Fr.stage==="wait",se=Math.hypot(Mr.x-Za.node.x,Mr.z-Za.node.z);if(La.arrived=!k&&!Te&&(Wi(Mr)||La.arrived&&se<40),Hd.hidden=!La.arrived,La.arrived)return La.line=[],La.left=0,La.from=0,Xi("flag","ถึงแล้ว",Za.n.split(" · ")[0],"ถนนทุกสายมุ่งสู่ที่นี่");let We=Mr.auto&&Mr.path&&(Te||Mr.path[Mr.path.length-1].b===Za.node)?Pg(Mr.path,Mr.i):null;La.line=k||Te&&!We?[]:yg(We||wg());let Rt=Uf(La.line),Oe=Math.max(0,Rt-Ei);La.left=k&&Fr.bus?Math.max(0,Fr.b.s-(Fr.cum[Fr.bus.i]+Fr.bus.d))+Fr.w2:Te?Oe+(Ua?.len||0)+Fr.w2:Oe,La.from=Math.max(La.from,La.left);let Bt=`อีก ${wl(La.left)} ถึง ${Za.n.split(" · ")[0]}`;if(k)return Xi("bus",`นั่งรถเมล์สาย ${Ua?.ref}`,Fr.b.n?`ลงป้าย ${Fr.b.n}`:"ลงป้ายสุดท้ายของเที่ยวนี้",Bt);if(Te&&!We)return Xi("bus",`รอรถเมล์สาย ${Ua?.ref}`,Fr.a.n?`ป้าย ${Fr.a.n}`:"",Bt);if(La.line.length<2)return Xi("up","ไปต่อ","",Bt);let en=Di(La.line,Math.min(Ei+5,Rt)),Kn=Vo(Math.atan2(en.x-Mr.x,en.z-Mr.z)-Mr.ang);if(!Mr.auto&&Math.abs(Kn)>0.9)return Xi(Math.abs(Kn)>2.3?"back":Kn>0?"left":"right",Math.abs(Kn)>2.3?"กลับหลัง":Kn>0?"หันซ้าย":"หันขวา","ตามลูกศรสีทองบนพื้น",Bt);let nr=Lg(La.line,Rt);if(!nr)return Xi("up",`ตรงไป ${wl(Oe)}`,Te?`ถึงป้ายรถเมล์สาย ${Ua?.ref}`:"ถึงร้านเลย",Bt);let ir=Di(La.line,Math.min(Rt,Ei+nr.at+14)),ur=Di(La.line,Math.max(0,Ei+nr.at-14)),Qn=Nd(ir.x,ir.z),er=Qn===Nd(ur.x,ur.z)?"":Qn,sr=Math.abs(nr.by)>2.5?"back":nr.by>0?"left":"right";Xi(nr.at>60?"up":sr,nr.at>60?`ตรงไป ${wl(nr.at)}`:`${sr==="back"?"กลับหลัง":sr==="left"?"เลี้ยวซ้าย":"เลี้ยวขวา"} ใน ${wl(nr.at)}`,nr.at>60?`แล้วเลี้ยว${nr.by>0?"ซ้าย":"ขวา"}${er?"เข้า"+er:""}`:er?"เข้า"+er:"",Bt)}var Od=new o,Ig=new U,Fg=new e(0,1,0),Og=new e,Bg=new e(1,1,1);function kd(k){if(k-Pl>250||k<Pl)Pl=k,Ng();Qs.visible=!La.arrived,Qs.material.opacity=0.34+0.1*Math.sin(k/420);let Te=0;if(La.line.length>1){let se=Uf(La.line),We=La.line[1],Rt=Di(La.line,0.01).ang,Oe=Math.max(0,(Mr.x-We[0])*Math.sin(Rt)+(Mr.z-We[1])*Math.cos(Rt));for(let Bt=(se+k/1000*3.2)%Ud;Bt<se&&Te<Bd;Bt+=Ud){if(Bt<Ei+Oe+1.5)continue;let en=Di(La.line,Bt);Od.compose(Og.set(en.x,fs(en.x,en.z)+0.07,en.z),Ig.setFromAxisAngle(Fg,en.ang),Bg),Cl.setMatrixAt(Te++,Od)}}Cl.count=Te,Cl.visible=Te>0,Cl.instanceMatrix.needsUpdate=!0}var Gd=new d(new he(14000,14000).rotateX(-Math.PI/2),new T({color:15133151,depthWrite:!1,depthTest:!1}));Gd.renderOrder=-40;Ca.add(Gd);Xs(ga.grounds.filter((k)=>k.c==="p").map((k)=>k.p),14342607,1);Xs(ga.grounds.filter((k)=>k.c==="g").map((k)=>k.p),12376998,2);Xs(ga.parks,11589274,2);Xs(ga.water.map((k)=>k.p),7320520,3);zi(ga.canals.map((k)=>({p:k.p,w:k.k==="canal"||k.k==="river"?14:4})),7320520,3);zi(li,13619142,4,2.4);zi(Fs.filter((k)=>k.k!=="service"),14209728,5);zi(hf,13619142,5,0.5);zi(hf,9146764,6);zi(li,6252643,6);{let k=[],Te=[];for(let Rt of li){if(!pi.test(Rt.k)||/_link$/.test(Rt.k))continue;if(!Rt.one)qs(Te,Rt.p,0,1,0,0.11);for(let Oe=1;Oe<Rt.L;Oe++)for(let Bt of Rt.one?[1]:[1,-1])qs(k,Rt.p,Bt*(Rt.one?(Oe-Rt.L/2)*mi:Oe*mi),3,6,0.08)}let se=[],We=[];for(let Rt of li)if(pi.test(Rt.k))for(let Oe of[1,-1])qs(se,Rt.p,Oe*(Rt.w/2+0.1),1,0,0.14),qs(We,Rt.p,Oe*(Rt.w/2+0.1),1,1,0.14);ei(se,15921900,7),ei(We,2830381,7.5),ei(Te,15123002,7),ei(k,15921900,7)}{let k=[];for(let[Te,se]of ga.street.crossing){let We=za(Te,se,4,(en)=>en.road.c);if(!We)continue;let{ux:Rt,uz:Oe}=We.seg,Bt=We.seg.road.w;for(let en=-Bt/2+0.5;en<=Bt/2-0.5;en+=1.1){let Kn=We.x+Oe*en,nr=We.z-Rt*en;Ri(k,Kn-Rt*1.6,nr-Oe*1.6,Kn+Rt*1.6,nr+Oe*1.6,0.28)}}ei(k,16053486,8)}{let k=[],Te=[],se=[],We=[],Rt=(Bt,en,Kn,nr,ir,ur,Qn,er=0,sr=0)=>{let cr=(pr,xr,_r,Vn)=>[pr.x+pr.nx*_r,xr+Vn,pr.z+pr.nz*_r],tr=cr(en,nr,ur,er),$n=cr(en,nr,Qn,sr),fr=cr(Kn,ir,ur,er),gr=cr(Kn,ir,Qn,sr);Bt.push(...tr,...fr,...gr,...tr,...gr,...$n)};for(let Bt of ga.roads){if(!Bt.b||Bt.len<3)continue;let en=[],Kn=0;for(let Qn=0;Qn<Bt.p.length-1;Qn++){let[er,sr]=Bt.p[Qn],[cr,tr]=Bt.p[Qn+1],$n=Math.hypot(cr-er,tr-sr);if(!$n)continue;let fr=Math.max(1,Math.ceil($n/1.5));for(let gr=Qn?1:0;gr<=fr;gr++)en.push({x:er+(cr-er)*gr/fr,z:sr+(tr-sr)*gr/fr,nx:(tr-sr)/$n,nz:-(cr-er)/$n,s:Kn+$n*gr/fr});Kn+=$n}let nr=Bt.w/2,ir=nr+(Bt.d?2.4:0.3),ur=(Qn)=>Bt.H*Math.sin(Math.PI*Qn.s/Bt.len)+0.05;for(let Qn=0;Qn<en.length-1;Qn++){let er=en[Qn],sr=en[Qn+1],cr=ur(er),tr=ur(sr);if(Rt(k,er,sr,cr,tr,ir,-ir),Bt.d)Rt(Te,er,sr,cr,tr,nr,-nr,0.03,0.03);for(let $n of[1,-1])Rt(k,er,sr,cr,tr,$n*ir,$n*ir,0,-0.9),Rt(se,er,sr,cr,tr,$n*ir,$n*ir,1,0.82),Rt(se,er,sr,cr,tr,$n*ir,$n*ir,0.55,0.45);if(Qn%2===0)for(let $n of[1,-1])We.push([er.x+er.nx*$n*ir,cr,er.z+er.nz*$n*ir])}}let Oe=(Bt,en)=>{if(!Bt.length)return;let Kn=new b;Kn.setAttribute("position",new c(Bt,3)),Kn.computeVertexNormals();let nr=new d(Kn,new w({color:en,side:p}));nr.castShadow=!0,nr.frustumCulled=!1,Ca.add(nr)};if(Oe(k,14276299),Oe(Te,6252643),Oe(se,16250608),We.length){let Bt=new ke(new _(0.16,1.1,0.16).translate(0,0.55,0),new w({color:16250608}),We.length),en=new o;We.forEach((Kn,nr)=>Bt.setMatrixAt(nr,en.makeTranslation(Kn[0],Kn[1],Kn[2]))),Bt.castShadow=!0,Bt.frustumCulled=!1,Ca.add(Bt)}}var Nf=()=>{};function qi(k,Te,se,We,Rt=!0){if(!se.length)return null;let Oe=new ke(k,Te,se.length);return se.forEach((Bt,en)=>{We(Bt,en),Oe.setMatrixAt(en,Io)}),Oe.castShadow=Rt,Oe.frustumCulled=!1,Ca.add(Oe),Oe}{let k=(Qn)=>0.8+di(Qn)%60/100;qi(new H(0.16,0.24,3,6).translate(0,1.5,0),new w({color:8018492}),ga.trees,(Qn,er)=>Io.compose(Eo.set(Qn[0],0,Qn[1]),hi.identity(),xi.setScalar(k(er))));let Te=qi(new ds(2.3,1).translate(0,4.4,0),new w({color:16777215}),ga.trees,(Qn,er)=>Io.compose(Eo.set(Qn[0],0,Qn[1]),hi.setFromAxisAngle(Wo,er),xi.setScalar(k(er)))),se=[6265429,7055711,5212749,8106600].map((Qn)=>new r(Qn));if(Te)ga.trees.forEach((Qn,er)=>Te.setColorAt(er,se[di(er)%4]));let We=(Qn)=>{let er=za(Qn[0],Qn[1],14,(tr)=>tr.road.c);if(!er)return Qn;let sr=Math.hypot(Qn[0]-er.x,Qn[1]-er.z)||1,cr=er.seg.road.w/2+1;return er.d>cr?Qn:[er.x+(er.d<0.3?er.seg.uz:(Qn[0]-er.x)/sr)*cr,er.z+(er.d<0.3?-er.seg.ux:(Qn[1]-er.z)/sr)*cr]},Rt=ga.street.signal.map(We),Oe=ga.street.bus.map(We),Bt=new w({color:2897201}),en=(Qn)=>Io.compose(Eo.set(Qn[0],0,Qn[1]),hi.identity(),xi.setScalar(1));qi(new H(0.08,0.1,5,6).translate(0,2.5,0),Bt,Rt,en),qi(new _(0.38,1.1,0.38).translate(0,4.7,0),Bt,Rt,en);let Kn=Rt.map((Qn,er)=>{let sr=Hs[er],cr=null,tr=1e9;if(sr){for(let $n of sr.nodes)for(let fr of $n.inc)if(fr.ph!==void 0){let gr=Fa(((Qn[0]-fr.a.x)*fr.ux+(Qn[1]-fr.a.z)*fr.uz)/fr.len,0,1),pr=Math.hypot(Qn[0]-fr.a.x-fr.ux*fr.len*gr,Qn[1]-fr.a.z-fr.uz*fr.len*gr);if(pr<tr)tr=pr,cr=fr.ph}}return{cl:sr,ph:cr,was:""}}),nr={r:[5.05,16730685],y:[4.7,16761395],g:[4.35,4054126]},ir=new r(3093810),ur=new r;for(let Qn in nr){let er=qi(new ee(0.13,8,6).translate(0,nr[Qn][0],0),new T({color:16777215}),Rt,(sr)=>Io.compose(Eo.set(sr[0],0,sr[1]),hi.identity(),xi.set(1.6,1,1.6)),!1);if(nr[Qn].push(er),er)Rt.forEach((sr,cr)=>er.setColorAt(cr,ir))}Nf=(Qn)=>Kn.forEach((er,sr)=>{let cr=er.ph===null?"g":us(er.cl,er.ph,Qn);if(cr===er.was)return;er.was=cr;for(let tr in nr){let $n=nr[tr][2];$n.setColorAt(sr,tr===cr?ur.set(nr[tr][1]):ir),$n.instanceColor.needsUpdate=!0}}),qi(new H(0.05,0.05,2.9,6).translate(0,1.45,0),new w({color:9080716}),Oe,en),qi(new _(0.7,0.55,0.07).translate(0,2.75,0),new w({color:2777016}),Oe,(Qn,er)=>Io.compose(Eo.set(Qn[0],0,Qn[1]),hi.setFromAxisAngle(Wo,er*1.3),xi.setScalar(1)))}var Ho=new q;{let k=new w({color:1779232}),Te=new w({color:16054004});Ho.add(new d(new _(5,1.8,7),Te)),Ho.rotors=[];for(let[se,We]of[[6,6],[-6,6],[6,-6],[-6,-6]]){let Rt=new d(new _(0.9,0.6,8.6),k);Rt.position.set(se/2,0.2,We/2),Rt.rotation.y=Math.atan2(se,We),Ho.add(Rt);let Oe=new d(new _(7,0.15,0.7),k);Oe.position.set(se,1.2,We),Ho.add(Oe),Ho.rotors.push(Oe)}Ho.scale.setScalar(0.16),Ho.visible=!1,Ca.add(Ho)}var vs=new d(new It(3.4,4,40).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:p}));vs.renderOrder=-1;vs.visible=!1;Ca.add(vs);function zd(k,Te){let se=Te>0?"roomL":"roomR";if(k[se]!==void 0)return k[se];let We=k.road.w/2+2,Rt=0;for(let Oe=0.4;Oe<=We+0.01;Oe+=0.4){let Bt=!0;for(let en=0;en<=k.len&&Bt;en+=2)if(Oo(k.a.x+k.ux*en+k.uz*Oe*Te,k.a.z+k.uz*en-k.ux*Oe*Te))Bt=!1;if(Bt&&Oo(k.b.x+k.uz*Oe*Te,k.b.z-k.ux*Oe*Te))Bt=!1;if(!Bt)break;Rt=Oe}return k[se]=Math.max(0,Rt-0.5)}function If(k,Te){if(!k.path){if(k.v=0,k!==Mr||ia.tour){if((k.wait-=Te)<0)k.wait=1.5+jo()*3,Li(k)}return}let se=k.path[k.i],We=se.road.w/2,Rt=se.road.c?(k.mode==="bike"?Math.max(We-0.9,0):We+1.3)+k.jit*0.5:k.jit*0.5,Oe=Fa(Rt,-zd(se,-1),zd(se,1)),Bt=se.b.x+se.uz*Oe,en=se.b.z-se.ux*Oe,Kn=Bt-k.x,nr=en-k.z,ir=Math.hypot(Kn,nr),ur=Vo(Math.atan2(Kn,nr)-k.ang),Qn=gf[k.mode]*(Math.abs(ur)>1.1?0.35:1),er=Math.min(Qn*Te,ir);k.ang+=Fa(ur,-5*Te,5*Te);let sr=k.x+Math.sin(k.ang)*er,cr=k.z+Math.cos(k.ang)*er;if(!ti(sr,cr)){let tr=Fa(((k.x-se.a.x)*se.ux+(k.z-se.a.z)*se.uz+er)/se.len,0,1),$n=se.a.x+(se.b.x-se.a.x)*tr,fr=se.a.z+(se.b.z-se.a.z)*tr,gr=Math.hypot($n-k.x,fr-k.z)||1,pr=Math.min(1,(er+0.02)/gr);if(sr=k.x+($n-k.x)*pr,cr=k.z+(fr-k.z)*pr,!ti(sr,cr)){let xr=za(k.x,k.z,30,lo);if(xr){let _r=Math.hypot(xr.x-k.x,xr.z-k.z)||1,Vn=Math.min(1,(er+0.02)/_r);sr=k.x+(xr.x-k.x)*Vn,cr=k.z+(xr.z-k.z)*Vn}}k.ang+=Fa(Vo(Math.atan2($n-k.x,fr-k.z)-k.ang),-5*Te,5*Te)}if(!ti(sr,cr)){if(k.wallT=(k.wallT||0)+Te,sr=k.x,cr=k.z,k.wallT>2){let tr=za(k.x,k.z,40,lo);if(tr)sr=tr.x,cr=tr.z;k.wallT=0}}else k.wallT=0;if(k.x=sr,k.z=cr,k.v=Qn,k.dist+=er,ir<Math.max(1.2,er*1.6)){if(k.node=se.b,++k.i>=k.path.length){let tr=k.goal;if(Bo(k,null),k.wait=2+jo()*2,k===Mr&&Wi(k))k.wait=8;if(k===Mr)_o(tr?"ถึงแล้ว: "+tr:"ถึงแล้ว")}}}function Vd(k,Te,se,We){if(!ti(k.x,k.z)){let ir=za(k.x,k.z,80,lo);if(ir)k.x=ir.x,k.z=ir.z}k.ang-=We*2.3*Te;let Rt=gf[Lo.run&&k.mode==="walk"?"run":k.mode]*(se>=0?se:se*0.5),Oe=k.x+Math.sin(k.ang)*Rt*Te,Bt=k.z+Math.cos(k.ang)*Rt*Te,{x:en,z:Kn}=k;if(ti(Oe,Bt))k.x=Oe,k.z=Bt;else if(ti(Oe,k.z))k.x=Oe;else if(ti(k.x,Bt))k.z=Bt;let nr=Math.hypot(k.x-en,k.z-Kn);k.v=Te?nr/Te:0,k.dist+=nr}Na("#e-stat").textContent=(bi.kind==="wasm"?`ตัวหาเส้นทางของคนและรถทำงานด้วย WebAssembly (engine.wasm ${bi.bytes.toLocaleString("en")} ไบต์) `:"ตัวหาเส้นทางทำงานด้วย JavaScript (โหลด WebAssembly ไม่ได้) ")+"ภาพ 3D วาด"+(oi.kind==="webgpu"?"ด้วย WebGPU":oi.why?`ด้วย WebGL (ขอ WebGPU แล้วไม่ได้: ${oi.why})`:"ด้วย WebGL");Na("#h-stat").textContent=`ตึกในภาพ ${ga.stats.buildings.toLocaleString("en")} หลัง มีความสูงจริงในแผนที่ ${ga.stats.height_known.toLocaleString("en")} หลัง ที่เหลือเป็นค่าสมมติ สีตึกและหน้าต่างก็สมมติ`;Na("#w-stat").textContent=`สถานที่ราชการ โรงเรียน โรงพยาบาล และเขตทหาร แสดงเป็นตึกบนแผนที่สาธารณะเท่านั้น ทางภายในและทางส่วนบุคคล ${ga.stats.ways_shut.toLocaleString("en")} เส้นวาดไว้ให้เห็น แต่ตัวการ์ตูนและรถไม่เข้าไป`;{let k={market:"store",ours:"store",place_of_worship:"landmark",park:"trees"},Te=[];for(let We of Pi){if(We.k==="government"||We.k==="school")continue;let Rt=We.node===Mr.node?[]:ro(Mr.node,We.node,"walk");if(Rt)Te.push({p:We,m:Jo(Rt)})}let se=(We)=>We.k==="ours"?2:We.n==="ตลาดนางเลิ้ง"?1:0;Te.sort((We,Rt)=>se(Rt.p)-se(We.p)||We.m-Rt.m);for(let{p:We,m:Rt}of Te.slice(0,9)){let Oe=document.createElement("button");Oe.innerHTML=`<i data-lucide="${k[We.k]||"map-pin"}"></i><span></span><small>${Math.round(Rt/10)*10} ม.</small>`,Oe.querySelector("span").textContent=We.n,Oe.onclick=()=>{if(Si(We.node.x,We.node.z,We.n),ia.view==="car")Co("follow")},Na("#goto").appendChild(Oe)}if(Lf&&Ua){let We=(Kn)=>Kn>=1000?(Kn/1000).toFixed(1)+" กม.":Kn+" ม.",Rt=(Kn,nr)=>Math.max(1,Math.round(Kn/(nr*1000/60))),Oe=Fr.exit.ref?`ทางออก ${Fr.exit.ref}`:"ทางออกที่ใกล้ป้ายที่สุด",Bt=(Kn)=>Kn.n?`ป้าย “${Kn.n}”`:"ป้ายที่ไม่มีชื่อในแผนที่",en=[["เดิน",`MRT หัวลำโพง (${Oe}) ไป${Bt(Fr.a)}`,`${We(Fr.w1)} · ราว ${Rt(Fr.w1,4.5)} นาที`],["รถเมล์",`สาย ${Ua.ref} ${Ua.name.includes("วนซ้าย")?"(วนซ้าย)":""} ผ่าน ${Ua.stops.length-2} ป้าย`,`${We(Ua.len)} · ราว ${Rt(Ua.len,12)} นาที`],["เดิน",`ลง${Bt(Fr.b)} เดินเข้าร้าน`,`${We(Fr.w2)} · ราว ${Rt(Fr.w2,4.5)} นาที`],["ถึง",Fr.shopName,""]];for(let[Kn,nr,ir]of en){let ur=document.createElement("li");ur.innerHTML="<b></b><span></span><small></small>",ur.children[0].textContent=Kn,ur.children[1].textContent=nr,ur.children[2].textContent=ir,Na("#trip-steps").appendChild(ur),Fr.steps.push(ur)}if(Fr.walkAll)Na("#trip-walk").textContent=`เทียบ: เดินอย่างเดียวจาก MRT หัวลำโพงถึงร้าน ${We(Fr.walkAll)} ราว ${Rt(Fr.walkAll,4.5)} นาที`;Na("#trip-go").onclick=Rl}else Na("#trip").hidden=!0;ys(sf)}function Ki(k){if(Mr.mode=k,vi(),Mr.auto&&Mr.path){let Te=Mr.path[Mr.path.length-1],se=Mr.goal;Mr.node=Ro(Mr.x,Mr.z);let We=ro(Mr.node,Te.b,k==="bike"?"bike":"walk");if(We)Bo(Mr,We,se)}}for(let k of document.querySelectorAll("#modes button[data-mode]"))k.onclick=()=>Ki(k.dataset.mode);for(let k of document.querySelectorAll("#speed button"))k.onclick=()=>{ia.speed=+k.dataset.speed,vi()};Na("#tour").onclick=()=>{if(yi(!ia.tour),!ia.tour)Bo(Mr,null),Mr.auto=!1};var Wd=new Ts,Hg=new O(Wo,0),Xd=new n;function Ll(k,Te){let se=ii.getBoundingClientRect(),We=null,Rt=1e9,Oe=(Bt,en,Kn,nr,ir,ur)=>{if(ki.set(Kn,nr,ir).project(no),ki.z>1)return;let Qn=Math.hypot((ki.x*0.5+0.5)*se.width+se.left-k,(-ki.y*0.5+0.5)*se.height+se.top-Te);if(Qn<ur&&Qn<Rt)Rt=Qn,We={kind:Bt,obj:en}};for(let Bt of Fo)if(Bt!==Mr||ia.view==="car")Oe("actor",Bt,Bt.x,1.2,Bt.z,30),Oe("actor",Bt,Bt.x,2.2,Bt.z,30);for(let Bt of Ja)if(Bt.path)Oe("car",Bt,Bt.x,1,Bt.z,30);return We}function Ff(k,Te){let se=ii.getBoundingClientRect();return Xd.set((k-se.left)/se.width*2-1,-((Te-se.top)/se.height)*2+1),Wd.setFromCamera(Xd,no),Wd.ray.intersectPlane(Hg,new e)}var Ui=null;ii.addEventListener("pointerdown",(k)=>{ia.settle=0,ia.drag=!0,Ui=[k.clientX,k.clientY,performance.now()]});ii.addEventListener("pointerup",(k)=>{if(ia.drag=!1,!Ui)return;if(k.button!==0){Ui=null;return}let Te=Math.hypot(k.clientX-Ui[0],k.clientY-Ui[1])<7&&performance.now()-Ui[2]<600;if(Ui=null,!Te)return;let se=Ll(k.clientX,k.clientY);if(se)return se.kind==="car"?bl(se.obj):(Tl(se.obj),_o("เปลี่ยนมาเป็นตัวนี้แล้ว"));let We=Ff(k.clientX,k.clientY);if(We&&Qi(We.x,We.z)&&We.distanceTo(no.position)<1800){if(ia.view==="car")Co("follow");Si(We.x,We.z)}});ii.addEventListener("pointercancel",()=>{ia.drag=!1,Ui=null});ii.addEventListener("pointermove",(k)=>{if(!ia.drag&&k.pointerType==="mouse")ii.style.cursor=Ll(k.clientX,k.clientY)?"pointer":"grab"});ii.addEventListener("wheel",()=>{ia.settle=0},{passive:!0});var kg={KeyW:1,ArrowUp:1,KeyS:1,ArrowDown:1,KeyA:1,ArrowLeft:1,KeyD:1,ArrowRight:1};addEventListener("keydown",(k)=>{if(k.metaKey||k.ctrlKey||k.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(k.target.tagName))return;if(kg[k.code])Do.add(k.code),k.preventDefault();else if(k.code==="Digit1")Ki("walk");else if(k.code==="Digit2")Ki("run");else if(k.code==="Digit3")Ki("bike");else if(k.code==="KeyV")Co({drone:"follow",follow:"eye",eye:"map",map:"drone",car:"drone"}[ia.view])});addEventListener("keyup",(k)=>Do.delete(k.code));addEventListener("blur",()=>Do.clear());{let k=Na("#stick"),Te=k.firstElementChild,se=null,We=(cr)=>{let tr=k.getBoundingClientRect(),$n=tr.width/2,fr=(cr.clientX-tr.left-$n)/$n,gr=(cr.clientY-tr.top-$n)/$n,pr=Math.hypot(fr,gr);if(pr>1)fr/=pr,gr/=pr;Te.style.transform=`translate(${fr*$n*0.6}px, ${gr*$n*0.6}px)`,Lo.t=Math.abs(fr)<0.18?0:fr,Lo.f=Math.abs(gr)<0.18?0:-gr,Lo.run=pr>=0.95&&Lo.f>0.5,k.classList.toggle("run",Lo.run)},Rt=()=>{se=null,Lo.f=Lo.t=0,Lo.run=!1,Te.style.transform="",k.classList.remove("run")};k.addEventListener("pointerdown",(cr)=>{se=cr.pointerId,k.setPointerCapture(se),We(cr),cr.preventDefault()}),k.addEventListener("pointermove",(cr)=>{if(cr.pointerId===se)We(cr)}),k.addEventListener("pointerup",Rt),k.addEventListener("pointercancel",Rt);let Oe=Na("#look"),Bt=Oe.firstElementChild,en=new ln,Kn=null,nr=0,ir=0,ur=0,Qn=0,er=(cr,tr)=>{en.setFromVector3(ao.copy(Qa.position).sub(Ga.target)),en.theta-=cr*0.008,en.phi=Fa(en.phi-tr*0.006,Ga.minPolarAngle,Ga.maxPolarAngle),Qa.position.setFromSpherical(en).add(Ga.target),ia.settle=0};Oe.addEventListener("pointerdown",(cr)=>{Kn=cr.pointerId,Oe.setPointerCapture(Kn),nr=ur=cr.clientX,ir=Qn=cr.clientY,ia.drag=!0,cr.preventDefault()}),Oe.addEventListener("pointermove",(cr)=>{if(cr.pointerId!==Kn)return;er((cr.clientX-nr)*(ia.view==="eye"?-0.5:1),cr.clientY-ir),nr=cr.clientX,ir=cr.clientY;let tr=Oe.clientWidth/2,$n=Fa((nr-ur)/tr,-1,1),fr=Fa((ir-Qn)/tr,-1,1);Bt.style.transform=`translate(${$n*tr*0.6}px, ${fr*tr*0.6}px)`});let sr=()=>{Kn=null,ia.drag=!1,Bt.style.transform=""};Oe.addEventListener("pointerup",sr),Oe.addEventListener("pointercancel",sr)}var Js=Na("#mini"),ba=Js.getContext("2d"),Of=60-Go[0],Bf=60-Go[1],Yi=document.createElement("canvas");{Yi.width=Go[2]-Go[0]+120,Yi.height=Go[3]-Go[1]+120;let k=Yi.getContext("2d");k.fillStyle="#e8ebe2",k.fillRect(0,0,Yi.width,Yi.height),k.translate(Of,Bf);let Te=(We,Rt)=>{k.fillStyle=Rt;for(let Oe of We)k.beginPath(),Oe.forEach((Bt,en)=>en?k.lineTo(Bt[0],Bt[1]):k.moveTo(Bt[0],Bt[1])),k.closePath(),k.fill()},se=(We,Rt,Oe)=>{k.strokeStyle=Rt,k.lineCap=k.lineJoin="round";for(let Bt of We)k.lineWidth=Oe||Bt.w,k.beginPath(),Bt.p.forEach((en,Kn)=>Kn?k.lineTo(en[0],en[1]):k.moveTo(en[0],en[1])),k.stroke()};Te(ga.grounds.filter((We)=>We.c==="g").map((We)=>We.p).concat(ga.parks),"#bcdba6"),Te(ga.water.map((We)=>We.p),"#6fb3c8"),se(ga.canals.filter((We)=>We.k==="canal"||We.k==="river"),"#6fb3c8",14),Te(ga.buildings.map((We)=>We.p),"#cfc9bc"),se(Fs,"#f7f4ea",3),se(li,"#ffffff"),se(li.filter((We)=>pi.test(We.k)),"#f3d98a")}{let k=Yi.getContext("2d");k.setTransform(1,0,0,1,Of,Bf),k.lineCap=k.lineJoin="round";let Te=(se,We,Rt,Oe)=>{k.strokeStyle=We,k.lineWidth=Rt,k.setLineDash(Oe||[]);for(let Bt of se)k.beginPath(),Bt.forEach((en,Kn)=>Kn?k.lineTo(en[0],en[1]):k.moveTo(en[0],en[1])),k.stroke();k.setLineDash([])};if(Te(ui.rail||[],"#6b5d4f",2),Te(ui.subway||[],"#1e4f9c",5,[14,10]),Ua){Te([Ua.line],"#f08a24",6),k.fillStyle="#fff",k.strokeStyle="#f08a24",k.lineWidth=3;for(let se of Ua.stops)k.beginPath(),k.arc(se.at[0],se.at[1],7,0,7),k.fill(),k.stroke()}k.fillStyle="#1e4f9c";for(let se of ui.stations||[])k.beginPath(),k.arc(se.at[0],se.at[1],11,0,7),k.fill()}function Kd(){let k=Math.min(devicePixelRatio,2),Te=Js.clientWidth*k;if(!Te)return;if(Js.width!==Te)Js.width=Js.height=Te;let se=ia.car||Mr,We=ia.view==="map"?900:300,Rt=Te/We,Oe=se.x+Of-We/2,Bt=se.z+Bf-We/2;ba.fillStyle="#e8ebe2",ba.fillRect(0,0,Te,Te),ba.drawImage(Yi,Oe,Bt,We,We,0,0,Te,Te);let en=(Kn,nr,ir)=>{ba.fillStyle=ir,ba.beginPath(),ba.arc((Kn.x-se.x+We/2)*Rt,(Kn.z-se.z+We/2)*Rt,nr*k,0,7),ba.fill()};for(let Kn of Ja)if(Kn.path)en(Kn,2,"#4c5a52");for(let Kn of Fo)if(Kn!==Mr)en(Kn,2.4,"#e5483b");if(Mr.path){ba.strokeStyle="#2b7de9",ba.lineWidth=2.5*k,ba.beginPath(),ba.moveTo((Mr.x-se.x+We/2)*Rt,(Mr.z-se.z+We/2)*Rt);for(let Kn of Mr.path.slice(Mr.i))ba.lineTo((Kn.b.x-se.x+We/2)*Rt,(Kn.b.z-se.z+We/2)*Rt);ba.stroke()}if(La.line.length>1)ba.strokeStyle="#e0a100",ba.lineWidth=3*k,ba.lineJoin="round",ba.beginPath(),La.line.forEach((Kn,nr)=>{let ir=(Kn[0]-se.x+We/2)*Rt,ur=(Kn[1]-se.z+We/2)*Rt;if(nr)ba.lineTo(ir,ur);else ba.moveTo(ir,ur)}),ba.stroke();{let Kn=(Za.at[0]-se.x)*Rt,nr=(Za.at[1]-se.z)*Rt,ir=Math.max(Math.abs(Kn),Math.abs(nr))/(Te/2-11*k),ur=ir>1?1/ir:1;ba.fillStyle="#0b5d3b",ba.strokeStyle="#ffc933",ba.lineWidth=3*k,ba.beginPath(),ba.arc(Te/2+Kn*ur,Te/2+nr*ur,6*k,0,7),ba.fill(),ba.stroke()}ba.save(),ba.translate((Mr.x-se.x+We/2)*Rt,(Mr.z-se.z+We/2)*Rt),ba.rotate(Math.atan2(Math.sin(Mr.ang),-Math.cos(Mr.ang))),ba.fillStyle="#1f5fbf",ba.strokeStyle="#fff",ba.lineWidth=2*k,ba.beginPath(),ba.moveTo(0,-8*k),ba.lineTo(6*k,6*k),ba.lineTo(0,3*k),ba.lineTo(-6*k,6*k),ba.closePath(),ba.stroke(),ba.fill(),ba.restore()}var qd=0;function Yd(k){if(k-qd<250)return;qd=k;let Te=za(Mr.x,Mr.z,45,(Rt)=>Rt.road.n),se=ga.places.map((Rt)=>[Math.hypot(Rt.at[0]-Mr.x,Rt.at[1]-Mr.z),Rt.n]).sort((Rt,Oe)=>Rt[0]-Oe[0])[0],We=[Te&&Te.seg.road.n,se&&se[0]<90&&"ใกล้ "+se[1]].filter(Boolean).join(" · ")||"นางเลิ้ง";Na("#where span").textContent=We,Na("#s-where").textContent=We,Na("#s-dist").textContent=Mr.dist<1000?Math.round(Mr.dist)+" ม.":(Mr.dist/1000).toFixed(2)+" กม.",Na("#s-speed").textContent=(Mr.v*3.6).toFixed(1),yd(k)}var jd={frames:0};function $d(){let k=Is.clientWidth,Te=Is.clientHeight;if(!k||!Te)return;ss.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(td/(k*Te)))),ss.setSize(k,Te,!1),Ti.setSize(k,Te),Qa.aspect=k/Te,Qa.fov=k<Te?68:55,Qa.updateProjectionMatrix()}new ResizeObserver($d).observe(Is);$d();Co("drone");Li(Mr);if(Mr.path)Mr.ang=Math.atan2(Mr.path[0].ux,Mr.path[0].uz),$s(Mr.ang);var yl=performance.now(),el=1,Zd=0,Ni=0;function Hf(k){if(k-yl<nd){requestAnimationFrame(Hf);return}let Te=Math.min((k-yl)/1000,0.05);yl=k,jd.frames++;let se=Te*ia.speed,We=k/1000,Rt=Lo.f,Oe=Lo.t;if(Do.has("KeyW")||Do.has("ArrowUp"))Rt+=1;if(Do.has("KeyS")||Do.has("ArrowDown"))Rt-=1;if(Do.has("KeyD")||Do.has("ArrowRight"))Oe+=1;if(Do.has("KeyA")||Do.has("ArrowLeft"))Oe-=1;if(Rt=Fa(Rt,-1,1),Oe=Fa(Oe,-1,1),(Rt||Oe)&&Mr.auto){if(Mr.auto=!1,yi(!1),Mr.auto=!1,Bo(Mr,null),ia.view==="car"||ia.view==="map"||ia.view==="drone")Co("follow")}for(let er of Fo){if(er===Fr.rider)continue;if(er===Mr&&!er.auto)Vd(er,se,Rt,Oe);else If(er,se);ud(er,se)}if(Ni+=se*1000,Mf(se,Ni),Nf(Ni),yf(Ni),Rf!==Mr.path)wf();let Bt=ia.car||Mr,en=Qa.position.distanceTo(Ga.target);if(Vi.position.set(Mr.x,Mr.y+0.06,Mr.z),Vi.scale.setScalar(Fa(en/14,1,40)),Vi.material.opacity=0.6+0.25*Math.sin(We*4),gs.position.set(Mr.x,Mr.y+3.4+en/30,Mr.z),gs.visible=ia.view==="map"||ia.view==="car"||!!Fr.rider,Vi.visible=!(Fr.rider&&ia.car===Fr.bus),wi.scale.setScalar(Fa(en/20,1,30)*(1+0.1*Math.sin(We*5))),vs.visible=Ho.visible=!!ia.car,ia.car){let er=ia.car;vs.position.set(er.x,(er.y||0)+0.06,er.z),Ho.position.lerp(ao.set(er.x-Math.sin(er.ang)*5,6.5+Math.sin(We*1.7)*0.2,er.z-Math.cos(er.ang)*5),1-Math.exp(-Te/0.4)),Ho.rotation.y=er.ang;for(let sr of Ho.rotors)sr.rotation.y+=Te*38}let Kn=Pf[ia.view];ao.set(Bt.x,Kn.y+(ia.view==="map"?0:Bt.y||0),Bt.z).sub(Ga.target),Qa.position.add(ao),Ga.target.add(ao);let nr=Vo(Bt.ang-js);if($s(Bt.ang),ia.view!=="map"&&!ia.drag)ao.copy(Qa.position).sub(Ga.target).applyAxisAngle(Wo,nr),Qa.position.copy(Ga.target).add(ao);if(ia.settle>0){ia.settle-=Te;let er=Kn.off(Math.sin(Bt.ang),Math.cos(Bt.ang)).add(Ga.target);Qa.position.lerp(er,1-Math.exp(-Te/0.22))}Ga.update(),no.copy(Qa);let ir=1;if(ia.view==="follow"||ia.view==="car"||ia.view==="drone"){ao.copy(Qa.position).sub(Ga.target),ir=0.25;for(let er of[1,0.85,0.7,0.56,0.44,0.34]){let sr=Oo(Ga.target.x+ao.x*er,Ga.target.z+ao.z*er);if(!sr||Ga.target.y+ao.y*er>sr.hh+0.6){ir=er;break}}}if(el+=(ir-el)*(ir<el?0.45:0.06),el<0.995)no.position.copy(Ga.target).add(ao.copy(Qa.position).sub(Ga.target).multiplyScalar(el));let ur=Fa(en/45,0.12,25);if(Math.abs(ur/no.near-1)>0.1||no.aspect!==Qa.aspect)Qa.near=ur,Qa.updateProjectionMatrix();no.near=Qa.near,no.updateProjectionMatrix(),no.updateMatrixWorld(),Ca.fog.near=Math.max(140,en*1.3),Ca.fog.far=Math.max(1500,en*5),od.position.set(no.position.x,0,no.position.z);let Qn=Fa(en*2.4,70,480);if(Math.abs(Qn/Zd-1)>0.12){Zd=Qn;let er=No.shadow.camera;er.left=er.bottom=-Qn,er.right=er.top=Qn,er.updateProjectionMatrix(),Hi.scale.set(Qn*2.2,1,Qn*2.2)}No.target.position.set(Bt.x,0,Bt.z),No.position.copy(No.target.position).addScaledVector(ad,600),Hi.position.set(Bt.x,0.03,Bt.z),kd(k),oi.draw(Ca,no),Ti.render(Ca,no),Ld(k),Kd(),Yd(k),requestAnimationFrame(Hf)}vi();Ds.remove();requestAnimationFrame(Hf);function Gg(k,Te=0.05){for(let se=0;se<k/Te;se++){Ni+=Te*1000;for(let We of Fo){if(We===Fr.rider)continue;if(If(We,Te),fo.walkSteps++,Oo(We.x,We.z)&&!(za(We.x,We.z,3,lo)&&si.d<=1.6)){if(fo.inWall++,fo.walls.length<30){let Rt=We.path&&We.path[We.i];fo.walls.push([We.id,We.mode,+We.x.toFixed(1),+We.z.toFixed(1),Rt?Rt.road.k+" "+Rt.road.n+" w"+Rt.road.w+" len"+Math.round(Rt.len):"no path",za(We.x,We.z,30,lo)?+si.d.toFixed(1):-1,ti(We.x,We.z)])}}}Mf(Te,Ni),yf(Ni)}return yl=performance.now(),{...fo,hitPairs:fo.hitPairs.size}}var zg={guide:La,newRound:Zs,bar:Za,gpu:{kind:oi.kind,why:oi.why},stats:jd,renderer:ss,trip:Fr,startTrip:Rl,get simNow(){return Ni},soak:Gg,heightAt:fs,lightOf:us,sigOf:Hs,engine:bi,routeJS:mf,routeWasm:xl,nodeList:go,city:ga,state:ia,actors:Fo,cars:Ja,traffic:fo,errors:$i,camera:Qa,eyeCam:no,controls:Ga,allowed:ti,inBuilding:Oo,nearSeg:za,nearestNode:Ro,route:ro,pickAt:Ll,groundAt:Ff,goTo:Si,setHero:Tl,setView:Co,setMode:Ki,setTour:yi,rideWith:bl,placeNodes:Pi,keys:Do,joy:Lo,KINDS:Ai,get hero(){return Mr}};window.demo=zg;
