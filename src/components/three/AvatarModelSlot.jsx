/**
 * Future-ready 3D character model integration slot for React Three Fiber.
 *
 * When a genuine rigged/static .glb or .gltf model is available:
 * 1. Place the asset in `public/models/developer-avatar.glb`
 * 2. Set `avatar.model3dUrl` in `src/data/profile.js`
 * 3. Install `@react-three/drei` (for `useGLTF` & `OrbitControls`)
 * 4. Replace the placeholder return below with the loaded `<primitive object={scene} />`.
 *
 * Keeping this slot separate prevents us from faking 360-degree rotation on a flat PNG
 * while preserving a clean upgrade path for true 3D character geometry later.
 */
export function AvatarModelSlot({ modelUrl }) {
  if (!modelUrl) return null;
  return null;
}
