import * as THREE from 'three';
import {tex} from './assets';
import {HALF,solid,clamp} from './core';
/** Surface numbers in the texture sheet */
export const S={conc:0,plas:1,brick:2,asph:3,corr:4,plank:5,tile:6,inner:7,rubble:8,grass:9,soil:10,rock:11,sand:12,paint:13,bag:14,floor:15};
const SC=[3.9,4.6,1.9,4,2.6,2.0,2.6,3.2,3.2,3.4,3.2,4.5,4,2.4,1.5,2.4];
export const TS=60,TN=HALF*2/TS;
export const base={y:null as number|null};
class Buf{h:number[]=[];hb=0;p:number[]=[];n:number[]=[];u:number[]=[];c:number[]=[];m:number[]=[];i:number[]=[];v=0}
export const tiles:Buf[]=[],fine:Buf[]=[];for(let i=0;i<TN*TN;i++){tiles.push(new Buf());fine.push(new Buf())}
let cap:Buf|null=null;
/** build a loose object (car, plane) with the same surfaces */
export function capture(fn:()=>void){const b=cap=new Buf();fn();cap=null;return toGeo(b)}
const at=(x:number,z:number,f=false)=>cap||(f?fine:tiles)[clamp(Math.floor((z+HALF)/TS),0,TN-1)*TN+clamp(Math.floor((x+HALF)/TS),0,TN-1)];
export type RGB=[number,number,number];const W:RGB=[1,1,1];
const pv=(b:Buf,x,y,z,nx,ny,nz,u,v,c:RGB,ao,m)=>{b.p.push(x,y,z);b.n.push(nx*127,ny*127,nz*127,0);b.u.push(u,v);b.c.push(c[0]*200,c[1]*200,c[2]*200,ao*255);b.m.push(m);b.h.push(y-(base.y??b.hb));return b.v++};
/** one flat four-sided face, corners in order; texture laid in metres */
export function quad(b:Buf,P:number[][],m:number,c:RGB=W,ao:number|number[]=1,uvs?:number[][]){
  const[a,q,r,s]=P;b.hb=Math.min(a[1],q[1],r[1],s[1]);let ax=q[0]-a[0],ay=q[1]-a[1],az=q[2]-a[2],bx=r[0]-a[0],by=r[1]-a[1],bz=r[2]-a[2];let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const k=1/SC[m];const X=Math.abs(nx),Y=Math.abs(ny),Z=Math.abs(nz);
  const o=P.map((p,i)=>{let u,v;if(uvs){u=uvs[i][0]*k;v=uvs[i][1]*k}else if(Y>.94){u=p[0]*k;v=p[2]*k}else if(X>Z){u=p[2]*k;v=-p[1]*k/Math.max(.35,Math.sqrt(1-ny*ny))}else{u=p[0]*k;v=-p[1]*k/Math.max(.35,Math.sqrt(1-ny*ny))}return pv(b,p[0],p[1],p[2],nx,ny,nz,u,v,c,Array.isArray(ao)?ao[i]:ao,m)});b.i.push(o[0],o[1],o[2],o[0],o[2],o[3]);
}
export interface Face{m:number;c?:RGB;ao?:number}
/** box faces: one surface for all, or six (-x,+x,-y,+y,-z,+z); null leaves a face out */
export function box(x0,y0,z0,x1,y1,z1,f:Face|(Face|null)[],col=true,surf=0){
  if(x1<=x0||y1<=y0||z1<=z0)return;const own=base.y==null;if(own)base.y=y0;const b=at((x0+x1)/2,(z0+z1)/2,!col),F=Array.isArray(f)?f:[f,f,f,f,f,f];
  const Q=[[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]];
  for(let i=0;i<6;i++){const q=F[i];if(q)quad(b,Q[i],q.m,q.c||W,q.ao??1)}
  if(own)base.y=null;if(col)solid(x0,y0,z0,x1,y1,z1,0,surf||(Array.isArray(f)?(f.find(q=>q)?.m??0):f.m));
}
const n3=new THREE.Vector3(),p3=new THREE.Vector3();
/** any three.js shape, placed by a matrix */
export function shape(g:THREE.BufferGeometry,M:THREE.Matrix4,m:number,c:RGB=W,ao=1,flat=false){
  const h=g.index?g.toNonIndexed():g,P=h.attributes.position,Nn=h.attributes.normal,cx=M.elements[12],cz=M.elements[14],b=at(cx,cz,flat),nm=new THREE.Matrix3().getNormalMatrix(M),k=1/SC[m];b.hb=M.elements[13]-1;
  // each triangle picks one side to lay the texture from, so nothing smears
  for(let i=0;i<P.count;i+=3){const q=[0,1,2].map(j=>new THREE.Vector3().fromBufferAttribute(P,i+j).applyMatrix4(M));const f=n3.subVectors(q[1],q[0]).cross(p3.subVectors(q[2],q[0]));const X=Math.abs(f.x),Y=Math.abs(f.y),Z=Math.abs(f.z);const ax=Y>X&&Y>Z?1:X>Z?0:2;
    for(let j=0;j<3;j++){const p=q[j];const n=new THREE.Vector3().fromBufferAttribute(Nn,i+j).applyMatrix3(nm).normalize();b.i.push(pv(b,p.x,p.y,p.z,n.x,n.y,n.z,(ax==0?p.z:p.x)*k,(ax==1?p.z:-p.y)*k,c,ao,m))}}
}
/** soft random patches in four channels: one cheap lookup instead of several big ones */
let NZ:THREE.DataTexture;export function noiseTex(){if(NZ)return NZ;const S=256,d=new Uint8Array(S*S*4);for(let ch=0;ch<4;ch++){let s0=ch*7919+13;const rnd=()=>(s0=(s0*16807)%2147483647)/2147483647;const v=new Float32Array(S*S);let am=1,to=0;for(const n of[4,8,16,32,64]){const g=Array.from({length:n*n},rnd);to+=am;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=x/S*n,w=y/S*n,i=u|0,j=w|0;let a=u-i,b=w-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const q=(p:number,r:number)=>g[(r%n)*n+p%n];v[y*S+x]+=am*((q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b)}am*=.62}for(let i=0;i<S*S;i++)d[i*4+ch]=Math.max(0,Math.min(255,((v[i]/to-.5)*1.7+.5)*255))}
  NZ=new THREE.DataTexture(d,S,S,THREE.RGBAFormat);NZ.wrapS=NZ.wrapT=THREE.RepeatWrapping;NZ.generateMipmaps=true;NZ.minFilter=THREE.LinearMipmapLinearFilter;NZ.magFilter=THREE.LinearFilter;NZ.needsUpdate=true;return NZ}
