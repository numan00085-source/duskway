import {IC} from './icons';import * as In from './input';
/** Where every button sits, how big it is and how clearly it shows: the player decides. Also turn speeds and keys. */
const $=(i:string)=>document.getElementById(i)!;
interface Spot{x:number;y:number;s:number;o:number}
type Lay=Record<string,Spot>;
/** name of each thing that can be moved, and where to find it */
const ALL:[string,string,string][]=[['fire','Fire','.pb[data-a=fire]:not([data-l])'],['fire2','Left fire','.pb[data-l]'],['aim','Aim','.pb[data-a=aim]'],['jump','Jump','.pb[data-a=jump]'],['crouch','Crouch','.pb[data-a=crouch]'],['reload','Reload','.pb[data-a=reload]'],['heal','Heal','.pb[data-a=heal]'],['frag','Grenade','.pb[data-a=frag]'],['smoke','Smoke','.pb[data-a=smoke]'],['wall','Guard wall','.pb[data-a=wall]'],['emote','Moves','.pb[data-a=emote]'],['view','View','.pb[data-a=view]'],['bag','Backpack','.pb[data-a=bag]'],['map','Map','.pb[data-a=map]'],['mark','Mark a place','.pb[data-a=mark]'],['esc','Menu','.pb[data-a=esc]'],['stick','Walk','#stick'],['guns','Guns','#guns'],['loot','Things nearby','#loot'],['take','Take or drive','#take'],['top','Small map','#top'],['low','Health','#low']];
const el=(id:string)=>document.querySelector<HTMLElement>('#hud '+ALL.find(a=>a[0]==id)![2])!;
const base=new Map<string,string>();let S:any=null,save=()=>{};
const side=()=>innerWidth>=innerHeight?'l':'p';
const get=():Lay=>(S.lay??={})[side()]||{};
export function icons(){document.querySelectorAll<HTMLElement>('[data-ic]').forEach(e=>{if(e.dataset.has)return;e.dataset.has='1';e.insertAdjacentHTML('afterbegin',IC[e.dataset.ic!]||'')})}
export function bind(s:any,sv:()=>void){S=s;save=sv;icons();In.rekey(S.keys||{});help();for(const[id]of ALL)if(!base.has(id))base.set(id,el(id).getAttribute('style')||'');apply()}
const put=(id:string,v:Spot|undefined)=>{const e=el(id);if(!e)return;e.setAttribute('style',base.get(id)||'');if(!v)return;const t=e.style;t.left=v.x*100+'%';t.top=v.y*100+'%';t.right=t.bottom='auto';t.margin='0';t.transform=`translate(-50%,-50%) scale(${v.s})`;t.opacity=String(v.o)};
export function apply(l:Lay=get()){for(const[id]of ALL)put(id,l[id]);$('fpt')&&0;document.body.classList.toggle('noleft',!!S.nl)}
addEventListener('resize',()=>S&&!document.body.classList.contains('laying')&&apply());
// ---------- moving the buttons ----------
const four:Lay={fire:{x:.80,y:.74,s:1.25,o:1},fire2:{x:.10,y:.20,s:1.25,o:.9},aim:{x:.64,y:.13,s:1.15,o:.95},jump:{x:.945,y:.62,s:1.1,o:.9},crouch:{x:.93,y:.86,s:1.15,o:.9},reload:{x:.69,y:.90,s:1,o:.9},heal:{x:.69,y:.74,s:1,o:.85},frag:{x:.80,y:.52,s:1,o:.85},smoke:{x:.72,y:.58,s:1,o:.85},wall:{x:.90,y:.42,s:1.2,o:.95}};
export function edit(done:()=>void){const body=document.body,hud=$('hud'),keep=JSON.stringify(get());const L:Lay=JSON.parse(keep);let cur='fire',drag=-1,dx=0,dy=0;const was={h:hud.hidden,t:body.classList.contains('touch'),loot:$('loot').hidden,take:$('take').hidden,lh:$('lootl').innerHTML,tt:$('takt').textContent,mode:body.dataset.mode};
  body.classList.add('laying','touch');delete body.dataset.mode;hud.hidden=false;$('loot').hidden=$('take').hidden=false;$('lootl').innerHTML='<button><i></i><span>Rifle</span></button><button><i></i><span>Bandage</span></button>';$('takt').textContent='Drive the motorbike';icons();apply(L);
  const W=()=>innerWidth,H=()=>innerHeight;
  const here=(id:string):Spot=>{if(L[id])return L[id];const r=el(id).getBoundingClientRect();return{x:(r.left+r.width/2)/W(),y:(r.top+r.height/2)/H(),s:1,o:+getComputedStyle(el(id)).opacity||1}};
  const p=$('lay'),sz=$('laz') as HTMLInputElement,op=$('lao') as HTMLInputElement;p.hidden=false;
  const fill=(e:HTMLInputElement)=>e.style.setProperty('--p',(+e.value-+e.min)/(+e.max-+e.min)*100+'%');
  const pick=(id:string)=>{cur=id;for(const[i]of ALL)el(i).classList.toggle('pick',i==id);const v=here(id);$('lan').textContent=ALL.find(a=>a[0]==id)![1];sz.value=String(Math.round(v.s*100));op.value=String(Math.round(v.o*100));fill(sz);fill(op)};
  /** nothing may leave the screen */
  const fit=(id:string)=>{const v=L[id];put(id,v);const r=el(id).getBoundingClientRect(),hw=r.width/2/W(),hh=r.height/2/H();v.x=Math.min(1-hw,Math.max(hw,v.x));v.y=Math.min(1-hh,Math.max(hh,v.y));if(hw>.5)v.x=.5;put(id,v)};
  const hit=(t:EventTarget|null)=>{for(const[i]of ALL)if(el(i).contains(t as Node))return i;return''};
  const down=(e:PointerEvent)=>{if(p.contains(e.target as Node))return;e.preventDefault();e.stopImmediatePropagation();const id=hit(e.target);if(!id)return;pick(id);const v=L[id]={...here(id)};fit(id);p.classList.add('off');drag=e.pointerId;dx=e.clientX-v.x*W();dy=e.clientY-v.y*H()};
  const move=(e:PointerEvent)=>{if(e.pointerId!=drag)return;e.preventDefault();e.stopImmediatePropagation();const v=L[cur];v.x=(e.clientX-dx)/W();v.y=(e.clientY-dy)/H();fit(cur)};
  const up=(e:PointerEvent)=>{if(e.pointerId==drag){drag=-1;p.classList.remove('off')}if(!p.contains(e.target as Node))e.stopImmediatePropagation()};
  const key=(e:KeyboardEvent)=>{e.stopImmediatePropagation();if(e.key=='Escape'){e.preventDefault();end(false);return}const d=({ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]} as any)[e.key];if(d&&(e.target as HTMLElement).tagName!='INPUT'){e.preventDefault();const v=L[cur]={...here(cur)};v.x+=d[0]*4/W();v.y+=d[1]*4/H();fit(cur)}};
  addEventListener('pointerdown',down,true);addEventListener('pointermove',move,true);addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);addEventListener('keydown',key,true);
  const put2=()=>{const v=L[cur]={...here(cur)};v.s=+sz.value/100;v.o=+op.value/100;fill(sz);fill(op);fit(cur)};sz.oninput=op.oninput=put2;
  const whole=(l:Lay)=>{for(const k in L)delete L[k];Object.assign(L,JSON.parse(JSON.stringify(l)));apply(L);for(const k in L)fit(k);pick(cur)};
  $('la1').onclick=()=>{delete L[cur];put(cur,undefined);pick(cur)};$('la0').onclick=()=>whole({});
  $('lab').onclick=()=>{whole({});const l:Lay={};for(const id of['fire','aim','jump','crouch','reload','heal','frag','smoke','wall']){const v=here(id);l[id]={...v,x:v.x-(1-v.x)*.12,y:v.y-(1-v.y)*.14,s:1.24}}whole(l)};$('la4').onclick=()=>whole(four);
  const end=(ok:boolean)=>{removeEventListener('pointerdown',down,true);removeEventListener('pointermove',move,true);removeEventListener('pointerup',up,true);removeEventListener('pointercancel',up,true);removeEventListener('keydown',key,true);for(const[i]of ALL)el(i).classList.remove('pick');p.hidden=true;body.classList.remove('laying');if(!was.t)body.classList.remove('touch');hud.hidden=was.h;$('loot').hidden=was.loot;$('take').hidden=was.take;$('lootl').innerHTML=was.lh;$('takt').textContent=was.tt;if(was.mode!=null)body.dataset.mode=was.mode;if(ok){(S.lay??={})[side()]=L;save()}apply();done()};
  $('lax').onclick=()=>end(false);$('las').onclick=()=>end(true);pick('fire')}
