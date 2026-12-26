from creature import *
from prev import *
import bpy
def N(nt,t,**k):
    n=nt.nodes.new(t)
    for a,v in k.items():
        if a=='i':
            for q,w in v.items():
                if isinstance(w,bpy.types.NodeSocket):nt.links.new(w,n.inputs[q])
                else:n.inputs[q].default_value=w
        else:setattr(n,a,v)
    return n
def math_(nt,op,a,b=0,c=None,clamp=False):
    n=nt.nodes.new('ShaderNodeMath');n.operation=op;n.use_clamp=clamp
    for k,v in enumerate((a,b,c)):
        if v is None:continue
        if isinstance(v,bpy.types.NodeSocket):nt.links.new(v,n.inputs[k])
        else:n.inputs[k].default_value=v
    return n.outputs[0]
def mix(nt,f,a,b,mode='MIX'):
    n=nt.nodes.new('ShaderNodeMix');n.data_type='RGBA';n.blend_type=mode
    for k,v in((0,f),(6,a),(7,b)):
        if isinstance(v,bpy.types.NodeSocket):nt.links.new(v,n.inputs[k])
        else:n.inputs[k].default_value=(*v,1) if hasattr(v,'__len__') else v
    return n.outputs[2]
def ramp(nt,f,a,b):
    n=nt.nodes.new('ShaderNodeMapRange');n.interpolation_type='SMOOTHSTEP';nt.links.new(f,n.inputs[0]);n.inputs[1].default_value=a;n.inputs[2].default_value=b;return n.outputs[0]
