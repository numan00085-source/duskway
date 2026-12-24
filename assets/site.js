(function(){
  var cfg=window.DUSKWAY_ADS||{enabled:false,slots:{}};
  function optedOut(){try{return localStorage.getItem('dw_optout')==='1'}catch(e){return false}}
  // owner device: visit /?noads=1 once to never load ads (or count views) on this browser; /?noads=0 undoes it
  try{var q=location.search.match(/[?&]noads=([01])/);if(q){if(q[1]==='1')localStorage.setItem('dw_me','1');else{['dw_me','dw_optout','dw_adseen','dw_notice'].forEach(function(k){localStorage.removeItem(k)})}}}catch(e){}
  function isOwner(){try{return localStorage.getItem('dw_me')==='1'}catch(e){return false}}
  // frequency cap: one ad session per visitor per N hours (cfg.freq_hours, 0 = off). Refreshing does not bring ads back.
  var FREQ=(+cfg.freq_hours||0)*3600000,allowed=true;
  try{var seen=+localStorage.getItem('dw_adseen')||0;if(FREQ&&seen&&Date.now()-seen<FREQ)allowed=false}catch(e){}
  function markSeen(){if(FREQ){try{if(!localStorage.getItem('dw_adseen')||Date.now()-(+localStorage.getItem('dw_adseen'))>=FREQ)localStorage.setItem('dw_adseen',String(Date.now()))}catch(e){}}}
  function loadAd(el){
    var name=el.getAttribute('data-ad');
    var narrow=matchMedia('(max-width:760px)').matches;
    if(name==='leaderboard'&&narrow)name='mobile';
    var s=cfg.slots[name];if(!s||!((s.key&&s.src)||s.html))return;
    // two networks in one slot (Adsterra key + Monetag/other html): take turns, one per page view, so each gets an equal share
    var both=!!(s.key&&s.src&&s.html),useHtml=!!s.html;
    if(both){var n=0;try{n=(+localStorage.getItem('dw_rot')||0)}catch(e){}useHtml=(n%2===1)}
    var f=document.createElement('iframe');f.width=s.w;f.height=s.h;f.setAttribute('scrolling','no');f.setAttribute('title','Advertisement');f.setAttribute('loading','lazy');
    if(useHtml){f.srcdoc='<!doctype html><body style="margin:0">'+s.html+'</body>'}else f.srcdoc='<!doctype html><body style="margin:0"><script>atOptions={"key":"'+s.key+'","format":"iframe","height":'+s.h+',"width":'+s.w+',"params":{}};<\/script><script src="'+s.src+'"><\/script></body>';
    el.appendChild(f);el.classList.add('on');markSeen();
  }
  // Monetag In-Page Push (small corner banner). Game pages on desktop only; never on phones, never for owner/opt-out.
  function monetag(){var m=cfg.monetag_inpage;if(!m||!m.enabled||!m.zone||!m.src)return;
    if(!document.querySelector('.player')||matchMedia('(pointer:coarse)').matches||innerWidth<760)return;
    // frequency cap per visitor: show the Monetag corner banners at most once every 15 min, so people don't keep seeing the same ones
    try{var lt=+localStorage.getItem('dw_mt')||0;if(Date.now()-lt<15*60000)return;localStorage.setItem('dw_mt',String(Date.now()))}catch(e){}
    var s=document.createElement('script');s.dataset.zone=m.zone;s.src=m.src;s.async=true;document.body.appendChild(s);
    // make Monetag's corner banners smaller (CSS zoom on whatever fixed/shadow element it adds; 40 s window)
    var seenN=new WeakSet(),t0=Date.now(),skip=/gtoast|gmodal|side-nav|shell|top|gbar|player|prose|layout|wrap|sticky-col|ad\b/;
    function zoomIt(n){seenN.add(n);n.style.zoom='0.66'}
    function shrink(){
      Array.prototype.forEach.call(document.body.children,function(n){
        if(seenN.has(n)||n===s||/^(SCRIPT|STYLE|MAIN|HEADER|ASIDE|FOOTER|NOSCRIPT)$/.test(n.tagName)||n.id==='consent'||skip.test(n.className||''))return;
        if(n.shadowRoot){zoomIt(n);return}
        var cs=getComputedStyle(n);if(cs.position==='fixed'){var r=n.getBoundingClientRect();if(r.width>0&&r.width<560&&r.left>innerWidth*0.4)zoomIt(n)}});
      var els=document.querySelectorAll('body div,body aside,body section');
      for(var i=0;i<els.length;i++){var n=els[i];if(seenN.has(n)||n.closest('.shell,.side-nav,#consent,.gtoast,.gmodal,.player'))continue;
        if(n.parentElement!==document.body&&!(n.parentElement&&n.parentElement.parentElement===document.body))continue;
        var cs2=getComputedStyle(n);if(cs2.position!=='fixed')continue;var r2=n.getBoundingClientRect();
        if(r2.width>150&&r2.width<560&&r2.right>innerWidth*0.6&&r2.top<400)zoomIt(n)}}
    var iv=setInterval(function(){shrink();if(Date.now()-t0>40000)clearInterval(iv)},600)}
  // Adsterra Social Bar: small corner bar. Not on phones/tablets while a game page is open (keeps the game clear), not for owner/opt-out.
  function socialBar(){var m=cfg.social_bar;if(!m||!m.enabled||!m.src)return;
    var touch=matchMedia('(pointer:coarse)').matches||innerWidth<760;if(touch&&document.querySelector('.player'))return;
    var before=new Set(Array.prototype.slice.call(document.body.children));
    var s=document.createElement('script');s.src=m.src;s.async=true;s.setAttribute('data-cfasync','false');document.body.appendChild(s);
    var t0=Date.now(),iv=setInterval(function(){
      Array.prototype.forEach.call(document.body.children,function(n){
        if(before.has(n)||n===s||/^(SCRIPT|STYLE)$/.test(n.tagName)||n.dataset.dwz)return;
        var cs=getComputedStyle(n);if(cs.position!=='fixed')return;n.dataset.dwz='1';n.style.zoom='0.82'});
      if(Date.now()-t0>30000)clearInterval(iv)},700)}
  // Adsterra Native Banner (one per page): loads when it scrolls near the screen
  function nativeAd(){var m=cfg.native;if(!m||!m.enabled||!m.src)return;var el=document.querySelector('.nat[data-native]');if(!el)return;
    function go(){if(el.classList.contains('on'))return;el.classList.add('on');var s=document.createElement('script');s.async=true;s.setAttribute('data-cfasync','false');s.setAttribute('fetchpriority','high');s.src=m.src;document.body.appendChild(s)}
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){io.disconnect();go()}})},{rootMargin:'400px'});io.observe(el)}else go()}
  function initAds(){
    try{localStorage.setItem('dw_rot',String((+localStorage.getItem('dw_rot')||0)+1))}catch(e){}
    if(!cfg.enabled||optedOut()||isOwner()||!allowed||(navigator.webdriver&&!/dwtest=1/.test(location.search)))return;
    monetag();socialBar();nativeAd();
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
  // click-to-play game frames + phone play mode (full-screen, per-game orientation)
  var coarse=matchMedia('(pointer:coarse)').matches||innerWidth<760;
  var mobP=null;
  function mobExit(){var p=mobP;if(!p)return;mobP=null;p.classList.remove('mfs','adhold');document.documentElement.classList.remove('mfs-open');
    var x=p.querySelector('.mexit');if(x)x.remove();
    try{if(document.fullscreenElement){var q=document.exitFullscreen();q&&q.catch&&q.catch(function(){})}}catch(e){}
    try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}
    try{window.scrollTo(0,p.getBoundingClientRect().top+scrollY-70)}catch(e){}}
  function mobEnter(p){
    if(mobP===p)return;mobP=p;p.classList.add('mfs');document.documentElement.classList.add('mfs-open');
    var x=document.createElement('button');x.className='mexit';x.setAttribute('aria-label','Exit full screen');x.innerHTML='&#10005;';x.onclick=mobExit;p.appendChild(x);
    var o=p.getAttribute('data-orient')||'any';
    try{var rq=p.requestFullscreen||p.webkitRequestFullscreen;if(rq){var r=rq.call(p,{navigationUI:'hide'});
      var lock=function(){if(o!=='any'&&screen.orientation&&screen.orientation.lock){screen.orientation.lock(o==='landscape'?'landscape':'portrait').catch(function(){})}};
      if(r&&r.then)r.then(lock,function(){});else lock()}}catch(e){}
    setTimeout(function(){window.dispatchEvent(new Event('resize'))},250)}
  document.addEventListener('fullscreenchange',function(){if(mobP&&!document.fullscreenElement&&!mobP.classList.contains('adhold')&&!mobP.__adwait)mobExit()});
  document.querySelectorAll('[data-play]').forEach(function(b){b.onclick=function(){
    var p=b.closest('.player'),src=p.getAttribute('data-src');var f=document.createElement('iframe');
    f.src=src+(src.indexOf('?')<0?'?':'&')+'b='+Date.now().toString(36);f.allow='fullscreen; gamepad; autoplay; accelerometer'+(/mivoxera/.test(src)?'; microphone; clipboard-write':'');f.setAttribute('allowfullscreen','');f.title=p.getAttribute('data-title');
    var po=p.querySelector('.poster');po.classList.add('ld');var lv=po.querySelector('video');if(lv)lv.pause();var sp=document.createElement('i');sp.className='ldr';po.querySelector('.pb').appendChild(sp);
    var done=false,fin=function(){if(done)return;done=true;po.classList.add('out');setTimeout(function(){po.remove()},500);try{f.focus()}catch(e){}};
    f.addEventListener('load',function(){setTimeout(fin,350)});setTimeout(fin,12000);
    p.appendChild(f);
    if(coarse)mobEnter(p)}});
  if(/[?&]signed=1/.test(location.search)){try{history.replaceState(null,'',location.pathname)}catch(e){}var sb=document.querySelector('.player[data-src*="mivoxera"] [data-play]');if(sb)setTimeout(function(){sb.click()},300)}
  // trailers: a quiet loop behind the play button, the full film with sound in a window
  (function(){
    var V=[].slice.call(document.querySelectorAll('video[data-loop]')),nc=navigator.connection||{},calm=matchMedia('(prefers-reduced-motion:reduce)').matches||nc.saveData||/2g/.test(nc.effectiveType||'');
    if(V.length&&!calm&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!document.hidden){if(!v.src){v.src=v.getAttribute('data-loop');v.addEventListener('playing',function(){v.parentNode.classList.add('von')},{once:true})}var q=v.play();if(q)q.catch(function(){})}else v.pause()})},{threshold:.35});
      var go=function(){V.forEach(function(v){io.observe(v)})};if(document.readyState==='complete')setTimeout(go,600);else addEventListener('load',function(){setTimeout(go,600)})}
    document.querySelectorAll('[data-trailer]').forEach(function(b){b.onclick=function(){
      var d=document.createElement('dialog');d.className='tdlg';d.setAttribute('aria-label',b.getAttribute('data-name')+' trailer');
      var v=document.createElement('video');v.controls=true;v.playsInline=true;v.autoplay=true;v.poster=b.getAttribute('data-poster');v.src=b.getAttribute('data-trailer');
      var x=document.createElement('button');x.type='button';x.textContent='Close';x.className='btn ghost';x.onclick=function(){d.close()};d.appendChild(v);d.appendChild(x);document.body.appendChild(d);V.forEach(function(q){q.pause()});
      d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){v.pause();v.removeAttribute('src');v.load();d.remove();V.forEach(function(q){if(q.src&&q.isConnected&&!q.closest('.out')){var y=q.play();if(y)y.catch(function(){})}})});
      if(d.showModal)d.showModal();else d.setAttribute('open','');var q=v.play();if(q)q.catch(function(){})}});
  })();
  document.querySelectorAll('[data-full]').forEach(function(b){b.onclick=function(){var p=document.querySelector('.player');
    if(coarse){if(!p.querySelector('iframe')){var pb=p.querySelector('[data-play]');if(pb){pb.click();return}}mobEnter(p);return}
    if(p.requestFullscreen)p.requestFullscreen()}});

  // video ad break: every N minutes of active play, in a pause overlay (needs a VAST tag; off by default)
  (function(){
    var V=cfg.video;var PG=V&&V.provider==='playgama'&&/^p_[0-9a-f-]{20,}$/.test(V.clid||'');if(!cfg.enabled||!V||!V.enabled||!(V.vast||PG)||optedOut()||isOwner()||(navigator.webdriver&&!/dwtest=1/.test(location.search)))return;
    var EVERY=Math.max(1,+V.every_min||10)*60;if(/[?&]dwtest=1/.test(location.search))EVERY=8;var cur=EVERY,played=0,busy=false,ok=(V.slugs||['dusk-pass']);
    function xml(u){return fetch(u,{credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return new DOMParser().parseFromString(t,'text/xml')})}
    function pick(doc,depth){
      var w=doc.querySelector('Wrapper VASTAdTagURI');
      if(w&&depth<3){return xml(w.textContent.trim()).then(function(d2){return pick(d2,depth+1).then(function(r){r.imp=r.imp.concat([].map.call(doc.querySelectorAll('Impression'),function(n){return n.textContent.trim()}));return r})})}
      var mf=[].filter.call(doc.querySelectorAll('MediaFile'),function(m){return /mp4/.test(m.getAttribute('type')||'')&&!/streaming/.test(m.getAttribute('delivery')||'')});
      if(!mf.length)throw 0;mf.sort(function(a,b){return Math.abs((+a.getAttribute('width')||640)-640)-Math.abs((+b.getAttribute('width')||640)-640)});
      var tr={};[].forEach.call(doc.querySelectorAll('Tracking'),function(t){(tr[t.getAttribute('event')]=tr[t.getAttribute('event')]||[]).push(t.textContent.trim())});
      var ct=doc.querySelector('ClickThrough');
      return Promise.resolve({url:mf[0].textContent.trim(),imp:[].map.call(doc.querySelectorAll('Impression'),function(n){return n.textContent.trim()}),tr:tr,click:ct?ct.textContent.trim():''});
    }
    var pgInit=null;
    function pgLoad(){
      if(pgInit)return pgInit;
      pgInit=new Promise(function(res,rej){var t=document.createElement('script');t.src='https://playgama.com/ads/v0.3.js?clid='+encodeURIComponent(V.clid);t.async=true;
        t.onload=function(){try{Promise.resolve(window.pgAds.init()).then(res,rej)}catch(e){rej(e)}};t.onerror=rej;document.head.appendChild(t)});
      pgInit.catch(function(){pgInit=null});return pgInit}
    function pgShow(end){
      var fin=false,shown=false,L=function(){try{console.log.apply(console,['[Duskway ads]'].concat([].slice.call(arguments)))}catch(e){}};
      var wait=setTimeout(function(){L('timeout: no ready/empty in 9s');finish()},9000);
      function finish(noad){if(fin)return;fin=true;clearTimeout(wait);end(noad&&!shown)}
      function go(ad){clearTimeout(wait);shown=true;L('showing');try{ad.show()}catch(e){L('show error',e);shown=false;finish(true)}}
      pgLoad().then(function(){L('sdk ready, requesting interstitial');return window.pgAds.requestOutOfPageAd('interstitial')}).then(function(ad){
        ad.addEventListener('ready',function(){L('ready');go(ad)});
        ad.addEventListener('empty',function(){L('empty (no ad available)');finish(true)});
        ad.addEventListener('closed',function(){L('closed');finish()});
        if(ad.state==='ready')go(ad);
      }).catch(function(e){L('error',e&&e.message||e);finish(true)})}
    function ping(a){(a||[]).forEach(function(u){try{new Image().src=u}catch(e){}})}
    function showBreak(p){
      if(busy)return;var iframe=p.querySelector('iframe');if(!iframe)return;busy=true;
      var asked=false;function onAns(e){if(!e.data||e.data.dw!=='ans'||asked)return;asked=true;removeEventListener('message',onAns);clearTimeout(ta);if(e.data.can)go();else{busy=false;played=Math.max(0,cur-60)}}
      addEventListener('message',onAns);var ta=setTimeout(function(){removeEventListener('message',onAns);busy=false;played=Math.max(0,cur-60)},800);
      try{iframe.contentWindow.postMessage({dw:'ask'},'*')}catch(e){busy=false;played=Math.max(0,cur-60);return}
      function go(){
      var done=false,box=document.createElement('div');box.className='vbreak';
      box.innerHTML='<div class="vl">AD · your game is paused</div><video playsinline muted></video><button disabled>Skip in 5</button>';
      if(PG){box.className='vbreak vpg';box.innerHTML='<div class="vl">Ad break · loading…</div>'}
      p.appendChild(box);
      function end(noad){if(done)return;done=true;p.__adwait=false;p.classList.remove('adhold');box.remove();busy=false;played=0;try{iframe.contentWindow.postMessage({dw:noad===true?'noad':'done'},'*')}catch(e){}}
      if(PG){
        var fsEl=document.fullscreenElement||document.webkitFullscreenElement,wasFs=!!fsEl;p.__adwait=true;p.classList.add('adhold');
        function fallback(cb){
          var s=cfg.slots&&cfg.slots.rectangle;if(!s||!s.key||!s.src){cb();return}
          var fb=document.createElement('div');fb.className='vbreak vfb';fb.style.zIndex=31;
          fb.innerHTML='<div class="vl">AD &middot; your game is paused</div><div class="vfbox"></div><button disabled>Continue in 5</button>';
          var fr=document.createElement('iframe');fr.width=s.w;fr.height=s.h;fr.setAttribute('scrolling','no');fr.title='Advertisement';
          fr.srcdoc='<!doctype html><body style="margin:0"><script>atOptions={"key":"'+s.key+'","format":"iframe","height":'+s.h+',"width":'+s.w+',"params":{}};<\/script><script src="'+s.src+'"><\/script></body>';
          fb.querySelector('.vfbox').appendChild(fr);p.appendChild(fb);
          var btn=fb.querySelector('button'),sec=5,t=setInterval(function(){sec--;if(sec>0)btn.textContent='Continue in '+sec;else{clearInterval(t);btn.disabled=false;btn.textContent='Continue'}},1000);
          btn.onclick=function(){if(btn.disabled)return;fb.remove();cb()}}
        function run(){pgShow(function(noad0){
          if(noad0===true)fallback(function(){after(noad0)});else after(noad0)});
          function after(noad){
          if(!wasFs){end(noad);return}
          var r=document.createElement('div');r.className='vbreak';r.style.zIndex=30;
          r.innerHTML='<div class="vl">'+(noad===true?'BACK TO THE GAME':'AD FINISHED')+'</div><button>Continue in fullscreen</button>';
          p.appendChild(r);r.querySelector('button').onclick=function(){r.remove();try{(p.requestFullscreen||p.webkitRequestFullscreen).call(p)}catch(e){}end(noad)}}}
        if(wasFs){
          var L2=function(m){try{console.log('[Duskway ads]',m)}catch(e){}},tries=0,fsOf=function(){return document.fullscreenElement||document.webkitFullscreenElement};
          (function tryExit(){
            if(!fsOf()){setTimeout(run,150);return}
            if(tries++>=5){L2('could not leave fullscreen, skipping this ad');var b=function(){end(true)};b();return}
            try{iframe.contentWindow.postMessage({dw:'exitfs'},'*')}catch(e){}
            try{var q=(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(q&&q.catch)q.catch(function(e){L2('exit failed: '+(e&&e.message))})}catch(e){L2('exit threw')}
            setTimeout(tryExit,350)})()}
        else run();
        return}
      var to=setTimeout(end,9000);
      pick_(V.vast).then(function(ad){
        var v=box.querySelector('video'),b=box.querySelector('button'),q=[0,0,0,0],sec=5;v.src=ad.url;v.muted=false;
        v.play().catch(function(){v.muted=true;return v.play()}).then(function(){clearTimeout(to);ping(ad.imp);ping(ad.tr.start);
          var t=setInterval(function(){sec--;if(sec>0)b.textContent='Skip in '+sec;else{b.disabled=false;b.textContent='Skip ad';clearInterval(t)}},1000)}).catch(end);
        v.ontimeupdate=function(){var f=v.currentTime/(v.duration||1);[[.25,'firstQuartile'],[.5,'midpoint'],[.75,'thirdQuartile']].forEach(function(x,i){if(!q[i]&&f>=x[0]){q[i]=1;ping(ad.tr[x[1]])}})};
        v.onended=function(){ping(ad.tr.complete);end()};v.onerror=end;
        v.onclick=function(){if(ad.click){ping(ad.tr.click);window.open(ad.click,'_blank','noopener')}};
        b.onclick=function(){if(!b.disabled){ping(ad.tr.skip);end()}};
      }).catch(end);
      }
    }
    function pick_(u){return xml(u).then(function(d){return pick(d,0)})}
    // round-end ad break: games post {dw:'round'} (or {dw:'match'}) when a round ends; every Nth finished round gets an ad (N per game in rounds_by)
    var lastM=0,rcount={};
    addEventListener('message',function(e){var d=e.data;if(!d||(d.dw!=='round'&&d.dw!=='match'))return;var p=document.querySelector('.player');if(!p||!p.querySelector('iframe')||e.source!==p.querySelector('iframe').contentWindow)return;
      var sl=p.getAttribute('data-slug'),n=Math.max(1,+((V.rounds_by||{})[sl])||2);rcount[sl]=(rcount[sl]||0)+1;
      if(rcount[sl]<n||busy)return;var now=Date.now();if(now-lastM<45000)return;rcount[sl]=0;lastM=now;showBreak(p)});
    setInterval(function(){
      var p=document.querySelector('.player');if(!p||document.hidden||busy)return;
      var f=p.querySelector('iframe');if(!f||ok.indexOf(p.getAttribute('data-slug'))<0&&ok.indexOf('*')<0)return;
      var sl=p.getAttribute('data-slug'),by=V.every_by||{},ev=/[?&]dwtest=1/.test(location.search)?EVERY:Math.max(1,+by[sl]||+V.every_min||10)*60;
      cur=ev;played++;if(played>=ev)showBreak(p);
    },1000);
  })();
  initAds();consent();
})();

