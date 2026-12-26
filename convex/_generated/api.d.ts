/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as insights from "../insights.js";
import type * as insightsSeed_aiA from "../insightsSeed/aiA.js";
import type * as insightsSeed_aiB from "../insightsSeed/aiB.js";
import type * as insightsSeed_aiC from "../insightsSeed/aiC.js";
import type * as insightsSeed_futureA from "../insightsSeed/futureA.js";
import type * as insightsSeed_futureB from "../insightsSeed/futureB.js";
import type * as insightsSeed_index from "../insightsSeed/index.js";
import type * as insightsSeed_types from "../insightsSeed/types.js";
import type * as insightsSeed_webA from "../insightsSeed/webA.js";
import type * as insightsSeed_webB from "../insightsSeed/webB.js";
import type * as insightsSeed_webC from "../insightsSeed/webC.js";
import type * as leads from "../leads.js";
import type * as lib_admin from "../lib/admin.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  insights: typeof insights;
  "insightsSeed/aiA": typeof insightsSeed_aiA;
  "insightsSeed/aiB": typeof insightsSeed_aiB;
  "insightsSeed/aiC": typeof insightsSeed_aiC;
  "insightsSeed/futureA": typeof insightsSeed_futureA;
  "insightsSeed/futureB": typeof insightsSeed_futureB;
  "insightsSeed/index": typeof insightsSeed_index;
  "insightsSeed/types": typeof insightsSeed_types;
  "insightsSeed/webA": typeof insightsSeed_webA;
  "insightsSeed/webB": typeof insightsSeed_webB;
  "insightsSeed/webC": typeof insightsSeed_webC;
  leads: typeof leads;
  "lib/admin": typeof lib_admin;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  auth: import("@convex-dev/auth/_generated/component.js").ComponentApi<"auth">;
  authPassword: import("@convex-dev/auth/components/password/_generated/component.js").ComponentApi<"authPassword">;
  authUsername: import("@convex-dev/auth/components/username/_generated/component.js").ComponentApi<"authUsername">;
};
