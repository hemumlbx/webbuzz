import { ConvexError, v } from "convex/values";
import type { Doc } from "./_generated/dataModel";
import { mutation, query } from "./_generated/server";
import { STARTER_INSIGHTS } from "./insightsSeed";
import { requireAdmin } from "./lib/admin";
import { faq, insightStatus } from "./schema";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function minutes(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
}

function card(d: Doc<"insights">) {
  return {
    slug: d.slug,
    title: d.title,
    summary: d.summary,
    category: d.category,
    service: d.service,
    minutes: minutes(d.body),
    updatedAt: d.updatedAt,
  };
}

/** Every published article, without bodies, for /insights and the sitemap. */
export const listPublished = query({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("insights").withIndex("by_status", (q) => q.eq("status", "published")).take(1000);
    return rows.map(card).sort((a, b) => a.title.localeCompare(b.title));
  },
});

/** One published article plus a few related ones. */
export const getPublished = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    const doc = await ctx.db.query("insights").withIndex("by_slug", (q) => q.eq("slug", slug)).unique();
    if (!doc || doc.status !== "published") return null;
    const siblings = await ctx.db.query("insights").withIndex("by_status", (q) => q.eq("status", "published")).take(1000);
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
    const rows = await ctx.db.query("insights").take(2000);
    return rows
      .map((d) => ({ _id: d._id, status: d.status, ...card(d) }))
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
      return id;
    }
    return await ctx.db.insert("insights", doc);
  },
});

export const setStatus = mutation({
  args: { id: v.id("insights"), status: insightStatus },
  handler: async (ctx, { id, status }) => {
    await requireAdmin(ctx);
    await ctx.db.patch("insights", id, { status, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id("insights") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("insights", id);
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
      await ctx.db.insert("insights", { ...s, status: "published", updatedAt: Date.now() });
      added++;
    }
    return added;
  },
});
