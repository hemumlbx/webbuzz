import Link from "next/link";
import type { ReactNode } from "react";
import { HOME_FAQS } from "@/lib/site";
import { Icon } from "./Icon";
import { SawBlade } from "./Logo";

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${dark ? "border-white/15 bg-white/5 text-brand-300" : "border-brand-200 bg-brand-50 text-brand-700"}`}>
      <span className="size-1.5 rounded-full bg-brand-500" />
      {children}
    </p>
  );
}

export function Button({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" | "light"; className?: string }) {
  const styles = {
    primary: "bg-brand-500 text-white shadow-lg shadow-brand-500/25 hover:bg-brand-600",
    secondary: "border border-ink-200 bg-white text-ink-900 hover:border-ink-300 hover:bg-ink-50",
    light: "border border-white/20 bg-white/5 text-white hover:bg-white/10",
  }[variant];
  return (
    <Link href={href} className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold transition ${styles} ${className}`}>
      {children}
      <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, intro, center = false, dark = false, as: H = "h2" }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; center?: boolean; dark?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <H className={`mt-4 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-ink-950"}`}>{title}</H>
      {intro && <p className={`mt-5 text-lg leading-relaxed text-pretty ${dark ? "text-ink-300" : "text-ink-600"}`}>{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-ink-100 bg-gradient-to-b from-brand-50/60 to-white">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <SawBlade className="absolute -right-24 -top-24 size-96 animate-spin-slow text-brand-500/[0.06]" />
      <div className="container-x relative py-20 sm:py-24">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}

export function Faqs({ faqs = HOME_FAQS, title = "Frequently asked questions" }: { faqs?: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="py-24">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title={title} />
        </div>
        <div className="divide-y divide-ink-100 border-y border-ink-100 lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink-200 text-ink-500 transition group-open:rotate-45 group-open:border-brand-500 group-open:text-brand-500">+</span>
              </summary>
              <p className="mt-3 pr-12 leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Let's build something great together.", body }: { title?: string; body?: string }) {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-16 text-center sm:px-16 sm:py-20">
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/30 blur-3xl" />
        <SawBlade className="absolute -bottom-28 -left-20 size-80 animate-spin-slow text-white/[0.04]" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-300">
            {body ?? `Tell us about your project. You'll get a clear plan, timeline and fixed quote, usually within one business day.`}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact">Get a free quote</Button>
            <Button href="/work" variant="light">See our work</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Check({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-500">
        <Icon name="check" className="size-4" />
      </span>
      <span className={dark ? "text-ink-200" : "text-ink-700"}>{children}</span>
    </li>
  );
}
