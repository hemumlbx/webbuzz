import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SawBlade } from "@/components/Logo";
import { Button, Check, CtaBand, Eyebrow, Faqs, SectionHeading } from "@/components/ui";
import { faqSchema } from "@/lib/schema";
import { HOME_FAQS, PROCESS, SERVICES, SITE, STACK, WORK, YEARS } from "@/lib/site";

const STATS = [
  { value: SITE.websitesBuilt, label: "Websites & apps launched" },
  { value: `${YEARS}+`, label: `Years in business (since ${SITE.founded})` },
  { value: "< 1s", label: "Typical page load on the edge" },
  { value: "100%", label: "Your code, in your GitHub" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 via-white to-white">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -right-40 -top-40 size-[42rem] rounded-full bg-brand-500/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-16 pb-20 pt-16 sm:pt-24 lg:grid-cols-12 lg:pb-28">
          <div className="lg:col-span-7">
            <Eyebrow>Building for the web since {SITE.founded}</Eyebrow>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-balance text-ink-950 sm:text-6xl lg:text-7xl">
              We build modern <span className="text-brand-500">web apps</span> that grow your business.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-600 sm:text-xl">
              {SITE.websitesBuilt} websites later, WebBuzz designs and builds fast websites, custom web apps, SaaS platforms and AI automation for Canadian businesses, on the same modern stack used by the world&apos;s best product teams.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Start your project</Button>
              <Button href="/work" variant="secondary">See our work</Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-500">
              {["Next.js", "React", "Convex", "Vercel", "GitHub"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2"><Icon name="check" className="size-4 text-brand-500" />{t}</span>
              ))}
            </div>
          </div>

          {/* Hero visual: a mock app window */}
          <div className="relative lg:col-span-5" aria-hidden="true">
            <SawBlade className="absolute -right-10 -top-12 size-40 animate-spin-slow text-ink-200" />
            <div className="relative rotate-1 rounded-2xl border border-ink-200 bg-white p-2 shadow-2xl shadow-ink-900/10">
              <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 flex-1 truncate rounded-md bg-ink-50 px-3 py-1 text-xs text-ink-400">yourbusiness.ca/dashboard</span>
              </div>
              <div className="rounded-xl bg-ink-950 p-5 text-white">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-ink-400">Leads this month</p>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-400">+38%</span>
                </div>
                <p className="mt-1 font-display text-4xl font-bold">1,284</p>
                <div className="mt-5 flex h-24 items-end gap-1.5">
                  {[35, 48, 42, 60, 55, 72, 68, 80, 76, 92, 88, 100].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-brand-400" style={{ height: `${h}%`, opacity: 0.45 + i * 0.05 }} />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 p-2">
                <div className="rounded-xl border border-ink-100 p-4">
                  <p className="text-xs text-ink-500">Page speed</p>
                  <p className="mt-1 font-display text-2xl font-bold text-emerald-600">99</p>
                </div>
                <div className="rounded-xl border border-ink-100 p-4">
                  <p className="text-xs text-ink-500">AI replies sent</p>
                  <p className="mt-1 font-display text-2xl font-bold text-ink-900">412</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-3 shadow-xl sm:-left-10">
              <span className="grid size-10 place-items-center rounded-full bg-brand-500 text-white"><Icon name="rocket" className="size-5" /></span>
              <div>
                <p className="text-sm font-semibold text-ink-900">Deployed to production</p>
                <p className="text-xs text-ink-500">main · 42s ago · Vercel</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="container-x relative pb-20">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-100 bg-ink-100 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white p-6 sm:p-8">
                <dt className="text-sm text-ink-500">{s.label}</dt>
                <dd className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section className="py-24" id="services">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we do"
              title="Everything you need to win online, under one roof."
              intro="From a fast marketing website to a full SaaS platform with AI built in, we design, build, host and grow it."
            />
            <Button href="/services" variant="secondary" className="shrink-0">All services</Button>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group relative overflow-hidden rounded-2xl border border-ink-100 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/5">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={s.icon} />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-ink-950">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  Learn more <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Then and now */}
      <section className="relative overflow-hidden bg-ink-950 py-24 text-white">
        <div className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <SawBlade className="absolute -right-32 top-10 size-[28rem] animate-spin-slow text-white/[0.03]" />
        <div className="container-x relative grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              dark
              eyebrow={`${YEARS} years of building`}
              title={<>From our first website in {SITE.founded} to AI-powered web apps today.</>}
              intro={`WebBuzz started in ${SITE.founded} helping local businesses get online with an easy website builder, hosting and email. ${SITE.websitesBuilt} websites later, we build the same kind of software as the fastest-moving startups, for businesses of every size.`}
            />
            <ul className="mt-9 space-y-4">
              <Check dark>Real-time apps with Convex: data updates instantly for every user</Check>
              <Check dark>Global edge hosting on Vercel with a preview link for every change</Check>
              <Check dark>Every line of code versioned and reviewed in GitHub</Check>
              <Check dark>AI assistants and automation where they genuinely save time</Check>
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { year: "2003", title: "WebBuzz founded", body: "Websites, hosting and email for Ontario businesses." },
              { year: "2006", title: "SiteBuilder CMS", body: "Our own content management system lets clients update their own sites." },
              { year: "2010s", title: "SEO & e-commerce", body: "Search-optimised websites and online stores for clients across North America." },
              { year: "Today", title: "Web apps & AI", body: "Next.js, Convex, Vercel and AI automation for modern businesses." },
            ].map((m, i) => (
              <div key={m.year} className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur ${i % 2 ? "sm:translate-y-8" : ""}`}>
                <p className="font-display text-3xl font-extrabold text-brand-500">{m.year}</p>
                <p className="mt-3 font-semibold text-white">{m.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="py-24">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Our stack"
            title="Built on the tools the best product teams use."
            intro="Modern, open and widely supported, so your software is fast today and easy to maintain for years."
          />
          <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {STACK.map((t) => (
              <li key={t.name} className="rounded-2xl border border-ink-100 bg-ink-50/50 px-5 py-6 text-center transition hover:border-brand-200 hover:bg-white">
                <p className="font-display text-lg font-bold text-ink-900">{t.name}</p>
                <p className="mt-1 text-sm text-ink-500">{t.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Selected work" title="Trusted by businesses big and small." intro="A few of the 1,400+ websites and apps we have built." />
            <Button href="/work" variant="secondary" className="shrink-0">View all projects</Button>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {WORK.slice(0, 3).map((w, i) => (
              <article key={w.name} className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white">
                <div className={`relative h-44 overflow-hidden ${["bg-gradient-to-br from-brand-500 to-brand-700", "bg-gradient-to-br from-ink-800 to-ink-950", "bg-gradient-to-br from-ink-600 to-ink-800"][i]}`}>
                  <SawBlade className="absolute -bottom-10 -right-10 size-48 text-white/10 transition duration-700 group-hover:rotate-45" />
                  <p className="absolute bottom-5 left-6 font-display text-2xl font-bold text-white">{w.name}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{w.category}</p>
                  <p className="mt-3 leading-relaxed text-ink-600">{w.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="A clear process, with no surprises." intro="Fixed quotes, weekly demos and a live preview link for every change." />
          <ol className="mt-14 grid gap-5 md:grid-cols-5">
            {PROCESS.map((p) => (
              <li key={p.step} className="relative rounded-2xl border border-ink-100 p-6">
                <p className="font-display text-sm font-bold text-brand-500">{p.step}</p>
                <h3 className="mt-3 font-display text-xl font-bold text-ink-950">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Local */}
      <section className="pb-8">
        <div className="container-x">
          <div className="grid gap-10 rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Proudly Canadian</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">Your local web development partner in Ontario.</h2>
              <p className="mt-4 leading-relaxed text-ink-600">
                WebBuzz has helped businesses in Kitchener, Waterloo, Cambridge, Guelph, Toronto and Mississauga grow online since {SITE.founded}, and we work with clients across Canada and the United States. Talk to a real person who knows your market.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2.5 lg:justify-end">
              {SITE.areas.map((a) => (
                <li key={a} className="inline-flex items-center gap-1.5 rounded-full border border-ink-100 bg-white px-4 py-2 text-sm font-medium text-ink-700">
                  <Icon name="pin" className="size-4 text-brand-500" />{a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faqs />
      <CtaBand />
    </>
  );
}
