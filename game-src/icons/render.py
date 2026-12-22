"""Renders the 3D icons. python3 render.py [slug ...]  -> assets/icons/<slug>/{192,512,maskable,180}.png + icon.webp"""
import subprocess,sys,base64,io,os,json
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(H,'../../assets/icons')
def save(slug,sq,mask=None):
    d=f'{OUT}/{slug}';os.makedirs(d,exist_ok=True);S=2048;sq=sq.convert('RGB').resize((S,S),Image.LANCZOS);r=Image.new('L',(S,S),0);ImageDraw.Draw(r).rounded_rectangle((0,0,S-1,S-1),int(S*.224),fill=255);ro=sq.convert('RGBA');ro.putalpha(r)
    for n in (192,512): ro.resize((n,n),Image.LANCZOS).save(f'{d}/{n}.png',optimize=True)
    (mask or sq).convert('RGB').resize((512,512),Image.LANCZOS).save(f'{d}/maskable.png',optimize=True);sq.resize((180,180),Image.LANCZOS).save(f'{d}/180.png',optimize=True);ro.resize((256,256),Image.LANCZOS).save(f'{d}/icon.webp',quality=90)
if __name__=='__main__':
    subprocess.run(['node_modules/.bin/esbuild','icons.ts','--bundle','--outfile=/tmp/icons.js','--log-level=error'],cwd=H,check=True)
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"]);pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.set_default_timeout(120000)
        pg.set_content('<body style="font-family:Inter Display">x</body>');pg.add_script_tag(path='/tmp/icons.js')
        for n in sys.argv[1:] or pg.evaluate('icons.names'):
            f=lambda z:Image.open(io.BytesIO(base64.b64decode(pg.evaluate('([n,z])=>icons.render(n,2048,z)',[n,z]).split(',')[1])))
            save(n,f(1),f(.84));print(n,flush=True)
