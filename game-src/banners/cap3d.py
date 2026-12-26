from playwright.sync_api import sync_playwright
import sys
A=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"]
O='/home/claude/ban/raw/';U='http://127.0.0.1:5199/embed/%s/index.html'
D='#hud,#prog,#mute,.ov,#hint,#toast,#h,#bSnd,#bMute,.sm,.hud,.ped,.logo,#load,#nitro,[class*=dwp],[class*=dwg],[class*=dwb]{display:none!important}'
def night(g):
    g.goto(U%'night-highway');g.wait_for_function('window.__nh&&window.__nh.V',timeout=60000);g.wait_for_timeout(3000);g.evaluate("__nh.hold=1");g.add_style_tag(content=D+'#c{display:none!important}')
    g.evaluate("()=>{const k=__nh;k.start();k.P.x=.25;let n=0;while(k.P.t<7&&n++<1200){k.P.inv=1;k.P.x=.22;k.update(1/60)}k.P.inv=0;k.P.steer=-1;k.one=1;const V=k.V,r=V.R.render.bind(V.R);for(let i=0;i<4;i++)k.render(.2)}")
    for i,(dx,y,z,lx,f) in enumerate([(3.0,1.25,5.6,-1.2,40),(-3.3,1.35,5.2,1.6,42)]):
        g.evaluate("a=>{const k=__nh,V=k.V,R=V.R;const c=V.cam.clone();const h=V.hero||null;c.position.x+=a[0];c.position.y=V.cam.position.y-2.02+a[1];c.position.z+=(6.1-a[2])*-1;c.lookAt(V.cam.position.x+a[3],V.cam.position.y-1.1,V.cam.position.z-14);c.fov=a[4];c.updateProjectionMatrix();R.render(V.scene,c)}",[dx,y,z,lx,f]);g.screenshot(path=O+f'night-highway_{i}.png',timeout=120000)
def sky(g):
    exec(open('/tmp/SS2.py').read().split('with sync')[0].split('A=[')[1].split('\n',1)[1],globals())
    g.goto(U%'sky-stack');g.wait_for_function('window.__ss',timeout=60000);g.wait_for_timeout(1500);g.evaluate("__ss.start()");g.evaluate(AUTO,[9,.5]);g.evaluate(AUTO,[15,.25]);g.add_style_tag(content=D);g.evaluate("__ss.render(.001)");g.screenshot(path=O+'sky-stack.png')
def dusk(g):
    exec(open('/tmp/DP3.py').read().split('with sync')[0],globals())
    g.goto(U%'dusk-pass');g.wait_for_function('window.__ready',timeout=60000);g.wait_for_timeout(1500);g.evaluate(DRV)
    g.evaluate("__dp.S.manual=true;__dp.S.car=0;__dp.start({manual:true,mode:'race',stage:1});__dp.advance(16,DRV);__dp.snap()");g.wait_for_timeout(500);g.screenshot(path=O+'dusk-pass_0.png');print(g.evaluate("Object.keys(__dp).join()"))
def frost(g):
    g.goto(U%'frostline'+'?test=1&fast=1',timeout=60000);g.wait_for_timeout(9000);g.add_style_tag(content=D)
    g.evaluate("()=>{__go(6);const R=__R,o=R.render.bind(R);R.render=(s,q)=>{if(window.CP){const k=q.clone();k.position.set(__P.position.x+CP[0],__P.position.y+CP[1],__P.position.z+CP[2]);k.lookAt(__P.position.x+CP[3],__P.position.y+CP[4],__P.position.z+CP[5]);k.fov=CP[6]||58;k.updateProjectionMatrix();k.updateMatrixWorld();o(s,k)}else o(s,q)}}")
    for i,cp in enumerate([[2.6,1.7,-3.4,-1.5,1.5,1.5,50],[-2.2,1.5,-3.2,1.4,1.4,1.5,50]]):
        g.evaluate("a=>{window.CP=a}",cp);g.wait_for_timeout(5000);g.screenshot(path=O+f'frostline_{i}.png',timeout=120000)
def roof(g):
    g.goto(U%'rooftop-rush'+'?test=1&banner=1',timeout=60000);g.wait_for_timeout(9000);g.add_style_tag(content=D)
    for i,(x,y,z,X,Y,Z) in enumerate([(3.0,1.0,-4.2,-.9,1.5,1),(-1.9,.95,2.5,1.4,2.2,-7),(2.2,.9,-3.4,-1.0,1.5,1)]):
        g.evaluate("a=>{window.__rrShot=(cam,pl)=>{cam.position.set(pl.position.x+a[0],a[1],a[2]);cam.lookAt(a[3],a[4],a[5]);cam.fov=54;cam.updateProjectionMatrix()}}",[x,y,z,X,Y,Z]);g.wait_for_timeout(2500);g.screenshot(path=O+f'rooftop-rush_{i}.png',timeout=120000)
def beat(g):
    g.goto(U%'beat-jumper'+'?fast=1&banner=1',timeout=60000);g.wait_for_timeout(9000);g.add_style_tag(content=D);g.wait_for_timeout(1500)
    for i in range(3):g.wait_for_timeout(1700);g.screenshot(path=O+f'beat-jumper_{i}.png',timeout=120000)
def duskm(g):
    exec(open('/tmp/DP3.py').read().split('with sync')[0],globals())
    g.goto(U%'dusk-pass');g.wait_for_function('window.__ready',timeout=60000);g.wait_for_timeout(2500);g.add_style_tag(content='#menu,#hud,#vig,#keys,[class*=dw]{display:none!important}')
    for i,(car,) in enumerate([(0,),(1,)]):
        g.evaluate("c=>{__dp.S.car=c;const o=__dp.renderer.render;window.__o=window.__o||o.bind(__dp.renderer)}",car);g.wait_for_timeout(1500);g.screenshot(path=O+f'dusk-menu_{i}.png',timeout=120000)
    print(g.evaluate("[__dp.cam.position.toArray(),__dp.S.scene]"))
    g.evaluate(DRV);g.evaluate("__dp.S.manual=true;__dp.S.car=0;__dp.start({manual:true,mode:'race',stage:1});__dp.advance(16,DRV);__dp.snap()");g.wait_for_timeout(500);g.screenshot(path=O+'dusk-pass_0.png')
F=dict(duskm=duskm,night=night,sky=sky,dusk=dusk,frost=frost,roof=roof,beat=beat)
with sync_playwright() as p:
    b=p.chromium.launch(args=A)
    for n in sys.argv[1].split(','):
        g=b.new_page(viewport={'width':1600,'height':900});g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
        try:F[n](g);print(n,'ok',flush=True)
        except Exception as e:print(n,'FAIL',str(e)[:400],flush=True)
        g.close()
