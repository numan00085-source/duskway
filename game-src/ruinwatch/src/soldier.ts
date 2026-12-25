import * as THREE from 'three';
import {pack,tex,geo} from './assets';import {pose as moveOf,EM} from './emotes';
const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion();
const X=new THREE.Vector3(1,0,0),Y=new THREE.Vector3(0,1,0);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
export let lib:any=null;
/** scarf colours a player can choose: dawn red, sea, violet, moss */
export const SCARF=[0xb02430,0x1fa79a,0x7d55d6,0x86a82c,0xe08a1c,0x3a86dc,0xddd6c6,0xf0c04a];
const SPN=['Spine','Spine1','Spine2','Neck'];
/** outfits: jacket, trousers, second and third camo colours, webbing, helmet */
const LOOKS:any[]=[null,
  {j:0x5b6148,p:0x4e543f,a:0x3a4030,b:0x757152,w:0x3f4233,h:0x50563f,c:1},{j:0x6d7278,p:0x565b61,a:0x43474d,b:0x7d8288,w:0x2f3236,h:0x5c6167,c:1},{j:0x3d4652,p:0x343b46,a:0,b:0,w:0x24282d,h:0x31363e,c:0},
  {j:0x9a8a68,p:0x857853,a:0x7a6848,b:0xb0a27c,w:0x6c5f45,h:0xa19272,c:1},{j:0x6b6a4e,p:0x57563f,a:0,b:0,w:0x33342a,h:0x47483a,c:0},{j:0x584a3d,p:0x45403a,a:0x342c25,b:0x786856,w:0x2c2926,h:0x3a3632,c:1},{j:0x7e817c,p:0x767a78,a:0x60646a,b:0x9c9f9b,w:0x55585a,h:0xa5a7a2,c:1}];
function weave(){const s=128,d=new Uint8Array(s*s*4);const h=(x,y)=>{const u=x/s*Math.PI*2*16,v=y/s*Math.PI*2*16;const o=Math.sin(u)*Math.sin(v)>0;return(o?Math.abs(Math.cos(u*.5)):Math.abs(Math.cos(v*.5)))+(Math.sin(x*12.9+y*78.2)*.5)*.25};for(let y=0;y<s;y++)for(let x=0;x<s;x++){const a=(h(x+1,y)-h(x-1,y))*.9,b=(h(x,y+1)-h(x,y-1))*.9,l=Math.hypot(a,b,1),k=(y*s+x)*4;d[k]=127.5-a/l*127;d[k+1]=127.5-b/l*127;d[k+2]=h(x,y)*200;d[k+3]=255}const t=new THREE.DataTexture(d,s,s,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t}
const BASE_J=new THREE.Color(0x746a56),BASE_W=new THREE.Color(0x4e4c3c),BASE_H=new THREE.Color(0x807e74);
function outfit(base:THREE.MeshStandardMaterial,k:any,mask:THREE.Texture|null,wv:THREE.Texture,plate=false,scarf=0){const m=base.clone();const C=(h,b)=>{const c=new THREE.Color(h);return new THREE.Vector3(c.r/b.r,c.g/b.g,c.b/b.b)};const one=new THREE.Vector3(1,1,1);const u:any={wv:{value:wv}};if(scarf){const c=new THREE.Color(scarf);u.sf={value:new THREE.Vector3(c.r,c.g,c.b)}}if(mask)u.mk={value:mask};if(k)Object.assign(u,{cj:{value:C(k.j,BASE_J)},cp:{value:C(k.p,BASE_J)},ca:{value:k.c?C(k.a,BASE_J):one},cb:{value:k.c?C(k.b,BASE_J):one},cw:{value:C(k.w,BASE_W)},ch:{value:C(k.h,BASE_H)}});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRe=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vRe;uniform sampler2D wv;${scarf?'uniform vec3 sf;':''}${mask?'uniform sampler2D mk;':''}${k?'uniform vec3 cj,cp,ca,cb,cw,ch;':''}vec4 wvs;float clm;
      float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
     .replace('#include <map_fragment>',`#include <map_fragment>
      vec3 mm=${mask?'texture2D(mk,vMapUv).rgb':'vec3(0.,1.,0.)'};clm=max(mm.r,mm.g);${plate?'{vec4 rm=texture2D(roughnessMap,vRoughnessMapUv);clm=smoothstep(.45,.75,rm.g)*(1.-rm.b);}':''}wvs=texture2D(wv,vMapUv*vec2(46.));
      ${k?`vec3 cc=vRe.y<1.06&&abs(vRe.x)<.32?cp:cj;${k.c?'vec3 q=vRe*vec3(9.,13.,9.);float n1=n3(q)*.65+n3(q*2.3+7.)*.35,n2=n3(q*1.2+31.)*.6+n3(q*2.9+3.)*.4;cc=mix(cc,cb,smoothstep(.56,.585,n2));cc=mix(cc,ca,smoothstep(.55,.575,n1));':''}
      diffuseColor.rgb*=mix(vec3(1.),cc,mm.r)*mix(vec3(1.),cw,mm.g)*mix(vec3(1.),ch,mm.b);`:''}
      ${scarf?'{float q=smoothstep(.30,.20,max(diffuseColor.g,diffuseColor.b)/max(diffuseColor.r,.001))*smoothstep(.012,.035,diffuseColor.r);diffuseColor.rgb=mix(diffuseColor.rgb,sf*diffuseColor.r*3.6,q);}':''}
      diffuseColor.rgb*=1.+clm*(wvs.b-.42)*.42;`)
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      {vec2 w=(wvs.xy*2.-1.)*clm*.55;vec3 a=abs(normal.y)<.9?normalize(cross(normal,vec3(0.,1.,0.))):vec3(1.,0.,0.);normal=normalize(normal+a*w.x+cross(normal,a)*w.y);}`)
     .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      // soft light round the edges, as cloth does
      {float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);reflectedLight.indirectDiffuse+=diffuseColor.rgb*rim*vec3(.55,.60,.68)*.55*(.35+.65*clm);}`)};
  m.customProgramCacheKey=()=>'fit'+(k?1+(k.c||0):0)+(mask?'m':'')+(plate?'p':'')+(scarf?'s':'');return m}
