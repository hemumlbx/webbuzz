"use client";

import type { ReactNode } from "react";

export const input =
  "block w-full rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15 disabled:bg-ink-50";

export function Btn({
  children,
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "danger" | "ghost" }) {
  const styles = {
    primary: "bg-brand-500 text-white hover:bg-brand-600",
    secondary: "border border-ink-200 bg-white text-ink-800 hover:bg-ink-50",
    danger: "border border-red-200 bg-white text-red-700 hover:bg-red-50",
    ghost: "text-ink-600 hover:bg-ink-100 hover:text-ink-950",
  }[variant];
  return (
    <button type="button" {...props} className={`inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition disabled:opacity-50 ${styles} ${className}`}>
      {children}
    </button>
  );
}

export function Field({ label, hint, children, className = "" }: { label: string; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={`block text-sm font-medium text-ink-800 ${className}`}>
      <span className="mb-1.5 block">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs font-normal text-ink-500">{hint}</span>}
    </label>
  );
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="font-display text-2xl font-bold text-ink-950">{title}</h1>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

export function Spinner() {
  return <div className="mx-auto my-16 size-8 animate-spin rounded-full border-4 border-ink-100 border-t-brand-500" aria-label="Loading" />;
}

export function errorText(err: unknown) {
  if (err && typeof err === "object" && "data" in err && typeof (err as { data: unknown }).data === "string") return (err as { data: string }).data;
  return "Something went wrong. Please try again.";
}
