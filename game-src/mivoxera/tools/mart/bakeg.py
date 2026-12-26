from skin import *
from bakelib import *
import json,sys,os
OUT='/home/claude/store/pub/'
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
    os.makedirs(OUT,exist_ok=True)
    S=2048
    if not os.environ.get('GEO') and not os.environ.get('PV'):
     N_=bake(o,'NORMAL',S,spp=6);emit(m,c);C=bake(o,'EMIT',S,spp=24);cr=nt.nodes.new('ShaderNodeCombineColor');[nt.links.new(ro,cr.inputs[k]) for k in range(3)];emit(m,cr.outputs[0]);Ro=bake(o,'EMIT',S,spp=2)
     save(srgb(C),OUT+'c_c.webp',86);save(np.dstack([N_[...,0],N_[...,1],Ro[...,0]]),OUT+'c_n.webp',88)

    # clothes: shirt, trousers, shoes and an apron in one mesh; rg = which cloth
    nb=nrm(V,[f for f,g in zip(F,G) if g=='body']);tt=lambda a_,b_,s:(lambda a:((V-J[a_+s])@a)/(a@a))(J[b_+s]-J[a_+s])
    keep=jh('chest','sp3','sp2','sp1','root');rgv=np.zeros(len(V))
    for s in'LR':
        keep=keep+jh('clav'+s)+jh('arm'+s)+jh('fore'+s)*(tt('fore','hand',s)<.10)+jh('thigh'+s)+jh('shin'+s)+jh('foot'+s)+jh('toe'+s)
    top=J['neck1'][1]+.32;keep=keep+jh('neck1')*(V[:,1]<top)
    waist=J['sp1'][1]+.10
    legs=jh('thighL','thighR','shinL','shinR','footL','footR','toeL','toeR','root')>.5
    rgv=np.where((V[:,1]<waist)&(jh('armL','armR','foreL','foreR')<.3),1,0);cuff=max(J['footL'][1],J['footR'][1])+.35;rgv=np.where((V[:,1]<cuff),2,rgv)
    ok=keep>.5;gf=[f for f,g in zip(F,G) if g=='body' and all(ok[i] for i in f)]
    rng=np.random.default_rng(3);fr=lambda P:sum(np.sin(P@rng.normal(0,1,3)*k+rng.uniform(0,6))/k for k in(2,3,4,6,8) for _ in(0,1))
    off=np.where(rgv==0,.085,np.where(rgv==1,.12,.075))+.022*fr(V);nk=(jh('neck1')>.35);off=np.where(nk,.05,off)
    for s in'LR':off=off+jh('shin'+s)*np.clip(tt('shin','foot',s),0,1)*.10*(rgv==1)+jh('thigh'+s)*.05
    GV=V+nb*np.clip(off,.035,.4)[:,None];adj=[set() for _ in V]
    for f in gf:
        for k in range(len(f)):adj[f[k]].add(f[(k+1)%len(f)]);adj[f[(k+1)%len(f)]].add(f[k])
    us=[i for i in range(len(V)) if adj[i]]
    for _ in range(7):
        N2=GV.copy()
        for i in us:N2[i]=GV[i]*.5+GV[list(adj[i])].mean(0)*.5
        d=((N2-V)*nb).sum(1);N2+=nb*np.clip(.05-d,0,None)[:,None];GV=N2
    from mathutils.bvhtree import BVHTree
    tb=BVHTree.FromPolygons([tuple(p) for p in GV],[tuple(f) for f in gf])
    # apron
    nx,ny=17,34;yt=J['chest'][1]+1.05;yb=J['shinL'][1]-.9;AP=[];AW=[]
    from scipy.spatial import cKDTree as KD;kt=KD(V[us]);usn=np.array(us)
    zf=None
    for a in range(ny):
        v=a/(ny-1);y=yt+(yb-yt)*v
        wd=(.66 if y>waist+.25 else np.interp(y,[yb,waist-.2,waist+.25],[1.5,1.25,.66]))
        for c in range(nx):
            x=(c/(nx-1)*2-1)*wd;hit=tb.ray_cast((x,y,6.),(0,0,-1.));z=hit[0][2] if hit[0] is not None else None
            if z is None or (y<J['thighL'][1]):
                base=np.interp(abs(x),[0,.5,1.1],[.55,.52,.30]);z0=max((AP[(a-1)*nx+c][2]-.055) if a else 0,z if z is not None else -9);z=max(z0,base-.3*0)
                if hit[0] is not None:z=max(z,hit[0][2]+.0)
            elif a:z=max(z,AP[(a-1)*nx+c][2]-.09)
            AP.append([x,y,z+.075+.02*np.sin(x*9+v*4)*v+.03*v]);w=np.zeros(len(R))
            if y<J['thighL'][1]:
                l=np.clip(x/1.1*.5+.5,0,1);q=np.clip((J['thighL'][1]-y)/2.,0,.72);w[R.index('root')]=1-q;w[R.index('thighL')]=q*l;w[R.index('thighR')]=q*(1-l)
            else:w=W[usn[kt.query([x,y,z])[1]]].copy()
            AW.append(w)
    AP=np.array(AP);AW=np.array(AW)
    for _ in range(3):
        g_=AP.reshape(ny,nx,3).copy();q=g_.copy();q[1:-1,1:-1,2]=(g_[1:-1,1:-1,2]*2+g_[:-2,1:-1,2]+g_[2:,1:-1,2]+g_[1:-1,:-2,2]+g_[1:-1,2:,2])/6;AP=np.maximum(q,g_-.02).reshape(-1,3)
    AF=[[a*nx+c,(a+1)*nx+c,(a+1)*nx+c+1,a*nx+c+1] for a in range(ny-1) for c in range(nx-1)]
    # straps over the shoulders and a bow tie
    XV=[];XF=[];XW=[];XR=[]
    def tube(pts,wd,th,rg,wb):
        b0=sum(len(q) for q in XV);p=np.array(pts,float);o=[];n=len(p)
        for k in range(n):
            t=unit(p[min(k+1,n-1)]-p[max(k-1,0)]);s_=unit(np.cross([0,0,1] if abs(t[2])<.8 else [0,1,0],t));u=np.cross(t,s_)
            for m,(e,f_) in enumerate(((-1,-1),(1,-1),(1,1),(-1,1))):o.append(p[k]+s_*e*wd+u*f_*th)
        XV.append(np.array(o));w=np.array([W[usn[kt.query(q)[1]]] if wb is None else np.eye(len(R))[R.index(wb)] for q in o]);XW.append(w);XR.append(np.full(len(o),rg))
        for k in range(n-1):
            for m in range(4):XF.append([b0+k*4+m,b0+k*4+(m+1)%4,b0+(k+1)*4+(m+1)%4,b0+(k+1)*4+m])
    for sx in(-1,1):
        pts=[]
        for q in np.linspace(0,1,14):
            y=yt+np.sin(q*np.pi)*0;ang=q*np.pi;x=sx*(.56-.10*np.sin(ang));tz=np.cos(ang)
            if q<.5:hit=tb.ray_cast((x,yt+(J['neck1'][1]+.2-yt)*(q/.5)*.9,6.),(0,0,-1.))
            else:hit=tb.ray_cast((x,yt+(J['neck1'][1]+.2-yt)*((1-q)/.5)*.9,-6.),(0,0,1.))
            if hit[0] is None:hit=tb.find_nearest((x,J['neck1'][1]+.1,0))
            pts.append(np.array(hit[0])+np.array(hit[1])*(.05 if np.array(hit[1])[1]>-.2 else -.05))
        tube(pts,.10,.02,3,None)
    ny_=J['neck1'][1]+.10;hz=tb.ray_cast((0,ny_,6.),(0,0,-1.))[0];cz=(hz[2] if hz else .5)+.10
    for sx in(-1,1):tube([[sx*.05,ny_,cz],[sx*.16,ny_+.02,cz+.03],[sx*.30,ny_+.03,cz+.02],[sx*.36,ny_+.03,cz]],.13 if 1 else 0,.045,4,'chest')
    tube([[-.07,ny_,cz+.03],[.07,ny_,cz+.03]],.08,.06,4,'chest')
    XV=np.concatenate(XV);XW=np.concatenate(XW);XR=np.concatenate(XR)
    n0=len(V);n1=n0+len(AP);GA=np.concatenate([GV,AP,XV]);WA=np.concatenate([W,AW,XW]);RG=np.concatenate([rgv,np.full(len(AP),3.),XR]);GFA=gf+[[i+n0 for i in f] for f in AF]+[[i+n1 for i in f] for f in XF]
    v2,f2,u2=compact(GA,GFA);go=mesh('g',v2,f2);a=go.data.color_attributes.new('rg','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[(RG[u2]==0),(RG[u2]==1),(RG[u2]==3),(RG[u2]==4)].astype(np.float32).ravel())
    for q in bpy.context.selected_objects:q.select_set(False)
    go.select_set(True);bpy.context.view_layer.objects.active=go;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(island_margin=.006);bpy.ops.object.mode_set(mode='OBJECT')
    gm=bpy.data.materials.new('g');gm.use_nodes=True;nt=gm.node_tree;b2=nt.nodes['Principled BSDF'];geo=N(nt,'ShaderNodeTexCoord').outputs['Object']
    at=N(nt,'ShaderNodeAttribute',attribute_name='rg');se=N(nt,'ShaderNodeSeparateColor',i={0:at.outputs['Color']});Rs,Rt,Ra,Rb=se.outputs[0],se.outputs[1],se.outputs[2],at.outputs['Alpha']
    ns=lambda sc,d=6,r=.6,di=0.:N(nt,'ShaderNodeTexNoise',i={'Vector':geo,'Scale':sc,'Detail':d,'Roughness':r,'Distortion':di}).outputs['Fac']
    ao=N(nt,'ShaderNodeAmbientOcclusion',samples=12,i={'Distance':.04}).outputs['AO'];sx_=N(nt,'ShaderNodeSeparateXYZ',i={0:geo})
    st=math_(nt,'SINE',math_(nt,'MULTIPLY',sx_.outputs[0],420.));c=mix(nt,Rs,(.022,.020,.020),(.56,.55,.50));c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,st,.55,.85),math_(nt,'MULTIPLY',Rs,.55)),c,(.16,.20,.26))
    c=mix(nt,Rt,c,(.040,.042,.050));c=mix(nt,Ra,c,(.045,.115,.085));c=mix(nt,Rb,c,(.30,.020,.018))
    c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ns(6,8,.7),.40,.72),.55),c,mix(nt,.62,c,(.05,.04,.03)));c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ns(13,8,.72,1.),.56,.66),.55),c,(.075,.045,.028));c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ns(4.2,8,.75,.6),.62,.68),.8),c,(.045,.012,.010))
    c=mix(nt,ramp(nt,ao,.92,.25),c,(.018,.016,.016))
    mp=N(nt,'ShaderNodeMapping',i={'Vector':geo});mp.inputs['Scale'].default_value=(1.6,1.6,.5);w=N(nt,'ShaderNodeTexNoise',i={'Vector':mp.outputs[0],'Scale':12.,'Detail':5.,'Roughness':.5,'Distortion':1.4}).outputs['Fac']
    H=math_(nt,'ADD',math_(nt,'MULTIPLY',w,5.),math_(nt,'MULTIPLY',ns(500,2),.10));bp=N(nt,'ShaderNodeBump',i={'Height':H,'Strength':.8,'Distance':.0038});nt.links.new(bp.outputs[0],b2.inputs['Normal']);nt.links.new(c,b2.inputs['Base Color']);b2.inputs['Roughness'].default_value=.75
    go.data.materials.append(gm);GEO=os.environ.get('GEO')
    if os.environ.get('PV'):
        for g in('helper-l-eye','helper-r-eye'):v3,f3,_=compact(V,[a for a,q in zip(F,G) if q==g]);e=mesh(g,v3,f3);e.data.materials.append(mat('e',(.7,.66,.5),.1))
        tv,tf,_=teeth(V);t=mesh('t',tv,tf);t.data.materials.append(mat('t',(.55,.47,.30),.2));EH=EY*.1;yb_,yt_=V[BODY,1].min()*.1,V[BODY,1].max()*.1
        light((1.2,-2.2,EH[1]+.8),(0,0,EH[1]),50,.6);light((-2,-1.5,EH[1]-.5),(0,0,EH[1]-.4),20,.6,(.6,.8,1));light((0,-4,2),(0,0,(yb_+yt_)/2),110,2)
        cam((.2,-EH[2]-.72,EH[1]-.04),(0,-EH[2]+.1,EH[1]-.05),30);render('/tmp/g1.jpg',640,760,24);cam((1.6,-4.6,(yb_+yt_)/2),(0,0,(yb_+yt_)/2),34);render('/tmp/g2.jpg',480,900,20);sys.exit()
    if not GEO:GN=bake(go,'NORMAL',1024,spp=6);emit(gm,c);GC=bake(go,'EMIT',1024,spp=16)
    guv=np.empty(len(go.data.loops)*2,np.float32);go.data.uv_layers.active.data.foreach_get('uv',guv);guv=guv.reshape(-1,2)
    if not GEO:save(srgb(GC),OUT+'g_c.webp',86);save(np.dstack([GN[...,0],GN[...,1],np.full((1024,1024),.72)]),OUT+'g_n.webp',84)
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
    for f in GFA:gfuv.append(list(range(k,k+len(f))));k+=len(f)
    pack(GA,nrm(GA,GFA),guv,GFA,gfuv,WA,None,np.c_[RG/4,np.zeros((len(GA),3))])
    # bits: eyes, tongue, teeth   colour attribute: x = kind (0 eye, .5 tongue, 1 tooth)
    P=[];Ff=[];Wb=[];K=[]
    def add(p,f,w,k,extra):
        b=sum(len(q) for q in P);P.append(p);Ff.extend([[i+b for i in q] for q in f]);Wb.append(w);K.append(np.c_[np.full(len(p),k),extra])
    for e,g in(('eyeL','helper-l-eye'),('eyeR','helper-r-eye')):
        v2,f2,u2=compact(V,[a for a,q in zip(F,G) if q==g]);w=np.zeros((len(v2),len(R)));w[:,R.index(e)]=1;c0=(v2.max(0)+v2.min(0))/2;add(v2,f2,w,0,(v2-c0)/(v2.max(0)-v2.min(0)).max()+.5)
    v2,f2,u2=compact(V,[a for a,q in zip(F,G) if q=='helper-tongue']);w=np.zeros((len(v2),len(R)));w[:,R.index('jaw')]=1;add(v2,f2,w,.5,np.zeros((len(v2),3)))
    tv,tf,tj=teeth(V);w=np.zeros((len(tv),len(R)));w[tj==0,R.index('head')]=1;w[tj==1,R.index('jaw')]=1;ti=np.tile(np.repeat([0,.15,.55,.88,1],8),len(tv)//40);add(tv,tf,w,1,np.c_[ti,ti*0,ti*0])
    tz=tb.ray_cast((.42,yt+.02,6.),(0,0,-1.))[0];tz=(tz[2] if tz else .6)+.05
    tgv=np.array([[.16,yt+.16,tz+.04],[.16,yt-.12,tz+.04],[.64,yt-.12,tz],[.64,yt+.16,tz]]);w=np.zeros((4,len(R)));w[:,R.index('chest')]=1;add(tgv,[[0,1,2,3]],w,.75,np.array([[0,0,0],[0,1,0],[1,1,0],[1,0,0]],float))
    P=np.concatenate(P);pack(P,nrm(P,Ff),np.zeros((1,2)),Ff,[[0]*len(f) for f in Ff],np.concatenate(Wb),None,np.concatenate(K))
    hd=dict(root=[])
    meta=dict(bones=R,par=[-1 if PAR[b] is None else R.index(PAR[b]) for b in R],j=[[float(round(x,4)) for x in J[b]] for b in R],t=[[float(round(x,4)) for x in J[b+'_t']] for b in R],hair=hd,mouth=MO.round(3).tolist(),parts=[])
    blob=b''
    def put(a):
        global blob
        while len(blob)%4:blob+=b'\0'
        o=len(blob);blob+=a.tobytes();return o
    sc=15./32767
    for p in parts:
        meta['parts'].append(dict(nv=len(p['p']),ni=len(p['i']),p=put((p['p']/sc).round().astype(np.int16)),m=put((p['m']/sc).round().astype(np.int16)),n=put((p['n']*127).round().astype(np.int8)),uv=put((np.clip(p['uv'],0,1)*65535).round().astype(np.uint16)),b=put(p['b'].astype(np.uint8)),w=put(p['w'].astype(np.uint8)),c=put((np.clip(p['c'],0,1)*255).round().astype(np.uint8)),i=put(p['i'].astype(np.uint16))))
    js=json.dumps(meta,separators=(',',':')).encode();js+=b' '*((4-len(js)%4)%4)
    open(OUT+'c.bin','wb').write(np.uint32([len(js)]).tobytes()+js+blob);print('verts',[len(p['p']) for p in parts],'tris',[len(p['i'])//3 for p in parts],'hair',len(hv))
