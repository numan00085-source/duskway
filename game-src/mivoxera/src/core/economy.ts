/* Numbers shared by the game and the account server, so both always agree on what things cost and what you can earn. */
import { CatKey, Bundle, bundleParts, CAT } from './catalog';
export const START = 150, DAILY = [10, 12, 15, 18, 20, 25, 40], GIFTS: [number, number][] = [[5, 3], [12, 5], [25, 8], [45, 12]], MISSION = 5;
/* most Mivo and XP that playing the worlds can give in one day */
export const DAY_MIVO = 30, DAY_XP = 2500;
export type JR = { l: number; c?: number; i?: [CatKey, number]; r?: number };
export const JOURNEY: JR[] = [{ l: 2, c: 20 }, { l: 3, i: ['pet', 2] }, { l: 4, c: 25 }, { l: 5, i: ['glasses', 2] }, { l: 6, i: ['trail', 1] }, { l: 7, r: 2 }, { l: 8, i: ['topStyle', 9] }, { l: 9, c: 40 }, { l: 10, i: ['pet', 4] }, { l: 12, i: ['back', 4] }, { l: 14, r: 4 }, { l: 16, i: ['trail', 4] }, { l: 18, c: 100 }, { l: 20, i: ['pet', 7] }];
export const MISSIONS: [string, string, number][] = [['stars', 'Collect 10 stars in Skybound Obby', 10], ['done', 'Finish a Skybound Obby run', 1], ['jobs', 'Deliver 3 parcels in Nova City', 3], ['blocks', 'Place 25 pieces in Buildverse', 25], ['treats', 'Gather 60 treats in Petopia', 60], ['goals', 'Score 3 goals or baskets', 3], ['tags', 'Tag 10 targets in Blaster Yard', 10], ['laps', 'Finish a race on Velocity Island', 1], ['finds', 'Find 12 collectibles in the open worlds', 12], ['edits', 'Change your avatar', 1]];
export const level = (xp: number) => Math.floor(Math.sqrt(xp / 60)) + 1;
export const today = () => new Date().toISOString().slice(0, 10);
export const dayN = (s: string) => Math.floor(Date.parse(s + 'T00:00:00Z') / 864e5);
/* a set costs the missing parts minus 25 percent, rounded to a clean number */
export function setPrice(b: Bundle, owned: (k: CatKey, id: number) => boolean) { const miss = bundleParts(b).filter(([k, id]) => !owned(k, id)).reduce((a, [k, id]) => a + CAT[k][id].price, 0); return Math.round(miss * 0.75 / 10) * 10; }
/* player IDs look like MVX-482K-917R: they never change and have no letters that are easy to mix up */
export const UID = /^MVX\d{3}[A-HJKMNP-Z]\d{3}[A-HJKMNP-Z]$/;
export const cleanUid = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
export const showUid = (u: string) => u.length === 11 ? `${u.slice(0, 3)}-${u.slice(3, 7)}-${u.slice(7)}` : u;
