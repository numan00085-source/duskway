// Light of every lamp is computed one by one and stored apart, so that each lamp can flicker or die on its own.
import{S,H,DX,DY,DZ}from'./gen.js';
export const T=18,CH=20,EMAX=6,PER=51;
const ALB=[.42,.36,.40,.33,.32,.28,.3,.17,.22,.38,.3,.12];
export function bake(W,prog=()=>{}){
  const{nx,ny,nz,N,kind,open,lamps}=W,nxz=nx*nz,stepC=[1,-1,nx,-nx,nxz,-nxz];let sd=W.seed*31+7;const R=()=>{sd=Math.imul(sd,1664525)+1013904223|0;return(sd>>>0)/4294967296};
  // ---- faces
  const F=[],fidx=new Int32Array(N*6).fill(-1);
  const gr=new Set(lamps.filter(l=>l.t==='grate').map(l=>l.c));for(let c=0;c<N;c++)if(kind[c])for(let d=0;d<6;d++)if(!(open[c]>>d&1)){let L;const k=kind[c],y=Math.floor(c/nxz);
    if(k===1)L=d===5&&gr.has(c)?6:d===5?(R()<.72?4:5):d===4?3:(x=>x<.5?0:x<.93?1:2)(R());else if(k===2)L=7;else if(k===3)L=8;else L=(d===4||y===2)?8:9;
    fidx[c*6+d]=F.length;F.push({c,d,L,m:new Map,f:R()<.5?1:0,r:Math.floor(R()*4)})}
  const X=c=>c%nx,Z=c=>Math.floor(c/nx)%nz,Y=c=>Math.floor(c/nxz);
  // ---- boxes that stop light
  const occ=new Map;for(const b of W.occ||[]){const lo=[b[0],b[1],b[2]],hi=[b[3],b[4],b[5]];for(let y=Math.max(0,Math.floor(lo[1]/H));y<=Math.min(2,Math.floor(hi[1]/H));y++)for(let z=Math.floor(lo[2]/S);z<=Math.floor(hi[2]/S);z++)for(let x=Math.floor(lo[0]/S);x<=Math.floor(hi[0]/S);x++){const c=x+nx*(z+nz*y);if(!occ.has(c))occ.set(c,[]);occ.get(c).push(b)}}
  let hF=-1,hx=0,hy=0,hz=0;
  function ray(px,py,pz,dx,dy,dz,tmax,boxes){ // true when it reaches tmax
    let cx=Math.floor(px/S),cy=Math.floor(py/H),cz=Math.floor(pz/S);if(cy<0)cy=0;if(cy>2)cy=2;let c=cx+nx*(cz+nz*cy);
    const ix=dx>0?1:0,iy=dy>0?1:0,iz=dz>0?1:0;let tx=Math.abs(dx)<1e-9?1e9:((cx+ix)*S-px)/dx,ty=Math.abs(dy)<1e-9?1e9:((cy+iy)*H-py)/dy,tz=Math.abs(dz)<1e-9?1e9:((cz+iz)*S-pz)/dz;const ax=S/Math.abs(dx),ay=H/Math.abs(dy),az=S/Math.abs(dz);
    for(let k=0;k<70;k++){
      if(boxes){const l=occ.get(c);if(l)for(const b of l){let t0=.01,t1=tmax-.01;const inv=(o,d,a,b_)=>{if(Math.abs(d)<1e-9){if(o<a||o>b_)t1=-1;return}let u=(a-o)/d,v=(b_-o)/d;if(u>v){const q=u;u=v;v=q}if(u>t0)t0=u;if(v<t1)t1=v};inv(px,dx,b[0],b[3]);inv(py,dy,b[1],b[4]);inv(pz,dz,b[2],b[5]);if(t0<t1)return false}}
      let t,d;if(tx<ty&&tx<tz){t=tx;tx+=ax;d=ix?0:1}else if(ty<tz){t=ty;ty+=ay;d=iy?4:5}else{t=tz;tz+=az;d=iz?2:3}
      if(t>=tmax)return true;
      if(!(open[c]>>d&1)){hF=fidx[c*6+d];hx=px+dx*t;hy=py+dy*t;hz=pz+dz*t;return false}
      c+=stepC[d]}
    hF=-1;return false}
  // frame of a face: origin, u, v, normal
  const fr=f=>{const x0=X(f.c)*S,y0=Y(f.c)*H,z0=Z(f.c)*S;switch(f.d){case 0:return[x0+S,y0,z0, 0,0,S, 0,H,0, -1,0,0];case 1:return[x0,y0,z0+S, 0,0,-S, 0,H,0, 1,0,0];case 2:return[x0+S,y0,z0+S, -S,0,0, 0,H,0, 0,0,-1];case 3:return[x0,y0,z0, S,0,0, 0,H,0, 0,0,1];case 4:return[x0,y0+H,z0, S,0,0, 0,0,S, 0,-1,0];default:return[x0,y0,z0+S, S,0,0, 0,0,-S, 0,1,0]}};
  for(const f of F)f.fr=fr(f);
  const uvOf=(f,x,y,z)=>{const q=f.fr,a=x-q[0],b=y-q[1],c=z-q[2];return[(a*q[3]+b*q[4]+c*q[5])/(q[3]*q[3]+q[4]*q[4]+q[5]*q[5]),(a*q[6]+b*q[7]+c*q[8])/(q[6]*q[6]+q[7]*q[7]+q[8]*q[8])]};
  // ---- lamps: cells they can reach (a sight line never turns back)
  const reach=(c0,max)=>{const seen=new Map([[c0,0]]);let q=[[c0,0,0]];while(q.length){const n=[];for(const[c,used,dist]of q){if(dist>=max)continue;for(let d=0;d<6;d++){if(!(open[c]>>d&1)||(used>>(d^1)&1))continue;const b=c+stepC[d],u=used|1<<d,k=seen.get(b);if(k!==undefined&&(k&u)===k&&k!==0)continue;seen.set(b,u);n.push([b,u,dist+1])}}q=n}return[...seen.keys()]};
  const samp=[];
  for(const l of lamps){const p=l.pos,s=[];if(l.t==='grate'){for(let i=0;i<3;i++)for(let j=0;j<3;j++)s.push([p[0]+(i-1)*.27,.02,p[2]+(j-1)*.27])}
    else if(l.t==='tube'){for(let i=0;i<8;i++)s.push([p[0]+(i-3.5)*.15,p[1],p[2]+(i&1?.04:-.04)])}
    else if(l.t==='bulb'){for(let i=0;i<6;i++)s.push([p[0]+[.04,-.04,0,0,0,0][i],p[1]+[0,0,.04,-.05,0,0][i],p[2]+[0,0,0,0,.04,-.04][i]])}
    else{const u=l.d<2?[0,1]:[1,0];for(let i=0;i<6;i++){const a=(i%2-.5)*.07,b=((i>>1)-1)*.09;s.push([p[0]+u[0]*a,p[1]+b,p[2]+u[1]*a])}}
    samp.push(s);l.cells=reach(l.c,l.t==='tube'||l.t==='bulb'?9:11)}
  // light at a point from one lamp
  const direct=(li,x,y,z,nX,nY,nZ,boxes)=>{const l=lamps[li],s=samp[li];let e=0;for(const q of s){let dx=q[0]-x,dy=q[1]-y,dz=q[2]-z;const d2=dx*dx+dy*dy+dz*dz,d=Math.sqrt(d2);dx/=d;dy/=d;dz/=d;const c=dx*nX+dy*nY+dz*nZ;if(c<=.001)continue;let g=1;if(l.t==='grate'){g=-dy;if(g<=0)continue;g*=1.6}else if(l.t==='tube')g=.35+.65*Math.max(0,-dy*-1+0)*0+.65*Math.sqrt(1-dx*dx);if(ray(x,y,z,dx,dy,dz,d-.02,boxes))e+=c*g/Math.max(d2,.012)}return e/s.length*l.pow};
  const T2=T*T;
  lamps.forEach((l,li)=>{for(const c of l.cells)for(let d=0;d<6;d++){const fi=fidx[c*6+d];if(fi<0)continue;const f=F[fi],q=f.fr;if(l.t==='grate'&&c===l.c&&d===5)continue;let a=null,mx=0;
    for(let j=0;j<T;j++)for(let i=0;i<T;i++){const u=(i+.5)/T,v=(j+.5)/T,x=q[0]+q[3]*u+q[6]*v+q[9]*.004,y=q[1]+q[4]*u+q[7]*v+q[10]*.004,z=q[2]+q[5]*u+q[8]*v+q[11]*.004,e=direct(li,x,y,z,q[9],q[10],q[11],occ.size>0);if(e>0){a||(a=new Float32Array(T2));a[j*T+i]=e;if(e>mx)mx=e}}
    if(a&&mx>.0008)f.m.set(li,a)}});
  prog(.5);
  // ---- light that bounces: two rounds on a coarse net
  const G=5,NR=80,dirs=[];for(let i=0;i<NR;i++){const r=Math.sqrt((i+.5)/NR),a=i*2.39996323;dirs.push([r*Math.cos(a),r*Math.sin(a),Math.sqrt(1-r*r)])}
  const hits=F.map(()=>null);
  F.forEach((f,fi)=>{const q=f.fr,lu=Math.hypot(q[3],q[4],q[5]),lv=Math.hypot(q[6],q[7],q[8]),h=new Int32Array(G*G*NR);for(let j=0;j<G;j++)for(let i=0;i<G;i++){const u=.06+.88*i/(G-1),v=.06+.88*j/(G-1),x=q[0]+q[3]*u+q[6]*v+q[9]*.01,y=q[1]+q[4]*u+q[7]*v+q[10]*.01,z=q[2]+q[5]*u+q[8]*v+q[11]*.01;for(let k=0;k<NR;k++){const D=dirs[k];ray(x,y,z,D[0]*q[3]/lu+D[1]*q[6]/lv+D[2]*q[9],D[0]*q[4]/lu+D[1]*q[7]/lv+D[2]*q[10],D[0]*q[5]/lu+D[1]*q[8]/lv+D[2]*q[11],99,false);let o=-1;if(hF>=0){const w=uvOf(F[hF],hx,hy,hz);o=hF*T2+Math.min(T-1,Math.max(0,Math.floor(w[1]*T)))*T+Math.min(T-1,Math.max(0,Math.floor(w[0]*T)))}h[(j*G+i)*NR+k]=o}}hits[fi]=h});
  prog(.7);
  const bil=(g,u,v)=>{u=Math.min(G-1.0001,Math.max(0,(u-.06)/.88*(G-1)));v=Math.min(G-1.0001,Math.max(0,(v-.06)/.88*(G-1)));const i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;return(g[j*G+i]*(1-a)+g[j*G+i+1]*a)*(1-b)+(g[j*G+G+i]*(1-a)+g[j*G+G+i+1]*a)*b};
  let tot=F.map(f=>f.m);
  for(let pass=0;pass<2;pass++){const nxt=[];F.forEach((f,fi)=>{const h=hits[fi],acc=new Map;for(let p=0;p<G*G;p++)for(let k=0;k<NR;k++){const o=h[p*NR+k];if(o<0)continue;const g=Math.floor(o/T2),t=o-g*T2,al=ALB[F[g].L]/NR;for(const[li,a]of tot[g]){const e=a[t];if(e<=0)continue;let b=acc.get(li);b||acc.set(li,b=new Float32Array(G*G));b[p]+=Math.min(e,14)*al}}
      const out=new Map;const keys=new Set([...f.m.keys(),...acc.keys()]);for(const li of keys){const d=f.m.get(li),g=acc.get(li),a=new Float32Array(T2);for(let j=0;j<T;j++)for(let i=0;i<T;i++)a[j*T+i]=(d?d[j*T+i]:0)+(g?bil(g,(i+.5)/T,(j+.5)/T):0);out.set(li,a)}nxt.push(out)});tot=nxt}
  prog(.9);
  // ---- light in the middle of every cell, for things that move
  const pr=new Uint8Array(N*4).fill(255),pA=new Float32Array(N*4),pD=new Float32Array(N*4);const SR=48,sdir=[];for(let i=0;i<SR;i++){const y=1-2*(i+.5)/SR,r=Math.sqrt(1-y*y),a=i*2.39996323;sdir.push([r*Math.cos(a),y,r*Math.sin(a)])}
  const cellL=new Map;lamps.forEach((l,li)=>l.cells.forEach(c=>{cellL.has(c)||cellL.set(c,[]);cellL.get(c).push(li)}));
  for(let c=0;c<N;c++)if(kind[c]){const x=(X(c)+.5)*S,y=(Y(c)+.45)*H,z=(Z(c)+.5)*S,acc=new Map;for(const D of sdir){ray(x,y,z,D[0],D[1],D[2],99,false);if(hF<0)continue;const f=F[hF],w=uvOf(f,hx,hy,hz),t=Math.min(T-1,Math.max(0,Math.floor(w[1]*T)))*T+Math.min(T-1,Math.max(0,Math.floor(w[0]*T))),al=ALB[f.L]/SR;for(const[li,a]of tot[hF])acc.set(li,(acc.get(li)||0)+Math.min(a[t],10)*al)}
    const L=[...acc].map(([li,a])=>{let d=0;if((cellL.get(c)||[]).includes(li)){const q=lamps[li].pos,dx=q[0]-x,dy=q[1]-y,dz=q[2]-z,m=Math.hypot(dx,dy,dz);if(m<.12||ray(x,y,z,dx/m,dy/m,dz/m,m-.05,false))d=lamps[li].pow/Math.max(m*m,.05)}return[li,a,d]}).sort((a,b)=>b[1]+b[2]*.3-a[1]-a[2]*.3).slice(0,4);
    L.forEach((q,i)=>{pr[c*4+i]=q[0];pA[c*4+i]=q[1];pD[c*4+i]=q[2]})}
  // ---- atlas
  const per=PER,rows=Math.ceil(F.length/per),AW=1024,AH=Math.max(CH,rows*CH),at=new Uint8Array(AW*AH*4),fl=new Uint8Array(F.length*4).fill(255);
  F.forEach((f,fi)=>{const m=[...tot[fi]].map(([li,a])=>{let s=0;for(let i=0;i<T2;i++)s+=Math.min(a[i],4);return[li,a,s]}).sort((a,b)=>b[2]-a[2]).slice(0,4);const ox=fi%per*CH,oy=Math.floor(fi/per)*CH;m.forEach(([li,a],k)=>{fl[fi*4+k]=li;for(let j=0;j<CH;j++)for(let i=0;i<CH;i++){const s=a[Math.min(T-1,Math.max(0,j-1))*T+Math.min(T-1,Math.max(0,i-1))];at[((oy+j)*AW+ox+i)*4+k]=Math.min(255,Math.round(Math.sqrt(Math.min(1,s/EMAX))*255+ (((i*7+j*13)&3)-1.5)*.22))}})});
  // ---- light on the corners of solid things
  function vlight(P,Nn,A,vis=true){const n=P.length/3,id=new Uint8Array(n*4).fill(255),E=new Float32Array(n*4);
    for(let i=0;i<n;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2],a=Nn[i*3],b=Nn[i*3+1],g=Nn[i*3+2],X_=x+a*.03,Y_=Math.min(2.98,Math.max(.012,y+b*.03)),Z_=z+g*.03;let c=Math.floor(X_/S)+nx*(Math.floor(Z_/S)+nz*Math.max(0,Math.min(2,Math.floor(Y_/H))));if(!kind[c])c=Math.floor((x+a*.2)/S)+nx*(Math.floor((z+g*.2)/S)+nz*Math.max(0,Math.min(2,Math.floor(Y_/H))));if(!kind[c])continue;const ao=A?A[i]:1;
      for(let k=0;k<4;k++){const li=pr[c*4+k];if(li===255)break;id[i*4+k]=li;let d=0;if(pD[c*4+k]>0||(cellL.get(c)||[]).includes(li))d=direct(li,X_,Y_,Z_,a,b,g,vis&&occ.size>0);E[i*4+k]=Math.sqrt(Math.min(1,(d*(.35+.65*ao)+pA[c*4+k]*1.5*ao)/EMAX))}}
    return{id,E}}
  return{F,at,AW,AH,fl,pr,pA,pD,fidx,vlight}}
