import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {canvasTex,clamp,lerp} from './models.js';
import {usaMaterial,flagGeo} from './flags.js';
const _bm=new THREE.Matrix4();
function flagMatrix(px,py,pz,xdir,zdir){const y=new THREE.Vector3(0,1,0);_bm.makeBasis(xdir,y,zdir).setPosition(px,py,pz);return _bm.clone()}

/* ============================== route ============================== */
export const ROUTE_LEN=7000,DS=2,CH=100,TOTAL=ROUTE_LEN+400;
export let BRIDGE=[2700,4300];
export const ROAD={dL:-16.8,dR:5.6,lanesPlayer:[-3.5,0,3.5],lanesOnc:[-7.75,-11.25,-14.75],curbL:-16.8,curbR:5.6,swL:-22.2,swR:10.8};
export let DISTRICTS=[['Harbor Avenue',0],['Midtown Canyon',1400],['Skyline Bridge',2700],['Park District',4300],['Downtown Finish',5600]];
export const MAPS={
  ny:{id:'ny',kind:'ny',name:'New York',sub:'Big-city avenue and suspension bridge at golden hour',seed:20251218,kmin:.0028,kvar:.0046,bridge:[2700,4300],towers:[3150,3850],waterY:-9,
      districts:[['Harbor Avenue',0],['Midtown Canyon',1400],['Skyline Bridge',2700],['Park District',4300],['Downtown Finish',5600]]},
  mi:{id:'mi',kind:'mi',name:'Michigan',sub:'Pine forest, Lake Michigan shore and the Straits Bridge',seed:7731,kmin:.0016,kvar:.003,bridge:[2300,4700],towers:[3100,3900],waterY:-1.7,town:[4900,5900],
      lake:[[1450,2300],[4700,4950],[5900,7500]],
      districts:[['Pinewood Highway',0],['Lakeshore Drive',1450],['Straits Bridge',2300],['Harbor Town',4800],['Lighthouse Point',5900]]}
};
export let MAP=MAPS.ny;
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const NS=Math.floor(TOTAL/DS)+2,X=new Float32Array(NS),Z=new Float32Array(NS),TH=new Float32Array(NS),KK=new Float32Array(NS),YY=new Float32Array(NS);
export let INTERS=[];
function buildRoute(M){
  const R=mulberry(M.seed),bends=[];let s=260,th=0;
  while(s<TOTAL-260){const w=140+R()*120,k=M.kmin+R()*M.kvar,sg=th>1.0?-1:th<-1.0?1:(R()<.5?-1:1);bends.push({c:s+w,w,k:k*sg});th+=sg*k*w*1.07;s+=2*w+140+R()*320}
  let x=0,z=0,t=0;
  for(let i=0;i<NS;i++){
    const ss=i*DS;let k=0;for(const b of bends){const u=(ss-b.c)/b.w;if(Math.abs(u)<1)k+=b.k*Math.pow(1-u*u,2)}
    X[i]=x;Z[i]=z;TH[i]=t;KK[i]=k;
    const u=(ss-BRIDGE[0])/(BRIDGE[1]-BRIDGE[0]);YY[i]=(u>0&&u<1)?26*Math.pow(Math.sin(Math.PI*u),2):0;
    t+=k*DS;x+=Math.sin(t)*DS;z+=Math.cos(t)*DS;
  }
}
export function setMap(id){
  MAP=MAPS[id]||MAPS.ny;BRIDGE=MAP.bridge;DISTRICTS=MAP.districts;buildRoute(MAP);
  INTERS=[];
  if(MAP.kind==='ny'){for(let s=140;s<ROUTE_LEN+300;s+=108+((s*7)%5)*6){if(s>BRIDGE[0]-80&&s<BRIDGE[1]+80)continue;INTERS.push(s)}}
  else{for(let s=MAP.town[0];s<MAP.town[1];s+=118+((s*7)%5)*6)INTERS.push(s)}
  if(MT){MT.tower.color.set(MAP.kind==='mi'?0x2f6b52:0x756c62);MT.water.color.set(MAP.kind==='mi'?0x14507a:0x0e2238);MT.water.roughness=MAP.kind==='mi'?.3:.12;MT.water.metalness=MAP.kind==='mi'?.15:.7;MT.water.envMapIntensity=MAP.kind==='mi'?.5:1.4}
}
export function frame(s,o){
  s=clamp(s,0,TOTAL-4);const f=s/DS,i=Math.floor(f),u=f-i;o=o||{};
  o.x=lerp(X[i],X[i+1],u);o.z=lerp(Z[i],Z[i+1],u);o.th=lerp(TH[i],TH[i+1],u);o.k=lerp(KK[i],KK[i+1],u);o.y=lerp(YY[i],YY[i+1],u);
  o.pitch=Math.atan2(YY[i+1]-YY[i],DS);return o;
}
const _f={};
export function posAt(s,d,out){frame(s,_f);return out.set(_f.x-Math.cos(_f.th)*d,_f.y,_f.z+Math.sin(_f.th)*d)}
export const onBridge=s=>s>BRIDGE[0]+60&&s<BRIDGE[1]-60;
export function limits(s){return onBridge(s)?{lo:-17.6,hi:6.4,road:[-16.8,5.6]}:{lo:-21.6,hi:10.4,road:[-16.8,5.6]}}

