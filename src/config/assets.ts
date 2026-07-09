/* ============================================================================
   ASSETS — THE single source of truth for every image in the game.
   ----------------------------------------------------------------------------
   HOW TO SWAP IN YOUR OWN ART:
   1. Drop your files into /public/images/...
   2. Point the entry here at your path (e.g. '/images/character-base.png'),
      or simply overwrite the existing file with the same name.
   3. That's it — no component or game-logic changes needed.

   CURRENT ART:
   - Scene backgrounds, object stickers, gag stickers and the durag are
     AI-GENERATED PLACEHOLDERS in the target art style (storybook /
     casual hidden-object look). Swap freely.
   - character-base.png / character-durag.png are TEMPORARY illustrated
     stand-ins -> REPLACE with your real photo (bald) and an edited
     version with the durag on. A square head-and-shoulders crop works
     best; the game masks it into a circle badge.

   SPRITE SHEETS:
   Small stickers (objects, gags) live on shared 4x3 sheets to keep files
   few. `cell(sheet, col, row)` picks one tile. To replace ONE sticker
   with a standalone file, just swap its entry for a path string, e.g.
     bush: '/images/objects/bush.png',
   Both forms render identically via the AssetImage component.
   ============================================================================ */

/** One tile of a sprite sheet (col/row are 0-based). */
export type SpriteRef = {
  sheet: string
  cols: number
  rows: number
  col: number
  row: number
}

/** Any image in the config: a plain URL or a sprite-sheet tile. */
export type ImageRef = string | SpriteRef

/** Helper: tile of a standard 4x3 sticker sheet. */
const cell = (sheet: string, col: number, row: number): SpriteRef => ({
  sheet,
  cols: 4,
  rows: 3,
  col,
  row,
})

const OBJ_1 = '/images/objects-sheet-1.png'
const OBJ_2 = '/images/objects-sheet-2.png'
const OBJ_3 = '/images/objects-sheet-3.png'
const GAG_1 = '/images/gags-sheet-1.png'
const GAG_2 = '/images/gags-sheet-2.png'

export const ASSETS = {
  /* ------------------------------------------------------------------
     CHARACTER — TEMPORARY illustrated stand-ins.
     REPLACE with your real photo (base = bald, withDurag = edited).
     Keep both square and centered on the face; shown as a circle badge.
     ------------------------------------------------------------------ */
  character: {
    base: '/images/character-base.png', // PLACEHOLDER — replace with your photo
    withDurag: '/images/character-durag.png', // PLACEHOLDER — replace with your photo + durag
  },

  /* The durag sticker — animates onto the character badge on a win. */
  durag: '/images/durag.png',

  /* ------------------------------------------------------------------
     SCENE BACKGROUNDS — one per scene (AI-generated placeholders).
     Rendered object-fit: cover inside the 4:3 stage.
     ------------------------------------------------------------------ */
  scenes: {
    park: { background: '/images/scene-park.png' },
    beach: { background: '/images/scene-beach.png' },
    bbq: { background: '/images/scene-bbq.png' },
    street: { background: '/images/scene-street.png' },
    arcade: { background: '/images/scene-arcade.png' },
    rooftop: { background: '/images/scene-rooftop.png' },
    forest: { background: '/images/scene-forest.png' },
    mall: { background: '/images/scene-mall.png' },
    skatepark: { background: '/images/scene-skatepark.png' },
    finale: { background: '/images/scene-finale.png' },
  },

  /* ------------------------------------------------------------------
     HOTSPOT OBJECTS — clickable sticker chips in each scene.
     Referenced by key from src/config/scenes.ts.
     Sheet 1..3 layout matches the order below (row-major).
     ------------------------------------------------------------------ */
  hotspotObjects: {
    // objects-sheet-1
    bush: cell(OBJ_1, 0, 0),
    mailbox: cell(OBJ_1, 1, 0),
    trashcan: cell(OBJ_1, 2, 0),
    bench: cell(OBJ_1, 3, 0),
    kite: cell(OBJ_1, 0, 1),
    beachball: cell(OBJ_1, 1, 1),
    cooler: cell(OBJ_1, 2, 1),
    umbrella: cell(OBJ_1, 3, 1),
    sandcastle: cell(OBJ_1, 0, 2),
    towel: cell(OBJ_1, 1, 2),
    grill: cell(OBJ_1, 2, 2),
    flowerpot: cell(OBJ_1, 3, 2),
    // objects-sheet-2
    picnicTable: cell(OBJ_2, 0, 0),
    hydrant: cell(OBJ_2, 1, 0),
    newsstand: cell(OBJ_2, 2, 0),
    trafficCone: cell(OBJ_2, 3, 0),
    arcadeCabinet: cell(OBJ_2, 0, 1),
    clawMachine: cell(OBJ_2, 1, 1),
    speaker: cell(OBJ_2, 2, 1),
    discoball: cell(OBJ_2, 3, 1),
    planter: cell(OBJ_2, 0, 2),
    tent: cell(OBJ_2, 1, 2),
    log: cell(OBJ_2, 2, 2),
    backpack: cell(OBJ_2, 3, 2),
    // objects-sheet-3
    lantern: cell(OBJ_3, 0, 0),
    storefront: cell(OBJ_3, 1, 0),
    mannequin: cell(OBJ_3, 2, 0),
    shoppingBag: cell(OBJ_3, 3, 0),
    fountain: cell(OBJ_3, 0, 1),
    skateRamp: cell(OBJ_3, 1, 1),
    helmet: cell(OBJ_3, 2, 1),
    boombox: cell(OBJ_3, 3, 1),
    curtain: cell(OBJ_3, 0, 2),
    amp: cell(OBJ_3, 1, 2),
    crate: cell(OBJ_3, 2, 2),
    balloonArch: cell(OBJ_3, 3, 2),
  },

  /* ------------------------------------------------------------------
     GAGS — joke reveals shown on a miss.
     Referenced by key from src/config/scenes.ts (captions live there).
     ------------------------------------------------------------------ */
  gags: {
    // gags-sheet-1
    parrot: cell(GAG_1, 0, 0),
    banana: cell(GAG_1, 1, 0),
    rubberChicken: cell(GAG_1, 2, 0),
    angryCat: cell(GAG_1, 3, 0),
    sock: cell(GAG_1, 0, 1),
    wig: cell(GAG_1, 1, 1),
    pigeon: cell(GAG_1, 2, 1),
    crab: cell(GAG_1, 3, 1),
    squirrel: cell(GAG_1, 0, 2),
    spatula: cell(GAG_1, 1, 2),
    hotdog: cell(GAG_1, 2, 2),
    ghost: cell(GAG_1, 3, 2),
    // gags-sheet-2
    raccoon: cell(GAG_2, 0, 0),
    joystick: cell(GAG_2, 1, 0),
    boomboxGag: cell(GAG_2, 2, 0),
    marshmallow: cell(GAG_2, 3, 0),
    moths: cell(GAG_2, 0, 1),
    priceTag: cell(GAG_2, 1, 1),
    wheel: cell(GAG_2, 2, 1),
    micDrop: cell(GAG_2, 3, 1),
    seagull: cell(GAG_2, 0, 2),
    burntBurger: cell(GAG_2, 1, 2),
  },
} as const

export type ObjectKey = keyof typeof ASSETS.hotspotObjects
export type GagKey = keyof typeof ASSETS.gags
export type SceneId = keyof typeof ASSETS.scenes
