import * as THREE from 'three';
import {bdFlag} from './flags.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const TAU=Math.PI*2,sgn=Math.sign;
export const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;

/* 1-D smooth interpolation through [t,value] control points (cubic Hermite / Catmull-Rom) */
export function cr(pts){
  const n=pts.length;
  return t=>{
    if(t<=pts[0][0])return pts[0][1];if(t>=pts[n-1][0])return pts[n-1][1];
    let i=0;while(t>pts[i+1][0])i++;
    const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(n-1,i+2)],h=p2[0]-p1[0],u=(t-p1[0])/h;
    const m1=(p2[1]-p0[1])/(p2[0]-p0[0])*h,m2=(p3[1]-p1[1])/(p3[0]-p1[0])*h,u2=u*u,u3=u2*u;
    return(2*u3-3*u2+1)*p1[1]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*p2[1]+(u3-u2)*m2;
  };
}

/* ---------- textures ---------- */
export function canvasTex(w,h,fn,opts={}){
  const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=opts.linear?THREE.NoColorSpace:THREE.SRGBColorSpace;t.anisotropy=opts.aniso||8;
  if(opts.repeat){t.wrapS=t.wrapT=THREE.RepeatWrapping}
  return t;
}

/* ---------- loft: a smooth body skin from cross-section stations ---------- */
function loft(o){
  const{L,t0=0,t1=1,N=64,M=40,w,y0,y1,n=3,endR=.07,classify}=o;
  const pos=[],idx=[],cls=[];
  for(let i=0;i<=N;i++){
    const u=i/N,t=t0+(t1-t0)*u,z=(t-.5)*L;let k=1;
    if(u<endR)k=Math.sqrt(Math.max(0,1-Math.pow(1-u/endR,2)));else if(u>1-endR)k=Math.sqrt(Math.max(0,1-Math.pow(1-(1-u)/endR,2)));
    k=Math.max(k,.002);
    const ww=w(t)*k,a=y0(t),b=y1(t),yc=(a+b)/2,hh=(b-a)/2*k;
    for(let j=0;j<M;j++){const th=j/M*TAU,c=Math.cos(th),s=Math.sin(th);
      pos.push(ww*sgn(c)*Math.pow(Math.abs(c),2/n),yc+hh*sgn(s)*Math.pow(Math.abs(s),2/n),z)}
  }
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
    const a=i*M+j,b=i*M+(j+1)%M,c=(i+1)*M+j,d=(i+1)*M+(j+1)%M;
    idx.push(a,c,b,b,c,d);
    if(classify){const tm=t0+(t1-t0)*(i+.5)/N,th=(j+.5)/M*TAU;const v=classify(tm,th);cls.push(v,v)}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  if(!classify)return g;
  const sub=v=>{const ii=[];for(let f=0;f<cls.length;f++)if(cls[f]===v)ii.push(idx[f*3],idx[f*3+1],idx[f*3+2]);
    const s=new THREE.BufferGeometry();s.setAttribute('position',g.attributes.position);s.setAttribute('normal',g.attributes.normal);s.setIndex(ii);return s};
  return{glass:sub(0),paint:sub(1)};
}

/* ---------- materials ---------- */
const matCache=new Map();
export function makeMats(color){
  if(matCache.has(color))return matCache.get(color);
  const m={
    paint:new THREE.MeshPhysicalMaterial({color,metalness:.38,roughness:.32,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6}),
    glass:new THREE.MeshPhysicalMaterial({color:0x06090f,metalness:.85,roughness:.04,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1.8}),
    black:new THREE.MeshStandardMaterial({color:0x0b0b0e,roughness:.55,metalness:.2}),
    chrome:new THREE.MeshStandardMaterial({color:0xdfe3ea,roughness:.12,metalness:1,envMapIntensity:1.4}),
    rubber:new THREE.MeshStandardMaterial({color:0x2a2a2e,roughness:.72,metalness:0,envMapIntensity:.7,side:THREE.DoubleSide}),
    rim:new THREE.MeshStandardMaterial({color:0xb9bfca,roughness:.32,metalness:.85,envMapIntensity:2.4,side:THREE.DoubleSide}),
    brake:new THREE.MeshStandardMaterial({color:0x6d7077,roughness:.5,metalness:.9,side:THREE.DoubleSide}),
    caliper:new THREE.MeshStandardMaterial({color:0xc4161c,roughness:.4,metalness:.3}),
    light:new THREE.MeshStandardMaterial({color:0xfdfdf5,emissive:0xfff2d0,emissiveIntensity:1.2,roughness:.1,metalness:.2}),
    tail:new THREE.MeshStandardMaterial({color:0x3a0508,emissive:0xff1010,emissiveIntensity:.9,roughness:.25}),
    carbon:new THREE.MeshStandardMaterial({color:0x121316,roughness:.38,metalness:.55,envMapIntensity:1}),
    plate:new THREE.MeshStandardMaterial({color:0xe9e9ee,roughness:.5}),
    well:new THREE.MeshBasicMaterial({color:0x020203,side:THREE.DoubleSide})
  };
  matCache.set(color,m);return m;
}

/* ---------- parts collector ---------- */
export class Parts{
  constructor(){this.g={}}
  add(key,geo,m){const c=geo.clone();c.deleteAttribute('uv');if(c.index&&c.index.array.BYTES_PER_ELEMENT===4&&false){}if(m)c.applyMatrix4(m);(this.g[key]||(this.g[key]=[])).push(c);return this}
  box(key,w,h,d,x,y,z,rx=0,ry=0,rz=0){const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(1,1,1));return this.add(key,new THREE.BoxGeometry(w,h,d),m)}
  cyl(key,r,h,x,y,z,rx=0,ry=0,rz=0,seg=20){const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(1,1,1));return this.add(key,new THREE.CylinderGeometry(r,r,h,seg),m)}
  sph(key,r,x,y,z,sx=1,sy=1,sz=1){const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion(),new THREE.Vector3(sx,sy,sz));return this.add(key,new THREE.SphereGeometry(r,20,14),m)}
  merged(key){const a=this.g[key];return a&&a.length?mergeGeometries(a,false):null}
}

