"use client";

import { useMutation, useQuery } from "convex/react";
import Link from "next/link";
import { useState } from "react";
import { api } from "../../../../convex/_generated/api";
import { Btn, errorText, input, PageTitle, Spinner } from "@/components/admin/ui";

export default function AdminInsightsPage() {
  const rows = useQuery(api.insights.adminList);
  const missing = useQuery(api.insights.starterMissing);
  const importStarter = useMutation(api.insights.importStarter);
  const setStatus = useMutation(api.insights.setStatus);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  const categories = [...new Set((rows ?? []).map((r) => r.category))].sort();
  const shown = (rows ?? []).filter(
    (r) => (!cat || r.category === cat) && (!q || `${r.title} ${r.slug} ${r.summary}`.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <>
      <PageTitle title="Insights articles">
        <Link href="/insights" target="_blank" className="text-sm text-ink-500 hover:text-ink-950">View Insights ↗</Link>
        <Link href="/admin/insights/new" className="rounded-lg bg-brand-500 px-3.5 py-2 text-sm font-semibold text-white hover:bg-brand-600">New article</Link>
      </PageTitle>

      {!!missing && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-brand-50 p-5 ring-1 ring-brand-200">
          <p className="text-sm text-ink-800">
            <strong>{missing} starter articles</strong> are ready to add. Importing publishes them; you can edit or unpublish any of them afterwards. Existing articles are never overwritten.
          </p>
          <Btn
            onClick={async () => {
              try {
                const n = await importStarter();
                setMsg(`Added ${n} articles.`);
              } catch (e) {
                setMsg(errorText(e));
              }
            }}
          >
            Import starter articles
          </Btn>
        </div>
      )}
      {msg && <p className="mb-4 text-sm text-ink-600">{msg}</p>}

      <div className="mb-4 flex flex-wrap gap-3">
        <input className={`${input} max-w-xs`} placeholder="Search titles…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={`${input} max-w-xs`} value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        {rows && <span className="self-center text-sm text-ink-500">{shown.length} of {rows.length}</span>}
      </div>

      {rows === undefined ? (
        <Spinner />
      ) : shown.length === 0 ? (
        <p className="rounded-xl bg-white p-10 text-center text-ink-500 ring-1 ring-ink-100">No articles found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-ink-100">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink-100 text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Title</th>
                <th className="px-5 py-3 font-semibold">Category</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Updated</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {shown.map((r) => (
                <tr key={r._id} className="hover:bg-ink-50/60">
                  <td className="px-5 py-3">
                    <Link href={`/admin/insights/${r._id}`} className="font-semibold text-ink-950 hover:text-brand-600">{r.title}</Link>
                    <span className="block text-xs text-ink-400">/insights/{r.slug} · {r.minutes} min</span>
                  </td>
                  <td className="px-5 py-3 text-ink-600">{r.category}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-ink-100 text-ink-700"}`}>{r.status}</span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-ink-500">{new Date(r.updatedAt).toLocaleDateString("en-CA", { dateStyle: "medium" })}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-right">
                    <Btn variant="ghost" onClick={() => void setStatus({ id: r._id, status: r.status === "published" ? "draft" : "published" })}>
                      {r.status === "published" ? "Unpublish" : "Publish"}
                    </Btn>
                    <Link href={`/admin/insights/${r._id}`} className="ml-1 rounded-lg px-3 py-2 font-semibold text-brand-600 hover:bg-brand-50">Edit</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
