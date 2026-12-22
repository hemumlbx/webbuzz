import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const leadStatus = v.union(v.literal("new"), v.literal("contacted"), v.literal("won"), v.literal("closed"));
export const insightStatus = v.union(v.literal("draft"), v.literal("published"));
export const faq = v.object({ q: v.string(), a: v.string() });

export default defineSchema({
  // The admin account (Convex Auth keeps the username and password in its components).
  users: defineTable({}),

  // Project enquiries from the contact form on /contact.
  leads: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    company: v.optional(v.string()),
    service: v.optional(v.string()),
    budget: v.optional(v.string()),
    message: v.string(),
    page: v.optional(v.string()), // page the visitor submitted from
    status: leadStatus,
    notes: v.optional(v.string()), // private admin notes
  })
    .index("by_email", ["email"])
    .index("by_status", ["status"]),

  // Articles shown under /insights, managed in /admin.
  insights: defineTable({
    slug: v.string(),
    title: v.string(),
    seoTitle: v.optional(v.string()), // <title>; falls back to title
    summary: v.string(), // standfirst and meta description
    category: v.string(),
    takeaways: v.array(v.string()),
    body: v.string(), // Markdown
    faqs: v.array(faq),
    service: v.optional(v.string()), // related /services/<slug>
    status: insightStatus,
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"]),
});
