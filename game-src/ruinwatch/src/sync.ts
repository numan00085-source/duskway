import type {Game,Drop} from './game';import {Fighter} from './fighter';import {cleanName,type Net} from './net';import {GUNS} from './arms';import {clamp,lerp} from './core';import * as Snd from './sound';
/** Keeps one match the same on every friend's screen. Each player decides about himself; the host decides about the bots, the zone and the jeeps nobody drives. */
const MODE=['plane','fall','chute','ground','car','dead'] as const,GK=Object.keys(GUNS),SZ=20,K=40;
const wrap=(a:number)=>{while(a>Math.PI)a-=6.28319;while(a<-Math.PI)a+=6.28319;return a};
interface Snap{t:number;x:number;y:number;z:number;yaw:number;pit:number;m:number;a:number;b:number;g:number;ar:number;hp:number;sh:number;c:number;st:number}
export class Sync{buf=new Map<Fighter,Snap[]>();off:number[]=[];tb=0;tp=0;tz=0;n=0;lz='';gone=false;carB=new Map<number,{t:number;x:number;y:number;z:number;w:number;p:number;r:number;v:number;s:number}[]>();
  constructor(public G:Game,public net:Net){net.onEv=(f,o)=>{try{this.ev(f,o)}catch(e){console.warn(e)}};net.onBin=(f,b)=>this.read(f,b);net.onGone=s=>this.left(s);if(net.host){this.door=true;this.n0=G.idn;net.admit=(p,d)=>this.admit(p,d)}}
  // ---------- letting people in while the plane is boarding ----------
  /** the match starts at once with bots in every seat; whoever arrives during the first part of the flight takes the seat of a bot */
  door=false;n0=0;parties=new Map<string,{t:number;n:number;ids:number[]}>();kept=new Map<number,{n:string;c:number;y:string}>();static MOST=16;static CLOSE=25;
  get alone(){return this.host&&!this.net.links.length}
  own(party:string,n:number){this.parties.set(party,{t:0,n,ids:[0]});this.hold(0,n)}
  /** the bots of a team that people are coming to stay seated */
  private hold(t:number,n=1){const G=this.G,z=G.size;for(let i=t*z;i<t*z+z;i++){const a=G.F[i]?.ai;if(a&&!G.F[i].pal)a.jump=Math.max(a.jump,n>1?Sync.CLOSE+2:G.route.t+7)}}
  private free(i:number){const f=this.G.F[i];return!!f&&!f.human&&f.alive&&f.mode=='plane'&&!this.kept.has(i)}
  private pickTeam(n:number){const G=this.G,z=G.size,N=Math.ceil(G.F.length/z);const used=new Map<number,number>();for(const p of this.parties.values())used.set(p.t,(used.get(p.t)||0)+p.n);const seats=(t:number)=>{let k=0;for(let i=t*z;i<t*z+z;i++)if(this.free(i))k++;return k};
    if(z>1)for(const[t,u]of used)if(u+n<=z&&seats(t)>=n)return t;let b=-1,bj=-1;for(let t=1;t<N;t++){if(used.has(t)||seats(t)<Math.min(z,G.F.length-t*z))continue;const j=G.F[t*z].ai?.jump||0;if(j>bj){bj=j;b=t}}return b}
  admit(p:string,d:any){const G=this.G;if(!this.door||G.state=='idle'||G.route.t>Sync.CLOSE)return -1;const y=String(d.y||p).slice(0,24);let q=this.parties.get(y);if(!q){const n=clamp(d.q|0||1,1,G.size);let all=0;for(const o of this.parties.values())all+=o.n;if(all+n>Sync.MOST)return -1;const t=this.pickTeam(n);if(t<0)return -1;this.parties.set(y,q={t,n,ids:[]});this.hold(t,n)}
    const z=G.size;for(let i=q.t*z;i<q.t*z+z;i++)if(this.free(i)){let n=cleanName(d.n)||'Player',k=n,j=2;const has=(s:string)=>G.F.some(f=>f.human&&f.name.toLowerCase()==s.toLowerCase())||[...this.kept.values()].some(v=>v.n.toLowerCase()==s.toLowerCase());while(has(k))k=n.slice(0,15)+' '+j++;this.kept.set(i,{n:k,c:(d.c|0)&1023,y});q.ids.push(i);this.hold(q.t,q.n);return i}return -1}
  /** somebody is ready to come aboard: tell him everything that has happened, and tell the others about him */
  private aboard(i:number){const G=this.G,k=this.kept.get(i),f=G.F[i];if(!f)return;if(k){if(!f.alive||f.mode!='plane'){this.net.to(i,{e:'quit'});return}this.kept.delete(i);G.enlist(i,k.n,k.c);f.net=true;this.net.but(i,{e:'add',i,n:k.n,c:k.c});G.hud?.say(f.team==G.me.team?k.n+' is on your team':k.n+' is on the plane');G.hud?.crowd()}else if(!f.human)return;
    const gone:number[]=[];for(let q=1;q<=this.n0;q++)if(!G.ids.has(q))gone.push(q);const more:any[]=[];for(const d of G.ids.values())if(d.id!>this.n0)more.push(Sync.line(d));
    const l=this.net.links.find(q=>q.seat==i);l?.send({e:'go',c:{...G.made,me:i,t:Math.round(G.route.t*100)/100,add:G.F.filter(q=>q.human&&q.id>0).map(q=>({i:q.id,n:q.name,c:q.skin})),dead:G.F.filter(q=>!q.alive).map(q=>q.id),gone,more:more.slice(0,120)}});setTimeout(()=>{if(!this.gone&&G.sync===this)this.zone()},300)}
  /** the door closes; if nobody came, the match goes on without the network */
  close(){if(!this.door)return;this.door=false;this.net.shut();if(this.alone){this.G.sync=null;this.net.leave();this.G.onAlone?.()}this.G.hud?.crowd()}
  get host(){return this.net.host}
  // ---------- sending ----------
  put(d:DataView,o:number,f:Fighter){const b=f.b;d.setUint8(o,f.id);d.setUint8(o+1,MODE.indexOf(f.mode)|(f.crouch?8:0)|(f.aim?16:0)|(b.on?32:0)|(f.sw?64:0)|(f.bag?128:0));d.setUint8(o+2,(f.rel>0?1:0)|(f.heal?2:0)|(f.throwT>0?4:0)|(f.vault?8:0)|(f.sprint?16:0)|(f.fire?32:0));const bk=f.slots.findIndex((q,i)=>q&&i<2&&i!=f.cur);
    d.setUint8(o+3,(f.gun?GK.indexOf(f.gun.g.id)+1:0)|(bk>=0?GK.indexOf(f.slots[bk]!.g.id)+1:0)<<4);d.setUint8(o+4,(f.helm?f.helm.l:0)|(f.vest?f.vest.l:0)<<2);d.setUint8(o+5,Math.max(f.alive?1:0,Math.ceil(clamp(f.hp,0,100))));d.setUint8(o+6,f.shots&255);d.setInt8(o+7,clamp(Math.round(f.pitch*80),-127,127));d.setUint16(o+8,Math.round((wrap(f.yaw)/6.28319+.5)*65535));
    d.setInt16(o+10,clamp(Math.round(b.x*K),-32767,32767));d.setInt16(o+12,clamp(Math.round(b.y*K),-32767,32767));d.setInt16(o+14,clamp(Math.round(b.z*K),-32767,32767));d.setUint8(o+16,f.car?this.G.cars.indexOf(f.car)+1:0);d.setUint8(o+17,f.car?f.car.seats.indexOf(f):0)}
  send(dt:number){const G=this.G,me=G.me,slow=this.net.slow;if(this.door&&G.route.t>Sync.CLOSE){this.close();if(G.sync!==this)return}if(this.alone)return;this.tp-=dt;this.tb-=dt;this.tz-=dt;const now=performance.now()/1000;
    if(this.tp<=0){this.tp=slow?.16:.055;const car=me.car&&me.car.drv===me,b=new Uint8Array(6+SZ+(car?20:0)),d=new DataView(b.buffer);b[0]=2;b[1]=this.net.me;d.setFloat32(2,now%100000);this.put(d,6,me);if(car){const c=me.car,o=6+SZ;[c.x,c.y,c.z,c.yaw,0].forEach((v,i)=>i<4&&d.setFloat32(o+i*4,v));d.setInt8(o+16,clamp(c.p*100,-127,127));d.setInt8(o+17,clamp(c.r*100,-127,127));d.setInt8(o+18,clamp(c.v*4,-127,127));d.setInt8(o+19,clamp(c.st*120,-127,127))}this.host?this.net.parcel(b):this.net.cast(b)}
    if(this.host&&this.tb<=0){this.tb=slow?.24:.1;this.n++;const L=G.F.filter(f=>!f.net&&f!==me&&f.alive&&f.mode!='plane'&&(this.near(f)||(f.id+this.n)%4==0)),b=new Uint8Array(6+L.length*SZ),d=new DataView(b.buffer);b[0]=1;d.setFloat32(2,now%100000);L.forEach((f,i)=>this.put(d,6+i*SZ,f));if(L.length)this.net.cast(b)}
    if(this.host&&this.tz<=0){this.tz=2;this.zone()}}
  private near(f:Fighter){for(const o of this.G.F)if(o.net&&o.alive&&Math.hypot(o.b.x-f.b.x,o.b.z-f.b.z)<260)return true;return f.fire}
  zone(){const Z=this.G.zone as any,o:any={e:'zn'};for(const k of['x','z','r','nx','nz','nr','i','t','sx','sz','sr','dps'])o[k]=Math.round(Z[k]*100)/100;o.next=Z.next;o.mv=Z.mv;if(this.G.plane.visible)o.rt=Math.round(this.G.route.t*100)/100;this.net.ev(o)}
  // ---------- receiving ----------
  read(from:number,b:Uint8Array){const d=new DataView(b.buffer,b.byteOffset,b.byteLength),now=performance.now()/1000;if(b.length<6)return;const t=d.getFloat32(2),q=now-t;if(this.off[from]==null||q<this.off[from]||Math.abs(q-this.off[from])>5)this.off[from]=q;else this.off[from]+=(q-this.off[from])*.004;const T=t+this.off[from];
    const one=(o:number)=>{const f=this.G.F[d.getUint8(o)];if(!f||!f.net)return;if(b[0]==2?f.id!=from:f.human)return;const L=this.buf.get(f)||this.buf.set(f,[]).get(f)!;if(L.length&&T<=L[L.length-1].t)return;L.push({t:T,m:d.getUint8(o+1),a:d.getUint8(o+2),g:d.getUint8(o+3),ar:d.getUint8(o+4),hp:d.getUint8(o+5),sh:d.getUint8(o+6),pit:d.getInt8(o+7)/80,yaw:(d.getUint16(o+8)/65535-.5)*6.28319,x:d.getInt16(o+10)/K,y:d.getInt16(o+12)/K,z:d.getInt16(o+14)/K,c:d.getUint8(o+16),st:d.getUint8(o+17),b:0});if(L.length>12)L.shift();f.heardAt=now};
    if(b[0]==1){for(let o=6;o+SZ<=b.length;o+=SZ)one(o)}else if(b[0]==2){one(6);if(b.length>=6+SZ+20){const o=6+SZ,c=d.getUint8(6+16)-1;if(c>=0){const L=this.carB.get(c)||this.carB.set(c,[]).get(c)!;L.push({t:T,x:d.getFloat32(o),y:d.getFloat32(o+4),z:d.getFloat32(o+8),w:d.getFloat32(o+12),p:d.getInt8(o+16)/100,r:d.getInt8(o+17)/100,v:d.getInt8(o+18)/4,s:d.getInt8(o+19)/120});if(L.length>12)L.shift()}}}}
  lag(f:Fighter|null){return this.net.slow?.34:f&&f.human?.15:.17}
  /** place somebody else's soldier between the last two pictures we have of him */
  tick(f:Fighter,dt:number){const G=this.G,b=f.b,L=this.buf.get(f);f.pre(dt);if(f.mode=='dead'){f.deadT+=dt;return}if(!L||!L.length)return;const T=performance.now()/1000-this.lag(f);while(L.length>2&&L[1].t<=T)L.shift();const A=L[0],B=L[1]||A,span=B.t-A.t;const u=span>1e-3?clamp((T-A.t)/span,0,span<.4?1.6:1):1;const S=T>=B.t?B:A;
    const m=MODE[S.m&7];if(m=='dead')return;const ox=b.x,oz=b.z;const jump=Math.hypot(B.x-A.x,B.z-A.z)>Math.max(12,span*70);b.x=jump?B.x:lerp(A.x,B.x,u);b.y=jump?B.y:lerp(A.y,B.y,u);b.z=jump?B.z:lerp(A.z,B.z,u);f.yaw=wrap(A.yaw+wrap(B.yaw-A.yaw)*Math.min(1,u));f.pitch=lerp(A.pit,B.pit,Math.min(1,u));
    if(span>1e-3&&!jump){const k=1-Math.exp(-dt*14);b.vx+=((B.x-A.x)/span-b.vx)*k;b.vy+=((B.y-A.y)/span-b.vy)*k;b.vz+=((B.z-A.z)/span-b.vz)*k}
    if(m!=f.mode)this.turn(f,m,S);f.crouch=!!(S.m&8);f.aim=!!(S.m&16);b.on=!!(S.m&32);f.sw=!!(S.m&64);f.bag=!!(S.m&128);f.sprint=!!(S.a&16);f.hp=S.hp;f.rel=S.a&1?Math.max(.05,f.rel-dt||(f.relT=f.gun?.g.reload||2)):0;f.heal=S.a&2?f.heal||{k:'med',t:0,T:9}:null;if(S.a&4&&f.throwT<=0)f.throwT=.55;f.vault=S.a&8?f.vault||{} as any:null;
    f.helm=S.ar&3?{l:S.ar&3,h:100}:null;f.vest=S.ar>>2&3?{l:S.ar>>2&3,h:100}:null;const g=S.g&15,k2=S.g>>4;if((f.slots[0]?GK.indexOf(f.slots[0].g.id)+1:0)!=g||(f.slots[1]?GK.indexOf(f.slots[1].g.id)+1:0)!=k2){f.slots[0]=g?{g:GUNS[GK[g-1]],mag:99}:null;f.slots[1]=k2?{g:GUNS[GK[k2-1]],mag:99}:null;f.cur=g?0:-1;if(!f.em)f.show()}
    // shots are counted, so none is lost with a lost packet
    if(f.shotN<0)f.shotN=S.sh;let n=(S.sh-f.shotN)&255;if(n>0&&n<128){f.shotN=S.sh;f.pend=Math.min(4,f.pend+n)}if(f.pend>0&&f.cool<=0&&f.gun){f.pend--;f.gun.mag=99;G.shoot(f)}
    if(f.mode=='fall'||f.mode=='chute')f.air(dt);else if(f.mode=='ground'){const v=Math.hypot(b.x-ox,b.z-oz)/Math.max(dt,1e-4);f.smooth+=(Math.min(v,8)-f.smooth)*(1-Math.exp(-dt*12));f.feet(dt,v)}}
  turn(f:Fighter,m:any,S:Snap){const G=this.G,o=f.mode;if(o=='car'&&f.car){const c=f.car;c.seats[c.seats.indexOf(f)]=null;f.car=null;if(!c.seats.some((x:any)=>x))c.block(true)}
    if(m=='fall'){f.mode='fall';f.s.fall=.25;f.hv=Math.random()*9;f.dy=f.yaw}else if(m=='chute'){f.mode='fall';f.open()}else if(m=='ground'){f.mode='ground';if(o=='chute'||o=='fall'){f.landT=.55;f.downT=G.t;G.shedChute(f);if(f.dist<30)Snd.thump(.8)}}
    else if(m=='car'&&S.c){const c=G.cars[S.c-1];if(!c||c.dead>0)return;if(c.seats[S.st]&&c.seats[S.st]!==f){if(c.seats[S.st]===G.me&&f.id<G.me.id)G.reseat(c);else return}c.seats[S.st]=f;f.car=c;f.mode='car';c.block(false)}else f.mode=m}
  /** a jeep someone else is driving */
  car(c:any,dt:number){const i=this.G.cars.indexOf(c),L=this.carB.get(i);if(!L||!L.length)return;const T=performance.now()/1000-this.lag(c.drv);while(L.length>2&&L[1].t<=T)L.shift();const A=L[0],B=L[1]||A,s=B.t-A.t,u=s>1e-3?clamp((T-A.t)/s,0,1.6):1;c.x=lerp(A.x,B.x,u);c.y=lerp(A.y,B.y,u);c.z=lerp(A.z,B.z,u);c.yaw=wrap(A.w+wrap(B.w-A.w)*u);c.p=lerp(A.p,B.p,Math.min(1,u));c.r=lerp(A.r,B.r,Math.min(1,u));c.v=lerp(A.v,B.v,Math.min(1,u));c.st=lerp(A.s,B.s,Math.min(1,u))}
  // ---------- single happenings ----------
  hit(f:Fighter,d:number,by:Fighter|null,how:string,head:boolean){const G=this.G,me=G.me;if(!by||by.net||by.team==f.team||how=='Grenade'||how=='Explosion')return;const o={e:'',i:f.id,d:Math.round(d*10)/10,b:by.id,w:how,h:head?1:0};if(by===me){Snd.hit(head);G.hud?.mark(head,false);G.hud?.dmg(f,d*(head?1.4:.8),head);me.dmg+=Math.min(d,f.hp)}
    if(this.host){if(f.human)this.net.to(f.id,{...o,e:'dmg'})}else this.net.ev({...o,e:'hit'},true)}
  ev(from:number,o:any){const G=this.G,F=G.F,f=F[o.i];switch(o.e){
    case'hit':if(this.host&&f&&f.alive&&o.d>0&&o.d<400){const by=F[from];if(!by||!by.human||by.team==f.team)break;/* people decide about their own body; the host only carries the news */if(f.net){if(f.human)this.net.to(f.id,{e:'dmg',i:f.id,d:o.d,b:from,w:o.w,h:o.h})}else G.damage(f,+o.d,by,String(o.w).slice(0,20),!!o.h)}break;
    case'want':if(this.host)this.aboard(from);break;
    case'add':if(!this.host&&from==0&&f&&f!==G.me&&!f.human){G.enlist(o.i,cleanName(o.n)||'Player',(o.c|0)&1023);f.net=true;G.hud?.say(f.name+(f.team==G.me.team?' is on your team':' is on the plane'));G.hud?.crowd()}break;
    case'dmg':if(f===G.me&&F[o.b]&&F[o.b].team!=f.team)G.damage(f,clamp(+o.d,0,200),F[o.b],String(o.w).slice(0,20),!!o.h);break;
    case'die':if(f&&f.alive&&f.net){if(from!=0&&f.id!=from)break;for(const q of o.dr||[])this.drop(q);G.die(f,F[o.b]||null,String(o.w).slice(0,20),!!o.h,true)}break;
    case'tk':{const d=G.ids.get(o.d);if(d&&!d.gone){if(o.n>0)d.n=o.n;else G.vanish(d)}break}
    case'dr':for(const q of o.l||[])this.drop(q);break;
    case'gr':if(F[from]&&(o.k=='frag'||o.k=='smoke'))G.lob(o.k,F[o.i]||F[from],o.p,o.t);break;
    case'wl':if(f&&(f.id==from||from==0&&!f.human)&&Array.isArray(o.p)){const p=o.p.map(Number);if(p.every(Number.isFinite))G.walls.put({id:o.w|0,x:p[0],y:p[1],z:p[2],a:p[3],d:o.d|0,own:f.id})}break;
    case'wd':if(this.host){const w=G.walls.list.find(w=>w.id==o.w);if(w)G.walls.hurt(w,clamp(+o.d||0,0,400))}break;
    case'wu':if(from==0&&!this.host){const w=G.walls.list.find(w=>w.id==o.w);if(w)G.walls.set(w,Math.min(w.hp,+o.h||0))}break;
    case'em':if(f&&f.net&&(f.id==from||from==0)){if(o.k)f.emote(o.k|0,+o.t||0,true);else f.still(true)}break;
    case'lv':{const c=G.cars[o.c];if(c&&f&&f.net){if(c.seats[0]===f||!c.drv){c.x=+o.p[0];c.y=+o.p[1];c.z=+o.p[2];c.yaw=+o.p[3];c.v=0}this.carB.delete(o.c)}break}
    case'cd':if(this.host&&G.cars[o.c])G.cars[o.c].hurt(clamp(+o.d,0,200));break;
    case'ch':{const c=G.cars[o.c];if(c&&!this.host){c.hp=+o.h;if(c.hp<=0&&c.dead<=0)c.wreck()}break}
    case'sd':if(from==0&&!this.host&&Number.isFinite(+o.x)&&Number.isFinite(+o.z))G.supply.call(clamp(o.k|0,0,3),clamp(+o.x,-560,560),clamp(+o.z,-560,560));break;
    case'mk':if(f&&f.id==from&&f!==G.me&&f.team==G.me.team&&[o.x,o.y,o.z].every(v=>Number.isFinite(+v))){if(o.o)G.marks=G.marks.filter(m=>m.i!=f.id||m.k!=0);else G.mark(f.id,o.k?1:0,+o.x,+o.y,+o.z,true)}break;
    case'zn':if(from==0&&!this.host){if(o.rt!=null){if(Math.abs(G.route.t-o.rt)>.35)G.route.t=o.rt;delete o.rt}delete o.e;delete o.f;const Z=G.zone as any,i=Z.i,mv=Z.mv;const t=Z.t,x=Z.x,z=Z.z,r=Z.r;Object.assign(Z,o);if(i==Z.i&&mv==Z.mv&&Math.abs(t-Z.t)<.5){Z.t=t;Z.x=x;Z.z=z;Z.r=r}if(!mv&&Z.mv)G.hud?.say('The safe zone is closing',true);else if(i!=Z.i&&Z.next)G.hud?.say('A new safe zone is on the map')}break;
    case'rdy':if(this.host)this.net.to(from,{e:'beg'});break;
    case'gone':this.left(o.i);break}}
  drop(q:any[]){const G=this.G;if(!Array.isArray(q)||G.ids.has(q[0]))return;const[id,k,x,y,z,n,l,mag,sc]=q;if(typeof k!='string'||!(k in GUNS||/^(am[1-4]|band|med|drink|frag|smoke|wall|vest|helm|bag|scope)$/.test(k)))return;G.drop(k,+x,+y,+z,+n||1,+l||1,mag??undefined,!!sc,id)}
  static line(d:Drop){const r=(v:number)=>Math.round(v*100)/100;return[d.id,d.k,r(d.x),r(d.y+.1),r(d.z),d.n,d.l,d.mag??null,d.scope?1:0]}
  /** a friend is gone; if it was the host, the match goes on without the others */
  left(s:number){const G=this.G;if(this.gone||G.state=='idle')return;const f=G.F[s];
    if(this.host){const k=this.kept.get(s);if(k)this.kept.delete(s);const y=[...this.parties].find(([,q])=>q.ids.includes(s));if(y&&this.door){y[1].ids=y[1].ids.filter(i=>i!=s);y[1].n=Math.max(0,y[1].n-1);if(!y[1].ids.length&&y[1].t)this.parties.delete(y[0])}if(k)return}
    if(s==0&&!this.host){this.gone=true;G.sync=null;for(const q of G.F)if(q.net){q.net=false;if(!q.alive)continue;q.human=false;q.pal=q.team==G.me.team;G.wake(q)}G.hud?.say('The host left. Bots take over the other soldiers.',true);G.hud?.crowd();G.onAlone?.();G.check()}
    else if(f&&f.alive&&f.mode=='plane'){f.human=false;f.pal=f.team==G.me.team;if(this.host){f.net=false;f.pal=G.F.some(q=>q.human&&q.alive&&q.team==f.team);G.wake(f)}G.hud?.crowd()}
    else if(f&&f.alive){f.net=false;G.die(f,null,'left',false,this.host?false:true)}G.hud?.team()}
}
