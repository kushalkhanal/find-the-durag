/* ============================================================================
   AUDIO MANAGER
   ----------------------------------------------------------------------------
   Public API (import { audio } from '@/audio/AudioManager'):

     audio.playSound('click' | 'miss' | 'win' | 'combo' | ...)
     audio.playMusic()            // starts the global MUSIC loop (whole game)
     audio.stopMusic()
     audio.playAmbient(sceneId)   // optional per-scene loop (see sounds.ts)
     audio.stopAmbient()
     audio.setMuted(true/false)
     audio.isMuted()

   HOW IT PICKS WHAT TO PLAY:
   Every sound key is defined in src/config/sounds.ts. If that entry has a
   `file` path, the file is played (HTMLAudioElement — loaded lazily and
   cached). If `file` is null, a placeholder Web Audio oscillator tone is
   synthesized from the entry's `tone` spec. So swapping placeholder beeps
   for real audio is a one-line config change per sound — nothing here
   needs to be touched.
   ============================================================================ */

import { AMBIENT, MUSIC, SOUNDS, type SoundDef, type ToneSpec } from '@/config/sounds'

class AudioManager {
  private ctx: AudioContext | null = null
  private muted = false
  /** Cache of file-based sounds so repeat plays don't re-fetch. */
  private fileCache = new Map<string, HTMLAudioElement>()
  /** Currently looping ambient (either an oscillator chain or an <audio>). */
  private ambientNodes: { osc: OscillatorNode; gain: GainNode } | null = null
  private ambientEl: HTMLAudioElement | null = null
  private currentAmbientKey: string | null = null

  /** Lazily create the AudioContext (must happen after a user gesture). */
  private getCtx(): AudioContext {
    if (!this.ctx) this.ctx = new AudioContext()
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  private musicEl: HTMLAudioElement | null = null
  private musicNodes: { osc: OscillatorNode; gain: GainNode } | null = null
  private musicPlaying = false

  setMuted(muted: boolean) {
    this.muted = muted
    if (muted) {
      this.stopAmbient()
      this.stopMusic()
    }
  }

  isMuted() {
    return this.muted
  }

  /* ------------------------------ One-shots ------------------------------ */

  playSound(key: keyof typeof SOUNDS) {
    if (this.muted) return
    const def = SOUNDS[key]
    if (!def) return
    if (def.file) {
      this.playFile(def.file, def.tone.volume ?? 1)
    } else {
      this.playTone(def.tone)
    }
  }

  private playFile(src: string, volume: number) {
    let el = this.fileCache.get(src)
    if (!el) {
      el = new Audio(src)
      this.fileCache.set(src, el)
    }
    // Clone so rapid repeat plays can overlap.
    const inst = el.cloneNode() as HTMLAudioElement
    inst.volume = volume
    void inst.play().catch(() => {
      /* autoplay restrictions — ignore, next user gesture will work */
    })
  }

  /** Placeholder beep synthesis. freq can be a single pitch or a sweep. */
  private playTone(tone: ToneSpec) {
    const ctx = this.getCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const now = ctx.currentTime
    const [f0, f1] = Array.isArray(tone.freq) ? tone.freq : [tone.freq, tone.freq]
    const vol = tone.volume ?? 0.3

    osc.type = tone.type
    osc.frequency.setValueAtTime(f0, now)
    if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(f1, now + tone.dur)

    // Quick attack, exponential decay — avoids clicks/pops.
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + tone.dur)

    osc.connect(gain).connect(ctx.destination)
    osc.start(now)
    osc.stop(now + tone.dur + 0.05)
  }

  /* ---------------------------- Global music ---------------------------- */

  /** Start the single looping background track (config: MUSIC in sounds.ts). */
  playMusic() {
    if (this.muted || this.musicPlaying) return
    this.musicPlaying = true

    if (MUSIC.file) {
      // Real music file — looping <audio> element.
      const el = new Audio(MUSIC.file)
      el.loop = true
      el.volume = MUSIC.tone.volume ?? 0.5
      void el.play().catch(() => {})
      this.musicEl = el
    } else {
      // Placeholder: a very quiet endless hum so the slot is audible/testable.
      const ctx = this.getCtx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const now = ctx.currentTime
      const freq = Array.isArray(MUSIC.tone.freq) ? MUSIC.tone.freq[0] : MUSIC.tone.freq
      osc.type = MUSIC.tone.type
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.04, now + 1)
      osc.connect(gain).connect(ctx.destination)
      osc.start(now)
      this.musicNodes = { osc, gain }
    }
  }

  stopMusic() {
    if (this.musicNodes) {
      const { osc, gain } = this.musicNodes
      const now = this.getCtx().currentTime
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4)
      osc.stop(now + 0.5)
      this.musicNodes = null
    }
    if (this.musicEl) {
      this.musicEl.pause()
      this.musicEl = null
    }
    this.musicPlaying = false
  }

  /* ------------------------------- Ambient ------------------------------- */

  /** Start (or switch to) the looping ambient track for a scene. */
  playAmbient(sceneKey: string) {
    if (this.muted) return
    if (this.currentAmbientKey === sceneKey) return
    this.stopAmbient()
    const def: SoundDef | undefined = AMBIENT[sceneKey]
    if (!def) return
    this.currentAmbientKey = sceneKey

    if (def.file) {
      // Real music file — simple looping <audio> element.
      const el = new Audio(def.file)
      el.loop = true
      el.volume = def.tone.volume ?? 0.5
      void el.play().catch(() => {})
      this.ambientEl = el
    } else {
      // Placeholder: a quiet endless hum at the scene's signature pitch.
      const ctx = this.getCtx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const now = ctx.currentTime
      const freq = Array.isArray(def.tone.freq) ? def.tone.freq[0] : def.tone.freq
      osc.type = def.tone.type
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(def.tone.volume ?? 0.04, now + 1)
      osc.connect(gain).connect(ctx.destination)
      osc.start(now)
      this.ambientNodes = { osc, gain }
    }
  }

  stopAmbient() {
    if (this.ambientNodes) {
      const { osc, gain } = this.ambientNodes
      const now = this.getCtx().currentTime
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4)
      osc.stop(now + 0.5)
      this.ambientNodes = null
    }
    if (this.ambientEl) {
      this.ambientEl.pause()
      this.ambientEl = null
    }
    this.currentAmbientKey = null
  }
}

/** Singleton — import this everywhere. */
export const audio = new AudioManager()
