# SME.GO Marketplace — Handoff (updated 2026-08-25)

Static frontend prototype for the OSMEP National SME Marketplace (`sme.go.th`). Plain HTML/CSS/JS — no framework, no build step, no dependencies. This file is meant to be dropped into a fresh Claude Code session (on any machine) so it can pick up exactly where this one left off.

## Continuing on another machine

1. Clone the repo: `git clone https://github.com/obistheguyyouwant/smego-v2.git`
2. **Check out this session's branch — the work is NOT on `main`:**
   ```bash
   git checkout redesign-session-2026-08-25
   ```
   `main` still has an older/unrelated template committed in its history — don't merge into it without reviewing first. This branch is pushed to GitHub and up to date with everything described below.
3. Serve `site/` with any static file server, e.g.:
   ```bash
   cd site
   python3 -m http.server 5174
   # open http://localhost:5174
   ```
4. Open this file in the new Claude Code session and say "continue from the handoff" — it has everything below.

## Project structure

```
SMEGO/
├── DEVELOPER_HANDOFF.md   this file
├── .claude/launch.json    dev-server config for the Claude Code preview tool (points at site/ directly)
└── site/                  <-- THE ACTUAL DELIVERABLE, everything else in the repo is scratch/reference
    ├── index.html         page shell: fonts, stylesheet, mount point, script tag
    ├── css/styles.css     all styles — design tokens as CSS custom properties at the top
    ├── js/app.js          all app logic (state, rendering, actions) — single file, ~1500 lines
    └── assets/
        ├── logo.svg       SME.GO brand mark
        └── uploads/       real product/banner photos used by the redesigned sections (see below)
```

`prototype/`, `incoming/`, `Untitled/` in the repo root are pre-existing reference/scratch material unrelated to this session's work — not touched, not part of the deliverable, not committed by this session.

## Architecture (hand-rolled render loop, no framework)

1. **`state`** (top of `app.js`) — one plain object holding everything: current screen, selected product, cart, search query, filters, UI toggles, `favorites` (a `Set` of product ids).
2. **`setState(patch)`** — merges a patch into `state`, then calls `render()`. No diffing — every `setState` re-renders the whole `#app` via `innerHTML`.
3. **`view()`** — derives everything templates need from raw `state` (formatted prices, filtered feed, cart totals, countdown remain times, responsive grid columns from `window.innerWidth`).
4. **`render*(vm)` functions** — one per screen (`renderHome`, `renderPdp`, `renderStore`, `renderCart`, `renderCheckout`, `renderQr`, `renderPaid`) plus shared pieces (`renderHeader`, `renderFooter`, `renderCookie`).
5. **Event delegation** — no inline handlers. Elements get `data-action="name"` (+ `data-id`/`data-key` etc.), and a single delegated listener on `#app` looks it up in the `ACTIONS` map.
6. **`tickClock()`** (see "Important fix" below) updates the countdown displays directly via DOM text writes — it does **not** call `render()`, so it doesn't trigger a full page rebuild every second.

If you need a new screen: add a `render*` function, a branch in `render()`, and an `ACTIONS` entry that calls `go('yourScreen')`. If you need a new clickable element: give it `data-action="name"` and add `name` to `ACTIONS` — no manual `addEventListener`.

## Product images — how they're sourced

Two different systems are in play, depending on section:

