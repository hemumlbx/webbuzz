import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/ui";
import { getInsights, INSIGHT_CATEGORIES } from "@/lib/insights";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Insights: Practical Guides to AI, Web Apps and the Future of Tech",
  description:
    "Plain-English guides for Canadian business owners on AI chatbots, AI automation, custom web apps and the technology shifts ahead: what they do, what they cost to run and how to get them right.",
  alternates: { canonical: "/insights" },
};

function anchor(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default async function InsightsPage() {
  const insights = await getInsights();
  const categories = [
    ...INSIGHT_CATEGORIES,
    ...new Set(insights.map((i) => i.category).filter((c) => !(INSIGHT_CATEGORIES as readonly string[]).includes(c))),
  ].filter((c) => insights.some((i) => i.category === c));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Insights", path: "/insights" }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "WebBuzz Insights",
            url: `${SITE.url}/insights`,
            hasPart: insights.map((i) => ({ "@type": "Article", headline: i.title, url: `${SITE.url}/insights/${i.slug}` })),
          },
        ]}
      />
      <PageHero
        eyebrow="Insights"
        title="Straight answers on AI and web apps."
        intro="Practical guides for business owners deciding what to build, what to automate and what to leave alone. No jargon, no hype, just what we have learned from more than two decades of building for the web."
      >
        {categories.length > 0 && (
          <nav aria-label="Topics" className="mt-10 flex flex-wrap gap-3">
            {categories.map((c) => (
              <a key={c} href={`#${anchor(c)}`} className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-800 transition hover:border-brand-300 hover:text-brand-600">
                {c}
                <span className="rounded-full bg-ink-100 px-2 py-0.5 text-xs text-ink-600">{insights.filter((i) => i.category === c).length}</span>
              </a>
            ))}
          </nav>
        )}
      </PageHero>

      {categories.length === 0 ? (
        <section className="py-24">
          <div className="container-x">
            <p className="text-lg text-ink-600">Our guides are being updated. Please check back soon, or <Link href="/contact" className="font-semibold text-brand-600">ask us your question directly</Link>.</p>
          </div>
        </section>
      ) : (
        categories.map((c, ci) => {
          const items = insights.filter((i) => i.category === c);
          return (
            <section key={c} id={anchor(c)} className={`scroll-mt-20 border-b border-ink-100 py-20 ${ci % 2 ? "bg-ink-50/60" : ""}`}>
              <div className="container-x grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28">
                    <p className="text-sm font-semibold uppercase tracking-wider text-brand-500">{items.length} guides</p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-950">{c}</h2>
                    <p className="mt-4 leading-relaxed text-ink-600">
                      {c === "AI for small business"
                        ? "Chatbots, AI receptionists, agents and automation: where AI genuinely saves time for a small business, and how to keep it accurate, private and under your control."
                        : c === "Web apps"
                          ? "Client portals, dashboards, booking systems and SaaS: when a custom web app makes sense, how to plan one and what it takes to run it well."
                          : c === "Future of tech"
                            ? "AI agents, AI search, robots and the move from websites to web apps to whatever comes next: the shifts changing whole industries, and what to do about them now."
                            : `Guides on ${c.toLowerCase()}.`}
                    </p>
                  </div>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                  {items.map((i) => (
                    <li key={i.slug}>
                      <Link href={`/insights/${i.slug}`} className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-ink-900/5">
                        <h3 className="font-display text-lg font-bold leading-snug text-ink-950 group-hover:text-brand-600">{i.title}</h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-600">{i.summary}</p>
                        <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">
                          Read the guide <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
                          <span className="ml-auto font-normal text-ink-400">{i.minutes} min</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })
      )}
      <div className="pt-24"><CtaBand title="Have a question we haven't answered?" body="Tell us what you're trying to solve. You'll get a straight answer and, if it makes sense, a clear plan and fixed quote." /></div>
    </>
  );
}
