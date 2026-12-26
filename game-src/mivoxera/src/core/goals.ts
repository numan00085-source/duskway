import * as S from './store';
import type { Account } from './store';
/* Three stars in every world. They read only what the game has already recorded, so nobody can lose or fake one by accident. */
type G = [string, (a: Account) => boolean];
const b = (k: string, n: number): G[1] => a => (a.tally.best[k] || 0) >= n, has = (k: string): G[1] => a => a.achievements.includes(k), f = (w: string, n: number, what: string): G => [`Find ${n} ${what} in one day`, b('f_' + w, n)];
export const GOALS: Record<string, [G, G, G]> = {
  mart: [['Put 5 things in your trolley', b('dm_t', 5)], ['Survive a night', b('dm_n', 1)], ['Survive night 5', b('dm_n', 5)]],
  kick: [['Score a goal', b('kg', 1)], ['Win a match', has('Match winner')], ['Score 10 goals', b('kg', 10)]],
  blast: [['Tag 5 rivals in one round', b('tg', 5)], ['Tag 10 rivals in one round', b('tg', 10)], ['Tag 15 rivals in one round', b('tg', 15)]],
  race: [['Finish a race', a => !!a.tally.best.race], ['Win a race', has('Race winner')], ['Finish 5 races', b('rn', 5)]],
  city: [['Deliver a parcel', a => a.city.jobs >= 1], ['Deliver 10 parcels', a => a.city.jobs >= 10], ['Find all 8 landmarks', has('City explorer')]],
  coral: [['Dig up the treasure of the day', has('Treasure hunter')], f('coral', 6, 'pearls'), f('coral', 12, 'pearls')],
  frost: [['Sled down through the gates', has('Downhill racer')], ['Sled down without missing a gate', has('Clean run')], f('frost', 12, 'snow crystals')],
  canyon: [['Stay in the air for 1.2 seconds', b('air', 1.2)], ['Stay in the air for 2 seconds', b('air', 2)], f('canyon', 12, 'sunstones')],
  pines: [['Catch a fish', has('First catch')], ['Catch a fish of 40 cm', b('fish', 40)], f('pines', 12, 'acorns')],
  neon: [['Finish the tower run', has('Top of the city')], f('neon', 6, 'power cores'), f('neon', 12, 'power cores')],
  moon: [['Jump 6 meters high', b('jump', 6)], f('moon', 6, 'star shards'), f('moon', 12, 'star shards')],
  obby: [['Finish the easy course', has('Finished easy')], ['Finish the medium course', has('Finished medium')], ['Finish the hard course', has('Finished hard')]],
  lava: [['Climb 8 meters', b('lh', 8)], ['Climb 18 meters', b('lh', 18)], ['Reach the flag on top', has('Crater climber')]],
  tiles: [['Last 3 rounds', b('tiles', 3)], ['Last 6 rounds', b('tiles', 6)], ['Last every round', has('Last one standing')]],
  hoops: [['Score 8 in the challenge', b('hoops', 8)], ['Score 20 in the challenge', b('hoops', 20)], ['Score 35 in the challenge', b('hoops', 35)]],
  savanna: [['Finish the Safari Run', a => !!a.tally.best.savanna], f('savanna', 6, 'golden masks'), f('savanna', 12, 'golden masks')],
  temple: [['Finish the Temple Climb', a => !!a.tally.best.temple], f('temple', 6, 'jade idols'), f('temple', 12, 'jade idols')],
  dunes: [['Finish the Dune Rally', a => !!a.tally.best.dunes], f('dunes', 6, 'lost scarabs'), f('dunes', 12, 'lost scarabs')],
  ember: [['Finish the Crater Run', a => !!a.tally.best.ember], f('ember', 6, 'fire opals'), f('ember', 12, 'fire opals')],
  fjord: [['Finish the Snow Trail', a => !!a.tally.best.fjord], f('fjord', 6, 'rune stones'), f('fjord', 12, 'rune stones')],
  blossom: [['Finish the Lantern Run', a => !!a.tally.best.blossom], f('blossom', 6, 'paper cranes'), f('blossom', 12, 'paper cranes')],
  windmill: [['Finish the Mill Run', a => !!a.tally.best.windmill], f('windmill', 6, 'golden bulbs'), f('windmill', 12, 'golden bulbs')],
  castle: [['Finish the Keep Climb', a => !!a.tally.best.castle], f('castle', 6, 'royal crowns'), f('castle', 12, 'royal crowns')],
  harvest: [['Make 2 bales', b('wheat', 2)], ['Make 10 bales', b('wheat', 10)], f('harvest', 12, 'lucky horseshoes')],
  harbor: [['Finish the Quay Dash', a => !!a.tally.best.harbor], f('harbor', 6, 'ship bottles'), f('harbor', 12, 'ship bottles')],
  mushroom: [['Finish the Bounce Trail', a => !!a.tally.best.mushroom], f('mushroom', 6, 'glow spores'), f('mushroom', 12, 'glow spores')],
  autumn: [['Finish the Leaf Trail', a => !!a.tally.best.autumn], f('autumn', 6, 'golden acorns'), f('autumn', 12, 'golden acorns')],
  crystal: [['Finish the Stone Steps', a => !!a.tally.best.crystal], f('crystal', 6, 'star shards'), f('crystal', 12, 'star shards')],
  park: [['Ride the coaster', has('Coaster fan')], f('park', 6, 'fun tokens'), f('park', 12, 'fun tokens')],
  cloud: [['Finish the Sky Dash', a => !!a.tally.best.cloud], f('cloud', 6, 'sky stars'), f('cloud', 12, 'sky stars')],
  petopia: [['Open a second zone', a => a.petopia.zones >= 2], ['Open a third zone', a => a.petopia.zones >= 3], ['Raise a pet to level 5', a => Object.values(a.petXp).some(x => x >= 400)]],
  build: [['Save a build of 25 pieces', b('blk', 25)], ['Save a build of 75 pieces', b('blk', 75)], ['Save a build of 150 pieces', b('blk', 150)]]
};
export const TOTAL = Object.keys(GOALS).length * 3, XP = 50, M = 3;
export const met = (w: string) => GOALS[w] && S.me ? GOALS[w].map(g => g[1](S.me!)) : [];
const bits = (w: string) => (S.me?.tally.best['s_' + w] || 0) | 0, cnt = (n: number) => (n & 1) + (n >> 1 & 1) + (n >> 2 & 1);
export const stars = (w: string) => cnt(bits(w));
export const all = () => Object.keys(GOALS).reduce((a, w) => a + stars(w), 0);
/* new stars are given once; returns what they were for */
export function claim(w: string): string[] { if (!S.me || !GOALS[w]) return []; const had = bits(w), l: string[] = []; let n = had; met(w).forEach((ok, i) => { if (ok && !(had >> i & 1)) { n |= 1 << i; l.push(GOALS[w][i][0]); } }); if (l.length) { S.me.tally.best['s_' + w] = n; S.addReward(XP * l.length, M * l.length); S.persist(); } return l; }
/* stars for things done before the stars existed */
export function sweep() { let n = 0; for (const w of Object.keys(GOALS)) n += claim(w).length; return n; }
export const most = (k: string, v: number) => { const t = S.me?.tally.best; if (t && v > (t[k] || 0)) t[k] = v; };
