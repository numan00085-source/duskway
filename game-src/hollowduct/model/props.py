import bpy,numpy as np,json
from mathutils.bvhtree import BVHTree
from mathutils import Vector
OUT='/home/claude/horror/game/public/'
unit=lambda v:np.asarray(v,float)/np.linalg.norm(v)
PAINT,RUST,WOOD,CONC,METAL,GR=10,11,7,8,0,6
class M:
    def __init__(s):s.P=[];s.N=[];s.UV=[];s.T=[];s.L=[];s.C=[];s.F=[];s.occ=[];s.X=[np.eye(4)]
    def push(s,t=(0,0,0),r=None,sc=1):
        A=np.eye(4)
        if r is not None:
            ax,a=r;x,y,z=unit(ax);c,q=np.cos(a),np.sin(a);C=1-c;A[:3,:3]=[[c+x*x*C,x*y*C-z*q,x*z*C+y*q],[y*x*C+z*q,c+y*y*C,y*z*C-x*q],[z*x*C-y*q,z*y*C+x*q,c+z*z*C]]
        A[:3,:3]=A[:3,:3]*np.asarray(sc);A[:3,3]=t;s.X.append(s.X[-1]@A);return s
    def pop(s):s.X.pop();return s
    def quad(s,p,L,c,n=None,uvs=1.1,em=0,uv=None):
        """p: 4 points counter-clockwise seen from outside; n: 4 normals"""
        A=s.X[-1];p=np.array(p,float)@A[:3,:3].T+A[:3,3]
        g=np.cross(p[2]-p[0],p[3]-p[1])
        if np.linalg.norm(g)<1e-12:return
        g=unit(g)
        if n is None:n=np.tile(g,(len(p),1))
        else:n=np.array(n,float)@np.linalg.inv(A[:3,:3]);n/=np.linalg.norm(n,axis=1,keepdims=True)
        t=p[1]-p[0];t=t if np.linalg.norm(t)>1e-7 else p[2]-p[3];t=unit(t-g*(t@g));b=np.cross(g,t);i=len(s.P)
        # long faces are cut so that light and shade can change along them
        for k in range(4):
            s.P.append(p[k]);s.N.append(n[k]);s.T.append(t);s.UV.append([p[k]@t/uvs+.13,p[k]@b/uvs+.37] if uv is None else uv[k]);s.L.append(L);s.C.append([*c,1. if em else 0.])
        s.F.append([i,i+1,i+2,i+3])
    def grid(s,p,L,c,m=.22,**k):
        p=np.array(p,float);a=max(np.linalg.norm(p[1]-p[0]),np.linalg.norm(p[2]-p[3]));b=max(np.linalg.norm(p[3]-p[0]),np.linalg.norm(p[2]-p[1]));nu=max(1,int(np.ceil(a/m)));nv=max(1,int(np.ceil(b/m)))
        f=lambda u,v:(p[0]*(1-u)+p[1]*u)*(1-v)+(p[3]*(1-u)+p[2]*u)*v
        for i in range(nu):
            for j in range(nv):s.quad([f(i/nu,j/nv),f((i+1)/nu,j/nv),f((i+1)/nu,(j+1)/nv),f(i/nu,(j+1)/nv)],L,c,**k)
    def box(s,c,d,L=PAINT,col=(1,1,1),b=.004,m=.22,skip='',em=0,occ=False):
        """centre, size, bevel"""
        c=np.array(c,float);h=np.array(d,float)/2;b=min(b,h.min()*.6);I=h-b
        ax=[(0,1,2),(1,2,0),(2,0,1)]
        for a,u,v in ax:
            for sg in(1,-1):
                if f'{"xyz"[a]}{"+" if sg>0 else "-"}' in skip:continue
                P=[]
                for x,y in((-1,-1),(1,-1),(1,1),(-1,1)):
                    q=np.zeros(3);q[a]=h[a]*sg;q[u]=I[u]*x*sg;q[v]=I[v]*y;P.append(c+q)
                s.grid(P,L,col,m,em=em)
        if b>1e-5:
            for a,u,v in ax: # edges run along a
                for x in(1,-1):
                    for y in(1,-1):
                        q=[]
                        for w,k in((-1,0),(1,0),(1,1),(-1,1)):
                            r=np.zeros(3);r[a]=I[a]*w;r[u]=(h[u] if k==0 else I[u])*x;r[v]=(I[v] if k==0 else h[v])*y;q.append(c+r)
                        nn=[];
                        for w,k in((-1,0),(1,0),(1,1),(-1,1)):r=np.zeros(3);r[u]=x*(1 if k==0 else .35);r[v]=y*(.35 if k==0 else 1);nn.append(unit(r))
                        if x*y<0:q=q[::-1];nn=nn[::-1]
                        s.quad(q,L,col,nn,em=em)
        if occ:A=s.X[-1];s.occ.append([*(A[:3,3]+c-h),*(A[:3,3]+c+h)])
    def lathe(s,prof,n=20,L=PAINT,col=(1,1,1),smooth=True,em=0,a0=0,a1=2*np.pi):
        """profile (r,y) around y, outside is on the right hand going up"""
        prof=np.array(prof,float);d=np.diff(prof,axis=0);nr=np.c_[d[:,1],-d[:,0]];nr/=np.maximum(np.linalg.norm(nr,axis=1,keepdims=True),1e-9)
        for i in range(len(prof)-1):
            for k in range(n):
                a,b=a0+(a1-a0)*k/n,a0+(a1-a0)*(k+1)/n;f=lambda q,t:[q[0]*np.cos(t),q[1],-q[0]*np.sin(t)];g=lambda t:[nr[i][0]*np.cos(t),nr[i][1],-nr[i][0]*np.sin(t)]
                p=[f(prof[i],a),f(prof[i],b),f(prof[i+1],b),f(prof[i+1],a)];nn=[g(a),g(b),g(b),g(a)]
                if prof[i][0]<1e-6:p[1]=p[0]
                if prof[i+1][0]<1e-6:p[3]=p[2]
                s.quad(p,L,col,nn if smooth else None,em=em)
    def tube(s,pts,r,n=8,L=PAINT,col=(1,1,1),em=0,cap=False):
        pts=np.array(pts,float);K=len(pts);tg=np.gradient(pts,axis=0);tg/=np.linalg.norm(tg,axis=1,keepdims=True);u=unit(np.cross(tg[0],[0.31,.9,.2]));R=[]
        for k in range(K):u=unit(u-tg[k]*(u@tg[k]));R.append((u,np.cross(tg[k],u)))
        rr=np.broadcast_to(r,(K,))
        for k in range(K-1):
            for j in range(n):
                a,b=2*np.pi*j/n,2*np.pi*(j+1)/n;f=lambda q,t:pts[q]+(R[q][0]*np.cos(t)+R[q][1]*np.sin(t))*rr[q];g=lambda q,t:R[q][0]*np.cos(t)+R[q][1]*np.sin(t)
                s.quad([f(k,a),f(k,b),f(k+1,b),f(k+1,a)],L,col,[g(k,a),g(k,b),g(k+1,b),g(k+1,a)],em=em)
    def ao(s,extra=None,n=40,dist=.5):
        P=np.array(s.P);N=np.array(s.N);F=s.F
        V=[Vector(p) for p in P];t=BVHTree.FromPolygons(V,F,epsilon=1e-6);out=np.ones(len(P));i=np.arange(n);y=1-(i+.5)/n;r=np.sqrt(1-y*y);a=i*2.39996
        D=np.c_[r*np.cos(a),y,r*np.sin(a)]
        for k in range(len(P)):
            nn=N[k];tt=unit(np.cross(nn,[.3,.5,.81]));bb=np.cross(nn,tt);w=0;h=0
            for d in D:
                q=tt*d[0]+nn*d[1]+bb*d[2];l=t.ray_cast(Vector(P[k]+nn*.002+q*.001),Vector(q),dist);w+=d[1]
                if l[0] is not None:h+=d[1]*(1-l[3]/dist*.6)
            out[k]=1-h/w
        return np.clip(out,.06,1)**1.25
