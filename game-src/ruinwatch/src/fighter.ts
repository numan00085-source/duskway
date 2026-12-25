import * as THREE from 'three';
import {Soldier,lib} from './soldier';
import {GUNS,Gun,gunMesh,ITEM} from './arms';
import {Body,moveBody,slide,ground,floorAt,ray,RAY,clamp,lerp,BS,SEA} from './core';
import * as Snd from './sound';
import type {Game} from './game';import {EM,BEAT} from './emotes';
export interface Slot{g:Gun;mag:number;scope?:boolean}
const v1=new THREE.Vector3(),v2=new THREE.Vector3();
export class Fighter{
  b:Body={x:0,y:0,z:0,vx:0,vy:0,vz:0,on:false,h:1.8,r:.33};s:Soldier;yaw=0;pitch=0;hp=100;boost=0;alive=true;kills=0;dmg=0;name='';bot=true;place=0;
  slots:(Slot|null)[]=[null,null,null];cur=-1;ammo:Record<string,number>={am1:0,am2:0,am3:0,am4:0};it:Record<string,number>={band:0,med:0,drink:0,frag:0,smoke:0,wall:0};vest:{l:number;h:number}|null=null;helm:{l:number;h:number}|null=null;bag=false;
  // what this fighter wants to do now
  mx=0;mz=0;sprint=false;crouch=false;aim=false;fire=false;mode:'plane'|'fall'|'chute'|'ground'|'car'|'dead'='plane';
  cool=0;rel=0;relT=0;rec=0;bloom=0;heal:{k:string;t:number;T:number}|null=null;swapT=0;stepT=0;deadT=0;vault:null|{t:number;y0:number;y1:number;x0:number;z0:number;x1:number;z1:number;T:number}=null;lastHit=0;by:Fighter|null=null;sw=false;vis=true;dist=0;acc=0;noise=0;fired=false;car:any=null;cook=0;smooth=0;dy=0;chT=0;bank=0;landT=0;dive=0;ly=0;hv=0;throwK='';throwT=0;ai:any=null;tag:any=null;px=0;pz=0;
  /** team number, shared by teammates; human = a person, here or online */
  team=0;human=false;foes:{f:Fighter;t:number}[]=[];sd=0;downT=-99;shotAt=-99;
  /** id = place in the list, the same for every friend; net = moved by another computer */
  id=0;net=false;shots=0;shotN=-1;pend=0;heardAt=0;pal=false;skin=0;em=0;emT=0;
  /** start one of the moves; t > 0 joins a friend in the middle of his */
  emote(i:number,t=0,far=false){const e=EM[i-1];if(!e||!this.alive||this.mode!='ground'||(!far&&(!this.b.on||this.vault||this.sw||this.heal||this.rel>0||this.throwT>0)))return false;this.em=i;this.emT=t;this.crouch=this.aim=this.fire=false;this.s.em=i;this.s.emT=t;this.s.setGun(null,null);if(!far&&!this.net)this.G.sync?.net.ev({e:'em',i:this.id,k:i,t:Math.round(t*100)/100});return true}
  still(far=false){if(!this.em)return;this.em=0;this.s.em=0;this.show();if(!far&&!this.net)this.G.sync?.net.ev({e:'em',i:this.id,k:0})}
  constructor(public G:Game,look=0){this.s=new Soldier(look<0?lib.heroes[-look-1]||lib.hero:lib.looks[look%lib.looks.length]);(this.s.g as any).own=true;G.scene.add(this.s.g)}
  get gun(){return this.cur>=0?this.slots[this.cur]:null}
  show(){if(this.em)return;const g=this.gun;if(g)this.s.setGun(gunMesh(g.g.id),g.g.hold);else this.s.setGun(null,null)}
  equip(i:number){if(i==this.cur||(i>=0&&!this.slots[i]))return;this.cur=i;this.rel=0;this.swapT=.35;this.cook=0;this.show();if(!this.bot){Snd.click(640,.1);Snd.click(980,.08,.12)}}
  startReload(){const g=this.gun;if(!g||this.rel>0||g.mag>=g.g.mag||!this.ammo[g.g.ammo]||this.heal)return;this.rel=this.relT=g.g.reload;if(this.dist<20)Snd.reload(g.g.id,g.g.reload)}
  useHeal(k?:string){if(this.heal||this.mode!='ground')return false;if(!k)k=this.hp<=60&&this.it.med?'med':this.it.band&&this.hp<75?'band':this.it.med&&this.hp<92?'med':this.it.drink?'drink':this.it.band&&this.hp<75?'band':undefined;if(!k||!this.it[k])return false;if(k=='band'&&this.hp>=75)return false;if(k=='med'&&this.hp>=99)return false;const T=k=='med'?5.5:k=='band'?3.2:2.8;this.heal={k,t:0,T};this.rel=0;return true}
  room(k:string){const cap=this.bag?1.6:1;return({am1:150,am2:100,am3:150,am4:32,band:10,med:3,drink:5,frag:4,smoke:4,wall:3}[k]||0)*cap-(k in this.ammo?this.ammo[k]:this.it[k]||0)}
  eye(o=v1){const h=this.s.c*(-.42)+1.58;return o.set(this.b.x,this.b.y+h,this.b.z)}
  jump(){const b=this.b;if(this.mode!='ground'||this.vault||!b.on)return;{const m=Math.hypot(this.mx,this.mz);if((m<.1||(this.mx*-Math.sin(this.yaw)+this.mz*-Math.cos(this.yaw))/m>.35)&&this.tryVault())return}b.vy=6.2;b.on=false;this.crouch=false}
  /** climb onto or over what is in front */
  tryVault(){const b=this.b,fx=-Math.sin(this.yaw),fz=-Math.cos(this.yaw);let hit=-1;for(const h of[.75,1.25,1.75]){const t=ray(b.x,b.y+h,b.z,fx,0,fz,1.15);if(t<1.1){hit=Math.max(hit,t)}}if(hit<0)return false;
    const X=b.x+fx*(hit+.38),Z=b.z+fz*(hit+.38);const top=floorAt(X,Z,b.y+2.35,.1);const up=top-b.y;if(up<.52||up>2.3)return false;const c=ray(b.x,b.y+1,b.z,0,1,0,up+1.1);if(c<up+.5)return false;const c2=ray(X,top+.1,Z,0,1,0,1.3);if(c2<1.0)return false;
    // over a thin wall, or stand on top
    const X2=b.x+fx*(hit+1.05),Z2=b.z+fz*(hit+1.05),far=floorAt(X2,Z2,top+.1,.1);const over=top-far>.45;this.vault={t:0,T:.34+up*.24,y0:b.y,y1:top+.02,x0:b.x,z0:b.z,x1:over?X2:X,z1:over?Z2:Z};this.rel=0;if(this.dist<25)Snd.step(5,b.x,b.y,b.z,.8);return true}
  /** clocks that run for everybody, here or far away */
  pre(dt:number){this.fired=false;this.cool=Math.max(0,this.cool-dt);this.swapT=Math.max(0,this.swapT-dt);this.noise=Math.max(0,this.noise-dt*1.2);this.bloom*=Math.exp(-dt*5.5);this.rec*=Math.exp(-dt*13);this.throwT=Math.max(0,this.throwT-dt);this.wallT=Math.max(0,this.wallT-dt);this.landT=Math.max(0,this.landT-dt);
    if(this.em){const e=EM[this.em-1],o=this.emT;this.emT+=dt;if(this.mode!='ground'||!this.alive)this.still(this.net);else if(e.d&&this.emT>e.d)this.still(this.net);else if(this.dist<34){const b=this.b;if(e.k=='groove'||e.k=='shuffle'){const k=Math.floor(this.emT/BEAT*2);if(k!=Math.floor(o/BEAT*2)&&this.G.beatAt!=k){this.G.beatAt=k;Snd.beat(k,b.x,b.y+1,b.z)}}else if(e.k=='clap'&&Math.floor(this.emT*2.9+.5)!=Math.floor(o*2.9+.5))Snd.clap(b.x,b.y+1.3,b.z)}}}
  /** steps heard on the ground they fall on */
  feet(dt:number,v:number){const b=this.b,G=this.G;if(b.on&&v>1.2){this.stepT+=v*dt;if(this.stepT>(v>5?2.0:1.55)){this.stepT=0;const l=v>5?1:this.crouch?.22:v<3?.4:.7;this.noise=Math.max(this.noise,l*.45);if(this.dist<34)Snd.step(G.surfAt(b.x,b.y,b.z),this.bot?b.x:undefined,b.y,b.z,l)}}}
  tick(dt:number){
    const b=this.b,G=this.G;this.pre(dt);if(this.em&&(Math.hypot(this.mx,this.mz)>.25||this.fire||this.aim||this.crouch||!b.on||this.hp<this.emHp))this.still();this.emHp=this.hp;
    if(this.mode=='dead'){this.deadT+=dt;return}
    if(this.mode=='plane'||this.mode=='car')return;
    if(this.mode=='fall'||this.mode=='chute'){this.sky(dt);return}
    if(this.vault){const v=this.vault;v.t+=dt/v.T;const u=Math.min(1,v.t),q=Math.min(1,u*1.7);b.y=lerp(v.y0,v.y1,1-(1-q)*(1-q));const w=clamp((u-.42)/.58,0,1);b.x=lerp(v.x0,v.x1,w*w*(3-2*w));b.z=lerp(v.z0,v.z1,w*w*(3-2*w));b.vx=b.vz=b.vy=0;b.on=true;if(v.t>=1)this.vault=null;return}
    if(this.boost>0){this.boost=Math.max(0,this.boost-dt*1.4);this.hp=Math.min(100,this.hp+dt*1.1)}
    if(this.heal){const h=this.heal;h.t+=dt;if(this.fire||this.sprint){this.heal=null}else if(h.t>=h.T){this.it[h.k]--;if(h.k=='med')this.hp=Math.max(this.hp,100);else if(h.k=='band')this.hp=Math.min(75,this.hp+15);else this.boost=Math.min(100,this.boost+45);this.heal=null;if(!this.bot){Snd.pick();if(this===G.me)G.stat.heals++}}}
    // reload
    const g=this.gun;if(this.rel>0){this.rel-=dt;if(this.rel<=0&&g){const n=Math.min(g.g.mag-g.mag,this.ammo[g.g.ammo]);g.mag+=n;this.ammo[g.g.ammo]-=n;this.rel=0}}
    // movement
    const gr=ground(b.x,b.z);this.sw=gr<SEA-1.15&&b.y<SEA-.6;const m=Math.hypot(this.mx,this.mz);const fx=-Math.sin(this.yaw),fz=-Math.cos(this.yaw);const fwd=m>.1?(this.mx*fx+this.mz*fz)/m:0;
    const spr=this.sprint&&fwd>.55&&!this.aim&&!this.fire&&!this.heal&&this.rel<=0&&!this.sw;if(spr&&this.crouch)this.crouch=false;let sp=this.sw?1.9:this.crouch?2.3:spr?6.5:this.aim?2.7:4.5;if(fwd<-.3)sp*=.78;if(this.heal)sp*=.55;if(this.boost>50)sp*=1.05;sp*=Math.min(1,m);
    const k=1-Math.exp(-dt*(b.on?11:2.2));const tx=m>.05?this.mx/m*sp:0,tz=m>.05?this.mz/m*sp:0;b.vx+=(tx-b.vx)*k;b.vz+=(tz-b.vz)*k;b.h=this.crouch?1.25:1.78;
    const air=!b.on,ox=b.x,oz=b.z;if(this.sw){b.x+=b.vx*dt;b.z+=b.vz*dt;b.y=lerp(b.y,SEA-1.32+Math.sin(G.t*1.7)*.05,1-Math.exp(-dt*5));b.vy=0;b.on=true}else moveBody(b,dt);
    if(air&&b.on&&b.hit!>4.5){this.landT=Math.min(.3,b.hit!*.022);if(this.dist<30)Snd.step(G.surfAt(b.x,b.y,b.z),this.bot?b.x:undefined,b.y,b.z,1.2)}if(air&&b.on&&b.hit!>13){const d=(b.hit!-13)*7.5;G.damage(this,d,null,'fall',false);if(!this.bot)Snd.thump()}
    const v=Math.hypot(b.x-ox,b.z-oz)/Math.max(dt,1e-4);this.smooth+=(Math.min(v,8)-this.smooth)*(1-Math.exp(-dt*12));
    this.feet(dt,v);
    // shooting
    if(!this.alive)return;if(g&&g===this.gun&&this.fire&&this.cool<=0&&this.rel<=0&&this.swapT<=0&&!spr&&!this.sw&&this.throwT<=0){if(g.mag<=0){if(!this.bot)Snd.click(1500,.1);this.cool=.25;this.startReload()}else{G.shoot(this);this.fired=true;if(!g.g.auto)this.fire=false}}
  }
  /** how a falling body leans, for soldiers moved by another computer */
  air(dt:number){const fall=this.mode=='fall',b=this.b;this.dive+=(clamp((-this.pitch-.15)*1.25,0,1)*(fall?1:.8)-this.dive)*(1-Math.exp(-dt*2.2));this.chT+=dt;const rx=Math.cos(this.yaw),rz=-Math.sin(this.yaw);this.bank+=(clamp((b.vx*rx+b.vz*rz)*.06+this.tv_*.16,-1,1)-this.bank)*(1-Math.exp(-dt*2.4))}
  sky(dt:number){const b=this.b,fall=this.mode=='fall';const fx=-Math.sin(this.yaw),fz=-Math.cos(this.yaw);const m=Math.hypot(this.mx,this.mz);const fwd=m>.1?(this.mx*fx+this.mz*fz)/m:0;
    // looking down while pushing forward turns the fall into a dive
    this.dive+=(clamp((-this.pitch-.15)*1.25,0,1)*(fall?1:.8)-this.dive)*(1-Math.exp(-dt*2.2));const d=this.dive;const gh=b.y-Math.max(SEA,floorAt(b.x,b.z,b.y+.6));
    const hv=fall?lerp(16,30,Math.sin(d*Math.PI)*.8)*m:lerp(4.5,12.5,m)*(1+d*.25)*(gh<5?.45+gh*.11:1),dx=m>.1?this.mx/m:fx,dz=m>.1?this.mz/m:fz;const k=1-Math.exp(-dt*(fall?.9:1.5));b.vx+=(dx*hv-b.vx)*k;b.vz+=(dz*hv-b.vz)*k;
    this.chT+=dt;const open=fall?0:Math.min(1,this.chT/1.1);const vv=fall?-lerp(36,58,d):-(gh<7?lerp(2.6,6.5,clamp(gh/7,0,1)):lerp(5.6,9,d));b.vy+=(vv-b.vy)*(1-Math.exp(-dt*(fall?.75:.5+open*3.2)));
    // sideways push tips the body over
    const rx=-fz,rz=fx;const lat=m>.1?this.mx*rx+this.mz*rz:0;this.bank+=(clamp(lat*.9+this.tv_*.16,-1,1)-this.bank)*(1-Math.exp(-dt*2.4));
    b.on=false;b.h=1.7;slide(b,b.vx*dt,b.vz*dt);const y1=b.y+b.vy*dt;const f=Math.max(SEA-1.3,floorAt(b.x,b.z,b.y+.3));if(fall&&y1-Math.max(0,ground(b.x,b.z))<72)this.open();
    if(y1<=f+.02){b.y=f;b.on=true;this.mode='ground';this.landT=.55;this.downT=this.G.t;b.vy=0;b.vx*=.6;b.vz*=.6;this.G.shedChute(this);if(this.dist<30)Snd.thump(.8);this.crouch=false}else b.y=y1}
  wallT=0;design=0;lv=0;mer:{v:number;t:number}|null=null;tv_=0;emHp=0;
  open(){if(this.mode!='fall')return;this.mode='chute';this.chT=0;const c=this.G.newChute();this.G.chutes.set(this,c);c.position.set(0,0,0);c.rotation.set(0,0,0);c.visible=c.children[1].visible=true;this.s.g.add(c);c.scale.set(.05,.3,.05);if(!this.bot)Snd.flap()}
  /** pose and place the drawn soldier */
  draw(dt:number,cam:THREE.Vector3,frustum:THREE.Frustum){
    const s=this.s,b=this.b,G=this.G;this.dist=Math.hypot(b.x-cam.x,b.y-cam.y,b.z-cam.z);if(this.mode=='plane'){s.g.visible=false;return}
    // the body follows the view a touch late, never in jerks
    {let e=this.yaw-this.dy;while(e>Math.PI)e-=6.28319;while(e<-Math.PI)e+=6.28319;const r=this.mode=='ground'?(this.bot?14:this.aim||this.fire?60:26):4.5;const st=e*(1-Math.exp(-dt*r));this.dy+=st;this.tv_+=(clamp(st/Math.max(dt,.004),-6,6)-this.tv_)*(1-Math.exp(-dt*10))}
    v2.set(b.x,b.y+1,b.z);const sph=SP;sph.center.copy(v2);sph.radius=this.mode=='chute'?8:3;this.vis=this.dist<(this.mode=='ground'||this.mode=='dead'?360:620)&&frustum.intersectsSphere(sph);s.g.visible=this.vis&&!(G.scoped&&!this.bot)&&!(this.car&&!this.car.M.bike);
    const c=G.chutes.get(this);if(c){const u=clamp(this.chT/1.0,0,1),q=1-Math.pow(1-u,3),o=1+Math.sin(u*Math.PI*2.2)*.10*(1-u);c.scale.set(Math.max(.06,q*o),lerp(.55,1,Math.min(1,u*2.4))*(1+Math.sin(G.t*3.1+this.hv)*.006),Math.max(.1,q*(2-o)));c.rotation.set(-.04+Math.sin(G.t*1.3)*.02,0,-this.bank*.10)}
    if(!s.g.visible&&this.bot&&this.mode!='dead')return;
    if(this.mode=='dead'){if(s.rag){s.lod(this.dist>G.lodD,this.dist<G.shR);if(!s.rest){s.update(dt);s.fresh=true}}return}
    const sky=this.mode=='chute'||this.mode=='fall';{// height of the drawn body: follows slopes without lagging, and glides over kerbs and bumps instead of rattling
      if(this.mode!='ground'||this.vault||!b.on||this.sw||Math.abs(b.y-this.gy)>.75||dt<=0){this.gy=b.y;this.gvy=b.on?0:b.vy}else{const a=1-Math.exp(-dt*11),e0=this.gy+this.gvy*dt,r=b.y-e0;this.gy=e0+r*a;this.gvy+=r*(2*(2-a)-4*Math.sqrt(1-a))/dt;this.gvy=clamp(this.gvy,-6,6);this.gy=clamp(this.gy,b.y-.3,b.y+.3)}}
    s.g.position.set(b.x,this.gy,b.z);s.g.rotation.set(0,this.dy,0,'YXZ');if(sky){const w=this.mode=='chute'?1:0;const ph=this.chT;const sw=w*Math.exp(-ph*.9)*Math.sin(ph*3.4)*.42;s.g.rotation.set(-w*.05-this.dive*.10*w+sw,this.dy,-this.bank*.30*w+Math.sin(G.t*1.1+this.hv)*.025*w);t3_.set(0,3.2*w,0);t4_.copy(t3_).applyEuler(s.g.rotation);s.g.position.add(t3_).sub(t4_)}
    if(this.car){const c=this.car;s.g.position.copy(c.seat(c.seats.indexOf(this)));s.wheel=c.drv===this;s.ride=c.M.bike?1:0;s.g.quaternion.copy(c.m.quaternion)}
    this.acc+=dt;const far=this.dist>G.lodD;s.lod(far&&this.bot,this.dist<G.shR);if(this.bot&&this.dist>(G.eco?12:22)&&this.acc<(G.eco?(this.dist>140?.12:this.dist>45?.066:.031):this.dist>170?.066:this.dist>60?.033:G.q=='high'?0:.024))return;const d=Math.min(.12,this.acc);this.acc=0;s.floor=this.dist<26&&this.mode=='ground'?G.footF:null;
    const m=Math.hypot(b.vx,b.vz),fx=-Math.sin(this.dy),fz=-Math.cos(this.dy),rx=-fz,rz=fx;s.speed=this.mode=='ground'&&!this.sw&&!this.vault?this.smooth:0;if(m>.25){let q=Math.atan2(b.vx*rx+b.vz*rz,b.vx*fx+b.vz*fz)-s.dir;while(q>Math.PI)q-=6.28319;while(q<-Math.PI)q+=6.28319;s.dir+=q*(1-Math.exp(-d*14));if(s.dir>Math.PI)s.dir-=6.28319;if(s.dir<-Math.PI)s.dir+=6.28319}s.crouch=this.crouch?1:0;s.land=this.landT>0?clamp(this.landT*3,0,.8):0;
    s.pitch+=((this.mode=='ground'?clamp(this.pitch,-1.1,1.1):0)-s.pitch)*(1-Math.exp(-d*(this.bot?12:40)));s.turnV=this.tv_;s.dive=this.dive;s.bank=this.bank;const go=(k:string,t:number,r=9)=>{(s as any)[k]+=(t-(s as any)[k])*(1-Math.exp(-d*r))};const up=!b.on&&this.mode=='ground';go('air',this.vault?1:up?(b.vy>1?.75:.5):0,this.vault||up?9:12);go('fall',this.mode=='fall'?1:0,this.mode=='fall'?5:this.mode=='chute'?2.6:7);go('chute',this.mode=='chute'?1:0,this.mode=='chute'?2.4:6);go('sit',this.car?1:0,30);go('swim',this.sw?1:0,6);
    s.aim=!this.em&&(this.aim||this.fire||G.t-this.fireAt<.8)?1:0;s.reload=this.rel>0?1-this.rel/this.relT:0;s.recoil=this.rec;s.heal=this.heal?1:0;s.gun.visible=!this.em&&this.mode=='ground'&&!this.sw&&!this.car&&this.throwT<=0;s.bag.visible=this.bag;s.throwT=this.throwT;if(this.em)s.emT=this.emT;if(this.dist<46){const o=this.slots.findIndex((q,i)=>q&&i<2&&(i!=this.cur||this.em>0)),g=o>=0?this.slots[o]!.g.id:'',k=g+(this.bag?1:0);if(k!=s.bk)s.setBack(k,g?gunMesh(g):null,this.bag)}s.update(d);s.fresh=true}
  fireAt=-9;gy=0;gvy=0;
}
const SP=new THREE.Sphere(),t3_=new THREE.Vector3(),t4_=new THREE.Vector3();
