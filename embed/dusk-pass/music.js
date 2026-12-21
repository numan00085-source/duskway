/* Dusk Pass background music: an original synthwave-style loop made in code (no audio files, nothing copied).
   Starts when a race begins, plays quietly under the engine, follows the Sound button, pauses for ad breaks. */
(function(){
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  var ctx=null,master=null,timer=null,step=0,next=0,on=false,adHold=false,KEY='dp_music';
  var want=true;try{want=localStorage.getItem(KEY)!=='0'}catch(e){}
  var BPM=112,SPB=60/BPM/4; // seconds per 16th
  var VOL=0.075; // quiet bed: the engine and effects stay louder
  // A minor: Am F C G, two bars each
  var ROOT=[45,41,48,43]; // bass roots (MIDI)
  var CH=[[57,60,64],[53,57,60],[60,64,67],[55,59,62]];
  var ARP=[0,1,2,1,0,1,2,1, 0,2,1,2,0,2,1,2];
  var LEAD=[ // melody per chord, 16-step phrases (semitone offsets from chord top, null = rest)
    [12,null,null,7,null,null,9,null, 7,null,4,null,null,null,null,null],
    [12,null,9,null,null,7,null,null, 5,null,null,null,4,null,null,null],
    [12,null,null,16,null,null,14,null, 12,null,9,null,null,null,7,null],
    [11,null,null,7,null,null,9,null, 11,null,14,null,null,null,null,null]];
  function hz(m){return 440*Math.pow(2,(m-69)/12)}
  function env(g,t,a,d,peak,end){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(Math.max(end||0.0001,0.0001),t+a+d)}
  function tone(type,f,t,dur,peak,cut,dest){var o=ctx.createOscillator(),g=ctx.createGain(),fl=ctx.createBiquadFilter();o.type=type;o.frequency.value=f;fl.type='lowpass';fl.frequency.value=cut||2400;
    env(g,t,.012,dur,peak);o.connect(fl);fl.connect(g);g.connect(dest||master);o.start(t);o.stop(t+dur+.05)}
  function noise(t,dur,peak,hp){var n=Math.floor(ctx.sampleRate*dur),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
    var s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();s.buffer=b;f.type='highpass';f.frequency.value=hp;env(g,t,.002,dur,peak);s.connect(f);f.connect(g);g.connect(master);s.start(t)}
  function kick(t){var o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);env(g,t,.003,.2,.9);o.connect(g);g.connect(master);o.start(t);o.stop(t+.25)}
  function play(s,t){
    var bar=Math.floor(s/16)%8,ci=Math.floor(bar/2),st=s%16;
    if(st%4===0&&!(bar%4===3&&st===12))kick(t);
    if(st%4===2)noise(t,.05,.16,7000);
    if(st===4||st===12)noise(t,.14,.22,1800); // snare-ish
    if(st%2===0)tone('sawtooth',hz(ROOT[ci]-(st%8===6?0:0)),t,SPB*1.8,.42,520); // pulsing bass
    var ch=CH[ci];tone('triangle',hz(ch[ARP[st]]+12),t,SPB*1.5,.2,3200); // arpeggio
    if(st===0&&bar%2===0){ch.forEach(function(m){tone('sawtooth',hz(m),t,SPB*15,.07,900)})} // soft pad
    var L=LEAD[ci][st];if(L!==null&&L!==undefined){tone('square',hz(ch[2]+12+L-12),t,SPB*2.4,.16,2600)}
  }
  function tick(){if(!ctx)return;while(next<ctx.currentTime+.18){play(step,next);next+=SPB;step++}}
  function ensure(){if(ctx)return true;try{ctx=new AC();master=ctx.createGain();master.gain.value=0;var c=ctx.createDynamicsCompressor();master.connect(c);c.connect(ctx.destination);return true}catch(e){return false}}
  function target(){return(on&&want&&!adHold&&soundOn())?VOL:0}
  function soundOn(){var b=document.getElementById('sndBtn');return !b||!/off/i.test(b.textContent)}
  function apply(){if(!ctx)return;var g=master.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(target(),t+1.2);
    if(target()>0){if(ctx.state==='suspended')ctx.resume();if(!timer){next=ctx.currentTime+.05;timer=setInterval(tick,40)}}
    else{setTimeout(function(){if(target()===0&&timer){clearInterval(timer);timer=null;if(ctx&&!adHold)ctx.suspend&&ctx.suspend()}},1500)}}
  function setOn(v){on=v;if(v&&!ensure())return;if(v&&ctx&&ctx.state==='suspended')ctx.resume();apply()}
  function raceActive(){var m=document.getElementById('menu'),h=document.getElementById('hud');return !!(m&&m.classList.contains('hidden')&&h&&!h.classList.contains('hidden'))}
  function sync(){var p=document.getElementById('pause'),paused=p&&!p.classList.contains('hidden');setOn(raceActive()&&!paused)}
  function boot(){
    var m=document.getElementById('menu'),h=document.getElementById('hud'),p=document.getElementById('pause'),s=document.getElementById('sndBtn');if(!m||!h){setTimeout(boot,300);return}
    var mo=new MutationObserver(sync);[m,h,p].forEach(function(e){e&&mo.observe(e,{attributes:true,attributeFilter:['class']})});
    if(s)new MutationObserver(apply).observe(s,{childList:true,characterData:true,subtree:true});
    // Music on/off button next to Sound
    if(s&&!document.getElementById('musBtn')){var b=document.createElement('button');b.className='btn';b.id='musBtn';b.textContent='Music: '+(want?'On':'Off');
      b.onclick=function(){want=!want;try{localStorage.setItem(KEY,want?'1':'0')}catch(e){}b.textContent='Music: '+(want?'On':'Off');if(want&&on&&!ensure())return;apply()};s.parentNode.insertBefore(b,s.nextSibling)}
    sync();setInterval(sync,1000);
  }
  // pause while an ad plays, resume after
  addEventListener('message',function(e){var d=e.data;if(!d||!d.dw)return;if(d.dw==='ask'){adHold=true;apply()}else if(d.dw==='done'||d.dw==='noad'){adHold=false;apply()}});
  document.addEventListener('visibilitychange',function(){if(document.hidden){if(ctx&&ctx.suspend)ctx.suspend()}else if(ctx&&target()>0)ctx.resume()});
  window.__dpMusic=function(){return{on:on,adHold:adHold,gain:master?+master.gain.value.toFixed(3):null,state:ctx&&ctx.state,steps:step}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
