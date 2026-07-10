import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { motion } from 'framer-motion'
import { Lightbulb, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import {
  TransformWrapper,
  TransformComponent,
  type ReactZoomPanPinchRef,
} from 'react-zoom-pan-pinch'
import { audio } from '@/audio/AudioManager'
import { Character } from '@/components/Character'
import { CrtOverlay } from '@/components/CrtOverlay'
import { Hotspot } from '@/components/Hotspot'
import { JokeReveal } from '@/components/JokeReveal'
import { WinBanner } from '@/components/WinBanner'
import { ASSETS } from '@/config/assets'
import type { HotspotDef, SceneDef } from '@/game/types'
import type { GameState } from '@/game/useGameState'

/* ============================================================================
   GAME SCREEN — the playable stage for one scene, hidden-object style.

   Inside the zoom/pan layer (scales together, so % rects always align):
     1. background image   (3:2 art, matches the stage ratio exactly 1:1)
     2. camouflaged durag  (small + tinted at the winning hotspot's rect)
     3. invisible hotspots (%-positioned tap regions over painted objects)
     4. hint pulse + ambient sparkles

   Fixed over the stage (doesn't zoom):
     mood overlay, character badge, FIND tray (hint + zoom controls),
     joke reveal, flying durag, win banner, CRT overlay.

   Zoom: pinch on touch, wheel + drag on desktop, double-tap to zoom.
   ============================================================================ */

/** How long a miss gag stays on screen (ms). */
const GAG_DURATION = 1600
/** How long the hint pulse glows (ms). */
const HINT_DURATION = 2400

type Props = {
  scene: SceneDef
  state: GameState
  onMiss: (hotspotId: string) => void
  onHint: () => void
  onWin: () => void
  onNext: () => void
}

export function GameScreen({ scene, state, onMiss, onHint, onWin, onNext }: Props) {
  const [activeGag, setActiveGag] = useState<HotspotDef | null>(null)
  const [hintActive, setHintActive] = useState(false)
  /** True once the durag has finished flying from its spot to the badge. */
  const [flyDone, setFlyDone] = useState(false)
  const gagTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const zoomRef = useRef<ReactZoomPanPinchRef>(null)

  const won = state.phase === 'won'
  const lastResult = state.results[state.results.length - 1]
  const duragSpot = scene.hotspots.find((h) => h.id === state.duragSpotId) ?? null

  // Reset per-scene visual state when a new scene starts.
  useEffect(() => {
    setActiveGag(null)
    setHintActive(false)
    setFlyDone(false)
    zoomRef.current?.resetTransform(0)
    return () => {
      if (gagTimer.current) clearTimeout(gagTimer.current)
      if (hintTimer.current) clearTimeout(hintTimer.current)
    }
  }, [scene.id])

  function handleHotspotClick(hotspot: HotspotDef) {
    if (state.phase !== 'playing') return
    audio.playSound('click')

    if (hotspot.id === state.duragSpotId) {
      // WIN — zoom back out so the flight to the badge reads correctly.
      const clicks = state.clicksThisScene + 1
      audio.playSound('win')
      zoomRef.current?.resetTransform(250)
      if (clicks <= 3 && !state.hintUsed) {
        audio.playSound('combo')
        fireConfetti(stageRef.current)
      }
      onWin()
    } else {
      // MISS — show the gag, then auto-hide.
      audio.playSound('miss')
      setActiveGag(hotspot)
      if (gagTimer.current) clearTimeout(gagTimer.current)
      gagTimer.current = setTimeout(() => setActiveGag(null), GAG_DURATION)
      onMiss(hotspot.id)
    }
  }

  function handleHint() {
    if (state.phase !== 'playing' || state.hintUsed) return
    audio.playSound('hint')
    onHint()
    setHintActive(true)
    if (hintTimer.current) clearTimeout(hintTimer.current)
    hintTimer.current = setTimeout(() => setHintActive(false), HINT_DURATION)
  }

  return (
    <div
      ref={stageRef}
      className="relative w-full touch-none overflow-hidden rounded-3xl border-[6px] border-white bg-paper shadow-[0_14px_36px_rgba(59,33,54,0.3)]"
      style={{ aspectRatio: '3 / 2' }}
    >
      {/* ---------------- Zoomable scene layer ---------------- */}
      <TransformWrapper
        ref={zoomRef}
        minScale={1}
        maxScale={3}
        doubleClick={{ mode: 'toggle' }}
        panning={{ velocityDisabled: true }}
        disabled={won}
      >
        <TransformComponent
          wrapperStyle={{ width: '100%', height: '100%' }}
          contentStyle={{ width: '100%', height: '100%' }}
        >
          <div className="relative h-full w-full">
            {/* 1. Background art (objects are painted in — search by eye!) */}
            <img
              src={ASSETS.scenes[scene.id].background}
              alt={`${scene.name} background`}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* 2. The camouflaged durag, tucked into its hiding spot.
                   Camouflage strength scales with the scene index, and the
                   color is hue-shifted to match THIS scene's palette. */}
            {duragSpot && !won && (
              <HiddenDurag spot={duragSpot} level={state.sceneIndex} hue={scene.duragTint.hue} />
            )}

            {/* 3. Invisible hotspots over the painted objects */}
            {scene.hotspots.map((h) => (
              <Hotspot
                key={h.id}
                hotspot={h}
                revealed={state.revealedIds.includes(h.id)}
                disabled={state.phase !== 'playing'}
                onClick={handleHotspotClick}
              />
            ))}

            {/* 4. Hint pulse + ambient sparkle life */}
            {hintActive && duragSpot && <HintPulse spot={duragSpot} />}
            {state.phase === 'playing' && <AmbientSparkles />}
          </div>
        </TransformComponent>
      </TransformWrapper>

      {/* ---------------- Fixed stage overlays ---------------- */}
      {/* Per-scene lighting mood */}
      <div className="pointer-events-none absolute inset-0" style={{ background: scene.moodOverlay }} />

      {/* Character badge — durag arrives after the flight */}
      <Character hasDurag={won && flyDone} duragHue={scene.duragTint.hue} />

      {/* The found durag flying from its hiding spot to the badge */}
      {won && !flyDone && duragSpot && (
        <FlyingDurag
          spot={duragSpot}
          hue={scene.duragTint.hue}
          onDone={() => {
            audio.playSound('sparkle')
            setFlyDone(true)
          }}
        />
      )}

      {/* FIND tray: objective + hint + zoom controls */}
      <FindTray
        won={won}
        tint={scene.duragTint}
        hintUsed={state.hintUsed}
        onHint={handleHint}
        onZoomIn={() => zoomRef.current?.zoomIn(0.6)}
        onZoomOut={() => zoomRef.current?.zoomOut(0.6)}
        onZoomReset={() => zoomRef.current?.resetTransform(250)}
      />

      {/* Feedback layers */}
      <JokeReveal hotspot={activeGag} />
      <WinBanner
        show={won && flyDone}
        sceneIndex={state.sceneIndex}
        clicks={lastResult?.clicks ?? 0}
        combo={state.combo}
        quickWin={lastResult?.quickWin ?? false}
        onNext={onNext}
      />

      {/* CRT cabinet feel (subtle) */}
      <CrtOverlay />
    </div>
  )
}

/* ========================================================================== */
/* Stage sub-pieces                                                           */
/* ========================================================================== */

/** Deterministic pseudo-random rotation per hiding spot (stable across renders). */
function spotRotation(id: string): number {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0
  return (Math.abs(h) % 50) - 25 // -25deg .. +25deg
}

/* Difficulty curve for the hidden durag, per scene index (0 = first scene).
   Each level shrinks it, fades it, and drains its color so it melts into
   the background art. Tune these five rows to adjust the difficulty. */
const DURAG_CAMO = [
  { size: 0.5, opacity: 0.9, saturate: 0.75, brightness: 0.95 }, // scene 1 — easy to spot
  { size: 0.42, opacity: 0.82, saturate: 0.6, brightness: 0.92 }, // scene 2
  { size: 0.36, opacity: 0.74, saturate: 0.45, brightness: 0.9 }, // scene 3
  { size: 0.31, opacity: 0.66, saturate: 0.32, brightness: 0.88 }, // scene 4
  { size: 0.26, opacity: 0.58, saturate: 0.2, brightness: 0.86 }, // scene 5 — needle in a haystack
]

/** The durag, subtly rendered inside its hiding spot — spottable but camouflaged. */
function HiddenDurag({ spot, level, hue }: { spot: HotspotDef; level: number; hue: number }) {
  const { rect } = spot
  const camo = DURAG_CAMO[Math.min(level, DURAG_CAMO.length - 1)]
  const w = rect.w * camo.size
  return (
    <img
      src={ASSETS.durag}
      alt=""
      draggable={false}
      className="pointer-events-none absolute z-10"
      style={{
        left: `${rect.x + rect.w / 2 - w / 2}%`,
        top: `${rect.y + rect.h * 0.4}%`,
        width: `${w}%`,
        transform: `rotate(${spotRotation(spot.id)}deg)`,
        opacity: camo.opacity,
        // Hue-shift into the scene's palette first, then drain saturation
        // so the durag takes on the colors of the art behind it.
        filter: `hue-rotate(${hue}deg) brightness(${camo.brightness}) saturate(${camo.saturate})`,
      }}
    />
  )
}

/** Soft expanding glow rings over the durag's general area (hint feedback). */
function HintPulse({ spot }: { spot: HotspotDef }) {
  const cx = spot.rect.x + spot.rect.w / 2
  const cy = spot.rect.y + spot.rect.h / 2
  return (
    <motion.div
      className="pointer-events-none absolute z-30 rounded-full border-4 border-gold"
      style={{
        left: `${cx - 14}%`,
        top: `${cy - 21}%`,
        width: '28%',
        height: '42%',
        boxShadow: '0 0 30px 6px rgba(255,201,60,0.55), inset 0 0 24px rgba(255,201,60,0.35)',
      }}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: [0.5, 1.05, 0.85, 1], opacity: [0, 1, 0.7, 0] }}
      transition={{ duration: 2.2, times: [0, 0.3, 0.6, 1] }}
    />
  )
}

