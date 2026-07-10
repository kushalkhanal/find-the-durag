import { motion, AnimatePresence } from 'framer-motion'
import { ASSETS } from '@/config/assets'

/* ============================================================================
   CHARACTER — circular mascot badge, bottom-left of the stage (same spot
   in every scene, like the octopus mascot in classic hidden-object games).

   Built for a real PHOTO: the image is masked into a circle with a thick
   white sticker ring, so a square head-and-shoulders crop works perfectly.
   Swap files in ASSETS.character:
     base      -> your bald photo
     withDurag -> the same photo edited with the durag on

   On a win: badge does a happy bounce, the durag sticker drops onto the
   top of the badge, and the photo swaps to the withDurag version.
   ============================================================================ */

type Props = {
  /** true once the durag has been found this scene */
  hasDurag: boolean
  /** Hue-rotate (deg) matching the scene's durag color, so the sticker
      that lands on the badge is the same durag the player just found. */
  duragHue?: number
}

export function Character({ hasDurag, duragHue = 0 }: Props) {
  return (
    <motion.div
      className="pointer-events-none absolute bottom-[3%] left-[2.5%] z-10 w-[18%] max-w-36"
      animate={
        hasDurag
          ? { y: [0, -24, 0, -10, 0], rotate: [0, -6, 0, 6, 0] }
          : { y: [0, -4, 0] }
      }
      transition={
        hasDurag
          ? { duration: 0.9, ease: 'easeOut' }
          : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <div className="relative aspect-square">
        {/* Photo badge */}
        <img
          src={hasDurag ? ASSETS.character.withDurag : ASSETS.character.base}
          alt={hasDurag ? 'Character wearing his durag' : 'Bald character missing his durag'}
          draggable={false}
          className="h-full w-full rounded-full border-4 border-white object-cover shadow-[0_6px_16px_rgba(59,33,54,0.35)]"
        />
        {/* Speech bubble while searching */}
        {!hasDurag && (
          <span className="absolute -right-2 -top-3 rounded-full border-2 border-paper-2 bg-paper px-2 py-0.5 font-display text-[10px] text-ink shadow-md sm:text-xs">
            my durag?!
          </span>
        )}
        {/* Durag sticker settles onto the badge (the flight from its hiding
            spot to here is animated by GameScreen's FlyingDurag) */}
        <AnimatePresence>
          {hasDurag && (
            <motion.img
              key="durag"
              src={ASSETS.durag}
              alt=""
              draggable={false}
              className="absolute -top-[22%] left-1/2 w-[62%]"
              style={{ filter: `hue-rotate(${duragHue}deg) drop-shadow(0 4px 6px rgba(59,33,54,0.35))` }}
              initial={{ opacity: 0, x: '-50%', scale: 2 }}
              animate={{ opacity: 1, x: '-50%', scale: 1, rotate: -8 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 16 }}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
