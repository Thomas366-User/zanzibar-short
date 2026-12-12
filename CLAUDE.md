# Channel Production Rules (Weird History Shorts)

## 1. Token, Build & File Discipline (Strict)
- **Always Clone `01_example/`:** Never create video folders from scratch. Always copy `code/src/videos/01_example/` (preserving `ENGINE`, `VERSION`, and `tsconfig.json`) and inspect those 6 small template files (`timeline.ts`, `stage.ts`, `solids.ts`, `takes.ts`, `set.tsx`, `look.ts`) so every import and prop type matches the engine's exact schema.
- **Step-by-Step Build & Typecheck:** Build new episodes in 3 stages—(1) `set.tsx` + `solids.ts`, (2) `stage.ts` + `timeline.ts`, (3) `takes.ts`—running `npx tsc --noEmit` after each stage before moving on.
- **Never Guess APIs:** If a TypeScript error appears, read `code/src/engine/camera/takes_api.ts` or `code/src/engine/core/staging.ts` directly to verify exact function signatures.
- **NEVER read large engine files in full** unless creating a new custom part:
  - Skip full reads on `code/src/engine/chars/charparts.ts`, `code/src/engine/chars_full/charparts.ts`, `code/src/engine/kits/downtown/town.tsx`, and `code/src/engine/kits/grocery/store.tsx`.
- **Reuse existing engine helpers** (`camera.ts`, `takes_api.ts`, `staging.ts`, `draw.ts`, `ink.ts`, `premium.ts`)—never write custom animation math.

## 2. Channel Identity & Fresh Cast (No Recurring Host)
- **Niche:** Non-violent, light-hearted real-world weird history, corporate blunders, and mass consumer panics (global + Philippine/Asian stories).
- **No Recurring Host:** Never reuse the same host across episodes. Cast fresh, era-appropriate characters for every story (e.g., a 1968 Palawan fisherman, a 1700s Prussian king, 1980s soda executives) using `library/characters/characters.json` and `charparts.ts`.
- **Visual Variety:** Vary silhouettes, hats, hairstyles, and outfit color palettes in every video while preserving the kit's clean minimalist face grammar (`references/04_SHAPE_GUIDE.md`).

## 3. Fresh Environments Every Episode (Zero Set Fatigue)
- **Read `library/environments/ENVIRONMENTS.md` and `references/04_SHAPE_GUIDE.md`** before building a set so line weights and warm ink styling match the engine.
- **Environment Detail Density (hard gate, same tier as the anatomy lock):** Before writing a new set, open `code/src/engine/kits/downtown/street.tsx` and `town.tsx` as the density reference — match their layering, not just their file shape. Every new environment MUST include: (1) at least 3 depth layers (near, mid, far) so atmospheric fog and AO have something to separate, (2) at least one shadow-casting prop within the camera's near-sharp DOF zone in every establishing shot, (3) no single flat untextured plane covering more than ~40% of any frame. Premium Lighting (AO, cookie shadows, macro variation) has nothing to act on in a sparse set — a flat box looks flat no matter how good the rig is.
- **Always Generate New Story-Specific Sets:** Do NOT recycle `downtown` or `grocery` repeatedly. Build fresh, bespoke environments tailored to each episode's exact time and place (e.g., 1968 Palawan beach & wooden hut, 1973 TV studio stage, 1996 corporate boardroom, 1830s apothecary shop) in `code/src/engine/kits/<new_set_name>/` or directly in the video's `set.tsx`.
- **Lightweight 3-Layer Architecture:** Keep new sets fast to generate and token-cheap:
  1. Bright, warm sky/wall color or gradient backdrop (`draw.ts` / `ink.ts`)—never pitch-black voids.
  2. 1–2 bold mid-ground architectural or landscape silhouettes with finished roof/window trim and `ink.ts` outlines.
  3. 2–3 distinct era props in `solids.ts`.
- **Lighting & Dynamic Camera:** Always enable **Premium Lighting** (`references/08_PREMIUM_LIGHT.md` / `premium.ts` & `faceLight.ts`) and follow `references/03_CAMERA_GRAMMAR.md` for punch-ins and multi-scene cuts every 3–5 seconds.

## 4. No On-Screen Captions (Custom Post-Production)
- **NEVER render on-screen captions, subtitles, or text overlays** in `Video.tsx` or any video composition.
- Keep dialogue timestamps in `timeline.ts` solely to drive mouth sync, expressions, and camera cuts.
- **Lower-Third Safe Zone:** Frame characters slightly higher in the 9:16 viewport (`check_framing.ts`) so the lower-center stays clear for custom post-production captions.

## 5. Hardware & Security Rules
- **Two separate hardware profiles — do not mix them up:**
  - **Local dev machine (Intel Core i3-2350M, 2 cores, 8GB DDR3 RAM):** For any command run locally (`tsc --noEmit`, `gates.ts`/`check_logic.ts`/`check_framing.ts` checks, contact sheets via `sheet.py`/`stills.mjs`), always use `--concurrency=2` and `--scale=0.3` to `0.5`. This machine is for fast iteration and catching errors only — never attempt a full-length final render here.
  - **CI render (GitHub Actions public-repo runner — 4 vCPU, 16GB RAM):** Use `--concurrency=4` and full `--scale=1.0` only for the final `exports/*.mp4` / `exports/pfp.png` render, triggered via the `workflow_dispatch` GitHub Actions workflow — never on the local machine.
