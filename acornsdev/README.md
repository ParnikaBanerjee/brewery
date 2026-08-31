# Portfolio Starter — Next.js + Tailwind + Framer Motion + GSAP

A minimal but real starting point for an animated art portfolio, structured
so every section is its own component you can restyle independently.

## What's inside

- `app/layout.js` — root HTML shell, fonts, metadata
- `app/page.js` — assembles the homepage from components
- `app/globals.css` — Tailwind + a reduced-motion safeguard
- `components/Hero.jsx` — Framer Motion staggered page-load animation
- `components/ProjectCard.jsx` — Framer Motion scroll-reveal + hover effect
- `components/GsapReveal.jsx` — GSAP ScrollTrigger scroll-scrubbed animation
- `tailwind.config.js` — placeholder color/font tokens, swap for your palette

## Run it locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Add your own work

1. Drop your images into `public/work/`.
2. Update the `projects` array at the top of `app/page.js` with your real
   titles, categories, and image paths.
3. Replace the placeholder colors in `tailwind.config.js` (`ink`, `paper`,
   `accent`) and fonts (`--font-display`, `--font-body` — wire these up via
   `next/font` in `app/layout.js` once you've picked typefaces).

## Deploy to Vercel via GitHub

1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio scaffold"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click
   "Add New Project."
3. Select your repository — Vercel auto-detects Next.js, so you can leave
   the build settings as default.
4. Click Deploy. You'll get a live `.vercel.app` URL immediately, and can
   attach a custom domain for free under Project Settings → Domains.

Every future `git push` to `main` will auto-redeploy the site — no extra
config needed.

## Where to go from here

- Swap `next/image` placeholders for your actual artwork (Next's `Image`
  component handles lazy-loading and optimization automatically).
- Add a project detail page per piece using a dynamic route: `app/work/[slug]/page.js`.
- Look at Framer Motion's `AnimatePresence` for animated page transitions
  between routes.
- Look at GSAP's `ScrollTrigger.batch()` if you want to stagger-reveal a
  whole grid of images as the user scrolls, instead of one at a time.
