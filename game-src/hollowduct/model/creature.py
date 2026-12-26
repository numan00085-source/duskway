from shape import *
V=V0.copy()
def T(n,w):tgt(V,n,w)
T('macrodetails/caucasian-female-old',.35);T('macrodetails/caucasian-male-old',.65)
T('macrodetails/universal-female-old-minmuscle-minweight',.35);T('macrodetails/universal-male-old-minmuscle-minweight',.7)
for n,w in[('head/head-fat-decr',1),('head/head-age-incr',.8),('head/head-scale-vert-incr',.55),('head/head-scale-horiz-decr',.35),('head/head-oval',.4),
 ('nose/nose-scale-depth-decr',.8),('nose/nose-point-up',.4),('nose/nose-scale-horiz-decr',.5),('nose/nose-nostrils-width-incr',.4),('nose/nose-volume-decr',.6),
 ('mouth/mouth-scale-horiz-incr',1.0),('mouth/mouth-upperlip-volume-decr',1),('mouth/mouth-lowerlip-volume-decr',1),('mouth/mouth-trans-down',.3),
 ('forehead/forehead-temple-decr',1),('neck/neck-scale-vert-incr',.9),('neck/neck-scale-horiz-decr',.6),('neck/neck-scale-depth-decr',.3),('stomach/stomach-tone-decr',.0),('torso/torso-scale-horiz-decr',.4),('chin/chin-height-incr',.5),('chin/chin-width-decr',.5)]:
    try:T(n,w)
    except FileNotFoundError:print('no',n)
for n,w in[('cheek/cheek-volume-decr',1),('cheek/cheek-bones-incr',.8),('cheek/cheek-inner-decr',1),('eyes/eye-scale-incr',.9),('eyes/eye-height2-incr',.6),('armslegs/hand-fingers-length-incr',1),('armslegs/hand-fingers-diameter-decr',.5),('armslegs/lowerarm-fat-decr',1),('armslegs/upperarm-fat-decr',1),('armslegs/upperarm-muscle-decr',.7),('armslegs/lowerarm-muscle-decr',.5),('armslegs/upperleg-fat-decr',1),('armslegs/upperleg-muscle-decr',.8),('armslegs/lowerleg-fat-decr',1),('armslegs/lowerleg-muscle-decr',.8)]:lr(V,n,w)
J=joints(V);it={}
for s in'LR':
    it.update({f'arm{s}':(1.16,.88),f'fore{s}':(1.36,.92),f'hand{s}':(1.18,.98),f'thigh{s}':(1.02,.9),f'shin{s}':(1.10,.9),f'foot{s}':(1.1,.95)})
    for i in range(1,6):
        for j in range(1,4):it[f'f{i}{j}{s}']=(1.42 if i>1 else 1.2,.9)
V=stretch(V,J,it);J=joints(V)
# sharpen the last finger bones: long nails that grow out of the finger
for s in'LR':
    for i in range(1,6):
        b=f'f{i}3{s}';k=R.index(b);a=unit(J[b+'_t']-J[b]);L=np.linalg.norm(J[b+'_t']-J[b]);d=(V-J[b])@a/L
        m=W[:,k]*sm(.62,1.05,d);c=J[b]+np.outer(d*L,a);V=V+(m[:,None])*(a*(.16)+(c-V)*.62)
# ---- face
jh=lambda *b:W[:,[R.index(q) for q in b]].sum(1)
h=jh('head','jaw','eyeL','eyeR')
EY=(J['eyeL']+J['eyeR'])/2
P=V.copy()
SKIN=np.zeros(len(V));SKIN[BODY]=1
# the mouth bag lies behind the lips: find it by its normals (they look into the mouth)

