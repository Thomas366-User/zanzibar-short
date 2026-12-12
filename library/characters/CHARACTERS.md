# Character bank — 21 characters

All share one style: white ball head (#fdf9f6), dot eyes, line mouth, thin dark stick limbs, ball hands, dark warm ink outline (#241726) heavier on the lower edge, body ~1.5–2 heads, costume = identity. Exact colours/shapes live in `code/src/engine/chars/charparts.ts` (LOOKS + SHAPES); the rig (walk, grip a cart, carry a basket, gaze, 16 expressions, mouth shapes) is `rig.tsx`.

| # | id | role | age | costume | shape |
|---|---|---|---|---|---|
| 1 | `goldman` | Store owner / inventor hero | adult man | fedora, round glasses, navy suit, apron, red tie | proud dumpling-shaped ball head |
| 2 | `woman` | Shopper | adult woman | teal cloche hat, orange dress with cream dots | round egg head, pert hat |
| 3 | `man` | Strong worker | adult man | grey flat cap, cream shirt, blue overalls, big arms, mustache | square ball head, wide |
| 4 | `grandma` | Grandma | elderly woman | white bun, glasses, purple dress with lace | soft pear, a bit smaller |
| 5 | `youngman` | Young man | young man | straw boater, slick hair, mustard vest, navy trousers | ball head, rakish hat |
| 6 | `youngwoman` | Young woman | young woman | wavy blond hair, teal dress with light dots | round egg |
| 7 | `shopper` | Tired shopper | adult woman | orange cloche, blue dress with dots | round |
| 8 | `shopper2` | Gentleman shopper | adult man | grey fedora, brick-red suit, mustache | squarish |
| 9 | `kid` | Kid | child | teal cap, mustard shirt, blue shorts | round, big head, small body |
| 10 | `magee` | Old inventor | elderly man | tan fedora, grey hair, brown suit, glasses, mustache | ball head, slight forward lean |
| 11 | `preacher` | Stern preacher | adult man | black fedora, black suit, white collar | narrow, stiff |
| 12 | `rancher` | Rancher | adult man | wide tan hat, brown vest, blue trousers, mustache | wide square jaw |
| 13 | `cop` | Policeman | adult man | navy police cap, navy uniform, gold buttons, mustache | square jaw, upright |
| 14 | `nurse` | Nurse | adult woman | white cloche with teal band, white dress, teal trim | round egg |
| 15 | `teacher` | Teacher | adult woman | hair bun, glasses, mustard dress | soft round |
| 16 | `banker` | Banker | adult man | black fedora, grey suit, red tie, mustache | squarish, leans back |
| 17 | `oldman` | Old man | elderly man | brown flat cap, white hair, glasses, brown vest | soft, leans forward, a bit smaller |
| 18 | `paperboy` | Paperboy | child | red cap, cream shirt, grey shorts | round, big head |
| 19 | `mechanic` | Mechanic | adult man | blue cap, blue overalls over cream shirt, big arms | wide square jaw |
| 20 | `baker` | Baker | adult woman | wavy hair, pink dress with dots, apron | round |
| 21 | `dandy` | Host / narrator | adult man | brown felt fedora + dark band, rectangular glasses, short dark hair (same as youngman), open tan blazer over burgundy cardigan vest, lavender shirt, dark tie + gold bar, indigo jeans, tan suede shoes | long-ish ball head, fedora tipped right |

## Make your own
Copy any entry in LOOKS/SHAPES and change: hat (fedora/cloche/cap/boater), hairStyle (part/bob/bun/slick/kid/wave), outfit (suit/vest/overalls/dress/kid), main/second/accent colours, glasses, mustache, apron, dots, scale (kids ~0.65), wide (big men ~1.1–1.2). Add the new id to the `Who` type.

Expressions (`Expr` in charparts.ts): neutral, happy, fake, sad, smirk, worried, surprised, closed, wink, angry, smug, tired, proud, rage, grin, shock — plus talking mouth shapes.
## Code status (read this before casting)
The table lists 21 characters, but only **14 exist in the code**: goldman, woman, man, grandma, youngman, youngwoman, shopper, shopper2, kid, magee, preacher, rancher, cop and **dandy**. The other seven (nurse, teacher, banker, oldman, paperboy, mechanic, baker) are descriptions only - they must be added to `Who`, `LOOKS` and `SHAPES` in `charparts.ts` (both `chars/` and `chars_full/`) before a video can use them.

## `dandy` - the host (added)
Inspired by a dapper street-style outfit, simplified into the kit's grammar (see `references/04_SHAPE_GUIDE.md`; rule zero: change shapes, don't add parts).

| Piece | How it is built | New code |
|---|---|---|
| Fedora | existing `hat: 'fedora'`, medium-brown felt `#8a5f3c`, dark band `#2e2018`, pinched crown, tilt 0.1 rad | none |
| Glasses | `glasses: 'rect'` - rounded rectangles + straight bridge, same layer as the round glasses | `accTex` |
| Hair | `hairStyle: 'slick'` - exactly the short hair of `youngman`: under the fedora only short pointed sideburns show. `noEars: true` removes the ear in the side view and the two ears in the back view (the dark hair cap still tells back from front). (A chin-length wavy style, `hairStyle: 'locks'`, was also written and is kept in `charparts.ts` as an unused option.) | none (`'locks'` = `hairFront2`, `hairFront`, side/back checks) |
| Blazer + vest + shirt + tie | new outfit `'blazer'`: tan jacket = the body sack (suit trapezoid), open front shows a burgundy V-neck cardigan panel (knit ribbing, 3 buttons, pointed hem), lavender shirt V, dark tie with gold bar, notch lapels, burgundy-and-white pocket square on the wearer's left chest (screen right). Side + back views included | `sackFor`, `bodyTex` |
| Jeans | `legCol: '#2b3452'` colours the thigh/shin sticks indigo; a thin indigo band shows under the jacket hem | `limbTex`, `rig.tsx` (both tiers) |
| Shoes | `shoe: '#c28f56'` tan wedge | none |

**Left out on purpose** (invisible at Short scale, and the stick arms/ankle sock gap have no part to hang them on): double-monk straps, polka-dot socks, wristwatch, the short beard of the reference photo. Each would need a new part, which rule zero forbids.
Arms stay dark sticks like every other character (blazer sleeves are not drawn).