- **No Unapproved New Packages (Anti-Slopsquatting):** Never run `npm install <new-package>`, `pip install <new-package>`, or any first-time install of a tool not already in `package.json`, without explicit user approval. This does NOT apply to `npx` commands that invoke packages already listed in `package.json` (e.g. `npx remotion render`, `npx remotion browser ensure`, `npx tsc --noEmit`) — those are routine, pre-approved, and must never be blocked or require re-approval.

## 6. Mandatory Visual, Shadow & Camera QA Gate
- **Read `references/06_CHECKS.md` and `references/03_CAMERA_GRAMMAR.md`** before rendering any final video.
- **Camera Positioning & Framing Audit (`takes.ts` & `camera.ts`):**
  - **Scroll-Stopping First Second (`0.0s – 1.0s` Visual Hook):** Never open Frame 0 on an idle character or static wide shot. Start immediately on a bold, eye-catching focal prop or mid-action pose paired with a crisp `0.5s – 0.8s` eased zoom-out, pan, or lighting reveal (`premium.ts` / `faceLight.ts`) so movement grabs attention within the first second.
  - **Smooth Camera Pans (0.5s – 1.0s Window):** Only use camera pans when transitioning between characters, revealing a prop, or showing crowd scale—never add pointless drift. Keep every pan duration strictly between **0.5 seconds and 1.0 second** (matching the project's `fps` in `clock.ts`), using smooth cubic easing (`Easing.inOut(Easing.cubic)`) and clamped `interpolate()` bounds so movement starts and settles cleanly without abrupt snaps.
  - **Never Aim Camera at Blank Walls:** Every single shot in `takes.ts` MUST frame at least one active character or hero story prop in the center-upper viewport—never cut or pan to an empty wall, blank street, unfinished set border, or clipped building edge.
  - **No Head/Hat Clipping:** Verify top headroom in 9:16 portrait framing so tall hats, hair, or reaction symbols never touch or clip off the top viewport edge.
  - **Lower-Third Safe Zone:** Keep characters clear of the lower-center viewport so post-production captions never overlap faces or hands.
- **Graphic, Shadow & Noclip Stability Audit:**
  - **Foreground-Background Contrast & Ink Seams:** Ensure character outfits always contrast sharply against the background color (never place dark suits against dark/black backdrops), and apply `ink.ts` outlines plus architectural trim (windows, ledges, framing) on all custom walls so flat textures never meet at raw seams.
  - **Zero Object Noclip / Collision Overlap (`staging.ts` & `solids.ts`):** Never place two characters, furniture pieces, or props at overlapping X/Z coordinates unless a character is intentionally holding a hand-prop. Maintain at least **120px–180px horizontal clearance** between standing characters and solid set objects (`solids.ts`), separate background furniture onto distinct depth planes (`z-index`), and verify on the contact sheet that no limbs, hats, or props clip through tables, walls, or other characters.
  - **Zero `Math.random()`:** Use only deterministic `random(seed)` so shadows and ink lines never flicker frame-to-frame.
  - **Strict Layer Order & Grounded Shadows:** Keep non-overlapping z-index layers between background, ground shadows (`premium.ts` / `faceLight.ts`), characters, and `solids.ts` props, with every character's shoes planted on the floor plane with a visible grounded contact shadow.
- **Engine Checks & Contact Sheet Visual Inspection:**
  1. Run `gates.ts`, `check_logic.ts`, and `check_framing.ts` in `code/src/engine/check/` and resolve every warning.
  2. Render an 8–12 frame contact sheet via `code/src/engine/tools/sheet.py` (or `stills.mjs`) across every camera cut, pan, and movement.
  3. **Visually inspect the contact sheet image** (or output it to `exports/` for user review if using a text-only model) for camera framing errors, blank walls, cut-off heads, flickering shadows, object noclipping, or lower-third obstructions—and fix all issues before rendering the final `.mp4`.

## 7. Audio-First Voiceover Sync (`timeline.ts`)
- **Read `code/src/engine/tools/timeline.py` and `align.py`** when syncing a new episode.
- **Exact Duration Match:** Always match the composition's `durationInFrames` to the exact length of `code/public/vo/<VOICEOVER>.mp3` plus a `0.5s` end tail so the audio never cuts off abruptly.
- **Beat & Mouth Sync:** If a matching `.srt` file is provided (`code/public/vo/<VOICEOVER>.srt`), map every camera cut and expression change to the exact `.srt` timestamps in `timeline.ts`, and drive character mouth open/close cycles only while dialogue lines are active (keeping mouths closed during pauses).

## 8. Cross-Episode Visual Consistency Lock
- **Single Studio Style Bible:** Every episode must look like part of the exact same series regardless of era or location.
- **Line Art & Outlines (`ink.ts`):** Always use the engine's consistent warm dark ink stroke width and corner rounding across all characters, new sets, and `solids.ts` props—never mix thin hairline vectors with thick cartoon outlines or pure `#000000` black.
- **Unified Color Grading (`look.ts`):** Keep new environment backgrounds in a cohesive, bright-enough warm-vintage pastel palette so characters stay high-contrast in the foreground.
- **Strict Anatomy Lock (`references/04_SHAPE_GUIDE.md`):** Never alter facial geometry or limb proportions—all characters across all eras must share the exact same oval eyes, short brows, mouth shapes, rubbery limbs, and ball hands.
