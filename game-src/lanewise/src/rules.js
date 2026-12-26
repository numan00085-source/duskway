// The instructor: watches every move and explains it. Rules follow the Michigan Vehicle Code and the state's driver handbook.
import {dirs,edges,nodes,near,inLot,H,MPH,FT,clamp,route as findRoute,RAIL,laneOff} from './net.js';
import {light,legOf,train} from './sim.js';
export const FA={// key: [points, title, why, critical]
 crash:[25,'You hit something','Look far ahead and keep space on every side, so there is always room to stop.',1],
 red:[25,'You ran a red light','A steady red light means stop before the line and wait for green.',1],
 stop:[15,'You did not stop at the stop sign','Stop fully behind the white line. The wheels must stand still, then look left, right and left again.',1],
 roll:[8,'Rolling stop','You slowed down but the wheels never stood still. Count one second at zero before you go.'],
 speed:[6,'Too fast','Stay at or under the number on the speed limit sign. It is a maximum, not a target.'],
 speed2:[15,'Far over the speed limit','At double the speed you need about four times the distance to brake.',1],
 sig:[5,'No turn signal','Signal at least 100 feet before a turn, so others know your plan.'],
 lane:[5,'Lane change without a signal','Mirror, signal, look over your shoulder, then move.'],
 wrong:[15,'Wrong side of the road','Drive on the right. Keep the yellow line on your left.',1],
 off:[8,'You left the road','Look where you want to go, not at the edge. Your hands follow your eyes.'],
 oneway:[25,'Wrong way on a one-way road','The two sides of a boulevard are one-way roads. DO NOT ENTER and WRONG WAY signs mean turn around now.',1],
 line:[4,'Between two lanes','Choose one lane and keep the car in the middle of it.'],
 near:[5,'Too close to the car ahead','Pick a sign. When the car ahead passes it, count three seconds. More in rain or at night.'],
 hard:[3,'Hard braking','Brake early and gently. Lift off the gas as soon as you see a reason to slow down.'],
 lights:[5,'Headlights are off','Michigan law: lights on from half an hour after sunset to half an hour before sunrise, and any time you cannot see clearly. Rain and fog count.'],
 belt:[6,'No seat belt','Buckle up before the car moves. Every person, every trip.'],
 rail:[25,'You crossed with the gates down','A train can need a mile to stop. Wait behind the line until the lights stop flashing.',1],
 ped:[20,'You did not yield to a person','Stop for people in or near a crosswalk and wait until they are across.',1],
 bus:[25,'You passed a stopped school bus','Red flashing lights mean children are crossing. In Michigan you stop at least 20 feet away and wait until the lights go off. On a street like this that is true for both directions.',1],
 slow:[3,'Too slow for this road','Driving far below the limit surprises the cars behind you. On a Michigan freeway the minimum is 55.'],
 merge:[5,'Too slow on the ramp','Use the ramp to reach the speed of the traffic, then slide into a gap.'],
 yield:[8,'You took the right of way','The first car to stop goes first. If both stop together, the car on the right goes first.']};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export class Rules{constructor(g){this.g=g;this.reset()}
  reset(){this.log=[];this.score=100;this.cd={};this.tm={};this.D=null;this.ap=null;this.pt=null;this.li=-1;this.good=0;this.box=null;this.off=0;this.crit=0;this.quiet=false;this.lastStop=null}
  fault(k,x){const n=this.g.now;if(this.quiet||n<(this.cd[k]||0))return;this.cd[k]=n+(k=='crash'?4:FA[k][0]>10?8:12);const f=FA[k];this.log.push({k,t:n,x});this.score=Math.max(0,this.score-f[0]);if(f[3])this.crit++;this.g.onFault(k,f,x)}
  praise(t,p=1){if(this.quiet)return;this.good+=p;this.g.onGood(t)}
  hold(k,on,dt,T){this.tm[k]=on?(this.tm[k]||0)+dt:0;if(this.tm[k]>T){this.tm[k]=0;return true}return false}
  /** which road, direction and lane the car is in */
  locate(){const c=this.g.car;let b=null,bs=1e9;const L=near(c.x,c.z,16),g_=this.g.guide.r;for(const q of L){if(Math.abs(q.lat)>q.e.hw+3)continue;const h=q.dx*Math.sin(c.a)+q.dz*Math.cos(c.a);let s=Math.max(0,Math.abs(q.lat)-q.e.hw)*6+(1-Math.abs(h))*9+Math.min(20,q.ov*3);if(this.D&&this.D.e===q.e)s-=1.2;if(q.e.k=='ramp'&&c.z<-748&&(q.e.b.id=='HA'?c.x>300:c.x<2090))s+=g_&&g_.some(D=>D.e===q.e)&&Math.abs(q.lat)<q.e.hw+1.6?-9:c.z>-754.6?-4:5;if(q.e.k=='xo')s+=g_&&g_.some(D=>D.e===q.e)&&Math.abs(q.lat)<q.e.hw+1&&h>.4?-9:this.D&&this.D.e===q.e?0:3;if(s<bs){bs=s;b={...q,h}}}
    let box=null;for(const k in nodes){const n=nodes[k];if(n.box&&Math.abs(c.x-n.x)<n.r&&Math.abs(c.z-n.z)<n.r){const inX=n.legs.some(l=>{const rx=c.x-n.x,rz=c.z-n.z,al=rx*l.dx+rz*l.dz;return al>l.stop-1.5&&Math.abs(-rx*l.dz+rz*l.dx)<l.e.hw+1});if(!inX)box=n}}
    this.lot=inLot(c.x,c.z,1);this.at=b;this.boxWas=this.box;this.box=box;return b}
  dirOf(b,sg){return dirs.find(d=>d.e===b.e&&d.d==(b.e.one?1:sg))}
  step(dt){const g=this.g,c=g.car,v=c.v,mph=v*MPH,b=this.locate(),sg=b?(b.h>=0?1:-1):1;const S=g.sig;this.lim=null;
    const onRoad=b&&Math.abs(b.lat)<b.e.hw+.4;const D=b&&!this.box&&Math.abs(b.h)>.5&&c.vx>-.3?this.dirOf(b,sg):this.D;
    if(b&&onRoad&&!this.lot)this.lim=b.e.lim;else if(this.lot)this.lim=15;
    if(c.vx>.6&&!c.belt&&this.hold('belt',true,dt,1.2))this.fault('belt');
    if(g.sky.dim&&!g.lightsOn&&v>2){if(this.hold('lights',true,dt,6))this.fault('lights')}
    if(this.lim&&!g.free1){if(this.hold('sp',mph>this.lim+(this.lim<=25?6:7)&&mph<=this.lim+15,dt,2.6))this.fault('speed',`${Math.round(mph)} in a ${this.lim} zone`);if(this.hold('sp2',mph>this.lim+15,dt,1.2))this.fault('speed2',`${Math.round(mph)} in a ${this.lim} zone`)}
    if(this.hold('off',!onRoad&&!this.lot&&!this.box&&v>1.5,dt,.9))this.fault('off');
    if(c.jx<-6.6&&v>7&&c.brk>.75){if(this.hold('hb',true,dt,.35))this.fault('hard')}else this.tm.hb=0;
    // ---- the way to the next crossing
    if(D&&b&&!this.box&&!this.lot){const l=legOf(D),e=D.e,s=b.e===e?b.s:0,rem=l&&l.stop?(D.d>0?e.len-l.stop-s:s-l.stop):1e9,fr=rem-c.hz;this.rem=rem;this.front=fr;
      if(D!==this.D){this.enter(D);this.ap=null}
      if(l&&l.stop&&fr<60&&fr>-6){if(!this.ap||this.ap.D!==D)this.ap={D,l,min:99,done:0,wt:0};const A=this.ap;if(fr<9&&fr>-1.4)A.min=Math.min(A.min,v);if(l.stops&&fr<4.5&&v<.2){A.wt+=dt;c.wait=D.to;c.waitT=A.wt;if(!A.said&&A.wt>.7&&D.to.ctl!='light'){A.said=1;this.praise('Full stop. Good.')}}
        if(fr<-1.3&&!A.done){A.done=1;const N=D.to,st=N.ctl=='light'?light(N,l):null,st0=N.ctl=='light'?light(N,l,-.6):null;this.pt={D,N,l:S.l,r:S.r,lt:g.sigT,red:st=='r'&&st0=='r',min:A.min,wt:A.wt};c.wait=null;c.waitT=0;
          if(N.ctl!='light'&&l.stops){if(A.min>2.4)this.fault('stop');else if(A.min>.35)this.fault('roll');if(N.ctl=='all'&&A.min<.35){const q=N.q||[],k=g.traffic.inBox(N,null,null);if(k&&k.ai&&k.cn)this.fault('yield')}}
          if(this.pt.red&&A.min>.35)this.fault('red')}}
      else{c.wait=null;c.waitT=0}
      // right side, lanes
      if(!b.e.one&&this.hold('wr',b.lat*sg<-.55&&v>1.5&&Math.abs(b.h)>.8&&b.e.k!='drv'&&!g.allowWrong,dt,1.3))this.fault('wrong');
      if(b.e.one&&this.hold('ow',b.h<-.7&&c.vx>1.2,dt,1))this.fault('oneway');
      const n=e.n;if(n>1){const x=e.one?b.lat+n*e.lw/2:b.lat*sg,i=Math.floor(x/e.lw),f=x/e.lw-i;const ok=i>=0&&i<n;if(ok&&f>.2&&f<.8&&fr>1){if(this.li>=0&&i!=this.li&&this.lD===D){const right=i>this.li;if(!(right?S.r:S.l)&&!(g.now-(right?g.sigRt:g.sigLt)<2.5))this.fault('lane');else this.praise('Clean lane change.')}this.li=i;this.lD=D}if(this.hold('ln',ok&&(f<.13||f>.87)&&i!=(f<.5?0:n-1)&&v>4&&!S.l&&!S.r,dt,3.2))this.fault('line')}else{this.li=-1}
      if(e.k=='ramp'&&e.b.id=='HA'&&c.x>640&&mph<42&&this.hold('mg',true,dt,1))this.fault('merge');
      if(this.hold('slow',e.lim>=45&&mph<(e.k=='hwy'?53:e.lim*.55)&&fr>160&&s>120&&e.len-s>120&&!this.lead(60)&&c.gear=='D'&&!g.slowOk,dt,9))this.fault('slow')}
    // ---- out of a crossing: was it announced?
    if(this.pt&&!this.box&&D&&D!==this.pt.D){const P=this.pt,n=P.D.next.find(q=>q.to===D);if(n){if(n.t&&!(n.t>0?P.r:P.l))this.fault('sig');else if(n.t)this.praise(n.t>0?'Good right turn.':'Good left turn.');if(P.red&&P.min<=.35&&n.t<=0)this.fault('red')}this.pt=null}
    if(D&&b)this.D=D;
    const L=this.lead(70);this.ld=L;if(L&&v>7){const T=(L.f-c.hz-L.c.hz)/v;if(this.hold('near',T<1.25&&L.c.v<v+1.5,dt,3))this.fault('near')}else this.tm.near=0;
    // ---- railway and people
    for(const x of RAIL.xs)if(Math.abs(c.x-x)<7){const z=c.z-RAIL.z;if(this.rz!==undefined&&this.rz*z<0&&Math.abs(z)<4&&train.on&&train.arm>.35)this.fault('rail');this.rz=z}
    for(const h of g.people.list)if(h.road||h.o.near){const rx=h.x-c.x,rz=h.z-c.z,f=rx*Math.sin(c.a)+rz*Math.cos(c.a),l=rx*Math.cos(c.a)-rz*Math.sin(c.a);if(Math.abs(l)<2.2&&f>-c.hz&&f<c.hz+1.6&&v>1.4)this.fault('ped')}
    if(g.bus&&g.bus.red){const B=g.bus,rx=c.x-B.x,rz=c.z-B.z,f=rx*Math.sin(B.a)+rz*Math.cos(B.a);if(this.bf!==undefined&&this.bf*f<0&&Math.hypot(rx,rz)<14&&v>1)this.fault('bus');this.bf=f}else this.bf=undefined}
  lead(R){const c=this.g.car,sn=Math.sin(c.a),cs=Math.cos(c.a);let m=null;for(const k of this.g.traffic.cars){const rx=k.x-c.x,rz=k.z-c.z,f=rx*sn+rz*cs;if(f<2||f>R)continue;const l=rx*cs-rz*sn;if(Math.abs(l)<1.6&&Math.cos(k.a-c.a)>.7&&(!m||f<m.f))m={c:k,f}}return m}
  enter(D){const S=this.g.sig;if(D.e.k=='xo'&&this.D&&this.D.e.k=='blv'){if(!S.l&&!(this.g.now-this.g.sigLt<3))this.fault('sig');else this.praise('Into the turnaround. Good.')}this.g.onRoad(D)}}
