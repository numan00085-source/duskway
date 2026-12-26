// The player's own arms: planted on the sheet metal while crawling, or holding the torch and the scanner.
import*as THREE from'three';
import{U,LIB}from'./mat.js';import{readBin}from'./stage.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const VS=`precision highp float;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position,normal;in vec2 uv;in vec4 bi,bw;uniform mat4 uM[18];out vec3 vP,vN;out vec2 vUv;void main(){mat4 m=uM[int(bi.x)]*bw.x+uM[int(bi.y)]*bw.y+uM[int(bi.z)]*bw.z+uM[int(bi.w)]*bw.w;vec4 p=modelMatrix*m*vec4(position,1.);vP=p.xyz;vN=mat3(modelMatrix)*mat3(m)*normal;vUv=uv;gl_Position=projectionMatrix*viewMatrix*p;}`;
const FS=`precision highp float;in vec3 vP,vN;in vec2 vUv;out vec4 o;uniform sampler2D uC_,uN_;uniform float uFlip;${LIB}
uniform vec3 uAm;uniform vec4 uLi[2];uniform vec3 uLc[2];uniform vec3 cameraPosition;
vec3 bump(vec3 N,vec3 P,vec2 uv,vec2 n){vec3 a=dFdx(P),b=dFdy(P);vec2 s=dFdx(uv),t=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a);vec3 T=p*s.x+q*t.x,B=p*s.y+q*t.y;float d=max(dot(T,T),dot(B,B));if(d<1e-14)return N;float k=inversesqrt(d);return normalize(T*k*n.x+B*k*n.y+N*sqrt(max(.05,1.-dot(n,n))));}
void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<-.25)N=-N;vec4 c=texture(uC_,vUv);vec3 n=texture(uN_,vUv).xyz;N=bump(N,vP,vUv,(n.xy*2.-1.)*.9);float ro=n.z;vec3 al=c.rgb;
vec3 sc=ro<.6?vec3(.7,.25,.15):vec3(.1);vec3 D=uAm*(.65+.35*N.y)+uAmb,S=vec3(0.);
for(int i=0;i<2;i++){if(uLi[i].w<=0.)continue;vec3 L=uLi[i].xyz-vP;float d2=dot(L,L);L/=sqrt(d2);float a=uLi[i].w/max(d2,.04),q=dot(N,L);D+=uLc[i]*a*(sat(q)+sc*smoothstep(-.4,.4,q)*(1.-sat(q))*.35);S+=uLc[i]*a*ggx(N,V,L,ro,.035);}
{vec3 g=uGp-vP;float q=dot(g,g);g/=sqrt(q);D+=uGc*.3*sat(dot(N,g)*.7+.3)/(q+.03);}
vec3 L;float d;float f=torch(vP,L,d);D+=vec3(1.,.95,.86)*(f*sat(dot(N,L))+uFi*.012/(d*d*8.+.25)*(sat(N.y*.5+.5)));
o=vec4(al*D+S,1.);}`;
const POSE={ // curls: [index..pinky per joint], thumb
  flat:{c:[.06,.10,.10],t:[0,.05,.05],sp:.10},torch:{c:[1.05,1.25,.70],t:[.28,.42,.38],sp:-.02,ti:.35},scan:{c:[.10,.42,.95],t:[-.25,.20,.30],sp:.02,ti:-.25},reach:{c:[.18,.30,.22],t:[0,.15,.1],sp:.06},rest:{c:[.45,.55,.35],t:[.1,.2,.2],sp:.02}};
