import base64,sys,os,io,json
from playwright.sync_api import sync_playwright
from PIL import Image
R='/home/claude/ban/raw/';A='/home/claude/duskway/assets/games/';OUT='/home/claude/ban/out/';os.makedirs(OUT,exist_ok=True)
G0='/home/claude/ban/old/'  # clean game pictures taken on December 25
os.makedirs(G0,exist_ok=True)
for s in('hoop-rush','spot-kick','tiny-defense','dune-climber','starfall-survivors','mivoxera'):
    if not os.path.exists(G0+s+'.jpg'):Image.open(A+s+'-hero.jpg').save(G0+s+'.jpg',quality=95)
def u(p):return f"data:image/{'png' if p.endswith('png') else 'jpeg'};base64,"+base64.b64encode(open(p,'rb').read()).decode()
LIL=base64.b64encode(open('/home/claude/duskway/embed/beat-jumper/lilita.woff2','rb').read()).decode()
BASE="""<style>@font-face{font-family:Lil;src:url(data:font/woff2;base64,%s)}*{margin:0;box-sizing:border-box}body{width:1600px;height:900px;overflow:hidden;position:relative;background:#111;font-family:Inter}.bg{position:absolute;inset:0;background-size:cover}.f{position:absolute;inset:0}
.t{position:absolute;line-height:.88;white-space:nowrap}.t span{display:block;position:relative}.t i{font-style:inherit;position:relative;z-index:2;display:block;-webkit-background-clip:text;background-clip:text;color:transparent}.t b{font-weight:inherit;position:absolute;left:0;top:0;z-index:0}
.p{position:absolute;padding:13px 26px;border-radius:99px;font:800 30px/1 Inter;letter-spacing:.01em;white-space:nowrap;box-shadow:0 10px 26px #0007}.bd{position:absolute;transform-origin:50%% 50%%;background-size:100%% 100%%}</style>"""%LIL
FON={'anton':("Anton",400,'.02em',''),'it':("Inter Display",900,'-.045em','font-style:italic;'),'lil':("Lil",400,'.03em',''),'ab':("Archivo Black",400,'-.02em','')}
def title(L,font,x,y,cols,stroke,rot=0,sw=.10,align='left',depth=.055):
    f,w,ls,ex=FON[font];o=f'<div class="t" style="left:{x}px;top:{y}px;font-family:\'{f}\';font-weight:{w};letter-spacing:{ls};{ex}text-align:{align};transform:rotate({rot}deg);transform-origin:0 0;filter:drop-shadow(0 18px 26px #000a)">'
    for (txt,fs),c in zip(L,cols):
        s=f'-webkit-text-stroke:{fs*sw*2:.1f}px {stroke};color:{stroke};text-shadow:'+','.join(f'0 {fs*depth*k/3:.1f}px 0 {stroke}' for k in(1,2,3))
        o+=f'<span style="font-size:{fs}px;padding:0 {fs*.1:.0f}px"><b style="left:{fs*.1:.0f}px;{s};paint-order:stroke">{txt}</b><i style="background-image:linear-gradient({c});padding-right:.08em">{txt}</i></span>'
    return o+'</div>'
def pill(t,x,y,bg,fg='#fff'):return f'<div class="p" style="left:{x}px;top:{y}px;background:{bg};color:{fg}">{t}</div>'
def scene(img,pos='50% 50%',scale=1,org='50% 50%',grade='',scrim='90deg,#0009,#0005 34%,transparent 60%'):
    return f'<div class="bg" style="background-image:url({u(img)});background-position:{pos};transform:scale({scale});transform-origin:{org};{grade}"></div><div class="f" style="background:linear-gradient({scrim})"></div><div class="f" style="background:radial-gradient(ellipse at 55% 48%,transparent 52%,#0009 118%)"></div>'
def crop(img,b,w=None):
    im=Image.open(img).convert('RGB').crop(b);f=io.BytesIO();im.save(f,'JPEG',quality=94);return "data:image/jpeg;base64,"+base64.b64encode(f.getvalue()).decode(),im.size
