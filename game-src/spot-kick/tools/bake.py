import json,numpy as np,struct
from scipy.spatial import cKDTree
MH='/tmp/mh/r/makehuman/data/';D='/tmp/mh/d/package/public/data/';OUT='/home/claude/kick/public/'
# --- base mesh
V=[];VT=[];F=[];FT=[];G=[];g=''
for l in open(MH+'3dobjs/base.obj'):
    p=l.split()
    if not p:continue
    if p[0]=='v':V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt':VT.append([float(x) for x in p[1:3]])
    elif p[0]=='g':g=p[1]
    elif p[0]=='f':
        a=[x.split('/') for x in p[1:]];F.append([int(x[0])-1 for x in a]);FT.append([int(x[1])-1 for x in a]);G.append(g)
V=np.array(V);VT=np.array(VT)
T=np.load('/tmp/mh/makehuman-1.3.2/makehuman/data/targets.npz')
def tgt(n,w):
    i=T[f'targets/{n}.index'];V[i]+=T[f'targets/{n}.vector']*1e-3*w
def shape(race,mus,extra):
    global V
    V=V0.copy()
    for r,w in race:tgt(f'macrodetails/{r}-male-young',w)
    tgt('macrodetails/universal-male-young-maxmuscle-averageweight',mus);tgt('macrodetails/universal-male-young-averagemuscle-averageweight',1-mus)
    for n,w in extra:
        if f'targets/{n}.index' in T.files:tgt(n,w)
        else:print('no',n)
V0=V.copy()
SK=json.load(open(MH+'rigs/default.mhskel'));WT=json.load(open(MH+'rigs/default_weights.mhw'))['weights'];BN=SK['bones']
R=['hips','spine','chest','neck','head','clavL','armL','foreL','handL','fingL','clavR','armR','foreR','handR','fingR','thighL','shinL','footL','toeL','thighR','shinR','footR','toeR']
PAR=[-1,0,1,2,3,2,5,6,7,8,2,10,11,12,13,0,15,16,17,0,19,20,21]
HEAD=['root','spine03','spine01','neck01','head']
def red(b):
    s='L' if b.endswith('.L') else 'R';n=b.split('.')[0]
    m={'root':'hips','pelvis':'hips','spine05':'hips','spine04':'spine','spine03':'spine','spine02':'chest','spine01':'chest','breast':'chest','neck01':'neck','neck02':'neck','neck03':'neck'}
    if n in m:return m[n]
    for a,q in [('clavicle','clav'),('shoulder','clav'),('upperarm','arm'),('lowerarm','fore'),('wrist','hand'),('metacarpal','hand'),('finger1','hand'),('finger','fing'),('upperleg','thigh'),('lowerleg','shin'),('foot','foot'),('toe','toe')]:
        if n.startswith(a):return q+s
    return 'head'
W=np.zeros((len(V),len(R)))
for b,l in WT.items():
    k=R.index(red(b))
    for i,w in l:W[i,k]+=w
# helpers without weights take those of the nearest body vertex
bodyv=np.array(sorted({i for f,gg in zip(F,G) if gg=='body' for i in f}))
no=np.where(W.sum(1)<1e-4)[0]
if len(no):W[no]=W[bodyv[cKDTree(V0[bodyv]).query(V0[no])[1]]]
W/=W.sum(1,keepdims=True)
FIRST={'hips':'root','spine':'spine04','chest':'spine02','neck':'neck01','head':'head'}
for s in 'LR':FIRST.update({f'clav{s}':f'clavicle.{s}',f'arm{s}':f'upperarm01.{s}',f'fore{s}':f'lowerarm01.{s}',f'hand{s}':f'wrist.{s}',f'fing{s}':f'finger3-1.{s}',f'thigh{s}':f'upperleg01.{s}',f'shin{s}':f'lowerleg01.{s}',f'foot{s}':f'foot.{s}',f'toe{s}':f'toe2-1.{s}'})
def joint(b,e='head'):return V[SK['joints'][BN[b][e]]].mean(0)
def proxy(p):
    n=p.split('/')[1];j=json.load(open(f'{D}proxies/{p}/{n}.json'));ri=np.array(j['ref_vIdxs']);w=np.array(j['weights']);of=np.array(j['offsets']);P=(V[ri]*w[...,None]).sum(1)+of;Wp=(W[ri]*np.clip(w,0,1)[...,None]).sum(1);Wp/=Wp.sum(1,keepdims=True)
    uv=np.array(j['uvs'][0]).reshape(-1,2);f=j['faces'];i=0;tri=[];tt=[]
    while i<len(f):
        t=f[i];i+=1;q=4 if t&1 else 3;a=f[i:i+q];i+=q
        if t&2:i+=1
        if t&4:i+=1
        if t&8:u=f[i:i+q];i+=q
        else:u=[0]*q
        if t&16:i+=1
        if t&32:i+=q
        if t&64:i+=1
        if t&128:i+=q
        for k in range(1,q-1):tri.append([a[0],a[k],a[k+1]]);tt.append([u[0],u[k],u[k+1]])
    return dict(P=P,W=Wp,uv=uv,F=np.array(tri),T=np.array(tt))
