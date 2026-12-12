import { mutation } from "./_generated/server";
import { ConvexError, v } from "convex/values";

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
