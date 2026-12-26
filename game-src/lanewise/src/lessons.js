// Fourteen lessons and a road test. Every step: what the instructor says, and how the game knows it is done.
import {dirs,edges,nodes,MPH,FT,H,route} from './net.js';
import {train} from './sim.js';
export const dir=(a,b,name)=>dirs.find(d=>d.from.id==a&&d.to.id==b&&(!name||d.e.name==name));
const chain=ids=>{const r=[];for(let i=0;i<ids.length-1;i++){const a=ids[i].split(':')[0],[b,n]=ids[i+1].split(':');r.push(dir(a,b,n))}return r};
// building blocks
const act=(say,test,o={})=>({say,test,...o});
const wait=t=>({test:(g,s)=>(s.t>t)});
const go=(ids,end,say,o={})=>({say,init(g){const r=chain(ids),D=r[r.length-1];g.guide.set(r,end<0?D.e.len+end:end)},test:g=>g.guide.done,drive:1,...o});
const box=(x,z,a,w,l,say,o={})=>({say,init(g){g.mark({x,z,a,w,l,back:o.back})},test(g,s,dt){const c=g.car,d=Math.hypot(c.x-x,c.z-z),da=Math.abs(Math.atan2(Math.sin(c.a-a),Math.cos(c.a-a))),e=o.any?Math.min(da,Math.PI-da):da;const fw=(c.x-x)*Math.sin(a)+(c.z-z)*Math.cos(a),sd=(c.x-x)*Math.cos(a)-(c.z-z)*Math.sin(a);const ok=Math.abs(fw)<(o.tl||(l-c.hz*2)/2+.35)&&Math.abs(sd)<(o.tw||(w-c.hx*2)/2+.12)&&e<(o.ta||.14);g.markOk(ok);s.h=ok&&c.v<.12?(s.h||0)+dt:0;return s.h>.5},end(g){g.mark(null);g.good(o.done||'Right in the box.')},...o});
const Y={x:393,z:140};// the practice lot
const stopped=g=>g.car.v<.1;
const SHOWN=new Set();// the demonstration comes once per visit, "start this again" goes straight to practice
/** an exercise between white lines and cones */
const yard=(g,o)=>{const n=o.len/2,m=o.w/2,q={hx:.9,hz:2.2,n:'',c:'#888'};g.park({...o,rc:m,fr:0,cl:-9,front:q,rear:q});g.mark(null);const p=g.pk,L=[],ln=(u0,r0,u1,r1)=>{const[x,z]=p.world((u0+u1)/2,(r0+r1)/2),along=Math.abs(u1-u0)>.01;L.push([x,z,along?.10:Math.abs(r1-r0)+.1,along?Math.abs(u1-u0):.10,o.a])};if(o.test!='p')ln(-n,-m,n,-m);ln(-n,m,n,m);ln(n,-m,n,m);if(o.test!='line')ln(-n,-m,-n,m);if(o.test=='y')L.splice(2,1);g.lines(L);
  g.cones.length=0;const c=(u,r)=>g.cone(...p.world(u,r)),e=.26;if(o.test=='line'){c(n+e,-m);c(n+e,m);c(-n,-m-e);c(-n,m+e);c(0,-m-e);c(0,m+e)}else{const k=o.test=='y'?[[n,-m-e],[n,m+e],[0,-m-e],[0,m+e],[-n-e,-m-e],[-n-e,m+e],[-n-e,0]]:[[n+e,-m],[n+e,m+e],[-n-e,-m],[-n-e,m+e],[0,m+e],[n+e,0],[-n-e,0]];k.forEach(q=>c(...q))}g.keys([]);g.count(`Errors: ${g.ptErr||0} of 6`)};
