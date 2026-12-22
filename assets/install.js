// Install system. Each game page installs only that game (own name, own icon, own scope); every other page installs the Duskway website app.
(function(){
  var A=window.DWAPP||{k:'site',s:'duskway-site',t:'Duskway',i:'/assets/icon.svg'},D=document,H=D.documentElement;
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(function(){});
  var inApp=H.classList.contains('inapp'),inSiteCopy=location.pathname.indexOf('/app/')===0,onGame=A.k==='game';
  var ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(/macintosh/i.test(ua)&&navigator.maxTouchPoints>1),want=/[?&]install=1/.test(location.search);
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function el(c,h){var x=D.createElement('div');x.className=c;x.innerHTML=h;return x}
  function toast(t){var x=el('gtoast','');x.textContent=t;D.body.appendChild(x);setTimeout(function(){x.remove()},2800)}
  var P={dl:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',
    share:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>',
    plus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
    menu:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>'};
  // steps for browsers that only install from their own menu
  function steps(title){
    closeCard();
    var li=ios?'<li><i>'+P.share+'</i><span>Tap <b>Share</b> in your browser</span></li><li><i>'+P.plus+'</i><span>Tap <b>Add to Home Screen</b></span></li>'
      :'<li><i>'+P.menu+'</i><span>Open your browser menu</span></li><li><i>'+P.dl+'</i><span>Tap <b>Install app</b> or <b>Add to Home screen</b></span></li>';
    var m=el('gmodal dwsteps','<div role="dialog" aria-modal="true"><div class="dwi-h"><img src="'+A.i+'" alt="" width="64" height="64"><h3></h3></div><ol>'+li+'</ol><button class="btn">Got it</button></div>');
    m.querySelector('h3').textContent='Install '+title;m.onclick=function(e){if(e.target===m||e.target.tagName==='BUTTON')m.remove()};D.body.appendChild(m)}
  // install the app this page belongs to
  function installHere(){
    if(inApp){toast('Already installed');return}
    var dp=window.DWDP;
    if(dp){window.DWDP=null;dp.prompt();dp.userChoice.then(function(r){if(r&&r.outcome==='accepted')closeCard()},function(){});return}
    if(ios){steps(A.t);return}
    if(!onGame&&!inSiteCopy&&!navigator.install){location.href='/app/?install=1';return}
    if(typeof navigator.install==='function'){navigator.install().then(closeCard,function(e){if(!e||e.name!=='AbortError')steps(A.t)});return}
    steps(A.t)}
  window.DWInstall={
    // the download button above a game: always that game only
    game:function(slug){
      if(onGame&&A.s===slug&&!inSiteCopy){installHere();return}
      var u='/play/'+slug+'/?install=1';if(inApp)window.open(u,'_blank');else location.href=u},
    site:function(){if(onGame){location.href='/app/?install=1';return}installHere()}};
  addEventListener('appinstalled',function(){window.DWDP=null;closeCard();set(key,'1');toast(A.t+' is installed')});
  D.querySelectorAll('[data-getapp]').forEach(function(a){a.onclick=function(e){e.preventDefault();window.DWInstall.site()}});

  // one-time offer: once for the website, once for each game. Never while playing, never inside an installed app.
  var key='dw_offer_'+A.s,card=null;
  function closeCard(){if(card){var c=card;card=null;c.classList.remove('on');setTimeout(function(){c.remove()},350)}}
  function can(){return !!window.DWDP||typeof navigator.install==='function'||ios}
  function busy(){var c=D.getElementById('consent');return D.hidden||(c&&c.classList.contains('on'))||D.querySelector('.player iframe,.gmodal')||H.classList.contains('mfs-open')}
  function offer(){
    if(card)return;set(key,'1');
    card=el('dwinst','<button class="dwi-x" aria-label="Close">&#10005;</button><img class="dwi-ic" src="'+A.i+'" alt="" width="84" height="84"><div class="dwi-t"><b></b><p></p></div><div class="dwi-b"><button class="dwi-no">Not now</button><button class="dwi-ok">'+P.dl+'<span>Install</span></button></div>');
    card.setAttribute('role','dialog');card.setAttribute('aria-label','Install '+A.t);
    card.querySelector('b').textContent=onGame?'Get the '+A.t+' app':'Get the Duskway app';
    card.querySelector('p').textContent=onGame?'Installs only this game, with its own icon. Free, and always up to date.':'All our games, one tap away. Free, and always up to date.';
    card.querySelector('.dwi-x').onclick=card.querySelector('.dwi-no').onclick=closeCard;
    card.querySelector('.dwi-ok').onclick=installHere;
    D.body.appendChild(card);card.offsetWidth;card.classList.add('on')}
  if(inApp||(onGame&&inSiteCopy)||(navigator.webdriver&&!/dwtest=1/.test(location.search)))return;
  if(!want&&get(key))return;
  var t0=Date.now();
  (function tick(){
    if(card){if(D.querySelector('.player iframe'))closeCard();else setTimeout(tick,400);return}var w=Date.now()-t0;
    if(!busy()){
      if(want&&(can()||w>5000)){offer();return}
      if(!want&&w>2500&&can()){offer();return}
      if(!want&&get(key))return}
    if(w<600000)setTimeout(tick,500)})();
})();
