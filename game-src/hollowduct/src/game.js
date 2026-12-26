import*as THREE from'three';
import{S,H,DX,DZ,mul}from'./gen.js';
import{U,ML,loadArray}from'./mat.js';
import{initMats,World,Models,setProbe}from'./scene.js';
import{attach,build}from'./stage.js';
import{Post}from'./post.js';
import{Creature}from'./creature.js';
import{Arms}from'./arms.js';
import{Sound}from'./audio.js';
const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const touch=matchMedia('(pointer:coarse)').matches&&!matchMedia('(pointer:fine)').matches||/[?&]touch/.test(location.search);
const Q=new URLSearchParams(location.search);
// ---- save
const SV={night:1,q:'auto',vol:90,scare:100,sens:100,flash:0,bob:100,hard:'normal',inv:0,sub:1,tapes:[],best:0};try{Object.assign(SV,JSON.parse(localStorage.getItem('hollowduct')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('hollowduct',JSON.stringify(SV))}catch(e){}};
export const NIGHTS=[0,
  {name:'Ward Six',cols:3,rows:3,boxes:2,loops:.75,kinks:.35,lampRate:.55,dead:.05,pockets:4,doors:2,batteries:4,tapes:1,foe:1.55,ear:.55,grace:60,say:['n1a','n1b','n1c']},
  {name:'The Dry Floor',cols:4,rows:3,boxes:3,loops:.65,kinks:.45,lampRate:.45,dead:.08,pockets:4,doors:3,batteries:4,tapes:1,foe:1.72,ear:.68,grace:42,say:['n2a','n2b']},
  {name:'Her Voice',cols:4,rows:4,boxes:3,loops:.6,kinks:.5,lampRate:.36,dead:.10,pockets:5,doors:3,batteries:5,tapes:1,foe:1.85,ear:.80,grace:32,mimic:1,say:['n3a','n3b']},
  {name:'No Power',cols:4,rows:4,boxes:4,loops:.55,kinks:.5,lampRate:.12,dead:.14,pockets:5,doors:3,batteries:6,tapes:1,foe:1.95,ear:.88,grace:28,mimic:1,say:['n4a','n4b']},
  {name:'The Intake',cols:5,rows:4,boxes:4,loops:.55,kinks:.5,lampRate:.26,dead:.12,pockets:6,doors:4,batteries:6,tapes:1,foe:2.08,ear:.95,grace:24,mimic:1,say:['n5a','n5b']}];
const night=n=>n<6?NIGHTS[n]:{...NIGHTS[5],name:'Overtime '+(n-5),say:['nxa'],tapes:0,foe:Math.min(2.4,2.08+(n-5)*.05),lampRate:Math.max(.08,.26-(n-5)*.03),batteries:5};
export const TAPES=['Night porter, 12 March. The matron wants the grilles screwed shut. She says a patient has been getting in. I measured the duct. No grown person could turn around in there.','Night porter, 19 March. Ward Six again. They hear the night nurse calling from the ceiling. I was standing next to the night nurse when it called.','Fitter, no date. It leaves you alone if you make no sound. I watched it pass so close that its hair went through the slats. It was smelling the air. I held my breath until it went.','Fitter, no date. The lamps go out before it comes. Not after. If a lamp near you starts to stutter, you are already late.','Switchboard, last tape. Mara Venn, desk operator, reported missing 2 April. Her radio was found switched on, in the duct above her own desk.'];
// ---- picture
const cv=$('c'),R=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:Q.has('keep')});R.outputColorSpace=THREE.LinearSRGBColorSpace;R.autoClear=false;R.setClearColor(0,1);R.info.autoReset=true;
const post=new Post(R),fx=post.u,cam=new THREE.PerspectiveCamera(76,1,.02,60),scene=new THREE.Scene;
const G={mode:'boot',t:0,n:1,ex:1.2,trau:0,red:0,fade:1,fadeTo:1,fadeK:2,radio:[],talk:0,ca:0};window.G=G;
let snd=new Sound('s/'),models,foe,arms,world,W,bin,qual={h:900,aa:4,scale:1};
snd.set.vol=SV.vol/100;
const mem=navigator.deviceMemory||4,small=Math.min(screen.width,screen.height)<500;
function setQ(){const a=SV.q==='auto'?(touch||small?'medium':mem<=4?'medium':'high'):SV.q;const o={low:{h:480,aa:0,tex:'lo'},medium:{h:660,aa:2,tex:mem<3||small?'lo':'hi'},high:{h:1000,aa:4,tex:'hi'}}[a];qual={...o,scale:qual.scale||1,name:a};resize()}
function resize(){const w=innerWidth,h=innerHeight,p=Math.min(devicePixelRatio||1,2),H_=Math.min(h*p,qual.h)*qual.scale,rw=Math.max(2,Math.round(w/h*H_)),rh=Math.max(2,Math.round(H_));R.setPixelRatio(1);R.setSize(rw,rh,false);post.aa=qual.aa;post.size(rw,rh);cam.aspect=w/h;const pt=w<h;cam.fov=pt?84:76;cam.updateProjectionMatrix();document.body.classList.toggle('tall',pt)}
addEventListener('resize',()=>resize());
// ---- the build of a night, in a worker when the browser allows it
function make(opt,prog){return new Promise((ok,no)=>{const main=()=>{try{ok(build(opt,bin,prog))}catch(e){no(e)}};let w;try{w=new Worker('worker.js?v='+(window.HDV||''))}catch(e){return setTimeout(main,30)}w.onmessage=e=>{const d=e.data;if(d.p!==undefined)prog(d.p);else if(d.r){w.terminate();ok(d.r)}else{w.terminate();main()}};w.onerror=()=>{w.terminate();main()};w.postMessage({opt,bin})})}
const P={x:0,z:0,yaw:0,pitch:0,eye:.5,vx:0,vz:0,bat:100,torch:1,air:1,hold:0,gasp:0,stam:1,wind:0,scan:0,scanK:0,step:0,side:0,room:0,cell:-1,lean:0,noise:0,still:0,hid:-1,use:0,useT:0,kick:V(),cr:0,hand:[{p:V(),a:V(),b:V(),t:1},{p:V(),a:V(),b:V(),t:1}]};
const F={on:0,st:'roam',path:[],i:0,c:-1,wait:0,sees:0,lost:9,anger:0,last:V(),pd:99,near:0,door:-1,cool:0,search:0,vis:0,seen:0,hear:0};
let dyn=[],doors=[],boxes=[],items=[],hatch=null,blade=[],seenCells,scanCv,scanTx,torchM,torchG,scannerM,screenM,dust;
function clear(){if(world){world.dispose();world=null}for(const m of dyn)scene.remove(m);dyn=[];doors=[];boxes=[];items=[];blade=[];hatch=null}
function addM(k,x,y,z,ry,parent){const m=models.mesh(k);m.position.set(x,y,z);m.rotation.y=ry||0;(parent||scene).add(m);if(!parent)dyn.push(m);return m}
const litAt=(m,p)=>{world.probe(p,m.pr);setProbe(m,m.pr)};
async function setup(n,seed,menu){G.busy=1;try{await setup_(n,seed,menu)}finally{G.busy=0}}
async function setup_(n,seed,menu){
  const o=menu?{...NIGHTS[1],lampRate:.9,dead:0}:night(n);G.n=n;G.opt=o;G.seed=seed;
  const res=await make({...o,seed},p=>{$('lb').style.transform=`scaleX(${.25+p*.7})`});clear();pr0.i.fill(255);W=attach(res.W);world=new World(res,scene);G.world=world;G.W=W;
  // grilles
  W.doors.forEach((d,i)=>{const p=W.pos(d.c),x=p[0]+DX[d.d]*S/2,z=p[2]+DZ[d.d]*S/2,al=d.d<2;const g=new THREE.Group;const a=-S/2+.03;g.position.set(al?x:x+a,.022,al?z+a:z);const m=models.mesh('door');g.add(m);g.rotation.y=0;scene.add(g);dyn.push(g);const base=al?-Math.PI/2:0;litAt(m,V(x,.5,z));doors.push({...d,i,g,m,base,ang:1,to:1,x,z,al,sgn:1,broken:0,shake:0})});
  for(const d of doors){d.a0=doorAng(d);setDoor(d)}
  W.rooms.forEach((r,i)=>{if(r.box){const b=r.box,g=new THREE.Group;g.position.set(b.x,b.y,b.z);g.rotation.y=b.r;scene.add(g);dyn.push(g);const c=V(b.x-DX[b.d]*.4,1.3,b.z-DZ[b.d]*.4);const dr=addM('jdoor',-.30,0,.205,0,g),lv=addM('lever',.20,-.12,.085,0,g),l1=addM('jlight',.20,.30,.05,0,g);l1.rotation.x=Math.PI/2;for(const m of[dr,lv,l1])litAt(m,c);const o={r:i,x:b.x,y:1.22,z:b.z,d:b.d,g,dr,lv,l1,done:0,prog:0,open:0,key:'b'+i};lv.rotation.x=1.5;boxes.push(o)}
    if(r.hatch){const b=r.hatch,g=new THREE.Group;g.position.set(b.x,0,b.z);g.rotation.y=b.r;scene.add(g);dyn.push(g);const c=V(b.x-DX[b.d]*.4,1,b.z-DZ[b.d]*.4);const hd=new THREE.Group;hd.position.set(-.56,1.02,.03);g.add(hd);const a=addM('hatchdoor',0,0,0,0,hd),w=addM('wheel',.56,0,.15,0,hd),s=addM('exitlight',0,1.86,.095,0,g);for(const m of[a,w,s])litAt(m,c);const sg=signMesh();sg.position.set(0,1.86,.104);g.add(sg);hatch={x:b.x,z:b.z,d:b.d,g,hd,w,s,sg,prog:0,open:0}}});
  for(const p of W.props)if(p.k==='fan'){const m=addM('blades',p.x-DX[p.d]*.11,1.72,p.z-DZ[p.d]*.11,p.r);litAt(m,V(p.x-DX[p.d]*.3,1.7,p.z-DZ[p.d]*.3));blade.push({m,p:V(p.x,1.7,p.z)})}
  for(const it of W.items){const m=addM(it.t,it.x,.005,it.z,it.r);litAt(m,V(it.x,.3,it.z));items.push({...it,m,got:0})}
  seenCells=new Set;G.done=0;G.need=boxes.length;G.menu=!!menu;world.onSee=null}
function signMesh(){const c=document.createElement('canvas');c.width=256;c.height=60;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,256,60);x.fillStyle='#fff';x.font='800 46px "Shoulders",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('I N T A K E',128,32);const t=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(.44,.103),new THREE.MeshBasicMaterial({map:t,color:new THREE.Color(2.4,.18,.10),toneMapped:false}));return m}
// grille angle: 0 shut, 1 open and folded against the wall
function doorAng(d){return d.al?[-Math.PI/2,0]:[0,Math.PI/2]}
function setDoor(d){ // closed: across the duct. open: along the wall, inside the pocket or the duct
  const k=d.ang;if(d.broken)return;let a;if(d.al){a=-Math.PI/2+(d.d===0?1:-1)*k*1.53}else{a=(d.d===2?-1:1)*k*1.53}d.g.rotation.y=a+d.shake*Math.sin(G.t*60)*.03}
