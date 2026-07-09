import { motion } from 'framer-motion'
import { Flame, MousePointerClick, SkipForward, Timer, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { TOTAL_SCENES } from '@/config/scenes'
import { formatTime } from '@/lib/utils'

/* ============================================================================
   HUD — scene progress, click count, run timer, combo streak, mute, skip.
   White rounded pill chips (like the reference games' top bars).
   Mobile-first: single compact bar that wraps; chips grow on sm+ screens.
   ============================================================================ */

type Props = {
  sceneIndex: number
  sceneName: string
  accent: string
  clicks: number
  elapsedMs: number
  combo: number
  muted: boolean
  onToggleMute: () => void
  onSkip: () => void
  skipDisabled: boolean
}

function Chip({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div
      title={title}
      className="flex items-center gap-1.5 rounded-full border-2 border-white bg-paper px-2.5 py-1.5 shadow-[0_3px_0_0_rgba(59,33,54,0.15)] sm:px-3"
    >
      {children}
    </div>
  )
}

export function HUD({
  sceneIndex,
  sceneName,
  accent,
  clicks,
  elapsedMs,
  combo,
  muted,
  onToggleMute,
  onSkip,
  skipDisabled,
}: Props) {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-2 px-1 py-2">
      {/* Scene progress */}
      <Chip title="Current scene">
        <span
          className="inline-block size-2.5 rounded-full"
          style={{ backgroundColor: accent }}
        />
        <span className="font-display text-sm text-ink sm:text-base">
          {sceneIndex + 1}/{TOTAL_SCENES}
        </span>
        <span className="hidden max-w-32 truncate text-xs font-bold text-ink-soft sm:inline">
          {sceneName}
        </span>
      </Chip>

      <div className="flex items-center gap-2">
        {/* Clicks */}
        <Chip title="Clicks this scene">
          <MousePointerClick className="size-4 text-sunset" />
          <span className="font-display text-sm text-ink sm:text-base">{clicks}</span>
        </Chip>

        {/* Timer */}
        <Chip title="Total time">
          <Timer className="size-4 text-teal" />
          <span className="font-display text-sm tabular-nums text-ink sm:text-base">
            {formatTime(elapsedMs)}
          </span>
        </Chip>

        {/* Combo — pulses when active */}
        <motion.div
          animate={combo > 0 ? { scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 0.35 }}
          key={combo}
        >
          <Chip title="Combo streak (win in 3 clicks or fewer to extend)">
            <Flame className={`size-4 ${combo > 0 ? 'text-pink' : 'text-ink-soft/40'}`} />
            <span
              className={`font-display text-sm sm:text-base ${combo > 0 ? 'text-pink' : 'text-ink-soft/40'}`}
            >
              x{combo}
            </span>
          </Chip>
        </motion.div>
      </div>

      <div className="flex items-center gap-2">
        {/* Mute toggle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>{muted ? 'Unmute' : 'Mute'}</TooltipContent>
        </Tooltip>

        {/* Skip scene (resets combo) */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={onSkip}
              disabled={skipDisabled}
              aria-label="Skip scene"
            >
              <SkipForward className="size-4" />
              <span className="hidden sm:inline">Skip</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Skip scene (resets combo)</TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