/* ---------- wheel (axis = +X outwards for the right-hand wheel) ---------- */
function wheelParts(R,Wd,spokes=5,style='multi'){
  const P=new Parts(),rr=R*.66,hw=Wd/2;
  const prof=[[rr,-hw*.78],[rr+.012,-hw*.98],[R*.9,-hw],[R*.985,-hw*.62],[R,-hw*.25],[R,hw*.25],[R*.985,hw*.62],[R*.9,hw],[rr+.012,hw*.98],[rr,hw*.78]].map(p=>new THREE.Vector2(p[0],p[1]));
  P.add('rubber',new THREE.LatheGeometry(prof,40));
  const barrel=[[rr*.78,-hw*.7],[rr,-hw*.75],[rr,hw*.75],[rr*.98,hw*.8],[rr*.55,hw*.72]].map(p=>new THREE.Vector2(p[0],p[1]));
  P.add('rim',new THREE.LatheGeometry(barrel,40));
  P.add('rim',new THREE.CylinderGeometry(rr*.2,rr*.2,.05,20),new THREE.Matrix4().makeTranslation(0,hw*.62,0));
  const n=style==='multi'?spokes*2:spokes;
  for(let i=0;i<n;i++){
    const a=i/n*TAU,m=new THREE.Matrix4().compose(new THREE.Vector3(Math.cos(a)*rr*.5,hw*.6,Math.sin(a)*rr*.5),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,-a,0)),new THREE.Vector3(1,1,1));
    P.add('rim',new THREE.BoxGeometry(rr*.84,.022,style==='multi'?.03:.06),m)}
  P.add('brake',new THREE.CylinderGeometry(rr*.86,rr*.86,.022,40),new THREE.Matrix4().makeTranslation(0,-hw*.3,0));
  P.add('caliper',new THREE.BoxGeometry(.09,.07,rr*.55),new THREE.Matrix4().makeTranslation(rr*.72,-hw*.3,0));
  const rot=new THREE.Matrix4().makeRotationZ(-Math.PI/2);
  const out={};for(const k in P.g)out[k]=mergeGeometries(P.g[k].map(g=>g.clone().applyMatrix4(rot)),false);
  return out;
}

/* ---------- car specs (original designs) ---------- */
export const CAR_SPECS={
  vanta:{name:'Vanta GT',tag:'Japanese-style turbo coupe',L:4.75,hw:.955,R:.32,Wd:.28,tf:.795,tr:.205,n:3.2,base:.17,
    w:cr([[0,.80],[.05,.9],[.15,.955],[.5,.96],[.85,.955],[.95,.9],[1,.78]]),
    top:cr([[0,.99],[.1,1.0],[.3,1.02],[.6,.99],[.75,.95],[.9,.84],[1,.68]]),
    cab:{t0:.27,t1:.71,cw:cr([[.27,.74],[.38,.82],[.55,.82],[.71,.7]]),roof:cr([[.27,1.12],[.36,1.37],[.52,1.41],[.62,1.38],[.71,1.16]]),r0:.34,r1:.62,bp:.5},
    f:{wing:'gt',lights:'slit',exh:4,intake:1,splitter:1,diffuser:1,mirror:1},def:'#2f5bd6'},
  raptor:{name:'Raptor SV',tag:'Wedge V10 supercar',L:4.85,hw:1.0,R:.335,Wd:.31,tf:.8,tr:.2,n:3.4,base:.14,
    w:cr([[0,.82],[.05,.93],[.15,1.0],[.5,1.0],[.85,.99],[.95,.92],[1,.78]]),
    top:cr([[0,.80],[.1,.86],[.3,.92],[.55,.88],[.75,.76],[.9,.6],[1,.46]]),
    cab:{t0:.36,t1:.78,cw:cr([[.36,.66],[.46,.76],[.62,.76],[.78,.64]]),roof:cr([[.36,.93],[.45,1.09],[.55,1.13],[.68,1.06],[.78,.86]]),r0:.43,r1:.66,bp:.58},
    f:{wing:'lip',lights:'slit',exh:2,intake:2,splitter:1,diffuser:1,mirror:1,hex:1},def:'#f2b01e'},
  meridian:{name:'Meridian RS',tag:'Rear-engine sports coupe',L:4.5,hw:.93,R:.315,Wd:.27,tf:.79,tr:.21,n:3,base:.17,
    w:cr([[0,.78],[.05,.9],[.15,.95],[.5,.93],[.85,.92],[.95,.86],[1,.74]]),
    top:cr([[0,.98],[.1,1.0],[.3,.99],[.55,.9],[.75,.84],[.9,.78],[1,.7]]),
    cab:{t0:.25,t1:.7,cw:cr([[.25,.74],[.36,.8],[.52,.8],[.7,.66]]),roof:cr([[.25,1.0],[.35,1.26],[.46,1.31],[.58,1.24],[.7,1.0]]),r0:.31,r1:.58,bp:.47},
    f:{wing:'duck',lights:'round',exh:2,intake:0,splitter:0,diffuser:0,mirror:1},def:'#c9ced8'},
  ember:{name:'Ember MP',tag:'Mid-engine hypercar',L:4.6,hw:.99,R:.335,Wd:.32,tf:.79,tr:.21,n:3.6,base:.14,
    w:cr([[0,.84],[.05,.94],[.15,.99],[.5,.99],[.85,.98],[.95,.9],[1,.76]]),
    top:cr([[0,.84],[.1,.9],[.3,.93],[.55,.9],[.78,.7],[.9,.56],[1,.45]]),
    cab:{t0:.37,t1:.72,cw:cr([[.37,.66],[.47,.75],[.6,.75],[.72,.62]]),roof:cr([[.37,.92],[.46,1.07],[.56,1.1],[.66,1.03],[.72,.86]]),r0:.43,r1:.62,bp:.6},
    f:{wing:'active',lights:'slit',exh:2,intake:3,splitter:1,diffuser:1,mirror:1,scoop:1},def:'#e5521b'},
  ridgeback:{name:'Ridgeback 4x4',tag:'Boxy go-anywhere off-roader',L:4.5,hw:.93,R:.4,Wd:.3,tf:.78,tr:.2,n:6,base:.3,
    w:cr([[0,.88],[.03,.92],[.15,.93],[.85,.93],[.97,.92],[1,.88]]),
    top:cr([[0,1.18],[.1,1.22],[.4,1.22],[.8,1.22],[1,1.16]]),
    cab:{t0:.1,t1:.93,cw:cr([[.1,.84],[.5,.84],[.93,.84]]),roof:cr([[.1,1.96],[.2,1.99],[.8,1.99],[.93,1.94]]),r0:.12,r1:.9,bp:.42},
    f:{wing:'rack',lights:'round',exh:1,intake:0,splitter:0,diffuser:0,mirror:1,spare:1,bull:1,flares:1},def:'#3b5a3f'},
  taxi:{name:'Taxi',L:4.9,hw:.93,R:.31,Wd:.22,tf:.8,tr:.2,n:3,base:.2,lite:1,
    w:cr([[0,.8],[.05,.9],[.15,.93],[.85,.93],[.95,.88],[1,.78]]),top:cr([[0,.95],[.15,1.0],[.5,1.02],[.8,.96],[1,.82]]),
    cab:{t0:.24,t1:.76,cw:cr([[.24,.72],[.34,.8],[.66,.8],[.76,.68]]),roof:cr([[.24,1.1],[.34,1.4],[.56,1.46],[.68,1.4],[.76,1.14]]),r0:.32,r1:.68,bp:.5},
    f:{lights:'rect',exh:1,mirror:1},def:'#f7b600'},
  sedan:{name:'Sedan',L:4.8,hw:.92,R:.31,Wd:.21,tf:.8,tr:.2,n:3,base:.2,
    w:cr([[0,.8],[.05,.9],[.15,.92],[.85,.92],[.95,.88],[1,.78]]),top:cr([[0,.92],[.15,.97],[.5,1.0],[.8,.94],[1,.8]]),
    cab:{t0:.25,t1:.74,cw:cr([[.25,.72],[.35,.78],[.65,.78],[.74,.66]]),roof:cr([[.25,1.08],[.35,1.36],[.55,1.42],[.66,1.36],[.74,1.12]]),r0:.33,r1:.66,bp:.5},
    f:{lights:'rect',exh:2,mirror:1},def:'#5a6272'},
  suv:{name:'SUV',L:4.9,hw:.99,R:.36,Wd:.25,tf:.79,tr:.21,n:3.8,base:.26,
    w:cr([[0,.86],[.05,.95],[.15,.99],[.85,.99],[.95,.94],[1,.84]]),top:cr([[0,1.1],[.15,1.16],[.5,1.18],[.85,1.16],[1,1.04]]),
    cab:{t0:.18,t1:.9,cw:cr([[.18,.84],[.3,.9],[.8,.9],[.9,.82]]),roof:cr([[.18,1.45],[.28,1.74],[.8,1.78],[.9,1.55]]),r0:.26,r1:.84,bp:.5},
    f:{lights:'rect',exh:2,mirror:1},def:'#20242e'}
};

