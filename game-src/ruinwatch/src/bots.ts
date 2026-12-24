import {Fighter} from './fighter';import type {Game,Drop} from './game';
import {floorAt,ground,ray,sees,path,clear,clamp,lerp,rng,NAV,NW,HALF,SEA,slope} from './core';
import {SPOTS,PLACES} from './map';import {GUNS} from './arms';
export const NAMES=['Rook','Vesper','Hollis','Tamsin','Bracken','Odell','Quill','Marlow','Jarrah','Sable','Finch','Corvin','Teague','Isolde','Ransom','Wren','Kestrel','Dunmore','Ash','Larkin','Mercer','Nyx','Otis','Pike','Remy','Slate','Thorne','Usha','Voss','Wilder','Yarrow','Zane','Bramble','Cole','Dax','Ember','Flint','Greer','Huxley','Idris','Juno','Knox','Lyra','Moss'];
let budget=0;export const refill=()=>{budget=1};
const wrap=(a:number)=>{while(a>Math.PI)a-=6.28319;while(a<-Math.PI)a+=6.28319;return a};
const open=(x:number,z:number)=>{const i=clamp(Math.floor(x+HALF),0,NW-1),j=clamp(Math.floor(z+HALF),0,NW-1);return!NAV[j*NW+i]};
export function setup(f:Fighter,skill:number,jump:number,place:{x:number;z:number}){f.ai={sk:skill,next:Math.random()*.4,tg:null,seen:0,lost:9,lx:0,lz:0,ly:0,p:null,pi:0,gx:0,gz:0,st:'loot',ex:0,ey:0,ew:0,burst:0,pause:0,str:1,strT:0,loot:null,stuck:0,ox:0,oz:0,jump,place,look:0,lookT:0,bad:new Set(),hide:0,cr:0,idle:0,react:0,tries:0}}
export function think(f:Fighter,G:Game,dt:number){
  const a=f.ai,b=f.b;if(!a)return;
  const L=f.pal?boss(f,G):null;if(L){if(L.mode=='plane'||L.mode=='fall'||L.mode=='chute'){const k=beside(L.b.x,L.b.z,f.id);a.place=k}if(f.mode=='ground'&&!a.tg&&L.mode=='ground'){if(L.em&&Math.hypot(L.b.x-b.x,L.b.z-b.z)<9){if(!f.em){a.wm=(a.wm||0)+dt;if(a.wm>.35+f.id*.12){a.wm=0;f.mx=f.mz=0;a.p=null;f.yaw=L.yaw;f.emote(L.em,L.emT)}}if(f.em)return}else if(f.em)f.still()}}
  if(f.mode=='fall'||f.mode=='chute'){const dx=a.place.x-b.x,dz=a.place.z-b.z,d=Math.hypot(dx,dz);f.yaw+=wrap(Math.atan2(-dx,-dz)-f.yaw)*Math.min(1,dt*2);f.mx=dx/(d||1)*Math.min(1,d/14);f.mz=dz/(d||1)*Math.min(1,d/14);f.pitch=-.2;return}
  if(f.mode!='ground')return;
  a.next-=dt;a.lost+=dt;if(a.next<=0){a.next=(f.dist<120?.22:.5)+Math.random()*.14;sense(f,G);decide(f,G)}
  move(f,G,dt);aim(f,G,dt)}