def board(src,size,x,y,w,ry=-16,rx=6,rz=2,rad=26,extra=''):
    h=w*size[1]/size[0];return f'<div style="position:absolute;inset:0;perspective:1900px"><div class="bd" style="left:{x}px;top:{y}px;width:{w}px;height:{h:.0f}px;background-image:url({src});border-radius:{rad}px;transform:rotateX({rx}deg) rotateY({ry}deg) rotateZ({rz}deg);box-shadow:-34px 48px 90px #000c,0 0 0 1px #ffffff22;{extra}"></div></div>'
def blur(img,br=.75,b=7):return f'<div class="bg" style="background-image:url({u(img)});filter:blur({b}px) brightness({br});transform:scale(1.08)"></div>'
WH='#ffffff,#dfe6f2'
S={}
def reg(n):
    def d(f):S[n]=f;return f
    return d
@reg('hoop-rush')
def _():return scene(G0+'hoop-rush.jpg',scale=1.0,scrim='90deg,#1a0a04e8,#1a0a0499 32%,transparent 62%')+title([('HOOP',210),('RUSH',210)],'it',74,150,[WH,'#ffd08a,#ff7a1a 60%,#e85a08'],'#2a1006',-3)+pill('60 seconds. Every swish adds time.',96,592,'#ff7a1a','#1d0a02')
@reg('night-highway')
def _():return scene(R+'night-highway_1.png',scale=1.12,org='60% 78%',scrim='180deg,#0b0a22d0,#0b0a2266 30%,transparent 52%')+title([('NIGHT',176),('HIGHWAY',176)],'it',74,84,[WH,'#ffcf9a,#ff8a4a 55%,#e8481c'],'#120a22',-3)
@reg('sky-stack')
def _():return scene(R+'sky-stack.png',scale=1.26,org='0% 26%',scrim='90deg,#1a1430dd,#1a143088 34%,transparent 58%')+title([('SKY',230),('STACK',196)],'it',74,170,[WH,'#ffe39a,#ffb02a 55%,#ee7a10'],'#1c1230',-3)+pill('Floor after floor, up to the stars',96,662,'#ff9d2a','#241004')
@reg('tiny-defense')
def _():return scene(G0+'tiny-defense.jpg',scale=1.0,scrim='180deg,#0c1608e6,#0c160877 30%,transparent 55%')+title([('TINY DEFENSE',190)],'anton',70,44,['#fff7d6,#ffe07a 48%,#f2a51c'],'#17230c',0,.07)
@reg('spot-kick')
def _():return scene(G0+'spot-kick.jpg',scale=1.0,scrim='270deg,#0a0c18e0,#0a0c1866 30%,transparent 56%')+title([('SPOT',190),('KICK',190)],'it',1030,60,[WH,'#ff9aa8,#f0304e 52%,#b80f30'],'#170a18',-3)
@reg('dusk-pass')
def _():return scene(R+'dusk-menu_0.png',scale=1.34,org='12% 76%',grade='filter:brightness(1.16) saturate(1.08)',scrim='90deg,#160c1ed8,#160c1e66 24%,transparent 44%')+title([('DUSK',190),('PASS',190)],'it',70,66,[WH,'#ffe0a0,#ffab3c 55%,#e87a14'],'#1a0f22',-3)+pill('6 cars. 7 km. Race a friend.',92,462,'#ffab3c','#201004')
@reg('frostline')
def _():return scene(R+'frostline_1.png',scale=1.2,org='0% 74%',scrim='90deg,#17104af0,#17104a88 30%,transparent 56%')+title([('SNOW',150),('FROSTLINE',150)],'it',66,190,['#ffffff,#c8f0ff 45%,#5cc4ff','#f0fbff,#9adcff 45%,#2f97f0'],'#10246a',-4)+pill('Downhill, 100 levels',92,530,'#ffffff','#10246a')
@reg('rooftop-rush')
def _():return scene(R+'rooftop-rush_1.png',scale=1.0,scrim='180deg,#1d0f4ae0,#1d0f4a66 30%,transparent 52%')+title([('ROOFTOP',168),('RUSH',196)],'it',70,84,['#fff6b0,#ffc628 45%,#ff7a1a','#ffffff,#ffd0ea 40%,#ff4d9a'],'#24105a',-4)
@reg('dune-climber')
def _():return scene(G0+'dune-climber.jpg',scale=1.0,scrim='180deg,#2a1206cc,#2a120655 26%,transparent 48%')+title([('DUNE CLIMBER',164)],'it',66,108,['#fff3c0,#ffc23a 45%,#f0701a'],'#4a1c08',-3)
@reg('starfall-survivors')
def _():return scene(G0+'starfall-survivors.jpg',scale=1.0,scrim='90deg,#0b0626e8,#0b062677 30%,transparent 54%')+title([('STARFALL',178),('SURVIVORS',130)],'lil',64,96,['#ffffff,#a8e8ff 40%,#3a8aff','#fff6c0,#ffd23a 42%,#ff8a1a'],'#160a3c',-3)+pill('Survive until dawn',86,392,'#5a4bff')
@reg('beat-jumper')
def _():return scene(R+'beat-jumper_0.png',scale=1.22,org='22% 92%',scrim='180deg,#0c0326e6,#0c032677 34%,transparent 58%')+title([('BEAT JUMPER',176)],'lil',330,70,['#ffffff,#ffb8f0 34%,#ff3ac8 58%,#8a3aff'],'#1a0540',-2)+pill('Jump on the beat',610,316,'#22d8ff','#08102c')
@reg('mivoxera')
def _():return scene(G0+'mivoxera.jpg',scale=1.0,scrim='180deg,#2a1468d8,#2a146877 24%,transparent 44%')+f'<img src="{u("/home/claude/ban/mvlogo.png")}" style="position:absolute;left:330px;top:34px;width:940px;filter:drop-shadow(0 12px 22px #0009)">'+''
@reg('ruinwatch')
def _():
    return scene(R+'ruinwatch_1.png',scale=1.08,org='78% 60%',grade='filter:contrast(1.06) saturate(.92)',scrim='90deg,#070c16f0,#070c16b0 26%,transparent 56%')+'<div class="f" style="background:radial-gradient(60% 80% at 100% 0,#ffb05c55,transparent),linear-gradient(0deg,#0a0a10aa,transparent 34%)"></div><div style="position:absolute;left:96px;top:150px;width:470px" id=rl>'+open('/home/claude/ruinwatch/work/logo.svg').read()+'</div><style>#rl svg{width:100%;height:auto;overflow:visible;filter:drop-shadow(0 8px 24px #000b)}</style>'+pill('Solo, duo or squad. One team walks out.',96,690,'#f0a24a','#160c04')