function archY0(spec){
  const{L,R,tf,tr,base}=spec,cy=R*.6,r=R+.045,ws=[tf,tr];
  return t=>{let y=base;for(const tc of ws){const dz=(t-tc)*L;if(Math.abs(dz)<r)y=Math.max(y,cy+Math.sqrt(r*r-dz*dz))}return y};
}

/* ---------- build a car ---------- */
export function buildCar(key,color,opt={}){
  const S=Object.assign({key},CAR_SPECS[key]),M=makeMats(color||CAR_SPECS[key].def),P=new Parts(),L=S.L,hw=S.hw;
  const y0=archY0(S),z=t=>(t-.5)*L;
  // lower body + hood/deck
  const bodyGeo=loft({L,w:S.w,y0,y1:S.top,n:S.n,endR:.075,N:130,M:44});
  P.add('paint',bodyGeo);
  // cabin
  const c=S.cab;
  const cabGeo=loft({L,t0:c.t0,t1:c.t1,N:44,M:36,w:c.cw,y0:t=>S.top(t)-.06,y1:c.roof,n:S.n>5?6:3.6,endR:.06,
    classify:(t,th)=>{const top=Math.abs(th-Math.PI/2),r=top<.5&&t>c.r0&&t<c.r1,rail=(top>=.5&&top<.82),pillar=Math.abs(t-c.bp)<.014;return(r||rail||pillar)?1:0}});
  P.add('glass',cabGeo.glass);P.add('paint',cabGeo.paint);
  // wheel wells
  for(const tc of[S.tf,S.tr])for(const sd of[-1,1])
    P.cyl('well',S.R+.06,S.Wd+.12,sd*(hw-S.Wd/2-.06),S.R,z(tc),0,0,Math.PI/2,28);
  // lights
  const frontT=.955,rearT=.045,lh=S.top(frontT)-.07;
  if(S.f.lights==='slit'){for(const sd of[-1,1]){P.box('black',.4,.045,.12,sd*hw*.66,lh+.005,z(.965),0,-sd*.35,sd*.06);P.box('light',.3,.022,.08,sd*hw*.66,lh,z(.972),0,-sd*.35,sd*.06)}}
  else if(S.f.lights==='round'){for(const sd of[-1,1]){P.sph('glass',.095,sd*hw*.68,lh+.03,z(.955),1,1,.55);P.sph('light',.07,sd*hw*.68,lh+.03,z(.962),1,1,.5);P.cyl('chrome',.1,.02,sd*hw*.68,lh+.03,z(.953),Math.PI/2)}}
  else{for(const sd of[-1,1]){P.box('light',.34,.085,.06,sd*hw*.68,lh,z(.968),0,-sd*.3,0);P.box('chrome',.36,.02,.062,sd*hw*.68,lh+.05,z(.968),0,-sd*.3,0)}}
  const tl=S.top(rearT)-.1;
  if(S.f.lights==='round'||S.key==='meridian'){P.box('tail',hw*1.5,.045,.04,0,tl+.02,z(.012))}
  for(const sd of[-1,1])P.box('tail',.34,.07,.05,sd*hw*.64,tl,z(.018),0,sd*.25,0);
  P.box('plate',.5,.12,.015,0,S.base+.32,z(0)-.005);
  // grille / intakes
  P.box('black',hw*.8,.13,.12,0,S.base+.26,z(.985));
  if(S.f.intake>=1){for(const sd of[-1,1])P.box('black',.3,.12,.1,sd*hw*.72,S.base+.2,z(.975),0,-sd*.25,0)}
  if(S.f.intake>=2){for(const sd of[-1,1])P.box('black',.08,.2,.7,sd*(hw*.95),S.top(.55)-.15,z(.55))}
  if(S.f.intake>=3){for(const sd of[-1,1])P.box('black',.1,.22,.75,sd*(hw*.97),S.top(.62)-.1,z(.62));P.box('black',.6,.06,.5,0,S.top(.26)+.01,z(.26))}
  if(S.f.scoop)P.box('black',.28,.07,.4,0,S.top(.72)-.01,z(.72));
  if(S.f.splitter)P.box('carbon',hw*1.7,.025,.28,0,S.base-.05,z(.99)+.04);
  if(S.f.diffuser){P.box('carbon',hw*1.2,.14,.25,0,S.base+.03,z(.02));for(let i=-2;i<=2;i++)P.box('black',.02,.12,.24,i*.2,S.base+.04,z(.02)-.0)}
  // exhausts
  const ex=S.f.exh||1;for(let i=0;i<ex;i++){const xx=ex===1?-hw*.5:(ex===2?(i?1:-1)*hw*.45:(i%2?1:-1)*(hw*.28+(i>1?hw*.22:0)));P.cyl('chrome',.045,.14,xx,S.base+.06,z(0)-.02,Math.PI/2);P.cyl('black',.035,.15,xx,S.base+.06,z(0)-.03,Math.PI/2)}
  // wings, racks, spare
  const rt=S.top(.1);
  if(S.f.wing==='gt'){for(const sd of[-1,1])P.box('carbon',.04,.3,.18,sd*hw*.55,rt+.15,z(.1));P.box('carbon',hw*1.9,.035,.34,0,rt+.32,z(.075),.08)}
  if(S.f.wing==='active'){for(const sd of[-1,1])P.box('carbon',.03,.2,.14,sd*hw*.45,S.top(.09)+.1,z(.1));P.box('carbon',hw*1.6,.03,.3,0,S.top(.09)+.2,z(.085),.15)}
  if(S.f.wing==='duck'){P.box('paint',hw*1.5,.03,.3,0,S.top(.05)+.04,z(.05),.12)}
  if(S.f.wing==='lip'){P.box('carbon',hw*1.7,.025,.18,0,S.top(.05)+.03,z(.045),.1)}
  if(S.f.wing==='rack'){const rz0=z(c.t0+.1),rz1=z(c.t1-.05),ry=c.roof(.5)+.09;
    for(const sd of[-1,1])P.box('black',.035,.035,rz1-rz0,sd*.7,ry,(rz0+rz1)/2);
    for(let i=0;i<6;i++)P.box('black',1.5,.03,.035,0,ry,rz0+(rz1-rz0)*i/5);
    for(const sd of[-1,1])for(const e of[0,1])P.box('black',.03,.07,.03,sd*.7,ry-.04,e?rz1:rz0)}
  if(S.f.spare){P.cyl('rubber',.36,.22,0,1.1,z(0)-.12,Math.PI/2);P.cyl('rim',.2,.23,0,1.1,z(0)-.12,Math.PI/2)}
  if(S.f.bull){P.box('black',hw*1.5,.06,.08,0,S.base+.18,z(1)+.08);for(const sd of[-1,1])P.box('black',.05,.4,.05,sd*hw*.7,S.base+.35,z(1)+.08);P.box('black',hw*1.4,.05,.06,0,S.base+.55,z(1)+.06)}
  if(S.f.flares){for(const sd of[-1,1])for(const tc of[S.tf,S.tr])P.box('black',.09,.06,S.R*2.5,sd*(hw+.015),S.R*1.9,z(tc))}
  if(S.f.mirror)for(const sd of[-1,1]){P.box('paint',.14,.09,.1,sd*(c.cw(c.bp+.16)+.1),S.top(c.bp+.16)+.18,z(c.bp+.16)+.04);P.box('black',.05,.03,.03,sd*(c.cw(c.bp+.16)+.03),S.top(c.bp+.16)+.12,z(c.bp+.16)+.04)}
  if(S.lite){P.box('light',.4,.16,.2,0,c.roof(.5)+.09,z(.48));P.box('black',.42,.02,.22,0,c.roof(.5)+.005,z(.48))}
  // wheels
  const wp=wheelParts(S.R,S.Wd,S.key==='ridgeback'?6:5,S.key==='ridgeback'?'plain':'multi');
  const out=new THREE.Group();out.name=key;
  const mk=(geoMap,matPick)=>{const g=new THREE.Group();for(const k in geoMap){const m=new THREE.Mesh(geoMap[k],M[k]);m.castShadow=!opt.noShadow;g.add(m)}return g};
  const wheels=[];
  const wx=hw-S.Wd/2-.06;
  if(opt.dynamic){
    const spin=[],pivots=[];
    for(const[tc,front]of[[S.tf,1],[S.tr,0]])for(const sd of[-1,1]){
      const pivot=new THREE.Group(),sp=new THREE.Group();
      const g=mk(wp);if(sd<0)g.rotation.y=Math.PI;sp.add(g);pivot.add(sp);pivot.position.set(sd*wx,S.R,z(tc));out.add(pivot);
      pivots.push({pivot,front});spin.push(sp)}
    out.userData.spin=spin;out.userData.pivots=pivots;
  }else{
    for(const[tc]of[[S.tf],[S.tr]])for(const sd of[-1,1])for(const k in wp){
      const g=wp[k].clone();if(sd<0)g.rotateY(Math.PI);g.translate(sd*wx,S.R,z(tc));P.add(k,g)}
  }
  // finalize body meshes
  for(const k of Object.keys(P.g)){
    const g=P.merged(k);if(!g)continue;const m=new THREE.Mesh(g,k==='well'?M.well:M[k]);m.castShadow=!opt.noShadow;m.receiveShadow=false;out.add(m);if(k==='tail')out.userData.tail=m;if(k==='light')out.userData.head=m;
  }
  if(opt.dynamic){out.userData.tailMat=M.tail}
  out.userData.spec=S;out.userData.L=L;out.userData.hw=hw;
  return out;
}

