# floor tiles, ceiling panels, wall: colour, height -> normal + roughness. All drawn here.
import numpy as np,cv2
rng=np.random.default_rng(3)
def nz(n,p,o=5,s=0):
    r=np.random.default_rng(s);a=np.zeros((n,n),np.float32);k=1.
    for i in range(o):
        c=p*2**i
        if c>n:break
        q=r.normal(0,1,(c,c)).astype(np.float32);q=np.pad(q,2,mode='wrap');b=cv2.resize(q,None,fx=n/c,fy=n/c,interpolation=cv2.INTER_CUBIC);m=int(2*n/c);a+=b[m:m+n,m:m+n]*k;k*=.5
    return a/a.std()
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def nrm(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k;l=np.sqrt(dx*dx+dy*dy+1);return np.dstack([-dx/l*.5+.5,dy/l*.5+.5])
def sv(n,c,q=86):cv2.imwrite('../pub/'+n,(np.clip(c,0,1)*255+.5).astype(np.uint8)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,q])
S=1024
# floor: 4 x 4 vinyl tiles of 45 cm in one 1.8 m square
y,x=np.mgrid[0:S,0:S]/S*4;fx,fy=x%1,y%1;ti=(y.astype(int)*4+x.astype(int));e=np.minimum(np.minimum(fx,1-fx),np.minimum(fy,1-fy));gr=1-sm(.006,.013,e)
r=np.random.default_rng(8);tv=r.normal(0,1,16)[ti];tilt=r.normal(0,1,(16,2))[ti]
sp=(rng.uniform(0,1,(S,S))>.985).astype(np.float32);sp=cv2.GaussianBlur(sp,(0,0),1.1);sp/=sp.max();fl=cv2.GaussianBlur((rng.uniform(0,1,(S,S))>.99).astype(np.float32),(0,0),1.6);fl/=fl.max()
n1,n2,n3=nz(S,3,6,1),nz(S,9,5,2),nz(S,40,4,3)
c=np.ones((S,S,3))*[.62,.61,.545]*(1+.035*tv[...,None]+.02*n3[...,None]);c=c*(1-sp[...,None]*.30)+np.array([.75,.74,.68])*fl[...,None]*.25*(1)
dirt=sm(.3,1.9,n1+.5*n2);c*=1-dirt[...,None]*np.array([.07,.08,.10]);edge=sm(.09,0,e)*(.35+.3*sm(-1,1.5,n2));c*=1-edge[...,None]*.30
sc=np.zeros((S,S),np.float32)
for _ in range(150):
    a=rng.uniform(0,S,2);t=rng.uniform(0,6.3);L=rng.uniform(20,170);cv=rng.uniform(-.01,.01);pts=[]
    for k in range(20):pts.append(a.copy());a=a+np.array([np.cos(t),np.sin(t)])*L/20;t+=cv*L/20*3
    pts=np.array(pts)
    for ox in(-S,0,S):
        for oy in(-S,0,S):cv2.polylines(sc,[np.int32((pts+[ox,oy])*8)],False,float(rng.uniform(.25,1)),1,cv2.LINE_AA,3)
sc=cv2.GaussianBlur(sc,(0,0),.7);mk=np.zeros((S,S),np.float32)
for _ in range(9): # black rubber streaks of trolley wheels
    a=rng.uniform(0,S,2);t=rng.uniform(0,6.3);L=rng.uniform(80,260);w=int(rng.integers(3,8));pts=np.array([a+np.array([np.cos(t+.3*q),np.sin(t+.3*q)])*L*q for q in np.linspace(0,1,16)])
    for ox in(-S,0,S):
        for oy in(-S,0,S):cv2.polylines(mk,[np.int32((pts+[ox,oy])*8)],False,.6,w,cv2.LINE_AA,3)
mk=cv2.GaussianBlur(mk,(0,0),1.6)*sm(-.6,.8,n3);c*=1-mk[...,None]*.55;c=c*(1-gr[...,None])+np.array([.17,.165,.14])*gr[...,None]
h=n1*.10+n2*.03+tilt[...,0]*(fx-.5)*1.1+tilt[...,1]*(fy-.5)*1.1-gr*2.2-sc*.30;ro=.16+.10*sm(-.5,1.6,n1)+.12*dirt+.35*gr+.18*sc+.25*mk+.04*n3
N=nrm(cv2.GaussianBlur(h.astype(np.float32),(0,0),1.),1.);sv('fl_c.webp',c,84);sv('fl_n.webp',np.dstack([N,np.clip(ro,.05,1)]),88)
# ceiling: 2 x 2 panels of 60 cm, dotted, some stained
S=512;y,x=np.mgrid[0:S,0:S]/S*2;fx,fy=x%1,y%1;e=np.minimum(np.minimum(fx,1-fx),np.minimum(fy,1-fy));gr=1-sm(.018,.026,e);d=(rng.uniform(0,1,(S,S))>.972).astype(np.float32);d=cv2.GaussianBlur(d,(0,0),1.);d/=d.max();n=nz(S,2,5,7);ri=np.abs(n-1.1);st=sm(1.0,1.5,n)*.4+sm(.10,0,ri)*.5
c=np.ones((S,S,3))*[.66,.66,.60]*(1-.35*d[...,None])*(1+.02*nz(S,30,3,9)[...,None]);c*=1-st[...,None]*np.array([.25,.40,.62]);c=c*(1-gr[...,None])+np.array([.50,.50,.46])*gr[...,None];sv('ce_c.webp',c,82)
# wall: painted block
S=512;y,x=np.mgrid[0:S,0:S]/S;by=y*4;ox=(by.astype(int)%2)*.5;bx=x*2+ox;fx,fy=bx%1,by%1;e=np.minimum(np.minimum(fx,1-fx)*2,np.minimum(fy,1-fy));gr=1-sm(.03,.07,e);n=nz(S,4,6,12);n2=nz(S,60,3,13)
c=np.ones((S,S,3))*[.60,.62,.55]*(1+.04*n[...,None]+.02*n2[...,None])*(1-.25*gr[...,None]);c*=1-sm(.6,2.2,n)[...,None]*np.array([.2,.25,.3]);N=nrm(cv2.GaussianBlur((n2*.16-gr*1.4).astype(np.float32),(0,0),1.),1.);sv('wa_c.webp',c,80);sv('wa_n.webp',np.dstack([N,np.clip(.62+.06*n,0,1)]),82)
