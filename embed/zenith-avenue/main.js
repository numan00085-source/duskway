import * as THREE from 'three';
import {buildCar,buildRickshaw,buildBus,buildTruck,CAR_SPECS} from './models.js';
import {makeSky,makeEnv} from './sky.js';
import * as W from './world.js';
import {flagTime} from './flags.js';
import {loadConcept,buildConcept,CONCEPT_DIM} from './concept.js';

const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const store={get(k,d){try{const v=localStorage.getItem('zav_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('zav_'+k,JSON.stringify(v))}catch(e){}}};
const fmt=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(2)};
const Q=new URLSearchParams(location.search);
const TEST=Q.has('t');

/* ================= vehicles ================= */
const VEH={
  vanta:{n:'Vanta GT',cls:'Turbo coupe',vmax:80,acc:10,amax:21,lwb:2.65,eng:[70,260,'sawtooth']},
  raptor:{n:'Raptor SV',cls:'Wedge supercar',vmax:90,acc:11.5,amax:24,lwb:2.7,eng:[60,330,'sawtooth']},
  meridian:{n:'Meridian RS',cls:'Rear-engine coupe',vmax:86,acc:11.5,amax:23,lwb:2.45,eng:[75,300,'square']},
  ember:{n:'Ember MP',cls:'Mid-engine hypercar',vmax:96,acc:12.5,amax:26,lwb:2.7,eng:[55,380,'sawtooth']},
  ridgeback:{n:'Ridgeback 4x4',cls:'Boxy off-roader',vmax:60,acc:7,amax:15,lwb:2.9,eng:[48,170,'sawtooth']},
  concept:{n:'Concept GT',cls:'Photoreal concept car',vmax:92,acc:11.8,amax:25,lwb:2.8,eng:[58,330,'sawtooth']},
  rick:{n:'Cycle Rickshaw',cls:'Hand-painted, pedal power',vmax:15,acc:2.2,amax:5,lwb:1.7,eng:null}
};
const ORDER=['concept','vanta','rick','ridgeback','meridian','raptor','ember'];
const PRICE={vanta:12000,rick:0,ridgeback:0,meridian:0,raptor:0,concept:0,ember:0};
const UPCOST=[2500,5000,9000];
let conceptOK=false;
const dimOf=k=>k==='concept'?CONCEPT_DIM:CAR_SPECS[k];
const PAINTS={
  vanta:['#2f5bd6','#d3d6dc','#101114','#c32b2b','#2a8f5a','#e8c21c'],
  raptor:['#f2b01e','#e5521b','#1c1d21','#e8eaee','#3b6bd8','#8a2be2'],
  meridian:['#c9ced8','#101114','#8d1c24','#1f4fb0','#e8c21c','#2b7a4b'],
  ember:['#e5521b','#c32b2b','#101114','#e8eaee','#f2b01e','#2f5bd6'],
  ridgeback:['#3b5a3f','#d9d2c0','#101114','#a8341f','#3d5f8a','#c8903a'],
  concept:['#b01212','#d3d6dc','#101114','#1f4fb0','#e8c21c','#2b7a4b'],
  rick:['#c62828','#1565c0','#2e7d32','#f9a825','#6a1b9a','#00838f']
};
const TRAFFIC_COL=['#d8dbe0','#15161a','#6e7480','#8a1f1f','#1d3b73','#c9c2b0','#2f5a3f'];
const QUAL={
  low:{pr:.7,shadow:0,chunks:5,traffic:7,name:'Low',desc:'Fastest. Best for older Chromebooks.'},
  med:{pr:1,shadow:1024,chunks:8,traffic:11,name:'Medium',desc:'Balanced. Soft shadows, longer view.'},
  high:{pr:1.5,shadow:2048,chunks:12,traffic:15,name:'High',desc:'Sharpest. Needs a good GPU.'}
};
const S=Object.assign({map:'ny',tab:'play',mode:'trial',veh:'vanta',paint:{},gfx:'auto',easy:false,quiz:true,sound:true,fps:false},store.get('settings',{}));
const saveS=()=>store.set('settings',S);
let wallet=store.get('wallet',0),owned=store.get('owned',['concept','vanta','rick']),upg=store.get('upg',{});
const ownedHas=k=>owned.includes(k),lv=(k,t)=>((upg[k]||{})[t]||0);
const usd=n=>'$'+Math.round(n).toLocaleString('en-US');
function saveEco(){store.set('wallet',wallet);store.set('owned',owned);store.set('upg',upg)}
function vdEff(k){const b=VEH[k],e=lv(k,'e'),t=lv(k,'t');return Object.assign({},b,{vmax:b.vmax*(1+.045*e),acc:b.acc*(1+.07*e),amax:b.amax*(1+.05*t)})}

/* ================= renderer / scene ================= */
const cv=$('gl');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:TEST});
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const sky=makeSky();sky.u.sunDir.value.set(.5,.26,-.8).normalize();scene.add(sky.mesh);
scene.environment=makeEnv(renderer,sky);scene.environmentIntensity=.9;
const FOG=new THREE.Color('#d39070');scene.fog=new THREE.Fog(FOG,60,700);
const hemi=new THREE.HemisphereLight('#a4b0e4','#5a463e',.8);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffb77a',3.1);sun.castShadow=true;sun.shadow.bias=-.0004;sun.shadow.normalBias=.06;
Object.assign(sun.shadow.camera,{left:-55,right:55,top:55,bottom:-55,near:1,far:260});scene.add(sun,sun.target);
const SUNV=sky.u.sunDir.value.clone();
const cam=new THREE.PerspectiveCamera(60,1,.3,2400);
const skyline=W.buildSkyline(),water=W.buildWater();scene.add(skyline,water);
let bridge=null;
const LOOK={
 ny:{top:'#16245a',mid:'#5a5f9a',hor:'#ff9a5a',sd:[.5,.26,-.8],sc:'#ffb070',fog:'#d39070',sl:'#ffb77a',si:3.1,h1:'#a4b0e4',h2:'#5a463e',hi:.8,ex:1.05,eg:0x6a584c},
 mi:{top:'#2a64c0',mid:'#7fb4e6',hor:'#d9e8ef',sd:[.45,.5,-.75],sc:'#fff0cc',fog:'#c8dbe8',sl:'#fff0d4',si:3.3,h1:'#bcd8ff',h2:'#4f6a45',hi:.95,ex:1.0,eg:0x58694a}};
function applyMap(id){
  W.setMap(id);id=W.MAP.id;const L=LOOK[id];
  sky.u.top.value.set(L.top);sky.u.mid.value.set(L.mid);sky.u.hor.value.set(L.hor);sky.u.sunCol.value.set(L.sc);sky.u.sunDir.value.set(...L.sd).normalize();SUNV.copy(sky.u.sunDir.value);
  if(scene.environment)scene.environment.dispose();scene.environment=makeEnv(renderer,sky,L.eg);
  scene.fog.color.set(L.fog);sun.color.set(L.sl);sun.intensity=L.si;hemi.color.set(L.h1);hemi.groundColor.set(L.h2);hemi.intensity=L.hi;renderer.toneMappingExposure=L.ex;
  skyline.material.map=W.skylineTex();skyline.material.needsUpdate=true;water.position.y=W.MAP.waterY;
  for(const ci of [...chunks.keys()])dropChunk(ci);
  if(bridge){scene.remove(bridge);bridge.traverse(o=>{if(o.geometry)o.geometry.dispose()})}
  bridge=W.buildBridge();scene.add(bridge);S.map=id;
}

let qKey=S.gfx==='auto'?'med':S.gfx,Qc=QUAL[qKey],prScale=1,autoPR=1;
function applyQuality(){
  qKey=S.gfx==='auto'?'med':S.gfx;Qc=QUAL[qKey];
  const dist=Qc.chunks*W.CH;scene.fog.near=dist*.2;scene.fog.far=dist*.98;
  sun.castShadow=Qc.shadow>0;if(Qc.shadow>0&&sun.shadow.mapSize.x!==Qc.shadow){sun.shadow.mapSize.set(Qc.shadow,Qc.shadow);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
  resize();
}
function resize(){
  const base=Math.min(devicePixelRatio||1,2),eff=clamp(base*Qc.pr*(S.gfx==='auto'?autoPR:1),.5,2);
  renderer.setPixelRatio(eff);renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
}
addEventListener('resize',resize);

/* ================= chunks ================= */
const chunks=new Map();
function chunkRng(ci){let a=ci*977+13;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function makeChunk(ci){if(chunks.has(ci)||ci<0||ci*W.CH>W.TOTAL)return false;const g=W.buildChunk(ci,chunkRng(ci));scene.add(g);chunks.set(ci,g);return true}
function dropChunk(ci){const g=chunks.get(ci);scene.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose()});chunks.delete(ci)}
function wantRange(s){return[Math.floor((s-220)/W.CH),Math.floor((s+Qc.chunks*W.CH)/W.CH)]}
function stream(s,max){const[a,b]=wantRange(s);let n=0;
  for(const ci of [...chunks.keys()])if(ci<a-1||ci>b+2)dropChunk(ci);
  const ord=[];for(let ci=Math.max(0,Math.floor(s/W.CH));ci<=b;ci++)ord.push(ci);for(let ci=Math.floor(s/W.CH)-1;ci>=a;ci--)ord.push(ci);
  for(const ci of ord){if(n>=max)break;if(makeChunk(ci))n++}
  return n}

/* ================= vehicles in the world ================= */
const F={},V3=new THREE.Vector3();
function place(obj,s,d,psi,yoff,rollPitch){
  W.frame(s,F);W.posAt(s,d,V3);obj.position.set(V3.x,V3.y+(yoff||0),V3.z);obj.rotation.order='YXZ';obj.rotation.set(-F.pitch,F.th-psi,0);
}
const P={key:'vanta',holder:new THREE.Group(),model:null,rig:null,s:30,d:1.75,psi:0,chi:0,v:0,st:0,ps:30,pd:1.75,ppsi:0,spec:null,L:4.7,hw:.95,lat:0,acc:0,roll:0,pit:0,crash:0,inv:0,y:0,brake:false};
scene.add(P.holder);
function buildPlayer(){
  P.holder.clear();const key=S.veh;P.key=key;P.vd=vdEff(key);
  const col=(S.paint[key])||PAINTS[key][0];
  if(key==='rick'){P.rig=buildRickshaw(col);P.model=P.rig.group;P.L=2.6;P.hw=.7}
  else if(key==='concept'){P.rig=null;P.model=buildConcept(col);P.L=CONCEPT_DIM.L;P.hw=CONCEPT_DIM.hw}
  else{P.rig=null;P.model=buildCar(key,col,{dynamic:true});P.L=CAR_SPECS[key].L;P.hw=CAR_SPECS[key].hw}
  P.wA=0;P.model.traverse(o=>{if(o.isMesh){o.castShadow=true}});
  P.holder.add(P.model);
}

/* ---- traffic ---- */
const TR=[];let trReady=false;
const SAMEL=[-3.5,0,3.5],ONCL=[-7.75,-11.25,-14.75];
function buildTraffic(){
  const defs=[['taxi','#f7b600',4.9,1],['sedan',null,4.7,1],['suv',null,4.9,1],['taxi','#f7b600',4.9,1],['sedan',null,4.7,1],['suv',null,4.9,1],['sedan',null,4.7,1],['bus',null,11.5,1.3],
    ['taxi','#f7b600',4.9,1],['suv',null,4.9,1],['truck',null,8,1.25],['sedan',null,4.7,1],['taxi','#f7b600',4.9,1],['suv',null,4.9,1],['sedan',null,4.7,1],['bus',null,11.5,1.3]];
  defs.forEach(([k,c,L,hw],i)=>{
    let g;if(k==='bus')g=buildBus();else if(k==='truck')g=buildTruck(TRAFFIC_COL[i%TRAFFIC_COL.length]);else g=buildCar(k,c||TRAFFIC_COL[(i*3)%TRAFFIC_COL.length]);
    const o=new THREE.Group();o.add(g);g.traverse(m=>{if(m.isMesh)m.castShadow=true});o.visible=false;scene.add(o);
    const sp=CAR_SPECS[k];TR.push({o,k,L:sp?sp.L:L,hw:sp?sp.hw:hw,s:0,d:0,v:0,dir:1,vt:0,on:false,ps:0});
  });
  trReady=true;
}
function laneFree(s,d,dir,L,ignore){for(const t of TR){if(t===ignore||!t.on)continue;if(Math.abs(t.d-d)<1.5&&Math.abs(t.s-s)<(t.L+L)/2+26)return false}return Math.abs(P.d-d)>2||Math.abs(P.s-s)>40}
function spawn(t,first){
  for(let i=0;i<8;i++){
    const onc=Math.random()<.4;const lanes=onc?ONCL:SAMEL;const d=lanes[Math.floor(Math.random()*3)];
    const s=P.s+(first?90+Math.random()*(Qc.chunks*W.CH*.8):(onc?260+Math.random()*220:200+Math.random()*220));
    if(s>W.ROUTE_LEN+200||s<110)continue;
    if(!laneFree(s,d,onc?-1:1,t.L,t))continue;
    t.s=s;t.ps=s;t.d=d;t.ahead=s>P.s;t.dir=onc?-1:1;t.vt=onc?(15+Math.random()*9):(11+Math.random()*9);t.v=t.vt;t.on=true;t.o.visible=true;
    if(t.k==='bus'||t.k==='truck'){t.vt*=.8;t.v=t.vt}
    return true}
  t.on=false;t.o.visible=false;return false}
function stepTraffic(dt){
  const n=Qc.traffic;
  TR.forEach((t,i)=>{
    if(i>=n){t.on=false;t.o.visible=false;return}
    if(!t.on){if(S_state==='racing'||S_state==='countdown'||S_state==='finished')spawn(t,false);return}
    t.ps=t.s;
    // car following (same direction)
    let vt=t.vt;
    for(const o of TR){if(o===t||!o.on||o.dir!==t.dir||Math.abs(o.d-t.d)>1.6)continue;const gap=(o.s-t.s)*t.dir-(o.L+t.L)/2;if(gap>0&&gap<24)vt=Math.min(vt,o.vt*.9)}
    if(t.dir>0){const gap=P.s-t.s-(P.L+t.L)/2;if(gap>0&&gap<24&&Math.abs(P.d-t.d)<1.8)vt=Math.min(vt,Math.max(3,P.v*.9))}
    t.v+=clamp(vt-t.v,-9*dt,3*dt);
    t.s+=t.dir*t.v*dt;
    if(t.s<P.s-130||t.s>P.s+Qc.chunks*W.CH+160)spawn(t,false);
  });
}
function placeTraffic(alpha){
  for(const t of TR){if(!t.on)continue;const s=lerp(t.ps,t.s,alpha);place(t.o,s,t.d,t.dir>0?0:Math.PI)}
}

/* ================= game state ================= */
let S_state='loading',G={cash:0,combo:0,comboT:0,earnLog:[],t:0,crashes:0,penalty:0,final:0,finLen:W.ROUTE_LEN,best:0,mode:'trial',cd:0,wrap:0,lastToast:0};
const KEYS={},TCH={};
let camMode=0,camYaw=0,camY=0,shake=0,fovNow=62,camSnap=true;
const finLenFor=k=>k==='rick'?1500:W.ROUTE_LEN;
const bestKey=()=>'best_'+(S.map&&S.map!=='ny'?S.map+'_':'')+S.veh;

function bank(){if(G.cash>0){wallet+=Math.floor(G.cash);G.banked=(G.banked||0)+Math.floor(G.cash);G.cash=0}store.set('pending',0);saveEco()}
function savePending(){if(G.cash>0&&(S_state==='racing'||S_state==='paused'||S_state==='countdown'||S_state==='finished'))store.set('pending',Math.floor(G.cash))}
addEventListener('pagehide',savePending);document.addEventListener('visibilitychange',()=>{if(document.hidden)savePending()});
function earn(n,label){G.cash+=n;G.earnRun=(G.earnRun||0)+n;if(label){const el=$('earn');el.textContent='+'+usd(n)+'  '+label;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}}
function resetRun(){
  bank();G.banked=0;G.earnRun=0;
  buildPlayer();
  P.s=P.ps=40;P.d=P.pd=1.75;P.psi=P.ppsi=0;P.chi=0;P.v=0;P.st=0;P.crash=0;P.inv=0;P.lat=0;P.acc=0;P.roll=0;P.pit=0;
  G.t=0;G.crashes=0;G.penalty=0;G.final=0;G.mode=S.mode;G.finLen=finLenFor(S.veh);G.best=store.get(bestKey(),0);G.wrap=0;
  for(const t of TR){t.on=false;t.o.visible=false}
  stream(P.s,99);for(let i=0;i<Math.min(Qc.traffic,TR.length);i++)spawn(TR[i],true);
  camSnap=true;
  updateHud(true);
}

/* ================= physics ================= */
let tick=0;
function inputs(){
  let L=KEYS.arrowleft||KEYS.a||TCH.left,Rr=KEYS.arrowright||KEYS.d||TCH.right,up=KEYS.arrowup||KEYS.w||TCH.up,dn=KEYS.arrowdown||KEYS.s||TCH.down,hb=KEYS[' ']||TCH.hb;
  let steer=(Rr?1:0)-(L?1:0),gas=up?1:0,brk=dn?1:0;
  const gp=(navigator.getGamepads&&navigator.getGamepads()[0]);
  if(gp){const ax=gp.axes[0]||0;if(Math.abs(ax)>.12)steer=clamp(ax,-1,1);const rt=gp.buttons[7]?gp.buttons[7].value:0,lt=gp.buttons[6]?gp.buttons[6].value:0;if(rt>.05)gas=Math.max(gas,rt);if(lt>.05)brk=Math.max(brk,lt);if(gp.buttons[0]&&gp.buttons[0].pressed)gas=1;if(gp.buttons[1]&&gp.buttons[1].pressed)brk=1;if(gp.buttons[2]&&gp.buttons[2].pressed)hb=true}
  if(S.easy&&!brk)gas=Math.max(gas,.85);
  return{steer,gas,brk,hb:!!hb}
}
function autopilot(){
  // drive the lane with the most room, brake for curves and traffic (used by tests)
  let tgt=1.75,best=-1;
  for(const ln of SAMEL){let room=999;for(const t of TR){if(!t.on||t.dir<0)continue;if(Math.abs(t.d-ln)<2){const g=t.s-P.s;if(g>-14&&g<90)room=Math.min(room,g+14)}}
    const sc=room-Math.abs(ln-P.d)*3;if(sc>best){best=sc;tgt=ln}}
  const psiD=clamp((tgt-P.d)*.07,-.22,.22);
  W.frame(P.s,F);
  const ff=Math.atan(-F.k*P.vd.lwb)/.45;
  const steer=clamp(ff+(psiD-P.psi)*2.2,-1,1);
  const vc=Math.sqrt(P.vd.amax*.62/Math.max(Math.abs(F.k),1e-4));
  let vmx=Math.min(P.vd.vmax*.85,vc);
  for(const t of TR){if(t.on&&t.dir>0&&Math.abs(t.d-P.d)<2.2){const g=t.s-P.s-(t.L+P.L)/2;if(g>0&&g<45)vmx=Math.min(vmx,t.v*.9+Math.max(0,g-12)*.3)}}
  return{steer,gas:P.v<vmx?1:0,brk:P.v>vmx*1.08?1:0,hb:false}
}
function physics(dt,inp){
  const vd=P.vd,v=P.v;W.frame(P.s,F);const k=F.k;
  // steering input smoothing (faster return than turn-in)
  const tgt=inp.steer,rate=(Math.abs(tgt)>Math.abs(P.st)&&tgt*P.st>=0)?(3.4+2/(1+v*.08)):6;
  P.st+=clamp(tgt-P.st,-rate*dt,rate*dt);
  // longitudinal
  const frac=v/vd.vmax;let a=0;
  if(inp.gas)a+=vd.acc*inp.gas*(1-Math.pow(frac,1.6))*(frac<.04&&P.key!=='rick'?1.2:1);
  if(inp.brk){a-=(v>.5?(P.key==='rick'?5:24):0)}
  a-=.5+v*v*(P.key==='rick'?.012:.0016)*.2+v*.02;
  if(inp.hb){a-=5;}
  const off=P.d<-16.8||P.d>5.6;if(off)a-=14*(v>2?1:0)*(P.key==='ridgeback'?.5:1);
  const slip=P.psi-P.chi;
  a-=Math.abs(Math.sin(slip))*v*1.1;
  if(P.key==='rick'&&inp.gas&&v>3)a-=0;
  let vn=v+a*dt;if(inp.brk&&vn<0)vn=0;if(vn<0)vn=0;P.acc=(vn-v)/dt;P.v=vn;P.brake=!!inp.brk&&v>1;
  // yaw
  const wLim=Math.min(v/vd.lwb*Math.tan(.5),vd.amax*(inp.hb?1.35:1)/Math.max(v,2));
  const wr=P.st*wLim;
  const sdot=P.v*Math.cos(P.chi)/(1+k*P.d);
  P.psi+=wr*dt+k*sdot*dt;
  const gr=(inp.hb?2.4:Math.max(5.2,10-v*.07))*(P.key==='rick'?.8:1);
  P.chi+=(gr*(P.psi-P.chi)*dt)+k*sdot*dt;
  P.psi=clamp(P.psi,-1.5,1.5);P.chi=clamp(P.chi,-1.4,1.4);
  P.s+=sdot*dt;P.d+=P.v*Math.sin(P.chi)*dt;
  P.lat=P.v*wr;
  // curb / wall
  const lo=-17.3,hi=6.1;
  if(P.d<lo||P.d>hi){const sg=P.d<lo?1:-1;P.d=P.d<lo?lo:hi;if(P.v>4&&P.inv<=0){hitWall(P.v)}P.psi*=.55;P.chi=P.chi*.4;P.psi+=sg*.04;P.v*=Math.pow(.25,dt*3)}
  // traffic
  P.inv-=dt;
  if(P.inv<=0){for(const t of TR){if(!t.on)continue;const ds=t.s-P.s,dd=t.d-P.d;
    const hl=(t.L+P.L)/2*.9+Math.abs(Math.sin(P.psi))*P.hw,hwid=(t.hw+P.hw)*.93+Math.abs(Math.sin(P.psi))*P.L*.35;
    if(Math.abs(ds)<hl&&Math.abs(dd)<hwid){hitCar(t,ds,dd);break}}}
  W.frame(P.s,F);P.y=0;
  // visuals
  const tr=Math.min(1,P.v/6);
  P.roll=lerp(P.roll,clamp(P.lat*.0022,-.07,.07)*tr,1-Math.exp(-dt*8));
  P.pit=lerp(P.pit,clamp(-P.acc*.0032,-.035,.03),1-Math.exp(-dt*6));
  if(off)P.y=Math.sin(tick*.9)*.012*Math.min(1,P.v/10);
}
function earnings(dt){
  const mul=(P.key==='rick'?2.2:1)*(G.mode==='free'?.5:1),ds=Math.max(0,P.s-P.ps);
  G.cash+=ds*.5*clamp(P.v/30,.4,1.6)*mul;
  const sl=Math.abs(P.psi-P.chi);if(sl>.2&&P.v>15&&P.st!==0){G.cash+=16*dt*mul;if(tick%60===0)toast('DRIFT',500)}
  for(const t of TR){if(!t.on)continue;const nowAhead=t.s>P.s;
    if(t.ahead&&!nowAhead){t.ahead=false;const dd=Math.abs(t.d-P.d);
      if(t.dir>0&&P.v>t.v+3&&dd<4.4){if(dd<2.7)earn(60*mul,'CLOSE CALL');else earn(25*mul,'OVERTAKE')}
      else if(t.dir<0&&dd<3.7&&P.inv<=0)earn(120*mul,'ONCOMING!')}
    else if(!t.ahead&&nowAhead&&Math.abs(t.s-P.s)>60)t.ahead=true}
}
function hitWall(v){G.cash=Math.max(0,G.cash-80);G.crashes++;G.penalty+=1;shake=Math.min(1,v/30);thump(v/40);toast('SCRAPE  +1 s',900);$('crashN').textContent=G.crashes;P.inv=.5;sparks()}
function hitCar(t,ds,dd){
  const rel=Math.abs(P.v*Math.cos(P.chi)-t.dir*t.v);
  G.cash=Math.max(0,G.cash-150);G.crashes++;G.penalty+=2;P.inv=1.1;shake=Math.min(1,.3+rel/35);thump(rel/30);$('crashN').textContent=G.crashes;
  if(t.dir>0){P.v=Math.max(2,Math.min(P.v,t.v*.9+rel*.18))*.8;t.v+=Math.min(4,rel*.1)}
  else{P.v*=.35;t.v=Math.max(5,t.v*.6)}
  P.d+=(dd>0?-1:1)*Math.min(1.2,.3+rel*.02);P.psi+=(dd>0?-1:1)*.06;
  toast('CRASH  +2 s',1100);document.getElementById('flash').style.opacity=.35;setTimeout(()=>$('flash').style.opacity=0,70)}
function sparks(){}

/* ================= game flow ================= */
function startRun(){
  if(!ownedHas(S.veh)){return}
  cam.clearViewOffset();cam.fov=60;cam.updateProjectionMatrix();hideModal();$('menu').hidden=true;$('hud').hidden=false;resetRun();$('touch').classList.toggle('on',matchMedia('(pointer:coarse)').matches);
  S_state='countdown';G.cd=3.2;$('stageName').textContent=W.DISTRICTS[0][0];
  audioStart();
}
function toMenu(){bank();hideModal();S_state='menu';$('hud').hidden=true;$('menu').hidden=false;$('touch').classList.remove('on');S.mode=S.mode;buildPlayer();P.s=P.ps=60;P.d=P.pd=1.75;P.psi=P.ppsi=0;P.v=0;stream(P.s,99);refreshMenu()}
function update(dt){
  tick++;
  if(S_state==='menu'){return}
  if(S_state==='paused')return;
  let inp=TEST&&Q.get('ap')?autopilot():inputs();
  P.ppsi=P.psi;P.ps=P.s;P.pd=P.d;
  if(S_state==='countdown'){
    const c0=Math.ceil(G.cd);G.cd-=dt;const c1=Math.ceil(G.cd);
    if(c1!==c0){if(c1>0){showCount(String(c1));tone(440,.15,'square',.12)}else{showCount('GO');tone(880,.4,'square',.15);toast('Pedal to the metal!',900)}}
    if(G.cd<=0)S_state='racing';
    physics(dt,{steer:0,gas:inp.gas&&G.cd<.25?1:0,brk:0,hb:false});P.v=Math.min(P.v,0);
    stepTraffic(dt);return}
  if(S_state==='racing'){
    G.t+=dt;if(tick%90===0)savePending();
    physics(dt,inp);stepTraffic(dt);earnings(dt);
    if(G.mode==='free'&&P.s>W.ROUTE_LEN-60){wrapRoute()}
    if(G.mode==='trial'&&P.s>=G.finLen){finish()}
  }else if(S_state==='finished'){
    physics(dt,{steer:0,gas:0,brk:1,hb:false});stepTraffic(dt);
  }
}
let wrapping=false;
function wrapRoute(){if(wrapping)return;wrapping=true;const f=$('fade');f.style.opacity=1;setTimeout(()=>{P.s=P.ps=120;for(const t of TR){t.on=false;t.o.visible=false}stream(P.s,99);for(let i=0;i<Math.min(Qc.traffic,TR.length);i++)spawn(TR[i],true);camSnap=true;f.style.opacity=0;wrapping=false},450)}
function finish(){
  S_state='finished';G.final=G.t+G.penalty;
  const par=G.finLen/(P.vd.vmax*.6),bonus=1500+Math.max(0,par-G.final)*25;earn(bonus,'FINISH BONUS');bank();tone(660,.5,'triangle',.18);
  const nb=!G.best||G.final<G.best;if(nb){G.best=G.final;store.set(bestKey(),G.final)}
  G.newBest=nb;setTimeout(showResults,1700);
}
function showResults(){
  if(S_state!=='finished')return;
  showModal(`<h3>${G.newBest?'New best!':'Finish line'}</h3><div class="grid2"><div class="kv"><small>DRIVE TIME</small><b>${fmt(G.t)}</b></div><div class="kv"><small>PENALTIES (${G.crashes})</small><b>+${G.penalty.toFixed(0)} s</b></div><div class="kv"><small>FINAL TIME</small><b>${fmt(G.final)}</b></div><div class="kv"><small>BEST · ${VEH[S.veh].n}</small><b>${fmt(G.best)}</b></div><div class="kv"><small>CASH EARNED</small><b style="color:#86efac">+${usd(G.banked)}</b></div><div class="kv"><small>WALLET</small><b>${usd(wallet)}</b></div></div>
  <div class="btns">${S.quiz?'<button class="go" data-a="quiz">PIT QUIZ −1 s each</button>':''}<button class="${S.quiz?'btn2':'go'}" data-a="restart">Drive again</button><button class="btn2" data-a="menu">Menu</button></div>`)}

/* ================= HUD ================= */
let hudT=0;
function updateHud(force){
  const mph=Math.round(P.v*2.23694);$('spd').textContent=mph;
  const vd=P.vd,fr=P.v/vd.vmax,gi=P.key==='rick'?0:Math.min(5,Math.floor(fr*6.3)),within=P.key==='rick'?fr:fr*6.3-gi;
  $('gear').textContent=P.v<.3?'N':(gi+1);$('rpmBar').style.width=(clamp(P.key==='rick'?fr:.2+.8*within,0,1)*100)+'%';
  $('timeNow').textContent=fmt(S_state==='finished'?G.final:G.t+G.penalty);
  $('timeSub').textContent=G.best?'Best '+fmt(G.best)+(G.penalty?'  ·  +'+G.penalty+' s penalties':''):(G.penalty?'+'+G.penalty+' s penalties':'');
  $('progBar').style.width=clamp(P.s/G.finLen*100,0,100)+'%';
  let nm=W.DISTRICTS[0][0];for(const[n,s]of W.DISTRICTS)if(P.s>=s)nm=n;$('stageName').textContent=nm;
  $('stageSub').textContent=(G.mode==='trial'?Math.max(0,(G.finLen-P.s)/1609.34).toFixed(1)+' mi to the finish':'Free drive · loops forever');
  $('cashBox').textContent=usd(wallet+G.cash);$('runBox').textContent=G.cash>0?'+'+usd(G.cash)+' this run':'';
  $('posBox').innerHTML=Math.round(P.v*3.6)+' <small>km/h</small>';
}
function toast(msg,dur){const el=$('toast');el.textContent=msg;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),dur||1400)}
function showCount(t){const el=$('count');el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
const modal=$('modal'),panel=$('panel');
function showModal(h){panel.innerHTML=h;modal.hidden=false}function hideModal(){modal.hidden=true}

/* ================= quiz ================= */
const QBANK=[
 {q:'A car drives 60 mph for 2 hours. How far does it go?',o:['120 miles','62 miles','30 miles','240 miles'],a:0,w:'Distance = speed × time = 60 × 2 = 120 miles.'},
 {q:'Which formula gives average speed?',o:['Distance ÷ time','Time ÷ distance','Distance × time','Mass × speed'],a:0,w:'Speed is how much distance you cover per unit of time.'},
 {q:'You double your speed. About how much longer does it take to stop?',o:['4 times the distance','2 times the distance','Same distance','Half the distance'],a:0,w:'Braking distance grows with speed squared, so 2× speed means about 4× the distance.'},
 {q:'A car travels 150 miles in 3 hours. What is its average speed?',o:['50 mph','450 mph','153 mph','30 mph'],a:0,w:'150 miles ÷ 3 hours = 50 mph.'},
 {q:'Which Great Lake is entirely inside the United States?',o:['Lake Michigan','Lake Erie','Lake Huron','Lake Ontario'],a:0,w:'Michigan is the only Great Lake with no Canadian shoreline.'},
 {q:'Which Great Lake is the largest by surface area?',o:['Lake Superior','Lake Michigan','Lake Erie','Lake Ontario'],a:0,w:'Lake Superior is the largest freshwater lake in the world by surface area.'},
 {q:'How many Great Lakes are there?',o:['5','4','6','3'],a:0,w:'Superior, Michigan, Huron, Erie and Ontario. Remember HOMES.'},
 {q:'In a curve your body feels pushed toward the outside. Why?',o:['Inertia: you want to keep going straight','The car is magnetic','Gravity turns sideways','The seat pushes you out'],a:0,w:'Inertia is the tendency of an object to keep moving in a straight line unless a force changes it.'},
 {q:'Kinetic energy depends on speed squared. Double the speed and the energy is…',o:['4 times bigger','2 times bigger','The same','8 times bigger'],a:0,w:'(2v)² = 4v², so doubling speed quadruples the energy.'},
 {q:'Why are road curves often banked (tilted)?',o:['To help the car turn and resist sliding','To make water collect','To slow the car down','For decoration'],a:0,w:'Banking lets part of the road\'s push act toward the center of the curve.'}];
let QZ=null;
function startQuiz(){const R=QBANK.slice().sort(()=>Math.random()-.5).slice(0,5).map(q=>{const idx=q.o.map((_,i)=>i).sort(()=>Math.random()-.5);return{q:q.q,o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a),w:q.w}});QZ={q:R,i:0,ok:0,done:false};drawQ()}
function drawQ(){const q=QZ.q[QZ.i];showModal(`<div class="note">Pit quiz · question ${QZ.i+1} of 5 · each correct answer takes 1 s off your final time</div><h3 style="font-size:20px;font-style:normal">${q.q}</h3><div>${q.o.map((o,i)=>`<button class="opt" data-a="ans" data-i="${i}">${o}</button>`).join('')}</div>`)}
function answer(i){if(QZ.done)return;QZ.done=true;const q=QZ.q[QZ.i];if(i===q.a)QZ.ok++;
  panel.querySelectorAll('.opt').forEach((b,k)=>{b.classList.add(k===q.a?'ok':k===i?'no':'x');b.disabled=true});
  panel.insertAdjacentHTML('beforeend',`<div class="why"><b>${i===q.a?'Correct!':'Not quite.'}</b> ${q.w}</div><div class="btns"><button class="go" data-a="next">${QZ.i<4?'NEXT':'SEE SCORE'}</button></div>`);if(i===q.a)tone(880,.2,'triangle',.18);else tone(200,.25,'sawtooth',.1)}
