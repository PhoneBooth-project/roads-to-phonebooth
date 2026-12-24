import{Gt,se,Xe,jn,un,Jn,ie,Ye,te,J,m,p,I,G,fe,pe,me,ge,B,cn,dn,hn,fn,ae,pn,mn,gn,Ke,Ze,xn,_n,yn,bn,vn,Sn,Tn,Mn,wn,An,En,Cn,zt,Rn,Nn,Pn,Ln,er,tr,nr,N,Dn,Fn,In,Bn,wr,Un,On,Q,Y,Me,we,Ae,oe,je,g,Ee,xe,y,Vt,z,v,Ce,le,K,C,x,f,b,Ht,Wt,F,qt,$t,Je,Re,E,R,M,Ne,_e,P,ye,Qe,Pe,Le,De,Fe,Xt,Yt,Kt,Zt,et,tt,nt,rt,st,be,it,at,ot,lt,ut,ct,dt,ht,ft,pt,mt,gt,xt,_t,yt,bt,vt,St,Tt,Mt,ve,wt,At,sr,Z,Et,jt,Jt,i,kn,Ct,Gn,Se,He,zn,ue,Qt,Er,Ie,ir,ar,Nt,r,t,h,os,Hn,W,Be,Ue,Wn,n,U,e,l,a,A,u,ce,tn,qn,o,or,V,q,Pt,s,lr,Lt,X,Dt,Ft,c,S,O,Xn,T,d,de,ke,Ge,nn,ne,xr,L,rn,_r,_,Yn,H,ze,cr,dr,he,Bt,qe,ee,hr,sn,an,j,Pr,ls,$e,Lr,w,Ur,Or,Ut,D,on,Ot,Ve,Zn,Tr,ln,Mr,kt}from"./main-whanw7wq.js";var mu,Xl,ul,hu=(k,Te)=>{for(var[re,Oe,We]of mu||[])for(var Rt=[k],It=globalThis,en=It.document,vr,pr,Sr,Rr,br;pr=Rt.pop();)if(!Xl[pr]&&(Sr=Oe[pr])){Xl[pr]=1;for(Rr=1;Rr<Sr.length;Rr++)Rt.push(We[Sr[Rr]]);if(!Te&&pr!==k&&(vr=en&&en.head)){if(ul===void 0)ul=(Rr=en.querySelector("meta[property=csp-nonce]"))&&(Rr.nonce||Rr.getAttribute("nonce"))||"";if(br=en.createElement("link"),br.rel="modulepreload",br.crossOrigin="",ul)br.nonce=ul;br.href=new It.URL(Sr[0],re),vr.appendChild(br)}}},Uc=(k,Te,re,Oe)=>{for(var We={},Rt=0;Rt<Te.length;Rt++)We[Te[Rt]]=re[Rt];(mu||=[]).push([k,We,Te]),Xl||={},hu(Te[Oe],1)};Uc(import.meta.url,["13stpmbm","exqdn9sv","whanw7wq"],[["./main.js",2],["./webgpu-exqdn9sv.js",2],["./main-whanw7wq.js"]],0);
var Es="26.12.24-alpha.1848";function Fu(){let k=null,Te=!1,re=null,Oe=null;function We(Rt,It){Oe=k.requestAnimationFrame(We),re(Rt,It)}return{start:function(){if(Te===!0)return;if(re===null)return;if(k===null)return;Oe=k.requestAnimationFrame(We),Te=!0},stop:function(){if(k!==null)k.cancelAnimationFrame(Oe);Te=!1},setAnimationLoop:function(Rt){re=Rt},setContext:function(Rt){k=Rt}}}function Gc(k){let Te=new WeakMap;function re(vr,pr){let{array:Sr,usage:Rr}=vr,br=Sr.byteLength,fr=k.createBuffer();k.bindBuffer(pr,fr),k.bufferData(pr,Sr,Rr),vr.onUploadCallback();let rr;if(Sr instanceof Float32Array)rr=k.FLOAT;else if(typeof Float16Array<"u"&&Sr instanceof Float16Array)rr=k.HALF_FLOAT;else if(Sr instanceof Uint16Array)rr=k.UNSIGNED_SHORT;else if(Sr instanceof Int16Array)rr=k.SHORT;else if(Sr instanceof Uint32Array)rr=k.UNSIGNED_INT;else if(Sr instanceof Int32Array)rr=k.INT;else if(Sr instanceof Int8Array)rr=k.BYTE;else if(Sr instanceof Uint8Array)rr=k.UNSIGNED_BYTE;else if(Sr instanceof Uint8ClampedArray)rr=k.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Sr);return{buffer:fr,type:rr,bytesPerElement:Sr.BYTES_PER_ELEMENT,version:vr.version,size:br}}function Oe(vr,pr,Sr){let{array:Rr,updateRanges:br}=pr;if(k.bindBuffer(Sr,vr),br.length===0)k.bufferSubData(Sr,0,Rr);else{br.sort(We);let fr=0;for(let rr=1;rr<br.length;rr++){let Ar=br[fr],Qn=br[rr];if(Qn.start<=Ar.start+Ar.count+1)Ar.count=Math.max(Ar.count,Qn.start+Qn.count-Ar.start);else++fr,br[fr]=Qn}br.length=fr+1;for(let rr=0,Ar=br.length;rr<Ar;rr++){let Qn=br[rr];k.bufferSubData(Sr,Qn.start*Rr.BYTES_PER_ELEMENT,Rr,Qn.start,Qn.count)}pr.clearUpdateRanges()}pr.onUploadCallback()}function We(vr,pr){return vr.start-pr.start}function Rt(vr){if(vr.isInterleavedBufferAttribute)vr=vr.data;return Te.get(vr)}function It(vr){if(vr.isInterleavedBufferAttribute)vr=vr.data;let pr=Te.get(vr);if(pr)k.deleteBuffer(pr.buffer),Te.delete(vr)}function en(vr,pr){if(vr.isInterleavedBufferAttribute)vr=vr.data;if(vr.isGLBufferAttribute){let Rr=Te.get(vr);if(!Rr||Rr.version<vr.version)Te.set(vr,{buffer:vr.buffer,type:vr.type,bytesPerElement:vr.elementSize,version:vr.version});return}let Sr=Te.get(vr);if(Sr===void 0)Te.set(vr,re(vr,pr));else if(Sr.version<vr.version){if(Sr.size!==vr.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Oe(Sr.buffer,vr,pr),Sr.version=vr.version}}return{get:Rt,remove:It,update:en}}var zc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vc=`#ifdef USE_ALPHAHASH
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
#endif`,Wc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yc=`#ifdef USE_AOMAP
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
#endif`,Zc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$c=`#ifdef USE_BATCHING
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
#endif`,jc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,Hp=`uniform sampler2D dfgLUT;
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
}`,kp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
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
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform float backgroundBlurriness;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,eh=`uniform vec3 diffuse;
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
}`,th=`#include <common>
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
}`,nh=`uniform vec3 diffuse;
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
}`,rh=`#define LAMBERT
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
}`,ah=`#define LAMBERT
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
}`,oh=`#define MATCAP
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
}`,ih=`#define MATCAP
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
}`,sh=`#define NORMAL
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
}`,lh=`#define NORMAL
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
}`,fh=`#define PHONG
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
}`,uh=`#define PHONG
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
}`,dh=`#define STANDARD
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
}`,ch=`#define STANDARD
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
}`,ph=`#define TOON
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
}`,mh=`#define TOON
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
}`,hh=`uniform float size;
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
}`,xh=`uniform vec3 diffuse;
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
}`,gh=`#include <common>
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
}`,_h=`uniform vec3 color;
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
}`,Sh=`uniform float rotation;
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
}`,vh=`uniform vec3 diffuse;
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
}`,Za={alphahash_fragment:zc,alphahash_pars_fragment:Vc,alphamap_fragment:Wc,alphamap_pars_fragment:Xc,alphatest_fragment:qc,alphatest_pars_fragment:Kc,aomap_fragment:Yc,aomap_pars_fragment:Zc,batching_pars_vertex:$c,batching_vertex:jc,begin_vertex:Qc,beginnormal_vertex:Jc,bsdfs:ep,iridescence_fragment:tp,bumpmap_pars_fragment:np,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:lp,color_pars_vertex:fp,color_vertex:up,common:dp,defaultnormal_vertex:cp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:hp,emissivemap_pars_fragment:xp,colorspace_fragment:gp,colorspace_pars_fragment:_p,envmap_fragment:Sp,envmap_common_pars_fragment:vp,envmap_pars_fragment:Ep,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Up,envmap_vertex:Tp,fog_vertex:bp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:yp,lights_pars_begin:Dp,lights_toon_fragment:Np,lights_toon_pars_fragment:Ip,lights_phong_fragment:Op,lights_phong_pars_fragment:Fp,lights_physical_fragment:Bp,lights_physical_pars_fragment:Hp,lights_fragment_begin:kp,lights_fragment_maps:Gp,lights_fragment_end:zp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Kp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:$p,map_particle_pars_fragment:jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:em,morphcolor_vertex:tm,morphnormal_vertex:nm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:lm,normal_vertex:fm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:hm,packing:xm,premultiplied_alpha_fragment:gm,project_vertex:_m,dithering_fragment:Sm,dithering_pars_fragment:vm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:bm,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:wm,skinning_vertex:Pm,skinnormal_vertex:Lm,specularmap_fragment:ym,specularmap_pars_fragment:Dm,tonemapping_fragment:Um,tonemapping_pars_fragment:Nm,transmission_fragment:Im,transmission_pars_fragment:Om,uv_pars_fragment:Fm,uv_pars_vertex:Bm,uv_vertex:Hm,worldpos_vertex:km,background_vert:Gm,background_frag:zm,backgroundCube_vert:Vm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Km,depth_frag:Ym,distance_vert:Zm,distance_frag:$m,equirect_vert:jm,equirect_frag:Qm,linedashed_vert:Jm,linedashed_frag:eh,meshbasic_vert:th,meshbasic_frag:nh,meshlambert_vert:rh,meshlambert_frag:ah,meshmatcap_vert:oh,meshmatcap_frag:ih,meshnormal_vert:sh,meshnormal_frag:lh,meshphong_vert:fh,meshphong_frag:uh,meshphysical_vert:dh,meshphysical_frag:ch,meshtoon_vert:ph,meshtoon_frag:mh,points_vert:hh,points_frag:xh,shadow_vert:gh,shadow_frag:_h,sprite_vert:Sh,sprite_frag:vh};class hl extends ce{constructor(k=1,Te={}){super(k,k,Te);this.isWebGLCubeRenderTarget=!0;let re={width:k,height:k,depth:1},Oe=[re,re,re,re,re,re];this.texture=new ne(Oe),this._setTextureOptions(Te),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(k,Te){this.texture.type=Te.type,this.texture.colorSpace=Te.colorSpace,this.texture.generateMipmaps=Te.generateMipmaps,this.texture.minFilter=Te.minFilter,this.texture.magFilter=Te.magFilter;let re={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Oe=new _(5,5,5),We=new $e({name:"CubemapFromEquirect",uniforms:an(re.uniforms),vertexShader:re.vertexShader,fragmentShader:re.fragmentShader,side:m,blending:I});We.uniforms.tEquirect.value=Te;let Rt=new d(Oe,We),It=Te.minFilter;if(Te.minFilter===z)Te.minFilter=y;return new Ve(1,10,this).update(k,Rt),Te.minFilter=It,Rt.geometry.dispose(),Rt.material.dispose(),this}clear(k,Te=!0,re=!0,Oe=!0){let We=k.getRenderTarget();for(let Rt=0;Rt<6;Rt++)k.setRenderTarget(this,Rt),k.clear(Te,re,Oe);k.setRenderTarget(We)}}class Zl{constructor(k,Te){this._renderer=k,this._name=Te,this._cubeCamera=new Ve(1,10,null),this._boxMesh=new d(new _(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(k,Te){let re;if(k.mapping===Q||k.mapping===Y){if(this._cubemapMaterial===null)this._cubemapMaterial=gu(this._name);re=this._cubemapMaterial,re.uniforms.flipEnvMap.value=k.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=xu(this._name);re=this._equirectMaterial}return re.uniforms.envMap.value=k,this.render(Te,0,re),Te}render(k,Te,re){let Oe=this._boxMesh,We=this._cubeCamera;Oe.material=re,We.renderTarget=k,We.activeMipmapLevel=Te;let Rt=k.width>>Te;k.viewport.set(0,0,Rt,Rt),We.update(this._renderer,Oe),k.viewport.set(0,0,k.width,k.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=xu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(k){this._boxMesh.material=k,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function pl(k,Te,re){return new hl(k,{minFilter:z,generateMipmaps:Te,type:b,colorSpace:jt,depthBuffer:re})}function Ms(k,Te,re){return new $e({name:k,uniforms:Te,vertexShader:Za.cube_vert,fragmentShader:re,side:m,blending:I,depthTest:!1,depthWrite:!1})}function xu(k){return Ms(k+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gu(k){return Ms(k+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Eh=256,_u=256,Mh=512;class Bu{constructor(k){this._cubeMapGenerator=new Zl(k,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(k,Te,re=null){let Oe=Te*9-1,We=(Oe<0?Math.max(Oe+1,0):Math.pow(2,Oe))/64,Rt=Math.min(Math.max(Ue(6/We),16),Eh),It=Math.min(2*Rt,_u),en=2/It,vr=2/Rt,pr=Math.max(Math.sqrt(Math.max(We*We-vr*vr/3-en*en/6,0)),0.25*vr);if(re!==null&&re.width!==Rt)re.dispose(),re=null;if(re===null)re=pl(Rt,!1,!1),re.texture.minFilter=y;let Sr=this._getSourceTarget(k);if(this._blurMaterial===null)this._blurMaterial=Th();let Rr=this._blurMaterial.uniforms;return Rr.envMap.value=Sr.texture,Rr.falloff.value=-0.5/(pr*pr),Rr.level.value=Math.log2(Sr.width/It),Rr.sourceSize.value=It,Rr.radius.value=Rt>16?Math.ceil(4*pr/en):0,this._cubeMapGenerator.render(re,0,this._blurMaterial),re}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(k){let Te=k.image,Oe=k.mapping===Q||k.mapping===Y?Te[0].width||Te[0].image.width:Te.width/8,We=Math.min(Math.max(Ue(Oe),_u),Mh);if(this._sourceTarget!==null&&this._sourceTarget.width!==We)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=pl(We,!0,!1);return this._cubeMapGenerator.fromTexture(k,this._sourceTarget),this._sourceTarget}}function Th(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ca={common:{diffuse:{value:new s(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l}},envmap:{envMap:{value:null},envMapRotation:{value:new l},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l},normalScale:{value:new n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new s(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new s(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0},uvTransform:{value:new l}},sprite:{diffuse:{value:new s(16777215)},opacity:{value:1},center:{value:new n(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l},alphaMap:{value:null},alphaMapTransform:{value:new l},alphaTest:{value:0}}},bi={basic:{uniforms:j([Ca.common,Ca.specularmap,Ca.envmap,Ca.aomap,Ca.lightmap,Ca.fog]),vertexShader:Za.meshbasic_vert,fragmentShader:Za.meshbasic_frag},lambert:{uniforms:j([Ca.common,Ca.specularmap,Ca.envmap,Ca.aomap,Ca.lightmap,Ca.emissivemap,Ca.bumpmap,Ca.normalmap,Ca.displacementmap,Ca.fog,Ca.lights,{emissive:{value:new s(0)},envMapIntensity:{value:1}}]),vertexShader:Za.meshlambert_vert,fragmentShader:Za.meshlambert_frag},phong:{uniforms:j([Ca.common,Ca.specularmap,Ca.envmap,Ca.aomap,Ca.lightmap,Ca.emissivemap,Ca.bumpmap,Ca.normalmap,Ca.displacementmap,Ca.fog,Ca.lights,{emissive:{value:new s(0)},specular:{value:new s(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Za.meshphong_vert,fragmentShader:Za.meshphong_frag},standard:{uniforms:j([Ca.common,Ca.envmap,Ca.aomap,Ca.lightmap,Ca.emissivemap,Ca.bumpmap,Ca.normalmap,Ca.displacementmap,Ca.roughnessmap,Ca.metalnessmap,Ca.fog,Ca.lights,{emissive:{value:new s(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Za.meshphysical_vert,fragmentShader:Za.meshphysical_frag},toon:{uniforms:j([Ca.common,Ca.aomap,Ca.lightmap,Ca.emissivemap,Ca.bumpmap,Ca.normalmap,Ca.displacementmap,Ca.gradientmap,Ca.fog,Ca.lights,{emissive:{value:new s(0)}}]),vertexShader:Za.meshtoon_vert,fragmentShader:Za.meshtoon_frag},matcap:{uniforms:j([Ca.common,Ca.bumpmap,Ca.normalmap,Ca.displacementmap,Ca.fog,{matcap:{value:null}}]),vertexShader:Za.meshmatcap_vert,fragmentShader:Za.meshmatcap_frag},points:{uniforms:j([Ca.points,Ca.fog]),vertexShader:Za.points_vert,fragmentShader:Za.points_frag},dashed:{uniforms:j([Ca.common,Ca.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Za.linedashed_vert,fragmentShader:Za.linedashed_frag},depth:{uniforms:j([Ca.common,Ca.displacementmap]),vertexShader:Za.depth_vert,fragmentShader:Za.depth_frag},normal:{uniforms:j([Ca.common,Ca.bumpmap,Ca.normalmap,Ca.displacementmap,{opacity:{value:1}}]),vertexShader:Za.meshnormal_vert,fragmentShader:Za.meshnormal_frag},sprite:{uniforms:j([Ca.sprite,Ca.fog]),vertexShader:Za.sprite_vert,fragmentShader:Za.sprite_frag},background:{uniforms:{uvTransform:{value:new l},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Za.background_vert,fragmentShader:Za.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l}},vertexShader:Za.backgroundCube_vert,fragmentShader:Za.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Za.cube_vert,fragmentShader:Za.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Za.equirect_vert,fragmentShader:Za.equirect_frag},distance:{uniforms:j([Ca.common,Ca.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Za.distance_vert,fragmentShader:Za.distance_frag},shadow:{uniforms:j([Ca.lights,Ca.fog,{color:{value:new s(0)},opacity:{value:1}}]),vertexShader:Za.shadow_vert,fragmentShader:Za.shadow_frag}};bi.physical={uniforms:j([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l},clearcoatNormalScale:{value:new n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new l},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l},sheen:{value:0},sheenColor:{value:new s(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l},transmissionSamplerSize:{value:new n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l},attenuationDistance:{value:0},attenuationColor:{value:new s(0)},specularColor:{value:new s(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l},anisotropyVector:{value:new n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l}}]),vertexShader:Za.meshphysical_vert,fragmentShader:Za.meshphysical_frag};var dl={r:0,b:0,g:0},bh=new o,Hu=new l;Hu.set(-1,0,0,0,1,0,0,0,1);function Ah(k,Te,re,Oe,We,Rt){let It=new s(0),en=We===!0?0:1,vr,pr,Sr=null,Rr=0,br=null,fr=new WeakMap,rr=null;function Ar(Hr){let Br=Hr.isScene===!0?Hr.background:null;if(Br&&Br.isTexture){let Kn=Br.mapping;if((Kn===Q||Kn===Y||Kn===Me||Kn===we)&&Hr.backgroundBlurriness>0&&Br.isPMREMTexture===!1)Br=Qn(Hr);else Br=Te.get(Br)}return Br}function Qn(Hr){let Br=Hr.background,Kn=fr.get(Hr);if(Kn===void 0)Kn={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){Kn.texture.removeEventListener("dispose",Kn.onTextureDispose),Kn.texture=null,Kn.renderTarget.dispose(),Kn.renderTarget=null}},fr.set(Hr,Kn);let ur=Hr.backgroundBlurriness;if(Kn.texture!==Br||Kn.version!==Br.pmremVersion||Kn.blurriness!==ur){let yr=Br.image;if(!(yr&&(Br.isCubeTexture===!0?yr.length===6&&yr.includes(void 0)===!1:yr.height>0)))return null;if(rr===null)rr=new Bu(k);if(Kn.renderTarget=rr.fromTexture(Br,ur,Kn.renderTarget),Kn.texture!==Br){if(Kn.texture!==null)Kn.texture.removeEventListener("dispose",Kn.onTextureDispose);Br.addEventListener("dispose",Kn.onTextureDispose),Kn.texture=Br}Kn.version=Br.pmremVersion,Kn.blurriness=ur}return Kn.renderTarget.texture}function $n(Hr){let Br=!1,Kn=Ar(Hr);if(Kn===null)Fr(It,en);else if(Kn&&Kn.isColor)Fr(Kn,1),Br=!0;let ur=k.xr.getEnvironmentBlendMode();if(ur==="additive")re.buffers.color.setClear(0,0,0,1,Rt);else if(ur==="alpha-blend")re.buffers.color.setClear(0,0,0,0,Rt);if(k.autoClear||Br)re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),k.clear(k.autoClearColor,k.autoClearDepth,k.autoClearStencil)}function Dr(Hr,Br){let Kn=Ar(Br);if(Kn&&Kn.isCubeTexture){if(pr===void 0)pr=new d(new _(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:an(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:m,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),pr.geometry.deleteAttribute("normal"),pr.geometry.deleteAttribute("uv"),pr.onBeforeRender=function(ur,yr,Kr){this.matrixWorld.copyPosition(Kr.matrixWorld)},Object.defineProperty(pr.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Oe.update(pr);if(pr.material.uniforms.envMap.value=Kn,pr.material.uniforms.backgroundBlurriness.value=Br.backgroundBlurriness,pr.material.uniforms.backgroundIntensity.value=Br.backgroundIntensity,pr.material.uniforms.backgroundRotation.value.setFromMatrix4(bh.makeRotationFromEuler(Br.backgroundRotation)).transpose(),Kn.isRenderTargetTexture===!1)pr.material.uniforms.backgroundRotation.value.premultiply(Hu);if(pr.material.toneMapped=a.getTransfer(Kn.colorSpace)!==i,Sr!==Kn||Rr!==Kn.version||br!==k.toneMapping)pr.material.needsUpdate=!0,Sr=Kn,Rr=Kn.version,br=k.toneMapping;pr.layers.enableAll(),Hr.unshift(pr,pr.geometry,pr.material,0,0,null)}else if(Kn&&Kn.isTexture){if(vr===void 0)vr=new d(new he(2,2),new $e({name:"BackgroundMaterial",uniforms:an(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:J,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),vr.geometry.deleteAttribute("normal"),Object.defineProperty(vr.material,"map",{get:function(){return this.uniforms.t2D.value}}),Oe.update(vr);if(vr.material.uniforms.t2D.value=Kn,vr.material.uniforms.backgroundIntensity.value=Br.backgroundIntensity,vr.material.toneMapped=a.getTransfer(Kn.colorSpace)!==i,Kn.matrixAutoUpdate===!0)Kn.updateMatrix();if(vr.material.uniforms.uvTransform.value.copy(Kn.matrix),Sr!==Kn||Rr!==Kn.version||br!==k.toneMapping)vr.material.needsUpdate=!0,Sr=Kn,Rr=Kn.version,br=k.toneMapping;vr.layers.enableAll(),Hr.unshift(vr,vr.geometry,vr.material,0,0,null)}}function Fr(Hr,Br){Hr.getRGB(dl,Pr(k)),re.buffers.color.setClear(dl.r,dl.g,dl.b,Br,Rt)}function Nr(){if(pr!==void 0)pr.geometry.dispose(),pr.material.dispose(),pr=void 0;if(vr!==void 0)vr.geometry.dispose(),vr.material.dispose(),vr=void 0;if(fr=new WeakMap,rr!==null)rr.dispose(),rr=null}return{getClearColor:function(){return It},setClearColor:function(Hr,Br=1){It.set(Hr),en=Br,Fr(It,en)},getClearAlpha:function(){return en},setClearAlpha:function(Hr){en=Hr,Fr(It,en)},render:$n,addToRenderList:Dr,dispose:Nr}}function Rh(k,Te){let re=k.getParameter(k.MAX_VERTEX_ATTRIBS),Oe={},We=br(null),Rt=We,It=!1;function en(Wr,Zr,Vn,Xr,jr){let aa=!1,zr=Rr(Wr,Xr,Vn,Zr);if(Rt!==zr)Rt=zr,pr(Rt.object);if(aa=fr(Wr,Xr,Vn,jr),aa)rr(Wr,Xr,Vn,jr);if(jr!==null)Te.update(jr,k.ELEMENT_ARRAY_BUFFER);if(aa||It){if(It=!1,Nr(Wr,Zr,Vn,Xr),jr!==null)k.bindBuffer(k.ELEMENT_ARRAY_BUFFER,Te.get(jr).buffer)}}function vr(){return k.createVertexArray()}function pr(Wr){return k.bindVertexArray(Wr)}function Sr(Wr){return k.deleteVertexArray(Wr)}function Rr(Wr,Zr,Vn,Xr){let jr=Xr.wireframe===!0,aa=Oe[Zr.id];if(aa===void 0)aa={},Oe[Zr.id]=aa;let zr=Wr.isInstancedMesh===!0?Wr.id:0,da=aa[zr];if(da===void 0)da={},aa[zr]=da;let ra=da[Vn.id];if(ra===void 0)ra={},da[Vn.id]=ra;let fa=ra[jr];if(fa===void 0)fa=br(vr()),ra[jr]=fa;return fa}function br(Wr){let Zr=[],Vn=[],Xr=[];for(let jr=0;jr<re;jr++)Zr[jr]=0,Vn[jr]=0,Xr[jr]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Zr,enabledAttributes:Vn,attributeDivisors:Xr,object:Wr,attributes:{},index:null}}function fr(Wr,Zr,Vn,Xr){let jr=Rt.attributes,aa=Zr.attributes,zr=0,da=Vn.getAttributes();for(let ra in da)if(da[ra].location>=0){let Ua=jr[ra],ya=aa[ra];if(ya===void 0){if(ra==="instanceMatrix"&&Wr.instanceMatrix)ya=Wr.instanceMatrix;if(ra==="instanceColor"&&Wr.instanceColor)ya=Wr.instanceColor}if(Ua===void 0)return!0;if(Ua.attribute!==ya)return!0;if(ya&&Ua.data!==ya.data)return!0;zr++}if(Rt.attributesNum!==zr)return!0;if(Rt.index!==Xr)return!0;return!1}function rr(Wr,Zr,Vn,Xr){let jr={},aa=Zr.attributes,zr=0,da=Vn.getAttributes();for(let ra in da)if(da[ra].location>=0){let Ua=aa[ra];if(Ua===void 0){if(ra==="instanceMatrix"&&Wr.instanceMatrix)Ua=Wr.instanceMatrix;if(ra==="instanceColor"&&Wr.instanceColor)Ua=Wr.instanceColor}let ya={};if(ya.attribute=Ua,Ua&&Ua.data)ya.data=Ua.data;jr[ra]=ya,zr++}Rt.attributes=jr,Rt.attributesNum=zr,Rt.index=Xr}function Ar(){let Wr=Rt.newAttributes;for(let Zr=0,Vn=Wr.length;Zr<Vn;Zr++)Wr[Zr]=0}function Qn(Wr){$n(Wr,0)}function $n(Wr,Zr){let Vn=Rt.newAttributes,Xr=Rt.enabledAttributes,jr=Rt.attributeDivisors;if(Vn[Wr]=1,Xr[Wr]===0)k.enableVertexAttribArray(Wr),Xr[Wr]=1;if(jr[Wr]!==Zr)k.vertexAttribDivisor(Wr,Zr),jr[Wr]=Zr}function Dr(){let Wr=Rt.newAttributes,Zr=Rt.enabledAttributes;for(let Vn=0,Xr=Zr.length;Vn<Xr;Vn++)if(Zr[Vn]!==Wr[Vn])k.disableVertexAttribArray(Vn),Zr[Vn]=0}function Fr(Wr,Zr,Vn,Xr,jr,aa,zr){if(zr===!0)k.vertexAttribIPointer(Wr,Zr,Vn,jr,aa);else k.vertexAttribPointer(Wr,Zr,Vn,Xr,jr,aa)}function Nr(Wr,Zr,Vn,Xr){Ar();let jr=Xr.attributes,aa=Vn.getAttributes(),zr=Zr.defaultAttributeValues;for(let da in aa){let ra=aa[da];if(ra.location>=0){let fa=jr[da];if(fa===void 0){if(da==="instanceMatrix"&&Wr.instanceMatrix)fa=Wr.instanceMatrix;if(da==="instanceColor"&&Wr.instanceColor)fa=Wr.instanceColor}if(fa!==void 0){let Ua=fa.normalized,ya=fa.itemSize,ia=Te.get(fa);if(ia===void 0)continue;let{buffer:pa,type:Da,bytesPerElement:za}=ia,Ha=Da===k.INT||Da===k.UNSIGNED_INT||fa.gpuType===C;if(fa.isInterleavedBufferAttribute){let Jr=fa.data,Ta=Jr.isInterleavedBuffer===!0?Jr.stride:Jr.itemSize,Ma=fa.offset;if(Jr.isInstancedInterleavedBuffer||Jr.isInstancedBufferAttribute){for(let ba=0;ba<ra.locationSize;ba++)$n(ra.location+ba,Jr.meshPerAttribute);if(Wr.isInstancedMesh!==!0&&Xr._maxInstanceCount===void 0)Xr._maxInstanceCount=Jr.meshPerAttribute*Jr.count}else for(let ba=0;ba<ra.locationSize;ba++)Qn(ra.location+ba);k.bindBuffer(k.ARRAY_BUFFER,pa);for(let ba=0;ba<ra.locationSize;ba++)Fr(ra.location+ba,ya/ra.locationSize,Da,Ua,Ta*za,(Ma+ya/ra.locationSize*ba)*za,Ha)}else{if(fa.isInstancedBufferAttribute){for(let Jr=0;Jr<ra.locationSize;Jr++)$n(ra.location+Jr,fa.meshPerAttribute);if(Wr.isInstancedMesh!==!0&&Xr._maxInstanceCount===void 0)Xr._maxInstanceCount=fa.meshPerAttribute*fa.count}else for(let Jr=0;Jr<ra.locationSize;Jr++)Qn(ra.location+Jr);k.bindBuffer(k.ARRAY_BUFFER,pa);for(let Jr=0;Jr<ra.locationSize;Jr++)Fr(ra.location+Jr,ya/ra.locationSize,Da,Ua,ya*za,ya/ra.locationSize*Jr*za,Ha)}}else if(zr!==void 0){let Ua=zr[da];if(Ua!==void 0)switch(Ua.length){case 2:k.vertexAttrib2fv(ra.location,Ua);break;case 3:k.vertexAttrib3fv(ra.location,Ua);break;case 4:k.vertexAttrib4fv(ra.location,Ua);break;default:k.vertexAttrib1fv(ra.location,Ua)}}}}Dr()}function Hr(){yr();for(let Wr in Oe){let Zr=Oe[Wr];for(let Vn in Zr){let Xr=Zr[Vn];for(let jr in Xr){let aa=Xr[jr];for(let zr in aa)Sr(aa[zr].object),delete aa[zr];delete Xr[jr]}}delete Oe[Wr]}}function Br(Wr){if(Oe[Wr.id]===void 0)return;let Zr=Oe[Wr.id];for(let Vn in Zr){let Xr=Zr[Vn];for(let jr in Xr){let aa=Xr[jr];for(let zr in aa)Sr(aa[zr].object),delete aa[zr];delete Xr[jr]}}delete Oe[Wr.id]}function Kn(Wr){for(let Zr in Oe){let Vn=Oe[Zr];for(let Xr in Vn){let jr=Vn[Xr];if(jr[Wr.id]===void 0)continue;let aa=jr[Wr.id];for(let zr in aa)Sr(aa[zr].object),delete aa[zr];delete jr[Wr.id]}}}function ur(Wr){for(let Zr in Oe){let Vn=Oe[Zr],Xr=Wr.isInstancedMesh===!0?Wr.id:0,jr=Vn[Xr];if(jr===void 0)continue;for(let aa in jr){let zr=jr[aa];for(let da in zr)Sr(zr[da].object),delete zr[da];delete jr[aa]}if(delete Vn[Xr],Object.keys(Vn).length===0)delete Oe[Zr]}}function yr(){if(Kr(),It=!0,Rt===We)return;Rt=We,pr(Rt.object)}function Kr(){We.geometry=null,We.program=null,We.wireframe=!1}return{setup:en,reset:yr,resetDefaultState:Kr,dispose:Hr,releaseStatesOfGeometry:Br,releaseStatesOfObject:ur,releaseStatesOfProgram:Kn,initAttributes:Ar,enableAttribute:Qn,disableUnusedAttributes:Dr}}function Ch(k,Te,re){let Oe;function We(vr){Oe=vr}function Rt(vr,pr){k.drawArrays(Oe,vr,pr),re.update(pr,Oe,1)}function It(vr,pr,Sr){if(Sr===0)return;k.drawArraysInstanced(Oe,vr,pr,Sr),re.update(pr,Oe,Sr)}function en(vr,pr,Sr){if(Sr===0)return;Te.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Oe,vr,0,pr,0,Sr);let br=0;for(let fr=0;fr<Sr;fr++)br+=pr[fr];re.update(br,Oe,1)}this.setMode=We,this.render=Rt,this.renderInstances=It,this.renderMultiDraw=en}function wh(k,Te,re,Oe){let We;function Rt(){if(We!==void 0)return We;if(Te.has("EXT_texture_filter_anisotropic")===!0){let Kn=Te.get("EXT_texture_filter_anisotropic");We=k.getParameter(Kn.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else We=0;return We}function It(Kn){if(Kn!==E&&Oe.convert(Kn)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function en(Kn){let ur=Kn===b&&(Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float"));if(Kn!==v&&Kn!==f&&!ur&&Oe.convert(Kn)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function vr(Kn){if(Kn==="highp"){if(k.getShaderPrecisionFormat(k.VERTEX_SHADER,k.HIGH_FLOAT).precision>0&&k.getShaderPrecisionFormat(k.FRAGMENT_SHADER,k.HIGH_FLOAT).precision>0)return"highp";Kn="mediump"}if(Kn==="mediump"){if(k.getShaderPrecisionFormat(k.VERTEX_SHADER,k.MEDIUM_FLOAT).precision>0&&k.getShaderPrecisionFormat(k.FRAGMENT_SHADER,k.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let pr=re.precision!==void 0?re.precision:"highp",Sr=vr(pr);if(Sr!==pr)r("WebGLRenderer:",pr,"not supported, using",Sr,"instead."),pr=Sr;let Rr=re.reversedDepthBuffer===!0&&Te.has("EXT_clip_control"),br=re.logarithmicDepthBuffer===!0&&Rr===!1;if(re.reversedDepthBuffer===!0&&Rr===!1)r("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(re.logarithmicDepthBuffer===!0&&Rr===!0)r("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let fr=k.getParameter(k.MAX_TEXTURE_IMAGE_UNITS),rr=k.getParameter(k.MAX_VERTEX_TEXTURE_IMAGE_UNITS),Ar=k.getParameter(k.MAX_TEXTURE_SIZE),Qn=k.getParameter(k.MAX_CUBE_MAP_TEXTURE_SIZE),$n=k.getParameter(k.MAX_VERTEX_ATTRIBS),Dr=k.getParameter(k.MAX_VERTEX_UNIFORM_VECTORS),Fr=k.getParameter(k.MAX_VARYING_VECTORS),Nr=k.getParameter(k.MAX_FRAGMENT_UNIFORM_VECTORS),Hr=k.getParameter(k.MAX_SAMPLES),Br=k.getParameter(k.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Rt,getMaxPrecision:vr,textureFormatReadable:It,textureTypeReadable:en,precision:pr,logarithmicDepthBuffer:br,reversedDepthBuffer:Rr,maxTextures:fr,maxVertexTextures:rr,maxTextureSize:Ar,maxCubemapSize:Qn,maxAttributes:$n,maxVertexUniforms:Dr,maxVaryings:Fr,maxFragmentUniforms:Nr,maxSamples:Hr,samples:Br}}function Ph(k){let Te=this,re=null,Oe=0,We=!1,Rt=!1,It=new O,en=new l,vr={value:null,needsUpdate:!1};this.uniform=vr,this.numPlanes=0,this.numIntersection=0,this.init=function(Rr,br){let fr=Rr.length!==0||br||Oe!==0||We;return We=br,Oe=Rr.length,fr},this.beginShadows=function(){Rt=!0,Sr(null)},this.endShadows=function(){Rt=!1},this.setGlobalState=function(Rr,br){re=Sr(Rr,br,0)},this.setState=function(Rr,br,fr){let{clippingPlanes:rr,clipIntersection:Ar,clipShadows:Qn}=Rr,$n=k.get(Rr);if(!We||rr===null||rr.length===0||Rt&&!Qn)if(Rt)Sr(null);else pr();else{let Dr=Rt?0:Oe,Fr=Dr*4,Nr=$n.clippingState||null;vr.value=Nr,Nr=Sr(rr,br,Fr,fr);for(let Hr=0;Hr!==Fr;++Hr)Nr[Hr]=re[Hr];$n.clippingState=Nr,this.numIntersection=Ar?this.numPlanes:0,this.numPlanes+=Dr}};function pr(){if(vr.value!==re)vr.value=re,vr.needsUpdate=Oe>0;Te.numPlanes=Oe,Te.numIntersection=0}function Sr(Rr,br,fr,rr){let Ar=Rr!==null?Rr.length:0,Qn=null;if(Ar!==0){if(Qn=vr.value,rr!==!0||Qn===null){let $n=fr+Ar*4,Dr=br.matrixWorldInverse;if(en.getNormalMatrix(Dr),Qn===null||Qn.length<$n)Qn=new Float32Array($n);for(let Fr=0,Nr=fr;Fr!==Ar;++Fr,Nr+=4)It.copy(Rr[Fr]).applyMatrix4(Dr,en),It.normal.toArray(Qn,Nr),Qn[Nr+3]=It.constant}vr.value=Qn,vr.needsUpdate=!0}return Te.numPlanes=Ar,Te.numIntersection=0,Qn}}var Su=256,Lh=3,yh=20,ku=256,Gu=16,Dh=3,Uh=new e,Nh=new s;class ml{constructor(k){this._renderer=k,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(k,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(k,Te=0,re=0.1,Oe=100,We={}){let{size:Rt=256,position:It=Uh}=We,en=this._renderer;this._setSize(Rt);let vr=this._allocateTarget(),pr=this._getSourceTarget(!0);if(Te>0)pr.texture.mipmapsAutoUpdate=!1;let{autoClear:Sr,autoClearColor:Rr,autoClearDepth:br,autoClearStencil:fr}=en,rr=k.background;if(en.autoClear=!0,en.autoClearColor=!0,en.autoClearDepth=!0,en.autoClearStencil=!0,rr===null)k.background=en.getClearColor(Nh);let Ar=new Ve(re,Oe,pr);if(Ar.position.copy(It),Ar.update(en,k),en.autoClear=Sr,en.autoClearColor=Rr,en.autoClearDepth=br,en.autoClearStencil=fr,k.background=rr,Te>0)pr.texture.mipmapsAutoUpdate=!0,this._blur(vr,Te);return this._applyPMREM(vr),vr}fromEquirectangular(k,Te=null){return this._fromTexture(k,Te)}fromCubemap(k,Te=null){return this._fromTexture(k,Te)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(k,Te){return Te>0?1-Math.sqrt(1-k/Te):0}_setSize(k){this._cubeSize=Math.max(Su,Ue(k))}_fromTexture(k,Te){if(k.mapping===Q||k.mapping===Y)this._setSize(k.image.length===0?Su:k.image[0].width||k.image[0].image.width);else this._setSize(k.image.width/4);let re=Te||this._allocateTarget();return this._cubeMapGenerator.fromTexture(k,this._getSourceTarget()),this._applyPMREM(re),re}_allocateTarget(){let k=this._cubeSize,Te=pl(k,!1,!1),re=Math.log2(k)-Lh;for(let Oe=0;Oe<=re;Oe++)Te.texture.mipmaps.push({width:k>>Oe,height:k>>Oe});return Te.texture.name="PMREM",Te.texture.isPMREMTexture=!0,Te}_getSourceTarget(k=!1){let Te=this._cubeSize,re=this._sourceTarget;if(re===null||re.width!==Te||k&&re.depthBuffer===!1){if(re!==null)re.dispose();this._sourceTarget=pl(Te,!0,k)}return this._sourceTarget}_applyPMREM(k){if(this._ggxMaterial===null)this._ggxMaterial=Ih(),this._integrationMaterial=Oh();let Te=this._cubeSize,re=k.texture.mipmaps.length-1,Oe=this._ggxMaterial.uniforms;Oe.envMap.value=this._sourceTarget.texture;let We=this._integrationMaterial.uniforms;We.envMap.value=this._sourceTarget.texture,We.sourceLod.value=Math.log2(Te/Gu);for(let Rt=0;Rt<=re;Rt++){let It=ml.lodToRoughness(Rt,re);if(Rt>re-Dh)We.roughness.value=It,this._cubeMapGenerator.render(k,Rt,this._integrationMaterial);else{let en=It>0?Math.log2(Te)+0.5*Math.log2(6/(ku*Math.pow(It,4)))+0.5:0;Oe.roughness.value=It,Oe.lodBias.value=en,this._cubeMapGenerator.render(k,Rt,this._ggxMaterial)}}}_blur(k,Te){if(this._blurMaterial===null)this._blurMaterial=Fh();let re=this._blurMaterial,Oe=re.uniforms,We=this._sourceTarget;Oe.sigma.value=Math.min(Te,Math.PI)/Math.SQRT2,Oe.envMap.value=We.texture,this._cubeMapGenerator.render(k,0,re),Oe.envMap.value=k.texture,this._cubeMapGenerator.render(We,0,re)}}function Ih(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ku}u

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
	`)}function Oh(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gu}},`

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
	`)}function Fh(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yh}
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
	`)}function Bh(k){let Te=new WeakMap,re=new WeakMap,Oe=null;function We(br,fr=!1){if(br===null||br===void 0)return null;if(fr)return It(br);return Rt(br)}function Rt(br){if(br&&br.isTexture){let fr=br.mapping;if(fr===Me||fr===we)if(Te.has(br)){let rr=Te.get(br).texture;return en(rr,br.mapping)}else{let rr=br.image;if(rr&&rr.height>0){let Ar=new hl(rr.height);return Ar.fromEquirectangularTexture(k,br),Te.set(br,Ar),br.addEventListener("dispose",pr),en(Ar.texture,br.mapping)}else return null}}return br}function It(br){if(br&&br.isTexture&&br.isPMREMTexture!==!0){let fr=br.mapping,rr=fr===Me||fr===we,Ar=fr===Q||fr===Y;if(rr||Ar){let Qn=re.get(br),$n=Qn!==void 0?Qn.texture.pmremVersion:0;if(br.isRenderTargetTexture&&br.pmremVersion!==$n){if(Oe===null)Oe=new ml(k);return Qn=rr?Oe.fromEquirectangular(br,Qn):Oe.fromCubemap(br,Qn),Qn.texture.pmremVersion=br.pmremVersion,re.set(br,Qn),Qn.texture}else if(Qn!==void 0)return Qn.texture;else{let Dr=br.image;if(rr&&Dr&&Dr.height>0||Ar&&Dr&&vr(Dr)){if(Oe===null)Oe=new ml(k);return Qn=rr?Oe.fromEquirectangular(br):Oe.fromCubemap(br),Qn.texture.pmremVersion=br.pmremVersion,re.set(br,Qn),br.addEventListener("dispose",Sr),Qn.texture}else return null}}}return br}function en(br,fr){if(fr===Me)br.mapping=Q;else if(fr===we)br.mapping=Y;return br}function vr(br){let fr=0,rr=6;for(let Ar=0;Ar<rr;Ar++)if(br[Ar]!==void 0)fr++;return fr===rr}function pr(br){let fr=br.target;fr.removeEventListener("dispose",pr);let rr=Te.get(fr);if(rr!==void 0)Te.delete(fr),rr.dispose()}function Sr(br){let fr=br.target;fr.removeEventListener("dispose",Sr);let rr=re.get(fr);if(rr!==void 0)re.delete(fr),rr.dispose()}function Rr(){if(Te=new WeakMap,re=new WeakMap,Oe!==null)Oe.dispose(),Oe=null}return{get:We,dispose:Rr}}function Hh(k){let Te={};function re(Oe){if(Te[Oe]!==void 0)return Te[Oe];let We=k.getExtension(Oe);return Te[Oe]=We,We}return{has:function(Oe){return re(Oe)!==null},init:function(){re("EXT_color_buffer_float"),re("WEBGL_clip_cull_distance"),re("OES_texture_float_linear"),re("EXT_color_buffer_half_float"),re("WEBGL_multisampled_render_to_texture"),re("WEBGL_render_shared_exponent")},get:function(Oe){let We=re(Oe);if(We===null)h("WebGLRenderer: "+Oe+" extension not supported.");return We}}}function kh(k,Te,re,Oe){let We={},Rt=new WeakMap,It=new FinalizationRegistry((rr)=>delete We[rr]);function en(rr){vr(rr.target)}function vr(rr){if(rr.index!==null)Te.remove(rr.index);for(let Qn in rr.attributes)Te.remove(rr.attributes[Qn]);rr.removeEventListener("dispose",en),delete We[rr.id],It.unregister(rr);let Ar=Rt.get(rr);if(Ar)Te.remove(Ar),Rt.delete(rr);if(Oe.releaseStatesOfGeometry(rr),rr.isInstancedBufferGeometry===!0)delete rr._maxInstanceCount;re.memory.geometries--}function pr(rr,Ar){if(We[Ar.id]!==void 0)return Ar;return Ar.addEventListener("dispose",en),We[Ar.id]=new WeakRef(Ar),It.register(Ar,Ar.id,Ar),re.memory.geometries++,Ar}function Sr(rr){let Ar=rr.attributes;for(let Qn in Ar)Te.update(Ar[Qn],k.ARRAY_BUFFER)}function Rr(rr){let Ar=rr.index,Qn=rr.attributes.position,$n=0;if(Qn===void 0)return;let Dr=Ar!==null?Ar.count:Qn.count-1,Nr=new(Qn.count>=65535?Ft:Dt)(Math.ceil(Dr/3)*6,1),Hr=Nr.array;if(Ar!==null){let Kn=Ar.array;$n=Ar.version;for(let ur=0,yr=0;ur<Dr;ur+=3){let Kr=Kn[ur+0],Wr=Kn[ur+1],Zr=Kn[ur+2];Hr[yr++]=Kr,Hr[yr++]=Wr,Hr[yr++]=Wr,Hr[yr++]=Zr,Hr[yr++]=Zr,Hr[yr++]=Kr}}else{$n=Qn.version;for(let Kn=0,ur=0;Kn<Dr;Kn+=3){let yr=Kn+0,Kr=Kn+1,Wr=Kn+2;Hr[ur++]=yr,Hr[ur++]=Kr,Hr[ur++]=Kr,Hr[ur++]=Wr,Hr[ur++]=Wr,Hr[ur++]=yr}}Nr.version=$n;let Br=Rt.get(rr);if(Br)Te.remove(Br);Rt.set(rr,Nr)}function br(rr){let Ar=Rt.get(rr);if(Ar){let Qn=rr.index;if(Qn!==null){if(Ar.version<Qn.version)Rr(rr)}}else Rr(rr);return Rt.get(rr)}function fr(){for(let rr in We){let Ar=We[rr].deref();if(Ar!==void 0)vr(Ar)}}return{get:pr,update:Sr,getWireframeAttribute:br,dispose:fr}}function Gh(k,Te,re){let Oe;function We(Rr){Oe=Rr}let Rt,It;function en(Rr){Rt=Rr.type,It=Rr.bytesPerElement}function vr(Rr,br){k.drawElements(Oe,br,Rt,Rr*It),re.update(br,Oe,1)}function pr(Rr,br,fr){if(fr===0)return;k.drawElementsInstanced(Oe,br,Rt,Rr*It,fr),re.update(br,Oe,fr)}function Sr(Rr,br,fr){if(fr===0)return;Te.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Oe,br,0,Rt,Rr,0,fr);let Ar=0;for(let Qn=0;Qn<fr;Qn++)Ar+=br[Qn];re.update(Ar,Oe,1)}this.setMode=We,this.setIndex=en,this.render=vr,this.renderInstances=pr,this.renderMultiDraw=Sr}function zh(k){let Te={geometries:0,textures:0},re={frame:0,calls:0,triangles:0,points:0,lines:0};function Oe(Rt,It,en){switch(re.calls++,It){case k.TRIANGLES:re.triangles+=en*(Rt/3);break;case k.LINES:re.lines+=en*(Rt/2);break;case k.LINE_STRIP:re.lines+=en*(Rt-1);break;case k.LINE_LOOP:re.lines+=en*Rt;break;case k.POINTS:re.points+=en*Rt;break;default:t("WebGLInfo: Unknown draw mode:",It);break}}function We(){re.calls=0,re.triangles=0,re.points=0,re.lines=0}return{memory:Te,render:re,programs:null,autoReset:!0,reset:We,update:Oe}}function Vh(k,Te,re){let Oe=new WeakMap,We=new u;function Rt(It,en,vr){let pr=It.morphTargetInfluences,Sr=en.morphAttributes.position||en.morphAttributes.normal||en.morphAttributes.color,Rr=Sr!==void 0?Sr.length:0,br=Oe.get(en);if(br===void 0||br.count!==Rr){let yr=function(){Kn.dispose(),Oe.delete(en),en.removeEventListener("dispose",yr)};if(br!==void 0)br.texture.dispose();let fr=en.morphAttributes.position!==void 0,rr=en.morphAttributes.normal!==void 0,Ar=en.morphAttributes.color!==void 0,Qn=en.morphAttributes.position||[],$n=en.morphAttributes.normal||[],Dr=en.morphAttributes.color||[],Fr=0;if(fr===!0)Fr=1;if(rr===!0)Fr=2;if(Ar===!0)Fr=3;let Nr=en.attributes.position.count*Fr,Hr=1;if(Nr>Te.maxTextureSize)Hr=Math.ceil(Nr/Te.maxTextureSize),Nr=Te.maxTextureSize;let Br=new Float32Array(Nr*Hr*4*Rr),Kn=new tn(Br,Nr,Hr,Rr);Kn.type=f,Kn.needsUpdate=!0;let ur=Fr*4;for(let Kr=0;Kr<Rr;Kr++){let Wr=Qn[Kr],Zr=$n[Kr],Vn=Dr[Kr],Xr=Nr*Hr*4*Kr;for(let jr=0;jr<Wr.count;jr++){let aa=jr*ur;if(fr===!0)We.fromBufferAttribute(Wr,jr),Br[Xr+aa+0]=We.x,Br[Xr+aa+1]=We.y,Br[Xr+aa+2]=We.z,Br[Xr+aa+3]=0;if(rr===!0)We.fromBufferAttribute(Zr,jr),Br[Xr+aa+4]=We.x,Br[Xr+aa+5]=We.y,Br[Xr+aa+6]=We.z,Br[Xr+aa+7]=0;if(Ar===!0)We.fromBufferAttribute(Vn,jr),Br[Xr+aa+8]=We.x,Br[Xr+aa+9]=We.y,Br[Xr+aa+10]=We.z,Br[Xr+aa+11]=Vn.itemSize===4?We.w:1}}br={count:Rr,texture:Kn,size:new n(Nr,Hr)},Oe.set(en,br),en.addEventListener("dispose",yr)}if(It.isInstancedMesh===!0&&It.morphTexture!==null)vr.getUniforms().setValue(k,"morphTexture",It.morphTexture,re);else{let fr=0;for(let Ar=0;Ar<pr.length;Ar++)fr+=pr[Ar];let rr=en.morphTargetsRelative?1:1-fr;vr.getUniforms().setValue(k,"morphTargetBaseInfluence",rr),vr.getUniforms().setValue(k,"morphTargetInfluences",pr)}vr.getUniforms().setValue(k,"morphTargetsTexture",br.texture,re),vr.getUniforms().setValue(k,"morphTargetsTextureSize",br.size)}return{update:Rt}}function Wh(k,Te,re,Oe,We){let Rt=new WeakMap;function It(pr){let Sr=We.render.frame,Rr=pr.geometry,br=Te.get(pr,Rr);if(Rt.get(br)!==Sr)Te.update(br),Rt.set(br,Sr);if(pr.isInstancedMesh){if(pr.hasEventListener("dispose",vr)===!1)pr.addEventListener("dispose",vr);if(Rt.get(pr)!==Sr){if(re.update(pr.instanceMatrix,k.ARRAY_BUFFER),pr.instanceColor!==null)re.update(pr.instanceColor,k.ARRAY_BUFFER);Rt.set(pr,Sr)}}if(pr.isSkinnedMesh){let fr=pr.skeleton;if(Rt.get(fr)!==Sr)fr.update(),Rt.set(fr,Sr)}return br}function en(){Rt=new WeakMap}function vr(pr){let Sr=pr.target;if(Sr.removeEventListener("dispose",vr),Oe.releaseStatesOfObject(Sr),re.remove(Sr.instanceMatrix),Sr.instanceColor!==null)re.remove(Sr.instanceColor)}return{update:It,dispose:en}}var Xh={[Dn]:"LINEAR_TONE_MAPPING",[Fn]:"REINHARD_TONE_MAPPING",[In]:"CINEON_TONE_MAPPING",[Bn]:"ACES_FILMIC_TONE_MAPPING",[Un]:"AGX_TONE_MAPPING",[On]:"NEUTRAL_TONE_MAPPING",[wr]:"CUSTOM_TONE_MAPPING"};function qh(k,Te,re,Oe,We,Rt){let It=new ce(Te,re,{type:k,depthBuffer:We,stencilBuffer:Rt,samples:Oe?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),en=null,vr=null,pr=null,Sr=new S;Sr.setAttribute("position",new c([-1,3,0,-1,-1,0,3,-1,0],3)),Sr.setAttribute("uv",new c([0,2,0,0,2,0],2));let Rr=new Lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),br=new d(Sr,Rr),fr=new on(-1,1,1,-1,0,1),rr=null,Ar=null,Qn=!1,$n,Dr=null,Fr=[],Nr=!1,Hr=performance.now();this.setSize=function(Br,Kn){if(It.setSize(Br,Kn),en!==null)en.setSize(Br,Kn);if(vr!==null)vr.setSize(Br,Kn);for(let ur=0;ur<Fr.length;ur++){let yr=Fr[ur];if(yr.setSize)yr.setSize(Br,Kn)}},this.setEffects=function(Br){Fr=Br,Nr=Fr.length>0&&Fr[0].isRenderPass===!0;let{width:Kn,height:ur}=It;if(Fr.length>0&&en===null)en=new ce(Kn,ur,{type:b,depthBuffer:!1,stencilBuffer:!1}),vr=new ce(Kn,ur,{type:b,depthBuffer:!1,stencilBuffer:!1});let yr=We===!0&&Fr.some((Kr)=>Kr.needsDepthTexture===!0);if(yr!==(It.depthTexture!==null)){if(yr===!0&&pr===null){if(pr=new L(Kn,ur),Rt===!0)pr.format=M,pr.type=F}It.dispose(),It.depthTexture=yr?pr:null,It.resolveDepthBuffer=yr,It.storeMultisampledDepthBuffer=yr}for(let Kr=0;Kr<Fr.length;Kr++){let Wr=Fr[Kr];if(Wr.setSize)Wr.setSize(Kn,ur);if(yr&&Wr.needsDepthTexture===!0&&Wr.setDepthTexture)Wr.setDepthTexture(pr)}},this.begin=function(Br,Kn){if(Qn)return!1;if(Br.toneMapping===N&&Fr.length===0)return!1;if(Dr=Kn,Kn!==null){let{width:ur,height:yr}=Kn;if(It.width!==ur||It.height!==yr)this.setSize(ur,yr)}if(Nr===!1)Br.setRenderTarget(It);return $n=Br.toneMapping,Br.toneMapping=N,!0},this.hasRenderPass=function(){return Nr},this.end=function(Br){Br.toneMapping=$n,Qn=!0;let Kn=performance.now(),ur=(Kn-Hr)/1000;Hr=Kn;let yr=It,Kr=en;for(let Wr=0;Wr<Fr.length;Wr++){let Zr=Fr[Wr];if(Zr.enabled===!1)continue;if(Zr.render(Br,Kr,yr,ur),Zr.needsSwap!==!1)yr=Kr,Kr=Kr===en?vr:en}if(rr!==Br.outputColorSpace||Ar!==Br.toneMapping){if(rr=Br.outputColorSpace,Ar=Br.toneMapping,Rr.defines={},a.getTransfer(rr)===i)Rr.defines.SRGB_TRANSFER="";let Wr=Xh[Ar];if(Wr)Rr.defines[Wr]="";Rr.needsUpdate=!0}Rr.uniforms.tDiffuse.value=yr.texture,Br.setRenderTarget(Dr),Br.render(br,fr),Dr=null,Qn=!1},this.isCompositing=function(){return Qn},this.dispose=function(){if(It.dispose(),en!==null)en.dispose();if(vr!==null)vr.dispose();if(pr!==null)pr.dispose();Sr.dispose(),Rr.dispose()}}var zu=new A,Vu=new L(1,1),Wu=new rn(1),Xu=new tn,qu=new qn,Ku=new ne,vu=[],Eu=[],Mu=new Float32Array(16),Tu=new Float32Array(9),bu=new Float32Array(4);function Ts(k,Te,re){let Oe=k[0];if(Oe<=0||Oe>0)return k;let We=Te*re,Rt=vu[We];if(Rt===void 0)Rt=new Float32Array(We),vu[We]=Rt;if(Te!==0){Oe.toArray(Rt,0);for(let It=1,en=0;It!==Te;++It)en+=re,k[It].toArray(Rt,en)}return Rt}function Oo(k,Te){if(k.length!==Te.length)return!1;for(let re=0,Oe=k.length;re<Oe;re++)if(k[re]!==Te[re])return!1;return!0}function Fo(k,Te){for(let re=0,Oe=Te.length;re<Oe;re++)k[re]=Te[re]}function xl(k,Te){let re=Eu[Te];if(re===void 0)re=new Int32Array(Te),Eu[Te]=re;for(let Oe=0;Oe!==Te;++Oe)re[Oe]=k.allocateTextureUnit();return re}function Kh(k,Te){let re=this.cache;if(re[0]===Te)return;k.uniform1f(this.addr,Te),re[0]=Te}function Yh(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y)k.uniform2f(this.addr,Te.x,Te.y),re[0]=Te.x,re[1]=Te.y}else{if(Oo(re,Te))return;k.uniform2fv(this.addr,Te),Fo(re,Te)}}function Zh(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y||re[2]!==Te.z)k.uniform3f(this.addr,Te.x,Te.y,Te.z),re[0]=Te.x,re[1]=Te.y,re[2]=Te.z}else if(Te.r!==void 0){if(re[0]!==Te.r||re[1]!==Te.g||re[2]!==Te.b)k.uniform3f(this.addr,Te.r,Te.g,Te.b),re[0]=Te.r,re[1]=Te.g,re[2]=Te.b}else{if(Oo(re,Te))return;k.uniform3fv(this.addr,Te),Fo(re,Te)}}function $h(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y||re[2]!==Te.z||re[3]!==Te.w)k.uniform4f(this.addr,Te.x,Te.y,Te.z,Te.w),re[0]=Te.x,re[1]=Te.y,re[2]=Te.z,re[3]=Te.w}else{if(Oo(re,Te))return;k.uniform4fv(this.addr,Te),Fo(re,Te)}}function jh(k,Te){let re=this.cache,Oe=Te.elements;if(Oe===void 0){if(Oo(re,Te))return;k.uniformMatrix2fv(this.addr,!1,Te),Fo(re,Te)}else{if(Oo(re,Oe))return;bu.set(Oe),k.uniformMatrix2fv(this.addr,!1,bu),Fo(re,Oe)}}function Qh(k,Te){let re=this.cache,Oe=Te.elements;if(Oe===void 0){if(Oo(re,Te))return;k.uniformMatrix3fv(this.addr,!1,Te),Fo(re,Te)}else{if(Oo(re,Oe))return;Tu.set(Oe),k.uniformMatrix3fv(this.addr,!1,Tu),Fo(re,Oe)}}function Jh(k,Te){let re=this.cache,Oe=Te.elements;if(Oe===void 0){if(Oo(re,Te))return;k.uniformMatrix4fv(this.addr,!1,Te),Fo(re,Te)}else{if(Oo(re,Oe))return;Mu.set(Oe),k.uniformMatrix4fv(this.addr,!1,Mu),Fo(re,Oe)}}function ex(k,Te){let re=this.cache;if(Te=Number(Te),re[0]===Te)return;k.uniform1i(this.addr,Te),re[0]=Te}function tx(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y)k.uniform2i(this.addr,Te.x,Te.y),re[0]=Te.x,re[1]=Te.y}else{if(Oo(re,Te))return;k.uniform2iv(this.addr,Te),Fo(re,Te)}}function nx(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y||re[2]!==Te.z)k.uniform3i(this.addr,Te.x,Te.y,Te.z),re[0]=Te.x,re[1]=Te.y,re[2]=Te.z}else{if(Oo(re,Te))return;k.uniform3iv(this.addr,Te),Fo(re,Te)}}function rx(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y||re[2]!==Te.z||re[3]!==Te.w)k.uniform4i(this.addr,Te.x,Te.y,Te.z,Te.w),re[0]=Te.x,re[1]=Te.y,re[2]=Te.z,re[3]=Te.w}else{if(Oo(re,Te))return;k.uniform4iv(this.addr,Te),Fo(re,Te)}}function ax(k,Te){let re=this.cache;if(re[0]===Te)return;k.uniform1ui(this.addr,Te),re[0]=Te}function ox(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y)k.uniform2ui(this.addr,Te.x,Te.y),re[0]=Te.x,re[1]=Te.y}else{if(Oo(re,Te))return;k.uniform2uiv(this.addr,Te),Fo(re,Te)}}function ix(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y||re[2]!==Te.z)k.uniform3ui(this.addr,Te.x,Te.y,Te.z),re[0]=Te.x,re[1]=Te.y,re[2]=Te.z}else{if(Oo(re,Te))return;k.uniform3uiv(this.addr,Te),Fo(re,Te)}}function sx(k,Te){let re=this.cache;if(Te.x!==void 0){if(re[0]!==Te.x||re[1]!==Te.y||re[2]!==Te.z||re[3]!==Te.w)k.uniform4ui(this.addr,Te.x,Te.y,Te.z,Te.w),re[0]=Te.x,re[1]=Te.y,re[2]=Te.z,re[3]=Te.w}else{if(Oo(re,Te))return;k.uniform4uiv(this.addr,Te),Fo(re,Te)}}function gl(k){if(k.version===0)k.compareFunction=Qt,k.needsUpdate=!0;return k}function lx(k,Te,re){let Oe=this.cache,We=re.allocateTextureUnit();if(Oe[0]!==We)k.uniform1i(this.addr,We),Oe[0]=We;let Rt;if(this.type===k.SAMPLER_2D_SHADOW)Rt=gl(Vu);else Rt=zu;re.setTexture2D(Te||Rt,We)}function fx(k,Te,re){let Oe=this.cache,We=re.allocateTextureUnit();if(Oe[0]!==We)k.uniform1i(this.addr,We),Oe[0]=We;re.setTexture3D(Te||qu,We)}function ux(k,Te,re){let Oe=this.cache,We=re.allocateTextureUnit();if(Oe[0]!==We)k.uniform1i(this.addr,We),Oe[0]=We;let Rt;if(this.type===k.SAMPLER_CUBE_SHADOW)Rt=gl(Wu);else Rt=Ku;re.setTextureCube(Te||Rt,We)}function dx(k,Te,re){let Oe=this.cache,We=re.allocateTextureUnit();if(Oe[0]!==We)k.uniform1i(this.addr,We),Oe[0]=We;re.setTexture2DArray(Te||Xu,We)}function cx(k){switch(k){case 5126:return Kh;case 35664:return Yh;case 35665:return Zh;case 35666:return $h;case 35674:return jh;case 35675:return Qh;case 35676:return Jh;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}function px(k,Te){k.uniform1fv(this.addr,Te)}function mx(k,Te){let re=Ts(Te,this.size,2);k.uniform2fv(this.addr,re)}function hx(k,Te){let re=Ts(Te,this.size,3);k.uniform3fv(this.addr,re)}function xx(k,Te){let re=Ts(Te,this.size,4);k.uniform4fv(this.addr,re)}function gx(k,Te){let re=Ts(Te,this.size,4);k.uniformMatrix2fv(this.addr,!1,re)}function _x(k,Te){let re=Ts(Te,this.size,9);k.uniformMatrix3fv(this.addr,!1,re)}function Sx(k,Te){let re=Ts(Te,this.size,16);k.uniformMatrix4fv(this.addr,!1,re)}function vx(k,Te){k.uniform1iv(this.addr,Te)}function Ex(k,Te){k.uniform2iv(this.addr,Te)}function Mx(k,Te){k.uniform3iv(this.addr,Te)}function Tx(k,Te){k.uniform4iv(this.addr,Te)}function bx(k,Te){k.uniform1uiv(this.addr,Te)}function Ax(k,Te){k.uniform2uiv(this.addr,Te)}function Rx(k,Te){k.uniform3uiv(this.addr,Te)}function Cx(k,Te){k.uniform4uiv(this.addr,Te)}function wx(k,Te,re){let Oe=this.cache,We=Te.length,Rt=xl(re,We);if(!Oo(Oe,Rt))k.uniform1iv(this.addr,Rt),Fo(Oe,Rt);let It;if(this.type===k.SAMPLER_2D_SHADOW)It=gl(Vu);else It=zu;for(let en=0;en!==We;++en)re.setTexture2D(Te[en]||It,Rt[en])}function Px(k,Te,re){let Oe=this.cache,We=Te.length,Rt=xl(re,We);if(!Oo(Oe,Rt))k.uniform1iv(this.addr,Rt),Fo(Oe,Rt);for(let It=0;It!==We;++It)re.setTexture3D(Te[It]||qu,Rt[It])}function Lx(k,Te,re){let Oe=this.cache,We=Te.length,Rt=xl(re,We);if(!Oo(Oe,Rt))k.uniform1iv(this.addr,Rt),Fo(Oe,Rt);let It;if(this.type===k.SAMPLER_CUBE_SHADOW)It=gl(Wu);else It=Ku;for(let en=0;en!==We;++en)re.setTextureCube(Te[en]||It,Rt[en])}function yx(k,Te,re){let Oe=this.cache,We=Te.length,Rt=xl(re,We);if(!Oo(Oe,Rt))k.uniform1iv(this.addr,Rt),Fo(Oe,Rt);for(let It=0;It!==We;++It)re.setTexture2DArray(Te[It]||Xu,Rt[It])}function Dx(k){switch(k){case 5126:return px;case 35664:return mx;case 35665:return hx;case 35666:return xx;case 35674:return gx;case 35675:return _x;case 35676:return Sx;case 5124:case 35670:return vx;case 35667:case 35671:return Ex;case 35668:case 35672:return Mx;case 35669:case 35673:return Tx;case 5125:return bx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return yx}}class Yu{constructor(k,Te,re){this.id=k,this.addr=re,this.cache=[],this.type=Te.type,this.setValue=cx(Te.type)}}class Zu{constructor(k,Te,re){this.id=k,this.addr=re,this.cache=[],this.type=Te.type,this.size=Te.size,this.setValue=Dx(Te.type)}}class $u{constructor(k){this.id=k,this.seq=[],this.map={}}setValue(k,Te,re){let Oe=this.seq;for(let We=0,Rt=Oe.length;We!==Rt;++We){let It=Oe[We];It.setValue(k,Te[It.id],re)}}}var ql=/(\w+)(\])?(\[|\.)?/g;function Au(k,Te){k.seq.push(Te),k.map[Te.id]=Te}function Ux(k,Te,re){let Oe=k.name,We=Oe.length;ql.lastIndex=0;while(!0){let Rt=ql.exec(Oe),It=ql.lastIndex,en=Rt[1],vr=Rt[2]==="]",pr=Rt[3];if(vr)en=en|0;if(pr===void 0||pr==="["&&It+2===We){Au(re,pr===void 0?new Yu(en,k,Te):new Zu(en,k,Te));break}else{let Rr=re.map[en];if(Rr===void 0)Rr=new $u(en),Au(re,Rr);re=Rr}}}class Gs{constructor(k,Te){this.seq=[],this.map={};let re=k.getProgramParameter(Te,k.ACTIVE_UNIFORMS);for(let Rt=0;Rt<re;++Rt){let It=k.getActiveUniform(Te,Rt),en=k.getUniformLocation(Te,It.name);Ux(It,en,this)}let Oe=[],We=[];for(let Rt of this.seq)if(Rt.type===k.SAMPLER_2D_SHADOW||Rt.type===k.SAMPLER_CUBE_SHADOW||Rt.type===k.SAMPLER_2D_ARRAY_SHADOW)Oe.push(Rt);else We.push(Rt);if(Oe.length>0)this.seq=Oe.concat(We)}setValue(k,Te,re,Oe){let We=this.map[Te];if(We!==void 0)We.setValue(k,re,Oe)}setOptional(k,Te,re){let Oe=Te[re];if(Oe!==void 0)this.setValue(k,re,Oe)}static upload(k,Te,re,Oe){for(let We=0,Rt=Te.length;We!==Rt;++We){let It=Te[We],en=re[It.id];if(en.needsUpdate!==!1)It.setValue(k,en.value,Oe)}}static seqWithValue(k,Te){let re=[];for(let Oe=0,We=k.length;Oe!==We;++Oe){let Rt=k[Oe];if(Rt.id in Te)re.push(Rt)}return re}}function Ru(k,Te,re){let Oe=k.createShader(Te);return k.shaderSource(Oe,re),k.compileShader(Oe),Oe}var Nx=37297,Ix=0;function Ox(k,Te){let re=k.split(`
`),Oe=[],We=Math.max(Te-6,0),Rt=Math.min(Te+6,re.length);for(let It=We;It<Rt;It++){let en=It+1;Oe.push(`${en===Te?">":" "} ${en}: ${re[It]}`)}return Oe.join(`
`)}var Cu=new l;function Fx(k){a._getMatrix(Cu,a.workingColorSpace,k);let Te=`mat3( ${Cu.elements.map((re)=>re.toFixed(4))} )`;switch(a.getTransfer(k)){case Jt:return[Te,"LinearTransferOETF"];case i:return[Te,"sRGBTransferOETF"];default:return r("WebGLProgram: Unsupported color space: ",k),[Te,"LinearTransferOETF"]}}function wu(k,Te,re){let Oe=k.getShaderParameter(Te,k.COMPILE_STATUS),Rt=(k.getShaderInfoLog(Te)||"").trim();if(Oe&&Rt==="")return"";let It=/ERROR: 0:(\d+)/.exec(Rt);if(It){let en=parseInt(It[1]);return re.toUpperCase()+`

`+Rt+`

`+Ox(k.getShaderSource(Te),en)}else return Rt}function Bx(k,Te){let re=Fx(Te);return[`vec4 ${k}( vec4 value ) {`,`	return ${re[1]}( vec4( ${re[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hx={[Dn]:"Linear",[Fn]:"Reinhard",[In]:"Cineon",[Bn]:"ACESFilmic",[Un]:"AgX",[On]:"Neutral",[wr]:"Custom"};function kx(k,Te){let re=Hx[Te];if(re===void 0)return r("WebGLProgram: Unsupported toneMapping:",Te),"vec3 "+k+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+k+"( vec3 color ) { return "+re+"ToneMapping( color ); }"}var cl=new e;function Gx(){a.getLuminanceCoefficients(cl);let k=cl.x.toFixed(4),Te=cl.y.toFixed(4),re=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${k}, ${Te}, ${re} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function zx(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function Vx(k){let Te=[];for(let re in k){let Oe=k[re];if(Oe===!1)continue;Te.push("#define "+re+" "+Oe)}return Te.join(`
`)}function Wx(k,Te){let re={},Oe=k.getProgramParameter(Te,k.ACTIVE_ATTRIBUTES);for(let We=0;We<Oe;We++){let Rt=k.getActiveAttrib(Te,We),It=Rt.name,en=1;if(Rt.type===k.FLOAT_MAT2)en=2;if(Rt.type===k.FLOAT_MAT3)en=3;if(Rt.type===k.FLOAT_MAT4)en=4;re[It]={type:Rt.type,location:k.getAttribLocation(Te,It),locationSize:en}}return re}function ks(k){return k!==""}function Pu(k,Te){let re=Te.numSpotLightShadows+Te.numSpotLightMaps-Te.numSpotLightShadowsWithMaps;return k.replace(/NUM_SUN_LIGHTS/g,Te.numSunLights).replace(/NUM_DIR_LIGHTS/g,Te.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Te.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Te.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,re).replace(/NUM_RECT_AREA_LIGHTS/g,Te.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Te.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Te.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Te.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Te.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Te.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Te.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Te.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Te.numLightProbeGrids)}function Lu(k,Te){return k.replace(/NUM_CLIPPING_PLANES/g,Te.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Te.numClippingPlanes-Te.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(k){return k.replace(Xx,qx)}function qx(k,Te){let re=Za[Te];if(re===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Te+">");return Yl(re)}var Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(k){return k.replace(Kx,Yx)}function Yx(k,Te,re,Oe){let We="";for(let Rt=parseInt(Te);Rt<parseInt(re);Rt++)We+=Oe.replace(/\[\s*i\s*\]/g,"[ "+Rt+" ]").replace(/UNROLLED_LOOP_INDEX/g,Rt);return We}function Du(k){let Te=`precision ${k.precision} float;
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
#define LOW_PRECISION`;return Te}var Zx={[ie]:"SHADOWMAP_TYPE_PCF",[te]:"SHADOWMAP_TYPE_VSM"};function $x(k){return Zx[k.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[Y]:"ENVMAP_MODE_REFRACTION"};function Qx(k){if(k.envMap===!1)return"ENVMAP_MODE_REFLECTION";return jx[k.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[er]:"ENVMAP_BLENDING_MULTIPLY",[tr]:"ENVMAP_BLENDING_MIX",[nr]:"ENVMAP_BLENDING_ADD"};function eg(k){if(k.envMap===!1)return"ENVMAP_BLENDING_NONE";return Jx[k.combine]||"ENVMAP_BLENDING_NONE"}function tg(k,Te,re,Oe){let We=k.getContext(),{defines:Rt,vertexShader:It,fragmentShader:en}=re,vr=$x(re),pr=re.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",Sr=Qx(re),Rr=eg(re),br=zx(re),fr=Vx(Rt),rr=We.createProgram(),Ar,Qn,$n=re.glslVersion?"#version "+re.glslVersion+`
`:"";if(re.isRawShaderMaterial){if(Ar=["#define SHADER_TYPE "+re.shaderType,"#define SHADER_NAME "+re.shaderName,fr].filter(ks).join(`
`),Ar.length>0)Ar+=`
`;if(Qn=["#define SHADER_TYPE "+re.shaderType,"#define SHADER_NAME "+re.shaderName,fr].filter(ks).join(`
`),Qn.length>0)Qn+=`
`}else Ar=[Du(re),"#define SHADER_TYPE "+re.shaderType,"#define SHADER_NAME "+re.shaderName,fr,re.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",re.batching?"#define USE_BATCHING":"",re.batchingColor?"#define USE_BATCHING_COLOR":"",re.instancing?"#define USE_INSTANCING":"",re.instancingColor?"#define USE_INSTANCING_COLOR":"",re.instancingMorph?"#define USE_INSTANCING_MORPH":"",re.useFog&&re.fog?"#define USE_FOG":"",re.useFog&&re.fogExp2?"#define FOG_EXP2":"",re.map?"#define USE_MAP":"",re.envMap?"#define USE_ENVMAP":"",re.envMap?"#define "+Sr:"",re.lightMap?"#define USE_LIGHTMAP":"",re.aoMap?"#define USE_AOMAP":"",re.bumpMap?"#define USE_BUMPMAP":"",re.normalMap?"#define USE_NORMALMAP":"",re.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",re.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",re.displacementMap?"#define USE_DISPLACEMENTMAP":"",re.emissiveMap?"#define USE_EMISSIVEMAP":"",re.anisotropy?"#define USE_ANISOTROPY":"",re.anisotropyMap?"#define USE_ANISOTROPYMAP":"",re.clearcoatMap?"#define USE_CLEARCOATMAP":"",re.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",re.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",re.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",re.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",re.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",re.specularMap?"#define USE_SPECULARMAP":"",re.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",re.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",re.roughnessMap?"#define USE_ROUGHNESSMAP":"",re.metalnessMap?"#define USE_METALNESSMAP":"",re.alphaMap?"#define USE_ALPHAMAP":"",re.alphaHash?"#define USE_ALPHAHASH":"",re.transmission?"#define USE_TRANSMISSION":"",re.transmissionMap?"#define USE_TRANSMISSIONMAP":"",re.thicknessMap?"#define USE_THICKNESSMAP":"",re.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",re.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",re.mapUv?"#define MAP_UV "+re.mapUv:"",re.alphaMapUv?"#define ALPHAMAP_UV "+re.alphaMapUv:"",re.lightMapUv?"#define LIGHTMAP_UV "+re.lightMapUv:"",re.aoMapUv?"#define AOMAP_UV "+re.aoMapUv:"",re.emissiveMapUv?"#define EMISSIVEMAP_UV "+re.emissiveMapUv:"",re.bumpMapUv?"#define BUMPMAP_UV "+re.bumpMapUv:"",re.normalMapUv?"#define NORMALMAP_UV "+re.normalMapUv:"",re.displacementMapUv?"#define DISPLACEMENTMAP_UV "+re.displacementMapUv:"",re.metalnessMapUv?"#define METALNESSMAP_UV "+re.metalnessMapUv:"",re.roughnessMapUv?"#define ROUGHNESSMAP_UV "+re.roughnessMapUv:"",re.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+re.anisotropyMapUv:"",re.clearcoatMapUv?"#define CLEARCOATMAP_UV "+re.clearcoatMapUv:"",re.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+re.clearcoatNormalMapUv:"",re.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+re.clearcoatRoughnessMapUv:"",re.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+re.diffuseRoughnessMapUv:"",re.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+re.iridescenceMapUv:"",re.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+re.iridescenceThicknessMapUv:"",re.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+re.sheenColorMapUv:"",re.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+re.sheenRoughnessMapUv:"",re.specularMapUv?"#define SPECULARMAP_UV "+re.specularMapUv:"",re.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+re.specularColorMapUv:"",re.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+re.specularIntensityMapUv:"",re.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+re.transmissionMapUv:"",re.thicknessMapUv?"#define THICKNESSMAP_UV "+re.thicknessMapUv:"",re.vertexTangents&&re.flatShading===!1?"#define USE_TANGENT":"",re.vertexNormals?"#define HAS_NORMAL":"",re.vertexColors?"#define USE_COLOR":"",re.vertexAlphas?"#define USE_COLOR_ALPHA":"",re.vertexUv1s?"#define USE_UV1":"",re.vertexUv2s?"#define USE_UV2":"",re.vertexUv3s?"#define USE_UV3":"",re.pointsUvs?"#define USE_POINTS_UV":"",re.flatShading?"#define FLAT_SHADED":"",re.skinning?"#define USE_SKINNING":"",re.morphTargets?"#define USE_MORPHTARGETS":"",re.morphNormals&&re.flatShading===!1?"#define USE_MORPHNORMALS":"",re.morphColors?"#define USE_MORPHCOLORS":"",re.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+re.morphTextureStride:"",re.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+re.morphTargetsCount:"",re.doubleSided?"#define DOUBLE_SIDED":"",re.flipSided?"#define FLIP_SIDED":"",re.shadowMapEnabled?"#define USE_SHADOWMAP":"",re.shadowMapEnabled?"#define "+vr:"",re.sizeAttenuation?"#define USE_SIZEATTENUATION":"",re.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",re.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),Qn=[Du(re),"#define SHADER_TYPE "+re.shaderType,"#define SHADER_NAME "+re.shaderName,fr,re.useFog&&re.fog?"#define USE_FOG":"",re.useFog&&re.fogExp2?"#define FOG_EXP2":"",re.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",re.map?"#define USE_MAP":"",re.matcap?"#define USE_MATCAP":"",re.envMap?"#define USE_ENVMAP":"",re.envMap?"#define "+pr:"",re.envMap?"#define "+Sr:"",re.envMap?"#define "+Rr:"",re.envMapPMREM?"#define ENVMAP_MAX_LOD "+re.envMapMaxLod+".0":"",re.envMapPMREM?"#define ENVMAP_SIZE "+re.envMapSize+".0":"",re.lightMap?"#define USE_LIGHTMAP":"",re.aoMap?"#define USE_AOMAP":"",re.bumpMap?"#define USE_BUMPMAP":"",re.normalMap?"#define USE_NORMALMAP":"",re.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",re.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",re.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",re.emissiveMap?"#define USE_EMISSIVEMAP":"",re.anisotropy?"#define USE_ANISOTROPY":"",re.anisotropyMap?"#define USE_ANISOTROPYMAP":"",re.clearcoat?"#define USE_CLEARCOAT":"",re.clearcoatMap?"#define USE_CLEARCOATMAP":"",re.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",re.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",re.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",re.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",re.dispersion?"#define USE_DISPERSION":"",re.retroreflection?"#define USE_RETROREFLECTION":"",re.iridescence?"#define USE_IRIDESCENCE":"",re.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",re.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",re.specularMap?"#define USE_SPECULARMAP":"",re.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",re.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",re.roughnessMap?"#define USE_ROUGHNESSMAP":"",re.metalnessMap?"#define USE_METALNESSMAP":"",re.alphaMap?"#define USE_ALPHAMAP":"",re.alphaTest?"#define USE_ALPHATEST":"",re.alphaHash?"#define USE_ALPHAHASH":"",re.sheen?"#define USE_SHEEN":"",re.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",re.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",re.transmission?"#define USE_TRANSMISSION":"",re.transmissionMap?"#define USE_TRANSMISSIONMAP":"",re.thicknessMap?"#define USE_THICKNESSMAP":"",re.vertexTangents&&re.flatShading===!1?"#define USE_TANGENT":"",re.vertexColors||re.instancingColor?"#define USE_COLOR":"",re.vertexAlphas||re.batchingColor?"#define USE_COLOR_ALPHA":"",re.vertexUv1s?"#define USE_UV1":"",re.vertexUv2s?"#define USE_UV2":"",re.vertexUv3s?"#define USE_UV3":"",re.pointsUvs?"#define USE_POINTS_UV":"",re.gradientMap?"#define USE_GRADIENTMAP":"",re.flatShading?"#define FLAT_SHADED":"",re.doubleSided?"#define DOUBLE_SIDED":"",re.flipSided?"#define FLIP_SIDED":"",re.shadowMapEnabled?"#define USE_SHADOWMAP":"",re.shadowMapEnabled?"#define "+vr:"",re.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",re.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",re.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",re.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",re.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",re.toneMapping!==N?"#define TONE_MAPPING":"",re.toneMapping!==N?Za.tonemapping_pars_fragment:"",re.toneMapping!==N?kx("toneMapping",re.toneMapping):"",re.dithering?"#define DITHERING":"",re.opaque?"#define OPAQUE":"",Za.colorspace_pars_fragment,Bx("linearToOutputTexel",re.outputColorSpace),Gx(),re.useDepthPacking?"#define DEPTH_PACKING "+re.depthPacking:"",`
`].filter(ks).join(`
`);if(It=Yl(It),It=Pu(It,re),It=Lu(It,re),en=Yl(en),en=Pu(en,re),en=Lu(en,re),It=yu(It),en=yu(en),re.isRawShaderMaterial!==!0)$n=`#version 300 es
`,Ar=[br,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+Ar,Qn=["#define varying in",re.glslVersion===Er?"":"layout(location = 0) out highp vec4 pc_fragColor;",re.glslVersion===Er?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Qn;let Dr=$n+Ar+It,Fr=$n+Qn+en,Nr=Ru(We,We.VERTEX_SHADER,Dr),Hr=Ru(We,We.FRAGMENT_SHADER,Fr);if(We.attachShader(rr,Nr),We.attachShader(rr,Hr),re.index0AttributeName!==void 0)We.bindAttribLocation(rr,0,re.index0AttributeName);else if(re.hasPositionAttribute===!0)We.bindAttribLocation(rr,0,"position");We.linkProgram(rr);function Br(Kr){if(k.debug.checkShaderErrors){let Wr=We.getProgramInfoLog(rr)||"",Zr=We.getShaderInfoLog(Nr)||"",Vn=We.getShaderInfoLog(Hr)||"",Xr=Wr.trim(),jr=Zr.trim(),aa=Vn.trim(),zr=!0,da=!0;if(We.getProgramParameter(rr,We.LINK_STATUS)===!1)if(zr=!1,typeof k.debug.onShaderError==="function")k.debug.onShaderError(We,rr,Nr,Hr);else{let ra=wu(We,Nr,"vertex"),fa=wu(We,Hr,"fragment");t("WebGLProgram: Shader Error "+We.getError()+" - VALIDATE_STATUS "+We.getProgramParameter(rr,We.VALIDATE_STATUS)+`

Material Name: `+Kr.name+`
Material Type: `+Kr.type+`

Program Info Log: `+Xr+`
`+ra+`
`+fa)}else if(Xr!=="")r("WebGLProgram: Program Info Log:",Xr);else if(jr===""||aa==="")da=!1;if(da)Kr.diagnostics={runnable:zr,programLog:Xr,vertexShader:{log:jr,prefix:Ar},fragmentShader:{log:aa,prefix:Qn}}}We.deleteShader(Nr),We.deleteShader(Hr),Kn=new Gs(We,rr),ur=Wx(We,rr)}let Kn;this.getUniforms=function(){if(Kn===void 0)Br(this);return Kn};let ur;this.getAttributes=function(){if(ur===void 0)Br(this);return ur};let yr=re.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(yr===!1)yr=We.getProgramParameter(rr,Nx);return yr},this.destroy=function(){Oe.releaseStatesOfProgram(this),We.deleteProgram(rr),this.program=void 0},this.type=re.shaderType,this.name=re.shaderName,this.id=Ix++,this.cacheKey=Te,this.usedTimes=1,this.program=rr,this.vertexShader=Nr,this.fragmentShader=Hr,this}var ng=0;class ju{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(k,Te,re){let Oe=this._getShaderCacheForMaterial(k);if(Oe.has(Te)===!1)Oe.add(Te),Te.usedTimes++;if(Oe.has(re)===!1)Oe.add(re),re.usedTimes++;return this}remove(k){let Te=this.materialCache.get(k);for(let re of Te)if(re.usedTimes--,re.usedTimes===0)this.shaderCache.delete(re.code);return this.materialCache.delete(k),this}getVertexShaderStage(k){return this._getShaderStage(k.vertexShader)}getFragmentShaderStage(k){return this._getShaderStage(k.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(k){let Te=this.materialCache,re=Te.get(k);if(re===void 0)re=new Set,Te.set(k,re);return re}_getShaderStage(k){let Te=this.shaderCache,re=Te.get(k);if(re===void 0)re=new Qu(k),Te.set(k,re);return re}}class Qu{constructor(k){this.id=ng++,this.code=k,this.usedTimes=0}}function rg(k){return k===P||k===be||k===ve}function ag(k,Te,re,Oe,We,Rt){let It=new or,en=new ju,vr=new Set,pr=[],Sr=new Map,Rr=Oe.logarithmicDepthBuffer,br={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function fr(Kn){if(vr.add(Kn),Kn===0)return"uv";return`uv${Kn}`}function rr(Kn,ur,yr,Kr,Wr,Zr){let Vn=Kr.fog,Xr=Wr.geometry,jr=Kn.isMeshStandardMaterial||Kn.isMeshLambertMaterial||Kn.isMeshPhongMaterial?Kr.environment:null,aa=Kn.isMeshStandardMaterial||Kn.isMeshLambertMaterial&&!Kn.envMap||Kn.isMeshPhongMaterial&&!Kn.envMap,zr=Te.get(Kn.envMap||jr,aa),da=br[Kn.type],ra=Oe.precision;if(Kn.precision!==null){if(ra=Oe.getMaxPrecision(Kn.precision),ra!==Kn.precision)r("WebGLProgram.getParameters:",Kn.precision,"not supported, using",ra,"instead.")}let fa=Xr.morphAttributes.position||Xr.morphAttributes.normal||Xr.morphAttributes.color,Ua=fa!==void 0?fa.length:0,ya=0;if(Xr.morphAttributes.position!==void 0)ya=1;if(Xr.morphAttributes.normal!==void 0)ya=2;if(Xr.morphAttributes.color!==void 0)ya=3;let ia,pa,Da,za;if(da){let Ra=bi[da];ia=Ra.vertexShader,pa=Ra.fragmentShader}else{ia=Kn.vertexShader,pa=Kn.fragmentShader;let Ra=en.getVertexShaderStage(Kn),ja=en.getFragmentShaderStage(Kn);en.update(Kn,Ra,ja),Da=Ra.id,za=ja.id}let Ha=k.getRenderTarget(),Jr=k.state.buffers.depth.getReversed(),Ta=Wr.isInstancedMesh===!0,Ma=Wr.isBatchedMesh===!0,ba=!!Kn.map,no=!!Kn.matcap,ro=!!zr,Mo=ro&&zr.isPMREMTexture===!0,_o=!!Kn.aoMap,Po=!!Kn.lightMap,Wo=!!Kn.bumpMap&&Kn.wireframe===!1,vo=!!Kn.normalMap,Lo=!!Kn.displacementMap,Xo=!!Kn.emissiveMap,No=!!Kn.metalnessMap,$o=!!Kn.roughnessMap,Gr=Kn.anisotropy>0,pi=Kn.clearcoat>0,uo=Kn.diffuseRoughness>0,ko=Kn.dispersion>0,va=Kn.retroreflectivity>0,mo=Kn.iridescence>0,Va=Kn.sheen>0,Xa=Kn.transmission>0,qo=Gr&&!!Kn.anisotropyMap,Cr=pi&&!!Kn.clearcoatMap,mr=pi&&!!Kn.clearcoatNormalMap,qr=pi&&!!Kn.clearcoatRoughnessMap,ua=uo&&!!Kn.diffuseRoughnessMap,sa=mo&&!!Kn.iridescenceMap,ma=mo&&!!Kn.iridescenceThicknessMap,ga=Va&&!!Kn.sheenColorMap,ea=Va&&!!Kn.sheenRoughnessMap,oa=!!Kn.specularMap,xa=!!Kn.specularColorMap,ka=!!Kn.specularIntensityMap,Ir=Xa&&!!Kn.transmissionMap,na=Xa&&!!Kn.thicknessMap,la=!!Kn.gradientMap,ca=!!Kn.alphaMap,Aa=Kn.alphaTest>0,wa=!!Kn.alphaHash,La=!!Kn.extensions,ha=N;if(Kn.toneMapped){if(Ha===null||Ha.isXRRenderTarget===!0)ha=k.toneMapping}let Ya=Mo?zr.isCompressedCubeTexture?zr.image[0].mipmaps:zr.mipmaps:null,Fa={shaderID:da,shaderType:Kn.type,shaderName:Kn.name,vertexShader:ia,fragmentShader:pa,defines:Kn.defines,customVertexShaderID:Da,customFragmentShaderID:za,isRawShaderMaterial:Kn.isRawShaderMaterial===!0,glslVersion:Kn.glslVersion,precision:ra,batching:Ma,batchingColor:Ma&&Wr._colorsTexture!==null,instancing:Ta,instancingColor:Ta&&Wr.instanceColor!==null,instancingMorph:Ta&&Wr.morphTexture!==null,outputColorSpace:Ha===null?k.outputColorSpace:Ha.isXRRenderTarget===!0?Ha.texture.colorSpace:a.workingColorSpace,alphaToCoverage:!!Kn.alphaToCoverage,map:ba,matcap:no,envMap:ro,envMapMode:ro&&zr.mapping,envMapPMREM:Mo,envMapMaxLod:Mo?Ya.length-1:null,envMapSize:Mo?Ya[0].width:null,aoMap:_o,lightMap:Po,bumpMap:Wo,normalMap:vo,displacementMap:Lo,emissiveMap:Xo,normalMapObjectSpace:vo&&Kn.normalMapType===sr,normalMapTangentSpace:vo&&Kn.normalMapType===At,packedNormalMap:vo&&Kn.normalMapType===At&&rg(Kn.normalMap.format),metalnessMap:No,roughnessMap:$o,anisotropy:Gr,anisotropyMap:qo,clearcoat:pi,clearcoatMap:Cr,clearcoatNormalMap:mr,clearcoatRoughnessMap:qr,diffuseRoughness:uo,diffuseRoughnessMap:ua,dispersion:ko,retroreflection:va,iridescence:mo,iridescenceMap:sa,iridescenceThicknessMap:ma,sheen:Va,sheenColorMap:ga,sheenRoughnessMap:ea,specularMap:oa,specularColorMap:xa,specularIntensityMap:ka,transmission:Xa,transmissionMap:Ir,thicknessMap:na,gradientMap:la,opaque:Kn.transparent===!1&&Kn.blending===G&&Kn.alphaToCoverage===!1,alphaMap:ca,alphaTest:Aa,alphaHash:wa,combine:Kn.combine,mapUv:ba&&fr(Kn.map.channel),aoMapUv:_o&&fr(Kn.aoMap.channel),lightMapUv:Po&&fr(Kn.lightMap.channel),bumpMapUv:Wo&&fr(Kn.bumpMap.channel),normalMapUv:vo&&fr(Kn.normalMap.channel),displacementMapUv:Lo&&fr(Kn.displacementMap.channel),emissiveMapUv:Xo&&fr(Kn.emissiveMap.channel),metalnessMapUv:No&&fr(Kn.metalnessMap.channel),roughnessMapUv:$o&&fr(Kn.roughnessMap.channel),anisotropyMapUv:qo&&fr(Kn.anisotropyMap.channel),clearcoatMapUv:Cr&&fr(Kn.clearcoatMap.channel),clearcoatNormalMapUv:mr&&fr(Kn.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qr&&fr(Kn.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ua&&fr(Kn.diffuseRoughnessMap.channel),iridescenceMapUv:sa&&fr(Kn.iridescenceMap.channel),iridescenceThicknessMapUv:ma&&fr(Kn.iridescenceThicknessMap.channel),sheenColorMapUv:ga&&fr(Kn.sheenColorMap.channel),sheenRoughnessMapUv:ea&&fr(Kn.sheenRoughnessMap.channel),specularMapUv:oa&&fr(Kn.specularMap.channel),specularColorMapUv:xa&&fr(Kn.specularColorMap.channel),specularIntensityMapUv:ka&&fr(Kn.specularIntensityMap.channel),transmissionMapUv:Ir&&fr(Kn.transmissionMap.channel),thicknessMapUv:na&&fr(Kn.thicknessMap.channel),alphaMapUv:ca&&fr(Kn.alphaMap.channel),vertexTangents:!!Xr.attributes.tangent&&(vo||Gr),vertexNormals:!!Xr.attributes.normal,vertexColors:Kn.vertexColors,vertexAlphas:Kn.vertexColors===!0&&!!Xr.attributes.color&&Xr.attributes.color.itemSize===4,pointsUvs:Wr.isPoints===!0&&!!Xr.attributes.uv&&(ba||ca),fog:!!Vn,useFog:Kn.fog===!0,fogExp2:!!Vn&&Vn.isFogExp2,flatShading:Kn.wireframe===!1&&(Kn.flatShading===!0||Xr.attributes.normal===void 0&&vo===!1&&(Kn.isMeshLambertMaterial||Kn.isMeshPhongMaterial||Kn.isMeshStandardMaterial||Kn.isMeshPhysicalMaterial)),sizeAttenuation:Kn.sizeAttenuation===!0,logarithmicDepthBuffer:Rr,reversedDepthBuffer:Jr,skinning:Wr.isSkinnedMesh===!0,hasPositionAttribute:Xr.attributes.position!==void 0,morphTargets:Xr.morphAttributes.position!==void 0,morphNormals:Xr.morphAttributes.normal!==void 0,morphColors:Xr.morphAttributes.color!==void 0,morphTargetsCount:Ua,morphTextureStride:ya,numSunLights:ur.sun.length,numDirLights:ur.directional.length,numPointLights:ur.point.length,numSpotLights:ur.spot.length,numSpotLightMaps:ur.spotLightMap.length,numRectAreaLights:ur.rectArea.length,numHemiLights:ur.hemi.length,numSunLightShadows:ur.sunShadowMap.length,numDirLightShadows:ur.directionalShadowMap.length,numPointLightShadows:ur.pointShadowMap.length,numSpotLightShadows:ur.spotShadowMap.length,numSpotLightShadowsWithMaps:ur.numSpotLightShadowsWithMaps,numLightProbeGrids:Zr.filter((Ra)=>Ra.texture!==null).length,numClippingPlanes:Rt.numPlanes,numClipIntersection:Rt.numIntersection,dithering:Kn.dithering,shadowMapEnabled:k.shadowMap.enabled&&yr.length>0,shadowMapType:k.shadowMap.type,toneMapping:ha,decodeVideoTexture:ba&&Kn.map.isVideoTexture===!0&&a.getTransfer(Kn.map.colorSpace)===i,decodeVideoTextureEmissive:Xo&&Kn.emissiveMap.isVideoTexture===!0&&a.getTransfer(Kn.emissiveMap.colorSpace)===i,premultipliedAlpha:Kn.premultipliedAlpha,doubleSided:Kn.side===p,flipSided:Kn.side===m,useDepthPacking:Kn.depthPacking>=0,depthPacking:Kn.depthPacking||0,index0AttributeName:Kn.index0AttributeName,extensionClipCullDistance:La&&Kn.extensions.clipCullDistance===!0&&re.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(La&&Kn.extensions.multiDraw===!0||Ma)&&re.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:re.has("KHR_parallel_shader_compile"),customProgramCacheKey:Kn.customProgramCacheKey()};return Fa.vertexUv1s=vr.has(1),Fa.vertexUv2s=vr.has(2),Fa.vertexUv3s=vr.has(3),vr.clear(),Fa}function Ar(Kn){let ur=[];if(Kn.shaderID)ur.push(Kn.shaderID);else ur.push(Kn.customVertexShaderID),ur.push(Kn.customFragmentShaderID);if(Kn.defines!==void 0)for(let yr in Kn.defines)ur.push(yr),ur.push(Kn.defines[yr]);if(Kn.isRawShaderMaterial===!1)Qn(ur,Kn),$n(ur,Kn);return ur.push(Kn.customProgramCacheKey),ur.join()}function Qn(Kn,ur){Kn.push(ur.precision),Kn.push(ur.outputColorSpace),Kn.push(ur.envMapMode),Kn.push(ur.envMapPMREM),Kn.push(ur.envMapMaxLod),Kn.push(ur.envMapSize),Kn.push(ur.mapUv),Kn.push(ur.alphaMapUv),Kn.push(ur.lightMapUv),Kn.push(ur.aoMapUv),Kn.push(ur.bumpMapUv),Kn.push(ur.normalMapUv),Kn.push(ur.displacementMapUv),Kn.push(ur.emissiveMapUv),Kn.push(ur.metalnessMapUv),Kn.push(ur.roughnessMapUv),Kn.push(ur.anisotropyMapUv),Kn.push(ur.clearcoatMapUv),Kn.push(ur.clearcoatNormalMapUv),Kn.push(ur.clearcoatRoughnessMapUv),Kn.push(ur.diffuseRoughnessMapUv),Kn.push(ur.iridescenceMapUv),Kn.push(ur.iridescenceThicknessMapUv),Kn.push(ur.sheenColorMapUv),Kn.push(ur.sheenRoughnessMapUv),Kn.push(ur.specularMapUv),Kn.push(ur.specularColorMapUv),Kn.push(ur.specularIntensityMapUv),Kn.push(ur.transmissionMapUv),Kn.push(ur.thicknessMapUv),Kn.push(ur.combine),Kn.push(ur.fogExp2),Kn.push(ur.sizeAttenuation),Kn.push(ur.morphTargetsCount),Kn.push(ur.numSunLights),Kn.push(ur.numDirLights),Kn.push(ur.numPointLights),Kn.push(ur.numSpotLights),Kn.push(ur.numSpotLightMaps),Kn.push(ur.numHemiLights),Kn.push(ur.numRectAreaLights),Kn.push(ur.numSunLightShadows),Kn.push(ur.numDirLightShadows),Kn.push(ur.numPointLightShadows),Kn.push(ur.numSpotLightShadows),Kn.push(ur.numSpotLightShadowsWithMaps),Kn.push(ur.numLightProbeGrids),Kn.push(ur.shadowMapType),Kn.push(ur.toneMapping),Kn.push(ur.numClippingPlanes),Kn.push(ur.numClipIntersection),Kn.push(ur.depthPacking)}function $n(Kn,ur){if(It.disableAll(),ur.instancing)It.enable(0);if(ur.instancingColor)It.enable(1);if(ur.instancingMorph)It.enable(2);if(ur.matcap)It.enable(3);if(ur.envMap)It.enable(4);if(ur.normalMapObjectSpace)It.enable(5);if(ur.normalMapTangentSpace)It.enable(6);if(ur.clearcoat)It.enable(7);if(ur.iridescence)It.enable(8);if(ur.alphaTest)It.enable(9);if(ur.vertexColors)It.enable(10);if(ur.vertexAlphas)It.enable(11);if(ur.vertexUv1s)It.enable(12);if(ur.vertexUv2s)It.enable(13);if(ur.vertexUv3s)It.enable(14);if(ur.vertexTangents)It.enable(15);if(ur.anisotropy)It.enable(16);if(ur.alphaHash)It.enable(17);if(ur.batching)It.enable(18);if(ur.dispersion)It.enable(19);if(ur.retroreflection)It.enable(24);if(ur.diffuseRoughness)It.enable(25);if(ur.batchingColor)It.enable(20);if(ur.gradientMap)It.enable(21);if(ur.packedNormalMap)It.enable(22);if(ur.vertexNormals)It.enable(23);if(Kn.push(It.mask),It.disableAll(),ur.fog)It.enable(0);if(ur.useFog)It.enable(1);if(ur.flatShading)It.enable(2);if(ur.logarithmicDepthBuffer)It.enable(3);if(ur.reversedDepthBuffer)It.enable(4);if(ur.skinning)It.enable(5);if(ur.morphTargets)It.enable(6);if(ur.morphNormals)It.enable(7);if(ur.morphColors)It.enable(8);if(ur.premultipliedAlpha)It.enable(9);if(ur.shadowMapEnabled)It.enable(10);if(ur.doubleSided)It.enable(11);if(ur.flipSided)It.enable(12);if(ur.useDepthPacking)It.enable(13);if(ur.dithering)It.enable(14);if(ur.transmission)It.enable(15);if(ur.sheen)It.enable(16);if(ur.opaque)It.enable(17);if(ur.pointsUvs)It.enable(18);if(ur.decodeVideoTexture)It.enable(19);if(ur.decodeVideoTextureEmissive)It.enable(20);if(ur.alphaToCoverage)It.enable(21);if(ur.numLightProbeGrids>0)It.enable(22);if(ur.hasPositionAttribute)It.enable(23);Kn.push(It.mask)}function Dr(Kn){let ur=br[Kn.type],yr;if(ur){let Kr=bi[ur];yr=ls.clone(Kr.uniforms)}else yr=Kn.uniforms;return yr}function Fr(Kn,ur){let yr=Sr.get(ur);if(yr!==void 0)++yr.usedTimes;else yr=new tg(k,ur,Kn,We),pr.push(yr),Sr.set(ur,yr);return yr}function Nr(Kn){if(--Kn.usedTimes===0){let ur=pr.indexOf(Kn);pr[ur]=pr[pr.length-1],pr.pop(),Sr.delete(Kn.cacheKey),Kn.destroy()}}function Hr(Kn){en.remove(Kn)}function Br(){en.dispose()}return{getParameters:rr,getProgramCacheKey:Ar,getUniforms:Dr,acquireProgram:Fr,releaseProgram:Nr,releaseShaderCache:Hr,programs:pr,dispose:Br}}function og(){let k=new WeakMap;function Te(It){return k.has(It)}function re(It){let en=k.get(It);if(en===void 0)en={},k.set(It,en);return en}function Oe(It){k.delete(It)}function We(It,en,vr){k.get(It)[en]=vr}function Rt(){k=new WeakMap}return{has:Te,get:re,remove:Oe,update:We,dispose:Rt}}function ig(k,Te){if(k.groupOrder!==Te.groupOrder)return k.groupOrder-Te.groupOrder;else if(k.renderOrder!==Te.renderOrder)return k.renderOrder-Te.renderOrder;else if(k.material.id!==Te.material.id)return k.material.id-Te.material.id;else if(k.materialVariant!==Te.materialVariant)return k.materialVariant-Te.materialVariant;else if(k.z!==Te.z)return k.z-Te.z;else return k.id-Te.id}function Uu(k,Te){if(k.groupOrder!==Te.groupOrder)return k.groupOrder-Te.groupOrder;else if(k.renderOrder!==Te.renderOrder)return k.renderOrder-Te.renderOrder;else if(k.z!==Te.z)return Te.z-k.z;else return k.id-Te.id}function Nu(){let k=[],Te=0,re=[],Oe=[],We=[];function Rt(){Te=0,re.length=0,Oe.length=0,We.length=0}function It(br){let fr=0;if(br.isInstancedMesh)fr+=2;if(br.isSkinnedMesh)fr+=1;return fr}function en(br,fr,rr,Ar,Qn,$n){let Dr=k[Te];if(Dr===void 0)Dr={id:br.id,object:br,geometry:fr,material:rr,materialVariant:It(br),groupOrder:Ar,renderOrder:br.renderOrder,z:Qn,group:$n},k[Te]=Dr;else Dr.id=br.id,Dr.object=br,Dr.geometry=fr,Dr.material=rr,Dr.materialVariant=It(br),Dr.groupOrder=Ar,Dr.renderOrder=br.renderOrder,Dr.z=Qn,Dr.group=$n;return Te++,Dr}function vr(br,fr,rr,Ar,Qn,$n,Dr){if(Dr.reversedDepth===!0)Qn=-Qn;let Fr=en(br,fr,rr,Ar,Qn,$n);if(rr.transmission>0)Oe.push(Fr);else if(rr.transparent===!0)We.push(Fr);else re.push(Fr)}function pr(br,fr,rr,Ar,Qn,$n){let Dr=en(br,fr,rr,Ar,Qn,$n);if(rr.transmission>0)Oe.unshift(Dr);else if(rr.transparent===!0)We.unshift(Dr);else re.unshift(Dr)}function Sr(br,fr){if(re.length>1)re.sort(br||ig);if(Oe.length>1)Oe.sort(fr||Uu);if(We.length>1)We.sort(fr||Uu)}function Rr(){for(let br=Te,fr=k.length;br<fr;br++){let rr=k[br];if(rr.id===null)break;rr.id=null,rr.object=null,rr.geometry=null,rr.material=null,rr.group=null}}return{opaque:re,transmissive:Oe,transparent:We,init:Rt,push:vr,unshift:pr,finish:Rr,sort:Sr}}function sg(){let k=new WeakMap;function Te(Oe,We){let Rt=k.get(Oe),It;if(Rt===void 0)It=new Nu,k.set(Oe,[It]);else if(We>=Rt.length)It=new Nu,Rt.push(It);else It=Rt[We];return It}function re(){k=new WeakMap}return{get:Te,dispose:re}}function lg(){let k={};return{get:function(Te){if(k[Te.id]!==void 0)return k[Te.id];let re;switch(Te.type){case"SunLight":case"DirectionalLight":re={direction:new e,color:new s};break;case"SpotLight":re={position:new e,direction:new e,color:new s,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":re={position:new e,color:new s,distance:0,decay:0};break;case"HemisphereLight":re={direction:new e,skyColor:new s,groundColor:new s};break;case"RectAreaLight":re={color:new s,position:new e,halfWidth:new e,halfHeight:new e};break}return k[Te.id]=re,re}}}function fg(){let k={};return{get:function(Te){if(k[Te.id]!==void 0)return k[Te.id];let re;switch(Te.type){case"SunLight":case"DirectionalLight":re={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"SpotLight":re={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n};break;case"PointLight":re={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new n,shadowCameraNear:1,shadowCameraFar:1000};break}return k[Te.id]=re,re}}}var ug=0;function dg(k,Te){return(Te.castShadow?2:0)-(k.castShadow?2:0)+(Te.map?1:0)-(k.map?1:0)}function cg(k){let Te=new lg,re=fg(),Oe={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},We=new e,Rt=new o,It=new o;function en(pr){let Sr=0,Rr=0,br=0,fr=0,rr=0,Ar=0,Qn=0,$n=0,Dr=0,Fr=0,Nr=0,Hr=0,Br=0,Kn=0,ur=0,yr=0;pr.sort(dg);for(let Wr=0,Zr=pr.length;Wr<Zr;Wr++){let Vn=pr[Wr],{color:Xr,intensity:jr,distance:aa}=Vn,zr=null;if(Vn.shadow&&Vn.shadow.map)if(Vn.shadow.map.texture.format===P)zr=Vn.shadow.map.texture;else zr=Vn.shadow.map.depthTexture||Vn.shadow.map.texture;if(Vn.isAmbientLight)Sr+=Xr.r*jr,Rr+=Xr.g*jr,br+=Xr.b*jr;else if(Vn.isSunLight){let da=Te.get(Vn);if(da.color.copy(Vn.color).multiplyScalar(Vn.intensity),Vn.castShadow){let ra=Vn.shadow,fa=re.get(Vn);fa.shadowIntensity=ra.intensity,fa.shadowBias=ra.bias,fa.shadowNormalBias=ra.normalBias,fa.shadowRadius=ra.radius,fa.shadowMapSize.copy(ra.mapSize).multiply(ra.getFrameExtents()),Oe.sunShadow[rr]=fa,Oe.sunShadowMap[rr]=zr;let Ua=ra.getViewportCount();for(let ya=0;ya<Ua;ya++)Oe.sunShadowMatrix[Ar+ya]=ra.getMatrix(ya),Oe.sunShadowCascade[Ar+ya]=ra._cascadeData[ya];Ar+=Ua,rr++}Oe.sun[fr]=da,fr++}else if(Vn.isDirectionalLight){let da=Te.get(Vn);if(da.color.copy(Vn.color).multiplyScalar(Vn.intensity),Vn.castShadow){let ra=Vn.shadow,fa=re.get(Vn);fa.shadowIntensity=ra.intensity,fa.shadowBias=ra.bias,fa.shadowNormalBias=ra.normalBias,fa.shadowRadius=ra.radius,fa.shadowMapSize=ra.mapSize,Oe.directionalShadow[Qn]=fa,Oe.directionalShadowMap[Qn]=zr,Oe.directionalShadowMatrix[Qn]=Vn.shadow.matrix,Hr++}Oe.directional[Qn]=da,Qn++}else if(Vn.isSpotLight){let da=Te.get(Vn);da.position.setFromMatrixPosition(Vn.matrixWorld),da.color.copy(Xr).multiplyScalar(jr),da.distance=aa,da.coneCos=Math.cos(Vn.angle),da.penumbraCos=Math.cos(Vn.angle*(1-Vn.penumbra)),da.decay=Vn.decay,Oe.spot[Dr]=da;let ra=Vn.shadow;if(Vn.map){if(Oe.spotLightMap[ur]=Vn.map,ur++,ra.updateMatrices(Vn),Vn.castShadow)yr++}if(Oe.spotLightMatrix[Dr]=ra.matrix,Vn.castShadow){let fa=re.get(Vn);fa.shadowIntensity=ra.intensity,fa.shadowBias=ra.bias,fa.shadowNormalBias=ra.normalBias,fa.shadowRadius=ra.radius,fa.shadowMapSize=ra.mapSize,Oe.spotShadow[Dr]=fa,Oe.spotShadowMap[Dr]=zr,Kn++}Dr++}else if(Vn.isRectAreaLight){let da=Te.get(Vn);da.color.copy(Xr).multiplyScalar(jr),da.halfWidth.set(Vn.width*0.5,0,0),da.halfHeight.set(0,Vn.height*0.5,0),Oe.rectArea[Fr]=da,Fr++}else if(Vn.isPointLight){let da=Te.get(Vn);if(da.color.copy(Vn.color).multiplyScalar(Vn.intensity),da.distance=Vn.distance,da.decay=Vn.decay,Vn.castShadow){let ra=Vn.shadow,fa=re.get(Vn);fa.shadowIntensity=ra.intensity,fa.shadowBias=ra.bias,fa.shadowNormalBias=ra.normalBias,fa.shadowRadius=ra.radius,fa.shadowMapSize=ra.mapSize,fa.shadowCameraNear=ra.camera.near,fa.shadowCameraFar=ra.camera.far,Oe.pointShadow[$n]=fa,Oe.pointShadowMap[$n]=zr,Oe.pointShadowMatrix[$n]=Vn.shadow.matrix,Br++}Oe.point[$n]=da,$n++}else if(Vn.isHemisphereLight){let da=Te.get(Vn);da.skyColor.copy(Vn.color).multiplyScalar(jr),da.groundColor.copy(Vn.groundColor).multiplyScalar(jr),Oe.hemi[Nr]=da,Nr++}}if(Fr>0)if(k.has("OES_texture_float_linear")===!0)Oe.rectAreaLTC1=Ca.LTC_FLOAT_1,Oe.rectAreaLTC2=Ca.LTC_FLOAT_2;else Oe.rectAreaLTC1=Ca.LTC_HALF_1,Oe.rectAreaLTC2=Ca.LTC_HALF_2;Oe.ambient[0]=Sr,Oe.ambient[1]=Rr,Oe.ambient[2]=br;let Kr=Oe.hash;if(Kr.sunLength!==fr||Kr.directionalLength!==Qn||Kr.pointLength!==$n||Kr.spotLength!==Dr||Kr.rectAreaLength!==Fr||Kr.hemiLength!==Nr||Kr.numSunShadows!==rr||Kr.numDirectionalShadows!==Hr||Kr.numPointShadows!==Br||Kr.numSpotShadows!==Kn||Kr.numSpotMaps!==ur)Oe.sun.length=fr,Oe.directional.length=Qn,Oe.spot.length=Dr,Oe.rectArea.length=Fr,Oe.point.length=$n,Oe.hemi.length=Nr,Oe.sunShadow.length=rr,Oe.sunShadowMap.length=rr,Oe.sunShadowMatrix.length=Ar,Oe.sunShadowCascade.length=Ar,Oe.directionalShadow.length=Hr,Oe.directionalShadowMap.length=Hr,Oe.directionalShadowMatrix.length=Hr,Oe.pointShadow.length=Br,Oe.pointShadowMap.length=Br,Oe.pointShadowMatrix.length=Br,Oe.spotShadow.length=Kn,Oe.spotShadowMap.length=Kn,Oe.spotLightMatrix.length=Kn+ur-yr,Oe.spotLightMap.length=ur,Oe.numSpotLightShadowsWithMaps=yr,Kr.sunLength=fr,Kr.directionalLength=Qn,Kr.pointLength=$n,Kr.spotLength=Dr,Kr.rectAreaLength=Fr,Kr.hemiLength=Nr,Kr.numSunShadows=rr,Kr.numDirectionalShadows=Hr,Kr.numPointShadows=Br,Kr.numSpotShadows=Kn,Kr.numSpotMaps=ur,Oe.version=ug++}function vr(pr,Sr){let Rr=0,br=0,fr=0,rr=0,Ar=0,Qn=0,$n=Sr.matrixWorldInverse;for(let Dr=0,Fr=pr.length;Dr<Fr;Dr++){let Nr=pr[Dr];if(Nr.isSunLight){let Hr=Oe.sun[Rr];Hr.direction.setFromMatrixPosition(Nr.matrixWorld),Hr.direction.transformDirection($n),Rr++}else if(Nr.isDirectionalLight){let Hr=Oe.directional[br];Hr.direction.setFromMatrixPosition(Nr.matrixWorld),We.setFromMatrixPosition(Nr.target.matrixWorld),Hr.direction.sub(We),Hr.direction.transformDirection($n),br++}else if(Nr.isSpotLight){let Hr=Oe.spot[rr];Hr.position.setFromMatrixPosition(Nr.matrixWorld),Hr.position.applyMatrix4($n),Hr.direction.setFromMatrixPosition(Nr.matrixWorld),We.setFromMatrixPosition(Nr.target.matrixWorld),Hr.direction.sub(We),Hr.direction.transformDirection($n),rr++}else if(Nr.isRectAreaLight){let Hr=Oe.rectArea[Ar];Hr.position.setFromMatrixPosition(Nr.matrixWorld),Hr.position.applyMatrix4($n),It.identity(),Rt.copy(Nr.matrixWorld),Rt.premultiply($n),It.extractRotation(Rt),Hr.halfWidth.set(Nr.width*0.5,0,0),Hr.halfHeight.set(0,Nr.height*0.5,0),Hr.halfWidth.applyMatrix4(It),Hr.halfHeight.applyMatrix4(It),Ar++}else if(Nr.isPointLight){let Hr=Oe.point[fr];Hr.position.setFromMatrixPosition(Nr.matrixWorld),Hr.position.applyMatrix4($n),fr++}else if(Nr.isHemisphereLight){let Hr=Oe.hemi[Qn];Hr.direction.setFromMatrixPosition(Nr.matrixWorld),Hr.direction.transformDirection($n),Qn++}}}return{setup:en,setupView:vr,state:Oe}}function Iu(k){let Te=new cg(k),re=[],Oe=[],We=[];function Rt(Rr){Sr.camera=Rr,re.length=0,Oe.length=0,We.length=0}function It(Rr){if(Rr.isLightProbeGrid)We.push(Rr);else re.push(Rr)}function en(Rr){Oe.push(Rr)}function vr(){Te.setup(re),We.sort((Rr,br)=>Rr.priority-br.priority||Rr.id-br.id)}function pr(Rr){Te.setupView(re,Rr)}let Sr={lightsArray:re,shadowsArray:Oe,lightProbeGridArray:We,camera:null,lights:Te,transmissionRenderTarget:{},textureUnits:0};return{init:Rt,state:Sr,setupLights:vr,setupLightsView:pr,pushLight:It,pushShadow:en}}function pg(k){let Te=new WeakMap;function re(We,Rt=0){let It=Te.get(We),en;if(It===void 0)en=new Iu(k),Te.set(We,[en]);else if(Rt>=It.length)en=new Iu(k),It.push(en);else en=It[Rt];return en}function Oe(){Te=new WeakMap}return{get:re,dispose:Oe}}var mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
}`,xg=[new e(1,0,0),new e(-1,0,0),new e(0,1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1)],gg=[new e(0,-1,0),new e(0,-1,0),new e(0,0,1),new e(0,0,-1),new e(0,-1,0),new e(0,-1,0)],Ou=new o,Hs=new e,Kl=new e;function _g(k,Te,re){let Oe=new Ge,We=new n,Rt=new n,It=new u,en=new Ur,vr=new Or,pr={},Sr=re.maxTextureSize,Rr={[J]:m,[m]:J,[p]:p},br=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new n},radius:{value:4}},vertexShader:mg,fragmentShader:hg}),fr=br.clone();fr.defines.HORIZONTAL_PASS=1;let rr=new S;rr.setAttribute("position",new X(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let Ar=new d(rr,br),Qn=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ie;let $n=this.type;this.render=function(Br,Kn,ur){if(Qn.enabled===!1)return;if(Qn.autoUpdate===!1&&Qn.needsUpdate===!1)return;if(Br.length===0)return;if(this.type===Ye)r("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ie;let yr=k.getRenderTarget(),Kr=k.getActiveCubeFace(),Wr=k.getActiveMipmapLevel(),Zr=k.state;if(Zr.setBlending(I),Zr.buffers.depth.getReversed()===!0)Zr.buffers.color.setClear(0,0,0,0);else Zr.buffers.color.setClear(1,1,1,1);Zr.buffers.depth.setTest(!0),Zr.setScissorTest(!1);let Vn=$n!==this.type;if(Vn)Kn.traverse(function(Xr){if(Xr.material)if(Array.isArray(Xr.material))Xr.material.forEach((jr)=>jr.needsUpdate=!0);else Xr.material.needsUpdate=!0});for(let Xr=0,jr=Br.length;Xr<jr;Xr++){let aa=Br[Xr],zr=aa.shadow;if(zr===void 0){r("WebGLShadowMap:",aa,"has no shadow.");continue}if(zr.autoUpdate===!1&&zr.needsUpdate===!1)continue;We.copy(zr.mapSize);let da=zr.getFrameExtents();if(We.multiply(da),Rt.copy(zr.mapSize),We.x>Sr||We.y>Sr){if(We.x>Sr)Rt.x=Math.floor(Sr/da.x),We.x=Rt.x*da.x,zr.mapSize.x=Rt.x;if(We.y>Sr)Rt.y=Math.floor(Sr/da.y),We.y=Rt.y*da.y,zr.mapSize.y=Rt.y}let ra=k.state.buffers.depth.getReversed();if(zr.camera._reversedDepth=ra,zr.map===null||Vn===!0){if(zr.map!==null){if(zr.map.depthTexture!==null)zr.map.depthTexture.dispose(),zr.map.depthTexture=null;zr.map.dispose()}if(this.type===te){if(aa.isPointLight){r("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}zr.map=new ce(We.x,We.y,{format:P,type:b,minFilter:y,magFilter:y,generateMipmaps:!1}),zr.map.texture.name=aa.name+".shadowMap",zr.map.depthTexture=new L(We.x,We.y,f),zr.map.depthTexture.name=aa.name+".shadowMapDepth",zr.map.depthTexture.format=R,zr.map.depthTexture.compareFunction=null,zr.map.depthTexture.minFilter=g,zr.map.depthTexture.magFilter=g}else{if(aa.isPointLight)zr.map=new hl(We.x),zr.map.depthTexture=new rn(We.x,x);else zr.map=new ce(We.x,We.y),zr.map.depthTexture=new L(We.x,We.y,x);if(zr.map.depthTexture.name=aa.name+".shadowMap",zr.map.depthTexture.format=R,this.type===ie)zr.map.depthTexture.compareFunction=ra?ue:Se,zr.map.depthTexture.minFilter=y,zr.map.depthTexture.magFilter=y;else zr.map.depthTexture.compareFunction=null,zr.map.depthTexture.minFilter=g,zr.map.depthTexture.magFilter=g}zr.camera.updateProjectionMatrix()}if(zr.map.isWebGLCubeRenderTarget!==!0&&(zr.map.width!==We.x||zr.map.height!==We.y))zr.map.setSize(We.x,We.y);let fa=zr.map.isWebGLCubeRenderTarget?6:zr.getViewportCount();if(aa.isPointLight!==!0)zr.updateMatrices(aa,ur);let Ua=(zr.camera.layers.mask&4294967294)!==0?zr.camera.layers:ur.layers;for(let ya=0;ya<fa;ya++){let ia=zr.getCamera(ya);if(aa.isPointLight){let{camera:pa,matrix:Da}=zr,za=aa.distance||pa.far;if(za!==pa.far)pa.far=za,pa.updateProjectionMatrix();Hs.setFromMatrixPosition(aa.matrixWorld),pa.position.copy(Hs),Kl.copy(pa.position),Kl.add(xg[ya]),pa.up.copy(gg[ya]),pa.lookAt(Kl),pa.updateMatrixWorld(),Da.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Ou.multiplyMatrices(pa.projectionMatrix,pa.matrixWorldInverse),zr._frustum.setFromProjectionMatrix(Ou,pa.coordinateSystem,pa.reversedDepth)}if(zr.map.isWebGLCubeRenderTarget)k.setRenderTarget(zr.map,ya),k.clear();else{if(ya===0)k.setRenderTarget(zr.map),k.clear();let pa=zr.getViewport(ya);It.set(Rt.x*pa.x,Rt.y*pa.y,Rt.x*pa.z,Rt.y*pa.w),Zr.viewport(It)}Oe=zr.getFrustum(ya),Nr(Kn,ur,ia,aa,Ua,this.type)}if(zr.isPointLightShadow!==!0&&this.type===te)Dr(zr,ur);zr.needsUpdate=!1}$n=this.type,Qn.needsUpdate=!1,k.setRenderTarget(yr,Kr,Wr)};function Dr(Br,Kn){let ur=Te.update(Ar);if(br.defines.VSM_SAMPLES!==Br.blurSamples)br.defines.VSM_SAMPLES=Br.blurSamples,fr.defines.VSM_SAMPLES=Br.blurSamples,br.needsUpdate=!0,fr.needsUpdate=!0;if(Br.mapPass===null)Br.mapPass=new ce(We.x,We.y,{format:P,type:b});else if(Br.mapPass.width!==Br.map.width||Br.mapPass.height!==Br.map.height)Br.mapPass.setSize(Br.map.width,Br.map.height);br.uniforms.shadow_pass.value=Br.map.depthTexture,br.uniforms.resolution.value.set(Br.map.width,Br.map.height),br.uniforms.radius.value=Br.radius,k.setRenderTarget(Br.mapPass),k.clear(),k.renderBufferDirect(Kn,null,ur,br,Ar,null),fr.uniforms.shadow_pass.value=Br.mapPass.texture,fr.uniforms.resolution.value.set(Br.map.width,Br.map.height),fr.uniforms.radius.value=Br.radius,k.setRenderTarget(Br.map),k.clear(),k.renderBufferDirect(Kn,null,ur,fr,Ar,null)}function Fr(Br,Kn,ur,yr){let Kr=null,Wr=ur.isPointLight===!0?Br.customDistanceMaterial:Br.customDepthMaterial;if(Wr!==void 0)Kr=Wr;else if(Kr=ur.isPointLight===!0?vr:en,k.localClippingEnabled&&Kn.clipShadows===!0&&Array.isArray(Kn.clippingPlanes)&&Kn.clippingPlanes.length!==0||Kn.displacementMap&&Kn.displacementScale!==0||Kn.alphaMap&&Kn.alphaTest>0||Kn.map&&Kn.alphaTest>0||Kn.alphaToCoverage===!0){let Zr=Kr.uuid,Vn=Kn.uuid,Xr=pr[Zr];if(Xr===void 0)Xr={},pr[Zr]=Xr;let jr=Xr[Vn];if(jr===void 0)jr=Kr.clone(),Xr[Vn]=jr,Kn.addEventListener("dispose",Hr);Kr=jr}if(Kr.visible=Kn.visible,Kr.wireframe=Kn.wireframe,yr===te)Kr.side=Kn.shadowSide!==null?Kn.shadowSide:Kn.side;else Kr.side=Kn.shadowSide!==null?Kn.shadowSide:Rr[Kn.side];if(Kr.alphaMap=Kn.alphaMap,Kr.alphaTest=Kn.alphaToCoverage===!0?0.5:Kn.alphaTest,Kr.map=Kn.map,Kr.clipShadows=Kn.clipShadows,Kr.clippingPlanes=Kn.clippingPlanes,Kr.clipIntersection=Kn.clipIntersection,Kr.displacementMap=Kn.displacementMap,Kr.displacementScale=Kn.displacementScale,Kr.displacementBias=Kn.displacementBias,Kr.wireframeLinewidth=Kn.wireframeLinewidth,Kr.linewidth=Kn.linewidth,ur.isPointLight===!0&&Kr.isMeshDistanceMaterial===!0){let Zr=k.properties.get(Kr);Zr.light=ur}return Kr}function Nr(Br,Kn,ur,yr,Kr,Wr){if(Br.visible===!1)return;if(Br.layers.test(Kr)&&(Br.isMesh||Br.isLine||Br.isPoints)){if((Br.castShadow||Br.receiveShadow&&Wr===te)&&(!Br.frustumCulled||Br.intersectsFrustum(Oe))){Br.modelViewMatrix.multiplyMatrices(ur.matrixWorldInverse,Br.matrixWorld);let Xr=Te.update(Br),jr=Br.material;if(Array.isArray(jr)){let aa=Xr.groups;for(let zr=0,da=aa.length;zr<da;zr++){let ra=aa[zr],fa=jr[ra.materialIndex];if(fa&&fa.visible){let Ua=Fr(Br,fa,yr,Wr);Br.onBeforeShadow(k,Br,Kn,ur,Xr,Ua,ra),k.renderBufferDirect(ur,null,Xr,Ua,Br,ra),Br.onAfterShadow(k,Br,Kn,ur,Xr,Ua,ra)}}}else if(jr.visible){let aa=Fr(Br,jr,yr,Wr);Br.onBeforeShadow(k,Br,Kn,ur,Xr,aa,null),k.renderBufferDirect(ur,null,Xr,aa,Br,null),Br.onAfterShadow(k,Br,Kn,ur,Xr,aa,null)}}}let Vn=Br.children;for(let Xr=0,jr=Vn.length;Xr<jr;Xr++)Nr(Vn[Xr],Kn,ur,yr,Kr,Wr)}function Hr(Br){Br.target.removeEventListener("dispose",Hr);for(let ur in pr){let yr=pr[ur],Kr=Br.target.uuid;if(Kr in yr)yr[Kr].dispose(),delete yr[Kr]}}}function Sg(k,Te){function re(){let Ir=!1,na=new u,la=null,ca=new u(0,0,0,0);return{setMask:function(Aa){if(la!==Aa&&!Ir)k.colorMask(Aa,Aa,Aa,Aa),la=Aa},setLocked:function(Aa){Ir=Aa},setClear:function(Aa,wa,La,ha,Ya){if(Ya===!0)Aa*=ha,wa*=ha,La*=ha;if(na.set(Aa,wa,La,ha),ca.equals(na)===!1)k.clearColor(Aa,wa,La,ha),ca.copy(na)},reset:function(){Ir=!1,la=null,ca.set(-1,0,0,0)}}}function Oe(){let Ir=!1,na=!1,la=null,ca=null,Aa=null;return{setReversed:function(wa){if(na!==wa){let La=Te.get("EXT_clip_control");if(wa)La.clipControlEXT(La.LOWER_LEFT_EXT,La.ZERO_TO_ONE_EXT);else La.clipControlEXT(La.LOWER_LEFT_EXT,La.NEGATIVE_ONE_TO_ONE_EXT);na=wa;let ha=Aa;Aa=null,this.setClear(ha)}},getReversed:function(){return na},setTest:function(wa){if(wa)Jr(k.DEPTH_TEST);else Ta(k.DEPTH_TEST)},setMask:function(wa){if(la!==wa&&!Ir)k.depthMask(wa),la=wa},setFunc:function(wa){if(na)wa=Hn[wa];if(ca!==wa){switch(wa){case An:k.depthFunc(k.NEVER);break;case En:k.depthFunc(k.ALWAYS);break;case Cn:k.depthFunc(k.LESS);break;case zt:k.depthFunc(k.LEQUAL);break;case Rn:k.depthFunc(k.EQUAL);break;case Nn:k.depthFunc(k.GEQUAL);break;case Pn:k.depthFunc(k.GREATER);break;case Ln:k.depthFunc(k.NOTEQUAL);break;default:k.depthFunc(k.LEQUAL)}ca=wa}},setLocked:function(wa){Ir=wa},setClear:function(wa){if(Aa!==wa){if(Aa=wa,na)wa=1-wa;k.clearDepth(wa)}},reset:function(){Ir=!1,la=null,ca=null,Aa=null,na=!1}}}function We(){let Ir=!1,na=null,la=null,ca=null,Aa=null,wa=null,La=null,ha=null,Ya=null;return{setTest:function(Fa){if(!Ir)if(Fa)Jr(k.STENCIL_TEST);else Ta(k.STENCIL_TEST)},setMask:function(Fa){if(na!==Fa&&!Ir)k.stencilMask(Fa),na=Fa},setFunc:function(Fa,Ra,ja){if(la!==Fa||ca!==Ra||Aa!==ja)k.stencilFunc(Fa,Ra,ja),la=Fa,ca=Ra,Aa=ja},setOp:function(Fa,Ra,ja){if(wa!==Fa||La!==Ra||ha!==ja)k.stencilOp(Fa,Ra,ja),wa=Fa,La=Ra,ha=ja},setLocked:function(Fa){Ir=Fa},setClear:function(Fa){if(Ya!==Fa)k.clearStencil(Fa),Ya=Fa},reset:function(){Ir=!1,na=null,la=null,ca=null,Aa=null,wa=null,La=null,ha=null,Ya=null}}}let Rt=new re,It=new Oe,en=new We,vr={},pr=new WeakMap,Sr={},Rr={},br={},fr=new WeakMap,rr=[],Ar=null,Qn=!1,$n=null,Dr=null,Fr=null,Nr=null,Hr=null,Br=null,Kn=null,ur=new s(0,0,0),yr=0,Kr=!1,Wr=null,Zr=null,Vn=null,Xr=null,jr=null,aa=k.getParameter(k.MAX_COMBINED_TEXTURE_IMAGE_UNITS),zr=!1,da=0,ra=k.getParameter(k.VERSION);if(ra.indexOf("WebGL")!==-1)da=parseFloat(/^WebGL (\d)/.exec(ra)[1]),zr=da>=1;else if(ra.indexOf("OpenGL ES")!==-1)da=parseFloat(/^OpenGL ES (\d)/.exec(ra)[1]),zr=da>=2;let fa=null,Ua={},ya=k.getParameter(k.SCISSOR_BOX),ia=k.getParameter(k.VIEWPORT),pa=new u().fromArray(ya),Da=new u().fromArray(ia);function za(Ir,na,la,ca){let Aa=new Uint8Array(4),wa=k.createTexture();k.bindTexture(Ir,wa),k.texParameteri(Ir,k.TEXTURE_MIN_FILTER,k.NEAREST),k.texParameteri(Ir,k.TEXTURE_MAG_FILTER,k.NEAREST);for(let La=0;La<la;La++)if(Ir===k.TEXTURE_3D||Ir===k.TEXTURE_2D_ARRAY)k.texImage3D(na,0,k.RGBA,1,1,ca,0,k.RGBA,k.UNSIGNED_BYTE,Aa);else k.texImage2D(na+La,0,k.RGBA,1,1,0,k.RGBA,k.UNSIGNED_BYTE,Aa);return wa}let Ha={};Ha[k.TEXTURE_2D]=za(k.TEXTURE_2D,k.TEXTURE_2D,1),Ha[k.TEXTURE_CUBE_MAP]=za(k.TEXTURE_CUBE_MAP,k.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ha[k.TEXTURE_2D_ARRAY]=za(k.TEXTURE_2D_ARRAY,k.TEXTURE_2D_ARRAY,1,1),Ha[k.TEXTURE_3D]=za(k.TEXTURE_3D,k.TEXTURE_3D,1,1),Rt.setClear(0,0,0,1),It.setClear(1),en.setClear(0),Jr(k.DEPTH_TEST),It.setFunc(zt),vo(!1),Lo(un),Jr(k.CULL_FACE),Po(I);function Jr(Ir){if(Sr[Ir]!==!0)k.enable(Ir),Sr[Ir]=!0}function Ta(Ir){if(Sr[Ir]!==!1)k.disable(Ir),Sr[Ir]=!1}function Ma(Ir,na){if(Ir===k.FRAMEBUFFER){if(br[k.DRAW_FRAMEBUFFER]===na&&br[k.READ_FRAMEBUFFER]===na)return!1;return k.bindFramebuffer(k.FRAMEBUFFER,na),br[k.DRAW_FRAMEBUFFER]=na,br[k.READ_FRAMEBUFFER]=na,!0}if(br[Ir]===na)return!1;return k.bindFramebuffer(Ir,na),br[Ir]=na,!0}function ba(Ir){if(Ir===k.FRAMEBUFFER)Ir=k.DRAW_FRAMEBUFFER;return br[Ir]||null}function no(Ir,na){let la=rr,ca=!1;if(Ir){if(la=fr.get(na),la===void 0)la=[],fr.set(na,la);let Aa=Ir.textures;if(la.length!==Aa.length||la[0]!==k.COLOR_ATTACHMENT0){for(let wa=0,La=Aa.length;wa<La;wa++)la[wa]=k.COLOR_ATTACHMENT0+wa;la.length=Aa.length,ca=!0}}else if(la[0]!==k.BACK)la[0]=k.BACK,ca=!0;if(ca)k.drawBuffers(la)}function ro(Ir){if(Ar!==Ir)return k.useProgram(Ir),Ar=Ir,!0;return!1}let Mo={[B]:k.FUNC_ADD,[cn]:k.FUNC_SUBTRACT,[dn]:k.FUNC_REVERSE_SUBTRACT};Mo[hn]=k.MIN,Mo[fn]=k.MAX;let _o={[ae]:k.ZERO,[pn]:k.ONE,[mn]:k.SRC_COLOR,[Ke]:k.SRC_ALPHA,[vn]:k.SRC_ALPHA_SATURATE,[yn]:k.DST_COLOR,[xn]:k.DST_ALPHA,[gn]:k.ONE_MINUS_SRC_COLOR,[Ze]:k.ONE_MINUS_SRC_ALPHA,[bn]:k.ONE_MINUS_DST_COLOR,[_n]:k.ONE_MINUS_DST_ALPHA,[Sn]:k.CONSTANT_COLOR,[Tn]:k.ONE_MINUS_CONSTANT_COLOR,[Mn]:k.CONSTANT_ALPHA,[wn]:k.ONE_MINUS_CONSTANT_ALPHA};function Po(Ir,na,la,ca,Aa,wa,La,ha,Ya,Fa){if(Ir===I){if(Qn===!0)Ta(k.BLEND),Qn=!1;return}if(Qn===!1)Jr(k.BLEND),Qn=!0;if(Ir!==ge){if(Ir!==$n||Fa!==Kr){if(Dr!==B||Hr!==B)k.blendEquation(k.FUNC_ADD),Dr=B,Hr=B;if(Fa)switch(Ir){case G:k.blendFuncSeparate(k.ONE,k.ONE_MINUS_SRC_ALPHA,k.ONE,k.ONE_MINUS_SRC_ALPHA);break;case fe:k.blendFunc(k.ONE,k.ONE);break;case pe:k.blendFuncSeparate(k.ZERO,k.ONE_MINUS_SRC_COLOR,k.ZERO,k.ONE);break;case me:k.blendFuncSeparate(k.DST_COLOR,k.ONE_MINUS_SRC_ALPHA,k.ZERO,k.ONE);break;default:t("WebGLState: Invalid blending: ",Ir);break}else switch(Ir){case G:k.blendFuncSeparate(k.SRC_ALPHA,k.ONE_MINUS_SRC_ALPHA,k.ONE,k.ONE_MINUS_SRC_ALPHA);break;case fe:k.blendFuncSeparate(k.SRC_ALPHA,k.ONE,k.ONE,k.ONE);break;case pe:t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case me:t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t("WebGLState: Invalid blending: ",Ir);break}Fr=null,Nr=null,Br=null,Kn=null,ur.set(0,0,0),yr=0,$n=Ir,Kr=Fa}return}if(Aa=Aa||na,wa=wa||la,La=La||ca,na!==Dr||Aa!==Hr)k.blendEquationSeparate(Mo[na],Mo[Aa]),Dr=na,Hr=Aa;if(la!==Fr||ca!==Nr||wa!==Br||La!==Kn)k.blendFuncSeparate(_o[la],_o[ca],_o[wa],_o[La]),Fr=la,Nr=ca,Br=wa,Kn=La;if(ha.equals(ur)===!1||Ya!==yr)k.blendColor(ha.r,ha.g,ha.b,Ya),ur.copy(ha),yr=Ya;$n=Ir,Kr=!1}function Wo(Ir,na){Ir.side===p?Ta(k.CULL_FACE):Jr(k.CULL_FACE);let la=Ir.side===m;if(na)la=!la;vo(la),Ir.blending===G&&Ir.transparent===!1?Po(I):Po(Ir.blending,Ir.blendEquation,Ir.blendSrc,Ir.blendDst,Ir.blendEquationAlpha,Ir.blendSrcAlpha,Ir.blendDstAlpha,Ir.blendColor,Ir.blendAlpha,Ir.premultipliedAlpha),It.setFunc(Ir.depthFunc),It.setTest(Ir.depthTest),It.setMask(Ir.depthWrite),Rt.setMask(Ir.colorWrite);let ca=Ir.stencilWrite;if(en.setTest(ca),ca)en.setMask(Ir.stencilWriteMask),en.setFunc(Ir.stencilFunc,Ir.stencilRef,Ir.stencilFuncMask),en.setOp(Ir.stencilFail,Ir.stencilZFail,Ir.stencilZPass);No(Ir.polygonOffset,Ir.polygonOffsetFactor,Ir.polygonOffsetUnits),Ir.alphaToCoverage===!0?Jr(k.SAMPLE_ALPHA_TO_COVERAGE):Ta(k.SAMPLE_ALPHA_TO_COVERAGE)}function vo(Ir){if(Wr!==Ir){if(Ir)k.frontFace(k.CW);else k.frontFace(k.CCW);Wr=Ir}}function Lo(Ir){if(Ir!==jn){if(Jr(k.CULL_FACE),Ir!==Zr)if(Ir===un)k.cullFace(k.BACK);else if(Ir===Jn)k.cullFace(k.FRONT);else k.cullFace(k.FRONT_AND_BACK)}else Ta(k.CULL_FACE);Zr=Ir}function Xo(Ir){if(Ir!==Vn){if(zr)k.lineWidth(Ir);Vn=Ir}}function No(Ir,na,la){if(Ir){if(Jr(k.POLYGON_OFFSET_FILL),Xr!==na||jr!==la){if(Xr=na,jr=la,It.getReversed())na=-na,la=-la;k.polygonOffset(na,la)}}else Ta(k.POLYGON_OFFSET_FILL)}function $o(Ir){if(Ir)Jr(k.SCISSOR_TEST);else Ta(k.SCISSOR_TEST)}function Gr(Ir){if(Ir===void 0)Ir=k.TEXTURE0+aa-1;if(fa!==Ir)k.activeTexture(Ir),fa=Ir}function pi(Ir,na,la){if(la===void 0)if(fa===null)la=k.TEXTURE0+aa-1;else la=fa;let ca=Ua[la];if(ca===void 0)ca={type:void 0,texture:void 0},Ua[la]=ca;if(ca.type!==Ir||ca.texture!==na){if(fa!==la)k.activeTexture(la),fa=la;k.bindTexture(Ir,na||Ha[Ir]),ca.type=Ir,ca.texture=na}}function uo(){let Ir=Ua[fa];if(Ir!==void 0&&Ir.type!==void 0)k.bindTexture(Ir.type,null),Ir.type=void 0,Ir.texture=void 0}function ko(){try{k.compressedTexImage2D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function va(){try{k.compressedTexImage3D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function mo(){try{k.texSubImage2D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function Va(){try{k.texSubImage3D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function Xa(){try{k.compressedTexSubImage2D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function qo(){try{k.compressedTexSubImage3D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function Cr(){try{k.texStorage2D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function mr(){try{k.texStorage3D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function qr(){try{k.texImage2D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function ua(){try{k.texImage3D(...arguments)}catch(Ir){t("WebGLState:",Ir)}}function sa(Ir){if(Rr[Ir]!==void 0)return Rr[Ir];else return k.getParameter(Ir)}function ma(Ir,na){if(Rr[Ir]!==na)k.pixelStorei(Ir,na),Rr[Ir]=na}function ga(Ir){if(pa.equals(Ir)===!1)k.scissor(Ir.x,Ir.y,Ir.z,Ir.w),pa.copy(Ir)}function ea(Ir){if(Da.equals(Ir)===!1)k.viewport(Ir.x,Ir.y,Ir.z,Ir.w),Da.copy(Ir)}function oa(Ir,na){let la=pr.get(na);if(la===void 0)la=new WeakMap,pr.set(na,la);let ca=la.get(Ir);if(ca===void 0)ca=k.getUniformBlockIndex(na,Ir.name),k.uniformBlockBinding(na,ca,ca),la.set(Ir,ca)}function xa(Ir,na,la){let Aa=pr.get(na).get(Ir);if(vr[Aa]!==la)k.bindBufferBase(k.UNIFORM_BUFFER,Aa,la),vr[Aa]=la}function ka(){k.disable(k.BLEND),k.disable(k.CULL_FACE),k.disable(k.DEPTH_TEST),k.disable(k.POLYGON_OFFSET_FILL),k.disable(k.SCISSOR_TEST),k.disable(k.STENCIL_TEST),k.disable(k.SAMPLE_ALPHA_TO_COVERAGE),k.blendEquation(k.FUNC_ADD),k.blendFunc(k.ONE,k.ZERO),k.blendFuncSeparate(k.ONE,k.ZERO,k.ONE,k.ZERO),k.blendColor(0,0,0,0),k.colorMask(!0,!0,!0,!0),k.clearColor(0,0,0,0),k.depthMask(!0),k.depthFunc(k.LESS),It.setReversed(!1),k.clearDepth(1),k.stencilMask(4294967295),k.stencilFunc(k.ALWAYS,0,4294967295),k.stencilOp(k.KEEP,k.KEEP,k.KEEP),k.clearStencil(0),k.cullFace(k.BACK),k.frontFace(k.CCW),k.polygonOffset(0,0),k.activeTexture(k.TEXTURE0),k.bindFramebuffer(k.FRAMEBUFFER,null),k.bindFramebuffer(k.DRAW_FRAMEBUFFER,null),k.bindFramebuffer(k.READ_FRAMEBUFFER,null),k.useProgram(null),k.lineWidth(1),k.scissor(0,0,k.canvas.width,k.canvas.height),k.viewport(0,0,k.canvas.width,k.canvas.height),k.pixelStorei(k.PACK_ALIGNMENT,4),k.pixelStorei(k.UNPACK_ALIGNMENT,4),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,!1),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),k.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,k.BROWSER_DEFAULT_WEBGL),k.pixelStorei(k.PACK_ROW_LENGTH,0),k.pixelStorei(k.PACK_SKIP_PIXELS,0),k.pixelStorei(k.PACK_SKIP_ROWS,0),k.pixelStorei(k.UNPACK_ROW_LENGTH,0),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,0),k.pixelStorei(k.UNPACK_SKIP_PIXELS,0),k.pixelStorei(k.UNPACK_SKIP_ROWS,0),k.pixelStorei(k.UNPACK_SKIP_IMAGES,0),Sr={},Rr={},fa=null,Ua={},br={},vr={},fr=new WeakMap,rr=[],Ar=null,Qn=!1,$n=null,Dr=null,Fr=null,Nr=null,Hr=null,Br=null,Kn=null,ur=new s(0,0,0),yr=0,Kr=!1,Wr=null,Zr=null,Vn=null,Xr=null,jr=null,pa.set(0,0,k.canvas.width,k.canvas.height),Da.set(0,0,k.canvas.width,k.canvas.height),Rt.reset(),It.reset(),en.reset()}return{buffers:{color:Rt,depth:It,stencil:en},enable:Jr,disable:Ta,bindFramebuffer:Ma,getBoundFramebuffer:ba,drawBuffers:no,useProgram:ro,setBlending:Po,setMaterial:Wo,setFlipSided:vo,setCullFace:Lo,setLineWidth:Xo,setPolygonOffset:No,setScissorTest:$o,activeTexture:Gr,bindTexture:pi,unbindTexture:uo,compressedTexImage2D:ko,compressedTexImage3D:va,texImage2D:qr,texImage3D:ua,pixelStorei:ma,getParameter:sa,updateUBOMapping:oa,uniformBlockBinding:xa,texStorage2D:Cr,texStorage3D:mr,texSubImage2D:mo,texSubImage3D:Va,compressedTexSubImage2D:Xa,compressedTexSubImage3D:qo,scissor:ga,viewport:ea,reset:ka}}function vg(k,Te,re,Oe,We,Rt,It){let en=Te.has("WEBGL_multisampled_render_to_texture")?Te.get("WEBGL_multisampled_render_to_texture"):null,vr=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),pr=new n,Sr=new WeakMap,Rr=new Set,br,fr=new WeakMap,rr=new Set,Ar=new FinalizationRegistry((Cr)=>rr.delete(Cr)),Qn=!1;try{Qn=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Cr){}function $n(Cr,mr){return Qn?new OffscreenCanvas(Cr,mr):ir("canvas")}function Dr(Cr,mr,qr){let ua=1,sa=qo(Cr);if(sa.width>qr||sa.height>qr)ua=qr/Math.max(sa.width,sa.height);if(ua<1)if(typeof HTMLImageElement<"u"&&Cr instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Cr instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Cr instanceof ImageBitmap||typeof VideoFrame<"u"&&Cr instanceof VideoFrame){let ma=Math.floor(ua*sa.width),ga=Math.floor(ua*sa.height);if(br===void 0)br=$n(ma,ga);let ea=mr?$n(ma,ga):br;return ea.width=ma,ea.height=ga,ea.getContext("2d").drawImage(Cr,0,0,ma,ga),r("WebGLRenderer: Texture has been resized from ("+sa.width+"x"+sa.height+") to ("+ma+"x"+ga+")."),ea}else{if("data"in Cr)r("WebGLRenderer: Image in DataTexture is too big ("+sa.width+"x"+sa.height+").");return Cr}return Cr}function Fr(Cr){if(Cr.type===f&&(Te.has("OES_texture_float_linear")===!1||Te.has("EXT_color_buffer_float")===!1))return!1;return Cr.generateMipmaps}function Nr(Cr){k.generateMipmap(Cr)}function Hr(Cr){if(Cr.isWebGLCubeRenderTarget)return k.TEXTURE_CUBE_MAP;if(Cr.isWebGL3DRenderTarget)return k.TEXTURE_3D;if(Cr.isWebGLArrayRenderTarget||Cr.isCompressedArrayTexture)return k.TEXTURE_2D_ARRAY;return k.TEXTURE_2D}function Br(Cr,mr,qr,ua,sa,ma=!1){if(Cr!==null){if(k[Cr]!==void 0)return k[Cr];r("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Cr+"'")}let ga;if(ua){if(ga=Te.get("EXT_texture_norm16"),!ga)r("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let ea=mr;if(mr===k.RED){if(qr===k.FLOAT)ea=k.R32F;if(qr===k.HALF_FLOAT)ea=k.R16F;if(qr===k.UNSIGNED_BYTE)ea=k.R8;if(qr===k.UNSIGNED_SHORT&&ga)ea=ga.R16_EXT;if(qr===k.SHORT&&ga)ea=ga.R16_SNORM_EXT}if(mr===k.RED_INTEGER){if(qr===k.UNSIGNED_BYTE)ea=k.R8UI;if(qr===k.UNSIGNED_SHORT)ea=k.R16UI;if(qr===k.UNSIGNED_INT)ea=k.R32UI;if(qr===k.BYTE)ea=k.R8I;if(qr===k.SHORT)ea=k.R16I;if(qr===k.INT)ea=k.R32I}if(mr===k.RG){if(qr===k.FLOAT)ea=k.RG32F;if(qr===k.HALF_FLOAT)ea=k.RG16F;if(qr===k.UNSIGNED_BYTE)ea=k.RG8;if(qr===k.UNSIGNED_SHORT&&ga)ea=ga.RG16_EXT;if(qr===k.SHORT&&ga)ea=ga.RG16_SNORM_EXT}if(mr===k.RG_INTEGER){if(qr===k.UNSIGNED_BYTE)ea=k.RG8UI;if(qr===k.UNSIGNED_SHORT)ea=k.RG16UI;if(qr===k.UNSIGNED_INT)ea=k.RG32UI;if(qr===k.BYTE)ea=k.RG8I;if(qr===k.SHORT)ea=k.RG16I;if(qr===k.INT)ea=k.RG32I}if(mr===k.RGB_INTEGER){if(qr===k.UNSIGNED_BYTE)ea=k.RGB8UI;if(qr===k.UNSIGNED_SHORT)ea=k.RGB16UI;if(qr===k.UNSIGNED_INT)ea=k.RGB32UI;if(qr===k.BYTE)ea=k.RGB8I;if(qr===k.SHORT)ea=k.RGB16I;if(qr===k.INT)ea=k.RGB32I}if(mr===k.RGBA_INTEGER){if(qr===k.UNSIGNED_BYTE)ea=k.RGBA8UI;if(qr===k.UNSIGNED_SHORT)ea=k.RGBA16UI;if(qr===k.UNSIGNED_INT)ea=k.RGBA32UI;if(qr===k.BYTE)ea=k.RGBA8I;if(qr===k.SHORT)ea=k.RGBA16I;if(qr===k.INT)ea=k.RGBA32I}if(mr===k.RGB){if(qr===k.UNSIGNED_SHORT&&ga)ea=ga.RGB16_EXT;if(qr===k.SHORT&&ga)ea=ga.RGB16_SNORM_EXT;if(qr===k.UNSIGNED_INT_5_9_9_9_REV)ea=k.RGB9_E5;if(qr===k.UNSIGNED_INT_10F_11F_11F_REV)ea=k.R11F_G11F_B10F}if(mr===k.RGBA){let oa=ma?Jt:a.getTransfer(sa);if(qr===k.FLOAT)ea=k.RGBA32F;if(qr===k.HALF_FLOAT)ea=k.RGBA16F;if(qr===k.UNSIGNED_BYTE)ea=oa===i?k.SRGB8_ALPHA8:k.RGBA8;if(qr===k.UNSIGNED_SHORT&&ga)ea=ga.RGBA16_EXT;if(qr===k.SHORT&&ga)ea=ga.RGBA16_SNORM_EXT;if(qr===k.UNSIGNED_SHORT_4_4_4_4)ea=k.RGBA4;if(qr===k.UNSIGNED_SHORT_5_5_5_1)ea=k.RGB5_A1}if(ea===k.R16F||ea===k.R32F||ea===k.RG16F||ea===k.RG32F||ea===k.RGBA16F||ea===k.RGBA32F)Te.get("EXT_color_buffer_float");return ea}function Kn(Cr,mr){let qr;if(Cr){if(mr===null||mr===x||mr===F)qr=k.DEPTH24_STENCIL8;else if(mr===f)qr=k.DEPTH32F_STENCIL8;else if(mr===K)qr=k.DEPTH24_STENCIL8,r("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(mr===null||mr===x||mr===F)qr=k.DEPTH_COMPONENT24;else if(mr===f)qr=k.DEPTH_COMPONENT32F;else if(mr===K)qr=k.DEPTH_COMPONENT16;return qr}function ur(Cr,mr){if(Fr(Cr)===!0||Cr.isFramebufferTexture&&Cr.minFilter!==g&&Cr.minFilter!==y)return Math.log2(Math.max(mr.width,mr.height))+1;else if(Cr.mipmaps.length>0)return Cr.mipmaps.length;else if(Cr.isCompressedTexture&&Array.isArray(Cr.image))return mr.mipmaps.length;else return 1}function yr(Cr){let mr=new WeakRef(Cr);Oe.get(Cr).__ref=mr,rr.add(mr),Ar.register(Cr,mr,mr)}function Kr(Cr){let mr=Oe.get(Cr).__ref;if(mr===void 0)return;rr.delete(mr),Ar.unregister(mr)}function Wr(Cr){Vn(Cr.target)}function Zr(Cr){Xr(Cr.target)}function Vn(Cr){if(Cr.removeEventListener("dispose",Wr),Kr(Cr),aa(Cr),Cr.isVideoTexture)Sr.delete(Cr);if(Cr.isHTMLTexture)Rr.delete(Cr)}function Xr(Cr){Cr.removeEventListener("dispose",Zr),Kr(Cr),da(Cr)}function jr(){for(let Cr of rr){let mr=Cr.deref();if(mr===void 0)continue;if(mr.isRenderTarget===!0)Xr(mr);else Vn(mr)}rr.clear(),Rr.clear()}function aa(Cr){let mr=Oe.get(Cr);if(mr.__webglInit===void 0)return;let qr=Cr.source,ua=fr.get(qr);if(ua){let sa=ua[mr.__cacheKey];if(sa.usedTimes--,sa.usedTimes===0)zr(Cr);if(Object.keys(ua).length===0)fr.delete(qr)}Oe.remove(Cr)}function zr(Cr){let mr=Oe.get(Cr);k.deleteTexture(mr.__webglTexture);let qr=Cr.source,ua=fr.get(qr);delete ua[mr.__cacheKey],It.memory.textures--}function da(Cr){let mr=Oe.get(Cr);if(mr.__depthDisposeCallback)mr.__depthDisposeCallback();let qr=Cr.depthTexture;if(qr&&qr.renderTarget===Cr)Vn(qr);if(Cr.isWebGLCubeRenderTarget)for(let sa=0;sa<6;sa++){if(Array.isArray(mr.__webglFramebuffer[sa]))for(let ma=0;ma<mr.__webglFramebuffer[sa].length;ma++)k.deleteFramebuffer(mr.__webglFramebuffer[sa][ma]);else k.deleteFramebuffer(mr.__webglFramebuffer[sa]);if(mr.__webglDepthbuffer)k.deleteRenderbuffer(mr.__webglDepthbuffer[sa])}else{if(Array.isArray(mr.__webglFramebuffer))for(let sa=0;sa<mr.__webglFramebuffer.length;sa++)k.deleteFramebuffer(mr.__webglFramebuffer[sa]);else k.deleteFramebuffer(mr.__webglFramebuffer);if(mr.__webglDepthbuffer)k.deleteRenderbuffer(mr.__webglDepthbuffer);if(mr.__webglMultisampledFramebuffer)k.deleteFramebuffer(mr.__webglMultisampledFramebuffer);if(mr.__webglColorRenderbuffer){for(let sa=0;sa<mr.__webglColorRenderbuffer.length;sa++)if(mr.__webglColorRenderbuffer[sa])k.deleteRenderbuffer(mr.__webglColorRenderbuffer[sa])}if(mr.__webglDepthRenderbuffer)k.deleteRenderbuffer(mr.__webglDepthRenderbuffer)}let ua=Cr.textures;for(let sa=0,ma=ua.length;sa<ma;sa++){let ga=Oe.get(ua[sa]);if(ga.__webglTexture)k.deleteTexture(ga.__webglTexture),It.memory.textures--;Oe.remove(ua[sa])}Oe.remove(Cr)}let ra=0;function fa(){ra=0}function Ua(){return ra}function ya(Cr){ra=Cr}function ia(){let Cr=ra;if(Cr>=We.maxTextures)r("WebGLTextures: Trying to use "+(Cr+1)+" texture units while this GPU supports only "+We.maxTextures);return ra+=1,Cr}function pa(Cr){let mr=[];return mr.push(Cr.wrapS),mr.push(Cr.wrapT),mr.push(Cr.wrapR||0),mr.push(Cr.magFilter),mr.push(Cr.minFilter),mr.push(Cr.anisotropy),mr.push(Cr.internalFormat),mr.push(Cr.format),mr.push(Cr.type),mr.push(Cr.generateMipmaps),mr.push(Cr.mipmapsAutoUpdate),mr.push(Cr.premultiplyAlpha),mr.push(Cr.flipY),mr.push(Cr.unpackAlignment),mr.push(Cr.colorSpace),mr.join()}function Da(Cr,mr){let qr=Oe.get(Cr);if(Cr.isVideoTexture)Va(Cr);if(Cr.isRenderTargetTexture===!1&&Cr.isExternalTexture!==!0&&Cr.version>0&&qr.__version!==Cr.version){let ua=Cr.image;if(ua===null)r("WebGLRenderer: Texture marked for update but no image data found.");else if(ua.complete===!1)r("WebGLRenderer: Texture marked for update but image is incomplete");else{Po(qr,Cr,mr);return}}else if(Cr.isExternalTexture)qr.__webglTexture=Cr.sourceTexture?Cr.sourceTexture:null;re.bindTexture(k.TEXTURE_2D,qr.__webglTexture,k.TEXTURE0+mr)}function za(Cr,mr){let qr=Oe.get(Cr);if(Cr.isRenderTargetTexture===!1&&Cr.version>0&&qr.__version!==Cr.version){Po(qr,Cr,mr);return}else if(Cr.isExternalTexture)qr.__webglTexture=Cr.sourceTexture?Cr.sourceTexture:null;re.bindTexture(k.TEXTURE_2D_ARRAY,qr.__webglTexture,k.TEXTURE0+mr)}function Ha(Cr,mr){let qr=Oe.get(Cr);if(Cr.isRenderTargetTexture===!1&&Cr.version>0&&qr.__version!==Cr.version){Po(qr,Cr,mr);return}re.bindTexture(k.TEXTURE_3D,qr.__webglTexture,k.TEXTURE0+mr)}function Jr(Cr,mr){let qr=Oe.get(Cr);if(Cr.version>0&&qr.__version!==Cr.version){Wo(qr,Cr,mr);return}re.bindTexture(k.TEXTURE_CUBE_MAP,qr.__webglTexture,k.TEXTURE0+mr)}let Ta={[Ae]:k.REPEAT,[oe]:k.CLAMP_TO_EDGE,[je]:k.MIRRORED_REPEAT},Ma={[g]:k.NEAREST,[Ee]:k.NEAREST_MIPMAP_NEAREST,[xe]:k.NEAREST_MIPMAP_LINEAR,[y]:k.LINEAR,[Vt]:k.LINEAR_MIPMAP_NEAREST,[z]:k.LINEAR_MIPMAP_LINEAR},ba={[kn]:k.NEVER,[Qt]:k.ALWAYS,[Ct]:k.LESS,[Se]:k.LEQUAL,[Gn]:k.EQUAL,[ue]:k.GEQUAL,[He]:k.GREATER,[zn]:k.NOTEQUAL};function no(Cr,mr){let{magFilter:qr,minFilter:ua}=mr;if(mr.type===f&&mr.format!==R&&mr.format!==M&&Te.has("OES_texture_float_linear")===!1){if(qr!==g||ua!==g&&ua!==Ee)h("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");qr=g,ua=ua!==g&&ua!==y&&mr.mipmaps.length>0?Ee:g}if(k.texParameteri(Cr,k.TEXTURE_WRAP_S,Ta[mr.wrapS]),k.texParameteri(Cr,k.TEXTURE_WRAP_T,Ta[mr.wrapT]),Cr===k.TEXTURE_3D||Cr===k.TEXTURE_2D_ARRAY)k.texParameteri(Cr,k.TEXTURE_WRAP_R,Ta[mr.wrapR]);if(k.texParameteri(Cr,k.TEXTURE_MAG_FILTER,Ma[qr]),k.texParameteri(Cr,k.TEXTURE_MIN_FILTER,Ma[ua]),mr.compareFunction)k.texParameteri(Cr,k.TEXTURE_COMPARE_MODE,k.COMPARE_REF_TO_TEXTURE),k.texParameteri(Cr,k.TEXTURE_COMPARE_FUNC,ba[mr.compareFunction]);if(Te.has("EXT_texture_filter_anisotropic")===!0){if(mr.magFilter===g)return;if(mr.minFilter!==xe&&mr.minFilter!==z)return;if(mr.type===f&&Te.has("OES_texture_float_linear")===!1)return;if(mr.anisotropy>1||Oe.get(mr).__currentAnisotropy){let sa=Te.get("EXT_texture_filter_anisotropic");k.texParameterf(Cr,sa.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(mr.anisotropy,We.getMaxAnisotropy())),Oe.get(mr).__currentAnisotropy=mr.anisotropy}}}function ro(Cr,mr){let qr=!1;if(Cr.__webglInit===void 0)Cr.__webglInit=!0,mr.addEventListener("dispose",Wr),yr(mr);let ua=mr.source,sa=fr.get(ua);if(sa===void 0)sa={},fr.set(ua,sa);let ma=pa(mr);if(ma!==Cr.__cacheKey){if(sa[ma]===void 0)sa[ma]={texture:k.createTexture(),usedTimes:0},It.memory.textures++,qr=!0;sa[ma].usedTimes++;let ga=sa[Cr.__cacheKey];if(ga!==void 0){if(sa[Cr.__cacheKey].usedTimes--,ga.usedTimes===0)zr(mr)}Cr.__cacheKey=ma,Cr.__webglTexture=sa[ma].texture}return qr}function Mo(Cr,mr,qr){return Math.floor(Math.floor(Cr/qr)/mr)}function _o(Cr,mr,qr,ua){let ma=Cr.updateRanges;if(ma.length===0)re.texSubImage2D(k.TEXTURE_2D,0,0,0,mr.width,mr.height,qr,ua,mr.data);else{ma.sort((ka,Ir)=>ka.start-Ir.start);let ga=0;for(let ka=1;ka<ma.length;ka++){let Ir=ma[ga],na=ma[ka],la=Ir.start+Ir.count,ca=Mo(na.start,mr.width,4),Aa=Mo(Ir.start,mr.width,4);if(na.start<=la+1&&ca===Aa&&Mo(na.start+na.count-1,mr.width,4)===ca)Ir.count=Math.max(Ir.count,na.start+na.count-Ir.start);else++ga,ma[ga]=na}ma.length=ga+1;let ea=re.getParameter(k.UNPACK_ROW_LENGTH),oa=re.getParameter(k.UNPACK_SKIP_PIXELS),xa=re.getParameter(k.UNPACK_SKIP_ROWS);re.pixelStorei(k.UNPACK_ROW_LENGTH,mr.width);for(let ka=0,Ir=ma.length;ka<Ir;ka++){let na=ma[ka],la=Math.floor(na.start/4),ca=Math.ceil(na.count/4),Aa=la%mr.width,wa=Math.floor(la/mr.width),La=ca,ha=1;re.pixelStorei(k.UNPACK_SKIP_PIXELS,Aa),re.pixelStorei(k.UNPACK_SKIP_ROWS,wa),re.texSubImage2D(k.TEXTURE_2D,0,Aa,wa,La,1,qr,ua,mr.data)}Cr.clearUpdateRanges(),re.pixelStorei(k.UNPACK_ROW_LENGTH,ea),re.pixelStorei(k.UNPACK_SKIP_PIXELS,oa),re.pixelStorei(k.UNPACK_SKIP_ROWS,xa)}}function Po(Cr,mr,qr){let ua=k.TEXTURE_2D;if(mr.isDataArrayTexture||mr.isCompressedArrayTexture)ua=k.TEXTURE_2D_ARRAY;if(mr.isData3DTexture)ua=k.TEXTURE_3D;let sa=ro(Cr,mr),ma=mr.source;re.bindTexture(ua,Cr.__webglTexture,k.TEXTURE0+qr);let ga=Oe.get(ma);if(ma.version!==ga.__version||sa===!0){if(re.activeTexture(k.TEXTURE0+qr),(typeof ImageBitmap<"u"&&mr.image instanceof ImageBitmap)===!1){let ha=a.getPrimaries(a.workingColorSpace),Ya=mr.colorSpace===Z?null:a.getPrimaries(mr.colorSpace),Fa=mr.colorSpace===Z||ha===Ya?k.NONE:k.BROWSER_DEFAULT_WEBGL;re.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,mr.flipY),re.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mr.premultiplyAlpha),re.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fa)}re.pixelStorei(k.UNPACK_ALIGNMENT,mr.unpackAlignment);let oa=Dr(mr.image,!1,We.maxTextureSize);oa=Xa(mr,oa);let xa=Rt.convert(mr.format,mr.colorSpace),ka=Rt.convert(mr.type),Ir=Br(mr.internalFormat,xa,ka,mr.normalized,mr.colorSpace,mr.isVideoTexture);no(ua,mr);let na,la=mr.mipmaps,ca=mr.isVideoTexture!==!0,Aa=ga.__version===void 0||sa===!0,wa=ma.dataReady,La=ur(mr,oa);if(mr.isDepthTexture){if(Ir=Kn(mr.format===M,mr.type),Aa)if(ca)re.texStorage2D(k.TEXTURE_2D,1,Ir,oa.width,oa.height);else re.texImage2D(k.TEXTURE_2D,0,Ir,oa.width,oa.height,0,xa,ka,null)}else if(mr.isDataTexture)if(la.length>0){if(ca&&Aa)re.texStorage2D(k.TEXTURE_2D,La,Ir,la[0].width,la[0].height);for(let ha=0,Ya=la.length;ha<Ya;ha++)if(na=la[ha],ca){if(wa)re.texSubImage2D(k.TEXTURE_2D,ha,0,0,na.width,na.height,xa,ka,na.data)}else re.texImage2D(k.TEXTURE_2D,ha,Ir,na.width,na.height,0,xa,ka,na.data);mr.generateMipmaps=!1}else if(ca){if(Aa)re.texStorage2D(k.TEXTURE_2D,La,Ir,oa.width,oa.height);if(wa)_o(mr,oa,xa,ka)}else re.texImage2D(k.TEXTURE_2D,0,Ir,oa.width,oa.height,0,xa,ka,oa.data);else if(mr.isCompressedTexture)if(mr.isCompressedArrayTexture){if(ca&&Aa)re.texStorage3D(k.TEXTURE_2D_ARRAY,La,Ir,la[0].width,la[0].height,oa.depth);for(let ha=0,Ya=la.length;ha<Ya;ha++)if(na=la[ha],mr.format!==E)if(xa!==null)if(ca){if(wa)if(mr.layerUpdates.size>0){let Fa=kt(na.width,na.height,mr.format,mr.type);for(let Ra of mr.layerUpdates){let ja=na.data.subarray(Ra*Fa/na.data.BYTES_PER_ELEMENT,(Ra+1)*Fa/na.data.BYTES_PER_ELEMENT);re.compressedTexSubImage3D(k.TEXTURE_2D_ARRAY,ha,0,0,Ra,na.width,na.height,1,xa,ja)}}else re.compressedTexSubImage3D(k.TEXTURE_2D_ARRAY,ha,0,0,0,na.width,na.height,oa.depth,xa,na.data)}else re.compressedTexImage3D(k.TEXTURE_2D_ARRAY,ha,Ir,na.width,na.height,oa.depth,0,na.data,0,0);else r("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ca){if(wa)re.texSubImage3D(k.TEXTURE_2D_ARRAY,ha,0,0,0,na.width,na.height,oa.depth,xa,ka,na.data)}else re.texImage3D(k.TEXTURE_2D_ARRAY,ha,Ir,na.width,na.height,oa.depth,0,xa,ka,na.data);if(mr.layerUpdates.size>0)mr.clearLayerUpdates()}else{if(ca&&Aa)re.texStorage2D(k.TEXTURE_2D,La,Ir,la[0].width,la[0].height);for(let ha=0,Ya=la.length;ha<Ya;ha++)if(na=la[ha],mr.format!==E)if(xa!==null)if(ca){if(wa)re.compressedTexSubImage2D(k.TEXTURE_2D,ha,0,0,na.width,na.height,xa,na.data)}else re.compressedTexImage2D(k.TEXTURE_2D,ha,Ir,na.width,na.height,0,na.data);else r("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ca){if(wa)re.texSubImage2D(k.TEXTURE_2D,ha,0,0,na.width,na.height,xa,ka,na.data)}else re.texImage2D(k.TEXTURE_2D,ha,Ir,na.width,na.height,0,xa,ka,na.data)}else if(mr.isDataArrayTexture)if(ca){if(Aa)re.texStorage3D(k.TEXTURE_2D_ARRAY,La,Ir,oa.width,oa.height,oa.depth);if(wa)if(mr.layerUpdates.size>0){let ha=kt(oa.width,oa.height,mr.format,mr.type);for(let Ya of mr.layerUpdates){let Fa=oa.data.subarray(Ya*ha/oa.data.BYTES_PER_ELEMENT,(Ya+1)*ha/oa.data.BYTES_PER_ELEMENT);re.texSubImage3D(k.TEXTURE_2D_ARRAY,0,0,0,Ya,oa.width,oa.height,1,xa,ka,Fa)}mr.clearLayerUpdates()}else re.texSubImage3D(k.TEXTURE_2D_ARRAY,0,0,0,0,oa.width,oa.height,oa.depth,xa,ka,oa.data)}else re.texImage3D(k.TEXTURE_2D_ARRAY,0,Ir,oa.width,oa.height,oa.depth,0,xa,ka,oa.data);else if(mr.isData3DTexture)if(ca){if(Aa)re.texStorage3D(k.TEXTURE_3D,La,Ir,oa.width,oa.height,oa.depth);if(wa)re.texSubImage3D(k.TEXTURE_3D,0,0,0,0,oa.width,oa.height,oa.depth,xa,ka,oa.data)}else re.texImage3D(k.TEXTURE_3D,0,Ir,oa.width,oa.height,oa.depth,0,xa,ka,oa.data);else if(mr.isFramebufferTexture){if(Aa)if(ca)re.texStorage2D(k.TEXTURE_2D,La,Ir,oa.width,oa.height);else{let ha=oa.width,Ya=oa.height;for(let Fa=0;Fa<La;Fa++)re.texImage2D(k.TEXTURE_2D,Fa,Ir,ha,Ya,0,xa,ka,null),ha>>=1,Ya>>=1}}else if(mr.isHTMLTexture){if(typeof k.texElementSubImage2D==="function"){let ha=k.canvas;if(ha.getAttribute("content")!=="drawable")ha.setAttribute("content","drawable");if(!oa.hasAttribute("drawable"))oa.setAttribute("drawable","");if(oa.parentNode!==ha){ha.appendChild(oa),Rr.add(mr),ha.onpaint=(ja)=>{let yo=ja.changedElements;for(let si of Rr)if(yo.includes(si.image))si.needsUpdate=!0},ha.requestPaint();return}let Ya;try{Ya=ha.getElementImageDefaultSize(oa)}catch(ja){if(ja.name!=="InvalidStateError")throw ja;ha.requestPaint();return}let Fa=Math.ceil(Ya.width),Ra=Math.ceil(Ya.height);if(Fa===0||Ra===0)return;if(Aa||Cr.__width!==Fa||Cr.__height!==Ra)re.texImage2D(k.TEXTURE_2D,0,k.RGBA8,Fa,Ra,0,k.RGBA,k.UNSIGNED_BYTE,null),Cr.__width=Fa,Cr.__height=Ra;k.texElementSubImage2D(k.TEXTURE_2D,0,0,0,oa,{width:Fa,height:Ra}),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MIN_FILTER,k.LINEAR),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_S,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE)}}else if(la.length>0){if(ca&&Aa){let ha=qo(la[0]);re.texStorage2D(k.TEXTURE_2D,La,Ir,ha.width,ha.height)}for(let ha=0,Ya=la.length;ha<Ya;ha++)if(na=la[ha],ca){if(wa)re.texSubImage2D(k.TEXTURE_2D,ha,0,0,xa,ka,na)}else re.texImage2D(k.TEXTURE_2D,ha,Ir,xa,ka,na);mr.generateMipmaps=!1}else if(ca){if(Aa){let ha=qo(oa);re.texStorage2D(k.TEXTURE_2D,La,Ir,ha.width,ha.height)}if(wa)re.texSubImage2D(k.TEXTURE_2D,0,0,0,xa,ka,oa)}else re.texImage2D(k.TEXTURE_2D,0,Ir,xa,ka,oa);if(Fr(mr)&&mr.mipmapsAutoUpdate===!0)Nr(ua);if(ga.__version=ma.version,mr.onUpdate)mr.onUpdate(mr)}Cr.__version=mr.version}function Wo(Cr,mr,qr){if(mr.image.length!==6)return;let ua=ro(Cr,mr),sa=mr.source;re.bindTexture(k.TEXTURE_CUBE_MAP,Cr.__webglTexture,k.TEXTURE0+qr);let ma=Oe.get(sa);if(sa.version!==ma.__version||ua===!0){re.activeTexture(k.TEXTURE0+qr);let ga=a.getPrimaries(a.workingColorSpace),ea=mr.colorSpace===Z?null:a.getPrimaries(mr.colorSpace),oa=mr.colorSpace===Z||ga===ea?k.NONE:k.BROWSER_DEFAULT_WEBGL;re.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,mr.flipY),re.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mr.premultiplyAlpha),re.pixelStorei(k.UNPACK_ALIGNMENT,mr.unpackAlignment),re.pixelStorei(k.UNPACK_COLORSPACE_CONVERSION_WEBGL,oa);let xa=mr.isCompressedTexture||mr.image[0].isCompressedTexture,ka=mr.image[0]&&mr.image[0].isDataTexture,Ir=[];for(let Ra=0;Ra<6;Ra++){if(!xa&&!ka)Ir[Ra]=Dr(mr.image[Ra],!0,We.maxCubemapSize);else Ir[Ra]=ka?mr.image[Ra].image:mr.image[Ra];Ir[Ra]=Xa(mr,Ir[Ra])}let na=Ir[0],la=Rt.convert(mr.format,mr.colorSpace),ca=Rt.convert(mr.type),Aa=Br(mr.internalFormat,la,ca,mr.normalized,mr.colorSpace),wa=mr.isVideoTexture!==!0,La=ma.__version===void 0||ua===!0,ha=sa.dataReady,Ya=ur(mr,na);no(k.TEXTURE_CUBE_MAP,mr);let Fa;if(mr.isDepthTexture){if(Aa=Kn(mr.format===M,mr.type),La)if(wa)re.texStorage2D(k.TEXTURE_CUBE_MAP,1,Aa,na.width,na.height);else for(let Ra=0;Ra<6;Ra++)re.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,0,Aa,na.width,na.height,0,la,ca,null)}else if(xa){if(wa&&La)re.texStorage2D(k.TEXTURE_CUBE_MAP,Ya,Aa,na.width,na.height);for(let Ra=0;Ra<6;Ra++){Fa=Ir[Ra].mipmaps;for(let ja=0;ja<Fa.length;ja++){let yo=Fa[ja];if(mr.format!==E)if(la!==null)if(wa){if(ha)re.compressedTexSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,ja,0,0,yo.width,yo.height,la,yo.data)}else re.compressedTexImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,ja,Aa,yo.width,yo.height,0,yo.data);else r("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(wa){if(ha)re.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,ja,0,0,yo.width,yo.height,la,ca,yo.data)}else re.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,ja,Aa,yo.width,yo.height,0,la,ca,yo.data)}}}else{if(Fa=mr.mipmaps,wa&&La){if(Fa.length>0)Ya++;let Ra=qo(Ir[0]);re.texStorage2D(k.TEXTURE_CUBE_MAP,Ya,Aa,Ra.width,Ra.height)}for(let Ra=0;Ra<6;Ra++)if(ka){if(wa){if(ha)re.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,0,0,0,Ir[Ra].width,Ir[Ra].height,la,ca,Ir[Ra].data)}else re.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,0,Aa,Ir[Ra].width,Ir[Ra].height,0,la,ca,Ir[Ra].data);for(let ja=0;ja<Fa.length;ja++){let si=Fa[ja].image[Ra].image;if(wa){if(ha)re.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,ja+1,0,0,si.width,si.height,la,ca,si.data)}else re.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,ja+1,Aa,si.width,si.height,0,la,ca,si.data)}}else{if(wa){if(ha)re.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,0,0,0,la,ca,Ir[Ra])}else re.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,0,Aa,la,ca,Ir[Ra]);for(let ja=0;ja<Fa.length;ja++){let yo=Fa[ja];if(wa){if(ha)re.texSubImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,ja+1,0,0,la,ca,yo.image[Ra])}else re.texImage2D(k.TEXTURE_CUBE_MAP_POSITIVE_X+Ra,ja+1,Aa,la,ca,yo.image[Ra])}}}if(Fr(mr)&&mr.mipmapsAutoUpdate===!0)Nr(k.TEXTURE_CUBE_MAP);if(ma.__version=sa.version,mr.onUpdate)mr.onUpdate(mr)}Cr.__version=mr.version}function vo(Cr,mr,qr,ua,sa,ma){let ga=Rt.convert(qr.format,qr.colorSpace),ea=Rt.convert(qr.type),oa=Br(qr.internalFormat,ga,ea,qr.normalized,qr.colorSpace),xa=Oe.get(mr),ka=Oe.get(qr);if(ka.__renderTarget=mr,!xa.__hasExternalTextures){let Ir=Math.max(1,mr.width>>ma),na=Math.max(1,mr.height>>ma);if(sa===k.TEXTURE_3D||sa===k.TEXTURE_2D_ARRAY)re.texImage3D(sa,ma,oa,Ir,na,mr.depth,0,ga,ea,null);else re.texImage2D(sa,ma,oa,Ir,na,0,ga,ea,null)}if(re.bindFramebuffer(k.FRAMEBUFFER,Cr),mo(mr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,ua,sa,ka.__webglTexture,0,va(mr));else if(sa===k.TEXTURE_2D||sa>=k.TEXTURE_CUBE_MAP_POSITIVE_X&&sa<=k.TEXTURE_CUBE_MAP_NEGATIVE_Z)k.framebufferTexture2D(k.FRAMEBUFFER,ua,sa,ka.__webglTexture,ma);re.bindFramebuffer(k.FRAMEBUFFER,null)}function Lo(Cr,mr,qr){if(k.bindRenderbuffer(k.RENDERBUFFER,Cr),mr.depthBuffer){let ua=mr.depthTexture,sa=ua&&ua.isDepthTexture?ua.type:null,ma=Kn(mr.stencilBuffer,sa),ga=mr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;if(mo(mr))en.renderbufferStorageMultisampleEXT(k.RENDERBUFFER,va(mr),ma,mr.width,mr.height);else if(qr)k.renderbufferStorageMultisample(k.RENDERBUFFER,va(mr),ma,mr.width,mr.height);else k.renderbufferStorage(k.RENDERBUFFER,ma,mr.width,mr.height);k.framebufferRenderbuffer(k.FRAMEBUFFER,ga,k.RENDERBUFFER,Cr)}else{let ua=mr.textures;for(let sa=0;sa<ua.length;sa++){let ma=ua[sa],ga=Rt.convert(ma.format,ma.colorSpace),ea=Rt.convert(ma.type),oa=Br(ma.internalFormat,ga,ea,ma.normalized,ma.colorSpace);if(mo(mr))en.renderbufferStorageMultisampleEXT(k.RENDERBUFFER,va(mr),oa,mr.width,mr.height);else if(qr)k.renderbufferStorageMultisample(k.RENDERBUFFER,va(mr),oa,mr.width,mr.height);else k.renderbufferStorage(k.RENDERBUFFER,oa,mr.width,mr.height)}}k.bindRenderbuffer(k.RENDERBUFFER,null)}function Xo(Cr,mr,qr){let ua=mr.isWebGLCubeRenderTarget===!0;if(re.bindFramebuffer(k.FRAMEBUFFER,Cr),!(mr.depthTexture&&mr.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let sa=Oe.get(mr.depthTexture);sa.__renderTarget=mr;let ma=ua?mr.depthTexture.image[0]:mr.depthTexture.image;if(!sa.__webglTexture||ma.width!==mr.width||ma.height!==mr.height)ma.width=mr.width,ma.height=mr.height,mr.depthTexture.needsUpdate=!0;if(ua)Jr(mr.depthTexture,0);else Da(mr.depthTexture,0);let ga=sa.__webglTexture,ea=va(mr),oa=ua?k.TEXTURE_CUBE_MAP_POSITIVE_X+qr:k.TEXTURE_2D,xa=mr.depthTexture.format===M?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;if(mr.depthTexture.format===R)if(mo(mr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,xa,oa,ga,0,ea);else k.framebufferTexture2D(k.FRAMEBUFFER,xa,oa,ga,0);else if(mr.depthTexture.format===M)if(mo(mr))en.framebufferTexture2DMultisampleEXT(k.FRAMEBUFFER,xa,oa,ga,0,ea);else k.framebufferTexture2D(k.FRAMEBUFFER,xa,oa,ga,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function No(Cr){let mr=Oe.get(Cr),qr=Cr.isWebGLCubeRenderTarget===!0;if(mr.__boundDepthTexture!==Cr.depthTexture){let ua=Cr.depthTexture;if(mr.__depthDisposeCallback)mr.__depthDisposeCallback();if(ua){let sa=()=>{delete mr.__boundDepthTexture,delete mr.__depthDisposeCallback,ua.removeEventListener("dispose",sa)};ua.addEventListener("dispose",sa),mr.__depthDisposeCallback=sa}mr.__boundDepthTexture=ua}if(Cr.depthTexture&&!mr.__autoAllocateDepthBuffer)if(qr)for(let ua=0;ua<6;ua++)Xo(mr.__webglFramebuffer[ua],Cr,ua);else if(Cr.texture.mipmaps.length>0)Xo(mr.__webglFramebuffer[0],Cr,0);else Xo(mr.__webglFramebuffer,Cr,0);else if(qr){mr.__webglDepthbuffer=[];for(let ua=0;ua<6;ua++)if(re.bindFramebuffer(k.FRAMEBUFFER,mr.__webglFramebuffer[ua]),mr.__webglDepthbuffer[ua]===void 0)mr.__webglDepthbuffer[ua]=k.createRenderbuffer(),Lo(mr.__webglDepthbuffer[ua],Cr,!1);else{let sa=Cr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,ma=mr.__webglDepthbuffer[ua];k.bindRenderbuffer(k.RENDERBUFFER,ma),k.framebufferRenderbuffer(k.FRAMEBUFFER,sa,k.RENDERBUFFER,ma)}}else{if(Cr.texture.mipmaps.length>0)re.bindFramebuffer(k.FRAMEBUFFER,mr.__webglFramebuffer[0]);else re.bindFramebuffer(k.FRAMEBUFFER,mr.__webglFramebuffer);if(mr.__webglDepthbuffer===void 0)mr.__webglDepthbuffer=k.createRenderbuffer(),Lo(mr.__webglDepthbuffer,Cr,!1);else{let sa=Cr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,ma=mr.__webglDepthbuffer;k.bindRenderbuffer(k.RENDERBUFFER,ma),k.framebufferRenderbuffer(k.FRAMEBUFFER,sa,k.RENDERBUFFER,ma)}}re.bindFramebuffer(k.FRAMEBUFFER,null)}function $o(Cr,mr,qr){let ua=Oe.get(Cr);if(mr!==void 0)vo(ua.__webglFramebuffer,Cr,Cr.texture,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,0);if(qr!==void 0)No(Cr)}function Gr(Cr){let mr=Cr.texture,qr=Oe.get(Cr),ua=Oe.get(mr);Cr.addEventListener("dispose",Zr),yr(Cr);let sa=Cr.textures,ma=Cr.isWebGLCubeRenderTarget===!0,ga=sa.length>1;if(!ga){if(ua.__webglTexture===void 0)ua.__webglTexture=k.createTexture();ua.__version=mr.version,It.memory.textures++}if(ma){qr.__webglFramebuffer=[];for(let ea=0;ea<6;ea++)if(mr.mipmaps.length>0){qr.__webglFramebuffer[ea]=[];for(let oa=0;oa<mr.mipmaps.length;oa++)qr.__webglFramebuffer[ea][oa]=k.createFramebuffer()}else qr.__webglFramebuffer[ea]=k.createFramebuffer()}else{if(mr.mipmaps.length>0){qr.__webglFramebuffer=[];for(let ea=0;ea<mr.mipmaps.length;ea++)qr.__webglFramebuffer[ea]=k.createFramebuffer()}else qr.__webglFramebuffer=k.createFramebuffer();if(ga)for(let ea=0,oa=sa.length;ea<oa;ea++){let xa=Oe.get(sa[ea]);if(xa.__webglTexture===void 0)xa.__webglTexture=k.createTexture(),It.memory.textures++}if(Cr.samples>0&&mo(Cr)===!1){qr.__webglMultisampledFramebuffer=k.createFramebuffer(),qr.__webglColorRenderbuffer=[],re.bindFramebuffer(k.FRAMEBUFFER,qr.__webglMultisampledFramebuffer);for(let ea=0;ea<sa.length;ea++){let oa=sa[ea];qr.__webglColorRenderbuffer[ea]=k.createRenderbuffer(),k.bindRenderbuffer(k.RENDERBUFFER,qr.__webglColorRenderbuffer[ea]);let xa=Rt.convert(oa.format,oa.colorSpace),ka=Rt.convert(oa.type),Ir=Br(oa.internalFormat,xa,ka,oa.normalized,oa.colorSpace,Cr.isXRRenderTarget===!0),na=va(Cr);k.renderbufferStorageMultisample(k.RENDERBUFFER,na,Ir,Cr.width,Cr.height),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ea,k.RENDERBUFFER,qr.__webglColorRenderbuffer[ea])}if(k.bindRenderbuffer(k.RENDERBUFFER,null),Cr.depthBuffer)qr.__webglDepthRenderbuffer=k.createRenderbuffer(),Lo(qr.__webglDepthRenderbuffer,Cr,!0);re.bindFramebuffer(k.FRAMEBUFFER,null)}}if(ma){re.bindTexture(k.TEXTURE_CUBE_MAP,ua.__webglTexture),no(k.TEXTURE_CUBE_MAP,mr);for(let ea=0;ea<6;ea++)if(mr.mipmaps.length>0)for(let oa=0;oa<mr.mipmaps.length;oa++)vo(qr.__webglFramebuffer[ea][oa],Cr,mr,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ea,oa);else vo(qr.__webglFramebuffer[ea],Cr,mr,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ea,0);if(Fr(mr))Nr(k.TEXTURE_CUBE_MAP);else if(mr.mipmaps.length>0)k.texParameteri(k.TEXTURE_CUBE_MAP,k.TEXTURE_MAX_LEVEL,mr.mipmaps.length-1);re.unbindTexture()}else if(ga){for(let ea=0,oa=sa.length;ea<oa;ea++){let xa=sa[ea],ka=Oe.get(xa),Ir=k.TEXTURE_2D;if(Cr.isWebGL3DRenderTarget||Cr.isWebGLArrayRenderTarget)Ir=Cr.isWebGL3DRenderTarget?k.TEXTURE_3D:k.TEXTURE_2D_ARRAY;if(re.bindTexture(Ir,ka.__webglTexture),no(Ir,xa),vo(qr.__webglFramebuffer,Cr,xa,k.COLOR_ATTACHMENT0+ea,Ir,0),Fr(xa))Nr(Ir)}re.unbindTexture()}else{let ea=k.TEXTURE_2D;if(Cr.isWebGL3DRenderTarget||Cr.isWebGLArrayRenderTarget)ea=Cr.isWebGL3DRenderTarget?k.TEXTURE_3D:k.TEXTURE_2D_ARRAY;if(re.bindTexture(ea,ua.__webglTexture),no(ea,mr),mr.mipmaps.length>0)for(let oa=0;oa<mr.mipmaps.length;oa++)vo(qr.__webglFramebuffer[oa],Cr,mr,k.COLOR_ATTACHMENT0,ea,oa);else vo(qr.__webglFramebuffer,Cr,mr,k.COLOR_ATTACHMENT0,ea,0);if(Fr(mr))Nr(ea);else if(mr.mipmaps.length>0)k.texParameteri(ea,k.TEXTURE_MAX_LEVEL,mr.mipmaps.length-1);re.unbindTexture()}if(Cr.depthBuffer)No(Cr)}function pi(Cr){let mr=Cr.textures;for(let qr=0,ua=mr.length;qr<ua;qr++){let sa=mr[qr];if(Fr(sa)&&sa.mipmapsAutoUpdate===!0){let ma=Hr(Cr),ga=Oe.get(sa).__webglTexture;re.bindTexture(ma,ga),Nr(ma),re.unbindTexture()}}}let uo=[];function ko(Cr){if(Cr.samples>0){if(mo(Cr)===!1){let{textures:mr,width:qr,height:ua}=Cr,sa=k.COLOR_BUFFER_BIT,ma=Cr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT,ga=Oe.get(Cr),ea=mr.length>1;if(ea)for(let xa=0;xa<mr.length;xa++)re.bindFramebuffer(k.FRAMEBUFFER,ga.__webglMultisampledFramebuffer),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+xa,k.RENDERBUFFER,null),re.bindFramebuffer(k.FRAMEBUFFER,ga.__webglFramebuffer),k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0+xa,k.TEXTURE_2D,null,0);if(re.bindFramebuffer(k.READ_FRAMEBUFFER,ga.__webglMultisampledFramebuffer),Cr.texture.mipmaps.length>0)re.bindFramebuffer(k.DRAW_FRAMEBUFFER,ga.__webglFramebuffer[0]);else re.bindFramebuffer(k.DRAW_FRAMEBUFFER,ga.__webglFramebuffer);for(let xa=0;xa<mr.length;xa++){if(Cr.resolveDepthBuffer){if(Cr.depthBuffer)sa|=k.DEPTH_BUFFER_BIT;if(Cr.stencilBuffer&&Cr.resolveStencilBuffer)sa|=k.STENCIL_BUFFER_BIT}if(ea){k.framebufferRenderbuffer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.RENDERBUFFER,ga.__webglColorRenderbuffer[xa]);let ka=Oe.get(mr[xa]).__webglTexture;k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ka,0)}if(k.blitFramebuffer(0,0,qr,ua,0,0,qr,ua,sa,k.NEAREST),vr===!0){if(uo.length=0,uo.push(k.COLOR_ATTACHMENT0+xa),Cr.depthBuffer&&Cr.storeMultisampledDepthBuffer===!1)uo.push(ma);k.invalidateFramebuffer(k.READ_FRAMEBUFFER,uo)}}if(re.bindFramebuffer(k.READ_FRAMEBUFFER,null),re.bindFramebuffer(k.DRAW_FRAMEBUFFER,null),ea)for(let xa=0;xa<mr.length;xa++){re.bindFramebuffer(k.FRAMEBUFFER,ga.__webglMultisampledFramebuffer),k.framebufferRenderbuffer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+xa,k.RENDERBUFFER,ga.__webglColorRenderbuffer[xa]);let ka=Oe.get(mr[xa]).__webglTexture;re.bindFramebuffer(k.FRAMEBUFFER,ga.__webglFramebuffer),k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0+xa,k.TEXTURE_2D,ka,0)}re.bindFramebuffer(k.DRAW_FRAMEBUFFER,ga.__webglMultisampledFramebuffer)}else if(Cr.depthBuffer&&Cr.storeMultisampledDepthBuffer===!1&&vr){let mr=Cr.stencilBuffer?k.DEPTH_STENCIL_ATTACHMENT:k.DEPTH_ATTACHMENT;k.invalidateFramebuffer(k.DRAW_FRAMEBUFFER,[mr])}}}function va(Cr){return Math.min(We.maxSamples,Cr.samples)}function mo(Cr){let mr=Oe.get(Cr);return Cr.samples>0&&Te.has("WEBGL_multisampled_render_to_texture")===!0&&mr.__useRenderToTexture!==!1}function Va(Cr){let mr=It.render.frame;if(Sr.get(Cr)!==mr)Sr.set(Cr,mr),Cr.update()}function Xa(Cr,mr){let{colorSpace:qr,format:ua,type:sa}=Cr;if(Cr.isCompressedTexture===!0||Cr.isVideoTexture===!0)return mr;if(qr!==jt&&qr!==Z)if(a.getTransfer(qr)===i){if(ua!==E||sa!==v)r("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t("WebGLTextures: Unsupported texture color space:",qr);return mr}function qo(Cr){if(typeof HTMLImageElement<"u"&&Cr instanceof HTMLImageElement)pr.width=Cr.naturalWidth||Cr.width,pr.height=Cr.naturalHeight||Cr.height;else if(typeof VideoFrame<"u"&&Cr instanceof VideoFrame)pr.width=Cr.displayWidth,pr.height=Cr.displayHeight;else pr.width=Cr.width,pr.height=Cr.height;return pr}this.allocateTextureUnit=ia,this.resetTextureUnits=fa,this.getTextureUnits=Ua,this.setTextureUnits=ya,this.setTexture2D=Da,this.setTexture2DArray=za,this.setTexture3D=Ha,this.setTextureCube=Jr,this.rebindTextures=$o,this.setupRenderTarget=Gr,this.updateRenderTargetMipmap=pi,this.updateMultisampleRenderTarget=ko,this.setupDepthRenderbuffer=No,this.setupFrameBufferTexture=vo,this.useMultisampledRTT=mo,this.dispose=jr}function Eg(k,Te){function re(Oe,We=Z){let Rt,It=a.getTransfer(We);if(Oe===v)return k.UNSIGNED_BYTE;if(Oe===Ht)return k.UNSIGNED_SHORT_4_4_4_4;if(Oe===Wt)return k.UNSIGNED_SHORT_5_5_5_1;if(Oe===qt)return k.UNSIGNED_INT_5_9_9_9_REV;if(Oe===$t)return k.UNSIGNED_INT_10F_11F_11F_REV;if(Oe===Ce)return k.BYTE;if(Oe===le)return k.SHORT;if(Oe===K)return k.UNSIGNED_SHORT;if(Oe===C)return k.INT;if(Oe===x)return k.UNSIGNED_INT;if(Oe===f)return k.FLOAT;if(Oe===b)return k.HALF_FLOAT;if(Oe===Je)return k.ALPHA;if(Oe===Re)return k.RGB;if(Oe===E)return k.RGBA;if(Oe===R)return k.DEPTH_COMPONENT;if(Oe===M)return k.DEPTH_STENCIL;if(Oe===Ne)return k.RED;if(Oe===_e)return k.RED_INTEGER;if(Oe===P)return k.RG;if(Oe===ye)return k.RG_INTEGER;if(Oe===Qe)return k.RGBA_INTEGER;if(Oe===Pe||Oe===Le||Oe===De||Oe===Fe)if(It===i)if(Rt=Te.get("WEBGL_compressed_texture_s3tc_srgb"),Rt!==null){if(Oe===Pe)return Rt.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Oe===Le)return Rt.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Oe===De)return Rt.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Oe===Fe)return Rt.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Rt=Te.get("WEBGL_compressed_texture_s3tc"),Rt!==null){if(Oe===Pe)return Rt.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Oe===Le)return Rt.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Oe===De)return Rt.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Oe===Fe)return Rt.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Oe===Xt||Oe===Yt||Oe===Kt||Oe===Zt)if(Rt=Te.get("WEBGL_compressed_texture_pvrtc"),Rt!==null){if(Oe===Xt)return Rt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Oe===Yt)return Rt.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Oe===Kt)return Rt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Oe===Zt)return Rt.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Oe===et||Oe===tt||Oe===nt||Oe===rt||Oe===st||Oe===be||Oe===it)if(Rt=Te.get("WEBGL_compressed_texture_etc"),Rt!==null){if(Oe===et||Oe===tt)return It===i?Rt.COMPRESSED_SRGB8_ETC2:Rt.COMPRESSED_RGB8_ETC2;if(Oe===nt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Rt.COMPRESSED_RGBA8_ETC2_EAC;if(Oe===rt)return Rt.COMPRESSED_R11_EAC;if(Oe===st)return Rt.COMPRESSED_SIGNED_R11_EAC;if(Oe===be)return Rt.COMPRESSED_RG11_EAC;if(Oe===it)return Rt.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Oe===at||Oe===ot||Oe===lt||Oe===ut||Oe===ct||Oe===dt||Oe===ht||Oe===ft||Oe===pt||Oe===mt||Oe===gt||Oe===xt||Oe===_t||Oe===yt)if(Rt=Te.get("WEBGL_compressed_texture_astc"),Rt!==null){if(Oe===at)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Rt.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Oe===ot)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Rt.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Oe===lt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Rt.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Oe===ut)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Rt.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Oe===ct)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Rt.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Oe===dt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Rt.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Oe===ht)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Rt.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Oe===ft)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Rt.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Oe===pt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Rt.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Oe===mt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Rt.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Oe===gt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Rt.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Oe===xt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Rt.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Oe===_t)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Rt.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Oe===yt)return It===i?Rt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Rt.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Oe===bt||Oe===vt||Oe===St)if(Rt=Te.get("EXT_texture_compression_bptc"),Rt!==null){if(Oe===bt)return It===i?Rt.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Rt.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Oe===vt)return Rt.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Oe===St)return Rt.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Oe===Tt||Oe===Mt||Oe===ve||Oe===wt)if(Rt=Te.get("EXT_texture_compression_rgtc"),Rt!==null){if(Oe===Tt)return Rt.COMPRESSED_RED_RGTC1_EXT;if(Oe===Mt)return Rt.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Oe===ve)return Rt.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Oe===wt)return Rt.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Oe===F)return k.UNSIGNED_INT_24_8;return k[Oe]!==void 0?k[Oe]:null}return{convert:re}}var Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`;class Ju{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(k,Te){if(this.texture===null){let re=new _r(k.texture);if(k.depthNear!==Te.depthNear||k.depthFar!==Te.depthFar)this.depthNear=k.depthNear,this.depthFar=k.depthFar;this.texture=re}}getMesh(k){if(this.texture!==null){if(this.mesh===null){let Te=k.cameras[0].viewport,re=new $e({vertexShader:Mg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Te.z},depthHeight:{value:Te.w}}});this.mesh=new d(new he(20,20),re)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ed extends W{constructor(k,Te){super();let re=this,Oe=null,We=1,Rt=null,It="local-floor",en=1,vr=null,pr=null,Sr=null,Rr=null,br=null,fr=null,rr=typeof XRWebGLBinding<"u",Ar=new Ju,Qn={},$n=Te.getContextAttributes(),Dr=null,Fr=null,Nr=[],Hr=[],Br=new n,Kn=null,ur=null,yr=new D;yr.viewport=new u;let Kr=new D;Kr.viewport=new u;let Wr=[yr,Kr],Zr=new Zn,Vn=null,Xr=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ia){let pa=Nr[ia];if(pa===void 0)pa=new Pt,Nr[ia]=pa;return pa.getTargetRaySpace()},this.getControllerGrip=function(ia){let pa=Nr[ia];if(pa===void 0)pa=new Pt,Nr[ia]=pa;return pa.getGripSpace()},this.getHand=function(ia){let pa=Nr[ia];if(pa===void 0)pa=new Pt,Nr[ia]=pa;return pa.getHandSpace()};function jr(ia){let pa=Hr.indexOf(ia.inputSource);if(pa===-1)return;let Da=Nr[pa];if(Da!==void 0)Da.update(ia.inputSource,ia.frame,vr||Rt),Da.dispatchEvent({type:ia.type,data:ia.inputSource})}function aa(){Oe.removeEventListener("select",jr),Oe.removeEventListener("selectstart",jr),Oe.removeEventListener("selectend",jr),Oe.removeEventListener("squeeze",jr),Oe.removeEventListener("squeezestart",jr),Oe.removeEventListener("squeezeend",jr),Oe.removeEventListener("end",aa),Oe.removeEventListener("inputsourceschange",zr);for(let ia=0;ia<Nr.length;ia++){let pa=Hr[ia];if(pa===null)continue;Hr[ia]=null,Nr[ia].disconnect(pa)}Vn=null,Xr=null,Ar.reset();for(let ia in Qn)delete Qn[ia];if(k.setRenderTarget(Dr),br=null,Rr=null,Sr=null,Oe=null,Fr=null,ya.stop(),re.isPresenting=!1,k.setPixelRatio(Kn),k.setSize(Br.width,Br.height,!1),ur!==null){let ia=ur.camera;ia.fov=ur.fov,ia.zoom=ur.zoom,ia.updateProjectionMatrix(),ur=null}re.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ia){if(We=ia,re.isPresenting===!0)r("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ia){if(It=ia,re.isPresenting===!0)r("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return vr||Rt},this.setReferenceSpace=function(ia){vr=ia},this.getBaseLayer=function(){return Rr!==null?Rr:br},this.getBinding=function(){if(Sr===null&&rr)Sr=new XRWebGLBinding(Oe,Te);return Sr},this.getFrame=function(){return fr},this.getSession=function(){return Oe},this.setSession=async function(ia){if(Oe=ia,Oe!==null){if(Dr=k.getRenderTarget(),Oe.addEventListener("select",jr),Oe.addEventListener("selectstart",jr),Oe.addEventListener("selectend",jr),Oe.addEventListener("squeeze",jr),Oe.addEventListener("squeezestart",jr),Oe.addEventListener("squeezeend",jr),Oe.addEventListener("end",aa),Oe.addEventListener("inputsourceschange",zr),$n.xrCompatible!==!0)await Te.makeXRCompatible();if(Kn=k.getPixelRatio(),k.getSize(Br),!(rr&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Da={antialias:$n.antialias,alpha:!0,depth:$n.depth,stencil:$n.stencil,framebufferScaleFactor:We};br=new XRWebGLLayer(Oe,Te,Da),Oe.updateRenderState({baseLayer:br}),k.setPixelRatio(1),k.setSize(br.framebufferWidth,br.framebufferHeight,!1),Fr=new ce(br.framebufferWidth,br.framebufferHeight,{format:E,type:v,colorSpace:k.outputColorSpace,stencilBuffer:$n.stencil,resolveDepthBuffer:br.ignoreDepthValues===!1,resolveStencilBuffer:br.ignoreDepthValues===!1,storeMultisampledDepthBuffer:br.ignoreDepthValues===!1,storeMultisampledStencilBuffer:br.ignoreDepthValues===!1})}else{let Da=null,za=null,Ha=null;if($n.depth)Ha=$n.stencil?Te.DEPTH24_STENCIL8:Te.DEPTH_COMPONENT24,Da=$n.stencil?M:R,za=$n.stencil?F:x;let Jr={colorFormat:Te.RGBA8,depthFormat:Ha,scaleFactor:We};Sr=this.getBinding(),Rr=Sr.createProjectionLayer(Jr),Oe.updateRenderState({layers:[Rr]}),k.setPixelRatio(1),k.setSize(Rr.textureWidth,Rr.textureHeight,!1),Fr=new ce(Rr.textureWidth,Rr.textureHeight,{format:E,type:v,depthTexture:new L(Rr.textureWidth,Rr.textureHeight,za,void 0,void 0,void 0,void 0,void 0,void 0,Da),stencilBuffer:$n.stencil,colorSpace:k.outputColorSpace,samples:$n.antialias?4:0,resolveDepthBuffer:Rr.ignoreDepthValues===!1,resolveStencilBuffer:Rr.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Rr.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Rr.ignoreDepthValues===!1})}Fr.isXRRenderTarget=!0,this.setFoveation(en),vr=null,Rt=await Oe.requestReferenceSpace(It),ya.setContext(Oe),ya.start(),re.isPresenting=!0,re.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Oe!==null)return Oe.environmentBlendMode},this.getDepthTexture=function(){return Ar.getDepthTexture()};function zr(ia){for(let pa=0;pa<ia.removed.length;pa++){let Da=ia.removed[pa],za=Hr.indexOf(Da);if(za>=0)Hr[za]=null,Nr[za].disconnect(Da)}for(let pa=0;pa<ia.added.length;pa++){let Da=ia.added[pa],za=Hr.indexOf(Da);if(za===-1){for(let Jr=0;Jr<Nr.length;Jr++)if(Jr>=Hr.length){Hr.push(Da),za=Jr;break}else if(Hr[Jr]===null){Hr[Jr]=Da,za=Jr;break}if(za===-1)break}let Ha=Nr[za];if(Ha)Ha.connect(Da)}}function da(ia,pa){if(pa===null)ia.matrixWorld.copy(ia.matrix);else ia.matrixWorld.multiplyMatrices(pa.matrixWorld,ia.matrix);ia.matrixWorldInverse.copy(ia.matrixWorld).invert()}this.updateCamera=function(ia){if(Oe===null)return;let{near:pa,far:Da}=ia;if(Ar.texture!==null){if(Ar.depthNear>0)pa=Ar.depthNear;if(Ar.depthFar>0)Da=Ar.depthFar}if(Zr.near=Kr.near=yr.near=pa,Zr.far=Kr.far=yr.far=Da,Vn!==Zr.near||Xr!==Zr.far)Oe.updateRenderState({depthNear:Zr.near,depthFar:Zr.far}),Vn=Zr.near,Xr=Zr.far;Zr.layers.mask=ia.layers.mask|6,yr.layers.mask=Zr.layers.mask&-5,Kr.layers.mask=Zr.layers.mask&-3;let za=ia.parent,Ha=Zr.cameras;da(Zr,za);for(let Jr=0;Jr<Ha.length;Jr++)da(Ha[Jr],za);if(Zr.projectionMatrix.copy(yr.projectionMatrix),Zr.projectionMatrixInverse.copy(yr.projectionMatrixInverse),ur===null&&ia.isPerspectiveCamera)ur={camera:ia,fov:ia.fov,zoom:ia.zoom};ra(ia,Zr,za)};function ra(ia,pa,Da){if(Da===null)ia.matrix.copy(pa.matrixWorld);else ia.matrix.copy(Da.matrixWorld),ia.matrix.invert(),ia.matrix.multiply(pa.matrixWorld);if(ia.matrix.decompose(ia.position,ia.quaternion,ia.scale),ia.updateMatrixWorld(!0),ia.projectionMatrix.copy(pa.projectionMatrix),ia.projectionMatrixInverse.copy(pa.projectionMatrixInverse),ia.isPerspectiveCamera)ia.fov=Be*2*Math.atan(1/ia.projectionMatrix.elements[5]),ia.zoom=1}this.getCamera=function(){return Zr},this.getFoveation=function(){if(Rr===null&&br===null)return;return en},this.setFoveation=function(ia){if(en=ia,Rr!==null)Rr.fixedFoveation=ia;if(br!==null&&br.fixedFoveation!==void 0)br.fixedFoveation=ia},this.hasDepthSensing=function(){return Ar.texture!==null},this.getDepthSensingMesh=function(){return Ar.getMesh(Zr)},this.getCameraTexture=function(ia){return Qn[ia]};let fa=null;function Ua(ia,pa){if(pr=pa.getViewerPose(vr||Rt),fr=pa,pr!==null){let Da=pr.views;if(br!==null)k.setRenderTargetFramebuffer(Fr,br.framebuffer),k.setRenderTarget(Fr);let za=!1;if(Da.length!==Zr.cameras.length)Zr.cameras.length=0,za=!0;for(let Ma=0;Ma<Da.length;Ma++){let ba=Da[Ma],no=null;if(br!==null)no=br.getViewport(ba);else{let Mo=Sr.getViewSubImage(Rr,ba);if(no=Mo.viewport,Ma===0)k.setRenderTargetTextures(Fr,Mo.colorTexture,Mo.depthStencilTexture),k.setRenderTarget(Fr)}let ro=Wr[Ma];if(ro===void 0)ro=new D,ro.layers.enable(Ma),ro.viewport=new u,Wr[Ma]=ro;if(ro.matrix.fromArray(ba.transform.matrix),ro.matrix.decompose(ro.position,ro.quaternion,ro.scale),ro.projectionMatrix.fromArray(ba.projectionMatrix),ro.projectionMatrixInverse.copy(ro.projectionMatrix).invert(),ro.viewport.set(no.x,no.y,no.width,no.height),Ma===0)Zr.matrix.copy(ro.matrix),Zr.matrix.decompose(Zr.position,Zr.quaternion,Zr.scale);if(za===!0)Zr.cameras.push(ro)}let Ha=Oe.enabledFeatures;if(Ha&&Ha.includes("depth-sensing")&&Oe.depthUsage=="gpu-optimized"&&rr){Sr=re.getBinding();let Ma=Sr.getDepthInformation(Da[0]);if(Ma&&Ma.isValid&&Ma.texture)Ar.init(Ma,Oe.renderState)}if(Ha&&Ha.includes("camera-access")&&rr){k.state.unbindTexture(),Sr=re.getBinding();for(let Ma=0;Ma<Da.length;Ma++){let ba=Da[Ma].camera;if(ba){let no=Qn[ba];if(!no)no=new _r,Qn[ba]=no;let ro=Sr.getCameraImage(ba);no.sourceTexture=ro}}}}for(let Da=0;Da<Nr.length;Da++){let za=Hr[Da],Ha=Nr[Da];if(za!==null&&Ha!==void 0)Ha.update(za,pa,vr||Rt)}if(fa)fa(ia,pa);if(pa.detectedPlanes)re.dispatchEvent({type:"planesdetected",data:pa});fr=null}let ya=new Fu;ya.setAnimationLoop(Ua),this.setAnimationLoop=function(ia){fa=ia},this.dispose=function(){}}}var bg=new o,td=new l;td.set(-1,0,0,0,1,0,0,0,1);function Ag(k,Te){function re(Qn,$n){if(Qn.matrixAutoUpdate===!0)Qn.updateMatrix();$n.value.copy(Qn.matrix)}function Oe(Qn,$n){if($n.color.getRGB(Qn.fogColor.value,Pr(k)),$n.isFog)Qn.fogNear.value=$n.near,Qn.fogFar.value=$n.far;else if($n.isFogExp2)Qn.fogDensity.value=$n.density}function We(Qn,$n,Dr,Fr,Nr){if($n.isNodeMaterial)$n.uniformsNeedUpdate=!1;else if($n.isMeshBasicMaterial)Rt(Qn,$n);else if($n.isMeshLambertMaterial){if(Rt(Qn,$n),$n.envMap)Qn.envMapIntensity.value=$n.envMapIntensity}else if($n.isMeshToonMaterial)Rt(Qn,$n),Rr(Qn,$n);else if($n.isMeshPhongMaterial){if(Rt(Qn,$n),Sr(Qn,$n),$n.envMap)Qn.envMapIntensity.value=$n.envMapIntensity}else if($n.isMeshStandardMaterial){if(Rt(Qn,$n),br(Qn,$n),$n.isMeshPhysicalMaterial)fr(Qn,$n,Nr)}else if($n.isMeshMatcapMaterial)Rt(Qn,$n),rr(Qn,$n);else if($n.isMeshDepthMaterial)Rt(Qn,$n);else if($n.isMeshDistanceMaterial)Rt(Qn,$n),Ar(Qn,$n);else if($n.isMeshNormalMaterial)Rt(Qn,$n);else if($n.isLineBasicMaterial){if(It(Qn,$n),$n.isLineDashedMaterial)en(Qn,$n)}else if($n.isPointsMaterial)vr(Qn,$n,Dr,Fr);else if($n.isSpriteMaterial)pr(Qn,$n);else if($n.isShadowMaterial)Qn.color.value.copy($n.color),Qn.opacity.value=$n.opacity;else if($n.isShaderMaterial)$n.uniformsNeedUpdate=!1}function Rt(Qn,$n){if(Qn.opacity.value=$n.opacity,$n.color)Qn.diffuse.value.copy($n.color);if($n.emissive)Qn.emissive.value.copy($n.emissive).multiplyScalar($n.emissiveIntensity);if($n.map)Qn.map.value=$n.map,re($n.map,Qn.mapTransform);if($n.alphaMap)Qn.alphaMap.value=$n.alphaMap,re($n.alphaMap,Qn.alphaMapTransform);if($n.bumpMap){if(Qn.bumpMap.value=$n.bumpMap,re($n.bumpMap,Qn.bumpMapTransform),Qn.bumpScale.value=$n.bumpScale,$n.side===m)Qn.bumpScale.value*=-1}if($n.normalMap){if(Qn.normalMap.value=$n.normalMap,re($n.normalMap,Qn.normalMapTransform),Qn.normalScale.value.copy($n.normalScale),$n.side===m)Qn.normalScale.value.negate()}if($n.displacementMap)Qn.displacementMap.value=$n.displacementMap,re($n.displacementMap,Qn.displacementMapTransform),Qn.displacementScale.value=$n.displacementScale,Qn.displacementBias.value=$n.displacementBias;if($n.emissiveMap)Qn.emissiveMap.value=$n.emissiveMap,re($n.emissiveMap,Qn.emissiveMapTransform);if($n.specularMap)Qn.specularMap.value=$n.specularMap,re($n.specularMap,Qn.specularMapTransform);if($n.alphaTest>0)Qn.alphaTest.value=$n.alphaTest;let Dr=Te.get($n),{envMap:Fr,envMapRotation:Nr}=Dr;if(Fr){if(Qn.envMap.value=Fr,Qn.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Nr)).transpose(),Fr.isCubeTexture&&Fr.isRenderTargetTexture===!1)Qn.envMapRotation.value.premultiply(td);Qn.reflectivity.value=$n.reflectivity,Qn.ior.value=$n.ior,Qn.refractionRatio.value=$n.refractionRatio}if($n.lightMap)Qn.lightMap.value=$n.lightMap,Qn.lightMapIntensity.value=$n.lightMapIntensity,re($n.lightMap,Qn.lightMapTransform);if($n.aoMap)Qn.aoMap.value=$n.aoMap,Qn.aoMapIntensity.value=$n.aoMapIntensity,re($n.aoMap,Qn.aoMapTransform)}function It(Qn,$n){if(Qn.diffuse.value.copy($n.color),Qn.opacity.value=$n.opacity,$n.map)Qn.map.value=$n.map,re($n.map,Qn.mapTransform)}function en(Qn,$n){Qn.dashSize.value=$n.dashSize,Qn.totalSize.value=$n.dashSize+$n.gapSize,Qn.scale.value=$n.scale}function vr(Qn,$n,Dr,Fr){if(Qn.diffuse.value.copy($n.color),Qn.opacity.value=$n.opacity,Qn.size.value=$n.size*Dr,Qn.scale.value=Fr*0.5,$n.map)Qn.map.value=$n.map,re($n.map,Qn.uvTransform);if($n.alphaMap)Qn.alphaMap.value=$n.alphaMap,re($n.alphaMap,Qn.alphaMapTransform);if($n.alphaTest>0)Qn.alphaTest.value=$n.alphaTest}function pr(Qn,$n){if(Qn.diffuse.value.copy($n.color),Qn.opacity.value=$n.opacity,Qn.rotation.value=$n.rotation,$n.map)Qn.map.value=$n.map,re($n.map,Qn.mapTransform);if($n.alphaMap)Qn.alphaMap.value=$n.alphaMap,re($n.alphaMap,Qn.alphaMapTransform);if($n.alphaTest>0)Qn.alphaTest.value=$n.alphaTest}function Sr(Qn,$n){Qn.specular.value.copy($n.specular),Qn.shininess.value=Math.max($n.shininess,0.0001)}function Rr(Qn,$n){if($n.gradientMap)Qn.gradientMap.value=$n.gradientMap}function br(Qn,$n){if(Qn.metalness.value=$n.metalness,$n.metalnessMap)Qn.metalnessMap.value=$n.metalnessMap,re($n.metalnessMap,Qn.metalnessMapTransform);if(Qn.roughness.value=$n.roughness,$n.roughnessMap)Qn.roughnessMap.value=$n.roughnessMap,re($n.roughnessMap,Qn.roughnessMapTransform);if($n.envMap)Qn.envMapIntensity.value=$n.envMapIntensity}function fr(Qn,$n,Dr){if(Qn.ior.value=$n.ior,$n.diffuseRoughness>0){if(Qn.diffuseRoughness.value=$n.diffuseRoughness,$n.diffuseRoughnessMap)Qn.diffuseRoughnessMap.value=$n.diffuseRoughnessMap,re($n.diffuseRoughnessMap,Qn.diffuseRoughnessMapTransform)}if($n.sheen>0){if(Qn.sheenColor.value.copy($n.sheenColor).multiplyScalar($n.sheen),Qn.sheenRoughness.value=$n.sheenRoughness,$n.sheenColorMap)Qn.sheenColorMap.value=$n.sheenColorMap,re($n.sheenColorMap,Qn.sheenColorMapTransform);if($n.sheenRoughnessMap)Qn.sheenRoughnessMap.value=$n.sheenRoughnessMap,re($n.sheenRoughnessMap,Qn.sheenRoughnessMapTransform)}if($n.clearcoat>0){if(Qn.clearcoat.value=$n.clearcoat,Qn.clearcoatRoughness.value=$n.clearcoatRoughness,$n.clearcoatMap)Qn.clearcoatMap.value=$n.clearcoatMap,re($n.clearcoatMap,Qn.clearcoatMapTransform);if($n.clearcoatRoughnessMap)Qn.clearcoatRoughnessMap.value=$n.clearcoatRoughnessMap,re($n.clearcoatRoughnessMap,Qn.clearcoatRoughnessMapTransform);if($n.clearcoatNormalMap){if(Qn.clearcoatNormalMap.value=$n.clearcoatNormalMap,re($n.clearcoatNormalMap,Qn.clearcoatNormalMapTransform),Qn.clearcoatNormalScale.value.copy($n.clearcoatNormalScale),$n.side===m)Qn.clearcoatNormalScale.value.negate()}}if($n.dispersion>0)Qn.dispersion.value=$n.dispersion;if($n.retroreflectivity>0)Qn.retroreflectivity.value=$n.retroreflectivity;if($n.iridescence>0){if(Qn.iridescence.value=$n.iridescence,Qn.iridescenceIOR.value=$n.iridescenceIOR,Qn.iridescenceThicknessMinimum.value=$n.iridescenceThicknessMinimum,Qn.iridescenceThicknessMaximum.value=$n.iridescenceThicknessMaximum,$n.iridescenceMap)Qn.iridescenceMap.value=$n.iridescenceMap,re($n.iridescenceMap,Qn.iridescenceMapTransform);if($n.iridescenceThicknessMap)Qn.iridescenceThicknessMap.value=$n.iridescenceThicknessMap,re($n.iridescenceThicknessMap,Qn.iridescenceThicknessMapTransform)}if($n.transmission>0){if(Qn.transmission.value=$n.transmission,Qn.transmissionSamplerMap.value=Dr.texture,Qn.transmissionSamplerSize.value.set(Dr.width,Dr.height),$n.transmissionMap)Qn.transmissionMap.value=$n.transmissionMap,re($n.transmissionMap,Qn.transmissionMapTransform);if(Qn.thickness.value=$n.thickness,$n.thicknessMap)Qn.thicknessMap.value=$n.thicknessMap,re($n.thicknessMap,Qn.thicknessMapTransform);Qn.attenuationDistance.value=$n.attenuationDistance,Qn.attenuationColor.value.copy($n.attenuationColor)}if($n.anisotropy>0){if(Qn.anisotropyVector.value.set($n.anisotropy*Math.cos($n.anisotropyRotation),$n.anisotropy*Math.sin($n.anisotropyRotation)),$n.anisotropyMap)Qn.anisotropyMap.value=$n.anisotropyMap,re($n.anisotropyMap,Qn.anisotropyMapTransform)}if(Qn.specularIntensity.value=$n.specularIntensity,Qn.specularColor.value.copy($n.specularColor),$n.specularColorMap)Qn.specularColorMap.value=$n.specularColorMap,re($n.specularColorMap,Qn.specularColorMapTransform);if($n.specularIntensityMap)Qn.specularIntensityMap.value=$n.specularIntensityMap,re($n.specularIntensityMap,Qn.specularIntensityMapTransform)}function rr(Qn,$n){if($n.matcap)Qn.matcap.value=$n.matcap}function Ar(Qn,$n){let Dr=Te.get($n).light;Qn.referencePosition.value.setFromMatrixPosition(Dr.matrixWorld),Qn.nearDistance.value=Dr.shadow.camera.near,Qn.farDistance.value=Dr.shadow.camera.far}return{refreshFogUniforms:Oe,refreshMaterialUniforms:We}}function Rg(k,Te,re,Oe){let We={},Rt={};function It(Dr,Fr){let Nr=Fr.program;Oe.uniformBlockBinding(Dr,Nr,We[Dr.id])}function en(Dr,Fr){let Nr=We[Dr.id];if(Nr===void 0)rr(Dr),Nr=vr(Dr),We[Dr.id]=Nr,Dr.addEventListener("dispose",Qn);let Hr=Fr.program;Oe.updateUBOMapping(Dr,Hr);let Br=Te.render.frame;if(Rt[Dr.id]!==Br)pr(Dr),Rt[Dr.id]=Br}function vr(Dr){let Fr=k.createBuffer(),{__size:Nr,usage:Hr}=Dr;return k.bindBuffer(k.UNIFORM_BUFFER,Fr),k.bufferData(k.UNIFORM_BUFFER,Nr,Hr),k.bindBuffer(k.UNIFORM_BUFFER,null),Fr}function pr(Dr){let Fr=We[Dr.id],{uniforms:Nr,__cache:Hr}=Dr;k.bindBuffer(k.UNIFORM_BUFFER,Fr);for(let Br=0,Kn=Nr.length;Br<Kn;Br++){let ur=Nr[Br];if(Array.isArray(ur))for(let yr=0,Kr=ur.length;yr<Kr;yr++)Sr(ur[yr],Br,yr,Hr);else Sr(ur,Br,0,Hr)}k.bindBuffer(k.UNIFORM_BUFFER,null)}function Sr(Dr,Fr,Nr,Hr){if(br(Dr,Fr,Nr,Hr)===!0){let{__offset:Br,value:Kn}=Dr;if(Array.isArray(Kn)){let ur=0;for(let yr=0;yr<Kn.length;yr++){let Kr=Kn[yr],Wr=Ar(Kr,!0);Rr(Kr,Dr.__data,ur),ur+=Wr.storage/Float32Array.BYTES_PER_ELEMENT}}else Rr(Kn,Dr.__data,0);k.bufferSubData(k.UNIFORM_BUFFER,Br,Dr.__data)}}function Rr(Dr,Fr,Nr){if(typeof Dr==="number"||typeof Dr==="boolean")Fr[Nr]=Dr;else if(Dr.isMatrix3)Fr[Nr]=Dr.elements[0],Fr[Nr+1]=Dr.elements[1],Fr[Nr+2]=Dr.elements[2],Fr[Nr+3]=0,Fr[Nr+4]=Dr.elements[3],Fr[Nr+5]=Dr.elements[4],Fr[Nr+6]=Dr.elements[5],Fr[Nr+7]=0,Fr[Nr+8]=Dr.elements[6],Fr[Nr+9]=Dr.elements[7],Fr[Nr+10]=Dr.elements[8],Fr[Nr+11]=0;else if(ArrayBuffer.isView(Dr))Fr.set(Dr.subarray(0,Fr.length-Nr),Nr);else Dr.toArray(Fr,Nr)}function br(Dr,Fr,Nr,Hr){let Br=Dr.value,Kn=Fr+"_"+Nr;if(Array.isArray(Br)){if(Hr[Kn]===void 0)Hr[Kn]=[];let ur=Hr[Kn],yr=!1;for(let Kr=0;Kr<Br.length;Kr++)if(fr(Br[Kr],ur,Kr)===!0)yr=!0;return yr}return fr(Br,Hr,Kn)}function fr(Dr,Fr,Nr){if(Fr[Nr]===void 0){if(typeof Dr==="number"||typeof Dr==="boolean")Fr[Nr]=Dr;else if(ArrayBuffer.isView(Dr))Fr[Nr]=Dr.slice();else Fr[Nr]=Dr.clone();return!0}else{let Hr=Fr[Nr];if(typeof Dr==="number"||typeof Dr==="boolean"){if(Hr!==Dr)return Fr[Nr]=Dr,!0}else if(ArrayBuffer.isView(Dr))return!0;else if(Hr.equals(Dr)===!1)return Hr.copy(Dr),!0}return!1}function rr(Dr){let Fr=Dr.uniforms,Nr=0,Hr=16;for(let Kn=0,ur=Fr.length;Kn<ur;Kn++){let yr=Array.isArray(Fr[Kn])?Fr[Kn]:[Fr[Kn]];for(let Kr=0,Wr=yr.length;Kr<Wr;Kr++){let Zr=yr[Kr],Vn=Array.isArray(Zr.value)?Zr.value:[Zr.value],Xr=Array.isArray(Fr[Kn])||Array.isArray(Zr.value),jr=Nr;for(let zr=0,da=Vn.length;zr<da;zr++){let ra=Vn[zr],fa=Ar(ra,Xr),Ua=Nr%Hr,ya=Ua%fa.boundary,ia=Ua+ya;if(Nr+=ya,ia!==0&&Hr-ia<fa.storage)Nr+=Hr-ia;if(zr===0)jr=Nr;Nr+=fa.storage}let aa=Zr.type==="int"?Int32Array:Zr.type==="uint"?Uint32Array:Float32Array;Zr.__data=new aa((Nr-jr)/Float32Array.BYTES_PER_ELEMENT),Zr.__offset=jr}}let Br=Nr%Hr;if(Br>0)Nr+=Hr-Br;return Dr.__size=Nr,Dr.__cache={},this}function Ar(Dr,Fr){let Nr={boundary:0,storage:0};if(typeof Dr==="number"||typeof Dr==="boolean")Nr.boundary=4,Nr.storage=4;else if(Dr.isVector2)Nr.boundary=8,Nr.storage=8;else if(Dr.isVector3||Dr.isColor)Nr.boundary=16,Nr.storage=12;else if(Dr.isVector4)Nr.boundary=16,Nr.storage=16;else if(Dr.isMatrix3)Nr.boundary=16,Nr.storage=48;else if(Dr.isMatrix4)Nr.boundary=16,Nr.storage=64;else if(Dr.isTexture)r("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(Dr))Nr.boundary=16,Nr.storage=Dr.byteLength;else r("WebGLRenderer: Unsupported uniform value type.",Dr);if(Fr===!0)Nr.boundary=16,Nr.storage=Math.ceil(Nr.storage/16)*16;return Nr}function Qn(Dr){let Fr=Dr.target;Fr.removeEventListener("dispose",Qn),k.deleteBuffer(We[Fr.id]),delete We[Fr.id],delete Rt[Fr.id]}function $n(){for(let Dr in We)k.deleteBuffer(We[Dr]);We={},Rt={}}return{bind:It,update:en,dispose:$n}}var Cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function wg(){if(Ti===null)Ti=new de(Cg,16,16,P,b),Ti.name="DFG_LUT",Ti.minFilter=y,Ti.magFilter=y,Ti.wrapS=oe,Ti.wrapT=oe,Ti.generateMipmaps=!1,Ti.needsUpdate=!0;return Ti}class $l{constructor(k={}){let{canvas:Te=ar(),context:re=null,depth:Oe=!0,stencil:We=!1,alpha:Rt=!1,antialias:It=!1,premultipliedAlpha:en=!0,preserveDrawingBuffer:vr=!1,powerPreference:pr="default",failIfMajorPerformanceCaveat:Sr=!1,reversedDepthBuffer:Rr=!1,outputBufferType:br=v}=k;this.isWebGLRenderer=!0;let fr;if(re!==null){if(typeof WebGLRenderingContext<"u"&&re instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");fr=re.getContextAttributes().alpha}else fr=Rt;let rr=br,Ar=new Set([Qe,ye,_e]),Qn=new Set([v,x,K,F,Ht,Wt]),$n=new Uint32Array(4),Dr=new Int32Array(4),Fr={textures:[],min:[],max:[],resolution:[],intensity:[]},Nr=null,Hr=null,Br=[],Kn=[],ur=null;this.domElement=Te,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=N,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let yr=this,Kr=!1,Wr=null,Zr=null,Vn=null,Xr=null;this._outputColorSpace=Et;let jr=0,aa=0,zr=null,da=-1,ra=null,fa=new u,Ua=new u,ya=null,ia=new s(0),pa=0,{width:Da,height:za}=Te,Ha=1,Jr=null,Ta=null,Ma=new u(0,0,Da,za),ba=new u(0,0,Da,za),no=!1,ro=new Ge,Mo=new nn,_o=!1,Po=!1,Wo=new o,vo=new e,Lo=new u,Xo={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},No=!1;function $o(){return zr===null?Ha:1}let Gr=re;function pi(gr,kr){return Te.getContext(gr,kr)}let uo,ko,va,mo,Va,Xa,qo,Cr,mr,qr,ua,sa,ma,ga,ea,oa,xa,ka,Ir,na,la,ca,Aa;try{let gr={alpha:!0,depth:Oe,stencil:We,antialias:It,premultipliedAlpha:en,preserveDrawingBuffer:vr,powerPreference:pr,failIfMajorPerformanceCaveat:Sr};if("setAttribute"in Te)Te.setAttribute("data-engine",`three.js r${Gt}`);if(Te.addEventListener("webglcontextlost",ha,!1),Te.addEventListener("webglcontextrestored",Ya,!1),Te.addEventListener("webglcontextcreationerror",Fa,!1),Gr===null){if(Gr=pi("webgl2",gr),Gr===null)if(pi("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}wa()}catch(gr){throw Te.removeEventListener("webglcontextlost",ha,!1),Te.removeEventListener("webglcontextrestored",Ya,!1),Te.removeEventListener("webglcontextcreationerror",Fa,!1),t("WebGLRenderer: "+gr.message),gr}function wa(){if(uo=new Hh(Gr),uo.init(),la=new Eg(Gr,uo),ko=new wh(Gr,uo,k,la),va=new Sg(Gr,uo),ko.reversedDepthBuffer&&Rr)va.buffers.depth.setReversed(!0);Zr=Gr.createFramebuffer(),Vn=Gr.createFramebuffer(),Xr=Gr.createFramebuffer(),mo=new zh(Gr),Va=new og,Xa=new vg(Gr,uo,va,Va,ko,la,mo),qo=new Bh(yr),Cr=new Gc(Gr),ca=new Rh(Gr,Cr),mr=new kh(Gr,Cr,mo,ca),qr=new Wh(Gr,mr,Cr,ca,mo),ka=new Vh(Gr,ko,Xa),ea=new Ph(Va),ua=new ag(yr,qo,uo,ko,ca,ea),sa=new Ag(yr,Va),ma=new sg,ga=new pg(uo),xa=new Ah(yr,qo,va,qr,fr,en),oa=new _g(yr,qr,ko),Aa=new Rg(Gr,mo,ko,va),Ir=new Ch(Gr,uo,mo),na=new Gh(Gr,uo,mo),mo.programs=ua.programs,yr.capabilities=ko,yr.extensions=uo,yr.properties=Va,yr.renderLists=ma,yr.shadowMap=oa,yr.state=va,yr.info=mo}if(rr!==v)ur=new qh(rr,Te.width,Te.height,It,Oe,We);let La=new ed(yr,Gr);this.xr=La,this.getContext=function(){return Gr},this.getContextAttributes=function(){return Gr.getContextAttributes()},this.forceContextLoss=function(){let gr=uo.get("WEBGL_lose_context");if(gr)gr.loseContext()},this.forceContextRestore=function(){let gr=uo.get("WEBGL_lose_context");if(gr)gr.restoreContext()},this.getPixelRatio=function(){return Ha},this.setPixelRatio=function(gr){if(gr===void 0||gr===Ha)return;Ha=gr,this.setSize(Da,za,!1)},this.getSize=function(gr){return gr.set(Da,za)},this.setSize=function(gr,kr,Qr=!0){if(La.isPresenting){r("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Da=gr,za=kr,Te.width=Math.floor(gr*Ha),Te.height=Math.floor(kr*Ha),Qr===!0)Te.style.width=gr+"px",Te.style.height=kr+"px";if(ur!==null)ur.setSize(Te.width,Te.height);this.setViewport(0,0,gr,kr)},this.getDrawingBufferSize=function(gr){return gr.set(Da*Ha,za*Ha).floor()},this.setDrawingBufferSize=function(gr,kr,Qr){if(Da=gr,za=kr,Ha=Qr,Te.width=Math.floor(gr*Qr),Te.height=Math.floor(kr*Qr),ur!==null)ur.setSize(Te.width,Te.height);this.setViewport(0,0,gr,kr)},this.setEffects=function(gr){if(rr===v){t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(gr){for(let kr=0;kr<gr.length;kr++)if(gr[kr].isOutputPass===!0){r("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ur.setEffects(gr||[])},this.getCurrentViewport=function(gr){return gr.copy(fa)},this.getViewport=function(gr){return gr.copy(Ma)},this.setViewport=function(gr,kr,Qr,Yr){if(gr.isVector4)Ma.set(gr.x,gr.y,gr.z,gr.w);else Ma.set(gr,kr,Qr,Yr);va.viewport(fa.copy(Ma).multiplyScalar($o()).round())},this.getScissor=function(gr){return gr.copy(ba)},this.setScissor=function(gr,kr,Qr,Yr){if(gr.isVector4)ba.set(gr.x,gr.y,gr.z,gr.w);else ba.set(gr,kr,Qr,Yr);va.scissor(Ua.copy(ba).multiplyScalar($o()).round())},this.getScissorTest=function(){return no},this.setScissorTest=function(gr){va.setScissorTest(no=gr)},this.setOpaqueSort=function(gr){Jr=gr},this.setTransparentSort=function(gr){Ta=gr},this.getClearColor=function(gr){return gr.copy(xa.getClearColor())},this.setClearColor=function(){xa.setClearColor(...arguments)},this.getClearAlpha=function(){return xa.getClearAlpha()},this.setClearAlpha=function(){xa.setClearAlpha(...arguments)},this.clear=function(gr=!0,kr=!0,Qr=!0){let Yr=0;if(gr){let $r=!1;if(zr!==null){let _a=zr.texture.format;$r=Ar.has(_a)}if($r){let _a=zr.texture.type,Na=Qn.has(_a),Sa=xa.getClearColor(),Pa=xa.getClearAlpha(),{r:Ga,g:Wa,b:eo}=Sa;if(Na)$n[0]=Ga,$n[1]=Wa,$n[2]=eo,$n[3]=Pa,Gr.clearBufferuiv(Gr.COLOR,0,$n);else Dr[0]=Ga,Dr[1]=Wa,Dr[2]=eo,Dr[3]=Pa,Gr.clearBufferiv(Gr.COLOR,0,Dr)}else Yr|=Gr.COLOR_BUFFER_BIT}if(kr)Yr|=Gr.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Qr)Yr|=Gr.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Yr!==0)Gr.clear(Yr)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(gr){gr.setRenderer(this),Wr=gr},this.dispose=function(){if(Te.removeEventListener("webglcontextlost",ha,!1),Te.removeEventListener("webglcontextrestored",Ya,!1),Te.removeEventListener("webglcontextcreationerror",Fa,!1),ur!==null)ur.dispose();xa.dispose(),ma.dispose(),ga.dispose(),Xa.dispose(),Va.dispose(),qo.dispose(),qr.dispose(),mr.dispose(),ca.dispose(),Aa.dispose(),ua.dispose(),La.dispose(),La.removeEventListener("sessionstart",au),La.removeEventListener("sessionend",ou),rs.stop()};function ha(gr){gr.preventDefault(),Nt("WebGLRenderer: Context Lost."),Kr=!0}function Ya(){Nt("WebGLRenderer: Context Restored."),Kr=!1;let gr=mo.autoReset,kr=oa.enabled,Qr=oa.autoUpdate,Yr=oa.needsUpdate,$r=oa.type;wa(),mo.autoReset=gr,oa.enabled=kr,oa.autoUpdate=Qr,oa.needsUpdate=Yr,oa.type=$r}function Fa(gr){t("WebGLRenderer: A WebGL context could not be created. Reason: ",gr.statusMessage)}function Ra(gr){let kr=gr.target;kr.removeEventListener("dispose",Ra),ja(kr)}function ja(gr){yo(gr),Va.remove(gr)}function yo(gr){let kr=Va.get(gr).programs;if(kr!==void 0){if(kr.forEach(function(Qr){ua.releaseProgram(Qr)}),gr.isShaderMaterial||gr.isNodeMaterial)ua.releaseShaderCache(gr)}}this.renderBufferDirect=function(gr,kr,Qr,Yr,$r,_a){if(kr===null)kr=Xo;let Na=$r.isMesh&&$r.matrixWorld.determinantAffine()<0,Sa=Lc(gr,kr,Qr,Yr,$r);va.setMaterial(Yr,Na);let Pa=Qr.index,Ga=1;if(Yr.wireframe===!0){if(Pa=mr.getWireframeAttribute(Qr),Pa===void 0)return;Ga=2}let Wa=Qr.drawRange,eo=Qr.attributes.position,Oa=Wa.start*Ga,Qa=(Wa.start+Wa.count)*Ga;if(_a!==null)Oa=Math.max(Oa,_a.start*Ga),Qa=Math.min(Qa,(_a.start+_a.count)*Ga);if(Pa!==null)Oa=Math.max(Oa,0),Qa=Math.min(Qa,Pa.count);else if(eo!==void 0&&eo!==null)Oa=Math.max(Oa,0),Qa=Math.min(Qa,eo.count);let To=Qa-Oa;if(To<0||To===1/0)return;ca.setup($r,Yr,Sa,Qr,Pa);let ho,co=Ir;if(Pa!==null)ho=Cr.get(Pa),co=na,co.setIndex(ho);if($r.isMesh)if(Yr.wireframe===!0)va.setLineWidth(Yr.wireframeLinewidth*$o()),co.setMode(Gr.LINES);else co.setMode(Gr.TRIANGLES);else if($r.isLine){let Ko=Yr.linewidth;if(Ko===void 0)Ko=1;if(va.setLineWidth(Ko*$o()),$r.isLineSegments)co.setMode(Gr.LINES);else if($r.isLineLoop)co.setMode(Gr.LINE_LOOP);else co.setMode(Gr.LINE_STRIP)}else if($r.isPoints)co.setMode(Gr.POINTS);else if($r.isSprite)co.setMode(Gr.TRIANGLES);if($r.isBatchedMesh)if(!uo.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ko,_multiDrawCounts:Ia,_multiDrawCount:jo}=$r,io=Pa?Cr.get(Pa).bytesPerElement:1,as=Va.get(Yr).currentProgram.getUniforms();for(let Yo=0;Yo<jo;Yo++)as.setValue(Gr,"_gl_DrawID",Yo),co.render(Ko[Yo]/io,Ia[Yo])}else co.renderMultiDraw($r._multiDrawStarts,$r._multiDrawCounts,$r._multiDrawCount);else if($r.isInstancedMesh)co.renderInstances(Oa,To,$r.count);else if(Qr.isInstancedBufferGeometry){let Ko=Qr._maxInstanceCount!==void 0?Qr._maxInstanceCount:1/0,Ia=Math.min(Qr.instanceCount,Ko);co.renderInstances(Oa,To,Ia)}else co.render(Oa,To)};function si(gr,kr,Qr,Yr){if(Wr!==null&&gr.isNodeMaterial)Wr.setObject(Yr,gr);if(_o===!0)ea.setState(gr,Qr,!1);if(gr.transparent===!0&&gr.side===p&&gr.forceSinglePass===!1)gr.side=m,gr.needsUpdate=!0,Bs(gr,kr,Yr),gr.side=J,gr.needsUpdate=!0,Bs(gr,kr,Yr),gr.side=p;else Bs(gr,kr,Yr)}this.compile=function(gr,kr,Qr=null){if(Qr===null)Qr=gr;if(Wr!==null)Wr.renderStart(gr,kr,Qr);if(Hr=ga.get(Qr),Hr.init(kr),Kn.push(Hr),Qr.traverseVisible(function($r){if($r.isLight&&$r.layers.test(kr.layers)){if(Hr.pushLight($r),$r.castShadow)Hr.pushShadow($r)}}),gr!==Qr)gr.traverseVisible(function($r){if($r.isLight&&$r.layers.test(kr.layers)){if(Hr.pushLight($r),$r.castShadow)Hr.pushShadow($r)}});if(Hr.setupLights(),Wr!==null)Wr.updateLights(Hr.state.lightsArray);if(Po=this.localClippingEnabled,_o=ea.init(this.clippingPlanes,Po),_o===!0)ea.setGlobalState(this.clippingPlanes,kr);if(Wr!==null)oa.render(Hr.state.shadowsArray,Qr,kr);let Yr=new Set;if(gr.traverse(function($r){if(!($r.isMesh||$r.isPoints||$r.isLine||$r.isSprite))return;let _a=$r.material;if(_a)if(Array.isArray(_a))for(let Na=0;Na<_a.length;Na++){let Sa=_a[Na];si(Sa,Qr,kr,$r),Yr.add(Sa)}else si(_a,Qr,kr,$r),Yr.add(_a)}),Hr=Kn.pop(),Wr!==null)Wr.renderEnd();return Yr},this.compileAsync=function(gr,kr,Qr=null){let Yr=this.compile(gr,kr,Qr);return new Promise(($r)=>{function _a(){if(Yr.forEach(function(Na){let Pa=Va.get(Na).currentProgram;if(Pa===void 0||Pa.isReady())Yr.delete(Na)}),Yr.size===0){$r(gr);return}setTimeout(_a,10)}if(uo.get("KHR_parallel_shader_compile")!==null)_a();else setTimeout(_a,10)})};let Vl=null;function wc(gr){if(Vl)Vl(gr)}function au(){rs.stop()}function ou(){rs.start()}let rs=new Fu;if(rs.setAnimationLoop(wc),typeof self<"u")rs.setContext(self);this.setAnimationLoop=function(gr){Vl=gr,La.setAnimationLoop(gr),gr===null?rs.stop():rs.start()},La.addEventListener("sessionstart",au),La.addEventListener("sessionend",ou),this.render=function(gr,kr){if(kr!==void 0&&kr.isCamera!==!0){t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Kr===!0)return;if(Wr!==null)Wr.renderStart(gr,kr);let Qr=La.enabled===!0&&La.isPresenting===!0,Yr=ur!==null&&(zr===null||Qr)&&ur.begin(yr,zr);if(gr.matrixWorldAutoUpdate===!0)gr.updateMatrixWorld();if(kr.parent===null&&kr.matrixWorldAutoUpdate===!0)kr.updateMatrixWorld();if(La.enabled===!0&&La.isPresenting===!0&&(ur===null||ur.isCompositing()===!1)){if(La.cameraAutoUpdate===!0)La.updateCamera(kr);kr=La.getCamera()}if(gr.isScene===!0)gr.onBeforeRender(yr,gr,kr,zr);if(Hr=ga.get(gr,Kn.length),Hr.init(kr),Hr.state.textureUnits=Xa.getTextureUnits(),Kn.push(Hr),Wo.multiplyMatrices(kr.projectionMatrix,kr.matrixWorldInverse),kr.isArrayCamera)Mo.setFromArrayCamera(kr);else ro.setFromProjectionMatrix(Wo,Ie,kr.reversedDepth);if(Po=this.localClippingEnabled,_o=ea.init(this.clippingPlanes,Po),Nr=ma.get(gr,Br.length),Nr.init(),Br.push(Nr),this.info.render.frame++,La.enabled===!0&&La.isPresenting===!0){let Na=yr.xr.getDepthSensingMesh();if(Na!==null)Wl(Na,kr,-1/0,yr.sortObjects)}if(Wl(gr,kr,0,yr.sortObjects),Nr.finish(),Wr!==null)Wr.updateLights(Hr.state.lightsArray);if(yr.sortObjects===!0)Nr.sort(Jr,Ta);if(No=La.enabled===!1||La.isPresenting===!1||La.hasDepthSensing()===!1,No)xa.addToRenderList(Nr,gr);if(this.info.autoReset===!0)this.info.reset();if(_o===!0)ea.beginShadows();let $r=Hr.state.shadowsArray;if(oa.render($r,gr,kr),_o===!0)ea.endShadows();if((Yr&&ur.hasRenderPass())===!1){let Na=Nr.opaque,Sa=Nr.transmissive;if(Hr.setupLights(),kr.isArrayCamera){let Pa=kr.cameras;if(Sa.length>0)for(let Ga=0,Wa=Pa.length;Ga<Wa;Ga++){let eo=Pa[Ga];su(Na,Sa,gr,eo)}if(No)xa.render(gr);for(let Ga=0,Wa=Pa.length;Ga<Wa;Ga++){let eo=Pa[Ga];iu(Nr,gr,eo,eo.viewport)}}else{if(Sa.length>0)su(Na,Sa,gr,kr);if(No)xa.render(gr);iu(Nr,gr,kr)}}if(zr!==null&&aa===0)Xa.updateMultisampleRenderTarget(zr),Xa.updateRenderTargetMipmap(zr);if(Yr)ur.end(yr);if(gr.isScene===!0)gr.onAfterRender(yr,gr,kr);if(ca.resetDefaultState(),da=-1,ra=null,Kn.pop(),Kn.length>0){if(Hr=Kn[Kn.length-1],Xa.setTextureUnits(Hr.state.textureUnits),_o===!0)ea.setGlobalState(yr.clippingPlanes,Hr.state.camera)}else Hr=null;if(Br.pop(),Br.length>0)Nr=Br[Br.length-1];else Nr=null;if(Wr!==null)Wr.renderEnd()};function Wl(gr,kr,Qr,Yr){if(gr.visible===!1)return;if(gr.layers.test(kr.layers)){if(gr.isGroup)Qr=gr.renderOrder;else if(gr.isLOD){if(gr.autoUpdate===!0)gr.update(kr)}else if(gr.isLight){if(Hr.pushLight(gr),gr.castShadow)Hr.pushShadow(gr)}else if(gr.isSprite){let Na=kr.isArrayCamera?Mo:ro;if(!gr.frustumCulled||gr.intersectsFrustum(Na)){if(Yr)Lo.setFromMatrixPosition(gr.matrixWorld).applyMatrix4(Wo);let Sa=qr.update(gr),Pa=gr.material;if(Pa.visible)Nr.push(gr,Sa,Pa,Qr,Lo.z,null,kr)}}else if(gr.isMesh||gr.isLine||gr.isPoints){let Na=kr.isArrayCamera?Mo:ro;if(!gr.frustumCulled||gr.intersectsFrustum(Na)){let Sa=qr.update(gr),Pa=gr.material;if(Yr){if(gr.boundingSphere!==void 0){if(gr.boundingSphere===null)gr.computeBoundingSphere();Lo.copy(gr.boundingSphere.center)}else{if(Sa.boundingSphere===null)Sa.computeBoundingSphere();Lo.copy(Sa.boundingSphere.center)}Lo.applyMatrix4(gr.matrixWorld).applyMatrix4(Wo)}if(Array.isArray(Pa)){let Ga=Sa.groups;for(let Wa=0,eo=Ga.length;Wa<eo;Wa++){let Oa=Ga[Wa],Qa=Pa[Oa.materialIndex];if(Qa&&Qa.visible)Nr.push(gr,Sa,Qa,Qr,Lo.z,Oa,kr)}}else if(Pa.visible)Nr.push(gr,Sa,Pa,Qr,Lo.z,null,kr)}}}let _a=gr.children;for(let Na=0,Sa=_a.length;Na<Sa;Na++)Wl(_a[Na],kr,Qr,Yr)}function iu(gr,kr,Qr,Yr){let{opaque:$r,transmissive:_a,transparent:Na}=gr;if(Hr.setupLightsView(Qr),_o===!0)ea.setGlobalState(yr.clippingPlanes,Qr);if(Yr)va.viewport(fa.copy(Yr));if($r.length>0)ll($r,kr,Qr);if(_a.length>0)ll(_a,kr,Qr);if(Na.length>0)ll(Na,kr,Qr);va.buffers.depth.setTest(!0),va.buffers.depth.setMask(!0),va.buffers.color.setMask(!0),va.setPolygonOffset(!1)}function su(gr,kr,Qr,Yr){if((Qr.isScene===!0?Qr.overrideMaterial:null)!==null)return;if(Hr.state.transmissionRenderTarget[Yr.id]===void 0){let Oa=uo.has("EXT_color_buffer_half_float")||uo.has("EXT_color_buffer_float");Hr.state.transmissionRenderTarget[Yr.id]=new ce(1,1,{generateMipmaps:!0,type:Oa?b:v,minFilter:z,samples:Math.max(4,ko.samples),stencilBuffer:We,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.workingColorSpace})}let _a=Hr.state.transmissionRenderTarget[Yr.id],Na=Yr.viewport||fa;_a.setSize(Na.z*yr.transmissionResolutionScale,Na.w*yr.transmissionResolutionScale);let Sa=yr.getRenderTarget(),Pa=yr.getActiveCubeFace(),Ga=yr.getActiveMipmapLevel();if(yr.setRenderTarget(_a),yr.getClearColor(ia),pa=yr.getClearAlpha(),pa<1)yr.setClearColor(16777215,0.5);if(yr.clear(),No)xa.render(Qr);let Wa=yr.toneMapping;yr.toneMapping=N;let eo=Yr.viewport;if(Yr.viewport!==void 0)Yr.viewport=void 0;if(Hr.setupLightsView(Yr),_o===!0)ea.setGlobalState(yr.clippingPlanes,Yr);if(ll(gr,Qr,Yr),Xa.updateMultisampleRenderTarget(_a),Xa.updateRenderTargetMipmap(_a),uo.has("WEBGL_multisampled_render_to_texture")===!1){let Oa=!1;for(let Qa=0,To=kr.length;Qa<To;Qa++){let ho=kr[Qa],{object:co,geometry:Ko,material:Ia,group:jo}=ho;if(Ia.side===p&&co.layers.test(Yr.layers)){let io=Ia.side;Ia.side=m,Ia.needsUpdate=!0,lu(co,Qr,Yr,Ko,Ia,jo),Ia.side=io,Ia.needsUpdate=!0,Oa=!0}}if(Oa===!0)Xa.updateMultisampleRenderTarget(_a),Xa.updateRenderTargetMipmap(_a)}if(yr.setRenderTarget(Sa,Pa,Ga),yr.setClearColor(ia,pa),eo!==void 0)Yr.viewport=eo;yr.toneMapping=Wa}function ll(gr,kr,Qr){let Yr=kr.isScene===!0?kr.overrideMaterial:null;for(let $r=0,_a=gr.length;$r<_a;$r++){let Na=gr[$r],{object:Sa,geometry:Pa,group:Ga}=Na,Wa=Na.material;if(Wa.allowOverride===!0&&Yr!==null)Wa=Yr;if(Sa.layers.test(Qr.layers))lu(Sa,kr,Qr,Pa,Wa,Ga)}}function lu(gr,kr,Qr,Yr,$r,_a){if(Wr!==null&&$r.isNodeMaterial)Wr.setObject(gr,$r);if(gr.onBeforeRender(yr,kr,Qr,Yr,$r,_a),gr.modelViewMatrix.multiplyMatrices(Qr.matrixWorldInverse,gr.matrixWorld),gr.normalMatrix.getNormalMatrix(gr.modelViewMatrix),$r.onBeforeRender(yr,kr,Qr,Yr,gr,_a),$r.transparent===!0&&$r.side===p&&$r.forceSinglePass===!1)$r.side=m,$r.needsUpdate=!0,yr.renderBufferDirect(Qr,kr,Yr,$r,gr,_a),$r.side=J,$r.needsUpdate=!0,yr.renderBufferDirect(Qr,kr,Yr,$r,gr,_a),$r.side=p;else yr.renderBufferDirect(Qr,kr,Yr,$r,gr,_a);gr.onAfterRender(yr,kr,Qr,Yr,$r,_a)}function fu(gr){let kr=0;for(let Qr of gr)if(Qr.texture!==null)kr++;return kr}function Bs(gr,kr,Qr){if(kr.isScene!==!0)kr=Xo;let Yr=Va.get(gr),$r=Hr.state.lights,_a=Hr.state.shadowsArray,Na=$r.state.version,Sa=ua.getParameters(gr,$r.state,_a,kr,Qr,Hr.state.lightProbeGridArray),Pa=ua.getProgramCacheKey(Sa),Ga=Yr.programs;Yr.environment=gr.isMeshStandardMaterial||gr.isMeshLambertMaterial||gr.isMeshPhongMaterial?kr.environment:null,Yr.fog=kr.fog;let Wa=gr.isMeshStandardMaterial||gr.isMeshLambertMaterial&&!gr.envMap||gr.isMeshPhongMaterial&&!gr.envMap;if(Yr.envMap=qo.get(gr.envMap||Yr.environment,Wa),Yr.envMapRotation=Yr.environment!==null&&gr.envMap===null?kr.environmentRotation:gr.envMapRotation,Ga===void 0)gr.addEventListener("dispose",Ra),Ga=new Map,Yr.programs=Ga,Yr.programVariants=new Map;let eo=Ga.get(Pa);if(eo!==void 0){if(Yr.currentProgram===eo&&Yr.lightsStateVersion===Na)return du(gr,Sa),eo}else{if(Sa.uniforms=ua.getUniforms(gr),Wr!==null&&gr.isNodeMaterial)Wr.build(gr,Qr,Sa);gr.onBeforeCompile(Sa,yr),eo=ua.acquireProgram(Sa,Pa),Ga.set(Pa,eo),Yr.uniforms=Sa.uniforms}let Oa=Yr.uniforms;if(!gr.isShaderMaterial&&!gr.isRawShaderMaterial||gr.clipping===!0)Oa.clippingPlanes=ea.uniform;if(du(gr,Sa),Yr.needsLights=Dc(gr),Yr.lightsStateVersion=Na,Yr.needsLights)Oa.ambientLightColor.value=$r.state.ambient,Oa.sunLights.value=$r.state.sun,Oa.sunLightShadows.value=$r.state.sunShadow,Oa.directionalLights.value=$r.state.directional,Oa.directionalLightShadows.value=$r.state.directionalShadow,Oa.spotLights.value=$r.state.spot,Oa.spotLightShadows.value=$r.state.spotShadow,Oa.rectAreaLights.value=$r.state.rectArea,Oa.ltc_1.value=$r.state.rectAreaLTC1,Oa.ltc_2.value=$r.state.rectAreaLTC2,Oa.pointLights.value=$r.state.point,Oa.pointLightShadows.value=$r.state.pointShadow,Oa.hemisphereLights.value=$r.state.hemi,Oa.sunShadowMatrix.value=$r.state.sunShadowMatrix,Oa.sunShadowCascade.value=$r.state.sunShadowCascade,Oa.directionalShadowMatrix.value=$r.state.directionalShadowMatrix,Oa.spotLightMatrix.value=$r.state.spotLightMatrix,Oa.spotLightMap.value=$r.state.spotLightMap,Oa.pointShadowMatrix.value=$r.state.pointShadowMatrix;return Yr.numLightProbeGrids=fu(Hr.state.lightProbeGridArray),Yr.currentProgram=eo,Yr.uniformsList=null,eo}function Pc(gr,kr,Qr,Yr,$r){let _a=Va.get(gr),Na=_a.currentProgram.id+","+Yr+","+$r,Sa=_a.programVariants.get(Na);if(Sa===void 0)Sa=Bs(gr,kr,Qr),_a.programVariants.set(Na,Sa);else _a.currentProgram=Sa,_a.uniformsList=null,_a.outputColorSpace=Yr,_a.toneMapping=$r;return Sa}function uu(gr){if(gr.uniformsList===null){let kr=gr.currentProgram.getUniforms();gr.uniformsList=Gs.seqWithValue(kr.seq,gr.uniforms)}return gr.uniformsList}function du(gr,kr){let Qr=Va.get(gr);Qr.outputColorSpace=kr.outputColorSpace,Qr.batching=kr.batching,Qr.batchingColor=kr.batchingColor,Qr.instancing=kr.instancing,Qr.instancingColor=kr.instancingColor,Qr.instancingMorph=kr.instancingMorph,Qr.skinning=kr.skinning,Qr.morphTargets=kr.morphTargets,Qr.morphNormals=kr.morphNormals,Qr.morphColors=kr.morphColors,Qr.morphTargetsCount=kr.morphTargetsCount,Qr.numClippingPlanes=kr.numClippingPlanes,Qr.numIntersection=kr.numClipIntersection,Qr.vertexAlphas=kr.vertexAlphas,Qr.vertexTangents=kr.vertexTangents,Qr.toneMapping=kr.toneMapping}function Lc(gr,kr,Qr,Yr,$r){if(kr.isScene!==!0)kr=Xo;Xa.resetTextureUnits();let _a=kr.fog,Na=Yr.isMeshStandardMaterial||Yr.isMeshLambertMaterial||Yr.isMeshPhongMaterial?kr.environment:null,Sa=zr===null?yr.outputColorSpace:zr.isXRRenderTarget===!0?zr.texture.colorSpace:a.workingColorSpace,Pa=Yr.isMeshStandardMaterial||Yr.isMeshLambertMaterial&&!Yr.envMap||Yr.isMeshPhongMaterial&&!Yr.envMap,Ga=qo.get(Yr.envMap||Na,Pa),Wa=Yr.vertexColors===!0&&!!Qr.attributes.color&&Qr.attributes.color.itemSize===4,eo=!!Qr.attributes.tangent&&(!!Yr.normalMap||Yr.anisotropy>0),Oa=!!Qr.morphAttributes.position,Qa=!!Qr.morphAttributes.normal,To=!!Qr.morphAttributes.color,ho=N;if(Yr.toneMapped){if(zr===null||zr.isXRRenderTarget===!0)ho=yr.toneMapping}let co=Qr.morphAttributes.position||Qr.morphAttributes.normal||Qr.morphAttributes.color,Ko=co!==void 0?co.length:0,Ia=Va.get(Yr),jo=Hr.state.lights;if(_o===!0){if(Po===!0||gr!==ra){let So=gr===ra&&Yr.id===da;ea.setState(Yr,gr,So)}}let io=!1,as=!1;if(Yr.version===Ia.__version){if(Ia.needsLights&&Ia.lightsStateVersion!==jo.state.version)io=!0;else if($r.isBatchedMesh&&Ia.batching===!1)io=!0;else if(!$r.isBatchedMesh&&Ia.batching===!0)io=!0;else if($r.isBatchedMesh&&Ia.batchingColor===!0&&$r._colorsTexture===null)io=!0;else if($r.isBatchedMesh&&Ia.batchingColor===!1&&$r._colorsTexture!==null)io=!0;else if($r.isInstancedMesh&&Ia.instancing===!1)io=!0;else if(!$r.isInstancedMesh&&Ia.instancing===!0)io=!0;else if($r.isSkinnedMesh&&Ia.skinning===!1)io=!0;else if(!$r.isSkinnedMesh&&Ia.skinning===!0)io=!0;else if($r.isInstancedMesh&&Ia.instancingColor===!0&&$r.instanceColor===null)io=!0;else if($r.isInstancedMesh&&Ia.instancingColor===!1&&$r.instanceColor!==null)io=!0;else if($r.isInstancedMesh&&Ia.instancingMorph===!0&&$r.morphTexture===null)io=!0;else if($r.isInstancedMesh&&Ia.instancingMorph===!1&&$r.morphTexture!==null)io=!0;else if(Ia.envMap!==Ga)io=!0;else if(Yr.fog===!0&&Ia.fog!==_a)io=!0;else if(Ia.numClippingPlanes!==void 0&&(Ia.numClippingPlanes!==ea.numPlanes||Ia.numIntersection!==ea.numIntersection))io=!0;else if(Ia.vertexAlphas!==Wa)io=!0;else if(Ia.vertexTangents!==eo)io=!0;else if(Ia.morphTargets!==Oa)io=!0;else if(Ia.morphNormals!==Qa)io=!0;else if(Ia.morphColors!==To)io=!0;else if(Ia.morphTargetsCount!==Ko)io=!0;else if(Ia.numLightProbeGrids!==fu(Hr.state.lightProbeGridArray))io=!0;else if(Ia.outputColorSpace!==Sa||Ia.toneMapping!==ho)as=!0}else io=!0,Ia.__version=Yr.version;let Yo=Ia.currentProgram;if(io===!0||as===!0){if(Yo=as===!0?Pc(Yr,kr,$r,Sa,ho):Bs(Yr,kr,$r),Wr&&Yr.isNodeMaterial)Wr.onUpdateProgram(Yr,Yo,Ia)}let fl=!1,Vi=!1,is=!1,oo=Yo.getUniforms(),Go=Ia.uniforms;if(va.useProgram(Yo.program))fl=!0,Vi=!0,is=!0;if(Yr.id!==da)da=Yr.id,Vi=!0;if(fl||ra!==gr){if(va.buffers.depth.getReversed()&&gr.reversedDepth!==!0)gr._reversedDepth=!0,gr.updateProjectionMatrix();oo.setValue(Gr,"projectionMatrix",gr.projectionMatrix),oo.setValue(Gr,"viewMatrix",gr.matrixWorldInverse);let Io=oo.map.cameraPosition;if(Io!==void 0)Io.setValue(Gr,vo.setFromMatrixPosition(gr.matrixWorld));if(ko.logarithmicDepthBuffer)oo.setValue(Gr,"logDepthBufFC",2/(Math.log(gr.far+1)/Math.LN2));if(Yr.isMeshPhongMaterial||Yr.isMeshToonMaterial||Yr.isMeshLambertMaterial||Yr.isMeshBasicMaterial||Yr.isMeshStandardMaterial||Yr.isShaderMaterial)oo.setValue(Gr,"isOrthographic",gr.isOrthographicCamera===!0);if(ra!==gr)ra=gr,Vi=!0,is=!0}if(Ia.needsLights){if(jo.state.sunShadowMap.length>0)oo.setValue(Gr,"sunShadowMap",jo.state.sunShadowMap,Xa);if(jo.state.directionalShadowMap.length>0)oo.setValue(Gr,"directionalShadowMap",jo.state.directionalShadowMap,Xa);if(jo.state.spotShadowMap.length>0)oo.setValue(Gr,"spotShadowMap",jo.state.spotShadowMap,Xa);if(jo.state.pointShadowMap.length>0)oo.setValue(Gr,"pointShadowMap",jo.state.pointShadowMap,Xa)}if($r.isSkinnedMesh){oo.setOptional(Gr,$r,"bindMatrix"),oo.setOptional(Gr,$r,"bindMatrixInverse");let So=$r.skeleton;if(So){if(So.boneTexture===null)So.computeBoneTexture();oo.setValue(Gr,"boneTexture",So.boneTexture,Xa)}}if($r.isBatchedMesh){if(oo.setOptional(Gr,$r,"batchingTexture"),oo.setValue(Gr,"batchingTexture",$r._matricesTexture,Xa),oo.setOptional(Gr,$r,"batchingIdTexture"),oo.setValue(Gr,"batchingIdTexture",$r._indirectTexture,Xa),oo.setOptional(Gr,$r,"batchingColorTexture"),$r._colorsTexture!==null)oo.setValue(Gr,"batchingColorTexture",$r._colorsTexture,Xa)}let mi=Qr.morphAttributes;if(mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)ka.update($r,Qr,Yo);if(Vi||Ia.receiveShadow!==$r.receiveShadow)Ia.receiveShadow=$r.receiveShadow,oo.setValue(Gr,"receiveShadow",$r.receiveShadow);if((Yr.isMeshStandardMaterial||Yr.isMeshLambertMaterial||Yr.isMeshPhongMaterial)&&Yr.envMap===null&&kr.environment!==null)Go.envMapIntensity.value=kr.environmentIntensity;if(Go.dfgLUT!==void 0)Go.dfgLUT.value=wg();if(Vi){if(oo.setValue(Gr,"toneMappingExposure",yr.toneMappingExposure),Ia.needsLights)yc(Go,is);if(_a&&Yr.fog===!0)sa.refreshFogUniforms(Go,_a);if(sa.refreshMaterialUniforms(Go,Yr,Ha,za,Hr.state.transmissionRenderTarget[gr.id]),Ia.needsLights&&Ia.numLightProbeGrids>0){let So=Fr,Io=0;for(let Mi of Hr.state.lightProbeGridArray){if(Mi.texture===null)continue;So.textures[Io]=Mi.texture,So.min[Io]=Mi.boundingBox.min,So.max[Io]=Mi.boundingBox.max,So.resolution[Io]=Mi.resolution,So.intensity[Io]=Mi.intensity,Io++}for(let Mi in So)So[Mi].length=Io;Go.probesSH.value=So.textures,Go.probesMin.value=So.min,Go.probesMax.value=So.max,Go.probesResolution.value=So.resolution,Go.probesIntensity.value=So.intensity}Gs.upload(Gr,uu(Ia),Go,Xa)}if(Yr.isShaderMaterial&&Yr.uniformsNeedUpdate===!0)Gs.upload(Gr,uu(Ia),Go,Xa),Yr.uniformsNeedUpdate=!1;if(Yr.isSpriteMaterial)oo.setValue(Gr,"center",$r.center);if(oo.setValue(Gr,"modelViewMatrix",$r.modelViewMatrix),oo.setValue(Gr,"normalMatrix",$r.normalMatrix),oo.setValue(Gr,"modelMatrix",$r.matrixWorld),Yr.uniformsGroups!==void 0){let So=Yr.uniformsGroups;for(let Io=0,Mi=So.length;Io<Mi;Io++){let pu=So[Io];Aa.update(pu,Yo),Aa.bind(pu,Yo)}}return Yo}function yc(gr,kr){gr.ambientLightColor.needsUpdate=kr,gr.sunLights.needsUpdate=kr,gr.sunLightShadows.needsUpdate=kr,gr.directionalLights.needsUpdate=kr,gr.directionalLightShadows.needsUpdate=kr,gr.pointLights.needsUpdate=kr,gr.pointLightShadows.needsUpdate=kr,gr.spotLights.needsUpdate=kr,gr.spotLightShadows.needsUpdate=kr,gr.rectAreaLights.needsUpdate=kr,gr.hemisphereLights.needsUpdate=kr}function Dc(gr){return gr.isMeshLambertMaterial||gr.isMeshToonMaterial||gr.isMeshPhongMaterial||gr.isMeshStandardMaterial||gr.isShadowMaterial||gr.isShaderMaterial&&gr.lights===!0}this.getActiveCubeFace=function(){return jr},this.getActiveMipmapLevel=function(){return aa},this.getRenderTarget=function(){return zr},this.setRenderTargetTextures=function(gr,kr,Qr){let Yr=Va.get(gr);if(Yr.__autoAllocateDepthBuffer=gr.resolveDepthBuffer===!1,Yr.__autoAllocateDepthBuffer===!1)Yr.__useRenderToTexture=!1;Va.get(gr.texture).__webglTexture=kr,Va.get(gr.depthTexture).__webglTexture=Yr.__autoAllocateDepthBuffer?void 0:Qr,Yr.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(gr,kr){let Qr=Va.get(gr);Qr.__webglFramebuffer=kr,Qr.__useDefaultFramebuffer=kr===void 0},this.setRenderTarget=function(gr,kr=0,Qr=0){zr=gr,jr=kr,aa=Qr;let Yr=null,$r=!1,_a=!1;if(gr){let Sa=Va.get(gr);if(Sa.__useDefaultFramebuffer!==void 0){va.bindFramebuffer(Gr.FRAMEBUFFER,Sa.__webglFramebuffer),fa.copy(gr.viewport),Ua.copy(gr.scissor),ya=gr.scissorTest,va.viewport(fa),va.scissor(Ua),va.setScissorTest(ya),da=-1;return}else if(Sa.__webglFramebuffer===void 0)Xa.setupRenderTarget(gr);else if(Sa.__hasExternalTextures)Xa.rebindTextures(gr,Va.get(gr.texture).__webglTexture,Va.get(gr.depthTexture).__webglTexture);else if(gr.depthBuffer){let Wa=gr.depthTexture;if(Sa.__boundDepthTexture!==Wa){if(Wa!==null&&Va.has(Wa)&&(gr.width!==Wa.image.width||gr.height!==Wa.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xa.setupDepthRenderbuffer(gr)}}let Pa=gr.texture;if(Pa.isData3DTexture||Pa.isDataArrayTexture||Pa.isCompressedArrayTexture)_a=!0;let Ga=Va.get(gr).__webglFramebuffer;if(gr.isWebGLCubeRenderTarget){if(Array.isArray(Ga[kr]))Yr=Ga[kr][Qr];else Yr=Ga[kr];$r=!0}else if(gr.samples>0&&Xa.useMultisampledRTT(gr)===!1)Yr=Va.get(gr).__webglMultisampledFramebuffer;else if(Array.isArray(Ga))Yr=Ga[Qr];else Yr=Ga;fa.copy(gr.viewport),Ua.copy(gr.scissor),ya=gr.scissorTest}else fa.copy(Ma).multiplyScalar(Ha).round(),Ua.copy(ba).multiplyScalar(Ha).round(),ya=no;if(Qr!==0)Yr=Zr;if(va.bindFramebuffer(Gr.FRAMEBUFFER,Yr))va.drawBuffers(gr,Yr);if(va.viewport(fa),va.scissor(Ua),va.setScissorTest(ya),$r){let Sa=Va.get(gr.texture);Gr.framebufferTexture2D(Gr.FRAMEBUFFER,Gr.COLOR_ATTACHMENT0,Gr.TEXTURE_CUBE_MAP_POSITIVE_X+kr,Sa.__webglTexture,Qr)}else if(_a){let Sa=kr;for(let Pa=0;Pa<gr.textures.length;Pa++){let Ga=Va.get(gr.textures[Pa]);Gr.framebufferTextureLayer(Gr.FRAMEBUFFER,Gr.COLOR_ATTACHMENT0+Pa,Ga.__webglTexture,Qr,Sa)}}else if(gr!==null&&Qr!==0){let Sa=Va.get(gr.texture);Gr.framebufferTexture2D(Gr.FRAMEBUFFER,Gr.COLOR_ATTACHMENT0,Gr.TEXTURE_2D,Sa.__webglTexture,Qr)}da=-1};function cu(gr){let kr=Va.get(gr);if(kr.__readFormat!==gr.format||kr.__readType!==gr.type)kr.__readFormat=gr.format,kr.__readType=gr.type,kr.__formatReadable=ko.textureFormatReadable(gr.format),kr.__typeReadable=ko.textureTypeReadable(gr.type);return kr}if(this.readRenderTargetPixels=function(gr,kr,Qr,Yr,$r,_a,Na,Sa=0){if(!(gr&&gr.isWebGLRenderTarget)){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pa=Va.get(gr).__webglFramebuffer;if(gr.isWebGLCubeRenderTarget&&Na!==void 0)Pa=Pa[Na];if(Array.isArray(Pa))Pa=Pa[0];if(Pa){let Ga=va.getBoundFramebuffer(Gr.READ_FRAMEBUFFER);va.bindFramebuffer(Gr.READ_FRAMEBUFFER,Pa);try{let Wa=gr.textures[Sa],{format:eo,type:Oa}=Wa;if(gr.textures.length>1)Gr.readBuffer(Gr.COLOR_ATTACHMENT0+Sa);let Qa=cu(Wa);if(Qa.__formatReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qa.__typeReadable===!1){t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(kr>=0&&kr<=gr.width-Yr&&(Qr>=0&&Qr<=gr.height-$r))Gr.readPixels(kr,Qr,Yr,$r,la.convert(eo),la.convert(Oa),_a)}finally{va.bindFramebuffer(Gr.READ_FRAMEBUFFER,Ga)}}},this.readRenderTargetPixelsAsync=async function(gr,kr,Qr,Yr,$r,_a,Na,Sa=0){if(!(gr&&gr.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pa=Va.get(gr).__webglFramebuffer;if(gr.isWebGLCubeRenderTarget&&Na!==void 0)Pa=Pa[Na];if(Array.isArray(Pa))Pa=Pa[0];if(Pa)if(kr>=0&&kr<=gr.width-Yr&&(Qr>=0&&Qr<=gr.height-$r)){let Ga=va.getBoundFramebuffer(Gr.READ_FRAMEBUFFER);va.bindFramebuffer(Gr.READ_FRAMEBUFFER,Pa);let Wa=gr.textures[Sa],{format:eo,type:Oa}=Wa;if(gr.textures.length>1)Gr.readBuffer(Gr.COLOR_ATTACHMENT0+Sa);let Qa=cu(Wa);if(Qa.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qa.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let To=Gr.createBuffer();Gr.bindBuffer(Gr.PIXEL_PACK_BUFFER,To),Gr.bufferData(Gr.PIXEL_PACK_BUFFER,_a.byteLength,Gr.STREAM_READ),Gr.readPixels(kr,Qr,Yr,$r,la.convert(eo),la.convert(Oa),0),Gr.bindBuffer(Gr.PIXEL_PACK_BUFFER,null),va.bindFramebuffer(Gr.READ_FRAMEBUFFER,Ga);let ho=Gr.fenceSync(Gr.SYNC_GPU_COMMANDS_COMPLETE,0);return Gr.flush(),await os(Gr,ho,4),Gr.bindBuffer(Gr.PIXEL_PACK_BUFFER,To),Gr.getBufferSubData(Gr.PIXEL_PACK_BUFFER,0,_a),Gr.bindBuffer(Gr.PIXEL_PACK_BUFFER,null),Gr.deleteBuffer(To),Gr.deleteSync(ho),_a}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(gr,kr=null,Qr=0){let Yr=Math.pow(2,-Qr),$r=Math.floor(gr.image.width*Yr),_a=Math.floor(gr.image.height*Yr),Na=kr!==null?kr.x:0,Sa=kr!==null?kr.y:0;Xa.setTexture2D(gr,0),va.activeTexture(Gr.TEXTURE0),Gr.copyTexSubImage2D(Gr.TEXTURE_2D,Qr,0,0,Na,Sa,$r,_a),va.unbindTexture()},this.copyTextureToTexture=function(gr,kr,Qr=null,Yr=null,$r=0,_a=0){let Na,Sa,Pa,Ga,Wa,eo,Oa,Qa,To,ho=gr.isCompressedTexture?gr.mipmaps[_a]:gr.image;if(Qr!==null)Na=Qr.max.x-Qr.min.x,Sa=Qr.max.y-Qr.min.y,Pa=Qr.isBox3?Qr.max.z-Qr.min.z:1,Ga=Qr.min.x,Wa=Qr.min.y,eo=Qr.isBox3?Qr.min.z:0;else{let oo=Math.pow(2,-$r);if(Na=Math.floor(gr.width*oo),Sa=Math.floor(gr.height*oo),gr.isDataArrayTexture)Pa=ho.depth;else if(gr.isData3DTexture)Pa=Math.floor(ho.depth*oo);else Pa=1;Ga=0,Wa=0,eo=0}if(Yr!==null)Oa=Yr.x,Qa=Yr.y,To=Yr.z;else Oa=0,Qa=0,To=0;let co=la.convert(kr.format),Ko=la.convert(kr.type),Ia;if(kr.isData3DTexture)Xa.setTexture3D(kr,0),Ia=Gr.TEXTURE_3D;else if(kr.isDataArrayTexture||kr.isCompressedArrayTexture)Xa.setTexture2DArray(kr,0),Ia=Gr.TEXTURE_2D_ARRAY;else Xa.setTexture2D(kr,0),Ia=Gr.TEXTURE_2D;va.activeTexture(Gr.TEXTURE0),va.pixelStorei(Gr.UNPACK_FLIP_Y_WEBGL,kr.flipY),va.pixelStorei(Gr.UNPACK_PREMULTIPLY_ALPHA_WEBGL,kr.premultiplyAlpha),va.pixelStorei(Gr.UNPACK_ALIGNMENT,kr.unpackAlignment);let jo=va.getParameter(Gr.UNPACK_ROW_LENGTH),io=va.getParameter(Gr.UNPACK_IMAGE_HEIGHT),as=va.getParameter(Gr.UNPACK_SKIP_PIXELS),Yo=va.getParameter(Gr.UNPACK_SKIP_ROWS),fl=va.getParameter(Gr.UNPACK_SKIP_IMAGES);va.pixelStorei(Gr.UNPACK_ROW_LENGTH,ho.width),va.pixelStorei(Gr.UNPACK_IMAGE_HEIGHT,ho.height),va.pixelStorei(Gr.UNPACK_SKIP_PIXELS,Ga),va.pixelStorei(Gr.UNPACK_SKIP_ROWS,Wa),va.pixelStorei(Gr.UNPACK_SKIP_IMAGES,eo);let Vi=gr.isDataArrayTexture||gr.isData3DTexture,is=kr.isDataArrayTexture||kr.isData3DTexture;if(gr.isDepthTexture){let oo=Va.get(gr),Go=Va.get(kr),mi=Va.get(oo.__renderTarget),So=Va.get(Go.__renderTarget);va.bindFramebuffer(Gr.READ_FRAMEBUFFER,mi.__webglFramebuffer),va.bindFramebuffer(Gr.DRAW_FRAMEBUFFER,So.__webglFramebuffer);for(let Io=0;Io<Pa;Io++){if(Vi)Gr.framebufferTextureLayer(Gr.READ_FRAMEBUFFER,Gr.COLOR_ATTACHMENT0,Va.get(gr).__webglTexture,$r,eo+Io),Gr.framebufferTextureLayer(Gr.DRAW_FRAMEBUFFER,Gr.COLOR_ATTACHMENT0,Va.get(kr).__webglTexture,_a,To+Io);Gr.blitFramebuffer(Ga,Wa,Ga+Na,Wa+Sa,Oa,Qa,Oa+Na,Qa+Sa,Gr.DEPTH_BUFFER_BIT,Gr.NEAREST)}va.bindFramebuffer(Gr.READ_FRAMEBUFFER,null),va.bindFramebuffer(Gr.DRAW_FRAMEBUFFER,null)}else if($r!==0||gr.isRenderTargetTexture||Va.has(gr)){let oo=Va.get(gr),Go=Va.get(kr);va.bindFramebuffer(Gr.READ_FRAMEBUFFER,Vn),va.bindFramebuffer(Gr.DRAW_FRAMEBUFFER,Xr);for(let mi=0;mi<Pa;mi++){if(Vi)Gr.framebufferTextureLayer(Gr.READ_FRAMEBUFFER,Gr.COLOR_ATTACHMENT0,oo.__webglTexture,$r,eo+mi);else Gr.framebufferTexture2D(Gr.READ_FRAMEBUFFER,Gr.COLOR_ATTACHMENT0,Gr.TEXTURE_2D,oo.__webglTexture,$r);if(is)Gr.framebufferTextureLayer(Gr.DRAW_FRAMEBUFFER,Gr.COLOR_ATTACHMENT0,Go.__webglTexture,_a,To+mi);else Gr.framebufferTexture2D(Gr.DRAW_FRAMEBUFFER,Gr.COLOR_ATTACHMENT0,Gr.TEXTURE_2D,Go.__webglTexture,_a);if($r!==0)Gr.blitFramebuffer(Ga,Wa,Ga+Na,Wa+Sa,Oa,Qa,Oa+Na,Qa+Sa,Gr.COLOR_BUFFER_BIT,Gr.NEAREST);else if(is)Gr.copyTexSubImage3D(Ia,_a,Oa,Qa,To+mi,Ga,Wa,Na,Sa);else Gr.copyTexSubImage2D(Ia,_a,Oa,Qa,Ga,Wa,Na,Sa)}va.bindFramebuffer(Gr.READ_FRAMEBUFFER,null),va.bindFramebuffer(Gr.DRAW_FRAMEBUFFER,null)}else if(is)if(gr.isDataTexture||gr.isData3DTexture)Gr.texSubImage3D(Ia,_a,Oa,Qa,To,Na,Sa,Pa,co,Ko,ho.data);else if(kr.isCompressedArrayTexture)Gr.compressedTexSubImage3D(Ia,_a,Oa,Qa,To,ho.width,ho.height,Pa,co,ho.data);else Gr.texSubImage3D(Ia,_a,Oa,Qa,To,Na,Sa,Pa,co,Ko,ho);else if(gr.isDataTexture)Gr.texSubImage2D(Gr.TEXTURE_2D,_a,Oa,Qa,Na,Sa,co,Ko,ho.data);else if(gr.isCompressedTexture)Gr.compressedTexSubImage2D(Gr.TEXTURE_2D,_a,Oa,Qa,ho.width,ho.height,co,ho.data);else Gr.texSubImage2D(Gr.TEXTURE_2D,_a,Oa,Qa,Na,Sa,co,Ko,ho);if(va.pixelStorei(Gr.UNPACK_ROW_LENGTH,jo),va.pixelStorei(Gr.UNPACK_IMAGE_HEIGHT,io),va.pixelStorei(Gr.UNPACK_SKIP_PIXELS,as),va.pixelStorei(Gr.UNPACK_SKIP_ROWS,Yo),va.pixelStorei(Gr.UNPACK_SKIP_IMAGES,fl),_a===0&&kr.generateMipmaps===!0&&kr.mipmapsAutoUpdate===!0)Gr.generateMipmap(Ia);va.unbindTexture()},this.initRenderTarget=function(gr){if(Va.get(gr).__webglFramebuffer===void 0)Xa.setupRenderTarget(gr)},this.initTexture=function(gr){if(gr.isCubeTexture)Xa.setTextureCube(gr,0);else if(gr.isData3DTexture)Xa.setTexture3D(gr,0);else if(gr.isDataArrayTexture||gr.isCompressedArrayTexture)Xa.setTexture2DArray(gr,0);else Xa.setTexture2D(gr,0);va.unbindTexture()},this.resetState=function(){jr=0,aa=0,zr=null,va.reset(),ca.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(k){this._outputColorSpace=k;let Te=this.getContext();Te.drawingBufferColorSpace=a._getDrawingBufferColorSpace(k),Te.unpackColorSpace=a._getUnpackColorSpace()}}var _l={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var nd=([k,Te,re])=>{let Oe=document.createElementNS("http://www.w3.org/2000/svg",k);if(Object.keys(Te).forEach((We)=>{if(Te[We]!=null)Oe.setAttribute(We,String(Te[We]))}),re?.length)re.forEach((We)=>{let Rt=nd(We);Oe.appendChild(Rt)});return Oe},rd=(k,Te={})=>{let Oe={..._l,...Te};return nd(["svg",Oe,k])};var ad=(...k)=>{let Te=new Set;for(let re of k){if(typeof re!=="string")continue;for(let Oe of re.split(/\s+/))if(Oe)Te.add(Oe)}return[...Te].join(" ")};var jl=(k)=>{if(k==null||typeof k!=="object")return!1;for(let Te in k)if(Object.prototype.hasOwnProperty.call(k,Te)&&(Te.startsWith("aria-")||Te==="role"||Te==="title")&&k[Te]!=null)return!0;return!1};var od=(k)=>{let Te="",re=!1;for(let Oe of k){if(Oe==="-"||Oe==="_"||Oe<=" "){re=Te.length>0;continue}if(Te.length===0)Te+=Oe.toLowerCase();else Te+=re?Oe.toUpperCase():Oe;re=!1}return Te};var id=(k)=>{let Te=od(k);return Te.charAt(0).toUpperCase()+Te.slice(1)};var Pg=(k)=>Array.from(k.attributes).reduce((Te,re)=>(Te[re.name]=re.value,Te),{}),sd=(k)=>{if(typeof k==="string")return k.split(" ").filter(Boolean);if(!k||!k.class)return[];if(k.class&&typeof k.class==="string")return k.class.split(" ").filter(Boolean);if(k.class&&Array.isArray(k.class))return k.class.filter(Boolean);return[]},Ql=(k,{nameAttr:Te,icons:re,attrs:Oe})=>{let We=k.getAttribute(Te);if(We==null)return;let Rt=id(We),It=re[Rt];if(!It)return console.warn(`${k.outerHTML} icon name was not found in the provided icons object.`);let en=Pg(k),vr=jl(en)||jl(Oe)?{}:{"aria-hidden":"true"},pr={..._l,"data-lucide":We,...vr,...Oe,...en},Sr=sd(en),Rr=sd(Oe),br=ad("lucide",`lucide-${We}`,...Sr,...Rr);if(br)Object.assign(pr,{class:br});let fr=rd(It,pr);return k.parentNode?.replaceChild(fr,k)};var Jl=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var ef=[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]];var tf=[["path",{d:"m15 18-6-6 6-6"}]];var nf=[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4"}],["path",{d:"M9 14 4 9l5-5"}]];var rf=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M4 20v-7a4 4 0 0 1 4-4h12"}]];var af=[["path",{d:"M10 10 7 7"}],["path",{d:"m10 14-3 3"}],["path",{d:"m14 10 3-3"}],["path",{d:"m14 14 3 3"}],["path",{d:"M14.205 4.139a4 4 0 1 1 5.439 5.863"}],["path",{d:"M19.637 14a4 4 0 1 1-5.432 5.868"}],["path",{d:"M4.367 10a4 4 0 1 1 5.438-5.862"}],["path",{d:"M9.795 19.862a4 4 0 1 1-5.429-5.873"}],["rect",{x:"10",y:"8",width:"4",height:"8",rx:"1"}]];var of=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var sf=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var lf=[["path",{d:"M18 19a5 5 0 0 1-5-5v8"}],["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"}],["circle",{cx:"13",cy:"12",r:"2"}],["circle",{cx:"20",cy:"19",r:"2"}]];var ff=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var uf=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var df=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var cf=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Sl=[["path",{d:"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"}],["circle",{cx:"16",cy:"5",r:"1",fill:"currentColor"}],["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}]];var pf=[["path",{d:"M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8"}],["path",{d:"M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11"}],["path",{d:"M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988"}],["circle",{cx:"13",cy:"4",r:"1",fill:"currentColor"}]];var mf=[["path",{d:"m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8"}],["path",{d:"m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325"}],["path",{d:"m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12"}],["circle",{cx:"14",cy:"4",r:"1",fill:"currentColor"}]];var hf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var xf=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];var gf=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var _f=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var Sf=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var vl=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var zs=({icons:k={},nameAttr:Te="data-lucide",attrs:re={},root:Oe=document,inTemplates:We}={})=>{if(!Object.values(k).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof Oe>"u")throw Error("`createIcons()` only works in a browser environment.");if(Array.from(Oe.querySelectorAll(`[${Te}]`)).forEach((It)=>Ql(It,{nameAttr:Te,icons:k,attrs:re})),We)Array.from(Oe.querySelectorAll("template")).forEach((en)=>zs({icons:k,nameAttr:Te,attrs:re,root:en.content,inTemplates:We}));if(Te==="data-lucide"){let It=Oe.querySelectorAll("[icon-name]");if(It.length>0)console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(It).forEach((en)=>Ql(en,{nameAttr:"icon-name",icons:k,attrs:re}))}};var vf={icons:{PersonWalking:mf,PersonRunning:pf,PersonCycling:Sl,Eye:of,Bus:ef,Map:df,Video:Sf,Play:hf,Pause:cf,MapPin:uf,Landmark:ff,Store:xf,Trees:gf,ArrowUp:Jl,CornerUpLeft:nf,CornerUpRight:rf,Undo2:_f,Flag:sf,Drone:af,Waves:vl,FolderGit2:lf,ChevronLeft:tf}};zs(vf);var qa=(k)=>document.querySelector(k),bs=[];addEventListener("error",(k)=>bs.push(k.message));addEventListener("unhandledrejection",(k)=>bs.push(String(k.reason)));var Vs=qa("#loading");var Ba;try{let k=await fetch(new URL("city.json",import.meta.url));if(!k.ok)throw Error("city.json "+k.status);Ba=await k.json()}catch(k){throw Vs.classList.add("err"),Vs.textContent="โหลดแผนที่ไม่ได้: "+k.message,k}var Ws=376,Wi=()=>{Ws=Ws+1831565813|0;let k=Math.imul(Ws^Ws>>>15,1|Ws);return k=k+Math.imul(k^k>>>7,61|k)^k,((k^k>>>14)>>>0)/4294967296},ss=(k)=>k[Math.floor(Wi()*k.length)],Bi=(k)=>(k+1)*2654435761>>>0,ao=Wn.clamp,Ai=(k)=>Math.atan2(Math.sin(k),Math.cos(k)),li=Ba.box,ld=Math.max(...li.map(Math.abs)),As=(k,Te,re=0)=>k>=li[0]-re&&k<=li[2]+re&&Te>=li[1]-re&&Te<=li[3]+re,fs=Math.min(innerWidth,innerHeight)<700;function fd(k,Te,re){let Oe=!1;for(let We=0,Rt=re.length-1;We<re.length;Rt=We++){let It=re[We],en=re[Rt];if(It[1]>Te!==en[1]>Te&&k<(en[0]-It[0])*(Te-It[1])/(en[1]-It[1])+It[0])Oe=!Oe}return Oe}var ud={type:"change"},Mf={type:"start"},cd={type:"end"},El=new Xn,dd=new O,Lg=Math.cos(70*Wn.DEG2RAD),Bo=new e,ri=2*Math.PI,so={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ef=0.000001;class Tf extends Mr{constructor(k,Te=null){super(k,Te);if(this.state=so.NONE,this.target=new e,this.cursor=new e,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:se.ROTATE,MIDDLE:se.DOLLY,RIGHT:se.PAN},this.touches={ONE:Xe.ROTATE,TWO:Xe.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new e,this._lastQuaternion=new U,this._lastTargetPosition=new e,this._quat=new U().setFromUnitVectors(k.up,new e(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ln,this._sphericalDelta=new ln,this._scale=1,this._panOffset=new e,this._rotateStart=new n,this._rotateEnd=new n,this._rotateDelta=new n,this._panStart=new n,this._panEnd=new n,this._panDelta=new n,this._dollyStart=new n,this._dollyEnd=new n,this._dollyDelta=new n,this._dollyDirection=new e,this._mouse=new n,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dg.bind(this),this._onPointerDown=yg.bind(this),this._onPointerUp=Ug.bind(this),this._onContextMenu=kg.bind(this),this._onMouseWheel=Og.bind(this),this._onKeyDown=Fg.bind(this),this._onTouchStart=Bg.bind(this),this._onTouchMove=Hg.bind(this),this._onMouseDown=Ng.bind(this),this._onMouseMove=Ig.bind(this),this._interceptControlDown=Gg.bind(this),this._interceptControlUp=zg.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(k){if(this._cursorStyle=k,k==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(k){super.connect(k),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=so.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(k){k.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=k}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ud),this.update(),this.state=so.NONE}pan(k,Te){this._pan(k,Te),this.update()}dollyIn(k){this._dollyIn(k),this.update()}dollyOut(k){this._dollyOut(k),this.update()}rotateLeft(k){this._rotateLeft(k),this.update()}rotateUp(k){this._rotateUp(k),this.update()}update(k=null){let Te=this.object.position;if(Bo.copy(Te).sub(this.target),Bo.applyQuaternion(this._quat),this._spherical.setFromVector3(Bo),this.autoRotate&&this.state===so.NONE)this._rotateLeft(this._getAutoRotationAngle(k));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let re=this.minAzimuthAngle,Oe=this.maxAzimuthAngle;if(isFinite(re)&&isFinite(Oe)){if(re<-Math.PI)re+=ri;else if(re>Math.PI)re-=ri;if(Oe<-Math.PI)Oe+=ri;else if(Oe>Math.PI)Oe-=ri;if(re<=Oe)this._spherical.theta=Math.max(re,Math.min(Oe,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(re+Oe)/2?Math.max(re,this._spherical.theta):Math.min(Oe,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let We=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Rt=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),We=Rt!=this._spherical.radius}if(Bo.setFromSpherical(this._spherical),Bo.applyQuaternion(this._quatInverse),Te.copy(this.target).add(Bo),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Rt=null;if(this.object.isPerspectiveCamera){let It=Bo.length();Rt=this._clampDistance(It*this._scale);let en=It-Rt;this.object.position.addScaledVector(this._dollyDirection,en),this.object.updateMatrixWorld(),We=!!en}else if(this.object.isOrthographicCamera){let It=new e(this._mouse.x,this._mouse.y,0);It.unproject(this.object);let en=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),We=en!==this.object.zoom;let vr=new e(this._mouse.x,this._mouse.y,0);vr.unproject(this.object),this.object.position.sub(vr).add(It),this.object.updateMatrixWorld(),Rt=Bo.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Rt!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Rt).add(this.object.position);else if(El.origin.copy(this.object.position),El.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(El.direction))<Lg)this.object.lookAt(this.target);else dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),El.intersectPlane(dd,this.target)}else if(this.object.isOrthographicCamera){let Rt=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Rt!==this.object.zoom)this.object.updateProjectionMatrix(),We=!0}if(this._scale=1,this._performCursorZoom=!1,We||this._lastPosition.distanceToSquared(this.object.position)>Ef||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ef||this._lastTargetPosition.distanceToSquared(this.target)>Ef)return this.dispatchEvent(ud),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(k){if(k!==null)return ri/60*this.autoRotateSpeed*k;else return ri/60/60*this.autoRotateSpeed}_getZoomScale(k){let Te=Math.abs(k*0.01);return Math.pow(0.95,this.zoomSpeed*Te)}_rotateLeft(k){this._sphericalDelta.theta-=k}_rotateUp(k){this._sphericalDelta.phi-=k}_panLeft(k,Te){Bo.setFromMatrixColumn(Te,0),Bo.multiplyScalar(-k),this._panOffset.add(Bo)}_panUp(k,Te){if(this.screenSpacePanning===!0)Bo.setFromMatrixColumn(Te,1);else Bo.setFromMatrixColumn(Te,0),Bo.crossVectors(this.object.up,Bo);Bo.multiplyScalar(k),this._panOffset.add(Bo)}_pan(k,Te){let re=this.domElement;if(this.object.isPerspectiveCamera){let Oe=this.object.position;Bo.copy(Oe).sub(this.target);let We=Bo.length();We*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*k*We/re.clientHeight,this.object.matrix),this._panUp(2*Te*We/re.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(k*(this.object.right-this.object.left)/this.object.zoom/re.clientWidth,this.object.matrix),this._panUp(Te*(this.object.top-this.object.bottom)/this.object.zoom/re.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(k){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=k;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(k){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=k;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(k,Te){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let re=this.domElement.getBoundingClientRect(),Oe=k-re.left,We=Te-re.top,{width:Rt,height:It}=re;this._mouse.x=Oe/Rt*2-1,this._mouse.y=-(We/It)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(k){return Math.max(this.minDistance,Math.min(this.maxDistance,k))}_handleMouseDownRotate(k){this._rotateStart.set(k.clientX,k.clientY)}_handleMouseDownDolly(k){this._updateZoomParameters(k.clientX,k.clientY),this._dollyStart.set(k.clientX,k.clientY)}_handleMouseDownPan(k){this._panStart.set(k.clientX,k.clientY)}_handleMouseMoveRotate(k){this._rotateEnd.set(k.clientX,k.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/Te.clientHeight),this._rotateUp(ri*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(k){if(this._dollyEnd.set(k.clientX,k.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(k){this._panEnd.set(k.clientX,k.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(k){if(this._updateZoomParameters(k.clientX,k.clientY),k.deltaY<0)this._dollyIn(this._getZoomScale(k.deltaY));else if(k.deltaY>0)this._dollyOut(this._getZoomScale(k.deltaY));this.update()}_handleKeyDown(k){let Te=!1;switch(k.code){case this.keys.UP:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateUp(ri*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Te=!0;break;case this.keys.BOTTOM:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateUp(-ri*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Te=!0;break;case this.keys.LEFT:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateLeft(ri*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Te=!0;break;case this.keys.RIGHT:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate)this._rotateLeft(-ri*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Te=!0;break}if(Te)k.preventDefault(),this.update()}_handleTouchStartRotate(k){if(this._pointers.length===1)this._rotateStart.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),re=0.5*(k.pageX+Te.x),Oe=0.5*(k.pageY+Te.y);this._rotateStart.set(re,Oe)}}_handleTouchStartPan(k){if(this._pointers.length===1)this._panStart.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),re=0.5*(k.pageX+Te.x),Oe=0.5*(k.pageY+Te.y);this._panStart.set(re,Oe)}}_handleTouchStartDolly(k){let Te=this._getSecondPointerPosition(k),re=k.pageX-Te.x,Oe=k.pageY-Te.y,We=Math.sqrt(re*re+Oe*Oe);this._dollyStart.set(0,We)}_handleTouchStartDollyPan(k){if(this.enableZoom)this._handleTouchStartDolly(k);if(this.enablePan)this._handleTouchStartPan(k)}_handleTouchStartDollyRotate(k){if(this.enableZoom)this._handleTouchStartDolly(k);if(this.enableRotate)this._handleTouchStartRotate(k)}_handleTouchMoveRotate(k){if(this._pointers.length==1)this._rotateEnd.set(k.pageX,k.pageY);else{let re=this._getSecondPointerPosition(k),Oe=0.5*(k.pageX+re.x),We=0.5*(k.pageY+re.y);this._rotateEnd.set(Oe,We)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Te=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/Te.clientHeight),this._rotateUp(ri*this._rotateDelta.y/Te.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(k){if(this._pointers.length===1)this._panEnd.set(k.pageX,k.pageY);else{let Te=this._getSecondPointerPosition(k),re=0.5*(k.pageX+Te.x),Oe=0.5*(k.pageY+Te.y);this._panEnd.set(re,Oe)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(k){let Te=this._getSecondPointerPosition(k),re=k.pageX-Te.x,Oe=k.pageY-Te.y,We=Math.sqrt(re*re+Oe*Oe);this._dollyEnd.set(0,We),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Rt=(k.pageX+Te.x)*0.5,It=(k.pageY+Te.y)*0.5;this._updateZoomParameters(Rt,It)}_handleTouchMoveDollyPan(k){if(this.enableZoom)this._handleTouchMoveDolly(k);if(this.enablePan)this._handleTouchMovePan(k)}_handleTouchMoveDollyRotate(k){if(this.enableZoom)this._handleTouchMoveDolly(k);if(this.enableRotate)this._handleTouchMoveRotate(k)}_addPointer(k){this._pointers.push(k.pointerId)}_removePointer(k){delete this._pointerPositions[k.pointerId];for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==k.pointerId){this._pointers.splice(Te,1);return}}_isTrackingPointer(k){for(let Te=0;Te<this._pointers.length;Te++)if(this._pointers[Te]==k.pointerId)return!0;return!1}_trackPointer(k){let Te=this._pointerPositions[k.pointerId];if(Te===void 0)Te=new n,this._pointerPositions[k.pointerId]=Te;Te.set(k.pageX,k.pageY)}_getSecondPointerPosition(k){let Te=k.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Te]}_customWheelEvent(k){let Te=k.deltaMode,re={clientX:k.clientX,clientY:k.clientY,deltaY:k.deltaY};switch(Te){case 1:re.deltaY*=16;break;case 2:re.deltaY*=100;break}if(k.ctrlKey&&!this._controlActive)re.deltaY*=10;return re}}function yg(k){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(k.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(k))return;if(this._addPointer(k),k.pointerType==="touch")this._onTouchStart(k);else this._onMouseDown(k);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Dg(k){if(this.enabled===!1)return;if(k.pointerType==="touch")this._onTouchMove(k);else this._onMouseMove(k)}function Ug(k){switch(this._removePointer(k),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(k.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cd),this.state=so.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Te=this._pointers[0],re=this._pointerPositions[Te];this._onTouchStart({pointerId:Te,pageX:re.x,pageY:re.y});break}}function Ng(k){let Te;switch(k.button){case 0:Te=this.mouseButtons.LEFT;break;case 1:Te=this.mouseButtons.MIDDLE;break;case 2:Te=this.mouseButtons.RIGHT;break;default:Te=-1}switch(Te){case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(k),this.state=so.DOLLY;break;case se.ROTATE:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(k),this.state=so.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(k),this.state=so.ROTATE}break;case se.PAN:if(k.ctrlKey||k.metaKey||k.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(k),this.state=so.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(k),this.state=so.PAN}break;default:this.state=so.NONE}if(this.state!==so.NONE)this.dispatchEvent(Mf)}function Ig(k){switch(this.state){case so.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(k);break;case so.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(k);break;case so.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(k);break}}function Og(k){if(this.enabled===!1||this.enableZoom===!1||this.state!==so.NONE)return;k.preventDefault(),this.dispatchEvent(Mf),this._handleMouseWheel(this._customWheelEvent(k)),this.dispatchEvent(cd)}function Fg(k){if(this.enabled===!1)return;this._handleKeyDown(k)}function Bg(k){switch(this._trackPointer(k),this._pointers.length){case 1:switch(this.touches.ONE){case Xe.ROTATE:if(this.enableRotate===!1){this.state=so.NONE;break}this._handleTouchStartRotate(k),this.state=so.TOUCH_ROTATE;break;case Xe.PAN:if(this.enablePan===!1){this.state=so.NONE;break}this._handleTouchStartPan(k),this.state=so.TOUCH_PAN;break;default:this.state=so.NONE}break;case 2:switch(this.touches.TWO){case Xe.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(k),this.state=so.TOUCH_DOLLY_PAN;break;case Xe.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(k),this.state=so.TOUCH_DOLLY_ROTATE;break;default:this.state=so.NONE}break;default:this.state=so.NONE}if(this.state!==so.NONE)this.dispatchEvent(Mf)}function Hg(k){switch(this._trackPointer(k),this.state){case so.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(k),this.update();break;case so.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(k),this.update();break;case so.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(k),this.update();break;case so.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(k),this.update();break;default:this.state=so.NONE}}function kg(k){if(this.enabled===!1)return;k.preventDefault()}function Gg(k){if(k.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function zg(k){if(k.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class bf extends V{constructor(k=document.createElement("div")){super();this.isCSS2DObject=!0,this.element=k,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new n(0.5,0.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(Te){if(Te.element&&Te.element instanceof Te.element.ownerDocument.defaultView.Element&&Te.element.parentNode!==null)Te.element.remove()})})}copy(k,Te){return super.copy(k,Te),this.element=k.element.cloneNode(!0),this.center=k.center,this.rotation2D=k.rotation2D,this}}var Rs=new e,pd=new o,md=new o,hd=new e,xd=new e;class Af{constructor(k={}){let Te=this,re,Oe,We,Rt,It={objects:new WeakMap},en=k.element!==void 0?k.element:document.createElement("div");en.style.overflow="hidden",this.domElement=en,this.sortObjects=!0,this.getSize=function(){return{width:re,height:Oe}},this.render=function(fr,rr){if(fr.matrixWorldAutoUpdate===!0)fr.updateMatrixWorld();if(rr.parent===null&&rr.matrixWorldAutoUpdate===!0)rr.updateMatrixWorld();if(pd.copy(rr.matrixWorldInverse),md.multiplyMatrices(rr.projectionMatrix,pd),pr(fr,fr,rr),this.sortObjects)br(fr)},this.setSize=function(fr,rr){re=fr,Oe=rr,We=re/2,Rt=Oe/2,en.style.width=fr+"px",en.style.height=rr+"px"};function vr(fr){if(fr.isCSS2DObject)fr.element.style.display="none";for(let rr=0,Ar=fr.children.length;rr<Ar;rr++)vr(fr.children[rr])}function pr(fr,rr,Ar){if(fr.visible===!1){vr(fr);return}if(fr.isCSS2DObject){Rs.setFromMatrixPosition(fr.matrixWorld),Rs.applyMatrix4(md);let Qn=Rs.z>=-1&&Rs.z<=1&&fr.layers.test(Ar.layers)===!0,$n=fr.element;if($n.style.display=Qn===!0?"":"none",Qn===!0){fr.onBeforeRender(Te,rr,Ar);let Fr=100*fr.center.x,Nr=100*fr.center.y;$n.style.transformOrigin=`${Fr}% ${Nr}%`;let Hr=-fr.rotation2D,Br=Rs.x*We+We,Kn=-Rs.y*Rt+Rt;if($n.style.transform=`translate(${-Fr}%, ${-Nr}%) translate(${Br}px, ${Kn}px) rotate(${Hr}rad)`,$n.parentNode!==en)en.appendChild($n);fr.onAfterRender(Te,rr,Ar)}let Dr={distanceToCameraSquared:Sr(Ar,fr)};It.objects.set(fr,Dr)}for(let Qn=0,$n=fr.children.length;Qn<$n;Qn++)pr(fr.children[Qn],rr,Ar)}function Sr(fr,rr){return hd.setFromMatrixPosition(fr.matrixWorld),xd.setFromMatrixPosition(rr.matrixWorld),hd.distanceToSquared(xd)}function Rr(fr){let rr=[];return fr.traverseVisible(function(Ar){if(Ar.isCSS2DObject)rr.push(Ar)}),rr}function br(fr){let rr=Rr(fr).sort(function(Qn,$n){if(Qn.renderOrder!==$n.renderOrder)return $n.renderOrder-Qn.renderOrder;let Dr=It.objects.get(Qn).distanceToCameraSquared,Fr=It.objects.get($n).distanceToCameraSquared;return Dr-Fr}),Ar=rr.length;for(let Qn=0,$n=rr.length;Qn<$n;Qn++)rr[Qn].element.style.zIndex=Ar-Qn}}}var gd=(k,Te,re)=>Promise.race([k,new Promise((Oe,We)=>setTimeout(()=>We(Error(`${re} did not answer in ${Te/1000} s`)),Te))]);async function _d(k,Te,re){let Oe="";if(Te!=="webgl")try{let Rt=navigator.gpu;if(!Rt)throw Error(Te==="webgpu"?"this browser has no WebGPU":"");if(!await gd(Rt.requestAdapter(),8000,"WebGPU adapter"))throw Error("WebGPU gave no adapter");let{startWebGPU:It}=await (hu("exqdn9sv"),import("./webgpu-exqdn9sv.js")),en=await It(k,re,(vr)=>gd(vr,8000,"WebGPU device"));return{renderer:en.renderer,draw:en.draw,canvas:k,kind:"webgpu",why:""}}catch(Rt){Oe=String(Rt?.message??Rt);let It=k.cloneNode(!1);k.replaceWith(It),k=It}let We=new $l({canvas:k,antialias:!0});return{renderer:We,draw:(Rt,It)=>We.render(Rt,It),canvas:k,kind:"webgl",why:Oe}}var Xs=qa("#stage"),Ri=await _d(qa("#c"),new URLSearchParams(location.search).get("gpu"),(k)=>bs.push(k)),{renderer:Cs,canvas:Ci}=Ri,Sd=3200000,vd=15.466666666666669;Cs.shadowMap.enabled=!0;Cs.shadowMap.type=Ye;var Xi=new Af;Xi.domElement.className="labels";Xs.appendChild(Xi.domElement);var $a=new Lt,Ed=14937842;$a.fog=new lr(Ed,150,1500);var Eo=new D(55,1,0.2,9000),bo=Eo.clone(),lo=new Tf(Eo,Ci);lo.enableDamping=!0;lo.enablePan=!1;lo.mouseButtons={LEFT:se.ROTATE,MIDDLE:se.DOLLY,RIGHT:se.ROTATE};$a.add(new Ut(16777215,12174004,1.15));var ii=new Ot(16773590,2.1),Md=new e(-0.55,1,0.4).normalize();ii.castShadow=!0;ii.shadow.mapSize.set(fs?1024:2048,fs?1024:2048);ii.shadow.bias=-0.0004;ii.shadow.normalBias=0.25;ii.shadow.camera.near=10;ii.shadow.camera.far=1400;$a.add(ii,ii.target);var Td=(()=>{let k=new ee(4200,24,14),Te=k.attributes.position,re=[],Oe=new s(7846126),We=new s(Ed),Rt=new s;for(let en=0;en<Te.count;en++)Rt.copy(We).lerp(Oe,Math.pow(ao(Te.getY(en)/4200,0,1),0.6)),re.push(Rt.r,Rt.g,Rt.b);k.setAttribute("color",new c(re,3));let It=new d(k,new T({vertexColors:!0,side:m,fog:!1,depthWrite:!1,depthTest:!1}));return It.renderOrder=-50,It.frustumCulled=!1,$a.add(It),It})(),us=new d(new he(1,1).rotateX(-Math.PI/2),new sn({opacity:0.24,depthWrite:!1}));us.position.y=0.03;us.receiveShadow=!0;us.renderOrder=2;$a.add(us);var bd=new Map,Ao=[],Rd=[],Pi=[],Ad=(k)=>{let Te=k[0]+","+k[1],re=bd.get(Te);if(!re)re={id:Ao.length,x:k[0],z:k[1],walk:[],car:[]},bd.set(Te,re),Ao.push(re);return re},Vg=(k)=>/_link$/.test(k)?8:/^(motorway|trunk|primary|secondary)/.test(k)?12:/^tertiary/.test(k)?10:6.5;{let k=Ba.places.find((Oe)=>Oe.k==="ours"),Te=60,re=null;if(k){for(let Oe of Ba.roads)if(Oe.f!==0)for(let We=0;We+1<Oe.p.length;We++){let[Rt,It]=Oe.p[We],en=Oe.p[We+1][0]-Rt,vr=Oe.p[We+1][1]-It,pr=en*en+vr*vr;if(!pr)continue;let Sr=ao(((k.at[0]-Rt)*en+(k.at[1]-It)*vr)/pr,0,1),Rr=[Rt+en*Sr,It+vr*Sr],br=Math.hypot(Rr[0]-k.at[0],Rr[1]-k.at[1]);if(br<Te)Te=br,re={p:Oe.p,i:We,q:Rr}}}if(re&&Math.min(Math.hypot(re.q[0]-re.p[re.i][0],re.q[1]-re.p[re.i][1]),Math.hypot(re.q[0]-re.p[re.i+1][0],re.q[1]-re.p[re.i+1][1]))>3)re.p.splice(re.i+1,0,re.q)}for(let k of Ba.roads){let Te=0;for(let re=0;re<k.p.length-1;re++){let Oe=Ad(k.p[re]),We=Ad(k.p[re+1]);if(Oe===We)continue;let Rt=Math.hypot(We.x-Oe.x,We.z-Oe.z),It=Vg(k.k),en=Te;Te+=Rt;let vr=(Rr,br,fr,rr)=>{let Ar={id:Pi.length,a:Rr,b:br,len:Rt,road:k,ux:(br.x-Rr.x)/Rt,uz:(br.z-Rr.z)/Rt,v:It,sa:fr,sb:rr};return Pi.push(Ar),Ar},pr=vr(Oe,We,en,Te),Sr=vr(We,Oe,Te,en);if(Rd.push(pr),k.f!==0)Oe.walk.push(pr),We.walk.push(Sr);if(k.c){if(Oe.car.push(pr),(We.inc||(We.inc=[])).push(pr),!k.one)We.car.push(Sr),(Oe.inc||(Oe.inc=[])).push(Sr);(Oe.nb||(Oe.nb=new Set)).add(We),(We.nb||(We.nb=new Set)).add(Oe)}}}var Wg=40,hi=(k)=>Math.floor((k+ld+200)/Wg),Cd=new Map,Rf=(k,Te,re,Oe,We,Rt)=>{for(let It=hi(Math.min(Te,Oe));It<=hi(Math.max(Te,Oe));It++)for(let en=hi(Math.min(re,We));en<=hi(Math.max(re,We));en++){let vr=It*1000+en,pr=k.get(vr);if(!pr)k.set(vr,pr=[]);pr.push(Rt)}};for(let k of Rd)Rf(Cd,k.a.x,k.a.z,k.b.x,k.b.z,k);var wi={seg:null,d:0,x:0,z:0};function fo(k,Te,re,Oe,We){let Rt=1/0;wi.seg=null;for(let It=hi(k-re);It<=hi(k+re);It++)for(let en=hi(Te-re);en<=hi(Te+re);en++){let vr=Cd.get(It*1000+en);if(!vr)continue;for(let pr of vr){if(Oe&&!Oe(pr))continue;let Sr=ao(((k-pr.a.x)*pr.ux+(Te-pr.a.z)*pr.uz)/pr.len,0,1),Rr=pr.a.x+(pr.b.x-pr.a.x)*Sr,br=pr.a.z+(pr.b.z-pr.a.z)*Sr,fr=Math.hypot(k-Rr,Te-br),rr=We?We(pr,fr):fr;if(rr<Rt&&fr<=re)Rt=rr,wi.seg=pr,wi.d=fr,wi.x=Rr,wi.z=br}}return wi.seg?wi:null}var Cf=(k,Te)=>k.road.H?k.road.H*Math.sin(Math.PI*ao(k.sa+(k.sb-k.sa)*Te,0,k.road.len)/k.road.len):0,Xg=(k)=>k.road.b;function ws(k,Te){let re=fo(k,Te,14,Xg,(We,Rt)=>Rt-We.road.w/2);if(!re||re.d>re.seg.road.w/2+(re.seg.road.d?2.6:0.4))return 0;let Oe=re.seg;return Cf(Oe,ao(((k-Oe.a.x)*Oe.ux+(Te-Oe.a.z)*Oe.uz)/Oe.len,0,1))}{let k=Ao.reduce((re,Oe)=>Oe.walk.length&&Math.hypot(Oe.x,Oe.z)<Math.hypot(re.x,re.z)?Oe:re,{x:1e9,z:1e9}),Te=[k];k.main=!0;while(Te.length){let re=Te.pop();for(let Oe of re.walk)if(!Oe.b.main)Oe.b.main=!0,Te.push(Oe.b)}}var qs=Ao.filter((k)=>k.main),fi=Ao.filter((k)=>k.car.length),Do=(k)=>k.road.f!==0&&k.a.main;function Zo(k,Te){let re=fo(k,Te,80,Do);if(re)return Math.hypot(re.seg.a.x-k,re.seg.a.z-Te)<Math.hypot(re.seg.b.x-k,re.seg.b.z-Te)?re.seg.a:re.seg.b;return qs.reduce((Oe,We)=>Math.hypot(We.x-k,We.z-Te)<Math.hypot(Oe.x-k,Oe.z-Te)?We:Oe)}var ds=11,Ks=4,Ys=[],qi=[];{let k=Ao.filter((It)=>It.nb&&It.nb.size>2&&It.inc),Te=new Map(k.map((It)=>[It,It])),re=(It)=>{while(Te.get(It)!==It)It=Te.get(It);return It};for(let It of k)for(let en of It.car)if(en.len<34&&Te.has(en.b))Te.set(re(It),re(en.b));let Oe=Ba.street.signal,We=Oe.map((It)=>{let en=null,vr=32;for(let pr of k){let Sr=Math.hypot(It[0]-pr.x,It[1]-pr.z);if(Sr<vr)vr=Sr,en=pr}return en});for(let It=0;It<Oe.length;It++)for(let en=It+1;en<Oe.length;en++)if(We[It]&&We[en]&&Math.hypot(Oe[It][0]-Oe[en][0],Oe[It][1]-Oe[en][1])<50)Te.set(re(We[It]),re(We[en]));let Rt=new Map;for(let It of k){let en=re(It);if(!Rt.has(en))Rt.set(en,{nodes:[],ph:[],ref:null,off:Rt.size*7.3%40,sig:!1,own:null,ownAt:0});It.box=Rt.get(en),It.box.nodes.push(It)}Oe.forEach((It,en)=>{if(Ys[en]=We[en]?We[en].box:null,We[en])We[en].box.sig=!0}),qi.push(...Rt.values());for(let It of qi)for(let en of It.nodes)for(let vr of en.inc){if(vr.a.box===It)continue;if(It.ref===null)It.ref=Math.atan2(vr.ux,vr.uz);if(vr.ph=(Math.round(Ai(Math.atan2(vr.ux,vr.uz)-It.ref)/(Math.PI/2))%4+4)%4,!It.ph.includes(vr.ph))It.ph.push(vr.ph)}}function Ps(k,Te,re){if(k.ph.length<2)return"g";let Oe=re/1000+k.off,We=(ds+Ks)*k.ph.length,Rt=Oe-We*Math.floor(Oe/We),It=Math.floor(Rt/(ds+Ks)),en=Rt-(ds+Ks)*It;return k.ph[It]!==Te||en>=ds?"r":en>=ds-2.5?"y":"g"}var Hi=/^(motorway|trunk|primary|secondary|tertiary)/,xi=3.1;for(let k of Ba.roads){let Te=k.k.replace("_link",""),re=/_link$/.test(k.k);if(k.d){let Oe={primary:k.one?3:4,secondary:k.one?2:2,trunk:2,motorway:2},We=re?1:Oe[Te]||(k.one?1:2),Rt=k.lanes||We;k.L=Math.max(1,k.one?Rt:Math.floor(Rt/2)),k.w=Math.max((k.one?k.L:k.L*2)*xi,Hi.test(Te)?7:5)}else k.w=k.k==="pedestrian"?5:k.k==="service"?4:2.4;if(k.b){k.len=0;for(let Oe=0;Oe<k.p.length-1;Oe++)k.len+=Math.hypot(k.p[Oe+1][0]-k.p[Oe][0],k.p[Oe+1][1]-k.p[Oe][1]);k.H=Math.min(1.7,k.len*0.07)}}var Li=Ba.roads.filter((k)=>k.d),Zs=Ba.roads.filter((k)=>!k.d),wf=Zs.filter((k)=>k.k==="service");var wd=fi.filter((k)=>!As(k.x,k.z,-40)),Pd=(k,Te)=>k.length?k:Te,Ml=Pd(wd.filter((k)=>k.car.length),fi),Tl=Pd(wd.filter((k)=>k.inc),fi);var cs=(k,Te)=>Te==="car"?k.len/k.v:k.len*(k.road.k==="steps"?Te==="bike"?30:1.5:1),qg=826427472;function Kg(){let k=new Map(qi.map((pr,Sr)=>[pr,Sr])),Te=(pr)=>Int32Array.from(pr,(Sr)=>Sr.id),re=(pr)=>Float64Array.from(Pi,pr),Oe=(pr)=>Int32Array.from(Pi,pr),We=(pr)=>{let Sr=new Int32Array(Ao.length+1),Rr=[];return Ao.forEach((br,fr)=>{Sr[fr]=Rr.length;for(let rr of br[pr])Rr.push(rr.id)}),Sr[Ao.length]=Rr.length,[Sr,Int32Array.from(Rr)]},Rt=[Float64Array.of(xi,ds,Ks),Oe((pr)=>pr.a.id),Oe((pr)=>pr.b.id),Oe((pr)=>pr.road.L||1),Oe((pr)=>pr.road.one?1:0),Oe((pr)=>pr.ph??-1),re((pr)=>pr.len),re((pr)=>pr.ux),re((pr)=>pr.uz),re((pr)=>Math.atan2(pr.ux,pr.uz)),re((pr)=>pr.v),Float64Array.from(Ao,(pr)=>pr.x),Float64Array.from(Ao,(pr)=>pr.z),Int32Array.from(Ao,(pr)=>pr.box?k.get(pr.box):-1),...We("walk"),...We("car"),re((pr)=>cs(pr,"walk")),re((pr)=>cs(pr,"bike")),re((pr)=>cs(pr,"car")),Int32Array.from(qi,(pr)=>pr.sig?1:0),Int32Array.from(qi,(pr)=>pr.ph.length),Int32Array.from(qi.flatMap((pr)=>[0,1,2,3].map((Sr)=>pr.ph[Sr]??-1))),Float64Array.from(qi,(pr)=>pr.off),Te(fi),Te(Ml),Te(Tl)],It=8+Rt.length*8,en=[qg,Rt.length];for(let pr of Rt)en.push(It,pr.length),It+=pr.byteLength+7&-8;let vr=new Uint8Array(It);return vr.set(new Uint8Array(Int32Array.from(en).buffer)),Rt.forEach((pr,Sr)=>vr.set(new Uint8Array(pr.buffer),en[2+Sr*2])),vr}var xo={x:null,bytes:0,why:"",i32:(k,Te)=>new Int32Array(xo.x.memory.buffer,k,Te),f64:(k,Te)=>new Float64Array(xo.x.memory.buffer,k,Te)};try{if(new URLSearchParams(location.search).get("engine")==="js")throw Error("?engine=js");let k=await fetch(new URL("engine.wasm",import.meta.url));if(!k.ok)throw Error("engine.wasm "+k.status);let Te=await k.arrayBuffer(),{instance:re}=await WebAssembly.instantiate(Te,{}),Oe=re.exports,We=Kg(),Rt=Oe.alloc(We.length);if(!Rt)throw Error("no memory");new Uint8Array(Oe.memory.buffer,Rt,We.length).set(We);let It=Oe.init(Rt);if(It)throw Error("engine.wasm init "+It);xo.x=Oe,xo.bytes=Te.byteLength}catch(k){xo.why=String(k.message||k)}function $s(k,Te,re,Oe=cs){let We=Ao.length,Rt=new Float64Array(We).fill(1/0),It=Array(We).fill(null),en=[[0,k.id]],vr=re==="car"?"car":"walk";Rt[k.id]=0;let pr=(br)=>{let fr=en.push(br)-1;while(fr>0){let rr=fr-1>>1;if(en[rr][0]<=en[fr][0])break;[en[rr],en[fr]]=[en[fr],en[rr]],fr=rr}},Sr=()=>{let br=en[0],fr=en.pop();if(en.length){en[0]=fr;let rr=0;for(;;){let Ar=rr,Qn=2*rr+1,$n=Qn+1;if(Qn<en.length&&en[Qn][0]<en[Ar][0])Ar=Qn;if($n<en.length&&en[$n][0]<en[Ar][0])Ar=$n;if(Ar===rr)break;[en[Ar],en[rr]]=[en[rr],en[Ar]],rr=Ar}}return br};while(en.length){let[br,fr]=Sr();if(br>Rt[fr])continue;if(fr===Te.id)break;for(let rr of Ao[fr][vr]){let Ar=br+Oe(rr,re);if(Ar<Rt[rr.b.id])Rt[rr.b.id]=Ar,It[rr.b.id]=rr,pr([Ar,rr.b.id])}}if(!It[Te.id])return null;let Rr=[];for(let br=It[Te.id];br;br=It[br.a.id])Rr.push(br);return Rr.reverse()}var Jo=(k)=>k.reduce((Te,re)=>Te+re.len,0),Yg={walk:0,bike:1,car:2},Pf=xo.x&&((k,Te,re)=>{let Oe=xo.x.route(k.id,Te.id,Yg[re]);if(Oe<0)return null;let We=xo.i32(xo.x.ptr(0),Oe),Rt=Array(Oe);for(let It=0;It<Oe;It++)Rt[It]=Pi[We[It]];return Rt}),Ro=Pf||$s;var Ea={view:"follow",tour:!0,speed:1,settle:0,car:null,drag:!1},ai=new Set,ei={f:0,t:0,run:!1},ta={stage:"off",rider:null,who:null,bus:null,path:null,cum:[],total:0,next:1,tag:null,steps:[]};var gi=new o,yi=new U,ui=new e(0,1,0),zo=new e,Di=new e,go=new e,ps=new e;var Lf={walk:1.5,run:4.2,bike:6.5},js={skin:[15911328,14724222,13209442,16177080],shirt:[15026235,15775538,3116891,4161488,9329600,15895100,16777215,2071208],pants:[3096150,4868682,7032634,3038282,8030100],hair:[1907224,3089436,4863268,10132122]};function Zg(k){let Te=new q,re=($n)=>new w({color:$n}),Oe=re(k.skin),We=re(k.shirt),Rt=re(k.pants),It=re(k.hair),en=re(2763306),vr=($n,Dr,Fr,Nr,Hr)=>{let Br=new d($n,Dr);return Br.position.set(Fr,Nr,Hr),Br.castShadow=!0,Br},pr=new q,Sr=new q;Sr.position.y=0.86,pr.add(Sr),Te.add(pr),Sr.add(vr(new Yn(0.23,0.4,4,10),We,0,0.28,0));let Rr=new q;Rr.position.set(0,0.88,0.02),Rr.add(vr(new ee(0.28,16,12),Oe,0,0,0),vr(new ee(0.295,16,10,0,Math.PI*2,0,Math.PI*0.52),It,0,0.02,-0.03));for(let $n of[-0.1,0.1])Rr.add(vr(new ee(0.04,8,6),en,$n,0,0.255));if(k.cap)Rr.add(vr(new H(0.3,0.3,0.1,14),We,0,0.2,0),vr(new _(0.36,0.04,0.24),We,0,0.16,0.3));if(k.bag)Sr.add(vr(new _(0.34,0.42,0.18),re(k.bag),0,0.3,-0.27));Sr.add(Rr);let br=($n,Dr,Fr,Nr,Hr,Br)=>{let Kn=new q;if(Kn.position.set($n,Dr,0),Kn.add(vr(new Yn(Nr,Fr,3,8),Hr,0,-Fr/2-Nr*0.4,0)),Br)Kn.add(vr(new _(0.15,0.1,0.28),en,0,-Fr-Nr-0.08,0.06));else Kn.add(vr(new ee(Nr*1.15,8,6),Oe,0,-Fr-Nr,0));return Kn},fr=br(-0.12,0.84,0.62,0.095,Rt,!0),rr=br(0.12,0.84,0.62,0.095,Rt,!0),Ar=br(-0.32,0.5,0.4,0.07,We),Qn=br(0.32,0.5,0.4,0.07,We);return pr.add(fr,rr),Sr.add(Ar,Qn),Te.scale.setScalar(1.2),{g:Te,body:pr,upper:Sr,head:Rr,legL:fr,legR:rr,armL:Ar,armR:Qn}}function $g(k){let Te=new q,re=(vr)=>new w({color:vr}),Oe=re(k),We=re(2236962),Rt=(vr,pr,Sr,Rr)=>{let br=new e(...vr),fr=new e(...pr),rr=new d(new H(Sr,Sr,br.distanceTo(fr),6),Rr);rr.position.copy(br).add(fr).multiplyScalar(0.5),rr.quaternion.setFromUnitVectors(ui,fr.clone().sub(br).normalize()),rr.castShadow=!0,Te.add(rr)},It=[0.56,-0.56].map((vr)=>{let pr=new q;pr.position.set(0,0.36,vr);let Sr=new d(new hr(0.33,0.035,6,20).rotateY(Math.PI/2),We);return Sr.castShadow=!0,pr.add(Sr,new d(new _(0.02,0.62,0.03),Oe),new d(new _(0.02,0.03,0.62),Oe)),Te.add(pr),pr});Rt([0,0.36,-0.56],[0,0.95,-0.22],0.03,Oe),Rt([0,0.95,-0.22],[0,0.98,0.42],0.03,Oe),Rt([0,0.45,0.02],[0,0.95,-0.22],0.03,Oe),Rt([0,0.45,0.02],[0,0.98,0.42],0.03,Oe),Rt([0,0.36,-0.56],[0,0.45,0.02],0.03,Oe),Rt([0,0.36,0.56],[0,1.12,0.4],0.03,Oe),Rt([-0.26,1.12,0.4],[0.26,1.12,0.4],0.025,We);let en=new d(new _(0.16,0.06,0.3),We);return en.position.set(0,1,-0.24),Te.add(en),Te.scale.setScalar(1.2),{g:Te,wheels:It}}var oi=[];function yf(k,Te,re){let Oe={skin:js.skin[Bi(re)%4],shirt:js.shirt[re%8],pants:js.pants[Bi(re+3)%5],hair:js.hair[Bi(re+7)%4],cap:re%3===1,bag:re%4===0?3497114:0},We={id:re,x:k.x,z:k.z,ang:Wi()*6.28,mode:Te,v:0,node:k,path:null,i:0,auto:!0,wait:0,ph:Wi()*6,dist:0,jit:(Wi()-0.5)*1.2,goal:null,person:Zg(Oe),bike:$g(js.shirt[(re+3)%8])};return We.grp=new q,We.grp.add(We.person.g,We.bike.g),$a.add(We.grp),oi.push(We),We}function Ld(k,Te){let{person:re,v:Oe}=k,We=k.mode==="bike",Rt=1-Math.exp(-Te*10);k.bike.g.visible=We;let It=0,en=0,vr=0,pr=0,Sr=0,Rr=0;if(We){k.ph+=Oe*Te*1.5,It=0.5,Sr=-1,vr=0.5,Rr=-1.05;for(let fr of k.bike.wheels)fr.rotation.x+=Oe*Te/0.4}else if(Oe>0.1){let fr=Oe>2.6;k.ph+=Oe*Te*(fr?2.3:4.1),It=fr?0.95:0.55,en=fr?1:0.5,vr=fr?0.2:0.03,pr=fr?0.09:0.035,Rr=fr?-0.25:0}let br=Math.sin(k.ph);re.legL.rotation.x+=(Sr+br*It-re.legL.rotation.x)*Rt,re.legR.rotation.x+=(Sr-br*It-re.legR.rotation.x)*Rt,re.armL.rotation.x+=(Rr-br*en-re.armL.rotation.x)*Rt,re.armR.rotation.x+=(Rr+br*en-re.armR.rotation.x)*Rt,re.upper.rotation.x+=(vr-re.upper.rotation.x)*Rt,re.head.rotation.x=-re.upper.rotation.x*0.8,re.body.position.y+=((We?0.2:Math.abs(br)*pr)-re.body.position.y)*Rt,re.body.position.z+=((We?-0.2:0)-re.body.position.z)*Rt,k.y=ws(k.x,k.z),k.grp.position.set(k.x,k.y,k.z),k.grp.rotation.y=k.ang}var Ni={car:{n:"รถเก๋ง",share:0.6,len:4.6,half:0.95},truck:{n:"รถบรรทุก",share:0.12,len:7,half:1.2},bus:{n:"รถเมล์",share:0.1,len:9.1,half:1.25},songthaew:{n:"รถสองแถว",share:0.18,len:4.9,half:0.95}},yd=Object.values(Ni).flatMap((k)=>Array(Math.round(k.share*50)).fill(k)),jg=(k)=>yd[k*17%yd.length],_i={held:1,yield:2,give:4,lead:8,jam:16,red:32,turn:64,full:128},bl=(k)=>Object.entries(_i).filter((Te)=>k&Te[1]).map((Te)=>Te[0]).join(" "),Dd=2*Math.PI,Ui=(k,Te)=>Math.sqrt(k*k+Te*Te),Qg=(k)=>k-Dd*Math.floor((k+Math.PI)/Dd),ys=(k,Te)=>k.road.one?((k.road.L-1)/2-Te)*xi:(k.road.L-0.5-Te)*xi,Ls=(k)=>{let Te=k.path[k.i],re=k.d/Te.len;k.ux=Te.ux,k.uz=Te.uz,k.ix=Te.a.x+(Te.b.x-Te.a.x)*re+Te.uz*k.off,k.iz=Te.a.z+(Te.b.z-Te.a.z)*re-Te.ux*k.off},Uf=()=>({overtakes:0,laneChanges:0,hits:0,hitPairs:0,seconds:0,respawns:0,backups:0,trips:0,jams:[],walls:[],log:[],walkSteps:0,inWall:0}),Df=(k)=>k.path?k.path[k.i].road.n||k.path[k.i].road.k:"-",Nf=(k,Te)=>[Math.round(k.x),Math.round(k.z),Df(k),k.kind.n,bl(k.why),Te?"by "+Te.kind.n+" "+bl(Te.why):""],If=(k,Te)=>[Math.round(k.x),Math.round(k.z),Df(k),Df(Te),k.kind.n+"/"+Te.kind.n];function Al(k,Te){let re=()=>{Te=Te+1831565813|0;let ur=Math.imul(Te^Te>>>15,1|Te);return ur=ur+Math.imul(ur^ur>>>7,61|ur)^ur,((ur^ur>>>14)>>>0)/4294967296},Oe=(ur)=>ur[Math.floor(re()*ur.length)],We=[],Rt=Uf();function It(ur){for(let yr=0;yr<6;yr++){let Kr=Ro(ur.node,Oe(Tl),"car");if(Kr&&Kr.length>1){ur.path=Kr,ur.i=0,ur.d=0;return}}ur.node=Oe(fi),ur.path=null}for(let ur=0;ur<k;ur++){let yr={id:ur,node:Oe(fi),k:0.7+re()*0.5,x:0,z:0,ang:0,v:0,lane:0,off:0,path:null,kind:jg(ur),laneAt:0,i:0,d:0,ix:0,iz:0,ux:0,uz:0,y:0,passing:null,yieldTo:null,backing:0,giveT:0,giveWay:null,jam:!1,jamBy:null,jamT:0,jamSeen:!1,stuckT:0,odo:0,odoMark:0,holdUntil:0,why:0,merging:!1};for(let Kr=0;Kr<30;Kr++){if(yr.node=Oe(fi),It(yr),!yr.path)continue;if(yr.d=re()*yr.path[0].len,yr.off=ys(yr.path[0],0),Ls(yr),yr.x=yr.ix,yr.z=yr.iz,yr.ang=Math.atan2(yr.ux,yr.uz),We.every((Wr)=>!Wr.path||Ui(Wr.x-yr.x,Wr.z-yr.z)>16))break;yr.path=null}We.push(yr)}function en(ur,yr,Kr,Wr){for(let Zr of We){if(Zr===ur||!Zr.path)continue;let Vn=Zr.x-ur.x,Xr=Zr.z-ur.z,jr=Vn*ur.ux+Xr*ur.uz;if(jr<-Kr||jr>Wr)continue;if(Math.abs(Vn*ur.uz-Xr*ur.ux-yr)<2.3)return!1}return!0}function vr(ur,yr,Kr){if(ur.id>yr.id)[ur,yr]=[yr,ur];let Wr=yr.x-ur.x,Zr=yr.z-ur.z;return Math.abs(ur.ux*yr.ux+ur.uz*yr.uz)>0.7?Math.abs(Wr*ur.ux+Zr*ur.uz)<(ur.kind.len+yr.kind.len)/2-0.3+Kr&&Math.abs(Wr*ur.uz-Zr*ur.ux)<ur.kind.half+yr.kind.half-0.25+Kr:Ui(Wr,Zr)<2.1+Kr}function pr(ur,yr){let Kr=yr.x-ur.x,Wr=yr.z-ur.z,Zr=ur.kind.len/2-0.25,Vn=ur.kind.half-0.2,Xr=yr.kind.len/2-0.25,jr=yr.kind.half-0.2,aa=Math.abs(ur.ux*yr.ux+ur.uz*yr.uz),zr=Math.abs(ur.ux*yr.uz-ur.uz*yr.ux);return Math.abs(Kr*ur.ux+Wr*ur.uz)<Zr+Xr*aa+jr*zr&&Math.abs(Kr*ur.uz-Wr*ur.ux)<Vn+Xr*zr+jr*aa&&Math.abs(Kr*yr.ux+Wr*yr.uz)<Xr+Zr*aa+Vn*zr&&Math.abs(Kr*yr.uz-Wr*yr.ux)<jr+Zr*zr+Vn*aa}let Sr=(ur,yr)=>vr(ur,yr,0.15)||pr(ur,yr);function Rr(ur){for(let yr of We)if(yr!==ur&&yr.path&&Math.abs(yr.x-ur.x)<=14&&Math.abs(yr.z-ur.z)<=14&&Sr(ur,yr))return yr;return null}let br=["path","i","d","off","x","z","ix","iz","ux","uz","lane","node","ang","passing"],fr={},rr={};function Ar(ur){for(let yr=0;yr<40;yr++){if(ur.node=Oe(Ml),ur.path=null,It(ur),!ur.path)continue;if(ur.lane=0,ur.off=ys(ur.path[0],0),ur.d=Math.min(1,ur.path[0].len/2),Ls(ur),ur.x=ur.ix,ur.z=ur.iz,ur.ang=Math.atan2(ur.ux,ur.uz),ur.v=0,ur.passing=null,ur.backing=0,ur.giveT=0,ur.jam=!1,ur.stuckT=0,ur.odoMark=ur.odo,We.every((Kr)=>Kr===ur||!Kr.path||Ui(Kr.x-ur.x,Kr.z-ur.z)>25))return!0}return!1}let Qn=new Set,$n=new Set,Dr=new Map,Fr=new Map,Nr=9,Hr=9;function Br(ur,yr,Kr){for(let Wr=yr+1,Zr=0;Wr<ur.path.length&&Zr<60;Zr+=ur.path[Wr].len,Wr++){if(ur.path[Wr].a.box!==Kr)break;let Vn=ur.path[Wr].b.box===Kr,Xr=Dr.get(ur.path[Wr]);if(Xr){for(let jr of Xr)if(jr!==ur&&jr.v<0.6&&(Vn||jr.d<12+ur.kind.len))return!1}}return!0}function Kn(ur,yr,Kr){let Wr=(Vn,Xr)=>Vn.sig?Ps(Vn,Xr.ph,yr)!=="r":Vn.own===Xr;Dr.clear(),Fr.clear();let Zr=(Vn,Xr,jr)=>{let aa=Fr.get(Vn);if(aa)aa.push([Xr,jr]);else Fr.set(Vn,[[Xr,jr]])};for(let Vn of We){if(!Vn.path)continue;let Xr=Vn.path[Vn.i],jr=Dr.get(Xr);if(jr)jr.push(Vn);else Dr.set(Xr,[Vn]);let aa=Xr.a.box;if(aa&&(Xr.b.box===aa||Vn.d<Hr)){let zr=Vn.i-1;while(zr>=0&&Vn.path[zr].a.box===aa)zr--;if(zr>=0)Zr(aa,Vn.path[zr],-1)}for(let zr=Vn.i,da=Xr.len-Vn.d;zr<Vn.path.length&&da<Nr+2+Vn.v*1.4;zr++,da+=zr<Vn.path.length?Vn.path[zr].len:0){let ra=Vn.path[zr].b.box;if(ra&&Vn.path[zr].a.box!==ra&&Br(Vn,zr,ra))Zr(ra,Vn.path[zr],da)}}for(let[Vn,Xr]of Fr){if(Vn.sig)continue;if(Vn.own&&Xr.some((zr)=>zr[0]===Vn.own&&zr[1]<Nr+3)&&!(yr-Vn.ownAt>14000&&Xr.some((zr)=>zr[0]!==Vn.own)&&!Xr.some((zr)=>zr[0]===Vn.own&&zr[1]<4)))continue;let jr=Vn.own,aa=null;for(let zr of Xr)if((!aa||zr[1]<aa[1])&&(zr[0]!==jr||Xr.every((da)=>da[0]===jr)))aa=zr;Vn.own=aa[0],Vn.ownAt=yr}for(let Vn of We){if(!Vn.path){if(!Ar(Vn)){Vn.path=null;continue}}for(let Jr of br)fr[Jr]=Vn[Jr];let Xr=!1,jr=0;if(Vn.odo-Vn.odoMark>8)Vn.odoMark=Vn.odo,Vn.stuckT=0,Vn.jamSeen=!1;else if(!(Vn.holdUntil>yr)&&!(Vn.why&_i.red&&!(Vn.why&_i.full)))Vn.stuckT+=ur;if(Vn.jam)Vn.jamSeen=!0;if(Vn.jamT=Vn.jam?Vn.jamT+ur:0,!(Vn.backing>0)&&Vn.jamT>3&&Vn.jamBy&&Vn.jamBy.path){let Jr=!1,Ta=Vn.id;for(let Ma=Vn.jamBy,ba=0;Ma&&Ma.jam&&ba<6;Ma=Ma.jamBy,ba++){if(Ma===Vn){Jr=!0;break}Ta=Math.max(Ta,Ma.id)}if(Jr&&Ta===Vn.id||Vn.jamT>18)Vn.backing=7,Vn.giveWay=Vn.jamBy,Vn.giveT=6,Vn.jamT=0,Vn.passing=null,Rt.backups++}if(Vn.backing>0){let Jr=Math.min(2*ur,Vn.backing);Vn.backing-=Jr,Vn.d-=Jr,Vn.v=0,Vn.jam=!1;while(Vn.d<0&&Vn.i>0)Vn.i--,Vn.d+=Vn.path[Vn.i].len;if(Vn.d<0)Vn.d=0,Vn.backing=0;Ls(Vn);{let Ta=Vn.ix-Vn.x,Ma=Vn.iz-Vn.z,ba=Ui(Ta,Ma),no=Math.min(ba,Jr*1.5+0.5*ur);if(ba>0.000001)Vn.x+=Ta/ba*no,Vn.z+=Ma/ba*no}if(Rr(Vn)){for(let Ta of br)Vn[Ta]=fr[Ta];Vn.backing=0}continue}if(Vn.giveT>0)Vn.giveT-=ur;let aa=Vn.path[Vn.i],zr=aa.v*Vn.k,da=9+Vn.v*2.2,ra=zr,fa=null,Ua=1e9,ya=!1;for(let Jr of We){if(Jr===Vn||!Jr.path)continue;let Ta=Jr.x-Vn.x,Ma=Jr.z-Vn.z,ba=Ta*Vn.ux+Ma*Vn.uz;if(Math.abs(Ta)<34&&Math.abs(Ma)<34){let _o=Vn.ux*Jr.ux+Vn.uz*Jr.uz>0.5;if(Jr.v>0.5&&(_o?ba>0&&Math.abs(Ta*Vn.uz-Ma*Vn.ux)>=1.9:Vn.id>Jr.id)&&Jr.yieldTo!==Vn)for(let Wo=0.3,vo=Math.abs(Vn.ux*Jr.ux+Vn.uz*Jr.uz)<0.6;Wo<=3;Wo+=0.3){let Lo=Math.max(Vn.v,3)*Wo,Xo=Jr.v*Wo,No=Ta+Jr.ux*Xo-Vn.ux*Lo,$o=Ma+Jr.uz*Xo-Vn.uz*Lo;if(vo?Ui(No,$o)<4.6:Math.abs(No*Vn.uz-$o*Vn.ux)<Vn.kind.half+Jr.kind.half+0.3&&Math.abs(No*Vn.ux+$o*Vn.uz)<(Vn.kind.len+Jr.kind.len)/2+1){ya=!0,Vn.yieldTo=Jr;break}}}{let _o=Math.abs(Ta*Vn.uz-Ma*Vn.ux),Po=(Vn.kind.len+Jr.kind.len)/2+2;if((Vn.merging||Jr.merging)&&Vn.ux*Jr.ux+Vn.uz*Jr.uz>0.5&&_o>=1.2&&_o<4.2&&Math.abs(ba)<Po&&(ba>0.05||ba>-0.05&&Vn.id>Jr.id))ra=Math.min(ra,Math.max(0,Jr.v-2.5)),Xr=!0}if(ba<=0||ba>da+8)continue;let no=Math.abs(Ta*Vn.uz-Ma*Vn.ux),ro=ba-(Vn.kind.len+Jr.kind.len)/2;if(Vn.ux*Jr.ux+Vn.uz*Jr.uz>0.5){if(no<1.9&&ro<Ua&&ba<da+Jr.kind.len/2)fa=Jr,Ua=ro}else if(Jr.v>0.5&&ro<5&&no<2.4&&!(Jr.yieldTo===Vn&&Vn.id<Jr.id))ya=!0,Vn.yieldTo=Jr}if(!ya)Vn.yieldTo=null;for(let Jr=0,Ta=-Vn.d;Jr<3&&Vn.i+Jr<Vn.path.length&&Ta<da+6;Ta+=Vn.path[Vn.i+Jr].len,Jr++){let Ma=Dr.get(Vn.path[Vn.i+Jr]);if(!Ma)continue;for(let ba of Ma){if(ba===Vn||Jr===0&&ba.d<=Vn.d)continue;if(Math.abs(ba.lane-Vn.lane)>0&&Jr===0&&Math.abs(ba.off-Vn.off)>2)continue;let no=Ta+ba.d-(Vn.kind.len+ba.kind.len)/2;if(no<Ua&&no<da)fa=ba,Ua=no}}{let Jr=Vn.path[Vn.i+1];if(Jr&&aa.len-Vn.d<45&&Vn.lane>Jr.road.L-1)Vn.lane=Jr.road.L-1}if(fa){let Jr=fa.v<zr-0.8,Ta=aa.road.L;if(Jr&&Ta>1&&Vn.lane<Ta-1&&yr-Vn.laneAt>2500&&en(Vn,-xi,8,da+6))Vn.lane++,Vn.laneAt=yr,Vn.passing=fa,Rt.laneChanges++;else ra=Math.min(ra,Ua<2.5?0:fa.v+(Ua-5)*0.7)}else if(Vn.lane>0&&yr-Vn.laneAt>4000&&en(Vn,xi,9,22))Vn.lane--,Vn.laneAt=yr,Rt.laneChanges++;if(Vn.passing){let Jr=Vn.passing;if((Jr.x-Vn.x)*Vn.ux+(Jr.z-Vn.z)*Vn.uz<-(Vn.kind.len+Jr.kind.len)/2)Rt.overtakes++,Vn.passing=null;else if(yr-Vn.laneAt>25000)Vn.passing=null}if(ya)ra=0;if(Vn.giveT>0&&Vn.giveWay&&Vn.giveWay.path&&Ui(Vn.giveWay.x-Vn.x,Vn.giveWay.z-Vn.z)<16)ra=0,Xr=!0;for(let Jr=Vn.i,Ta=aa.len-Vn.d;Jr<Vn.path.length&&Ta<Nr+2+Vn.v*1.4;Jr++,Ta+=Jr<Vn.path.length?Vn.path[Jr].len:0){let Ma=Vn.path[Jr].b.box;if(!Ma||Vn.path[Jr].a.box===Ma)continue;if(Wr(Ma,Vn.path[Jr])&&(Ta<=2||Br(Vn,Jr,Ma)))continue;if(Ta>Nr-3)ra=Math.min(ra,Math.max(0,Ta-Nr)*0.9),Xr=!0,jr=(Ma.sig?_i.red:_i.turn)|(Wr(Ma,Vn.path[Jr])?_i.full:0);break}for(let Jr of Kr){let Ta=Jr.x-Vn.x,Ma=Jr.z-Vn.z,ba=Ta*Vn.ux+Ma*Vn.uz;if(ba<0||ba>Vn.kind.len/2+4+Vn.v*0.9)continue;if(Math.abs(Ta*Vn.uz-Ma*Vn.ux)<Vn.kind.half+0.9)ra=0}if(Vn.holdUntil>yr)ra=0;if(Vn.why=(Xr?_i.held:0)|(ya?_i.yield:0)|(Vn.giveT>0?_i.give:0)|(fa&&ra<0.5?_i.lead:0)|(Vn.jam?_i.jam:0)|jr,Vn.v+=ao(ra-Vn.v,-10*ur,2.6*ur),Vn.v<0)Vn.v=0;if(Vn.jam=!1,Vn.stuckT>(Vn.jamSeen?40:100)){Vn.stuckT=0,Vn.jamSeen=!1,Rt.respawns++,Rt.jams.push(Nf(Vn,Vn.jamBy));for(let Jr of br)fr[Jr]=Vn[Jr];if(!Ar(Vn))for(let Jr of br)Vn[Jr]=fr[Jr];continue}let ia=Vn.v*ur,pa=ia;while(ia>0&&Vn.path){let Jr=Vn.path[Vn.i],Ta=Jr.len-Vn.d;if(ia<Ta)Vn.d+=ia,ia=0;else if(ia-=Ta,Vn.d=0,Vn.node=Jr.b,++Vn.i>=Vn.path.length){if(!Ar(Vn))for(let Ma of br)Vn[Ma]=fr[Ma];Rt.trips++,ia=0;break}else Vn.lane=Math.min(Vn.lane,Vn.path[Vn.i].road.L-1)}let Da=Vn.path[Vn.i],za=ys(Da,Math.min(Vn.lane,Da.road.L-1));Vn.merging=Math.abs(za-Vn.off)>0.3,Vn.off+=ao(za-Vn.off,-2.2*ur,2.2*ur),Ls(Vn);{let Jr=Vn.ix-Vn.x,Ta=Vn.iz-Vn.z,Ma=Ui(Jr,Ta),ba=Math.min(Ma,Vn.v*ur*2.4+1.5*ur);if(Ma>40)Vn.x=Vn.ix,Vn.z=Vn.iz;else if(Ma>0.000001)Vn.x+=Jr/Ma*ba,Vn.z+=Ta/Ma*ba}Vn.ang+=Qg(Math.atan2(Vn.ux,Vn.uz)-Vn.ang)*Math.min(1,ur*7);let Ha=Rr(Vn);if(!Ha)Vn.odo+=pa;if(Ha){let Jr=Ui(Ha.x-Vn.x,Ha.z-Vn.z);for(let Ta of br)rr[Ta]=Vn[Ta],Vn[Ta]=fr[Ta];if(Sr(Vn,Ha)&&Jr>Ui(Ha.x-Vn.x,Ha.z-Vn.z))for(let Ta of br)Vn[Ta]=rr[Ta];else{for(let ba of br)Vn[ba]=rr[ba];Vn.off=fr.off,Ls(Vn);let Ta=(rr.x-fr.x)*Vn.ux+(rr.z-fr.z)*Vn.uz;Vn.x=fr.x+Vn.ux*Math.max(0,Ta),Vn.z=fr.z+Vn.uz*Math.max(0,Ta);let Ma=Ta>0.001?Rr(Vn):Ha;if(Ma){for(let ba of br)Vn[ba]=fr[ba];Vn.v=0,Vn.jam=!0,Vn.jamBy=Ma}}}}Rt.seconds+=ur,$n.clear();for(let Vn=0;Vn<We.length;Vn++)for(let Xr=Vn+1;Xr<We.length;Xr++){let jr=We[Vn],aa=We[Xr];if(!jr.path||!aa.path)continue;let zr=aa.x-jr.x,da=aa.z-jr.z;if(Math.abs(zr)>12||Math.abs(da)>12)continue;if(Math.abs(jr.ux*aa.ux+jr.uz*aa.uz)>0.7?Math.abs(zr*jr.ux+da*jr.uz)<(jr.kind.len+aa.kind.len)/2-0.3&&Math.abs(zr*jr.uz-da*jr.ux)<jr.kind.half+aa.kind.half-0.25:Ui(zr,da)<2.1){let Ua=Vn+"-"+Xr;if($n.add(Ua),!Qn.has(Ua))Rt.hits++,Rt.log.push(If(jr,aa))}}Rt.hitPairs=$n.size,[Qn,$n]=[$n,Qn]}return{kind:"js",cars:We,traffic:Rt,step:Kn,rng:()=>Te>>>0,place(ur,yr,Kr){Object.assign(ur,{path:yr,i:0,d:Kr,lane:0,off:ys(yr[0],0),node:yr[0].a,v:0,passing:null,backing:0,giveT:0,jam:!1,stuckT:0,odoMark:ur.odo}),Ls(ur),ur.x=ur.ix,ur.z=ur.iz,ur.ang=Math.atan2(ur.ux,ur.uz)},hold(ur,yr){ur.holdUntil=yr}}}var Ud=["k","x","z","ang","v","off","d","ix","iz","ux","uz","laneAt","backing","giveT","jamT","stuckT","odo","odoMark","holdUntil"],Jg=19,e_=20,Nd=232,Co={node:0,lane:1,on:2,i:3,plen:4,pathId:6,passing:7,yieldTo:8,giveWay:9,jamBy:10,jam:11,jamSeen:12,merging:13,why:14},t_=["overtakes","laneChanges","hits","hitPairs","respawns","backups","trips"],n_=64,Id=256;function Od(k,Te){let re=xo.x,Oe=Al(k,Te),We=Oe.cars,Rt=Uf(),It=new Int32Array(k);if(re.cars_init(k,Id,Oe.rng()|0))throw Error("engine.wasm: no memory for the vehicles");let en=re.ptr(1),vr=(fr)=>xo.f64(en+fr*Nd,21),pr=(fr)=>xo.i32(en+fr*Nd+168,16),Sr=(fr,rr,Ar)=>{xo.i32(re.ptr(0),rr.length).set(rr.map((Qn)=>Qn.id)),re.place(fr,rr.length,Ar)},Rr=(fr)=>fr<0?null:We[fr];function br(fr){let rr=We[fr],Ar=vr(fr),Qn=pr(fr);for(let $n=0;$n<Ud.length;$n++)rr[Ud[$n]]=Ar[$n];if(rr.node=Ao[Qn[Co.node]],rr.lane=Qn[Co.lane],rr.i=Qn[Co.i],rr.why=Qn[Co.why],rr.passing=Rr(Qn[Co.passing]),rr.yieldTo=Rr(Qn[Co.yieldTo]),rr.giveWay=Rr(Qn[Co.giveWay]),rr.jamBy=Rr(Qn[Co.jamBy]),rr.jam=!!Qn[Co.jam],rr.jamSeen=!!Qn[Co.jamSeen],rr.merging=!!Qn[Co.merging],!Qn[Co.on])rr.path=null,It[fr]=0;else if(It[fr]!==Qn[Co.pathId])It[fr]=Qn[Co.pathId],rr.path=Array.from(xo.i32(re.path_ptr(fr),Qn[Co.plen]),($n)=>Pi[$n])}for(let fr of We){let rr=vr(fr.id),Ar=pr(fr.id);if(rr[0]=fr.k,rr[Jg]=fr.kind.len,rr[e_]=fr.kind.half,Ar[Co.node]=fr.node.id,Ar[Co.passing]=Ar[Co.yieldTo]=Ar[Co.giveWay]=Ar[Co.jamBy]=-1,fr.path)Sr(fr.id,fr.path,fr.d),It[fr.id]=pr(fr.id)[Co.pathId]}return{kind:"wasm",cars:We,traffic:Rt,rng:()=>re.rng()>>>0,step(fr,rr,Ar){let Qn=Math.min(Id,Ar.length),$n=xo.f64(re.ptr(2),Qn*2);for(let Fr=0;Fr<Qn;Fr++)$n[Fr*2]=Ar[Fr].x,$n[Fr*2+1]=Ar[Fr].z;re.step(fr,rr,Qn);for(let Fr=0;Fr<k;Fr++)br(Fr);let Dr=xo.i32(re.ptr(4),9);t_.forEach((Fr,Nr)=>{Rt[Fr]=Dr[Nr]}),Rt.seconds+=fr;for(let Fr of[0,1])for(let Nr=0;Nr<Dr[7+Fr];Nr++){let[Hr,Br,Kn,ur,yr,Kr,Wr,Zr]=xo.f64(re.ptr(3)+(Fr*n_+Nr)*64,8),Vn=(Xr,jr,aa)=>({...We[Xr],x:Kn,z:ur,path:[Pi[jr]],i:0,why:aa});if(Fr)Rt.log.push(If(Vn(Hr,yr,Wr),Vn(Br,Kr,Zr)));else Rt.jams.push(Nf(Vn(Hr,yr,Wr),Br<0?null:Vn(Br,yr,Zr)))}},place(fr,rr,Ar){Sr(fr.id,rr,Ar),br(fr.id),fr.path=rr},hold(fr,rr){vr(fr.id)[18]=rr,fr.holdUntil=rr}}}function Ds(k,Te=!1){let re=k[0].index!==null,Oe=new Set(Object.keys(k[0].attributes)),We=new Set(Object.keys(k[0].morphAttributes)),Rt={},It={},en=k[0].morphTargetsRelative,vr=new S;vr.morphTargetsRelative=en;let pr=0;for(let Sr=0;Sr<k.length;++Sr){let Rr=k[Sr],br=0,fr=0;if(re!==(Rr.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+Sr+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let rr in Rr.attributes){if(!Oe.has(rr))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+Sr+'. All geometries must have compatible attributes; make sure "'+rr+'" attribute exists among all geometries, or in none of them.'),null;if(Rt[rr]===void 0)Rt[rr]=[];Rt[rr].push(Rr.attributes[rr]),br++}if(br!==Oe.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+Sr+". Make sure all geometries have the same number of attributes."),null;if(en!==Rr.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+Sr+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let rr in Rr.morphAttributes){if(!We.has(rr))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+Sr+".  .morphAttributes must be consistent throughout all geometries."),null;if(Rr.morphAttributes[rr].length!==k[0].morphAttributes[rr].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+Sr+'. All geometries must have the same number of morph targets for the "'+rr+'" morph attribute.'),null;if(It[rr]===void 0)It[rr]=[];It[rr].push(Rr.morphAttributes[rr]),fr++}if(fr!==We.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+Sr+". Make sure all geometries have the same number of morph attributes."),null;if(Te){let rr;if(re)rr=Rr.index.count;else if(Rr.attributes.position!==void 0)rr=Rr.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+Sr+". The geometry must have either an index or a position attribute"),null;vr.addGroup(pr,rr,Sr),pr+=rr}}if(re){let Sr=0,Rr=[];for(let br=0;br<k.length;++br){let fr=k[br].index;for(let rr=0;rr<fr.count;++rr)Rr.push(fr.getX(rr)+Sr);Sr+=k[br].attributes.position.count}vr.setIndex(Rr)}for(let Sr in Rt){let Rr=Fd(Rt[Sr]);if(!Rr)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+Sr+" attribute."),null;vr.setAttribute(Sr,Rr)}for(let Sr in It){let Rr=It[Sr][0].length;if(Rr===0)continue;vr.morphAttributes=vr.morphAttributes||{},vr.morphAttributes[Sr]=[];for(let br=0;br<Rr;++br){let fr=[];for(let Ar=0;Ar<It[Sr].length;++Ar)fr.push(It[Sr][Ar][br]);let rr=Fd(fr);if(!rr)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+Sr+" morphAttribute."),null;vr.morphAttributes[Sr].push(rr)}}return vr}function Fd(k){let Te,re,Oe,We=-1,Rt=0;for(let pr=0;pr<k.length;++pr){let Sr=k[pr];if(Te===void 0)Te=Sr.array.constructor;if(Te!==Sr.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(re===void 0)re=Sr.itemSize;if(re!==Sr.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Oe===void 0)Oe=Sr.normalized;if(Oe!==Sr.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let Rr=Sr.isInterleavedBufferAttribute?f:Sr.gpuType;if(We===-1)We=Rr;if(We!==Rr)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Rt+=Sr.count*re}let It=new Te(Rt),en=new X(It,re,Oe),vr=0;for(let pr=0;pr<k.length;++pr){let Sr=k[pr];if(Sr.isInterleavedBufferAttribute){let Rr=vr/re;for(let br=0,fr=Sr.count;br<fr;br++)for(let rr=0;rr<re;rr++){let Ar=Sr.getComponent(br,rr);en.setComponent(br+Rr,rr,Ar)}}else It.set(Sr.array,vr);vr+=Sr.count*re}if(We!==void 0)en.gpuType=We;return en}var r_=new Float64Array(1),BT=new Int32Array(r_.buffer);var ki=(k,Te,re,Oe)=>{k=k.index?k.toNonIndexed():k,k.deleteAttribute("uv");let We=k.attributes.position.count,Rt=new Float32Array(We*3);for(let It=0;It<We;It++)Rt[It*3]=Te,Rt[It*3+1]=re,Rt[It*3+2]=Oe;return k.setAttribute("color",new X(Rt,3)),k},wo=(k,Te,re,Oe,We,Rt,It)=>ki(new _(k,Te,re).translate(Oe,We,Rt),...It),Of=(k,Te,re)=>k.flatMap((Oe)=>[re,-re].map((We)=>ki(new H(Te,Te,0.35,12).rotateX(Math.PI/2).translate(Oe,Te,We),0.07,0.07,0.07))),Us=[1,1,1],Ii=[0.1,0.14,0.13],a_=[0.8,0.82,0.8],Rl=[1,1,0.8],Cl=[0.9,0.1,0.1],wl=(k,Te=1)=>Ds(k).rotateY(-Math.PI/2).scale(Te,Te,Te),Bd=()=>wl([wo(1.7,2,2.2,2.7,1.6,0,Us),wo(0.1,0.8,1.9,3.56,2.1,0,Ii),wo(1,0.7,2.24,2.9,2.1,0,Ii),wo(5,2.3,2.3,-0.8,2.15,0,a_),wo(6.8,0.3,1.8,0,0.75,0,Ii),wo(0.08,0.25,1.9,3.57,0.95,0,Rl),wo(0.08,0.25,1.9,-3.32,0.95,0,Cl),...Of([2.5,-1.4,-2.4],0.5,1)]),Hd=()=>wl([wo(9,2.5,2.4,0,1.75,0,Us),wo(8.3,0.85,2.44,-0.1,2.25,0,Ii),wo(0.1,1.3,2.1,4.48,2.05,0,Ii),wo(0.08,0.25,2,4.52,0.85,0,Rl),wo(0.08,0.3,2,-4.52,0.95,0,Cl),...Of([3,-2.8],0.5,1.05)]),kd=()=>wl([wo(4.8,0.65,1.8,0,0.75,0,Us),wo(1.3,0.75,1.65,0.85,1.4,0,Us),wo(0.08,0.55,1.5,1.5,1.45,0,Ii),wo(1,0.45,1.68,0.85,1.5,0,Ii),wo(2.7,0.14,1.85,-1.1,2.2,0,Us),wo(2.5,0.5,1.7,-1.1,1.35,0,[0.85,0.8,0.7]),...[[0.15,0.85],[0.15,-0.85],[-2.35,0.85],[-2.35,-0.85]].map(([k,Te])=>wo(0.09,1.1,0.09,k,1.65,Te,Us)),wo(0.08,0.2,1.5,2.42,0.8,0,Rl),wo(0.08,0.2,1.5,-2.42,0.8,0,Cl),...Of([1.5,-1.5],0.4,0.85)]);function Gd(){let k=new ze;return[[-2.25,0.3],[2.25,0.3],[2.3,0.8],[1.45,0.98],[0.65,1.5],[-1.15,1.5],[-1.95,1.02],[-2.3,0.92]].forEach((Te,re)=>re?k.lineTo(Te[0],Te[1]):k.moveTo(Te[0],Te[1])),wl([ki(new cr(k,{depth:1.8,bevelEnabled:!1}).translate(0,0,-0.9),1,1,1),ki(new _(1.7,0.4,1.86).translate(-0.25,1.2,0),...Ii),ki(new _(0.75,0.05,1.6).rotateZ(-0.58).translate(1.06,1.25,0),...Ii),ki(new _(0.85,0.05,1.6).rotateZ(0.54).translate(-1.56,1.27,0),...Ii),ki(new _(0.08,0.2,1.5).translate(2.29,0.66,0),...Rl),ki(new _(0.08,0.18,1.5).translate(-2.29,0.8,0),...Cl),...[[1.4,0.9],[1.4,-0.9],[-1.4,0.9],[-1.4,-0.9]].map(([Te,re])=>ki(new H(0.37,0.37,0.3,14).rotateX(Math.PI/2).translate(Te,0.37,re),0.07,0.07,0.07))])}var zd=Math.min(400,Math.max(1,Number(new URLSearchParams(location.search).get("cars"))||(fs?40:80))),Ff=xo.x?Od(zd,376):Al(zd,376),{cars:di,traffic:ms,place:Vd,hold:Pl}=Ff,Wd=Ff.kind;var o_=[16777215,14673121,4872786,13191754,4161464,15722450,10725798,14725692],i_=[[Ni.car,Gd,o_],[Ni.truck,Bd,[16777215,4161464,14725692,5934938]],[Ni.bus,Hd,[15722450,8369109,15234874]],[Ni.songthaew,kd,[13120043]]],Bf=[],Xd=[];for(let[k,Te,re]of i_){let Oe=di.filter((Rt)=>Rt.kind===k),We=new ke(Te(),new w({vertexColors:!0}),Math.max(1,Oe.length));We.count=Oe.length,We.frustumCulled=!1,We.castShadow=!0,$a.add(We),Xd.push(We),Oe.forEach((Rt,It)=>{Bf[Rt.id]={mesh:We,slot:It},We.setColorAt(It,new s(ss(re)))})}function qd(k,Te){let{mesh:re,slot:Oe}=Bf[k];re.setColorAt(Oe,new s(Te)),re.instanceColor.needsUpdate=!0}var s_=new o().makeScale(0,0,0);function Hf(k,Te){Ff.step(k,Te,ta.rider?oi.filter((re)=>re!==ta.rider):oi)}function Kd(){for(let k of di){let{mesh:Te,slot:re}=Bf[k.id];if(!k.path){Te.setMatrixAt(re,s_);continue}let Oe=k.path[k.i];k.y=Cf(Oe,k.d/Oe.len),Te.setMatrixAt(re,gi.compose(zo.set(k.x,k.y,k.z),yi.setFromAxisAngle(ui,k.ang),Di.setScalar(1.08)))}for(let k of Xd)k.instanceMatrix.needsUpdate=!0}var kf=(k)=>{let Te=new ze;return k.forEach((re,Oe)=>Oe?Te.lineTo(re[0],-re[1]):Te.moveTo(re[0],-re[1])),Te},Yd=(k)=>new T({color:k,side:p,depthWrite:!1,depthTest:!1});function Qs(k,Te,re){let Oe=[];for(let It of k)if(It.length>2)try{Oe.push(new qe(kf(It)))}catch{}if(!Oe.length)return;let We=Ds(Oe);We.rotateX(-Math.PI/2);let Rt=new d(We,Yd(Te));Rt.renderOrder=re-30,$a.add(Rt)}var Ki=(k,Te,re,Oe,We,Rt)=>{let It=Math.hypot(Oe-Te,We-re);if(!It)return;let en=-(We-re)/It*Rt,vr=(Oe-Te)/It*Rt;k.push(Te+en,0,re+vr,Oe+en,0,We+vr,Oe-en,0,We-vr,Te+en,0,re+vr,Oe-en,0,We-vr,Te-en,0,re-vr)};function Si(k,Te,re){if(!k.length)return null;let Oe=new S;Oe.setAttribute("position",new c(k,3));let We=new d(Oe,Yd(Te));return We.renderOrder=re-30,We.frustumCulled=!1,$a.add(We),We}function hs(k,Te,re,Oe=0){let We=[];for(let Rt of k){let It=Rt.w/2+Oe;for(let en=0;en<Rt.p.length-1;en++){let[vr,pr]=Rt.p[en],[Sr,Rr]=Rt.p[en+1],br=Math.hypot(Sr-vr,Rr-pr);if(!br)continue;let fr=(Sr-vr)/br*It*0.45,rr=(Rr-pr)/br*It*0.45;Ki(We,vr-fr,pr-rr,Sr+fr,Rr+rr,It)}}return Si(We,Te,re)}function Js(k,Te,re,Oe,We,Rt){let It=0,en=Oe+We;for(let vr=0;vr<Te.length-1;vr++){let[pr,Sr]=Te[vr],[Rr,br]=Te[vr+1],fr=Math.hypot(Rr-pr,br-Sr);if(!fr)continue;let rr=(Rr-pr)/fr,Ar=(br-Sr)/fr,Qn=pr+Ar*re,$n=Sr-rr*re;for(let Dr=0;Dr<fr;){let Fr=It<Oe,Nr=Math.min(fr-Dr,(Fr?Oe:en)-It);if(Fr)Ki(k,Qn+rr*Dr,$n+Ar*Dr,Qn+rr*(Dr+Nr),$n+Ar*(Dr+Nr),Rt);Dr+=Nr,It=(It+Nr)%en}}}var Zd=new Map;{let k=[15985367,16183783,15326403,15917001,14674140,14542574,15784403,15131354,16447214,15390648].map((Ar)=>new s(Ar)),Te=[12170410,11117466,12761517,10133667,11563098,9409935].map((Ar)=>new s(Ar)),re=new s(16511452),Oe=new s(13129003),We=[],Rt=[],It=[],en=[],vr=[];Ba.buildings.forEach((Ar,Qn)=>{let $n=Ar.p;if($n.length<3)return;let Dr=0;for(let Zr=0,Vn=$n.length-1;Zr<$n.length;Vn=Zr++)Dr+=$n[Vn][0]*$n[Zr][1]-$n[Zr][0]*$n[Vn][1];if(Dr<0)$n=$n.slice().reverse();let Fr=Bi(Qn),Nr=Ar.h||(Ar.t?12:Ar.k==="h"?6.4:Ar.k==="r"?3.6:Ar.k==="a"?19.2:3.2*(2+Fr%3));Ar.hh=Nr;let Hr=Ar.t?re:k[Fr%k.length],Br=Ar.t?Oe:Te[(Fr>>>5)%Te.length],Kn=Math.max(1,Math.round(Nr/3.2));for(let Zr=0;Zr<$n.length;Zr++){let Vn=$n[Zr],Xr=$n[(Zr+1)%$n.length],jr=Xr[0]-Vn[0],aa=Xr[1]-Vn[1],zr=Math.hypot(jr,aa);if(zr<0.05)continue;let da=aa/zr,ra=-jr/zr,fa=zr<2.2?0.14:Math.max(1,Math.round(zr/3.2)),Ua=[[Vn,0,0,0],[Vn,Nr,0,Kn],[Xr,Nr,fa,Kn],[Vn,0,0,0],[Xr,Nr,fa,Kn],[Xr,0,fa,0]];for(let[ya,ia,pa,Da]of Ua)We.push(ya[0],ia,ya[1]),Rt.push(da,0,ra),It.push(pa,Da),en.push(Hr.r,Hr.g,Hr.b)}try{let Zr=new qe(kf($n));Zr.rotateX(-Math.PI/2),Zr.translate(0,Nr,0),Zr.deleteAttribute("uv");let Vn=new Float32Array(Zr.attributes.position.count*3);for(let Xr=0;Xr<Vn.length;Xr+=3)Vn[Xr]=Br.r,Vn[Xr+1]=Br.g,Vn[Xr+2]=Br.b;Zr.setAttribute("color",new X(Vn,3)),vr.push(Zr)}catch{}let ur=1e9,yr=-1e9,Kr=1e9,Wr=-1e9;for(let Zr of $n)ur=Math.min(ur,Zr[0]),yr=Math.max(yr,Zr[0]),Kr=Math.min(Kr,Zr[1]),Wr=Math.max(Wr,Zr[1]);Rf(Zd,ur,Kr,yr,Wr,Ar)});let pr=document.createElement("canvas");pr.width=pr.height=128;let Sr=pr.getContext("2d");Sr.fillStyle="#fff",Sr.fillRect(0,0,128,128),Sr.fillStyle="#d9d5cc",Sr.fillRect(0,122,128,6),Sr.fillStyle="#e9e6de",Sr.fillRect(26,28,76,72),Sr.fillStyle="#56687a",Sr.fillRect(31,33,66,62),Sr.fillStyle="#7d8fa1",Sr.fillRect(31,33,66,20),Sr.fillStyle="#e9e6de",Sr.fillRect(62,33,4,62);let Rr=new xr(pr);Rr.wrapS=Rr.wrapT=Ae,Rr.colorSpace=Et,Rr.anisotropy=4;let br=new S;br.setAttribute("position",new c(We,3)),br.setAttribute("normal",new c(Rt,3)),br.setAttribute("uv",new c(It,2)),br.setAttribute("color",new c(en,3));let fr=new d(br,new w({map:Rr,vertexColors:!0,side:p})),rr=new d(Ds(vr),new w({vertexColors:!0}));for(let Ar of[fr,rr])Ar.castShadow=Ar.receiveShadow=!0,Ar.frustumCulled=!1,$a.add(Ar)}function ti(k,Te){let re=Zd.get(hi(k)*1000+hi(Te));if(!re)return null;for(let Oe of re)if(fd(k,Te,Oe.p))return Oe;return null}function vi(k,Te){let re=fo(k,Te,24,Do,(Oe,We)=>We-Oe.road.w/2);if(!re)return!1;if(re.d<=1.6)return!0;return re.d-re.seg.road.w/2<=3.2&&!ti(k,Te)}var l_=["l-me","l-go","l-mkt","l-key","l-gate","l-road"],Gf=new Map,$d=[];function Yi(k,Te,re,Oe,We,Rt){let It=document.createElement("div");It.className=Te,It.textContent=k;let en=new bf(It);if(en.position.set(re,Oe,We),en.userData.lim=Rt,$a.add(en),Rt)$d.push(en);return en}for(let k of Ba.places){let Te=k.n==="ตลาดนางเลิ้ง",re=k.k==="ours";Yi(k.n,re?"l-gate l-key l-mkt l-ours":Te?"l-gate l-key l-mkt":"l-gate",k.at[0],re?(ti(k.at[0],k.at[1])?.hh||6)+4:Te?17:k.k==="bridge"?7:15,k.at[1],Te||re?5000:650)}var Ll=(k,Te,re,Oe)=>{let We=new Map;for(let Rt of k)if(Rt.n)We.set(Rt.n,(We.get(Rt.n)||[]).concat(Rt.p));for(let[Rt,It]of We){let en=It.reduce((Sr,Rr)=>Sr+Rr[0],0)/It.length,vr=It.reduce((Sr,Rr)=>Sr+Rr[1],0)/It.length,pr=It.reduce((Sr,Rr)=>Math.hypot(Rr[0]-en,Rr[1]-vr)<Math.hypot(Sr[0]-en,Sr[1]-vr)?Rr:Sr);if(As(pr[0],pr[1],-40))Yi(Rt,Te,pr[0],re,pr[1],Oe)}},jd=/^คลอง(ผดุงกรุงเกษม|มหานาค)$/,Qd=[...Ba.canals,...Ba.water].filter((k)=>/^คลอง/.test(k.n));Ll(Qd.filter((k)=>jd.test(k.n)),"l-gate l-key l-water",4,2500);Ll(Qd.filter((k)=>!jd.test(k.n)),"l-gate l-water",4,500);Ll(Li.filter((k)=>Hi.test(k.k)&&!/_link$/.test(k.k)),"l-road",5,1300);Ll(Ba.roads.filter((k)=>!Hi.test(k.k)),"l-road l-soi",4,300);var zf=-1e9;function Jd(k){if(k-zf<200&&k>=zf)return;zf=k;let Te=[],re=Xi.domElement.clientWidth,Oe=Xi.domElement.clientHeight,We=Ea.view==="map"?1:0.4;for(let It of $d)It.visible=bo.position.distanceTo(It.position)<It.userData.lim*(It.userData.lim>2000?1:We);$a.traverseVisible((It)=>{if(!It.isCSS2DObject)return;let en=It.element;if(zo.setFromMatrixPosition(It.matrixWorld).project(bo),zo.z>1||Math.abs(zo.x)>1.1||Math.abs(zo.y)>1.1)return;if(Ea.view!=="map"&&!en.classList.contains("l-me")&&!en.classList.contains("l-go")&&!en.classList.contains("l-ours")){let br=bo.position,fr=ps.setFromMatrixPosition(It.matrixWorld),rr=!1;for(let Ar=1;Ar<16&&!rr;Ar++){let Qn=Ar/16,$n=ti(br.x+(fr.x-br.x)*Qn,br.z+(fr.z-br.z)*Qn);if($n&&br.y+(fr.y-br.y)*Qn<$n.hh)rr=!0}if(rr){en.classList.add("hid");return}}let vr=en.className.replace(" hid","")+"|"+en.textContent.length+"|"+innerWidth;if(!Gf.has(vr)&&en.offsetWidth)Gf.set(vr,[en.offsetWidth,en.offsetHeight]);let[pr,Sr]=Gf.get(vr)||[70,22],Rr=l_.findIndex((br)=>en.classList.contains(br));Te.push({el:en,w:pr,h:Sr,rank:Rr<0?9:Rr,x:zo.x*re/2,y:-zo.y*Oe/2,far:zo.z})}),Te.sort((It,en)=>It.rank-en.rank||It.far-en.far);let Rt=[];for(let It of Te){let en=Rt.some((vr)=>Math.abs(vr.x-It.x)<(vr.w+It.w)/2+3&&Math.abs(vr.y-It.y)<(vr.h+It.h)/2+3);if(It.el.classList.toggle("hid",en),!en)Rt.push(It)}}var Zi=new d(new Bt(1.3,1.9,32).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.9,depthWrite:!1,depthTest:!1,side:p}));Zi.renderOrder=-1;Zi.visible=!1;$a.add(Zi);var el=Yi("","l-go",0,4,0);el.visible=!1;var Ns=new d(new Bt(0.75,1,32).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:p}));Ns.renderOrder=-1;$a.add(Ns);var Is=Yi("ตัวเรา","l-me",0,0,0);var yl=0,Uo=(k)=>{let Te=qa("#toast");Te.textContent=k,Te.hidden=!1,yl=performance.now()+3200};function ec(k){if(yl&&k>yl)qa("#toast").hidden=!0,yl=0}var $i=[],Vr,po,xs=(k)=>Math.hypot(k.x-po.node.x,k.z-po.node.z)<6,tl=null,Vf=null;function tc(k){Vr=k}function ni(k,Te,re){if(k.path=Te&&Te.length?Te:null,k.i=0,k.goal=k.path?re||null:null,k===Vr)Wf()}function Wf(){Xf();let k=Vr.path&&Vr.path[Vr.path.length-1];if(Zi.visible=el.visible=!!k,k)Zi.position.set(k.b.x,0,k.b.z),el.position.set(k.b.x,4.5,k.b.z),el.element.textContent=Vr.goal?"ไป "+Vr.goal:"ไปตรงนี้"}function Xf(){if(Vf=Vr.path,tl)$a.remove(tl),tl.geometry.dispose(),tl=null;if(!Vr.path)return;let k=[];for(let Te of Vr.path.slice(Vr.i))Ki(k,Te.a.x,Te.a.z,Te.b.x,Te.b.z,0.35);tl=Si(k,2850281,29)}function nl(){let k=$i.filter((Te)=>Math.hypot(Te.node.x-po.node.x,Te.node.z-po.node.z)>250);for(let Te=0;Te<8&&k.length;Te++){let re=ss(k),Oe=Ro(re.node,po.node,Vr.mode==="bike"?"bike":"walk");if(!Oe||!Oe.length)continue;return Vr.x=re.node.x,Vr.z=re.node.z,Vr.node=re.node,Vr.ang=Math.atan2(Oe[0].ux,Oe[0].uz),Vr.auto=!0,ni(Vr,Oe,po.n),Uo(`รอบใหม่ เริ่มจาก ${re.n}`)}}function ji(k){if(k===Vr){if(xs(k))return nl();let Te=Ro(k.node,po.node,k.mode==="bike"?"bike":"walk");if(Te&&Te.length)return ni(k,Te,po.n)}for(let Te=0;Te<5;Te++){let re=k===Vr&&$i.length?ss($i):null,Oe=re?re.node:ss(qs);if(Oe===k.node)continue;let We=Ro(k.node,Oe,k.mode==="bike"?"bike":"walk");if(We&&We.length>1&&(k===Vr||Jo(We)<900))return ni(k,We,re&&re.n)}}function Gi(k,Te,re){let Oe=Zo(k,Te);if(Vr.node=Zo(Vr.x,Vr.z),Oe===Vr.node)return Uo(re?"อยู่ที่ "+re+" แล้ว":"อยู่ตรงนี้แล้ว");let We=Ro(Vr.node,Oe,Vr.mode==="bike"?"bike":"walk");if(!We)return Uo("ไปตรงนั้นไม่ได้ ไม่มีทางเดินในแผนที่");Vr.auto=!0,Oi(!1),ni(Vr,We,re),Uo(`${re?"ไป "+re:"ไปตรงนั้น"} · ${Math.round(Jo(We))} ม.`)}function Oi(k){Ea.tour=k;let Te=qa("#tour");if(Te.classList.toggle("on",k),Te.setAttribute("aria-pressed",String(k)),k){if(Vr.auto=!0,Vr.node=Zo(Vr.x,Vr.z),!Vr.path)ji(Vr)}}{let k=new Set;for(let Sr of Ba.places){if(Math.hypot(Sr.at[0],Sr.at[1])>620)continue;let Rr=fo(Sr.at[0],Sr.at[1],90,Do);if(!Rr)continue;let br=Math.hypot(Rr.seg.a.x-Sr.at[0],Rr.seg.a.z-Sr.at[1])<Math.hypot(Rr.seg.b.x-Sr.at[0],Rr.seg.b.z-Sr.at[1])?Rr.seg.a:Rr.seg.b;if(!k.has(br))k.add(br),$i.push({n:Sr.n,k:Sr.k,node:br,at:Sr.at})}let Te=Ba.places.find((Sr)=>Sr.k==="ours"),re=fo(Te.at[0],Te.at[1],120,Do).seg,Oe=(Sr)=>Math.hypot(Sr.x-Te.at[0],Sr.z-Te.at[1]);po={n:Te.n,k:Te.k,at:Te.at,node:Oe(re.a)<Oe(re.b)?re.a:re.b};let We=fo(-6,-34,120,(Sr)=>Do(Sr)&&Sr.road.n==="ถนนนครสวรรค์")||fo(0,0,120,Do),Rt=yf(We.seg.a,"walk",0);Rt.x=We.x+We.seg.uz*(We.seg.road.w/2+1.3),Rt.z=We.z-We.seg.ux*(We.seg.road.w/2+1.3);let It=qs.filter((Sr)=>Math.hypot(Sr.x-Rt.x,Sr.z-Rt.z)<420),en=["walk","bike","walk","run","walk","bike","walk"],vr=Ba.transit?.stations?.find((Sr)=>Sr.k==="subway"&&Sr.n.includes("หัวลำโพง")),pr=vr?qs.filter((Sr)=>Math.hypot(Sr.x-vr.at[0],Sr.z-vr.at[1])<260):[];for(let Sr=1;Sr<(fs?10:17);Sr++)yf(ss(Sr%3===2&&pr.length?pr:It),en[Sr%en.length],Sr);Vr=Rt}var rl=Vr.ang;function Qi(k){rl=k}function Dl(k){if(Vr&&Vr!==k){if(Vr.auto=!0,Vr.person.g.visible=!0,!Vr.path)Vr.node=Zo(Vr.x,Vr.z),ji(Vr)}if(tc(k),Ea.tour&&k.auto&&!xs(k))k.node=Zo(k.x,k.z),ji(k);if(k.dist=0,Ea.car=null,rl=k.ang,Ea.view==="car")Ea.view="follow";Vo(Ea.view),Wf(),Ei()}function Ei(){for(let k of document.querySelectorAll("#modes button[data-mode]"))k.classList.toggle("on",k.dataset.mode===Vr.mode);for(let k of document.querySelectorAll("#views button"))k.classList.toggle("on",k.dataset.view===Ea.view);for(let k of document.querySelectorAll("#speed button"))k.classList.toggle("on",+k.dataset.speed===Ea.speed)}var qf={follow:{min:3,max:140,lo:0.08,hi:0.488,y:2,off:(k,Te)=>go.set(-k*9.5,3.6,-Te*9.5)},eye:{min:0.4,max:0.4,lo:0.25,hi:0.66,y:2.02,off:(k,Te)=>go.set(-k*0.4,0.02,-Te*0.4)},map:{min:90,max:1700,lo:0.02,hi:0.47,y:0,off:()=>go.set(110,400,300)},car:{min:12,max:500,lo:0.02,hi:0.488,y:1.4,off:()=>go.set(0,54,36)},drone:{min:8,max:300,lo:0.02,hi:0.488,y:1.4,off:()=>go.set(0,42,26)}};function Vo(k){Ea.view=k,Ea.settle=1.4;let Te=qf[k];if(lo.minDistance=Te.min,lo.maxDistance=Te.max,lo.minPolarAngle=Math.PI*Te.lo,lo.maxPolarAngle=Math.PI*Te.hi,lo.enableZoom=k!=="eye",lo.rotateSpeed=k==="eye"?-0.45:0.9,k!=="car")Ea.car=null;for(let re of oi){let Oe=k==="eye"&&re===Vr||re===ta.rider;re.person.g.visible=!Oe,re.bike.g.traverse((We)=>{if(We.isMesh)We.visible=!Oe})}Ei()}function Ul(k){Ea.car=k,rl=k.ang,Vo("car"),Uo(`โดรนตาม${k.kind.n}คันนี้ (รถสมมติ)`)}for(let k of document.querySelectorAll("#views button"))k.onclick=()=>Vo(k.dataset.view);var Fi=Ba.transit||{},to=Fi.bus;{let k=(Te,re,Oe,We)=>{let Rt=[];for(let It of Te)for(let en=0;en+1<It.length;en++)Ki(Rt,It[en][0],It[en][1],It[en+1][0],It[en+1][1],Oe);if(Rt.length)Si(Rt,re,We)};if(k(Fi.rail||[],7036239,0.5,26),k(Fi.subway||[],1986460,0.9,27),to)k([to.line],15764004,0.7,28),to.stops.forEach((Te,re)=>Yi(`ป้ายสาย ${to.ref}${Te.n?" · "+Te.n:""}`,"l-bus",Te.at[0],4.2,Te.at[1],re===0||re===to.stops.length-1?900:260));for(let Te of Fi.piers||[])Yi(Te.n,"l-pier",Te.at[0],3.2,Te.at[1],260)}function f_(){if(!to||to.stops.length<2)return!1;let k=(Ar,Qn)=>{let $n=null,Dr=1000000000000000000;for(let Fr of fi){let Nr=(Fr.x-Ar)**2+(Fr.z-Qn)**2;if(Nr<Dr)Dr=Nr,$n=Fr}return $n},Te=[];for(let Ar of to.line){let Qn=k(Ar[0],Ar[1]);if(Te[Te.length-1]!==Qn)Te.push(Qn)}let re=[];for(let Ar=0;Ar+1<Te.length;Ar++){let Qn=Te[Ar].car.find((Dr)=>Dr.b===Te[Ar+1]),$n=Qn?[Qn]:Ro(Te[Ar],Te[Ar+1],"car");if(!$n)return!1;re.push(...$n)}if(!re.length)return!1;ta.path=re,ta.cum=[0];for(let Ar of re)ta.cum.push(ta.cum[ta.cum.length-1]+Ar.len);ta.total=ta.cum[re.length],ta.bus=di.find((Ar)=>Ar.kind===Ni.bus)||di[0];let Oe=(Fi.stations||[]).find((Ar)=>Ar.k==="subway"&&Ar.n.includes("หัวลำโพง")),We=to.stops[0],Rt=to.stops[to.stops.length-1],It=Ba.places.find((Ar)=>Ar.k==="ours");if(!Oe||!It)return!1;let en=(Ar)=>{let Qn=fo(Ar[0],Ar[1],120,Do);return Qn?Math.hypot(Qn.seg.a.x-Ar[0],Qn.seg.a.z-Ar[1])<Math.hypot(Qn.seg.b.x-Ar[0],Qn.seg.b.z-Ar[1])?Qn.seg.a:Qn.seg.b:Zo(Ar[0],Ar[1])},vr=en(We.at),pr=(Ar)=>{let Qn=Ro(en(Ar),vr,"walk");return Qn?Jo(Qn):1/0},Sr=(Fi.exits||[]).filter((Ar)=>Math.hypot(Ar.at[0]-Oe.at[0],Ar.at[1]-Oe.at[1])<300).map((Ar)=>({x:Ar,m:pr(Ar.at)})).sort((Ar,Qn)=>Ar.m-Qn.m)[0]?.x||Oe;Object.assign(ta,{from:en(Sr.at),board:en(We.at),off:en(Rt.at),shop:en(It.at),exit:Sr,a:We,b:Rt,shopName:It.n});let Rr=Ro(ta.from,ta.board,"walk"),br=ta.off===ta.shop?[]:Ro(ta.off,ta.shop,"walk");if(!Rr||!br)return!1;ta.w1=Math.round(Jo(Rr)),ta.w2=Math.round(Jo(br));let fr=Ro(ta.from,ta.shop,"walk");ta.walkAll=fr?Math.round(Jo(fr)):0;let rr=Rr.find((Ar)=>!ti(Ar.b.x,Ar.b.z)&&!ti((Ar.a.x+Ar.b.x)/2,(Ar.a.z+Ar.b.z)/2));if(rr)ta.from=rr.b;return!0}var gs=f_(),Os=(k)=>{ta.steps.forEach((Te,re)=>Te.classList.toggle("on",re===k))};function u_(){let k=ta.bus,Te=ta.path[0],re=Math.min(1,Te.len/2),Oe=ys(Te,0),We=Te.a.x+Te.ux*re+Te.uz*Oe,Rt=Te.a.z+Te.uz*re-Te.ux*Oe;if(di.some((It)=>It!==k&&It.path&&Math.hypot(It.x-We,It.z-Rt)<14))return!1;return Vd(k,ta.path,re),qd(k.id,16773320),!0}function al(k,Te,re){let Oe=ta.rider||Vr,We=fo(k,Te,120,Do),Rt=We?Math.hypot(We.seg.a.x-k,We.seg.a.z-Te)<Math.hypot(We.seg.b.x-k,We.seg.b.z-Te)?We.seg.a:We.seg.b:Zo(k,Te);if(Oe.x=Rt.x,Oe.z=Rt.z,Oe.node=Rt,ta.rider=null,Is.element.textContent="ตัวเรา",Vo(Ea.car===ta.bus||Ea.view==="car"?"drone":Ea.view),re)re()}function nc(){if(ta.rider)al(ta.lx,ta.lz)}function ol(){if(!gs||!to)return Uo("ยังหาเส้นทางขนส่งสาธารณะจากแผนที่ไม่ได้");if(ta.rider)al(ta.lx,ta.lz);if(Oi(!1),Ea.car=null,Vr.mode="walk",Ei(),Vr.x=ta.from.x,Vr.z=ta.from.z,Vr.node=ta.from,Vr.auto=!0,ta.who=Vr,ta.next=1,ni(Vr,Ro(ta.from,ta.board,"walk"),`ป้ายรถเมล์สาย ${to.ref}`),Vr.path)Vr.ang=Math.atan2(Vr.path[0].ux,Vr.path[0].uz);Qi(Vr.ang),Vo("drone"),ta.stage="walk1",Os(0),Uo(`ออกจาก MRT หัวลำโพง เดิน ${ta.w1} ม. ไปป้ายรถเมล์สาย ${to.ref}`)}function Kf(k){if(ta.stage==="off"||ta.stage==="done")return;let Te=ta.bus;if(Vr!==ta.who||!Vr.auto||ta.rider&&Vr.path){if(ta.rider)al(ta.lx,ta.lz);ta.stage="off",Os(-1);return}if(ta.stage==="walk1"&&!Vr.path)ta.stage="wait",Uo(`ถึงป้ายแล้ว รอรถเมล์สาย ${to.ref}`);if(ta.stage==="wait"&&u_())ta.stage="ride",ta.rider=Vr,ta.lx=Te.x,ta.lz=Te.z,Ea.car=Te,Qi(Te.ang),Pl(Te,k+3000),Os(1),Vo("car"),Is.element.textContent=`เราอยู่บนรถเมล์สาย ${to.ref}`,Uo(`ขึ้นรถเมล์สาย ${to.ref} นั่ง ${to.len.toLocaleString("en")} ม.`);if(ta.stage==="ride"){if(Te.path!==ta.path)return al(ta.lx,ta.lz,()=>{ta.stage="walk2",Os(2),Gi(ta.shop.x,ta.shop.z,ta.shopName),Vr.auto=!0});Vr.x=ta.lx=Te.x,Vr.z=ta.lz=Te.z,Vr.y=Te.y||0,Vr.ang=Te.ang;let re=ta.cum[Te.i]+Te.d,Oe=to.stops[ta.next];if(Oe&&ta.next<to.stops.length-1&&re>=Oe.s-6)Pl(Te,k+3500),ta.next++,Uo(`จอดป้าย ${Oe.n||"(ไม่มีชื่อในแผนที่)"}`);if(re>=Math.min(ta.total-2,ta.b.s-4))al(ta.b.at[0],ta.b.at[1],()=>{Pl(Te,k+3000),ta.stage="walk2",Os(2),Gi(ta.shop.x,ta.shop.z,ta.shopName),Vr.auto=!0})}else if(ta.stage==="walk2"&&!Vr.path)ta.stage="done",Os(3),Uo("ถึงร้านแล้ว")}var Ja={line:[],left:0,from:0,turn:"up",arrived:!1},sc=600,zi=10,rc=5,lc=40,Yf=0.7,Nl=(()=>{let k=new ze;[[-0.95,-0.7],[0,0.35],[0.95,-0.7],[0.95,0.05],[0,1.1],[-0.95,0.05]].forEach(([Oe,We],Rt)=>Rt?k.lineTo(Oe,We):k.moveTo(Oe,We));let Te=new qe(k).rotateX(Math.PI/2),re=new ke(Te,new T({color:16763187,side:p,transparent:!0,depthWrite:!1}),lc);return re.frustumCulled=!1,re.renderOrder=3,$a.add(re),re})(),Fl=new d(new H(1.6,1.6,170,20,1,!0),new T({color:16763187,transparent:!0,opacity:0.4,side:p,depthWrite:!1,fog:!1}));Fl.position.set(po.at[0],85,po.at[1]);Fl.renderOrder=4;$a.add(Fl);function d_(){let k=fo(Vr.x,Vr.z,60,Do),Te=Vr.mode==="bike"?"bike":"walk",re=k?[k.x,k.z]:[Vr.x,Vr.z],Oe=[],We=1/0;for(let Rt of k?[k.seg.a,k.seg.b]:[Zo(Vr.x,Vr.z)]){let It=Rt===po.node?[]:Ro(Rt,po.node,Te);if(!It)continue;let en=Math.hypot(Rt.x-re[0],Rt.z-re[1])+Jo(It);if(en<We)We=en,Oe=[re,[Rt.x,Rt.z],...It.map((vr)=>[vr.b.x,vr.b.z])]}return Oe}function c_(k,Te){let re=k[Te],Oe=ao((Vr.x-re.a.x)*re.ux+(Vr.z-re.a.z)*re.uz,0,re.len);return[[re.a.x+re.ux*Oe,re.a.z+re.uz*Oe],...k.slice(Te).map((We)=>[We.b.x,We.b.z])]}var $f=(k)=>{let Te=0;for(let re=1;re<k.length;re++)Te+=Math.hypot(k[re][0]-k[re-1][0],k[re][1]-k[re-1][1]);return Te};function es(k,Te){for(let re=1;re<k.length;re++){let Oe=k[re][0]-k[re-1][0],We=k[re][1]-k[re-1][1],Rt=Math.hypot(Oe,We);if(!Rt)continue;if(Te<=Rt||re===k.length-1){let It=ao(Te/Rt,0,1);return{x:k[re-1][0]+Oe*It,z:k[re-1][1]+We*It,ang:Math.atan2(Oe,We)}}Te-=Rt}return{x:k[0][0],z:k[0][1],ang:Vr.ang}}function p_(k,Te){let re=(We,Rt)=>{let It=es(k,ao(We,0,Te-3)),en=es(k,ao(Rt,3,Te));return Math.atan2(en.x-It.x,en.z-It.z)},Oe=(We)=>Ai(re(We+8,We+24)-re(We-24,We-8));for(let We=zi+2;We<Math.min(Te-6,sc);We+=2){if(Math.abs(Oe(We))<Yf)continue;let Rt=We;while(Rt<Te-4&&Rt<We+40&&Math.abs(Oe(Rt+2))>=Yf)Rt+=2;let It=(We+Rt)/2,en=Oe(It);return{at:Math.max(0,It-zi),by:Math.abs(en)<Yf?Oe(We):en}}return null}function m_(k){if($f(k)<1)return[];let Te=es(k,0.01).ang;return[[k[0][0]-Math.sin(Te)*zi,k[0][1]-Math.cos(Te)*zi],...k]}var Il=(k)=>k>=1000?(k/1000).toFixed(1)+" กม.":Math.max(5,Math.round(k/5)*5)+" ม.",Zf=(k,Te)=>fo(k,Te,12,(re)=>re.road.n)?.seg.road.n||"",h_=qa("#guide"),fc=qa("#g-again");function Ji(k,Te,re,Oe){Ja.turn=k,h_.dataset.turn=k,qa("#g-turn").textContent=Te,qa("#g-road").textContent=re,qa("#g-left").textContent=Oe,qa("#g-bar").style.width=`${Ja.arrived?100:Math.round(ao(1-Ja.left/(Ja.from||1),0,1)*100)}%`}function x_(){Ja.from=0,Ja.arrived=!1,Ol=0}fc.onclick=()=>{nl(),x_()};var Ol=0,ac=0,oc=0;function g_(){if(Math.hypot(Vr.x-ac,Vr.z-oc)>60)Ja.from=0,Ja.arrived=!1;ac=Vr.x,oc=Vr.z;let k=ta.stage==="ride",Te=ta.stage==="walk1"||ta.stage==="wait",re=Math.hypot(Vr.x-po.node.x,Vr.z-po.node.z);if(Ja.arrived=!k&&!Te&&(xs(Vr)||Ja.arrived&&re<40),fc.hidden=!Ja.arrived,Ja.arrived)return Ja.line=[],Ja.left=0,Ja.from=0,Ji("flag","ถึงแล้ว",po.n.split(" · ")[0],"ถนนทุกสายมุ่งสู่ที่นี่");let Oe=Vr.auto&&Vr.path&&(Te||Vr.path[Vr.path.length-1].b===po.node)?c_(Vr.path,Vr.i):null;Ja.line=k||Te&&!Oe?[]:m_(Oe||d_());let We=$f(Ja.line),Rt=Math.max(0,We-zi);Ja.left=k&&ta.bus?Math.max(0,ta.b.s-(ta.cum[ta.bus.i]+ta.bus.d))+ta.w2:Te?Rt+(to?.len||0)+ta.w2:Rt,Ja.from=Math.max(Ja.from,Ja.left);let It=`อีก ${Il(Ja.left)} ถึง ${po.n.split(" · ")[0]}`;if(k)return Ji("bus",`นั่งรถเมล์สาย ${to?.ref}`,ta.b.n?`ลงป้าย ${ta.b.n}`:"ลงป้ายสุดท้ายของเที่ยวนี้",It);if(Te&&!Oe)return Ji("bus",`รอรถเมล์สาย ${to?.ref}`,ta.a.n?`ป้าย ${ta.a.n}`:"",It);if(Ja.line.length<2)return Ji("up","ไปต่อ","",It);let en=es(Ja.line,Math.min(zi+5,We)),vr=Ai(Math.atan2(en.x-Vr.x,en.z-Vr.z)-Vr.ang);if(!Vr.auto&&Math.abs(vr)>0.9)return Ji(Math.abs(vr)>2.3?"back":vr>0?"left":"right",Math.abs(vr)>2.3?"กลับหลัง":vr>0?"หันซ้าย":"หันขวา","ตามลูกศรสีทองบนพื้น",It);let pr=p_(Ja.line,We);if(!pr&&We>sc)return Ji("up","ตรงไปตามทาง",Zf(Vr.x,Vr.z),It);if(!pr)return Ji("up",`ตรงไป ${Il(Rt)}`,Te?`ถึงป้ายรถเมล์สาย ${to?.ref}`:"ถึงร้านเลย",It);let Sr=es(Ja.line,Math.min(We,zi+pr.at+14)),Rr=es(Ja.line,Math.max(0,zi+pr.at-14)),br=Zf(Sr.x,Sr.z),fr=br===Zf(Rr.x,Rr.z)?"":br,rr=Math.abs(pr.by)>2.5?"back":pr.by>0?"left":"right";Ji(pr.at>60?"up":rr,pr.at>60?`ตรงไป ${Il(pr.at)}`:`${rr==="back"?"กลับหลัง":rr==="left"?"เลี้ยวซ้าย":"เลี้ยวขวา"} ใน ${Il(pr.at)}`,pr.at>60?`แล้วเลี้ยว${pr.by>0?"ซ้าย":"ขวา"}${fr?"เข้า"+fr:""}`:fr?"เข้า"+fr:"",It)}var ic=new o,__=new U,S_=new e(0,1,0),v_=new e,E_=new e(1,1,1);function uc(k){if(k-Ol>250||k<Ol)Ol=k,g_();Fl.visible=!Ja.arrived;let Te=0;if(Ja.line.length>1){let re=$f(Ja.line),Oe=Ja.line[1],We=es(Ja.line,0.01).ang,Rt=Math.max(0,(Vr.x-Oe[0])*Math.sin(We)+(Vr.z-Oe[1])*Math.cos(We));for(let It=(re+k/1000*1.5)%rc;It<re&&Te<lc;It+=rc){if(It<zi+Rt+1.5)continue;let en=es(Ja.line,It);ic.compose(v_.set(en.x,ws(en.x,en.z)+0.07,en.z),__.setFromAxisAngle(S_,en.ang),E_),Nl.setMatrixAt(Te++,ic)}}Nl.count=Te,Nl.visible=Te>0,Nl.instanceMatrix.needsUpdate=!0}var dc=new d(new he(14000,14000).rotateX(-Math.PI/2),new T({color:15133151,depthWrite:!1,depthTest:!1}));dc.renderOrder=-40;$a.add(dc);Qs(Ba.grounds.filter((k)=>k.c==="p").map((k)=>k.p),14342607,1);Qs(Ba.grounds.filter((k)=>k.c==="g").map((k)=>k.p),12376998,2);Qs(Ba.parks,11589274,2);Qs(Ba.water.map((k)=>k.p),7320520,3);hs(Ba.canals.map((k)=>({p:k.p,w:k.k==="canal"||k.k==="river"?14:4})),7320520,3);hs(Li,13619142,4,2.4);hs(Zs.filter((k)=>k.k!=="service"),14209728,5);hs(wf,13619142,5,0.5);hs(wf,9146764,6);hs(Li,6252643,6);{let k=[],Te=[];for(let We of Li){if(!Hi.test(We.k)||/_link$/.test(We.k))continue;if(!We.one)Js(Te,We.p,0,1,0,0.11);for(let Rt=1;Rt<We.L;Rt++)for(let It of We.one?[1]:[1,-1])Js(k,We.p,It*(We.one?(Rt-We.L/2)*xi:Rt*xi),3,6,0.08)}let re=[],Oe=[];for(let We of Li)if(Hi.test(We.k))for(let Rt of[1,-1])Js(re,We.p,Rt*(We.w/2+0.1),1,0,0.14),Js(Oe,We.p,Rt*(We.w/2+0.1),1,1,0.14);Si(re,15921900,7),Si(Oe,2830381,7.5),Si(Te,15123002,7),Si(k,15921900,7)}{let k=[];for(let[Te,re]of Ba.street.crossing){let Oe=fo(Te,re,4,(en)=>en.road.c);if(!Oe)continue;let{ux:We,uz:Rt}=Oe.seg,It=Oe.seg.road.w;for(let en=-It/2+0.5;en<=It/2-0.5;en+=1.1){let vr=Oe.x+Rt*en,pr=Oe.z-We*en;Ki(k,vr-We*1.6,pr-Rt*1.6,vr+We*1.6,pr+Rt*1.6,0.28)}}Si(k,16053486,8)}{let k=[],Te=[],re=[],Oe=[],We=(It,en,vr,pr,Sr,Rr,br,fr=0,rr=0)=>{let Ar=(Nr,Hr,Br,Kn)=>[Nr.x+Nr.nx*Br,Hr+Kn,Nr.z+Nr.nz*Br],Qn=Ar(en,pr,Rr,fr),$n=Ar(en,pr,br,rr),Dr=Ar(vr,Sr,Rr,fr),Fr=Ar(vr,Sr,br,rr);It.push(...Qn,...Dr,...Fr,...Qn,...Fr,...$n)};for(let It of Ba.roads){if(!It.b||It.len<3)continue;let en=[],vr=0;for(let br=0;br<It.p.length-1;br++){let[fr,rr]=It.p[br],[Ar,Qn]=It.p[br+1],$n=Math.hypot(Ar-fr,Qn-rr);if(!$n)continue;let Dr=Math.max(1,Math.ceil($n/1.5));for(let Fr=br?1:0;Fr<=Dr;Fr++)en.push({x:fr+(Ar-fr)*Fr/Dr,z:rr+(Qn-rr)*Fr/Dr,nx:(Qn-rr)/$n,nz:-(Ar-fr)/$n,s:vr+$n*Fr/Dr});vr+=$n}let pr=It.w/2,Sr=pr+(It.d?2.4:0.3),Rr=(br)=>It.H*Math.sin(Math.PI*br.s/It.len)+0.05;for(let br=0;br<en.length-1;br++){let fr=en[br],rr=en[br+1],Ar=Rr(fr),Qn=Rr(rr);if(We(k,fr,rr,Ar,Qn,Sr,-Sr),It.d)We(Te,fr,rr,Ar,Qn,pr,-pr,0.03,0.03);for(let $n of[1,-1])We(k,fr,rr,Ar,Qn,$n*Sr,$n*Sr,0,-0.9),We(re,fr,rr,Ar,Qn,$n*Sr,$n*Sr,1,0.82),We(re,fr,rr,Ar,Qn,$n*Sr,$n*Sr,0.55,0.45);if(br%2===0)for(let $n of[1,-1])Oe.push([fr.x+fr.nx*$n*Sr,Ar,fr.z+fr.nz*$n*Sr])}}let Rt=(It,en)=>{if(!It.length)return;let vr=new S;vr.setAttribute("position",new c(It,3)),vr.computeVertexNormals();let pr=new d(vr,new w({color:en,side:p}));pr.castShadow=!0,pr.frustumCulled=!1,$a.add(pr)};if(Rt(k,14276299),Rt(Te,6252643),Rt(re,16250608),Oe.length){let It=new ke(new _(0.16,1.1,0.16).translate(0,0.55,0),new w({color:16250608}),Oe.length),en=new o;Oe.forEach((vr,pr)=>It.setMatrixAt(pr,en.makeTranslation(vr[0],vr[1],vr[2]))),It.castShadow=!0,It.frustumCulled=!1,$a.add(It)}}var jf=()=>{},Qf=()=>{};function _s(k,Te,re,Oe,We=!0){if(!re.length)return null;let Rt=new ke(k,Te,re.length);return re.forEach((It,en)=>{Oe(It,en),Rt.setMatrixAt(en,gi)}),Rt.castShadow=We,Rt.frustumCulled=!1,$a.add(Rt),Rt}{let k=(fr)=>0.8+Bi(fr)%60/100,Te=_s(new H(0.16,0.24,3,6).translate(0,1.5,0),new w({color:8018492}),Ba.trees,(fr,rr)=>gi.compose(zo.set(fr[0],0,fr[1]),yi.identity(),Di.setScalar(k(rr)))),re=_s(new dr(2.3,1).translate(0,4.4,0),new w({color:16777215}),Ba.trees,(fr,rr)=>gi.compose(zo.set(fr[0],0,fr[1]),yi.setFromAxisAngle(ui,rr),Di.setScalar(k(rr)))),Oe=[6265429,7055711,5212749,8106600].map((fr)=>new s(fr));if(re)Ba.trees.forEach((fr,rr)=>re.setColorAt(rr,Oe[Bi(rr)%4]));if(re&&Te){let fr=new Uint8Array(Ba.trees.length),rr=new o().makeScale(0,0,0),Ar=new e,Qn=new e;Qf=($n,Dr,Fr)=>{Qn.copy(Dr).sub($n);let Nr=Qn.lengthSq()||1,Hr=!1;if(Ba.trees.forEach((Br,Kn)=>{let ur=k(Kn);Ar.set(Br[0],4.4*ur,Br[1]).sub($n);let yr=Math.min(1,Math.max(0,Ar.dot(Qn)/Nr)),Kr=Ar.addScaledVector(Qn,-yr).length(),Wr=Fr&&Kr<2.3*ur+(fr[Kn]?3:2)+9*(1-yr)?1:0;if(Wr===fr[Kn])return;fr[Kn]=Wr,Hr=!0,Te.setMatrixAt(Kn,Wr?rr:gi.compose(zo.set(Br[0],0,Br[1]),yi.identity(),Di.setScalar(ur))),re.setMatrixAt(Kn,Wr?rr:gi.compose(zo.set(Br[0],0,Br[1]),yi.setFromAxisAngle(ui,Kn),Di.setScalar(ur)))}),Hr)Te.instanceMatrix.needsUpdate=re.instanceMatrix.needsUpdate=!0}}let We=(fr)=>{let rr=fo(fr[0],fr[1],14,($n)=>$n.road.c);if(!rr)return fr;let Ar=Math.hypot(fr[0]-rr.x,fr[1]-rr.z)||1,Qn=rr.seg.road.w/2+1;return rr.d>Qn?fr:[rr.x+(rr.d<0.3?rr.seg.uz:(fr[0]-rr.x)/Ar)*Qn,rr.z+(rr.d<0.3?-rr.seg.ux:(fr[1]-rr.z)/Ar)*Qn]},Rt=Ba.street.signal.map(We),It=Ba.street.bus.map(We),en=new w({color:2897201}),vr=(fr)=>gi.compose(zo.set(fr[0],0,fr[1]),yi.identity(),Di.setScalar(1));_s(new H(0.08,0.1,5,6).translate(0,2.5,0),en,Rt,vr),_s(new _(0.38,1.1,0.38).translate(0,4.7,0),en,Rt,vr);let pr=Rt.map((fr,rr)=>{let Ar=Ys[rr],Qn=null,$n=1e9;if(Ar){for(let Dr of Ar.nodes)for(let Fr of Dr.inc)if(Fr.ph!==void 0){let Nr=ao(((fr[0]-Fr.a.x)*Fr.ux+(fr[1]-Fr.a.z)*Fr.uz)/Fr.len,0,1),Hr=Math.hypot(fr[0]-Fr.a.x-Fr.ux*Fr.len*Nr,fr[1]-Fr.a.z-Fr.uz*Fr.len*Nr);if(Hr<$n)$n=Hr,Qn=Fr.ph}}return{cl:Ar,ph:Qn,was:""}}),Sr={r:[5.05,16730685],y:[4.7,16761395],g:[4.35,4054126]},Rr=new s(3093810),br=new s;for(let fr in Sr){let rr=_s(new ee(0.13,8,6).translate(0,Sr[fr][0],0),new T({color:16777215}),Rt,(Ar)=>gi.compose(zo.set(Ar[0],0,Ar[1]),yi.identity(),Di.set(1.6,1,1.6)),!1);if(Sr[fr].push(rr),rr)Rt.forEach((Ar,Qn)=>rr.setColorAt(Qn,Rr))}jf=(fr)=>pr.forEach((rr,Ar)=>{let Qn=rr.ph===null?"g":Ps(rr.cl,rr.ph,fr);if(Qn===rr.was)return;rr.was=Qn;for(let $n in Sr){let Dr=Sr[$n][2];Dr.setColorAt(Ar,$n===Qn?br.set(Sr[$n][1]):Rr),Dr.instanceColor.needsUpdate=!0}}),_s(new H(0.05,0.05,2.9,6).translate(0,1.45,0),new w({color:9080716}),It,vr),_s(new _(0.7,0.55,0.07).translate(0,2.75,0),new w({color:2777016}),It,(fr,rr)=>gi.compose(zo.set(fr[0],0,fr[1]),yi.setFromAxisAngle(ui,rr*1.3),Di.setScalar(1)))}var Ho=new q;{let k=new w({color:1779232}),Te=new w({color:16742938});Ho.add(new d(new _(5,1.8,7),Te)),Ho.rotors=[];for(let[re,Oe]of[[6,6],[-6,6],[6,-6],[-6,-6]]){let We=new d(new _(0.9,0.6,8.6),k);We.position.set(re/2,0.2,Oe/2),We.rotation.y=Math.atan2(re,Oe),Ho.add(We);let Rt=new d(new _(7,0.15,0.7),k);Rt.position.set(re,1.2,Oe),Ho.add(Rt),Ho.rotors.push(Rt)}Ho.scale.setScalar(0.22),Ho.visible=!1,$a.add(Ho)}var Fs=new d(new Bt(3.4,4,40).rotateX(-Math.PI/2),new T({color:2056127,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1,side:p}));Fs.renderOrder=-1;Fs.visible=!1;$a.add(Fs);function cc(k,Te){let re=Te>0?"roomL":"roomR";if(k[re]!==void 0)return k[re];let Oe=k.road.w/2+2,We=0;for(let Rt=0.4;Rt<=Oe+0.01;Rt+=0.4){let It=!0;for(let en=0;en<=k.len&&It;en+=2)if(ti(k.a.x+k.ux*en+k.uz*Rt*Te,k.a.z+k.uz*en-k.ux*Rt*Te))It=!1;if(It&&ti(k.b.x+k.uz*Rt*Te,k.b.z-k.ux*Rt*Te))It=!1;if(!It)break;We=Rt}return k[re]=Math.max(0,We-0.5)}function Jf(k,Te){if(!k.path){if(k.v=0,k!==Vr||Ea.tour){if((k.wait-=Te)<0)k.wait=1.5+Wi()*3,ji(k)}return}let re=k.path[k.i],Oe=re.road.w/2,We=re.road.c?(k.mode==="bike"?Math.max(Oe-0.9,0):Oe+1.3)+k.jit*0.5:k.jit*0.5,Rt=ao(We,-cc(re,-1),cc(re,1)),It=re.b.x+re.uz*Rt,en=re.b.z-re.ux*Rt,vr=It-k.x,pr=en-k.z,Sr=Math.hypot(vr,pr),Rr=Ai(Math.atan2(vr,pr)-k.ang),br=Lf[k.mode]*(Math.abs(Rr)>1.1?0.35:1),fr=Math.min(br*Te,Sr);k.ang+=ao(Rr,-5*Te,5*Te);let rr=k.x+Math.sin(k.ang)*fr,Ar=k.z+Math.cos(k.ang)*fr;if(!vi(rr,Ar)){let Qn=ao(((k.x-re.a.x)*re.ux+(k.z-re.a.z)*re.uz+fr)/re.len,0,1),$n=re.a.x+(re.b.x-re.a.x)*Qn,Dr=re.a.z+(re.b.z-re.a.z)*Qn,Fr=Math.hypot($n-k.x,Dr-k.z)||1,Nr=Math.min(1,(fr+0.02)/Fr);if(rr=k.x+($n-k.x)*Nr,Ar=k.z+(Dr-k.z)*Nr,!vi(rr,Ar)){let Hr=fo(k.x,k.z,30,Do);if(Hr){let Br=Math.hypot(Hr.x-k.x,Hr.z-k.z)||1,Kn=Math.min(1,(fr+0.02)/Br);rr=k.x+(Hr.x-k.x)*Kn,Ar=k.z+(Hr.z-k.z)*Kn}}k.ang+=ao(Ai(Math.atan2($n-k.x,Dr-k.z)-k.ang),-5*Te,5*Te)}if(!vi(rr,Ar)){if(k.wallT=(k.wallT||0)+Te,rr=k.x,Ar=k.z,k.wallT>2){let Qn=fo(k.x,k.z,40,Do);if(Qn)rr=Qn.x,Ar=Qn.z;k.wallT=0}}else k.wallT=0;if(k.x=rr,k.z=Ar,k.v=br,k.dist+=fr,Sr<Math.max(1.2,fr*1.6)){if(k.node=re.b,++k.i>=k.path.length){let Qn=k.goal;if(ni(k,null),k.wait=2+Wi()*2,k===Vr&&xs(k))k.wait=8;if(k===Vr)Uo(Qn?"ถึงแล้ว: "+Qn:"ถึงแล้ว")}}}function pc(k,Te,re,Oe){if(!vi(k.x,k.z)){let Sr=fo(k.x,k.z,80,Do);if(Sr)k.x=Sr.x,k.z=Sr.z}k.ang-=Oe*2.3*Te;let We=Lf[ei.run&&k.mode==="walk"?"run":k.mode]*(re>=0?re:re*0.5),Rt=k.x+Math.sin(k.ang)*We*Te,It=k.z+Math.cos(k.ang)*We*Te,{x:en,z:vr}=k;if(vi(Rt,It))k.x=Rt,k.z=It;else if(vi(Rt,k.z))k.x=Rt;else if(vi(k.x,It))k.z=It;let pr=Math.hypot(k.x-en,k.z-vr);k.v=Te?pr/Te:0,k.dist+=pr}var gc="คลองผดุงกรุงเกษม",mc=35,_c=Ba.canals.filter((k)=>k.n===gc).map((k)=>k.p);function hc(k,Te){let re=1/0;for(let Oe of _c)for(let We=1;We<Oe.length;We++){let[Rt,It]=Oe[We-1],en=Oe[We][0]-Rt,vr=Oe[We][1]-It,pr=Math.min(1,Math.max(0,((k-Rt)*en+(Te-It)*vr)/(en*en+vr*vr||1)));re=Math.min(re,Math.hypot(k-Rt-en*pr,Te-It-vr*pr))}return re}var xc=new Map,Sc=(k)=>{let Te=xc.get(k);if(Te===void 0)xc.set(k,Te=hc(k.a.x,k.a.z)<mc&&hc(k.b.x,k.b.z)<mc);return Te},Bl=gs&&_c.length?$s(ta.from,po.node,"walk",(k)=>cs(k,"walk")*(Sc(k)?k.road.d?0.5:0.4:1)):null,ci=Bl&&{path:Bl,m:Math.round(Jo(Bl)),water:Math.round(Jo(Bl.filter(Sc)))};function Hl(){if(!ci)return;nc(),ta.stage="off";for(let k of ta.steps)k.classList.remove("on");Oi(!1),Ea.car=null,Vr.mode="walk",Ei(),Vr.x=ta.from.x,Vr.z=ta.from.z,Vr.node=ta.from,Vr.auto=!0,ni(Vr,ci.path,po.n),Vr.ang=Math.atan2(ci.path[0].ux,ci.path[0].uz),Qi(Vr.ang),Vo("drone"),Uo(`เดินเลียบ${gc}จาก MRT หัวลำโพง ${(ci.m/1000).toFixed(1)} กม.`)}{let[k,Te,re]=Es.split("-")[0].split(".");qa("#ver").textContent="v"+Es,qa("#version").textContent=`รุ่น v${Es} · 20${k}-${Te.padStart(2,"0")}-${re.padStart(2,"0")}`}qa("#e-stat").textContent=(xo.x?`ตัวหาเส้นทางและกฎจราจรทำงานด้วย WebAssembly (engine.wasm ${xo.bytes.toLocaleString("en")} ไบต์) `:"ตัวหาเส้นทางและกฎจราจรทำงานด้วย JavaScript (โหลด WebAssembly ไม่ได้) ")+"ภาพ 3D วาด"+(Ri.kind==="webgpu"?"ด้วย WebGPU":Ri.why?`ด้วย WebGL (ขอ WebGPU แล้วไม่ได้: ${Ri.why})`:"ด้วย WebGL");qa("#h-stat").textContent=`ตึกในภาพ ${Ba.stats.buildings.toLocaleString("en")} หลัง มีความสูงจริงในแผนที่ ${Ba.stats.height_known.toLocaleString("en")} หลัง ที่เหลือเป็นค่าสมมติ สีตึกและหน้าต่างก็สมมติ`;qa("#w-stat").textContent=`สถานที่ราชการ โรงเรียน โรงพยาบาล และเขตทหาร แสดงเป็นตึกบนแผนที่สาธารณะเท่านั้น ทางภายในและทางส่วนบุคคล ${Ba.stats.ways_shut.toLocaleString("en")} เส้นวาดไว้ให้เห็น แต่ตัวการ์ตูนและรถไม่เข้าไป`;{let k={market:"store",ours:"store",place_of_worship:"landmark",park:"trees"},Te=[];for(let Oe of $i){if(Oe.k==="government"||Oe.k==="school")continue;let We=Oe.node===Vr.node?[]:Ro(Vr.node,Oe.node,"walk");if(We)Te.push({p:Oe,m:Jo(We)})}let re=(Oe)=>Oe.k==="ours"?2:Oe.n==="ตลาดนางเลิ้ง"?1:0;Te.sort((Oe,We)=>re(We.p)-re(Oe.p)||Oe.m-We.m);for(let{p:Oe}of Te.slice(0,9)){let We=document.createElement("button");We.innerHTML=`<i data-lucide="${k[Oe.k]||"map-pin"}"></i><span></span>`,We.querySelector("span").textContent=Oe.n,We.onclick=()=>{if(Gi(Oe.node.x,Oe.node.z,Oe.n),Ea.view==="car")Vo("follow")},qa("#goto").appendChild(We)}if(gs&&to){let Oe=(vr)=>vr>=1000?(vr/1000).toFixed(1)+" กม.":vr+" ม.",We=(vr,pr)=>Math.max(1,Math.round(vr/(pr*1000/60))),Rt=ta.exit.ref?`ทางออก ${ta.exit.ref}`:"ทางออกที่ใกล้ป้ายที่สุด",It=(vr)=>vr.n?`ป้าย “${vr.n}”`:"ป้ายที่ไม่มีชื่อในแผนที่",en=[["เดิน",`MRT หัวลำโพง (${Rt}) ไป${It(ta.a)}`,`${Oe(ta.w1)} · ราว ${We(ta.w1,4.5)} นาที`],["รถเมล์",`สาย ${to.ref} ${to.name.includes("วนซ้าย")?"(วนซ้าย)":""} ผ่าน ${to.stops.length-2} ป้าย`,`${Oe(to.len)} · ราว ${We(to.len,12)} นาที`],["เดิน",`ลง${It(ta.b)} เดินเข้าร้าน`,`${Oe(ta.w2)} · ราว ${We(ta.w2,4.5)} นาที`],["ถึง",ta.shopName,""]];for(let[vr,pr,Sr]of en){let Rr=document.createElement("li");Rr.innerHTML="<b></b><span></span><small></small>",Rr.children[0].textContent=vr,Rr.children[1].textContent=pr,Rr.children[2].textContent=Sr,qa("#trip-steps").appendChild(Rr),ta.steps.push(Rr)}if(ta.walkAll)qa("#trip-walk").textContent=`เทียบ: เดินอย่างเดียวจาก MRT หัวลำโพงถึงร้าน ${Oe(ta.walkAll)} ราว ${We(ta.walkAll,4.5)} นาที`;if(qa("#trip-go").onclick=ol,ci)qa("#canal-text").textContent=`${Oe(ci.m)} · ราว ${We(ci.m,4.5)} นาที · ริมคลอง ${Oe(ci.water)}`,qa("#canal-go").onclick=Hl;else qa("#canal").hidden=!0}else qa("#trip").hidden=!0;zs(vf)}function Ss(k){if(Vr.mode=k,Ei(),Vr.auto&&Vr.path){let Te=Vr.path[Vr.path.length-1],re=Vr.goal;Vr.node=Zo(Vr.x,Vr.z);let Oe=Ro(Vr.node,Te.b,k==="bike"?"bike":"walk");if(Oe)ni(Vr,Oe,re)}}for(let k of document.querySelectorAll("#modes button[data-mode]"))k.onclick=()=>Ss(k.dataset.mode);for(let k of document.querySelectorAll("#speed button"))k.onclick=()=>{Ea.speed=+k.dataset.speed,Ei()};qa("#tour").onclick=()=>{if(Oi(!Ea.tour),!Ea.tour)ni(Vr,null),Vr.auto=!1};function kl(k=!qa("#app").classList.contains("folded")){qa("#app").classList.toggle("folded",k);let Te=qa("#fold");Te.setAttribute("aria-expanded",String(!k)),Te.setAttribute("aria-label",k?"เปิดแถบข้อมูล":"พับแถบข้อมูล");try{localStorage.setItem("folded",k?"1":"")}catch{}}qa("#fold").onclick=()=>kl();{let k="";try{k=localStorage.getItem("folded")||""}catch{}if(k)kl(!0)}var vc=new Tr,M_=new O(ui,0),Ec=new n;function Gl(k,Te){let re=Ci.getBoundingClientRect(),Oe=null,We=1e9,Rt=(It,en,vr,pr,Sr,Rr)=>{if(ps.set(vr,pr,Sr).project(bo),ps.z>1)return;let br=Math.hypot((ps.x*0.5+0.5)*re.width+re.left-k,(-ps.y*0.5+0.5)*re.height+re.top-Te);if(br<Rr&&br<We)We=br,Oe={kind:It,obj:en}};for(let It of oi)if(It!==Vr||Ea.view==="car")Rt("actor",It,It.x,1.2,It.z,30),Rt("actor",It,It.x,2.2,It.z,30);for(let It of di)if(It.path)Rt("car",It,It.x,1,It.z,30);return Oe}function eu(k,Te){let re=Ci.getBoundingClientRect();return Ec.set((k-re.left)/re.width*2-1,-((Te-re.top)/re.height)*2+1),vc.setFromCamera(Ec,bo),vc.ray.intersectPlane(M_,new e)}var ts=null;Ci.addEventListener("pointerdown",(k)=>{Ea.settle=0,Ea.drag=!0,ts=[k.clientX,k.clientY,performance.now()]});Ci.addEventListener("pointerup",(k)=>{if(Ea.drag=!1,!ts)return;if(k.button!==0){ts=null;return}let Te=Math.hypot(k.clientX-ts[0],k.clientY-ts[1])<7&&performance.now()-ts[2]<600;if(ts=null,!Te)return;let re=Gl(k.clientX,k.clientY);if(re)return re.kind==="car"?Ul(re.obj):(Dl(re.obj),Uo("เปลี่ยนมาเป็นตัวนี้แล้ว"));let Oe=eu(k.clientX,k.clientY);if(Oe&&As(Oe.x,Oe.z)&&Oe.distanceTo(bo.position)<1800){if(Ea.view==="car")Vo("follow");Gi(Oe.x,Oe.z)}});Ci.addEventListener("pointercancel",()=>{Ea.drag=!1,ts=null});Ci.addEventListener("pointermove",(k)=>{if(!Ea.drag&&k.pointerType==="mouse")Ci.style.cursor=Gl(k.clientX,k.clientY)?"pointer":"grab"});Ci.addEventListener("wheel",()=>{Ea.settle=0},{passive:!0});var T_={KeyW:1,ArrowUp:1,KeyS:1,ArrowDown:1,KeyA:1,ArrowLeft:1,KeyD:1,ArrowRight:1};addEventListener("keydown",(k)=>{if(k.metaKey||k.ctrlKey||k.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(k.target.tagName))return;if(T_[k.code])ai.add(k.code),k.preventDefault();else if(k.code==="Digit1")Ss("walk");else if(k.code==="Digit2")Ss("run");else if(k.code==="Digit3")Ss("bike");else if(k.code==="KeyP")kl();else if(k.code==="KeyV")Vo({drone:"follow",follow:"eye",eye:"map",map:"drone",car:"drone"}[Ea.view])});addEventListener("keyup",(k)=>ai.delete(k.code));addEventListener("blur",()=>ai.clear());{let k=qa("#stick"),Te=k.firstElementChild,re=null,Oe=(Ar)=>{let Qn=k.getBoundingClientRect(),$n=Qn.width/2,Dr=(Ar.clientX-Qn.left-$n)/$n,Fr=(Ar.clientY-Qn.top-$n)/$n,Nr=Math.hypot(Dr,Fr);if(Nr>1)Dr/=Nr,Fr/=Nr;Te.style.transform=`translate(${Dr*$n*0.6}px, ${Fr*$n*0.6}px)`,ei.t=Math.abs(Dr)<0.18?0:Dr,ei.f=Math.abs(Fr)<0.18?0:-Fr,ei.run=Nr>=0.95&&ei.f>0.5,k.classList.toggle("run",ei.run)},We=()=>{re=null,ei.f=ei.t=0,ei.run=!1,Te.style.transform="",k.classList.remove("run")};k.addEventListener("pointerdown",(Ar)=>{re=Ar.pointerId,k.setPointerCapture(re),Oe(Ar),Ar.preventDefault()}),k.addEventListener("pointermove",(Ar)=>{if(Ar.pointerId===re)Oe(Ar)}),k.addEventListener("pointerup",We),k.addEventListener("pointercancel",We);let Rt=qa("#look"),It=Rt.firstElementChild,en=new ln,vr=null,pr=0,Sr=0,Rr=0,br=0,fr=(Ar,Qn)=>{en.setFromVector3(go.copy(Eo.position).sub(lo.target)),en.theta-=Ar*0.008,en.phi=ao(en.phi-Qn*0.006,lo.minPolarAngle,lo.maxPolarAngle),Eo.position.setFromSpherical(en).add(lo.target),Ea.settle=0};Rt.addEventListener("pointerdown",(Ar)=>{vr=Ar.pointerId,Rt.setPointerCapture(vr),pr=Rr=Ar.clientX,Sr=br=Ar.clientY,Ea.drag=!0,Ar.preventDefault()}),Rt.addEventListener("pointermove",(Ar)=>{if(Ar.pointerId!==vr)return;fr((Ar.clientX-pr)*(Ea.view==="eye"?-0.5:1),Ar.clientY-Sr),pr=Ar.clientX,Sr=Ar.clientY;let Qn=Rt.clientWidth/2,$n=ao((pr-Rr)/Qn,-1,1),Dr=ao((Sr-br)/Qn,-1,1);It.style.transform=`translate(${$n*Qn*0.6}px, ${Dr*Qn*0.6}px)`});let rr=()=>{vr=null,Ea.drag=!1,It.style.transform=""};Rt.addEventListener("pointerup",rr),Rt.addEventListener("pointercancel",rr)}var il=qa("#mini"),Ka=il.getContext("2d"),tu=60-li[0],nu=60-li[1],vs=document.createElement("canvas");{vs.width=li[2]-li[0]+120,vs.height=li[3]-li[1]+120;let k=vs.getContext("2d");k.fillStyle="#e8ebe2",k.fillRect(0,0,vs.width,vs.height),k.translate(tu,nu);let Te=(Oe,We)=>{k.fillStyle=We;for(let Rt of Oe)k.beginPath(),Rt.forEach((It,en)=>en?k.lineTo(It[0],It[1]):k.moveTo(It[0],It[1])),k.closePath(),k.fill()},re=(Oe,We,Rt)=>{k.strokeStyle=We,k.lineCap=k.lineJoin="round";for(let It of Oe)k.lineWidth=Rt||It.w,k.beginPath(),It.p.forEach((en,vr)=>vr?k.lineTo(en[0],en[1]):k.moveTo(en[0],en[1])),k.stroke()};Te(Ba.grounds.filter((Oe)=>Oe.c==="g").map((Oe)=>Oe.p).concat(Ba.parks),"#bcdba6"),Te(Ba.water.map((Oe)=>Oe.p),"#6fb3c8"),re(Ba.canals.filter((Oe)=>Oe.k==="canal"||Oe.k==="river"),"#6fb3c8",14),Te(Ba.buildings.map((Oe)=>Oe.p),"#cfc9bc"),re(Zs,"#f7f4ea",3),re(Li,"#ffffff"),re(Li.filter((Oe)=>Hi.test(Oe.k)),"#f3d98a")}{let k=vs.getContext("2d");k.setTransform(1,0,0,1,tu,nu),k.lineCap=k.lineJoin="round";let Te=(re,Oe,We,Rt)=>{k.strokeStyle=Oe,k.lineWidth=We,k.setLineDash(Rt||[]);for(let It of re)k.beginPath(),It.forEach((en,vr)=>vr?k.lineTo(en[0],en[1]):k.moveTo(en[0],en[1])),k.stroke();k.setLineDash([])};if(Te(Fi.rail||[],"#6b5d4f",2),Te(Fi.subway||[],"#1e4f9c",5,[14,10]),to){Te([to.line],"#f08a24",6),k.fillStyle="#fff",k.strokeStyle="#f08a24",k.lineWidth=3;for(let re of to.stops)k.beginPath(),k.arc(re.at[0],re.at[1],7,0,7),k.fill(),k.stroke()}k.fillStyle="#1e4f9c";for(let re of Fi.stations||[])k.beginPath(),k.arc(re.at[0],re.at[1],11,0,7),k.fill()}function Tc(){let k=Math.min(devicePixelRatio,2),Te=il.clientWidth*k;if(!Te)return;if(il.width!==Te)il.width=il.height=Te;let re=Ea.car||Vr,Oe=Ea.view==="map"?900:300,We=Te/Oe,Rt=re.x+tu-Oe/2,It=re.z+nu-Oe/2;Ka.fillStyle="#e8ebe2",Ka.fillRect(0,0,Te,Te),Ka.drawImage(vs,Rt,It,Oe,Oe,0,0,Te,Te);let en=(vr,pr,Sr)=>{Ka.fillStyle=Sr,Ka.beginPath(),Ka.arc((vr.x-re.x+Oe/2)*We,(vr.z-re.z+Oe/2)*We,pr*k,0,7),Ka.fill()};for(let vr of di)if(vr.path)en(vr,2,"#4c5a52");for(let vr of oi)if(vr!==Vr)en(vr,2.4,"#e5483b");if(Vr.path){Ka.strokeStyle="#2b7de9",Ka.lineWidth=2.5*k,Ka.beginPath(),Ka.moveTo((Vr.x-re.x+Oe/2)*We,(Vr.z-re.z+Oe/2)*We);for(let vr of Vr.path.slice(Vr.i))Ka.lineTo((vr.b.x-re.x+Oe/2)*We,(vr.b.z-re.z+Oe/2)*We);Ka.stroke()}if(Ja.line.length>1)Ka.strokeStyle="#e0a100",Ka.lineWidth=3*k,Ka.lineJoin="round",Ka.beginPath(),Ja.line.forEach((vr,pr)=>{let Sr=(vr[0]-re.x+Oe/2)*We,Rr=(vr[1]-re.z+Oe/2)*We;if(pr)Ka.lineTo(Sr,Rr);else Ka.moveTo(Sr,Rr)}),Ka.stroke();{let vr=(po.at[0]-re.x)*We,pr=(po.at[1]-re.z)*We,Sr=Math.max(Math.abs(vr),Math.abs(pr))/(Te/2-11*k),Rr=Sr>1?1/Sr:1;Ka.fillStyle="#0b5d3b",Ka.strokeStyle="#ffc933",Ka.lineWidth=3*k,Ka.beginPath(),Ka.arc(Te/2+vr*Rr,Te/2+pr*Rr,6*k,0,7),Ka.fill(),Ka.stroke()}Ka.save(),Ka.translate((Vr.x-re.x+Oe/2)*We,(Vr.z-re.z+Oe/2)*We),Ka.rotate(Math.atan2(Math.sin(Vr.ang),-Math.cos(Vr.ang))),Ka.fillStyle="#1f5fbf",Ka.strokeStyle="#fff",Ka.lineWidth=2*k,Ka.beginPath(),Ka.moveTo(0,-8*k),Ka.lineTo(6*k,6*k),Ka.lineTo(0,3*k),Ka.lineTo(-6*k,6*k),Ka.closePath(),Ka.stroke(),Ka.fill(),Ka.restore()}var Mc=0;function bc(k){if(k-Mc<250)return;Mc=k;let Te=fo(Vr.x,Vr.z,45,(We)=>We.road.n),re=Ba.places.map((We)=>[Math.hypot(We.at[0]-Vr.x,We.at[1]-Vr.z),We.n]).sort((We,Rt)=>We[0]-Rt[0])[0],Oe=[Te&&Te.seg.road.n,re&&re[0]<90&&"ใกล้ "+re[1]].filter(Boolean).join(" · ")||"นางเลิ้ง";qa("#where span").textContent=Oe,qa("#s-where").textContent=Oe,qa("#s-dist").textContent=Vr.dist<1000?Math.round(Vr.dist)+" ม.":(Vr.dist/1000).toFixed(2)+" กม.",qa("#s-speed").textContent=(Vr.v*3.6).toFixed(1),ec(k)}var Rc={frames:0};function Cc(){let k=Xs.clientWidth,Te=Xs.clientHeight;if(!k||!Te)return;Cs.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(Sd/(k*Te)))),Cs.setSize(k,Te,!1),Xi.setSize(k,Te),Eo.aspect=k/Te,Eo.fov=k<Te?68:55,Eo.updateProjectionMatrix()}new ResizeObserver(Cc).observe(Xs);Cc();Vo("drone");if(gs)ol();else if(ji(Vr),Vr.path)Vr.ang=Math.atan2(Vr.path[0].ux,Vr.path[0].uz),Qi(Vr.ang);function b_(){let k=Eo.position;for(let Te=0.04;Te<0.8;Te+=0.04){let re=ti(Vr.x+(k.x-Vr.x)*Te,Vr.z+(k.z-Vr.z)*Te);if(re&&re.hh>1+(k.y-1)*Te)return!0}return!1}var zl=performance.now(),sl=1,Ac=0,ns=0;function ru(k){if(k-zl<vd){requestAnimationFrame(ru);return}let Te=Math.min((k-zl)/1000,0.05);zl=k,Rc.frames++;let re=Te*Ea.speed,Oe=k/1000,We=ei.f,Rt=ei.t;if(ai.has("KeyW")||ai.has("ArrowUp"))We+=1;if(ai.has("KeyS")||ai.has("ArrowDown"))We-=1;if(ai.has("KeyD")||ai.has("ArrowRight"))Rt+=1;if(ai.has("KeyA")||ai.has("ArrowLeft"))Rt-=1;if(We=ao(We,-1,1),Rt=ao(Rt,-1,1),(We||Rt)&&Vr.auto){if(Vr.auto=!1,Oi(!1),Vr.auto=!1,ni(Vr,null),Ea.view==="car"||Ea.view==="map"||Ea.view==="drone")Vo("follow")}for(let rr of oi){if(rr===ta.rider)continue;if(rr===Vr&&!rr.auto)pc(rr,re,We,Rt);else Jf(rr,re);Ld(rr,re)}if(ns+=re*1000,Hf(re,ns),Kd(),jf(ns),Kf(ns),Vf!==Vr.path)Xf();let It=Ea.car||Vr,en=Eo.position.distanceTo(lo.target);if(Ns.position.set(Vr.x,Vr.y+0.06,Vr.z),Ns.scale.setScalar(ao(en/14,1,40)),Is.position.set(Vr.x,Vr.y+3.4+en/30,Vr.z),Is.visible=Ea.view==="map"||Ea.view==="drone"&&b_()||Ea.view==="car"||!!ta.rider,Ns.visible=!(ta.rider&&Ea.car===ta.bus),Zi.scale.setScalar(ao(en/20,1,30)),Fs.visible=!!Ea.car,Ho.visible=!!Ea.car||Ea.view==="drone",Ho.visible&&!Ea.car){if(go.set(Vr.x+6.5,(Vr.y||0)+5,Vr.z-1),Ho.position.distanceTo(go)>60)Ho.position.copy(go);else Ho.position.lerp(go,1-Math.exp(-Te/0.4));Ho.rotation.y=Vr.ang;for(let rr of Ho.rotors)rr.rotation.y+=Te*38}if(Ea.car){let rr=Ea.car;Fs.position.set(rr.x,(rr.y||0)+0.06,rr.z),Ho.position.lerp(go.set(rr.x+9.5,7,rr.z-1),1-Math.exp(-Te/0.4)),Ho.rotation.y=rr.ang;for(let Ar of Ho.rotors)Ar.rotation.y+=Te*38}let vr=qf[Ea.view],pr=Ea.view==="drone"||Ea.view==="car";if(go.set(It.x,vr.y+(Ea.view==="map"||pr?0:It.y||0),It.z).sub(lo.target),pr&&go.length()<60)go.multiplyScalar(1-Math.exp(-Te/0.4));Eo.position.add(go),lo.target.add(go);let Sr=Ai(It.ang-rl);if(Qi(It.ang),Ea.view!=="map"&&!pr&&!Ea.drag)go.copy(Eo.position).sub(lo.target).applyAxisAngle(ui,Sr),Eo.position.copy(lo.target).add(go);if(Ea.settle>0){Ea.settle-=Te;let rr=vr.off(Math.sin(It.ang),Math.cos(It.ang)).add(lo.target);Eo.position.lerp(rr,1-Math.exp(-Te/0.22))}lo.update(),bo.copy(Eo);let Rr=1;if(Ea.view==="follow"){go.copy(Eo.position).sub(lo.target),Rr=0.25;for(let rr of[1,0.85,0.7,0.56,0.44,0.34]){let Ar=ti(lo.target.x+go.x*rr,lo.target.z+go.z*rr);if(!Ar||lo.target.y+go.y*rr>Ar.hh+0.6){Rr=rr;break}}}if(sl+=(Rr-sl)*(Rr<sl?0.45:0.06),sl<0.995)bo.position.copy(lo.target).add(go.copy(Eo.position).sub(lo.target).multiplyScalar(sl));let br=ao(en/45,0.12,25);if(Math.abs(br/bo.near-1)>0.1||bo.aspect!==Eo.aspect)Eo.near=br,Eo.updateProjectionMatrix();bo.near=Eo.near,bo.updateProjectionMatrix(),bo.updateMatrixWorld(),$a.fog.near=Math.max(140,en*1.3),$a.fog.far=Math.max(1500,en*5),Td.position.set(bo.position.x,0,bo.position.z);let fr=ao(en*2.4,70,480);if(Math.abs(fr/Ac-1)>0.12){Ac=fr;let rr=ii.shadow.camera;rr.left=rr.bottom=-fr,rr.right=rr.top=fr,rr.updateProjectionMatrix(),us.scale.set(fr*2.2,1,fr*2.2)}ii.target.position.set(It.x,0,It.z),ii.position.copy(ii.target.position).addScaledVector(Md,600),us.position.set(It.x,0.03,It.z),Qf(bo.position,lo.target,Ea.view==="drone"||Ea.view==="follow"||Ea.view==="car"),uc(k),Ri.draw($a,bo),Xi.render($a,bo),Jd(k),Tc(),bc(k),requestAnimationFrame(ru)}Ei();Vs.remove();requestAnimationFrame(ru);function A_(k,Te=0.05){for(let re=0;re<k/Te;re++){ns+=Te*1000;for(let Oe of oi){if(Oe===ta.rider)continue;if(Jf(Oe,Te),ms.walkSteps++,ti(Oe.x,Oe.z)&&!(fo(Oe.x,Oe.z,3,Do)&&wi.d<=1.6)){if(ms.inWall++,ms.walls.length<30){let We=Oe.path&&Oe.path[Oe.i];ms.walls.push([Oe.id,Oe.mode,+Oe.x.toFixed(1),+Oe.z.toFixed(1),We?We.road.k+" "+We.road.n+" w"+We.road.w+" len"+Math.round(We.len):"no path",fo(Oe.x,Oe.z,30,Do)?+wi.d.toFixed(1):-1,vi(Oe.x,Oe.z)])}}}Hf(Te,ns),Kf(ns)}return zl=performance.now(),{...ms}}var R_={version:Es,guide:Ja,newRound:nl,bar:po,gpu:{kind:Ri.kind,why:Ri.why},stats:Rc,renderer:Cs,trip:ta,startTrip:ol,canalWalk:ci,startCanalWalk:Hl,get simNow(){return ns},soak:A_,heightAt:ws,lightOf:Ps,sigOf:Ys,engine:xo,trafficKind:Wd,whyText:bl,routeJS:$s,routeWasm:Pf,nodeList:Ao,city:Ba,state:Ea,actors:oi,cars:di,traffic:ms,errors:bs,camera:Eo,eyeCam:bo,controls:lo,allowed:vi,inBuilding:ti,nearSeg:fo,nearestNode:Zo,route:Ro,pickAt:Gl,groundAt:eu,goTo:Gi,setHero:Dl,setView:Vo,setMode:Ss,setTour:Oi,rideWith:Ul,placeNodes:$i,keys:ai,joy:ei,KINDS:Ni,get hero(){return Vr}};window.demo=R_;
