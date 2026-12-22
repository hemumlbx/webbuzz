import type { FunctionReturnType } from "convex/server";
import type { api } from "../../convex/_generated/api";

// Insights live in Convex and are edited in /admin. Pages are cached and
// refreshed in the background (ISR), so edits show up within a few minutes.
export const INSIGHTS_REVALIDATE = 300;

export const INSIGHT_CATEGORIES = ["AI for small business", "Web apps"] as const;

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

/**
 * Runs a public Convex query over its HTTP API with a cacheable fetch.
 * (convex/nextjs fetchQuery opts out of caching, which would make every page dynamic.)
 */
async function query<T>(path: string, args: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${convexUrl}/api/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path, args, format: "json" }),
    next: { revalidate: INSIGHTS_REVALIDATE, tags: ["insights"] },
  });
  const body = (await res.json()) as { status: "success"; value: T } | { status: "error"; errorMessage: string };
  if (body.status !== "success") throw new Error(`Convex query ${path} failed: ${body.errorMessage}`);
  return body.value;
}

type Insights = FunctionReturnType<typeof api.insights.listPublished>;
type Insight = FunctionReturnType<typeof api.insights.getPublished>;

export async function getInsights(): Promise<Insights> {
  if (!convexUrl) return [];
  try {
    return await query<Insights>("insights:listPublished", {});
  } catch (err) {
    console.error("Could not load insights", err);
    return [];
  }
}

export async function getInsight(slug: string): Promise<Insight> {
  if (!convexUrl) return null;
  return await query<Insight>("insights:getPublished", { slug });
}
