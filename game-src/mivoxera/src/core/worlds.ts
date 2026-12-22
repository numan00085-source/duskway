export interface WorldInfo { id: string; name: string; cat: string; desc: string; live: boolean; c: [string, string, string] }
export const WORLDS: WorldInfo[] = [
  { id: 'obby', name: 'Skybound Obby', cat: 'Obby', desc: 'Leap across floating platforms, ride movers, collect stars and race the clock. Three difficulties.', live: true, c: ['#2f7bff', '#5fe8ff', '#ff9f1c'] },
  { id: 'city', name: 'Nova City Life', cat: 'Roleplay', desc: 'A social city with houses, shops and parks to explore with friends.', live: false, c: ['#ff6fb0', '#8a5cff', '#ffd23f'] },
  { id: 'petopia', name: 'Petopia', cat: 'Pet Games', desc: 'Collect original companions and explore pet habitats.', live: false, c: ['#3ddc84', '#2ec4b6', '#ffd23f'] },
  { id: 'build', name: 'Buildverse', cat: 'Creative', desc: 'Place, rotate and color blocks to build your own creations.', live: false, c: ['#ff9f1c', '#ff4d6d', '#8a5cff'] },
  { id: 'star', name: 'Starquest', cat: 'Adventure', desc: 'Fantasy islands, quests and cooperative puzzles.', live: false, c: ['#8a5cff', '#2f7bff', '#5fe8ff'] },
  { id: 'vel', name: 'Velocity Island', cat: 'Racing', desc: 'Original vehicles, time trials and leaderboards.', live: false, c: ['#ff4d6d', '#ff9f1c', '#2f7bff'] }
];
export function thumb(w: WorldInfo): string {
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const g = c.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 180); gr.addColorStop(0, w.c[0]); gr.addColorStop(1, '#0b1240'); g.fillStyle = gr; g.fillRect(0, 0, 320, 180);
  let s = w.id.length * 97 + 13; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.1 + r() * 0.5) + ')'; g.beginPath(); g.arc(r() * 320, r() * 100, r() * 1.8 + 0.3, 0, 7); g.fill(); }
  for (let i = 0; i < 7; i++) { const x = 20 + r() * 260, y = 70 + r() * 80, wd = 40 + r() * 70; g.fillStyle = w.c[1 + (i % 2)]; g.beginPath(); g.roundRect(x, y, wd, 14, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.roundRect(x + 4, y + 11, wd - 8, 9, 5); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.95)'; g.font = '900 24px "Trebuchet MS",sans-serif'; g.textAlign = 'left'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 8; g.fillText(w.name.toUpperCase(), 14, 36, 292); return c.toDataURL('image/jpeg', 0.85);
}
