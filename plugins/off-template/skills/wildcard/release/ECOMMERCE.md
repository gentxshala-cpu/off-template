# Release tiers B–D: checkout, platform stores, custom backends

Read [RELEASE.md](RELEASE.md) first; everything there still applies. This file
adds what changes once money, customer accounts or a server are involved.

**The rule for freelancers:** don't touch card data, and don't build what a
provider already secures for a living. Hosted checkout or a platform keeps the
client in the lightest PCI DSS scope and keeps the liability off you.

---

## 1. Payments (tiers B–D)

- **Never let card numbers touch the client's pages or servers.** Use a hosted checkout:
  - Static site with a few products: **Stripe Payment Links** or **Stripe
    Checkout** (redirect), **PayPal** buttons, **Lemon Squeezy** or
    **Paddle** (merchant of record; they also handle EU VAT), or **Snipcart**
    (a cart for static sites).
  - Platform stores: **Shopify Checkout** or **WooCommerce + Stripe/PayPal
    gateways** that use hosted or iframed fields, never a plugin that posts
    raw card fields to WordPress.
- With a full redirect, or with the provider's own iframe fields (Stripe
  Elements, PayPal), the merchant usually qualifies for **SAQ A**, the
  lightest PCI DSS self-assessment. If your own form collects the card
  number, the client is in SAQ A-EP or SAQ D. Don't go there.
- **PCI DSS v4.0.1 scripts rule:** requirements 6.4.3 (an inventory of every
  script on the payment page, each authorised and integrity-checked) and
  11.6.1 (detecting changes to the page and its headers) are mandatory since
  31 March 2025 for SAQ A-EP/D merchants. SAQ A merchants are exempt from them
  but must confirm their site **is not susceptible to attacks from scripts**
  that could affect the e-commerce system. In practice: a strict CSP, no
  third-party scripts beyond the payment provider's own on pages that start
  checkout, and the inventory the checker prints (`Script inventory`). Keep
  that list in the handover. The PCI SSC FAQ on SAQ A eligibility is the
  authority here.
- **Prices and totals come from the server or the provider, never the
  browser.** With Payment Links or Checkout Sessions, the price lives in the
  Stripe dashboard or is created server-side from a product ID. A hidden
  `<input name="price">` is an invitation to pay €0.01.
- **Webhooks** (order paid, refund): verify the signature with the provider's
  SDK (`Stripe-Signature` with the endpoint secret; PayPal's verify-webhook
  API), reject old timestamps, and make the handler idempotent (the same event
  may arrive twice). Fulfil orders from webhooks, not from the "thank you" page
  redirect, which anyone can open.
- Use test mode end to end before going live, then do one real low-value
  purchase and refund it.
- Payment and payout accounts are opened **by the client, in the client's
  name**. You get a team or developer role, never their owner login.

## 2. CSP and headers with payment providers

Add only the provider you use. These are starting points; confirm them
against the provider's current docs and test with zero console errors.
Loading a provider's script on every page is optional: load it only on pages
that start checkout.

| Provider | Add to CSP |
|---|---|
| Stripe Payment Links / Checkout (redirect only) | nothing: a plain link to `https://buy.stripe.com/…` or a server redirect. Add `form-action https://checkout.stripe.com` if a form posts there. |
| Stripe.js / Elements | `script-src https://js.stripe.com https://*.js.stripe.com`; `frame-src https://js.stripe.com https://*.js.stripe.com https://hooks.stripe.com`; `connect-src https://api.stripe.com` (Stripe security guide) |
| Stripe embedded Checkout | the Stripe.js row plus `https://checkout.stripe.com` in `script-src`, `frame-src` and `connect-src`; `img-src https://*.stripe.com` |
| PayPal JS SDK buttons | `script-src https://www.paypal.com`; `frame-src https://www.paypal.com https://*.paypal.com`; `connect-src https://www.paypal.com https://*.paypal.com`; `img-src https://*.paypalobjects.com`; COOP `same-origin-allow-popups` |
| Shopify Buy Button (on a static site) | `script-src https://sdks.shopifycdn.com`; `connect-src https://<store>.myshopify.com`; `img-src https://cdn.shopify.com`; the checkout opens on Shopify |
| Snipcart | `script-src https://cdn.snipcart.com`; `style-src https://cdn.snipcart.com`; `connect-src https://app.snipcart.com https://payment.snipcart.com`; `frame-src https://payment.snipcart.com` |
| Lemon Squeezy overlay | `script-src https://assets.lemonsqueezy.com`; `frame-src https://*.lemonsqueezy.com` |

