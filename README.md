# SolveX

React 19 + Vite website with the existing service pages, blog, projects, contact forms and Express/MongoDB admin backend.

## Run the website

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The homepage uses a new responsive hero and an original angular X logo. Logo files are in `public/assets/solvex-logo-light.svg`, `solvex-logo-dark.svg` and `solvex-mark.svg`; PNG app icons and the SVG favicon use the same mark.

The shared [design system](docs/design-system.md) defines the eight-point grid,
responsive spacing, type scale and 60/30/10 palette. The image-based hero uses
GSAP ScrollTrigger and a lazy-loaded Three.js layer, with reduced-motion and
WebGL fallbacks. Its background files are in `public/assets/solvex-hero-flow*.webp`.

## Contact and backend configuration

Copy `.env.example` to `.env.local`. The temporary email `hello@solvex.example` is a reserved example address and cannot receive mail. Set `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE` and `VITE_INSTAGRAM_HANDLE` when real details are ready. Unconfigured phone and Instagram links stay hidden.

The previous brand's hosted backend is disconnected. Local dev and preview proxy `/api` and `/uploads` to `http://localhost:5000`. To run your own backend, copy `backend/.env.example` to `backend/.env`, configure MongoDB and admin credentials, then run:

```powershell
npm run backend:install
npm run backend:seed
npm run backend:dev
```

No database or live deployment was changed. Projects, clients and other managed data require your configured backend. For a hosted API, set `BACKEND_ORIGIN` for the local proxy and `VITE_API_BASE=https://your-api.example/api` for production. Add your frontend origin to the backend's `CLIENT_ORIGIN`. Contact forms require that backend to submit requests.

## Build and check

```powershell
npm run build
npm test
```

Output is in `dist/`. Browser tests use fixture API responses and do not modify live data. They require installed Google Chrome. Vercel serves the React shell for direct routes; configure a hosted API before deploying. GitHub Pages takes its base path from the repository's Pages settings and its API URL from the `VITE_API_BASE` repository variable.

## SEO reset

The previous ownership verification files and meta tag, automatic sitemap generation, canonical URLs, social tags, JSON-LD and prerender SEO API have been removed. Browser tab titles remain. The basic `robots.txt` excludes admin/API routes, and admin/error pages retain `noindex`. Add your new domain and SEO details when ready.

# solve-x
