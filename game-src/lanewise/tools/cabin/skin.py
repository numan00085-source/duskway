import pose,json,struct,subprocess,sys,numpy as np
from hand import *
from pose import *
ARG=[0.78,-0.48,0.100,0.0265,0,[0.054,-0.003,-0.008]]
pose.TH[:]=ARG[5]
# straight wrist for the game (it bends there), bent wrist for the shade
elb=pose.ELB;pose.ELB=None;X0,M0,G=solve(ARG,1);pose.ELB=elb;Xb,_,_=solve(ARG)
# features in the rest pose
Nr=normals(P,Q);A=np.hstack([P,Nr,Wt,Xb])
X,Q1,A1=cc(X0,Q,A);R0=A1[:,:3];Nr=A1[:,3:6];Nr/=np.linalg.norm(Nr,axis=1,keepdims=True)+1e-9;W1=A1[:,6:6+len(bones)];Xb1=A1[:,-3:]
XB,QB,_=cc(Xb,Q,np.zeros((len(Xb),1)))
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
palm=ss(-.15,.75,Nr@pn)*ss(-.02,.02,(R0-wr)@fd)
rng=np.random.default_rng(3)
def noise(p,f,s):
    r=np.zeros(len(p));q=np.random.default_rng(s)
    for _ in range(18):
        k=q.normal(size=3)*f;r+=np.sin(p@k+q.random()*6.28)
    return r/4.2
sr=lambda c:np.where(np.array(c)/255.<=.04045,np.array(c)/255./12.92,((np.array(c)/255.+.055)/1.055)**2.4)
base,pal,red,dark,nail,lun=map(sr,[(176,121,88),(207,152,122),(190,108,82),(122,78,55),(214,164,142),(233,205,186)])
C=np.tile(base,(len(X),1));mix=lambda c,k:C+(c-C)*np.clip(k,0,1)[:,None]
C=mix(pal,palm*.85);C=mix(red,.22*np.clip(noise(R0,55,1)*.5+.4,0,1));C*= (1+.05*noise(R0,140,2)+.04*noise(R0,420,5))[:,None]
rough=np.full(len(X),.56);bump=np.zeros(len(X))
# tendons and a few veins on the back of the hand
bk=ss(.2,.8,-(Nr@pn))
for f in range(2,6):
    a,b=H[f'metacarpal{f-1}.L'],H[f'finger{f}-1.L'];d=unit(b-a);u=(R0-a)@d/np.linalg.norm(b-a);s=(R0-a)@np.cross(d,pn);k=np.exp(-(s/.0028)**2)*bk*ss(.25,.6,u)*(1-ss(.92,1.05,u));bump+=.0009*k
    s2=s-.007-.003*np.sin(u*5+f);k=np.exp(-(s2/.0016)**2)*bk*ss(.0,.3,u)*(1-ss(.65,.95,u));bump+=.0006*k;C=mix(sr((128,104,92)),.16*k)
for f in range(1,6):
    fb=W1[:,[bones.index(f'finger{f}-{j}.L') for j in(1,2,3)]].sum(1)
    d0=unit(T[f'finger{f}-2.L']-H[f'finger{f}-2.L']);
    ax=unit(np.cross(d0,pn)) if f>1 else None
    # back of the finger: away from the side it bends to
    dn=unit(T[f'finger{f}-3.L']-H[f'finger{f}-3.L']);d1=unit(H[f'finger{f}-3.L']-H[f'finger{f}-2.L']);
    q=unit(np.cross(H[f'finger{f}-2.L']-H[f'finger{f}-1.L'],T[f'finger{f}-3.L']-H[f'finger{f}-2.L']));cur=unit(np.cross(q,dn)) # towards the pad
    if f>1 and cur@pn<0:cur=-cur
    if f==1:
        fx=np.cross(d1,dn);fx=unit(fx) if np.linalg.norm(fx)>.08 else unit(np.cross(d1,pn-side*.8));fx=fx if np.cross(fx,d1)@(pn+side)>=0 else -fx;cur=unit(np.cross(fx,dn))
    dors=ss(.25,.75,-(Nr@cur))*(fb>.5)
    for j,wd in((2,.0050),(3,.0036)):
        h=H[f'finger{f}-{j}.L'];u=(R0-h)@unit(T[f'finger{f}-{j}.L']-h);k=np.exp(-(u/wd)**2)*dors;C=mix(red*.80,.42*k);cr=np.abs(np.sin(u*np.pi/.0021))**6*k;C=mix(dark,.30*cr);bump-=.00022*cr
        v=ss(.3,.8,(Nr@cur))*(fb>.5);k=np.exp(-(u/.0011)**2)*v;C=mix(dark,.45*k);bump-=.0004*k
    h=H[f'finger{f}-1.L'];u=np.linalg.norm(R0-h,axis=1);C=mix(red,.34*np.exp(-(u/.013)**2)*bk*(f>1))
    h3,t3=H[f'finger{f}-3.L'],T[f'finger{f}-3.L'];L=np.linalg.norm(t3-h3);u=((R0-h3)@dn)/L;s=(R0-h3)@unit(np.cross(dn,cur));C=mix(red*1.08,.40*ss(.45,1.,u)*(fb>.5)*(np.abs(s)<.02)*ss(0.0,.6,Nr@cur+.4))
    wn=.0066 if f==1 else .0054 if f<5 else .0045;nz=(ss(.30,.40,u)*(1-ss(1.16,1.24,u)))*ss(1.02,.86,np.abs(s)/wn)*ss(.45,.68,-(Nr@cur))*(fb>.5)*(np.abs((R0-h3)@cur)<.02)
    C=mix(nail,nz);C=mix(lun,nz*ss(1.0,1.08,u)*.9);C=mix(lun,nz*(1-ss(.40,.50,u))*.45);edge=nz*(1-nz)*4;C=mix(dark,edge*.45);rough=rough*(1-nz)+.26*nz
    print(f,'nail verts',int((nz>.5).sum()))
