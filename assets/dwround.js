/* Duskway round-end detector: tells the portal when a round/match/race ends so it can place an ad break at that natural pause.
   Added automatically to every game page by build.py. Games can also call parent.postMessage({dw:'round'},'*') themselves. */
(function(){
  if(window.__dwRound||window.parent===window)return;window.__dwRound=1;
  var END=/(game over|you win|you won|you lose|level complete|level cleared|solved|finish|crash|wrecked|victory|overrun|boom|again|fell|next level|next round|well done|results?\b|final score|time.s up|cleared|you got|nice shot)/i;
  var ID=/(ov|over|end|result|res|fin|final|win|lose|done|complete|solved|summary|modal|dialog|panel)/i;
  var NOT=/(^|[^a-z])(start|menu|ovs\b|pause|intro|home|settings|help|how)/i;
  var was=new WeakMap(),pending=new Set(),tm=0,last=0;
  function vis(el){var r=el.getBoundingClientRect();if(r.width<120||r.height<60)return false;var c=getComputedStyle(el);return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0.05}
  function looks(el){var k=(el.id||'')+' '+(typeof el.className==='string'?el.className:'');if(!ID.test(k)||NOT.test(k))return false;return END.test((el.innerText||'').slice(0,400))}
  function fire(){var n=Date.now();if(n-last<12000)return;last=n;try{parent.postMessage({dw:'round'},'*')}catch(e){}}
  function check(){tm=0;pending.forEach(function(el){var v=vis(el)&&looks(el),w=was.get(el);if(v&&!w)fire();was.set(el,v)});pending.clear()}
  function note(el){if(el&&el.nodeType===1&&el!==document.body&&el!==document.documentElement){pending.add(el);if(!tm)tm=setTimeout(check,350)}}
  new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='attributes')note(m.target);else{[].forEach.call(m.addedNodes,note)}})}).observe(document.documentElement,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true});
})();
