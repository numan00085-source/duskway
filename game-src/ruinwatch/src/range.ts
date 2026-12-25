import type {Game} from './game';import {Fighter} from './fighter';import {ground,floorAt} from './core';import {ROADS,curve} from './map';import {S} from './mesher';
/** The practice ground: every gun on the floor, targets that walk about and stand up again, nobody shoots back. */
let at:{m:number;x:number;z:number;y:number;fx:number;fz:number}|null=null;
/** the straightest, flattest and clearest hundred meters of road on the island */
function lane(G:Game){const m=G.mapId;if(at&&at.m==m)return at;let b={m,x:0,z:0,y:ground(0,0),fx:0,fz:-1},bs=1e9;for(const r of ROADS){const C=curve(r,4);for(let k=1;k<C.length-1;k+=2){const dx=C[k+1][0]-C[k-1][0],dz=C[k+1][1]-C[k-1][1],l=Math.hypot(dx,dz)||1;for(const g of[1,-1]){const fx=dx/l*g,fz=dz/l*g,X=C[k][0],Z=C[k][1],y0=ground(X,Z);if(y0<1.2)continue;let v=0;for(let j=-1;j<=16&&v<bs;j++)for(const w of[-3,0,3]){const x=X+fx*j*6-fz*w,z=Z+fz*j*6+fx*w,y=ground(x,z);if(Math.abs(x)>560||Math.abs(z)>560||y<.8){v+=40;continue}v+=Math.abs(y-y0)*.8;if(floorAt(x,z,y+30,.8)>y+.4)v+=16;if(w==0||j<4){const q=G.surfAt(x,y,z);if(q==S.grass||q==S.soil)v+=w==0?5:2.5}}if(v<bs){bs=v;b={m,x:X,z:Z,y:y0,fx,fz}}}}}return at=b}
const DIST=[9,14,20,27,35,44,54,66,80,95],ORDER=['pist','smg','shot','rifle','heavy','snip','scope','band'];
export class Range{o:NonNullable<typeof at>;sp:{x:number;z:number;w:number;p:number;d:number}[]=[];back:number[]=[];rack=0;
  constructor(public G:Game){const o=this.o=lane(G);G.F.forEach((f,i)=>{if(f===G.me)return;const d=DIST[(i-1)%DIST.length],w=((i*37)%5-2)*1.1+(i>DIST.length?(i&1?3:-3):0),[x,z]=this.pt(d,w);this.sp[i]={x,z,d,w:i%3==1?0:1.1+(i%3)*.5,p:i*1.7};this.stand(f,i)});
    const me=G.me,[x,z]=this.pt(-3.2,0);me.b.x=x;me.b.z=z;me.b.y=floorAt(x,z,o.y+6)+.02;me.mode='ground';me.b.on=true;me.yaw=me.dy=G.yaw=Math.atan2(-o.fx,-o.fz);G.pitch=-.05;this.fill();ORDER.forEach((k,i)=>this.lay(k,i))}
  /** forward and to the side of the line where you stand */
  private pt(f:number,w:number){const o=this.o;return[o.x+o.fx*f-o.fz*w,o.z+o.fz*f+o.fx*w]}
  private lay(k:string,i:number){const[x,z]=this.pt(0,(i-(ORDER.length-1)/2)*1.05);this.G.drop(k,x,ground(x,z)+1,z)}
  private stand(f:Fighter,i:number){const s=this.sp[i];f.ai=null;f.mode='ground';f.b.x=s.x;f.b.z=s.z;f.b.y=floorAt(s.x,s.z,ground(s.x,s.z)+3)+.02;f.b.on=true;f.yaw=f.dy=Math.atan2(this.o.fx,this.o.fz);f.it.wall=0;f.name='Target at '+(s.d+3)+' m';if(i%3==2)f.helm={l:2,h:130};if(i%4==3)f.vest={l:2,h:130}}
  fill(){const m=this.G.me;for(const k in m.ammo)m.ammo[k]=Math.max(m.ammo[k],k=='am4'?32:120);m.it.frag=Math.max(m.it.frag,3);m.it.smoke=Math.max(m.it.smoke,3);m.it.wall=Math.max(m.it.wall,3)}
  update(dt:number){const G=this.G,o=this.o;if((this.rack-=dt)<0){this.rack=1;this.fill();ORDER.forEach((k,i)=>{const[x,z]=this.pt(0,(i-(ORDER.length-1)/2)*1.05);let on=false;G.nearEach(x,z,.5,d=>{if(d.k==k)on=true});if(!on)this.lay(k,i)});}
    G.F.forEach((f,i)=>{if(f===G.me)return;const s=this.sp[i];if(f.alive){f.lastHit-=dt;if(s.w){const w=Math.sin(G.t*(.6+i%3*.25)+s.p)*s.w,x=s.x-o.fz*w-f.b.x,z=s.z+o.fx*w-f.b.z,l=Math.hypot(x,z);const q=l>.1?Math.min(1,l*1.5)/l:0;f.mx=x*q;f.mz=z*q}else f.mx=f.mz=0;return}
      this.back[i]=(this.back[i]||0)+dt;if(this.back[i]>2.6){this.back[i]=0;G.scene.remove(f.s.g);const n=new Fighter(G,1+((i*3)%7));n.id=f.id;n.team=f.team;G.F[i]=n;this.stand(n,i)}})}}
