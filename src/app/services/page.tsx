import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/ui";
import { breadcrumbSchema } from "@/lib/schema";
import { SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services: Web Apps, Website Design, AI, SEO & E-commerce",
  description: `Web app development, website design, AI automation, SEO, e-commerce and managed hosting from WebBuzz. ${SITE.websitesBuilt} websites built in Canada since ${SITE.founded}.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="Services"
        title="Design, development and growth for the modern web."
        intro="Whether you need a fast new website, a custom web app or AI that takes work off your team's plate, we handle it end to end."
      />
      <section className="py-20">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group flex gap-6 rounded-2xl border border-ink-100 p-8 transition hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/5">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                <Icon name={s.icon} className="size-7" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold text-ink-950">{s.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-600">{s.short}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.deliverables.slice(0, 4).map((d) => (
                    <li key={d.title} className="rounded-full bg-ink-50 px-3 py-1 text-xs font-medium text-ink-600">{d.title}</li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  Explore {s.title.toLowerCase()} <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand title="Not sure what you need?" body="Book a free 30-minute call. We'll look at your current website and systems and suggest the highest-impact next step." />
    </>
  );
}
