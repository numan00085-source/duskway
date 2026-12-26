import bpy,numpy as np
def bake(o,kind,size,uv=None,spp=8,margin=12,name='b'):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=spp;s.cycles.use_denoising=False;s.render.bake.margin=margin
    im=bpy.data.images.new(name,size,size,float_buffer=True,is_data=True)
    for m in o.data.materials:
        nt=m.node_tree;n=nt.nodes.new('ShaderNodeTexImage');n.image=im;nt.nodes.active=n;n.select=True
    for q in bpy.context.selected_objects:q.select_set(False)
    o.select_set(True);bpy.context.view_layer.objects.active=o
    if kind=='NORMAL':bpy.ops.object.bake(type='NORMAL',normal_space='TANGENT')
    else:bpy.ops.object.bake(type='EMIT')
    a=np.empty(size*size*4,np.float32);im.pixels.foreach_get(a);return a.reshape(size,size,4)[::-1,:,:3].copy()
def emit(m,sock):
    nt=m.node_tree;e=nt.nodes.new('ShaderNodeEmission');out=[n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'][0]
    nt.links.new(sock,e.inputs[0]);nt.links.new(e.outputs[0],out.inputs[0])
def unemit(m,b):
    nt=m.node_tree;out=[n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'][0];nt.links.new(b.outputs[0],out.inputs[0])
def srgb(a):a=np.clip(a,0,1);return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)
def save(a,p,q=88):
    import cv2;cv2.imwrite(p,(np.clip(a,0,1)*255+.5).astype(np.uint8)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,q])
