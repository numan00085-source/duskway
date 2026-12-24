import * as THREE from 'three';
import {FOG} from './nature';
/** all smoke, dust, fire, tracers and bullet marks, drawn in three calls */
const NP=520;
export class Fx{
  g=new THREE.Group();P:any[]=[];n=0;pos=new Float32Array(NP*3);col=new Float32Array(NP*4);dat=new Float32Array(NP*3);ig:THREE.InstancedBufferGeometry;
  tr:THREE.InstancedMesh;T:any[]=[];dc:THREE.InstancedMesh;di=0;light:THREE.PointLight;lt=0;flash:THREE.Mesh[]=[];fi=0;
  constructor(tex:THREE.Texture,lit=true){
    const p=new THREE.PlaneGeometry(1,1),g=this.ig=new THREE.InstancedBufferGeometry();g.index=p.index;g.attributes.position=p.attributes.position;g.attributes.uv=p.attributes.uv;
    const A=(a,n)=>{const b=new THREE.InstancedBufferAttribute(a,n);b.setUsage(THREE.DynamicDrawUsage);return b};g.setAttribute('ip',A(this.pos,3));g.setAttribute('ic',A(this.col,4));g.setAttribute('id',A(this.dat,3));
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{map:{value:tex},fogColor:{value:FOG},fogDensity:{value:.0019}},defines:{USE_FOG:'',FOG_LINEAR:''},
      vertexShader:'attribute vec3 ip,id;attribute vec4 ic;varying vec2 u;varying vec4 c;varying float ad;varying vec3 vFogP;void main(){float a=id.y;vec4 mv=viewMatrix*vec4(ip,1.);mv.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*id.x;u=uv;c=ic;ad=id.z;vFogP=mv.xyz;gl_Position=projectionMatrix*mv;}',
      fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec4 c;varying float ad;uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogP;void main(){vec4 q=texture2D(map,u);float a=q.a*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(.55+q.r*.8),1.);
      ${THREE.ShaderChunk.fog_fragment}
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb*=a;gl_FragColor.a=a*(1.-ad);// after the colours are finished, or thin dust would glow
      }`});
    const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=20;this.g.add(o);g.instanceCount=0;
    const tg=new THREE.BoxGeometry(.028,.028,1);tg.translate(0,0,-.5);this.tr=new THREE.InstancedMesh(tg,new THREE.MeshBasicMaterial({color:new THREE.Color(3.2,2.0,.9),transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}),70);this.tr.frustumCulled=false;this.tr.count=0;this.g.add(this.tr);
    const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d')!,r=x.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(8,7,6,1)');r.addColorStop(.22,'rgba(14,12,11,.95)');r.addColorStop(.3,'rgba(70,64,58,.55)');r.addColorStop(1,'rgba(60,54,48,0)');x.fillStyle=r;x.fillRect(0,0,64,64);
    this.dc=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,roughness:1}),160);this.dc.frustumCulled=false;this.dc.count=0;this.g.add(this.dc);
    this.light=new THREE.PointLight(0xffb060,0,16,1.8);if(lit)this.g.add(this.light);
    const fc=document.createElement('canvas');fc.width=fc.height=128;const y=fc.getContext('2d')!;y.translate(64,64);y.globalCompositeOperation='lighter';for(let i=0;i<11;i++){y.rotate(.571);const l=30+(i*37%31);const q=y.createLinearGradient(0,0,l,0);q.addColorStop(0,'rgba(255,220,150,.9)');q.addColorStop(1,'rgba(255,110,20,0)');y.fillStyle=q;y.beginPath();y.moveTo(0,-7);y.lineTo(l,0);y.lineTo(0,7);y.fill()}const q=y.createRadialGradient(0,0,1,0,0,26);q.addColorStop(0,'rgba(255,250,230,1)');q.addColorStop(1,'rgba(255,140,40,0)');y.fillStyle=q;y.fillRect(-64,-64,128,128);const ft=new THREE.CanvasTexture(fc);
    for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:ft,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:new THREE.Color(2.4,2,1.5)}));s.visible=false;s.renderOrder=21;this.flash.push(s);this.g.add(s)}
  }
  puff(x,y,z,o:any={}){if(this.P.length>=NP)this.P.shift();this.P.push({x,y,z,vx:o.vx||0,vy:o.vy||0,vz:o.vz||0,s:o.s||.2,gs:o.gs||1,l:0,L:o.L||.8,c:o.c||[.4,.37,.33],a:o.a??.6,r:Math.random()*6,vr:(Math.random()-.5)*(o.vr??1.4),g:o.g||0,dr:o.dr??1.6,ad:o.ad||0,c2:o.c2})}
  dust(x,y,z,nx,ny,nz,c:number[],n=5,k=1){for(let i=0;i<n;i++){const s=(.6+Math.random()*2.2)*k;this.puff(x+nx*.05,y+ny*.05,z+nz*.05,{vx:nx*s+(Math.random()-.5)*1.4*k,vy:ny*s+(Math.random()-.2)*1.4*k,vz:nz*s+(Math.random()-.5)*1.4*k,s:.10*k,gs:1.5*k,L:.45+Math.random()*.5,c,a:.55,dr:3.2,g:-.6})}
    for(let i=0;i<n*.6;i++)this.puff(x,y,z,{vx:nx*3+(Math.random()-.5)*5,vy:ny*3+Math.random()*3.5,vz:nz*3+(Math.random()-.5)*5,s:.05*k,gs:0,L:.5,c:c.map(v=>v*.55),a:1,g:-11,dr:.4})}
  spark(x,y,z,nx,ny,nz,n=5){for(let i=0;i<n;i++)this.puff(x,y,z,{vx:nx*4+(Math.random()-.5)*7,vy:ny*4+Math.random()*4,vz:nz*4+(Math.random()-.5)*7,s:.055,gs:-.05,L:.28,c:[5,2.9,1],a:1,g:-12,dr:.5,ad:1})}
  mark(x,y,z,nx,ny,nz,s=.13){const m=new THREE.Matrix4(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(nx,ny,nz));m.compose(new THREE.Vector3(x+nx*.012,y+ny*.012,z+nz*.012),q,new THREE.Vector3(s,s,s));this.dc.setMatrixAt(this.di,m);this.di=(this.di+1)%160;this.dc.count=Math.min(160,Math.max(this.dc.count,this.di||160));this.dc.instanceMatrix.needsUpdate=true}
  tracer(ax,ay,az,bx,by,bz){if(this.T.length<70)this.T.push({ax,ay,az,bx,by,bz,l:0,d:Math.hypot(bx-ax,by-ay,bz-az)})}
  muzzle(p:THREE.Vector3,near:boolean,s=1){const f=this.flash[this.fi=(this.fi+1)%6];f.position.copy(p);f.rotation.z=Math.random()*6;f.scale.setScalar((.34+Math.random()*.22)*s);f.visible=true;(f as any).l=.045;if(near){this.light.position.copy(p);this.light.intensity=26*s;this.lt=.05}this.puff(p.x,p.y,p.z,{s:.08,gs:1.1,L:.5,c:[.42,.40,.38],a:.20,vy:.5})}
  boom(x,y,z){for(let i=0;i<16;i++){const a=Math.random()*6.28,e=Math.random()*1.4,s=3+Math.random()*7;this.puff(x,y+.3,z,{vx:Math.cos(a)*Math.cos(e)*s,vy:Math.sin(e)*s,vz:Math.sin(a)*Math.cos(e)*s,s:.8,gs:4.5,L:.32+Math.random()*.25,c:[5.5,2.5,.7],a:.95,ad:.85,dr:4.5})}
    for(let i=0;i<26;i++){const a=Math.random()*6.28,s=2+Math.random()*7;this.puff(x,y+.3,z,{vx:Math.cos(a)*s,vy:1+Math.random()*6,vz:Math.sin(a)*s,s:1,gs:3.2,L:1.2+Math.random()*2.2,c:[.16,.145,.13],a:.7,dr:2.3,g:.4})}
    for(let i=0;i<26;i++){const a=Math.random()*6.28,s=5+Math.random()*12;this.puff(x,y+.3,z,{vx:Math.cos(a)*s,vy:4+Math.random()*10,vz:Math.sin(a)*s,s:.09,gs:0,L:.9,c:[.12,.1,.08],a:1,g:-16,dr:.3})}this.light.position.set(x,y+1.4,z);this.light.intensity=420;this.lt=.16}
  update(dt:number,cam:THREE.Camera){
    const P=this.P;let n=0;for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=dt;if(p.l>=p.L){P[i]=P[P.length-1];P.pop();continue}const k=Math.exp(-p.dr*dt);p.vx*=k;p.vy=p.vy*k+p.g*dt;p.vz*=k;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=p.vr*dt;p.s+=p.gs*dt*(1-p.l/p.L*.6)}
    const c=cam.position;if(P.length<220)P.sort((a,b)=>(b.x-c.x)**2+(b.y-c.y)**2+(b.z-c.z)**2-(a.x-c.x)**2-(a.y-c.y)**2-(a.z-c.z)**2);
    for(const p of P){const u=p.l/p.L,a=p.a*Math.min(1,u*14)*Math.pow(1-u,.9),i=n*3;this.pos[i]=p.x;this.pos[i+1]=p.y;this.pos[i+2]=p.z;const f=p.ad?1-u*.75:1;this.col[n*4]=p.c[0]*f;this.col[n*4+1]=p.c[1]*f*f;this.col[n*4+2]=p.c[2]*f*f;this.col[n*4+3]=a;this.dat[i]=Math.max(.01,p.s);this.dat[i+1]=p.r;this.dat[i+2]=p.ad;n++}
    this.ig.instanceCount=n;for(const k of['ip','ic','id'])(this.ig.attributes[k] as any).needsUpdate=true;
    const M=new THREE.Matrix4(),Z=new THREE.Vector3(0,0,-1);let t=0;for(let i=this.T.length-1;i>=0;i--){const q=this.T[i];q.l+=dt*520;if(q.l>q.d+18){this.T.splice(i,1);continue}const a=Math.max(0,q.l-18)/q.d,b=Math.min(1,q.l/q.d);if(b<=a)continue;const d=new THREE.Vector3(q.bx-q.ax,q.by-q.ay,q.bz-q.az),p=new THREE.Vector3(q.ax,q.ay,q.az).addScaledVector(d,a);const l=q.d*(b-a);const dd=p.distanceTo(c);/* rounds that pass close by stay thin streaks */const nr=Math.max(0,Math.min(l,-(d.x*(p.x-c.x)+d.y*(p.y-c.y)+d.z*(p.z-c.z))/(q.d||1))),wd=Math.min(1,Math.max(.12,Math.hypot(p.x+d.x/q.d*nr-c.x,p.y+d.y/q.d*nr-c.y,p.z+d.z/q.d*nr-c.z)/7));M.compose(p,new THREE.Quaternion().setFromUnitVectors(Z,d.normalize()),new THREE.Vector3((1+dd*.018)*wd,(1+dd*.018)*wd,l));this.tr.setMatrixAt(t++,M)}this.tr.count=t;this.tr.instanceMatrix.needsUpdate=true;
    if(this.lt>0){this.lt-=dt;if(this.lt<=0)this.light.intensity=0}for(const f of this.flash)if(f.visible){f.quaternion.copy(cam.quaternion);f.rotateZ(f.id);(f as any).l-=dt;if((f as any).l<=0)f.visible=false}
  }
}
