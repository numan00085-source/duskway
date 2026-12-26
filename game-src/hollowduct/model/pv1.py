from creature import *
from prev import *
import sys
clear();m=mat('s',(.42,.40,.37),.45)
f=[a for a,g in zip(F,G) if g=='body']
A=float(sys.argv[1]) if len(sys.argv)>1 else 0
X=scream(V,A)
v,ff,u=compact(X,f);o=mesh('b',v,ff);o.data.materials.append(m);o.modifiers.new('s','SUBSURF').render_levels=1
hy=J['head'][1]*.1
e=mat('e',(.55,.52,.45),.08)
tv,tf,tb=teeth(V);tv[tb==1]=jawmove(tv[tb==1],A);oo=mesh('tt',tv,tf);oo.data.materials.append(mat('t',(.62,.52,.33),.25))
for ee in('eyeL','eyeR'):
    import bpy;bpy.ops.mesh.primitive_uv_sphere_add(radius=.0035,location=(J[ee][0]*.1,-(J[ee][2]+.02+.0)*.1-.0,J[ee][1]*.1))
for g in('helper-l-eye','helper-r-eye','helper-tongue'):
    v2,f2,_=compact(X,[a for a,q in zip(F,G) if q==g]);oo=mesh(g,v2,f2);oo.data.materials.append(e if 'eye' in g else mat('t',(.25,.08,.07),.3))
light((1,-2,2.2),(0,0,hy),60);light((-2,-.5,.5),(0,0,0),20,col=(.6,.8,1));light((0,2,1),(0,0,0),40)
import sys
cam((.25,-1.1,hy+.05),(0,0,hy+.02),28);render('/home/claude/horror/shots/c1.jpg',640,640,16)
bpy.data.objects.remove(bpy.context.scene.camera);cam((1.2,-4.5,.6),(0,0,0),30);render('/home/claude/horror/shots/c2.jpg',560,760,12)
