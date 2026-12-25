# Prudhvi Raju Mareedu — Developer Portfolio

Interactive personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Three.js / React Three Fiber**, and **Lucide Icons**.

Live site: [prudhvimareedu.github.io/portfolio](https://prudhvimareedu.github.io/portfolio/)

---

## Architecture Overview

```text
portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── public/
│   ├── certificates/              # Verified certificate images (URL-safe names)
│   ├── images/
│   │   ├── profile/               # Replaceable portrait slot + README guide
│   │   └── og-cover.svg           # Social sharing preview card
│   ├── projects/                  # Drop-in folder for future project screenshots
│   ├── favicon.svg
│   └── .nojekyll
├── src/
│   ├── animations/                # GSAP registration & reusable motion presets
│   ├── assets/                    # Bundled Vite assets
│   ├── components/
│   │   ├── three/                 # Lazy-loaded React Three Fiber HeroScene + fallback
│   │   ├── ui/                    # Reusable design system primitives
│   │   ├── CertificateLightbox.jsx
│   │   ├── CursorGlow.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProfileVisual.jsx
│   │   ├── ProjectVisual.jsx
│   │   └── ScrollProgress.jsx
│   ├── data/                      # Structured content modules (zero hardcoding in UI)
│   ├── hooks/                     # ThemeProvider, scroll spy, GSAP reveal, media hooks
│   ├── sections/                  # Hero, About, Skills, Projects, Experience, Education,
│   │                              # Certifications, Achievements, Contact
│   ├── styles/                    # tokens.css, themes.css, globals.css
│   ├── utils/assetUrl.js          # Base-URL-safe asset helper for GitHub Pages
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── eslint.config.js
```

## Key Features

- **Dark & Light Design System**: Complete CSS token system (`tokens.css` & `themes.css`), zero-FOUC bootstrap script, persistent `localStorage` memory, and cross-tab sync.
- **Interactive 3D Hero Backdrop**: Lazy-loaded React Three Fiber scene with theme-aware palette, pointer parallax, WebGL fallback, and `prefers-reduced-motion` support.
- **GSAP Scroll Choreography**: Context-safe `ScrollTrigger` reveals powered by reusable motion presets.
- **Preserved Content & Credentials**: All original personal details, projects (with expandable architecture & feature breakdowns), APSCHE internship, education, achievements, coding profiles, and all 6 verified certificates (with issuer filter & keyboard-navigable lightbox).
- **Effortless Asset Swaps**: See `public/images/profile/README.md` to drop in your real portrait and `public/projects/README.md` for project screenshots.

## Local Development

```bash
npm install
npm run dev      # Start Vite dev server at http://localhost:5173/portfolio/
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build locally
npm run lint     # Run ESLint across src/
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` and deploys to GitHub Pages. Make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

## Profiles

- **GitHub:** https://github.com/prudhvimareedu
- **LinkedIn:** https://www.linkedin.com/in/prudhvi-mareedu-a79173314/
- **LeetCode:** https://leetcode.com/u/M_Prudhvi_/
- **CodeChef:** https://www.codechef.com/users/prudhvi1266
- **Smart Interviews:** https://smartinterviews.in/profile/22501a1266
- **Email:** prudhvimareedu89@gmail.com
