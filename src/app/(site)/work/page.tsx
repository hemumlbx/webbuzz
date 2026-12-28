import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SawBlade } from "@/components/Logo";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { INDUSTRIES } from "@/lib/industries";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE, WORK, YEARS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects: Industry Software, Web Apps & Websites",
  description: `${SITE.websitesBuilt} projects since ${SITE.founded}. WebBuzz builds systems for real estate and property management, construction and trades, B2B e-commerce, healthcare, home automation, PBX and telecom, and fintech.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const featured = WORK.filter((w) => w.industry);
  const more = WORK.filter((w) => !w.industry);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Projects", path: "/work" }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "WebBuzz projects by industry",
            url: `${SITE.url}/work`,
            hasPart: INDUSTRIES.map((i) => ({ "@type": "WebPage", name: i.name, url: `${SITE.url}/work/${i.slug}` })),
          },
        ]}
      />
      <PageHero
        eyebrow="Projects"
        title="We have already built a system like yours."
        intro={`${SITE.websitesBuilt} projects across ${YEARS} years, from high-ticket platforms to specialized local niches. Pick your industry to see what we build, the problems we solve and the projects behind it.`}
      >
        <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-6">
          {[
            { v: SITE.websitesBuilt, l: "Projects delivered" },
            { v: `${YEARS}+`, l: "Years building" },
            { v: String(INDUSTRIES.length), l: "Core industries" },
          ].map((s) => (
            <div key={s.l}>
              <dd className="font-display text-3xl font-extrabold text-brand-500 sm:text-4xl">{s.v}</dd>
              <dt className="mt-1 text-sm text-ink-500">{s.l}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Industry showcase */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Industries" title="Built for the way your industry works." intro="Each showcase covers the industry in brief, the systems we build for it and the features clients ask for most." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <Link
                key={ind.slug}
                href={`/work/${ind.slug}`}
                className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${ind.tint} p-8 text-white transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-ink-900/20 ${i === 0 ? "lg:col-span-2 lg:row-span-2 lg:p-12" : ""}`}
              >
                <SawBlade className="absolute -bottom-16 -right-16 size-56 text-white/10 transition duration-700 group-hover:rotate-45" />
                <span className="relative grid size-12 place-items-center rounded-2xl bg-white/15"><Icon name={ind.icon} className="size-6" /></span>
                <h3 className={`relative mt-6 font-display font-bold leading-tight ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{ind.name}</h3>
                <p className={`relative mt-3 text-white/80 ${i === 0 ? "max-w-lg text-lg" : ""}`}>{ind.short}</p>
                {i === 0 && (
                  <ul className="relative mt-8 flex flex-wrap gap-2">
                    {ind.features.slice(0, 6).map((f) => <li key={f} className="rounded-full bg-white/15 px-3 py-1 text-sm">{f}</li>)}
                  </ul>
                )}
                <span className="relative mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold">
                  View showcase <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
            <Link href="/contact" className="group flex flex-col justify-between rounded-[1.75rem] border-2 border-dashed border-ink-200 p-8 transition hover:border-brand-400">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink-950">Different industry?</h3>
                <p className="mt-3 text-ink-600">Restaurants, schools, manufacturers, non-profits and more. If it runs on information, we have probably built something like it.</p>
              </div>
              <span className="mt-8 inline-flex items-center gap-1.5 font-semibold text-brand-600">Tell us about yours <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Featured projects" title="Platforms, portals and stores." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((w) => {
              const ind = INDUSTRIES.find((i) => i.slug === w.industry);
              return (
                <article key={w.name} className="flex flex-col rounded-2xl border border-ink-100 bg-white p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{w.category}</p>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink-950">{w.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-ink-600">{w.body}</p>
                  {w.url && (
                    <a href={w.url} target="_blank" rel="noopener" className="mt-5 text-sm font-semibold text-brand-600 hover:text-brand-700">
                      Visit {w.name} ↗
                    </a>
                  )}
                  {ind && (
                    <Link href={`/work/${ind.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-700 hover:text-brand-600">
                      <Icon name={ind.icon} className="size-4 text-brand-500" /> {ind.name}
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* More work */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="More from the portfolio" title="Content platforms, AI and local businesses." />
          <div className="mt-10 grid gap-x-10 gap-y-0 md:grid-cols-2">
            {more.map((w) => (
              <div key={w.name} className="flex gap-5 border-b border-ink-100 py-6">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{w.category}</p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-ink-950">{w.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{w.body}</p>
                </div>
                {w.url && (
                  <a href={w.url} target="_blank" rel="noopener" className="shrink-0 self-start text-sm font-semibold text-brand-600 hover:text-brand-700">
                    Visit ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Your project could be next." />
    </>
  );
}
