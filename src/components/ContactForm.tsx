"use client";

import { ConvexProvider, ConvexReactClient, useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { api } from "../../convex/_generated/api";
import { SERVICES } from "@/lib/site";
import { Icon } from "./Icon";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
// Created once at module load so the page itself stays static.
const convex = convexUrl ? new ConvexReactClient(convexUrl) : null;

const BUDGETS = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+", "Not sure yet"];

const field =
  "mt-2 block w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-400 transition focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";

function Form() {
  const submit = useMutation(api.leads.submit);
  const params = useSearchParams();
  const initialService = SERVICES.find((s) => s.slug === params.get("service"))?.title ?? "";
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setState("sending");
    setError(null);
    try {
      await submit({
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        company: data.company || undefined,
        service: data.service || undefined,
        budget: data.budget || undefined,
        message: data.message,
        website: data.website || undefined,
        page: window.location.pathname,
      });
      setState("sent");
    } catch (err) {
      setError(err instanceof ConvexError ? String(err.data) : "Something went wrong sending your message. Please try again in a moment.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-500 text-white"><Icon name="check" className="size-7" /></span>
        <h2 className="mt-5 font-display text-2xl font-bold text-ink-950">Thanks, we&apos;ve got your message!</h2>
        <p className="mt-2 text-ink-600">A member of our team will reply within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-medium text-ink-800">
        Your name *
        <input name="name" required autoComplete="name" className={field} placeholder="Jane Smith" />
      </label>
      <label className="text-sm font-medium text-ink-800">
        Email *
        <input name="email" type="email" required autoComplete="email" className={field} placeholder="jane@company.ca" />
      </label>
      <label className="text-sm font-medium text-ink-800">
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="(519) 555-0123" />
      </label>
      <label className="text-sm font-medium text-ink-800">
        Company
        <input name="company" autoComplete="organization" className={field} placeholder="Company name" />
      </label>
      <label className="text-sm font-medium text-ink-800">
        What do you need?
        <select name="service" defaultValue={initialService} className={field}>
          <option value="">Choose a service</option>
          {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label className="text-sm font-medium text-ink-800">
        Budget
        <select name="budget" defaultValue="" className={field}>
          <option value="">Select a range</option>
          {BUDGETS.map((b) => <option key={b}>{b}</option>)}
        </select>
      </label>
      <label className="text-sm font-medium text-ink-800 sm:col-span-2">
        Tell us about your project *
        <textarea name="message" required minLength={10} rows={6} className={field} placeholder="What are you looking to build, and what would success look like?" />
      </label>
      {/* Honeypot for bots; hidden from people and screen readers. */}
      <label className="absolute -left-[9999px]" aria-hidden="true">
        Website <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">{error}</p>}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-500">We reply within one business day. We never share your details.</p>
        <button type="submit" disabled={state === "sending"} className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send message"} <Icon name="arrow" className="size-4" />
        </button>
      </div>
    </form>
  );
}

export function ContactForm() {
  if (!convex) {
    return <p className="text-ink-600">Our contact form is temporarily unavailable. Please try again shortly.</p>;
  }
  return (
    <ConvexProvider client={convex}>
      <Form />
    </ConvexProvider>
  );
}