// ---------------------------------------------------------------- walking distance through the ducts
const bfs=(from,max=99,shut=true)=>{const D=new Int16Array(W.nx*W.nz).fill(-1);if(from<0)return D;let q=[from];D[from]=0;while(q.length){const n=[];for(const c of q){if(D[c]>=max)continue;for(let d=0;d<4;d++){if(!(W.open[c]>>d&1))continue;const b=W.nb(c,d);if(D[b]>=0)continue;if(shut&&doorBetween(c,b))continue;D[b]=D[c]+1;n.push(b)}}q=n}return D};
const doorBetween=(a,b)=>doors.find(d=>!d.broken&&d.to<.5&&((d.c===a&&W.nb(d.c,d.d)===b)||(d.c===b&&W.nb(d.c,d.d)===a)));
function route(a,b){if(a===b)return[b];if(!W.stop){W.stop=new Set;for(const r of W.rooms)for(const c of r.full||[])W.stop.add(c)}const D=new Int16Array(W.nx*W.nz).fill(-1);D[b]=0;let q=[b];while(q.length&&D[a]<0){const n=[];for(const c of q)for(let d=0;d<4;d++){if(!(W.open[c]>>d&1))continue;const k=W.nb(c,d);if(D[k]>=0)continue;if((W.isPocket(k)||W.stop.has(k))&&k!==a)continue;D[k]=D[c]+1;n.push(k)}q=n}if(D[a]<0)return null;const p=[a];let c=a;while(c!==b){let ok=false;for(let d=0;d<4;d++){if(!(W.open[c]>>d&1))continue;const k=W.nb(c,d);if(D[k]===D[c]-1){c=k;p.push(c);ok=true;break}}if(!ok)return null}return p}
function sight(ax,ay,az,bx,by,bz){const dx=bx-ax,dy=by-ay,dz=bz-az,l=Math.hypot(dx,dy,dz),n=Math.ceil(l/.12);let c=W.cellAt(ax,ay,az);for(let i=1;i<=n;i++){const k=i/n,b=W.cellAt(ax+dx*k,ay+dy*k,az+dz*k);if(b<0||!W.kind[b])return false;if(b!==c){let ok=false;for(let d=0;d<6;d++)if((W.open[c]>>d&1)&&W.nb(c,d)===b)ok=true;if(!ok){const e=W.cx(b)-W.cx(c),f=W.cz(b)-W.cz(c);if(!(e&&f)||ay>1)return false;const n=W.nx*W.nz,g=c%n+e,h=c%n+f*W.nx,A=(a,d)=>W.isOpen(a,d)&&!doorBetween(a,W.nb(a,d)),dx_=e>0?0:1,dz_=f>0?2:3;if(!(A(c%n,dx_)&&A(g,dz_))&&!(A(c%n,dz_)&&A(h,dx_)))return false}else if(doorBetween(c%(W.nx*W.nz),b%(W.nx*W.nz))&&ay<1.1)return false;c=b}}return true}
// ---------------------------------------------------------------- the body in the duct
function free(x,z,r){const c0=W.cellAt(P.x,.2,P.z);const xs=[Math.floor((x-r)/S),Math.floor((x+r)/S)],zs=[Math.floor((z-r)/S),Math.floor((z+r)/S)];const c=W.cellAt(x,.2,z);if(c<0||!W.kind[c])return false;const ok=(a,b)=>{if(a===b)return true;for(let d=0;d<4;d++)if((W.open[a]>>d&1)&&W.nb(a,d)===b)return!doorBetween(a,b);return false};
  const cx=W.cx(c),cz=W.cz(c);for(const a of xs)if(a!==cx){const b=W.id(a,cz);if(!ok(c,b))return false}for(const a of zs)if(a!==cz){const b=W.id(cx,a);if(!ok(c,b))return false}
  for(const a of xs)for(const b of zs)if(a!==cx&&b!==cz){const e=W.id(a,cz),f=W.id(cx,b),g=W.id(a,b);if(!(ok(c,e)&&ok(e,g)&&ok(c,f)&&ok(f,g)))return false}
  if(c!==c0&&!ok(c0,c)&&W.kind[c0])return false;
  // furniture
  for(const o of G.solid||[])if(x+r*.6>o[0]&&x-r*.6<o[2]&&z+r*.6>o[1]&&z-r*.6<o[3])return false;return true}
function solidBoxes(){const Z={desk:[-.52,.04,.52,.68],crate:[-.37,.06,.37,.66],barrel:[-.46,.08,.56,.60],shelf:[-.5,.02,.5,.44],locker:[-.52,.0,.52,.47],bed:[-.92,.03,.92,.78],pipes:[-.38,0,.38,.2]};G.solid=[];for(const p of W.props){const b=Z[p.k];if(!b)continue;const c=Math.round(Math.cos(p.r)),q=Math.round(Math.sin(p.r)),f=(x,z)=>[p.x+x*c+z*q,p.z-x*q+z*c],a=f(b[0],b[1]),e=f(b[2],b[3]);G.solid.push([Math.min(a[0],e[0]),Math.min(a[1],e[1]),Math.max(a[0],e[0]),Math.max(a[1],e[1])])}}
function spawn(){const c=W.spawnC,p=W.pos(c);P.x=p[0];P.z=p[2];const r=W.rooms[0],m=r.mouths[0];P.yaw=Math.atan2(-DX[m.d],-DZ[m.d]);P.pitch=-.05;P.eye=1.5;Object.assign(P,{bat:100,torch:1,air:1,hold:0,gasp:0,stam:1,wind:0,scan:0,vx:0,vz:0,hid:-1,use:0,cell:-1});for(const h of P.hand)h.t=1;
  Object.assign(F,{on:0,st:'roam',path:[],i:0,c:W.foeC,wait:0,sees:0,lost:9,anger:0,pd:99,near:0,cool:0,search:0,vis:0,seen:0,hear:0,bash:null});foe.g.visible=false;U.uCn.value=0;const q=W.pos(W.foeC);foe.place(q[0],q[2],1,0);G.grace=G.opt.grace*(SV.hard==='calm'?1.5:1);G.ev=rnd(16,24);G.time=0;G.radio=[];G.saw=0;G.low=0;solidBoxes()}
// ---------------------------------------------------------------- input
const K={},T={mx:0,my:0,lx:0,ly:0,run:0,hold:0,use:0};let mdx=0,mdy=0;
addEventListener('keydown',e=>{if(e.repeat){if(e.code==='Space'||e.code==='Tab')e.preventDefault();return}K[e.code]=1;if(['Space','Tab','ArrowUp','ArrowDown'].includes(e.code)&&G.mode==='play')e.preventDefault();if(G.mode==='play'){if(e.code==='KeyF')torch();if(e.code==='KeyQ'||e.code==='Tab')scan();if(e.code==='KeyP')pause()}});
addEventListener('keyup',e=>{K[e.code]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0;T.mx=T.my=0;T.hold=T.use=0;if(G.mode==='play'&&!Q.has('auto'))pause()});
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===cv){mdx+=cl(e.movementX,-220,220);mdy+=cl(e.movementY,-220,220)}else if(G.mode==='play'&&!touch&&(e.buttons&1)&&e.target===cv){mdx+=e.movementX;mdy+=e.movementY}});
addEventListener('mousedown',e=>{if(G.mode!=='play'||e.target!==cv||touch)return;if(document.pointerLockElement!==cv){lock();return}if(e.button===0)K.Use=1;if(e.button===2)scan()});addEventListener('mouseup',()=>{K.Use=0});addEventListener('contextmenu',e=>e.preventDefault());
const lock=()=>{if(touch||Q.has('auto'))return;try{const p=cv.requestPointerLock&&cv.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}};
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement!==cv&&G.mode==='play'&&G.locked)pause();G.locked=document.pointerLockElement===cv});
function touchUI(){const id={l:null,r:null};const st=$('stick'),kn=$('knob');let ox=0,oy=0,rx=0,ry=0;const z=$('touch');
  z.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;try{z.setPointerCapture(e.pointerId)}catch(x){}if(e.clientX<innerWidth*.45&&id.l===null){id.l=e.pointerId;ox=e.clientX;oy=e.clientY;st.style.left=ox+'px';st.style.top=oy+'px';st.classList.add('on')}else if(id.r===null){id.r=e.pointerId;rx=e.clientX;ry=e.clientY}});
  z.addEventListener('pointermove',e=>{if(e.pointerId===id.l){let x=e.clientX-ox,y=e.clientY-oy;const l=Math.hypot(x,y),m=52;if(l>m){x*=m/l;y*=m/l}T.mx=x/m;T.my=y/m;kn.style.transform=`translate(${x}px,${y}px)`}else if(e.pointerId===id.r){mdx+=(e.clientX-rx)*2.3;mdy+=(e.clientY-ry)*2.3;rx=e.clientX;ry=e.clientY}});
  const up=e=>{if(e.pointerId===id.l){id.l=null;T.mx=T.my=0;kn.style.transform='';st.classList.remove('on')}if(e.pointerId===id.r)id.r=null};z.addEventListener('pointerup',up);z.addEventListener('pointercancel',up);
  const hold=(b,f)=>{const x=$(b);x.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f(1);x.classList.add('dn');try{x.setPointerCapture(e.pointerId)}catch(q){}});const u=()=>{f(0);x.classList.remove('dn')};x.addEventListener('pointerup',u);x.addEventListener('pointercancel',u)};
  hold('tU',v=>T.use=v);hold('tH',v=>T.hold=v);$('tR').onclick=()=>{T.run^=1;$('tR').classList.toggle('on',!!T.run)};$('tT').onclick=torch;$('tS').onclick=scan;$('tP').onclick=pause}
function torch(){if(P.bat<=0&&!P.torch){hint('The torch is empty. Find a battery.');snd.play('click',{g:.5});return}P.torch^=1;snd.play('click',{g:.7});noise(1.6)}
function scan(){P.scan^=1;snd.play('click',{g:.4,r:1.4})}
// ---------------------------------------------------------------- what the player can use
function target(){let best=null,bd=1e9;const f=V(-Math.sin(P.yaw)*Math.cos(P.pitch),Math.sin(P.pitch),-Math.cos(P.yaw)*Math.cos(P.pitch)),o=cam.position;const tr=(x,y,z,max,cone,o_)=>{const v=V(x,y,z).sub(o),l=v.length();if(l>max)return;const c=v.dot(f)/l;if(c<cone&&l>.45)return;const s=l*(2-c);if(s<bd){bd=s;best=o_}};
  for(const b of boxes)if(!b.done)tr(b.x,b.y,b.z,1.45,.74,{k:'box',b,txt:'Repair the junction box',hold:1});
  if(hatch&&!hatch.open)tr(hatch.x,1.05,hatch.z,1.6,.7,{k:'hatch',txt:G.done>=G.need?'Open the intake hatch':'Locked. '+(G.need-G.done)+(G.need-G.done===1?' box is':' boxes are')+' still down',hold:G.done>=G.need,off:G.done<G.need});
  for(const i of items)if(!i.got)tr(i.x,.06,i.z,1.15,.80,{k:'item',i,txt:i.t==='battery'?'Take the battery':'Take the tape'});
  for(const d of doors)if(!d.broken){const h=d.to>.5;let x=d.x,z=d.z;if(h){const e=V(1.0,.5,0).applyAxisAngle(V(0,1,0),d.g.rotation.y).add(d.g.position);x=mix(d.x,e.x,.35);z=mix(d.z,e.z,.35)}tr(x,.5,z,1.25,h?.45:.62,{k:'door',d,txt:h?'Shut the grille':'Open the grille'})}
  return best}