/* ============================== textures ============================== */
function noise(c,w,h,n,a){for(let i=0;i<n;i++){const v=Math.random()*255;c.fillStyle=`rgba(${v},${v},${v},${Math.random()*a})`;c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}}
let T=null;
export function textures(){
  if(T)return T;T={};
  // asphalt: 22.4 m wide (d -16.8..5.6), 18 m long tile
  T.road=canvasTex(1024,1024,(c,w,h)=>{
    c.fillStyle='#303236';c.fillRect(0,0,w,h);noise(c,w,h,60000,.18);
    const mx=d=>(d+16.8)/22.4*w;
    for(const d of[-14.75,-11.25,-7.75,-3.5,0,3.5]){const g=c.createLinearGradient(mx(d-1.3),0,mx(d+1.3),0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,'rgba(0,0,0,.22)');g.addColorStop(.7,'rgba(0,0,0,.22)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(mx(d-1.3),0,mx(d+1.3)-mx(d-1.3),h)}
    for(let i=0;i<14;i++){c.fillStyle=`rgba(${20+Math.random()*30|0},${22+Math.random()*30|0},${24+Math.random()*30|0},.5)`;c.fillRect(Math.random()*w,Math.random()*h,60+Math.random()*200,30+Math.random()*120)}
    c.strokeStyle='rgba(10,10,12,.55)';c.lineWidth=1.5;for(let i=0;i<16;i++){c.beginPath();let x=Math.random()*w,y=Math.random()*h;c.moveTo(x,y);for(let k=0;k<8;k++){x+=(Math.random()-.5)*40;y+=Math.random()*40;c.lineTo(x,y)}c.stroke()}
    const line=(d,col,wd,dash)=>{c.fillStyle=col;const x=mx(d)-wd/2;if(!dash)c.fillRect(x,0,wd,h);else for(let y=0;y<h;y+=h/2)c.fillRect(x,y,wd,h/2*.36)};
    line(-16.5,'rgba(235,235,225,.92)',9,0);line(5.3,'rgba(235,235,225,.92)',9,0);
    line(-13.0,'rgba(235,235,225,.9)',8,1);line(-9.5,'rgba(235,235,225,.9)',8,1);line(-1.75,'rgba(235,235,225,.9)',8,1);line(1.75,'rgba(235,235,225,.9)',8,1);
    line(-5.4,'rgba(222,170,20,.95)',8,0);line(-5.8,'rgba(222,170,20,.95)',8,0);
    noise(c,w,h,16000,.1);
  },{repeat:true,aniso:16});
  T.side=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#8b8c8e';c.fillRect(0,0,w,h);noise(c,w,h,30000,.25);c.strokeStyle='rgba(40,40,44,.55)';c.lineWidth=3;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,h);c.stroke();c.beginPath();c.moveTo(0,i*h/4);c.lineTo(w,i*h/4);c.stroke()}
    for(let i=0;i<6;i++){c.fillStyle='rgba(30,30,30,.25)';c.beginPath();c.arc(Math.random()*w,Math.random()*h,4+Math.random()*6,0,7);c.fill()}},{repeat:true,aniso:8});
  T.ground=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#4a4b4e';c.fillRect(0,0,w,h);noise(c,w,h,9000,.3)},{repeat:true});
  T.cross=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#303236';c.fillRect(0,0,w,h);noise(c,w,h,30000,.2);c.fillStyle='rgba(222,170,20,.9)';for(let y=0;y<h;y+=h/2)c.fillRect(w/2-9,y,5,h/2*.5),c.fillRect(w/2+4,y,5,h/2*.5)},{repeat:true,aniso:8});
  T.grass=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#4f7a36';c.fillRect(0,0,w,h);
    for(let i=0;i<5000;i++){const g=Math.random();c.fillStyle=`rgba(${60+g*60|0},${100+g*70|0},${34+g*30|0},${.25+Math.random()*.4})`;c.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*5,2+Math.random()*7)}
    for(let i=0;i<14;i++){c.fillStyle=`rgba(40,70,28,${.18})`;c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,30+Math.random()*80,20+Math.random()*50,Math.random()*3,0,7);c.fill()}
    for(let i=0;i<260;i++){c.fillStyle=['#f2e36a','#ffffff','#e4b6d8'][i%3];c.fillRect(Math.random()*w,Math.random()*h,2,2)}},{repeat:true,aniso:8});
  T.sand=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#cdbb8f';c.fillRect(0,0,w,h);noise(c,w,h,40000,.35);
    for(let i=0;i<40;i++){c.fillStyle='rgba(140,120,80,.12)';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,40+Math.random()*90,6+Math.random()*10,Math.random()*.4,0,7);c.fill()}},{repeat:true,aniso:8});
  T.hills=canvasTex(2048,256,(c,w,h)=>{c.clearRect(0,0,w,h);
    const layer=(base,amp,col,fr)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=8){const y=h-base-amp*(Math.sin(x*fr)*.5+Math.sin(x*fr*2.7+1)*.3+Math.sin(x*fr*6.1+2)*.2);c.lineTo(x,y)}c.lineTo(w,h);c.fill()};
    layer(60,36,'#8da9bd',.004);layer(34,26,'#5d8470',.007);
    c.fillStyle='#3d6150';for(let x=0;x<w;x+=5){const th=14+Math.random()*26;c.beginPath();c.moveTo(x,h);c.lineTo(x+3,h-th-8);c.lineTo(x+6,h);c.fill()}});
  T.hills.wrapS=THREE.RepeatWrapping;T.hills.repeat.set(2,1);
  T.zebra=canvasTex(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(235,235,225,.9)';for(let x=0;x<w;x+=16)c.fillRect(x+2,0,8,h)});
  // facades
  T.fac=[];
  const FAC=[ // [baseColors, style]
    ['#8a4b3d','brick'],['#a89f8b','stone'],['#3b6f86','glass'],['#2d3036','modern'],['#b4a88f','concrete']];
  FAC.forEach(([col,style],ti)=>{
    const cells=[];const lit=[];for(let i=0;i<24;i++)lit.push(Math.random()<(style==='glass'?.1:style==='modern'?.3:.42));
    const draw=(emit)=>(c,w,h)=>{
      c.fillStyle=emit?'#000':col;c.fillRect(0,0,w,h);
      if(!emit){noise(c,w,h,28000,.2);if(style==='brick'){c.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<h;y+=8)c.fillRect(0,y,w,1)}
        if(style==='stone'){c.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<h;y+=32)c.fillRect(0,y,w,2)}
        if(style==='glass'){const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#5f93ab');g.addColorStop(.5,'#2e5568');g.addColorStop(1,'#7fa9bb');c.fillStyle=g;c.fillRect(0,0,w,h)}}
      for(let r=0;r<4;r++)for(let k=0;k<6;k++){
        const x=k*128,y=r*128,on=lit[r*6+k];let wx=x+30,wy=y+22,ww=68,wh=84;
        if(style==='glass'){wx=x+4;wy=y+4;ww=120;wh=120}if(style==='modern'){wx=x+2;wy=y+30;ww=124;wh=64}if(style==='concrete'){wx=x+38;wy=y+34;ww=52;wh=58}
        if(emit){if(on){const cc=['#ffd9a0','#ffe9bf','#ffcf8a','#fff3d6','#bfe0ff'][(r*7+k*3)%5];c.fillStyle=cc;c.fillRect(wx,wy,ww,wh)}}
        else{const g=c.createLinearGradient(wx,wy,wx+ww,wy+wh);g.addColorStop(0,style==='glass'?'#486f84':'#1d2733');g.addColorStop(1,style==='glass'?'#1d3a4b':'#0c1119');c.fillStyle=g;c.fillRect(wx,wy,ww,wh);
          if(style!=='glass'){c.strokeStyle='#d8d2c4';c.lineWidth=5;c.strokeRect(wx-2,wy-2,ww+4,wh+4);c.fillStyle='#bdb7aa';c.fillRect(wx-6,wy+wh+2,ww+12,6);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(wx,wy,ww,wh*.35)}
          else{c.strokeStyle='rgba(20,30,40,.9)';c.lineWidth=3;c.strokeRect(wx,wy,ww,wh)}}
      }};
    const m=canvasTex(768,512,draw(false),{repeat:true,aniso:8}),e=canvasTex(768,512,draw(true),{repeat:true,aniso:4});
    T.fac.push({map:m,emi:e,glass:style==='glass'||style==='modern'});
  });
  const shop=(emit)=>(c,w,h)=>{c.fillStyle=emit?'#000':'#25262b';c.fillRect(0,0,w,h);
    for(let i=0;i<4;i++){const x=i*128+8;const cols=['#c2402e','#2e6bc2','#2a9d6b','#c29a2e'];
      if(emit){const g=c.createLinearGradient(0,40,0,h);g.addColorStop(0,'#ffe3b0');g.addColorStop(1,'#ffb866');c.fillStyle=g;c.fillRect(x,50,112,h-60);c.fillStyle=cols[(i*3+1)%4];c.fillRect(x,6,112,26)}
      else{c.fillStyle='#10131a';c.fillRect(x,50,112,h-60);c.fillStyle=cols[(i*3+1)%4];c.fillRect(x-2,34,116,18);c.fillStyle='#202228';c.fillRect(x,6,112,26)}}};
  T.shop={map:canvasTex(512,128,shop(false),{repeat:true}),emi:canvasTex(512,128,shop(true),{repeat:true})};
  T.skyline=canvasTex(2048,256,(c,w,h)=>{c.clearRect(0,0,w,h);let x=0;while(x<w){const bw=20+Math.random()*60,bh=40+Math.random()*180*(Math.random()<.2?1.5:1);const g=c.createLinearGradient(0,h-bh,0,h);g.addColorStop(0,'#2a2f4c');g.addColorStop(1,'#4a4a66');c.fillStyle=g;c.fillRect(x,h-bh,bw,bh);
    if(Math.random()<.3){c.fillRect(x+bw*.4,h-bh-30,3,30)}
    for(let yy=h-bh+6;yy<h-6;yy+=9)for(let xx=x+4;xx<x+bw-4;xx+=8)if(Math.random()<.35){c.fillStyle=Math.random()<.8?'#ffd9a0':'#bfe0ff';c.fillRect(xx,yy,3,4)}x+=bw+Math.random()*4}});
  T.skyline.wrapS=THREE.RepeatWrapping;T.skyline.repeat.set(2,1);
  return T;
}

