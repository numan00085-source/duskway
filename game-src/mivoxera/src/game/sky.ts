import * as THREE from 'three';
export interface SkyCfg { top: number; mid: number; bot: number; sun: [number, number, number]; sunCol: number; cloud?: number; star?: number }
export class Sky {
  static hdr = false; mesh: THREE.Mesh; u: Record<string, THREE.IUniform>;
  constructor(c: SkyCfg) {
    this.u = { uT: { value: 0 }, top: { value: new THREE.Color(c.top) }, mid: { value: new THREE.Color(c.mid) }, bot: { value: new THREE.Color(c.bot) }, sd: { value: new THREE.Vector3(...c.sun).normalize() }, sc: { value: new THREE.Color(c.sunCol) }, hd: { value: Sky.hdr ? 1 : 0 }, cl: { value: c.cloud ?? 0.55 }, st: { value: c.star ?? 0 } };
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false, uniforms: this.u,
      vertexShader: 'varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=q;}',
      fragmentShader: `varying vec3 p;uniform vec3 top,mid,bot,sd,sc;uniform float uT,cl,st,hd;
      float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.07+3.1;a*=.5;}return s;}
      void main(){vec3 d=normalize(p);float h=d.y;vec3 c=h>0.?mix(mid,top,pow(h,.55)):mix(mid,bot,pow(min(1.,-h*1.6),.6));
      float s=max(0.,dot(d,sd));c+=sc*(pow(s,900.)*2.5+pow(s,60.)*.35+pow(s,6.)*.16);
      if(st>.01&&h>0.){vec2 q=d.xz/(h+.35)*38.;vec2 id=floor(q);float r=h2(id);float k=smoothstep(.12,.0,length(fract(q)-.5))*step(.93,r);c+=k*st*(.6+.4*sin(uT*2.+r*90.));}
      if(h>.015){vec2 q=d.xz/(h+.16)*1.15+uT*.006;float n=fb(q);float n2=fb(q+sd.xz*.12);float a=smoothstep(.62-cl*.2,.86-cl*.1,n)*smoothstep(.015,.2,h);vec3 cc=mix(mix(mid,vec3(1.),.75),sc,.18)*(1.-clamp((n2-n)*-2.2+.05,-.1,.35))*(1.-st*.72);c=mix(c,cc,a*cl*1.35);}
      if(hd>.5)c=pow(c,vec3(1.3))*1.75;gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = -10;
  }
}
/* image-based ambient light rendered from the sky itself */
export function envFrom(renderer: THREE.WebGLRenderer, c: SkyCfg, ground = 0x9a8a72) {
  const s = new THREE.Scene(); s.add(new Sky({ ...c, cloud: 0.3 }).mesh); const g = new THREE.Mesh(new THREE.CircleGeometry(400, 24), new THREE.MeshBasicMaterial({ color: ground })); g.rotation.x = -Math.PI / 2; g.position.y = -40; s.add(g);
  const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(s, 0.03, 0.1, 2000); pm.dispose(); return rt.texture;
}
export function sunLight(scene: THREE.Scene, dir: [number, number, number], col: number, inten: number, shadows: boolean, half = 34) {
  const l = new THREE.DirectionalLight(col, inten); l.position.set(...dir).normalize().multiplyScalar(80); l.castShadow = shadows; l.shadow.mapSize.set(2048, 2048); const c = l.shadow.camera; c.left = c.bottom = -half; c.right = c.top = half; c.near = 5; c.far = 200; l.shadow.bias = -0.0003; l.shadow.normalBias = 0.04; scene.add(l, l.target); return l;
}
const cm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0xaebccc, emissiveIntensity: 0.35 });
export function cloud(x: number, y: number, z: number, s = 1, seed = 1) { const g = new THREE.Group(); g.userData.cloud = true; let q = seed * 97; const r = () => { q = (q * 16807) % 2147483647; return q / 2147483647; }; for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 + r() * 1.9 - Math.abs(i - 3) * 0.3, 2), cm); b.position.set(i * 1.9 - 5.7, r() * 0.9, (r() - 0.5) * 2.4); b.scale.y = 0.62; g.add(b); } g.position.set(x, y, z); g.scale.setScalar(s); return g; }

/* moves the sun with the player in steps of whole shadow pixels, so shadow edges stay still while you walk */
const sx = new THREE.Vector3(), sy = new THREE.Vector3(), sd = new THREE.Vector3(), sc = new THREE.Vector3();
export function followSun(l: THREE.DirectionalLight, dir: THREE.Vector3, x: number, y: number, z: number, far = 80) { sd.copy(dir).normalize(); sx.set(0, 1, 0).cross(sd).normalize(); sy.copy(sd).cross(sx); const t = (l.shadow.camera.right - l.shadow.camera.left) / l.shadow.mapSize.x * 4; sc.set(x, y, z); const a = Math.round(sc.dot(sx) / t) * t, b = Math.round(sc.dot(sy) / t) * t, c = Math.round(sc.dot(sd) / t) * t; sc.set(0, 0, 0).addScaledVector(sx, a).addScaledVector(sy, b).addScaledVector(sd, c); l.target.position.copy(sc); l.position.copy(sc).addScaledVector(sd, far); }
