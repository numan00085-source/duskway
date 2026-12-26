# THE GREETER: a shop worker who stayed. Very tall and thin, neat clothes, a smile that never closes.
from shape import *
V=V0.copy()
def T(n,w):
    try:tgt(V,n,w)
    except FileNotFoundError:print('no',n)
T('macrodetails/caucasian-male-old',.85);T('macrodetails/caucasian-female-old',.15)
T('macrodetails/universal-male-old-minmuscle-minweight',.95)
for n,w in[('head/head-fat-decr',1.),('head/head-scale-vert-incr',.35),('head/head-scale-horiz-decr',.55),('head/head-rectangular',.5),('head/head-age-incr',.5),
 ('nose/nose-scale-horiz-decr',.6),('nose/nose-scale-depth-decr',.4),('mouth/mouth-scale-horiz-incr',1.5),('mouth/mouth-upperlip-volume-decr',1),('mouth/mouth-lowerlip-volume-decr',1),
 ('forehead/forehead-scale-vert-incr',.15),('forehead/forehead-temple-decr',.8),('neck/neck-scale-vert-incr',1.2),('neck/neck-scale-horiz-decr',.8),('neck/neck-scale-depth-decr',.5),('chin/chin-width-decr',.4),('torso/torso-scale-horiz-decr',.5),('torso/torso-scale-vert-incr',.5)]:T(n,w)
for n,w in[('cheek/cheek-volume-decr',.9),('cheek/cheek-bones-incr',1),('cheek/cheek-inner-decr',.7),('eyes/eye-scale-incr',.5),('armslegs/hand-fingers-length-incr',1),('armslegs/hand-fingers-diameter-decr',.4),('armslegs/lowerarm-fat-decr',1),('armslegs/upperarm-fat-decr',1),('armslegs/upperleg-fat-decr',1),('armslegs/lowerleg-fat-decr',1)]:
    try:lr(V,n,w)
    except FileNotFoundError:print('no',n)
Vb=V.copy();X='expression/units/caucasian/'
for n,w in[('mouth-corner-puller',1.75),('mouth-retraction',.9),('mouth-upward-retraction',.55),('mouth-parling',1.0),('mouth-open',.40),('eye-left-opened-up',1.5),('eye-right-opened-up',1.5),('eyebrows-left-up',.9),('eyebrows-right-up',.9),('nose-left-dilatation',.5),('nose-right-dilatation',.5),('neck-platysma',1.2)]:T(X+n,w)
J=joints(V);it={}
for s in'LR':
    it.update({f'arm{s}':(1.42,.80),f'fore{s}':(1.62,.84),f'hand{s}':(1.25,.98),f'thigh{s}':(1.40,.82),f'shin{s}':(1.52,.84),f'foot{s}':(1.12,1.)})
    for i in range(1,6):
        for j in range(1,4):it[f'f{i}{j}{s}']=(1.40 if i>1 else 1.2,.9)
it.update(sp1=(1.12,.9),sp2=(1.12,.88),sp3=(1.12,.9),neck1=(1.35,.86),neck2=(1.35,.86))
V=stretch(V,J,it);J=joints(V)
jh=lambda *b:W[:,[R.index(q) for q in b]].sum(1)
h=jh('head','jaw','eyeL','eyeR');EY=(J['eyeL']+J['eyeR'])/2;JW=jh('jaw');P=V.copy();SKIN=np.zeros(len(V));SKIN[BODY]=1
MO=(joint(V,'oris05')+joint(V,'oris01'))/2
# eyes sit deep and far open
for sx,e in((1,J['eyeL']),(-1,J['eyeR'])):
    front=sm(e[2]-.1,e[2]+.25,P[:,2])*h;r=np.sqrt(((P[:,0]-e[0])/1.15)**2+(P[:,1]-e[1])**2)
    V[:,2]-=np.exp(-(r/.40)**4)*front*.075;V[:,2]+=np.exp(-((r-.50)/.15)**2)*front*.02
