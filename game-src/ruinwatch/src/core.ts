/** Ground heights, solid boxes, ray tests and body movement. No drawing here. */
export const HALF=600,CELL=5,N=240,SEA=0;
export const clamp=(v:number,a:number,b:number)=>v<a?a:v>b?b:v,lerp=(a:number,b:number,t:number)=>a+(b-a)*t,ss=(a:number,b:number,x:number)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export function rng(s:number){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hs=(x:number,y:number,s:number)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export function noise(x:number,y:number,s=0){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(hs(i,j,s)*(1-u)+hs(i+1,j,s)*u)*(1-v)+(hs(i,j+1,s)*(1-u)+hs(i+1,j+1,s)*u)*v}
export function fbm(x:number,y:number,o=4,s=0){let a=.5,r=0,n=0;for(let i=0;i<o;i++){r+=a*noise(x,y,s+i*7);n+=a;a*=.5;x=x*2.03+11.7;y=y*2.03+5.3}return r/n}
export const H=new Float32Array((N+1)*(N+1));
/** height of the drawn ground at x,z (same triangles as the mesh) */
export function ground(x:number,z:number){const fx=clamp((x+HALF)/CELL,0,N-.001),fz=clamp((z+HALF)/CELL,0,N-.001),i=fx|0,j=fz|0,u=fx-i,v=fz-j,k=j*(N+1)+i,a=H[k],b=H[k+1],c=H[k+N+1],d=H[k+N+2];return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v)}
export function slope(x:number,z:number){const e=2,dx=ground(x+e,z)-ground(x-e,z),dz=ground(x,z+e)-ground(x,z-e);return Math.hypot(dx,dz)/(2*e)}
/* solids: x0,y0,z0,x1,y1,z1,type  (type 0 box; 1..4 stairs rising toward +x,-x,+z,-z; 5 leaves nothing solid, only blocks sight) */
export const B:number[]=[];export const BS:number[]=[];const G=10,GW=Math.ceil(HALF*2/G);const grid:number[][]=[];for(let i=0;i<GW*GW;i++)grid.push([]);
export function solid(x0:number,y0:number,z0:number,x1:number,y1:number,z1:number,type=0,surf=0){const id=B.length/7;B.push(x0,y0,z0,x1,y1,z1,type);BS.push(surf);for(let i=gi(x0);i<=gi(x1);i++)for(let j=gi(z0);j<=gi(z1);j++)grid[j*GW+i].push(id);return id}
const gi=(v:number)=>clamp(Math.floor((v+HALF)/G),0,GW-1);
export function unsolid(id:number){const o=id*7;for(let i=gi(B[o]);i<=gi(B[o+3]);i++)for(let j=gi(B[o+2]);j<=gi(B[o+5]);j++){const c=grid[j*GW+i],k=c.indexOf(id);if(k>=0)c.splice(k,1)}}
const rampY=(o:number,x:number,z:number)=>{const t=B[o+6],u=t==1?(x-B[o])/(B[o+3]-B[o]):t==2?(B[o+3]-x)/(B[o+3]-B[o]):t==3?(z-B[o+2])/(B[o+5]-B[o+2]):(B[o+5]-z)/(B[o+5]-B[o+2]);return B[o+1]+(B[o+4]-B[o+1])*clamp(u,0,1)};
/** highest floor under a point, no higher than `top` */
export function floorAt(x:number,z:number,top:number,r=.22){let h=ground(x,z);if(h>top&&h>top+3)h=h;const i0=gi(x-r),i1=gi(x+r),j0=gi(z-r),j1=gi(z+r);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(const id of grid[j*GW+i]){const o=id*7;if(B[o+6]==5||(B[o+3]-B[o]<.56&&B[o+5]-B[o+2]<.56))continue;if(x+r<B[o]||x-r>B[o+3]||z+r<B[o+2]||z-r>B[o+5])continue;const y=B[o+6]?rampY(o,x,z):B[o+4];if(y<=top&&y>h)h=y}return h}
/** everything built on the ground is taken away, so another island can be laid out */
export function wipe(){B.length=0;BS.length=0;for(const g of grid)g.length=0;NAV.fill(0);FL.fill(-99);H.fill(-9)}
export interface Body{x:number;y:number;z:number;vx:number;vy:number;vz:number;on:boolean;h:number;r:number;hit?:number}
const STEP=.5;
export function moveBody(b:Body,dt:number){
  b.hit=0;const n=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vz)*dt/.25));const sx=b.vx*dt/n,sz=b.vz*dt/n;
  for(let k=0;k<n;k++){b.x+=sx;push(b,0,sx);b.z+=sz;push(b,1,sz)}
  b.x=clamp(b.x,-HALF+3,HALF-3);b.z=clamp(b.z,-HALF+3,HALF-3);
  b.vy-=19*dt;if(b.vy<-55)b.vy=-55;const ny=b.y+b.vy*dt;
  if(b.vy>0){const c=ceil(b.x,b.z,b.y+b.h,b.r);if(ny+b.h>c){b.vy=0;b.y=c-b.h-.01}else b.y=ny;b.on=false}
  else{const f=floorAt(b.x,b.z,b.y+(b.on?STEP:.34),b.r*.7);const gl=b.on?.42:0;if(ny<=f+gl){const drop=b.vy;b.y=b.on?f>b.y?Math.min(f,b.y+Math.max(dt*5.5,(f-b.y)*Math.min(1,dt*16))):Math.max(f,b.y-Math.max(dt*7,(b.y-f)*Math.min(1,dt*18))):f>b.y?b.y:f;b.hit=b.on?0:-drop;b.on=true;b.vy=0}else{b.y=ny;b.on=false}}
}
function ceil(x:number,z:number,from:number,r:number){let c=1e9;for(let i=gi(x-r);i<=gi(x+r);i++)for(let j=gi(z-r);j<=gi(z+r);j++)for(const id of grid[j*GW+i]){const o=id*7;if(B[o+6])continue;if(x+r*.7<B[o]||x-r*.7>B[o+3]||z+r*.7<B[o+2]||z-r*.7>B[o+5])continue;if(B[o+1]>=from-.3&&B[o+1]<c)c=B[o+1]}return c}
/** slide sideways without gravity (used under the parachute) */
export function slide(b:Body,dx:number,dz:number){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.25));for(let k=0;k<n;k++){b.x+=dx/n;push(b,0,dx/n);b.z+=dz/n;push(b,1,dz/n)}b.x=clamp(b.x,-HALF+3,HALF-3);b.z=clamp(b.z,-HALF+3,HALF-3)}
function push(b:Body,ax:number,d:number){const r=b.r,STEP=b.on?.5:.30;for(let i=gi(b.x-r);i<=gi(b.x+r);i++)for(let j=gi(b.z-r);j<=gi(b.z+r);j++)for(const id of grid[j*GW+i]){const o=id*7;if(B[o+6])continue;
  if(b.x+r<=B[o]||b.x-r>=B[o+3]||b.z+r<=B[o+2]||b.z-r>=B[o+5]||b.y+STEP>=B[o+4]||b.y+b.h<=B[o+1])continue;
  // leave by the near side; a stuck body is moved out the short way
  const a=ax?b.z:b.x,lo=B[o+(ax?2:0)],hi=B[o+(ax?5:3)];let to:number;if(d>0)to=lo-r-.001;else if(d<0)to=hi+r+.001;else continue;if(Math.abs(to-a)>Math.abs(d)+.12){const p=[b.x-(B[o]-r),B[o+3]+r-b.x,b.z-(B[o+2]-r),B[o+5]+r-b.z],m=Math.min(...p);if(m==p[0])b.x=B[o]-r-.001;else if(m==p[1])b.x=B[o+3]+r+.001;else if(m==p[2])b.z=B[o+2]-r-.001;else b.z=B[o+5]+r+.001;continue}
  if(ax){b.z=to;b.vz*=.0}else{b.x=to;b.vx*=.0}}}
