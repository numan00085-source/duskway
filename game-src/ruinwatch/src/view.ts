import * as THREE from 'three';
import {Soldier,lib,HR,HL,HL1,basis} from './soldier';
import {GUNS,geos,itemMat} from './arms';
import {pack,tex,geo} from './assets';
import {ray,clamp,lerp} from './core';
import type {Game} from './game';
/** What you see through the soldier's own eyes: two arms and the gun, drawn in front of the world. */
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),ss=(x:number)=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const U={vk:{value:1},sun:{value:1}};
/** same light as the world, but always nearest to the eye, with its own angle of view so the gun never looks stretched */
function near<T extends THREE.Material>(m:T,lit=true){const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{o?.call(m,s,r);s.uniforms.vk=U.vk;s.uniforms.sunK=U.sun;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float vk;').replace('#include <project_vertex>',`#include <project_vertex>
    {float w=gl_Position.w;gl_Position.xy*=vk;float A=(9.+.015)/(9.-.015),B=2.*9.*.015/(9.-.015);gl_Position.z=-w+((A*w-B)+w)*.02;}`);
  if(lit)s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float sunK;').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directDiffuse*=sunK;reflectedLight.directSpecular*=sunK;reflectedLight.indirectDiffuse*=1.25;')};
  m.customProgramCacheKey=()=>'near'+(lit?1:0);return m}
interface HD{mesh:THREE.Mesh;use:number}
const pz:Record<string,[number,number]>={rifle:[-.335,-.165],heavy:[-.335,-.165],smg:[-.32,-.19],shot:[-.33,-.27],snip:[-.36,-.17],pist:[-.40,-.36]};// how far the gun sits from the eye: at the hip, aimed
export class View{
  g=new THREE.Group();rig:Soldier;gun=new THREE.Group();item:THREE.Mesh;ret:THREE.Group;cur='';hd=new Map<string,HD>();wait=new Set<string>();itm:THREE.MeshStandardMaterial;ready=false;
  a=0;run=0;low=0;bx=0;by=0;ph=0;lagX=0;lagY=0;vX=0;vY=0;fallY=0;fv=0;rec=0;rv=0;roll=0;rr=0;eq=1;t=0;sunT=0;show=false;ly=0;lp=0;pump=9;vt=0;
  constructor(public G:Game,public big:boolean){this.g.visible=false;this.itm=near(itemMat.clone());this.itm.envMap=itemMat.envMap;this.gun.matrixAutoUpdate=true;this.g.add(this.gun);this.item=new THREE.Mesh(geos.med,this.itm);this.item.visible=false;this.g.add(this.item);
    // lit mark inside the sight
    const red=near(new THREE.MeshBasicMaterial({color:new THREE.Color(1,.055,.02),transparent:true,opacity:.92,depthWrite:false,toneMapped:false,fog:false}),false);const rg=this.ret=new THREE.Group();const dot=new THREE.Mesh(new THREE.CircleGeometry(.0008,14),red),ring=new THREE.Mesh(new THREE.RingGeometry(.0068,.00735,48),red);rg.add(dot,ring);for(let i=0;i<4;i++){const q=new THREE.Mesh(new THREE.PlaneGeometry(.0006,.0022),red),a=i*Math.PI/2;q.position.set(Math.sin(a)*.0080,Math.cos(a)*.0080,0);q.rotation.z=-a;rg.add(q)}rg.traverse(o=>{o.renderOrder=30;o.frustumCulled=false});this.gun.add(rg)}
  async load(){const L=lib,env=itemMat.envMap;const[p,c,n,r]=await Promise.all([pack('hd/arm.bin'),tex('hd/arm_c.webp',true,8),tex('hd/arm_n.webp',false,8),tex('hd/arm_r.webp')]);
    // one arm was built; the other is its mirror image
    const g=geo(p.a,p.h.q,'',true),N=g.attributes.position.count,I=g.index!.array,dup=(k:string,f:(a:any,i:number)=>void)=>{const a=g.attributes[k] as THREE.BufferAttribute,b=new (a.array.constructor as any)(a.array.length*2);b.set(a.array);b.set(a.array,a.array.length);const o=new THREE.BufferAttribute(b,a.itemSize,a.normalized);for(let i=0;i<N;i++)f(o,i);g.setAttribute(k,o)};
    dup('position',(a,i)=>a.array[(N+i)*3]*=-1);dup('normal',(a,i)=>a.array[(N+i)*3]*=-1);dup('uv',()=>{});dup('skinWeight',()=>{});const mir=L.B.map((b:any)=>{const m=b.n.startsWith('Right')?'Left'+b.n.slice(5):b.n.startsWith('Left')?'Right'+b.n.slice(4):b.n;return L.idx[m]});dup('skinIndex',(a,i)=>{for(let q=0;q<4;q++){const o=(N+i)*4+q;a.array[o]=mir[a.array[o]]}});
    const J=new Uint32Array(I.length*2);J.set(I);for(let i=0;i<I.length;i+=3){J[I.length+i]=I[i]+N;J[I.length+i+1]=I[i+2]+N;J[I.length+i+2]=I[i+1]+N}g.setIndex(new THREE.BufferAttribute(J,1));
    const m=near(new THREE.MeshStandardMaterial({map:c,normalMap:n,roughnessMap:r,metalnessMap:r,roughness:1,metalness:1,envMap:env,envMapIntensity:1}));
    const s=this.rig=new Soldier();s.mesh.geometry=g;s.mesh.material=m;s.mesh.castShadow=s.mesh.receiveShadow=false;s.far.removeFromParent();s.unhang(s.bag);s.gun.removeFromParent();s.holder.position.y-=1.655;s.holder.position.z+=.02;this.g.add(s.g);this.ready=true}
  /** the close-up model of a gun comes in the first time it is needed; until then the plain one is shown */
  private model(id:string){const h=this.hd.get(id);if(h){h.use=this.t;return h.mesh}
    if(!this.big)return null;if(!this.wait.has(id)){this.wait.add(id);Promise.all([pack('hd/'+id+'.bin'),tex('hd/'+id+'_c.webp',true,8),tex('hd/'+id+'_n.webp',false,8),tex('hd/'+id+'_r.webp')]).then(([p,c,n,r])=>{const m=new THREE.Mesh(geo(p.a,p.h.q),near(new THREE.MeshStandardMaterial({map:c,normalMap:n,roughnessMap:r,metalnessMap:r,roughness:1,metalness:1,envMap:itemMat.envMap,envMapIntensity:1.35})));m.frustumCulled=false;for(const x of[c,n,r])this.G.r.initTexture(x);this.hd.set(id,{mesh:m,use:this.t});this.wait.delete(id);
        if(this.hd.size>3){let o='',b=1e9;this.hd.forEach((v,k)=>{if(k!=id&&k!=this.cur&&v.use<b){b=v.use;o=k}});if(o){const d=this.hd.get(o)!,M=d.mesh.material as THREE.MeshStandardMaterial;M.map!.dispose();M.normalMap!.dispose();M.roughnessMap!.dispose();M.dispose();d.mesh.geometry.dispose();this.hd.delete(o)}}
        if(this.cur==id)this.cur=''}).catch(()=>{})}
    return null}
  want(){const me=this.G.me;for(const s of me.slots)if(s)this.model(s.g.id)}
  private set(id:string){if(id==this.cur)return;const m=id?this.model(id):null;for(const c of[...this.gun.children])if(c!==this.ret)this.gun.remove(c);if(id)this.gun.add(m||(()=>{const q=new THREE.Mesh(geos[id],this.itm);q.frustumCulled=false;return q})());this.cur=id}
  /** where the barrel ends, in the world, as it appears on the screen */
  muzzle(o:THREE.Vector3){this.gun.updateWorldMatrix(true,false);this.gun.localToWorld(o);const c=this.G.cam;c.worldToLocal(o);o.x*=U.vk.value;o.y*=U.vk.value;return c.localToWorld(o)}
  shot(){this.rv+=1;this.rr=(Math.random()-.5);this.pump=0}
  wt=0;
  update(dt:number,on:boolean){const G=this.G,me=G.me;this.t+=dt;if((this.wt-=dt)<0&&me.mode=='ground'){this.wt=.5;this.want()}this.show=on&&this.ready;this.g.visible=this.show;if(!this.show){this.lp=G.pitch;this.ly=G.yaw;this.eq=0;return}
    const c=G.cam,s=this.rig,gs=me.gun,g=gs?.g,b=me.b,k=(r:number)=>1-Math.exp(-dt*r);this.g.position.copy(c.position);this.g.quaternion.copy(c.quaternion);
    // light: is the eye in the sun?
    if((this.sunT-=dt)<0){this.sunT=.09;let n=0;for(const[x,y]of[[0,0],[.25,-.2],[-.25,-.2]])if(ray(c.position.x+x*Math.cos(G.yaw),c.position.y+y,c.position.z-x*Math.sin(G.yaw),.42,.74,-.5253,160,true)>=159)n++;(this as any).sg=n/3}U.sun.value+=(((this as any).sg??1)-U.sun.value)*k(9);
    const aim=me.aim&&!!g,sp=b.on||me.vault?me.smooth:0;this.a+=((aim?1:0)-this.a)*k(aim?17:14);const spr=me.sprint&&sp>5.2&&!me.fire&&me.rel<=0&&!aim;this.run+=((spr?1:0)-this.run)*k(spr?8:13);const A=ss(this.a),R=this.run*(1-A);
    const bus=me.heal||me.throwT>0||G.ck||me.vault||me.sw?1:0;this.low+=(bus-this.low)*k(11);this.eq+=((me.swapT>.17?0:1)-this.eq)*k(15);
    // steps, turns, falling and recoil all push the gun about, on springs
    this.ph=me.s.ph*12.566;const mv=clamp(sp/4.5,0,1.15)*(1-A*.86);const st=this.ph*.5;
    const yv=clamp(-(G.yaw-this.ly)/Math.max(dt,.004),-7,7),pv=clamp((G.pitch-this.lp)/Math.max(dt,.004),-6,6);this.ly=G.yaw;this.lp=G.pitch;this.lagX+=(yv-this.lagX)*k(10);this.lagY+=(pv-this.lagY)*k(10);
    const fy=b.on?0:clamp(-b.vy*.012,-.06,.08)+(me.landT>0?0:0),ld=me.landT>0?-me.landT*.22:0;const n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;for(let i=0;i<n;i++){this.fv+=((fy+ld-this.fallY)*160-this.fv*17)*h;this.fallY+=this.fv*h;this.rv+=(-this.rec*420-this.rv*30)*h*1;this.rec+=this.rv*h*9}
    this.roll+=(this.rr-this.roll)*k(20);this.rr*=Math.exp(-dt*9);this.pump+=dt;
    const id=g?.id||'';this.set(id);const br=Math.sin(this.t*1.7),br2=Math.sin(this.t*.93+1);const G0=this.gun;G0.visible=!!g;
    const u=me.rel>0?1-me.rel/me.relT:-1,rl=u>=0?ss(u/.14)*(1-ss((u-.84)/.16)):0;
    const L=V(),Rr=V();let lw=1;const p=V(),e=new THREE.Euler(0,0,0,'YXZ');
    if(g){const one=!!g.hold.one,z=pz[id];
      p.set(lerp(one?.085:.105,0,A),lerp(one?-.13:-.165,-(id=='shot'?.101:g.sight),A),lerp(z[0],z[1],A));e.set(lerp(.012,id=='shot'?.023:0,A),lerp(.035,0,A),lerp(-.045,0,A));
      // running: the gun swings across the chest in time with the feet
      if(R>.001){p.lerp(V(one?.10:.045,one?-.17:-.178,one?-.30:-.27),R);e.x=lerp(e.x,one?.75:.16,R);e.y=lerp(e.y,one?.15:.88,R);e.z=lerp(e.z,one?.1:.34,R);p.x+=Math.sin(st)*.034*R;p.y+=(-Math.abs(Math.cos(st))*.026+.012)*R;p.z+=Math.sin(st)*.012*R;e.z+=Math.sin(st)*.10*R;e.y+=Math.sin(st)*.07*R;e.x+=Math.cos(st*2)*.035*R}
      const w=mv*(1-R);p.x+=Math.sin(st)*.0085*w+br2*.0012*(1-A*.7);p.y+=(-Math.abs(Math.cos(st))+.6)*.0095*w+br*.0019*(1-A*.72)+this.fallY*(1-A*.6);e.z+=Math.sin(st)*.012*w;e.y+=Math.sin(st)*.008*w;
      const q=1-A*.8;p.x-=this.lagX*.0036*q;p.y-=this.lagY*.0034*q;e.y-=this.lagX*.011*q;e.x+=-this.lagY*.010*q;e.z-=this.lagX*.010*q;
      const kk=this.rec*(one?1.5:id=='shot'||id=='snip'?2.1:id=='heavy'?1.25:1);p.z+=kk*lerp(.050,.032,A);e.x+=kk*lerp(.075,one?.12:.020,A);p.y+=kk*lerp(.004,.0,A);e.z+=this.roll*kk*.12*(1-A*.6);
      if(me.crouch&&A<.5)e.z-=.05*(1-A);
      if(rl){p.y+=.040*rl;p.x-=.030*rl;p.z-=.02*rl;e.x+=.30*rl;e.z-=.58*rl;e.y+=.14*rl;if(u>.62&&u<.80){const j=Math.sin((u-.62)/.18*Math.PI);p.y+=.012*j;e.x+=.05*j}}
      if((id=='snip')&&this.pump<1.1&&this.pump>.18){const j=Math.sin(clamp((this.pump-.18)/.8,0,1)*Math.PI);e.z-=.22*j*(1-A*.6);e.x+=.05*j;p.y-=.012*j}
      const D=Math.max(ss(this.low),1-ss(this.eq));p.y-=.30*D;e.x-=.75*D;p.z+=.05*D;
      G0.position.copy(p);G0.quaternion.setFromEuler(e);this.ret.visible=(id=='rifle'||id=='heavy'||id=='smg')&&A>.2;this.ret.children.forEach((o,i)=>{if(i)o.visible=id!='heavy'});if(this.ret.visible)this.ret.position.set(0,g.sight,id=='rifle'?-.055:id=='heavy'?-.045:-.06);
      G0.updateMatrix();
      Rr.copy(g.hold.grip).applyMatrix4(G0.matrix);L.copy(g.hold.fore);if(!one)L.add(V(-.050,-.010,.052));if(id=='shot'&&this.pump<.75&&this.pump>.14)L.z+=.085*Math.sin(clamp((this.pump-.14)/.5,0,1)*Math.PI);
      if(rl){// off to the magazine, down for a new one, back up, then a pull on the bolt
        const mg=one?V(-.004,-.15,.03):V(-.006,-.155,-.12),dn=V(-.05,-.46,.06),bo=V(-.03,.075,.0);const kf:[number,THREE.Vector3][]=[[0,L.clone()],[.17,mg],[.26,mg.clone().add(V(0,-.03,0))],[.40,dn],[.50,dn],[.64,mg.clone().add(V(0,-.02,0))],[.70,mg],[.80,bo],[.86,bo.clone().add(V(-.01,0,.055))],[1,L.clone()]];for(let i=1;i<kf.length;i++)if(u<=kf[i][0]){L.lerpVectors(kf[i-1][1],kf[i][1],ss((u-kf[i-1][0])/(kf[i][0]-kf[i-1][0])));break}}
      L.applyMatrix4(G0.matrix)}
    // without a gun the hands swing when running and rest out of sight when not
    const sw=Math.sin(st),bare=g?this.low:1;const fr=(k:number)=>V(k*(.13+.03*k*sw),-.30+(.17+.07*Math.max(0,-k*sw))*this.run+mv*.02,-.30-.13*this.run*(-k*sw));
    let palm=false;if(me.vault){const q=me.vault.t,a=Math.sin(clamp(q*1.35,0,1)*Math.PI);const tr=(k:number)=>V(k*.17,lerp(-.42,-.13,a),lerp(-.25,-.44,a));L.lerp(tr(-1),this.low);Rr.lerp(tr(1),this.low);palm=true}
    else if(me.sw){const a=this.t*3.1;const tr=(k:number)=>V(k*(.12+.16*(.5+.5*Math.sin(a))),-.16-.06*Math.sin(a),-.42-.14*Math.cos(a));L.lerp(tr(-1),this.low);Rr.lerp(tr(1),this.low);palm=true}
    else if(!g||this.low>.02){const f=fr;L.lerp(f(-1),bare);Rr.lerp(f(1),bare)}
    // things in the hand: grenade, bandage, drink
    const it=me.heal?me.heal.k:G.ck||(me.throwT>.30?me.throwK:'');this.item.visible=!!it&&!!geos[it];if(this.item.visible){this.item.geometry=geos[it];this.item.scale.setScalar(it=='med'?.36:1)}
    if(me.heal){const q=me.heal.t,w=Math.sin(q*5);const c0=V(.012,-.165+.004*w,-.36);if(me.heal.k=='drink'){const d=ss(q/.7)*(1-ss((q-2.2)/.5));c0.lerp(V(.02,-.085,-.17),d);this.item.rotation.set(.9*d,.4,0)}else this.item.rotation.set(.55,.5+(me.heal.k=='band'?q*2:0),0);Rr.lerp(c0.clone().add(V(.055,-.035,.03)),this.low);L.lerp(c0.clone().add(V(-.055+.012*w,-.02+.01*Math.cos(q*5),.02)),this.low);this.item.position.copy(c0);if(me.heal.k=='drink'){this.item.position.y-=.08}}
    else if(G.ck||me.throwT>0){const q=me.throwT>0?1-me.throwT/.55:0;const back=V(.20,-.02,-.20),hold=V(.13,-.14,-.36),fwd=V(.03,-.05,-.62),end=V(.02,-.34,-.45);let h0=G.ck?hold.lerp(back,ss(me.cook*3)):q<.45?back.lerp(fwd,ss(q/.45)):fwd.lerp(end,ss((q-.45)/.55));Rr.copy(h0);this.item.position.copy(h0).add(V(-.028,-.015,-.085));this.item.rotation.set(0,0,.3);this.vt=q;if(G.ck)L.lerp(V(-.02,-.17,-.38),1-ss(me.cook*4));if(q>.4)this.item.visible=false}
    this.arms(Rr,L,g,palm,G0,ss(this.low),R);
    // the gun keeps a narrow angle of view of its own
    const vf=lerp(52,39,A)*Math.PI/180;U.vk.value=Math.tan(c.fov*Math.PI/360)/Math.tan(vf/2)}
  private arms(R:THREE.Vector3,L:THREE.Vector3,g:any,palm:boolean,G0:THREE.Object3D,low:number,run:number){const s=this.rig,B=lib.B,bs=s.bones;s.g.position.set(0,0,0);for(let i=0;i<B.length;i++){const b=B[i];bs[i].position.set(b.t[0],b.t[1],b.t[2]);bs[i].quaternion.set(b.q[0],b.q[1],b.q[2],b.q[3])}
    this.g.updateMatrixWorld(true);const q=this.g.getWorldQuaternion(new THREE.Quaternion());const W=(v:THREE.Vector3)=>this.g.localToWorld(v.clone()),D=(v:THREE.Vector3)=>v.applyQuaternion(q);
    const gq=q.clone().multiply(G0.quaternion);
    for(const[k,T,n]of[[1,R,'Right'],[-1,L,'Left']] as [number,THREE.Vector3,string][]){
      // the shoulder slides so the elbow always has an easy bend, and the cut end of the sleeve stays out of view
      const base=k>0?V(.235,-.33,.06):V(-.20,-.34,-.02);const d=base.clone().sub(T),l=d.length();d.multiplyScalar(Math.min(l,.445)/l);const S=T.clone().add(d);const A=s.b(n+'Arm');A.position.copy(A.parent!.worldToLocal(W(S)));A.updateMatrixWorld(true);
      const hk=g&&!palm?1-low:0;const free=q.clone().multiply(palm?(k>0?PR:PL):(k>0?FR:FL)).multiply(lib.restQ[lib.idx[n+'Hand']]);
      const held=gq.clone().multiply(k>0?HR:g?.hold.one?HL1:HL).multiply(lib.restQ[lib.idx[n+'Hand']]);const w=free.slerp(held,hk);
      s.ik(n+'Arm',n+'ForeArm',n+'Hand',W(T),D(k>0?V(.8,-.62,.1):V(-.62,-.80,.05)).normalize(),w,1);
      s.curl(n,palm?.25:lerp(1.05,k>0?1.15:g?.hold.one?1.1:1.0,hk),k>0&&hk>.5?1:0)}
    s.g.updateMatrixWorld(true)}
}
// loose fists for running, open palms for climbing and swimming
const FR=basis(V(-.12,.18,-1).normalize(),V(.9,.45,0)),FL=basis(V(-.12,-.18,1).normalize(),V(-.9,.45,0)),PR=basis(V(-.1,.8,-.6).normalize(),V(0,.6,.8)),PL=basis(V(-.1,-.8,.6).normalize(),V(0,.6,.8));
