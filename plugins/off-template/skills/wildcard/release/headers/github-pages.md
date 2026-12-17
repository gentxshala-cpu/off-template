# GitHub Pages: no custom headers

GitHub Pages ignores `_headers`, `.htaccess` and `vercel.json`. Prefer
Netlify or Cloudflare Pages for client sites, and never use GitHub Pages for
anything with a checkout. If the client insists:

**Can do**
- Settings → Pages → tick **Enforce HTTPS** (redirects HTTP to HTTPS).
- CSP as a meta tag, as the first element in `<head>` on every page:
  ```html
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; form-action 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests">
  ```
- Referrer policy as a meta tag:
  `<meta name="referrer" content="strict-origin-when-cross-origin">`
- `404.html` in the repo root is used automatically.

**Can't do**
- `frame-ancestors` (a meta CSP ignores it) or `X-Frame-Options`, so the site
  can be framed (clickjacking). That's a low risk for a site with no logins
  or forms.
- Your own `Strict-Transport-Security` value, `X-Content-Type-Options`,
  `Permissions-Policy`, `Cross-Origin-Opener-Policy` or cache headers.
- CSP violation reports (`report-uri`/`report-to`).

**Workaround:** put the domain on Cloudflare (free) and add the headers with a
Transform Rule (Rules → Transform Rules → Modify Response Header). Or move the
site to Cloudflare Pages, which deploys from the same GitHub repo.