let useWas=0;
function using(dt){const u=!!(K.KeyE||K.Use||T.use)||G.autoUse;const t=G.tg=G.mode==='play'?target():null;const pr=$('pr');if(t&&!(t.k==='door'&&P.inHide&&F.near>.35)){pr.className=(t.off?'off ':'')+'on'+(t.hold?' hold':'');if(G.ptx!==t.txt){G.ptx=t.txt;$('prt').textContent=t.txt}}else pr.className='';$('tU').classList.toggle('can',!!t&&!t.off);
  let pg=0;P.use=0;
  if(t&&u&&!t.off){if(t.k==='box'){const b=t.b;P.use=1;b.prog+=dt/(SV.hard==='calm'?4.2:5.2);b.open=1;pg=b.prog;G.wn=(G.wn||0)-dt;if(G.wn<=0){G.wn=.9;noise(6.5)}if(b.prog>=1)fixed(b)}
    else if(t.k==='hatch'){P.use=1;hatch.prog+=dt/3.2;pg=hatch.prog;hatch.w.rotation.z+=dt*3.4;if(hatch.prog>=1)escape()}
    else if(!useWas){if(t.k==='item')take(t.i);else if(t.k==='door')swing(t.d)}}
  for(const b of boxes)if(!b.done&&!(t&&t.b===b&&u)&&b.prog>0)b.prog=Math.max(0,b.prog-dt*.12);
  $('prb').style.transform=`scaleX(${cl(pg,0,1)})`;snd.loop('rat','ratchet',P.use?(t.k==='hatch'?0:.55):0,{k:.05});snd.loop('whl','wheel',P.use&&t.k==='hatch'?.7:0,{k:.05});useWas=u}
function take(i){i.got=1;i.m.visible=false;snd.play('pick',{g:.8});if(i.t==='battery'){P.bat=Math.min(100,P.bat+45);hint('Battery. Torch at '+Math.round(P.bat)+'%.')}else{const k=Math.min(4,G.n-1);if(!SV.tapes.includes(k)){SV.tapes.push(k);save()}note(TAPES[k])}}
function swing(d,who){d.to=d.to>.5?0:1;const p=V(d.x,.5,d.z);snd.play('door',{g:.8,p});if(d.to<.5)setTimeout(()=>{if(d.to<.5)snd.play('slam',{g:.5,p})},330);if(!who)noise(d.to<.5?5:4);
  // do not trap the player in the frame
  if(!who&&d.to<.5){const c=d.al?P.x-d.x:P.z-d.z;if(Math.abs(c)<.30){const s=c>=0?1:-1;if(d.al)P.x=d.x+s*.31;else P.z=d.z+s*.31}}}
function fixed(b){b.done=1;b.prog=1;G.done++;snd.play('power',{g:.95,p:V(b.x,1.2,b.z),ref:3});b.litT=.6;W.lamps.forEach((l,i)=>{if(l.sector===b.r&&l.mode!=='dead'){setTimeout(()=>{if(world){world.lampOn[i]=1;world.kill[i]=.9}},500+Math.random()*1500)}});noise(12);G.trau=Math.max(G.trau,.25);objective();if(G.grace>0)G.grace=Math.min(G.grace,G.n===1?22:12);
  if(G.done>=G.need){radio('all');hatch.sg.material.color.setRGB(.18,2.4,.5);F.anger=Math.min(1,F.anger+.3)}else radio(['box1','box2','box3'][(G.done-1)%3])}
// ---------------------------------------------------------------- words on the screen
let hT=0;function hint(t,s=3.2){$('hint').textContent=t;$('hint').className='on';hT=s}
function note(t){$('notet').textContent=t;$('note').className='on';G.note=9+t.length*.045}
function sub(t,s){if(!SV.sub)return;$('sub').textContent=t;$('sub').className='on';G.subT=s+.4}
function radio(id){if(G.radio.includes(id))return;G.radio.push(id)}
function runRadio(dt){if(G.talk>0){G.talk-=dt;return}if(G.radio.length&&(G.mode==='play'||G.mode==='out')){const id=G.radio.shift();G.talk=9;snd.say(id,(t,d)=>{G.talk=d+.5;sub(t,d)})}}
function objective(){$('obt').textContent=G.done<G.need?'Repair the junction boxes':'Reach the intake hatch';$('obn').innerHTML=boxes.map(b=>`<i class="${b.done?'d':''}"></i>`).join('')}
// ---------------------------------------------------------------- noise and the thing that hears it
function noise(r,x=P.x,z=P.z){P.noise=Math.max(P.noise,r);if(!F.on)return;const d=F.pd*S;const e=r*G.opt.ear*(SV.hard==='calm'?.75:1);if(d<e){F.hear=1;F.hx=x;F.hz=z;F.loud=e-d;if(F.st!=='hunt'&&F.st!=='bash'&&F.st!=='smell'){if(d<e*.28&&e>5)hunt();else{F.st='seek';F.goal=W.cellAt(x,.2,z);F.path=[];F.search=7}}}}
function hunt(){if(F.st==='hunt')return;if(F.cool>0)return;F.st='hunt';F.path=[];F.lost=0;if(F.howl===undefined||G.time-F.howl>14){F.howl=G.time;snd.play('growl',{g:1.2,p:foe.head.clone(),far:cl((F.pd-4)/16,0,.8),ref:3});if(F.pd<9)snd.play('riser',{g:.6*SV.scare/100})}}
const nodeCells=()=>W.nodes.map(n=>W.id(n.x,n.z));
function foeAI(dt){if(G.nofoe)return;if(G.grace>0){G.grace-=dt;if(G.grace<=0){F.on=1;foe.g.visible=true}return}if(!F.on)return;
  const fc=W.cellAt(foe.p.x,.2,foe.p.z),pc=W.cellAt(P.x,.2,P.z);F.tk=(F.tk||0)-dt;if(F.tk<=0||fc!==F.c||pc!==F.pc){F.tk=.5;F.c=fc;F.pc=pc;F.D=bfs(pc,60,true);F.D0=bfs(pc,60,false);F.pd=F.D[fc]>=0?F.D[fc]:(F.D0[fc]>=0?F.D0[fc]+4:60)}
  F.cool-=dt;const dx=P.x-foe.p.x,dz=P.z-foe.p.z,dist=Math.hypot(dx,dz);F.dist=dist;
  // eyes: weak, but it knows the shine of a torch
  const los=dist<13&&sight(foe.head.x,foe.head.y,foe.head.z,P.x,P.eye,P.z);F.los=los;const face=(foe.look.x*dx+foe.look.z*dz)/(dist||1);const hid=P.hid>=0&&P.still>.4;
  let see=0;if(los&&face>.15){const tl=P.torch&&-(Math.sin(P.yaw)*-dx+Math.cos(P.yaw)*-dz)/(dist||1)>.5;see=(tl?1.7:.75)*cl(1.35-dist/(tl?13:7),0,1)*(P.moved?1.35:.7)}
  F.sees=cl(F.sees+(see>0?see*(1.0+.13*Math.min(6,G.n)):-.6)*dt,0,1.2);if(F.sees>=1&&F.st!=='bash'){hunt();F.lost=0}
  if(F.st==='hunt'){if(see>.05||F.hear||(F.pd<5&&P.noise>1.5)){F.lost=0;F.lx=P.x;F.lz=P.z}else F.lost+=dt}F.hear=0;
  let sp=0,goal=-1;const base=G.opt.foe*(SV.hard==='calm'?.86:1);
  if(F.st==='hunt'){sp=base;goal=F.lost<1.1?pc:W.cellAt(F.lx,.2,F.lz);
    if(P.hid>=0&&F.lost>=.9&&F.pd<14){ // it lost the trail beside a side duct
      const pk=W.pockets[P.hid];goal=pk.from;if(fc===pk.from){F.st='smell';F.sm=rnd(4.2,5.4);F.path=[]}}
    else if(F.lost>5||(fc===goal&&F.lost>1)){F.st='seek';F.goal=fc;F.search=8;F.path=[]}}
  else if(F.st==='seek'){sp=base*.72;goal=F.goal;if(fc===goal||goal<0){if(F.wait<=0){F.search-=F.search>0?2.2:0;F.wait=rnd(.8,1.9);if(Math.random()<.6)snd.play('sniff',{g:.9,p:foe.head.clone(),far:cl((F.pd-3)/14,0,.8)});const nb=[];const D=bfs(fc,5,true);for(let i=0;i<D.length;i++)if(D[i]>2&&!W.isPocket(i)&&!(W.stop&&W.stop.has(i)))nb.push(i);nb.sort((a,b)=>(F.D0[a]<0?99:F.D0[a])-(F.D0[b]<0?99:F.D0[b])+(Math.random()-.5)*8);F.goal=nb[0]??fc}
      if(P.hid>=0&&F.pd<=2&&Math.random()<.5){F.st='smell';F.sm=rnd(3.6,5);F.path=[];F.goal=W.pockets[P.hid].from}
      if(F.search<=0){F.st='roam';F.path=[];F.goal=-1}}}
  else if(F.st==='smell'){const pk=W.pockets[P.hid>=0?P.hid:0];goal=pk.from;if(P.hid<0){hunt()}else if(fc===goal){F.sm-=dt;sp=.35;if(!F.smS){F.smS=1;snd.play('sniff',{g:1.5,p:foe.head.clone(),ref:2.5})}if(P.noise>1.0&&F.sm<3.6||G.gaspNow){F.st='bash';F.bash=doors[pk.door];F.bt=.7}if(F.sm<=0){F.smS=0;F.st='roam';F.goal=-1;F.path=[];F.cool=7;F.far=1;F.sees=0}}else sp=base*.8}
  else if(F.st==='roam'){sp=base*.52;goal=F.goal;if(goal===undefined||goal<0||fc===goal){F.wait=rnd(.6,3);const L=nodeCells().filter(c=>c!==fc),t=(cl(G.time/240,0,1)*.45+.30+(G.done/G.need)*.2)*cl(.45+.11*G.n,0,1);const near=L.filter(c=>{const d=F.D0[c];return F.far?d>9:d>=2&&d<13});F.goal=pick(Math.random()<t&&near.length?near:F.far&&near.length?near:L);F.far=0;F.path=[]}goal=F.goal}
  if(F.st==='bash'){const d=F.bash;F.bt-=dt;sp=0;if(!d||d.broken||d.to>.5){F.st='hunt'}else{d.shake=Math.max(0,d.shake-dt*3);if(F.bt<=0){F.bt=.62;d.hp-=.27;d.shake=1;snd.play('bash',{g:1.3,p:V(d.x,.5,d.z),ref:3});G.trau=Math.max(G.trau,cl(.6-F.dist*.08,0,.6));if(d.hp<=0){d.broken=1;d.fly=V((d.al?Math.sign(d.x-foe.p.x):0)*2.2,.6,(d.al?0:Math.sign(d.z-foe.p.z))*2.2);d.t=0;F.st='hunt';F.lost=0}}}}
  if(F.wait>0){F.wait-=dt;if(F.st!=='hunt')sp=0}
  // follow the route
  F.sp=mix(F.sp||0,sp,1-Math.exp(-dt*(sp>F.sp?3.2:8)));
  if(goal>=0&&(F.path.length===0||F.path[F.path.length-1]!==goal||F.pi>=F.path.length)){const r=route(fc,goal);if(r){F.path=r;F.pi=r.length>1?1:0}else{F.path=[fc];F.pi=0;if(F.st==='roam')F.goal=-1}}
  if(F.path.length&&F.sp>.02){const c=F.path[Math.min(F.pi,F.path.length-1)];const db=c!==fc&&doorBetween(fc,c);let q=W.pos(c),tx=q[0],tz=q[2];if(F.st==='hunt'&&c===pc&&dist<1.7){tx=P.x;tz=P.z}if(F.st==='smell'&&P.hid>=0&&c===goal){const k=W.pockets[P.hid].d;tx+=DX[k]*.24;tz+=DZ[k]*.24}
    const ex=tx-foe.p.x,ez=tz-foe.p.z,l=Math.hypot(ex,ez);
    if(db&&F.st!=='bash'&&(db.al?Math.abs(foe.p.x-db.x):Math.abs(foe.p.z-db.z))<.42){if(F.st==='hunt'){F.st='bash';F.bash=db;F.bt=.35}else if(F.st==='roam'){swing(db,1);F.wait=.7}else{swing(db,1);F.wait=.4}}
    else if(l<.10+F.sp*.05){if(F.pi<F.path.length-1)F.pi++;else F.pi=F.path.length}else{const m=Math.min(l,F.sp*dt);foe.moveTo(foe.p.x+ex/l*m,foe.p.z+ez/l*m)}}
  foe.speed=F.sp;
  // where it looks
  if(F.st==='hunt'||F.st==='bash'||(los&&F.sees>.25))foe.look.set(P.x,P.eye-.02,P.z).sub(foe.head).normalize();else if(F.st==='smell'){const pk=W.pockets[P.hid>=0?P.hid:0],q=W.pos(pk.c);foe.look.set(q[0],.42+Math.sin(G.t*1.7)*.12,q[2]).sub(foe.head).normalize()}else{const a=Math.sin(G.t*.8)*.5*(F.sp<.1?1.6:.5);foe.look.copy(foe.dir).applyAxisAngle(V(0,1,0),a);foe.look.y=-.12+Math.sin(G.t*.53)*.12;foe.look.normalize()}
  const want=F.st==='hunt'?.55:F.st==='smell'?.22:.13;foe.jaw=mix(foe.jaw,want+Math.sin(G.t*5)*.03,1-Math.exp(-dt*4));foe.scr=mix(foe.scr,F.st==='hunt'?.25:0,1-Math.exp(-dt*3));
  // caught
  if(dist<(F.st==='hunt'?.82:.62)&&los&&(F.st==='hunt'||F.sees>.3||P.noise>.8||dist<.5))kill()}
