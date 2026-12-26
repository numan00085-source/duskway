from skin import *
from bakelib import *
import json,sys,os
OUT='/home/claude/horror/game/public/'
def nrm(P,Fq):
    n=np.zeros_like(P)
    for f in Fq:
        p=P[list(f)]
        for k in range(1,len(f)-1):
            c=np.cross(p[k]-p[0],p[k+1]-p[0])
            for i in f:n[i]+=c
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
parts=[]
def pack(P,N_,uv,Fq,Fuv,Wm,mor,col=None):
    """split by uv, triangulate, 4 weights"""
    key={};idx=[];pv=[];pt=[]
    def g(a,b):
        k=(a,b)
        if k not in key:key[k]=len(pv);pv.append(a);pt.append(b)
        return key[k]
    for f,t in zip(Fq,Fuv):
        q=[g(a,b) for a,b in zip(f,t)]
        for k in range(1,len(q)-1):idx+= [q[0],q[k],q[k+1]]
    pv=np.array(pv);pt=np.array(pt);w=Wm[pv];o=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,o,1);ww/=ww.sum(1,keepdims=True)
    q=np.floor(ww*255);q[:,0]+=255-q.sum(1)
    parts.append(dict(p=P[pv],n=N_[pv],uv=uv[pt],i=np.array(idx),b=o,w=q,m=mor[pv] if mor is not None else np.zeros((len(pv),3)),c=col[pv] if col is not None else np.zeros((len(pv),4))))
