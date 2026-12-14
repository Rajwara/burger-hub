# Ember & Bun

Scroll-story burger website built with Next.js (App Router), React and GSAP ScrollTrigger.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Images

Put the artwork in `public/images/` — see `public/images/README.md` for the filenames.
Missing images fall back to drawn SVG placeholders.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Next.js automatically; keep the defaults (build: `next build`) and deploy.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod`.