export async function loadSoldier(){
  const[hb,hc,hn,hr,he,s,p,c,n,r,mk,pc,pn,pr]=await Promise.all([pack('hero.bin'),tex('hero_c.webp',true,8),tex('hero_n.webp',false,4),tex('hero_r.webp'),tex('hero_e.webp',true),pack('sol.bin'),pack('pack.bin'),tex('sol_c.webp',true,8),tex('sol_n.webp',false,4),tex('sol_r.webp'),tex('sol_m.webp'),tex('pack_c.webp',true),tex('pack_n.webp'),tex('pack_r.webp')]);
  const hi=geo(s.a,s.h.q,'',true),lo=geo(s.a,s.h.q,'1',true);
  const mat=new THREE.MeshStandardMaterial({map:c,normalMap:n,roughnessMap:r,metalnessMap:r,roughness:1,metalness:1,envMapIntensity:1});
  const mlo=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9});
  const mp=new THREE.MeshStandardMaterial({map:pc,normalMap:pn,roughnessMap:pr,metalnessMap:pr,roughness:1,metalness:1});
  const B=s.h.bones,idx:any={};B.forEach((b,i)=>idx[b.n]=i);
  const wv=weave();const looks=LOOKS.map(k=>{const lo=mlo.clone();if(k){const c=new THREE.Color(k.j).lerp(new THREE.Color(k.p),.4);lo.color.setRGB(c.r/.17,c.g/.145,c.b/.10)}return{hi:outfit(mat,k,mk,wv),lo,bag:outfit(mp,k?{...k,c:0}:null,null,wv)}});
  const hm=outfit(new THREE.MeshStandardMaterial({map:hc,normalMap:hn,roughnessMap:hr,metalnessMap:hr,roughness:1,metalness:1,emissiveMap:he,emissive:0xffffff,emissiveIntensity:.75}),null,null,wv,true);const hero={hi:hm,lo:mlo.clone(),bag:looks[0].bag,geo:geo(hb.a,hb.h.q,'',true),geoLo:geo(hb.a,hb.h.q,'1',true)};
  const heroes=[hero,...SCARF.slice(1).map(c=>{const lo=mlo.clone();return{...hero,hi:outfit(new THREE.MeshStandardMaterial({map:hc,normalMap:hn,roughnessMap:hr,metalnessMap:hr,roughness:1,metalness:1,emissiveMap:he,emissive:0xffffff,emissiveIntensity:.75}),null,null,wv,true,c),lo}})];
  // rest pose of every bone in model space
  const restQ=[],restP=[],inv=[];const root=new THREE.Matrix4().compose(new THREE.Vector3(...(s.h.root.t as [number,number,number])),new THREE.Quaternion(...(s.h.root.q as [number,number,number,number])),new THREE.Vector3(...(s.h.root.s as [number,number,number])));
  const wm=[];B.forEach((b,i)=>{const m=new THREE.Matrix4().compose(new THREE.Vector3(...(b.t as [number,number,number])),new THREE.Quaternion(...(b.q as [number,number,number,number])),new THREE.Vector3(1,1,1));m.premultiply(b.p<0?root:wm[b.p]);wm.push(m);const q=Q(),p=V(),sc=V();m.decompose(p,q,sc);restQ.push(q);restP.push(p);inv.push(m.clone().invert())});
  const clips:any={};for(const k in s.h.clips){const c=s.h.clips[k];clips[k]={d:c.d,k:c.k,q:s.a['a_'+k],h:s.a['h_'+k]}}
  /* for every finger bone the hand it belongs to, -1 for all others */const hand:number[]=[];B.forEach((b,i)=>{const p=b.p;hand.push(p<0?-1:hand[p]>=0?hand[p]:/Hand$/.test(B[p].n)?p:-1)});
  lib={hand,hero,heroes,looks,hi,lo,mat,mlo,mp,pack:geo(p.a,p.h.q),B,idx,restQ,restP,inv,clips,root:s.h.root};return lib;
}
// clip sampling straight into a flat pose
const NB=65;let skip:number[]|null=null;const skm=new THREE.Matrix4();
function sample(c,t,out:Float32Array,w,first,hip:number[]){
  const f=((t%c.d+c.d)%c.d)/c.d*(c.k-1),i=f|0,j=Math.min(c.k-1,i+1),u=f-i,q=c.q;
  for(let b=0;b<NB;b++){if(skip&&skip[b]>=0)continue;const o=b*4,A=(i*NB+b)*4,D=(j*NB+b)*4;let x=q[A]+(q[D]-q[A])*u,y=q[A+1]+(q[D+1]-q[A+1])*u,z=q[A+2]+(q[D+2]-q[A+2])*u,v=q[A+3]+(q[D+3]-q[A+3])*u;const l=w/Math.sqrt(x*x+y*y+z*z+v*v);
    if(first){out[o]=x*l;out[o+1]=y*l;out[o+2]=z*l;out[o+3]=v*l}else{const s=out[o]*x+out[o+1]*y+out[o+2]*z+out[o+3]*v<0?-l:l;out[o]+=x*s;out[o+1]+=y*s;out[o+2]+=z*s;out[o+3]+=v*s}}
  for(let a=0;a<3;a++)hip[a]=(first?0:hip[a])+(c.h[i*3+a]+(c.h[j*3+a]-c.h[i*3+a])*u)*w;
}
const mix2=(a:number,b:number,t:number)=>a+(b-a)*t;
const q1=Q(),q2=Q(),q3=Q(),q4=Q();
const pose=new Float32Array(NB*4),hip=[0,0,0];
// short-lived vectors and turns come from a ring, so a frame makes no garbage
const VR:THREE.Vector3[]=[],QR:THREE.Quaternion[]=[];for(let i=0;i<1024;i++){VR.push(new THREE.Vector3());QR.push(new THREE.Quaternion())}let vi=0,qi=0;
const tv=(x=0,y=0,z=0)=>VR[vi=(vi+1)&1023].set(x,y,z),tq=()=>QR[qi=(qi+1)&1023].set(0,0,0,1);
const Zx=new THREE.Vector3(0,0,1),EU=new THREE.Euler();
export interface Hold{grip:THREE.Vector3;fore:THREE.Vector3;foreUp?:boolean;len:number;stock:number;one?:boolean}
/** falling bodies: joints as points tied together, then the bones are laid along them */
const RJ=['Hips','Spine2','Head','LeftArm','RightArm','LeftForeArm','RightForeArm','LeftHand','RightHand','LeftUpLeg','RightUpLeg','LeftLeg','RightLeg','LeftFoot','RightFoot','HeadTop_End'];
const RL=[[0,1],[1,2],[1,3],[1,4],[3,4],[3,9],[4,10],[0,9],[0,10],[9,10],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14],[1,9],[1,10],[2,3],[2,4],[2,15],[1,15],[3,10],[4,9],[0,3],[0,4]];
/** joints that may not fold closer than this */
const RM=[[1,11,.50,.68],[1,12,.50,.65],[0,13,.58,.78],[0,14,.58,.72],[3,7,.34],[4,8,.34],[11,12,.20],[13,14,.18],[2,0,.455],[7,0,.24],[8,0,.24],[15,9,.55],[15,10,.55],[15,1,.33],[5,6,.36],[5,1,.28],[6,1,.28],[7,1,.24],[8,1,.24]];
/** one running step of one foot: share of the step, ahead of the hip, ankle height, toe pointing down */
const ST=[[.195,-.50,.27,.85],[.32,-.665,.50,1.25],[.43,-.50,.64,1.35],[.55,-.08,.60,1.0],[.66,.28,.47,.45],[.78,.52,.33,0],[.90,.475,.19,-.24],[1,.32,.13,-.10],[1.07,.05,.12,.05]];
const SO=[0,0,0];
/** the path of the foot, rounded off so nothing ever jerks: one table for the sprint, one for the jog */
const NS=96,TB:Float32Array[]=[];
function table(k:number){const raw=new Float32Array(NS*3),o=[0,0,0],r=new Float32Array(NS*3);for(let i=0;i<NS;i++){stride0(i/NS,k?4.3:3.3,k,o);raw.set(o,i*3)}
  const sg=NS*.030,W=Math.ceil(sg*3);for(let i=0;i<NS;i++)for(let a=0;a<3;a++){let s=0,w=0;for(let j=-W;j<=W;j++){const g=Math.exp(-j*j/(2*sg*sg));s+=raw[((i+j+NS)%NS)*3+a]*g;w+=g}r[i*3+a]=s/w}return r}