function nextQ(){QZ.done=false;if(QZ.i<4){QZ.i++;drawQ();return}
  const adj=Math.max(0,G.final-QZ.ok);const nb=(!store.get(bestKey(),0)||adj<store.get(bestKey(),0));if(adj<G.best||!G.best){G.best=adj;store.set(bestKey(),adj)}
  showModal(`<h3>Quiz score ${QZ.ok}/5</h3><div class="grid2"><div class="kv"><small>FINAL TIME</small><b>${fmt(G.final)}</b></div><div class="kv"><small>STUDY BONUS</small><b>−${QZ.ok}.0 s</b></div></div><div class="kv"><small>ADJUSTED TIME</small><b>${fmt(adj)}</b></div><div class="btns"><button class="go" data-a="restart">Drive again</button><button class="btn2" data-a="menu">Menu</button></div>`)}

/* ================= audio ================= */
let AC=null,master,o1,o2,ef,eg,wg,wn,noiseBuf,tg;
function audioStart(){
  if(AC){if(AC.state==='suspended')AC.resume();return}
  try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=S.sound?.6:0;master.connect(AC.destination);
    noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    o1=AC.createOscillator();o2=AC.createOscillator();ef=AC.createBiquadFilter();ef.type='lowpass';ef.frequency.value=900;eg=AC.createGain();eg.gain.value=0;
    o1.connect(ef);o2.connect(ef);ef.connect(eg);eg.connect(master);o1.start();o2.start();
    wn=AC.createBufferSource();wn.buffer=noiseBuf;wn.loop=true;const wf=AC.createBiquadFilter();wf.type='bandpass';wf.frequency.value=700;wf.Q.value=.5;wg=AC.createGain();wg.gain.value=0;wn.connect(wf);wf.connect(wg);wg.connect(master);wn.start();
    const sn=AC.createBufferSource();sn.buffer=noiseBuf;sn.loop=true;const sf=AC.createBiquadFilter();sf.type='bandpass';sf.frequency.value=2400;sf.Q.value=4;tg=AC.createGain();tg.gain.value=0;sn.connect(sf);sf.connect(tg);tg.connect(master);sn.start();
  }catch(e){AC=null}
}
function tone(f,d,type,v,f2){if(!AC||!S.sound)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
function thump(k){if(!AC||!S.sound)return;const t=AC.currentTime,s=AC.createBufferSource();s.buffer=noiseBuf;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=380+k*500;const g=AC.createGain();g.gain.setValueAtTime(.35+.5*Math.min(1,k),t);g.gain.exponentialRampToValueAtTime(.001,t+.45);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+.5);tone(90,.3,'sine',.4,40)}
function audioUpdate(inp){
  if(!AC)return;const t=AC.currentTime,run=(S_state==='racing'||S_state==='finished'||S_state==='countdown');const vd=P.vd;
  if(vd.eng){const fr=P.v/vd.vmax,gi=Math.min(5,Math.floor(fr*6.3)),w=fr*6.3-gi,rpm=.2+.8*(w*.8+(inp&&inp.gas?.2:0));
    o1.type=vd.eng[2];o2.type='square';const f=vd.eng[0]+rpm*vd.eng[1]+gi*8;o1.frequency.setTargetAtTime(f,t,.05);o2.frequency.setTargetAtTime(f*.5,t,.05);ef.frequency.setTargetAtTime(400+rpm*1300,t,.06);
    eg.gain.setTargetAtTime(run&&S_state!=='paused'?.045+(inp&&inp.gas?.06:0)+fr*.03:0,t,.08)}
  else eg.gain.setTargetAtTime(0,t,.1);
  wg.gain.setTargetAtTime(run?Math.pow(P.v/Math.max(30,vd.vmax),1.6)*.26+(vd.eng?0:P.v*.004):0,t,.1);
  const sl=Math.abs(P.psi-P.chi);tg.gain.setTargetAtTime(run&&P.v>8?clamp((sl-.12)*.5,0,.12):0,t,.05);
}

