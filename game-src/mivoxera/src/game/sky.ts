import * as THREE from 'three';
export function makeSky(top: number, mid: number, bottom: number) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: new THREE.Color(top) }, m: { value: new THREE.Color(mid) }, b: { value: new THREE.Color(bottom) } },
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 p;uniform vec3 t,m,b;void main(){float h=p.y;vec3 c=h>0.?mix(m,t,pow(h,.6)):mix(m,b,pow(-h,.5));gl_FragColor=vec4(c,1.);}' });
  const s = new THREE.Mesh(new THREE.SphereGeometry(900, 24, 16), m); s.renderOrder = -10; return s;
}
export function stars(n = 400, r = 800) { const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, y = Math.random() * 0.9 + 0.05, q = Math.sqrt(1 - y * y); p[i * 3] = Math.cos(a) * q * r; p[i * 3 + 1] = y * r; p[i * 3 + 2] = Math.sin(a) * q * r; } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8 })); }
export function cloud(x: number, y: number, z: number, s = 1) { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0x8ea8ff, emissiveIntensity: 0.25, transparent: true, opacity: 0.92 }); for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(2 + Math.random() * 1.6, 10, 8), m); b.position.set(i * 2.2 - 4.4, Math.random() * 0.8, Math.random() * 1.6); b.scale.y = 0.6; g.add(b); } g.position.set(x, y, z); g.scale.setScalar(s); return g; }