// ---------- the controls screen ----------
const KEYS:[string,string][]=[['fwd','Forward'],['bk','Back'],['lf','Left'],['rt','Right'],['run','Sprint'],['jump','Jump, climb'],['crouch','Crouch'],['reload','Reload'],['use','Take, drive'],['heal','Heal'],['frag','Grenade'],['smoke','Smoke'],['wall','Guard wall'],['g0','First gun'],['g1','Second gun'],['g2','Sidearm'],['view','First or third person'],['emote','Moves'],['map','Map'],['mark','Mark a place'],['bag','Backpack']];
const nice=(c:string)=>({Space:'Space',ShiftLeft:'Shift',ControlLeft:'Ctrl',AltLeft:'Alt',CapsLock:'Caps',Tab:'Tab',ArrowUp:'Up',ArrowDown:'Down',ArrowLeft:'Left',ArrowRight:'Right',Backquote:'`',Comma:',',Period:'.',Slash:'/',Semicolon:';',Quote:"'",BracketLeft:'[',BracketRight:']',Minus:'-',Equal:'='} as any)[c]||c.replace(/^(Key|Digit)/,'').replace('Numpad','Num ').replace(/(Right)$/,' $1');
/** the hints on the screen name the keys that are really in use */
export function help(){document.querySelectorAll<HTMLElement>('[data-kk]').forEach(e=>e.textContent=e.dataset.kk!.split(' ').map(k=>nice(In.keyOf(k))).join(' '))}
export function controls(s:any,sv:()=>void,done:()=>void,tune:()=>void=()=>{}){bind(s,sv);const w=$('ctlw');w.hidden=false;let ask='';const touch=matchMedia('(pointer:coarse)').matches||document.body.classList.contains('touch');$('ctk').hidden=touch;$('ctt').textContent=touch?'Move, size and fade every button.':'For touch screens. You can set it up here too.';
  const sl=(id:string,k:string,d:number)=>{const e=$(id) as HTMLInputElement,o=$(id+'o');e.value=String(S[k]??d);const f=()=>{e.style.setProperty('--p',(+e.value-+e.min)/(+e.max-+e.min)*100+'%');o.textContent=e.value};f();e.oninput=()=>{S[k]=+e.value;f();tune();save()}};sl('cs1','sens',100);sl('cs2','sa',100);sl('cs3','ss',100);
  const tg=(id:string,k:string,f:()=>void=()=>{})=>{const b=[...$(id).querySelectorAll('button')];const m=()=>b.forEach((e,i)=>e.setAttribute('aria-pressed',String(!!S[k]==!!i)));m();b.forEach((e,i)=>e.onclick=()=>{S[k]=i;m();f();tune();save()})};tg('ct1','fix');tg('ct2','nl',()=>apply());tg('ct3','np');tg('ct4','fps');
  const draw=()=>{$('ckl').innerHTML=KEYS.map(([k,n])=>`<button data-key="${k}" class="${ask==k?'ask':''}"><span>${n}</span><b>${ask==k?'Press a key':nice(In.keyOf(k))}</b></button>`).join('')};draw();
  $('ckl').onclick=e=>{const b=(e.target as HTMLElement).closest('button');if(!b)return;ask=ask==b.dataset.key?'':b.dataset.key!;draw()};$('ckr').onclick=()=>{S.keys={};In.rekey(S.keys);help();save();ask='';draw()};
  const key=(e:KeyboardEvent)=>{if(document.body.classList.contains('laying'))return;e.stopImmediatePropagation();if(ask){e.preventDefault();if(e.code!='Escape'&&!/^(F\d+|Meta|Enter|ContextMenu)/.test(e.code)){S.keys=In.assign(S.keys||{},ask,e.code);In.rekey(S.keys);help();save()}ask='';draw()}else if(e.key=='Escape'){e.preventDefault();end()}};addEventListener('keydown',key,true);
  const end=()=>{removeEventListener('keydown',key,true);w.hidden=true;done()};$('ctx').onclick=end;$('ctl0').onclick=()=>{w.hidden=true;edit(()=>{w.hidden=false})};($('ctl0') as HTMLElement).focus({preventScroll:true})}
