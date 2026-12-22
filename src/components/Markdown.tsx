import Link from "next/link";
import type { ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import { headingId } from "@/lib/markdown";

function text(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(text).join("");
  if (children && typeof children === "object" && "props" in children) return text((children.props as { children?: ReactNode }).children);
  return "";
}

const components: Components = {
  h2: ({ children }) => (
    <h2 id={headingId(text(children))} className="mt-14 scroll-mt-28 font-display text-2xl font-bold tracking-tight text-ink-950 first:mt-0 sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-9 font-display text-xl font-bold text-ink-950">{children}</h3>,
  h4: ({ children }) => <h4 className="mt-7 font-semibold text-ink-950">{children}</h4>,
  p: ({ children }) => <p className="mt-5 text-[1.0625rem] leading-8 text-ink-700">{children}</p>,
  ul: ({ children }) => <ul className="mt-5 space-y-2.5 pl-1">{children}</ul>,
  ol: ({ children }) => <ol className="mt-5 list-decimal space-y-2.5 pl-6 text-[1.0625rem] leading-8 text-ink-700 marker:font-semibold marker:text-brand-500">{children}</ol>,
  li: ({ children }) => (
    <li className="text-[1.0625rem] leading-8 text-ink-700 [ul>&]:relative [ul>&]:pl-6 [ul>&]:before:absolute [ul>&]:before:left-0 [ul>&]:before:top-3 [ul>&]:before:size-2 [ul>&]:before:rounded-full [ul>&]:before:bg-brand-500">{children}</li>
  ),
  strong: ({ children }) => <strong className="font-semibold text-ink-950">{children}</strong>,
  blockquote: ({ children }) => <blockquote className="mt-6 border-l-4 border-brand-500 bg-brand-50/60 px-5 py-1 text-ink-800">{children}</blockquote>,
  hr: () => <hr className="my-12 border-ink-100" />,
  code: ({ children }) => <code className="rounded bg-ink-100 px-1.5 py-0.5 text-[0.9em]">{children}</code>,
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href} className="font-medium text-brand-600 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-500">{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener" className="font-medium text-brand-600 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-500">{children}</a>
    ),
  img: () => null,
};

/** Renders admin-written Markdown with the site's typography. Raw HTML is ignored. */
export function Markdown({ children }: { children: string }) {
  return <ReactMarkdown components={components}>{children}</ReactMarkdown>;
}
