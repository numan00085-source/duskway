import json,urllib.request,base64,time,random
from playwright.sync_api import sync_playwright
def tok(n):
    q=urllib.request.Request('http://localhost:8791/',data=json.dumps(dict(a='reg',u=n+str(random.randint(1000,99999)),n=n,p='Test-%d-x'%random.randint(10**7,10**8),t=1,d=None)).encode(),headers={'Content-Type':'application/json'});return json.load(urllib.request.urlopen(q))['k']
class P:
    def __init__(s,w=1280,h=720,touch=False,name='Tester',ws=False,px=None,pw=None):
        s.pw=pw or sync_playwright().start();s.b=s.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);c=s.b.new_context(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch);s.g=g=c.new_page();s.e=[];g.on('pageerror',lambda e:s.e.append(str(e)[:600]));g.on('response',lambda r:r.status>=400 and print('HTTP',r.status,r.url));g.on('console',lambda m:s.e.append(m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'Failed to load' not in m.text and 'CORS' not in m.text else None)
        t=tok(name);g.add_init_script("localStorage.setItem('mvx.token.v2',%s)"%json.dumps(t));g.goto('http://localhost:8080/embed/mivoxera/index.html?nointro&fast'+('&ws=ws://localhost:8790/' if ws else ''));g.wait_for_function('window.__mvx&&window.__mvx.world',timeout=60000)
    def mart(s,stop=True):
        s.g.wait_for_timeout(4000)
        s.g.evaluate("()=>{__mvx.ctx.go('mart')}");s.g.wait_for_function("()=>__mvx.world&&__mvx.world.room==='mart'",timeout=60000) if False else s.wait();
        if stop:s.g.wait_for_timeout(1500);s.g.evaluate("()=>{window.__raf=window.requestAnimationFrame;window.requestAnimationFrame=f=>{window.__f=f;return 0}}");s.g.wait_for_timeout(300)
    def shot(s,path,n=1,dt=.033,q=90):
        d=s.g.evaluate("([n,dt,q])=>{const w=__mvx.world;for(let i=0;i<n;i++)w.update(dt);const t=performance.now();w.render(dt);const u=document.getElementById('cv').toDataURL('image/jpeg',q/100);window.__ms=performance.now()-t;return u}",[n,dt,q]);open(path,'wb').write(base64.b64decode(d.split(',')[1]))
    def ev(s,j):return s.g.evaluate(j)
    def wait(s):
        for i in range(60):
            s.g.wait_for_timeout(1000)
            try:
                if s.g.evaluate("()=>!!(__mvx.world&&__mvx.world.room==='mart')"):return
            except Exception as e:print(e)
            if s.e:print(i,s.e[:5]);raise SystemExit
        print('no mart',s.e[:5])