/** first thing hit by a ray. Returns distance or max; details in RAY */
export const RAY={t:0,nx:0,ny:0,nz:0,id:-1,thick:false};
export function ray(x:number,y:number,z:number,dx:number,dy:number,dz:number,max:number,sight=false){
  let best=max;RAY.id=-1;RAY.nx=0;RAY.ny=1;RAY.nz=0;
  const ix=1/(Math.abs(dx)<1e-9?1e-9*(dx<0?-1:1):dx),iy=1/(Math.abs(dy)<1e-9?1e-9*(dy<0?-1:1):dy),iz=1/(Math.abs(dz)<1e-9?1e-9*(dz<0?-1:1):dz);
  let ci=Math.floor((x+HALF)/G),cj=Math.floor((z+HALF)/G);const si=dx>0?1:-1,sj=dz>0?1:-1;let ti=((ci+(dx>0?1:0))*G-HALF-x)*ix,tj=((cj+(dz>0?1:0))*G-HALF-z)*iz;const di=Math.abs(G*ix),dj=Math.abs(G*iz);let t=0;/* exactly along a grid line: never leave that row */if(Math.abs(dx)<1e-9)ti=Infinity;if(Math.abs(dz)<1e-9)tj=Infinity;
  while(t<best){
    if(ci>=0&&cj>=0&&ci<GW&&cj<GW)for(const id of grid[cj*GW+ci]){const o=id*7,ty=B[o+6];if(ty==5&&!sight)continue;if(RAY.thick&&B[o+3]-B[o]<.6&&B[o+5]-B[o+2]<.6)continue;
      let a=(B[o]-x)*ix,b=(B[o+3]-x)*ix;let n0=Math.min(a,b),f=Math.max(a,b),ax=0;a=(B[o+1]-y)*iy;b=(B[o+4]-y)*iy;const m1=Math.min(a,b);if(m1>n0){n0=m1;ax=1}f=Math.min(f,Math.max(a,b));a=(B[o+2]-z)*iz;b=(B[o+5]-z)*iz;const m2=Math.min(a,b);if(m2>n0){n0=m2;ax=2}f=Math.min(f,Math.max(a,b));
      if(n0>f||f<0||n0>=best)continue;
      if(ty&&ty<5){// stairs: walk through the slab
        let hit=-1;const s0=Math.max(0,n0);for(let k=0;k<=8;k++){const q=s0+(f-s0)*k/8;const yy=y+dy*q,ry=rampY(o,x+dx*q,z+dz*q);if(yy<ry&&yy>ry-.35){hit=q;break}}if(hit>=0&&hit<best){best=hit;RAY.id=id;RAY.nx=0;RAY.ny=1;RAY.nz=0}continue}
      if(n0<0)continue;best=n0;RAY.id=id;RAY.nx=ax==0?-Math.sign(dx):0;RAY.ny=ax==1?-Math.sign(dy):0;RAY.nz=ax==2?-Math.sign(dz):0}
    if(ti<tj){t=ti;ti+=di;ci+=si}else{t=tj;tj+=dj;cj+=sj}
    if((ci<0&&si<0)||(cj<0&&sj<0)||(ci>=GW&&si>0)||(cj>=GW&&sj>0))break;
  }
  // ground
  let p=0,st=1.2;const lim=Math.min(best,max);let pd=y-ground(x,z);while(p<lim){const q=Math.min(lim,p+st),d=y+dy*q-ground(x+dx*q,z+dz*q);if(d<0){let a=p,b=q;for(let k=0;k<7;k++){const m=(a+b)/2;if(y+dy*m-ground(x+dx*m,z+dz*m)<0)b=m;else a=m}if(b<best){best=b;RAY.id=-2;const gx=x+dx*b,gz=z+dz*b,e=1;const nx=ground(gx-e,gz)-ground(gx+e,gz),nz=ground(gx,gz-e)-ground(gx,gz+e),l=Math.hypot(nx,2*e,nz);RAY.nx=nx/l;RAY.ny=2*e/l;RAY.nz=nz/l}break}pd=d;p=q;st=Math.max(1.2,Math.min(14,d*.55))}
  RAY.t=best;return best}