/** open ground close to a place, never a roof */
function beside(x:number,z:number,i:number){for(let r=5;r<34;r+=3)for(let k=0;k<8;k++){const a=i*2.1+k*.785+r*.13,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;if(open(X,Z)&&ground(X,Z)>.5&&floorAt(X,Z,ground(X,Z)+30,.3)<ground(X,Z)+.6)return{x:X,z:Z}}return{x,z}}
/** the person a computer teammate stays with: the nearest one alive */
function boss(f:Fighter,G:Game){let o:Fighter|null=null,m=1e9;for(const q of G.F){if(!q.human||!q.alive||q.team!=f.team)continue;const d=Math.hypot(q.b.x-f.b.x,q.b.z-f.b.z);if(d<m){m=d;o=q}}return o}
const LN:Fighter[]=[];
function sense(f:Fighter,G:Game){const a=f.ai,b=f.b,fx=-Math.sin(f.yaw),fz=-Math.cos(f.yaw);let best:Fighter|null=null,bd=1e9,n=0;const R=(f.gun?.g.id=='snip'?230:150)*(.75+a.sk*.4);LN.length=0;for(const o of G.F){if(o===f||o.team==f.team||!o.alive||o.mode=='plane')continue;const x=o.b.x-b.x,z=o.b.z-b.z;if(x>R||x<-R||z>R||z<-R)continue;const d=Math.sqrt(x*x+z*z);if(d>=R)continue;o.sd=d;let i=LN.length;LN.push(o);while(i>0&&LN[i-1].sd>d){LN[i]=LN[i-1];i--}LN[i]=o}
  for(const o of LN){if(n>=4)break;const d=o.sd;const dx=(o.b.x-b.x)/(d||1),dz=(o.b.z-b.z)/(d||1),dot=dx*fx+dz*fz;const heard=d<o.noise*62,near=d<9;if(dot<.15&&!heard&&!near&&a.tg!==o)continue;const hid=o.crouch&&!o.fired?.62:1;if(d>R*hid&&!heard)continue;if(o.mode=='fall')continue;n++;
    const ey=b.y+(f.crouch?1.1:1.6);if(sees(b.x,ey,b.z,o.b.x,o.b.y+(o.crouch?.95:1.45),o.b.z)&&!G.smoked(b.x,ey,b.z,o.b.x,o.b.y+1.2,o.b.z)){const w=d*(a.tg===o?.7:1);if(w<bd){bd=w;best=o}}}
  if(best){if(a.tg!==best){a.seen=0;if(a.old===best&&G.t-a.oldT<6){a.react=.5*(best.human?fair(G):1);a.seen=1.5}else a.react=best.human?(lerp(1.5,.85,a.sk)+Math.random()*.6+Math.min(1,bd*.008))*fair(G)*(G.t-best.downT<14&&best.shotAt<best.downT?2.6:1):lerp(.85,.32,a.sk)+Math.random()*.35;a.ex=(Math.random()-.5)*.22;a.ey=(Math.random()-.5)*.1}a.tg=best;a.lost=0;a.old=best;a.oldT=G.t;a.lx=best.b.x;a.lz=best.b.z;a.ly=best.b.y}
  else if(a.tg&&(a.lost>5||!a.tg.alive))a.tg=null;
  if(f.lastHit>0&&f.by&&f.by.alive&&!a.tg){a.look=Math.atan2(-(f.by.b.x-b.x),-(f.by.b.z-b.z))+(Math.random()-.5)*.5;a.lookT=1.6;a.lx=f.by.b.x;a.lz=f.by.b.z;a.hide=1.2}
  if(!a.tg)for(const s of G.heard){if(s.f===f||s.f&&s.f.team==f.team)continue;const d=Math.hypot(s.x-b.x,s.z-b.z);if(d<120&&Math.random()<.25){a.look=Math.atan2(-(s.x-b.x),-(s.z-b.z));a.lookT=1.3;break}}}
