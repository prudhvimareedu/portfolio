/**
 * Resolves a public-directory relative asset path against Vite's configured base URL
 * so assets work identically on localhost and on GitHub Pages (/portfolio/).
 */
export function assetUrl(relativePath) {
  if (!relativePath) return '';
  if (/^(https?:|data:|blob:)/.test(relativePath)) return relativePath;
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}
