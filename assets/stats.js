// Google Analytics (GA4): visits, countries, pages and games. Loaded only when an ID is set in site-config.json ("analytics": {"ga4": "G-..."}).
// Not counted: the owner's own browsers (/?noads=1), people who opted out, automatic test browsers, copies on other addresses. No ad features.
(function(){
  var id=window.DUSKWAY_GA||'',S=null;try{S=localStorage}catch(e){}
  function on(k){try{return S&&S.getItem(k)==='1'}catch(e){return false}}
  if(!/^G-[A-Z0-9]{6,14}$/.test(id)||navigator.webdriver||on('dw_me')||on('dw_optout')||navigator.globalPrivacyControl||!/^(duskwaygames\.com|duskway\.vercel\.app)$/.test(location.hostname))return;
  window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
  var off={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  gtag('consent','default',Object.assign({analytics_storage:'granted'},off));
  // Europe asks for permission before statistics cookies: there it counts without them
  gtag('consent','default',Object.assign({analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']},off));
  gtag('js',new Date());
  gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);
  // games: which one was started, and for how long it was open (1, 3, 5, 10, 20, 30, 60 minutes)
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-play],[data-trailer]');if(!t)return;
    if(t.hasAttribute('data-trailer')){gtag('event','trailer_open',{content_type:'trailer',content_id:t.getAttribute('data-name')});return}
    var p=t.closest('.player');if(!p||p.__counted)return;p.__counted=1;var g=p.getAttribute('data-slug')||p.getAttribute('data-title')||'';
    gtag('event','game_start',{content_type:'game',content_id:g});
    var sec=0,m=[1,3,5,10,20,30,60];setInterval(function(){if(document.hidden||!m.length)return;sec+=5;if(sec>=m[0]*60)gtag('event','game_play_'+m.shift()+'min',{content_type:'game',content_id:g})},5000)},true);
})();