/** how forgiving the bots are to people: about 1.55 on Easy, 1 on Normal, .6 on Hard */
const fair=(G:Game)=>clamp(G.ease/1.6,.62,1.56);
/** only a couple of bots fire at the same person at once; the rest hold their aim and move */
function turn(f:Fighter,o:Fighter,G:Game){const m=G.ease>2?1:G.ease>1.2?2:3;const L=o.foes;for(let i=L.length-1;i>=0;i--)if(!L[i].f.alive||G.t>L[i].t)L.splice(i,1);const q=L.find(x=>x.f===f);if(q){q.t=G.t+1.2;return true}if(L.length>=m)return false;L.push({f,t:G.t+1.2});return true}
const armed=(f:Fighter)=>f.slots.some(s=>s&&(s.mag>0||f.ammo[s.g.ammo]>0));
function best(f:Fighter,d:number){let bi=-1,bs=-1;f.slots.forEach((s,i)=>{if(!s||(!s.mag&&!f.ammo[s.g.ammo]))return;let v=s.g.tier*10;if(s.g.id=='shot')v=d<16?50:d<30?15:3;if(s.g.id=='snip')v=d>55?48:d<22?6:20;if(s.g.id=='smg')v=d<34?36:14;if(!s.mag)v*=.7;if(v>bs){bs=v;bi=i}});return bi}
function decide(f:Fighter,G:Game){const a=f.ai,b=f.b,z=G.zone;const out=z.next&&Math.hypot(b.x-z.nx,b.z-z.nz)>z.nr*.86,urgent=Math.hypot(b.x-z.x,b.z-z.z)>z.r-6||(out&&z.eta(b.x,b.z)<14);
  f.crouch=false;
  if(a.tg){const d=Math.hypot(a.tg.b.x-b.x,a.tg.b.z-b.z);const i=best(f,d);if(i<0){if(d<16&&a.tg.gun){a.st='flee';if(!a.p)goal(f,b.x+(b.x-a.lx)/(d||1)*45,b.z+(b.z-a.lz)/(d||1)*45);return}a.tg=null}else{f.equip(i);
    if(f.hp<38&&(f.it.med||f.it.band)&&a.lost>1.2){a.st='heal';f.useHeal();return}
    if(f.hp<42&&a.hide<=0&&a.lost<1&&Math.random()<.35*a.sk+.1){cover(f);a.hide=3}
    a.st='fight';if(a.lost>.9&&a.lost<5&&!a.p&&!urgent&&f.hp>45)goal(f,a.lx,a.lz);if(d>70&&a.lost<.5&&f.gun?.g.id!='snip'&&Math.random()<.2)goal(f,lerp(b.x,a.lx,.35),lerp(b.z,a.lz,.35));if(d>28&&a.lost<.4&&a.sk>.45)f.crouch=a.cr>0;if(urgent&&!a.p)inside(f,G);return}}
  if(f.pal){const L=boss(f,G);if(L){const d=Math.hypot(L.b.x-b.x,L.b.z-b.z);if(d>(a.st=='pal'?9:24)){a.st='pal';if(!a.p||Math.hypot(a.gx-L.b.x,a.gz-L.b.z)>16){const an=f.id*2.1+G.t*.05;goal(f,L.b.x+Math.cos(an)*4.5,L.b.z+Math.sin(an)*4.5)}a.idle=0;/* caught on a roof or behind a wall: come round while nobody is looking */if(Math.hypot(b.x-(a.wx??1e9),b.z-(a.wz??1e9))>2){a.wx=b.x;a.wz=b.z;a.wt=G.t}else if(G.t-a.wt>7&&!f.vis&&d<160){const k=beside(L.b.x,L.b.z,f.id);b.x=k.x;b.z=k.z;b.y=ground(k.x,k.z)+.05;b.vx=b.vy=b.vz=0;a.p=null;a.wt=G.t}return}if(a.st=='pal'){a.st='loot';a.p=null}}}
  const i=best(f,40);if(i>=0)f.equip(i);const g=f.gun;if(g&&g.mag<g.g.mag*.6)f.startReload();
  if(urgent){a.st='move';if(!a.p||a.st2!='zone'){inside(f,G);a.st2='zone'}return}a.st2='';
  if((f.hp<62&&(f.it.med||(f.it.band&&f.hp<60)))||(f.hp<92&&f.it.med>1)){a.st='heal';if(!f.heal){a.p=null;f.useHeal()}return}
  // look for things worth taking
  if(a.st!='loot'||!a.loot||a.loot.gone){const it=want(f,G);if(it){a.st='loot';a.loot=it;goal(f,it.x,it.z);return}}
  if(a.st=='loot'&&a.loot&&!a.loot.gone){if(!a.p){const d=Math.hypot(a.loot.x-b.x,a.loot.z-b.z);if(d>1.1)goal(f,a.loot.x,a.loot.z);if(d<1.5||++a.tries>6){if(d<2.2)G.take(f,a.loot,true);a.bad.add(a.loot);a.loot=null;a.tries=0}}return}
  if(!a.p){a.st='move';if(G.left<5&&armed(f)){const o=G.F.filter(q=>q.alive&&q!==f);const q=o[(Math.random()*o.length)|0];if(q){const x=q.b.x+Math.random()*24-12,y=q.b.z+Math.random()*24-12;if(Math.hypot(x-z.x,y-z.z)<z.r){goal(f,x,y);return}}}if(out||Math.random()<.3)inside(f,G);else{// another spot in the same area
      let bs:any=null,bd=1e9;for(let k=0;k<14;k++){const s=SPOTS[(Math.random()*SPOTS.length)|0];if(!s.g||Math.hypot(s.x-z.nx,s.z-z.nz)>z.nr*.9)continue;const d=Math.hypot(s.x-b.x,s.z-b.z);if(d>12&&d<bd){bd=d;bs=s}}if(bs&&bd<170)goal(f,bs.x,bs.z);else if(Math.random()<.5)inside(f,G);else a.idle=1.5+Math.random()*2.5}}}