/* ============================== shared materials ============================== */
let MT=null;
function mats(){
  if(MT)return MT;const t=textures();
  const std=(o)=>new THREE.MeshStandardMaterial(o);
  MT={
    road:std({map:t.road,roughness:.62,metalness:.05,envMapIntensity:.9}),side:std({map:t.side,roughness:.9}),ground:std({map:t.ground,roughness:.95}),cross:std({map:t.cross,roughness:.7}),
    zebra:new THREE.MeshStandardMaterial({map:t.zebra,transparent:true,roughness:.7,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),
    curb:std({color:0x9a9a9a,roughness:.85}),roof:std({color:0x3c3d42,roughness:.9}),
    fac:t.fac.map(f=>std({map:f.map,emissiveMap:f.emi,emissive:0xffffff,emissiveIntensity:1.25,roughness:f.glass?.32:.85,metalness:f.glass?.35:.03,envMapIntensity:f.glass?1.1:.5})),
    shop:std({map:t.shop.map,emissiveMap:t.shop.emi,emissive:0xffffff,emissiveIntensity:1.4,roughness:.5}),
    steel:std({color:0x3a3d44,roughness:.5,metalness:.8}),lamp:new THREE.MeshBasicMaterial({color:0xffe2a8,toneMapped:false}),
    trunk:std({color:0x4b3a2b,roughness:.9}),leaf:std({color:0xffffff,vertexColors:true,roughness:.85}),
    neon:new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false}),hydrant:std({color:0xc0302a,roughness:.5,metalness:.3}),
    tower:std({color:0x756c62,roughness:.9}),water:std({color:0x0e2238,roughness:.12,metalness:.7,envMapIntensity:1.4}),
    tlG:new THREE.MeshBasicMaterial({color:0x35ff7a,toneMapped:false}),tlOff:std({color:0x111111}),rail:std({color:0x8c9099,roughness:.4,metalness:.8}),
    wall:std({color:0x6e6f73,roughness:.9}),
    grass:std({map:t.grass,roughness:.95}),sand:std({map:t.sand,roughness:.95}),white:std({color:0xf2efe8,roughness:.55}),redroof:std({color:0xa8262a,roughness:.6}),
    wood:std({color:0x6a5238,roughness:.9}),awn:std({color:0xffffff,vertexColors:true,roughness:.8})
  };
  MT.tower.color.set(MAP.kind==='mi'?0x2f6b52:0x756c62);MT.water.color.set(MAP.kind==='mi'?0x14507a:0x0e2238);MT.water.roughness=MAP.kind==='mi'?.3:.12;MT.water.metalness=MAP.kind==='mi'?.15:.7;MT.water.envMapIntensity=MAP.kind==='mi'?.5:1.4;
  return MT;
}

