/** Lowercase, dash-separated id for a Markdown heading (used for the contents list). */
export function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** The ## headings of a Markdown body, for the "On this page" list. */
export function outline(body: string) {
  return [...body.matchAll(/^## (.+)$/gm)].map((m) => ({ text: m[1].trim(), id: headingId(m[1].trim()) }));
}