function want(f:Fighter,G:Game):Drop|null{let bi:Drop|null=null,bs=0;const need=!f.slots[0]&&!f.slots[1];const b=f.b;const L=f.pal?boss(f,G):null;G.nearEach(b.x,b.z,need?46:26,it=>{if(it.gone||!it.gr||f.ai.bad.has(it)||L&&Math.hypot(it.x-L.b.x,it.z-L.b.z)>21)return;const d=Math.hypot(it.x-b.x,it.z-b.z);let v=0;const k=it.k;if(GUNS[k]){const t=GUNS[k].tier;if(k=='pist')v=armed(f)?0:26;else if(!f.slots[0]||!f.slots[1])v=need?90:34;else{const m=Math.min(f.slots[0].g.tier,f.slots[1].g.tier);v=t>m?22:0}}else if(k in f.ammo){const u=f.slots.some(s=>s&&s.g.ammo==k);v=u&&f.room(k)>10?(f.ammo[k]<45?30:9):0}else if(k=='med'||k=='band')v=f.room(k)>0&&(f.it[k]<3)?16:0;else if(k=='frag')v=f.it.frag<2?8:0;else if(k=='vest')v=(f.vest?.l||0)<it.l?30:0;else if(k=='helm')v=(f.helm?.l||0)<it.l?28:0;else if(k=='bag')v=f.bag?0:12;const s=v/(5+d);if(s>bs){bs=s;bi=it}});return bi}
function inside(f:Fighter,G:Game){const z=G.zone;for(let i=0;i<12;i++){const an=Math.random()*6.283,r=Math.sqrt(Math.random())*z.nr*.62,x=z.nx+Math.cos(an)*r,y=z.nz+Math.sin(an)*r;if(ground(x,y)>.6&&open(x,y)){goal(f,x,y);return}}goal(f,z.nx,z.nz)}
function cover(f:Fighter){const a=f.ai,b=f.b;let bx=0,bz=0,bs=1e9;for(let k=0;k<10;k++){const an=k/10*6.283+Math.random()*.5,r=5+Math.random()*9,x=b.x+Math.cos(an)*r,z=b.z+Math.sin(an)*r;if(!open(x,z))continue;const y=ground(x,z);if(sees(x,y+1.1,z,a.lx,a.ly+1.5,a.lz))continue;const s=r+Math.random()*3;if(s<bs){bs=s;bx=x;bz=z}}if(bs<1e9)goal(f,bx,bz)}
function goal(f:Fighter,x:number,z:number){const a=f.ai;a.gx=x;a.gz=z;a.p=null;a.re=0;route(f)}
function route(f:Fighter){const a=f.ai,b=f.b;if(budget<=0){a.re=.05;return}budget--;let x=a.gx,z=a.gz;const d=Math.hypot(x-b.x,z-b.z);if(d>58){// go in stretches
    const an=Math.atan2(z-b.z,x-b.x);for(const o of[0,.35,-.35,.75,-.75,1.2,-1.2]){const r=52,X=b.x+Math.cos(an+o)*r,Z=b.z+Math.sin(an+o)*r;if(open(X,Z)&&ground(X,Z)>-.4){x=X;z=Z;break}}}
  a.p=clear(b.x,b.z,x,z)?[x,z]:path(b.x,b.z,x,z,f.dist<150?3200:1800);a.pi=0;if(!a.p){a.fail=(a.fail||0)+1;const an=Math.random()*6.283;const X=b.x+Math.cos(an)*7,Z=b.z+Math.sin(an)*7;if(clear(b.x,b.z,X,Z))a.p=[X,Z];if(a.loot){a.bad.add(a.loot);a.loot=null}if(a.fail>4){a.fail=0;a.gx=b.x;a.gz=b.z}}else a.fail=0}