/* ============================== chunk builder ============================== */
class Col{
  constructor(){this.m={}}
  add(key,geo,mat4,color){const g=geo.clone();if(mat4)g.applyMatrix4(mat4);
    if(color){const n=g.attributes.position.count,a=new Float32Array(n*3);const c=new THREE.Color(color);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3))}
    (this.m[key]||(this.m[key]=[])).push(g)}
  box(key,w,h,d,x,y,z,yaw=0,color){this.add(key,new THREE.BoxGeometry(w,h,d),new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),yaw),new THREE.Vector3(1,1,1)),color)}
  cyl(key,r0,r1,h,x,y,z,seg=10,color){this.add(key,new THREE.CylinderGeometry(r0,r1,h,seg),new THREE.Matrix4().makeTranslation(x,y,z),color)}
}
function stripGeo(s0,s1,ds,dList,y,uvf){
  const nS=Math.max(1,Math.ceil((s1-s0)/ds)),nD=dList.length,pos=[],uv=[],idx=[],v=new THREE.Vector3();
  for(let j=0;j<=nS;j++){const s=s0+(s1-s0)*j/nS;for(let k=0;k<nD;k++){posAt(s,dList[k],v);pos.push(v.x,v.y+(typeof y==='function'?y(dList[k],s):y),v.z);const[u,w]=uvf(dList[k],s);uv.push(u,w)}}
  for(let j=0;j<nS;j++)for(let k=0;k<nD-1;k++){const a=j*nD+k,b=a+1,c=a+nD,d=c+1;idx.push(a,b,c,b,d,c)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  // make sure normals point up
  const n=g.attributes.normal;if(n.getY(0)<0){for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));g.index.array.reverse&&0;const ia=g.index.array;for(let i=0;i<ia.length;i+=3){const t=ia[i+1];ia[i+1]=ia[i+2];ia[i+2]=t}}
  return g;
}
const inLake=s=>MAP.lake&&MAP.lake.some(r=>s>=r[0]&&s<=r[1]);
const inTown=s=>MAP.town&&s>=MAP.town[0]&&s<=MAP.town[1];
const nearInter=(s,m=9.5)=>INTERS.some(i=>Math.abs(s-i)<m);

