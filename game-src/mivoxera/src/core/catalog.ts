export interface AvatarCfg {
  skin: number; hair: number; hairColor: number; face: number; hat: number; hatColor: number; back: number; backColor: number;
  topStyle: number; topColor: number; bottomStyle: number; bottomColor: number; shoeColor: number; anim: number;
}
export interface Opt { id: number; name: string; price: number }
const o = (names: string[], prices: number[] = []): Opt[] => names.map((name, id) => ({ id, name, price: prices[id] || 0 }));
export const CAT = {
  hair: o(['Bald', 'Short', 'Spiky', 'Bun', 'Long', 'Mohawk', 'Puff'], [0, 0, 0, 0, 0, 150, 120]),
  face: o(['Smile', 'Happy', 'Cool', 'Wow', 'Wink']),
  hat: o(['None', 'Cap', 'Beanie', 'Crown', 'Headphones', 'Antenna', 'Star Halo'], [0, 0, 0, 400, 200, 120, 300]),
  back: o(['None', 'Backpack', 'Wings', 'Cape'], [0, 0, 350, 200]),
  topStyle: o(['Tee', 'Hoodie', 'Jacket'], [0, 0, 100]),
  bottomStyle: o(['Pants', 'Shorts']),
  anim: o(['Default', 'Bouncy', 'Cool Walk'], [0, 120, 120])
};
export type CatKey = keyof typeof CAT;
export const SKINS = [0xf6d2b0, 0xe8b88c, 0xc98a5a, 0x8f5a36, 0x5b3a26, 0xffdfd0, 0xb8f0d8, 0xcdb8ff];
export const HAIRS = [0x16161c, 0x4a2c1a, 0x8a5a2b, 0xd8b04a, 0xd8d8e0, 0xe0457b, 0x2f7bff, 0x8a5cff, 0x2fd08a, 0xff7a30];
export const CLOTHES = [0xff4d6d, 0xff9f1c, 0xffd23f, 0x3ddc84, 0x2ec4b6, 0x2f7bff, 0x6c5ce7, 0xd65db1, 0xffffff, 0x2b2f4a, 0x151826, 0x9a6b3f];
export const DEFAULT_AVATAR: AvatarCfg = { skin: 1, hair: 1, hairColor: 1, face: 0, hat: 0, hatColor: 5, back: 0, backColor: 5, topStyle: 0, topColor: 5, bottomStyle: 0, bottomColor: 9, shoeColor: 8, anim: 0 };
export function isFree(cat: CatKey, id: number) { return CAT[cat][id].price === 0; }