# creases of the palm and the wrist
u=(R0-wr)@fd
for c in(-.001,-.007):
    k=np.exp(-((u-c-.0012*noise(R0,90,9))/.0010)**2)*ss(.0,.5,Nr@pn);C=mix(dark,.35*k);bump-=.0003*k
rough+=.06*noise(R0,200,8)*.5
Nx=normals(X,Q1);X=X+Nx*bump[:,None];XB=XB+normals(XB,Q1)*bump[:,None]
# half the fine points are not needed under the sleeve
wf=W1[:,[0,1]].sum(1)
keepv=(R0-wr)@fd>-.105;qk=keepv[Q1].all(1);Q1=Q1[qk];us=np.unique(Q1);mp=np.full(len(X),-1);mp[us]=np.arange(len(us));Q1=mp[Q1];X,XB,C,rough,wf,Nx=[a[us] for a in(X,XB,C,rough,wf,Nx)]
N=normals(X,Q1);NB=normals(XB,Q1);I=np.concatenate([Q1[:,[0,1,2]],Q1[:,[0,2,3]]],1).reshape(-1,3)
# shade with the rim in the hand
def torus(n=64,m=14):
    a=np.linspace(0,2*np.pi,n,endpoint=False);b=np.linspace(0,2*np.pi,m,endpoint=False);f=lambda i,j:np.array([(RR+Rr*np.cos(b[j%m]))*np.cos(a[i%n]),(RR+Rr*np.cos(b[j%m]))*np.sin(a[i%n]),Rr*np.sin(b[j%m])]);r=[]
    for i in range(n):
        for j in range(m):r+=[f(i,j),f(i+1,j),f(i+1,j+1),f(i,j),f(i+1,j+1),f(i,j+1)]
    return np.array(r)
tri=np.concatenate([XB[I].reshape(-1,3),torus()]).astype('f4');tri.tofile('t.f32');np.hstack([XB,NB]).astype('f4').tofile('p.f32');subprocess.check_call(['./ao','t.f32','p.f32','o.f32','128','.07']);ao=np.fromfile('o.f32','f4');print('ao',ao.min(),ao.mean())
w0=ap(M0,wr);f0=-unit(M0[:3,:3]@unit(T['lowerarm02.L']-H['lowerarm01.L']))
hd=dict(n=len(X),t=len(I),R=RR,r=Rr,w=w0.tolist(),d=f0.tolist(),b=(-(M0[:3,:3]@pn)).tolist());j=json.dumps(hd).encode();j+=b' '*(-len(j)%4)
out=struct.pack('<I',len(j))+j+np.round(X*40000).astype('<i2').tobytes()
def pad(b):return b+b'\0'*(-len(b)%4)
out=pad(out)+pad(np.round(N*127).astype('i1').tobytes())+pad(np.round(np.clip(np.hstack([np.sqrt(np.clip(C,0,1)),rough[:,None]]),0,1)*255).astype('u1').tobytes())+pad(np.round(np.clip(np.stack([ao,wf],1),0,1)*255).astype('u1').tobytes())+I.astype('<u2').tobytes()
open('/home/claude/drive/public/m/hand.bin','wb').write(out);print('hand.bin',len(out),hd)
json.dump(dict(p=XB.round(5).ravel().tolist(),n=NB.round(4).ravel().tolist(),i=I.ravel().tolist(),c=(C*(.25+.75*ao[:,None])).round(4).ravel().tolist(),R=RR,r=Rr),open('posed.json','w'))
