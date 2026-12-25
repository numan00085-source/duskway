// Turns the CC BY car (Eric Chadwick, Darmstadt Graphics Group) into our own road cars: new proportions, no logos, light enough for a browser.
import {NodeIO,Document} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {MeshoptSimplifier as S} from 'meshoptimizer';
import fs from 'fs';await S.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);const doc=await io.read('/home/claude/city/assets/concept.glb');
const DROP=/^(Interior(?!Rear)|Engine|License|Axles|BodyHoodUnder|BodyHoodInterior|BodyWindshieldWipersBase|WheelRear.Brake(?!Disc))/;
const parts=[];// {mat,wheel,p,n,u,u2,i,name}
for(const n of doc.getRoot().listNodes()){const m=n.getMesh();if(!m)continue;let nm=n.getName(),wl='';for(let q=n;q;q=q.getParentNode?.()){const x=(q.getName()||'').match(/^Wheel(Front|Rear)(L|R)/);if(x){wl=x[1][0]+x[2];break}}
  const M=n.getWorldMatrix();for(const pr of m.listPrimitives()){const mt=pr.getMaterial()?.getName()||'None',P=pr.getAttribute('POSITION').getArray(),N=pr.getAttribute('NORMAL').getArray(),get=k=>{const a=pr.getAttribute(k);if(!a)return null;const r=new Float32Array(a.getCount()*2),t=[];for(let i=0;i<a.getCount();i++){a.getElement(i,t);r[i*2]=t[0];r[i*2+1]=t[1]}return r};
    const c=P.length/3,p=new Float32Array(c*3),nn=new Float32Array(c*3),pa=pr.getAttribute('POSITION'),na=pr.getAttribute('NORMAL'),t=[];for(let i=0;i<c;i++){pa.getElement(i,t);for(let k=0;k<3;k++)p[i*3+k]=M[k]*t[0]+M[4+k]*t[1]+M[8+k]*t[2]+M[12+k];na.getElement(i,t);const v=[0,1,2].map(k=>M[k]*t[0]+M[4+k]*t[1]+M[8+k]*t[2]),l=Math.hypot(...v)||1;for(let k=0;k<3;k++)nn[i*3+k]=v[k]/l}
    parts.push({name:nm,mesh:m.getName(),mat:mt,wl,p,n:nn,u:get('TEXCOORD_0'),u2:get('TEXCOORD_1'),i:Uint32Array.from(pr.getIndices().getArray())})}}
if(process.argv[2]==='list'){for(const q of parts)console.log(q.name,'|',q.mesh,'|',q.mat,q.wl,q.i.length/3,[0,1,2].map(k=>{let a=9,b=-9;for(let i=k;i<q.p.length;i+=3){a=Math.min(a,q.p[i]);b=Math.max(b,q.p[i])}return a.toFixed(2)+'..'+b.toFixed(2)}).join(' '),q.u?'u':'',q.u2?'u2':'');
for(const m of doc.getRoot().listMaterials())console.log(m.getName(),m.getBaseColorFactor().map(x=>+x.toFixed(2)).join(),m.getRoughnessFactor(),m.getMetallicFactor(),m.getEmissiveFactor().join(),m.getOcclusionTextureInfo()?.getTexCoord());
doc.getRoot().listTextures().forEach((t,i)=>fs.writeFileSync('/tmp/cartex_'+i+'.png',t.getImage()))}
export {parts,S,DROP};
