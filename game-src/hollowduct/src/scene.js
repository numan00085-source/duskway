import*as THREE from'three';
import{generate,S,H,DX,DZ,DY}from'./gen.js';
import{bake,meshes}from'./bake.js';
import{U,ML,worldMat}from'./mat.js';
export function geo(a,tint){const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(a.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(a.nor,3,a.nor instanceof Int8Array));g.setAttribute('tan',new THREE.BufferAttribute(a.tan,3,a.tan instanceof Int8Array));g.setAttribute('uv',new THREE.BufferAttribute(a.uv,2));g.setAttribute('la',new THREE.BufferAttribute(a.la,1));g.setAttribute('li',new THREE.BufferAttribute(a.li,4));if(a.lm)g.setAttribute('lm',new THREE.BufferAttribute(a.lm,2));if(a.E)g.setAttribute('aE',new THREE.BufferAttribute(a.E,4));if(tint)g.setAttribute('col',new THREE.BufferAttribute(a.col,4,true));return g}
export const MATS={};
const RAW=(vs,fs,o={})=>new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,uniforms:U,vertexShader:'precision highp float;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position;'+vs,fragmentShader:'precision highp float;out vec4 o;'+fs,...o});
const GLASS=RAW(`in float k;uniform vec3 uC[${ML}];uniform vec4 uL[${ML}];out vec3 c,p;flat out float q;void main(){c=uC[int(k+.5)];q=uL[int(k+.5)].w;p=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,`in vec3 c,p;flat in float q;void main(){float s=1.;if(q<.01)s=.55+.45*sin(p.x*3.+p.z*5.);vec3 k=c*(q<.01?3.2:11.)*s;o=vec4(k+pow(max(c.r,max(c.g,c.b)),2.)*(q<.01?.0:1.6)+vec3(.012,.013,.012),1.);}`);
const HAZE=RAW(`in vec2 uv;in float k,s;uniform vec3 uC[${ML}];out vec3 c;out vec2 v;flat out float S;void main(){c=uC[int(k+.5)];v=uv;S=s;vec4 p=viewMatrix*modelMatrix*vec4(position,1.);if(s>0.){p.xy+=uv*s;p.xyz*=1.-.12/max(length(p.xyz),.3);c*=smoothstep(.15,.7,-p.z);}gl_Position=projectionMatrix*p;}`,`in vec3 c;in vec2 v;flat in float S;uniform float uT;void main(){float a;if(S>0.){float r=length(v);a=pow(max(1.-r,0.),2.6)*.10;}else{a=pow(max(1.-v.y,0.),1.6)*.030*smoothstep(1.,.7,abs(v.x))*(.8+.2*sin(v.x*7.+uT*.4+v.y*3.));}o=vec4(c*a,1.);}`,{blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide});
export function initMats(){MATS.face=worldMat({LM:1,CUT:1});MATS.solid=worldMat({});MATS.prop=worldMat({TINT:1,CUT:1});MATS.move=worldMat({TINT:1,CUT:1,MOV:1})}
// index ranges per cell so that only what can be seen is drawn, nearest first
function byCell(cell,quads){const m=new Map;for(let i=0;i<cell.length;i++){let a=m.get(cell[i]);a||m.set(cell[i],a=[]);a.push(i)}return m}
export class World{
  constructor({W,B,M,P,G},scene){this.W=W;this.B=B;this.g=new THREE.Group;scene.add(this.g);this.scene=scene;
    const lm=new THREE.DataTexture(B.at,B.AW,B.AH,THREE.RGBAFormat);lm.minFilter=lm.magFilter=THREE.LinearFilter;lm.generateMipmaps=false;lm.needsUpdate=true;this.lm=lm;U.uLM.value=lm;
    this.parts=[[M.a,MATS.face],[M.s,MATS.solid],[P,MATS.prop]].map(([a,m])=>{const g=geo(a,a.col),nq=a.pos.length/12;g.setIndex(new THREE.BufferAttribute(new Uint32Array(nq*6),1));const k=new THREE.Mesh(g,m);k.frustumCulled=false;this.g.add(k);return{g,k,by:byCell(a.cell)}});
    const gg=new THREE.BufferGeometry;gg.setAttribute('position',new THREE.BufferAttribute(G.p,3));gg.setAttribute('k',new THREE.BufferAttribute(G.i,1));const ix=[];for(let i=0;i<G.i.length;i+=4)ix.push(i,i+1,i+2,i,i+2,i+3);gg.setIndex(ix);const gm=new THREE.Mesh(gg,GLASS);gm.frustumCulled=false;this.g.add(gm);
    // light shafts over the floor grilles and haze around the lamps
    const hp=[],hu=[],hk=[],hs=[];W.lamps.forEach((l,i)=>{const p=l.pos;if(l.t==='grate')for(let a=0;a<9;a++){const z=(a-4)*.105;for(const q of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){hp.push(p[0]+q[0]*(.47+q[1]*.05),q[1]*.96+.0,p[2]+z*(1+q[1]*.12));hu.push(q[0],q[1]);hk.push(i);hs.push(0)}}else for(const q of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){hp.push(...p);hu.push(q[0],q[1]);hk.push(i);hs.push(l.t==='white'||l.t==='red'?.48:.8)}});
    const hg=new THREE.BufferGeometry;hg.setAttribute('position',new THREE.Float32BufferAttribute(hp,3));hg.setAttribute('uv',new THREE.Float32BufferAttribute(hu,2));hg.setAttribute('k',new THREE.Float32BufferAttribute(hk,1));hg.setAttribute('s',new THREE.Float32BufferAttribute(hs,1));const hm=new THREE.Mesh(hg,HAZE);hm.frustumCulled=false;hm.renderOrder=5;this.g.add(hm);
    this.vis=new Set;this.last=-1;
    this.lampOn=W.lamps.map(l=>l.em&&l.mode!=='dead'?1:0);this.lampV=W.lamps.map(()=>0);this.lampT=W.lamps.map(()=>Math.random()*9);this.kill=W.lamps.map(()=>0);
    W.lamps.forEach((l,i)=>{U.uL.value[i].set(l.pos[0],l.t==='grate'?.05:l.pos[1],l.pos[2],l.t==='grate'?0:l.pow)});for(let i=W.lamps.length;i<ML;i++){U.uC.value[i].set(0,0,0)}}
  see(c){if(c===this.last)return;this.last=c;const W=this.W,seen=new Map([[c,0]]),order=[c];let q=[[c,0,0]];
    while(q.length){const n=[];for(const[a,u,d]of q){if(d>40)continue;for(let k=0;k<6;k++){if(!(W.open[a]>>k&1)||(u>>(k^1)&1))continue;const b=W.nb(a,k),v=u|1<<k,o=seen.get(b);if(o!==undefined&&(o&v)===o)continue;if(o===undefined)order.push(b);seen.set(b,o===undefined?v:o&v);n.push([b,v,d+1])}}q=n}
    this.vis=new Set(order);this.order=order;
    for(const p of this.parts){const ix=p.g.index.array;let n=0;for(const b of order){const l=p.by.get(b);if(l)for(const i of l){const o=i*4;ix[n++]=o;ix[n++]=o+1;ix[n++]=o+2;ix[n++]=o;ix[n++]=o+2;ix[n++]=o+3}}p.g.index.needsUpdate=true;p.g.setDrawRange(0,n);if(p.k.material===MATS.prop&&!n)p.k.visible=false;else p.k.visible=true}
    this.onSee&&this.onSee()}
  lamps(t,dt){const W=this.W;W.lamps.forEach((l,i)=>{let v=this.lampOn[i];if(v&&l.mode==='flicker'){const s=t*1.+i*17.3,a=Math.sin(s*.7)+Math.sin(s*1.9+i);if(a>1.05)v*=(Math.sin(s*47)+Math.sin(s*83+1)>.2)?1:.12;else v*=.93+.07*Math.sin(s*21)}
      if(this.kill[i]>0){this.kill[i]-=dt;v*=this.kill[i]>.0&&this.kill[i]<.9?(Math.sin(t*61+i)>.1?.8:.05):0}
      const k=v>this.lampV[i]?1-Math.exp(-dt*26):1-Math.exp(-dt*18);this.lampV[i]+=(v-this.lampV[i])*k;const b=this.lampV[i];U.uC.value[i].set(l.col[0]*b,l.col[1]*b,l.col[2]*b)})}
  // light around a point, for moving things
  probe(p,o){const W=this.W,c=W.cellAt(p.x,p.y,p.z);if(c<0||!W.kind[c])return o;const B=this.B;for(let k=0;k<4;k++){o.i[k]=B.pr[c*4+k];o.a[k]=B.pA[c*4+k];o.d[k]=B.pD[c*4+k]}return o}
  dispose(){this.scene.remove(this.g);this.g.traverse(m=>m.geometry&&m.geometry.dispose());this.lm.dispose()}}

// ---- single models that can move
import{readBin}from'./stage.js';
export class Models{constructor(bin){this.p=readBin(bin);this.g={}}
  geo(k){if(this.g[k])return this.g[k];const{m,o,b}=this.p,q=m[k],n=q.n,g=new THREE.BufferGeometry,A=(x,T,c,nz)=>new THREE.BufferAttribute(new T(b,o+x,n*c),c,nz);const ao=new Uint8Array(b,o+q.ao,n),e=new Uint8Array(n*4),li=new Uint8Array(n*4);for(let i=0;i<n;i++)e[i*4]=ao[i];
    g.setAttribute('position',A(q.p,Float32Array,3));g.setAttribute('normal',A(q.no,Int8Array,3,true));g.setAttribute('tan',A(q.t,Int8Array,3,true));g.setAttribute('uv',A(q.uv,Float32Array,2));g.setAttribute('la',A(q.l,Uint8Array,1));g.setAttribute('col',A(q.c,Uint8Array,4,true));g.setAttribute('aE',new THREE.BufferAttribute(e,4,true));g.setAttribute('li',new THREE.BufferAttribute(li,4));
    const ix=new Uint16Array(n/4*6);for(let i=0,j=0;i<n;i+=4){ix[j++]=i;ix[j++]=i+1;ix[j++]=i+2;ix[j++]=i;ix[j++]=i+2;ix[j++]=i+3}g.setIndex(new THREE.BufferAttribute(ix,1));g.computeBoundingSphere();return this.g[k]=g}
  mesh(k){const m=new THREE.Mesh(this.geo(k),worldMat({TINT:1,CUT:1,MOV:1}));m.pr={i:[255,255,255,255],a:[0,0,0,0],d:[0,0,0,0]};return m}}
// a lamp reaches a moving thing: average light and the direct part
export function setProbe(m,p,k=1){const u=m.material.uniforms;u.uPi.value.set(...p.i);const e=[0,1,2,3].map(j=>Math.sqrt(Math.min(1,(p.a[j]*1.4+p.d[j]*.30)*k/6)));u.uPe.value.set(...e)}