def skinmat():
    """returns material and the sockets (colour, rough, normal)"""
    m=bpy.data.materials.new('skin');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF']
    geo=N(nt,'ShaderNodeTexCoord').outputs['Object']
    att=N(nt,'ShaderNodeAttribute',attribute_name='mk');sep=N(nt,'ShaderNodeSeparateColor',i={0:att.outputs['Color']});eye,mo,ext=sep.outputs[0],sep.outputs[1],sep.outputs[2];nail=att.outputs['Alpha']
    def noise(sc,det=6,ro=.6,dist=0):return N(nt,'ShaderNodeTexNoise',i={'Vector':geo,'Scale':sc,'Detail':det,'Roughness':ro,'Distortion':dist}).outputs['Fac']
    def vor(sc,feat='DISTANCE_TO_EDGE',warp=.02,ws=20):
        wn=N(nt,'ShaderNodeTexNoise',i={'Vector':geo,'Scale':ws,'Detail':4.});vm=N(nt,'ShaderNodeVectorMath',operation='MULTIPLY_ADD');nt.links.new(wn.outputs['Color'],vm.inputs[0]);vm.inputs[1].default_value=(warp,)*3;nt.links.new(geo,vm.inputs[2])
        return N(nt,'ShaderNodeTexVoronoi',feature=feat,i={'Vector':vm.outputs[0],'Scale':sc}).outputs['Distance']
    ao=N(nt,'ShaderNodeAmbientOcclusion',samples=12,i={'Distance':.03}).outputs['AO'];ao2=N(nt,'ShaderNodeAmbientOcclusion',samples=12,i={'Distance':.008}).outputs['AO']
    n1=noise(9,8,.65);n2=noise(38,8,.65);n3=noise(160,6,.6)
    c=mix(nt,ramp(nt,n1,.35,.68),(.50,.485,.44),(.36,.39,.36))
    c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,n2,.50,.72),.55),c,(.33,.22,.22)) # livid patches
    c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,noise(16,5,.7,1.5),.56,.70),.6),c,(.20,.17,.20))
    vm=ramp(nt,noise(14,3),.46,.62)
    v1=math_(nt,'MULTIPLY',ramp(nt,vor(17,warp=.045,ws=16),.030,.0),vm);v2=math_(nt,'MULTIPLY',ramp(nt,vor(52,warp=.02,ws=40),.05,.0),vm)
    c=mix(nt,math_(nt,'MULTIPLY',v1,.62),c,(.10,.13,.17));c=mix(nt,math_(nt,'MULTIPLY',v2,.38),c,(.16,.12,.16))
    ey=math_(nt,'MULTIPLY',eye,math_(nt,'ADD',.55,math_(nt,'MULTIPLY',n2,.75)),clamp=True)
    c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ey,.05,1.0),.95),c,(.045,.025,.03))
    mm=math_(nt,'MULTIPLY',mo,math_(nt,'ADD',.35,math_(nt,'MULTIPLY',n2,1.2)),clamp=True)
    c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,mm,.22,.85),.9),c,(.075,.022,.020))
    ex=math_(nt,'MULTIPLY',ext,math_(nt,'ADD',.25,math_(nt,'MULTIPLY',n2,1.3)),clamp=True)
    c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,ex,.2,.95),.88),c,(.055,.045,.040))
    c=mix(nt,nail,c,(.05,.035,.025))
    gr=math_(nt,'MULTIPLY',ramp(nt,noise(26,9,.75),.50,.66),.55)
    c=mix(nt,gr,c,(.13,.10,.075)) # dirt
    c=mix(nt,ramp(nt,ao,.95,.25),c,(.05,.032,.030));c=mix(nt,ramp(nt,ao2,.9,.3),c,(.03,.02,.02))
    c=mix(nt,math_(nt,'MULTIPLY',ramp(nt,n3,.62,.75),.35),c,(.12,.07,.06)) # spots
    ro=math_(nt,'ADD',math_(nt,'MULTIPLY',n2,.38),.24);ro=math_(nt,'ADD',ro,math_(nt,'MULTIPLY',gr,.45),clamp=True);ro=math_(nt,'SUBTRACT',ro,math_(nt,'MULTIPLY',mm,.25),clamp=True);ro=math_(nt,'SUBTRACT',ro,math_(nt,'MULTIPLY',ey,.18),clamp=True)
    # relief: folds, veins, pores
    wr=N(nt,'ShaderNodeTexNoise',i={'Scale':60.,'Detail':7.,'Roughness':.6,'Distortion':.8});mp=N(nt,'ShaderNodeMapping',i={'Vector':geo});mp.inputs['Scale'].default_value=(.35,.35,1.6);nt.links.new(mp.outputs[0],wr.inputs['Vector'])
    fold=math_(nt,'ABSOLUTE',math_(nt,'SUBTRACT',wr.outputs['Fac'],.5))
    H=math_(nt,'MULTIPLY',ramp(nt,fold,0,.09),.6)
    H=math_(nt,'ADD',H,math_(nt,'MULTIPLY',v1,1.1));H=math_(nt,'ADD',H,math_(nt,'MULTIPLY',v2,.35))
    H=math_(nt,'ADD',H,math_(nt,'MULTIPLY',vor(420,warp=.004,ws=200),.8));H=math_(nt,'ADD',H,math_(nt,'MULTIPLY',n2,2.2));H=math_(nt,'ADD',H,math_(nt,'MULTIPLY',n3,.7))
    bp=N(nt,'ShaderNodeBump',i={'Height':H,'Strength':.62,'Distance':.0011})
    nt.links.new(c,b.inputs['Base Color']);nt.links.new(ro,b.inputs['Roughness']);nt.links.new(bp.outputs[0],b.inputs['Normal']);b.inputs['Subsurface Weight'].default_value=.12;b.inputs['Subsurface Radius'].default_value=(.008,.003,.002)
    return m,c,ro,b,nt
def bodymesh(X):
    fi=[k for k,g in enumerate(G) if g=='body'];f=[F[k] for k in fi];uv=np.concatenate([VT[FT[k]] for k in fi])
    v,ff,u=compact(X,f);o=mesh('b',v,ff,uv=uv);a=o.data.color_attributes.new('mk','FLOAT_COLOR','POINT');a.data.foreach_set('color',masks()[u].astype(np.float32).ravel());return o,u