for sx,e in((1,J['eyeL']),(-1,J['eyeR'])):
    c=e+np.array([sx*.02,-.01,.0]);front=sm(e[2]-.1,e[2]+.25,P[:,2])*h
    dx=(P[:,0]-c[0]);dy=(P[:,1]-c[1]);r=np.sqrt((dx/1.15)**2+dy**2)
    # the lids open wide and round
    w=np.exp(-(r/.34)**4)*front;rr=np.maximum(r,1e-4)
    k=w*np.clip(.085-.20*np.abs(r-.10),0,.085);V[:,0]+=dx/rr*k*.45;V[:,1]+=dy/rr*k*1.15
    # deep socket, sharp rim
    w=np.exp(-(r/.42)**4)*front;V[:,2]-=w*.13
    rim=np.exp(-((r-.50)/.15)**2)*front;V[:,2]+=rim*.03
# nose bridge thinner, tip eaten away
c=np.array([0,EY[1]-.42,EY[2]+.75]);w=np.exp(-(((P-c)/np.array([.22,.26,.35]))**2).sum(1))*h;V[:,2]-=w*.13;V[:,0]*=1-.2*w
MO=(joint(V,'oris05')+joint(V,'oris01'))/2 # mouth
for sx in(1,-1):
    c=np.array([sx*.60,MO[1]+.12,EY[2]+.02]);w=np.exp(-(((P-c)/np.array([.24,.36,.40]))**2).sum(1))*h
    w=w*SKIN;V[:,0]-=sx*w*.12;V[:,2]-=w*.05
    c=np.array([sx*.66,EY[1]+.42,EY[2]+.05]);w=np.exp(-(((P-c)/np.array([.22,.32,.4]))**2).sum(1))*h;V[:,0]-=sx*w*.09
# wide mouth: the corners are pulled far to the sides and back
lip=np.exp(-(((P[:,1]-MO[1])/.26)**2))*h*(P[:,2]>EY[2]-.1);wx=sm(.10,.36,np.abs(P[:,0]))*(1-sm(.40,.75,np.abs(P[:,0])))
V[:,0]+=np.sign(P[:,0])*lip*wx*.10;V[:,2]-=lip*wx*.06;V[:,1]+=lip*wx*.05
# spine ridge and ribs
x,y,z=V.T;ch=jh('chest','sp3','sp2','sp1');back=sm(.05,-.25,z-J['sp3'][2])*ch;yy=y-J['root'][1]
V[:,2]-=back*np.exp(-(x/.12)**2)*(.11+.11*np.cos(yy*2*np.pi/.45))
JW=jh('jaw')
def scream(V,a=1.):
    """jaw drops far below what a person can do"""
    O=V.copy();h2=h
    M=rot([1,0,0],np.radians(40)*a);j=J['jaw'];q=(V-j)@M.T+j+np.array([0,-.30,.05])*a
    O=V+(q-V)*JW[:,None]
    lipc=np.exp(-(((P[:,1]-MO[1])/.22)**2))*h2*(P[:,2]>EY[2]-.1)*sm(.12,.40,np.abs(P[:,0]))
    O[:,2]-=lipc*.09*a;O[:,0]-=np.sign(P[:,0])*lipc*.05*a
    up=np.exp(-(((P[:,1]-(MO[1]+.10))/.12)**2))*h2*(1-JW)*(P[:,2]>EY[2]+.05)*(np.abs(P[:,0])<.45);O[:,1]+=up*.09*a
    for sx,e in((1,J['eyeL']),(-1,J['eyeR'])):
        r=np.hypot(P[:,0]-e[0],P[:,1]-e[1]);w=np.exp(-((r-.33)/.17)**2)*h2*(P[:,2]>EY[2])*sm(e[1],e[1]+.2,P[:,1]);O[:,1]+=w*.09*a
        w=np.exp(-((r-.30)/.12)**2)*h2*(P[:,2]>EY[2])*sm(e[1],e[1]-.2,P[:,1]);O[:,1]+=w*.05*a
    return O