/* ================= camera ================= */
function updateCamera(dt,alpha){
  const s=lerp(P.ps,P.s,alpha),d=lerp(P.pd,P.d,alpha),psi=lerp(P.ppsi,P.psi,alpha);
  W.frame(s,F);const th=F.th;
  const yawT=th-(psi*.3+P.chi*.7);
  let dy=yawT-camYaw;while(dy>Math.PI)dy-=2*Math.PI;while(dy<-Math.PI)dy+=2*Math.PI;
  if(camSnap){camYaw=yawT;camY=F.y;camSnap=false;dy=0}
  camYaw+=dy*(1-Math.exp(-dt*(camMode===1?14:5.5)));
  W.posAt(s,d,V3);const px=V3.x,py=V3.y,pz=V3.z;
  const rick=P.key==='rick';
  const fx=Math.sin(camYaw),fz=Math.cos(camYaw);
  const spf=clamp(P.v/P.vd.vmax,0,1);
  let back,up,look,fovT;
  if(camMode===0){back=(rick?5.2:6.2+P.L*.12)+spf*.8;up=rick?2.3:1.85+spf*.2;look=10;fovT=58+spf*18}
  else if(camMode===1){ // hood / cockpit
    back=rick?-.05:-(P.L*.08);up=rick?1.62:1.18;look=30;fovT=70+spf*12}
  else {back=10.5+spf*2;up=3.6;look=12;fovT=56+spf*14}
  camY=lerp(camY,py,1-Math.exp(-dt*10));
  let cx=px-fx*back,cz=pz-fz*back,cy=camY+up+Math.sin(tick*.5)*0;
  if(camMode===1){const yawV=th-psi;cx=px+Math.sin(yawV)*(-back)+Math.cos(yawV)*(-.0);cz=pz+Math.cos(yawV)*(-back)}
  if(shake>0){shake=Math.max(0,shake-dt*2.5);cx+=(Math.random()-.5)*shake*.5;cy+=(Math.random()-.5)*shake*.4;cz+=(Math.random()-.5)*shake*.5}
  if(spf>.7){cy+=(Math.random()-.5)*(spf-.7)*.05}
  cam.position.set(cx,cy,cz);
  W.posAt(s+look,d,V3);const ty=V3.y+(camMode===0?1.0:1.3);
  cam.lookAt(px+fx*look+(camMode===0?0:0),camMode===1?py+1.25:ty,pz+fz*look);
  fovNow=lerp(fovNow,fovT,1-Math.exp(-dt*3));if(Math.abs(cam.fov-fovNow)>.05){cam.fov=fovNow;cam.updateProjectionMatrix()}
  // sun + sky follow
  sun.position.set(px+SUNV.x*120,py+SUNV.y*120+10,pz+SUNV.z*120);sun.target.position.set(px+fx*20,py,pz+fz*20);
  sky.mesh.position.copy(cam.position);skyline.position.x=cam.position.x;skyline.position.z=cam.position.z;skyline.position.y=cam.position.y+110;water.position.x=cam.position.x;water.position.z=cam.position.z;
}
function poseVehicle(alpha){
  const s=lerp(P.ps,P.s,alpha),d=lerp(P.pd,P.d,alpha),psi=lerp(P.ppsi,P.psi,alpha);
  const off=d<-16.8||d>5.6;
  place(P.holder,s,d,psi,(off?.14:0)+P.y);
  if(P.model){P.model.rotation.set(P.pit,0,P.roll)}
  const dist=P.v*(1/60);
  if(P.rig){P.rig.update(dist,-P.st*.35,1/60,P.v)}
  else if(P.model&&P.model.userData.conceptSpin){const u=P.model.userData;P.wA+=dist/CONCEPT_DIM.R;for(const w of u.spin)u.spinTo(w,P.wA);for(const pv of u.pivots)if(pv.front)pv.pivot.rotation.y=-P.st*.4;
    for(const m of u.tailMats)m.emissiveIntensity=P.brake?4:1}
  else if(P.model&&P.model.userData.spin){const u=P.model.userData;for(const w of u.spin)w.rotation.x+=dist/(CAR_SPECS[P.key].R||.33);for(const pv of(u.pivots||[]))if(pv.front)pv.pivot.rotation.y=-P.st*.42;
    if(u.tail&&u.tail.material)u.tail.material.emissiveIntensity=P.brake?3.2:.9}
}