if __name__=='__main__':
    clear();o,u=bodymesh(V);m,c,ro,bs,nt=skinmat();o.data.materials.append(m)
    # skin maps
    S=2048
    if not os.environ.get('GEO'):
     N_=bake(o,'NORMAL',S,spp=6);emit(m,c);C=bake(o,'EMIT',S,spp=24);cr=nt.nodes.new('ShaderNodeCombineColor');[nt.links.new(ro,cr.inputs[k]) for k in range(3)];emit(m,cr.outputs[0]);Ro=bake(o,'EMIT',S,spp=2)
     save(srgb(C),OUT+'c_c.webp',86);save(np.dstack([N_[...,0],N_[...,1],Ro[...,0]]),OUT+'c_n.webp',88)
    # gown
    keep=jh('chest','sp3','sp2','sp1','root')
    y=V[:,1];th=np.zeros(len(V))
    for s in'LR':
        a=J['shin'+s]-J['thigh'+s];t=(V-J['thigh'+s])@a/(a@a);th=np.maximum(th,jh('thigh'+s)*(t<.72));a=J['fore'+s]-J['arm'+s];t=(V-J['arm'+s])@a/(a@a);keep=keep+jh('arm'+s)*(t<.42)+jh('clav'+s)
    keep=keep+th;neckcut=V[:,1]>J['neck1'][1]-.25+.25*np.abs(V[:,0])*0
    nb=nrm(V,[f for f,g in zip(F,G) if g=='body'])
    ok=(keep>.5)&~((V[:,1]>J['neck1'][1]-.12)&(np.abs(V[:,0])<.75))
    gf=[f for f,g in zip(F,G) if g=='body' and all(ok[i] for i in f)]
    rng=np.random.default_rng(3);fr=lambda P:sum(np.sin(P@rng.normal(0,1,3)*k+rng.uniform(0,6))/k for k in(2,3,4,6,8,11) for _ in(0,1))
    off=.075+.030*fr(V)+.05*np.exp(-((V[:,1]-J['sp2'][1])/1.2)**2)
    GV=V+nb*np.clip(off,.035,.3)[:,None]
    # smooth so that the cloth bridges the hollows
    adj=[set() for _ in V]
    for f in gf:
        for k in range(len(f)):adj[f[k]].add(f[(k+1)%len(f)]);adj[f[(k+1)%len(f)]].add(f[k])
    us=[i for i in range(len(V)) if adj[i]]
    for _ in range(6):
        N2=GV.copy()
        for i in us:N2[i]=GV[i]*.5+GV[list(adj[i])].mean(0)*.5
        d=((N2-V)*nb).sum(1);N2+=nb*np.clip(.05-d,0,None)[:,None];GV=N2
    v2,f2,u2=compact(GV,gf);go=mesh('g',v2,f2);
    import bmesh
    for q in bpy.context.selected_objects:q.select_set(False)
    go.select_set(True);bpy.context.view_layer.objects.active=go;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(island_margin=.01);bpy.ops.object.mode_set(mode='OBJECT')
    gm=bpy.data.materials.new('g');gm.use_nodes=True;nt=gm.node_tree;b2=nt.nodes['Principled BSDF'];geo=N(nt,'ShaderNodeTexCoord').outputs['Object']
    ns=lambda sc,d=6,r=.6,di=0.:N(nt,'ShaderNodeTexNoise',i={'Vector':geo,'Scale':sc,'Detail':d,'Roughness':r,'Distortion':di}).outputs['Fac']
    ao=N(nt,'ShaderNodeAmbientOcclusion',samples=12,i={'Distance':.03}).outputs['AO']
    c=mix(nt,ramp(nt,ns(7,8,.7),.35,.7),(.33,.36,.32),(.20,.20,.16));c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ns(11,8,.7,1.),.52,.64),.8),c,(.085,.055,.035));c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ns(5,8,.75,.5),.57,.66),.85),c,(.055,.018,.014))
    c=mix(nt,ramp(nt,ao,.95,.3),c,(.04,.035,.03))
    mp=N(nt,'ShaderNodeMapping',i={'Vector':geo});mp.inputs['Scale'].default_value=(1.8,1.8,.35);w=N(nt,'ShaderNodeTexNoise',i={'Vector':mp.outputs[0],'Scale':14.,'Detail':5.,'Roughness':.5,'Distortion':1.2}).outputs['Fac']
    H=math_(nt,'ADD',math_(nt,'MULTIPLY',w,5.),math_(nt,'MULTIPLY',ns(500,2),.12));bp=N(nt,'ShaderNodeBump',i={'Height':H,'Strength':.9,'Distance':.0035});nt.links.new(bp.outputs[0],b2.inputs['Normal'])
    c=mix(nt,ramp(nt,w,.55,.38),c,(.05,.048,.04))
    go.data.materials.append(gm);GEO=os.environ.get('GEO')
    if not GEO:GN=bake(go,'NORMAL',1024,spp=6);emit(gm,c);GC=bake(go,'EMIT',1024,spp=16)
    guv=np.empty(len(go.data.loops)*2,np.float32);go.data.uv_layers.active.data.foreach_get('uv',guv);guv=guv.reshape(-1,2)
    if not GEO:save(srgb(GC),OUT+'g_c.webp',84);save(np.dstack([GN[...,0],GN[...,1],np.full((1024,1024),.62)]),OUT+'g_n.webp',84)
    # geometry
    j1=V+(jawmove(V,1.)-V)*JW[:,None];mor=scream(V,1.)-j1
    bf=[f for f,g in zip(F,G) if g=='body'];bt=[t for t,g in zip(FT,G) if g=='body']
    from mathutils.bvhtree import BVHTree
    tree=BVHTree.FromPolygons([tuple(p) for p in V],[tuple(f) for f in bf]);ins=np.zeros((len(V),4))
    for i in BODY:
        p=V[i]
        if abs(p[0])<.55 and abs(p[1]-MO[1])<.75 and EY[2]-1.4<p[2]<MO[2]+.1:
            n=0
            for d in((0,0,1),(.35,0,1),(-.35,0,1),(0,.3,1),(0,-.3,1)):
                h_=tree.ray_cast(tuple(p+nb[i]*.012+np.array(d)*.004),d,2.2)
                n+=h_[0] is not None
            ins[i,0]=1. if n>=5 else 0
    print('inside the mouth',int(ins[:,0].sum()))
    pack(V,nb,VT,bf,bt,W,mor,ins)
    gfuv=[];k=0
    for f in gf:gfuv.append(list(range(k,k+len(f))));k+=len(f)
    # raggedness: distance to the open edge
    ec={}
    for f in gf:
        for q in range(len(f)):e=tuple(sorted((f[q],f[(q+1)%len(f)])));ec[e]=ec.get(e,0)+1
    bd=np.array(sorted({i for e,n in ec.items() if n==1 for i in e}));D=cKDTree(V[bd]).query(V)[0]
    pack(GV,nrm(GV,gf),guv,gf,gfuv,W,None,np.c_[np.clip(D/.6,0,1),np.zeros((len(V),3))])
    # bits: eyes, tongue, teeth   colour attribute: x = kind (0 eye, .5 tongue, 1 tooth)
    P=[];Ff=[];Wb=[];K=[]
    def add(p,f,w,k,extra):
        b=sum(len(q) for q in P);P.append(p);Ff.extend([[i+b for i in q] for q in f]);Wb.append(w);K.append(np.c_[np.full(len(p),k),extra])
    for e,g in(('eyeL','helper-l-eye'),('eyeR','helper-r-eye')):
        v2,f2,u2=compact(V,[a for a,q in zip(F,G) if q==g]);w=np.zeros((len(v2),len(R)));w[:,R.index(e)]=1;c0=(v2.max(0)+v2.min(0))/2;add(v2,f2,w,0,(v2-c0)/(v2.max(0)-v2.min(0)).max()+.5)
    v2,f2,u2=compact(V,[a for a,q in zip(F,G) if q=='helper-tongue']);w=np.zeros((len(v2),len(R)));w[:,R.index('jaw')]=1;add(v2,f2,w,.5,np.zeros((len(v2),3)))
    tv,tf,tb=teeth(V);w=np.zeros((len(tv),len(R)));w[tb==0,R.index('head')]=1;w[tb==1,R.index('jaw')]=1;ti=np.tile(np.repeat([0,.05,.38,.72,1],5),len(tv)//25);add(tv,tf,w,1,np.c_[ti,ti*0,ti*0])
    P=np.concatenate(P);pack(P,nrm(P,Ff),np.zeros((1,2)),Ff,[[0]*len(f) for f in Ff],np.concatenate(Wb),None,np.concatenate(K))
    # hair roots on the scalp
    hv=[i for i in BODY if W[i,R.index('head')]>.9 and V[i,1]>EY[1]+.35 and (V[i,2]<EY[2]+.15 or V[i,1]>EY[1]+1.0)]
    hd=dict(root=[[float(round(x,4)) for x in np.r_[V[i],nb[i]]] for i in hv])
    meta=dict(bones=R,par=[-1 if PAR[b] is None else R.index(PAR[b]) for b in R],j=[[float(round(x,4)) for x in J[b]] for b in R],t=[[float(round(x,4)) for x in J[b+'_t']] for b in R],hair=hd,mouth=MO.round(3).tolist(),parts=[])
    blob=b''
    def put(a):
        global blob
        while len(blob)%4:blob+=b'\0'
        o=len(blob);blob+=a.tobytes();return o
    sc=11./32767
    for p in parts:
        meta['parts'].append(dict(nv=len(p['p']),ni=len(p['i']),p=put((p['p']/sc).round().astype(np.int16)),m=put((p['m']/sc).round().astype(np.int16)),n=put((p['n']*127).round().astype(np.int8)),uv=put((np.clip(p['uv'],0,1)*65535).round().astype(np.uint16)),b=put(p['b'].astype(np.uint8)),w=put(p['w'].astype(np.uint8)),c=put((np.clip(p['c'],0,1)*255).round().astype(np.uint8)),i=put(p['i'].astype(np.uint16))))
    js=json.dumps(meta,separators=(',',':')).encode();js+=b' '*((4-len(js)%4)%4)
    open(OUT+'c.bin','wb').write(np.uint32([len(js)]).tobytes()+js+blob);print('verts',[len(p['p']) for p in parts],'tris',[len(p['i'])//3 for p in parts],'hair',len(hv))
