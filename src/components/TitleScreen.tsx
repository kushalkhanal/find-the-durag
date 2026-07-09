import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ASSETS } from '@/config/assets'
import { TOTAL_SCENES } from '@/config/scenes'

/* ============================================================================
   TITLE SCREEN — start card. Also serves as the required "user gesture"
   that unlocks the Web Audio context on mobile browsers.
   ============================================================================ */

export function TitleScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-10 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.img
        src={ASSETS.character.base}
        alt="A bald character missing his durag"
        className="size-36 rounded-full border-[6px] border-white object-cover shadow-2xl sm:size-44"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div>
        <motion.h1
          className="font-display text-5xl leading-tight text-sunset drop-shadow-[0_4px_0_rgba(255,255,255,0.9)] sm:text-7xl"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
        >
          FIND THE
          <span className="block text-durag">DURAG</span>
        </motion.h1>
        <p className="mx-auto mt-3 max-w-sm text-sm font-bold text-ink-soft sm:text-base">
          His durag is missing and it could be hiding in ANYTHING. Search {TOTAL_SCENES} scenes.
          Find it fast to build your combo.
        </p>
      </div>

      <Button size="lg" onClick={onStart} className="animate-wiggle">
        <Play className="size-5" />
        Start Searching
      </Button>

      <p className="text-xs text-ink-soft/70">
        Tip: solve a scene in 3 clicks or fewer to keep your combo streak alive.
      </p>
    </motion.div>
  )
}
