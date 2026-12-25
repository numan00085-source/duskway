import {parts,S} from './car.mjs';import fs from 'fs';import {execSync} from 'child_process';
import {MeshoptEncoder as E} from 'meshoptimizer';await E.ready;
const G=q=>{const n=q.name||q.mesh,m=q.mat;
  if(/^Interior(Steering|Dash|Pedal|Floor|Mid)|^Engine|^Axles|HoodInterior|HoodUnder|^License|WipersBase/.test(n)&&!/InteriorFloor$|InteriorMid/.test(n))return null;
  if(q.wl){if(q.wl!=='FL'&&q.wl!=='RL')return null;if(q.wl==='FL')return null;return {Rim1:'rimd',Rim2:'rim',Disc:'disc',Brake:'cal',Tireside:'tire',Tiretread:'tire'}[m]}
  if(m==='Glass')return n==='BodyWindshield'?'glassf':'glass';if(m==='Brakelight')return 'brake';if(m==='Signallight')return 'sig';if(m==='Headlight')return 'head';if(m==='Mirror')return 'mir';
  if(n==='BodyHood')return 'hood';if(n==='BodyHoodTopgrill')return 'hoodt';if(/Wipers/.test(n))return 'wip';
  if(m==='Paint 1 Carmine')return 'paint';if(/^InteriorCage/.test(n))return 'cage';if(/^InteriorDoor/.test(n))return 'door';if(/^Interior/.test(n))return 'seat';return 'trim'};
const g={};for(const q of parts){const k=G(q);if(!k)continue;(g[k]=g[k]||[]).push(q)}
const wc=[.98,.383,-1.31];
function build(ratio,out,skip=[],err=.01){const H={},B=[];let off=0,tot=0;const put=a=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);const pad=(4-b.length%4)%4;B.push(b,Buffer.alloc(pad));const o=off;off+=b.length+pad;return o};
  for(const k in g){if(skip.includes(k))continue;let P=[],N=[],U=[],I=[];for(const q of g[k]){const b=P.length/3;for(let i=0;i<q.p.length;i++)P.push(q.p[i]);for(const x of q.n)N.push(x);const u=q.u2||new Float32Array(q.p.length/3*2);for(const x of u)U.push(x);for(const x of q.i)I.push(x+b)}
    const wh=/^(rimd?|disc|cal|tire)$/.test(k);if(wh)for(let i=0;i<P.length;i+=3){P[i]-=wc[0];P[i+1]-=wc[1];P[i+2]-=wc[2]}
    let p=new Float32Array(P),n=new Float32Array(N),u=new Float32Array(U),idx=new Uint32Array(I);
    const r=typeof ratio==='object'?(ratio[k]??ratio._):ratio;
    if(r<1){const at=new Float32Array(p.length/3*3);at.set(n);const [ni]=S.simplifyWithAttributes(idx,p,3,at,3,[.35,.35,.35],null,Math.floor(idx.length*r/3)*3,err*(wh?3:1),wh?['Permissive']:[]);idx=new Uint32Array(ni)}
    // keep only the used points
    const mp=new Int32Array(p.length/3).fill(-1),K=[],D=new Map();for(let i=0;i<idx.length;i++){const v=idx[i];if(mp[v]<0){const key=[0,1,2].map(q=>Math.round(p[v*3+q]*4000)).join()+'|'+[0,1,2].map(q=>Math.round(n[v*3+q]*20)).join()+'|'+Math.round(u[v*2]*2000)+','+Math.round(u[v*2+1]*2000);if(D.has(key))mp[v]=D.get(key);else{mp[v]=K.length;D.set(key,K.length);K.push(v)}}idx[i]=mp[v]}
    const c=K.length,p2=new Int16Array(c*3),n2=new Int8Array(c*3),u2=new Uint16Array(c*2);K.forEach((v,i)=>{for(let q=0;q<3;q++){p2[i*3+q]=Math.round(p[v*3+q]*12000);n2[i*3+q]=Math.round(Math.max(-1,Math.min(1,n[v*3+q]))*127)}for(let q=0;q<2;q++)u2[i*2+q]=Math.round(Math.max(0,Math.min(1,u[v*2+q]))*65535)});
    const ix=c<65536?new Uint16Array(idx):idx;H[k]={c,t:idx.length/3,p:put(p2),n:put(n2),u:put(u2),i:put(ix),w:ix.BYTES_PER_ELEMENT};tot+=idx.length/3;}
  const h=Buffer.from(JSON.stringify(H));const pad=(4-h.length%4)%4;const L=Buffer.alloc(4);L.writeUInt32LE(h.length+pad);fs.writeFileSync(out,Buffer.concat([L,h,Buffer.alloc(pad,32),...B]));console.log(out,tot,fs.statSync(out).size,Object.entries(H).map(([k,v])=>k+':'+v.t).join(' '))}
build({_:.55,wip:.05,rimd:.35,rim:.6,cal:.15,seat:.3,door:.5,cage:.8,trim:.45},'public/m/car.bin');
build({_:.10,wip:.01,rimd:.09,rim:.25,cal:.02,tire:.7,glass:.12,glassf:.12,paint:.13,hood:.13,trim:.08,head:.5,brake:.5,sig:.5,mir:.1,hoodt:.05},'public/m/car_t.bin',['seat','door','cage','wip','cal','disc'],.03);
build({_:.028,rimd:.03,rim:.10,tire:.5,glass:.05,glassf:.05,paint:.045,hood:.04,trim:.02,head:.3,brake:.3,sig:.4},'public/m/car_f.bin',['seat','door','cage','wip','cal','disc','mir','hoodt'],.12);

build({_:.006,glass:.012,glassf:.02,paint:.010,hood:.010,trim:.006,head:.06,brake:.05,sig:.06},'public/m/car_g.bin',['seat','door','cage','wip','cal','disc','mir','hoodt','rim','rimd','tire'],.5);
