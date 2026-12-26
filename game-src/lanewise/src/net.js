// The map: town, homes, country road, interstate. x = east, z = south, metres. Everybody drives on the right.
export const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export const MPH=2.23694,FT=3.28084;
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/** the height of the land: flat in town, long soft hills outside */
export function H(x,z){const d=Math.max(Math.max(-470-x,x-470),Math.max(-370-z,z-520),0),m=ss(0,260,d);if(!m)return 0;const n=ss(-560,-660,z);return .74*m*(4.6*Math.sin(x*.0088+.4)*Math.cos(z*.0062)+2.5*Math.sin(x*.0171+z*.0094+1)*(1-n*.6)+1.5*Math.sin(z*.013+x*.004))*(1-.35*n)}
const K={main:{lw:3.5,n:2,hw:7.4,walk:1,lim:30,c:'dy'},st:{lw:3.5,n:1,hw:3.9,walk:1,lim:25,c:'dy'},stp:{lw:3.5,n:1,hw:6.1,walk:1,lim:25,c:'dy',park:1},res:{lw:3.6,n:1,hw:4.2,walk:1,lim:25,c:'no'},cty:{lw:3.65,n:1,hw:4.7,lim:55,c:'ds',edge:1},dep:{lw:3.65,n:1,hw:4.7,lim:35,c:'dy',edge:1},riv:{lw:3.65,n:1,hw:4.5,lim:40,c:'dy',edge:1},ramp:{lw:4.4,n:1,hw:3.9,one:1,lim:45,c:'no',edge:1},blv:{lw:3.6,n:2,hw:4.75,one:1,lim:45,c:'no',edge:1},xo:{lw:4.6,n:1,hw:3.6,one:1,lim:20,c:'no',edge:1},hwy:{lw:3.66,n:3,hw:8.3,one:1,lim:70,c:'no',edge:1},drv:{lw:3.4,n:1,hw:3.6,walk:0,lim:15,c:'no'}};
const T={N1:[-280,-140],N2:[-140,-140,'all'],N3:[0,-140,'light'],N4:[140,-140,'all'],N5:[280,-140],M1:[-280,0,'side','NS'],M2:[-140,0,'light'],M3:[0,0,'light'],M4:[140,0,'light'],M5:[280,0,'side','NS'],E1:[-280,140],E2:[-140,140,'all'],E3:[0,140,'side','N'],E4:[140,140,'all'],E5:[280,140,'side','S'],R2:[-140,290,'side','EW'],R4:[140,290,'side','W'],J:[0,-330,'side','W'],W:[1.83,-600,'join'],D:[340,140,'open'],X:[2260,-560,'side','N'],S1:[3100,-540,'sink'],HS:[-1500,-760,'sink'],HA:[880,-760,'join'],HB:[1900,-760,'join'],HE:[3500,-760,'sink'],
// the boulevard south of town: two one-way roads with grass between them, and turnarounds for the Michigan left
BW:[-262,600,'join'],B1:[70,620,'side','N'],B2:[280,580,'side','N'],B3:[112,580,'join'],B4:[462,620,'join'],B5:[504,580,'side','S']};
export const nodes={};for(const k in T)nodes[k]={id:k,x:T[k][0],z:T[k][1],ctl:T[k][2]||'none',sides:T[k][3]||'',legs:[]};
export const edges=[];
const e=(a,b,k,name,mid=[],o={})=>{const q={id:edges.length,a:nodes[a],b:nodes[b],k,name,...K[k],...o,ctrl:[[nodes[a].x,nodes[a].z],...mid,[nodes[b].x,nodes[b].z]]};edges.push(q);return q};
const st=['1','2','3','4','5'],AV=['School St','Center Ave','Depot Ave','Orchard Ave','Mill St'];
for(let i=0;i<4;i++){e('N'+st[i],'N'+st[i+1],'st','North St');e('M'+st[i],'M'+st[i+1],'main','Main St');e('E'+st[i],'E'+st[i+1],'stp','Elm St')}
for(let i=0;i<5;i++){e('N'+st[i],'M'+st[i],i==2?'st':'st',AV[i]);e('M'+st[i],'E'+st[i],'st',AV[i],[],i==0?{lim:25,school:1}:{})}
e('E2','R2','res','Center Ave');e('E4','R4','res','Orchard Ave');e('R2','R4','res','Oak Dr');e('R2','R4','res','Willow Loop',[[-140,350],[-128,398],[-92,438],[-40,452],[40,452],[92,438],[128,398],[140,350]]);
e('N3','J','dep','Depot Ave');e('J','W','dep','Depot Ave',[[0,-420],[.6,-520]]);
e('M1','J','riv','River Rd',[[-360,0],[-480,0],[-600,-14],[-680,-70],[-706,-160],[-676,-250],[-590,-312],[-480,-330],[-300,-330],[-120,-330]]);
e('E5','D','drv','School lot');
e('M5','X','cty','County Rd 12',[[360,0],[520,0],[680,14],[860,44],[1040,14],[1240,-62],[1480,-40],[1740,42],[1990,30],[2160,-56],[2245,-180],[2260,-320],[2260,-440]]);
e('X','S1','cty','County Rd 12',[[2360,-560],[2600,-540],[2850,-540]]);
e('W','HA','ramp','I-48 East ramp',[[1.83,-642],[18,-692],[70,-728],[160,-744],[290,-751],[400,-752.7],[600,-752.7],[790,-752.7]]);
e('HB','X','ramp','Exit 9',[[1990,-752.6],[2080,-749],[2165,-728],[2226,-690],[2255,-640],[2258.2,-600]]);
e('E5','B2','riv','Mill St',[],{lim:35});e('R2','BW','riv','Lakeland Dr',[[-215,290],[-300,316],[-372,378],[-398,460],[-384,540],[-330,588],[-290,600]],{lim:35});
{const L='Lakeland Blvd';e('BW','B1','blv',L,[[-225,606],[-190,616],[-150,620]]);e('B1','B4','blv',L,[[270,620]]);e('B4','B5','blv',L,[[560,620],[640,620],[690,619],[712,611],[720,600],[712,589],[690,581],[640,580],[560,580]]);e('B5','B2','blv',L);e('B2','B3','blv',L);e('B3','BW','blv',L,[[20,580],[-150,580],[-190,584],[-225,594]]);
 e('B3','B1','xo','Turnaround',[[96,582.6],[82,588],[73,597],[70,607]]);e('B4','B5','xo','Turnaround',[[478,617.4],[492,612],[501,603],[504,593]]);
 const X=edges.filter(q=>q.k=='xo');X[0].ctrl[0]=[116,581.8];X[1].ctrl[0]=[458,618.2];const W=edges.filter(q=>q.name==L);W[0].ctrl[0]=[-262,603.6];W[5].ctrl[W[5].ctrl.length-1]=[-262,596.4]}
