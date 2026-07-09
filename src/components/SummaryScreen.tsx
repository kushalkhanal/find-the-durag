import { useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Check, Copy, RotateCcw, Trophy } from 'lucide-react'
import { audio } from '@/audio/AudioManager'
import { Button } from '@/components/ui/button'
import { ASSETS } from '@/config/assets'
import { TOTAL_SCENES } from '@/config/scenes'
import { summarize } from '@/game/useGameState'
import type { SceneResult } from '@/game/types'
import { formatTime } from '@/lib/utils'

/* ============================================================================
   SUMMARY SCREEN — after scene 10.
   Shows totals, best scene, best combo, per-scene breakdown, and a
   "copy result" button that writes a shareable text block to clipboard.
   ============================================================================ */

type Props = {
  results: SceneResult[]
  bestCombo: number
  onRestart: () => void
}

export function SummaryScreen({ results, bestCombo, onRestart }: Props) {
  const [copied, setCopied] = useState(false)
  const { totalClicks, totalTimeMs, best, solvedCount } = summarize(results)

  async function copyResult() {
    // Shareable, emoji-per-scene summary (like Wordle share text).
    const rows = results
      .map((r, i) => `${i + 1}. ${r.skipped ? '⏭️ skipped' : `${r.quickWin ? '⚡' : '🔎'} ${r.clicks} clicks`}`)
      .join('\n')
    const text = [
      `🧢 FIND THE DURAG — ${solvedCount}/${TOTAL_SCENES} found`,
      `⏱️ ${formatTime(totalTimeMs)}  🖱️ ${totalClicks} clicks  🔥 best combo x${bestCombo}`,
      rows,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable (e.g. insecure context) — no-op.
    }
  }

  return (
    <motion.div
      className="mx-auto flex min-h-dvh w-full max-w-lg flex-col items-center gap-5 px-4 py-10"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      onAnimationComplete={() => {
        audio.playSound('fanfare')
        confetti({ particleCount: 160, spread: 100, origin: { y: 0.35 } })
      }}
    >
      <img
        src={ASSETS.character.withDurag}
        alt="Character happily wearing his durag"
        className="size-32 rounded-full border-[6px] border-white object-cover shadow-2xl"
      />
      <h2 className="text-center font-display text-4xl text-sunset drop-shadow-[0_3px_0_rgba(255,255,255,0.9)] sm:text-5xl">
        DURAG SECURED
      </h2>

      {/* Headline stats */}
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Total time" value={formatTime(totalTimeMs)} />
        <Stat label="Total clicks" value={String(totalClicks)} />
        <Stat label="Best combo" value={`x${bestCombo}`} />
        <Stat
          label="Best scene"
          value={best ? `${best.sceneName}` : '—'}
          sub={best ? `${best.clicks} clicks` : undefined}
        />
      </div>

      {/* Per-scene breakdown */}
      <div className="w-full rounded-3xl border-2 border-white bg-paper p-3 shadow-lg">
        <p className="mb-2 flex items-center gap-1.5 px-1 font-display text-sm text-ink-soft">
          <Trophy className="size-4 text-gold" /> Scene breakdown
        </p>
        <ul className="space-y-1">
          {results.map((r, i) => (
            <li
              key={`${r.sceneId}-${i}`}
              className="flex items-center justify-between rounded-xl px-2 py-1 text-sm font-bold odd:bg-paper-2/60"
            >
              <span className="text-ink">
                {i + 1}. {r.sceneName}
              </span>
              <span className={r.skipped ? 'text-ink-soft/60' : r.quickWin ? 'text-teal' : 'text-ink-soft'}>
                {r.skipped ? 'Skipped' : `${r.clicks} clicks · ${formatTime(r.timeMs)}`}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        <Button variant="win" size="lg" onClick={copyResult} className="flex-1 sm:flex-none">
          {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
          {copied ? 'Copied!' : 'Copy Result'}
        </Button>
        <Button variant="secondary" size="lg" onClick={onRestart} className="flex-1 sm:flex-none">
          <RotateCcw className="size-5" />
          Play Again
        </Button>
      </div>
    </motion.div>
  )
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-2xl border-2 border-white bg-paper px-2 py-3 text-center shadow-[0_4px_0_0_rgba(59,33,54,0.15)]">
      <span className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">{label}</span>
      <span className="font-display text-lg leading-tight text-ink">{value}</span>
      {sub && <span className="text-xs font-bold text-ink-soft">{sub}</span>}
    </div>
  )
}
