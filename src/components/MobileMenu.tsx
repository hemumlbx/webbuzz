"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { INDUSTRIES } from "@/lib/industries";
import { NAV } from "@/lib/site";
import { Icon } from "./Icon";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="rounded-full p-2 text-ink-800 hover:bg-ink-50"
      >
        <Icon name={open ? "close" : "menu"} />
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-full border-b border-ink-100 bg-white px-5 pb-6 pt-2 shadow-xl">
          {[...NAV, { href: "/contact", label: "Contact" }].map((item) => (
            <div key={item.href}>
              <Link href={item.href} onClick={() => setOpen(false)} className="block border-b border-ink-50 py-3.5 text-lg font-medium text-ink-800">
                {item.label}
              </Link>
              {item.href === "/work" && (
                <ul className="grid grid-cols-2 gap-x-4 border-b border-ink-50 py-2">
                  {INDUSTRIES.map((i) => (
                    <li key={i.slug}>
                      <Link href={`/work/${i.slug}`} onClick={() => setOpen(false)} className="block py-1.5 text-sm text-ink-600">{i.name}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link href="/contact" className="mt-4 block rounded-full bg-brand-500 py-3 text-center font-semibold text-white">
            Start a project
          </Link>
        </nav>
      )}
    </div>
  );
}
