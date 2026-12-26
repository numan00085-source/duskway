import numpy as np,cv2,sys
S=1024;rng=np.random.default_rng(7);OUT='/home/claude/horror/game/public/'
fx=np.fft.fftfreq(S)[:,None]*S;fy=np.fft.fftfreq(S)[None,:]*S;FR=np.hypot(fx,fy);FR[0,0]=1
def fbm(b=1.8,lo=1,hi=400,ax=1.,ay=1.,seed=None):
    r=np.random.default_rng(seed) if seed is not None else rng
    f=np.hypot(fx*ay,fy*ax);f[0,0]=1
    a=np.fft.ifft2(np.fft.fft2(r.normal(size=(S,S)))*f**(-b)*(f>=lo)*(f<=hi)).real;a-=a.mean();a/=a.std();return a.astype(np.float32)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
yy,xx=np.mgrid[0:S,0:S].astype(np.float32);u=xx/S*2-1;v=1-yy/S*2 # v up
def blur(a,s):
    k=cv2.copyMakeBorder(a.astype(np.float32),64,64,64,64,cv2.BORDER_WRAP);return cv2.GaussianBlur(k,(0,0),s)[64:-64,64:-64]
def normal(h,px):
    """h in metres, px = metres per pixel"""
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*px);gy=-(np.roll(h,-1,0)-np.roll(h,1,0))/(2*px)
    n=np.dstack([-gx,-gy,np.ones_like(h)]);return n/np.linalg.norm(n,axis=2,keepdims=True)
def cav(h,s,k):return np.clip(1-np.clip(blur(h,s)-h,0,None)*k,0,1)
def lines(n,lmin,lmax,wid,ang=None,arc=0):
    m=np.zeros((S,S),np.uint8);o=np.zeros((S,S),np.float32)
    for _ in range(n):
        p=rng.uniform(0,S,2);a=rng.uniform(0,np.pi) if ang is None else rng.normal(ang,.12);L=rng.uniform(lmin,lmax);k=rng.uniform(-arc,arc);pts=[p+np.array([np.cos(a+k*t)*t*L,np.sin(a+k*t)*t*L]) for t in np.linspace(0,1,12)]
        m[:]=0;cv2.polylines(m,[np.int32(np.array(pts)*8)],False,255,wid if rng.random()<.8 else wid+1,cv2.LINE_AA,3);o=np.maximum(o,m/255*rng.uniform(.25,1))
    return o
px=1.1/S
C=[];N_=[]
def put(col,h,ro,met,pxm=px):
    n=normal(h,pxm);C.append(np.dstack([np.clip(col,0,1)]).astype(np.float32));N_.append(np.dstack([n[...,0]*.5+.5,n[...,1]*.5+.5,np.clip(ro,.03,1)]).astype(np.float32))
