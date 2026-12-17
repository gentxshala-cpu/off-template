# Release stage: secure and client-ready

Run this after the design passes its Check step. The goal is a site you can
hand to a paying client with no security hole, no broken share card and no
legal gap. Don't change the design here. If a fix would change how the page
looks, keep the look and find another way to make the fix.

The kit has `headers/` (host configs), `templates/` (404, robots, sitemap,
security.txt, manifest, privacy outline, client handover) and
`check-release.mjs` (a static checker).

```
node release/check-release.mjs <site-folder> [--url https://site] [--overflow]
```

Run the checker before and after the release work. Fix every FAIL and read every WARN.

**This kit is not a penetration test.** It catches common mistakes in what
you ship to the browser. It cannot judge a server, a database or a store
backend.

---

## Which site type?

| Type | Examples | Do |
|---|---|---|
| **A. Static** | portfolio, small business, landing page, mailto or hosted form | this file only |
| **B. Static + checkout** | a few products, donations, bookings with payment | this file, then [ECOMMERCE.md](ECOMMERCE.md) §1–2, §5–7 |
| **C. Platform store** | Shopify, WooCommerce/WordPress, Squarespace/Wix Commerce | the client-ready parts of this file (§6–8) applied to the theme, then [ECOMMERCE.md](ECOMMERCE.md) §3, §5–7 |
| **D. Custom backend** | logins, accounts, your own API or database, a custom cart | this file plus all of [ECOMMERCE.md](ECOMMERCE.md), and a **professional security review before launch** |

If you're unsure, pick the higher tier. Steer clients away from D unless they
really need it: a hosted checkout (B) or a platform (C) moves most of the risk
and the card-data compliance work to a provider whose job that is.

## 0. Decide with the user (ask once, early)

| Decision | Default if they don't care |
|---|---|
| Host | Netlify or Cloudflare Pages (free, HTTPS, custom headers, forms). Avoid GitHub Pages for client sites because it allows no custom headers. |
| Domain | Ask for it. Until then use `https://example.com` and say so in the handover. The **client** registers and owns the domain. |
| Fonts | Self-host for EU/EEA clients or visitors. The Google Fonts CDN is fine elsewhere. |
| Contact | A `mailto:` link, or a hosted form (Netlify Forms, Formspree, Web3Forms, Basin). |
| Analytics | None, or a cookieless tool (Plausible, Fathom, Cloudflare Web Analytics, GoatCounter). |
| Legal pages | A privacy page always. An imprint (Impressum) if the client is a business in Germany or Austria, or for any shop selling into the EU. |

## 1. Restructure for a strict CSP

1. Move inline `<script>` code to `js/main.js` and load it with
   `<script src="js/main.js" defer>`. Replace `onclick=` and similar
   attributes with `addEventListener` in that file.
2. Move the `<style>` block to `css/styles.css` and turn `style="…"`
   attributes into classes. Then `style-src` doesn't need `'unsafe-inline'`.
   - If that's too much churn (a big page, many generated styles), keeping
     inline styles with `style-src 'unsafe-inline'` is an acceptable
     trade-off; write it down. Style injection is far less dangerous than
     script injection. **Never** put `'unsafe-inline'` or `'unsafe-eval'` in
     `script-src`.
   - If one small inline script has to stay (e.g. a theme toggle that must
     run before paint), allow it by hash. The checker prints its
     `'sha256-…'`. Hash it again after every edit.
3. SVG presentation attributes (`fill`, `stroke`) are fine. A `style`
   attribute inside an SVG still counts as an inline style.
4. JSON-LD (`<script type="application/ld+json">`) is data, and CSP doesn't block it.

## 2. Security headers

Copy the template for the host from `headers/` and set the CSP to what the
page actually loads. Recommended values (from the OWASP HTTP Headers Cheat
Sheet and MDN):

| Header | Value |
|---|---|
| Content-Security-Policy | see below |
| Strict-Transport-Security | `max-age=31536000; includeSubDomains` (add `preload` only when the client owns the whole domain and every subdomain will stay HTTPS-only) |
| X-Content-Type-Options | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` (open up only what the site uses; a checkout using the Payment Request API needs `payment=(self "https://js.stripe.com")` or similar) |
| X-Frame-Options | `DENY` (legacy; CSP `frame-ancestors 'none'` is the modern control. Send both.) |
| Cross-Origin-Opener-Policy | `same-origin` (use `same-origin-allow-popups` if a PayPal or other payment popup must talk back to the page) |

This is the baseline CSP for a static site that uses the Google Fonts CDN:

```
default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self';
form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none';
upgrade-insecure-requests
```

- Self-hosted fonts: remove both Google hosts.
- A hosted form that posts to another origin: add that origin to `form-action` (e.g. `https://formspree.io`).
- Embeds (YouTube, Vimeo, maps): add them, e.g. `frame-src https://www.youtube-nocookie.com`.
- Analytics (Cloudflare Web Analytics, Plausible): add the script host to
  `script-src` and the endpoint to `connect-src`.