/** Occasional decorative twinkles so the scene feels alive (reference vibe). */
function AmbientSparkles() {
  const [tick, setTick] = useState(0)
  const [pos, setPos] = useState({ x: 50, y: 40 })

  useEffect(() => {
    const id = setInterval(() => {
      setPos({ x: 8 + Math.random() * 84, y: 8 + Math.random() * 70 })
      setTick((t) => t + 1)
    }, 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.span
      key={tick}
      className="pointer-events-none absolute z-10 font-display text-2xl text-white"
      style={{ left: `${pos.x}%`, top: `${pos.y}%`, textShadow: '0 0 10px rgba(255,255,255,0.9)' }}
      initial={{ opacity: 0, scale: 0.3, rotate: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0.3, 1, 0.4], rotate: 40 }}
      transition={{ duration: 1.8, ease: 'easeInOut' }}
    >
      ✦
    </motion.span>
  )
}

/** The found durag flies from its hiding spot to the character badge. */
function FlyingDurag({
  spot,
  hue,
  onDone,
}: {
  spot: HotspotDef
  hue: number
  onDone: () => void
}) {
  const { rect } = spot
  return (
    <motion.img
      src={ASSETS.durag}
      alt=""
      draggable={false}
      className="pointer-events-none absolute z-40 w-[14%]"
      style={{
        // Shadow lives in the same filter as the tint (inline filter would
        // otherwise override Tailwind's drop-shadow class).
        filter: `hue-rotate(${hue}deg) drop-shadow(0 6px 12px rgba(59,33,54,0.5))`,
      }}
      initial={{
        left: `${rect.x + rect.w / 2 - 7}%`,
        top: `${rect.y + rect.h / 2 - 9}%`,
        scale: 0.7,
        rotate: spotRotation(spot.id),
        opacity: 1,
      }}
      animate={{
        left: '4%',
        top: '68%',
        scale: [1.5, 1.5, 0.9],
        rotate: -8,
      }}
      transition={{ duration: 0.9, times: [0, 0.35, 1], ease: 'easeInOut' }}
      onAnimationComplete={onDone}
    />
  )
}

/** Right-edge tray: the FIND objective, hint button and zoom controls. */
function FindTray({
  won,
  tint,
  hintUsed,
  onHint,
  onZoomIn,
  onZoomOut,
  onZoomReset,
}: {
  won: boolean
  tint: SceneDef['duragTint']
  hintUsed: boolean
  onHint: () => void
  onZoomIn: () => void
  onZoomOut: () => void
  onZoomReset: () => void
}) {
  const btn =
    'flex size-9 items-center justify-center rounded-full border-2 border-white bg-paper text-ink shadow-[0_3px_0_0_rgba(59,33,54,0.2)] transition-all hover:bg-paper-2 active:translate-y-[2px] active:shadow-none disabled:opacity-40 disabled:pointer-events-none cursor-pointer'

  return (
    <div className="absolute right-2 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-2">
      {/* Objective badge */}
      <div className="flex flex-col items-center rounded-2xl border-2 border-white bg-paper px-1.5 py-1.5 shadow-lg">
        <span className="font-display text-[9px] leading-none text-ink-soft">FIND</span>
        <div className="relative mt-1">
          {/* Thumbnail wears the same per-scene tint as the hidden durag,
              so players know exactly which color to hunt for. */}
          <motion.img
            src={ASSETS.durag}
            alt={`Find the ${tint.name} durag`}
            draggable={false}
            className="size-9 sm:size-11"
            style={{ filter: `hue-rotate(${tint.hue}deg)` }}
            animate={won ? { scale: 1 } : { scale: [1, 1.12, 1] }}
            transition={won ? {} : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          {won && (
            <motion.span
              className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-leaf font-display text-xs text-white shadow"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              ✓
            </motion.span>
          )}
        </div>
        {/* Which color this scene's durag is wearing */}
        <span
          className="mt-1 max-w-14 text-center font-display text-[8px] leading-tight"
          style={{ color: tint.swatch }}
        >
          {tint.name}
        </span>
      </div>

      {/* Hint (1 per scene, disables the combo for this scene) */}
      <button
        type="button"
        className={btn}
        onClick={onHint}
        disabled={hintUsed || won}
        aria-label="Use hint"
        title={hintUsed ? 'Hint used' : 'Hint (disables combo this scene)'}
      >
        <Lightbulb className="size-4" />
      </button>

      {/* Zoom controls */}
      <button type="button" className={btn} onClick={onZoomIn} aria-label="Zoom in">
        <ZoomIn className="size-4" />
      </button>
      <button type="button" className={btn} onClick={onZoomOut} aria-label="Zoom out">
        <ZoomOut className="size-4" />
      </button>
      <button type="button" className={btn} onClick={onZoomReset} aria-label="Reset zoom">
        <RotateCcw className="size-4" />
      </button>
    </div>
  )
}

/* ---------------------------------------------------------------------- */

/** Burst confetti from the stage's center-bottom. */
function fireConfetti(stage: HTMLElement | null) {
  const rect = stage?.getBoundingClientRect()
  const origin = rect
    ? {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height * 0.75) / window.innerHeight,
      }
    : { x: 0.5, y: 0.7 }

  confetti({
    particleCount: 120,
    spread: 85,
    startVelocity: 42,
    origin,
    colors: ['#ff8a3d', '#ff5d8f', '#16b8a0', '#ffc93c', '#8b5cf6'],
  })
  setTimeout(() => {
    confetti({ particleCount: 60, spread: 120, startVelocity: 28, origin, scalar: 0.8 })
  }, 250)
}
