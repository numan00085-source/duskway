import * as THREE from 'three';
export const flagTime={value:0};
function star(c,cx,cy,r){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.382:r;c.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}c.closePath();c.fill()}
export function usaTexture(){
  const W=760,H=400,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  for(let i=0;i<13;i++){c.fillStyle=i%2?'#f4f3ef':'#b22234';c.fillRect(0,i*H/13,W,H/13+1)}
  const cw=W*.4,ch=H*7/13;c.fillStyle='#3c3b6e';c.fillRect(0,0,cw,ch);c.fillStyle='#f4f3ef';
  for(let r=0;r<9;r++){const n=r%2?5:6;for(let k=0;k<n;k++){const x=cw*((r%2?2:1)+k*2)/12.0,y=ch*(r+1)/10;star(c,x,y,H*.026)}}
  // subtle cloth weave
  c.globalAlpha=.06;c.fillStyle='#000';for(let y=0;y<H;y+=3)c.fillRect(0,y,W,1);c.globalAlpha=1;
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function bdTexture(){
  const W=600,H=360,cv=document.createElement('canvas');cv.width=W,cv.height=H;const c=cv.getContext('2d');
  c.fillStyle='#006a4e';c.fillRect(0,0,W,H);c.fillStyle='#f42a41';c.beginPath();c.arc(W*.45,H/2,H*.2,0,Math.PI*2);c.fill();
  c.globalAlpha=.07;c.fillStyle='#000';for(let y=0;y<H;y+=3)c.fillRect(0,y,W,1);c.globalAlpha=1;
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
let USA=null;
export function usaMaterial(){
  if(USA)return USA;
  USA=new THREE.MeshStandardMaterial({map:usaTexture(),side:THREE.DoubleSide,roughness:.85,metalness:0,emissive:0xffffff,emissiveMap:null,emissiveIntensity:0});
  USA.onBeforeCompile=sh=>{sh.uniforms.uT=flagTime;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aDir;attribute float aAmp;uniform float uT;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=dot(position,vec3(2.1,.9,2.1))*1.7-uT*5.0;transformed+=aDir*(sin(ph)+.4*sin(ph*2.3+1.))*aAmp;')};
  return USA}
// flag plane, hoist edge at local x=0, top at y=0 hanging down; matrix places it in the world
export function flagGeo(w,h,matrix,amp=.1){
  const g=new THREE.PlaneGeometry(w,h,14,6);g.translate(w/2,-h/2,0);
  const uv=g.attributes.uv,n=g.attributes.position.count,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=Math.min(1,uv.getX(i)*1.2)*amp*Math.min(w,1.5);
  g.setAttribute('aAmp',new THREE.BufferAttribute(a,1));g.applyMatrix4(matrix);g.setAttribute('aDir',g.attributes.normal.clone());return g}
// small animated Bangladesh flag for the rickshaw mast (CPU wave, trails backwards along -z)
export function bdFlag(){
  const g=new THREE.PlaneGeometry(.78,.47,16,6);g.translate(.39,-.235,0);
  const m=new THREE.MeshStandardMaterial({map:bdTexture(),side:THREE.DoubleSide,roughness:.8});
  const mesh=new THREE.Mesh(g,m);mesh.rotation.y=Math.PI/2; // plane normal = +x; hoist at mast, flag extends along -z? (+x local -> -z after rotation of -90)
  mesh.rotation.y=Math.PI/4;mesh.castShadow=true;
  const base=g.attributes.position.array.slice(),pos=g.attributes.position;
  let t=0;
  return{mesh,update(dt,speed){t+=dt;const sp=Math.min(1,speed/8),droop=(1-sp)*.55;
    for(let i=0;i<pos.count;i++){const x=base[i*3],y=base[i*3+1],k=x/.78;
      const wv=Math.sin(x*14-t*(7+speed*.9))*.035*k*(.4+sp)+Math.sin(x*23-t*11)*.012*k;
      pos.setXYZ(i,x,y-droop*k*k*Math.abs(y+.23)*.9-(1-sp)*k*.05*0,wv)}
    pos.needsUpdate=true;g.computeVertexNormals()}}}