/* ================= menu ================= */
let orbit=0;
function refreshMenu(){
  const tabs=[['play','1  Map & mode'],['car','2  Vehicle'],['set','3  Settings']];
  $('tabs').innerHTML=tabs.map(([k,n])=>`<button class="tab ${S.tab===k?'on':''}" data-tab="${k}">${n}</button>`).join('');
  for(const k of['play','car','set'])$('pane_'+k).hidden=S.tab!==k;
  $('maps').innerHTML=Object.values(W.MAPS).map(m=>`<button class="card mapc ${S.map===m.id?'on':''}" data-map="${m.id}" style="--bg:url(./assets/map_${m.id}.jpg)"><span class="cls">${m.id==='ny'?'City · golden hour':'Nature · sunny day'}</span><b>${m.name}</b><small>${m.sub}</small></button>`).join('');
  const modes=[['trial','Time Trial','Beat your best. Crashes add seconds.'],['free','Free Drive','Cruise forever, no clock pressure.']];
  $('modes').innerHTML=modes.map(([k,n,d])=>`<button class="card ${S.mode===k?'on':''}" data-m="${k}"><b>${n}</b><small>${d}</small></button>`).join('');
  $('carsRow').innerHTML=ORDER.map(k=>{const v=VEH[k],sp=Math.round(v.vmax/96*100),ac=Math.round(v.acc/12.5*100),gp=Math.round(v.amax/26*100);
    const own=ownedHas(k);
    return`<button class="card ${S.veh===k?'on':''} ${own?'':'locked'}" data-c="${k}"><span class="cls">${v.cls}</span><b>${v.n} ${own?'':'<span class="price">🔒 '+usd(PRICE[k])+'</span>'}</b><div class="st"><span>SPD</span><div class="bar"><i style="width:${sp}%"></i></div><span>ACC</span><div class="bar"><i style="width:${ac}%"></i></div><span>GRIP</span><div class="bar"><i style="width:${gp}%"></i></div></div></button>`}).join('');
  $('wallet').textContent=usd(wallet);
  const k0=S.veh,own0=ownedHas(k0);let shop='';
  if(!own0){const need=PRICE[k0]-wallet;shop=`<div class="shoprow"><div><b>${VEH[k0].n}</b> is locked. Earn dollars driving, then buy it.</div>${need<=0?`<button class="go sm" data-buy="${k0}">Buy ${usd(PRICE[k0])}</button>`:`<button class="btn2" disabled>Need ${usd(need)} more</button>`}</div>`}
  else{const row=(t,label)=>{const l=lv(k0,t);return`<div class="shoprow"><div><b>${label}</b> · Lv ${l}/3</div>${l>=3?'<button class="btn2" disabled>MAX</button>':(wallet>=UPCOST[l]?`<button class="go sm" data-up="${t}">Upgrade ${usd(UPCOST[l])}</button>`:`<button class="btn2" disabled>${usd(UPCOST[l])}</button>`)}</div>`};
    shop=row('e','Engine')+row('t','Tires')}
  $('shop').innerHTML=shop;
  $('startBtn').textContent=own0?'START ENGINE':'LOCKED — BUY TO DRIVE';$('mapName').textContent=W.MAP.name+' · '+VEH[S.veh].n;$('startBtn').style.opacity=own0?1:.5;
  $('paints').innerHTML=PAINTS[S.veh].map(c=>`<button class="sw ${(S.paint[S.veh]||PAINTS[S.veh][0])===c?'on':''}" data-p="${c}" style="background:${c}" aria-label="Paint ${c}"></button>`).join('');
  $('gfx').innerHTML=[['auto','Auto'],['low','Low'],['med','Medium'],['high','High']].map(([k,n])=>`<button class="pill ${S.gfx===k?'on':''}" data-g="${k}">${n}</button>`).join('');
  $('gfxNote').textContent=S.gfx==='auto'?'Auto starts on Medium and lowers or raises sharpness to keep the frame rate smooth.':QUAL[S.gfx].desc;
  const O=[['easy','Easy mode (auto-gas)',S.easy],['quiz','Pit quiz after the run',S.quiz],['sound','Sound',S.sound],['fps','FPS counter',S.fps]];
  $('opts').innerHTML=O.map(([k,n,on])=>`<button class="pill ${on?'on':''}" data-o="${k}">${n}</button>`).join('');
  const b=store.get(bestKey(),0);$('bestLine').textContent=b?'Your best in the '+VEH[S.veh].n+': '+fmt(b):(S.veh==='rick'?'Rickshaw run is a short 0.9-mile course.':'No time set yet in the '+VEH[S.veh].n+'.');
}
let building=false;
function swapVehicle(){buildPlayer();P.s=P.ps=60;P.d=P.pd=1.75;P.psi=P.ppsi=0;P.v=0}
$('menu').addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;audioStart();
  if(t.dataset.tab){S.tab=t.dataset.tab}
  else if(t.dataset.map){if(S.map!==t.dataset.map){applyMap(t.dataset.map);P.s=P.ps=60;stream(P.s,99);swapVehicle()}}
  else if(t.dataset.m){S.mode=t.dataset.m}
  else if(t.dataset.c){S.veh=t.dataset.c;swapVehicle()}
  else if(t.dataset.buy){const k=t.dataset.buy;if(wallet>=PRICE[k]&&!ownedHas(k)){wallet-=PRICE[k];owned.push(k);saveEco();tone(660,.3,'triangle',.2,990)}}
  else if(t.dataset.up){const k=S.veh,tp=t.dataset.up,l=lv(k,tp);if(l<3&&wallet>=UPCOST[l]){wallet-=UPCOST[l];(upg[k]=upg[k]||{})[tp]=l+1;saveEco();tone(520,.25,'square',.12,880);P.vd=vdEff(k)}}
  else if(t.dataset.p){S.paint[S.veh]=t.dataset.p;swapVehicle()}
  else if(t.dataset.g){S.gfx=t.dataset.g;autoPR=1;applyQuality()}
  else if(t.dataset.o){const k=t.dataset.o;S[k]=!S[k];if(k==='sound'&&master)master.gain.value=S.sound?.6:0}
  else if(t.id==='startBtn'){if(!ownedHas(S.veh)){$('shop').scrollIntoView&&$('shop').scrollIntoView({block:'center'});return}saveS();startRun();return}
  saveS();refreshMenu();
});
modal.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const a=t.dataset.a;
  if(a==='restart')startRun();else if(a==='menu')toMenu();else if(a==='quiz')startQuiz();else if(a==='ans')answer(+t.dataset.i);else if(a==='next')nextQ();else if(a==='resume')togglePause()});
