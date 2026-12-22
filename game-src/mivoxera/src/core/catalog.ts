export interface AvatarCfg {
  skin: number; hair: number; hairColor: number; face: number; hat: number; hatColor: number; back: number; backColor: number;
  topStyle: number; topColor: number; bottomStyle: number; bottomColor: number; shoeColor: number; anim: number;
  eyeColor: number; print: number; shoe: number; glasses: number; trail: number; pet: number;
}
/* order used on the network; the server checks every number against its range */
export const AV_KEYS: (keyof AvatarCfg)[] = ['skin', 'hair', 'hairColor', 'face', 'hat', 'hatColor', 'back', 'backColor', 'topStyle', 'topColor', 'bottomStyle', 'bottomColor', 'shoeColor', 'anim', 'eyeColor', 'print', 'shoe', 'glasses', 'trail', 'pet'];
export interface Opt { id: number; name: string; price: number }
const o = (names: string[], prices: number[] = []): Opt[] => names.map((name, id) => ({ id, name, price: prices[id] || 0 }));
export const CAT = {
  hair: o(['Bald', 'Fluffy', 'Spiky', 'Bun', 'Long', 'Mohawk', 'Puff', 'Side Sweep', 'Twin Tails', 'Ponytail', 'Bob', 'Curly', 'Braids', 'Wavy', 'Wolf Cut'], [0, 0, 0, 0, 0, 150, 0, 0, 0, 0, 0, 0, 120, 0, 150]),
  face: o(['Smile', 'Happy', 'Sly', 'Wow', 'Wink', 'Sparkle', 'Kitty', 'Freckles', 'Sleepy', 'Lashes', 'Tongue'], [0, 0, 0, 0, 0, 100, 80, 0, 0, 0, 60]),
  hat: o(['None', 'Cap', 'Beanie', 'Crown', 'Headphones', 'Antenna', 'Star Halo', 'Cat Ears', 'Bunny Ears', 'Big Bow', 'Flower Crown', 'Bucket Hat', 'Holiday Hat'], [0, 0, 0, 400, 200, 120, 300, 150, 150, 0, 180, 0, 0]),
  back: o(['None', 'Backpack', 'Wings', 'Cape', 'Butterfly', 'Jetpack', 'Teddy Pack'], [0, 0, 350, 200, 320, 380, 160]),
  topStyle: o(['Tee', 'Hoodie', 'Jacket', 'Sweater', 'Varsity', 'Overalls', 'Dress', 'Jersey'], [0, 0, 100, 0, 180, 0, 0, 0]),
  print: o(['Plain', 'Star', 'Heart', 'Bolt', 'Smiley', 'Paw', 'Flower', 'Planet', 'Rainbow', 'Emblem', 'Seven', 'Mushroom']),
  bottomStyle: o(['Pants', 'Shorts', 'Skirt', 'Cargo', 'Joggers'], [0, 0, 0, 80, 0]),
  shoe: o(['Sneakers', 'High Tops', 'Boots'], [0, 0, 60]),
  glasses: o(['None', 'Round', 'Hearts', 'Stars', 'Visor'], [0, 0, 120, 140, 200]),
  anim: o(['Default', 'Bouncy', 'Cool Walk'], [0, 120, 120]),
  trail: o(['None', 'Sparkles', 'Hearts', 'Bubbles', 'Rainbow', 'Leaves'], [0, 150, 180, 180, 420, 150]),
  pet: o(['None', 'Pup', 'Kitty', 'Bunny', 'Fox', 'Penguin', 'Panda', 'Dragon', 'Star Sprite'], [0, 0, 150, 200, 300, 350, 450, 800, 1200])
};
export type CatKey = keyof typeof CAT;
export const SKINS = [0xffd9c6, 0xf7c4a4, 0xdf9f74, 0xa66a42, 0x6e4630, 0xffe2d2, 0xb8f0d8, 0xcdb8ff];
export const HAIRS = [0x1d1a24, 0x5a3420, 0xa0622c, 0xf2c35a, 0xe6e4ee, 0xff6fa0, 0x3f86ff, 0x9a6bff, 0x34d199, 0xff7f3f];
export const CLOTHES = [0xff4f6e, 0xff9a2e, 0xffd23f, 0x3fd07f, 0x25c3b8, 0x3a82ff, 0x7460f0, 0xe06ac0, 0xffffff, 0x323a5e, 0x1c1f30, 0xa8764a];
export const EYES = [0x5a3420, 0x2f7de0, 0x2fa56b, 0x8a55e0, 0x2c2a33, 0xd9822b, 0xe0568a, 0x26b3b8];
export const DEFAULT_AVATAR: AvatarCfg = { skin: 1, hair: 1, hairColor: 1, face: 0, hat: 0, hatColor: 5, back: 0, backColor: 5, topStyle: 1, topColor: 5, bottomStyle: 0, bottomColor: 9, shoeColor: 8, anim: 0, eyeColor: 0, print: 1, shoe: 0, glasses: 0, trail: 0, pet: 0 };
const L = (name: string, c: Partial<AvatarCfg>) => ({ name, cfg: { ...DEFAULT_AVATAR, ...c } });
/* ready-made looks, all from free items */
export const LOOKS = [
  L('Skyler', { hair: 1, hairColor: 1, topStyle: 1, topColor: 5, print: 3, bottomColor: 9, shoeColor: 8, eyeColor: 1 }),
  L('Mimi', { skin: 0, hair: 8, hairColor: 5, face: 9, topStyle: 6, topColor: 7, print: 2, shoe: 1, shoeColor: 8, eyeColor: 3, hat: 9, hatColor: 0 }),
  L('Jay', { skin: 3, hair: 11, hairColor: 0, face: 1, topStyle: 7, topColor: 1, print: 10, bottomStyle: 1, bottomColor: 10, shoe: 1, shoeColor: 1 }),
  L('Luna', { skin: 1, hair: 13, hairColor: 7, face: 9, topStyle: 3, topColor: 6, bottomStyle: 2, bottomColor: 9, shoeColor: 8, eyeColor: 3 }),
  L('Theo', { skin: 2, hair: 7, hairColor: 0, face: 7, topStyle: 5, topColor: 5, bottomColor: 9, shoe: 0, shoeColor: 0, eyeColor: 2 }),
  L('Zuri', { skin: 4, hair: 6, hairColor: 0, face: 9, topStyle: 0, topColor: 2, print: 6, bottomStyle: 2, bottomColor: 7, shoeColor: 8, eyeColor: 5 }),
  L('Ace', { skin: 0, hair: 2, hairColor: 3, face: 0, topStyle: 1, topColor: 0, print: 9, bottomStyle: 4, bottomColor: 10, shoeColor: 0, eyeColor: 1, glasses: 1 }),
  L('Coco', { skin: 1, hair: 10, hairColor: 2, face: 0, topStyle: 5, topColor: 7, bottomColor: 7, shoeColor: 7, eyeColor: 0, hat: 11, hatColor: 7 }),
  L('Nori', { skin: 2, hair: 9, hairColor: 0, face: 9, topStyle: 1, topColor: 4, print: 5, bottomStyle: 4, bottomColor: 9, shoeColor: 8, eyeColor: 7 }),
  L('Kai', { skin: 3, hair: 1, hairColor: 6, face: 1, topStyle: 3, topColor: 4, bottomStyle: 1, bottomColor: 8, shoeColor: 4, eyeColor: 7, hat: 4 }),
  L('Holly', { skin: 5, hair: 4, hairColor: 9, face: 7, topStyle: 3, topColor: 0, bottomStyle: 2, bottomColor: 3, shoeColor: 8, eyeColor: 2, hat: 12, hatColor: 0 }),
  L('Milo', { skin: 1, hair: 7, hairColor: 3, face: 8, topStyle: 0, topColor: 8, print: 8, bottomColor: 5, shoeColor: 2, eyeColor: 1 })
];
LOOKS[9].cfg.hat = 0;
/* rides: used on the hub and in Petopia; id 0 = walking */
export const RIDES = [{ id: 0, name: 'On foot', price: 0 }, { id: 1, name: 'Hoverboard', price: 0 }, { id: 2, name: 'Cloud', price: 250 }, { id: 3, name: 'Scooter', price: 300 }, { id: 4, name: 'Star Board', price: 600 }, { id: 5, name: 'Bubble Car', price: 900 }];
export function isFree(cat: CatKey, id: number) { return CAT[cat][id].price === 0; }
