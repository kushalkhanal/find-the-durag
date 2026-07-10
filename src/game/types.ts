import type { GagKey, ObjectKey, SceneId } from '@/config/assets'

/* ============================================================================
   SCENE / HOTSPOT DATA STRUCTURES
   ----------------------------------------------------------------------------
   All hotspot positions are PERCENTAGES of the stage (0-100), not pixels,
   so they scale with the responsive stage and stay aligned to your art
   once you swap in real backgrounds.
   ============================================================================ */

/** Percentage-based rectangle on the stage. x/y = top-left corner. */
export type HotspotRect = {
  x: number // % from left
  y: number // % from top
  w: number // % width
  h: number // % height
}

export type HotspotDef = {
  id: string
  /** Which object image (from ASSETS.hotspotObjects) sits at this spot. */
  object: ObjectKey
  /** Human label — shown on hover tooltips and in placeholder art. */
  label: string
  rect: HotspotRect
  /** Joke shown if this spot is a miss. */
  gag: {
    image: GagKey
    caption: string
  }
}

export type SceneDef = {
  id: SceneId
  name: string
  /** Short flavor line shown on the scene intro. */
  tagline: string
  /** CSS color used to tint the scene & HUD accents (per-scene mood). */
  accent: string
  /** Overlay gradient applied over the background for lighting mood. */
  moodOverlay: string
  /** Per-scene durag color, so the durag melts into THIS scene's palette.
      `hue` is a CSS hue-rotate (deg) applied to the base purple durag image;
      `name` is shown in the FIND tray; `swatch` colors that label. */
  duragTint: {
    hue: number
    name: string
    swatch: string
  }
  hotspots: HotspotDef[]
}

/* ----------------------------- Runtime state ----------------------------- */

export type SceneResult = {
  sceneId: SceneId
  sceneName: string
  clicks: number
  timeMs: number
  skipped: boolean
  /** Won within 3 clicks — extends the combo streak. */
  quickWin: boolean
}

export type GamePhase =
  | 'title' // start screen
  | 'scene-intro' // brief scene name card
  | 'playing' // hotspots active
  | 'won' // durag found, win banner up
  | 'summary' // after scene 10