export class Arms{
  static async load(base){const tl=new THREE.TextureLoader,T=(u,s)=>tl.loadAsync(base+u).then(t=>{t.anisotropy=4;t.colorSpace=s?THREE.SRGBColorSpace:THREE.NoColorSpace;return t});const b=await(await fetch(base+'a.bin')).arrayBuffer(),t=await Promise.all([T('h_c.webp',1),T('h_n.webp'),T('s_c.webp',1),T('s_n.webp')]);return new Arms(readBin(b),t)}
  constructor({m,o,b},tx){this.J=m.j.map(p=>V(...p).multiplyScalar(.1));this.T=m.t.map(p=>V(...p).multiplyScalar(.1));this.par=m.par;this.g=new THREE.Group;const J=this.J;
    const d=J[9].clone().sub(J[2]).normalize(),k=J[6].clone().sub(J[15]).normalize(),pn=d.clone().cross(k).normalize(),side=d.clone().cross(pn).normalize();this.pn=pn;this.HR=new THREE.Matrix4().makeBasis(side,d,pn).transpose();
    const a=J[1].clone().sub(J[0]),c=J[2].clone().sub(J[1]);this.l1=a.length();this.l2=c.length();this.a=a.normalize();this.b=c.normalize();this.n=this.a.clone().cross(this.b).normalize();
    this.s=[0,1].map(w=>{const M=Array.from({length:18},()=>new THREE.Matrix4),R=Array.from({length:18},()=>new THREE.Matrix4),sh={uAm:{value:V()},uLi:{value:[new THREE.Vector4,new THREE.Vector4]},uLc:{value:[V(),V()]},uM:{value:M},uFlip:{value:w}};const g=new THREE.Group;m.parts.forEach((p,i)=>{const q=new THREE.BufferGeometry,P=new Float32Array(b,o+p.p,p.nv*3).map(x=>x*.1);q.setAttribute('position',new THREE.BufferAttribute(P,3));q.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(b,o+p.n,p.nv*3),3,true));q.setAttribute('uv',new THREE.BufferAttribute(new Uint16Array(b,o+p.uv,p.nv*2),2,true));q.setAttribute('bi',new THREE.BufferAttribute(new Uint8Array(b,o+p.b,p.nv*4),4));q.setAttribute('bw',new THREE.BufferAttribute(new Uint8Array(b,o+p.w,p.nv*4),4,true));q.setIndex(new THREE.BufferAttribute(new Uint16Array(b,o+p.i,p.ni),1));
        const mt=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:VS,fragmentShader:FS,uniforms:{...U,...sh,uC_:{value:tx[i*2]},uN_:{value:tx[i*2+1]}},side:THREE.DoubleSide});const h=new THREE.Mesh(q,mt);h.frustumCulled=false;g.add(h)});g.matrixAutoUpdate=false;this.g.add(g);return{M,R,sh,g,cur:{c:[.1,.1,.1],t:[0,0,0],sp:0,ti:0}}})}
  // camera space; w=1 is the right arm (mirrored). sh: shoulder, wr: wrist, d: fingers, pn: palm
  pose(w,sh,wr,d,pn,pole,name,k){const s=this.s[w],J=this.J;const P=POSE[name],c=s.cur;for(let i=0;i<3;i++){c.c[i]+=(P.c[i]-c.c[i])*k;c.t[i]+=(P.t[i]-c.t[i])*k}c.sp+=(P.sp-c.sp)*k;c.ti+=((P.ti||0)-c.ti)*k;
    const mir=v=>w?V(-v.x,v.y,v.z):v.clone();const A=mir(sh),W=mir(wr),D=mir(d).normalize(),N=mir(pn),pl=mir(pole);N.addScaledVector(D,-N.dot(D)).normalize();
    let u=W.clone().sub(A),l=u.length();const mx=(this.l1+this.l2)*.998;if(l>mx){A.addScaledVector(u,(l-mx)/l);l=mx;u=W.clone().sub(A)}u.normalize();const co=(this.l1*this.l1+l*l-this.l2*this.l2)/(2*this.l1*l),h=Math.sqrt(Math.max(0,1-co*co));pl.addScaledVector(u,-pl.dot(u)).normalize();const E=A.clone().addScaledVector(u,co*this.l1).addScaledVector(pl,h*this.l1),d1=E.clone().sub(A).normalize(),d2=W.clone().sub(E).normalize(),n=d1.clone().cross(d2).normalize();
    const R=(a0,n0,a1,n1)=>{const x=n0.clone().addScaledVector(a0,-n0.dot(a0)).normalize(),y=n1.clone().addScaledVector(a1,-n1.dot(a1)).normalize();return new THREE.Matrix4().makeBasis(a1,y,a1.clone().cross(y)).multiply(new THREE.Matrix4().makeBasis(a0,x,a0.clone().cross(x)).transpose())};
    const set=(i,r,p)=>{s.R[i].copy(r);const e=s.M[i].copy(r).elements,j=J[i],x=e[0]*j.x+e[4]*j.y+e[8]*j.z,y=e[1]*j.x+e[5]*j.y+e[9]*j.z,z=e[2]*j.x+e[6]*j.y+e[10]*j.z;e[12]=p.x-x;e[13]=p.y-y;e[14]=p.z-z};const ch=i=>J[i].clone().applyMatrix4(s.M[this.par[i]]);
    set(0,R(this.a,this.n,d1,n),A);
    // the forearm turns with the hand
    const hm=new THREE.Matrix4().makeBasis(D.clone().cross(N).normalize(),D,N).multiply(this.HR);const fn=R(this.b,this.n,d2,n);const nHand=this.pn.clone().transformDirection(hm),nF=this.pn.clone().transformDirection(fn);const mid=nF.lerp(nHand,.6);set(1,R(this.b,this.pn,d2,mid),E);set(2,hm,W);
    for(let i=0;i<5;i++)for(let j=0;j<3;j++){const q=3+i*3+j,dr=this.T[q].clone().sub(J[q]).normalize(),ax=dr.clone().cross(this.pn).normalize(),pr=s.R[this.par[q]];let an=i===0?c.t[j]:c.c[j]*(1+(i-2.5)*.04);const m=pr.clone().multiply(new THREE.Matrix4().makeRotationAxis(ax,an));if(j===0){if(i)m.multiply(new THREE.Matrix4().makeRotationAxis(this.pn,(i-2.4)*-c.sp));else m.multiply(new THREE.Matrix4().makeRotationAxis(this.pn,c.ti))}set(q,m,ch(q))}
    return s}
  place(w,cam){const g=this.s[w].g;g.matrix.copy(cam.matrixWorld);if(w)g.matrix.multiply(new THREE.Matrix4().makeScale(-1,1,1));g.matrixWorldNeedsUpdate=true}
  light(am,li,lc){for(const s of this.s){s.sh.uAm.value.copy(am);for(let i=0;i<2;i++){s.sh.uLi.value[i].copy(li[i]);s.sh.uLc.value[i].copy(lc[i])}}}
}
