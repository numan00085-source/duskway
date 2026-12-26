// The duct network: a grid of cells whose faces are open or closed.
export const S=1.1,H=1.0;
// direction order: +x -x +z -z +y -y
export const DX=[1,-1,0,0,0,0],DZ=[0,0,1,-1,0,0],DY=[0,0,0,0,1,-1],OP=[1,0,3,2,5,4];
export function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const THEMES={duct:0,wood:1,concrete:2,tile:3};
export function generate(o){
  // o: seed, cols, rows, boxes, loops, lampRate, pockets, doors, dead
  for(let k=0;k<60;k++){const w=tryGen(o,mul(o.seed*7919+k*104729+13));if(w){w.seed=o.seed;return w}}
  throw new Error('no map')
}
function tryGen(o,R){
  const ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)],shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const C=o.cols,Rr=o.rows,xs=[3],zs=[3];for(let i=1;i<C;i++)xs.push(xs[i-1]+ri(5,7));for(let i=1;i<Rr;i++)zs.push(zs[i-1]+ri(5,7));
  const nx=xs[C-1]+4,nz=zs[Rr-1]+4,ny=3,N=nx*nz*ny,kind=new Uint8Array(N),open=new Uint8Array(N),room=new Int16Array(N).fill(-1);
  const id=(x,z,y=0)=>x+nx*(z+nz*y),link=(a,d)=>{const b=a+DX[d]+DZ[d]*nx+DY[d]*nx*nz;open[a]|=1<<d;open[b]|=1<<OP[d];return b};
  // nodes and the edges between them
  const nodes=[];for(let j=0;j<Rr;j++)for(let i=0;i<C;i++)nodes.push({i,j,x:xs[i],z:zs[j],k:nodes.length,deg:0,room:-1});
  const E=[];for(const n of nodes){if(n.i<C-1)E.push([n.k,n.k+1]);if(n.j<Rr-1)E.push([n.k,n.k+C])}
  const par=nodes.map((_,i)=>i),find=a=>par[a]===a?a:par[a]=find(par[a]),use=[];const rest=[];
  for(const e of shuf(E.slice())){const a=find(e[0]),b=find(e[1]);if(a!==b){par[a]=b;use.push(e)}else rest.push(e)}
  for(const e of rest)if(R()<o.loops)use.push(e);
  for(const e of use){nodes[e[0]].deg++;nodes[e[1]].deg++}
  // rooms: the first one, the exit and the ones with junction boxes
  const start=nodes[pick([0,C-1,C*(Rr-1),C*Rr-1])];const dist=n=>Math.abs(n.i-start.i)+Math.abs(n.j-start.j);
  const others=shuf(nodes.filter(n=>n!==start)).sort((a,b)=>dist(b)-dist(a)+(R()-.5)*1.5);
  const rooms=[],mkRoom=(n,role)=>{n.room=rooms.length;rooms.push({n:n.k,x:n.x,z:n.z,role,theme:0,boxes:[],mouths:[]})};
  mkRoom(start,'start');const far=others.shift();mkRoom(far,'exit');
  for(let i=0;i<o.boxes;i++){ // spread them out
    let best=null,bs=-1;for(const n of others){if(n.room>=0)continue;let m=99;for(const r of rooms)m=Math.min(m,Math.abs(nodes[r.n].i-n.i)+Math.abs(nodes[r.n].j-n.j));m+=R()*.8+(n.deg===1?.5:0);if(m>bs){bs=m;best=n}}if(!best)return null;mkRoom(best,'box')}
  const th=shuf([1,2,3,1,2,3,2,1,3]);rooms.forEach((r,i)=>r.theme=r.role==='start'?2:r.role==='exit'?2:th[i%th.length]);
  for(const r of rooms)for(let y=0;y<3;y++)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const c=id(r.x+a,r.z+b,y);kind[c]=1+r.theme;room[c]=n_(r)}
  function n_(r){return rooms.indexOf(r)}
  for(const r of rooms)for(let y=0;y<3;y++)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const c=id(r.x+a,r.z+b,y);if(a<1)link(c,0);if(b<1)link(c,2);if(y<2)link(c,4)}
  const carve=(x,z)=>{const c=id(x,z);if(!kind[c]){kind[c]=1;return true}return false};
  const corr=[];
  for(const n of nodes)if(n.room<0)carve(n.x,n.z);
  for(const e of use){const a=nodes[e[0]],b=nodes[e[1]],hz=a.j===b.j,d=hz?0:2,sd=hz?2:0;let x=a.x,z=a.z;const end=hz?b.x:b.z,path=[];
    const span=end-(hz?a.x:a.z);let kink=0,k0=0,k1=0;
    if(span>=6&&R()<o.kinks&&a.room<0&&b.room<0){kink=pick([-2,2,-1,1]);k0=ri(1,2);k1=span-ri(1,2);
      // the detour must run through empty cells
      for(let t=k0;t<=k1&&kink;t++)for(let s=1;s<=Math.abs(kink);s++){const q=Math.sign(kink)*s,xx=hz?a.x+t:a.x+q,zz=hz?a.z+q:a.z+t;if(xx<1||zz<1||xx>nx-2||zz>nz-2||kind[id(xx,zz)])kink=0}}
    let off=0,cur=id(x,z);
    const step=dd=>{const nxc=cur+DX[dd]+DZ[dd]*nx;if(!kind[nxc])kind[nxc]=1;link(cur,dd);cur=nxc;path.push(cur)};path.push(cur);
    for(let t=0;t<span;t++){
      if(kink&&t===k0){const s=sd+(kink>0?0:1);for(let q=0;q<Math.abs(kink);q++)step(s);off=kink}
      if(kink&&t===k1){const s=sd+(kink>0?1:0);for(let q=0;q<Math.abs(kink);q++)step(s);off=0}
      step(d)}
    const p2=path.filter(c=>room[c]<0);corr.push({cells:p2,a:e[0],b:e[1],kink})}
  // where the ducts enter the rooms
  for(const r of rooms){const ri_=rooms.indexOf(r);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const c=id(r.x+a,r.z+b);for(let d=0;d<4;d++){const q=c+DX[d]+DZ[d]*nx;if((open[c]>>d&1)&&room[q]!==ri_)r.mouths.push({c,d,q})}}if(!r.mouths.length)return null}
  const W={nx,ny,nz,N,kind,open,room,rooms,nodes,corr,lamps:[],doors:[],pockets:[],props:[],items:[],decals:{},S,H,id,opt:o};
  W.cx=c=>c%nx;W.cz=c=>Math.floor(c/nx)%nz;W.cy=c=>Math.floor(c/(nx*nz));
  W.pos=c=>[(W.cx(c)+.5)*S,W.cy(c)*H,(W.cz(c)+.5)*S];
  W.cellAt=(x,y,z)=>{const a=Math.floor(x/S),b=Math.floor(z/S),q=Math.max(0,Math.min(2,Math.floor(y/H)));return a<0||b<0||a>=nx||b>=nz?-1:id(a,b,q)};
  W.isOpen=(c,d)=>open[c]>>d&1;W.nb=(c,d)=>c+DX[d]+DZ[d]*nx+DY[d]*nx*nz;
  // side pockets with a grille: places to hide
  const usedDoor=new Set;
  const cc=[];for(const k of corr)for(let i=1;i<k.cells.length-1;i++){const c=k.cells[i],o4=open[c]&15;if(o4===3||o4===12)cc.push(c)}
  shuf(cc);const pk=[];
  for(const c of cc){if(pk.length>=o.pockets)break;const hz=(open[c]&3)===3,ds=shuf(hz?[2,3]:[0,1]);
    if(pk.some(p=>Math.abs(W.cx(p.c)-W.cx(c))+Math.abs(W.cz(p.c)-W.cz(c))<5))continue;
    for(const d of ds){const q=W.nb(c,d),x=W.cx(q),z=W.cz(q);if(x<1||z<1||x>nx-2||z>nz-2||kind[q])continue;kind[q]=1;link(c,d);const p={c:q,from:c,d,door:W.doors.length};W.doors.push({c,d,open:1,pocket:pk.length,hp:1});pk.push(p);usedDoor.add(c);break}}
  W.pockets=pk;const isP=new Set(pk.map(p=>p.c));W.isPocket=c=>isP.has(c);
  // grilles across some corridors: shut them behind you
  let nd=0;for(const c of cc){if(nd>=o.doors)break;if(usedDoor.has(c))continue;const hz=(open[c]&3)===3,d=hz?pick([0,1]):pick([2,3]),q=W.nb(c,d);if(usedDoor.has(q)||room[q]>=0||(open[q]&15)!==(hz?3:12))continue;if(W.doors.some(k=>Math.abs(W.cx(k.c)-W.cx(c))+Math.abs(W.cz(k.c)-W.cz(c))<4))continue;W.doors.push({c,d,open:1,pocket:-1,hp:1});usedDoor.add(c);usedDoor.add(q);nd++}
  // ---- lamps
  const lamp=(o)=>{o.id=W.lamps.length;W.lamps.push(o);return o};
  const wallOf=c=>{const w=[];for(let d=0;d<4;d++)if(!(open[c]>>d&1))w.push(d);return w};
  const nearRoom=(x,z)=>{let b=0,bd=1e9;rooms.forEach((r,i)=>{const d=Math.hypot(r.x-x,r.z-z);if(d<bd&&r.role!=='exit'){bd=d;b=i}});return b};
  for(const k of corr){const n=k.cells.length;if(!n)continue;let i=ri(1,2);while(i<n){const c=k.cells[i];if(!usedDoor.has(c)&&!W.lamps.some(l=>Math.abs(W.cx(l.c)-W.cx(c))+Math.abs(W.cz(l.c)-W.cz(c))<4)){const w=wallOf(c);if(w.length){const r=R(),g=R()<.13&&(open[c]&15)%5!==0;
      const t=g?'grate':r<.16?'red':'white';lamp({c,t,d:g?5:pick(w),sector:nearRoom(W.cx(c),W.cz(c)),mode:R()<o.dead?'dead':R()<.30?'flicker':'on'})}}
      i+=ri(4,6)}}
  rooms.forEach((r,i)=>{lamp({c:id(r.x,r.z,2),t:r.theme===1?'bulb':'tube',d:4,sector:i,mode:r.role==='start'?'on':r.theme===1?'flicker':'on',room:i})});
  for(const p of pk){const x=W.cx(p.from),z=W.cz(p.from),L=W.lamps.find(l=>W.cy(l.c)===0&&Math.abs(W.cx(l.c)-x)+Math.abs(W.cz(l.c)-z)<=2&&l.mode!=='dead');if(L){L.must=1;continue}const hz=(open[p.from]&3)===3,d0=hz?pick([0,1]):pick([2,3]),q=W.nb(p.from,d0);if(room[q]>=0)continue;const w=wallOf(q);if(!w.length||usedDoor.has(q)&&W.doors.some(k=>k.c===q&&w.includes(k.d)))continue;lamp({c:q,t:R()<.3?'red':'white',d:pick(w),sector:nearRoom(x,z),mode:R()<.4?'flicker':'on',must:1})}
  // sectors stay dark until their box is repaired; some lamps run on emergency power
  for(const l of W.lamps){const p=l.pos=lampPos(W,l);l.col=l.t==='red'?[1,.085,.05]:l.t==='bulb'?[1,.62,.30]:l.t==='grate'?[.62,.80,1]:[.80,1,.84];
    l.pow=l.t==='red'?.30:l.t==='bulb'?1.5:l.t==='tube'?1.0:l.t==='grate'?.38:.62;
    l.em=l.must||l.t==='red'||l.t==='grate'||l.sector===0||R()<o.lampRate}
  // ---- decoration of the faces: which sheet goes where
  W.R=R;W.spawnC=id(start.x,start.z);
  // creature starts far away from the player
  const bn=nodes.filter(n=>n.room<0);const fr=(bn.length?bn:nodes).slice().sort((a,b)=>Math.hypot(b.x-start.x,b.z-start.z)-Math.hypot(a.x-start.x,a.z-start.z));W.foeC=id(fr[0].x,fr[0].z);
  furnish(W,R,pick,ri,shuf);
  return W}
