# PROJECT-STATUS

## Environment limits
The build sandbox had **no internet**: `npm install` and all image hosts failed to resolve. Therefore **no `npm install`, no `vite build`, no dev server, no browser run** took place.

## Implemented (code)
- **Removed** all procedural 3D (`Scene.jsx`), pinned 3D story, generated SVG product art, SVG globe, and the old single "Simple" page template. Site works fully without WebGL.
- **New design system**: forest/charcoal/beige/ivory/muted-gold tokens, Cormorant Garamond + DM Sans, responsive CSS (breakpoints 1100/980/900/860/640/560/520), reduced-motion support, skip link, focus styles.
- **Home** (hero, introduction, featured commodities, categories, sourcing philosophy, field-to-dispatch story, why choose us + credentials, global teaser, gallery strip, CTA), **About**, **Products** (category filter, equal-height cards), **6 product pages** with separate written content (introduction, characteristics, uses, sourcing, handling and storage, related products, enquiry CTA), **Quality & Sourcing**, **Global Trade**, **Gallery** (6 themes, accessible lightbox with keyboard, swipe, focus trap, scroll lock, preload), **Contact**, redesigned nav and footer.
- **Enquiry form**: business name optional; country, quantity/requirements, message; per-field validation with focus on first error; loading, success and error states; honeypot; `?product=` preselect; DOM ids are valid slugs; recipient configurable (form disabled until configured).
- **Central image manifest** (36 ids) + generated `IMAGE-ASSET-MAP.md`.
- No grades, percentages, certifications, capacities, MOQs, export destinations or company history are stated anywhere (checked by script below).

## Tests actually performed (offline)
1. `node scripts/check.mjs` → **0 errors, 1 warning** (unused `React` import in `main.jsx`, harmless). It checks: JSX syntax of every file (TypeScript parser), all relative imports resolve, named imports exist, internal link targets have routes, every image id exists in the manifest, no duplicated product text between products, no numeric/certification claim patterns, CSS classes used in JSX have rules.
2. **Server-render smoke test** (one-off, not shipped): bundled the real source with esbuild, stubbing `gsap`, `lenis` and `react-router-dom`, and rendered every route (`/`, `/about`, `/products`, all 6 product pages, `/quality-sourcing`, `/global-trade`, `/gallery`, `/contact`, `/contact?product=cumin-seeds`) plus the Lightbox with `react-dom/server`. All rendered with a non-empty `h1`, no `undefined`/`NaN`/`[object`; the cumin product is preselected in the form. **Caveats:** the sandbox's React is 19.x, not the project's 18.3.1; effects (GSAP, Lenis, lightbox keyboard/touch, form submit) do not run in server rendering.

## NOT tested (do these first)
`npm install` / lockfile · `npm run build` · dev server · browser console errors · responsive layouts at any width · horizontal overflow · colour contrast measured · animation cleanup at runtime · lightbox keyboard/touch behaviour · form submission to FormSubmit · real image loading/performance. Expect to fix small CSS/JS issues on first run.

## Remaining tasks that need network or the business
1. Choose, download and licence-check photos for all 36 ids; update `images.js`; run `npm run asset-map` (see IMAGE-ASSET-MAP.md for suggested search phrases).
2. `npm install`, commit `package-lock.json`, run `npm run build`, test in browsers at the required widths.
3. Remove now-unused dependencies (`three`, `@react-three/fiber`, `@react-three/drei`) once a lockfile exists (left untouched by instruction; Vite does not bundle unused packages).
4. Provide: receiving email for the form, public email/phone, and any verified details (grades, packing, certifications, export markets, company history, genuine company photos) to add them.
5. Confirm wording the business should approve: vision/mission statements on About (aspirational, based on the original "global vision" line); footer line "All rights reserved by Export 4 Trade India" (kept from the original); "listed member of Export 4 Trade India" (based on the supplied membership logo).
6. Host the two supplied logos locally (`site.js` still points at external URLs).
