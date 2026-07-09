import type { GagKey, ObjectKey } from '@/config/assets'
import type { HotspotDef, SceneDef } from '@/game/types'

/* ============================================================================
   SCENES — the 10-level sequence, played in this exact order.
   ----------------------------------------------------------------------------
   Difficulty curve: 8 hotspots in scene 1 up to 14 in scene 10.

   HOTSPOT POSITIONING:
   Every rect is percentage-based (x, y = top-left; w, h = size), measured
   against the 4:3 game stage. When you swap in real background art, nudge
   these numbers so the invisible click regions sit over the drawn objects.
   The character occupies roughly the bottom-left (x 1-19, y 42-98) — keep
   hotspots clear of that zone.

   GAGS: each miss shows the gag image + caption defined on the hotspot.
   Gag images live in ASSETS.gags; captions are free text — edit away.
   ============================================================================ */

/** Tiny helper to keep the scene tables readable. */
const hs = (
  id: string,
  object: ObjectKey,
  label: string,
  x: number,
  y: number,
  w: number,
  h: number,
  gagImage: GagKey,
  caption: string,
): HotspotDef => ({ id, object, label, rect: { x, y, w, h }, gag: { image: gagImage, caption } })

export const SCENES: SceneDef[] = [
  /* ---------------------------- 1. PARK (8) ---------------------------- */
  {
    id: 'park',
    name: 'Sunny Park',
    tagline: 'It was JUST on my head, man.',
    accent: '#7cb342',
    moodOverlay: 'linear-gradient(180deg, rgba(255,214,102,0.15), rgba(60,120,40,0.25))',
    hotspots: [
      hs('park-bush-1', 'bush', 'Bushy Bush', 24, 62, 13, 16, 'squirrel', 'Just a squirrel hoarding acorns. Rude.'),
      hs('park-bench', 'bench', 'Park Bench', 42, 70, 15, 14, 'pigeon', 'A pigeon claims this bench now.'),
      hs('park-trash', 'trashcan', 'Trash Can', 63, 66, 11, 16, 'banana', 'Only a banana peel. Classic.'),
      hs('park-mailbox', 'mailbox', 'Mailbox', 80, 60, 11, 17, 'sock', 'Someone mailed... one sock?'),
      hs('park-kite', 'kite', 'Stuck Kite', 70, 12, 12, 15, 'parrot', 'A parrot yells "BALD!" and flies off.'),
      hs('park-bush-2', 'bush', 'Other Bush', 55, 44, 12, 14, 'angryCat', 'An angry cat. Do NOT pet.'),
      hs('park-fountain', 'fountain', 'Fountain', 30, 34, 14, 16, 'wig', 'A soggy wig. Not yours. Gross.'),
      hs('park-planter', 'planter', 'Flower Planter', 86, 38, 10, 14, 'moths', 'Moths! They ate SOMETHING in here.'),
    ],
  },

  /* ---------------------------- 2. BEACH (9) ---------------------------- */
  {
    id: 'beach',
    name: 'Wavy Beach',
    tagline: 'The tide better not have taken it.',
    accent: '#4cc9f0',
    moodOverlay: 'linear-gradient(180deg, rgba(76,201,240,0.18), rgba(255,180,80,0.2))',
    hotspots: [
      hs('beach-umbrella', 'umbrella', 'Beach Umbrella', 25, 30, 13, 18, 'seagull', 'A seagull with zero remorse.'),
      hs('beach-ball', 'beachball', 'Beach Ball', 45, 58, 11, 14, 'crab', 'A crab snips at you. Fair.'),
      hs('beach-cooler', 'cooler', 'Cooler', 62, 68, 12, 14, 'hotdog', 'Just lukewarm hot dogs.'),
      hs('beach-castle', 'sandcastle', 'Sandcastle', 80, 70, 12, 15, 'crab', "The crab's summer home. Occupied."),
      hs('beach-towel', 'towel', 'Beach Towel', 35, 78, 14, 12, 'sock', "Somebody's sandy sock. Why."),
      hs('beach-kite', 'kite', 'Beach Kite', 78, 10, 11, 14, 'parrot', 'The parrot followed you here?!'),
      hs('beach-bush', 'bush', 'Dune Grass', 8, 28, 11, 13, 'moths', 'Beach moths. Apparently a thing.'),
      hs('beach-crate', 'crate', 'Washed-up Crate', 55, 38, 11, 13, 'ghost', 'A ghost?! In THIS economy?'),
      hs('beach-trash', 'trashcan', 'Boardwalk Bin', 88, 42, 9, 14, 'banana', 'Banana peel #2. A pattern forms.'),
    ],
  },

  /* -------------------------- 3. BACKYARD BBQ (9) -------------------------- */
  {
    id: 'bbq',
    name: 'Backyard BBQ',
    tagline: 'Uncle Ray swears he hasn\'t seen it.',
    accent: '#e76f51',
    moodOverlay: 'linear-gradient(180deg, rgba(255,138,61,0.2), rgba(120,40,20,0.25))',
    hotspots: [
      hs('bbq-grill', 'grill', 'The Grill', 30, 52, 13, 17, 'burntBurger', "Uncle Ray's burger. It's... charcoal."),
      hs('bbq-cooler', 'cooler', 'Drink Cooler', 50, 70, 12, 14, 'spatula', 'Why is the spatula IN the cooler?'),
      hs('bbq-table', 'picnicTable', 'Picnic Table', 66, 60, 15, 15, 'hotdog', 'A suspiciously long hot dog.'),
      hs('bbq-flowerpot', 'flowerpot', 'Flower Pot', 86, 68, 10, 14, 'angryCat', 'The cat. It has claimed the pot.'),
      hs('bbq-bush', 'bush', 'Hedge', 8, 26, 12, 15, 'raccoon', 'A raccoon eating a whole kebab.'),
      hs('bbq-speaker', 'speaker', 'Party Speaker', 25, 20, 11, 15, 'boomboxGag', "An old mixtape labeled 'SUMMER 09'."),
      hs('bbq-crate', 'crate', 'Supply Crate', 62, 32, 11, 13, 'rubberChicken', 'A rubber chicken. No context.'),
      hs('bbq-trash', 'trashcan', 'Garbage Bin', 84, 34, 10, 15, 'banana', 'Third banana peel. Who IS this guy?'),
      hs('bbq-balloons', 'balloonArch', 'Balloon Arch', 44, 12, 13, 14, 'moths', 'Moths burst out dramatically.'),
    ],
  },

  /* --------------------------- 4. CITY STREET (10) --------------------------- */
  {
    id: 'street',
    name: 'City Street',
    tagline: 'Somebody in this city knows something.',
    accent: '#3d5a80',
    moodOverlay: 'linear-gradient(180deg, rgba(61,90,128,0.28), rgba(30,20,60,0.3))',
    hotspots: [
      hs('street-hydrant', 'hydrant', 'Fire Hydrant', 28, 68, 10, 15, 'pigeon', 'A pigeon standing on business.'),
      hs('street-newsstand', 'newsstand', 'Newsstand', 42, 46, 14, 18, 'priceTag', "Headline: 'LOCAL MAN LOSES DURAG'."),
      hs('street-cone', 'trafficCone', 'Traffic Cone', 62, 72, 9, 13, 'sock', 'A sock cone. A scone?'),
      hs('street-trash', 'trashcan', 'City Bin', 75, 64, 10, 15, 'raccoon', 'The raccoon flinches. "MY bin."'),
      hs('street-mailbox', 'mailbox', 'Mailbox', 87, 58, 10, 15, 'ghost', 'A chilly draft whispers "nope".'),
      hs('street-storefront', 'storefront', 'Shop Window', 20, 28, 14, 17, 'wig', 'A wig shop. TEMPTING, but no.'),
      hs('street-planter', 'planter', 'Street Planter', 55, 30, 11, 13, 'moths', 'City moths. Tougher somehow.'),
      hs('street-speaker', 'speaker', 'Busker Speaker', 70, 36, 10, 13, 'micDrop', 'A busker dropped this mic in 2019.'),
      hs('street-crate', 'crate', 'Delivery Crate', 84, 26, 10, 13, 'rubberChicken', 'A crate FULL of rubber chickens.'),
      hs('street-kite', 'kite', 'Wire Kite', 40, 8, 11, 13, 'parrot', 'The parrot. It\'s mocking you now.'),
    ],
  },

  /* ----------------------------- 5. ARCADE (11) ----------------------------- */
  {
    id: 'arcade',
    name: 'Neon Arcade',
    tagline: 'High score: 0 durags found.',
    accent: '#7209b7',
    moodOverlay: 'linear-gradient(180deg, rgba(114,9,183,0.3), rgba(20,5,50,0.35))',
    hotspots: [
      hs('arcade-cab-1', 'arcadeCabinet', 'Fighter Cabinet', 24, 34, 12, 20, 'joystick', 'A joystick. Drifts left. Tragic.'),
      hs('arcade-claw', 'clawMachine', 'Claw Machine', 40, 30, 13, 22, 'rubberChicken', 'The claw grabbed a rubber chicken.'),
      hs('arcade-cab-2', 'arcadeCabinet', 'Racer Cabinet', 57, 34, 12, 20, 'ghost', 'The ghost was playing this one.'),
      hs('arcade-speaker', 'speaker', 'Wall Speaker', 74, 18, 10, 13, 'boomboxGag', 'Chiptune mixtape. Kinda slaps.'),
      hs('arcade-crate', 'crate', 'Prize Crate', 73, 62, 11, 14, 'priceTag', "Prize tag: 'DURAG - 9999 TICKETS'."),
      hs('arcade-trash', 'trashcan', 'Arcade Bin', 87, 66, 9, 14, 'banana', 'Banana peel. Even here.'),
      hs('arcade-curtain', 'curtain', 'Photo Booth', 86, 30, 11, 20, 'angryCat', 'The cat took 4 selfies.'),
      hs('arcade-planter', 'planter', 'Fake Plant', 8, 30, 9, 13, 'moths', 'Moths ate the FAKE plant?'),
      hs('arcade-boombox', 'boombox', 'Boombox', 30, 70, 11, 13, 'micDrop', 'Somebody\'s demo tape. It\'s bad.'),
      hs('arcade-cone', 'trafficCone', 'Wet Floor Cone', 50, 74, 9, 12, 'sock', 'A sock. The floor IS wet.'),
      hs('arcade-mannequin', 'mannequin', 'Prize Mannequin', 62, 58, 10, 15, 'wig', 'Mannequin said "it\'s MY wig".'),
    ],
  },

  /* -------------------------- 6. ROOFTOP PARTY (11) -------------------------- */
  {
    id: 'rooftop',
    name: 'Rooftop Party',
    tagline: 'Golden hour. Zero durags in sight.',
    accent: '#ff5d8f',
    moodOverlay: 'linear-gradient(180deg, rgba(255,93,143,0.22), rgba(90,20,80,0.3))',
    hotspots: [
      hs('roof-disco', 'discoball', 'Disco Ball', 46, 10, 11, 14, 'moths', 'Disco moths. They\'ve got moves.'),
      hs('roof-speaker-1', 'speaker', 'Left Speaker', 24, 42, 11, 16, 'micDrop', 'The DJ dropped this mic. Literally.'),
      hs('roof-speaker-2', 'speaker', 'Right Speaker', 72, 42, 11, 16, 'boomboxGag', "Mixtape: 'ROOF VIBES VOL. 3'."),
      hs('roof-cooler', 'cooler', 'Party Cooler', 38, 68, 12, 14, 'hotdog', 'Rooftop hot dogs. Bold choice.'),
      hs('roof-planter-1', 'planter', 'Roof Planter', 8, 30, 10, 13, 'pigeon', 'Pigeon penthouse. No vacancy.'),
      hs('roof-planter-2', 'planter', 'Corner Planter', 88, 62, 9, 13, 'angryCat', 'How did the cat get UP here?'),
      hs('roof-crate', 'crate', 'Drink Crate', 56, 70, 11, 13, 'rubberChicken', 'BYO rubber chicken, apparently.'),
      hs('roof-balloons', 'balloonArch', 'Balloon Arch', 60, 24, 13, 15, 'ghost', 'The ghost is party-crashing.'),
      hs('roof-boombox', 'boombox', 'Backup Boombox', 84, 26, 10, 12, 'joystick', 'A joystick? At a party?'),
      hs('roof-curtain', 'curtain', 'VIP Curtain', 8, 54, 10, 18, 'wig', 'VIP = Very Incorrect Purchase (wig).'),
      hs('roof-trash', 'trashcan', 'Party Bin', 70, 72, 9, 13, 'banana', 'The peels follow you everywhere.'),
    ],
  },

  /* --------------------------- 7. FOREST CAMP (12) --------------------------- */
  {
    id: 'forest',
    name: 'Forest Camp',
    tagline: 'The wilderness keeps no secrets. Except one.',
    accent: '#386641',
    moodOverlay: 'linear-gradient(180deg, rgba(20,60,30,0.3), rgba(10,30,20,0.35))',
    hotspots: [
      hs('forest-tent', 'tent', 'The Tent', 26, 48, 15, 18, 'raccoon', 'The raccoon unionized the campsite.'),
      hs('forest-log', 'log', 'Fallen Log', 48, 72, 14, 12, 'squirrel', 'A squirrel court is in session.'),
      hs('forest-backpack', 'backpack', 'Backpack', 66, 58, 10, 14, 'marshmallow', 'One (1) fossilized marshmallow.'),
      hs('forest-lantern', 'lantern', 'Lantern', 80, 44, 9, 13, 'moths', 'The moth kingdom. Bow.'),
      hs('forest-bush-1', 'bush', 'Fern Patch', 10, 30, 11, 14, 'angryCat', 'The cat?! You\'re 40 miles from home!'),
      hs('forest-bush-2', 'bush', 'Berry Bush', 44, 34, 11, 13, 'ghost', 'A campfire-story ghost. Mid story.'),
      hs('forest-crate', 'crate', 'Supply Crate', 62, 34, 11, 13, 'spatula', 'A camping spatula. Sure.'),
      hs('forest-log-2', 'log', 'Hollow Log', 84, 70, 11, 12, 'sock', 'A hiking sock. It has seen things.'),
      hs('forest-tent-2', 'tent', 'Spare Tent', 8, 58, 11, 15, 'parrot', 'The parrot has a tent now.'),
      hs('forest-cooler', 'cooler', 'Camp Cooler', 38, 56, 10, 12, 'hotdog', 'Forest dogs — the food kind.'),
      hs('forest-kite', 'kite', 'Tree Kite', 74, 10, 11, 14, 'pigeon', 'Pigeon on vacation. Namaste.'),
      hs('forest-planter', 'planter', 'Mushroom Patch', 90, 30, 8, 12, 'wig', 'A mossy wig. Nature is healing.'),
    ],
  },

  /* ------------------------------ 8. MALL (12) ------------------------------ */
  {
    id: 'mall',
    name: 'Mega Mall',
    tagline: 'Everything\'s for sale. Except answers.',
    accent: '#f72585',
    moodOverlay: 'linear-gradient(180deg, rgba(247,37,133,0.15), rgba(60,20,80,0.25))',
    hotspots: [
      hs('mall-store-1', 'storefront', 'Hat Store', 22, 30, 13, 17, 'priceTag', "'DURAGS: SOLD OUT.' Suspicious."),
      hs('mall-store-2', 'storefront', 'Shoe Store', 40, 30, 13, 17, 'sock', 'They only had the ONE sock.'),
      hs('mall-mannequin', 'mannequin', 'Mannequin', 58, 40, 10, 17, 'wig', 'The mannequin is wearing a wig. Smug.'),
      hs('mall-fountain', 'fountain', 'Mall Fountain', 42, 62, 14, 16, 'ghost', 'Wish denied. The ghost took the coin.'),
      hs('mall-bag', 'shoppingBag', 'Left Bag', 64, 70, 10, 13, 'rubberChicken', 'Someone BOUGHT a rubber chicken.'),
      hs('mall-planter-1', 'planter', 'Mall Planter', 8, 44, 9, 13, 'moths', 'Food-court moths. Well fed.'),
      hs('mall-trash', 'trashcan', 'Food Court Bin', 78, 64, 10, 14, 'banana', 'A GOURMET banana peel.'),
      hs('mall-claw', 'clawMachine', 'Claw Machine', 76, 32, 11, 18, 'joystick', 'The claw stole a joystick. Meta.'),
      hs('mall-speaker', 'speaker', 'PA Speaker', 90, 14, 8, 12, 'micDrop', 'The announcer quit mid-sentence.'),
      hs('mall-crate', 'crate', 'Stock Crate', 24, 66, 11, 13, 'spatula', 'Kitchen store overstock. Spatulas.'),
      hs('mall-bench', 'bench', 'Mall Bench', 88, 70, 10, 12, 'pigeon', 'An indoor pigeon. Living the dream.'),
      hs('mall-balloons', 'balloonArch', 'Sale Balloons', 60, 12, 12, 14, 'parrot', 'The parrot: "SALE! SALE! BALD!"'),
    ],
  },

  /* --------------------------- 9. SKATE PARK (13) --------------------------- */
  {
    id: 'skatepark',
    name: 'Skate Park',
    tagline: 'Kickflip. Ollie. Where\'s. My. Durag.',
    accent: '#06d6a0',
    moodOverlay: 'linear-gradient(180deg, rgba(6,214,160,0.15), rgba(30,40,70,0.28))',
    hotspots: [
      hs('skate-ramp-1', 'skateRamp', 'Half Pipe', 26, 40, 16, 18, 'wheel', 'A loose wheel rolls away. Ominous.'),
      hs('skate-ramp-2', 'skateRamp', 'Quarter Pipe', 60, 46, 14, 16, 'ghost', 'The ghost does a sick grind.'),
      hs('skate-helmet', 'helmet', 'Helmet', 46, 70, 9, 12, 'sock', 'A sock inside a helmet. Safety first.'),
      hs('skate-boombox', 'boombox', 'Boombox', 78, 66, 10, 12, 'boomboxGag', "Mixtape: 'SHRED CITY'. It's all bass."),
      hs('skate-cone-1', 'trafficCone', 'Slalom Cone A', 42, 56, 8, 11, 'banana', 'A banana peel. On a SKATE ramp?!'),
      hs('skate-cone-2', 'trafficCone', 'Slalom Cone B', 52, 58, 8, 11, 'pigeon', 'Pigeon practicing kickflips.'),
      hs('skate-rail', 'bench', 'Grind Rail', 68, 72, 12, 11, 'crab', 'A crab. Grinding. Respect.'),
      hs('skate-crate', 'crate', 'Trick Crate', 86, 48, 9, 12, 'rubberChicken', 'Rubber chicken ramp filler.'),
      hs('skate-bush', 'bush', 'Fence Bush', 8, 32, 10, 13, 'squirrel', 'The squirrel says you\'re posted up.'),
      hs('skate-trash', 'trashcan', 'Park Bin', 88, 68, 9, 13, 'hotdog', 'Half a hot dog. Streets are wild.'),
      hs('skate-speaker', 'speaker', 'Session Speaker', 24, 68, 10, 12, 'micDrop', 'Someone announced their 900. Missed.'),
      hs('skate-planter', 'planter', 'DIY Planter', 8, 60, 9, 12, 'moths', 'Skater moths. Baggy wings.'),
      hs('skate-kite', 'kite', 'Fence Kite', 76, 12, 11, 14, 'parrot', 'The parrot rides a mini board.'),
    ],
  },

  /* --------------------------- 10. FINALE STAGE (14) --------------------------- */
  {
    id: 'finale',
    name: 'Finale Stage',
    tagline: 'The crowd is waiting. So is the durag.',
    accent: '#ffd166',
    moodOverlay: 'linear-gradient(180deg, rgba(255,209,102,0.18), rgba(80,10,90,0.35))',
    hotspots: [
      hs('finale-curtain-l', 'curtain', 'Left Curtain', 8, 18, 11, 26, 'ghost', 'The ghost is running the lights.'),
      hs('finale-curtain-r', 'curtain', 'Right Curtain', 88, 18, 11, 26, 'moths', 'Velvet-fed moths. Fancy.'),
      hs('finale-amp-1', 'amp', 'Stage Amp L', 24, 62, 10, 14, 'micDrop', 'THE dropped mic. Historic.'),
      hs('finale-amp-2', 'amp', 'Stage Amp R', 72, 62, 10, 14, 'boomboxGag', "Mixtape: 'FINALE (FINAL) (v2)'."),
      hs('finale-disco', 'discoball', 'Disco Ball', 47, 6, 10, 13, 'parrot', 'The parrot. Center stage. Bowing.'),
      hs('finale-speaker-1', 'speaker', 'Monitor L', 36, 70, 9, 11, 'joystick', 'A joystick controls the pyro?!'),
      hs('finale-speaker-2', 'speaker', 'Monitor R', 58, 70, 9, 11, 'sock', 'The drummer\'s spare sock.'),
      hs('finale-crate-1', 'crate', 'Road Case A', 26, 34, 10, 12, 'rubberChicken', 'Tour rider: 12 rubber chickens.'),
      hs('finale-crate-2', 'crate', 'Road Case B', 66, 34, 10, 12, 'spatula', 'The pyro guy\'s spatula. Don\'t ask.'),
      hs('finale-balloons', 'balloonArch', 'Confetti Rig', 46, 22, 12, 13, 'pigeon', 'A pigeon nests in the confetti cannon.'),
      hs('finale-mannequin', 'mannequin', 'Costume Stand', 82, 46, 9, 14, 'wig', 'The understudy wig. It\'s NOT the same.'),
      hs('finale-planter', 'planter', 'Stage Plant', 10, 62, 8, 12, 'angryCat', 'The cat. It opened for you.'),
      hs('finale-boombox', 'boombox', 'Retro Boombox', 40, 46, 10, 12, 'banana', 'A banana peel. The final boss.'),
      hs('finale-cooler', 'cooler', 'Greenroom Cooler', 56, 48, 10, 12, 'hotdog', 'Rider hot dogs. Room temp. Brutal.'),
    ],
  },
]

/** Convenience: total scene count, used by the HUD (x/10). */
export const TOTAL_SCENES = SCENES.length