P={}
def prop(name,ground=True):
    def d(f):
        m=M();f(m);P[name]=m;return f
    return d
G=(.52,.58,.55);DK=(.25,.26,.26);YEL=(.85,.62,.16);RED=(.72,.16,.12);CR=(.80,.78,.66);BK=(.16,.16,.17)
# every wall object: the wall is z=0, the room is towards -z?  -> here towards +z
@prop('lamp')
def _(m): # long axis up, wall behind
    a=np.linspace(0,2*np.pi,25);ov=lambda w,h,z:[[np.sign(np.cos(t))*np.abs(np.cos(t))**.8*w,(np.sign(np.sin(t))*np.abs(np.sin(t))**.75)*h,z] for t in a]
    rings=[(.078,.158,0),(.080,.160,.030),(.074,.154,.040),(.062,.142,.040),(.060,.140,.030)]
    for i in range(4):
        A,B=ov(*rings[i]),ov(*rings[i+1])
        for k in range(24):m.quad([A[k],A[k+1],B[k+1],B[k]],PAINT,(.20,.21,.20))
    for y in(-.075,0,.075):
        w=.066*(1 if y==0 else .97);m.tube([[-w,y,.036],[-w,y,.060],[-w*.6,y,.082],[0,y,.088],[w*.6,y,.082],[w,y,.060],[w,y,.036]],.0042,6,PAINT,(.17,.18,.17))
    m.tube([[0,-.148,.036],[0,-.146,.062],[0,-.10,.086],[0,0,.092],[0,.10,.086],[0,.146,.062],[0,.148,.036]],.0042,6,PAINT,(.17,.18,.17))
    m.tube([[0,.155,.015],[0,.30,.015],[0,.44,.012]],.010,7,PAINT,(.33,.34,.33))
    for y in(.24,.38):m.box((0,y,.012),(.05,.018,.026),RUST,(1,1,1),.002)
