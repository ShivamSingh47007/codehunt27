// Helpers for hosting under a sub-path (GitHub Pages serves this site at
// /<repo-name>/). NEXT_PUBLIC_BASE_PATH is set by next.config.mjs for the static
// build and is empty everywhere else, so these are no-ops in dev / on a server.

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** True when built as a static site (no API routes available). */
export const IS_STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === '1';

/**
 * Prefixes root-relative URLs ("/assets/x.jpg", "/api/...") with the base path.
 * Absolute URLs, protocol-relative URLs, data/blob URLs and "#hash" links are untouched.
 * next/link and next/navigation already handle the base path themselves.
 */
export function withBase(url) {
  if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return url;
  if (BASE_PATH && (url === BASE_PATH || url.startsWith(`${BASE_PATH}/`))) return url;
  return `${BASE_PATH}${url}`;
}
