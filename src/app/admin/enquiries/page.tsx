"use client";

import { useMutation, usePaginatedQuery } from "convex/react";
import { useState } from "react";
import { api } from "../../../../convex/_generated/api";
import type { Doc } from "../../../../convex/_generated/dataModel";
import { Btn, errorText, input, PageTitle, Spinner } from "@/components/admin/ui";

type Status = Doc<"leads">["status"];
const STATUSES: { value: Status; label: string; tone: string }[] = [
  { value: "new", label: "New", tone: "bg-brand-100 text-brand-800" },
  { value: "contacted", label: "Contacted", tone: "bg-sky-100 text-sky-800" },
  { value: "won", label: "Won", tone: "bg-emerald-100 text-emerald-800" },
  { value: "closed", label: "Closed", tone: "bg-ink-100 text-ink-700" },
];

const when = (t: number) =>
  new Date(t).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" });

export default function EnquiriesPage() {
  const [filter, setFilter] = useState<Status | undefined>(undefined);
  const [open, setOpen] = useState<string | null>(null);
  const { results, status, loadMore } = usePaginatedQuery(api.leads.list, { status: filter }, { initialNumItems: 30 });

  return (
    <>
      <PageTitle title="Contact form enquiries" />
      <div className="mb-5 flex flex-wrap gap-2">
        {[{ value: undefined, label: "All" }, ...STATUSES].map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setFilter(s.value)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${filter === s.value ? "bg-ink-950 text-white" : "bg-white text-ink-700 ring-1 ring-ink-200 hover:bg-ink-50"}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {status === "LoadingFirstPage" ? (
        <Spinner />
      ) : results.length === 0 ? (
        <p className="rounded-xl bg-white p-10 text-center text-ink-500 ring-1 ring-ink-100">No enquiries {filter ? `marked ${filter}` : "yet"}.</p>
      ) : (
        <div className="divide-y divide-ink-100 overflow-hidden rounded-xl bg-white ring-1 ring-ink-100">
          {results.map((l) => (
            <Lead key={l._id} lead={l} open={open === l._id} onToggle={() => setOpen(open === l._id ? null : l._id)} />
          ))}
        </div>
      )}
      {status === "CanLoadMore" && (
        <div className="mt-5 text-center"><Btn variant="secondary" onClick={() => loadMore(30)}>Load more</Btn></div>
      )}
    </>
  );
}

function Lead({ lead, open, onToggle }: { lead: Doc<"leads">; open: boolean; onToggle: () => void }) {
  const update = useMutation(api.leads.update);
  const remove = useMutation(api.leads.remove);
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [msg, setMsg] = useState<string | null>(null);
  const tone = STATUSES.find((s) => s.value === lead.status)?.tone;

  return (
    <div className={open ? "bg-ink-50/50" : ""}>
      <button type="button" onClick={onToggle} className="grid w-full grid-cols-12 items-center gap-3 px-5 py-4 text-left hover:bg-ink-50">
        <span className="col-span-12 sm:col-span-3">
          <span className={`block font-semibold ${lead.status === "new" ? "text-ink-950" : "text-ink-700"}`}>{lead.name}</span>
          <span className="block truncate text-sm text-ink-500">{lead.company || lead.email}</span>
        </span>
        <span className="col-span-12 truncate text-sm text-ink-600 sm:col-span-5">{lead.message}</span>
        <span className="col-span-6 text-sm text-ink-500 sm:col-span-2">{lead.service || "—"}</span>
        <span className="col-span-6 flex items-center justify-end gap-3 sm:col-span-2">
          <span className="hidden text-xs text-ink-400 lg:inline">{new Date(lead._creationTime).toLocaleDateString("en-CA", { month: "short", day: "numeric" })}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{lead.status}</span>
        </span>
      </button>
      {open && (
        <div className="grid gap-6 border-t border-ink-100 px-5 py-6 lg:grid-cols-3">
          <dl className="space-y-3 text-sm lg:col-span-1">
            {[
              ["Received", when(lead._creationTime)],
              ["Email", <a key="e" href={`mailto:${lead.email}`} className="font-medium text-brand-600 hover:underline">{lead.email}</a>],
              ["Phone", lead.phone ? <a key="p" href={`tel:${lead.phone}`} className="font-medium text-brand-600 hover:underline">{lead.phone}</a> : "—"],
              ["Company", lead.company || "—"],
              ["Service", lead.service || "—"],
              ["Budget", lead.budget || "—"],
              ["Sent from", lead.page || "—"],
            ].map(([k, v]) => (
              <div key={String(k)}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-400">{k}</dt>
                <dd className="mt-0.5 text-ink-800">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-5 lg:col-span-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Message</p>
              <p className="mt-2 whitespace-pre-wrap rounded-lg bg-white p-4 text-ink-800 ring-1 ring-ink-100">{lead.message}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-ink-700">Status:</span>
              {STATUSES.map((s) => (
                <Btn key={s.value} variant={lead.status === s.value ? "primary" : "secondary"} onClick={() => void update({ id: lead._id, status: s.value })}>
                  {s.label}
                </Btn>
              ))}
            </div>
            <label className="block text-sm font-medium text-ink-700">
              Private notes
              <textarea className={`${input} mt-1.5`} rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Called back, sent a quote…" />
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <Btn
                onClick={async () => {
                  try {
                    await update({ id: lead._id, notes });
                    setMsg("Notes saved.");
                  } catch (e) {
                    setMsg(errorText(e));
                  }
                }}
              >
                Save notes
              </Btn>
              <a href={`mailto:${lead.email}?subject=${encodeURIComponent("Re: your enquiry to WebBuzz")}`} className="rounded-lg border border-ink-200 bg-white px-3.5 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">
                Reply by email
              </a>
              <Btn
                variant="danger"
                className="ml-auto"
                onClick={() => {
                  if (confirm(`Delete the enquiry from ${lead.name}? This cannot be undone.`)) void remove({ id: lead._id });
                }}
              >
                Delete
              </Btn>
              {msg && <span className="w-full text-sm text-ink-500">{msg}</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
