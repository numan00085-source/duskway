import * as THREE from 'three';
/** Reads the packed model files made by model/make.py. */
export const progress={done:0,total:1,cb:null as any};
const base=(import.meta as any).env?.BASE_URL||'./';
export async function pack(name:string){
  const b=await (await fetch(base+name)).arrayBuffer();const n=new DataView(b).getUint32(0,true);
  const h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));const T:any={int16:Int16Array,int8:Int8Array,uint8:Uint8Array,uint16:Uint16Array,uint32:Uint32Array,float32:Float32Array};
  const a:any={};for(const[k,t,o,c]of h.arr)a[k]=new T[t](b,4+n+o,c);tick();return{h,a};
}
export const tick=()=>{progress.done++;progress.cb?.(progress.done/progress.total)};
// pictures come in through fetch so they work inside a sandboxed frame too
export const loaded:THREE.Texture[]=[];
export async function tex(name:string,srgb=false,aniso=4){
  const b=await (await fetch(base+name)).blob();let im:any=null;
  // unpacked away from the main thread where the browser can, so the loading screen does not stop
  try{im=await createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{const u=URL.createObjectURL(b);im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=()=>no(Error('Could not load '+name));im.src=u});setTimeout(()=>URL.revokeObjectURL(u),8000)}
  const t=new THREE.Texture(im);t.flipY=false;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;t.needsUpdate=true;loaded.push(t);tick();return t}
export function geo(a:any,q:number,s='',skin=false){
  const g=new THREE.BufferGeometry(),p=new Float32Array(a['p'+s].length);for(let i=0;i<p.length;i++)p[i]=a['p'+s][i]/q;
  g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(a['n'+s],3,true));
  if(a['u'+s])g.setAttribute('uv',new THREE.BufferAttribute(a['u'+s],2,true));
  if(a['c'+s]){const c=a['c'+s],f=new Float32Array(c.length);for(let i=0;i<f.length;i++)f[i]=Math.pow(c[i]/255,2.2);g.setAttribute('color',new THREE.BufferAttribute(f,3))}
  g.setIndex(new THREE.BufferAttribute(a['i'+s],1));
  if(skin){g.setAttribute('skinIndex',new THREE.BufferAttribute(a['si'+s],4));g.setAttribute('skinWeight',new THREE.BufferAttribute(a['sw'+s],4,true))}
  g.computeBoundingSphere();return g;
}