function facadeBox(w,h,d,ti,ox,oy){ // w along street (z), d across (x)
  const g=new THREE.BoxGeometry(d,h,w),uv=g.attributes.uv,p=g.attributes.position,TW=19.2,TH=14.4;
  for(let i=0;i<uv.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=g.attributes.normal.getX(i),nz=g.attributes.normal.getZ(i),ny=g.attributes.normal.getY(i);
    if(Math.abs(ny)>.5)uv.setXY(i,.01,.01);
    else if(Math.abs(nx)>.5)uv.setXY(i,(z+w/2)/TW+ox,(y+h/2)/TH+oy);
    else uv.setXY(i,(x+d/2)/TW+ox,(y+h/2)/TH+oy);
  }
  return g;
}
export function buildChunk(ci,R){
  if(MAP.kind==='mi')return buildChunkMI(ci,R);
  const M=mats(),s0=ci*CH,s1=s0+CH,grp=new THREE.Group();grp.userData.s0=s0;
  const bridge=s0>BRIDGE[0]-50&&s1<BRIDGE[1]+50&&(s0+CH/2>BRIDGE[0]&&s0+CH/2<BRIDGE[1]);
  const base=(d)=>0;
  const mesh=(geo,mat,shadow=true,recv=true)=>{const m=new THREE.Mesh(geo,mat);m.castShadow=shadow;m.receiveShadow=recv;grp.add(m);return m};
  // road + sidewalks
  mesh(stripGeo(s0,s1,10,[ROAD.dL,ROAD.dR],.0,(d,s)=>[(d-ROAD.dL)/22.4,s/18]),M.road,false);
  const sideY=.14;
  mesh(stripGeo(s0,s1,10,[ROAD.dR,ROAD.dR+.01,10.8],sideY,(d,s)=>[d/4,s/4]),M.side,false);
  mesh(stripGeo(s0,s1,10,[-22.2,-16.8-.01,-16.8],sideY,(d,s)=>[d/4,s/4]),M.side,false);
  // curbs (vertical faces)
  const cb=new Col();
  { const v=new THREE.Vector3();for(let s=s0;s<s1;s+=10){for(const d of[ROAD.dR,ROAD.dL]){posAt(s+5,d,v);frame(s+5,_f);cb.box('curb',.25,.16,10.2,v.x,v.y+.07,v.z,_f.th)}}}
  // ground
  if(!bridge)mesh(stripGeo(s0,s1,25,[-160,-22.2,10.8,160],-.12,(d,s)=>[d/12,s/12]),M.ground,false);
  // intersections
  for(const si of INTERS){if(si<s0-20||si>=s1+20)continue;
    const v=new THREE.Vector3();posAt(si,(ROAD.dL+ROAD.dR)/2,v);frame(si,_f);
    const cg=new THREE.PlaneGeometry(14,230),cm=new THREE.Mesh(cg,M.cross);cm.rotation.x=-Math.PI/2;cm.rotation.z=_f.th+Math.PI/2;cm.position.set(v.x,v.y+.02,v.z);cm.rotation.order='YXZ';
    cm.rotation.set(-Math.PI/2,0,0);cm.quaternion.setFromEuler(new THREE.Euler(-Math.PI/2,0,0));const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_f.th);cm.quaternion.premultiply(q);
    cg.attributes.uv.array.forEach((_,i,a)=>{});const uvs=cg.attributes.uv;for(let i=0;i<uvs.count;i++)uvs.setXY(i,uvs.getX(i)*1,uvs.getY(i)*16);
    cm.receiveShadow=true;grp.add(cm);
    for(const off of[-9,9])mesh(stripGeo(si+off-1.6,si+off+1.6,3.2,[ROAD.dL,ROAD.dR],.03,(d,s)=>[(d-ROAD.dL)/2.2,(s-si-off)/3.2]),M.zebra,false);
    // traffic light
    const tl=new Col();posAt(si-4,ROAD.dR+.9,v);frame(si-4,_f);tl.cyl('steel',.09,.1,6.2,v.x,v.y+3.1,v.z,8);
    tl.box('steel',.35,1.0,.3,v.x,v.y+5.6,v.z,_f.th);const g=new THREE.Mesh(new THREE.SphereGeometry(.11,8,6),M.tlG);g.position.set(v.x,v.y+5.3,v.z);grp.add(g);
    for(const[k,y]of[[0,5.9],[1,5.6]]){const o=new THREE.Mesh(new THREE.SphereGeometry(.11,8,6),M.tlOff);o.position.set(v.x,v.y+y,v.z);grp.add(o)}
    const sg=mergeColl(tl,M);sg.forEach(m=>grp.add(m));
  }
  // street furniture
  const sf=new Col(),v=new THREE.Vector3(),RNG=R,flags=[];
  for(let s=s0+6;s<s1;s+=28){
    for(const side of[1,-1]){const d=side>0?ROAD.dR+1.2:ROAD.dL-1.2;if(nearInter(s,6))continue;posAt(s,d,v);frame(s,_f);
      sf.cyl('steel',.07,.1,8.5,v.x,v.y+4.35,v.z,8);const ax=Math.cos(_f.th)*side*1.2,az=-Math.sin(_f.th)*side*1.2;
      sf.box('steel',.1,.1,1.6,v.x-ax*.6*-1,v.y+8.45,v.z-az*.6*-1,_f.th+Math.PI/2*0);
      sf.box('lamp',.5,.12,.9,v.x-ax,v.y+8.38,v.z-az,_f.th);
      if(((Math.floor(s/28)*7+(side>0?3:0))%5)===0){
        const lx=Math.cos(_f.th)*side,lz=-Math.sin(_f.th)*side,lat=new THREE.Vector3(lx,0,lz),zd=new THREE.Vector3(-lz,0,lx);
        sf.box('steel',Math.abs(lx)*1.95+Math.abs(lz)*.08,.07,Math.abs(lz)*1.95+Math.abs(lx)*.08,v.x+lx*.97,v.y+6.1,v.z+lz*.97,0);
        flags.push(flagGeo(1.7,1.1,flagMatrix(v.x+lx*.1,v.y+6.08,v.z+lz*.1,lat,zd),.1))}}
  }
  if(!bridge)for(let s=s0+10;s<s1;s+=17){
    if(nearInter(s,10))continue;posAt(s,ROAD.dR+3.4+RNG()*.3,v);const h=5.5+RNG()*3,r=1.6+RNG()*1.1;
    sf.cyl('trunk',.17,.24,h*.7,v.x,v.y+h*.35,v.z,7);
    const cols=['#34502a','#2d4a27','#3e5a2c','#46592c','#3a5232'];for(let k=0;k<5;k++){const rr=r*(.55+RNG()*.35);const g=new THREE.IcosahedronGeometry(rr,1);sf.add('leaf',g,new THREE.Matrix4().makeTranslation(v.x+(RNG()-.5)*r,v.y+h*.7+RNG()*r*.8,v.z+(RNG()-.5)*r),cols[Math.floor(RNG()*cols.length)])}
  }
  if(!bridge)for(let s=s0+30;s<s1;s+=62){if(nearInter(s,8))continue;posAt(s,ROAD.dR+.7,v);sf.cyl('hydrant',.12,.14,.6,v.x,v.y+.45,v.z,10);sf.cyl('hydrant',.15,.15,.12,v.x,v.y+.78,v.z,10)}
  mergeColl(sf,M).forEach(m=>grp.add(m));
  if(flags.length){const fm=new THREE.Mesh(mergeGeometries(flags),usaMaterial());fm.castShadow=false;grp.add(fm)}
  // buildings
  if(!bridge){
    const B=new Col(),sh=new Col(),roof=new Col(),neon=new Col(),shop=[];
    for(const side of[1,-1]){
      let s=s0+(RNG()*6);
      while(s<s1){
        const w=13+RNG()*13,dep=24+RNG()*10;
        if(nearInter(s+w/2,w/2+8.5)){s+=6;continue}
        const mid=Math.min(1,Math.abs(s-3200)/3200),tallBias=1-mid*.5;
        let h=(18+RNG()*40)*(.8+tallBias*.4);if(RNG()<.22)h+=40+RNG()*70;
        const ti=Math.floor(RNG()*5);if(h>70&&RNG()<.7)h=h,0;
        const tIdx=h>75?(RNG()<.6?2:3):ti;
        const dc=side>0?ROAD.dR+6.4+dep/2:ROAD.dL-6.4-dep/2;
        posAt(s+w/2,dc,v);frame(s+w/2,_f);
        const ox=RNG(),oy=RNG();
        const key='fac'+tIdx;
        const g=facadeBox(w,h,dep,tIdx,ox,oy);g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(v.x,v.y+h/2-.1,v.z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_f.th),new THREE.Vector3(1,1,1)));
        (B.m[key]||(B.m[key]=[])).push(g);
        roof.box('roof',dep+.3,.8,w+.3,v.x,v.y+h+.2,v.z,_f.th);
        sh.box('shopdummy',0,0,0,0,0,0);
        // storefront
        const fd=side>0?ROAD.dR+6.4+.05:ROAD.dL-6.4-.05;posAt(s+w/2,fd,v);
        const sg=new THREE.PlaneGeometry(w,4.8),uvs=sg.attributes.uv;for(let i=0;i<uvs.count;i++)uvs.setXY(i,uvs.getX(i)*w/16,uvs.getY(i));
        sg.rotateY(side>0?-Math.PI/2:Math.PI/2);sg.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(v.x,v.y+2.4,v.z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_f.th),new THREE.Vector3(1,1,1)));
        shop.push(sg);
        // setback tier + rooftop stuff
        posAt(s+w/2,dc,v);
        if(h>60){const h2=14+RNG()*18,w2=w*.72,d2=dep*.72;const g2=facadeBox(w2,h2,d2,tIdx,RNG(),RNG());g2.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(v.x,v.y+h+h2/2,v.z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_f.th),new THREE.Vector3(1,1,1)));(B.m[key]||(B.m[key]=[])).push(g2);
          roof.box('roof',d2+.3,.8,w2+.3,v.x,v.y+h+h2+.2,v.z,_f.th);if(RNG()<.5){roof.cyl('steel',.12,.3,18+RNG()*20,v.x,v.y+h+h2+10,v.z,6)}}
        else if(RNG()<.5){roof.cyl('trunk',2,2,3.2,v.x+(RNG()-.5)*w*.3,v.y+h+2.2,v.z+(RNG()-.5)*w*.3,12);roof.cyl('roof',0,2.3,1.4,v.x,v.y+h+4.5,v.z,12)}
        else roof.box('roof',4,2,5,v.x,v.y+h+1.6,v.z,_f.th);
        // neon screen
        if(RNG()<.14&&h>24){const col=['#ff2fa0','#18d6ff','#ffb21a','#7a5cff','#35ff9a'][Math.floor(RNG()*5)];const nf=side>0?ROAD.dR+6.4-.15:ROAD.dL-6.4+.15;posAt(s+w/2,nf,v);
          const ng=new THREE.PlaneGeometry(Math.min(w*.7,9),Math.min(5,h*.15));ng.rotateY(side>0?-Math.PI/2:Math.PI/2);ng.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(v.x,v.y+8+RNG()*Math.min(18,h*.5),v.z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_f.th),new THREE.Vector3(1,1,1)));
          const n=ng.attributes.position.count,ca=new Float32Array(n*3),cc=new THREE.Color(col);for(let i=0;i<n;i++){ca[i*3]=cc.r*1.4;ca[i*3+1]=cc.g*1.4;ca[i*3+2]=cc.b*1.4}ng.setAttribute('color',new THREE.BufferAttribute(ca,3));ng.deleteAttribute('uv');ng.deleteAttribute('normal');(neon.m.neon||(neon.m.neon=[])).push(ng)}
        s+=w+RNG()*2.5;
      }
    }
    for(let i=0;i<5;i++){const a=B.m['fac'+i];if(a&&a.length)mesh(mergeGeometries(a),M.fac[i]);}
    if(shop.length)mesh(mergeGeometries(shop),M.shop,false);
    mergeColl(roof,M).forEach(m=>grp.add(m));
    if(neon.m.neon)mesh(mergeGeometries(neon.m.neon.map(g=>{g.deleteAttribute('normal');return g})),M.neon,false,false);
  }else{
    // bridge: parapets and under-deck girder
    const br=new Col();for(let s=s0;s<s1;s+=10){for(const d of[ROAD.dR+.5,ROAD.dL-.5]){posAt(s+5,d,v);frame(s+5,_f);br.box('rail',.25,1.1,10.2,v.x,v.y+.6,v.z,_f.th)}
      posAt(s+5,-5.6,v);br.box('curb',.7,.6,10.2,v.x,v.y+.3,v.z,_f.th);
      posAt(s+5,-8,v);br.box('steel',26.5,1.6,10.2,v.x-Math.cos(_f.th)*(-(-8)+0)*0,v.y-1.0,v.z,_f.th)}
    mergeColl(br,M).forEach(m=>grp.add(m));
  }
  return grp;
}
function addInters(grp,s0,s1,M,mesh){
  const v=new THREE.Vector3();
  for(const si of INTERS){if(si<s0-20||si>=s1+20)continue;
    const v=new THREE.Vector3();posAt(si,(ROAD.dL+ROAD.dR)/2,v);frame(si,_f);
    const cg=new THREE.PlaneGeometry(14,230),cm=new THREE.Mesh(cg,M.cross);cm.rotation.x=-Math.PI/2;cm.rotation.z=_f.th+Math.PI/2;cm.position.set(v.x,v.y+.02,v.z);cm.rotation.order='YXZ';
    cm.rotation.set(-Math.PI/2,0,0);cm.quaternion.setFromEuler(new THREE.Euler(-Math.PI/2,0,0));const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_f.th);cm.quaternion.premultiply(q);
    cg.attributes.uv.array.forEach((_,i,a)=>{});const uvs=cg.attributes.uv;for(let i=0;i<uvs.count;i++)uvs.setXY(i,uvs.getX(i)*1,uvs.getY(i)*16);
    cm.receiveShadow=true;grp.add(cm);
    for(const off of[-9,9])mesh(stripGeo(si+off-1.6,si+off+1.6,3.2,[ROAD.dL,ROAD.dR],.03,(d,s)=>[(d-ROAD.dL)/2.2,(s-si-off)/3.2]),M.zebra,false);
    // traffic light
    const tl=new Col();posAt(si-4,ROAD.dR+.9,v);frame(si-4,_f);tl.cyl('steel',.09,.1,6.2,v.x,v.y+3.1,v.z,8);
    tl.box('steel',.35,1.0,.3,v.x,v.y+5.6,v.z,_f.th);const g=new THREE.Mesh(new THREE.SphereGeometry(.11,8,6),M.tlG);g.position.set(v.x,v.y+5.3,v.z);grp.add(g);
    for(const[k,y]of[[0,5.9],[1,5.6]]){const o=new THREE.Mesh(new THREE.SphereGeometry(.11,8,6),M.tlOff);o.position.set(v.x,v.y+y,v.z);grp.add(o)}
    const sg=mergeColl(tl,M);sg.forEach(m=>grp.add(m));
  }
}