e('HS','HA','hwy','I-48 East',[[-300,-760]]);e('HA','HB','hwy','I-48 East',[[1400,-760]]);e('HB','HE','hwy','I-48 East',[[2700,-760]]);
// ramps meet the right lane of the interstate, so their ends are moved there
{const on=edges.find(q=>q.name=='I-48 East ramp'),of=edges.find(q=>q.name=='Exit 9');on.ctrl[on.ctrl.length-1]=[880,-756.34];of.ctrl[0]=[1900,-756.34];of.ctrl[of.ctrl.length-1]=[2258.2,-560]}
function smooth(P,step){if(P.length<3){const[a,b]=P,l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(l/step)),r=[];for(let i=0;i<=n;i++)r.push([lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n)]);return r}
  const r=[],g=(i)=>P[clamp(i,0,P.length-1)];for(let i=0;i<P.length-1;i++){const p1=P[i],p2=P[i+1],p0=i?P[i-1]:[2*p1[0]-p2[0],2*p1[1]-p2[1]],p3=i<P.length-2?P[i+2]:[2*p2[0]-p1[0],2*p2[1]-p1[1]];const d=(a,b)=>Math.max(1e-3,Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1]))),t0=0,t1=d(p0,p1),t2=t1+d(p1,p2),t3=t2+d(p2,p3);const n=24;for(let k=0;k<(i==P.length-2?n+1:n);k++){const t=lerp(t1,t2,k/n);const L=(a,b,ta,tb)=>[((tb-t)*a[0]+(t-ta)*b[0])/(tb-ta),((tb-t)*a[1]+(t-ta)*b[1])/(tb-ta)];const A1=L(p0,p1,t0,t1),A2=L(p1,p2,t1,t2),A3=L(p2,p3,t2,t3),B1=L(A1,A2,t0,t2),B2=L(A2,A3,t1,t3);r.push(L(B1,B2,t1,t2))}}
  // even steps
  const s=[0];for(let i=1;i<r.length;i++)s.push(s[i-1]+Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]));const l=s[s.length-1],n=Math.max(2,Math.round(l/step)),o=[];let j=0;for(let i=0;i<=n;i++){const t=l*i/n;while(j<r.length-2&&s[j+1]<t)j++;const u=(t-s[j])/Math.max(1e-6,s[j+1]-s[j]);o.push([lerp(r[j][0],r[j+1][0],u),lerp(r[j][1],r[j+1][1],u)])}return o}