/* ---------- box vehicles: city bus & box truck ---------- */
export function buildBus(){
  const P=new Parts(),color='#e9edf3',M=makeMats(color);const L=11.5,Wd=2.55,H=3.0;
  const side=canvasTex(1024,256,(c,w,h)=>{c.fillStyle='#e9edf3';c.fillRect(0,0,w,h);c.fillStyle='#0d6bb5';c.fillRect(0,h*.78,w,h*.1);c.fillStyle='#f2c200';c.fillRect(0,h*.88,w,h*.03);
    c.fillStyle='#10161f';for(let i=0;i<8;i++)c.fillRect(30+i*118,h*.16,100,h*.45);c.fillStyle='#10161f';c.fillRect(w-190,h*.16,80,h*.6)});
  const body=new THREE.Mesh(new THREE.BoxGeometry(Wd,H,L,1,1,1),[
    new THREE.MeshStandardMaterial({map:side,roughness:.45,metalness:.3}),new THREE.MeshStandardMaterial({map:side,roughness:.45,metalness:.3}),
    new THREE.MeshStandardMaterial({color:'#dfe3ea',roughness:.5}),new THREE.MeshStandardMaterial({color:'#222',roughness:.8}),
    new THREE.MeshStandardMaterial({color:'#0d6bb5',roughness:.4}),new THREE.MeshStandardMaterial({color:'#0d6bb5',roughness:.4})]);
  body.position.y=H/2+.35;body.castShadow=true;
  const g=new THREE.Group();g.add(body);
  const wp=wheelParts(.5,.3,6,'plain');
  for(const zz of[-3.4,3.3])for(const sd of[-1,1]){const w=new THREE.Group();for(const k in wp)w.add(new THREE.Mesh(wp[k],M[k]));if(sd<0)w.rotation.y=Math.PI;w.position.set(sd*1.08,.5,zz);g.add(w)}
  const t=new THREE.Mesh(new THREE.BoxGeometry(2.0,.12,.06),M.tail);t.position.set(0,1.1,-L/2-.02);g.add(t);
  const hl=new THREE.Mesh(new THREE.BoxGeometry(2.0,.14,.06),M.light);hl.position.set(0,.9,L/2+.02);g.add(hl);
  g.userData.L=L;g.userData.hw=Wd/2;return g;
}
export function buildTruck(color){
  const M=makeMats(color||'#c7c9cf'),g=new THREE.Group(),L=7.4;
  const box=new THREE.Mesh(new THREE.BoxGeometry(2.45,2.6,5.0),new THREE.MeshStandardMaterial({color:color||'#d8dbe0',roughness:.55,metalness:.15}));box.position.set(0,2.0,-1.1);box.castShadow=true;g.add(box);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.9,1.9),M.paint);cab.position.set(0,1.65,2.45);cab.castShadow=true;g.add(cab);
  const win=new THREE.Mesh(new THREE.BoxGeometry(2.3,.8,.05),M.glass);win.position.set(0,2.0,3.42);g.add(win);
  const chassis=new THREE.Mesh(new THREE.BoxGeometry(2.0,.3,L),M.black);chassis.position.set(0,.72,0);g.add(chassis);
  const wp=wheelParts(.5,.3,6,'plain');
  for(const zz of[-2.3,2.6])for(const sd of[-1,1]){const w=new THREE.Group();for(const k in wp)w.add(new THREE.Mesh(wp[k],M[k]));if(sd<0)w.rotation.y=Math.PI;w.position.set(sd*1.05,.5,zz);g.add(w)}
  const t=new THREE.Mesh(new THREE.BoxGeometry(1.9,.1,.05),M.tail);t.position.set(0,.95,-3.65);g.add(t);
  g.userData.L=L;g.userData.hw=1.2;return g;
}