- Payment providers (Stripe, PayPal, Shopify Buy Button): use the allowlists
  in [ECOMMERCE.md](ECOMMERCE.md) §2.
- Test before release. Send the same value as
  `Content-Security-Policy-Report-Only`, or load the page with the policy
  applied and read the console. It should show zero errors.
- **GitHub Pages, or any host without custom headers:** put the CSP in
  `<meta http-equiv="Content-Security-Policy" content="…">` as the first
  element in `<head>`. A meta CSP ignores `frame-ancestors`, `report-uri` and
  `sandbox`, and none of the other headers in the table can be set this way.
  See `headers/github-pages.md`.

## 3. Transport and secrets

- HTTPS everywhere. Every `src`, `href`, `srcset`, CSS `url()` and form
  `action` is `https://` or relative, never `http://` (mixed content). Force
  the HTTPS redirect at the host.
- Nothing secret goes to the browser: no API keys, tokens, SMTP passwords,
  `.env` files, `.git` folders, private notes, or source maps of private
  code. A static site has nowhere to keep a secret, so anything that needs one
  goes through a hosted service or a serverless function with environment
  variables. Keys that are public by design (Google Maps, Firebase web config,
  Stripe `pk_`) are fine only when restricted to the client's domain in the
  provider's console.

## 4. Third parties

- Default: no third-party scripts. Each one can read the page, track
  visitors and break the CSP.
- If the site needs one, pin an exact version (`lib@4.2.1`, never
  `@latest`), add `integrity="sha384-…" crossorigin="anonymous"` (SRI) and
  list its host in the CSP. Better still, download it and serve it from
  `'self'`. (Payment SDKs such as `js.stripe.com` are the exception: they
  must load from the provider and don't support SRI. See ECOMMERCE.md.)
- Fonts: the Google Fonts CDN sends each visitor's IP address to Google. A
  German court held this unlawful without consent (LG München, 3 O 17493/20,
  2022), and a wave of warning letters followed. **For EU clients or
  audiences, self-host the fonts.** Download the WOFF2 files (e.g. with
  google-webfonts-helper or Fontsource), add `@font-face` with
  `font-display: swap`, and preload the one or two most important files.
  Elsewhere the CDN is acceptable; record the choice in the handover.
- Embeds: use privacy modes (`youtube-nocookie.com`) or a click-to-load facade.

## 5. Links, forms, email, JS

- Give `target="_blank"` links `rel="noopener noreferrer"`.
- Contact forms (with no backend of your own):
  - Use a hosted service: Netlify Forms (`data-netlify="true"`), Formspree,
    Web3Forms or Basin. Never ship a PHP mail script you wrote or copied;
    `formmail.php`-style scripts are classic spam relays.
  - Add a honeypot field (hidden with CSS, `tabindex="-1"`,
    `autocomplete="off"`; on Netlify, `netlify-honeypot="bot-field"`). If
    spam arrives, turn on the service's spam filter, rate limit or a
    challenge (Cloudflare Turnstile, hCaptcha).
  - The form `action` must be `https://`. Label every field and use
    `type="email"`, `required` and `autocomplete`. Show a thank-you page,
    and link the privacy page next to the submit button.
- Email addresses: a plain `mailto:` link gets scraped. If the client minds,
  use a contact form, or assemble the address in `main.js` with a no-JS
  fallback like "name at domain dot com". Avoid CSS tricks that break copy-paste.
- JS: write text with `textContent` and build nodes with `createElement`.
  Never pass data from URLs, forms, storage or APIs to `innerHTML`,
  `outerHTML`, `insertAdjacentHTML` or `document.write`. Never use `eval`,
  `new Function` or `setTimeout("string")`.
- With a build tool or framework: commit the lockfile, run `npm audit` and
  fix the high-severity findings, remove unused packages, keep the framework
  on a supported version, and deploy only the build output folder, never the
  project root.

## 6. Housekeeping files (templates/)

- `404.html`: restyle the skeleton in the site's design (same fonts,
  colours and furniture), with a line of copy in the site's voice and a link
  home. Static hosts use `404.html` automatically; Apache and nginx need the
  line from the header template.
- `robots.txt`: allow everything and point to the sitemap. Don't list private
  paths in it; robots.txt is public, so listing them advertises them. Protect
  private pages with authentication, or don't upload them.
