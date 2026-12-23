export interface WorldInfo { id: string; name: string; cat: string; desc: string; live: boolean; c: [string, string, string]; rooms: string[]; solo?: boolean }
const W = (id: string, name: string, cat: string, desc: string, a: string, b: string, rooms = [id], solo = false): WorldInfo => ({ id, name, cat, desc, live: true, c: [a, b, '#e8c27a'], rooms, solo });
export const WORLDS: WorldInfo[] = [
  W('kick', 'Kickoff Stadium', 'Sports', 'Three against three football with a real ball. Friends fill the teams and bots take the empty places.', '#3d7d3a', '#b7e08a'),
  W('blast', 'Blaster Yard', 'Action', 'A container yard, three toy blasters and four minutes to tag as many rivals as you can.', '#b8523c', '#ffc08a'),
  W('race', 'Velocity Island', 'Racing', 'Two fast laps around a coast road with hills, bends and five rivals.', '#2f6fae', '#9fe0e8'),
  W('city', 'Nova City', 'Open world', 'A seaside city with day and night. Drive cars, deliver parcels and find every landmark.', '#c46a4a', '#f2b98c'),
  W('coral', 'Coral Bay', 'Open world', 'Eight tropical islands in a warm sea. Swim, take a boat and dig up the treasure of the day.', '#138fa8', '#a8f0e0'),
  W('frost', 'Frostpeak', 'Open world', 'Ride the chair lift to the summit, then race a sled down through the gates.', '#4f7fae', '#e6f4ff'),
  W('canyon', 'Sunstone Canyon', 'Open world', 'Red rock, a cool river and buggies that love to jump. How long can you stay in the air?', '#b0623a', '#ffd39a'),
  W('pines', 'Whisper Pines', 'Nature', 'A quiet forest valley. Fish from the docks, follow deer and sit by the fire.', '#3f6a44', '#cfe08a'),
  W('neon', 'Neon Heights', 'Adventure', 'A night city you cross over the roofs with planks, jump pads and zip lines.', '#5a2f8a', '#ff8ad0'),
  W('moon', 'Lunar Base', 'Adventure', 'Low gravity, deep craters and a rover. Jump higher than ever before.', '#3a4058', '#c8d4ff'),
  W('obby', 'Skybound Obby', 'Obby', 'Leap across sky islands, dodge spinning bars, ride lifts and race the clock or other players.', '#2f6fae', '#9fd8ee', ['obby-easy', 'obby-medium', 'obby-hard']),
  W('lava', 'Lava Rise', 'Obby', 'The lava climbs and so should you. Reach the flag on top before it catches you.', '#a8402a', '#ffc06a'),
  W('tiles', 'Color Drop', 'Party', 'Stand on the color on the screen. Every other tile falls away, faster each round.', '#5a4fc0', '#ffc0e0'),
  W('hoops', 'Sky Court', 'Sports', 'Basketball on a rooftop at sunset. Find the green zone and beat your 60 second record.', '#c4623f', '#ffd0a0'),
  W('petopia', 'Petopia', 'Pets', 'Gather treats with your pet, level it up and open new zones on a floating pet island.', '#5f8f5a', '#a9c98a'),
  W('build', 'Buildverse', 'Creative', 'Place, rotate and paint blocks, then walk around inside what you made.', '#4f7a52', '#b9dba0', ['build'], true),
  W('hub', 'The Island', 'Hangout', 'A sunny plaza to meet people, sit by the fountain and hop on your ride.', '#4f7f86', '#cfe8d8')
];
/* the six gates that stand on the Island */
export const GATES = ['petopia', 'coral', 'city', 'obby', 'build', 'race'].map(i => WORLDS.find(w => w.id === i)!);
export const thumb = (w: WorldInfo) => `./thumbs/${w.id}.jpg`;
