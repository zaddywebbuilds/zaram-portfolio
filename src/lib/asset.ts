/**
 * Prefix a public-folder path with the deployment base path.
 *
 * Next.js rewrites `next/link` and `next/image` for `basePath`, but not a raw
 * `src` string and not a URL handed to three.js, so those go through here.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) =>
  path.startsWith("/") ? `${BASE}${path}` : path;
