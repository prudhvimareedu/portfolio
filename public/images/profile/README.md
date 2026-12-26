# Profile Portrait & Avatar Replacement Guide

The hero section currently displays the temporary 3D-style cartoon developer illustration at:

```text
public/images/developer-avatar.png
```

If `developer-avatar.png` is missing or fails to load, `HeroAvatarStage.jsx` automatically falls back to `public/images/profile/avatar-placeholder.svg`.

## How to replace it with your real photograph

1. Export a crisp portrait photo (recommended: **1:1 square**, at least `900×900px`, PNG or WebP).
2. Overwrite `public/images/developer-avatar.png` (and remove or update `developer-avatar.webp`, or set `avatar.webpSrc: null` in `src/data/profile.js`).
3. Set `isPlaceholder: false` and update `alt` in `src/data/profile.js`.
4. Commit and push — no hero component edits required.

## Optional: Future True 3D Character Model (`.glb` / `.gltf`)

To mount a genuine 360-degree rotatable 3D mesh instead of the raster image:
1. Place the model at `public/models/developer-avatar.glb`.
2. Set `avatar.model3dUrl` in `src/data/profile.js`.
3. Complete the loader inside `src/components/three/AvatarModelSlot.jsx`.

## Optional: Direct Resume PDF Download

Drop your PDF at `public/resume/Mareedu-Prudhvi-Raju-Resume.pdf` and set `resume.pdfUrl` in `src/data/profile.js`. Until then, **Download Resume** opens a printable preview generated strictly from your verified portfolio data.
