import { motion, AnimatePresence } from 'framer-motion'
import { AssetImage } from '@/components/AssetImage'
import { ASSETS } from '@/config/assets'
import type { HotspotDef } from '@/game/types'

/* ============================================================================
   JOKE REVEAL — the "miss" popup.
   White sticker card with the gag image + caption, pops near the top of
   the stage, then auto-dismisses (parent controls lifetime).
   ============================================================================ */

type Props = {
  /** The missed hotspot to show a gag for, or null when hidden. */
  hotspot: HotspotDef | null
}

export function JokeReveal({ hotspot }: Props) {
  return (
    <AnimatePresence>
      {hotspot && (
        <motion.div
          key={hotspot.id}
          className="pointer-events-none absolute inset-x-0 top-[6%] z-30 flex justify-center px-4"
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -16 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
        >
          <div className="flex max-w-xs items-center gap-3 rounded-3xl border-4 border-pink/60 bg-paper p-3 shadow-2xl sm:max-w-sm">
            <AssetImage
              image={ASSETS.gags[hotspot.gag.image]}
              alt=""
              className="size-16 shrink-0 rounded-2xl border-2 border-white bg-paper shadow sm:size-20"
            />
            <div>
              <p className="font-display text-sm text-pink sm:text-base">Nope!</p>
              <p className="text-xs font-bold leading-snug text-ink sm:text-sm">
                {hotspot.gag.caption}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