- **`imgSlot(label, extraClass, query, seed)`** — generic. Shows a deterministic picsum.photos placeholder immediately, then tries a Wikimedia Commons search in the background (`resolveRealImage`) and swaps in a real photo if found (`applyResolvedImage`). Falls back to a gray placeholder box on error. Used for hero slides, category thumbnails, flash-sale cards, etc.
- **`productImgSlot(p)`** — used only in the main product grid (best-sellers). Same Commons search, but biased toward `"<query> white background"`, and every resolved photo is verified with a canvas pixel-sample (`checkWhiteBackground`/`isWhiteEnough`, corner brightness > 232) before being trusted; verified-good and rejected URLs are cached in `WHITE_VERIFIED`/`WHITE_REJECTED` so a product is never re-checked on every re-render. If nothing verifies, it falls back to a real (not content-matched, not guaranteed white) picsum photo — **not** an icon or illustration. An earlier attempt in this session replaced the fallback with custom SVG icons; the user explicitly rejected that ("remove all these icons, place real images") — don't reintroduce it.
- **`staticImg(label, extraClass, src)`** — plain `<img src>`, no search/fallback logic. Used for every real photo the user attached this session (see `assets/uploads/` below) and for the hero slides.

**Network dependency:** the site needs access to `commons.wikimedia.org` and `picsum.photos` for imgSlot/productImgSlot to show real photos; it still works fully offline, just with placeholders.

## `assets/uploads/` — what each file is for

All of these are real photos the user attached mid-session (not stock-searched), placed via `staticImg`:

| File | Used in |
|---|---|
| `hero-airpods.mp4`, `hero-cradle.mp4` | Hero banner video slides |
| `hero-iphone.jpg`, `hero-macbook.jpg`, `hero-watch.jpg` | Hero banner image slides |
| `promo-fashion-girl.png`, `promo-home-decor.png` | Bottom promo-banner-duo (pink fashion card / light-blue home-decor card) |
| `blue-fashion-flatlay.png` | Feature-tiles row, middle (blue) card — fashion |
| `white-electronics.png` | Feature-tiles row, left (white) card — electronics |
| `white-camping.png` | Feature-tiles row, right (white) card — camping/outdoor |
| `blue-beauty-set.png` | Promo-duo (2nd blue-card row), left — Grace Cole spa set |
| `blue-bedding-set.png` | Promo-duo (2nd blue-card row), right — navy bedding |
| `news-1.png`, `news-2.png`, `news-3.png` | News section cards |
| `newsletter-girl.png` | Currently **unused** — was placed in the newsletter/email banner, then removed at the user's request. Left in `assets/uploads/` in case it's wanted back; the "add it back, hardcode positioning, +100px height" request was in progress when this handoff was written (see "In progress" below). |

Several of these PNGs have **real alpha transparency** (cutout subjects on a transparent background) — do not flatten them to JPEG (breaks the transparency, was done and had to be corrected once already). If you need to shrink a new one, use `sips -Z <width> file.png` (keeps the PNG format and alpha channel), not a JPEG conversion.

All the "banner-style" cards (feature-tiles' blue/white items, promo-duo's two blue items, promo-banner-duo) share a reusable layout: `.promo-banner`/`.promo-card` with `.promo-banner-text` (~34% width, left-aligned) + `.promo-banner-image` (`.two-thirds` modifier = 66% width, bleeds to the card edges, no gap). See `FEATURE_TILES` / `PROMO_TILES` arrays near the top of `app.js` — each entry has an `img` field when it uses a static photo instead of search.

## Design tokens

