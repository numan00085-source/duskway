# makes the ground, wall and roof pictures: own drawings plus CC0 photos (Poly Haven, ambientCG)
import numpy as np,cv2,os
R='/tmp/ref/np_com.mavrodiev.asset-library/package/Textures/';O='/home/claude/drive/public/t/';os.makedirs(O,exist_ok=True)
rs=np.random.RandomState(7)
def wb(a,s):# blur that wraps round the edges
    k=int(s*4)|1;p=min(a.shape[0]//2,k);b=np.pad(a,((p,p),(p,p))+((0,0),)*(a.ndim-2),mode='wrap').astype(np.float32);b=cv2.GaussianBlur(b,(0,0),s);return b[p:-p,p:-p]
def ns(n,s,q=0):r=np.random.RandomState(q);a=wb(r.randn(n,n).astype(np.float32),s);return (a-a.mean())/a.std()
def nm(h,k):dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k;z=np.ones_like(h);l=np.sqrt(dx*dx+dy*dy+1);return np.dstack([(-dx/l*.5+.5),(dy/l*.5+.5),(z/l*.5+.5)])
def sv(n,a,q=84):cv2.imwrite(O+n+'.webp',cv2.cvtColor((np.clip(a,0,1)*255).astype(np.uint8),cv2.COLOR_RGB2BGR) if a.ndim==3 else (np.clip(a,0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
def rd(p,n=1024):return cv2.resize(cv2.cvtColor(cv2.imread(R+p),cv2.COLOR_BGR2RGB),(n,n),interpolation=cv2.INTER_AREA).astype(np.float32)/255
N=1024
# asphalt: small stones of many greys pressed in tar (tile = 2.4 m)
h=np.zeros((N,N),np.float32);c=np.zeros((N,N,3),np.float32)+.205;v=np.zeros((N,N),np.float32)
for r0,cnt in((7,2600),(5,7000),(3,22000),(2,26000)):
    for _ in range(cnt):
        x,y=rs.randint(0,N,2);r=max(1,int(r0*(.7+.6*rs.rand())));g=rs.normal(.33,.085);t=np.array([1+rs.normal(0,.035),1,1+rs.normal(0,.04)])*g
        ax=(r,max(1,int(r*(.6+.4*rs.rand()))));an=rs.randint(180)
        for ox in((0,) if r<x<N-r else(-N,0,N)):
            for oy in((0,) if r<y<N-r else(-N,0,N)):
                cv2.ellipse(c,(x+ox,y+oy),ax,an,0,360,tuple(float(q) for q in t),-1);cv2.ellipse(h,(x+ox,y+oy),ax,an,0,360,float(.5+.5*rs.rand()),-1)
h=wb(h,.9);c=c*(.55+.55*h[...,None])*(1+.05*ns(N,60,1)[...,None]+.035*ns(N,14,2)[...,None]);sv('asph_c',wb(c,.5)*1.0,86);sv('asph_n',nm(h,1.5),82)
# lawn: many short blades (tile = 2.5 m)
c=np.zeros((N,N,3),np.float32);c[:]=(.12,.15,.055);h=np.zeros((N,N),np.float32)
pal=np.array([[.25,.36,.10],[.31,.42,.13],[.20,.31,.085],[.37,.44,.17],[.42,.42,.20],[.17,.27,.08]])
for k in range(5):
    for _ in range(17000):
        x,y=rs.randint(0,N,2);a=rs.rand()*6.283;l=rs.uniform(9,26);p=pal[min(5,int(rs.exponential(1.5)))]*(.62+.12*k+.18*rs.rand());x2,y2=int(x+np.cos(a)*l),int(y+np.sin(a)*l)
        for ox in((0,) if 28<x<N-28 else(-N,0,N)):
            for oy in((0,) if 28<y<N-28 else(-N,0,N)):cv2.line(c,(x+ox,y+oy),(x2+ox,y2+oy),tuple(float(q) for q in p),1 if rs.rand()<.55 else 2,cv2.LINE_AA);cv2.line(h,(x+ox,y+oy),(x2+ox,y2+oy),(k+1)/5,1,cv2.LINE_AA)
c*=(1+.07*ns(N,40,3)[...,None]);sv('lawn_c',c,82);sv('lawn_n',nm(wb(h,.8),1.3),76)
# pavement: concrete slabs with joints (tile = 3 m, slabs 1.5 m)
c=rd('ambientCG/Concrete034/Concrete034_1K-JPG_Color.jpg');c=np.tile(cv2.resize(c,(512,512),interpolation=cv2.INTER_AREA),(2,2,1));j=np.ones((N,N),np.float32)
for q in(0,512):j[(np.arange(-5,6)+q)%N,:]=0;j[:,(np.arange(-5,6)+q)%N]=0
j=wb(j,2);sp=1-.10*(rs.rand(N,N)>.985);tone=np.ones((N,N),np.float32);
for a in(0,1):
    for b in(0,1):tone[a*512:a*512+512,b*512:b*512+512]=[.97,1.03,1.0,.94][a*2+b]
c=c*np.array([.80,.775,.72])*(.45+.55*j[...,None])*(1+.05*ns(N,50,5)[...,None]+.03*ns(N,9,6)[...,None])*sp[...,None]*tone[...,None];sv('pave_c',c,84);sv('pave_n',nm(j*3+ns(N,1.2,8)*.12+ns(N,4,9)*.15,1.1),78)
# lap siding, white, tinted by the house colour (tile = 1.6 m, boards 0.2 m)
y=np.arange(N);b=(y%128)/128.;hh=np.repeat((b)[:,None],N,1).astype(np.float32);sh=np.where(b<.07,.52+b*5,1.)*(1-.05*(1-b));c=np.repeat(sh[:,None],N,1)*(1+.012*ns(N,1.5,11)+.02*ns(N,50,12))
for r in range(8):
    x=rs.randint(N);c[r*128+8:r*128+128,x:x+2]*=.72
g=wb((rs.randn(N,N)).astype(np.float32),.6);g=cv2.blur(np.pad(g,((0,0),(40,40)),mode='wrap'),(61,1))[:,40:-40];c=c*(1+.10*g);sv('side_c',np.dstack([c*.93]*3),84)
sv('side_n',nm(hh*5+g*1.0,1.0),82)
# asphalt roof shingles, light grey, tinted (tile = 2 m)
c=np.zeros((N,N),np.float32);h=np.zeros((N,N),np.float32)
for r in range(16):
    x=0;off=rs.randint(60)
    while x<N:
        w=rs.randint(44,96);t=.72+.24*rs.rand();xs=(np.arange(x,min(x+w,N+60))+off)%N;ys=np.arange(r*64,r*64+64);c[np.ix_(ys,xs)]=t;d=(np.arange(64)/64.)[:,None];h[np.ix_(ys,xs)]=d*.8+.35*rs.rand();e=xs[:2];c[np.ix_(ys,e)]*=.55;x+=w
    c[r*64:r*64+5]*=.52
c*=1+.13*rs.randn(N,N);c=wb(c,.6)*(1+.05*ns(N,60,14));sv('roof_c',np.dstack([c,c,c]),80);sv('roof_n',nm(wb(h,1)*3+wb(rs.randn(N,N).astype(np.float32),.8)*.5,1.0),76)
# photos
def ph(n,p,q,tint=(1,1,1),k=1.,sz=1024,nq=80):
    c=rd(p,sz)*np.array(tint);m=c.mean((0,1));sv(n+'_c',m+(c-m)*k,q)
    for e in('NormalGL','nor_gl_1k'):
        f=p.replace('Color',e).replace('diff_1k',e)
        if f!=p and os.path.exists(R+f):sv(n+'_n',rd(f,sz),nq)
ph('brick','ambientCG/Bricks051/Bricks051_1K-JPG_Color.jpg',84,(.74,.70,.68));ph('grav','PolyHaven/rocky_trail/rocky_trail_diff_1k.jpg',80,(.95,1.0,1.08))
ph('plas','ambientCG/PaintedPlaster004/PaintedPlaster004_1K-JPG_Color.jpg',80,(1,1,1),sz=512)
a=cv2.imread(O+'plas_c.webp').astype(np.float32)/255;g=a.mean(2);g=g/g.mean()*.86;sv('plas_c',np.dstack([g]*3),82)
ph('conc','ambientCG/Concrete034/Concrete034_1K-JPG_Color.jpg',80,(.93,.92,.89),sz=512);ph('soil','PolyHaven/brown_mud_leaves_01/brown_mud_leaves_01_diff_1k.jpg',78,(.95,.95,.9),sz=512)
# worn paint and tar: r = large patches, g = cracks, b = fine wear, a unused (tile = 16 m)
M=1024;cr=np.zeros((M,M),np.float32)
for _ in range(26):
    x,y=rs.rand(2)*M;a=rs.rand()*6.28
    for s in range(rs.randint(20,110)):
        a+=rs.normal(0,.34);x2=x+np.cos(a)*7;y2=y+np.sin(a)*7
        for ox in(-M,0,M):
            for oy in(-M,0,M):cv2.line(cr,(int(x+ox),int(y+oy)),(int(x2+ox),int(y2+oy)),1.,2 if rs.rand()<.3 else 1,cv2.LINE_AA)
        x,y=x2,y2
        if rs.rand()<.04:a+=rs.choice([-1,1])*1.1
p=ns(M,40,21)*.6+ns(M,14,22)*.4;f=ns(M,2.2,23)*.55+ns(M,.9,24)*.45;sv('wear',np.dstack([p*.16+.5,wb(cr,.7),f*.18+.5]),88)
for f in sorted(os.listdir(O)):print(f,os.path.getsize(O+f)//1024,end=' | ')
