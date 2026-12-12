import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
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
    status: v.union(v.literal("new"), v.literal("contacted"), v.literal("won"), v.literal("closed")),
  })
    .index("by_email", ["email"])
    .index("by_status", ["status"]),
});