export const LESSONS=[
{id:'cabin',name:'Behind the wheel',sub:'Belt, start, gears, signals',time:'3 min',where:'lot',real:1,view:'in',start:g=>g.place(352,140,Math.PI/2),steps:[
 act('Welcome. I am Dana, your instructor. This car is automatic. First, your seat belt: in Michigan everybody in front must wear one. Press B.',g=>g.car.belt,{key:'belt'}),
 act('Now hold the brake pedal down with your right foot, and press the start button.',g=>g.car.on,{key:'start',also:'brake'}),
 act('Look at the letters P R N D. P is park, R is reverse, N is neutral, D is drive. A signal light tells others where you want to go. Switch on the left signal.',g=>g.sig.l,{key:'left'}),
 act('Good. Now the right signal.',g=>g.sig.r,{key:'right'}),
 act('Switch it off again. Then turn on your headlights.',g=>g.lightsOn&&!g.sig.r&&!g.sig.l,{key:'lights'}),
 act('Try the horn. Use it only to warn people of danger.',g=>g.horned,{key:'horn'}),
 act('Hold the brake and move the selector from P to D. The car will not leave park without the brake. That is a safety lock.',g=>g.car.gear=='D',{key:'gearD',also:'brake'}),
 act('Let the brake go slowly and do not touch the gas. The car creeps forward by itself. Feel that? Keep a foot ready on the brake.',(g,s)=>g.car.odo-(s.o??(s.o=g.car.odo))>9,{key:'none'}),
 act('Press the brake softly until the car stands still.',g=>stopped(g),{key:'brake'}),
 act('Keep your foot on the brake and move the selector to P. Always park before you get out.',g=>g.car.gear=='P'&&stopped(g),{key:'gearP',also:'brake'})]},
{id:'pedals',name:'Soft feet',sub:'Smooth gas and smooth stops',time:'3 min',where:'lot',start:g=>{g.place(352,150,Math.PI/2);g.ready()},steps:[
 act('Give a little gas. Think of an egg under your shoe. Bring the car to 10 miles per hour.',g=>g.car.v*MPH>9.5,{key:'gas'}),
 box(424,150,Math.PI/2,3.6,7,'Now stop inside the blue box. Brake early, then ease off a little just before the car stops. That takes away the jerk.',{done:'Smooth.'}),
 {say:'Turn the car around. Steer in a wide circle through the lot and come back.',init(g){g.mark({x:372,z:124,a:-Math.PI/2,w:5,l:8,pass:1})},test:g=>Math.hypot(g.car.x-372,g.car.z-124)<4.5,end:g=>g.mark(null)},
 {say:'Get ready for an emergency stop. Drive to 20 miles per hour toward the end of the lot.',init(g){g.mark(null);g.rules.quiet=true},test:g=>g.car.v*MPH>18.5,key:'gas'},
 {say:'Stop! Press the brake as hard as you can!',loud:1,test:(g,s)=>{s.m=Math.max(s.m||0,g.car.brk);return stopped(g)},end(g,s){g.rules.quiet=false;g.good(s.t<3.2?'Good reaction. The pedal shakes when the anti-lock brakes work. Keep pushing.':'Next time press harder at once.')},key:'brake'}]},
{id:'steer',name:'Hands on the wheel',sub:'Cones, curves, looking ahead',time:'3 min',where:'lot',start:g=>{g.place(349,101,Math.PI/2);g.ready();for(let i=0;i<6;i++)g.cone(364+i*13,101);for(let i=0;i<7;i++){const a=Math.PI/2-i/6*Math.PI;g.cone(424+Math.cos(a)*9-3,128+Math.sin(a)*-9)}},steps:[
 {say:'Drive in and out between the cones, slowly, about 8 miles per hour. Look at the gap you want, not at the cone.',init(g){g.gates=[0,1,2,3,4].map(i=>({x:370.5+i*13,z:101+(i%2?-1:1)*0,a:Math.PI/2,w:9}));g.gateI=0;g.side=[1,-1,1,-1,1]},test(g,s){const c=g.car;const i=g.gateI;if(i>4)return true;const cx=364+i*13;if(c.x>cx+.2){const d=(c.z-101);if(Math.abs(d)<7&&Math.sign(d)!=0){const sg=Math.sign(d);if(i==0||sg==-g.last)g.sound.tick(1);else g.say('Go to the other side of the next cone.');g.last=sg}g.gateI++}return false},end:g=>{g.good('Nice and calm.')}},
 {say:'Now turn left and circle around the back of the lot.',init(g){g.mark({x:404,z:160,a:-Math.PI/2,w:7,l:7,pass:1})},test:g=>Math.hypot(g.car.x-404,g.car.z-160)<5.5,end:g=>g.mark(null)},
 box(361.1,170,-Math.PI/2,4,8,'Finish in the blue box. Turn the wheel back straight early, so the car does not swing past.')]},
{id:'back',name:'Going backward',sub:'Reverse and park in a bay',time:'4 min',where:'lot',start:g=>{g.place(395,150,Math.PI/2);g.ready();g.fix('suv',400.65,87.5,Math.PI,'silver');g.fix('hatch',406.65,87.5,Math.PI,'blue')},steps:[
 {say:'Put the car in reverse. Hold the brake first. Then look over your right shoulder through the back window, not only at the screen.',test:g=>g.car.gear=='R',key:'gearR',also:'brake'},
 box(372,150,Math.PI/2,3.8,7.5,'Go back slowly into the blue box. Turn the wheel the way you want the back of the car to go.',{back:1,done:'Good control.'}),
 {say:'Now drive forward toward the empty bay between the two parked cars, on the far side. Stay wide, two car widths away from the bays.',init(g){g.mark({x:397,z:97.5,a:Math.PI/2,w:4.6,l:8,pass:1})},test:g=>Math.hypot(g.car.x-397,g.car.z-97.5)<5,end:g=>g.mark(null)},
 box(403.65,87.2,Math.PI,2.9,6,'Park nose first between the silver car and the blue car. If it is crooked, go back and try again. That is normal.',{tw:.55,tl:.9,ta:.16,done:'Parked. Both lines are free.'}),
 act('Selector to P. You are parked.',g=>g.car.gear=='P',{key:'gearP',also:'brake'})]},
{id:'first',name:'First street',sub:'Right turns, left turns, signals',time:'5 min',where:'town',traffic:4,start:g=>{g.place(366,138.3,-Math.PI/2);g.ready();g.rules.quiet=false},steps:[
 go(['D','E5','E4','R4'],-40,'We leave the lot and take Elm Street. The speed limit is 25. Follow the blue line. Signal about 100 feet before every turn.'),
 go(['E4','R4','R2:Oak Dr'],-60,'This is Orchard Avenue. Next we turn right onto Oak Drive. Slow down before the turn, not in it.'),
 go(['R4','R2:Oak Dr','E2','E3'],60,'At the end of Oak Drive there is a stop sign. Stop behind the white line, look left, right, left, then turn right. At the four-way stop turn right again.'),
 go(['E2','E3','E4','E5'],70,'Straight ahead now. Keep the car in the middle of your lane. Look far down the street.',{after:g=>g.good('That was your first trip through town.')})]},
{id:'stops',name:'Four-way stops',sub:'Who goes first?',time:'5 min',where:'town',traffic:14,start:g=>{g.on('E5','E4',30);g.ready()},steps:[
 go(['E5','E4','M4'],50,'At a four-way stop, everybody stops. The first car to stop goes first. If two stop together, the car on the right goes first. Turn right at the stop sign.'),
 go(['E4','M4','N4','N3'],50,'Go straight through the light when it is green. At the next stop sign turn left. Wait until it is your turn.'),
 go(['N4','N3','N2','M2'],50,'Straight at the light, then left at the stop sign.'),
 go(['N2','M2','E2','E3'],70,'One more. At Elm Street turn left. Remember: full stop, count one.')]},
{id:'lights',name:'Traffic lights',sub:'Left on green, right on red',time:'6 min',where:'town',traffic:16,start:g=>{g.on('M1','M2',26,1);g.ready()},steps:[
 go(['M1','M2','M3'],90,'Main Street has two lanes in each direction. Keep right unless you pass or turn left. Yellow means the light is about to turn red: stop if you can do it safely.'),
 go(['M2','M3','M4','N4'],45,'At Orchard Avenue turn left. Move to the left lane first: mirror, signal, shoulder check. Green does not mean go for you alone. Cars that come straight at you go first.'),
 go(['M4','N4','N3','M3'],50,'Turn left at the stop sign, then left again at the light onto Depot Avenue.'),
 go(['N3','M3','M2','E2'],40,'Now turn right onto Main Street. If the light is red you may turn right after a full stop, when the road is clear and no sign forbids it. After that turn left onto Center Avenue. One more Michigan rule: a left turn on red is allowed onto a one-way road, after a full stop.')]},
{id:'people',name:'People first',sub:'School zone, crosswalks, school bus',time:'5 min',where:'town',traffic:6,start(g){g.on('N1','M1',24);g.ready();const P=g.people;P.clear();
   P.add([[-271,123.6],[-289,123.6]],{wait:.1,when:p=>p.z>70&&p.z<112&&Math.abs(p.x+280)<8});P.add([[-270,125],[-289.5,124.8]],{wait:.1,i:3,when:p=>p.z>70&&p.z<112&&Math.abs(p.x+280)<8});P.add([[-271.5,60],[-271.5,20]],{loop:6});P.add([[-288.4,30],[-288.4,95]],{loop:5,i:4});
   P.add([[-149,131],[-149,149.5]],{wait:.1,i:1,near:1,when:p=>Math.abs(p.z-140)<8&&p.x>-205&&p.x<-160});P.add([[-117,133],[-60,133]],{loop:9,i:2});P.add([[-40,297.4],[40,297.4]],{loop:4,i:5});g.putBus(18,288.2,-Math.PI/2)},steps:[
 go(['N1','M1','E1'],100,'This is School Street. The school zone limit is 25. Michigan never sets it lower than that. Children do not always look, so you look for them. Somebody may want to cross at the end.'),
 {say:'Wait for people in the crosswalk until they are all the way across. Then turn left onto Elm Street.',init(g){const r=chain(['M1','E1','E2']);g.guide.set(r,60)},test:g=>g.guide.done,drive:1},
 go(['E1','E2','R2'],80,'Turn right at the four-way stop. Look for people on both sides before you move.'),
 {say:'Turn left onto Oak Drive. If you see a school bus with flashing red lights: stop at least 20 feet away, on both sides of the road, and wait until the lights go off.',init(g){const r=chain(['E2','R2','R4:Oak Dr']);g.guide.set(r,232)},test:g=>g.guide.done,drive:1}]},
{id:'parallel',name:'Parallel parking',sub:'Watch it, then do it step by step',time:'7 min',where:'town',traffic:3,start(g){const D=dir('E2','E3'),B=g.world.bays.filter(b=>b.par&&b.e.a.id=='E2'&&b.sd>0),A=B[6],C=B[10],Z=145.02,me=g.SV.col,pick=(...k)=>k.find(q=>q!=me);const f1=pick('white','blue'),r1=pick('grey','silver'),f2=pick(...['blue','navy'].filter(k=>k!=f1)),HX={sedan:[.94,2.31],suv:[.97,2.33],hatch:[.91,2.08]},css={white:'#eef0ee',blue:'#2a55a8',navy:'#27365f',grey:'#6c7074',silver:'#b4b8bc'};
   const car=(k,x,c)=>{g.fix(k,x,Z,A.a,c);return{n:c,c:css[c],hx:HX[k][0],hz:HX[k][1]}},gap=(b,len,ka,ca,kb,cb)=>({x:b.x,z:Z,a:b.a,len,rc:146.1-Z,fr:0,cl:140-Z,front:car(ka,b.x+len/2+HX[ka][1],ca),rear:car(kb,b.x-len/2-HX[kb][1],cb)});
   g.ps=[gap(A,8.1,'suv',f1,'sedan',r1),gap(C,7.1,'hatch',f2,'sedan',pick('silver','grey'))];for(const x of[A.x-19.6,A.x+17,C.x+16.5])g.fix(x>C.x?'suv':'hatch',x,Z,A.a,pick('silver','navy'));
   g.traffic.ban=D;g.on('E2','E3',34);g.ready();const o=g.ps[0];o.us=g.car.x-o.x;o.rs=g.car.z-o.z;o.front.u=0},steps:[
 {init(g){g.park(g.ps[0]);SHOWN.has('p')?g.pk.start():(SHOWN.add('p'),g.pk.show())},test:(g,s,dt)=>g.pk.step(dt)=='parked'},
 {init(g){g.pk.go('h')},test:(g,s,dt)=>g.pk.step(dt)=='left',end:g=>g.good('That is how you leave a space.')},
 {init(g){const o=g.ps[1];o.us=-17;o.rs=141.75-o.z;g.park(o);g.pk.alone()},test:(g,s,dt)=>g.pk.step(dt)=='parked',end:g=>g.good('You can park anywhere now.')}]},
{id:'skills',name:'Skills test yard',sub:'Stop line, Y turn, parking between cones',time:'5 min',where:'lot',start(g){g.ptErr=0;g.place(352,118,Math.PI/2);g.ready()},steps:[
 {say:'The Michigan driving skills test begins with three exercises in a lot. Six errors or fewer, or the test ends. One: drive forward and stop with your bumper within two feet of the line. Do not touch it.',init(g){yard(g,{test:'line',x:392,z:118,a:Math.PI/2,len:16,w:3.66});g.pk.us=-40;g.pk.rs=0},test:(g,s,dt)=>g.pk.step(dt)=='done'},
 {say:'Two: the Y turn. Drive past the opening on your left. Then back in to the left. Stop with your back bumper within two feet of the last line, inside the lines, and shift to P.',init(g){yard(g,{test:'y',x:398,z:160,a:Math.PI,len:7.4,w:3.66});const p=g.pk;p.us=8.4;p.rs=11;g.place(...p.world(8.4,11),Math.PI*1.5);g.ready();g.fresh();p.home=()=>{g.place(...p.world(8.4,11),Math.PI*1.5);g.ready();g.fresh()}},test:(g,s,dt)=>g.pk.step(dt)=='done'},
 {say:'Three: parallel parking on the right side. The space is as long as your car plus six feet, so pull a little farther forward than on the street. Stay inside all lines and shift to P. You may use the backup camera.',init(g){const c=g.car;yard(g,{test:'p',x:392,z:132,a:Math.PI/2,len:c.hz*2+1.83,w:2.75});const p=g.pk;p.us=-14;p.rs=-(2.75/2+c.hx+.76);p.home()},test:(g,s,dt)=>g.pk.step(dt)=='done',end(g){g.lines(null);if(g.ptErr>6)g.rules.crit++;g.good(g.ptErr>6?`${g.ptErr} errors. Six are allowed.`:g.ptErr?`Passed with ${g.ptErr} ${g.ptErr==1?'error':'errors'}.`:'Passed without an error.')}}]},
{id:'mleft',name:'The Michigan left',sub:'Boulevard, turnaround, left on red',time:'5 min',where:'town',traffic:12,start:g=>{g.on('E5','B2',250);g.ready()},steps:[
 {say:'We drive south on Mill Street to Lakeland Boulevard. A boulevard is two one-way roads with grass between them. We want to go left, to the east, but the signs do not allow a left turn here.',init(g){g.guide.set(chain(['E5','B2']),395)},test:g=>g.guide.done,drive:1},
 {say:'So we make a Michigan left. Stop at the sign, turn right, then move to the left lane: mirror, signal, shoulder check.',init(g){g.guide.set(chain(['E5','B2','B3']),70)},test:g=>g.guide.done,drive:1},
 {say:'Signal left and drive into the turnaround. Stop at the end and look right for traffic. When the road is clear, turn left. Now you go east.',init(g){g.guide.set(chain(['B2','B3','B1','B4']),70)},test:g=>g.guide.done,drive:1,end:g=>g.good('That was your first Michigan left.')},
 {say:'Now from the boulevard to a street on the left side. You cannot turn left at Mill Street, so drive past it. Stay in the left lane and take the next turnaround.',init(g){g.guide.set(chain(['B1','B4','B5:Turnaround','B2']),60)},test:g=>g.guide.done,drive:1},
 {say:'You are going west again. Move to the right lane, signal, and turn right onto Mill Street. Pass the street, turn around, turn right: that is how Michigan turns left.',init(g){g.guide.set(chain(['B5','B2','E5']),60)},test:g=>g.guide.done,drive:1,end:g=>g.good('Three easy turns instead of one dangerous one.')}]},
{id:'country',name:'Country road',sub:'55 mph, curves, railway crossing',time:'6 min',where:'country',traffic:12,start:g=>{g.on('M5','X',1250);g.ready();g.car.vx=18;g.car.gi=4;train.next=9999},steps:[
 go(['M5','X'],1650,'County Road 12. The limit on a Michigan county road is 55 unless a sign says something else. Hold a steady speed and keep three seconds behind the car ahead. Double yellow line means no passing.'),
 go(['M5','X'],2010,'A curve is coming. Yellow signs warn you early. Slow down before the curve, then hold the speed through it.'),
 {say:'A round yellow sign with R R: railway ahead. When the red lights flash and the gates come down, stop at least 15 feet before the tracks and wait.',init(g){g.guide.set(chain(['M5','X']),2420);train.next=9999;g.trainAt=2015},test(g){const b=g.rules.at;if(g.trainAt&&b&&b.s>g.trainAt){train.next=-1;g.trainAt=0}return g.guide.done},end:g=>g.good('Never race a train.'),drive:1}]},
{id:'interstate',name:'Interstate',sub:'Merge, change lanes, exit',time:'5 min',where:'interstate',traffic:18,start:g=>{g.on('J','W',150);g.ready();g.car.vx=11;g.car.gi=2},steps:[
 {say:'We take Interstate 48 East. The ramp is there to build up speed. Look over your left shoulder for a gap.',init(g){g.guide.set(chain(['J','W','HA','HB']),40)},test:g=>g.guide.done,drive:1},
 {say:'Good. You are on the interstate. In Michigan the limit is 70 and the minimum is 55. Now change to the middle lane: mirror, signal, shoulder check, move.',init(g){g.guide.set(chain(['HA','HB']),1000)},test:g=>g.rules.li==1,key:'left',drive:1},
 {say:'Now go back to the right lane. The left lanes are for passing.',test:g=>g.rules.li==2,key:'right',drive:1},
 {say:'Exit 9 is ours. Signal, move into the exit lane, and slow down only after you have left the interstate.',init(g){g.guide.set(chain(['HA','HB','X']),440)},test:g=>g.guide.done,drive:1},
 {say:'Stop at the end of the ramp. You came down from 70, so 25 feels very slow now. Trust the speedometer, not the feeling.',init(g){g.guide.set(chain(['HB','X']),462)},test:g=>stopped(g)&&g.rules.front<8&&g.rules.front>-1.2,end:g=>g.good('That was a clean exit.'),key:'brake'}]},
{id:'storm',name:'Rain at night',sub:'Lights, distance, soft hands',time:'5 min',where:'town',traffic:10,hour:'night',sky:'rain',start:g=>{g.on('M4','M3',30,1);g.ready();g.lightsOn=false},steps:[
 act('It is dark and it rains. Turn on your headlights before you move. Michigan law wants them on from half an hour after sunset, and any time you cannot see clearly.',g=>g.lightsOn,{key:'lights'}),
 go(['M4','M3','M2','M1','J'],140,'A wet road needs about twice the distance to stop. Leave more space, brake earlier, and steer softly.'),
 go(['M1','J'],760,'River Road has bends and no street lamps. Drive only as fast as you can see. If you cannot stop inside your light, you are too fast.',{slow:1}),
 go(['M1','J','N3'],110,'At the stop sign turn right, back to town. If the car ever slides, look where you want to go and steer there gently. No hard brake.')]}];
