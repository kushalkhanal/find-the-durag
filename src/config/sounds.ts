/* ============================================================================
   SOUNDS — THE single source of truth for every sound in the game.
   ----------------------------------------------------------------------------
   HOW TO SWAP IN YOUR OWN AUDIO:
   1. Drop mp3/wav files into /public/audio/...
   2. Change `file: null` to `file: '/audio/your-sound.mp3'` for that key.
   3. That's it — the AudioManager automatically prefers the file and only
      falls back to the placeholder oscillator tone while `file` is null.

   `tone` describes the placeholder beep played until you supply a file:
   - freq:  oscillator frequency in Hz (or [start, end] for a sweep)
   - dur:   length in seconds
   - type:  oscillator waveform
   ============================================================================ */

export type ToneSpec = {
  freq: number | [number, number]
  dur: number
  type: OscillatorType
  volume?: number
}

export type SoundDef = {
  /** Path to your real audio file. null = use placeholder tone. */
  file: string | null
  /** Placeholder oscillator tone (ignored once `file` is set). */
  tone: ToneSpec
}

/* ============================================================
   >>> YOUR TWO MAIN AUDIO SLOTS ARE MARKED BELOW <<<
   1. SOUNDS.win  — plays when the durag (object) is FOUND
   2. MUSIC       — background music looped through the whole game
   Drop your files in /public/audio/ and set the `file` paths.
   ============================================================ */

/* --------------------------- One-shot SFX --------------------------- */
export const SOUNDS: Record<string, SoundDef> = {
  // UI tap / hotspot press
  click: { file: null, tone: { freq: 660, dur: 0.06, type: 'square', volume: 0.25 } },
  // Wrong hotspot — descending womp
  miss: { file: null, tone: { freq: [330, 165], dur: 0.28, type: 'sawtooth', volume: 0.3 } },

  /* >>> AUDIO SLOT 1: OBJECT FOUND <<<
     Put your file at public/audio/found.mp3 and change to:
       win: { file: '/audio/found.mp3', tone: { ... } },              */
  win: { file: null, tone: { freq: [523, 1046], dur: 0.5, type: 'triangle', volume: 0.4 } },
  // Combo extended — quick sparkle
  combo: { file: null, tone: { freq: [880, 1760], dur: 0.3, type: 'sine', volume: 0.35 } },
  // Scene transition swoosh
  transition: { file: null, tone: { freq: [220, 440], dur: 0.2, type: 'sine', volume: 0.2 } },
  // Skip scene — sad slide down
  skip: { file: null, tone: { freq: [440, 110], dur: 0.4, type: 'sine', volume: 0.25 } },
  // Final summary fanfare
  fanfare: { file: null, tone: { freq: [392, 1568], dur: 0.8, type: 'triangle', volume: 0.4 } },
  // Hint used — mystical shimmer
  hint: { file: null, tone: { freq: [1320, 880], dur: 0.45, type: 'sine', volume: 0.3 } },
  // Durag lands on the character — tiny sparkle pop
  sparkle: { file: null, tone: { freq: [1760, 2640], dur: 0.18, type: 'triangle', volume: 0.3 } },
}

export type SoundKey = keyof typeof SOUNDS

/* ------------------------- Background music ------------------------- */
/* >>> AUDIO SLOT 2: BACKGROUND MUSIC <<<
   ONE track, looped from the moment the game starts until the summary
   screen. Put your file at public/audio/music.mp3 and change to:
     export const MUSIC: SoundDef = { file: '/audio/music.mp3', ... }
   `tone.volume` doubles as the playback volume for your file (0..1).
   Until you set a file, a very quiet placeholder hum plays instead.   */
export const MUSIC: SoundDef = {
  file: null,
  tone: { freq: 110, dur: 2, type: 'sine', volume: 0.35 },
}

/* ----------------------- Per-scene ambient loops ----------------------- */
/* OPTIONAL extra layer: one slot per scene if you ever want scene-specific
   music instead of (or on top of) the single MUSIC track. Currently NOT
   played by the game — the global MUSIC track is used. Same swap rule:
   set `file` to your path and call audio.playAmbient(sceneId) in App. */
export const AMBIENT: Record<string, SoundDef> = {
  park: { file: null, tone: { freq: 110, dur: 2, type: 'sine', volume: 0.04 } },
  beach: { file: null, tone: { freq: 98, dur: 2, type: 'sine', volume: 0.04 } },
  bbq: { file: null, tone: { freq: 123, dur: 2, type: 'sine', volume: 0.04 } },
  street: { file: null, tone: { freq: 87, dur: 2, type: 'sine', volume: 0.04 } },
  arcade: { file: null, tone: { freq: 146, dur: 2, type: 'sine', volume: 0.04 } },
  rooftop: { file: null, tone: { freq: 130, dur: 2, type: 'sine', volume: 0.04 } },
  forest: { file: null, tone: { freq: 82, dur: 2, type: 'sine', volume: 0.04 } },
  mall: { file: null, tone: { freq: 116, dur: 2, type: 'sine', volume: 0.04 } },
  skatepark: { file: null, tone: { freq: 104, dur: 2, type: 'sine', volume: 0.04 } },
  finale: { file: null, tone: { freq: 155, dur: 2, type: 'sine', volume: 0.04 } },
}