- Payment SDKs must load from the provider (they update for security) and
  can't carry SRI. Never self-host or pin them.
- Keep `frame-ancestors 'none'` on your pages. Provider iframes live inside
  your page, so that's unaffected.
- Shopify and WooCommerce themes: you control few or no headers on Shopify.
  On WooCommerce, set headers at the host, a security plugin, or Cloudflare,
  and expect to need `'unsafe-inline'` for scripts (WordPress and plugins
  inject inline JS). Then at least keep `object-src 'none'`, `base-uri 'self'`,
  `frame-ancestors 'none'` and the other headers.

## 3. Platform stores (tier C)

**How the Wildcard design gets there**
- **Shopify:** build a custom theme (Online Store 2.0 Liquid: `sections/`,
  `blocks/`, `config/settings_schema.json`), with the design's CSS variables
  mapped to theme settings so the client can change colours safely. Start
  from Dawn or Horizon (Shopify's reference themes) and restyle; don't buy a
  theme and fight it. **Headless** (Hydrogen, or a static site with the
  Storefront API or Buy Button) only when the client needs a custom front end
  and will pay for its upkeep.
- **WooCommerce:** a block theme (`theme.json` + templates) or a child theme
  of a maintained theme. Put the design's tokens in `theme.json`. Headless
  WordPress is rarely worth it for a small shop.
- Squarespace and Wix: custom CSS on top of a template only; the platform
  handles security. Do the client-ready checks and the legal pages.

**Shopify hardening**
- The owner account belongs to the client. Use a collaborator account
  (collaborator request code) for yourself, not a shared password.
- Two-step authentication required for every staff and collaborator account.
- Staff get the least permissions they need; remove ex-staff the day they leave.
- Apps: install few, from known developers. Read the permissions each asks
  for (customer data, orders, theme edit), remove unused ones (they keep
  access and scripts), and re-check after big app updates.
- Theme code: no API secrets in Liquid or theme JS. Use `| escape` on
  anything user-controlled. Avoid third-party scripts in `theme.liquid`, and
  note that checkout extensibility replaced `checkout.liquid` for
  customisation.
- Keep a duplicate of the live theme before every change (Themes → Duplicate).

**WooCommerce / WordPress hardening**
- **Managed WordPress hosting** (automatic core updates, daily backups,
  malware scanning, a WAF) is worth the money; cheap shared hosting is how
  shops get hacked.
- Keep core, theme and plugins updated (auto-update minor releases; check
  majors on staging). Vet plugins: actively maintained, many installs,
  recently updated, no nulled or "free premium" copies. Delete inactive ones.
- Admin: unique admin username (never `admin`), strong passwords, 2FA, limit
  login attempts, ideally an admin path allowlist or Cloudflare Access.
  Disable XML-RPC unless Jetpack or an app needs it. Set
  `DISALLOW_FILE_EDIT` to true in `wp-config.php`.
- WAF: a host WAF, Cloudflare, or a reputable security plugin (Wordfence,
  Solid Security); one of these, not three.
- File permissions: directories 755, files 644, `wp-config.php` 600 or 640;
  no world-writable files; block PHP execution in `wp-content/uploads`.
- Backups: daily, kept off-server, and **test a restore** before launch.
- Staging site for updates; never edit live.

## 4. Custom backend (tier D)

Only if the client really needs it, and with a **professional security
review or penetration test before launch**. Minimum bar (OWASP Top 10, ASVS level 1):

- **Auth:** prefer a provider (Auth0, Clerk, Supabase Auth, Firebase Auth)
  over rolling your own. If you build it, hash passwords with Argon2id or
  bcrypt, rate-limit and lock out login and reset, use single-use expiring
  reset tokens, and offer MFA for admins.
- **Sessions:** cookies `Secure; HttpOnly; SameSite=Lax` (or `Strict`), with a
  `__Host-` prefix, rotated on login, short expiry for admin; no tokens in
  `localStorage`.
- **CSRF:** tokens on state-changing requests (or SameSite plus origin
  checks); never change state on GET.
- **Access control:** check on the server, per request, that this user may
  touch this object (order IDs in URLs are the classic IDOR bug).
- **Input:** validate on the server with an allowlist and schema (Zod,
  Pydantic); parameterised queries or an ORM, never string-built SQL; encode
  output in templates; limit upload type and size and store uploads outside
  the web root.
- **Rate limiting** on login, sign-up, forms, search and any endpoint that
  sends email or costs money.
- **Secrets** in the host's environment variables or secret manager, never
  in the repo; `.env` in `.gitignore`; rotate if ever committed.
- **Dependencies:** lockfile, `npm audit` / `pip-audit`, Dependabot or
  Renovate, a supported runtime version.
- **Database:** an app user with least privilege (no superuser, no DROP),
  not reachable from the internet, encrypted backups, restore tested.
- **Logging:** log logins, failures, admin actions and payment events with no
  passwords, tokens or card data in logs; alerts on spikes; errors shown to
  users carry no stack traces.
- Security headers from RELEASE.md §2 on every response, including API and
  error responses.

## 5. Customer data and the law (tiers B–D)

Not legal advice; point the client to a local lawyer or a generator service
(iubenda, Termly, or a Trusted Shops/IT-Recht Kanzlei style service for
Germany) for the final texts.

- **GDPR applies when you sell to people in the EU/EEA**, wherever the
  business is. A shop in Kosovo shipping to Germany is covered, and so is a
  US client with EU customers.
  - Privacy policy naming every processor: host, platform, payment provider,
    email and newsletter tool, analytics, shipping company, form service.
  - **Data minimisation:** ask only what fulfilment needs (no birth date,
    no phone number unless the courier needs it). Set retention periods.
  - **Consent** for marketing email (unticked box, double opt-in) and for
    non-essential cookies and trackers (analytics with cookies, Meta/TikTok
    pixels, retargeting). The consent banner must block those scripts until
    consent and offer "Reject" as easily as "Accept".
  - **Processor agreements (DPAs):** Stripe, Shopify, PayPal and the big
    hosts offer them in their dashboards; the client accepts them.
  - A way to handle access and deletion requests, and a breach plan
    (report within 72 hours).
  - Customer and order exports are personal data: don't email them around or
    keep them on your laptop after handover.
- **Shop legal pages** (linked in the footer and at checkout):
  - Terms and conditions (terms of sale)
  - Returns and refund policy; for EU consumers, the **14-day right of
    withdrawal** and a model withdrawal form, plus its exceptions
    (personalised goods, opened hygiene items, digital content once
    downloaded with consent)
  - Shipping: countries, costs, delivery times, who pays duties
  - Imprint/legal notice: company name, address, contact, registration and
    VAT number (required in the EU for commercial sites; Germany and Austria
    are strict)
  - Prices shown with VAT where selling to consumers; the order button says
    "Order with obligation to pay" or equivalent in the EU
  - Privacy policy and cookie policy

## 6. Operations (tiers B–D, and worth it for A)

- **Ownership at handover:** the **client owns** the domain registrar
  account, hosting, payment provider, platform store, email and analytics
  accounts, with their own email address and 2FA. You hold delegated or
  collaborator access, removed or kept by written agreement. List every
  account in HANDOVER.md.
- **Backups:** automatic daily backups (platform, host or plugin), stored
  off-site, retention of 30 days or more, and **one restore test before
  launch**. Static sites: the Git repo is the backup; make sure the client
  has a copy.
- **Uptime monitoring:** a free monitor (UptimeRobot, Better Stack, Cloudflare
  health checks) alerting the client and you; SSL expiry alerts too.
- **Domain and DNS security:** registrar 2FA, **transfer lock** on,
  auto-renew on with a valid card, WHOIS privacy, DNSSEC if the registrar
  supports it, and no dangling DNS records pointing at deleted services
  (subdomain takeover).
- **Email authentication** so order and contact emails arrive and can't be
  spoofed: **SPF** (one record listing every sender: the mailbox provider,
  store, newsletter tool), **DKIM** enabled for each sender, **DMARC**
  starting at `p=none` with reports, moving to `p=quarantine` once reports
  are clean. Google and Yahoo require this for bulk senders.
- **Updates:** who updates what, and how often (a monthly WordPress update
  window; Shopify apps reviewed quarterly). Offer a maintenance retainer or
  hand it over explicitly in writing.
- **Incident plan:** whom to call, how to put up a maintenance page, how to
  restore from backup, how to rotate passwords and API keys.

## 7. What the checker can and can't do here

`check-release.mjs` lists every third-party script per page (`Script
inventory`), flags forms posting over `http://`, card-like input fields on your
own pages, secrets in client code and missing headers. It can't see a
platform admin, a backend, webhooks, server configuration or legal text. For
tier D, budget for a professional review.

## 8. Tier checklists

**B. Static + checkout**
- [ ] Hosted checkout or provider iframe fields; no card inputs in our HTML
- [ ] Prices defined in the provider dashboard or server-side, never in a hidden input
- [ ] Webhooks (if any) verify signatures, idempotent, fulfil from webhook not redirect
- [ ] CSP allowlist for the provider only, provider script only on checkout pages; zero console errors
- [ ] Script inventory for checkout pages saved in the handover (PCI SAQ A eligibility)
- [ ] Test-mode purchase, then one live purchase and refund
- [ ] Terms, returns/withdrawal, shipping, privacy, imprint pages linked in footer and checkout
- [ ] Payment account opened and owned by the client; DPA accepted

**C. Platform store (Shopify / WooCommerce)**
- [ ] Design shipped as a custom theme (or child/block theme); the live theme duplicated as a backup
- [ ] Client owns the store; you are collaborator/staff with least privilege; 2FA for all
- [ ] Apps/plugins: few, vetted, permissions reviewed, unused removed
- [ ] WooCommerce: managed host, auto-updates, WAF, admin 2FA, XML-RPC off, `DISALLOW_FILE_EDIT`, permissions 755/644, staging
- [ ] Daily off-site backups; restore tested
- [ ] Payment via hosted/iframed gateway; test and live purchase done
- [ ] Legal pages and cookie consent that actually blocks trackers
- [ ] SPF/DKIM/DMARC for the store's sending domain; test order email delivered

**D. Custom backend**
- [ ] All of B or C as applicable
- [ ] Auth via provider or Argon2id/bcrypt + rate limit + MFA for admins
- [ ] Session cookies Secure/HttpOnly/SameSite; CSRF protection; server-side authorisation per object
- [ ] Server-side validation, parameterised queries, upload limits
- [ ] Secrets in env vars; none in repo history
- [ ] Dependency scanning on; runtime supported
- [ ] Least-privilege DB user; DB not public; backups + restore test
- [ ] Logging and alerting without sensitive data
- [ ] Professional security review / pentest done and findings fixed

**All of B–D: operations**
- [ ] Domain: client-owned, registrar 2FA, transfer lock, auto-renew
- [ ] Uptime and SSL-expiry monitoring alerting the client
- [ ] Account ownership table filled in HANDOVER.md
- [ ] Maintenance responsibility agreed in writing
