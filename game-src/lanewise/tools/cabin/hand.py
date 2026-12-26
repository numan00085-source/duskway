import json,re,numpy as np,sys
D='/home/claude/makehumancommunity/makehuman/makehuman/data/'
def load():
    V=[];VT=[];F=[];FT=[];g=''
    for l in open(D+'3dobjs/base.obj'):
        if l.startswith('v '):V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('vt '):VT.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('g '):g=l[2:].strip()
        elif l.startswith('f ') and g=='body':
            q=[p.split('/') for p in l.split()[1:]];F.append([int(p[0])-1 for p in q]);FT.append([int(p[1])-1 for p in q])
    return np.array(V),np.array(VT),F,FT
def target(V,n,k=1.):
    for l in open(D+'targets/'+n):
        if l[0]=='#' or not l.strip():continue
        a=l.split();V[int(a[0])]+=k*np.array([float(x) for x in a[1:4]])
V,VT,F,FT=load()
target(V,'macrodetails/caucasian-male-young.target',.5);target(V,'macrodetails/asian-male-young.target',.5)
target(V,'macrodetails/universal-male-young-averagemuscle-averageweight.target',1)
V*=.1
rig=json.load(open(D+'rigs/default.mhskel'));W=json.load(open(D+'rigs/default_weights.mhw'))['weights']
J=lambda n:V[rig['joints'][n]].mean(0)
bones=['lowerarm01.L','lowerarm02.L','wrist.L']+[f'metacarpal{i}.L' for i in range(1,5)]+[f'finger{i}-{j}.L' for i in range(1,6) for j in range(1,4)]
H={b:J(b+'____head') for b in bones};T={b:J(b+'____tail') for b in bones};par={b:rig['bones'][b]['parent'] for b in bones}
w=np.zeros((len(V),len(bones)))
allw=np.zeros(len(V))
for b,L in W.items():
    for i,k in L:
        allw[i]+=k
        if b in bones:w[i,bones.index(b)]+=k
hw=w.sum(1)/np.maximum(allw,1e-9)
wr=H['wrist.L'];mcp=H['finger3-1.L'];fd=(mcp-wr);HL=np.linalg.norm(fd);fd/=HL
along=(V-wr)@fd
keep=(hw>.95)&(along>-.165)
fi=[i for i,f in enumerate(F) if all(keep[v] for v in f)]
used=sorted({v for i in fi for v in F[i]});mp={v:i for i,v in enumerate(used)}
P=V[used];Wt=w[used];Wt/=Wt.sum(1,keepdims=True)
Q=np.array([[mp[v] for v in F[i]] for i in fi]);QT=np.array([FT[i] for i in fi])
def unit(a):return a/np.linalg.norm(a)
idx,pky=H['finger2-1.L'],H['finger5-1.L'];side=unit(pky-idx) # index -> pinky
side=unit(side-fd*(side@fd))
pn=np.cross(fd,side) # palm normal, sign fixed below with the curl of the fingers in rest
pip=H['finger3-2.L'];tip=T['finger3-3.L'];b1=unit(pip-mcp);b2=unit(tip-pip);d=b2-b1
if d@pn<0:pn=-pn
if __name__=='__main__':
    print('verts',len(P),'quads',len(Q),'len wrist-mcp',HL,'pn',pn,'side',side,'fd',fd)
    for k in range(1,6):print(k,[round(float(np.linalg.norm(T[f'finger{k}-{j}.L']-H[f'finger{k}-{j}.L'])),4) for j in(1,2,3)])
