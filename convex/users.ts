import { getAuthUserId } from "@convex-dev/auth/server";
import { ConvexError, v } from "convex/values";
import { components } from "./_generated/api";
import { internalMutation, query } from "./_generated/server";

/**
 * Creates the admin account. Sign-up is closed unless the deployment has
 * ADMIN_SIGNUP_OPEN=true, and even then only while no account exists yet,
 * so the site owner is the only person who can ever sign up.
 */
export const createUser = internalMutation({
  args: {
    method: v.object({
      name: v.literal("usernamePassword"),
      profile: v.object({}),
    }),
  },
  returns: v.id("users"),
  handler: async (ctx) => {
    if (process.env.ADMIN_SIGNUP_OPEN !== "true") {
      throw new ConvexError("Sign-up is closed.");
    }
    if ((await ctx.db.query("users").first()) !== null) {
      throw new ConvexError("An admin account already exists.");
    }
    return await ctx.db.insert("users", {});
  },
});

/** The signed-in admin's username, or null when signed out. */
export const me = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const user = await ctx.db.get("users", userId);
    if (user === null) return null;
    const username = await ctx.runQuery(components.authUsername.public.getUsername, { userId });
    return { id: user._id, username: username ?? "admin" };
  },
});

/** Whether the admin account can still be created (drives the /admin sign-up form). */
export const signupOpen = query({
  args: {},
  handler: async (ctx) => {
    return process.env.ADMIN_SIGNUP_OPEN === "true" && (await ctx.db.query("users").first()) === null;
  },
});
