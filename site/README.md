# McCreery.ai website

Editable Vite source (plain JS with GSAP, Lenis and Three.js) for the static Cloudflare Pages website. The repo root is the deployed artifact; existing standalone client pages remain there.

- Install: `npm ci`
- Preview: `npm run dev`
- Check: `npm run check`
- Build and export to the existing Pages root: `npm run export:pages`
- Packaging check: `npm run test:sites`

Commit the exported root `index.html` and generated `assets/index-*.js`/CSS together with source changes. GitHub pushes to `main` trigger production deployment on the existing `mccreery-ai` Pages project; other branches trigger preview deployments.

The homepage is the Nightfall design: a sunrise loader, a scroll-driven dusk-to-night hero with a WebGL constellation of notes, a pinned "day with OSAT" using real product captures, and a 3D robot for Bots. Reduced-motion visitors get a static page with no loader. The demo dialog plays the real OSAT client-work video. The brief sends to the existing `https://os.mccreery.ai/api/contact`; checks use a mock request and never send a live message.
