import numpy as np,subprocess,os
from scipy.signal import butter,sosfilt,lfilter,fftconvolve,resample_poly
SR=44100;rng=np.random.default_rng(11);OUT='/home/claude/horror/game/public/s/';os.makedirs(OUT,exist_ok=True)
t=lambda d:np.arange(int(d*SR))/SR
nz=lambda n:rng.normal(0,1,n)
def bp(x,a,b,o=2):return sosfilt(butter(o,[a/(SR/2),min(b/(SR/2),.99)],'band',output='sos'),x)
def lp(x,f,o=2):return sosfilt(butter(o,min(f/(SR/2),.99),output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x)
def env(n,a,d,p=1.):x=np.arange(n)/SR;return np.minimum(x/max(a,1e-4),1)*np.exp(-np.maximum(x-a,0)/d)**p
def add(a,b,i=0,g=1.):
    i=int(i*SR) if isinstance(i,float) else i;n=min(len(b),len(a)-i)
    if n>0:a[i:i+n]+=b[:n]*g
    return a
def modes(d,fs,ds,gs):
    x=t(d);o=np.zeros(len(x))
    for f,q,g in zip(fs,ds,gs):o+=g*np.sin(2*np.pi*f*x+rng.uniform(0,6))*np.exp(-x/q)
    return o
def sheet(d,f0=70,n=40,dec=.5,top=4000,bright=.6):
    """a thin steel sheet that is hit"""
    f=f0*(1+np.sort(rng.uniform(0,1,n))**1.6*(top/f0));dd=dec*(f0/f)**.42*rng.uniform(.5,1.4,n);g=(f0/f)**bright*rng.uniform(.3,1,n);x=t(d);o=np.zeros(len(x))
    for a,b,c in zip(f,dd,g):
        o+=c*np.sin(2*np.pi*(a*x+a*.012*(1-np.exp(-x*9))/9)+rng.uniform(0,6))*np.exp(-x/b)
    return o
def ir(d=1.6,lo=120,hi=5200,comb=(.0062,.0091,.0134,.0187)):
    x=t(d);o=nz(len(x))*np.exp(-x/(d*.22))
    for c in comb:
        k=int(c*SR);b=np.zeros(k+1);b[0]=1;o=lfilter([1],np.r_[1,np.zeros(k-1),-.78],o)
    o=bp(o,lo,hi);o[0]=0;return o/np.abs(o).max()
IR=ir()
def wet(x,g=.35,d=1.2,r=None):
    y=np.concatenate([x,np.zeros(int(d*SR))]);w=fftconvolve(x,IR if r is None else r)[:len(y)];w/=max(1e-9,np.abs(w).max())/max(1e-9,np.abs(x).max());return y+np.pad(w,(0,len(y)-len(w)))*g
def norm(x,p=.9):return x/max(1e-9,np.abs(x).max())*p
def fade(x,a=.004,b=.03):n=int(a*SR);m=int(b*SR);x=x.copy();q=(lambda w:w[:,None] if x.ndim==2 else w);x[:n]*=q(np.linspace(0,1,n));x[-m:]*=q(np.linspace(1,0,m));return x
def loop(x,xf=1.):
    n=int(xf*SR);a=x[:-n].copy();w=np.linspace(0,1,n);a[:n]=a[:n]*np.sqrt(w)+x[-n:]*np.sqrt(1-w);return a
def save(n,x,k=80,ch=1):
    x=np.asarray(x,np.float32);x=x if x.ndim==2 else x[:,None];subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac',str(x.shape[1]),'-i','-','-c:a','libmp3lame','-b:a',f'{k}k',OUT+n+'.mp3'],input=np.clip(x,-1,1).tobytes(),check=True)
def soft(x,g):return np.tanh(x*g)/np.tanh(g)
# ---- the player
for i in range(5):
    d=.55;x=t(d);a=sheet(d,rng.uniform(85,120),26,.16,1500,1.1)*.8+lp(nz(len(x)),420)*env(len(x),.004,.030)*2.4+bp(nz(len(x)),900,3800)*env(len(x),.006,.022)*.35;save(f'palm{i}',fade(norm(wet(a,.22,.5),.55)))
for i in range(3):
    d=.5;x=t(d);e=np.sin(np.pi*np.clip(x/d,0,1))**1.5*(.6+.4*lp(nz(len(x)),18)*8);a=bp(nz(len(x)),500,2600)*e*.5+sheet(d,60,14,.18,500,1.2)*.35;save(f'knee{i}',fade(norm(wet(a,.15,.4),.4)))
def breath(d,lo,hi,sh,vo=0):
    x=t(d);e=np.sin(np.pi*(x/d)**sh)**1.4;n=nz(len(x));o=bp(n,lo,hi)*1.+bp(n,lo*2.4,hi*2.2)*.45+bp(n,3500,8000)*.10;o*=e
    if vo:o+=bp(np.sign(np.sin(2*np.pi*np.cumsum(118+18*np.sin(x*9))/SR))*e,300,1500)*vo
    return o
def bloop(cy,ins,out,p,vo=0):
    o=np.zeros(int(cy*4*SR))
    for k in range(4):
        a=k*cy+rng.uniform(0,.05)*cy;add(o,breath(ins,700,1900,.8)*rng.uniform(.8,1.1),float(a));add(o,breath(out,380,1200,.55,vo)*rng.uniform(.9,1.2),float(a+ins+.08*cy))
    return norm(o,p)
save('br_calm',bloop(3.4,1.2,1.5,.5),64);save('br_fear',bloop(1.35,.48,.62,.75,.05),64)
g=np.concatenate([breath(.55,800,2600,.5)*1.5,np.zeros(int(.1*SR))]);save('br_in',norm(g,.8),64);g=np.zeros(int(2.4*SR));add(g,breath(.9,380,1300,.35,.12)*1.4,0.);add(g,breath(.45,800,2300,.7),1.0);add(g,breath(.7,380,1200,.5),1.55);save('br_out',norm(g,.85),64)
x=t(.7);h=np.sin(2*np.pi*(46*x+20*(1-np.exp(-x*30))/30))*env(len(x),.006,.075)+.0;h2=np.zeros(len(x));add(h2,h);add(h2,h*.72,.19);save('heart',norm(lp(h2,190),.95),64)
# ---- metal
for i in range(4):
    d=1.8;a=sheet(d,rng.uniform(42,60),70,.75,3600,.75);x=t(d);a+=lp(nz(len(x)),160)*env(len(x),.002,.09)*7+bp(nz(len(x)),300,2400)*env(len(x),.001,.03)*1.6;a=soft(norm(a,1),2.6);save(f'bang{i}',fade(norm(wet(a,.5,1.4),.95)),96)
for i in range(4):
    d=.45;o=np.zeros(int(d*SR));k=0.
    while k<d-.09:add(o,(sheet(.09,rng.uniform(700,1500),10,.012,5200,.35)*.7+hp(nz(int(.09*SR)),2500)*env(int(.09*SR),.0005,.004))*rng.uniform(.4,1),k);k+=rng.uniform(.028,.060)
    save(f'nail{i}',fade(norm(wet(o,.3,.5),.6)))
for i in range(4):
    d=.7;a=sheet(d,rng.uniform(58,80),40,.24,1800,.95)+lp(nz(int(d*SR)),260)*env(int(d*SR),.003,.05)*4;o=norm(a,1);b=hp(nz(int(.05*SR)),2000)*env(int(.05*SR),.001,.008);add(o,b,.0,.25);add(o,b,.03,.2);save(f'hit{i}',fade(norm(wet(soft(o,1.6),.35,.8),.8)))
def creak(d,f0,f1,j):
    x=t(d);f=f0+(f1-f0)*(x/d)**1.4+lp(nz(len(x)),7)*f0*j*18;ph=np.cumsum(f)/SR;p=(ph%1<.10).astype(float)-.1;p*=np.sin(np.pi*x/d)**.6;o=np.zeros(len(x))
    for c,q in((310,9),(520,14),(860,16),(1340,20),(2150,20),(3300,18)):
        c*=rng.uniform(.8,1.25);w=2*np.pi*c/SR;r=1-np.pi*c/q/SR;o+=lfilter([1-r],[1,-2*r*np.cos(w),r*r],p)*rng.uniform(.4,1)
    return o
for i,(d,a,b,j) in enumerate(((2.2,16,42,.02),(1.5,60,25,.03),(2.8,9,24,.02),(1.8,34,90,.03))):save(f'creak{i}',fade(norm(wet(creak(d,a,b,j),.5,1.4),.7),.05,.2))
save('door',fade(norm(wet(np.r_[creak(.75,70,140,.03),np.zeros(200)]*.6,.3,.5),.55)))
a=sheet(1.2,95,60,.35,4200,.55);add(a,sheet(.8,240,30,.12,5000,.4),.05,.5);add(a,hp(nz(9000),1500)*env(9000,.001,.02),0.,2);save('slam',fade(norm(wet(soft(norm(a,1),2.),.45,1.),.9)))
for i in range(2):a=sheet(1.4,60,70,.5,4200,.6);[add(a,sheet(.5,rng.uniform(300,700),14,.10,5500,.3),float(rng.uniform(.02,.4)),.35) for _ in range(6)];save(f'bash{i}',fade(norm(wet(soft(norm(a,1),3.2),.45,1.2),.95)))
# ---- the thing
def glott(f,x,rough=0.,sh=.35):
    ph=np.cumsum(f)/SR;p=ph%1;g=np.where(p<sh,np.sin(np.pi*p/sh)**2,0)-.2;g=np.diff(g,prepend=0)*8;return g*(1+rough*np.sign(np.sin(2*np.pi*np.cumsum(f*.5)/SR)))
def form(x,F):
    o=np.zeros(len(x))
    for f,b,g in F:r=np.exp(-np.pi*b/SR);w=2*np.pi*f/SR;o+=lfilter([(1-r)*2],[1,-2*r*np.cos(w),r*r],x)*g
    return o
def shriek(d,f0,f1,f2,rg,seed):
    r=np.random.default_rng(seed);x=t(d);f=np.interp(x/d,[0,.10,.45,.8,1],[f0,f1,f1*1.08,f1*.95,f2])*(1+.012*lp(r.normal(0,1,len(x)),30)*20+.03*np.sin(2*np.pi*11*x)*np.minimum(x*2,1));am=1+rg*np.sin(2*np.pi*np.cumsum(62+22*lp(r.normal(0,1,len(x)),8)*30)/SR)
    s=glott(f,x,.55)*am+r.normal(0,1,len(x))*.16*(1+np.sin(2*np.pi*np.cumsum(f)/SR));o=form(s,[(950,130,1),(1650,170,.9),(2900,260,.8),(3900,380,.55),(5600,600,.25)]);return o*np.minimum(x/.02,1)*np.interp(x/d,[0,.75,1],[1,.85,0])
a=shriek(2.0,320,980,520,.75,1);b=shriek(2.0,230,640,300,.9,2);c=shriek(2.0,140,250,120,.95,3);x=t(2.0);low=np.sin(2*np.pi*np.cumsum(np.interp(x,[0,2],[74,34]))/SR)*np.exp(-x*1.1);m=norm(a,1)*.8+norm(b,1)*.7+norm(c,1)*.8+low*.9
hit=sheet(2.0,44,60,.8,3000,.6);m=soft(m+norm(hit,1)*np.exp(-x*2)*.9,2.3);SC=norm(wet(m,.35,1.0),.98);save('scream',fade(SC,.001,.3),128)
a=shriek(2.6,260,760,330,.5,7);b=shriek(2.6,180,430,210,.7,8);far=lp(norm(a,1)*.6+norm(b,1)*.7,1400);save('farcry',fade(norm(wet(far,1.6,2.2),.6),.05,.6))
def rattle(d,rate,seed,br=.4):
    r=np.random.default_rng(seed);x=t(d);o=np.zeros(len(x));k=.02
    while k<d-.05:
        n=int(.045*SR);p=np.zeros(n);p[0]=1;c=form(p,[(420*r.uniform(.8,1.2),90,1),(980*r.uniform(.85,1.2),120,.8),(2300,200,.4)]);add(o,c*r.uniform(.5,1),float(k));k+=1/rate*r.uniform(.6,1.5)*(1+.7*np.sin(k*3)**2)
    o=norm(o,1);n=r.normal(0,1,len(x));e=(.5+.5*np.sin(2*np.pi*x*.42-1.3))**1.6;return o*(.35+.65*e)+bp(n,350,1500)*e*br+bp(n,2200,5200)*e*br*.18
save('rattle',loop(norm(wet(rattle(9,24,4),.2,0.01),.8),.8),80);save('sniff',fade(norm(wet(np.concatenate([np.concatenate([breath(q,900,3600,.45)*1.2,np.zeros(int(.07*SR))]) for q in(.14,.12,.22,.40)]),.2,.4),.7)))
x=t(2.2);f=np.interp(x,[0,.4,1.6,2.2],[58,74,66,46])*(1+.05*lp(nz(len(x)),14)*20);gr=form(glott(f,x,.7)*(1+.8*np.sin(2*np.pi*27*x))+nz(len(x))*.12,[(260,90,1),(620,120,.9),(1150,160,.6),(2300,260,.25)])*np.sin(np.pi*x/2.2)**.7;save('growl',fade(norm(wet(soft(norm(gr,1),2.4),.3,.8),.85)))
# ---- machines
o=np.zeros(int(3.0*SR));k=.05
while k<2.9:add(o,sheet(.10,rng.uniform(900,1200),12,.02,6000,.3)*rng.uniform(.5,1),float(k));k+=.062 if (k%.75)<.45 else .15
save('ratchet',norm(wet(o,.2,0.001),.5))
def spark(d):x=t(d);e=(rng.uniform(0,1,len(x))>.9985).astype(float);e=lfilter([1],[1,-.985],e);return hp(nz(len(x)),1800)*np.clip(e,0,1.6)*np.exp(-x*2.2)
save('spark',fade(norm(spark(.8)+np.pad(bp(nz(4000),100,900)*env(4000,.001,.02),(0,int(.8*SR)-4000)),.7)))
x=t(3.6);hum=sum(np.sin(2*np.pi*60*k*x+k)*g for k,g in((1,.6),(2,1),(3,.35),(4,.45),(6,.3),(10,.12)))*np.minimum(x/1.1,1)*np.interp(x,[0,2.4,3.6],[1,.7,0]);cl=sheet(3.6,60,50,.4,3000,.8);P=norm(cl,1)*1.1+hum*.32;[add(P,spark(.25),q,.5) for q in(.35,.52,.95)];wh=np.sin(2*np.pi*np.cumsum(np.interp(x,[0,1.6,3.6],[90,520,560]))/SR)*np.interp(x,[0,1.4,3.4],[0,.10,0]);save('power',fade(norm(wet(P+wh,.35,1.),.9)))
x=t(4);bz=sum(np.sin(2*np.pi*120*k*x+k*k)*g for k,g in((1,1),(2,.7),(3,.4),(5,.3),(8,.18),(13,.08)))*(1+.12*lp(nz(len(x)),9)*16);save('buzz',loop(norm(bz+hp(nz(len(x)),3000)*.08,.5),.5),56)
p=sheet(.5,1900,20,.05,7800,.1)*.6+hp(nz(int(.5*SR)),2500)*env(int(.5*SR),.0005,.03);save('pop',fade(norm(wet(p,.3,.6),.75)))
x=t(6);fn=(lp(nz(len(x)),380)*3+bp(nz(len(x)),380,1100)*.4)*(1+.45*np.sin(2*np.pi*7.0*x)**3)+np.sin(2*np.pi*49*x)*.8;save('fan',loop(norm(fn,.6),1),64)
c=sheet(.12,1500,8,.012,5000,.2);save('click',fade(norm(c,.5)));a=np.zeros(int(.3*SR));add(a,sheet(.2,700,10,.03,4000,.4),0.);add(a,sheet(.2,900,10,.02,5000,.4),.07,.7);save('pick',fade(norm(a,.6)))
w=np.concatenate([creak(1.1,26,60,.03),creak(.9,40,90,.02)]);save('wheel',fade(norm(wet(w+np.pad(sheet(.6,180,30,.1,2500,.6),(0,len(w)-int(.6*SR)))*.6,.4,.8),.7)));a=sheet(2.6,38,70,.9,2400,.8);add(a,np.r_[creak(1.6,12,30,.03)]*1.0,.15,8.);save('hatch',fade(norm(wet(soft(norm(a,1),2.),.6,1.4),.95)))
# ---- shocks and music
def cluster(d,fs,a,dec,trem=0):
    x=t(d);o=np.zeros((len(x),2))
    for f in fs:
        for _ in range(3):
            q=f*rng.uniform(.992,1.008);v=1+.006*np.sin(2*np.pi*rng.uniform(4.8,6.4)*x+rng.uniform(0,6));s=2*((np.cumsum(q*v)/SR+rng.uniform())%1)-1;pan=rng.uniform(.2,.8);o[:,0]+=s*pan;o[:,1]+=s*(1-pan)
    o=np.c_[lp(hp(o[:,0],180),5200),lp(hp(o[:,1],180),5200)];e=np.minimum(x/a,1)*np.exp(-np.maximum(x-a,0)/dec)
    if trem:e=e*(.55+.45*np.sin(2*np.pi*trem*x)**2)
    return o*e[:,None]
x=t(3.4);st=cluster(3.4,[587,622,880,932,1245,1318,1865],.012,.75);bo=np.sin(2*np.pi*np.cumsum(np.interp(x,[0,3.4],[62,30]))/SR)*np.exp(-x*1.4);st=norm(st,1)*.7+np.c_[bo,bo]*.9+np.c_[norm(sheet(3.4,48,50,.9,2600,.7),1),norm(sheet(3.4,51,50,.9,2600,.7),1)]*.45;save('sting',fade(norm(np.tanh(st*1.6),.95),.001,.4),112)
r=norm(st,1)[::-1][int(.9*SR):];save('riser',norm(r*np.linspace(0,1,len(r))[:,None]**2,.6),80)
D=26;x=t(D);am=np.zeros((len(x),2))
for c in(0,1):
    n=nz(len(x));w=lp(n,150,2)*5*(1+.35*np.sin(2*np.pi*x/13+c));w+=bp(n,240,330,2)*.8*(1+.6*np.sin(2*np.pi*x/6.5+c*2))+bp(n,520,560,2)*.35*(1+np.sin(2*np.pi*x/8.7+c));am[:,c]=w
sb=np.sin(2*np.pi*36.7*x)*.5+np.sin(2*np.pi*38.9*x)*.4;am+=sb[:,None]*1.1
for q in(3.,9.5,16.,21.):
    g=norm(wet(creak(2.6,rng.uniform(8,16),rng.uniform(20,40),.02),2.2,1.),1);g=lp(g,900);p=rng.uniform(.2,.8);add(am[:,0],g,q,p*.9);add(am[:,1],g,q,(1-p)*.9)
n=int(2*SR);w=np.linspace(0,1,n)[:,None];L=am[:-n].copy();L[:n]=L[:n]*np.sqrt(w)+am[-n:]*np.sqrt(1-w);save('amb',norm(L,.55),80)
D=17;x=t(D);te=cluster(D,[110,116.5,164.8,174.6],3,99)*.5;q=cluster(D,[1108,1174,1480],5,99)*.10*(1+np.sin(2*np.pi*x/8)[:,None]);te=norm(te,1)*.5+norm(q,1)*.16;te=np.c_[lp(te[:,0],900)+q[:,0]*.05,lp(te[:,1],900)+q[:,1]*.05];n=int(SR);w=np.linspace(0,1,n)[:,None];L=te[3*SR:-n].copy();L[:n]=L[:n]*np.sqrt(w)+te[-n:]*np.sqrt(1-w);save('dread',norm(L,.5),72)
bpm=152;b=60/bpm;D=b*16;x=t(D+1);ch=np.zeros((len(x),2))
for k in range(16):
    d_=np.sin(2*np.pi*(52*t(.4)+26*(1-np.exp(-t(.4)*28))/28))*env(int(.4*SR),.002,.10);[add(ch[:,c],d_,float(k*b),1.2 if k%4==0 else .85) for c in(0,1)]
    if k%2:m_=norm(sheet(.35,rng.uniform(260,330),26,.07,5200,.35),1);[add(ch[:,c],m_,float(k*b+.0),.30 if c==k//2%2 else .18) for c in(0,1)]
    for h in(0,.5):n_=hp(nz(2600),5000)*env(2600,.001,.012);[add(ch[:,c],n_,float((k+h)*b),.10) for c in(0,1)]
s=cluster(D+1,[146.8,155.6,220,233],.05,99,1/b/2);s2=cluster(D+1,[1174,1244],.05,99,2/b);ch+=norm(s,1)*.42+norm(s2,1)*.10;save('chase',norm(np.tanh(ch[:int(D*SR)]*1.3),.75),96)
import glob;print(sum(os.path.getsize(f) for f in glob.glob(OUT+'*'))//1024,'KB',len(glob.glob(OUT+'*')))
