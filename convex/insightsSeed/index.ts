import { AI_A } from "./aiA";
import { AI_B } from "./aiB";
import { AI_C } from "./aiC";
import { FUTURE_A } from "./futureA";
import { FUTURE_B } from "./futureB";
import { WEB_A } from "./webA";
import { WEB_B } from "./webB";
import { WEB_C } from "./webC";
import type { StarterInsight } from "./types";

export const STARTER_INSIGHTS: StarterInsight[] = [...AI_A, ...AI_B, ...AI_C, ...WEB_A, ...WEB_B, ...WEB_C, ...FUTURE_A, ...FUTURE_B];
