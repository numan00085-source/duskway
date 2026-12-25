export const I={mx:0,my:0,lx:0,ly:0,fire:false,aim:false,sprint:false,jump:false,crouch:false,touch:false,locked:false,q:[] as string[],free:false};
export const keys=new Set<string>();let on=false;let el:HTMLElement;
export const opt={sens:1,inv:false,fix:false};
/** action -> its keys; the first one is the one the player sees and can change */
const DEF:Record<string,string[]>={fwd:['KeyW','ArrowUp'],bk:['KeyS','ArrowDown'],lf:['KeyA','ArrowLeft'],rt:['KeyD','ArrowRight'],run:['ShiftLeft','ShiftRight'],jump:['Space'],use:['KeyF','KeyE'],reload:['KeyR'],g0:['Digit1'],g1:['Digit2'],g2:['Digit3'],frag:['KeyG','Digit4'],smoke:['KeyT','Digit5'],heal:['KeyH','Digit6'],drink:['Digit7'],map:['KeyM'],bag:['Tab'],crouch:['KeyC','ControlLeft'],wall:['KeyX','Digit8'],esc:['Escape','KeyP'],view:['KeyV'],emote:['KeyB'],swap:['KeyQ'],mark:['KeyZ','KeyN']};
let KM:Record<string,string[]>=DEF,map:Record<string,string>={};
/** put the player's own keys over the usual ones */
export function rekey(own:Record<string,string>={}){const taken=new Set(Object.values(own));KM={};map={};for(const a in DEF){KM[a]=[...(own[a]?[own[a]]:[]),...DEF[a].filter((c,i)=>!taken.has(c)&&!(own[a]&&i==0))];for(const c of KM[a])map[c]=a}}rekey();
export const keyOf=(a:string)=>KM[a]?.[0]||'none';
/** a key that already does something else swaps places with it */
export function assign(own:Record<string,string>,a:string,code:string){const o={...own},was=keyOf(a),other=map[code];if(other&&other!=a&&KM[other][0]==code)o[other]=was;o[a]=code;return o}
export function act(a:string){I.q.push(a)}
let first=0;
export function init(e:HTMLElement){el=e;
  addEventListener('keydown',k=>{if(!on)return;if(['Tab','Space','ArrowUp','ArrowDown','AltLeft','Quote','Slash'].includes(k.code)||k.ctrlKey)k.preventDefault();if(k.repeat)return;keys.add(k.code);const a=map[k.code];if(a&&!/^(fwd|bk|lf|rt|run)$/.test(a))I.q.push(a)});
  addEventListener('keyup',k=>{keys.delete(k.code);const a=map[k.code];if(on&&(a=='emote'||a=='frag'||a=='smoke'))I.q.push(a+'-')});
  addEventListener('blur',()=>{keys.clear();I.fire=I.aim=false});
  el.addEventListener('mousedown',m=>{if(!on||I.touch)return;if(!I.locked){grab();return}if(m.button==0)I.fire=true;if(m.button==2)I.aim=true;if(m.button==1)I.q.push('mark');m.preventDefault()});
  addEventListener('mouseup',m=>{if(m.button==0)I.fire=false;if(m.button==2)I.aim=false});addEventListener('contextmenu',m=>on&&m.preventDefault());
  addEventListener('mousemove',m=>{if(!on||!I.locked)return;if(performance.now()-first<140)return;const x=m.movementX,y=m.movementY;if(Math.abs(x)>400||Math.abs(y)>400)return;I.lx+=x;I.ly+=y});
  addEventListener('wheel',w=>{if(on&&I.locked)I.q.push(w.deltaY>0?'next':'prev')},{passive:true});
  document.addEventListener('pointerlockchange',()=>{I.locked=document.pointerLockElement==el;first=performance.now();if(!I.locked){I.fire=I.aim=false;if(on&&!I.touch)I.q.push('unlock')}});
}
export function grab(){if(I.touch)return;try{const p:any=el.requestPointerLock();p?.catch?.(()=>{})}catch{}}
const hold=(e:Element,id:number)=>{try{e.setPointerCapture(id)}catch{}};
export function free(){if(document.pointerLockElement)document.exitPointerLock()}
export function enable(v:boolean){on=v;if(!v){keys.clear();I.fire=I.aim=false;I.mx=I.my=0}}
export function poll(){if(!I.touch){const k=(a:string)=>{for(const c of KM[a])if(keys.has(c))return 1;return 0};I.mx=k('rt')-k('lf');I.my=k('fwd')-k('bk');I.sprint=!!k('run');I.jump=!!k('jump')}}
let ft=0,fs=0;/** slow drags stay exact, quick flicks turn further */
function flick(x:number,y:number,t:number){const d=Math.max(4,Math.min(40,t-ft));ft=t;fs+=(Math.hypot(x,y)/d-fs)*.35;const k=1.55+1.75*Math.min(1,Math.max(0,(fs-.12)/1.25));I.lx+=x*k;I.ly+=y*k}
/** thumb stick, look area and buttons for phones */
export function touchUi(root:HTMLElement){
  const st=root.querySelector('#stick') as HTMLElement,kn=st.firstElementChild as HTMLElement;let sid=-1,lid=-1,ox=0,oy=0,px=0,py=0;
  const zone=root.querySelector('#look') as HTMLElement;
  const seen=()=>{if(!I.touch){I.touch=true;free();document.body.classList.add('touch')}};
  addEventListener('touchstart',()=>seen(),{passive:true,once:true});
  const R=()=>st.getBoundingClientRect().width*.5||60;
  const down=(e:PointerEvent)=>{if(e.pointerType=='mouse')return;seen();if(!on)return;e.preventDefault();const r=st.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,d=Math.hypot(e.clientX-cx,e.clientY-cy);/* the walking side is the side where the stick stands */const left=opt.fix?d<r.width*.95:(cx<innerWidth/2?e.clientX<innerWidth*.42:e.clientX>innerWidth*.58)&&e.clientY>innerHeight*.30;if(left&&sid<0){sid=e.pointerId;ox=cx;oy=cy;if(d>r.width){ox=e.clientX;oy=e.clientY}mv(e)}else if(lid<0){lid=e.pointerId;px=e.clientX;py=e.clientY}hold(zone,e.pointerId)};
  const mv=(e:PointerEvent)=>{if(e.pointerId==sid){let x=(e.clientX-ox)/R(),y=(e.clientY-oy)/R();const l=Math.hypot(x,y);I.sprint=l>1.25&&y<-.75;if(l>1){x/=l;y/=l}I.mx=Math.abs(x)<.12?0:x;I.my=Math.abs(y)<.12?0:-y;kn.style.transform=`translate(${x*st.clientWidth*.31}px,${y*st.clientWidth*.31}px)`;st.classList.toggle('run',I.sprint)}else if(e.pointerId==lid){flick(e.clientX-px,e.clientY-py,e.timeStamp);px=e.clientX;py=e.clientY}};
  const up=(e:PointerEvent)=>{if(e.pointerId==sid){sid=-1;I.mx=I.my=0;I.sprint=false;kn.style.transform='';st.classList.remove('run')}if(e.pointerId==lid)lid=-1};
  zone.addEventListener('pointerdown',down);zone.addEventListener('pointermove',mv);zone.addEventListener('pointerup',up);zone.addEventListener('pointercancel',up);
  root.querySelectorAll<HTMLElement>('[data-a]').forEach(b=>{const a=b.dataset.a!;let id=-1,x=0,y=0;b.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&!I.touch)return;e.preventDefault();e.stopPropagation();seen();id=e.pointerId;hold(b,id);b.classList.add('dn');x=e.clientX;y=e.clientY;if(a=='fire')I.fire=true;else if(a=='aim'){I.aim=!I.aim;b.classList.toggle('on',I.aim)}else if(a=='jump'){I.jump=true;I.q.push('jump')}else I.q.push(a)});
    b.addEventListener('pointermove',e=>{if(e.pointerId==id&&(a=='fire'||a=='aim')){flick(e.clientX-x,e.clientY-y,e.timeStamp);x=e.clientX;y=e.clientY}});const u=(e:PointerEvent)=>{if(e.pointerId!=id)return;id=-1;b.classList.remove('dn');if(a=='fire')I.fire=false;if(a=='jump')I.jump=false;if(a=='frag'||a=='smoke')I.q.push(a+'-')};b.addEventListener('pointerup',u);b.addEventListener('pointercancel',u)});
}
export const unaim=()=>{I.aim=false;document.querySelector('[data-a=aim]')?.classList.remove('on')};
