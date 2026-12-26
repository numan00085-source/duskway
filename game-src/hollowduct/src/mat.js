import*as THREE from'three';
import{EMAX}from'./bake.js';
export const ML=64;
export const U={ // shared by everything
  uL:{value:Array.from({length:ML},()=>new THREE.Vector4)}, // position, kind
  uC:{value:Array.from({length:ML},()=>new THREE.Vector3)}, // colour now
  uTc:{value:null},uTn:{value:null},uLM:{value:null},
  uFp:{value:new THREE.Vector3},uFd:{value:new THREE.Vector3(0,0,-1)},uFi:{value:0},uFr:{value:new THREE.Vector3(1,0,0)},
  uGp:{value:new THREE.Vector3},uGc:{value:new THREE.Vector3}, // glow of the hand scanner
  uCap:{value:Array.from({length:20},()=>new THREE.Vector4(0,-99,0,0))},uCn:{value:0},
  uAmb:{value:new THREE.Color(.0022,.0028,.0030)},uT:{value:0},uFog:{value:new THREE.Color(0,0,0)},uWet:{value:0}};
export const LIB=`
#define EMAX ${EMAX.toFixed(1)}
uniform vec3 uFp,uFd,uFr,uGp,uGc,uAmb,uFog;uniform float uFi,uT;uniform vec4 uCap[20];uniform int uCn;
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
// round soft shadow of a capsule between p and a light
float capSh(vec3 p,vec3 l,vec4 a,vec3 b){vec3 r=l-p;float L=length(r);r/=L;vec3 ba=b-a.xyz,oa=a.xyz-p;float rb=dot(r,ba),bb=dot(ba,ba),ro=dot(r,oa),bo=dot(ba,oa);float den=bb-rb*rb;float s=den>1e-5?clamp((rb*ro-bo)/den,0.,1.):0.;float t=clamp(dot(a.xyz+ba*s-p,r),0.02,L);vec3 q=p+r*t-a.xyz;s=clamp(dot(q,ba)/max(bb,1e-5),0.,1.);float d=length(q-ba*s);float w=.012+t*.055;return smoothstep(-w,w,d-a.w);}
float bodySh(vec3 p,vec3 l){float s=1.;for(int i=0;i<uCn;i+=2)s=min(s,capSh(p,l,uCap[i],uCap[i+1].xyz));return s;}
float bodyAO(vec3 p,vec3 n){float s=1.;for(int i=0;i<uCn;i+=2){vec3 a=uCap[i].xyz,ba=uCap[i+1].xyz-a;float h=clamp(dot(p-a,ba)/max(dot(ba,ba),1e-5),0.,1.);vec3 q=a+ba*h-p;float d=length(q),r=uCap[i].w;s*=1.-.75*sat(dot(n,q/d)*.7+.3)*sat(r*r/(d*d))*1.;}return s;}
float ggx(vec3 N,vec3 V,vec3 L,float r,float f0){vec3 H=normalize(V+L);float a=r*r,a2=a*a,nh=sat(dot(N,H)),nl=sat(dot(N,L)),nv=sat(dot(N,V))+1e-3,vh=sat(dot(V,H));float d=nh*nh*(a2-1.)+1.;float D=a2/(3.14159*d*d);float k=a*.5+.03;float G=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);float F=f0+(1.-f0)*pow(1.-vh,5.);return D*G*F*nl;}
// the torch: a hot spot, a ring and a wide faint spill
float torch(vec3 p,out vec3 L,out float d){vec3 r=uFp-p;d=length(r);L=r/d;float c=dot(-L,uFd);vec3 q=-L-uFd*c;float u=dot(q,uFr);float ang=acos(clamp(c,-1.,1.));
  float s=smoothstep(.55,.20,ang)*.55+exp(-ang*ang*52.)*.85+smoothstep(1.15,.35,ang)*.15;s*=1.+.10*sin(ang*46.+u*3.)*smoothstep(.40,.12,ang);return uFi*s/(d*d+.35);}
`;
const VS=`
in vec3 tan;in float la;in vec4 li;
#ifdef LM
in vec2 lm;out vec2 vLm;
#else
in vec4 aE;out vec4 vE;
#ifdef TINT
in vec4 col;out vec4 vCol;
#endif
#endif
uniform vec4 uL[${ML}];uniform vec3 uC[${ML}];
#ifdef MOV
uniform vec4 uPi,uPe;
#endif
out vec3 vP,vN,vT;out vec2 vUv;flat out float vLa;out vec3 c0,c1,c2,c3;out vec4 l0,l1;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vT=mat3(modelMatrix)*tan;vUv=uv;vLa=la;
#ifdef MOV
vec4 Q=uPi;
#else
vec4 Q=li;
#endif
ivec4 k=ivec4(Q+.5);c0=k.x<${ML}?uC[k.x]:vec3(0.);c1=k.y<${ML}?uC[k.y]:vec3(0.);c2=k.z<${ML}?uC[k.z]:vec3(0.);c3=k.w<${ML}?uC[k.w]:vec3(0.);l0=k.x<${ML}?uL[k.x]:vec4(0.,-50.,0.,0.);l1=k.y<${ML}?uL[k.y]:vec4(0.,-50.,0.,0.);
#ifdef LM
vLm=lm;
#else
#ifdef MOV
vE=uPe*(.45+.55*clamp(aE.x,0.,1.));
#else
vE=aE;
#endif
#ifdef TINT
vCol=col;
#endif
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;precision highp sampler2DArray;
in vec3 vP,vN,vT;in vec2 vUv;flat in float vLa;in vec3 c0,c1,c2,c3;in vec4 l0,l1;out vec4 o;
uniform sampler2DArray uTc,uTn;uniform vec3 cameraPosition;uniform float uGlow;
#ifdef LM
in vec2 vLm;uniform sampler2D uLM;
#else
in vec4 vE;
#ifdef TINT
in vec4 vCol;
#endif
#endif
${LIB}
void main(){float lay=floor(vLa+.5);
#ifdef TINT
if(vCol.a>.95){o=vec4(vCol.rgb*vCol.rgb*uGlow,1.);return;}
#endif
vec4 tc=texture(uTc,vec3(vUv,lay));vec3 tn=texture(uTn,vec3(vUv,lay)).xyz;
#ifdef CUT
if(lay==6.&&dot(tc.rgb,vec3(1.))<.012)discard;
#endif
vec3 al=tc.rgb;
#ifdef TINT
al*=vCol.rgb*vCol.rgb*2.;
#endif
float ro=max(tn.z,.08);vec3 Ng=normalize(vN);if(!gl_FrontFacing)Ng=-Ng;vec3 Tt=normalize(vT-Ng*dot(vT,Ng)),B=cross(Ng,Tt)*(length(vT)<.75?-1.:1.);
vec2 nx=(tn.xy*2.-1.);vec3 N=normalize(Tt*nx.x+B*nx.y+Ng*sqrt(max(.05,1.-dot(nx,nx))));
vec3 V=cameraPosition-vP;float dist=length(V);V/=dist;
bool met=lay<6.5||lay==10.;float m=lay<6.5?1.:.0;m*=1.-smoothstep(.62,.8,ro);float f0=mix(.04,.62,m);
#ifdef LM
vec4 e=texture(uLM,vLm);e*=e*EMAX;
#else
vec4 e=vE*vE*EMAX;
#endif
vec3 D=vec3(0.),Sp=vec3(0.);float ao=1.;
if(uCn>0)ao=bodyAO(vP,Ng);
{vec3 L=l0.xyz-vP;float d2=dot(L,L),d=sqrt(d2);L/=d;float g=sat(dot(Ng,L)),n=sat(dot(N,L));float ex=g/max(d2,.02)*l0.w;float vis=ex>1e-4?sat(e.x/ex*1.15-.15):0.;float sh=1.;if(uCn>0&&vis>.02)sh=bodySh(vP+Ng*.01,l0.xyz);
float w=vis*sat(g*4.);float k=mix(1.,clamp((n+.06)/(g+.06),0.,2.6),w*.85);e.x*=mix(1.,k*mix(.10,1.,sh),w);Sp+=c0*ggx(N,V,L,ro,f0)*vis*sh*l0.w/max(d2,.02)*step(1e-4,g);}
{vec3 L=l1.xyz-vP;float d2=dot(L,L),d=sqrt(d2);L/=d;float g=sat(dot(Ng,L)),n=sat(dot(N,L));float ex=g/max(d2,.02)*l1.w;float vis=ex>1e-4?sat(e.y/ex*1.15-.15):0.;float w=vis*sat(g*4.);float k=mix(1.,clamp((n+.06)/(g+.06),0.,2.6),w*.85);e.y*=mix(1.,k,w);Sp+=c1*ggx(N,V,L,ro,f0)*vis*l1.w/max(d2,.02)*step(1e-4,g);}
D=c0*e.x+c1*e.y+c2*e.z+c3*e.w;D*=ao;
// rough mirror image of the light around
vec3 env=D*(.35+.65*pow(1.-sat(dot(N,V)),3.));
vec3 L;float d;float f=torch(vP,L,d);if(f>1e-4&&uCn>0)f*=bodySh(vP+Ng*.01,uFp);
if(f>1e-4){float n=sat(dot(N,L));vec3 fc=vec3(1.,.955,.86)*f;D+=fc*n;Sp+=fc*ggx(N,V,L,max(ro,.2),f0);D+=fc*.05;}
{vec3 g=uGp-vP;float q=dot(g,g);g/=sqrt(q);D+=uGc*sat(dot(N,g)*.8+.2)/(q+.03);}
D+=uAmb*(.6+.4*N.y);
vec3 kd=al*(1.-m*.55);vec3 c=kd*D+al*env*m*.55+Sp*mix(vec3(1.),al*1.5,m)*(met?1.:.8)*ao;
#ifdef TINT
c+=vCol.rgb*0.;
#endif
float fg=1.-exp(-dist*.032);c=mix(c,uFog+D*.10*vec3(.8,.9,.85),fg);
o=vec4(min(c,vec3(40.)),1.);}`;
export function worldMat(def){const m=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,defines:def,uniforms:{...U,uGlow:{value:1},uPi:{value:new THREE.Vector4(255,255,255,255)},uPe:{value:new THREE.Vector4}},
  vertexShader:'precision highp float;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position,normal;in vec2 uv;\n'+VS,fragmentShader:FS});if(def.CUT)m.side=THREE.DoubleSide;return m}
export async function loadArray(url,srgb,aniso){const b=await(await fetch(url)).blob(),im=await createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'}),s=im.width/4,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const D=new Uint8Array(s*s*4*12);
  for(let k=0;k<12;k++){const q=x.getImageData((k%4)*s,Math.floor(k/4)*s,s,s).data;for(let y=0;y<s;y++)D.set(q.subarray(y*s*4,(y+1)*s*4),(k*s+(s-1-y))*s*4)}
  const t=new THREE.DataArrayTexture(D,s,s,12);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=aniso;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t}
