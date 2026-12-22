# CLAUDE.md: Baby Shah's zoo

Static site on GitHub Pages (`/baby-names/`, so relative links only). No build step. Pushing to `main` publishes.
Decisions and what the family has already turned down: **PROJECT-CONTEXT.md**. Read it before redesigning.

## Files
| File | What it does |
|---|---|
| `index.html` | Home: the zoo scene, which turns to night as you scroll |
| `names.html` | 12 enclosures, one per Rashi; opening one shows its names |
| `suggest.html` | The form. The matching animal pops up as you type |
| `share.html` | QR code, link and WhatsApp button |
| `assets/js/config.js` | Backend URL. Empty means the site says "opening very soon" |
| `assets/js/rashi.js` | The family's chart, and the rules that sort a name into a Rashi |
| `assets/js/characters.js` | All the animals, as SVG |
| `assets/js/main.js` | The world, tapping, names, hearts, form, sharing |
| `assets/css/zoo.css` / `style.css` | How characters move / everything else |
| `assets/js/sounds.js` | Animal sounds, made in code. They play only on a tap; the mute choice is saved per device |
| `backend/Code.gs` | Apps Script that lives inside the Google Sheet. `SETUP.md` explains it |

Nav and head are repeated in all four pages. Bump `?v=N` in all four when any CSS or JS changes.

## Rules
- **Sort by the Indian letter, never by English spelling.** D can be द (Meen) or ड (Kark). When a spelling is
  ambiguous the form asks. A Rashi typed in the sheet always wins.
- **Everything from the sheet was typed by strangers.** Pass it through `esc()` before `innerHTML`.
- **No names in the repo.** The sheet is the only source.
- Four "most likely" Rashis for January 10 to 15, 2027 are highlighted from `LIKELY` in `rashi.js`. Each changeover is one exact moment there; the pop-up shows it in Pacific time and, for visitors elsewhere, in their own. Empty the list to turn that off; the January dates are also written in `index.html` and `main.js`. Other Rashis must always stay welcome.
- The mute button controls both the background tune and the animal sounds. Music can only start after a tap.
- Hearts: unlimited names per person, one heart per name per device.
- Every animation needs to respect `prefers-reduced-motion`.

## Adding an animal
Add it to `ART` in `characters.js` (200 x 200, feet at y=186) and give it a word in `SOUNDS` and a recipe in `sounds.js`. Wrap moving parts in
`part(class, pivotX, pivotY, svg)` and always use `eyes()`, which gives you blinking, looking and sleeping for free.
Then place it with `actor("name", …)` in `buildWorld()`, or `<span data-actor="name">` in a page.

The home scene is fixed behind the page, and its night level is the CSS variable `--night` (0 to 1).
Check it at 375x812, 360x640, 1280x720 and 1366x640: short screens are where things collide.
- `assets/images/preview-zoo.png` is the picture shown with shared links. It can't update itself, so never put the day countdown in it. If it changes, give it a new file name: WhatsApp and others keep old copies.
- `assets/images/preview.png` is the same picture at its old address, for apps that remember it. Update both together.