// game bar: like / dislike (this device), install app, share, full screen
(function(){
  var bars=document.querySelectorAll('.gbar');if(!bars.length)return;
  function toast(t){var x=document.createElement('div');x.className='gtoast';x.textContent=t;document.body.appendChild(x);setTimeout(function(){x.remove()},2600)}
  function modal(h,p){var m=document.createElement('div');m.className='gmodal';m.innerHTML='<div><h3></h3><p></p><button class="btn">OK</button></div>';m.querySelector('h3').textContent=h;m.querySelector('p').innerHTML=p;m.onclick=function(e){if(e.target===m||e.target.tagName==='BUTTON')m.remove()};document.body.appendChild(m)}
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  bars.forEach(function(b){
    var slug=b.getAttribute('data-slug'),title=b.getAttribute('data-title'),k='dw_vote_'+slug;
    var like=b.querySelector('.gb-like'),dis=b.querySelector('.gb-dis'),n=b.querySelector('[data-n]');
    var uid=get('dw_uid');if(!uid){uid=(Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)+Date.now().toString(36)).replace(/[^a-z0-9]/g,'').slice(0,28);set('dw_uid',uid)}
    var total=null,api=false;
    function fmt(x){return x>=1000?(x/1000).toFixed(x>=10000?0:1).replace(/\.0$/,'')+'K':String(x)}
    function paint(){var v=+get(k)||0;like.setAttribute('aria-pressed',v===1);dis.setAttribute('aria-pressed',v===-1);
      var c=api?total:(v===1?1:0);n.textContent=c>0?fmt(c):''}
    function send(v){fetch('/api/votes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:slug,uid:uid,v:v})})
      .then(function(r){return r.ok?r.json():Promise.reject()}).then(function(d){if(typeof d[slug]==='number'){api=true;total=d[slug];paint()}}).catch(function(){})}
    function vote(nv){var old=+get(k)||0;set(k,String(nv));if(api){total=Math.max(0,total+(nv===1?1:0)-(old===1?1:0))}paint();send(nv)}
    like.onclick=function(){vote((+get(k)||0)===1?0:1)};
    dis.onclick=function(){vote((+get(k)||0)===-1?0:-1)};paint();
    fetch('/api/votes?slug='+encodeURIComponent(slug)).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(d){if(typeof d[slug]==='number'){api=true;total=d[slug];paint()}}).catch(function(){});
    b.querySelector('.gb-sh').onclick=function(){var u=location.origin+'/play/'+slug+'/';
      if(navigator.share){navigator.share({title:title+' - Duskway',text:'Play '+title+' free on Duskway',url:u}).catch(function(){})}
      else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){toast('Link copied')},function(){modal('Share',u)})}else modal('Share',u)};
    b.querySelector('.gb-dl').onclick=function(){window.DWInstall&&window.DWInstall.game(slug)};
  });
})();
// search + category filter for game grids
(function(){var q=document.getElementById('q'),g=document.getElementById('grid'),f='all';
  function run(){if(!g)return;var t=(q&&q.value||'').toLowerCase().trim();g.querySelectorAll('.gcard').forEach(function(c){var ok=(f==='all'||c.dataset.cat===f)&&(!t||c.dataset.title.indexOf(t)>-1);c.classList.toggle('hide',!ok)})}
  if(q)q.addEventListener('input',run);
  document.querySelectorAll('.fchip').forEach(function(b){b.onclick=function(){f=b.dataset.f;document.querySelectorAll('.fchip').forEach(function(x){x.classList.toggle('on',x===b)});run()}});
})();
