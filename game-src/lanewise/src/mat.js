import * as THREE from 'three';
export const BASE=(import.meta.env&&import.meta.env.BASE_URL)||'./';
export const U={time:{value:0},wet:{value:0},night:{value:0},sunD:{value:new THREE.Vector3(.5,.7,.3)},eye:{value:new THREE.Vector3()}};
const TL=new THREE.TextureLoader();export const tex={};let done=0,all=0;export const load={get p(){return all?done/all:0}};
export function pic(n,srgb=true,rep=true,an=8){all++;return new Promise((ok,no)=>TL.load(BASE+n+'.webp',t=>{if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=an;done++;ok(t)},undefined,()=>no(new Error('picture '+n))))}
export function bin(n){all++;return fetch(BASE+n).then(r=>{if(!r.ok)throw new Error(n);return r.arrayBuffer()}).then(b=>{done++;return b})}
export async function loadTex(an){const S=['asph','lawn','pave','side','roof','brick','grav','plas','conc','soil'];await Promise.all([...S.map(async n=>{tex[n]=await pic('t/'+n+'_c',true,true,an)}),...S.map(async n=>{tex[n+'N']=await pic('t/'+n+'_n',false,true,Math.min(4,an))}),...['lea','soft','clo','jean','carp'].map(async n=>{tex[n+'N']=await pic('t/'+n+'_n',false,true,Math.min(8,an))}),(async()=>{tex.jean=await pic('t/jean_c',true,true,4)})(),(async()=>{tex.wear=await pic('t/wear',false,true,4)})(),...['oak','oakb','pine','pineb','bush','mead'].map(async n=>{tex[n]=await pic('t/'+n,true,n.endsWith('b')||n=='mead',4)})])}
/** a canvas picture */
export function cv(w,h,fn,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=o.an||4;if(o.rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
export const std=o=>new THREE.MeshStandardMaterial(o);
// wet look for every outdoor surface that asks for it
const WETF=`float wetK=wet*smoothstep(.2,.9,normalize(vNw).y);`;
const NMAP=`vec3 wn(sampler2D t,vec2 u,float k){vec3 n=texture2D(t,u).xyz*2.-1.;return vec3(n.x*k,n.z,-n.y*k);}`;// flat ground: x stays x, picture up is north
/** ground seen from above: colours by world position, no stretched pictures */
function groundMat(o,body,rough,extra=''){const m=std(o);m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{tA:{value:tex.asph},nA:{value:tex.asphN},tL:{value:tex.lawn},nL:{value:tex.lawnN},tP:{value:tex.pave},nP:{value:tex.paveN},tG:{value:tex.grav},nG:{value:tex.gravN},tS:{value:tex.soil},tW:{value:tex.wear}});
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vW,vNw;${extra.v||''}`).replace('#include <begin_vertex>',`#include <begin_vertex>\nvW=position;vNw=normal;${extra.vm||''}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vW,vNw;uniform sampler2D tA,nA,tL,nL,tP,nP,tG,nG,tS,tW;uniform float wet,time;vec3 gN;float gR;${NMAP}${extra.f||''}`)
     .replace('#include <map_fragment>',`gN=vec3(0.,1.,0.);gR=.92;float vd=length(vViewPosition),nr=1.-smoothstep(18.,70.,vd);{${body}}`)
     .replace('#include <roughnessmap_fragment>',`float roughnessFactor=gR;`)
     .replace('#include <normal_fragment_maps>',`normal=normalize((viewMatrix*vec4(normalize(normalize(vNw)+vec3(gN.x,0.,gN.z)*nr),0.)).xyz);`)};m.customProgramCacheKey=()=>'g'+body.length+rough;return m}
