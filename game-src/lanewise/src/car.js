// How the car moves. Real units: metres, seconds, newtons. Forward is (sin a, cos a); left is positive.
import {clamp,lerp,ss,H,rng} from './net.js';
import {groundY} from './world.js';
import {solids} from './town.js';
const G=9.81,GEARS=[3.65,2.15,1.45,1.03,.80,.64],FIN=3.55;
const tq=n=>{const k=[[600,120],[1200,190],[2000,235],[3500,250],[4800,245],[5800,215],[6600,150]];for(let i=0;i<k.length-1;i++)if(n<k[i+1][0]||i==k.length-2)return Math.max(0,lerp(k[i][1],k[i+1][1],(n-k[i][0])/(k[i+1][0]-k[i][0])));return 0};
export const SPEC={sedan:{m:1540,iz:2650,a:1.36,b:1.52,h:.50,tr:1.62,wr:.368,pw:1,mu:1.0,cd:.36},suv:{m:1880,iz:3400,a:1.40,b:1.52,h:.66,tr:1.66,wr:.405,pw:1.12,mu:.95,cd:.55},hatch:{m:1220,iz:1850,a:1.18,b:1.30,h:.52,tr:1.52,wr:.352,pw:.78,mu:.97,cd:.40}};
export class Car{
  constructor(){this.set('sedan');this.reset(0,0,0)}
  set(k){this.k=k;this.p=SPEC[k];this.hx={sedan:.90,suv:.94,hatch:.88}[k];this.hz={sedan:2.28,suv:2.30,hatch:2.04}[k]}
  reset(x,z,a){Object.assign(this,{x,z,a,vx:0,vl:0,r:0,steer:0,sw:0,thr:0,brk:0,hb:false,gear:'P',gi:0,rpm:0,on:false,belt:false,ax:0,ay:0,pitch:0,pv:0,roll:0,rv:0,hv:0,hy:0,spin:0,shift:0,abs:0,slip:0,odo:0,px:x,pz:z,pa:a,hit:0,stall:0,sld:0,jx:0});this.y=groundY(x,z);this.gp=this.gr=0;this.py=this.y;return this}
  get v(){return Math.hypot(this.vx,this.vl)}
  /** t, b, s: pedals 0..1 and steering -1..1 (left +) as wanted by the driver */
  step(dt,t,b,s,hb,wet){const p=this.p,L=p.a+p.b;this.px=this.x;this.pz=this.z;this.pa=this.a;const v=Math.abs(this.vx);
    // ---- pedals move like a foot does
    const up=(c,w,u,d)=>c<w?Math.min(w,c+u*dt):Math.max(w,c-d*dt);this.thr=up(this.thr,this.on?t:0,this.thr<.45?2.6:.75,6);this.brk=up(this.brk,b,this.brk<.35?3.2:1.15,5);this.hb=hb;
    // ---- steering wheel: quick when slow, calm when fast, runs back by itself
    const lim=Math.min(.61,Math.atan(L*(wet?4.6:6.6)/Math.max(9,v*v))+.018);const want=s*lim,k=lerp(1.0,.30,ss(3,26,v)),rate=(Math.abs(want)<Math.abs(this.steer)||want*this.steer<0?1.55:1.0)*k*(.95+Math.abs(want-this.steer)*3.2);const d=want-this.steer;this.steer+=clamp(d*Math.min(1,9*dt),-rate*dt,rate*dt);this.sw=this.steer/.61;
    // ---- engine and gearbox
    let F=0;const wrpm=v/p.wr*9.549;let wheelF=0;
    if(this.on){const D=this.gear=='D',R=this.gear=='R';if(D||R){const g=R?3.3:GEARS[this.gi];const er=wrpm*g*FIN,free=780+this.thr*1750;let n=Math.max(er,lerp(free,er,ss(0,9,v)));if(this.shift>0){this.shift-=dt}else if(D){const upn=lerp(2050,5900,this.thr*this.thr*.9+this.thr*.1),dn=lerp(1150,3300,this.thr*this.thr);if(er>upn&&this.gi<5){this.gi++;this.shift=.24}else if(er<dn&&this.gi>0&&wrpm*GEARS[this.gi-1]*FIN<5200){this.gi--;this.shift=.16}}
        const cv=1+.85*(1-clamp(er/Math.max(1,n),0,1));let T=tq(n)*this.thr*cv*p.pw;T*=this.shift>0?.35:1;const lim2=n>6500?0:1;wheelF=T*lim2*g*FIN*.88/p.wr;
        // idle creep and engine braking
        const cr=1050*(1-clamp(v/2.3,0,1));wheelF+=cr*(1-this.thr);if(v>3)wheelF-=(1-Math.min(1,this.thr*8))*(16+n*.012)*g*FIN*.5/p.wr*.55;
        const max=p.mu*(wet?.68:1)*p.m*G*.62;this.sld=wheelF>max?1:0;wheelF=Math.min(wheelF,max);F+=R?-wheelF:wheelF;this.rpm+=(n-this.rpm)*Math.min(1,dt*(this.shift>0?14:9))}else{const n=780+this.thr*4800;this.rpm+=(n-this.rpm)*Math.min(1,dt*5)}}
    else this.rpm+=(0-this.rpm)*Math.min(1,dt*6);
    // ---- slope, air, rolling
    F-=p.m*G*Math.sin(this.gp||0);F-=Math.sign(this.vx)*(p.cd*1.35*v*v+(v>.05?165+v*2:0));
    // ---- brakes
    const mu=p.mu*(wet?.68:1);let B=this.brk*(1.02*p.m*G);this.abs=B>mu*p.m*G&&v>2.5?1:0;B=Math.min(B,mu*p.m*G*.97);if(hb)B=Math.max(B,Math.min(mu*.42*p.m*G,B+4200));if(this.gear=='P')B=Math.max(B,9000);
    let ax=F/p.m;const bd=B/p.m;let still=false;
    if(v<bd*dt+Math.abs(ax)*dt+.004&&Math.abs(ax)<=bd){ax=-this.vx/dt;still=true}else ax-=Math.sign(this.vx||ax)*bd;
    // ---- tyres
    const dl=this.steer,vv=Math.max(v,.8);const lat=(al,Fz,m)=>{const B0=9.5,C=1.45,D=m*Fz;return D*Math.sin(C*Math.atan(B0*al))};const wt=clamp(this.ax*p.h/(G*L),-.28,.28);const Zf=p.m*G*(p.b/L-wt),Zr=p.m*G*(p.a/L+wt);let nvl,nr,ay;
    const kin=this.vx*Math.tan(dl)/L,kd=this.vx>0?ss(2.5,6,v):0;
    {const af=dl-Math.atan2(this.vl+p.a*this.r,vv),ar=-Math.atan2(this.vl-p.b*this.r,vv);const use=Math.min(1,Math.abs(ax)/(mu*G)),gf=Math.sqrt(Math.max(.12,1-use*use*.85)),Ff=lat(af,Zf,mu*gf),Fr=lat(ar,Zr,mu*(hb&&v>3?.45:1.06)*gf);this.slip=Math.max(Math.abs(af),Math.abs(ar))*kd;ay=(Ff*Math.cos(dl)+Fr)/p.m;nvl=this.vl+(ay-this.vx*this.r)*dt;nr=this.r+(p.a*Ff*Math.cos(dl)-p.b*Fr)/p.iz*dt;if(kd>0)ax-=Ff*Math.sin(dl)/p.m*kd}
    this.vl=lerp(kin*p.b,nvl,kd);this.r=lerp(kin,nr,kd);if(still){this.r=0;this.vl=0}
    this.vx+=ax*dt;if(still)this.vx=0;const A=this.vx*this.r;this.ax+=((still?0:ax)-this.ax)*Math.min(1,dt*10);this.ay+=(A-this.ay)*Math.min(1,dt*10);this.jx=ax;
    this.a+=this.r*dt;const sn=Math.sin(this.a),cs=Math.cos(this.a);this.x+=(sn*this.vx+cs*this.vl)*dt;this.z+=(cs*this.vx-sn*this.vl)*dt;this.spin+=this.vx/p.wr*dt;this.odo+=v*dt;
    // ---- body on its springs
    const pt=clamp(-this.ax*.0068,-.05,.05),rt=clamp(this.ay*.0072,-.06,.06);this.pv+=((pt-this.pitch)*78-this.pv*8.6)*dt;this.pitch+=this.pv*dt;this.rv+=((rt-this.roll)*70-this.rv*8.2)*dt;this.roll+=this.rv*dt}
  /** height and tilt from the ground under the four wheels, once per picture */
  settle(dt){const p=this.p,sn=Math.sin(this.a),cs=Math.cos(this.a),w=p.tr/2,q=(f,l)=>groundY(this.x+sn*f+cs*l,this.z+cs*f-sn*l),A=q(p.a,w),B=q(p.a,-w),C=q(-p.b,w),D=q(-p.b,-w);const y=(A+B+C+D)/4,gp=Math.atan(((A+B)-(C+D))/2/(p.a+p.b)),gr=Math.atan(((A+C)-(B+D))/2/p.tr);const k=1-Math.exp(-dt*(6+this.v*1.6));const oy=this.y;this.y+=(y-this.y)*Math.min(1,k*1.6);this.gp+=(gp-this.gp)*k;this.gr+=(gr-this.gr)*k;const hv=(this.y-oy)/Math.max(dt,.001);this.hv+=((-this.hy)*90-this.hv*9-(hv-(this.lh||0))*1.2/Math.max(dt,.004)*.12)*dt;this.lh=hv;this.hy=clamp(this.hy+this.hv*dt,-.06,.06)}
}
// ---------- walls, posts and other cars ----------
const CS=30,SG=new Map();let made=false;const kk=(a,b)=>a*8192+b;
export function gridSolids(){SG.clear();for(const s of solids){const R=s.R||Math.hypot(s.hx,s.hz);for(let a=Math.floor((s.x-R)/CS);a<=Math.floor((s.x+R)/CS);a++)for(let b=Math.floor((s.z-R)/CS);b<=Math.floor((s.z+R)/CS);b++){const k=kk(a,b);(SG.get(k)||SG.set(k,[]).get(k)).push(s)}}made=true}
export const solidsNear=(x,z)=>SG.get(kk(Math.floor(x/CS),Math.floor(z/CS)))||[];
/** overlap of two turned boxes: {nx,nz,d} pushes A away from B, or null */
export function boxHit(A,B){const ax=[[Math.sin(A.a),Math.cos(A.a)],[Math.cos(A.a),-Math.sin(A.a)],[Math.sin(B.a),Math.cos(B.a)],[Math.cos(B.a),-Math.sin(B.a)]],dx=A.x-B.x,dz=A.z-B.z;let best=1e9,n=null;for(const[x,z]of ax){const ext=(o)=>Math.abs((Math.sin(o.a)*x+Math.cos(o.a)*z)*o.hz)+Math.abs((Math.cos(o.a)*x-Math.sin(o.a)*z)*o.hx);const c=dx*x+dz*z,o=ext(A)+ext(B)-Math.abs(c);if(o<=0)return null;if(o<best){best=o;n=c<0?[-x,-z]:[x,z]}}return{nx:n[0],nz:n[1],d:best}}
function postHit(A,s){const dx=s.x-A.x,dz=s.z-A.z,sn=Math.sin(A.a),cs=Math.cos(A.a),f=dx*sn+dz*cs,l=dx*cs-dz*sn;const cf=clamp(f,-A.hz,A.hz),cl=clamp(l,-A.hx,A.hx);let ef=f-cf,el=l-cl,d=Math.hypot(ef,el);if(d>s.R)return null;if(d<1e-4){const pf=A.hz-Math.abs(f),pl=A.hx-Math.abs(l);if(pf<pl){ef=Math.sign(f)||1;el=0;d=-pf}else{ef=0;el=Math.sign(l)||1;d=-pl}return{nx:-(ef*sn+el*cs),nz:-(ef*cs-el*sn),d:s.R-d}}return{nx:-(ef*sn+el*cs)/d,nz:-(ef*cs-el*sn)/d,d:s.R-d}}
/** pushes the car out of what it touches; gives the hardest knock {v, s} */
export function collide(c,others){let hit=null;const act=(h,s,ov,mass)=>{c.x+=h.nx*h.d;c.z+=h.nz*h.d;const sn=Math.sin(c.a),cs=Math.cos(c.a);let wx=sn*c.vx+cs*c.vl,wz=cs*c.vx-sn*c.vl;const rx=wx-(ov?ov[0]:0),rz=wz-(ov?ov[1]:0),vn=rx*h.nx+rz*h.nz;if(vn<0){const j=-vn*1.18*mass;wx+=h.nx*j;wz+=h.nz*j;const tx=-h.nz,tz=h.nx,vt=rx*tx+rz*tz;wx-=tx*vt*.12*mass;wz-=tz*vt*.12*mass;c.vx=wx*sn+wz*cs;c.vl=wx*cs-wz*sn;const side=h.nx*cs-h.nz*sn;c.r+=clamp(side*vn*.10,-1.1,1.1)*mass;c.pv+=clamp(-vn*.03,-.3,.3);if(!hit||-vn>hit.v)hit={v:-vn,s}}};
  for(const s of solidsNear(c.x,c.z)){if(Math.abs(s.x-c.x)>(s.hx||0)+(s.hz||0)+6||Math.abs(s.z-c.z)>(s.hx||0)+(s.hz||0)+6)continue;const h=s.R?postHit(c,s):boxHit(c,{x:s.x,z:s.z,a:s.r,hx:s.hx,hz:s.hz});if(h)act(h,s,null,s.soft?.25:1)}
  for(const o of others){if(Math.abs(o.x-c.x)>9||Math.abs(o.z-c.z)>9)continue;const h=boxHit(c,o);if(h)act(h,o,[Math.sin(o.a)*(o.v||0),Math.cos(o.a)*(o.v||0)],o.cone?.02:o.fix?.9:.55)}return hit}
