import type { GagKey, ObjectKey } from '@/config/assets'
import type { HotspotDef, SceneDef } from '@/game/types'

/* ============================================================================
   SCENES — the 5-level sequence, played in this exact order.
   Difficulty curve: 8 hotspots in scene 1 up to 14 in scene 5.

   HOTSPOT POSITIONING (IMPORTANT):
   Every rect is percentage-based (x, y = top-left; w, h = size) measured
   against the 3:2 game stage — the same aspect ratio as the background
   art, so percentages map 1:1 onto the image with no cropping.
   Each rect below is ALIGNED TO AN OBJECT PAINTED IN THE BACKGROUND
   (the bench in the park art, the claw machine in the arcade art, ...).
   Hotspots are invisible tap regions: players search the artwork by eye,
   like a classic hidden-object game. If you swap in new background art,
   re-align these rects to your painted objects.

   THE DURAG hides at one random hotspot per playthrough and is rendered
   subtly (small + tinted) inside that hotspot's rect — see GameScreen.

   DURAG COLOR PER SCENE: every scene declares a `duragTint` so the durag
   wears this scene's palette (green in the park, sandy at the beach, ...).
   `hue` is a CSS hue-rotate in degrees applied to the base purple durag
   image — no extra image files needed. `name` + `swatch` label the FIND
   tray so players know which color they're hunting.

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
  /* ---------------------------- 1. PARK (8) ----------------------------
     Painted objects: bench, fountain, kite, big oak, flower bush,
     round tree, cobblestone path, flower bed. */
  {
    id: 'park',
    name: 'Sunny Park',
    tagline: 'It was JUST on my head, man.',
    accent: '#7cb342',
    moodOverlay: 'linear-gradient(180deg, rgba(255,214,102,0.08), rgba(60,120,40,0.12))',
    // Purple -> leafy green, hides among grass, bushes and trees.
    duragTint: { hue: -140, name: 'Leaf Green', swatch: '#4f9e46' },
    hotspots: [
      hs('park-bench', 'bench', 'Park Bench', 12, 58, 26, 31, 'pigeon', 'A pigeon claims this bench now.'),
      hs('park-fountain', 'fountain', 'Fountain', 69, 43, 30, 36, 'wig', 'A soggy wig. Not yours. Gross.'),
      hs('park-kite', 'kite', 'Kite', 70, 3, 12, 15, 'parrot', 'A parrot yells "BALD!" and flies off.'),
      hs('park-oak', 'log', 'Big Oak Tree', 2, 10, 13, 50, 'squirrel', 'Just a squirrel hoarding acorns. Rude.'),
      hs('park-flowerbush', 'flowerpot', 'Flower Bush', 0, 60, 12, 30, 'moths', 'Moths! They ate SOMETHING in here.'),
      hs('park-tree-right', 'bush', 'Round Tree', 80, 26, 17, 27, 'angryCat', 'An angry cat. Do NOT pet.'),
      hs('park-path', 'crate', 'Cobblestone Path', 40, 65, 23, 27, 'banana', 'Only a banana peel. Classic.'),
      hs('park-flowerbed', 'planter', 'Flower Bed', 61, 78, 10, 17, 'sock', 'Someone lost... one sock?'),
    ],
  },

  /* ---------------------------- 2. BEACH (9) ----------------------------
     Painted objects: umbrella, cooler, towel, sandcastle, toy bucket,
     starfish, dune shrubs, seashells, waves. */
  {
    id: 'beach',
    name: 'Wavy Beach',
    tagline: 'The tide better not have taken it.',
    accent: '#4cc9f0',
    moodOverlay: 'linear-gradient(180deg, rgba(76,201,240,0.08), rgba(255,180,80,0.1))',
    // Purple -> sandy gold, blends with sand, shells and the castle.
    duragTint: { hue: 150, name: 'Sandy Gold', swatch: '#c9973f' },
    hotspots: [
      hs('beach-umbrella', 'umbrella', 'Beach Umbrella', 0, 4, 37, 34, 'seagull', 'A seagull with zero remorse.'),
      hs('beach-cooler', 'cooler', 'Cooler', 2, 64, 18, 22, 'hotdog', 'Just lukewarm hot dogs.'),
      hs('beach-towel', 'towel', 'Beach Towel', 18, 66, 29, 26, 'sock', "Somebody's sandy sock. Why."),
      hs('beach-castle', 'sandcastle', 'Sandcastle', 60, 48, 27, 34, 'crab', 'A crab snips at you. Fair.'),
      hs('beach-bucket', 'beachball', 'Toy Bucket', 76, 78, 13, 17, 'ghost', 'A ghost?! In THIS economy?'),
      hs('beach-starfish', 'beachball', 'Starfish', 66, 85, 9, 12, 'priceTag', "Souvenir tag: 'STARFISH - NOT A DURAG'."),
      hs('beach-shrubs', 'bush', 'Dune Shrubs', 0, 36, 14, 18, 'moths', 'Beach moths. Apparently a thing.'),
      hs('beach-shells', 'sandcastle', 'Seashells', 0, 80, 11, 16, 'banana', 'A banana peel washed ashore.'),
      hs('beach-waves', 'fountain', 'Foamy Waves', 40, 49, 28, 12, 'rubberChicken', 'A rubber chicken, adrift at sea.'),
    ],
  },

  /* ---------------------------- 3. ARCADE (11) ----------------------------
     Painted objects: 4 cabinets, claw machine, photo booth, gumball
     machine, stool, air hockey table, disco ball, neon star. */
  {
    id: 'arcade',
    name: 'Neon Arcade',
    tagline: 'High score: 0 durags found.',
    accent: '#7209b7',
    moodOverlay: 'linear-gradient(180deg, rgba(114,9,183,0.1), rgba(20,5,50,0.12))',
    // Purple -> neon magenta, lost among the glowing cabinets and signs.
    duragTint: { hue: 62, name: 'Neon Pink', swatch: '#e85cd0' },
    hotspots: [
      hs('arcade-cab-purple', 'arcadeCabinet', 'Purple Cabinet', 1, 17, 15, 43, 'joystick', 'A joystick. Drifts left. Tragic.'),
      hs('arcade-cab-blue', 'arcadeCabinet', 'Blue Cabinet', 17, 22, 13, 38, 'ghost', 'The ghost was playing this one.'),
      hs('arcade-cab-pink', 'arcadeCabinet', 'Pink Cabinet', 31, 25, 11, 34, 'boomboxGag', 'Chiptune mixtape. Kinda slaps.'),
      hs('arcade-racer', 'arcadeCabinet', 'Racing Cabinet', 42, 27, 14, 36, 'wheel', 'A loose wheel rolls away. Ominous.'),
      hs('arcade-claw', 'clawMachine', 'Claw Machine', 57, 17, 19, 43, 'rubberChicken', 'The claw grabbed a rubber chicken.'),
      hs('arcade-booth', 'curtain', 'Photo Booth', 77, 17, 19, 46, 'angryCat', 'The cat took 4 selfies.'),
      hs('arcade-gumball', 'clawMachine', 'Gumball Machine', 0, 42, 12, 35, 'banana', 'Banana-flavored gumballs only.'),
      hs('arcade-stool', 'bench', 'Stool', 16, 76, 12, 22, 'sock', 'A sock. The floor IS wet.'),
      hs('arcade-hockey', 'picnicTable', 'Air Hockey Table', 59, 72, 40, 27, 'micDrop', 'Someone rage-quit mid-match.'),
      hs('arcade-disco', 'discoball', 'Disco Ball', 60, 0, 13, 12, 'moths', 'Disco moths. They\'ve got moves.'),
      hs('arcade-neon', 'lantern', 'Neon Star', 7, 3, 11, 14, 'parrot', 'The parrot admires its own glow.'),
    ],
  },

  /* --------------------------- 4. FOREST CAMP (12) ---------------------------
     Painted objects: tent, campfire, lantern, backpack, log, mossy tree,
     shelf fungus, stream, red mushrooms, mushroom patch, boulder, ferns. */
  {
    id: 'forest',
    name: 'Forest Camp',
    tagline: 'The wilderness keeps no secrets. Except one.',
    accent: '#386641',
    moodOverlay: 'linear-gradient(180deg, rgba(20,60,30,0.1), rgba(10,30,20,0.12))',
    // Purple -> mossy olive, vanishes into logs, moss and undergrowth.
    duragTint: { hue: -175, name: 'Mossy Olive', swatch: '#7c8b3a' },
    hotspots: [
      hs('forest-tent', 'tent', 'The Tent', 52, 21, 40, 38, 'raccoon', 'The raccoon unionized the campsite.'),
      hs('forest-campfire', 'log', 'Campfire', 28, 60, 25, 20, 'marshmallow', 'One (1) perfectly toasted marshmallow.'),
      hs('forest-lantern', 'lantern', 'Lantern', 64, 55, 11, 23, 'moths', 'The moth kingdom. Bow.'),
      hs('forest-backpack', 'backpack', 'Backpack', 77, 47, 18, 30, 'spatula', 'A camping spatula. Sure.'),
      hs('forest-log', 'log', 'Fallen Log', 51, 76, 29, 19, 'squirrel', 'A squirrel court is in session.'),
      hs('forest-tree', 'log', 'Mossy Tree', 4, 4, 18, 56, 'ghost', 'A campfire-story ghost. Mid story.'),
      hs('forest-fungus', 'bush', 'Shelf Fungus', 2, 21, 12, 16, 'wig', 'A mossy wig. Nature is healing.'),
      hs('forest-stream', 'fountain', 'Forest Stream', 14, 35, 26, 18, 'sock', 'A hiking sock, floating downstream.'),
      hs('forest-redshrooms', 'flowerpot', 'Red Mushrooms', 3, 69, 11, 15, 'angryCat', "The cat?! You're 40 miles from home!"),
      hs('forest-shroompatch', 'planter', 'Mushroom Patch', 75, 87, 11, 12, 'pigeon', 'Pigeon on vacation. Namaste.'),
      hs('forest-boulder', 'crate', 'Mossy Boulder', 8, 76, 18, 17, 'hotdog', 'Forest dogs — the food kind.'),
      hs('forest-ferns', 'bush', 'Fern Patch', 0, 54, 11, 20, 'banana', 'A banana peel. Even here.'),
    ],
  },

  /* --------------------------- 5. FINALE STAGE (14) ---------------------------
     Painted objects: curtains L/R, disco ball, amp stacks L/R, confetti
     cannon, road cases, stage monitors, railing, spotlight truss. */
  {
    id: 'finale',
    name: 'Finale Stage',
    tagline: 'The crowd is waiting. So is the durag.',
    accent: '#ffd166',
    moodOverlay: 'linear-gradient(180deg, rgba(255,209,102,0.08), rgba(80,10,90,0.14))',
    // Purple -> stage crimson, camouflaged against curtains and road cases.
    duragTint: { hue: 95, name: 'Crimson', swatch: '#e0485e' },
    hotspots: [
      hs('finale-curtain-l', 'curtain', 'Left Curtain', 0, 0, 8, 48, 'ghost', 'The ghost is running the lights.'),
      hs('finale-curtain-r', 'curtain', 'Right Curtain', 91, 0, 9, 55, 'moths', 'Velvet-fed moths. Fancy.'),
      hs('finale-disco', 'discoball', 'Disco Ball', 44, 5, 12, 18, 'parrot', 'The parrot. Center stage. Bowing.'),
      hs('finale-amps-l', 'amp', 'Amp Stack', 7, 34, 15, 38, 'micDrop', 'THE dropped mic. Historic.'),
      hs('finale-amp-r', 'amp', 'Big Amp', 73, 35, 15, 37, 'boomboxGag', "Mixtape: 'FINALE (FINAL) (v2)'."),
      hs('finale-cannon', 'crate', 'Confetti Cannon', 14, 44, 15, 22, 'pigeon', 'A pigeon nests in the cannon.'),
      hs('finale-case-purple', 'crate', 'Purple Road Case', 0, 64, 14, 15, 'rubberChicken', 'Tour rider: 12 rubber chickens.'),
      hs('finale-case-black', 'crate', 'Gear Crate', 24, 55, 10, 17, 'spatula', "The pyro guy's spatula. Don't ask."),
      hs('finale-case-pink', 'crate', 'Pink Road Case', 82, 59, 16, 16, 'priceTag', "Tag: 'DURAG - PRICELESS'."),
      hs('finale-case-yellow', 'crate', 'Amp Crate', 66, 56, 8, 13, 'joystick', 'A joystick controls the pyro?!'),
      hs('finale-monitor-l', 'speaker', 'Stage Monitor', 3, 78, 17, 14, 'sock', "The drummer's spare sock."),
      hs('finale-monitor-r', 'speaker', 'Stage Monitor', 75, 78, 12, 15, 'banana', 'A banana peel. The final boss.'),
      hs('finale-railing', 'bench', 'Stage Railing', 33, 59, 32, 8, 'angryCat', 'The cat. It opened for you.'),
      hs('finale-truss', 'lantern', 'Spotlights', 20, 9, 22, 13, 'wig', 'The understudy wig. Up in the rafters.'),
    ],
  },
]

/** Convenience: total scene count, used by the HUD (x/5). */
export const TOTAL_SCENES = SCENES.length