def teeth(V,a=0.):
    """long uneven needle teeth; returns verts, quads, bone per vertex (0 head 1 jaw)"""
    rng=np.random.default_rng(4);VV=[];FF=[];B=[]
    uq=np.array(sorted({i for f,g in zip(F,G) if g=='helper-upper-teeth' for i in f}));lq=np.array(sorted({i for f,g in zip(F,G) if g=='helper-lower-teeth' for i in f}))
    for up,q in((1,uq),(0,lq)):
        z0=V[q,2].max()-.03;z1=V[q,2].min();xw=np.abs(V[q,0]).max()*.98;yb=(V[q,1].max()+.02 if up else V[q,1].min()+.0)
        n=17 if up else 15
        for row in(0,1):
          for i in range(n):
            t=(i+.5+rng.uniform(-.18,.18))/n*2-1;ang=t*.98;px=np.sin(ang)*(xw-.05*row-.02);pz=z1+(z0-z1-.05*row)*np.cos(ang)**.8
            L=(.36 if up else .32)*rng.uniform(.45,1.3)*(1-.35*abs(t)**2)*(1 if row==0 else .8);r=.0225*rng.uniform(.75,1.25)
            d=np.array([rng.normal(0,.17)-px*.10,-1. if up else 1.,rng.normal(.05,.12)-(.22 if row else 0)]);d=unit(d);bend=np.array([0,0,-.10])*(1 if up else 1)
            a1=unit(np.cross(d,[np.cos(ang),0,-np.sin(ang)]));a2=np.cross(d,a1);b0=len(VV);K=5
            for k,(u,rr) in enumerate([(-.12,1.15),(.05,1.05),(.38,.78),(.72,.42),(1.,.06)]):
                c=np.array([px,yb,pz])+d*L*u+bend*L*u*u
                for m in range(K):
                    an=m/K*2*np.pi;VV.append(c+(a1*np.cos(an)*1.0+a2*np.sin(an)*.8)*r*rr);B.append(0 if up else 1)
                if k:
                    for m in range(K):FF.append([b0+(k-1)*K+m,b0+(k-1)*K+(m+1)%K,b0+k*K+(m+1)%K,b0+k*K+m])
    return np.array(VV),FF,np.array(B)
def jawmove(p,a):
    j=J['jaw'];return (p-j)@rot([1,0,0],np.radians(40)*a).T+j+np.array([0,-.30,.05])*a

# ---- masks for the skin
def masks():
    m=np.zeros((len(V),4));p2=V
    eye=np.zeros(len(V))
    for e in('eyeL','eyeR'):
        c=J[e];r=np.sqrt(((p2[:,0]-c[0])/1.1)**2+(p2[:,1]-c[1])**2);eye=np.maximum(eye,np.exp(-(r/.36)**2)*sm(c[2]-.2,c[2]+.1,p2[:,2]))
    mo=np.exp(-(((p2[:,0])/.55)**4+((p2[:,1]-MO[1])/.24)**2))*h*(p2[:,2]>EY[2]-.25)
    m[:,0]=eye;m[:,1]=mo
    ext=np.zeros(len(V))
    for s in'LR':
        ext=np.maximum(ext,sm(.0,.9,jh(*[f'f{i}{j}{s}' for i in range(1,6) for j in(1,2,3)])*1.0));ext=np.maximum(ext,jh('hand'+s)*.55);ext=np.maximum(ext,jh('foot'+s)*.7+jh('toe'+s))
        for b in('fore','shin'):
            d=np.linalg.norm(p2-J[b+s],axis=1);ext=np.maximum(ext,np.exp(-(d/.75)**2)*.9)
    m[:,2]=np.clip(ext,0,1)
    nail=np.zeros(len(V))
    for s in'LR':
        for i in range(1,6):
            b=f'f{i}3{s}';a=J[b+'_t']-J[b];L=np.linalg.norm(a);d=(p2-J[b])@(a/L)/L;nail=np.maximum(nail,W[:,R.index(b)]*sm(.55,.8,d))
    m[:,3]=nail
    return m