function togglePause(){
  if(S_state==='racing'||S_state==='countdown'){bank();S_state='paused';pausedFrom=G.cd>0?'countdown':'racing';showModal(`<h3>Paused</h3><div class="btns"><button class="go" data-a="resume">Resume</button><button class="btn2" data-a="restart">Restart</button><button class="btn2" data-a="menu">Menu</button></div>`)}
  else if(S_state==='paused'){hideModal();S_state=pausedFrom}
}
let pausedFrom='racing';
$('bPause').onclick=togglePause;
$('bMute').onclick=()=>{S.sound=!S.sound;if(master)master.gain.value=S.sound?.6:0;$('bMute').textContent=S.sound?'🔊':'🔇';saveS()};
$('bFull').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();KEYS[k]=true;
  if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
  if(k==='c')camMode=(camMode+1)%3;
  if(k==='p'||k==='escape')togglePause();
  if(k==='m')$('bMute').onclick();
  if(k==='r'&&(S_state==='racing')){P.d=1.75;P.psi=0;P.chi=0;P.v*=.3;P.inv=1;toast('Back on the road',800)}
  if(k==='enter'&&S_state==='menu'&&ownedHas(S.veh)){saveS();startRun()}
});
addEventListener('keyup',e=>{KEYS[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in KEYS)KEYS[k]=false;if(S_state==='racing')togglePause()});
document.querySelectorAll('.tb').forEach(b=>{const k=b.dataset.k;const on=e=>{e.preventDefault();audioStart();if(k==='cam'){camMode=(camMode+1)%3;return}TCH[k]=true;b.classList.add('dn')},off=e=>{e.preventDefault();TCH[k]=false;b.classList.remove('dn')};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off)});

