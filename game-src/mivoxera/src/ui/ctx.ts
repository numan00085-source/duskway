import * as THREE from 'three';
import { Input } from '../core/input';
import type { Net, SelfState } from '../game/net';
import type { Avatar } from '../game/avatar';
export type WorldId = 'hub' | 'obby' | 'city' | 'build' | 'petopia';
export interface Ctx { renderer: THREE.WebGLRenderer; input: Input; ui: HTMLElement; net: Net; toast(msg: string): void; go(w: WorldId, opt?: string): void; snap(): Promise<string>; gfx(): { shadows: boolean; pr: number; grass: number; bloom: boolean } }
export interface World { scene: THREE.Scene; camera: THREE.PerspectiveCamera; room?: string; update(dt: number): void; self?(): SelfState; exit(): void; dbg?: unknown; avatar?: Avatar; sync?(): void }
