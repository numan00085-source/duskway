from shape import *
import shape
from prev import *
from skin import N,math_,mix,ramp
from bakelib import *
import json,bpy
OUT='/home/claude/horror/game/public/'
V=V0.copy()
for n,w in[('macrodetails/caucasian-male-young',1),('macrodetails/universal-male-young-averagemuscle-averageweight',.8),('macrodetails/universal-male-young-maxmuscle-averageweight',.2)]:tgt(V,n,w)
J=joints(V)
if __name__=='__main__':
    from bakec import nrm
    clear();parts=[];s='L';B=['armL','foreL','handL']+[f'f{i}{j}L' for i in range(1,6) for j in range(1,4)];ki=[R.index(b) for b in B];Wm=W[:,ki]+0
    a=J['handL']-J['foreL'];L=np.linalg.norm(a);t=(V-J['foreL'])@a/L/L;hand=W[:,[R.index(b) for b in B[2:]]].sum(1);inarm=Wm.sum(1)>.6
    bf=[f for f,g in zip(F,G) if g=='body'];nb=nrm(V,bf)
    def part(P,fs,col_fn,bump,size,name,ro):
        v2,f2,u2=compact(P,fs);o=mesh(name,v2,f2);[q.select_set(False) for q in bpy.context.selected_objects];o.select_set(True);bpy.context.view_layer.objects.active=o
        bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(island_margin=.008);bpy.ops.object.mode_set(mode='OBJECT')
        mk=o.data.color_attributes.new('mk','FLOAT_COLOR','POINT');mk.data.foreach_set('color',MK[u2].astype(np.float32).ravel())
        m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];geo=N(nt,'ShaderNodeTexCoord').outputs['Object'];ns=lambda sc,d=6,r=.6,di=0.:N(nt,'ShaderNodeTexNoise',i={'Vector':geo,'Scale':sc,'Detail':d,'Roughness':r,'Distortion':di}).outputs['Fac']
        at=N(nt,'ShaderNodeAttribute',attribute_name='mk');sp=N(nt,'ShaderNodeSeparateColor',i={0:at.outputs['Color']})
        c,H,str_,dist=col_fn(nt,geo,ns,sp.outputs);bp=N(nt,'ShaderNodeBump',i={'Height':H,'Strength':str_,'Distance':dist});nt.links.new(bp.outputs[0],b.inputs['Normal']);o.data.materials.append(m)
        NM=bake(o,'NORMAL',size,spp=6);emit(m,c);C=bake(o,'EMIT',size,spp=20);save(srgb(C),OUT+name+'_c.webp',88);save(np.dstack([NM[...,0],NM[...,1],np.full((size,size),ro)]),OUT+name+'_n.webp',86)
        uv=np.empty(len(o.data.loops)*2,np.float32);o.data.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2);fuv=[];k=0
        for f in fs:fuv.append(list(range(k,k+len(f))));k+=len(f)
        return uv,fuv
    # masks: knuckles, nails
    kn=np.zeros(len(V));na=np.zeros(len(V));
    for i in range(1,6):
        for j in(1,2,3):d=np.linalg.norm(V-J[f'f{i}{j}L'],axis=1);kn=np.maximum(kn,np.exp(-(d/.11)**2))
        b=f'f{i}3L';ax=J[b+'_t']-J[b];l=np.linalg.norm(ax);d=(V-J[b])@ax/l/l;na=np.maximum(na,W[:,R.index(b)]*sm(.30,.5,d))
    MK=np.c_[kn,na,np.zeros(len(V)),np.ones(len(V))]
    def skin(nt,geo,ns,m):
        ao=N(nt,'ShaderNodeAmbientOcclusion',samples=12,i={'Distance':.006}).outputs['AO'];n1=ns(30,6);n2=ns(140,6,.7)
        c=mix(nt,ramp(nt,n1,.35,.65),(.50,.315,.225),(.42,.235,.165));c=mix(nt,math_(nt,'MULTIPLY',m[0],.55),c,(.46,.20,.145));c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,n2,.55,.75),.25),c,(.34,.17,.12))
        c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ns(45,8,.7,.6),.50,.66),.62),c,(.085,.065,.05));c=mix(nt,ramp(nt,ao,.9,.35),c,(.10,.045,.032))
        vo=N(nt,'ShaderNodeTexVoronoi',feature='DISTANCE_TO_EDGE',i={'Vector':geo,'Scale':620.}).outputs['Distance'];fo=math_(nt,'ABSOLUTE',math_(nt,'SUBTRACT',ns(170,5,.6,.7),.5))
        H=math_(nt,'ADD',math_(nt,'MULTIPLY',vo,1.),math_(nt,'MULTIPLY',ramp(nt,fo,0,.1),.55));H=math_(nt,'ADD',H,math_(nt,'MULTIPLY',ns(60,4),1.6));return c,H,.5,.0006
    def cloth(nt,geo,ns,m):
        ao=N(nt,'ShaderNodeAmbientOcclusion',samples=12,i={'Distance':.02}).outputs['AO'];c=mix(nt,ramp(nt,ns(9,8,.7),.35,.7),(.030,.042,.052),(.050,.062,.068));c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ns(26,8,.75,.6),.50,.66),.6),c,(.11,.095,.075));c=mix(nt,ramp(nt,ao,.95,.4),c,(.010,.012,.014))
        w=ns(24,4,.5,1.4);H=math_(nt,'ADD',math_(nt,'MULTIPLY',w,6.),math_(nt,'MULTIPLY',N(nt,'ShaderNodeTexWave',wave_type='BANDS',bands_direction='DIAGONAL',i={'Vector':geo,'Scale':260.}).outputs['Fac'],.10));return c,H,.9,.003
    hs=[f for f in bf if all(hand[i]>.5 or (t[i]>.72 and inarm[i]) for i in f)];uv,fuv=part(V,hs,skin,None,1024,'h',.42);parts.append((V,nb,uv,hs,fuv))
    # sleeve
    ok=inarm&(t<.93)&((V-J['armL'])@(J['foreL']-J['armL'])>.55*0);rng=np.random.default_rng(6);fr=sum(np.sin(V@rng.normal(0,1,3)*k*1.6+rng.uniform(0,6))/k for k in(2,3,4,6,8) for _ in(0,1))
    cuff=sm(.80,.86,t);off=.115+.028*fr+.03*np.exp(-((t-.75)/.05)**2);off=np.where(t>.84,.085,off);SV=V+nb*np.clip(off,.05,.3)[:,None]
    ss=[f for f in bf if all(ok[i] for i in f)];adj={}
    for f in ss:
        for k in range(len(f)):adj.setdefault(f[k],set()).add(f[(k+1)%len(f)]);adj.setdefault(f[(k+1)%len(f)],set()).add(f[k])
    for _ in range(4):
        Q=SV.copy()
        for i in adj:Q[i]=SV[i]*.55+SV[list(adj[i])].mean(0)*.45
        d=((Q-V)*nb).sum(1);SV=Q+nb*np.clip(.055-d,0,None)[:,None]
    uv,fuv=part(SV,ss,cloth,None,512,'s',.85);parts.append((SV,nrm(SV,ss),uv,ss,fuv))
    meta=dict(bones=B,par=[-1,0,1]+sum([[2,3+i*3,4+i*3] for i in range(5)],[]),j=[J[b].round(4).tolist() for b in B],t=[J[b+'_t'].round(4).tolist() for b in B],parts=[]);blob=b''
    def put(a):
        global blob
        while len(blob)%4:blob+=b'\0'
        o=len(blob);blob+=a.tobytes();return o
    for P,Nn,uv,fs,fuv in parts:
        key={};pv=[];pt=[];ix=[]
        for f,q in zip(fs,fuv):
            r=[]
            for a,b in zip(f,q):
                k=(a,round(float(uv[b][0]),5),round(float(uv[b][1]),5))
                if k not in key:key[k]=len(pv);pv.append(a);pt.append(b)
                r.append(key[k])
            for k in range(1,len(r)-1):ix+=[r[0],r[k],r[k+1]]
        w=Wm[pv];o=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,o,1);ww/=np.maximum(ww.sum(1,keepdims=True),1e-6);q=np.floor(ww*255);q[:,0]+=255-q.sum(1)
        meta['parts'].append(dict(nv=len(pv),ni=len(ix),p=put(P[pv].astype(np.float32)),n=put((Nn[pv]*127).round().astype(np.int8)),uv=put((np.clip(uv[pt],0,1)*65535).round().astype(np.uint16)),b=put(o.astype(np.uint8)),w=put(q.astype(np.uint8)),i=put(np.array(ix,np.uint16))));print(len(pv),len(ix)//3)
    js=json.dumps(meta,separators=(',',':')).encode();js+=b' '*((4-len(js)%4)%4);open(OUT+'a.bin','wb').write(np.uint32([len(js)]).tobytes()+js+blob)