function stride(u:number,k:number,o:number[]){if(!TB.length)TB.push(table(0),table(1));u=(u-Math.floor(u))*NS;const i=u|0,t=u-i,t2=t*t,t3=t2*t;const w0=-.5*t3+t2-.5*t,w1=1.5*t3-2.5*t2+1,w2=-1.5*t3+2*t2+.5*t,w3=.5*t3-.5*t2;for(let a=0;a<3;a++){const f=(T:Float32Array)=>T[((i+NS-1)%NS)*3+a]*w0+T[(i%NS)*3+a]*w1+T[((i+1)%NS)*3+a]*w2+T[((i+2)%NS)*3+a]*w3;o[a]=lerp(f(TB[0]),f(TB[1]),k)}return o}
function stride0(u:number,cyc:number,k:number,o:number[]){u-=Math.floor(u);const off=.195,f0=.32*lerp(.88,1,k);
  if(u<off){const q=u/off;o[0]=f0-cyc*u;o[1]=lerp(.13,.12,Math.min(1,q*2.5))+Math.max(0,q-.45)**2*.495*lerp(.8,1,k);o[2]=q<.33?lerp(-.10,.05,q/.33):lerp(.05,.85,((q-.33)/.67)**1.5);return o}
  let i=0;while(i<ST.length-2&&u>ST[i+1][0])i++;const A=ST[Math.max(0,i-1)],B=ST[i],C=ST[i+1],D=ST[Math.min(ST.length-1,i+2)],h=C[0]-B[0],t=(u-B[0])/h,t2=t*t,t3=t2*t;const fe=f0-cyc*off;
  for(let a=1;a<4;a++){let mb=(C[a]-A[a])/Math.max(.01,C[0]-A[0]),mc=(D[a]-B[a])/(D[0]-B[0]);if(i==0)mb=a==1?-cyc*.75:a==2?2.6:4.6;o[a-1]=(2*t3-3*t2+1)*B[a]+(t3-2*t2+t)*h*mb+(3*t2-2*t3)*C[a]+(t3-t2)*h*mc}
  // meet the end of the push exactly, and swing lower when only jogging
  const w=1-clamp((u-off)/.16,0,1),l=lerp(.70,1,k);o[0]=o[0]*lerp(.88,1,k)+(fe+.50*lerp(.88,1,k))*w;o[1]=.13+(o[1]-.13)*lerp(l,lerp(.8,1,k),w);o[2]*=lerp(.85,1,k);return o}
