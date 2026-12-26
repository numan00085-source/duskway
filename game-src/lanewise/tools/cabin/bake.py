# works out the shade inside the car: page builds the cabin, C traces the rays
from playwright.sync_api import sync_playwright
import base64,subprocess,numpy as np
A=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
JS='''()=>{const {cab}=LW.parts();cab.g.updateMatrixWorld(true);const inv=cab.g.matrixWorld.clone().invert();const out=[],T=[];const b64=a=>{const u=new Uint8Array(a.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
 const nM=inv.clone();const res=[];for(const m of cab.stat){const M=inv.clone().multiply(m.matrixWorld),p=m.geometry.attributes.position.clone().applyMatrix4(M);const g=m.geometry.attributes.normal.clone();const e=M.elements;const n=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=g.getX(i),y=g.getY(i),z=g.getZ(i);let a=e[0]*x+e[4]*y+e[8]*z,b=e[1]*x+e[5]*y+e[9]*z,c=e[2]*x+e[6]*y+e[10]*z,l=Math.hypot(a,b,c)||1;n[i*3]=a/l;n[i*3+1]=b/l;n[i*3+2]=c/l}res.push({n:m.name,p:b64(new Float32Array(p.array)),q:b64(n),i:b64(new Uint32Array(m.geometry.index.array))})}return res}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=A);pg=b.new_page(viewport={'width':640,'height':360});pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
    pg.add_init_script("localStorage.setItem('lw_save',JSON.stringify({q:0,cam:1,snd:false,voice:false}))")
    pg.goto('http://127.0.0.1:5321/index.html');pg.wait_for_function('window.LW&&LW.ok',timeout=150000);pg.evaluate('LW.stopLoop=true');R=pg.evaluate(JS);b.close()
d=lambda s,t:np.frombuffer(base64.b64decode(s),t)
tri=[];pts=[]
for r in R:
    P=d(r['p'],'f4').reshape(-1,3);N=d(r['q'],'f4').reshape(-1,3);I=d(r['i'],'u4').reshape(-1,3)
    if r['n'] not in('thr',):tri.append(P[I].reshape(-1,3))
    pts.append(np.hstack([P,N]))
tri=np.concatenate(tri).astype('f4');pts=np.concatenate(pts).astype('f4');print('triangles',len(tri)//3,'points',len(pts))
tri.tofile('/tmp/t.f32');pts.tofile('/tmp/p.f32');subprocess.check_call(['/home/claude/lwhand/ao','/tmp/t.f32','/tmp/p.f32','/tmp/o.f32','144','.42'])
o=np.fromfile('/tmp/o.f32','f4');o=np.clip(o,0,1)**.8;print('ao mean',o.mean());np.round(o*255).astype('u1').tofile('/home/claude/drive/public/m/cab_ao.bin')