# ---------------- board games ----------------
@reg('hue-sort')
def _():
    s,z=crop(R+'hue-sort.png',(270,120,1730,1500));return f'<div class="bg" style="background-image:url({s});transform:scale(1.0);filter:blur(26px) brightness(.55) saturate(1.3)"></div>'+f'<div class="bg" style="left:610px;right:-60px;top:-20px;bottom:-20px;background-image:url({s});background-size:cover;-webkit-mask-image:linear-gradient(90deg,transparent,#000 24%)"></div>'+title([('HUE',250),('SORT',250)],'anton',84,120,['#ffffff,#ffe9ff','#ffc0ea,#ff6fd0 50%,#d93ab8'],'#2a0a3e',0,.06)+pill('One color in every tube',100,650,'#ff6fd0','#2a0a3e')
@reg('merge-orbit')
def _():
    s,z=crop(R+'merge-orbit.png',(0,0,1240,1240));return blur(R+'merge-orbit_bg.png',.95,2)+board(s,z,690,-40,980,-20,8,3)+title([('MERGE',230),('ORBIT',230)],'anton',84,130,['#ffffff,#dfe8ff','#fff0a8,#ffc13c 50%,#ff8a14'],'#0a0c26',0,.06)+pill('From a grey moon to the Sun',100,626,'#ffb53a','#1a0f02')
