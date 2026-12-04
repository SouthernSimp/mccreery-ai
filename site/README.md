# McCreery.ai website

Editable Vite source (plain JS with GSAP, Lenis and Three.js) for the static Cloudflare Pages website. The repo root is the deployed artifact; existing standalone client pages remain there.

- Install: `npm ci`
- Preview: `npm run dev`
- Check: `npm run check`
- Build and export to the existing Pages root: `npm run export:pages`
- Packaging check: `npm run test:sites`

Commit the exported root `index.html` and generated `assets/index-*.js`/CSS together with source changes. GitHub pushes to `main` trigger production deployment on the existing `mccreery-ai` Pages project; other branches trigger preview deployments.

The homepage is the Desktop design: the site works like a little Mac. A menu bar with Fort Worth time, a wallpaper in the moss / coral / plum colourway, desktop folders, and a magnifying dock of real app icons. Each project opens as a draggable window with real screenshots (`assets/desk/`). On phones it becomes a home screen of icons and windows open as full-height sheets. The Start a project window sends to the existing `https://os.mccreery.ai/api/contact`; checks use a mock request and never send a live message. Project data lives in the `apps` and `work` arrays at the top of `src/main.js`. The previous Constellation homepage is archived in `versions/`.
