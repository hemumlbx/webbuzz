import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import Image from "next/image";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-100/80 bg-white/85 backdrop-blur-lg">
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Link href="/" className="shrink-0 py-2" aria-label={`${SITE.name} home`}>
          <Image src="/webbuzz-logo.png" alt="WebBuzz" width={140} height={50} priority className="h-11 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-ink-700 transition hover:bg-ink-50 hover:text-ink-950">
              {item.label}
            </Link>
          ))}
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