export function lampPos(W,l){const p=W.pos(l.c);if(l.t==='bulb')return[p[0],W.cy(l.c)*H+H-.55,p[2]];if(l.t==='tube')return[p[0],W.cy(l.c)*H+H-.09,p[2]];if(l.t==='grate')return[p[0],.03,p[2]];
  return[p[0]+DX[l.d]*(S/2-.085),.56,p[2]+DZ[l.d]*(S/2-.085)]}
// objects: rooms get furniture, ducts get small things
function furnish(W,R,pick,ri,shuf){const{rooms,open}=W;
  rooms.forEach((r,i)=>{const taken=new Set(r.mouths.map(m=>m.c+':'+m.d)),walls=[];
    for(let d=0;d<4;d++)for(let t=-1;t<2;t++){const x=r.x+(d===0?1:d===1?-1:t),z=r.z+(d===2?1:d===3?-1:t),c=W.id(x,z);if(!taken.has(c+':'+d))walls.push({c,d,t})}
    shuf(walls);const full=new Set;const take=f=>{const k=walls.findIndex(w=>!full.has(w.c)&&(!f||f(w)));if(k<0)return null;const w=walls[k];full.add(w.c);return w};
    const add=(k,w,o={})=>{const p=W.pos(w.c),q={k,c:w.c,d:w.d,x:p[0]+DX[w.d]*S/2,y:0,z:p[2]+DZ[w.d]*S/2,r:[-Math.PI/2,Math.PI/2,Math.PI,0][w.d],room:i,...o};W.props.push(q);return q};
    if(r.role==='box'){const w=take(w=>w.t===0)||take();r.box=add('jbox',w,{y:.62});r.box.main=1}
    if(r.role==='exit'){const w=take(w=>w.t===0)||take();r.hatch=add('hatch',w);r.hatch.main=1}
    if(r.role==='start'){const w=take(w=>w.t===0)||take();add('desk',w)}
    const corner=w=>w&&w.t!==0,list=r.theme===1?['crate','shelf','crate','barrel']:r.theme===2?['fan','pipes','barrel','shelf','crate']:['bed','shelf','locker','pipes'];
    for(const k of shuf(list.slice()).slice(0,r.role==='start'?2:3)){const w=k==='fan'?take(w=>w.t===0):k==='bed'?take(w=>w.t!==0&&walls.some(q=>q.d===w.d&&q.t===0&&!full.has(q.c))):take();if(!w)continue;const q=add(k,w,{v:R()});if(k==='bed'){const m=walls.find(q=>q.d===w.d&&q.t===0);full.add(m.c);const s=-w.t*.42;if(w.d<2)q.z+=s;else q.x+=s}}
    r.full=[...full].filter(c=>c!==(r.box&&r.box.c)&&c!==(r.hatch&&r.hatch.c));for(const p of W.props)if(p.k==='fan'&&p.room===i)r.full=r.full.filter(c=>c!==p.c)
    r.items=walls.filter(w=>!full.has(w.c))});
  // batteries and tapes: dead ends, pockets and rooms
  const spots=[];for(const p of W.pockets)spots.push({c:p.c,w:1.2});
  for(const k of W.corr)for(const c of k.cells){const o4=open[c]&15,n=(o4&1)+(o4>>1&1)+(o4>>2&1)+(o4>>3&1);if(n===1&&!W.isPocket(c))spots.push({c,w:3});else if(R()<.10)spots.push({c,w:.5})}
  rooms.forEach((r,i)=>{if(i)for(const w of r.items.slice(0,1))spots.push({c:w.c,w:1.5})});
  const got=new Set;const place=t=>{let s=0;const av=spots.filter(q=>!got.has(q.c)&&q.c!==W.spawnC);for(const q of av)s+=q.w;let x=R()*s;for(const q of av){x-=q.w;if(x<=0){got.add(q.c);const p=W.pos(q.c);W.items.push({t,c:q.c,x:p[0]+(R()-.5)*.4,y:0,z:p[2]+(R()-.5)*.4,r:R()*6.28});return}}};
  for(let i=0;i<W.opt.batteries;i++)place('battery');for(let i=0;i<W.opt.tapes;i++)place('tape')}
