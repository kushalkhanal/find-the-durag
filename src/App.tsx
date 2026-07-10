import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { audio } from '@/audio/AudioManager'
import { GameScreen } from '@/components/GameScreen'
import { HUD } from '@/components/HUD'
import { SceneIntro } from '@/components/SceneIntro'
import { SummaryScreen } from '@/components/SummaryScreen'
import { TitleScreen } from '@/components/TitleScreen'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useGameState } from '@/game/useGameState'

/* ============================================================================
   APP — top-level game flow.
   title -> [scene-intro -> playing -> won] x10 -> summary
   Owns: mute state, the running HUD timer, and ambient music switching.
   ============================================================================ */

export default function App() {
  const { state, dispatch, scene } = useGameState()
  const [muted, setMuted] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  // Tick the HUD timer 4x/sec while a scene is live.
  useEffect(() => {
    if (state.phase !== 'playing') return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [state.phase])

  // Background MUSIC: one looping track from game start until the summary.
  // (Swap the file in src/config/sounds.ts -> MUSIC.)
  useEffect(() => {
    if (state.phase === 'title' || state.phase === 'summary') {
      audio.stopMusic()
    } else {
      audio.playMusic()
    }
  }, [state.phase])

  function toggleMute() {
    const next = !muted
    setMuted(next)
    audio.setMuted(next)
    if (!next && state.phase !== 'title' && state.phase !== 'summary') {
      audio.playMusic()
    }
  }

  // Total elapsed = finished scenes + live time in the current scene.
  const finishedMs = state.results.reduce((n, r) => n + r.timeMs, 0)
  const liveMs = state.phase === 'playing' ? Math.max(0, now - state.sceneStartedAt) : 0
  const elapsedMs = finishedMs + liveMs

  return (
    <TooltipProvider delayDuration={300}>
      <div className="min-h-dvh">
        <AnimatePresence mode="wait">
          {state.phase === 'title' && (
            <TitleScreen
              key="title"
              onStart={() => {
                audio.playSound('click') // also unlocks the AudioContext
                dispatch({ type: 'START_GAME' })
              }}
            />
          )}

          {state.phase === 'scene-intro' && (
            <SceneIntro
              key={`intro-${scene.id}`}
              scene={scene}
              sceneIndex={state.sceneIndex}
              onBegin={() => {
                audio.playSound('transition')
                dispatch({ type: 'BEGIN_SCENE', now: Date.now() })
              }}
            />
          )}

          {(state.phase === 'playing' || state.phase === 'won') && (
            <div
              key={`play-${scene.id}`}
              className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col justify-center px-2 pb-4 sm:px-4"
            >
              <HUD
                sceneIndex={state.sceneIndex}
                sceneName={scene.name}
                accent={scene.accent}
                clicks={state.clicksThisScene + (state.phase === 'won' ? 1 : 0)}
                elapsedMs={elapsedMs}
                combo={state.combo}
                muted={muted}
                onToggleMute={toggleMute}
                onSkip={() => {
                  audio.playSound('skip')
                  dispatch({ type: 'SKIP_SCENE', now: Date.now() })
                }}
                skipDisabled={state.phase !== 'playing'}
              />
              <GameScreen
                scene={scene}
                state={state}
                onMiss={(hotspotId) => dispatch({ type: 'MISS', hotspotId })}
                onHint={() => dispatch({ type: 'USE_HINT' })}
                onWin={() => dispatch({ type: 'WIN', now: Date.now() })}
                onNext={() => {
                  audio.playSound('transition')
                  dispatch({ type: 'ADVANCE', now: Date.now() })
                }}
              />
            </div>
          )}

          {state.phase === 'summary' && (
            <SummaryScreen
              key="summary"
              results={state.results}
              bestCombo={state.bestCombo}
              onRestart={() => dispatch({ type: 'RESTART' })}
            />
          )}
        </AnimatePresence>
      </div>
    </TooltipProvider>
  )
}
