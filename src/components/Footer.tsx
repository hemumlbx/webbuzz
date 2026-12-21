import Link from "next/link";
import { SERVICES, SITE } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" aria-label={`${SITE.name} home`}>
            <Logo dark />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-400">
            {SITE.websitesBuilt} websites and web apps built since {SITE.founded}. Modern software from {SITE.region}, for businesses across North America.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <Link href="/contact" className="flex items-center gap-2 hover:text-white"><Icon name="mail" className="size-4 text-brand-500" />Send us a message</Link>
            <p className="flex items-center gap-2"><Icon name="pin" className="size-4 text-brand-500" />{SITE.region}</p>
          </div>
        </div>
        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/work" className="hover:text-white">Our work</Link></li>
            <li><Link href="/process" className="hover:text-white">Process</Link></li>
            <li><Link href="/insights" className="hover:text-white">Insights</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Serving</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SITE.areas.slice(0, 6).map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE.founded}–{year} {SITE.legalName} All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