/** a line of points with length and direction */
export class Line{constructor(P){const n=P.length;this.n=n;this.x=new Float32Array(n);this.z=new Float32Array(n);this.s=new Float32Array(n);this.dx=new Float32Array(n);this.dz=new Float32Array(n);for(let i=0;i<n;i++){this.x[i]=P[i][0];this.z[i]=P[i][1];if(i)this.s[i]=this.s[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])}for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1),x=P[b][0]-P[a][0],z=P[b][1]-P[a][1],l=Math.hypot(x,z)||1;this.dx[i]=x/l;this.dz[i]=z/l}this.len=this.s[n-1]}
  at(s,o={}){s=clamp(s,0,this.len);let i=clamp(Math.floor(s/this.len*(this.n-1)),0,this.n-2);while(i>0&&this.s[i]>s)i--;while(i<this.n-2&&this.s[i+1]<s)i++;const t=(s-this.s[i])/Math.max(1e-6,this.s[i+1]-this.s[i]);o.x=lerp(this.x[i],this.x[i+1],t);o.z=lerp(this.z[i],this.z[i+1],t);let dx=lerp(this.dx[i],this.dx[i+1],t),dz=lerp(this.dz[i],this.dz[i+1],t),l=Math.hypot(dx,dz)||1;o.dx=dx/l;o.dz=dz/l;return o}
  bend(s){const a=this.at(s-4),ax=a.dx,az=a.dz,b=this.at(s+4);return(ax*b.dz-az*b.dx)/8}}