# galvanised crystals
pts=rng.uniform(0,S,(900,2));gy_,gx_=np.mgrid[0:S,0:S];from scipy.spatial import cKDTree
pp=np.concatenate([pts+np.array([i,j])*S for i in(-1,0,1) for j in(-1,0,1)]);_,ix=cKDTree(pp).query(np.c_[(gx_+fbm(2,2,60)*5).ravel(),(gy_+fbm(2,2,60)*5).ravel()]);SP=rng.uniform(0,1,900)[ix%900].reshape(S,S).astype(np.float32);SP=blur(SP,1.2)
EDGE=1-np.maximum(np.abs(u),np.abs(v))
def metal(kind):
    r=np.maximum(np.abs(u),np.abs(v));h=.024*(1-r) # cross break
    d=np.minimum(np.abs(u-v),np.abs(u+v))/np.sqrt(2);h+=.0016*np.exp(-(d/.010)**2)*(EDGE>.06)
    h+=fbm(2.6,1,14)*.0011+fbm(2.2,5,40)*.00016
    # edge fold and screws
    h-=.004*np.exp(-((EDGE-.055)/.006)**2)
    scr=np.zeros((S,S),np.float32);sd=np.ones((S,S),np.float32)
    for t in(-.82,-.42,0,.42,.82):
        for a,b in((t,.972),(t,-.972),(.972,t),(-.972,t)):
            q=np.hypot(u-a,v-b);sd=np.minimum(sd,q);scr=np.maximum(scr,sm(.0125,.0105,q));sl=(np.abs((u-a)*np.cos(a*9+b)+(v-b)*np.sin(a*9+b))<.0018)&(q<.0095);h=np.where(sl,h-.001,h)
    h+=scr*.0032*np.sqrt(np.clip(1-(sd/.0135)**2,0,1))
    brush=fbm(1.1,6,60,ax=.06,ay=1.);h+=brush*.000002
    s1=lines(260,30,260,1,arc=.5);s2=lines(46,120,700,1,arc=.3);h-=s1*.00006+s2*.00012
    base=np.array([.36,.372,.36]);val=1+(SP-.5)*.13+brush*.010+fbm(2,1,30)*.07
    ro=.36+(SP-.5)*.10+fbm(1.6,2,200)*.045+brush*.02
    col=base*val[...,None]
    col=col*(1+(s1*.25+s2*.22)[...,None]);ro=ro-s1*.05
    g=fbm(1.9,1,300);ed=np.exp(-EDGE/.07)
    # grime in the folds and at the edges
    gm=sm(-.7,2.9,g+ed*2.6+np.exp(-(d/.012)**2)*.7+fbm(1.2,8,500)*.25);kg={'wall':.55,'wall2':.75,'claw':.6,'ceil':.8,'floor':.85,'floor2':.9}[kind]
    col=col*(1-gm*kg)[...,None]+np.array([.085,.075,.055])*(gm*kg)[...,None];ro=ro+gm*.3
    # rust from seams and screws
    rn=fbm(1.5,3,500);ru=sm(1.0,2.0,rn*.75+np.exp(-sd/.05)*1.5+ed*1.2+{'wall':-.5,'wall2':.15,'claw':0,'ceil':.25,'floor':.1,'floor2':.35}[kind])
    if kind in('wall','wall2','claw'):
        st=fbm(1.3,3,300,ax=.045,ay=1.);st=sm(.7,2.,st+ .9*(v-.0)*1.0-.2);ru=np.maximum(ru,st*{'wall':.25,'wall2':.75,'claw':.4}[kind]*sm(-.98,.3,v))
        w=sm(.6,2.6,fbm(1.6,3,300,ax=.05,ay=1.)+.6*v);col=col*(1-w*.38)[...,None];ro=ro-w*.12
    rc=np.array([.215,.088,.034])*(1+fbm(1.2,8,500)*.28)[...,None]
    col=col*(1-ru*.9)[...,None]+rc*(ru*.9)[...,None];ro=ro+ru*.5;h+=ru*fbm(1.,30,500)*.00010
    if kind.startswith('floor'):
        du=sm(-.5,1.3,fbm(1.7,1,200)+ .5*ed);sw=np.zeros((S,S),np.float32)
        # things were dragged along here
        for _ in range(7 if kind=='floor' else 14):
            x0=rng.uniform(.1,.9)*S;w=rng.uniform(16,60);cx=x0+np.sin(yy[:,0]/S*2*np.pi+rng.uniform(0,6))*rng.uniform(4,26);sw=np.maximum(sw,np.exp(-((xx-cx[:,None])/w)**4)*rng.uniform(.4,.95)*sm(-1.,1.,fbm(1.5,2,300,ax=.1,ay=1)+.5))
        du=du*(1-sw*.9);col=col*(1-du*.62)[...,None]+np.array([.21,.195,.165])*(du*.62)[...,None]*(1+fbm(.9,20,500)*.12)[...,None];ro=ro+du*.42;h+=du*fbm(.8,40,500)*.00006
        if kind=='floor2':
            # dark smears left by hands
            sme=np.zeros((S,S),np.float32)
            for hx,hy,a in((.32,.66,.1),(.68,.34,-.15)):
                for k,(ox,L) in enumerate(((-.075,.13),(-.04,.20),(0,.22),(.036,.19),(.075,.10))):
                    for t in np.linspace(0,1,40):
                        c_=(hx+ox+np.sin(a)*t*L*1.4)*S;cy=(hy-.05-t*L)*S;sme=np.maximum(sme,np.exp(-(((xx-c_)/9)**2+((yy-cy)/14)**2))*(1-.75*t))
                sme=np.maximum(sme,np.exp(-(((xx-hx*S)/58)**2+((yy-hy*S)/48)**2)**1.5)*.9)
            sme*=sm(-1.4,.6,fbm(1.3,6,400));col=col*(1-sme*.86)[...,None]+np.array([.040,.014,.011])*(sme*.86)[...,None];ro=ro-sme*.32
    if kind=='claw':
        cl=np.zeros((S,S),np.float32)
        for x0,y0,L,sl in((.30,.18,.52,.12),(.60,.36,.44,-.16)):
            for k in range(4):
                for t in np.linspace(0,1,170):
                    cx=(x0+k*.052+sl*t+.012*np.sin(t*9+k))*S;cy=(y0+L*t+.02*abs(k-1.4))*S;x1,y1=int(cx)-9,int(cy)-9
                    if 0<=x1<S-18 and 0<=y1<S-18:
                        q=np.exp(-((xx[y1:y1+18,x1:x1+18]-cx)**2+(yy[y1:y1+18,x1:x1+18]-cy)**2)/(6*(1.05-abs(2*t-1)**3)+.1));cl[y1:y1+18,x1:x1+18]=np.maximum(cl[y1:y1+18,x1:x1+18],q)
        h-=cl*.0045;h+=(blur(cl,7)-cl*.4)*.004;col=col*(1-cl*.2)[...,None]+np.array([.62,.63,.60])*(cl*.35)[...,None];ro=ro-cl*.12
    if kind=='wall2':
        for _ in range(5):
            a,b,rr=rng.uniform(-.7,.7),rng.uniform(-.7,.7),rng.uniform(.10,.28);q=np.hypot(u-a,(v-b)*rng.uniform(.7,1.3));h-=.012*rr/.2*np.exp(-(q/rr)**2*2.2)
    a=cav(h,10,160);col=col*(.45+.55*a)[...,None];col*=(1-.6*np.exp(-EDGE/.016))[...,None]
    put(col,h,ro,1)