def nrm(P,F):
    n=np.zeros_like(P);a=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
    for k in range(3):np.add.at(n,F[:,k],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def body():
    tri=[];tt=[]
    for f,t,gg in zip(F,FT,G):
        if gg!='body':continue
        for k in range(1,len(f)-1):tri.append([f[0],f[k],f[k+1]]);tt.append([t[0],t[k],t[k+1]])
    return dict(P=V.copy(),W=W.copy(),uv=VT,F=np.array(tri),T=np.array(tt))
def sub(m,mask):
    r=dict(m);r['F']=m['F'][mask];r['T']=m['T'][mask];return r
def clip(m,fn):
    """keep the part where fn(P)>0, cutting through triangles"""
    P=list(m['P']);Wm=list(m['W']);uv=list(m['uv']);d=list(fn(m['P']));nF=[];nT=[];mem={}
    for f,t in zip(m['F'],m['T']):
        c=[d[i]>0 for i in f]
        if all(c):nF.append(list(f));nT.append(list(t));continue
        if not any(c):continue
        out=[];ot=[]
        for k in range(3):
            i,j=f[k],f[(k+1)%3];a,b=t[k],t[(k+1)%3]
            if d[i]>0:out.append(i);ot.append(a)
            if (d[i]>0)!=(d[j]>0):
                u=d[i]/(d[i]-d[j]);key=(min(i,j),max(i,j))
                if key not in mem:P.append(P[i]+(P[j]-P[i])*u);Wm.append(Wm[i]+(Wm[j]-Wm[i])*u);d.append(1e-6);mem[key]=len(P)-1
                uv.append(np.array(uv[a])+(np.array(uv[b])-np.array(uv[a]))*u);out.append(mem[key]);ot.append(len(uv)-1)
        for k in range(1,len(out)-1):nF.append([out[0],out[k],out[k+1]]);nT.append([ot[0],ot[k],ot[k+1]])
    return dict(P=np.array(P),W=np.array(Wm),uv=np.array(uv),F=np.array(nF),T=np.array(nT))
def edges(m):
    from collections import Counter
    c=Counter()
    # weld by position so uv seams do not count
    key=np.round(m['P'],4);_,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel()
    for f in m['F']:
        for k in range(3):
            a,b=inv[f[k]],inv[f[(k+1)%3]];c[(min(a,b),max(a,b))]+=1
    e={x for k,v in c.items() if v==1 for x in k};return np.array([i for i in np.unique(m['F']) if inv[i] in e])
def cover(b,clothes,near=.38,rim=.28):
    n=nrm(b['P'],b['F']);cov=np.zeros(len(b['P']),bool)
    for c in clothes:
        vi=np.unique(c['F']);t=cKDTree(c['P'][vi]);d,i=t.query(b['P'],k=6)
        dv=c['P'][vi][i]-b['P'][:,None];ok=((d<near)&((dv*n[:,None]).sum(2)>-.04)).any(1);e=edges(c)
        if len(e):ok&=cKDTree(c['P'][e]).query(b['P'])[0]>rim
        cov|=ok
    return cov
def pack(parts,name,joints,scale=.1):
    lo=min(p['P'][np.unique(p['F'])][:,1].min() for p in parts.values());head={'bones':R,'parents':PAR,'joints':[((j-[0,lo,0])*scale).round(5).tolist() for j in joints],'parts':{}};blob=b''
    for k,m in parts.items():
        P=(m['P']-[0,lo,0])*scale;N=m.get('N');N=nrm(m['P'],m['F']) if N is None else N;key={};idx=[];pv=[];pt=[]
        for f,t in zip(m['F'],m['T']):
            for a,b in zip(f,t):
                q=(int(a),int(b))
                if q not in key:key[q]=len(pv);pv.append(a);pt.append(b)
                idx.append(key[q])
        pv=np.array(pv);pt=np.array(pt);p=P[pv];mn=p.min(0);mx=p.max(0);w=m['W'][pv];o=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,o,1);ww/=ww.sum(1,keepdims=True);wb=np.round(ww*255).astype(int);wb[:,0]+=255-wb.sum(1)
        A=[('pos',np.round((p-mn)/(mx-mn)*65535).astype('<u2')),('nor',np.round(N[pv]*127).astype('i1')),('uv',np.round(np.clip(m['uv'][pt],0,1)*65535).astype('<u2')),('jt',o.astype('u1')),('wt',wb.astype('u1')),('idx',np.array(idx).astype('<u2' if len(pv)<65536 else '<u4'))]
        e={'n':len(pv),'i':len(idx),'mn':mn.round(5).tolist(),'mx':mx.round(5).tolist()}
        for an,a in A:
            while len(blob)%4:blob+=b'\0'
            e[an]=len(blob);blob+=a.tobytes()
        head['parts'][k]=e;print(name,k,e['n'],e['i']//3)
    h=json.dumps(head,separators=(',',':')).encode();h+=b' '*((4-len(h)%4)%4);open(OUT+name+'.bin','wb').write(struct.pack('<I',len(h))+h+blob);print(name,len(blob)//1024,'KB','height',max(p['P'][np.unique(p['F'])][:,1].max() for p in parts.values())*scale-lo*scale)
def make(name,race,mus,extra,suit,hair,shoes):
    shape(race,mus,extra);J=[joint(FIRST[b]) for b in R];b=body();s=proxy('clothes/'+suit);uvc=s['uv'][s['T']].mean(1);print('uv v range',s['uv'][:,1].min(),s['uv'][:,1].max())
    low=uvc[:,1]<1-175/420;shirt=sub(s,~low);jeans=sub(s,low)
    kn=J[R.index('shinL')][1];hip=J[R.index('thighL')][1];cut=kn+(hip-kn)*.26
    # wider legs for shorts, then a clean hem
    P=jeans['P'].copy()
    for sd,x in (('L',1),('R',-1)):
        a=J[R.index('thigh'+sd)];c=J[R.index('shin'+sd)];i=np.where((np.sign(P[:,0])==x)&(P[:,1]<hip+.3))[0];u=np.clip((hip+.3-P[i,1])/(hip+.3-cut),0,1.2);ax=a+(c-a)*np.clip((a[1]-P[i,1])/(a[1]-c[1]),0,1)[:,None];v=P[i]-ax;v[:,1]=0;l=np.linalg.norm(v,axis=1,keepdims=True);inner=np.clip(-v[:,0]*x/np.maximum(l[:,0],1e-6),0,1);P[i]+=v/np.maximum(l,1e-6)*(u**1.3*(.30-.2*inner))[:,None]
    jeans['P']=P;shorts=clip(jeans,lambda p:p[:,1]-cut-.12*np.abs(p[:,0]))
    top=kn-(kn-J[R.index('footL')][1])*.10;sh=proxy('clothes/'+shoes);ank=J[R.index('footL')][1]-.05
    leg=np.isin(np.argmax(b['W'],1),[R.index(q) for q in ('shinL','shinR','footL','footR')]);lg=sub(b,leg[b['F']].all(1));lg=dict(lg,P=b['P']+nrm(b['P'],b['F'])*(.05+.03*np.exp(-((b['P'][:,1:2]-top)/.12)**2)));sock=clip(clip(lg,lambda p:top-p[:,1]),lambda p:p[:,1]-ank)
    # simple up-and-around mapping for the sock
    sock['uv']=np.stack([np.zeros(len(sock['P']))+.5,(sock['P'][:,1]-ank)/(top-ank)],1);sock['T']=sock['F'].copy();sock['N']=nrm(lg['P'],lg['F']);n=len(sock['P'])-len(lg['P']);sock['N']=np.vstack([sock['N'],np.zeros((n,3))]);ex=nrm(sock['P'],sock['F']);sock['N'][len(lg['P']):]=ex[len(lg['P']):]
    cl=[shirt,shorts,sock,sh];cov=cover(b,cl);bd=sub(b,~cov[b['F']].all(1));bd['N']=nrm(b['P'],b['F'])
    # what stays under cloth near a hem goes a little inside
    c2=cover(b,[shirt,shorts,sock,sh],.5,.02);bd['P']=b['P']-bd['N']*(c2*.10)[:,None]
    parts={'body':bd,'shirt':shirt,'shorts':shorts,'sock':sock,'shoe':sh,'hair':proxy('hair/'+hair)}
    e=proxy('eyes/HighPolyEyes');parts['eye']=e
    hd=np.argmax(b['W'],1);H=np.isin(hd,[R.index(q) for q in('handL','fingL','handR','fingR')])
    if name=='gk':
        hb=sub(b,H[b['F']].all(1));wl=[J[R.index('hand'+s)] for s in 'LR'];nn=nrm(b['P'],b['F']);r=np.minimum(np.linalg.norm(b['P']-wl[0],axis=1),np.linalg.norm(b['P']-wl[1],axis=1));hb['P']=b['P']+nn*(.055+.07*np.clip((r-.5)/1.2,0,1))[:,None];hb['uv']=np.stack([hb['P'][:,2]*.22+.5,np.abs(hb['P'][:,0])*.12],1);hb['T']=hb['F'].copy();parts['glove']=hb;bd['F'],bd['T']=[x[~H[bd['F']].all(1)] for x in (bd['F'],bd['T'])]
    pack(parts,name,J)
make('gk',[('caucasian',.75),('african',.25)],.62,[],'male_casualsuit02','short02','shoes06')
make('st',[('african',.45),('caucasian',.55)],.72,[],'male_casualsuit04','short01','shoes06')
from PIL import Image,ImageFilter,ImageDraw
sk=Image.open(D+'skins/young_caucasian_male/textures/young_lightskinned_male_diffuse.png').convert('RGB');sk.resize((1024,1024),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2)).save(OUT+'skin_a.webp',quality=86)
sk=Image.open(D+'skins/young_african_male/textures/young_darkskinned_male_diffuse.png').convert('RGB');sk.resize((1024,1024),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2)).save(OUT+'skin_b.webp',quality=86)
for n,k in (('gk','02'),('st','04')):
    ao=Image.open(f'{D}proxies/clothes/male_casualsuit{k}/textures/male_casualsuit{k}_ao.png').convert('L').resize((1024,1024),Image.LANCZOS);ImageDraw.Draw(ao).rectangle([840,980,1024,1024],fill=235);ao.save(OUT+f'ao_{n}.webp',quality=80)
    Image.open(f'{D}proxies/clothes/male_casualsuit{k}/textures/male_casualsuit{k}_normal.png').convert('RGB').resize((1024,1024),Image.LANCZOS).save(OUT+f'nm_{n}.webp',quality=88)
for n,k in (('hair_gk','short02'),('hair_st','short01')):Image.open(f'{D}proxies/hair/{k}/textures/{k}_diffuse.png').save(OUT+n+'.webp',quality=90)
Image.open(D+'proxies/eyes/HighPolyEyes/textures/brown_eye.png').resize((256,256)).save(OUT+'eye.webp',quality=90)
