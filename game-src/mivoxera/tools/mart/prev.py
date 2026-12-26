import bpy,sys,numpy as np,math
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def mesh(name,V,F,smooth=True,uv=None,scale=.1):
    m=bpy.data.meshes.new(name);m.from_pydata([(p[0]*scale,-p[2]*scale,p[1]*scale) for p in V],[],[list(map(int,f)) for f in F]);m.update()
    if smooth:m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    if uv is not None:
        l=m.uv_layers.new(name='uv');l.data.foreach_set('uv',np.asarray(uv,np.float32).ravel())
    o=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(o);return o
def compact(V,F):
    u=np.unique(np.concatenate([np.array(f) for f in F]));mp=-np.ones(len(V),int);mp[u]=np.arange(len(u));return V[u],[[mp[i] for i in f] for f in F],u
def mat(name,col,rough=.5,spec=.5,emit=None,sss=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough
    if emit:b.inputs['Emission Color'].default_value=(*emit,1);b.inputs['Emission Strength'].default_value=1
    if sss:b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.01,.004,.002)
    return m
def cam(loc,look,fov=35):
    from mathutils import Vector
    c=bpy.data.cameras.new('c');c.angle=math.radians(fov);o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o;return o
def light(loc,look,e,size=.5,col=(1,1,1)):
    from mathutils import Vector
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=size;l.color=col;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def render(path,w,h,spp=24):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=spp;s.cycles.use_denoising=True;s.render.resolution_x=w;s.render.resolution_y=h;s.render.filepath=path;s.render.image_settings.file_format='JPEG';s.view_settings.view_transform='Standard'
    if not s.world:s.world=bpy.data.worlds.new('w')
    s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.02,.02,.025,1)
    bpy.ops.render.render(write_still=True)
