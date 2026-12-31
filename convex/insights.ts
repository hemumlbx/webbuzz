import { ConvexError, v } from "convex/values";
import { internal } from "./_generated/api";
import type { Doc, Id } from "./_generated/dataModel";
import { internalMutation, mutation, query, type MutationCtx } from "./_generated/server";
import { STARTER_INSIGHTS } from "./insightsSeed";
import { requireAdmin } from "./lib/admin";
import { faq, insightStatus } from "./schema";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function minutes(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
}

function card(d: Doc<"insights"> | Doc<"insightCards">) {
  return {
    slug: d.slug,
    title: d.title,
    summary: d.summary,
    category: d.category,
    service: d.service,
    minutes: "body" in d ? minutes(d.body) : d.minutes,
    updatedAt: d.updatedAt,
  };
}

// ---------- Cards ----------
// List reads use `insightCards` (each article minus its body, a few hundred
// bytes) instead of `insights` (several KB per article). Reading every article
// body for each list or related-articles lookup cost ~600 KB per call with the
// starter content, ~40 MB per site build. Every mutation below that writes
// `insights` calls syncCard in the same transaction; syncCards rebuilds the
// whole table idempotently and runs after each deploy.

function cardFields(d: Doc<"insights">) {
  return {
    insightId: d._id,
    insightCreatedAt: d._creationTime,
    slug: d.slug,
    title: d.title,
    summary: d.summary,
    category: d.category,
    service: d.service,
    minutes: minutes(d.body),
    status: d.status,
    updatedAt: d.updatedAt,
  };
}

type CardFields = ReturnType<typeof cardFields>;
const CARD_KEYS = Object.keys(cardFields({ body: "" } as Doc<"insights">)) as (keyof CardFields)[];

/**
 * Brings one article's card in line with the article. Writes nothing when it already matches.
 * Writers skip the insert while the card table is still empty: list reads fall back to
 * `insights` only when no cards exist, so a lone card written before syncCards runs would
 * hide every other article. syncCards passes `rebuild` to fill the table.
 */
async function syncCard(ctx: MutationCtx, insightId: Id<"insights">, rebuild = false) {
  const doc = await ctx.db.get("insights", insightId);
  const existing = await ctx.db
    .query("insightCards")
    .withIndex("by_insight", (q) => q.eq("insightId", insightId))
    .unique();
  if (!doc) {
    if (existing) await ctx.db.delete("insightCards", existing._id);
    return;
  }
  const next = cardFields(doc);
  if (!existing) {
    if (!rebuild && (await ctx.db.query("insightCards").first()) === null) return;
    await ctx.db.insert("insightCards", next);
  } else if (CARD_KEYS.some((k) => existing[k] !== next[k])) {
    await ctx.db.replace("insightCards", existing._id, next);
  }
}

/**
 * Rebuilds `insightCards` from `insights` in batches: adds missing cards, fixes
 * stale ones, deletes orphans. Safe to run any time; writes only what differs.
 * Run after each deploy: `npx convex run insights:syncCards`.
 */
export const syncCards = internalMutation({
  args: { phase: v.optional(v.union(v.literal("insights"), v.literal("cards"))), cursor: v.optional(v.union(v.string(), v.null())) },
  handler: async (ctx, { phase = "insights", cursor = null }) => {
    const paginationOpts = { numItems: 100, cursor };
    if (phase === "insights") {
      const page = await ctx.db.query("insights").paginate(paginationOpts);
      for (const d of page.page) await syncCard(ctx, d._id, true);
      if (!page.isDone) await ctx.scheduler.runAfter(0, internal.insights.syncCards, { phase, cursor: page.continueCursor });
      else await ctx.scheduler.runAfter(0, internal.insights.syncCards, { phase: "cards", cursor: null });
      return;
    }
    const page = await ctx.db.query("insightCards").paginate(paginationOpts);
    for (const c of page.page) {
      if ((await ctx.db.get("insights", c.insightId)) === null) await ctx.db.delete("insightCards", c._id);
    }
    if (!page.isDone) await ctx.scheduler.runAfter(0, internal.insights.syncCards, { phase, cursor: page.continueCursor });
  },
});

/** Every published article, without bodies, for /insights and the sitemap. */
export const listPublished = query({
  args: {},
  handler: async (ctx) => {
    let rows: (Doc<"insights"> | Doc<"insightCards">)[] = await ctx.db
      .query("insightCards")
      .withIndex("by_status_category", (q) => q.eq("status", "published"))
      .take(1000);
    // Until syncCards has run on a fresh deploy, read the articles themselves.
    if (rows.length === 0) {
      rows = await ctx.db.query("insights").withIndex("by_status", (q) => q.eq("status", "published")).take(1000);
    }
    return rows.map(card).sort((a, b) => a.title.localeCompare(b.title));
  },
});