function move(f:Fighter,G:Game,dt:number){const a=f.ai,b=f.b;f.mx=f.mz=0;f.sprint=false;a.idle-=dt;a.hide-=dt;f.lastHit-=dt;a.cr-=dt;if(a.cr<-2.5)a.cr=1.2+Math.random()*2;if(f.heal)return;
  if(a.re>0&&!a.p){a.re-=dt;if(a.re<=0)route(f)}
  const fight=a.st=='fight'&&a.tg&&a.lost<.8;
  if(a.p&&!(fight&&a.hide<=0&&Math.random()<0)){const x=a.p[a.pi],z=a.p[a.pi+1],dx=x-b.x,dz=z-b.z,d=Math.hypot(dx,dz);if(d<.75){a.pi+=2;if(a.pi>=a.p.length){a.p=null;if(Math.hypot(a.gx-b.x,a.gz-b.z)>3)route(f)}}else{f.mx=dx/d;f.mz=dz/d;f.sprint=!fight&&(a.st=='move'||a.st=='pal'||a.st=='flee'||Math.hypot(a.gx-b.x,a.gz-b.z)>16||a.hide>0)}
    a.stuck+=dt;if(a.stuck>1.1){if(Math.hypot(b.x-a.ox,b.z-a.oz)<.55){f.jump();a.p=null;a.re=.05;a.sn=(a.sn||0)+1;if(a.sn>=2&&a.loot){a.bad.add(a.loot);for(const q of G.items)if(!q.gone&&Math.abs(q.x-a.loot.x)<1.2&&Math.abs(q.z-a.loot.z)<1.2)a.bad.add(q);a.loot=null;a.sn=0;a.re=0;a.gx=b.x;a.gz=b.z}const s=Math.random()<.5?1:-1;b.vx+=-f.mz*3*s;b.vz+=f.mx*3*s}else a.sn=0;a.ox=b.x;a.oz=b.z;a.stuck=0}}
  else if(fight){a.strT-=dt;if(a.strT<=0){a.strT=.5+Math.random()*1.1;a.str=Math.random()<.18?0:Math.random()<.5?1:-1;if(Math.random()<.05*a.sk&&f.dist<60)f.jump()}const dx=a.lx-b.x,dz=a.lz-b.z,d=Math.hypot(dx,dz)||1;const sx=-dz/d*a.str,sz=dx/d*a.str;const fw=d>32?.25:d<8?-.4:0;let X=sx+dx/d*fw,Z=sz+dz/d*fw;if(!open(b.x+X*1.1,b.z+Z*1.1)){a.str*=-1;X=Z=0}if(!f.crouch||a.sk<.5){f.mx=X*.8;f.mz=Z*.8}}
  if(!f.sw&&ground(b.x+f.mx*3,b.z+f.mz*3)<-.7&&G.zone.r>90){a.p=null}}