@reg('orb-pop')
def _():
    s,z=crop(R+'orb-pop.png',(408,100,1592,1300));return f'<div class="bg" style="background:radial-gradient(ellipse at 30% 40%,#15606a,#0a3038 45%,#041418)"></div>'+board(s,z,680,-50,1010,-18,7,3)+title([('ORB',270),('POP',270)],'anton',84,100,['#ffffff,#d8fff6','#fff3a8,#ffd23c 50%,#f59a14'],'#04222a',0,.06)+pill('Aim, bounce, match three',100,650,'#ffd23c','#1c1402')
@reg('classic-solitaire')
def _():
    s,z=crop(R+'classic-solitaire.png',(250,110,2150,1680));return f'<div class="bg" style="background-image:url({crop(R+"classic-solitaire.png",(120,1380,1000,1700))[0]});filter:brightness(.8)"></div><div class="bg" style="left:470px;right:-90px;top:-90px;bottom:-70px;background-image:url({s});background-size:cover;background-position:60% 0;transform:rotate(4deg);-webkit-mask-image:linear-gradient(90deg,transparent 4%,#000 26%)"></div>'+title([('CLASSIC',164),('SOLITAIRE',164)],'anton',78,220,['#ffffff,#f0ead8','#fff0b8,#f5cf58 50%,#d99a20'],'#052a18',0,.06)+pill('Draw 1 or draw 3',92,584,'#f5cf58','#142008')
@reg('daily-grid')
def _():
    s,z=crop(R+'daily-grid.png',(0,0,1120,1122));return blur(R+'daily-grid_bg.png',.9,2)+board(s,z,700,-30,960,-20,8,3,18)+title([('DAILY',250),('GRID',250)],'anton',84,120,['#ffffff,#f6e7cf','#ffe6a0,#ffbf4a 50%,#e88c1c'],'#2a160a',0,.06)+pill('A new number puzzle every time',100,650,'#ffbf4a','#241204')
@reg('neon-breaker')
def _():
    s,z=crop(R+'neon-breaker.png',(0,196,1472,1430));return blur(R+'neon-breaker_bg.png',1.15,1)+board(s,z,660,20,1000,-16,5,2,14,'box-shadow:0 0 90px #ff2f9a77,0 0 140px #1fd8ff44')+title([('NEON',240),('BREAKER',190)],'anton',80,130,['#ffffff,#ffd0ee 50%,#ff62c0','#ffffff,#b8f6ff 45%,#28d2ff'],'#1a0420',0,.05)+pill('Smash every brick',96,590,'#ff3fa6')
@reg('mine-field')
def _():
    s,z=crop(R+'mine-field.png',(0,0,1232,1232));return blur(R+'mine-field_bg.png',.8,2)+board(s,z,690,-40,980,-20,8,3,16)+title([('MINE',250),('FIELD',250)],'anton',84,120,['#ffffff,#eaf6dc','#ffe08a,#ff9a3c 50%,#e2551a'],'#142408',0,.06)+pill('One wrong step',100,650,'#ff8a34','#200c02')
@reg('quartet-clash')
def _():
    im=Image.open('/home/claude/ban/raw/qc_cards.png');return blur(R+'quartet-clash.png',.7,12)+f'<img src="{u(R+"qc_cards.png")}" style="position:absolute;left:716px;top:62px;width:930px;filter:drop-shadow(0 34px 44px #000a)">'+title([('QUARTET',134),('CLASH',180)],'ab',64,230,['#ffffff,#e8ecff','#ffe9a8,#ffc53c 50%,#ee8a14'],'#0e0c34',-3,.07)+pill('2 to 4 players. Shout LAST!',96,610,'#ffc53c','#160f02')
if __name__=='__main__':
    want=sys.argv[1].split(',') if len(sys.argv)>1 else list(S)
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page(viewport={'width':1600,'height':900})
        for n in want:
            try:g.set_content(BASE+S[n]());g.evaluate("document.fonts.ready");g.wait_for_timeout(500);g.screenshot(path=OUT+n+'.png');g.add_style_tag(content='.p{display:none}');g.screenshot(path=OUT+n+'_t.png');print(n,end=' ',flush=True)
            except Exception as e:print('\n',n,'FAIL',str(e)[:200])