function foeStep(k,p,sp){const d=F.pd;if(d>26)return;const far=cl((d-3)/20,0,.9),g=(k[0]==='H'?1:.7)*(.45+sp*.3);snd.play('hit',{g:g*.95,p:p.clone(),far,r:rnd(.75,1)});if(Math.random()<.55)snd.play('nail',{g:.45,p:p.clone(),far,at:.02});if(d<7)G.trau=Math.max(G.trau,cl(.16*(1-d/7)*sp,0,.2))}
// ---------------------------------------------------------------- things that happen on their own
function director(dt){if(G.mode!=='play')return;G.ev-=dt;if(G.ev>0||F.st==='hunt'||F.st==='smell'||F.st==='bash')return;G.ev=rnd(17,34)*(F.on?1:.8);const near=(a,b)=>{const L=[];const D=F.D0||bfs(W.cellAt(P.x,.2,P.z),40,false);for(let i=0;i<D.length;i++)if(D[i]>=a&&D[i]<=b)L.push(i);return L.length?pick(L):-1};const at=c=>{const q=W.pos(c);return V(q[0],.5,q[2])};
  const L=['bang','creak','lamps','creak','nails'];if(G.time>50)L.push('cry');if(G.opt.mimic&&F.on)L.push('voice','voice','voice');if(F.on&&F.pd>9)L.push('cross','cross');let e=pick(L);if(e===G.lastEv)e=pick(L);G.lastEv=e;
  if(e==='bang'){const c=near(5,11);if(c>=0){snd.play('bang',{g:1.1,p:at(c),far:.45,ref:3});G.trau=Math.max(G.trau,.10)}}
  else if(e==='creak'){const c=near(1,5);if(c>=0)snd.play('creak',{g:.8,p:at(c),far:.2})}
  else if(e==='nails'){const c=near(3,7);if(c>=0)for(let i=0;i<4;i++)snd.play('nail',{g:.6,p:at(c),far:.35,at:i*.22})}
  else if(e==='cry')snd.play('farcry',{g:.7,p:foe.head.clone(),far:.55,ref:5});
  else if(e==='voice'){const c=F.c;if(F.pd<24&&F.pd>3){snd.mimic(pick(['m1','m2','m3','m4','m5','m6','m7']),at(c),cl((F.pd-3)/22,0,.8))}}
  else if(e==='lamps'){ // one by one, towards the player
    const D=F.D0||bfs(W.cellAt(P.x,.2,P.z),40,false),l=W.lamps.map((l,i)=>[i,D[l.c%(W.nx*W.nz)]]).filter(q=>q[1]>=0&&q[1]<9&&world.lampOn[q[0]]).sort((a,b)=>b[1]-a[1]);l.forEach(([i],k)=>setTimeout(()=>{if(world&&G.mode==='play'){world.kill[i]=3.4-k*.4+l.length*.5;const p=W.lamps[i].pos;snd.play('pop',{g:.5,p:V(...p),far:.1})}},k*430))}
  else if(e==='cross'){ // it crosses a junction in front of you
    const f=[-Math.sin(P.yaw),-Math.cos(P.yaw)];let d=Math.abs(f[0])>Math.abs(f[1])?(f[0]>0?0:1):(f[1]>0?2:3),c=W.cellAt(P.x,.2,P.z);for(let i=1;i<9;i++){if(!(W.open[c]>>d&1)||doorBetween(c,W.nb(c,d)))break;c=W.nb(c,d);if(i<4)continue;const s=(d<2?[2,3]:[0,1]).filter(k=>W.open[c]>>k&1);if(!s.length||W.room[c]>=0)continue;const k=pick(s),k2=k^1;const o=W.nb(c,k);if(W.isPocket(o))continue;const q=W.pos(o),far=W.isOpen(c,k2)&&!W.isPocket(W.nb(c,k2))?W.nb(c,k2):W.isOpen(c,d)?W.nb(c,d):-1;if(far<0)continue;foe.place(q[0],q[2],-DX[k],-DZ[k]);F.st='roam';F.goal=far;F.path=[];F.wait=0;F.sp=1.6;F.cool=5;F.sees=0;F.cross=1;let e2=far,dd=k2;if(!W.isOpen(c,k2))dd=d;while(W.isOpen(e2,dd)&&W.room[e2]<0)e2=W.nb(e2,dd);F.goal=e2;break}}}
// ---------------------------------------------------------------- the end of it
function kill(){if(G.mode!=='play')return;G.mode='dead';G.dt=0;P.scan=0;const f=V(-Math.sin(P.yaw),0,-Math.cos(P.yaw)),d=V(foe.p.x-P.x,0,foe.p.z-P.z).normalize();G.k={yaw0:P.yaw,yaw1:Math.atan2(-d.x,-d.z),pit0:P.pitch,behind:f.dot(d)<.5};let a=G.k.yaw1-G.k.yaw0;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;G.k.yaw1=G.k.yaw0+a;G.k.d=d;G.k.from=foe.head.clone();snd.stopAll(.05);snd.play('sting',{g:.9*SV.scare/100,j:0,dry:1});setTimeout(()=>snd.play('scream',{g:1.0*SV.scare/100,j:0,dry:1}),G.k.behind?170:40);document.body.classList.remove('ing');$('sub').className='';G.radio=[];if(document.pointerLockElement){G.locked=0;document.exitPointerLock()}}
function deathCam(dt){G.dt+=dt;const t=G.dt,k=G.k,tn=k.behind?.17:.10,a=sm(0,tn,t);P.yaw=mix(k.yaw0,k.yaw1,a);P.pitch=mix(k.pit0,-.02,a);const c=V(P.x,P.eye,P.z),near=sm(tn*.6,tn+.20,t);
  const fw=k.d,sd=V(0,1,0).cross(fw).normalize();const base=c.clone().addScaledVector(fw,mix(1.5,.50-.13*sm(.25,1.4,t),near));base.y=P.eye-.115+Math.sin(t*31)*.008;const sh=G.calm?.3:1;const j=V(Math.sin(t*43)*.012,Math.sin(t*37+1)*.012,Math.sin(t*51+2)*.010).multiplyScalar(sh*sm(.2,.4,t));base.add(j);
  // the whole body is brought so that the head arrives at that point
  const look=c.clone().sub(base).add(V(0,-.10,0)).normalize();foe.look.copy(look);foe.lookNow.copy(look);foe.jaw=mix(.3,1.04+Math.sin(t*58)*.05,sm(tn,tn+.13,t));foe.scr=sm(tn,tn+.13,t);
  const bw=fw.clone().negate();// body direction: towards the camera
  const up=V(0,1,0),d=bw.clone().multiplyScalar(.86).add(V(0,.34,0)).normalize(),lf=up.clone().cross(d).normalize(),u2=d.clone().cross(lf).normalize();const r=new THREE.Matrix4().makeBasis(lf,d,u2.clone().negate());const rel=foe.J[foe.ix.head].clone().sub(foe.J[foe.ix.root]).applyMatrix4(r);if(!G.k.off)G.k.off=rel;const root=base.clone().sub(G.k.off);
  const half=S/2-.03,h=x=>{const L=x==='L'?1:-1;const wl=bw.clone().multiplyScalar(-1);const s=sd.clone().multiplyScalar(-L);const reach=sm(.05+(L>0?.05:0),.30,t);const p=c.clone().addScaledVector(fw,mix(1.0,.16,reach)).addScaledVector(s,P.room?.30:half-.02);p.y=P.eye+(L>0?-.10:.06);return{p,n:s.clone().negate(),d:bw.clone().add(V(0,.25,0)).normalize(),t:1}};
  const legs=x=>{const L=x==='L'?1:-1,s=sd.clone().multiplyScalar(-L),p=root.clone().addScaledVector(s,.30).addScaledVector(fw,.05);p.y=.02;return{p,n:V(0,1,0),d:bw.clone(),t:1}};
  foe.g.visible=true;foe.update(dt,W,cam.position,{root:{r,p:root},hands:{L:h('L'),R:h('R')},feet:{L:legs('L'),R:legs('R')},tilt:Math.sin(t*9)*.10+.12,snap:40,grab:1});const e=G.k.off,hp=foe.head;e.add(hp.clone().sub(base).multiplyScalar(.6));
  G.trau=Math.max(G.trau,.95*sm(.05,.2,t)*(1-sm(1.0,1.5,t)));G.ca=.16+.34*Math.exp(-Math.max(0,t-tn-.1)*3)+(Math.sin(t*19)>.75?.14:0);fx.gl.value=SV.flash?0:.10*sm(tn,tn+.1,t)+(Math.sin(t*23+1)>.82?.35:0);if(near>=1&&!k.hr){k.hr=1;foe.hreset=true}G.red=.35*sm(.5,1.2,t);
  if(t>1.42&&!G.cut){G.cut=1;G.fade=1;G.fadeTo=1;snd.stopAll(.04);snd.duck.gain.value=1;foe.g.visible=false;U.uCn.value=0;setTimeout(()=>{if(G.mode==='dead'){G.talk=0;snd.say(pick(['dead1','dead2','dead3']),(tx,d)=>sub(tx,d))}},900);setTimeout(showDead,2100)}}
