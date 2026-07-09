import { motion } from 'framer-motion'
import { AssetImage } from '@/components/AssetImage'
import { ASSETS } from '@/config/assets'
import type { HotspotDef } from '@/game/types'

/* ============================================================================
   HOTSPOT — one clickable object in a scene.
   Positioned as a %-based overlay region so it scales with the stage and
   stays aligned once real background art replaces the placeholders.

   Rendered as a round white "sticker chip" (like the item badges in casual
   hidden-object games) holding the object illustration. When your final
   background art has the objects painted in, you can make these chips
   transparent regions instead — the click logic doesn't change.

   States:
   - idle:     floats gently, lifts + gold ring on hover/focus
   - revealed: already clicked (a miss) — dimmed, grayscale, X mark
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
      className="group absolute z-20 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/90"
      style={{
        left: `${rect.x}%`,
        top: `${rect.y}%`,
        width: `${rect.w}%`,
        height: `${rect.h}%`,
      }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      whileHover={revealed ? undefined : { scale: 1.1, y: -4, rotate: -3 }}
      whileTap={revealed ? undefined : { scale: 0.88 }}
    >
      <AssetImage
        image={ASSETS.hotspotObjects[hotspot.object]}
        alt={hotspot.label}
        className={[
          'h-full w-full rounded-full border-[3px] border-white bg-paper',
          'shadow-[0_4px_10px_rgba(59,33,54,0.3)] transition-all duration-200',
          revealed
            ? 'opacity-40 saturate-0'
            : 'group-hover:shadow-[0_0_0_4px_var(--color-gold),0_8px_20px_rgba(59,33,54,0.35)]',
        ].join(' ')}
      />
      {/* Hover label chip — hidden on touch devices (no hover) */}
      {!revealed && (
        <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-paper-2 bg-paper px-2.5 py-0.5 font-display text-xs text-ink opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 sm:block">
          {hotspot.label}
        </span>
      )}
      {/* "Searched" X mark on revealed spots */}
      {revealed && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-3xl text-pink drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
          ✕
        </span>
      )}
    </motion.button>
  )
}
