import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import Image from "next/image";
import { INDUSTRIES } from "@/lib/industries";
import { Icon } from "./Icon";
import { MobileMenu } from "./MobileMenu";

/** "Projects" with a mega menu of industry showcases (opens on hover or keyboard focus). */
function ProjectsMenu({ label }: { label: string }) {
  return (
    <div className="group relative">
      <Link href="/work" className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[0.95rem] font-medium text-ink-700 transition hover:bg-ink-50 hover:text-ink-950">
        {label}
        <svg viewBox="0 0 20 20" className="size-4 text-ink-400 transition group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Link>
      <div className="invisible absolute left-1/2 top-full w-[44rem] -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="grid grid-cols-[1fr_15rem] overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-2xl shadow-ink-900/10">
          <ul className="grid grid-cols-2 gap-1 p-3">
            {INDUSTRIES.map((i) => (
              <li key={i.slug}>
                <Link href={`/work/${i.slug}`} className="flex gap-3 rounded-xl p-3 transition hover:bg-brand-50/70">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><Icon name={i.icon} className="size-5" /></span>
                  <span>
                    <span className="block text-sm font-semibold text-ink-950">{i.name}</span>
                    <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-ink-500">{i.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col justify-between bg-ink-950 p-6 text-white">
            <div>
              <p className="font-display text-3xl font-extrabold text-brand-500">{SITE.websitesBuilt}</p>
              <p className="mt-1 text-sm text-ink-300">projects delivered since {SITE.founded}, from high-ticket platforms to local niches.</p>
            </div>
            <Link href="/work" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300">
              All projects <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-100/80 bg-white/85 backdrop-blur-lg">
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Link href="/" className="shrink-0 py-2" aria-label={`${SITE.name} home`}>
          <Image src="/webbuzz-logo.png" alt="WebBuzz" width={140} height={50} priority className="h-11 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) =>
            item.href === "/work" ? (
              <ProjectsMenu key={item.href} label={item.label} />
            ) : (
              <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-ink-700 transition hover:bg-ink-50 hover:text-ink-950">
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/contact" className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-500/30 transition hover:bg-brand-600">
            Start a project
          </Link>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
