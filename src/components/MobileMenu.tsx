"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
            <Link key={item.href} href={item.href} className="block border-b border-ink-50 py-3.5 text-lg font-medium text-ink-800">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="mt-4 block rounded-full bg-brand-500 py-3 text-center font-semibold text-white">
            Start a project
          </Link>
        </nav>
      )}
    </div>
  );
}
