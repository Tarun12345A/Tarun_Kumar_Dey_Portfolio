// ============================================================================
// Contact form email delivery — powered by Formspree (https://formspree.io)
// ============================================================================
// Formspree is a free service that forwards form submissions to your inbox
// with zero backend code and no secret keys committed to the repo.
//
// SETUP (5 minutes, one-time):
//   1. Go to https://formspree.io and sign up (free tier: 50 submissions/month).
//   2. Click "New Form", name it anything (e.g. "Portfolio Contact"),
//      and set the destination email to your inbox.
//   3. Formspree gives you an endpoint that looks like:
//        https://formspree.io/f/xxxxxxxx
//   4. Create a file named ".env" in the project root (same folder as
//      package.json — copy .env.example to get started) containing:
//        VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
//   5. Restart the dev server (npm run dev) so Vite picks up the new
//      variable, or just re-run "npm run deploy" for production.
//   6. Submit the form once from your live site — Formspree emails you a
//      one-time confirmation link you must click to activate the form.
//
// IMPORTANT for GitHub Pages: .env is gitignored (correctly — it's meant for
// local secrets), which means it does NOT get committed or deployed. Vite
// "bakes" VITE_ prefixed variables into the built JS at build time, so you
// must have the .env file present locally when you run "npm run deploy"
// (which runs the build for you). There's no secret exposure risk here —
// this endpoint is safe to be public even if someone views the built JS,
// since Formspree only accepts POSTs and forwards to your verified email.
//
// Until this is configured, the form shows a clear on-screen message asking
// visitors to email you directly — it will NOT silently fail or pretend
// to send mail it can't send.
export const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || "";
