import * as THREE from 'three';import{crowd}from'./crowd.js';import{glow}from'../../kick/src/stadium.js';
(function(){'use strict';
var $=function(i){return document.getElementById(i)},cv=$('c'),ctx=cv.getContext('2d');
var WH=900,G={oy:0,W:1500,k:1,dpr:1,ball:null,hoop:{x:1100,y:420,tx:1100,ty:420,t:0,net:0},score:0,best:0,time:60,state:'menu',streak:0,shots:0,made:0,drag:null,ftxt:[],parts:[],snd:true,level:1,clock:0,restT:0,shake:0,cheer:0};
var RW=118,BR=34,GRAV=2100,FLOOR=800,RIMR=7;
try{G.best=+localStorage.getItem('hr_best')||0;G.snd=localStorage.getItem('hr_snd')!=='0'}catch(e){}
var AC;function beep(f,d,t,v,slide){if(!G.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';var n=AC.currentTime;o.frequency.setValueAtTime(f,n);if(slide)o.frequency.exponentialRampToValueAtTime(slide,n+d);g.gain.setValueAtTime(v||.06,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
var sfx={shoot:function(){beep(200,.12,'triangle',.07,420)},rim:function(){beep(520,.08,'square',.03,300)},board:function(){beep(180,.09,'triangle',.06)},floor:function(){beep(110,.07,'sine',.07)},swish:function(){beep(900,.3,'sawtooth',.02,1500);beep(660,.2,'sine',.06,880)},score:function(){beep(520,.1,'triangle',.06);setTimeout(function(){beep(780,.14,'triangle',.06)},90)},end:function(){beep(300,.5,'sawtooth',.06,120)}};
function resize(){
  var dpr=Math.min(window.devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;G.dpr=dpr;
  G.k=h/WH;if(w/G.k<470)G.k=w/470;G.V=w/G.k;G.W=Math.min(1700,G.V);G.oy=Math.max(0,h-WH*G.k)/G.k;
  if(G.state==='menu'||!G.ball)placeHoop(true);G.lv=G.lv||0;R.setPixelRatio(Math.min(window.devicePixelRatio||1,[1.75,1.3,1,.8][G.lv]));R.setSize(w,h,false);frameCam(w,h);
}
function ballStart(){return{x:Math.min(250,G.W*.2),y:FLOOR-BR}}
function newBall(){var s=ballStart();G.ball={x:s.x,y:s.y,vx:0,vy:0,r:0,w:0,live:false,rested:0,scored:false,touched:false,prevY:s.y,age:0}}
function placeHoop(instant){
  var bx0=ballStart().x,avail=Math.min(G.W-190-bx0,900),minX=bx0+Math.max(200,avail*.45),maxX=bx0+Math.max(avail,200),h=G.hoop,lv=G.level;
  var nx=minX+Math.random()*(maxX-minX),ny=330+Math.random()*(190+Math.min(lv,4)*10);
  if(lv===1&&!G.made){nx=(minX+maxX)/2;ny=440}
  h.tx=nx;h.ty=ny;if(instant){h.x=nx;h.y=ny}
}
function start(){G.rv=0;if(window.DWReward)DWReward.clear();G.score=0;G.time=60;G.streak=0;G.shots=0;G.made=0;G.level=1;G.state='play';G.ftxt=[];G.parts=[];newBall();placeHoop(true);$('ovStart').classList.remove('on');$('ovEnd').classList.remove('on')}
function end(){G.state='over';sfx.end();if(G.score>G.best){G.best=G.score;try{localStorage.setItem('hr_best',G.best)}catch(e){}}
  $('fs').textContent=G.score;$('fp').textContent='Baskets: '+G.made+' of '+G.shots+' shots'+(G.score>=G.best&&G.score>0?'  ·  New best!':'  ·  Best '+G.best);setTimeout(function(){if(G.state!=='over')return;$('ovEnd').classList.add('on');if(!G.rv&&window.DWReward)DWReward.offer({at:$('bAgain'),label:'Get 15 more seconds',note:'Watch a short video ad to continue this run. One time per game.',give:function(){if(G.state!=='over')return;G.rv=1;G.time=15;G.drag=null;newBall();G.state='play';$('ovEnd').classList.remove('on')}})},500)}
function launch(vx,vy){if(G.state!=='play'||!G.ball||G.ball.live)return;var b=G.ball;b.vx=vx;b.vy=vy;b.live=true;b.w=vx*.004;G.shots++;sfx.shoot()}
function ptsToWorld(e){var r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/G.k,y:(e.clientY-r.top)/G.k-G.oy}}
// ---- physics
function circ(b,cx,cy,r,rest){var dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy),m=b.r0+r;
  if(d<m&&d>0){var nx=dx/d,ny=dy/d;b.x=cx+nx*m;b.y=cy+ny*m;var vn=b.vx*nx+b.vy*ny;if(vn<0){b.vx-=(1+rest)*vn*nx;b.vy-=(1+rest)*vn*ny;b.w+=b.vx*.002;b.touched=true;if(Math.abs(vn)>120)sfx.rim();return true}}return false}
function step(dt){
  var h=G.hoop;
  // hoop easing and gentle motion
  h.x+=(h.tx-h.x)*Math.min(1,dt*5);h.y+=(h.ty-h.y)*Math.min(1,dt*5);h.net=Math.max(0,h.net-dt*2.2);
  if(G.level>=3&&G.state==='play'){h.t+=dt;h.oy=Math.sin(h.t*(.8+G.level*.12))*Math.min(70,20+G.level*8)}else h.oy=0;
  var hy=h.y+(h.oy||0);h.cy=hy;
  var b=G.ball;if(!b)return;b.r0=BR;
  if(!b.live)return;
  b.age+=dt;b.prevY=b.y;
  var n=3;for(var i=0;i<n;i++){var d=dt/n;
    b.vy+=GRAV*d;b.x+=b.vx*d;b.y+=b.vy*d;b.r+=b.w*d*10;
    // walls
    if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)*.6}if(b.x>G.W-BR){b.x=G.W-BR;b.vx=-Math.abs(b.vx)*.6}
    // floor
    if(b.y>FLOOR-BR+0){b.y=FLOOR-BR;if(b.vy>140)sfx.floor();b.vy=-b.vy*.58;b.vx*=.86;b.w=b.vx*.004;if(Math.abs(b.vy)<90)b.vy=0}
    // rim
    var fx=h.x,bx=h.x+RW;
    var c1=circ(b,fx,hy,RIMR,.55),c2=circ(b,bx,hy,RIMR,.55);
    // backboard
    var bbx=bx+14,top=hy-170,bot=hy+10;
    if(b.y>top-BR*.3&&b.y<bot+BR*.3&&b.x+BR>bbx-8&&b.x-BR<bbx+10&&b.vx>0){b.x=bbx-8-BR;b.vx=-b.vx*.55;b.touched=true;sfx.board()}
    // scoring: downward crossing of rim plane between rim points
    if(!b.scored&&b.prevY<hy&&b.y>=hy&&b.vy>0&&b.x>fx+4&&b.x<bx-4){
      b.scored=true;G.made++;G.streak++;var swish=!b.touched,pts=swish?3:2;pts+=Math.min(G.streak-1,3);G.score+=pts;h.net=1;
      if(swish){G.time=Math.min(99,G.time+2);sfx.swish()}else sfx.score();
      G.ftxt.push({x:h.x+RW/2,y:hy-60,t:0,s:(swish?'SWISH! ':'')+'+'+pts+(G.streak>1?'  x'+G.streak:'')});
      for(var p=0;p<16;p++)G.parts.push({x:h.x+RW/2,y:hy,vx:(Math.random()-.5)*500,vy:-Math.random()*420,t:0,k:[[1,.75,.3],[1,.5,.15],[1,1,1],[1,.35,.2]][p%4]});
      G.level=1+Math.floor(G.made/3);G.shake=swish?.35:.2;G.cheer=swish?1.8:1.1;placeHoop();
    }
  }
  var sp=Math.abs(b.vx)+Math.abs(b.vy),onFloor=b.y>=FLOOR-BR-1;
  if(onFloor&&sp<60)b.rested+=dt;else b.rested=0;
  if(b.rested>.5||b.age>6||(b.scored&&b.y>FLOOR-BR-2&&b.age>.5)||b.x>G.W+200){if(!b.scored)G.streak=0;newBall()}
  else if(b.scored&&b.age>1.6)newBall();
}
// ---- picture: the same game seen by a real camera. 100 game units are one unit in the hall
var S=.01,X=function(x){return x*S},Y=function(y){return(FLOOR-y)*S};
function rrect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
var R=new THREE.WebGLRenderer({canvas:$('g'),antialias:true,powerPreference:'high-performance'});R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,.5,300);scene.fog=new THREE.Fog(0x140c0a,40,130);
function can(w,h,f,srgb){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);var t=new THREE.CanvasTexture(c);if(srgb!==false)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
(function env(){var s=new THREE.Scene();s.background=new THREE.Color(0x120c0a);function bx(x,y,z,w,h,d,c,k){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);s.add(m)}bx(0,-3,0,60,1,60,0x9a5a28,.35);bx(0,3,-22,44,9,1,0x3a2a26,.5);bx(0,3,22,44,9,1,0x3a2a26,.5);for(var i=-2;i<3;i++)for(var j=-1;j<2;j++)bx(i*8,13,j*9,4.6,.5,1.4,0xfff2de,13);var p=new THREE.PMREMGenerator(R);scene.environment=p.fromScene(s,.03).texture;p.dispose()})();
/* polished boards with the lines of a court */
(function floor(){var t=can(2048,1024,function(c,w,h){c.fillStyle='#b9793f';c.fillRect(0,0,w,h);var ph=16;for(var y=0;y<h;y+=ph){var x=-Math.random()*300;while(x<w){var l=170+Math.random()*260,k=Math.random();c.fillStyle='hsl('+(26+k*7)+','+(44+k*14)+'%,'+(43+Math.random()*15)+'%)';c.fillRect(x,y,l,ph);c.globalAlpha=.16;for(var g=0;g<7;g++){c.strokeStyle=g%2?'#5a2f10':'#f0c080';c.lineWidth=.7;c.beginPath();var gy=y+Math.random()*ph;c.moveTo(x,gy);c.bezierCurveTo(x+l*.3,gy+Math.random()*5-2.5,x+l*.6,gy+Math.random()*5-2.5,x+l,gy);c.stroke()}c.globalAlpha=.5;c.fillStyle='#4a2508';c.fillRect(x+l-1,y,1.4,ph);x+=l}c.globalAlpha=.42;c.fillStyle='#4a2508';c.fillRect(0,y,w,1);c.globalAlpha=1}});t.wrapS=t.wrapT=THREE.RepeatWrapping;
  var m=new THREE.MeshStandardMaterial({map:t,roughness:.26,metalness:0,envMapIntensity:.75}),g=new THREE.PlaneGeometry(120,60).rotateX(-Math.PI/2),u=g.attributes.uv;for(var i=0;i<u.count;i++)u.setXY(i,u.getX(i)*7,u.getY(i)*7);m.onBeforeCompile=function(s){s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;').replace('#include <begin_vertex>','#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wP;uniform vec2 uH;float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w-a*.5,w+a,abs(d));}').replace('#include <map_fragment>','#include <map_fragment>\n{vec2 P=wP.xz;float L=ln(P.y+4.2,.09);vec2 c=P-vec2(uH.x,0.);float ky=step(abs(c.y),2.6)*step(c.x,1.2)*step(-7.,c.x);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.055,.03)*(.55+diffuseColor.g*1.3),ky*.86);L=max(L,ln(abs(c.y)-2.6,.07)*step(c.x,1.27)*step(-7.07,c.x));L=max(L,ln(c.x+7.,.07)*step(abs(c.y),2.67));L=max(L,ln(length(c-vec2(-7.,0.))-2.6,.07));L=max(L,ln(length(c)-11.5,.07)*step(c.x,1.2));L=max(L,ln(c.x-1.2,.07));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.84,.80),L*.92);}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor*=.8+.5*diffuseColor.r;');s.uniforms.uH=G.uH={value:new THREE.Vector2(11,0)}};var f=new THREE.Mesh(g,m);f.position.set(8,0,-4);f.receiveShadow=true;scene.add(f)})();
/* light */var key=new THREE.DirectionalLight(0xfff0da,2.6);key.position.set(2,20,9);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.camera.left=-12;key.shadow.camera.right=14;key.shadow.camera.top=10;key.shadow.camera.bottom=-10;key.shadow.camera.far=50;key.shadow.bias=-.0005;key.shadow.normalBias=.03;key.target.position.set(8,0,0);scene.add(key,key.target,new THREE.HemisphereLight(0xffe8d0,0x6a3a1a,.7));var fill=new THREE.DirectionalLight(0xffb070,.9);fill.position.set(-10,6,-8);scene.add(fill);
/* the hall: boards of light, stands full of people, lamps under the roof */
var CU={uT:{value:0},uC:{value:0},uD:{value:0}},led;(function hall(){var dark=new THREE.MeshStandardMaterial({color:0x17120f,roughness:.8}),con=new THREE.MeshStandardMaterial({color:0x3a302b,roughness:.95});led=can(4096,128,function(c,w,h){c.fillStyle='#050302';c.fillRect(0,0,w,h);[['HOOP RUSH','#ff8a2a'],['DUSKWAY','#ffd24a'],['SWISH','#5ad1ff'],['PLAY FREE','#7dff9a'],['ON FIRE','#ff5a3a'],['MIVOXERA','#c78aff']].forEach(function(q,i){var x=(i+.5)*w/6;c.fillStyle=q[1];c.font='900 86px "Arial Black",Archivo,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(q[0],x,h/2+6)});c.fillStyle='rgba(0,0,0,.36)';for(var x=0;x<w;x+=4)c.fillRect(x,0,1.4,h);for(var y=0;y<h;y+=4)c.fillRect(0,y,w,1.4)});led.wrapS=THREE.RepeatWrapping;
  function strip(y,z,h,l){var g=new THREE.PlaneGeometry(l,h),u=g.attributes.uv;for(var i=0;i<u.count;i++)u.setX(i,u.getX(i)*l/(h*32));var m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:led,fog:false}));m.position.set(8,y,z);scene.add(m);var b=new THREE.Mesh(new THREE.BoxGeometry(l,h+.2,.4),dark);b.position.set(8,y,z-.25);scene.add(b)}strip(1.05,-11,1.7,120);
  var spots=[],P=[],I=[],n=13,DP=2.0,RH=1.25;function tier(y0,z0,n){for(var r=0;r<n;r++){var y=y0+r*RH,z=z0-r*DP,b=P.length/3;P.push(-50,y,z,66,y,z,-50,y,z-DP,66,y,z-DP,-50,y+RH,z-DP,66,y+RH,z-DP);I.push(b,b+1,b+3,b,b+3,b+2,b+2,b+3,b+5,b+2,b+5,b+4);for(var x=-48;x<65;x+=1.62){if(((x+48)%26)<2.6||Math.random()<.05)continue;spots.push([x+Math.random()*.4,y,z-1.1,0,r/n])}}}tier(2.6,-12.6,11);var y2=2.6+11*RH+4.6,z2=-12.6-11*DP*.8;tier(y2,z2,8);var q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setIndex(I);q=q.toNonIndexed();q.computeVertexNormals();scene.add(new THREE.Mesh(q,con));strip(y2-1,z2+.6,1.8,120);
  new THREE.TextureLoader().load('crowd.webp',function(t){t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;CU=crowd(scene,t,spots,2.7,undefined,{fog:[.05,.03,.022],near:26,far:75,light:.40,tint:[1.06,.96,.86]})});
  for(var i=-3;i<6;i++){var l=new THREE.Mesh(new THREE.BoxGeometry(5.4,.4,1.2),new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.8,2.5),fog:false}));l.position.set(i*9,17.5,-13);scene.add(l);var gl=glow(15,.3,0xffe2b8);gl.position.set(i*9,17.4,-12.6);scene.add(gl)}})();
/* ball: pebbled leather and eight panels */
var ballM=(function(){var W=1024,H=512,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=W;a.height=b.height=H;var c=a.getContext('2d'),e=b.getContext('2d'),A=c.createImageData(W,H),B=e.createImageData(W,H),h=new Float32Array(W*H),sm=function(a,b,v){v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};for(var y=0;y<H;y++)for(var x=0;x<W;x++){var th=(y+.5)/H*Math.PI,f=(x+.5)/W*6.28318,px=-Math.cos(f)*Math.sin(th),py=Math.cos(th),pz=Math.sin(f)*Math.sin(th);var d=Math.min(Math.abs(px),Math.abs(py),Math.abs(Math.hypot(px-1.25,pz*1.0)-.92),Math.abs(Math.hypot(px+1.25,pz)-.92));var s=sm(.014,.034,d),k=(y*W+x)*4,u=x*Math.sin(th),pb=.5+.5*Math.sin(u*1.35+Math.floor(y/4.6)%2*3.14)*Math.sin(y*1.366);h[y*W+x]=s*(1.3+pb*.8);var n=.90+Math.random()*.1+pb*.10;A.data.set(s>.02?[196*n*s+20,84*n*s+10,30*n*s+6,255]:[22,13,10,255],k)}for(y=0;y<H;y++)for(x=0;x<W;x++){var q=(y*W+x)*4,gx=h[y*W+(x+1)%W]-h[y*W+(x+W-1)%W],gy=h[Math.min(H-1,y+1)*W+x]-h[Math.max(0,y-1)*W+x];B.data.set([128-gx*60,128+gy*60,230,255],q)}c.putImageData(A,0,0);e.putImageData(B,0,0);var t=new THREE.CanvasTexture(a);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,normalMap:new THREE.CanvasTexture(b),normalScale:new THREE.Vector2(.9,.9),roughness:.52,envMapIntensity:.9})})();
var ball=new THREE.Mesh(new THREE.SphereGeometry(BR*S,48,32),ballM);ball.castShadow=true;scene.add(ball);
/* basket: glass board, steel arm, padded post, ring and a net made of cords */
var HP=new THREE.Group();scene.add(HP);var rimM=new THREE.MeshStandardMaterial({color:0xe8450f,roughness:.32,metalness:.35,emissive:0xff5a14,emissiveIntensity:0}),netG,netB;(function hoop(){var steel=new THREE.MeshStandardMaterial({color:0x2b2f38,roughness:.35,metalness:.7}),white=new THREE.MeshStandardMaterial({color:0xf2f3f5,roughness:.4}),pad=new THREE.MeshStandardMaterial({color:0x9c1f14,roughness:.6}),r=RW*S/2;var add=function(g,m,x,y,z){var q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;HP.add(q);return q};var ring=add(new THREE.TorusGeometry(r,RIMR*S*.62,14,56),rimM,r,0,0);ring.rotation.x=Math.PI/2;var bx=RW*S+.13;add(new THREE.BoxGeometry(.2,.12,.34),rimM,RW*S+.03,-.01,0);
  var gl=add(new THREE.BoxGeometry(.05,1.75,2.9),new THREE.MeshPhysicalMaterial({color:0xdfeaf2,roughness:.05,transparent:true,opacity:.20,envMapIntensity:1.6}),bx,.82,0);gl.castShadow=false;[[.9*0+1.68,0,.09,2.98],[-.05,0,.09,2.98]].forEach(function(q){add(new THREE.BoxGeometry(.09,q[2],q[3]),white,bx,q[0],q[1])});[-1.45,1.45].forEach(function(z){add(new THREE.BoxGeometry(.09,1.8,.09),white,bx,.82,z)});[[.80,0,.05,.92],[.20,0,.05,.92]].forEach(function(q){add(new THREE.BoxGeometry(.065,q[2],q[3]),white,bx,q[0],q[1])});[-.44,.44].forEach(function(z){add(new THREE.BoxGeometry(.065,.64,.05),white,bx,.5,z)});var pb=add(new THREE.BoxGeometry(.13,.12,2.98),pad,bx,-.13,0);void pb;
  [-.5,.5].forEach(function(z){var g=add(new THREE.CylinderGeometry(.05,.05,1.75,10),steel,bx+.86,.55,z*.7);g.rotation.z=Math.PI/2+.34;var k=add(new THREE.CylinderGeometry(.05,.05,1.7,10),steel,bx+.84,.02,z*.7);k.rotation.z=Math.PI/2-.0});HP.post=add(new THREE.BoxGeometry(.42,10,.42),steel,bx+1.75,-5+.4,0);HP.pad=add(new THREE.BoxGeometry(.7,3.4,.7),pad,bx+1.75,0,0);HP.base=add(new THREE.BoxGeometry(2.4,.5,1.8),steel,bx+2.2,0,0);
  var N=12,M=6,P=new Float32Array(N*M*2*2*3);netG=new THREE.BufferGeometry();netG.setAttribute('position',new THREE.BufferAttribute(P,3));netB={N:N,M:M,r:r};netB.mesh=new THREE.InstancedMesh(new THREE.CylinderGeometry(.017,.017,1,5),new THREE.MeshStandardMaterial({color:0xf4f1ea,roughness:.8}),N*M*2);netB.mesh.castShadow=true;netB.mesh.frustumCulled=false;HP.add(netB.mesh)})();
