import json,numpy as np,os
from scipy.spatial import cKDTree
MH='/home/claude/horror/mh/makehuman/data/'
def load():
    V=[];VT=[];F=[];FT=[];G=[];g=''
    for l in open(MH+'3dobjs/base.obj'):
        p=l.split()
        if not p:continue
        if p[0]=='v':V.append([float(x) for x in p[1:4]])
        elif p[0]=='vt':VT.append([float(x) for x in p[1:3]])
        elif p[0]=='g':g=p[1]
        elif p[0]=='f':
            a=[x.split('/') for x in p[1:]];F.append([int(x[0])-1 for x in a]);FT.append([int(x[1])-1 for x in a]);G.append(g)
    return np.array(V),np.array(VT),F,FT,G
_c={}
def tgt(V,n,w):
    if n not in _c:
        d=np.loadtxt(MH+'targets/'+n+'.target',comments='#',ndmin=2);_c[n]=(d[:,0].astype(int),d[:,1:4]) if d.size else (np.zeros(0,int),np.zeros((0,3)))
    i,d=_c[n];V[i]+=d*w
def lr(V,n,w):
    d,f=n.split('/')
    for s in 'lr':tgt(V,f'{d}/{s}-{f}',w)
SK=json.load(open(MH+'rigs/default.mhskel'));WT=json.load(open(MH+'rigs/default_weights.mhw'))['weights'];BN=SK['bones']
def joint(V,b,e='head'):return V[SK['joints'][BN[b][e]]].mean(0)
def weights(V0,F,G,red,R):
    """red(bone)->name in R"""
    W=np.zeros((len(V0),len(R)))
    for b,l in WT.items():
        k=R.index(red(b))
        for i,w in l:W[i,k]+=w
    bodyv=np.array(sorted({i for f,gg in zip(F,G) if gg=='body' for i in f}))
    no=np.where(W.sum(1)<1e-4)[0]
    if len(no):W[no]=W[bodyv[cKDTree(V0[bodyv]).query(V0[no])[1]]]
    return W/W.sum(1,keepdims=True)
unit=lambda v:v/np.linalg.norm(v)
def rot(ax,a):
    x,y,z=unit(np.array(ax,float));c,s=np.cos(a),np.sin(a);C=1-c
    return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
