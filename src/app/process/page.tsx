import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Check, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { breadcrumbSchema } from "@/lib/schema";
import { PROCESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Process: How We Design, Build & Launch",
  description: "How WebBuzz delivers websites and web apps: discovery, design, weekly build sprints with live previews, zero-downtime launch on Vercel, and ongoing growth. Code in GitHub from day one.",
  alternates: { canonical: "/process" },
};

const WORKFLOW = [
  { title: "GitHub", body: "Your code lives in a GitHub repository from the first commit. Every change is a pull request you can review, with a full history." },
  { title: "Vercel", body: "Every pull request gets its own preview URL, so you can click through changes before they go live. Production deploys take seconds and can be rolled back instantly." },
  { title: "Convex", body: "A real-time database and backend in TypeScript. Data syncs instantly to every screen, with automatic scaling and backups." },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Process", path: "/process" }])} />
      <PageHero eyebrow="Process" title="A clear path from idea to launch, and beyond." intro="Fixed quotes, weekly demos, and a live preview of your project from the first week." />
      <section className="py-20">
        <div className="container-x">
          <ol className="relative space-y-6 border-l-2 border-brand-100 pl-8 sm:pl-12">
            {PROCESS.map((p) => (
              <li key={p.step} className="relative">
                <span className="absolute -left-[3.05rem] top-1 grid size-10 place-items-center rounded-full bg-brand-500 font-display text-sm font-bold text-white ring-8 ring-white sm:-left-[4.05rem]">{p.step}</span>
                <div className="rounded-2xl border border-ink-100 p-7">
                  <h2 className="font-display text-2xl font-bold text-ink-950">{p.title}</h2>
                  <p className="mt-2 max-w-3xl text-lg leading-relaxed text-ink-600">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-ink-950 py-20">
        <div className="container-x">
          <SectionHeading dark eyebrow="Modern workflow" title="GitHub → Vercel → Convex." intro="The same workflow used by leading startups, applied to your project." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {WORKFLOW.map((w) => (
              <div key={w.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <p className="font-display text-2xl font-bold text-brand-500">{w.title}</p>
                <p className="mt-3 leading-relaxed text-ink-300">{w.body}</p>
              </div>
            ))}
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            <Check dark>You own the code, the repo and the hosting accounts</Check>
            <Check dark>Automatic SSL, CDN and DDoS protection</Check>
            <Check dark>Instant rollbacks if anything goes wrong</Check>
            <Check dark>Type-safe code from database to browser</Check>
          </ul>
        </div>
      </section>
      <div className="pt-24"><CtaBand /></div>
    </>
  );
}