// ---------- the way to go ----------
export class Guide{constructor(g){this.g=g;this.r=null}
  set(list,end){this.r=list;this.i=0;this.end=end;this.lost=0;this.done=false}
  to(D,s){const from=this.g.rules.D||D;const r=findRoute(from,D);if(!r)return false;this.set(r,s);return true}
  clear(){this.r=null}
  step(dt){if(!this.r)return;const R=this.g.rules,D=R.D||this.r[0];const k=this.r.indexOf(D,this.i);if(k>=0){this.i=k;this.lost=0}else if(!R.box&&!R.lot){this.lost+=dt;if(this.lost>1.6){this.lost=0;const T=this.r[this.r.length-1],r=findRoute(D,T);if(r){this.set(r,this.end);this.g.onReroute&&this.g.onReroute()}}}
    const c=this.g.car;this.next=null;let d=this.remOf(D);for(let j=this.i;j<this.r.length-1;j++){const a=this.r[j],n=a.next.find(q=>q.to===this.r[j+1]);if(n&&(n.t||(a.to.ctl=='join'&&(this.r[j+1].e.k=='ramp'||this.r[j+1].e.k=='xo'||a.e.k=='ramp')))){this.next={d,t:n.t,to:this.r[j+1],a,merge:a.e.k=='ramp'&&a.to.id=='HA',exit:this.r[j+1].e.k=='ramp'&&a.e.k=='hwy',D:a};break}d+=this.r[j+1].e.len}
    const T=this.r[this.r.length-1];if(this.i==this.r.length-1&&D===T&&R.at){const s=D.d>0?R.at.s:D.e.len-R.at.s;this.left=this.end-s;if(this.left<3)this.done=true}else{this.left=1e9}
    // the metres that are left
    let t=0;for(let j=this.i;j<this.r.length;j++)t+=j==this.i?this.remOf(D):j==this.r.length-1?this.end:this.r[j].e.len;if(this.i==this.r.length-1)t=Math.max(0,this.left);this.total=t}
  remOf(D){const R=this.g.rules,b=R.at;if(!b||b.e!==D.e)return 0;return D.d>0?D.e.len-b.s:b.s}
  /** points on the road for the blue line */
  line(max=150){if(!this.r)return[];const R=this.g.rules,c=this.g.car,P=[];let len=0,j=this.i,D=this.r[j],b=R.at,lane=clamp(R.li>=0?R.li:0,0,D.n-1);const o={};let s=0;if(b&&b.e!==D.e&&!R.box&&this.r[j+1]&&this.r[j+1].e===b.e){j++;D=this.r[j];lane=clamp(Math.floor(Math.abs(b.lat)/D.e.lw),0,D.n-1)}if(b&&b.e!==D.e&&!R.box&&!R.lot)return[];const L0=D.lanes[0];
    const pick=(j)=>{const a=this.r[j],n=a.next.find(q=>q.to===this.r[j+1]);if(!n)return null;let B=n.L[0];for(const q of n.L)if(Math.abs(q.i-lane)<Math.abs(B.i-lane))B=q;return{n,B}};
    if(b&&b.e===D.e){s=(D.d>0?b.s:D.e.len-b.s)-D.s0}else s=0;s=Math.max(0,s)*(L0.len/Math.max(1,D.e.len-D.s0-D.s1));let mid=R.box&&R.box===D.to&&j<this.r.length-1;if(!mid&&b&&b.e!==D.e&&R.box&&j<this.r.length-1&&this.r[j+1].from===R.box)mid=true;
    while(j<this.r.length&&len<max){const q=pick(j),want=q&&q.B?q.B.i:lane;const ln=D.lanes[clamp(lane,0,D.n-1)],l2=D.lanes[clamp(want,0,D.n-1)];const end=j==this.r.length-1?Math.min(ln.len,(this.end-D.s0)*(ln.len/Math.max(1,D.e.len-D.s0-D.s1))):ln.len;if(!mid)for(let u=s+(P.length?0:3);u<=end&&len<max;u+=3){ln.at(u,o);let x=o.x,z=o.z;if(want!=lane){const k=clamp((u-(end-95))/55,0,1),q=k*k*(3-2*k);l2.at(Math.min(u,l2.len),o);x+=(o.x-x)*q;z+=(o.z-z)*q}P.push([x,z]);len+=3}if(!q||len>=max)break;let u0=1;if(mid&&q.B.p){let m=1e9;for(let u=0;u<q.B.p.len;u+=1){q.B.p.at(u,o);const d=Math.hypot(o.x-c.x,o.z-c.z);if(d<m){m=d;u0=u+2}}}mid=false;if(q.B.p)for(let u=u0;u<q.B.p.len;u+=1.6){q.B.p.at(u,o);P.push([o.x,o.z]);len+=1.6}lane=q.B.j;j++;D=this.r[j];s=0}return P}}