// ---- triangles of the ducts
export function meshes(W,B){const{F}=B,n=F.length,pos=new Float32Array(n*12),nor=new Int8Array(n*12),tan=new Int8Array(n*12),uv=new Float32Array(n*8),lm=new Float32Array(n*8),la=new Uint8Array(n*4),li=new Uint8Array(n*16),cell=new Int32Array(n);
  F.forEach((f,i)=>{const q=f.fr,ox=i%PER*CH,oy=Math.floor(i/PER)*CH;cell[i]=f.c;const k=W.kind[f.c],lu=Math.hypot(q[3],q[4],q[5]);for(let c=0;c<4;c++){const u=c===1||c===2?1:0,v=c>1?1:0,o=i*4+c;for(let a=0;a<3;a++){pos[o*3+a]=q[a]+q[3+a]*u+q[6+a]*v;nor[o*3+a]=q[9+a]*127}
      let uu=u,vv=v,t=[q[3]/lu,q[4]/lu,q[5]/lu];
      if(k===1&&f.d>3){const r=f.r,lv=Math.hypot(q[6],q[7],q[8]),V=[q[6]/lv,q[7]/lv,q[8]/lv];if(r===1){uu=v;vv=1-u;t=V}else if(r===2){uu=1-u;vv=1-v;t=t.map(x=>-x)}else if(r===3){uu=1-v;vv=u;t=V.map(x=>-x)}}
      else if(f.f&&k!==3){uu=1-uu;t=t.map(x=>-x*.5)}
      if(k===3||k===4&&f.L===8){const s=f.d<2?W.cz(f.c):W.cx(f.c);const bk=f.d===1||f.d===2;uu=(s%3+(bk?1-u:u))/3;vv=f.d===5?(v+(300-W.cz(f.c))%3)/3:f.d===4?(v+W.cz(f.c)%3)/3:(v+W.cy(f.c))/3;t=[q[3]/lu,q[4]/lu,q[5]/lu];if(bk)t=t.map(x=>-x*.5)}
      if(k===2&&f.d<4)vv=(v+W.cy(f.c))/3;
      tan[o*3]=t[0]*127;tan[o*3+1]=t[1]*127;tan[o*3+2]=t[2]*127;uv[o*2]=uu;uv[o*2+1]=vv;lm[o*2]=(ox+1+u*T)/B.AW;lm[o*2+1]=(oy+1+v*T)/B.AH;la[o]=f.L;for(let a=0;a<4;a++)li[o*4+a]=B.fl[i*4+a]}});
  // seams between the sheets
  const sp=[],sn=[],sc=[],su=[],st=[],sl=[];const box=(x0,y0,z0,x1,y1,z1,c,skip,L)=>{const f=[[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],[0,0,-1]],[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],[0,0,1]],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],[1,0,0]],[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],[-1,0,0]],[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],[1,0,0]],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],[1,0,0]]];
      f.forEach((q,i)=>{if(skip>>i&1)return;for(let k=0;k<4;k++){sp.push(...q[k]);sn.push(...q[4]);st.push(...q[5]);const a=q[k],t=q[5];su.push((a[0]*t[0]+a[1]*t[1]+a[2]*t[2])/S+.5*i,(q[4][1]?a[2]*(t[0]?1:0)+a[0]*(t[2]?1:0):a[1])/S);sl.push(L)}sc.push(c)})};
  const w=.015,p=.013;
  for(let c=0;c<W.N;c++){if(!W.kind[c])continue;for(const d of[0,2]){if(!(W.open[c]>>d&1))continue;const b=W.nb(c,d),ka=W.kind[c],kb=W.kind[b];if(ka>1&&kb>1)continue;const x0=W.cx(c)*S,z0=W.cz(c)*S;
      let w0=w,w1=w,q=p,L=0;if(ka>1||kb>1){L=11;if(ka>1){w0=.05;w1=.0}else{w0=.0;w1=.05}q=-.0}
      if(d===0){const X0=x0+S;if(q){box(X0-w0,0,z0,X0+w1,q,z0+S,c,32,L);box(X0-w0,H-q,z0,X0+w1,H,z0+S,c,16,L);box(X0-w0,0,z0,X0+w1,H,z0+q,c,8,L);box(X0-w0,0,z0+S-q,X0+w1,H,z0+S,c,4,L)}
        else{const o=.075,r=ka>1?-1:1,a=X0+(r<0?-.045:0),e=X0+(r<0?0:.045),cc=ka>1?c:b;box(a,H,z0-o,e,H+o,z0+S+o,cc,0,L);box(a,0,z0-o,e,H,z0,cc,0,L);box(a,0,z0+S,e,H,z0+S+o,cc,0,L)}}
      else{const Z0=z0+S;if(q){box(x0,0,Z0-w0,x0+S,q,Z0+w1,c,32,L);box(x0,H-q,Z0-w0,x0+S,H,Z0+w1,c,16,L);box(x0,0,Z0-w0,x0+q,H,Z0+w1,c,2,L);box(x0+S-q,0,Z0-w0,x0+S,H,Z0+w1,c,1,L)}
        else{const o=.075,r=ka>1?-1:1,a=Z0+(r<0?-.045:0),e=Z0+(r<0?0:.045),cc=ka>1?c:b;box(x0-o,H,a,x0+S+o,H+o,e,cc,0,L);box(x0-o,0,a,x0,H,e,cc,0,L);box(x0+S,0,a,x0+S+o,H,e,cc,0,L)}}}}
  const P=new Float32Array(sp),Nn=new Float32Array(sn),v=B.vlight(P,Nn,null);
  return{a:{pos,nor,tan,uv,lm,la,li,cell},s:{pos:P,nor:Nn,tan:new Float32Array(st),uv:new Float32Array(su),la:new Uint8Array(sl),li:v.id,E:v.E,cell:new Int32Array(sc)}}}