const E0=edges;for(const q of E0){q.line=new Line(smooth(q.ctrl,q.ctrl.length<3?4:4));q.len=q.line.len;q.trimA=q.trimB=q.stopA=q.stopB=0;const l=q.line;q.a.legs.push({e:q,end:0,dx:l.dx[0],dz:l.dz[0]});q.b.legs.push({e:q,end:1,dx:-l.dx[l.n-1],dz:-l.dz[l.n-1]})}
// how far each road stops before the middle of its crossing
export const CR=5.6;
for(const k in nodes){const n=nodes[k];if(['join','open','sink'].includes(n.ctl))continue;n.box=1;for(const a of n.legs){let w=0;for(const b of n.legs)if(b!==a&&Math.abs(a.dx*b.dx+a.dz*b.dz)<.8)w=Math.max(w,b.e.hw);if(!w)w=a.e.hw;const t=w+CR,s=w+4.7;if(a.end){a.e.trimB=t;a.e.stopB=s}else{a.e.trimA=t;a.e.stopA=s}a.trim=t;a.stop=s;const d=a.dz<-.7?'N':a.dz>.7?'S':a.dx>0?'E':'W';a.side=d;a.stops=n.ctl=='all'||n.ctl=='light'||n.ctl=='side'&&n.sides.includes(d)}}
for(const n of Object.values(nodes)){n.r=Math.max(0,...n.legs.map(l=>l.trim||0))}
// ---------- driving lanes ----------
export const dirs=[];// one way along one road
for(const q of edges)for(const d of q.one?[1]:[1,-1])dirs.push({id:dirs.length,e:q,d,from:d>0?q.a:q.b,to:d>0?q.b:q.a,n:q.n,lim:q.lim/MPH,lanes:[],next:[]});
export const laneOff=(q,i)=>q.one?(i-(q.n-1)/2)*q.lw:(i+.5)*q.lw;
for(const D of dirs){const q=D.e,l=q.line;const s0=D.d>0?(q.trimA||0):(q.trimB||0),s1=D.d>0?(q.stopB||0):(q.stopA||0);D.s0=s0;D.s1=s1;for(let i=0;i<q.n;i++){const o=laneOff(q,i),P=[];const a=s0,b=q.len-s1,m=Math.max(2,Math.round((b-a)/3));for(let k=0;k<=m;k++){const s=lerp(a,b,k/m),p=l.at(D.d>0?s:q.len-s);P.push([p.x-p.dz*o*D.d,p.z+p.dx*o*D.d])}D.lanes.push(new Line(P))}
  D.out={dx:0,dz:0};const f=l.at(D.d>0?s0:q.len-s0);D.in={dx:f.dx*D.d,dz:f.dz*D.d};const g=l.at(D.d>0?q.len-s1:s1);D.out={dx:g.dx*D.d,dz:g.dz*D.d}}
for(const D of dirs)for(const F of dirs)if(F.from===D.to&&F.e!==D.e){const c=D.out.dx*F.in.dz-D.out.dz*F.in.dx,dt=D.out.dx*F.in.dx+D.out.dz*F.in.dz;const t=dt>.75?0:c>0?1:-1;// +1 right, -1 left
  const L=[];for(let i=0;i<D.n;i++){let j;if(D.to.ctl=='join'){if(F.e.k=='xo')j=i==0?0:-1;else if(F.e.k=='ramp')j=i==D.n-1?0:-1;else j=D.e.k=='ramp'?F.n-1:D.n==1&&F.n>1?F.n-1:Math.min(i,F.n-1)}else j=t>0?(i==D.n-1?F.n-1:-1):t<0?(i==0?0:-1):Math.min(i,F.n-1);if(j<0)continue;const A=D.lanes[i],B=F.lanes[j],a=A.at(A.len),ax=a.x,az=a.z,b=B.at(0),d=Math.hypot(b.x-ax,b.z-az);if(d<.6){L.push({i,j,p:null});continue}const kk=d*(t?.55:.35),P=[],n=Math.max(4,Math.round(d/1.2));for(let k=0;k<=n;k++){const u=k/n,v=1-u,x1=ax+D.out.dx*kk,z1=az+D.out.dz*kk,x2=b.x-F.in.dx*kk,z2=b.z-F.in.dz*kk;P.push([v*v*v*ax+3*v*v*u*x1+3*v*u*u*x2+u*u*u*b.x,v*v*v*az+3*v*v*u*z1+3*v*u*u*z2+u*u*u*b.z])}L.push({i,j,p:new Line(P)})}
  if(D.to.ctl=='join'&&dt<0)continue;if(L.length)D.next.push({to:F,t:F.e.k=='xo'?-1:D.to.ctl=='join'?0:t,L})}
