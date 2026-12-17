# Your website: handover notes

**Site:** https://example.com
**Launched:** YYYY-MM-DD · **Built by:** YOUR NAME, YOUR EMAIL

## What you have
- Pages: Home, …, Privacy, 404 (shown for broken links)
- Style: SHORT DESCRIPTION. Colours and fonts are set at the top of `css/styles.css`.
- Hosting: HOST (plan: free/…). Deploys from: GIT REPO / drag-and-drop folder.
- Contact: mailto link / FORM SERVICE (messages go to EMAIL).
- Shop/checkout (if any): PROVIDER; prices are managed in PROVIDER DASHBOARD.

## Accounts (you own these)
| Service | Purpose | Login email (yours) | 2FA on | My access |
|---|---|---|---|---|
| Domain registrar | example.com | | ☐ | none / delegated |
| Hosting | serves the site | | ☐ | team member |
| Form service | contact form | | ☐ | |
| Payment provider | payments | | ☐ | developer role |
| Analytics | visitor counts | | ☐ | |
| Email (SPF/DKIM/DMARC set) | | | ☐ | |

Turn on two-factor authentication everywhere, and keep auto-renew on for the domain.

## Security, in plain words
- The site uses HTTPS and strict browser security settings (in `_headers` /
  `vercel.json` / `.htaccess`). If you add a new outside service (a chat
  widget, booking tool, video embed, analytics), it may be blocked until the
  "Content-Security-Policy" line is updated. Ask me first.
- There are no passwords or secret keys in the site's files. Keep it that way.
- Fonts are SELF-HOSTED / LOADED FROM GOOGLE FONTS. (Self-hosted means no
  visitor data goes to Google.)
- Cookies: NONE / LIST. That's why there is / isn't a cookie banner.

## Things with a date
- [ ] Domain renews: YYYY-MM-DD
- [ ] `/.well-known/security.txt` expires: YYYY-MM-DD (update the date once a year)
- [ ] Privacy page reviewed: once a year, or whenever you add a service
- [ ] Copyright year in the footer: updates automatically / edit yearly

## Licences
| Asset | Source | Licence |
|---|---|---|
| Fonts: NAME, NAME | Google Fonts | SIL Open Font License (free for commercial use) |
| Images | yours / STOCK SITE | |

## Script inventory (sites with checkout)
Every outside script the site loads, and why. Any new one needs a review first.
| Script | Pages | Why |
|---|---|---|

## Known limits / to do
- Placeholder domain `example.com` used in: robots.txt, sitemap.xml,
  canonical and share tags. Replace it once the domain is final.
- …

## Changing things
- Text and images: EDIT HOW (CMS / send to me / edit HTML).
- Maintenance: INCLUDED UNTIL / HOURLY RATE / NOT INCLUDED.
- Backups: WHERE (Git repo / host backups), last restore test YYYY-MM-DD.
