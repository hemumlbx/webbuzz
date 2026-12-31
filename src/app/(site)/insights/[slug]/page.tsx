import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Markdown } from "@/components/Markdown";
import { Check, CtaBand, Faqs } from "@/components/ui";
import { getInsight, getInsights } from "@/lib/insights";
import { outline } from "@/lib/markdown";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/schema";
import { getService, SITE } from "@/lib/site";

export const revalidate = 300;

export async function generateStaticParams() {
  const params = (await getInsights()).map((i) => ({ slug: i.slug }));
  // Preview builds read the production database, so they prerender only a few
  // articles; the rest render on first visit. Production prerenders them all.
  return process.env.VERCEL_ENV === "preview" ? params.slice(0, 3) : params;
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = await getInsight(slug);
  if (!a) return {};
  return {
    title: a.seoTitle || a.title,
    description: a.summary,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.summary, url: `/insights/${a.slug}` },
  };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = await getInsight(slug);
  if (!a) notFound();
  const service = a.service ? getService(a.service) : undefined;
  const toc = outline(a.body);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.summary,
            url: `${SITE.url}/insights/${a.slug}`,
            mainEntityOfPage: `${SITE.url}/insights/${a.slug}`,
            articleSection: a.category,
            dateModified: new Date(a.updatedAt).toISOString(),
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            image: `${SITE.url}/opengraph-image`,
            inLanguage: "en-CA",
          },
          breadcrumbSchema([{ name: "Insights", path: "/insights" }, { name: a.title, path: `/insights/${a.slug}` }]),
          ...(a.faqs.length ? [faqSchema(a.faqs)] : []),
        ]}
      />

      <section className="relative overflow-hidden border-b border-ink-100 bg-ink-950 text-white">
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="container-x relative py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-400">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-1.5">/</span>
            <Link href="/insights" className="hover:text-white">Insights</Link> <span className="mx-1.5">/</span>
            <Link href={`/insights#${a.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="hover:text-white">{a.category}</Link>
          </nav>
          <h1 className="mt-6 max-w-4xl font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">{a.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-300 text-pretty">{a.summary}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-400">
            <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand-500" />{a.category}</span>
            <span>{a.minutes} min read</span>
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="order-2 lg:order-1 lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              {toc.length > 2 && (
                <nav aria-label="On this page" className="hidden rounded-2xl border border-ink-100 p-6 lg:block">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">On this page</p>
                  <ol className="mt-4 space-y-2.5 text-sm">
                    {toc.map((h) => (
                      <li key={h.id}><a href={`#${h.id}`} className="text-ink-700 hover:text-brand-600">{h.text}</a></li>
                    ))}
                  </ol>
                </nav>
              )}
              {service && (
                <div className="rounded-2xl bg-ink-950 p-6 text-white">
                  <Icon name={service.icon} className="size-6 text-brand-500" />
                  <p className="mt-4 font-display text-lg font-bold">{service.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{service.short}</p>
                  <Link href={`/services/${service.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300">
                    How we can help <Icon name="arrow" className="size-4" />
                  </Link>
                </div>
              )}
            </div>
          </aside>

          <article className="order-1 lg:order-2 lg:col-span-8">
            {a.takeaways.length > 0 && (
              <div className="mb-12 rounded-2xl border border-brand-200 bg-brand-50/60 p-7">
                <p className="font-display text-lg font-bold text-ink-950">Key takeaways</p>
                <ul className="mt-4 space-y-3">
                  {a.takeaways.map((t) => <Check key={t}>{t}</Check>)}
                </ul>
              </div>
            )}
            <div className="max-w-3xl">
              <Markdown>{a.body}</Markdown>
            </div>
          </article>
        </div>
      </section>

      {a.faqs.length > 0 && (
        <div className="border-t border-ink-100">
          <Faqs faqs={a.faqs} title="Common questions" />
        </div>
      )}

      {a.related.length > 0 && (
        <section className="border-t border-ink-100 py-20">
          <div className="container-x">
            <h2 className="font-display text-2xl font-bold text-ink-950">Related guides</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {a.related.map((r) => (
                <Link key={r.slug} href={`/insights/${r.slug}`} className="group rounded-2xl border border-ink-100 p-6 transition hover:border-brand-200">
                  <p className="font-display text-lg font-bold leading-snug text-ink-950 group-hover:text-brand-600">{r.title}</p>
                  <p className="mt-2 line-clamp-3 text-sm text-ink-600">{r.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
