# 10 - Branding stills (profile picture + green-screen reference)

Temporary Remotion Still compositions in `code/src/branding/` render the host `dandy` alone (no set, no fog, no post chain, no floor shadow,
unlit cut-out materials, transparent canvas) on a plain CSS background.

| Command (run inside `code/`) | Output |
|---|---|
| `npm run brand` | both files below |
| `npm run brand:pfp` | `exports/pfp.png` - 1080x1080, warm radial gradient, chest-up, wave at chest level |
| `npm run brand:green` | `exports/greenscreen_fullbody.png` - 1080x1920, pure `#00FF00`, full body |

Needs `npm install` first. The first render downloads Chromium and is slow; a still can take 30-60 s on a laptop (timeout is set to 300 s).
No environment variables are needed (works in Windows cmd).

## Why not Root.tsx / Video.tsx / stills.mjs
- `src/Root.tsx` only registers the story compositions (`Video`, `Preview`) which need a `VIDEO` story folder.
- `engine/render/Video.tsx` adds the set, fog, EffectComposer (ink / AO / bloom / grade), captions and audio - wrong for a clean cut-out.
- `engine/tools/stills.mjs` renders frames of a story with a hard-coded Linux Chrome path; use `npx remotion still` on Windows.

## Tuning (src/branding/Branding.tsx -> BRAND)
`pxPerM` = zoom (pixels per metre at the character), `cx` / `cy` = world point at the image centre (metres; `cy` above the ground).
Pfp: bigger `pxPerM` = tighter crop; raise `cy` to move him down in the frame. Green: `pxPerM 1000` leaves ~245 px above the hat and ~218 px under the shoes.
`WAVE_FRAME` (5) sets the elbow swing phase of the wave; try 0-12 for a different hand height. The pfp background is the CSS string in `BRAND.pfp.bg`.

## Circular-avatar rule
YouTube / TikTok crop to the inscribed circle (radius 540 px). Keep hat, face and hand inside ~90 % of that radius (486 px from the centre).