function showDead(){if(G.mode!=='dead')return;show('dead');const m=Math.floor(G.time/60),s=Math.floor(G.time%60);$('dT').textContent=`Night ${G.n}. ${G.done} of ${G.need} boxes repaired in ${m}:${String(s).padStart(2,'0')}.`;$('dTip').textContent=pick(['Hold your breath inside a side duct and it can pass within an inch of you.','Shut a grille behind you. It has to break through.','Fast crawling can be heard far away. Stop, wait, listen.','A lamp that stutters means that it is close.','Turn the torch off when you see it before it sees you.','The scanner shows movement. It does not show where it will go next.']);
  try{parent.postMessage({dw:'round'},'*')}catch(e){}if(window.DWReward){DWReward.clear();if(G.done>0&&!G.revived)DWReward.offer({at:$('dA'),label:'Keep my repairs',note:'Watch a short video ad and start again with the boxes that you already repaired. One time per night.',give:()=>{G.revived=1;again(true)}})}}
async function again(keep){const d=boxes.filter(b=>b.done).map(b=>b.key);hideAll();G.fade=1;await begin(G.n,G.seed,keep?d:[])}
function escape(){G.mode='out';G.dt=0;hatch.open=1;snd.play('hatch',{g:1,p:V(hatch.x,1,hatch.z),ref:3});snd.loop('chase','chase',0);snd.loop('dread','dread',0);document.body.classList.remove('ing');if(document.pointerLockElement){G.locked=0;document.exitPointerLock()}G.radio=[];G.talk=1.2;radio(G.n===5?'out5':'out1');const nx=G.n+1;if(nx>SV.night)SV.night=nx;const b=SV.best||{};if(typeof b!=='object')SV.best={};SV.best=typeof SV.best==='object'&&SV.best?SV.best:{};if(!SV.best[G.n]||G.time<SV.best[G.n])SV.best[G.n]=Math.round(G.time);save()}
function outCam(dt){G.dt+=dt;const t=G.dt;hatch.hd.rotation.y=-sm(.2,1.9,t)*1.75;hatch.w.rotation.z+=dt*2*(1-sm(0,.6,t));const d=[DX[hatch.d],DZ[hatch.d]],yw=Math.atan2(-d[0],-d[1]);let a=yw-P.yaw;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;P.yaw+=a*(1-Math.exp(-dt*3));P.pitch=mix(P.pitch,0,1-Math.exp(-dt*3));P.eye=mix(P.eye,1.05,1-Math.exp(-dt*2));if(t>1.2){const k=dt*.75;P.x+=(hatch.x-P.x)*(1-Math.exp(-dt*1.6));P.z+=(hatch.z-P.z)*(1-Math.exp(-dt*1.6))}if(t>1.7){G.fadeTo=1;G.fadeK=1.1}if(t>3.4&&!G.cut){G.cut=1;showWin()}}
function showWin(){show('win');const m=Math.floor(G.time/60),s=Math.floor(G.time%60);$('wT').textContent=G.n===5?'The last shift':'Night '+G.n+' is over';$('wS').textContent=G.n===5?'You are out, and they are welding the intake shut. On the drive home, the radio in your van switches itself on.':`${night(G.n).name}. Out in ${m}:${String(s).padStart(2,'0')}.`;$('wA').textContent=G.n===5?'Overtime':'Night '+(G.n+1)+': '+night(G.n+1).name;try{parent.postMessage({dw:'round'},'*')}catch(e){}}
// ---------------------------------------------------------------- screens
const SCR=['warn','menu','nights','set','how','tapes','pause','dead','win'];function hideAll(){for(const s of SCR)$(s).classList.add('hide');if(window.DWReward)DWReward.clear()}
function show(s){hideAll();$(s).classList.remove('hide');G.scr=s;if(s==='menu'){$('mP').textContent=SV.night>1?'Night '+SV.night:'Start the shift';$('mPs').textContent=night(SV.night).name}if(s==='nights')listNights();if(s==='tapes')listTapes();if(s==='set')fillSet()}
function listNights(){$('nl').innerHTML='';const top=Math.max(6,SV.night);for(let i=1;i<=Math.min(top,12);i++){const b=document.createElement('button'),lk=i>SV.night;b.className='nt'+(lk?' lk':'');b.disabled=lk;const t=SV.best&&SV.best[i];b.innerHTML=`<b>${i}</b><span>${lk?'Locked':night(i).name}<small>${t?'Out in '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'):lk?'':night(i).boxes+' boxes'}</small></span>`;b.onclick=()=>go(i);$('nl').appendChild(b)}}
function listTapes(){$('tl').innerHTML=TAPES.map((t,i)=>`<div class="tp${SV.tapes.includes(i)?'':' lk'}"><b>Tape ${i+1}</b><p>${SV.tapes.includes(i)?t:'Still somewhere in the ducts of night '+(i+1)+'.'}</p></div>`).join('')}
function fillSet(){for(const k of['q','hard'])$('s_'+k).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',SV[k]===b.dataset.v));for(const k of['vol','scare','sens','bob'])$('s_'+k).value=SV[k];for(const k of['flash','inv','sub'])$('s_'+k).setAttribute('aria-pressed',!!SV[k])}
function pause(){if(G.mode!=='play')return;G.mode='pause';for(const k in K)K[k]=0;snd.c&&snd.c.suspend();show('pause');if(document.pointerLockElement)document.exitPointerLock()}
function resume(){hideAll();G.mode='play';snd.c&&snd.c.resume();lock()}
async function go(n){snd.start();hideAll();SV.last=n;G.revived=0;await begin(n,(Math.random()*9e5|0)+1,[]);lock()}
async function begin(n,seed,keep){G.mode='load';hideAll();$('load').classList.remove('hide');$('load').classList.remove('out');$('lN').textContent=n<6?'Night '+n:'Overtime';$('lT').textContent=night(n).name;$('lb').style.transform='scaleX(.1)';G.fade=G.fadeTo=1;snd.stopAll(.3);const t0=performance.now();if(!(world&&G.seed===seed&&!G.menu&&G.n===n))await setup(n,seed);else await setup(n,seed);if(snd.ready)await Promise.race([snd.ready,new Promise(r=>setTimeout(r,9000))]);for(const s of night(n).say)snd.c&&snd.get('v/'+s);
  spawn();for(const b of boxes)if(keep.includes(b.key)){b.done=1;b.prog=1;b.open=1;b.litT=0;G.done++;W.lamps.forEach((l,i)=>{if(l.sector===b.r&&l.mode!=='dead')world.lampOn[i]=1})}if(G.done>=G.need)hatch.sg.material.color.setRGB(.18,2.4,.5);G.cut=0;G.red=0;G.trau=0;fx.gl.value=0;G.ca=0;objective();frame(0,true);await new Promise(r=>setTimeout(r,Math.max(0,1500-(performance.now()-t0))));$('load').classList.add('out');setTimeout(()=>$('load').classList.add('hide'),700);G.mode='play';G.fadeTo=0;G.fadeK=.9;document.body.classList.add('ing');G.talk=1.6;if(!keep.length)for(const s of night(n).say)radio(s);if(n===1)G.teach=1}
async function toMenu(){hideAll();G.mode='menu';snd.c&&snd.c.resume();snd.stopAll(.2);document.body.classList.remove('ing');G.fade=1;G.fadeTo=1;if(!G.menu)await setup(1,4,true);menuSet();G.fadeTo=0;G.fadeK=.8;show('menu')}
function menuSet(){ // a long corridor with a lamp, and something at its end
  let best=null;W.lamps.forEach((l,i)=>{if(l.t!=='white'||W.room[l.c]>=0)return;for(let d=0;d<4;d++){let c=l.c,n=0;while(W.open[c]>>d&1&&W.room[c]<0&&n<7){c=W.nb(c,d);n++}let e=l.c,m=0;while(W.open[e]>>(d^1)&1&&m<3&&W.room[e]<0){e=W.nb(e,d^1);m++}if(m>=2&&n>=2&&(!best||n+m>best.s))best={s:n+m,l,i,d,e,n}}});
  const b=best||{l:W.lamps[0],i:0,d:0,e:W.lamps[0].c,n:3},p=W.pos(b.l.c);G.ms={x:p[0]-DX[b.d]*2.0,z:p[2]-DZ[b.d]*2.0,yaw:Math.atan2(-DX[b.d],-DZ[b.d]),lp:p,d:b.d,i:b.i,n:b.n};P.x=G.ms.x;P.z=G.ms.z;b.l.mode='on';P.eye=.55;P.yaw=G.ms.yaw;P.pitch=0;foe.g.visible=false;U.uCn.value=0;G.mt=0;G.mp=0;P.torch=0;P.scan=0;P.scanK=0;boxes.forEach(b=>0)}
function menuTick(dt){const m=G.ms;if(!m)return;G.mt+=dt;const T=G.mt%19;P.yaw=m.yaw+Math.sin(G.t*.21)*.05;P.pitch=-.01+Math.sin(G.t*.17)*.02;P.eye=.54+Math.sin(G.t*.9)*.006;world.lampOn[m.i]=1.9;
  if(T>9&&G.mp===0){G.mp=1;const k=Math.min(m.n,3.2)*S;foe.place(m.lp[0]+DX[m.d]*k,m.lp[2]+DZ[m.d]*k,-DX[m.d],-DZ[m.d]);foe.g.visible=true}
  if(G.mp===1){if(T<9)G.mp=2;const s=T>10.4&&T<13.4?.55:0;foe.speed=mix(foe.speed,s,.1);if(foe.speed>.02)foe.moveTo(foe.p.x-DX[m.d]*foe.speed*dt,foe.p.z-DZ[m.d]*foe.speed*dt);foe.look.set(m.x,.55,m.z).sub(foe.head).normalize();foe.jaw=mix(foe.jaw,T>14.2?.7:.14,.08);foe.scr=mix(foe.scr,T>14.2?.7:0,.08);if(T>13.6&&T<15.4)world.kill[m.i]=Math.max(world.kill[m.i],.25);if(T>15.6){world.kill[m.i]=1.3;G.mp=2;foe.g.visible=false;U.uCn.value=0}}
  if(G.mp===2&&T<1)G.mp=0}
// ---------------------------------------------------------------- one picture
const dirV=V(),tv=V(),pr0={i:[255,255,255,255],a:[0,0,0,0],d:[0,0,0,0]};
function player(dt){const s=SV.sens/100*.0021*(touch?1.15:1);P.yaw-=mdx*s;P.pitch=cl(P.pitch-mdy*s*(SV.inv?-1:1),-1.35,1.3);const tl=cl(-mdx*.0006,-.05,.05);mdx=mdy=0;
  let ix=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+T.mx,iz=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0)+T.my;if(G.ai)[ix,iz]=G.ai;let l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l;l=1}
  const want=(K.ShiftLeft||K.ShiftRight||T.run||G.run)&&l>.3&&iz<.3,quiet=K.ControlLeft||K.KeyC||(touch&&l<.55);P.hold=(K.Space||T.hold||G.holdB)&&P.gasp<=0?1:0;
  if(P.wind>0)P.wind-=dt;const run=want&&P.stam>0&&P.wind<=0&&!P.scan&&!P.hold;P.stam=cl(P.stam+(run?-dt/8.5:dt/11),0,1);if(P.stam<=0&&P.wind<=0){P.wind=3.2;snd.play('br_out',{g:.7})}
  // breath
  if(P.hold){if(!P.held){P.held=1;snd.play('br_in',{g:.65,j:0})}P.air-=dt/8.5;if(P.air<=0){P.gasp=2.2;P.air=0}}else if(P.held){P.held=0;if(P.air<.35){P.gasp=Math.max(P.gasp,1.6)}}
  G.gaspNow=0;if(P.gasp>0){if(!P.gs){P.gs=1;snd.play('br_out',{g:1,j:0});noise(7);G.gaspNow=1}P.gasp-=dt;if(P.gasp<=0)P.gs=0}if(!P.hold)P.air=Math.min(1,P.air+dt/6);
  const inR=P.room,sp0=(run?2.2:quiet?.72:1.32)*(inR?1.25:1)*(P.use?0:1)*(P.hold?.45:1)*(P.wind>0?.8:1);const cy=Math.cos(P.yaw),sy=Math.sin(P.yaw),wx=(ix*cy+iz*sy)*sp0,wz=(iz*cy-ix*sy)*sp0,k=1-Math.exp(-dt*(l>0?7:10));P.vx+=(wx-P.vx)*k;P.vz+=(wz-P.vz)*k;
  const r=.27;let nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;const c0=W.cellAt(P.x,.2,P.z);
  // low enough for the opening?
  const mouth=(x,z)=>{const c=W.cellAt(x,.2,z);return c>=0&&W.kind[c]===1&&W.kind[c0]>1&&P.eye>.80};
  if(mouth(nx+Math.sign(P.vx)*r*.7,P.z))nx=P.x;if(mouth(P.x,nz+Math.sign(P.vz)*r*.7))nz=P.z;
  let bx=0,bz=0;if(free(nx,P.z,r))P.x=nx;else bx=1;if(free(P.x,nz,r))P.z=nz;else bz=1;
  // slide round the corner of an opening
  const slide=(ax)=>{const v=ax?P.vz:P.vx;if(Math.abs(v)<.25)return;const c=ax?P.x:P.z,m=(Math.floor(c/S)+.5)*S,q=ax?W.cellAt(P.x,.2,P.z+Math.sign(v)*S*.7):W.cellAt(P.x+Math.sign(v)*S*.7,.2,P.z);const cc=W.cellAt(P.x,.2,P.z);if(q<0||!W.kind[q])return;const d=ax?(v>0?2:3):(v>0?0:1);if(!(W.open[cc]>>d&1)||doorBetween(cc,W.nb(cc,d)))return;const s=cl(m-c,-1.5*dt,1.5*dt);if(ax){if(free(P.x+s,P.z,r))P.x+=s}else if(free(P.x,P.z+s,r))P.z+=s};if(bz)slide(1);if(bx)slide(0);if(bx)P.vx*=.5;if(bz)P.vz*=.5;
  const c=W.cellAt(P.x,.2,P.z);P.room=W.room[c]>=0?1:0;if(c!==P.cell){P.cell=c;P.hid=W.pockets.findIndex(p=>p.c===c)}const dHid=P.hid>=0&&doors[W.pockets[P.hid].door];P.inHide=P.hid>=0&&dHid&&!dHid.broken&&dHid.to<.5;
  let tall=P.room;if(tall)for(const[a,b]of[[.42,0],[-.42,0],[0,.42],[0,-.42]]){const q=W.cellAt(P.x+a,.2,P.z+b);if(q>=0&&W.kind[q]===1&&W.open[c]&&((P.vx*a+P.vz*b)>.12))tall=0}P.eye=mix(P.eye,tall?1.52:.53,1-Math.exp(-dt*(tall?4:6.5)));
  const v=Math.hypot(P.vx,P.vz);P.moved=v>.25;P.still=P.moved?0:P.still+dt;P.v=v;
  // hands and knees
  P.step+=v*dt/(P.room?.72:.58);if(P.step>=1){P.step-=1;P.side^=1;if(P.room)snd.play('palm',{g:.16+.10*v,r:.7});else{snd.play('palm',{g:.20+.22*v*(quiet?.5:1),wet:.35});if(Math.random()<.5)snd.play('knee',{g:.10+.10*v,at:.16})}noise(P.room?(run?7:quiet?1:2.8):run?11:quiet?1.4:4.2)}
  if(!P.hold&&P.gasp<=0&&P.still>.5)noise(F.st==='smell'&&F.on?1.5:F.near>.5?1.3:.9);if(P.hold)P.noise=Math.min(P.noise,.2);
  P.roll=mix(P.roll||0,tl+(ix*-.012),1-Math.exp(-dt*6));
  // torch
  if(P.torch){P.bat-=dt/(SV.hard==='calm'?2.6:1.9);if(P.bat<=0){P.bat=0;P.torch=0;snd.play('pop',{g:.4});hint('The torch is empty.')}else if(P.bat<18&&!G.low){G.low=1;radio('low')}}if(P.bat>40)G.low=0}
