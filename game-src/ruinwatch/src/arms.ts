import * as THREE from 'three';
import {pack,tex} from './assets';
import type {Hold} from './soldier';
export interface Gun{id:string;name:string;ammo:string;mag:number;dmg:number;rof:number;auto:boolean;vel:number;spread:number;hip:number;rx:number;ry:number;reload:number;pellets?:number;zoom:number;sight:number;hold:Hold;muz:THREE.Vector3;range:number;tier:number;bolt?:number;snd:string}
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
export const GUNS:Record<string,Gun>={
  rifle:{id:'rifle',name:'RW-4 Rifle',ammo:'am1',mag:30,dmg:33,rof:.088,auto:true,vel:720,spread:.0022,hip:.020,rx:.0042,ry:.0088,reload:2.2,zoom:1.7,sight:.132,range:400,tier:3,snd:'rifle',muz:v(0,.063,-.59),hold:{grip:v(.02,-.035,.055),fore:v(-.012,.018,-.27),len:.59,stock:.30}},
  heavy:{id:'heavy',name:'KR-7 Rifle',ammo:'am2',mag:30,dmg:41,rof:.104,auto:true,vel:640,spread:.0030,hip:.024,rx:.0068,ry:.0125,reload:2.5,zoom:1.7,sight:.127,range:380,tier:3,snd:'heavy',muz:v(0,.055,-.62),hold:{grip:v(.02,-.035,.055),fore:v(-.012,.005,-.26),len:.62,stock:.30}},
  smg:{id:'smg',name:'VK-9 SMG',ammo:'am3',mag:32,dmg:24,rof:.068,auto:true,vel:400,spread:.0052,hip:.014,rx:.0032,ry:.0052,reload:1.9,zoom:1.4,sight:.117,range:160,tier:2,snd:'smg',muz:v(0,.05,-.35),hold:{grip:v(.022,-.035,.055),fore:v(-.012,-.01,-.215),len:.35,stock:.20}},
  shot:{id:'shot',name:'Brace-12 Shotgun',ammo:'am4',mag:6,dmg:16,rof:.78,auto:false,vel:360,spread:.034,hip:.046,rx:.014,ry:.040,reload:3.0,pellets:9,zoom:1.3,sight:.085,range:55,tier:2,bolt:.5,snd:'shot',muz:v(0,.058,-.58),hold:{grip:v(.02,-.03,.075),fore:v(-.012,-.005,-.27),len:.58,stock:.29}},
  snip:{id:'snip',name:'Longbow Sniper',ammo:'am2',mag:5,dmg:92,rof:1.55,auto:false,vel:900,spread:.0004,hip:.060,rx:.008,ry:.050,reload:3.2,zoom:6,sight:.132,range:900,tier:4,bolt:1.1,snd:'snip',muz:v(0,.062,-.76),hold:{grip:v(.02,-.035,.06),fore:v(-.012,-.02,-.25),len:.76,stock:.31}},
  pist:{id:'pist',name:'P-9 Pistol',ammo:'am3',mag:15,dmg:26,rof:.15,auto:false,vel:360,spread:.0070,hip:.016,rx:.004,ry:.014,reload:1.5,zoom:1.3,sight:.058,range:90,tier:1,snd:'pist',muz:v(0,.038,-.165),hold:{grip:v(.022,-.03,.06),fore:v(-.022,-.045,.03),len:.16,stock:0,one:true}},
};
export const ITEM:Record<string,{name:string;n?:number;kind:string;max?:number;icon:string}>={
  am1:{name:'Rifle ammo',n:30,kind:'ammo',icon:'ammo'},am2:{name:'Heavy ammo',n:20,kind:'ammo',icon:'ammo'},am3:{name:'Light ammo',n:30,kind:'ammo',icon:'ammo'},am4:{name:'Shells',n:8,kind:'ammo',icon:'shell'},
  band:{name:'Bandages',n:2,kind:'heal',icon:'band'},med:{name:'First aid kit',n:1,kind:'heal',icon:'med'},drink:{name:'Energy drink',n:1,kind:'heal',icon:'drink'},
  frag:{name:'Grenade',n:1,kind:'throw',icon:'frag'},smoke:{name:'Smoke',n:1,kind:'throw',icon:'smoke'},wall:{name:'Guard wall',n:1,kind:'throw',icon:'wall'},
  vest1:{name:'Light vest',kind:'vest',icon:'vest'},vest2:{name:'Combat vest',kind:'vest',icon:'vest'},vest3:{name:'Heavy vest',kind:'vest',icon:'vest'},helm1:{name:'Light helmet',kind:'helm',icon:'helm'},helm2:{name:'Combat helmet',kind:'helm',icon:'helm'},helm3:{name:'Heavy helmet',kind:'helm',icon:'helm'},
  bag:{name:'Backpack',kind:'bag',icon:'bag'},scope:{name:'4x scope',kind:'scope',icon:'scope'}
};
for(const k in GUNS)ITEM[k]={name:GUNS[k].name,kind:'gun',icon:'gun'};
export const geos:Record<string,THREE.BufferGeometry>={};export let itemMat:THREE.MeshStandardMaterial,itemMatI:THREE.MeshStandardMaterial,itemMatC:THREE.MeshStandardMaterial;
export async function loadArms(){
  const[b,c,n,r]=await Promise.all([pack('item.bin'),tex('item_c.webp',true,8),tex('item_n.webp'),tex('item_r.webp')]);
  itemMat=new THREE.MeshStandardMaterial({map:c,normalMap:n,roughnessMap:r,metalnessMap:r,roughness:1,metalness:1,envMapIntensity:1.3});itemMatI=itemMat.clone();itemMatC=itemMat.clone();// lying on the ground: own copies, so the card never has to switch programs inside one material
 
  for(const k of b.h.names){const g=new THREE.BufferGeometry(),s=b.a['p_'+k],p=new Float32Array(s.length);for(let i=0;i<p.length;i++)p[i]=s[i]/b.h.q;g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(b.a['n_'+k],3,true));g.setAttribute('uv',new THREE.BufferAttribute(b.a['u_'+k],2,true));g.setIndex(new THREE.BufferAttribute(b.a['i_'+k],1));g.computeBoundingBox();g.computeBoundingSphere();geos[k]=g}
}
export const gunMesh=(id:string)=>{const m=new THREE.Mesh(geos[id],itemMat);return m};