/* ============================== Michigan chunks ============================== */
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
function lakeAmt(s){let m=0;for(const r of MAP.lake)m=Math.max(m,smooth(r[0]-160,r[0]+80,s)*smooth(r[1]+160,r[1]-80,s));return m}
function buildChunkMI(ci,R){
  const M=mats(),s0=ci*CH,s1=s0+CH,grp=new THREE.Group();grp.userData.s0=s0;
  const mid=s0+CH/2,bridge=mid>BRIDGE[0]&&mid<BRIDGE[1]&&s0>BRIDGE[0]-50&&s1<BRIDGE[1]+50;
  const town=inTown(mid)||inTown(s0)||inTown(s1),amt=lakeAmt(mid);
  const mesh=(geo,mat,shadow=true,recv=true)=>{const m=new THREE.Mesh(geo,mat);m.castShadow=shadow;m.receiveShadow=recv;grp.add(m);return m};
  mesh(stripGeo(s0,s1,10,[ROAD.dL,ROAD.dR],0,(d,s)=>[(d-ROAD.dL)/22.4,s/18]),M.road,false);
  const v=new THREE.Vector3(),sf=new Col(),RNG=R,flags=[];
  if(!bridge){
    if(town){
      const sideY=.14;
      mesh(stripGeo(s0,s1,10,[ROAD.dR,ROAD.dR+.01,10.8],sideY,(d,s)=>[d/4,s/4]),M.side,false);
      mesh(stripGeo(s0,s1,10,[-22.2,-16.8-.01,-16.8],sideY,(d,s)=>[d/4,s/4]),M.side,false);
      const cb=new Col();for(let s=s0;s<s1;s+=10){for(const d of[ROAD.dR,ROAD.dL]){posAt(s+5,d,v);frame(s+5,_f);cb.box('curb',.25,.16,10.2,v.x,v.y+.07,v.z,_f.th)}}
      mergeColl(cb,M).forEach(m=>grp.add(m));
    }
    const rl=town?10.8:ROAD.dR, ll=town?-22.2:ROAD.dL;
    // right: grass
    mesh(stripGeo(s0,s1,25,[rl,rl+.01,170],-.06,(d,s)=>[d/10,s/10]),M.grass,false);
    // left: grass, then beach and lake where the shore runs alongside
    const depth=(d,s)=>-lakeAmt(s)*Math.min(3.6,Math.max(0,(-30-d)/16*3.6))-.06;
    mesh(stripGeo(s0,s1,25,[ll,ll-.01,-30],-.06,(d,s)=>[d/10,s/10]),M.grass,false);
    mesh(stripGeo(s0,s1,25,[-30,-38,-46,-70,-170],depth,(d,s)=>[d/10,s/10]),amt>.02?M.sand:M.grass,false);
    if(!town){ // shoulder gravel line
      mesh(stripGeo(s0,s1,10,[ROAD.dR,ROAD.dR+1.4],-.03,(d,s)=>[d/2,s/4]),M.ground,false);
      mesh(stripGeo(s0,s1,10,[ROAD.dL-1.4,ROAD.dL],-.03,(d,s)=>[d/2,s/4]),M.ground,false);
    }
    // guard rail on the lake side
    if(amt>.25){for(let s=s0;s<s1;s+=4){posAt(s+2,ROAD.dL-1.8,v);frame(s+2,_f);sf.box('rail',.1,.32,4.1,v.x,v.y+.62,v.z,_f.th);sf.box('wood',.14,.8,.14,v.x,v.y+.4,v.z,_f.th)}}
    // pines, birches
    const pineCols=['#274d2e','#1f4428','#2c5a32','#33603a'],birch=['#7fa046','#8fb04f','#6e9440'];
    const tree=(x,y,z,k)=>{
      if(k<.78){const h=9+RNG()*10,r=2.2+RNG()*1.5;sf.cyl('trunk',.2,.32,h*.35,x,y+h*.17,z,6);
        for(let i=0;i<4;i++){const f=i/4,rr=r*(1-f*.72),hh=h*.34;sf.add('leaf',new THREE.ConeGeometry(rr,hh,7),new THREE.Matrix4().makeTranslation(x,y+h*.3+f*h*.6,z),pineCols[Math.floor(RNG()*4)])}}
      else{const h=7+RNG()*5;sf.cyl('white',.14,.2,h*.65,x,y+h*.33,z,6);for(let i=0;i<4;i++)sf.add('leaf',new THREE.SphereGeometry(1.5+RNG()*1.2,7,5),new THREE.Matrix4().makeTranslation(x+(RNG()-.5)*2.4,y+h*.62+RNG()*h*.35,z+(RNG()-.5)*2.4),birch[Math.floor(RNG()*3)])}
    };
    const place=(s,d,k)=>{posAt(s,d,v);tree(v.x,v.y-.06,v.z,k)};
    if(!town){
      for(let s=s0+2;s<s1;s+=6.5){
        place(s+RNG()*4,ROAD.dR+6+RNG()*9,RNG());place(s+RNG()*4,ROAD.dR+17+RNG()*40,RNG());
        if(amt<.2){place(s+RNG()*4,ROAD.dL-6-RNG()*9,RNG());place(s+RNG()*4,ROAD.dL-17-RNG()*40,RNG())}
        else if(amt<.6&&RNG()<.5)place(s+RNG()*4,ROAD.dL-14-RNG()*6,RNG());
      }
    }else{for(let s=s0+8;s<s1;s+=22){place(s,10.8+3+RNG()*2,.3);place(s,-22.2-3-RNG()*2,.9)}}
    // lighthouse + keeper's house on the headland
    if(s0<=6400&&6400<s1){
      posAt(6400,-48,v);const gx=v.x,gy=v.y,gz=v.z;
      sf.cyl('white',2.6,3.6,3,gx,gy+1.5,gz,16);sf.cyl('white',1.6,2.7,24,gx,gy+14,gz,16);
      for(const y of[7,13,19])sf.cyl('redroof',1.64-y*.0045,1.64-y*.0045,2.2,gx,gy+y+3,gz,16);
      sf.cyl('steel',2.5,2.5,.4,gx,gy+26.2,gz,16);sf.cyl('lamp',1.1,1.1,2.2,gx,gy+27.5,gz,12);sf.cyl('redroof',.2,1.9,1.6,gx,gy+29.4,gz,12);
      sf.box('white',9,4.6,6.5,gx+10,gy+2.3,gz,_f?_f.th:0);sf.box('redroof',9.6,.6,7.1,gx+10,gy+4.9,gz,_f.th);
    }
  }else{
    for(let s=s0;s<s1;s+=10){for(const d of[ROAD.dR+.5,ROAD.dL-.5]){posAt(s+5,d,v);frame(s+5,_f);sf.box('rail',.25,1.1,10.2,v.x,v.y+.6,v.z,_f.th)}
      posAt(s+5,-5.6,v);sf.box('curb',.7,.6,10.2,v.x,v.y+.3,v.z,_f.th);
      posAt(s+5,-8,v);sf.box('steel',26.5,1.6,10.2,v.x,v.y-1.0,v.z,_f.th)}
  }
  if(town&&!bridge){
    addInters(grp,s0,s1,M,mesh);
    for(let s=s0+6;s<s1;s+=28){for(const side of[1,-1]){const d=side>0?ROAD.dR+1.2:ROAD.dL-1.2;if(nearInter(s,6))continue;posAt(s,d,v);frame(s,_f);
      sf.cyl('steel',.07,.1,7,v.x,v.y+3.6,v.z,8);const ax=Math.cos(_f.th)*side*1.2,az=-Math.sin(_f.th)*side*1.2;sf.box('lamp',.5,.12,.9,v.x-ax,v.y+6.9,v.z-az,_f.th);
      if(Math.floor(s/28)%3===0){const lx=Math.cos(_f.th)*side,lz=-Math.sin(_f.th)*side,lat=new THREE.Vector3(lx,0,lz),zd=new THREE.Vector3(-lz,0,lx);sf.box('steel',Math.abs(lx)*1.95+Math.abs(lz)*.08,.07,Math.abs(lz)*1.95+Math.abs(lx)*.08,v.x+lx*.97,v.y+5.4,v.z+lz*.97,0);flags.push(flagGeo(1.5,1.0,flagMatrix(v.x+lx*.1,v.y+5.38,v.z+lz*.1,lat,zd),.1))}}}
    // low-rise brick main street
    const B=new Col(),roof=new Col(),shop=[];
    for(const side of[1,-1]){let s=s0+RNG()*5;while(s<s1){
      const w=11+RNG()*9,dep=16+RNG()*6;if(nearInter(s+w/2,w/2+8.5)){s+=6;continue}
      const h=7+RNG()*7,ti=[0,0,1,4,0][Math.floor(RNG()*5)],key='fac'+ti,dc=side>0?ROAD.dR+6.4+dep/2:ROAD.dL-6.4-dep/2;posAt(s+w/2,dc,v);frame(s+w/2,_f);
      const g=facadeBox(w,h,dep,ti,RNG(),RNG());g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(v.x,v.y+h/2-.1,v.z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_f.th),new THREE.Vector3(1,1,1)));(B.m[key]||(B.m[key]=[])).push(g);
      roof.box('roof',dep+.3,.7,w+.3,v.x,v.y+h+.2,v.z,_f.th);if(RNG()<.5)roof.box('roof',3,1.6,3,v.x,v.y+h+1.3,v.z,_f.th);
      const fd=side>0?ROAD.dR+6.4+.05:ROAD.dL-6.4-.05;posAt(s+w/2,fd,v);
      const sg=new THREE.PlaneGeometry(w,4.4),uvs=sg.attributes.uv;for(let i=0;i<uvs.count;i++)uvs.setXY(i,uvs.getX(i)*w/16,uvs.getY(i));
      sg.rotateY(side>0?-Math.PI/2:Math.PI/2);sg.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(v.x,v.y+2.2,v.z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_f.th),new THREE.Vector3(1,1,1)));shop.push(sg);
      s+=w+RNG()*2}}
    for(let i=0;i<5;i++){const a=B.m['fac'+i];if(a&&a.length)mesh(mergeGeometries(a),M.fac[i])}
    if(shop.length)mesh(mergeGeometries(shop),M.shop,false);
    mergeColl(roof,M).forEach(m=>grp.add(m));
  }
  mergeColl(sf,M).forEach(m=>grp.add(m));
  if(flags.length){const fm=new THREE.Mesh(mergeGeometries(flags),usaMaterial());fm.castShadow=false;grp.add(fm)}
  return grp;
}
function mergeColl(col,M){
  const out=[];for(const k in col.m){if(k==='shopdummy')continue;const a=col.m[k].filter(g=>g.attributes.position.count>0);if(!a.length)continue;
    a.forEach(g=>{g.deleteAttribute('uv')});const mat=M[k]||M.steel;
    if(k==='leaf')a.forEach(g=>{if(!g.attributes.color){const n=g.attributes.position.count;g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3).fill(.3),3))}});
    const m=new THREE.Mesh(mergeGeometries(a),mat);m.castShadow=k!=='lamp';m.receiveShadow=true;out.push(m)}
  return out;
}

