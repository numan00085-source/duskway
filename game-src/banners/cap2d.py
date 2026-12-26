from playwright.sync_api import sync_playwright
import json
O='/home/claude/ban/raw/'
U='http://127.0.0.1:5199/embed/%s/index.html'
HID='header,#hud,#tip,.hint,#toast,.dwpb,[class*=dwp]{visibility:hidden!important}'
with sync_playwright() as p:
    b=p.chromium.launch()
    def pg(w=1100,h=900,s=2):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=s);g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:200]));return g
    def bgs(g,n,sel):
        g.add_style_tag(content=HID+sel+'{visibility:hidden!important}');g.wait_for_timeout(300);g.screenshot(path=O+n+'_bg.png')
    # hue sort
    g=pg(1000,760);g.goto(U%'hue-sort');g.evaluate("localStorage.setItem('hs_v1',JSON.stringify({level:14}))");g.reload();g.wait_for_timeout(1500);g.evaluate("()=>{const k=__hs;for(let i=0;i<7;i++){const h=k.solve(k.S.tubes,60000);if(h&&h[0]){k.tap(h[0][0]);k.tap(h[0][1])}}}");g.wait_for_timeout(1500);print('hs',g.evaluate("JSON.stringify(document.getElementById('board').getBoundingClientRect())"));g.add_style_tag(content=HID);g.screenshot(path=O+'hue-sort.png')
    # merge orbit
    g=pg(1000,900);g.goto(U%'merge-orbit');g.wait_for_timeout(1200);g.evaluate("()=>{const k=__mo;k.S.grid=[[2048,1024,512,256],[16,32,64,128],[8,512,4,2],[2,1024,64,0]];k.S.tiles=[];try{k.paint(true)}catch(e){}k.upd&&k.upd()}");g.wait_for_timeout(1500);g.locator('#board').screenshot(path=O+'merge-orbit.png');bgs(g,'merge-orbit','#board')
    # orb pop
    g=pg(1000,900);g.goto(U%'orb-pop');g.wait_for_timeout(1200);g.evaluate("()=>{const k=__op;k.newLevel(5)}");g.mouse.move(420,430);g.wait_for_timeout(900);g.add_style_tag(content=HID+'.brand{visibility:hidden!important}');g.wait_for_timeout(200);g.screenshot(path=O+'orb-pop.png');print('op',g.evaluate("JSON.stringify([__op.G.left,__op.G.top,__op.G.w,__op.G.h,__op.G.r])"))
    # solitaire
    g=pg(1200,860);g.goto(U%'classic-solitaire');g.wait_for_timeout(1200)
    for i in range(38):
        g.evaluate("()=>{const k=__cs,m=k.findMove();if(m)k.moveCards(m.cs,m.to);else document.getElementById('stockSlot').click()}")
        g.wait_for_timeout(30)
    g.wait_for_timeout(800);g.add_style_tag(content=HID);g.screenshot(path=O+'classic-solitaire.png')
    # daily grid
    g=pg(1000,980);g.goto(U%'daily-grid');g.wait_for_timeout(1000);g.evaluate("()=>{const k=__dg;k.newGame('medium');const S=k.S;let n=0;for(let i=0;i<81&&n<16;i++){if(!S.giv[i]&&(i*7)%3==0){S.val[i]=S.sol[i];n++}}S.sel=40;k.paint()}");g.wait_for_timeout(700);g.locator('#board').screenshot(path=O+'daily-grid.png');bgs(g,'daily-grid','#app>*')
    # neon
    g=pg(1500,980);g.goto(U%'neon-breaker');g.wait_for_timeout(1000);g.click('#bGo');g.wait_for_timeout(400);g.evaluate("()=>{const n=__nb;n.G.level=6;n.loadLevel();n.G.msgT=0;n.launch();for(let k=0;k<420;k++){const b=n.G.balls[0];if(b)n.G.pad.x=b.x+8;n.update(1/60)}n.power('M');for(let k=0;k<26;k++)n.update(1/60);n.G.msgT=0;n.G.ps.push({x:100,y:380,t:'W'},{x:300,y:440,t:'L'});n.update=()=>{}}");g.wait_for_timeout(40);g.locator('#c').screenshot(path=O+'neon-breaker.png');bgs(g,'neon-breaker','#c')
    # mine field
    g=pg(1000,980);g.goto(U%'mine-field');g.wait_for_timeout(1000);g.evaluate("()=>{const m=__mf;m.open(66);let n=0;for(let i=0;i<m.S.mine.length;i++)if(m.S.mine[i]&&m.neighbors(i).some(j=>m.S.st[j]===1)&&n<9){m.flag(i);n++}for(let i=0;i<m.S.mine.length;i+=3)if(!m.S.mine[i]&&m.S.st[i]===0&&i%5)m.open(i)}");g.wait_for_timeout(900);g.locator('#board').screenshot(path=O+'mine-field.png');bgs(g,'mine-field','#app>*')
    # quartet
    g=pg(1280,720,2);g.goto(U%'quartet-clash');g.wait_for_timeout(1200);g.evaluate("document.getElementById('qm4').click()");g.wait_for_timeout(7500);g.screenshot(path=O+'quartet-clash.png')
    b.close()
