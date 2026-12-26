from hand import *
from scipy.optimize import minimize
TH=[.045,-.002,-.010]
ELB=[.178,-.288,-.31]
RR,Rr=.183,.0162 # rim: big and small radius
def rot(ax,a):
    x,y,z=unit(ax);c,s=np.cos(a),np.sin(a);C=1-c
    return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
def piv(R,p):M=np.eye(4);M[:3,:3]=R;M[:3,3]=p-R@p;return M
ap=lambda M,p:p@M[:3,:3].T+M[:3,3]
# ---- where the hand sits on the rim (local axes: r outward, t up along the rim, n away from the driver)
def place(alpha,beta,along,out,shift,roll=0):
    r,t,n=np.eye(3)
    P0=-r*np.cos(alpha)+n*np.sin(alpha);F0=n*np.cos(alpha)+r*np.sin(alpha);S0=-t
    R=rot(P0,-beta) # turns the fingers down and the wrist lower or higher
    F1,S1=R@F0,R@S0
    A=np.stack([fd,side,pn],1);B=np.stack([F1,S1,P0],1);M=np.eye(4);M[:3,:3]=B@A.T
    c=wr+fd*along+pn*out;M[:3,3]=np.array([RR,0,0])+t*shift-M[:3,:3]@c;return M
def rimd(p): # distance to the centre line of the rim, in rim axes with the wheel centre at 0
    q=np.hypot(p[...,0],p[...,1]);return np.hypot(q-RR,p[...,2])
def solve(place_args,verbose=0):
    M0=place(*place_args);G={'lowerarm01.L':np.eye(4),'lowerarm02.L':np.eye(4),'wrist.L':np.eye(4)}
    for i in range(1,5):G[f'metacarpal{i}.L']=np.eye(4)
    # pinky side of the palm cups a little
    ax=fd;G['metacarpal4.L']=piv(rot(np.cross(fd,pn),.10),H['metacarpal4.L']);G['metacarpal3.L']=piv(rot(np.cross(fd,pn),.05),H['metacarpal3.L'])
    rad={2:(.0098,.0088,.0078),3:(.0100,.0090,.0080),4:(.0095,.0085,.0075),5:(.0084,.0075,.0068)};ang={}
    for f in range(2,6):
        pr=G.get(par[f'finger{f}-1.L'],np.eye(4));g=pr;an=[]
        for j in range(1,4):
            b=f'finger{f}-{j}.L';h,t=H[b],T[b];dr=unit(t-h);pj=unit(pn-dr*(pn@dr));axi=np.cross(dr,pj)
            lim=[1.25,1.75,1.15][j-1];best=0
            for a in np.arange(-.12,lim,.02):
                m=g@piv(rot(axi,a),h);pts=np.array([ap(M0@m,h+(t-h)*u) for u in(.35,.6,.85,1.0)])
                if rimd(pts).min()<Rr+rad[f][j-1]-.0012:break
                best=a
            if j==1:best=min(best,lim)
            g=g@piv(rot(axi,best),h);G[b]=g;an.append(best)
        ang[f]=an
    # thumb: lies on the near side of the rim and points along it
    h1,h2,h3,tt=H['finger1-1.L'],H['finger1-2.L'],H['finger1-3.L'],T['finger1-3.L'];M0i=np.linalg.inv(M0)
    d1=unit(h2-h1);a1=unit(np.cross(d1,pn));a2=unit(np.cross(a1,d1))
    d2=unit(h3-h2);d3=unit(tt-h3)
    nail=unit(np.cross(d2,a1))
    fx=np.cross(d2,d3);fx=unit(fx) if np.linalg.norm(fx)>.08 else unit(np.cross(d2,pn-side*.8))
    if np.cross(fx,d2)@(pn+side)<0:fx=-fx
    def chain(x):
        g1=piv(rot(a1,x[0])@rot(a2,x[1])@rot(d1,x[2]),h1);g2=g1@piv(rot(fx,x[3]),h2);g3=g2@piv(rot(fx,x[4]),h3);return g1,g2,g3
    tg=lambda u,rr,nn:np.array([(RR+rr)*np.cos(u/RR),(RR+rr)*np.sin(u/RR),nn])
    th=place_args[4];u0=TH[0];k3=tg(th+u0,TH[1],-(Rr+.0095));kt=tg(th+u0+.029,TH[2],-(Rr+.0055))
    B=[(-1.1,1.1),(-1.1,1.1),(-.8,.8),(-.1,.7),(0,.35)]
    def cost(x):
        g1,g2,g3=chain(x);p2=ap(M0@g1,h2);p3=ap(M0@g2,h3);pt=ap(M0@g3,tt)
        c=500*np.sum((p3-k3)**2)+500*np.sum((pt-kt)**2)+.02*np.sum(np.array(x)**2)+4e4*(rimd(p3)-Rr-.0102)**2+4e4*(rimd(pt)-Rr-.0074)**2
        for q,r in((p2,.0115),(p3,.0100),(pt,.0070),((p3+pt)/2,.0088),((p2+p3)/2,.0105)):c+=5e4*max(0,Rr+r-rimd(q))**2
        return c
    from scipy.optimize import differential_evolution
    bst=differential_evolution(cost,B,seed=2,maxiter=250,tol=1e-8)
    for k,g in zip((1,2,3),chain(bst.x)):G[f'finger1-{k}.L']=g
    if verbose:print({k:np.round(np.degrees(v)) for k,v in ang.items()},'thumb',np.round(np.degrees(bst.x)),round(bst.fun,4))
    if ELB is not None:
        w0=ap(M0,wr);e0=ap(M0,wr-unit(T['lowerarm02.L']-H['lowerarm01.L'])*.2);A_=unit(e0-w0);B_=unit(np.array(ELB)-w0);x_=np.cross(A_,B_);an_=np.arccos(np.clip(A_@B_,-1,1));Mi=np.linalg.inv(M0);R_=piv(rot(x_,an_),w0)
        print('wrist bend',round(np.degrees(an_)))
        for q in('lowerarm01.L','lowerarm02.L'):G[q]=Mi@R_@M0
    Ms=np.stack([M0@G[b] for b in bones]);X=np.einsum('vb,bij,vj->vi',Wt,Ms[:,:3,:3],P)+Wt@Ms[:,:3,3]
    return X,M0,G
