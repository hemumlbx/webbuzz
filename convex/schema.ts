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

  // Small copy of each article without its body, for list reads (/insights,
  // related articles, sitemap, /admin list). Kept in sync by every mutation
  // that writes `insights` (see syncCard in insights.ts) and rebuilt by
  // insights:syncCards after each deploy.
  insightCards: defineTable({
    insightId: v.id("insights"),
    insightCreatedAt: v.number(), // the article's _creationTime, so related order matches
    slug: v.string(),
    title: v.string(),
    summary: v.string(),
    category: v.string(),
    service: v.optional(v.string()),
    minutes: v.number(),
    status: insightStatus,
    updatedAt: v.number(),
  })
    .index("by_insight", ["insightId"])
    .index("by_status_category", ["status", "category", "insightCreatedAt"]),
});
