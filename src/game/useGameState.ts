import { useReducer } from 'react'
import { SCENES, TOTAL_SCENES } from '@/config/scenes'
import type { GamePhase, SceneResult } from '@/game/types'

/* ============================================================================
   GAME STATE — one reducer drives the whole game flow.
   ----------------------------------------------------------------------------
   Flow:  title -> [scene-intro -> playing -> won] x10 -> summary

   Combo rule: winning a scene in <= 3 clicks extends the streak.
   A slow win (4+ clicks) or a skip resets the streak to 0.
   ============================================================================ */

export type GameState = {
  phase: GamePhase
  sceneIndex: number
  /** Hotspot id hiding the durag this scene — randomized per playthrough. */
  duragSpotId: string | null
  /** Hotspot ids already clicked (missed) this scene. */
  revealedIds: string[]
  clicksThisScene: number
  /** Whether the one-per-scene hint was spent (disqualifies the quick-win). */
  hintUsed: boolean
  /** Epoch ms when the current scene became playable. */
  sceneStartedAt: number
  /** Epoch ms when the run started (scene 1 playable). */
  runStartedAt: number
  combo: number
  bestCombo: number
  results: SceneResult[]
}

type Action =
  | { type: 'START_GAME' }
  | { type: 'BEGIN_SCENE'; now: number } // intro card dismissed -> playing
  | { type: 'MISS'; hotspotId: string }
  | { type: 'USE_HINT' }
  | { type: 'WIN'; now: number }
  | { type: 'ADVANCE'; now: number } // after win banner -> next intro or summary
  | { type: 'SKIP_SCENE'; now: number }
  | { type: 'RESTART' }

const initialState: GameState = {
  phase: 'title',
  sceneIndex: 0,
  duragSpotId: null,
  revealedIds: [],
  clicksThisScene: 0,
  hintUsed: false,
  sceneStartedAt: 0,
  runStartedAt: 0,
  combo: 0,
  bestCombo: 0,
  results: [],
}

/** Pick the durag's hiding spot for a scene — uniformly random each load. */
function rollDuragSpot(sceneIndex: number): string {
  const spots = SCENES[sceneIndex].hotspots
  return spots[Math.floor(Math.random() * spots.length)].id
}

function makeResult(state: GameState, now: number, skipped: boolean): SceneResult {
  const scene = SCENES[state.sceneIndex]
  const clicks = state.clicksThisScene + (skipped ? 0 : 1) // winning click counts
  return {
    sceneId: scene.id,
    sceneName: scene.name,
    clicks,
    timeMs: now - state.sceneStartedAt,
    skipped,
    // Hints disqualify the quick-win (and therefore the combo streak).
    quickWin: !skipped && clicks <= 3 && !state.hintUsed,
  }
}

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START_GAME':
      return { ...initialState, phase: 'scene-intro' }

    case 'BEGIN_SCENE': {
      return {
        ...state,
        phase: 'playing',
        duragSpotId: rollDuragSpot(state.sceneIndex),
        revealedIds: [],
        clicksThisScene: 0,
        hintUsed: false,
        sceneStartedAt: action.now,
        runStartedAt: state.runStartedAt || action.now,
      }
    }

    case 'MISS':
      if (state.phase !== 'playing' || state.revealedIds.includes(action.hotspotId)) return state
      return {
        ...state,
        revealedIds: [...state.revealedIds, action.hotspotId],
        clicksThisScene: state.clicksThisScene + 1,
      }

    case 'USE_HINT':
      if (state.phase !== 'playing' || state.hintUsed) return state
      return { ...state, hintUsed: true }

    case 'WIN': {
      if (state.phase !== 'playing') return state
      const result = makeResult(state, action.now, false)
      const combo = result.quickWin ? state.combo + 1 : 0
      return {
        ...state,
        phase: 'won',
        combo,
        bestCombo: Math.max(state.bestCombo, combo),
        results: [...state.results, result],
      }
    }

    case 'ADVANCE': {
      const next = state.sceneIndex + 1
      if (next >= TOTAL_SCENES) return { ...state, phase: 'summary' }
      return { ...state, phase: 'scene-intro', sceneIndex: next }
    }

    case 'SKIP_SCENE': {
      if (state.phase !== 'playing') return state
      const result = makeResult(state, action.now, true)
      const next = state.sceneIndex + 1
      const base = { ...state, combo: 0, results: [...state.results, result] }
      if (next >= TOTAL_SCENES) return { ...base, phase: 'summary' as const }
      return { ...base, phase: 'scene-intro' as const, sceneIndex: next }
    }

    case 'RESTART':
      return initialState
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(reducer, initialState)
  return { state, dispatch, scene: SCENES[state.sceneIndex] }
}

/* --------------------------- Derived summary --------------------------- */

export function summarize(results: SceneResult[]) {
  const solved = results.filter((r) => !r.skipped)
  const totalClicks = results.reduce((n, r) => n + r.clicks, 0)
  const totalTimeMs = results.reduce((n, r) => n + r.timeMs, 0)
  const best = solved.length
    ? solved.reduce((a, b) => (b.clicks < a.clicks ? b : a))
    : null
  return { totalClicks, totalTimeMs, best, solvedCount: solved.length }
}