let tl=1,am=V(),li=[new THREE.Vector4,new THREE.Vector4],lc=[V(),V()];
function frame(dt,force){G.t+=dt;U.uT.value=G.t;if(!W||!world)return;const pl=G.mode==='play',M=G.mode;
  if(pl){G.time+=dt;player(dt);foeAI(dt);if(G.mode==='play'){director(dt);using(dt)}}else if(M==='menu'||M==='boot')menuTick(dt);else if(M==='out')outCam(dt);
  P.noise*=Math.exp(-dt*3.2);
  // camera
  const b=SV.bob/100,ph=P.step*Math.PI+(P.side?Math.PI:0),mv=cl((P.v||0)/1.3,0,1.4)*(pl?1:0),br=Math.sin(G.t*1.5)*.004*(P.hold?.1:1);G.trau=Math.max(0,G.trau-dt*1.5);const sh=G.trau*G.trau*(SV.flash?.5:1);
  cam.position.set(P.x,P.eye+br+(Math.abs(Math.sin(ph))*-.030+.012)*mv*b,P.z);const fwd=dirV.set(-Math.sin(P.yaw)*Math.cos(P.pitch),Math.sin(P.pitch),-Math.cos(P.yaw)*Math.cos(P.pitch));cam.position.x+=Math.cos(P.yaw)*Math.sin(ph)*.016*mv*b;cam.position.z-=Math.sin(P.yaw)*Math.sin(ph)*.016*mv*b;
  cam.rotation.set(P.pitch+Math.sin(ph*2)*.007*mv*b+(Math.sin(G.t*71)*.030+Math.sin(G.t*43)*.02)*sh,P.yaw+(Math.sin(G.t*61+1)*.030+Math.sin(G.t*37)*.02)*sh,(P.roll||0)*b+Math.sin(ph)*.013*mv*b+Math.sin(G.t*53+2)*.05*sh,'YXZ');
  if(M==='dead')deathCam(dt);cam.updateMatrixWorld();if(M==='dead'){cam.position.set(P.x,P.eye,P.z);cam.rotation.y=P.yaw+Math.sin(G.t*61)*.02*G.trau;cam.rotation.x=P.pitch+Math.sin(G.t*71)*.02*G.trau;cam.updateMatrixWorld()}
  const cc=W.cellAt(cam.position.x,cam.position.y,cam.position.z);if(cc>=0&&W.kind[cc])world.see(cc);
  // lamps die near it
  if(F.on&&pl||M==='dead'){W.lamps.forEach((l,i)=>{const d=Math.hypot(l.pos[0]-foe.p.x,l.pos[2]-foe.p.z);if(d<2.6&&world.lampOn[i]&&world.kill[i]<=0&&F.st!=='smell'){if(Math.random()<dt*(F.st==='hunt'?5:2.2)){world.kill[i]=rnd(.5,1.9);if(l.pos&&F.pd<9)snd.play('pop',{g:.3,p:V(...l.pos),far:.2})}}})}
  world.lamps(G.t,dt||.001);
  // torch in the right hand
  const rt=V(1,0,0).applyQuaternion(cam.quaternion),up=V(0,1,0).applyQuaternion(cam.quaternion),fw=V(0,0,-1).applyQuaternion(cam.quaternion);const sick=F.near>.55&&pl?(Math.sin(G.t*37)*Math.sin(G.t*23+1)>.35?.35:1):1;tl=mix(tl,P.torch?(P.bat<14?(.45+.4*Math.sin(G.t*17)*Math.sin(G.t*5)):1)*sick:0,1-Math.exp(-dt*24));
  const tp=V(.155+Math.sin(ph)*.012*mv,-.150-Math.abs(Math.cos(ph))*.016*mv+Math.sin(G.t*1.4)*.002,-.36);G.sw=G.sw||V();G.sw.lerp(fw,1-Math.exp(-dt*13)).normalize();const td=G.sw.clone();U.uFp.value.copy(cam.position).addScaledVector(rt,tp.x).addScaledVector(up,tp.y).addScaledVector(fw,-tp.z-.05);U.uFd.value.copy(td).addScaledVector(rt,-.045).addScaledVector(up,.035).normalize();U.uFr.value.copy(rt);U.uFi.value=M==='menu'||M==='boot'?0:5.2*tl;if(M==='dead'){const f=P.torch?1:.75;U.uFp.value.copy(cam.position).addScaledVector(up,-.20+Math.sin(G.dt*13)*.02).addScaledVector(rt,.17).addScaledVector(fw,-.06);U.uFd.value.copy(fw).addScaledVector(up,.26).addScaledVector(rt,-.24).normalize();U.uFi.value=.50*f*(.8+.2*Math.sin(G.dt*47))}
  // it
  if(foe.g.visible&&M!=='dead'){const inR=W.room[W.cellAt(foe.p.x,.2,foe.p.z)]>=0;foe.update(Math.max(dt,.0001),W,cam.position,{room:inR,tilt:F.st==='smell'?Math.sin(G.t*1.3)*.5:Math.sin(G.t*.7)*.22+(F.tw_||0),snap:F.st==='hunt'?14:5})}
  if(foe.g.visible)foe.light(world,dt||.1);if(foe.g.visible&&foe.p.distanceTo(cam.position)>10)U.uCn.value=0;
  const hd=foe.head.distanceTo(cam.position);const on=foe.g.visible&&(F.on||M==='dead');const toF=foe.head.clone().sub(cam.position).normalize();const vis=on&&pl&&hd<11&&fw.dot(toF)>.72&&F.los;F.near=mix(F.near,on?cl(1.25-(M==='dead'?0:F.pd)/6.5,0,1):0,1-Math.exp(-dt*2.5));
  if(vis&&!F.vis){if(!F.lastSee||G.time-F.lastSee>9){snd.play('sting',{g:(hd<5?.55:.30)*SV.scare/100,j:0});G.trau=Math.max(G.trau,.2);if(!G.saw){G.saw=1;G.talk=Math.max(G.talk||0,1.6);G.radio.unshift('see');if(G.n===1)radio('hide')}}F.lastSee=G.time}F.vis=vis;if(vis)F.lastSee=G.time;
  foe.u.uNear.value=1;
  G.ca=mix(G.ca||0,pl?F.near*.22+(P.air<.4?.10:0):M==='dead'?G.ca:0,1-Math.exp(-dt*3));if(pl)fx.gl.value=SV.flash?0:F.near>.6&&Math.sin(G.t*3.1)*Math.sin(G.t*7.7)>.55?.10*F.near:0;
  // doors, boxes, small things
  for(const d of doors){if(d.broken){if(d.t<1.2){d.t+=dt;d.g.position.addScaledVector(d.fly,dt);d.fly.y-=6*dt;if(d.g.position.y<.04){d.g.position.y=.04;d.fly.multiplyScalar(.3);d.fly.y=0}d.g.rotation.x=mix(d.g.rotation.x,-1.5,1-Math.exp(-dt*6))}continue}const a=d.ang;d.ang+=cl(d.to-d.ang,-dt*3.1,dt*3.1);if(d.shake>0||a!==d.ang||force)setDoor(d);if(d.shake>0)d.shake=Math.max(0,d.shake-dt*2)}
  for(const x of boxes){x.dr.rotation.y=mix(x.dr.rotation.y,x.open?-2.05:0,1-Math.exp(-dt*4.5));x.lv.rotation.x=mix(x.lv.rotation.x,x.done?-.35:1.5,1-Math.exp(-dt*7));const u=x.l1.material.uniforms.uGlow;if(!x.tint){x.tint=1;x.l1.geometry=x.l1.geometry.clone();x.l1.geometry.setAttribute('col',x.l1.geometry.attributes.col.clone())}if(x.ds!==x.done){x.ds=x.done;const c=x.l1.geometry.attributes.col;for(let i=0;i<c.count;i++)c.setXYZW(i,x.done?.15:.72,x.done?.72:.08,x.done?.25:.05,1);c.needsUpdate=true}u.value=x.done?9:5+4*Math.sin(G.t*5);if(x.done&&x.litT>0)x.litT-=dt}
  for(const m of blade)m.m.rotation.z+=dt*2.6;
  dyn.forEach(m=>{m.userData.k=(m.userData.k||0)+1});if(((G.fc=(G.fc||0)+1)&15)===0)for(const m of dyn)if(m.pr)setProbe(m,m.pr);
  // the scanner
  P.scanK=mix(P.scanK,P.scan&&pl?1:0,1-Math.exp(-dt*7));const sc=P.scanK;U.uGp.value.copy(cam.position).addScaledVector(rt,-.10).addScaledVector(up,-.13).addScaledVector(fw,.26);U.uGc.value.set(.02,.09,.05).multiplyScalar(sc*.16);
  drawArms(dt,ph,mv,rt,up,fw,sc);if(sc>.02)drawScan(dt);
  // the eye gets used to the dark
  world.probe(tv.set(P.x,Math.min(P.eye,2.6),P.z),pr0);let L=tl*.10;for(let k=0;k<4;k++)if(pr0.i[k]!==255)L+=pr0.a[k]*world.lampV[pr0.i[k]]*(W.lamps[pr0.i[k]].t==='red'?.4:1);G.L=L;G.ex=mix(G.ex,cl(1.85-Math.sqrt(L)*2.3,.95,1.75)*(M==='menu'?1.35:1),1-Math.exp(-dt*(L>.1?2.5:.7)));
  const dk=G.dk=mix(G.dk||0,L<.03?1:0,1-Math.exp(-dt*(L<.03?.55:3)));U.uAmb.value.setRGB(.0022,.0028,.0030).multiplyScalar(1+dk*10);fx.ex.value=G.ex;fx.ca.value=G.ca;fx.red.value=G.red;fx.vg.value=.80+F.near*.12+(1-P.air)*(P.hold?.35:0);if(M==='dead')G.ex=1.15,fx.ex.value=1.15;fx.gr.value=.052;G.fade+=cl(G.fadeTo-G.fade,-dt*G.fadeK,dt*G.fadeK);fx.fade.value=cl(G.fade,0,1);
  if(!(G.skip))post.render(scene,cam,G.t,over,ocam);
  sounds(dt,pl,fw);hud(dt)}