@prop('lampglass')
def _(m):
    a=np.linspace(0,2*np.pi,25);ov=lambda w,h,z:[[np.sign(np.cos(t))*np.abs(np.cos(t))**.8*w,(np.sign(np.sin(t))*np.abs(np.sin(t))**.75)*h,z] for t in a]
    rg=[(.060,.140,.030),(.057,.136,.055),(.044,.118,.074),(.022,.07,.082),(.001,.002,.083)]
    for i in range(4):
        A,B=ov(*rg[i]),ov(*rg[i+1])
        for k in range(24):m.quad([A[k],A[k+1],B[k+1],B[k]],PAINT,(1,1,1),em=1)
@prop('tube') # hangs from y=0 downwards, long axis x
def _(m):
    m.box((0,-.03,0),(1.32,.05,.16),PAINT,(.55,.57,.54),.004,.25)
    for x in(-.62,.62):m.box((x,-.075,0),(.03,.05,.13),PAINT,(.5,.5,.48),.003)
    for x in(-.45,.45):m.tube([[x,0,0],[x,.03,0]],.006,5,PAINT,DK)
@prop('tubeglass')
def _(m):
    for z in(-.035,.035):m.tube([[-.61,-.078,z],[-.3,-.078,z],[0,-.078,z],[.3,-.078,z],[.61,-.078,z]],.014,8,PAINT,(1,1,1),em=1)
@prop('bulb')
def _(m):
    m.tube([[0,0,0],[.004,-.15,.002],[-.003,-.30,0],[0,-.42,0]],.005,5,PAINT,(.05,.05,.05));m.lathe([(0,0),(.05,0),(.05,-.012),(.0,-.03)][::-1],14,PAINT,DK)
    m.push((0,-.42,0));m.lathe([(0,-.055),(.018,-.055),(.021,-.03),(.021,0),(.012,.012),(0,.014)],12,PAINT,(.12,.11,.10));m.lathe([(.150,-.075),(.152,-.073),(.06,-.018),(.022,-.004),(.0,-.0)],22,PAINT,(.22,.27,.24));m.lathe([(.0,-.012),(.055,-.024),(.148,-.0745),(.150,-.075)][::1],22,PAINT,(.6,.6,.55));m.pop()
@prop('bulbglass')
def _(m):
    m.push((0,-.475,0));m.lathe([(0,-.078),(.018,-.074),(.030,-.058),(.032,-.040),(.024,-.018),(.015,0)],14,PAINT,(1,1,1),em=1);m.pop()
@prop('jbox')
def _(m):
    C=(.36,.42,.38);W,H,D=.62,.80,.20
    m.box((0,0,.012),(W,H,.024),PAINT,C,.003);m.box((-W/2+.012,0,D/2),(.024,H,D),PAINT,C);m.box((W/2-.012,0,D/2),(.024,H,D),PAINT,C);m.box((0,H/2-.012,D/2),(W,.024,D),PAINT,C);m.box((0,-H/2+.012,D/2),(W,.024,D),PAINT,C)
    m.box((0,0,.032),(W-.09,H-.09,.012),PAINT,(.62,.60,.52),.002) # back plate
    for i in range(4):
        for j in range(2):
            x=-.17+j*.17;y=.24-i*.105;m.box((x,y,.058),(.13,.078,.04),PAINT,(.10,.10,.10),.004);m.tube([[x-.045,y,.088],[x,y,.088],[x+.045,y,.088]],.013,8,PAINT,(.75,.72,.62) if (i+j)%3 else (.2,.12,.08));m.box((x-.05,y,.085),(.012,.03,.022),PAINT,(.75,.45,.2),.002);m.box((x+.05,y,.085),(.012,.03,.022),PAINT,(.75,.45,.2),.002)
    rng=np.random.default_rng(5);cols=[(.6,.08,.06),(.07,.10,.35),(.07,.07,.07),(.65,.55,.08),(.05,.30,.12)]
    for k in range(11):
        x0=rng.uniform(-.24,.02);y0=rng.uniform(-.30,-.16);x1=rng.uniform(-.2,.24);y1=rng.uniform(-.34,.3) if k>5 else -.38;z=rng.uniform(.07,.14);m.tube([[x0,y0+.02,.05],[x0,y0,.09],[(x0+x1)/2+rng.normal(0,.03),min(y0,y1)-rng.uniform(.0,.05),z],[x1,y1,.09],[x1,y1+.01,.045]],.0055,5,PAINT,cols[k%5])
    m.box((.20,-.12,.055),(.12,.24,.05),PAINT,(.13,.13,.13),.005) # switch housing
    for x in(-.2,.05):m.tube([[x,H/2,.09],[x,H/2+.2,.09],[x,1.35,.09]],.024,10,PAINT,(.42,.44,.42));m.box((x,H/2+.02,.09),(.075,.04,.075),PAINT,(.3,.3,.3));m.box((x,.75,.05),(.09,.03,.10),RUST,(1,1,1),.003)
    m.tube([[.2,-H/2,.09],[.2,-H/2-.06,.09],[.2,-.62,.09]],.018,8,PAINT,(.35,.36,.34))
    m.occ.append([-W/2,-H/2,0,W/2,H/2,.2])
