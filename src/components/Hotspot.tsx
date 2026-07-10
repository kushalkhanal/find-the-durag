import { motion } from 'framer-motion'
import type { HotspotDef } from '@/game/types'

/* ============================================================================
   HOTSPOT — an INVISIBLE tap region aligned over an object painted in the
   background art (rects defined in src/config/scenes.ts). The player
   searches the artwork by eye, like a classic hidden-object game.

   States:
   - idle:     invisible; soft white glow outline on hover/focus (desktop)
   - revealed: already clicked (a miss) — stamped X + brief shake
   ============================================================================ */

type Props = {
  hotspot: HotspotDef
  revealed: boolean
  disabled: boolean
  onClick: (hotspot: HotspotDef) => void
}

export function Hotspot({ hotspot, revealed, disabled, onClick }: Props) {
  const { rect } = hotspot

  return (
    <motion.button
      type="button"
      aria-label={hotspot.label}
      disabled={revealed || disabled}
      onClick={() => onClick(hotspot)}
      className="group absolute z-20 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/90"
      style={{
        left: `${rect.x}%`,
        top: `${rect.y}%`,
        width: `${rect.w}%`,
        height: `${rect.h}%`,
      }}
      // Quick shake the moment a miss lands
      animate={revealed ? { x: [0, -4, 4, -2, 2, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hover/focus glow — a desktop nicety, invisible otherwise */}
      {!revealed && (
        <span
          className={[
            'pointer-events-none absolute inset-0 rounded-2xl',
            'opacity-0 transition-opacity duration-150 group-hover:opacity-100',
            'shadow-[inset_0_0_0_3px_rgba(255,255,255,0.85),0_0_18px_rgba(255,255,255,0.55)]',
          ].join(' ')}
        />
      )}
      {/* Hover label chip — hidden on touch devices (no hover) */}
      {!revealed && (
        <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-paper-2 bg-paper px-2.5 py-0.5 font-display text-xs text-ink opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 sm:block">
          {hotspot.label}
        </span>
      )}
      {/* "Searched" X stamp on revealed spots */}
      {revealed && (
        <motion.span
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          initial={{ scale: 2.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        >
          <span className="rounded-full border-[3px] border-white bg-pink px-2 py-0.5 font-display text-lg leading-none text-white shadow-lg">
            ✕
          </span>
        </motion.span>
      )}
    </motion.button>
  )
}