/* ============================== bridge towers & cables ============================== */
export function buildBridge(){
  const M=mats(),g=new THREE.Group(),v=new THREE.Vector3(),W=new THREE.Vector3();
  const towerS=MAP.towers;
  const col=new Col();
  for(const ts of towerS){
    for(const d of[ROAD.dL-2.2,ROAD.dR+2.2]){posAt(ts,d,v);frame(ts,_f);col.box('tower',4.2,78,6,v.x,v.y+33,v.z,_f.th);col.box('tower',5,3,7,v.x,v.y+72,v.z,_f.th)}
    posAt(ts,(ROAD.dL+ROAD.dR)/2,v);col.box('tower',(ROAD.dR-ROAD.dL)+8,4,5,v.x,v.y+62,v.z,_f.th);col.box('tower',(ROAD.dR-ROAD.dL)+8,3,5,v.x,v.y+40,v.z,_f.th);
    // arch openings suggestion: dark panels
  }
  const fl=[];
  for(const ts of towerS){posAt(ts,(ROAD.dL+ROAD.dR)/2,v);frame(ts,_f);const fw=new THREE.Vector3(Math.sin(_f.th),0,Math.cos(_f.th)),lat=new THREE.Vector3(Math.cos(_f.th),0,-Math.sin(_f.th));
    col.cyl('steel',.07,.1,12,v.x,v.y+84,v.z,8);fl.push(flagGeo(5.2,3.4,flagMatrix(v.x,v.y+89.5,v.z,fw.clone().multiplyScalar(-1),lat),.16))}
  mergeColl(col,M).forEach(m=>g.add(m));
  g.add(new THREE.Mesh(mergeGeometries(fl),usaMaterial()));
  const cab=[];const top=[];
  for(const side of[-1,1]){
    const d=side<0?ROAD.dL-2.2:ROAD.dR+2.2;
    const pts=[];
    for(let s=BRIDGE[0]+40;s<=BRIDGE[1]-40;s+=25){
      let ty;
      // cable height: parabola between towers & anchors
      if(s<=towerS[0])ty=lerp(2,74,Math.pow((s-BRIDGE[0]-40)/(towerS[0]-BRIDGE[0]-40),1.7));
      else if(s>=towerS[1])ty=lerp(74,2,Math.pow((s-towerS[1])/(BRIDGE[1]-40-towerS[1]),.6));
      else{const u=(s-towerS[0])/(towerS[1]-towerS[0]);ty=74-(1-Math.pow(2*u-1,2))*58}
      posAt(s,d,W);pts.push(new THREE.Vector3(W.x,W.y+ty,W.z));
      if(Math.floor(s/25)%2===0){posAt(s,d,v);const h=new THREE.CylinderGeometry(.04,.04,ty,4);h.translate(0,ty/2,0);h.translate(v.x,v.y,v.z);cab.push(h)}
    }
    cab.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.22,6,false));
  }
  const cm=new THREE.Mesh(mergeGeometries(cab.map(c=>{c.deleteAttribute('uv');return c})),M.steel);cm.castShadow=false;g.add(cm);
  return g;
}
export function buildWater(){const m=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000),mats().water);m.rotation.x=-Math.PI/2;m.position.y=MAP.waterY;return m}
export const skylineTex=()=>MAP.kind==='mi'?textures().hills:textures().skyline;
export function buildSkyline(){const m=new THREE.Mesh(new THREE.CylinderGeometry(900,900,300,48,1,true),new THREE.MeshBasicMaterial({map:skylineTex(),transparent:true,side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false}));m.position.y=120;m.renderOrder=-5;return m}

setMap('ny');
