/** Saw-blade mark from the original WebBuzz logo. */
export function SawBlade({ className, teeth = 24 }: { className?: string; teeth?: number }) {
  const R = 27;
  const r = 21;
  const pt = (i: number, rad: number) => {
    const a = (i / teeth) * 2 * Math.PI - Math.PI / 2;
    return `${(32 + rad * Math.cos(a)).toFixed(2)} ${(32 + rad * Math.sin(a)).toFixed(2)}`;
  };
  let d = "";
  for (let i = 0; i < teeth; i++) d += `${i ? "L" : "M"}${pt(i, R)}L${pt(i + 0.78, r)}L${pt(i + 1, r * 0.97)}`;
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path d={`${d}Z`} fill="currentColor" />
    </svg>
  );
}

/** WebBuzz wordmark: orange "Web", grey "Buzz" with the saw blade behind it. */
export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`relative inline-flex items-center font-logo text-[1.65rem] leading-none tracking-tight ${className}`}>
      <SawBlade
        className={`absolute -top-3 right-[-0.55rem] size-11 animate-spin-slow ${dark ? "text-white/25" : "text-ink-300/80"}`}
      />
      <span className="relative text-brand-500">Web</span>
      <span className={`relative ${dark ? "text-white" : "text-ink-600"}`}>Buzz</span>
      <span className="sr-only"> home</span>
    </span>
  );
}