var _a=new THREE.Vector3(),_b=new THREE.Vector3(),_c=new THREE.Vector3(),_q=new THREE.Quaternion(),_m=new THREE.Matrix4(),_u=new THREE.Vector3(0,1,0);
function netPose(){var n=netB,h=G.hoop,b=G.ball,k=h.net,t=G.clock,by=99,bx=0;if(b){by=(h.cy||h.y)-b.y;bx=(b.x-h.x-RW/2)*S;by*=S}var pt=function(i,j,o){var v=j/n.M,a=(i+(j%2)*.5)/n.N*6.2832,w=n.r*(1-.46*Math.pow(v,.8)),y=-v*(.98+k*.12*Math.sin(t*22));if(b&&by>-1.25&&by<.2&&Math.abs(bx)<n.r){var d=y-by;w=Math.max(w,Math.sqrt(Math.max(0,.36*.36-d*d))+.02)}w+=k*.09*Math.sin(t*26+v*7)*v;return o.set(n.r+Math.cos(a)*w+k*.16*Math.sin(t*17)*v*v+(b&&by<.1&&by>-1.3?bx*v*.35:0),y,Math.sin(a)*w)};var c=0;for(var j=0;j<n.M;j++)for(var i=0;i<n.N;i++)for(var s=0;s<2;s++){pt(i,j,_a);pt(j%2?i+s:i-s,j+1,_b);_c.subVectors(_b,_a);var l=_c.length();_q.setFromUnitVectors(_u,_c.divideScalar(l));_m.compose(_a.lerp(_b,.5),_q,_b.set(1,l,1));n.mesh.setMatrixAt(c++,_m)}n.mesh.instanceMatrix.needsUpdate=true}
/* little lights: path preview, sparks, flame */
var dotG=new THREE.BufferGeometry(),dotP=new Float32Array(90*3),dotC=new Float32Array(90*3);dotG.setAttribute('position',new THREE.BufferAttribute(dotP,3));dotG.setAttribute('color',new THREE.BufferAttribute(dotC,3));var dots=new THREE.Points(dotG,new THREE.PointsMaterial({size:.34,depthTest:false,vertexColors:true,transparent:true,depthWrite:false,map:can(32,32,function(c){var g=c.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.7,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,32,32)})}));dots.frustumCulled=false;scene.add(dots);var flame=Array.from({length:7},function(_,i){var s=glow(1.5-i*.16,0,i%2?0xff6a1a:0xffb03a);scene.add(s);return s});
/* the camera looks slightly from the left, so the glass board has a face; it always shows the whole play field */
function frameCam(w,h){cam.aspect=w/h;var tall=cam.aspect<1,yaw=tall?.10:.30,W=X(G.W),top=Y(120);cam.fov=tall?40:30;cam.updateProjectionMatrix();var cx=W*.5,cy=tall?3.4:3.1,D=30;for(var it=0;it<14;it++){cam.position.set(cx-Math.sin(yaw)*D,cy+D*.075,Math.cos(yaw)*D);cam.lookAt(cx,cy,0);cam.updateMatrixWorld();var m=0;[[0,.2],[W+.35,.2],[W+.35,top],[0,top-1.5],[W*.5,-.5]].forEach(function(p){_a.set(p[0],p[1],0).project(cam);m=Math.max(m,Math.abs(_a.x)/.985,Math.abs(_a.y)/.95)});D*=1+(m-1)*.85}G.cam=cam.position.clone();G.look=[cx,cy]}
function P2(x,y,z){_a.set(X(x),Y(y),z||0).project(cam);return[(_a.x*.5+.5)*cv.clientWidth,(-_a.y*.5+.5)*cv.clientHeight]}
function draw(){
  var w=cv.clientWidth,h=cv.clientHeight,T=G.clock,hp=G.hoop,hy=hp.cy||hp.y,b=G.ball,sh=G.shake;
  cam.position.copy(G.cam);cam.position.x+=Math.sin(T*.35)*.12+(sh>0?(Math.random()-.5)*sh*.4:0);cam.position.y+=Math.sin(T*.5)*.05+(sh>0?(Math.random()-.5)*sh*.3:0);cam.lookAt(G.look[0],G.look[1],0);
  HP.position.set(X(hp.x),Y(hy),0);HP.pad.position.y=-Y(hy)+1.9;HP.base.position.y=-Y(hy)+.25;HP.post.position.y=-Y(hy)*.5+.1;HP.post.scale.y=(Y(hy)+.9)/10;if(G.uH)G.uH.value.x=X(hp.x+RW/2);
  var hot=Math.min(1,G.streak/3);rimM.emissiveIntensity=hot*(.7+.3*Math.sin(T*9));
  if(b){ball.visible=true;ball.position.set(X(b.x),Y(b.y),0);ball.rotation.set(.35,.5,-(b.r||0));flame.forEach(function(s,i){var on=G.streak>=3&&b.live;s.material.opacity=on?.55-.06*i:0;if(on)s.position.set(X(b.x-b.vx*.010*i)+Math.cos(T*14+i*1.7)*.07,Y(b.y-b.vy*.010*i)+Math.sin(T*14+i)*.07,.05)})}netPose();
  var n=0;function dot(x,y,z,c){if(n>=90)return;dotP.set([x,y,z],n*3);dotC.set(c,n*3);n++}
  if(G.drag&&G.state==='play'&&b&&!b.live){var v=dragVel();if(v){var x=b.x,y=b.y,vx=v.x,vy=v.y;for(var s=0;s<34;s++){var d2=.035;vy+=GRAV*d2;x+=vx*d2;y+=vy*d2;if(s%2===0){var q=1-s/40;dot(X(x),Y(y),0,s<10?[1*q,.72*q,.2*q]:[q,q,q])}if(y>FLOOR)break}}}
  G.parts.forEach(function(p){dot(X(p.x),Y(p.y),(p.vx*.0011)*p.t*3,p.k)});for(var i=n;i<90;i++)dotP[i*3+1]=-50;dotG.attributes.position.needsUpdate=true;dotG.attributes.color.needsUpdate=true;
  CU.uT.value=T;CU.uC.value=Math.min(1,G.cheer);led.offset.x=(T*.02)%1;R.render(scene,cam);
  /* score */
  ctx.setTransform(G.dpr,0,0,G.dpr,0,0);ctx.clearRect(0,0,w,h);var vg=ctx.createRadialGradient(w/2,h*.5,Math.min(w,h)*.5,w/2,h*.5,Math.hypot(w,h)*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(8,3,0,.45)');ctx.fillStyle=vg;ctx.fillRect(0,0,w,h);if(G.state==='menu')return;
  if(G.drag&&b&&!b.live){var a=P2(b.x,b.y),e=P2(b.x-(G.drag.cx-G.drag.sx),b.y-(G.drag.cy-G.drag.sy)),vl=dragVel();void e;if(vl){var pw=Math.min(1,Math.hypot(vl.x,vl.y)/2132);ctx.lineWidth=5;ctx.lineCap='round';ctx.strokeStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.arc(a[0],a[1],42,0,7);ctx.stroke();ctx.strokeStyle=pw>.85?'#ff5a3a':'#ffd24a';ctx.beginPath();ctx.arc(a[0],a[1],42,-1.57,-1.57+6.283*pw);ctx.stroke()}}
  ctx.textAlign='center';ctx.textBaseline='alphabetic';G.ftxt.forEach(function(f){var sc3=1+Math.max(0,.35-f.t*1.5),p=P2(f.x,f.y-f.t*70),fs=Math.max(26,Math.min(w,h)*.075);ctx.save();ctx.translate(p[0],p[1]);ctx.transform(sc3,0,-.12,sc3,0,0);ctx.globalAlpha=Math.max(0,1-f.t*.9);ctx.font='italic 900 '+fs+'px "Arial Black",Archivo,system-ui';ctx.fillStyle='#ffd24a';ctx.strokeStyle='rgba(20,8,2,.85)';ctx.lineWidth=fs*.16;ctx.lineJoin='round';ctx.strokeText(f.s,0,0);ctx.fillText(f.s,0,0);ctx.restore()});ctx.globalAlpha=1;
  var u=Math.max(.86,Math.min(1.5,Math.min(w,h)/430)),x0=14,y0=14,hh=40*u;ctx.textBaseline='middle';ctx.fillStyle='rgba(16,9,6,.86)';rrect(x0,y0,196*u,hh,6);ctx.fill();ctx.fillStyle='#e8620f';rrect(x0,y0,70*u,hh,6);ctx.fill();ctx.fillStyle='#fff';ctx.font='900 '+(23*u)+'px system-ui';ctx.fillText(G.score,x0+35*u,y0+hh*.53);ctx.textAlign='left';ctx.fillStyle='#ffd9b8';ctx.font='700 '+(10.5*u)+'px system-ui';ctx.fillText('BEST '+G.best,x0+80*u,y0+hh*.32);ctx.fillText('BASKETS '+G.made+' / '+G.shots,x0+80*u,y0+hh*.70);
  var tw=Math.min(w*.34,300),narrow=w<620,tx=narrow?14:w/2-tw/2,ty=narrow?y0+hh+12:18;if(narrow)tw=196*u;ctx.fillStyle='rgba(16,9,6,.86)';rrect(tx,ty,tw,30*u,6);ctx.fill();var f=Math.max(0,Math.min(1,G.time/60)),low=G.time<10;ctx.fillStyle=low?'#ff4d3a':'#ffb347';rrect(tx+50*u,ty+11*u,Math.max(6,(tw-62*u)*f),8*u,4*u);ctx.fill();ctx.textAlign='center';ctx.fillStyle=low&&Math.sin(T*10)>0?'#ff7a66':'#fff';ctx.font='900 '+(17*u)+'px system-ui';ctx.fillText(Math.ceil(G.time),tx+25*u,ty+16*u);
  if(G.streak>1){ctx.textAlign=narrow?'left':'center';ctx.fillStyle=G.streak>=3?'#ff9a3c':'#ffd24a';ctx.font='900 '+(15*u)+'px system-ui';ctx.fillText((G.streak>=3?'ON FIRE  ':'STREAK  ')+'x'+G.streak,narrow?tx:w/2,ty+44*u)}
}
function dragVel(){var d=G.drag;if(!d)return null;var dx=(d.sx-d.cx),dy=(d.sy-d.cy),m=Math.hypot(dx,dy);if(m<14)return null;var cap=260,s=Math.min(m,cap)/m,k=8.2;return{x:dx*s*k,y:dy*s*k}}
var last=0;function frame(t){var dt=Math.min(.033,(t-last)/1000||0);last=t;G.clock+=dt;
  if(G.state==='play'){G.time-=dt;if(G.time<=0){G.time=0;end()}}
  if(G.state==='play'||G.state==='over')step(dt);
  G.shake=Math.max(0,G.shake-dt*1.6);G.cheer=Math.max(0,G.cheer-dt);if(G.ball&&G.ball.live){var tb=G.ball.trail||(G.ball.trail=[]);tb.push({x:G.ball.x,y:G.ball.y});if(tb.length>14)tb.shift()}
  G.parts=G.parts.filter(function(p){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt;return p.t<.7});G.ftxt=G.ftxt.filter(function(f){f.t+=dt;return f.t<1.1});
  draw();tune(t);requestAnimationFrame(frame)}
/* a slow computer gets fewer pixels, never a jerky game */
var tn=0,t0=0;function tune(t){if(document.visibilityState!=='visible'){tn=0;return}if(!tn)t0=t;if(++tn>90){var a=(t-t0)/90;tn=0;if(a>27&&a<200&&G.lv<3){G.lv++;resize()}}}
// ---- input
cv.addEventListener('pointerdown',function(e){if(G.state!=='play')return;var p=ptsToWorld(e);G.drag={sx:p.x,sy:p.y,cx:p.x,cy:p.y}});
addEventListener('pointermove',function(e){if(!G.drag)return;var p=ptsToWorld(e);G.drag.cx=p.x;G.drag.cy=p.y});
addEventListener('pointerup',function(e){if(!G.drag)return;var p=ptsToWorld(e);G.drag.cx=p.x;G.drag.cy=p.y;var v=dragVel();G.drag=null;if(v)launch(v.x,v.y)});
document.addEventListener('touchmove',function(e){e.preventDefault()},{passive:false});
$('bGo').onclick=start;$('bAgain').onclick=start;
function sndIcon(){$('bSnd').innerHTML='<svg viewBox="0 0 24 24">'+(G.snd?'<path d="M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>':'<path d="M4 9v6h4l5 4V5L8 9H4zM17 9l5 6M22 9l-5 6"/>')+'</svg>'}
$('bSnd').onclick=function(){G.snd=!G.snd;try{localStorage.setItem('hr_snd',G.snd?'1':'0')}catch(e){}sndIcon()};
addEventListener('resize',resize);sndIcon();resize();newBall();requestAnimationFrame(frame);
window.__hr={G:G,placeHoop:placeHoop,step:step,launch:launch,start:start,newBall:newBall,GRAV:GRAV,FLOOR:FLOOR,RW:RW,BR:BR};
})();
