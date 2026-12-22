import * as THREE from 'three';
import { Input } from '../core/input';
export interface Ctx { renderer: THREE.WebGLRenderer; input: Input; ui: HTMLElement; toast(msg: string): void; go(w: 'hub' | 'obby', opt?: string): void; gfx(): { shadows: boolean; pr: number } }
export interface World { scene: THREE.Scene; camera: THREE.PerspectiveCamera; update(dt: number): void; exit(): void; dbg?: unknown }
