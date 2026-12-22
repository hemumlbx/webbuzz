import { NextResponse, type NextRequest } from "next/server";

/**
 * Old webbuzz.ca links (classic ASP site on IIS, case-insensitive) and the
 * 2026 static pages → their pages on the new site, in one permanent redirect.
 */
const EXACT: Record<string, string> = {
  "/": "/", // e.g. /Default.asp
  "/index.html": "/",
  "/index.htm": "/",
  "/about.html": "/about",
  "/services.html": "/services",
  "/portfolio.html": "/work",
  "/contact.html": "/contact",
  "/contactus": "/contact",
  "/feedback": "/contact",
  "/privacy": "/privacy",
  "/terms": "/terms",
  "/sitemap": "/sitemap.xml",
  "/pages/about-webbuzz.htm": "/about",
  "/pages/welcome.htm": "/",
  "/pages/webbuzz-services.htm": "/services",
  "/pages/why-site-builder.htm": "/services/website-design",
  "/pages/cms-demo.htm": "/services/website-design",
  "/pages/the-best-content-management-system.htm": "/services/website-design",
  "/pages/talking-websites.htm": "/services/website-design",
  "/pages/seo.htm": "/services/seo",
  "/pages/search-engine-optimization.htm": "/services/seo",
  "/pages/web-hosting.htm": "/services/hosting-maintenance",
  "/pages/domain-registration.htm": "/services/hosting-maintenance",
  "/pages/webmail.htm": "/services/hosting-maintenance",
  "/pages/catalog.htm": "/services/ecommerce",
  "/pages/paypal.htm": "/services/ecommerce",
  "/pages/privacy-policy.htm": "/privacy",
  "/pages/terms-of-use.htm": "/terms",
  "/pages/service-agreement.htm": "/terms",
  "/pages/frequest-ask-questions.htm": "/#faq",
  "/pages/webbuzz-careers.htm": "/about",
  "/pages/webbuzz-blog.htm": "/insights",
};

const PREFIX: [RegExp, string][] = [
  [/^\/news(\/|$)/, "/services/seo"],
  [/^\/(pages|basket|events|client|concepts|construction|docs)(\/|$)/, "/"],
  [/\.(asp|aspx|htm|html)$/, "/"],
];

export function proxy(req: NextRequest) {
  const lower = req.nextUrl.pathname.toLowerCase().replace(/\/(default\.asp)?$/, "") || "/";
  let target = EXACT[lower];
  if (!target) {
    for (const [re, to] of PREFIX) if (re.test(lower)) { target = to; break; }
  }
  // Already on the right page (e.g. /privacy exists on both sites): no redirect.
  if (!target || target === req.nextUrl.pathname) return;
  const url = req.nextUrl.clone();
  const [path, hash] = target.split("#");
  url.pathname = path;
  url.search = "";
  url.hash = hash ? `#${hash}` : "";
  return NextResponse.redirect(url, 308);
}

export const config = {
  // Everything except Next.js internals and static assets.
  matcher: ["/((?!_next|api|icon\\.svg|opengraph-image|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|[^?]*\\.(?:css|js|png|jpe?g|gif|webp|svg|ico|woff2?|txt|xml)$).*)"],
};
