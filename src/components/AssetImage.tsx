import type { ImageRef } from '@/config/assets'

/* ============================================================================
   ASSET IMAGE — renders any ImageRef from the asset config.
   - string           -> plain <img src>
   - SpriteRef        -> one cell of a sprite sheet, via CSS background
                         (lets many small stickers share one generated image)

   Swapping a sprite cell for a standalone file later is just changing the
   config entry from cell(...) to '/images/objects/foo.png' — this
   component handles both.
   ============================================================================ */

type Props = {
  image: ImageRef
  alt: string
  className?: string
}

export function AssetImage({ image, alt, className }: Props) {
  if (typeof image === 'string') {
    return <img src={image} alt={alt} draggable={false} className={className} />
  }

  const { sheet, cols, rows, col, row } = image
  return (
    <div
      role="img"
      aria-label={alt}
      className={className}
      style={{
        backgroundImage: `url(${sheet})`,
        backgroundSize: `${cols * 100}% ${rows * 100}%`,
        backgroundPosition: `${cols > 1 ? (col / (cols - 1)) * 100 : 0}% ${rows > 1 ? (row / (rows - 1)) * 100 : 0}%`,
        backgroundRepeat: 'no-repeat',
      }}
    />
  )
}
