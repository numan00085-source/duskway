import sys;sys.path.insert(0,'/home/claude/qa')
from rw import *
import json
C="""(v)=>{const G=RW,m=G.me,b=m.b,c=G.cam;const cx=b.x+Math.sin(v.cy)*v.cd,cz=b.z+Math.cos(v.cy)*v.cd;c.fov=v.fov||38;c.updateProjectionMatrix();const s=v.sh||0;c.position.set(cx+Math.cos(v.cy)*s,b.y+v.ch,cz-Math.sin(v.cy)*s);c.rotation.set(v.cp||0,v.cy,0,'YXZ');c.updateMatrixWorld();G.camP.copy(c.position);G.fpv=0;G.scoped=false;G.stale=true;G.scenery(.0001);m.s.g.visible=true;G.stale=true;G.scenery(.0001);G.draw();return [b.x,b.y,b.z]}"""
with sync_playwright() as p:
    pg=open_(p,1600,900,g='high');pg.wait_for_timeout(2500);pg.evaluate("document.querySelector('#go').click()");pg.wait_for_timeout(500);launch(pg,'range') if pg.evaluate("!!document.querySelector('[data-k=range]')") else None
    pg.evaluate("()=>{RW.me.slots[0]=null;const d=[...RW.ids.values()].find(d=>d.k=='rifle');RW.take(RW.me,d);RW.me.equip(0)}");step(pg,1)
    pg.add_style_tag(content='#hud,#load,.hud{opacity:0!important}')
    i=0
    for x,z,face in ((-12,-152,-.5),(24,-150,-.5),(-60,-150,-.45)):
        pg.evaluate("([x,z,f])=>{const m=RW.me;m.b.x=x;m.b.z=z;m.b.y=RW.gy(x,z)+.1;m.b.vx=m.b.vy=m.b.vz=0;RW.yaw=f;RW.pitch=0;m.aim=true}",[x,z,face]);
        for k in range(10):pg.evaluate("f=>{RW.yaw=f;RW.pitch=0;RW.me.aim=true;RW.frame(1/30)}",face)
        for cy in (3.14,2.75):
            print(pg.evaluate(C,dict(cy=cy,cd=3.1,ch=1.35,sh=-.95,fov=42,cp=.03)));pg.evaluate(C,dict(cy=cy,cd=3.1,ch=1.35,sh=-.95,fov=42,cp=.03));pg.wait_for_timeout(100);pg.screenshot(path=f'/home/claude/ban/raw/ruinwatch_{i}.png',timeout=120000);i+=1
    print(pg.err[-2:])
