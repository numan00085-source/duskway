import * as THREE from 'three';
import type {Game} from './game';import {capture,box,shape,S,RGB} from './mesher';import {ground,floorAt,slope,solid,unsolid,rng} from './core';import * as Snd from './sound';
/** The plane comes back twice and lets a crate down inside the next safe zone. Red smoke shows everybody where it is, and it holds the best gear of the match. */
const AT=[78,205],TOP=150,BASE=900000;
const geo=()=>capture(()=>{const w:RGB=[.42,.33,.20],d:RGB=[.20,.215,.15],a:RGB=[.95,.55,.16],k:RGB=[.13,.135,.14];
  box(-.78,.10,-.58,.78,1.02,.58,{m:S.plank,c:w},false);box(-.84,0,-.64,.84,.12,.64,{m:S.inner,c:d},false);box(-.84,.98,-.64,.84,1.10,.64,{m:S.inner,c:d},false);
  for(const x of[-1,1])for(const z of[-1,1])box(x*.80-.07,.05,z*.60-.07,x*.80+.07,1.06,z*.60+.07,{m:S.inner,c:d},false);
  for(const x of[-.38,.38])box(x-.055,-.01,-.665,x+.055,1.125,.665,{m:S.paint,c:a},false);
  for(const z of[-1,1])box(-.17,.42,z*.60-.05,.17,.70,z*.60+.05,{m:S.inner,c:k},false);
  shape(new THREE.TorusGeometry(.12,.025,6,14),new THREE.Matrix4().makeTranslation(0,1.2,0),S.inner,k)});
