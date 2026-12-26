from greeter import *
from prev import *
clear();v,f,u=compact(V,[a for a,g in zip(F,G) if g=='body']);o=mesh('b',v,f);o.data.materials.append(mat('s',(.42,.30,.25),.5,sss=.1))
for g in('helper-l-eye','helper-r-eye'):
    v2,f2,_=compact(V,[a for a,q in zip(F,G) if q==g]);e=mesh(g,v2,f2);e.data.materials.append(mat('e',(.8,.78,.72),.1))
tv,tf,tb=teeth(V);t=mesh('t',tv,tf);t.data.materials.append(mat('t',(.62,.55,.40),.2))
y0,y1=V[BODY,1].min()*.1,V[BODY,1].max()*.1;print('height',y1-y0);H=EY*.1
light((1.2,-2.2,H[1]+.8),(0,0,H[1]),60,.6);light((-2,-1.5,H[1]-.5),(0,0,H[1]-.4),25,.6,(.6,.8,1));light((0,-4,2),(0,0,(y0+y1)/2),120,2)
cam((.12,-H[2]-.62,H[1]-.02),(0,-H[2]+.1,H[1]-.03),30);render('/tmp/g1.jpg',640,760,24)
cam((1.6,-5.2,(y0+y1)/2),(0,0,(y0+y1)/2),34);render('/tmp/g2.jpg',480,900,16)
