import type { ReactNode } from "react";
import { PageHero } from "./ui";

export function Legal({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={`Last updated ${updated}.`} />
      <section className="py-16">
        <div className="container-x max-w-3xl space-y-5 leading-relaxed text-ink-700 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink-950 [&_li]:ml-5 [&_li]:list-disc">
          {children}
        </div>
      </section>
    </>
  );
}
