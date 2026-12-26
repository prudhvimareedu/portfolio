# Mareedu Prudhvi Raju — Developer Portfolio

Interactive personal portfolio showcasing software development, full-stack engineering, AI/ML, computer vision, and cloud projects.

**Live URL:** [prudhvimareedu.github.io/portfolio](https://prudhvimareedu.github.io/portfolio/)

---

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & 3D:** GSAP + ScrollTrigger, Three.js + React Three Fiber (lazy-loaded on interaction)
- **Icons & Typography:** Lucide React, Space Grotesk, Plus Jakarta Sans, JetBrains Mono
- **Quality & CI/CD:** ESLint 9, GitHub Actions, GitHub Pages

## Features

- **Dark & Light Design System:** Complete CSS token architecture (`tokens.css`, `themes.css`, `globals.css`), zero-FOUC bootstrap script, persistent `localStorage` memory, cross-tab sync, and circular View Transitions API reveal.
- **Cinematic Hero:** Two-column composition with generated 3D-style cartoon developer avatar (`developer-avatar.webp` + `developer-avatar.png`), GSAP `quickTo` 2.5D perspective tilt, floating tech pills, magnetic CTAs, and an interaction-deferred 360°-rotatable Three.js orbital sculpture (`AvatarModelSlot.jsx` ready for a future `.glb`/`.gltf` mesh).
- **Complete Sections:** Hero, About (`8.52` CGPA, focus pillars, career goal), interactive filterable Technical Skills (7 categories, zero fabricated percentages), Featured Projects (3 live Render projects + `ProjectDetailModal`), scroll-drawn Experience timeline, Education, filterable Certifications (6 verified images + keyboard-navigable lightbox), Achievements, Contact (copy email + pre-filled `mailto:` composer), and Footer.
- **Working Resume Action:** Opens a printable ATS-style resume preview generated strictly from verified portfolio data (`Print / Save as PDF`), or downloads a real PDF once `resume.pdfUrl` is configured in `src/data/profile.js`.
- **Accessibility & SEO:** Skip link, focus-trapped modals with focus restoration, semantic landmarks/tags, WCAG AA contrast, `prefers-reduced-motion` support, Open Graph/Twitter cards, `Person` JSON-LD, `robots.txt`, and `sitemap.xml`.

## Project Structure

```text
portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── public/
│   ├── certificates/              # 6 verified certificate images (URL-safe names)
│   ├── images/
│   │   ├── developer-avatar.png   # Temporary 3D cartoon avatar (896×896 PNG)
│   │   ├── developer-avatar.webp  # Optimized WebP sibling (24 KB)
│   │   ├── og-cover.svg           # Social sharing preview card
│   │   └── profile/               # Fallback SVG & replacement guide
│   ├── projects/                  # Drop-in folder for real project screenshots
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── .nojekyll
├── src/
│   ├── animations/                # GSAP config & reusable motion presets
│   ├── components/
│   │   ├── three/                 # HeroScene, AvatarModelSlot, WebGLFallback
│   │   ├── ui/                    # Badge, Button, Card, Container, Icon, Magnetic,
│   │   │                          # Modal, Section, SectionHeading, ThemeToggle
│   │   ├── CertificateLightbox.jsx
│   │   ├── CursorGlow.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroAvatarStage.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectDetailModal.jsx
│   │   ├── ProjectVisual.jsx
│   │   ├── ResumeModal.jsx
│   │   └── ScrollProgress.jsx
│   ├── data/                      # Structured verified content modules
│   ├── hooks/                     # ThemeProvider, scroll spy, GSAP reveal, media hooks
│   ├── sections/                  # All 9 portfolio sections
│   ├── styles/                    # tokens.css, themes.css, globals.css
│   ├── utils/assetUrl.js          # Base-URL-safe public asset helper
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── eslint.config.js
```

## Scripts

```bash
npm install
npm run dev      # Start local dev server (http://localhost:5173/portfolio/)
npm run lint     # Run ESLint across src/
npm run build    # Build production bundle into dist/
npm run preview  # Preview dist/ locally
```

## GitHub Pages Deployment

> **Important:** The repository includes `.github/workflows/deploy.yml`, which builds `dist/` and deploys automatically on every push to `main`. In GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions** (if left on *Deploy from a branch*, GitHub Pages serves the raw unbuilt `index.html` instead of `dist/`).

## Asset Replacement

- **Profile photo:** See `public/images/profile/README.md`.
- **Project screenshots:** See `public/projects/README.md`.
- **Resume PDF:** Drop your PDF at `public/resume/Mareedu-Prudhvi-Raju-Resume.pdf` and set `resume.pdfUrl` in `src/data/profile.js`.

## Verified Links

- **GitHub:** https://github.com/prudhvimareedu
- **LinkedIn:** https://www.linkedin.com/in/prudhvi-mareedu-a79173314/
- **LeetCode:** https://leetcode.com/u/M_Prudhvi_/
- **CodeChef:** https://www.codechef.com/users/prudhvi1266
- **Smart Interviews:** https://smartinterviews.in/profile/22501a1266
- **Email:** prudhvimareedu89@gmail.com
