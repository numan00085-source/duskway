import * as THREE from 'three';
import {edges,nodes,H,CR,LOTS,RAIL,roadGap,inLot,clamp,lerp,ss,rng,Line,dirs} from './net.js';
import {Bag} from './mat.js';
const RA={rd:4,rm:4},LA={gc:3};
// across a road, from the pavement edge outwards: [gap, height, material]
const TOWN=[[0,.004,'c'],[.02,.15,'c'],[.20,.155,'c'],[.20,.15,'g'],[1.45,.17,'g'],[1.45,.17,'p'],[3.0,.185,'p'],[3.0,.17,'g'],[6,.10,'g'],[16,-.34,'g']];
const MAINP=TOWN.map((p,i)=>i<5?[p[0],p[1],p[2]=='g'?'p':p[2]]:i<7?p:[p[0],p[1],'p']);MAINP.length=8;MAINP.push([3.0,.17,'p'],[4.6,.16,'p'],[4.6,.16,'g'],[16,-.34,'g']);
const dt=e=>e.k=='main'||e.k=='stp';
const LANE=[[0,.0,'v'],[1.4,-.035,'v'],[2.6,-.08,'v'],[2.6,-.08,'g'],[7,-.16,'g'],[14,-.36,'g']];
export const gapDrop=g=>.27*(1-ss(13.5,25,g));
/** height of whatever is under a wheel: kerbs and lots included */
export function build(M,rd,hi){
  const g=new THREE.Group(),bag=new Bag(M,300);const V=(x,z,y=0)=>[x,H(x,z)+y,z];
  const road=(P,mk,rk='road')=>{// strip of asphalt: P = [{x,z,nx,nz,s,hw}], mk(s) gives the marking numbers
    const L=[-1,-.5,0,.5,1];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],q=bag.get(rk,a.x,a.z,RA),v=q.p.length/3;for(const p of[a,b])for(const k of L){const l=k*p.hw,x=p.x+p.nx*l,z=p.z+p.nz*l;q.p.push(x,H(x,z)+(p.y||0),z);q.n.push(0,1,0);q.x.rd.push(l,p.s,p.hw,0);q.x.rm.push(...mk((a.s+b.s)/2))}for(let k=0;k<4;k++)q.i.push(v+k,v+5+k+1,v+5+k,v+k,v+k+1,v+5+k+1)}};
  const strip=(P,prof,maxG=99,free=1)=>{// P = points with outward normals
    for(let j=0;j<prof.length-1;j++){const A=prof[j],B=prof[j+1];if(A[2]!=B[2]||A[0]>=maxG)continue;const k={c:'curb',g:'lawn',v:'lawn',p:'pave'}[A[2]],gb=Math.min(B[0],maxG);const hb=lerp(A[1],B[1],(gb-A[0])/Math.max(1e-6,B[0]-A[0]));for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],at=k=='lawn'?LA:0;if(prof===LANE&&free){const gm=(A[0]+gb)/2,x=(a.x+b.x)/2+a.ox*gm,z=(a.z+b.z)/2+a.oz*gm;if(roadGap(x,z,3)<-.1||(gb>2&&(roadGap(a.x+a.ox*gb,a.z+a.oz*gb,3)<-.1)))continue}const q=bag.get(k,a.x,a.z,at),v=q.p.length/3;const dy=hb-A[1],dg=gb-A[0]||1e-3,l=Math.hypot(dy,dg);for(const[p,gg,h]of[[a,A[0],A[1]],[a,gb,hb],[b,A[0],A[1]],[b,gb,hb]]){const x=p.x+p.ox*gg,z=p.z+p.oz*gg;q.p.push(x,H(x,z)+h,z);q.n.push(-p.ox*dy/l,dg/l,-p.oz*dy/l);if(at){const gv=A[2]=='v'?(gg<.1?1:gg<2?.9:.35):(gg<3&&prof===LANE?.35:0);q.x.gc.push(gv,0,0)}else if(k=='curb'){q.u.push(p.s/2,h*2+gg);q.c.push(1,1,1)}}q.i.push(v,v+1,v+2,v+1,v+3,v+2)}}};
  const flip=P=>P.slice().reverse();
  // ---- roads
  const gaps=[];// openings in the kerb for driveways: {e,side,s0,s1}
  const cut=(x0,x1,z,side,name)=>{const q=edges.find(e=>e.name==name&&Math.min(e.a.x,e.b.x)<=x0&&Math.max(e.a.x,e.b.x)>=x1);if(q)gaps.push({e:q,side,s0:x0-q.a.x,s1:x1-q.a.x})};
  cut(68,78,0,-1,'North St');cut(307,333,0,1,'County Rd 12');
  for(const q of edges){const l=q.line,a=q.trimA,b=q.len-q.trimB,n=Math.max(2,Math.round((b-a)/(q.ctrl.length>2||q.len>400?6:12))),P=[],ramp=q.k=='ramp'||q.k=='xo';
    for(let i=0;i<=n;i++){const s=lerp(a,b,i/n),p=l.at(s);P.push({x:p.x,z:p.z,nx:-p.dz,nz:p.dx,s,hw:q.hw,y:ramp?-.012:0})}
    const on=q.name=='I-48 East ramp';const xs=s=>l.at(s).x;
    const mk=s=>{if(q.k=='blv'){const x=l.at(s).x,z=l.at(s).z;const gap=q.a.id=='B3'&&x>66||q.a.id=='B4'&&z>617&&x<506;return[q.lw,2,0,8+(gap?2:1)+3]}if(q.k=='xo')return[q.lw,1,0,s<30?8:8+1+3];if(q.k=='hwy'){const x=xs(s);const er=x<560?1:x<850?2:x<1900?1:x<1985?2:1;return[q.lw,3,0,8+1+3*er]}if(ramp){const x=xs(s);const el=on?(x>545?0:1):(x<1990?0:1);const er=1;return[q.lw,1,0,8+el+3*er]}return[q.lw,q.n,q.c=='dy'?1:q.c=='ds'?2:0,q.edge?1:0]};
    if(q.name=='County Rd 12'){const mk0=mk;road(P,s=>{const r=mk0(s);const p=l.at(s);if(Math.abs(l.bend(s))>.0016||s<120||s>q.len-160||Math.abs(p.z-RAIL.z)<110)r[2]=1;return r})}else road(P,mk,ramp?'ramp':'road');
    for(const sd of[1,-1]){if(q.k=='hwy'&&sd>0){}const W=q.walk?(dt(q)?MAINP:TOWN):LANE;let Q=P.map(p=>({x:p.x+p.nx*q.hw*sd,z:p.z+p.nz*q.hw*sd,ox:p.nx*sd,oz:p.nz*sd,s:p.s}));if(sd<0)Q=flip(Q);
      const gp=gaps.filter(k=>k.e===q&&k.side===sd);let runs=[Q];
      if(gp.length){const f=[];for(const k of gp)f.push(k);runs=[];const pt=s=>{const p=l.at(s);return{x:p.x-p.dz*q.hw*sd,z:p.z+p.dx*q.hw*sd,ox:-p.dz*sd,oz:p.dx*sd,s}};let s=a;for(const k of f.sort((x,y)=>x.s0-y.s0)){runs.push([s,k.s0]);s=k.s1}runs.push([s,b]);runs=runs.map(([u,v])=>{const m=Math.max(1,Math.round((v-u)/8)),r=[];for(let i=0;i<=m;i++)r.push(pt(lerp(u,v,i/m)));return sd<0?r.reverse():r})}
      const mx=q.k=='ramp'||q.k=='hwy'||q.k=='xo'||q.k=='blv'?14:99;for(const r of runs)strip(r,W,mx)}}
  // ---- crossings
  for(const k in nodes){const n=nodes[k];if(!n.box)continue;const L=n.legs.map(l=>{const h=l.e.hw,t=l.trim;return{l,an:Math.atan2(l.dz,l.dx),R:[n.x+l.dx*t-l.dz*h,n.z+l.dz*t+l.dx*h],L:[n.x+l.dx*t+l.dz*h,n.z+l.dz*t-l.dx*h]}}).sort((a,b)=>a.an-b.an);const ring=[];
    for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];let da=b.an-a.an;if(da<=0)da+=Math.PI*2;ring.push(a.L,a.R);const p0=a.R,p3=b.L;let C;
      if(Math.abs(da-Math.PI)<.2)C=[p0,p3];else{// meeting point of both edges
        const A=a.l,B=b.l,dt=A.dx*B.dz-A.dz*B.dx,t=((p3[0]-p0[0])*B.dz-(p3[1]-p0[1])*B.dx)/dt,m=[p0[0]+A.dx*t,p0[1]+A.dz*t],K=.5523,p1=[lerp(p0[0],m[0],K),lerp(p0[1],m[1],K)],p2=[lerp(p3[0],m[0],K),lerp(p3[1],m[1],K)];C=[];for(let q=0;q<=8;q++){const u=q/8,v=1-u;C.push([v*v*v*p0[0]+3*v*v*u*p1[0]+3*v*u*u*p2[0]+u*u*u*p3[0],v*v*v*p0[1]+3*v*v*u*p1[1]+3*v*u*u*p2[1]+u*u*u*p3[1]])}}
      for(let q=1;q<C.length-1;q++)ring.push(C[q]);const ln=new Line(C);const inner=da<Math.PI-.2;// outward = away from the crossing
      const Q=C.map((c,q)=>{let ox=-ln.dz[q],oz=ln.dx[q];if((c[0]-n.x)*ox+(c[1]-n.z)*oz<0){ox=-ox;oz=-oz}return{x:c[0],z:c[1],ox,oz,s:ln.s[q]}});const town=a.l.e.walk&&b.l.e.walk,W=town?(dt(a.l.e)||dt(b.l.e)?MAINP:TOWN):LANE;
      // the winding must match the sides of the roads
      const w=(Q[1].x-Q[0].x)*Q[0].oz-(Q[1].z-Q[0].z)*Q[0].ox;strip(w>0?Q:flip(Q),W,inner?CR-.05:99)}
    n.ring=ring.slice();
    // the middle, as a fan
    const q=bag.get('road',n.x,n.z,RA),v=q.p.length/3;const put=(x,z)=>{q.p.push(x,H(x,z),z);q.n.push(0,1,0);q.x.rd.push(0,0,99,0);q.x.rm.push(0,0,0,0)};put(n.x,n.z);for(const p of ring)put(p[0],p[1]);for(let i=0;i<ring.length;i++)q.i.push(v,v+1+(i+1)%ring.length,v+1+i)}
  // ---- parking lots
  for(const L of LOTS){const s=12;for(let x=L.x0;x<L.x1-.01;x+=s)for(let z=L.z0;z<L.z1-.01;z+=s){const x1=Math.min(L.x1,x+s),z1=Math.min(L.z1,z+s),q=bag.get('road',x,z,RA),v=q.p.length/3,y=L.id=='martin'||L.id=='gasin'?.012:.02;for(const[a,b]of[[x,z],[x1,z],[x,z1],[x1,z1]]){q.p.push(a,H(a,b)+y,b);q.n.push(0,1,0);q.x.rd.push(0,0,99,0);q.x.rm.push(0,0,0,0)}q.i.push(v,v+2,v+1,v+1,v+2,v+3)}
    if(L.id=='martin'||L.id=='gasin')continue;const R=[[L.x0,L.z0],[L.x1,L.z0],[L.x1,L.z1],[L.x0,L.z1],[L.x0,L.z0]];const skip=L.id=='yard'?[3,136,144]:L.id=='mart'?[2,68,78]:[0,307,333];
    const out=[[0,.02,'c'],[.02,.15,'c'],[.2,.155,'c'],[.2,.15,'g'],[4,.10,'g'],[L.id=='gas'?6:12,-.32,'g']];
    for(let i=0;i<4;i++){const[a,b]=[R[i],R[i+1]],ox=[0,1,0,-1][i],oz=[-1,0,1,0][i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let seg=[[0,l]];if(skip[0]==i){const c=i==0||i==2?(b[0]>a[0]?[skip[1]-a[0],skip[2]-a[0]]:[a[0]-skip[2],a[0]-skip[1]]):[a[1]-skip[2],a[1]-skip[1]];seg=[[0,c[0]],[c[1],l]]}for(const[u,w]of seg){const Q=[];const m=Math.ceil((w-u)/10);for(let k=0;k<=m;k++){const t=lerp(u,w,k/m)/l;Q.push({x:lerp(a[0],b[0],t),z:lerp(a[1],b[1],t),ox,oz,s:t*l})}strip(Q.reverse(),out)}}}
  // ---- paint: stop bars, crosswalks, arrows, letters
  const pt=(x,z,dx,dz,w,l,c=[.80,.80,.77])=>{// box of paint, dx/dz = along
    const rx=-dz,rz=dx,p=(a,b)=>V(x+dx*a*l/2+rx*b*w/2,z+dz*a*l/2+rz*b*w/2,.022);bag.quad('paint',p(-1,-1),p(-1,1),p(1,1),p(1,-1),{c})};
  const poly=(P,c=[.80,.80,.77])=>{const q=bag.get('paint',P[0][0],P[0][1]),v=q.p.length/3;for(const p of P){q.p.push(p[0],H(p[0],p[1])+.022,p[1]);q.n.push(0,1,0);q.u.push(0,0);q.c.push(...c)}const T=THREE.ShapeUtils.triangulateShape(P.map(p=>new THREE.Vector2(p[0],p[1])),[]);for(const t of T){const a=P[t[0]],b=P[t[1]],d=P[t[2]],cr=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);cr<0?q.i.push(v+t[0],v+t[1],v+t[2]):q.i.push(v+t[0],v+t[2],v+t[1])}};
  const ARW={s:[[-.09,0],[-.09,1.9],[-.32,1.9],[0,3],[.32,1.9],[.09,1.9],[.09,0]],r:[[-.09,0],[-.09,1.6],[.55,2.1],[.55,2.5],[1.15,1.95],[.55,1.35],[.55,1.75],[.09,1.35],[.09,0]]};
  const arrow=(x,z,dx,dz,k)=>{const m=k=='l'?-1:1;for(const s of k=='rs'?['s','r']:k=='ls'?['s','l']:[k]){const mm=s=='l'?-1:1;poly(ARW[s=='l'?'r':s].map(([a,b])=>[x+dx*(b-1.5)-dz*a*mm,z+dz*(b-1.5)+dx*a*mm]))}};
  for(const k in nodes){const n=nodes[k];if(!n.box)continue;for(const l of n.legs){const e=l.e,town=e.walk&&n.legs.filter(q=>q.e.walk).length>1;const inL=e.one?1:e.n;
      if(town&&(n.ctl=='light'||n.ctl=='all'||(n.ctl=='side'&&l.stops))){const d0=l.stop-4.7+2.3;for(let a=-e.hw+.45;a<e.hw-.2;a+=1.2)pt(n.x+l.dx*d0-l.dz*a,n.z+l.dz*d0+l.dx*a,l.dx,l.dz,.55,2.9)}
      if(l.stops){const w=e.one?e.lw:e.lw*e.n,o=e.one?0:w/2,d=l.stop;// traffic toward the crossing keeps right: that is the left side seen from the crossing
        pt(n.x+l.dx*d+l.dz*o,n.z+l.dz*d-l.dx*o,l.dz,-l.dx,.5,w-.25)}
      if(e.k=='main'&&n.ctl=='light')for(const s of[14,44]){const d=l.stop+s;for(const[i,a]of[[0,'l'],[1,'rs']]){const o=(i+.5)*e.lw;arrow(n.x+l.dx*d+l.dz*o,n.z+l.dz*d-l.dx*o,-l.dx,-l.dz,i==0&&s==14?'ls':a=='l'?'ls':a)}}}}
  for(let a=-3.4;a<3.8;a+=1.2)pt(-280+a,124.2,0,1,.55,2.9);pt(-281.75,121.2,1,0,.4,3.2);pt(-278.25,127.3,1,0,.4,3.2);
  // parking bays: painted T marks on Elm Street, rows in the lots
  const bays=[];for(const q of edges)if(q.park){const y=q.a.z,x0=q.a.x+q.trimA+7,x1=q.b.x-q.trimB-7,m=Math.floor((x1-x0)/6.7),st=(x1-x0)/m;for(const sd of[1,-1])for(let i=0;i<=m;i++){const x=x0+i*st;pt(x,y+sd*(q.hw-1.2),0,1,.1,2.3);if(i<m)bays.push({x:x+st/2,z:y+sd*(q.hw-1.18),a:sd>0?Math.PI/2:-Math.PI/2,par:1,e:q,sd,l:st})}}
  const row=(x0,x1,z,d,gap=2.75,b=true)=>{const m=Math.floor((x1-x0)/gap);for(let i=0;i<=m;i++)pt(x0+i*gap,z,0,1,.1,5.2);if(b)for(let i=0;i<m;i++)bays.push({x:x0+(i+.5)*gap,z,a:d>0?Math.PI:0,l:gap})};
  row(24,60,-256.5,-1);row(86,126,-256.5,-1);row(24,60,-238,1);row(24,60,-232.8,-1);row(86,126,-238,1);row(86,126,-232.8,-1);row(24,60,-214,1);row(24,60,-208.8,-1);row(86,126,-214,1);row(86,126,-208.8,-1);for(const[a,b]of[[24,60],[86,126]])for(const z of[-235.4,-211.4])pt((a+b)/2,z,1,0,.1,b-a-1);
  // the practice lot: bays on the far side, a painted oval lane, a stop bar
  row(350,438,87.5,1,2.9);row(350,372,192.5,-1,2.9);
  const yard={bays:bays.filter(b=>b.x>345&&b.z>80)};
  // ---- land
  {const C=11,x0=-1560,x1=3560,z0=-1130,z1=860,nx=Math.round((x1-x0)/C),nz=Math.round((z1-z0)/C),hh=new Float32Array((nx+1)*(nz+1)),gc=new Float32Array((nx+1)*(nz+1)*3);const r=rng(5);
    // fields in the country
    const F=[];for(let i=0;i<46;i++){const x=lerp(480,3300,r()),z=lerp(-380,700,r()),w=90+r()*150,d=80+r()*120;F.push([x-w/2,z-d/2,x+w/2,z+d/2,r()<.5?.45:.9,r()<.5?1:0])}for(let i=0;i<14;i++){const x=lerp(-1400,-760,r()),z=lerp(-600,700,r());F.push([x-80,z-70,x+80,z+70,r()<.5?.45:.9,r()<.5?1:0])}
    for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+i*C,z=z0+j*C,k=j*(nx+1)+i,gp=roadGap(x,z,30);let y=H(x,z)-gapDrop(gp);if(inLot(x,z,14))y=Math.min(y,H(x,z)-.27);if(z<-775&&z>-800)y-=.9*Math.sin((z+775)/-25*3.14159);const far=Math.max(0,z<-820?(-820-z):0);y+=far*.045+ss(0,200,far)*4*Math.sin(x*.006);const fs=ss(560,860,z)*ss(13,30,gp);y+=fs*7;hh[k]=y;
      if(gp>16&&(x>470||x<-740))for(const f of F)if(x>f[0]&&x<f[2]&&z>f[1]&&z<f[3]){gc[k*3+1]=f[4];gc[k*3+2]=f[5];break}}
    land.hh=hh;Object.assign(land,{C,x0,z0,nx,nz});const T=20;for(let tj=0;tj<nz;tj+=T)for(let ti=0;ti<nx;ti+=T){const P=[],N=[],G=[],I=[];const w=Math.min(T,nx-ti),h=Math.min(T,nz-tj);for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){const a=ti+i,b=tj+j,k=b*(nx+1)+a;P.push(x0+a*C,hh[k],z0+b*C);const X=hh[b*(nx+1)+Math.max(0,a-1)]-hh[b*(nx+1)+Math.min(nx,a+1)],Z=hh[Math.max(0,b-1)*(nx+1)+a]-hh[Math.min(nz,b+1)*(nx+1)+a],l=Math.hypot(X,2*C,Z);N.push(X/l,2*C/l,Z/l);G.push(gc[k*3],gc[k*3+1],gc[k*3+2])}for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=j*(w+1)+i;I.push(a,a+w+1,a+1,a+1,a+w+1,a+w+2)}
      const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));q.setAttribute('gc',new THREE.Float32BufferAttribute(G,3));q.setIndex(I);const m=new THREE.Mesh(q,M.lawn);m.receiveShadow=true;m.matrixAutoUpdate=false;m.name='land';g.add(m)}}
  bag.make(g,{shadow:{}});
  return{g,bays,yard,gaps}}