# the smile runs far up the cheeks
lip=np.exp(-(((P[:,1]-MO[1])/.30)**2))*h*(P[:,2]>EY[2]-.3);ax=np.abs(P[:,0]);wx=sm(.12,.42,ax)*(1-sm(.50,.85,ax))
V[:,0]+=np.sign(P[:,0])*lip*wx*.11;V[:,2]-=lip*wx*.09;V[:,1]+=lip*wx*.19
fold=np.exp(-(((ax-.56)/.07)**2))*np.exp(-(((P[:,1]-MO[1]-.18)/.30)**2))*h*(P[:,2]>EY[2]-.35);V[:,2]-=fold*.055
def scream(V,a=1.):
    M=rot([1,0,0],np.radians(34)*a);j=J['jaw'];q=(V-j)@M.T+j+np.array([0,-.24,.03])*a;return V+(q-V)*JW[:,None]
def jawmove(p,a):
    j=J['jaw'];return (p-j)@rot([1,0,0],np.radians(34)*a).T+j+np.array([0,-.24,.03])*a
def teeth(V):
    """human teeth, but too many of them, in two neat rows"""
    rng=np.random.default_rng(4);VV=[];FF=[];B=[]
    uq=np.array(sorted({i for f,g in zip(F,G) if g=='helper-upper-teeth' for i in f}));lq=np.array(sorted({i for f,g in zip(F,G) if g=='helper-lower-teeth' for i in f}))
    for up,q in((1,uq),(0,lq)):
        n=20 if up else 18
        for i in range(n):
            t=(i+.5)/n*2-1;ang=t*1.30;rx=.43 if up else .335;rz=.48 if up else .40;zc=MO[2]-(.125 if up else .19)-rz;px=np.sin(ang)*rx;pz=zc+rz*np.cos(ang)**.85;cv=.26*(px/.42)**2
            yb=MO[1]+(.205 if up else -.20)+cv*(1 if up else 1.25);xw=rx
            tx=unit(np.array([np.cos(ang)*rx,.35*px,-np.sin(ang)*rz*.9]));nz=np.array([np.sin(ang),0,np.cos(ang)])
            L=(.24 if up else .20)*rng.uniform(.92,1.08);wd=xw*1.36*2/n*.55*rng.uniform(1.15,1.3);th=.04;dy=-1. if up else 1.;tilt=rng.normal(0,.035);b0=len(VV);K=8
            for u,ww,tt in((-.2,.72,.9),(.15,.86,1.),(.55,1.,.9),(.88,.98,.62),(1.,.80,.30)):
                c=np.array([px,yb,pz])+np.array([tilt*u,dy*L*u,0])
                for m in range(K):
                    an=(m+.5)/K*2*np.pi;ca,sa=np.cos(an),np.sin(an);p=(abs(ca)**.5*np.sign(ca),abs(sa)**.6*np.sign(sa));VV.append(c+tx*p[0]*wd*.5*ww*1.05+nz*p[1]*th*tt);B.append(0 if up else 1)
            for k in range(1,5):
                for m in range(K):FF.append([b0+(k-1)*K+m,b0+(k-1)*K+(m+1)%K,b0+k*K+(m+1)%K,b0+k*K+m])
            FF.append([b0+4*K+m for m in range(K)])
    return np.array(VV),FF,np.array(B)

def masks():
    m=np.zeros((len(V),4));p2=V;eye=np.zeros(len(V))
    for e in('eyeL','eyeR'):
        c=J[e];r=np.sqrt(((p2[:,0]-c[0])/1.15)**2+(p2[:,1]-c[1]+.03)**2);eye=np.maximum(eye,np.exp(-(r/.29)**2)*sm(c[2]-.2,c[2]+.1,p2[:,2]))
    m[:,0]=eye*.85;m[:,1]=np.exp(-(((p2[:,0])/.50)**4+((p2[:,1]-MO[1]-.35*p2[:,0]**2)/.20)**2))*h*(p2[:,2]>EY[2]-.3)*.9
    ext=np.zeros(len(V))
    for s in'LR':ext=np.maximum(ext,jh('hand'+s)*.25+jh(*[f'f{i}{j}{s}' for i in range(1,6) for j in(1,2,3)])*.6)
    m[:,2]=np.clip(ext,0,1);nail=np.zeros(len(V))
    for s in'LR':
        for i in range(1,6):
            b=f'f{i}3{s}';a=J[b+'_t']-J[b];L=np.linalg.norm(a);d=(p2-J[b])@(a/L)/L;nail=np.maximum(nail,W[:,R.index(b)]*sm(.62,.85,d))
    m[:,3]=nail*.8
    return m
