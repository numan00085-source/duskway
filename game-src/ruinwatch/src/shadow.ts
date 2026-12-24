import * as THREE from 'three';
/** four taps blended by hand instead of seventeen, and a soft end where the shadow area stops */
let c=THREE.ShaderChunk.shadowmap_pars_fragment;const a=c.indexOf('#if defined( SHADOWMAP_TYPE_PCF )'),b=c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',a);
c=c.slice(0,a)+`#if defined( SHADOWMAP_TYPE_PCF )
 vec2 ts=1./shadowMapSize,uv=shadowCoord.xy*shadowMapSize-.5,f=fract(uv);uv=(floor(uv)+.5)*ts;float z=shadowCoord.z;
 shadow=mix(mix(texture2DCompare(shadowMap,uv,z),texture2DCompare(shadowMap,uv+vec2(ts.x,0.),z),f.x),mix(texture2DCompare(shadowMap,uv+vec2(0.,ts.y),z),texture2DCompare(shadowMap,uv+ts,z),f.x),f.y);
`+c.slice(b);
const e=c.indexOf('return shadow;',c.indexOf('float getShadow'));c=c.slice(0,e)+'{vec2 ed=abs(shadowCoord.xy-.5)*2.;shadow=mix(shadow,1.,smoothstep(.86,1.,max(ed.x,ed.y)));}\n'+c.slice(e);
THREE.ShaderChunk.shadowmap_pars_fragment=c;

/** walls, ground and leaves are dull: they skip the costly shine of direct light */
{const P=THREE.ShaderChunk.lights_physical_pars_fragment,q='reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );';if(P.includes(q))THREE.ShaderChunk.lights_physical_pars_fragment=P.replace(q,'#ifndef MATTE\n'+q+'\n#endif\n')}
