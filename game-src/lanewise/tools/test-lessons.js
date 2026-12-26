()=>{const L=LW,light=L.light,legOf=L.legOf;window.runLesson=(id,maxT)=>{const les=id=='test'?L.TEST:L.LESSONS.find(l=>l.id==id);L.begin(les);const c=L.car,R=L.rules;let T=0,log=[],stp=-1,wait=0,ok=null,bt=0,sigK=null;const of=L.onFault;L.onFault=(k,f,x)=>{log.push((k=='crash'?'['+L.lastHit+'] ':'')+T.toFixed(0)+'s '+k+(x?' '+x:'')+' @'+(c.x|0)+','+(c.z|0)+' st'+L.si);};
 const K=L.K;K.gas=K.brk=K.l=K.r=0;const sig=k=>{const S=L.sig;if(k&&!S[k]){S[k]=true;S[k=='l'?'r':'l']=false;L.sigT=L.now}if(!k){S.l=S.r=false}};
 L.auto=g=>{const s=L.stp,gd=L.guide;if(!s)return;let vt=0;L.autoS=0;if(L.si!=stp){stp=L.si;bt=0}bt+=1/60;const sk=s.key,r=gd.r;
  if(!r||!s.drive){// key steps
    if(!s.drive){if(sk=='belt'&&!c.belt)c.belt=true;if(!c.on){c.on=true;c.rpm=900}if(id=='test'&&L.si==0){c.gear='D'}if(sk=='lights')L.lightsOn=true;if(sk=='left'&&!r)sig('l');if(sk=='right'&&!r)sig('r');if(sk&&sk.startsWith('gear')){K.brk=c.v<.3?1:1;K.gas=0;if(c.v<.2)c.gear=sk[4];return}}}
  if(id=='storm')L.lightsOn=true;
  if(L.mk){// go to a box
    const m=L.mk;ok='box';c.x=m.x;c.z=m.z;c.a=m.a;c.vx=c.vl=c.r=0;K.gas=0;K.brk=1;return}
  if(!r&&R.D&&!s.drive&&(id=='interstate')){}
  const P=gd.line(70);if(sk=='brake'&&!s.drive){K.gas=0;K.brk=1;}
  let tgt=null;const la=3.4+c.v*.62;let q=[c.x,c.z],acc=0;for(const p of P){acc+=Math.hypot(p[0]-q[0],p[1]-q[1]);q=p;if((p[0]-c.x)*Math.sin(c.a)+(p[1]-c.z)*Math.cos(c.a)>1&&Math.hypot(p[0]-c.x,p[1]-c.z)>=la){tgt=p;break}}if(!tgt&&P.length)tgt=P[P.length-1];
  const lim=(R.lim||25)/2.237;vt=lim*.94;
  if(tgt){const dx=tgt[0]-c.x,dz=tgt[1]-c.z,f=dx*Math.sin(c.a)+dz*Math.cos(c.a),l=dx*Math.cos(c.a)-dz*Math.sin(c.a),d2=f*f+l*l;const k=2*l/d2;L.autoS=Math.atan(2.88*k)}
  // bend ahead
  for(let i=2;i<P.length-3;i++){const a=P[i-2],b=P[i],e=P[i+2],x1=b[0]-a[0],z1=b[1]-a[1],x2=e[0]-b[0],z2=e[1]-b[1],l1=Math.hypot(x1,z1),l2=Math.hypot(x2,z2);const cr=Math.abs((x1*z2-z1*x2)/(l1*l2)),k=cr/((l1+l2)/2),d=Math.hypot(b[0]-c.x,b[1]-c.z);if(k>.004){const q=Math.sqrt(2.4/k+2*1.6*Math.max(0,d-3));if(q<vt){vt=q;window.why=[k.toFixed(3),d.toFixed(0),b.map(v=>v.toFixed(1)).join('/'),i,P.length].join(' ')}}}
  const n=gd.next;if(n&&n.d<50&&n.t)sig(n.t<0?'l':'r');
  // lane changes
  {const D=R.D;if(D&&D.n>1&&R.li>=0&&r){const j=r.indexOf(D);const a=r[j+1]&&D.next.find(q=>q.to===r[j+1]);if(a){let w=a.L[0].i;for(const q of a.L)if(Math.abs(q.i-R.li)<Math.abs(w-R.li))w=q.i;if(w!=R.li&&gd.remOf(D)<130)sig(w<R.li?'l':'r')}}}
  const D=R.D,A=D&&legOf(D);if(D&&A&&A.stops&&!R.box&&R.front<60&&R.front>-1){const N=D.to;let st=false;if(N.ctl=='light'){const s=light(N,A);st=s=='r'||(s=='y'&&R.front>12);const nx=r&&r[r.indexOf(D)+1],tn=nx&&D.next.find(q=>q.to===nx);if(!st&&tn&&tn.t<0&&R.front<8){const op=N.legs.find(k=>k!==A&&k.dx*A.dx+k.dz*A.dz<-.7);if(op&&L.traffic.coming(N,op,6,null,null))st=true}}else{if(L.stk!==D){L.stk=D;wait=0}if(wait<1.2)st=true;if(R.front<3&&c.v<.12)wait+=1/60;if(wait>0&&wait<1.2)vt=0;if(wait>=1.2&&wait<25&&R.front<3){for(const k of N.legs)if((!k.stops)&&L.traffic.coming(N,k,6.5,null,null))st=true;if(L.traffic.inBox(N,null,null))st=true;if(st)wait+=1/60}}if(st||(wait>0&&wait<1.2))vt=Math.min(vt,R.front<2.2?0:Math.sqrt(2*1.7*Math.max(0,R.front-1.2)))}else if(!A||!A.stops||R.box)L.stk=null;
  const ld=R.lead(60);if(ld){const gap=ld.f-c.hz-ld.c.hz-3;vt=Math.min(vt,Math.max(0,ld.c.v+(gap-c.v*1.4)*.5))}for(const h of L.people.list){const rx=h.x-c.x,rz=h.z-c.z,f=rx*Math.sin(c.a)+rz*Math.cos(c.a),l=rx*Math.cos(c.a)-rz*Math.sin(c.a);if(f>0&&f<25&&Math.abs(l)<4.6&&(h.road||h.o.near&&0))vt=Math.min(vt,Math.max(0,Math.sqrt(3*Math.max(0,f-6)))*(f<7?0:1))}
  if(L.bus&&L.bus.red){const B=L.bus,d=Math.hypot(B.x-c.x,B.z-c.z);if(d<40)vt=Math.min(vt,d<17?0:Math.sqrt(4*(d-16)))}
  if(L.train.on)for(const x of[0,2260]){const u=Math.abs(-420-c.z)-9;if(Math.abs(c.x-x)<7&&(-420-c.z)*Math.cos(c.a)>0)vt=Math.min(vt,Math.sqrt(4*Math.max(0,u)))}
  if(sk=='brake'&&!s.drive)vt=0;if(id=='interstate'&&stp==4)vt=R.front<1.2?0:Math.sqrt(4*Math.max(0,R.front-.6));
  const e=vt-c.v;L.K.gas=e>.25?1:0;K.brk=e<-.5&&(e<-2.5||((bt*60|0)%3==0))?1:0;if(vt<.05){K.brk=c.v>4?((bt*60|0)%2?1:0):1;K.gas=0}
  if(id=='interstate'&&(stp==1||stp==2)){/* change lanes by hand */const want=stp==1?1:2;sig(want<R.li?'l':'r');const q=R.at;if(q&&q.e.k=='hwy'){const off=(want-1)*3.66-q.lat;L.autoS=Math.max(-.05,Math.min(.05,-off*.012-(c.a-Math.PI/2)*.6))}vt=28}};
 let last=0;while(T<maxT&&L.mode=='drive'){L.tick(1/60);T+=1/60;if(window.TR&&(T*2|0)!=last){last=T*2|0;if(L.si>=TR[0]&&L.si<=TR[1])window.trc.push([T.toFixed(0),L.si,c.x.toFixed(0),c.z.toFixed(1),c.v.toFixed(1),R.li,R.D&&R.D.from.id+">"+R.D.to.id+R.D.e.k,R.at&&R.at.e.k+R.at.lat.toFixed(1),R.box?"box":"",L.autoS.toFixed(2),L.guide.next&&L.guide.next.d.toFixed(0)].join(" "))}}
 L.auto=null;L.onFault=of;K.gas=K.brk=0;return JSON.stringify({id,mode:L.mode,step:L.si+'/'+les.steps.length,T:T|0,score:R.score,log,pos:[c.x|0,c.z|0],D:R.D&&(R.D.from.id+'>'+R.D.to.id),v:c.v.toFixed(1),fr:R.front&&R.front.toFixed(1)})};return 1}
