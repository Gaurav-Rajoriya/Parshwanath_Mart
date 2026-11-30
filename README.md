# PARSHWANATH MART website (React + Vite)

Premium B2B agricultural commodities and spices site. Enquiry-led: no prices, no shop.
**Read `PROJECT-STATUS.md` first**: it states exactly what was and was not verified.

## Run
```
npm install          # creates package-lock.json: commit it
npm run dev          # http://localhost:5173
npm run build        # production build -> dist/
npm run preview
npm run check        # offline sanity checks (syntax, imports, routes, image ids, duplicate copy)
npm run asset-map    # regenerate IMAGE-ASSET-MAP.md from src/config/images.js
```
Deploy `dist/` with an SPA fallback (all routes -> `index.html`).

## Pages
`/` Home · `/about` · `/products` (filterable catalogue) · `/products/:slug` (6 unique product pages) · `/quality-sourcing` · `/global-trade` · `/gallery` (lightbox: click, Esc, arrow keys, swipe) · `/contact` (`?product=<slug>` preselects the product).
"Why choose us" is a section on Home.

## Configuration
Edit `src/config/site.js`, or set env vars (see `.env.example`; copy to `.env`, never commit it):

| Variable | Purpose |
|---|---|
| `VITE_FORMSUBMIT_EMAIL` | Where enquiries are delivered (FormSubmit). Form stays disabled until set. |
| `VITE_CONTACT_EMAIL` | Public email in footer/contact (hidden if empty) |
| `VITE_CONTACT_PHONE` | Public phone in footer/contact (hidden if empty) |

### Activate the enquiry form
1. Set `VITE_FORMSUBMIT_EMAIL` and rebuild/redeploy. 2. Submit one real test enquiry. 3. Open the FormSubmit activation email sent to that address and click **Activate**. Until then submissions are not delivered. The form has not been tested against FormSubmit in this build.

## Photography (important)
All photographs are referenced by id in `src/config/images.js`. **No photo files or verified URLs are included.** For each id: choose a photo (Unsplash/Freepik; respect licences; no watermarked previews), save it as `public/assets/photos/<file>` named exactly as in the config, then set `status: "verified"`, fill `credit` and `licenceUrl`, and correct the `alt` text. Missing files show a neutral tonal block, never an illustration. Stock photos must never be presented as company premises, staff or packaging; `kind: "company"` is reserved for genuine company photographs.

## Structure
```
src/config/{site,images}.js   business settings, central image manifest
src/data/products.js          unique content for each product
src/components/               Bits (Photo, Split, Reveal, Btn...), Hero, Layout, Lightbox, Smooth (Lenis+GSAP)
src/pages/                    Home, About, Products, ProductDetail, Quality, GlobalTrade, Gallery, Contact
scripts/                      check.mjs, gen-asset-map.mjs
```
Animation: GSAP + ScrollTrigger inside `gsap.context` (reverted on unmount), Lenis on the GSAP ticker; all disabled under `prefers-reduced-motion`. Three.js / React Three Fiber are no longer used anywhere (see PROJECT-STATUS).
