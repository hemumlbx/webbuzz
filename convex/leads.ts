import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin } from "./lib/admin";
import { leadStatus } from "./schema";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: string | undefined, max: number) {
  const trimmed = value?.trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

/** Saves a project enquiry from the website contact form. */
export const submit = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    company: v.optional(v.string()),
    service: v.optional(v.string()),
    budget: v.optional(v.string()),
    message: v.string(),
    page: v.optional(v.string()),
    website: v.optional(v.string()), // honeypot: real visitors never fill this in
  },
  handler: async (ctx, args) => {
    if (args.website) return { ok: true }; // silently drop bots

    const name = clean(args.name, 120);
    const email = clean(args.email, 200)?.toLowerCase();
    const message = clean(args.message, 5000);
    if (!name) throw new ConvexError("Please tell us your name.");
    if (!email || !EMAIL.test(email)) throw new ConvexError("Please enter a valid email address.");
    if (!message || message.length < 10) throw new ConvexError("Please tell us a little about your project.");

    // Simple flood guard: at most 3 enquiries per email address per hour.
    const hourAgo = Date.now() - 60 * 60 * 1000;
    const recent = await ctx.db
      .query("leads")
      .withIndex("by_email", (q) => q.eq("email", email))
      .order("desc")
      .take(3);
    if (recent.length === 3 && recent[2]._creationTime > hourAgo) {
      throw new ConvexError("Thanks, we already have your message. We'll be in touch shortly.");
    }

    await ctx.db.insert("leads", {
      name,
      email,
      phone: clean(args.phone, 40),
      company: clean(args.company, 160),
      service: clean(args.service, 80),
      budget: clean(args.budget, 80),
      message,
      page: clean(args.page, 200),
      status: "new",
    });
    return { ok: true };
  },
});

/** Enquiries for /admin, newest first, optionally only one status. */
export const list = query({
  args: { status: v.optional(leadStatus), paginationOpts: paginationOptsValidator },
  handler: async (ctx, { status, paginationOpts }) => {
    await requireAdmin(ctx);
    const q = status
      ? ctx.db.query("leads").withIndex("by_status", (i) => i.eq("status", status))
      : ctx.db.query("leads");
    return await q.order("desc").paginate(paginationOpts);
  },
});

/** Number of enquiries still marked new (for the admin badge). */
export const newCount = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const rows = await ctx.db.query("leads").withIndex("by_status", (i) => i.eq("status", "new")).take(100);
    return rows.length;
  },
});

export const update = mutation({
  args: { id: v.id("leads"), status: v.optional(leadStatus), notes: v.optional(v.string()) },
  handler: async (ctx, { id, status, notes }) => {
    await requireAdmin(ctx);
    const patch: { status?: typeof status; notes?: string } = {};
    if (status) patch.status = status;
    if (notes !== undefined) patch.notes = notes.slice(0, 5000);
    await ctx.db.patch("leads", id, patch);
  },
});

export const remove = mutation({
  args: { id: v.id("leads") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("leads", id);
  },
});
