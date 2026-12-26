import type { FunctionReturnType } from "convex/server";
import type { api } from "../../convex/_generated/api";
import { STARTER_INSIGHTS } from "../../convex/insightsSeed";

// Insights live in Convex and are edited in /admin. Pages are cached and
// refreshed in the background (ISR), so edits show up within a few minutes.
export const INSIGHTS_REVALIDATE = 300;

export const INSIGHT_CATEGORIES = ["AI for small business", "Web apps", "Future of tech"] as const;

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

// ---------- Fallback ----------
// When Convex is not configured or unreachable (e.g. the deployment is paused),
// the site serves the starter articles bundled in convex/insightsSeed instead
// of an empty Insights page. Admin edits show again once Convex is back.

const STARTER_UPDATED_AT = Date.UTC(2026, 11, 26);

function minutes(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
}

function starterCard(s: (typeof STARTER_INSIGHTS)[number]): Insights[number] {
  return {
    slug: s.slug,
    title: s.title,
    summary: s.summary,
    category: s.category,
    service: s.service,
    minutes: minutes(s.body),
    updatedAt: STARTER_UPDATED_AT,
  };
}

function starterList(): Insights {
  return STARTER_INSIGHTS.map(starterCard).sort((a, b) => a.title.localeCompare(b.title));
}

function starterGet(slug: string): Insight {
  const s = STARTER_INSIGHTS.find((x) => x.slug === slug);
  if (!s) return null;
  const related = STARTER_INSIGHTS.filter((x) => x.slug !== slug && x.category === s.category)
    .sort((a, b) => Number(b.service === s.service) - Number(a.service === s.service))
    .slice(0, 3)
    .map(starterCard);
  return {
    ...s,
    _id: `starter:${s.slug}` as NonNullable<Insight>["_id"],
    _creationTime: STARTER_UPDATED_AT,
    status: "published",
    updatedAt: STARTER_UPDATED_AT,
    minutes: minutes(s.body),
    related,
  };
}

export async function getInsights(): Promise<Insights> {
  if (!convexUrl) return starterList();
  try {
    return await query<Insights>("insights:listPublished", {});
  } catch (err) {
    console.error("Could not load insights from Convex; serving bundled articles", err);
    return starterList();
  }
}

export async function getInsight(slug: string): Promise<Insight> {
  if (!convexUrl) return starterGet(slug);
  try {
    return await query<Insight>("insights:getPublished", { slug });
  } catch (err) {
    console.error(`Could not load insight ${slug} from Convex; serving bundled article`, err);
    return starterGet(slug);
  }
}
