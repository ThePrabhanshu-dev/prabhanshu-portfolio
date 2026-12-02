/**
 * The site is exported as static files and hosted on GitHub Pages under
 * https://<user>.github.io/<repo>/ - so every internal asset path needs the
 * repository base path. Keeping it in one place avoids broken links.
 *
 * If the site is later hosted at a domain root (Vercel/Cloudflare), set this
 * to an empty string.
 */
export const SITE_BASE_PATH = "/prabhanshu-portfolio";

export const SITE_URL = `https://theprabhanshu-dev.github.io${SITE_BASE_PATH}`;

/** Prefix a root-relative path with the deployment base path. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${SITE_BASE_PATH}${path}`;
}