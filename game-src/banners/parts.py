from playwright.sync_api import sync_playwright
import subprocess
subprocess.run("cd /home/claude/duskway/game-src/mivoxera && echo \"import{wordmark}from'./src/ui/logo';console.log(wordmark({width:'1880px'}))\" > /tmp/wm.ts && cp /tmp/wm.ts ./_wm.ts && node_modules/.bin/esbuild _wm.ts --bundle --platform=node --outfile=/tmp/wm.cjs --log-level=error; rm -f _wm.ts",shell=True)
svg=subprocess.run(['node','/tmp/wm.cjs'],capture_output=True,text=True).stdout;print(len(svg))
STAR='<svg viewBox="0 0 24 24"><path d="M12 1.500l2.800 7.700L22.500 12l-7.700 2.800L12 22.500l-2.800-7.700L1.500 12l7.700-2.800z"/></svg>'
def card(c,big,cor,x,y,r,z,sp=''):
    k=f'<div class="cor tl">{cor}</div><div class="cor br">{cor}</div>'
    return f'<div class="card" style="left:{x}px;top:{y}px;transform:rotate({r}deg);z-index:{z}"><div class="inner"><div class="face c-{c}"><div class="frame"><div class="oval"><div class="g{sp}">{big}</div></div>{k}</div></div></div></div>'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1980,'height':420});g.set_content('<body style="margin:0;background:transparent"><div id=x style="padding:30px;display:inline-block">'+svg+'</div>');g.wait_for_timeout(1800);g.locator('#x').screenshot(path='mvlogo.png',omit_background=True)
    g=b.new_page(viewport={'width':1300,'height':1000});g.goto('http://127.0.0.1:5199/embed/quartet-clash/index.html');g.wait_for_timeout(800)
    H=''.join([card('b','9','9',300,560,-26,1),card('g','4','4',470,470,-12,2),card('w',STAR,'',650,440,1,3),card('a','+2','+2',830,470,14,4),card('r','7','7',1000,560,28,5)])
    g.evaluate("h=>{document.querySelectorAll('body>*').forEach(e=>e.remove());document.documentElement.style.background=document.body.style.background='transparent';const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;--cw:360px';d.innerHTML=h;document.body.append(d)}",H);g.wait_for_timeout(700);g.screenshot(path='raw/qc_cards.png',omit_background=True)