function aim(f:Fighter,G:Game,dt:number){const a=f.ai,b=f.b;f.fire=false;f.aim=false;a.lookT-=dt;
  let ty:number,tp=0,sp=5.5;if(a.tg&&a.lost<2.2&&f.gun){const o=a.tg as Fighter,g=f.gun;const vis=a.lost<.6;const tx=vis?o.b.x:a.lx,tz=vis?o.b.z:a.lz,oy=(vis?o.b.y:a.ly)+(o.crouch?.8:1.18);const dx=tx-b.x,dz=tz-b.z,d=Math.hypot(dx,dz)||1,tt=d/g.g.vel;a.seen+=dt;
      const er=lerp(.050,.016,a.sk)*(1/(1+a.seen*.75)+.30)*(o.human?fair(G)*1.25*(1+2.6*Math.exp(-a.seen*.42))*(o.hp<35?1.3:1):1.3)*(1+Math.hypot(o.b.vx,o.b.vz)*(o.human?.16:.10))*(d<16?(o.human?2.1:1.7):1)+(f.lastHit>0?.012:0);a.ew-=dt;if(a.ew<=0){a.ew=.22+Math.random()*.3;a.nx=(Math.random()+Math.random()-1)*er;a.ny=(Math.random()+Math.random()-1)*er*.7}a.ex+=(a.nx-a.ex)*Math.min(1,dt*7);a.ey+=(a.ny-a.ey)*Math.min(1,dt*7);
      const px=tx+(vis?o.b.vx*tt*.9:0),pz=tz+(vis?o.b.vz*tt*.9:0);ty=Math.atan2(-(px-b.x),-(pz-b.z))+a.ex;tp=Math.atan2(oy+4.9*tt*tt-(b.y+(f.crouch?1.05:1.5)),d)+a.ey;sp=lerp(6,11,a.sk);f.aim=true;a.react-=dt;
      const off=Math.abs(wrap(ty-f.yaw));if(vis&&a.react<=0&&off<.09+1.2/d&&f.rel<=0&&f.swapT<=0&&(!o.human||turn(f,o,G))){if(a.pause>0)a.pause-=dt;else{f.fire=true;a.burst+=dt;const mb=g.g.auto?(d<18?(o.human?.55:1.3):d<50?(o.human?.38:.5):.24):.02;if(a.burst>mb){a.burst=0;a.pause=(g.g.auto?lerp(.55,.24,a.sk):lerp(.5,.1,a.sk))*(d>50?1.6:1)*(o.human?1.5*fair(G):1)*(.7+Math.random()*.7)}}}
      if(g.mag<=0)f.startReload();if(!vis&&f.it.frag&&a.lost>1&&a.lost<1.3&&d>9&&d<32&&f.dist<200&&Math.random()<dt*.8*a.sk)G.throwIt(f,'frag',tx,tz)}
  else{if(a.lookT>0)ty=a.look;else if(Math.hypot(f.mx,f.mz)>.1)ty=Math.atan2(-f.mx,-f.mz);else{ty=f.yaw+Math.sin(G.t*.5+a.sk*40)*.02}}
  f.yaw=wrap(f.yaw+clamp(wrap(ty-f.yaw),-sp*dt,sp*dt)*Math.min(1,1));f.pitch+=clamp(tp-f.pitch,-4*dt,4*dt)}
