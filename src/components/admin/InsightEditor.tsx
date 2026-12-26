"use client";

import { useMutation } from "convex/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "../../../convex/_generated/api";
import type { Doc, Id } from "../../../convex/_generated/dataModel";
import { Markdown } from "@/components/Markdown";
import { SERVICES } from "@/lib/site";
import { Btn, errorText, Field, input, PageTitle } from "./ui";

const CATEGORIES = ["AI for small business", "Web apps", "Future of tech"];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

function Counter({ value, max }: { value: string; max: number }) {
  return <span className={value.length > max ? "text-red-600" : ""}>{value.length}/{max} characters</span>;
}

export function InsightEditor({ doc }: { doc?: Doc<"insights"> }) {
  const router = useRouter();
  const save = useMutation(api.insights.save);
  const remove = useMutation(api.insights.remove);
  const [f, setF] = useState({
    title: doc?.title ?? "",
    slug: doc?.slug ?? "",
    seoTitle: doc?.seoTitle ?? "",
    summary: doc?.summary ?? "",
    category: doc?.category ?? CATEGORIES[0],
    service: doc?.service ?? "",
    takeaways: (doc?.takeaways ?? []).join("\n"),
    body: doc?.body ?? "",
    faqs: doc?.faqs ?? [],
    status: doc?.status ?? ("draft" as const),
  });
  const [slugTouched, setSlugTouched] = useState(Boolean(doc));
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));

  async function submit(status: "draft" | "published") {
    setBusy(true);
    setMsg(null);
    try {
      const id: Id<"insights"> = await save({
        id: doc?._id,
        title: f.title,
        slug: f.slug,
        seoTitle: f.seoTitle || undefined,
        summary: f.summary,
        category: f.category,
        service: f.service || undefined,
        takeaways: f.takeaways.split("\n"),
        body: f.body,
        faqs: f.faqs,
        status,
      });
      set("status", status);
      setMsg({ ok: true, text: status === "published" ? "Saved and published. The public page refreshes within about 5 minutes." : "Saved as draft." });
      if (!doc) router.replace(`/admin/insights/${id}`);
    } catch (e) {
      setMsg({ ok: false, text: errorText(e) });
    } finally {
      setBusy(false);
    }
  }

  const words = f.body.split(/\s+/).filter(Boolean).length;

  return (
    <>
      <PageTitle title={doc ? "Edit article" : "New article"}>
        <Link href="/admin/insights" className="text-sm text-ink-500 hover:text-ink-950">← All articles</Link>
        {doc?.status === "published" && (
          <Link href={`/insights/${doc.slug}`} target="_blank" className="text-sm text-ink-500 hover:text-ink-950">View live ↗</Link>
        )}
      </PageTitle>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 rounded-xl bg-white p-6 ring-1 ring-ink-100 lg:col-span-2">
          <Field label="Title (page heading)">
            <input
              className={input}
              value={f.title}
              onChange={(e) => {
                set("title", e.target.value);
                if (!slugTouched) set("slug", slugify(e.target.value));
              }}
            />
          </Field>
          <Field label="Summary" hint={<><Counter value={f.summary} max={160} /> · Shown under the title and used as the Google description.</>}>
            <textarea className={input} rows={2} value={f.summary} onChange={(e) => set("summary", e.target.value)} />
          </Field>
          <Field label="Key takeaways" hint="One per line. Shown in a box at the top of the article.">
            <textarea className={input} rows={4} value={f.takeaways} onChange={(e) => set("takeaways", e.target.value)} />
          </Field>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-sm font-medium text-ink-800">Article text</span>
              <div className="flex items-center gap-3 text-xs text-ink-500">
                <span>{words} words · {Math.max(1, Math.round(words / 220))} min read</span>
                <div className="flex rounded-lg ring-1 ring-ink-200">
                  <button type="button" onClick={() => setPreview(false)} className={`rounded-l-lg px-3 py-1 font-semibold ${!preview ? "bg-ink-950 text-white" : ""}`}>Write</button>
                  <button type="button" onClick={() => setPreview(true)} className={`rounded-r-lg px-3 py-1 font-semibold ${preview ? "bg-ink-950 text-white" : ""}`}>Preview</button>
                </div>
              </div>
            </div>
            {preview ? (
              <div className="min-h-96 rounded-lg p-6 ring-1 ring-ink-200"><Markdown>{f.body || "_Nothing to preview yet._"}</Markdown></div>
            ) : (
              <textarea className={`${input} min-h-96 font-mono text-[0.8125rem] leading-6`} rows={28} value={f.body} onChange={(e) => set("body", e.target.value)} />
            )}
            <p className="mt-1.5 text-xs text-ink-500">
              Formatting: <code>## Section heading</code>, <code>### Sub-heading</code>, <code>- bullet</code>, <code>1. numbered</code>, <code>**bold**</code>, <code>[link text](/services/seo)</code>. Leave a blank line between paragraphs.
            </p>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-ink-800">Questions and answers</span>
              <Btn variant="secondary" onClick={() => set("faqs", [...f.faqs, { q: "", a: "" }])}>Add question</Btn>
            </div>
            <div className="space-y-3">
              {f.faqs.map((x, i) => (
                <div key={i} className="space-y-2 rounded-lg bg-ink-50 p-3">
                  <input className={input} placeholder="Question" value={x.q} onChange={(e) => set("faqs", f.faqs.map((y, j) => (j === i ? { ...y, q: e.target.value } : y)))} />
                  <textarea className={input} rows={2} placeholder="Answer" value={x.a} onChange={(e) => set("faqs", f.faqs.map((y, j) => (j === i ? { ...y, a: e.target.value } : y)))} />
                  <button type="button" className="text-xs font-semibold text-red-600 hover:underline" onClick={() => set("faqs", f.faqs.filter((_, j) => j !== i))}>Remove</button>
                </div>
              ))}
              {f.faqs.length === 0 && <p className="text-sm text-ink-500">No questions yet. They appear at the end of the article and in Google results.</p>}
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="space-y-3 rounded-xl bg-white p-6 ring-1 ring-ink-100 lg:sticky lg:top-24">
            <p className="text-sm text-ink-600">
              Status: <strong className={f.status === "published" ? "text-emerald-700" : "text-ink-800"}>{f.status === "published" ? "Published" : "Draft (not on the site)"}</strong>
            </p>
            <Btn className="w-full" disabled={busy} onClick={() => void submit("published")}>{f.status === "published" ? "Save changes" : "Save and publish"}</Btn>
            <Btn className="w-full" variant="secondary" disabled={busy} onClick={() => void submit("draft")}>{f.status === "published" ? "Unpublish (save as draft)" : "Save draft"}</Btn>
            {msg && <p className={`rounded-lg px-3 py-2 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
            {doc && (
              <Btn
                variant="danger"
                className="w-full"
                disabled={busy}
                onClick={async () => {
                  if (!confirm(`Delete "${doc.title}"? This cannot be undone.`)) return;
                  await remove({ id: doc._id });
                  router.replace("/admin/insights");
                }}
              >
                Delete article
              </Btn>
            )}
          </div>

          <div className="space-y-4 rounded-xl bg-white p-6 ring-1 ring-ink-100">
            <Field label="URL" hint={<>webbuzz.ca/insights/<strong>{f.slug || "…"}</strong>{doc?.status === "published" && " · Changing this breaks existing links."}</>}>
              <input className={input} value={f.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} />
            </Field>
            <Field label="Category">
              <input className={input} list="insight-categories" value={f.category} onChange={(e) => set("category", e.target.value)} />
              <datalist id="insight-categories">{CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
            </Field>
            <Field label="Related service" hint="Shown beside the article with a link.">
              <select className={input} value={f.service} onChange={(e) => set("service", e.target.value)}>
                <option value="">None</option>
                {SERVICES.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
              </select>
            </Field>
            <Field label="Google title (optional)" hint={<><Counter value={f.seoTitle} max={52} /> · Defaults to the title. “| WebBuzz” is added automatically.</>}>
              <input className={input} value={f.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} />
            </Field>
          </div>
        </aside>
      </div>
    </>
  );
}