@prop('jdoor') # hinge at x=0, closed towards +x
def _(m):
    C=(.38,.45,.40);m.box((.30,0,0),(.60,.79,.014),PAINT,C,.004,.2);m.box((.30,0,.010),(.50,.69,.010),PAINT,C,.004,.2);m.box((.56,0,.022),(.03,.11,.022),PAINT,(.5,.5,.48),.004)
    # own warning sign: a bolt in a triangle
    m.quad([[.19,.05,.0165],[.41,.05,.0165],[.302,.24,.0165],[.298,.24,.0165]],PAINT,YEL);m.quad([[.225,.07,.0172],[.375,.07,.0172],[.302,.205,.0172],[.298,.205,.0172]],PAINT,(.06,.06,.06));m.quad([[.285,.078,.018],[.30,.115,.018],[.283,.120,.018],[.281,.120,.018]],PAINT,YEL);m.quad([[.29,.112,.018],[.318,.128,.018],[.312,.172,.018],[.292,.135,.018]],PAINT,YEL)
    for y in(-.28,.28):m.tube([[0,y-.04,0],[0,y,0],[0,y+.04,0]],.010,8,PAINT,(.3,.3,.3))
@prop('lever')
def _(m):
    m.box((0,0,.0),(.05,.05,.03),PAINT,(.2,.2,.2));m.tube([[0,0,.01],[0,.05,.06],[0,.12,.075]],.009,8,PAINT,(.6,.6,.58));m.tube([[0,.11,.073],[0,.15,.081],[0,.18,.087]],[.012,.016,.012],10,PAINT,RED)
@prop('jlight')
def _(m):m.lathe([(0,.016),(.012,.013),(.017,.004),(.017,0)][::-1],12,PAINT,(1,1,1),em=1)
@prop('hatch') # heavy round door in the wall
def _(m):
    m.push((0,1.02,0))
    m.push((0,0,0),((1,0,0),np.pi/2));m.lathe([(.50,0),(.62,0),(.62,.07),(.60,.10),(.52,.10),(.50,.07)][::1],40,PAINT,(.45,.43,.36));m.pop()
    for k in range(16):a=k/16*2*np.pi;m.push((np.cos(a)*.57,np.sin(a)*.57,.10),((1,0,0),np.pi/2));m.lathe([(.020,0),(.020,.014),(.008,.020),(0,.021)],6,RUST,(1.2,1.2,1.2),False);m.pop()
    m.pop();m.box((0,1.86,.05),(.52,.17,.08),PAINT,(.10,.11,.10),.006)
    for x in(-.62,.62):m.box((x,.55,.05),(.10,1.1,.10),PAINT,YEL,.006)
    m.occ.append([-.6,.42,0,.6,1.62,.12])
@prop('hatchdoor') # hinge at x=0, centre at x=.56
def _(m):
    m.push((.56,0,0),((1,0,0),np.pi/2));m.lathe([(0,.115),(.10,.112),(.32,.095),(.44,.065),(.495,.045),(.495,0),(0,0)][::-1],40,PAINT,(.50,.47,.38));m.pop()
    for k in range(6):
        a=k/6*2*np.pi+.2;m.push((.56,0,.075),((0,0,1),a));m.box((.33,0,0),(.30,.05,.045),PAINT,(.30,.30,.28),.005);m.pop()
    for y in(-.26,.26):m.box((.03,y,.05),(.20,.09,.06),PAINT,(.35,.34,.30),.006)
