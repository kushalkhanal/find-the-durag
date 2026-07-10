# Find the Durag

A browser-based hidden-object game. A bald hero has lost his durag — search
5 illustrated scenes by eye and tap where it's hiding. The durag is rendered
small and camouflaged at a random spot each playthrough (real spot-it
gameplay, not guessing). Tapping other objects reveals jokes; finding the
durag flies it onto the character with a celebration. Scenes are zoomable
(pinch on mobile, wheel/drag on desktop) with a 1-per-scene hint that
disables the combo for that scene.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (static, deploy anywhere)
```

## Stack

Vite + React + TypeScript + Tailwind CSS v4 + Radix (shadcn/ui-style
components) + Framer Motion + canvas-confetti.

## Swapping in your own assets (the whole point)

Everything visual and audible is driven by three config files — you should
never need to touch a component to reskin the game:

| File | What lives there |
| --- | --- |
| `src/config/assets.ts` | **Every image**: character (bald + with-durag), the durag, 10 scene backgrounds, hotspot object art, gag/joke images. Current art is AI-generated placeholder art in `public/images/` — overwrite any file (same name) or point the entry at a new path. Small stickers use shared 4x3 sprite sheets via `cell(sheet, col, row)`; replace any single sticker by swapping its entry for a plain path string. |
| `src/config/sounds.ts` | **Every sound**. The two main slots are clearly marked: `SOUNDS.win` (plays when the durag is found — set `file: '/audio/found.mp3'`) and `MUSIC` (one background track looped through the whole game — set `file: '/audio/music.mp3'`). Other SFX (`click`, `miss`, `combo`, `hint`, ...) and optional per-scene ambient slots follow the same one-line file swap. |
| `src/config/scenes.ts` | The 5 scenes: names, taglines, accent colors, lighting overlays, and each scene's hotspots (percentage-based rects + gag captions). Hotspots are INVISIBLE tap regions aligned over objects painted in the background art — if you swap backgrounds, re-align the rects. Percentages map 1:1 onto the 3:2 stage/art. |

Steps:

1. Drop files into `public/images/...` and `public/audio/...`.
2. Point the config entries at them (e.g. `'/images/character-base.png'`).
3. For hotspots, tweak the `x/y/w/h` percentages in `scenes.ts` so the click
   regions sit over the drawn objects in your backgrounds. Percentages are
   relative to the 3:2 game stage (same ratio as the art), so they hold
   across screen sizes and zoom levels.

**Your character photo**: overwrite `public/images/character-base.png` with
your bald photo and `public/images/character-durag.png` with the edited
durag version. Use square, face-centered crops — the game masks them into a
circular mascot badge with a white ring (bottom-left of every scene).

## Key modules

- `src/audio/AudioManager.ts` — `playSound(key)`, `playAmbient(sceneId)`,
  `stopAmbient()`, `setMuted()`. Plays real files when configured, oscillator
  placeholder tones otherwise.
- `src/game/useGameState.ts` — one reducer for the full game flow, combo
  logic (win in ≤3 clicks extends the streak; slow wins and skips reset it),
  and per-scene results feeding the summary screen.
- `src/components/GameScreen.tsx` — the 3:2 stage: zoom/pan layer
  (background art, camouflaged durag, invisible hotspots, hint pulse,
  sparkles) plus fixed overlays (character badge, FIND tray, joke/win
  reveals, CRT scanline overlay).
- `src/components/CrtOverlay.tsx` + `.crt-*` styles in `src/index.css` —
  remove these to drop the arcade-cabinet effect.

## Restyling

Design tokens (palette, fonts) are in the `@theme` block at the top of
`src/index.css`. Display font is Lilita One, body is Nunito (loaded in
`index.html`).
"# find-the-durag" 