// ---- the player's arms live in their own picture so that they never go through the steel
const hold=new THREE.Group,over=new THREE.Scene,ocam=new THREE.PerspectiveCamera(62,1,.01,5);
function drawArms(dt,ph,mv,rt,up,fw,sc){ocam.aspect=cam.aspect;ocam.fov=cam.aspect<1?72:62;ocam.updateProjectionMatrix();const vis=G.mode==='play'||G.mode==='out';over.visible=vis;if(!vis)return;ocam.position.copy(cam.position);ocam.quaternion.copy(cam.quaternion);ocam.updateMatrixWorld();hold.matrix.copy(cam.matrixWorld);hold.matrixWorldNeedsUpdate=true;const k=1-Math.exp(-dt*10),Q_=cam.quaternion.clone().invert(),loc=p=>p.clone().sub(cam.position).applyQuaternion(Q_);
  const ax=cl(cam.aspect/1.25,.42,1),crawl=!P.room&&P.eye<.8;
  // right hand: the torch
  const a=Math.sin(G.t*1.4)*.002,tp=V(.150*ax+Math.sin(ph)*.012*mv,-.150-Math.abs(Math.cos(ph))*.018*mv+a-(P.torch?0:.02),-.33);torchM.position.copy(tp);torchM.rotation.set(.05,.07+(G.lagx||0),0);const wr=tp.clone().add(V(.050,-.040,.070));arms.pose(1,V(.24,-.34,.16),wr,V(-.62,.14,-.74),V(-.30,.95,.1),V(.8,-.5,.3),'torch',k);arms.place(1,cam);
  // left hand: the floor, the scanner, or the thing being used
  const L=P.hand[0];let pose='rest',w=V(-.20,-.36,-.20),d=V(.2,-.2,-1),n=V(.6,-.7,0);const sh=V(-.23,-.27,.13);
  if(P.use){pose='reach';const t=G.tg;const p=t&&t.b?V(t.b.x,t.b.y+Math.sin(G.t*9)*.03,t.b.z):V(hatch.x,1.05+Math.sin(G.t*5)*.12,hatch.z);const q=loc(p).normalize().multiplyScalar(.42);w=q.add(V(-.04+Math.sin(G.t*11)*.012,-.05,.02));d=V(.25,.25,-1);n=V(.35,-.55,-.5)}
  else if(crawl&&sc<.5){pose='flat';if(L.t>=1&&(!L.p.lengthSq()||L.far)){}const hy=Math.min(P.pitch,.1);const cy=Math.cos(P.yaw),sy=Math.sin(P.yaw),home=(f,s)=>V(P.x-sy*f+cy*s,.045,P.z-cy*f-sy*s);const v=cl((P.v||0)/1.3,0,1.5);
      const now=home(.50,-.20);if(L.t>=1){const e=L.p.clone().sub(home(.46,-.20)),al=-(e.x*sy+e.z*cy);if(L.p.distanceTo(now)>.9||al<-.21||Math.abs(e.x*cy-e.z*sy)>.24){L.a.copy(L.p.distanceTo(now)>.9?now:L.p);L.t=0}}
      if(L.t<1){L.t=Math.min(1,L.t+dt*(2.3+v*2.2));const b=home(.60+v*.10,-.20),e=L.t*L.t*(3-2*L.t);L.p.copy(L.a).lerp(b,e);L.p.y=.045+Math.sin(L.t*Math.PI)*.085}
      w=loc(L.p.clone().add(V(sy*.10,.030,cy*.10)));d=V(-sy,-.10-(L.t<1?.5*Math.sin(L.t*Math.PI):0),-cy).applyQuaternion(Q_);n=V(0,-1,0).applyQuaternion(Q_)}
  if(sc>.01){const b=V(-.115*(ax<1?ax*.75:1),-.128+(sc-1)*.22+Math.sin(ph+1)*.008*mv,-.315);scannerM.visible=screenM.visible=true;scannerM.position.copy(b);scannerM.rotation.set(-.26,.24,.05);screenM.position.copy(b);screenM.rotation.copy(scannerM.rotation);if(sc>=.5||!crawl){pose='scan';w=b.clone().add(V(-.078,-.118,-.050));d=V(.60,.79,.02);n=V(.05,.02,1)}}else scannerM.visible=screenM.visible=false;
  G.lw=G.lw||w.clone();G.lw.lerp(w,pose==='flat'?1-Math.exp(-dt*26):k);G.ld=G.ld||d.clone();G.ld.lerp(d,k*1.4>1?1:k*1.4);G.ln=G.ln||n.clone();G.ln.lerp(n,k);arms.pose(0,sh,G.lw,G.ld,G.ln,V(-.75,pose==='flat'?.1:-.7,.25),pose,k);arms.place(0,cam);
  // light on them
  am.set(0,0,0);const S_=[];for(let q=0;q<4;q++){const i=pr0.i[q];if(i===255)continue;const c=U.uC.value[i];am.addScaledVector(c,pr0.a[q]*1.4);if(pr0.d[q]>0){const l=U.uL.value[i];S_.push([l,c,Math.max(c.x,c.y,c.z)*l.w/Math.max(.1,cam.position.distanceToSquared(l))])}}S_.sort((a,b)=>b[2]-a[2]);for(let q=0;q<2;q++){if(S_[q]){li[q].copy(S_[q][0]);if(li[q].w<=0)li[q].w=.3;lc[q].copy(S_[q][1])}else li[q].w=0}arms.light(am,li,lc);
  for(const m of[torchM,scannerM,torchG]){setProbe(m,pr0)}torchG.material.uniforms.uGlow.value=22*tl;torchG.position.copy(torchM.position);torchG.rotation.copy(torchM.rotation);}
let sT=0,blip=0;
function drawScan(dt){sT-=dt;if(sT>0)return;sT=.09;const x=scanCv.getContext('2d'),w=scanCv.width,c=w/2,s=11;for(const q of world.order||[]){if(W.cy(q)===0)seenCells.add(q)}x.fillStyle='#03120a';x.fillRect(0,0,w,w);x.save();x.translate(c,c+24);x.rotate(P.yaw);const px=P.x/S,pz=P.z/S;x.strokeStyle='#2d6b48';x.lineWidth=1.6;x.fillStyle='#0d3521';for(const q of seenCells){const a=(W.cx(q)-px)*s,b=(W.cz(q)-pz)*s;if(a*a+b*b>c*c*2.6)continue;x.fillStyle=W.room[q]>=0?'#1c5a38':'#0f3d26';x.fillRect(a,b,s+.4,s+.4);x.beginPath();for(let d=0;d<4;d++)if(!(W.open[q]>>d&1)){if(d===0){x.moveTo(a+s,b);x.lineTo(a+s,b+s)}if(d===1){x.moveTo(a,b);x.lineTo(a,b+s)}if(d===2){x.moveTo(a,b+s);x.lineTo(a+s,b+s)}if(d===3){x.moveTo(a,b);x.lineTo(a+s,b)}}x.stroke()}
  for(const d of doors)if(!d.broken&&seenCells.has(d.c)){const a=(d.x/S-px)*s,b=(d.z/S-pz)*s;x.fillStyle=d.to<.5?'#ffcf5a':'#5fae7f';x.fillRect(a-(d.al?1:4),b-(d.al?4:1),d.al?2:8,d.al?8:2)}
  const mk=(X,Z,col,f)=>{let a=(X/S-px)*s,b=(Z/S-pz)*s;const l=Math.hypot(a,b),m=c-13;const o=l>m;if(o){a*=m/l;b*=m/l}x.save();x.translate(a,b);x.rotate(-P.yaw);x.fillStyle=x.strokeStyle=col;x.lineWidth=2;f(o);x.restore()};
  for(const b of boxes)mk(b.x,b.z,b.done?'#3a7a55':'#ffb52e',()=>{if(b.done){x.strokeRect(-3.5,-3.5,7,7)}else{x.fillRect(-4,-4,8,8)}});if(hatch)mk(hatch.x,hatch.z,G.done>=G.need?'#5dff9b':'#7f9c8b',()=>{x.beginPath();x.arc(0,0,5,0,7);G.done>=G.need?x.fill():x.stroke()});
  blip+=.09;if(F.on&&foe.g.visible){const d=Math.hypot(foe.p.x-P.x,foe.p.z-P.z);if(d<15&&(F.sp>.12||F.st==='bash')){const f=(blip*1.5)%1;mk(foe.p.x,foe.p.z,`rgba(255,70,50,${1-f*.7})`,()=>{x.beginPath();x.arc(0,0,3+f*9,0,7);x.stroke();x.beginPath();x.arc(0,0,3,0,7);x.fill()});if(!G.bp||G.t-G.bp>cl(d/13,.16,1.1)){G.bp=G.t;beep(d)}}}
  x.restore();x.fillStyle='#d8ffe6';x.beginPath();x.moveTo(c,c+17);x.lineTo(c+5,c+30);x.lineTo(c,c+27);x.lineTo(c-5,c+30);x.fill();x.fillStyle='#6fd79b';x.font='700 13px Mono,monospace';x.textAlign='left';x.fillText(`${G.done}/${G.need}`,8,18);x.textAlign='right';x.fillText(Math.round(P.bat)+'%',w-8,18);x.fillStyle='rgba(0,0,0,.18)';for(let i=(G.t*30|0)%4;i<w;i+=4)x.fillRect(0,i,w,1.4);scanTx.needsUpdate=true}
