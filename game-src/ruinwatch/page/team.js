/* ---------- solo, duo or squad; a team code brings friends together ---------- */
const SEATC=['#f3b777','#5fd8c8','#bda2f5','#bfe06a'];let kind='duo',net=null,NM=null,playing=false,modP=null;
const nets=()=>NM||(NM=import('/src/net.ts'));const mods=()=>modP||(modP=import('/src/main.ts'));
const tm=(s,bad)=>{$('tmsg').textContent=s;$('tmsg').classList.toggle('bad',!!bad)};
/* the name of the site account comes first; guests get a name they can change */
const BADN=/(f+u+c+k|s+h+i+t|b+i+t+c+h|n+i+g+g|c+u+n+t|f+a+g|r+a+p+e|p+o+r+n|s+e+x|d+i+c+k|p+u+s+s+y|w+h+o+r+e|n+a+z+i|h+i+t+l+e+r)/i;
const okName=(v,n)=>{const s=String(v||'').replace(/[^\p{L}\p{M}\p{N}_ ]/gu,'').replace(/\s+/g,' ').trim().slice(0,n);return s&&!BADN.test(s.replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/[_ ]/g,''))?s:''};
const acct=()=>{try{return localStorage.getItem('mvx.token.v2')?okName(JSON.parse(localStorage.getItem('mvx.me.v2')||'null')?.display,18):''}catch{return''}};
function who(){const a=acct();if(!a&&!S.n){S.n='Rookie '+(100+Math.random()*900|0);save()}S.who=a||S.n;document.querySelectorAll('.who b').forEach(b=>b.textContent=S.who);$('nacc').hidden=!a;$('nfree').hidden=!!a;$('nacn').textContent=a;return S.who}
who();addEventListener('storage',who);addEventListener('focus',who);
/* meeting other people can be switched off: then it is bots only, or only the friends with our code */
const real=()=>{$('real').firstChild.textContent=S.off?'Other players are off. You only meet bots, and friends who have your code.':'Real players join while the plane flies. Bots take the empty seats.';$('real').lastChild.textContent=S.off?'Turn on':'Turn off'};real();$('real').lastChild.onclick=()=>{S.off=S.off?0:1;save();real()};
let from='modes';document.querySelectorAll('[data-nam]').forEach(b=>b.onclick=()=>{from=pane;who();$('nm').value=S.n||'';$('nmsg').textContent='';show('nam',acct()?'b6':'nm')});
$('b6').onclick=()=>{if(!acct()){const n=okName($('nm').value,14);if(!n){$('nmsg').textContent='Please choose another name.';$('nm').focus();return}S.n=n;save()}who();show(from,from=='modes'?'msolo':'qk')};
$('nm').onkeydown=e=>{if(e.key=='Enter')$('b6').click()};
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(busy)return;const k=b.dataset.k;who();if(k=='solo'){launch({kind:'solo',team:null,net:null,cfg:null});return}kind=k;$('tkh').textContent=k=='duo'?'Duo':'Squad';$('qks').textContent=S.off?'Bots play on your side.':k=='duo'?'We find a teammate for you. If nobody is free, a bot comes along.':'We find teammates for you. Bots fill the places nobody takes.';tm('');show('tmn','qk');nets().then(m=>{if(!m.online())tm('Playing with other people works in the game on the Duskway website.',true)});mods().catch(()=>{modP=null})});
$('qk').onclick=()=>{if(busy)return;who();launch({kind,team:null,net:null,cfg:null})};
$('b3').onclick=()=>show('menu','go');$('b4').onclick=()=>show('modes','msolo');
$('cd').oninput=()=>{const e=$('cd'),v=e.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);if(e.value!=v)e.value=v};
$('cd').onkeydown=e=>{if(e.key=='Enter')$('jn').click()};
const wire=n=>{net=n;n.onRoster=roster;n.onGo=async cfg=>{if(playing){const m=await mods();m.stop('team')}launch({kind:n.kind,team:n,net:null,cfg:null})};n.onEnd=()=>{net=null;show('tmn','qk');tm('The host closed the team.',true)}};
const need=async()=>{const m=await nets();if(!m.online()){tm('Playing with other people works in the game on the Duskway website.',true);return null}who();return m};
$('mk').onclick=async()=>{const m=await need();if(!m)return;const b=$('mk');b.disabled=true;tm('Making your team');const n=new m.Net();wire(n);try{await n.create(kind,S.who,S.c||0);show('lobby','lgo');roster()}catch{n.leave();net=null;tm('Could not reach the team server. Check your connection and try again.',true)}b.disabled=false};
$('jn').onclick=async()=>{const m=await need();if(!m)return;const c=m.cleanCode($('cd').value);if(c.length<6){tm('A team code has six letters and numbers.',true);$('cd').focus();return}const b=$('jn');b.disabled=true;tm('Looking for your team');const n=new m.Net();wire(n);
  try{await n.join(c,S.who,S.c||0);show('lobby','b5');roster()}catch(e){n.leave();net=null;tm({none:'No open team with this code. Check it with your friend.',full:'That team is already full.',busy:'That team is in a match right now. Try again when it ends.'}[e.message]||'Could not reach the team server. Check your connection and try again.',true)}b.disabled=false};
function roster(){const n=net;if(!n)return;const mx=n.kind=='duo'?2:4;$('lk').textContent=(n.kind=='duo'?'Duo':'Squad')+' team code';$('lc').textContent=n.code;let h='';for(let i=0;i<mx;i++){const m=n.mates.find(q=>q.s==i);const e=document.createElement('b');e.textContent=m?m.n:'';h+=m?`<li style="--c:${SEATC[i]}">${e.outerHTML}<span>${i==n.me?'You':''}${i==0?(i==n.me?', host':'Host'):''}</span></li>`:`<li class="no">Open place<span>${n.host?'Share the code':''}</span></li>`}$('ll').innerHTML=h;
  $('lgo').hidden=!n.host;const k=n.mates.length;$('lm').classList.remove('bad');$('lm').textContent=n.host?k<2?'Send the code to a friend. If you start alone, other players or bots take the open places.':k<mx?`${k} of ${mx} are here. Other players or bots take the open places.`:'Everyone is here.':'Waiting for the host to start.'}
$('lcp').onclick=async()=>{const t=net?.code||'';let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}$('lcp').textContent=ok?'Copied':'Select it';setTimeout(()=>$('lcp').textContent='Copy',1600)};
$('lgo').onclick=()=>{const n=net;if(!n||!n.host||busy)return;const cfg={seed:(Math.random()*2147483646)|0};n.go(cfg);launch({kind:n.kind,team:n,net:null,cfg:null})};
$('b5').onclick=()=>{net?.leave();net=null;show('tmn','qk');tm('')};
addEventListener('pagehide',()=>net?.leave());
