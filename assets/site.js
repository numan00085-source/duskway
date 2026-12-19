(function(){
  var cfg=window.DUSKWAY_ADS||{enabled:false,slots:{}};
  function optedOut(){try{return localStorage.getItem('dw_optout')==='1'}catch(e){return false}}
  function loadAd(el){
    var name=el.getAttribute('data-ad');
    var narrow=matchMedia('(max-width:760px)').matches;
    if(name==='leaderboard'&&narrow)name='mobile';
    var s=cfg.slots[name];if(!s||!((s.key&&s.src)||s.html))return;
    var f=document.createElement('iframe');f.width=s.w;f.height=s.h;f.setAttribute('scrolling','no');f.setAttribute('title','Advertisement');f.setAttribute('loading','lazy');
    if(s.html){f.srcdoc='<!doctype html><body style="margin:0">'+s.html+'</body>'}else f.srcdoc='<!doctype html><body style="margin:0"><script>atOptions={"key":"'+s.key+'","format":"iframe","height":'+s.h+',"width":'+s.w+',"params":{}};<\/script><script src="'+s.src+'"><\/script></body>';
    el.appendChild(f);el.classList.add('on');
  }
  function initAds(){
    if(!cfg.enabled||optedOut())return;
    document.querySelectorAll('.ad[data-ad]').forEach(function(el){
      if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){io.disconnect();loadAd(el)}})},{rootMargin:'300px'});io.observe(el)}else loadAd(el)});
  }
  // US-style privacy notice with opt-out
  function consent(){
    var box=document.getElementById('consent');if(!box)return;
    var seen;try{seen=localStorage.getItem('dw_notice')}catch(e){}
    if(!seen&&cfg.enabled){box.classList.add('on')}
    box.querySelector('[data-ok]').onclick=function(){try{localStorage.setItem('dw_notice','1')}catch(e){}box.classList.remove('on')};
    box.querySelector('[data-out]').onclick=function(){try{localStorage.setItem('dw_notice','1');localStorage.setItem('dw_optout','1')}catch(e){}box.classList.remove('on');location.reload()};
    document.querySelectorAll('[data-privacy-choices]').forEach(function(a){a.onclick=function(e){e.preventDefault();box.classList.add('on')}});
  }
  // click-to-play game frames
  document.querySelectorAll('[data-play]').forEach(function(b){b.onclick=function(){
    var p=b.closest('.player'),src=p.getAttribute('data-src');var f=document.createElement('iframe');
    f.src=src;f.allow='fullscreen; gamepad; autoplay; accelerometer';f.setAttribute('allowfullscreen','');f.title=p.getAttribute('data-title');
    p.querySelector('.poster').remove();p.appendChild(f);setTimeout(function(){try{f.focus()}catch(e){}},300)}});
  document.querySelectorAll('[data-full]').forEach(function(b){b.onclick=function(){var p=document.querySelector('.player');if(p.requestFullscreen)p.requestFullscreen()}});
  initAds();consent();
})();
// search + category filter for game grids
(function(){var q=document.getElementById('q'),g=document.getElementById('grid'),f='all';
  function run(){if(!g)return;var t=(q&&q.value||'').toLowerCase().trim();g.querySelectorAll('.gcard').forEach(function(c){var ok=(f==='all'||c.dataset.cat===f)&&(!t||c.dataset.title.indexOf(t)>-1);c.classList.toggle('hide',!ok)})}
  if(q)q.addEventListener('input',run);
  document.querySelectorAll('.fchip').forEach(function(b){b.onclick=function(){f=b.dataset.f;document.querySelectorAll('.fchip').forEach(function(x){x.classList.toggle('on',x===b)});run()}});
})();
