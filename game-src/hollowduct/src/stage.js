// Builds one night: map, light, triangles. Runs in a worker so that the page stays alive.
import{generate,S,H,DX,DY,DZ}from'./gen.js';
import{bake,meshes}from'./bake.js';
export const readBin=b=>{const n=new Uint32Array(b,0,1)[0];return{m:JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o:4+n,b}};
export function attach(W){const{nx,ny,nz}=W;W.id=(x,z,y=0)=>x+nx*(z+nz*y);W.cx=c=>c%nx;W.cz=c=>Math.floor(c/nx)%nz;W.cy=c=>Math.floor(c/(nx*nz));W.pos=c=>[(W.cx(c)+.5)*S,W.cy(c)*H,(W.cz(c)+.5)*S];
  W.cellAt=(x,y,z)=>{const a=Math.floor(x/S),b=Math.floor(z/S),q=Math.max(0,Math.min(2,Math.floor(y/H)));return a<0||b<0||a>=nx||b>=nz?-1:W.id(a,b,q)};W.isOpen=(c,d)=>W.open[c]>>d&1;W.nb=(c,d)=>c+DX[d]+DZ[d]*nx+DY[d]*nx*nz;const P=new Set(W.pockets.map(p=>p.c));W.isPocket=c=>P.has(c);return W}
export function build(opt,bin,prog=()=>{}){
  const W=generate(opt),pb=readBin(bin),PM=pb.m,arr=(k,q,T,n)=>new T(bin,pb.o+PM[k][q],n);
  const yaw=[-Math.PI/2,Math.PI/2,Math.PI,0];
  // what stands where
  const st=[];const put=(k,x,y,z,r,c,o={})=>st.push({k,x,y,z,r,c,s:1,...o});
  for(const l of W.lamps){const p=W.pos(l.c);if(l.t==='bulb')put('bulb',p[0],W.cy(l.c)*H+H,p[2],0,l.c);else if(l.t==='tube')put('tube',p[0],W.cy(l.c)*H+H,p[2],0,l.c);else if(l.t!=='grate')put('lamp',p[0]+DX[l.d]*S/2,.56,p[2]+DZ[l.d]*S/2,yaw[l.d],l.c)}
  for(const p of W.props){const m={jbox:1,hatch:1,desk:1,crate:1,barrel:1,shelf:1,locker:1,bed:1,pipes:1,fan:1}[p.k];if(!m)continue;const y=p.k==='jbox'?1.22:0;p.y=y;put(p.k,p.x,y,p.z,p.r,p.c)}
  // boxes that throw shadows
  W.occ=[];for(const s of st)for(const b of PM[s.k].occ){const c=Math.round(Math.cos(s.r)),q=Math.round(Math.sin(s.r));const f=(x,z)=>[s.x+x*c+z*q,s.z-x*q+z*c],a=f(b[0],b[2]),e=f(b[3],b[5]);W.occ.push([Math.min(a[0],e[0]),s.y+b[1],Math.min(a[1],e[1]),Math.max(a[0],e[0]),s.y+b[4],Math.max(a[1],e[1])])}
  prog(.15);const B=bake(W,p=>prog(.15+p*.6));
  const M=meshes(W,B);prog(.85);
  // solid things, merged, lit at their corners
  let n=0;for(const s of st)n+=PM[s.k].n;const pos=new Float32Array(n*3),nor=new Float32Array(n*3),tan=new Float32Array(n*3),uv=new Float32Array(n*2),la=new Uint8Array(n),col=new Uint8Array(n*4),ao=new Float32Array(n),cell=new Int32Array(n/4);let o=0;
  for(const s of st){const m=PM[s.k],P=arr(s.k,'p',Float32Array,m.n*3),N=arr(s.k,'no',Int8Array,m.n*3),T=arr(s.k,'t',Int8Array,m.n*3),u=arr(s.k,'uv',Float32Array,m.n*2),L=arr(s.k,'l',Uint8Array,m.n),C=arr(s.k,'c',Uint8Array,m.n*4),A=arr(s.k,'ao',Uint8Array,m.n),c=Math.cos(s.r),q=Math.sin(s.r);
    for(let i=0;i<m.n;i++){const a=i*3,b=(o+i)*3;pos[b]=s.x+P[a]*c+P[a+2]*q;pos[b+1]=s.y+P[a+1];pos[b+2]=s.z-P[a]*q+P[a+2]*c;nor[b]=(N[a]*c+N[a+2]*q)/127;nor[b+1]=N[a+1]/127;nor[b+2]=(-N[a]*q+N[a+2]*c)/127;tan[b]=(T[a]*c+T[a+2]*q)/127;tan[b+1]=T[a+1]/127;tan[b+2]=(-T[a]*q+T[a+2]*c)/127;ao[o+i]=A[i]/255}
    uv.set(u,o*2);la.set(L,o);col.set(C,o*4);for(let i=0;i<m.n/4;i++)cell[o/4+i]=s.c;o+=m.n}
  W.occ=[];const v=B.vlight(pos,nor,ao,false);
  const PR={pos,nor,tan,uv,la,col,li:v.id,E:v.E,cell};
  // the glass of the lamps
  const G={p:[],i:[]};W.lamps.forEach((l,li)=>{const p=W.pos(l.c),k={bulb:'bulbglass',tube:'tubeglass'}[l.t]||'lampglass';if(l.t==='grate'){for(const q of[[-.5,.5],[.5,.5],[.5,-.5],[-.5,-.5]]){G.p.push(p[0]+q[0],-.07,p[2]+q[1]);G.i.push(li)}return}
    const m=PM[k],P=arr(k,'p',Float32Array,m.n*3),r=l.t==='bulb'||l.t==='tube'?0:yaw[l.d],c=Math.cos(r),q=Math.sin(r),x=l.t==='bulb'||l.t==='tube'?p[0]:p[0]+DX[l.d]*S/2,y=l.t==='bulb'||l.t==='tube'?W.cy(l.c)*H+H:.56,z=l.t==='bulb'||l.t==='tube'?p[2]:p[2]+DZ[l.d]*S/2;for(let i=0;i<m.n;i++){G.p.push(x+P[i*3]*c+P[i*3+2]*q,y+P[i*3+1],z-P[i*3]*q+P[i*3+2]*c);G.i.push(li)}});
  prog(1);const w={};for(const k in W)if(typeof W[k]!=='function')w[k]=W[k];for(const l of w.lamps)l.cells=null;
  return{W:w,M,P:PR,G:{p:new Float32Array(G.p),i:new Float32Array(G.i)},B:{at:B.at,AW:B.AW,AH:B.AH,pr:B.pr,pA:B.pA,pD:B.pD}}}
