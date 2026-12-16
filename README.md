# Syed Abdullah — Portfolio (static, Vite + React)

```
npm install
npm run dev      # http://localhost:5180
npm run build    # static output in dist/ (relative paths, host anywhere)
```

## Edit content
Everything (text, links, stats, projects, skills/keycaps, capabilities, showcase) is in **`src/data/portfolio.js`**.
- Empty `live` / `github` strings hide those buttons. `liveNote` shows a label (e.g. "Coming soon").
- Placeholder images: `src/assets/placeholders/` — replace the file (same name) or change the import in portfolio.js.
  - `pharma-dashboard.jpg`, `restaurant-dashboard.jpg`: mock UI (HTML source in `placeholder-src/`).
  - `showcase-*.jpg`, `studio-cover.jpg`: AI-generated placeholder thumbnails.
- NVIDIA certificate: set `certifications[0].image` to an imported image when available (an empty value shows a clean slot).
- Creative Showcase links: `showcase[].href` (currently "#").
- Photo: `src/assets/syed-abdullah-dark.png`. The red background has been replaced; the face is untouched (cut-out version: `syed-abdullah-cutout.png`).

## Skills keyboard
`src/keyboard/`: 7×4 keys covering all 26 skills, plus decorative esc/enter keys. It sits straight with the front edge tilted toward the viewer, stays fixed while the page scrolls, and plays press/release sounds.
The "keys pressed" counter lives in the terminal bar. It counts every press (hover, click, touch or computer keyboard) and is saved in localStorage.
Logos: run `node scripts/build-logos.mjs`. Credits: ATTRIBUTION.md.

## Preview tooling (not shipped)
`scripts/record_site.py` + `overlay_site.js` run on a virtual 30 fps clock, then `compose_video.py` builds the preview. Section screenshots: `scripts/shoot_sections.py`.
