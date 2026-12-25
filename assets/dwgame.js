/* Duskway ad-break shim: lets the portal freeze any same-origin game during an ad break.
   Added automatically to every game page by build.py. Not used by Dusk Pass (it has its own pause). */
(function(){
  if(window.__dwShim)return;window.__dwShim=1;
  var paused=false,held=[],off=0,pAt=0,ctxs=[];
  var raf=window.requestAnimationFrame.bind(window),nowD=Date.now.bind(Date),nowP=performance.now.bind(performance);
  var sT=window.setTimeout.bind(window),sI=window.setInterval.bind(window);
  window.requestAnimationFrame=function(cb){return raf(function(t){if(paused){held.push(cb);return}cb(t-off)})};
  Date.now=function(){return paused?pAt:nowD()-off};
  performance.now=function(){return paused?pAt:nowP()-off};
  window.setTimeout=function(f,d){var a=[].slice.call(arguments,2);if(typeof f!=='function')return sT(f,d);
    return sT(function w(){if(paused){sT(w,100)}else f.apply(null,a)},d)};
  window.setInterval=function(f,d){var a=[].slice.call(arguments,2);if(typeof f!=='function')return sI(f,d);
    return sI(function(){if(!paused)f.apply(null,a)},d)};
  ['AudioContext','webkitAudioContext'].forEach(function(n){var C=window[n];if(!C)return;
    window[n]=function(){var c=new (Function.prototype.bind.apply(C,[null].concat([].slice.call(arguments))))();ctxs.push(c);return c};
    window[n].prototype=C.prototype});
  var media=[];
  function pause(){if(paused)return;paused=true;pAt=nowD()-off;pPerf=nowP()-off;
    ctxs.forEach(function(c){try{c.suspend()}catch(e){}});
    media=[].filter.call(document.querySelectorAll('audio,video'),function(m){return !m.paused});media.forEach(function(m){try{m.pause()}catch(e){}})}
  var pPerf=0;
  function resume(){if(!paused)return;var gapD=nowD()-off-pAt;off+=gapD;paused=false;
    ctxs.forEach(function(c){try{c.resume()}catch(e){}});media.forEach(function(m){try{m.play()}catch(e){}});media=[];
    var h=held;held=[];h.forEach(function(cb){raf(function(t){cb(t-off)})})}
  function overlay(){
    var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(8,10,22,.82);color:#fff;font:600 18px system-ui,sans-serif';
    o.innerHTML='<div>Ad finished</div><button style="font:700 16px system-ui;padding:12px 26px;border:0;border-radius:12px;background:#ff5a7a;color:#fff;cursor:pointer">Resume game</button>';
    o.querySelector('button').onclick=function(){o.remove();resume()};document.body.appendChild(o)}
  // the player's own pause (dwplus.js); an ad that ends in the meantime does not wake the game
  var user=false;window.__dwPause={on:function(){return paused},hold:function(){user=true;pause()},go:function(){user=false;resume()},raw:sT};
  addEventListener('message',function(e){var d=e.data;if(!d||!d.dw)return;
    if(d.dw==='ask'){try{parent.postMessage({dw:'ans',can:true},'*')}catch(x){}if(!paused)pause()}
    else if(d.dw==='done'&&paused){if(!user)overlay()}
    else if(d.dw==='noad'&&paused){if(!user)resume()}
    else if(d.dw==='exitfs'){try{var q=(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(q&&q.catch)q.catch(function(){})}catch(x){}}});
})();
