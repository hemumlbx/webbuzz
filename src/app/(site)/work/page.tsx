import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SawBlade } from "@/components/Logo";
import { CtaBand, PageHero } from "@/components/ui";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE, WORK } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work: Websites, Web Apps & E-commerce Projects",
  description: `Selected projects from the ${SITE.websitesBuilt} websites and web apps WebBuzz has built since ${SITE.founded}: SaaS platforms, AI automation, e-commerce and local business websites.`,
  alternates: { canonical: "/work" },
};

const TINTS = ["from-brand-500 to-brand-700", "from-ink-800 to-ink-950", "from-ink-600 to-ink-800", "from-brand-400 to-brand-600"];

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Work", path: "/work" }])} />
      <PageHero
        eyebrow="Our work"
        title={`${SITE.websitesBuilt} websites and apps since ${SITE.founded}.`}
        intro="From neighbourhood restaurants and clinics to SaaS platforms and AI systems, here is a selection of what we have built."
      />
      <section className="py-20">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORK.map((w, i) => (
            <article key={w.name} className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition hover:shadow-xl">
              <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${TINTS[i % TINTS.length]}`}>
                <SawBlade className="absolute -bottom-12 -right-12 size-48 text-white/10 transition duration-700 group-hover:rotate-45" />
                <h2 className="absolute bottom-5 left-6 right-6 font-display text-2xl font-bold text-white">{w.name}</h2>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{w.category}</p>
                <p className="mt-3 flex-1 leading-relaxed text-ink-600">{w.body}</p>
                {w.url && (
                  <a href={w.url} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
                    Visit site <Icon name="arrow" className="size-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Your project could be next." />
    </>
  );
}