function beep(d){const c=snd.c;if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=1250+cl(9-d,0,9)*60;g.gain.setValueAtTime(.022,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.05);o.connect(g);g.connect(snd.out);o.start();o.stop(c.currentTime+.06)}
let hb=0;function sounds(dt,pl,fw){if(!snd.c)return;snd.ear(cam.position,fw);const M=G.mode;const q=M==='dead'||M==='pause';snd.loop('amb','amb',q?0:M==='menu'||M==='boot'?.55:.62,{k:.8});const hu=pl&&(F.st==='hunt'||F.st==='bash')&&F.on;snd.loop('chase','chase',hu?.62:0,{k:hu?.15:.9});snd.loop('dread','dread',pl?cl(F.near*.6+(F.st==='seek'&&F.pd<14?.3:0)-(hu?.5:0),0,.55):M==='menu'&&G.mp===1?.4:0,{k:1.1});
  const fear=cl(F.near*1.1+(hu?.5:0)+(P.wind>0?.5:0),0,1);const br=pl&&!P.hold&&P.gasp<=0?.10+fear*.30:0;snd.loop('br',fear>.45?'br_fear':'br_calm',br,{k:.2});
  hb-=dt;if(pl&&(fear>.25||P.hold)&&hb<=0){const f=Math.max(fear,P.hold?.5+(1-P.air)*.5:0);hb=mix(1.05,.42,f);snd.play('heart',{g:.35+f*.75,j:0})}
  if(foe.g.visible&&pl&&F.on){const far=cl((F.pd-3)/20,0,.9),s=snd.loop('rat2','rattle',F.pd<18?1.0:0,{p:foe.head,far,ref:1.8,hq:1,k:.2});if(s){s.move&&s.move(foe.head);s.muf(far)}}else snd.loop('rat2','rattle',0);
  // the nearest lamp hums
  let b=-1,bd=5;W.lamps.forEach((l,i)=>{if(world.lampV[i]<.3)return;const d=Math.hypot(l.pos[0]-P.x,l.pos[2]-P.z);if(d<bd){bd=d;b=i}});const s=snd.loop('bz','buzz',b>=0&&!q?.09*world.lampV[b]:0,{p:V(),ref:.7,wet:.1,k:.06});if(s&&b>=0)s.move(V(...W.lamps[b].pos));
  let fd=9,fp=null;for(const m of blade){const d=m.p.distanceTo(cam.position);if(d<fd){fd=d;fp=m.p}}const f2=snd.loop('fan','fan',fp&&!q?.5:0,{p:fp||V(),ref:.9,k:.4,far:.25});if(f2&&fp)f2.move(fp)}
function hud(dt){if(hT>0){hT-=dt;if(hT<=0)$('hint').className=''}if(G.subT>0){G.subT-=dt;if(G.subT<=0)$('sub').className=''}if(G.note>0){G.note-=dt;if(G.note<=0)$('note').className=''}runRadio(dt);if(G.mode!=='play')return;
  const b=Math.ceil(P.bat/5);if(b!==G.hb){G.hb=b;$('bat').style.transform=`scaleX(${b/20})`;$('batw').classList.toggle('lo',P.bat<18)}const a=P.air<.995||P.hold;$('airw').classList.toggle('on',a);if(a)$('air').style.transform=`scaleX(${P.air})`;$('air').classList.toggle('lo',P.air<.3);$('runw').classList.toggle('on',P.stam<.98);$('run').style.transform=`scaleX(${P.stam})`;$('run').classList.toggle('lo',P.wind>0);
  const e=cl(F.on?(F.st==='hunt'||F.st==='bash'?1:F.sees):0,0,1);$('eye').style.opacity=e>.08||F.st==='hunt'?.25+e*.75:0;$('eye').classList.toggle('hot',F.st==='hunt'||F.st==='bash');
  if(G.teach){const t=G.time;const s=G.teach;const k=touch;if(s===1&&t>3){G.teach=2;hint(k?'Left thumb crawls. Right thumb looks around.':'W A S D to crawl. Mouse to look around.',5)}else if(s===2&&t>10){G.teach=3;hint(k?'Open the scanner. Yellow squares are the broken boxes.':'Q opens the scanner. Yellow squares are the broken boxes.',6)}else if(s===3&&t>20){G.teach=4;hint(k?'The torch button saves battery when a lamp is near.':'F switches the torch. The battery does not last all night.',5)}else if(s===4&&P.hid>=0){G.teach=5;hint('A side duct. Shut the grille and nothing can see you here.',5)}else if(s<=5&&F.on&&F.pd<9&&!G.tb){G.tb=1;hint(k?'Keep the breath button pressed when it is close.':'Hold SPACE to hold your breath when it is close.',6)}}}
// ---- keeps the picture smooth: fewer pixels when the graphics card is slow
let ft=[],lastA=0;function adapt(d){if(SV.q!=='auto'&&qual.name==='high')return;ft.push(d);if(ft.length<50)return;const a=ft.slice().sort((x,y)=>x-y)[25];ft=[];const s=qual.scale;if(a>27&&s>.5){qual.scale=Math.max(.5,s*(a>40?.78:.88));if(qual.scale<.75&&qual.aa>0)qual.aa=0;resize();G.t0=G.t}else if(a<14&&s<1&&G.t-(G.t0||0)>12){qual.scale=Math.min(1,s*1.08);resize();G.t0=G.t}}
let last=0;function tick(n){requestAnimationFrame(tick);if(G.manual)return;const d=Math.min(80,n-last);last=n;if(document.hidden||G.mode==='pause'||G.busy)return;if(d>0){if(G.mode==='play')adapt(d);frame(Math.min(.05,d/1000))}}
// ---- start
function bind(){$('mP').parentNode.onclick=()=>go(SV.night);$('mN').onclick=()=>show('nights');$('mS').onclick=()=>show('set');$('mH').onclick=()=>show('how');$('mT').onclick=()=>show('tapes');document.querySelectorAll('.bk').forEach(b=>b.onclick=()=>show(G.mode==='pause'?'pause':'menu'));
  $('wOk').onclick=()=>{snd.start();show('menu');G.fadeTo=0;G.fadeK=.6;G.mode='menu'};$('pR').onclick=resume;$('pS').onclick=()=>show('set');$('pM').onclick=()=>toMenu();$('pA').onclick=()=>{snd.c.resume();again(false)};$('dA').onclick=()=>again(false);$('dM').onclick=()=>toMenu();$('wA').onclick=()=>go(G.n+1);$('wM').onclick=()=>toMenu();
  for(const k of['q','hard'])$('s_'+k).querySelectorAll('button').forEach(b=>b.onclick=()=>{SV[k]=b.dataset.v;save();fillSet();if(k==='q'){qual.scale=1;setQ()}});for(const k of['vol','scare','sens','bob'])$('s_'+k).oninput=e=>{SV[k]=+e.target.value;save();if(k==='vol')snd.volume(SV.vol/100)};for(const k of['flash','inv','sub'])$('s_'+k).onclick=()=>{SV[k]=SV[k]?0:1;save();fillSet()};
  addEventListener('keydown',e=>{if(e.code==='Escape'&&G.mode==='pause'&&G.scr==='pause'&&G.t-(G.pt||0)>.3)resume()})}
async function boot(){document.body.classList.toggle('touch',touch);if(touch)touchUI();bind();setQ();const B=$('bootb');const st=p=>B.style.transform=`scaleX(${p})`;st(.08);const an=Math.min(8,R.capabilities.getMaxAnisotropy());
  try{const[a,b,c]=await Promise.all([fetch('p.bin').then(r=>r.arrayBuffer()),loadArray(`t_c_${qual.tex}.webp`,true,an),loadArray(`t_n_${qual.tex}.webp`,false,an)]);bin=a;U.uTc.value=b;U.uTn.value=c;st(.4);initMats();models=new Models(bin);[foe,arms]=await Promise.all([Creature.load(''),Arms.load('')]);st(.65);scene.add(foe.g);foe.step=foeStep;over.add(arms.g);torchM=models.mesh('torch');torchG=models.mesh('torchglass');scannerM=models.mesh('scanner');scanCv=document.createElement('canvas');scanCv.width=scanCv.height=176;scanTx=new THREE.CanvasTexture(scanCv);screenM=new THREE.Mesh(models.geo('screen'),new THREE.MeshBasicMaterial({map:scanTx,color:new THREE.Color(1.5,1.5,1.5),toneMapped:false}));scanTx.colorSpace=THREE.SRGBColorSpace;hold.add(torchM,torchG,scannerM,screenM);hold.matrixAutoUpdate=false;over.add(hold);G.foe=foe;G.P=P;G.F=F;G.setDoor=setDoor;G.fx=fx;G.post=post;G.cam=cam;G.snd=snd;G.arms=arms;G.hold=hold;G.sc=scene;
    if(document.fonts)await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]);await setup(1,4,true);menuSet();st(.9);
    // warm up every shader now, so that the first scare does not stutter
    foe.g.visible=true;foe.place(P.x+.8,P.z,-1,0);G.mode='boot';over.visible=true;arms.g.visible=true;frame(.016,true);R.compile(over,ocam);foe.g.visible=false;U.uCn.value=0;frame(.016,true);st(1);G.ready=1;
    setTimeout(()=>{$('boot').classList.add('out');setTimeout(()=>$('boot').remove(),800);show('warn')},350);requestAnimationFrame(tick)}
  catch(e){console.error(e);$('bootm').textContent='The game could not start. Please reload the page.'}}
Object.assign(G,{frame,go,begin,setup,spawn,kill,hunt,U,THREE,doors:()=>doors,boxes:()=>boxes,items:()=>items,hatch:()=>hatch,route,bfs,swing,K,toMenu,resize,SV,show,mdx:(a,b)=>{mdx+=a;mdy+=b},noise,setQ,qual:()=>qual,menuSet,seen:()=>seenCells});
boot();
