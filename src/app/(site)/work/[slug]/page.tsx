import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SawBlade } from "@/components/Logo";
import { Button, Check, CtaBand, Faqs } from "@/components/ui";
import { getIndustry, INDUSTRIES } from "@/lib/industries";
import { getInsights } from "@/lib/insights";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/schema";
import { getService, SITE, WORK } from "@/lib/site";

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return {
    title: ind.seoTitle,
    description: ind.seoDescription,
    alternates: { canonical: `/work/${ind.slug}` },
    openGraph: { title: `${ind.name} | WebBuzz`, description: ind.seoDescription, url: `/work/${ind.slug}` },
  };
}

export default async function IndustryPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const projects = WORK.filter((w) => w.industry === ind.slug);
  const services = ind.services.map(getService).filter((s) => s !== undefined);
  const published = await getInsights();
  const guides = ind.insights.map((s) => published.find((p) => p.slug === s)).filter((g) => g !== undefined);
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${ind.name} software and web development`,
            description: ind.seoDescription,
            url: `${SITE.url}/work/${ind.slug}`,
            provider: { "@id": ORG_ID },
            areaServed: { "@type": "Country", name: "Canada" },
            audience: { "@type": "BusinessAudience", name: ind.name },
          },
          breadcrumbSchema([{ name: "Projects", path: "/work" }, { name: ind.name, path: `/work/${ind.slug}` }]),
          faqSchema(ind.faqs),
          ...(projects.some((w) => w.url)
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "ItemList",
                  name: `${ind.name} projects by ${SITE.name}`,
                  itemListElement: projects
                    .filter((w) => w.url)
                    .map((w, i) => ({
                      "@type": "ListItem",
                      position: i + 1,
                      item: { "@type": "WebSite", name: w.name, url: w.url, description: w.body, creator: { "@id": ORG_ID } },
                    })),
                },
              ]
            : []),
        ]}
      />

      <section className={`relative overflow-hidden bg-gradient-to-br ${ind.tint} text-white`}>
        <SawBlade className="absolute -right-24 -top-24 size-[28rem] animate-spin-slow text-white/[0.07]" />
        <div className="container-x relative py-20 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-1.5">/</span>
            <Link href="/work" className="hover:text-white">Projects</Link> <span className="mx-1.5">/</span>
            <span className="text-white">{ind.name}</span>
          </nav>
          <span className="mt-8 grid size-14 place-items-center rounded-2xl bg-white/15"><Icon name={ind.icon} className="size-7" /></span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">{ind.name}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">{ind.short}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={`/contact?service=${ind.services[0]}`} variant="light">Discuss your project</Button>
          </div>
        </div>
      </section>

      {/* Brief + challenges */}
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-500">The industry in brief</p>
            <div className="mt-4 space-y-5 text-lg leading-relaxed text-ink-700">
              {ind.brief.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-ink-100 bg-ink-50/60 p-8">
              <h2 className="font-display text-xl font-bold text-ink-950">Problems we solve</h2>
              <ul className="mt-5 space-y-3.5">
                {ind.challenges.map((c) => <Check key={c}>{c}</Check>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="border-y border-ink-100 bg-ink-950 py-20 text-white">
        <div className="container-x">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-400">What we build</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">Systems for {ind.name.toLowerCase()}.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ind.builds.map((b, i) => (
              <div key={b.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <p className="font-display text-sm font-bold text-brand-400">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-xl font-bold">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-300">{b.body}</p>
              </div>
            ))}
          </div>
          <ul className="mt-12 flex flex-wrap gap-2.5">
            {ind.features.map((f) => <li key={f} className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-ink-200">{f}</li>)}
          </ul>
        </div>
      </section>

      {/* Projects */}
      {projects.length > 0 && (
        <section className="py-20">
          <div className="container-x">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-950">Selected projects</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {projects.map((w) => (
                <article key={w.name} className="rounded-2xl border border-ink-100 p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{w.category}</p>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink-950">{w.name}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{w.body}</p>
                  {w.highlights && (
                    <ul className="mt-5 space-y-2.5">
                      {w.highlights.map((h) => <Check key={h}>{h}</Check>)}
                    </ul>
                  )}
                  {w.url && (
                    <a href={w.url} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700">
                      Visit {w.name} <Icon name="arrow" className="size-4" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services + guides */}
      <section className={projects.length ? "pb-20" : "py-20"}>
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink-950">Related services</h2>
            <div className="mt-6 space-y-4">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="group flex items-start gap-4 rounded-2xl border border-ink-100 p-5 transition hover:border-brand-200">
                  <Icon name={s.icon} className="mt-0.5 size-6 shrink-0 text-brand-500" />
                  <span>
                    <span className="block font-semibold text-ink-950 group-hover:text-brand-600">{s.title}</span>
                    <span className="mt-1 block text-sm text-ink-600">{s.short}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          {guides.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-ink-950">Guides for your industry</h2>
              <ul className="mt-6">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/insights/${g.slug}`} className="group flex items-center justify-between gap-4 border-b border-ink-100 py-4">
                      <span className="font-semibold text-ink-900 group-hover:text-brand-600">{g.title}</span>
                      <Icon name="arrow" className="size-4 shrink-0 text-ink-400 group-hover:text-brand-500" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <div className="border-t border-ink-100">
        <Faqs faqs={ind.faqs} title={`${ind.name} questions`} />
      </div>

      <section className="pb-24">
        <div className="container-x">
          <h2 className="font-display text-2xl font-bold text-ink-950">Other industries</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/work/${o.slug}`} className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-800 transition hover:border-brand-300 hover:text-brand-600">
                <Icon name={o.icon} className="size-4 text-brand-500" /> {o.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Ready to build something similar?" />
    </>
  );
}
