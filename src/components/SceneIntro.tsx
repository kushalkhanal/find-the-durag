import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TOTAL_SCENES } from '@/config/scenes'
import type { SceneDef } from '@/game/types'

/* ============================================================================
   SCENE INTRO — quick name card between scenes ("Scene 3: Backyard BBQ").
   Dismissed by tap, which starts the scene timer.
   ============================================================================ */

type Props = {
  scene: SceneDef
  sceneIndex: number
  onBegin: () => void
}

export function SceneIntro({ scene, sceneIndex, onBegin }: Props) {
  return (
    <motion.div
      className="flex min-h-dvh flex-col items-center justify-center gap-5 px-6 text-center"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
    >
      <p className="font-display text-lg text-ink-soft">
        Scene {sceneIndex + 1} / {TOTAL_SCENES}
      </p>
      <h2
        className="font-display text-5xl drop-shadow-[0_4px_0_rgba(255,255,255,0.9)] sm:text-6xl"
        style={{ color: scene.accent }}
      >
        {scene.name}
      </h2>
      <p className="max-w-xs text-sm font-bold italic text-ink-soft sm:text-base">
        “{scene.tagline}”
      </p>
      <Button size="lg" onClick={onBegin}>
        <Search className="size-5" />
        Start Looking
      </Button>
    </motion.div>
  )
}