def cc(P,Q,A): # one Catmull-Clark step; A = extra values that go along (uv handled apart)
    from collections import defaultdict
    n=len(P);fc=P[Q].mean(1);fa=A[Q].mean(1);E=defaultdict(list)
    for i,q in enumerate(Q):
        for k in range(4):E[tuple(sorted((q[k],q[(k+1)%4])))].append(i)
    ek=list(E);ei={e:n+len(Q)+i for i,e in enumerate(ek)};ev=np.array([(P[a]+P[b]+sum(fc[f] for f in E[(a,b)]))/(2+len(E[(a,b)])) if len(E[(a,b)])==2 else (P[a]+P[b])/2 for a,b in ek]);ea=np.array([(A[a]+A[b])/2 for a,b in ek])
    val=np.zeros(n);R=np.zeros((n,3));Fv=np.zeros((n,3));nf=np.zeros(n);bd=defaultdict(list)
    for (a,b) in ek:
        m=(P[a]+P[b])/2
        for v in(a,b):val[v]+=1;R[v]+=m
        if len(E[(a,b)])==1:bd[a].append(m);bd[b].append(m)
    for i,q in enumerate(Q):
        for v in q:Fv[v]+=fc[i];nf[v]+=1
    N=np.maximum(val,1)[:,None];nP=(Fv/np.maximum(nf,1)[:,None]+2*R/N+(N-3)*P)/N
    for v,m in bd.items():nP[v]=P[v]*.5+(m[0]+m[1])*.25 if len(m)==2 else P[v]
    nQ=[]
    for i,q in enumerate(Q):
        for k in range(4):nQ.append([q[k],ei[tuple(sorted((q[k],q[(k+1)%4])))],n+i,ei[tuple(sorted((q[k],q[k-1])))]])
    return np.vstack([nP,fc,ev]),np.array(nQ),np.vstack([A,fa,ea])
def normals(P,Q):
    a=P[Q[:,2]]-P[Q[:,0]];b=P[Q[:,3]]-P[Q[:,1]];f=np.cross(a,b);N=np.zeros_like(P)
    for k in range(4):np.add.at(N,Q[:,k],f)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
if __name__=='__main__':
    args=json.loads(sys.argv[1]) if len(sys.argv)>1 else [.42,.30,.088,.027,0]
    if len(args)>5:TH[:]=args[5]
    X,M0,G=solve(args,1);A=np.hstack([P,Wt]);X2,Q2,A2=cc(X,Q,A);N=normals(X2,Q2);print(len(X2),len(Q2),'closest',rimd(X2).min())
    np.savez('posed.npz',X=X2,Q=Q2,A=A2,N=N,M0=M0)
    json.dump(dict(p=np.round(X2,5).ravel().tolist(),n=np.round(N,4).ravel().tolist(),i=np.concatenate([Q2[:,[0,1,2]],Q2[:,[0,2,3]]],1).ravel().tolist(),R=RR,r=Rr),open('posed.json','w'))