for k in('wall','wall2','claw','ceil','floor','floor2'):metal(k)
# 6 louvre grille: slats over the full tile, open gaps are black (cut by the shader)
n=11;f=((v+1)/2*n)%1;h=.018*f;fr=(EDGE<.09);bar=(np.abs(u)<.03)
h=np.where(fr|bar,.02,h);col=np.ones((S,S,3))*np.array([.40,.405,.38])*(1+fbm(1.5,2,300)*.07)[...,None];rs=sm(.5,1.7,fbm(1.6,3,500)+.4);col=col*(1-rs*.8)[...,None]+np.array([.17,.075,.035])*(rs*.8)[...,None];gap=(f>.60)&~fr&~bar;col[gap]=0
put(col*(.4+.6*cav(blur(h,1),8,80))[...,None],blur(h,1.2),.5+rs*.35,1)
# 7 boards
nb=6;b=((u+1)/2*nb);bi=np.floor(b).astype(int)%nb;bf=b%1;ends=(np.array([.3,.75,.12,.55,.9,.4])[bi]);gl=np.zeros((S,S),np.float32);H=np.zeros((S,S),np.float32);T=np.zeros((S,S),np.float32)
for k in range(nb):
    m=bi==k;w=fbm(2.0,1,60,ax=.10,ay=1.,seed=50+k);r=np.sin((xx/S*30+w*3.2+k*7)*2*np.pi*.9)*.5+.5;fi=fbm(1.,3,60,ax=.03,ay=1.,seed=70+k)
    T[m]=(r*.55+fi*.16)[m];H[m]=(fi*.00012+r*.0004+fbm(2.4,1,5,seed=90+k)*.0012+rng.normal(0,.0015))[m]
gp=np.minimum(bf,1-bf)*(S/nb);yo=np.abs(yy/S-ends)*S;gapd=np.minimum(gp,yo);H-=.010*np.exp(-(gapd/3.2)**2)
tone=np.array([.92,1.1,.8,1.0,1.2,.88])[bi];col=(np.array([.215,.125,.066])*(1-T[...,None]*.55)+np.array([.03,.012,.004]))*tone[...,None]
g=sm(.0,1.8,fbm(1.7,1,300));col=col*(1-g*.55)[...,None]+np.array([.05,.04,.03])*(g*.4)[...,None];a=cav(H,6,260);nl=np.ones((S,S),np.float32)
for k in range(nb):
    for y0 in(ends[k*0+k]*S-22,ends[k]*S+22):
        for q in(.25,.75):nl=np.minimum(nl,np.hypot(xx-(k+q)*S/nb,yy-y0)/6)
col=col*(.3+.7*a)[...,None]*(1-.7*np.exp(-nl**2))[...,None]
put(col,H,.62+g*.2-T*.05,0,px)
# 8 concrete
g=fbm(1.8,1,500);h=fbm(1.9,2,300)*.0007;po=np.zeros((S,S),np.float32)
for _ in range(420):
    a,b,r=rng.uniform(0,S,3)[0],rng.uniform(0,S),rng.uniform(1.2,5);y0,x0=int(b),int(a);s_=slice(max(0,y0-9),y0+9),slice(max(0,x0-9),x0+9);po[s_]=np.maximum(po[s_],np.exp(-((xx[s_]-a)**2+(yy[s_]-b)**2)/r**2))
