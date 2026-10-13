# McCreery.ai website

Editable Vite source (plain JS with GSAP, Lenis and Three.js) for the static Cloudflare Pages website. The repo root is the deployed artifact; existing standalone client pages remain there.

- Install: `npm ci`
- Preview: `npm run dev`
- Check: `npm run check`
- Build and export to the existing Pages root: `npm run export:pages`
- Packaging check: `npm run test:sites`

Commit the exported root `index.html` and generated `assets/index-*.js`/CSS together with source changes. GitHub pushes to `main` trigger production deployment on the existing `mccreery-ai` Pages project; other branches trigger preview deployments.

The homepage is the Constellation design: a sun-mark loader, then a fixed WebGL particle sky that morphs on scroll from a drifting swarm into a shape for each section (HANDLED, the four services, an orbit for recent work, a path for the process, and the sun mark at the end). Reduced-motion or no-WebGL visitors get a static page with no loader. The brief sends to the existing `https://os.mccreery.ai/api/contact`; checks use a mock request and never send a live message. The previous Nightfall homepage is archived in `versions/`.