/* ============================================================
   Bengali cycle rickshaw (Dhaka style) with real pedalling rig
   ============================================================ */
function paintedPanel(){
  return canvasTex(512,400,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2f6e');g.addColorStop(.55,'#f08a3c');g.addColorStop(1,'#f7c948');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='#fff3c4';c.beginPath();c.arc(w*.5,h*.5,48,0,7);c.fill();
    c.fillStyle='#1d6b3a';c.fillRect(0,h*.62,w,h*.38);
    c.fillStyle='#fff';[[.2,.52],[.8,.5]].forEach(p=>{c.fillRect(w*p[0]-26,h*p[1]-10,52,h*.12);c.beginPath();c.arc(w*p[0],h*p[1]-10,26,Math.PI,0);c.fill();c.fillRect(w*p[0]-3,h*p[1]-52,6,30)});
    for(let i=0;i<9;i++){const x=40+i*54,y=h*.8;c.fillStyle=['#e53935','#fdd835','#ec407a','#ffffff'][i%4];for(let k=0;k<6;k++){c.beginPath();c.ellipse(x+Math.cos(k*1.047)*13,y+Math.sin(k*1.047)*13,10,6,k*1.047,0,7);c.fill()}c.fillStyle='#ffb300';c.beginPath();c.arc(x,y,7,0,7);c.fill()}
    c.strokeStyle='#e53935';c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);c.strokeStyle='#fdd835';c.lineWidth=5;c.strokeRect(20,20,w-40,h-40);
    c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<28;i++){c.beginPath();c.arc(14+i*18,h-8,3,0,7);c.fill()}
  });
}
function hoodTex(base){
  return canvasTex(256,256,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);
    for(let i=0;i<w;i+=32){c.fillStyle=i%64?'rgba(255,255,255,.16)':'rgba(0,0,0,.18)';c.fillRect(i,0,16,h)}
    c.fillStyle='rgba(255,220,120,.7)';for(let y=20;y<h;y+=48)for(let x=16;x<w;x+=48){c.beginPath();c.arc(x,y,5,0,7);c.fill();c.fillRect(x-1,y-12,2,24);c.fillRect(x-12,y-1,24,2)}
    for(let i=0;i<4000;i++){c.fillStyle=`rgba(0,0,0,${Math.random()*.06})`;c.fillRect(Math.random()*w,Math.random()*h,1,2)}},{repeat:true});
}
function tubeBetween(pts,r,mat,seg=24){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),false,'centripetal');const m=new THREE.Mesh(new THREE.TubeGeometry(c,seg,r,10,false),mat);m.castShadow=true;return m}
function limb(r,mat){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.85,1,12),mat);m.castShadow=true;return m}
function placeLimb(m,a,b){const d=new THREE.Vector3().subVectors(b,a),l=d.length();m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())}
function ik2(hip,foot,l1,l2,fwd){
  // planar 2-bone IK in (y,z) at fixed x; knee bends toward +z (fwd=1)
  const dy=foot.y-hip.y,dz=foot.z-hip.z;let d=Math.hypot(dy,dz);d=Math.min(d,l1+l2-.002);
  const ny=dy/Math.hypot(dy,dz),nz=dz/Math.hypot(dy,dz),a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));
  let py=-nz,pz=ny;if(pz*fwd<0){py=-py;pz=-pz}
  return new THREE.Vector3(hip.x,hip.y+ny*a+py*h,hip.z+nz*a+pz*h);
}
export function buildRickshaw(hoodColor='#c62828'){
  const g=new THREE.Group(),M=makeMats('#222');
  const steel=new THREE.MeshStandardMaterial({color:0x14151a,roughness:.45,metalness:.8,envMapIntensity:1}),
    chrome=M.chrome,rubber=M.rubber,
    redPaint=new THREE.MeshPhysicalMaterial({color:'#d9232d',metalness:.2,roughness:.4,clearcoat:.8}),
    yel=new THREE.MeshStandardMaterial({color:'#f2c230',roughness:.5,metalness:.3}),
    seatMat=new THREE.MeshStandardMaterial({color:'#7a1515',roughness:.7}),
    wood=new THREE.MeshStandardMaterial({color:'#6b4a2b',roughness:.8}),
    skin=new THREE.MeshStandardMaterial({color:'#8a5a3c',roughness:.65}),
    shirt=new THREE.MeshStandardMaterial({color:'#2f6f9f',roughness:.85}),
    lungi=new THREE.MeshStandardMaterial({color:'#3a7d44',roughness:.9}),
    sandal=new THREE.MeshStandardMaterial({color:'#222',roughness:.8});
  const R=.335,AXR=-.35,AXF=1.25;
  // ---- wheel builder (axis X)
  const wheel=()=>{const w=new THREE.Group();
    const tire=new THREE.Mesh(new THREE.TorusGeometry(R-.02,.03,12,48),rubber);tire.rotation.y=Math.PI/2;tire.castShadow=true;w.add(tire);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(R-.055,.01,8,48),chrome);rim.rotation.y=Math.PI/2;w.add(rim);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.1,16),chrome);hub.rotation.z=Math.PI/2;w.add(hub);
    const sp=[];for(let i=0;i<36;i++){const a=i/36*TAU,s=(i%2?1:-1)*.022,A=new THREE.Vector3(s*.5,0,0),B=new THREE.Vector3(0,Math.cos(a)*(R-.06),Math.sin(a)*(R-.06));
      const d=new THREE.Vector3().subVectors(B,A),l=d.length(),geo=new THREE.CylinderGeometry(.0017,.0017,l,4);const m=new THREE.Matrix4().compose(A.clone().addScaledVector(d,.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()),new THREE.Vector3(1,1,1));geo.applyMatrix4(m);sp.push(geo)}
    w.add(new THREE.Mesh(mergeGeometries(sp),chrome));return w};
  const spinners=[];
  // rear wheels + axle
  for(const sd of[-1,1]){const w=wheel();w.position.set(sd*.58,R,AXR);g.add(w);spinners.push(w)}
  g.add(tubeBetween([[-.58,R,AXR],[0,R,AXR],[.58,R,AXR]],.02,steel));
  // chassis rails + platform
  for(const sd of[-1,1]){g.add(tubeBetween([[sd*.42,.42,-.98],[sd*.42,.44,-.2],[sd*.2,.45,.35],[sd*.03,.42,.58]],.022,steel))}
  const plat=new THREE.Mesh(new THREE.BoxGeometry(.95,.04,.9),wood);plat.position.set(0,.46,-.52);plat.castShadow=true;g.add(plat);
  // main frame: BB -> head tube
  const BB=new THREE.Vector3(0,.3,.55);
  g.add(tubeBetween([[0,.3,.55],[0,.62,.82],[0,.98,1.04]],.024,steel));        // down tube
  g.add(tubeBetween([[0,.3,.55],[0,.62,.3],[0,.96,.14]],.02,steel));            // seat tube
  g.add(tubeBetween([[0,.96,.14],[0,.8,.45],[0,.98,1.0]],.018,steel));          // top tube
  g.add(tubeBetween([[0,.3,.55],[0,.38,.1],[0,.45,-.3]],.02,steel));            // chain stay
  // saddle
  const saddle=new THREE.Mesh(new THREE.BoxGeometry(.2,.06,.3),new THREE.MeshStandardMaterial({color:'#111',roughness:.8}));saddle.position.set(0,1.0,.12);g.add(saddle);
  // ---- steering assembly
  const steer=new THREE.Group();steer.position.set(0,0,0);g.add(steer);
  for(const sd of[-1,1])steer.add(tubeBetween([[sd*.06,1.0,1.04],[sd*.06,.7,1.14],[sd*.05,R,AXF]],.017,chrome));
  const fw=wheel();fw.position.set(0,R,AXF);steer.add(fw);spinners.push(fw);
  steer.add(tubeBetween([[0,.96,1.04],[0,1.14,1.0]],.02,steel));
  const bar=tubeBetween([[-.38,1.04,.88],[-.3,1.12,.98],[-.12,1.15,1.0],[.12,1.15,1.0],[.3,1.12,.98],[.38,1.04,.88]],.013,chrome,40);steer.add(bar);
  for(const sd of[-1,1]){const gr=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.11,10),rubber);gr.rotation.x=Math.PI/2;gr.position.set(sd*.39,1.04,.85);steer.add(gr)}
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.06,16,12),new THREE.MeshStandardMaterial({color:0xfff6dd,emissive:0xffeeb0,emissiveIntensity:1.5}));lamp.position.set(0,.95,1.2);lamp.scale.z=.7;steer.add(lamp);
  const guard=new THREE.Mesh(new THREE.TorusGeometry(R+.03,.012,6,32,Math.PI*.9),redPaint);guard.rotation.y=Math.PI/2;guard.rotation.z=Math.PI*.05;guard.position.set(0,R,AXF);steer.add(guard);
  // ---- crank set
  const crank=new THREE.Group();crank.position.copy(BB);g.add(crank);
  const ring=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.012,32),chrome);ring.rotation.z=Math.PI/2;ring.position.x=.06;crank.add(ring);
  const cr_=[];for(const sd of[1,-1]){const arm=new THREE.Mesh(new THREE.BoxGeometry(.022,.17,.026),chrome);arm.position.set(sd*.1,sd*.08,0);arm.castShadow=true;
    const pedal=new THREE.Mesh(new THREE.BoxGeometry(.06,.025,.1),steel);pedal.position.set(sd*.14,sd*.17,0);
    crank.add(arm);crank.add(pedal);cr_.push({arm,pedal,sd})}
  // ---- passenger seat, hood, panels
  const seat=new THREE.Mesh(new THREE.BoxGeometry(.98,.14,.62),seatMat);seat.position.set(0,.78,-.62);seat.castShadow=true;g.add(seat);
  const back=new THREE.Mesh(new THREE.BoxGeometry(.98,.48,.12),seatMat);back.position.set(0,1.08,-.92);back.rotation.x=-.12;back.castShadow=true;g.add(back);
  const arm1=new THREE.Mesh(new THREE.BoxGeometry(.06,.2,.55),wood);for(const sd of[-1,1]){const a=arm1.clone();a.position.set(sd*.52,.98,-.62);g.add(a)}
  const hoodMat=new THREE.MeshStandardMaterial({map:hoodTex(hoodColor),roughness:.75,side:THREE.DoubleSide});
  const hg=(()=>{const NA=28,NZ=6,pos=[],uv=[],idx=[];for(let j=0;j<=NZ;j++)for(let i=0;i<=NA;i++){const a=i/NA*Math.PI,zz=-1.12+j/NZ*1.1;pos.push(Math.cos(a)*.62,.88+Math.sin(a)*.62,zz);uv.push(i/NA*2,j/NZ*2)}
    for(let j=0;j<NZ;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i,b=a+1,c=a+NA+1,d=c+1;idx.push(a,c,b,b,c,d)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g})();
  const hood=new THREE.Mesh(hg,hoodMat);hood.castShadow=true;
  const hoodG=new THREE.Group();hoodG.add(hood);hoodG.rotation.x=-.07;g.add(hoodG);
  // hood hoops
  for(const zz of[-1.1,-.55,-.03]){const hp=tubeBetween(Array.from({length:13},(_,i)=>{const a=i/12*Math.PI;return[Math.cos(a)*.62,.88+Math.sin(a)*.62,zz]}),.012,steel,30);hoodG.add(hp)}
  // hood fringe beads
  for(let i=0;i<17;i++){const a=i/16*Math.PI;const b=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),yel);b.position.set(Math.cos(a)*.62,.86+Math.sin(a)*.62-.03,-.02);hoodG.add(b)}
  // painted back panel + side tin art
  const art=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.72),new THREE.MeshStandardMaterial({map:paintedPanel(),roughness:.55}));art.position.set(0,.64,-1.1);art.rotation.y=Math.PI;g.add(art);
  const side=new THREE.MeshStandardMaterial({map:paintedPanel(),roughness:.55});
  for(const sd of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(.85,.34),side);p.position.set(sd*.51,.62,-.58);p.rotation.y=sd*Math.PI/2;g.add(p)}
  for(const sd of[-1,1]){const mg=new THREE.Mesh(new THREE.CylinderGeometry(R+.07,R+.07,.12,32,1,true,Math.PI*.1,Math.PI*.8),redPaint);mg.rotation.z=Math.PI/2;mg.position.set(sd*.58,R,AXR);mg.material.side=THREE.DoubleSide;g.add(mg)}
  // footrest + bell + plate
  const foot=new THREE.Mesh(new THREE.BoxGeometry(.9,.03,.22),wood);foot.position.set(0,.4,-.12);g.add(foot);
  const bell=new THREE.Mesh(new THREE.SphereGeometry(.035,12,8,0,TAU,0,Math.PI/2),chrome);bell.position.set(.25,1.17,1.0);steer.add(bell);
  const plate=new THREE.Mesh(new THREE.BoxGeometry(.3,.1,.01),new THREE.MeshStandardMaterial({color:'#f2d437',roughness:.5}));plate.position.set(0,.42,-1.07);g.add(plate);
  const tail=new THREE.Mesh(new THREE.SphereGeometry(.025,8,6),M.tail);tail.position.set(.35,.5,-1.08);g.add(tail);
  // ---- rider
  const rider=new THREE.Group();g.add(rider);
  const thighL=limb(.075,lungi),thighR=limb(.075,lungi),shinL=limb(.052,skin),shinR=limb(.052,skin),
    torso=limb(.16,shirt),neck=limb(.05,skin),upL=limb(.05,shirt),upR=limb(.05,shirt),foreL=limb(.04,skin),foreR=limb(.04,skin);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.11,20,16),skin);head.scale.set(.9,1.05,1);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(.115,20,12,0,TAU,0,Math.PI*.55),new THREE.MeshStandardMaterial({color:'#15110d',roughness:.9}));
  const gam=new THREE.Mesh(new THREE.TorusGeometry(.085,.03,8,20),new THREE.MeshStandardMaterial({color:'#b23a3a',roughness:.9}));gam.rotation.x=Math.PI/2.4;
  const lungiSkirt=new THREE.Mesh(new THREE.CylinderGeometry(.19,.24,.3,16,1,true),new THREE.MeshStandardMaterial({color:'#3a7d44',roughness:.9,side:THREE.DoubleSide}));
  const footL=new THREE.Mesh(new THREE.BoxGeometry(.09,.04,.22),sandal),footR=footL.clone();
  [thighL,thighR,shinL,shinR,torso,neck,upL,upR,foreL,foreR,head,hair,gam,lungiSkirt,footL,footR].forEach(m=>{m.castShadow=true;rider.add(m)});
  const hip=new THREE.Vector3(0,1.04,.13),shoulder=new THREE.Vector3(0,1.58,.4);
  const T1=.42,T2=.42,A1=.3,A2=.3;
  function animateRider(phi,sway){
    for(const c of cr_){const ph=phi+(c.sd>0?0:Math.PI);c.arm.position.set(c.sd*.1,Math.cos(ph)*.085,Math.sin(ph)*.085);c.arm.rotation.x=-(ph-Math.PI/2)+Math.PI/2*0;
      c.arm.position.set(c.sd*.1,Math.cos(ph)*.085,Math.sin(ph)*.085);c.arm.rotation.set(Math.atan2(Math.sin(ph),Math.cos(ph))*-1+0,0,0);c.arm.rotation.x=-ph;c.pedal.position.set(c.sd*.14,Math.cos(ph)*.17,Math.sin(ph)*.17);c.pedal.rotation.x=0}
    const sx=Math.sin(phi)*.02*sway;const rh=hip.clone();rh.x+=sx;const sh=shoulder.clone();sh.x+=sx*.5;
    for(const[i,sd]of[[0,1],[1,-1]]){
      const ph=phi+(sd>0?0:Math.PI);const foot=new THREE.Vector3(sd*.14,BB.y+Math.cos(ph)*.17+.02,BB.z+Math.sin(ph)*.17);
      const h=rh.clone();h.x=sd*.11+sx;const f=foot.clone();const knee=ik2(h,f,T1,T2,1);knee.x=sd*.14+sx*.5;
      placeLimb(sd>0?thighR:thighL,h,knee);placeLimb(sd>0?shinR:shinL,knee,f);
      const ft=sd>0?footR:footL;ft.position.set(f.x,f.y-.02,f.z+.05);
      const hand=new THREE.Vector3(sd*.37,1.05,.86),sp=sh.clone();sp.x=sd*.17+sx*.5;const elbow=ik2(sp,hand,A1,A2,-1);elbow.x=sd*.3;
      placeLimb(sd>0?upR:upL,sp,elbow);placeLimb(sd>0?foreR:foreL,elbow,hand)}
    placeLimb(torso,rh,sh);torso.scale.x=1.2;neck.position.set(sh.x,sh.y+.07,sh.z+.03);neck.scale.set(1,.12,1);
    head.position.set(sh.x,sh.y+.24,sh.z+.1);hair.position.copy(head.position);hair.position.y+=.01;gam.position.copy(head.position);gam.position.y+=.06;
    lungiSkirt.position.set(rh.x,rh.y-.1,rh.z+.04);lungiSkirt.rotation.x=.25}
  animateRider(0,0);
  // modern touches: LED headlamp, LED tail lights, reflectors, mast with Bangladesh flag
  const led=new THREE.MeshBasicMaterial({color:0xfff6d8,toneMapped:false}),ledR=new THREE.MeshBasicMaterial({color:0xff2a1a,toneMapped:false});
  const hl=new THREE.Mesh(new THREE.SphereGeometry(.05,16,10),led);hl.scale.set(1,1,.7);hl.position.set(0,1.1,1.13);steer.add(hl);
  const bez=new THREE.Mesh(new THREE.TorusGeometry(.052,.01,8,20),chrome);bez.position.copy(hl.position);bez.position.z+=.008;steer.add(bez);
  for(const sd of[-1,1]){const t=new THREE.Mesh(new THREE.BoxGeometry(.13,.05,.03),ledR);t.position.set(sd*.46,.62,-1.14);g.add(t);
    const rf=new THREE.Mesh(new THREE.BoxGeometry(.03,.06,.1),new THREE.MeshStandardMaterial({color:0xff6a00,emissive:0xff4400,emissiveIntensity:.6,roughness:.3}));rf.position.set(sd*.6,.5,-.3);g.add(rf)}
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(.008,.012,1.0,8),chrome);mast.position.set(.52,1.72,-1.06);g.add(mast);
  const tip=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),chrome);tip.position.set(.52,2.23,-1.06);g.add(tip);
  const bd=bdFlag();bd.mesh.position.set(.52,2.2,-1.06);g.add(bd.mesh);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const rig={group:g,steer,wheelR:R,phi:0,
    update(dist,steerAng,dt,speed){
      for(const w of spinners)w.rotation.x+=dist/R;
      steer.rotation.y=steerAng;bd.update(dt,speed);
      this.phi+=dist*(2.7)*(speed>.3?1:0);crank.rotation.x=0;
      animateRider(this.phi,Math.min(1,speed/6));
      g.rotation.z=-steerAng*Math.min(1,speed/8)*.08;
    }};
  g.userData.L=2.5;g.userData.hw=.62;g.userData.rig=rig;
  return rig;
}
