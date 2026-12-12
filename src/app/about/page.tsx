import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SawBlade } from "@/components/Logo";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE, VALUES, YEARS } from "@/lib/site";

export const metadata: Metadata = {
  title: `About WebBuzz: Canadian Web Developers since ${SITE.founded}`,
  description: `WebBuzz Inc. has been building websites and web applications for businesses since ${SITE.founded}. ${SITE.websitesBuilt} websites later, we build modern web apps, SaaS and AI automation from Kitchener, Ontario.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="About us"
        title={`${YEARS} years of helping businesses win online.`}
        intro={`WebBuzz was founded in ${SITE.founded} with a simple idea: your website should bring you money, not cost you money. ${SITE.websitesBuilt} websites later, that is still what drives us.`}
      />
      <section className="py-20">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5 text-lg leading-relaxed text-ink-600">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-950">Our story</h2>
            <p>
              We started out building websites for businesses in Kitchener-Waterloo and across Ontario at a time when a company website could cost thousands of dollars. WebBuzz changed that with our own SiteBuilder content management system, bundling a domain name, hosting, email and an easy editor so any business owner could manage their own site. Our motto was simple: <em>&ldquo;if you can send an email, you can manage your WebBuzz website.&rdquo;</em>
            </p>
            <p>
              Since then we have designed and built more than 1,400 websites, online stores and web applications for restaurants, clinics, schools, retailers, manufacturers and startups across North America, alongside search engine optimisation, hosting and support.
            </p>
            <p>
              The web has changed a lot since {SITE.founded}, and so have we. Today we build real-time web apps, SaaS platforms and AI automation on Next.js, Convex and Vercel, the same modern stack used by the world&apos;s fastest-moving product teams, while keeping the plain-English, small-business-friendly service we have always been known for.
            </p>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink-950 p-10 text-white">
              <SawBlade className="absolute -right-16 -top-16 size-72 animate-spin-slow text-brand-500/20" />
              <dl className="relative grid grid-cols-2 gap-8">
                {[
                  { v: String(SITE.founded), l: "Founded" },
                  { v: SITE.websitesBuilt, l: "Websites built" },
                  { v: `${YEARS}+`, l: "Years online" },
                  { v: "🇨🇦", l: "Canadian owned" },
                ].map((s) => (
                  <div key={s.l}>
                    <dd className="font-display text-4xl font-extrabold text-brand-500">{s.v}</dd>
                    <dt className="mt-1 text-ink-400">{s.l}</dt>
                  </div>
                ))}
              </dl>
              <p className="relative mt-10 border-t border-white/10 pt-6 text-xl font-semibold leading-snug">
                &ldquo;Your website should bring you money, not cost you money.&rdquo;
                <span className="mt-3 block text-base font-medium not-italic text-ink-300">&mdash; Hemanth Dondolu</span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-ink-100 bg-ink-50/60 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What we stand for." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-ink-100 bg-white p-7">
                <h3 className="font-display text-xl font-bold text-ink-950">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="pt-24"><CtaBand /></div>
    </>
  );
}
