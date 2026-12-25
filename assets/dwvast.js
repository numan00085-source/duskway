/* Reads a VAST video tag, follows wrappers, and refuses ads that do not fit a games site. Used by site.js and by /adcheck/. */
(function(){
  var BAD=/casino|gambl|betting|\bbets?\b|\d+x?bet\b|1xbet|bet365|sportsbook|poker|roulette|jackpot|\bslots?\b|lottery|dating|hook-?up|flirt|single (wom|m)en|hot girls?|escort|porn|\bsex|xxx|\badult\b|nude|onlyfans|webcam|livejasmin|stripchat|viagra|erection|penis|\bcbd\b|cannabis|\bvape|vodka|whisk|\bvpn\b|antivirus|virus (found|detected)|pc cleaner|cleaner app|driver update|browser extension|crypto|bitcoin|forex|binary option|payday/i;
  // tells a blocked address (device, network or ad blocker) from an answer that the browser may not read (the server gives no permission)
  function get(u,step){return fetch(u,{credentials:'omit',referrerPolicy:'no-referrer-when-downgrade'}).catch(function(){var h='';try{h=new URL(u).hostname}catch(e){}
    return fetch(u,{mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer-when-downgrade'}).then(function(){throw Error('NOT ALLOWED to read '+h+' (step '+step+')')},function(){throw Error('BLOCKED address '+h+' (step '+step+')')})})}
  function xml(u,step){return get(u,step||1).then(function(r){if(!r.ok)throw Error('http '+r.status);return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/xml');if(d.querySelector('parsererror'))throw Error('unreadable answer');return d})}
  function all(d,q){return [].map.call(d.querySelectorAll(q),function(n){return n.textContent.trim()}).filter(Boolean)}
  function https(u){return u.replace(/^http:/,'https:')}
  function read(d,depth){
    var out={imp:all(d,'Impression'),tr:{},ct:all(d,'ClickTracking'),err:all(d,'Error'),text:all(d,'AdTitle').concat(all(d,'Description'),all(d,'Advertiser'),all(d,'AdSystem'))};
    [].forEach.call(d.querySelectorAll('Tracking'),function(t){var e=t.getAttribute('event');(out.tr[e]=out.tr[e]||[]).push(t.textContent.trim())});
    var w=d.querySelector('Wrapper VASTAdTagURI');
    if(w){if(depth>=4)throw Error('too many wrappers');return xml(https(w.textContent.trim()),depth+2).then(function(d2){return read(d2,depth+1)}).then(function(r){
      ['imp','ct','err','text'].forEach(function(k){r[k]=out[k].concat(r[k])});Object.keys(out.tr).forEach(function(k){r.tr[k]=out.tr[k].concat(r.tr[k]||[])});return r})}
    if(!d.querySelector('Ad'))throw Error('empty');
    var tv=document.createElement('video'),mf=[].filter.call(d.querySelectorAll('MediaFile'),function(m){var t=m.getAttribute('type')||'';return /^video\//.test(t)&&tv.canPlayType(t)&&!/streaming/.test(m.getAttribute('delivery')||'')&&!m.getAttribute('apiFramework')});
    if(!mf.length)throw Error('no playable video');
    mf.sort(function(a,b){return Math.abs((+a.getAttribute('width')||640)-854)-Math.abs((+b.getAttribute('width')||640)-854)});
    var l=d.querySelector('Linear'),so=(l&&l.getAttribute('skipoffset')||'').match(/^(\d+):(\d+):(\d+)/);
    out.url=https(mf[0].textContent.trim());out.click=all(d,'ClickThrough')[0]||'';out.skip=so?Math.min(30,+so[1]*3600+ +so[2]*60+ +so[3]):0;
    return Promise.resolve(out)}
  function bad(ad){var s=ad.text.join(' ')+' '+ad.click+' '+ad.url,m;try{s+=' '+decodeURIComponent(ad.click)}catch(e){}m=s.match(BAD);return m?m[0]:''}
  window.DWVast={load:function(u){return xml(u).then(function(d){return read(d,0)})},bad:bad};
})();