@prop('wheel')
def _(m):
    a=np.linspace(0,2*np.pi,33);m.tube(np.c_[np.cos(a)*.19,np.sin(a)*.19,a*0+.05],.016,10,PAINT,RED)
    for k in range(4):t=k*np.pi/2+.4;m.tube([[0,0,.03],[np.cos(t)*.1,np.sin(t)*.1,.045],[np.cos(t)*.19,np.sin(t)*.19,.05]],.010,7,PAINT,(.6,.13,.10))
    m.push((0,0,-.04),((1,0,0),np.pi/2));m.lathe([(.034,0),(.034,.08),(.022,.10),(0,.105)],14,PAINT,(.35,.33,.3));m.pop()
@prop('exitlight')
def _(m): # own sign: running figure is a known symbol, so an arrow out of a circle
    m.box((0,0,0),(.46,.11,.012),PAINT,(1,1,1),.002,em=1)
@prop('door') # grille: hinge x=0, 1.06 wide, .96 high
def _(m):
    C=(.36,.37,.35);w,h=1.04,.955
    for x in(.03,w-.03):m.box((x,h/2,0),(.06,h,.030),PAINT,C,.004,.25)
    for y in(.03,h-.03):m.box((w/2,y,0),(w-.12,.06,.030),PAINT,C,.004,.25)
    m.box((w/2,h/2,0),(.03,h-.12,.016),PAINT,C,.003,.25)
    n=11
    for k in range(n):
        y=.085+(h-.17)*k/(n-1);m.push((w/2,y,0),((1,0,0),np.radians(20)));m.box((0,0,0),(w-.12,.0035,.036),PAINT,(.40,.41,.38),.001,.25);m.pop()
    m.box((w-.03,h*.5,.028),(.03,.14,.03),PAINT,(.2,.2,.2),.005)
@prop('desk')
def _(m):
    C=(.35,.36,.33);m.push((0,0,.36));m.box((0,.74,0),(1.02,.035,.62),WOOD,(.8,.8,.8),.004,occ=True)
    for x in(-.47,.47):
        for z in(-.27,.27):m.box((x,.36,z),(.035,.72,.035),PAINT,C,.003)
    m.box((.27,.56,0),(.36,.32,.54),PAINT,C,.004,occ=True)
    for y in(.64,.50):m.box((.27,y,.278),(.32,.12,.012),PAINT,(.40,.41,.38),.003);m.box((.27,y,.292),(.10,.014,.014),PAINT,DK,.003)
    # radio set
    m.push((-.22,.76,-.05));m.box((0,.10,0),(.40,.20,.24),PAINT,(.22,.26,.20),.008,.1);m.box((-.09,.11,.124),(.16,.13,.006),PAINT,(.06,.06,.06),.002)
    for i in range(6):m.box((-.09,.065+i*.018,.128),(.15,.006,.004),PAINT,(.18,.18,.18),.001)
    m.quad([[.02,.12,.1225],[.17,.12,.1225],[.17,.17,.1225],[.02,.17,.1225]],PAINT,(.95,.62,.20),em=1)
    for x in(.05,.095,.14):m.push((x,.065,.12),((1,0,0),np.pi/2));m.lathe([(.017,0),(.016,.016),(0,.018)],12,PAINT,(.07,.07,.07));m.pop()
    m.tube([[.17,.2,-.08],[.18,.4,-.09],[.20,.62,-.10]],.0025,5,PAINT,(.6,.6,.6));m.pop()
    m.box((.24,.762,.10),(.21,.004,.297),PAINT,(.75,.72,.62),.001);m.box((.27,.764,.13),(.21,.004,.297),PAINT,(.80,.78,.70),.001)
    m.push((.40,.758,-.15));m.lathe([(.030,0),(.036,.01),(.038,.085),(.034,.085),(.032,.015),(0,.012)],16,PAINT,(.62,.60,.52));m.pop();m.pop()
@prop('crate')
def _(m):
    m.push((0,0,.36));
    def cr(w,h,d):
        for sx in(1,-1):
            for i in range(4):m.box((sx*(w/2-.01),h*(i+.5)/4,0),(.018,h/4-.008,d-.03),WOOD,(.95,.9,.8),.002);m.box((0,h*(i+.5)/4,sx*(d/2-.01)),(w-.03,h/4-.008,.018),WOOD,(.9,.88,.82),.002)
            for sz in(1,-1):m.box((sx*(w/2-.015),h/2,sz*(d/2-.015)),(.05,h,.05),WOOD,(.75,.7,.65),.003)
        for i in range(5):m.box((-w/2+w*(i+.5)/5,h+.008,0),(w/5-.008,.018,d),WOOD,(1,.95,.88),.002)
    cr(.72,.58,.56);m.occ.append([-.36,0,.08,.36,.6,.64])
    m.push((.05,.60,-.03),((0,1,0),.35));cr(.44,.32,.36);m.pop();m.occ.append([-.15,.6,.17,.25,.92,.5]);m.pop()