CSS custom properties at the top of `css/styles.css`: `--brand-blue` (#1D4ED8, primary), `--accent-purple` (#C4B5FD, used for discount pills + newsletter CTA — **text on it must always be white**, not the dark variant), `--lime`, `--emerald-verified`, `--shadow-soft` / `--shadow-soft-hover` (shared by category cards, product cards, flash cards — the hover shadow was intentionally darkened/strengthened this session, don't revert to a lighter one). Fonts: `Kanit` (Thai/UI text) and `Satoshi` (numerals/prices), both via `<link>` in `index.html`.

**Cache-busting:** every `<link>`/`<script>` tag in `index.html` has a `?v=N` query param. **Bump N on every CSS or JS edit** — the dev browser caches aggressively otherwise. Currently at `v=58`.

## Important fixes made this session (don't reintroduce these bugs)

- **Countdown-driven full re-render.** Originally a `setInterval(() => setState({now: Date.now()}), 1000)` called full `render()` every second, rebuilding the entire page (images, scroll positions, everything) every second — this is what users were reporting as "the page keeps refreshing." Fixed by replacing it with `tickClock()`, which updates only the countdown `<div>` text nodes directly, no `setState`/`render()` call. If you add a new countdown/timer anywhere, follow this pattern, not the old one.
- **Scroll position preservation.** `render()` saves and restores `scrollLeft` for `categoryScroll`/`flashScroll`/`feedTabsScroll` around the `innerHTML` rewrite, so horizontal-scroll rows don't snap back to 0 on an unrelated state change.
- **`.promo-card` reused for banner-style layout** — its base class has `flex-direction: column`, so when reusing it for the new left-image/right-text banner layout you must explicitly set `flex-direction: row` inline, otherwise `align-items: center` horizontally centers the text instead of vertically centering it (caused a real bug — text drifted to the middle of the card).
- **Reusing `.promo-banner`/`.promo-card` for a shorter/cropped variant** — don't tie the image's rendered height to the card's height (i.e. don't use `top:0;bottom:0` on `.promo-banner-image` if the card is shorter than the image's natural aspect box) or shrinking the card rescales the photo. Give the image its own fixed `height` and anchor it with `top`/`bottom`/`transform`, and let the card's `overflow: hidden` do the cropping — see `.promo-banner-image.crop-fixed` in `styles.css`.
- **`.img-slot-photo` has a default `background: #F1F5F9` fallback fill** (for the loading/broken state). If you place a *transparent* PNG in a container that shouldn't show that gray fill, scope-override it: `.your-container .img-slot-photo { background: transparent; }`.

## Known environment quirks (not app bugs)

- This repo lives on an external volume. The Claude Code preview sandbox can't `chdir` into some external-volume paths from a plain `cd`; `.claude/launch.json` works around it by quoting the full path and using `python3 -m http.server` directly rather than a `cd &&` chain.
- The in-app preview Browser pane occasionally has a tab go unresponsive after very heavy reuse (screenshots return blank, `navigate` times out after 5 minutes). This is a tooling issue, not a site bug — open a fresh tab (`tabs_create`) and navigate that instead of retrying the stuck one. Verified several times this session that the underlying app has no actual render loop or hang (0 unexpected re-renders over idle windows, no console errors, no runaway network activity) when tested on a fresh tab.

## In progress / not finished

The very last request before this handoff was: re-add `newsletter-girl.png` to the email-signup banner (`.newsletter-home-card`), sized/positioned to match a reference screenshot (head overflowing the top of the card, feet/pants flush with the bottom), plus add 100px to the banner's height — and that was mid-implementation (card height had been reduced to test the natural size, image markup had just been removed again per a prior "remove the girl" request) when the conversation moved on to other sections. If picking this back up: the image markup and `.newsletter-home-image`/`.newsletter-home-image .img-slot-photo` CSS need to be re-added (they were deleted), following the same `top`/`bottom`/`height` overflow pattern documented above and used successfully elsewhere (e.g. `.crop-fixed`).

## Running locally / deploying

No install, no build. `cd site && python3 -m http.server 5174`, or open `site/index.html` directly (Commons/picsum search calls are blocked by CORS on `file://`, everything else works). Deploy by pointing any static host (Vercel/Netlify/GitHub Pages) at `site/` as the root — no env vars, no server-side config.

## Known gaps (pre-existing, not this session's scope)

- No persistence — state resets on reload (`localStorage` would fix this in `setState`).
- No real backend — cart/checkout/PromptPay/order confirmation are all simulated client-side.
- No accessibility audit — several divs should be real `<button>`/`<nav>`/ARIA in a production pass.
- 15 hardcoded products in `PRODUCTS` (top of `app.js`) — swap for a real catalog API.
- No SME onboarding, merchant dashboard, or admin views (out of scope per the original PRD).
