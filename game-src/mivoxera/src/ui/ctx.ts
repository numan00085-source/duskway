import * as THREE from 'three';
import { Input } from '../core/input';
import type { Net, SelfState } from '../game/net';
import type { Voice } from '../game/voice';
import type { Avatar } from '../game/avatar';
export type WorldId = 'lobby' | 'hub' | 'obby' | 'city' | 'build' | 'petopia' | 'kick' | 'blast' | 'race' | 'frost' | 'coral' | 'pines' | 'neon' | 'canyon' | 'lava' | 'hoops' | 'tiles' | 'moon' | 'savanna' | 'temple' | 'dunes' | 'ember' | 'fjord' | 'blossom' | 'windmill' | 'castle' | 'harvest' | 'harbor' | 'mushroom' | 'autumn' | 'crystal' | 'park' | 'cloud' | 'mart';
export interface Ctx { renderer: THREE.WebGLRenderer; input: Input; ui: HTMLElement; net: Net; voice: Voice; toast(msg: string): void; cam(): THREE.PerspectiveCamera | null; go(w: WorldId, opt?: string): void; snap(): Promise<string>; gfx(): { shadows: boolean; pr: number; grass: number; bloom: boolean } }
export interface World { scene: THREE.Scene; camera: THREE.PerspectiveCamera; room?: string; update(dt: number): void; self?(): SelfState; exit(): void; dbg?: unknown; avatar?: Avatar; sync?(): void; /* a world may draw its own picture */ render?(dt: number): void }
