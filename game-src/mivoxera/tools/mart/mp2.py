from h import P
a=P(640,360,name='Alma',ws=True);a.mart();b=P(780,360,touch=True,name='Boris',ws=True,pw=a.pw);b.mart()
for q in(a,b):q.ev("()=>{window.__iv=setInterval(()=>{const w=__mvx.world;w.update(.1);__mvx.net.tick(.1,w.self())},100)}")
st="JSON.stringify({s:__mvx.net.status,host:__mvx.net.host,rem:[...__mvx.net.remotes.values()].map(r=>[r.name,r.m,r.vid,+r.av.root.position.x.toFixed(1),+r.av.root.position.z.toFixed(1)]),st:__mvx.world.dbg.st,n:__mvx.world.dbg.night,ph:__mvx.world.dbg.phase,m:__mvx.world.dbg.mask,gr:[__mvx.world.dbg.ai.s,+__mvx.world.dbg.gr.pos.x.toFixed(1),+__mvx.world.dbg.gr.pos.z.toFixed(1)],d:document.querySelector('.dmd').innerText.slice(0,120)})"
def show(t):print(t);print('  A',a.ev(st));print('  B',b.ev(st))
a.g.click('.dmd [data-a]');b.g.tap('.dmd [data-a]');b.g.wait_for_timeout(2500);show('start')
b.ev("()=>{const d=__mvx.world.dbg;d.player.teleport(new d.player.pos.constructor(0,0,14))}");a.ev("()=>{const d=__mvx.world.dbg;d.ai.calm=99}");b.g.wait_for_timeout(1500)
a.ev("()=>{const d=__mvx.world.dbg,r=[...__mvx.net.remotes.values()][0],p=r.av.root.position;d.ai.calm=0;d.gr.pos.set(p.x,0,p.z-4);d.ai.s=2;d.ai.who=r.id;d.ai.path=[];d.ai.lost=0}");b.g.wait_for_timeout(1200);show('catch')
b.g.wait_for_timeout(3500);show('card');b.shot('n4.jpg',1);b.g.screenshot(path='n4.png');b.g.wait_for_timeout(15000);show('back')
b.ev("()=>{const d=__mvx.world.dbg;d.ai.calm=99}");a.ev("()=>{const d=__mvx.world.dbg;d.ai.s=6;d.ai.t=0;d.ai.calm=99;}")
for i in range(5):
    (a if i%2 else b).ev("()=>{const d=__mvx.world.dbg,q=d.items[%d];d.player.teleport(new d.player.pos.constructor(q.x,0,q.z));d.yaw=Math.atan2(-(q.m.position.x-q.x),-(q.m.position.z-q.z))}"%i);b.g.wait_for_timeout(500);(a if i%2 else b).ev("()=>{__mvx.ctx.input.interact=true}");b.g.wait_for_timeout(500)
show('all items');
for q in (a,b):q.ev("()=>{const d=__mvx.world.dbg;d.player.teleport(new d.player.pos.constructor(0,0,35));d.yaw=Math.PI;__mvx.ctx.input.keys.add('KeyW')}")
b.g.wait_for_timeout(2500);show('exit');b.ev("()=>{__mvx.ctx.input.keys.clear()}");a.ev("()=>{__mvx.ctx.input.keys.clear()}")
b.ev("document.querySelector('.dmd [data-a]').click()");b.g.wait_for_timeout(1200);show('b next');a.ev("document.querySelector('.dmd [data-a]')?.click()");b.g.wait_for_timeout(1200);show('a next');print(a.e[:4],b.e[:4])
