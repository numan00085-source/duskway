import*as THREE from'three';
import{U,LIB,ML}from'./mat.js';
import{readBin}from'./stage.js';
import{S,H}from'./gen.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),t1=V(),t2=V(),t3=V(),t4=V(),UP=V(0,1,0);
const basis=(m,x,y,z)=>m.makeBasis(x,y,z);
const VS=`precision highp float;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position,normal,mor;in vec2 uv;in vec4 bi,bw,col;uniform highp sampler2D uB;uniform float uSc,uHL;out float vS;out vec3 vP,vN;out vec2 vUv;out vec4 vC;
mat4 bn(float i){int k=int(i+.5);vec4 a=texelFetch(uB,ivec2(0,k),0),b=texelFetch(uB,ivec2(1,k),0),c=texelFetch(uB,ivec2(2,k),0);return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);}
void main(){mat4 m=bn(bi.x)*bw.x+bn(bi.y)*bw.y+bn(bi.z)*bw.z+bn(bi.w)*bw.w;vec4 p=m*vec4(position+mor*uSc,1.);vP=p.xyz;vN=mat3(m)*normal;vUv=uv;vC=col;vS=smoothstep(uHL-.034,uHL+.022,position.y-max(position.z-.02,0.)*.10+max(-position.z,0.)*.55);gl_Position=projectionMatrix*viewMatrix*p;}`;
const LIT=`
uniform vec4 uLi[4];uniform vec3 uLc[4];uniform vec3 uAm;uniform float uNear;uniform vec3 cameraPosition;
// wet dead skin: light creeps a little into the shade
vec3 lit(vec3 P,vec3 N,vec3 V,vec3 al,float ro,float f0,float wrap,vec3 scat){vec3 D=uAm*(.62+.38*N.y),S=vec3(0.);
 for(int i=0;i<4;i++){if(uLi[i].w<=0.)continue;vec3 L=uLi[i].xyz-P;float d2=dot(L,L);L/=sqrt(d2);float a=uLi[i].w/max(d2,.03);float n=dot(N,L);D+=uLc[i]*a*(sat(n)+scat*smoothstep(-wrap,wrap,n)*(1.-sat(n))*.35);S+=uLc[i]*a*ggx(N,V,L,ro,f0);}
 vec3 L;float d;float f=torch(P,L,d);if(f>1e-4){float n=dot(N,L);vec3 c=vec3(1.,.955,.86)*f;D+=c*(sat(n)+scat*smoothstep(-wrap,wrap,n)*(1.-sat(n))*.35);S+=c*ggx(N,V,L,ro,f0);}
 {vec3 g=uGp-P;float q=dot(g,g);g/=sqrt(q);D+=uGc*sat(dot(N,g)*.7+.3)/(q+.03);}
 D+=uAmb;return al*D+S;}
vec3 fogit(vec3 c,vec3 P){float d=length(cameraPosition-P);return mix(c,uFog,1.-exp(-d*.032));}
vec3 bump(vec3 N,vec3 P,vec2 uv,vec2 n){vec3 a=dFdx(P),b=dFdy(P);vec2 s=dFdx(uv),t=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a);vec3 T=p*s.x+q*t.x,B=p*s.y+q*t.y;float d=max(dot(T,T),dot(B,B));if(d<1e-14)return N;float k=inversesqrt(d);return normalize(T*k*n.x+B*k*n.y+N*sqrt(max(.05,1.-dot(n,n))));}
`;
const FB=`precision highp float;in float vS;in vec3 vP,vN;in vec2 vUv;in vec4 vC;out vec4 o;uniform sampler2D uC_,uN_;${LIB}${LIT}
void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);
#ifdef BITS
 vec3 al;float ro=.12,f0=.05;vec3 em=vec3(0.);
 if(vC.x<.25){vec3 q=vC.yzw-.5;float r=length(q.xy);al=vec3(.44,.40,.30)*(1.-smoothstep(.16,.5,r)*.72);float vn=sin(atan(q.y,q.x)*17.+sin(r*40.)*1.6);al=mix(al,vec3(.34,.05,.03),smoothstep(.55,1.,vn)*smoothstep(.12,.3,r)*.8);al=mix(al,vec3(.30,.27,.18),smoothstep(.185,.155,r)*step(0.,q.z));float pu=smoothstep(.052,.040,r)*step(0.,q.z);al=mix(al,vec3(.004),pu);
  vec3 L;float d;float f=torch(vP,L,d);float k=pow(sat(dot(N,V)),2.);em=vec3(1.,.80,.42)*(min(f,2.)*1.1*k*smoothstep(.22,.02,r)+.02*uNear);ro=.05;}
 else if(vC.x<.75){al=vec3(.12,.022,.02);ro=.18;}
 else{al=mix(vec3(.16,.09,.04),vec3(.46,.38,.22),smoothstep(.0,.9,vC.y));al*=.6+.4*smoothstep(0.,.3,vC.y);ro=.16;}
 o=vec4(fogit(lit(vP,N,V,al,ro,f0,.2,vec3(.4))+em,vP),1.);
#else
 vec4 c=texture(uC_,vUv);vec3 n=texture(uN_,vUv).xyz;
#ifdef GOWN
 {float e=vC.x;float q=hash(floor(vP.xz*0.+vUv*90.))*.5+hash(floor(vUv*260.))*.5;if(e<.55*q-.02)discard;}
 if(!gl_FrontFacing)N=-N;
#endif
 vec2 t=n.xy*2.-1.;N=bump(N,vP,vUv,t*1.15);
#ifndef GOWN
 vec2 g=vUv*1400.;float a=hash(floor(g)),b=hash(floor(g)+vec2(1.,0.)),d=hash(floor(g)+vec2(0.,1.));N=normalize(N+(vec3(a-b,a-d,0.))*.07);
 o=vec4(fogit(lit(vP,N,V,mix(c.rgb*mix(.80,.05,vS),vec3(.030,.006,.006),smoothstep(.2,.8,vC.x)),max(n.z*.95,.16),.035,.45,vec3(.75,.30,.24)),vP),1.);
#else
 o=vec4(fogit(lit(vP,N,V,c.rgb,.55,.03,.3,vec3(.3)),vP),1.);
#endif
#endif
}`;
const FHV=`precision highp float;uniform mat4 viewMatrix,projectionMatrix;in vec3 position,tg;in vec2 uv;out vec3 vP,vT;out vec2 vUv;void main(){vP=position;vT=tg;vUv=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const FHF=`precision highp float;in vec3 vP,vT;in vec2 vUv;out vec4 o;${LIB}${LIT}
void main(){float s=vUv.x*9.+floor(vUv.y)*7.31,v=fract(vUv.y);float k=hash(vec2(floor(s),floor(vUv.y)));float e=abs(fract(s)-.5)*2.;float al=1.-smoothstep(.72,1.02,e+v*v*.55+k*.3*v);al*=1.-smoothstep(.8,1.,v+k*.12);if(al<.30)discard;vec3 V=normalize(cameraPosition-vP),T=normalize(vT);
 vec3 c=vec3(.010,.009,.009)*(1.2+k),L;float d;vec3 sp=vec3(0.);
 for(int i=0;i<4;i++){if(uLi[i].w<=0.)continue;L=uLi[i].xyz-vP;float d2=dot(L,L);L/=sqrt(d2);float a=uLi[i].w/max(d2,.03);vec3 h=normalize(L+V);float t=dot(T,h);sp+=uLc[i]*a*(pow(sqrt(max(0.,1.-t*t)),90.)*.10+.010);}
 float f=torch(vP,L,d);vec3 h=normalize(L+V);float t=dot(T,h);sp+=vec3(1.,.95,.86)*min(f,1.6)*(pow(sqrt(max(0.,1.-t*t)),90.)*.07+.010);
 o=vec4(fogit(c*uAm+sp*(.6+.6*k),vP),al);}`;
export class Creature{
  static async load(base){const j=async u=>(await fetch(base+u)).arrayBuffer(),tl=new THREE.TextureLoader,T=(u,s)=>tl.loadAsync(base+u).then(t=>{t.anisotropy=4;t.colorSpace=s?THREE.SRGBColorSpace:THREE.NoColorSpace;return t});const[b,a,c,d,e]=await Promise.all([j('c.bin'),T('c_c.webp',1),T('c_n.webp'),T('g_c.webp',1),T('g_n.webp')]);return new Creature(readBin(b),a,c,d,e)}
  constructor({m,o,b},cc,cn,gc,gn){this.M=m;this.R=m.bones;const n=m.bones.length;this.ix={};m.bones.forEach((k,i)=>this.ix[k]=i);this.J=m.j.map(p=>V(...p).multiplyScalar(.1));this.T=m.t.map(p=>V(...p).multiplyScalar(.1));this.par=m.par;
    this.W=m.bones.map(()=>new THREE.Matrix4);this.rot=m.bones.map(()=>new THREE.Matrix4);this.pos=m.bones.map(()=>V());this.data=new Float32Array(n*12);this.tex=new THREE.DataTexture(this.data,3,n,THREE.RGBAFormat,THREE.FloatType);this.tex.needsUpdate=true;
    this.u={...U,uB:{value:this.tex},uSc:{value:0},uLi:{value:[0,1,2,3].map(()=>new THREE.Vector4)},uLc:{value:[0,1,2,3].map(()=>V())},uAm:{value:V()},uNear:{value:0},uHL:{value:this.J[this.ix.head].y+.112}};
    this.g=new THREE.Group;const sc=11/32767*.1;m.parts.forEach((p,k)=>{const g=new THREE.BufferGeometry,q=new Int16Array(b,o+p.p,p.nv*3),mm=new Int16Array(b,o+p.m,p.nv*3),P=new Float32Array(p.nv*3),Q=new Float32Array(p.nv*3);for(let i=0;i<p.nv*3;i++){P[i]=q[i]*sc;Q[i]=mm[i]*sc}
      g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('mor',new THREE.BufferAttribute(Q,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(b,o+p.n,p.nv*3),3,true));g.setAttribute('uv',new THREE.BufferAttribute(new Uint16Array(b,o+p.uv,p.nv*2),2,true));g.setAttribute('bi',new THREE.BufferAttribute(new Uint8Array(b,o+p.b,p.nv*4),4));g.setAttribute('bw',new THREE.BufferAttribute(new Uint8Array(b,o+p.w,p.nv*4),4,true));g.setAttribute('col',new THREE.BufferAttribute(new Uint8Array(b,o+p.c,p.nv*4),4,true));g.setIndex(new THREE.BufferAttribute(new Uint16Array(b,o+p.i,p.ni),1));
      const mt=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:VS,fragmentShader:FB,uniforms:{...this.u,uC_:{value:k===1?gc:cc},uN_:{value:k===1?gn:cn}},defines:k===1?{GOWN:1}:k===2?{BITS:1}:{},side:k===1?THREE.DoubleSide:THREE.FrontSide});const h=new THREE.Mesh(g,mt);h.frustumCulled=false;this.g.add(h)});
    this.initHair();this.initPose();this.g.visible=false}
  // ---------------- hair
  initHair(){const r=[];for(const h of this.M.hair.root){const p=V(h[0],h[1],h[2]).multiplyScalar(.1),n=V(h[3],h[4],h[5]);const front=h[2]>.35;if(front){n.x+=(h[0]<0?-1:1)*(1.1+.9*(h[2]>.8));n.y+=.2;n.normalize()}r.push({p,n});if(r.length%2)r.push({p:p.clone().add(V((h[0]<0?-1:1)*.006,.002,-.008)),n})}
    this.HK=11;const K=this.HK,N=r.length,SB=this.SB=3;this.hr=r;this.hs=r.map((q,i)=>({p:Array.from({length:K},()=>V()),o:Array.from({length:K},()=>V()),L:(.16+.36*Math.pow((i*37%23)/23,.8))/(K-1),w:.0055+.0065*((i*53%17)/17)}));
    const g=new THREE.BufferGeometry,Q=N*SB;this.hp=new Float32Array(Q*K*6);this.ht=new Float32Array(Q*K*6);const uv=new Float32Array(Q*K*4),ix=[];for(let i=0;i<Q;i++)for(let k=0;k<K;k++){const a=(i*K+k)*2;uv[a*2]=0;uv[a*2+1]=i+k/(K-1)*.999;uv[a*2+2]=1;uv[a*2+3]=i+k/(K-1)*.999;if(k<K-1)ix.push(a,a+1,a+3,a,a+3,a+2)}
    g.setAttribute('position',new THREE.BufferAttribute(this.hp,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('tg',new THREE.BufferAttribute(this.ht,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(ix);this.hair=new THREE.Mesh(g,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:FHV,fragmentShader:FHF,uniforms:this.u,side:THREE.DoubleSide,alphaToCoverage:true}));this.hair.frustumCulled=false;this.g.add(this.hair);this.hreset=true}
  simHair(dt,cam){const hi=this.ix.head,M=this.W[hi],K=this.HK;const Mi=new THREE.Matrix4().copy(M).invert(),fy=this.J[hi].y+.108;const c=V(0,(this.J[hi].y+.075),this.J[hi].z+.055).applyMatrix4(M),d2=Math.min(dt,.04);const st=this.hreset?30:1;for(let s=0;s<st;s++)this.hs.forEach((h,i)=>{const r=this.hr[i];t1.copy(r.p).applyMatrix4(M);t2.copy(r.n).transformDirection(M);const sg=r.p.x<0?-1:1,thru=i%11===3;if(this.hreset&&s===0)for(let k=0;k<K;k++){h.p[k].copy(t1).addScaledVector(t2,k*h.L*.4);h.p[k].y-=k*h.L*.5;h.o[k].copy(h.p[k])}
        h.p[0].copy(t1);h.o[0].copy(t1);const nx=h.p[1];
        for(let k=1;k<K;k++){const p=h.p[k],o=h.o[k];t3.copy(p).sub(o).multiplyScalar(.90);if(t3.lengthSq()>.02)t3.setLength(.14);o.copy(p);p.add(t3);p.y-=9.8*d2*d2;if(k<3)p.addScaledVector(t2,(r.p.z>.03?.0035:.0012)/k)}
        for(let it=0;it<3;it++)for(let k=1;k<K;k++){const a=h.p[k-1],b=h.p[k];t3.copy(b).sub(a);const l=t3.length()||1e-4,f=(l-h.L)/l;if(k===1)b.addScaledVector(t3,-f);else{a.addScaledVector(t3,f*.5);b.addScaledVector(t3,-f*.5)}
          t3.copy(b).sub(c);const R=.112,q=t3.length();if(q<R)b.addScaledVector(t3,(R-q)/q);if(b.y<.006)b.y=.006;if(!thru&&it===2){t4.copy(b).applyMatrix4(Mi);if(t4.z>.05&&t4.y<fy&&t4.y>fy-.42){const m=(.078+.018*((i*29%13)/13))*Math.pow(Math.min(1,(fy-t4.y)/.10),.7);if(t4.x*sg<m){t4.x=sg*m;b.copy(t4.applyMatrix4(M))}}}}});
    this.hreset=false;const P=this.hp,Tn=this.ht;const SB=this.SB;this.hs.forEach((h,i)=>{for(let k=0;k<K;k++){const p=h.p[k],v=k/(K-1);t1.copy(h.p[Math.min(K-1,k+1)]).sub(h.p[Math.max(0,k-1)]).normalize();t2.copy(cam).sub(p).cross(t1).normalize();const w=h.w*(1-.88*Math.pow(v,1.6));for(let s=0;s<SB;s++){const o=(s-1)*(.0065+.011*v*((i*31%7)/7))+Math.sin(i*3.1+s*2.3+v*5)*.0035*v,a=((i*SB+s)*K+k)*6,d=(s-1)*.0022;const x=p.x+t2.x*o,y=p.y+t2.y*o+d,z=p.z+t2.z*o;P[a]=x-t2.x*w;P[a+1]=y-t2.y*w;P[a+2]=z-t2.z*w;P[a+3]=x+t2.x*w;P[a+4]=y+t2.y*w;P[a+5]=z+t2.z*w;Tn[a]=Tn[a+3]=t1.x;Tn[a+1]=Tn[a+4]=t1.y;Tn[a+2]=Tn[a+5]=t1.z}}});
    this.hair.geometry.attributes.position.needsUpdate=true;this.hair.geometry.attributes.tg.needsUpdate=true}
  // ---------------- body
  initPose(){const J=k=>this.J[this.ix[k]],Tl=k=>this.T[this.ix[k]];this.hand={};this.foot={};for(const s of['L','R']){const g=s==='L'?1:-1,d=J('f31'+s).clone().sub(J('hand'+s)).normalize(),k=J('f21'+s).clone().sub(J('f51'+s)).normalize();let pn=s==='L'?d.clone().cross(k):k.clone().cross(d);pn.normalize();const side=d.clone().cross(pn).normalize();this.hand[s]={R:new THREE.Matrix4().makeBasis(side,d,pn).transpose(),pn,d};
        const a=J('fore'+s).clone().sub(J('arm'+s)),b=J('hand'+s).clone().sub(J('fore'+s));this[`arm${s}`]={l1:a.length(),l2:b.length(),a:a.clone().normalize(),b:b.clone().normalize(),n:a.clone().cross(b).normalize()};
        const c=J('shin'+s).clone().sub(J('thigh'+s)),e=J('foot'+s).clone().sub(J('shin'+s)),n=V(1,0,0);const cn=c.clone().normalize(),en=e.clone().normalize();this[`leg${s}`]={l1:c.length(),l2:e.length(),a:cn,b:en,n:n.clone().addScaledVector(cn,-n.dot(cn)).normalize(),n2:n.clone().addScaledVector(en,-n.dot(en)).normalize()};
        const f=Tl('foot'+s).clone().sub(J('foot'+s)).normalize();this.foot[s]={f}}
    this.lim={};for(const k of['HL','HR','FL','FR'])this.lim[k]={p:V(),n:V(0,1,0),d:V(0,0,-1),from:V(),to:V(),tn:V(0,1,0),fn:V(0,1,0),t:1,dur:.2,cl:Math.random()};
    this.trail=[];this.p=V();this.dir=V(0,0,-1);this.head=V();this.look=V(0,0,-1);this.lookNow=V(0,0,-1);this.hy=.50;this.py=.40;this.jaw=.12;this.scr=0;this.roll=0;this.rollT=0;this.tw=0;this.time=0;this.speed=0;this.step=null;this.first=true;this.breath=0;this.armReach=0}
  place(x,z,dx,dz){this.p.set(x,0,z);this.dir.set(dx,0,dz);this.trail=[];for(let i=0;i<40;i++)this.trail.push(V(x-dx*i*.06,0,z-dz*i*.06));this.first=true;this.hreset=true}
  moveTo(x,z){t1.set(x-this.p.x,0,z-this.p.z);const l=t1.length();if(l<1e-6)return;this.p.set(x,0,z);const a=this.trail[0];t2.set(x-a.x,0,z-a.z);if(t2.length()>.05){this.trail.unshift(this.p.clone());if(this.trail.length>44)this.trail.pop()}t1.normalize();this.dir.lerp(t1,.25).normalize()}
  at(s,out){ // point s metres behind the head along the way it came
    let a=this.p,l=s;for(const b of this.trail){const d=Math.hypot(b.x-a.x,b.z-a.z);if(d>=l){const k=d?l/d:0;return out.set(a.x+(b.x-a.x)*k,0,a.z+(b.z-a.z)*k)}l-=d;a=b}return out.copy(a)}
  setBone(k,rm,pos){const i=this.ix[k];this.rot[i].copy(rm);this.pos[i].copy(pos);const e=this.W[i].copy(rm).elements,j=this.J[i];const x=e[0]*j.x+e[4]*j.y+e[8]*j.z,y=e[1]*j.x+e[5]*j.y+e[9]*j.z,z=e[2]*j.x+e[6]*j.y+e[10]*j.z;e[12]=pos.x-x;e[13]=pos.y-y;e[14]=pos.z-z}
  childPos(k,out){const i=this.ix[k],p=this.par[i];return out.copy(this.J[i]).applyMatrix4(this.W[p])}
  // two bones to a target; pole tells where the joint points
  limb(L,b1,b2,b3,A,Tg,pole,flip){let d=t1.copy(Tg).sub(A),l=d.length();const mx=(L.l1+L.l2)*.995;if(l>mx){d.multiplyScalar(mx/l);l=mx}const mn=Math.abs(L.l1-L.l2)+.02;if(l<mn){d.setLength(mn);l=mn}const u=d.clone().multiplyScalar(1/l);const c=(L.l1*L.l1+l*l-L.l2*L.l2)/(2*L.l1*l),a=Math.max(0,1-c*c)**.5;const q=pole.clone().addScaledVector(u,-pole.dot(u)).normalize();const E=A.clone().addScaledVector(u,c*L.l1).addScaledVector(q,a*L.l1),Hd=A.clone().addScaledVector(u,l);
    const d1=E.clone().sub(A).normalize(),d2=Hd.clone().sub(E).normalize();const n=d1.clone().cross(d2);if(n.lengthSq()<1e-6)n.copy(q).cross(u);n.normalize();
    const R=(a0,n0,a1)=>{const m0=new THREE.Matrix4().makeBasis(a0,n0,a0.clone().cross(n0)).transpose(),n1=n.clone().addScaledVector(a1,-n.dot(a1)).normalize();return new THREE.Matrix4().makeBasis(a1,n1,a1.clone().cross(n1)).multiply(m0)};
    const nn=L.n.clone().addScaledVector(L.a,-L.n.dot(L.a)).normalize(),n2=(L.n2||L.n).clone().addScaledVector(L.b,-(L.n2||L.n).dot(L.b)).normalize();this.setBone(b1,R(L.a,nn,d1),A);this.setBone(b2,R(L.b,n2,d2),E);return Hd}
  update(dt,W,cam,o={}){ // o: probe
    this.time+=dt;const T=this.time,sp=this.speed;this.breath+=dt*(1.6+sp*1.2);
    // ---- trunk along the trail
    const bob=Math.sin(T*(3+sp*3.4))*.018*Math.min(1,sp),br=Math.sin(this.breath)*.008;const inRoom=o.room?1:0;
    const hd=.0,nk=.17,ch=.42,pl=.92;const a=this.at(ch,V()),b=this.at(pl,V()),h=this.at(nk,V());
    const cy=this.hy-.02+bob+br+(o.low?-.10:0),pyy=this.py+Math.sin(T*(3+sp*3.4)+1.3)*.022*Math.min(1,sp)-br*.5+(o.low?-.06:0);a.y=cy;b.y=pyy;
    const f=a.clone().sub(b);if(f.lengthSq()<1e-5)f.copy(this.dir);f.normalize();this.roll+=(this.rollT-this.roll)*(1-Math.exp(-dt*7));
    const sway=Math.sin(T*(3+sp*3.4)*.5)*.10*Math.min(1,sp);
    const frame=(fw,r)=>{const lf=UP.clone().cross(fw).normalize();const up=fw.clone().cross(lf).normalize();const c=Math.cos(r),s=Math.sin(r),l2=lf.clone().multiplyScalar(c).addScaledVector(up,s),u2=up.clone().multiplyScalar(c).addScaledVector(lf,-s);return new THREE.Matrix4().makeBasis(l2,fw,u2.negate())};
    // blend from the pelvis direction to the chest direction
    const c2=this.at(nk+.02,V());c2.y=cy+.03;const fc=c2.clone().sub(a);if(fc.lengthSq()<1e-5)fc.copy(f);fc.normalize();fc.y+=.10;fc.normalize();
    const back=this.at(pl+.16,V());back.y=pyy;const fb=b.clone().sub(back);if(fb.lengthSq()<1e-5)fb.copy(f);fb.normalize();fb.y+=.05;fb.normalize();
    if(o.root){ // free placement (the attack)
      this.setBone('root',o.root.r,o.root.p)}else this.setBone('root',frame(fb,sway*.6+this.roll*.5),b);
    const seq=['sp1','sp2','sp3','chest'],P=V();seq.forEach((k,i)=>{this.childPos(k,P);const w=(i+1)/4;let d;if(o.root)d=o.root.r;else{const x=fb.clone().lerp(i<2?f:fc,i<2?w*2:w).normalize();x.y+=Math.sin(w*Math.PI)*.0;d=frame(x.normalize(),-sway*w+this.roll*(.5+.5*w))}this.setBone(k,d,P)});
    const chR=this.rot[this.ix.chest];
    // ---- neck and head: the face turns to what it wants
    const k1=1-Math.exp(-dt*(o.snap||9));this.lookNow.lerp(this.look,k1).normalize();const lk=this.lookNow;
    const side=UP.clone().cross(lk).normalize(),hu=lk.clone().cross(side).normalize();this.tw+=((o.tilt||0)-this.tw)*(1-Math.exp(-dt*(o.snap||6)));const c_=Math.cos(this.tw),s_=Math.sin(this.tw),hx=side.clone().multiplyScalar(c_).addScaledVector(hu,s_),hy=hu.clone().multiplyScalar(c_).addScaledVector(side,-s_);const Hm=new THREE.Matrix4().makeBasis(hx,hy,lk);
    const qa=new THREE.Quaternion().setFromRotationMatrix(chR),qb=new THREE.Quaternion().setFromRotationMatrix(o.headR||Hm),mq=k=>new THREE.Matrix4().makeRotationFromQuaternion(qa.clone().slerp(qb,k));
    this.childPos('neck1',P);this.setBone('neck1',mq(.18),P);this.childPos('neck2',P);this.setBone('neck2',mq(.50),P);this.childPos('head',P);this.setBone('head',mq(1),P);this.head.copy(P);
    const HR=this.rot[this.ix.head];this.childPos('jaw',P);const jw=this.jaw,jm=HR.clone().multiply(new THREE.Matrix4().makeRotationX(jw*.70));P.add(V(0,-.030*jw,.005*jw).transformDirection(HR).multiplyScalar(Math.hypot(.030,.005)*jw));this.setBone('jaw',jm,P);this.u.uSc.value=this.scr;
    for(const e of['eyeL','eyeR']){this.childPos(e,P);const j=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.sin(T*23.)*.02+(o.eyeX||0),Math.sin(T*17.)*.025+(o.eyeY||0),0));this.setBone(e,HR.clone().multiply(j),P)}
    // ---- limbs
    for(const s of['L','R']){this.childPos('clav'+s,P);this.setBone('clav'+s,chR,P)}
    const lm=this.lim,half=S/2-.02,left=UP.clone().cross(fc).normalize();
    const want=(k)=>{const h_=k[0]==='H',L=k[1]==='L'?1:-1,fw=h_?fc:fb,c=h_?this.at(ch,V()):this.at(pl,V()),lf=UP.clone().cross(fw).setY(0).normalize(),F=fw.clone().setY(0).normalize();const wall=!inRoom&&lm[k].cl>(h_?.45:.62);
      const out=c.clone().addScaledVector(F,h_?.40+Math.min(.16,sp*.10):-.02+Math.min(.12,sp*.08));let n=V(0,1,0);if(wall){out.addScaledVector(lf,L*(half-.005));out.y=.22+lm[k].cl*.34;n=lf.clone().multiplyScalar(-L)}else{out.addScaledVector(lf,L*(h_?.27:.33)*(inRoom?1.25:1));out.y=.012}
      // stay inside the duct
      if(W&&!inRoom){const cc=W.cellAt(c.x,.3,c.z),q=W.cellAt(out.x,.3,out.z);if(cc>=0&&(q<0||!W.kind[q])){const p=W.pos(cc);out.x=Math.max(p[0]-half,Math.min(p[0]+half,out.x));out.z=Math.max(p[2]-half,Math.min(p[2]+half,out.z))}}
      return{p:out,n,F}};
    const pairs=[['HL','FR'],['HR','FL']];
    for(const k in lm){const q=lm[k],w=want(k);if(this.first){q.p.copy(w.p);q.n.copy(w.n);q.d.copy(w.F);q.t=1;continue}
      if(q.t>=1){const other=k[0]==='H'?(k==='HL'?'HR':'HL'):(k==='FL'?'FR':'FL');const d=q.p.distanceTo(w.p);if(d>(k[0]==='H'?.26:.24)+Math.min(.12,sp*.06)&&(lm[other].t>=1||d>.55)){q.cl=Math.random();const w2=want(k);q.from.copy(q.p);q.fn.copy(q.n);q.to.copy(w2.p).addScaledVector(w2.F,.10+sp*.07);if(W&&!inRoom){const cc=W.cellAt(q.to.x,.3,q.to.z);if(cc<0||!W.kind[cc])q.to.copy(w2.p)}q.tn.copy(w2.n);q.d.copy(w2.F);q.t=0;q.dur=Math.max(.085,.24-sp*.045)}}
      else{q.t=Math.min(1,q.t+dt/q.dur);const e=q.t*q.t*(3-2*q.t);q.p.copy(q.from).lerp(q.to,e);q.n.copy(q.fn).lerp(q.tn,e).normalize();q.p.addScaledVector(q.n,Math.sin(q.t*Math.PI)*.10);if(q.t>=1&&this.step)this.step(k,q.p,sp)}}
    this.first=false;
    for(const s of['L','R']){const L=s==='L'?1:-1;
      // arm
      this.childPos('arm'+s,P);const q=o.hands?o.hands[s]:lm['H'+s],n=q.n,d=q.d.clone().addScaledVector(n,-q.d.dot(n)).normalize().addScaledVector(o.hands?V():left,L*.30).normalize();d.addScaledVector(n,-d.dot(n)).normalize();
      const wr=q.p.clone().addScaledVector(n,.055+(q.t<1?.02:0)).addScaledVector(d,-.10);const pole=o.root?left.clone().multiplyScalar(L*.9).addScaledVector(UP,.5):left.clone().multiplyScalar(L*.85).addScaledVector(UP,.85).addScaledVector(fc,-.25);
      const wp=this.limb(this['arm'+s],'arm'+s,'fore'+s,'hand'+s,P.clone(),wr,pole);
      const tp=n.clone().negate(),tilt=d.clone().addScaledVector(n,-.18+(q.t<1?-.5*Math.sin(q.t*Math.PI):0)).normalize(),pp=tp.clone().addScaledVector(tilt,-tp.dot(tilt)).normalize(),sd=tilt.clone().cross(pp).normalize();const hm=new THREE.Matrix4().makeBasis(sd,tilt,pp).multiply(this.hand[s].R);this.setBone('hand'+s,hm,wp);
      const cur=o.grab?.75:q.t<1?.35:.12;for(let i=1;i<6;i++)for(let j=1;j<4;j++){const k=`f${i}${j}${s}`;this.childPos(k,P);const pr=this.rot[this.par[this.ix[k]]],fd=this.J[this.ix[k]],ft=this.T[this.ix[k]],dr=ft.clone().sub(fd).normalize(),ax=dr.clone().cross(this.hand[s].pn).normalize();let an=i===1?(j===1?.05:.18):(j===1?-.20+cur*.5:j===2?.42+cur*.8:.34+cur*.5);an+=Math.sin(T*2.1+i*1.7+j+L)*.05;const sp_=j===1&&i>1?(i-3.4)*-.085*L*-1:0;const m=pr.clone().multiply(new THREE.Matrix4().makeRotationAxis(ax,an));if(sp_)m.multiply(new THREE.Matrix4().makeRotationAxis(this.hand[s].pn,sp_*-1));this.setBone(k,m,P)}
      // leg
      this.childPos('thigh'+s,P);const F=o.feet?o.feet[s]:lm['F'+s],fb2=fb.clone().setY(0).normalize(),lf2=UP.clone().cross(fb2).normalize();const an=F.p.clone().addScaledVector(F.n,.075).addScaledVector(fb2,-.09);const ap=this.limb(this['leg'+s],'thigh'+s,'shin'+s,'foot'+s,P.clone(),an,lf2.clone().multiplyScalar(L*.95).addScaledVector(UP,.75).addScaledVector(fb2,.55));
      const fd=F.d.clone().addScaledVector(lf2,L*.45);fd.addScaledVector(F.n,-fd.dot(F.n)).normalize();const f0=this.foot[s].f,fz=fd.clone().addScaledVector(F.n,-.35).normalize(),x1=F.n.clone().cross(fz).normalize(),y1=fz.clone().cross(x1);const r0=new THREE.Matrix4().makeBasis(V(1,0,0),f0.clone().cross(V(1,0,0)).normalize(),f0.clone().addScaledVector(V(1,0,0),-f0.x).normalize()).transpose();this.setBone('foot'+s,new THREE.Matrix4().makeBasis(x1,y1,fz).multiply(r0),ap);this.childPos('toe'+s,P);this.setBone('toe'+s,this.rot[this.ix['foot'+s]].clone().multiply(new THREE.Matrix4().makeRotationX(-.35)),P)}
    // ---- hand over to the graphics card
    const D=this.data;this.W.forEach((m,i)=>{const e=m.elements,a=i*12;D[a]=e[0];D[a+1]=e[4];D[a+2]=e[8];D[a+3]=e[12];D[a+4]=e[1];D[a+5]=e[5];D[a+6]=e[9];D[a+7]=e[13];D[a+8]=e[2];D[a+9]=e[6];D[a+10]=e[10];D[a+11]=e[14]});this.tex.needsUpdate=true;
    this.simHair(dt,cam);
    // the shapes that throw shadow
    const q=U.uCap.value,p=k=>this.pos[this.ix[k]];let i=0;const cap=(a,b,r)=>{q[i].set(a.x,a.y,a.z,r);q[i+1].set(b.x,b.y,b.z,0);i+=2};cap(p('root'),p('chest'),.115);cap(p('chest'),p('neck1'),.13);const hc=V(0,.09,.03).add(this.J[this.ix.head]).applyMatrix4(this.W[this.ix.head]);cap(hc,hc.clone().add(V(0,.02,0)),.095);cap(p('neck1'),p('head'),.045);for(const s of['L','R']){cap(p('arm'+s),p('fore'+s),.030);cap(p('fore'+s),p('hand'+s),.024);cap(p('thigh'+s),p('shin'+s),.050)}
    U.uCn.value=this.g.visible?i:0}
  light(world,dt){const p=this._pr||(this._pr={i:[255,255,255,255],a:[0,0,0,0],d:[0,0,0,0]}),q=this._sm||(this._sm={});world.probe(t1.set(this.pos[this.ix.chest].x,.45,this.pos[this.ix.chest].z),p);const p2=this._p2||(this._p2={i:[255,255,255,255],a:[0,0,0,0],d:[0,0,0,0]});world.probe(t1.copy(this.head),p2);const w={};for(const P of[p,p2])for(let k=0;k<4;k++)if(P.i[k]!==255){const e=w[P.i[k]]||(w[P.i[k]]=[0,0]);e[0]+=P.a[k]*.5;e[1]+=P.d[k]>0?.5:0}
    const f=1-Math.exp(-dt*7);for(const k in q)if(!w[k]){q[k][0]*=1-f;q[k][1]*=1-f;if(q[k][0]<1e-4&&q[k][1]<1e-3)delete q[k]}for(const k in w){const e=q[k]||(q[k]=[0,0]);e[0]+=(w[k][0]-e[0])*f;e[1]+=(w[k][1]-e[1])*f}
    const A=this.u.uAm.value.set(0,0,0),L=[];for(const k in q){const c=U.uC.value[k];A.addScaledVector(c,q[k][0]*1.5);if(q[k][1]>.01)L.push([+k,q[k][1]*Math.max(c.x,c.y,c.z)*U.uL.value[k].w/Math.max(.1,this.head.distanceToSquared(U.uL.value[k])),q[k][1]])}L.sort((a,b)=>b[1]-a[1]);for(let i=0;i<4;i++){const l=L[i];if(l){const s=U.uL.value[l[0]];this.u.uLi.value[i].set(s.x,s.y,s.z,Math.max(.4,s.w)*l[2]);this.u.uLc.value[i].copy(U.uC.value[l[0]])}else this.u.uLi.value[i].w=0}}
}
