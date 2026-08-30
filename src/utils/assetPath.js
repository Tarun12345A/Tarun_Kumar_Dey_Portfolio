// Resolves a public asset path against Vite's configured `base` (see vite.config.js).
// This is required for GitHub Pages project sites, which are served from a
// subpath like /Tarun_portfolio/ rather than the domain root — a raw string
// like "/assets/resume.pdf" would otherwise 404 in production.
//
// Usage: asset("assets/resume/my-resume.pdf") -> "/Tarun_portfolio/assets/resume/my-resume.pdf"
// Pass paths WITHOUT a leading slash.
export function asset(path) {
  if (!path) return path;
  const base = import.meta.env.BASE_URL || "/";
  const trimmedBase = base.endsWith("/") ? base : `${base}/`;
  const trimmedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${trimmedBase}${trimmedPath}`;
}