/* ================= main loop ================= */
let last=0,acc=0,fpsEMA=60,frameN=0,lastAdapt=0,streamQ=0;
const STEP=1/60;
function frame(ts){
  requestAnimationFrame(frame);
  if(!last){last=ts;return}
  let dt=Math.min(.1,(ts-last)/1000);last=ts;fpsEMA+=((1/Math.max(dt,.001))-fpsEMA)*.04;
  acc+=dt;let g=0;while(acc>=STEP&&g++<4){update(STEP);acc-=STEP}
  const alpha=acc/STEP;
  if(S_state==='menu'){orbit+=dt*.35;P.ps=P.s;P.pd=P.d;P.ppsi=P.psi;poseVehicle(1);menuCamera(dt)}
  else{poseVehicle(alpha);placeTraffic(alpha);updateCamera(dt,alpha)}
  flagTime.value=ts/1000;
  stream(P.s,1);
  if(!(frameN%4))updateHud();
  frameN++;
  audioUpdate(S_state==='racing'?{gas:KEYS.arrowup||KEYS.w||S.easy||TCH.up}:null);
  if(S.fps&&!(frameN%20))$('fps').textContent=Math.round(fpsEMA)+' FPS · '+Math.round(renderer.getPixelRatio()*100)/100+'x';else if(!S.fps&&!(frameN%60))$('fps').textContent='';
  // adaptive resolution
  if(S.gfx==='auto'&&S_state!=='menu'&&ts-lastAdapt>1800&&S_state!=='loading'){
    if(fpsEMA<46&&autoPR>.5){autoPR=Math.max(.5,autoPR-.1);lastAdapt=ts;resize()}
    else if(fpsEMA>58&&autoPR<1.15){autoPR=Math.min(1.15,autoPR+.05);lastAdapt=ts;resize()}}
  renderer.render(scene,cam);
}
function menuCamera(dt){
  W.posAt(P.s,P.d,V3);W.frame(P.s,F);const a=F.th-Math.PI*.2+Math.sin(orbit)*.7+Math.PI;
  const rad=P.key==='rick'?7:9.5;
  cam.position.set(V3.x+Math.sin(a)*rad,V3.y+1.7,V3.z+Math.cos(a)*rad);cam.lookAt(V3.x,V3.y+.8,V3.z);
  cam.fov=34;cam.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight);cam.updateProjectionMatrix();
  sun.position.set(V3.x+SUNV.x*120,V3.y+SUNV.y*120+10,V3.z+SUNV.z*120);sun.target.position.set(V3.x,V3.y,V3.z);
  sky.mesh.position.copy(cam.position);skyline.position.set(cam.position.x,cam.position.y+110,cam.position.z);water.position.x=cam.position.x;water.position.z=cam.position.z;
}

