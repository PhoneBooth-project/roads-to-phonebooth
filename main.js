import{Gt,re,Xe,jn,un,Jn,ie,Ye,te,J,m,p,I,G,fe,pe,me,ge,B,cn,dn,hn,fn,ae,pn,mn,gn,Ke,Ze,xn,_n,yn,bn,vn,Sn,Tn,Mn,wn,An,En,Cn,zt,Rn,Nn,Pn,Ln,es,ts,ns,N,Dn,Fn,In,Bn,ws,Un,On,Q,Y,Me,we,Ae,oe,je,g,Ee,xe,y,Vt,z,v,Ce,le,K,C,x,f,b,Ht,Wt,F,qt,$t,Je,Re,E,R,M,Ne,_e,P,ye,Qe,Pe,Le,De,Fe,Xt,Yt,Kt,Zt,et,tt,nt,st,rt,be,it,at,ot,lt,ut,ct,dt,ht,ft,pt,mt,gt,xt,_t,yt,bt,vt,St,Tt,Mt,ve,wt,At,rs,Z,Et,jt,Jt,i,kn,Ct,Gn,Se,He,zn,ue,Qt,Es,Ie,is,as,Nt,s,t,h,or,Hn,W,Be,Ue,Wn,n,U,e,l,a,A,u,ce,tn,qn,o,os,V,q,Pt,r,ls,Lt,X,Dt,Ft,c,S,O,Xn,T,d,de,ke,Ge,nn,ne,xs,L,sn,_s,_,Yn,H,ze,cs,ds,he,Bt,qe,ee,hs,rn,an,j,Ps,lr,$e,Ls,w,Us,Os,Ut,D,on,Ot,Ve,Zn,Ts,ln,Ms,kt}from"./main-0zmmg61y.js";var iu,Hl,sl,su=(k,Te)=>{for(var[se,Oe,We]of iu||[])for(var Rt=[k],It=globalThis,Vn=It.document,fr,rr,sr,cr,ur;rr=Rt.pop();)if(!Hl[rr]&&(sr=Oe[rr])){Hl[rr]=1;for(cr=1;cr<sr.length;cr++)Rt.push(We[sr[cr]]);if(!Te&&rr!==k&&(fr=Vn&&Vn.head)){if(sl===void 0)sl=(cr=Vn.querySelector("meta[property=csp-nonce]"))&&(cr.nonce||cr.getAttribute("nonce"))||"";if(ur=Vn.createElement("link"),ur.rel="modulepreload",ur.crossOrigin="",sl)ur.nonce=sl;ur.href=new It.URL(sr[0],se),fr.appendChild(ur)}}},_c=(k,Te,se,Oe)=>{for(var We={},Rt=0;Rt<Te.length;Rt++)We[Te[Rt]]=se[Rt];(iu||=[]).push([k,We,Te]),Hl||={},su(Te[Oe],1)};_c(import.meta.url,["8k4d856f","379q4xaw","0zmmg61y"],[["./main.js",2],["./webgpu-379q4xaw.js",2],["./main-0zmmg61y.js"]],0);
var Ns="26.12.24-alpha.1825";function Pu(){let k=null,Te=!1,se=null,Oe=null;function We(Rt,It){Oe=k.requestAnimationFrame(We),se(Rt,It)}return{start:function(){if(Te===!0)return;if(se===null)return;if(k===null)return;Oe=k.requestAnimationFrame(We),Te=!0},stop:function(){if(k!==null)k.cancelAnimationFrame(Oe);Te=!1},setAnimationLoop:function(Rt){se=Rt},setContext:function(Rt){k=Rt}}}function Rc(k){let Te=new WeakMap;function se(fr,rr){let{array:sr,usage:cr}=fr,ur=sr.byteLength,tr=k.createBuffer();k.bindBuffer(rr,tr),k.bufferData(rr,sr,cr),fr.onUploadCallback();let er;if(sr instanceof Float32Array)er=k.FLOAT;else if(typeof Float16Array<"u"&&sr instanceof Float16Array)er=k.HALF_FLOAT;else if(sr instanceof Uint16Array)er=k.UNSIGNED_SHORT;else if(sr instanceof Int16Array)er=k.SHORT;else if(sr instanceof Uint32Array)er=k.UNSIGNED_INT;else if(sr instanceof Int32Array)er=k.INT;else if(sr instanceof Int8Array)er=k.BYTE;else if(sr instanceof Uint8Array)er=k.UNSIGNED_BYTE;else if(sr instanceof Uint8ClampedArray)er=k.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+sr);return{buffer:tr,type:er,bytesPerElement:sr.BYTES_PER_ELEMENT,version:fr.version,size:ur}}function Oe(fr,rr,sr){let{array:cr,updateRanges:ur}=rr;if(k.bindBuffer(sr,fr),ur.length===0)k.bufferSubData(sr,0,cr);else{ur.sort(We);let tr=0;for(let er=1;er<ur.length;er++){let dr=ur[tr],Qn=ur[er];if(Qn.start<=dr.start+dr.count+1)dr.count=Math.max(dr.count,Qn.start+Qn.count-dr.start);else++tr,ur[tr]=Qn}ur.length=tr+1;for(let er=0,dr=ur.length;er<dr;er++){let Qn=ur[er];k.bufferSubData(sr,Qn.start*cr.BYTES_PER_ELEMENT,cr,Qn.start,Qn.count)}rr.clearUpdateRanges()}rr.onUploadCallback()}function We(fr,rr){return fr.start-rr.start}function Rt(fr){if(fr.isInterleavedBufferAttribute)fr=fr.data;return Te.get(fr)}function It(fr){if(fr.isInterleavedBufferAttribute)fr=fr.data;let rr=Te.get(fr);if(rr)k.deleteBuffer(rr.buffer),Te.delete(fr)}function Vn(fr,rr){if(fr.isInterleavedBufferAttribute)fr=fr.data;if(fr.isGLBufferAttribute){let cr=Te.get(fr);if(!cr||cr.version<fr.version)Te.set(fr,{buffer:fr.buffer,type:fr.type,bytesPerElement:fr.elementSize,version:fr.version});return}let sr=Te.get(fr);if(sr===void 0)Te.set(fr,se(fr,rr));else if(sr.version<fr.version){if(sr.size!==fr.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Oe(sr.buffer,fr,rr),sr.version=fr.version}}return{get:Rt,remove:It,update:Vn}}var Cc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wc=`#ifdef USE_ALPHAHASH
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
#endif`,Pc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uc=`#ifdef USE_AOMAP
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
#endif`,Nc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ic=`#ifdef USE_BATCHING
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
#endif`,Oc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kc=`#ifdef USE_IRIDESCENCE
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
#endif`,Gc=`#ifdef USE_BUMPMAP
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
#endif`,zc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jc=`#define PI 3.141592653589793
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
} // validated`,$c=`vec3 transformedNormal = objectNormal;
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
#endif`,Qc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_p=`#ifdef USE_ANISOTROPY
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,bp=`uniform sampler2D dfgLUT;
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
}`,Ap=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform float backgroundBlurriness;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Nm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Km=`#define NORMAL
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
}`,Ym=`#define PHONG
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
}`,Zm=`#define PHONG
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
}`,jm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,Jm=`#define TOON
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
}`,eh=`uniform float size;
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
}`,th=`uniform vec3 diffuse;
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
}`,nh=`#include <common>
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
}`,rh=`uniform vec3 color;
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
}`,ah=`uniform float rotation;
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
}`,oh=`uniform vec3 diffuse;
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
}`,Pa={alphahash_fragment:Cc,alphahash_pars_fragment:wc,alphamap_fragment:Pc,alphamap_pars_fragment:Lc,alphatest_fragment:yc,alphatest_pars_fragment:Dc,aomap_fragment:Uc,aomap_pars_fragment:Nc,batching_pars_vertex:Ic,batching_vertex:Oc,begin_vertex:Fc,beginnormal_vertex:Bc,bsdfs:Hc,iridescence_fragment:kc,bumpmap_pars_fragment:Gc,clipping_planes_fragment:zc,clipping_planes_pars_fragment:Vc,clipping_planes_pars_vertex:Wc,clipping_planes_vertex:Xc,color_fragment:qc,color_pars_fragment:Kc,color_pars_vertex:Yc,color_vertex:Zc,common:jc,defaultnormal_vertex:$c,displacementmap_pars_vertex:Qc,displacementmap_vertex:Jc,emissivemap_fragment:ep,emissivemap_pars_fragment:tp,colorspace_fragment:np,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:_p,envmap_vertex:lp,fog_vertex:fp,fog_pars_vertex:up,fog_fragment:dp,fog_pars_fragment:cp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:xp,lights_pars_begin:gp,lights_toon_fragment:Sp,lights_toon_pars_fragment:vp,lights_phong_fragment:Ep,lights_phong_pars_fragment:Mp,lights_physical_fragment:Tp,lights_physical_pars_fragment:bp,lights_fragment_begin:Ap,lights_fragment_maps:Rp,lights_fragment_end:Cp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:Dp,map_fragment:Up,map_pars_fragment:Np,map_particle_fragment:Ip,map_particle_pars_fragment:Op,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:Hp,morphcolor_vertex:kp,morphnormal_vertex:Gp,morphtarget_pars_vertex:zp,morphtarget_vertex:Vp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Kp,normal_vertex:Yp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:Jp,opaque_fragment:em,packing:tm,premultiplied_alpha_fragment:nm,project_vertex:rm,dithering_fragment:am,dithering_pars_fragment:om,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:fm,shadowmap_vertex:um,shadowmask_pars_fragment:dm,skinbase_vertex:cm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:hm,specularmap_fragment:xm,specularmap_pars_fragment:gm,tonemapping_fragment:_m,tonemapping_pars_fragment:Sm,transmission_fragment:vm,transmission_pars_fragment:Em,uv_pars_fragment:Mm,uv_pars_vertex:Tm,uv_vertex:bm,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:wm,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:ym,depth_vert:Dm,depth_frag:Um,distance_vert:Nm,distance_frag:Im,equirect_vert:Om,equirect_frag:Fm,linedashed_vert:Bm,linedashed_frag:Hm,meshbasic_vert:km,meshbasic_frag:Gm,meshlambert_vert:zm,meshlambert_frag:Vm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Km,meshphong_vert:Ym,meshphong_frag:Zm,meshphysical_vert:jm,meshphysical_frag:$m,meshtoon_vert:Qm,meshtoon_frag:Jm,points_vert:eh,points_frag:th,shadow_vert:nh,shadow_frag:rh,sprite_vert:ah,sprite_frag:oh};class cl extends ce{constructor(k=1,Te={}){super(k,k,Te);this.isWebGLCubeRenderTarget=!0;let se={width:k,height:k,depth:1},Oe=[se,se,se,se,se,se];this.texture=new ne(Oe),this._setTextureOptions(Te),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(k,Te){this.texture.type=Te.type,this.texture.colorSpace=Te.colorSpace,this.texture.generateMipmaps=Te.generateMipmaps,this.texture.minFilter=Te.minFilter,this.texture.magFilter=Te.magFilter;let se={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Oe=new _(5,5,5),We=new $e({name:"CubemapFromEquirect",uniforms:an(se.uniforms),vertexShader:se.vertexShader,fragmentShader:se.fragmentShader,side:m,blending:I});We.uniforms.tEquirect.value=Te;let Rt=new d(Oe,We),It=Te.minFilter;if(Te.minFilter===z)Te.minFilter=y;return new Ve(1,10,this).update(k,Rt),Te.minFilter=It,Rt.geometry.dispose(),Rt.material.dispose(),this}clear(k,Te=!0,se=!0,Oe=!0){let We=k.getRenderTarget();for(let Rt=0;Rt<6;Rt++)k.setRenderTarget(this,Rt),k.clear(Te,se,Oe);k.setRenderTarget(We)}}class Vl{constructor(k,Te){this._renderer=k,this._name=Te,this._cubeCamera=new Ve(1,10,null),this._boxMesh=new d(new _(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(k,Te){let se;if(k.mapping===Q||k.mapping===Y){if(this._cubemapMaterial===null)this._cubemapMaterial=fu(this._name);se=this._cubemapMaterial,se.uniforms.flipEnvMap.value=k.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=lu(this._name);se=this._equirectMaterial}return se.uniforms.envMap.value=k,this.render(Te,0,se),Te}render(k,Te,se){let Oe=this._boxMesh,We=this._cubeCamera;Oe.material=se,We.renderTarget=k,We.activeMipmapLevel=Te;let Rt=k.width>>Te;k.viewport.set(0,0,Rt,Rt),We.update(this._renderer,Oe),k.viewport.set(0,0,k.width,k.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=fu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=lu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(k){this._boxMesh.material=k,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ul(k,Te,se){return new cl(k,{minFilter:z,generateMipmaps:Te,type:b,colorSpace:jt,depthBuffer:se})}function ji(k,Te,se){return new $e({name:k,uniforms:Te,vertexShader:Pa.cube_vert,fragmentShader:se,side:m,blending:I,depthTest:!1,depthWrite:!1})}function lu(k){return ji(k+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fu(k){return ji(k+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ih=256,uu=256,sh=512;class Lu{constructor(k){this._cubeMapGenerator=new Vl(k,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(k,Te,se=null){let Oe=Te*9-1,We=(Oe<0?Math.max(Oe+1,0):Math.pow(2,Oe))/64,Rt=Math.min(Math.max(Ue(6/We),16),ih),It=Math.min(2*Rt,uu),Vn=2/It,fr=2/Rt,rr=Math.max(Math.sqrt(Math.max(We*We-fr*fr/3-Vn*Vn/6,0)),0.25*fr);if(se!==null&&se.width!==Rt)se.dispose(),se=null;if(se===null)se=ul(Rt,!1,!1),se.texture.minFilter=y;let sr=this._getSourceTarget(k);if(this._blurMaterial===null)this._blurMaterial=lh();let cr=this._blurMaterial.uniforms;return cr.envMap.value=sr.texture,cr.falloff.value=-0.5/(rr*rr),cr.level.value=Math.log2(sr.width/It),cr.sourceSize.value=It,cr.radius.value=Rt>16?Math.ceil(4*rr/Vn):0,this._cubeMapGenerator.render(se,0,this._blurMaterial),se}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(k){let Te=k.image,Oe=k.mapping===Q||k.mapping===Y?Te[0].width||Te[0].image.width:Te.width/8,We=Math.min(Math.max(Ue(Oe),uu),sh);if(this._sourceTarget!==null&&this._sourceTarget.width!==We)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ul(We,!0,!1);return this._cubeMapGenerator.fromTexture(k,this._sourceTarget),this._sourceTarget}}function lh(){return ji("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var la={common:{diffuse:{value:new r(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l}},envmap:{envMap:{value:null},envMapRotation:{value:new l},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l},normalScale:{value:new n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new r(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new r(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0},uvTransform:{value:new l}},sprite:{diffuse:{value:new r(16777215)},opacity:{value:1},center:{value:new n(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}}},ri={basic:{uniforms:j([la.common,la.specularmap,la.envmap,la.aomap,la.lightmap,la.fog]),vertexShader:Pa.meshbasic_vert,fragmentShader:Pa.meshbasic_frag},lambert:{uniforms:j([la.common,la.specularmap,la.envmap,la.aomap,la.lightmap,la.emissivemap,la.bumpmap,la.normalmap,la.displacementmap,la.fog,la.lights,{emissive:{value:new r(0)},envMapIntensity:{value:1}}]),vertexShader:Pa.meshlambert_vert,fragmentShader:Pa.meshlambert_frag},phong:{uniforms:j([la.common,la.specularmap,la.envmap,la.aomap,la.lightmap,la.emissivemap,la.bumpmap,la.normalmap,la.displacementmap,la.fog,la.lights,{emissive:{value:new r(0)},specular:{value:new r(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pa.meshphong_vert,fragmentShader:Pa.meshphong_frag},standard:{uniforms:j([la.common,la.envmap,la.aomap,la.lightmap,la.emissivemap,la.bumpmap,la.normalmap,la.displacementmap,la.roughnessmap,la.metalnessmap,la.fog,la.lights,{emissive:{value:new r(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pa.meshphysical_vert,fragmentShader:Pa.meshphysical_frag},toon:{uniforms:j([la.common,la.aomap,la.lightmap,la.emissivemap,la.bumpmap,la.normalmap,la.displacementmap,la.gradientmap,la.fog,la.lights,{emissive:{value:new r(0)}}]),vertexShader:Pa.meshtoon_vert,fragmentShader:Pa.meshtoon_frag},matcap:{uniforms:j([la.common,la.bumpmap,la.normalmap,la.displacementmap,la.fog,{matcap:{value:null}}]),vertexShader:Pa.meshmatcap_vert,fragmentShader:Pa.meshmatcap_frag},points:{uniforms:j([la.points,la.fog]),vertexShader:Pa.points_vert,fragmentShader:Pa.points_frag},dashed:{uniforms:j([la.common,la.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pa.linedashed_vert,fragmentShader:Pa.linedashed_frag},depth:{uniforms:j([la.common,la.displacementmap]),vertexShader:Pa.depth_vert,fragmentShader:Pa.depth_frag},normal:{uniforms:j([la.common,la.bumpmap,la.normalmap,la.displacementmap,{opacity:{value:1}}]),vertexShader:Pa.meshnormal_vert,fragmentShader:Pa.meshnormal_frag},sprite:{uniforms:j([la.sprite,la.fog]),vertexShader:Pa.sprite_vert,fragmentShader:Pa.sprite_frag},background:{uniforms:{uvTransform:{value:new l},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pa.background_vert,fragmentShader:Pa.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l}},vertexShader:Pa.backgroundCube_vert,fragmentShader:Pa.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pa.cube_vert,fragmentShader:Pa.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pa.equirect_vert,fragmentShader:Pa.equirect_frag},distance:{uniforms:j([la.common,la.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Pa.distance_vert,fragmentShader:Pa.distance_frag},shadow:{uniforms:j([la.lights,la.fog,{color:{value:new r(0)},opacity:{value:1}}]),vertexShader:Pa.shadow_vert,fragmentShader:Pa.shadow_frag}};ri.physical={uniforms:j([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l},clearcoatNormalScale:{value:new n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new l},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l},sheen:{value:0},sheenColor:{value:new r(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l},transmissionSamplerSize:{value:new n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l},attenuationDistance:{value:0},attenuationColor:{value:new r(0)},specularColor:{value:new r(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l},anisotropyVector:{value:new n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l}}]),vertexShader:Pa.meshphysical_vert,fragmentShader:Pa.meshphysical_frag};var ll={r:0,b:0,g:0},fh=new o,yu=new l;yu.set(-1,0,0,0,1,0,0,0,1);function uh(k,Te,se,Oe,We,Rt){let It=new r(0),Vn=We===!0?0:1,fr,rr,sr=null,cr=0,ur=null,tr=new WeakMap,er=null;function dr(vr){let Sr=vr.isScene===!0?vr.background:null;if(Sr&&Sr.isTexture){let Kn=Sr.mapping;if((Kn===Q||Kn===Y||Kn===Me||Kn===we)&&vr.backgroundBlurriness>0&&Sr.isPMREMTexture===!1)Sr=Qn(vr);else Sr=Te.get(Sr)}return Sr}function Qn(vr){let Sr=vr.background,Kn=tr.get(vr);if(Kn===void 0)Kn={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){Kn.texture.removeEventListener("dispose",Kn.onTextureDispose),Kn.texture=null,Kn.renderTarget.dispose(),Kn.renderTarget=null}},tr.set(vr,Kn);let nr=vr.backgroundBlurriness;if(Kn.texture!==Sr||Kn.version!==Sr.pmremVersion||Kn.blurriness!==nr){let mr=Sr.image;if(!(mr&&(Sr.isCubeTexture===!0?mr.length===6&&mr.includes(void 0)===!1:mr.height>0)))return null;if(er===null)er=new Lu(k);if(Kn.renderTarget=er.fromTexture(Sr,nr,Kn.renderTarget),Kn.texture!==Sr){if(Kn.texture!==null)Kn.texture.removeEventListener("dispose",Kn.onTextureDispose);Sr.addEventListener("dispose",Kn.onTextureDispose),Kn.texture=Sr}Kn.version=Sr.pmremVersion,Kn.blurriness=nr}return Kn.renderTarget.texture}function $n(vr){let Sr=!1,Kn=dr(vr);if(Kn===null)_r(It,Vn);else if(Kn&&Kn.isColor)_r(Kn,1),Sr=!0;let nr=k.xr.getEnvironmentBlendMode();if(nr==="additive")se.buffers.color.setClear(0,0,0,1,Rt);else if(nr==="alpha-blend")se.buffers.color.setClear(0,0,0,0,Rt);if(k.autoClear||Sr)se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),k.clear(k.autoClearColor,k.autoClearDepth,k.autoClearStencil)}function hr(vr,Sr){let Kn=dr(Sr);if(Kn&&Kn.isCubeTexture){if(rr===void 0)rr=new d(new _(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:an(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:m,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),rr.geometry.deleteAttribute("normal"),rr.geometry.deleteAttribute("uv"),rr.onBeforeRender=function(nr,mr,wr){this.matrixWorld.copyPosition(wr.matrixWorld)},Object.defineProperty(rr.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Oe.update(rr);if(rr.material.uniforms.envMap.value=Kn,rr.material.uniforms.backgroundBlurriness.value=Sr.backgroundBlurriness,rr.material.uniforms.backgroundIntensity.value=Sr.backgroundIntensity,rr.material.uniforms.backgroundRotation.value.setFromMatrix4(fh.makeRotationFromEuler(Sr.backgroundRotation)).transpose(),Kn.isRenderTargetTexture===!1)rr.material.uniforms.backgroundRotation.value.premultiply(yu);if(rr.material.toneMapped=a.getTransfer(Kn.colorSpace)!==i,sr!==Kn||cr!==Kn.version||ur!==k.toneMapping)rr.material.needsUpdate=!0,sr=Kn,cr=Kn.version,ur=k.toneMapping;rr.layers.enableAll(),vr.unshift(rr,rr.geometry,rr.material,0,0,null)}else if(Kn&&Kn.isTexture){if(fr===void 0)fr=new d(new he(2,2),new $e({name:"BackgroundMaterial",uniforms:an(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:J,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),fr.geometry.deleteAttribute("normal"),Object.defineProperty(fr.material,"map",{get:function(){return this.uniforms.t2D.value}}),Oe.update(fr);if(fr.material.uniforms.t2D.value=Kn,fr.material.uniforms.backgroundIntensity.value=Sr.backgroundIntensity,fr.material.toneMapped=a.getTransfer(Kn.colorSpace)!==i,Kn.matrixAutoUpdate===!0)Kn.updateMatrix();if(fr.material.uniforms.uvTransform.value.copy(Kn.matrix),sr!==Kn||cr!==Kn.version||ur!==k.toneMapping)fr.material.needsUpdate=!0,sr=Kn,cr=Kn.version,ur=k.toneMapping;fr.layers.enableAll(),vr.unshift(fr,fr.geometry,fr.material,0,0,null)}}function _r(vr,Sr){vr.getRGB(ll,Ps(k)),se.buffers.color.setClear(ll.r,ll.g,ll.b,Sr,Rt)}function xr(){if(rr!==void 0)rr.geometry.dispose(),rr.material.dispose(),rr=void 0;if(fr!==void 0)fr.geometry.dispose(),fr.material.dispose(),fr=void 0;if(tr=new WeakMap,er!==null)er.dispose(),er=null}return{getClearColor:function(){return It},setClearColor:function(vr,Sr=1){It.set(vr),Vn=Sr,_r(It,Vn)},getClearAlpha:function(){return Vn},setClearAlpha:function(vr){Vn=vr,_r(It,Vn)},render:$n,addToRenderList:hr,dispose:xr}}function dh(k,Te){let se=k.getParameter(k.MAX_VERTEX_ATTRIBS),Oe={},We=ur(null),Rt=We,It=!1;function Vn(br,Lr,en,Rr,Dr){let Br=!1,Tr=cr(br,Rr,en,Lr);if(Rt!==Tr)Rt=Tr,rr(Rt.object);if(Br=tr(br,Rr,en,Dr),Br)er(br,Rr,en,Dr);if(Dr!==null)Te.update(Dr,k.ELEMENT_ARRAY_BUFFER);if(Br||It){if(It=!1,xr(br,Lr,en,Rr),Dr!==null)k.bindBuffer(k.ELEMENT_ARRAY_BUFFER,Te.get(Dr).buffer)}}function fr(){return k.createVertexArray()}function rr(br){return k.bindVertexArray(br)}function sr(br){return k.deleteVertexArray(br)}function cr(br,Lr,en,Rr){let Dr=Rr.wireframe===!0,Br=Oe[Lr.id];if(Br===void 0)Br={},Oe[Lr.id]=Br;let Tr=br.isInstancedMesh===!0?br.id:0,qr=Br[Tr];if(qr===void 0)qr={},Br[Tr]=qr;let Fr=qr[en.id];if(Fr===void 0)Fr={},qr[en.id]=Fr;let Wr=Fr[Dr];if(Wr===void 0)Wr=ur(fr()),Fr[Dr]=Wr;return Wr}function ur(br){let Lr=[],en=[],Rr=[];for(let Dr=0;Dr<se;Dr++)Lr[Dr]=0,en[Dr]=0,Rr[Dr]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Lr,enabledAttributes:en,attributeDivisors:Rr,object:br,attributes:{},index:null}}function tr(br,Lr,en,Rr){let Dr=Rt.attributes,Br=Lr.attributes,Tr=0,qr=en.getAttributes();for(let Fr in qr)if(qr[Fr].location>=0){let ma=Dr[Fr],ca=Br[Fr];if(ca===void 0){if(Fr==="instanceMatrix"&&br.instanceMatrix)ca=br.instanceMatrix;if(Fr==="instanceColor"&&br.instanceColor)ca=br.instanceColor}if(ma===void 0)return!0;if(ma.attribute!==ca)return!0;if(ca&&ma.data!==ca.data)return!0;Tr++}if(Rt.attributesNum!==Tr)return!0;if(Rt.index!==Rr)return!0;return!1}function er(br,Lr,en,Rr){let Dr={},Br=Lr.attributes,Tr=0,qr=en.getAttributes();for(let Fr in qr)if(qr[Fr].location>=0){let ma=Br[Fr];if(ma===void 0){if(Fr==="instanceMatrix"&&br.instanceMatrix)ma=br.instanceMatrix;if(Fr==="instanceColor"&&br.instanceColor)ma=br.instanceColor}let ca={};if(ca.attribute=ma,ma&&ma.data)ca.data=ma.data;Dr[Fr]=ca,Tr++}Rt.attributes=Dr,Rt.attributesNum=Tr,Rt.index=Rr}function dr(){let br=Rt.newAttributes;for(let Lr=0,en=br.length;Lr<en;Lr++)br[Lr]=0}function Qn(br){$n(br,0)}function $n(br,Lr){let en=Rt.newAttributes,Rr=Rt.enabledAttributes,Dr=Rt.attributeDivisors;if(en[br]=1,Rr[br]===0)k.enableVertexAttribArray(br),Rr[br]=1;if(Dr[br]!==Lr)k.vertexAttribDivisor(br,Lr),Dr[br]=Lr}function hr(){let br=Rt.newAttributes,Lr=Rt.enabledAttributes;for(let en=0,Rr=Lr.length;en<Rr;en++)if(Lr[en]!==br[en])k.disableVertexAttribArray(en),Lr[en]=0}function _r(br,Lr,en,Rr,Dr,Br,Tr){if(Tr===!0)k.vertexAttribIPointer(br,Lr,en,Dr,Br);else k.vertexAttribPointer(br,Lr,en,Rr,Dr,Br)}function xr(br,Lr,en,Rr){dr();let Dr=Rr.attributes,Br=en.getAttributes(),Tr=Lr.defaultAttributeValues;for(let qr in Br){let Fr=Br[qr];if(Fr.location>=0){let Wr=Dr[qr];if(Wr===void 0){if(qr==="instanceMatrix"&&br.instanceMatrix)Wr=br.instanceMatrix;if(qr==="instanceColor"&&br.instanceColor)Wr=br.instanceColor}if(Wr!==void 0){let ma=Wr.normalized,ca=Wr.itemSize,Gr=Te.get(Wr);if(Gr===void 0)continue;let{buffer:Yr,type:pa,bytesPerElement:Ta}=Gr,va=pa===k.INT||pa===k.UNSIGNED_INT||Wr.gpuType===C;if(Wr.isInterleavedBufferAttribute){let Nr=Wr.data,aa=Nr.isInterleavedBuffer===!0?Nr.stride:Nr.itemSize,na=Wr.offset;if(Nr.isInstancedInterleavedBuffer||Nr.isInstancedBufferAttribute){for(let oa=0;oa<Fr.locationSize;oa++)$n(Fr.location+oa,Nr.meshPerAttribute);if(br.isInstancedMesh!==!0&&Rr._maxInstanceCount===void 0)Rr._maxInstanceCount=Nr.meshPerAttribute*Nr.count}else for(let oa=0;oa<Fr.locationSize;oa++)Qn(Fr.location+oa);k.bindBuffer(k.ARRAY_BUFFER,Yr);for(let oa=0;oa<Fr.locationSize;oa++)_r(Fr.location+oa,ca/Fr.locationSize,pa,ma,aa*Ta,(na+ca/Fr.locationSize*oa)*Ta,va)}else{if(Wr.isInstancedBufferAttribute){for(let Nr=0;Nr<Fr.locationSize;Nr++)$n(Fr.location+Nr,Wr.meshPerAttribute);if(br.isInstancedMesh!==!0&&Rr._maxInstanceCount===void 0)Rr._maxInstanceCount=Wr.meshPerAttribute*Wr.count}else for(let Nr=0;Nr<Fr.locationSize;Nr++)Qn(Fr.location+Nr);k.bindBuffer(k.ARRAY_BUFFER,Yr);for(let Nr=0;Nr<Fr.locationSize;Nr++)_r(Fr.location+Nr,ca/Fr.locationSize,pa,ma,ca*Ta,ca/Fr.locationSize*Nr*Ta,va)}}else if(Tr!==void 0){let ma=Tr[qr];if(ma!==void 0)switch(ma.length){case 2:k.vertexAttrib2fv(Fr.location,ma);break;case 3:k.vertexAttrib3fv(Fr.location,ma);break;case 4:k.vertexAttrib4fv(Fr.location,ma);break;default:k.vertexAttrib1fv(Fr.location,ma)}}}}hr()}function vr(){mr();for(let br in Oe){let Lr=Oe[br];for(let en in Lr){let Rr=Lr[en];for(let Dr in Rr){let Br=Rr[Dr];for(let Tr in Br)sr(Br[Tr].object),delete Br[Tr];delete Rr[Dr]}}delete Oe[br]}}function Sr(br){if(Oe[br.id]===void 0)return;let Lr=Oe[br.id];for(let en in Lr){let Rr=Lr[en];for(let Dr in Rr){let Br=Rr[Dr];for(let Tr in Br)sr(Br[Tr].object),delete Br[Tr];delete Rr[Dr]}}delete Oe[br.id]}function Kn(br){for(let Lr in Oe){let en=Oe[Lr];for(let Rr in en){let Dr=en[Rr];if(Dr[br.id]===void 0)continue;let Br=Dr[br.id];for(let Tr in Br)sr(Br[Tr].object),delete Br[Tr];delete Dr[br.id]}}}function nr(br){for(let Lr in Oe){let en=Oe[Lr],Rr=br.isInstancedMesh===!0?br.id:0,Dr=en[Rr];if(Dr===void 0)continue;for(let Br in Dr){let Tr=Dr[Br];for(let qr in Tr)sr(Tr[qr].object),delete Tr[qr];delete Dr[Br]}if(delete en[Rr],Object.keys(en).length===0)delete Oe[Lr]}}function mr(){if(wr(),It=!0,Rt===We)return;Rt=We,rr(Rt.object)}function wr(){We.geometry=null,We.program=null,We.wireframe=!1}return{setup:Vn,reset:mr,resetDefaultState:wr,dispose:vr,releaseStatesOfGeometry:Sr,releaseStatesOfObject:nr,releaseStatesOfProgram:Kn,initAttributes:dr,enableAttribute:Qn,disableUnusedAttributes:hr}}function ch(k,Te,se){let Oe;function We(fr){Oe=fr}function Rt(fr,rr){k.drawArrays(Oe,fr,rr),se.update(rr,Oe,1)}function It(fr,rr,sr){if(sr===0)return;k.drawArraysInstanced(Oe,fr,rr,sr),se.update(rr,Oe,sr)}function Vn(fr,rr,sr){if(sr===0)return;Te.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Oe,fr,0,rr,0,sr);let ur=0;for(let tr=0;tr<sr;tr++)ur+=rr[tr];se.update(ur,Oe,1)}this.setMode=We,this.render=Rt,this.renderInstances=It,this.renderMultiDraw=Vn}function ph(k,Te,se,Oe){let We;function Rt(){if(We!==void 0)return We;if(Te.has("EXT_texture_filter_anisotropic")===!0){let Kn=Te.get("EXT_texture_filter_anisotropic");We=k.getParameter(Kn.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else We=0;return We}function It(Kn){if(Kn!==E&&Oe.convert(Kn)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Vn(Kn){let nr=Kn===b&&(Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float"));if(Kn!==v&&Kn!==f&&!nr&&Oe.convert(Kn)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function fr(Kn){if(Kn==="highp"){if(k.getShaderPrecisionFormat(k.VERTEX_SHADER,k.HIGH_FLOAT).precision>0&&k.getShaderPrecisionFormat(k.FRAGMENT_SHADER,k.HIGH_FLOAT).precision>0)return"highp";Kn="mediump"}if(Kn==="mediump"){if(k.getShaderPrecisionFormat(k.VERTEX_SHADER,k.MEDIUM_FLOAT).precision>0&&k.getShaderPrecisionFormat(k.FRAGMENT_SHADER,k.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let rr=se.precision!==void 0?se.precision:"highp",sr=fr(rr);if(sr!==rr)s("WebGLRenderer:",rr,"not supported, using",sr,"instead."),rr=sr;let cr=se.reversedDepthBuffer===!0&&Te.has("EXT_clip_control"),ur=se.logarithmicDepthBuffer===!0&&cr===!1;if(se.reversedDepthBuffer===!0&&cr===!1)s("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(se.logarithmicDepthBuffer===!0&&cr===!0)s("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let tr=k.getParameter(k.MAX_TEXTURE_IMAGE_UNITS),er=k.getParameter(k.MAX_VERTEX_TEXTURE_IMAGE_UNITS),dr=k.getParameter(k.MAX_TEXTURE_SIZE),Qn=k.getParameter(k.MAX_CUBE_MAP_TEXTURE_SIZE),$n=k.getParameter(k.MAX_VERTEX_ATTRIBS),hr=k.getParameter(k.MAX_VERTEX_UNIFORM_VECTORS),_r=k.getParameter(k.MAX_VARYING_VECTORS),xr=k.getParameter(k.MAX_FRAGMENT_UNIFORM_VECTORS),vr=k.getParameter(k.MAX_SAMPLES),Sr=k.getParameter(k.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Rt,getMaxPrecision:fr,textureFormatReadable:It,textureTypeReadable:Vn,precision:rr,logarithmicDepthBuffer:ur,reversedDepthBuffer:cr,maxTextures:tr,maxVertexTextures:er,maxTextureSize:dr,maxCubemapSize:Qn,maxAttributes:$n,maxVertexUniforms:hr,maxVaryings:_r,maxFragmentUniforms:xr,maxSamples:vr,samples:Sr}}function mh(k){let Te=this,se=null,Oe=0,We=!1,Rt=!1,It=new O,Vn=new l,fr={value:null,needsUpdate:!1};this.uniform=fr,this.numPlanes=0,this.numIntersection=0,this.init=function(cr,ur){let tr=cr.length!==0||ur||Oe!==0||We;return We=ur,Oe=cr.length,tr},this.beginShadows=function(){Rt=!0,sr(null)},this.endShadows=function(){Rt=!1},this.setGlobalState=function(cr,ur){se=sr(cr,ur,0)},this.setState=function(cr,ur,tr){let{clippingPlanes:er,clipIntersection:dr,clipShadows:Qn}=cr,$n=k.get(cr);if(!We||er===null||er.length===0||Rt&&!Qn)if(Rt)sr(null);else rr();else{let hr=Rt?0:Oe,_r=hr*4,xr=$n.clippingState||null;fr.value=xr,xr=sr(er,ur,_r,tr);for(let vr=0;vr!==_r;++vr)xr[vr]=se[vr];$n.clippingState=xr,this.numIntersection=dr?this.numPlanes:0,this.numPlanes+=hr}};function rr(){if(fr.value!==se)fr.value=se,fr.needsUpdate=Oe>0;Te.numPlanes=Oe,Te.numIntersection=0}function sr(cr,ur,tr,er){let dr=cr!==null?cr.length:0,Qn=null;if(dr!==0){if(Qn=fr.value,er!==!0||Qn===null){let $n=tr+dr*4,hr=ur.matrixWorldInverse;if(Vn.getNormalMatrix(hr),Qn===null||Qn.length<$n)Qn=new Float32Array($n);for(let _r=0,xr=tr;_r!==dr;++_r,xr+=4)It.copy(cr[_r]).applyMatrix4(hr,Vn),It.normal.toArray(Qn,xr),Qn[xr+3]=It.constant}fr.value=Qn,fr.needsUpdate=!0}return Te.numPlanes=dr,Te.numIntersection=0,Qn}}var du=256,hh=3,xh=20,Du=256,Uu=16,gh=3,_h=new e,Sh=new r;class dl{constructor(k){this._renderer=k,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(k,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(k,Te=0,se=0.1,Oe=100,We={}){let{size:Rt=256,position:It=_h}=We,Vn=this._renderer;this._setSize(Rt);let fr=this._allocateTarget(),rr=this._getSourceTarget(!0);if(Te>0)rr.texture.mipmapsAutoUpdate=!1;let{autoClear:sr,autoClearColor:cr,autoClearDepth:ur,autoClearStencil:tr}=Vn,er=k.background;if(Vn.autoClear=!0,Vn.autoClearColor=!0,Vn.autoClearDepth=!0,Vn.autoClearStencil=!0,er===null)k.background=Vn.getClearColor(Sh);let dr=new Ve(se,Oe,rr);if(dr.position.copy(It),dr.update(Vn,k),Vn.autoClear=sr,Vn.autoClearColor=cr,Vn.autoClearDepth=ur,Vn.autoClearStencil=tr,k.background=er,Te>0)rr.texture.mipmapsAutoUpdate=!0,this._blur(fr,Te);return this._applyPMREM(fr),fr}fromEquirectangular(k,Te=null){return this._fromTexture(k,Te)}fromCubemap(k,Te=null){return this._fromTexture(k,Te)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(k,Te){return Te>0?1-Math.sqrt(1-k/Te):0}_setSize(k){this._cubeSize=Math.max(du,Ue(k))}_fromTexture(k,Te){if(k.mapping===Q||k.mapping===Y)this._setSize(k.image.length===0?du:k.image[0].width||k.image[0].image.width);else this._setSize(k.image.width/4);let se=Te||this._allocateTarget();return this._cubeMapGenerator.fromTexture(k,this._getSourceTarget()),this._applyPMREM(se),se}_allocateTarget(){let k=this._cubeSize,Te=ul(k,!1,!1),se=Math.log2(k)-hh;for(let Oe=0;Oe<=se;Oe++)Te.texture.mipmaps.push({width:k>>Oe,height:k>>Oe});return Te.texture.name="PMREM",Te.texture.isPMREMTexture=!0,Te}_getSourceTarget(k=!1){let Te=this._cubeSize,se=this._sourceTarget;if(se===null||se.width!==Te||k&&se.depthBuffer===!1){if(se!==null)se.dispose();this._sourceTarget=ul(Te,!0,k)}return this._sourceTarget}_applyPMREM(k){if(this._ggxMaterial===null)this._ggxMaterial=vh(),this._integrationMaterial=Eh();let Te=this._cubeSize,se=k.texture.mipmaps.length-1,Oe=this._ggxMaterial.uniforms;Oe.envMap.value=this._sourceTarget.texture;let We=this._integrationMaterial.uniforms;We.envMap.value=this._sourceTarget.texture,We.sourceLod.value=Math.log2(Te/Uu);for(let Rt=0;Rt<=se;Rt++){let It=dl.lodToRoughness(Rt,se);if(Rt>se-gh)We.roughness.value=It,this._cubeMapGenerator.render(k,Rt,this._integrationMaterial);else{let Vn=It>0?Math.log2(Te)+0.5*Math.log2(6/(Du*Math.pow(It,4)))+0.5:0;Oe.roughness.value=It,Oe.lodBias.value=Vn,this._cubeMapGenerator.render(k,Rt,this._ggxMaterial)}}}_blur(k,Te){if(this._blurMaterial===null)this._blurMaterial=Mh();let se=this._blurMaterial,Oe=se.uniforms,We=this._sourceTarget;Oe.sigma.value=Math.min(Te,Math.PI)/Math.SQRT2,Oe.envMap.value=We.texture,this._cubeMapGenerator.render(k,0,se),Oe.envMap.value=k.texture,this._cubeMapGenerator.render(We,0,se)}}function vh(){return ji("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function Eh(){return ji("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function Mh(){return ji("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xh}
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
	`)}function Th(k){let Te=new WeakMap,se=new WeakMap,Oe=null;function We(ur,tr=!1){if(ur===null||ur===void 0)return null;if(tr)return It(ur);return Rt(ur)}function Rt(ur){if(ur&&ur.isTexture){let tr=ur.mapping;if(tr===Me||tr===we)if(Te.has(ur)){let er=Te.get(ur).texture;return Vn(er,ur.mapping)}else{let er=ur.image;if(er&&er.height>0){let dr=new cl(er.height);return dr.fromEquirectangularTexture(k,ur),Te.set(ur,dr),ur.addEventListener("dispose",rr),Vn(dr.texture,ur.mapping)}else return null}}return ur}function It(ur){if(ur&&ur.isTexture&&ur.isPMREMTexture!==!0){let tr=ur.mapping,er=tr===Me||tr===we,dr=tr===Q||tr===Y;if(er||dr){let Qn=se.get(ur),$n=Qn!==void 0?Qn.texture.pmremVersion:0;if(ur.isRenderTargetTexture&&ur.pmremVersion!==$n){if(Oe===null)Oe=new dl(k);return Qn=er?Oe.fromEquirectangular(ur,Qn):Oe.fromCubemap(ur,Qn),Qn.texture.pmremVersion=ur.pmremVersion,se.set(ur,Qn),Qn.texture}else if(Qn!==void 0)return Qn.texture;else{let hr=ur.image;if(er&&hr&&hr.height>0||dr&&hr&&fr(hr)){if(Oe===null)Oe=new dl(k);return Qn=er?Oe.fromEquirectangular(ur):Oe.fromCubemap(ur),Qn.texture.pmremVersion=ur.pmremVersion,se.set(ur,Qn),ur.addEventListener("dispose",sr),Qn.texture}else return null}}}return ur}function Vn(ur,tr){if(tr===Me)ur.mapping=Q;else if(tr===we)ur.mapping=Y;return ur}function fr(ur){let tr=0,er=6;for(let dr=0;dr<er;dr++)if(ur[dr]!==void 0)tr++;return tr===er}function rr(ur){let tr=ur.target;tr.removeEventListener("dispose",rr);let er=Te.get(tr);if(er!==void 0)Te.delete(tr),er.dispose()}function sr(ur){let tr=ur.target;tr.removeEventListener("dispose",sr);let er=se.get(tr);if(er!==void 0)se.delete(tr),er.dispose()}function cr(){if(Te=new WeakMap,se=new WeakMap,Oe!==null)Oe.dispose(),Oe=null}return{get:We,dispose:cr}}function bh(k){let Te={};function se(Oe){if(Te[Oe]!==void 0)return Te[Oe];let We=k.getExtension(Oe);return Te[Oe]=We,We}return{has:function(Oe){return se(Oe)!==null},init:function(){se("EXT_color_buffer_float"),se("WEBGL_clip_cull_distance"),se("OES_texture_float_linear"),se("EXT_color_buffer_half_float"),se("WEBGL_multisampled_render_to_texture"),se("WEBGL_render_shared_exponent")},get:function(Oe){let We=se(Oe);if(We===null)h("WebGLRenderer: "+Oe+" extension not supported.");return We}}}function Ah(k,Te,se,Oe){let We={},Rt=new WeakMap,It=new FinalizationRegistry((er)=>delete We[er]);function Vn(er){fr(er.target)}function fr(er){if(er.index!==null)Te.remove(er.index);for(let Qn in er.attributes)Te.remove(er.attributes[Qn]);er.removeEventListener("dispose",Vn),delete We[er.id],It.unregister(er);let dr=Rt.get(er);if(dr)Te.remove(dr),Rt.delete(er);if(Oe.releaseStatesOfGeometry(er),er.isInstancedBufferGeometry===!0)delete er._maxInstanceCount;se.memory.geometries--}function rr(er,dr){if(We[dr.id]!==void 0)return dr;return dr.addEventListener("dispose",Vn),We[dr.id]=new WeakRef(dr),It.register(dr,dr.id,dr),se.memory.geometries++,dr}function sr(er){let dr=er.attributes;for(let Qn in dr)Te.update(dr[Qn],k.ARRAY_BUFFER)}function cr(er){let dr=er.index,Qn=er.attributes.position,$n=0;if(Qn===void 0)return;let hr=dr!==null?dr.count:Qn.count-1,xr=new(Qn.count>=65535?Ft:Dt)(Math.ceil(hr/3)*6,1),vr=xr.array;if(dr!==null){let Kn=dr.array;$n=dr.version;for(let nr=0,mr=0;nr<hr;nr+=3){let wr=Kn[nr+0],br=Kn[nr+1],Lr=Kn[nr+2];vr[mr++]=wr,vr[mr++]=br,vr[mr++]=br,vr[mr++]=Lr,vr[mr++]=Lr,vr[mr++]=wr}}else{$n=Qn.version;for(let Kn=0,nr=0;Kn<hr;Kn+=3){let mr=Kn+0,wr=Kn+1,br=Kn+2;vr[nr++]=mr,vr[nr++]=wr,vr[nr++]=wr,vr[nr++]=br,vr[nr++]=br,vr[nr++]=mr}}xr.version=$n;let Sr=Rt.get(er);if(Sr)Te.remove(Sr);Rt.set(er,xr)}function ur(er){let dr=Rt.get(er);if(dr){let Qn=er.index;if(Qn!==null){if(dr.version<Qn.version)cr(er)}}else cr(er);return Rt.get(er)}function tr(){for(let er in We){let dr=We[er].deref();if(dr!==void 0)fr(dr)}}return{get:rr,update:sr,getWireframeAttribute:ur,dispose:tr}}function Rh(k,Te,se){let Oe;function We(cr){Oe=cr}let Rt,It;function Vn(cr){Rt=cr.type,It=cr.bytesPerElement}function fr(cr,ur){k.drawElements(Oe,ur,Rt,cr*It),se.update(ur,Oe,1)}function rr(cr,ur,tr){if(tr===0)return;k.drawElementsInstanced(Oe,ur,Rt,cr*It,tr),se.update(ur,Oe,tr)}function sr(cr,ur,tr){if(tr===0)return;Te.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Oe,ur,0,Rt,cr,0,tr);let dr=0;for(let Qn=0;Qn<tr;Qn++)dr+=ur[Qn];se.update(dr,Oe,1)}this.setMode=We,this.setIndex=Vn,this.render=fr,this.renderInstances=rr,this.renderMultiDraw=sr}function Ch(k){let Te={geometries:0,textures:0},se={frame:0,calls:0,triangles:0,points:0,lines:0};function Oe(Rt,It,Vn){switch(se.calls++,It){case k.TRIANGLES:se.triangles+=Vn*(Rt/3);break;case k.LINES:se.lines+=Vn*(Rt/2);break;case k.LINE_STRIP:se.lines+=Vn*(Rt-1);break;case k.LINE_LOOP:se.lines+=Vn*Rt;break;case k.POINTS:se.points+=Vn*Rt;break;default:t("WebGLInfo: Unknown draw mode:",It);break}}function We(){se.calls=0,se.triangles=0,se.points=0,se.lines=0}return{memory:Te,render:se,programs:null,autoReset:!0,reset:We,update:Oe}}function wh(k,Te,se){let Oe=new WeakMap,We=new u;function Rt(It,Vn,fr){let rr=It.morphTargetInfluences,sr=Vn.morphAttributes.position||Vn.morphAttributes.normal||Vn.morphAttributes.color,cr=sr!==void 0?sr.length:0,ur=Oe.get(Vn);if(ur===void 0||ur.count!==cr){let mr=function(){Kn.dispose(),Oe.delete(Vn),Vn.removeEventListener("dispose",mr)};if(ur!==void 0)ur.texture.dispose();let tr=Vn.morphAttributes.position!==void 0,er=Vn.morphAttributes.normal!==void 0,dr=Vn.morphAttributes.color!==void 0,Qn=Vn.morphAttributes.position||[],$n=Vn.morphAttributes.normal||[],hr=Vn.morphAttributes.color||[],_r=0;if(tr===!0)_r=1;if(er===!0)_r=2;if(dr===!0)_r=3;let xr=Vn.attributes.position.count*_r,vr=1;if(xr>Te.maxTextureSize)vr=Math.ceil(xr/Te.maxTextureSize),xr=Te.maxTextureSize;let Sr=new Float32Array(xr*vr*4*cr),Kn=new tn(Sr,xr,vr,cr);Kn.type=f,Kn.needsUpdate=!0;let nr=_r*4;for(let wr=0;wr<cr;wr++){let br=Qn[wr],Lr=$n[wr],en=hr[wr],Rr=xr*vr*4*wr;for(let Dr=0;Dr<br.count;Dr++){let Br=Dr*nr;if(tr===!0)We.fromBufferAttribute(br,Dr),Sr[Rr+Br+0]=We.x,Sr[Rr+Br+1]=We.y,Sr[Rr+Br+2]=We.z,Sr[Rr+Br+3]=0;if(er===!0)We.fromBufferAttribute(Lr,Dr),Sr[Rr+Br+4]=We.x,Sr[Rr+Br+5]=We.y,Sr[Rr+Br+6]=We.z,Sr[Rr+Br+7]=0;if(dr===!0)We.fromBufferAttribute(en,Dr),Sr[Rr+Br+8]=We.x,Sr[Rr+Br+9]=We.y,Sr[Rr+Br+10]=We.z,Sr[Rr+Br+11]=en.itemSize===4?We.w:1}}ur={count:cr,texture:Kn,size:new n(xr,vr)},Oe.set(Vn,ur),Vn.addEventListener("dispose",mr)}if(It.isInstancedMesh===!0&&It.morphTexture!==null)fr.getUniforms().setValue(k,"morphTexture",It.morphTexture,se);else{let tr=0;for(let dr=0;dr<rr.length;dr++)tr+=rr[dr];let er=Vn.morphTargetsRelative?1:1-tr;fr.getUniforms().setValue(k,"morphTargetBaseInfluence",er),fr.getUniforms().setValue(k,"morphTargetInfluences",rr)}fr.getUniforms().setValue(k,"morphTargetsTexture",ur.texture,se),fr.getUniforms().setValue(k,"morphTargetsTextureSize",ur.size)}return{update:Rt}}function Ph(k,Te,se,Oe,We){let Rt=new WeakMap;function It(rr){let sr=We.render.frame,cr=rr.geometry,ur=Te.get(rr,cr);if(Rt.get(ur)!==sr)Te.update(ur),Rt.set(ur,sr);if(rr.isInstancedMesh){if(rr.hasEventListener("dispose",fr)===!1)rr.addEventListener("dispose",fr);if(Rt.get(rr)!==sr){if(se.update(rr.instanceMatrix,k.ARRAY_BUFFER),rr.instanceColor!==null)se.update(rr.instanceColor,k.ARRAY_BUFFER);Rt.set(rr,sr)}}if(rr.isSkinnedMesh){let tr=rr.skeleton;if(Rt.get(tr)!==sr)tr.update(),Rt.set(tr,sr)}return ur}function Vn(){Rt=new WeakMap}function fr(rr){let sr=rr.target;if(sr.removeEventListener("dispose",fr),Oe.releaseStatesOfObject(sr),se.remove(sr.instanceMatrix),sr.instanceColor!==null)se.remove(sr.instanceColor)}return{update:It,dispose:Vn}}var Lh={[Dn]:"LINEAR_TONE_MAPPING",[Fn]:"REINHARD_TONE_MAPPING",[In]:"CINEON_TONE_MAPPING",[Bn]:"ACES_FILMIC_TONE_MAPPING",[Un]:"AGX_TONE_MAPPING",[On]:"NEUTRAL_TONE_MAPPING",[ws]:"CUSTOM_TONE_MAPPING"};function yh(k,Te,se,Oe,We,Rt){let It=new ce(Te,se,{type:k,depthBuffer:We,stencilBuffer:Rt,samples:Oe?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Vn=null,fr=null,rr=null,sr=new S;sr.setAttribute("position",new c([-1,3,0,-1,-1,0,3,-1,0],3)),sr.setAttribute("uv",new c([0,2,0,0,2,0],2));let cr=new Ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),ur=new d(sr,cr),tr=new on(-1,1,1,-1,0,1),er=null,dr=null,Qn=!1,$n,hr=null,_r=[],xr=!1,vr=performance.now();this.setSize=function(Sr,Kn){if(It.setSize(Sr,Kn),Vn!==null)Vn.setSize(Sr,Kn);if(fr!==null)fr.setSize(Sr,Kn);for(let nr=0;nr<_r.length;nr++){let mr=_r[nr];if(mr.setSize)mr.setSize(Sr,Kn)}},this.setEffects=function(Sr){_r=Sr,xr=_r.length>0&&_r[0].isRenderPass===!0;let{width:Kn,height:nr}=It;if(_r.length>0&&Vn===null)Vn=new ce(Kn,nr,{type:b,depthBuffer:!1,stencilBuffer:!1}),fr=new ce(Kn,nr,{type:b,depthBuffer:!1,stencilBuffer:!1});let mr=We===!0&&_r.some((wr)=>wr.needsDepthTexture===!0);if(mr!==(It.depthTexture!==null)){if(mr===!0&&rr===null){if(rr=new L(Kn,nr),Rt===!0)rr.format=M,rr.type=F}It.dispose(),It.depthTexture=mr?rr:null,It.resolveDepthBuffer=mr,It.storeMultisampledDepthBuffer=mr}for(let wr=0;wr<_r.length;wr++){let br=_r[wr];if(br.setSize)br.setSize(Kn,nr);if(mr&&br.needsDepthTexture===!0&&br.setDepthTexture)br.setDepthTexture(rr)}},this.begin=function(Sr,Kn){if(Qn)return!1;if(Sr.toneMapping===N&&_r.length===0)return!1;if(hr=Kn,Kn!==null){let{width:nr,height:mr}=Kn;if(It.width!==nr||It.height!==mr)this.setSize(nr,mr)}if(xr===!1)Sr.setRenderTarget(It);return $n=Sr.toneMapping,Sr.toneMapping=N,!0},this.hasRenderPass=function(){return xr},this.end=function(Sr){Sr.toneMapping=$n,Qn=!0;let Kn=performance.now(),nr=(Kn-vr)/1000;vr=Kn;let mr=It,wr=Vn;for(let br=0;br<_r.length;br++){let Lr=_r[br];if(Lr.enabled===!1)continue;if(Lr.render(Sr,wr,mr,nr),Lr.needsSwap!==!1)mr=wr,wr=wr===Vn?fr:Vn}if(er!==Sr.outputColorSpace||dr!==Sr.toneMapping){if(er=Sr.outputColorSpace,dr=Sr.toneMapping,cr.defines={},a.getTransfer(er)===i)cr.defines.SRGB_TRANSFER="";let br=Lh[dr];if(br)cr.defines[br]="";cr.needsUpdate=!0}cr.uniforms.tDiffuse.value=mr.texture,Sr.setRenderTarget(hr),Sr.render(ur,tr),hr=null,Qn=!1},this.isCompositing=function(){return Qn},this.dispose=function(){if(It.dispose(),Vn!==null)Vn.dispose();if(fr!==null)fr.dispose();if(rr!==null)rr.dispose();sr.dispose(),cr.dispose()}}var Nu=new A,Iu=new L(1,1),Ou=new sn(1),Fu=new tn,Bu=new qn,Hu=new ne,cu=[],pu=[],mu=new Float32Array(16),hu=new Float32Array(9),xu=new Float32Array(4);function $i(k,Te,se){let Oe=k[0];if(Oe<=0||Oe>0)return k;let We=Te*se,Rt=cu[We];if(Rt===void 0)Rt=new Float32Array(We),cu[We]=Rt;if(Te!==0){Oe.toArray(Rt,0);for(let It=1,Vn=0;It!==Te;++It)Vn+=se,k[It].toArray(Rt,Vn)}return Rt}function xo(k,Te){if(k.length!==Te.length)return!1;for(let se=0,Oe=k.length;se<Oe;se++)if(k[se]!==Te[se])return!1;return!0}function go(k,Te){for(let se=0,Oe=Te.length;se<Oe;se++)k[se]=Te[se]}function pl(k,Te){let se=pu[Te];if(se===void 0)se=new Int32Array(Te),pu[Te]=se;for(let Oe=0;Oe!==Te;++Oe)se[Oe]=k.allocateTextureUnit();return se}function Dh(k,Te){let se=this.cache;if(se[0]===Te)return;k.uniform1f(this.addr,Te),se[0]=Te}function Uh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2f(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(xo(se,Te))return;k.uniform2fv(this.addr,Te),go(se,Te)}}function Nh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3f(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else if(Te.r!==void 0){if(se[0]!==Te.r||se[1]!==Te.g||se[2]!==Te.b)k.uniform3f(this.addr,Te.r,Te.g,Te.b),se[0]=Te.r,se[1]=Te.g,se[2]=Te.b}else{if(xo(se,Te))return;k.uniform3fv(this.addr,Te),go(se,Te)}}function Ih(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4f(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(xo(se,Te))return;k.uniform4fv(this.addr,Te),go(se,Te)}}function Oh(k,Te){let se=this.cache,Oe=Te.elements;if(Oe===void 0){if(xo(se,Te))return;k.uniformMatrix2fv(this.addr,!1,Te),go(se,Te)}else{if(xo(se,Oe))return;xu.set(Oe),k.uniformMatrix2fv(this.addr,!1,xu),go(se,Oe)}}function Fh(k,Te){let se=this.cache,Oe=Te.elements;if(Oe===void 0){if(xo(se,Te))return;k.uniformMatrix3fv(this.addr,!1,Te),go(se,Te)}else{if(xo(se,Oe))return;hu.set(Oe),k.uniformMatrix3fv(this.addr,!1,hu),go(se,Oe)}}function Bh(k,Te){let se=this.cache,Oe=Te.elements;if(Oe===void 0){if(xo(se,Te))return;k.uniformMatrix4fv(this.addr,!1,Te),go(se,Te)}else{if(xo(se,Oe))return;mu.set(Oe),k.uniformMatrix4fv(this.addr,!1,mu),go(se,Oe)}}function Hh(k,Te){let se=this.cache;if(Te=Number(Te),se[0]===Te)return;k.uniform1i(this.addr,Te),se[0]=Te}function kh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2i(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(xo(se,Te))return;k.uniform2iv(this.addr,Te),go(se,Te)}}function Gh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3i(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else{if(xo(se,Te))return;k.uniform3iv(this.addr,Te),go(se,Te)}}function zh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4i(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(xo(se,Te))return;k.uniform4iv(this.addr,Te),go(se,Te)}}function Vh(k,Te){let se=this.cache;if(se[0]===Te)return;k.uniform1ui(this.addr,Te),se[0]=Te}function Wh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y)k.uniform2ui(this.addr,Te.x,Te.y),se[0]=Te.x,se[1]=Te.y}else{if(xo(se,Te))return;k.uniform2uiv(this.addr,Te),go(se,Te)}}function Xh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z)k.uniform3ui(this.addr,Te.x,Te.y,Te.z),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z}else{if(xo(se,Te))return;k.uniform3uiv(this.addr,Te),go(se,Te)}}function qh(k,Te){let se=this.cache;if(Te.x!==void 0){if(se[0]!==Te.x||se[1]!==Te.y||se[2]!==Te.z||se[3]!==Te.w)k.uniform4ui(this.addr,Te.x,Te.y,Te.z,Te.w),se[0]=Te.x,se[1]=Te.y,se[2]=Te.z,se[3]=Te.w}else{if(xo(se,Te))return;k.uniform4uiv(this.addr,Te),go(se,Te)}}function ml(k){if(k.version===0)k.compareFunction=Qt,k.needsUpdate=!0;return k}function Kh(k,Te,se){let Oe=this.cache,We=se.allocateTextureUnit();if(Oe[0]!==We)k.uniform1i(this.addr,We),Oe[0]=We;let Rt;if(this.type===k.SAMPLER_2D_SHADOW)Rt=ml(Iu);else Rt=Nu;se.setTexture2D(Te||Rt,We)}function Yh(k,Te,se){let Oe=this.cache,We=se.allocateTextureUnit();if(Oe[0]!==We)k.uniform1i(this.addr,We),Oe[0]=We;se.setTexture3D(Te||Bu,We)}function Zh(k,Te,se){let Oe=this.cache,We=se.allocateTextureUnit();if(Oe[0]!==We)k.uniform1i(this.addr,We),Oe[0]=We;let Rt;if(this.type===k.SAMPLER_CUBE_SHADOW)Rt=ml(Ou);else Rt=Hu;se.setTextureCube(Te||Rt,We)}function jh(k,Te,se){let Oe=this.cache,We=se.allocateTextureUnit();if(Oe[0]!==We)k.uniform1i(this.addr,We),Oe[0]=We;se.setTexture2DArray(Te||Fu,We)}function $h(k){switch(k){case 5126:return Dh;case 35664:return Uh;case 35665:return Nh;case 35666:return Ih;case 35674:return Oh;case 35675:return Fh;case 35676:return Bh;case 5124:case 35670:return Hh;case 35667:case 35671:return kh;case 35668:case 35672:return Gh;case 35669:case 35673:return zh;case 5125:return Vh;case 36294:return Wh;case 36295:return Xh;case 36296:return qh;case 35678:case 36198:case 36298:case 36306:case 35682:return Kh;case 35679:case 36299:case 36307:return Yh;case 35680:case 36300:case 36308:case 36293:return Zh;case 36289:case 36303:case 36311:case 36292:return jh}}function Qh(k,Te){k.uniform1fv(this.addr,Te)}function Jh(k,Te){let se=$i(Te,this.size,2);k.uniform2fv(this.addr,se)}function ex(k,Te){let se=$i(Te,this.size,3);k.uniform3fv(this.addr,se)}function tx(k,Te){let se=$i(Te,this.size,4);k.uniform4fv(this.addr,se)}function nx(k,Te){let se=$i(Te,this.size,4);k.uniformMatrix2fv(this.addr,!1,se)}function rx(k,Te){let se=$i(Te,this.size,9);k.uniformMatrix3fv(this.addr,!1,se)}function ax(k,Te){let se=$i(Te,this.size,16);k.uniformMatrix4fv(this.addr,!1,se)}function ox(k,Te){k.uniform1iv(this.addr,Te)}function ix(k,Te){k.uniform2iv(this.addr,Te)}function sx(k,Te){k.uniform3iv(this.addr,Te)}function lx(k,Te){k.uniform4iv(this.addr,Te)}function fx(k,Te){k.uniform1uiv(this.addr,Te)}function ux(k,Te){k.uniform2uiv(this.addr,Te)}function dx(k,Te){k.uniform3uiv(this.addr,Te)}function cx(k,Te){k.uniform4uiv(this.addr,Te)}function px(k,Te,se){let Oe=this.cache,We=Te.length,Rt=pl(se,We);if(!xo(Oe,Rt))k.uniform1iv(this.addr,Rt),go(Oe,Rt);let It;if(this.type===k.SAMPLER_2D_SHADOW)It=ml(Iu);else It=Nu;for(let Vn=0;Vn!==We;++Vn)se.setTexture2D(Te[Vn]||It,Rt[Vn])}function mx(k,Te,se){let Oe=this.cache,We=Te.length,Rt=pl(se,We);if(!xo(Oe,Rt))k.uniform1iv(this.addr,Rt),go(Oe,Rt);for(let It=0;It!==We;++It)se.setTexture3D(Te[It]||Bu,Rt[It])}function hx(k,Te,se){let Oe=this.cache,We=Te.length,Rt=pl(se,We);if(!xo(Oe,Rt))k.uniform1iv(this.addr,Rt),go(Oe,Rt);let It;if(this.type===k.SAMPLER_CUBE_SHADOW)It=ml(Ou);else It=Hu;for(let Vn=0;Vn!==We;++Vn)se.setTextureCube(Te[Vn]||It,Rt[Vn])}function xx(k,Te,se){let Oe=this.cache,We=Te.length,Rt=pl(se,We);if(!xo(Oe,Rt))k.uniform1iv(this.addr,Rt),go(Oe,Rt);for(let It=0;It!==We;++It)se.setTexture2DArray(Te[It]||Fu,Rt[It])}function gx(k){switch(k){case 5126:return Qh;case 35664:return Jh;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return lx;case 5125:return fx;case 36294:return ux;case 36295:return dx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return xx}}class ku{constructor(k,Te,se){this.id=k,this.addr=se,this.cache=[],this.type=Te.type,this.setValue=$h(Te.type)}}class Gu{constructor(k,Te,se){this.id=k,this.addr=se,this.cache=[],this.type=Te.type,this.size=Te.size,this.setValue=gx(Te.type)}}class zu{constructor(k){this.id=k,this.seq=[],this.map={}}setValue(k,Te,se){let Oe=this.seq;for(let We=0,Rt=Oe.length;We!==Rt;++We){let It=Oe[We];It.setValue(k,Te[It.id],se)}}}var kl=/(\w+)(\])?(\[|\.)?/g;function gu(k,Te){k.seq.push(Te),k.map[Te.id]=Te}function _x(k,Te,se){let Oe=k.name,We=Oe.length;kl.lastIndex=0;while(!0){let Rt=kl.exec(Oe),It=kl.lastIndex,Vn=Rt[1],fr=Rt[2]==="]",rr=Rt[3];if(fr)Vn=Vn|0;if(rr===void 0||rr==="["&&It+2===We){gu(se,rr===void 0?new ku(Vn,k,Te):new Gu(Vn,k,Te));break}else{let cr=se.map[Vn];if(cr===void 0)cr=new zu(Vn),gu(se,cr);se=cr}}}class Bs{constructor(k,Te){this.seq=[],this.map={};let se=k.getProgramParameter(Te,k.ACTIVE_UNIFORMS);for(let Rt=0;Rt<se;++Rt){let It=k.getActiveUniform(Te,Rt),Vn=k.getUniformLocation(Te,It.name);_x(It,Vn,this)}let Oe=[],We=[];for(let Rt of this.seq)if(Rt.type===k.SAMPLER_2D_SHADOW||Rt.type===k.SAMPLER_CUBE_SHADOW||Rt.type===k.SAMPLER_2D_ARRAY_SHADOW)Oe.push(Rt);else We.push(Rt);if(Oe.length>0)this.seq=Oe.concat(We)}setValue(k,Te,se,Oe){let We=this.map[Te];if(We!==void 0)We.setValue(k,se,Oe)}setOptional(k,Te,se){let Oe=Te[se];if(Oe!==void 0)this.setValue(k,se,Oe)}static upload(k,Te,se,Oe){for(let We=0,Rt=Te.length;We!==Rt;++We){let It=Te[We],Vn=se[It.id];if(Vn.needsUpdate!==!1)It.setValue(k,Vn.value,Oe)}}static seqWithValue(k,Te){let se=[];for(let Oe=0,We=k.length;Oe!==We;++Oe){let Rt=k[Oe];if(Rt.id in Te)se.push(Rt)}return se}}function _u(k,Te,se){let Oe=k.createShader(Te);return k.shaderSource(Oe,se),k.compileShader(Oe),Oe}var Sx=37297,vx=0;function Ex(k,Te){let se=k.split(`
`),Oe=[],We=Math.max(Te-6,0),Rt=Math.min(Te+6,se.length);for(let It=We;It<Rt;It++){let Vn=It+1;Oe.push(`${Vn===Te?">":" "} ${Vn}: ${se[It]}`)}return Oe.join(`
`)}var Su=new l;function Mx(k){a._getMatrix(Su,a.workingColorSpace,k);let Te=`mat3( ${Su.elements.map((se)=>se.toFixed(4))} )`;switch(a.getTransfer(k)){case Jt:return[Te,"LinearTransferOETF"];case i:return[Te,"sRGBTransferOETF"];default:return s("WebGLProgram: Unsupported color space: ",k),[Te,"LinearTransferOETF"]}}function vu(k,Te,se){let Oe=k.getShaderParameter(Te,k.COMPILE_STATUS),Rt=(k.getShaderInfoLog(Te)||"").trim();if(Oe&&Rt==="")return"";let It=/ERROR: 0:(\d+)/.exec(Rt);if(It){let Vn=parseInt(It[1]);return se.toUpperCase()+`

`+Rt+`

`+Ex(k.getShaderSource(Te),Vn)}else return Rt}function Tx(k,Te){let se=Mx(Te);return[`vec4 ${k}( vec4 value ) {`,`	return ${se[1]}( vec4( ${se[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bx={[Dn]:"Linear",[Fn]:"Reinhard",[In]:"Cineon",[Bn]:"ACESFilmic",[Un]:"AgX",[On]:"Neutral",[ws]:"Custom"};function Ax(k,Te){let se=bx[Te];if(se===void 0)return s("WebGLProgram: Unsupported toneMapping:",Te),"vec3 "+k+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+k+"( vec3 color ) { return "+se+"ToneMapping( color ); }"}var fl=new e;function Rx(){a.getLuminanceCoefficients(fl);let k=fl.x.toFixed(4),Te=fl.y.toFixed(4),se=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${k}, ${Te}, ${se} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Cx(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function wx(k){let Te=[];for(let se in k){let Oe=k[se];if(Oe===!1)continue;Te.push("#define "+se+" "+Oe)}return Te.join(`
`)}function Px(k,Te){let se={},Oe=k.getProgramParameter(Te,k.ACTIVE_ATTRIBUTES);for(let We=0;We<Oe;We++){let Rt=k.getActiveAttrib(Te,We),It=Rt.name,Vn=1;if(Rt.type===k.FLOAT_MAT2)Vn=2;if(Rt.type===k.FLOAT_MAT3)Vn=3;if(Rt.type===k.FLOAT_MAT4)Vn=4;se[It]={type:Rt.type,location:k.getAttribLocation(Te,It),locationSize:Vn}}return se}function Fs(k){return k!==""}function Eu(k,Te){let se=Te.numSpotLightShadows+Te.numSpotLightMaps-Te.numSpotLightShadowsWithMaps;return k.replace(/NUM_SUN_LIGHTS/g,Te.numSunLights).replace(/NUM_DIR_LIGHTS/g,Te.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Te.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Te.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,se).replace(/NUM_RECT_AREA_LIGHTS/g,Te.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Te.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Te.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Te.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Te.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Te.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Te.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Te.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Te.numLightProbeGrids)}function Mu(k,Te){return k.replace(/NUM_CLIPPING_PLANES/g,Te.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Te.numClippingPlanes-Te.numClipIntersection)}var Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(k){return k.replace(Lx,yx)}function yx(k,Te){let se=Pa[Te];if(se===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Te+">");return zl(se)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(k){return k.replace(Dx,Ux)}function Ux(k,Te,se,Oe){let We="";for(let Rt=parseInt(Te);Rt<parseInt(se);Rt++)We+=Oe.replace(/\[\s*i\s*\]/g,"[ "+Rt+" ]").replace(/UNROLLED_LOOP_INDEX/g,Rt);return We}function bu(k){let Te=`precision ${k.precision} float;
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
#define LOW_PRECISION`;return Te}var Nx={[ie]:"SHADOWMAP_TYPE_PCF",[te]:"SHADOWMAP_TYPE_VSM"};function Ix(k){return Nx[k.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[Y]:"ENVMAP_MODE_REFRACTION"};function Fx(k){if(k.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Ox[k.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[es]:"ENVMAP_BLENDING_MULTIPLY",[ts]:"ENVMAP_BLENDING_MIX",[ns]:"ENVMAP_BLENDING_ADD"};function Hx(k){if(k.envMap===!1)return"ENVMAP_BLENDING_NONE";return Bx[k.combine]||"ENVMAP_BLENDING_NONE"}function kx(k,Te,se,Oe){let We=k.getContext(),{defines:Rt,vertexShader:It,fragmentShader:Vn}=se,fr=Ix(se),rr=se.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",sr=Fx(se),cr=Hx(se),ur=Cx(se),tr=wx(Rt),er=We.createProgram(),dr,Qn,$n=se.glslVersion?"#version "+se.glslVersion+`
`:"";if(se.isRawShaderMaterial){if(dr=["#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,tr].filter(Fs).join(`
`),dr.length>0)dr+=`
`;if(Qn=["#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,tr].filter(Fs).join(`
`),Qn.length>0)Qn+=`
`}else dr=[bu(se),"#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,tr,se.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",se.batching?"#define USE_BATCHING":"",se.batchingColor?"#define USE_BATCHING_COLOR":"",se.instancing?"#define USE_INSTANCING":"",se.instancingColor?"#define USE_INSTANCING_COLOR":"",se.instancingMorph?"#define USE_INSTANCING_MORPH":"",se.useFog&&se.fog?"#define USE_FOG":"",se.useFog&&se.fogExp2?"#define FOG_EXP2":"",se.map?"#define USE_MAP":"",se.envMap?"#define USE_ENVMAP":"",se.envMap?"#define "+sr:"",se.lightMap?"#define USE_LIGHTMAP":"",se.aoMap?"#define USE_AOMAP":"",se.bumpMap?"#define USE_BUMPMAP":"",se.normalMap?"#define USE_NORMALMAP":"",se.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",se.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",se.displacementMap?"#define USE_DISPLACEMENTMAP":"",se.emissiveMap?"#define USE_EMISSIVEMAP":"",se.anisotropy?"#define USE_ANISOTROPY":"",se.anisotropyMap?"#define USE_ANISOTROPYMAP":"",se.clearcoatMap?"#define USE_CLEARCOATMAP":"",se.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",se.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",se.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",se.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",se.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",se.specularMap?"#define USE_SPECULARMAP":"",se.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",se.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",se.roughnessMap?"#define USE_ROUGHNESSMAP":"",se.metalnessMap?"#define USE_METALNESSMAP":"",se.alphaMap?"#define USE_ALPHAMAP":"",se.alphaHash?"#define USE_ALPHAHASH":"",se.transmission?"#define USE_TRANSMISSION":"",se.transmissionMap?"#define USE_TRANSMISSIONMAP":"",se.thicknessMap?"#define USE_THICKNESSMAP":"",se.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",se.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",se.mapUv?"#define MAP_UV "+se.mapUv:"",se.alphaMapUv?"#define ALPHAMAP_UV "+se.alphaMapUv:"",se.lightMapUv?"#define LIGHTMAP_UV "+se.lightMapUv:"",se.aoMapUv?"#define AOMAP_UV "+se.aoMapUv:"",se.emissiveMapUv?"#define EMISSIVEMAP_UV "+se.emissiveMapUv:"",se.bumpMapUv?"#define BUMPMAP_UV "+se.bumpMapUv:"",se.normalMapUv?"#define NORMALMAP_UV "+se.normalMapUv:"",se.displacementMapUv?"#define DISPLACEMENTMAP_UV "+se.displacementMapUv:"",se.metalnessMapUv?"#define METALNESSMAP_UV "+se.metalnessMapUv:"",se.roughnessMapUv?"#define ROUGHNESSMAP_UV "+se.roughnessMapUv:"",se.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+se.anisotropyMapUv:"",se.clearcoatMapUv?"#define CLEARCOATMAP_UV "+se.clearcoatMapUv:"",se.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+se.clearcoatNormalMapUv:"",se.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+se.clearcoatRoughnessMapUv:"",se.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+se.diffuseRoughnessMapUv:"",se.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+se.iridescenceMapUv:"",se.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+se.iridescenceThicknessMapUv:"",se.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+se.sheenColorMapUv:"",se.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+se.sheenRoughnessMapUv:"",se.specularMapUv?"#define SPECULARMAP_UV "+se.specularMapUv:"",se.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+se.specularColorMapUv:"",se.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+se.specularIntensityMapUv:"",se.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+se.transmissionMapUv:"",se.thicknessMapUv?"#define THICKNESSMAP_UV "+se.thicknessMapUv:"",se.vertexTangents&&se.flatShading===!1?"#define USE_TANGENT":"",se.vertexNormals?"#define HAS_NORMAL":"",se.vertexColors?"#define USE_COLOR":"",se.vertexAlphas?"#define USE_COLOR_ALPHA":"",se.vertexUv1s?"#define USE_UV1":"",se.vertexUv2s?"#define USE_UV2":"",se.vertexUv3s?"#define USE_UV3":"",se.pointsUvs?"#define USE_POINTS_UV":"",se.flatShading?"#define FLAT_SHADED":"",se.skinning?"#define USE_SKINNING":"",se.morphTargets?"#define USE_MORPHTARGETS":"",se.morphNormals&&se.flatShading===!1?"#define USE_MORPHNORMALS":"",se.morphColors?"#define USE_MORPHCOLORS":"",se.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+se.morphTextureStride:"",se.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+se.morphTargetsCount:"",se.doubleSided?"#define DOUBLE_SIDED":"",se.flipSided?"#define FLIP_SIDED":"",se.shadowMapEnabled?"#define USE_SHADOWMAP":"",se.shadowMapEnabled?"#define "+fr:"",se.sizeAttenuation?"#define USE_SIZEATTENUATION":"",se.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",se.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),Qn=[bu(se),"#define SHADER_TYPE "+se.shaderType,"#define SHADER_NAME "+se.shaderName,tr,se.useFog&&se.fog?"#define USE_FOG":"",se.useFog&&se.fogExp2?"#define FOG_EXP2":"",se.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",se.map?"#define USE_MAP":"",se.matcap?"#define USE_MATCAP":"",se.envMap?"#define USE_ENVMAP":"",se.envMap?"#define "+rr:"",se.envMap?"#define "+sr:"",se.envMap?"#define "+cr:"",se.envMapPMREM?"#define ENVMAP_MAX_LOD "+se.envMapMaxLod+".0":"",se.envMapPMREM?"#define ENVMAP_SIZE "+se.envMapSize+".0":"",se.lightMap?"#define USE_LIGHTMAP":"",se.aoMap?"#define USE_AOMAP":"",se.bumpMap?"#define USE_BUMPMAP":"",se.normalMap?"#define USE_NORMALMAP":"",se.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",se.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",se.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",se.emissiveMap?"#define USE_EMISSIVEMAP":"",se.anisotropy?"#define USE_ANISOTROPY":"",se.anisotropyMap?"#define USE_ANISOTROPYMAP":"",se.clearcoat?"#define USE_CLEARCOAT":"",se.clearcoatMap?"#define USE_CLEARCOATMAP":"",se.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",se.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",se.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",se.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",se.dispersion?"#define USE_DISPERSION":"",se.retroreflection?"#define USE_RETROREFLECTION":"",se.iridescence?"#define USE_IRIDESCENCE":"",se.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",se.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",se.specularMap?"#define USE_SPECULARMAP":"",se.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",se.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",se.roughnessMap?"#define USE_ROUGHNESSMAP":"",se.metalnessMap?"#define USE_METALNESSMAP":"",se.alphaMap?"#define USE_ALPHAMAP":"",se.alphaTest?"#define USE_ALPHATEST":"",se.alphaHash?"#define USE_ALPHAHASH":"",se.sheen?"#define USE_SHEEN":"",se.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",se.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",se.transmission?"#define USE_TRANSMISSION":"",se.transmissionMap?"#define USE_TRANSMISSIONMAP":"",se.thicknessMap?"#define USE_THICKNESSMAP":"",se.vertexTangents&&se.flatShading===!1?"#define USE_TANGENT":"",se.vertexColors||se.instancingColor?"#define USE_COLOR":"",se.vertexAlphas||se.batchingColor?"#define USE_COLOR_ALPHA":"",se.vertexUv1s?"#define USE_UV1":"",se.vertexUv2s?"#define USE_UV2":"",se.vertexUv3s?"#define USE_UV3":"",se.pointsUvs?"#define USE_POINTS_UV":"",se.gradientMap?"#define USE_GRADIENTMAP":"",se.flatShading?"#define FLAT_SHADED":"",se.doubleSided?"#define DOUBLE_SIDED":"",se.flipSided?"#define FLIP_SIDED":"",se.shadowMapEnabled?"#define USE_SHADOWMAP":"",se.shadowMapEnabled?"#define "+fr:"",se.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",se.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",se.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",se.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",se.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",se.toneMapping!==N?"#define TONE_MAPPING":"",se.toneMapping!==N?Pa.tonemapping_pars_fragment:"",se.toneMapping!==N?Ax("toneMapping",se.toneMapping):"",se.dithering?"#define DITHERING":"",se.opaque?"#define OPAQUE":"",Pa.colorspace_pars_fragment,Tx("linearToOutputTexel",se.outputColorSpace),Rx(),se.useDepthPacking?"#define DEPTH_PACKING "+se.depthPacking:"",`
`].filter(Fs).join(`
`);if(It=zl(It),It=Eu(It,se),It=Mu(It,se),Vn=zl(Vn),Vn=Eu(Vn,se),Vn=Mu(Vn,se),It=Tu(It),Vn=Tu(Vn),se.isRawShaderMaterial!==!0)$n=`#version 300 es
`,dr=[ur,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+dr,Qn=["#define varying in",se.glslVersion===Es?"":"layout(location = 0) out highp vec4 pc_fragColor;",se.glslVersion===Es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Qn;let hr=$n+dr+It,_r=$n+Qn+Vn,xr=_u(We,We.VERTEX_SHADER,hr),vr=_u(We,We.FRAGMENT_SHADER,_r);if(We.attachShader(er,xr),We.attachShader(er,vr),se.index0AttributeName!==void 0)We.bindAttribLocation(er,0,se.index0AttributeName);else if(se.hasPositionAttribute===!0)We.bindAttribLocation(er,0,"position");We.linkProgram(er);function Sr(wr){if(k.debug.checkShaderErrors){let br=We.getProgramInfoLog(er)||"",Lr=We.getShaderInfoLog(xr)||"",en=We.getShaderInfoLog(vr)||"",Rr=br.trim(),Dr=Lr.trim(),Br=en.trim(),Tr=!0,qr=!0;if(We.getProgramParameter(er,We.LINK_STATUS)===!1)if(Tr=!1,typeof k.debug.onShaderError==="function")k.debug.onShaderError(We,er,xr,vr);else{let Fr=vu(We,xr,"vertex"),Wr=vu(We,vr,"fragment");t("WebGLProgram: Shader Error "+We.getError()+" - VALIDATE_STATUS "+We.getProgramParameter(er,We.VALIDATE_STATUS)+`

Material Name: `+wr.name+`
Material Type: `+wr.type+`

Program Info Log: `+Rr+`
`+Fr+`
`+Wr)}else if(Rr!=="")s("WebGLProgram: Program Info Log:",Rr);else if(Dr===""||Br==="")qr=!1;if(qr)wr.diagnostics={runnable:Tr,programLog:Rr,vertexShader:{log:Dr,prefix:dr},fragmentShader:{log:Br,prefix:Qn}}}We.deleteShader(xr),We.deleteShader(vr),Kn=new Bs(We,er),nr=Px(We,er)}let Kn;this.getUniforms=function(){if(Kn===void 0)Sr(this);return Kn};let nr;this.getAttributes=function(){if(nr===void 0)Sr(this);return nr};let mr=se.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(mr===!1)mr=We.getProgramParameter(er,Sx);return mr},this.destroy=function(){Oe.releaseStatesOfProgram(this),We.deleteProgram(er),this.program=void 0},this.type=se.shaderType,this.name=se.shaderName,this.id=vx++,this.cacheKey=Te,this.usedTimes=1,this.program=er,this.vertexShader=xr,this.fragmentShader=vr,this}var Gx=0;class Vu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(k,Te,se){let Oe=this._getShaderCacheForMaterial(k);if(Oe.has(Te)===!1)Oe.add(Te),Te.usedTimes++;if(Oe.has(se)===!1)Oe.add(se),se.usedTimes++;return this}remove(k){let Te=this.materialCache.get(k);for(let se of Te)if(se.usedTimes--,se.usedTimes===0)this.shaderCache.delete(se.code);return this.materialCache.delete(k),this}getVertexShaderStage(k){return this._getShaderStage(k.vertexShader)}getFragmentShaderStage(k){return this._getShaderStage(k.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(k){let Te=this.materialCache,se=Te.get(k);if(se===void 0)se=new Set,Te.set(k,se);return se}_getShaderStage(k){let Te=this.shaderCache,se=Te.get(k);if(se===void 0)se=new Wu(k),Te.set(k,se);return se}}class Wu{constructor(k){this.id=Gx++,this.code=k,this.usedTimes=0}}function zx(k){return k===P||k===be||k===ve}function Vx(k,Te,se,Oe,We,Rt){let It=new os,Vn=new Vu,fr=new Set,rr=[],sr=new Map,cr=Oe.logarithmicDepthBuffer,ur={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function tr(Kn){if(fr.add(Kn),Kn===0)return"uv";return`uv${Kn}`}function er(Kn,nr,mr,wr,br,Lr){let en=wr.fog,Rr=br.geometry,Dr=Kn.isMeshStandardMaterial||Kn.isMeshLambertMaterial||Kn.isMeshPhongMaterial?wr.environment:null,Br=Kn.isMeshStandardMaterial||Kn.isMeshLambertMaterial&&!Kn.envMap||Kn.isMeshPhongMaterial&&!Kn.envMap,Tr=Te.get(Kn.envMap||Dr,Br),qr=ur[Kn.type],Fr=Oe.precision;if(Kn.precision!==null){if(Fr=Oe.getMaxPrecision(Kn.precision),Fr!==Kn.precision)s("WebGLProgram.getParameters:",Kn.precision,"not supported, using",Fr,"instead.")}let Wr=Rr.morphAttributes.position||Rr.morphAttributes.normal||Rr.morphAttributes.color,ma=Wr!==void 0?Wr.length:0,ca=0;if(Rr.morphAttributes.position!==void 0)ca=1;if(Rr.morphAttributes.normal!==void 0)ca=2;if(Rr.morphAttributes.color!==void 0)ca=3;let Gr,Yr,pa,Ta;if(qr){let sa=ri[qr];Gr=sa.vertexShader,Yr=sa.fragmentShader}else{Gr=Kn.vertexShader,Yr=Kn.fragmentShader;let sa=Vn.getVertexShaderStage(Kn),ya=Vn.getFragmentShaderStage(Kn);Vn.update(Kn,sa,ya),pa=sa.id,Ta=ya.id}let va=k.getRenderTarget(),Nr=k.state.buffers.depth.getReversed(),aa=br.isInstancedMesh===!0,na=br.isBatchedMesh===!0,oa=!!Kn.map,Fa=!!Kn.matcap,Ba=!!Tr,no=Ba&&Tr.isPMREMTexture===!0,$a=!!Kn.aoMap,fo=!!Kn.lightMap,bo=!!Kn.bumpMap&&Kn.wireframe===!1,eo=!!Kn.normalMap,uo=!!Kn.displacementMap,Ao=!!Kn.emissiveMap,mo=!!Kn.metalnessMap,yo=!!Kn.roughnessMap,Mr=Kn.anisotropy>0,Ko=Kn.clearcoat>0,Xa=Kn.diffuseRoughness>0,vo=Kn.dispersion>0,ta=Kn.retroreflectivity>0,Ka=Kn.iridescence>0,ba=Kn.sheen>0,Ra=Kn.transmission>0,Ro=Mr&&!!Kn.anisotropyMap,pr=Ko&&!!Kn.clearcoatMap,ar=Ko&&!!Kn.clearcoatNormalMap,Cr=Ko&&!!Kn.clearcoatRoughnessMap,Xr=Xa&&!!Kn.diffuseRoughnessMap,zr=Ka&&!!Kn.iridescenceMap,Zr=Ka&&!!Kn.iridescenceThicknessMap,Qr=ba&&!!Kn.sheenColorMap,Ir=ba&&!!Kn.sheenRoughnessMap,Hr=!!Kn.specularMap,$r=!!Kn.specularColorMap,Ea=!!Kn.specularIntensityMap,gr=Ra&&!!Kn.transmissionMap,Or=Ra&&!!Kn.thicknessMap,Vr=!!Kn.gradientMap,Kr=!!Kn.alphaMap,ia=Kn.alphaTest>0,fa=!!Kn.alphaHash,da=!!Kn.extensions,jr=N;if(Kn.toneMapped){if(va===null||va.isXRRenderTarget===!0)jr=k.toneMapping}let wa=no?Tr.isCompressedCubeTexture?Tr.image[0].mipmaps:Tr.mipmaps:null,_a={shaderID:qr,shaderType:Kn.type,shaderName:Kn.name,vertexShader:Gr,fragmentShader:Yr,defines:Kn.defines,customVertexShaderID:pa,customFragmentShaderID:Ta,isRawShaderMaterial:Kn.isRawShaderMaterial===!0,glslVersion:Kn.glslVersion,precision:Fr,batching:na,batchingColor:na&&br._colorsTexture!==null,instancing:aa,instancingColor:aa&&br.instanceColor!==null,instancingMorph:aa&&br.morphTexture!==null,outputColorSpace:va===null?k.outputColorSpace:va.isXRRenderTarget===!0?va.texture.colorSpace:a.workingColorSpace,alphaToCoverage:!!Kn.alphaToCoverage,map:oa,matcap:Fa,envMap:Ba,envMapMode:Ba&&Tr.mapping,envMapPMREM:no,envMapMaxLod:no?wa.length-1:null,envMapSize:no?wa[0].width:null,aoMap:$a,lightMap:fo,bumpMap:bo,normalMap:eo,displacementMap:uo,emissiveMap:Ao,normalMapObjectSpace:eo&&Kn.normalMapType===rs,normalMapTangentSpace:eo&&Kn.normalMapType===At,packedNormalMap:eo&&Kn.normalMapType===At&&zx(Kn.normalMap.format),metalnessMap:mo,roughnessMap:yo,anisotropy:Mr,anisotropyMap:Ro,clearcoat:Ko,clearcoatMap:pr,clearcoatNormalMap:ar,clearcoatRoughnessMap:Cr,diffuseRoughness:Xa,diffuseRoughnessMap:Xr,dispersion:vo,retroreflection:ta,iridescence:Ka,iridescenceMap:zr,iridescenceThicknessMap:Zr,sheen:ba,sheenColorMap:Qr,sheenRoughnessMap:Ir,specularMap:Hr,specularColorMap:$r,specularIntensityMap:Ea,transmission:Ra,transmissionMap:gr,thicknessMap:Or,gradientMap:Vr,opaque:Kn.transparent===!1&&Kn.blending===G&&Kn.alphaToCoverage===!1,alphaMap:Kr,alphaTest:ia,alphaHash:fa,combine:Kn.combine,mapUv:oa&&tr(Kn.map.channel),aoMapUv:$a&&tr(Kn.aoMap.channel),lightMapUv:fo&&tr(Kn.lightMap.channel),bumpMapUv:bo&&tr(Kn.bumpMap.channel),normalMapUv:eo&&tr(Kn.normalMap.channel),displacementMapUv:uo&&tr(Kn.displacementMap.channel),emissiveMapUv:Ao&&tr(Kn.emissiveMap.channel),metalnessMapUv:mo&&tr(Kn.metalnessMap.channel),roughnessMapUv:yo&&tr(Kn.roughnessMap.channel),anisotropyMapUv:Ro&&tr(Kn.anisotropyMap.channel),clearcoatMapUv:pr&&tr(Kn.clearcoatMap.channel),clearcoatNormalMapUv:ar&&tr(Kn.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Cr&&tr(Kn.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Xr&&tr(Kn.diffuseRoughnessMap.channel),iridescenceMapUv:zr&&tr(Kn.iridescenceMap.channel),iridescenceThicknessMapUv:Zr&&tr(Kn.iridescenceThicknessMap.channel),sheenColorMapUv:Qr&&tr(Kn.sheenColorMap.channel),sheenRoughnessMapUv:Ir&&tr(Kn.sheenRoughnessMap.channel),specularMapUv:Hr&&tr(Kn.specularMap.channel),specularColorMapUv:$r&&tr(Kn.specularColorMap.channel),specularIntensityMapUv:Ea&&tr(Kn.specularIntensityMap.channel),transmissionMapUv:gr&&tr(Kn.transmissionMap.channel),thicknessMapUv:Or&&tr(Kn.thicknessMap.channel),alphaMapUv:Kr&&tr(Kn.alphaMap.channel),vertexTangents:!!Rr.attributes.tangent&&(eo||Mr),vertexNormals:!!Rr.attributes.normal,vertexColors:Kn.vertexColors,vertexAlphas:Kn.vertexColors===!0&&!!Rr.attributes.color&&Rr.attributes.color.itemSize===4,pointsUvs:br.isPoints===!0&&!!Rr.attributes.uv&&(oa||Kr),fog:!!en,useFog:Kn.fog===!0,fogExp2:!!en&&en.isFogExp2,flatShading:Kn.wireframe===!1&&(Kn.flatShading===!0||Rr.attributes.normal===void 0&&eo===!1&&(Kn.isMeshLambertMaterial||Kn.isMeshPhongMaterial||Kn.isMeshStandardMaterial||Kn.isMeshPhysicalMaterial)),sizeAttenuation:Kn.sizeAttenuation===!0,logarithmicDepthBuffer:cr,reversedDepthBuffer:Nr,skinning:br.isSkinnedMesh===!0,hasPositionAttribute:Rr.attributes.position!==void 0,morphTargets:Rr.morphAttributes.position!==void 0,morphNormals:Rr.morphAttributes.normal!==void 0,morphColors:Rr.morphAttributes.color!==void 0,morphTargetsCount:ma,morphTextureStride:ca,numSunLights:nr.sun.length,numDirLights:nr.directional.length,numPointLights:nr.point.length,numSpotLights:nr.spot.length,numSpotLightMaps:nr.spotLightMap.length,numRectAreaLights:nr.rectArea.length,numHemiLights:nr.hemi.length,numSunLightShadows:nr.sunShadowMap.length,numDirLightShadows:nr.directionalShadowMap.length,numPointLightShadows:nr.pointShadowMap.length,numSpotLightShadows:nr.spotShadowMap.length,numSpotLightShadowsWithMaps:nr.numSpotLightShadowsWithMaps,numLightProbeGrids:Lr.filter((sa)=>sa.texture!==null).length,numClippingPlanes:Rt.numPlanes,numClipIntersection:Rt.numIntersection,dithering:Kn.dithering,shadowMapEnabled:k.shadowMap.enabled&&mr.length>0,shadowMapType:k.shadowMap.type,toneMapping:jr,decodeVideoTexture:oa&&Kn.map.isVideoTexture===!0&&a.getTransfer(Kn.map.colorSpace)===i,decodeVideoTextureEmissive:Ao&&Kn.emissiveMap.isVideoTexture===!0&&a.getTransfer(Kn.emissiveMap.colorSpace)===i,premultipliedAlpha:Kn.premultipliedAlpha,doubleSided:Kn.side===p,flipSided:Kn.side===m,useDepthPacking:Kn.depthPacking>=0,depthPacking:Kn.depthPacking||0,index0AttributeName:Kn.index0AttributeName,extensionClipCullDistance:da&&Kn.extensions.clipCullDistance===!0&&se.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(da&&Kn.extensions.multiDraw===!0||na)&&se.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:se.has("KHR_parallel_shader_compile"),customProgramCacheKey:Kn.customProgramCacheKey()};return _a.vertexUv1s=fr.has(1),_a.vertexUv2s=fr.has(2),_a.vertexUv3s=fr.has(3),fr.clear(),_a}function dr(Kn){let nr=[];if(Kn.shaderID)nr.push(Kn.shaderID);else nr.push(Kn.customVertexShaderID),nr.push(Kn.customFragmentShaderID);if(Kn.defines!==void 0)for(let mr in Kn.defines)nr.push(mr),nr.push(Kn.defines[mr]);if(Kn.isRawShaderMaterial===!1)Qn(nr,Kn),$n(nr,Kn);return nr.push(Kn.customProgramCacheKey),nr.join()}function Qn(Kn,nr){Kn.push(nr.precision),Kn.push(nr.outputColorSpace),Kn.push(nr.envMapMode),Kn.push(nr.envMapPMREM),Kn.push(nr.envMapMaxLod),Kn.push(nr.envMapSize),Kn.push(nr.mapUv),Kn.push(nr.alphaMapUv),Kn.push(nr.lightMapUv),Kn.push(nr.aoMapUv),Kn.push(nr.bumpMapUv),Kn.push(nr.normalMapUv),Kn.push(nr.displacementMapUv),Kn.push(nr.emissiveMapUv),Kn.push(nr.metalnessMapUv),Kn.push(nr.roughnessMapUv),Kn.push(nr.anisotropyMapUv),Kn.push(nr.clearcoatMapUv),Kn.push(nr.clearcoatNormalMapUv),Kn.push(nr.clearcoatRoughnessMapUv),Kn.push(nr.diffuseRoughnessMapUv),Kn.push(nr.iridescenceMapUv),Kn.push(nr.iridescenceThicknessMapUv),Kn.push(nr.sheenColorMapUv),Kn.push(nr.sheenRoughnessMapUv),Kn.push(nr.specularMapUv),Kn.push(nr.specularColorMapUv),Kn.push(nr.specularIntensityMapUv),Kn.push(nr.transmissionMapUv),Kn.push(nr.thicknessMapUv),Kn.push(nr.combine),Kn.push(nr.fogExp2),Kn.push(nr.sizeAttenuation),Kn.push(nr.morphTargetsCount),Kn.push(nr.numSunLights),Kn.push(nr.numDirLights),Kn.push(nr.numPointLights),Kn.push(nr.numSpotLights),Kn.push(nr.numSpotLightMaps),Kn.push(nr.numHemiLights),Kn.push(nr.numRectAreaLights),Kn.push(nr.numSunLightShadows),Kn.push(nr.numDirLightShadows),Kn.push(nr.numPointLightShadows),Kn.push(nr.numSpotLightShadows),Kn.push(nr.numSpotLightShadowsWithMaps),Kn.push(nr.numLightProbeGrids),Kn.push(nr.shadowMapType),Kn.push(nr.toneMapping),Kn.push(nr.numClippingPlanes),Kn.push(nr.numClipIntersection),Kn.push(nr.depthPacking)}function $n(Kn,nr){if(It.disableAll(),nr.instancing)It.enable(0);if(nr.instancingColor)It.enable(1);if(nr.instancingMorph)It.enable(2);if(nr.matcap)It.enable(3);if(nr.envMap)It.enable(4);if(nr.normalMapObjectSpace)It.enable(5);if(nr.normalMapTangentSpace)It.enable(6);if(nr.clearcoat)It.enable(7);if(nr.iridescence)It.enable(8);if(nr.alphaTest)It.enable(9);if(nr.vertexColors)It.enable(10);if(nr.vertexAlphas)It.enable(11);if(nr.vertexUv1s)It.enable(12);if(nr.vertexUv2s)It.enable(13);if(nr.vertexUv3s)It.enable(14);if(nr.vertexTangents)It.enable(15);if(nr.anisotropy)It.enable(16);if(nr.alphaHash)It.enable(17);if(nr.batching)It.enable(18);if(nr.dispersion)It.enable(19);if(nr.retroreflection)It.enable(24);if(nr.diffuseRoughness)It.enable(25);if(nr.batchingColor)It.enable(20);if(nr.gradientMap)It.enable(21);if(nr.packedNormalMap)It.enable(22);if(nr.vertexNormals)It.enable(23);if(Kn.push(It.mask),It.disableAll(),nr.fog)It.enable(0);if(nr.useFog)It.enable(1);if(nr.flatShading)It.enable(2);if(nr.logarithmicDepthBuffer)It.enable(3);if(nr.reversedDepthBuffer)It.enable(4);if(nr.skinning)It.enable(5);if(nr.morphTargets)It.enable(6);if(nr.morphNormals)It.enable(7);if(nr.morphColors)It.enable(8);if(nr.premultipliedAlpha)It.enable(9);if(nr.shadowMapEnabled)It.enable(10);if(nr.doubleSided)It.enable(11);if(nr.flipSided)It.enable(12);if(nr.useDepthPacking)It.enable(13);if(nr.dithering)It.enable(14);if(nr.transmission)It.enable(15);if(nr.sheen)It.enable(16);if(nr.opaque)It.enable(17);if(nr.pointsUvs)It.enable(18);if(nr.decodeVideoTexture)It.enable(19);if(nr.decodeVideoTextureEmissive)It.enable(20);if(nr.alphaToCoverage)It.enable(21);if(nr.numLightProbeGrids>0)It.enable(22);if(nr.hasPositionAttribute)It.enable(23);Kn.push(It.mask)}function hr(Kn){let nr=ur[Kn.type],mr;if(nr){let wr=ri[nr];mr=lr.clone(wr.uniforms)}else mr=Kn.uniforms;return mr}function _r(Kn,nr){let mr=sr.get(nr);if(mr!==void 0)++mr.usedTimes;else mr=new kx(k,nr,Kn,We),rr.push(mr),sr.set(nr,mr);return mr}function xr(Kn){if(--Kn.usedTimes===0){let nr=rr.indexOf(Kn);rr[nr]=rr[rr.length-1],rr.pop(),sr.delete(Kn.cacheKey),Kn.destroy()}}function vr(Kn){Vn.remove(Kn)}function Sr(){Vn.dispose()}return{getParameters:er,getProgramCacheKey:dr,getUniforms:hr,acquireProgram:_r,releaseProgram:xr,releaseShaderCache:vr,programs:rr,dispose:Sr}}function Wx(){let k=new WeakMap;function Te(It){return k.has(It)}function se(It){let Vn=k.get(It);if(Vn===void 0)Vn={},k.set(It,Vn);return Vn}function Oe(It){k.delete(It)}function We(It,Vn,fr){k.get(It)[Vn]=fr}function Rt(){k=new WeakMap}return{has:Te,get:se,remove:Oe,update:We,dispose:Rt}}function Xx(k,Te){if(k.groupOrder!==Te.groupOrder)return k.groupOrder-Te.groupOrder;else if(k.renderOrder!==Te.renderOrder)return k.renderOrder-Te.renderOrder;else if(k.material.id!==Te.material.id)return k.material.id-Te.material.id;else if(k.materialVariant!==Te.materialVariant)return k.materialVariant-Te.materialVariant;else if(k.z!==Te.z)return k.z-Te.z;else return k.id-Te.id}function Au(k,Te){if(k.groupOrder!==Te.groupOrder)return k.groupOrder-Te.groupOrder;else if(k.renderOrder!==Te.renderOrder)return k.renderOrder-Te.renderOrder;else if(k.z!==Te.z)return Te.z-k.z;else return k.id-Te.id}function Ru(){let k=[],Te=0,se=[],Oe=[],We=[];function Rt(){Te=0,se.length=0,Oe.length=0,We.length=0}function It(ur){let tr=0;if(ur.isInstancedMesh)tr+=2;if(ur.isSkinnedMesh)tr+=1;return tr}function Vn(ur,tr,er,dr,Qn,$n){let hr=k[Te];if(hr===void 0)hr={id:ur.id,object:ur,geometry:tr,material:er,materialVariant:It(ur),groupOrder:dr,renderOrder:ur.renderOrder,z:Qn,group:$n},k[Te]=hr;else hr.id=ur.id,hr.object=ur,hr.geometry=tr,hr.material=er,hr.materialVariant=It(ur),hr.groupOrder=dr,hr.renderOrder=ur.renderOrder,hr.z=Qn,hr.group=$n;return Te++,hr}function fr(ur,tr,er,dr,Qn,$n,hr){if(hr.reversedDepth===!0)Qn=-Qn;let _r=Vn(ur,tr,er,dr,Qn,$n);if(er.transmission>0)Oe.push(_r);else if(er.transparent===!0)We.push(_r);else se.push(_r)}function rr(ur,tr,er,dr,Qn,$n){let hr=Vn(ur,tr,er,dr,Qn,$n);if(er.transmission>0)Oe.unshift(hr);else if(er.transparent===!0)We.unshift(hr);else se.unshift(hr)}function sr(ur,tr){if(se.length>1)se.sort(ur||Xx);if(Oe.length>1)Oe.sort(tr||Au);if(We.length>1)We.sort(tr||Au)}function cr(){for(let ur=Te,tr=k.length;ur<tr;ur++){let er=k[ur];if(er.id===null)break;er.id=null,er.object=null,er.geometry=null,er.material=null,er.group=null}}return{opaque:se,transmissive:Oe,transparent:We,init:Rt,push:fr,unshift:rr,finish:cr,sort:sr}}function qx(){let k=new WeakMap;function Te(Oe,We){let Rt=k.get(Oe),It;if(Rt===void 0)It=new Ru,k.set(Oe,[It]);else if(We>=Rt.length)It=new Ru,Rt.push(It);else It=Rt[We];return It}function se(){k=new WeakMap}return{get:Te,dispose:se}}function Kx(){let k={};return{get:function(Te){if(k[Te.id]!==void 0)return k[Te.id];let se;switch(Te.type){case"SunLight":case"DirectionalLight":se={direction:new e,color:new r};break;case"SpotLight":se={position:new e,direction:new e,color:new r,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":se={position:new e,color:new r,distance:0,decay:0};break;case"HemisphereLight":se={direction:new e,skyColor:new r,groundColor:new r};break;case"RectAreaLight":se={color:new r,position:new e,halfWidth:new e,halfHeight:new e};break}return k[Te.id]=se,se}}}function Yx(){let k={};return{get:function(Te){if(k[Te.id]!==void 0)return k[Te.id];let se;switch(Te.type){case"SunLight":case"DirectionalLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"SpotLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"PointLight":se={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n,shadowCameraNear:1,shadowCameraFar:1000};break}return k[Te.id]=se,se}}}var Zx=0;function jx(k,Te){return(Te.castShadow?2:0)-(k.castShadow?2:0)+(Te.map?1:0)-(k.map?1:0)}function $x(k){let Te=new Kx,se=Yx(),Oe={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},We=new e,Rt=new o,It=new o;function Vn(rr){let sr=0,cr=0,ur=0,tr=0,er=0,dr=0,Qn=0,$n=0,hr=0,_r=0,xr=0,vr=0,Sr=0,Kn=0,nr=0,mr=0;rr.sort(jx);for(let br=0,Lr=rr.length;br<Lr;br++){let en=rr[br],{color:Rr,intensity:Dr,distance:Br}=en,Tr=null;if(en.shadow&&en.shadow.map)if(en.shadow.map.texture.format===P)Tr=en.shadow.map.texture;else Tr=en.shadow.map.depthTexture||en.shadow.map.texture;if(en.isAmbientLight)sr+=Rr.r*Dr,cr+=Rr.g*Dr,ur+=Rr.b*Dr;else if(en.isSunLight){let qr=Te.get(en);if(qr.color.copy(en.color).multiplyScalar(en.intensity),en.castShadow){let Fr=en.shadow,Wr=se.get(en);Wr.shadowIntensity=Fr.intensity,Wr.shadowBias=Fr.bias,Wr.shadowNormalBias=Fr.normalBias,Wr.shadowRadius=Fr.radius,Wr.shadowMapSize.copy(Fr.mapSize).multiply(Fr.getFrameExtents()),Oe.sunShadow[er]=Wr,Oe.sunShadowMap[er]=Tr;let ma=Fr.getViewportCount();for(let ca=0;ca<ma;ca++)Oe.sunShadowMatrix[dr+ca]=Fr.getMatrix(ca),Oe.sunShadowCascade[dr+ca]=Fr._cascadeData[ca];dr+=ma,er++}Oe.sun[tr]=qr,tr++}else if(en.isDirectionalLight){let qr=Te.get(en);if(qr.color.copy(en.color).multiplyScalar(en.intensity),en.castShadow){let Fr=en.shadow,Wr=se.get(en);Wr.shadowIntensity=Fr.intensity,Wr.shadowBias=Fr.bias,Wr.shadowNormalBias=Fr.normalBias,Wr.shadowRadius=Fr.radius,Wr.shadowMapSize=Fr.mapSize,Oe.directionalShadow[Qn]=Wr,Oe.directionalShadowMap[Qn]=Tr,Oe.directionalShadowMatrix[Qn]=en.shadow.matrix,vr++}Oe.directional[Qn]=qr,Qn++}else if(en.isSpotLight){let qr=Te.get(en);qr.position.setFromMatrixPosition(en.matrixWorld),qr.color.copy(Rr).multiplyScalar(Dr),qr.distance=Br,qr.coneCos=Math.cos(en.angle),qr.penumbraCos=Math.cos(en.angle*(1-en.penumbra)),qr.decay=en.decay,Oe.spot[hr]=qr;let Fr=en.shadow;if(en.map){if(Oe.spotLightMap[nr]=en.map,nr++,Fr.updateMatrices(en),en.castShadow)mr++}if(Oe.spotLightMatrix[hr]=Fr.matrix,en.castShadow){let Wr=se.get(en);Wr.shadowIntensity=Fr.intensity,Wr.shadowBias=Fr.bias,Wr.shadowNormalBias=Fr.normalBias,Wr.shadowRadius=Fr.radius,Wr.shadowMapSize=Fr.mapSize,Oe.spotShadow[hr]=Wr,Oe.spotShadowMap[hr]=Tr,Kn++}hr++}else if(en.isRectAreaLight){let qr=Te.get(en);qr.color.copy(Rr).multiplyScalar(Dr),qr.halfWidth.set(en.width*0.5,0,0),qr.halfHeight.set(0,en.height*0.5,0),Oe.rectArea[_r]=qr,_r++}else if(en.isPointLight){let qr=Te.get(en);if(qr.color.copy(en.color).multiplyScalar(en.intensity),qr.distance=en.distance,qr.decay=en.decay,en.castShadow){let Fr=en.shadow,Wr=se.get(en);Wr.shadowIntensity=Fr.intensity,Wr.shadowBias=Fr.bias,Wr.shadowNormalBias=Fr.normalBias,Wr.shadowRadius=Fr.radius,Wr.shadowMapSize=Fr.mapSize,Wr.shadowCameraNear=Fr.camera.near,Wr.shadowCameraFar=Fr.camera.far,Oe.pointShadow[$n]=Wr,Oe.pointShadowMap[$n]=Tr,Oe.pointShadowMatrix[$n]=en.shadow.matrix,Sr++}Oe.point[$n]=qr,$n++}else if(en.isHemisphereLight){let qr=Te.get(en);qr.skyColor.copy(en.color).multiplyScalar(Dr),qr.groundColor.copy(en.groundColor).multiplyScalar(Dr),Oe.hemi[xr]=qr,xr++}}if(_r>0)if(k.has("OES_texture_float_linear")===!0)Oe.rectAreaLTC1=la.LTC_FLOAT_1,Oe.rectAreaLTC2=la.LTC_FLOAT_2;else Oe.rectAreaLTC1=la.LTC_HALF_1,Oe.rectAreaLTC2=la.LTC_HALF_2;Oe.ambient[0]=sr,Oe.ambient[1]=cr,Oe.ambient[2]=ur;let wr=Oe.hash;if(wr.sunLength!==tr||wr.directionalLength!==Qn||wr.pointLength!==$n||wr.spotLength!==hr||wr.rectAreaLength!==_r||wr.hemiLength!==xr||wr.numSunShadows!==er||wr.numDirectionalShadows!==vr||wr.numPointShadows!==Sr||wr.numSpotShadows!==Kn||wr.numSpotMaps!==nr)Oe.sun.length=tr,Oe.directional.length=Qn,Oe.spot.length=hr,Oe.rectArea.length=_r,Oe.point.length=$n,Oe.hemi.length=xr,Oe.sunShadow.length=er,Oe.sunShadowMap.length=er,Oe.sunShadowMatrix.length=dr,Oe.sunShadowCascade.length=dr,Oe.directionalShadow.length=vr,Oe.directionalShadowMap.length=vr,Oe.directionalShadowMatrix.length=vr,Oe.pointShadow.length=Sr,Oe.pointShadowMap.length=Sr,Oe.pointShadowMatrix.length=Sr,Oe.spotShadow.length=Kn,Oe.spotShadowMap.length=Kn,Oe.spotLightMatrix.length=Kn+nr-mr,Oe.spotLightMap.length=nr,Oe.numSpotLightShadowsWithMaps=mr,wr.sunLength=tr,wr.directionalLength=Qn,wr.pointLength=$n,wr.spotLength=hr,wr.rectAreaLength=_r,wr.hemiLength=xr,wr.numSunShadows=er,wr.numDirectionalShadows=vr,wr.numPointShadows=Sr,wr.numSpotShadows=Kn,wr.numSpotMaps=nr,Oe.version=Zx++}function fr(rr,sr){let cr=0,ur=0,tr=0,er=0,dr=0,Qn=0,$n=sr.matrixWorldInverse;for(let hr=0,_r=rr.length;hr<_r;hr++){let xr=rr[hr];if(xr.isSunLight){let vr=Oe.sun[cr];vr.direction.setFromMatrixPosition(xr.matrixWorld),vr.direction.transformDirection($n),cr++}else if(xr.isDirectionalLight){let vr=Oe.directional[ur];vr.direction.setFromMatrixPosition(xr.matrixWorld),We.setFromMatrixPosition(xr.target.matrixWorld),vr.direction.sub(We),vr.direction.transformDirection($n),ur++}else if(xr.isSpotLight){let vr=Oe.spot[er];vr.position.setFromMatrixPosition(xr.matrixWorld),vr.position.applyMatrix4($n),vr.direction.setFromMatrixPosition(xr.matrixWorld),We.setFromMatrixPosition(xr.target.matrixWorld),vr.direction.sub(We),vr.direction.transformDirection($n),er++}else if(xr.isRectAreaLight){let vr=Oe.rectArea[dr];vr.position.setFromMatrixPosition(xr.matrixWorld),vr.position.applyMatrix4($n),It.identity(),Rt.copy(xr.matrixWorld),Rt.premultiply($n),It.extractRotation(Rt),vr.halfWidth.set(xr.width*0.5,0,0),vr.halfHeight.set(0,xr.height*0.5,0),vr.halfWidth.applyMatrix4(It),vr.halfHeight.applyMatrix4(It),dr++}else if(xr.isPointLight){let vr=Oe.point[tr];vr.position.setFromMatrixPosition(xr.matrixWorld),vr.position.applyMatrix4($n),tr++}else if(xr.isHemisphereLight){let vr=Oe.hemi[Qn];vr.direction.setFromMatrixPosition(xr.matrixWorld),vr.direction.transformDirection($n),Qn++}}}return{setup:Vn,setupView:fr,state:Oe}}function Cu(k){let Te=new $x(k),se=[],Oe=[],We=[];function Rt(cr){sr.camera=cr,se.length=0,Oe.length=0,We.length=0}function It(cr){if(cr.isLightProbeGrid)We.push(cr);else se.push(cr)}function Vn(cr){Oe.push(cr)}function fr(){Te.setup(se),We.sort((cr,ur)=>cr.priority-ur.priority||cr.id-ur.id)}function rr(cr){Te.setupView(se,cr)}let sr={lightsArray:se,shadowsArray:Oe,lightProbeGridArray:We,camera:null,lights:Te,transmissionRenderTarget:{},textureUnits:0};return{init:Rt,state:sr,setupLights:fr,setupLightsView:rr,pushLight:It,pushShadow:Vn}}function Qx(k){let Te=new WeakMap;function se(We,Rt=0){let It=Te.get(We),Vn;if(It===void 0)Vn=new Cu(k),Te.set(We,[Vn]);else if(Rt>=It.length)Vn=new Cu(k),It.push(Vn);else Vn=It[Rt];return Vn}function Oe(){Te=new WeakMap}return{get:se,dispose:Oe}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`,tg=[new e(1,0,0),new e(-1,0,0),new e(0,1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1)],ng=[new e(0,-1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1),new e(0,-1,0),new e(0,-1,0)],wu=new o,Is=new e,Gl=new e;function rg(k,Te,se){let Oe=new Ge,We=new n,Rt=new n,It=new u,Vn=new Us,fr=new Os,rr={},sr=se.maxTextureSize,cr={[J]:m,[m]:J,[p]:p},ur=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n},radius:{value:4}},vertexShader:Jx,fragmentShader:eg}),tr=ur.clone();tr.defines.HORIZONTAL_PASS=1;let er=new S;er.setAttribute("position",new X(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let dr=new d(er,ur),Qn=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ie;let $n=this.type;this.render=function(Sr,Kn,nr){if(Qn.enabled===!1)return;if(Qn.autoUpdate===!1&&Qn.needsUpdate===!1)return;if(Sr.length===0)return;if(this.type===Ye)s("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ie;let mr=k.getRenderTarget(),wr=k.getActiveCubeFace(),br=k.getActiveMipmapLevel(),Lr=k.state;if(Lr.setBlending(I),Lr.buffers.depth.getReversed()===!0)Lr.buffers.color.setClear(0,0,0,0);else Lr.buffers.color.setClear(1,1,1,1);Lr.buffers.depth.setTest(!0),Lr.setScissorTest(!1);let en=$n!==this.type;if(en)Kn.traverse(function(Rr){if(Rr.material)if(Array.isArray(Rr.material))Rr.material.forEach((Dr)=>Dr.needsUpdate=!0);else Rr.material.needsUpdate=!0});for(let Rr=0,Dr=Sr.length;Rr<Dr;Rr++){let Br=Sr[Rr],Tr=Br.shadow;if(Tr===void 0){s("WebGLShadowMap:",Br,"has no shadow.");continue}if(Tr.autoUpdate===!1&&Tr.needsUpdate===!1)continue;We.copy(Tr.mapSize);let qr=Tr.getFrameExtents();if(We.multiply(qr),Rt.copy(Tr.mapSize),We.x>sr||We.y>sr){if(We.x>sr)Rt.x=Math.floor(sr/qr.x),We.x=Rt.x*qr.x,Tr.mapSize.x=Rt.x;if(We.y>sr)Rt.y=Math.floor(sr/qr.y),We.y=Rt.y*qr.y,Tr.mapSize.y=Rt.y}let Fr=k.state.buffers.depth.getReversed();if(Tr.camera._reversedDepth=Fr,Tr.map===null||en===!0){if(Tr.map!==null){if(Tr.map.depthTexture!==null)Tr.map.depthTexture.dispose(),Tr.map.depthTexture=null;Tr.map.dispose()}if(this.type===te){if(Br.isPointLight){s("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Tr.map=new ce(We.x,We.y,{format:P,type:b,minFilter:y,magFilter:y,generateMipmaps:!1}),Tr.map.texture.name=Br.name+".shadowMap",Tr.map.depthTexture=new L(We.x,We.y,f),Tr.map.depthTexture.name=Br.name+".shadowMapDepth",Tr.map.depthTexture.format=R,Tr.map.depthTexture.compareFunction=null,Tr.map.depthTexture.minFilter=g,Tr.map.depthTexture.magFilter=g}else{if(Br.isPointLight)Tr.map=new cl(We.x),Tr.map.depthTexture=new sn(We.x,x);else Tr.map=new ce(We.x,We.y),Tr.map.depthTexture=new L(We.x,We.y,x);if(Tr.map.depthTexture.name=Br.name+".shadowMap",Tr.map.depthTexture.format=R,this.type===ie)Tr.map.depthTexture.compareFunction=Fr?ue:Se,Tr.map.depthTexture.minFilter=y,Tr.map.depthTexture.magFilter=y;else Tr.map.depthTexture.compareFunction=null,Tr.map.depthTexture.minFilter=g,Tr.map.depthTexture.magFilter=g}Tr.camera.updateProjectionMatrix()}if(Tr.map.isWebGLCubeRenderTarget!==!0&&(Tr.map.width!==We.x||Tr.map.height!==We.y))Tr.map.setSize(We.x,We.y);let Wr=Tr.map.isWebGLCubeRenderTarget?6:Tr.getViewportCount();if(Br.isPointLight!==!0)Tr.updateMatrices(Br,nr);let ma=(Tr.camera.layers.mask&4294967294)!==0?Tr.camera.layers:nr.layers;for(let ca=0;ca<Wr;ca++){let Gr=Tr.getCamera(ca);if(Br.isPointLight){let{camera:Yr,matrix:pa}=Tr,Ta=Br.distance||Yr.far;if(Ta!==Yr.far)Yr.far=Ta,Yr.updateProjectionMatrix();Is.setFromMatrixPosition(Br.matrixWorld),Yr.position.copy(Is),Gl.copy(Yr.position),Gl.add(tg[ca]),Yr.up.copy(ng[ca]),Yr.lookAt(Gl),Yr.updateMatrixWorld(),pa.makeTranslation(-Is.x,-Is.y,-Is.z),wu.multiplyMatrices(Yr.projectionMatrix,Yr.matrixWorldInverse),Tr._frustum.setFromProjectionMatrix(wu,Yr.coordinateSystem,Yr.reversedDepth)}if(Tr.map.isWebGLCubeRenderTarget)k.setRenderTarget(Tr.map,ca),k.clear();else{if(ca===0)k.setRenderTarget(Tr.map),k.clear();let Yr=Tr.getViewport(ca);It.set(Rt.x*Yr.x,Rt.y*Yr.y,Rt.x*Yr.z,Rt.y*Yr.w),Lr.viewport(It)}Oe=Tr.getFrustum(ca),xr(Kn,nr,Gr,Br,ma,this.type)}if(Tr.isPointLightShadow!==!0&&this.type===te)hr(Tr,nr);Tr.needsUpdate=!1}$n=this.type,Qn.needsUpdate=!1,k.setRenderTarget(mr,wr,br)};function hr(Sr,Kn){let nr=Te.update(dr);if(ur.defines.VSM_SAMPLES!==Sr.blurSamples)ur.defines.VSM_SAMPLES=Sr.blurSamples,tr.defines.VSM_SAMPLES=Sr.blurSamples,ur.needsUpdate=!0,tr.needsUpdate=!0;if(Sr.mapPass===null)Sr.mapPass=new ce(We.x,We.y,{format:P,type:b});else if(Sr.mapPass.width!==Sr.map.width||Sr.mapPass.height!==Sr.map.height)Sr.mapPass.setSize(Sr.map.width,Sr.map.height);ur.uniforms.shadow_pass.value=Sr.map.depthTexture,ur.uniforms.resolution.value.set(Sr.map.width,Sr.map.height),ur.uniforms.radius.value=Sr.radius,k.setRenderTarget(Sr.mapPass),k.clear(),k.renderBufferDirect(Kn,null,nr,ur,dr,null),tr.uniforms.shadow_pass.value=Sr.mapPass.texture,tr.uniforms.resolution.value.set(Sr.map.width,Sr.map.height),tr.uniforms.radius.value=Sr.radius,k.setRenderTarget(Sr.map),k.clear(),k.renderBufferDirect(Kn,null,nr,tr,dr,null)}function _r(Sr,Kn,nr,mr){let wr=null,br=nr.isPointLight===!0?Sr.customDistanceMaterial:Sr.customDepthMaterial;if(br!==void 0)wr=br;else if(wr=nr.isPointLight===!0?fr:Vn,k.localClippingEnabled&&Kn.clipShadows===!0&&Array.isArray(Kn.clippingPlanes)&&Kn.clippingPlanes.length!==0||Kn.displacementMap&&Kn.displacementScale!==0||Kn.alphaMap&&Kn.alphaTest>0||Kn.map&&Kn.alphaTest>0||Kn.alphaToCoverage===!0){let Lr=wr.uuid,en=Kn.uuid,Rr=rr[Lr];if(Rr===void 0)Rr={},rr[Lr]=Rr;let Dr=Rr[en];if(Dr===void 0)Dr=wr.clone(),Rr[en]=Dr,Kn.addEventListener("dispose",vr);wr=Dr}if(wr.visible=Kn.visible,wr.wireframe=Kn.wireframe,mr===te)wr.side=Kn.shadowSide!==null?Kn.shadowSide:Kn.side;else wr.side=Kn.shadowSide!==null?Kn.shadowSide:cr[Kn.side];if(wr.alphaMap=Kn.alphaMap,wr.alphaTest=Kn.alphaToCoverage===!0?0.5:Kn.alphaTest,wr.map=Kn.map,wr.clipShadows=Kn.clipShadows,wr.clippingPlanes=Kn.clippingPlanes,wr.clipIntersection=Kn.clipIntersection,wr.displacementMap=Kn.displacementMap,wr.displacementScale=Kn.displacementScale,wr.displacementBias=Kn.displacementBias,wr.wireframeLinewidth=Kn.wireframeLinewidth,wr.linewidth=Kn.linewidth,nr.isPointLight===!0&&wr.isMeshDistanceMaterial===!0){let Lr=k.properties.get(wr);Lr.light=nr}return wr}function xr(Sr,Kn,nr,mr,wr,br){if(Sr.visible===!1)return;if(Sr.layers.test(wr)&&(Sr.isMesh||Sr.isLine||Sr.isPoints)){if((Sr.castShadow||Sr.receiveShadow&&br===te)&&(!Sr.frustumCulled||Sr.intersectsFrustum(Oe))){Sr.modelViewMatrix.multiplyMatrices(nr.matrixWorldInverse,Sr.matrixWorld);let Rr=Te.update(Sr),Dr=Sr.material;if(Array.isArray(Dr)){let Br=Rr.groups;for(let Tr=0,qr=Br.length;Tr<qr;Tr++){let Fr=Br[Tr],Wr=Dr[Fr.materialIndex];if(Wr&&Wr.visible){let ma=_r(Sr,Wr,mr,br);Sr.onBeforeShadow(k,Sr,Kn,nr,Rr,ma,Fr),k.renderBufferDirect(nr,null,Rr,ma,Sr,Fr),Sr.onAfterShadow(k,Sr,Kn,nr,Rr,ma,Fr)}}}else if(Dr.visible){let Br=_r(Sr,Dr,mr,br);Sr.onBeforeShadow(k,Sr,Kn,nr,Rr,Br,null),k.renderBufferDirect(nr,null,Rr,Br,Sr,null),Sr.onAfterShadow(k,Sr,Kn,nr,Rr,Br,null)}}}let en=Sr.children;for(let Rr=0,Dr=en.length;Rr<Dr;Rr++)xr(en[Rr],Kn,nr,mr,wr,br)}function vr(Sr){Sr.target.removeEventListener("dispose",vr);for(let nr in rr){let mr=rr[nr],wr=Sr.target.uuid;if(wr in mr)mr[wr].dispose(),delete mr[wr]}}}function ag(k,Te){function se(){let gr=!1,Or=new u,Vr=null,Kr=new u(0,0,0,0);return{setMask:function(ia){if(Vr!==ia&&!gr)k.colorMask(ia,ia,ia,ia),Vr=ia},setLocked:function(ia){gr=ia},setClear:function(ia,fa,da,jr,wa){if(wa===!0)ia*=jr,fa*=jr,da*=jr;if(Or.set(ia,fa,da,jr),Kr.equals(Or)===!1)k.clearColor(ia,fa,da,jr),Kr.copy(Or)},reset:function(){gr=!1,Vr=null,Kr.set(-1,0,0,0)}}}function Oe(){let gr=!1,Or=!1,Vr=null,Kr=null,ia=null;return{setReversed:function(fa){if(Or!==fa){let da=Te.get("EXT_clip_control");if(fa)da.clipControlEXT(da.LOWER_LEFT_EXT,da.ZERO_TO_ONE_EXT);else da.clipControlEXT(da.LOWER_LEFT_EXT,da.NEGATIVE_ONE_TO_ONE_EXT);Or=fa;let jr=ia;ia=null,this.setClear(jr)}},getReversed:function(){return Or},setTest:function(fa){if(fa)Nr(k.DEPTH_TEST);else aa(k.DEPTH_TEST)},setMask:function(fa){if(Vr!==fa&&!gr)k.depthMask(fa),Vr=fa},setFunc:function(fa){if(Or)fa=Hn[fa];if(Kr!==fa){switch(fa){case An:k.depthFunc(k.NEVER);break;case En:k.depthFunc(k.ALWAYS);break;case Cn:k.depthFunc(k.LESS);break;case zt:k.depthFunc(k.LEQUAL);break;case Rn:k.depthFunc(k.EQUAL);break;case Nn:k.depthFunc(k.GEQUAL);break;case Pn:k.depthFunc(k.GREATER);break;case Ln:k.depthFunc(k.NOTEQUAL);break;default:k.depthFunc(k.LEQUAL)}Kr=fa}},setLocked:function(fa){gr=fa},setClear:function(fa){if(ia!==fa){if(ia=fa,Or)fa=1-fa;k.clearDepth(fa)}},reset:function(){gr=!1,Vr=null,Kr=null,ia=null,Or=!1}}}function We(){let gr=!1,Or=null,Vr=null,Kr=null,ia=null,fa=null,da=null,jr=null,wa=null;return{setTest:function(_a){if(!gr)if(_a)Nr(k.STENCIL_TEST);else aa(k.STENCIL_TEST)},setMask:function(_a){if(Or!==_a&&!gr)k.stencilMask(_a),Or=_a},setFunc:function(_a,sa,ya){if(Vr!==_a||Kr!==sa||ia!==ya)k.stencilFunc(_a,sa,ya),Vr=_a,Kr=sa,ia=ya},setOp:function(_a,sa,ya){if(fa!==_a||da!==sa||jr!==ya)k.stencilOp(_a,sa,ya),fa=_a,da=sa,jr=ya},setLocked:function(_a){gr=_a},setClear:function(_a){if(wa!==_a)k.clearStencil(_a),wa=_a},reset:function(){gr=!1,Or=null,Vr=null,Kr=null,ia=null,fa=null,da=null,jr=null,wa=null}}}let Rt=new se,It=new Oe,Vn=new We,fr={},rr=new WeakMap,sr={},cr={},ur={},tr=new WeakMap,er=[],dr=null,Qn=!1,$n=null,hr=null,_r=null,xr=null,vr=null,Sr=null,Kn=null,nr=new r(0,0,0),mr=0,wr=!1,br=null,Lr=null,en=null,Rr=null,Dr=null,Br=k.getParameter(k.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Tr=!1,qr=0,Fr=k.getParameter(k.VERSION);if(Fr.indexOf("WebGL")!==-1)qr=parseFloat(/^WebGL (\d)/.exec(Fr)[1]),Tr=qr>=1;else if(Fr.indexOf("OpenGL ES")!==-1)qr=parseFloat(/^OpenGL ES (\d)/.exec(Fr)[1]),Tr=qr>=2;let Wr=null,ma={},ca=k.getParameter(k.SCISSOR_BOX),Gr=k.getParameter(k.VIEWPORT),Yr=new u().fromArray(ca),pa=new u().fromArray(Gr);function Ta(gr,Or,Vr,Kr){let ia=new Uint8Array(4),fa=k.createTexture();k.bindTexture(gr,fa),k.texParameteri(gr,k.TEXTURE_MIN_FILTER,k.NEAREST),k.texParameteri(gr,k.TEXTURE_MAG_FILTER,k.NEAREST);for(let da=0;da<Vr;da++)if(gr===k.TEXTURE_3D||gr===k.TEXTURE_2D_ARRAY)k.texImage3D(Or,0,k.RGBA,1,1,Kr,0,k.RGBA,k.UNSIGNED_BYTE,ia);else k.texImage2D(Or+da,0,k.RGBA,1,1,0,k.RGBA,k.UNSIGNED_BYTE,ia);return fa}let va={};va[k.TEXTURE_2D]=Ta(k.TEXTURE_2D,k.TEXTURE_2D,1),va[k.TEXTURE_CUBE_MAP]=Ta(k.TEXTURE_CUBE_MAP,k.TEXTURE_CUBE_MAP_POSITIVE_X,6),va[k.TEXTURE_2D_ARRAY]=Ta(k.TEXTURE_2D_ARRAY,k.TEXTURE_2D_ARRAY,1,1),va[k.TEXTURE_3D]=Ta(k.TEXTURE_3D,k.TEXTURE_3D,1,1),Rt.setClear(0,0,0,1),It.setClear(1),Vn.setClear(0),Nr(k.DEPTH_TEST),It.setFunc(zt),eo(!1),uo(un),Nr(k.CULL_FACE),fo(I);function Nr(gr){if(sr[gr]!==!0)k.enable(gr),sr[gr]=!0}function aa(gr){if(sr[gr]!==!1)k.disable(gr),sr[gr]=!1}function na(gr,Or){if(gr===k.FRAMEBUFFER){if(ur[k.DRAW_FRAMEBUFFER]===Or&&ur[k.READ_FRAMEBUFFER]===Or)return!1;return k.bindFramebuffer(k.FRAMEBUFFER,Or),ur[k.DRAW_FRAMEBUFFER]=Or,ur[k.READ_FRAMEBUFFER]=Or,!0}if(ur[gr]===Or)return!1;return k.bindFramebuffer(gr,Or),ur[gr]=Or,!0}function oa(gr){if(gr===k.FRAMEBUFFER)gr=k.DRAW_FRAMEBUFFER;return ur[gr]||null}function Fa(gr,Or){let Vr=er,Kr=!1;if(gr){if(Vr=tr.get(Or),Vr===void 0)Vr=[],tr.set(Or,Vr);let ia=gr.textures;if(Vr.length!==ia.length||Vr[0]!==k.COLOR_ATTACHMENT0){for(let fa=0,da=ia.length;fa<da;fa++)Vr[fa]=k.COLOR_ATTACHMENT0+fa;Vr.length=ia.length,Kr=!0}}else if(Vr[0]!==k.BACK)Vr[0]=k.BACK,Kr=!0;if(Kr)k.drawBuffers(Vr)}function Ba(gr){if(dr!==gr)return k.useProgram(gr),dr=gr,!0;return!1}let no={[B]:k.FUNC_ADD,[cn]:k.FUNC_SUBTRACT,[dn]:k.FUNC_REVERSE_SUBTRACT};no[hn]=k.MIN,no[fn]=k.MAX;let $a={[ae]:k.ZERO,[pn]:k.ONE,[mn]:k.SRC_COLOR,[Ke]:k.SRC_ALPHA,[vn]:k.SRC_ALPHA_SATURATE,[yn]:k.DST_COLOR,[xn]:k.DST_ALPHA,[gn]:k.ONE_MINUS_SRC_COLOR,[Ze]:k.ONE_MINUS_SRC_ALPHA,[bn]:k.ONE_MINUS_DST_COLOR,[_n]:k.ONE_MINUS_DST_ALPHA,[Sn]:k.CONSTANT_COLOR,[Tn]:k.ONE_MINUS_CONSTANT_COLOR,[Mn]:k.CONSTANT_ALPHA,[wn]:k.ONE_MINUS_CONSTANT_ALPHA};function fo(gr,Or,Vr,Kr,ia,fa,da,jr,wa,_a){if(gr===I){if(Qn===!0)aa(k.BLEND),Qn=!1;return}if(Qn===!1)Nr(k.BLEND),Qn=!0;if(gr!==ge){if(gr!==$n||_a!==wr){if(hr!==B||vr!==B)k.blendEquation(k.FUNC_ADD),hr=B,vr=B;if(_a)switch(gr){case G:k.blendFuncSeparate(k.ONE,k.ONE_MINUS_SRC_ALPHA,k.ONE,k.ONE_MINUS_SRC_ALPHA);break;case fe:k.blendFunc(k.ONE,k.ONE);break;case pe:k.blendFuncSeparate(k.ZERO,k.ONE_MINUS_SRC_COLOR,k.ZERO,k.ONE);break;case me:k.blendFuncSeparate(k.DST_COLOR,k.ONE_MINUS_SRC_ALPHA,k.ZERO,k.ONE);break;default:t("WebGLState: Invalid blending: ",gr);break}else switch(gr){case G:k.blendFuncSeparate(k.SRC_ALPHA,k.ONE_MINUS_SRC_ALPHA,k.ONE,k.ONE_MINUS_SRC_ALPHA);break;case fe:k.blendFuncSeparate(k.SRC_ALPHA,k.ONE,k.ONE,k.ONE);break;case pe:t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case me:t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t("WebGLState: Invalid blending: ",gr);break}_r=null,xr=null,Sr=null,Kn=null,nr.set(0,0,0),mr=0,$n=gr,wr=_a}return}if(ia=ia||Or,fa=fa||Vr,da=da||Kr,Or!==hr||ia!==vr)k.blendEquationSeparate(no[Or],no[ia]),hr=Or,vr=ia;if(Vr!==_r||Kr!==xr||fa!==Sr||da!==Kn)k.blendFuncSeparate($a[Vr],$a[Kr],$a[fa],$a[da]),_r=Vr,xr=Kr,Sr=fa,Kn=da;if(jr.equals(nr)===!1||wa!==mr)k.blendColor(jr.r,jr.g,jr.b,wa),nr.copy(jr),mr=wa;$n=gr,wr=!1}function bo(gr,Or){gr.side===p?aa(k.CULL_FACE):Nr(k.CULL_FACE);let Vr=gr.side===m;if(Or)Vr=!Vr;eo(Vr),gr.blending===G&&gr.transparent===!1?fo(I):fo(gr.blending,gr.blendEquation,gr.blendSrc,gr.blendDst,gr.blendEquationAlpha,gr.blendSrcAlpha,gr.blendDstAlpha,gr.blendColor,gr.blendAlpha,gr.premultipliedAlpha),It.setFunc(gr.depthFunc),It.setTest(gr.depthTest),It.setMask(gr.depthWrite),Rt.setMask(gr.colorWrite);let Kr=gr.stencilWrite;if(Vn.setTest(Kr),Kr)Vn.setMask(gr.stencilWriteMask),Vn.setFunc(gr.stencilFunc,gr.stencilRef,gr.stencilFuncMask),Vn.setOp(gr.stencilFail,gr.stencilZFail,gr.stencilZPass);mo(gr.polygonOffset,gr.polygonOffsetFactor,gr.polygonOffsetUnits),gr.alphaToCoverage===!0?Nr(k.SAMPLE_ALPHA_TO_COVERAGE):aa(k.SAMPLE_ALPHA_TO_COVERAGE)}function eo(gr){if(br!==gr){if(gr)k.frontFace(k.CW);else k.frontFace(k.CCW);br=gr}}function uo(gr){if(gr!==jn){if(Nr(k.CULL_FACE),gr!==Lr)if(gr===un)k.cullFace(k.BACK);else if(gr===Jn)k.cullFace(k.FRONT);else k.cullFace(k.FRONT_AND_BACK)}else aa(k.CULL_FACE);Lr=gr}function Ao(gr){if(gr!==en){if(Tr)k.lineWidth(gr);en=gr}}function mo(gr,Or,Vr){if(gr){if(Nr(k.POLYGON_OFFSET_FILL),Rr!==Or||Dr!==Vr){if(Rr=Or,Dr=Vr,It.getReversed())Or=-Or,Vr=-Vr;k.polygonOffset(Or,Vr)}}else aa(k.POLYGON_OFFSET_FILL)}function yo(gr){if(gr)Nr(k.SCISSOR_TEST);else aa(k.SCISSOR_TEST)}function Mr(gr){if(gr===void 0)gr=k.TEXTURE0+Br-1;if(Wr!==gr)k.activeTexture(gr),Wr=gr}function Ko(gr,Or,Vr){if(Vr===void 0)if(Wr===null)Vr=k.TEXTURE0+Br-1;else Vr=Wr;let Kr=ma[Vr];if(Kr===void 0)Kr={type:void 0,texture:void 0},ma[Vr]=Kr;if(Kr.type!==gr||Kr.texture!==Or){if(Wr!==Vr)k.activeTexture(Vr),Wr=Vr;k.bindTexture(gr,Or||va[gr]),Kr.type=gr,Kr.texture=Or}}function Xa(){let gr=ma[Wr];if(gr!==void 0&&gr.type!==void 0)k.bindTexture(gr.type,null),gr.type=void 0,gr.texture=void 0}function vo(){try{k.compressedTexImage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function ta(){try{k.compressedTexImage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Ka(){try{k.texSubImage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function ba(){try{k.texSubImage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Ra(){try{k.compressedTexSubImage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Ro(){try{k.compressedTexSubImage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function pr(){try{k.texStorage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function ar(){try{k.texStorage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Cr(){try{k.texImage2D(...arguments)}catch(gr){t("WebGLState:",gr)}}function Xr(){try{k.texImage3D(...arguments)}catch(gr){t("WebGLState:",gr)}}function zr(gr){if(cr[gr]!==void 0)return cr[gr];else return k.getParameter(gr)}function Zr(gr,Or){if(cr[gr]!==Or)k.pixelStorei(gr,Or),cr[gr]=Or}function Qr(gr){if(Yr.equals(gr)===!1)k.scissor(gr.x,gr.y,gr.z,gr.w),Yr.copy(gr)}function Ir(gr){if(pa.equals(gr)===!1)k.viewport(gr.x,gr.y,gr.z,gr.w),pa.copy(gr)}function Hr(gr,Or){let Vr=rr.get(Or);if(Vr===void 0)Vr=new WeakMap,rr.set(Or,Vr);let Kr=Vr.get(gr);if(Kr===void 0)Kr=k.getUniformBlockIndex(Or,gr.name),k.uniformBlockBinding(Or,Kr,Kr),Vr.set(gr,Kr)}function $r(gr,Or,Vr){let ia=rr.get(Or).get(gr);if(fr[ia]!==Vr)k.bindBufferBase(k.UNIFORM_BUFFER,ia,Vr),fr[ia]=Vr}function Ea(){k.disable(k.BLEND),k.disable(k.CULL_FACE),k.disable(k.DEPTH_TEST),k.disable(k.POLYGON_OFFSET_FILL),k.disable(k.SCISSOR_TEST),k.disable(k.STENCIL_TEST),k.disable(k.SAMPLE_ALPHA_TO_COVERAGE),k.blendEquation(k.FUNC_ADD),k.blendFunc(k.ONE,k.ZERO),k.blendFuncSeparate(k.ONE,k.ZERO,k.ONE,k.ZERO),k.blendColor(0,0,0,0),k.colorMask(!0,!0,!0,!0),k.clearColor(0,0,0,0),k.depthMask(!0),k.depthFunc(k.LESS),It.setReversed(!1),k.clearDepth(1),k.stencilMask(4294967295),k.stencilFunc(k.ALWAYS,0,4294967295),k.stencilOp(k.KEEP,k.KEEP,k.KEEP),k.clearStencil(0),k.cullFace(k.BACK),k.frontFace(k.CCW),k.polygonOffset(0,0),k.activeTexture(k.TEXTURE0),k.bindFramebuffer(k.FRAMEBUFFER,null),k.bindFramebuffer(k.DRAW_FRAMEBUFFER,null),k.bindFramebuffer(k.READ_FRAMEBUFFER,null),k.useProgram(null),k.lineWidth(1),k.scissor(0,0,k.canvas.width,k.canvas.height),k.viewport(0,0,k.canvas.width,k.canvas.height),k.pixelStorei(k.PACK_ALIGNMENT,4),k.pixelStorei(k.UNPACK_ALIGNMENT,4),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,!1),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),k.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,k.BROWSER_DEFAULT_WEBGL),k.pixelStorei(k.PACK_ROW_LENGTH,0),k.pixelStorei(k.PACK_SKIP_PIXELS,0),k.pixelStorei(k.PACK_SKIP_ROWS,0),k.pixelStorei(k.UNPACK_ROW_LENGTH,0),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,0),k.pixelStorei(k.UNPACK_SKIP_PIXELS,0),k.pixelStorei(k.UNPACK_SKIP_ROWS,0),k.pixelStorei(k.UNPACK_SKIP_IMAGES,0),sr={},cr={},Wr=null,ma={},ur={},fr={},tr=new WeakMap,er=[],dr=null,Qn=!1,$n=null,hr=null,_r=null,xr=null,vr=null,Sr=null,Kn=null,nr=new r(0,0,0),mr=0,wr=!1,br=null,Lr=null,en=null,Rr=null,Dr=null,Yr.set(0,0,k.canvas.width,k.canvas.height),pa.set(0,0,k.canvas.width,k.canvas.height),Rt.reset(),It.reset(),Vn.reset()}return{buffers:{color:Rt,depth:It,stencil:Vn},enable:Nr,disable:aa,bindFramebuffer:na,getBoundFramebuffer:oa,drawBuffers:Fa,useProgram:Ba,setBlending:fo,setMaterial:bo,setFlipSided:eo,setCullFace:uo,setLineWidth:Ao,setPolygonOffset:mo,setScissorTest:yo,activeTexture:Mr,bindTexture:Ko,unbindTexture:Xa,compressedTexImage2D:vo,compressedTexImage3D:ta,texImage2D:Cr,texImage3D:Xr,pixelStorei:Zr,getParameter:zr,updateUBOMapping:Hr,uniformBlockBinding:$r,texStorage2D:pr,texStorage3D:ar,texSubImage2D:Ka,texSubImage3D:ba,compressedTexSubImage2D:Ra,compressedTexSubImage3D:Ro,scissor:Qr,viewport:Ir,reset:Ea}}function og(k,Te,se,Oe,We,Rt,It){let Vn=Te.has("WEBGL_multisampled_render_to_texture")?Te.get("WEBGL_multisampled_render_to_texture"):null,fr=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),rr=new n,sr=new WeakMap,cr=new Set,ur,tr=new WeakMap,er=new Set,dr=new FinalizationRegistry((pr)=>er.delete(pr)),Qn=!1;try{Qn=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(pr){}function $n(pr,ar){return Qn?new OffscreenCanvas(pr,ar):is("canvas")}function hr(pr,ar,Cr){let Xr=1,zr=Ro(pr);if(zr.width>Cr||zr.height>Cr)Xr=Cr/Math.max(zr.width,zr.height);if(Xr<1)if(typeof HTMLImageElement<"u"&&pr instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&pr instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&pr instanceof ImageBitmap||typeof VideoFrame<"u"&&pr instanceof VideoFrame){let Zr=Math.floor(Xr*zr.width),Qr=Math.floor(Xr*zr.height);if(ur===void 0)ur=$n(Zr,Qr);let Ir=ar?$n(Zr,Qr):ur;return Ir.width=Zr,Ir.height=Qr,Ir.getContext("2d").drawImage(pr,0,0,Zr,Qr),s("WebGLRenderer: Texture has been resized from ("+zr.width+"x"+zr.height+") to ("+Zr+"x"+Qr+")."),Ir}else{if("data"in pr)s("WebGLRenderer: Image in DataTexture is too big ("+zr.width+"x"+zr.height+").");return pr}return pr}function _r(pr){if(pr.type===f&&(Te.has("OES_texture_float_linear")===!1||Te.has("EXT_color_buffer_float")===!1))return!1;return pr.generateMipmaps}function xr(pr){k.generateMipmap(pr)}function vr(pr){if(pr.isWebGLCubeRenderTarget)return k.TEXTURE_CUBE_MAP;if(pr.isWebGL3DRenderTarget)return k.TEXTURE_3D;if(pr.isWebGLArrayRenderTarget||pr.isCompressedArrayTexture)return k.TEXTURE_2D_ARRAY;return k.TEXTURE_2D}function Sr(pr,ar,Cr,Xr,zr,Zr=!1){if(pr!==null){if(k[pr]!==void 0)return k[pr];s("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+pr+"'")}let Qr;if(Xr){if(Qr=Te.get("EXT_texture_norm16"),!Qr)s("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Ir=ar;if(ar===k.RED){if(Cr===k.FLOAT)Ir=k.R32F;if(Cr===k.HALF_FLOAT)Ir=k.R16F;if(Cr===k.UNSIGNED_BYTE)Ir=k.R8;if(Cr===k.UNSIGNED_SHORT&&Qr)Ir=Qr.R16_EXT;if(Cr===k.SHORT&&Qr)Ir=Qr.R16_SNORM_EXT}if(ar===k.RED_INTEGER){if(Cr===k.UNSIGNED_BYTE)Ir=k.R8UI;if(Cr===k.UNSIGNED_SHORT)Ir=k.R16UI;if(Cr===k.UNSIGNED_INT)Ir=k.R32UI;if(Cr===k.BYTE)Ir=k.R8I;if(Cr===k.SHORT)Ir=k.R16I;if(Cr===k.INT)Ir=k.R32I}if(ar===k.RG){if(Cr===k.FLOAT)Ir=k.RG32F;if(Cr===k.HALF_FLOAT)Ir=k.RG16F;if(Cr===k.UNSIGNED_BYTE)Ir=k.RG8;if(Cr===k.UNSIGNED_SHORT&&Qr)Ir=Qr.RG16_EXT;if(Cr===k.SHORT&&Qr)Ir=Qr.RG16_SNORM_EXT}if(ar===k.RG_INTEGER){if(Cr===k.UNSIGNED_BYTE)Ir=k.RG8UI;if(Cr===k.UNSIGNED_SHORT)Ir=k.RG16UI;if(Cr===k.UNSIGNED_INT)Ir=k.RG32UI;if(Cr===k.BYTE)Ir=k.RG8I;if(Cr===k.SHORT)Ir=k.RG16I;if(Cr===k.INT)Ir=k.RG32I}if(ar===k.RGB_INTEGER){if(Cr===k.UNSIGNED_BYTE)Ir=k.RGB8UI;if(Cr===k.UNSIGNED_SHORT)Ir=k.RGB16UI;if(Cr===k.UNSIGNED_INT)Ir=k.RGB32UI;if(Cr===k.BYTE)Ir=k.RGB8I;if(Cr===k.SHORT)Ir=k.RGB16I;if(Cr===k.INT)Ir=k.RGB32I}if(ar===k.RGBA_INTEGER){if(Cr===k.UNSIGNED_BYTE)Ir=k.RGBA8UI;if(Cr===k.UNSIGNED_SHORT)Ir=k.RGBA16UI;if(Cr===k.UNSIGNED_INT)Ir=k.RGBA32UI;if(Cr===k.BYTE)Ir=k.RGBA8I;if(Cr===k.SHORT)Ir=k.RGBA16I;if(Cr===k.INT)Ir=k.RGBA32I}if(ar===k.RGB){if(Cr===k.UNSIGNED_SHORT&&Qr)Ir=Qr.RGB16_EXT;if(Cr===k.SHORT&&Qr)Ir=Qr.RGB16_SNORM_EXT;if(Cr===k.UNSIGNED_INT_5_9_9_9_REV)Ir=k.RGB9_E5;if(Cr===k.UNSIGNED_INT_10F_11F_11F_REV)Ir=k.R11F_G11F_B10F}if(ar===k.RGBA){let Hr=Zr?Jt:a.getTransfer(zr);if(Cr===k.FLOAT)Ir=k.RGBA32F;if(Cr===k.HALF_FLOAT)Ir=k.RGBA16F;if(Cr===k.UNSIGNED_BYTE)Ir=Hr===i?k.SRGB8_ALPHA8:k.RGBA8;if(Cr===k.UNSIGNED_SHORT&&Qr)Ir=Qr.RGBA16_EXT;if(Cr===k.SHORT&&Qr)Ir=Qr.RGBA16_SNORM_EXT;if(Cr===k.UNSIGNED_SHORT_4_4_4_4)Ir=k.RGBA4;if(Cr===k.UNSIGNED_SHORT_5_5_5_1)Ir=k.RGB5_A1}if(Ir===k.R16F||Ir===k.R32F||Ir===k.RG16F||Ir===k.RG32F||Ir===k.RGBA16F||Ir===k.RGBA32F)Te.get("EXT_color_buffer_float");return Ir}function Kn(pr,ar){let Cr;if(pr){if(ar===null||ar===x||ar===F)Cr=k.DEPTH24_STENCIL8;else if(ar===f)Cr=k.DEPTH32F_STENCIL8;else if(ar===K)Cr=k.DEPTH24_STENCIL8,s("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(ar===null||ar===x||ar===F)Cr=k.DEPTH_COMPONENT24;else if(ar===f)Cr=k.DEPTH_COMPONENT32F;else if(ar===K)Cr=k.DEPTH_COMPONENT16;return Cr}function nr(pr,ar){if(_r(pr)===!0||pr.isFramebufferTexture&&pr.minFilter!==g&&pr.minFilter!==y)return Math.log2(Math.max(ar.width,ar.height))+1;else if(pr.mipmaps.length>0)return pr.mipmaps.length;else if(pr.isCompressedTexture&&Array.isArray(pr.image))return ar.mipmaps.length;else return 1}function mr(pr){let ar=new WeakRef(pr);Oe.get(pr).__ref=ar,er.add(ar),dr.register(pr,ar,ar)}function wr(pr){let ar=Oe.get(pr).__ref;if(ar===void 0)return;er.delete(ar),dr.unregister(ar)}function br(pr){en(pr.target)}function Lr(pr){Rr(pr.target)}function en(pr){if(pr.removeEventListener("dispose",br),wr(pr),Br(pr),pr.isVideoTexture)sr.delete(pr);if(pr.isHTMLTexture)cr.delete(pr)}function Rr(pr){pr.removeEventListener("dispose",Lr),wr(pr),qr(pr)}function Dr(){for(let pr of er){let ar=pr.deref();if(ar===void 0)continue;if(ar.isRenderTarget===!0)Rr(ar);else en(ar)}er.clear(),cr.clear()}function Br(pr){let ar=Oe.get(pr);if(ar.__webglInit===void 0)return;let Cr=pr.source,Xr=tr.get(Cr);if(Xr){let zr=Xr[ar.__cacheKey];if(zr.usedTimes--,zr.usedTimes===0)Tr(pr);if(Object.keys(Xr).length===0)tr.delete(Cr)}Oe.remove(pr)}function Tr(pr){let ar=Oe.get(pr);k.deleteTexture(ar.__webglTexture);let Cr=pr.source,Xr=tr.get(Cr);delete Xr[ar.__cacheKey],It.memory.textures--}function qr(pr){let ar=Oe.get(pr);if(ar.__depthDisposeCallback)ar.__depthDisposeCallback();let Cr=pr.depthTexture;if(Cr&&Cr.renderTarget===pr)en(Cr);if(pr.isWebGLCubeRenderTarget)for(let zr=0;zr<6;zr++){if(Array.isArray(ar.__webglFramebuffer[zr]))for(let Zr=0;Zr<ar.__webglFramebuffer[zr].length;Zr++)k.deleteFramebuffer(ar.__webglFramebuffer[zr][Zr]);else k.deleteFramebuffer(ar.__webglFramebuffer[zr]);if(ar.__webglDepthbuffer)k.deleteRenderbuffer(ar.__webglDepthbuffer[zr])}else{if(Array.isArray(ar.__webglFramebuffer))for(let zr=0;zr<ar.__webglFramebuffer.length;zr++)k.deleteFramebuffer(ar.__webglFramebuffer[zr]);else k.deleteFramebuffer(ar.__webglFramebuffer);if(ar.__webglDepthbuffer)k.deleteRenderbuffer(ar.__webglDepthbuffer);if(ar.__webglMultisampledFramebuffer)k.deleteFramebuffer(ar.__webglMultisampledFramebuffer);if(ar.__webglColorRenderbuffer){for(let zr=0;zr<ar.__webglColorRenderbuffer.length;zr++)if(ar.__webglColorRenderbuffer[zr])k.deleteRenderbuffer(ar.__webglColorRenderbuffer[zr])}if(ar.__webglDepthRenderbuffer)k.deleteRenderbuffer(ar.__webglDepthRenderbuffer)}let Xr=pr.textures;for(let zr=0,Zr=Xr.length;zr<Zr;zr++){let Qr=Oe.get(Xr[zr]);if(Qr.__webglTexture)k.deleteTexture(Qr.__webglTexture),It.memory.textures--;Oe.remove(Xr[zr])}Oe.remove(pr)}let Fr=0;function Wr(){Fr=0}function ma(){return Fr}function ca(pr){Fr=pr}function Gr(){let pr=Fr;if(pr>=We.maxTextures)s("WebGLTextures: Trying to use "+(pr+1)+" texture units while this GPU supports only "+We.maxTextures);return Fr+=1,pr}function Yr(pr){let ar=[];return ar.push(pr.wrapS),ar.push(pr.wrapT),ar.push(pr.wrapR||0),ar.push(pr.magFilter),ar.push(pr.minFilter),ar.push(pr.anisotropy),ar.push(pr.internalFormat),ar.push(pr.format),ar.push(pr.type),ar.push(pr.generateMipmaps),ar.push(pr.mipmapsAutoUpdate),ar.push(pr.premultiplyAlpha),ar.push(pr.flipY),ar.push(pr.unpackAlignment),ar.push(pr.colorSpace),ar.join()}function pa(pr,ar){let Cr=Oe.get(pr);if(pr.isVideoTexture)ba(pr);if(pr.isRenderTargetTexture===!1&&pr.isExternalTexture!==!0&&pr.version>0&&Cr.__version!==pr.version){let Xr=pr.image;if(Xr===null)s("WebGLRenderer: Texture marked for update but no image data found.");else if(Xr.complete===!1)s("WebGLRenderer: Texture marked for update but image is incomplete");else{fo(Cr,pr,ar);return}}else if(pr.isExternalTexture)Cr.__webglTexture=pr.sourceTexture?pr.sourceTexture:null;se.bindTexture(k.TEXTURE_2D,Cr.__webglTexture,k.TEXTURE0+ar)}function Ta(pr,ar){let Cr=Oe.get(pr);if(pr.isRenderTargetTexture===!1&&pr.version>0&&Cr.__version!==pr.version){fo(Cr,pr,ar);return}else if(pr.isExternalTexture)Cr.__webglTexture=pr.sourceTexture?pr.sourceTexture:null;se.bindTexture(k.TEXTURE_2D_ARRAY,Cr.__webglTexture,k.TEXTURE0+ar)}function va(pr,ar){let Cr=Oe.get(pr);if(pr.isRenderTargetTexture===!1&&pr.version>0&&Cr.__version!==pr.version){fo(Cr,pr,ar);return}se.bindTexture(k.TEXTURE_3D,Cr.__webglTexture,k.TEXTURE0+ar)}function Nr(pr,ar){let Cr=Oe.get(pr);if(pr.version>0&&Cr.__version!==pr.version){bo(Cr,pr,ar);return}se.bindTexture(k.TEXTURE_CUBE_MAP,Cr.__webglTexture,k.TEXTURE0+ar)}let aa={[Ae]:k.REPEAT,[oe]:k.CLAMP_TO_EDGE,[je]:k.MIRRORED_REPEAT},na={[g]:k.NEAREST,[Ee]:k.NEAREST_MIPMAP_NEAREST,[xe]:k.NEAREST_MIPMAP_LINEAR,[y]:k.LINEAR,[Vt]:k.LINEAR_MIPMAP_NEAREST,[z]:k.LINEAR_MIPMAP_LINEAR},oa={[kn]:k.NEVER,[Qt]:k.ALWAYS,[Ct]:k.LESS,[Se]:k.LEQUAL,[Gn]:k.EQUAL,[ue]:k.GEQUAL,[He]:k.GREATER,[zn]:k.NOTEQUAL};function Fa(pr,ar){let{magFilter:Cr,minFilter:Xr}=ar;if(ar.type===f&&ar.format!==R&&ar.format!==M&&Te.has("OES_texture_float_linear")===!1){if(Cr!==g||Xr!==g&&Xr!==Ee)h("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");Cr=g,Xr=Xr!==g&&Xr!==y&&ar.mipmaps.length>0?Ee:g}if(k.texParameteri(pr,k.TEXTURE_WRAP_S,aa[ar.wrapS]),k.texParameteri(pr,k.TEXTURE_WRAP_T,aa[ar.wrapT]),pr===k.TEXTURE_3D||pr===k.TEXTURE_2D_ARRAY)k.texParameteri(pr,k.TEXTURE_WRAP_R,aa[ar.wrapR]);if(k.texParameteri(pr,k.TEXTURE_MAG_FILTER,na[Cr]),k.texParameteri(pr,k.TEXTURE_MIN_FILTER,na[Xr]),ar.compareFunction)k.texParameteri(pr,k.TEXTURE_COMPARE_MODE,k.COMPARE_REF_TO_TEXTURE),k.texParameteri(pr,k.TEXTURE_COMPARE_FUNC,oa[ar.compareFunction]);if(Te.has("EXT_texture_filter_anisotropic")===!0){if(ar.magFilter===g)return;if(ar.minFilter!==xe&&ar.minFilter!==z)return;if(ar.type===f&&Te.has("OES_texture_float_linear")===!1)return;if(ar.anisotropy>1||Oe.get(ar).__currentAnisotropy){let zr=Te.get("EXT_texture_filter_anisotropic");k.texParameterf(pr,zr.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(ar.anisotropy,We.getMaxAnisotropy())),Oe.get(ar).__currentAnisotropy=ar.anisotropy}}}function Ba(pr,ar){let Cr=!1;if(pr.__webglInit===void 0)pr.__webglInit=!0,ar.addEventListener("dispose",br),mr(ar);let Xr=ar.source,zr=tr.get(Xr);if(zr===void 0)zr={},tr.set(Xr,zr);let Zr=Yr(ar);if(Zr!==pr.__cacheKey){if(zr[Zr]===void 0)zr[Zr]={texture:k.createTexture(),usedTimes:0},It.memory.textures++,Cr=!0;zr[Zr].usedTimes++;let Qr=zr[pr.__cacheKey];if(Qr!==void 0){if(zr[pr.__cacheKey].usedTimes--,Qr.usedTimes===0)Tr(ar)}pr.__cacheKey=Zr,pr.__webglTexture=zr[Zr].texture}return Cr}function no(pr,ar,Cr){return Math.floor(Math.floor(pr/Cr)/ar)}function $a(pr,ar,Cr,Xr){let Zr=pr.updateRanges;if(Zr.length===0)se.texSubImage2D(k.TEXTURE_2D,0,0,0,ar.width,ar.height,Cr,Xr,ar.data);else{Zr.sort((Ea,gr)=>Ea.start-gr.start);let Qr=0;for(let Ea=1;Ea<Zr.length;Ea++){let gr=Zr[Qr],Or=Zr[Ea],Vr=gr.start+gr.count,Kr=no(Or.start,ar.width,4),ia=no(gr.start,ar.width,4);if(Or.start<=Vr+1&&Kr===ia&&no(Or.start+Or.count-1,ar.width,4)===Kr)gr.count=Math.max(gr.count,Or.start+Or.count-gr.start);else++Qr,Zr[Qr]=Or}Zr.length=Qr+1;let Ir=se.getParameter(k.UNPACK_ROW_LENGTH),Hr=se.getParameter(k.UNPACK_SKIP_PIXELS),$r=se.getParameter(k.UNPACK_SKIP_ROWS);se.pixelStorei(k.UNPACK_ROW_LENGTH,ar.width);for(let Ea=0,gr=Zr.length;Ea<gr;Ea++){let Or=Zr[Ea],Vr=Math.floor(Or.start/4),Kr=Math.ceil(Or.count/4),ia=Vr%ar.width,fa=Math.floor(Vr/ar.width),da=Kr,jr=1;se.pixelStorei(k.UNPACK_SKIP_PIXELS,ia),se.pixelStorei(k.UNPACK_SKIP_ROWS,fa),se.texSubImage2D(k.TEXTURE_2D,0,ia,fa,da,1,Cr,Xr,ar.data)}pr.clearUpdateRanges(),se.pixelStorei(k.UNPACK_ROW_LENGTH,Ir),se.pixelStorei(k.UNPACK_SKIP_PIXELS,Hr),se.pixelStorei(k.UNPACK_SKIP_ROWS,$r)}}function fo(pr,ar,Cr){let Xr=k.TEXTURE_2D;if(ar.isDataArrayTexture||ar.isCompressedArrayTexture)Xr=k.TEXTURE_2D_ARRAY;if(ar.isData3DTexture)Xr=k.TEXTURE_3D;let zr=Ba(pr,ar),Zr=ar.source;se.bindTexture(Xr,pr.__webglTexture,k.TEXTURE0+Cr);let Qr=Oe.get(Zr);if(Zr.version!==Qr.__version||zr===!0){if(se.activeTexture(k.TEXTURE0+Cr),(typeof ImageBitmap<"u"&&ar.image instanceof ImageBitmap)===!1){let jr=a.getPrimaries(a.workingColorSpace),wa=ar.colorSpace===Z?null:a.getPrimaries(ar.colorSpace),_a=ar.colorSpace===Z||jr===wa?k.NONE:k.BROWSER_DEFAULT_WEBGL;se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ar.flipY),se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ar.premultiplyAlpha),se.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,_a)}se.pixelStorei(k.UNPACK_ALIGNMENT,ar.unpackAlignment);let Hr=hr(ar.image,!1,We.maxTextureSize);Hr=Ra(ar,Hr);let $r=Rt.convert(ar.format,ar.colorSpace),Ea=Rt.convert(ar.type),gr=Sr(ar.internalFormat,$r,Ea,ar.normalized,ar.colorSpace,ar.isVideoTexture);Fa(Xr,ar);let Or,Vr=ar.mipmaps,Kr=ar.isVideoTexture!==!0,ia=Qr.__version===void 0||zr===!0,fa=Zr.dataReady,da=nr(ar,Hr);if(ar.isDepthTexture){if(gr=Kn(ar.format===M,ar.type),ia)if(Kr)se.texStorage2D(k.TEXTURE_2D,1,gr,Hr.width,Hr.height);else se.texImage2D(k.TEXTURE_2D,0,gr,Hr.width,Hr.height,0,$r,Ea,null)}else if(ar.isDataTexture)if(Vr.length>0){if(Kr&&ia)se.texStorage2D(k.TEXTURE_2D,da,gr,Vr[0].width,Vr[0].height);for(let jr=0,wa=Vr.length;jr<wa;jr++)if(Or=Vr[jr],Kr){if(fa)se.texSubImage2D(k.TEXTURE_2D,jr,0,0,Or.width,Or.height,$r,Ea,Or.data)}else se.texImage2D(k.TEXTURE_2D,jr,gr,Or.width,Or.height,0,$r,Ea,Or.data);ar.generateMipmaps=!1}else if(Kr){if(ia)se.texStorage2D(k.TEXTURE_2D,da,gr,Hr.width,Hr.height);if(fa)$a(ar,Hr,$r,Ea)}else se.texImage2D(k.TEXTURE_2D,0,gr,Hr.width,Hr.height,0,$r,Ea,Hr.data);else if(ar.isCompressedTexture)if(ar.isCompressedArrayTexture){if(Kr&&ia)se.texStorage3D(k.TEXTURE_2D_ARRAY,da,gr,Vr[0].width,Vr[0].height,Hr.depth);for(let jr=0,wa=Vr.length;jr<wa;jr++)if(Or=Vr[jr],ar.format!==E)if($r!==null)if(Kr){if(fa)if(ar.layerUpdates.size>0){let _a=kt(Or.width,Or.height,ar.format,ar.type);for(let sa of ar.layerUpdates){let ya=Or.data.subarray(sa*_a/Or.data.BYTES_PER_ELEMENT,(sa+1)*_a/Or.data.BYTES_PER_ELEMENT);se.compressedTexSubImage3D(k.TEXTURE_2D_ARRAY,jr,0,0,sa,Or.width,Or.height,1,$r,ya)}}else se.compressedTexSubImage3D(k.TEXTURE_2D_ARRAY,jr,0,0,0,Or.width,Or.height,Hr.depth,$r,Or.data)}else se.compressedTexImage3D(k.TEXTURE_2D_ARRAY,jr,gr,Or.width,Or.height,Hr.depth,0,Or.data,0,0);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Kr){if(fa)se.texSubImage3D(k.TEXTURE_2D_ARRAY,jr,0,0,0,Or.width,Or.height,Hr.depth,$r,Ea,Or.data)}else se.texImage3D(k.TEXTURE_2D_ARRAY,jr,gr,Or.width,Or.height,Hr.depth,0,$r,Ea,Or.data);if(ar.layerUpdates.size>0)ar.clearLayerUpdates()}else{if(Kr&&ia)se.texStorage2D(k.TEXTURE_2D,da,gr,Vr[0].width,Vr[0].height);for(let jr=0,wa=Vr.length;jr<wa;jr++)if(Or=Vr[jr],ar.format!==E)if($r!==null)if(Kr){if(fa)se.compressedTexSubImage2D(k.TEXTURE_2D,jr,0,0,Or.width,Or.height,$r,Or.data)}else se.compressedTexImage2D(k.TEXTURE_2D,jr,gr,Or.width,Or.height,0,Or.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Kr){if(fa)se.texSubImage2D(k.TEXTURE_2D,jr,0,0,Or.width,Or.height,$r,Ea,Or.data)}else se.texImage2D(k.TEXTURE_2D,jr,gr,Or.width,Or.height,0,$r,Ea,Or.data)}else if(ar.isDataArrayTexture)if(Kr){if(ia)se.texStorage3D(k.TEXTURE_2D_ARRAY,da,gr,Hr.width,Hr.height,Hr.depth);if(fa)if(ar.layerUpdates.size>0){let jr=kt(Hr.width,Hr.height,ar.format,ar.type);for(let wa of ar.layerUpdates){let _a=Hr.data.subarray(wa*jr/Hr.data.BYTES_PER_ELEMENT,(wa+1)*jr/Hr.data.BYTES_PER_ELEMENT);se.texSubImage3D(k.TEXTURE_2D_ARRAY,0,0,0,wa,Hr.width,Hr.height,1,$r,Ea,_a)}ar.clearLayerUpdates()}else se.texSubImage3D(k.TEXTURE_2D_ARRAY,0,0,0,0,Hr.width,Hr.height,Hr.depth,$r,Ea,Hr.data)}else se.texImage3D(k.TEXTURE_2D_ARRAY,0,gr,Hr.width,Hr.height,Hr.depth,0,$r,Ea,Hr.data);else if(ar.isData3DTexture)if(Kr){if(ia)se.texStorage3D(k.TEXTURE_3D,da,gr,Hr.width,Hr.height,Hr.depth);if(fa)se.texSubImage3D(k.TEXTURE_3D,0,0,0,0,Hr.width,Hr.height,Hr.depth,$r,Ea,Hr.data)}else se.texImage3D(k.TEXTURE_3D,0,gr,Hr.width,Hr.height,Hr.depth,0,$r,Ea,Hr.data);else if(ar.isFramebufferTexture){if(ia)if(Kr)se.texStorage2D(k.TEXTURE_2D,da,gr,Hr.width,Hr.height);else{let jr=Hr.width,wa=Hr.height;for(let _a=0;_a<da;_a++)se.texImage2D(k.TEXTURE_2D,_a,gr,jr,wa,0,$r,Ea,null),jr>>=1,wa>>=1}}else if(ar.isHTMLTexture){if(typeof k.texElementSubImage2D==="function"){let jr=k.canvas;if(jr.getAttribute("content")!=="drawable")jr.setAttribute("content","drawable");if(!Hr.hasAttribute("drawable"))Hr.setAttribute("drawable","");if(Hr.parentNode!==jr){jr.appendChild(Hr),cr.add(ar),jr.onpaint=(ya)=>{let co=ya.changedElements;for(let Go of cr)if(co.includes(Go.image))Go.needsUpdate=!0},jr.requestPaint();return}let wa;try{wa=jr.getElementImageDefaultSize(Hr)}catch(ya){if(ya.name!=="InvalidStateError")throw ya;jr.requestPaint();return}let _a=Math.ceil(wa.width),sa=Math.ceil(wa.height);if(_a===0||sa===0)return;if(ia||pr.__width!==_a||pr.__height!==sa)se.texImage2D(k.TEXTURE_2D,0,k.RGBA8,_a,sa,0,k.RGBA,k.UNSIGNED_BYTE,null),pr.__width=_a,pr.__height=sa;k.texElementSubImage2D(k.TEXTURE_2D,0,0,0,Hr,{width:_a,height:sa}),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MIN_FILTER,k.LINEAR),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_S,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE)}}else if(Vr.length>0){if(Kr&&ia){let jr=Ro(Vr[0]);se.texStorage2D(k.TEXTURE_2D,da,gr,jr.width,jr.height)}for(let jr=0,wa=Vr.length;jr<wa;jr++)if(Or=Vr[jr],Kr){if(fa)se.texSubImage2D(k.TEXTURE_2D,jr,0,0,$r,Ea,Or)}else se.texImage2D(k.TEXTURE_2D,jr,gr,$r,Ea,Or);ar.generateMipmaps=!1}else if(Kr){if(ia){let jr=Ro(Hr);se.texStorage2D(k.TEXTURE_2D,da,gr,jr.width,jr.height)}if(fa)se.texSubImage2D(k.TEXTURE_2D,0,0,0,$r,Ea,Hr)}else se.texImage2D(k.TEXTURE_2D,0,gr,$r,Ea,Hr);if(_r(ar)&&ar.mipmapsAutoUpdate===!0)xr(Xr);if(Qr.__version=Zr.version,ar.onUpdate)ar.onUpdate(ar)}pr.__version=ar.version}function bo(pr,ar,Cr){if(ar.image.length!==6)return;let Xr=Ba(pr,ar),zr=ar.source;se.bindTexture(k.TEXTURE_CUBE_MAP,pr.__webglTexture,k.TEXTURE0+Cr);let Zr=Oe.get(zr);if(zr.version!==Zr.__version||Xr===!0){se.activeTexture(k.TEXTURE0+Cr);let Qr=a.getPrimaries(a.workingColorSpace),Ir=ar.colorSpace===Z?null:a.getPrimaries(ar.colorSpace),Hr=ar.colorSpace===Z||Qr===Ir?k.NONE:k.BROWSER_DEFAULT_WEBGL;se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ar.flipY),se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ar.premultiplyAlpha),se.pixelStorei(k.UNPACK_ALIGNMENT,ar.unpackAlignment),se.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,Hr);let $r=ar.isCompressedTexture||ar.image[0].isCompressedTexture,Ea=ar.image[0]&&ar.image[0].isDataTexture,gr=[];for(let sa=0;sa<6;sa++){if(!$r&&!Ea)gr[sa]=hr(ar.image[sa],!0,We.maxCubemapSize);else gr[sa]=Ea?ar.image[sa].image:ar.image[sa];gr[sa]=Ra(ar,gr[sa])}let Or=gr[0],Vr=Rt.convert(ar.format,ar.colorSpace),Kr=Rt.convert(ar.type),ia=Sr(ar.internalFormat,Vr,Kr,ar.normalized,ar.colorSpace),fa=ar.isVideoTexture!==!0,da=Zr.__version===void 0||Xr===!0,jr=zr.dataReady,wa=nr(ar,Or);Fa(k.TEXTURE_CUBE_MAP,ar);let _a;if(ar.isDepthTexture){if(ia=Kn(ar.format===M,ar.type),da)if(fa)se.texStorage2D(k.TEXTURE_CUBE_MAP,1,ia,Or.width,Or.height);else for(let sa=0;sa<6;sa++)se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,0,ia,Or.width,Or.height,0,Vr,Kr,null)}else if($r){if(fa&&da)se.texStorage2D(k.TEXTURE_CUBE_MAP,wa,ia,Or.width,Or.height);for(let sa=0;sa<6;sa++){_a=gr[sa].mipmaps;for(let ya=0;ya<_a.length;ya++){let co=_a[ya];if(ar.format!==E)if(Vr!==null)if(fa){if(jr)se.compressedTexSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,ya,0,0,co.width,co.height,Vr,co.data)}else se.compressedTexImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,ya,ia,co.width,co.height,0,co.data);else s("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(fa){if(jr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,ya,0,0,co.width,co.height,Vr,Kr,co.data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,ya,ia,co.width,co.height,0,Vr,Kr,co.data)}}}else{if(_a=ar.mipmaps,fa&&da){if(_a.length>0)wa++;let sa=Ro(gr[0]);se.texStorage2D(k.TEXTURE_CUBE_MAP,wa,ia,sa.width,sa.height)}for(let sa=0;sa<6;sa++)if(Ea){if(fa){if(jr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,0,0,0,gr[sa].width,gr[sa].height,Vr,Kr,gr[sa].data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,0,ia,gr[sa].width,gr[sa].height,0,Vr,Kr,gr[sa].data);for(let ya=0;ya<_a.length;ya++){let Go=_a[ya].image[sa].image;if(fa){if(jr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,ya+1,0,0,Go.width,Go.height,Vr,Kr,Go.data)}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,ya+1,ia,Go.width,Go.height,0,Vr,Kr,Go.data)}}else{if(fa){if(jr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,0,0,0,Vr,Kr,gr[sa])}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,0,ia,Vr,Kr,gr[sa]);for(let ya=0;ya<_a.length;ya++){let co=_a[ya];if(fa){if(jr)se.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,ya+1,0,0,Vr,Kr,co.image[sa])}else se.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+sa,ya+1,ia,Vr,Kr,co.image[sa])}}}if(_r(ar)&&ar.mipmapsAutoUpdate===!0)xr(k.TEXTURE_CUBE_MAP);if(Zr.__version=zr.version,ar.onUpdate)ar.onUpdate(ar)}pr.__version=ar.version}function eo(pr,ar,Cr,Xr,zr,Zr){let Qr=Rt.convert(Cr.format,Cr.colorSpace),Ir=Rt.convert(Cr.type),Hr=Sr(Cr.internalFormat,Qr,Ir,Cr.normalized,Cr.colorSpace),$r=Oe.get(ar),Ea=Oe.get(Cr);if(Ea.__renderTarget=ar,!$r.__hasExternalTextures){let gr=Math.max(1,ar.width>>Zr),Or=Math.max(1,ar.height>>Zr);if(zr===k.TEXTURE_3D||zr===k.TEXTURE_2D_ARRAY)se.texImage3D(zr,Zr,Hr,gr,Or,ar.depth,0,Qr,Ir,null);else se.texImage2D(zr,Zr,Hr,gr,Or,0,Qr,Ir,null)}if(se.bindFramebuffer(k.FRAMEBUFFER,pr),Ka(ar))Vn.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,Xr,zr,Ea.__webglTexture,0,ta(ar));else if(zr===k.TEXTURE_2D||zr>=k.TEXTURE_CUBE_MAP_POSITIVE_X&&zr<=k.TEXTURE_CUBE_MAP_NEGATIVE_Z)k.framebufferTexture2D(k.FRAMEBUFFER,Xr,zr,Ea.__webglTexture,Zr);se.bindFramebuffer(k.FRAMEBUFFER,null)}function uo(pr,ar,Cr){if(k.bindRenderbuffer(k.RENDERBUFFER,pr),ar.depthBuffer){let Xr=ar.depthTexture,zr=Xr&&Xr.isDepthTexture?Xr.type:null,Zr=Kn(ar.stencilBuffer,zr),Qr=ar.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;if(Ka(ar))Vn.renderbufferStorageMultisampleEXT(k.RENDERBUFFER,ta(ar),Zr,ar.width,ar.height);else if(Cr)k.renderbufferStorageMultisample(k.RENDERBUFFER,ta(ar),Zr,ar.width,ar.height);else k.renderbufferStorage(k.RENDERBUFFER,Zr,ar.width,ar.height);k.framebufferRenderbuffer(k.FRAMEBUFFER,Qr,k.RENDERBUFFER,pr)}else{let Xr=ar.textures;for(let zr=0;zr<Xr.length;zr++){let Zr=Xr[zr],Qr=Rt.convert(Zr.format,Zr.colorSpace),Ir=Rt.convert(Zr.type),Hr=Sr(Zr.internalFormat,Qr,Ir,Zr.normalized,Zr.colorSpace);if(Ka(ar))Vn.renderbufferStorageMultisampleEXT(k.RENDERBUFFER,ta(ar),Hr,ar.width,ar.height);else if(Cr)k.renderbufferStorageMultisample(k.RENDERBUFFER,ta(ar),Hr,ar.width,ar.height);else k.renderbufferStorage(k.RENDERBUFFER,Hr,ar.width,ar.height)}}k.bindRenderbuffer(k.RENDERBUFFER,null)}function Ao(pr,ar,Cr){let Xr=ar.isWebGLCubeRenderTarget===!0;if(se.bindFramebuffer(k.FRAMEBUFFER,pr),!(ar.depthTexture&&ar.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let zr=Oe.get(ar.depthTexture);zr.__renderTarget=ar;let Zr=Xr?ar.depthTexture.image[0]:ar.depthTexture.image;if(!zr.__webglTexture||Zr.width!==ar.width||Zr.height!==ar.height)Zr.width=ar.width,Zr.height=ar.height,ar.depthTexture.needsUpdate=!0;if(Xr)Nr(ar.depthTexture,0);else pa(ar.depthTexture,0);let Qr=zr.__webglTexture,Ir=ta(ar),Hr=Xr?k.TEXTURE_CUBE_MAP_POSITIVE_X+Cr:k.TEXTURE_2D,$r=ar.depthTexture.format===M?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;if(ar.depthTexture.format===R)if(Ka(ar))Vn.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,$r,Hr,Qr,0,Ir);else k.framebufferTexture2D(k.FRAMEBUFFER,$r,Hr,Qr,0);else if(ar.depthTexture.format===M)if(Ka(ar))Vn.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,$r,Hr,Qr,0,Ir);else k.framebufferTexture2D(k.FRAMEBUFFER,$r,Hr,Qr,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mo(pr){let ar=Oe.get(pr),Cr=pr.isWebGLCubeRenderTarget===!0;if(ar.__boundDepthTexture!==pr.depthTexture){let Xr=pr.depthTexture;if(ar.__depthDisposeCallback)ar.__depthDisposeCallback();if(Xr){let zr=()=>{delete ar.__boundDepthTexture,delete ar.__depthDisposeCallback,Xr.removeEventListener("dispose",zr)};Xr.addEventListener("dispose",zr),ar.__depthDisposeCallback=zr}ar.__boundDepthTexture=Xr}if(pr.depthTexture&&!ar.__autoAllocateDepthBuffer)if(Cr)for(let Xr=0;Xr<6;Xr++)Ao(ar.__webglFramebuffer[Xr],pr,Xr);else if(pr.texture.mipmaps.length>0)Ao(ar.__webglFramebuffer[0],pr,0);else Ao(ar.__webglFramebuffer,pr,0);else if(Cr){ar.__webglDepthbuffer=[];for(let Xr=0;Xr<6;Xr++)if(se.bindFramebuffer(k.FRAMEBUFFER,ar.__webglFramebuffer[Xr]),ar.__webglDepthbuffer[Xr]===void 0)ar.__webglDepthbuffer[Xr]=k.createRenderbuffer(),uo(ar.__webglDepthbuffer[Xr],pr,!1);else{let zr=pr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,Zr=ar.__webglDepthbuffer[Xr];k.bindRenderbuffer(k.RENDERBUFFER,Zr),k.framebufferRenderbuffer(k.FRAMEBUFFER,zr,k.RENDERBUFFER,Zr)}}else{if(pr.texture.mipmaps.length>0)se.bindFramebuffer(k.FRAMEBUFFER,ar.__webglFramebuffer[0]);else se.bindFramebuffer(k.FRAMEBUFFER,ar.__webglFramebuffer);if(ar.__webglDepthbuffer===void 0)ar.__webglDepthbuffer=k.createRenderbuffer(),uo(ar.__webglDepthbuffer,pr,!1);else{let zr=pr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,Zr=ar.__webglDepthbuffer;k.bindRenderbuffer(k.RENDERBUFFER,Zr),k.framebufferRenderbuffer(k.FRAMEBUFFER,zr,k.RENDERBUFFER,Zr)}}se.bindFramebuffer(k.FRAMEBUFFER,null)}function yo(pr,ar,Cr){let Xr=Oe.get(pr);if(ar!==void 0)eo(Xr.__webglFramebuffer,pr,pr.texture,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,0);if(Cr!==void 0)mo(pr)}function Mr(pr){let ar=pr.texture,Cr=Oe.get(pr),Xr=Oe.get(ar);pr.addEventListener("dispose",Lr),mr(pr);let zr=pr.textures,Zr=pr.isWebGLCubeRenderTarget===!0,Qr=zr.length>1;if(!Qr){if(Xr.__webglTexture===void 0)Xr.__webglTexture=k.createTexture();Xr.__version=ar.version,It.memory.textures++}if(Zr){Cr.__webglFramebuffer=[];for(let Ir=0;Ir<6;Ir++)if(ar.mipmaps.length>0){Cr.__webglFramebuffer[Ir]=[];for(let Hr=0;Hr<ar.mipmaps.length;Hr++)Cr.__webglFramebuffer[Ir][Hr]=k.createFramebuffer()}else Cr.__webglFramebuffer[Ir]=k.createFramebuffer()}else{if(ar.mipmaps.length>0){Cr.__webglFramebuffer=[];for(let Ir=0;Ir<ar.mipmaps.length;Ir++)Cr.__webglFramebuffer[Ir]=k.createFramebuffer()}else Cr.__webglFramebuffer=k.createFramebuffer();if(Qr)for(let Ir=0,Hr=zr.length;Ir<Hr;Ir++){let $r=Oe.get(zr[Ir]);if($r.__webglTexture===void 0)$r.__webglTexture=k.createTexture(),It.memory.textures++}if(pr.samples>0&&Ka(pr)===!1){Cr.__webglMultisampledFramebuffer=k.createFramebuffer(),Cr.__webglColorRenderbuffer=[],se.bindFramebuffer(k.FRAMEBUFFER,Cr.__webglMultisampledFramebuffer);for(let Ir=0;Ir<zr.length;Ir++){let Hr=zr[Ir];Cr.__webglColorRenderbuffer[Ir]=k.createRenderbuffer(),k.bindRenderbuffer(k.RENDERBUFFER,Cr.__webglColorRenderbuffer[Ir]);let $r=Rt.convert(Hr.format,Hr.colorSpace),Ea=Rt.convert(Hr.type),gr=Sr(Hr.internalFormat,$r,Ea,Hr.normalized,Hr.colorSpace,pr.isXRRenderTarget===!0),Or=ta(pr);k.renderbufferStorageMultisample(k.RENDERBUFFER,Or,gr,pr.width,pr.height),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ir,k.RENDERBUFFER,Cr.__webglColorRenderbuffer[Ir])}if(k.bindRenderbuffer(k.RENDERBUFFER,null),pr.depthBuffer)Cr.__webglDepthRenderbuffer=k.createRenderbuffer(),uo(Cr.__webglDepthRenderbuffer,pr,!0);se.bindFramebuffer(k.FRAMEBUFFER,null)}}if(Zr){se.bindTexture(k.TEXTURE_CUBE_MAP,Xr.__webglTexture),Fa(k.TEXTURE_CUBE_MAP,ar);for(let Ir=0;Ir<6;Ir++)if(ar.mipmaps.length>0)for(let Hr=0;Hr<ar.mipmaps.length;Hr++)eo(Cr.__webglFramebuffer[Ir][Hr],pr,ar,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Ir,Hr);else eo(Cr.__webglFramebuffer[Ir],pr,ar,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Ir,0);if(_r(ar))xr(k.TEXTURE_CUBE_MAP);else if(ar.mipmaps.length>0)k.texParameteri(k.TEXTURE_CUBE_MAP,k.TEXTURE_MAX_LEVEL,ar.mipmaps.length-1);se.unbindTexture()}else if(Qr){for(let Ir=0,Hr=zr.length;Ir<Hr;Ir++){let $r=zr[Ir],Ea=Oe.get($r),gr=k.TEXTURE_2D;if(pr.isWebGL3DRenderTarget||pr.isWebGLArrayRenderTarget)gr=pr.isWebGL3DRenderTarget?k.TEXTURE_3D:k.TEXTURE_2D_ARRAY;if(se.bindTexture(gr,Ea.__webglTexture),Fa(gr,$r),eo(Cr.__webglFramebuffer,pr,$r,k.COLOR_ATTACHMENT0+Ir,gr,0),_r($r))xr(gr)}se.unbindTexture()}else{let Ir=k.TEXTURE_2D;if(pr.isWebGL3DRenderTarget||pr.isWebGLArrayRenderTarget)Ir=pr.isWebGL3DRenderTarget?k.TEXTURE_3D:k.TEXTURE_2D_ARRAY;if(se.bindTexture(Ir,Xr.__webglTexture),Fa(Ir,ar),ar.mipmaps.length>0)for(let Hr=0;Hr<ar.mipmaps.length;Hr++)eo(Cr.__webglFramebuffer[Hr],pr,ar,k.COLOR_ATTACHMENT0,Ir,Hr);else eo(Cr.__webglFramebuffer,pr,ar,k.COLOR_ATTACHMENT0,Ir,0);if(_r(ar))xr(Ir);else if(ar.mipmaps.length>0)k.texParameteri(Ir,k.TEXTURE_MAX_LEVEL,ar.mipmaps.length-1);se.unbindTexture()}if(pr.depthBuffer)mo(pr)}function Ko(pr){let ar=pr.textures;for(let Cr=0,Xr=ar.length;Cr<Xr;Cr++){let zr=ar[Cr];if(_r(zr)&&zr.mipmapsAutoUpdate===!0){let Zr=vr(pr),Qr=Oe.get(zr).__webglTexture;se.bindTexture(Zr,Qr),xr(Zr),se.unbindTexture()}}}let Xa=[];function vo(pr){if(pr.samples>0){if(Ka(pr)===!1){let{textures:ar,width:Cr,height:Xr}=pr,zr=k.COLOR_BUFFER_BIT,Zr=pr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,Qr=Oe.get(pr),Ir=ar.length>1;if(Ir)for(let $r=0;$r<ar.length;$r++)se.bindFramebuffer(k.FRAMEBUFFER,Qr.__webglMultisampledFramebuffer),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+$r,k.RENDERBUFFER,null),se.bindFramebuffer(k.FRAMEBUFFER,Qr.__webglFramebuffer),k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0+$r,k.TEXTURE_2D,null,0);if(se.bindFramebuffer(k.READ_FRAMEBUFFER,Qr.__webglMultisampledFramebuffer),pr.texture.mipmaps.length>0)se.bindFramebuffer(k.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer[0]);else se.bindFramebuffer(k.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let $r=0;$r<ar.length;$r++){if(pr.resolveDepthBuffer){if(pr.depthBuffer)zr|=k.DEPTH_BUFFER_BIT;if(pr.stencilBuffer&&pr.resolveStencilBuffer)zr|=k.STENCIL_BUFFER_BIT}if(Ir){k.framebufferRenderbuffer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.RENDERBUFFER,Qr.__webglColorRenderbuffer[$r]);let Ea=Oe.get(ar[$r]).__webglTexture;k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ea,0)}if(k.blitFramebuffer(0,0,Cr,Xr,0,0,Cr,Xr,zr,k.NEAREST),fr===!0){if(Xa.length=0,Xa.push(k.COLOR_ATTACHMENT0+$r),pr.depthBuffer&&pr.storeMultisampledDepthBuffer===!1)Xa.push(Zr);k.invalidateFramebuffer(k.READ_FRAMEBUFFER,Xa)}}if(se.bindFramebuffer(k.READ_FRAMEBUFFER,null),se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null),Ir)for(let $r=0;$r<ar.length;$r++){se.bindFramebuffer(k.FRAMEBUFFER,Qr.__webglMultisampledFramebuffer),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+$r,k.RENDERBUFFER,Qr.__webglColorRenderbuffer[$r]);let Ea=Oe.get(ar[$r]).__webglTexture;se.bindFramebuffer(k.FRAMEBUFFER,Qr.__webglFramebuffer),k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0+$r,k.TEXTURE_2D,Ea,0)}se.bindFramebuffer(k.DRAW_FRAMEBUFFER,Qr.__webglMultisampledFramebuffer)}else if(pr.depthBuffer&&pr.storeMultisampledDepthBuffer===!1&&fr){let ar=pr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;k.invalidateFramebuffer(k.DRAW_FRAMEBUFFER,[ar])}}}function ta(pr){return Math.min(We.maxSamples,pr.samples)}function Ka(pr){let ar=Oe.get(pr);return pr.samples>0&&Te.has("WEBGL_multisampled_render_to_texture")===!0&&ar.__useRenderToTexture!==!1}function ba(pr){let ar=It.render.frame;if(sr.get(pr)!==ar)sr.set(pr,ar),pr.update()}function Ra(pr,ar){let{colorSpace:Cr,format:Xr,type:zr}=pr;if(pr.isCompressedTexture===!0||pr.isVideoTexture===!0)return ar;if(Cr!==jt&&Cr!==Z)if(a.getTransfer(Cr)===i){if(Xr!==E||zr!==v)s("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t("WebGLTextures: Unsupported texture color space:",Cr);return ar}function Ro(pr){if(typeof HTMLImageElement<"u"&&pr instanceof HTMLImageElement)rr.width=pr.naturalWidth||pr.width,rr.height=pr.naturalHeight||pr.height;else if(typeof VideoFrame<"u"&&pr instanceof VideoFrame)rr.width=pr.displayWidth,rr.height=pr.displayHeight;else rr.width=pr.width,rr.height=pr.height;return rr}this.allocateTextureUnit=Gr,this.resetTextureUnits=Wr,this.getTextureUnits=ma,this.setTextureUnits=ca,this.setTexture2D=pa,this.setTexture2DArray=Ta,this.setTexture3D=va,this.setTextureCube=Nr,this.rebindTextures=yo,this.setupRenderTarget=Mr,this.updateRenderTargetMipmap=Ko,this.updateMultisampleRenderTarget=vo,this.setupDepthRenderbuffer=mo,this.setupFrameBufferTexture=eo,this.useMultisampledRTT=Ka,this.dispose=Dr}function ig(k,Te){function se(Oe,We=Z){let Rt,It=a.getTransfer(We);if(Oe===v)return k.UNSIGNED_BYTE;if(Oe===Ht)return k.UNSIGNED_SHORT_4_4_4_4;if(Oe===Wt)return k.UNSIGNED_SHORT_5_5_5_1;if(Oe===qt)return k.UNSIGNED_INT_5_9_9_9_REV;if(Oe===$t)return k.UNSIGNED_INT_10F_11F_11F_REV;if(Oe===Ce)return k.BYTE;if(Oe===le)return k.SHORT;if(Oe===K)return k.UNSIGNED_SHORT;if(Oe===C)return k.INT;if(Oe===x)return k.UNSIGNED_INT;if(Oe===f)return k.FLOAT;if(Oe===b)return k.HALF_FLOAT;if(Oe===Je)return k.ALPHA;if(Oe===Re)return k.RGB;if(Oe===E)return k.RGBA;if(Oe===R)return k.DEPTH_COMPONENT;if(Oe===M)return k.DEPTH_STENCIL;if(Oe===Ne)return k.RED;if(Oe===_e)return k.RED_INTEGER;if(Oe===P)return k.RG;if(Oe===ye)return k.RG_INTEGER;if(Oe===Qe)return k.RGBA_INTEGER;if(Oe===Pe||Oe===Le||Oe===De||Oe===Fe)if(It===i)if(Rt=Te.get("WEBGL_compressed_texture_s3tc_srgb"),Rt!==null){if(Oe===Pe)return Rt.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Oe===Le)return Rt.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Oe===De)return Rt.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Oe===Fe)return Rt.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Rt=Te.get("WEBGL_compressed_texture_s3tc"),Rt!==null){if(Oe===Pe)return Rt.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Oe===Le)return Rt.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Oe===De)return Rt.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Oe===Fe)return Rt.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Oe===Xt||Oe===Yt||Oe===Kt||Oe===Zt)if(Rt=Te.get("WEBGL_compressed_texture_pvrtc"),Rt!==null){if(Oe===Xt)return Rt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Oe===Yt)return Rt.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Oe===Kt)return Rt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Oe===Zt)return Rt.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Oe===et||Oe===tt||Oe===nt||Oe===st||Oe===rt||Oe===be||Oe===it)if(Rt=Te.get("WEBGL_compressed_texture_etc"),Rt!==null){if(Oe===et||Oe===tt)return It===i?Rt.COMPRESSED_SRGB8_ETC2:Rt.COMPRESSED_RGB8_ETC2;if(Oe===nt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Rt.COMPRESSED_RGBA8_ETC2_EAC;if(Oe===st)return Rt.COMPRESSED_R11_EAC;if(Oe===rt)return Rt.COMPRESSED_SIGNED_R11_EAC;if(Oe===be)return Rt.COMPRESSED_RG11_EAC;if(Oe===it)return Rt.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Oe===at||Oe===ot||Oe===lt||Oe===ut||Oe===ct||Oe===dt||Oe===ht||Oe===ft||Oe===pt||Oe===mt||Oe===gt||Oe===xt||Oe===_t||Oe===yt)if(Rt=Te.get("WEBGL_compressed_texture_astc"),Rt!==null){if(Oe===at)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Rt.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Oe===ot)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Rt.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Oe===lt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Rt.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Oe===ut)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Rt.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Oe===ct)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Rt.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Oe===dt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Rt.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Oe===ht)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Rt.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Oe===ft)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Rt.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Oe===pt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Rt.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Oe===mt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Rt.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Oe===gt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Rt.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Oe===xt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Rt.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Oe===_t)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Rt.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Oe===yt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Rt.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Oe===bt||Oe===vt||Oe===St)if(Rt=Te.get("EXT_texture_compression_bptc"),Rt!==null){if(Oe===bt)return It===i?Rt.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Rt.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Oe===vt)return Rt.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Oe===St)return Rt.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Oe===Tt||Oe===Mt||Oe===ve||Oe===wt)if(Rt=Te.get("EXT_texture_compression_rgtc"),Rt!==null){if(Oe===Tt)return Rt.COMPRESSED_RED_RGTC1_EXT;if(Oe===Mt)return Rt.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Oe===ve)return Rt.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Oe===wt)return Rt.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Oe===F)return k.UNSIGNED_INT_24_8;return k[Oe]!==void 0?k[Oe]:null}return{convert:se}}var sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`;class Xu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(k,Te){if(this.texture===null){let se=new _s(k.texture);if(k.depthNear!==Te.depthNear||k.depthFar!==Te.depthFar)this.depthNear=k.depthNear,this.depthFar=k.depthFar;this.texture=se}}getMesh(k){if(this.texture!==null){if(this.mesh===null){let Te=k.cameras[0].viewport,se=new $e({vertexShader:sg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Te.z},depthHeight:{value:Te.w}}});this.mesh=new d(new he(20,20),se)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qu extends W{constructor(k,Te){super();let se=this,Oe=null,We=1,Rt=null,It="local-floor",Vn=1,fr=null,rr=null,sr=null,cr=null,ur=null,tr=null,er=typeof XRWebGLBinding<"u",dr=new Xu,Qn={},$n=Te.getContextAttributes(),hr=null,_r=null,xr=[],vr=[],Sr=new n,Kn=null,nr=null,mr=new D;mr.viewport=new u;let wr=new D;wr.viewport=new u;let br=[mr,wr],Lr=new Zn,en=null,Rr=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Gr){let Yr=xr[Gr];if(Yr===void 0)Yr=new Pt,xr[Gr]=Yr;return Yr.getTargetRaySpace()},this.getControllerGrip=function(Gr){let Yr=xr[Gr];if(Yr===void 0)Yr=new Pt,xr[Gr]=Yr;return Yr.getGripSpace()},this.getHand=function(Gr){let Yr=xr[Gr];if(Yr===void 0)Yr=new Pt,xr[Gr]=Yr;return Yr.getHandSpace()};function Dr(Gr){let Yr=vr.indexOf(Gr.inputSource);if(Yr===-1)return;let pa=xr[Yr];if(pa!==void 0)pa.update(Gr.inputSource,Gr.frame,fr||Rt),pa.dispatchEvent({type:Gr.type,data:Gr.inputSource})}function Br(){Oe.removeEventListener("select",Dr),Oe.removeEventListener("selectstart",Dr),Oe.removeEventListener("selectend",Dr),Oe.removeEventListener("squeeze",Dr),Oe.removeEventListener("squeezestart",Dr),Oe.removeEventListener("squeezeend",Dr),Oe.removeEventListener("end",Br),Oe.removeEventListener("inputsourceschange",Tr);for(let Gr=0;Gr<xr.length;Gr++){let Yr=vr[Gr];if(Yr===null)continue;vr[Gr]=null,xr[Gr].disconnect(Yr)}en=null,Rr=null,dr.reset();for(let Gr in Qn)delete Qn[Gr];if(k.setRenderTarget(hr),ur=null,cr=null,sr=null,Oe=null,_r=null,ca.stop(),se.isPresenting=!1,k.setPixelRatio(Kn),k.setSize(Sr.width,Sr.height,!1),nr!==null){let Gr=nr.camera;Gr.fov=nr.fov,Gr.zoom=nr.zoom,Gr.updateProjectionMatrix(),nr=null}se.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Gr){if(We=Gr,se.isPresenting===!0)s("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Gr){if(It=Gr,se.isPresenting===!0)s("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return fr||Rt},this.setReferenceSpace=function(Gr){fr=Gr},this.getBaseLayer=function(){return cr!==null?cr:ur},this.getBinding=function(){if(sr===null&&er)sr=new XRWebGLBinding(Oe,Te);return sr},this.getFrame=function(){return tr},this.getSession=function(){return Oe},this.setSession=async function(Gr){if(Oe=Gr,Oe!==null){if(hr=k.getRenderTarget(),Oe.addEventListener("select",Dr),Oe.addEventListener("selectstart",Dr),Oe.addEventListener("selectend",Dr),Oe.addEventListener("squeeze",Dr),Oe.addEventListener("squeezestart",Dr),Oe.addEventListener("squeezeend",Dr),Oe.addEventListener("end",Br),Oe.addEventListener("inputsourceschange",Tr),$n.xrCompatible!==!0)await Te.makeXRCompatible();if(Kn=k.getPixelRatio(),k.getSize(Sr),!(er&&("createProjectionLayer"in XRWebGLBinding.prototype))){let pa={antialias:$n.antialias,alpha:!0,depth:$n.depth,stencil:$n.stencil,framebufferScaleFactor:We};ur=new XRWebGLLayer(Oe,Te,pa),Oe.updateRenderState({baseLayer:ur}),k.setPixelRatio(1),k.setSize(ur.framebufferWidth,ur.framebufferHeight,!1),_r=new ce(ur.framebufferWidth,ur.framebufferHeight,{format:E,type:v,colorSpace:k.outputColorSpace,stencilBuffer:$n.stencil,resolveDepthBuffer:ur.ignoreDepthValues===!1,resolveStencilBuffer:ur.ignoreDepthValues===!1,storeMultisampledDepthBuffer:ur.ignoreDepthValues===!1,storeMultisampledStencilBuffer:ur.ignoreDepthValues===!1})}else{let pa=null,Ta=null,va=null;if($n.depth)va=$n.stencil?Te.DEPTH24_STENCIL8:Te.DEPTH_COMPONENT24,pa=$n.stencil?M:R,Ta=$n.stencil?F:x;let Nr={colorFormat:Te.RGBA8,depthFormat:va,scaleFactor:We};sr=this.getBinding(),cr=sr.createProjectionLayer(Nr),Oe.updateRenderState({layers:[cr]}),k.setPixelRatio(1),k.setSize(cr.textureWidth,cr.textureHeight,!1),_r=new ce(cr.textureWidth,cr.textureHeight,{format:E,type:v,depthTexture:new L(cr.textureWidth,cr.textureHeight,Ta,void 0,void 0,void 0,void 0,void 0,void 0,pa),stencilBuffer:$n.stencil,colorSpace:k.outputColorSpace,samples:$n.antialias?4:0,resolveDepthBuffer:cr.ignoreDepthValues===!1,resolveStencilBuffer:cr.ignoreDepthValues===!1,storeMultisampledDepthBuffer:cr.ignoreDepthValues===!1,storeMultisampledStencilBuffer:cr.ignoreDepthValues===!1})}_r.isXRRenderTarget=!0,this.setFoveation(Vn),fr=null,Rt=await Oe.requestReferenceSpace(It),ca.setContext(Oe),ca.start(),se.isPresenting=!0,se.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Oe!==null)return Oe.environmentBlendMode},this.getDepthTexture=function(){return dr.getDepthTexture()};function Tr(Gr){for(let Yr=0;Yr<Gr.removed.length;Yr++){let pa=Gr.removed[Yr],Ta=vr.indexOf(pa);if(Ta>=0)vr[Ta]=null,xr[Ta].disconnect(pa)}for(let Yr=0;Yr<Gr.added.length;Yr++){let pa=Gr.added[Yr],Ta=vr.indexOf(pa);if(Ta===-1){for(let Nr=0;Nr<xr.length;Nr++)if(Nr>=vr.length){vr.push(pa),Ta=Nr;break}else if(vr[Nr]===null){vr[Nr]=pa,Ta=Nr;break}if(Ta===-1)break}let va=xr[Ta];if(va)va.connect(pa)}}function qr(Gr,Yr){if(Yr===null)Gr.matrixWorld.copy(Gr.matrix);else Gr.matrixWorld.multiplyMatrices(Yr.matrixWorld,Gr.matrix);Gr.matrixWorldInverse.copy(Gr.matrixWorld).invert()}this.updateCamera=function(Gr){if(Oe===null)return;let{near:Yr,far:pa}=Gr;if(dr.texture!==null){if(dr.depthNear>0)Yr=dr.depthNear;if(dr.depthFar>0)pa=dr.depthFar}if(Lr.near=wr.near=mr.near=Yr,Lr.far=wr.far=mr.far=pa,en!==Lr.near||Rr!==Lr.far)Oe.updateRenderState({depthNear:Lr.near,depthFar:Lr.far}),en=Lr.near,Rr=Lr.far;Lr.layers.mask=Gr.layers.mask|6,mr.layers.mask=Lr.layers.mask&-5,wr.layers.mask=Lr.layers.mask&-3;let Ta=Gr.parent,va=Lr.cameras;qr(Lr,Ta);for(let Nr=0;Nr<va.length;Nr++)qr(va[Nr],Ta);if(Lr.projectionMatrix.copy(mr.projectionMatrix),Lr.projectionMatrixInverse.copy(mr.projectionMatrixInverse),nr===null&&Gr.isPerspectiveCamera)nr={camera:Gr,fov:Gr.fov,zoom:Gr.zoom};Fr(Gr,Lr,Ta)};function Fr(Gr,Yr,pa){if(pa===null)Gr.matrix.copy(Yr.matrixWorld);else Gr.matrix.copy(pa.matrixWorld),Gr.matrix.invert(),Gr.matrix.multiply(Yr.matrixWorld);if(Gr.matrix.decompose(Gr.position,Gr.quaternion,Gr.scale),Gr.updateMatrixWorld(!0),Gr.projectionMatrix.copy(Yr.projectionMatrix),Gr.projectionMatrixInverse.copy(Yr.projectionMatrixInverse),Gr.isPerspectiveCamera)Gr.fov=Be*2*Math.atan(1/Gr.projectionMatrix.elements[5]),Gr.zoom=1}this.getCamera=function(){return Lr},this.getFoveation=function(){if(cr===null&&ur===null)return;return Vn},this.setFoveation=function(Gr){if(Vn=Gr,cr!==null)cr.fixedFoveation=Gr;if(ur!==null&&ur.fixedFoveation!==void 0)ur.fixedFoveation=Gr},this.hasDepthSensing=function(){return dr.texture!==null},this.getDepthSensingMesh=function(){return dr.getMesh(Lr)},this.getCameraTexture=function(Gr){return Qn[Gr]};let Wr=null;function ma(Gr,Yr){if(rr=Yr.getViewerPose(fr||Rt),tr=Yr,rr!==null){let pa=rr.views;if(ur!==null)k.setRenderTargetFramebuffer(_r,ur.framebuffer),k.setRenderTarget(_r);let Ta=!1;if(pa.length!==Lr.cameras.length)Lr.cameras.length=0,Ta=!0;for(let na=0;na<pa.length;na++){let oa=pa[na],Fa=null;if(ur!==null)Fa=ur.getViewport(oa);else{let no=sr.getViewSubImage(cr,oa);if(Fa=no.viewport,na===0)k.setRenderTargetTextures(_r,no.colorTexture,no.depthStencilTexture),k.setRenderTarget(_r)}let Ba=br[na];if(Ba===void 0)Ba=new D,Ba.layers.enable(na),Ba.viewport=new u,br[na]=Ba;if(Ba.matrix.fromArray(oa.transform.matrix),Ba.matrix.decompose(Ba.position,Ba.quaternion,Ba.scale),Ba.projectionMatrix.fromArray(oa.projectionMatrix),Ba.projectionMatrixInverse.copy(Ba.projectionMatrix).invert(),Ba.viewport.set(Fa.x,Fa.y,Fa.width,Fa.height),na===0)Lr.matrix.copy(Ba.matrix),Lr.matrix.decompose(Lr.position,Lr.quaternion,Lr.scale);if(Ta===!0)Lr.cameras.push(Ba)}let va=Oe.enabledFeatures;if(va&&va.includes("depth-sensing")&&Oe.depthUsage=="gpu-optimized"&&er){sr=se.getBinding();let na=sr.getDepthInformation(pa[0]);if(na&&na.isValid&&na.texture)dr.init(na,Oe.renderState)}if(va&&va.includes("camera-access")&&er){k.state.unbindTexture(),sr=se.getBinding();for(let na=0;na<pa.length;na++){let oa=pa[na].camera;if(oa){let Fa=Qn[oa];if(!Fa)Fa=new _s,Qn[oa]=Fa;let Ba=sr.getCameraImage(oa);Fa.sourceTexture=Ba}}}}for(let pa=0;pa<xr.length;pa++){let Ta=vr[pa],va=xr[pa];if(Ta!==null&&va!==void 0)va.update(Ta,Yr,fr||Rt)}if(Wr)Wr(Gr,Yr);if(Yr.detectedPlanes)se.dispatchEvent({type:"planesdetected",data:Yr});tr=null}let ca=new Pu;ca.setAnimationLoop(ma),this.setAnimationLoop=function(Gr){Wr=Gr},this.dispose=function(){}}}var fg=new o,Ku=new l;Ku.set(-1,0,0,0,1,0,0,0,1);function ug(k,Te){function se(Qn,$n){if(Qn.matrixAutoUpdate===!0)Qn.updateMatrix();$n.value.copy(Qn.matrix)}function Oe(Qn,$n){if($n.color.getRGB(Qn.fogColor.value,Ps(k)),$n.isFog)Qn.fogNear.value=$n.near,Qn.fogFar.value=$n.far;else if($n.isFogExp2)Qn.fogDensity.value=$n.density}function We(Qn,$n,hr,_r,xr){if($n.isNodeMaterial)$n.uniformsNeedUpdate=!1;else if($n.isMeshBasicMaterial)Rt(Qn,$n);else if($n.isMeshLambertMaterial){if(Rt(Qn,$n),$n.envMap)Qn.envMapIntensity.value=$n.envMapIntensity}else if($n.isMeshToonMaterial)Rt(Qn,$n),cr(Qn,$n);else if($n.isMeshPhongMaterial){if(Rt(Qn,$n),sr(Qn,$n),$n.envMap)Qn.envMapIntensity.value=$n.envMapIntensity}else if($n.isMeshStandardMaterial){if(Rt(Qn,$n),ur(Qn,$n),$n.isMeshPhysicalMaterial)tr(Qn,$n,xr)}else if($n.isMeshMatcapMaterial)Rt(Qn,$n),er(Qn,$n);else if($n.isMeshDepthMaterial)Rt(Qn,$n);else if($n.isMeshDistanceMaterial)Rt(Qn,$n),dr(Qn,$n);else if($n.isMeshNormalMaterial)Rt(Qn,$n);else if($n.isLineBasicMaterial){if(It(Qn,$n),$n.isLineDashedMaterial)Vn(Qn,$n)}else if($n.isPointsMaterial)fr(Qn,$n,hr,_r);else if($n.isSpriteMaterial)rr(Qn,$n);else if($n.isShadowMaterial)Qn.color.value.copy($n.color),Qn.opacity.value=$n.opacity;else if($n.isShaderMaterial)$n.uniformsNeedUpdate=!1}function Rt(Qn,$n){if(Qn.opacity.value=$n.opacity,$n.color)Qn.diffuse.value.copy($n.color);if($n.emissive)Qn.emissive.value.copy($n.emissive).multiplyScalar($n.emissiveIntensity);if($n.map)Qn.map.value=$n.map,se($n.map,Qn.mapTransform);if($n.alphaMap)Qn.alphaMap.value=$n.alphaMap,se($n.alphaMap,Qn.alphaMapTransform);if($n.bumpMap){if(Qn.bumpMap.value=$n.bumpMap,se($n.bumpMap,Qn.bumpMapTransform),Qn.bumpScale.value=$n.bumpScale,$n.side===m)Qn.bumpScale.value*=-1}if($n.normalMap){if(Qn.normalMap.value=$n.normalMap,se($n.normalMap,Qn.normalMapTransform),Qn.normalScale.value.copy($n.normalScale),$n.side===m)Qn.normalScale.value.negate()}if($n.displacementMap)Qn.displacementMap.value=$n.displacementMap,se($n.displacementMap,Qn.displacementMapTransform),Qn.displacementScale.value=$n.displacementScale,Qn.displacementBias.value=$n.displacementBias;if($n.emissiveMap)Qn.emissiveMap.value=$n.emissiveMap,se($n.emissiveMap,Qn.emissiveMapTransform);if($n.specularMap)Qn.specularMap.value=$n.specularMap,se($n.specularMap,Qn.specularMapTransform);if($n.alphaTest>0)Qn.alphaTest.value=$n.alphaTest;let hr=Te.get($n),{envMap:_r,envMapRotation:xr}=hr;if(_r){if(Qn.envMap.value=_r,Qn.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(xr)).transpose(),_r.isCubeTexture&&_r.isRenderTargetTexture===!1)Qn.envMapRotation.value.premultiply(Ku);Qn.reflectivity.value=$n.reflectivity,Qn.ior.value=$n.ior,Qn.refractionRatio.value=$n.refractionRatio}if($n.lightMap)Qn.lightMap.value=$n.lightMap,Qn.lightMapIntensity.value=$n.lightMapIntensity,se($n.lightMap,Qn.lightMapTransform);if($n.aoMap)Qn.aoMap.value=$n.aoMap,Qn.aoMapIntensity.value=$n.aoMapIntensity,se($n.aoMap,Qn.aoMapTransform)}function It(Qn,$n){if(Qn.diffuse.value.copy($n.color),Qn.opacity.value=$n.opacity,$n.map)Qn.map.value=$n.map,se($n.map,Qn.mapTransform)}function Vn(Qn,$n){Qn.dashSize.value=$n.dashSize,Qn.totalSize.value=$n.dashSize+$n.gapSize,Qn.scale.value=$n.scale}function fr(Qn,$n,hr,_r){if(Qn.diffuse.value.copy($n.color),Qn.opacity.value=$n.opacity,Qn.size.value=$n.size*hr,Qn.scale.value=_r*0.5,$n.map)Qn.map.value=$n.map,se($n.map,Qn.uvTransform);if($n.alphaMap)Qn.alphaMap.value=$n.alphaMap,se($n.alphaMap,Qn.alphaMapTransform);if($n.alphaTest>0)Qn.alphaTest.value=$n.alphaTest}function rr(Qn,$n){if(Qn.diffuse.value.copy($n.color),Qn.opacity.value=$n.opacity,Qn.rotation.value=$n.rotation,$n.map)Qn.map.value=$n.map,se($n.map,Qn.mapTransform);if($n.alphaMap)Qn.alphaMap.value=$n.alphaMap,se($n.alphaMap,Qn.alphaMapTransform);if($n.alphaTest>0)Qn.alphaTest.value=$n.alphaTest}function sr(Qn,$n){Qn.specular.value.copy($n.specular),Qn.shininess.value=Math.max($n.shininess,0.0001)}function cr(Qn,$n){if($n.gradientMap)Qn.gradientMap.value=$n.gradientMap}function ur(Qn,$n){if(Qn.metalness.value=$n.metalness,$n.metalnessMap)Qn.metalnessMap.value=$n.metalnessMap,se($n.metalnessMap,Qn.metalnessMapTransform);if(Qn.roughness.value=$n.roughness,$n.roughnessMap)Qn.roughnessMap.value=$n.roughnessMap,se($n.roughnessMap,Qn.roughnessMapTransform);if($n.envMap)Qn.envMapIntensity.value=$n.envMapIntensity}function tr(Qn,$n,hr){if(Qn.ior.value=$n.ior,$n.diffuseRoughness>0){if(Qn.diffuseRoughness.value=$n.diffuseRoughness,$n.diffuseRoughnessMap)Qn.diffuseRoughnessMap.value=$n.diffuseRoughnessMap,se($n.diffuseRoughnessMap,Qn.diffuseRoughnessMapTransform)}if($n.sheen>0){if(Qn.sheenColor.value.copy($n.sheenColor).multiplyScalar($n.sheen),Qn.sheenRoughness.value=$n.sheenRoughness,$n.sheenColorMap)Qn.sheenColorMap.value=$n.sheenColorMap,se($n.sheenColorMap,Qn.sheenColorMapTransform);if($n.sheenRoughnessMap)Qn.sheenRoughnessMap.value=$n.sheenRoughnessMap,se($n.sheenRoughnessMap,Qn.sheenRoughnessMapTransform)}if($n.clearcoat>0){if(Qn.clearcoat.value=$n.clearcoat,Qn.clearcoatRoughness.value=$n.clearcoatRoughness,$n.clearcoatMap)Qn.clearcoatMap.value=$n.clearcoatMap,se($n.clearcoatMap,Qn.clearcoatMapTransform);if($n.clearcoatRoughnessMap)Qn.clearcoatRoughnessMap.value=$n.clearcoatRoughnessMap,se($n.clearcoatRoughnessMap,Qn.clearcoatRoughnessMapTransform);if($n.clearcoatNormalMap){if(Qn.clearcoatNormalMap.value=$n.clearcoatNormalMap,se($n.clearcoatNormalMap,Qn.clearcoatNormalMapTransform),Qn.clearcoatNormalScale.value.copy($n.clearcoatNormalScale),$n.side===m)Qn.clearcoatNormalScale.value.negate()}}if($n.dispersion>0)Qn.dispersion.value=$n.dispersion;if($n.retroreflectivity>0)Qn.retroreflectivity.value=$n.retroreflectivity;if($n.iridescence>0){if(Qn.iridescence.value=$n.iridescence,Qn.iridescenceIOR.value=$n.iridescenceIOR,Qn.iridescenceThicknessMinimum.value=$n.iridescenceThicknessMinimum,Qn.iridescenceThicknessMaximum.value=$n.iridescenceThicknessMaximum,$n.iridescenceMap)Qn.iridescenceMap.value=$n.iridescenceMap,se($n.iridescenceMap,Qn.iridescenceMapTransform);if($n.iridescenceThicknessMap)Qn.iridescenceThicknessMap.value=$n.iridescenceThicknessMap,se($n.iridescenceThicknessMap,Qn.iridescenceThicknessMapTransform)}if($n.transmission>0){if(Qn.transmission.value=$n.transmission,Qn.transmissionSamplerMap.value=hr.texture,Qn.transmissionSamplerSize.value.set(hr.width,hr.height),$n.transmissionMap)Qn.transmissionMap.value=$n.transmissionMap,se($n.transmissionMap,Qn.transmissionMapTransform);if(Qn.thickness.value=$n.thickness,$n.thicknessMap)Qn.thicknessMap.value=$n.thicknessMap,se($n.thicknessMap,Qn.thicknessMapTransform);Qn.attenuationDistance.value=$n.attenuationDistance,Qn.attenuationColor.value.copy($n.attenuationColor)}if($n.anisotropy>0){if(Qn.anisotropyVector.value.set($n.anisotropy*Math.cos($n.anisotropyRotation),$n.anisotropy*Math.sin($n.anisotropyRotation)),$n.anisotropyMap)Qn.anisotropyMap.value=$n.anisotropyMap,se($n.anisotropyMap,Qn.anisotropyMapTransform)}if(Qn.specularIntensity.value=$n.specularIntensity,Qn.specularColor.value.copy($n.specularColor),$n.specularColorMap)Qn.specularColorMap.value=$n.specularColorMap,se($n.specularColorMap,Qn.specularColorMapTransform);if($n.specularIntensityMap)Qn.specularIntensityMap.value=$n.specularIntensityMap,se($n.specularIntensityMap,Qn.specularIntensityMapTransform)}function er(Qn,$n){if($n.matcap)Qn.matcap.value=$n.matcap}function dr(Qn,$n){let hr=Te.get($n).light;Qn.referencePosition.value.setFromMatrixPosition(hr.matrixWorld),Qn.nearDistance.value=hr.shadow.camera.near,Qn.farDistance.value=hr.shadow.camera.far}return{refreshFogUniforms:Oe,refreshMaterialUniforms:We}}function dg(k,Te,se,Oe){let We={},Rt={};function It(hr,_r){let xr=_r.program;Oe.uniformBlockBinding(hr,xr,We[hr.id])}function Vn(hr,_r){let xr=We[hr.id];if(xr===void 0)er(hr),xr=fr(hr),We[hr.id]=xr,hr.addEventListener("dispose",Qn);let vr=_r.program;Oe.updateUBOMapping(hr,vr);let Sr=Te.render.frame;if(Rt[hr.id]!==Sr)rr(hr),Rt[hr.id]=Sr}function fr(hr){let _r=k.createBuffer(),{__size:xr,usage:vr}=hr;return k.bindBuffer(k.UNIFORM_BUFFER,_r),k.bufferData(k.UNIFORM_BUFFER,xr,vr),k.bindBuffer(k.UNIFORM_BUFFER,null),_r}function rr(hr){let _r=We[hr.id],{uniforms:xr,__cache:vr}=hr;k.bindBuffer(k.UNIFORM_BUFFER,_r);for(let Sr=0,Kn=xr.length;Sr<Kn;Sr++){let nr=xr[Sr];if(Array.isArray(nr))for(let mr=0,wr=nr.length;mr<wr;mr++)sr(nr[mr],Sr,mr,vr);else sr(nr,Sr,0,vr)}k.bindBuffer(k.UNIFORM_BUFFER,null)}function sr(hr,_r,xr,vr){if(ur(hr,_r,xr,vr)===!0){let{__offset:Sr,value:Kn}=hr;if(Array.isArray(Kn)){let nr=0;for(let mr=0;mr<Kn.length;mr++){let wr=Kn[mr],br=dr(wr,!0);cr(wr,hr.__data,nr),nr+=br.storage/Float32Array.BYTES_PER_ELEMENT}}else cr(Kn,hr.__data,0);k.bufferSubData(k.UNIFORM_BUFFER,Sr,hr.__data)}}function cr(hr,_r,xr){if(typeof hr==="number"||typeof hr==="boolean")_r[xr]=hr;else if(hr.isMatrix3)_r[xr]=hr.elements[0],_r[xr+1]=hr.elements[1],_r[xr+2]=hr.elements[2],_r[xr+3]=0,_r[xr+4]=hr.elements[3],_r[xr+5]=hr.elements[4],_r[xr+6]=hr.elements[5],_r[xr+7]=0,_r[xr+8]=hr.elements[6],_r[xr+9]=hr.elements[7],_r[xr+10]=hr.elements[8],_r[xr+11]=0;else if(ArrayBuffer.isView(hr))_r.set(hr.subarray(0,_r.length-xr),xr);else hr.toArray(_r,xr)}function ur(hr,_r,xr,vr){let Sr=hr.value,Kn=_r+"_"+xr;if(Array.isArray(Sr)){if(vr[Kn]===void 0)vr[Kn]=[];let nr=vr[Kn],mr=!1;for(let wr=0;wr<Sr.length;wr++)if(tr(Sr[wr],nr,wr)===!0)mr=!0;return mr}return tr(Sr,vr,Kn)}function tr(hr,_r,xr){if(_r[xr]===void 0){if(typeof hr==="number"||typeof hr==="boolean")_r[xr]=hr;else if(ArrayBuffer.isView(hr))_r[xr]=hr.slice();else _r[xr]=hr.clone();return!0}else{let vr=_r[xr];if(typeof hr==="number"||typeof hr==="boolean"){if(vr!==hr)return _r[xr]=hr,!0}else if(ArrayBuffer.isView(hr))return!0;else if(vr.equals(hr)===!1)return vr.copy(hr),!0}return!1}function er(hr){let _r=hr.uniforms,xr=0,vr=16;for(let Kn=0,nr=_r.length;Kn<nr;Kn++){let mr=Array.isArray(_r[Kn])?_r[Kn]:[_r[Kn]];for(let wr=0,br=mr.length;wr<br;wr++){let Lr=mr[wr],en=Array.isArray(Lr.value)?Lr.value:[Lr.value],Rr=Array.isArray(_r[Kn])||Array.isArray(Lr.value),Dr=xr;for(let Tr=0,qr=en.length;Tr<qr;Tr++){let Fr=en[Tr],Wr=dr(Fr,Rr),ma=xr%vr,ca=ma%Wr.boundary,Gr=ma+ca;if(xr+=ca,Gr!==0&&vr-Gr<Wr.storage)xr+=vr-Gr;if(Tr===0)Dr=xr;xr+=Wr.storage}let Br=Lr.type==="int"?Int32Array:Lr.type==="uint"?Uint32Array:Float32Array;Lr.__data=new Br((xr-Dr)/Float32Array.BYTES_PER_ELEMENT),Lr.__offset=Dr}}let Sr=xr%vr;if(Sr>0)xr+=vr-Sr;return hr.__size=xr,hr.__cache={},this}function dr(hr,_r){let xr={boundary:0,storage:0};if(typeof hr==="number"||typeof hr==="boolean")xr.boundary=4,xr.storage=4;else if(hr.isVector2)xr.boundary=8,xr.storage=8;else if(hr.isVector3||hr.isColor)xr.boundary=16,xr.storage=12;else if(hr.isVector4)xr.boundary=16,xr.storage=16;else if(hr.isMatrix3)xr.boundary=16,xr.storage=48;else if(hr.isMatrix4)xr.boundary=16,xr.storage=64;else if(hr.isTexture)s("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(hr))xr.boundary=16,xr.storage=hr.byteLength;else s("WebGLRenderer: Unsupported uniform value type.",hr);if(_r===!0)xr.boundary=16,xr.storage=Math.ceil(xr.storage/16)*16;return xr}function Qn(hr){let _r=hr.target;_r.removeEventListener("dispose",Qn),k.deleteBuffer(We[_r.id]),delete We[_r.id],delete Rt[_r.id]}function $n(){for(let hr in We)k.deleteBuffer(We[hr]);We={},Rt={}}return{bind:It,update:Vn,dispose:$n}}var cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function pg(){if(ni===null)ni=new de(cg,16,16,P,b),ni.name="DFG_LUT",ni.minFilter=y,ni.magFilter=y,ni.wrapS=oe,ni.wrapT=oe,ni.generateMipmaps=!1,ni.needsUpdate=!0;return ni}class Wl{constructor(k={}){let{canvas:Te=as(),context:se=null,depth:Oe=!0,stencil:We=!1,alpha:Rt=!1,antialias:It=!1,premultipliedAlpha:Vn=!0,preserveDrawingBuffer:fr=!1,powerPreference:rr="default",failIfMajorPerformanceCaveat:sr=!1,reversedDepthBuffer:cr=!1,outputBufferType:ur=v}=k;this.isWebGLRenderer=!0;let tr;if(se!==null){if(typeof WebGLRenderingContext<"u"&&se instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");tr=se.getContextAttributes().alpha}else tr=Rt;let er=ur,dr=new Set([Qe,ye,_e]),Qn=new Set([v,x,K,F,Ht,Wt]),$n=new Uint32Array(4),hr=new Int32Array(4),_r={textures:[],min:[],max:[],resolution:[],intensity:[]},xr=null,vr=null,Sr=[],Kn=[],nr=null;this.domElement=Te,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=N,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let mr=this,wr=!1,br=null,Lr=null,en=null,Rr=null;this._outputColorSpace=Et;let Dr=0,Br=0,Tr=null,qr=-1,Fr=null,Wr=new u,ma=new u,ca=null,Gr=new r(0),Yr=0,{width:pa,height:Ta}=Te,va=1,Nr=null,aa=null,na=new u(0,0,pa,Ta),oa=new u(0,0,pa,Ta),Fa=!1,Ba=new Ge,no=new nn,$a=!1,fo=!1,bo=new o,eo=new e,uo=new u,Ao={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mo=!1;function yo(){return Tr===null?va:1}let Mr=se;function Ko(ir,Er){return Te.getContext(ir,Er)}let Xa,vo,ta,Ka,ba,Ra,Ro,pr,ar,Cr,Xr,zr,Zr,Qr,Ir,Hr,$r,Ea,gr,Or,Vr,Kr,ia;try{let ir={alpha:!0,depth:Oe,stencil:We,antialias:It,premultipliedAlpha:Vn,preserveDrawingBuffer:fr,powerPreference:rr,failIfMajorPerformanceCaveat:sr};if("setAttribute"in Te)Te.setAttribute("data-engine",`three.js r${Gt}`);if(Te.addEventListener("webglcontextlost",jr,!1),Te.addEventListener("webglcontextrestored",wa,!1),Te.addEventListener("webglcontextcreationerror",_a,!1),Mr===null){if(Mr=Ko("webgl2",ir),Mr===null)if(Ko("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}fa()}catch(ir){throw Te.removeEventListener("webglcontextlost",jr,!1),Te.removeEventListener("webglcontextrestored",wa,!1),Te.removeEventListener("webglcontextcreationerror",_a,!1),t("WebGLRenderer: "+ir.message),ir}function fa(){if(Xa=new bh(Mr),Xa.init(),Vr=new ig(Mr,Xa),vo=new ph(Mr,Xa,k,Vr),ta=new ag(Mr,Xa),vo.reversedDepthBuffer&&cr)ta.buffers.depth.setReversed(!0);Lr=Mr.createFramebuffer(),en=Mr.createFramebuffer(),Rr=Mr.createFramebuffer(),Ka=new Ch(Mr),ba=new Wx,Ra=new og(Mr,Xa,ta,ba,vo,Vr,Ka),Ro=new Th(mr),pr=new Rc(Mr),Kr=new dh(Mr,pr),ar=new Ah(Mr,pr,Ka,Kr),Cr=new Ph(Mr,ar,pr,Kr,Ka),Ea=new wh(Mr,vo,Ra),Ir=new mh(ba),Xr=new Vx(mr,Ro,Xa,vo,Kr,Ir),zr=new ug(mr,ba),Zr=new qx,Qr=new Qx(Xa),$r=new uh(mr,Ro,ta,Cr,tr,Vn),Hr=new rg(mr,Cr,vo),ia=new dg(Mr,Ka,vo,ta),gr=new ch(Mr,Xa,Ka),Or=new Rh(Mr,Xa,Ka),Ka.programs=Xr.programs,mr.capabilities=vo,mr.extensions=Xa,mr.properties=ba,mr.renderLists=Zr,mr.shadowMap=Hr,mr.state=ta,mr.info=Ka}if(er!==v)nr=new yh(er,Te.width,Te.height,It,Oe,We);let da=new qu(mr,Mr);this.xr=da,this.getContext=function(){return Mr},this.getContextAttributes=function(){return Mr.getContextAttributes()},this.forceContextLoss=function(){let ir=Xa.get("WEBGL_lose_context");if(ir)ir.loseContext()},this.forceContextRestore=function(){let ir=Xa.get("WEBGL_lose_context");if(ir)ir.restoreContext()},this.getPixelRatio=function(){return va},this.setPixelRatio=function(ir){if(ir===void 0||ir===va)return;va=ir,this.setSize(pa,Ta,!1)},this.getSize=function(ir){return ir.set(pa,Ta)},this.setSize=function(ir,Er,Ur=!0){if(da.isPresenting){s("WebGLRenderer: Can't change size while VR device is presenting.");return}if(pa=ir,Ta=Er,Te.width=Math.floor(ir*va),Te.height=Math.floor(Er*va),Ur===!0)Te.style.width=ir+"px",Te.style.height=Er+"px";if(nr!==null)nr.setSize(Te.width,Te.height);this.setViewport(0,0,ir,Er)},this.getDrawingBufferSize=function(ir){return ir.set(pa*va,Ta*va).floor()},this.setDrawingBufferSize=function(ir,Er,Ur){if(pa=ir,Ta=Er,va=Ur,Te.width=Math.floor(ir*Ur),Te.height=Math.floor(Er*Ur),nr!==null)nr.setSize(Te.width,Te.height);this.setViewport(0,0,ir,Er)},this.setEffects=function(ir){if(er===v){t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(ir){for(let Er=0;Er<ir.length;Er++)if(ir[Er].isOutputPass===!0){s("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}nr.setEffects(ir||[])},this.getCurrentViewport=function(ir){return ir.copy(Wr)},this.getViewport=function(ir){return ir.copy(na)},this.setViewport=function(ir,Er,Ur,Pr){if(ir.isVector4)na.set(ir.x,ir.y,ir.z,ir.w);else na.set(ir,Er,Ur,Pr);ta.viewport(Wr.copy(na).multiplyScalar(yo()).round())},this.getScissor=function(ir){return ir.copy(oa)},this.setScissor=function(ir,Er,Ur,Pr){if(ir.isVector4)oa.set(ir.x,ir.y,ir.z,ir.w);else oa.set(ir,Er,Ur,Pr);ta.scissor(ma.copy(oa).multiplyScalar(yo()).round())},this.getScissorTest=function(){return Fa},this.setScissorTest=function(ir){ta.setScissorTest(Fa=ir)},this.setOpaqueSort=function(ir){Nr=ir},this.setTransparentSort=function(ir){aa=ir},this.getClearColor=function(ir){return ir.copy($r.getClearColor())},this.setClearColor=function(){$r.setClearColor(...arguments)},this.getClearAlpha=function(){return $r.getClearAlpha()},this.setClearAlpha=function(){$r.setClearAlpha(...arguments)},this.clear=function(ir=!0,Er=!0,Ur=!0){let Pr=0;if(ir){let yr=!1;if(Tr!==null){let Jr=Tr.texture.format;yr=dr.has(Jr)}if(yr){let Jr=Tr.texture.type,ha=Qn.has(Jr),ea=$r.getClearColor(),ua=$r.getClearAlpha(),{r:Ma,g:Aa,b:Na}=ea;if(ha)$n[0]=Ma,$n[1]=Aa,$n[2]=Na,$n[3]=ua,Mr.clearBufferuiv(Mr.COLOR,0,$n);else hr[0]=Ma,hr[1]=Aa,hr[2]=Na,hr[3]=ua,Mr.clearBufferiv(Mr.COLOR,0,hr)}else Pr|=Mr.COLOR_BUFFER_BIT}if(Er)Pr|=Mr.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Ur)Pr|=Mr.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Pr!==0)Mr.clear(Pr)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(ir){ir.setRenderer(this),br=ir},this.dispose=function(){if(Te.removeEventListener("webglcontextlost",jr,!1),Te.removeEventListener("webglcontextrestored",wa,!1),Te.removeEventListener("webglcontextcreationerror",_a,!1),nr!==null)nr.dispose();$r.dispose(),Zr.dispose(),Qr.dispose(),Ra.dispose(),ba.dispose(),Ro.dispose(),Cr.dispose(),ar.dispose(),Kr.dispose(),ia.dispose(),Xr.dispose(),da.dispose(),da.removeEventListener("sessionstart",jf),da.removeEventListener("sessionend",$f),Ii.stop()};function jr(ir){ir.preventDefault(),Nt("WebGLRenderer: Context Lost."),wr=!0}function wa(){Nt("WebGLRenderer: Context Restored."),wr=!1;let ir=Ka.autoReset,Er=Hr.enabled,Ur=Hr.autoUpdate,Pr=Hr.needsUpdate,yr=Hr.type;fa(),Ka.autoReset=ir,Hr.enabled=Er,Hr.autoUpdate=Ur,Hr.needsUpdate=Pr,Hr.type=yr}function _a(ir){t("WebGLRenderer: A WebGL context could not be created. Reason: ",ir.statusMessage)}function sa(ir){let Er=ir.target;Er.removeEventListener("dispose",sa),ya(Er)}function ya(ir){co(ir),ba.remove(ir)}function co(ir){let Er=ba.get(ir).programs;if(Er!==void 0){if(Er.forEach(function(Ur){Xr.releaseProgram(Ur)}),ir.isShaderMaterial||ir.isNodeMaterial)Xr.releaseShaderCache(ir)}}this.renderBufferDirect=function(ir,Er,Ur,Pr,yr,Jr){if(Er===null)Er=Ao;let ha=yr.isMesh&&yr.matrixWorld.determinantAffine()<0,ea=hc(ir,Er,Ur,Pr,yr);ta.setMaterial(Pr,ha);let ua=Ur.index,Ma=1;if(Pr.wireframe===!0){if(ua=ar.getWireframeAttribute(Ur),ua===void 0)return;Ma=2}let Aa=Ur.drawRange,Na=Ur.attributes.position,ga=Aa.start*Ma,Da=(Aa.start+Aa.count)*Ma;if(Jr!==null)ga=Math.max(ga,Jr.start*Ma),Da=Math.min(Da,(Jr.start+Jr.count)*Ma);if(ua!==null)ga=Math.max(ga,0),Da=Math.min(Da,ua.count);else if(Na!==void 0&&Na!==null)ga=Math.max(ga,0),Da=Math.min(Da,Na.count);let ro=Da-ga;if(ro<0||ro===1/0)return;Kr.setup(yr,Pr,ea,Ur,ua);let Ya,qa=gr;if(ua!==null)Ya=pr.get(ua),qa=Or,qa.setIndex(Ya);if(yr.isMesh)if(Pr.wireframe===!0)ta.setLineWidth(Pr.wireframeLinewidth*yo()),qa.setMode(Mr.LINES);else qa.setMode(Mr.TRIANGLES);else if(yr.isLine){let Co=Pr.linewidth;if(Co===void 0)Co=1;if(ta.setLineWidth(Co*yo()),yr.isLineSegments)qa.setMode(Mr.LINES);else if(yr.isLineLoop)qa.setMode(Mr.LINE_LOOP);else qa.setMode(Mr.LINE_STRIP)}else if(yr.isPoints)qa.setMode(Mr.POINTS);else if(yr.isSprite)qa.setMode(Mr.TRIANGLES);if(yr.isBatchedMesh)if(!Xa.get("WEBGL_multi_draw")){let{_multiDrawStarts:Co,_multiDrawCounts:xa,_multiDrawCount:Do}=yr,Ga=ua?pr.get(ua).bytesPerElement:1,Oi=ba.get(Pr).currentProgram.getUniforms();for(let wo=0;wo<Do;wo++)Oi.setValue(Mr,"_gl_DrawID",wo),qa.render(Co[wo]/Ga,xa[wo])}else qa.renderMultiDraw(yr._multiDrawStarts,yr._multiDrawCounts,yr._multiDrawCount);else if(yr.isInstancedMesh)qa.renderInstances(ga,ro,yr.count);else if(Ur.isInstancedBufferGeometry){let Co=Ur._maxInstanceCount!==void 0?Ur._maxInstanceCount:1/0,xa=Math.min(Ur.instanceCount,Co);qa.renderInstances(ga,ro,xa)}else qa.render(ga,ro)};function Go(ir,Er,Ur,Pr){if(br!==null&&ir.isNodeMaterial)br.setObject(Pr,ir);if($a===!0)Ir.setState(ir,Ur,!1);if(ir.transparent===!0&&ir.side===p&&ir.forceSinglePass===!1)ir.side=m,ir.needsUpdate=!0,Ds(ir,Er,Pr),ir.side=J,ir.needsUpdate=!0,Ds(ir,Er,Pr),ir.side=p;else Ds(ir,Er,Pr)}this.compile=function(ir,Er,Ur=null){if(Ur===null)Ur=ir;if(br!==null)br.renderStart(ir,Er,Ur);if(vr=Qr.get(Ur),vr.init(Er),Kn.push(vr),Ur.traverseVisible(function(yr){if(yr.isLight&&yr.layers.test(Er.layers)){if(vr.pushLight(yr),yr.castShadow)vr.pushShadow(yr)}}),ir!==Ur)ir.traverseVisible(function(yr){if(yr.isLight&&yr.layers.test(Er.layers)){if(vr.pushLight(yr),yr.castShadow)vr.pushShadow(yr)}});if(vr.setupLights(),br!==null)br.updateLights(vr.state.lightsArray);if(fo=this.localClippingEnabled,$a=Ir.init(this.clippingPlanes,fo),$a===!0)Ir.setGlobalState(this.clippingPlanes,Er);if(br!==null)Hr.render(vr.state.shadowsArray,Ur,Er);let Pr=new Set;if(ir.traverse(function(yr){if(!(yr.isMesh||yr.isPoints||yr.isLine||yr.isSprite))return;let Jr=yr.material;if(Jr)if(Array.isArray(Jr))for(let ha=0;ha<Jr.length;ha++){let ea=Jr[ha];Go(ea,Ur,Er,yr),Pr.add(ea)}else Go(Jr,Ur,Er,yr),Pr.add(Jr)}),vr=Kn.pop(),br!==null)br.renderEnd();return Pr},this.compileAsync=function(ir,Er,Ur=null){let Pr=this.compile(ir,Er,Ur);return new Promise((yr)=>{function Jr(){if(Pr.forEach(function(ha){let ua=ba.get(ha).currentProgram;if(ua===void 0||ua.isReady())Pr.delete(ha)}),Pr.size===0){yr(ir);return}setTimeout(Jr,10)}if(Xa.get("KHR_parallel_shader_compile")!==null)Jr();else setTimeout(Jr,10)})};let Fl=null;function pc(ir){if(Fl)Fl(ir)}function jf(){Ii.stop()}function $f(){Ii.start()}let Ii=new Pu;if(Ii.setAnimationLoop(pc),typeof self<"u")Ii.setContext(self);this.setAnimationLoop=function(ir){Fl=ir,da.setAnimationLoop(ir),ir===null?Ii.stop():Ii.start()},da.addEventListener("sessionstart",jf),da.addEventListener("sessionend",$f),this.render=function(ir,Er){if(Er!==void 0&&Er.isCamera!==!0){t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(wr===!0)return;if(br!==null)br.renderStart(ir,Er);let Ur=da.enabled===!0&&da.isPresenting===!0,Pr=nr!==null&&(Tr===null||Ur)&&nr.begin(mr,Tr);if(ir.matrixWorldAutoUpdate===!0)ir.updateMatrixWorld();if(Er.parent===null&&Er.matrixWorldAutoUpdate===!0)Er.updateMatrixWorld();if(da.enabled===!0&&da.isPresenting===!0&&(nr===null||nr.isCompositing()===!1)){if(da.cameraAutoUpdate===!0)da.updateCamera(Er);Er=da.getCamera()}if(ir.isScene===!0)ir.onBeforeRender(mr,ir,Er,Tr);if(vr=Qr.get(ir,Kn.length),vr.init(Er),vr.state.textureUnits=Ra.getTextureUnits(),Kn.push(vr),bo.multiplyMatrices(Er.projectionMatrix,Er.matrixWorldInverse),Er.isArrayCamera)no.setFromArrayCamera(Er);else Ba.setFromProjectionMatrix(bo,Ie,Er.reversedDepth);if(fo=this.localClippingEnabled,$a=Ir.init(this.clippingPlanes,fo),xr=Zr.get(ir,Sr.length),xr.init(),Sr.push(xr),this.info.render.frame++,da.enabled===!0&&da.isPresenting===!0){let ha=mr.xr.getDepthSensingMesh();if(ha!==null)Bl(ha,Er,-1/0,mr.sortObjects)}if(Bl(ir,Er,0,mr.sortObjects),xr.finish(),br!==null)br.updateLights(vr.state.lightsArray);if(mr.sortObjects===!0)xr.sort(Nr,aa);if(mo=da.enabled===!1||da.isPresenting===!1||da.hasDepthSensing()===!1,mo)$r.addToRenderList(xr,ir);if(this.info.autoReset===!0)this.info.reset();if($a===!0)Ir.beginShadows();let yr=vr.state.shadowsArray;if(Hr.render(yr,ir,Er),$a===!0)Ir.endShadows();if((Pr&&nr.hasRenderPass())===!1){let ha=xr.opaque,ea=xr.transmissive;if(vr.setupLights(),Er.isArrayCamera){let ua=Er.cameras;if(ea.length>0)for(let Ma=0,Aa=ua.length;Ma<Aa;Ma++){let Na=ua[Ma];Jf(ha,ea,ir,Na)}if(mo)$r.render(ir);for(let Ma=0,Aa=ua.length;Ma<Aa;Ma++){let Na=ua[Ma];Qf(xr,ir,Na,Na.viewport)}}else{if(ea.length>0)Jf(ha,ea,ir,Er);if(mo)$r.render(ir);Qf(xr,ir,Er)}}if(Tr!==null&&Br===0)Ra.updateMultisampleRenderTarget(Tr),Ra.updateRenderTargetMipmap(Tr);if(Pr)nr.end(mr);if(ir.isScene===!0)ir.onAfterRender(mr,ir,Er);if(Kr.resetDefaultState(),qr=-1,Fr=null,Kn.pop(),Kn.length>0){if(vr=Kn[Kn.length-1],Ra.setTextureUnits(vr.state.textureUnits),$a===!0)Ir.setGlobalState(mr.clippingPlanes,vr.state.camera)}else vr=null;if(Sr.pop(),Sr.length>0)xr=Sr[Sr.length-1];else xr=null;if(br!==null)br.renderEnd()};function Bl(ir,Er,Ur,Pr){if(ir.visible===!1)return;if(ir.layers.test(Er.layers)){if(ir.isGroup)Ur=ir.renderOrder;else if(ir.isLOD){if(ir.autoUpdate===!0)ir.update(Er)}else if(ir.isLight){if(vr.pushLight(ir),ir.castShadow)vr.pushShadow(ir)}else if(ir.isSprite){let ha=Er.isArrayCamera?no:Ba;if(!ir.frustumCulled||ir.intersectsFrustum(ha)){if(Pr)uo.setFromMatrixPosition(ir.matrixWorld).applyMatrix4(bo);let ea=Cr.update(ir),ua=ir.material;if(ua.visible)xr.push(ir,ea,ua,Ur,uo.z,null,Er)}}else if(ir.isMesh||ir.isLine||ir.isPoints){let ha=Er.isArrayCamera?no:Ba;if(!ir.frustumCulled||ir.intersectsFrustum(ha)){let ea=Cr.update(ir),ua=ir.material;if(Pr){if(ir.boundingSphere!==void 0){if(ir.boundingSphere===null)ir.computeBoundingSphere();uo.copy(ir.boundingSphere.center)}else{if(ea.boundingSphere===null)ea.computeBoundingSphere();uo.copy(ea.boundingSphere.center)}uo.applyMatrix4(ir.matrixWorld).applyMatrix4(bo)}if(Array.isArray(ua)){let Ma=ea.groups;for(let Aa=0,Na=Ma.length;Aa<Na;Aa++){let ga=Ma[Aa],Da=ua[ga.materialIndex];if(Da&&Da.visible)xr.push(ir,ea,Da,Ur,uo.z,ga,Er)}}else if(ua.visible)xr.push(ir,ea,ua,Ur,uo.z,null,Er)}}}let Jr=ir.children;for(let ha=0,ea=Jr.length;ha<ea;ha++)Bl(Jr[ha],Er,Ur,Pr)}function Qf(ir,Er,Ur,Pr){let{opaque:yr,transmissive:Jr,transparent:ha}=ir;if(vr.setupLightsView(Ur),$a===!0)Ir.setGlobalState(mr.clippingPlanes,Ur);if(Pr)ta.viewport(Wr.copy(Pr));if(yr.length>0)ol(yr,Er,Ur);if(Jr.length>0)ol(Jr,Er,Ur);if(ha.length>0)ol(ha,Er,Ur);ta.buffers.depth.setTest(!0),ta.buffers.depth.setMask(!0),ta.buffers.color.setMask(!0),ta.setPolygonOffset(!1)}function Jf(ir,Er,Ur,Pr){if((Ur.isScene===!0?Ur.overrideMaterial:null)!==null)return;if(vr.state.transmissionRenderTarget[Pr.id]===void 0){let ga=Xa.has("EXT_color_buffer_half_float")||Xa.has("EXT_color_buffer_float");vr.state.transmissionRenderTarget[Pr.id]=new ce(1,1,{generateMipmaps:!0,type:ga?b:v,minFilter:z,samples:Math.max(4,vo.samples),stencilBuffer:We,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.workingColorSpace})}let Jr=vr.state.transmissionRenderTarget[Pr.id],ha=Pr.viewport||Wr;Jr.setSize(ha.z*mr.transmissionResolutionScale,ha.w*mr.transmissionResolutionScale);let ea=mr.getRenderTarget(),ua=mr.getActiveCubeFace(),Ma=mr.getActiveMipmapLevel();if(mr.setRenderTarget(Jr),mr.getClearColor(Gr),Yr=mr.getClearAlpha(),Yr<1)mr.setClearColor(16777215,0.5);if(mr.clear(),mo)$r.render(Ur);let Aa=mr.toneMapping;mr.toneMapping=N;let Na=Pr.viewport;if(Pr.viewport!==void 0)Pr.viewport=void 0;if(vr.setupLightsView(Pr),$a===!0)Ir.setGlobalState(mr.clippingPlanes,Pr);if(ol(ir,Ur,Pr),Ra.updateMultisampleRenderTarget(Jr),Ra.updateRenderTargetMipmap(Jr),Xa.has("WEBGL_multisampled_render_to_texture")===!1){let ga=!1;for(let Da=0,ro=Er.length;Da<ro;Da++){let Ya=Er[Da],{object:qa,geometry:Co,material:xa,group:Do}=Ya;if(xa.side===p&&qa.layers.test(Pr.layers)){let Ga=xa.side;xa.side=m,xa.needsUpdate=!0,eu(qa,Ur,Pr,Co,xa,Do),xa.side=Ga,xa.needsUpdate=!0,ga=!0}}if(ga===!0)Ra.updateMultisampleRenderTarget(Jr),Ra.updateRenderTargetMipmap(Jr)}if(mr.setRenderTarget(ea,ua,Ma),mr.setClearColor(Gr,Yr),Na!==void 0)Pr.viewport=Na;mr.toneMapping=Aa}function ol(ir,Er,Ur){let Pr=Er.isScene===!0?Er.overrideMaterial:null;for(let yr=0,Jr=ir.length;yr<Jr;yr++){let ha=ir[yr],{object:ea,geometry:ua,group:Ma}=ha,Aa=ha.material;if(Aa.allowOverride===!0&&Pr!==null)Aa=Pr;if(ea.layers.test(Ur.layers))eu(ea,Er,Ur,ua,Aa,Ma)}}function eu(ir,Er,Ur,Pr,yr,Jr){if(br!==null&&yr.isNodeMaterial)br.setObject(ir,yr);if(ir.onBeforeRender(mr,Er,Ur,Pr,yr,Jr),ir.modelViewMatrix.multiplyMatrices(Ur.matrixWorldInverse,ir.matrixWorld),ir.normalMatrix.getNormalMatrix(ir.modelViewMatrix),yr.onBeforeRender(mr,Er,Ur,Pr,ir,Jr),yr.transparent===!0&&yr.side===p&&yr.forceSinglePass===!1)yr.side=m,yr.needsUpdate=!0,mr.renderBufferDirect(Ur,Er,Pr,yr,ir,Jr),yr.side=J,yr.needsUpdate=!0,mr.renderBufferDirect(Ur,Er,Pr,yr,ir,Jr),yr.side=p;else mr.renderBufferDirect(Ur,Er,Pr,yr,ir,Jr);ir.onAfterRender(mr,Er,Ur,Pr,yr,Jr)}function tu(ir){let Er=0;for(let Ur of ir)if(Ur.texture!==null)Er++;return Er}function Ds(ir,Er,Ur){if(Er.isScene!==!0)Er=Ao;let Pr=ba.get(ir),yr=vr.state.lights,Jr=vr.state.shadowsArray,ha=yr.state.version,ea=Xr.getParameters(ir,yr.state,Jr,Er,Ur,vr.state.lightProbeGridArray),ua=Xr.getProgramCacheKey(ea),Ma=Pr.programs;Pr.environment=ir.isMeshStandardMaterial||ir.isMeshLambertMaterial||ir.isMeshPhongMaterial?Er.environment:null,Pr.fog=Er.fog;let Aa=ir.isMeshStandardMaterial||ir.isMeshLambertMaterial&&!ir.envMap||ir.isMeshPhongMaterial&&!ir.envMap;if(Pr.envMap=Ro.get(ir.envMap||Pr.environment,Aa),Pr.envMapRotation=Pr.environment!==null&&ir.envMap===null?Er.environmentRotation:ir.envMapRotation,Ma===void 0)ir.addEventListener("dispose",sa),Ma=new Map,Pr.programs=Ma,Pr.programVariants=new Map;let Na=Ma.get(ua);if(Na!==void 0){if(Pr.currentProgram===Na&&Pr.lightsStateVersion===ha)return ru(ir,ea),Na}else{if(ea.uniforms=Xr.getUniforms(ir),br!==null&&ir.isNodeMaterial)br.build(ir,Ur,ea);ir.onBeforeCompile(ea,mr),Na=Xr.acquireProgram(ea,ua),Ma.set(ua,Na),Pr.uniforms=ea.uniforms}let ga=Pr.uniforms;if(!ir.isShaderMaterial&&!ir.isRawShaderMaterial||ir.clipping===!0)ga.clippingPlanes=Ir.uniform;if(ru(ir,ea),Pr.needsLights=gc(ir),Pr.lightsStateVersion=ha,Pr.needsLights)ga.ambientLightColor.value=yr.state.ambient,ga.sunLights.value=yr.state.sun,ga.sunLightShadows.value=yr.state.sunShadow,ga.directionalLights.value=yr.state.directional,ga.directionalLightShadows.value=yr.state.directionalShadow,ga.spotLights.value=yr.state.spot,ga.spotLightShadows.value=yr.state.spotShadow,ga.rectAreaLights.value=yr.state.rectArea,ga.ltc_1.value=yr.state.rectAreaLTC1,ga.ltc_2.value=yr.state.rectAreaLTC2,ga.pointLights.value=yr.state.point,ga.pointLightShadows.value=yr.state.pointShadow,ga.hemisphereLights.value=yr.state.hemi,ga.sunShadowMatrix.value=yr.state.sunShadowMatrix,ga.sunShadowCascade.value=yr.state.sunShadowCascade,ga.directionalShadowMatrix.value=yr.state.directionalShadowMatrix,ga.spotLightMatrix.value=yr.state.spotLightMatrix,ga.spotLightMap.value=yr.state.spotLightMap,ga.pointShadowMatrix.value=yr.state.pointShadowMatrix;return Pr.numLightProbeGrids=tu(vr.state.lightProbeGridArray),Pr.currentProgram=Na,Pr.uniformsList=null,Na}function mc(ir,Er,Ur,Pr,yr){let Jr=ba.get(ir),ha=Jr.currentProgram.id+","+Pr+","+yr,ea=Jr.programVariants.get(ha);if(ea===void 0)ea=Ds(ir,Er,Ur),Jr.programVariants.set(ha,ea);else Jr.currentProgram=ea,Jr.uniformsList=null,Jr.outputColorSpace=Pr,Jr.toneMapping=yr;return ea}function nu(ir){if(ir.uniformsList===null){let Er=ir.currentProgram.getUniforms();ir.uniformsList=Bs.seqWithValue(Er.seq,ir.uniforms)}return ir.uniformsList}function ru(ir,Er){let Ur=ba.get(ir);Ur.outputColorSpace=Er.outputColorSpace,Ur.batching=Er.batching,Ur.batchingColor=Er.batchingColor,Ur.instancing=Er.instancing,Ur.instancingColor=Er.instancingColor,Ur.instancingMorph=Er.instancingMorph,Ur.skinning=Er.skinning,Ur.morphTargets=Er.morphTargets,Ur.morphNormals=Er.morphNormals,Ur.morphColors=Er.morphColors,Ur.morphTargetsCount=Er.morphTargetsCount,Ur.numClippingPlanes=Er.numClippingPlanes,Ur.numIntersection=Er.numClipIntersection,Ur.vertexAlphas=Er.vertexAlphas,Ur.vertexTangents=Er.vertexTangents,Ur.toneMapping=Er.toneMapping}function hc(ir,Er,Ur,Pr,yr){if(Er.isScene!==!0)Er=Ao;Ra.resetTextureUnits();let Jr=Er.fog,ha=Pr.isMeshStandardMaterial||Pr.isMeshLambertMaterial||Pr.isMeshPhongMaterial?Er.environment:null,ea=Tr===null?mr.outputColorSpace:Tr.isXRRenderTarget===!0?Tr.texture.colorSpace:a.workingColorSpace,ua=Pr.isMeshStandardMaterial||Pr.isMeshLambertMaterial&&!Pr.envMap||Pr.isMeshPhongMaterial&&!Pr.envMap,Ma=Ro.get(Pr.envMap||ha,ua),Aa=Pr.vertexColors===!0&&!!Ur.attributes.color&&Ur.attributes.color.itemSize===4,Na=!!Ur.attributes.tangent&&(!!Pr.normalMap||Pr.anisotropy>0),ga=!!Ur.morphAttributes.position,Da=!!Ur.morphAttributes.normal,ro=!!Ur.morphAttributes.color,Ya=N;if(Pr.toneMapped){if(Tr===null||Tr.isXRRenderTarget===!0)Ya=mr.toneMapping}let qa=Ur.morphAttributes.position||Ur.morphAttributes.normal||Ur.morphAttributes.color,Co=qa!==void 0?qa.length:0,xa=ba.get(Pr),Do=vr.state.lights;if($a===!0){if(fo===!0||ir!==Fr){let Qa=ir===Fr&&Pr.id===qr;Ir.setState(Pr,ir,Qa)}}let Ga=!1,Oi=!1;if(Pr.version===xa.__version){if(xa.needsLights&&xa.lightsStateVersion!==Do.state.version)Ga=!0;else if(yr.isBatchedMesh&&xa.batching===!1)Ga=!0;else if(!yr.isBatchedMesh&&xa.batching===!0)Ga=!0;else if(yr.isBatchedMesh&&xa.batchingColor===!0&&yr._colorsTexture===null)Ga=!0;else if(yr.isBatchedMesh&&xa.batchingColor===!1&&yr._colorsTexture!==null)Ga=!0;else if(yr.isInstancedMesh&&xa.instancing===!1)Ga=!0;else if(!yr.isInstancedMesh&&xa.instancing===!0)Ga=!0;else if(yr.isSkinnedMesh&&xa.skinning===!1)Ga=!0;else if(!yr.isSkinnedMesh&&xa.skinning===!0)Ga=!0;else if(yr.isInstancedMesh&&xa.instancingColor===!0&&yr.instanceColor===null)Ga=!0;else if(yr.isInstancedMesh&&xa.instancingColor===!1&&yr.instanceColor!==null)Ga=!0;else if(yr.isInstancedMesh&&xa.instancingMorph===!0&&yr.morphTexture===null)Ga=!0;else if(yr.isInstancedMesh&&xa.instancingMorph===!1&&yr.morphTexture!==null)Ga=!0;else if(xa.envMap!==Ma)Ga=!0;else if(Pr.fog===!0&&xa.fog!==Jr)Ga=!0;else if(xa.numClippingPlanes!==void 0&&(xa.numClippingPlanes!==Ir.numPlanes||xa.numIntersection!==Ir.numIntersection))Ga=!0;else if(xa.vertexAlphas!==Aa)Ga=!0;else if(xa.vertexTangents!==Na)Ga=!0;else if(xa.morphTargets!==ga)Ga=!0;else if(xa.morphNormals!==Da)Ga=!0;else if(xa.morphColors!==ro)Ga=!0;else if(xa.morphTargetsCount!==Co)Ga=!0;else if(xa.numLightProbeGrids!==tu(vr.state.lightProbeGridArray))Ga=!0;else if(xa.outputColorSpace!==ea||xa.toneMapping!==Ya)Oi=!0}else Ga=!0,xa.__version=Pr.version;let wo=xa.currentProgram;if(Ga===!0||Oi===!0){if(wo=Oi===!0?mc(Pr,Er,yr,ea,Ya):Ds(Pr,Er,yr),br&&Pr.isNodeMaterial)br.onUpdateProgram(Pr,wo,xa)}let il=!1,Mi=!1,Fi=!1,ka=wo.getUniforms(),Eo=xa.uniforms;if(ta.useProgram(wo.program))il=!0,Mi=!0,Fi=!0;if(Pr.id!==qr)qr=Pr.id,Mi=!0;if(il||Fr!==ir){if(ta.buffers.depth.getReversed()&&ir.reversedDepth!==!0)ir._reversedDepth=!0,ir.updateProjectionMatrix();ka.setValue(Mr,"projectionMatrix",ir.projectionMatrix),ka.setValue(Mr,"viewMatrix",ir.matrixWorldInverse);let ho=ka.map.cameraPosition;if(ho!==void 0)ho.setValue(Mr,eo.setFromMatrixPosition(ir.matrixWorld));if(vo.logarithmicDepthBuffer)ka.setValue(Mr,"logDepthBufFC",2/(Math.log(ir.far+1)/Math.LN2));if(Pr.isMeshPhongMaterial||Pr.isMeshToonMaterial||Pr.isMeshLambertMaterial||Pr.isMeshBasicMaterial||Pr.isMeshStandardMaterial||Pr.isShaderMaterial)ka.setValue(Mr,"isOrthographic",ir.isOrthographicCamera===!0);if(Fr!==ir)Fr=ir,Mi=!0,Fi=!0}if(xa.needsLights){if(Do.state.sunShadowMap.length>0)ka.setValue(Mr,"sunShadowMap",Do.state.sunShadowMap,Ra);if(Do.state.directionalShadowMap.length>0)ka.setValue(Mr,"directionalShadowMap",Do.state.directionalShadowMap,Ra);if(Do.state.spotShadowMap.length>0)ka.setValue(Mr,"spotShadowMap",Do.state.spotShadowMap,Ra);if(Do.state.pointShadowMap.length>0)ka.setValue(Mr,"pointShadowMap",Do.state.pointShadowMap,Ra)}if(yr.isSkinnedMesh){ka.setOptional(Mr,yr,"bindMatrix"),ka.setOptional(Mr,yr,"bindMatrixInverse");let Qa=yr.skeleton;if(Qa){if(Qa.boneTexture===null)Qa.computeBoneTexture();ka.setValue(Mr,"boneTexture",Qa.boneTexture,Ra)}}if(yr.isBatchedMesh){if(ka.setOptional(Mr,yr,"batchingTexture"),ka.setValue(Mr,"batchingTexture",yr._matricesTexture,Ra),ka.setOptional(Mr,yr,"batchingIdTexture"),ka.setValue(Mr,"batchingIdTexture",yr._indirectTexture,Ra),ka.setOptional(Mr,yr,"batchingColorTexture"),yr._colorsTexture!==null)ka.setValue(Mr,"batchingColorTexture",yr._colorsTexture,Ra)}let Yo=Ur.morphAttributes;if(Yo.position!==void 0||Yo.normal!==void 0||Yo.color!==void 0)Ea.update(yr,Ur,wo);if(Mi||xa.receiveShadow!==yr.receiveShadow)xa.receiveShadow=yr.receiveShadow,ka.setValue(Mr,"receiveShadow",yr.receiveShadow);if((Pr.isMeshStandardMaterial||Pr.isMeshLambertMaterial||Pr.isMeshPhongMaterial)&&Pr.envMap===null&&Er.environment!==null)Eo.envMapIntensity.value=Er.environmentIntensity;if(Eo.dfgLUT!==void 0)Eo.dfgLUT.value=pg();if(Mi){if(ka.setValue(Mr,"toneMappingExposure",mr.toneMappingExposure),xa.needsLights)xc(Eo,Fi);if(Jr&&Pr.fog===!0)zr.refreshFogUniforms(Eo,Jr);if(zr.refreshMaterialUniforms(Eo,Pr,va,Ta,vr.state.transmissionRenderTarget[ir.id]),xa.needsLights&&xa.numLightProbeGrids>0){let Qa=_r,ho=0;for(let ti of vr.state.lightProbeGridArray){if(ti.texture===null)continue;Qa.textures[ho]=ti.texture,Qa.min[ho]=ti.boundingBox.min,Qa.max[ho]=ti.boundingBox.max,Qa.resolution[ho]=ti.resolution,Qa.intensity[ho]=ti.intensity,ho++}for(let ti in Qa)Qa[ti].length=ho;Eo.probesSH.value=Qa.textures,Eo.probesMin.value=Qa.min,Eo.probesMax.value=Qa.max,Eo.probesResolution.value=Qa.resolution,Eo.probesIntensity.value=Qa.intensity}Bs.upload(Mr,nu(xa),Eo,Ra)}if(Pr.isShaderMaterial&&Pr.uniformsNeedUpdate===!0)Bs.upload(Mr,nu(xa),Eo,Ra),Pr.uniformsNeedUpdate=!1;if(Pr.isSpriteMaterial)ka.setValue(Mr,"center",yr.center);if(ka.setValue(Mr,"modelViewMatrix",yr.modelViewMatrix),ka.setValue(Mr,"normalMatrix",yr.normalMatrix),ka.setValue(Mr,"modelMatrix",yr.matrixWorld),Pr.uniformsGroups!==void 0){let Qa=Pr.uniformsGroups;for(let ho=0,ti=Qa.length;ho<ti;ho++){let ou=Qa[ho];ia.update(ou,wo),ia.bind(ou,wo)}}return wo}function xc(ir,Er){ir.ambientLightColor.needsUpdate=Er,ir.sunLights.needsUpdate=Er,ir.sunLightShadows.needsUpdate=Er,ir.directionalLights.needsUpdate=Er,ir.directionalLightShadows.needsUpdate=Er,ir.pointLights.needsUpdate=Er,ir.pointLightShadows.needsUpdate=Er,ir.spotLights.needsUpdate=Er,ir.spotLightShadows.needsUpdate=Er,ir.rectAreaLights.needsUpdate=Er,ir.hemisphereLights.needsUpdate=Er}function gc(ir){return ir.isMeshLambertMaterial||ir.isMeshToonMaterial||ir.isMeshPhongMaterial||ir.isMeshStandardMaterial||ir.isShadowMaterial||ir.isShaderMaterial&&ir.lights===!0}this.getActiveCubeFace=function(){return Dr},this.getActiveMipmapLevel=function(){return Br},this.getRenderTarget=function(){return Tr},this.setRenderTargetTextures=function(ir,Er,Ur){let Pr=ba.get(ir);if(Pr.__autoAllocateDepthBuffer=ir.resolveDepthBuffer===!1,Pr.__autoAllocateDepthBuffer===!1)Pr.__useRenderToTexture=!1;ba.get(ir.texture).__webglTexture=Er,ba.get(ir.depthTexture).__webglTexture=Pr.__autoAllocateDepthBuffer?void 0:Ur,Pr.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(ir,Er){let Ur=ba.get(ir);Ur.__webglFramebuffer=Er,Ur.__useDefaultFramebuffer=Er===void 0},this.setRenderTarget=function(ir,Er=0,Ur=0){Tr=ir,Dr=Er,Br=Ur;let Pr=null,yr=!1,Jr=!1;if(ir){let ea=ba.get(ir);if(ea.__useDefaultFramebuffer!==void 0){ta.bindFramebuffer(Mr.FRAMEBUFFER,ea.__webglFramebuffer),Wr.copy(ir.viewport),ma.copy(ir.scissor),ca=ir.scissorTest,ta.viewport(Wr),ta.scissor(ma),ta.setScissorTest(ca),qr=-1;return}else if(ea.__webglFramebuffer===void 0)Ra.setupRenderTarget(ir);else if(ea.__hasExternalTextures)Ra.rebindTextures(ir,ba.get(ir.texture).__webglTexture,ba.get(ir.depthTexture).__webglTexture);else if(ir.depthBuffer){let Aa=ir.depthTexture;if(ea.__boundDepthTexture!==Aa){if(Aa!==null&&ba.has(Aa)&&(ir.width!==Aa.image.width||ir.height!==Aa.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ra.setupDepthRenderbuffer(ir)}}let ua=ir.texture;if(ua.isData3DTexture||ua.isDataArrayTexture||ua.isCompressedArrayTexture)Jr=!0;let Ma=ba.get(ir).__webglFramebuffer;if(ir.isWebGLCubeRenderTarget){if(Array.isArray(Ma[Er]))Pr=Ma[Er][Ur];else Pr=Ma[Er];yr=!0}else if(ir.samples>0&&Ra.useMultisampledRTT(ir)===!1)Pr=ba.get(ir).__webglMultisampledFramebuffer;else if(Array.isArray(Ma))Pr=Ma[Ur];else Pr=Ma;Wr.copy(ir.viewport),ma.copy(ir.scissor),ca=ir.scissorTest}else Wr.copy(na).multiplyScalar(va).round(),ma.copy(oa).multiplyScalar(va).round(),ca=Fa;if(Ur!==0)Pr=Lr;if(ta.bindFramebuffer(Mr.FRAMEBUFFER,Pr))ta.drawBuffers(ir,Pr);if(ta.viewport(Wr),ta.scissor(ma),ta.setScissorTest(ca),yr){let ea=ba.get(ir.texture);Mr.framebufferTexture2D(Mr.FRAMEBUFFER,Mr.COLOR_ATTACHMENT0,Mr.TEXTURE_CUBE_MAP_POSITIVE_X+Er,ea.__webglTexture,Ur)}else if(Jr){let ea=Er;for(let ua=0;ua<ir.textures.length;ua++){let Ma=ba.get(ir.textures[ua]);Mr.framebufferTextureLayer(Mr.FRAMEBUFFER,Mr.COLOR_ATTACHMENT0+ua,Ma.__webglTexture,Ur,ea)}}else if(ir!==null&&Ur!==0){let ea=ba.get(ir.texture);Mr.framebufferTexture2D(Mr.FRAMEBUFFER,Mr.COLOR_ATTACHMENT0,Mr.TEXTURE_2D,ea.__webglTexture,Ur)}qr=-1};function au(ir){let Er=ba.get(ir);if(Er.__readFormat!==ir.format||Er.__readType!==ir.type)Er.__readFormat=ir.format,Er.__readType=ir.type,Er.__formatReadable=vo.textureFormatReadable(ir.format),Er.__typeReadable=vo.textureTypeReadable(ir.type);return Er}if(this.readRenderTargetPixels=function(ir,Er,Ur,Pr,yr,Jr,ha,ea=0){if(!(ir&&ir.isWebGLRenderTarget)){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ua=ba.get(ir).__webglFramebuffer;if(ir.isWebGLCubeRenderTarget&&ha!==void 0)ua=ua[ha];if(Array.isArray(ua))ua=ua[0];if(ua){let Ma=ta.getBoundFramebuffer(Mr.READ_FRAMEBUFFER);ta.bindFramebuffer(Mr.READ_FRAMEBUFFER,ua);try{let Aa=ir.textures[ea],{format:Na,type:ga}=Aa;if(ir.textures.length>1)Mr.readBuffer(Mr.COLOR_ATTACHMENT0+ea);let Da=au(Aa);if(Da.__formatReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Da.__typeReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Er>=0&&Er<=ir.width-Pr&&(Ur>=0&&Ur<=ir.height-yr))Mr.readPixels(Er,Ur,Pr,yr,Vr.convert(Na),Vr.convert(ga),Jr)}finally{ta.bindFramebuffer(Mr.READ_FRAMEBUFFER,Ma)}}},this.readRenderTargetPixelsAsync=async function(ir,Er,Ur,Pr,yr,Jr,ha,ea=0){if(!(ir&&ir.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ua=ba.get(ir).__webglFramebuffer;if(ir.isWebGLCubeRenderTarget&&ha!==void 0)ua=ua[ha];if(Array.isArray(ua))ua=ua[0];if(ua)if(Er>=0&&Er<=ir.width-Pr&&(Ur>=0&&Ur<=ir.height-yr)){let Ma=ta.getBoundFramebuffer(Mr.READ_FRAMEBUFFER);ta.bindFramebuffer(Mr.READ_FRAMEBUFFER,ua);let Aa=ir.textures[ea],{format:Na,type:ga}=Aa;if(ir.textures.length>1)Mr.readBuffer(Mr.COLOR_ATTACHMENT0+ea);let Da=au(Aa);if(Da.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Da.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ro=Mr.createBuffer();Mr.bindBuffer(Mr.PIXEL_PACK_BUFFER,ro),Mr.bufferData(Mr.PIXEL_PACK_BUFFER,Jr.byteLength,Mr.STREAM_READ),Mr.readPixels(Er,Ur,Pr,yr,Vr.convert(Na),Vr.convert(ga),0),Mr.bindBuffer(Mr.PIXEL_PACK_BUFFER,null),ta.bindFramebuffer(Mr.READ_FRAMEBUFFER,Ma);let Ya=Mr.fenceSync(Mr.SYNC_GPU_COMMANDS_COMPLETE,0);return Mr.flush(),await or(Mr,Ya,4),Mr.bindBuffer(Mr.PIXEL_PACK_BUFFER,ro),Mr.getBufferSubData(Mr.PIXEL_PACK_BUFFER,0,Jr),Mr.bindBuffer(Mr.PIXEL_PACK_BUFFER,null),Mr.deleteBuffer(ro),Mr.deleteSync(Ya),Jr}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(ir,Er=null,Ur=0){let Pr=Math.pow(2,-Ur),yr=Math.floor(ir.image.width*Pr),Jr=Math.floor(ir.image.height*Pr),ha=Er!==null?Er.x:0,ea=Er!==null?Er.y:0;Ra.setTexture2D(ir,0),ta.activeTexture(Mr.TEXTURE0),Mr.copyTexSubImage2D(Mr.TEXTURE_2D,Ur,0,0,ha,ea,yr,Jr),ta.unbindTexture()},this.copyTextureToTexture=function(ir,Er,Ur=null,Pr=null,yr=0,Jr=0){let ha,ea,ua,Ma,Aa,Na,ga,Da,ro,Ya=ir.isCompressedTexture?ir.mipmaps[Jr]:ir.image;if(Ur!==null)ha=Ur.max.x-Ur.min.x,ea=Ur.max.y-Ur.min.y,ua=Ur.isBox3?Ur.max.z-Ur.min.z:1,Ma=Ur.min.x,Aa=Ur.min.y,Na=Ur.isBox3?Ur.min.z:0;else{let ka=Math.pow(2,-yr);if(ha=Math.floor(ir.width*ka),ea=Math.floor(ir.height*ka),ir.isDataArrayTexture)ua=Ya.depth;else if(ir.isData3DTexture)ua=Math.floor(Ya.depth*ka);else ua=1;Ma=0,Aa=0,Na=0}if(Pr!==null)ga=Pr.x,Da=Pr.y,ro=Pr.z;else ga=0,Da=0,ro=0;let qa=Vr.convert(Er.format),Co=Vr.convert(Er.type),xa;if(Er.isData3DTexture)Ra.setTexture3D(Er,0),xa=Mr.TEXTURE_3D;else if(Er.isDataArrayTexture||Er.isCompressedArrayTexture)Ra.setTexture2DArray(Er,0),xa=Mr.TEXTURE_2D_ARRAY;else Ra.setTexture2D(Er,0),xa=Mr.TEXTURE_2D;ta.activeTexture(Mr.TEXTURE0),ta.pixelStorei(Mr.UNPACK_FLIP_Y_WEBGL,Er.flipY),ta.pixelStorei(Mr.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Er.premultiplyAlpha),ta.pixelStorei(Mr.UNPACK_ALIGNMENT,Er.unpackAlignment);let Do=ta.getParameter(Mr.UNPACK_ROW_LENGTH),Ga=ta.getParameter(Mr.UNPACK_IMAGE_HEIGHT),Oi=ta.getParameter(Mr.UNPACK_SKIP_PIXELS),wo=ta.getParameter(Mr.UNPACK_SKIP_ROWS),il=ta.getParameter(Mr.UNPACK_SKIP_IMAGES);ta.pixelStorei(Mr.UNPACK_ROW_LENGTH,Ya.width),ta.pixelStorei(Mr.UNPACK_IMAGE_HEIGHT,Ya.height),ta.pixelStorei(Mr.UNPACK_SKIP_PIXELS,Ma),ta.pixelStorei(Mr.UNPACK_SKIP_ROWS,Aa),ta.pixelStorei(Mr.UNPACK_SKIP_IMAGES,Na);let Mi=ir.isDataArrayTexture||ir.isData3DTexture,Fi=Er.isDataArrayTexture||Er.isData3DTexture;if(ir.isDepthTexture){let ka=ba.get(ir),Eo=ba.get(Er),Yo=ba.get(ka.__renderTarget),Qa=ba.get(Eo.__renderTarget);ta.bindFramebuffer(Mr.READ_FRAMEBUFFER,Yo.__webglFramebuffer),ta.bindFramebuffer(Mr.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let ho=0;ho<ua;ho++){if(Mi)Mr.framebufferTextureLayer(Mr.READ_FRAMEBUFFER,Mr.COLOR_ATTACHMENT0,ba.get(ir).__webglTexture,yr,Na+ho),Mr.framebufferTextureLayer(Mr.DRAW_FRAMEBUFFER,Mr.COLOR_ATTACHMENT0,ba.get(Er).__webglTexture,Jr,ro+ho);Mr.blitFramebuffer(Ma,Aa,Ma+ha,Aa+ea,ga,Da,ga+ha,Da+ea,Mr.DEPTH_BUFFER_BIT,Mr.NEAREST)}ta.bindFramebuffer(Mr.READ_FRAMEBUFFER,null),ta.bindFramebuffer(Mr.DRAW_FRAMEBUFFER,null)}else if(yr!==0||ir.isRenderTargetTexture||ba.has(ir)){let ka=ba.get(ir),Eo=ba.get(Er);ta.bindFramebuffer(Mr.READ_FRAMEBUFFER,en),ta.bindFramebuffer(Mr.DRAW_FRAMEBUFFER,Rr);for(let Yo=0;Yo<ua;Yo++){if(Mi)Mr.framebufferTextureLayer(Mr.READ_FRAMEBUFFER,Mr.COLOR_ATTACHMENT0,ka.__webglTexture,yr,Na+Yo);else Mr.framebufferTexture2D(Mr.READ_FRAMEBUFFER,Mr.COLOR_ATTACHMENT0,Mr.TEXTURE_2D,ka.__webglTexture,yr);if(Fi)Mr.framebufferTextureLayer(Mr.DRAW_FRAMEBUFFER,Mr.COLOR_ATTACHMENT0,Eo.__webglTexture,Jr,ro+Yo);else Mr.framebufferTexture2D(Mr.DRAW_FRAMEBUFFER,Mr.COLOR_ATTACHMENT0,Mr.TEXTURE_2D,Eo.__webglTexture,Jr);if(yr!==0)Mr.blitFramebuffer(Ma,Aa,Ma+ha,Aa+ea,ga,Da,ga+ha,Da+ea,Mr.COLOR_BUFFER_BIT,Mr.NEAREST);else if(Fi)Mr.copyTexSubImage3D(xa,Jr,ga,Da,ro+Yo,Ma,Aa,ha,ea);else Mr.copyTexSubImage2D(xa,Jr,ga,Da,Ma,Aa,ha,ea)}ta.bindFramebuffer(Mr.READ_FRAMEBUFFER,null),ta.bindFramebuffer(Mr.DRAW_FRAMEBUFFER,null)}else if(Fi)if(ir.isDataTexture||ir.isData3DTexture)Mr.texSubImage3D(xa,Jr,ga,Da,ro,ha,ea,ua,qa,Co,Ya.data);else if(Er.isCompressedArrayTexture)Mr.compressedTexSubImage3D(xa,Jr,ga,Da,ro,Ya.width,Ya.height,ua,qa,Ya.data);else Mr.texSubImage3D(xa,Jr,ga,Da,ro,ha,ea,ua,qa,Co,Ya);else if(ir.isDataTexture)Mr.texSubImage2D(Mr.TEXTURE_2D,Jr,ga,Da,ha,ea,qa,Co,Ya.data);else if(ir.isCompressedTexture)Mr.compressedTexSubImage2D(Mr.TEXTURE_2D,Jr,ga,Da,Ya.width,Ya.height,qa,Ya.data);else Mr.texSubImage2D(Mr.TEXTURE_2D,Jr,ga,Da,ha,ea,qa,Co,Ya);if(ta.pixelStorei(Mr.UNPACK_ROW_LENGTH,Do),ta.pixelStorei(Mr.UNPACK_IMAGE_HEIGHT,Ga),ta.pixelStorei(Mr.UNPACK_SKIP_PIXELS,Oi),ta.pixelStorei(Mr.UNPACK_SKIP_ROWS,wo),ta.pixelStorei(Mr.UNPACK_SKIP_IMAGES,il),Jr===0&&Er.generateMipmaps===!0&&Er.mipmapsAutoUpdate===!0)Mr.generateMipmap(xa);ta.unbindTexture()},this.initRenderTarget=function(ir){if(ba.get(ir).__webglFramebuffer===void 0)Ra.setupRenderTarget(ir)},this.initTexture=function(ir){if(ir.isCubeTexture)Ra.setTextureCube(ir,0);else if(ir.isData3DTexture)Ra.setTexture3D(ir,0);else if(ir.isDataArrayTexture||ir.isCompressedArrayTexture)Ra.setTexture2DArray(ir,0);else Ra.setTexture2D(ir,0);ta.unbindTexture()},this.resetState=function(){Dr=0,Br=0,Tr=null,ta.reset(),Kr.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(k){this._outputColorSpace=k;let Te=this.getContext();Te.drawingBufferColorSpace=a._getDrawingBufferColorSpace(k),Te.unpackColorSpace=a._getUnpackColorSpace()}}var hl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Yu=([k,Te,se])=>{let Oe=document.createElementNS("http://www.w3.org/2000/svg",k);if(Object.keys(Te).forEach((We)=>{if(Te[We]!=null)Oe.setAttribute(We,String(Te[We]))}),se?.length)se.forEach((We)=>{let Rt=Yu(We);Oe.appendChild(Rt)});return Oe},Zu=(k,Te={})=>{let Oe={...hl,...Te};return Yu(["svg",Oe,k])};var ju=(...k)=>{let Te=new Set;for(let se of k){if(typeof se!=="string")continue;for(let Oe of se.split(/\s+/))if(Oe)Te.add(Oe)}return[...Te].join(" ")};var Xl=(k)=>{if(k==null||typeof k!=="object")return!1;for(let Te in k)if(Object.prototype.hasOwnProperty.call(k,Te)&&(Te.startsWith("aria-")||Te==="role"||Te==="title")&&k[Te]!=null)return!0;return!1};var $u=(k)=>{let Te="",se=!1;for(let Oe of k){if(Oe==="-"||Oe==="_"||Oe<=" "){se=Te.length>0;continue}if(Te.length===0)Te+=Oe.toLowerCase();else Te+=se?Oe.toUpperCase():Oe;se=!1}return Te};var Qu=(k)=>{let Te=$u(k);return Te.charAt(0).toUpperCase()+Te.slice(1)};var mg=(k)=>Array.from(k.attributes).reduce((Te,se)=>(Te[se.name]=se.value,Te),{}),Ju=(k)=>{if(typeof k==="string")return k.split(" ").filter(Boolean);if(!k||!k.class)return[];if(k.class&&typeof k.class==="string")return k.class.split(" ").filter(Boolean);if(k.class&&Array.isArray(k.class))return k.class.filter(Boolean);return[]},ql=(k,{nameAttr:Te,icons:se,attrs:Oe})=>{let We=k.getAttribute(Te);if(We==null)return;let Rt=Qu(We),It=se[Rt];if(!It)return console.warn(`${k.outerHTML} icon name was not found in the provided icons object.`);let Vn=mg(k),fr=Xl(Vn)||Xl(Oe)?{}:{"aria-hidden":"true"},rr={...hl,"data-lucide":We,...fr,...Oe,...Vn},sr=Ju(Vn),cr=Ju(Oe),ur=ju("lucide",`lucide-${We}`,...sr,...cr);if(ur)Object.assign(rr,{class:ur});let tr=Zu(It,rr);return k.parentNode?.replaceChild(tr,k)};var Kl=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var Yl=[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]];var Zl=[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4"}],["path",{d:"M9 14 4 9l5-5"}]];var jl=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M4 20v-7a4 4 0 0 1 4-4h12"}]];var $l=[["path",{d:"M10 10 7 7"}],["path",{d:"m10 14-3 3"}],["path",{d:"m14 10 3-3"}],["path",{d:"m14 14 3 3"}],["path",{d:"M14.205 4.139a4 4 0 1 1 5.439 5.863"}],["path",{d:"M19.637 14a4 4 0 1 1-5.432 5.868"}],["path",{d:"M4.367 10a4 4 0 1 1 5.438-5.862"}],["path",{d:"M9.795 19.862a4 4 0 1 1-5.429-5.873"}],["rect",{x:"10",y:"8",width:"4",height:"8",rx:"1"}]];var Ql=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Jl=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var ef=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var tf=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var nf=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var rf=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var xl=[["path",{d:"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"}],["circle",{cx:"16",cy:"5",r:"1",fill:"currentColor"}],["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}]];var af=[["path",{d:"M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8"}],["path",{d:"M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11"}],["path",{d:"M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988"}],["circle",{cx:"13",cy:"4",r:"1",fill:"currentColor"}]];var of=[["path",{d:"m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8"}],["path",{d:"m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325"}],["path",{d:"m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12"}],["circle",{cx:"14",cy:"4",r:"1",fill:"currentColor"}]];var sf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var lf=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];var ff=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var uf=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var df=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var Hs=({icons:k={},nameAttr:Te="data-lucide",attrs:se={},root:Oe=document,inTemplates:We}={})=>{if(!Object.values(k).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof Oe>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(Oe.querySelectorAll(`[${Te}]`)).forEach((It)=>ql(It,{nameAttr:Te,icons:k,attrs:se})),We)Array.from(Oe.querySelectorAll("template")).forEach((Vn)=>Hs({icons:k,nameAttr:Te,attrs:se,root:Vn.content,inTemplates:We}));if(Te==="data-lucide"){let It=Oe.querySelectorAll("[icon-name]");if(It.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(It).forEach((Vn)=>ql(Vn,{nameAttr:"icon-name",icons:k,attrs:se}))}};var cf={icons:{PersonWalking:of,PersonRunning:af,PersonCycling:xl,Eye:Ql,Bus:Yl,Map:nf,Video:df,Play:sf,Pause:rf,MapPin:tf,Landmark:ef,Store:lf,Trees:ff,ArrowUp:Kl,CornerUpLeft:Zl,CornerUpRight:jl,Undo2:uf,Flag:Jl,Drone:$l}};Hs(cf);var Ia=(k)=>document.querySelector(k),Qi=[];addEventListener("error",(k)=>Qi.push(k.message));addEventListener("unhandledrejection",(k)=>Qi.push(String(k.reason)));var ks=Ia("#loading");var Sa;try{let k=await fetch("city.json");if(!k.ok)throw Error("city.json "+k.status);Sa=await k.json()}catch(k){throw ks.classList.add("err"),ks.textContent="โหลดแผนที่ไม่ได้: "+k.message,k}var Gs=376,Ti=()=>{Gs=Gs+1831565813|0;let k=Math.imul(Gs^Gs>>>15,1|Gs);return k=k+Math.imul(k^k>>>7,61|k)^k,((k^k>>>14)>>>0)/4294967296},Bi=(k)=>k[Math.floor(Ti()*k.length)],xi=(k)=>(k+1)*2654435761>>>0,Ha=Wn.clamp,ai=(k)=>Math.atan2(Math.sin(k),Math.cos(k)),zo=Sa.box,ed=Math.max(...zo.map(Math.abs)),Ji=(k,Te,se=0)=>k>=zo[0]-se&&k<=zo[2]+se&&Te>=zo[1]-se&&Te<=zo[3]+se,Hi=Math.min(innerWidth,innerHeight)<700;function td(k,Te,se){let Oe=!1;for(let We=0,Rt=se.length-1;We<se.length;Rt=We++){let It=se[We],Vn=se[Rt];if(It[1]>Te!==Vn[1]>Te&&k<(Vn[0]-It[0])*(Te-It[1])/(Vn[1]-It[1])+It[0])Oe=!Oe}return Oe}var nd={type:"change"},mf={type:"start"},ad={type:"end"},gl=new Xn,rd=new O,hg=Math.cos(70*Wn.DEG2RAD),_o=new e,Oo=2*Math.PI,za={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pf=0.000001;class hf extends Ms{constructor(k,Te=null){super(k,Te);if(this.state=za.NONE,this.target=new e,this.cursor=new e,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:re.ROTATE,MIDDLE:re.DOLLY,RIGHT:re.PAN},this.touches={ONE:Xe.ROTATE,TWO:Xe.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new e,this._lastQuaternion=new U,this._lastTargetPosition=new e,this._quat=new U().setFromUnitVectors(k.up,new e(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ln,this._sphericalDelta=new ln,this._scale=1,this._panOffset=new e,this._rotateStart=new n,this._rotateEnd=new n,this._rotateDelta=new n,this._panStart=new n,this._panEnd=new n,this._panDelta=new n,this._dollyStart=new n,this._dollyEnd=new n,this._dollyDelta=new n,this._dollyDirection=new e,this._mouse=new n,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gg.bind(this),this._onPointerDown=xg.bind(this),this._onPointerUp=_g.bind(this),this._onContextMenu=Ag.bind(this),this._onMouseWheel=Eg.bind(this),this._onKeyDown=Mg.bind(this),this._onTouchStart=Tg.bind(this),this._onTouchMove=bg.bind(this),this._onMouseDown=Sg.bind(this),this._onMouseMove=vg.bind(this),this._interceptControlDown=Rg.bind(this),this._interceptControlUp=Cg.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(k){if(this._cursorStyle=k,k==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(k){super.connect(k),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=za.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(k){k.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=k}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(nd),this.update(),this.state=za.NONE}pan(k,Te){this._pan(k,Te),this.update()}dollyIn(k){this._dollyIn(k),this.update()}dollyOut(k){this._dollyOut(k),this.update()}rotateLeft(k){this._rotateLeft(k),this.update()}rotateUp(k){this._rotateUp(k),this.update()}update(k=null){let Te=this.object.position;if(_o.copy(Te).sub(this.target),_o.applyQuaternion(this._quat),this._spherical.setFromVector3(_o),this.autoRotate&&this.state===za.NONE)this._rotateLeft(this._getAutoRotationAngle(k));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let se=this.minAzimuthAngle,Oe=this.maxAzimuthAngle;if(isFinite(se)&&isFinite(Oe)){if(se<-Math.PI)se+=Oo;else if(se>Math.PI)se-=Oo;if(Oe<-Math.PI)Oe+=Oo;else if(Oe>Math.PI)Oe-=Oo;if(se<=Oe)this._spherical.theta=Math.max(se,Math.min(Oe,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(se+Oe)/2?Math.max(se,this._spherical.theta):Math.min(Oe,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let We=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Rt=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),We=Rt!=this._spherical.radius}if(_o.setFromSpherical(this._spherical),_o.applyQuaternion(this._quatInverse),Te.copy(this.target).add(_o),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Rt=null;if(this.object.isPerspectiveCamera){let It=_o.length();Rt=this._clampDistance(It*this._scale);let Vn=It-Rt;this.object.position.addScaledVector(this._dollyDirection,Vn),this.object.updateMatrixWorld(),We=!!Vn}else if(this.object.isOrthographicCamera){let It=new e(this._mouse.x,this._mouse.y,0);It.unproject(this.object);let Vn=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),We=Vn!==this.object.zoom;let fr=new e(this._mouse.x,this._mouse.y,0);fr.unproject(this.object),this.object.position.sub(fr).add(It),this.object.updateMatrixWorld(),Rt=_o.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Rt!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Rt).add(this.object.position);else if(gl.origin.copy(this.object.position),gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gl.direction))<hg)this.object.lookAt(this.target);else rd.setFromNormalAndCoplanarPoint(this.object.up,this.target),gl.intersectPlane(rd,this.target)}else if(this.object.isOrthographicCamera){let Rt=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Rt!==this.object.zoom)this.object.updateProjectionMatrix(),We=!0}if(this._scale=1,this._performCursorZoom=!1,We||this._lastPosition.distanceToSquared(this.object.position)>pf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pf||this._lastTargetPosition.distanceToSquared(this.target)>pf)return this.dispatchEvent(nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(k){if(k!==null)return Oo/60*this.autoRotateSpeed*k;else return Oo/60/60*this.autoRotateSpeed}_getZoomScale(k){let Te=Math.abs(k*0.01);return Math.pow(0.95,this.zoomSpeed*Te)}_rotateLeft(k){this._sphericalDelta.theta-=k}_rotateUp(k){this._sphericalDelta.phi-=k}_panLeft(k,Te){_o.setFromMatrixColumn(Te,0),_o.multiplyScalar(-k),this._panOffset.add(_o)}_panUp(k,Te){if(this.screenSpacePanning===!0)_o.setFromMatrixColumn(Te,1);else _o.setFromMatrixColumn(Te,0),_o.crossVectors(this.object.up,_o);_o.multiplyScalar(k),this._panOffset.add(_o)}_pan(k,Te){let se=this.domElement;if(this.object.isPerspectiveCamera){let Oe=this.object.position;_o.copy(Oe).sub(this.target);let We=_o.length();We*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*k*We/se.clientHeight,this.object.matrix),this._panUp(2*Te*We/se.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(k*(this.object.right-this.object.left)/this.object.zoom/se.clientWidth,this.object.matrix),this._panUp(Te*(this.object.top-this.object.bottom)/this.object.zoom/se.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(k){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=k;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(k){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=k;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(k,Te){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let se=this.domElement.getBoundingClientRect(),Oe=k-se.left,We=Te-se.top,{width:Rt,height:It}=se;this._mouse.x=Oe/Rt*2-1,this._mouse.y=-(We/It)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(k){return Math.max(this.minDistance,Math.min(this.maxDistance,k))}_handleMouseDownRotate(k){this._rotateStart.set(k.clientX,k.clientY)}_handleMouseDownDolly(k){this._updateZoomParameters(k.clientX,k.clientY),this._dollyStart.set(k.clientX,k.clientY)}_handleMouseDownPan(k){this._panStart.set(k.clientX,k.clientY)}_handleMouseMoveRotate(k){this._rotateEnd.set(k.clientX,k.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(Oo*this._rotateDelta.x/Te.clientHeight),this._rotateUp(Oo*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(k){if(this._dollyEnd.set(k.clientX,k.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(k){this._panEnd.set(k.clientX,k.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(k){if(this._updateZoomParameters(k.clientX,k.clientY),k.deltaY<0)this._dollyIn(this._getZoomScale(k.deltaY));else if(k.deltaY>0)this._dollyOut(this._getZoomScale(k.deltaY));this.update()}_handleKeyDown(k){let Te=!1;switch(k.code){case this.keys.UP:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateUp(Oo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Te=!0;break;case this.keys.BOTTOM:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateUp(-Oo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Te=!0;break;case this.keys.LEFT:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateLeft(Oo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Te=!0;break;case this.keys.RIGHT:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateLeft(-Oo*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Te=!0;break}if(Te)k.preventDefault(),this.update()}_handleTouchStartRotate(k){if(this._pointers.length===1)this._rotateStart.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),Oe=0.5*(k.pageY+Te.y);this._rotateStart.set(se,Oe)}}_handleTouchStartPan(k){if(this._pointers.length===1)this._panStart.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),Oe=0.5*(k.pageY+Te.y);this._panStart.set(se,Oe)}}_handleTouchStartDolly(k){let Te=this._getSecondPointerPosition(k),se=k.pageX-Te.x,Oe=k.pageY-Te.y,We=Math.sqrt(se*se+Oe*Oe);this._dollyStart.set(0,We)}_handleTouchStartDollyPan(k){if(this.enableZoom)this._handleTouchStartDolly(k);if(this.enablePan)this._handleTouchStartPan(k)}_handleTouchStartDollyRotate(k){if(this.enableZoom)this._handleTouchStartDolly(k);if(this.enableRotate)this._handleTouchStartRotate(k)}_handleTouchMoveRotate(k){if(this._pointers.length==1)this._rotateEnd.set(k.pageX,k.pageY);else{let se=this._getSecondPointerPosition(k),Oe=0.5*(k.pageX+se.x),We=0.5*(k.pageY+se.y);this._rotateEnd.set(Oe,We)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(Oo*this._rotateDelta.x/Te.clientHeight),this._rotateUp(Oo*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(k){if(this._pointers.length===1)this._panEnd.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),se=0.5*(k.pageX+Te.x),Oe=0.5*(k.pageY+Te.y);this._panEnd.set(se,Oe)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(k){let Te=this._getSecondPointerPosition(k),se=k.pageX-Te.x,Oe=k.pageY-Te.y,We=Math.sqrt(se*se+Oe*Oe);this._dollyEnd.set(0,We),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Rt=(k.pageX+Te.x)*0.5,It=(k.pageY+Te.y)*0.5;this._updateZoomParameters(Rt,It)}_handleTouchMoveDollyPan(k){if(this.enableZoom)this._handleTouchMoveDolly(k);if(this.enablePan)this._handleTouchMovePan(k)}_handleTouchMoveDollyRotate(k){if(this.enableZoom)this._handleTouchMoveDolly(k);if(this.enableRotate)this._handleTouchMoveRotate(k)}_addPointer(k){this._pointers.push(k.pointerId)}_removePointer(k){delete this._pointerPositions[k.pointerId];for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==k.pointerId){this._pointers.splice(Te,1);return}}_isTrackingPointer(k){for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==k.pointerId)return!0;return!1}_trackPointer(k){let Te=this._pointerPositions[k.pointerId];if(Te===void 0)Te=new n,this._pointerPositions[k.pointerId]=Te;Te.set(k.pageX,k.pageY)}_getSecondPointerPosition(k){let Te=k.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Te]}_customWheelEvent(k){let Te=k.deltaMode,se={clientX:k.clientX,clientY:k.clientY,deltaY:k.deltaY};switch(Te){case 1:se.deltaY*=16;break;case 2:se.deltaY*=100;break}if(k.ctrlKey&&!this._controlActive)se.deltaY*=10;return se}}function xg(k){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(k.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(k))return;if(this._addPointer(k),k.pointerType==="touch")this._onTouchStart(k);else this._onMouseDown(k);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function gg(k){if(this.enabled===!1)return;if(k.pointerType==="touch")this._onTouchMove(k);else this._onMouseMove(k)}function _g(k){switch(this._removePointer(k),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(k.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ad),this.state=za.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Te=this._pointers[0],se=this._pointerPositions[Te];this._onTouchStart({pointerId:Te,pageX:se.x,pageY:se.y});break}}function Sg(k){let Te;switch(k.button){case 0:Te=this.mouseButtons.LEFT;break;case 1:Te=this.mouseButtons.MIDDLE;break;case 2:Te=this.mouseButtons.RIGHT;break;default:Te=-1}switch(Te){case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(k),this.state=za.DOLLY;break;case re.ROTATE:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(k),this.state=za.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(k),this.state=za.ROTATE}break;case re.PAN:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(k),this.state=za.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(k),this.state=za.PAN}break;default:this.state=za.NONE}if(this.state!==za.NONE)this.dispatchEvent(mf)}function vg(k){switch(this.state){case za.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(k);break;case za.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(k);break;case za.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(k);break}}function Eg(k){if(this.enabled===!1||this.enableZoom===!1||this.state!==za.NONE)return;k.preventDefault(),this.dispatchEvent(mf),this._handleMouseWheel(this._customWheelEvent(k)),this.dispatchEvent(ad)}function Mg(k){if(this.enabled===!1)return;this._handleKeyDown(k)}function Tg(k){switch(this._trackPointer(k),this._pointers.length){case 1:switch(this.touches.ONE){case Xe.ROTATE:if(this.enableRotate===!1){this.state=za.NONE;break}this._handleTouchStartRotate(k),this.state=za.TOUCH_ROTATE;break;case Xe.PAN:if(this.enablePan===!1){this.state=za.NONE;break}this._handleTouchStartPan(k),this.state=za.TOUCH_PAN;break;default:this.state=za.NONE}break;case 2:switch(this.touches.TWO){case Xe.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(k),this.state=za.TOUCH_DOLLY_PAN;break;case Xe.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(k),this.state=za.TOUCH_DOLLY_ROTATE;break;default:this.state=za.NONE}break;default:this.state=za.NONE}if(this.state!==za.NONE)this.dispatchEvent(mf)}function bg(k){switch(this._trackPointer(k),this.state){case za.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(k),this.update();break;case za.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(k),this.update();break;case za.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(k),this.update();break;case za.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(k),this.update();break;default:this.state=za.NONE}}function Ag(k){if(this.enabled===!1)return;k.preventDefault()}function Rg(k){if(k.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Cg(k){if(k.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class xf extends V{constructor(k=document.createElement("div")){super();this.isCSS2DObject=!0,this.element=k,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new n(0.5,0.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(Te){if(Te.element&&Te.element instanceof Te.element.ownerDocument.defaultView.Element&&Te.element.parentNode!==null)Te.element.remove()})})}copy(k,Te){return super.copy(k,Te),this.element=k.element.cloneNode(!0),this.center=k.center,this.rotation2D=k.rotation2D,this}}var ss=new e,od=new o,id=new o,sd=new e,ld=new e;class gf{constructor(k={}){let Te=this,se,Oe,We,Rt,It={objects:new WeakMap},Vn=k.element!==void 0?k.element:document.createElement("div");Vn.style.overflow="hidden",this.domElement=Vn,this.sortObjects=!0,this.getSize=function(){return{width:se,height:Oe}},this.render=function(tr,er){if(tr.matrixWorldAutoUpdate===!0)tr.updateMatrixWorld();if(er.parent===null&&er.matrixWorldAutoUpdate===!0)er.updateMatrixWorld();if(od.copy(er.matrixWorldInverse),id.multiplyMatrices(er.projectionMatrix,od),rr(tr,tr,er),this.sortObjects)ur(tr)},this.setSize=function(tr,er){se=tr,Oe=er,We=se/2,Rt=Oe/2,Vn.style.width=tr+"px",Vn.style.height=er+"px"};function fr(tr){if(tr.isCSS2DObject)tr.element.style.display="none";for(let er=0,dr=tr.children.length;er<dr;er++)fr(tr.children[er])}function rr(tr,er,dr){if(tr.visible===!1){fr(tr);return}if(tr.isCSS2DObject){ss.setFromMatrixPosition(tr.matrixWorld),ss.applyMatrix4(id);let Qn=ss.z>=-1&&ss.z<=1&&tr.layers.test(dr.layers)===!0,$n=tr.element;if($n.style.display=Qn===!0?"":"none",Qn===!0){tr.onBeforeRender(Te,er,dr);let _r=100*tr.center.x,xr=100*tr.center.y;$n.style.transformOrigin=`${_r}% ${xr}%`;let vr=-tr.rotation2D,Sr=ss.x*We+We,Kn=-ss.y*Rt+Rt;if($n.style.transform=`translate(${-_r}%, ${-xr}%) translate(${Sr}px, ${Kn}px) rotate(${vr}rad)`,$n.parentNode!==Vn)Vn.appendChild($n);tr.onAfterRender(Te,er,dr)}let hr={distanceToCameraSquared:sr(dr,tr)};It.objects.set(tr,hr)}for(let Qn=0,$n=tr.children.length;Qn<$n;Qn++)rr(tr.children[Qn],er,dr)}function sr(tr,er){return sd.setFromMatrixPosition(tr.matrixWorld),ld.setFromMatrixPosition(er.matrixWorld),sd.distanceToSquared(ld)}function cr(tr){let er=[];return tr.traverseVisible(function(dr){if(dr.isCSS2DObject)er.push(dr)}),er}function ur(tr){let er=cr(tr).sort(function(Qn,$n){if(Qn.renderOrder!==$n.renderOrder)return $n.renderOrder-Qn.renderOrder;let hr=It.objects.get(Qn).distanceToCameraSquared,_r=It.objects.get($n).distanceToCameraSquared;return hr-_r}),dr=er.length;for(let Qn=0,$n=er.length;Qn<$n;Qn++)er[Qn].element.style.zIndex=dr-Qn}}}var fd=(k,Te,se)=>Promise.race([k,new Promise((Oe,We)=>setTimeout(()=>We(Error(`${se} did not answer in ${Te/1000} s`)),Te))]);async function ud(k,Te,se){let Oe="";if(Te!=="webgl")try{let Rt=navigator.gpu;if(!Rt)throw Error(Te==="webgpu"?"this browser has no WebGPU":"");if(!await fd(Rt.requestAdapter(),8000,"WebGPU adapter"))throw Error("WebGPU gave no adapter");let{startWebGPU:It}=await (su("379q4xaw"),import("./webgpu-379q4xaw.js")),Vn=await It(k,se,(fr)=>fd(fr,8000,"WebGPU device"));return{renderer:Vn.renderer,draw:Vn.draw,canvas:k,kind:"webgpu",why:""}}catch(Rt){Oe=String(Rt?.message??Rt);let It=k.cloneNode(!1);k.replaceWith(It),k=It}let We=new Wl({canvas:k,antialias:!0});return{renderer:We,draw:(Rt,It)=>We.render(Rt,It),canvas:k,kind:"webgl",why:Oe}}var zs=Ia("#stage"),oi=await ud(Ia("#c"),new URLSearchParams(location.search).get("gpu"),(k)=>Qi.push(k)),{renderer:fs,canvas:ii}=oi,dd=3200000,cd=15.466666666666669;fs.shadowMap.enabled=!0;fs.shadowMap.type=Ye;var bi=new gf;bi.domElement.className="labels";zs.appendChild(bi.domElement);var La=new Lt,pd=14937842;La.fog=new ls(pd,150,1500);var to=new D(55,1,0.2,9000),ao=to.clone(),Va=new hf(to,ii);Va.enableDamping=!0;Va.enablePan=!1;Va.mouseButtons={LEFT:re.ROTATE,MIDDLE:re.DOLLY,RIGHT:re.ROTATE};La.add(new Ut(16777215,12174004,1.15));var Ho=new Ot(16773590,2.1),md=new e(-0.55,1,0.4).normalize();Ho.castShadow=!0;Ho.shadow.mapSize.set(Hi?1024:2048,Hi?1024:2048);Ho.shadow.bias=-0.0004;Ho.shadow.normalBias=0.25;Ho.shadow.camera.near=10;Ho.shadow.camera.far=1400;La.add(Ho,Ho.target);var hd=(()=>{let k=new ee(4200,24,14),Te=k.attributes.position,se=[],Oe=new r(7846126),We=new r(pd),Rt=new r;for(let Vn=0;Vn<Te.count;Vn++)Rt.copy(We).lerp(Oe,Math.pow(Ha(Te.getY(Vn)/4200,0,1),0.6)),se.push(Rt.r,Rt.g,Rt.b);k.setAttribute("color",new c(se,3));let It=new d(k,new T({vertexColors:!0,side:m,fog:!1,depthWrite:!1,depthTest:!1}));return It.renderOrder=-50,It.frustumCulled=!1,La.add(It),It})(),ki=new d(new he(1,1).rotateX(-Math.PI/2),new rn({opacity:0.24,depthWrite:!1}));ki.position.y=0.03;ki.receiveShadow=!0;ki.renderOrder=2;La.add(ki);var xd=new Map,oo=[],_d=[],li=[],gd=(k)=>{let Te=k[0]+","+k[1],se=xd.get(Te);if(!se)se={id:oo.length,x:k[0],z:k[1],walk:[],car:[]},xd.set(Te,se),oo.push(se);return se},wg=(k)=>/_link$/.test(k)?8:/^(motorway|trunk|primary|secondary)/.test(k)?12:/^tertiary/.test(k)?10:6.5;{let k=Sa.places.find((Oe)=>Oe.k==="ours"),Te=60,se=null;if(k){for(let Oe of Sa.roads)if(Oe.f!==0)for(let We=0;We+1<Oe.p.length;We++){let[Rt,It]=Oe.p[We],Vn=Oe.p[We+1][0]-Rt,fr=Oe.p[We+1][1]-It,rr=Vn*Vn+fr*fr;if(!rr)continue;let sr=Ha(((k.at[0]-Rt)*Vn+(k.at[1]-It)*fr)/rr,0,1),cr=[Rt+Vn*sr,It+fr*sr],ur=Math.hypot(cr[0]-k.at[0],cr[1]-k.at[1]);if(ur<Te)Te=ur,se={p:Oe.p,i:We,q:cr}}}if(se&&Math.min(Math.hypot(se.q[0]-se.p[se.i][0],se.q[1]-se.p[se.i][1]),Math.hypot(se.q[0]-se.p[se.i+1][0],se.q[1]-se.p[se.i+1][1]))>3)se.p.splice(se.i+1,0,se.q)}for(let k of Sa.roads){let Te=0;for(let se=0;se<k.p.length-1;se++){let Oe=gd(k.p[se]),We=gd(k.p[se+1]);if(Oe===We)continue;let Rt=Math.hypot(We.x-Oe.x,We.z-Oe.z),It=wg(k.k),Vn=Te;Te+=Rt;let fr=(cr,ur,tr,er)=>{let dr={id:li.length,a:cr,b:ur,len:Rt,road:k,ux:(ur.x-cr.x)/Rt,uz:(ur.z-cr.z)/Rt,v:It,sa:tr,sb:er};return li.push(dr),dr},rr=fr(Oe,We,Vn,Te),sr=fr(We,Oe,Te,Vn);if(_d.push(rr),k.f!==0)Oe.walk.push(rr),We.walk.push(sr);if(k.c){if(Oe.car.push(rr),(We.inc||(We.inc=[])).push(rr),!k.one)We.car.push(sr),(Oe.inc||(Oe.inc=[])).push(sr);(Oe.nb||(Oe.nb=new Set)).add(We),(We.nb||(We.nb=new Set)).add(Oe)}}}var Pg=40,Zo=(k)=>Math.floor((k+ed+200)/Pg),Sd=new Map,_f=(k,Te,se,Oe,We,Rt)=>{for(let It=Zo(Math.min(Te,Oe));It<=Zo(Math.max(Te,Oe));It++)for(let Vn=Zo(Math.min(se,We));Vn<=Zo(Math.max(se,We));Vn++){let fr=It*1000+Vn,rr=k.get(fr);if(!rr)k.set(fr,rr=[]);rr.push(Rt)}};for(let k of _d)_f(Sd,k.a.x,k.a.z,k.b.x,k.b.z,k);var si={seg:null,d:0,x:0,z:0};function Wa(k,Te,se,Oe,We){let Rt=1/0;si.seg=null;for(let It=Zo(k-se);It<=Zo(k+se);It++)for(let Vn=Zo(Te-se);Vn<=Zo(Te+se);Vn++){let fr=Sd.get(It*1000+Vn);if(!fr)continue;for(let rr of fr){if(Oe&&!Oe(rr))continue;let sr=Ha(((k-rr.a.x)*rr.ux+(Te-rr.a.z)*rr.uz)/rr.len,0,1),cr=rr.a.x+(rr.b.x-rr.a.x)*sr,ur=rr.a.z+(rr.b.z-rr.a.z)*sr,tr=Math.hypot(k-cr,Te-ur),er=We?We(rr,tr):tr;if(er<Rt&&tr<=se)Rt=er,si.seg=rr,si.d=tr,si.x=cr,si.z=ur}}return si.seg?si:null}var Sf=(k,Te)=>k.road.H?k.road.H*Math.sin(Math.PI*Ha(k.sa+(k.sb-k.sa)*Te,0,k.road.len)/k.road.len):0,Lg=(k)=>k.road.b;function us(k,Te){let se=Wa(k,Te,14,Lg,(We,Rt)=>Rt-We.road.w/2);if(!se||se.d>se.seg.road.w/2+(se.seg.road.d?2.6:0.4))return 0;let Oe=se.seg;return Sf(Oe,Ha(((k-Oe.a.x)*Oe.ux+(Te-Oe.a.z)*Oe.uz)/Oe.len,0,1))}{let k=oo.reduce((se,Oe)=>Oe.walk.length&&Math.hypot(Oe.x,Oe.z)<Math.hypot(se.x,se.z)?Oe:se,{x:1e9,z:1e9}),Te=[k];k.main=!0;while(Te.length){let se=Te.pop();for(let Oe of se.walk)if(!Oe.b.main)Oe.b.main=!0,Te.push(Oe.b)}}var Vs=oo.filter((k)=>k.main),Vo=oo.filter((k)=>k.car.length),po=(k)=>k.road.f!==0&&k.a.main;function Po(k,Te){let se=Wa(k,Te,80,po);if(se)return Math.hypot(se.seg.a.x-k,se.seg.a.z-Te)<Math.hypot(se.seg.b.x-k,se.seg.b.z-Te)?se.seg.a:se.seg.b;return Vs.reduce((Oe,We)=>Math.hypot(We.x-k,We.z-Te)<Math.hypot(Oe.x-k,Oe.z-Te)?We:Oe)}var Gi=11,Ws=4,Xs=[],Ai=[];{let k=oo.filter((It)=>It.nb&&It.nb.size>2&&It.inc),Te=new Map(k.map((It)=>[It,It])),se=(It)=>{while(Te.get(It)!==It)It=Te.get(It);return It};for(let It of k)for(let Vn of It.car)if(Vn.len<34&&Te.has(Vn.b))Te.set(se(It),se(Vn.b));let Oe=Sa.street.signal,We=Oe.map((It)=>{let Vn=null,fr=32;for(let rr of k){let sr=Math.hypot(It[0]-rr.x,It[1]-rr.z);if(sr<fr)fr=sr,Vn=rr}return Vn});for(let It=0;It<Oe.length;It++)for(let Vn=It+1;Vn<Oe.length;Vn++)if(We[It]&&We[Vn]&&Math.hypot(Oe[It][0]-Oe[Vn][0],Oe[It][1]-Oe[Vn][1])<50)Te.set(se(We[It]),se(We[Vn]));let Rt=new Map;for(let It of k){let Vn=se(It);if(!Rt.has(Vn))Rt.set(Vn,{nodes:[],ph:[],ref:null,off:Rt.size*7.3%40,sig:!1,own:null,ownAt:0});It.box=Rt.get(Vn),It.box.nodes.push(It)}Oe.forEach((It,Vn)=>{if(Xs[Vn]=We[Vn]?We[Vn].box:null,We[Vn])We[Vn].box.sig=!0}),Ai.push(...Rt.values());for(let It of Ai)for(let Vn of It.nodes)for(let fr of Vn.inc){if(fr.a.box===It)continue;if(It.ref===null)It.ref=Math.atan2(fr.ux,fr.uz);if(fr.ph=(Math.round(ai(Math.atan2(fr.ux,fr.uz)-It.ref)/(Math.PI/2))%4+4)%4,!It.ph.includes(fr.ph))It.ph.push(fr.ph)}}function ps(k,Te,se){if(k.ph.length<2)return"g";let Oe=se/1000+k.off,We=(Gi+Ws)*k.ph.length,Rt=Oe-We*Math.floor(Oe/We),It=Math.floor(Rt/(Gi+Ws)),Vn=Rt-(Gi+Ws)*It;return k.ph[It]!==Te||Vn>=Gi?"r":Vn>=Gi-2.5?"y":"g"}var gi=/^(motorway|trunk|primary|secondary|tertiary)/,jo=3.1;for(let k of Sa.roads){let Te=k.k.replace("_link",""),se=/_link$/.test(k.k);if(k.d){let Oe={primary:k.one?3:4,secondary:k.one?2:2,trunk:2,motorway:2},We=se?1:Oe[Te]||(k.one?1:2),Rt=k.lanes||We;k.L=Math.max(1,k.one?Rt:Math.floor(Rt/2)),k.w=Math.max((k.one?k.L:k.L*2)*jo,gi.test(Te)?7:5)}else k.w=k.k==="pedestrian"?5:k.k==="service"?4:2.4;if(k.b){k.len=0;for(let Oe=0;Oe<k.p.length-1;Oe++)k.len+=Math.hypot(k.p[Oe+1][0]-k.p[Oe][0],k.p[Oe+1][1]-k.p[Oe][1]);k.H=Math.min(1.7,k.len*0.07)}}var fi=Sa.roads.filter((k)=>k.d),qs=Sa.roads.filter((k)=>!k.d),vf=qs.filter((k)=>k.k==="service");var vd=Vo.filter((k)=>!Ji(k.x,k.z,-40)),Ed=(k,Te)=>k.length?k:Te,_l=Ed(vd.filter((k)=>k.car.length),Vo),Sl=Ed(vd.filter((k)=>k.inc),Vo);var Ks=(k,Te)=>Te==="car"?k.len/k.v:k.len*(k.road.k==="steps"?Te==="bike"?30:1.5:1),yg=826427472;function Dg(){let k=new Map(Ai.map((rr,sr)=>[rr,sr])),Te=(rr)=>Int32Array.from(rr,(sr)=>sr.id),se=(rr)=>Float64Array.from(li,rr),Oe=(rr)=>Int32Array.from(li,rr),We=(rr)=>{let sr=new Int32Array(oo.length+1),cr=[];return oo.forEach((ur,tr)=>{sr[tr]=cr.length;for(let er of ur[rr])cr.push(er.id)}),sr[oo.length]=cr.length,[sr,Int32Array.from(cr)]},Rt=[Float64Array.of(jo,Gi,Ws),Oe((rr)=>rr.a.id),Oe((rr)=>rr.b.id),Oe((rr)=>rr.road.L||1),Oe((rr)=>rr.road.one?1:0),Oe((rr)=>rr.ph??-1),se((rr)=>rr.len),se((rr)=>rr.ux),se((rr)=>rr.uz),se((rr)=>Math.atan2(rr.ux,rr.uz)),se((rr)=>rr.v),Float64Array.from(oo,(rr)=>rr.x),Float64Array.from(oo,(rr)=>rr.z),Int32Array.from(oo,(rr)=>rr.box?k.get(rr.box):-1),...We("walk"),...We("car"),se((rr)=>Ks(rr,"walk")),se((rr)=>Ks(rr,"bike")),se((rr)=>Ks(rr,"car")),Int32Array.from(Ai,(rr)=>rr.sig?1:0),Int32Array.from(Ai,(rr)=>rr.ph.length),Int32Array.from(Ai.flatMap((rr)=>[0,1,2,3].map((sr)=>rr.ph[sr]??-1))),Float64Array.from(Ai,(rr)=>rr.off),Te(Vo),Te(_l),Te(Sl)],It=8+Rt.length*8,Vn=[yg,Rt.length];for(let rr of Rt)Vn.push(It,rr.length),It+=rr.byteLength+7&-8;let fr=new Uint8Array(It);return fr.set(new Uint8Array(Int32Array.from(Vn).buffer)),Rt.forEach((rr,sr)=>fr.set(new Uint8Array(rr.buffer),Vn[2+sr*2])),fr}var Za={x:null,bytes:0,why:"",i32:(k,Te)=>new Int32Array(Za.x.memory.buffer,k,Te),f64:(k,Te)=>new Float64Array(Za.x.memory.buffer,k,Te)};try{if(new URLSearchParams(location.search).get("engine")==="js")throw Error("?engine=js");let k=await fetch("engine.wasm");if(!k.ok)throw Error("engine.wasm "+k.status);let Te=await k.arrayBuffer(),{instance:se}=await WebAssembly.instantiate(Te,{}),Oe=se.exports,We=Dg(),Rt=Oe.alloc(We.length);if(!Rt)throw Error("no memory");new Uint8Array(Oe.memory.buffer,Rt,We.length).set(We);let It=Oe.init(Rt);if(It)throw Error("engine.wasm init "+It);Za.x=Oe,Za.bytes=Te.byteLength}catch(k){Za.why=String(k.message||k)}function Ef(k,Te,se){let Oe=oo.length,We=new Float64Array(Oe).fill(1/0),Rt=Array(Oe).fill(null),It=[[0,k.id]],Vn=se==="car"?"car":"walk";We[k.id]=0;let fr=(cr)=>{let ur=It.push(cr)-1;while(ur>0){let tr=ur-1>>1;if(It[tr][0]<=It[ur][0])break;[It[tr],It[ur]]=[It[ur],It[tr]],ur=tr}},rr=()=>{let cr=It[0],ur=It.pop();if(It.length){It[0]=ur;let tr=0;for(;;){let er=tr,dr=2*tr+1,Qn=dr+1;if(dr<It.length&&It[dr][0]<It[er][0])er=dr;if(Qn<It.length&&It[Qn][0]<It[er][0])er=Qn;if(er===tr)break;[It[er],It[tr]]=[It[tr],It[er]],tr=er}}return cr};while(It.length){let[cr,ur]=rr();if(cr>We[ur])continue;if(ur===Te.id)break;for(let tr of oo[ur][Vn]){let er=cr+Ks(tr,se);if(er<We[tr.b.id])We[tr.b.id]=er,Rt[tr.b.id]=tr,fr([er,tr.b.id])}}if(!Rt[Te.id])return null;let sr=[];for(let cr=Rt[Te.id];cr;cr=Rt[cr.a.id])sr.push(cr);return sr.reverse()}var Wo=(k)=>k.reduce((Te,se)=>Te+se.len,0),Ug={walk:0,bike:1,car:2},Mf=Za.x&&((k,Te,se)=>{let Oe=Za.x.route(k.id,Te.id,Ug[se]);if(Oe<0)return null;let We=Za.i32(Za.x.ptr(0),Oe),Rt=Array(Oe);for(let It=0;It<Oe;It++)Rt[It]=li[We[It]];return Rt}),io=Mf||Ef;var ra={view:"follow",tour:!0,speed:1,settle:0,car:null,drag:!1},Fo=new Set,No={f:0,t:0,run:!1},kr={stage:"off",rider:null,who:null,bus:null,path:null,cum:[],total:0,next:1,tag:null,steps:[]};var $o=new o,ui=new U,Xo=new e(0,1,0),Mo=new e,di=new e,ja=new e,zi=new e;var Tf={walk:1.5,run:4.2,bike:6.5},Ys={skin:[15911328,14724222,13209442,16177080],shirt:[15026235,15775538,3116891,4161488,9329600,15895100,16777215,2071208],pants:[3096150,4868682,7032634,3038282,8030100],hair:[1907224,3089436,4863268,10132122]};function Ng(k){let Te=new q,se=($n)=>new w({color:$n}),Oe=se(k.skin),We=se(k.shirt),Rt=se(k.pants),It=se(k.hair),Vn=se(2763306),fr=($n,hr,_r,xr,vr)=>{let Sr=new d($n,hr);return Sr.position.set(_r,xr,vr),Sr.castShadow=!0,Sr},rr=new q,sr=new q;sr.position.y=0.86,rr.add(sr),Te.add(rr),sr.add(fr(new Yn(0.23,0.4,4,10),We,0,0.28,0));let cr=new q;cr.position.set(0,0.88,0.02),cr.add(fr(new ee(0.28,16,12),Oe,0,0,0),fr(new ee(0.295,16,10,0,Math.PI*2,0,Math.PI*0.52),It,0,0.02,-0.03));for(let $n of[-0.1,0.1])cr.add(fr(new ee(0.04,8,6),Vn,$n,0,0.255));if(k.cap)cr.add(fr(new H(0.3,0.3,0.1,14),We,0,0.2,0),fr(new _(0.36,0.04,0.24),We,0,0.16,0.3));if(k.bag)sr.add(fr(new _(0.34,0.42,0.18),se(k.bag),0,0.3,-0.27));sr.add(cr);let ur=($n,hr,_r,xr,vr,Sr)=>{let Kn=new q;if(Kn.position.set($n,hr,0),Kn.add(fr(new Yn(xr,_r,3,8),vr,0,-_r/2-xr*0.4,0)),Sr)Kn.add(fr(new _(0.15,0.1,0.28),Vn,0,-_r-xr-0.08,0.06));else Kn.add(fr(new ee(xr*1.15,8,6),Oe,0,-_r-xr,0));return Kn},tr=ur(-0.12,0.84,0.62,0.095,Rt,!0),er=ur(0.12,0.84,0.62,0.095,Rt,!0),dr=ur(-0.32,0.5,0.4,0.07,We),Qn=ur(0.32,0.5,0.4,0.07,We);return rr.add(tr,er),sr.add(dr,Qn),Te.scale.setScalar(1.2),{g:Te,body:rr,upper:sr,head:cr,legL:tr,legR:er,armL:dr,armR:Qn}}function Ig(k){let Te=new q,se=(fr)=>new w({color:fr}),Oe=se(k),We=se(2236962),Rt=(fr,rr,sr,cr)=>{let ur=new e(...fr),tr=new e(...rr),er=new d(new H(sr,sr,ur.distanceTo(tr),6),cr);er.position.copy(ur).add(tr).multiplyScalar(0.5),er.quaternion.setFromUnitVectors(Xo,tr.clone().sub(ur).normalize()),er.castShadow=!0,Te.add(er)},It=[0.56,-0.56].map((fr)=>{let rr=new q;rr.position.set(0,0.36,fr);let sr=new d(new hs(0.33,0.035,6,20).rotateY(Math.PI/2),We);return sr.castShadow=!0,rr.add(sr,new d(new _(0.02,0.62,0.03),Oe),new d(new _(0.02,0.03,0.62),Oe)),Te.add(rr),rr});Rt([0,0.36,-0.56],[0,0.95,-0.22],0.03,Oe),Rt([0,0.95,-0.22],[0,0.98,0.42],0.03,Oe),Rt([0,0.45,0.02],[0,0.95,-0.22],0.03,Oe),Rt([0,0.45,0.02],[0,0.98,0.42],0.03,Oe),Rt([0,0.36,-0.56],[0,0.45,0.02],0.03,Oe),Rt([0,0.36,0.56],[0,1.12,0.4],0.03,Oe),Rt([-0.26,1.12,0.4],[0.26,1.12,0.4],0.025,We);let Vn=new d(new _(0.16,0.06,0.3),We);return Vn.position.set(0,1,-0.24),Te.add(Vn),Te.scale.setScalar(1.2),{g:Te,wheels:It}}var Bo=[];function bf(k,Te,se){let Oe={skin:Ys.skin[xi(se)%4],shirt:Ys.shirt[se%8],pants:Ys.pants[xi(se+3)%5],hair:Ys.hair[xi(se+7)%4],cap:se%3===1,bag:se%4===0?3497114:0},We={id:se,x:k.x,z:k.z,ang:Ti()*6.28,mode:Te,v:0,node:k,path:null,i:0,auto:!0,wait:0,ph:Ti()*6,dist:0,jit:(Ti()-0.5)*1.2,goal:null,person:Ng(Oe),bike:Ig(Ys.shirt[(se+3)%8])};return We.grp=new q,We.grp.add(We.person.g,We.bike.g),La.add(We.grp),Bo.push(We),We}function Md(k,Te){let{person:se,v:Oe}=k,We=k.mode==="bike",Rt=1-Math.exp(-Te*10);k.bike.g.visible=We;let It=0,Vn=0,fr=0,rr=0,sr=0,cr=0;if(We){k.ph+=Oe*Te*1.5,It=0.5,sr=-1,fr=0.5,cr=-1.05;for(let tr of k.bike.wheels)tr.rotation.x+=Oe*Te/0.4}else if(Oe>0.1){let tr=Oe>2.6;k.ph+=Oe*Te*(tr?2.3:4.1),It=tr?0.95:0.55,Vn=tr?1:0.5,fr=tr?0.2:0.03,rr=tr?0.09:0.035,cr=tr?-0.25:0}let ur=Math.sin(k.ph);se.legL.rotation.x+=(sr+ur*It-se.legL.rotation.x)*Rt,se.legR.rotation.x+=(sr-ur*It-se.legR.rotation.x)*Rt,se.armL.rotation.x+=(cr-ur*Vn-se.armL.rotation.x)*Rt,se.armR.rotation.x+=(cr+ur*Vn-se.armR.rotation.x)*Rt,se.upper.rotation.x+=(fr-se.upper.rotation.x)*Rt,se.head.rotation.x=-se.upper.rotation.x*0.8,se.body.position.y+=((We?0.2:Math.abs(ur)*rr)-se.body.position.y)*Rt,se.body.position.z+=((We?-0.2:0)-se.body.position.z)*Rt,k.y=us(k.x,k.z),k.grp.position.set(k.x,k.y,k.z),k.grp.rotation.y=k.ang}var pi={car:{n:"รถเก๋ง",share:0.6,len:4.6,half:0.95},truck:{n:"รถบรรทุก",share:0.12,len:7,half:1.2},bus:{n:"รถเมล์",share:0.1,len:9.1,half:1.25},songthaew:{n:"รถสองแถว",share:0.18,len:4.9,half:0.95}},Td=Object.values(pi).flatMap((k)=>Array(Math.round(k.share*50)).fill(k)),Og=(k)=>Td[k*17%Td.length],Qo={held:1,yield:2,give:4,lead:8,jam:16,red:32,turn:64,full:128},vl=(k)=>Object.entries(Qo).filter((Te)=>k&Te[1]).map((Te)=>Te[0]).join(" "),bd=2*Math.PI,ci=(k,Te)=>Math.sqrt(k*k+Te*Te),Fg=(k)=>k-bd*Math.floor((k+Math.PI)/bd),gs=(k,Te)=>k.road.one?((k.road.L-1)/2-Te)*jo:(k.road.L-0.5-Te)*jo,ms=(k)=>{let Te=k.path[k.i],se=k.d/Te.len;k.ux=Te.ux,k.uz=Te.uz,k.ix=Te.a.x+(Te.b.x-Te.a.x)*se+Te.uz*k.off,k.iz=Te.a.z+(Te.b.z-Te.a.z)*se-Te.ux*k.off},Rf=()=>({overtakes:0,laneChanges:0,hits:0,hitPairs:0,seconds:0,respawns:0,backups:0,trips:0,jams:[],walls:[],log:[],walkSteps:0,inWall:0}),Af=(k)=>k.path?k.path[k.i].road.n||k.path[k.i].road.k:"-",Cf=(k,Te)=>[Math.round(k.x),Math.round(k.z),Af(k),k.kind.n,vl(k.why),Te?"by "+Te.kind.n+" "+vl(Te.why):""],wf=(k,Te)=>[Math.round(k.x),Math.round(k.z),Af(k),Af(Te),k.kind.n+"/"+Te.kind.n];function El(k,Te){let se=()=>{Te=Te+1831565813|0;let nr=Math.imul(Te^Te>>>15,1|Te);return nr=nr+Math.imul(nr^nr>>>7,61|nr)^nr,((nr^nr>>>14)>>>0)/4294967296},Oe=(nr)=>nr[Math.floor(se()*nr.length)],We=[],Rt=Rf();function It(nr){for(let mr=0;mr<6;mr++){let wr=io(nr.node,Oe(Sl),"car");if(wr&&wr.length>1){nr.path=wr,nr.i=0,nr.d=0;return}}nr.node=Oe(Vo),nr.path=null}for(let nr=0;nr<k;nr++){let mr={id:nr,node:Oe(Vo),k:0.7+se()*0.5,x:0,z:0,ang:0,v:0,lane:0,off:0,path:null,kind:Og(nr),laneAt:0,i:0,d:0,ix:0,iz:0,ux:0,uz:0,y:0,passing:null,yieldTo:null,backing:0,giveT:0,giveWay:null,jam:!1,jamBy:null,jamT:0,jamSeen:!1,stuckT:0,odo:0,odoMark:0,holdUntil:0,why:0,merging:!1};for(let wr=0;wr<30;wr++){if(mr.node=Oe(Vo),It(mr),!mr.path)continue;if(mr.d=se()*mr.path[0].len,mr.off=gs(mr.path[0],0),ms(mr),mr.x=mr.ix,mr.z=mr.iz,mr.ang=Math.atan2(mr.ux,mr.uz),We.every((br)=>!br.path||ci(br.x-mr.x,br.z-mr.z)>16))break;mr.path=null}We.push(mr)}function Vn(nr,mr,wr,br){for(let Lr of We){if(Lr===nr||!Lr.path)continue;let en=Lr.x-nr.x,Rr=Lr.z-nr.z,Dr=en*nr.ux+Rr*nr.uz;if(Dr<-wr||Dr>br)continue;if(Math.abs(en*nr.uz-Rr*nr.ux-mr)<2.3)return!1}return!0}function fr(nr,mr,wr){if(nr.id>mr.id)[nr,mr]=[mr,nr];let br=mr.x-nr.x,Lr=mr.z-nr.z;return Math.abs(nr.ux*mr.ux+nr.uz*mr.uz)>0.7?Math.abs(br*nr.ux+Lr*nr.uz)<(nr.kind.len+mr.kind.len)/2-0.3+wr&&Math.abs(br*nr.uz-Lr*nr.ux)<nr.kind.half+mr.kind.half-0.25+wr:ci(br,Lr)<2.1+wr}function rr(nr,mr){let wr=mr.x-nr.x,br=mr.z-nr.z,Lr=nr.kind.len/2-0.25,en=nr.kind.half-0.2,Rr=mr.kind.len/2-0.25,Dr=mr.kind.half-0.2,Br=Math.abs(nr.ux*mr.ux+nr.uz*mr.uz),Tr=Math.abs(nr.ux*mr.uz-nr.uz*mr.ux);return Math.abs(wr*nr.ux+br*nr.uz)<Lr+Rr*Br+Dr*Tr&&Math.abs(wr*nr.uz-br*nr.ux)<en+Rr*Tr+Dr*Br&&Math.abs(wr*mr.ux+br*mr.uz)<Rr+Lr*Br+en*Tr&&Math.abs(wr*mr.uz-br*mr.ux)<Dr+Lr*Tr+en*Br}let sr=(nr,mr)=>fr(nr,mr,0.15)||rr(nr,mr);function cr(nr){for(let mr of We)if(mr!==nr&&mr.path&&Math.abs(mr.x-nr.x)<=14&&Math.abs(mr.z-nr.z)<=14&&sr(nr,mr))return mr;return null}let ur=["path","i","d","off","x","z","ix","iz","ux","uz","lane","node","ang","passing"],tr={},er={};function dr(nr){for(let mr=0;mr<40;mr++){if(nr.node=Oe(_l),nr.path=null,It(nr),!nr.path)continue;if(nr.lane=0,nr.off=gs(nr.path[0],0),nr.d=Math.min(1,nr.path[0].len/2),ms(nr),nr.x=nr.ix,nr.z=nr.iz,nr.ang=Math.atan2(nr.ux,nr.uz),nr.v=0,nr.passing=null,nr.backing=0,nr.giveT=0,nr.jam=!1,nr.stuckT=0,nr.odoMark=nr.odo,We.every((wr)=>wr===nr||!wr.path||ci(wr.x-nr.x,wr.z-nr.z)>25))return!0}return!1}let Qn=new Set,$n=new Set,hr=new Map,_r=new Map,xr=9,vr=9;function Sr(nr,mr,wr){for(let br=mr+1,Lr=0;br<nr.path.length&&Lr<60;Lr+=nr.path[br].len,br++){if(nr.path[br].a.box!==wr)break;let en=nr.path[br].b.box===wr,Rr=hr.get(nr.path[br]);if(Rr){for(let Dr of Rr)if(Dr!==nr&&Dr.v<0.6&&(en||Dr.d<12+nr.kind.len))return!1}}return!0}function Kn(nr,mr,wr){let br=(en,Rr)=>en.sig?ps(en,Rr.ph,mr)!=="r":en.own===Rr;hr.clear(),_r.clear();let Lr=(en,Rr,Dr)=>{let Br=_r.get(en);if(Br)Br.push([Rr,Dr]);else _r.set(en,[[Rr,Dr]])};for(let en of We){if(!en.path)continue;let Rr=en.path[en.i],Dr=hr.get(Rr);if(Dr)Dr.push(en);else hr.set(Rr,[en]);let Br=Rr.a.box;if(Br&&(Rr.b.box===Br||en.d<vr)){let Tr=en.i-1;while(Tr>=0&&en.path[Tr].a.box===Br)Tr--;if(Tr>=0)Lr(Br,en.path[Tr],-1)}for(let Tr=en.i,qr=Rr.len-en.d;Tr<en.path.length&&qr<xr+2+en.v*1.4;Tr++,qr+=Tr<en.path.length?en.path[Tr].len:0){let Fr=en.path[Tr].b.box;if(Fr&&en.path[Tr].a.box!==Fr&&Sr(en,Tr,Fr))Lr(Fr,en.path[Tr],qr)}}for(let[en,Rr]of _r){if(en.sig)continue;if(en.own&&Rr.some((Tr)=>Tr[0]===en.own&&Tr[1]<xr+3)&&!(mr-en.ownAt>14000&&Rr.some((Tr)=>Tr[0]!==en.own)&&!Rr.some((Tr)=>Tr[0]===en.own&&Tr[1]<4)))continue;let Dr=en.own,Br=null;for(let Tr of Rr)if((!Br||Tr[1]<Br[1])&&(Tr[0]!==Dr||Rr.every((qr)=>qr[0]===Dr)))Br=Tr;en.own=Br[0],en.ownAt=mr}for(let en of We){if(!en.path){if(!dr(en)){en.path=null;continue}}for(let Nr of ur)tr[Nr]=en[Nr];let Rr=!1,Dr=0;if(en.odo-en.odoMark>8)en.odoMark=en.odo,en.stuckT=0,en.jamSeen=!1;else if(!(en.holdUntil>mr)&&!(en.why&Qo.red&&!(en.why&Qo.full)))en.stuckT+=nr;if(en.jam)en.jamSeen=!0;if(en.jamT=en.jam?en.jamT+nr:0,!(en.backing>0)&&en.jamT>3&&en.jamBy&&en.jamBy.path){let Nr=!1,aa=en.id;for(let na=en.jamBy,oa=0;na&&na.jam&&oa<6;na=na.jamBy,oa++){if(na===en){Nr=!0;break}aa=Math.max(aa,na.id)}if(Nr&&aa===en.id||en.jamT>18)en.backing=7,en.giveWay=en.jamBy,en.giveT=6,en.jamT=0,en.passing=null,Rt.backups++}if(en.backing>0){let Nr=Math.min(2*nr,en.backing);en.backing-=Nr,en.d-=Nr,en.v=0,en.jam=!1;while(en.d<0&&en.i>0)en.i--,en.d+=en.path[en.i].len;if(en.d<0)en.d=0,en.backing=0;ms(en);{let aa=en.ix-en.x,na=en.iz-en.z,oa=ci(aa,na),Fa=Math.min(oa,Nr*1.5+0.5*nr);if(oa>0.000001)en.x+=aa/oa*Fa,en.z+=na/oa*Fa}if(cr(en)){for(let aa of ur)en[aa]=tr[aa];en.backing=0}continue}if(en.giveT>0)en.giveT-=nr;let Br=en.path[en.i],Tr=Br.v*en.k,qr=9+en.v*2.2,Fr=Tr,Wr=null,ma=1e9,ca=!1;for(let Nr of We){if(Nr===en||!Nr.path)continue;let aa=Nr.x-en.x,na=Nr.z-en.z,oa=aa*en.ux+na*en.uz;if(Math.abs(aa)<34&&Math.abs(na)<34){let $a=en.ux*Nr.ux+en.uz*Nr.uz>0.5;if(Nr.v>0.5&&($a?oa>0&&Math.abs(aa*en.uz-na*en.ux)>=1.9:en.id>Nr.id)&&Nr.yieldTo!==en)for(let bo=0.3,eo=Math.abs(en.ux*Nr.ux+en.uz*Nr.uz)<0.6;bo<=3;bo+=0.3){let uo=Math.max(en.v,3)*bo,Ao=Nr.v*bo,mo=aa+Nr.ux*Ao-en.ux*uo,yo=na+Nr.uz*Ao-en.uz*uo;if(eo?ci(mo,yo)<4.6:Math.abs(mo*en.uz-yo*en.ux)<en.kind.half+Nr.kind.half+0.3&&Math.abs(mo*en.ux+yo*en.uz)<(en.kind.len+Nr.kind.len)/2+1){ca=!0,en.yieldTo=Nr;break}}}{let $a=Math.abs(aa*en.uz-na*en.ux),fo=(en.kind.len+Nr.kind.len)/2+2;if((en.merging||Nr.merging)&&en.ux*Nr.ux+en.uz*Nr.uz>0.5&&$a>=1.2&&$a<4.2&&Math.abs(oa)<fo&&(oa>0.05||oa>-0.05&&en.id>Nr.id))Fr=Math.min(Fr,Math.max(0,Nr.v-2.5)),Rr=!0}if(oa<=0||oa>qr+8)continue;let Fa=Math.abs(aa*en.uz-na*en.ux),Ba=oa-(en.kind.len+Nr.kind.len)/2;if(en.ux*Nr.ux+en.uz*Nr.uz>0.5){if(Fa<1.9&&Ba<ma&&oa<qr+Nr.kind.len/2)Wr=Nr,ma=Ba}else if(Nr.v>0.5&&Ba<5&&Fa<2.4&&!(Nr.yieldTo===en&&en.id<Nr.id))ca=!0,en.yieldTo=Nr}if(!ca)en.yieldTo=null;for(let Nr=0,aa=-en.d;Nr<3&&en.i+Nr<en.path.length&&aa<qr+6;aa+=en.path[en.i+Nr].len,Nr++){let na=hr.get(en.path[en.i+Nr]);if(!na)continue;for(let oa of na){if(oa===en||Nr===0&&oa.d<=en.d)continue;if(Math.abs(oa.lane-en.lane)>0&&Nr===0&&Math.abs(oa.off-en.off)>2)continue;let Fa=aa+oa.d-(en.kind.len+oa.kind.len)/2;if(Fa<ma&&Fa<qr)Wr=oa,ma=Fa}}{let Nr=en.path[en.i+1];if(Nr&&Br.len-en.d<45&&en.lane>Nr.road.L-1)en.lane=Nr.road.L-1}if(Wr){let Nr=Wr.v<Tr-0.8,aa=Br.road.L;if(Nr&&aa>1&&en.lane<aa-1&&mr-en.laneAt>2500&&Vn(en,-jo,8,qr+6))en.lane++,en.laneAt=mr,en.passing=Wr,Rt.laneChanges++;else Fr=Math.min(Fr,ma<2.5?0:Wr.v+(ma-5)*0.7)}else if(en.lane>0&&mr-en.laneAt>4000&&Vn(en,jo,9,22))en.lane--,en.laneAt=mr,Rt.laneChanges++;if(en.passing){let Nr=en.passing;if((Nr.x-en.x)*en.ux+(Nr.z-en.z)*en.uz<-(en.kind.len+Nr.kind.len)/2)Rt.overtakes++,en.passing=null;else if(mr-en.laneAt>25000)en.passing=null}if(ca)Fr=0;if(en.giveT>0&&en.giveWay&&en.giveWay.path&&ci(en.giveWay.x-en.x,en.giveWay.z-en.z)<16)Fr=0,Rr=!0;for(let Nr=en.i,aa=Br.len-en.d;Nr<en.path.length&&aa<xr+2+en.v*1.4;Nr++,aa+=Nr<en.path.length?en.path[Nr].len:0){let na=en.path[Nr].b.box;if(!na||en.path[Nr].a.box===na)continue;if(br(na,en.path[Nr])&&(aa<=2||Sr(en,Nr,na)))continue;if(aa>xr-3)Fr=Math.min(Fr,Math.max(0,aa-xr)*0.9),Rr=!0,Dr=(na.sig?Qo.red:Qo.turn)|(br(na,en.path[Nr])?Qo.full:0);break}for(let Nr of wr){let aa=Nr.x-en.x,na=Nr.z-en.z,oa=aa*en.ux+na*en.uz;if(oa<0||oa>en.kind.len/2+4+en.v*0.9)continue;if(Math.abs(aa*en.uz-na*en.ux)<en.kind.half+0.9)Fr=0}if(en.holdUntil>mr)Fr=0;if(en.why=(Rr?Qo.held:0)|(ca?Qo.yield:0)|(en.giveT>0?Qo.give:0)|(Wr&&Fr<0.5?Qo.lead:0)|(en.jam?Qo.jam:0)|Dr,en.v+=Ha(Fr-en.v,-10*nr,2.6*nr),en.v<0)en.v=0;if(en.jam=!1,en.stuckT>(en.jamSeen?40:100)){en.stuckT=0,en.jamSeen=!1,Rt.respawns++,Rt.jams.push(Cf(en,en.jamBy));for(let Nr of ur)tr[Nr]=en[Nr];if(!dr(en))for(let Nr of ur)en[Nr]=tr[Nr];continue}let Gr=en.v*nr,Yr=Gr;while(Gr>0&&en.path){let Nr=en.path[en.i],aa=Nr.len-en.d;if(Gr<aa)en.d+=Gr,Gr=0;else if(Gr-=aa,en.d=0,en.node=Nr.b,++en.i>=en.path.length){if(!dr(en))for(let na of ur)en[na]=tr[na];Rt.trips++,Gr=0;break}else en.lane=Math.min(en.lane,en.path[en.i].road.L-1)}let pa=en.path[en.i],Ta=gs(pa,Math.min(en.lane,pa.road.L-1));en.merging=Math.abs(Ta-en.off)>0.3,en.off+=Ha(Ta-en.off,-2.2*nr,2.2*nr),ms(en);{let Nr=en.ix-en.x,aa=en.iz-en.z,na=ci(Nr,aa),oa=Math.min(na,en.v*nr*2.4+1.5*nr);if(na>40)en.x=en.ix,en.z=en.iz;else if(na>0.000001)en.x+=Nr/na*oa,en.z+=aa/na*oa}en.ang+=Fg(Math.atan2(en.ux,en.uz)-en.ang)*Math.min(1,nr*7);let va=cr(en);if(!va)en.odo+=Yr;if(va){let Nr=ci(va.x-en.x,va.z-en.z);for(let aa of ur)er[aa]=en[aa],en[aa]=tr[aa];if(sr(en,va)&&Nr>ci(va.x-en.x,va.z-en.z))for(let aa of ur)en[aa]=er[aa];else{for(let oa of ur)en[oa]=er[oa];en.off=tr.off,ms(en);let aa=(er.x-tr.x)*en.ux+(er.z-tr.z)*en.uz;en.x=tr.x+en.ux*Math.max(0,aa),en.z=tr.z+en.uz*Math.max(0,aa);let na=aa>0.001?cr(en):va;if(na){for(let oa of ur)en[oa]=tr[oa];en.v=0,en.jam=!0,en.jamBy=na}}}}Rt.seconds+=nr,$n.clear();for(let en=0;en<We.length;en++)for(let Rr=en+1;Rr<We.length;Rr++){let Dr=We[en],Br=We[Rr];if(!Dr.path||!Br.path)continue;let Tr=Br.x-Dr.x,qr=Br.z-Dr.z;if(Math.abs(Tr)>12||Math.abs(qr)>12)continue;if(Math.abs(Dr.ux*Br.ux+Dr.uz*Br.uz)>0.7?Math.abs(Tr*Dr.ux+qr*Dr.uz)<(Dr.kind.len+Br.kind.len)/2-0.3&&Math.abs(Tr*Dr.uz-qr*Dr.ux)<Dr.kind.half+Br.kind.half-0.25:ci(Tr,qr)<2.1){let ma=en+"-"+Rr;if($n.add(ma),!Qn.has(ma))Rt.hits++,Rt.log.push(wf(Dr,Br))}}Rt.hitPairs=$n.size,[Qn,$n]=[$n,Qn]}return{kind:"js",cars:We,traffic:Rt,step:Kn,rng:()=>Te>>>0,place(nr,mr,wr){Object.assign(nr,{path:mr,i:0,d:wr,lane:0,off:gs(mr[0],0),node:mr[0].a,v:0,passing:null,backing:0,giveT:0,jam:!1,stuckT:0,odoMark:nr.odo}),ms(nr),nr.x=nr.ix,nr.z=nr.iz,nr.ang=Math.atan2(nr.ux,nr.uz)},hold(nr,mr){nr.holdUntil=mr}}}var Ad=["k","x","z","ang","v","off","d","ix","iz","ux","uz","laneAt","backing","giveT","jamT","stuckT","odo","odoMark","holdUntil"],Bg=19,Hg=20,Rd=232,so={node:0,lane:1,on:2,i:3,plen:4,pathId:6,passing:7,yieldTo:8,giveWay:9,jamBy:10,jam:11,jamSeen:12,merging:13,why:14},kg=["overtakes","laneChanges","hits","hitPairs","respawns","backups","trips"],Gg=64,Cd=256;function wd(k,Te){let se=Za.x,Oe=El(k,Te),We=Oe.cars,Rt=Rf(),It=new Int32Array(k);if(se.cars_init(k,Cd,Oe.rng()|0))throw Error("engine.wasm: no memory for the vehicles");let Vn=se.ptr(1),fr=(tr)=>Za.f64(Vn+tr*Rd,21),rr=(tr)=>Za.i32(Vn+tr*Rd+168,16),sr=(tr,er,dr)=>{Za.i32(se.ptr(0),er.length).set(er.map((Qn)=>Qn.id)),se.place(tr,er.length,dr)},cr=(tr)=>tr<0?null:We[tr];function ur(tr){let er=We[tr],dr=fr(tr),Qn=rr(tr);for(let $n=0;$n<Ad.length;$n++)er[Ad[$n]]=dr[$n];if(er.node=oo[Qn[so.node]],er.lane=Qn[so.lane],er.i=Qn[so.i],er.why=Qn[so.why],er.passing=cr(Qn[so.passing]),er.yieldTo=cr(Qn[so.yieldTo]),er.giveWay=cr(Qn[so.giveWay]),er.jamBy=cr(Qn[so.jamBy]),er.jam=!!Qn[so.jam],er.jamSeen=!!Qn[so.jamSeen],er.merging=!!Qn[so.merging],!Qn[so.on])er.path=null,It[tr]=0;else if(It[tr]!==Qn[so.pathId])It[tr]=Qn[so.pathId],er.path=Array.from(Za.i32(se.path_ptr(tr),Qn[so.plen]),($n)=>li[$n])}for(let tr of We){let er=fr(tr.id),dr=rr(tr.id);if(er[0]=tr.k,er[Bg]=tr.kind.len,er[Hg]=tr.kind.half,dr[so.node]=tr.node.id,dr[so.passing]=dr[so.yieldTo]=dr[so.giveWay]=dr[so.jamBy]=-1,tr.path)sr(tr.id,tr.path,tr.d),It[tr.id]=rr(tr.id)[so.pathId]}return{kind:"wasm",cars:We,traffic:Rt,rng:()=>se.rng()>>>0,step(tr,er,dr){let Qn=Math.min(Cd,dr.length),$n=Za.f64(se.ptr(2),Qn*2);for(let _r=0;_r<Qn;_r++)$n[_r*2]=dr[_r].x,$n[_r*2+1]=dr[_r].z;se.step(tr,er,Qn);for(let _r=0;_r<k;_r++)ur(_r);let hr=Za.i32(se.ptr(4),9);kg.forEach((_r,xr)=>{Rt[_r]=hr[xr]}),Rt.seconds+=tr;for(let _r of[0,1])for(let xr=0;xr<hr[7+_r];xr++){let[vr,Sr,Kn,nr,mr,wr,br,Lr]=Za.f64(se.ptr(3)+(_r*Gg+xr)*64,8),en=(Rr,Dr,Br)=>({...We[Rr],x:Kn,z:nr,path:[li[Dr]],i:0,why:Br});if(_r)Rt.log.push(wf(en(vr,mr,br),en(Sr,wr,Lr)));else Rt.jams.push(Cf(en(vr,mr,br),Sr<0?null:en(Sr,mr,Lr)))}},place(tr,er,dr){sr(tr.id,er,dr),ur(tr.id),tr.path=er},hold(tr,er){fr(tr.id)[18]=er,tr.holdUntil=er}}}function Ss(k,Te=!1){let se=k[0].index!==null,Oe=new Set(Object.keys(k[0].attributes)),We=new Set(Object.keys(k[0].morphAttributes)),Rt={},It={},Vn=k[0].morphTargetsRelative,fr=new S;fr.morphTargetsRelative=Vn;let rr=0;for(let sr=0;sr<k.length;++sr){let cr=k[sr],ur=0,tr=0;if(se!==(cr.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+sr+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let er in cr.attributes){if(!Oe.has(er))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+sr+'. All geometries must have compatible attributes; make sure "'+er+'" attribute exists among all geometries, or in none of them.'),null;if(Rt[er]===void 0)Rt[er]=[];Rt[er].push(cr.attributes[er]),ur++}if(ur!==Oe.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+sr+". Make sure all geometries have the same number of attributes."),null;if(Vn!==cr.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+sr+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let er in cr.morphAttributes){if(!We.has(er))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+sr+".  .morphAttributes must be consistent throughout all geometries."),null;if(cr.morphAttributes[er].length!==k[0].morphAttributes[er].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+sr+'. All geometries must have the same number of morph targets for the "'+er+'" morph attribute.'),null;if(It[er]===void 0)It[er]=[];It[er].push(cr.morphAttributes[er]),tr++}if(tr!==We.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+sr+". Make sure all geometries have the same number of morph attributes."),null;if(Te){let er;if(se)er=cr.index.count;else if(cr.attributes.position!==void 0)er=cr.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+sr+". The geometry must have either an index or a position attribute"),null;fr.addGroup(rr,er,sr),rr+=er}}if(se){let sr=0,cr=[];for(let ur=0;ur<k.length;++ur){let tr=k[ur].index;for(let er=0;er<tr.count;++er)cr.push(tr.getX(er)+sr);sr+=k[ur].attributes.position.count}fr.setIndex(cr)}for(let sr in Rt){let cr=Pd(Rt[sr]);if(!cr)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+sr+" attribute."),null;fr.setAttribute(sr,cr)}for(let sr in It){let cr=It[sr][0].length;if(cr===0)continue;fr.morphAttributes=fr.morphAttributes||{},fr.morphAttributes[sr]=[];for(let ur=0;ur<cr;++ur){let tr=[];for(let dr=0;dr<It[sr].length;++dr)tr.push(It[sr][dr][ur]);let er=Pd(tr);if(!er)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+sr+" morphAttribute."),null;fr.morphAttributes[sr].push(er)}}return fr}function Pd(k){let Te,se,Oe,We=-1,Rt=0;for(let rr=0;rr<k.length;++rr){let sr=k[rr];if(Te===void 0)Te=sr.array.constructor;if(Te!==sr.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(se===void 0)se=sr.itemSize;if(se!==sr.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Oe===void 0)Oe=sr.normalized;if(Oe!==sr.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let cr=sr.isInterleavedBufferAttribute?f:sr.gpuType;if(We===-1)We=cr;if(We!==cr)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Rt+=sr.count*se}let It=new Te(Rt),Vn=new X(It,se,Oe),fr=0;for(let rr=0;rr<k.length;++rr){let sr=k[rr];if(sr.isInterleavedBufferAttribute){let cr=fr/se;for(let ur=0,tr=sr.count;ur<tr;ur++)for(let er=0;er<se;er++){let dr=sr.getComponent(ur,er);Vn.setComponent(ur+cr,er,dr)}}else It.set(sr.array,fr);fr+=sr.count*se}if(We!==void 0)Vn.gpuType=We;return Vn}var zg=new Float64Array(1),gT=new Int32Array(zg.buffer);var _i=(k,Te,se,Oe)=>{k=k.index?k.toNonIndexed():k,k.deleteAttribute("uv");let We=k.attributes.position.count,Rt=new Float32Array(We*3);for(let It=0;It<We;It++)Rt[It*3]=Te,Rt[It*3+1]=se,Rt[It*3+2]=Oe;return k.setAttribute("color",new X(Rt,3)),k},lo=(k,Te,se,Oe,We,Rt,It)=>_i(new _(k,Te,se).translate(Oe,We,Rt),...It),Pf=(k,Te,se)=>k.flatMap((Oe)=>[se,-se].map((We)=>_i(new H(Te,Te,0.35,12).rotateX(Math.PI/2).translate(Oe,Te,We),0.07,0.07,0.07))),vs=[1,1,1],mi=[0.1,0.14,0.13],Vg=[0.8,0.82,0.8],Ml=[1,1,0.8],Tl=[0.9,0.1,0.1],bl=(k,Te=1)=>Ss(k).rotateY(-Math.PI/2).scale(Te,Te,Te),Ld=()=>bl([lo(1.7,2,2.2,2.7,1.6,0,vs),lo(0.1,0.8,1.9,3.56,2.1,0,mi),lo(1,0.7,2.24,2.9,2.1,0,mi),lo(5,2.3,2.3,-0.8,2.15,0,Vg),lo(6.8,0.3,1.8,0,0.75,0,mi),lo(0.08,0.25,1.9,3.57,0.95,0,Ml),lo(0.08,0.25,1.9,-3.32,0.95,0,Tl),...Pf([2.5,-1.4,-2.4],0.5,1)]),yd=()=>bl([lo(9,2.5,2.4,0,1.75,0,vs),lo(8.3,0.85,2.44,-0.1,2.25,0,mi),lo(0.1,1.3,2.1,4.48,2.05,0,mi),lo(0.08,0.25,2,4.52,0.85,0,Ml),lo(0.08,0.3,2,-4.52,0.95,0,Tl),...Pf([3,-2.8],0.5,1.05)]),Dd=()=>bl([lo(4.8,0.65,1.8,0,0.75,0,vs),lo(1.3,0.75,1.65,0.85,1.4,0,vs),lo(0.08,0.55,1.5,1.5,1.45,0,mi),lo(1,0.45,1.68,0.85,1.5,0,mi),lo(2.7,0.14,1.85,-1.1,2.2,0,vs),lo(2.5,0.5,1.7,-1.1,1.35,0,[0.85,0.8,0.7]),...[[0.15,0.85],[0.15,-0.85],[-2.35,0.85],[-2.35,-0.85]].map(([k,Te])=>lo(0.09,1.1,0.09,k,1.65,Te,vs)),lo(0.08,0.2,1.5,2.42,0.8,0,Ml),lo(0.08,0.2,1.5,-2.42,0.8,0,Tl),...Pf([1.5,-1.5],0.4,0.85)]);function Ud(){let k=new ze;return[[-2.25,0.3],[2.25,0.3],[2.3,0.8],[1.45,0.98],[0.65,1.5],[-1.15,1.5],[-1.95,1.02],[-2.3,0.92]].forEach((Te,se)=>se?k.lineTo(Te[0],Te[1]):k.moveTo(Te[0],Te[1])),bl([_i(new cs(k,{depth:1.8,bevelEnabled:!1}).translate(0,0,-0.9),1,1,1),_i(new _(1.7,0.4,1.86).translate(-0.25,1.2,0),...mi),_i(new _(0.75,0.05,1.6).rotateZ(-0.58).translate(1.06,1.25,0),...mi),_i(new _(0.85,0.05,1.6).rotateZ(0.54).translate(-1.56,1.27,0),...mi),_i(new _(0.08,0.2,1.5).translate(2.29,0.66,0),...Ml),_i(new _(0.08,0.18,1.5).translate(-2.29,0.8,0),...Tl),...[[1.4,0.9],[1.4,-0.9],[-1.4,0.9],[-1.4,-0.9]].map(([Te,se])=>_i(new H(0.37,0.37,0.3,14).rotateX(Math.PI/2).translate(Te,0.37,se),0.07,0.07,0.07))])}var Nd=Math.min(400,Math.max(1,Number(new URLSearchParams(location.search).get("cars"))||(Hi?40:80))),Lf=Za.x?wd(Nd,376):El(Nd,376),{cars:qo,traffic:Vi,place:Id,hold:Al}=Lf,Od=Lf.kind;var Wg=[16777215,14673121,4872786,13191754,4161464,15722450,10725798,14725692],Xg=[[pi.car,Ud,Wg],[pi.truck,Ld,[16777215,4161464,14725692,5934938]],[pi.bus,yd,[15722450,8369109,15234874]],[pi.songthaew,Dd,[13120043]]],yf=[],Fd=[];for(let[k,Te,se]of Xg){let Oe=qo.filter((Rt)=>Rt.kind===k),We=new ke(Te(),new w({vertexColors:!0}),Math.max(1,Oe.length));We.count=Oe.length,We.frustumCulled=!1,We.castShadow=!0,La.add(We),Fd.push(We),Oe.forEach((Rt,It)=>{yf[Rt.id]={mesh:We,slot:It},We.setColorAt(It,new r(Bi(se)))})}function Bd(k,Te){let{mesh:se,slot:Oe}=yf[k];se.setColorAt(Oe,new r(Te)),se.instanceColor.needsUpdate=!0}var qg=new o().makeScale(0,0,0);function Df(k,Te){Lf.step(k,Te,kr.rider?Bo.filter((se)=>se!==kr.rider):Bo)}function Hd(){for(let k of qo){let{mesh:Te,slot:se}=yf[k.id];if(!k.path){Te.setMatrixAt(se,qg);continue}let Oe=k.path[k.i];k.y=Sf(Oe,k.d/Oe.len),Te.setMatrixAt(se,$o.compose(Mo.set(k.x,k.y,k.z),ui.setFromAxisAngle(Xo,k.ang),di.setScalar(1.08)))}for(let k of Fd)k.instanceMatrix.needsUpdate=!0}var Uf=(k)=>{let Te=new ze;return k.forEach((se,Oe)=>Oe?Te.lineTo(se[0],-se[1]):Te.moveTo(se[0],-se[1])),Te},kd=(k)=>new T({color:k,side:p,depthWrite:!1,depthTest:!1});function Zs(k,Te,se){let Oe=[];for(let It of k)if(It.length>2)try{Oe.push(new qe(Uf(It)))}catch{}if(!Oe.length)return;let We=Ss(Oe);We.rotateX(-Math.PI/2);let Rt=new d(We,kd(Te));Rt.renderOrder=se-30,La.add(Rt)}var Ri=(k,Te,se,Oe,We,Rt)=>{let It=Math.hypot(Oe-Te,We-se);if(!It)return;let Vn=-(We-se)/It*Rt,fr=(Oe-Te)/It*Rt;k.push(Te+Vn,0,se+fr,Oe+Vn,0,We+fr,Oe-Vn,0,We-fr,Te+Vn,0,se+fr,Oe-Vn,0,We-fr,Te-Vn,0,se-fr)};function Jo(k,Te,se){if(!k.length)return null;let Oe=new S;Oe.setAttribute("position",new c(k,3));let We=new d(Oe,kd(Te));return We.renderOrder=se-30,We.frustumCulled=!1,La.add(We),We}function Wi(k,Te,se,Oe=0){let We=[];for(let Rt of k){let It=Rt.w/2+Oe;for(let Vn=0;Vn<Rt.p.length-1;Vn++){let[fr,rr]=Rt.p[Vn],[sr,cr]=Rt.p[Vn+1],ur=Math.hypot(sr-fr,cr-rr);if(!ur)continue;let tr=(sr-fr)/ur*It*0.45,er=(cr-rr)/ur*It*0.45;Ri(We,fr-tr,rr-er,sr+tr,cr+er,It)}}return Jo(We,Te,se)}function js(k,Te,se,Oe,We,Rt){let It=0,Vn=Oe+We;for(let fr=0;fr<Te.length-1;fr++){let[rr,sr]=Te[fr],[cr,ur]=Te[fr+1],tr=Math.hypot(cr-rr,ur-sr);if(!tr)continue;let er=(cr-rr)/tr,dr=(ur-sr)/tr,Qn=rr+dr*se,$n=sr-er*se;for(let hr=0;hr<tr;){let _r=It<Oe,xr=Math.min(tr-hr,(_r?Oe:Vn)-It);if(_r)Ri(k,Qn+er*hr,$n+dr*hr,Qn+er*(hr+xr),$n+dr*(hr+xr),Rt);hr+=xr,It=(It+xr)%Vn}}}var Gd=new Map;{let k=[15985367,16183783,15326403,15917001,14674140,14542574,15784403,15131354,16447214,15390648].map((dr)=>new r(dr)),Te=[12170410,11117466,12761517,10133667,11563098,9409935].map((dr)=>new r(dr)),se=new r(16511452),Oe=new r(13129003),We=[],Rt=[],It=[],Vn=[],fr=[];Sa.buildings.forEach((dr,Qn)=>{let $n=dr.p;if($n.length<3)return;let hr=0;for(let Lr=0,en=$n.length-1;Lr<$n.length;en=Lr++)hr+=$n[en][0]*$n[Lr][1]-$n[Lr][0]*$n[en][1];if(hr<0)$n=$n.slice().reverse();let _r=xi(Qn),xr=dr.h||(dr.t?12:dr.k==="h"?6.4:dr.k==="r"?3.6:dr.k==="a"?19.2:3.2*(2+_r%3));dr.hh=xr;let vr=dr.t?se:k[_r%k.length],Sr=dr.t?Oe:Te[(_r>>>5)%Te.length],Kn=Math.max(1,Math.round(xr/3.2));for(let Lr=0;Lr<$n.length;Lr++){let en=$n[Lr],Rr=$n[(Lr+1)%$n.length],Dr=Rr[0]-en[0],Br=Rr[1]-en[1],Tr=Math.hypot(Dr,Br);if(Tr<0.05)continue;let qr=Br/Tr,Fr=-Dr/Tr,Wr=Tr<2.2?0.14:Math.max(1,Math.round(Tr/3.2)),ma=[[en,0,0,0],[en,xr,0,Kn],[Rr,xr,Wr,Kn],[en,0,0,0],[Rr,xr,Wr,Kn],[Rr,0,Wr,0]];for(let[ca,Gr,Yr,pa]of ma)We.push(ca[0],Gr,ca[1]),Rt.push(qr,0,Fr),It.push(Yr,pa),Vn.push(vr.r,vr.g,vr.b)}try{let Lr=new qe(Uf($n));Lr.rotateX(-Math.PI/2),Lr.translate(0,xr,0),Lr.deleteAttribute("uv");let en=new Float32Array(Lr.attributes.position.count*3);for(let Rr=0;Rr<en.length;Rr+=3)en[Rr]=Sr.r,en[Rr+1]=Sr.g,en[Rr+2]=Sr.b;Lr.setAttribute("color",new X(en,3)),fr.push(Lr)}catch{}let nr=1e9,mr=-1e9,wr=1e9,br=-1e9;for(let Lr of $n)nr=Math.min(nr,Lr[0]),mr=Math.max(mr,Lr[0]),wr=Math.min(wr,Lr[1]),br=Math.max(br,Lr[1]);_f(Gd,nr,wr,mr,br,dr)});let rr=document.createElement("canvas");rr.width=rr.height=128;let sr=rr.getContext("2d");sr.fillStyle="#fff",sr.fillRect(0,0,128,128),sr.fillStyle="#d9d5cc",sr.fillRect(0,122,128,6),sr.fillStyle="#e9e6de",sr.fillRect(26,28,76,72),sr.fillStyle="#56687a",sr.fillRect(31,33,66,62),sr.fillStyle="#7d8fa1",sr.fillRect(31,33,66,20),sr.fillStyle="#e9e6de",sr.fillRect(62,33,4,62);let cr=new xs(rr);cr.wrapS=cr.wrapT=Ae,cr.colorSpace=Et,cr.anisotropy=4;let ur=new S;ur.setAttribute("position",new c(We,3)),ur.setAttribute("normal",new c(Rt,3)),ur.setAttribute("uv",new c(It,2)),ur.setAttribute("color",new c(Vn,3));let tr=new d(ur,new w({map:cr,vertexColors:!0,side:p})),er=new d(Ss(fr),new w({vertexColors:!0}));for(let dr of[tr,er])dr.castShadow=dr.receiveShadow=!0,dr.frustumCulled=!1,La.add(dr)}function Io(k,Te){let se=Gd.get(Zo(k)*1000+Zo(Te));if(!se)return null;for(let Oe of se)if(td(k,Te,Oe.p))return Oe;return null}function ei(k,Te){let se=Wa(k,Te,24,po,(Oe,We)=>We-Oe.road.w/2);if(!se)return!1;if(se.d<=1.6)return!0;return se.d-se.seg.road.w/2<=3.2&&!Io(k,Te)}var Kg=["l-me","l-go","l-mkt","l-key","l-gate","l-road"],Nf=new Map,zd=[];function Ci(k,Te,se,Oe,We,Rt){let It=document.createElement("div");It.className=Te,It.textContent=k;let Vn=new xf(It);if(Vn.position.set(se,Oe,We),Vn.userData.lim=Rt,La.add(Vn),Rt)zd.push(Vn);return Vn}for(let k of Sa.places){let Te=k.n==="ตลาดนางเลิ้ง",se=k.k==="ours";Ci(k.n,se?"l-gate l-key l-mkt l-ours":Te?"l-gate l-key l-mkt":"l-gate",k.at[0],se?(Io(k.at[0],k.at[1])?.hh||6)+4:Te?17:k.k==="bridge"?7:15,k.at[1],Te||se?5000:650)}var Rl=(k,Te,se,Oe)=>{let We=new Map;for(let Rt of k)if(Rt.n)We.set(Rt.n,(We.get(Rt.n)||[]).concat(Rt.p));for(let[Rt,It]of We){let Vn=It.reduce((sr,cr)=>sr+cr[0],0)/It.length,fr=It.reduce((sr,cr)=>sr+cr[1],0)/It.length,rr=It.reduce((sr,cr)=>Math.hypot(cr[0]-Vn,cr[1]-fr)<Math.hypot(sr[0]-Vn,sr[1]-fr)?cr:sr);if(Ji(rr[0],rr[1],-40))Ci(Rt,Te,rr[0],se,rr[1],Oe)}},Vd=/^คลอง(ผดุงกรุงเกษม|มหานาค)$/,Wd=[...Sa.canals,...Sa.water].filter((k)=>/^คลอง/.test(k.n));Rl(Wd.filter((k)=>Vd.test(k.n)),"l-gate l-key l-water",4,2500);Rl(Wd.filter((k)=>!Vd.test(k.n)),"l-gate l-water",4,500);Rl(fi.filter((k)=>gi.test(k.k)&&!/_link$/.test(k.k)),"l-road",5,1300);Rl(Sa.roads.filter((k)=>!gi.test(k.k)),"l-road l-soi",4,300);var If=-1e9;function Xd(k){if(k-If<200&&k>=If)return;If=k;let Te=[],se=bi.domElement.clientWidth,Oe=bi.domElement.clientHeight,We=ra.view==="map"?1:0.4;for(let It of zd)It.visible=ao.position.distanceTo(It.position)<It.userData.lim*(It.userData.lim>2000?1:We);La.traverseVisible((It)=>{if(!It.isCSS2DObject)return;let Vn=It.element;if(Mo.setFromMatrixPosition(It.matrixWorld).project(ao),Mo.z>1||Math.abs(Mo.x)>1.1||Math.abs(Mo.y)>1.1)return;if(ra.view!=="map"&&!Vn.classList.contains("l-me")&&!Vn.classList.contains("l-go")&&!Vn.classList.contains("l-ours")){let ur=ao.position,tr=zi.setFromMatrixPosition(It.matrixWorld),er=!1;for(let dr=1;dr<16&&!er;dr++){let Qn=dr/16,$n=Io(ur.x+(tr.x-ur.x)*Qn,ur.z+(tr.z-ur.z)*Qn);if($n&&ur.y+(tr.y-ur.y)*Qn<$n.hh)er=!0}if(er){Vn.classList.add("hid");return}}let fr=Vn.className.replace(" hid","")+"|"+Vn.textContent.length+"|"+innerWidth;if(!Nf.has(fr)&&Vn.offsetWidth)Nf.set(fr,[Vn.offsetWidth,Vn.offsetHeight]);let[rr,sr]=Nf.get(fr)||[70,22],cr=Kg.findIndex((ur)=>Vn.classList.contains(ur));Te.push({el:Vn,w:rr,h:sr,rank:cr<0?9:cr,x:Mo.x*se/2,y:-Mo.y*Oe/2,far:Mo.z})}),Te.sort((It,Vn)=>It.rank-Vn.rank||It.far-Vn.far);let Rt=[];for(let It of Te){let Vn=Rt.some((fr)=>Math.abs(fr.x-It.x)<(fr.w+It.w)/2+3&&Math.abs(fr.y-It.y)<(fr.h+It.h)/2+3);if(It.el.classList.toggle("hid",Vn),!Vn)Rt.push(It)}}var wi=new d(new Bt(1.3,1.9,32).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.9,depthWrite:!1,depthTest:!1,side:p}));wi.renderOrder=-1;wi.visible=!1;La.add(wi);var $s=Ci("","l-go",0,4,0);$s.visible=!1;var bs=new d(new Bt(0.75,1,32).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:p}));bs.renderOrder=-1;La.add(bs);var As=Ci("ตัวเรา","l-me",0,0,0);var Cl=0,To=(k)=>{let Te=Ia("#toast");Te.textContent=k,Te.hidden=!1,Cl=performance.now()+3200};function qd(k){if(Cl&&k>Cl)Ia("#toast").hidden=!0,Cl=0}var Pi=[],Ar,Ja,Xi=(k)=>Math.hypot(k.x-Ja.node.x,k.z-Ja.node.z)<6,Qs=null,Of=null;function Kd(k){Ar=k}function ko(k,Te,se){if(k.path=Te&&Te.length?Te:null,k.i=0,k.goal=k.path?se||null:null,k===Ar)Ff()}function Ff(){Bf();let k=Ar.path&&Ar.path[Ar.path.length-1];if(wi.visible=$s.visible=!!k,k)wi.position.set(k.b.x,0,k.b.z),$s.position.set(k.b.x,4.5,k.b.z),$s.element.textContent=Ar.goal?"ไป "+Ar.goal:"ไปตรงนี้"}function Bf(){if(Of=Ar.path,Qs)La.remove(Qs),Qs.geometry.dispose(),Qs=null;if(!Ar.path)return;let k=[];for(let Te of Ar.path.slice(Ar.i))Ri(k,Te.a.x,Te.a.z,Te.b.x,Te.b.z,0.35);Qs=Jo(k,2850281,29)}function Js(){let k=Pi.filter((Te)=>Math.hypot(Te.node.x-Ja.node.x,Te.node.z-Ja.node.z)>250);for(let Te=0;Te<8&&k.length;Te++){let se=Bi(k),Oe=io(se.node,Ja.node,Ar.mode==="bike"?"bike":"walk");if(!Oe||!Oe.length)continue;return Ar.x=se.node.x,Ar.z=se.node.z,Ar.node=se.node,Ar.ang=Math.atan2(Oe[0].ux,Oe[0].uz),Ar.auto=!0,ko(Ar,Oe,Ja.n),To(`รอบใหม่ เริ่มจาก ${se.n}`)}}function Li(k){if(k===Ar){if(Xi(k))return Js();let Te=io(k.node,Ja.node,k.mode==="bike"?"bike":"walk");if(Te&&Te.length)return ko(k,Te,Ja.n)}for(let Te=0;Te<5;Te++){let se=k===Ar&&Pi.length?Bi(Pi):null,Oe=se?se.node:Bi(Vs);if(Oe===k.node)continue;let We=io(k.node,Oe,k.mode==="bike"?"bike":"walk");if(We&&We.length>1&&(k===Ar||Wo(We)<900))return ko(k,We,se&&se.n)}}function Si(k,Te,se){let Oe=Po(k,Te);if(Ar.node=Po(Ar.x,Ar.z),Oe===Ar.node)return To(se?"อยู่ที่ "+se+" แล้ว":"อยู่ตรงนี้แล้ว");let We=io(Ar.node,Oe,Ar.mode==="bike"?"bike":"walk");if(!We)return To("ไปตรงนั้นไม่ได้ ไม่มีทางเดินในแผนที่");Ar.auto=!0,yi(!1),ko(Ar,We,se),To(`${se?"ไป "+se:"ไปตรงนั้น"} · ${Math.round(Wo(We))} ม.`)}function yi(k){ra.tour=k;let Te=Ia("#tour");if(Te.classList.toggle("on",k),Te.setAttribute("aria-pressed",String(k)),k){if(Ar.auto=!0,Ar.node=Po(Ar.x,Ar.z),!Ar.path)Li(Ar)}}{let k=new Set;for(let sr of Sa.places){if(Math.hypot(sr.at[0],sr.at[1])>620)continue;let cr=Wa(sr.at[0],sr.at[1],90,po);if(!cr)continue;let ur=Math.hypot(cr.seg.a.x-sr.at[0],cr.seg.a.z-sr.at[1])<Math.hypot(cr.seg.b.x-sr.at[0],cr.seg.b.z-sr.at[1])?cr.seg.a:cr.seg.b;if(!k.has(ur))k.add(ur),Pi.push({n:sr.n,k:sr.k,node:ur,at:sr.at})}let Te=Sa.places.find((sr)=>sr.k==="ours"),se=Wa(Te.at[0],Te.at[1],120,po).seg,Oe=(sr)=>Math.hypot(sr.x-Te.at[0],sr.z-Te.at[1]);Ja={n:Te.n,k:Te.k,at:Te.at,node:Oe(se.a)<Oe(se.b)?se.a:se.b};let We=Wa(-6,-34,120,(sr)=>po(sr)&&sr.road.n==="ถนนนครสวรรค์")||Wa(0,0,120,po),Rt=bf(We.seg.a,"walk",0);Rt.x=We.x+We.seg.uz*(We.seg.road.w/2+1.3),Rt.z=We.z-We.seg.ux*(We.seg.road.w/2+1.3);let It=Vs.filter((sr)=>Math.hypot(sr.x-Rt.x,sr.z-Rt.z)<420),Vn=["walk","bike","walk","run","walk","bike","walk"],fr=Sa.transit?.stations?.find((sr)=>sr.k==="subway"&&sr.n.includes("หัวลำโพง")),rr=fr?Vs.filter((sr)=>Math.hypot(sr.x-fr.at[0],sr.z-fr.at[1])<260):[];for(let sr=1;sr<(Hi?10:17);sr++)bf(Bi(sr%3===2&&rr.length?rr:It),Vn[sr%Vn.length],sr);Ar=Rt}var el=Ar.ang;function Rs(k){el=k}function wl(k){if(Ar&&Ar!==k){if(Ar.auto=!0,Ar.person.g.visible=!0,!Ar.path)Ar.node=Po(Ar.x,Ar.z),Li(Ar)}if(Kd(k),ra.tour&&k.auto&&!Xi(k))k.node=Po(k.x,k.z),Li(k);if(k.dist=0,ra.car=null,el=k.ang,ra.view==="car")ra.view="follow";Lo(ra.view),Ff(),vi()}function vi(){for(let k of document.querySelectorAll("#modes button[data-mode]"))k.classList.toggle("on",k.dataset.mode===Ar.mode);for(let k of document.querySelectorAll("#views button"))k.classList.toggle("on",k.dataset.view===ra.view);for(let k of document.querySelectorAll("#speed button"))k.classList.toggle("on",+k.dataset.speed===ra.speed)}var Hf={follow:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(k,Te)=>ja.set(-k*9.5,3.6,-Te*9.5)},eye:{min:0.4,max:0.4,lo:0.25,hi:0.66,y:2.02,off:(k,Te)=>ja.set(-k*0.4,0.02,-Te*0.4)},map:{min:90,max:1700,lo:0.02,hi:0.47,y:0,off:()=>ja.set(110,400,300)},car:{min:12,max:500,lo:0.02,hi:0.488,y:1.4,off:()=>ja.set(0,54,36)},drone:{min:8,max:300,lo:0.02,hi:0.488,y:1.4,off:()=>ja.set(0,42,26)}};function Lo(k){ra.view=k,ra.settle=1.4;let Te=Hf[k];if(Va.minDistance=Te.min,Va.maxDistance=Te.max,Va.minPolarAngle=Math.PI*Te.lo,Va.maxPolarAngle=Math.PI*Te.hi,Va.enableZoom=k!=="eye",Va.rotateSpeed=k==="eye"?-0.45:0.9,k!=="car")ra.car=null;for(let se of Bo){let Oe=k==="eye"&&se===Ar||se===kr.rider;se.person.g.visible=!Oe,se.bike.g.traverse((We)=>{if(We.isMesh)We.visible=!Oe})}vi()}function Pl(k){ra.car=k,el=k.ang,Lo("car"),To(`โดรนตาม${k.kind.n}คันนี้ (รถสมมติ)`)}for(let k of document.querySelectorAll("#views button"))k.onclick=()=>Lo(k.dataset.view);var hi=Sa.transit||{},Oa=hi.bus;{let k=(Te,se,Oe,We)=>{let Rt=[];for(let It of Te)for(let Vn=0;Vn+1<It.length;Vn++)Ri(Rt,It[Vn][0],It[Vn][1],It[Vn+1][0],It[Vn+1][1],Oe);if(Rt.length)Jo(Rt,se,We)};if(k(hi.rail||[],7036239,0.5,26),k(hi.subway||[],1986460,0.9,27),Oa)k([Oa.line],15764004,0.7,28),Oa.stops.forEach((Te,se)=>Ci(`ป้ายสาย ${Oa.ref}${Te.n?" · "+Te.n:""}`,"l-bus",Te.at[0],4.2,Te.at[1],se===0||se===Oa.stops.length-1?900:260));for(let Te of hi.piers||[])Ci(Te.n,"l-pier",Te.at[0],3.2,Te.at[1],260)}function Yg(){if(!Oa||Oa.stops.length<2)return!1;let k=(dr,Qn)=>{let $n=null,hr=1000000000000000000;for(let _r of Vo){let xr=(_r.x-dr)**2+(_r.z-Qn)**2;if(xr<hr)hr=xr,$n=_r}return $n},Te=[];for(let dr of Oa.line){let Qn=k(dr[0],dr[1]);if(Te[Te.length-1]!==Qn)Te.push(Qn)}let se=[];for(let dr=0;dr+1<Te.length;dr++){let Qn=Te[dr].car.find((hr)=>hr.b===Te[dr+1]),$n=Qn?[Qn]:io(Te[dr],Te[dr+1],"car");if(!$n)return!1;se.push(...$n)}if(!se.length)return!1;kr.path=se,kr.cum=[0];for(let dr of se)kr.cum.push(kr.cum[kr.cum.length-1]+dr.len);kr.total=kr.cum[se.length],kr.bus=qo.find((dr)=>dr.kind===pi.bus)||qo[0];let Oe=(hi.stations||[]).find((dr)=>dr.k==="subway"&&dr.n.includes("หัวลำโพง")),We=Oa.stops[0],Rt=Oa.stops[Oa.stops.length-1],It=Sa.places.find((dr)=>dr.k==="ours");if(!Oe||!It)return!1;let Vn=(dr)=>{let Qn=Wa(dr[0],dr[1],120,po);return Qn?Math.hypot(Qn.seg.a.x-dr[0],Qn.seg.a.z-dr[1])<Math.hypot(Qn.seg.b.x-dr[0],Qn.seg.b.z-dr[1])?Qn.seg.a:Qn.seg.b:Po(dr[0],dr[1])},fr=Vn(We.at),rr=(dr)=>{let Qn=io(Vn(dr),fr,"walk");return Qn?Wo(Qn):1/0},sr=(hi.exits||[]).filter((dr)=>Math.hypot(dr.at[0]-Oe.at[0],dr.at[1]-Oe.at[1])<300).map((dr)=>({x:dr,m:rr(dr.at)})).sort((dr,Qn)=>dr.m-Qn.m)[0]?.x||Oe;Object.assign(kr,{from:Vn(sr.at),board:Vn(We.at),off:Vn(Rt.at),shop:Vn(It.at),exit:sr,a:We,b:Rt,shopName:It.n});let cr=io(kr.from,kr.board,"walk"),ur=kr.off===kr.shop?[]:io(kr.off,kr.shop,"walk");if(!cr||!ur)return!1;kr.w1=Math.round(Wo(cr)),kr.w2=Math.round(Wo(ur));let tr=io(kr.from,kr.shop,"walk");kr.walkAll=tr?Math.round(Wo(tr)):0;let er=cr.find((dr)=>!Io(dr.b.x,dr.b.z)&&!Io((dr.a.x+dr.b.x)/2,(dr.a.z+dr.b.z)/2));if(er)kr.from=er.b;return!0}var tl=Yg(),Cs=(k)=>{kr.steps.forEach((Te,se)=>Te.classList.toggle("on",se===k))};function Zg(){let k=kr.bus,Te=kr.path[0],se=Math.min(1,Te.len/2),Oe=gs(Te,0),We=Te.a.x+Te.ux*se+Te.uz*Oe,Rt=Te.a.z+Te.uz*se-Te.ux*Oe;if(qo.some((It)=>It!==k&&It.path&&Math.hypot(It.x-We,It.z-Rt)<14))return!1;return Id(k,kr.path,se),Bd(k.id,16773320),!0}function Ll(k,Te,se){let Oe=kr.rider||Ar,We=Wa(k,Te,120,po),Rt=We?Math.hypot(We.seg.a.x-k,We.seg.a.z-Te)<Math.hypot(We.seg.b.x-k,We.seg.b.z-Te)?We.seg.a:We.seg.b:Po(k,Te);if(Oe.x=Rt.x,Oe.z=Rt.z,Oe.node=Rt,kr.rider=null,As.element.textContent="ตัวเรา",Lo(ra.car===kr.bus||ra.view==="car"?"drone":ra.view),se)se()}function nl(){if(!tl||!Oa)return To("ยังหาเส้นทางขนส่งสาธารณะจากแผนที่ไม่ได้");if(kr.rider)Ll(kr.lx,kr.lz);if(yi(!1),ra.car=null,Ar.mode="walk",vi(),Ar.x=kr.from.x,Ar.z=kr.from.z,Ar.node=kr.from,Ar.auto=!0,kr.who=Ar,kr.next=1,ko(Ar,io(kr.from,kr.board,"walk"),`ป้ายรถเมล์สาย ${Oa.ref}`),Ar.path)Ar.ang=Math.atan2(Ar.path[0].ux,Ar.path[0].uz);Rs(Ar.ang),Lo("drone"),kr.stage="walk1",Cs(0),To(`ออกจาก MRT หัวลำโพง เดิน ${kr.w1} ม. ไปป้ายรถเมล์สาย ${Oa.ref}`)}function kf(k){if(kr.stage==="off"||kr.stage==="done")return;let Te=kr.bus;if(Ar!==kr.who||!Ar.auto||kr.rider&&Ar.path){if(kr.rider)Ll(kr.lx,kr.lz);kr.stage="off",Cs(-1);return}if(kr.stage==="walk1"&&!Ar.path)kr.stage="wait",To(`ถึงป้ายแล้ว รอรถเมล์สาย ${Oa.ref}`);if(kr.stage==="wait"&&Zg())kr.stage="ride",kr.rider=Ar,kr.lx=Te.x,kr.lz=Te.z,ra.car=Te,Rs(Te.ang),Al(Te,k+3000),Cs(1),Lo("car"),As.element.textContent=`เราอยู่บนรถเมล์สาย ${Oa.ref}`,To(`ขึ้นรถเมล์สาย ${Oa.ref} นั่ง ${Oa.len.toLocaleString("en")} ม.`);if(kr.stage==="ride"){if(Te.path!==kr.path)return Ll(kr.lx,kr.lz,()=>{kr.stage="walk2",Cs(2),Si(kr.shop.x,kr.shop.z,kr.shopName),Ar.auto=!0});Ar.x=kr.lx=Te.x,Ar.z=kr.lz=Te.z,Ar.y=Te.y||0,Ar.ang=Te.ang;let se=kr.cum[Te.i]+Te.d,Oe=Oa.stops[kr.next];if(Oe&&kr.next<Oa.stops.length-1&&se>=Oe.s-6)Al(Te,k+3500),kr.next++,To(`จอดป้าย ${Oe.n||"(ไม่มีชื่อในแผนที่)"}`);if(se>=Math.min(kr.total-2,kr.b.s-4))Ll(kr.b.at[0],kr.b.at[1],()=>{Al(Te,k+3000),kr.stage="walk2",Cs(2),Si(kr.shop.x,kr.shop.z,kr.shopName),Ar.auto=!0})}else if(kr.stage==="walk2"&&!Ar.path)kr.stage="done",Cs(3),To("ถึงร้านแล้ว")}var Ua={line:[],left:0,from:0,turn:"up",arrived:!1},Ei=10,Yd=5,Jd=40,Gf=0.7,yl=(()=>{let k=new ze;[[-0.95,-0.7],[0,0.35],[0.95,-0.7],[0.95,0.05],[0,1.1],[-0.95,0.05]].forEach(([Oe,We],Rt)=>Rt?k.lineTo(Oe,We):k.moveTo(Oe,We));let Te=new qe(k).rotateX(Math.PI/2),se=new ke(Te,new T({color:16763187,side:p,transparent:!0,depthWrite:!1}),Jd);return se.frustumCulled=!1,se.renderOrder=3,La.add(se),se})(),Nl=new d(new H(1.6,1.6,170,20,1,!0),new T({color:16763187,transparent:!0,opacity:0.4,side:p,depthWrite:!1,fog:!1}));Nl.position.set(Ja.at[0],85,Ja.at[1]);Nl.renderOrder=4;La.add(Nl);function jg(){let k=Wa(Ar.x,Ar.z,60,po),Te=Ar.mode==="bike"?"bike":"walk",se=k?[k.x,k.z]:[Ar.x,Ar.z],Oe=[],We=1/0;for(let Rt of k?[k.seg.a,k.seg.b]:[Po(Ar.x,Ar.z)]){let It=Rt===Ja.node?[]:io(Rt,Ja.node,Te);if(!It)continue;let Vn=Math.hypot(Rt.x-se[0],Rt.z-se[1])+Wo(It);if(Vn<We)We=Vn,Oe=[se,[Rt.x,Rt.z],...It.map((fr)=>[fr.b.x,fr.b.z])]}return Oe}function $g(k,Te){let se=k[Te],Oe=Ha((Ar.x-se.a.x)*se.ux+(Ar.z-se.a.z)*se.uz,0,se.len);return[[se.a.x+se.ux*Oe,se.a.z+se.uz*Oe],...k.slice(Te).map((We)=>[We.b.x,We.b.z])]}var zf=(k)=>{let Te=0;for(let se=1;se<k.length;se++)Te+=Math.hypot(k[se][0]-k[se-1][0],k[se][1]-k[se-1][1]);return Te};function Di(k,Te){for(let se=1;se<k.length;se++){let Oe=k[se][0]-k[se-1][0],We=k[se][1]-k[se-1][1],Rt=Math.hypot(Oe,We);if(!Rt)continue;if(Te<=Rt||se===k.length-1){let It=Ha(Te/Rt,0,1);return{x:k[se-1][0]+Oe*It,z:k[se-1][1]+We*It,ang:Math.atan2(Oe,We)}}Te-=Rt}return{x:k[0][0],z:k[0][1],ang:Ar.ang}}function Qg(k,Te){let se=(We,Rt)=>{let It=Di(k,Ha(We,0,Te-3)),Vn=Di(k,Ha(Rt,3,Te));return Math.atan2(Vn.x-It.x,Vn.z-It.z)},Oe=(We)=>ai(se(We+8,We+24)-se(We-24,We-8));for(let We=Ei+2;We<Math.min(Te-6,600);We+=2){if(Math.abs(Oe(We))<Gf)continue;let Rt=We;while(Rt<Te-4&&Rt<We+40&&Math.abs(Oe(Rt+2))>=Gf)Rt+=2;let It=(We+Rt)/2,Vn=Oe(It);return{at:Math.max(0,It-Ei),by:Math.abs(Vn)<Gf?Oe(We):Vn}}return null}function Jg(k){if(zf(k)<1)return[];let Te=Di(k,0.01).ang;return[[k[0][0]-Math.sin(Te)*Ei,k[0][1]-Math.cos(Te)*Ei],...k]}var Dl=(k)=>k>=1000?(k/1000).toFixed(1)+" กม.":Math.max(5,Math.round(k/5)*5)+" ม.",Zd=(k,Te)=>Wa(k,Te,12,(se)=>se.road.n)?.seg.road.n||"",e_=Ia("#guide"),ec=Ia("#g-again");function qi(k,Te,se,Oe){Ua.turn=k,e_.dataset.turn=k,Ia("#g-turn").textContent=Te,Ia("#g-road").textContent=se,Ia("#g-left").textContent=Oe,Ia("#g-bar").style.width=`${Ua.arrived?100:Math.round(Ha(1-Ua.left/(Ua.from||1),0,1)*100)}%`}function t_(){Ua.from=0,Ua.arrived=!1,Ul=0}ec.onclick=()=>{Js(),t_()};var Ul=0,jd=0,$d=0;function n_(){if(Math.hypot(Ar.x-jd,Ar.z-$d)>60)Ua.from=0,Ua.arrived=!1;jd=Ar.x,$d=Ar.z;let k=kr.stage==="ride",Te=kr.stage==="walk1"||kr.stage==="wait",se=Math.hypot(Ar.x-Ja.node.x,Ar.z-Ja.node.z);if(Ua.arrived=!k&&!Te&&(Xi(Ar)||Ua.arrived&&se<40),ec.hidden=!Ua.arrived,Ua.arrived)return Ua.line=[],Ua.left=0,Ua.from=0,qi("flag","ถึงแล้ว",Ja.n.split(" · ")[0],"ถนนทุกสายมุ่งสู่ที่นี่");let Oe=Ar.auto&&Ar.path&&(Te||Ar.path[Ar.path.length-1].b===Ja.node)?$g(Ar.path,Ar.i):null;Ua.line=k||Te&&!Oe?[]:Jg(Oe||jg());let We=zf(Ua.line),Rt=Math.max(0,We-Ei);Ua.left=k&&kr.bus?Math.max(0,kr.b.s-(kr.cum[kr.bus.i]+kr.bus.d))+kr.w2:Te?Rt+(Oa?.len||0)+kr.w2:Rt,Ua.from=Math.max(Ua.from,Ua.left);let It=`อีก ${Dl(Ua.left)} ถึง ${Ja.n.split(" · ")[0]}`;if(k)return qi("bus",`นั่งรถเมล์สาย ${Oa?.ref}`,kr.b.n?`ลงป้าย ${kr.b.n}`:"ลงป้ายสุดท้ายของเที่ยวนี้",It);if(Te&&!Oe)return qi("bus",`รอรถเมล์สาย ${Oa?.ref}`,kr.a.n?`ป้าย ${kr.a.n}`:"",It);if(Ua.line.length<2)return qi("up","ไปต่อ","",It);let Vn=Di(Ua.line,Math.min(Ei+5,We)),fr=ai(Math.atan2(Vn.x-Ar.x,Vn.z-Ar.z)-Ar.ang);if(!Ar.auto&&Math.abs(fr)>0.9)return qi(Math.abs(fr)>2.3?"back":fr>0?"left":"right",Math.abs(fr)>2.3?"กลับหลัง":fr>0?"หันซ้าย":"หันขวา","ตามลูกศรสีทองบนพื้น",It);let rr=Qg(Ua.line,We);if(!rr)return qi("up",`ตรงไป ${Dl(Rt)}`,Te?`ถึงป้ายรถเมล์สาย ${Oa?.ref}`:"ถึงร้านเลย",It);let sr=Di(Ua.line,Math.min(We,Ei+rr.at+14)),cr=Di(Ua.line,Math.max(0,Ei+rr.at-14)),ur=Zd(sr.x,sr.z),tr=ur===Zd(cr.x,cr.z)?"":ur,er=Math.abs(rr.by)>2.5?"back":rr.by>0?"left":"right";qi(rr.at>60?"up":er,rr.at>60?`ตรงไป ${Dl(rr.at)}`:`${er==="back"?"กลับหลัง":er==="left"?"เลี้ยวซ้าย":"เลี้ยวขวา"} ใน ${Dl(rr.at)}`,rr.at>60?`แล้วเลี้ยว${rr.by>0?"ซ้าย":"ขวา"}${tr?"เข้า"+tr:""}`:tr?"เข้า"+tr:"",It)}var Qd=new o,r_=new U,a_=new e(0,1,0),o_=new e,i_=new e(1,1,1);function tc(k){if(k-Ul>250||k<Ul)Ul=k,n_();Nl.visible=!Ua.arrived;let Te=0;if(Ua.line.length>1){let se=zf(Ua.line),Oe=Ua.line[1],We=Di(Ua.line,0.01).ang,Rt=Math.max(0,(Ar.x-Oe[0])*Math.sin(We)+(Ar.z-Oe[1])*Math.cos(We));for(let It=(se+k/1000*1.5)%Yd;It<se&&Te<Jd;It+=Yd){if(It<Ei+Rt+1.5)continue;let Vn=Di(Ua.line,It);Qd.compose(o_.set(Vn.x,us(Vn.x,Vn.z)+0.07,Vn.z),r_.setFromAxisAngle(a_,Vn.ang),i_),yl.setMatrixAt(Te++,Qd)}}yl.count=Te,yl.visible=Te>0,yl.instanceMatrix.needsUpdate=!0}var nc=new d(new he(14000,14000).rotateX(-Math.PI/2),new T({color:15133151,depthWrite:!1,depthTest:!1}));nc.renderOrder=-40;La.add(nc);Zs(Sa.grounds.filter((k)=>k.c==="p").map((k)=>k.p),14342607,1);Zs(Sa.grounds.filter((k)=>k.c==="g").map((k)=>k.p),12376998,2);Zs(Sa.parks,11589274,2);Zs(Sa.water.map((k)=>k.p),7320520,3);Wi(Sa.canals.map((k)=>({p:k.p,w:k.k==="canal"||k.k==="river"?14:4})),7320520,3);Wi(fi,13619142,4,2.4);Wi(qs.filter((k)=>k.k!=="service"),14209728,5);Wi(vf,13619142,5,0.5);Wi(vf,9146764,6);Wi(fi,6252643,6);{let k=[],Te=[];for(let We of fi){if(!gi.test(We.k)||/_link$/.test(We.k))continue;if(!We.one)js(Te,We.p,0,1,0,0.11);for(let Rt=1;Rt<We.L;Rt++)for(let It of We.one?[1]:[1,-1])js(k,We.p,It*(We.one?(Rt-We.L/2)*jo:Rt*jo),3,6,0.08)}let se=[],Oe=[];for(let We of fi)if(gi.test(We.k))for(let Rt of[1,-1])js(se,We.p,Rt*(We.w/2+0.1),1,0,0.14),js(Oe,We.p,Rt*(We.w/2+0.1),1,1,0.14);Jo(se,15921900,7),Jo(Oe,2830381,7.5),Jo(Te,15123002,7),Jo(k,15921900,7)}{let k=[];for(let[Te,se]of Sa.street.crossing){let Oe=Wa(Te,se,4,(Vn)=>Vn.road.c);if(!Oe)continue;let{ux:We,uz:Rt}=Oe.seg,It=Oe.seg.road.w;for(let Vn=-It/2+0.5;Vn<=It/2-0.5;Vn+=1.1){let fr=Oe.x+Rt*Vn,rr=Oe.z-We*Vn;Ri(k,fr-We*1.6,rr-Rt*1.6,fr+We*1.6,rr+Rt*1.6,0.28)}}Jo(k,16053486,8)}{let k=[],Te=[],se=[],Oe=[],We=(It,Vn,fr,rr,sr,cr,ur,tr=0,er=0)=>{let dr=(xr,vr,Sr,Kn)=>[xr.x+xr.nx*Sr,vr+Kn,xr.z+xr.nz*Sr],Qn=dr(Vn,rr,cr,tr),$n=dr(Vn,rr,ur,er),hr=dr(fr,sr,cr,tr),_r=dr(fr,sr,ur,er);It.push(...Qn,...hr,..._r,...Qn,..._r,...$n)};for(let It of Sa.roads){if(!It.b||It.len<3)continue;let Vn=[],fr=0;for(let ur=0;ur<It.p.length-1;ur++){let[tr,er]=It.p[ur],[dr,Qn]=It.p[ur+1],$n=Math.hypot(dr-tr,Qn-er);if(!$n)continue;let hr=Math.max(1,Math.ceil($n/1.5));for(let _r=ur?1:0;_r<=hr;_r++)Vn.push({x:tr+(dr-tr)*_r/hr,z:er+(Qn-er)*_r/hr,nx:(Qn-er)/$n,nz:-(dr-tr)/$n,s:fr+$n*_r/hr});fr+=$n}let rr=It.w/2,sr=rr+(It.d?2.4:0.3),cr=(ur)=>It.H*Math.sin(Math.PI*ur.s/It.len)+0.05;for(let ur=0;ur<Vn.length-1;ur++){let tr=Vn[ur],er=Vn[ur+1],dr=cr(tr),Qn=cr(er);if(We(k,tr,er,dr,Qn,sr,-sr),It.d)We(Te,tr,er,dr,Qn,rr,-rr,0.03,0.03);for(let $n of[1,-1])We(k,tr,er,dr,Qn,$n*sr,$n*sr,0,-0.9),We(se,tr,er,dr,Qn,$n*sr,$n*sr,1,0.82),We(se,tr,er,dr,Qn,$n*sr,$n*sr,0.55,0.45);if(ur%2===0)for(let $n of[1,-1])Oe.push([tr.x+tr.nx*$n*sr,dr,tr.z+tr.nz*$n*sr])}}let Rt=(It,Vn)=>{if(!It.length)return;let fr=new S;fr.setAttribute("position",new c(It,3)),fr.computeVertexNormals();let rr=new d(fr,new w({color:Vn,side:p}));rr.castShadow=!0,rr.frustumCulled=!1,La.add(rr)};if(Rt(k,14276299),Rt(Te,6252643),Rt(se,16250608),Oe.length){let It=new ke(new _(0.16,1.1,0.16).translate(0,0.55,0),new w({color:16250608}),Oe.length),Vn=new o;Oe.forEach((fr,rr)=>It.setMatrixAt(rr,Vn.makeTranslation(fr[0],fr[1],fr[2]))),It.castShadow=!0,It.frustumCulled=!1,La.add(It)}}var Vf=()=>{},Wf=()=>{};function Ki(k,Te,se,Oe,We=!0){if(!se.length)return null;let Rt=new ke(k,Te,se.length);return se.forEach((It,Vn)=>{Oe(It,Vn),Rt.setMatrixAt(Vn,$o)}),Rt.castShadow=We,Rt.frustumCulled=!1,La.add(Rt),Rt}{let k=(tr)=>0.8+xi(tr)%60/100,Te=Ki(new H(0.16,0.24,3,6).translate(0,1.5,0),new w({color:8018492}),Sa.trees,(tr,er)=>$o.compose(Mo.set(tr[0],0,tr[1]),ui.identity(),di.setScalar(k(er)))),se=Ki(new ds(2.3,1).translate(0,4.4,0),new w({color:16777215}),Sa.trees,(tr,er)=>$o.compose(Mo.set(tr[0],0,tr[1]),ui.setFromAxisAngle(Xo,er),di.setScalar(k(er)))),Oe=[6265429,7055711,5212749,8106600].map((tr)=>new r(tr));if(se)Sa.trees.forEach((tr,er)=>se.setColorAt(er,Oe[xi(er)%4]));if(se&&Te){let tr=new Uint8Array(Sa.trees.length),er=new o().makeScale(0,0,0),dr=new e,Qn=new e;Wf=($n,hr,_r)=>{Qn.copy(hr).sub($n);let xr=Qn.lengthSq()||1,vr=!1;if(Sa.trees.forEach((Sr,Kn)=>{let nr=k(Kn);dr.set(Sr[0],4.4*nr,Sr[1]).sub($n);let mr=Math.min(1,Math.max(0,dr.dot(Qn)/xr)),wr=dr.addScaledVector(Qn,-mr).length(),br=_r&&wr<2.3*nr+(tr[Kn]?3:2)+9*(1-mr)?1:0;if(br===tr[Kn])return;tr[Kn]=br,vr=!0,Te.setMatrixAt(Kn,br?er:$o.compose(Mo.set(Sr[0],0,Sr[1]),ui.identity(),di.setScalar(nr))),se.setMatrixAt(Kn,br?er:$o.compose(Mo.set(Sr[0],0,Sr[1]),ui.setFromAxisAngle(Xo,Kn),di.setScalar(nr)))}),vr)Te.instanceMatrix.needsUpdate=se.instanceMatrix.needsUpdate=!0}}let We=(tr)=>{let er=Wa(tr[0],tr[1],14,($n)=>$n.road.c);if(!er)return tr;let dr=Math.hypot(tr[0]-er.x,tr[1]-er.z)||1,Qn=er.seg.road.w/2+1;return er.d>Qn?tr:[er.x+(er.d<0.3?er.seg.uz:(tr[0]-er.x)/dr)*Qn,er.z+(er.d<0.3?-er.seg.ux:(tr[1]-er.z)/dr)*Qn]},Rt=Sa.street.signal.map(We),It=Sa.street.bus.map(We),Vn=new w({color:2897201}),fr=(tr)=>$o.compose(Mo.set(tr[0],0,tr[1]),ui.identity(),di.setScalar(1));Ki(new H(0.08,0.1,5,6).translate(0,2.5,0),Vn,Rt,fr),Ki(new _(0.38,1.1,0.38).translate(0,4.7,0),Vn,Rt,fr);let rr=Rt.map((tr,er)=>{let dr=Xs[er],Qn=null,$n=1e9;if(dr){for(let hr of dr.nodes)for(let _r of hr.inc)if(_r.ph!==void 0){let xr=Ha(((tr[0]-_r.a.x)*_r.ux+(tr[1]-_r.a.z)*_r.uz)/_r.len,0,1),vr=Math.hypot(tr[0]-_r.a.x-_r.ux*_r.len*xr,tr[1]-_r.a.z-_r.uz*_r.len*xr);if(vr<$n)$n=vr,Qn=_r.ph}}return{cl:dr,ph:Qn,was:""}}),sr={r:[5.05,16730685],y:[4.7,16761395],g:[4.35,4054126]},cr=new r(3093810),ur=new r;for(let tr in sr){let er=Ki(new ee(0.13,8,6).translate(0,sr[tr][0],0),new T({color:16777215}),Rt,(dr)=>$o.compose(Mo.set(dr[0],0,dr[1]),ui.identity(),di.set(1.6,1,1.6)),!1);if(sr[tr].push(er),er)Rt.forEach((dr,Qn)=>er.setColorAt(Qn,cr))}Vf=(tr)=>rr.forEach((er,dr)=>{let Qn=er.ph===null?"g":ps(er.cl,er.ph,tr);if(Qn===er.was)return;er.was=Qn;for(let $n in sr){let hr=sr[$n][2];hr.setColorAt(dr,$n===Qn?ur.set(sr[$n][1]):cr),hr.instanceColor.needsUpdate=!0}}),Ki(new H(0.05,0.05,2.9,6).translate(0,1.45,0),new w({color:9080716}),It,fr),Ki(new _(0.7,0.55,0.07).translate(0,2.75,0),new w({color:2777016}),It,(tr,er)=>$o.compose(Mo.set(tr[0],0,tr[1]),ui.setFromAxisAngle(Xo,er*1.3),di.setScalar(1)))}var So=new q;{let k=new w({color:1779232}),Te=new w({color:16742938});So.add(new d(new _(5,1.8,7),Te)),So.rotors=[];for(let[se,Oe]of[[6,6],[-6,6],[6,-6],[-6,-6]]){let We=new d(new _(0.9,0.6,8.6),k);We.position.set(se/2,0.2,Oe/2),We.rotation.y=Math.atan2(se,Oe),So.add(We);let Rt=new d(new _(7,0.15,0.7),k);Rt.position.set(se,1.2,Oe),So.add(Rt),So.rotors.push(Rt)}So.scale.setScalar(0.22),So.visible=!1,La.add(So)}var ys=new d(new Bt(3.4,4,40).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:p}));ys.renderOrder=-1;ys.visible=!1;La.add(ys);function rc(k,Te){let se=Te>0?"roomL":"roomR";if(k[se]!==void 0)return k[se];let Oe=k.road.w/2+2,We=0;for(let Rt=0.4;Rt<=Oe+0.01;Rt+=0.4){let It=!0;for(let Vn=0;Vn<=k.len&&It;Vn+=2)if(Io(k.a.x+k.ux*Vn+k.uz*Rt*Te,k.a.z+k.uz*Vn-k.ux*Rt*Te))It=!1;if(It&&Io(k.b.x+k.uz*Rt*Te,k.b.z-k.ux*Rt*Te))It=!1;if(!It)break;We=Rt}return k[se]=Math.max(0,We-0.5)}function Xf(k,Te){if(!k.path){if(k.v=0,k!==Ar||ra.tour){if((k.wait-=Te)<0)k.wait=1.5+Ti()*3,Li(k)}return}let se=k.path[k.i],Oe=se.road.w/2,We=se.road.c?(k.mode==="bike"?Math.max(Oe-0.9,0):Oe+1.3)+k.jit*0.5:k.jit*0.5,Rt=Ha(We,-rc(se,-1),rc(se,1)),It=se.b.x+se.uz*Rt,Vn=se.b.z-se.ux*Rt,fr=It-k.x,rr=Vn-k.z,sr=Math.hypot(fr,rr),cr=ai(Math.atan2(fr,rr)-k.ang),ur=Tf[k.mode]*(Math.abs(cr)>1.1?0.35:1),tr=Math.min(ur*Te,sr);k.ang+=Ha(cr,-5*Te,5*Te);let er=k.x+Math.sin(k.ang)*tr,dr=k.z+Math.cos(k.ang)*tr;if(!ei(er,dr)){let Qn=Ha(((k.x-se.a.x)*se.ux+(k.z-se.a.z)*se.uz+tr)/se.len,0,1),$n=se.a.x+(se.b.x-se.a.x)*Qn,hr=se.a.z+(se.b.z-se.a.z)*Qn,_r=Math.hypot($n-k.x,hr-k.z)||1,xr=Math.min(1,(tr+0.02)/_r);if(er=k.x+($n-k.x)*xr,dr=k.z+(hr-k.z)*xr,!ei(er,dr)){let vr=Wa(k.x,k.z,30,po);if(vr){let Sr=Math.hypot(vr.x-k.x,vr.z-k.z)||1,Kn=Math.min(1,(tr+0.02)/Sr);er=k.x+(vr.x-k.x)*Kn,dr=k.z+(vr.z-k.z)*Kn}}k.ang+=Ha(ai(Math.atan2($n-k.x,hr-k.z)-k.ang),-5*Te,5*Te)}if(!ei(er,dr)){if(k.wallT=(k.wallT||0)+Te,er=k.x,dr=k.z,k.wallT>2){let Qn=Wa(k.x,k.z,40,po);if(Qn)er=Qn.x,dr=Qn.z;k.wallT=0}}else k.wallT=0;if(k.x=er,k.z=dr,k.v=ur,k.dist+=tr,sr<Math.max(1.2,tr*1.6)){if(k.node=se.b,++k.i>=k.path.length){let Qn=k.goal;if(ko(k,null),k.wait=2+Ti()*2,k===Ar&&Xi(k))k.wait=8;if(k===Ar)To(Qn?"ถึงแล้ว: "+Qn:"ถึงแล้ว")}}}function ac(k,Te,se,Oe){if(!ei(k.x,k.z)){let sr=Wa(k.x,k.z,80,po);if(sr)k.x=sr.x,k.z=sr.z}k.ang-=Oe*2.3*Te;let We=Tf[No.run&&k.mode==="walk"?"run":k.mode]*(se>=0?se:se*0.5),Rt=k.x+Math.sin(k.ang)*We*Te,It=k.z+Math.cos(k.ang)*We*Te,{x:Vn,z:fr}=k;if(ei(Rt,It))k.x=Rt,k.z=It;else if(ei(Rt,k.z))k.x=Rt;else if(ei(k.x,It))k.z=It;let rr=Math.hypot(k.x-Vn,k.z-fr);k.v=Te?rr/Te:0,k.dist+=rr}{let[k,Te,se]=Ns.split("-")[0].split(".");Ia("#version").textContent=`รุ่น v${Ns} · 20${k}-${Te.padStart(2,"0")}-${se.padStart(2,"0")}`}Ia("#e-stat").textContent=(Za.x?`ตัวหาเส้นทางและกฎจราจรทำงานด้วย WebAssembly (engine.wasm ${Za.bytes.toLocaleString("en")} ไบต์) `:"ตัวหาเส้นทางและกฎจราจรทำงานด้วย JavaScript (โหลด WebAssembly ไม่ได้) ")+"ภาพ 3D วาด"+(oi.kind==="webgpu"?"ด้วย WebGPU":oi.why?`ด้วย WebGL (ขอ WebGPU แล้วไม่ได้: ${oi.why})`:"ด้วย WebGL");Ia("#h-stat").textContent=`ตึกในภาพ ${Sa.stats.buildings.toLocaleString("en")} หลัง มีความสูงจริงในแผนที่ ${Sa.stats.height_known.toLocaleString("en")} หลัง ที่เหลือเป็นค่าสมมติ สีตึกและหน้าต่างก็สมมติ`;Ia("#w-stat").textContent=`สถานที่ราชการ โรงเรียน โรงพยาบาล และเขตทหาร แสดงเป็นตึกบนแผนที่สาธารณะเท่านั้น ทางภายในและทางส่วนบุคคล ${Sa.stats.ways_shut.toLocaleString("en")} เส้นวาดไว้ให้เห็น แต่ตัวการ์ตูนและรถไม่เข้าไป`;{let k={market:"store",ours:"store",place_of_worship:"landmark",park:"trees"},Te=[];for(let Oe of Pi){if(Oe.k==="government"||Oe.k==="school")continue;let We=Oe.node===Ar.node?[]:io(Ar.node,Oe.node,"walk");if(We)Te.push({p:Oe,m:Wo(We)})}let se=(Oe)=>Oe.k==="ours"?2:Oe.n==="ตลาดนางเลิ้ง"?1:0;Te.sort((Oe,We)=>se(We.p)-se(Oe.p)||Oe.m-We.m);for(let{p:Oe,m:We}of Te.slice(0,9)){let Rt=document.createElement("button");Rt.innerHTML=`<i data-lucide="${k[Oe.k]||"map-pin"}"></i><span></span><small>${Math.round(We/10)*10} ม.</small>`,Rt.querySelector("span").textContent=Oe.n,Rt.onclick=()=>{if(Si(Oe.node.x,Oe.node.z,Oe.n),ra.view==="car")Lo("follow")},Ia("#goto").appendChild(Rt)}if(tl&&Oa){let Oe=(fr)=>fr>=1000?(fr/1000).toFixed(1)+" กม.":fr+" ม.",We=(fr,rr)=>Math.max(1,Math.round(fr/(rr*1000/60))),Rt=kr.exit.ref?`ทางออก ${kr.exit.ref}`:"ทางออกที่ใกล้ป้ายที่สุด",It=(fr)=>fr.n?`ป้าย “${fr.n}”`:"ป้ายที่ไม่มีชื่อในแผนที่",Vn=[["เดิน",`MRT หัวลำโพง (${Rt}) ไป${It(kr.a)}`,`${Oe(kr.w1)} · ราว ${We(kr.w1,4.5)} นาที`],["รถเมล์",`สาย ${Oa.ref} ${Oa.name.includes("วนซ้าย")?"(วนซ้าย)":""} ผ่าน ${Oa.stops.length-2} ป้าย`,`${Oe(Oa.len)} · ราว ${We(Oa.len,12)} นาที`],["เดิน",`ลง${It(kr.b)} เดินเข้าร้าน`,`${Oe(kr.w2)} · ราว ${We(kr.w2,4.5)} นาที`],["ถึง",kr.shopName,""]];for(let[fr,rr,sr]of Vn){let cr=document.createElement("li");cr.innerHTML="<b></b><span></span><small></small>",cr.children[0].textContent=fr,cr.children[1].textContent=rr,cr.children[2].textContent=sr,Ia("#trip-steps").appendChild(cr),kr.steps.push(cr)}if(kr.walkAll)Ia("#trip-walk").textContent=`เทียบ: เดินอย่างเดียวจาก MRT หัวลำโพงถึงร้าน ${Oe(kr.walkAll)} ราว ${We(kr.walkAll,4.5)} นาที`;Ia("#trip-go").onclick=nl}else Ia("#trip").hidden=!0;Hs(cf)}function Yi(k){if(Ar.mode=k,vi(),Ar.auto&&Ar.path){let Te=Ar.path[Ar.path.length-1],se=Ar.goal;Ar.node=Po(Ar.x,Ar.z);let Oe=io(Ar.node,Te.b,k==="bike"?"bike":"walk");if(Oe)ko(Ar,Oe,se)}}for(let k of document.querySelectorAll("#modes button[data-mode]"))k.onclick=()=>Yi(k.dataset.mode);for(let k of document.querySelectorAll("#speed button"))k.onclick=()=>{ra.speed=+k.dataset.speed,vi()};Ia("#tour").onclick=()=>{if(yi(!ra.tour),!ra.tour)ko(Ar,null),Ar.auto=!1};var oc=new Ts,s_=new O(Xo,0),ic=new n;function Il(k,Te){let se=ii.getBoundingClientRect(),Oe=null,We=1e9,Rt=(It,Vn,fr,rr,sr,cr)=>{if(zi.set(fr,rr,sr).project(ao),zi.z>1)return;let ur=Math.hypot((zi.x*0.5+0.5)*se.width+se.left-k,(-zi.y*0.5+0.5)*se.height+se.top-Te);if(ur<cr&&ur<We)We=ur,Oe={kind:It,obj:Vn}};for(let It of Bo)if(It!==Ar||ra.view==="car")Rt("actor",It,It.x,1.2,It.z,30),Rt("actor",It,It.x,2.2,It.z,30);for(let It of qo)if(It.path)Rt("car",It,It.x,1,It.z,30);return Oe}function qf(k,Te){let se=ii.getBoundingClientRect();return ic.set((k-se.left)/se.width*2-1,-((Te-se.top)/se.height)*2+1),oc.setFromCamera(ic,ao),oc.ray.intersectPlane(s_,new e)}var Ui=null;ii.addEventListener("pointerdown",(k)=>{ra.settle=0,ra.drag=!0,Ui=[k.clientX,k.clientY,performance.now()]});ii.addEventListener("pointerup",(k)=>{if(ra.drag=!1,!Ui)return;if(k.button!==0){Ui=null;return}let Te=Math.hypot(k.clientX-Ui[0],k.clientY-Ui[1])<7&&performance.now()-Ui[2]<600;if(Ui=null,!Te)return;let se=Il(k.clientX,k.clientY);if(se)return se.kind==="car"?Pl(se.obj):(wl(se.obj),To("เปลี่ยนมาเป็นตัวนี้แล้ว"));let Oe=qf(k.clientX,k.clientY);if(Oe&&Ji(Oe.x,Oe.z)&&Oe.distanceTo(ao.position)<1800){if(ra.view==="car")Lo("follow");Si(Oe.x,Oe.z)}});ii.addEventListener("pointercancel",()=>{ra.drag=!1,Ui=null});ii.addEventListener("pointermove",(k)=>{if(!ra.drag&&k.pointerType==="mouse")ii.style.cursor=Il(k.clientX,k.clientY)?"pointer":"grab"});ii.addEventListener("wheel",()=>{ra.settle=0},{passive:!0});var l_={KeyW:1,ArrowUp:1,KeyS:1,ArrowDown:1,KeyA:1,ArrowLeft:1,KeyD:1,ArrowRight:1};addEventListener("keydown",(k)=>{if(k.metaKey||k.ctrlKey||k.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(k.target.tagName))return;if(l_[k.code])Fo.add(k.code),k.preventDefault();else if(k.code==="Digit1")Yi("walk");else if(k.code==="Digit2")Yi("run");else if(k.code==="Digit3")Yi("bike");else if(k.code==="KeyV")Lo({drone:"follow",follow:"eye",eye:"map",map:"drone",car:"drone"}[ra.view])});addEventListener("keyup",(k)=>Fo.delete(k.code));addEventListener("blur",()=>Fo.clear());{let k=Ia("#stick"),Te=k.firstElementChild,se=null,Oe=(dr)=>{let Qn=k.getBoundingClientRect(),$n=Qn.width/2,hr=(dr.clientX-Qn.left-$n)/$n,_r=(dr.clientY-Qn.top-$n)/$n,xr=Math.hypot(hr,_r);if(xr>1)hr/=xr,_r/=xr;Te.style.transform=`translate(${hr*$n*0.6}px, ${_r*$n*0.6}px)`,No.t=Math.abs(hr)<0.18?0:hr,No.f=Math.abs(_r)<0.18?0:-_r,No.run=xr>=0.95&&No.f>0.5,k.classList.toggle("run",No.run)},We=()=>{se=null,No.f=No.t=0,No.run=!1,Te.style.transform="",k.classList.remove("run")};k.addEventListener("pointerdown",(dr)=>{se=dr.pointerId,k.setPointerCapture(se),Oe(dr),dr.preventDefault()}),k.addEventListener("pointermove",(dr)=>{if(dr.pointerId===se)Oe(dr)}),k.addEventListener("pointerup",We),k.addEventListener("pointercancel",We);let Rt=Ia("#look"),It=Rt.firstElementChild,Vn=new ln,fr=null,rr=0,sr=0,cr=0,ur=0,tr=(dr,Qn)=>{Vn.setFromVector3(ja.copy(to.position).sub(Va.target)),Vn.theta-=dr*0.008,Vn.phi=Ha(Vn.phi-Qn*0.006,Va.minPolarAngle,Va.maxPolarAngle),to.position.setFromSpherical(Vn).add(Va.target),ra.settle=0};Rt.addEventListener("pointerdown",(dr)=>{fr=dr.pointerId,Rt.setPointerCapture(fr),rr=cr=dr.clientX,sr=ur=dr.clientY,ra.drag=!0,dr.preventDefault()}),Rt.addEventListener("pointermove",(dr)=>{if(dr.pointerId!==fr)return;tr((dr.clientX-rr)*(ra.view==="eye"?-0.5:1),dr.clientY-sr),rr=dr.clientX,sr=dr.clientY;let Qn=Rt.clientWidth/2,$n=Ha((rr-cr)/Qn,-1,1),hr=Ha((sr-ur)/Qn,-1,1);It.style.transform=`translate(${$n*Qn*0.6}px, ${hr*Qn*0.6}px)`});let er=()=>{fr=null,ra.drag=!1,It.style.transform=""};Rt.addEventListener("pointerup",er),Rt.addEventListener("pointercancel",er)}var rl=Ia("#mini"),Ca=rl.getContext("2d"),Kf=60-zo[0],Yf=60-zo[1],Zi=document.createElement("canvas");{Zi.width=zo[2]-zo[0]+120,Zi.height=zo[3]-zo[1]+120;let k=Zi.getContext("2d");k.fillStyle="#e8ebe2",k.fillRect(0,0,Zi.width,Zi.height),k.translate(Kf,Yf);let Te=(Oe,We)=>{k.fillStyle=We;for(let Rt of Oe)k.beginPath(),Rt.forEach((It,Vn)=>Vn?k.lineTo(It[0],It[1]):k.moveTo(It[0],It[1])),k.closePath(),k.fill()},se=(Oe,We,Rt)=>{k.strokeStyle=We,k.lineCap=k.lineJoin="round";for(let It of Oe)k.lineWidth=Rt||It.w,k.beginPath(),It.p.forEach((Vn,fr)=>fr?k.lineTo(Vn[0],Vn[1]):k.moveTo(Vn[0],Vn[1])),k.stroke()};Te(Sa.grounds.filter((Oe)=>Oe.c==="g").map((Oe)=>Oe.p).concat(Sa.parks),"#bcdba6"),Te(Sa.water.map((Oe)=>Oe.p),"#6fb3c8"),se(Sa.canals.filter((Oe)=>Oe.k==="canal"||Oe.k==="river"),"#6fb3c8",14),Te(Sa.buildings.map((Oe)=>Oe.p),"#cfc9bc"),se(qs,"#f7f4ea",3),se(fi,"#ffffff"),se(fi.filter((Oe)=>gi.test(Oe.k)),"#f3d98a")}{let k=Zi.getContext("2d");k.setTransform(1,0,0,1,Kf,Yf),k.lineCap=k.lineJoin="round";let Te=(se,Oe,We,Rt)=>{k.strokeStyle=Oe,k.lineWidth=We,k.setLineDash(Rt||[]);for(let It of se)k.beginPath(),It.forEach((Vn,fr)=>fr?k.lineTo(Vn[0],Vn[1]):k.moveTo(Vn[0],Vn[1])),k.stroke();k.setLineDash([])};if(Te(hi.rail||[],"#6b5d4f",2),Te(hi.subway||[],"#1e4f9c",5,[14,10]),Oa){Te([Oa.line],"#f08a24",6),k.fillStyle="#fff",k.strokeStyle="#f08a24",k.lineWidth=3;for(let se of Oa.stops)k.beginPath(),k.arc(se.at[0],se.at[1],7,0,7),k.fill(),k.stroke()}k.fillStyle="#1e4f9c";for(let se of hi.stations||[])k.beginPath(),k.arc(se.at[0],se.at[1],11,0,7),k.fill()}function lc(){let k=Math.min(devicePixelRatio,2),Te=rl.clientWidth*k;if(!Te)return;if(rl.width!==Te)rl.width=rl.height=Te;let se=ra.car||Ar,Oe=ra.view==="map"?900:300,We=Te/Oe,Rt=se.x+Kf-Oe/2,It=se.z+Yf-Oe/2;Ca.fillStyle="#e8ebe2",Ca.fillRect(0,0,Te,Te),Ca.drawImage(Zi,Rt,It,Oe,Oe,0,0,Te,Te);let Vn=(fr,rr,sr)=>{Ca.fillStyle=sr,Ca.beginPath(),Ca.arc((fr.x-se.x+Oe/2)*We,(fr.z-se.z+Oe/2)*We,rr*k,0,7),Ca.fill()};for(let fr of qo)if(fr.path)Vn(fr,2,"#4c5a52");for(let fr of Bo)if(fr!==Ar)Vn(fr,2.4,"#e5483b");if(Ar.path){Ca.strokeStyle="#2b7de9",Ca.lineWidth=2.5*k,Ca.beginPath(),Ca.moveTo((Ar.x-se.x+Oe/2)*We,(Ar.z-se.z+Oe/2)*We);for(let fr of Ar.path.slice(Ar.i))Ca.lineTo((fr.b.x-se.x+Oe/2)*We,(fr.b.z-se.z+Oe/2)*We);Ca.stroke()}if(Ua.line.length>1)Ca.strokeStyle="#e0a100",Ca.lineWidth=3*k,Ca.lineJoin="round",Ca.beginPath(),Ua.line.forEach((fr,rr)=>{let sr=(fr[0]-se.x+Oe/2)*We,cr=(fr[1]-se.z+Oe/2)*We;if(rr)Ca.lineTo(sr,cr);else Ca.moveTo(sr,cr)}),Ca.stroke();{let fr=(Ja.at[0]-se.x)*We,rr=(Ja.at[1]-se.z)*We,sr=Math.max(Math.abs(fr),Math.abs(rr))/(Te/2-11*k),cr=sr>1?1/sr:1;Ca.fillStyle="#0b5d3b",Ca.strokeStyle="#ffc933",Ca.lineWidth=3*k,Ca.beginPath(),Ca.arc(Te/2+fr*cr,Te/2+rr*cr,6*k,0,7),Ca.fill(),Ca.stroke()}Ca.save(),Ca.translate((Ar.x-se.x+Oe/2)*We,(Ar.z-se.z+Oe/2)*We),Ca.rotate(Math.atan2(Math.sin(Ar.ang),-Math.cos(Ar.ang))),Ca.fillStyle="#1f5fbf",Ca.strokeStyle="#fff",Ca.lineWidth=2*k,Ca.beginPath(),Ca.moveTo(0,-8*k),Ca.lineTo(6*k,6*k),Ca.lineTo(0,3*k),Ca.lineTo(-6*k,6*k),Ca.closePath(),Ca.stroke(),Ca.fill(),Ca.restore()}var sc=0;function fc(k){if(k-sc<250)return;sc=k;let Te=Wa(Ar.x,Ar.z,45,(We)=>We.road.n),se=Sa.places.map((We)=>[Math.hypot(We.at[0]-Ar.x,We.at[1]-Ar.z),We.n]).sort((We,Rt)=>We[0]-Rt[0])[0],Oe=[Te&&Te.seg.road.n,se&&se[0]<90&&"ใกล้ "+se[1]].filter(Boolean).join(" · ")||"นางเลิ้ง";Ia("#where span").textContent=Oe,Ia("#s-where").textContent=Oe,Ia("#s-dist").textContent=Ar.dist<1000?Math.round(Ar.dist)+" ม.":(Ar.dist/1000).toFixed(2)+" กม.",Ia("#s-speed").textContent=(Ar.v*3.6).toFixed(1),qd(k)}var dc={frames:0};function cc(){let k=zs.clientWidth,Te=zs.clientHeight;if(!k||!Te)return;fs.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(dd/(k*Te)))),fs.setSize(k,Te,!1),bi.setSize(k,Te),to.aspect=k/Te,to.fov=k<Te?68:55,to.updateProjectionMatrix()}new ResizeObserver(cc).observe(zs);cc();Lo("drone");if(tl)nl();else if(Li(Ar),Ar.path)Ar.ang=Math.atan2(Ar.path[0].ux,Ar.path[0].uz),Rs(Ar.ang);function f_(){let k=to.position;for(let Te=0.04;Te<0.8;Te+=0.04){let se=Io(Ar.x+(k.x-Ar.x)*Te,Ar.z+(k.z-Ar.z)*Te);if(se&&se.hh>1+(k.y-1)*Te)return!0}return!1}var Ol=performance.now(),al=1,uc=0,Ni=0;function Zf(k){if(k-Ol<cd){requestAnimationFrame(Zf);return}let Te=Math.min((k-Ol)/1000,0.05);Ol=k,dc.frames++;let se=Te*ra.speed,Oe=k/1000,We=No.f,Rt=No.t;if(Fo.has("KeyW")||Fo.has("ArrowUp"))We+=1;if(Fo.has("KeyS")||Fo.has("ArrowDown"))We-=1;if(Fo.has("KeyD")||Fo.has("ArrowRight"))Rt+=1;if(Fo.has("KeyA")||Fo.has("ArrowLeft"))Rt-=1;if(We=Ha(We,-1,1),Rt=Ha(Rt,-1,1),(We||Rt)&&Ar.auto){if(Ar.auto=!1,yi(!1),Ar.auto=!1,ko(Ar,null),ra.view==="car"||ra.view==="map"||ra.view==="drone")Lo("follow")}for(let er of Bo){if(er===kr.rider)continue;if(er===Ar&&!er.auto)ac(er,se,We,Rt);else Xf(er,se);Md(er,se)}if(Ni+=se*1000,Df(se,Ni),Hd(),Vf(Ni),kf(Ni),Of!==Ar.path)Bf();let It=ra.car||Ar,Vn=to.position.distanceTo(Va.target);if(bs.position.set(Ar.x,Ar.y+0.06,Ar.z),bs.scale.setScalar(Ha(Vn/14,1,40)),As.position.set(Ar.x,Ar.y+3.4+Vn/30,Ar.z),As.visible=ra.view==="map"||ra.view==="drone"&&f_()||ra.view==="car"||!!kr.rider,bs.visible=!(kr.rider&&ra.car===kr.bus),wi.scale.setScalar(Ha(Vn/20,1,30)),ys.visible=!!ra.car,So.visible=!!ra.car||ra.view==="drone",So.visible&&!ra.car){if(ja.set(Ar.x+6.5,(Ar.y||0)+5,Ar.z-1),So.position.distanceTo(ja)>60)So.position.copy(ja);else So.position.lerp(ja,1-Math.exp(-Te/0.4));So.rotation.y=Ar.ang;for(let er of So.rotors)er.rotation.y+=Te*38}if(ra.car){let er=ra.car;ys.position.set(er.x,(er.y||0)+0.06,er.z),So.position.lerp(ja.set(er.x+9.5,7,er.z-1),1-Math.exp(-Te/0.4)),So.rotation.y=er.ang;for(let dr of So.rotors)dr.rotation.y+=Te*38}let fr=Hf[ra.view],rr=ra.view==="drone"||ra.view==="car";if(ja.set(It.x,fr.y+(ra.view==="map"||rr?0:It.y||0),It.z).sub(Va.target),rr&&ja.length()<60)ja.multiplyScalar(1-Math.exp(-Te/0.4));to.position.add(ja),Va.target.add(ja);let sr=ai(It.ang-el);if(Rs(It.ang),ra.view!=="map"&&!rr&&!ra.drag)ja.copy(to.position).sub(Va.target).applyAxisAngle(Xo,sr),to.position.copy(Va.target).add(ja);if(ra.settle>0){ra.settle-=Te;let er=fr.off(Math.sin(It.ang),Math.cos(It.ang)).add(Va.target);to.position.lerp(er,1-Math.exp(-Te/0.22))}Va.update(),ao.copy(to);let cr=1;if(ra.view==="follow"){ja.copy(to.position).sub(Va.target),cr=0.25;for(let er of[1,0.85,0.7,0.56,0.44,0.34]){let dr=Io(Va.target.x+ja.x*er,Va.target.z+ja.z*er);if(!dr||Va.target.y+ja.y*er>dr.hh+0.6){cr=er;break}}}if(al+=(cr-al)*(cr<al?0.45:0.06),al<0.995)ao.position.copy(Va.target).add(ja.copy(to.position).sub(Va.target).multiplyScalar(al));let ur=Ha(Vn/45,0.12,25);if(Math.abs(ur/ao.near-1)>0.1||ao.aspect!==to.aspect)to.near=ur,to.updateProjectionMatrix();ao.near=to.near,ao.updateProjectionMatrix(),ao.updateMatrixWorld(),La.fog.near=Math.max(140,Vn*1.3),La.fog.far=Math.max(1500,Vn*5),hd.position.set(ao.position.x,0,ao.position.z);let tr=Ha(Vn*2.4,70,480);if(Math.abs(tr/uc-1)>0.12){uc=tr;let er=Ho.shadow.camera;er.left=er.bottom=-tr,er.right=er.top=tr,er.updateProjectionMatrix(),ki.scale.set(tr*2.2,1,tr*2.2)}Ho.target.position.set(It.x,0,It.z),Ho.position.copy(Ho.target.position).addScaledVector(md,600),ki.position.set(It.x,0.03,It.z),Wf(ao.position,Va.target,ra.view==="drone"||ra.view==="follow"||ra.view==="car"),tc(k),oi.draw(La,ao),bi.render(La,ao),Xd(k),lc(),fc(k),requestAnimationFrame(Zf)}vi();ks.remove();requestAnimationFrame(Zf);function u_(k,Te=0.05){for(let se=0;se<k/Te;se++){Ni+=Te*1000;for(let Oe of Bo){if(Oe===kr.rider)continue;if(Xf(Oe,Te),Vi.walkSteps++,Io(Oe.x,Oe.z)&&!(Wa(Oe.x,Oe.z,3,po)&&si.d<=1.6)){if(Vi.inWall++,Vi.walls.length<30){let We=Oe.path&&Oe.path[Oe.i];Vi.walls.push([Oe.id,Oe.mode,+Oe.x.toFixed(1),+Oe.z.toFixed(1),We?We.road.k+" "+We.road.n+" w"+We.road.w+" len"+Math.round(We.len):"no path",Wa(Oe.x,Oe.z,30,po)?+si.d.toFixed(1):-1,ei(Oe.x,Oe.z)])}}}Df(Te,Ni),kf(Ni)}return Ol=performance.now(),{...Vi}}var d_={version:Ns,guide:Ua,newRound:Js,bar:Ja,gpu:{kind:oi.kind,why:oi.why},stats:dc,renderer:fs,trip:kr,startTrip:nl,get simNow(){return Ni},soak:u_,heightAt:us,lightOf:ps,sigOf:Xs,engine:Za,trafficKind:Od,whyText:vl,routeJS:Ef,routeWasm:Mf,nodeList:oo,city:Sa,state:ra,actors:Bo,cars:qo,traffic:Vi,errors:Qi,camera:to,eyeCam:ao,controls:Va,allowed:ei,inBuilding:Io,nearSeg:Wa,nearestNode:Po,route:io,pickAt:Il,groundAt:qf,goTo:Si,setHero:wl,setView:Lo,setMode:Yi,setTour:yi,rideWith:Pl,placeNodes:Pi,keys:Fo,joy:No,KINDS:pi,get hero(){return Ar}};window.demo=d_;