h-=po*.0022;col=np.array([.235,.235,.22])*(1+g*.09)[...,None];w=sm(.2,2.8,fbm(1.9,2,300,ax=.09,ay=1)+.7*v);col=col*(1-w*.16)[...,None];m_=sm(.2,2.4,fbm(1.8,2,400)-.5*v+fbm(1.1,10,500)*.2);col=col*(1-m_*.55)[...,None]+np.array([.045,.055,.035])*(m_*.55)[...,None]
cr=np.abs(fbm(1.9,1,80,seed=11));cr=np.exp(-(cr/.018)**2)*sm(.2,1.,fbm(2,1,6,seed=12));h-=cr*.004;col=col*(1-cr*.7)[...,None]*(1-po*.5)[...,None];put(col,h,.78-w*.35,0)
# 9 old wall tiles
nt=8;tu=((u+1)/2*nt);tv=((v+1)/2*nt);iu=np.floor(tu).astype(int)%nt;iv=np.floor(tv).astype(int)%nt;R=rng.uniform(0,1,(nt,nt));e=np.minimum(np.minimum(tu%1,1-tu%1),np.minimum(tv%1,1-tv%1))*S/nt;gr=np.exp(-(e/3.)**4);rt=R[iv,iu]
h=.0035*(1-np.exp(-(e/4.5)**2));tilt=rng.normal(0,.012,(nt,nt,2));h+=((tu%1-.5)*tilt[iv,iu,0]+(tv%1-.5)*tilt[iv,iu,1])*.12*.14;br=(rt<.05)
col=np.array([.42,.46,.41])*(1+(rt-.5)*.16)[...,None];g=sm(.1,1.9,fbm(1.7,1,300)+np.exp(-e/9)*.8);col=col*(1-g*.75)[...,None]+np.array([.075,.06,.035])*(g*.7)[...,None];st=sm(.8,2.,fbm(1.3,3,300,ax=.05,ay=1.)+.7*v);col=col*(1-st*.55)[...,None]+np.array([.12,.055,.02])*(st*.4)[...,None]
cr=np.exp(-(np.abs(fbm(1.7,2,100,seed=21))/.02)**2)*sm(.4,1.2,fbm(2,1,8,seed=22));h-=cr*.002;col=col*(1-cr*.75)[...,None];col=np.where(br[...,None],np.array([.16,.155,.14])*(1+fbm(1.2,6,400)*.15)[...,None],col);h=np.where(br,h*0-.003+fbm(1.4,8,300)*.0006,h);col=col*(1-gr*.85)[...,None]+np.array([.05,.045,.035])*(gr*.85)[...,None]
put(col,h,.18+g*.45+gr*.4+br*.5,0)
# 10 chipped paint on steel (props)
g=fbm(1.7,2,500);ch=sm(1.05,1.25,fbm(1.55,2,500));h=-ch*.0004+fbm(1.6,10,400)*.00005;s1=lines(160,20,200,1,arc=.4);h-=s1*.00008
col=np.array([.80,.80,.80])*(1+g*.05)[...,None]*(1-s1*.2)[...,None];gm=sm(.3,1.8,fbm(1.8,1,300));col=col*(1-gm*.45)[...,None];rc=np.array([.30,.13,.055])*(1+fbm(1.2,8,500)*.3)[...,None];col=np.where(ch[...,None]>.02,col*(1-ch)[...,None]+rc*ch[...,None],col);put(col,h,.42+gm*.25+ch*.4,0)
# 11 rust
g=fbm(1.6,2,500);h=fbm(1.3,4,500)*.00035;col=np.array([.20,.088,.040])*(1+g*.32)[...,None]+np.array([.05,.03,.02])*sm(.5,2,fbm(1.8,2,300))[...,None];put(col,h,.82+g*.05,0)
srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.clip(a,.0031308,None)**(1/2.4)-.055)
def sheet(L):return np.vstack([np.hstack(L[i:i+4]) for i in(0,4,8)])
sC=(srgb(np.clip(sheet(C),0,1))*255+.5).astype(np.uint8)[...,::-1];sN=(np.clip(sheet(N_),0,1)*255+.5).astype(np.uint8)[...,::-1]
np.save('C.npy',sC);np.save('N.npy',sN)
for n,s,q in(('hi',1024,84),('lo',512,84)):
    a=sC if s==S else cv2.resize(sC,(4*s,3*s),interpolation=cv2.INTER_AREA);b=sN if s==S else cv2.resize(sN,(4*s,3*s),interpolation=cv2.INTER_AREA)
    cv2.imwrite(OUT+f't_c_{n}.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q]);cv2.imwrite(OUT+f't_n_{n}.webp',b,[cv2.IMWRITE_WEBP_QUALITY,q])
cv2.imwrite('../shots/c.jpg',np.hstack([cv2.resize(sC,(1040,780),interpolation=cv2.INTER_AREA),cv2.resize(sN,(1040,780),interpolation=cv2.INTER_AREA)]))
