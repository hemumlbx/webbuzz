# WebBuzz: webbuzz.ca

Company website for **WebBuzz Inc.**: web apps, websites, AI automation and SEO since 2003, with 1,400+ websites built.

## Stack

- **Next.js 16** (App Router, static pages) + **React 19** + **Tailwind CSS 4**
- **Convex**: stores contact form enquiries (`convex/leads.ts`), Insights articles (`convex/insights.ts`) and the admin login (Convex Auth, `convex/auth.ts`)
- **Vercel**: hosting; pushes to `main` deploy to production
- **GitHub**: `hemumlbx/webbuzz`

## Development

```bash
npm install
npx convex dev      # first run writes .env.local (CONVEX_DEPLOYMENT, NEXT_PUBLIC_CONVEX_URL)
npm run dev         # http://localhost:3000
```

## Deploys

Vercel runs `scripts/vercel-build.sh`. In production, when `CONVEX_DEPLOY_KEY` is set,
it runs `npx convex deploy --cmd "npm run build"` so Convex functions ship with the site,
then `npx convex run insights:syncCards`, which keeps the `insightCards` summary table (articles
without their bodies, used by every list read) in line with `insights`. It is safe to run any time
and writes nothing when already in sync. Preview builds prerender only three articles, because they
read the production database; the rest render on first visit.

Vercel environment variables (production):

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_CONVEX_URL` | Convex production URL |
| `CONVEX_DEPLOY_KEY` | Convex production deploy key |
| `NEXT_PUBLIC_SITE_URL` | `https://webbuzz.ca` |

`webbuzz.ca` is the canonical domain; `www.webbuzz.ca` redirects to it (Vercel domain settings). In Cloudflare, the `www` record must be DNS-only (grey cloud) or SSL mode "Full", otherwise Cloudflare's Flexible SSL causes a redirect loop.

## Content & SEO

- Site copy, services, portfolio and FAQs live in `src/lib/site.ts`.
- Each service has its own page at `/services/<slug>` with Service, FAQ and breadcrumb structured data.
- `sitemap.xml`, `robots.txt`, the web manifest and the Open Graph image are generated from `src/app`.
- Old URLs from the classic ASP site and the 2026 static site redirect permanently via `src/proxy.ts`.

## Admin panel (`/admin`)

Sign in at `webbuzz.ca/admin` to:

- **Enquiries**: read contact form submissions, mark them new / contacted / won / closed, add private notes, reply by email or delete.
- **Insights**: create, edit, publish, unpublish and delete articles (Markdown editor with preview).
- **Account**: change the admin password.

There is exactly one admin account. To create it on a deployment:

1. In the Convex dashboard (Settings → Environment Variables) set `ADMIN_SIGNUP_OPEN` to `true`.
2. Open `/admin`; it shows "Create the admin account". Choose a username and a strong password.
3. Delete `ADMIN_SIGNUP_OPEN` again. Sign-up stays closed even if you forget, because only one account can ever exist.

## Insights (`/insights`)

Practical guides on AI and web apps, stored in the `insights` table and managed in `/admin`.
Pages are cached and refreshed every 5 minutes, so edits appear on the live site shortly after saving.

About 65 starter articles ship in `convex/insightsSeed/` (AI for small business, Web apps, Future of tech).
After deploying, open **Admin → Insights** and click **Import starter articles**; run it again whenever new
starter articles are added. Import never overwrites articles that already exist, so edits made in the admin are safe.

If Convex is unreachable (not configured, paused or over its plan limits), `/insights` serves the bundled
starter articles instead of an empty page, so the section stays up. Admin edits reappear once Convex is back.