const LAWN=`vec3 lawn(vec2 p,vec4 a,vec4 b,float vd){vec3 c=texture2D(tL,p/2.5).rgb;vec3 f=texture2D(tL,p.yx/9.7).rgb;c=mix(c,f,.35+.4*smoothstep(15.,60.,vd));float d=b.r*1.2+a.r*.5;c=mix(c*vec3(1.12,1.0,.95),c*vec3(1.62,1.28,1.05),smoothstep(.75,1.15,d));return c*(.82+.36*b.b);}`;
export function mats(){const M={};
  M.road=groundMat({},`
    float L=vR.x,S=vR.y,hw=vR.z,lw=max(vM.x,.1),n=vM.y,cs=vM.z,es=vM.w;vec4 a=texture2D(tW,vW.xz/16.),b=texture2D(tW,vW.zx/61.+.31);
    vec3 c=texture2D(tA,vW.xz/2.4).rgb;c=mix(c,texture2D(tA,vW.zx/8.3+.2).rgb,.22+.35*smoothstep(10.,45.,vd));float l=dot(c,vec3(.33));c=mix(vec3(.082),mix(vec3(l),c,.5),.62)*(.98+.5*(b.r-.5))*vec3(1.04,1.0,.95)*1.62;
    gN=wn(nA,vW.xz/2.4,.75);gR=.90;
    float one=step(7.5,es);float t=one>.5?L+n*lw*.5:abs(L);float li=floor(t/lw),lt=(fract(t/lw)-.5)*lw,on=vM.x>.1?1.:0.;
    float wp=on*exp(-pow((abs(lt)-.86)/.30,2.))*step(li,n-.5)*step(0.,t),oil=on*exp(-pow(lt/.36,2.))*step(li,n-.5)*step(0.,t);
    c*=1.-.13*wp*(.6+a.r)-.17*oil*(.35+a.b);gR-=.10*wp+.08*oil;
    // sealed cracks and older patches
    float ck=a.g*smoothstep(.45,.62,b.b)*nr;c=mix(c,c*.42,ck);c*=mix(1.,.86,smoothstep(.60,.63,b.r)*.7);
    float ed=smoothstep(hw-1.0,hw,abs(L))*on;c=mix(c,c*vec3(1.10,1.05,.95),ed*.7*a.b);
    // paint
    float fw=max(fwidth(L),.002),fs=max(fwidth(S),.002);vec3 yl=vec3(.90,.52,.035),wh=vec3(.80,.80,.77);float y=0.,w=0.;
    #define LN(p,h) (clamp((h-abs(L-(p)))/fw+.5,0.,1.)*min(1.,h*2./fw+.25))
    float da=S-12.2*floor(S/12.2);float ds=clamp((da)/fs+.5,0.,1.)*clamp((3.05-da)/fs+.5,0.,1.);float dt=S-3.6*floor(S/3.6);float dd=clamp((1.0-dt)/fs+.5,0.,1.);
    if(on>.5){
      if(one<.5){if(cs>.5&&cs<1.5)y=max(LN(.13,.055),LN(-.13,.055));else if(cs>1.5&&cs<2.5)y=LN(0.,.06)*ds;
        for(int i=1;i<2;i++)if(n>1.5)w=max(w,max(LN(lw*float(i),.055),LN(-lw*float(i),.055))*ds);
        if(es>.5)w=max(w,max(LN(lw*n,.055),LN(-lw*n,.055)));if(cs>2.5)w=max(w,max(LN(lw*n+.02,.05),LN(-lw*n-.02,.05)));}
      else{float h=n*lw*.5;float f=es-8.;float el=mod(f,3.),er=floor(f/3.);for(int i=1;i<3;i++)if(float(i)<n-.5)w=max(w,LN(-h+lw*float(i),.06)*ds);if(el>.5)y=max(y,LN(-h,.06)*(el>1.5?dd:1.));if(er>.5)w=max(w,LN(h,.06)*(er>1.5?dd:1.));}}
    float wo=smoothstep(.30,.52,a.b+.32*(a.r-.3))*(1.-.35*wp)*(1.-ck);y*=mix(.93,wo,.55);w*=mix(.93,wo,.55);
    c=mix(c,yl*(.72+.6*l*2.),y);c=mix(c,wh*(.72+.6*l*2.),w);gR=mix(gR,.62,max(y,w));gN*=1.-.4*max(y,w);
    float pd=wet*smoothstep(.40,.66,b.b*.6+a.r*.35+.10*wp);c*=1.-.46*wet-.12*pd;gR=mix(gR,.30,wet);gR=mix(gR,.035,pd);gN*=1.-.92*pd-.3*wet;diffuseColor.rgb=c;`,1,{v:'attribute vec4 rd,rm;varying vec4 vR,vM;',vm:'vR=rd;vM=rm;',f:'varying vec4 vR,vM;'});
  M.ramp=M.road.clone();M.ramp.onBeforeCompile=M.road.onBeforeCompile;M.ramp.customProgramCacheKey=M.road.customProgramCacheKey;M.ramp.polygonOffset=true;M.ramp.polygonOffsetFactor=1.5;M.ramp.polygonOffsetUnits=8;
  M.lawn=groundMat({},`vec4 a=texture2D(tW,vW.xz/19.),b=texture2D(tW,vW.zx/83.+.31);vec3 c=lawn(vW.xz,a,b,vd);gN=wn(nL,vW.xz/2.5,.8);gR=.96;
     float g=vC.r;vec3 gr=texture2D(tG,vW.xz/1.6).rgb*vec3(.80,.78,.74);float hg=smoothstep(.30,.70,g+(a.r-.5)*.5+(dot(gr,vec3(.33))-.4)*.4);c=mix(c,gr*.95,hg);if(hg>.5)gN=wn(nG,vW.xz/1.6,.6);
     // ploughed and planted fields
     if(vC.g>.01){float r=vW.x*vC.b+vW.z*(1.-vC.b);float k=.5+.5*sin(r*6.2832/.95);vec3 so=texture2D(tS,vW.xz/3.7).rgb*vec3(.85,.72,.60);float fr=smoothstep(110.,30.,vd);vec3 cr=mix(so*.8,vC.g>.6?vec3(.52,.40,.13)*(.8+.5*a.b):lawn(vW.zx*1.3,a,b,vd)*vec3(.9,1.1,.8),mix(.62,smoothstep(.25,.75,k),fr));c=mix(c,cr,smoothstep(.0,.25,vC.g));}
     c*=1.-.28*wet;gR-=.25*wet;diffuseColor.rgb=c;`,2,{v:'attribute vec3 gc;varying vec3 vC;',vm:'vC=gc;',f:'varying vec3 vC;'+LAWN});
  M.pave=groundMat({},`vec4 a=texture2D(tW,vW.xz/13.),b=texture2D(tW,vW.zx/47.+.31);vec3 c=texture2D(tP,vW.xz/3.).rgb*(.90+.35*(b.r-.4))*1.04;c*=1.-.35*a.g*nr;gN=wn(nP,vW.xz/3.,.8);gR=.88;c*=1.-.36*wet;gR=mix(gR,.32,wet);diffuseColor.rgb=c;`,3);
  M.curb=std({color:0xb3afa6,roughness:.86,map:tex.conc});
  M.paint=(()=>{const m=std({transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexColors:true,depthWrite:false});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{tW:{value:tex.wear}});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform sampler2D tW;uniform float wet;').replace('#include <map_fragment>','vec4 a=texture2D(tW,vW.xz/11.);diffuseColor.a=.93*mix(.9,smoothstep(.26,.50,a.b+.32*(a.r-.3)),.6);').replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.62,.2,wet);')};return m})();
  return M}
/** collects triangles per material and per map square, then makes one mesh of each */
export class Bag{constructor(mats,size=260){this.m=mats;this.size=size;this.b=new Map()}
  get(k,x,z,at){const i=Math.floor(x/this.size),j=Math.floor(z/this.size),q=k+'|'+i+'|'+j;let b=this.b.get(q);if(!b){b={k,p:[],n:[],u:[],c:[],i:[],x:{},at};if(at)for(const a in at)b.x[a]=[];this.b.set(q,b)}return b}
  /** quad a b c d (counter clockwise seen from outside) */
  quad(k,a,b,c,d,o={}){const g=this.get(k,a[0],a[2]),v=g.p.length/3;const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=d[0]-a[0],wy=d[1]-a[1],wz=d[2]-a[2];let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const l=Math.hypot(nx,ny,nz)||1;const lu=Math.hypot(ux,uy,uz),lw=Math.hypot(wx,wy,wz),s=o.s||1,uv=o.uv||[0,0,lu/s,lw/s],co=o.c||[1,1,1];g.p.push(...a,...b,...c,...d);for(let q=0;q<4;q++){g.n.push(nx/l,ny/l,nz/l);g.c.push(co[0],co[1],co[2])}g.u.push(uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]);g.i.push(v,v+1,v+2,v,v+2,v+3)}
  tri(k,a,b,c,o={}){const g=this.get(k,a[0],a[2]),v=g.p.length/3,ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2];let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const l=Math.hypot(nx,ny,nz)||1,L=Math.hypot(ux,uy,uz)||1,s=o.s||1,co=o.c||[1,1,1],d=(wx*ux+wy*uy+wz*uz)/L,h=Math.sqrt(Math.max(0,wx*wx+wy*wy+wz*wz-d*d));g.p.push(...a,...b,...c);for(let q=0;q<3;q++){g.n.push(nx/l,ny/l,nz/l);g.c.push(co[0],co[1],co[2])}g.u.push(0,0,L/s,0,d/s,h/s);g.i.push(v,v+1,v+2)}
  box(k,x,y,z,sx,sy,sz,o={}){const r=o.r||0,cs=Math.cos(r),sn=Math.sin(r),P=(a,b,c)=>[x+a*sx/2*cs+c*sz/2*sn,y+b*sy,z-a*sx/2*sn+c*sz/2*cs];const f=o.f||'xXzZY';
    if(f.includes('Z'))this.quad(k,P(-1,0,1),P(1,0,1),P(1,1,1),P(-1,1,1),o);if(f.includes('z'))this.quad(k,P(1,0,-1),P(-1,0,-1),P(-1,1,-1),P(1,1,-1),o);if(f.includes('X'))this.quad(k,P(1,0,1),P(1,0,-1),P(1,1,-1),P(1,1,1),o);if(f.includes('x'))this.quad(k,P(-1,0,-1),P(-1,0,1),P(-1,1,1),P(-1,1,-1),o);if(f.includes('Y'))this.quad(k,P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1),o);if(f.includes('y'))this.quad(k,P(-1,0,-1),P(1,0,-1),P(1,0,1),P(-1,0,1),o)}
  geo(k,g0,x,y,z,r,s,c){const b=this.get(k,x,z),v=b.p.length/3,p=g0.attributes.position,n=g0.attributes.normal,u=g0.attributes.uv,cs=Math.cos(r),sn=Math.sin(r);for(let i=0;i<p.count;i++){const X=p.getX(i)*s,Y=p.getY(i)*s,Z=p.getZ(i)*s;b.p.push(x+X*cs+Z*sn,y+Y,z-X*sn+Z*cs);const a=n.getX(i),d=n.getZ(i);b.n.push(a*cs+d*sn,n.getY(i),-a*sn+d*cs);b.u.push(u?u.getX(i):0,u?u.getY(i):0);b.c.push(...c)}if(g0.index)for(let i=0;i<g0.index.count;i++)b.i.push(g0.index.getX(i)+v);else for(let i=0;i<p.count;i++)b.i.push(v+i)}
  make(group,o={}){for(const b of this.b.values()){if(!b.i.length)continue;const g=new THREE.BufferGeometry(),F=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);g.setAttribute('position',F(b.p,3));if(b.n.length)g.setAttribute('normal',F(b.n,3));if(b.u.length)g.setAttribute('uv',F(b.u,2));if(b.c.length)g.setAttribute('color',F(b.c,3));for(const a in b.x)g.setAttribute(a,F(b.x[a],b.at[a]));g.setIndex(b.p.length/3>65535?new THREE.BufferAttribute(new Uint32Array(b.i),1):new THREE.BufferAttribute(new Uint16Array(b.i),1));const m=new THREE.Mesh(g,this.m[b.k]);const f=(o.shadow||{})[b.k];m.castShadow=f===undefined?!!o.cast:f;m.receiveShadow=true;m.matrixAutoUpdate=false;m.name=b.k;group.add(m)}this.b.clear()}}
