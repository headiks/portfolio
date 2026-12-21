# Continuous Particle Experience

The original bilingual HTML is the source of truth. No professional claims are added.
The design uses an asymmetric editorial layout, solid background, turquoise glyphs,
indigo depth, and a single viewport-sized particle renderer.

## Architecture
- `motion.js`: one Three.js scene and point cloud, scroll-aware target selection,
  interruptible GSAP morphs, pointer repulsion, quality reduction and context recovery.
- `shapes.js`: centralized CONFIG, deterministic target generators for text, network,
  core, layered data, distributed agents, cubes and scanned surfaces. Image/SVG
  and BufferGeometry sampling helpers are available for additional targets.
- `index.html`: original localized content, new scene anchors and project exhibit.
- `motion.css`: editorial layout, responsive rules and static fallback styling.
- `app.js`: existing theme, language, timeline, certificate, email functionality.
- `tests/portfolio.spec.cjs`: Playwright tests served at the actual /portfolio/ base.

## Run
```sh
npm ci
npm run build
npm run stage
npx playwright install chromium
npm test
```

Add a project by adding its bilingual h4 and description inside a timeline
`.proj`; the exhibit discovers it automatically. Set a scene's `data-shape`
to a defined generator. Tune particle counts, morph duration and palette in
CONFIG. New generators return a Float32Array with three coordinates per point.
Use only licensed, same-origin assets. No service is required at runtime.

The GitHub workflow builds and tests PRs; main deployment requires Pages
source set to GitHub Actions under repository Settings > Pages.
Local functional tests use software WebGL, not a physical GPU benchmark.