/** One published article plus a few related ones. */
export const getPublished = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    const doc = await ctx.db.query("insights").withIndex("by_slug", (q) => q.eq("slug", slug)).unique();
    if (!doc || doc.status !== "published") return null;
    let siblings: (Doc<"insights"> | Doc<"insightCards">)[] = await ctx.db
      .query("insightCards")
      .withIndex("by_status_category", (q) => q.eq("status", "published").eq("category", doc.category))
      .take(1000);
    // A synced card table always holds this article's own card; until syncCards
    // has run on a fresh deploy, read the articles themselves.
    if (!siblings.some((s) => s.slug === slug)) {
      siblings = await ctx.db.query("insights").withIndex("by_status", (q) => q.eq("status", "published")).take(1000);
    }
    const related = siblings
      .filter((s) => s.slug !== slug && s.category === doc.category)
      .sort((a, b) => Number(b.service === doc.service) - Number(a.service === doc.service))
      .slice(0, 3)
      .map(card);
    return { ...doc, minutes: minutes(doc.body), related };
  },
});

// ---------- Admin ----------

export const adminList = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const cards = await ctx.db.query("insightCards").take(2000);
    const rows =
      cards.length > 0
        ? cards.map((c) => ({ _id: c.insightId, status: c.status, ...card(c) }))
        : (await ctx.db.query("insights").take(2000)).map((d) => ({ _id: d._id, status: d.status, ...card(d) }));
    return rows
      .sort((a, b) => b.updatedAt - a.updatedAt);
  },
});

export const adminGet = query({
  args: { id: v.string() },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const docId = ctx.db.normalizeId("insights", id);
    return docId ? await ctx.db.get("insights", docId) : null;
  },
});

const fields = {
  slug: v.string(),
  title: v.string(),
  seoTitle: v.optional(v.string()),
  summary: v.string(),
  category: v.string(),
  takeaways: v.array(v.string()),
  body: v.string(),
  faqs: v.array(faq),
  service: v.optional(v.string()),
  status: insightStatus,
};

/** Creates (no id) or updates an article. Returns its id. */
export const save = mutation({
  args: { id: v.optional(v.id("insights")), ...fields },
  handler: async (ctx, { id, ...f }) => {
    await requireAdmin(ctx);
    const slug = f.slug.trim().toLowerCase();
    if (!SLUG.test(slug)) throw new ConvexError("The URL slug can only use lowercase letters, numbers and single dashes.");
    if (!f.title.trim()) throw new ConvexError("Please add a title.");
    if (!f.summary.trim()) throw new ConvexError("Please add a summary.");
    if (!f.category.trim()) throw new ConvexError("Please choose a category.");
    const clash = await ctx.db.query("insights").withIndex("by_slug", (q) => q.eq("slug", slug)).unique();
    if (clash && clash._id !== id) throw new ConvexError("Another article already uses that URL slug.");
    const doc = {
      ...f,
      slug,
      title: f.title.trim(),
      seoTitle: f.seoTitle?.trim() || undefined,
      summary: f.summary.trim(),
      category: f.category.trim(),
      takeaways: f.takeaways.map((t) => t.trim()).filter(Boolean),
      faqs: f.faqs.map((x) => ({ q: x.q.trim(), a: x.a.trim() })).filter((x) => x.q && x.a),
      service: f.service || undefined,
      updatedAt: Date.now(),
    };
    if (id) {
      await ctx.db.replace("insights", id, doc);
      await syncCard(ctx, id);
      return id;
    }
    const newId = await ctx.db.insert("insights", doc);
    await syncCard(ctx, newId);
    return newId;
  },
});

export const setStatus = mutation({
  args: { id: v.id("insights"), status: insightStatus },
  handler: async (ctx, { id, status }) => {
    await requireAdmin(ctx);
    await ctx.db.patch("insights", id, { status, updatedAt: Date.now() });
    await syncCard(ctx, id);
  },
});

export const remove = mutation({
  args: { id: v.id("insights") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("insights", id);
    await syncCard(ctx, id);
  },
});

/** How many bundled starter articles are not in the database yet. */
export const starterMissing = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    let missing = 0;
    for (const s of STARTER_INSIGHTS) {
      const found = await ctx.db.query("insights").withIndex("by_slug", (q) => q.eq("slug", s.slug)).unique();
      if (!found) missing++;
    }
    return missing;
  },
});

/** Adds any bundled starter articles that are missing, as published. Never overwrites edits. */
export const importStarter = mutation({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    let added = 0;
    for (const s of STARTER_INSIGHTS) {
      const found = await ctx.db.query("insights").withIndex("by_slug", (q) => q.eq("slug", s.slug)).unique();
      if (found) continue;
      const id = await ctx.db.insert("insights", { ...s, status: "published", updatedAt: Date.now() });
      await syncCard(ctx, id);
      added++;
    }
    return added;
  },
});
