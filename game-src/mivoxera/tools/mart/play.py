from h import P
from PIL import Image
p=P(1366,660);p.mart()
p.g.screenshot(path='q0.png');print(p.ev("document.querySelector('.dmd').innerText"))
p.ev("""()=>{window.bot=(night,secs,run)=>{const w=__mvx.world,d=w.dbg,K=__mvx.ctx.input,log=[];d.begin(night);let path=[],re=0,ls=-1,T=0,mx=0;K.enabled=true;
 for(let i=0;i<secs/.05;i++){T+=.05;if(d.st!=='play'){log.push([+T.toFixed(1),d.st]);break}re-=.05;const p=d.player.pos;let g=null,bd=1e9;d.items.forEach((q,k)=>{if(d.mask>>k&1)return;const r=Math.hypot(q.x-p.x,q.z-p.z);if(r<bd){bd=r;g=[q.x,q.z,k]}});if(!g)g=[0,37,-1];
 if(re<=0){path=d.plan.path(p.x,p.z,g[0],Math.min(35.4,g[1]));re=.5}const q=path.length?path[0]:g;if(Math.hypot(q[0]-p.x,q[1]-p.z)<.4&&path.length>1)path.shift();const t=path.length?path[0]:g;const tt=(g[2]<0&&Math.hypot(p.x,p.z-35.4)<1.2)?[0,38]:t;d.yaw=Math.atan2(-(tt[0]-p.x),-(tt[1]-p.z));K.keys.clear();K.keys.add('KeyW');if(run&&d.ai.s===2)K.keys.add('ShiftLeft');
 if(g[2]>=0&&bd<1.6){d.yaw=Math.atan2(-(d.items[g[2]].m.position.x-p.x),-(d.items[g[2]].m.position.z-p.z));K.interact=true;K.keys.clear()}
 const m0=d.mask;w.update(.05);if(d.mask!==m0)log.push([+T.toFixed(1),'item',d.mask]);if(d.ai.s!==ls){ls=d.ai.s;log.push([+T.toFixed(1),'ai'+ls,+Math.hypot(d.gr.pos.x-p.x,d.gr.pos.z-p.z).toFixed(1)])}}K.keys.clear();return JSON.stringify(log)}}""")
for n in (1,1,3,5):
    print(n,p.ev("bot(%d,240,true)"%n))
    if p.ev("__mvx.world.dbg.st")=='dead':
        for k in range(5):p.shot(f'j{k}.jpg',[2,5,8,12,14][k])
        p.g.wait_for_timeout(200);p.ev("()=>{for(let i=0;i<40;i++)__mvx.world.update(.05)}");p.g.screenshot(path='q1.png')
    else:p.shot('e.jpg',2);p.g.screenshot(path='q2.png')
print(p.e[:5])
o=Image.new('RGB',(1920,1392))
for i in range(5):
    try:o.paste(Image.open(f'j{i}.jpg').resize((960,464)),(i%2*960,i//2*464))
    except Exception as e:print(e)
o.save('s.jpg',quality=88)