/** shortest way from one directed road to another */
export function route(from,to,cost=()=>1){const d=new Map([[from,0]]),pv=new Map(),Q=[from];while(Q.length){Q.sort((a,b)=>d.get(a)-d.get(b));const c=Q.shift();if(c===to&&pv.size)break;for(const n of c.next){const w=d.get(c)+n.to.e.len/n.to.lim*cost(n.to)+(n.t<0?9:n.t>0?4:1);if(!d.has(n.to)||w<d.get(n.to)){d.set(n.to,w);pv.set(n.to,c);Q.push(n.to)}}}const r=[to];let c=to;while(c!==from){c=pv.get(c);if(!c)return null;r.unshift(c)}return r}
// ---------- where am I ----------
const CELL=24,grid=new Map(),key=(x,z)=>((x/CELL|0)+500)*4096+((z/CELL|0)+500);const gk=(i,j)=>(i+500)*4096+(j+500);
for(const q of edges){const l=q.line;for(let i=0;i<l.n-1;i++){const x0=Math.min(l.x[i],l.x[i+1])-14,x1=Math.max(l.x[i],l.x[i+1])+14,z0=Math.min(l.z[i],l.z[i+1])-14,z1=Math.max(l.z[i],l.z[i+1])+14;for(let a=Math.floor(x0/CELL);a<=Math.floor(x1/CELL);a++)for(let b=Math.floor(z0/CELL);b<=Math.floor(z1/CELL);b++){const k=gk(a,b);(grid.get(k)||grid.set(k,[]).get(k)).push([q,i])}}}
/** nearest road to a point: {e, s, lat (+ = right of a to b), d} for each road near */
export function near(x,z,max=14){const c=grid.get(gk(Math.floor(x/CELL),Math.floor(z/CELL)));if(!c)return[];const best=new Map();for(const[q,i]of c){const l=q.line,ax=l.x[i],az=l.z[i],ex=l.x[i+1]-ax,ez=l.z[i+1]-az,L2=ex*ex+ez*ez,t=clamp(((x-ax)*ex+(z-az)*ez)/L2,0,1),px=ax+ex*t,pz=az+ez*t,dx=x-px,dz=z-pz,d=dx*dx+dz*dz;const o=best.get(q);if(d<max*max&&(!o||d<o.d2)){const L=Math.sqrt(L2);const lt=(-dx*ez+dz*ex)/L;best.set(q,{e:q,d2:d,s:l.s[i]+t*L,ov:Math.sqrt(Math.max(0,d-lt*lt)),lat:lt,dx:ex/L,dz:ez/L})}}return[...best.values()].sort((a,b)=>(Math.abs(a.lat)+a.ov*2-a.e.hw)-(Math.abs(b.lat)+b.ov*2-b.e.hw))}
/** metres to the edge of the nearest paved road (minus = on it) */
export function roadGap(x,z,max=40){let m=max;const R=Math.ceil(max/CELL);for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++){const c=grid.get(gk(Math.floor(x/CELL)+a,Math.floor(z/CELL)+b));if(!c)continue;for(const[q,i]of c){const l=q.line,ax=l.x[i],az=l.z[i],ex=l.x[i+1]-ax,ez=l.z[i+1]-az,t=clamp(((x-ax)*ex+(z-az)*ez)/(ex*ex+ez*ez),0,1);m=Math.min(m,Math.hypot(x-ax-ex*t,z-az-ez*t)-q.hw)}}return m}
export const LOTS=[{id:'yard',x0:340,x1:446,z0:82,z1:198,name:'Practice lot'},{id:'mart',x0:16,x1:132,z0:-262,z1:-166,name:'Market lot'},{id:'martin',x0:69,x1:77,z0:-166,z1:-143.5,name:'Market lot'},{id:'gas',x0:300,x1:340,z0:9,z1:44,name:'Gas station'},{id:'gasin',x0:308,x1:332,z0:4,z1:10,name:'Gas station'}];
export const inLot=(x,z,m=0)=>LOTS.find(l=>x>l.x0-m&&x<l.x1+m&&z>l.z0-m&&z<l.z1+m);
export const RAIL={z:-420,xs:[0,2260]};

/** the crossing whose pavement (rounded corners included, m metres more) holds this point */
export function onCrossing(x,z,m=0){for(const k in nodes){const n=nodes[k],P=n.ring;if(!P||Math.abs(x-n.x)>40||Math.abs(z-n.z)>40)continue;let c=false,d=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,f]=P[j];if((b>z)!=(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c;const u=e-a,v=f-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));d=Math.min(d,Math.hypot(a+u*t-x,b+v*t-z))}if(c||d<m)return n}return null}