- `sitemap.xml`: every public page, as absolute URLs on the final domain.
- `.well-known/security.txt` (RFC 9116): `Contact` and `Expires` (less than a
  year ahead) are required. Use your own or the client's address, and add a
  renewal reminder to the handover.
- `site.webmanifest`: name, colours from the design's CSS variables, icons.

## 7. Client-ready

- **Head:** `<html lang>`, `<meta charset>`, viewport, a unique `<title>`
  (60 characters or fewer) and `meta description` (155 or fewer) on each
  page, `<link rel="canonical">` with the absolute URL, and
  `<meta name="theme-color">`.
- **Share cards:** `og:title`, `og:description`, `og:type`, `og:url`,
  `og:image` (absolute URL, 1200×630 PNG or JPG, under about 1 MB, made in
  the site's style), `og:image:alt` and `twitter:card=summary_large_image`.
  Social networks don't accept SVG as an OG image.
- **Icons:** `favicon.svg` (the design's mark; it can carry a dark-mode media
  query), a 32×32 `favicon.ico` fallback, a 180×180 `apple-touch-icon.png`,
  and a `site.webmanifest` with 192 and 512 px PNG icons. An SVG-only set is
  fine for a preview; add the PNGs before release.
- **Accessibility:** meaningful `alt` text (`alt=""` for decoration), one
  `h1`, landmarks (`header`, `nav`, `main`, `footer`), a skip link to `#main`
  that appears on focus, visible `:focus-visible` styles, AA contrast,
  `prefers-reduced-motion` respected, labelled form fields, everything
  reachable by keyboard.
- **Performance:** AVIF or WebP images with explicit `width` and `height`,
  `srcset`/`sizes`, `loading="lazy"` below the fold (never on the hero image),
  and `fetchpriority="high"` on the hero. Use `font-display: swap`, preload
  only the critical font, load scripts with `defer`, drop unused libraries,
  and compress SVGs.
- **Privacy:** a cookie banner is needed only for non-essential cookies or
  trackers (analytics that set cookies, ad pixels, embeds that set cookies).
  A static site with self-hosted fonts and cookieless analytics needs none.
  Don't add a banner "just in case", but do add one before any tracker loads.
- **Legal:** every client site gets a privacy page (see the template
  outline) that names the host, form service, analytics, fonts and embeds.
  Add an imprint/Impressum where the law requires one (Germany, Austria;
  check the client's country). Check licences for fonts (OFL is fine;
  commercial fonts need a web licence), icons, stock images and music in
  videos, and record them in the handover.
- **Handover:** fill in `templates/HANDOVER.md` for the client.

## 8. Pre-release checklist: all tiers

- [ ] `check-release.mjs` shows no FAIL; each WARN is fixed or explained in the handover
- [ ] No inline JS; `script-src` has no `'unsafe-inline'` or `'unsafe-eval'`
- [ ] Headers file for the chosen host is in place; CSP tested with zero console errors
- [ ] After deploy: a `--url` run shows all headers; the HTTPS redirect works; no mixed content
- [ ] No secrets, `.env`, `.git`, drafts or source files in the deploy folder
- [ ] Third-party scripts removed, or pinned + SRI + listed in the CSP
- [ ] Font hosting decided (self-hosted for EU)
- [ ] `target="_blank"` links have `rel="noopener noreferrer"`
- [ ] Form posts over HTTPS to a hosted service with a honeypot; privacy link next to it; a test submission arrived
- [ ] No `innerHTML` or `eval` with dynamic data
- [ ] Title, description, canonical, OG/Twitter tags and an OG image (PNG/JPG) on every page
- [ ] Favicon set + manifest; theme-color
- [ ] 404 page in the site's design; robots.txt; sitemap.xml; security.txt with a future Expires date
- [ ] Placeholder domain (`example.com`) replaced everywhere
- [ ] Alt text, lang, landmarks, skip link, focus styles, reduced motion, contrast
- [ ] Images sized and compressed; fonts use `swap`; nothing render-blocking except CSS
- [ ] No horizontal overflow at 360 and 1440 px (`--overflow`)
- [ ] Cookie banner only if there are non-essential cookies or trackers; analytics is cookieless or consented
- [ ] Privacy page (and imprint where required); licences recorded
- [ ] Phone number or address on the page only with the client's explicit OK
- [ ] The client owns the domain, hosting and any payment accounts; you have delegated access
- [ ] HANDOVER.md filled in and sent
- [ ] Tiers B–D: the tier checklist in [ECOMMERCE.md](ECOMMERCE.md) §8 is done
