# every package in the store: our own brands, drawn here. 6 x 6 cells: left 62% = front, right 38% = side with small print
import cairocffi as C,numpy as np,math,json,cv2
S=512;N=6;GF='Poppins';sf=C.ImageSurface(C.FORMAT_RGB24,S*N,S*N);g=C.Context(sf)
def rgb(h):h=h.lstrip('#');return [int(h[i:i+2],16)/255 for i in(0,2,4)]
def col(h,a=1):g.set_source_rgba(*rgb(h),a)
def rr(x,y,w,h,r):
    g.new_sub_path();g.arc(x+w-r,y+r,r,-math.pi/2,0);g.arc(x+w-r,y+h-r,r,0,math.pi/2);g.arc(x+r,y+h-r,r,math.pi/2,math.pi);g.arc(x+r,y+r,r,math.pi,1.5*math.pi);g.close_path()
def text(t,cx,cy,sz,c,font='Poppins',b=1,mw=None,it=0):
    g.select_font_face(font,C.FONT_SLANT_ITALIC if it else C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD if b else C.FONT_WEIGHT_NORMAL);g.set_font_size(sz);e=g.text_extents(t)
    if mw and e[2]>mw:sz*=mw/e[2];g.set_font_size(sz);e=g.text_extents(t)
    g.move_to(cx-e[2]/2-e[0],cy-e[3]/2-e[1]);col(c);g.show_text(t)
def circ(x,y,r,c,a=1):g.new_path();g.arc(x,y,r,0,7);col(c,a);g.fill()
def ell(x,y,a,b,c,rot=0,al=1):g.save();g.translate(x,y);g.rotate(rot);g.scale(a,b);g.new_path();g.arc(0,0,1,0,7);g.restore();col(c,al);g.fill()
rng=np.random.default_rng(5)
# little pictures
def leaf(x,y,s,c='#3d7a35',r=0):
    g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.move_to(0,0);g.curve_to(.5,-.6,1.2,-.5,1.6,0);g.curve_to(1.2,.5,.5,.6,0,0);g.restore();col(c);g.fill()
def fruit(x,y,r,c,hi='#ffffff'):circ(x,y,r,c);ell(x-r*.35,y-r*.4,r*.28,r*.17,hi,-.6,.55)
def tomato(x,y,s):
    fruit(x,y,s,'#d8301f');[leaf(x,y-s*.82,s*.34,'#3f8a35',a) for a in(-2.9,-2.1,-1.,-.2,.5,2.6)]
def beans(x,y,s):
    for i in range(16):a=rng.uniform(0,7);d=s*rng.uniform(0,1)**.6;ell(x+math.cos(a)*d,y+math.sin(a)*d*.6,s*.24,s*.15,['#c4581f','#d9752c','#a94718'][i%3],rng.uniform(0,3))
def bowl(x,y,s,c,f):
    ell(x,y,s*1.05,s*.32,'#f7f2e6');f(x,y-s*.10,s*.8);g.move_to(x-s*1.05,y);g.curve_to(x-s*.9,y+s*.95,x+s*.9,y+s*.95,x+s*1.05,y);g.curve_to(x+s*.7,y+s*.36,x-s*.7,y+s*.36,x-s*1.05,y);col(c);g.fill()
def rings(x,y,s):
    for i in range(12):
        a=rng.uniform(0,7);d=s*rng.uniform(.1,.95);g.new_path();g.arc(x+math.cos(a)*d,y+math.sin(a)*d*.35,s*.15,0,7);g.set_line_width(s*.11);col(['#e0a03a','#cf8a28','#eeb85a'][i%3]);g.stroke()
def wheat(x,y,s,c='#c98f2a'):
    for k in(-.35,0,.35):
        for i in range(6):
            for q in(-1,1):leaf(x+k*s*(i*.16+.2),y-i*s*.22,s*.15,c,-math.pi/2+q*.6+k)
        g.move_to(x,y+s*.7);g.line_to(x+k*s*1.1,y-s*1.1);g.set_line_width(s*.05);col(c);g.stroke()
