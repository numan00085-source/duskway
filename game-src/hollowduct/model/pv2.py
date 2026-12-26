from skin import *
import sys
clear();A=float(sys.argv[1]);X=scream(V,A);o,u=bodymesh(X);m,*_=skinmat();o.data.materials.append(m);o.modifiers.new('s','SUBSURF').render_levels=1
v2,f2,_=compact(X,[a for a,q in zip(F,G) if q=='helper-tongue']);oo=mesh('to',v2,f2);oo.data.materials.append(mat('t',(.10,.02,.02),.2))
tv,tf,tb=teeth(V);tv[tb==1]=jawmove(tv[tb==1],A);oo=mesh('tt',tv,tf);oo.data.materials.append(mat('t',(.42,.33,.17),.25))
for ee in('eyeL','eyeR'):
    v2,f2,_=compact(X,[a for a,q in zip(F,G) if q=='helper-'+('l' if ee=='eyeL' else 'r')+'-eye']);oo=mesh(ee,v2,f2);oo.data.materials.append(mat('e',(.45,.43,.36),.06))
    c=v2.mean(0);
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.0026,location=(c[0]*.1,-(v2[:,2].max()-.02)*.1,c[1]*.1));bpy.context.object.data.materials.append(mat('p',(0,0,0),.05))
hy=J['head'][1]*.1
light((.35,-1,hy+.55),(0,0,hy),9,.15,(1,.97,.85));light((-1,.3,hy+.2),(0,0,hy),5,.3,(.6,.8,1))
cam((.12,-.62,hy+.06),(0,-.05,hy+.0),30);render(sys.argv[2],600,700,24)
if len(sys.argv)>3:
    bpy.data.objects.remove(bpy.context.scene.camera);light((1,-3,2),(0,0,0),120);cam((1.6,-3.4,.9),(0,0,.05),32);render(sys.argv[3],520,700,16)
