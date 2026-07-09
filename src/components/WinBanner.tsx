import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Flame } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TOTAL_SCENES } from '@/config/scenes'

/* ============================================================================
   WIN BANNER — the green "FOUND!" ribbon moment (styled after the
   "FIND ME: LOST OBJECTS" banner in the reference art).
   Confetti is fired separately by GameScreen when the win was quick.
   ============================================================================ */

type Props = {
  show: boolean
  sceneIndex: number
  clicks: number
  combo: number
  quickWin: boolean
  onNext: () => void
}

export function WinBanner({ show, sceneIndex, clicks, combo, quickWin, onNext }: Props) {
  const isLast = sceneIndex + 1 >= TOTAL_SCENES
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-x-0 bottom-0 z-30 flex justify-center p-4 sm:p-6"
          initial={{ y: 160, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 160, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        >
          <div className="pointer-events-auto flex w-full max-w-md flex-col items-center gap-3 rounded-3xl border-4 border-white bg-leaf p-5 text-center shadow-[0_10px_30px_rgba(59,33,54,0.35)]">
            <motion.p
              className="font-display text-3xl text-white drop-shadow-[0_3px_0_var(--color-leaf-deep)] sm:text-4xl"
              initial={{ scale: 0.4 }}
              animate={{ scale: [0.4, 1.2, 1] }}
              transition={{ duration: 0.45, times: [0, 0.7, 1] }}
            >
              DURAG FOUND!
            </motion.p>
            <p className="text-sm font-bold text-white/95">
              Solved in <span className="text-gold">{clicks}</span> click{clicks === 1 ? '' : 's'}
              {quickWin && ' — lightning fast!'}
            </p>
            {quickWin && combo > 1 && (
              <p className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 font-display text-lg text-white">
                <Flame className="size-5 text-gold" /> COMBO x{combo}
              </p>
            )}
            <Button
              variant="secondary"
              size="lg"
              onClick={onNext}
              className="mt-1 w-full sm:w-auto"
            >
              {isLast ? 'See Results' : 'Next Scene'}
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
