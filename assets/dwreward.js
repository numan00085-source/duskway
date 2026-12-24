/* "Watch a video, get one more life". A game calls DWReward.offer({at:<the Play again button>, label:'...', note:'...', give:function(){...}}) when a run ends.
   The button appears only when the website really has a video ready, always under the normal button, and the prize is given only after the ad network says the video was watched. */
(function(){
  var cur=null;function send(q){try{parent.postMessage({dw:'rw',q:q},'*')}catch(e){}}
  function clear(){if(cur&&cur.el)cur.el.remove();cur=null}
  function show(){
    if(!cur||cur.el||!cur.o.at.offsetParent)return;var b=document.createElement('div');b.className='dwrw';
    b.style.cssText='margin:20px auto 0;max-width:300px;text-align:center;font:600 13px/1.4 system-ui,sans-serif';
    b.innerHTML='<button type="button" style="all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:10px;padding:11px 20px;border-radius:14px;background:#14342a;color:#d9ffe9;border:2px solid #3fd48a;font:800 16px/1.2 system-ui,sans-serif"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;width:22px;height:22px;stroke:none"><circle cx="12" cy="12" r="10" style="fill:none;stroke:#3fd48a;stroke-width:2.6"/><path d="M9.5 7.5v9l7-4.5z" style="fill:#3fd48a;stroke:none"/></svg><span></span></button><div style="margin-top:7px;opacity:.85"></div>';
    b.querySelector('span').textContent=cur.o.label;b.lastChild.textContent=cur.o.note;
    b.firstChild.onclick=function(e){e.stopPropagation();if(!cur||cur.go)return;cur.go=true;b.firstChild.style.opacity=.6;send('show')};
    cur.el=b;(cur.o.at.closest('.btns')||cur.o.at).insertAdjacentElement('afterend',b)}
  addEventListener('message',function(e){if(e.source!==parent)return;var d=e.data;if(!d||d.dw!=='rw'||!d.a||!cur)return;
    if(d.a==='ready')show();
    else if(d.a==='given'){var g=cur.o.give;clear();g()}
    else if(d.a==='none')clear()});
  window.DWReward={offer:function(o){clear();if(parent===window)return;cur={o:o};send('get')},clear:clear}
})();