/** one ready answer for every soldier: working it out per body froze the picture each time a new one came into view */
const BSP=new THREE.Sphere(new THREE.Vector3(0,1,0),2);
export class Soldier{
  g=new THREE.Group();bones:THREE.Bone[]=[];mesh:THREE.SkinnedMesh;far:THREE.SkinnedMesh;bag:THREE.Mesh;gun=new THREE.Group();hold:Hold=null;holder:THREE.Group;
  // what the soldier is doing, set by the game
  speed=0;dir=0;crouch=0;air=0;pitch=0;aim=0;fall=0;chute=0;swim=0;sit=0;reload=0;recoil=0;throwT=0;heal=0;dive=0;bank=0;turnV=0;hurt=0;hurtX=0;land=0;
  /** which move is being shown, how long it has run and how far it has taken over the body */
  em=0;emT=0;emW=0;wheel=true;ride=0;
  sy=0;ph=0;t=Math.random()*9;hy=0;c=0;ai=0;arm=0;near=true;rag:any=null;gl=[0,0];gd=0;sprint=0;floor:((x:number,z:number,y:number)=>number)|null=null;swX=0;swY=0;
  constructor(look?:any){
    const L=lib,R=new THREE.Group();R.position.set(...(L.root.t as [number,number,number]));R.quaternion.set(...(L.root.q as [number,number,number,number]));R.scale.set(...(L.root.s as [number,number,number]));this.holder=R;R.parent=this.g;
    // the bones hang below the soldier, but the renderer never walks through them: it only sees the few things it can draw
    const g=this.g;g.updateMatrixWorld=()=>{g.updateMatrix();const p=g.parent;p?g.matrixWorld.multiplyMatrices(p.matrixWorld,g.matrix):g.matrixWorld.copy(g.matrix);g.matrixWorldNeedsUpdate=false;R.updateMatrix();R.matrixWorld.multiplyMatrices(g.matrixWorld,R.matrix);this.flat();this.hung()};
    L.B.forEach((b,i)=>{const o=new THREE.Bone();o.name=b.n;o.position.set(b.t[0],b.t[1],b.t[2]);o.quaternion.set(b.q[0],b.q[1],b.q[2],b.q[3]);(b.p<0?R:this.bones[b.p]).add(o);this.bones.push(o)});
    const sk=new THREE.Skeleton(this.bones,L.inv);const hd=L.hand as number[];sk.update=()=>{if(!this.moved&&sk.boneTexture)return;this.moved=false;const FM=sk.boneMatrices as Float32Array;const n=!this.near;for(let i=0;i<NB;i++){const h=hd[i];if(n&&h>=0)FM.copyWithin(i*16,h*16,h*16+16);else{skm.multiplyMatrices(this.bones[i].matrixWorld,L.inv[i]);skm.toArray(FM,i*16)}}if(sk.boneTexture)sk.boneTexture.needsUpdate=true};const M=look||L.looks?.[0]||{hi:L.mat,lo:L.mlo};
    this.mesh=new THREE.SkinnedMesh(M.geo||L.hi,M.hi);this.far=new THREE.SkinnedMesh(M.geoLo||L.lo,M.lo);
    for(const x of[this.mesh,this.far]){x.bind(sk,new THREE.Matrix4());x.receiveShadow=true;x.frustumCulled=false;x.boundingSphere=BSP;this.g.add(x)}
    this.far.visible=false;this.bag=new THREE.Mesh(L.pack,M.bag||L.mp);this.bag.matrixAutoUpdate=false;this.bag.matrix.copy(L.inv[L.idx.Spine2]);this.bag.visible=false;this.hang(this.bag);
    this.g.add(this.gun);
  }
  /** moved = the skin has to follow the bones again; fresh = posed in this very picture; rest = a body that has come to lie still */
  moved=true;fresh=false;rest=false;rested=false;
  /** place every bone, parents first. From afar the fingers are left out and simply go with the hand */
  flat(){const B=this.bones,hd=lib.hand,n=!this.near;for(let i=0;i<NB;i++){if(n&&hd[i]>=0)continue;const b=B[i];b.updateMatrix();b.matrixWorld.multiplyMatrices(b.parent!.matrixWorld,b.matrix);b.matrixWorldNeedsUpdate=false}}
  /** everything that rides on the bones takes over their place */
  hung(){const c=this.g.children;for(let i=0;i<c.length;i++)c[i].updateMatrixWorld(true);this.moved=true}
  hang(m:THREE.Mesh){m.parent=this.b('Spine2');this.g.children.push(m)}
  unhang(m:THREE.Mesh){const i=this.g.children.indexOf(m);if(i>=0)this.g.children.splice(i,1);m.parent=null}
  b(n){return this.bones[lib.idx[n]]}
  /** turn a bone about an axis given in the soldier's own frame */
  turn(b:THREE.Object3D,axis:THREE.Vector3,an){if(Math.abs(an)<1e-4)return;b.parent.getWorldQuaternion(q1);this.g.getWorldQuaternion(q2);q1.premultiply(q2.invert());q3.setFromAxisAngle(axis,an);q4.copy(q1).invert().multiply(q3).multiply(q1);b.quaternion.premultiply(q4);b.updateWorldMatrix(false,false)}
  lay(bone:THREE.Object3D,from:THREE.Vector3,to:THREE.Vector3){q1.setFromUnitVectors(from.normalize(),to.normalize());bone.getWorldQuaternion(q2);q2.premultiply(q1);bone.parent.getWorldQuaternion(q3);bone.quaternion.copy(q3.invert().multiply(q2));bone.updateWorldMatrix(false,false)}
  ik(an,bn,cn,T:THREE.Vector3,pole:THREE.Vector3,wq?:THREE.Quaternion,w=1){
    const A=this.b(an),B=this.b(bn),C=this.b(cn);A.updateWorldMatrix(true,false);B.updateWorldMatrix(false,false);C.updateWorldMatrix(false,false);
    const pa=tv().setFromMatrixPosition(A.matrixWorld),pb=tv().setFromMatrixPosition(B.matrixWorld),pc=tv().setFromMatrixPosition(C.matrixWorld);
    const l1=pa.distanceTo(pb),l2=pb.distanceTo(pc);const d=tv().copy(pc).lerp(T,w).sub(pa);let l=clamp(d.length(),.08,(l1+l2)*1.2);{const m=l1+l2,q=l/m;if(an.endsWith('UpLeg')){if(q>.91)l=m*(.91+.085*(1-Math.exp(-(q-.91)/.085)))}else l=Math.min(l,m*.992)}d.normalize();
    const co=clamp((l1*l1+l*l-l2*l2)/(2*l1*l),-1,1),si=Math.sqrt(1-co*co);const p=tv().copy(pole).addScaledVector(d,-pole.dot(d)).normalize();
    const nb=tv().copy(pa).addScaledVector(d,l1*co).addScaledVector(p,l1*si);
    this.lay(A,tv().copy(pb).sub(pa),tv().copy(nb).sub(pa));B.updateWorldMatrix(false,false);C.updateWorldMatrix(false,false);
    const b2=tv().setFromMatrixPosition(B.matrixWorld),c2=tv().setFromMatrixPosition(C.matrixWorld);this.lay(B,c2.sub(b2),tv().copy(pa).addScaledVector(d,l).sub(b2));C.updateWorldMatrix(false,false);
    if(wq){B.getWorldQuaternion(q3);q1.copy(q3.invert()).multiply(wq);C.quaternion.slerp(q1,w);
      // share the wrist twist with the forearm so the sleeve does not wring
      const r=lib.B[lib.idx[C.name]].q;q1.set(r[0],r[1],r[2],r[3]).invert().premultiply(C.quaternion);const y=q1.y,ww=q1.w,n=Math.hypot(y,ww);if(n>.05){let an2=2*Math.atan2(y,ww);if(an2>Math.PI)an2-=6.28319;if(an2<-Math.PI)an2+=6.28319;an2*=.5;q2.setFromAxisAngle(Y,an2);B.quaternion.multiply(q2);C.quaternion.premultiply(q2.invert());B.updateWorldMatrix(false,false);C.updateWorldMatrix(false,false)}}
  }
  back:THREE.Mesh|null=null;bk='';
  /** the other gun rides on the back, barrel up and leaning a little */
  setBack(k:string,m:THREE.Mesh|null,bag:boolean){if(k==this.bk)return;this.bk=k;if(this.back){this.unhang(this.back);this.back=null}if(!m)return;const T=new THREE.Matrix4().compose(new THREE.Vector3(.035,1.30,bag?.455:.262),new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2-.10,0,0)).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),.42)),new THREE.Vector3(1,1,1));m.matrixAutoUpdate=false;m.matrix.copy(lib.inv[lib.idx.Spine2]).multiply(T);this.hang(m);this.back=m;m.updateMatrixWorld(true)}
  setGun(m:THREE.Object3D|null,h:Hold|null){this.gun.clear();if(m)this.gun.add(m);this.hold=h}
  lod(far:boolean,shade=true){this.mesh.visible=!far;this.far.visible=far||shade;this.far.layers.mask=(far?1:0)|(shade?2:0);this.near=!far;const m=this.gun.children[0];if(m)m.layers.mask=1|(shade?2:0)}
  update(dt:number){
    if(this.rag){this.ragStep(dt);return}
    const L=lib,C=L.clips,B=this.bones;this.t+=dt;const k=1-Math.exp(-dt*10);
    this.c+=(Math.max(this.crouch,this.land)-this.c)*k;this.ai+=((this.hold?this.aim:0)-this.ai)*(1-Math.exp(-dt*13));this.arm+=((this.hold?1:0)-this.arm)*k;this.hurt*=Math.exp(-dt*7);
    const sp=this.speed,fw=Math.cos(this.dir),back=fw<-.30;let yaw=back?this.dir-Math.PI*Math.sign(this.dir||1):this.dir;if(sp<.25)yaw=0;this.hy+=(clamp(yaw,-1,1)-this.hy)*(1-Math.exp(-dt*9));const rem=sp>.25?clamp(yaw-this.hy,-.75,.75):0;
    // walk and run are blended by ground speed; both share one step, matched to the ground
    const wr=clamp((sp-2.9)/(4.2-2.9),0,1),wi=clamp(sp/.8,0,1);const cyc=lerp(2.05,3.3+clamp((sp-4.5)/2,0,1),wr);this.ph+=dt*sp/cyc*(back?-1:1);this.sprint+=(clamp((sp-5.3)/.8,0,1)-this.sprint)*k;
    skip=this.near?null:L.hand;sample(C.Idle,this.t,pose,1-wi,true,hip);if(wi>0){if(wr<1)sample(C.Walk,this.ph*C.Walk.d,pose,wi*(1-wr),false,hip);if(wr>0)sample(C.Run,this.ph*C.Run.d,pose,wi*wr,false,hip)}
    const sky=Math.max(this.fall,this.chute),rest=clamp(Math.max(sky,this.air*.55,this.swim),0,1);
    for(let i=0;i<NB;i++){if(skip&&skip[i]>=0)continue;const o=i*4;B[i].quaternion.set(pose[o],pose[o+1],pose[o+2],pose[o+3]).normalize();if(rest>.01){const r=L.B[i].q;q1.set(r[0],r[1],r[2],r[3]);B[i].quaternion.slerp(q1,i==0?sky:rest)}}
    // our own run: the back comes from the clip only a little, the rest is built below
    const own=this.near?wr*(1-rest)*(1-clamp(this.c*1.4,0,1)):0,kr=this.sprint,ul=this.ph-.36;this.sy=0;if(own>0)for(const n of SPN){const i=L.idx[n],r=L.B[i].q;q1.set(r[0],r[1],r[2],r[3]);B[i].quaternion.slerp(q1,own*.9)}
    const r0=L.B[0].t;B[0].position.set(lerp(hip[0],r0[0],sky),lerp(hip[1],r0[1],sky),lerp(hip[2],r0[2],sky));
    const g=this.g;g.updateMatrixWorld(true);const H=this.b('Hips');
    const mq=g.getWorldQuaternion(tq()),mp=g.getWorldPosition(tv());
    const toW=(x,y,z)=>tv(x,y,z).applyQuaternion(mq).add(mp),dW=(x,y,z)=>tv(x,y,z).applyQuaternion(mq);const hs=lib.root.s[0];
    const shift=(x,y,z)=>{const v=tv(x,y,z);q1.copy(this.holder.quaternion).invert();v.applyQuaternion(q1).multiplyScalar(1/hs);H.position.add(v);H.updateMatrixWorld(true)};
    if(sky>.01||this.swim>.01){this.skyPose(dW,shift);this.flat();return}
    this.turn(H,Y,-this.hy);
    if(own>0){const w=6.28319,a=-lerp(.10,.15,kr)*Math.cos(w*(ul-.93)),ro=.055*Math.sin(w*(ul-.10));this.sy=-a*lerp(1.0,1.25,kr)*own;const ff=back?-.4:1;
      const hq=tq().copy(mq).multiply(q1.setFromEuler(EU.set(-lerp(.05,.13,kr)*ff,-this.hy+a,ro,'YXZ'))).multiply(lib.restQ[0]);H.parent.getWorldQuaternion(q3);q1.copy(q3.invert()).multiply(hq);H.quaternion.slerp(q1,own);
      const hw=tv().setFromMatrixPosition(H.matrixWorld),y=lerp(.980,.965,kr)+lerp(.020,.027,kr)*Math.cos(2*w*(ul-.352));shift(-(tv().copy(hw).sub(mp).applyQuaternion(q2.copy(mq).invert()).x)*own+Math.sin(w*(ul-.1))*-.018*own,(y-(hw.y-mp.y))*own,0)}
    if(this.near&&this.air<.5&&this.sit<.01){// put the feet on the ground, step in the direction of travel
      const F=['Left','Right'].map(s=>tv().setFromMatrixPosition(this.b(s+'Foot').matrixWorld)),PT=[0,0];if(own>0)F.forEach((f,i)=>{stride(ul+i*.5,kr,SO);const x=(i?1:-1)*lerp(.085,.055,kr),cy=Math.cos(this.hy),sy=Math.sin(this.hy),hz=.0;const kl=back?.55:1,fz=SO[0];PT[i]=SO[2]*(back?.4:1);f.lerp(toW(x*cy+sy*fz,.13+(SO[1]-.13)*kl,x*sy-cy*fz+hz),own)});const hc=tv().setFromMatrixPosition(H.matrixWorld);const cr=Math.cos(-rem),sr=Math.sin(-rem);let low=0;
      F.forEach((f,i)=>{if(Math.abs(rem)>.02){const x=f.x-hc.x,z=f.z-hc.z;f.x=hc.x+x*cr+z*sr;f.z=hc.z-x*sr+z*cr}let d=0;if(this.floor){d=clamp(this.floor(f.x,f.z,mp.y+.55)-mp.y,-.42,.42)}this.gl[i]+=(d-this.gl[i])*(1-Math.exp(-dt*14));low=Math.min(low,this.gl[i])});this.gd+=(low-this.gd)*(1-Math.exp(-dt*12));
      const drop=this.c*(sp>.3?.28:.40)*(this.land>this.crouch?.8:1)-this.gd*(sp>3?.5:1);shift(0,-drop,.05*this.c);if(this.c>.01)this.turn(H,X,-.34*this.c);H.updateMatrixWorld(true);
      const fwd=dW(Math.sin(this.hy+rem),0,-Math.cos(this.hy+rem));
      ['Left','Right'].forEach((s,i)=>{const f=F[i];if(sp<.4)f.add(dW(i?.10:-.04,i?.02:0,i?.20:-.16).multiplyScalar(this.c));f.y+=this.gl[i];f.y=Math.max(f.y,mp.y+this.gl[i]+.105);const ft=this.b(s+'Foot');const fq=ft.getWorldQuaternion(tq());if(own>0)fq.slerp(tq().copy(mq).multiply(q1.setFromEuler(EU.set(-PT[i],-this.hy,0,'YXZ'))).multiply(lib.restQ[lib.idx[s+'Foot']]),own);if(Math.abs(rem)>.02)fq.premultiply(q1.setFromAxisAngle(Y,-rem));this.ik(s+'UpLeg',s+'Leg',s+'Foot',f,tv().copy(fwd).addScaledVector(dW(1,0,0),i?.16+.2*this.c:-.16-.2*this.c));
        ft.parent.getWorldQuaternion(q3);ft.quaternion.copy(q3.invert().multiply(fq));ft.updateWorldMatrix(false,false);if(sp<.4&&i&&this.c>.05)this.turn(ft,X,-.5*this.c);if(this.land>.01){}});
    }else if(this.c>.01){shift(0,-this.c*.36,0);['Left','Right'].forEach((s,i)=>{this.turn(this.b(s+'UpLeg'),X,(.95+(i?-.2:.2))*this.c);this.turn(this.b(s+'Leg'),X,-1.75*this.c)})}
    if(this.air>.01){const u=this.air;['Left','Right'].forEach((s,i)=>{this.turn(this.b(s+'UpLeg'),X,(i?.95:.35)*u);this.turn(this.b(s+'Leg'),X,-(i?1.25:.75)*u);this.turn(this.b(s+'Foot'),X,-.35*u)})}
    if(this.sit>.01&&this.ride){// astride a motorbike: leaned to the bars, knees by the tank, boots on the pegs
      const dr=this.wheel;this.turn(H,X,(dr?-.30:-.08)*this.sit);H.updateMatrixWorld(true);['Left','Right'].forEach((s,i)=>{const k=i?1:-1;this.ik(s+'UpLeg',s+'Leg',s+'Foot',toW(k*.215,.385,dr?-.10:.02),dW(k*.42,.35,-1),undefined,this.sit);this.ik(s+'Arm',s+'ForeArm',s+'Hand',dr?toW(k*.335,1.075,-.47):toW(k*.17,1.02,-.30),dW(k*1,-.35,.25),undefined,1);this.curl(s,1.25)})}
    else if(this.sit>.01){['Left','Right'].forEach((s,i)=>{this.turn(this.b(s+'UpLeg'),X,1.45*this.sit);this.turn(this.b(s+'Leg'),X,-1.25*this.sit)});for(const s of['Left','Right'])this.ik(s+'Arm',s+'ForeArm',s+'Hand',this.wheel?toW(s=='Left'?-.17:.17,1.28,-.62):toW(s=='Left'?-.16:.16,1.16,-.44),dW(s=='Left'?-1:1,-.7,0),undefined,1);['Left','Right'].forEach(s=>this.curl(s,1.1))}
    // spine: undo the hip turn, lean into the run, share the look up or down
    const lean=(.25*this.sprint+.10*wr)*(1-this.ai*.8)*(fw>.3?1:0),pit=this.pitch*(this.hold?.9:.4);const br=Math.sin(this.t*1.9)*.008;
    ['Spine','Spine1','Spine2'].forEach(n=>{const s=this.b(n);s.updateWorldMatrix(true,false);this.turn(s,Y,(this.hy+this.sy*1.75)/3);this.turn(s,X,(pit+this.c*.33-lean+br+this.recoil*.045*(this.ai+.3)-this.hurt*.22)/3);if(this.hurt>.01)this.turn(s,Zx,this.hurtX*this.hurt*.16)});
    const Hd=this.b('Head');Hd.parent.updateWorldMatrix(true,false);
    {const tq0=tq().copy(mq).multiply(q1.setFromAxisAngle(X,this.pitch*.85-this.hurt*.3));if(this.hold)tq0.multiply(q1.setFromAxisAngle(Zx,-.17*this.ai));tq0.multiply(lib.restQ[lib.idx.Head]);Hd.parent.getWorldQuaternion(q3);Hd.quaternion.copy(q3.invert().multiply(tq0));Hd.updateWorldMatrix(false,true)}
    if(this.sit<.01){if(this.hold)this.carry(dt,mq,dW);else if(sp<.6){// empty hands hang easy
        const a=1-wi;['Left','Right'].forEach((s,i)=>{const k=i?1:-1;const sh=tv().setFromMatrixPosition(this.b(s+'Arm').matrixWorld);this.ik(s+'Arm',s+'ForeArm',s+'Hand',sh.add(dW(k*.10,-.485+Math.sin(this.t*1.9)*.006,-.10)),dW(k*.5,-.1,1),undefined,a*.9);this.curl(s,.45)})}else['Left','Right'].forEach((s,i)=>{if(own>0){// bare arms pump against the legs, elbows bent
        const k=i?1:-1,q=.5-.5*Math.cos(6.28319*(ul+i*.5-.90)),am=lerp(.72,1,kr);const sh=tv().setFromMatrixPosition(this.b(s+'Arm').matrixWorld);const e=q*q*(3-2*q);this.ik(s+'Arm',s+'ForeArm',s+'Hand',sh.add(dW(k*lerp(.13,-.05,e),lerp(-.29,-.17+.09*am,e),lerp(.17*am,-.33*am,e))),dW(k*.45,-.35,1).normalize(),undefined,own)}this.curl(s,.95)})}
    if(this.throwT>0){const u=1-this.throwT/.55,a=u<.45?ssm(u/.45):1-ssm((u-.45)/.55);const sh=tv().setFromMatrixPosition(this.b('RightArm').matrixWorld);this.ik('RightArm','RightForeArm','RightHand',sh.add(dW(.14+.1*a,u<.45?.34*a:.05+.3*a,u<.45?.2*a:-.52+.2*a)),dW(1,-.2,.4),undefined,Math.min(1,a*2+.2))}
    if(this.em||this.emW>.002)this.emote(dt,mq,mp);
    this.flat();
  }
  /** lay one of the moves over the standing pose */
  emK=0;
  emote(dt:number,mq:THREE.Quaternion,mp:THREE.Vector3){if(this.em){if(this.em!=this.emK){this.emK=this.em}}this.emW+=((this.em?1:0)-this.emW)*(1-Math.exp(-dt*(this.em?14:11)));if(!this.em&&this.emW<.01){this.emW=0;return}const w=this.emW,p=moveOf(this.emK,this.emT),L=lib;
    const g=this.g,H=this.b('Hips'),hs=L.root.s[0],inv=tq().copy(mq).invert();const D=(a:number[],q=mq)=>tv(a[0],a[1],a[2]).applyQuaternion(q);
    // hips
    const hq=tq().setFromEuler(EU.set(p.rx,p.ry,p.rz,'YXZ')),wh=tq().copy(mq).multiply(hq);H.parent!.getWorldQuaternion(q3);q1.copy(q3.invert()).multiply(q2.copy(wh).multiply(L.restQ[0]));H.quaternion.slerp(q1,w);
    const now=tv().setFromMatrixPosition(H.matrixWorld).sub(mp).applyQuaternion(inv),to=tv(p.hx,1.04+p.hy,p.hz).sub(now).multiplyScalar(w);q1.copy(this.holder.quaternion).invert();H.position.add(to.applyQuaternion(q1).multiplyScalar(1/hs));H.updateMatrixWorld(true);
    // back and head
    const yaw=tq().setFromAxisAngle(Y,p.ry);for(const n of['Spine','Spine1','Spine2']){const s=this.b(n);s.updateWorldMatrix(true,false);const ax=(v:THREE.Vector3,a:number)=>{if(Math.abs(a)>.001)this.turn(s,tv().copy(v).applyQuaternion(hq),a*w/3)};ax(Y,p.cy);ax(X,p.cx);ax(Zx,p.cz)}
    {const h=this.b('Head');h.parent!.updateWorldMatrix(true,false);const t=tq().copy(p.tuck||Math.abs(p.rx)>1?wh:tq().copy(mq).multiply(yaw)).multiply(q1.setFromEuler(EU.set(p.nx,p.ny,p.nz,'YXZ'))).multiply(L.restQ[L.idx.Head]);h.parent!.getWorldQuaternion(q3);h.quaternion.slerp(q3.invert().multiply(t),w);h.updateWorldMatrix(false,true)}
    // feet
    const by=tq().copy(mq).multiply(yaw);for(const s of['Left','Right']){const f=s=='Left'?p.FL:p.FR,to=s=='Left'?p.tl:p.tr;let T;if(p.tuck)T=tv(f[0],f[1],f[2]).applyQuaternion(wh).add(tv().setFromMatrixPosition(H.matrixWorld));else{T=tv(f[0],f[1],f[2]).applyQuaternion(by).add(mp);if(this.floor)T.y+=clamp(this.floor(T.x,T.z,mp.y+.55)-mp.y,-.35,.35)}
      const ft=this.b(s+'Foot');ft.updateWorldMatrix(true,false);const fq=ft.getWorldQuaternion(tq());fq.slerp(tq().copy(p.tuck?wh:by).multiply(q1.setFromEuler(EU.set(-to,s=='Left'?.10:-.14,0,'YXZ'))).multiply(L.restQ[L.idx[s+'Foot']]),w);this.ik(s+'UpLeg',s+'Leg',s+'Foot',T,tv(s=='Left'?-.18:.18,0,-1).applyQuaternion(p.tuck?wh:by),undefined,w);ft.parent!.getWorldQuaternion(q3);ft.quaternion.copy(q3.invert().multiply(fq));ft.updateWorldMatrix(false,false)}
    // hands
    const hb=p.tuck?wh:by;for(const s of['Left','Right']){const l=s=='Left',h=l?p.L:p.R,f=l?p.lf:p.rf,bk=l?p.lb:p.rb;const T=p.ab?tv(h[0],h[1],h[2]).applyQuaternion(by).add(mp):tv(h[0],h[1],h[2]).applyQuaternion(hb).add(tv().setFromMatrixPosition(this.b(s+'Arm').matrixWorld));let q;if(f){const F=tv(f[0],f[1],f[2]).normalize();if(l)F.negate();q=tq().copy(hb).multiply(basis(F,tv(bk[0],bk[1],bk[2]))).multiply(L.restQ[L.idx[s+'Hand']])}this.ik(s+'Arm',s+'ForeArm',s+'Hand',T,D(l?p.lp:p.rp,hb).normalize(),q,w);this.curl(s,mix2(.45,l?p.lc:p.rc,w))}}
  /** close the fingers: every joint folds toward the palm, whatever way its own axes point */
  curl(s:string,a:number,trig=0){if(!this.near)return;const k=s=='Left'?1:-1;const bend=(n:string,ax:THREE.Vector3,an:number)=>{const i=lib.idx[n],r=lib.B[i].q;const l=tv().copy(ax).applyQuaternion(q2.copy(lib.restQ[i]).invert());q1.setFromAxisAngle(l,an);this.bones[i].quaternion.set(r[0],r[1],r[2],r[3]).multiply(q1)};
    for(const f of['Index','Middle','Ring','Pinky'])for(let i=1;i<=3;i++)bend(s+'Hand'+f+i,Zx,k*(f=='Index'&&trig?a*(i==1?.35:.62):a)*(i==1?.85:i==2?1.05:.8));
    for(const i of[1,2])bend(s+'HandThumb'+i,tv(0,.86,k*.5*0+k*.5),k*a*(i==1?.12:.42))}
  /** hold the gun: the gun is placed first, then both hands are brought to it */
  carry(dt,mq,dW){
    const h=this.hold,G=this.gun,ch=this.b('Spine2');ch.updateWorldMatrix(true,false);
    const sh=tv().setFromMatrixPosition(this.b('RightArm').matrixWorld);G.parent.worldToLocal(sh);const hd=tv().setFromMatrixPosition(this.b('Head').matrixWorld);G.parent.worldToLocal(hd);
    const run=this.sprint*(1-this.ai);const rl=this.reload>0?Math.sin(Math.min(1,this.reload)*Math.PI):0;const A=ssm(this.ai);
    // aimed: stock in the shoulder, sights near the eye.  ready: across the chest, muzzle low
    const ap=tv(sh.x-.075+(h.one?-.09:0),hd.y+.068-(h.one?.02:0),sh.z-.02),aq=tq().setFromAxisAngle(X,this.pitch);
    const lp=tv(sh.x-.02,sh.y-.15,sh.z-.10),lq=tq().setFromEuler(EU.set(-.40+this.pitch*.35,.55,.10,'YXZ'));
    if(run>0){lp.lerp(tv(sh.x-.035,sh.y-.235,sh.z-.17),run);lq.slerp(q1.setFromEuler(EU.set(-.20,1.12,.16,'YXZ')),run)}
    if(h.one){lp.set(sh.x-.12,sh.y-.26,sh.z-.24);lq.setFromEuler(EU.set(-.75,.25,0,'YXZ'))}
    // the gun rides with the steps and lags behind quick turns
    const st=this.ph*12.566,mv=clamp(this.speed/4.5,0,1.2)*(1-A*.75);this.swX+=(clamp(this.turnV*.05,-.16,.16)-this.swX)*(1-Math.exp(-dt*9));
    const p=lp.lerp(ap,A),q=lq.slerp(aq,A);const rn=run*(1-A);p.y+=Math.sin(st)*lerp(.012,.010,rn)*mv+Math.sin(this.t*1.9)*.003;p.x+=Math.cos(st*.5)*.010*mv;q.multiply(q1.setFromEuler(EU.set(Math.sin(st+.6)*lerp(.018,.016,rn)*mv,this.swX*(1-A*.6),Math.cos(st*.5)*lerp(.025,.06,rn)*mv)));if(this.sy){const w=this.sy*(1-A*.7)*1.15,c=Math.cos(w),s=Math.sin(w),x=p.x,z=p.z;p.x=x*c+z*s;p.z=z*c-x*s;q.premultiply(q1.setFromAxisAngle(Y,w))}
    if(rl){p.y-=.05*rl;q.multiply(q1.setFromEuler(EU.set(.20*rl,.16*rl,-.42*rl)))}
    if(this.heal>0){p.y-=.12;q.multiply(q1.setFromEuler(EU.set(-.5,0,0)))}
    const off=tv(0,0,-(h.one?.42:h.stock)*lerp(.72,1,A)+this.recoil*.045).applyQuaternion(q);p.add(off);
    G.position.copy(p);G.quaternion.copy(q).multiply(q1.setFromAxisAngle(X,this.recoil*.038));G.updateMatrixWorld(true);const gq=G.getWorldQuaternion(tq());
    const rt=tv().copy(h.grip);G.localToWorld(rt);this.ik('RightArm','RightForeArm','RightHand',rt,dW(.75,-.75,.25).normalize(),tq().copy(gq).multiply(HR).multiply(lib.restQ[lib.idx.RightHand]));
    const lt=tv().copy(h.fore);if(!h.one)lt.add(tv(-.045,-.008,.045));if(rl)lt.lerp(tv(-.04,-.17-.12*Math.abs(Math.sin(this.reload*9)),lerp(h.fore.z,-.06,.8)),Math.min(1,rl*1.7));G.localToWorld(lt);
    this.ik('LeftArm','LeftForeArm','LeftHand',lt,dW(-.55,-.85,.1).normalize(),tq().copy(gq).multiply(h.one?HL1:HL).multiply(lib.restQ[lib.idx.LeftHand]));this.curl('Right',1.15,1);this.curl('Left',h.one?1.1:.85)}
  /** belly-down fall, then hanging under the canopy. Built from the straight rest pose */
  skyPose(dW,shift){
    const f=this.fall*(1-this.chute),c=this.chute,t=this.t,w=(k,s)=>Math.sin(t*k+s)*.045*(1+this.dive);const H=this.b('Hips'),Zz=Zx;
    for(const[s,k,o]of[['Left',-1,0],['Right',1,2.1]]as any){const A=this.b(s+'Arm'),F=this.b(s+'ForeArm'),U=this.b(s+'UpLeg'),G=this.b(s+'Leg'),T=this.b(s+'Foot');
      if(f>.01){const d=this.dive;this.turn(A,Y,k*(-.25+d*1.1+w(9,o))*f);this.turn(A,Zz,k*(.10-d*.25+w(7,o+1))*f);this.turn(F,Y,k*(1.15-d*1.0+w(11,o))*f);this.turn(U,Zz,k*(.30-d*.2)*f);this.turn(U,X,(-.12+w(6,o)*.6)*f);this.turn(G,X,(-.85+d*.65+w(8,o+2))*f);this.turn(T,X,-.7*f);this.curl(s,.25)}
      if(c>.01){this.turn(U,X,(k>0?.34:.20)*c+Math.sin(t*1.7+o)*.05*c);this.turn(U,Zz,k*.09*c);this.turn(G,X,-(k>0?.55:.32)*c+Math.sin(t*1.7+o+1)*.06*c);this.turn(T,X,-.45*c)}}
    if(this.swim>.01&&f<.01&&c<.01){const u=this.swim,a=t*2.4;for(const[s,k]of[['Left',-1],['Right',1]]as any){this.turn(this.b(s+'Arm'),Y,k*(.9+Math.sin(a)*.55)*u);this.turn(this.b(s+'ForeArm'),Y,k*(.5+Math.cos(a)*.35)*u);this.turn(this.b(s+'UpLeg'),X,Math.sin(a*2+(k>0?3.1:0))*.3*u);this.turn(this.b(s+'Leg'),X,-.35*u)}shift(0,.25*u,0);this.turn(H,X,-1.05*u);const N=this.b('Neck');N.updateWorldMatrix(true,false);this.turn(N,X,.7*u);return}
    if(f>.01){const tl=(1.22+this.dive*.72)*f;this.turn(H,Zz,-this.bank*.5*f);this.turn(H,X,-tl+w(3.1,0)*.8);shift(0,.12*f,0);const N=this.b('Neck');N.updateWorldMatrix(true,false);this.turn(N,X,(.55-this.dive*.3)*f)}
    H.updateMatrixWorld(true);
    if(c>.01)for(const[s,k]of[['Left',-1],['Right',1]]as any){const p=tv().setFromMatrixPosition(this.b(s+'Arm').matrixWorld).add(dW(k*(.11+.03*this.bank*k),.43-.10*Math.max(0,this.bank*k),-.10));this.ik(s+'Arm',s+'ForeArm',s+'Hand',p,dW(k,-.1,.35),undefined,c);this.curl(s,1.25)}}
  /** let go of the pose and fall as a body */
  drop(vx,vy,vz,ix,iy,iz,head:boolean,floor){this.g.updateMatrixWorld(true);const P=RJ.map(n=>new THREE.Vector3().setFromMatrixPosition(this.b(n).matrixWorld));const dt=1/60;const O=P.map((p,i)=>{const up=i==1||i==2||i==3||i==4||i==15?1:.35,h=head?(i==2||i==15?1.5:.35):up;return p.clone().sub(new THREE.Vector3((vx+ix*h)*dt,(vy+iy*h)*dt,(vz+iz*h)*dt))});
    this.rag={P,O,L:RL.map(([a,b])=>P[a].distanceTo(P[b])),t:0,acc:0,floor,w0:this.bones.map(b=>b.quaternion.clone()),h0:null as any,still:0};const H=this.b('Hips');this.rag.hq=H.getWorldQuaternion(new THREE.Quaternion());this.rag.f0=frame(P[0],P[1],P[9],P[10]).clone().invert().multiply(this.rag.hq);const c=this.b('Spine2');this.rag.c0=frame(P[0],P[2],P[3],P[4]).clone().invert().multiply(c.getWorldQuaternion(new THREE.Quaternion()));const inv=(a)=>a.clone().invert(),cw=c.getWorldQuaternion(new THREE.Quaternion());this.rag.sp=['Spine','Spine1'].map(n=>{const w=this.b(n).getWorldQuaternion(new THREE.Quaternion());return[inv(this.rag.hq).multiply(w),inv(cw).multiply(w)]});this.rag.tw=clamp(twist(P),-.5,.5);this.rag.rel=inv(this.rag.hq).multiply(cw);this.gun.visible=false}
  ragStep(dt){const R=this.rag;R.t+=dt;if(R.still>40||R.t>4){this.rest=true;return}R.acc=Math.min(.1,R.acc+dt);const{P,O,L}=R,s=1/60;while(R.acc>=s){R.acc-=s;let mv=0;const dp=.985-.3*clamp((R.t-1.5)/1.5,0,1);for(let i=0;i<P.length;i++){const p=P[i],o=O[i];const vx=(p.x-o.x)*dp,vy=(p.y-o.y)*dp,vz=(p.z-o.z)*dp;o.copy(p);p.x+=vx;p.y+=vy-17*s*s;p.z+=vz;mv=Math.max(mv,Math.abs(vx)+Math.abs(vy)+Math.abs(vz))}
      // a body never ends up sitting: while the chest is above the hips it keeps toppling the way it leans
      const lie=clamp((R.t-.22)/.5,0,1);{const h=R.floor(P[0].x,P[0].z,P[0].y+.45),up=clamp((P[1].y-h-.24)/.3,0,1)*lie;if(up>0){let lx=P[1].x-P[0].x,lz=P[1].z-P[0].z;const kx=(P[11].x+P[12].x+P[13].x+P[14].x)/4-P[0].x,kz=(P[11].z+P[12].z+P[13].z+P[14].z)/4-P[0].z,kl=Math.hypot(kx,kz);if(kl>.12){lx=lx*.6-kx/kl*.25;lz=lz*.6-kz/kl*.25}const l=Math.hypot(lx,lz)||1,a=up*15*s*s;for(const i of[1,2,15,3,4]){P[i].x+=lx/l*a;P[i].z+=lz/l*a}R.still=0}}
      // a spine only twists so far: turn shoulders and hips back toward each other
      {const e0=twist(P)-R.tw,e=Math.atan2(Math.sin(e0),Math.cos(e0)),x=Math.abs(e)>.45?(e-Math.sign(e)*.45)*.42:0;if(x){turnPair(P,3,4,[3,4,5,6,7,8],-x);turnPair(P,9,10,[9,10,11,12,13,14],x)}}
      for(let k=0;k<10;k++){for(let j=0;j<RL.length;j++){const a=P[RL[j][0]],b=P[RL[j][1]];const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,d=Math.hypot(dx,dy,dz)||1e-5;const soft=j>=18&&j<24?.5:1;const u=(d-L[j])/d*.5*soft;a.x+=dx*u;a.y+=dy*u;a.z+=dz*u;b.x-=dx*u;b.y-=dy*u;b.z-=dz*u}
        for(let i=0;i<P.length;i++){const p=P[i],rd=i==0||i==1?.13:i==2||i==15?.11:i>12?.06:.055;const f=R.floor(p.x,p.z,p.y+.45)+rd;if(p.y<f){p.y=f;const o=O[i];o.x+=(p.x-o.x)*.35;o.z+=(p.z-o.z)*.35}}
        // knees and elbows only bend their own way: keep them from passing straight
        for(const[a,b,m0,m1]of RM){const m=m1?m0+(m1-m0)*lie:m0;const p=P[a],q=P[b];const dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,d=Math.hypot(dx,dy,dz)||1e-5;if(d<m){const u=(d-m)/d*.35;p.x+=dx*u;p.y+=dy*u;p.z+=dz*u;q.x-=dx*u;q.y-=dy*u;q.z-=dz*u}}
      }R.still=mv<.006?R.still+1:0}
    this.bones.forEach((b,i)=>b.quaternion.copy(R.w0[i]));const g=this.g;const H=this.b('Hips');g.updateMatrixWorld(true);const hq=frame(P[0],P[1],P[9],P[10]).multiply(R.f0);H.parent.getWorldQuaternion(q3);H.quaternion.copy(q3.invert().multiply(hq));H.position.copy(H.parent.worldToLocal(tv().copy(P[0])));H.updateMatrixWorld(true);
    // the chest may twist against the hips only as far as a spine allows
    const cq=frame(P[0],P[2],P[3],P[4]).multiply(R.c0);{const rs=tq().copy(hq).multiply(R.rel),an=rs.angleTo(cq);if(an>1)cq.copy(rs.slerp(cq,1/an))}
    ['Spine','Spine1'].forEach((n,k)=>{const b=this.b(n),q=tq().copy(hq).multiply(R.sp[k][0]),e=tq().copy(cq).multiply(R.sp[k][1]);q.slerp(e,k?.66:.33);b.parent.getWorldQuaternion(q3);b.quaternion.copy(q3.invert().multiply(q));b.updateMatrixWorld(true)});
    {const b=this.b('Spine2');b.parent.updateWorldMatrix(true,false);b.parent.getWorldQuaternion(q3);b.quaternion.copy(q3.invert().multiply(cq));b.updateMatrixWorld(true)}
    const to=(bone,child,a,b)=>{const B0=this.b(bone),C=this.b(child);B0.updateWorldMatrix(true,false);C.updateWorldMatrix(false,false);const p=tv().setFromMatrixPosition(B0.matrixWorld),c=tv().setFromMatrixPosition(C.matrixWorld);this.lay(B0,c.sub(p),tv().copy(P[b]).sub(p))};
    to('Neck','HeadTop_End',2,15);to('LeftArm','LeftForeArm',3,5);to('LeftForeArm','LeftHand',5,7);to('RightArm','RightForeArm',4,6);to('RightForeArm','RightHand',6,8);to('LeftUpLeg','LeftLeg',9,11);to('LeftLeg','LeftFoot',11,13);to('RightUpLeg','RightLeg',10,12);to('RightLeg','RightFoot',12,14);this.bones[0].updateMatrixWorld(true)}
}
const ax=new THREE.Vector3(),ha=new THREE.Vector3(),sa=new THREE.Vector3(),md=new THREE.Vector3(),tp=new THREE.Vector3();
/** how far the shoulders are turned against the hips, around the spine */
function twist(P:THREE.Vector3[]){ax.copy(P[1]).sub(P[0]).normalize();ha.copy(P[10]).sub(P[9]);ha.addScaledVector(ax,-ha.dot(ax));sa.copy(P[4]).sub(P[3]);sa.addScaledVector(ax,-sa.dot(ax));return Math.atan2(tp.crossVectors(ha,sa).dot(ax),ha.dot(sa))}
function turnPair(P:THREE.Vector3[],a:number,b:number,ids:number[],w:number){md.copy(P[a]).add(P[b]).multiplyScalar(.5);for(const i of ids)P[i].sub(md).applyAxisAngle(ax,i<5||i==9||i==10?w:w*.6).add(md)}
const ssm=(x:number)=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const fm=new THREE.Matrix4();
/** a turn from three directions: up the spine, and left to right */
function frame(a:THREE.Vector3,up:THREE.Vector3,l:THREE.Vector3,r:THREE.Vector3){const y=tv().copy(up).sub(a).normalize(),x=tv().copy(r).sub(l);x.addScaledVector(y,-x.dot(y)).normalize();const z=tv().crossVectors(x,y);fm.makeBasis(x,y,z);return tq().setFromRotationMatrix(fm)}
export const basis=(x:THREE.Vector3,y:THREE.Vector3)=>{const z=V().crossVectors(x,y).normalize();y=V().crossVectors(z,x).normalize();return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z))};
export const HR=basis(new THREE.Vector3(0,-.32,-.95).normalize(),new THREE.Vector3(1,.0,0));
export const HL=basis(new THREE.Vector3(-.62,.0,.78).normalize(),new THREE.Vector3(-.25,-1,0));
export const HL1=basis(new THREE.Vector3(-.35,.2,.9).normalize(),new THREE.Vector3(-1,-.2,0));
