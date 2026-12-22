export interface WorldInfo { id: string; name: string; cat: string; desc: string; live: boolean; c: [string, string, string] }
export const WORLDS: WorldInfo[] = [
  { id: 'petopia', name: 'Petopia', cat: 'Pet Games', desc: 'Gather treats with your pet, level it up and open new zones on a floating pet island.', live: true, c: ['#5f8f5a', '#a9c98a', '#e8c27a'] },
  { id: 'star', name: 'Starquest', cat: 'Adventure', desc: 'Fantasy islands, quests and co-op puzzles.', live: false, c: ['#4a4f86', '#8f8fc8', '#e8c27a'] },
  { id: 'city', name: 'Nova City Life', cat: 'Roleplay', desc: 'A seaside city with day and night. Drive cars, deliver parcels and find every landmark.', live: true, c: ['#c46a4a', '#f2b98c', '#7fb0c0'] },
  { id: 'obby', name: 'Skybound Obby', cat: 'Obby', desc: 'Leap across sky islands, dodge spinning bars, ride lifts and race the clock or other players.', live: true, c: ['#2f6fae', '#9fd8ee', '#e8c27a'] },
  { id: 'build', name: 'Buildverse', cat: 'Creative', desc: 'Place, rotate and paint blocks, then walk around inside what you made.', live: true, c: ['#4f7a52', '#b9dba0', '#e8c27a'] },
  { id: 'vel', name: 'Velocity Island', cat: 'Racing', desc: 'Original vehicles, time trials and racing tracks.', live: false, c: ['#8a4438', '#d9a07a', '#e8c27a'] }
];
export function thumb(w: WorldInfo): string {
  if (w.live) return `./thumbs/${w.id}.jpg`;
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const g = c.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 180); gr.addColorStop(0, w.c[0]); gr.addColorStop(1, '#0b1240'); g.fillStyle = gr; g.fillRect(0, 0, 320, 180);
  let s = w.id.length * 97 + 13; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.1 + r() * 0.5) + ')'; g.beginPath(); g.arc(r() * 320, r() * 100, r() * 1.8 + 0.3, 0, 7); g.fill(); }
  for (let i = 0; i < 7; i++) { const x = 20 + r() * 260, y = 70 + r() * 80, wd = 40 + r() * 70; g.fillStyle = w.c[1 + (i % 2)]; g.beginPath(); g.roundRect(x, y, wd, 14, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.roundRect(x + 4, y + 11, wd - 8, 9, 5); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.95)'; g.font = '900 24px "Trebuchet MS",sans-serif'; g.textAlign = 'left'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 8; g.fillText(w.name.toUpperCase(), 14, 36, 292); return c.toDataURL('image/jpeg', 0.85);
}
