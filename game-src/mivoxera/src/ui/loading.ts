import * as THREE from 'three';
import { Avatar } from '../game/avatar';
import { DEFAULT_AVATAR } from '../core/catalog';
import { makeSky, stars } from '../game/sky';
export interface Loader { step(label: string, pct: number, status?: string): void; done(): Promise<void>; scene: THREE.Scene }
export function createLoading(ui: HTMLElement, renderer: THREE.WebGLRenderer): Loader {
  const d = document.createElement('div'); d.className = 'layer'; d.style.cssText = 'z-index:90;pointer-events:none';
  d.innerHTML = `<style>@keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}.ld{position:absolute;left:0;right:0;bottom:0;padding:26px min(8vw,70px) 30px;background:linear-gradient(0deg,rgba(4,7,28,.96),rgba(4,7,28,0))}
  .bar{height:10px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden;margin:10px 0 8px}.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2f7bff,#8a5cff,#5fe8ff);transition:width .25s;border-radius:9px;box-shadow:0 0 14px #5fe8ff}.st{display:flex;gap:18px;font-size:12px;opacity:.82;flex-wrap:wrap}</style>
  <div style="position:absolute;top:9vh;width:100%;text-align:center"><div style="font-size:min(11vw,64px);font-weight:900;letter-spacing:.22em;padding-left:.22em;background:linear-gradient(90deg,#fff,#5fe8ff 45%,#8a5cff);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 4px 22px rgba(80,120,255,.6))">MIVOXERA</div>
  <div style="font-size:min(3vw,13px);letter-spacing:.38em;opacity:.85;margin-top:4px">IMAGINE. CREATE. PLAY. EXPLORE.</div></div>
  <div class="ld"><div style="display:flex;justify-content:space-between;font-weight:800;font-size:14px"><span id="ll">Starting</span><span id="lp">0%</span></div><div class="bar"><i id="lb"></i></div>
  <div class="st"><span>Server: <b id="ls">checking</b></span><span>Assets: <b id="la">0</b></span><span style="opacity:.6;margin-left:auto">DUSKWAY presents</span></div></div>`;
  ui.appendChild(d);
  // living background: floating islands with avatars
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x1a2468, 40, 140); scene.add(makeSky(0x05082a, 0x2a3b9c, 0x6a4bd8), stars(300));
  scene.add(new THREE.HemisphereLight(0xbcd0ff, 0x4a3a9a, 1.1)); const sun = new THREE.DirectionalLight(0xfff0d8, 2.2); sun.position.set(8, 14, 10); scene.add(sun);
  const cam = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 1200); cam.position.set(0, 5, 22); cam.lookAt(0, 3, 0);
  const isl: { g: THREE.Group; y: number; s: number }[] = [], cols = [0x4cd07a, 0xffc24a, 0x5fe8ff, 0xff6fb0, 0x9a7bff];
  const av: Avatar[] = [];
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group(), x = (i - 2.5) * 8.2, z = -6 - (i % 2) * 7, r = 2.6 + (i % 3) * 0.6;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.92, 0.7, 20), new THREE.MeshStandardMaterial({ color: cols[i % 5], roughness: 0.8 })); const rock = new THREE.Mesh(new THREE.ConeGeometry(r * 0.92, r * 1.7, 14), new THREE.MeshStandardMaterial({ color: 0x5b5a8a, roughness: 1, flatShading: true })); rock.rotation.x = Math.PI; rock.position.y = -1.2; g.add(top, rock);
    const a = new Avatar({ ...DEFAULT_AVATAR, skin: i % 8, hair: (i % 5) + 1, hairColor: (i * 2) % 10, topColor: (i * 3 + 1) % 12, bottomColor: 9, hat: i === 2 ? 3 : i === 4 ? 1 : 0, face: i % 5, back: i === 1 ? 2 : 0 }); a.root.position.y = 0.35; a.root.scale.setScalar(1.5); a.root.rotation.y = 0.2 - i * 0.12; g.add(a.root); av.push(a);
    const tr = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.8, 7), new THREE.MeshStandardMaterial({ color: 0x2fa86a })); tr.position.set(r * 0.6, 1.3, -r * 0.2); g.add(tr);
    g.position.set(x, i * 0.4, z); scene.add(g); isl.push({ g, y: i * 0.4, s: i * 1.3 });
  }
  let raf = 0, t0 = performance.now(); const draw = () => { const t = (performance.now() - t0) / 1000; isl.forEach((o, i) => { o.g.position.y = o.y + Math.sin(t * 0.9 + o.s) * 0.5; av[i].update(0.016, i % 3 === 0 ? 'wave' : 'idle'); }); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); cam.position.x = Math.sin(t * 0.15) * 3; cam.lookAt(0, 3, 0); renderer.render(scene, cam); raf = requestAnimationFrame(draw); };
  draw(); let assets = 0; const $ = (id: string) => d.querySelector('#' + id) as HTMLElement;
  return {
    scene,
    step(label, pct, status) { $('ll').textContent = label; $('lp').textContent = Math.round(pct) + '%'; $('lb').style.width = pct + '%'; assets++; $('la').textContent = String(assets); if (status) $('ls').textContent = status; },
    done() { return new Promise(r => setTimeout(() => { d.style.transition = 'opacity .6s'; d.style.opacity = '0'; setTimeout(() => { cancelAnimationFrame(raf); d.remove(); scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); }); r(); }, 620); }, 350)); }
  };
}
