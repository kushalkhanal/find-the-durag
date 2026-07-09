import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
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
   GAME SCREEN — the playable stage for one scene.
   Layers (bottom to top):
     1. background image  (ASSETS.scenes[id].background, object-cover)
     2. mood overlay      (per-scene lighting gradient from scenes.ts)
     3. character         (consistent across scenes)
     4. hotspots          (%-positioned overlay regions)
     5. joke reveal / win banner
     6. CRT scanline + vignette overlay

   The stage keeps a 4:3 aspect ratio so %-based hotspot rects always line
   up with the background art regardless of viewport size.
   ============================================================================ */

/** How long a miss gag stays on screen (ms). */
const GAG_DURATION = 1600

type Props = {
  scene: SceneDef
  state: GameState
  onMiss: (hotspotId: string) => void
  onWin: () => void
  onNext: () => void
}

export function GameScreen({ scene, state, onMiss, onWin, onNext }: Props) {
  const [activeGag, setActiveGag] = useState<HotspotDef | null>(null)
  const gagTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const won = state.phase === 'won'
  const lastResult = state.results[state.results.length - 1]

  // Clear any lingering gag popup when the scene changes.
  useEffect(() => {
    setActiveGag(null)
    return () => {
      if (gagTimer.current) clearTimeout(gagTimer.current)
    }
  }, [scene.id])

  function handleHotspotClick(hotspot: HotspotDef) {
    if (state.phase !== 'playing') return
    audio.playSound('click')

    if (hotspot.id === state.duragSpotId) {
      // WIN — quick wins (<=3 clicks incl. this one) get confetti + combo.
      const clicks = state.clicksThisScene + 1
      audio.playSound('win')
      if (clicks <= 3) {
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

  return (
    <div
      ref={stageRef}
      className="relative w-full overflow-hidden rounded-3xl border-[6px] border-white bg-paper shadow-[0_14px_36px_rgba(59,33,54,0.3)]"
      style={{ aspectRatio: '4 / 3' }}
    >
      {/* 1. Scene background (PLACEHOLDER photo — swap in config/assets.ts) */}
      <img
        src={ASSETS.scenes[scene.id].background}
        alt={`${scene.name} background`}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* 2. Per-scene lighting mood */}
      <div className="absolute inset-0" style={{ background: scene.moodOverlay }} />

      {/* 3. The character (consistent base across all scenes) */}
      <Character hasDurag={won} />

      {/* 4. Hotspots */}
      {scene.hotspots.map((h) => (
        <Hotspot
          key={h.id}
          hotspot={h}
          revealed={state.revealedIds.includes(h.id)}
          disabled={state.phase !== 'playing'}
          onClick={handleHotspotClick}
        />
      ))}

      {/* 5. Feedback layers */}
      <JokeReveal hotspot={activeGag} />
      <WinBanner
        show={won}
        sceneIndex={state.sceneIndex}
        clicks={lastResult?.clicks ?? 0}
        combo={state.combo}
        quickWin={lastResult?.quickWin ?? false}
        onNext={onNext}
      />

      {/* 6. CRT cabinet feel */}
      <CrtOverlay />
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
    colors: ['#ff8a3d', '#ff5d8f', '#2ee6c8', '#ffd166', '#8b5cf6'],
  })
  // Second, softer burst for extra celebration
  setTimeout(() => {
    confetti({ particleCount: 60, spread: 120, startVelocity: 28, origin, scalar: 0.8 })
  }, 250)
}
