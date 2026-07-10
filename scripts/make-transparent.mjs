/* ============================================================================
   make-transparent.mjs — knock out a near-white background to alpha.
   Usage: node scripts/make-transparent.mjs <input.png> <output.png>

   Flood-fills from the image edges so only the OUTSIDE background becomes
   transparent — white highlights inside the artwork are preserved.
   Re-run this on any sticker asset you generate with a white background.
   ============================================================================ */
import sharp from 'sharp'

const [, , input, output] = process.argv
if (!input || !output) {
  console.error('Usage: node scripts/make-transparent.mjs <input.png> <output.png>')
  process.exit(1)
}

const THRESHOLD = 235 // r,g,b all above this count as "background white"

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const { width, height, channels } = info
const isBg = (i) =>
  data[i] >= THRESHOLD && data[i + 1] >= THRESHOLD && data[i + 2] >= THRESHOLD

// BFS flood fill from all edge pixels.
const visited = new Uint8Array(width * height)
const queue = []
for (let x = 0; x < width; x++) queue.push(x, x + (height - 1) * width)
for (let y = 0; y < height; y++) queue.push(y * width, width - 1 + y * width)

while (queue.length) {
  const p = queue.pop()
  if (visited[p]) continue
  visited[p] = 1
  const i = p * channels
  if (!isBg(i)) continue
  data[i + 3] = 0 // knock out
  const x = p % width
  const y = (p / width) | 0
  if (x > 0) queue.push(p - 1)
  if (x < width - 1) queue.push(p + 1)
  if (y > 0) queue.push(p - width)
  if (y < height - 1) queue.push(p + width)
}

// Soft edge: feather pixels adjacent to transparency that are still light.
await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(output)

console.log(`Wrote ${output} (${width}x${height})`)
