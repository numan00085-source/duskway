import base64,glob,re
R='/home/claude/ruinwatch/';b=lambda p,m:f'data:{m};base64,'+base64.b64encode(open(R+p,'rb').read()).decode()
fo=lambda w:glob.glob(R+f'work/f/*barlow-semi*/package/files/barlow-semi-condensed-latin-{w}-normal.woff2')[0].replace(R,'')
t=open(R+'src/index.html').read();logo=open(R+'work/logo.svg').read()
def r(a,c,n=1):
    global t
    assert t.count(a)>=1,a;t=t.replace(a,c)
r("panes=['menu','opts','soon']","panes=['menu','opts','soon','modes','tmn','nam','lobby']")
r("else if(pane=='opts'&&(e.key=='ArrowDown'","else if(pane=='modes'&&(e.key=='ArrowDown'||e.key=='ArrowUp')){e.preventDefault();const f=[...$('modes').querySelectorAll('button')],i=f.indexOf(document.activeElement);f[(i+(e.key=='ArrowDown'?1:-1)+f.length)%f.length].focus()}\n  else if(pane=='opts'&&(e.key=='ArrowDown'")
# settings: enemy skill, turn speed
r('<button class="back" id="b1">Back</button>','<div class="row"><span id="skl">Enemy skill</span><div class="seg" role="group" aria-labelledby="skl"><button data-e="easy">Easy</button><button data-e="mid">Normal</button><button data-e="hard">Hard</button></div></div>\n<div class="row"><span id="scl">Scarf</span><div class="sw seg" role="group" aria-labelledby="scl"><button data-c="0" style="--c:#b02430" aria-label="Dawn red"></button><button data-c="1" style="--c:#1fa79a" aria-label="Sea green"></button><button data-c="2" style="--c:#7d55d6" aria-label="Violet"></button><button data-c="3" style="--c:#86a82c" aria-label="Moss"></button></div></div>\n<div class="row"><span id="vwl">View</span><div class="seg" role="group" aria-labelledby="vwl"><button data-v="tp">Third person</button><button data-v="fp">First person</button></div></div>\n<div class="row"><span>Controls</span><div class="seg"><button id="ctl1">Buttons, keys, turn speed</button></div></div>\n<div class="bk"><button class="back" id="b1">Back</button><a href="credits.txt" target="_blank" rel="noopener">Credits</a></div>')
t=t.replace('<section class="pane" id="soon"',open(R+'game/page/team.html').read()+'<section class="pane" id="soon"');i=t.index('<section class="pane" id="soon"');j=t.index('</section>',i)+10
t=t[:i]+'<section class="pane" id="soon" aria-live="polite" inert>\n<h2 id="sooh">Could not open the game</h2>\n<p id="soop"></p>\n<button class="back" id="b2">Back to the menu</button>\n</section>'+t[j:]
r("const S={vol:60,mute:false,g:'auto',m:RM?0:1};","const S={vol:60,mute:false,g:'auto',m:RM?0:1,e:'mid',sens:100,v:'tp',n:'',c:0};")
r("document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m==S.m))};","document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m==S.m));document.querySelectorAll('[data-e]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e==S.e));document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==S.v));document.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c==S.c))};")
r("if(b.dataset.g){S.g=b.dataset.g;scale=1;resize()}else S.m=+b.dataset.m;","if(b.dataset.g){S.g=b.dataset.g;scale=1;resize()}else if(b.dataset.e)S.e=b.dataset.e;else if(b.dataset.v)S.v=b.dataset.v;else if(b.dataset.c)S.c=+b.dataset.c;else S.m=+b.dataset.m;")
r("document.querySelector('[data-m][aria-pressed=true]'),$('b1')]","document.querySelector('[data-m][aria-pressed=true]'),document.querySelector('[data-e][aria-pressed=true]'),document.querySelector('[data-c][aria-pressed=true]'),document.querySelector('[data-v][aria-pressed=true]'),$('b1')]").__class__
r("+d+4)%4].focus()","+d+f.length)%f.length].focus()")
i=t.index("$('go').onclick=async");j=t.index("$('set').onclick")
t=t[:i]+"""let off=false;
"""+open(R+'game/page/team.js').read()+"""
$('go').onclick=()=>{if(busy)return;show('modes','msolo')};
async function launch(job){if(busy&&!job)return;busy=true;playing=true;rise();ui.style.transition='opacity .5s';ui.style.opacity=0;ui.inert=true;pushTo=1;const mod=mods();mod.catch(()=>{modP=null});await wait(S.m?1000:150);$('veil').classList.add('on');await wait(S.m?650:200);
  const home=to=>{off=false;playing=false;push=pushTo=0;intro=.4;dirty=true;ui.inert=false;ui.style.opacity=1;busy=false;if(to=='team'&&net&&!net.closed){show('lobby',net.host?'lgo':'b5');roster()}else{net=null;show('menu','go')}setVol();segs()};
  try{const m=await mod;off=true;if(ac)out.gain.setTargetAtTime(0,ac.currentTime,.4);await m.play(S,{save,back:home},job);$('veil').classList.remove('on')}
  catch(e){console.error(e);const lost=e&&e.message=='host';off=false;playing=false;document.body.classList.remove('ingame');$('load').hidden=true;const mm=e&&e.message=='match';if(mm&&net&&!net.closed){net.back();home('team');$('lm').textContent='Could not reach the match. Please try again.';$('lm').classList.add('bad');$('veil').classList.remove('on');return}if(!lost&&job&&job.team)job.team.leave();net=null;$('sooh').textContent=lost?'The host left':mm?'Could not reach the match':'Could not open the game';$('soop').textContent=mm?'The connection to your team was lost. Please try again.':lost?'The team was closed before the match began.':/webgl/i.test(e&&e.message||'')?'This browser has no 3D graphics (WebGL), and the game needs it.':'Something stopped it from loading. Check your connection and try again.';show('soon','b2');push=pushTo=0;intro=.35;dirty=true;$('veil').classList.remove('on');ui.inert=false;ui.style.opacity=1;busy=false}};
"""+t[j:]
r("$('b1').onclick=()=>{tick(360);show('menu','set')};","$('b1').onclick=()=>{tick(360);show('menu','set');if(modP)modP.then(m=>{if(m.stale())location.reload()}).catch(()=>{})};$('ctl1').onclick=()=>{tick(420);import('/src/layout.ts').then(m=>m.controls(S,save,()=>$('ctl1').focus()))};")
r("document.querySelectorAll('.seg button').forEach(","document.querySelectorAll('#opts .seg button:not(#ctl1)').forEach(")
r("if(!draw||document.hidden)return;","if(!draw||document.hidden||off)return;")
r("if(busy)return;\n  if(e.key=='Escape'","if(busy||off)return;\n  if(e.key=='Escape'")
r("setTimeout(boom,9000","setTimeout(boom,9000").__class__
r("const boom=()=>{if(!document.hidden)","const boom=()=>{if(!document.hidden&&!off)")
r("addEventListener('pointerdown',audio);addEventListener('keydown',audio);","addEventListener('pointerdown',()=>off||audio());addEventListener('keydown',()=>off||audio());")
r("document.hidden?ac.suspend():ac.resume()","document.hidden||off?ac.suspend():ac.resume()")
r('Early preview: the first battlefield is not built yet.','You jump from a plane onto an island with 39 other soldiers, find guns and armor in the houses, stay inside the shrinking zone and try to be the last one standing. Play solo, duo or squad against other players who press play at the same time, or make a team with friends and a team code. Bots fill the empty seats. Similar to other battle royale games.')
r('Start screen for Ruinwatch, a soldier action browser game by Duskway.','Ruinwatch, a third-person battle royale browser game by Duskway.')
r('</script>\n</body></html>','</script>\n'+open(R+'game/page/hud.html').read()+'\n</body></html>')
ids=iter(range(9)) 
l2=logo.replace('id="logo"','').replace('role="img" aria-label="Ruinwatch"','aria-hidden="true"');l2=re.sub(r'id="(lg|ru|kb|k\d+)"',r'id="z\1"',l2);l2=re.sub(r'#(lg|ru|kb|k\d+)\b',r'#z\1',l2)
for k,v in {'F5':b(fo(500),'font/woff2'),'F6':b(fo(600),'font/woff2'),'LOGO2':l2,'LOGO':logo,'BG':b('work/bg.jpg','image/jpeg'),'SOL':b('work/sol.webp','image/webp'),'STILL':b('work/still.jpg','image/jpeg')}.items(): t=t.replace(f'@@{k}@@',v)
r('<main id="ui"','<style>#logo{transition:width .35s}#ui:has(#opts:not([inert])) #logo{width:min(24vw,280px,24vh)}.bk{display:flex;align-items:baseline;gap:28px}.bk a{color:var(--dim);font-size:15px;text-underline-offset:3px}@media(max-height:500px){#ui:has(#opts:not([inert])){gap:10px}#ui:has(#opts:not([inert])) #logo{width:17vh}#opts .row{margin-block:3px;min-height:0}#opts .seg button{padding-block:5px;min-height:0}#opts .back{margin-top:4px;padding-block:4px}}</style>\n<main id="ui"')
# the script becomes a module so the build can follow the import
k=t.index('<script>\n{');t=t[:k]+'<script type="module">\n{'+t[k+len('<script>\n{'):]
r('<title>Ruinwatch</title>','<title>Ruinwatch</title>\n<link rel="icon" type="image/png" href="/icon.png">\n<link rel="apple-touch-icon" href="/icon.png">')
open(R+'game/index.html','w').write(t);print(len(t)//1024,'KB')
