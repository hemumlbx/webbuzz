import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Check, CtaBand, Faqs, PageHero } from "@/components/ui";
import { getInsights } from "@/lib/insights";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/schema";
import { getService, SERVICES, SITE } from "@/lib/site";

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.title} | WebBuzz`, description: s.seoDescription, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = SERVICES.filter((o) => o.slug !== s.slug).slice(0, 3);
  const guides = (await getInsights()).filter((i) => i.service === s.slug).slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            serviceType: s.title,
            description: s.seoDescription,
            url: `${SITE.url}/services/${s.slug}`,
            provider: { "@id": ORG_ID },
            areaServed: { "@type": "Country", name: "Canada" },
          },
          breadcrumbSchema([{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]),
          faqSchema(s.faqs),
        ]}
      />
      <PageHero eyebrow="Services" title={s.title} intro={s.intro}>
        <nav aria-label="Breadcrumb" className="mt-8 text-sm text-ink-500">
          <Link href="/" className="hover:text-brand-600">Home</Link> <span className="mx-1.5">/</span>
          <Link href="/services" className="hover:text-brand-600">Services</Link> <span className="mx-1.5">/</span>
          <span className="text-ink-800">{s.title}</span>
        </nav>
      </PageHero>

      <section className="py-20">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-ink-100 bg-ink-50/60 p-7">
              <h2 className="font-display text-xl font-bold text-ink-950">What you get</h2>
              <ul className="mt-5 space-y-3.5">
                {s.outcomes.map((o) => <Check key={o}>{o}</Check>)}
              </ul>
              <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-ink-500">Built with</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.stack.map((t) => <li key={t} className="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-medium text-ink-700">{t}</li>)}
              </ul>
              <Link href={`/contact?service=${s.slug}`} className="mt-8 flex items-center justify-center gap-2 rounded-full bg-brand-500 py-3 font-semibold text-white hover:bg-brand-600">
                Get a quote <Icon name="arrow" className="size-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-950">{s.title}: what we deliver</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {s.deliverables.map((d) => (
                <div key={d.title} className="rounded-2xl border border-ink-100 p-6">
                  <h3 className="font-display text-lg font-bold text-ink-950">{d.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{d.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 rounded-2xl bg-ink-950 p-8 text-white">
              <p className="font-display text-2xl font-bold">Why WebBuzz?</p>
              <p className="mt-3 leading-relaxed text-ink-300">
                We have been building for the web since {SITE.founded} and have launched {SITE.websitesBuilt} websites and apps. You get senior people, a fixed quote, weekly progress you can click through, and code that belongs to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-ink-100">
        <Faqs faqs={s.faqs} title={`${s.title} questions`} />
      </div>

      {guides.length > 0 && (
        <section className="pb-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-ink-950">Guides on {s.title.toLowerCase()}</h2>
              <Link href="/insights" className="text-sm font-semibold text-brand-600 hover:text-brand-700">All insights</Link>
            </div>
            <ul className="mt-6 grid gap-x-8 gap-y-1 md:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/insights/${g.slug}`} className="group flex items-center justify-between gap-4 border-b border-ink-100 py-4">
                    <span className="font-semibold text-ink-900 group-hover:text-brand-600">{g.title}</span>
                    <Icon name="arrow" className="size-4 shrink-0 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-brand-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="pb-24">
        <div className="container-x">
          <h2 className="font-display text-2xl font-bold text-ink-950">Related services</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="group rounded-2xl border border-ink-100 p-6 transition hover:border-brand-200">
                <Icon name={o.icon} className="size-6 text-brand-500" />
                <p className="mt-4 font-display text-lg font-bold text-ink-950">{o.title}</p>
                <p className="mt-2 text-sm text-ink-600">{o.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