def chips(x,y,s):
    for i in range(6):ell(x+(i%3-1)*s*.7+rng.uniform(-8,8),y+(i//3-.5)*s*.6,s*.48,s*.34,['#f2c14a','#e8ac30','#f7d272'][i%3],rng.uniform(-.6,.6));
def cup(x,y,s,c='#5a3018'):
    ell(x,y+s*.95,s*1.25,s*.24,'#efe7d6');rr(x-s*.8,y-s*.5,s*1.6,s*1.35,s*.4);col('#f7f2e6');g.fill();ell(x,y-s*.42,s*.74,s*.2,c);g.new_path();g.arc(x+s*.9,y+s*.05,s*.34,-1.4,1.6);g.set_line_width(s*.14);col('#f7f2e6');g.stroke()
def dog(x,y,s,c='#a8703a'):
    ell(x-s*.75,y-s*.1,s*.3,s*.62,'#7a4a22',.25);ell(x+s*.75,y-s*.1,s*.3,s*.62,'#7a4a22',-.25);circ(x,y,s*.8,c);ell(x,y+s*.32,s*.42,s*.34,'#e8cfa8');ell(x,y+s*.14,s*.17,s*.12,'#23180f');circ(x-s*.3,y-s*.15,s*.09,'#23180f');circ(x+s*.3,y-s*.15,s*.09,'#23180f')
def drop(x,y,s,c):g.move_to(x,y-s*1.3);g.curve_to(x+s*.4,y-s*.5,x+s,y,x+s*.72,y+s*.5);g.curve_to(x+s*.4,y+s,x-s*.4,y+s,x-s*.72,y+s*.5);g.curve_to(x-s,y,x-s*.4,y-s*.5,x,y-s*1.3);col(c);g.fill();ell(x-s*.3,y+s*.25,s*.13,s*.28,'#ffffff',.3,.6)
def bub(x,y,s):
    for i in range(9):a=rng.uniform(0,7);d=s*rng.uniform(.2,1.1);r=s*rng.uniform(.12,.3);circ(x+math.cos(a)*d,y+math.sin(a)*d,r,'#ffffff',.55);circ(x+math.cos(a)*d-r*.3,y+math.sin(a)*d-r*.3,r*.25,'#ffffff',.9)
def berry(x,y,s):
    g.move_to(x,y+s);g.curve_to(x-s*1.1,y+s*.1,x-s*.9,y-s*.8,x,y-s*.7);g.curve_to(x+s*.9,y-s*.8,x+s*1.1,y+s*.1,x,y+s);col('#cf1f34');g.fill();[ell(x+a*s,y+b*s,s*.05,s*.08,'#f7d272') for a,b in((-.4,-.2),(0,-.3),(.4,-.2),(-.25,.15),(.22,.15),(0,.5))];[leaf(x,y-s*.7,s*.4,'#3f8a35',a) for a in(-2.6,-1.57,-.5)]
def pickle(x,y,s):
    for i,a in enumerate((-.3,.1,.45)):ell(x+(i-1)*s*.6,y,s*.3,s*.95,['#5f8a2e','#74a03a','#4f7a28'][i],a);[circ(x+(i-1)*s*.6+rng.uniform(-.15,.15)*s,y+rng.uniform(-.6,.6)*s,s*.04,'#c4d88a') for _ in range(6)]
def nut(x,y,s):
    for i,a in enumerate((.5,-.4)):
        X=x+(i-.5)*s*.9;g.save();g.translate(X,y);g.rotate(a);ell(0,-s*.4,s*.36,s*.42,'#d9a35c');ell(0,s*.36,s*.42,s*.48,'#d9a35c');g.restore()
def bee(x,y,s):
    [circ(x+a*s*.62,y+b*s*.54,s*.35,'#f2b632') for a,b in((-1,0),(0,0),(1,0),(-.5,1),(.5,1),(-.5,-1),(.5,-1))]
def fish(x,y,s,c='#5f93b8'):ell(x,y,s,s*.45,c);g.move_to(x+s*.8,y);g.line_to(x+s*1.5,y-s*.5);g.line_to(x+s*1.5,y+s*.5);g.close_path();col(c);g.fill();circ(x-s*.55,y-s*.1,s*.08,'#ffffff');ell(x,y+s*.15,s*.7,s*.18,'#dfeaf0',0,.7)
def bulb(x,y,s):circ(x,y-s*.2,s*.7,'#ffe58a');rr(x-s*.28,y+s*.42,s*.56,s*.5,s*.1);col('#9aa0a8');g.fill();[ (g.move_to(x+math.cos(a)*s*.95,y-s*.2+math.sin(a)*s*.95),g.line_to(x+math.cos(a)*s*1.25,y-s*.2+math.sin(a)*s*1.25),g.set_line_width(s*.08),col('#ffd23f'),g.stroke()) for a in np.linspace(math.pi*.9,math.pi*2.1,7)]
def roll(x,y,s):
    for i in(-1,1):rr(x+i*s*.62-s*.5,y-s*.6,s,s*1.3,s*.2);col('#ffffff');g.fill();ell(x+i*s*.62,y-s*.55,s*.5,s*.18,'#e4e8ee');ell(x+i*s*.62,y-s*.55,s*.18,s*.07,'#b9a489')
def cookie(x,y,s):
    for i in(-1,1):circ(x+i*s*.5,y+i*s*.18,s*.62,'#c98a44');[circ(x+i*s*.5+rng.uniform(-.4,.4)*s,y+i*s*.18+rng.uniform(-.4,.4)*s,s*.09,'#4a2612') for _ in range(7)]
def orange(x,y,s):fruit(x,y,s,'#f08a1c');leaf(x,y-s*.9,s*.5,'#3f8a35',-.4)
def noodle(x,y,s):
    for i in range(9):g.move_to(x-s,y-s*.6+i*s*.15);g.curve_to(x-s*.3,y-s*1.1+i*s*.16,x+s*.3,y+i*s*.15,x+s,y-s*.6+i*s*.15);g.set_line_width(s*.08);col(['#f0cf6a','#e6bd4a'][i%2]);g.stroke()
def flame(x,y,s):drop(x,y,s*.6,'#f59a2a');drop(x,y+s*.2,s*.34,'#ffe58a')
def leafy(x,y,s):[leaf(x,y+s*.6,s*.62,['#4f8a3a','#6ba04a'][i%2],-math.pi/2+a) for i,a in enumerate((-.9,-.45,0,.45,.9))]
def cow(x,y,s):ell(x,y,s*1.1,s*.75,'#ffffff');ell(x-s*.4,y-s*.1,s*.35,s*.25,'#2a2a30');ell(x+s*.45,y+s*.2,s*.3,s*.22,'#2a2a30')
def cell2(x,y,s):
    for i in(-1,0,1):rr(x+i*s*.6-s*.22,y-s*.7,s*.44,s*1.4,s*.08);col('#c8482a' if i else '#d9a834');g.fill();rr(x+i*s*.6-s*.1,y-s*.85,s*.2,s*.18,s*.03);col('#c8ccd2');g.fill()
# name, brand, shape, w, h, d (m), base, accent, ink, picture, style, cap/lid colour
P=[
('Tomato Soup','HEARTHLY','can',.074,.108,.074,'#b3221c','#f6ead2','#5a1210',tomato,0,'#b9bdc2'),
('Baked Beans','HEARTHLY','can',.076,.112,.076,'#1f6f78','#f6ead2','#123f45',beans,0,'#b9bdc2'),
('Ground Coffee','NORTH PIER','can',.10,.14,.10,'#3a2218','#e0a84a','#f6ead2',cup,1,'#23150f'),
('Honey Rings','MORNING CO','box',.19,.28,.065,'#f0b32e','#c8371f','#ffffff',lambda x,y,s:bowl(x,y,s,'#3f78b8',rings),2,'#d99a1e'),
('Salted Crackers','PLAINFIELD','box',.17,.20,.06,'#2d5fae','#f6ead2','#ffffff',wheat,1,'#234c8c'),
('Spaghetti','CASA LUME','box',.09,.27,.045,'#23407a','#f0cf6a','#ffffff',noodle,1,'#1b3261'),
('White Rice','PADDY MOON','bag',.17,.25,.08,'#f1ead8','#2f7d4a','#1f4f30',leafy,3,'#f1ead8'),
('Plain Flour','PLAINFIELD','sack',.12,.19,.08,'#efe4cc','#c8371f','#7a2016',wheat,3,'#e2d5b8'),
('Cane Sugar','SWEETWELL','sack',.11,.18,.075,'#f3f0ea','#c04a86','#7a2352',lambda x,y,s:[ (rr(x+(i%3-1)*s*.62-s*.24,y+(i//3-.5)*s*.6-s*.2,s*.48,s*.48,s*.08),col(['#ffffff','#f4dce8'][i%2]),g.fill_preserve(),col('#d8a8c0'),g.set_line_width(3),g.stroke()) for i in range(6)],3,'#e6e0d6'),
('Sea Salt Chips','CRINKLE','bag',.21,.30,.09,'#c4232b','#f7d23f','#ffffff',chips,2,'#c4232b'),
('Onion Chips','CRINKLE','bag',.21,.30,.09,'#2f8a4a','#f2ead0','#ffffff',chips,2,'#2f8a4a'),
('Dog Food','GOOD BOY','bag',.30,.40,.13,'#8a4a22','#f0c85a','#ffffff',dog,2,'#8a4a22'),
('Ketchup','REDFERN','bottle',.066,.20,.066,'#c01f1c','#f6ead2','#8a1512',tomato,0,'#f2efe8'),
('Mustard','REDFERN','bottle',.062,.18,.062,'#e8b81e','#7a2016','#5a3a08',wheat,0,'#7a2016'),
('Cooking Oil','SUNMILL','bottle',.085,.27,.085,'#e8c23a','#3d7a35','#2a5a26',lambda x,y,s:drop(x,y,s*.9,'#f2b632'),0,'#3d7a35'),
('Whole Milk','LITTLE DAIRY','carton',.085,.23,.085,'#f4f6f8','#2f6fc0','#1f4a8a',cow,1,'#f4f6f8'),
('Orange Juice','SUNMILL','carton',.085,.23,.085,'#f4892a','#ffffff','#7a3408',orange,1,'#f4892a'),
('Spring Water','CLEARBROOK','bottle',.065,.23,.065,'#9fd0e8','#1f6fae','#164f80',lambda x,y,s:drop(x,y,s*.8,'#2f8fd0'),0,'#2f6fc0'),
('Cola','FIZZWELL','bottle',.075,.27,.075,'#3a1512','#d8302a','#ffffff',bub,1,'#d8302a'),
('Pickles','OLD CELLAR','jar',.09,.14,.09,'#7f9a3a','#f4ecd2','#3a4f14',pickle,0,'#3d7a35'),
('Strawberry Jam','OLD CELLAR','jar',.075,.105,.075,'#a81a2c','#f8efe0','#7a1220',berry,0,'#c8371f'),
('Peanut Butter','NUTFIELD','jar',.082,.115,.082,'#b9803e','#c8371f','#5a3412',nut,0,'#c8371f'),
('Wild Honey','SWEETWELL','jar',.075,.12,.075,'#d98f1e','#fff2cc','#6a3f08',bee,0,'#f2c84a'),
('Dish Soap','BRIGHTLEY','bottle',.07,.23,.07,'#3fb06a','#ffffff','#17603a',bub,1,'#ffffff'),
('Laundry Liquid','BRIGHTLEY','jug',.16,.26,.09,'#2a5fc0','#ffd23f','#ffffff',bub,1,'#ffd23f'),
('Washing Powder','BRIGHTLEY','box',.20,.26,.09,'#e8641e','#ffffff','#ffffff',bub,2,'#c4500f'),
('Toilet Paper','CLOUDY','bag',.30,.24,.13,'#dfeaf4','#5a9ad0','#23568a',roll,3,'#dfeaf4'),
('Paper Towels','CLOUDY','bag',.24,.28,.12,'#e4f0e4','#4aa06a','#1f6038',roll,3,'#e4f0e4'),
('Tissues','CLOUDY','box',.23,.09,.12,'#cfe0f0','#e08aa8','#2a5a8a',leafy,1,'#b8cfe4'),
('Light Bulbs','LUMEN','box',.11,.13,.07,'#23262e','#ffd23f','#ffffff',bulb,1,'#17191f'),
('Batteries','VOLTRA','box',.11,.14,.03,'#17191f','#f28a1e','#ffffff',cell2,1,'#0f1014'),
('Black Tea','NORTH PIER','box',.15,.10,.08,'#1f5a48','#e8cf8a','#ffffff',lambda x,y,s:cup(x,y,s*.8,'#8a3f14'),1,'#174536'),
('Choc Cookies','AUNT JUNE','bag',.17,.24,.07,'#5a2f8a','#ffcf5a','#ffffff',cookie,2,'#5a2f8a'),
('Tuna','SALTMARSH','can',.085,.045,.085,'#1f5a94','#ffffff','#0f3a66',fish,4,'#c4c8cc'),
('Matches','LUMEN','box',.13,.08,.05,'#c8371f','#ffe58a','#ffffff',flame,1,'#a02a16'),
('Candles','LUMEN','jar',.08,.10,.08,'#efe6d6','#b8602a','#6a3414',flame,0,'#b9a27a')]
SMALL='INGREDIENTS WATER SALT NATURAL FLAVOR KEEP IN A COOL DRY PLACE BEST BEFORE SEE BASE PRODUCED FOR DUSKMART STORES'.split()
for i,(name,brand,sh,w,h,d,base,acc,ink,pic,st,cap) in enumerate(P):
    if st==0 and sum(rgb(acc))<1.7:ink=base if sum(rgb(base))<1.2 else ink;acc='#f6ead2'
    X,Y=(i%N)*S,(i//N)*S;g.save();g.rectangle(X,Y,S,S);g.clip();g.translate(X,Y);col(base);g.paint();F=318;cx=F/2
    asp=min(1,max(.5,h/w*(1. if sh in('box','bag','sack','carton','jug') else .62)))
    # shaded background
    gr=C.LinearGradient(0,0,0,S);gr.add_color_stop_rgba(0,1,1,1,.14);gr.add_color_stop_rgba(.5,1,1,1,0);gr.add_color_stop_rgba(1,0,0,0,.22);g.set_source(gr);g.rectangle(0,0,S,S);g.fill()
    if st==0:
        g.rectangle(0,S*.16,S,S*.70);col(acc);g.fill();g.rectangle(0,S*.16,S,10);col(base);g.fill();g.rectangle(0,S*.185,S,4);col(ink);g.fill();g.rectangle(0,S*.82,S,4);col(ink);g.fill();text(brand,cx,S*.255,30,ink,mw=F*.8);text(name,cx,S*.36,52,ink,mw=F*.88);pic(cx,S*.61,64)
    elif st==1:
        g.rectangle(0,S*.60,S,S*.4);col(acc);g.fill();g.move_to(0,S*.60);g.curve_to(F*.3,S*.52,F*.7,S*.68,S,S*.58);g.line_to(S,S*.64);g.line_to(0,S*.64);g.close_path();col(acc);g.fill();text(brand,cx,S*.10,30,ink,mw=F*.8);text(name,cx,S*.24,58,ink,mw=F*.86);pic(cx,S*.62,78);text('NET WT',cx,S*.93,16,base if st else ink)
    elif st==2:
        g.save();g.translate(cx,S*.5);[ (g.move_to(0,0),g.arc(0,0,S,a,a+.13),g.close_path(),col('#ffffff',.13),g.fill()) for a in np.arange(0,6.28,.262)];g.restore();rr(18,S*.09,F-36,S*.25,34);col(acc);g.fill();text(brand,cx,S*.155,38,base,mw=F*.68);text(name,cx,S*.265,40,base,mw=F*.76);pic(cx,S*.64,92);circ(F*.80,S*.44,38,'#ffffff');text('NEW',F*.80,S*.44,24,base)
    elif st==3:
        rr(26,S*.10,F-52,S*.78,24);col(acc);g.set_line_width(9);g.stroke();text(brand,cx,S*.20,26,ink,mw=F*.7);text(name,cx,S*.31,54,ink,mw=F*.72);pic(cx,S*.60,70);text('SINCE 1962',cx,S*.82,18,acc)
    else:
        g.rectangle(0,S*.12,S,S*.76);col(acc);g.fill();text(brand,cx,S*.26,40,ink,mw=F*.8);text(name,cx,S*.46,86,ink,mw=F*.7);pic(cx,S*.72,60)
    # side
    g.rectangle(F,0,S-F,S);col(base if st!=0 else acc);g.fill()
    if st==0:g.rectangle(F,0,S-F,S*.16);col(base);g.fill();g.rectangle(F,S*.86,S-F,S*.14);g.fill()
    rr(F+18,S*.20,S-F-36,S*.36,6);col('#ffffff',.94);g.fill();text('Nutrition',F+(S-F)/2,S*.235,18,'#22242a')
    for k in range(9):col('#22242a',.8);g.rectangle(F+28,S*.27+k*16,rng.uniform(50,90),4);g.fill();g.rectangle(S-50,S*.27+k*16,22,4);g.fill()
    for k in range(6):text(' '.join(rng.choice(SMALL,3)),F+(S-F)/2,S*.61+k*13,9,ink if st!=2 else '#ffffff',b=0,mw=S-F-36)
    rr(F+30,S*.80,S-F-60,58,3);col('#ffffff');g.fill();x=F+38
    while x<S-44:q=rng.choice([2,2,3,5]);col('#111111');g.rectangle(x,S*.80+6,q,40);g.fill();x+=q+rng.choice([2,3,4])
    g.restore()
a=np.ndarray((S*N,S*N,4),np.uint8,sf.get_data())[...,:3].copy()
# print is never perfect: grain, faded ink, scuffed edges
n=cv2.resize(rng.normal(0,1,(S*N//2,S*N//2)).astype(np.float32),(S*N,S*N));m=cv2.resize(rng.normal(0,1,(60,60)).astype(np.float32),(S*N,S*N),interpolation=cv2.INTER_CUBIC);a=np.clip(a*(1+n[...,None]*.018+m[...,None]*.03),0,255).astype(np.uint8)
a=cv2.resize(a,(2048,2048),interpolation=cv2.INTER_AREA);cv2.imwrite('../pub/goods.webp',a,[cv2.IMWRITE_WEBP_QUALITY,86]);cv2.imwrite('/tmp/goods.jpg',cv2.resize(a,(1300,1300),interpolation=cv2.INTER_AREA))
json.dump([dict(n=p[0],b=p[1],s=p[2],w=p[3],h=p[4],d=p[5],c=p[6],a=p[7],k=p[11]) for p in P],open('goods.json','w'),indent=0);print(len(P))