@prop('barrel')
def _(m):
    for x,z,c,h in((-.22,.34,(.20,.30,.36),0),(.33,.30,(.50,.24,.12),0)):
        m.push((x,0,z));m.lathe([(.28,0),(.29,.01),(.285,.03),(.28,.27),(.292,.285),(.28,.30),(.28,.55),(.292,.565),(.28,.58),(.285,.83),(.29,.85),(.275,.855),(.27,.83),(0,.83)],26,PAINT,c);m.push((.12,.835,0));m.lathe([(.035,0),(.032,.016),(0,.017)],8,PAINT,DK);m.pop();m.pop();m.occ.append([x-.22,0,z-.22,x+.22,.85,z+.22])
@prop('shelf')
def _(m):
    C=(.30,.33,.34);m.push((0,0,.23))
    for x in(-.48,.48):
        for z in(-.18,.18):m.box((x,.92,z),(.032,1.84,.032),PAINT,C,.003)
    rng=np.random.default_rng(8)
    for y in(.12,.58,1.04,1.50):
        m.box((0,y,0),(.96,.022,.40),PAINT,(.36,.39,.39),.003);x=-.42
        while x<.36:
            k=rng.random();w=rng.uniform(.13,.30)
            if x+w>.46:break
            if k<.5:h=rng.uniform(.12,.30);m.push((x+w/2,y+.011+h/2,rng.uniform(-.03,.03)),((0,1,0),rng.normal(0,.10)));m.box((0,0,0),(w*.92,h,.28),WOOD,(1.35,1.25,1.05),.003);m.box((0,h/2+.001,0),(w*.92,.002,.05),PAINT,(.55,.45,.28),.0005);m.pop()
            elif k<.8:
                for i in range(2):m.push((x+.06+i*.10,y+.011,rng.uniform(-.08,.08)));m.lathe([(.04,0),(.042,.005),(.042,.13),(.026,.155),(.026,.175),(0,.176)],12,PAINT,[(.35,.20,.08),(.20,.28,.22),(.5,.5,.45)][rng.integers(3)]);m.pop()
            x+=w+.03
    m.occ.append([-.5,0,.03,.5,1.6,.43]);m.pop()
@prop('locker')
def _(m):
    m.push((0,0,.24))
    for i in(-1,0,1):
        c=(.28,.36,.36);x=i*.34;m.box((x,.92,0),(.335,1.80,.44),PAINT,c,.005,.25);m.box((x,.92,.222),(.305,1.74,.012),PAINT,(.31,.40,.40),.004,.25)
        for k in range(6):m.box((x,1.55+k*.03,.230),(.18,.010,.006),PAINT,(.05,.05,.05),.001)
        m.box((x+.11,.98,.235),(.02,.09,.018),PAINT,(.55,.55,.52),.003)
    m.occ.append([-.5,0,.02,.5,1.82,.46]);m.pop()
@prop('bed') # head end at the wall corner; long side along the wall
def _(m):
    C=(.62,.64,.60);m.push((0,0,.40))
    for x in(-.90,.90):
        t=[[x,.0,-.36],[x,.55,-.36],[x,.92,-.35],[x,.98,-.30],[x,.98,0],[x,.98,.30],[x,.92,.35],[x,.55,.36],[x,.0,.36]];m.tube(t,.015,8,PAINT,C);m.tube([[x,.55,-.36],[x,.55,0],[x,.55,.36]],.011,7,PAINT,C)
        for z in(-.18,0,.18):m.tube([[x,.55,z],[x,.76,z],[x,.98,z]],.007,6,PAINT,C)
        for z in(-.36,.36):m.push((x,.045,z),((0,0,1),np.pi/2));m.lathe([(.045,-.014),(.045,.014)],12,PAINT,BK);m.pop()
    for z in(-.35,.35):m.box((0,.46,z),(1.8,.04,.03),PAINT,C,.003,.3)
    # mattress with a dip
    n,k=16,7;sd=lambda x,z:.60-.05*np.exp(-((x-.15)/.4)**2-(z/.22)**2)-.04*(abs(z)/.36)**8-.03*(abs(x)/.88)**14+.008*np.sin(x*17+z*9)
    X=np.linspace(-.88,.88,n);Z=np.linspace(-.36,.36,k)
    for i in range(n-1):
        for j in range(k-1):
            p=[[X[i],sd(X[i],Z[j]),Z[j]],[X[i],sd(X[i],Z[j+1]),Z[j+1]],[X[i+1],sd(X[i+1],Z[j+1]),Z[j+1]],[X[i+1],sd(X[i+1],Z[j]),Z[j]]];m.quad(p,CONC,(1.35,1.25,1.0))
    for z,s in((-.36,-1),(.36,1)):m.grid([[-.88*s,.47,z],[.88*s,.47,z],[.88*s,.555,z],[-.88*s,.555,z]],CONC,(1.2,1.1,.9))
    for x,s in((-.88,-1),(.88,1)):m.grid([[x,.47,.36*s],[x,.47,-.36*s],[x,.555,-.36*s],[x,.555,.36*s]],CONC,(1.2,1.1,.9))
    m.occ.append([-.88,.47,.06,.88,.58,.74]);m.pop()
