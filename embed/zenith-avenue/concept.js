import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
let SRC=null;
export async function loadConcept(url,onProgress){
  const mod=await import('./concept_data.js');if(onProgress)onProgress(.7);
  const bin=atob(mod.default),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
  const g=await new Promise((res,rej)=>new GLTFLoader().parse(buf.buffer,'',res,rej));
  SRC=g.scene;
  SRC.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(m&&m.transmission>0){m.transmission=0;m.transparent=true;m.opacity=.28;m.color.set(0x0a0d12);m.roughness=.05;m.metalness=.2;m.envMapIntensity=1.6;m.depthWrite=false}});
  return true;
}
export const CONCEPT_DIM={L:4.3,hw:1.05,R:.384,lwb:2.8};
export function buildConcept(color){
  const root=SRC.clone(true);
  const car=new THREE.Group();car.add(root);
  // materials: clone so paint recolour stays per instance
  const cache=new Map();
  const mats={tail:[],head:[]};
  root.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;
    let m=cache.get(o.material);if(!m){m=o.material.clone();cache.set(o.material,m);
      if(/^Paint 1/.test(m.name)&&color){m.color.set(color);m.clearcoat=1;m.clearcoatRoughness=.04;m.metalness=Math.max(m.metalness,.5);m.roughness=.28;m.envMapIntensity=1.5}
      if(/Brakelight/i.test(m.name))mats.tail.push(m);if(/Headlight/i.test(m.name))mats.head.push(m)}
    o.material=m});
  root.updateMatrixWorld(true);
  const spin=[],pivots=[];
  for(const n of['WheelFrontL','WheelFrontR','WheelRearL','WheelRearR']){
    const w=root.getObjectByName(n);if(!w)continue;
    const wp=new THREE.Vector3();w.getWorldPosition(wp);
    const pv=new THREE.Group();pv.position.copy(wp);car.add(pv);car.updateMatrixWorld(true);pv.attach(w);
    const ax=new THREE.Vector3(1,0,0).applyQuaternion(w.quaternion);w.quaternion.premultiply(new THREE.Quaternion().setFromUnitVectors(ax,new THREE.Vector3(1,0,0)));
    for(const ch of[...w.children])if(/BrakePad/.test(ch.name))pv.attach(ch);
    w.userData.q0=w.quaternion.clone();w.userData.ax=new THREE.Quaternion();
    spin.push(w);pivots.push({pivot:pv,front:/Front/.test(n)})}
  car.userData.spin=spin;car.userData.pivots=pivots;car.userData.conceptSpin=true;
  car.userData.tailMats=mats.tail;
  car.userData.spinTo=(w,a)=>{w.quaternion.copy(w.userData.q0).multiply(w.userData.ax.setFromAxisAngle(new THREE.Vector3(1,0,0),a))};
  return car;
}