export const land={};
/** height of the grass sheet itself */
export function landY(x,z){const{hh,C,x0,z0,nx,nz}=land,a=clamp((x-x0)/C,0,nx-.001),b=clamp((z-z0)/C,0,nz-.001),i=a|0,j=b|0,u=a-i,v=b-j,k=j*(nx+1)+i;return u+v<1?hh[k]+(hh[k+1]-hh[k])*u+(hh[k+nx+1]-hh[k])*v:hh[k+nx+2]+(hh[k+nx+1]-hh[k+nx+2])*(1-u)+(hh[k+1]-hh[k+nx+2])*(1-v)}
/** where a wheel or a foot stands near a town road: kerb and verge */
export function groundY(x,z){const g=roadGap(x,z,16);if(g<=0||inLot(x,z))return H(x,z);const town=x>-300&&x<300&&z>-160&&z<470&&!(z>156&&x>262)&&!(z>270&&x<-157);const P=town?TOWN:LANE;if(g<14){for(let i=0;i<P.length-1;i++)if(g>=P[i][0]&&g<=P[i+1][0]&&P[i+1][0]>P[i][0])return H(x,z)+lerp(P[i][1],P[i+1][1],(g-P[i][0])/(P[i+1][0]-P[i][0]))}return landY(x,z)}
