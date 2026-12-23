export interface AvatarCfg {
  skin: number; hair: number; hairColor: number; face: number; hat: number; hatColor: number; back: number; backColor: number;
  topStyle: number; topColor: number; bottomStyle: number; bottomColor: number; shoeColor: number; anim: number;
  eyeColor: number; print: number; shoe: number; glasses: number; trail: number; pet: number;
}
/* order used on the network; the server checks every number against its range */
export const AV_KEYS: (keyof AvatarCfg)[] = ['skin', 'hair', 'hairColor', 'face', 'hat', 'hatColor', 'back', 'backColor', 'topStyle', 'topColor', 'bottomStyle', 'bottomColor', 'shoeColor', 'anim', 'eyeColor', 'print', 'shoe', 'glasses', 'trail', 'pet'];
export interface Opt { id: number; name: string; price: number }
const o = (names: string[], prices: number[] = []): Opt[] => names.map((name, id) => ({ id, name, price: prices[id] || 0 }));
/* the in-game currency */
export const CUR = 'Mivo';
export const CAT = {
  hair: o(['Buzz Cut', 'Textured', 'Spiked', 'Top Bun', 'Long', 'Mohawk', 'Afro', 'Side Part', 'Twin Tails', 'Ponytail', 'Bob', 'Curls', 'Braids', 'Waves', 'Wolf Cut'], [0, 0, 0, 0, 0, 150, 0, 0, 0, 0, 0, 0, 120, 0, 150]),
  face: o(['Easy Smile', 'Grin', 'Smirk', 'Surprised', 'Wink', 'Focused', 'Scar', 'Freckles', 'Chill', 'Lashes', 'Beard'], [0, 0, 0, 0, 0, 0, 90, 0, 0, 0, 0]),
  hat: o(['None', 'Cap', 'Beanie', 'Crown', 'Headphones', 'Cowboy Hat', 'Halo Ring', 'Cat Ears', 'Bunny Ears', 'Fedora', 'Flower Crown', 'Bucket Hat', 'Holiday Hat', 'Warden Helmet', 'Voyager Helmet', 'Apex Helmet', 'Captain Hat', 'Ronin Helmet', 'Unit M-9 Head'], [0, 0, 0, 1500, 220, 160, 650, 150, 150, 140, 180, 0, 0, 1600, 1700, 560, 520, 1900, 2200]),
  back: o(['None', 'Backpack', 'Wings', 'Cape', 'Guitar', 'Jetpack', 'Twin Blades'], [0, 0, 900, 220, 260, 1200, 1100]),
  topStyle: o(['Tee', 'Zip Hoodie', 'Denim Jacket', 'Knit Sweater', 'Varsity', 'Work Overalls', 'Summer Dress', 'Jersey', 'Flannel', 'Puffer', 'Biker Jacket', 'Suit and Tie', 'Warden Plate', 'Voyager Suit', 'Apex Race Suit', 'Captain Coat', 'Ronin Armor', 'Unit M-9 Frame'], [0, 0, 0, 0, 0, 0, 0, 0, 0, 220, 320, 340, 2100, 2300, 720, 860, 2500, 2900]),
  print: o(['Plain', 'Star', 'Heart', 'Bolt', 'Wave', 'Paw', 'Flower', 'Planet', 'Sunset', 'Emblem', 'Seven', 'Mountain']),
  bottomStyle: o(['Jeans', 'Shorts', 'Skirt', 'Cargo', 'Joggers', 'Ripped Jeans', 'Suit Pants', 'Warden Greaves', 'Voyager Legs', 'Apex Legs', 'Ronin Hakama', 'Unit M-9 Legs'], [0, 0, 0, 0, 0, 90, 180, 1100, 1200, 360, 1300, 1500]),
  shoe: o(['Sneakers', 'High Tops', 'Boots', 'Dress Shoes', 'Armor Boots', 'Moon Boots'], [0, 0, 0, 120, 700, 700]),
  glasses: o(['None', 'Round', 'Aviators', 'Goggles', 'Visor'], [0, 0, 120, 140, 200]),
  anim: o(['Default', 'Bouncy', 'Cool Walk'], [0, 120, 120]),
  trail: o(['None', 'Sparkles', 'Hearts', 'Bubbles', 'Rainbow', 'Leaves'], [0, 150, 180, 180, 420, 150]),
  pet: o(['None', 'Pup', 'Kitty', 'Bunny', 'Fox', 'Penguin', 'Panda', 'Dragon', 'Star Sprite'], [0, 0, 150, 200, 300, 350, 450, 1800, 3200])
};
export type CatKey = keyof typeof CAT;
export const SKINS = [0xf3cfb3, 0xe2ae88, 0xc48a60, 0x96623f, 0x5f3d2b, 0xf7dccb, 0x9fb8b0, 0xa89cc8];
export const HAIRS = [0x1b181b, 0x3a2418, 0x6b4327, 0xc79a52, 0xd9d6d0, 0xa8481f, 0x6e2230, 0x2c5590, 0x1f7f7a, 0x6a4a9e];
export const CLOTHES = [0xb8323a, 0xd0702a, 0xd9a834, 0x3d7d4a, 0x2a7a80, 0x2d5fae, 0x57469a, 0xb0507a, 0xece9e2, 0x283654, 0x23252c, 0x70492f, 0x858a93, 0x86aed2, 0x666b3a, 0xc4ab80];
export const EYES = [0x5a3a24, 0x3f78b8, 0x4a8a5c, 0x6f5aa8, 0x2c2a30, 0xa8742f, 0x8a8f98, 0x2f8f94];
export const DEFAULT_AVATAR: AvatarCfg = { skin: 1, hair: 1, hairColor: 1, face: 0, hat: 0, hatColor: 10, back: 0, backColor: 11, topStyle: 1, topColor: 12, bottomStyle: 0, bottomColor: 9, shoeColor: 8, anim: 0, eyeColor: 0, print: 0, shoe: 0, glasses: 0, trail: 0, pet: 0 };
const L = (name: string, c: Partial<AvatarCfg>) => ({ name, cfg: { ...DEFAULT_AVATAR, ...c } });
/* ready-made looks, all from free items */
export const LOOKS = [
  L('Ryder', { hair: 1, hairColor: 1, face: 2, topStyle: 2, topColor: 9, print: 0, bottomStyle: 0, bottomColor: 10, shoe: 2, shoeColor: 11, eyeColor: 1 }),
  L('Maya', { skin: 2, hair: 9, hairColor: 0, face: 9, topStyle: 8, topColor: 0, bottomStyle: 0, bottomColor: 9, shoe: 1, shoeColor: 8, eyeColor: 0 }),
  L('Dex', { skin: 3, hair: 0, face: 0, hat: 1, hatColor: 10, topStyle: 1, topColor: 12, bottomStyle: 4, bottomColor: 10, shoeColor: 8 }),
  L('Zane', { skin: 3, hair: 11, hairColor: 0, face: 1, topStyle: 7, topColor: 0, print: 10, bottomStyle: 1, bottomColor: 10, shoe: 1, shoeColor: 0 }),
  L('Nora', { skin: 0, hair: 10, hairColor: 5, face: 7, topStyle: 3, topColor: 14, bottomStyle: 2, bottomColor: 11, shoe: 2, shoeColor: 11, eyeColor: 2 }),
  L('Marcus', { skin: 4, hair: 0, face: 10, hairColor: 0, topStyle: 5, topColor: 9, bottomColor: 9, shoe: 2, shoeColor: 11 }),
  L('Kira', { skin: 1, hair: 13, hairColor: 0, face: 5, topStyle: 0, topColor: 10, print: 9, bottomStyle: 3, bottomColor: 14, shoe: 2, shoeColor: 10, eyeColor: 7 }),
  L('Owen', { skin: 0, hair: 7, hairColor: 3, face: 10, topStyle: 8, topColor: 3, bottomColor: 9, shoe: 2, shoeColor: 11, eyeColor: 1 }),
  L('Ivy', { skin: 1, hair: 4, hairColor: 2, face: 9, topStyle: 6, topColor: 4, shoe: 0, shoeColor: 8, eyeColor: 2 }),
  L('Leo', { skin: 1, hair: 2, hairColor: 1, face: 1, topStyle: 4, topColor: 5, print: 9, bottomColor: 9, shoeColor: 8, eyeColor: 0 }),
  L('Rhea', { skin: 4, hair: 6, hairColor: 0, face: 9, topStyle: 2, topColor: 5, print: 0, bottomStyle: 2, bottomColor: 10, shoe: 2, shoeColor: 10 }),
  L('Sam', { skin: 2, hair: 1, hairColor: 0, face: 8, glasses: 1, topStyle: 0, topColor: 8, print: 8, bottomStyle: 3, bottomColor: 15, shoeColor: 10 })
];
/* complete characters sold as a set: you pay only for the parts you do not own yet, at a lower price than one by one */
export interface Bundle { id: string; name: string; line: string; cfg: Partial<AvatarCfg>; tier: 'Street' | 'Pro' | 'Luxury' }
export const BUNDLES: Bundle[] = [
  { id: 'rider', name: 'Night Rider', tier: 'Street', line: 'Biker leather and worn denim.', cfg: { skin: 1, hair: 7, hairColor: 0, face: 2, topStyle: 10, topColor: 10, print: 0, bottomStyle: 5, bottomColor: 9, shoe: 2, shoeColor: 10, glasses: 2, eyeColor: 0, hat: 0 } },
  { id: 'frost', name: 'Blizzard', tier: 'Street', line: 'Built for the coldest summit.', cfg: { skin: 2, hair: 13, hairColor: 1, face: 9, topStyle: 9, topColor: 4, bottomStyle: 3, bottomColor: 10, shoe: 2, shoeColor: 11, hat: 2, hatColor: 10, glasses: 3, eyeColor: 1 } },
  { id: 'agent', name: 'Agent Vale', tier: 'Street', line: 'Sharp suit. No questions.', cfg: { skin: 3, hair: 0, hairColor: 0, face: 10, topStyle: 11, topColor: 10, bottomStyle: 6, bottomColor: 10, shoe: 3, shoeColor: 10, glasses: 2, hat: 0 } },
  { id: 'racer', name: 'Apex Racer', tier: 'Pro', line: 'First out of the last corner.', cfg: { skin: 1, hair: 2, hairColor: 2, face: 5, topStyle: 14, topColor: 0, bottomStyle: 9, bottomColor: 0, shoe: 1, shoeColor: 10, hat: 15, hatColor: 0, glasses: 0 } },
  { id: 'captain', name: 'Captain Morrow', tier: 'Pro', line: 'Knows every harbor by smell.', cfg: { skin: 2, hair: 13, hairColor: 5, face: 6, topStyle: 15, topColor: 9, bottomStyle: 0, bottomColor: 11, shoe: 2, shoeColor: 11, hat: 16, hatColor: 9, eyeColor: 2 } },
  { id: 'warden', name: 'Iron Warden', tier: 'Luxury', line: 'Keeper of the northern gate.', cfg: { skin: 0, hair: 0, face: 5, topStyle: 12, topColor: 5, bottomStyle: 7, bottomColor: 5, shoe: 4, shoeColor: 12, hat: 13, hatColor: 5, back: 3, backColor: 5 } },
  { id: 'voyager', name: 'Star Voyager', tier: 'Luxury', line: 'Took the long way around the moon.', cfg: { skin: 3, hair: 1, hairColor: 0, face: 0, topStyle: 13, topColor: 1, bottomStyle: 8, bottomColor: 1, shoe: 5, shoeColor: 8, hat: 14, hatColor: 1 } },
  { id: 'ronin', name: 'Silent Ronin', tier: 'Luxury', line: 'Two blades, very few words.', cfg: { skin: 1, hair: 0, face: 5, topStyle: 16, topColor: 0, bottomStyle: 10, bottomColor: 10, shoe: 2, shoeColor: 10, hat: 17, hatColor: 0, back: 6, backColor: 0 } },
  { id: 'unit', name: 'Unit M-9', tier: 'Luxury', line: 'Repaired so often it has opinions.', cfg: { skin: 0, hair: 0, face: 0, topStyle: 17, topColor: 2, bottomStyle: 11, bottomColor: 2, shoe: 4, shoeColor: 2, hat: 18, hatColor: 2 } }
];
const PAID: CatKey[] = ['hair', 'face', 'hat', 'back', 'topStyle', 'bottomStyle', 'shoe', 'glasses'];
export const bundleParts = (b: Bundle) => PAID.filter(k => b.cfg[k] !== undefined && CAT[k][b.cfg[k]!].price > 0).map(k => [k, b.cfg[k]!] as [CatKey, number]);
/* rides: used on the hub and in Petopia; id 0 = walking */
export const RIDES = [{ id: 0, name: 'On foot', price: 0 }, { id: 1, name: 'Hoverboard', price: 0 }, { id: 2, name: 'Cloud', price: 250 }, { id: 3, name: 'Scooter', price: 300 }, { id: 4, name: 'Star Board', price: 600 }, { id: 5, name: 'Bubble Car', price: 900 }];
export function isFree(cat: CatKey, id: number) { return CAT[cat][id].price === 0; }
