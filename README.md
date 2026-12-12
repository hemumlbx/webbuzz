# WebBuzz: webbuzz.ca

Company website for **WebBuzz Inc.**: web apps, websites, AI automation and SEO since 2003, with 1,400+ websites built.

## Stack

- **Next.js 16** (App Router, static pages) + **React 19** + **Tailwind CSS 4**
- **Convex**: stores project enquiries from the contact form (`convex/leads.ts`)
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
it runs `npx convex deploy --cmd "npm run build"` so Convex functions ship with the site.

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

## Enquiries

Contact form submissions are saved to the `leads` table in Convex.
View them in the Convex dashboard (production deployment → Data → `leads`).