@prop('pipes')
def _(m):
    for x,r,c in((-.30,.055,(.42,.40,.34)),(-.10,.035,(.52,.22,.12)),(.08,.035,(.42,.44,.42)),(.30,.07,(.36,.37,.34))):
        m.tube([[x,y,.11] for y in np.linspace(0,3.0,13)],r,12,PAINT if x!=-.1 else RUST,c if x!=-.1 else (1,1,1))
        for y in(.5,1.55,2.5):m.push((x,y,.11));m.lathe([(r,-.03),(r*1.45,-.028),(r*1.45,.028),(r,.03)],12,RUST,(1,1,1));m.pop()
    m.push((-.10,1.05,.17));a=np.linspace(0,2*np.pi,21);m.tube(np.c_[np.cos(a)*.085,np.sin(a)*.085,a*0+.05],.009,7,PAINT,RED);[m.tube([[0,0,-.03],[np.cos(t)*.05,np.sin(t)*.05,.045],[np.cos(t)*.085,np.sin(t)*.085,.05]],.006,5,PAINT,RED) for t in(0,1.57,3.14,4.71)];m.pop()
    m.push((.08,1.35,.16),((1,0,0),np.pi/2));m.lathe([(.060,0),(.060,.035),(.052,.040)],18,PAINT,(.15,.15,.14));m.lathe([(.052,.036),(0,.0365)],18,PAINT,(.85,.83,.72));m.pop();m.box((.09,1.37,.200),(.045,.004,.002),PAINT,RED,.0005)
    m.occ.append([-.37,0,.05,.38,3.,.18])
@prop('fan') # big wall fan, centre at 1.7 m
def _(m):
    m.push((0,1.72,0));m.push((0,0,0),((1,0,0),np.pi/2));m.lathe([(.44,.02),(.44,.20),(.47,.23),(.52,.23),(.54,.20),(.54,0)][::-1],36,PAINT,(.34,.36,.33));m.lathe([(0,.012),(.45,.012)][::-1],30,PAINT,(.02,.02,.02));m.pop()
    a=np.linspace(0,2*np.pi,41)
    for r in(.14,.24,.34,.44):m.tube(np.c_[np.cos(a)*r,np.sin(a)*r,a*0+.225],.0032,5,PAINT,(.45,.45,.42))
    for k in range(8):t=k*np.pi/4;m.tube([[np.cos(t)*.06,np.sin(t)*.06,.235],[np.cos(t)*.3,np.sin(t)*.3,.23],[np.cos(t)*.47,np.sin(t)*.47,.225]],.0045,5,PAINT,(.45,.45,.42))
    m.pop()
@prop('blades')
def _(m):
    m.push((0,0,-.02),((1,0,0),np.pi/2));m.lathe([(.07,0),(.07,.06),(.05,.075),(0,.08)],16,PAINT,(.25,.25,.24));m.pop()
    for k in range(5):
        m.push((0,0,0),((0,0,1),k*2*np.pi/5));q=lambda r,w,tw:([r,-w*np.cos(tw),-w*np.sin(tw)],[r,w*np.cos(tw),w*np.sin(tw)]);R=[(.06,.04,.8),(.16,.085,.65),(.28,.115,.5),(.38,.11,.42),(.415,.07,.40)]
        for i in range(4):A,B=q(*R[i]),q(*R[i+1]);m.quad([A[0],B[0],B[1],A[1]],RUST,(.9,.9,.9));m.quad([A[1],B[1],B[0],A[0]],RUST,(.9,.9,.9))
        m.pop()
@prop('battery')
def _(m):
    m.push((0,.034,0));m.box((0,0,0),(.105,.062,.062),PAINT,(.12,.13,.13),.006,.1);m.box((.0,.0,0),(.066,.0635,.0635),PAINT,(.92,.55,.10),.006,.1);m.box((.030,.036,.0),(.018,.012,.018),PAINT,(.75,.75,.72),.002);m.box((-.030,.036,.0),(.018,.012,.018),PAINT,(.75,.75,.72),.002);m.box((0,.0325,0),(.012,.0012,.036),PAINT,(1,1,1),.0003,em=1);m.pop()
