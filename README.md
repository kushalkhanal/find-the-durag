# Find the Durag

A browser-based hidden-object game. A bald cartoon hero has lost his durag —
click around 10 scenes to find where it's hiding. Misses reveal jokes; the
find animates the durag onto his head. Random hiding spot every playthrough.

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
| `src/config/sounds.ts` | **Every sound**: one-shot SFX (`click`, `miss`, `win`, `combo`, `transition`, `skip`, `fanfare`) and 10 per-scene ambient loop slots. Set `file: '/audio/foo.mp3'` on any entry to replace its placeholder beep — one line per sound. |
| `src/config/scenes.ts` | The 10 scenes: names, taglines, accent colors, lighting overlays, and each scene's hotspots (percentage-based rects + gag captions). Nudge rect numbers to align hotspots with your real background art. |

Steps:

1. Drop files into `public/images/...` and `public/audio/...`.
2. Point the config entries at them (e.g. `'/images/character-base.png'`).
3. For hotspots, tweak the `x/y/w/h` percentages in `scenes.ts` so the click
   regions sit over the drawn objects in your backgrounds. Percentages are
   relative to the 4:3 game stage, so they hold across screen sizes.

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
- `src/components/GameScreen.tsx` — the 4:3 stage: background, mood overlay,
  character, hotspot layer, joke/win reveals, CRT scanline overlay.
- `src/components/CrtOverlay.tsx` + `.crt-*` styles in `src/index.css` —
  remove these to drop the arcade-cabinet effect.

## Restyling

Design tokens (palette, fonts) are in the `@theme` block at the top of
`src/index.css`. Display font is Lilita One, body is Nunito (loaded in
`index.html`).
"# find-the-durag" 