/* ================= boot ================= */
async function boot(){
  {const p=store.get('pending',0);if(p>0){wallet+=p;store.set('pending',0);saveEco()}}
  const step=async(p,t)=>{$('loadBar').style.width=p+'%';$('loadTxt').textContent=t;await new Promise(r=>setTimeout(r,16))};
  applyQuality();
  await step(10,'Laying out the avenue…');
  if(TEST&&Q.get('map'))S.map=Q.get('map');applyMap(S.map);W.textures();
  await step(30,'Raising the skyline…');
  P.s=60;stream(P.s,99);
  await step(45,'Loading the photoreal concept car…');
  try{await loadConcept('./assets/concept.wasm',p=>{$('loadBar').style.width=(45+p*20)+'%'});conceptOK=true}catch(e){console.warn(e);const i=ORDER.indexOf('concept');if(i>=0)ORDER.splice(i,1);if(S.veh==='concept')S.veh='vanta'}
  await step(65,'Building vehicles…');
  if(store.get('ver',0)<2){owned=ORDER.filter(k=>PRICE[k]===0);store.set('ver',2);saveEco()}
  for(const k of ORDER)if(PRICE[k]===0&&!owned.includes(k))owned.push(k);
  if(!store.get('settings',{}).map&&ORDER.includes('concept'))S.veh='concept';
  if(!ownedHas(S.veh))S.veh='vanta';
  buildPlayer();
  await step(75,'Filling the streets with traffic…');
  buildTraffic();
  await step(95,'Ready');
  $('load').hidden=true;
  $('bMute').textContent=S.sound?'🔊':'🔇';
  last=0;requestAnimationFrame(frame);
  if(TEST){
    if(Q.get('rich')){owned=Object.keys(VEH);wallet=999999}
    S.veh=Q.get('car')||S.veh;if(Q.get('q')){S.gfx=Q.get('q');applyQuality()}
    S.mode='trial';camMode=+(Q.get('view')||0);$('menu').hidden=true;$('hud').hidden=false;resetRun();
    const s0=+(Q.get('s')||40);P.s=P.ps=s0;P.d=P.pd=+(Q.get('d')||1.75);stream(P.s,99);for(const t of TR){t.on=false}
    for(let i=0;i<Math.min(Qc.traffic,TR.length);i++)spawn(TR[i],true);
    camSnap=true;S_state='racing';
    const adv=+(Q.get('adv')||0);const trace=[];for(let i=0;i<adv;i++){update(STEP);if(i%600===0&&S_state==='finished')break;if(i%30===0){stream(P.s,6);if(i%600===0)trace.push([+P.s.toFixed(0),+P.d.toFixed(1),+P.psi.toFixed(2),+P.v.toFixed(1),+P.st.toFixed(2)])}}document.body.dataset.trace=JSON.stringify(trace);
    stream(P.s,99);
    window.__g={P,G,TR,update,step:n=>{for(let i=0;i<n;i++)update(STEP)},state:()=>S_state,W};
    if(Q.get('freeze')){S_state='frozen';update;}
    document.body.dataset.dbg=JSON.stringify({s:P.s,d:P.d,psi:P.psi,chi:P.chi,v:P.v,st:P.st,crashes:G.crashes,t:G.t,cash:Math.round(G.cash),wallet,banked:G.banked,state:S_state,tr:TR.filter(t=>t.on).length});window.done=1;
  }else{toMenu()}
}
window.__boot=boot;
boot().catch(e=>{console.error(e);$('loadTxt').textContent='Error: '+e.message});