export interface Sup{k:number;x:number;y:number;z:number;h:number;land:boolean;t:number;sid:number;g:THREE.Group;ch:THREE.Group|null;ids:number[];vy:number;sw:number}
export class Supply{list:Sup[]=[];n=0;geo:THREE.BufferGeometry|null=null;fly:{x:number;z:number;dx:number;dz:number;t:number;s:any}|null=null;
  constructor(public G:Game){}
  /** its picture is prepared with everything else, so nothing stutters later */
  get shape(){return this.geo||(this.geo=geo())}
  clear(){for(const s of this.list){this.G.scene.remove(s.g);if(s.sid>=0)unsolid(s.sid);this.back(s)}this.list=[];this.n=0;this.fly=null}
  private back(s:Sup){if(s.ch){s.ch.removeFromParent();s.ch.rotation.set(0,0,0);s.ch.scale.set(1,1,1);this.G.cp.push(s.ch);s.ch=null}}
  /** only the host chooses the place; the friends hear about it */
  update(dt:number){const G=this.G,Z=G.zone;if(this.n<AT.length&&!G.range&&(!G.sync||G.sync.host)&&G.t>AT[this.n]&&Z.next&&G.state!='over'){const p=this.spot();if(p){this.call(this.n,p.x,p.z);G.sync?.net.ev({e:'sd',k:this.n-1,x:Math.round(p.x*10)/10,z:Math.round(p.z*10)/10})}else this.n++}
    const f=this.fly;if(f){f.t+=dt;const P=G.plane,u=f.t*52-420;P.visible=true;P.position.set(f.x+f.dx*u,TOP+42,f.z+f.dz*u);P.rotation.set(0,Math.atan2(-f.dx,-f.dz),Math.sin(f.t*.5)*.02);G.props.forEach(p=>(p.material as any).uniforms.t.value=G.t*40);(P as any).spin(G.t,dt);Snd.loop('plane',.30*Math.min(1,70/Math.max(1,P.position.distanceTo(G.camP))),1);if(f.s&&u>=0){this.let(f.s);f.s=null}if(u>620){P.visible=false;Snd.loop('plane',0);this.fly=null}}
    for(const s of this.list){s.t+=dt;if(!s.land){s.vy+=((s.t<1.1?-13:-7.6)-s.vy)*(1-Math.exp(-dt*2));s.h+=s.vy*dt;const o=s.ch;if(o){const u=Math.min(1,s.t/1.2),q=1-Math.pow(1-u,3);o.scale.set(Math.max(.06,q)*1.12,.55+.55*q,Math.max(.1,q)*1.12)}s.sw=Math.sin(s.t*1.25)*.07*Math.min(1,s.h/14);s.g.rotation.set(s.sw*.7,s.k*1.3+s.t*.10,s.sw);if(s.h<=0)this.down(s);s.g.position.set(s.x,s.y+Math.max(0,s.h),s.z)}
        const far=Math.hypot(s.x-G.camP.x,s.z-G.camP.z);if(s.t<95&&far<430&&Math.random()<dt*(far<90?12:7)*(s.t>75?.5:1)){const v=.75+Math.random()*.5;G.fx.puff(s.x+(Math.random()-.5)*.5,s.y+Math.max(0,s.h)+1.25,s.z+(Math.random()-.5)*.5,{vx:.8+Math.random()*.5,vy:s.land?2.6+Math.random():1.1,vz:.2+Math.random()*.3,s:.4*v,gs:1.55*v,L:s.land?4.2:2.6,c:[.40*v,.055*v,.04*v],a:.27,dr:.32,vr:.6})}}}
  private spot(){const Z=this.G.zone;let b:any=null,bs=1e9;for(let i=0;i<70;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*Z.nr*.72,x=Z.nx+Math.cos(a)*r,z=Z.nz+Math.sin(a)*r,y=ground(x,z);if(y<1.4||Math.abs(x)>540||Math.abs(z)>540)continue;let v=slope(x,z)*6;for(const[p,q]of[[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]])if(floorAt(x+p,z+q,y+40,.4)>y+1.1)v+=9;if(v<bs){bs=v;b={x,z}}if(v<.8)break}return bs<6?b:null}
  /** the plane flies over and the crate falls out when it passes the place */
  call(k:number,x:number,z:number){const G=this.G;if(k<this.n)return;this.n=k+1;const a=(x*7.13+z*3.7)%6.283,s={k,x,z};if(G.route.t<G.route.T*1.3){this.let(s);return}this.fly={x,z,dx:Math.cos(a),dz:Math.sin(a),t:0,s};G.hud?.say('A supply plane is coming in')}
  private let(o:{k:number;x:number;z:number}){const G=this.G,g=new THREE.Group();const m=new THREE.Mesh(this.shape,G.wm);m.castShadow=m.receiveShadow=true;m.layers.enable(1);g.add(m);const ch=G.newChute();ch.position.set(0,.2,0);ch.rotation.set(0,0,0);ch.visible=ch.children[1].visible=true;ch.scale.set(.06,.3,.06);g.add(ch);const y=ground(o.x,o.z),s:Sup={...o,y,h:TOP,land:false,t:0,sid:-1,g,ch,ids:[],vy:-6,sw:0};g.position.set(o.x,y+TOP,o.z);G.scene.add(g);this.list.push(s);G.hud?.say('Supply crate: follow the red smoke')}
  private down(s:Sup){const G=this.G;s.land=true;s.h=0;s.t=0;s.g.rotation.set(0,s.k*1.3,0);this.back(s);s.sid=solid(s.x-.85,s.y,s.z-.85,s.x+.85,s.y+1.1,s.z+.85,0,S.plank);const d=Math.hypot(s.x-G.camP.x,s.z-G.camP.z);if(d<70)Snd.impact(5,s.x,s.y+.5,s.z);if(d<40)Snd.thump(1-d/50);G.fx.dust(s.x,s.y+.1,s.z,0,1,0,[.4,.35,.28],12,1.6);
    const r=rng((G.made?.seed||1)*7+s.k*131+5),snip=r()<.5,L:[string,number,number,boolean?][]=[[snip?'snip':'heavy',1,1,!snip],['am2',40,1],['vest',1,3],['helm',1,3],['med',2,1],['wall',2,1],['frag',2,1],['scope',1,1]];
    L.forEach((q,i)=>{const a=i/L.length*6.283+.3,id=BASE+s.k*20+i;s.ids.push(id);if(!G.ids.has(id))G.drop(q[0],s.x+Math.cos(a)*1.45,s.y+.4,s.z+Math.sin(a)*1.45,q[1],q[2],undefined,q[3],id)});
    // a few of the bolder bots close by go and look
    let n=0;for(const f of[...G.F].sort((a,b)=>Math.hypot(a.b.x-s.x,a.b.z-s.z)-Math.hypot(b.b.x-s.x,b.b.z-s.z))){if(n>=3)break;if(f.ai&&f.alive&&!f.net&&!f.pal&&f.mode=='ground'&&f.ai.sk>.35&&Math.hypot(f.b.x-s.x,f.b.z-s.z)<210){f.ai.sup={x:s.x+(Math.random()-.5)*6,z:s.z+(Math.random()-.5)*6,t:G.t+70};n++}}}
  /** still something in it? */
  full(s:Sup){return!s.land||s.ids.some(i=>this.G.ids.has(i))}
  static mine(id?:number){return id!=null&&id>=BASE&&id<BASE+100?((id-BASE)/20|0):-1}}