@prop('tape')
def _(m):
    m.push((0,.008,0));m.box((0,0,0),(.110,.013,.070),PAINT,(.10,.10,.105),.002);m.box((0,.0068,.004),(.094,.0012,.042),PAINT,(.85,.80,.62),.0003);m.box((0,.0076,.002),(.052,.0012,.016),PAINT,(.05,.05,.05),.0003)
    for x in(-.021,.021):m.push((x,.0078,.002));m.lathe([(.0085,0),(.0085,.0012),(0,.0013)],10,PAINT,(.9,.9,.88));m.pop()
    m.pop()
@prop('torch') # points to -z
def _(m):
    m.push((0,0,0),((1,0,0),-np.pi/2));m.lathe([(0,-.075),(.014,-.075),(.0165,-.070),(.0165,.05),(.0175,.055),(.0235,.078),(.0245,.10),(.0245,.108),(.0215,.108),(.0205,.100)],20,PAINT,(.11,.115,.12))
    for k in range(7):m.push((0,-.055+k*.0135,0));m.lathe([(.0165,-.003),(.0178,-.0015),(.0178,.0015),(.0165,.003)],16,PAINT,(.07,.072,.075));m.pop()
    m.pop();m.box((0,.018,-.035),(.012,.006,.018),PAINT,(.5,.12,.08),.002)
@prop('torchglass')
def _(m):m.push((0,0,-.102),((1,0,0),-np.pi/2));m.lathe([(.0205,0),(0,.001)],18,PAINT,(1,1,1),em=1);m.pop()
@prop('scanner') # hand set, screen faces +z, up is +y
def _(m):
    C=(.60,.40,.10);m.box((0,0,0),(.108,.158,.030),PAINT,(.13,.135,.13),.007,.04)
    for x in(-.056,.056):m.box((x,0,0),(.012,.15,.036),PAINT,C,.005,.05)
    for y in(-.078,.078):m.box((0,y,0),(.10,.012,.036),PAINT,C,.005,.05)
    for s in((0,.0665,.0165,.092,.009),(0,-.0245,.0165,.092,.009)):m.box(s[:3],(s[3],s[4],.006),PAINT,(.07,.07,.07),.002,.05)
    for x in(-.044,.044):m.box((x,.021,.0165),(.009,.10,.006),PAINT,(.07,.07,.07),.002,.05)
    for i,x in enumerate((-.028,0,.028)):m.box((x,-.050,.017),(.018,.016,.008),PAINT,[(.30,.30,.28),(.55,.12,.08),(.30,.30,.28)][i],.003)
    m.tube([[.040,.08,-.005],[.040,.10,-.005],[.040,.165,-.005]],[.006,.0045,.0035],8,PAINT,(.06,.06,.06))
    m.push((-.034,.084,-.003));m.lathe([(.009,0),(.009,.010),(0,.011)],12,PAINT,(.07,.07,.07));m.pop()
@prop('screen')
def _(m):m.quad([[-.040,-.020,.0168],[.040,-.020,.0168],[.040,.062,.0168],[-.040,.062,.0168]],PAINT,(1,1,1),uv=[[0,0],[1,0],[1,1],[0,1]])
if __name__=='__main__':
    meta={};blob=b''
    def put(a):
        global blob
        while len(blob)%4:blob+=b'\0'
        o=len(blob);blob+=a.tobytes();return o
    tot=0
    for k,m in P.items():
        A=m.ao(dist=.35 if k not in('battery','tape','torch','scanner') else .05);n=len(m.P);tot+=n;lo,hi=np.min(m.P,0),np.max(m.P,0)
        c=np.sqrt(np.clip(np.array(m.C),0,1.99)/2) ;c[:,3]=np.array(m.C)[:,3]
        uv=np.array(m.UV,np.float32)
        if k!='screen':uv=np.array([uv[f]-np.floor(uv[f].min(0)) for f in m.F]).reshape(-1,2).astype(np.float32)
        meta[k]=dict(n=n,p=put(np.array(m.P,np.float32)),no=put((np.array(m.N)*127).round().astype(np.int8)),t=put((np.array(m.T)*127).round().astype(np.int8)),uv=put(uv),l=put(np.array(m.L,np.uint8)),c=put((c*255).round().astype(np.uint8)),ao=put((A*255).astype(np.uint8)),occ=[[round(float(x),3) for x in o] for o in m.occ],b=[*lo.round(3).tolist(),*hi.round(3).tolist()])
        print(k,n//4,end=' ')
    js=json.dumps(meta,separators=(',',':')).encode();js+=b' '*((4-len(js)%4)%4);open(OUT+'p.bin','wb').write(np.uint32([len(js)]).tobytes()+js+blob);print('\nquads',tot//4,'bytes',len(blob))
