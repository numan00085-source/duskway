# surfaces of the car's inside, drawn from noise: leather grain, soft plastic grain, woven cloth, jeans, carpet
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
from scipy.spatial import cKDTree
N=512;r=np.random.default_rng(7);O='public/t/'
def nm(h,k,name):
    gx=np.roll(h,-1,1)-np.roll(h,1,1);gy=np.roll(h,-1,0)-np.roll(h,1,0);n=np.stack([-gx*k,gy*k,np.ones_like(h)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True);Image.fromarray(np.uint8((n*.5+.5)*255+.5)).save(O+name+'.webp',quality=88)
def cells(m,jit=1.):
    g=int(m**.5);p=(np.stack(np.meshgrid(np.arange(g),np.arange(g)),-1).reshape(-1,2)+.5+(r.random((g*g,2))-.5)*jit)/g*N
    q=np.concatenate([p+[a*N,b*N] for a in(-1,0,1) for b in(-1,0,1)]);y,x=np.mgrid[0:N,0:N];d,i=cKDTree(q).query(np.stack([x,y],-1).reshape(-1,2)+.5,k=2);return d[:,0].reshape(N,N),d[:,1].reshape(N,N),(i[:,0]%(g*g)).reshape(N,N)
w=lambda s:gf(r.standard_normal((N,N)),s,mode='wrap')/gf(r.standard_normal((N,N)),s,mode='wrap').std()
a,b,i=cells(900);e=np.clip((b-a)/4.2,0,1);hh=r.random(900)[i];h=np.sqrt(e)*(.75+.35*hh)+.10*w(1.2)+.25*w(22);nm(gf(h,.7,mode='wrap'),1.5,'lea_n')
a,b,i=cells(3600,.9);h=np.clip((b-a)/2.2,0,1)**.7+.12*w(1.);nm(gf(h,.6,mode='wrap'),.85,'soft_n')
y,x=np.mgrid[0:N,0:N];P=8;u,v=x%P,y%P;c=((x//P+y//P)&1);h=np.where(c,np.sin(np.pi*(u+.5)/P)*(.7+.3*np.sin(np.pi*(v+.5)/P)),np.sin(np.pi*(v+.5)/P)*(.7+.3*np.sin(np.pi*(u+.5)/P)));h=h+.25*w(1.)+.2*w(9);nm(gf(h,.5,mode='wrap'),1.3,'clo_n')
s=(x+y*1)%8;h=np.sin(np.pi*(s+.5)/8)**.7+.35*w(1.1);nm(gf(h,.5,mode='wrap'),1.1,'jean_n')
col=np.array([40,58,92])*(1+.0)*np.ones((N,N,3));t=(np.sin(np.pi*(s+.5)/8)**2)[...,None];th=(.5+.5*np.tanh(gf(r.standard_normal((N,N)),(9,.7),mode='wrap')*9))[...,None];col=col*(.72+.5*t)*(.86+.28*th)+t*th*22+ (w(40)*5)[...,None];Image.fromarray(np.uint8(np.clip(col,0,255))).save(O+'jean_c.webp',quality=86)
h=np.abs(w(1.3))+.5*w(3);nm(h,1.1,'carp_n')
