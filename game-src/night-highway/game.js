import{build}from'./scene.js';
(function(){'use strict';
var $=function(i){return document.getElementById(i)},cv=$('c'),ctx=cv.getContext('2d');
var segLen=200,roadW=2000,camH=1000,rumbleLen=3,drawDist=170,fov=100,camDepth=1/Math.tan(fov/2*Math.PI/180),N=2400,trackLen=N*segLen;
var step=1/60,maxSpeed=segLen/step,accel=maxSpeed/5,breaking=-maxSpeed,decel=-maxSpeed/5,offDecel=-maxSpeed/2,offLimit=maxSpeed/4,centrifugal=.22;
var segs=[],W=800,H=450,dpr=1;
var P={x:0,pos:0,speed:0,steer:0,lives:3,inv:0,shake:0,boost:0,nitro:1,combo:0,comboT:0,dist:0,score:0,near:0,top:.62,t:0};
var G={state:'menu',best:0,snd:true,sky:0,keys:{},touchL:false,touchR:false,nitroBtn:false,laneSpd:[.25,.32,.4,.29],cars:[],msg:null,msgT:0,spawnZ:0};
try{G.best=+localStorage.getItem('nh_best')||0;G.snd=localStorage.getItem('nh_snd')!=='0'}catch(e){}
var coarse=matchMedia('(pointer:coarse)').matches;if(coarse){$('how1').style.display='none';$('how2').style.display=''}
// ---- audio
var AC,eng,engG;function audioStart(){try{if(AC)return;AC=new (window.AudioContext||window.webkitAudioContext)();eng=AC.createOscillator();engG=AC.createGain();eng.type='sawtooth';eng.frequency.value=60;engG.gain.value=0;var f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=380;eng.connect(f);f.connect(engG);engG.connect(AC.destination);eng.start()}catch(e){}}
function beep(f,d,t,v,slide){if(!G.snd||!AC)return;try{var o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';var n=AC.currentTime;o.frequency.setValueAtTime(f,n);if(slide)o.frequency.exponentialRampToValueAtTime(slide,n+d);g.gain.setValueAtTime(v||.06,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
function engine(){if(!AC||!eng)return;var run=G.state==='play'&&G.snd;engG.gain.value=run?.035:0;eng.frequency.value=55+P.speed/maxSpeed*150+(P.boost>0?40:0)}
// ---- track
function lastY(){return segs.length?segs[segs.length-1].p2.world.y:0}
function yAt(i){var t=i/N*Math.PI*2;return 520*Math.sin(t*3)+260*Math.sin(t*7+1.2)}
function curveAt(i){var t=i/N*Math.PI*2,c=3.4*Math.sin(t*3+.4)+2.1*Math.sin(t*8+2);var a=Math.abs(c);if(a<1.3)return 0;return Math.sign(c)*(a-1.3)}
function buildTrack(){
  segs=[];
  for(var i=0;i<N;i++){
    segs.push({index:i,p1:{world:{y:yAt(i),z:i*segLen},camera:{},screen:{}},p2:{world:{y:yAt(i+1),z:(i+1)*segLen},camera:{},screen:{}},curve:curveAt(i),cars:[],
      dark:Math.floor(i/rumbleLen)%2,lane:Math.floor(i/6)%2===0,sprites:[]});
  }
  // roadside lamps
  for(var j=0;j<N;j+=14){segs[j].sprites.push({side:-1.42});segs[j].sprites.push({side:1.42})}
  for(var t=1;t<N;t+=2){var hh=hash(t);if(hh<.7){var sd=hash(t+5)<.5?-1:1;segs[t].sprites.push({side:sd*(1.65+hash(t+9)*2.6),tree:hash(t+13)<.6?0:1,s:.7+hash(t+17)*.7})}}
}
function seg(z){return segs[((Math.floor(z/segLen)%N)+N)%N]}
function interp(a,b,p){return a+(b-a)*p}
function pct(z,len){return (z%len)/len}
// ---- game flow
function reset(){
  P.x=0;P.pos=0;P.speed=maxSpeed*.35;P.steer=0;P.lives=3;P.inv=0;P.shake=0;P.boost=0;P.nitro=1;P.combo=0;P.comboT=0;P.dist=0;P.score=0;P.near=0;P.t=0;
  G.cars.forEach(function(c){var s=c.seg;var i=s.cars.indexOf(c);if(i>-1)s.cars.splice(i,1)});G.cars=[];G.spawnZ=800;for(var q0=60;q0<470;q0+=34){G.far=q0;if(Math.random()<.62)spawn()}G.far=470;G.msg=null;
  G.laneSpd=[.22,.3,.38,.27].sort(function(){return Math.random()-.5});
}
function start(){if(!V)return;G.rv=0;if(window.DWReward)DWReward.clear();audioStart();if(AC&&AC.state==='suspended')AC.resume();reset();G.state='play';$('ovStart').classList.remove('on');$('ovEnd').classList.remove('on')}
function over(){G.state='over';beep(120,.5,'sawtooth',.08,40);if(P.score>G.best){G.best=Math.floor(P.score);try{localStorage.setItem('nh_best',G.best)}catch(e){}}
  $('fs').textContent=Math.floor(P.score).toLocaleString();$('fp').textContent=(P.dist/1000).toFixed(1)+' km  ·  '+P.near+' near misses'+(Math.floor(P.score)>=G.best&&P.score>0?'  ·  New best!':'  ·  Best '+G.best.toLocaleString());
  setTimeout(function(){if(G.state!=='over')return;$('ovEnd').classList.add('on');if(!G.rv&&window.DWReward)DWReward.offer({at:$('bAgain'),label:'Get 1 more life',note:'Watch a short video ad to continue this run. One time per game.',give:function(){if(G.state!=='over')return;G.rv=1;P.lives=1;P.inv=3;P.shake=0;P.x=0;P.speed=0;P.nitro=1;P.combo=0;G.keys={};G.touchL=G.touchR=G.nitroBtn=false;for(var i=G.cars.length-1;i>=0;i--){var c=G.cars[i],d=c.z-P.pos;if(d<segLen*70){var k=c.seg.cars.indexOf(c);if(k>-1)c.seg.cars.splice(k,1);G.cars.splice(i,1)}}G.state='play';$('ovEnd').classList.remove('on');say('Back on the road!')}})},700)}
function say(t){G.msg=t;G.msgT=1.2}

function spawn(){
  var lane=Math.floor(Math.random()*4),off=-.75+lane*.5,z=P.pos+segLen*(G.far||470);
  // keep spacing in same lane
  for(var i=0;i<G.cars.length;i++){var c=G.cars[i];if(c.lane===lane&&Math.abs(c.z-z)<segLen*14)return}
  var r0=Math.random(),kind=r0<.58?0:r0<.84?1:2,c={lane:lane,offset:off,z:z,speed:maxSpeed*G.laneSpd[lane]*(kind===2?.85:1)*(0.9+Math.random()*.2),color:kind===2?TRUCKC[Math.floor(Math.random()*TRUCKC.length)]:BODY[Math.floor(Math.random()*BODY.length)],w:[.34,.38,.44][kind],passed:false,kind:kind};
  c.seg=seg(z);c.seg.cars.push(c);G.cars.push(c);
}
function updCars(dt){
  var density=Math.min(.55,.22+P.dist/90000);
  if(G.state==='play'&&Math.random()<density*dt*7)spawn();
  for(var i=G.cars.length-1;i>=0;i--){var c=G.cars[i],sp=c.speed,gz=P.pos+segLen*10-c.z,mn=(c.kind===2?17.5:14)*segLen;
    // whoever is behind you in your lane brakes and keeps a distance instead of driving through you
    if(gz>0&&gz<mn+segLen*26&&Math.abs(P.x-c.offset)<(c.w+.28)/2+.05){sp=Math.min(sp,gz<mn?P.speed*.86:P.speed+Math.max(0,(gz-mn)/segLen/26)*maxSpeed*.3)}
    c.v=(c.v==null?sp:c.v+Math.max(-maxSpeed*dt*1.4,Math.min(maxSpeed*dt*.25,sp-c.v)));c.z=(c.z+dt*c.v);var s=seg(c.z);
    if(s!==c.seg){var k=c.seg.cars.indexOf(c);if(k>-1)c.seg.cars.splice(k,1);s.cars.push(c);c.seg=s}
    if(c.z<P.pos-segLen*6||c.z>P.pos+segLen*600){var k2=c.seg.cars.indexOf(c);if(k2>-1)c.seg.cars.splice(k2,1);G.cars.splice(i,1)}}
}
function overlap(x1,w1,x2,w2){var h=w1/2,h2=w2/2;return !((x1+h)<(x2-h2)||(x1-h)>(x2+h2))}
function update(dt){
  G.sky+=0;
  if(G.state!=='play'&&G.state!=='over'){P.pos=(P.pos+dt*maxSpeed*.2)%trackLen;return}
  var k=G.keys,left=k.ArrowLeft||k.a||k.A||G.touchL,right=k.ArrowRight||k.d||k.D||G.touchR,brake=k.ArrowDown||k.s||k.S,nit=k[' ']||G.nitroBtn;
  var s=seg(P.pos+segLen*10),sp=P.speed/maxSpeed;
  if(G.state==='over'){P.speed=Math.max(0,P.speed+decel*2*dt);P.pos+=dt*P.speed;if(P.pos>=trackLen){P.pos-=trackLen;G.cars.forEach(function(c){c.z-=trackLen})}updCars(dt);engine();return}
  P.t+=dt;
  var top=P.top+Math.min(.3,P.dist/160000);
  P.pos=(P.pos+dt*P.speed);if(P.pos>=trackLen){P.pos-=trackLen;G.cars.forEach(function(c){c.z-=trackLen})}
  P.dist+=dt*P.speed/segLen*3;P.score+=dt*P.speed/segLen*3*.1*(1+P.combo*.25);
  var dx=dt*2*sp*1.15;
  P.steer=(left?-1:right?1:0);
  if(left)P.x-=dx;else if(right)P.x+=dx;
  P.x-=dx*sp*s.curve*centrifugal;
  var target=maxSpeed*top;
  if(nit&&P.nitro>0.02){P.boost=.2;P.nitro=Math.max(0,P.nitro-dt*.28);target=maxSpeed*1.0}else P.boost=Math.max(0,P.boost-dt);
  if(brake){P.speed+=breaking*dt}else if(P.speed<target)P.speed+=accel*dt*(P.boost>0?2.2:1);else P.speed+=decel*dt*.5;
  if((P.x<-1||P.x>1)&&P.speed>offLimit)P.speed+=offDecel*dt;
  if(Math.abs(P.x)>1.19){P.x=1.19*Math.sign(P.x);if(P.speed>maxSpeed*.3){P.speed-=maxSpeed*dt*.55;P.shake=Math.max(P.shake,.25);if(!P.scr||P.t-P.scr>.16){P.scr=P.t;beep(230+Math.random()*140,.09,'sawtooth',.03,120)}}}P.speed=Math.max(0,Math.min(maxSpeed*1.05,P.speed));
  P.inv=Math.max(0,P.inv-dt);P.shake=Math.max(0,P.shake-dt*3);P.comboT=Math.max(0,P.comboT-dt);if(!P.comboT&&P.combo){P.combo=0}
  updCars(dt);
  // collisions & near misses
  var pz=P.pos+segLen*10,pw=.28;
  G.cars.forEach(function(c){
    var dz=c.z-pz,L=(c.kind===2?9.7:6.4)*segLen;// real lengths: both noses and tails count
    if(!c.passed&&dz<L&&dz>-L){
      var dxo=Math.abs(P.x-c.offset);
      if(overlap(P.x,pw,c.offset,c.w)){if(P.inv<=0){if(dz>L*.55)P.pos-=L-dz;else P.x+=(P.x<c.offset?-1:1)*Math.max(0,(pw+c.w)/2-dxo+.02);crash(c)}}
      else if(!c.crashed&&dz<-L*.35&&dxo<.62&&P.speed>c.speed){c.passed=true;nearMiss(dxo)}
    }
    if(dz<-L)c.passed=true;
  });
  engine();
}
function crash(c){
  P.lives--;P.inv=1.8;P.shake=1;P.speed=Math.min(P.speed,c.speed*.35);P.combo=0;c.crashed=true;c.passed=true;beep(90,.35,'sawtooth',.1,40);
  if(P.lives<=0){over()}else say('Crash! '+P.lives+(P.lives===1?' life':' lives')+' left');
}
function nearMiss(d){
  P.near++;P.combo=Math.min(P.combo+1,9);P.comboT=3.5;var pts=Math.round(50*(1+P.combo*.5));P.score+=pts;P.nitro=Math.min(1,P.nitro+.12);
  say('Near miss +'+pts+(P.combo>1?'  x'+P.combo:''));beep(700+P.combo*40,.09,'triangle',.05);
}
// ---- picture: a real 3D road, see scene.js
function hash(i){var s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function rrc(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
var BODY=['#7d1f26','#1f3a5c','#b9bcc2','#1a1b1e','#e4e5e8','#46544a','#6a4a2c','#2c3f4f'],TRUCKC=['#d6d9dc','#c2c9cf','#9fb2bd','#d8d2c4'];
var V=null,rdt=.016,lastS=0;
function render(){if(!V||window.__nh&&window.__nh.hold&&!window.__nh.one)return;var k=G.keys,s=P.speed/maxSpeed;var acc=(P.speed-lastS)/maxSpeed/Math.max(.001,rdt);lastS=P.speed;V.frame(rdt,{pos:P.pos,segs:segs,P:P,cars:G.cars,sp:G.state==='menu'?.2:s,menu:G.state==='menu',over:G.state==='over',acc:Math.max(-3,Math.min(3,acc)),brake:G.state==='play'&&!!(k.ArrowDown||k.s||k.S),blink:P.inv>0&&Math.floor(P.t*12)%2===0&&G.state==='play'});
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);var vg=ctx.createRadialGradient(W/2,H*.5,Math.min(W,H)*.5,W/2,H*.5,Math.hypot(W,H)*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,5,14,.5)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);hud()}
function hud(){
  if(G.state==='menu')return;
  var fs=Math.max(13,Math.min(H*.032,20));
  ctx.fillStyle='rgba(8,10,18,.5)';rrc(ctx,12,12,fs*9,fs*4.6,12);ctx.fill();
  ctx.textAlign='left';ctx.fillStyle='#ece4d3';ctx.font='600 '+fs*1.9+'px system-ui,sans-serif';ctx.fillText(Math.floor(P.score).toLocaleString(),24,12+fs*2.2);
  ctx.font='500 '+fs*.7+'px system-ui';ctx.fillStyle='#a9a79f';ctx.fillText('SCORE   BEST '+G.best.toLocaleString(),24,12+fs*3.1);
  for(var i=0;i<3;i++){ctx.fillStyle=i<P.lives?'#d23b3b':'#3a3d46';rrc(ctx,24+i*fs*1.7,12+fs*3.5,fs*1.3,fs*.45,fs*.22);ctx.fill();if(i<P.lives){ctx.fillStyle='rgba(255,120,110,.5)';rrc(ctx,26+i*fs*1.7,12+fs*3.58,fs*.9,fs*.14,fs*.07);ctx.fill()}}
  ctx.textAlign='right';ctx.fillStyle='#ece4d3';ctx.font='300 '+fs*3+'px system-ui,sans-serif';var kmh=Math.round(P.speed/maxSpeed*260);ctx.fillText(kmh,W-18,H-fs*1.5);ctx.font='500 '+fs*.75+'px system-ui';ctx.fillStyle='#a9a79f';ctx.fillText('KM/H',W-18,H-fs*.6);
  var nar=W<640,bw=nar?fs*9:Math.min(W*.26,240),bx=nar?12:W/2-bw/2,by=nar?12+fs*5.1:fs*1.0;if(!coarse){ctx.fillStyle='rgba(8,10,18,.55)';rrc(ctx,bx,by,bw,7,3.5);ctx.fill();ctx.fillStyle=P.nitro<.2?'#c8553d':'#d8a24f';rrc(ctx,bx,by,Math.max(6,bw*P.nitro),7,3.5);ctx.fill();ctx.textAlign='center';ctx.fillStyle='#a9a79f';ctx.font='500 '+fs*.65+'px system-ui';ctx.fillText('NITRO',bx+bw/2,by+fs*1.6)}
  if(coarse){var nb=$('nitro');nb.style.background='conic-gradient(#d8a24f '+Math.round(P.nitro*360)+'deg,rgba(20,24,38,.8) 0)';nb.style.borderColor='rgba(236,228,211,.6)'}
  if(G.msgT>0){ctx.textAlign='center';ctx.globalAlpha=Math.min(1,G.msgT*2);ctx.fillStyle='#ece4d3';ctx.font='500 '+fs*1.3+'px system-ui';ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=10;ctx.fillText(G.msg,W/2,H*.3);ctx.shadowBlur=0;ctx.globalAlpha=1}
}
function resize(){dpr=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;if(V)V.size(W,H)}
/* a slow computer gets fewer pixels, never a jerky road */
var last=0,acc=0,tn=0,t0=0;
function frame(t){var dt=Math.min(.05,(t-last)/1000||0);last=t;rdt=Math.max(.001,dt);if(V&&document.visibilityState==='visible'){if(!tn)t0=t;if(++tn>90){var av=(t-t0)/90;tn=0;if(av>27&&av<200)V.level()}}else tn=0;acc+=dt;var n=0;while(acc>=step&&n<4){update(step);if(G.msgT>0)G.msgT-=step;acc-=step;n++}render();requestAnimationFrame(frame)}
// ---- input
addEventListener('keydown',function(e){G.keys[e.key]=true;if([' ','ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].indexOf(e.key)>-1)e.preventDefault();if((e.key==='Enter')&&G.state!=='play')start()});
addEventListener('keyup',function(e){G.keys[e.key]=false});
cv.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;var x=e.clientX;if(x<W/2)G.touchL=true;else G.touchR=true;});
addEventListener('pointerup',function(){G.touchL=G.touchR=false});addEventListener('pointercancel',function(){G.touchL=G.touchR=false});
var nb=$('nitro');nb.addEventListener('pointerdown',function(e){e.stopPropagation();G.nitroBtn=true;nb.classList.add('on')});addEventListener('pointerup',function(){G.nitroBtn=false;nb.classList.remove('on')});
document.addEventListener('touchmove',function(e){e.preventDefault()},{passive:false});
function sndIcon(){$('bSnd').innerHTML='<svg viewBox="0 0 24 24">'+(G.snd?'<path d="M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>':'<path d="M4 9v6h4l5 4V5L8 9H4zM17 9l5 6M22 9l-5 6"/>')+'</svg>'}
$('bSnd').onclick=function(){G.snd=!G.snd;try{localStorage.setItem('nh_snd',G.snd?'1':'0')}catch(e){}sndIcon();engine()};
$('bGo').onclick=start;$('bAgain').onclick=start;
addEventListener('resize',resize);
buildTrack();resize();sndIcon();$('bGo').textContent='Loading';build($('g'),{low:coarse}).then(function(v){V=v;v.size(W,H);$('bGo').textContent='Start driving';requestAnimationFrame(frame);window.__nh.V=v},function(e){console.error(e);$('bGo').textContent='Could not load. Tap to try again';$('bGo').onclick=function(){location.reload()}});
window.__nh={P:P,G:G,update:update,start:start,render:function(d){rdt=d||.016;render()},crash:crash,segs:segs,seg:seg,maxSpeed:maxSpeed,segLen:segLen};
})();
