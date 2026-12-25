# Profile Portrait Replacement Guide

The portfolio currently uses `avatar-placeholder.svg` as a clean temporary developer graphic so the layout works out of the box (no cartoon/portrait file existed in the original repository).

## How to replace it with your real photograph

1. Export a crisp portrait photo (recommended: **4:5 or square**, at least `800×960px`, WebP or JPG, under 250 KB).
2. Save it inside this folder as:
   ```text
   public/images/profile/profile-photo.webp
   ```
   (or `.jpg` / `.png`).
3. Open `src/data/profile.js` and update `avatar`:
   ```js
   avatar: {
     src: 'images/profile/profile-photo.webp',
     fallbackSrc: 'images/profile/avatar-placeholder.svg',
     alt: 'Mareedu Prudhvi Raju — Software Developer',
     isPlaceholder: false,
   },
   ```
4. Commit and push — GitHub Actions automatically rebuilds and deploys the updated portrait.

If the configured image ever fails to load, `ProfileVisual.jsx` automatically falls back to `avatar-placeholder.svg`.