export const sees=(ax:number,ay:number,az:number,bx:number,by:number,bz:number)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,l=Math.hypot(dx,dy,dz);return l<.01||ray(ax,ay,az,dx/l,dy/l,dz/l,l,true)>=l-.05};
/** walking grid for the bots: 1 m cells, 1 = blocked */
export const NW=1200,NAV=new Uint8Array(NW*NW);
export function* buildNav():Generator<void>{
  for(let j=0;j<NW;j++){if(j%40==0)yield;for(let i=0;i<NW;i++){const x=i-HALF+.5,z=j-HALF+.5,h=ground(x,z);if((h<SEA-.6||slope(x,z)>1.15)&&FL[j*NW+i]<h+.1)NAV[j*NW+i]=1}}
  for(let o=0;o<B.length;o+=7){if(o%2800==0)yield;if(B[o+6]==5)continue;const x0=B[o]-.30,x1=B[o+3]+.30,z0=B[o+2]-.30,z1=B[o+5]+.30;for(let j=Math.max(0,Math.floor(z0+HALF+.5));j<=Math.min(NW-1,Math.floor(z1+HALF-.5));j++)for(let i=Math.max(0,Math.floor(x0+HALF+.5));i<=Math.min(NW-1,Math.floor(x1+HALF-.5));i++){const x=i-HALF+.5,z=j-HALF+.5,g=ground(x,z);let f=g;/* floors of houses count as ground */if(FL[j*NW+i]>g)f=FL[j*NW+i];if(B[o+4]>f+STEP&&B[o+1]<f+1.7)NAV[j*NW+i]=1}}
}
export const FL=new Float32Array(NW*NW).fill(-99);
const OPEN:number[]=[];const gs=new Float32Array(NW*NW),mk=new Int32Array(NW*NW),from=new Int32Array(NW*NW);let tag=0;
/** short path between two points on the walking grid; null when none is found cheaply */
export function path(ax:number,az:number,bx:number,bz:number,lim=2600):number[]|null{
  const c=(v:number)=>clamp(Math.floor(v+HALF),0,NW-1);let s=c(az)*NW+c(ax),e=c(bz)*NW+c(bx);if(NAV[e]){let f=-1;for(let r=1;r<5&&f<0;r++)for(let a=0;a<12;a++){const k=c(bz+Math.sin(a/12*6.283)*r)*NW+c(bx+Math.cos(a/12*6.283)*r);if(!NAV[k]){f=k;break}}if(f<0)return null;e=f}
  tag++;const ex=e%NW,ez=(e/NW)|0;const hq=(k:number)=>{const dx=Math.abs(k%NW-ex),dz=Math.abs(((k/NW)|0)-ez);return Math.max(dx,dz)+.41*Math.min(dx,dz)};
  // small binary heap
  const hk:number[]=[s],hv:number[]=[hq(s)];gs[s]=0;mk[s]=tag;from[s]=-1;let n=0;
  const up=(i:number)=>{while(i){const p=(i-1)>>1;if(hv[p]<=hv[i])break;const a=hv[p],b=hk[p];hv[p]=hv[i];hk[p]=hk[i];hv[i]=a;hk[i]=b;i=p}};
  while(hk.length&&n++<lim){const k=hk[0],lk=hk.pop()!,lv=hv.pop()!;if(hk.length){hk[0]=lk;hv[0]=lv;let i=0;for(;;){let l=2*i+1;if(l>=hk.length)break;if(l+1<hk.length&&hv[l+1]<hv[l])l++;if(hv[l]>=hv[i])break;const a=hv[l],b=hk[l];hv[l]=hv[i];hk[l]=hk[i];hv[i]=a;hk[i]=b;i=l}}
    if(k==e){const o:number[]=[];let q=k;while(q>=0){o.push((q%NW)-HALF+.5,((q/NW)|0)-HALF+.5);q=from[q]}const r:number[]=[];for(let i=o.length-2;i>=0;i-=2)r.push(o[i],o[i+1]);
      const u:number[]=[];let i=0;while(i<r.length-2){let j=Math.min(r.length-2,i+44);while(j>i+2&&!clear(r[i],r[i+1],r[j],r[j+1]))j-=2;u.push(r[j],r[j+1]);i=j}return u.length?u:[bx,bz]}
    const x=k%NW,z=(k/NW)|0;for(let d=0;d<8;d++){const dx=[1,-1,0,0,1,1,-1,-1][d],dz=[0,0,1,-1,1,-1,1,-1][d],nx=x+dx,nz=z+dz;if(nx<0||nz<0||nx>=NW||nz>=NW)continue;const q=nz*NW+nx;if(NAV[q])continue;if(d>3&&(NAV[z*NW+nx]||NAV[nz*NW+x]))continue;const g=gs[k]+(d>3?1.41:1);if(mk[q]!=tag||g<gs[q]-.001){mk[q]=tag;gs[q]=g;from[q]=k;hk.push(q);hv.push(g+hq(q));up(hk.length-1)}}}
  return null}
export function clear(ax:number,az:number,bx:number,bz:number){const l=Math.hypot(bx-ax,bz-az),n=Math.ceil(l*2);for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;if(NAV[clamp(Math.floor(z+HALF),0,NW-1)*NW+clamp(Math.floor(x+HALF),0,NW-1)])return false}return true}
