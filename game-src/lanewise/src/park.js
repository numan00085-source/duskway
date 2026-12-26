// Parallel parking, taught the way a good instructor does it: beside the front car, full right, straight, full left, middle.
// Everything is measured in the frame of the parking space: u = forward along the kerb, r = to the right (toward the kerb).
import * as THREE from 'three';
import {clamp,H,FT} from './net.js';
const IN=39.37,LOCK=.61,DEG=57.2958,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),F='Overpass,Arial,sans-serif';
export class Park{
  /** o: x,z,a place and heading; len free length; rc kerb line; fr middle line of the parked cars; front/rear {n name, c css colour, hx, hz}; test = cones and no help */
  constructor(g,o){Object.assign(this,o);this.g=g;this.ph=o.test?'free':'a';this.t=0;this.err=0;this.tries=0;this.hold=0;this.tip='';this.want=null;this.plan();this.lastR=false}
  plan(){const c=this.g.car,p=c.p,L=p.a+p.b,R=L/Math.tan(LOCK);this.R=R;this.fl=this.fr-this.front.hx;this.rf=this.rc-.17-c.hx;this.r0=this.fl-.76-c.hx;this.u0=this.len/2+c.hz;const D=this.rf-this.r0;this.th=Math.min(39/DEG,Math.acos(clamp(1-(D-.12)/(2*R),-1,1)))}
  /** car in the frame of the space */
  at(){const c=this.g.car,sn=Math.sin(this.a),cs=Math.cos(this.a),x=c.x-this.x,z=c.z-this.z,u=x*sn+z*cs,r=-(x*cs-z*sn),th=wrap(c.a-this.a),C=Math.cos(th),S=Math.sin(th);const pt=(f,s)=>[u+C*f+S*s,r-S*f+C*s];// f forward, s to the right
    const k=[pt(c.hz,c.hx),pt(c.hz,-c.hx),pt(-c.hz,-c.hx),pt(-c.hz,c.hx)];return{u,r,th,C,S,pt,k,ur:u-c.p.b*C,rr:r+c.p.b*S,kerb:this.rc-Math.max(k[0][1],k[3][1]),fg:this.len/2-Math.max(k[0][0],k[1][0]),bg:this.len/2+Math.min(k[2][0],k[3][0])}}
  world(u,r){const sn=Math.sin(this.a),cs=Math.cos(this.a);return[this.x+sn*u-cs*r,this.z+cs*u+sn*r]}
  box(u,r,l,w,back){const[x,z]=this.world(u,r);this.g.mark({x,z,a:this.a,w,l,back})}
  real(){return this.g.isReal()}
  go(ph){const g=this.g,c=g.car,W=this.front.n,rl=this.real()||g.touch,T=g.touch;this.ph=ph;this.t=0;this.hold=0;const bk=['back','slowly'];
    const S={
     a:[`Signal right. Drive past the free space and stop beside the ${W} car. Leave two to three feet between the cars, with both rear bumpers in line.`,[['right','signal'],['gas','drive']]],
     b:['Shift to reverse. Check all mirrors and look over your right shoulder through the back window.',T?[['gearR','reverse']]:rl?[['brake','hold, then'],['gearR','reverse']]:[['back','press again: reverse'],['look','look back']]],
     c:[`Turn the wheel all the way to the right. Now roll back slowly until the car stands at about ${Math.round(this.th*DEG/5)*5} degrees to the curb.`,[['sr','hold'],bk]],
     d:[`Now the wheel straight. Roll back until your front bumper is clear of the ${W} car.`,[bk]],
     e:['Now all the way to the left, and roll back slowly. The front swings into the space.',[['sl','hold'],bk]],
     f:['Wheel straight. Move to the middle of the space, so both cars can get out. Your wheels must be within 12 inches of the curb.',rl?[['gearD','drive'],['gearR','reverse']]:[['gas','forward'],['back','back']]],
     g:['Parked. Shift to P. Before you open the door, look back for bicycles and cars.',rl&&!T?[['brake','hold, then'],['gearP','park']]:[['gearP','park']]],
     h:[`Now we leave. Signal left, back up a little to get room, look over your left shoulder, then steer left and drive out slowly.`,[['left','signal'],rl?['gearR','a little back']:['back','a little back'],...(rl?[['gearD','then']]:[]),['sl','and'],['gas','drive']]]}[ph];
    if(S){g.say((this.pre||'')+S[0]);this.pre='';g.keys(S[1])}
    if(ph=='a')this.box(this.u0,this.r0,c.hz*2+1.0,c.hx*2+.55);else if(ph=='h')g.mark(null);else this.box(0,(this.rc+this.fl)/2-.06,this.len-.25,this.rc-this.fl+.05,ph!='f'&&ph!='g')}
  start(){this.go('a')}
  /** inside or next to the space the car only creeps */
  tight(q){return!!q&&(this.test?this.inR&&this.near(q):this.ph!='a'&&this.ph!='h'&&this.ph!='solo'||q.r>this.fl-.9&&Math.abs(q.u)<this.len/2+1)}
  near(q){return Math.abs(q.r)<this.w/2+3.4&&Math.abs(q.u)<this.len/2+5}
  /** the second space: no steering help, only the drawing */
  alone(){this.ph='solo';this.g.say(`Once more, and now alone. The next free space is smaller. Same steps: beside the ${this.front.n} car, full right, straight, full left, middle. Then shift to P.`);this.g.keys([['right','signal']]);this.box(0,(this.rc+this.fl)/2-.06,this.len-.25,this.rc-this.fl+.05,1)}
  again(t){this.tries++;this.cb=0;this.pre=t+' ';this.go('a')}
  /** the demonstration: Dana drives, you watch hands, mirrors and the drawing */
  show(){this.demo={k:0,t:0,s:0,tx:''};const g=this.g;g.sig.r=true;g.sig.l=false;g.sigT=g.now;g.skip('I will try it now',()=>this.endShow());this.say2(`Watch me first. I stop beside the ${this.front.n} car: two to three feet away, rear bumpers in line.`,[]);this.ph='a';this.box(this.u0,this.r0,g.car.hz*2+1.0,g.car.hx*2+.55)}
  say2(t){this.g.say(t);this.g.keys([]);this.demo.wait=Math.max(1.6,t.length*(this.g.sound.voice&&this.g.sound.on?.060:.042))}
  endShow(){if(!this.demo)return;this.demo=null;this.g.skip(null);this.home();this.g.rules.reset();this.pre='Your turn. ';this.go('a')}
  home(){const g=this.g,c=g.car,[x,z]=this.world(this.us,this.rs);c.reset(x,z,this.a);c.belt=c.on=true;c.gear='D';c.rpm=800;g.holdCar();g.sig.r=g.sig.l=false;g.fresh()}
  pilot(dt){const d=this.demo,g=this.g,c=g.car,q=this.at(),R=this.R;d.t+=dt;let vt=0,s=d.s;const nx=(tx)=>{d.k++;d.t=0;if(tx)this.say2(tx);else d.wait=.5};const still=c.v<.06;
    if(d.k==0){const la=3.2,e=this.r0-q.r,al=Math.atan2(-e,la)-q.th;s=Math.atan(2*2.88*Math.sin(al)/la)/LOCK;const rem=this.u0-q.u;vt=clamp(Math.sqrt(Math.max(0,2*.8*(rem-.04))),0,4.2);if(rem<.10&&still){c.gear='R';g.sound.click();nx('Reverse. I look in every mirror and over my right shoulder. Then the wheel goes all the way to the right.');this.ph='c';this.box(0,(this.rc+this.fl)/2-.06,this.len-.25,this.rc-this.fl+.05,1)}}
    else if(d.k==1){s=d.t>d.wait*.55?-1:0;vt=d.t>d.wait?.75:0;if(q.th>=this.th-.035)nx(`About ${Math.round(this.th*DEG/5)*5} degrees. Stop. Wheel straight, and back until the front bumper is clear.`),this.ph='d'}
    else if(d.k==2){s=0;vt=d.t>d.wait?.6:0;if(this.turnIn(q,.02))nx('Now all the way to the left. The front swings in, the back stays off the curb.'),this.ph='e'}
    else if(d.k==3){s=1;vt=d.t>d.wait?.7:0;if(q.th<.035)nx('Wheel straight. A little forward, to the middle.'),this.ph='f'}
    else if(d.k==4){s=clamp(-q.th*4,-1,1);if(d.t>d.wait*.6&&c.gear=='R'&&still){c.gear='D';g.sound.click()}const e=(q.fg-q.bg)/2;vt=c.gear=='D'&&e>.05?Math.min(.8,Math.sqrt(1.1*e)):0;if(c.gear=='D'&&still&&e<.12&&d.t>1.5){c.gear='P';g.sound.click();nx(`Selector to P. ${Math.max(1,Math.round(q.kerb*IN))} inches from the curb. Now you.`);this.ph='g'}}
    else{s=0;if(d.t>d.wait+.6)this.endShow()}
    d.s=s;const v=Math.abs(c.vx),e=vt-v;return[vt>0&&e>.1?clamp(e*.35,.04,.32):0,vt<=0?.5:e<-.04?clamp(-e*.9+.05,0,.5):0,clamp(s,-1,1),false]}
  /** has the back come far enough to steer against? */
  turnIn(q,m){return this.rf-q.rr<=this.R*(1-Math.cos(q.th))+m}
  ok(q){return q.kerb>-.02&&q.kerb<.312&&Math.abs(q.th)<.075&&q.fg>.32&&q.bg>.32}
  /** one step; returns 'parked' or 'left' when a part is finished */
  step(dt){const g=this.g,c=g.car,q=this.at();this.q=q;this.t+=dt;this.tip='';this.want=null;if(this.demo)return null;const still=c.v<.08;
    // tyres on the kerb
    if(this.rc<90&&q.kerb<-.03&&this.ph!='h'&&!this.test&&!this.cb){this.cb=1;g.rules.fault('curb')}
    if(this.test)return this.exam(q,dt,still);
    if(this.ph=='solo'){const good=this.ok(q),e=(q.fg-q.bg)/2,inside=q.r>this.fl-.1&&Math.abs(q.th)<.3;this.g.markOk(good);this.tip=good?'Good. Shift to P.':inside?(q.kerb>.312?`${Math.round(q.kerb*IN)} inches from the curb`:Math.abs(q.th)>=.075?'Not straight yet':e>0?'A little forward':'A little back'):q.u<this.u0-1&&q.r<this.fl-1?'Beside the '+this.front.n+' car first':'Back into the space';
      if(good&&still&&c.gear=='P'){const n=Math.max(1,Math.round(q.kerb*IN));g.good(`Parked, ${n} ${n==1?'inch':'inches'} from the curb.`);return'parked'}if(q.u>this.u0+16){this.home();g.say('We missed it. Once more from here.')}return null}
    if(this.ph!='h'&&this.ph!='g'&&this.ok(q)){this.tip='Perfect. Hold still.';if(still)this.hold+=dt;if(this.hold>.55){const n=Math.max(1,Math.round(q.kerb*IN));g.good(`Parked, ${n} ${n==1?'inch':'inches'} from the curb.`);this.go('g')}if(this.ph=='f'||this.hold>0)return null}else this.hold=0;
    if(this.ph=='a'){const du=this.u0-q.u,dr=(this.fl-c.hx)-q.r;this.want=du<9&&du>.3&&Math.abs(dr-.76)<.5?0:null;const ft=m=>Math.max(1,Math.round(m*FT))+' ft';this.tip=q.u<this.u0-14?'Slowly, past the free space':Math.abs(q.th)>.12?'Straighten the car':dr<.42?'Too close, move left':du>.45?ft(du)+' more':du<-.9?ft(-du)+' too far':dr>1.25?'Closer to the car':'Good. Stop here.';
      if(du<.62&&du>-.95&&dr>.38&&dr<1.32&&Math.abs(q.th)<.12&&still){this.hold2=(this.hold2||0)+dt;if(this.hold2>.3){this.hold2=0;this.go('b')}}else this.hold2=0;
      if(q.u>this.u0+15||q.r<this.r0-6){this.home();this.again('That was too far. We start again from here.')}}
    else if(this.ph=='b'){this.tip='Reverse';if(c.gear=='R')this.go('c');else if(q.u>this.u0+1.6)this.go('a')}
    else if(this.ph=='c'){this.want=-1;this.tip=c.sw>-.8?'Wheel: full right':`${Math.max(0,Math.round(q.th*DEG))} of ${Math.round(this.th*DEG)} degrees`;if(q.th>=this.th-.05-c.v*.09)this.go('d');else if(this.turnIn(q,.02)&&q.th>.3)this.go('e');else if(q.u>this.u0+2)this.again('Come back beside the car first.');else if(q.u<this.u0-2.6&&q.th<.15)this.again('You went back without steering. Drive forward again.')}
    else if(this.ph=='d'){this.want=0;const m=(this.rf-q.rr-this.R*(1-Math.cos(q.th)))/Math.max(.2,Math.sin(q.th));this.tip=Math.abs(c.sw)>.25?'Wheel: straight':m>.05?`${(Math.max(0,m)*FT).toFixed(1)} ft more`:'Now left';if(this.turnIn(q,.02+c.v*.30*Math.sin(q.th)*1.6))this.go('e');else if(q.th<.2&&c.vx>.2)this.again('Drive out again and stop beside the car.')}
    else if(this.ph=='e'){this.want=1;this.tip=q.th<.06?'Straight':c.sw<.8?'Wheel: full left':`${Math.max(0,Math.round(q.th*DEG))} degrees left`;if(q.th<.05)this.go('f');else if(q.bg<.12&&still)this.go('f')}
    else if(this.ph=='f'){const e=(q.fg-q.bg)/2;this.tip=q.kerb>.312?`${Math.round(q.kerb*IN)} inches: too far from the curb`:q.kerb<-.02?'Tires on the curb':Math.abs(q.th)>=.075?'Make the car straight':e>.3?'Forward '+(e*FT).toFixed(1)+' ft':e<-.3?'Back '+(-e*FT).toFixed(1)+' ft':'Stop here';
      if(still&&this.t>2.2&&(q.kerb>.36||q.kerb<-.05||Math.abs(q.th)>.12)){this.bad=(this.bad||0)+dt;if(this.bad>2.4){this.bad=0;this.again(q.kerb>.36?`${Math.round(q.kerb*IN)} inches from the curb. That is too far. Everybody needs a second try.`:q.kerb<-.05?'Your tires are on the curb. Turn to the left a little earlier.':'The car is not straight yet.')}}else this.bad=0;if(q.u>this.u0-1)this.again('Good idea, try it once more.')}
    else if(this.ph=='g'){this.tip='Shift to P';if(c.gear=='P')return'parked';if(!this.ok(q)&&c.v>.3)this.go('f')}
    else if(this.ph=='h'){this.tip=q.fg<.7&&q.th<.1&&q.r>this.fl?'A little back first':'Look, then left';if(!this.sg&&q.r<this.fl-.1){this.sg=1;if(!g.sig.l&&g.now-g.sigLt>4)g.rules.fault('leave')}if(q.r<this.fl-c.hx+.1&&Math.abs(q.th)<.16&&q.u>1.5)return'left'}
    return null}
  /** the exercises of the Michigan driving skills test: no help, every touch and every correction is an error */
  exam(q,dt,still){const g=this.g,c=g.car,n=this.len/2,m=this.w/2,k=q.k;const fault=t=>{this.g.ptErr=(this.g.ptErr||0)+1;g.rules.cd[t]=0;g.rules.fault(t);g.count(`Errors: ${g.ptErr} of 6`)};
    const inS=k.every(p=>Math.abs(p[1])<m&&Math.abs(p[0])<n),hits=(this.test=='line'?k.some(p=>p[0]>n||Math.abs(p[1])>m):this.test=='y'?k.some(p=>p[0]<n&&(p[0]<-n||Math.abs(p[1])>m&&p[0]>-n&&Math.abs(p[1])<m+3)):k.some(p=>p[1]>-m&&(p[1]>m||Math.abs(p[0])>n&&Math.abs(p[0])<n+3)));
    if(hits&&!this.was&&this.t>.5)fault('bound');this.was=hits;
    if(this.test=='line'){const d=(n-Math.max(k[0][0],k[1][0]))*FT;if(c.vx<-.2&&!this.fw){this.fw=1;fault('repo')}if(still&&this.t>1.5&&q.u>-n+3){this.hold+=dt;if(this.hold>.9){if(d>2)fault('short');else if(d>0)g.good(`${Math.max(1,Math.round(d*12))} inches from the line.`);return'done'}}else this.hold=0;return null}
    if(c.vx<-.15){this.inR=1;this.fw=0}if(this.inR&&this.near(q)&&c.vx>.25&&!this.fw){this.fw=1;if(k.some(p=>this.test=='y'?p[0]<n:p[1]>-m))fault('repo');else this.inR=0}
    if(Math.hypot(q.u,q.r)>30){this.home();g.say('That was too far away. Start this exercise again.')}
    if(inS&&still&&c.gear=='P'){if(this.test=='y'&&q.bg*FT>2)fault('short');else g.good('Inside the lines.');return'done'}
    if(still&&c.gear=='P'&&!inS&&this.near(q)&&this.t>3&&!this.no){this.no=1;g.say('Not inside the lines yet. Shift to R or D and correct it. That is one error.')}if(c.gear!='P')this.no=0;return null}
  // ---------- the drawing: seen from above ----------
  draw(cv){const x=cv.getContext('2d'),d=Math.min(2,devicePixelRatio||1),bw=cv.clientWidth,bh=cv.clientHeight;if(!bw)return;if(cv.width!=(bw*d|0)){cv.width=bw*d;cv.height=bh*d}x.setTransform(d,0,0,d,0,0);const g=this.g,c=g.car,q=this.q||this.at(),wide=bw>bh,ch=wide?40:56,h=bh-ch;
    const lo=Math.min(-this.len/2-2.4,q.u-3.4),hi=Math.max(this.u0+c.hz+.9,Math.min(q.u+3.6,this.u0+c.hz+3.5)),span=Math.max(hi-lo,1),width=this.rc-this.r0+c.hx+2.6,k=wide?Math.min(bw/span,h/width):Math.min(h/span,bw/width);const L0=(lo+hi)/2,r0=this.rc+1.0-width/2;
    x.save();x.beginPath();x.rect(0,0,bw,h);x.clip();x.fillStyle='#3d4348';x.fillRect(0,0,bw,h);x.translate(bw/2,h/2);if(wide)x.rotate(Math.PI/2);x.scale(k,k);x.translate(-r0,L0);// now x = r, y = -u
    x.fillStyle='#b9bdb6';x.fillRect(this.rc,-60,9,120);x.fillStyle='#e9ebe6';x.fillRect(this.rc,-60,.18,120);x.fillStyle='#e0b22c';for(const s of[-.16,.16])x.fillRect(this.cl-.05+s,-60,.10,120);
    const f=this.rc-.1;x.strokeStyle='#dfe3df';x.lineWidth=.09;for(const u of[-this.len/2,this.len/2]){}
    // the target
    const box=(u,r,l,w,on)=>{x.save();x.translate(r,-u);x.strokeStyle=on?'#33e27d':'#58a9ff';x.fillStyle=on?'#33e27d30':'#58a9ff26';x.lineWidth=.10;x.setLineDash([.42,.26]);x.beginPath();x.roundRect(-w/2,-l/2,w,l,.3);x.fill();x.stroke();x.restore()};
    if(this.ph=='a')box(this.u0,this.r0,c.hz*2+.5,c.hx*2+.35,this.tip.startsWith('Good'));else if(this.ph!='h')box(0,this.rf,c.hz*2+.35,c.hx*2+.25,this.ok(q));
    const car=(u,r,th,o,col,me)=>{x.save();x.translate(r,-u);x.rotate(-th);const hx=o.hx,hz=o.hz;if(me){// wheels first, they show the steering
        x.fillStyle='#0c0e10';for(const s of[-1,1]){for(const[f_,st]of[[c.p.a,c.steer],[-c.p.b,0]]){x.save();x.translate(s*(hx-.10),-f_);x.rotate(-st);x.beginPath();x.roundRect(-.15,-.36,.30,.72,.08);x.fill();x.restore()}}}
      x.fillStyle='#0006';x.beginPath();x.roundRect(-hx+.08,-hz+.1,hx*2,hz*2,.5);x.fill();x.fillStyle=col;x.beginPath();x.moveTo(-hx*.72,-hz);x.quadraticCurveTo(0,-hz-.16,hx*.72,-hz);x.quadraticCurveTo(hx,-hz+.1,hx,-hz+.8);x.lineTo(hx*.97,hz-.5);x.quadraticCurveTo(hx*.95,hz,hx*.7,hz);x.lineTo(-hx*.7,hz);x.quadraticCurveTo(-hx*.95,hz,-hx*.97,hz-.5);x.lineTo(-hx,-hz+.8);x.quadraticCurveTo(-hx,-hz+.1,-hx*.72,-hz);x.fill();
      x.fillStyle='#10171d';x.beginPath();x.moveTo(-hx*.80,-hz*.36);x.quadraticCurveTo(0,-hz*.52,hx*.80,-hz*.36);x.lineTo(hx*.66,-hz*.06);x.lineTo(-hx*.66,-hz*.06);x.fill();x.beginPath();x.moveTo(-hx*.62,hz*.52);x.lineTo(hx*.62,hz*.52);x.lineTo(hx*.74,hz*.76);x.lineTo(-hx*.74,hz*.76);x.fill();x.fillStyle='#ffffff26';x.fillRect(-hx*.62,-hz*.04,hx*1.24,hz*.54);x.fillStyle='#d8261c';for(const s of[-1,1])x.fillRect(s*hx*.62-.2,hz-.13,.4,.12);x.restore()};
    car(this.len/2+this.front.hz,this.fr,0,this.front,this.front.c);car(-this.len/2-this.rear.hz,this.fr,0,this.rear,this.rear.c);
    // where the back goes with this wheel
    if(c.gear=='R'){x.lineWidth=.12;x.lineCap='round';for(const s of[-1,1]){x.beginPath();const P=this.path(s*c.hx,14,.42);P.forEach(([u,r],i)=>i?x.lineTo(r,-u):x.moveTo(r,-u));x.strokeStyle='#ffd23c';x.stroke()}}
    car(q.u,q.r,q.th,c,g.carCss(),1);
    // distances
    const tag=(u,r,t,ok)=>{x.save();x.translate(r,-u);if(wide)x.rotate(-Math.PI/2);x.scale(1/k,1/k);x.font='800 12px '+F;const w=x.measureText(t).width+10;x.fillStyle=ok?'#0b6b3a':'#0c1512';x.beginPath();x.roundRect(-w/2,-9,w,18,5);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,1);x.restore()};
    if(q.r>this.fl-.2&&Math.abs(q.th)<.6&&this.ph!='h'){tag(q.u-.2,this.rc+.55,Math.max(0,Math.round(q.kerb*IN))+' in',q.kerb<.312&&q.kerb>-.02);if(q.fg<3)tag(this.len/2-q.fg/2,q.r,(Math.max(0,q.fg)*FT).toFixed(1)+' ft',q.fg>.32);if(q.bg<3)tag(-this.len/2+q.bg/2,q.r,(Math.max(0,q.bg)*FT).toFixed(1)+' ft',q.bg>.32)}
    else if(this.ph=='a'&&Math.abs(q.u-this.u0)<4)tag(q.u,this.fl-.02,(Math.max(0,this.fl-q.r-c.hx)*FT).toFixed(1)+' ft',Math.abs(this.fl-q.r-c.hx-.76)<.4);
    x.restore();
    // steering: where it is, where it should be
    x.fillStyle='#0c1512';x.fillRect(0,h,bw,ch);const by=h+ch-(wide?11:16),m=wide?12:16,W=bw-m*2,X=s=>bw/2-s*W/2;x.fillStyle='#2a3a32';x.beginPath();x.roundRect(m,by-4,W,8,4);x.fill();x.fillStyle='#60766a';x.fillRect(bw/2-1,by-6,2,12);
    if(this.want!==null&&this.want!==undefined){const hit=this.want==0?Math.abs(c.sw)<.16:c.sw*this.want>.86;x.fillStyle=hit?'#33e27d':'#f6b50a';const a=X(this.want);x.beginPath();x.roundRect(clamp(a-17,m,bw-m-34),by-6,34,12,6);x.fill()}
    x.fillStyle='#fff';x.strokeStyle='#0c1512';x.lineWidth=2.5;x.beginPath();x.arc(clamp(X(c.sw),m+5,bw-m-5),by,7.5,0,7);x.fill();x.stroke();
    x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';let fs=wide?13:15.5;x.font=`800 ${fs}px `+F;const t=this.demo?'Watch':this.tip;while(x.measureText(t).width>bw-14&&fs>9)x.font=`800 ${--fs}px `+F;x.fillText(t,bw/2,h+(wide?13:17))}
  /** points the rear corner will pass, in the frame of the space */
  path(s,n,st){const c=this.g.car,q=this.at();return trail(c,s,n,st).map(([f,l])=>q.pt(f,-l))}
}
/** the way of a rear corner while backing with the wheel as it is now: [forward, left] in the frame of the car */
export function trail(c,s,n,st){const L=c.p.a+c.p.b,k=Math.tan(c.steer)/L,P=[];const by=-(c.hz-c.p.b);for(let i=0;i<=n;i++){const d=-i*st,th=k*d;const cx=Math.abs(k)<1e-4?d:Math.sin(th)/k,cl=Math.abs(k)<1e-4?0:(1-Math.cos(th))/k;P.push([-c.p.b+cx+Math.cos(th)*by-Math.sin(th)*(-s),cl+Math.sin(th)*by+Math.cos(th)*(-s)])}return P}
/** the same as coloured lines on the ground, for the backup camera and the view from outside */
export function guideLines(){const N=22,geo=new THREE.BufferGeometry(),p=new Float32Array((N+1)*2*3*2),col=new Float32Array((N+1)*2*3*2),I=[];for(let s=0;s<2;s++)for(let i=0;i<=N;i++)for(let k=0;k<2;k++){const v=(s*(N+1)+i)*2+k,d=i/N*4.4,C=d<.75?[1,.10,.05]:d<2.2?[1,.72,.05]:[.12,.85,.32];col.set(C,v*3);if(i<N&&k==0)I.push(v,v+1,v+2,v+1,v+3,v+2)}geo.setAttribute('position',new THREE.BufferAttribute(p,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.setIndex(I);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-10}));m.frustumCulled=false;m.renderOrder=3;m.visible=false;
  m.userData.set=(c,ps)=>{const sn=Math.sin(ps.a),cs=Math.cos(ps.a);for(const[q,s]of[[0,-1],[1,1]]){const A=trail(c,s*(c.hx-.02),N,4.4/N),B=trail(c,s*(c.hx-.11),N,4.4/N);for(let i=0;i<=N;i++)[A[i],B[i]].forEach(([f,l],k)=>{const x=ps.x+sn*f+cs*l,z=ps.z+cs*f-sn*l,v=(q*(N+1)+i)*2+k;p[v*3]=x;p[v*3+1]=H(x,z)+.04;p[v*3+2]=z})}geo.attributes.position.needsUpdate=true};return m}
