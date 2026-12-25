(function(){
  var cfg=window.DUSKWAY_ADS||{enabled:false,slots:{}};
  // test window (cfg.only_second: from/until, UTC): until it ends only the second video source runs, then everything returns by itself.
  // ?adtest=1 on a game page (any time, only for whoever opens that link): only the second source, a video before every game, a break every 40 seconds, and a small status line.
  // ?adtest=2: the same places with our own short clip, to see that the ad place itself works.
  var ow=cfg.only_second,TESTW=!!(ow&&Date.now()>=Date.parse(ow.from)&&Date.now()<Date.parse(ow.until)),DEMO=/[?&]adtest=2/.test(location.search),QUICK=DEMO||/[?&]adtest=1/.test(location.search);if(QUICK)TESTW=true;
  function optedOut(){try{return localStorage.getItem('dw_optout')==='1'}catch(e){return false}}
  // owner device: visit /?noads=1 once to never load ads (or count views) on this browser; /?noads=0 undoes it
  try{var q=location.search.match(/[?&]noads=([01])/);if(q){if(q[1]==='1')localStorage.setItem('dw_me','1');else{['dw_me','dw_optout','dw_adseen','dw_notice'].forEach(function(k){localStorage.removeItem(k)})}}}catch(e){}
  function isOwner(){if(QUICK)return false;try{return localStorage.getItem('dw_me')==='1'}catch(e){return false}}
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
  // Adsterra Social Bar: only while people browse. The moment a game starts (or anything goes full screen) it is taken away, and it stays away until the next page.
  var sbOn=false,sbQuiet=false,sbNodes=[],SBOURS=/(^| )(shell|side-nav|top|gtoast|gmodal|tdlg|dwinst|dwsteps|wrap|layout)( |$)/;
  function sbForeign(n){return n.nodeType===1&&!/^(SCRIPT|STYLE|LINK|MAIN|HEADER|FOOTER|ASIDE|NOSCRIPT|DIALOG)$/.test(n.tagName)&&n.id!=='consent'&&!SBOURS.test(typeof n.className==='string'?n.className:'')}
  function sbOff(){sbQuiet=true;if(!sbOn)return;sbNodes.forEach(function(n){n.remove()});sbNodes=[]}
  function socialBar(){var m=cfg.social_bar;if(!m||!m.enabled||!/^https:\/\//.test(m.src||'')||sbQuiet)return;
    if((matchMedia('(pointer:coarse)').matches||innerWidth<760)&&/\/play\//.test(location.pathname))return;
    sbOn=true;
    var see=function(n){if(!sbForeign(n))return;if(!sbQuiet){sbNodes.push(n);return}hush(n)};
    // while a game is open: hide any small floating box; the video ad's full-size window, its small buttons and its own frames are left alone
    function hush(n){var p=document.querySelector('.player'),c=getComputedStyle(n);if(n.shadowRoot||c.position==='fixed'||c.position==='sticky'){var r=n.getBoundingClientRect();
      if(p&&p.__adwait&&(r.width<120||r.height<40||/google|gpt|playgama|pgad|prebid/i.test(n.outerHTML.slice(0,3000))))return;
      if(r.width<innerWidth*.9||r.height<innerHeight*.7)n.style.setProperty('display','none','important')}}
    var ob=new MutationObserver(function(ms){ms.forEach(function(x){[].forEach.call(x.addedNodes,see)})});ob.observe(document.body,{childList:true});ob.observe(document.documentElement,{childList:true});
    setInterval(function(){if(sbQuiet)[].concat([].slice.call(document.body.children),[].slice.call(document.documentElement.children)).forEach(function(n){if(n!==document.body&&n!==document.head&&sbForeign(n))hush(n)})},500);
    var s=document.createElement('script');s.src=m.src;s.async=true;s.setAttribute('data-cfasync','false');document.body.appendChild(s)}
  document.addEventListener('fullscreenchange',function(){if(document.fullscreenElement)sbOff()});
  // Adsterra Native Banner (one per page): loads when it scrolls near the screen
  function nativeAd(){var m=cfg.native;if(!m||!m.enabled||!m.src)return;var el=document.querySelector('.nat[data-native]');if(!el)return;var nb=el.querySelector('div');if(nb&&m.id)nb.id=m.id;
    function go(){if(el.classList.contains('on'))return;el.classList.add('on');var s=document.createElement('script');s.async=true;s.setAttribute('data-cfasync','false');s.setAttribute('fetchpriority','high');s.src=m.src;document.body.appendChild(s)}
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){io.disconnect();go()}})},{rootMargin:'400px'});io.observe(el)}else go()}
  // No pop-up style ads: only our own parts may sit on top of a game while it fills the screen (the video break takes the game out of full screen first)
  document.querySelectorAll('.player').forEach(function(p){new MutationObserver(function(ms){
    if((document.fullscreenElement||document.webkitFullscreenElement)!==p&&!p.classList.contains('mfs'))return;
    ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&!(n.tagName==='IFRAME'&&n.title===p.getAttribute('data-title'))&&!/(^| )(poster|vbreak|mexit)( |$)/.test(n.className||''))n.remove()})})}).observe(p,{childList:true})});
  // older visits may have signed this browser up for an ad network's notifications: cancel that, and drop any service worker that is not ours
  if('serviceWorker' in navigator&&navigator.serviceWorker.getRegistrations)navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){
    var w=r.active||r.waiting||r.installing;if(r.pushManager)r.pushManager.getSubscription().then(function(s){if(s)s.unsubscribe()}).catch(function(){});
    if(w&&new URL(w.scriptURL).pathname!=='/sw.js'&&new URL(r.scope).pathname==='/')r.unregister()})}).catch(function(){});
  function initAds(){
    if(TESTW)return;
    try{localStorage.setItem('dw_rot',String((+localStorage.getItem('dw_rot')||0)+1))}catch(e){}
    if(!cfg.enabled||optedOut()||isOwner()||!allowed||(navigator.webdriver&&!/dwtest=1/.test(location.search)))return;
    socialBar();nativeAd();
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
  var mobP=null,preroll=null;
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
    sbOff();
    var p=b.closest('.player');if(p.__started)return;p.__started=true;
    var po=p.querySelector('.poster');po.classList.add('ld');var lv=po.querySelector('video');if(lv)lv.pause();var sp=document.createElement('i');sp.className='ldr';po.querySelector('.pb').appendChild(sp);
    if(preroll&&!b.__direct)preroll(p,run);else run();
    function run(){var src=p.getAttribute('data-src');var f=document.createElement('iframe');
    f.src=src+(src.indexOf('?')<0?'?':'&')+'b='+Date.now().toString(36);f.allow='fullscreen; gamepad; autoplay; accelerometer'+(/mivoxera/.test(src)?'; microphone; clipboard-write':'');f.setAttribute('allowfullscreen','');f.title=p.getAttribute('data-title');
    var done=false,fin=function(){if(done)return;done=true;po.classList.add('out');setTimeout(function(){po.remove()},500);try{f.focus()}catch(e){}};
    f.addEventListener('load',function(){setTimeout(fin,350)});setTimeout(fin,12000);
    p.appendChild(f);
    if(coarse)mobEnter(p)}}});
  if(/[?&]signed=1/.test(location.search)){try{history.replaceState(null,'',location.pathname)}catch(e){}var sb=document.querySelector('.player[data-src*="mivoxera"] [data-play]');if(sb)setTimeout(function(){sb.__direct=1;sb.click()},300)}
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
    var V=cfg.video;var PG=!TESTW&&V&&V.provider==='playgama'&&/^p_[0-9a-f-]{20,}$/.test(V.clid||'');if(!cfg.enabled||!V||!V.enabled||!(V.vast||PG)||optedOut()||isOwner()||(navigator.webdriver&&!/dwtest=1/.test(location.search)))return;
    var EVERY=Math.max(1,+V.every_min||10)*60;if(/[?&]dwtest=1/.test(location.search))EVERY=8;if(QUICK)EVERY=40;var cur=EVERY,played=0,busy=false,ok=(V.slugs||['dusk-pass']);
    // second source: a VAST tag. It is asked only when the first source has no video, is prepared in the background, and unsuitable ads are refused.
    var hv=null,hvWait=null,hvNext=0,hvLib=null;
    function hvAsk(ms,cb){
      if(!V.vast){cb(false);return}
      if(DEMO){hv={ad:{url:DEMOV,imp:[],tr:{},ct:[],err:[],click:'',skip:5},at:Date.now()};L('second source ready');cb(true);return}
      if(hv&&Date.now()-hv.at<300000){cb(true);return}
      hv=null;var told=false,tell=function(v){if(told)return;told=true;cb(v)};setTimeout(function(){tell(false)},ms);
      if(!hvWait){
        if(Date.now()<hvNext){tell(false);return}
        hvLib=hvLib||new Promise(function(res,rej){var t=document.createElement('script');t.src='/assets/dwvast.js?v=2';t.onload=res;t.onerror=function(){hvLib=null;rej(Error('reader not loaded'))};document.head.appendChild(t)});
        hvWait=hvLib.then(function(){return window.DWVast.load(V.vast)}).then(function(ad){var b=window.DWVast.bad(ad);if(b)throw Error('refused: '+b);hv={ad:ad,at:Date.now()};L('second source ready');return true}).catch(function(e){L('second source:',e&&e.message||e);hvNext=Date.now()+(QUICK?5000:60000);return false}).then(function(v){hvWait=null;return v})}
      hvWait.then(tell)}
    // plays the prepared video inside the player; end(noad)
    function hvPlay(p,label,end){
      var ad=hv&&hv.ad,done=false,shown=false;hv=null;if(!ad){end(true);return}
      var box=document.createElement('div');box.className='vbreak';box.style.zIndex=30;
      box.innerHTML='<div class="vl"></div><video playsinline></video><button disabled>Ad</button>';box.firstChild.textContent=DEMO?'TEST VIDEO \u00b7 not a real ad':label;p.appendChild(box);
      var v=box.querySelector('video'),b=box.querySelector('button'),q=[0,0,0],wait=ad.skip||5,to=setTimeout(function(){fin(true)},9000);
      function fin(noad){if(done)return;done=true;clearTimeout(to);clearInterval(tm);v.pause();v.removeAttribute('src');v.load();box.remove();if(noad&&!shown)ping(ad.err.map(function(u){return u.replace(/\[ERRORCODE\]/g,'405')}));else lastAd=Date.now();end(noad===true&&!shown)}
      function ui(){var left=Math.ceil(wait-v.currentTime);if(left>0){b.disabled=true;b.textContent='Skip in '+left}else{b.disabled=false;b.textContent='Skip ad'}}
      var tm=setInterval(function(){if(shown)ui()},250);
      v.src=ad.url;v.play().catch(function(e){if(e&&e.name==='NotAllowedError'){v.muted=true;return v.play()}throw e}).then(function(){if(done)return;shown=true;clearTimeout(to);ping(ad.imp);ping(ad.tr.creativeView);ping(ad.tr.start);L('second source showing');ui()}).catch(function(){fin(true)});
      v.ontimeupdate=function(){if(!shown)return;var f=v.currentTime/(v.duration||1e9);[[.25,'firstQuartile'],[.5,'midpoint'],[.75,'thirdQuartile']].forEach(function(x,i){if(!q[i]&&f>=x[0]){q[i]=1;ping(ad.tr[x[1]])}})};
      v.onended=function(){ping(ad.tr.complete);fin()};v.onerror=function(){fin(true)};
      v.onclick=function(){if(shown&&/^https?:/.test(ad.click)){ping(ad.ct);window.open(ad.click,'_blank','noopener')}};
      b.onclick=function(){if(!b.disabled){ping(ad.tr.skip);fin()}}}
    var pgInit=null;
    function pgLoad(){
      if(pgInit)return pgInit;
      pgInit=new Promise(function(res,rej){var t=document.createElement('script');t.src='https://playgama.com/ads/v0.3.js?clid='+encodeURIComponent(V.clid);t.async=true;
        t.onload=function(){try{Promise.resolve(window.pgAds.init()).then(res,rej)}catch(e){rej(e)}};t.onerror=rej;document.head.appendChild(t)});
      pgInit.catch(function(){pgInit=null});return pgInit}
    var held={},wait={};
    var DEMOV='/assets/video/ruinwatch-loop.mp4',chip=null;if(QUICK){chip=document.createElement('div');chip.style.cssText='position:fixed;left:12px;bottom:12px;z-index:2147483000;background:#0b0e1aee;color:#ffd27a;border:1px solid #ffd27a88;border-radius:10px;padding:8px 13px;font:700 13px system-ui;pointer-events:none;max-width:80vw';chip.textContent=DEMO?'Test video: press Play':'HilltopAds test: press Play';document.body.appendChild(chip)}
    function say2(a){if(!chip)return;var t=a.join(' ');if(/second source/.test(t))chip.textContent=(DEMO?'Test video: ':'HilltopAds test: ')+(/empty/.test(t)?'they sent no ad':/refused/.test(t)?t.replace(/.*refused/,'ad refused'):/showing/.test(t)?'ad is playing':/ready/.test(t)?'ad arrived':t.replace(/.*second source:?/,'problem -'))+'  ('+new Date().toLocaleTimeString()+')'}
    function L(){say2([].slice.call(arguments));try{console.log.apply(console,['[Duskway ads]'].concat([].slice.call(arguments)))}catch(e){}}
    // asks for an ad in the background; cb(true) when one is ready to show. The game keeps running and stays in full screen meanwhile.
    function pgAsk(type,ms,cb){
      if(!PG){cb(false);return}
      var h=held[type];if(h&&h.ad.state!=='closed'&&h.ad.state!=='empty'&&Date.now()-h.at<600000){cb(true);return}
      held[type]=null;var told=false,tell=function(v){if(told)return;told=true;cb(v)};setTimeout(function(){tell(false)},ms);
      if(wait[type]){wait[type].push(tell);return}
      var W=wait[type]=[tell],done=function(v){if(wait[type]!==W)return;wait[type]=null;W.forEach(function(f){f(v)})};
      setTimeout(function(){done(false)},20000);
      pgLoad().then(function(){var pl=document.querySelector('.player');try{window.pgAds.setGameId(pl&&pl.getAttribute('data-slug')||undefined)}catch(e){}return window.pgAds.requestOutOfPageAd(type)}).then(function(ad){
        var got=function(){if(held[type]&&held[type].ad===ad)return;held[type]={ad:ad,at:Date.now()};L(type,'ready');done(true)};
        ad.addEventListener('ready',got);
        ad.addEventListener('empty',function(){L(type,'none available');if(held[type]&&held[type].ad===ad)held[type]=null;done(false)});
        if(ad.state==='ready')got();else if(ad.state==='empty')done(false);
      }).catch(function(e){L('error',e&&e.message||e);done(false)})}
    // shows the waiting ad; end(noad, given)
    function pgPlay(type,end){
      var h=held[type],fin=false,given=false;held[type]=null;
      function finish(noad){if(fin)return;fin=true;end(noad,given)}
      if(!h){finish(true);return}
      h.ad.addEventListener('rewarded',function(){given=true;L('rewarded')});
      h.ad.addEventListener('closed',function(){L(type,'closed');lastAd=Date.now();finish()});
      try{h.ad.show();lastAd=Date.now();L(type,'showing')}catch(e){L('show error',e);finish(true)}}
    function pgShow(end){pgPlay('interstitial',end)}
    function ping(a){(a||[]).forEach(function(u){try{new Image().src=u}catch(e){}})}
    function fsNow(){return document.fullscreenElement||document.webkitFullscreenElement}
    function leaveFs(p,iframe,cb){var tries=0;if(!fsNow()){cb(true);return}
      (function tryExit(){
        if(!fsNow()){setTimeout(function(){cb(true)},150);return}
        if(tries++>=5){L('could not leave fullscreen, skipping this ad');cb(false);return}
        try{iframe.contentWindow.postMessage({dw:'exitfs'},'*')}catch(e){}
        try{var q=(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(q&&q.catch)q.catch(function(e){L('exit failed: '+(e&&e.message))})}catch(e){L('exit threw')}
        setTimeout(tryExit,350)})()}
    function backFs(p,title,label,cb){var r=document.createElement('div');r.className='vbreak';r.style.zIndex=30;r.innerHTML='<div class="vl"></div><button></button>';
      r.firstChild.textContent=title;r.lastChild.textContent=label;p.appendChild(r);
      r.lastChild.onclick=function(){r.remove();try{(p.requestFullscreen||p.webkitRequestFullscreen).call(p)}catch(e){}cb()}}
    // an ad before a game: never before the very first game on this browser, and at most one every 10 minutes. If none is ready within 3 seconds the game simply starts.
    preroll=function(p,start){
      var test=QUICK||/[?&]dwtest=1/.test(location.search),s={n:0,t:0};try{s=JSON.parse(localStorage.getItem('dw_pre'))||s}catch(e){}
      function keep(){try{localStorage.setItem('dw_pre',JSON.stringify(s))}catch(e){}}
      s.n++;keep();if(!test&&(s.n<2||Date.now()-s.t<600000)){start();return}
      pgAsk('interstitial_preroll',2500,function(yes){
        if(!yes){hvAsk(PG?1500:3000,function(y2){if(!y2||document.hidden||!p.isConnected){start();return}s.t=Date.now();keep();hvPlay(p,'AD \u00b7 your game starts next',function(){start()})});return}
        if(document.hidden||!p.isConnected){start();return}
        s.t=Date.now();keep();var box=document.createElement('div');box.className='vbreak vpg';box.innerHTML='<div class="vl">AD · your game starts next</div>';p.appendChild(box);p.__adwait=true;p.classList.add('adhold');
        pgPlay('interstitial_preroll',function(noad){p.__adwait=false;p.classList.remove('adhold');box.remove();
          if(!noad&&coarse){var r=document.createElement('div');r.className='vbreak';r.style.zIndex=30;r.innerHTML='<div class="vl">READY</div><button>Start the game</button>';p.appendChild(r);r.lastChild.onclick=function(){r.remove();start()}}else start()})})};
    // "watch a video, get one more life": the game asks, the player decides. Not offered when this round ends with an ordinary ad anyway.
    if(PG)addEventListener('message',function(e){var d=e.data;if(!d||d.dw!=='rw'||!d.q)return;
      var p=document.querySelector('.player'),f=p&&p.querySelector('iframe');if(!f||e.source!==f.contentWindow)return;
      function say(a){try{f.contentWindow.postMessage({dw:'rw',a:a},'*')}catch(x){}}
      if(d.q==='get'){var sl=p.getAttribute('data-slug'),n=Math.max(1,+((V.rounds_by||{})[sl])||2);
        if(busy||((rcount[sl]||0)+1>=n&&Date.now()-lastM>=45000)){say('none');return}
        pgAsk('rewarded',12000,function(y){say(y?'ready':'none')});return}
      if(d.q==='show'){if(busy||!held.rewarded){say('none');return}busy=true;var wasFs=!!fsNow();p.__adwait=true;p.classList.add('adhold');
        try{f.contentWindow.postMessage({dw:'ask'},'*')}catch(x){}
        leaveFs(p,f,function(ok){var fin=function(noad,given){p.__adwait=false;p.classList.remove('adhold');busy=false;if(!noad){played=0;lastM=Date.now()}
            try{f.contentWindow.postMessage({dw:'noad'},'*')}catch(x){}setTimeout(function(){say(given?'given':'none')},60)};
          if(!ok){fin(true,false);return}
          pgPlay('rewarded',function(noad,given){if(wasFs)backFs(p,given?'THANKS! YOUR REWARD IS READY':'NO REWARD THIS TIME','Continue in fullscreen',function(){fin(noad,given)});else fin(noad,given)})})}});
    function showBreak(p,round){
      if(busy)return;var iframe=p.querySelector('iframe');if(!iframe)return;busy=true;
      var t0=Date.now(),src='pg';
      // no video: nothing happens on screen, try again in two minutes. A video that comes too late after a round waits for the next pause.
      function got(yes){if(!yes||document.hidden||!iframe.isConnected||(round&&!onlyRound(p)&&Date.now()-t0>4000)){busy=false;if(!yes)played=Math.min(played,Math.max(0,cur-120));return}ask()}
      if(PG&&round&&!onlyRound(p))hvAsk(15000,function(){});   // short pause: have the second one ready in time
      pgAsk('interstitial',round&&!onlyRound(p)?3500:15000,function(yes){if(yes){got(true);return}src='hv';hvAsk(6000,got)});
      function ask(){
      var asked=false;function onAns(e){if(!e.data||e.data.dw!=='ans'||asked)return;asked=true;removeEventListener('message',onAns);clearTimeout(ta);if(e.data.can)go();else{busy=false;played=Math.max(0,cur-60)}}
      addEventListener('message',onAns);var ta=setTimeout(function(){removeEventListener('message',onAns);busy=false;played=Math.max(0,cur-60)},800);
      try{iframe.contentWindow.postMessage({dw:'ask'},'*')}catch(e){busy=false;played=Math.max(0,cur-60);return}
      function go(){
      var done=false,wasFs=false,box=document.createElement('div');box.className='vbreak vpg';box.innerHTML='<div class="vl">Ad break \u00b7 loading\u2026</div>';p.appendChild(box);
      function end(noad){if(done)return;done=true;p.__adwait=false;p.classList.remove('adhold');box.remove();busy=false;played=0;try{iframe.contentWindow.postMessage({dw:noad===true?'noad':'done'},'*')}catch(e){}}
      function after(noad){box.remove();if(wasFs)backFs(p,noad===true?'BACK TO THE GAME':'AD FINISHED','Continue in fullscreen',function(){end(noad)});else end(noad)}
      if(src==='hv'){var fe=fsNow();if(fe&&(fe===p||fe.contains(p))){hvPlay(p,'AD \u00b7 your game is paused',end);return}
        wasFs=!!fe;leaveFs(p,iframe,function(ok){if(!ok){end(true);return}hvPlay(p,'AD \u00b7 your game is paused',after)});return}
      wasFs=!!fsNow();p.__adwait=true;p.classList.add('adhold');
      leaveFs(p,iframe,function(ok){if(!ok){end(true);return}pgShow(after)});
      }
      }
    }
    // games that must never stop in the middle (a live match with friends): only after a match, and not more often than their own minutes
    var lastAd=Date.now();function onlyRound(p){return (V.round_only||[]).indexOf(p.getAttribute('data-slug'))>=0}
    function every(sl){return QUICK||/[?&]dwtest=1/.test(location.search)?EVERY:Math.max(1,+(V.every_by||{})[sl]||+V.every_min||10)*60}
    // round-end ad break: games post {dw:'round'} (or {dw:'match'}) when a round ends; every Nth finished round gets an ad (N per game in rounds_by)
    var lastM=0,rcount={};
    addEventListener('message',function(e){var d=e.data;if(!d||(d.dw!=='round'&&d.dw!=='match'))return;var p=document.querySelector('.player');if(!p||!p.querySelector('iframe')||e.source!==p.querySelector('iframe').contentWindow)return;
      if(onlyRound(p)){if(!busy&&Date.now()-lastAd>every(p.getAttribute('data-slug'))*1000)showBreak(p,true);return}
      var sl=p.getAttribute('data-slug'),n=Math.max(1,+((V.rounds_by||{})[sl])||2);rcount[sl]=(rcount[sl]||0)+1;
      if(rcount[sl]<n||busy)return;var now=Date.now();if(now-lastM<45000)return;rcount[sl]=0;lastM=now;showBreak(p,true)});
    setInterval(function(){
      var p=document.querySelector('.player');if(!p||document.hidden||busy)return;
      var f=p.querySelector('iframe');if(!f||ok.indexOf(p.getAttribute('data-slug'))<0&&ok.indexOf('*')<0)return;
      if(onlyRound(p))return;var ev=every(p.getAttribute('data-slug'));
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

// medals and days in a row: read from this browser only (written by dwplus.js inside the games)
(function(){function J(k){try{return JSON.parse(localStorage.getItem(k)||'null')||{}}catch(e){return {}}}
  var C=[['#f0b483','#a8602c','#6d3613'],['#f6f8fb','#a9b5c4','#5d6a7b'],['#ffe89a','#eea820','#8d5a06']],B=['Bronze','Silver','Gold'];
  function svg(i,z){var h=C[i],d='dwg'+i+z;return '<svg width="'+z+'" height="'+z+'" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="'+d+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+h[0]+'"/><stop offset="1" stop-color="'+h[1]+'"/></linearGradient></defs><path d="M11 1h10l5 13-8 4z" fill="#d8434f"/><path d="M37 1H27l-5 13 8 4z" fill="#3f6fd8"/><circle cx="24" cy="29" r="16.5" fill="'+h[2]+'"/><circle cx="24" cy="28" r="15.5" fill="url(#'+d+')"/><path d="M24 19.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.800-5.2 2.8 1-5.900-4.3-4.1 5.900-.8z" fill="'+h[2]+'" fill-opacity=".72"/></svg>'}
  function show(){var m=J('dw_medals'),d=J('dw_days');
    document.querySelectorAll('.gcard,.rtile').forEach(function(c){var s=(c.getAttribute('href')||'').split('/')[2],n=m[s],o=c.querySelector('.gmed');if(o)o.remove();if(!(n>=1&&n<=3))return;var e=document.createElement('i');e.className='gmed';e.title=B[n-1]+' medal';e.innerHTML=svg(n-1,c.classList.contains('rtile')?26:34);c.appendChild(e)});
    var g=document.getElementById('grid');if(!g)return;var b=document.getElementById('myprog'),t=[0,0,0];Object.keys(m).forEach(function(k){if(m[k]>=1&&m[k]<=3)t[m[k]-1]++});
    var now=new Date(),y=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1),f=function(x){return x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate()},days=(d.last===f(now)||d.last===f(y))?+d.n||0:0;
    if(!(t[0]+t[1]+t[2])&&days<2){if(b)b.remove();return}
    if(!b){b=document.createElement('div');b.id='myprog';g.parentNode.insertBefore(b,g)}
    b.innerHTML='<b>Your progress</b>'+(days?'<span>'+(days===1?'Played today':days+' days in a row')+'</span>':'')+t.map(function(n,i){return '<span>'+svg(i,24)+n+' '+B[i].toLowerCase()+'</span>'}).join('')}
  show();addEventListener('pageshow',show);addEventListener('storage',function(e){if(/^dw_(medals|days)$/.test(e.key||''))show()});
})();