export let ALT=true,LO=false;/** ALT: second reading of walls and ground; LO: the light picture for phones and small computers */export const setAlt=(v:boolean,lo=false)=>{ALT=v;LO=lo};export const matte=<T extends THREE.Material>(m:T)=>{(m as any).defines={...(m as any).defines,MATTE:''};return m};let ANI=4;export const setAniso=(v:number)=>{ANI=v};
export let surfC:THREE.DataArrayTexture,surfN:THREE.DataArrayTexture;
export async function loadSurfaces(sc=512,sn=512){
  const mk=async(n:string,D:number,srgb:boolean)=>{const t=await tex(n),im=t.image as HTMLImageElement,W=im.width/4,c=document.createElement('canvas');c.width=c.height=D;const x=c.getContext('2d',{willReadFrequently:true})!;const out=new Uint8Array(D*D*4*16);for(let i=0;i<16;i++){x.drawImage(im,(i%4)*W,(i>>2)*W,W,W,0,0,D,D);out.set(x.getImageData(0,0,D,D).data,i*D*D*4)}
    const a=new THREE.DataArrayTexture(out,D,D,16);a.format=THREE.RGBAFormat;a.wrapS=a.wrapT=THREE.RepeatWrapping;a.minFilter=THREE.LinearMipmapLinearFilter;a.magFilter=THREE.LinearFilter;a.generateMipmaps=true;a.anisotropy=srgb?ANI:Math.max(1,ANI>>1);if(srgb)a.colorSpace=THREE.SRGBColorSpace;a.needsUpdate=true;t.dispose();(t as any).image=null;c.width=c.height=0;(a as any).onUpdate=()=>{(a.image as any).data=null;(a as any).onUpdate=null};return a};
  [surfC,surfN]=await Promise.all([mk(sc>512?'surf_c2.webp':'surf_c.webp',sc,true),mk(sn>512?'surf_n2.webp':'surf_n.webp',sn,false)]);
}
export const tnFn=`vec3 tnApply(vec3 N,vec3 p,vec2 uv,vec3 m,float fd){vec3 q0=dFdx(p),q1=dFdy(p);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,N),b=cross(N,q0);vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y;float d=max(dot(T,T),dot(B,B));float k=d==0.?0.:fd/sqrt(d);return normalize(T*(m.x*k)+B*(m.y*k)+N*m.z);}`;
/** sky light for the big surfaces, worked out from the direction a surface faces */
export const skyFn=`vec3 skyL(vec3 n){float u=n.y*.5+.5;vec3 c=mix(vec3(.33,.31,.26),vec3(.46,.57,.77),u*u*(3.-2.*u));c+=vec3(.40,.37,.30)*pow(max(dot(n,vec3(.42,.74,-.5253)),0.),1.5)*.55;return c;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
export function worldMaterial(fade=0,dark=false){
  const m=new THREE.MeshStandardMaterial({roughness:1,metalness:0});if(LO)matte(m);
  m.onBeforeCompile=s=>{s.uniforms.sc={value:surfC};s.uniforms.sn={value:surfN};s.uniforms.fd={value:fade};s.uniforms.nz={value:noiseTex()};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 tuv;attribute vec4 tint;attribute float layer,hgt;varying vec2 vT;varying vec4 vTi;varying float vL,vH;varying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvT=tuv;vTi=tint;vL=layer;vH=hgt;vWp=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray sc,sn;uniform sampler2D nz;uniform float fd;varying vec2 vT;varying vec4 vTi;varying float vL,vH;varying vec3 vWp;vec4 wN;'+tnFn+skyFn)
      .replace('#include <map_fragment>',`float vd=length(vViewPosition);${fade?'if(smoothstep(fd*.72,fd,vd)>ign(gl_FragCoord.xy))discard;':''}
        float L=floor(vL+.5);vec4 wc=texture(sc,vec3(vT,L),-.35);wN=texture(sn,vec3(vT,L),-.35);
        vec4 zn=texture2D(nz,vec2(vWp.x*.021+vWp.z*.016,vWp.y*.011+vWp.z*.006-vWp.x*.004));float mac=.72+.36*zn.g,gr=.08+.27*zn.r;
        ${ALT?`{// a second reading, turned and shifted, breaks up the repeat of flaked and stained walls
          vec2 t2=vT*.731+vec2(.37,.61);float q=smoothstep(.40,.60,zn.b);vec4 w2=texture(sc,vec3(t2,L)),n2=texture(sn,vec3(t2,L));float on=step(.5,L)*step(L,1.5)*q;wc=mix(wc,w2,on);wN=mix(wN,n2,on);}`:''}
        if(L==4.){// rust comes in runs and patches of its own size: elsewhere the sheet is read from its clean ribs
          vec2 u4=vec2(.40+mod(vT.x-.40,.1666667),vT.y*.73+.21);vec2 gx=dFdx(vT),gy=dFdy(vT);vec4 c4=textureGrad(sc,vec3(u4,4.),gx,gy),n4=textureGrad(sn,vec3(u4,4.),gx,gy);
          float al=vWp.x+vWp.z;vec4 a4=texture2D(nz,vec2(al*.043,vWp.y*.017+.3)),b4=texture2D(nz,vec2(al*.0113+.5,vWp.y*.006));float low=smoothstep(1.7,.0,vH)*.22;
          float kp=smoothstep(.50,.60,a4.b*.62+b4.r*.42+low-.03);wc=mix(c4,wc,kp);wN=mix(n4,wN,kp);wc.rgb*=.90+.22*a4.g;wc.rgb=mix(wc.rgb,wc.rgb*vec3(.80,.66,.52),smoothstep(.50,.72,texture2D(nz,vec2(al*.31,vWp.y*.02)).r)*.45);}
        diffuseColor.rgb=wc.rgb*(vTi.rgb*1.275)*(.72+.75*gr)*(.8+.22*mac);
        ${LO?'float nd=0.;if(false){':'float nd=1.-smoothstep(4.,17.,vd);if(nd>.01){'}vec4 dt=texture(sn,vec3(vT*5.3+.37,L==13.||L==4.?13.:0.));wN.xy+=(dt.xy-.5)*.5*nd;diffuseColor.rgb*=1.+(dt.x+dt.y-1.)*.4*nd;}
        // splashed dirt and damp low on the walls
        float dl=smoothstep(1.5,-.05,vH+(gr-.2)*3.)*step(-.6,vH);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.52,.47,.38)+vec3(.012,.010,.006),dl*.72);
        ${dark?'diffuseColor.rgb*=vec3(.12,.10,.09);':''}`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=min(1.,wN.b+dl*.2);')
      .replace('#include <normal_fragment_maps>','normal=tnApply(normal,-vViewPosition,vT,normalize(vec3(wN.xy*2.-1.,.86)),faceDirection);')
      .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>\nreflectedLight.directDiffuse*=smoothstep(-.02,.10,dot(normalize(vNormal)*faceDirection,normalize((viewMatrix*vec4(.42,.74,-.5253,0.)).xyz)));{vec3 nw=inverseTransformDirection(normal,viewMatrix);vec3 sl=skyL(nw);reflectedLight.indirectDiffuse+=sl*diffuseColor.rgb;${LO?'':'float fr=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),4.)*(1.-roughnessFactor)*.5;reflectedLight.indirectSpecular+=skyL(reflect(-inverseTransformDirection(normalize(vViewPosition),viewMatrix),nw))*(fr+.04*(1.-roughnessFactor));'}}`)
      .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vTi.a;reflectedLight.indirectSpecular*=vTi.a*vTi.a;');
  };m.customProgramCacheKey=()=>'w'+(ALT?1:0)+(fade?1:0)+(dark?1:0);return m;
}
/** big shapes are always drawn; small ones (window frames, trim) only near the player */
export function* bake(mat:THREE.Material,matS:THREE.Material):Generator<void,{big:THREE.Mesh[];small:THREE.Mesh[]}>{return{big:yield* one(tiles,mat,true),small:yield* one(fine,matS,false)}}
/** once the graphics card has its copy, let go of ours */
export function lean(g:THREE.BufferGeometry){const f=function(this:any){this.array=null};for(const k in g.attributes)(g.attributes[k] as any).onUpload(f);if(g.index)(g.index as any).onUpload(f)}
function* one(L:Buf[],mat:THREE.Material,cast:boolean):Generator<void,THREE.Mesh[]>{const out:THREE.Mesh[]=[];for(let t=0;t<L.length;t++){const b=L[t];if(!b.v)continue;yield;const g=toGeo(b);g.computeBoundingSphere();lean(g);const m=new THREE.Mesh(g,mat);m.castShadow=cast;m.receiveShadow=true;m.matrixAutoUpdate=false;out.push(m);L[t]=new Buf()}return out}
function toGeo(b:Buf){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b.p),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(b.n),4,true));g.setAttribute('tuv',new THREE.BufferAttribute(new Float32Array(b.u),2));g.setAttribute('tint',new THREE.BufferAttribute(new Uint8Array(b.c.map(v=>v>255?255:v)),4,true));g.setAttribute('hgt',new THREE.BufferAttribute(new Float32Array(b.h),1));g.setAttribute('layer',new THREE.BufferAttribute(new Uint8Array(b.m),1));g.setIndex(b.v>65535?new THREE.BufferAttribute(new Uint32Array(b.i),1):new THREE.BufferAttribute(new Uint16Array(b.i),1));g.computeBoundingSphere();g.computeBoundingBox();return g}
