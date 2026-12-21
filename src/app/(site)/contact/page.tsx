import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us: Get a Free Quote",
  description: "Tell WebBuzz about your website, web app or AI project and get a clear plan and fixed quote within one business day. Serving Kitchener-Waterloo, Ontario and all of Canada.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Contact", path: "/contact" }]), { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE.url}/contact`, name: "Contact WebBuzz" }]} />
      <PageHero eyebrow="Contact" title="Let's talk about your project." intro="Tell us what you're planning. You'll get a clear plan, timeline and fixed quote, usually within one business day." />
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-ink-100 p-6 shadow-xl shadow-ink-900/5 sm:p-10 lg:col-span-8">
            <Suspense>
              <ContactForm />
            </Suspense>
          </div>
          <aside className="space-y-5 lg:col-span-4">
            {[
              { icon: "chat" as const, label: "Response time", value: "Within 1 business day" },
              { icon: "pin" as const, label: "Based in", value: SITE.region },
              { icon: "shield" as const, label: "Your privacy", value: "We never share your details" },
            ].map((c) => (
              <div key={c.label} className="flex gap-4 rounded-2xl border border-ink-100 p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon name={c.icon} /></span>
                <div>
                  <p className="text-sm text-ink-500">{c.label}</p>
                  <p className="text-lg font-semibold text-ink-900">{c.value}</p>
                </div>
              </div>
            ))}
            <div className="rounded-2xl bg-ink-950 p-7 text-white">
              <p className="font-display text-xl font-bold">Free website & AI audit</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-300">Mention &ldquo;audit&rdquo; in your message and we&apos;ll review your current website and workflows and send you a practical 30-day action plan.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
