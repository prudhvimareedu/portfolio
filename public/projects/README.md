# Project Visual Assets

No project screenshots were present in the original repository, so each project currently renders a bespoke abstract technical visual via `src/components/ProjectVisual.jsx`.

## How to add real screenshots later

1. Save screenshots in this directory (recommended **16:10** aspect ratio, WebP/PNG, `1280×800px`):
   - `public/projects/sla-autoscaler.webp`
   - `public/projects/sign-language-rsa.webp`
2. Add the path to `image` in the matching project entry in `src/data/projects.js`:
   ```js
   image: 'projects/sla-autoscaler.webp',
   ```
3. `ProjectVisual.jsx` will automatically display your real screenshot instead of the abstract architecture preview.