export const TEST={id:'test',name:'Road test',sub:'Everything together',time:'8 min',where:'town',traffic:14,test:1,start:g=>{g.place(366,138.3,-Math.PI/2);g.rules.reset()},steps:[
 act('This is your road test. I only give directions now. You need 75 points, and no dangerous mistake. Get the car ready.',g=>g.car.belt&&g.car.on&&g.car.gear=='D',{key:'belt'}),
 go(['D','E5','M5','M4'],60,'Leave the lot. Turn right, then left onto Main Street.'),
 go(['M5','M4','M3','N3'],50,'Turn right onto Depot Avenue at the second light.'),
 go(['M3','N3','N2','M2'],50,'Turn left at the light, then left again at the stop sign.'),
 go(['N2','M2','E2','R2'],60,'Go straight, then straight again at the four-way stop.'),
 go(['E2','R2','R4:Oak Dr','E4'],60,'Turn left onto Oak Drive, then left onto Orchard Avenue.'),
 {say:'Turn right onto Elm Street and drive back to the practice lot.',init(g){g.guide.set(chain(['R4','E4','E5','D']),52)},test:g=>g.guide.done,drive:1},
 box(354.35,192.2,0,2.95,6.4,'Last task. Park in the marked bay, nose first, and shift to P.',{tw:.62,tl:1.1,ta:.2,done:'Parked.'}),
 act('Shift to P.',g=>g.car.gear=='P',{key:'gearP',also:'brake'})]};
export const PLACES=[['Practice lot','E5','D',45],['Market','N3','N4',74],['School','N1','M1',110],['Gas station','M5','X',36],['Willow Loop','R2','R4:Willow Loop',260],['Farms, County Rd 12','M5','X',1200],['Exit 9','HB','X',440],['Lakeland Blvd','B1','B4',40],['River Road','M1','J',620],['Town center','M2','M3',70]];
