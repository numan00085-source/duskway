export interface WorldInfo { id: string; name: string; cat: string; desc: string; live: boolean; c: [string, string, string]; rooms: string[]; solo?: boolean }
const W = (id: string, name: string, cat: string, desc: string, a: string, b: string, rooms = [id], solo = false): WorldInfo => ({ id, name, cat, desc, live: true, c: [a, b, '#e8c27a'], rooms, solo });
export const WORLDS: WorldInfo[] = [
  W('mart', 'Duskmart', 'Horror', 'A giant supermarket after closing time. Find everything on your list before the Greeter finds you. Alone or with friends. 13+', '#14513a', '#c9ffd9'),
  W('kick', 'Kickoff Stadium', 'Sports', 'Three against three football with a real ball. Friends fill the teams and bots take the empty places.', '#3d7d3a', '#b7e08a'),
  W('blast', 'Blaster Yard', 'Action', 'A container yard, three toy blasters and four minutes to tag as many rivals as you can.', '#b8523c', '#ffc08a'),
  W('race', 'Velocity Island', 'Racing', 'Two fast laps around a coast road with hills, bends and five rivals.', '#2f6fae', '#9fe0e8'),
  W('city', 'Nova City', 'Open world', 'A seaside city with day and night. Drive cars, deliver parcels and find every landmark.', '#c46a4a', '#f2b98c'),
  W('castle', 'Castle Ridge', 'Adventure', 'A stone castle with a moat, a market and a keep to climb. Can you find every royal crown?', '#6a6e5a', '#e8dcc0'),
  W('park', 'Wonder Park', 'Party', 'A whole theme park for free: roller coaster, big wheel, drop tower, carousel and karts.', '#c04a5a', '#ffd9a0'),
  W('mushroom', 'Mushroom Hollow', 'Adventure', 'Giant glowing mushrooms you can bounce on. Follow the trail up to the red giant.', '#4a4a8f', '#b8ffe0'),
  W('crystal', 'Crystal Caves', 'Adventure', 'A hidden cave full of light. Hop up the floating stones and ride the mine cart.', '#2a3a7a', '#9ae8ff'),
  W('cloud', 'Cloud Kingdom', 'Obby', 'Islands above the clouds, soft puffs to jump on and a castle under a rainbow.', '#5a86c8', '#ffe0e8'),
  W('dunes', 'Dune Kingdom', 'Open world', 'Drive a buggy over high dunes, climb the great pyramid and rest at the oasis.', '#b8803a', '#ffe0a0'),
  W('savanna', 'Golden Savanna', 'Open world', 'Elephants, giraffes and lions on golden plains. Take a buggy or float by in a balloon.', '#a8803a', '#ffdf9a'),
  W('temple', 'Jade Temple', 'Adventure', 'A lost temple deep in the jungle. Climb the steps to the jade heart on top.', '#3a7a52', '#b8ffd0'),
  W('blossom', 'Blossom Village', 'Nature', 'Pink trees, red gates and a tall pagoda on the hill. A quiet place to walk with friends.', '#c0667a', '#ffe0e8'),
  W('windmill', 'Windmill Fields', 'Nature', 'Tulips in every color, turning windmills, canal boats and a balloon ride.', '#c87a3a', '#ffe8b0'),
  W('harvest', 'Harvest Farm', 'Creative', 'Drive a real tractor through the wheat and make as many bales as you can.', '#a8762a', '#ffe49a'),
  W('harbor', 'Lantern Harbor', 'Hangout', 'A fishing town at dusk with lanterns, long piers and fast boats to the lighthouse.', '#8a4a5a', '#ffc9a0'),
  W('fjord', 'Aurora Fjord', 'Nature', 'Snow, wooden halls and long ships under dancing northern lights.', '#2a4a7a', '#a0ffd8'),
  W('ember', 'Ember Isle', 'Open world', 'A volcano island with rivers of lava. Follow the stone path up to the crater rim.', '#a84a3a', '#ffc48a'),
  W('autumn', 'Autumn Valley', 'Nature', 'Red and gold woods, a covered bridge, a watermill and leaf piles to jump in.', '#b8602a', '#ffdf9a'),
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
